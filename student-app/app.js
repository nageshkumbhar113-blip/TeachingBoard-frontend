/* ════════════════════════════════════════
   app.js — Main App Controller
   Handles: Init, Routing, Theme,
            Language, Home, PWA
   Global: APP
   Note: Toast implemented in ui.js (UI.toast)
════════════════════════════════════════ */

const APP = (() => {
  const $ = id => document.getElementById(id);
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const ADMIN_APP_URL = '/admin';
  const UPDATE_EVENT_KEY = 'teachingboard_last_update';
  const UPDATE_CHANNEL_NAME = 'teachingboard_updates';

  // ════════════════════════
  // STATE
  // ════════════════════════

  const STANDARD_THEMES = ['theme-dark', 'theme-light', 'theme-contrast'];

  function _getDeviceId() {
    let id = localStorage.getItem('_tbDevice');
    if (!id) {
      id = (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function')
        ? crypto.randomUUID()
        : (Date.now().toString(36) + Math.random().toString(36).slice(2));
      localStorage.setItem('_tbDevice', id);
    }
    return id;
  }
  const BOARD_THEMES    = ['theme-board-dark', 'theme-board-light'];
  const ALL_THEME_PRESETS = [...STANDARD_THEMES, ...BOARD_THEMES];
  const THEME_CLASSES     = [...STANDARD_THEMES, ...BOARD_THEMES];
  const BOARD_ZOOM_MIN = 75;
  const BOARD_ZOOM_MAX = 125;
  const BOARD_ZOOM_STEP = 5;
  const BOARD_ZOOM_DEFAULT = 100;
  const THEME_LABELS = {
    'theme-dark'       : 'Dark',
    'theme-light'      : 'Light',
    'theme-contrast'   : 'High Contrast',
    'theme-board-dark' : 'Board Dark',
    'theme-board-light': 'Board Light',
  };

  const UI_MODES = ['normal', 'board'];

  let _currentScreen = 'home';
  let _screenHistory = [];          // back-stack: list of previous screen names
  let _homeBatch     = null;
  let _homeSubject   = null;
  let _homeChapter   = null;
  let _boardZoom     = BOARD_ZOOM_DEFAULT;
  let _globalGuardsInstalled = false;
  let _updatesChannel = null;
  let _swRefreshing = false;
  let _hadServiceWorkerController = !!navigator.serviceWorker?.controller;
  let _screenEls = [];
  let _screenMap = new Map();
  let _activeScreenEl = null;
  let _appShellRevealed = false;

  // ════════════════════════
  // INIT
  // ════════════════════════

  async function init() {
    // Server wake-up ping — सर्वात पहिले fire करा (fire-and-forget)
    // Render free tier 15 min idle नंतर झोपतो; login form दिसण्यापूर्वी server जागा व्हायला वेळ मिळतो
    fetch(API.getApiUrl() + '/health').catch(() => {});

    _installGlobalGuards();
    _applyDeviceFlags();
    _installBackHandling();
    console.log('🚀 Nks EduOrbit starting…');

    try {
      // 1. Storage — must be first
      await DB.open();
      await DB.initDefaultBatches();
      DB.flushPendingWrites?.().catch(err => console.warn('pending write flush failed', err));
      _registerSW();
      _requestPersistentStorage();

      // 2. Onboarding — reveal shell first so setup modal is visible on fresh installs
      await _runOnboardingIfNeeded({ beforePrompt: _revealAppShell });
      await window.GUEST?.refresh?.();

      // 3. Appearance — apply before any render to avoid flash
      const uiMode = await DB.getSetting('ui_mode', 'normal');
      setUiMode(uiMode, { silent: true });
      await _applyStoredBoardZoom({ silent: true });
      await _applyStoredThemeForMode({ silent: true });

      // 4. i18n — before any UI text is rendered
      await I18N.init();

      // 6. Wire nav
      _bindNav();
      _wireSharedUpdates();
      _cacheScreens();

      // 7. Init feature modules (DB must be open)
      _initModules();

      // 8. Reveal app shell before home rendering so one failing widget does not trap the user on splash
      _revealAppShell();

      // 9. Render from IndexedDB first — skip for teacher/parent (they have their own dashboard)
      if (!_isTeacherOrParentMode) {
        await loadHome();
        await _handleInitialRoute();
      }
      // start-up is over: a free visitor's test may now start by itself (guest.js waits for this)
      window.__tbBooted = true;
      if (!_isTeacherOrParentMode && window.GUEST?.isActive?.() && !window.TEST_PLAYER?.isActive?.()) window.GUEST.renderHomeGuide().catch(() => {});

      // 10. Background tasks — non-blocking
      _startBackground();

      // 11. Suggest board mode on very large screens (non-blocking)
      if (window.innerWidth > 2000 && _activeUiMode() === 'normal') {
        setTimeout(() => toast('🖥️ Large screen detected — try Board Mode', 'info'), 2000);
      }

      console.log('✅ App ready');
      window.SPLASH?.done();
    } catch (err) {
      window.SPLASH?.done();   // dismiss splash even on error
      _handleInitError(err);
    }
  }

  // Real gap found live: this app never told the browser/WebView its
  // storage should be persistent, so Android could opportunistically evict
  // IndexedDB (offline Notes/Exercise cache included) under storage
  // pressure — reported as "cached content works once, then disappears
  // after fully closing and reopening the app". Best-effort, fire-and-
  // forget: navigator.storage.persist() may not exist (older WebView) or
  // be denied; either way the app already degrades gracefully to "needs
  // internet" when a cache entry is missing, so there's nothing to await here.
  function _requestPersistentStorage() {
    navigator.storage?.persist?.()
      .then(granted => console.log(granted ? '💾 Persistent storage granted' : '💾 Persistent storage not granted (best-effort cache only)'))
      .catch(() => {});
  }

  // Real feature request: previously every single Note/Exercise had to be
  // opened individually while online before it worked offline — "open once
  // online" in practice meant doing that separately for each one, and
  // nothing primed the cache proactively. This syncs EVERYTHING for the
  // student's own assigned batch(es) — every Note's full content, every
  // Exercise question, and the chapter list — in one background pass, right
  // after login/home-load, without blocking the student from using the app
  // meanwhile (not awaited by its callers). Runs once per assigned-batch
  // set (tracked via FULL_SYNC_FLAG_KEY) — not on every single app open —
  // but safely re-attempts if a previous try never completed (e.g. no
  // internet at the time) since the flag is only written on success.
  const FULL_SYNC_FLAG_KEY = 'full_offline_sync_v1';
  let _fullSyncInFlight = false;

  // Pure check, no side effects — used both by the background runner below
  // and by _syncOfflineContentWithOverlay (login-time, visible) to decide
  // whether there's actually anything to do before showing that overlay at all.
  // Batch set + access level: upgrading free→paid (or dropping back to free)
  // changes what the server sends, so it must re-sync.
  async function _fullSyncKey() {
    const assigned = await DB.getSetting('student_allowed_batches', []).catch(() => []);
    const batches = (Array.isArray(assigned) ? assigned : []).map(String).slice().sort().join('|');
    if (!batches) return '';
    const profile = await API.getStudentProfile().catch(() => null);
    // 'full' keeps the plain batch key so existing students don't re-sync needlessly.
    return profile?.access_level === 'free' ? `${batches}#free` : batches;
  }

  async function _needsFullOfflineSync() {
    if (!navigator.onLine) return false;
    const batchesKey = await _fullSyncKey();
    if (!batchesKey) return false; // no assigned batches yet (e.g. teacher/parent mode)
    const done = await DB.getSetting(FULL_SYNC_FLAG_KEY, null).catch(() => null);
    return done?.batchesKey !== batchesKey;
  }

  async function _runFullOfflineSyncIfNeeded() {
    if (_fullSyncInFlight) return;
    if (!await _needsFullOfflineSync().catch(() => false)) return;

    const batchesKey = await _fullSyncKey();

    _fullSyncInFlight = true;
    try {
      const [chapters, sync] = await Promise.all([
        API.fetchSlsChapters().catch(() => []),
        API.fetchStudentFullSync(),
      ]);
      if (chapters.length) await DB.saveChaptersCache(chapters).catch(() => {});

      // getCachedConcepts(chapterId) (the concept-LIST screen's cache read)
      // just returns every sls_concepts row under that chapterId regardless
      // of its `full` flag — so writing each concept here via
      // saveConceptCache (full:true) is enough to serve both the list and
      // the individual-note screens offline; no separate list-cache write needed.
      await Promise.all((sync.concepts || []).map(c => DB.saveConceptCache(c).catch(() => {})));

      const byChapter = new Map();
      (sync.exerciseQuestions || []).forEach(q => {
        if (!byChapter.has(q.chapterId)) byChapter.set(q.chapterId, []);
        byChapter.get(q.chapterId).push(q);
      });
      await Promise.all([...byChapter.entries()].map(([chapterId, qs]) =>
        DB.putExerciseQuestionsCache(chapterId, qs).catch(() => {})
      ));

      await DB.setSetting(FULL_SYNC_FLAG_KEY, { batchesKey, at: Date.now() }).catch(() => {});
      _fillOfflineImagesSoon(0);   // the pictures of what was just stored
      const dsub = $('dsync-sub');
      if (dsub) dsub.textContent = `${(sync.concepts || []).length} Notes आणि ${(sync.exerciseQuestions || []).length} Exercise प्रश्न तयार झाले ✅`;
      console.log(`✅ Full offline sync done — ${(sync.concepts || []).length} notes, ${(sync.exerciseQuestions || []).length} exercise questions`);
    } catch (err) {
      console.warn('Full offline sync failed (will retry next home load):', err);
    } finally {
      _fullSyncInFlight = false;
    }
  }

  // Login-time, VISIBLE variant — only shows the sync overlay when there's
  // actually something to sync (a returning student whose content was
  // already synced last time sees nothing at all, no flash). Awaited by its
  // caller (unlike the silent background version loadHome()/refreshHome()
  // use), so the student sees the update animation only for the genuine
  // one-time first sync, then lands straight in a fully offline-ready app.
  async function _syncOfflineContentWithOverlay() {
    if (!await _needsFullOfflineSync().catch(() => false)) return;
    const overlay = $('data-sync-overlay');
    const dsub = $('dsync-sub');
    if (dsub) dsub.textContent = 'Notes आणि Exercises Offline साठी तयार होत आहेत';
    overlay?.classList.remove('hidden');
    try {
      await _runFullOfflineSyncIfNeeded();
      // Brief pause so the "✅ done" sub-text (set above, inside the sync
      // function) is actually readable before the overlay disappears.
      await new Promise(r => setTimeout(r, 600));
    } finally {
      overlay?.classList.add('hidden');
    }
  }

  // Runs the WHOLE post-PIN-unlock sequence (profile refresh + offline
  // sync) under one continuous overlay — real gap found live: the overlay
  // above only covered the offline-sync step, but the profile-refresh
  // (API.fetchStudentMe()) right before it is the actual slow part on a
  // cold Render free/starter-tier backend (the wake-up ping in init() fires
  // early, but typing a PIN doesn't always give it enough time) — that gap
  // showed nothing at all between PIN unlock and home appearing. Shown
  // unconditionally the instant PIN unlock succeeds; on a warm server with
  // already-synced content this whole thing resolves in well under a
  // second, so it just reads as a quick flash, not a startling wait either way.
  async function _completeStudentLogin(profile) {
    const overlay = $('data-sync-overlay');
    const dsub = $('dsync-sub');
    if (dsub) dsub.textContent = 'माहिती update होत आहे…';
    overlay?.classList.remove('hidden');
    try {
      _updateProfileButton(profile.name || profile.student_code);
      let _serverConfirmedOk = false;
      // The server's answer (renewed / expired / blocked, new classes) used
      // to be awaited here, so Home waited a full round trip after the PIN —
      // half a minute or more while the free server wakes up. Now Home opens
      // from the phone's data and the answer is applied when it arrives;
      // only a plan that has already run out on the phone's clock still
      // waits for it (the server decides between renewal and the gate).
      const serverCheck = navigator.onLine && window.API?.fetchStudentMe ? API.fetchStudentMe() : null;
      const onServerError = async (err, { inline }) => {
        const msg = String(err?.message || '').toLowerCase();
        // Expired → markExpired() already fired teachingboard:expired, which
        // drives the renewal flow. Don't also force a re-login here.
        if (msg.includes('expired')) {
          window.SYNC?.stopStudentAutoSync?.();
          return 'stop';
        }
        const isAuthError = msg.includes('unauthorized') || msg.includes('blocked') || msg.includes('pending');
        if (isAuthError) {
          // खरोखर auth fail (401/403) — forced re-login mandatory. Hide
          // this overlay first so it doesn't sit on top of the onboarding
          // screen that's about to show.
          window.SYNC?.stopStudentAutoSync?.();
          await API.clearStudentProfile?.().catch(() => {});
          overlay?.classList.add('hidden');
          if (inline) {
            return new Promise(resolve => _showOnboarding(async () => {
              await _refreshProfileAfterLogin();
              resolve('stop');
            }, { force: true, onOtherRole: () => resolve('stop') }));
          }
          // A 401 also fires teachingboard:unauthorized, whose listener may
          // already have opened the login screen — never open it twice.
          if ($('onboarding-screen')?.classList.contains('hidden')) {
            _showOnboarding(async () => { await _refreshProfileAfterLogin(); loadHome(); }, { force: true });
          }
          return 'stop';
        }
        // Network error / server sleeping / timeout — cached profile वापरत राहा
        console.warn('fetchStudentMe failed (network/server), continuing with cached profile', err?.message);
        return 'go';
      };
      if (serverCheck && _isLocallyExpired(profile)) {
        try {
          const refreshed = await serverCheck;
          _updateProfileButton(refreshed?.name || refreshed?.student_code || profile.student_code);
          _serverConfirmedOk = true;
        } catch (err) {
          if (await onServerError(err, { inline: true }) === 'stop') return;
        }
      } else if (serverCheck) {
        const classesBefore = JSON.stringify(profile.assigned_batches || []);
        serverCheck.then(refreshed => {
          _updateProfileButton(refreshed?.name || refreshed?.student_code || profile.student_code);
          // New / removed classes or plan: redraw Home with them.
          const changed = JSON.stringify(refreshed?.assigned_batches || []) !== classesBefore
            || refreshed?.access_level !== profile.access_level || refreshed?.expiry_date !== profile.expiry_date;
          if (changed && _currentScreen === 'home' && !_isTeacherOrParentMode) refreshHome().catch(() => {});
        }).catch(err => onServerError(err, { inline: false }).catch(() => {}));
      }

      // Real gap fixed: markExpired() only ever fired from an actual server
      // response, so a student whose cached expiry_date has already passed
      // could keep using a fully offline-cached app indefinitely just by
      // staying offline. Only reached when we couldn't get a fresh,
      // authoritative answer from the server above (offline, or the call
      // itself failed for a network reason) — deliberately non-destructive
      // (doesn't touch token/profile, unlike the real markExpired()) since a
      // wrong device clock or a since-renewed-but-not-yet-synced student
      // would otherwise get wrongly logged out; the server check above
      // always wins the moment it's reachable again.
      if (!_serverConfirmedOk && _isLocallyExpired(profile)) {
        overlay?.classList.add('hidden'); // different screen next — don't stack
        _showOfflineExpiredGate();
        return;
      }

      if (await _needsFullOfflineSync().catch(() => false)) {
        if (dsub) dsub.textContent = 'Notes आणि Exercises Offline साठी तयार होत आहेत';
        await _runFullOfflineSyncIfNeeded();
        // Brief pause so the final counts (set inside the sync function) are
        // actually readable before the overlay disappears.
        await new Promise(r => setTimeout(r, 600));
      }
    } finally {
      overlay?.classList.add('hidden');
    }
  }

  function _installGlobalGuards() {
    if (_globalGuardsInstalled) return;
    _globalGuardsInstalled = true;

    // Show/hide toggle for PIN fields (login, registration, lock-screen) —
    // one delegated listener covers all of them, present or added later.
    document.addEventListener('click', e => {
      const btn = e.target.closest('.pin-toggle-btn');
      if (!btn) return;
      const input = document.getElementById(btn.dataset.target);
      if (!input) return;
      const showing = input.type === 'text';
      input.type = showing ? 'password' : 'text';
      btn.textContent = showing ? '👁' : '🙈';
      btn.setAttribute('aria-label', showing ? 'Show PIN' : 'Hide PIN');
    });

    window.addEventListener('error', e => {
      console.error('GLOBAL ERROR:', e.error || e.message || e);
      try { toast('System error occurred. Recovering...', 'error'); } catch {}
    });

    window.addEventListener('unhandledrejection', e => {
      console.error('PROMISE ERROR:', e.reason);
      try { toast('Background task failed. Retrying when possible...', 'error'); } catch {}
    });

    window.addEventListener('online', () => {
      DB.flushPendingWrites?.().catch(err => console.warn('online flush failed', err));
    });

    window.addEventListener('teachingboard:guest-signup', () => window.GUEST?.onSignupRequired?.());
    window.addEventListener('teachingboard:locked', () => {
      _offerSubscribe().catch(err => console.warn('subscribe offer failed', err));
    });

    // Free days over: every button on Home opens the subscribe sheet, except महा-Test, the
    // free-days strip itself, share / refer and the banners. (The server locks the content too.)
    document.addEventListener('click', e => {
      if (!_freeOverNow) return;
      const home = $('screen-home');
      if (!home || home.classList.contains('hidden') || !home.contains(e.target)) return;
      const t = e.target.closest('button, a, input, [role="button"], [role="listitem"], [data-quiz-id], .batch-card, .subject-card, .chapter-item');
      if (!t || !home.contains(t)) return;
      if (t.closest('.wk-strip-wrap, .wk-card, #fw-banner, #home-share-app-btn, #home-refer-card, #home-banners')) return;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      _offerSubscribe().catch(() => {});
    }, true);

    // Full sync refreshed the free-chapter list (core/sync.js): drop the
    // in-memory copy so lock checks use the new one — admin changes to free
    // chapters and a plan change mid-session apply without an app restart.
    window.addEventListener('teachingboard:access-refresh', () => {
      _freeChapterKeys = null;
      _freeChapterIds = null;
      _renderFreeWindowBanner().catch(() => {});
      window.NOTES_VIEWER?.updateLocksQuietly?.().catch(() => {});
    });

    window.addEventListener('teachingboard:expired', event => {
      // Subscription expired → offer renewal (pay) instead of a dead-end.
      _offerRenewal(event?.detail || {}).catch(err => console.warn('renewal offer failed', err));
    });

    let _reloginPending = false;
    window.addEventListener('teachingboard:unauthorized', () => {
      if (_reloginPending) return;
      _reloginPending = true;
      _showOnboarding(async () => {
        _reloginPending = false;
        await _refreshProfileAfterLogin();
        loadHome();
      }, { force: true });
    });
  }

  function _applyDeviceFlags() {
    document.body?.classList.toggle('touch-device', isTouchDevice);
    if (document.body) document.body.dataset.touchDevice = String(isTouchDevice);
  }

  function _initModules() {
    const modules = [
      { name: 'QUIZ',               mod: window.QUIZ },
      { name: 'TEST_PLAYER',        mod: window.TEST_PLAYER },
      { name: 'ANALYTICS',          mod: window.ANALYTICS },
      { name: 'TEACHER_DASHBOARD',  mod: window.TEACHER_DASHBOARD },
      { name: 'PARENT_DASHBOARD',   mod: window.PARENT_DASHBOARD },
    ];
    for (const { name, mod } of modules) {
      if (mod?.init) {
        try { mod.init(); }
        catch (err) { console.error(`❌ ${name}.init() failed`, err); }
      } else {
        console.warn(`⚠️ Module ${name} not found`);
      }
    }
  }

  function _startBackground() {
    // A student's first autoSyncStudent cycle (below) already downloads the
    // published quizzes, so warming the cache here as well fetched the full
    // list twice on every launch. Only warm it where that cycle doesn't run.
    // Teachers/parents have no student login: the call only failed with a 401,
    // and that 401 put "Please log in again" over their dashboard.
    const studentCycleRuns = !_isTeacherOrParentMode && !!window.SYNC?.autoSyncStudent;
    if (!studentCycleRuns && !_isTeacherOrParentMode) {
      _runWhenIdle(() => {
        _primeQuizCache().catch(err => console.warn('initial quiz cache warm failed', err));
      });
    }

    // Version check — runs 3 seconds after app ready so it doesn't block startup
    setTimeout(() => {
      _checkAppUpdate().catch(err => console.warn('version check failed', err));
    }, 3000);

    // Student auto-sync: replay attempts + refresh published quizzes (students only)
    if (!_isTeacherOrParentMode) {
      if (window.SYNC?.autoSyncStudent) {
        SYNC.autoSyncStudent().catch(err => console.warn('student autoSync error', err));
      } else if (window.SYNC?.fetchQuizzes && navigator.onLine) {
        SYNC.fetchQuizzes({ silent: true, status: 'published' }).catch(err => console.warn('student fetchQuizzes error', err));
      }
    }
  }

  // ════════════════════════
  // APP UPDATE
  // ════════════════════════

  let _pendingUpdate = null;

  function _isPlayStoreLink(url) {
    return /play\.google\.com/i.test(String(url || ''));
  }

  function _isNewerVersion(remote, local) {
    const parse = v => String(v || '0.0.0').split('.').map(n => parseInt(n, 10) || 0);
    const [rMaj, rMin, rPatch] = parse(remote);
    const [lMaj, lMin, lPatch] = parse(local);
    if (rMaj !== lMaj) return rMaj > lMaj;
    if (rMin !== lMin) return rMin > lMin;
    return rPatch > lPatch;
  }

  async function _checkAppUpdate() {
    if (!navigator.onLine) return;
    const localVersion = String(window.APP_VERSION || '').trim();
    if (!localVersion) return;

    const remote = await API.fetchLatestAppVersion().catch(() => null);
    if (!remote?.version) return;
    if (!_isNewerVersion(remote.version, localVersion)) return;

    _pendingUpdate = remote;
    _showUpdateBanner(localVersion, remote);
  }

  function _showUpdateBanner(currentVersion, remote) {
    const banner = $('update-banner');
    if (!banner) return;
    const textEl = $('update-banner-text');
    if (textEl) textEl.textContent = window.ENGINE_APP?.isEnglish?.() ? `🚀 Update v${remote.version} is here!` : `🚀 Update v${remote.version} आले आहे!`;
    banner.classList.remove('hidden');
    if (window.ENGINE_APP?.isEnglish?.() && $('update-banner-btn')) $('update-banner-btn').textContent = 'See →';

    $('update-banner-btn')?.addEventListener('click', () => {
      _openUpdateSheet(currentVersion, remote);
    }, { once: true });
  }

  function _openUpdateSheet(currentVersion, remote) {
    const backdrop = $('update-sheet-backdrop');
    const sheet    = $('update-sheet');
    if (!sheet) return;

    const curEl = $('update-cur-ver');
    const newEl = $('update-new-ver');
    if (curEl) curEl.textContent = `v${currentVersion}`;
    if (newEl) newEl.textContent = `v${remote.version}`;

    const notesEl = $('update-notes');
    if (notesEl) notesEl.textContent = remote.release_notes || 'Bug fixes and improvements.';

    const downloadBtn = $('btn-download-update');
    if (downloadBtn) {
      downloadBtn.textContent = _isPlayStoreLink(remote.apk_url)
        ? '⬇️ Update on Play Store'
        : '⬇️ Download & Install';
    }

    backdrop?.classList.remove('hidden');
    sheet.classList.remove('hidden');

    $('btn-download-update')?.addEventListener('click', () => _startDownload(remote), { once: true });
    $('update-sheet-close')?.addEventListener('click', _closeUpdateSheet, { once: true });
    backdrop?.addEventListener('click', _closeUpdateSheet, { once: true });
  }

  function _closeUpdateSheet() {
    $('update-sheet-backdrop')?.classList.add('hidden');
    $('update-sheet')?.classList.add('hidden');
  }

  // Shows once per expiry cycle (tracked via the 'expiry_popup_shown_for'
  // setting, compared against the exact expiry_date string) — renewing gets
  // a new expiry_date, which naturally lets the sheet show again next time.
  async function _maybeShowExpirySheet() {
    try {
      const profile = await API.getStudentProfile();
      if (!profile?.expiry_date) return;
      const expiry = new Date(profile.expiry_date);
      if (Number.isNaN(expiry.getTime())) return;

      const daysLeft = Math.ceil((expiry - new Date()) / 86400000);
      if (daysLeft < 0 || daysLeft > 5) return;

      const shownFor = await DB.getSetting('expiry_popup_shown_for', null);
      if (shownFor === profile.expiry_date) return;

      const sub = $('expiry-sheet-sub');
      if (sub) {
        sub.textContent = daysLeft > 0
          ? `तुमची subscription ${daysLeft} दिवसात संपेल. Access बंद होण्याआधी renew करा.`
          : `तुमची subscription आज संपते. Access बंद होण्याआधी renew करा.`;
      }

      $('expiry-sheet-backdrop')?.classList.remove('hidden');
      $('expiry-sheet')?.classList.remove('hidden');
      await DB.setSetting('expiry_popup_shown_for', profile.expiry_date);

      const closeSheet = () => {
        $('expiry-sheet-backdrop')?.classList.add('hidden');
        $('expiry-sheet')?.classList.add('hidden');
      };
      $('btn-expiry-renew')?.addEventListener('click', async () => {
        closeSheet();
        const pin = await DB.getSetting('student_pin', '');
        if (window.PAYMENT?.openPlanSelect && profile.student_code) {
          PAYMENT.openPlanSelect(
            { student_code: profile.student_code, pin, name: profile.name || '', contact: profile.mobile || '' },
            () => refreshHome()
          );
        }
      }, { once: true });
      $('expiry-sheet-close')?.addEventListener('click', closeSheet, { once: true });
      $('expiry-sheet-backdrop')?.addEventListener('click', closeSheet, { once: true });
    } catch (e) { console.warn('expiry sheet check failed', e); }
  }

  // Free-plan students (never subscribed, or access_level still 'free') only
  // ever saw a subscribe prompt once they hit a locked chapter — easy to
  // never notice. Shown every app open on purpose (user-requested), right
  // after the (mutually-exclusive, paid-and-expiring-only) expiry sheet.
  async function _maybeShowBuyNowSheet() {
    try {
      const profile = await API.getStudentProfile().catch(() => null);
      if (!profile || profile.access_level !== 'free') return;
      // J12 2026-12-15: not during the free days — the family thinks it must pay now; the Home banner shows the days left
      if (profile.free_until && !_freeOver(profile)) return;
      if ($('expiry-sheet')?.classList.contains('hidden') === false) return; // don't stack sheets
      // the first login (owner 2026-12-06): the Home tour first, not this sheet over it — it comes from the next app open
      const tourNotDone = (() => { try { return localStorage.getItem('tour_done_home') !== '1'; } catch { return false; } })();
      if (tourNotDone || document.querySelector('.tour-bubble, .tour-spot')) return;

      const batchName = API.activeBatch(profile);
      if (!batchName) return;

      const plans = await API.getBatchPlans().catch(() => []);
      const plan = (plans || []).find(b => b.name === batchName);
      const period = plan?.monthly_price > 0 ? 'monthly' : 'yearly';
      const price = plan?.monthly_price > 0 ? plan.monthly_price : plan?.yearly_price;
      if (!price) return; // no pricing configured for this batch yet — nothing to offer

      // Real bug found live: this popup showed the plain listed price even
      // for a YouTube-subscriber-discount-verified student — the discount
      // only ever applied silently at actual checkout (createOrder), so a
      // verified student saw no sign of their 50% off right here, where
      // they'd actually decide to tap Subscribe. Preview (best-effort —
      // never blocks the popup if it fails) and show the real price.
      const code = String(await DB.getSetting('student_code', '').catch(() => '') || '').trim();
      const pin  = String(await DB.getSetting('student_pin', '').catch(() => '') || '').trim();
      const EN = !!window.ENGINE_APP?.isEnglish?.();   // English medium: English (owner 2026-12-06)
      let btnLabel = EN ? `💳 Subscribe now — ₹${price}` : `💳 आत्ता Subscribe करा — ₹${price}`;
      if (code && pin) {
        try {
          const preview = await API.previewPaymentPrice({ student_code: code, pin, batch: batchName, period });
          if (preview?.discount_percent) {
            btnLabel = `💳 ${EN ? 'Subscribe now' : 'आत्ता Subscribe करा'} — ₹${preview.discounted_price} 🎓 ${preview.discount_percent}% OFF`;
          }
        } catch { /* keep the plain price */ }
      }

      $('buynow-sheet-batch').textContent = batchName;
      if ($('buynow-sheet-title')) $('buynow-sheet-title').textContent = EN ? '🔓 Get full access' : '🔓 पूर्ण Access घ्या';
      if ($('buynow-sheet-close')) $('buynow-sheet-close').textContent = EN ? 'Later' : 'नंतर करेन';
      $('btn-buynow').textContent = btnLabel;
      $('buynow-sheet-backdrop')?.classList.remove('hidden');
      $('buynow-sheet')?.classList.remove('hidden');

      const closeSheet = () => {
        $('buynow-sheet-backdrop')?.classList.add('hidden');
        $('buynow-sheet')?.classList.add('hidden');
      };
      $('btn-buynow')?.addEventListener('click', () => {
        closeSheet();
        if (window.PAYMENT?.openPlanSelect && code) {
          PAYMENT.openPlanSelect(
            { student_code: code, pin, name: profile.name || '', contact: profile.mobile || '' },
            () => refreshHome()
          );
        }
      }, { once: true });
      $('buynow-sheet-close')?.addEventListener('click', closeSheet, { once: true });
      $('buynow-sheet-backdrop')?.addEventListener('click', closeSheet, { once: true });
    } catch (e) { console.warn('buy-now sheet check failed', e); }
  }

  // Same date-boundary semantics as the backend's isExpiredDate() (utils/
  // accountStatus.js) — normalize to a plain YYYY-MM-DD (UTC) string and
  // compare lexically, so expiry_date stays valid through the END of that
  // day, matching the server exactly.
  function _isLocallyExpired(profile) {
    const raw = profile?.expiry_date;
    if (!raw) return false;
    const normalized = String(raw).slice(0, 10);
    const todayIso = new Date(window.API?.safeNow ? API.safeNow(profile) : Date.now()).toISOString().slice(0, 10);   // a phone date turned back does not reopen it
    return normalized < todayIso;
  }

  let _offlineExpiredGateBound = false;
  function _showOfflineExpiredGate() {
    const screen = $('offline-expired-gate');
    if (!screen) return;
    screen.classList.remove('hidden');
    if (_offlineExpiredGateBound) return;
    _offlineExpiredGateBound = true;
    $('offline-expired-retry')?.addEventListener('click', () => _retryOfflineExpiredCheck().catch(console.error));
    window.addEventListener('online', () => _retryOfflineExpiredCheck().catch(console.error));
  }

  async function _retryOfflineExpiredCheck() {
    if (!navigator.onLine) {
      toast('अजूनही Internet नाही', 'error');
      return;
    }
    try {
      const refreshed = await API.fetchStudentMe();
      // Server reachable and didn't reject us — genuinely not expired
      // (renewed, or the local check was a false positive from a wrong
      // device clock). Server is authoritative; unlock and proceed in.
      $('offline-expired-gate')?.classList.add('hidden');
      _updateProfileButton(refreshed?.name || refreshed?.student_code || '');
      await loadHome();
    } catch (err) {
      const msg = String(err?.message || '').toLowerCase();
      if (msg.includes('expired')) {
        // Server confirmed it — the real markExpired() already fired
        // (teachingboard:expired -> _offerRenewal()) and takes over from
        // here; drop our own local gate so the two don't stack.
        $('offline-expired-gate')?.classList.add('hidden');
        return;
      }
      // Still couldn't really reach the server (network hiccup, server
      // sleeping) — stay on the local gate, let them retry again.
      toast('Server शी संपर्क होत नाही, परत प्रयत्न करा', 'error');
    }
  }

  function _showInstallGuide() {
    const existing = $('install-guide');
    if (existing) existing.remove();

    const div = document.createElement('div');
    div.id = 'install-guide';
    div.className = 'install-guide';
    div.innerHTML = `
      <div class="install-guide-inner">
        <div class="install-guide-title">📲 Install Steps</div>
        <ol class="install-guide-steps">
          <li>Chrome madhe APK <strong>download</strong> hote aahe</li>
          <li>Screen varun <strong>swipe down</strong> kara</li>
          <li>Download notification var <strong>"Open" tap</strong> kara</li>
          <li><strong>"Install"</strong> button tap kara</li>
        </ol>
        <button class="install-guide-close" id="install-guide-close">Samjhle ✓</button>
      </div>`;
    document.body.appendChild(div);
    $('install-guide-close')?.addEventListener('click', () => div.remove());
  }

  function _startDownload(remote) {
    const url = String(remote?.apk_url || '').trim();
    if (!url) { toast('Download link उपलब्ध नाही.', 'error'); return; }

    _closeUpdateSheet();

    try {
      if (!window.open(url, '_system')) { window.open(url, '_blank'); }
    } catch { window.open(url, '_blank'); }

    const isAndroid = /android/i.test(navigator.userAgent);
    if (isAndroid && !_isPlayStoreLink(url)) { _showInstallGuide(); }
  }

  async function _primeQuizCache() {
    if (!navigator.onLine || !window.SYNC?.fetchQuizzes) return;
    try {
      await SYNC.fetchQuizzes({ silent: true, status: 'published' });
    } catch (err) {
      console.warn('initial quiz cache warm failed', err);
    }
  }

  function _runWhenIdle(task, timeout = 1200) {
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(() => task(), { timeout });
      return;
    }
    window.setTimeout(task, 0);
  }

  // ════════════════════════
  // ONBOARDING
  // ════════════════════════

  async function _runOnboardingIfNeeded({ beforePrompt } = {}) {
    // ?server=https://... QR scan से auto-save
    const urlParams = new URLSearchParams(window.location.search);
    const qrServer = urlParams.get('server');
    if (qrServer) {
      try {
        API.setApiUrl(qrServer);
        await DB.setSetting('api_url', qrServer).catch(() => {});
      } catch {}
      history.replaceState(null, '', window.location.pathname);
    }

    const savedUrl = await DB.getSetting('api_url', API.DEFAULT_API_URL).catch(() => API.DEFAULT_API_URL);
    if (window.API?.setApiUrl) {
      try { API.setApiUrl(savedUrl || API.DEFAULT_API_URL); } catch {}
    }

    const profile = window.API?.getStudentProfile
      ? await API.getStudentProfile().catch(() => null)
      : null;

    // ── Returning Teacher ──────────────────────────────────────────────────────
    const teacherProfile = window.API?.getTeacherProfile
      ? await API.getTeacherProfile().catch(() => null)
      : null;
    if (teacherProfile?.teacher_code) {
      beforePrompt?.();
      const unlocked = await _showPinLock(teacherProfile, 'teacher');
      if (!unlocked) return;
      _updateProfileButton(teacherProfile.name || teacherProfile.teacher_code);
      _showTeacherDashboard();
      return;
    }

    // ── Returning Parent ───────────────────────────────────────────────────────
    const parentProfile = window.API?.getParentProfile
      ? await API.getParentProfile().catch(() => null)
      : null;
    if (parentProfile?.parent_code) {
      beforePrompt?.();
      const unlocked = await _showPinLock(parentProfile, 'parent');
      if (!unlocked) return;
      _updateProfileButton(parentProfile.name || parentProfile.parent_code);
      _showParentDashboard();
      return;
    }

    // ── Returning guest (free part, no login): no PIN, straight in ─────────────
    // …except from a teacher ad (?treg=school|youtube): a teacher who tried the free
    // tests first must land on the teacher registration, not back in the free part.
    const tregLink = /^(school|youtube)$/i.test(_linkParam('treg'));
    if (profile?.guest && profile.student_code && !tregLink) {
      beforePrompt?.();
      await _completeStudentLogin(profile);
      return;
    }

    // ── Returning Student ──────────────────────────────────────────────────────
    if (profile?.student_code && !(profile.guest && tregLink)) {
      // ── Returning user: show PIN lock ──
      beforePrompt?.();
      // just logged in after paying (guest.js _loginAfterPay checked the PIN, then reloaded): no second PIN
      let pinOk = false;
      try { pinOk = sessionStorage.getItem('tb_pin_ok') === profile.student_code; sessionStorage.removeItem('tb_pin_ok'); } catch { /* ask */ }
      const unlocked = pinOk || await _showPinLock(profile, 'student');
      if (!unlocked) return;  // switched account — _showPinLock handles the rest

      // ── PIN correct: refresh profile + sync — see _completeStudentLogin's
      // own doc-comment for why the whole sequence runs under one overlay.
      await _completeStudentLogin(profile);
      return;
    }
    beforePrompt?.();
    // Installed from the website's "continue in the app" (Play referrer
    // guest=…): the same free-part visitor, with their tests.
    if (window.GUEST) {
      await _readInstallReferrer();
      const resumeGid = await DB.getSetting('install_referrer_guest', '').catch(() => '');
      if (resumeGid && await GUEST.resume(resumeGid)) {
        await DB.setSetting('install_referrer_guest', '').catch(() => {});
        await _refreshProfileAfterLogin();
        await _syncOfflineContentWithOverlay();
        return;
      }
    }
    // Free link (…/student-app/?free=1): welcome + class picker, no login.
    if (window.GUEST?.wantsEntry?.() && await GUEST.start()) {
      await _refreshProfileAfterLogin();
      await _syncOfflineContentWithOverlay();
      return;
    }
    // 🎒 / 🎯 (owner 2026-12-14): no screen here any more — the splash + name, then the login card; the section is
    // chosen with the course in Register. A Telegram referrer still sets the exam section.
    if (window.EXAM_SECTION) { await _readInstallReferrer(); await EXAM_SECTION.beforeOnboarding().catch(() => ''); }
    // A teacher/parent login shows its own dashboard, but app start-up
    // (nav buttons, Back, module set-up) must still go on: it used to wait
    // here for the whole session, so e.g. the parent's "‹ Back" did nothing
    // until the app was restarted.
    return new Promise(resolve => _showOnboarding(async () => {
      await _refreshProfileAfterLogin();
      await _syncOfflineContentWithOverlay();
      resolve();
    }, { onOtherRole: resolve }));
  }

  // ── PIN LOCK SCREEN ─────────────────────────────────────────
  // Returns true if unlocked, false if user chose "switch account"
  async function _showPinLock(profile, role = 'student') {
    return new Promise(async resolve => {
      const screen    = $('pin-lock-screen');
      const nameEl    = $('pin-lock-name');
      const avatarEl  = $('pin-lock-avatar');
      const input     = $('pin-lock-input');
      const errorEl   = $('pin-lock-error');
      const submitBtn = $('pin-lock-submit');
      const switchBtn = $('pin-lock-switch');

      if (!screen) { resolve(true); return; }
      // Android app (owner 2026-12-04): no PIN on every open — the account is already tied to this phone; the PIN is
      // asked at the first login, on a new phone and after "Switch account" (Profile). Student, teacher and parent alike.
      // The website keeps the PIN (a browser can be a shared computer).
      if (window.Capacitor?.isNativePlatform?.()) { resolve(true); return; }

      const displayName = profile.name || profile.teacher_code || profile.parent_code || profile.student_code || 'User';
      if (nameEl)   nameEl.textContent   = displayName;
      if (avatarEl) avatarEl.textContent = (displayName[0] || 'U').toUpperCase();
      if (input)    input.value          = '';
      if (errorEl)  errorEl.classList.add('hidden');

      screen.classList.remove('hidden');
      setTimeout(() => input?.focus(), 100);

      const pinKey = role === 'teacher' ? 'teacher_pin' : role === 'parent' ? 'parent_pin' : 'student_pin';
      const wrongCountKey = role === 'teacher' ? 'teacher_pin_wrong_count' : role === 'parent' ? 'parent_pin_wrong_count' : 'student_pin_wrong_count';
      const lockoutKey = role === 'teacher' ? 'teacher_pin_lockout_until' : role === 'parent' ? 'parent_pin_lockout_until' : 'student_pin_lockout_until';
      // website: only a hash of the PIN is kept (core/db.js) — DB.checkSavedPin checks a typed PIN either way
      const [hasPin, rawWrong, rawLockout] = await Promise.all([
        DB.hasSavedPin ? DB.hasSavedPin(pinKey).catch(() => false) : DB.getSetting(pinKey, '').then(v => !!String(v || '').trim()).catch(() => false),
        DB.getSetting(wrongCountKey, 0).catch(() => 0),
        DB.getSetting(lockoutKey, 0).catch(() => 0),
      ]);
      const _isRight = async typed => (DB.checkSavedPin ? DB.checkSavedPin(pinKey, typed).catch(() => false) : typed === String(await DB.getSetting(pinKey, '') || '').trim());
      let _wrongCount   = Number(rawWrong)   || 0;
      let _lockoutUntil = Number(rawLockout) || 0;

      const ac = new AbortController();

      function _unlock() {
        ac.abort();
        screen.classList.add('hidden');
        resolve(true);
      }

      async function _attempt() {
        const now = Date.now();
        // Check lockout
        if (_lockoutUntil > now) {
          const secsLeft = Math.ceil((_lockoutUntil - now) / 1000);
          const mins = Math.floor(secsLeft / 60), secs = secsLeft % 60;
          if (errorEl) {
            errorEl.textContent = `बरेच चुकीचे प्रयत्न. ${mins}m ${secs}s नंतर पुन्हा प्रयत्न करा.`;
            errorEl.classList.remove('hidden');
          }
          if (input) { input.value = ''; input.blur(); }
          return;
        }
        // Lockout expired — reset counter
        if (_lockoutUntil > 0 && _lockoutUntil <= now) {
          _wrongCount   = 0;
          _lockoutUntil = 0;
          await Promise.all([
            DB.setSetting(wrongCountKey, 0).catch(() => {}),
            DB.setSetting(lockoutKey, 0).catch(() => {}),
          ]);
        }

        const entered = String(input?.value || '').trim();
        if (!entered) { input?.focus(); return; }
        if (!hasPin) {
          // DB मध्ये PIN नाही — re-login आवश्यक
          if (errorEl) {
            errorEl.textContent = 'PIN सापडला नाही. "Switch Account" करून पुन्हा login करा.';
            errorEl.classList.remove('hidden');
          }
          return;
        }
        if (await _isRight(entered)) {
          // Correct — reset rate-limit state
          _wrongCount   = 0;
          _lockoutUntil = 0;
          await Promise.all([
            DB.setSetting(wrongCountKey, 0).catch(() => {}),
            DB.setSetting(lockoutKey, 0).catch(() => {}),
          ]);
          _unlock();
          return;
        }
        // Wrong PIN
        _wrongCount++;
        if (_wrongCount >= 5) {
          _lockoutUntil = Date.now() + 30 * 60 * 1000;
          await Promise.all([
            DB.setSetting(wrongCountKey, _wrongCount).catch(() => {}),
            DB.setSetting(lockoutKey, _lockoutUntil).catch(() => {}),
          ]);
          if (errorEl) {
            errorEl.textContent = '5 चुकीचे प्रयत्न — 30 मिनिटांसाठी locked.';
            errorEl.classList.remove('hidden');
          }
          if (input) { input.value = ''; input.blur(); }
          return;
        }
        await DB.setSetting(wrongCountKey, _wrongCount).catch(() => {});
        const remaining = 5 - _wrongCount;
        if (errorEl) {
          errorEl.textContent = `चुकीचा PIN (${remaining} प्रयत्न शिल्लक)`;
          errorEl.classList.remove('hidden');
        }
        if (input) {
          input.classList.add('shake');
          input.value = '';
          setTimeout(() => { input.classList.remove('shake'); input.focus(); }, 450);
        }
      }

      async function _switchAccount() {
        if (!(await _confirmSwitchWithPendingResults())) return; // stay on the PIN screen
        ac.abort();
        screen.classList.add('hidden');
        _isTeacherOrParentMode = false;
        _dashboardRole = null;
        await _clearAllSessionsForSwitch();
        resolve(false);
        _restartForNextStudent();
      }

      submitBtn?.addEventListener('click', () => _attempt().catch(console.error), { signal: ac.signal });
      input?.addEventListener('keydown', e => { if (e.key === 'Enter') _attempt().catch(console.error); }, { signal: ac.signal });
      switchBtn?.addEventListener('click', _switchAccount, { signal: ac.signal });
      // Back on this screen never gets past it — see handleBack (2nd press leaves the app).
    });
  }

  // Shared by both "Switch account" buttons (PIN lock screen and Profile), so
  // they can never drift apart again: the Profile one used to keep the previous
  // student's attempts, stats and caches for the next student to see.
  // Stops sync first so no cycle fires with half-cleared credentials. Results
  // still waiting to upload are kept — they are owner-tagged and upload when
  // their own student logs in again (core/sync.js), never under someone else.
  async function _clearStudentForSwitch() {
    window.SYNC?.stopStudentAutoSync?.();
    await DB.clearStudentLocalData?.({ keepQueue: true }).catch(() => {});
    await DB.setSetting?.('local_data_owner', '').catch(() => {});
    await API.clearStudentProfile?.().catch(() => {});
    API.clearStudentToken?.();
  }

  // Before either "Switch account": upload this student's waiting results if
  // online; if some still can't go (offline), say so and let them cancel.
  // Nothing is lost if they continue — the results upload the next time this
  // student logs in on this phone — but they should know why their marks
  // aren't on the teacher's dashboard yet.
  async function _confirmSwitchWithPendingResults() {
    const { pending } = await (window.SYNC?.flushOwnResults?.() ?? Promise.resolve({ pending: 0 })).catch(() => ({ pending: 0 }));
    if (!pending) return true;
    return UI.confirmAsync(`तुमचे ${pending} test result${pending > 1 ? 's' : ''} अजून upload झाले नाहीत (Internet नाही). ते याच phone वर तुम्ही पुन्हा login केल्यावर upload होतील. Account switch करायचं?`);
  }

  // Both "Switch account" buttons sign out every role, so a parent or teacher
  // who switches from Profile really reaches the login screen.
  async function _clearAllSessionsForSwitch() {
    await _clearStudentForSwitch();
    await API.clearTeacherProfile?.().catch(() => {});
    await API.clearParentProfile?.().catch(() => {});
    API.clearTeacherToken?.();
    API.clearParentToken?.();
    API.clearAdminToken?.();
  }

  // After a switch, start the app afresh instead of reusing this page: many
  // modules keep per-student state in memory (Study Plan's batch, the Notes
  // viewer's chapters and locks, the free-chapter list, the once-per-session
  // class hierarchy sync, the stopped background sync). A reload with the
  // session cleared lands on the normal first-login flow, so the next student
  // gets exactly what a fresh install would.
  function _restartForNextStudent() {
    window.location.reload();
  }

  // Refresh profile + allowed batches from server after any login
  async function _refreshProfileAfterLogin() {
    window.SYNC?.ensureStudentSync?.();
    _updateProfileButton('');
    if (navigator.onLine && window.API?.fetchStudentMe) {
      try {
        const p = await API.fetchStudentMe();
        _updateProfileButton(p?.name || p?.student_code || '');
      } catch {}
    } else {
      const p = await API.getStudentProfile().catch(() => null);
      if (p) _updateProfileButton(p.name || p.student_code || '');
    }
  }

  // Expired subscription → offer renewal via the plan-select/checkout flow.
  // code + PIN are still in DB (markExpired only clears the profile), so the
  // student can pay without re-typing anything.
  let _renewalOffering = false;
  async function _offerRenewal(payload = {}) {
    const code = String(await DB.getSetting('student_code', '').catch(() => '') || '').trim();
    const pin  = String(await DB.getSetting('student_pin', '').catch(() => '') || '').trim();

    // Fallback to the login screen if we can't auto-fill or payments aren't loaded
    if (!code || !pin || !window.PAYMENT?.openPlanSelect) {
      _showOnboarding(async () => { await _refreshProfileAfterLogin(); loadHome(); }, {
        force: true,
        message: payload.expiryDate
          ? `${payload.message || 'Subscription expired'} (${payload.expiryDate})`
          : (payload.message || 'Subscription expired'),
      });
      return;
    }

    if (_renewalOffering) return;
    _renewalOffering = true;
    window.SYNC?.stopStudentAutoSync?.();
    toast('⏳ Subscription संपलं — renew करा', 'info');

    PAYMENT.openPlanSelect({ student_code: code, pin, name: '', contact: '' }, async () => {
      _renewalOffering = false;
      try {
        await API.loginStudent({ student_code: code, pin, device_id: _getDeviceId() });
        API.clearExpiredState?.();
        // Dismiss any login / PIN-lock screen left underneath the plan sheet
        $('onboarding-screen')?.classList.add('hidden');
        $('pin-lock-screen')?.classList.add('hidden');
        await _refreshProfileAfterLogin();
        showScreen('home');
        loadHome();
      } catch {
        _showOnboarding(async () => { await _refreshProfileAfterLogin(); loadHome(); }, { force: true });
      }
    });
  }

  // ════════════════════════
  // FREE CHAPTER LOCKS
  // ════════════════════════
  // Students on the free plan (unpaid, or expired) can open only the free
  // chapters; every other chapter shows a lock and opens the subscribe sheet.
  // The server enforces the same rule (403 CHAPTER_LOCKED) — this is the UX layer.
  let _freeChapterKeys = null;
  let _freeChapterIds = null;
  const _normPart = x => String(x || '').trim().toLowerCase().replace(/\s+/g, '-');
  const _lockKey = (b, s, c) => [b, s, c].map(x => String(x || '').trim().toLowerCase()).join('|');

  async function _loadFreeChapterKeys() {
    if (_freeChapterKeys) return _freeChapterKeys;
    let list = null;
    if (navigator.onLine) {
      try {
        list = await API.fetchStudentFreeChapters();
        await DB.setSetting('free_chapters', list).catch(() => {});
      } catch { /* fall back to the cached list below */ }
    }
    if (!list) list = await DB.getSetting('free_chapters', []).catch(() => []);
    _freeChapterKeys = new Set((list || []).map(f => _lockKey(f.batch, f.subject, f.chapter)));
    // Same composite chapterId scheme the Notes/Exercise content uses.
    _freeChapterIds = new Set((list || []).map(f => `${_normPart(f.batch)}::${_normPart(f.subject)}::${_normPart(f.chapter)}`));
    return _freeChapterKeys;
  }

  // ── 5-day free window (owner 2026-11-15) ──
  // The server sends free_until for a self-registered, never-paid student. After it every
  // chapter / note / test is locked, offline too (the date is saved on the phone; a phone clock
  // turned back does not reopen it). महा-Test stays open. Paying clears it (access_level 'full').
  const _DAY = 864e5;
  let _freeOverNow = false;
  let _fwTimer = null;
  const _safeNow = profile => (API.safeNow ? API.safeNow(profile) : Math.max(Date.now(), Date.parse(profile?.server_seen || '') || 0));
  function _freeOver(profile) {
    if (!profile || profile.access_level !== 'free' || !profile.free_until) return false;
    if (window.GUEST?.isActive?.()) return false;
    const until = Date.parse(profile.free_until);
    return Number.isFinite(until) && _safeNow(profile) >= until;
  }
  async function isFreeWindowOver() {
    return _freeOver(await API.getStudentProfile().catch(() => null));
  }
  // Home strip: days left while free, or "free days are over" + Course button after.
  async function _renderFreeWindowBanner() {
    const profile = await API.getStudentProfile().catch(() => null);
    const home = $('screen-home');
    let el = $('fw-banner');
    _freeOverNow = _freeOver(profile);
    const until = Date.parse(profile?.free_until || '');
    const show = !!profile && profile.access_level === 'free' && Number.isFinite(until) && !window.GUEST?.isActive?.();
    if (!show || !home) { el?.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = 'fw-banner'; el.className = 'fw-banner'; const b = $('home-banners'); if (b) b.after(el); else home.prepend(el); }
    const left = until - _safeNow(profile);
    if (_freeOverNow) {
      el.classList.add('over');
      el.innerHTML = window.ENGINE_APP?.isEnglish?.()   // English medium: English
        ? `<div class="fw-text"><b>🔒 The free days are over</b><span>Take the course to open all the tests and papers. 🏆 The Maha-Test stays free.</span></div><button type="button" class="fw-btn" data-fw="buy">🔓 Take the course</button>`
        : `<div class="fw-text"><b>🔒 मोफत वापराचे दिवस संपले</b><span>सगळे Notes, Exercise आणि Tests उघडण्यासाठी Course घ्या. 🏆 महा-Test मात्र मोफत सुरू राहील.</span></div><button type="button" class="fw-btn" data-fw="buy">🔓 Course घ्या</button>`;
    } else {
      el.classList.remove('over');
      const days = Math.max(1, Math.ceil(left / _DAY));
      const d = new Date(until);
      el.innerHTML = window.ENGINE_APP?.isEnglish?.()
        ? `<div class="fw-text"><b>🎁 Free: ${days} more day${days === 1 ? '' : 's'}</b><span>After ${d.getDate()}/${d.getMonth() + 1} the tests and papers need the course.</span></div><button type="button" class="fw-btn" data-fw="buy">See the course</button>`
        : `<div class="fw-text"><b>🎁 मोफत वापर: अजून ${days} दिवस</b><span>${d.getDate()}/${d.getMonth() + 1} नंतर ${window.ENGINE_APP?.isEngineStudent?.() ? 'Tests आणि पेपरसाठी' : 'Notes आणि Tests साठी'} Course घ्यावा लागेल.</span></div><button type="button" class="fw-btn" data-fw="buy">Course पाहा</button>`;
      // the free part closes while the app is open: lock on time
      clearTimeout(_fwTimer);
      if (left < _DAY) _fwTimer = setTimeout(() => { _renderFreeWindowBanner().then(() => refreshHome()).catch(() => {}); }, left + 1000);
    }
    el.querySelector('[data-fw="buy"]').onclick = () => { _lastSubscribeAt = 0; _offerSubscribe().catch(() => {}); };
  }

  // Set of free chapterIds for a free-plan student, or null when the student
  // has full access (nothing is locked).
  async function getFreeChapterIds() {
    const profile = await API.getStudentProfile().catch(() => null);
    if (!_isFreePlan(profile)) return null;
    if (_freeOver(profile)) return new Set();   // free days over: nothing is free
    await _loadFreeChapterKeys();
    return _freeChapterIds;
  }

  async function isChapterLocked(batch, subject, chapter) {
    const profile = await API.getStudentProfile().catch(() => null);
    if (!_isFreePlan(profile)) return false;
    if (_freeOver(profile)) return true;
    if (window.ENGINE_APP?.owns?.(batch)) return false;   // an engine course: every lesson open in the free days
    const keys = await _loadFreeChapterKeys();
    return !keys.has(_lockKey(batch, subject, chapter));
  }

  // Free plan = the server says so, or the saved expiry date has passed (the
  // phone may not have reached the server since the subscription ended).
  function _isFreePlan(profile) {
    if (!profile) return false;
    return profile.access_level === 'free' || _isLocallyExpired(profile);
  }

  // The one check every way of starting a test goes through (testPlayer.js
  // startTest): Home lists, Mixed tests, Study Plan, deep links. `locked` is
  // the server's own verdict saved with the quiz; the rest covers a phone
  // that hasn't synced since the plan changed. Mirrors the server rule in
  // utils/contentAccess.js isQuizLocked (mixed papers are paid-only).
  async function isQuizLocked(quiz) {
    if (!quiz) return false;
    if (quiz.locked === true) return true;
    // 🎯 the exam-group महा-Test (phone): the first one free, later ones with the plan — not the free-days lock
    if (quiz.dt?.kind === 'maha' && quiz.dt.phone && window.EXAM_SECTION) return EXAM_SECTION.mahaLocked(quiz);
    const profile = await API.getStudentProfile().catch(() => null);
    if (!_isFreePlan(profile)) return false;
    if (_freeOver(profile)) return true;
    if (quiz.source === 'engine') return false;   // Digital Teacher tests: everything open in the free days
    if (quiz.paper_mode === 'mixed') return true;
    return isChapterLocked(quiz.batch, quiz.subject, quiz.chapter);
  }

  let _lastSubscribeAt = 0;
  async function _offerSubscribe() {
    if (Date.now() - _lastSubscribeAt < 2000) return;
    _lastSubscribeAt = Date.now();

    if (window.GUEST?.isActive?.()) { GUEST.showOffer('locked'); return; }

    const code = String(await DB.getSetting('student_code', '').catch(() => '') || '').trim();
    const pin  = String(await DB.getSetting('student_pin', '').catch(() => '') || '').trim();
    if (!code || !pin || !window.PAYMENT?.openPlanSelect) {
      toast('🔒 Subscribe to unlock this chapter. Please log in first.', 'info');
      return;
    }
    const profile = await API.getStudentProfile().catch(() => null);
    const EN = !!window.ENGINE_APP?.isEnglish?.();   // English medium: English
    if (!navigator.onLine) { toast(EN ? '🔒 Turn on the internet to take the course.' : _freeOver(profile) ? '🔒 मोफत वापराचे दिवस संपले. Course घेण्यासाठी Internet सुरू करा.' : '🔒 Subscribe करण्यासाठी Internet सुरू करा.', 'info'); return; }
    toast(_freeOver(profile) ? (EN ? '🔒 The free days are over — take the course to open everything' : '🔒 मोफत वापराचे दिवस संपले — Course घेऊन सगळं उघडा') : '🔒 Subscribe to unlock this chapter', 'info');

    PAYMENT.openPlanSelect(
      { student_code: code, pin, name: profile?.name || '', contact: profile?.mobile || '' },
      async () => {
        try {
          await API.loginStudent({ student_code: code, pin, device_id: _getDeviceId() });
        } catch { /* profile refresh below still tries */ }
        _freeChapterKeys = null;
        _freeChapterIds = null;
        await _refreshProfileAfterLogin();
        _freeOverNow = false;
        setTimeout(() => window.DAY_PACKET?.run?.(true).catch(() => {}), 2000);   // paid: the phone's test history goes to the server now
        _renderFreeWindowBanner().catch(() => {});
        window.NOTES_VIEWER?.refreshLocks?.();
        showScreen('home');
        loadHome();
      }
    );
  }

  function _initRegistration() {
    const loginCard = document.querySelector('#onboarding-screen .onboarding-card:first-of-type') ||
                      document.getElementById('onboarding-screen')?.querySelector('.onboarding-card');
    const regCard   = document.getElementById('reg-card');

    const chooseCard = document.getElementById('reg-choose-card');
    const tregCard = document.getElementById('treg-card');
    const tregDoneCard = document.getElementById('treg-done-card');

    const _openStudentRegistration = () => {
      chooseCard?.classList.add('hidden');
      if (loginCard) loginCard.classList.add('hidden');
      regCard?.classList.remove('hidden');
      document.getElementById('reg-name')?.focus();
      _populateRegBatches();
    };
    // "Register" is the 4th tab next to Student / Teacher / Parent: first ask who is registering.
    // (owner 2026-12-23) no "I'm a Student / I'm a Teacher" question: Register opens the student form (its 🎒 / 🎯
    // picker inside); a teacher taps "👩‍🏫 शिक्षक आहात?" on that form (shown only for 🎒 school)
    const _openRegisterChooser = () => { window.EXAM_SECTION?.applyOnboarding?.(); _openStudentRegistration(); };
    $('reg-as-teacher')?.addEventListener('click', () => {
      regCard?.classList.add('hidden');
      tregCard?.classList.remove('hidden');
      document.getElementById('treg-name')?.focus();
    });
    $('ob-goto-register')?.addEventListener('click', _openRegisterChooser);
    $('ob-tab-register')?.addEventListener('click', _openRegisterChooser);
    $('reg-choose-student')?.addEventListener('click', _openStudentRegistration);
    $('reg-choose-teacher')?.addEventListener('click', () => {
      chooseCard?.classList.add('hidden');
      tregCard?.classList.remove('hidden');
      document.getElementById('treg-name')?.focus();
    });
    $('reg-choose-back')?.addEventListener('click', () => {
      chooseCard?.classList.add('hidden');
      if (loginCard) loginCard.classList.remove('hidden');
    });
    $('treg-back')?.addEventListener('click', () => {
      tregCard?.classList.add('hidden');
      regCard?.classList.remove('hidden');
    });
    $('treg-done-login')?.addEventListener('click', () => {
      tregDoneCard?.classList.add('hidden');
      if (loginCard) loginCard.classList.remove('hidden');
      document.querySelector('.ob-role-tab[data-role="teacher"]')?.click();
      const codeIn = document.getElementById('ob-student-code');
      if (codeIn) codeIn.value = document.getElementById('treg-done-code')?.textContent || '';
      document.getElementById('ob-pin')?.focus();
    });
    $('treg-copy')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(document.getElementById('treg-done-code')?.textContent || '')
        .then(() => toast('Copied', 'success'))
        .catch(() => toast('Could not copy', 'error'));
    });
    // School teacher <-> YouTube partner: different fields and different terms
    const _setTregType = type => {
      _tregType = 'school';   // owner 2026-11-19: the YouTube-partner sign-up is closed (was: type === 'youtube' ? …)
      const yt = _tregType === 'youtube';
      document.querySelectorAll('[data-treg-type]').forEach(b => {
        const on = b.dataset.tregType === _tregType;
        b.classList.toggle('active', on);
        b.setAttribute('aria-checked', String(on));
      });
      document.getElementById('treg-school-fields')?.classList.toggle('hidden', yt);
      document.getElementById('treg-yt-fields')?.classList.toggle('hidden', !yt);
      document.getElementById('treg-agree-school')?.classList.toggle('hidden', yt);
      document.getElementById('treg-agree-yt')?.classList.toggle('hidden', !yt);
      const note = document.getElementById('treg-type-note');
      if (note) note.textContent = yt
        ? 'तुमच्या viewers ना app ची link द्या; तुमच्या link ने आलेल्या प्रत्येक paid विद्यार्थ्यामागे discount.'
        : 'तुमच्या विद्यार्थ्यांसाठी class link, Paper Builder, आणि विद्यार्थ्यांची accounts तुम्हीच खास सुटीत बनवण्याची सोय.';
    };
    // how our team should reach them to verify: WhatsApp (default) or a call
    let _tregContact = 'whatsapp';
    document.querySelectorAll('[data-treg-contact]').forEach(b => b.addEventListener('click', () => {
      _tregContact = b.dataset.tregContact === 'call' ? 'call' : 'whatsapp';
      document.querySelectorAll('[data-treg-contact]').forEach(x => { const on = x === b; x.classList.toggle('active', on); x.setAttribute('aria-checked', String(on)); });
    }));
    document.querySelectorAll('[data-treg-type]').forEach(b => b.addEventListener('click', () => _setTregType(b.dataset.tregType)));
    _setTregType('school');

    $('treg-submit')?.addEventListener('click', async () => {
      const errEl = document.getElementById('treg-error-msg');
      const submitBtn = document.getElementById('treg-submit');
      const showErr = msg => { if (errEl) { errEl.textContent = msg; errEl.classList.remove('hidden'); } };
      errEl?.classList.add('hidden');

      const name = (document.getElementById('treg-name')?.value || '').trim();
      const mobile = (document.getElementById('treg-mobile')?.value || '').trim();
      const institute = (document.getElementById('treg-institute')?.value || '').trim();
      const channelName = (document.getElementById('treg-channel-name')?.value || '').trim();
      const channelUrl = (document.getElementById('treg-channel-url')?.value || '').trim();
      const pin = (document.getElementById('treg-pin')?.value || '').trim();
      const agree = !!document.getElementById('treg-agree')?.checked;
      const isYt = _tregType === 'youtube';

      if (!name) return showErr('तुमचं पूर्ण नाव लिहा');
      if (!_isValidMobile(mobile)) return showErr('योग्य 10 अंकी mobile नंबर द्या (6-9 ने सुरू होणारा)');
      if (!isYt && !institute) return showErr('शाळा / Class चं नाव लिहा');
      if (isYt && !channelName) return showErr('YouTube channel चं नाव लिहा');
      if (isYt && !/^https?:\/\/(www\.|m\.)?(youtube\.com|youtu\.be)\//i.test(channelUrl)) return showErr('YouTube channel ची link द्या, उदा. https://www.youtube.com/@yourchannel');
      if (!/^\d{4}$/.test(pin)) return showErr('PIN 4 अंकी हवा');
      if (_isWeakPin(pin)) return showErr('हा PIN खूप सोपा आहे (उदा. 0000, 1234) — दुसरा ठेवा');
      if (!agree) return showErr('पुढे जाण्यासाठी नियम मान्य असल्याची खूण करा');

      submitBtn.disabled = true;
      try {
        const server = (document.getElementById('ob-server')?.value || '').trim() || API.DEFAULT_API_URL;
        if (server && window.API?.setApiUrl) API.setApiUrl(server);
        // came from a Facebook / Instagram ad (?treg=…&ad=ID): the ad gets the credit
        const signup_ad = _linkParam('ad').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40);
        const res = await API.registerTeacher(isYt
          ? { name, mobile, partner_type: 'youtube', channel_name: channelName, channel_url: channelUrl, pin, agree: true, signup_ad, contact_pref: _tregContact }
          : { name, mobile, partner_type: 'school', institute_name: institute, pin, agree: true, signup_ad, contact_pref: _tregContact });
        const codeEl = document.getElementById('treg-done-code');
        if (codeEl) codeEl.textContent = res?.teacher_code || '';
        const doneSub = document.getElementById('treg-done-sub');
        if (doneSub) doneSub.textContent = `आमची team लवकरच ${mobile} वर ${_tregContact === 'call' ? 'call' : 'WhatsApp'} करून माहिती तपासेल. Account चालू झालं की login करता येईल.`;
        tregCard?.classList.add('hidden');
        tregDoneCard?.classList.remove('hidden');
        ['treg-name', 'treg-mobile', 'treg-institute', 'treg-channel-name', 'treg-channel-url', 'treg-pin'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
        const ag = document.getElementById('treg-agree'); if (ag) ag.checked = false;
      } catch (err) {
        showErr(err?.message || 'Registration failed. Please try again');
      } finally {
        submitBtn.disabled = false;
      }
    });

    const codeCard = document.getElementById('reg-code-card');
    // ?treg=school|youtube (a teacher ad's link): the teacher registration form, type already chosen
    const tregLink = _linkParam('treg').toLowerCase();
    if (tregLink === 'school' || tregLink === 'youtube') {
      _linkParamsApplied = true;
      loginCard?.classList.add('hidden');
      chooseCard?.classList.add('hidden');
      tregCard?.classList.remove('hidden');
      _setTregType(tregLink);
    }
    _applyRegistrationLinkParams(loginCard, regCard);
    window.TEACHER_CONNECT?.onLoginScreen();   // teacher's join link: code ready in Register
    // 🎯 Telegram (Play referrer / link utm_source=telegram&course=KEY): the registration with that exam course chosen
    window.EXAM_SECTION?.referrerCourse?.().then(k => {
      if (!k || _linkParamsApplied) return;
      _linkParamsApplied = true;
      loginCard?.classList.add('hidden');
      chooseCard?.classList.add('hidden');
      regCard?.classList.remove('hidden');
      _populateRegBatches();
    }).catch(() => {});
    // 🎯 an exam course chosen in 🎁 Free tests' स्पर्धा परीक्षा tab: straight to Register with it chosen
    if (!_linkParamsApplied && window.EXAM_SECTION?.takeOpenReg?.()) {
      _linkParamsApplied = true;
      loginCard?.classList.add('hidden');
      chooseCard?.classList.add('hidden');
      regCard?.classList.remove('hidden');
      _populateRegBatches();
    }
    // Fresh install from a Play Store share link: open Register with the code already filled in
    _readInstallReferrer().then(code => {
      if (!code || _linkParamsApplied) return;
      const field = document.getElementById('reg-teacher');
      if (field && !field.value) field.value = code;
      if (loginCard && !loginCard.classList.contains('hidden')) {
        _linkParamsApplied = true;
        loginCard.classList.add('hidden');
        regCard?.classList.remove('hidden');
        _populateRegBatches();
      }
    });

    $('reg-back')?.addEventListener('click', () => {
      regCard?.classList.add('hidden');
      if (loginCard) loginCard.classList.remove('hidden');
      ['reg-name','reg-mobile','reg-school','reg-teacher','reg-pin'].forEach(id => { const el = $(id); if (el) el.value = ''; });
      const consentEl = document.getElementById('reg-consent');
      if (consentEl) consentEl.checked = false;
      const err = document.getElementById('reg-error-msg');
      if (err) { err.textContent = ''; err.classList.add('hidden'); }
    });

    $('reg-submit')?.addEventListener('click', async () => {
      const name        = (document.getElementById('reg-name')?.value   || '').trim();
      const mobile      = (document.getElementById('reg-mobile')?.value || '').trim();
      const school_name = (document.getElementById('reg-school')?.value || '').trim();
      const pin         = (document.getElementById('reg-pin')?.value    || '').trim();
      const batch       = (document.getElementById('reg-batch')?.value  || '').trim();
      const teacher_code = (document.getElementById('reg-teacher')?.value || '').trim().toUpperCase();
      const consent     = !!document.getElementById('reg-consent')?.checked;
      const errEl       = document.getElementById('reg-error-msg');
      const submitBtn   = document.getElementById('reg-submit');

      const _showErr = msg => {
        if (errEl) { errEl.textContent = msg; errEl.classList.remove('hidden'); }
      };
      if (errEl) errEl.classList.add('hidden');
      // the form's language: the medium chosen in the picker (मराठी / सेमी → Marathi, English → English)
      const R = (mr, en) => (window.EXAM_SECTION?.regT ? EXAM_SECTION.regT(mr, en) : en);

      if (!name)        return _showErr(R('तुमचं पूर्ण नाव लिहा', 'Enter your full name'));
      if (!school_name && (window.EXAM_SECTION?.needsSchool?.(batch) ?? true)) return _showErr(R('तुमच्या शाळेचं नाव लिहा', 'Enter your school name'));
      if (!mobile)       return _showErr(R('तुमचा mobile नंबर लिहा', 'Enter your mobile number'));
      if (!_isValidMobile(mobile)) return _showErr(R('योग्य 10 अंकी mobile नंबर लिहा (6-9 ने सुरू होणारा)', 'Enter a valid 10-digit mobile number (starting with 6-9)'));
      if (!batch) { document.getElementById('xs-reg-pick')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return _showErr(document.getElementById('xs-reg-pick') && window.EXAM_SECTION ? R('वर 🎒 शालेय / 🎯 स्पर्धा परीक्षा मधून तुमचा course निवडा', 'Choose your course above: 🎒 School / 🎯 Competitive exams') : 'Select your batch / class'); }
      if (!/^\d{4}$/.test(pin)) return _showErr(R('PIN 4 अंकी हवा', 'PIN must be 4 digits'));
      if (_isWeakPin(pin)) return _showErr(R('हा PIN खूप सोपा आहे (उदा. 0000, 1234) — दुसरा PIN ठेवा', 'That PIN is too easy to guess (e.g. 0000, 1234). Choose a different PIN'));
      if (!consent) return _showErr(R('पुढे जाण्यासाठी संमतीवर ✓ करा', 'Please tick the consent box to continue'));

      submitBtn.disabled = true;
      try {
        const server = (document.getElementById('ob-server')?.value || '').trim() || API.DEFAULT_API_URL;
        if (server && window.API?.setApiUrl) API.setApiUrl(server);

        const tgReg = (await window.EXAM_SECTION?.tgRegFields?.().catch(() => ({}))) || {};   // 📨 the signed Telegram link
        const res = await API.selfRegister({ name, mobile, school_name, pin, batch, ...(teacher_code ? { teacher_code } : {}), ...(_friendRefCode ? { ref_code: _friendRefCode } : {}), ...tgReg, ...(window.EXAM_SECTION?.regAd?.() ? { ad_id: EXAM_SECTION.regAd() } : {}) });
        const code = res?.student_code || '';
        window.EXAM_SECTION?.clearRegAd?.();   // the ad counted once

        const codeEl = document.getElementById('reg-success-code');
        if (codeEl) codeEl.textContent = code;
        const pinEl = document.getElementById('reg-success-pin');
        if (pinEl) pinEl.textContent = pin;
        const detailEl = document.getElementById('reg-success-detail');
        if (window.EXAM_SECTION?.applyRegDone) {
          // the course's language and its free days (exam courses 2, engine school courses 3, other classes 5 — server contentAccess.freeUntil)
          EXAM_SECTION.applyRegDone(batch, res?.teacher_linked ? (res.teacher_name || '') : undefined);
        } else if (detailEl) {
          detailEl.textContent = 'Keep both safe. You need them to log in. Everything is free for the first 3 days from now!' +
            (res?.teacher_linked ? ` You are linked to ${res.teacher_name || 'your teacher'}.` : '');
        }

        const _goLogin = (autoLogin = false) => {
          codeCard?.classList.add('hidden');
          if (loginCard) loginCard.classList.remove('hidden');
          const codeIn = document.getElementById('ob-student-code');
          if (codeIn) codeIn.value = code;
          const pinIn = document.getElementById('ob-pin');
          if (autoLogin === true && pinIn) {
            pinIn.value = pin;
            document.getElementById('ob-continue')?.click();
            return;
          }
          pinIn?.focus();
          toast(R('आता login साठी PIN टाका', 'Now enter your PIN to log in'), 'info');
        };

        document.getElementById('reg-start-free')?.addEventListener('click', () => _goLogin(true), { once: true });

        document.getElementById('reg-copy-code')?.addEventListener('click', () => {
          navigator.clipboard?.writeText(`Code: ${code}\nPIN: ${pin}`)
            .then(() => toast(R('Copy झालं', 'Copied'), 'success'))
            .catch(() => toast(R('Copy करता आलं नाही', 'Could not copy'), 'error'));
        }, { once: true });

        document.getElementById('reg-choose-plan')?.addEventListener('click', () => {
          if (window.PAYMENT?.openPlanSelect) {
            PAYMENT.openPlanSelect({ student_code: code, pin, name, contact: mobile, batch }, () => _goLogin(true));
          } else {
            toast('Payment is not available right now', 'error');
          }
        }, { once: true });

        regCard?.classList.add('hidden');
        codeCard?.classList.remove('hidden');
      } catch (err) {
        const m = String(err?.message || '');
        _showErr(m && !(window.EXAM_SECTION?.regLang?.() === 'en' && /[\u0900-\u097F]/.test(m)) ? m : R('नोंदणी झाली नाही. पुन्हा प्रयत्न करा', 'Registration failed. Please try again'));
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  // Board → Medium → Batch: the two filters narrow the batch list, so a
  // student picks their board and medium first and only sees matching batches.
  let _regBatches = [];
  function _renderRegBatchOptions() {
    const sel = document.getElementById('reg-batch');
    if (!sel) return;
    const board  = document.getElementById('reg-board')?.value  || '';
    const medium = document.getElementById('reg-medium')?.value || '';
    const previous = sel.value;
    const list = (window.EXAM_SECTION?.filter?.(_regBatches) || _regBatches).filter(b =>
      (!board  || b.board  === board) &&
      (!medium || b.medium === medium)
    );
    sel.innerHTML = list.length
      ? '<option value="">Select batch...</option>' +
        list.map(b => `<option value="${_escAttr(b.name)}">${_escAttr(b.name)}</option>`).join('')
      : '<option value="">No batch available for this board/medium</option>';
    if (list.some(b => b.name === previous)) sel.value = previous;
  }

  // A share link like /student-app/index.html?teacher=CODE&batch=NAME opens
  // Registration with those two fields already filled (web/PWA). Android
  // installs can't carry link data through the install, so there the
  // student types the Teacher code themselves.
  function _linkParam(name) {
    try { return (new URLSearchParams(location.search).get(name) || '').trim(); } catch { return ''; }
  }

  // Google Play install referrer: a share link sends people to Play with referrer=ref%3DCODE / teacher%3DCODE.
  // The native plugin (InstallReferrerPlugin.java) hands that back on the first launch, so the teacher /
  // friend code is filled in without typing. Read once and remembered ('' = looked, nothing there).
  async function _readInstallReferrer() {
    try {
      if (!window.Capacitor?.isNativePlatform?.()) return '';
      const saved = await DB.getSetting('install_referrer_code', null);
      if (saved !== null && saved !== undefined) return String(saved);
      const plugin = window.Capacitor.Plugins?.InstallReferrer
        || (window.Capacitor.registerPlugin ? window.Capacitor.registerPlugin('InstallReferrer') : null);
      if (!plugin?.getReferrer) return '';
      const res = await plugin.getReferrer();
      const params = new URLSearchParams(String(res?.referrer || ''));
      await window.EXAM_SECTION?.rememberReferrer?.(res?.referrer)?.catch?.(() => {});   // 🎯 utm_source=telegram&course=KEY
      const code = (params.get('teacher') || params.get('ref') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 20);
      await DB.setSetting('install_referrer_code', code);
      const guest = (params.get('guest') || '').toUpperCase();
      if (/^[0-9A-F]{10}$/.test(guest)) await DB.setSetting('install_referrer_guest', guest);
      return code;
    } catch {
      return '';   // never block the app; it is asked again on the next launch
    }
  }

  let _linkParamsApplied = false;
  let _tregType = 'school';
  let _friendRefCode = '';
  function _applyRegistrationLinkParams(loginCard, regCard) {
    if (_linkParamsApplied) return;
    const teacher = _linkParam('teacher').toUpperCase();
    const batch = _linkParam('batch');
    const ref = _linkParam('ref').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 20);
    if (!teacher && !batch && !ref) return;
    _linkParamsApplied = true;
    _friendRefCode = ref;
    const t = document.getElementById('reg-teacher');
    if (t && teacher) t.value = teacher;
    loginCard?.classList.add('hidden');
    regCard?.classList.remove('hidden');
    _populateRegBatches();
  }

  // the board / medium lists from this section's courses (🎒 / 🎯, EXAM_SECTION); no section chosen = all, as before
  function _fillRegFilters() {
    const list = window.EXAM_SECTION?.filter?.(_regBatches) || _regBatches;
    const fill = (id, allLabel, values) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = `<option value="">${allLabel}</option>` +
        values.map(v => `<option value="${_escAttr(v)}">${_escAttr(v)}</option>`).join('');
    };
    fill('reg-board',  'All boards',  [...new Set(list.map(b => b.board).filter(Boolean))].sort());
    fill('reg-medium', 'All mediums', [...new Set(list.map(b => b.medium).filter(Boolean))].sort());
  }
  // ⇄ विभाग बदला on the login screen: the lists again for the other section
  function _refreshRegBatches() {
    if (!_regBatches.length) return; _fillRegFilters(); _renderRegBatchOptions();
    const wanted = _linkParam('batch');
    window.EXAM_SECTION?.applyChosenToRegistration?.(_regBatches, wanted && _regBatches.some(b => b.name === wanted) ? wanted : '')?.catch?.(() => {});
  }

  async function _populateRegBatches() {
    const sel = document.getElementById('reg-batch');
    if (!sel || sel.dataset.loaded === '1') return;
    try {
      _regBatches = await API.getBatchPlans();
      const fill = (id, allLabel, values) => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = `<option value="">${allLabel}</option>` +
          values.map(v => `<option value="${_escAttr(v)}">${_escAttr(v)}</option>`).join('');
      };
      void fill;
      _fillRegFilters();
      document.getElementById('reg-board')?.addEventListener('change', _renderRegBatchOptions);
      document.getElementById('reg-medium')?.addEventListener('change', _renderRegBatchOptions);
      _renderRegBatchOptions();
      const wanted = _linkParam('batch');
      if (wanted && _regBatches.some(b => b.name === wanted)) sel.value = wanted;
      await window.EXAM_SECTION?.applyReferrerToRegistration?.(_regBatches)?.catch?.(() => {});   // 🎯 Telegram: its course
      await window.EXAM_SECTION?.applyChosenToRegistration?.(_regBatches, wanted && _regBatches.some(b => b.name === wanted) ? wanted : '')?.catch?.(() => {});   // a course chosen before (🎁 Free tests' 🎯 tab)
      window.EXAM_SECTION?.mountRegPicker?.(_regBatches);   // 🎒 शालेय / 🎯 स्पर्धा परीक्षा → medium → class / exam → course (owner 2026-12-14)
      sel.dataset.loaded = '1';
    } catch {
      sel.innerHTML = '<option value="">Could not load batches. Check your internet</option>';
    }
  }

  function _escAttr(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // Reject trivially-guessable 4-digit PINs (all-same, sequential, repeating pairs)
  function _isWeakPin(pin) {
    if (!/^\d{4}$/.test(pin)) return true;
    if (/^(\d)\1{3}$/.test(pin)) return true;            // 0000, 1111…
    const [a, b, c, d] = pin.split('').map(Number);
    if (b === a + 1 && c === b + 1 && d === c + 1) return true;  // 1234, 2345…
    if (b === a - 1 && c === b - 1 && d === c - 1) return true;  // 4321, 9876…
    if (a === c && b === d) return true;                  // 1212, 5656…
    return false;
  }

  // Basic Indian mobile sanity: 10 digits, starts 6-9, not all-same / sequential
  function _isValidMobile(mobile) {
    if (!/^\d{10}$/.test(mobile)) return false;
    if (/^(\d)\1{9}$/.test(mobile)) return false;
    if (parseInt(mobile[0], 10) < 6) return false;
    return true;
  }

  function _revealAppShell() {
    if (_appShellRevealed) return;
    _appShellRevealed = true;
    $('screen-home')?.classList.remove('hidden');
    UI.hideSplash();
    window.SPLASH?.done();
  }

  function _showOnboarding(onDone, opts = {}) {
    const screen = document.getElementById('onboarding-screen');
    if (!screen) { onDone?.(); return; }

    screen.classList.remove('hidden');
    _initRegistration();
    window.EXAM_SECTION?.applyOnboarding?.();   // 🎒 / 🎯: the section's login + registration

    const codeInput      = document.getElementById('ob-student-code');
    const pinInput       = document.getElementById('ob-pin');
    const serverInput    = document.getElementById('ob-server');
    const serverField    = document.getElementById('ob-server-field');
    const serverHint     = document.getElementById('ob-server-hint');
    const changeBtn      = document.getElementById('ob-change-server');
    const continueBtn    = document.getElementById('ob-continue');
    const skipBtn        = document.getElementById('ob-skip');
    const errorEl        = document.getElementById('ob-error-msg');
    const subEl          = document.getElementById('ob-role-sub');
    const codeLabelEl    = document.getElementById('ob-code-label');
    const roleTabs       = document.querySelectorAll('.ob-role-tab[data-role]');

    // Role state — tracks which role is selected in the onboarding form
    let _selectedRole = 'student';

    const ROLE_META = {
      student: { sub: 'Enter your student code and PIN', label: 'Student Code', placeholder: 'e.g. STU001' },
      teacher: { sub: 'Teacher login: enter your teacher code and PIN', label: 'Teacher Code', placeholder: 'e.g. TCH123' },
      parent:  { sub: 'Parent login: enter your parent code and PIN', label: 'Parent Code', placeholder: 'e.g. PAR123' },
    };

    function _applyRole(role) {
      _selectedRole = role;
      const meta = ROLE_META[role] || ROLE_META.student;
      if (subEl) subEl.textContent = opts.force ? 'Please log in again' : meta.sub;
      if (codeLabelEl) codeLabelEl.firstChild.textContent = meta.label + ' ';
      if (codeInput) codeInput.placeholder = meta.placeholder;
      roleTabs.forEach(tab => tab.classList.toggle('active', tab.dataset.role === role));
    }

    roleTabs.forEach(tab => {
      tab.addEventListener('click', () => _applyRole(tab.dataset.role));
    });

    // Free part without login (guest.js). onclick, not addEventListener: this
    // screen can be opened again, and only the latest onDone must run.
    const freeBtn = document.getElementById('ob-free-btn');
    if (freeBtn && window.GUEST) {
      freeBtn.onclick = async () => {
        screen.classList.add('hidden');
        if (await GUEST.start()) {
          ac.abort();
          onDone?.();
        } else {
          screen.classList.remove('hidden');
          // 🎯 an exam course chosen in Free tests' स्पर्धा परीक्षा tab: Register opens with it chosen
          if (window.EXAM_SECTION?.takeOpenReg?.()) { EXAM_SECTION.applyOnboarding(); document.getElementById('ob-tab-register')?.click(); }
        }
      };
    }

    _applyRole('student');

    // Pre-fill server URL with the auto-detected default
    const defaultUrl = window.API?.DEFAULT_API_URL || '';
    const isProduction = defaultUrl.includes('onrender.com') || defaultUrl.includes('render.com');

    if (serverInput && !serverInput.value) {
      serverInput.value = defaultUrl;
    }

    if (errorEl) {
      errorEl.textContent = opts.message || '';
      errorEl.classList.toggle('hidden', !opts.message);
    }

    // Production mode: hide URL field — server is auto-configured
    // Show a "change" link for advanced users who want to override
    if (isProduction && serverField) {
      serverInput.style.display = 'none';
      if (serverHint) serverHint.textContent = `Server: ${defaultUrl.replace('https://', '')}`;
      if (changeBtn) {
        changeBtn.style.display = 'inline-block';
        changeBtn.addEventListener('click', () => {
          serverInput.style.display = '';
          changeBtn.style.display = 'none';
          serverInput.focus();
        }, { once: true });
      }
      // "Offline" skip button hidden — production always has server
      if (skipBtn) skipBtn.style.display = 'none';
    }

    const ac = new AbortController();
    const { signal } = ac;

    async function _save() {
      const code   = (codeInput?.value || '').trim().toUpperCase();
      const pin    = (pinInput?.value || '').trim();
      const server = (serverInput?.value || '').trim() || defaultUrl;

      if (!code) {
        codeInput?.classList.add('ob-error');
        codeInput?.focus();
        codeInput?.setAttribute('aria-invalid', 'true');
        return;
      }
      if (!pin || !/^\d{4}$/.test(pin)) {
        pinInput?.classList.add('ob-error');
        pinInput?.focus();
        pinInput?.setAttribute('aria-invalid', 'true');
        return;
      }
      codeInput?.classList.remove('ob-error');
      pinInput?.classList.remove('ob-error');

      if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.add('hidden');
      }

      continueBtn.disabled = true;
      // login taking long (slow internet, the server waking up): a small animation so the child waits
      // instead of closing the app (owner 2026-11-21: no technical message, an animation)
      const waitTimer = setTimeout(() => {
        if (document.getElementById('ob-wait')) return;
        const w = document.createElement('div');
        w.id = 'ob-wait'; w.className = 'ob-wait'; w.setAttribute('role', 'status'); w.setAttribute('aria-label', 'उघडत आहे, थोडं थांबा');
        w.innerHTML = '<div class="ob-wait-books" aria-hidden="true"><span>📘</span><span>📗</span><span>📙</span></div><div class="ob-wait-bar" aria-hidden="true"><i></i></div>';
        continueBtn.after(w);
      }, 2500);
      try {
        if (server) {
          await DB.setSetting('api_url', server).catch(() => {});
          if (window.API?.setApiUrl) {
            try { API.setApiUrl(server); } catch {}
          }
        }

        if (_selectedRole === 'teacher') {
          const payload = await API.loginTeacher(code, pin);
          _updateProfileButton(payload?.user?.name || payload?.user?.teacher_code || code);
          ac.abort();
          screen.classList.add('hidden');
          _showTeacherDashboard();
          opts.onOtherRole?.();
          return;
        }

        if (_selectedRole === 'parent') {
          const payload = await API.loginParent(code, pin);
          _updateProfileButton(payload?.user?.name || payload?.user?.parent_code || code);
          ac.abort();
          screen.classList.add('hidden');
          _showParentDashboard();
          opts.onOtherRole?.();
          return;
        }

        // Student login (default)
        const deviceId = _getDeviceId();
        const payload = await API.loginStudent({ student_code: code, pin, device_id: deviceId });
        _updateProfileButton(payload?.user?.name || payload?.user?.student_code || code);
        ac.abort();
        screen.classList.add('hidden');
        onDone?.();
      } catch (err) {
        let msg = err?.message || 'Login failed';
        if (_selectedRole === 'teacher' && ['ACCOUNT_PENDING', 'ACCOUNT_BLOCKED', 'TEACHER_VALIDITY_ENDED'].includes(err?.code)) {
          msg = err.message;
        } else if (err?.code === 'DEVICE_MISMATCH') {
          msg = 'This account is registered on another device. Ask the admin to reset it.';
        } else if (err?.code === 'ACCOUNT_PENDING') {
          // No admin approval anymore — pending means "not subscribed yet".
          // Offer the plan-select / payment flow directly.
          msg = 'Your subscription is not active. Choose a plan to continue.';
          if (window.PAYMENT?.openPlanSelect && code) {
            setTimeout(() => PAYMENT.openPlanSelect(
              { student_code: code, pin, name: '', contact: '' },
              () => _save()
            ), 400);
          }
        } else if (err?.code === 'ACCOUNT_BLOCKED') {
          msg = 'Your account is blocked. Please contact the admin.';
        } else if (/invalid credentials/i.test(msg) || /unauthorized/i.test(msg)) {
          if (_selectedRole === 'parent') {
            msg = 'Wrong Parent Code or PIN. Use the code and PIN given by the admin.';
          } else if (_selectedRole === 'teacher') {
            msg = 'Wrong Teacher Code or PIN. Please check and try again.';
          } else {
            msg = 'Wrong Student Code or PIN. Please try again.';
          }
        }
        if (errorEl) {
          errorEl.textContent = msg;
          errorEl.classList.remove('hidden');
        }
      } finally {
        clearTimeout(waitTimer);
        document.getElementById('ob-wait')?.remove();
        continueBtn.disabled = false;
      }
    }

    continueBtn?.addEventListener('click', () => _save(), { signal });
    skipBtn?.addEventListener('click', async () => {
      if (!navigator.onLine) {
        const savedCode = String(await DB.getSetting('student_code', '').catch(() => '') || '').trim();
        const savedPin  = String(await DB.getSetting('student_pin', '').catch(() => '') || '').trim();
        // Require both code AND pin to be saved (means they've successfully logged in before)
        if (!savedCode || !savedPin) {
          if (errorEl) {
            errorEl.textContent = 'You must log in online at least once first';
            errorEl.classList.remove('hidden');
          }
          return;
        }
        screen.classList.add('hidden');
        onDone?.();
        return;
      }
      if (errorEl) {
        errorEl.textContent = 'Cached access is available only in offline mode';
        errorEl.classList.remove('hidden');
      }
    }, { signal });
    codeInput?.addEventListener('keydown', e => {
      if (e.key === 'Enter') pinInput?.focus();
    }, { signal });
    pinInput?.addEventListener('keydown', e => {
      if (e.key === 'Enter') isProduction ? _save() : serverInput?.focus();
    }, { signal });
    serverInput?.addEventListener('keydown', e => {
      if (e.key === 'Enter') _save();
    }, { signal });

    Promise.all([
      DB.getSetting('student_code', '').catch(() => ''),
      DB.getSetting('api_url', defaultUrl).catch(() => defaultUrl),
    ]).then(([studentCode, savedServer]) => {
      // Only pre-fill code for student role (teacher/parent enter their own code)
      if (codeInput && _selectedRole === 'student') codeInput.value = String(studentCode || '').trim().toUpperCase();
      if (serverInput) serverInput.value = String(savedServer || defaultUrl).trim() || defaultUrl;
      if (pinInput) pinInput.value = '';
    }).catch(() => {});

    if (skipBtn) skipBtn.style.display = navigator.onLine ? 'none' : 'inline-block';
    codeInput?.focus();
  }

  // #btn-home/#btn-profile (topbar) duplicate bottom-nav's Home/Me tabs —
  // hidden by default (index.html) in normal student mode. Bottom-nav is
  // hidden in exactly 3 places (Teacher dashboard, Parent dashboard, and
  // quiz/test-player screens in _updateBottomNav) — whenever it's hidden,
  // the topbar buttons become the only nav, so reveal them then. Centralized
  // here so all 3 sites stay in sync.
  function _setBottomNavVisible(visible) {
    const bnav = $('bottom-nav');
    if (bnav) bnav.style.display = visible ? '' : 'none';
    $('btn-home')?.classList.toggle('hidden', visible);
    $('btn-profile')?.classList.toggle('hidden', visible);
  }

  function _showTeacherDashboard() {
    _isTeacherOrParentMode = true;
    _dashboardRole = 'teacher';
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    const screen = $('screen-teacher-dashboard');
    if (screen) screen.classList.remove('hidden');
    _currentScreen = 'teacher-dashboard';   // Back works from here (handleBack)
    _screenHistory = [];
    $('btn-back')?.classList.add('hidden');
    _setBottomNavVisible(false);
    window.TEACHER_DASHBOARD?.init?.();
    // ?tdtab=fee etc. — a teacher-tour link opens that tab (read once, then removed from the address)
    const linkTab = new URLSearchParams(window.location.search).get('tdtab');
    if (linkTab) window.history.replaceState({}, '', window.location.pathname);
    const openLinkTab = () => { if (linkTab) _openTeacherTab(linkTab); };
    if (window.TEACHER_DASHBOARD?.loadDashboard) {
      TEACHER_DASHBOARD.loadDashboard().catch(err => console.warn('teacher dashboard load failed', err)).finally(openLinkTab);
    } else openLinkTab();
    _setupPushNotifications('teacher');
  }

  function _showParentDashboard() {
    _isTeacherOrParentMode = true;
    _dashboardRole = 'parent';
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    const screen = $('screen-parent-dashboard');
    if (screen) screen.classList.remove('hidden');
    _currentScreen = 'parent-dashboard';   // Back works from here (handleBack)
    _screenHistory = [];
    $('btn-back')?.classList.add('hidden');
    _setBottomNavVisible(false);
    if (window.PARENT_DASHBOARD?.loadDashboard) {
      PARENT_DASHBOARD.loadDashboard().catch(err => console.warn('parent dashboard load failed', err));
    }
    _setupPushNotifications('parent');
  }

  let _pushSetupDone = false;
  let _isTeacherOrParentMode = false;
  let _dashboardRole = null; // 'teacher' | 'parent' | null

  function _goHomeRoleAware() {
    if (_dashboardRole === 'teacher') { _showTeacherDashboard(); return; }
    if (_dashboardRole === 'parent')  { _showParentDashboard();  return; }
    loadHome();
  }

  async function _setupPushNotifications(role) {
    if (_pushSetupDone) return;
    if (!window.Capacitor?.isNativePlatform()) return;
    const Push = window.Capacitor?.Plugins?.PushNotifications;
    if (!Push) return;
    _pushSetupDone = true;

    try {
      const perm = await Push.requestPermissions();
      if (perm.receive !== 'granted') {
        // notifications off: a banner on Home (the daily test and results then come on WhatsApp)
        if (role === 'student') _showNotifOffBanner(role, Push);
        return;
      }
      document.getElementById('notif-off-banner')?.remove();
      await Push.register();

      Push.addListener('registration', async ({ value: deviceToken }) => {
        if (!deviceToken) return;
        try {
          if (role === 'teacher') await API.updateTeacherDeviceToken(deviceToken);
          else if (role === 'parent') await API.updateParentDeviceToken(deviceToken);
          else if (role === 'student' && window.GUEST?.isActive?.()) await API.saveGuestDeviceToken(deviceToken);
          else if (role === 'student') await API.updateStudentDeviceToken(deviceToken);
        } catch (e) { console.warn('FCM token register failed', e); }
      });

      Push.addListener('notificationActionPerformed', action => {
        const data        = action.notification?.data || {};
        const studentCode = data.student_code || '';
        if (role === 'teacher') {
          _showTeacherDashboard();
          if (studentCode) {
            setTimeout(() => window.TEACHER_DASHBOARD?.openStudent?.(studentCode), 600);
          }
        } else if (role === 'parent') {
          _showParentDashboard();
          if (data.type === 'fee_reminder' && data.upi_link) {
            setTimeout(() => window.open(data.upi_link, '_system'), 400);
          }
        } else if (role === 'student') {
          // New Notes/Exercise/Test, inactivity reminder, daily motivation —
          // all safely land on Home; none of them need a specific deep link.
          _goHomeRoleAware();
          // the WhatsApp bot's push: its buttons ("💬 WhatsApp वर सूट / रिपोर्ट …") in a sheet over Home
          if (data.kind === 'wa_bot') setTimeout(() => window.GUEST?.botPushSheet?.({ ...data, body: action.notification?.body || '' }), 900);
          // the Personal Digital Teacher push (and the older Study Plan pushes): open the teacher's window
          if (['teacher_chat', 'study_plan_today', 'study_plan_pending'].includes(data.type)) setTimeout(() => window.DIGITAL_TEACHER?.open?.(), 1200);
          // the 7 pm study notification names one test: a tap opens it (the quiz may still be syncing: a few tries)
          if (data.type === 'study_nudge' && data.quiz_id) {
            let tries = 0;
            const open = async () => {
              const q = await DB.getQuiz(data.quiz_id).catch(() => null);
              if (q) { window.TEST_PLAYER?.startTest(q.quiz_id, q.default_mode || 'practice'); return; }
              if (++tries < 8) setTimeout(open, 1500);
            };
            setTimeout(open, 1200);
          }
        }
      });
      // a bot push that arrives while the app is open (Android shows no notification then)
      Push.addListener('pushNotificationReceived', n => {
        if (role === 'student' && n?.data?.kind === 'wa_bot') window.GUEST?.botPushSheet?.({ ...n.data, body: n.body || '' });
      });
    } catch (e) {
      console.warn('Push notification setup failed', e);
    }
  }

  // Home banner while notifications are off: one tap asks again; if Android no longer asks, the steps to turn them on
  function _showNotifOffBanner(role, Push) {
    try { if (Number(localStorage.getItem('notif_banner_later') || 0) > Date.now()) return; } catch { /* show it */ }
    const home = $('screen-home');
    if (!home || document.getElementById('notif-off-banner')) return;
    const b = document.createElement('div');
    b.id = 'notif-off-banner';
    b.setAttribute('role', 'status');
    b.style.cssText = 'margin:8px 12px;padding:12px 14px;border-radius:14px;background:#fff7ed;border:1px solid #fed7aa;color:#7c2d12;font-size:.92rem;line-height:1.45';
    // a free visitor misses the daily free test; a student with an account misses the day's study and tests
    const en = !!window.ENGINE_APP?.isEnglish?.();
    const misses = window.GUEST?.isActive?.() ? 'रोजची free test, result आणि महा-Test ची वेळ' : 'रोजचा अभ्यास, आजची test आणि महा-Test ची वेळ';
    b.innerHTML = `<b>🔔 ${en ? 'Notifications are off' : 'Notifications बंद आहेत'}</b><br>${en ? 'You will not hear about the day’s study, today’s test and the Maha-Test time.' : misses + ' कळणार नाही.'}
      <div id="notif-steps" hidden style="margin-top:6px">${en ? 'On the phone: <b>Settings → Apps → NKs EduOrbit → Notifications</b> → turn on.' : 'Phone च्या <b>Settings → Apps → NKs EduOrbit → Notifications</b> → चालू करा.'}</div>
      <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">
        <button type="button" id="notif-on" style="border:0;border-radius:10px;padding:8px 14px;font-weight:800;background:#ea580c;color:#fff">🔔 ${en ? 'Turn on' : 'चालू करा'}</button>
        <button type="button" id="notif-later" style="border:0;border-radius:10px;padding:8px 10px;font-weight:700;background:transparent;color:#9a3412">${en ? 'Later' : 'नंतर'}</button>
      </div>`;
    home.insertBefore(b, home.firstElementChild);
    b.querySelector('#notif-on').onclick = async () => {
      const p = await Push.requestPermissions().catch(() => null);
      if (p?.receive === 'granted') { b.remove(); _pushSetupDone = false; _setupPushNotifications(role); return; }
      b.querySelector('#notif-steps').hidden = false;   // Android will not ask again: turn on by hand
    };
    b.querySelector('#notif-later').onclick = () => {
      try { localStorage.setItem('notif_banner_later', String(Date.now() + 3 * 864e5)); } catch { /* */ }
      b.remove();
    };
  }

  function _updateProfileButton(name) {
    const label = document.getElementById('nav-student-name');
    const safeName = String(name || '');
    if (label) label.textContent = safeName.length > 10 ? safeName.slice(0, 10) + '…' : safeName;
  }

  async function _openProfileSettings() {
    document.getElementById('profile-settings-overlay')?.remove();

    const role = _dashboardRole;   // 'teacher' | 'parent' | null (student)
    let name, infoHtml;
    if (role === 'parent') {
      // The parent signs in with the child's code, so show the children, not a blank student.
      const parent   = await API.getParentProfile?.().catch(() => null);
      let cached     = window.PARENT_DASHBOARD?.children?.() || [];
      if (!cached.length) cached = await DB.getGenericCache('parent_dashboard_cache', 'children').catch(() => null);
      const children = Array.isArray(cached) && cached.length
        ? cached.map(c => ({ name: c.name || '', code: c.student_code || '' }))
        : (parent?.children || []).map(c => ({ name: '', code: typeof c === 'string' ? c : (c?.student_code || '') }));
      name = (children.length === 1 && children[0].name) || parent?.name || 'Parent';
      const list = children.map(c => c.name ? `${_escHtml(c.name)} (${_escHtml(c.code)})` : _escHtml(c.code)).join(', ');
      infoHtml = `<p style="margin:0 0 2px;font-size:0.8rem;color:var(--text2);text-align:center">👨‍👩‍👧 Parent</p>
        <p style="margin:0 0 20px;font-size:0.8rem;color:var(--text2);text-align:center">${children.length > 1 ? 'मुले' : 'मूल'}: <b>${list || '—'}</b></p>`;
    } else if (role === 'teacher') {
      const t = await API.getTeacherProfile?.().catch(() => null);
      name = t?.name || t?.teacher_code || 'Teacher';
      infoHtml = `<p style="margin:0 0 2px;font-size:0.8rem;color:var(--text2);text-align:center">Teacher Code: <b>${_escHtml(t?.teacher_code || '')}</b></p>
        <p style="margin:0 0 20px;font-size:0.8rem;color:var(--text2);text-align:center">${_escHtml(t?.institute_name || '')}</p>`;
    } else if (window.GUEST?.isActive?.()) {
      const g = await API.getGuestState().catch(() => ({}));
      name = g.name || 'मित्रा';
      infoHtml = `<p style="margin:0 0 2px;font-size:0.8rem;color:var(--text2);text-align:center">🎁 Free अभ्यास · <b>${_escHtml(g.batch || '')}</b></p>
        <p style="margin:0 0 20px;font-size:0.8rem;color:var(--text2);text-align:center">सगळे tests उघडण्यासाठी account बनवा</p>`;
    } else {
      const profile = await API.getStudentProfile().catch(() => null);
      name = profile?.name || profile?.student_code || 'Student';
      const batches = (profile?.assigned_batches || []).join(', ') || 'None';
      infoHtml = `<p style="margin:0 0 2px;font-size:0.8rem;color:var(--text2);text-align:center">Code: <b>${_escHtml(profile?.student_code || '')}</b></p>
        <p style="margin:0 0 20px;font-size:0.8rem;color:var(--text2);text-align:center">Classes: <b>${_escHtml(batches)}</b></p>`;
    }

    // Profile info modal with Switch Account option
    const overlay = document.createElement('div');
    overlay.id = 'profile-settings-overlay';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9997;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;padding:24px';
    overlay.innerHTML = `
      <div style="background:var(--surface,#fff);border-radius:20px;padding:28px 24px;max-width:320px;width:100%;box-shadow:0 8px 32px rgba(0,0,0,0.2);animation:splashFadeIn 0.25s ease">
        <div style="width:56px;height:56px;border-radius:50%;background:var(--accent,#e74c3c);color:#fff;font-size:1.5rem;font-weight:700;display:flex;align-items:center;justify-content:center;margin:0 auto 12px">
          ${_escHtml((name[0] || 'S').toUpperCase())}
        </div>
        <h2 style="margin:0 0 4px;font-size:1.1rem;color:var(--text1);text-align:center">${_escHtml(name)}</h2>
        ${infoHtml}
        ${window.GUEST?.isActive?.() ? `<button id="ps-unlock-btn" style="width:100%;padding:12px;border:none;border-radius:10px;background:linear-gradient(135deg,#ff7a18,#ff3d77,#7b2ff7);color:#fff;font-weight:700;cursor:pointer;margin-bottom:8px">🔓 सगळे tests उघडा</button>` : ''}
        ${role || window.GUEST?.isActive?.() || !window.EXAM_SECTION ? '' : `<button id="ps-section-btn" style="width:100%;padding:12px;border:2px solid var(--border,#ddd);border-radius:10px;background:transparent;color:var(--text1,#333);font-weight:600;cursor:pointer;margin-bottom:8px">⇄ ${EXAM_SECTION.t('विभाग बदला', 'Change section')} (${EXAM_SECTION.current() === 'exam' ? '🎯' : '🎒'})</button>`}
        ${!role && !window.GUEST?.isActive?.() && window.EXAM_SECTION?.isExamStudent?.() ? `<button id="ps-friends-btn" style="width:100%;padding:12px;border:2px solid var(--border,#ddd);border-radius:10px;background:transparent;color:var(--text1,#333);font-weight:600;cursor:pointer;margin-bottom:8px">📤 ${EXAM_SECTION.t('मित्रांना पाठवा', 'Send to friends')}</button>` : ''}
        ${role || window.GUEST?.isActive?.() || window.EXAM_SECTION?.isExamStudent?.() ? '' : `<button id="ps-teachers-btn" style="width:100%;padding:12px;border:2px solid var(--border,#ddd);border-radius:10px;background:transparent;color:var(--text1,#333);font-weight:600;cursor:pointer;margin-bottom:8px">👩‍🏫 माझे Teachers</button>`}
        <button id="ps-board-btn" style="width:100%;padding:12px;border:2px solid var(--border,#ddd);border-radius:10px;background:transparent;color:var(--text1,#333);font-weight:600;cursor:pointer;margin-bottom:8px">🖥️ Board Mode ${_activeUiMode() === 'board' ? 'बंद करा' : 'चालू करा'}</button>
        ${role || window.GUEST?.isActive?.() || !window.HELP_BOT?.openMove ? '' : `<button id="ps-move-btn" style="width:100%;padding:12px;border:2px solid var(--border,#ddd);border-radius:10px;background:transparent;color:var(--text1,#333);font-weight:600;cursor:pointer;margin-bottom:8px">📱 नवीन phone वर shift करा</button>`}
        ${role || !window.TOUR ? '' : `<button id="ps-tour-btn" style="width:100%;padding:12px;border:2px solid var(--border,#ddd);border-radius:10px;background:transparent;color:var(--text1,#333);font-weight:600;cursor:pointer;margin-bottom:8px">🎓 Tour पुन्हा पाहा</button>`}
        <button id="ps-switch-btn" style="width:100%;padding:12px;border:2px solid var(--border,#ddd);border-radius:10px;background:transparent;color:var(--text1,#333);font-weight:600;cursor:pointer;margin-bottom:8px">↔ Switch Account</button>
        <button id="ps-close-btn" style="width:100%;padding:12px;border:none;border-radius:10px;background:var(--accent,#e74c3c);color:#fff;font-weight:600;cursor:pointer">Close</button>
      </div>
    `;
    document.body.appendChild(overlay);

    function _close() { overlay.remove(); }
    overlay.querySelector('#ps-close-btn')?.addEventListener('click', _close);
    overlay.querySelector('#ps-teachers-btn')?.addEventListener('click', () => {
      _close();
      const box = document.createElement('div');
      box.className = 're-modal'; box.id = 'teachers-modal';
      box.innerHTML = '<div class="re-sheet"><div class="re-sheet-head"><h3>👩‍🏫 माझे Teachers</h3><button type="button" class="re-x" aria-label="Close">✕</button></div><div id="teachers-host"><p class="re-hint">लोड होत आहे…</p></div></div>';
      document.body.appendChild(box);
      box.addEventListener('click', e => { if (e.target === box || e.target.closest('.re-x')) box.remove(); });
      window.TEACHER_CONNECT?.renderHomeCard?.($('teachers-host'));
    });
    overlay.addEventListener('click', e => { if (e.target === overlay) _close(); });

    if (window.GUEST?.isActive?.()) {
      const sw = overlay.querySelector('#ps-switch-btn');
      if (sw) sw.textContent = '🔑 माझं account आहे — Login करा';
    }
    overlay.querySelector('#ps-unlock-btn')?.addEventListener('click', () => {
      _close();
      window.GUEST?.showOffer('locked');
    });
    overlay.querySelector('#ps-tour-btn')?.addEventListener('click', () => {
      _close();
      window.TOUR.reset();
      loadHome();
      setTimeout(() => window.TOUR.start('home', { force: true }), 900);
    });
    overlay.querySelector('#ps-analytics-btn')?.addEventListener('click', () => {
      _close();
      window.ANALYTICS?.open();
    });
    overlay.querySelector('#ps-move-btn')?.addEventListener('click', () => {
      _close();
      window.HELP_BOT?.openMove?.();
    });
    overlay.querySelector('#ps-board-btn')?.addEventListener('click', async () => {
      _close();
      await _toggleBoardMode();
    });

    overlay.querySelector('#ps-friends-btn')?.addEventListener('click', async () => {
      _close();
      await window.EXAM_SECTION?.shareFriends?.().catch(err => console.warn('share', err));
    });
    overlay.querySelector('#ps-section-btn')?.addEventListener('click', async () => {
      _close();
      await window.EXAM_SECTION?.changeFromProfile?.({
        confirm: msg => UI.confirmAsync(msg),
        switchAccount: async () => { if (!(await _confirmSwitchWithPendingResults())) return; await _clearAllSessionsForSwitch(); _restartForNextStudent(); },
      });
    });
    overlay.querySelector('#ps-switch-btn')?.addEventListener('click', async () => {
      _close();
      if (!(await _confirmSwitchWithPendingResults())) return;
      await _clearAllSessionsForSwitch();
      _restartForNextStudent();
    });
  }

  function _escHtml(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  function _handleInitError(err) {
    console.error('❌ App init error', err);
    _revealAppShell();
    showScreen('home');
    // Show native alert as last resort when toast container may not exist
    const msg = 'App failed to start. Please refresh the page.';
    if ($('toast-container')) {
      toast(msg, 'error');
    } else {
      // Minimal inline error banner
      const banner = document.createElement('div');
      banner.style.cssText = 'position:fixed;top:0;left:0;right:0;padding:16px;background:#c0392b;color:#fff;font:14px/1.4 sans-serif;z-index:9999;text-align:center';
      banner.textContent = msg;
      document.body?.appendChild(banner);
    }
  }

  // ════════════════════════
  // HOME BANNERS
  // ════════════════════════
  // Admin-managed promo carousel above the search bar (bannerController.js —
  // scoped per-batch or 'all'). Auto ping-pong scroll: advances forward,
  // reverses at the last slide, loops back — student can also swipe/drag
  // either direction (pauses autoplay briefly). Tapping navigates per the
  // banner's linkType. Replaces the old static "Select Class & Subject"
  // hero text — now the first thing on Home, so it's never left empty:
  // a student with zero admin banners sees a rotating set of quotes
  // instead (_buildDefaultBanners), tap-inert and never counted in the
  // openCount engagement metric (see _openBanner's isDefault guard) —
  // purely decorative until a real banner exists.
  //
  // Quote source priority (see _loadHomeBanners): admin-configured
  // (GET /banners/default-quotes, Admin → 🎯 Banners → Default Quotes) if
  // any exist, else this hardcoded list — an offline-safe last resort so
  // Home is never empty even before the very first sync ever completes.

  const _BANNER_GRADIENT_CLASSES = ['hb-g0', 'hb-g1', 'hb-g2', 'hb-g3'];

  const _FALLBACK_BANNER_QUOTES = [
    '📚 रोज थोडं शिकलं की मोठं यश आपोआप येतं!',
    '🎯 सराव करा, आत्मविश्वास वाढवा — Practice makes progress!',
    '💡 प्रश्न विचारणं ही हुशारीची पहिली पायरी आहे.',
    '🌟 आजचा अभ्यास, उद्याचं यश घडवतो.',
    '🚀 प्रत्येक Chapter एक नवीन संधी — शिकत राहा!',
    '🔥 कठीण वाटतं तेच शिकण्यासारखं असतं.',
    '🏆 सातत्य हाच यशाचा खरा फॉर्म्युला.',
    '🌱 लहान पावलं, मोठा प्रवास — रोज एक Concept शिका.',
  ];

  // Rotates to a random starting quote each call (so it's not always the
  // same first line) while keeping the curated relative order — a light
  // shuffle, not a full randomize. `quotes` defaults to the hardcoded list
  // when omitted/empty (e.g. admin hasn't configured any yet).
  // English medium (owner 2026-12-06: English medium never gets Marathi): English quotes, and only the
  // Admin's banners / quotes written in English (a Marathi one is for the Marathi / Semi classes)
  const _FALLBACK_BANNER_QUOTES_EN = [
    '📚 A little study every day brings big success!',
    '🎯 Practise more, grow your confidence — practice makes progress!',
    '💡 Asking questions is the first step of being smart.',
    "🌟 Today's study builds tomorrow's success.",
    '🚀 Every lesson is a new chance — keep learning!',
    '🔥 What feels hard is what is worth learning.',
    '🏆 Doing it every day is the real formula of success.',
    '🌱 Small steps, a long journey — learn one idea every day.',
  ];
  const _bannerEN = () => !!window.ENGINE_APP?.isEnglish?.();
  const _hasMarathi = t => /[ऀ-ॿ]/.test(String(t || ''));
  const _forMedium = list => (Array.isArray(list) && _bannerEN() ? list.filter(b => !_hasMarathi(typeof b === 'string' ? b : `${b?.title || ''} ${b?.subtitle || ''}`)) : list);
  function _buildDefaultBanners(quotes) {
    quotes = _forMedium(quotes);
    const source = Array.isArray(quotes) && quotes.length > 0 ? quotes : (_bannerEN() ? _FALLBACK_BANNER_QUOTES_EN : _FALLBACK_BANNER_QUOTES);
    const n = source.length;
    const start = Math.floor(Math.random() * n);
    return Array.from({ length: n }, (_, i) => {
      const title = source[(start + i) % n];
      return { banner_id: `default-${i}`, title, subtitle: '', linkType: 'none', linkValue: '', isDefault: true };
    });
  }
  let _bannerList = [];
  let _baseBanners = [];   // admin / default banners, before the महा-Test toppers slides
  let _bannerIndex = 0;
  let _bannerDir = 1;
  let _bannerTimer = null;
  let _bannerPaused = false;
  let _bannerPauseTimer = null;
  let _bannerSwipeBound = false;

  function _escBanner(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function _renderBannerFrame() {
    const track = $('home-banners-track');
    if (track) track.style.transform = `translateX(${-_bannerIndex * 100}%)`;
    $('home-banners-dots')?.querySelectorAll('.home-banner-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === _bannerIndex);
    });
  }

  function _stepBannerAutoplay() {
    if (_bannerPaused || _bannerList.length < 2) return;
    if (_bannerIndex === _bannerList.length - 1) _bannerDir = -1;
    else if (_bannerIndex === 0) _bannerDir = 1;
    _bannerIndex += _bannerDir;
    _renderBannerFrame();
  }

  function _startBannerAutoplay() {
    clearInterval(_bannerTimer);
    _bannerTimer = setInterval(_stepBannerAutoplay, 3500);
  }

  function _pauseBannerAutoplayBriefly() {
    _bannerPaused = true;
    clearTimeout(_bannerPauseTimer);
    _bannerPauseTimer = setTimeout(() => { _bannerPaused = false; }, 4000);
  }

  // Bound once (survives re-renders — the container element itself is never
  // replaced, only its children), so repeated Home refreshes never stack
  // duplicate listeners.
  function _bindBannerSwipe() {
    if (_bannerSwipeBound) return;
    _bannerSwipeBound = true;
    const surface = $('home-banners');
    if (!surface) return;
    let startX = 0, dragging = false;
    surface.addEventListener('pointerdown', e => {
      dragging = true;
      startX = e.clientX;
      _pauseBannerAutoplayBriefly();
    });
    window.addEventListener('pointerup', e => {
      if (!dragging) return;
      dragging = false;
      const dx = e.clientX - startX;
      if (Math.abs(dx) < 30 || _bannerList.length < 2) return;
      if (dx < 0 && _bannerIndex < _bannerList.length - 1) { _bannerIndex++; _bannerDir = 1; }
      else if (dx > 0 && _bannerIndex > 0) { _bannerIndex--; _bannerDir = -1; }
      _renderBannerFrame();
    });
  }

  // Tries the batch-card the same way a real tap would — reuses whatever
  // click handler UI.renderBatchGrid already bound, no home-hierarchy logic
  // duplicated here. If that batch card isn't on screen (e.g. filtered out),
  // this is simply a no-op.
  function _jumpToBanneredBatch(batchName) {
    const target = String(batchName || '').trim();
    if (!target) return;
    const card = [...document.querySelectorAll('.batch-card')].find(
      el => (el.querySelector('.batch-name')?.textContent || '').trim() === target
    );
    card?.click();
  }

  function _openBanner(banner) {
    if (banner?.kind === 'toppers') { if (typeof WEEKLY !== 'undefined') WEEKLY.showResult(banner.ev); return; }
    if (!banner || banner.isDefault) return; // built-in quotes are decorative only — no navigation, no engagement tracking
    API.recordBannerOpen?.(banner.banner_id); // fire-and-forget, never blocks navigation
    switch (banner.linkType) {
      case 'batch':
        _jumpToBanneredBatch(banner.linkValue);
        break;
      case 'url': {
        if (!banner.linkValue) break;
        const BrowserPlugin = window.Capacitor?.Plugins?.Browser;
        if (BrowserPlugin) BrowserPlugin.open({ url: banner.linkValue });
        else window.open(banner.linkValue, '_blank', 'noopener,noreferrer');
        break;
      }
      // 'subject' and 'none' — no admin UI to configure a subject target yet
      // (needs both a batch + subject, not just one linkValue); an
      // information-only banner (linkType 'none') is tap-inert by design.
      default:
        break;
    }
  }

  // महा-Test toppers of the student's class go first, then the usual banners.
  async function _renderHomeBanners(banners) {
    _baseBanners = Array.isArray(banners) ? banners : [];
    const toppers = typeof WEEKLY !== 'undefined' ? await WEEKLY.bannerSlides().catch(() => []) : [];
    const wrap  = $('home-banners');
    const track = $('home-banners-track');
    const dots  = $('home-banners-dots');
    if (!wrap || !track || !dots) return;

    clearInterval(_bannerTimer);
    _bannerTimer = null;
    _bannerList  = [...toppers, ..._baseBanners];
    _bannerIndex = 0;
    _bannerDir   = 1;

    if (_bannerList.length === 0) {
      wrap.classList.add('hidden');
      track.innerHTML = '';
      dots.innerHTML  = '';
      return;
    }

    track.innerHTML = _bannerList.map((b, i) => {
      if (b.kind === 'toppers') {
        return `<div class="home-banner wkb ${b.part === 'podium' ? 'wkb-a' : b.part === 'mine' ? 'wkb-m' : 'wkb-b'}" data-idx="${i}" role="button" tabindex="0">${WEEKLY.topperSlideHtml(b)}</div>`;
      }
      const gradClass = _BANNER_GRADIENT_CLASSES[i % _BANNER_GRADIENT_CLASSES.length];
      const bgAttr = b.imageUrl ? ` style="background-image:url('${_escBanner((window.IMAGE_CACHE ? IMAGE_CACHE.lightUrl(b.imageUrl) : b.imageUrl))}')"` : '';
      return `<div class="home-banner ${gradClass}${b.quote ? ' hb-quote' : ''}" data-idx="${i}"${bgAttr} role="button" tabindex="0">
        <div class="home-banner-title">${_escBanner(b.title)}</div>
        ${b.subtitle ? `<div class="home-banner-subtitle">${_escBanner(b.subtitle)}</div>` : ''}
      </div>`;
    }).join('');

    dots.innerHTML = _bannerList.length > 1
      ? _bannerList.map((_, i) => `<span class="home-banner-dot${i === 0 ? ' active' : ''}"></span>`).join('')
      : '';

    wrap.classList.remove('hidden');

    track.querySelectorAll('.home-banner').forEach(el => {
      const openThis = () => _openBanner(_bannerList[Number(el.dataset.idx)]);
      el.addEventListener('click', openThis);
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openThis(); }
      });
    });

    _renderBannerFrame();
    if (_bannerList.length > 1) _startBannerAutoplay();
    _bindBannerSwipe();
  }

  // Cache-first (instant, offline-safe) then network refresh — same
  // shape as the rest of Home's own load pattern. Never blocks/throws into
  // loadHome/refreshHome; a banner fetch failure just leaves Home exactly
  // as it looks today.
  // Real admin banners always win; built-in quotes only fill the gap when
  // this student genuinely has none (yet) — never mixed together.
  function _withDefaultBannerFallback(list, quotes) {
    list = _forMedium(list);
    return Array.isArray(list) && list.length > 0 ? list : _buildDefaultBanners(quotes);
  }

  // the महा-Test card fetched new results -> refresh the toppers slides
  window.addEventListener('weekly-toppers', () => { if ($('home-banners-track')) _renderHomeBanners(_baseBanners); });

  // 💬 engine courses (4थी / 7वी …, owner 2026-12-06): today's 3 thoughts from the phone's own bank
  // (core/quoteBank.js: 600 lines + the Admin's 💬 सुविचार साठा) after the Admin's banners — new every day, no server
  async function _quoteSlides() {
    if (!window.QUOTE_BANK) return null;
    const p = await API.getStudentProfile?.().catch(() => null);
    const b = API.activeBatch(p) || '';
    if (!p?.student_code || !window.ENGINE_APP?.owns?.(b)) return null;   // 8वी NMMS etc.: as before
    await QUOTE_BANK.loadStock();
    const en = window.DT_ENGINE?.langOf?.(b) === 'en';
    return QUOTE_BANK.today({ en, n: 3, seed: p.student_code }).map((q, i) => ({
      banner_id: `quote-${i}`, title: (q.kind === 's' || q.kind === 'f' ? q.icon + ' ' : '') + q.text, subtitle: q.by && q.kind === 's' ? '— ' + q.by : '',   // a fact already names its person
      linkType: 'none', linkValue: '', isDefault: true, quote: true }));
  }
  const _withQuotes = (list, quotes, qs) => (qs ? [...(_forMedium(list) || []), ...qs] : _withDefaultBannerFallback(list, quotes));

  async function _loadHomeBanners() {
    const [cachedBanners, cachedQuotes, qs] = await Promise.all([
      DB.getSetting?.('home_banners_cache', []).catch(() => []),
      DB.getSetting?.('default_quotes_cache', []).catch(() => []),
      _quoteSlides().catch(() => null),
    ]);
    _renderHomeBanners(_withQuotes(cachedBanners, cachedQuotes, qs));
    if (!navigator.onLine) return;
    try {
      const [freshBanners, freshQuotes] = await Promise.all([
        API.fetchHomeBanners(),
        API.fetchDefaultBannerQuotes(),
      ]);
      await Promise.all([
        DB.setSetting?.('home_banners_cache', freshBanners).catch(() => {}),
        DB.setSetting?.('default_quotes_cache', freshQuotes).catch(() => {}),
      ]);
      _renderHomeBanners(_withQuotes(freshBanners, freshQuotes, qs));
    } catch (_) {
      // Offline/expired/etc. — cached render above already stands.
    }
  }

  // ════════════════════════
  // SHARE APP
  // ════════════════════════

  // Real feature request: let a student invite friends. Uses the phone's
  // own native Share sheet — same @capacitor/share plugin already proven
  // working for exported PDFs (core/fileExport.js's saveAndShare) — so the
  // student can pick WhatsApp/SMS/anything themselves, rather than us
  // hardcoding one specific app. Shares the existing public download page
  // (get-app.html, already live) instead of a Play Store link — once the
  // Play Store listing is actually published, swapping APP_SHARE_URL to
  // that is a one-line change, not a rebuild of this feature.
  const APP_SHARE_URL = 'https://nkseduorbit.in/get-app.html';

  async function _shareApp() {
    // Real correction: the app itself is paid (subscription after a free
    // trial, see get-app.html's own accurate "Free Trial" framing) — the
    // share text must never claim the study content is free.
    const en = !!window.ENGINE_APP?.isEnglish?.();   // English medium: English (owner 2026-12-14)
    const text = en ? '📚 Nks EduOrbit — the smart study app! Notes, exercises and tests, all in one place.' : '📚 Nks EduOrbit — अभ्यासाचं Smart App! Notes, Exercises, Tests सगळं एका ठिकाणी.';
    try {
      const Share = window.Capacitor?.Plugins?.Share;
      if (Share) {
        await Share.share({ title: 'Nks EduOrbit', text, url: APP_SHARE_URL, dialogTitle: en ? 'Share' : 'Share करा' });
        return;
      }
      if (navigator.share) {
        await navigator.share({ title: 'Nks EduOrbit', text, url: APP_SHARE_URL });
        return;
      }
      // No native share available (e.g. testing in a desktop browser) —
      // fall back to copying the message + link.
      await navigator.clipboard?.writeText(`${text}\n${APP_SHARE_URL}`);
      toast(en ? 'Link copied — paste it anywhere' : 'Link copy झाली — कुठेही paste करा', 'success');
    } catch (err) {
      // Student just closed the share sheet without picking anything —
      // not a real failure, no error toast for it.
      if (err?.name === 'AbortError') return;
      console.warn('Share failed:', err);
      toast('Share करता आलं नाही', 'error');
    }
  }

  // ════════════════════════
  // NAV BINDINGS
  // ════════════════════════

  // Board Mode on/off: top 🖥️ on big screens, Me → Board Mode on phones.
  async function _toggleBoardMode() {
    const next = _activeUiMode() === 'board' ? 'normal' : 'board';
    setUiMode(next);
    await DB.setSetting('ui_mode', next);
    await _applyStoredThemeForMode({ silent: true });
  }

  function _bindNav() {
    // Same rules as the phone's Back, minus popups/leaving (the button is
    // hidden on Home and covered by any popup).
    $('btn-back')?.addEventListener('click', () => handleBack({ fromButton: true }));

    $('btn-home')?.addEventListener('click', () => { _goHomeGuarded().catch(err => console.warn('home failed', err)); });

    $('home-share-app-btn')?.addEventListener('click', () => _shareApp());

    $('btn-theme')?.addEventListener('click', async () => {
      const cur  = _activeTheme();
      const themes = _themesForActiveMode();
      const idx    = themes.indexOf(cur);
      const next   = themes[(idx + 1 + themes.length) % themes.length];
      setTheme(next);
      await DB.setSetting(_themeSettingKey(), next);
    });

    $('btn-lang')?.addEventListener('click', () => {
      if (!window.I18N) return;
      const next = I18N.cycleLang();
      toast(`Language: ${next.label}`, 'info');
    });

    $('btn-tts')?.addEventListener('click', () => {
      try {
        if (!window.TTS) { toast('Text-to-Speech उपलब्ध नाही', 'error'); return; }
        TTS.toggle();
      } catch {
        toast('Text-to-Speech browser मध्ये support नाही', 'error');
      }
    });

    $('btn-profile')?.addEventListener('click', () => {
      _openProfileSettings();
    });

    $('btn-admin')?.addEventListener('click', () => {
      openAdminApp();
    });

    $('btn-report')?.addEventListener('click', () => window.REPORT_ENGINE?.open?.('week'));   // 📊 प्रगती पत्रक (4थी / 7वी)
    $('btn-analytics')?.addEventListener('click', () => {
      window.ANALYTICS?.open();
    });

    $('btn-ui-mode')?.addEventListener('click', () => _toggleBoardMode());

    $('btn-board-zoom-out')?.addEventListener('click', async () => {
      await setBoardZoom(_boardZoom - BOARD_ZOOM_STEP);
    });

    $('btn-board-zoom-in')?.addEventListener('click', async () => {
      await setBoardZoom(_boardZoom + BOARD_ZOOM_STEP);
    });

    // ── Bottom Navigation ────────────────────────────
    $('bnav-home')?.addEventListener('click', () => { _goHomeGuarded().catch(err => console.warn('home failed', err)); });
    // Me = the child's page (profile + all analytics + महा-Test results); teachers / parents keep the window
    $('bnav-me')?.addEventListener('click', () => {
      if (_dashboardRole || !window.ANALYTICS?.open) return _openProfileSettings();
      window.ANALYTICS.open().catch(err => { console.warn('me page failed', err); _openProfileSettings(); });
    });
  }

  // ════════════════════════
  // SCREEN ROUTING
  // ════════════════════════

  function showScreen(name, { addToHistory = true } = {}) {
    if (!name) return;
    if (name === 'home' || name === 'analytics') window.ENGINE_APP?.refreshProfile?.();   // engine course: Words tab hidden

    // Stop quiz timer when navigating away from quiz screen
    if (_currentScreen === 'quiz' && name !== 'quiz' && window.QUIZ?.stopTimer) {
      window.QUIZ.stopTimer();
    }

    // Push current screen to history before switching (skip 'home' as base)
    if (addToHistory && _currentScreen && _currentScreen !== name) {
      _screenHistory.push(_currentScreen);
      if (_screenHistory.length > 10) _screenHistory.shift(); // cap stack
    }

    _currentScreen = name;
    window.DIGITAL_TEACHER?.onScreen?.(name);   // floating teacher on Home; reacts when a viewer closes

    if (!_screenEls.length) _cacheScreens();
    const el = _screenMap.get(name) || $('screen-' + name);
    if (el) {
      _screenEls.forEach(screen => {
        if (screen !== el) screen.classList.add('hidden');
      });
      el.classList.remove('hidden');
      if (_activeScreenEl !== el) {
        el.classList.remove('anim-fade-in');
        requestAnimationFrame(() => {
          if (_currentScreen === name) el.classList.add('anim-fade-in');
        });
      }
      _activeScreenEl = el;
    } else {
      console.warn(`showScreen: no element #screen-${name}`);
    }

    // the app tour: Home's first-time walk-through and each page's own, once (core/tour.js)
    if (!_isTeacherOrParentMode) window.TOUR?.onScreen?.(name);

    // Show/hide back button — always hide on home; show when there's history
    const backBtn = $('btn-back');
    if (backBtn) {
      const showBack = name !== 'home' && _screenHistory.length > 0;
      backBtn.classList.toggle('hidden', !showBack);
    }

    const labels = {
      home: 'Home', quiz: 'Practice', results: 'Results',
      'test-player': 'Test', analytics: 'Me', 'deep-study': 'Deep Study',
      exercise: 'Exercise', 'chapter-hub': 'Chapter', 'test-list': 'Tests',
      notes: 'Notes', vocab: 'Words', 'word-test': 'Word Tests', course: 'Course',
    };
    UI.setBreadcrumb(labels[name] || name);
    _updateBottomNav(name);
    _syncThemeToScreen();
  }

  function _updateBottomNav(screen) {
    const tabMap = {
      home: 'bnav-home',
      analytics: 'bnav-me',
      quiz: null,
      'test-player': null,
      results: 'bnav-home',
      'deep-study': 'bnav-home',
      vocab: 'bnav-vocab',
      'word-test': 'bnav-vocab',
      // Notes / Exercise are opened from a chapter now (no own tab since 2026-11-22)
      exercise: 'bnav-home',
      notes: 'bnav-home',
      course: 'bnav-home',
    };
    document.querySelectorAll('.bnav-btn').forEach(btn => btn.classList.remove('bnav-active'));
    const activeId = tabMap[screen] ?? 'bnav-home';
    if (activeId) $(activeId)?.classList.add('bnav-active');

    _setBottomNavVisible(!['quiz', 'test-player'].includes(screen));
  }

  // Back never lands inside a test that was already left or finished.
  const _TEST_SCREENS = new Set(['quiz', 'results', 'test-player']);

  function goBack() {
    let prev = _screenHistory.pop();
    while (prev && _TEST_SCREENS.has(prev)) prev = _screenHistory.pop();
    // Teachers/parents go back to their own dashboard (opened its own way,
    // without the student bottom bar), never the student Home.
    if (_dashboardRole && (!prev || prev === _dashboardScreen())) { _screenHistory = []; _goHomeRoleAware(); return; }
    if (!prev) prev = 'home';
    showScreen(prev, { addToHistory: false });
  }

  // ════════════════════════
  // BACK (phone Back button / gesture, browser Back)
  // ════════════════════════
  // One place decides what Back does, in this order:
  //   1. a popup is open            -> close it, as tapping outside it does
  //   2. an exam is running         -> stay (exam rules)
  //   3. a test is half-done        -> ask before leaving it
  //   4. the screen has an inner level open (a note, exercise questions,
  //      a student's details...)    -> up one level
  //   5. any other screen           -> previous screen
  //   6. Home, dashboard, login, PIN -> a 2nd Back within 2 s leaves the app
  // Android's Back reaches this only through @capacitor/app's backButton
  // event: with no listener, Capacitor closed the app on the first press.
  const _EXIT_WINDOW_MS = 2000;
  let _exitArmedAt = 0;
  let _webLeaving = false;
  const _dashboardScreen = () => (_dashboardRole ? `${_dashboardRole}-dashboard` : 'home');

  const _isShown = el => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';

  // Popups are fixed layers covering the screen; the top one has the highest
  // z-index (later in the page wins a tie). Login and PIN are not popups.
  function _topPopup() {
    const skip = new Set(['onboarding-screen', 'pin-lock-screen', 'app-splash', 'splash']);
    let top = null, topZ = -Infinity;
    for (const el of document.body.querySelectorAll('*')) {
      if (skip.has(el.id) || el.classList.contains('screen')) continue;
      const cs = getComputedStyle(el);
      if (cs.position !== 'fixed' || cs.display === 'none' || cs.visibility === 'hidden') continue;
      if (el.offsetWidth < innerWidth * 0.9 || el.offsetHeight < innerHeight * 0.9) continue;
      const z = Number(cs.zIndex) || 0;
      if (z >= topZ) { top = el; topZ = z; }
    }
    return top;
  }

  // Closes the popup the way its own UI does. False when it can't be closed
  // (e.g. the download-progress cover), so Back must not reach the screen below.
  function _closePopup(el) {
    if (el.classList.contains('modal-overlay') && el.id) { UI.closeModal(el.id); return true; }
    el.dispatchEvent(new MouseEvent('click', { bubbles: true }));   // "tap outside"
    if (!_isShown(el)) return true;
    const x = el.querySelector('[aria-label="Close"], .re-x, [id$="-close"], [id$="-close-btn"], .modal-close');
    if (x && _isShown(x)) { x.click(); return !_isShown(el); }
    return false;
  }

  function _clickIfShown(...selectors) {
    for (const s of selectors) {
      const b = document.querySelector(s);
      if (_isShown(b)) { b.click(); return true; }
    }
    return false;
  }

  // Step 4: one level up inside the current screen. True if it moved.
  function _backInsideScreen(screen) {
    if (screen === 'notes') return !!window.NOTES_VIEWER?.backOneLevel?.();
    if (screen === 'vocab') return !!window.VOCAB?.backOneLevel?.();
    if (screen === 'word-test') return !!window.WORD_TEST_PLAYER?.backOneLevel?.();
    if (screen === 'exercise') return !!window.EXERCISE_VIEWER?.backOneLevel?.();
    if (screen === 'parent-dashboard') return _clickIfShown('#pd-back-btn');
    if (screen === 'teacher-dashboard') {
      if (_isShown($('td-tab-row'))) { $('td-tab-drawer-toggle')?.click(); return true; }
      if (_clickIfShown('#td-fee-back-btn', '#td-back-btn')) return true;
      const students = document.querySelector('[data-tdtab="students"]');
      if (students && !students.classList.contains('active')) { students.click(); return true; }
    }
    return false;
  }

  function _leaveApp() {
    _exitArmedAt = 0;
    const App = window.Capacitor?.Plugins?.App;
    if (window.Capacitor?.isNativePlatform?.() && App) {
      // Same as Android's own Back on a home screen: the app goes to the background.
      (App.minimizeApp?.() || Promise.reject()).catch(() => App.exitApp?.());
      return;
    }
    // Step back past every entry of this app (a reload leaves older ones
    // behind) to whatever page came before it.
    _webLeaving = true;
    history.back();
    setTimeout(() => {               // nothing came before: stay, guarded again
      if (!_webLeaving) return;
      _webLeaving = false;
      history.pushState({ tbBack: true }, '');
    }, 1000);
  }

  function _armOrLeave() {
    if (Date.now() - _exitArmedAt < _EXIT_WINDOW_MS) { _leaveApp(); return; }
    _exitArmedAt = Date.now();
    toast('बाहेर पडण्यासाठी पुन्हा Back दाबा', 'info', _EXIT_WINDOW_MS);
  }

  async function handleBack({ fromButton = false } = {}) {
    if (!fromButton) {
      if (window.ENGINE?.teachBoard?.isOpen?.()) { ENGINE.teachBoard.close(); return; }   // 👩‍🏫 the teacher's board closes first
      const popup = _topPopup();
      if (popup) { if (!_closePopup(popup)) _armOrLeave(); return; }
      if (_isShown($('onboarding-screen')) || _isShown($('pin-lock-screen'))) { _armOrLeave(); return; }
    }

    const screen = _currentScreen;
    if (screen === 'test-player' || screen === 'quiz') {
      if (await _mayLeaveTest()) goBack();
      return;
    }

    if (_backInsideScreen(screen)) return;

    const atRoot = screen === 'home' || (screen === _dashboardScreen() && !!_dashboardRole);
    if (atRoot) { if (!fromButton) _armOrLeave(); return; }
    goBack();
  }

  // Steps 2-3, shared with the Home buttons: false while an exam runs; asks
  // before a half-done test is left (and then stops it). True = may leave.
  async function _mayLeaveTest() {
    const screen = _currentScreen;
    if (screen !== 'test-player' && screen !== 'quiz') return true;
    if (screen === 'test-player' && window.TEST_PLAYER?.isExamRunning?.()) {
      toast('⚠️ Exam चालू आहे — Submit केल्याशिवाय बाहेर पडता येत नाही', 'error');
      return false;
    }
    const halfDone = screen === 'quiz' || window.TEST_PLAYER?.isInProgress?.();
    if (!halfDone) return true;
    if (!(await UI.confirmAsync('Test अर्धवट सोडायचा? आत्तापर्यंतची उत्तरं save होणार नाहीत.'))) return false;
    if (_currentScreen !== screen) return false;   // moved on while the question was open
    if (screen === 'test-player') window.TEST_PLAYER?.abandon?.();
    return true;
  }

  // The top 🏠 stays visible during a test: it must obey the same rules.
  async function _goHomeGuarded() {
    if (await _mayLeaveTest()) _goHomeRoleAware();
  }

  // Installed first thing in init(), so Back is handled on the login and PIN
  // screens too.
  function _installBackHandling() {
    const App = window.Capacitor?.Plugins?.App;
    if (window.Capacitor?.isNativePlatform?.() && App?.addListener) {
      App.addListener('backButton', () => { handleBack().catch(err => console.warn('back failed', err)); });
      return;
    }
    // Browser / installed web app: keep one guard entry on top of the
    // history, so every Back press arrives here instead of leaving the app.
    history.pushState({ tbBack: true }, '');
    window.addEventListener('popstate', () => {
      if (_webLeaving) { history.back(); return; }
      history.pushState({ tbBack: true }, '');
      handleBack().catch(err => console.warn('back failed', err));
    });
  }

  // Alias kept for backward compat (quiz.js, etc.)
  function navigate(name) { showScreen(name); }

  function setBreadcrumb(text) { UI.setBreadcrumb(text); }

  function currentScreen() { return _currentScreen; }

  function openAdminApp() {
    window.location.href = `${ADMIN_APP_URL}?source=student`;
  }

  // ════════════════════════
  // HOME
  // ════════════════════════

  function _homeQuizHandlers(batchName, subject, chapter) {
    return {
      onStart: quiz => TEST_PLAYER.startTest(quiz.quiz_id, quiz.default_mode || 'practice'),
      onPractice: () => QUIZ.startQuiz(batchName, subject, chapter, 'practice'),
    };
  }

  function _activateHomeChoice(selector, selectedText, childSelector) {
    if (!selectedText) return;
    document.querySelectorAll(selector).forEach(el => {
      const matchText = childSelector
        ? (el.querySelector(childSelector)?.textContent || '').trim()
        : (el.textContent || '').trim();
      el.classList.toggle('active', matchText === selectedText);
    });
  }

  function _bindChapterFlow(batchName, subject) {
    return async (chapter, opts = {}) => {
      if (await isChapterLocked(batchName, subject, chapter)) {
        _offerSubscribe().catch(err => console.warn('subscribe offer failed', err));
        return;
      }
      // website free part, Regular class: one new free chapter a day (guest.js)
      if (window.GUEST?.isActive?.() && GUEST.mayOpenLesson && !(await GUEST.mayOpenLesson(batchName, subject, chapter))) return;
      _homeChapter = chapter;
      _rememberChapter(batchName, subject, chapter).catch(() => {});
      // chapter-wise bank: its questions start coming now, so practice is ready by the time it is tapped
      // (an engine course has no question bank: its questions are made on the phone — ENGINE_APP)
      const engineCourse = !!window.ENGINE_APP?.owns?.(batchName);
      if (!engineCourse) window.QBANK?.ensureChapter?.(batchName, subject, chapter);

      // Show Deep Study launch button for this chapter (the question bank's flashcards — not for an engine course)
      const dsBtn = $('btn-deep-study');
      if (dsBtn && engineCourse) dsBtn.classList.add('hidden');
      else if (dsBtn) {
        dsBtn.classList.remove('hidden');
        // One handler, replaced per chapter (addEventListener here added one
        // more per chapter opened, so a single tap opened Deep Study again
        // for every earlier chapter and Back then needed as many presses).
        dsBtn.onclick = () => window.DEEP_STUDY?.open(batchName, subject, chapter);
      }

      // Chapter Hub — one clear choice screen (Test / Notes / Exercise)
      // instead of jumping straight into the tests list. The "Test" branch
      // below is the exact same renderAvailableQuizzes call this used to
      // fire immediately — only *when* it runs has changed.
      await window.DT_ENGINE?.ensureLessonTests?.(batchName, subject, chapter).catch(() => {});   // its Test 1–4 listed like the Admin's tests
      UI.renderChapterHub({
        chapter,
        exam: window.COURSE_CARD?.kindOf?.({ name: batchName }) === 'exam',
        engineNotes: (() => { const k = window.ENGINE_APP?.keyOf?.(batchName) || ''; const has = lang => !!window.ENGINE?.notes?.list?.(API.engineExamOf?.(k), lang)?.some(s => s.lessons.some(l => l.has)); return !!k && (/^tet/.test(k) || (/-en$/.test(k) && has('en')) || has('mr')); })(),   // any course whose exam has notes in the pack (a new course needs no app update)
        onTest: () => {
          showScreen('test-list');
          const titleEl = $('test-list-title');
          if (titleEl) titleEl.textContent = chapter;
          UI.renderAvailableQuizzes({
            batch: batchName,
            subject,
            chapter,
            ..._homeQuizHandlers(batchName, subject, chapter),
          });
        },
        onNotes: async () => {
          // an engine course with notes (TET): the engine's notes with the Digital Teacher's steps
          if (window.ENGINE_APP?.owns?.(batchName) && await ENGINE_APP.notes(batchName, subject, chapter).catch(() => false)) return;
          showScreen('notes');
          window.NOTES_VIEWER?.openChapter?.(batchName, subject, chapter);
        },
        onExercise: () => {
          window.EXERCISE_VIEWER?.openChapter?.(batchName, subject, chapter);
        },
        // the chapter's question-bank practice, one tap from the chapter (also in its Tests list)
        // an engine course: 🎯 the lesson's kinds, new questions made on the phone (ENGINE_APP)
        onPractice: window.ENGINE_APP?.owns?.(batchName) ? () => ENGINE_APP.practice(batchName, subject, chapter) : () => QUIZ.startQuiz(batchName, subject, chapter, 'practice'),
        // 4थी / 7वी: 📄 Practice paper — papers, weekly tests, महा-Test (solved ones kept, solve again)
        onPaper: window.DT_ENGINE?.hasPapers?.(batchName) ? () => window.DT_ENGINE.openPlace('paper') : null,
      });
      UI.fillChapterHubFacts?.(batchName, subject, chapter).catch(err => console.warn('chapter facts failed', err));
      // opened by the free-part guide: straight into the Notes (the hub stays one Back away)
      if (opts.notes) { showScreen('notes'); window.NOTES_VIEWER?.openChapter?.(batchName, subject, chapter); }
    };
  }
  // open a chapter's hub from code (guest guide: "the next free lesson")
  function openChapter(batch, subject, chapter, opts = {}) { return _bindChapterFlow(batch, subject)(chapter, opts); }

  // ── "पुढे सुरू ठेवा" — the chapter this student opened last ──────────
  // Saved per student (a switched account never sees someone else's), shown
  // at the top of Home while that chapter still belongs to their classes.
  async function _lastChapterKey() {
    const p = await API.getStudentProfile().catch(() => null);
    return p?.student_code ? `last_chapter_${String(p.student_code).toUpperCase()}` : null;
  }

  async function _rememberChapter(batch, subject, chapter) {
    const key = await _lastChapterKey();
    if (key) await DB.setSetting(key, { batch, subject, chapter, at: Date.now() });
  }

  async function _renderContinueCard() {
    const card = $('home-continue');
    if (!card) return;
    const key = await _lastChapterKey();
    const last = key ? await DB.getSetting(key, null).catch(() => null) : null;
    const profile = await API.getStudentProfile().catch(() => null);
    const myBatches = (profile?.assigned_batches || []).map(b => String(b).toLowerCase());
    const chapters = last ? await DB.getChaptersByBatchSubject(last.batch, last.subject).catch(() => []) : [];
    const stillThere = last && myBatches.includes(String(last.batch).toLowerCase())
      && chapters.some(c => String(c.name || '').trim() === String(last.chapter).trim());
    if (!stillThere) { card.classList.add('hidden'); return; }
    const goOn = window.ENGINE_APP?.t ? ENGINE_APP.t('पुढे सुरू ठेवा', 'Continue') : 'पुढे सुरू ठेवा';   // English medium: English
    card.innerHTML = `
      <span class="home-continue-icon" aria-hidden="true">▶</span>
      <span class="home-continue-text">
        <small>${goOn}</small>
        <strong>${_escHtml(last.chapter)}</strong>
        <small>${_escHtml(last.subject)} · ${_escHtml(last.batch)}</small>
      </span>
      <span class="home-continue-arrow" aria-hidden="true">›</span>`;
    card.setAttribute('aria-label', `${goOn}: ${last.chapter}`);
    card.onclick = () => { _bindChapterFlow(last.batch, last.subject)(last.chapter).catch(err => console.warn('continue failed', err)); };
    card.classList.remove('hidden');
  }

  // The subject last picked in a course is remembered on the phone and opened next time.
  const _courseSubjectKey = batch => `course_subject|${batch}`;

  function _bindSubjectFlow(batchName) {
    return async (subject, { remember = true } = {}) => {
      _homeSubject = subject;
      _homeChapter = null;
      $('btn-deep-study')?.classList.add('hidden');
      if (remember) DB.setSetting(_courseSubjectKey(batchName), subject).catch(() => {});
      await UI.renderChapterList(batchName, subject, _bindChapterFlow(batchName, subject));
    };
  }

  // ── Course page (owner 2026-11-22) ─────────────────────────────
  // Home shows the classes; tapping one opens its own page: a course dropdown (only
  // when the student has more than one), subject buttons, Paper Pattern tests and the
  // chapter list. They used to open further down Home, which meant a long scroll.
  let _courseGen = 0;
  async function _openCourse(batch) {
    if (!batch?.name) return;
    _homeBatch = batch;
    _homeSubject = null;
    _homeChapter = null;
    showScreen('course');
    await _renderCourse();
  }

  async function _renderCourse({ keepSubject = false } = {}) {
    const batchName = _homeBatch?.name;
    if (!batchName) return;
    API.setActiveBatch?.(batchName);   // 📂 the opened course drives the engine (owner 2026-12-22)
    const gen = ++_courseGen;
    const stale = () => gen !== _courseGen;

    const courses = await UI.getAllowedBatches().catch(() => [batchName]);
    if (stale()) return;
    const many = courses.length > 1;
    const sel = $('course-select'), title = $('course-title'), label = document.querySelector('label[for="course-select"]');
    if (sel) {
      sel.replaceChildren(...courses.map(name => { const o = document.createElement('option'); o.value = name; o.textContent = name; return o; }));
      sel.value = batchName;
      sel.classList.toggle('hidden', !many);
      sel.onchange = () => {
        _homeBatch = { name: sel.value };
        _homeSubject = null;
        _homeChapter = null;
        _activateHomeChoice('.batch-card', sel.value, '.batch-name');
        _renderCourse().catch(err => console.warn('course failed', err));
      };
    }
    label?.classList.toggle('hidden', !many);
    if (title) { title.textContent = batchName; title.classList.toggle('hidden', many); }

    await window.DT_ENGINE?.addLessonChapters?.(batchName).catch(() => {});   // 4थी / 7वी: every engine lesson is a chapter with its Test 1–4
    await UI.renderSubjectGrid(batchName, _bindSubjectFlow(batchName));
    if (stale()) return;
    await UI.renderMixedTestsSection(batchName, quiz => TEST_PLAYER.startTest(quiz.quiz_id, quiz.default_mode || 'practice'));
    window.DT_ENGINE?.courseCard?.(batchName);   // 4थी / 7वी: "📂 माझ्या Tests" (other classes: nothing)
    if (stale()) return;

    const names = [...document.querySelectorAll('#subject-grid .subject-card .subject-name')].map(el => el.textContent.trim());
    if (!names.length) return;
    let pick = keepSubject && _homeSubject && names.includes(_homeSubject) ? _homeSubject : '';
    if (!pick) {
      const saved = await DB.getSetting(_courseSubjectKey(batchName), '').catch(() => '');
      if (stale()) return;
      pick = names.includes(saved) ? saved : names[0];
    }
    const keepChapter = keepSubject && pick === _homeSubject ? _homeChapter : null;
    _activateHomeChoice('.subject-card', pick, '.subject-name');
    await _bindSubjectFlow(batchName)(pick, { remember: !keepSubject });
    if (stale() || !keepChapter) return;
    // a background refresh (e.g. after a test) only re-highlights the chapter; it never navigates
    _homeChapter = keepChapter;
    _activateHomeChoice('.chapter-item', keepChapter, '.chapter-name');
  }

  // the bank's index arrived / changed (core/qbank.js): the open Course page shows the new counts and chapters
  let _qbankRedrawT = null;
  window.addEventListener('qbank-index', () => {
    clearTimeout(_qbankRedrawT);
    _qbankRedrawT = setTimeout(() => {
      if (_currentScreen === 'course' && _homeBatch?.name) _renderCourse({ keepSubject: true }).catch(() => {});
      else if (_currentScreen === 'home') UI.renderHomeStats().catch?.(() => {});
    }, 600);
  });

  async function _renderHomeHierarchy({ preserveSelection = false } = {}) {
    await UI.renderBatchGrid(batch => _openCourse(batch).catch(err => console.warn('course failed', err)));
    if (!preserveSelection || !_homeBatch?.name) return;
    _activateHomeChoice('.batch-card', _homeBatch.name, '.batch-name');
    await _renderCourse({ keepSubject: true });
  }

  // Server class/subject/chapter list (once per session inside the API):
  // Home shows the phone's copy at once and redraws when this adds anything.
  function _syncServerHierarchyInBackground() {
    if (!API.syncServerBatchesForStudent) return;
    API.syncServerBatchesForStudent().then(async batches => {
      if (!batches || !['home', 'course'].includes(_currentScreen) || _isTeacherOrParentMode) return;
      await DB.syncHierarchyFromExisting?.();
      await _renderHomeHierarchy({ preserveSelection: true });
    }).catch(() => {});
  }

  // Pictures for offline use (core/imageCache.js): in the background, a few
  // seconds after Home so it never competes with what the student opens
  // first; again after the first full download and whenever internet returns.
  let _imagesFillTimer = null;
  function _fillOfflineImagesSoon(delayMs = 6000) {
    if (_isTeacherOrParentMode || !window.IMAGE_CACHE) return;
    clearTimeout(_imagesFillTimer);
    _imagesFillTimer = setTimeout(() => {
      IMAGE_CACHE.fillFromContent()
        .then(n => { if (n) console.log(`🖼️ ${n} pictures saved for offline use`); })
        .catch(err => console.warn('offline pictures failed', err));
    }, delayMs);
  }
  window.addEventListener('online', () => _fillOfflineImagesSoon(3000));

  async function loadHome() {
    _screenHistory = [];   // clear back-stack when going to home
    showScreen('home', { addToHistory: false });
    _renderFreeWindowBanner().catch(err => console.warn('free window banner failed', err));   // first: works offline, before any await
    // Delayed on purpose — a real crash was traced to this running on an
    // auto-resumed session (app cold-started already logged in, straight to
    // loadHome with no user interaction yet): requesting the runtime
    // notification permission this early, before the Activity has settled
    // into a fully resumed foreground state, crashed the process on at
    // least one real device. A fresh interactive login never hit it — only
    // the auto-resume path did. Giving the Activity a couple seconds to
    // stabilize first is the standard fix for this class of Android
    // permission-timing crash.
    const guest = !!window.GUEST?.isActive?.();
    setTimeout(() => _setupPushNotifications('student'), 2000);   // guests too: the evening "next free test" nudge
    await DB.syncHierarchyFromExisting?.();
    // Real bug fix: subjects/chapters that only have Notes/Exercise content
    // (no legacy MCQ quiz) never appeared in any Subject/Chapter dropdown —
    // see syncServerBatchesForStudent's own doc-comment. Best-effort/offline-safe.
    // In the background: Home used to wait for this server round trip.
    _syncServerHierarchyInBackground();
    // Not awaited on purpose — see _runFullOfflineSyncIfNeeded's own
    // doc-comment (student keeps using the app while this runs in the background).
    _runFullOfflineSyncIfNeeded().catch(() => {});
    // Cache renders instantly; network refresh happens in the background —
    // see _loadHomeBanners's own doc-comment.
    _loadHomeBanners().catch(() => {});
    // Personal Digital Teacher (owner 2026-11-15): for a student it takes over Study Plan, Share,
    // Refer & Earn and माझे Teachers (now in Me); Home keeps महा-Test, banners, search, classes.
    const homeEl = $('screen-home');
    const dtOn = !guest && !!window.DIGITAL_TEACHER && !_isTeacherOrParentMode;
    homeEl?.classList.toggle('dt-on', dtOn);
    // owner 2026-12-04: the free part of 4थी / 7वी has the Digital Teacher too (its own isActive decides; other classes: no)
    if (guest && window.DIGITAL_TEACHER && !_isTeacherOrParentMode) window.DIGITAL_TEACHER.refresh().catch(() => {});
    if (!guest) {
      window.REFER_EARN?.refresh();
      const oldHome = () => { homeEl?.classList.remove('dt-on'); window.STUDY_PLAN?.refresh(); window.TEACHER_CONNECT?.renderHomeCard(); };
      if (dtOn) window.DIGITAL_TEACHER.refresh().then(ok => { if (!ok) oldHome(); }).catch(() => {});
      else oldHome();
      window.TEACHER_CONNECT?.afterLogin();       // opened a teacher's join link?
    }

    // Hide drill-down sections immediately
    ['subject-section', 'chapter-section', 'lesson-section', 'available-tests-section']
      .forEach(id => $( id)?.classList.add('hidden'));

    _homeBatch = null;
    _homeSubject = null;
    _homeChapter = null;
    $('btn-deep-study')?.classList.add('hidden');

    await UI.renderHomeStats();
    await UI.renderRecentAttempts();
    await UI.renderAvailableQuizzes({
      showAll: false,
      onStart: quiz => TEST_PLAYER.startTest(quiz.quiz_id, quiz.default_mode || 'practice'),
    });
    await _renderHomeHierarchy();
    _renderContinueCard().catch(err => console.warn('continue card failed', err));
    _fillOfflineImagesSoon();
    window.WEEKLY?.renderHomeCard?.().catch?.(err => console.warn('weekly card failed', err));   // महा-Test, everyone
    // 4थी / 7वी: 📄 रोजचा सराव पेपर · 🗓️ साप्ताहिक test · 🏆 महा-Test always on Home ("अजून सुरू नाही" when off)
    if (!guest && !_isTeacherOrParentMode) window.DT_ENGINE?.homeCards?.().catch?.(err => console.warn('dt home cards failed', err));
    // 🎬 my own teachers' videos (a student only; another teacher's videos never come)
    if (!guest && !_isTeacherOrParentMode) window.TEACHER_VIDEOS?.renderHomeCard?.().catch?.(() => {});
    if (guest) {
      window.GUEST.renderHomeGuide().catch(err => console.warn('guest guide failed', err));
      return;
    }
    // 🎒 / 🎯: the exam section's महा-Test countdown + no teacher / parent parts; "लवकरच" courses in both sections
    if (!_isTeacherOrParentMode) window.EXAM_SECTION?.onHome?.().catch?.(err => console.warn('section home failed', err));
    await _maybeShowExpirySheet();
    _maybeShowBuyNowSheet();
  }

  // Lightweight stats refresh — called after quiz end, admin changes, etc.
  async function refreshHome() {
    // Keep profile button in sync with latest stored name (updated by auto-sync)
    const _latestProfile = await DB.getSetting('student_profile', null).catch(() => null);
    if (_latestProfile?.name || _latestProfile?.student_code) {
      _updateProfileButton(_latestProfile.name || _latestProfile.student_code);
    }
    await DB.syncHierarchyFromExisting?.();
    _syncServerHierarchyInBackground();
    _runFullOfflineSyncIfNeeded().catch(() => {}); // not awaited — see its own doc-comment
    _loadHomeBanners().catch(() => {}); // not awaited — see its own doc-comment
    await _renderFreeWindowBanner().catch(() => {});
    await UI.renderHomeStats();
    await UI.renderRecentAttempts();
    await _renderHomeHierarchy({ preserveSelection: true });
    _renderContinueCard().catch(err => console.warn('continue card failed', err));
    if (!_homeBatch?.name || !_homeSubject || !_homeChapter) {
      await UI.renderAvailableQuizzes({
        showAll: false,
        onStart: quiz => TEST_PLAYER.startTest(quiz.quiz_id, quiz.default_mode || 'practice'),
      });
    }
    // a free visitor's guide counts the class's free tests: draw it again once new tests arrive
    if (window.GUEST?.isActive?.()) window.GUEST.renderHomeGuide().catch(() => {});
  }

  function _cacheScreens() {
    _screenEls = [...document.querySelectorAll('.screen')];
    _screenMap = new Map(
      _screenEls
        .filter(screen => screen.id?.startsWith('screen-'))
        .map(screen => [screen.id.slice(7), screen])
    );
  }

  function _wireSharedUpdates() {
    if ('BroadcastChannel' in window) {
      _updatesChannel = new BroadcastChannel(UPDATE_CHANNEL_NAME);
      _updatesChannel.addEventListener('message', () => _refreshVisibleScreen());
    }

    window.addEventListener('storage', e => {
      if (e.key === UPDATE_EVENT_KEY) _refreshVisibleScreen();
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) _refreshVisibleScreen();
    });
  }

  function _refreshVisibleScreen() {
    if (_currentScreen === 'home') {
      refreshHome().catch(err => console.warn('home refresh failed', err));
      return;
    }

    if (_currentScreen === 'analytics' && window.ANALYTICS?.open) {
      ANALYTICS.open().catch(err => console.warn('analytics refresh failed', err));
    }
  }

  async function _handleInitialRoute() {
    const params = new URLSearchParams(window.location.search);
    const quizId = params.get('quiz');
    const mode   = params.get('mode') || 'practice';
    const focus  = params.get('focus');

    if (focus === 'analytics' && window.ANALYTICS?.open) {
      await ANALYTICS.open();
      window.history.replaceState({}, '', window.location.pathname);
      return;
    }

    const open = params.get('open');
    if (open) {
      window.history.replaceState({}, '', window.location.pathname);
      await _openFromLink(open, params).catch(err => console.warn('link open failed', err));
      return;
    }

    if (!quizId || !window.TEST_PLAYER?.startTest) return;

    await TEST_PLAYER.startTest(quizId, mode);
    window.history.replaceState({}, '', window.location.pathname);
  }

  // 🎓 Teacher-tour links (owner 2026-11-28): nkseduorbit.in/teacher-tour?live=1 opens one screen of the app on the
  // presenter's own login — ?open=course[&batch=<class>] | maha | rank | words | me. Uses the app's own buttons.
  async function _openFromLink(open, params) {
    const waitFor = async (find, ms = 10000) => {
      for (const end = Date.now() + ms; Date.now() < end; await new Promise(r => setTimeout(r, 200))) {
        const v = find();
        if (v) return v;
      }
      return null;
    };
    const home = $('screen-home');
    if (open === 'course') {
      const want = String(params.get('batch') || '').trim().toLowerCase();
      const cards = await waitFor(() => { const c = [...document.querySelectorAll('#batch-grid .batch-card')]; return c.length ? c : null; });
      if (!cards) return;
      const name = c => (c.querySelector('.batch-name')?.textContent || '').trim().toLowerCase();
      (want && (cards.find(c => name(c) === want) || cards.find(c => name(c).includes(want))) || cards[0]).click();
    } else if (open === 'maha' || open === 'rank') {
      if (open === 'rank' && typeof WEEKLY !== 'undefined') {
        await waitFor(() => home?.querySelector('.wk-card, .wk-strip-wrap'), 8000);
        const slide = (await WEEKLY.bannerSlides().catch(() => []))[0];
        if (slide?.ev) { await WEEKLY.showResult(slide.ev); return; }
      }
      const card = await waitFor(() => home?.querySelector('.wk-card, .wk-strip-wrap'));
      card?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (open === 'words') {
      $('bnav-vocab')?.click();
    } else if (open === 'me') {
      $('bnav-me')?.click();
    }
  }

  function _openTeacherTab(tab) {
    if (!/^[a-z]+$/.test(String(tab || ''))) return;
    const btn = document.querySelector(`#screen-teacher-dashboard [data-tdtab="${tab}"]`);
    if (btn && !btn.classList.contains('hidden')) btn.click();
  }

  // The tour page sends the next screen to an app tab it opened before, so the app is not loaded again (no PIN
  // again in the middle of the Meet). Only our two site addresses, only the screen names above — nothing else.
  const _TOUR_ORIGINS = ['https://nkseduorbit.in', 'https://teachingboard-frontend.vercel.app'];
  window.addEventListener('message', e => {
    const d = e.data;
    if (!_TOUR_ORIGINS.includes(e.origin) || !d || d.tbTour !== 1 || !/^[a-z]+$/.test(String(d.what || ''))) return;
    if (_dashboardRole === 'teacher') { _openTeacherTab(d.what); return; }
    if (_isTeacherOrParentMode || !window.__tbBooted || window.TEST_PLAYER?.isActive?.()) return;
    if (d.what !== 'words' && d.what !== 'me') showScreen('home');
    _openFromLink(d.what, new URLSearchParams()).catch(err => console.warn('tour open failed', err));
  });

  // ════════════════════════
  // THEME
  // ════════════════════════

  // Dark / Light / Contrast applies only on the MCQ test, Notes and Exercise screens. Everywhere
  // else the app is always light. _userTheme is what the student picked; _paintTheme() is what
  // is actually shown on the current screen.
  const THEMED_SCREENS = new Set(['quiz', 'test-player', 'results', 'exercise', 'notes']);
  let _userTheme = null;

  function _lightFor(theme) {
    return String(theme).startsWith('theme-board-') ? 'theme-board-light' : 'theme-light';
  }

  function _syncThemeToScreen() {
    const themed = THEMED_SCREENS.has(_currentScreen);
    if (_userTheme) _paintTheme(themed ? _userTheme : _lightFor(_userTheme));
    $('btn-theme')?.classList.toggle('hidden', !themed);
  }

  function _activeTheme() {
    if (_userTheme && ALL_THEME_PRESETS.includes(_userTheme)) return _userTheme;
    const preset = document.body.dataset.themePreset;
    if (ALL_THEME_PRESETS.includes(preset)) return preset;
    return ALL_THEME_PRESETS.find(t => document.body.classList.contains(t)) || 'theme-dark';
  }

  function _themesForActiveMode() {
    return _activeUiMode() === 'board' ? BOARD_THEMES : STANDARD_THEMES;
  }

  function _themeSettingKey() {
    return _activeUiMode() === 'board' ? 'board_theme' : 'theme';
  }

  // Normal mode starts light everywhere: the study screens (test, notes,
  // exercise) used to turn dark on their own while the rest stayed light.
  // A student who picks 🌙 keeps it (saved setting). Board mode stays dark.
  function _themeFallbackForMode(mode = _activeUiMode()) {
    return mode === 'board' ? 'theme-board-dark' : 'theme-light';
  }

  function _themeButtonMeta(theme) {
    if (theme === 'theme-board-light') return { icon: '☀️', label: 'Board Light' };
    if (theme === 'theme-board-dark')  return { icon: '🌙', label: 'Board Dark' };
    if (theme === 'theme-light')       return { icon: '☀️', label: 'Light' };
    if (theme === 'theme-contrast')    return { icon: '◐', label: 'Contrast' };
    return { icon: '🌙', label: 'Dark' };
  }

  function _setThemeButtonState(theme) {
    const btn = $('btn-theme');
    if (!btn) return;

    const iconEl  = btn.querySelector('.nav-btn-icon');
    const labelEl = btn.querySelector('.nav-btn-label');
    const meta    = _themeButtonMeta(theme);

    if (iconEl)  iconEl.textContent  = meta.icon;
    if (labelEl) labelEl.textContent = meta.label;

    btn.title = `Theme: ${THEME_LABELS[theme] || meta.label}`;
  }

  async function _applyStoredThemeForMode({ silent = true } = {}) {
    const theme = await DB.getSetting(_themeSettingKey(), _themeFallbackForMode());
    setTheme(theme, { silent });
  }

  function _paintTheme(theme) {
    const baseTheme = theme === 'theme-board-light'
      ? 'theme-light'
      : theme === 'theme-board-dark'
        ? 'theme-dark'
        : theme;

    document.body.classList.remove(...THEME_CLASSES);
    document.body.classList.add(baseTheme);
    if (theme.startsWith('theme-board-')) document.body.classList.add(theme);
    document.body.dataset.themePreset = theme;
  }

  function setTheme(theme, { silent = false } = {}) {
    if (!ALL_THEME_PRESETS.includes(theme)) {
      console.warn(`setTheme: unknown theme "${theme}", falling back to theme-dark`);
      theme = 'theme-dark';
    }

    _userTheme = theme;
    _paintTheme(THEMED_SCREENS.has(_currentScreen) ? theme : _lightFor(theme));
    _setThemeButtonState(theme);
    $('btn-theme')?.classList.toggle('hidden', !THEMED_SCREENS.has(_currentScreen));

    if (!silent) {
      toast(`Theme: ${THEME_LABELS[theme]}`, 'info');
    }
  }

  // ════════════════════════
  // UI MODE  (normal / board)
  // ════════════════════════

  function _activeUiMode() {
    return document.body.classList.contains('mode-board') ? 'board' : 'normal';
  }

  function _sanitizeBoardZoom(value) {
    const num = Number(value);
    if (!Number.isFinite(num)) return BOARD_ZOOM_DEFAULT;
    return Math.min(BOARD_ZOOM_MAX, Math.max(BOARD_ZOOM_MIN, Math.round(num / BOARD_ZOOM_STEP) * BOARD_ZOOM_STEP));
  }

  function _updateBoardZoomUi() {
    const control = $('board-zoom-control');
    const valueEl = $('board-zoom-value');
    const minusBtn = $('btn-board-zoom-out');
    const plusBtn = $('btn-board-zoom-in');
    const isBoard = _activeUiMode() === 'board';

    if (control) control.classList.toggle('hidden', !isBoard);
    if (valueEl) valueEl.textContent = `${_boardZoom}%`;
    if (minusBtn) minusBtn.disabled = _boardZoom <= BOARD_ZOOM_MIN;
    if (plusBtn) plusBtn.disabled = _boardZoom >= BOARD_ZOOM_MAX;
  }

  async function _applyStoredBoardZoom({ silent = false } = {}) {
    const saved = await DB.getSetting('board_zoom', BOARD_ZOOM_DEFAULT).catch(() => BOARD_ZOOM_DEFAULT);
    await setBoardZoom(saved, { persist: false, silent });
  }

  async function setBoardZoom(value, { persist = true, silent = false } = {}) {
    _boardZoom = _sanitizeBoardZoom(value);
    document.body.style.setProperty('--board-zoom', String(_boardZoom / 100));
    _updateBoardZoomUi();

    if (persist) {
      await DB.setSetting('board_zoom', _boardZoom).catch(() => {});
    }

    if (!silent && _activeUiMode() === 'board') {
      toast(`Board zoom: ${_boardZoom}%`, 'info');
    }
  }

  function _setModeButtonState(btn, isBoard) {
    if (!btn) return;
    const icon  = btn.querySelector('.nav-btn-icon, .bnav-icon');
    const label = btn.querySelector('.nav-btn-label, .bnav-label');

    if (icon && label) {
      icon.textContent  = isBoard ? '📱' : '🖥️';
      label.textContent = isBoard ? 'Normal' : 'Board';
    } else {
      btn.textContent = isBoard ? '📱 Normal' : '🖥️ Board';
    }
  }

  function setUiMode(mode, { silent = false } = {}) {
    if (!UI_MODES.includes(mode)) mode = 'normal';
    const isBoard = mode === 'board';

    document.body.classList.toggle('mode-board', isBoard);

    const btn = $('btn-ui-mode');
    if (btn) {
      _setModeButtonState(btn, isBoard);
      btn.title       = isBoard ? 'Switch to Normal Mode' : 'Switch to Board Mode (4K display)';
      btn.setAttribute('aria-pressed', String(isBoard));
    }
    _setModeButtonState($('bnav-mode'), isBoard);

    _updateBoardZoomUi();
    _setThemeButtonState(_activeTheme());

    if (!silent) {
      toast(isBoard ? '🖥️ Board Mode ON' : '📱 Normal Mode ON', 'info');
    }
  }

  // ════════════════════════
  // TOAST  (delegates to UI)
  // ════════════════════════

  /** Thin wrapper so all modules can keep calling APP.toast(). */
  function toast(msg, type = 'info', duration = 2800) {
    UI.toast(msg, type, duration);
  }

  // ════════════════════════
  // SERVICE WORKER
  // ════════════════════════

  function _registerSW() {
    if (!('serviceWorker' in navigator)) return;

    navigator.serviceWorker.register('../sw.js')
      .then(reg => {
        console.log('SW registered', reg.scope);

        reg.addEventListener('updatefound', () => {
          const worker = reg.installing;
          if (!worker) return;
          worker.addEventListener('statechange', () => {
            if (worker.state === 'installed' && navigator.serviceWorker.controller) {
              toast('Update available — refresh to apply', 'info');
            }
          });
        });
      })
      .catch(err => console.warn('SW registration failed', err));

    navigator.serviceWorker.addEventListener('message', e => {
      if (e.data?.type === 'SYNC_READY') {
        _startBackground();
      } else if (e.data?.type === 'SW_UPDATED') {
        toast('App updated. Refreshing...', 'info');
      }
    });

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!_hadServiceWorkerController) {
        _hadServiceWorkerController = true;
        return;
      }
      if (_swRefreshing) return;
      _swRefreshing = true;
      window.location.reload();
    });
  }

  // ════════════════════════
  // PUBLIC API
  // ════════════════════════

  return {
    init,
    // Routing
    showScreen,
    goBack,
    navigate,         // alias — kept for quiz.js / other callers
    currentScreen,
    setBreadcrumb,
    openAdminApp,
    openProfileSettings: () => _openProfileSettings(),
    // Home
    loadHome,
    openChapter,
    refreshHome,
    // Appearance
    setTheme,
    setUiMode,
    setBoardZoom,
    // Notifications
    toast,
    isTouchDevice,
    // Free-chapter locks
    isChapterLocked,
    isOnFreePlan: async () => _isFreePlan(await API.getStudentProfile().catch(() => null)),
    isQuizLocked,
    isFreeWindowOver,
    shareApp: () => _shareApp(),
    offerSubscribe: () => { _lastSubscribeAt = 0; return _offerSubscribe(); },
    getFreeChapterIds,
    offerSubscribe: _offerSubscribe,
    deviceId: () => _getDeviceId(),
    // the free Home's "🔑 माझे खाते आहे" → the login page (a fresh start, like Switch account)
    toLogin: async () => { await _clearStudentForSwitch(); _restartForNextStudent(); },
    // Profile
    openProfileSettings: _openProfileSettings,
    // 🎒 / 🎯 sections (examSection.js)
    openCourse: name => _openCourse({ name }),
    refreshRegBatches: _refreshRegBatches,
    // Test-only — not used by any production code path.
    __test: {
      runFullOfflineSyncIfNeeded: _runFullOfflineSyncIfNeeded,
      syncOfflineContentWithOverlay: _syncOfflineContentWithOverlay,
      completeStudentLogin: _completeStudentLogin,
      isLocallyExpired: _isLocallyExpired,
      showOfflineExpiredGate: _showOfflineExpiredGate,
      retryOfflineExpiredCheck: _retryOfflineExpiredCheck,
      shareApp: _shareApp,
      setBottomNavVisible: _setBottomNavVisible,
      renderHomeBanners: _renderHomeBanners,
      loadHomeBanners: _loadHomeBanners,
      openBanner: _openBanner,
      jumpToBanneredBatch: _jumpToBanneredBatch,
      stepBannerAutoplay: _stepBannerAutoplay,
      getBannerState: () => ({ index: _bannerIndex, dir: _bannerDir, list: _bannerList, paused: _bannerPaused }),
      buildDefaultBanners: _buildDefaultBanners,
      withDefaultBannerFallback: _withDefaultBannerFallback,
      showTeacherDashboard: _showTeacherDashboard,
      showParentDashboard: _showParentDashboard,
    },
  };
})();

// The other files call window.APP (toasts, Home, share …). A top-level const is not a window property, so
// all of those were silently doing nothing (network audit 2026-11-21).
window.APP = APP;

// ── Auto-start ──────────────────────────
document.addEventListener('DOMContentLoaded', APP.init);
