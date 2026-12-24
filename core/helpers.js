/* ════════════════════════════════════════
   helpers.js — API & Backend Wiring
   Handles: auth tokens, fetch wrapper,
            question/lesson sync helpers
   Global: API
════════════════════════════════════════ */

const API = (() => {
  const DEFAULT_RENDER_API_URL = 'https://teachingboard-backend.onrender.com/api';
  const DEFAULT_API_URL   = resolveDefaultApiUrl();
  const ADMIN_TOKEN_KEY   = 'teachingboard_admin_token';
  const STUDENT_TOKEN_KEY = 'teachingboard_student_token';
  const TEACHER_TOKEN_KEY = 'teachingboard_teacher_token';
  const PARENT_TOKEN_KEY  = 'teachingboard_parent_token';
  const EXPIRED_STATE_KEY = 'teachingboard_expired_state';
  const REMOTE_BATCH      = 'Live Server';
  const REMOTE_SUBJECT    = 'General';
  const REMOTE_CHAPTER    = 'Online Quiz';

  function isCapacitorNative() {
    // Capacitor injects window.Capacitor before JS runs
    if (window.Capacitor?.isNativePlatform?.()) return true;
    // Fallback: Capacitor androidScheme:'https' serves from https://localhost
    if (window.location?.protocol === 'https:' && window.location?.hostname === 'localhost') return true;
    return false;
  }

  function resolveDefaultApiUrl() {
    const runtimeUrl = String(window.TEACHINGBOARD_API_URL || '').trim();
    const isLocalHost = /^(localhost|127\.0\.0\.1)$/i.test(window.location?.hostname || '');
    const sameOriginUrl = window.location?.origin && !/^file:$/i.test(window.location?.protocol || '')
      ? `${window.location.origin}/api`
      : '';

    if (runtimeUrl) {
      return runtimeUrl.replace(/\/+$/, '');
    }

    // Capacitor Android/iOS: https://localhost is WebView host, not a real local server
    if (isCapacitorNative()) {
      return DEFAULT_RENDER_API_URL.replace(/\/+$/, '');
    }

    if (isLocalHost) {
      return 'http://localhost:4000/api';
    }

    if (window.location?.origin === 'https://teachingboard-backend.onrender.com') {
      return sameOriginUrl.replace(/\/+$/, '');
    }

    return DEFAULT_RENDER_API_URL.replace(/\/+$/, '');
  }

  // ════════════════════════
  // URL / TOKEN MANAGEMENT
  // ════════════════════════

  function getApiUrl() {
    const saved = localStorage.getItem('teachingboard_api_url');
    // On Capacitor native, ignore stale localhost URLs saved from dev builds
    if (saved && /localhost|127\.0\.0\.1/.test(saved) && isCapacitorNative()) {
      localStorage.removeItem('teachingboard_api_url');
      return DEFAULT_API_URL.replace(/\/+$/, '');
    }
    return (saved || DEFAULT_API_URL).replace(/\/+$/, '');
  }

  function setApiUrl(url) {
    const clean = String(url || '').trim().replace(/\/+$/, '');
    if (!clean) return;
    localStorage.setItem('teachingboard_api_url', clean);
  }

  function getAdminToken()   { return localStorage.getItem(ADMIN_TOKEN_KEY) || ''; }
  function getStudentToken() { return localStorage.getItem(STUDENT_TOKEN_KEY) || ''; }
  function getTeacherToken() { return localStorage.getItem(TEACHER_TOKEN_KEY) || ''; }
  function getParentToken()  { return localStorage.getItem(PARENT_TOKEN_KEY) || ''; }

  function setAdminToken(token)   { if (token) localStorage.setItem(ADMIN_TOKEN_KEY, token); }
  function setStudentToken(token) { if (token) localStorage.setItem(STUDENT_TOKEN_KEY, token); }
  function setTeacherToken(token) { if (token) localStorage.setItem(TEACHER_TOKEN_KEY, token); }
  function setParentToken(token)  { if (token) localStorage.setItem(PARENT_TOKEN_KEY, token); }

  function clearAdminToken()   { localStorage.removeItem(ADMIN_TOKEN_KEY); }
  function clearStudentToken() { localStorage.removeItem(STUDENT_TOKEN_KEY); }
  function clearTeacherToken() { localStorage.removeItem(TEACHER_TOKEN_KEY); }
  function clearParentToken()  { localStorage.removeItem(PARENT_TOKEN_KEY); }

  function getExpiredState() {
    try { return JSON.parse(localStorage.getItem(EXPIRED_STATE_KEY) || 'null'); }
    catch { return null; }
  }

  function isExpiredLocally() { return !!getExpiredState(); }
  function clearExpiredState() { localStorage.removeItem(EXPIRED_STATE_KEY); }

  function _decodeTokenPayload(token) {
    try {
      const [encodedPayload] = String(token || '').split('.');
      if (!encodedPayload) return null;

      const normalized = encodedPayload
        .replace(/-/g, '+')
        .replace(/_/g, '/');
      const padding = '='.repeat((4 - (normalized.length % 4)) % 4);
      return JSON.parse(atob(normalized + padding));
    } catch {
      return null;
    }
  }

  function _isTokenExpired(token, skewSeconds = 30) {
    const payload = _decodeTokenPayload(token);
    if (!payload?.exp) return false;
    return payload.exp <= Math.floor(Date.now() / 1000) + skewSeconds;
  }

  function _getAuthHeader(headers = {}) {
    return headers.Authorization || headers.authorization || '';
  }

  // The admin PIN is no longer kept on the device (security audit 2026-11-22): when the admin's login
  // has run out (12 h), the admin page is asked to show its PIN screen again.
  async function _resolveAdminPin(pin) {
    const resolved = String(pin || '').trim();
    if (!resolved) {
      try { window.dispatchEvent(new Event('tb-admin-login-needed')); } catch { /* no window */ }
      const err = new Error('Admin login संपलं — PIN पुन्हा टाका');
      err.code = 'ADMIN_LOGIN_NEEDED';
      throw err;
    }
    return resolved;
  }
  // "remember this device 30 days" (Google Authenticator step): the key the server gave this device
  const ADMIN_DEVICE_KEY = 'tb_admin_device_key';
  const _adminDeviceKey = () => { try { return localStorage.getItem(ADMIN_DEVICE_KEY) || ''; } catch { return ''; } };

  async function _resolveStudentCredentials(input = {}) {
    const source = input && typeof input === 'object'
      ? input
      : { student_code: input };

    const preferredCode = String(source.student_code || source.studentCode || '').trim().toUpperCase();
    const preferredPin  = String(source.pin || '').trim();
    const savedCode     = String(await DB.getSetting('student_code', '').catch(() => '') || '').trim().toUpperCase();
    const savedPin      = String(await DB.getSetting('student_pin', '').catch(() => '') || '').trim();

    return {
      student_code: preferredCode || savedCode,
      pin: preferredPin || savedPin,
    };
  }

  async function _storeStudentProfile(user = {}, credentials = {}) {
    const studentCode = String(user.student_code || credentials.student_code || '').trim().toUpperCase();
    const profile = {
      id: user.id || '',
      name: String(user.name || '').trim(),
      student_code: studentCode,
      mobile: String(user.mobile || '').trim(),
      status: String(user.status || 'active').trim(),
      assigned_batches: Array.isArray(user.assigned_batches)
        ? [...new Set(user.assigned_batches.map(item => String(item || '').trim()).filter(Boolean))]
        : [],
      expiry_date: String(user.expiry_date || '').trim(),
      // 'free' = free chapters only (unpaid / expired); anything else, incl. an
      // older server that doesn't send it, means full access.
      access_level: user.access_level === 'free' ? 'free' : 'full',
      // Free tier: when the free part closes (5 days, owner 2026-11-15). Kept on the phone so the app
      // locks on time even offline; server_seen = latest server clock seen (a phone clock turned back
      // does not reopen it).
      free_until: String(user.free_until || '').trim(),
      maha_free_n: Math.max(0, Number(user.maha_free_n) || 0),   // 📨 extra free महा-Tests earned on Telegram
      school_name: String(user.school_name || '').trim(),   // 📊 the progress card (2026-12-04)
      engine_courses: (rememberEngineCourses(user.engine_courses, true), undefined),
      engine_groups: (rememberEngineGroups({ groups: user.engine_groups }), undefined),
      server_seen: (() => { const a = Date.parse(user.server_time || '') || 0; if (a) _setClockMax(a); return new Date(Math.max(a, Date.now())).toISOString(); })(),
      // Free-part visitor (no login): see startGuestSession / student-app/guest.js.
      guest: user.guest === true,
    };

    await Promise.all([
      DB.setSetting('student_profile', profile).catch(() => {}),
      DB.setSetting('student_name', profile.name).catch(() => {}),
      DB.setSetting('student_code', profile.student_code).catch(() => {}),
      DB.setSetting('student_allowed_batches', profile.assigned_batches).catch(() => {}),
    ]);
  }

  async function getStudentProfile() {
    return await DB.getSetting('student_profile', null).catch(() => null);
  }

  // ── 🎓 engine courses (owner 2026-12-05): course name → fixed engine key (sch4-mr, sch7-en …) from the server ──
  // The app reads the key, never guesses from the name — except for an older course the server has no key for.
  const ENG_KEY = 'nks_engine_courses';
  function engineCourseMap() { try { return JSON.parse(localStorage.getItem(ENG_KEY) || '{}') || {}; } catch { return {}; } }
  function rememberEngineCourses(map, replace = false) {
    if (!map || typeof map !== 'object') return;
    try { localStorage.setItem(ENG_KEY, JSON.stringify(replace ? map : { ...engineCourseMap(), ...map })); } catch { /* private mode */ }
  }
  // ── 🎒 / 🎯 the course group (owner 2026-12-09): key → 'school' | 'exam' from the server's course registry
  // (utils/engineCourses.js COURSES), kept on the phone with the "लवकरच" lists. Every feature asks engineGroupOf —
  // never a course's name. A class with no engine key (8th NMMS …) or nothing known yet = 'school'.
  const ENG_GROUP_KEY = 'nks_engine_groups';
  function engineGroups() { try { return JSON.parse(localStorage.getItem(ENG_GROUP_KEY) || '{}') || {}; } catch { return {}; } }
  function rememberEngineGroups(p) {
    if (!p || typeof p !== 'object') return;
    const cur = engineGroups(), next = { ...cur };
    if (p.groups && typeof p.groups === 'object') next.groups = { ...(cur.groups || {}), ...p.groups };
    if (p.names && typeof p.names === 'object') next.names = { ...(cur.names || {}), ...p.names };
    if (p.coming_soon && typeof p.coming_soon === 'object') next.coming_soon = p.coming_soon;
    try { localStorage.setItem(ENG_GROUP_KEY, JSON.stringify(next)); } catch { /* private mode */ }
  }
  function engineGroupOf(nameOrKey) {
    const n = String(nameOrKey || '').trim(), g = engineGroups();
    if (g.groups?.[n]) return g.groups[n];                // a key
    const k = engineKeyOf(n);
    if (k && g.groups?.[k]) return g.groups[k];
    return g.names?.[n] || 'school';
  }
  // the engine exam of a key: sch4-mr → '4', sch7-en → '7'; every other prefix is the exam itself: tet1-mr → 'tet1',
  // aissee6-en → 'aissee6' (2026-12-10: the digits alone would make AISSEE Class 6 look like exam '6')
  function engineExamOf(key) { const p = String(key || '').split('-')[0]; return /^sch\d+$/.test(p) ? p.slice(3) : p; }
  function engineKeyOf(name) {
    const n = String(name || ''), m = engineCourseMap();
    if (m[n]) return m[n];
    if (!/शिष्यवृत्ती|scholarship/i.test(n)) return '';
    const ex = /(^|[^0-9])4\s*(थी|th)|चौथी/i.test(n) ? '4' : /(^|[^0-9])7\s*(वी|th)|सातवी/i.test(n) ? '7' : '';
    return ex ? `sch${ex}-${/semi|सेमी/i.test(n) ? 'semi' : /english/i.test(n) ? 'en' : 'mr'}` : '';
  }

  // ── 📂 the course the student works in (owner 2026-12-22: "एक student 2 किंवा जास्त course घेतले असतील तर"):
  // the course last opened on the course page; never opened → the first engine course (4थी / 7वी / MAHATET / AISSEE …),
  // else the first course. The engine, Digital Teacher, Study Plan and reports all follow it, so every course of a
  // student with two or more courses gets its own Test 1–4 (it used to be only the first assigned course).
  const ACTIVE_KEY = 'nks_active_course';
  function activeBatch(profile) {
    const list = Array.isArray(profile?.assigned_batches) ? profile.assigned_batches.filter(Boolean) : [];
    if (!list.length) return '';
    let a = ''; try { a = localStorage.getItem(ACTIVE_KEY) || ''; } catch { /* private mode */ }
    if (a && list.includes(a)) return a;
    return list.find(b => engineKeyOf(b)) || list[0];
  }
  function setActiveBatch(name) { if (!name) return; try { localStorage.setItem(ACTIVE_KEY, String(name)); } catch { /* private mode */ } }

  // ── a clock that never goes back (owner 2026-12-05) ──
  // The free days and a paid plan end on time offline too: every check remembers the latest phone time seen,
  // so turning the phone's date back does not reopen anything. The server's time (login / me) resets it, so a
  // phone clock that was wrongly ahead heals at the next online open.
  const CLOCK_KEY = 'nks_clock_max';
  function _clockMax() { try { return Number(localStorage.getItem(CLOCK_KEY)) || 0; } catch { return 0; } }
  function _setClockMax(ms) { try { localStorage.setItem(CLOCK_KEY, String(Math.round(ms))); } catch { /* private mode */ } }
  function safeNow(profile) {
    const now = Date.now(), max = _clockMax();
    if (now > max) _setClockMax(now);
    return Math.max(now, max, Date.parse(profile?.server_seen || '') || 0);
  }

  async function clearStudentProfile() {
    await Promise.all([
      DB.setSetting('student_profile', null).catch(() => {}),
      DB.setSetting('student_name', '').catch(() => {}),
      DB.setSetting('student_code', '').catch(() => {}),
      DB.setSetting('student_pin', '').catch(() => {}),
      DB.setSetting('student_allowed_batches', []).catch(() => {}),
    ]);
  }

  async function _storeTeacherProfile(user = {}, credentials = {}) {
    const profile = {
      id: user.id || '',
      name: String(user.name || '').trim(),
      teacher_code: String(user.teacher_code || credentials.teacher_code || '').trim().toUpperCase(),
      mobile: String(user.mobile || '').trim(),
      institute_name: String(user.institute_name || '').trim(),
      partner_type: String(user.partner_type || '').trim(),
      assigned_students: Array.isArray(user.assigned_students) ? user.assigned_students : [],
    };
    await Promise.all([
      DB.setSetting('teacher_profile', profile).catch(() => {}),
      DB.setSetting('teacher_code', profile.teacher_code).catch(() => {}),
    ]);
    return profile;
  }

  async function getTeacherProfile() {
    return await DB.getSetting('teacher_profile', null).catch(() => null);
  }

  async function clearTeacherProfile() {
    await Promise.all([
      DB.setSetting('teacher_profile', null).catch(() => {}),
      DB.setSetting('teacher_code', '').catch(() => {}),
      DB.setSetting('teacher_pin', '').catch(() => {}),
    ]);
  }

  async function _storeParentProfile(user = {}, credentials = {}) {
    const profile = {
      id: user.id || '',
      name: String(user.name || '').trim(),
      parent_code: String(user.parent_code || credentials.parent_code || '').trim().toUpperCase(),
      mobile: String(user.mobile || '').trim(),
      children: Array.isArray(user.children) ? user.children : [],
    };
    await Promise.all([
      DB.setSetting('parent_profile', profile).catch(() => {}),
      DB.setSetting('parent_code', profile.parent_code).catch(() => {}),
    ]);
    return profile;
  }

  async function getParentProfile() {
    return await DB.getSetting('parent_profile', null).catch(() => null);
  }

  async function clearParentProfile() {
    await Promise.all([
      DB.setSetting('parent_profile', null).catch(() => {}),
      DB.setSetting('parent_code', '').catch(() => {}),
      DB.setSetting('parent_pin', '').catch(() => {}),
    ]);
  }

  function markExpired(message, expiryDate = '') {
    const payload = { message: message || 'Account expired', expiryDate, at: Date.now() };
    clearAdminToken();
    clearStudentToken();
    clearTeacherToken();
    clearParentToken();
    localStorage.setItem(EXPIRED_STATE_KEY, JSON.stringify(payload));
    window.dispatchEvent(new CustomEvent('teachingboard:expired', { detail: payload }));
    DB.setSetting('student_profile', null).catch(() => {});
  }

  function _sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // A request the network never answers used to wait for ever (a button stayed on "⏳ …"). Each request now
  // has a time limit (options.timeoutMs; 0 = none); a timed-out request is not repeated (network audit 2026-11-21).
  async function safeFetch(url, options = {}, retries = 3) {
    const limit = options.signal ? 0 : Number(options.timeoutMs) || 0;
    const ac = limit ? new AbortController() : null;
    const timer = ac ? setTimeout(() => ac.abort(), limit) : null;
    try {
      const response = await fetch(url, ac ? { ...options, signal: ac.signal } : options);
      if (timer) clearTimeout(timer);
      if (retries > 0 && [408, 429, 500, 502, 503, 504].includes(response.status)) {
        await _sleep((4 - retries) * 250);
        return safeFetch(url, options, retries - 1);
      }
      return response;
    } catch (err) {
      if (timer) clearTimeout(timer);
      if (ac?.signal.aborted) { const e = new Error('Internet हळू आहे — थोड्या वेळाने पुन्हा प्रयत्न करा'); e.code = 'TIMEOUT'; throw e; }
      if (retries > 0) {
        await _sleep((4 - retries) * 250);
        return safeFetch(url, options, retries - 1);
      }
      // no connection: a sentence the child understands instead of "Failed to fetch"
      if (err instanceof TypeError || !navigator.onLine) { const e = new Error('📶 Internet नाही — internet चालू करून पुन्हा प्रयत्न करा'); e.code = 'OFFLINE'; e.cause = err; throw e; }
      throw err;
    }
  }

  // ════════════════════════
  // FETCH WRAPPER
  // ════════════════════════

  async function _refreshSessionForToken(token) {
    const payload = _decodeTokenPayload(token);
    if (!payload?.role) return '';

    if (payload.role === 'admin') {
      clearAdminToken();
      const adminPin = await _resolveAdminPin();
      const loginPayload = await loginAdmin(adminPin);
      return loginPayload?.token || '';
    }

    if (payload.role === 'student' && payload.guest) {
      clearStudentToken();
      const guestPayload = await startGuestSession({});
      return guestPayload?.token || '';
    }

    if (payload.role === 'student') {
      clearStudentToken();
      const loginPayload = await loginStudent({ student_code: payload.student_code || '' });
      return loginPayload?.token || '';
    }

    if (payload.role === 'teacher') {
      clearTeacherToken();
      const savedPin = String(await DB.getSetting('teacher_pin', '').catch(() => '') || '').trim();
      if (!savedPin) return '';
      const loginPayload = await loginTeacher(payload.teacher_code || '', savedPin);
      return loginPayload?.token || '';
    }

    if (payload.role === 'parent') {
      clearParentToken();
      const savedPin = String(await DB.getSetting('parent_pin', '').catch(() => '') || '').trim();
      if (!savedPin) return '';
      const loginPayload = await loginParent(payload.parent_code || '', savedPin);
      return loginPayload?.token || '';
    }

    return '';
  }

  // ── one request for the same GET asked twice at app open (audit 2026-11-21) ──
  // Callers that ask within ttlMs share one answer (each gets its own copy). Any POST / PUT / DELETE
  // (login, payment, saves) clears all of them, so nothing old is ever used after a change.
  const _shared = new Map();
  const _copy = v => { if (!v || typeof v !== 'object') return v; try { return structuredClone(v); } catch { return JSON.parse(JSON.stringify(v)); } };
  // ttlMs may be a function of the answer (e.g. "until the next paper starts"); fresh: ask the server anyway
  function _sharedGet(key, ttlMs, fn, { fresh = false } = {}) {
    const hit = _shared.get(key);
    if (hit && (hit.pending || (!fresh && Date.now() - hit.at < hit.ttl))) return hit.p.then(_copy);
    const entry = { pending: true, at: 0, ttl: 0, p: null };
    entry.p = Promise.resolve().then(fn).then(v => {
      entry.pending = false; entry.at = Date.now();
      try { entry.ttl = typeof ttlMs === 'function' ? Math.max(0, Number(ttlMs(v)) || 0) : ttlMs; } catch { entry.ttl = 0; }
      return v;
    }, err => { if (_shared.get(key) === entry) _shared.delete(key); throw err; });
    _shared.set(key, entry);
    if (_shared.size > 50) for (const [k, e] of _shared) if (!e.pending && Date.now() - e.at > 60000) _shared.delete(k);
    return entry.p.then(_copy);
  }

  async function request(path, options = {}, authRetry = true) {
    if (options.method && String(options.method).toUpperCase() !== 'GET') _shared.clear();
    const url     = `${getApiUrl()}${path}`;
    const headers = { ...(options.headers || {}) };
    // big downloads (the whole bank) may take long on 2G: no limit; login waits for a sleeping server
    // only in the student / teacher / parent app; the admin and team apps keep waiting (long imports, uploads)
    const staffApp = typeof location !== 'undefined' && /\/(admin-app|team-app)\//.test(location.pathname || '');
    if (options.timeoutMs === undefined && staffApp) options = { ...options, timeoutMs: 0 };
    if (options.timeoutMs === undefined) {
      const big = /^\/(questions|quizzes|sls\/full-sync)(\?|$)/.test(path) || /import|bulk|upload|generate|pdf/i.test(path);
      const get = !options.method || String(options.method).toUpperCase() === 'GET';
      options = { ...options, timeoutMs: big ? 0 : path === '/auth/login' ? 120000 : get ? 60000 : 90000 };
    }
    if (!headers['Content-Type'] && options.body !== undefined) {
      headers['Content-Type'] = 'application/json';
    }

    const response = await safeFetch(url, { ...options, headers });
    let payload = null;
    try { payload = await response.json(); } catch { payload = null; }

    if (response.status === 401 && authRetry && path !== '/auth/login') {
      const authHeader = _getAuthHeader(headers);
      const token = authHeader.startsWith('Bearer ')
        ? authHeader.slice(7).trim()
        : '';

      if (token) {
        try {
          const refreshedToken = await _refreshSessionForToken(token);
          if (refreshedToken) {
            const retryHeaders = {
              ...headers,
              Authorization: `Bearer ${refreshedToken}`,
            };
            delete retryHeaders.authorization;
            return request(path, { ...options, headers: retryHeaders }, false);
          }
        } catch {
          // Fall through to the original 401 below.
        }
      }
    }

    if (!response.ok) {
      if (response.status === 403 && payload?.code === 'ACCOUNT_EXPIRED') {
        markExpired(payload.message, payload.expiryDate);
      } else if (response.status === 403 && ['ACCOUNT_BLOCKED', 'ACCOUNT_PENDING'].includes(payload?.code)) {
        clearStudentToken();
      } else if (response.status === 403 && payload?.code === 'CHAPTER_LOCKED') {
        window.dispatchEvent(new CustomEvent('teachingboard:locked', { detail: payload }));
      } else if (response.status === 403 && payload?.code === 'GUEST_SIGNUP_REQUIRED') {
        window.dispatchEvent(new CustomEvent('teachingboard:guest-signup', { detail: { path } }));
      } else if (response.status === 401 && path !== '/auth/login') {
        window.dispatchEvent(new CustomEvent('teachingboard:unauthorized', { detail: { path } }));
      }
      const err = new Error(payload?.message || `Request failed: ${response.status}`);
      if (payload?.code) err.code = payload.code;
      err.status = response.status;
      throw err;
    }
    return payload;
  }

  // ════════════════════════
  // AUTH
  // ════════════════════════

  // extra: { otp, recovery, remember } — the Google Authenticator step (backend utils/adminSecurity.js)
  async function loginAdmin(pin, extra = {}) {
    const payload = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ role: 'admin', pin, device_key: _adminDeviceKey(), ...extra }),
    });
    clearExpiredState();
    if (payload?.token) setAdminToken(payload.token);
    if (payload?.device_key) { try { localStorage.setItem(ADMIN_DEVICE_KEY, payload.device_key); } catch { /* private mode */ } }
    return payload;
  }
  // Admin › Settings › 🔐 सुरक्षा (backend routes/adminSecurityRoutes.js)
  async function adminSecurity(method, path = '', body) {
    const token = await ensureAdminSession();
    return request(`/admin/security${path}`, { method, headers: { Authorization: `Bearer ${token}` }, body: body ? JSON.stringify(body) : undefined });
  }

  // The phone's per-student local data (attempt history, stats, notes and
  // exercise caches) belongs to whoever last logged in. Every student login
  // passes through loginStudent, so this is the one place that guarantees a
  // different student never sees or inherits the previous one's data — no
  // matter which screen the switch happened from. The upload queue is kept:
  // its results are owner-tagged and wait for their own student (core/sync.js).
  const LOCAL_DATA_OWNER_KEY = 'local_data_owner';

  async function _claimLocalDataFor(studentCode) {
    const code = String(studentCode || '').trim().toUpperCase();
    if (!code) return;
    const owner = String(await DB.getSetting(LOCAL_DATA_OWNER_KEY, '').catch(() => '') || '');
    if (owner && owner !== code) {
      await DB.clearStudentLocalData?.({ keepQueue: true }).catch(() => {});
    }
    if (owner !== code) await DB.setSetting(LOCAL_DATA_OWNER_KEY, code).catch(() => {});
  }

  async function loginStudent(input = {}) {
    const credentials = await _resolveStudentCredentials(input);
    if (!credentials.student_code) throw new Error('Student code is required');
    if (!credentials.pin) throw new Error('Student PIN is required');

    const payload = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ role: 'student', student_code: credentials.student_code, pin: credentials.pin, device_id: input.device_id || '' }),
    });
    clearExpiredState();
    await _claimLocalDataFor(payload?.user?.student_code || credentials.student_code);
    if (payload?.token) setStudentToken(payload.token);
    await Promise.all([
      DB.setSetting('student_pin', credentials.pin).catch(() => {}),
      _storeStudentProfile(payload?.user || {}, credentials),
    ]);
    return payload;
  }

  async function ensureAdminSession(pin = '') {
    const existing = getAdminToken();
    if (existing && !_isTokenExpired(existing)) return existing;
    clearAdminToken();

    const payload = await loginAdmin(await _resolveAdminPin(pin));
    return payload.token;
  }

  async function ensureStudentSession(input = {}) {
    const existing = getStudentToken();
    if (existing && !_isTokenExpired(existing)) return existing;
    clearStudentToken();

    const savedProfile = await getStudentProfile().catch(() => null);
    if (savedProfile?.guest) return (await startGuestSession({})).token;

    const payload = await loginStudent(input);
    return payload.token;
  }

  // ════════════════════════
  // GUEST (free part, no login) — docs/PLAN_guest_funnel.md
  // ════════════════════════
  // The guest token is kept like a student token, and the guest profile like a
  // student profile with guest: true, so the whole app (sync, Home, Notes,
  // Exercise, Test player) works unchanged; the server only ever serves the
  // free chapters to it.
  const GUEST_STATE_KEY = 'guest_state';

  async function getGuestState() {
    return await DB.getSetting(GUEST_STATE_KEY, null).catch(() => null) || {};
  }

  async function setGuestState(patch = {}) {
    const next = { ...(await getGuestState()), ...patch };
    await DB.setSetting(GUEST_STATE_KEY, next).catch(() => {});
    return next;
  }

  async function isGuest() {
    return !!(await getStudentProfile().catch(() => null))?.guest;
  }

  function _guestAuthHeaders() {
    const t = getStudentToken();
    const p = t ? _decodeTokenPayload(t) : null;
    return p?.guest && !_isTokenExpired(t) ? { Authorization: `Bearer ${t}` } : {};
  }

  async function fetchGuestBatches() {
    const payload = await request('/guest/batches');
    const list = Array.isArray(payload?.data) ? payload.data : [];
    rememberEngineCourses(Object.fromEntries(list.filter(b => b.engine_key).map(b => [b.name, b.engine_key])));   // engine courses by key (guests too)
    rememberEngineGroups({ names: Object.fromEntries(list.filter(b => b.engine_group).map(b => [b.name, b.engine_group])) });
    return list;
  }

  // New guest, or the same guest picking another class / giving a name.
  // Meta's click id on a Facebook / Instagram ad link (&fbclid=…), read once at load
  // (the address bar can be cleaned up later). Goes to our server only with a new guest session.
  const _FBCLID = (() => { try { return (new URLSearchParams(location.search).get('fbclid') || '').slice(0, 300); } catch { return ''; } })();
  // Google's click id on a Google / YouTube ad link (&gclid=… / &gbraid=… / &wbraid=…), same rules
  const _GCLICK = (() => {
    try { const q = new URLSearchParams(location.search), o = {}; for (const k of ['gclid', 'gbraid', 'wbraid']) { const v = (q.get(k) || '').slice(0, 300); if (v) o[k] = v; } return o; } catch { return {}; }
  })();

  async function startGuestSession({ batch, name, src, ref, resume_gid, link_batch, app } = {}) {
    const state = await getGuestState();
    const body = {
      resume_gid: resume_gid || undefined,
      app: resume_gid && app ? true : undefined,   // continued inside the app (not the child's link in a browser)
      batch: batch || state.batch || '',
      name: name !== undefined ? name : (state.name || ''),
      src: src || state.src || '',
      ref: ref || state.ref || '',
      link_batch: link_batch || undefined,
      fbclid: src === 'ad' && _FBCLID ? _FBCLID : undefined,
      ...(src === 'ad' ? _GCLICK : {}),
    };
    const payload = await request('/guest/session', {
      method: 'POST',
      headers: _guestAuthHeaders(),
      body: JSON.stringify(body),
    }, false);
    const user = payload?.profile || {};
    await _claimLocalDataFor(user.student_code);
    if (payload?.token) setStudentToken(payload.token);
    await Promise.all([
      DB.setSetting('student_pin', '').catch(() => {}),
      _storeStudentProfile({ ...user, id: `guest:${user.gid}`, status: 'active', guest: true }),
      setGuestState({ gid: user.gid, batch: user.assigned_batches?.[0] || body.batch, name: user.name || '', src: body.src, ref: body.ref, has_parent_mobile: !!user.has_parent_mobile, offer: payload?.offer || state.offer || null }),
    ]);
    return payload;
  }

  async function _guestPost(path, body) {
    const token = await ensureStudentSession();
    return request(path, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(body || {}) });
  }

  // Funnel step (browsed, engaged, shared_friend, shared_parent, offer_seen,
  // checkout) — fire and forget, counted once per guest by the server.
  // a visitor's engine test (the first few only — the bot and the offer need to know the family started)
  function guestEngineTest(body) { return _guestPost('/guest/engine-test', body); }
  function guestEvent(step) {
    if (!navigator.onLine) return;
    _guestPost('/guest/event', { step }).catch(() => {});
  }

  async function saveGuestContact(parentMobile) {
    const payload = await _guestPost('/guest/contact', { parent_mobile: parentMobile, consent: true });
    await setGuestState({ has_parent_mobile: true });
    return payload;
  }

  async function saveGuestDeviceToken(deviceToken) {
    return _guestPost('/guest/device-token', { device_token: deviceToken });
  }

  async function claimGuestOffer() {
    const payload = await _guestPost('/guest/offer', {});
    if (payload?.offer) await setGuestState({ offer: payload.offer });
    return payload?.offer || null;
  }

  async function fetchGuestRank(quizId) {
    const token = await ensureStudentSession();
    const payload = await request(`/guest/rank/${encodeURIComponent(quizId)}`, { headers: { Authorization: `Bearer ${token}` } });
    return payload?.data || null;
  }

  async function fetchStudentMe() {
    const token = await ensureStudentSession();
    const payload = await _sharedGet('me|' + token, 3000, () => request('/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    }));
    if (payload?.user) {
      await _storeStudentProfile(payload.user);
    }
    return payload?.user || null;
  }

  async function loginTeacher(teacher_code, pin) {
    const code = String(teacher_code || '').trim().toUpperCase();
    const p    = String(pin || '').trim();
    if (!code) throw new Error('Teacher code is required');
    if (!p)    throw new Error('Teacher PIN is required');

    const payload = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ role: 'teacher', teacher_code: code, pin: p }),
    });
    if (payload?.token) setTeacherToken(payload.token);
    await Promise.all([
      DB.setSetting('teacher_pin', p).catch(() => {}),
      _storeTeacherProfile(payload?.user || {}, { teacher_code: code }),
    ]);
    return payload;
  }

  async function loginParent(parent_code, pin) {
    const code = String(parent_code || '').trim().toUpperCase();
    const p    = String(pin || '').trim();
    if (!code) throw new Error('Parent code is required');
    if (!p)    throw new Error('Parent PIN is required');

    const payload = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ role: 'parent', parent_code: code, pin: p }),
    });
    if (payload?.token) setParentToken(payload.token);
    await Promise.all([
      DB.setSetting('parent_pin', p).catch(() => {}),
      _storeParentProfile(payload?.user || {}, { parent_code: code }),
    ]);
    return payload;
  }

  async function ensureTeacherSession() {
    const existing = getTeacherToken();
    if (existing && !_isTokenExpired(existing)) return existing;
    clearTeacherToken();
    const profile = await getTeacherProfile().catch(() => null);
    const code    = String(profile?.teacher_code || '').trim();
    const pin     = String(await DB.getSetting('teacher_pin', '').catch(() => '') || '').trim();
    if (!code || !pin) throw new Error('Teacher session expired — please log in again');
    const payload = await loginTeacher(code, pin);
    return payload.token;
  }

  async function ensureParentSession() {
    const existing = getParentToken();
    if (existing && !_isTokenExpired(existing)) return existing;
    clearParentToken();
    const profile = await getParentProfile().catch(() => null);
    const code    = String(profile?.parent_code || '').trim();
    const pin     = String(await DB.getSetting('parent_pin', '').catch(() => '') || '').trim();
    if (!code || !pin) throw new Error('Parent session expired — please log in again');
    const payload = await loginParent(code, pin);
    return payload.token;
  }

  // ════════════════════════
  // DATA MAPPERS
  // ════════════════════════

  function backendAnswerToFrontend(answer) {
    const map = { option1: 'A', option2: 'B', option3: 'C', option4: 'D' };
    return map[String(answer || '').trim()] || 'A';
  }

  function frontendAnswerToBackend(answer) {
    const map = {
      A: 'option1', B: 'option2', C: 'option3', D: 'option4',
      option1: 'option1', option2: 'option2', option3: 'option3', option4: 'option4',
    };
    return map[String(answer || '').trim()] || 'option1';
  }

  function normalizeOptionImages(optionImages = {}) {
    if (!optionImages || typeof optionImages !== 'object') {
      return { A: null, B: null, C: null, D: null };
    }
    return {
      A: String(optionImages.A || '').trim() || null,
      B: String(optionImages.B || '').trim() || null,
      C: String(optionImages.C || '').trim() || null,
      D: String(optionImages.D || '').trim() || null,
    };
  }

  function normalizeBackendOptionImages(question = {}) {
    if (Array.isArray(question.option_images)) {
      return {
        A: String(question.option_images[0] || '').trim() || null,
        B: String(question.option_images[1] || '').trim() || null,
        C: String(question.option_images[2] || '').trim() || null,
        D: String(question.option_images[3] || '').trim() || null,
      };
    }
    return normalizeOptionImages(question.option_images);
  }

  function toFrontendQuestion(question, meta = {}) {
    const type = (['mcq','tf','fib','mtp'].includes(question.type) ? question.type : 'mcq');
    const base = {
      q_id      : meta.q_id || question.q_id || `api_${question.id}`,
      backend_id: question.id || question._id || question.q_id || null,
      // '' means "explicitly unlinked from a deleted batch" (server's
      // intentional unlink-don't-delete design) — that must stay empty, not
      // fall back to REMOTE_BATCH. Only missing (undefined/null) fields —
      // truly legacy questions that never had one — get the fallback.
      batch     : meta.batch      ?? question.batch      ?? REMOTE_BATCH,
      subject   : meta.subject    ?? question.subject    ?? REMOTE_SUBJECT,
      chapter   : meta.chapter    ?? question.chapter    ?? REMOTE_CHAPTER,
      question  : question.question,
      difficulty: meta.difficulty || question.difficulty || 'medium',
      type,
      tags      : question.tags   || [],
      image     : question.image  || null,
      option_images: normalizeBackendOptionImages(question),
      // the 💡 solution (reasoning questions' steps + युक्ती) — a bank sync used to wipe it
      explanation: String(question.explanation || '').trim(),
      source    : 'api',
      synced_at : Date.now(),
    };

    if (type === 'mcq') {
      if (question.options && typeof question.options === 'object' && !Array.isArray(question.options)) {
        base.options = {
          A: question.options.A || '',
          B: question.options.B || '',
          C: question.options.C || '',
          D: question.options.D || '',
        };
        const normalizedAnswer = String(question.answer || '').trim().toUpperCase();
        base.answer = ['A', 'B', 'C', 'D'].includes(normalizedAnswer)
          ? normalizedAnswer
          : backendAnswerToFrontend(question.answer);
      } else {
        base.options = { A: question.option1 || '', B: question.option2 || '', C: question.option3 || '', D: question.option4 || '' };
        base.answer  = backendAnswerToFrontend(question.answer);
      }
    } else if (type === 'tf') {
      base.options = { A: 'True', B: 'False' };
      base.answer  = question.answer || 'True';
    } else if (type === 'fib') {
      base.answer  = question.answer || '';
    } else if (type === 'mtp') {
      base.pairs   = question.pairs || [];
      base.answer  = question.answer || '';
    }

    return base;
  }

  function toBackendQuestion(question) {
    const type = question.type || 'mcq';
    const base = {
      question  : question.question,
      type,
      difficulty: question.difficulty || 'medium',
      batch     : question.batch      || '',
      subject   : question.subject    || '',
      chapter   : question.chapter    || '',
      tags      : question.tags       || [],
      image     : question.image      || null,
      option_images: normalizeOptionImages(question.option_images),
      explanation: question.explanation || '',
    };

    if (type === 'mcq') {
      base.options = {
        A: question.options?.A || '',
        B: question.options?.B || '',
        C: question.options?.C || '',
        D: question.options?.D || '',
      };
      base.option1 = question.options?.A || '';
      base.option2 = question.options?.B || '';
      base.option3 = question.options?.C || '';
      base.option4 = question.options?.D || '';
      base.option1_image = base.option_images.A;
      base.option2_image = base.option_images.B;
      base.option3_image = base.option_images.C;
      base.option4_image = base.option_images.D;
      base.answer  = question.answer || 'A';
    } else if (type === 'tf') {
      base.options = { A: 'True', B: 'False' };
      base.option1 = 'True';
      base.option2 = 'False';
      base.answer  = question.answer || 'True';
    } else if (type === 'fib') {
      base.answer  = question.answer || '';
    } else if (type === 'mtp') {
      base.pairs   = question.pairs || [];
      base.answer  = question.answer || '';
    }

    return base;
  }

  function normalizeLessonContent(content) {
    if (content && typeof content === 'object') return content;
    return { body: String(content || '').trim() };
  }

  function _toBackendSubmittedAnswer(question, givenAnswer) {
    if (givenAnswer === undefined || givenAnswer === null) return '';

    const normalizedGiven = String(givenAnswer).trim();
    if (!normalizedGiven) return '';

    if (question?.type === 'fib') {
      return normalizedGiven;
    }

    if (question?.options && typeof question.options === 'object' && !Array.isArray(question.options)) {
      return String(question.options[normalizedGiven] || normalizedGiven).trim();
    }

    return normalizedGiven;
  }

  // ════════════════════════
  // FETCH ENDPOINTS
  // ════════════════════════

  async function fetchQuiz(limit = 20) {
    const profile = await getStudentProfile();
    const token   = profile?.student_code ? await ensureStudentSession().catch(() => '') : '';
    const query   = `/questions?limit=${limit}`;
    const payload = await request(query, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    return payload?.data || [];
  }

  async function fetchPublishedQuizzes() {
    const profile = await getStudentProfile();
    const token   = profile?.student_code ? await ensureStudentSession().catch(() => '') : '';
    const payload = await request('/quizzes?status=published', {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    return payload?.data || [];
  }

  // Tests "only what changed" (owner 2026-11-27): every test's version (a few KB, no questions) — null when the
  // server is older and does not know ?versions=1 (then the app downloads the whole list as before)
  async function fetchQuizVersions() {
    const profile = await getStudentProfile();
    const token   = profile?.student_code ? await ensureStudentSession().catch(() => '') : '';
    const payload = await request('/quizzes?status=published&versions=1', {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    return payload && payload.versions && typeof payload.versions === 'object' ? payload.versions : null;
  }
  // …and just these tests, in full (the same items as the whole list)
  async function fetchQuizzesByIds(ids) {
    const profile = await getStudentProfile();
    const token   = profile?.student_code ? await ensureStudentSession().catch(() => '') : '';
    const payload = await request(`/quizzes?status=published&ids=${ids.map(encodeURIComponent).join(',')}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    return payload?.data || [];
  }

  async function fetchQuizById(quizId) {
    const cleanId = String(quizId || '').trim();
    if (!cleanId) throw new Error('quiz id is required');

    const profile = await getStudentProfile();
    const token   = profile?.student_code ? await ensureStudentSession().catch(() => '') : '';
    const payload = await request(`/quizzes/${encodeURIComponent(cleanId)}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    return payload?.data || null;
  }

  // Admin-only — server-side random MCQ pick for the Mixed Test Paper
  // Builder's "random" sections (testBuilder.js). Each call re-rolls a
  // fresh $sample from the matching Question pool.
  async function generateQuizQuestions(sections) {
    const token = await ensureAdminSession();
    const payload = await request('/quizzes/generate-questions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ sections }),
    });
    return payload?.data || [];
  }

  // Admin-only — reusable Paper Patterns (e.g. "NMMS Pattern") for the
  // Mixed Test Paper Builder. save() upserts by pattern_id when present.
  async function fetchQuizPatterns() {
    const token = await ensureAdminSession();
    const payload = await request('/quiz-patterns', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  async function saveQuizPattern(pattern) {
    const token = await ensureAdminSession();
    const payload = await request('/quiz-patterns', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(pattern),
    });
    return payload?.data || null;
  }

  async function deleteQuizPattern(patternId) {
    const token = await ensureAdminSession();
    return request(`/quiz-patterns/${encodeURIComponent(patternId)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function fetchLessons(limit = 50) {
    const profile = await getStudentProfile();
    const token   = profile?.student_code ? await ensureStudentSession() : '';
    const query   = `/lessons?limit=${limit}`;
    const payload = await request(query, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    return payload?.data || [];
  }

  async function fetchQuestions(pin = '') {
    const token   = await ensureAdminSession(pin);
    const payload = await request('/questions', { headers: { Authorization: `Bearer ${token}` } });
    return payload?.data || [];
  }

  // ════════════════════════
  // WRITE ENDPOINTS
  // ════════════════════════

  async function addQuestion(question, pin = '') {
    const token = await ensureAdminSession(pin);
    return request('/questions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(toBackendQuestion(question)),
    });
  }

  // Many questions at once into the server question bank (Paper Builder / महा-Test read it).
  async function bulkSaveQuestions(questions) {
    const token = await ensureAdminSession();
    return request('/questions/bulk', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ questions: questions.map(q => ({ ...toBackendQuestion(q), q_id: q.q_id })) }),
    });
  }

  // Small figure PNGs (data URLs, at most 10 per call) -> Cloudinary URLs.
  async function uploadFigures(images) {
    const token = await ensureAdminSession();
    const payload = await request('/questions/figures/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ images }),
    });
    return payload?.urls || [];
  }

  async function updateQuestion(backendId, question, pin = '') {
    const token = await ensureAdminSession(pin);
    return request(`/questions/${backendId}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(toBackendQuestion(question)),
    });
  }

  async function deleteQuestion(backendId, pin = '') {
    const token = await ensureAdminSession(pin);
    return request(`/questions/${backendId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function deleteQuiz(backendId, pin = '') {
    const token = await ensureAdminSession(pin);
    const rawId = String(backendId || '').trim();
    if (!rawId) throw new Error('quiz id is required');
    const cleanId = encodeURIComponent(rawId);
    return request(`/quizzes/${cleanId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function createLesson(lesson, pin = '') {
    const token = await ensureAdminSession(pin);
    return request('/lessons', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        title  : String(lesson.title || '').trim(),
        content: normalizeLessonContent(lesson.content),
      }),
    });
  }

  async function updateLesson(lessonId, lesson, pin = '') {
    const token = await ensureAdminSession(pin);
    return request(`/lessons/${lessonId}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        title  : String(lesson.title || '').trim(),
        content: normalizeLessonContent(lesson.content),
      }),
    });
  }

  async function deleteLesson(lessonId, pin = '') {
    const token = await ensureAdminSession(pin);
    return request(`/lessons/${lessonId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  // ── Teacher dashboard ────────────────────────────────────────────────────────

  // ── Teacher: Analytics ────────────────────────────────────────────────────────

  async function fetchTeacherWeekly() {
    const token = await ensureTeacherSession();
    const res = await request('/teacher/analytics/weekly', { headers: { Authorization: `Bearer ${token}` } });
    return res?.data || [];
  }

  async function fetchTeacherMonthly() {
    const token = await ensureTeacherSession();
    const res = await request('/teacher/analytics/monthly', { headers: { Authorization: `Bearer ${token}` } });
    return res?.data || [];
  }

  async function fetchTeacherWeakTopics() {
    const token = await ensureTeacherSession();
    const res = await request('/teacher/analytics/weak-topics', { headers: { Authorization: `Bearer ${token}` } });
    return res?.data || [];
  }

  async function fetchTeacherStrongTopics() {
    const token = await ensureTeacherSession();
    const res = await request('/teacher/analytics/strong-topics', { headers: { Authorization: `Bearer ${token}` } });
    return res?.data || [];
  }

  async function fetchTeacherRanking() {
    const token = await ensureTeacherSession();
    const res = await request('/teacher/analytics/ranking', { headers: { Authorization: `Bearer ${token}` } });
    return res?.data || [];
  }

  async function fetchTeacherStudents() {
    const token = await ensureTeacherSession();
    const payload = await request('/teacher/students', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  async function fetchStudentAttemptsForTeacher(studentCode) {
    const token = await ensureTeacherSession();
    const code  = encodeURIComponent(String(studentCode || '').trim().toUpperCase());
    const payload = await request(`/teacher/students/${code}/attempts`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  async function updateTeacherDeviceToken(deviceToken) {
    const token = await ensureTeacherSession();
    return request('/teacher/device-token', {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ device_token: deviceToken }),
    });
  }

  // 📊 the weekly class report (made on the server on Sunday evening; last 12 weeks, newest first)
  async function fetchTeacherWeeklyReport() {
    const token = await ensureTeacherSession();
    const payload = await request('/teacher/weekly-report', { headers: { Authorization: `Bearer ${token}` } });
    return payload?.data || [];
  }

  async function sendTeacherNotification({ type, batch, student_code, title, body }) {
    const token = await ensureTeacherSession();
    return request('/teacher/send-notification', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ type, batch, student_code, title, body }),
    });
  }

  async function fetchTeacherNotificationHistory(studentCode) {
    const token = await ensureTeacherSession();
    const qs    = studentCode ? `?student_code=${encodeURIComponent(studentCode)}` : '';
    const res   = await request(`/teacher/notification-history${qs}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res?.data || [];
  }

  // ── Vocabulary: Admin ────────────────────────────────────────────────────────

  async function autoFillWord(word) {
    const token = await ensureAdminSession();
    return request('/admin/words/auto-fill', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ word }),
    });
  }

  async function suggestEmoji(word) {
    const token = await ensureAdminSession();
    return request(`/admin/words/suggest-emoji?word=${encodeURIComponent(word)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function uploadWordImage(base64DataUrl) {
    const token = await ensureAdminSession();
    return request('/admin/words/upload-image', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ data: base64DataUrl }),
    });
  }

  async function fetchAdminWords({ batch = '', subject = '', search = '', skip = 0, limit = 50 } = {}) {
    const token = await ensureAdminSession();
    const qs = new URLSearchParams();
    if (batch)   qs.set('batch',   batch);
    if (subject) qs.set('subject', subject);
    if (search)  qs.set('search',  search);
    if (skip)    qs.set('skip',    skip);
    if (limit)   qs.set('limit',   limit);
    const res = await request(`/admin/words${qs.toString() ? '?' + qs.toString() : ''}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res;
  }

  async function resequenceAdminWords({ batch, subject }) {
    const token = await ensureAdminSession();
    return request('/admin/words/resequence', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ batch, subject }),
    });
  }

  async function fetchAdminTestWords({ batch, subject, testNum }) {
    const token = await ensureAdminSession();
    const qs = new URLSearchParams({ batch, subject, test_num: testNum });
    return request(`/admin/words/test-words?${qs.toString()}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function createAdminWord(data) {
    const token = await ensureAdminSession();
    return request('/admin/words', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  }

  async function updateAdminWord(wordId, data) {
    const token = await ensureAdminSession();
    return request(`/admin/words/${encodeURIComponent(wordId)}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  }

  async function deleteAdminWord(wordId) {
    const token = await ensureAdminSession();
    return request(`/admin/words/${encodeURIComponent(wordId)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function bulkCreateAdminWords(words) {
    const token = await ensureAdminSession();
    return request('/admin/words/bulk', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ words }),
    });
  }

  async function getVocabConfig(batch, subject) {
    const token = await ensureAdminSession();
    const qs = new URLSearchParams({ batch, subject });
    return request(`/admin/words/vocab-config?${qs}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function saveVocabConfig(batch, subject, active_sections) {
    const token = await ensureAdminSession();
    return request('/admin/words/vocab-config', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ batch, subject, active_sections }),
    });
  }

  async function updateStudentDeviceToken(deviceToken) {
    const token = await ensureStudentSession();
    return request('/student/device-token', {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ device_token: deviceToken }),
    });
  }

  // ── Vocabulary: Student ───────────────────────────────────────────────────────

  async function autoFillWordForStudent(word) {
    const token = await ensureStudentSession();
    return request(`/vocab/auto-fill?word=${encodeURIComponent(word)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function fetchVocabSubjects(batch) {
    const token = await ensureStudentSession();
    return request(`/vocab/subjects?batch=${encodeURIComponent(batch)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function fetchVocabTestList(batch, subject) {
    const token = await ensureStudentSession();
    const qs = new URLSearchParams({ batch, subject });
    return request(`/vocab/test-list?${qs.toString()}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function fetchVocabDictionary(batch, subject, page = 1, q = '') {
    const token = await ensureStudentSession();
    const qs = new URLSearchParams({ batch, subject, page });
    if (q) qs.set('q', q);
    return request(`/vocab/dictionary?${qs.toString()}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function fetchVocabTest(testNum, batch, subject, meaningLang = 'marathi') {
    const token = await ensureStudentSession();
    const qs = new URLSearchParams({ batch, subject, meaning_lang: meaningLang });
    return request(`/vocab/test/${testNum}?${qs.toString()}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function submitVocabAttempt(payload) {
    const token = await ensureStudentSession();
    return request('/vocab/attempt', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    });
  }

  async function addStudentWord(data) {
    const token = await ensureStudentSession();
    return request('/student/words', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  }

  // ── Vocabulary: Teacher ───────────────────────────────────────────────────────

  async function fetchTeacherVocabScores({ batch = '', subject = '' } = {}) {
    const token = await ensureTeacherSession();
    const qs = new URLSearchParams();
    if (batch)   qs.set('batch',   batch);
    if (subject) qs.set('subject', subject);
    const res = await request(`/teacher/vocab-scores${qs.toString() ? '?' + qs.toString() : ''}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res?.data || [];
  }

  // ── Parent dashboard ──────────────────────────────────────────────────────────

  async function fetchParentChildren() {
    const token = await ensureParentSession();
    const payload = await request('/parent/children', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  async function fetchChildAttempts(studentCode) {
    const token = await ensureParentSession();
    const code  = encodeURIComponent(String(studentCode || '').trim().toUpperCase());
    // 200 (the server's maximum): the default 50 made "Tests दिले" stop at 50.
    const payload = await request(`/parent/children/${code}/attempts?limit=200`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  async function fetchChildStudyPlan(studentCode) {
    const token = await ensureParentSession();
    const code  = encodeURIComponent(String(studentCode || '').trim().toUpperCase());
    const payload = await request(`/parent/children/${code}/study-plan`, { headers: { Authorization: `Bearer ${token}` } });
    return payload?.data || null;
  }

  async function fetchChildFee(studentCode) {
    const token = await ensureParentSession();
    const code  = encodeURIComponent(String(studentCode || '').trim().toUpperCase());
    const payload = await request(`/parent/children/${code}/fee`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  async function updateParentDeviceToken(deviceToken) {
    const token = await ensureParentSession();
    return request('/parent/device-token', {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ device_token: deviceToken }),
    });
  }

  // ── Admin: Teacher CRUD ───────────────────────────────────────────────────────

  async function fetchTeachers(pin = '') {
    const token = await ensureAdminSession(pin);
    const payload = await request('/teachers', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  // Admin > Import: copy Notes/Exercises/MCQ/Tests/PDF between batches
  async function _adminGet(path, pin = '') {
    const token = await ensureAdminSession(pin);
    return request(path, { headers: { Authorization: `Bearer ${token}` } });
  }
  async function _adminPost(path, body, pin = '') {
    const token = await ensureAdminSession(pin);
    return request(path, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
  }
  async function fetchCatalogBatches() {
    return (await _adminGet('/batches'))?.data || [];
  }
  async function fetchImportChapters(batch, subject) {
    return (await _adminGet(`/admin/import/source-chapters?batch=${encodeURIComponent(batch)}&subject=${encodeURIComponent(subject)}`))?.data || [];
  }
  async function previewImport(body) { return (await _adminPost('/admin/import/preview', body))?.data; }
  async function runImport(body) { return (await _adminPost('/admin/import/run', body))?.data; }
  async function fetchImportJobs() { return (await _adminGet('/admin/import/jobs'))?.data || []; }
  async function undoImport(jobId) { return (await _adminPost('/admin/import/undo', { job_id: jobId }))?.data; }

  // Teacher Paper Builder quota (admin): defaults, teacher x batch usage, overrides
  async function fetchPaperQuotas(pin = '') {
    const token = await ensureAdminSession(pin);
    const payload = await request('/teachers/paper-quota', { headers: { Authorization: `Bearer ${token}` } });
    return payload?.data || { config: {}, rows: [] };
  }

  async function setPaperQuotaConfig(config, pin = '') {
    const token = await ensureAdminSession(pin);
    const payload = await request('/teachers/paper-quota/config', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(config),
    });
    return payload?.data || {};
  }

  // ── Partner programme (Admin > Partners) ─────────────────────────────────
  async function _partnerReq(path, options = {}) {
    const token = await ensureAdminSession();
    return request(`/partners${path}`, { ...options, headers: { Authorization: `Bearer ${token}` } });
  }
  async function fetchPartnerConfig() { return (await _partnerReq('/config'))?.data || {}; }
  async function setPartnerConfig(cfg) { return (await _partnerReq('/config', { method: 'PUT', body: JSON.stringify(cfg) }))?.data || {}; }
  async function fetchPartners() { return (await _partnerReq(''))?.data || []; }
  async function fetchPartnerStatements(month = '') {
    const p = await _partnerReq(`/statements${month ? `?month=${encodeURIComponent(month)}` : ''}`);
    return { data: p?.data || [], current_month: p?.current_month || '', previous_month: p?.previous_month || '' };
  }
  async function closePartnerMonth(month = '') { return _partnerReq('/statements/close', { method: 'POST', body: JSON.stringify(month ? { month } : {}) }); }
  async function markPartnerStatementPaid(id, utr) { return _partnerReq(`/statements/${encodeURIComponent(id)}/paid`, { method: 'POST', body: JSON.stringify({ utr }) }); }
  // ── Shops (Admin > Partners > Shops) ──────────────────────────────────
  async function _shopReq(path, options = {}) {
    const token = await ensureAdminSession();
    return request(`/shop/admin/shops${path}`, { ...options, headers: { Authorization: `Bearer ${token}` } });
  }
  async function fetchShops() { return (await _shopReq(''))?.data || []; }
  async function createShop(body) { return _shopReq('', { method: 'POST', body: JSON.stringify(body) }); }
  async function updateShop(id, body) { return _shopReq(`/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(body) }); }
  async function fetchShopStudents(id) { return (await _shopReq(`/${encodeURIComponent(id)}/students`))?.data || []; }
  // Usage (core/usage.js). Plain fetch: a 401 here must never log anyone out.
  async function _usageToken() {
    const teacher = getTeacherToken() ? await getTeacherProfile() : null;
    const student = !teacher && getStudentToken() ? await getStudentProfile() : null;
    if (!teacher && (!student || student.guest)) return '';
    return teacher ? getTeacherToken() : getStudentToken();
  }
  // null = cannot tell now (not logged in / offline)
  async function usageRequest() {
    const token = await _usageToken();
    if (!token) return null;
    const r = await safeFetch(`${getApiUrl()}/usage/collect`, { headers: { Authorization: `Bearer ${token}` } }, 1);
    if (!r.ok) return null;
    return r.json().catch(() => null);
  }
  async function sendUsage(days) {
    const token = await _usageToken();
    if (!token) return false;
    const r = await safeFetch(`${getApiUrl()}/usage/daily`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ days }),
    }, 1);
    return r.ok;
  }
  async function fetchUsage(role = 'student', days = 30) {
    const token = await ensureAdminSession();
    const p = await request(`/usage/admin?role=${encodeURIComponent(role)}&days=${encodeURIComponent(days)}`, { headers: { Authorization: `Bearer ${token}` } });
    return { data: p?.data || [], collect: p?.collect || {} };
  }
  // Admin > 🤖 Help
  async function _helpReq(path, options = {}) {
    const token = await ensureAdminSession();
    return request(`/help/admin${path}`, { ...options, headers: { Authorization: `Bearer ${token}` } });
  }
  async function fetchHelpAdmin(status = 'open') { return (await _helpReq(`?status=${encodeURIComponent(status)}`))?.data || {}; }
  async function saveHelpFaq(faq) { return _helpReq('/faq', { method: 'PUT', body: JSON.stringify({ faq }) }); }
  async function resolvePinRequest(id, userId, resetDevice = true) {
    return (await _helpReq(`/pin-requests/${encodeURIComponent(id)}/resolve`, { method: 'POST', body: JSON.stringify({ user_id: userId, reset_device: resetDevice }) }))?.data || {};
  }
  async function rejectPinRequest(id) { return _helpReq(`/pin-requests/${encodeURIComponent(id)}/reject`, { method: 'POST', body: '{}' }); }
  async function requestUsageCollect() {
    const token = await ensureAdminSession();
    return request('/usage/admin/collect', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: '{}' });
  }
  // Admin > Settlement
  async function fetchSettlement(month = '', fy = '') {
    const q = new URLSearchParams();
    if (month) q.set('month', month);
    if (fy) q.set('fy', fy);
    return (await _partnerReq(`/settlement${q.toString() ? `?${q}` : ''}`))?.data || null;
  }
  async function fetchSettlementHistory(id) { return (await _partnerReq(`/settlement/${encodeURIComponent(id)}`))?.data || null; }
  async function settlePartnerNow(id) { return (await _partnerReq(`/settlement/${encodeURIComponent(id)}/settle-now`, { method: 'POST', body: '{}' }))?.data || null; }
  async function fetchReferralSummary() {
    const token = await ensureAdminSession();
    const p = await request('/referrals/summary', { headers: { Authorization: `Bearer ${token}` } });
    return p?.data || [];
  }
  async function fetchReferralClaims(status = '') {
    const token = await ensureAdminSession();
    const p = await request(`/referrals/claims${status ? `?status=${encodeURIComponent(status)}` : ''}`, { headers: { Authorization: `Bearer ${token}` } });
    return p?.data || [];
  }
  async function updateReferralClaim(id, body) {
    const token = await ensureAdminSession();
    return request(`/referrals/claims/${encodeURIComponent(id)}`, { method: 'PATCH', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
  }
  async function fetchPartnerCommissions(partner = '') { return (await _partnerReq(`/commissions${partner ? `?partner=${encodeURIComponent(partner)}` : ''}`))?.data || []; }
  async function reversePartnerCommission(id, reason = '') { return _partnerReq(`/commissions/${encodeURIComponent(id)}/reverse`, { method: 'POST', body: JSON.stringify({ reason }) }); }

  async function setTeacherPaperOverride(teacherId, override, pin = '') {
    const token = await ensureAdminSession(pin);
    return request(`/teachers/${encodeURIComponent(teacherId)}/paper-quota-override`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(override),
    });
  }

  // Teacher: own quota for one batch (used / limit / paid students / unlimited)
  // Student friend-referral (Home > Refer & Earn)
  async function fetchMyReferrals() {
    const profile = await getStudentProfile();
    const token = profile?.student_code ? await ensureStudentSession().catch(() => '') : '';
    if (!token) return null;
    // Home is rebuilt on every Home tap: one answer is kept for a minute (speed audit 2026-11-22); a claim (POST) clears it
    const payload = await _sharedGet('referrals|' + token, 60000, () => request('/referrals/me', { headers: { Authorization: `Bearer ${token}` } }));
    return payload?.data || null;
  }
  async function claimReferralPrize(body) {
    const token = await ensureStudentSession();
    const payload = await request('/referrals/me/claim', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
    return payload?.data || {};
  }

  // Student Study Plan (Home > Study Plan card)
  async function _studyReq(path, options = {}) {
    const token = await ensureStudentSession();
    const payload = await request('/study-plan' + path, { ...options, headers: { Authorization: `Bearer ${token}` } });
    return payload;
  }
  async function fetchMyStudyPlan() { return (await _studyReq('/me'))?.data || null; }
  async function fetchMyStudyToday() { return (await _studyReq('/me/today'))?.data || { plan: null, tasks: [] }; }
  async function createStudyPlan(body) { return _studyReq('', { method: 'POST', body: JSON.stringify(body) }); }
  async function updateStudyTask(id, status) { return (await _studyReq('/me/tasks/' + encodeURIComponent(id), { method: 'PATCH', body: JSON.stringify({ status }) }))?.data; }
  async function abandonStudyPlan() { return _studyReq('/me', { method: 'DELETE' }); }
  async function fetchStudyHierarchy() {
    const token = await ensureStudentSession();
    return (await request('/batches/student/hierarchy', { headers: { Authorization: `Bearer ${token}` } }))?.data || [];
  }

  // Passage blocks (Admin > Passages, Paper Builder "Passage" sections, student Exercise practice)
  async function fetchPassageBlocks(params = {}) {
    const token = await ensureAdminSession();
    const qs = new URLSearchParams(Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '')));
    const payload = await request(`/passage-blocks?${qs}`, { headers: { Authorization: `Bearer ${token}` } });
    return payload?.data || [];
  }
  async function fetchPassageBlock(id) {
    const token = await ensureAdminSession();
    const payload = await request(`/passage-blocks/${encodeURIComponent(id)}`, { headers: { Authorization: `Bearer ${token}` } });
    return payload?.data || null;
  }
  async function deletePassageBlock(id) {
    const token = await ensureAdminSession();
    return request(`/passage-blocks/${encodeURIComponent(id)}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
  }
  async function updatePassageBlock(id, block) {
    const token = await ensureAdminSession();
    return request(`/passage-blocks/${encodeURIComponent(id)}`, { method: 'PATCH', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(block) });
  }
  async function previewPassageImport(blocks) {
    const token = await ensureAdminSession();
    return request('/passage-blocks/import/preview', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({ blocks }) });
  }
  async function runPassageImport(blocks) {
    const token = await ensureAdminSession();
    return request('/passage-blocks/import/run', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({ blocks }) });
  }
  // Teacher variants (Paper Builder read access — same endpoint, teacher session)
  async function fetchPassageBlocksTeacher(params = {}) {
    const token = await ensureTeacherSession();
    const qs = new URLSearchParams(Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '')));
    const payload = await request(`/passage-blocks?${qs}`, { headers: { Authorization: `Bearer ${token}` } });
    return payload?.data || [];
  }
  // Student: Exercise screen practice
  async function fetchStudentPassageBlocks(chapterId, type) {
    const profile = await getStudentProfile();
    const token = profile?.student_code ? await ensureStudentSession().catch(() => '') : '';
    if (!token) return [];
    const qs = new URLSearchParams({ chapterId, ...(type ? { type } : {}) });
    const payload = await request(`/passage-blocks/student?${qs}`, { headers: { Authorization: `Bearer ${token}` } });
    return payload?.data || [];
  }

  // Partner earnings (Teacher Dashboard > Earnings)
  async function fetchMyEarnings() {
    const token = await ensureTeacherSession().catch(() => '');
    if (!token) return null;
    const payload = await request('/partners/me/earnings', { headers: { Authorization: `Bearer ${token}` } });
    return payload?.data || null;
  }
  async function saveMyPayoutProfile(body) {
    const token = await ensureTeacherSession();
    const payload = await request('/partners/me/payout-profile', {
      method: 'PUT', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(body),
    });
    return payload?.data || {};
  }

  async function fetchMyPaperQuota(batch) {
    const token = await ensureTeacherSession().catch(() => '');
    if (!token) return null;
    const payload = await request(`/teacher/paper-quota?batch=${encodeURIComponent(batch)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || null;
  }

  async function fetchUnassignedStudents(pin = '') {
    const token = await ensureAdminSession(pin);
    const payload = await request('/teachers/unassigned-students', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  async function createTeacher(teacher, pin = '') {
    const token = await ensureAdminSession(pin);
    const payload = await request('/teachers', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(teacher),
    });
    return payload;
  }

  async function updateTeacher(teacherId, teacher, pin = '') {
    const token = await ensureAdminSession(pin);
    const payload = await request(`/teachers/${encodeURIComponent(teacherId)}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(teacher),
    });
    return payload?.data || null;
  }

  async function deleteTeacher(teacherId, pin = '') {
    const token = await ensureAdminSession(pin);
    return request(`/teachers/${encodeURIComponent(teacherId)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  // ── Admin: Parent CRUD ────────────────────────────────────────────────────────

  async function fetchParents(pin = '') {
    const token = await ensureAdminSession(pin);
    const payload = await request('/parents', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  async function createParent(parent, pin = '') {
    const token = await ensureAdminSession(pin);
    const payload = await request('/parents', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(parent),
    });
    return payload;
  }

  async function updateParent(parentId, parent, pin = '') {
    const token = await ensureAdminSession(pin);
    const payload = await request(`/parents/${encodeURIComponent(parentId)}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(parent),
    });
    return payload?.data || null;
  }

  async function deleteParent(parentId, pin = '') {
    const token = await ensureAdminSession(pin);
    return request(`/parents/${encodeURIComponent(parentId)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  // ── App Version ───────────────────────────────────────────────────────────────

  async function fetchLatestAppVersion() {
    try {
      return await request('/app-version/latest');
    } catch {
      return null;
    }
  }

  async function fetchAllAppVersions(pin = '') {
    const token = await ensureAdminSession(pin);
    return request('/app-version', { headers: { Authorization: `Bearer ${token}` } });
  }

  async function createAppVersion(data, pin = '') {
    const token = await ensureAdminSession(pin);
    return request('/app-version', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  }

  async function activateAppVersion(versionId, pin = '') {
    const token = await ensureAdminSession(pin);
    return request(`/app-version/${encodeURIComponent(versionId)}/activate`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function deleteAppVersion(versionId, pin = '') {
    const token = await ensureAdminSession(pin);
    return request(`/app-version/${encodeURIComponent(versionId)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  // ── Admin: Students ───────────────────────────────────────────────────────────

  async function fetchStudents(pin = '') {
    const token = await ensureAdminSession(pin);
    // the server gives 500 by default (1000 max) — read page after page so no student is missing
    const all = [];
    for (let skip = 0; skip < 50000; skip += 1000) {
      const payload = await request(`/students?limit=1000&skip=${skip}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const page = payload?.data || [];
      all.push(...page);
      if (page.length < 1000) break;
    }
    return all;
  }

  async function createStudent(student, pin = '') {
    const token = await ensureAdminSession(pin);
    const payload = await request('/students', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(student),
    });
    return payload?.data || null;
  }

  // 💳 one student by hand (Admin › Students): the plan's price (nothing saved) / 🔁 a new plan or renewal
  async function studentPlanPreview(body) {
    const token = await ensureAdminSession();
    return (await request('/students/plan/preview', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(body) }))?.data || null;
  }
  async function studentPlanRenew(studentId, body) {
    const token = await ensureAdminSession();
    return (await request(`/students/${encodeURIComponent(studentId)}/plan`, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(body) }))?.data || null;
  }
  async function updateStudent(studentId, student, pin = '') {
    const token = await ensureAdminSession(pin);
    const payload = await request(`/students/${encodeURIComponent(studentId)}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(student),
    });
    return payload?.data || null;
  }

  // Admin › Students › 📥 Import: preview (nothing saved) and run (creates / updates accounts)
  async function previewStudentImport(body, pin = '') {
    const token = await ensureAdminSession(pin);
    const payload = await request('/students/import/preview', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    });
    return payload?.data || null;
  }

  async function runStudentImport(body, pin = '') {
    const token = await ensureAdminSession(pin);
    const payload = await request('/students/import', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    });
    return payload?.data || null;
  }

  // 📜 rules a teacher accepts after a bulk import (public)
  async function fetchTeacherRules() {
    const payload = await request('/teacher-rules');
    return payload?.data || null;
  }

  // Public: a teacher registers themselves; the account is pending until an admin approves.
  async function registerTeacher(data = {}) {
    if (data.signup_ad && _FBCLID && !data.fbclid) data = { ...data, fbclid: _FBCLID };
    if (data.signup_ad) data = { ..._GCLICK, ...data };
    return request('/teachers/register', { method: 'POST', body: JSON.stringify(data) });
  }

  async function selfRegister(data = {}) {
    return request('/students/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // ── Payments / Subscriptions (public, student_code + PIN auth) ───────────────

  async function getPaymentConfig() {
    return request('/payment/config').catch(() => ({ configured: false, key_id: '' }));
  }

  async function getBatchPlans() {
    const payload = await _sharedGet('plans', 30000, () => request('/batches/pricing/all'));
    const list = payload?.data || [];
    rememberEngineCourses(Object.fromEntries(list.filter(b => b?.engine_key).map(b => [b.name, b.engine_key])));
    rememberEngineGroups({ ...(payload?.engine || {}), names: Object.fromEntries(list.filter(b => b?.engine_group).map(b => [b.name, b.engine_group])) });
    return list;
  }

  async function createPaymentOrder({ student_code, pin, batch, period }) {
    return request('/payment/order', {
      method: 'POST',
      body: JSON.stringify({ student_code, pin, batch, period }),
    });
  }

  async function startTrial({ student_code, pin, batch }) {
    return request('/payment/trial', {
      method: 'POST',
      body: JSON.stringify({ student_code, pin, batch }),
    });
  }

  async function getSubscriptionStatus({ student_code, pin }) {
    return request('/payment/status', {
      method: 'POST',
      body: JSON.stringify({ student_code, pin }),
    });
  }

  async function verifyPayment({ student_code, pin, razorpay_order_id, razorpay_payment_id, razorpay_signature }) {
    return request('/payment/verify', {
      method: 'POST',
      body: JSON.stringify({ student_code, pin, razorpay_order_id, razorpay_payment_id, razorpay_signature }),
    });
  }

  async function resetStudentDevice(studentId, pin = '') {
    const token = await ensureAdminSession(pin);
    return request(`/students/${encodeURIComponent(studentId)}/reset-device`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  // 🧹 साफ करा list / run, 🗑️ Deleted list, ♻️ Restore (owner 2026-11-30)
  async function _adminJson(path, method = 'GET', body) {
    const token = await ensureAdminSession();
    return request(path, { method, headers: { Authorization: `Bearer ${token}` }, ...(body ? { body: JSON.stringify(body) } : {}) });
  }
  const studentCleanupList = days => _adminJson(`/students/cleanup?days=${encodeURIComponent(days)}`);
  const studentCleanupRun = (codes, days, reason) => _adminJson('/students/cleanup', 'POST', { codes, days, reason });
  const fetchDeletedStudents = () => _adminJson('/students/deleted');
  const restoreDeletedStudent = id => _adminJson(`/students/deleted/${encodeURIComponent(id)}/restore`, 'POST', {});
  const fetchDuplicateStudents = () => _adminJson('/students/duplicates');
  const resolveDuplicateStudents = items => _adminJson('/students/duplicates', 'POST', { items });

  async function deleteStudent(studentId) {
    const token = await ensureAdminSession();
    return request(`/students/${encodeURIComponent(studentId)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function submitQuiz(studentName, answers) {
    const token = studentName ? await ensureStudentSession() : '';
    return request('/submit', {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: JSON.stringify({ studentName, answers }),
    });
  }

  async function submitAttempt(attempt) {
    const studentName = attempt.student_name || String(await DB.getSetting('student_name', '') || '').trim();
    const token = studentName ? await ensureStudentSession() : '';

    const cachedQuiz = attempt.quiz_id ? await DB.getQuiz(attempt.quiz_id).catch(() => null) : null;
    // a Digital Teacher test (made on the phone, no quiz on the server): its counts go to /attempts/engine
    if (cachedQuiz?.source === 'engine' || /^dt-/.test(String(attempt.quiz_id || ''))) {
      // 2026-12-04: no call per test — the day's tests go in ONE day packet (student-app/dayPacket.js)
      if (window.DAY_PACKET) return { success: true, data: { attempt_id: attempt.attempt_id || '', quiz_id: attempt.quiz_id, submitted_at: attempt.date || new Date().toISOString(), packet: true } };
      const ans = Array.isArray(attempt.answers) ? attempt.answers : [];
      const correct = ans.filter(a => a.correct).length, skipped = ans.filter(a => a.given == null || a.given === '').length;
      return request('/attempts/engine', {
        method : 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body   : JSON.stringify({
          attempt_id: attempt.attempt_id || '', quiz_id: attempt.quiz_id, quiz_title: attempt.quiz_title || cachedQuiz?.title || '',
          batch: attempt.batch || cachedQuiz?.batch || '', subject: attempt.subject || '', chapter: attempt.chapter || '', student_name: studentName,
          total_questions: ans.length, correct_answers: correct, wrong_answers: ans.length - correct - skipped, skipped_answers: skipped,
          marks_obtained: Number(attempt.score) || correct, max_marks: Number(attempt.max_score) || ans.length,
        }),
      });
    }
    const quizQuestions = Array.isArray(cachedQuiz?.questions) ? cachedQuiz.questions : [];
    const questionMap = new Map(quizQuestions.map(question => [question.q_id, question]));
    const answers = Array.isArray(attempt.answers)
      ? attempt.answers.map(answer => {
          const question = questionMap.get(answer.q_id);
          return {
            q_id            : answer.q_id,
            submitted_answer: _toBackendSubmittedAnswer(question, answer.given),
          };
        })
      : [];

    return request('/attempts', {
      method : 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body   : JSON.stringify({
        quiz_id     : attempt.quiz_id,
        student_name: studentName,
        answers,
      }),
    });
  }

  async function fetchAttempts({ quiz_id, student_name, batch } = {}) {
    const token = await ensureAdminSession().catch(() => '');
    const params = new URLSearchParams();
    if (quiz_id)      params.set('quiz_id',      quiz_id);
    if (student_name) params.set('student_name', student_name);
    if (batch)        params.set('batch',        batch);
    const query   = `/attempts${params.toString() ? '?' + params.toString() : ''}`;
    const payload = await request(query, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    return payload?.data || [];
  }

  // ════════════════════════
  // CACHE HELPERS
  // ════════════════════════

  async function ensureRemoteBatch() {
    const batches  = await DB.getAllBatches();
    const existing = batches.find(b => b.name === REMOTE_BATCH);
    if (existing) return existing;
    const remoteBatch = { name: REMOTE_BATCH, icon: '☁️', color: '#f0883e' };
    await DB.saveBatch(remoteBatch);
    const updated = await DB.getAllBatches();
    return updated.find(b => b.name === REMOTE_BATCH) || remoteBatch;
  }

  async function cacheQuizQuestions(questions, meta = {}) {
    await ensureRemoteBatch();
    const normalized = questions.map(q => toFrontendQuestion(q, meta));
    if (!normalized.length) return [];
    if (DB.saveQuestionsBatch) await DB.saveQuestionsBatch(normalized);
    else await Promise.all(normalized.map(q => DB.saveQuestion(q)));
    return normalized;
  }

  async function cacheLessons(lessons = []) {
    const normalized = lessons.map(l => ({
      id        : l.id || l.lesson_id,
      title     : l.title,
      content   : normalizeLessonContent(l.content),
      batch     : l.batch || '',
      subject   : l.subject || '',
      created_at: l.created_at || new Date().toISOString(),
      updated_at: l.updated_at || l.created_at || new Date().toISOString(),
      source    : 'api',
    }));
    if (normalized.length) await DB.saveLessons(normalized);
    return normalized;
  }

  // Admin: every question, 2,000 at a time (the server sends at most 2,000 per call; one call used to bring only the
  // newest 1,000 — a new Admin device never got the rest). Admin audit 2026-11-27.
  async function syncServerQuestions(pin = '') {
    const token = await ensureAdminSession(pin);
    const all = [];
    for (let skip = 0, page = 0; page < 50; page++, skip += 2000) {
      const payload = await request(`/questions?limit=2000&skip=${skip}`, { headers: { Authorization: `Bearer ${token}` } });
      const rows = payload?.data || [];
      all.push(...rows);
      if (rows.length < 2000) break;
    }
    return cacheQuizQuestions(all);
  }
  // Admin: "has anything changed?" (~200 bytes) — null on an older server / any error (the Admin then downloads all)
  async function fetchAdminSyncState() {
    const token = getAdminToken();
    if (!token) return null;
    try { const r = await request('/admin/sync-state', { headers: { Authorization: `Bearer ${token}` } }); return r && r.enabled ? r : null; }
    catch { return null; }
  }

  // ── the question bank one chapter at a time (core/qbank.js; backend qbankController) ──
  // A 404 means an older server: the caller then keeps the old whole-bank sync.
  async function fetchQBankIndex() {
    const token = await ensureStudentSession().catch(() => '');
    if (!token) return null;
    return request('/student/qbank/index', { headers: { Authorization: `Bearer ${token}` } });
  }
  async function fetchQBankChapter(batch, subject, chapter, { timeoutMs } = {}) {
    const token = await ensureStudentSession().catch(() => '');
    if (!token) return null;
    const qs = `batch=${encodeURIComponent(batch)}&subject=${encodeURIComponent(subject || '')}&chapter=${encodeURIComponent(chapter)}`;
    const payload = await request(`/student/qbank/chapter?${qs}`, { headers: { Authorization: `Bearer ${token}` }, ...(timeoutMs ? { timeoutMs } : {}) });
    return { v: payload?.v || '', rows: (payload?.data || []).map(q => toFrontendQuestion(q)) };
  }

  async function syncStudentQuestions() {
    const profile = await getStudentProfile();
    if (!profile?.student_code) return [];
    const token   = await ensureStudentSession().catch(() => '');
    if (!token) return [];
    const payload = await request('/questions', { headers: { Authorization: `Bearer ${token}` } });
    const rows    = payload?.data || [];
    const cached  = await cacheQuizQuestions(rows);
    await _pruneStudentQuestions(payload, cached, profile).catch(err => console.warn('question prune skipped:', err?.message));
    return cached;
  }

  // The bank cache only ever grew: a question the admin deleted, or one the
  // student may no longer see (plan expired, chapter no longer free), stayed
  // on the phone and kept appearing in MCQ practice. Remove cached questions
  // the server no longer returns — but only when that is certain:
  //   • the server answered successfully with a real list,
  //   • the list is complete (under the server's page limit, default 1000 —
  //     a full page may simply be truncated),
  //   • only questions that came from the server (source 'api') and belong to
  //     this student's own classes; anything else on the device is untouched.
  async function _pruneStudentQuestions(payload, cachedRows, profile) {
    if (payload?.success !== true || !Array.isArray(payload.data)) return;
    const limit = Number(payload.limit) || 1000;
    if (payload.data.length >= limit) return;
    const batches = new Set((profile?.assigned_batches || []).map(b => String(b || '').trim()).filter(Boolean));
    if (!batches.size) return;
    const keep = new Set((cachedRows || []).map(q => q.q_id));
    const local = await DB.getAllQuestions();
    const stale = local.filter(q => q.source === 'api' && batches.has(String(q.batch || '').trim()) && !keep.has(q.q_id));
    for (const q of stale) await DB.deleteQuestion(q.q_id);
  }

  // Tiny "has anything changed?" fingerprint for the student background sync
  // (backend controllers/syncStateController.js). Returns null when there is
  // no student session; throws on network/404 so the caller can fall back to
  // the old full sync.
  async function fetchSyncState() {
    const profile = await getStudentProfile();
    if (!profile?.student_code) return null;
    const token = await ensureStudentSession().catch(() => '');
    if (!token) return null;
    return _sharedGet('syncstate|' + token, 3000, () => request('/student/sync-state', { headers: { Authorization: `Bearer ${token}` } }));
  }

  // the scholarship engine's साठा of one exam (Digital Teacher) — live batches only; null when switched off
  async function fetchSchStock(exam) {
    const token = await ensureStudentSession().catch(() => '');
    if (!token) return null;
    const r = await request('/sch-stock/public?exam=' + encodeURIComponent(exam), { headers: { Authorization: `Bearer ${token}` } });
    return r?.data ?? null;
  }

  async function syncServerLessons() {
    const lessons = await fetchLessons();
    return cacheLessons(lessons);
  }

  // ════════════════════════
  // BATCH HIERARCHY SYNC
  // ════════════════════════

  // ════════════════════════
  // STUDENT ATTEMPT SYNC
  // ════════════════════════

  async function fetchMyAttempts() {
    const token = await ensureStudentSession().catch(() => '');
    if (!token) return [];
    const payload = await request('/attempts/my', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  // A server attempt in the shape this app stores and shows. They used to be
  // saved as they came, so every one read 0 % / ✓0 ✗0 / ⏱0s, dated today.
  function _attemptFromServer(a) {
    const total   = Number(a.total_questions) || 0;
    const correct = Number(a.correct_answers) || 0;
    const marked  = Number(a.max_marks) > 0;
    const score   = marked ? (Number(a.marks_obtained) || 0) : correct;
    const max     = marked ? Number(a.max_marks) : total;
    return {
      attempt_id  : a.attempt_id,
      quiz_id     : a.quiz_id,
      quiz_title  : a.quiz_title,
      subject     : a.subject,
      chapter     : a.chapter,
      batch       : a.batch,
      student_name: a.student_name,
      student_code: a.student_code,
      score, max_score: max,
      percent     : max > 0 ? Math.round((score / max) * 100) : 0,
      correct,
      wrong       : Number(a.wrong_answers) || 0,
      skipped     : Number(a.skipped_answers) || 0,
      time_taken  : Number(a.time_taken) || 0,   // the server does not keep it
      date        : a.submitted_at || a.createdAt || new Date().toISOString(),
      answers     : [],
      synced      : true,
      from_server : true,
    };
  }

  const DELETED_ATTEMPTS_KEY = 'deleted_attempt_ids';

  // The server's copy of a test taken on this phone: same server id (kept as
  // backend_result.attempt_id when it was uploaded) or, for uploads from
  // older app versions, same test + same result within a few minutes.
  function _sameAttempt(local, server) {
    if (local.backend_result?.attempt_id && local.backend_result.attempt_id === server.attempt_id) return true;
    if (local.from_server || local.quiz_id !== server.quiz_id) return false;
    const gap = Math.abs(Date.parse(local.date) - Date.parse(server.submitted_at));
    return gap < 10 * 60 * 1000 && (Number(local.correct) || 0) === (Number(server.correct_answers) || 0);
  }

  async function syncMyAttempts() {
    const remote = await fetchMyAttempts();
    if (!remote.length) return [];
    const deleted = new Set(await DB.getSetting(DELETED_ATTEMPTS_KEY, []).catch(() => []) || []);
    const local = await DB.getAllAttempts().catch(() => []);
    const own = local.filter(a => !a.from_server && a.correct_answers === undefined);

    // Repair earlier raw copies: drop the ones that duplicate a test taken
    // here (each such test showed twice, once at 0 %), convert the rest.
    for (const a of local.filter(x => x.correct_answers !== undefined && !x.from_server)) {
      await DB.deleteAttempt(a.attempt_id).catch(() => {});
      if (!own.some(o => _sameAttempt(o, a)) && !deleted.has(a.attempt_id)) {
        await DB.saveAttempt(_attemptFromServer(a)).catch(() => {});
      }
    }

    const known = new Set((await DB.getAllAttempts().catch(() => [])).map(a => String(a.attempt_id)));
    for (const a of remote) {
      if (!a.attempt_id || known.has(String(a.attempt_id)) || deleted.has(a.attempt_id)) continue;
      if (own.some(o => _sameAttempt(o, a))) continue;   // already here as the phone's own record
      await DB.saveAttempt(_attemptFromServer(a)).catch(() => {});
    }
    return remote;
  }

  // Deleting a history row on the phone: a server attempt must not come back
  // with the next sync.
  async function forgetAttempt(attempt) {
    const ids = [attempt?.from_server ? attempt.attempt_id : null, attempt?.backend_result?.attempt_id].filter(Boolean);
    if (!ids.length) return;
    const list = await DB.getSetting(DELETED_ATTEMPTS_KEY, []).catch(() => []) || [];
    await DB.setSetting(DELETED_ATTEMPTS_KEY, [...new Set([...list, ...ids])].slice(-500)).catch(() => {});
  }

  // Shared by syncServerBatches (admin/teacher) and syncServerBatchesForStudent
  // below — writes a server batch→subject→chapter list into the local
  // IndexedDB hierarchy tables that DB.getSubjectsByBatch/getChaptersByBatchSubject
  // read from.
  async function _mergeBatchesIntoLocalHierarchy(batches) {
    for (const b of batches) {
      // board/medium/standard: descriptive-only metadata (see Batch.js on
      // the backend) — carried through so the admin's local batch list can
      // pre-fill them when editing, even offline.
      await DB.saveBatch({ name: b.name, icon: b.icon || '📚', board: b.board || '', medium: b.medium || '', standard: b.standard || '' }).catch(() => {});
      for (const subject of (b.subjects || [])) {
        await DB.saveBatchSubject({ batch: b.name, name: subject }, { queueOnFailure: false }).catch(() => {});
        const chapters = (b.chapters || []).filter(c => c.subject === subject);
        for (const ch of chapters) {
          await DB.saveSubjectChapter(
            { batch: b.name, subject, name: ch.name }, { queueOnFailure: false }
          ).catch(() => {});
        }
      }
    }
  }

  async function syncServerBatches() {
    // Admin sessions use their own cached token; a teacher (no admin login)
    // falls back to their own session — GET /batches is read-only (no
    // pricing) and now open to requireTeacherOrAdmin server-side.
    const token = await ensureAdminSession().catch(() => '')
      || await ensureTeacherSession().catch(() => '');
    if (!token) return;
    const payload = await request('/batches', {
      headers: { Authorization: `Bearer ${token}` },
    });
    const batches = payload?.data || [];
    await _mergeBatchesIntoLocalHierarchy(batches);
    return batches;
  }

  // Real bug fix (found live): a subject/chapter that only has Notes/Exercise
  // content (no legacy MCQ quiz question ever cached locally) never showed up
  // in the student app's Subject/Chapter dropdowns — those were built only
  // from DB.syncHierarchyFromExisting(), which infers the hierarchy from
  // locally-cached Question/Quiz data, not from the live batch catalog.
  // This pulls the real catalog (own assigned batches only, via the new
  // student-safe /batches/student/hierarchy) and merges it in the same way
  // syncServerBatches() does for admin/teacher. Session-cached like
  // DB.syncHierarchyFromExisting() (same {force} escape hatch) — callers
  // await it at home-load, so it must stay cheap on repeat calls.
  let _studentHierarchySynced = false;
  async function syncServerBatchesForStudent({ force = false } = {}) {
    if (_studentHierarchySynced && !force) return;
    const token = await ensureStudentSession().catch(() => '');
    if (!token) return;
    const payload = await request('/batches/student/hierarchy', {
      headers: { Authorization: `Bearer ${token}` },
    });
    const batches = payload?.data || [];
    await _mergeBatchesIntoLocalHierarchy(batches);
    _studentHierarchySynced = true;
    return batches;
  }

  // ════════════════════════
  // BATCH CATALOG CRUD
  // ════════════════════════

  // `extra` — optional { board, medium, standard } (see Batch.js's own
  // comment); purely descriptive, never affects the batch's identity.
  async function createBatchCatalog(name, icon = '📚', extra = {}) {
    const token = await ensureAdminSession().catch(() => '');
    if (!token) return;
    return request('/batches', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ name, icon, ...extra }),
    }).catch(() => {});
  }

  async function deleteBatchCatalog(name) {
    const token = await ensureAdminSession().catch(() => '');
    if (!token) return;
    return request(`/batches/${encodeURIComponent(name)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    }).catch(() => {});
  }

  // `extra` — optional { board, medium, standard }. Passing newName ===
  // oldName updates only icon/extra and skips the whole rename cascade
  // server-side (see renameBatch's own doc-comment) — the deliberately
  // safe path for backfilling these fields on an existing batch.
  async function renameBatchCatalog(oldName, newName, icon, extra = {}) {
    const token = await ensureAdminSession().catch(() => '');
    if (!token) return;
    return request(`/batches/${encodeURIComponent(oldName)}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ name: newName, ...(icon !== undefined ? { icon } : {}), ...extra }),
    });
  }

  async function setBatchCoverImage(name, coverImageUrl) {
    const token = await ensureAdminSession();
    return request(`/batches/${encodeURIComponent(name)}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ name, cover_image: coverImageUrl }),
    });
  }

  async function addCatalogSubject(batch, subject) {
    const token = await ensureAdminSession().catch(() => '');
    if (!token) return;
    return request(`/batches/${encodeURIComponent(batch)}/subjects`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ subject }),
    }).catch(() => {});
  }

  async function renameCatalogSubject(batch, oldSubject, newSubject) {
    const token = await ensureAdminSession().catch(() => '');
    if (!token) return;
    return request(`/batches/${encodeURIComponent(batch)}/subjects/${encodeURIComponent(oldSubject)}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ name: newSubject }),
    });
  }

  async function deleteCatalogSubject(batch, subject) {
    const token = await ensureAdminSession().catch(() => '');
    if (!token) return;
    return request(`/batches/${encodeURIComponent(batch)}/subjects/${encodeURIComponent(subject)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    }).catch(() => {});
  }

  async function addCatalogChapter(batch, subject, chapter) {
    const token = await ensureAdminSession().catch(() => '');
    if (!token) return;
    return request(`/batches/${encodeURIComponent(batch)}/subjects/${encodeURIComponent(subject)}/chapters`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ chapter }),
    }).catch(() => {});
  }

  async function renameCatalogChapter(batch, subject, oldChapter, newChapter) {
    const token = await ensureAdminSession().catch(() => '');
    if (!token) return;
    return request(`/batches/${encodeURIComponent(batch)}/subjects/${encodeURIComponent(subject)}/chapters/${encodeURIComponent(oldChapter)}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ name: newChapter }),
    });
  }

  async function deleteCatalogChapter(batch, subject, chapter) {
    const token = await ensureAdminSession().catch(() => '');
    if (!token) return;
    return request(`/batches/${encodeURIComponent(batch)}/subjects/${encodeURIComponent(subject)}/chapters/${encodeURIComponent(chapter)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    }).catch(() => {});
  }

  async function reorderCatalogChapters(batch, subject, orderedNames) {
    const token = await ensureAdminSession().catch(() => '');
    if (!token) return;
    return request(`/batches/${encodeURIComponent(batch)}/subjects/${encodeURIComponent(subject)}/chapters/reorder`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ order: orderedNames }),
    }).catch(() => {});
  }

  // Admin: mark a chapter Free (open to free-tier students) or Paid (locked).
  // The first chapter of every subject is always free regardless.
  async function setChapterFree(batch, subject, chapter, isFree) {
    const token = await ensureAdminSession().catch(() => '');
    if (!token) throw new Error('Admin session required');
    return request(`/batches/${encodeURIComponent(batch)}/subjects/${encodeURIComponent(subject)}/chapters/${encodeURIComponent(chapter)}/free`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ is_free: !!isFree }),
    });
  }

  // Student: free chapters of the student's own batches ([{batch, subject,
  // chapter}]) — everything else in those batches shows a lock.
  async function fetchStudentFreeChapters() {
    const profile = await getStudentProfile();
    const token   = profile?.student_code ? await ensureStudentSession().catch(() => '') : '';
    if (!token) return [];
    const payload = await request('/batches/student/free-chapters', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  // Public — no admin session needed, so students can also fetch the
  // admin-chosen chapter order (their local subject_chapters table has no
  // order info of its own; it's derived alphabetically from synced content).
  async function fetchChapterOrder(batch, subject, options = {}) {
    const payload = await request(`/batches/${encodeURIComponent(batch)}/subjects/${encodeURIComponent(subject)}/chapters`, options);
    return payload?.data || [];
  }

  // Admin: students who picked a paid plan and started Razorpay checkout
  // but never completed payment — real buying intent, worth a follow-up call.
  async function fetchPendingPayments(pin = '') {
    const token = await ensureAdminSession(pin);
    const payload = await request('/payment/admin/pending', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  // Admin: total / today / this-month revenue (sum of verified payments).
  // Admin → Sync: free-part visitors (guest.js) and the funnel counts.
  async function fetchGuestLeads({ status = 'all', days = 30 } = {}) {
    const token = await ensureAdminSession();
    const payload = await request(`/guest/admin/leads?status=${encodeURIComponent(status)}&days=${days}`, { headers: { Authorization: `Bearer ${token}` } });
    return Array.isArray(payload?.data) ? payload.data : [];
  }

  // Real exam dates (admin) → the free part's countdown.
  async function fetchNextExam(batch = '') {
    const payload = await request(`/guest/exams?batch=${encodeURIComponent(batch)}`);
    return payload?.data || null;
  }
  async function fetchExamDates() {
    const token = await ensureAdminSession();
    const payload = await request('/guest/admin/exams', { headers: { Authorization: `Bearer ${token}` } });
    return Array.isArray(payload?.data) ? payload.data : [];
  }
  async function addExamDate(exam) {
    const token = await ensureAdminSession();
    return request('/guest/admin/exams', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(exam) });
  }
  async function deleteExamDate(id) {
    const token = await ensureAdminSession();
    return request(`/guest/admin/exams/${encodeURIComponent(id)}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
  }

  // ── Weekly महा-Test (student-app/weeklyTest.js) ──
  async function _studentAuth() {
    const token = await ensureStudentSession();
    return { Authorization: `Bearer ${token}` };
  }
  // The list also carries `consent`: has "माझं नाव दाखवा" been answered already (asked once).
  // Kept for a minute (Home is rebuilt on every Home tap), but never past the moment a paper
  // opens / closes / shows results, so the card changes on time; { fresh: true } asks the server
  // anyway. Register / submit (POST) clear it, and so does starting a paper (weeklyKey).
  function _weeklyTtl(payload) {
    const now = Date.now(); let ttl = 60000;
    for (const e of (Array.isArray(payload?.data) ? payload.data : [])) {
      for (const t of [e.starts_at, e.ends_at, e.reveal_at]) {
        const ms = new Date(t) - now;
        if (ms > 0 && ms < ttl) ttl = ms;
      }
    }
    return ttl;
  }
  function _dropWeeklyCache() { for (const k of [..._shared.keys()]) if (k.startsWith('weekly|')) _shared.delete(k); }
  async function fetchWeeklyTests({ fresh = false } = {}) {
    const auth = await _studentAuth();
    const payload = await _sharedGet('weekly|' + auth.Authorization, _weeklyTtl, () => request('/weekly/my', { headers: auth }), { fresh });
    const list = Array.isArray(payload?.data) ? payload.data : [];
    list.consent = payload?.consent === true;
    // website: after the family's first महा-Test the next ones are in the app only
    list.app_only = payload?.app_only === true;
    list.app_only_msg = payload?.app_only_msg || '';
    // a free student: the class's paid daily practice papers, shown locked
    list.locked = Array.isArray(payload?.locked) ? payload.locked : [];
    return list;
  }
  // 📝 Paper Pattern Practice: my days (MAT / SAT / day total / rank) + streak
  async function weeklyPracticeMe() {
    return (await request('/weekly/practice/me', { headers: await _studentAuth() }))?.data || { days: [], streak: 0 };
  }
  // the teacher's students / the parent's children, day by day
  async function fetchTeacherPractice(days = 7) {
    const token = await ensureTeacherSession();
    return (await request(`/weekly/practice/teacher?days=${days}`, { headers: { Authorization: `Bearer ${token}` } }))?.data || { days: [] };
  }
  async function fetchParentPractice(days = 14) {
    const token = await ensureParentSession();
    return (await request(`/weekly/practice/parent?days=${days}`, { headers: { Authorization: `Bearer ${token}` } }))?.data || { days: [] };
  }
  // Me › Analytics "🏆 महा-Test": every महा-Test this child gave
  async function weeklyHistory() {
    return (await request('/weekly/history', { headers: await _studentAuth() }))?.data || [];
  }
  async function weeklyRegister(id, body = {}) {
    return request(`/weekly/${encodeURIComponent(id)}/register`, { method: 'POST', headers: await _studentAuth(), body: JSON.stringify(body) });
  }
  async function weeklyPaper(id) {
    return (await request(`/weekly/${encodeURIComponent(id)}/paper`, { headers: await _studentAuth() }))?.data || null;
  }
  async function weeklyKey(id) {
    _dropWeeklyCache();   // the Home card then shows this paper as started
    // the child is waiting on "⏳ उघडत आहे…": give up sooner (the paper itself is already on the phone)
    return (await request(`/weekly/${encodeURIComponent(id)}/key`, { headers: await _studentAuth(), timeoutMs: 30000 }))?.key || '';
  }
  async function weeklySubmit(id, body) {
    return request(`/weekly/${encodeURIComponent(id)}/submit`, { method: 'POST', headers: await _studentAuth(), body: JSON.stringify(body) });
  }
  async function weeklyResult(id) {
    return request(`/weekly/${encodeURIComponent(id)}/result`, { headers: await _studentAuth() });
  }
  async function _adminAuth() {
    return { Authorization: `Bearer ${await ensureAdminSession()}` };
  }
  // 🎁 Admin › Sync › सूट settings: GET = read, PUT = save ({ stop_all, new_campaign } = the buttons)
  async function adminOfferConfig(method = 'GET', body) {
    return request('/guest/admin/offer-config', { method, headers: await _adminAuth(), body: body ? JSON.stringify(body) : undefined });
  }
  // CRM "🛑 सूट थांबवा": this family's running offer stops now
  // 🔔 Admin › Notifications: GET → { jobs, custom, wake } · PUT { jobs: { key: { on, time } }, custom: [ … ] }
  // 🎯 teacher demo: ('GET'|'PUT', '/admin/config', body) · ('POST', '/admin/student/<teacher code>', { on })
  async function adminTeacherDemo(method, path, body) {
    return request('/teacher-demo' + path, { method, headers: await _adminAuth(), body: body ? JSON.stringify(body) : undefined });
  }
  async function adminNotifySchedule(method = 'GET', body) {
    return request('/notify-schedule', { method, headers: await _adminAuth(), body: body ? JSON.stringify(body) : undefined });
  }
  async function adminStopOffer(gid) {
    return request('/guest/admin/stop-offer', { method: 'POST', headers: await _adminAuth(), body: JSON.stringify({ gid }) });
  }
  // the rule as the pages show it (no login): { on, name, p1, h1, p2, h2, team_on, team_percents, team_hours }
  let _offerCfgCache = null;
  async function fetchOfferConfig() {
    if (_offerCfgCache && Date.now() - _offerCfgCache.at < 5 * 60e3) return _offerCfgCache.data;
    const data = (await request('/guest/offer-config'))?.data || null;
    if (data) _offerCfgCache = { at: Date.now(), data };
    return data;
  }
  async function adminWeekly(method, path, body) {
    return request(`/weekly/admin${path}`, { method, headers: await _adminAuth(), body: body ? JSON.stringify(body) : undefined });
  }

  // Admin › Sync › Ads: a regular class's real notes / exercise answers, subject by subject
  async function fetchAdContent(batch) {
    const token = await ensureAdminSession();
    return request(`/guest/admin/ad-content?batch=${encodeURIComponent(batch)}`, { headers: { Authorization: `Bearer ${token}` } });
  }

  // Admin › Sync › Ads: Meta ads numbers (the server holds the Meta token; this gets only numbers)
  async function fetchMetaAds(days = 30, { fresh = false, check = false } = {}) {
    const token = await ensureAdminSession();
    return request(`/guest/admin/meta?days=${days}${fresh ? '&fresh=1' : ''}${check ? '&check=1' : ''}`, { headers: { Authorization: `Bearer ${token}` } });
  }

  // the WhatsApp bot's number for the website buttons ('' = no bot yet)
  async function fetchBotConfig() { return request('/guest/bot-config'); }

  // Admin › CRM: the WhatsApp bot's address + a 12-hour token (the CRM then talks to the bot directly)
  async function botToken() {
    const token = await ensureAdminSession();
    return request('/guest/admin/bot-token', { headers: { Authorization: `Bearer ${token}` } });
  }

  // Admin › CRM: a family's free account — code + PIN (made now if missing; fresh = a new PIN)
  async function crmLeadPin(gid, fresh = false) {
    const token = await ensureAdminSession();
    return request('/guest/admin/lead-pin', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({ gid, fresh }) });
  }
  // Admin › CRM "🔄 जुने leads आणा": every visitor with a parent's number into the bot's CRM (no message to anyone)
  // once: free students who registered in the app themselves (with a parent's number) → CRM families
  async function crmAppStudents() {
    const token = await ensureAdminSession();
    return request('/guest/admin/app-students-backfill', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: '{}' });
  }
  async function crmBackfill() {
    const token = await ensureAdminSession();
    return request('/guest/admin/bot-backfill', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: '{}' });
  }
  // Admin › CRM "➕ नवीन पालक" / "📤 Import": numbers (+ name, class, place, note) into the CRM — no message to anyone
  async function crmLeadsAdd(payload) {
    const token = await ensureAdminSession();
    return request('/guest/admin/leads-add', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(payload) });
  }
  // Admin › CRM 🏆 महा-Test: the registered families of the coming महा-Tests, and "the team sent a reminder"
  // Admin › CRM "✅ Paid (हाताने)": paid outside our pay page → the course opens, CRM Paid
  async function crmLeadPaid(gid, period, amount) {
    const token = await ensureAdminSession();
    return request('/guest/admin/lead-paid', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({ gid, period, amount }) });
  }
  // 👥 Team (sub-admins) — Admin › CRM › 👥 Team
  async function teamMembers(op = 'list', id = '', body = null) {
    const token = await ensureAdminSession();
    const h = { Authorization: `Bearer ${token}` };
    if (op === 'list') return request('/team/admin/members', { headers: h });
    if (op === 'create') return request('/team/admin/members', { method: 'POST', headers: h, body: JSON.stringify(body) });
    if (op === 'update') return request('/team/admin/members/' + encodeURIComponent(id), { method: 'PATCH', headers: h, body: JSON.stringify(body) });
    if (op === 'delete') return request('/team/admin/members/' + encodeURIComponent(id), { method: 'DELETE', headers: h });
    throw new Error('op?');
  }
  async function crmMtList() {
    const token = await ensureAdminSession();
    return request('/guest/admin/mt-list', { headers: { Authorization: `Bearer ${token}` } });
  }
  async function crmMtReminded(event_id, student_code) {
    const token = await ensureAdminSession();
    return request('/guest/admin/mt-reminded', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({ event_id, student_code }) });
  }

  // Admin › Ads › 📡: every Meta ad's state right now (never cached)
  async function fetchMetaStatus() {
    const token = await ensureAdminSession();
    return request('/guest/admin/meta?status=1', { headers: { Authorization: `Bearer ${token}` } });
  }

  // Admin › Ads › "Meta वर पाठवा": video / thumbnail bytes go through our server to Meta
  async function metaUpload(kind, blob, name) {
    const token = await ensureAdminSession();
    return request(`/guest/admin/meta/upload?kind=${kind}&name=${encodeURIComponent(name || '')}`, {
      method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': blob.type || 'application/octet-stream' }, body: blob,
    });
  }
  // 📚 the videos uploaded straight into Meta (Ads Manager › Media library) — Admin › Ads makes ads from them
  async function metaAdsets() {
    const token = await ensureAdminSession();
    return (await request('/guest/admin/meta/adsets', { headers: { Authorization: `Bearer ${token}` } })).data || [];
  }
  async function metaVideos() {
    const token = await ensureAdminSession();
    return (await request('/guest/admin/meta/videos', { headers: { Authorization: `Bearer ${token}` } })).data || [];
  }
  async function metaCreateAd(body) {
    const token = await ensureAdminSession();
    return request('/guest/admin/meta/ad', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
  }

  // Admin › Ads leaderboard buttons: pause / resume an ad, +20% ad set budget (in Meta)
  // Admin › 🗺️ Site / Exams (the public exam pages on nkseduorbit.in)
  async function _siteReq(path, opts = {}) {
    const token = await ensureAdminSession();
    return request('/site/admin' + path, { ...opts, headers: { Authorization: `Bearer ${token}` } });
  }
  const siteExams = () => _siteReq('/exams');
  const siteSeed = () => _siteReq('/seed', { method: 'POST', body: '{}' });
  const siteSave = (slug, body) => _siteReq('/exams/' + encodeURIComponent(slug), { method: 'PUT', body: JSON.stringify(body) });
  const sitePublish = () => _siteReq('/publish', { method: 'POST', body: '{}' });
  // 👔 Admin › भरती (nkseduorbit.in/job applications)
  async function _jobReq(path, opts = {}) { const token = await ensureAdminSession(); return request('/jobs/admin' + path, { ...opts, headers: { Authorization: `Bearer ${token}` } }); }
  const jobsList = () => _jobReq('/list');
  const jobsUpdate = (id, body) => _jobReq('/' + encodeURIComponent(id), { method: 'PATCH', body: JSON.stringify(body) });
  const jobsTestKey = () => _jobReq('/test-key');   // 📝 the Calling test's answer key + model answers (Admin only)

  // Admin › Ads › ▶️ YouTube: Google Ads numbers (the server holds the Google tokens)
  async function fetchGoogleAds(days = 30, { fresh = false } = {}) {
    const token = await ensureAdminSession();
    return request(`/guest/admin/google?days=${days}${fresh ? '&fresh=1' : ''}`, { headers: { Authorization: `Bearer ${token}` } });
  }
  async function googleAction(body) {
    const token = await ensureAdminSession();
    return request('/guest/admin/google/action', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
  }

  // money paid into Google Ads (Google does not give the prepaid balance)
  async function googleTopup(body) {
    const token = await ensureAdminSession();
    return request('/guest/admin/google/topup', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
  }
  async function googleTopupDelete(i) {
    const token = await ensureAdminSession();
    return request(`/guest/admin/google/topup/${Number(i)}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
  }

  // Admin › Ads › 🎬 माझा video: the saved AI scripts
  async function adScripts() {
    const token = await ensureAdminSession();
    return (await request('/guest/admin/ad-scripts', { headers: { Authorization: `Bearer ${token}` } }))?.data || [];
  }
  // 🗣️ one line in Edge's free Marathi voice (मनोहर / आरोही) → ArrayBuffer (MP3), for Ad Studio's voice-over
  async function adVoice(text, voice = 'manohar', rate = 0) {
    const token = await ensureAdminSession();
    const r = await safeFetch(`${getApiUrl()}/guest/admin/ad-voice`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ text, voice, rate }) });
    if (!r.ok) { let m = 'आवाज बनला नाही'; try { m = (await r.json())?.message || m; } catch { /* not JSON */ } throw new Error(m); }
    return r.arrayBuffer();
  }
  async function adScriptSave(body) {
    const token = await ensureAdminSession();
    return request('/guest/admin/ad-scripts', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
  }
  async function adScriptDelete(sid) {
    const token = await ensureAdminSession();
    return request(`/guest/admin/ad-scripts/${encodeURIComponent(sid)}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
  }

  async function metaAction(body) {
    const token = await ensureAdminSession();
    return request('/guest/admin/meta/action', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
  }

  async function fetchGuestFunnel(days = 30) {
    const token = await ensureAdminSession();
    return request(`/guest/admin/funnel?days=${days}`, { headers: { Authorization: `Bearer ${token}` } });
  }

  async function fetchRevenueSummary(pin = '') {
    const token = await ensureAdminSession(pin);
    const payload = await request('/payment/admin/revenue', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || { total: 0, today: 0, month: 0 };
  }

  // Returns the locally-known chapters for a batch/subject, re-sorted to
  // match the admin's saved order when reachable. Falls back to the plain
  // alphabetical local list when offline or if the backend has no order info.
  // The list no longer waits for the server (speed audit 2026-11-22: 1.4 s on 2G, 50 s while the
  // server was asleep): the order last fetched is kept on the phone and used at once; it is
  // refreshed quietly in the background at most every 10 minutes, and the next opening uses it.
  // Only the very first time (nothing kept yet) the list waits — at most 5 s.
  const CH_ORDER_TTL = 10 * 60 * 1000;
  const _chOrderInFlight = new Map();
  function _sortByChapterOrder(local, order) {
    if (!Array.isArray(order) || !order.length) return local;
    const orderMap = new Map(order);
    return [...local].sort((a, b) => {
      const oa = orderMap.has(a.name) ? orderMap.get(a.name) : Infinity;
      const ob = orderMap.has(b.name) ? orderMap.get(b.name) : Infinity;
      if (oa !== ob) return oa - ob;
      return a.name.localeCompare(b.name);
    });
  }
  function _refreshChapterOrder(batch, subject, key, timeoutMs) {
    if (_chOrderInFlight.has(key)) return _chOrderInFlight.get(key);
    const p = fetchChapterOrder(batch, subject, { timeoutMs })
      .then(async remote => {
        const order = remote.map(c => [c.name, c.order]);
        await DB.setSetting(key, { order, at: Date.now() }).catch(() => {});
        return order;
      })
      .finally(() => _chOrderInFlight.delete(key));
    _chOrderInFlight.set(key, p);
    return p;
  }
  async function getOrderedChapters(batch, subject) {
    const local = await DB.getChaptersByBatchSubject(batch, subject);
    const key = `chapter_order|${batch}|${subject}`;
    const saved = await DB.getSetting(key, null).catch(() => null);
    const online = navigator.onLine;
    if (saved && Array.isArray(saved.order)) {
      if (online && Date.now() - (Number(saved.at) || 0) > CH_ORDER_TTL) {
        _refreshChapterOrder(batch, subject, key, 60000).catch(() => {});
      }
      return _sortByChapterOrder(local, saved.order);
    }
    if (!online) return local;
    try {
      return _sortByChapterOrder(local, await _refreshChapterOrder(batch, subject, key, 5000));
    } catch {
      _refreshChapterOrder(batch, subject, key, 60000).catch(() => {});   // keep it for the next time
      return local;
    }
  }

  // ════════════════════════
  // SLS CONCEPT — ADMIN API
  // ════════════════════════

  // status='' (default) means "no filter" — sends `?status=` explicitly so
  // the backend's `status = 'published'` destructuring default doesn't kick
  // in; admin needs to see draft/archived concepts too, not just published.
  async function fetchAdminChapterConcepts(chapterId, status = '') {
    const token = await ensureAdminSession();
    const payload = await request(`/admin/sls/chapters/${encodeURIComponent(chapterId)}/concepts?status=${encodeURIComponent(status)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data?.concepts || [];
  }

  async function fetchAdminConcept(conceptId) {
    const token = await ensureAdminSession();
    const payload = await request(`/admin/sls/${encodeURIComponent(conceptId)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || null;
  }

  async function createAdminConcept(concept) {
    const token = await ensureAdminSession();
    const payload = await request('/admin/sls', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(concept),
    });
    return payload?.data || null;
  }

  async function updateAdminConcept(conceptId, concept) {
    const token = await ensureAdminSession();
    const payload = await request(`/admin/sls/${encodeURIComponent(conceptId)}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(concept),
    });
    return payload?.data || null;
  }

  async function deleteAdminConcept(conceptId) {
    const token = await ensureAdminSession();
    return request(`/admin/sls/${encodeURIComponent(conceptId)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function publishAdminConcept(conceptId) {
    const token = await ensureAdminSession();
    const payload = await request(`/admin/sls/${encodeURIComponent(conceptId)}/publish`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || null;
  }

  async function translateAdminConcept(conceptId) {
    const token = await ensureAdminSession();
    const payload = await request(`/admin/sls/${encodeURIComponent(conceptId)}/translate`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || null;
  }

  // ════════════════════════
  // SLS QUESTION BANK — ADMIN API (mounted at /api/sls, not /api/admin/sls —
  // slsRouter, a separate router from the concept CRUD above)
  // ════════════════════════

  // MCQ bank (GET /api/questions) for the board-paper MCQ picker: admin and teacher variants.
  async function _fetchMcqBank(token, params) {
    const qs = new URLSearchParams(Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '')));
    const payload = await request(`/questions?${qs}`, { headers: { Authorization: `Bearer ${token}` } });
    return payload?.data || [];
  }
  async function fetchMcqBankAdmin(params = {}) { return _fetchMcqBank(await ensureAdminSession(), params); }
  async function fetchMcqBankTeacher(params = {}) { return _fetchMcqBank(await ensureTeacherSession(), params); }
  // every published test (with its questions) — Teacher › competitive paper
  async function fetchQuizzesTeacher(batch) {
    const token = await ensureTeacherSession();
    // one class only when given (index audit 2026-11-27: was every published test with its questions)
    const payload = await request('/quizzes?status=published' + (batch ? '&batch=' + encodeURIComponent(batch) : ''), { headers: { Authorization: `Bearer ${token}` } });
    return payload?.data || [];
  }

  async function fetchAdminSlsQuestions(params = {}) {
    const token = await ensureAdminSession();
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([k, v]) => v !== undefined && v !== null && (v !== '' || k === 'status')))
    );
    const payload = await request(`/sls/admin/questions?${qs}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  async function createAdminSlsQuestion(question) {
    const token = await ensureAdminSession();
    const payload = await request('/sls/admin/questions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(question),
    });
    return payload?.data || null;
  }

  async function updateAdminSlsQuestion(id, question) {
    const token = await ensureAdminSession();
    const payload = await request(`/sls/admin/questions/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(question),
    });
    return payload?.data || null;
  }

  async function deleteAdminSlsQuestion(id) {
    const token = await ensureAdminSession();
    return request(`/sls/admin/questions/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function publishAdminSlsQuestion(id) {
    const token = await ensureAdminSession();
    const payload = await request(`/sls/admin/questions/${encodeURIComponent(id)}/publish`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || null;
  }

  // ════════════════════════
  // SLS PRACTICE PAPERS — ADMIN API
  // ════════════════════════

  async function createAdminSlsPaperManual(paper) {
    const token = await ensureAdminSession();
    const payload = await request('/sls/admin/papers', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(paper),
    });
    return payload?.data || null;
  }

  async function generateAdminSlsPaper(config) {
    const token = await ensureAdminSession();
    const payload = await request('/sls/admin/papers/generate', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(config),
    });
    return payload?.data || null;
  }

  async function fetchAdminSlsPapers(params = {}) {
    const token = await ensureAdminSession();
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== ''))
    );
    const payload = await request(`/sls/admin/papers?${qs}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  async function fetchAdminSlsPaper(id) {
    const token = await ensureAdminSession();
    const payload = await request(`/sls/admin/papers/${encodeURIComponent(id)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || null;
  }

  async function publishAdminSlsPaper(id) {
    const token = await ensureAdminSession();
    const payload = await request(`/sls/admin/papers/${encodeURIComponent(id)}/publish`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || null;
  }

  // ════════════════════════
  // SLS QUESTIONS/PAPERS — TEACHER API (same /sls/admin/* routes as above,
  // now open to requireTeacherOrAdmin server-side — teachers get read-only
  // question access + full paper CRUD, no question create/edit/delete.
  // Uses ensureTeacherSession(), not ensureAdminSession() — a teacher is
  // never logged in as admin, so the admin-token wrappers above would
  // always fail for a teacher caller.)
  // ════════════════════════

  async function fetchTeacherSlsQuestions(params = {}) {
    const token = await ensureTeacherSession();
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([k, v]) => v !== undefined && v !== null && (v !== '' || k === 'status')))
    );
    const payload = await request(`/sls/admin/questions?${qs}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  async function createTeacherSlsPaperManual(paper) {
    const token = await ensureTeacherSession();
    const payload = await request('/sls/admin/papers', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(paper),
    });
    return payload?.data || null;
  }

  async function fetchTeacherSlsPapers(params = {}) {
    const token = await ensureTeacherSession();
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([k, v]) => v !== undefined && v !== null && (v !== '' || k === 'status')))
    );
    const payload = await request(`/sls/admin/papers?${qs}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  async function fetchTeacherSlsPaper(id) {
    const token = await ensureTeacherSession();
    const payload = await request(`/sls/admin/papers/${encodeURIComponent(id)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || null;
  }

  // ════════════════════════
  // PUBLIC API
  // ════════════════════════
  // WORD TEST — ADMIN API
  // ════════════════════════

  async function fetchWordTestStats(batch, subject) {
    const token = await ensureAdminSession();
    const qs = new URLSearchParams({ batch, subject });
    return request(`/admin/word-tests/stats?${qs}`, { headers: { Authorization: `Bearer ${token}` } });
  }

  async function generateWordTestPreview(batch, subject, title, questionConfigs) {
    const token = await ensureAdminSession();
    return request('/admin/word-tests/generate', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ batch, subject, title, question_configs: questionConfigs }),
    });
  }

  async function saveWordTestDraft(batch, subject, title, questions, passPercent = 60) {
    const token = await ensureAdminSession();
    return request('/admin/word-tests', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ batch, subject, title, questions, pass_percent: passPercent }),
    });
  }

  async function autoGenerateWordTests({ batch, subject, words_per_test, question_configs, overwrite } = {}) {
    const token = await ensureAdminSession();
    return request('/admin/word-tests/auto-generate', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ batch, subject, words_per_test, question_configs, overwrite }),
    });
  }

  async function listAdminWordTests(batch = '', subject = '') {
    const token = await ensureAdminSession();
    const qs = new URLSearchParams();
    if (batch)   qs.set('batch', batch);
    if (subject) qs.set('subject', subject);
    return request(`/admin/word-tests?${qs}`, { headers: { Authorization: `Bearer ${token}` } });
  }

  async function getAdminWordTest(testId) {
    const token = await ensureAdminSession();
    return request(`/admin/word-tests/${encodeURIComponent(testId)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function updateWordTest(testId, data) {
    const token = await ensureAdminSession();
    return request(`/admin/word-tests/${encodeURIComponent(testId)}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  }

  async function publishWordTest(testId) {
    const token = await ensureAdminSession();
    return request(`/admin/word-tests/${encodeURIComponent(testId)}/publish`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function unpublishWordTest(testId) {
    const token = await ensureAdminSession();
    return request(`/admin/word-tests/${encodeURIComponent(testId)}/unpublish`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function deleteWordTest(testId) {
    const token = await ensureAdminSession();
    return request(`/admin/word-tests/${encodeURIComponent(testId)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function getWordTestResults(testId) {
    const token = await ensureAdminSession();
    return request(`/admin/word-tests/${encodeURIComponent(testId)}/results`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  // ════════════════════════
  // WORD TEST — STUDENT API
  // ════════════════════════

  async function fetchStudentWordTests(batch, subject) {
    const token = await ensureStudentSession();
    const qs = new URLSearchParams({ batch, subject });
    return request(`/word-tests?${qs}`, { headers: { Authorization: `Bearer ${token}` } });
  }

  async function fetchStudentWordTest(testId) {
    const token = await ensureStudentSession();
    return request(`/word-tests/${encodeURIComponent(testId)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function submitWordTestAttempt(testId, answers) {
    const token = await ensureStudentSession();
    return request(`/word-tests/${encodeURIComponent(testId)}/attempt`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ answers }),
    });
  }

  async function fetchWordTestAnalytics({ batch, subject } = {}) {
    const token  = await ensureStudentSession();
    const params = new URLSearchParams();
    if (batch)   params.set('batch',   batch);
    if (subject) params.set('subject', subject);
    const qs = params.toString() ? '?' + params : '';
    return request(`/word-tests/analytics${qs}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function fetchClassWordTestAnalytics({ batch, subject } = {}) {
    const token  = await ensureAdminSession();
    const params = new URLSearchParams();
    if (batch)   params.set('batch',   batch);
    if (subject) params.set('subject', subject);
    const qs = params.toString() ? '?' + params : '';
    return request(`/admin/word-tests/analytics${qs}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  // ════════════════════════
  // FEE MANAGEMENT (Teacher)
  // ════════════════════════

  async function createFeeConfig({ batch, fee_type, label, total_amount, due_date, student_code }) {
    const token = await ensureTeacherSession();
    return request('/fee', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ batch, fee_type, label, total_amount, due_date, student_code }),
    });
  }

  async function listFeeConfigs({ status } = {}) {
    const token = await ensureTeacherSession();
    const qs = status ? `?status=${encodeURIComponent(status)}` : '';
    return request(`/fee${qs}`, { headers: { Authorization: `Bearer ${token}` } });
  }

  async function getFeeRecords(feeConfigId) {
    const token = await ensureTeacherSession();
    return request(`/fee/${encodeURIComponent(feeConfigId)}/records`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function addFeePayment(feeRecordId, { amount, note = '', payment_mode = 'cash', paid_date = '' }) {
    const token = await ensureTeacherSession();
    return request(`/fee/records/${encodeURIComponent(feeRecordId)}/payment`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ amount, note, payment_mode, paid_date }),
    });
  }

  async function updateFeeDueDate(feeConfigId, due_date) {
    const token = await ensureTeacherSession();
    return request(`/fee/${encodeURIComponent(feeConfigId)}/due-date`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ due_date }),
    });
  }

  async function closeFeeConfig(feeConfigId) {
    const token = await ensureTeacherSession();
    return request(`/fee/${encodeURIComponent(feeConfigId)}/close`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async function updateFeeNextInstallment(feeRecordId, { amount, date }) {
    const token = await ensureTeacherSession();
    return request(`/fee/records/${encodeURIComponent(feeRecordId)}/next-installment`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ amount, date }),
    });
  }

  async function fetchFeeUpiConfig() {
    const token = await ensureTeacherSession();
    return request('/fee/upi-config', { headers: { Authorization: `Bearer ${token}` } });
  }

  async function updateFeeUpiSettings({ upi_id, upi_name }) {
    const token = await ensureTeacherSession();
    return request('/fee/settings/upi', {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ upi_id, upi_name }),
    });
  }

  // ─── Notes (Admin) ────────────────────────────────────────────────────────

  // Upload PDF note; data = "data:application/pdf;base64,..."
  async function uploadNote({ title, batch, subject, chapter, data }) {
    const token = await ensureAdminSession();
    return request('/admin/notes/upload', {
      method:  'POST',
      headers: { Authorization: `Bearer ${token}` },
      body:    JSON.stringify({ title, batch, subject, chapter: chapter || '', data }),
    });
  }

  // List notes (admin) — optional batch/subject/chapter filter
  async function fetchAdminNotes({ batch, subject, chapter } = {}) {
    const token  = await ensureAdminSession();
    const params = new URLSearchParams();
    if (batch)   params.set('batch',   batch);
    if (subject) params.set('subject', subject);
    if (chapter) params.set('chapter', chapter);
    const qs = params.toString() ? '?' + params : '';
    return request(`/admin/notes${qs}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  // Update note metadata (title, batch, subject, chapter)
  async function updateNote(noteId, { title, batch, subject, chapter }) {
    const token = await ensureAdminSession();
    return request(`/admin/notes/${encodeURIComponent(noteId)}`, {
      method:  'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body:    JSON.stringify({ title, batch, subject, chapter: chapter || '' }),
    });
  }

  // Delete note by note_id
  async function deleteNote(noteId) {
    const token = await ensureAdminSession();
    return request(`/admin/notes/${encodeURIComponent(noteId)}`, {
      method:  'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  // ─── Notes (Student) ──────────────────────────────────────────────────────

  // List notes metadata (no URL) — optional batch/subject filter
  async function fetchStudentNotes({ batch, subject } = {}) {
    const token  = await ensureStudentSession();
    const params = new URLSearchParams();
    if (batch)   params.set('batch',   batch);
    if (subject) params.set('subject', subject);
    const qs = params.toString() ? '?' + params : '';
    return request(`/notes${qs}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  // Fetch PDF binary as ArrayBuffer — for PDF.js (note URL never exposed to client)
  async function fetchNoteView(noteId) {
    const token = await ensureStudentSession();
    const url   = getApiUrl() + `/notes/${encodeURIComponent(noteId)}/view`;
    const resp  = await safeFetch(url, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!resp.ok) {
      if (resp.status === 403) {
        let body = null;
        try { body = await resp.json(); } catch {}
        if (body?.code === 'ACCOUNT_EXPIRED') markExpired(body.message, body.expiryDate);
        else if (['ACCOUNT_BLOCKED', 'ACCOUNT_PENDING'].includes(body?.code)) clearStudentToken();
      }
      throw new Error(`PDF load failed (${resp.status})`);
    }
    return resp.arrayBuffer();
  }

  // ─── SLS concept notes (student) — via API wrapper so it works on Android ──
  async function fetchSlsChapters() {
    const token = await ensureStudentSession();
    const payload = await request('/sls/chapters', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  async function fetchSlsConcepts(chapterId) {
    const token = await ensureStudentSession();
    const payload = await request(`/sls/chapters/${encodeURIComponent(chapterId)}/concepts`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data?.concepts || [];
  }

  // One-shot full offline sync — every published Concept (full content) +
  // every published Exercise question for the student's own batch(es), in
  // a single request. See runFullOfflineSyncIfNeeded (student-app/app.js)
  // for how this gets cached locally and why it exists.
  async function fetchStudentFullSync() {
    const token = await ensureStudentSession();
    const payload = await request('/sls/full-sync', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || { concepts: [], exerciseQuestions: [] };
  }

  // Home screen promo carousel — own assigned batch(es) + every 'all'-scope
  // banner (server-side gated, see bannerController.getBannersForStudent).
  async function fetchHomeBanners() {
    const token = await ensureStudentSession();
    const payload = await _sharedGet('banners|' + token, 30000, () => request('/banners/for-student', {
      headers: { Authorization: `Bearer ${token}` },
    }));
    return payload?.banners || [];
  }

  // Fire-and-forget engagement counter — caller should never await/block on
  // this or surface its errors (a failed count-bump is never worth bothering
  // the student about).
  async function recordBannerOpen(bannerId) {
    const token = await ensureStudentSession().catch(() => '');
    if (!token || !bannerId) return;
    return request(`/banners/${encodeURIComponent(bannerId)}/open`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    }).catch(() => {});
  }

  // Admin-editable fallback text for when a student has zero real banners
  // (see bannerController.getDefaultQuotesForStudent) — plain string array.
  async function fetchDefaultBannerQuotes() {
    const token = await ensureStudentSession();
    const payload = await _sharedGet('quotes|' + token, 30000, () => request('/banners/default-quotes', {
      headers: { Authorization: `Bearer ${token}` },
    }));
    return payload?.quotes || [];
  }

  async function searchSlsConcepts(query, limit = 20) {
    const token = await ensureStudentSession();
    const payload = await request(`/sls/search?q=${encodeURIComponent(query)}&limit=${limit}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  // Home search — the Exercise-question half (Notes/concept half already
  // has searchSlsConcepts above). Same base path as fetchStudentExerciseQuestions.
  async function searchExerciseQuestions(query, limit = 20) {
    const token = await ensureStudentSession();
    const payload = await request(`/sls/student/search-exercise-questions?q=${encodeURIComponent(query)}&limit=${limit}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  async function fetchSlsConcept(conceptId) {
    const token = await ensureStudentSession();
    const payload = await request(`/sls/${encodeURIComponent(conceptId)}/view`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || null;
  }

  // Exercise (independent of Notes/Concepts) — chapterId required, exerciseNo
  // optional (omit to get every exercise for the chapter, grouped client-side).
  async function fetchStudentExerciseQuestions(chapterId, exerciseNo) {
    const token = await ensureStudentSession();
    const qs = new URLSearchParams({ chapterId });
    if (exerciseNo) qs.set('exerciseNo', exerciseNo);
    const payload = await request(`/sls/student/exercise-questions?${qs}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  // YouTube Teacher Partner videos for an exercise (or a Notes concept) —
  // two-step: omit teacherId for the Step-1 card list (all approved+live
  // teachers for this content), pass teacherId for Step-2 (that teacher's
  // parts). contentType defaults to 'exercise' (existing callers unchanged);
  // pass contentType:'concept' + conceptId instead of batch/subject/chapter/
  // exercise for a Notes concept — concept_id alone identifies it. Pass
  // contentType:'quiz_test' + quizId for a whole Quiz/Test — one video per
  // test, not per question (quiz_id alone identifies it, same reasoning).
  async function fetchYoutubeVideosForExercise({ batch, subject, chapter, exercise, teacherId, contentType, conceptId, quizId }) {
    const token = await ensureStudentSession();
    const qs = new URLSearchParams();
    if (contentType === 'concept') {
      qs.set('content_type', 'concept');
      qs.set('concept_id', conceptId || '');
    } else if (contentType === 'quiz_test') {
      qs.set('content_type', 'quiz_test');
      qs.set('quiz_id', quizId || '');
    } else {
      qs.set('batch', batch); qs.set('subject', subject); qs.set('chapter', chapter); qs.set('exercise', exercise);
    }
    if (teacherId) qs.set('teacher_id', teacherId);
    const payload = await request(`/youtube-teacher/videos-for-exercise?${qs}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  // 🎬 a school teacher's own videos for their own students (/api/teacher-videos)
  // teacher: teacherVideos('GET', '/mine') · ('POST', '/mine', body) · ('PUT', '/mine/<id>', body) · ('DELETE', '/mine/<id>') · ('GET', '/pick/tree') …
  // ➕ the teacher makes + pays for student accounts: teacherOrders('GET', '/setup') · ('POST', '/preview', b) · ('POST', '', b) · ('GET', '/<no>')
  async function teacherOrders(method, path, body) {
    const token = await ensureTeacherSession();
    return request(`/teacher-orders${path}`, { method, headers: { Authorization: `Bearer ${token}` }, body: body ? JSON.stringify(body) : undefined });
  }
  async function teacherVideos(method, path, body) {
    const token = await ensureTeacherSession();
    return request(`/teacher-videos${path}`, { method, headers: { Authorization: `Bearer ${token}` }, body: body ? JSON.stringify(body) : undefined });
  }
  // student: my teachers' videos (Home list)
  async function fetchMyTeacherVideos() {
    const token = await ensureStudentSession();
    return (await _sharedGet('tvideos|' + token, 60000, () => request('/teacher-videos/for-me', { headers: { Authorization: `Bearer ${token}` } })))?.data || [];
  }
  // 🎬 NKs's default video of each lesson Test 1–4 (owner 2026-12-21): { "exam|lang|subject|lesson|no": { v, t } }.
  // No login (free children too). Kept in localStorage, so an offline phone still has yesterday's list.
  async function fetchEngineVideos(exam, lang) {
    const k = `ev|${exam}|${lang}`;
    let old = null; try { old = JSON.parse(localStorage.getItem(k) || 'null'); } catch { /* none */ }
    if (old && Date.now() - old.at < 3 * 3600e3) return old.data || {};
    try {
      const r = await _sharedGet(k, 600000, () => request(`/engine-videos?exam=${encodeURIComponent(exam)}&lang=${encodeURIComponent(lang)}`));
      const data = r?.data || {};
      try { localStorage.setItem(k, JSON.stringify({ at: Date.now(), data })); } catch { /* full */ }
      return data;
    } catch { return old?.data || {}; }
  }
  async function adminEngineVideos() { return (await request('/engine-videos/admin', { headers: await _adminAuth() }))?.data || []; }
  async function adminHideEngineVideo(key, hidden) { return request('/engine-videos/admin/hide', { method: 'POST', headers: await _adminAuth(), body: JSON.stringify({ key, hidden }) }); }
  // admin: every teacher's videos · take one off the students' side (or put it back)
  async function adminTeacherVideos(q = '') {
    return (await request(`/teacher-videos/admin${q ? '?q=' + encodeURIComponent(q) : ''}`, { headers: await _adminAuth() }))?.data || [];
  }
  // 📚 scholarship generator stock (Admin › Create Quiz › 🎓 शिष्यवृत्ती › साठा वाढवा)
  async function schStockGet(exam = '4') { return (await request(`/sch-stock?exam=${encodeURIComponent(exam)}`, { headers: await _adminAuth() }))?.data || null; }
  // 🤖 the engine's महा-Test questions (Admin): counts per subject, add a batch of questions, clear
  // 🎓 engine courses (Admin): the 6 fixed courses and the class each is linked to; make / link / update lessons
  async function engineCoursesGet() { const r = await request('/batches/engine-courses', { headers: await _adminAuth() }); const d = r?.data || []; rememberEngineCourses(Object.fromEntries(d.filter(c => c.linked).map(c => [c.linked.name, c.key]))); return { list: d, batches: r?.batches || [] }; }
  async function engineCoursesEnsure() { const r = await request('/batches/engine-courses/ensure', { method: 'POST', headers: await _adminAuth(), body: '{}' }); return r?.data; }
  async function engineCourseClean(body) { const r = await request('/batches/engine-courses/clean', { method: 'POST', headers: await _adminAuth(), body: JSON.stringify(body) }); return r?.data; }
  async function engineCourseSave(body) { const r = await request('/batches/engine-courses', { method: 'POST', headers: await _adminAuth(), body: JSON.stringify(body) }); return r?.data; }
  async function enginePoolGet(batch) { const r = await request('/weekly/admin/engine-pool?batch=' + encodeURIComponent(batch), { headers: await _adminAuth() }); return r?.data || {}; }
  async function enginePoolAdd(batch, subject, questions) { const r = await request('/weekly/admin/engine-pool', { method: 'POST', headers: await _adminAuth(), body: JSON.stringify({ batch, subject, questions }) }); return r?.data; }
  async function enginePoolClear(batch, subject) { const r = await request('/weekly/admin/engine-pool?batch=' + encodeURIComponent(batch) + '&subject=' + encodeURIComponent(subject || ''), { method: 'DELETE', headers: await _adminAuth() }); return r?.data; }
  // the question engine's Admin switches (teachers see Test 1–4)
  // ⚠️ "चूक कळवा" (student) and Admin › ⚠️ चुकीचे प्रश्न
  async function reportQuestion(r) { return request('/question-reports', { method: 'POST', headers: await _studentAuth(), body: JSON.stringify(r) }); }
  async function myFixedReports() { return (await request('/question-reports/mine', { headers: await _studentAuth() }))?.data || []; }
  async function toldFixedReports(keys) { return request('/question-reports/mine/told', { method: 'POST', headers: await _studentAuth(), body: JSON.stringify({ keys }) }); }
  // ↩️ refunds (Admin › Students › ⋮ › ↩️ Refund) — 2026-12-04
  async function adminStudentPayments(code) { return (await request(`/payment/admin/student/${encodeURIComponent(code)}`, { headers: await _adminAuth() })) || {}; }
  async function adminRefund(body) { return (await request('/payment/admin/refund', { method: 'POST', headers: await _adminAuth(), body: JSON.stringify(body) }))?.data || {}; }
  async function adminQuestionReports(status = 'open') { const token = await ensureAdminSession(); return (await request(`/question-reports/admin?status=${encodeURIComponent(status)}`, { headers: { Authorization: `Bearer ${token}` } }))?.data || {}; }
  async function adminResolveReport(key, status) { const token = await ensureAdminSession(); return request('/question-reports/admin/resolve', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({ key, status }) }); }
  // 🎁 after the free days (4थी / 7वी): the Digital Teacher's first-payment offer, prices and help numbers
  async function freeEndOffer() { const r = await request('/student/free-end-offer', { method: 'POST', headers: await _studentAuth(), body: '{}' }); return r?.data || null; }
  // 📦 the Digital Teacher's one call a day (owner 2026-12-04)
  async function fetchDayHistory() { const r = await request('/student/day/history', { headers: await _studentAuth() }); return r?.data || []; }
  async function sendDayPacket(body) { const r = await request('/student/day', { method: 'POST', headers: await _studentAuth(), body: JSON.stringify(body) }); return r?.data || {}; }
  async function getEngineConfig() { const r = await request('/engine-config'); return r?.data || { teacher_tests: true }; }
  async function setEngineConfig(patch) { const r = await request('/engine-config', { method: 'PUT', headers: await _adminAuth(), body: JSON.stringify(patch) }); return r?.data; }
  async function schStockSave(payload) { return request('/sch-stock/batch', { method: 'POST', headers: await _adminAuth(), body: JSON.stringify(payload) }); }
  async function schStockBatch(id, status) { return request(`/sch-stock/batch/${encodeURIComponent(id)}`, { method: 'PATCH', headers: await _adminAuth(), body: JSON.stringify({ status }) }); }
  async function schStockDeleteBatch(id) { return request(`/sch-stock/batch/${encodeURIComponent(id)}`, { method: 'DELETE', headers: await _adminAuth() }); }
  async function schStockDeleteItem(id) { return request(`/sch-stock/item/${encodeURIComponent(id)}`, { method: 'DELETE', headers: await _adminAuth() }); }
  async function adminRemoveTeacherVideo(id, removed = true) {
    return request(`/teacher-videos/admin/${encodeURIComponent(id)}/remove`, { method: 'POST', headers: await _adminAuth(), body: JSON.stringify({ removed }) });
  }

  // "Video Opens" counter — best-effort, never blocks playback if it fails.
  async function recordYoutubeVideoOpen(videoId) {
    const token = await ensureStudentSession();
    return request(`/youtube-teacher/video-open/${encodeURIComponent(videoId)}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    }).catch(() => null);
  }

  // ── YouTube-subscriber discount (self-claim + teacher approval) ──────────────
  // All three take an optional {student_code, pin} — ensureStudentSession()
  // falls back to locally-SAVED credentials when called with none, but right
  // after self-registration (payment.js's openPlanSelect, called mid-flow
  // with the brand-new code+pin still only in memory, not yet persisted via
  // DB.setSetting) there is nothing saved yet to fall back to — these calls
  // would silently fail and the button/panel would just never appear. Always
  // pass the student's credentials through explicitly from the caller.

  async function searchYoutubeSubscriberPartners(q, creds) {
    const token = await ensureStudentSession(creds);
    const payload = await request(`/youtube-teacher/subscriber-search?q=${encodeURIComponent(q || '')}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || [];
  }

  async function getMySubscriberClaimStatus(creds) {
    const token = await ensureStudentSession(creds);
    const payload = await request('/youtube-teacher/subscriber-claim/status', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return payload?.data || { state: 'none' };
  }

  async function claimYoutubeSubscriber(partnerId, youtubeDisplayName, creds) {
    const token = await ensureStudentSession(creds);
    return request('/youtube-teacher/subscriber-claim', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ partner_id: partnerId, youtube_display_name: youtubeDisplayName }),
    });
  }

  async function previewPaymentPrice({ student_code, pin, batch, period }) {
    return request('/payment/preview', {
      method: 'POST',
      body: JSON.stringify({ student_code, pin, batch, period }),
    });
  }

  // ════════════════════════

  return {
    DEFAULT_API_URL, REMOTE_BATCH, REMOTE_SUBJECT, REMOTE_CHAPTER,
    getApiUrl, setApiUrl,
    getAdminToken, getStudentToken, getTeacherToken, getParentToken,
    clearAdminToken, clearStudentToken, clearTeacherToken, clearParentToken,
    setTeacherToken, setParentToken,
    getExpiredState, isExpiredLocally, clearExpiredState, markExpired,
    loginAdmin, adminSecurity, loginStudent, loginTeacher, loginParent,
    ensureAdminSession, ensureStudentSession, ensureTeacherSession, ensureParentSession,
    fetchStudentMe,
    getGuestState, setGuestState, isGuest, fetchGuestBatches, startGuestSession,
    guestEvent, guestEngineTest, saveGuestContact, claimGuestOffer, fetchGuestRank, saveGuestDeviceToken,
    fetchGuestLeads, fetchGuestFunnel, fetchAdContent, fetchMetaAds, fetchMetaStatus, botToken, crmLeadPin, crmBackfill, crmLeadsAdd, crmAppStudents, crmMtList, crmMtReminded, crmLeadPaid, teamMembers, fetchBotConfig, metaUpload, metaVideos, metaAdsets, metaCreateAd, metaAction, fetchGoogleAds, googleAction, googleTopup, googleTopupDelete, adScripts, adScriptSave, adVoice, adScriptDelete, siteExams, siteSeed, jobsList, jobsUpdate, jobsTestKey, siteSave, sitePublish,
    adminOfferConfig, adminStopOffer, adminNotifySchedule, adminTeacherDemo, fetchOfferConfig, fetchWeeklyTests, weeklyHistory, weeklyPracticeMe, fetchTeacherPractice, fetchParentPractice, weeklyRegister, weeklyPaper, weeklyKey, weeklySubmit, weeklyResult, adminWeekly, fetchNextExam, fetchExamDates, addExamDate, deleteExamDate,
    getStudentProfile, clearStudentProfile, safeNow, engineKeyOf, engineExamOf, activeBatch, setActiveBatch, rememberEngineCourses, engineGroups, engineGroupOf, rememberEngineGroups,
    getTeacherProfile, clearTeacherProfile,
    getParentProfile, clearParentProfile,
    fetchQuiz, fetchPublishedQuizzes, fetchQuizVersions, fetchQuizzesByIds, fetchQuizById, generateQuizQuestions,
    fetchQuizPatterns, saveQuizPattern, deleteQuizPattern,
    fetchLessons, fetchQuestions, fetchAttempts,
    addQuestion, updateQuestion, deleteQuestion, deleteQuiz, bulkSaveQuestions, uploadFigures,
    fetchStudents, createStudent, updateStudent, resetStudentDevice, deleteStudent, selfRegister,
    studentCleanupList, studentCleanupRun, fetchDeletedStudents, restoreDeletedStudent, fetchDuplicateStudents, resolveDuplicateStudents,
    previewStudentImport, runStudentImport, fetchTeacherRules,
    getPaymentConfig, getBatchPlans, createPaymentOrder, freeEndOffer, reportQuestion, myFixedReports, toldFixedReports, adminStudentPayments, adminRefund, adminQuestionReports, adminResolveReport, startTrial, getSubscriptionStatus, verifyPayment, previewPaymentPrice,
    fetchPendingPayments, fetchRevenueSummary,
    searchYoutubeSubscriberPartners, getMySubscriberClaimStatus, claimYoutubeSubscriber,
    fetchTeachers, createTeacher, updateTeacher, deleteTeacher, fetchUnassignedStudents, studentPlanPreview, studentPlanRenew,
    fetchPaperQuotas, setPaperQuotaConfig, setTeacherPaperOverride, fetchMyPaperQuota, fetchMyEarnings, saveMyPayoutProfile, fetchMyReferrals, claimReferralPrize,
    fetchMyStudyPlan, fetchMyStudyToday, createStudyPlan, updateStudyTask, abandonStudyPlan, fetchStudyHierarchy,
    fetchPartnerConfig, setPartnerConfig, fetchPartners, fetchPartnerStatements, closePartnerMonth,
    fetchShops, createShop, updateShop, fetchShopStudents, fetchSettlement, fetchSettlementHistory, settlePartnerNow, sendUsage, usageRequest, fetchUsage, requestUsageCollect, fetchHelpAdmin, saveHelpFaq, resolvePinRequest, rejectPinRequest,
    markPartnerStatementPaid, fetchPartnerCommissions, reversePartnerCommission, fetchReferralClaims, updateReferralClaim, fetchReferralSummary,
    fetchPassageBlocks, fetchPassageBlock, updatePassageBlock, deletePassageBlock, previewPassageImport, runPassageImport, fetchPassageBlocksTeacher, fetchStudentPassageBlocks,
    registerTeacher,
    fetchCatalogBatches, fetchImportChapters, previewImport, runImport, fetchImportJobs, undoImport,
    fetchParents, createParent, updateParent, deleteParent,
    fetchTeacherWeekly, fetchTeacherMonthly, fetchTeacherWeakTopics, fetchTeacherStrongTopics, fetchTeacherRanking,
    fetchTeacherStudents, fetchStudentAttemptsForTeacher, updateTeacherDeviceToken,
    fetchTeacherWeeklyReport, sendTeacherNotification, fetchTeacherNotificationHistory,
    autoFillWord, suggestEmoji, uploadWordImage, fetchAdminWords, fetchAdminTestWords, resequenceAdminWords, createAdminWord, updateAdminWord, deleteAdminWord, bulkCreateAdminWords,
    getVocabConfig, saveVocabConfig,
    // ─── Word Tests (Admin) ───────────────────────────────────────
    fetchWordTestStats, generateWordTestPreview, saveWordTestDraft, autoGenerateWordTests, listAdminWordTests, getAdminWordTest,
    updateWordTest, publishWordTest, unpublishWordTest, deleteWordTest, getWordTestResults,
    // ─── Word Tests (Student) ─────────────────────────────────────
    fetchStudentWordTests, fetchStudentWordTest, submitWordTestAttempt,
    fetchWordTestAnalytics, fetchClassWordTestAnalytics,
    updateStudentDeviceToken,
    autoFillWordForStudent, fetchVocabSubjects, fetchVocabDictionary, addStudentWord,
    fetchVocabTestList, fetchVocabTest, submitVocabAttempt,
    fetchTeacherVocabScores,
    fetchParentChildren, fetchChildAttempts, fetchChildFee, fetchChildStudyPlan, updateParentDeviceToken,
    createLesson, updateLesson, deleteLesson,
    submitQuiz, submitAttempt,
    request,
    safeFetch,
    toFrontendQuestion, toBackendQuestion,
    cacheQuizQuestions, cacheLessons,
    syncServerQuestions, fetchAdminSyncState, syncStudentQuestions, fetchQBankIndex, fetchQBankChapter, fetchSyncState, fetchSchStock, sendDayPacket, fetchDayHistory, getEngineConfig, setEngineConfig, enginePoolGet, enginePoolAdd, engineCoursesGet, engineCourseSave, engineCourseClean, engineCoursesEnsure, enginePoolClear, syncServerLessons, syncServerBatches,
    syncServerBatchesForStudent,
    fetchMyAttempts, syncMyAttempts, forgetAttempt,
    createBatchCatalog, deleteBatchCatalog, renameBatchCatalog, setBatchCoverImage,
    addCatalogSubject, renameCatalogSubject, deleteCatalogSubject,
    addCatalogChapter, renameCatalogChapter, deleteCatalogChapter, reorderCatalogChapters,
    setChapterFree, fetchStudentFreeChapters,
    fetchChapterOrder, getOrderedChapters,
    fetchLatestAppVersion, fetchAllAppVersions, createAppVersion, activateAppVersion, deleteAppVersion,
    // ─── Fee Management (Teacher) ─────────────────────────────────
    createFeeConfig, listFeeConfigs, getFeeRecords, addFeePayment, updateFeeDueDate, closeFeeConfig,
    updateFeeNextInstallment, fetchFeeUpiConfig, updateFeeUpiSettings,
    // ─── Notes (Admin) ────────────────────────────────────────────
    uploadNote, fetchAdminNotes, updateNote, deleteNote,
    // ─── Notes (Student) ─────────────────────────────────────────
    fetchStudentNotes, fetchNoteView,
    fetchSlsChapters, fetchSlsConcepts, searchSlsConcepts, searchExerciseQuestions, fetchSlsConcept,
    fetchStudentFullSync,
    fetchHomeBanners, recordBannerOpen, fetchDefaultBannerQuotes,
    fetchAdminChapterConcepts, fetchAdminConcept, createAdminConcept, updateAdminConcept,
    deleteAdminConcept, publishAdminConcept, translateAdminConcept,
    fetchAdminSlsQuestions, createAdminSlsQuestion, updateAdminSlsQuestion,
    deleteAdminSlsQuestion, publishAdminSlsQuestion,
    createAdminSlsPaperManual, generateAdminSlsPaper, fetchAdminSlsPapers,
    fetchAdminSlsPaper, publishAdminSlsPaper,
    fetchTeacherSlsQuestions, createTeacherSlsPaperManual, fetchMcqBankAdmin, fetchMcqBankTeacher, fetchQuizzesTeacher,
    fetchTeacherSlsPapers, fetchTeacherSlsPaper,
    fetchStudentExerciseQuestions,
    teacherVideos, teacherOrders, fetchMyTeacherVideos, adminTeacherVideos, adminRemoveTeacherVideo, fetchEngineVideos, adminEngineVideos, adminHideEngineVideo,
    schStockGet, schStockSave, schStockBatch, schStockDeleteBatch, schStockDeleteItem,
    fetchYoutubeVideosForExercise, recordYoutubeVideoOpen,
  };
})();

window.API = API;
