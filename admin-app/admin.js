/* ════════════════════════════════════════
   admin.js — Admin Panel
   PIN gate, Question bank, CSV/ZIP import,
   Lesson editor, Batch management,
   Settings, Test Portal quiz list
   Global: ADMIN
════════════════════════════════════════ */

const ADMIN = (() => {
  const $ = id => document.getElementById(id);
  const _setText = (id, text) => {
    const el = $(id);
    if (el) el.textContent = text ?? '';
    return el;
  };
  const _setValue = (id, value) => {
    const el = $(id);
    if (el) el.value = value ?? '';
    return el;
  };
  const _cleanUrl = value => {
    const trimmed = String(value || '').trim();
    return trimmed || null;
  };
  const _hasOptionContent = (text, imageUrl) => !!String(text || '').trim() || !!_cleanUrl(imageUrl);
  const _questionLabel = q => {
    const text = String(q?.question || '').trim();
    if (text) return text;
    if (q?.image) return '[Image Question]';
    return '[Untitled Question]';
  };
  const _questionSummary = (q, maxLen = 90) => {
    const label = _questionLabel(q);
    return label.length > maxLen ? `${label.slice(0, maxLen)}…` : label;
  };

  let _unlocked    = false;
  let _editingQId  = null;
  let _questionBankLimit = 150;
  let _questionSearchTimer = null;
  let _quizSearchTimer = null;
  let _studentsCache = [];
  let _leadsCache = [];
  let _studentSearchTimer = null;

  // Same rule as the bulk import (backend utils/studentCode.js): first 3 letters of the name
  // (Devanagari transliterated by window.STUDENT_IMPORT) + last 4 digits of the mobile.
  function _autoStudentCode(name, mobile = '') {
    const last4 = String(mobile || '').replace(/D/g, '').slice(-4);
    const prefix = window.STUDENT_IMPORT?.namePrefix?.(name)
      || String(name || '').trim().toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3).padEnd(3, 'X') || 'STU';
    return prefix + (last4.length === 4 ? last4 : String(Math.floor(1000 + Math.random() * 9000)));
  }

  function _genPin() {
    return String(Math.floor(1000 + Math.random() * 9000));
  }

  const QUESTION_BANK_PAGE_SIZE = 150;
  const SCRIPT_LOADERS = new Map();
  const JSZIP_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
  const QRCODE_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';

  // ════════════════════════
  // PIN GATE
  // ════════════════════════

  // The PIN is no longer kept on the device (security audit 2026-11-22). Offline, the screen can still be
  // opened with the PIN: only a slow, salted hash of it is kept for that (it opens the local data only).
  let _pinForOtp = '';
  let _otpBackup = false;
  const _b64 = u8 => btoa(String.fromCharCode(...u8));
  async function _pinHash(pin, salt) {
    const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256' }, k, 256);
    return _b64(new Uint8Array(bits));
  }
  async function _pinCheckSave(pin) {
    try { const salt = crypto.getRandomValues(new Uint8Array(16)); await DB.setSetting('admin_pin_check', { s: _b64(salt), h: await _pinHash(pin, salt) }); } catch { /* old browser: no offline opening */ }
  }
  async function _pinCheckOk(pin) {
    try {
      const c = await DB.getSetting('admin_pin_check', null);
      if (!c?.s || !c?.h) return false;
      return (await _pinHash(pin, Uint8Array.from(atob(c.s), ch => ch.charCodeAt(0)))) === c.h;
    } catch { return false; }
  }

  function _showOtpStep(msg = '') {
    $('admin-pin-step')?.classList.add('hidden');
    $('admin-otp-step')?.classList.remove('hidden');
    _setOtpMode(_otpBackup);
    if (msg) { _setText('pin-error', msg); $('pin-error')?.classList.remove('hidden'); } else $('pin-error')?.classList.add('hidden');
    const inp = $('admin-otp-input'); if (inp) { inp.value = ''; inp.focus(); }
  }
  function _showPinStep() {
    _pinForOtp = ''; _otpBackup = false;
    $('admin-otp-step')?.classList.add('hidden');
    $('admin-pin-step')?.classList.remove('hidden');
    document.querySelectorAll('.pin-digit').forEach(i => { i.value = ''; });
    document.querySelector('.pin-digit')?.focus();
  }
  function _setOtpMode(backup) {
    _otpBackup = backup;
    const inp = $('admin-otp-input');
    _setText('admin-otp-label', backup ? '🗝️ कागदावरचा एक राखीव code टाका (उदा. AB12C-D34EF)' : '🔐 Google Authenticator मधला 6 अंकी code टाका');
    _setText('admin-otp-backup', backup ? '‹ Authenticator चा code वापरा' : 'Phone नाही? राखीव code वापरा');
    if (inp) { inp.maxLength = backup ? 11 : 6; inp.inputMode = backup ? 'text' : 'numeric'; inp.placeholder = backup ? 'XXXXX-XXXXX' : '••••••'; }
  }

  // ── 🔄 Refresh (owner 2026-11-26): the page reloads and the same tab opens again, at the same place. After the
  // Refresh button (this browser tab, within 2 minutes, the admin login still valid) the PIN is not asked again;
  // after the browser's own reload (F5) the PIN is asked, then the same tab opens. ──
  const _ss = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch { return null; } };
  const _mainEl = () => $('admin-main');
  function _saveSpot() {
    const t = document.querySelector('.atab.active')?.dataset.tab;
    if (t) _ss('admin_tab', t);
    _ss('admin_scroll', JSON.stringify({ win: window.scrollY || 0, main: _mainEl()?.scrollTop || 0 }));
  }
  function _restoreSpot() {
    const t = _ss('admin_tab');
    let sc = null; try { sc = JSON.parse(_ss('admin_scroll') || 'null'); } catch {}
    _ss('admin_scroll', null);
    const b = t && t !== 'dashboard' ? document.querySelector(`.atab[data-tab="${t}"]`) : null;
    if (b) b.click();
    // the tab's own data loads first: put the scroll back a little later (and once more when it has grown)
    if (sc && (sc.win || sc.main)) for (const ms of [500, 1500]) setTimeout(() => { window.scrollTo(0, sc.win || 0); if (_mainEl()) _mainEl().scrollTop = sc.main || 0; }, ms);
  }
  function _tokenLive() {
    try {
      const part = String(API.getAdminToken() || '').split('.')[0].replace(/-/g, '+').replace(/_/g, '/');   // our token: "<payload>.<signature>"
      const p = JSON.parse(atob(part + '='.repeat((4 - (part.length % 4)) % 4)));
      return !p.exp || p.exp * 1000 > Date.now() + 60e3;
    } catch { return false; }
  }
  function _refresh() {
    _saveSpot();
    if (_unlocked) _ss('admin_quick', String(Date.now()));
    location.reload();
  }
  window.addEventListener('pagehide', () => { if (_unlocked) _saveSpot(); });   // F5 / the browser's reload: the same tab after the PIN

  function open() {
    // the 🔄 Refresh button a moment ago, and the login is still valid: straight back in
    const quick = Number(_ss('admin_quick') || 0);
    _ss('admin_quick', null);
    if (quick && Date.now() - quick < 120e3 && _tokenLive()) {
      _unlocked = true;
      $('admin-pin-gate')?.classList.add('hidden');
      $('admin-content')?.classList.remove('hidden');
      $('admin-overlay')?.classList.remove('hidden');
      _loadAdminContent().then(_restoreSpot, _restoreSpot);
      return;
    }
    _unlocked = false;
    $('admin-pin-gate')?.classList.remove('hidden');
    $('admin-content')?.classList.add('hidden');
    $('pin-error')?.classList.add('hidden');
    _showPinStep();
    $('admin-overlay')?.classList.remove('hidden');
  }

  function close() {
    if (typeof APP?.exitAdmin === 'function') {
      APP.exitAdmin();
      return;
    }
    $('admin-overlay')?.classList.add('hidden');
    _unlocked = false;
  }

  // extra: the Google Authenticator step ({ otp } / { recovery }, { remember })
  async function _checkPin(extra = null) {
    const digits = extra ? _pinForOtp : [...document.querySelectorAll('.pin-digit')].map(i => i.value).join('');
    if (digits.length < 4) return;

    function _showPinError(msg) {
      _setText('pin-error', msg || I18N.t('admin.pin.error'));
      $('pin-error')?.classList.remove('hidden');
      if (extra) { const inp = $('admin-otp-input'); if (inp) { inp.value = ''; inp.focus(); } return; }
      document.querySelectorAll('.pin-digit').forEach(i => { i.value = ''; });
      document.querySelector('.pin-digit')?.focus();
    }

    if (navigator.onLine) {
      try {
        await API.loginAdmin(digits, extra || {});
        _pinCheckSave(digits);
      } catch (err) {
        // a new device (or no remembered one): the Authenticator code is asked
        if (err?.code === 'OTP_REQUIRED' || err?.code === 'OTP_INVALID') {
          _pinForOtp = digits;
          _showOtpStep(err.code === 'OTP_INVALID' ? err.message : '');
          return;
        }
        const message = String(err?.message || '').trim();
        const network = ['OFFLINE', 'TIMEOUT'].includes(err?.code) || (!err?.status && /fetch|network|timeout|unreachable|failed/i.test(message));
        if (network && await _pinCheckOk(digits)) {
          APP.toast?.('Server ला पोहोचता आलं नाही — फक्त या साधनावरचा data उघडला', 'info');
        } else {
          _showPinError(message || 'PIN check failed');
          return;
        }
      }
    } else {
      if (!(await _pinCheckOk(digits))) {
        _showPinError('Offline: आधी एकदा internet वर login करा, किंवा PIN चुकीचा आहे.');
        return;
      }
      APP.toast?.('Offline — फक्त या साधनावरचा data उघडला', 'info');
    }

    _pinForOtp = '';
    _unlocked = true;
    $('admin-pin-gate')?.classList.add('hidden');
    $('admin-content')?.classList.remove('hidden');
    await _loadAdminContent();
    _restoreSpot();   // after a reload: the tab that was open
  }

  function _initPinInputs() {
    const all = [...document.querySelectorAll('.pin-digit')];
    all.forEach((inp, i) => {
      inp.addEventListener('input', () => {
        inp.value = inp.value.replace(/\D/, '');
        if (inp.value && i < all.length - 1) all[i + 1].focus();
        if (all.every(d => d.value)) _checkPin();   // all 6 digits typed
      });
      inp.addEventListener('keydown', e => {
        if (e.key === 'Backspace' && !inp.value && i > 0) all[i - 1].focus();
        if (e.key === 'Enter') _checkPin();             // a 4-digit PIN (until it is changed to 6)
      });
    });
    $('admin-pin-go')?.addEventListener('click', () => _checkPin());
    $('admin-otp-step')?.addEventListener('submit', e => {
      e.preventDefault();
      const v = String($('admin-otp-input')?.value || '').trim();
      if (!v) return;
      _checkPin({ ...(_otpBackup ? { recovery: v } : { otp: v.replace(/\D/g, '') }), remember: !!$('admin-otp-remember')?.checked });
    });
    $('admin-otp-input')?.addEventListener('input', e => {
      if (!_otpBackup && /^\d{6}$/.test(e.target.value.trim())) $('admin-otp-step').requestSubmit?.();
    });
    $('admin-otp-backup')?.addEventListener('click', () => { _setOtpMode(!_otpBackup); $('admin-otp-input').value = ''; $('admin-otp-input').focus(); });
    $('admin-otp-back')?.addEventListener('click', () => { $('pin-error')?.classList.add('hidden'); _showPinStep(); });
    // the admin's login ran out (12 h) and the PIN is not kept: the PIN screen again
    const _loginAgain = () => {
      if (!_unlocked) return;
      APP.toast?.('🔐 Admin login संपलं — PIN पुन्हा टाका', 'info');
      open();
    };
    window.addEventListener('tb-admin-login-needed', _loginAgain);
    // the server refused the admin login (ran out / signed out elsewhere) and it could not be renewed
    window.addEventListener('teachingboard:unauthorized', () => { if (!API.getAdminToken?.()) _loginAgain(); });
    // an old copy of the PIN kept by earlier versions is removed
    DB.getSetting('admin_pin', '').then(p => { if (p) DB.setSetting('admin_pin', '').catch(() => {}); }).catch(() => {});
  }

  function _loadScript(src, globalName) {
    if (globalName && window[globalName]) return Promise.resolve(window[globalName]);
    if (SCRIPT_LOADERS.has(src)) return SCRIPT_LOADERS.get(src);

    const loader = new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) {
        existing.addEventListener('load', () => resolve(globalName ? window[globalName] : true), { once: true });
        existing.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), { once: true });
        return;
      }

      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = () => resolve(globalName ? window[globalName] : true);
      script.onerror = () => reject(new Error(`Failed to load ${src}`));
      document.head.appendChild(script);
    });

    SCRIPT_LOADERS.set(src, loader);
    return loader;
  }

  function _ensureJSZip() {
    return _loadScript(JSZIP_CDN, 'JSZip');
  }

  function _ensureQRCode() {
    return _loadScript(QRCODE_CDN, 'QRCode');
  }

  // ════════════════════════
  // LOAD ADMIN CONTENT
  // ════════════════════════

  async function _loadAdminContent() {
    const savedApiUrl = await DB.getSetting('api_url', API.DEFAULT_API_URL);
    try { API.setApiUrl(savedApiUrl || API.DEFAULT_API_URL); } catch {}

    // If online, fetch questions + batch hierarchy from backend
    if (navigator.onLine && API.getAdminToken()) {
      await Promise.allSettled([
        SYNC.adminSyncQuestions ? SYNC.adminSyncQuestions() : API.syncServerQuestions(),   // only if they changed (audit 2026-11-27)
        API.syncServerBatches(),
      ]);
    }

    await DB.syncHierarchyFromExisting?.();
    _questionBankLimit = QUESTION_BANK_PAGE_SIZE;
    await Promise.all([
      _loadBatchOptions(),
      loadQuestionBank({ resetLimit: true }),
      _loadLessonAdmin(),
      _loadBatchAdmin(),
      _loadSubjectAdmin(),
      _loadChapterAdmin(),
      _renderStudentBatchOptions(),
      _loadStudentsAdmin(),
      _loadTeachersAdmin(),
      _loadParentsAdmin(),
      _loadVersionsAdmin(),
      _loadSettings(),
      loadQuizList(),
    ]);
    _resetStudentForm();
    _resetTeacherForm();
    _resetParentForm();
    APP.renderDashboardStats?.();
    _loadDashboard().catch(err => console.warn('_loadDashboard failed', err));
  }

  // ════════════════════════
  // TABS
  // ════════════════════════

  function _initTabs() {
    document.querySelectorAll('.atab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.atab').forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        document.querySelectorAll('.atab-content').forEach(t => {
          t.classList.add('hidden');
          t.classList.remove('active');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        const content = $('atab-' + tab.dataset.tab);
        if (content) { content.classList.remove('hidden'); content.classList.add('active'); }
        if (tab.dataset.tab === 'words')       _loadWordBank();
        if (tab.dataset.tab === 'sync')        { _loadGuestFunnel(); _loadExamDates(); _loadWeekly(); _loadFreeLinkClasses(); _loadOfferSettings(); }
        if (tab.dataset.tab === 'ads')         window.AD_STUDIO?.init();
        if (tab.dataset.tab === 'site')        window.SITE_ADMIN?.init();
        if (tab.dataset.tab === 'jobs')        window.JOBS_ADMIN?.init();
        if (tab.dataset.tab === 'crm')         window.CRM_ADMIN?.init();
        if (tab.dataset.tab === 'word-tests')  window.WORD_TEST_BUILDER?.onTabActivated();
        if (tab.dataset.tab === 'notes')       window.NOTES_MANAGER?.init();
        if (tab.dataset.tab === 'concepts')    window.CONCEPT_MANAGER?.init();
        if (tab.dataset.tab === 'exercise')    window.EXERCISE_MANAGER?.init();
        if (tab.dataset.tab === 'passages')    window.PASSAGE_BLOCK_ADMIN?.init();
        if (tab.dataset.tab === 'papers')      window.PAPER_BUILDER?.init();
        if (tab.dataset.tab === 'books')       window.BOOKS_MANAGER?.init();
        if (tab.dataset.tab === 'pricing')     window.BATCH_PRICING?.init();
        if (tab.dataset.tab === 'partners')    { window.PARTNERS_ADMIN?.init(); window.SHOPS_ADMIN?.init(); }
        if (tab.dataset.tab === 'settlement')  window.SETTLEMENT_ADMIN?.init();
        if (tab.dataset.tab === 'usage')       window.USAGE_ADMIN?.init();
        if (tab.dataset.tab === 'help')        window.HELP_ADMIN?.init();
        if (tab.dataset.tab === 'qreports')    window.QREPORTS_ADMIN?.init();
        if (tab.dataset.tab === 'notify')      window.NOTIFY_ADMIN?.init();
        if (tab.dataset.tab === 'youtube-teachers') {
          window.TEACHER_VIDEOS_ADMIN?.init();
          // the old (closed) YouTube-partner screens load only when that fold is opened
          const old = document.getElementById('ytt-old');
          if (old && !old.dataset.bound) { old.dataset.bound = '1'; old.addEventListener('toggle', () => { if (old.open) window.YOUTUBE_TEACHER_ADMIN?.init(); }); }
        }
        if (tab.dataset.tab === 'banners')     window.BANNER_ADMIN?.init();
        if (tab.dataset.tab === 'dashboard')   _loadDashboard();
      });
    });
  }

  // ════════════════════════
  // BATCH OPTIONS (selects)
  // ════════════════════════

  async function _loadBatchOptions() {
    const batches = await DB.getAllBatches();
    const batchOptions = batches.map(batch => ({
      value: batch.name,
      label: `${batch.icon || ''} ${batch.name}`.trim(),
    }));
    const selectConfigs = [
      { id: 'admin-batch-filter', placeholder: 'All Classes' },
      { id: 'import-batch', placeholder: 'Select Class' },
      { id: 'bulk-batch', placeholder: 'Select Class' },
      { id: 'qe-batch', placeholder: 'Select Class' },
      { id: 'class-subject-batch', placeholder: 'Select Class' },
      { id: 'class-chapter-batch', placeholder: 'Select Class' },
      { id: 'words-filter-batch', placeholder: 'All Batches' },
      { id: 'word-bulk-batch',    placeholder: 'Select Batch' },
      { id: 'we-batch',           placeholder: 'Select Batch' },
      { id: 'nm-filter-batch',    placeholder: 'All Batches' },
      { id: 'nm-upload-batch',    placeholder: 'Select Batch' },
    ];

    selectConfigs.forEach(({ id, placeholder }) => {
      _setSelectOptions($(id), batchOptions, placeholder);
    });

    const defaultBatch = $('class-subject-batch')?.value || $('class-chapter-batch')?.value || batchOptions[0]?.value || '';
    if ($('class-subject-batch') && !$('class-subject-batch').value && defaultBatch) {
      $('class-subject-batch').value = defaultBatch;
    }
    if ($('class-chapter-batch') && !$('class-chapter-batch').value && defaultBatch) {
      $('class-chapter-batch').value = defaultBatch;
    }

    await Promise.all([
      _refreshFormHierarchy({ batchId: 'qe-batch', subjectId: 'qe-subject', chapterId: 'qe-chapter' }),
      _refreshFormHierarchy({ batchId: 'import-batch', subjectId: 'import-subject', chapterId: 'import-chapter' }),
      _refreshFormHierarchy({ batchId: 'bulk-batch', subjectId: 'bulk-subject', chapterId: 'bulk-chapter' }),
      _refreshFormHierarchy({
        batchId: 'class-chapter-batch',
        subjectId: 'class-chapter-subject',
        chapterId: null,
        chapterPlaceholder: 'Select Chapter',
      }),
    ]);
    await _renderStudentBatchOptions();
  }

  function _setSelectOptions(select, options, placeholder) {
    if (!select) return;
    const currentValue = select.value;
    select.innerHTML = '';

    const base = document.createElement('option');
    base.value = '';
    base.textContent = placeholder;
    select.appendChild(base);

    options.forEach(optionValue => {
      const value = typeof optionValue === 'object' ? optionValue.value : optionValue;
      const label = typeof optionValue === 'object' ? (optionValue.label || optionValue.value) : optionValue;
      const option = document.createElement('option');
      option.value = value;
      option.textContent = label;
      select.appendChild(option);
    });

    const values = options.map(optionValue => (
      typeof optionValue === 'object' ? optionValue.value : optionValue
    ));
    select.value = values.includes(currentValue) ? currentValue : '';
  }

  async function _refreshFormHierarchy({
    batchId,
    subjectId,
    chapterId,
    subjectValue,
    chapterValue,
    subjectPlaceholder = 'Select Subject',
    chapterPlaceholder = 'Select Chapter',
  }) {
    const batch = $(batchId)?.value || '';
    const subjectSelect = $(subjectId);
    const chapterSelect = chapterId ? $(chapterId) : null;

    const subjects = batch
      ? (await DB.getSubjectsByBatch(batch)).map(item => item.name)
      : [];
    _setSelectOptions(subjectSelect, subjects, subjectPlaceholder);
    if (subjectSelect) {
      const nextSubject = subjectValue ?? subjectSelect.value;
      subjectSelect.value = subjects.includes(nextSubject) ? nextSubject : '';
    }

    if (!chapterSelect) return;

    const subject = subjectSelect?.value || subjectValue || '';
    const chapters = (batch && subject)
      ? (await DB.getChaptersByBatchSubject(batch, subject)).map(item => item.name)
      : [];
    _setSelectOptions(chapterSelect, chapters, chapterPlaceholder);
    const nextChapter = chapterValue ?? chapterSelect.value;
    chapterSelect.value = chapters.includes(nextChapter) ? nextChapter : '';
  }

  function _countPublishedQuizzes(batch, subject, chapter) {
    return DB.getAllQuizzes().then(quizzes =>
      quizzes.filter(quiz =>
        quiz.status === 'published' &&
        (!batch || quiz.batch === batch) &&
        (!subject || quiz.subject === subject) &&
        (!chapter || quiz.chapter === chapter)
      ).length
    );
  }

  async function _loadSubjectAdmin() {
    const batch = $('class-subject-batch')?.value || '';
    const list = $('subject-admin-list');
    if (!list) return;

    if (!batch) {
      list.innerHTML = '<p class="empty-hint">Select a class to manage subjects.</p>';
      return;
    }

    const subjects = await DB.getSubjectsByBatch(batch);
    if (!subjects.length) {
      list.innerHTML = '<p class="empty-hint">No subjects yet for this class.</p>';
      return;
    }

    list.innerHTML = '';
    const fragment = document.createDocumentFragment();
    for (const subject of subjects) {
      const chapters = await DB.getChaptersByBatchSubject(batch, subject.name);
      const item = document.createElement('div');
      item.className = 'batch-admin-item';
      item.innerHTML = `
        <div>
          <div class="batch-admin-name">${_escHtml(subject.name)}</div>
          <div class="batch-admin-meta">${chapters.length} chapter${chapters.length === 1 ? '' : 's'}</div>
        </div>
        <div class="batch-admin-actions">
          <button class="admin-btn-secondary" data-action="use">Use</button>
          <button class="admin-btn-secondary" data-action="edit">Edit</button>
          <button class="admin-btn-danger" data-action="delete">Delete</button>
        </div>
      `;
      item.querySelector('[data-action="use"]').addEventListener('click', async () => {
        if ($('class-chapter-batch')) $('class-chapter-batch').value = batch;
        await _refreshFormHierarchy({
          batchId: 'class-chapter-batch',
          subjectId: 'class-chapter-subject',
          chapterId: null,
        });
        if ($('class-chapter-subject')) $('class-chapter-subject').value = subject.name;
        await _loadChapterAdmin();
      });
      item.querySelector('[data-action="edit"]').addEventListener('click', async () => {
        const newName = await APP.promptAsync(`"${subject.name}" चे नवीन नाव:`, 'text', subject.name);
        if (!newName || newName.trim() === subject.name) return;
        const trimmed = newName.trim();
        // Real bug found live: local rename used to happen BEFORE the
        // (slow, awaited-elsewhere) server call finished. Any background
        // batch-sync (syncServerBatches, e.g. from just switching tabs)
        // landing in that window would still see the server's not-yet-
        // renamed data, and since the local record had already moved to
        // the new name, that stale fetch found no local match for the OLD
        // name and created a brand-new duplicate entry for it — "editing a
        // subject leaves the old one behind AND creates a new one". Doing
        // the server call FIRST (and only touching local state once it's
        // confirmed done) closes that window — a concurrent sync can only
        // ever see the same, already-consistent state.
        if (navigator.onLine) {
          try {
            await API.renameCatalogSubject(batch, subject.name, trimmed);
          } catch (err) {
            APP.toast(`Server rename Failed: ${err.message}`, 'error');
            return;
          }
        }
        await DB.saveBatchSubject({ ...subject, batch, name: trimmed });
        await Promise.all([_loadSubjectAdmin(), _loadChapterAdmin(), _loadBatchOptions()]);
        APP.toast(`✅ "${subject.name}" → "${trimmed}" rename झाला`, 'success');
      });
      item.querySelector('[data-action="delete"]').addEventListener('click', async () => {
        if (!await APP.confirmAsync(`Delete subject "${subject.name}" from "${batch}"?`)) return;
        await DB.deleteBatchSubject(subject.id);
        await Promise.all([
          _loadSubjectAdmin(),
          _loadChapterAdmin(),
          _loadBatchOptions(),
        ]);
        if (navigator.onLine) API.deleteCatalogSubject(batch, subject.name).catch(() => {});
      });
      fragment.appendChild(item);
    }
    list.appendChild(fragment);
  }

  let _chapterOrderDirty = false;
  let _chapterDragEl = null, _chapterDragIdx = null, _chapterDragStartY = 0, _chapterDragCurrentY = 0, _chapterRowHeight = 0;
  // If a drag is interrupted (pointerup never fires — lost pointer capture,
  // app backgrounded mid-touch, etc.) before the next _loadChapterAdmin()
  // call, its document-level pointermove/up listeners would otherwise never
  // be removed (each render's handlers are fresh closures, so a later call
  // can't reference an earlier call's listener functions to remove them).
  let _chapterDragCleanup = null;

  async function _loadChapterAdmin() {
    _chapterDragCleanup?.();
    _chapterDragCleanup = null;

    const batch = $('class-chapter-batch')?.value || '';
    const subject = $('class-chapter-subject')?.value || '';
    const list = $('chapter-admin-list');
    if (!list) return;

    _chapterOrderDirty = false;

    if (!batch) {
      list.innerHTML = '<p class="empty-hint">Select a class to manage chapters.</p>';
      return;
    }
    if (!subject) {
      list.innerHTML = '<p class="empty-hint">Select a subject to manage chapters.</p>';
      return;
    }

    const chapters = await DB.getChaptersByBatchSubject(batch, subject);
    if (!chapters.length) {
      list.innerHTML = '<p class="empty-hint">No chapters yet for this subject.</p>';
      return;
    }

    const quizCounts = await Promise.all(
      chapters.map(chapter => _countPublishedQuizzes(batch, subject, chapter.name))
    );

    // Free/Paid state comes from the server (first chapter is always free;
    // an admin can flag more). Offline or unknown = no badge, toggle still shown.
    const accessByName = new Map();
    if (navigator.onLine) {
      try {
        (await API.fetchChapterOrder(batch, subject)).forEach(c => accessByName.set(c.name, c));
      } catch { /* badge just stays hidden */ }
    }

    list.innerHTML = `
      <p class="chapter-order-hint">⠿ चिन्ह धरून वर-खाली ओढा, किंवा बाणांनी क्रम बदला — विद्यार्थ्यांना पुस्तकाच्याच क्रमाने chapters दिसतील.</p>
      <div class="chapter-admin-list-inner" id="chapter-admin-list-inner"></div>
      <div class="chapter-order-save-row">
        <button class="admin-btn-primary" id="chapter-order-save" disabled>क्रम जतन करा (Save Order)</button>
        <span class="chapter-order-status" id="chapter-order-status"></span>
      </div>
    `;

    const inner = list.querySelector('#chapter-admin-list-inner');

    const render = () => {
      inner.innerHTML = '';
      const fragment = document.createDocumentFragment();
      chapters.forEach((chapter, idx) => {
        const quizCount = quizCounts[idx];
        const access = accessByName.get(chapter.name);
        const autoFree = !!access && access.free && !access.is_free;
        const flaggedFree = !!access && access.is_free;
        const freeBadge = autoFree ? '🔓 Free (automatic)' : flaggedFree ? '🔓 Free' : access ? '🔒 Paid' : '—';
        const freeToggle = autoFree
          ? ''
          : `<button class="admin-btn-secondary" data-action="free">${flaggedFree ? '🔒 Make paid' : '🔓 Make free'}</button>`;
        const item = document.createElement('div');
        item.className = 'chapter-admin-item';
        item.dataset.idx = idx;
        item.dataset.id = chapter.id;
        item.innerHTML = `
          <span class="chapter-drag-handle">⠿</span>
          <span class="chapter-seq-num">${idx + 1}</span>
          <div class="chapter-admin-info">
            <div class="chapter-admin-name">${_escHtml(chapter.name)}</div>
            <div class="chapter-admin-meta">${quizCount} published test${quizCount === 1 ? '' : 's'} · ${freeBadge}</div>
          </div>
          <div class="chapter-admin-actions">
            ${freeToggle}
            <button class="chapter-arrow-btn" data-action="up" ${idx === 0 ? 'disabled' : ''} title="Move up">↑</button>
            <button class="chapter-arrow-btn" data-action="down" ${idx === chapters.length - 1 ? 'disabled' : ''} title="Move down">↓</button>
            <button class="admin-btn-secondary" data-action="edit">Edit</button>
            <button class="admin-btn-danger" data-action="delete">Delete</button>
          </div>
        `;
        item.querySelector('[data-action="edit"]').addEventListener('click', async () => {
          const newName = await APP.promptAsync(`"${chapter.name}" चे नवीन नाव:`, 'text', chapter.name);
          if (!newName || newName.trim() === chapter.name) return;
          const trimmed = newName.trim();
          // Server first, local after — same race-condition fix as the
          // Subject edit handler above (see its own comment for the
          // exact mechanism: a background sync landing between an
          // optimistic local rename and the still-in-flight server call
          // could resurrect the old name as a duplicate).
          if (navigator.onLine) {
            try {
              await API.renameCatalogChapter(batch, subject, chapter.name, trimmed);
            } catch (err) {
              APP.toast(`Server rename Failed: ${err.message}`, 'error');
              return;
            }
          }
          await DB.saveSubjectChapter({ ...chapter, batch, subject, name: trimmed });
          await Promise.all([_loadChapterAdmin(), _loadBatchOptions()]);
          APP.toast(`✅ "${chapter.name}" → "${trimmed}" rename झाला`, 'success');
        });
        item.querySelector('[data-action="delete"]').addEventListener('click', async () => {
          if (!await APP.confirmAsync(`Delete chapter "${chapter.name}" from "${subject}"?`)) return;
          await DB.deleteSubjectChapter(chapter.id);
          await Promise.all([
            _loadChapterAdmin(),
            _loadBatchOptions(),
          ]);
          if (navigator.onLine) API.deleteCatalogChapter(batch, subject, chapter.name).catch(() => {});
        });
        item.querySelector('[data-action="free"]')?.addEventListener('click', async () => {
          try {
            await API.setChapterFree(batch, subject, chapter.name, !flaggedFree);
            APP.toast(flaggedFree ? `🔒 "${chapter.name}" is now Paid` : `🔓 "${chapter.name}" is now Free`, 'success');
            await _loadChapterAdmin();
          } catch (err) {
            APP.toast(`Failed: ${err.message}`, 'error');
          }
        });
        item.querySelector('[data-action="up"]')?.addEventListener('click', () => moveChapter(idx, -1));
        item.querySelector('[data-action="down"]')?.addEventListener('click', () => moveChapter(idx, 1));
        item.querySelector('.chapter-drag-handle').addEventListener('pointerdown', onChapterDragStart);
        fragment.appendChild(item);
      });
      inner.appendChild(fragment);
    };

    const markDirty = () => {
      _chapterOrderDirty = true;
      const saveBtn = $('chapter-order-save');
      if (saveBtn) saveBtn.disabled = false;
      const status = $('chapter-order-status');
      if (status) { status.textContent = ''; status.classList.remove('saved'); }
    };

    function moveChapter(idx, dir) {
      const target = idx + dir;
      if (target < 0 || target >= chapters.length) return;
      [chapters[idx], chapters[target]] = [chapters[target], chapters[idx]];
      markDirty();
      render();
    }

    function onChapterDragStart(e) {
      const row = e.target.closest('.chapter-admin-item');
      if (!row) return;
      _chapterDragEl = row;
      _chapterDragIdx = parseInt(row.dataset.idx, 10);
      _chapterDragStartY = e.clientY;
      _chapterRowHeight = row.offsetHeight + 8;
      row.classList.add('dragging');
      document.addEventListener('pointermove', onChapterDragMove);
      document.addEventListener('pointerup', onChapterDragEnd);
      _chapterDragCleanup = () => {
        document.removeEventListener('pointermove', onChapterDragMove);
        document.removeEventListener('pointerup', onChapterDragEnd);
        row.classList.remove('dragging');
      };
    }

    function onChapterDragMove(e) {
      if (!_chapterDragEl) return;
      _chapterDragCurrentY = e.clientY;
      const delta = _chapterDragCurrentY - _chapterDragStartY;
      _chapterDragEl.style.transform = `translateY(${delta}px)`;
      const shift = Math.round(delta / _chapterRowHeight);
      const newIdx = Math.min(Math.max(_chapterDragIdx + shift, 0), chapters.length - 1);
      inner.querySelectorAll('.chapter-admin-item').forEach(r => r.classList.remove('drop-target'));
      if (newIdx !== _chapterDragIdx) {
        const rows = [...inner.querySelectorAll('.chapter-admin-item')];
        rows[newIdx]?.classList.add('drop-target');
      }
    }

    function onChapterDragEnd() {
      if (!_chapterDragEl) return;
      const delta = _chapterDragCurrentY - _chapterDragStartY;
      const shift = Math.round(delta / _chapterRowHeight);
      const newIdx = Math.min(Math.max(_chapterDragIdx + shift, 0), chapters.length - 1);

      _chapterDragEl.classList.remove('dragging');
      _chapterDragEl.style.transform = '';
      inner.querySelectorAll('.chapter-admin-item').forEach(r => r.classList.remove('drop-target'));

      if (newIdx !== _chapterDragIdx) {
        const [moved] = chapters.splice(_chapterDragIdx, 1);
        chapters.splice(newIdx, 0, moved);
        markDirty();
      }
      render();

      _chapterDragEl = null; _chapterDragIdx = null;
      document.removeEventListener('pointermove', onChapterDragMove);
      document.removeEventListener('pointerup', onChapterDragEnd);
      _chapterDragCleanup = null;
    }

    render();

    $('chapter-order-save')?.addEventListener('click', async () => {
      const saveBtn = $('chapter-order-save');
      const status = $('chapter-order-status');
      saveBtn.disabled = true;
      const orderedIds = chapters.map(c => c.id);
      const orderedNames = chapters.map(c => c.name);
      await DB.reorderSubjectChapters(batch, subject, orderedIds);
      if (navigator.onLine) API.reorderCatalogChapters(batch, subject, orderedNames).catch(() => {});
      _chapterOrderDirty = false;
      if (status) {
        status.textContent = '✅ क्रम जतन झाला — student ला याच क्रमाने chapters दिसतील';
        status.classList.add('saved');
      }
    });
  }

  async function _addBatchSubject() {
    const batch = $('class-subject-batch')?.value || '';
    const name = $('class-subject-name')?.value.trim() || '';
    if (!batch || !name) {
      APP.toast('Select class and enter subject name', 'error');
      return;
    }

    await DB.saveBatchSubject({ batch, name });
    $('class-subject-name').value = '';
    await Promise.all([
      _loadSubjectAdmin(),
      _loadBatchOptions(),
    ]);
    // Sync to backend (silent fail if offline)
    if (navigator.onLine) API.addCatalogSubject(batch, name).catch(() => {});
    APP.toast(`Subject "${name}" added to ${batch}`, 'success');

    // Word Editor's subject dropdowns only refresh on their own batch
    // <select>'s change event — if that batch is already selected there
    // (a different tab), a newly added subject would otherwise never show
    // up until the batch is deselected and reselected.
    for (const [batchSelId, subjectSelId] of [['we-batch', 'we-subject'], ['word-bulk-batch', 'word-bulk-subject']]) {
      const batchSel = $(batchSelId);
      if (batchSel?.value === batch) {
        const subjects = (await DB.getSubjectsByBatch(batch)).map(s => s.name);
        _setSelectOptions($(subjectSelId), subjects, 'Select Subject');
      }
    }
  }

  async function _addSubjectChapter() {
    const batch = $('class-chapter-batch')?.value || '';
    const subject = $('class-chapter-subject')?.value || '';
    const name = $('class-chapter-name')?.value.trim() || '';
    if (!batch || !subject || !name) {
      APP.toast('Select class, subject, and chapter name', 'error');
      return;
    }

    await DB.saveSubjectChapter({ batch, subject, name });
    $('class-chapter-name').value = '';
    await Promise.all([
      _loadChapterAdmin(),
      _loadBatchOptions(),
    ]);
    // Sync to backend (silent fail if offline)
    if (navigator.onLine) API.addCatalogChapter(batch, subject, name).catch(() => {});
    APP.toast(`Chapter "${name}" added to ${subject}`, 'success');
  }

  function _refreshQuestionFilterOptions(allQuestions, { batch, subject }) {
    const subjects = [...new Set(
      allQuestions
        .filter(q => !batch || q.batch === batch)
        .map(q => q.subject)
        .filter(Boolean)
    )].sort((a, b) => a.localeCompare(b));

    const chapters = [...new Set(
      allQuestions
        .filter(q => (!batch || q.batch === batch) && (!subject || q.subject === subject))
        .map(q => q.chapter)
        .filter(Boolean)
    )].sort((a, b) => a.localeCompare(b));

    _setSelectOptions($('admin-subject-filter'), subjects, 'All Subjects');
    _setSelectOptions($('admin-chapter-filter'), chapters, 'All Chapters');
  }

  // ════════════════════════
  // QUESTION BANK
  // ════════════════════════

  async function loadQuestionBank({ resetLimit = false } = {}) {
    if (resetLimit) _questionBankLimit = QUESTION_BANK_PAGE_SIZE;

    const all     = await DB.getAllQuestions();
    const batch   = $('admin-batch-filter')?.value   || '';
    let subject = $('admin-subject-filter')?.value || '';
    let chapter = $('admin-chapter-filter')?.value || '';
    const search  = ($('admin-search-filter')?.value || '').trim().toLowerCase();

    _refreshQuestionFilterOptions(all, { batch, subject });
    subject = $('admin-subject-filter')?.value || '';
    chapter = $('admin-chapter-filter')?.value || '';

    let filtered = all;
    if (batch)   filtered = filtered.filter(q => q.batch   === batch);
    if (subject) filtered = filtered.filter(q => q.subject === subject);
    if (chapter) filtered = filtered.filter(q => q.chapter === chapter);
    if (search) {
      filtered = filtered.filter(q => {
        const haystack = [
          q.question,
          q.batch,
          q.subject,
          q.chapter,
          q.difficulty,
          q.type,
          ...(q.tags || []),
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return haystack.includes(search);
      });
    }
    filtered = [...filtered].sort((a, b) => (b.updated_at || 0) - (a.updated_at || 0));

    const visible = filtered.slice(0, _questionBankLimit);
    const list = $('q-bank-list');
    const summary = $('q-bank-summary');
    const loadMoreBtn = $('btn-q-bank-more');
    if (!list) return;
    list.innerHTML = '';

    if (summary) {
      summary.textContent = filtered.length > visible.length
        ? `Showing ${visible.length} of ${filtered.length} questions`
        : `${filtered.length} question${filtered.length === 1 ? '' : 's'}`;
    }
    if (loadMoreBtn) {
      loadMoreBtn.classList.toggle('hidden', visible.length >= filtered.length);
      if (visible.length < filtered.length) {
        loadMoreBtn.textContent = `Show ${Math.min(QUESTION_BANK_PAGE_SIZE, filtered.length - visible.length)} More`;
      }
    }

    if (!filtered.length) {
      list.innerHTML = '<p class="empty-hint">No questions found</p>';
      return;
    }

    const fragment = document.createDocumentFragment();
    visible.forEach(q => {
      const item = document.createElement('div');
      item.className = 'qb-item' + ((q.weak_count >= 2 || q.flagged) ? ' weak-flag' : '');
      item.innerHTML = `
        <div class="qb-info">
          <div class="qb-text">${_escHtml(_questionSummary(q, 140))}</div>
          <div class="qb-meta">${q.batch} › ${q.subject} › ${q.chapter} · ${(q.type || 'MCQ').toUpperCase()}</div>
        </div>
        <div class="qb-badges">
          ${q.difficulty ? `<span class="qb-badge ${q.difficulty}">${q.difficulty}</span>` : ''}
          ${(q.weak_count >= 2 || q.flagged) ? '<span class="qb-badge weak">🚩 weak</span>' : ''}
          <button class="qb-edit-btn" data-id="${q.q_id}" aria-label="Edit question">✏️</button>
          <button class="qb-del-btn"  data-id="${q.q_id}" aria-label="Delete question">🗑️</button>
        </div>
      `;
      item.querySelector('.qb-edit-btn').addEventListener('click', e => {
        e.stopPropagation();
        _openQEditor(q);
      });
      item.querySelector('.qb-del-btn').addEventListener('click', async e => {
        e.stopPropagation();
        if (!await APP.confirmAsync(`Delete: "${_questionSummary(q, 60)}"?`)) return;
        if (q.backend_id) {
          try { await API.deleteQuestion(q.backend_id); } catch {}
        }
        await DB.deleteQuestion(q.q_id);
        await loadQuestionBank({ resetLimit: true });
        APP.toast('Question deleted', 'info');
        APP.refreshHome();
      });
      fragment.appendChild(item);
    });
    list.appendChild(fragment);
    // Render math symbols in question list (KaTeX)
    if (window.MATH) MATH.renderElement(list);
  }

  // ════════════════════════
  // QUESTION EDITOR
  // ════════════════════════

  async function _openQEditor(q = null) {
    _editingQId = q?.q_id || null;
    _setText('qedit-title', q ? 'Edit Question' : 'Add Question');
    $('btn-qe-delete')?.classList.toggle('hidden', !q);

    if (q) {
      _setValue('qe-batch', q.batch || '');
      await _refreshFormHierarchy({
        batchId: 'qe-batch',
        subjectId: 'qe-subject',
        chapterId: 'qe-chapter',
        subjectValue: q.subject || '',
        chapterValue: q.chapter || '',
      });
      _setValue('qe-type', q.type || 'mcq');
      _setValue('qe-difficulty', q.difficulty || 'medium');
      _setValue('qe-question', q.question || '');
      _setValue('qe-image', q.image || '');
      _setValue('qe-a', q.options?.A || '');
      _setValue('qe-b', q.options?.B || '');
      _setValue('qe-c', q.options?.C || '');
      _setValue('qe-d', q.options?.D || '');
      _setValue('qe-a-image', q.option_images?.A || '');
      _setValue('qe-b-image', q.option_images?.B || '');
      _setValue('qe-c-image', q.option_images?.C || '');
      _setValue('qe-d-image', q.option_images?.D || '');
      _setValue('qe-answer', q.type === 'mcq' ? (q.answer || 'A') : 'A');
      _setValue('qe-fib-answer', q.type === 'fib' ? (q.answer || '') : '');
      if ($('qe-tf-answer')) _setValue('qe-tf-answer', q.type === 'tf' ? (q.answer || 'True') : 'True');
      _setValue('qe-tags', (q.tags || []).join(', '));
    } else {
      $('qedit-overlay')?.querySelectorAll('input,textarea,select').forEach(el => {
        if (el.tagName === 'SELECT') el.selectedIndex = 0;
        else el.value = '';
      });
      await _refreshFormHierarchy({
        batchId: 'qe-batch',
        subjectId: 'qe-subject',
        chapterId: 'qe-chapter',
      });
    }

    _updateQETypeView();
    _updateQEPreview();
    $('qedit-overlay')?.classList.remove('hidden');
    $('qe-question')?.focus();
  }

  function _updateQETypeView() {
    const type = $('qe-type').value;
    $('qe-mcq-opts')?.classList.toggle('hidden', type !== 'mcq');
    $('qe-fib-opts')?.classList.toggle('hidden', type !== 'fib');
    $('qe-tf-opts')?.classList.toggle('hidden', type !== 'tf');
  }

  function _updateQEPreview() {
    const qEl   = $('qe-preview-q');
    const optsEl = $('qe-preview-opts');
    const box   = $('qe-preview-box');
    if (!qEl || !optsEl || !box) return;

    const qText = ($('qe-question')?.value || '').trim();
    const type  = $('qe-type')?.value || 'mcq';

    qEl.textContent = qText || '(question text येथे दिसेल…)';
    qEl.classList.toggle('qe-preview-placeholder', !qText);

    if (type === 'mcq') {
      const opts = [
        { k: 'A', v: ($('qe-a')?.value || '').trim() },
        { k: 'B', v: ($('qe-b')?.value || '').trim() },
        { k: 'C', v: ($('qe-c')?.value || '').trim() },
        { k: 'D', v: ($('qe-d')?.value || '').trim() },
      ].filter(o => o.v);
      optsEl.innerHTML = opts.map(o =>
        `<div class="qe-prev-opt"><span class="qe-prev-key">${o.k})</span><span class="qe-prev-val"></span></div>`
      ).join('');
      // Set text via textContent to keep it XSS-safe, KaTeX will render in-place
      optsEl.querySelectorAll('.qe-prev-val').forEach((el, i) => {
        el.textContent = opts[i].v;
      });
    } else if (type === 'fib') {
      const ans = ($('qe-fib-answer')?.value || '').trim();
      optsEl.innerHTML = '';
      const d = document.createElement('div');
      d.className = 'qe-prev-opt';
      d.textContent = ans ? `Answer: ${ans}` : '';
      optsEl.appendChild(d);
    } else {
      optsEl.innerHTML = '<div class="qe-prev-opt">A) True &nbsp;&nbsp; B) False</div>';
    }

    if (window.MATH) MATH.renderElement(box);
  }

  function _validateQ(type, q) {
    if (!q.batch)    return 'Select a class / batch';
    if (!q.subject)  return 'Subject is required';
    if (!q.chapter)  return 'Chapter is required';
    if (!q.question && !q.image) return 'Question text or question image URL is required';

    if (type === 'mcq') {
      const populated = ['A', 'B', 'C', 'D'].filter(key =>
        _hasOptionContent(q.options?.[key], q.option_images?.[key])
      );
      if (populated.length < 2) return 'Add at least two MCQ options using text or image URL';
      if (!populated.includes(q.answer)) return 'Correct answer must point to an option with text or image';
    }

    if (type === 'fib' && !$('qe-fib-answer').value.trim()) {
      return 'Correct answer is required for Fill-in-the-Blank';
    }

    return null; // valid
  }

  async function _saveQEditor(event) {
    event?.preventDefault?.();
    const type = $('qe-type').value;
    const q = {
      q_id      : _editingQId || undefined,
      batch     : $('qe-batch').value,
      subject   : $('qe-subject').value,
      chapter   : $('qe-chapter').value,
      type,
      difficulty: $('qe-difficulty').value,
      question  : $('qe-question').value.trim(),
      image     : _cleanUrl($('qe-image')?.value),
      tags      : $('qe-tags').value.split(',').map(t => t.trim()).filter(Boolean),
    };

    if (type === 'mcq') {
      q.options = {
        A: $('qe-a').value.trim(),
        B: $('qe-b').value.trim(),
        C: $('qe-c').value.trim(),
        D: $('qe-d').value.trim(),
      };
      q.option_images = {
        A: _cleanUrl($('qe-a-image')?.value),
        B: _cleanUrl($('qe-b-image')?.value),
        C: _cleanUrl($('qe-c-image')?.value),
        D: _cleanUrl($('qe-d-image')?.value),
      };
      q.answer = $('qe-answer').value;
    } else if (type === 'fib') {
      q.answer = $('qe-fib-answer').value.trim();
    } else if (type === 'tf') {
      q.answer  = $('qe-tf-answer')?.value || 'True';
      q.options = { A: 'True', B: 'False' };
    }

    const validationError = _validateQ(type, q);
    if (validationError) { APP.toast(validationError, 'error'); return; }

    let saved;
    try {
      saved = await DB.saveQuestion(q);
    } catch (err) {
      console.error('DB write failed:', err);
      APP.toast('Offline save failed', 'error');
      return;
    }

    // Sync to backend (non-blocking) — all question types
    try {
      const res = saved.backend_id
        ? await API.updateQuestion(saved.backend_id, saved)
        : await API.addQuestion(saved);
      const bid = res?.data?.id || res?.data?._id || res?.data?.q_id || saved.backend_id;
      if (bid) {
        saved.backend_id = bid;
        try { await DB.saveQuestion(saved); } catch (err) { console.error('DB write failed:', err); }
      }
      APP.toast('Question synced', 'info');
    } catch (err) {
      APP.toast('Saved locally — will sync when online', 'info');
    }

    $('qedit-overlay')?.classList.add('hidden');
    await loadQuestionBank({ resetLimit: true });
    APP.toast(I18N.t('save.success'), 'success');
    APP.refreshHome();
  }

  async function _deleteCurrentQ() {
    if (!_editingQId) return;
    if (!await APP.confirmAsync(I18N.t('delete.confirm'))) return;

    const all      = await DB.getAllQuestions();
    const existing = all.find(q => q.q_id === _editingQId);

    if (existing?.backend_id) {
      try { await API.deleteQuestion(existing.backend_id); } catch {}
    }

    await DB.deleteQuestion(_editingQId);
    $('qedit-overlay')?.classList.add('hidden');
    await loadQuestionBank({ resetLimit: true });
    APP.toast('Question deleted', 'info');
    APP.refreshHome();
  }

  // ════════════════════════
  // LESSON ADMIN
  // ════════════════════════

  async function _loadLessonAdmin() {
    if (navigator.onLine) {
      try { await API.syncServerLessons(); } catch {}
    }
    const lessons = await DB.getAllLessons();
    const list    = $('lesson-admin-list');
    if (!list) return;

    list.innerHTML = '';
    if (!lessons.length) {
      list.innerHTML = '<p class="lesson-card-empty">No lessons yet.</p>'; return;
    }

    lessons.forEach(lesson => {
      const item = document.createElement('div');
      item.className = 'lesson-admin-item';
      const bodyStr  = _lessonBodyStr(lesson.content);
      item.innerHTML = `
        <div class="lesson-admin-header">
          <div>
            <div class="lesson-admin-title">${_escHtml(lesson.title || 'Untitled')}</div>
            <div class="lesson-admin-meta">Updated ${lesson.updated_at
              ? new Date(lesson.updated_at).toLocaleString() : 'now'}</div>
          </div>
          <div class="lesson-admin-actions">
            <button class="admin-btn-secondary" data-action="edit"   data-id="${lesson.id}">Edit</button>
            <button class="admin-btn-danger"    data-action="delete" data-id="${lesson.id}">Delete</button>
          </div>
        </div>
        <div class="lesson-admin-body">${_escHtml(bodyStr)}</div>
      `;
      item.querySelector('[data-action="edit"]').addEventListener('click', () => _editLesson(lesson));
      item.querySelector('[data-action="delete"]').addEventListener('click', () => _deleteLessonItem(lesson));
      list.appendChild(item);
    });
  }

  function _editLesson(lesson) {
    $('lesson-id').value    = lesson.id  || '';
    $('lesson-title').value = lesson.title || '';
    $('lesson-body').value  = _lessonBodyStr(lesson.content);
    $('btn-cancel-lesson')?.classList.remove('hidden');
    $('lesson-title').focus();
  }

  function _resetLessonEditor() {
    $('lesson-id').value    = '';
    $('lesson-title').value = '';
    $('lesson-body').value  = '';
    $('btn-cancel-lesson')?.classList.add('hidden');
  }

  async function _saveLessonItem() {
    const id    = $('lesson-id').value.trim() || null;
    const title = $('lesson-title').value.trim();
    const body  = $('lesson-body').value.trim();

    if (!title || !body) { APP.toast('Title and content required', 'error'); return; }

    const payload = { title, content: _parseLessonContent(body) };

    try {
      const res = id
        ? await API.updateLesson(id, payload)
        : await API.createLesson(payload);
      if (res?.data) await DB.saveLesson(res.data);
      else            await DB.saveLesson({ ...payload, ...(id ? { id } : {}) });
      _resetLessonEditor();
      await _loadLessonAdmin();
      APP.refreshHome();
      APP.toast(id ? 'Lesson updated' : 'Lesson saved', 'success');
    } catch (err) {
      // API unreachable — persist locally so work is never lost
      try {
        await DB.saveLesson({ ...payload, ...(id ? { id } : {}) });
        _resetLessonEditor();
        await _loadLessonAdmin();
        APP.refreshHome();
        APP.toast('Saved locally — will sync when online', 'info');
      } catch {
        APP.toast('Save failed: ' + err.message, 'error');
      }
    }
  }

  async function _deleteLessonItem(lesson) {
    if (!await APP.confirmAsync(`Delete lesson "${lesson.title}"?`)) return;
    try {
      await API.deleteLesson(lesson.id);
      await DB.deleteLesson(lesson.id);
      await _loadLessonAdmin();
      APP.refreshHome();
      APP.toast('Lesson deleted', 'info');
    } catch (err) {
      APP.toast('Delete failed: ' + err.message, 'error');
    }
  }

  function _parseLessonContent(val) {
    const t = String(val || '').trim();
    if (!t) return { body: '' };
    if (t.startsWith('{') || t.startsWith('[')) {
      try { return JSON.parse(t); } catch {}
    }
    return { body: t };
  }

  function _lessonBodyStr(content) {
    if (!content)                       return '';
    if (typeof content === 'string')    return content;
    if (typeof content.body === 'string' && content.body.trim()) return content.body.trim();
    return JSON.stringify(content, null, 2);
  }

  function _escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // ════════════════════════
  // CSV IMPORT
  // ════════════════════════

  // ════════════════════════
  // SAMPLE CSV DOWNLOAD
  // ════════════════════════

  function _downloadSampleCSV() {
    const rows = [
      ['Question', 'A', 'B', 'C', 'D', 'Answer', 'Image', 'Difficulty', 'Type'],
      ['भारताची राजधानी कोणती आहे?', 'मुंबई', 'दिल्ली', 'पुणे', 'कोलकाता', 'B', '', 'easy', 'mcq'],
      ['पृथ्वी गोल आहे का?', 'True', 'False', '', '', 'A', '', 'easy', 'tf'],
      ['पाण्याचे रासायनिक सूत्र ___ आहे.', 'H2O', 'CO2', 'O2', 'N2', 'A', '', 'medium', 'mcq'],
      ['भारतात ___ राज्ये आहेत.', '28', '29', '30', '31', 'A', '', 'medium', 'fib'],
    ];
    const csv = rows.map(r => r.map(c => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'sample_questions.csv';
    a.click();
    APP.toast('Sample CSV downloaded', 'info');
  }

  // ════════════════════════
  // BULK PASTE IMPORT (AI format)
  // ════════════════════════

  async function _bulkImport() {
    const text    = $('bulk-paste-input')?.value?.trim() || '';
    const batch   = $('bulk-batch')?.value || '';
    const subject = $('bulk-subject')?.value || '';
    const chapter = $('bulk-chapter')?.value || '';
    const log     = $('bulk-import-log');

    if (!text) { APP.toast('AI output paste करा', 'error'); return; }
    if (!batch || !subject || !chapter) { APP.toast('Class, Subject, Chapter निवडा', 'error'); return; }

    log.innerHTML = 'Parsing…'; log.classList.add('visible');

    let parsed;
    try {
      parsed = PARSER.parse(text);
    } catch (err) {
      log.innerHTML = `<span class="log-error">Parse error: ${err.message}</span>`;
      APP.toast('Parse failed', 'error');
      return;
    }

    if (!parsed || parsed.length === 0) {
      log.innerHTML = '<span class="log-error">❌ कोणतेही questions सापडले नाहीत. Format तपासा.</span>';
      APP.toast('No questions found — check format', 'error');
      return;
    }

    log.innerHTML = `<span class="log-info">📋 ${parsed.length} questions सापडले. Saving…</span>`;

    let added = 0, failed = 0, syncOk = 0, syncFail = 0;
    for (const q of parsed) {
      const qObj = {
        batch, subject, chapter,
        question  : q.question,
        type      : q.type || 'mcq',
        options   : q.options || { A: '', B: '', C: '', D: '' },
        answer    : q.answer || 'A',
        difficulty: q.difficulty || 'medium',
        tags      : q.tags || [],
      };
      try {
        const saved = await DB.saveQuestion(qObj);
        added++;
        // Sync to backend immediately
        try {
          const res = await API.addQuestion(saved);
          const bid = res?.data?.id || res?.data?._id || res?.data?.q_id;
          if (bid) { saved.backend_id = bid; await DB.saveQuestion(saved); }
          syncOk++;
        } catch { syncFail++; }
      } catch { failed++; }
    }

    let html = `<span class="log-success">✅ Saved: ${added}${failed ? ` ❌ Failed: ${failed}` : ''}</span>\n`;
    html += `<span class="log-info">⏫ Synced to server: ${syncOk}${syncFail ? ` ⚠️ Pending: ${syncFail}` : ''}</span>`;
    log.innerHTML = html;

    if (added > 0) {
      $('bulk-paste-input').value = '';
      APP.toast(`✅ ${added} questions imported`, 'success');
      await loadQuestionBank({ resetLimit: true });
      APP.refreshHome();
    }
  }

  // ════════════════════════
  // COPY AI PROMPT
  // ════════════════════════

  function _copyAIPrompt() {
    const text = $('bulk-sample-prompt')?.textContent || '';
    if (!text) return;
    navigator.clipboard.writeText(text.trim())
      .then(() => APP.toast('✅ Prompt copied! Paste it in ChatGPT/Gemini', 'success'))
      .catch(() => {
        // Fallback for older browsers
        const ta = document.createElement('textarea');
        ta.value = text.trim();
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        APP.toast('✅ Prompt copied!', 'success');
      });
  }

  async function _importCSV() {
    const file    = $('csv-file-input').files[0];
    if (!file) { APP.toast('Select a CSV file first', 'error'); return; }
    if (file.size > 5 * 1024 * 1024) { APP.toast('CSV file too large (max 5 MB)', 'error'); return; }

    const batch   = $('import-batch').value;
    const subject = $('import-subject').value;
    const chapter = $('import-chapter').value;
    if (!batch || !subject || !chapter) {
      APP.toast('Fill Class, Subject, Chapter fields', 'error'); return;
    }

    const text    = await file.text();
    const log     = $('import-log');
    log.innerHTML = 'Importing…'; log.classList.add('visible');

    const res = await DB.importFromCSV(text, batch, subject, chapter);
    let html  = `<span class="log-success">✅ Added: ${res.added}</span>\n`;
    if (res.skipped) html += `<span class="log-warn">⚠️ Duplicates skipped: ${res.skipped}</span>\n`;
    if (res.errors.length) html += `<span class="log-error">Errors:\n${res.errors.join('\n')}</span>`;
    log.innerHTML = html;

    APP.toast(I18N.t('import.success', { n: res.added }), 'success');
    if (res.skipped) APP.toast(I18N.t('import.dup', { n: res.skipped }), 'info');

    // Sync imported questions to backend
    if (res.added > 0) {
      log.innerHTML += '\n<span class="log-info">⏫ Syncing to server…</span>';
      await _syncNewQuestionsToBackend(log);
    }

    await loadQuestionBank({ resetLimit: true });
    APP.refreshHome();
  }

  // Sync any locally-saved questions that have no backend_id to the server
  async function _syncNewQuestionsToBackend(logEl) {
    const all = await DB.getAllQuestions();
    const unsynced = all.filter(q => !q.backend_id);
    let synced = 0, failed = 0;
    for (const q of unsynced) {
      try {
        const res = await API.addQuestion(q);
        const bid = res?.data?.id || res?.data?._id || res?.data?.q_id;
        if (bid) {
          q.backend_id = bid;
          await DB.saveQuestion(q);
        }
        synced++;
      } catch { failed++; }
    }
    if (logEl) {
      logEl.innerHTML += `\n<span class="log-success">✅ Synced: ${synced}${failed ? ` ⚠️ Failed: ${failed}` : ''}</span>`;
    }
    return { synced, failed };
  }

  // ════════════════════════
  // ZIP IMPORT / EXPORT
  // ════════════════════════

  async function _importZIP() {
    const file = $('zip-file-input').files[0];
    if (!file) { APP.toast('Select a ZIP file', 'error'); return; }

    await _ensureJSZip().catch(err => {
      APP.toast(err.message, 'error');
    });
    if (typeof JSZip === 'undefined') return;
    APP.toast('Reading ZIP…', 'info');

    try {
      const zip     = await JSZip.loadAsync(file);
      const jsonFile = zip.file('questions.json');
      if (!jsonFile) { APP.toast('questions.json not found in ZIP', 'error'); return; }

      const payload    = JSON.parse(await jsonFile.async('text'));
      const imageFiles = Object.keys(zip.files).filter(n => /\.(jpg|jpeg|png|gif|webp)$/i.test(n));

      for (const imgPath of imageFiles) {
        const blob = await zip.file(imgPath).async('blob');
        await DB.saveImage(imgPath.split('/').pop(), blob);
      }

      const count = await DB.importJSON(payload);
      APP.toast(`✅ Imported ${count} questions + ${imageFiles.length} images`, 'success');
      await _syncNewQuestionsToBackend(null);
      await loadQuestionBank({ resetLimit: true });
      APP.refreshHome();
    } catch (err) {
      APP.toast('ZIP import error: ' + err.message, 'error');
    }
  }

  async function _exportZIP() {
    await _ensureJSZip().catch(err => {
      APP.toast(err.message, 'error');
    });
    if (typeof JSZip === 'undefined') return;
    APP.toast('Building ZIP…', 'info');

    const payload    = await DB.exportJSON();
    const zip        = new JSZip();
    zip.file('questions.json', JSON.stringify(payload, null, 2));

    const imgNames = await DB.getAllImageNames();
    const imgFolder = zip.folder('images');
    for (const name of imgNames) {
      const db   = await DB.open();
      const tx   = db.transaction('images', 'readonly');
      const rec  = await new Promise(r => { const req = tx.objectStore('images').get(name); req.onsuccess = () => r(req.result); });
      if (rec?.blob) imgFolder.file(name, rec.blob);
    }

    const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
    await _downloadBlob(blob, `teachingboard_${Date.now()}.zip`);
    APP.toast('✅ ZIP exported', 'success');
  }

  async function _downloadBlob(blob, name) {
    // Plain <a download> on a blob: URL is a no-op inside the Capacitor
    // Android WebView (no DownloadListener for blob: URLs) — route through
    // FILE_EXPORT so it actually reaches the device (native: write + Share
    // sheet; web/PWA: falls back to the classic anchor download).
    try {
      const branded = await _brandCsvBlob(blob);
      await FILE_EXPORT.saveAndShare(branded, name);
    } catch (err) {
      APP.toast(err?.message || 'Export failed', 'error');
    }
  }

  // Every CSV export gets a leading branding row — centralized here so new
  // CSV exports get it automatically instead of needing to remember to add
  // it per call site. Non-CSV blobs (zip/JSON backups) pass through as-is.
  async function _brandCsvBlob(blob) {
    if (!String(blob.type || '').includes('csv')) return blob;
    const text = await blob.text();
    const dateStr = new Date().toISOString().slice(0, 10);
    const brandRow = `"NKS EduOrbit — Exported ${dateStr}"\n\n`;
    // \uFEFF first: Excel then reads मराठी / हिंदी names correctly
    return new Blob(['\uFEFF' + brandRow + text.replace(/^\uFEFF/, '')], { type: blob.type });
  }

  // ════════════════════════
  // BATCH ADMIN
  // ════════════════════════

  function _fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // Center-crop + resize to an exact target size (fixed format for batch
  // covers — 1280x720 / 16:9 — so every batch card looks consistent in the
  // student showcase regardless of what image admin picked). Uploading an
  // image already sized 1280x720 passes through with zero cropping.
  function _resizeImageDataUrl(dataUrl, targetW, targetH) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const targetRatio = targetW / targetH;
        const srcRatio = img.width / img.height;
        let sx = 0, sy = 0, sw = img.width, sh = img.height;
        if (srcRatio > targetRatio) {
          sw = img.height * targetRatio;
          sx = (img.width - sw) / 2;
        } else {
          sh = img.width / targetRatio;
          sy = (img.height - sh) / 2;
        }
        const canvas = document.createElement('canvas');
        canvas.width = targetW; canvas.height = targetH;
        canvas.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = reject;
      img.src = dataUrl;
    });
  }

  async function _loadBatchAdmin() {
    const batches = await DB.getAllBatches();
    const list    = $('batch-admin-list');
    if (!list) return;
    list.innerHTML = '';

    // Fetch question counts (and the subjects, for the card) for all batches in parallel
    const [qCounts, subjectLists, plans] = await Promise.all([
      Promise.all(batches.map(b => DB.getQuestionsByBatch(b.name))),
      Promise.all(batches.map(b => DB.getSubjectsByBatch(b.name).catch(() => []))),
      navigator.onLine ? API.getBatchPlans().catch(() => []) : [],
    ]);
    // the course card's moving line: what each course holds (server counts)
    const factsOf = new Map((plans || []).map(p => [p.name, p.facts || null]));
    const colorOf = new Map((plans || []).map(p => [p.name, p.card_color]));
    const modeOf = new Map((plans || []).map(p => [p.name, p.card_mode]));

    for (let i = 0; i < batches.length; i++) {
      const b  = batches[i];
      const qs = qCounts[i];
      const item = document.createElement('div');
      item.className = 'batch-admin-item';
      item.innerHTML = `
        <div class="batch-admin-cover-wrap">
          ${(window.COURSE_CARD ? COURSE_CARD.useImage({ ...b, card_mode: modeOf.get(b.name) || b.card_mode }) : b.cover_image)
            ? `<img src="${_esc(b.cover_image)}" class="batch-admin-cover" alt="">`
            : window.COURSE_CARD ? `<div class="batch-admin-cover">${COURSE_CARD.html({ ...b, facts: factsOf.get(b.name) || null, card_color: colorOf.has(b.name) ? colorOf.get(b.name) : b.card_color }, { subjects: subjectLists[i].map(s => s.name) })}</div>`
            : `<div class="batch-admin-cover batch-admin-cover-empty">${b.icon || '📚'}</div>`}
        </div>
        <div>
          <div class="batch-admin-name">${b.icon || '📚'} ${_esc(b.name)}</div>
          <div class="batch-admin-meta">${window.COURSE_CARD ? (COURSE_CARD.kindOf(b) === 'exam' ? '🏆 Competitive · ' : '📚 Regular · ') : ''}${qs.length} questions · ${subjectLists[i].length} विषय${(b.board || b.medium || b.standard) ? ' · ' + _esc([b.standard, b.medium, b.board].filter(Boolean).join(' · ')) : ''}</div>
        </div>
        <div class="batch-admin-actions">
          <button class="admin-btn-secondary btn-details-batch" data-name="${_esc(b.name)}">🏷️ Details</button>
          <button class="admin-btn-secondary btn-cover-batch" data-name="${_esc(b.name)}" title="शिफारस: 1280×720 (16:9) size मध्ये डिझाईन करा">🖼️ Cover</button>
          <input type="file" class="batch-cover-upload" accept="image/*" style="display:none">
          <button class="admin-btn-secondary btn-share-batch" data-name="${_esc(b.name)}">🔗 Share</button>
          <button class="admin-btn-secondary btn-rename-batch" data-id="${b.id}" data-name="${_esc(b.name)}" data-icon="${_esc(b.icon || '📚')}">✏️ Rename</button>
          <button class="admin-btn-danger btn-delete-batch" data-id="${b.id}" data-name="${_esc(b.name)}">🗑️ Delete</button>
        </div>
      `;
      item.querySelector('.btn-details-batch').addEventListener('click', () => _openBatchDetailsModal('edit', b));
      item.querySelector('.btn-cover-batch').addEventListener('click', () => {
        APP.toast('शिफारस: 1280×720 (16:9) size मध्ये डिझाईन करून upload करा', 'info');
        item.querySelector('.batch-cover-upload').click();
      });
      item.querySelector('.batch-cover-upload').addEventListener('change', async e => {
        const file = e.target.files[0];
        if (!file) return;
        try {
          APP.toast('Cover image अपलोड होत आहे…', 'info');
          const dataUrl = await _fileToDataUrl(file);
          const resized = await _resizeImageDataUrl(dataUrl, 1280, 720); // fixed 16:9
          const uploaded = await API.uploadWordImage(resized);
          const url = uploaded?.url || uploaded?.data?.url || '';
          if (!url) throw new Error('Upload response had no URL');
          await API.setBatchCoverImage(b.name, url);
          // a picture just uploaded is meant to be seen: this course's card shows it (Details can switch back)
          await API.renameBatchCatalog(b.name, b.name, undefined, { card_mode: 'image' }).catch(() => {});
          await DB.saveBatch({ ...b, cover_image: url, card_mode: 'image' }); // keep local cache in sync immediately
          APP.toast('✅ Cover image सेट झाली', 'success');
          _loadBatchAdmin();
          APP.refreshHome?.();
        } catch (err) {
          APP.toast(`Cover upload Failed: ${err.message}`, 'error');
        } finally {
          e.target.value = '';
        }
      });
      item.querySelector('.btn-share-batch').addEventListener('click', () => {
        const url = `https://nkseduorbit.in/get-app.html?batch=${encodeURIComponent(b.name)}`;
        navigator.clipboard?.writeText(url).catch(() => {});
        const waMsg = `📚 ${b.name} — Nks EduOrbit वर join करा!\n${url}`;
        window.open('https://wa.me/?text=' + encodeURIComponent(waMsg), '_blank', 'noopener');
        APP.toast('Link copy झाली + WhatsApp उघडत आहे', 'success');
      });
      item.querySelector('.btn-rename-batch').addEventListener('click', async e => {
        const { id, name, icon } = e.target.dataset;
        const newName = await APP.promptAsync(`"${name}" चे नवीन नाव:`, 'text', name);
        if (!newName || newName.trim() === name) return;
        const trimmed = newName.trim();
        // Server first, local after — same race-condition fix as the
        // Subject/Chapter edit handlers (see Subject's own comment for the
        // exact mechanism). Batch rename's own server-side cascade touches
        // ~20 collections, so it's slower and this race window was even
        // more likely here — and it was previously fire-and-forget
        // (un-awaited), leaving essentially no protection at all.
        if (navigator.onLine) {
          try {
            await API.renameBatchCatalog(name, trimmed, icon);
          } catch (err) {
            APP.toast(`Server rename Failed: ${err.message}`, 'error');
            return;
          }
        }
        await DB.saveBatch({ id: parseInt(id), name: trimmed, icon });
        await Promise.all([_loadBatchAdmin(), _loadSubjectAdmin(), _loadChapterAdmin(), _loadBatchOptions()]);
        APP.refreshHome();
        APP.toast(`✅ "${name}" → "${trimmed}" rename झाला`, 'success');
      });
      item.querySelector('.btn-delete-batch').addEventListener('click', async e => {
        const { id, name } = e.target.dataset;
        const ok = await APP.confirmAsync(
          `"${name}" batch DELETE करायचे?\n\nयामुळे:\n• सर्व Words, Word Tests, Vocab configs\n• सर्व Notes आणि Lessons\n• सर्व Fee configs\n• Students चे batch assignment\n…पूर्णपणे DELETE होतील. Questions unlinked होतील (delete नाही).\n\nहे पूर्ववत करता येणार नाही.`
        );
        if (!ok) return;
        await DB.deleteBatch(parseInt(id));
        await Promise.all([
          _loadBatchAdmin(),
          _loadSubjectAdmin(),
          _loadChapterAdmin(),
          _loadBatchOptions(),
        ]);
        if (navigator.onLine) {
          API.deleteBatchCatalog(name).catch(err =>
            APP.toast(`Server delete Failed: ${err.message}`, 'error')
          );
        }
        APP.refreshHome();
        APP.toast(`🗑️ "${name}" batch delete झाला`, 'success');
      });
      item.addEventListener('click', async e => {
        if (e.target.closest('button')) return;
        if ($('class-subject-batch')) $('class-subject-batch').value = b.name;
        if ($('class-chapter-batch')) $('class-chapter-batch').value = b.name;
        await _refreshFormHierarchy({
          batchId: 'class-chapter-batch',
          subjectId: 'class-chapter-subject',
          chapterId: null,
        });
        await Promise.all([
          _loadSubjectAdmin(),
          _loadChapterAdmin(),
        ]);
      });
      list.appendChild(item);
    }
  }

  // ════════════════════════════════════════════════════════════════════════
  // BATCH DETAILS MODAL — Board → Medium → Class
  // Real fix: batch creation used to be a single free-text prompt with no
  // structure at all — the direct root cause of the inconsistent/typo'd
  // batch names found live this session ("eglish", double spaces, mixed
  // casing). Also used to backfill board/medium/standard on an EXISTING
  // batch — in that mode the name field is locked read-only, so this modal
  // can never trigger a rename (which cascades chapterId across every
  // Note/Exercise) — renaming stays the separate, already-existing
  // "✏️ Rename" flow.
  // ════════════════════════════════════════════════════════════════════════

  const _BD_STANDARD_OPTIONS = ['1st','2nd','3rd','4th','5th','6th','7th','8th','9th','10th','11th','12th'];
  let _bdPreviewUserEdited = false;

  function _bdSelectedValue(selectId, customInputId) {
    const sel = $(selectId);
    if (!sel) return '';
    if (sel.value === '__custom__') return String($(customInputId)?.value || '').trim();
    return sel.value;
  }

  function _bdBuildNamePreview() {
    const medium   = _bdSelectedValue('bd-medium', 'bd-medium-custom');
    const standard = _bdSelectedValue('bd-standard', 'bd-standard-custom');
    if (!standard || !medium) return '';
    // Board deliberately left OUT of the generated name (today there's only
    // one in real use, and existing batch names never included it either)
    // — it's still saved/searchable via the board field itself, just not
    // part of the display name. Admin can freely edit this preview anyway.
    return `${standard} - ${medium} Medium`;
  }

  function _bdRefreshPreview() {
    if (!_bdPreviewUserEdited) {
      const preview = $('bd-name-preview');
      if (preview) preview.value = _bdBuildNamePreview();
    }
    _bdRefreshCard();
  }

  // the usual subjects (new course, or a course with none yet) and the card as it will look
  let _bdExistingSubjects = [];
  function _bdFacts() {
    return {
      name: String($('bd-name-preview')?.value || '').trim(),
      board: _bdSelectedValue('bd-board', 'bd-board-custom'),
      medium: _bdSelectedValue('bd-medium', 'bd-medium-custom'),
      standard: _bdSelectedValue('bd-standard', 'bd-standard-custom'),
      kind: $('bd-kind')?.value || '',
      card_color: _bdColor,
      card_mode: $('bd-mode-image')?.checked ? 'image' : 'card',
      cover_image: _bdCover,
    };
  }
  let _bdCover = '';
  // the card's colours: "A" = from the name, or one of the 8
  let _bdColor = -1;
  function _bdDrawColors() {
    const box = $('bd-colors');
    if (!box || !window.COURSE_CARD) return;
    const sw = (i, bg, label) => `<button type="button" role="radio" aria-checked="${_bdColor === i}" class="bd-color${_bdColor === i ? ' on' : ''}" data-i="${i}" title="${label}" style="background:${bg}">${i < 0 ? 'A' : ''}</button>`;
    box.innerHTML = '<span class="import-hint">Card चा रंग:</span>' + sw(-1, 'var(--surface-2, #ddd)', 'आपोआप (नावावरून)')
      + COURSE_CARD.PALETTES.map((p, i) => sw(i, `linear-gradient(135deg, ${p[0]}, ${p[1]}, ${p[2]})`, `रंग ${i + 1}`)).join('');
    box.querySelectorAll('.bd-color').forEach(b => { b.onclick = () => { _bdColor = Number(b.dataset.i); _bdDrawColors(); _bdRefreshCard(); }; });
  }
  function _bdRefreshCard() {
    if (!window.COURSE_CARD) return;
    const f = _bdFacts();
    const box = $('bd-subjects'), list = $('bd-subject-list');
    if (box && list) {
      const wanted = _bdExistingSubjects.length ? [] : COURSE_CARD.suggestSubjects(f);
      const before = new Set([...list.querySelectorAll('input:not(:checked)')].map(i => i.value));
      box.classList.toggle('hidden', !wanted.length);
      list.innerHTML = wanted.map(s => `<label class="gx-check bd-sub"><input type="checkbox" value="${_esc(s)}" ${before.has(s) ? '' : 'checked'}> ${COURSE_CARD.subjectIcon(s)} ${_esc(s)}</label>`).join('');
      list.querySelectorAll('input').forEach(i => i.addEventListener('change', _bdRefreshCard));
    }
    const picked = [...(list?.querySelectorAll('input:checked') || [])].map(i => i.value);
    const prev = $('bd-card-preview');
    if (prev) prev.innerHTML = COURSE_CARD.useImage(f)
      ? `<img src="${_esc(f.cover_image)}" alt="" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:10px">`
      : COURSE_CARD.html(f, { subjects: _bdExistingSubjects.length ? _bdExistingSubjects : picked });
  }

  function _bdSetSelectOrCustom(selectId, customId, value) {
    const sel = $(selectId), custom = $(customId);
    if (!sel) return;
    const has = Array.from(sel.options).some(o => o.value === value);
    if (has) {
      sel.value = value;
      custom?.classList.add('hidden');
    } else {
      sel.value = '__custom__';
      if (custom) { custom.value = value; custom.classList.remove('hidden'); }
    }
  }

  function _populateStandardOptions() {
    const sel = $('bd-standard');
    if (!sel || sel.dataset.populated) return;
    sel.dataset.populated = '1';
    const customOpt = sel.querySelector('option[value="__custom__"]');
    _BD_STANDARD_OPTIONS.forEach(std => {
      const opt = document.createElement('option');
      opt.value = std;
      opt.textContent = std + ' Std';
      sel.insertBefore(opt, customOpt);
    });
  }

  function _openBatchDetailsModal(mode, batch = null) {
    _populateStandardOptions();
    _bdPreviewUserEdited = false;
    const modal      = $('batch-details-modal');
    const title       = $('bd-modal-title');
    const nameInput   = $('bd-name-preview');
    const editNameEl  = $('bd-edit-name');
    if (!modal || !nameInput || !editNameEl) return;

    ['bd-board', 'bd-medium', 'bd-standard'].forEach(id => {
      const s = $(id);
      if (s) s.value = s.options[0]?.value || '';
    });
    ['bd-board-custom', 'bd-medium-custom', 'bd-standard-custom'].forEach(id => $(id)?.classList.add('hidden'));

    if ($('bd-kind')) $('bd-kind').value = batch?.kind || '';
    // the name parents see ("8वी NMMS" → "8वी NMMS Test Series"); filled from the server's list below
    if ($('bd-public-name')) { $('bd-public-name').value = batch?.public_name || ''; _bdPublicPreview(); }
    _bdColor = Number.isInteger(batch?.card_color) ? batch.card_color : -1;
    _bdCover = batch?.cover_image || '';
    if ($('bd-mode-image')) { $('bd-mode-image').checked = batch?.card_mode === 'image'; $('bd-mode-card').checked = batch?.card_mode !== 'image'; $('bd-mode-image').disabled = !_bdCover; }
    if (mode === 'edit' && batch && navigator.onLine) API.getBatchPlans().then(list => { const p = (list || []).find(x => x.name === batch.name); if (p) { if ($('bd-public-name') && p.public_name && !$('bd-public-name').value) { $('bd-public-name').value = p.public_name; _bdPublicPreview(); } if (Number.isInteger(p.card_color)) _bdColor = p.card_color; if ($('bd-mode-image')) { $('bd-mode-image').checked = p.card_mode === 'image'; $('bd-mode-card').checked = p.card_mode !== 'image'; } _bdDrawColors(); _bdRefreshCard(); } }).catch(() => {});
    _bdDrawColors();
    if ($('bd-subject-list')) $('bd-subject-list').innerHTML = '';
    _bdExistingSubjects = [];
    if (mode === 'edit' && batch) {
      DB.getSubjectsByBatch(batch.name).then(subs => { _bdExistingSubjects = (subs || []).map(s => s.name); _bdRefreshCard(); }).catch(() => {});
      title.textContent = `✏️ "${batch.name}" — Details`;
      editNameEl.value = batch.name;
      nameInput.value = batch.name;
      nameInput.readOnly = true;
      nameInput.title = 'नाव बदलण्यासाठी वेगळं "✏️ Rename" बटण वापरा — इथे फक्त Board/Medium/Class जोडलं जाईल.';
      _bdPreviewUserEdited = true; // never auto-overwrite an existing name
      if (batch.board)    _bdSetSelectOrCustom('bd-board', 'bd-board-custom', batch.board);
      if (batch.medium)   _bdSetSelectOrCustom('bd-medium', 'bd-medium-custom', batch.medium);
      if (batch.standard) _bdSetSelectOrCustom('bd-standard', 'bd-standard-custom', batch.standard);
    } else {
      title.textContent = '🏫 नवीन Class/Batch';
      editNameEl.value = '';
      nameInput.value = '';
      nameInput.readOnly = false;
      nameInput.title = '';
      _bdRefreshPreview();
    }

    modal.classList.remove('hidden');
    _bdRefreshCard();
  }

  // the ticked usual subjects → the course (one after another: the server adds them to the same document)
  async function _bdAddSubjects(batch, names) {
    for (const s of names) {
      await DB.saveBatchSubject({ batch, name: s }).catch(() => {});
      if (navigator.onLine) await API.addCatalogSubject(batch, s).catch(() => {});
    }
    if (names.length) APP.toast(`✅ ${names.length} विषय टाकले`, 'success');
  }

  function _closeBatchDetailsModal() {
    $('batch-details-modal')?.classList.add('hidden');
  }

  document.addEventListener('change', e => { if (e.target?.id === 'bd-kind') _bdRefreshCard(); });

  document.addEventListener('change', e => { if (e.target?.name === 'bd-card-mode') _bdRefreshCard(); });

  function _wireBatchDetailsCustomToggle(selectId, customInputId) {
    const sel = $(selectId), custom = $(customInputId);
    sel?.addEventListener('change', () => {
      custom?.classList.toggle('hidden', sel.value !== '__custom__');
      if (sel.value === '__custom__') custom?.focus();
      _bdRefreshPreview();
    });
    custom?.addEventListener('input', _bdRefreshPreview);
  }

  // "8th NMMS EXAM 26-27 BATCH" → "8वी NMMS" (the same rule as the server's utils/seriesInfo.js cleanName)
  function _bdCleanName(n) {
    const ORD = { 1: '1ली', 2: '2री', 3: '3री', 4: '4थी' };
    return String(n || '').replace(/\b(batch|exam|class)\b/gi, ' ').replace(/\b\d{2,4}\s*[-–]\s*\d{2,4}\b/g, ' ')
      .replace(/\b(\d{1,2})\s*(st|nd|rd|th)\b/gi, (_, d) => ORD[d] || d + 'वी').replace(/\s*\(\s*\)\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();
  }
  function _bdPublicPreview() {
    const el = $('bd-public-preview'); if (!el) return;
    el.textContent = String($('bd-public-name')?.value || '').trim() || _bdCleanName($('bd-name-preview')?.value || $('bd-edit-name')?.value || '') || '…';
  }
  document.addEventListener('input', e => { if (e.target && (e.target.id === 'bd-public-name' || e.target.id === 'bd-name-preview')) _bdPublicPreview(); });

  async function _saveBatchDetails() {
    const board       = _bdSelectedValue('bd-board', 'bd-board-custom');
    const medium      = _bdSelectedValue('bd-medium', 'bd-medium-custom');
    const standard    = _bdSelectedValue('bd-standard', 'bd-standard-custom');
    const name        = String($('bd-name-preview')?.value || '').trim();
    const editingName = String($('bd-edit-name')?.value || '').trim();
    const kind        = $('bd-kind')?.value || '';
    const card_color  = _bdColor;
    const card_mode   = $('bd-mode-image')?.checked ? 'image' : 'card';
    const public_name = String($('bd-public-name')?.value || '').trim().slice(0, 60);
    const addSubjects = [...document.querySelectorAll('#bd-subject-list input:checked')].map(i => i.value);

    if (!name) { APP.toast('Batch नाव रिकामं ठेवू नका', 'error'); return; }

    try {
      if (editingName) {
        // EDIT mode — name field was locked, so this can never rename;
        // renameBatchCatalog(oldName === newName) skips the whole cascade
        // server-side, purely a metadata update.
        await DB.saveBatch({ name: editingName, board, medium, standard, kind, card_color, card_mode });
        if (navigator.onLine) {
          await API.renameBatchCatalog(editingName, editingName, undefined, { board, medium, standard, kind, card_color, card_mode, public_name });
        }
        await _bdAddSubjects(editingName, addSubjects);
        APP.toast(`✅ "${editingName}" चे Board/Medium/Class अपडेट झाले`, 'success');
      } else {
        const icons = ['📚','🌱','🔬','🧮','🏛️','🎯','⚡','🌍'];
        const icon  = icons[Math.floor(Math.random() * icons.length)];
        await DB.saveBatch({ name, icon, board, medium, standard, kind, card_color });
        if (navigator.onLine) await API.createBatchCatalog(name, icon, { board, medium, standard, kind, card_color, public_name });
        await _bdAddSubjects(name, addSubjects);
        APP.toast(`✅ Class "${name}" added`, 'success');
      }
      _closeBatchDetailsModal();
      await Promise.all([_loadBatchAdmin(), _loadSubjectAdmin(), _loadChapterAdmin(), _loadBatchOptions()]);
      APP.refreshHome();
    } catch (err) {
      APP.toast(err?.message || 'Save अयशस्वी', 'error');
    }
  }

  // ════════════════════════
  // TEST PORTAL — QUIZ LIST
  // ════════════════════════

  function _populateQuizBatchFilter(quizzes) {
    const batchSel   = $('quiz-batch-filter');
    const subjectSel = $('quiz-subject-filter');
    const chapterSel = $('quiz-chapter-filter');

    const batchVal   = batchSel?.value   || '';
    const subjectVal = subjectSel?.value || '';
    const chapterVal = chapterSel?.value || '';

    const batches = [...new Set(quizzes.map(q => q.batch).filter(Boolean))].sort();
    if (batchSel) {
      batchSel.innerHTML = '<option value="">All Classes</option>';
      batches.forEach(b => {
        const opt = document.createElement('option');
        opt.value = b; opt.textContent = b;
        if (b === batchVal) opt.selected = true;
        batchSel.appendChild(opt);
      });
    }

    const byBatch   = batchVal   ? quizzes.filter(q => q.batch   === batchVal)   : quizzes;
    const subjects  = [...new Set(byBatch.map(q => q.subject).filter(Boolean))].sort();
    if (subjectSel) {
      subjectSel.innerHTML = '<option value="">All Subjects</option>';
      subjects.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s; opt.textContent = s;
        if (s === subjectVal) opt.selected = true;
        subjectSel.appendChild(opt);
      });
    }

    const bySubject  = subjectVal ? byBatch.filter(q => q.subject === subjectVal) : byBatch;
    const chapters   = [...new Set(bySubject.map(q => q.chapter).filter(Boolean))].sort();
    if (chapterSel) {
      chapterSel.innerHTML = '<option value="">All Chapters</option>';
      chapters.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c; opt.textContent = c;
        if (c === chapterVal) opt.selected = true;
        chapterSel.appendChild(opt);
      });
    }
  }

  async function loadQuizList() {
    const all = await DB.getAllQuizzes();

    await _populateQuizBatchFilter(all);

    const search        = ($('quiz-search')?.value        || '').trim().toLowerCase();
    const batchFilter   = $('quiz-batch-filter')?.value   || '';
    const subjectFilter = $('quiz-subject-filter')?.value || '';
    const chapterFilter = $('quiz-chapter-filter')?.value || '';
    const statusFilter  = $('quiz-status-filter')?.value  || '';

    let filtered = all;
    if (batchFilter)   filtered = filtered.filter(q => q.batch   === batchFilter);
    if (subjectFilter) filtered = filtered.filter(q => q.subject === subjectFilter);
    if (chapterFilter) filtered = filtered.filter(q => q.chapter === chapterFilter);
    if (search) filtered = filtered.filter(q =>
      (q.title   || '').toLowerCase().includes(search) ||
      (q.subject || '').toLowerCase().includes(search) ||
      (q.chapter || '').toLowerCase().includes(search)
    );

    const drafts    = filtered.filter(q => q.status === 'draft');
    const published = filtered.filter(q => q.status === 'published');

    const draftSection     = $('quiz-list-draft-section');
    const publishedSection = $('quiz-list-published-section');

    if (statusFilter === 'draft') {
      if (draftSection)     draftSection.style.display = '';
      if (publishedSection) publishedSection.style.display = 'none';
    } else if (statusFilter === 'published') {
      if (draftSection)     draftSection.style.display = 'none';
      if (publishedSection) publishedSection.style.display = '';
    } else {
      if (draftSection)     draftSection.style.display = '';
      if (publishedSection) publishedSection.style.display = '';
    }

    _renderQuizGroup('quiz-list-draft',     drafts);
    _renderQuizGroup('quiz-list-published', published);
  }

  function _renderQuizGroup(containerId, quizzes) {
    const el = $(containerId);
    if (!el) return;

    if (!quizzes.length) {
      el.innerHTML = '<p style="color:var(--text2);font-size:0.82rem;padding:8px">None yet</p>';
      return;
    }

    el.innerHTML = '';
    quizzes.forEach(quiz => {
      const totalQ = (quiz.sections || []).reduce((s, sec) => s + sec.question_ids.length, 0);
      const date   = new Date(quiz.updated_at || quiz.created_at || 0).toLocaleDateString();
      const item   = document.createElement('div');
      item.className = 'quiz-item';
      item.innerHTML = `
        <div class="quiz-item-info">
          <div class="quiz-item-title">${_escHtml(quiz.title)}</div>
          <div class="quiz-item-meta">
            ${_escHtml(quiz.batch || '')} › ${_escHtml(quiz.subject || '')}
            · ${totalQ} Q · ${date}
          </div>
        </div>
        <span class="quiz-status-badge ${quiz.status}">${quiz.status}</span>
        <div class="quiz-item-actions">
          <button class="admin-btn-secondary quiz-edit-btn" data-id="${quiz.quiz_id}"
            style="padding:4px 10px;font-size:0.8rem">✏️ Edit</button>
          <button class="admin-btn-secondary quiz-export-btn" data-id="${quiz.quiz_id}"
            style="padding:4px 10px;font-size:0.8rem">📄 PDF</button>
          <button class="admin-btn-secondary quiz-print-btn" data-id="${quiz.quiz_id}"
            style="padding:4px 10px;font-size:0.8rem">🖨 Print</button>
          ${quiz.status === 'published'
            ? `<button class="admin-btn-secondary quiz-play-btn" data-id="${quiz.quiz_id}"
                style="padding:4px 10px;font-size:0.8rem;color:var(--correct)">▶ Start</button>`
            : ''}
          <button class="admin-btn-danger quiz-del-btn" data-id="${quiz.quiz_id}"
            style="padding:4px 10px;font-size:0.8rem">🗑️</button>
        </div>
      `;

      item.querySelector('.quiz-edit-btn').addEventListener('click', () => {
        TEST_BUILDER.open(quiz.quiz_id);
      });
      item.querySelector('.quiz-export-btn').addEventListener('click', async () => {
        // Real PDF, fetched fresh from the server so it works even if this
        // browser's local IDB cache is stale/empty — falls back to the
        // local object (and the old print-dialog path) when offline.
        try {
          await QUIZ_PDF.exportById(quiz.quiz_id);
        } catch (err) {
          console.warn('QUIZ_PDF.exportById failed, falling back to local quiz object:', err?.message);
          try {
            await QUIZ_PDF.exportQuizPaper(quiz);
          } catch (fallbackErr) {
            APP.toast(fallbackErr?.message || 'PDF export failed', 'error');
          }
        }
      });
      item.querySelector('.quiz-print-btn').addEventListener('click', () => {
        PDF.exportQuizPaper(quiz);
      });
      item.querySelector('.quiz-play-btn')?.addEventListener('click', () => {
        APP.openStudentQuiz?.(quiz.quiz_id, 'practice');
      });
      item.querySelector('.quiz-del-btn').addEventListener('click', async () => {
        if (!await APP.confirmAsync(`Delete quiz "${quiz.title}"?`)) return;
        const remoteId = String(quiz.backend_id || quiz.quiz_id || '').trim();
        const needsRemoteDelete = quiz.status === 'published' || quiz.source === 'api' || !!quiz.backend_id;

        if (needsRemoteDelete && !navigator.onLine) {
          APP.toast('Connect to internet to delete published quiz', 'error');
          return;
        }

        if (needsRemoteDelete && remoteId) {
          try {
            await API.deleteQuiz(remoteId);
          } catch (err) {
            if (!/404|not found/i.test(err.message || '')) {
              APP.toast(`Could not delete quiz: ${err.message}`, 'error');
              return;
            }
          }
        }

        await DB.deleteQuiz(quiz.quiz_id);
        await loadQuizList();
        APP.toast('Quiz deleted', 'info');
        APP.refreshHome?.();
      });

      el.appendChild(item);
    });
  }

  // ════════════════════════
  // QR CODE
  // ════════════════════════

  // ── Free part (student-app/guest.js): the link to share, funnel, leads ──
  const FREE_SITE = 'https://nkseduorbit.in';
  const PLAY_APP = 'https://play.google.com/store/apps/details?id=com.nkseduorbit.student';
  // the app line every parent / student WhatsApp message carries
  const APP_LINE = `📲 App मध्ये उपलब्ध असलेले free tests सोडवा (login नाही): ${PLAY_APP}`;

  // What the class is for, from its name (NMMS / शिष्यवृत्ती / a plain class).
  function _freeClassLine(name) {
    const n = String(name || '');
    if (/nmms/i.test(n)) return 'NMMS परीक्षेच्या तयारीसाठी: बुद्धिमत्ता चाचणी (आकृती, वेन, मनोरा…) + शालेय क्षमता';
    if (/scholar|शिष्यवृत्ती/i.test(n)) return 'शिष्यवृत्ती परीक्षेच्या तयारीसाठी: बुद्धिमत्ता चाचणी + भाषा + गणित';
    return `${n} च्या सगळ्या विषयांचे`;
  }

  function _freeLinkMessage(url, batch) {
    if (!batch) {
      return `📚 *NKs EduOrbit — Free Tests*\n` +
        `4थी पासून पुढे आणि स्पर्धा परीक्षा (NMMS, Scholarship…): सगळ्या विषयांचे\n` +
        `✅ Free Tests  ✅ Notes  ✅ सराव प्रश्न\n` +
        `🔓 Login नाही · लगेच Result · तुमचा क्रमांक कळेल\n` +
        `👉 आत्ताच test द्या: ${url}\n` +
        APP_LINE;
    }
    const n = Number(batch.free_tests) || 0;
    return `📚 *NKs EduOrbit — ${batch.name} Free Tests*\n` +
      `${_freeClassLine(batch.name)}\n` +
      `✅ ${n ? n + ' ' : ''}Free Tests  ✅ Notes  ✅ सराव प्रश्न\n` +
      `🔓 Login नाही · लगेच Result · तुमचा क्रमांक कळेल\n` +
      `👉 ${batch.name} ची test आत्ताच द्या: ${url}\n` +
      APP_LINE;
  }

  // One free link per class: the message names the class and its free tests, and the
  // link opens that class straight away (student-app/guest.js, ?batch=…).
  let _freeBatches = [];
  function _renderFreeLink() {
    const box = $('free-link-box');
    if (!box) return;
    const sel = $('free-link-class')?.value || '';
    const batch = _freeBatches.find(b => b.name === sel) || null;
    const url = `${FREE_SITE}/student-app/?free=1${batch ? '&batch=' + encodeURIComponent(batch.name) : ''}`;
    const msg = _freeLinkMessage(url, batch);
    box.innerHTML = `
      <div class="batch-admin-item">
        <div>
          <label class="batch-admin-name" for="free-link-class">🎁 Free Tests —
            <select id="free-link-class" class="admin-input" style="width:auto;display:inline-block;margin-left:6px">
              <option value="">सगळे classes</option>
              ${_freeBatches.map(b => `<option value="${_esc(b.name)}" ${b.name === sel ? 'selected' : ''}>${_esc(b.name)} (${Number(b.free_tests) || 0} free tests)</option>`).join('')}
            </select>
          </label>
          <div class="batch-admin-meta" style="word-break:break-all">${_esc(url)}</div>
          <pre class="gxa-msg" id="free-link-msg">${_esc(msg)}</pre>
        </div>
        <div class="batch-admin-actions">
          <button class="admin-btn-secondary" type="button" id="btn-free-copy">📋 Copy</button>
          <button class="admin-btn-primary" type="button" id="btn-free-wa">📱 WhatsApp</button>
        </div>
      </div>`;
    $('free-link-class').addEventListener('change', _renderFreeLink);
    $('btn-free-copy').addEventListener('click', () => {
      navigator.clipboard?.writeText(msg).catch(() => {});
      APP.toast('Copied!', 'success');
    });
    $('btn-free-wa').addEventListener('click', () => {
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
    });
  }
  async function _loadFreeLinkClasses() {
    try { _freeBatches = await API.fetchGuestBatches(); } catch { _freeBatches = []; }
    _renderFreeLink();
  }

  const _FUNNEL_LABELS = {
    opened: '🔗 Link उघडली', browsed: '📚 Class निवडला', engaged: '▶ Free भाग वापरला', tested: '📝 Test दिला',
    shared_friend: '👫 मित्रांना share', shared_parent: '👨‍👩‍👧 पालकांना share', lead: '📱 पालकांचा नंबर',
    offer_seen: '🎁 सवलत बघितली', checkout: '💳 Pay page', paid: '✅ Pay केलं',
  };

  // 🏆 the महा-Test message for one parent: invite (not registered) / reminder (registered) / result (took it)
  function _leadMahaTest(l) {
    const child = `${FREE_SITE}/student-app/?free=1&g=${encodeURIComponent(l.gid)}`, info = `${FREE_SITE}/maha-test.html?class=${encodeURIComponent(l.batch || '')}`;
    const nm = l.name || 'तुमचा पाल्य', n = l.mt?.next, last = l.mt?.last;
    const when = n ? new Date(n.starts_at).toLocaleString('mr-IN-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : '';
    const about = n ? `${n.question_count ? n.question_count + ' प्रश्न, ' : ''}${n.duration_minutes || ''} मिनिटं — लगेच गुण आणि क्रमांक` : '';
    if (last && (!n || n.registered)) return `नमस्कार 🙏 ${nm} ला महा-Test मध्ये ${last.score}/${last.total} गुण${last.rank ? ` आणि क्रमांक #${last.rank}` : ''} 👏\n${n ? `पुढचा महा-Test: ${when}.\n` : ''}पूर्ण तयारीसाठी सगळे tests आणि notes: ${FREE_SITE}/parent-pay.html?g=${encodeURIComponent(l.gid)}`;
    if (n && n.registered) return `नमस्कार 🙏 आठवण: ${when} ला ${l.batch} चा महा-Test आहे (${about}).\n${nm} ने याच link वरून test द्यायची 👇\n${child}`;
    if (n) return `नमस्कार 🙏 ${when} ला ${l.batch} चा 🏆 महा-Test आहे — ${about}.${n.registered_count ? ` आत्तापर्यंत ${n.registered_count} विद्यार्थी नोंदले.` : ''}\n${nm} ची नोंदणी करा / test द्या 👇\n${child}\nमाहिती: ${info}\n${APP_LINE}`;
    return '';
  }
  // 🔑 a paid parent: the child's login (the PIN is never known to us — the parent chose it)
  function _leadLogin(l) {
    return `🎉 ${l.name ? l.name + ' चं' : 'तुमच्या पाल्याचं'} NKs EduOrbit account तयार आहे.\n👤 Student Code: *${l.student_code}*\n🔑 PIN: payment करताना तुम्ही ठेवलेला 4 अंकी PIN\n📱 App (Play Store): ${PLAY_APP}\n\nApp उघडा → Student Code + PIN → सगळे tests, notes आणि दर रविवारचा महा-Test.\nPIN विसरलात तर app च्या login screen वर "❓ मदत" → "Student Code / PIN विसरलो" दाबा — पाल्याचं नाव आणि तुमचा नंबर तपासून तिथेच नवीन PIN ठेवता येतो.`;
  }
  function _leadFollowUp(l) {
    const pay = `${FREE_SITE}/parent-pay.html?g=${encodeURIComponent(l.gid)}`;
    // the parent sent the child the link, no test yet: a reminder with the child's link
    if (!l.tests && (l.steps || []).includes('link_sent')) {
      const child = `${FREE_SITE}/student-app/?free=1&g=${encodeURIComponent(l.gid)}`;
      return `नमस्कार 🙏 ${l.name ? l.name + ' साठी' : 'तुमच्या पाल्यासाठी'} पाठवलेली ${l.batch || ''} ची Free test अजून दिली नाही.\nफक्त 10 मिनिटं लागतात 👇\n${child}\nTest नंतर result आणि क्रमांक इथे दिसेल: ${pay}\n${APP_LINE}`;
    }
    const ageDays = (Date.now() - new Date(l.created_at).getTime()) / 864e5;
    const name = l.name || 'तुमच्या पाल्याने';
    if (ageDays < 2) {
      return `नमस्कार 🙏 ${name}ने NKs EduOrbit वर *${l.last_test || 'test'}* मध्ये ${l.best_pct}% मिळवले.\n` +
        `आणखी सराव केला तर गुण नक्की वाढतील.\n${APP_LINE}\nपूर्ण अभ्यासक्रम (सगळे tests + notes): ${pay}`;
    }
    return `${name}ने आत्तापर्यंत ${l.tests} free tests दिले 👏\n${APP_LINE}\nसगळ्या chapters साठी इथे पाहा: ${pay}\nकाही प्रश्न असल्यास app मधला ❓ मदत bot लगेच उत्तर देतो.`;
  }

  // ── 🎁 सूट (Offer) settings — on/off, %, hours, name, repeat, dates, team offer, stop all ──
  async function _loadOfferSettings() {
    if (!$('of-p1')) return;
    try {
      const c = (await API.adminOfferConfig('GET'))?.data;
      if (!c) return;
      $('of-test-on').checked = !!c.test_enabled;
      $('of-name').value = c.name || '';
      $('of-p1').value = c.step1_percent; $('of-h1').value = c.step1_hours;
      $('of-p2').value = c.step2_percent; $('of-h2').value = c.step2_hours;
      $('of-repeat').value = c.repeat || 'month'; $('of-days').value = c.repeat_days || 30;
      $('of-from').value = c.start_date || ''; $('of-until').value = c.until || '';
      $('of-campaign').checked = false;
      $('of-team-on').checked = !!c.team_enabled;
      $('of-team-p').value = (c.team_percents || []).join(', ');
      $('of-team-h').value = c.team_hours;
      if ($('of-fe-on')) { $('of-fe-on').checked = c.free_end_enabled !== false; $('of-fe-p').value = c.free_end_percent ?? 30; $('of-fe-h').value = c.free_end_hours ?? 24; }
      _offerPreview(c.stop_all_at);
    } catch (err) { $('of-preview').textContent = 'आणता आलं नाही: ' + (err?.message || ''); }
  }
  function _offerBody() {
    return {
      test_enabled: $('of-test-on').checked, name: $('of-name').value.trim(),
      step1_percent: Number($('of-p1').value), step1_hours: Number($('of-h1').value),
      step2_percent: Number($('of-p2').value) || 0, step2_hours: Number($('of-h2').value) || 0,
      repeat: $('of-repeat').value, repeat_days: Number($('of-days').value) || 30,
      start_date: $('of-from').value || '', until: $('of-until').value || '',
      new_campaign: $('of-campaign').checked,
      team_enabled: $('of-team-on').checked,
      team_percents: String($('of-team-p').value || '').split(/[\s,]+/).map(Number).filter(x => x > 0),
      team_hours: Number($('of-team-h').value) || 3,
      ...($('of-fe-on') ? { free_end_enabled: $('of-fe-on').checked, free_end_percent: Number($('of-fe-p').value) || 30, free_end_hours: Number($('of-fe-h').value) || 24 } : {}),
    };
  }
  // what parents will see, in one line
  function _offerPreview(stopAllAt) {
    const b = _offerBody();
    $('of-days-wrap').hidden = b.repeat !== 'days';
    const hrs = h => (h % 24 === 0 ? (h / 24 === 1 ? '24 तास' : h / 24 + ' दिवस') : h + ' तास');
    const rep = { month: 'दर महिन्याला एकदा', days: `${b.repeat_days} दिवसांनी परत`, once: 'एका कुटुंबाला एकदाच' }[b.repeat];
    const test = b.test_enabled
      ? `📝 ${b.name ? '<b>' + _esc(b.name) + '</b>: ' : ''}free test नंतर <b>${b.step1_percent}%</b> (${hrs(b.step1_hours)})${b.step2_percent && b.step2_hours ? `, मग <b>${b.step2_percent}%</b> (${hrs(b.step2_hours)})` : ''}, नंतर पूर्ण किंमत · ${rep}${b.start_date ? ' · ' + _esc(b.start_date) + ' पासून' : ''}${b.until ? ' · ' + _esc(b.until) + ' पर्यंत' : ''}`
      : '📝 Free test नंतरची सूट <b>बंद</b> — नवीन कुटुंबांना सूट मिळणार नाही';
    const team = (b.team_enabled ? `🎁 Team: ${b.team_percents.map(x => x + '%').join(' / ')} · ${b.team_hours} तास` : '🎁 Team सूट <b>बंद</b>')
      + (b.free_end_enabled === undefined ? '' : b.free_end_enabled ? `<br>🎓 मोफत दिवसांनंतर (4थी / 7वी): <b>${b.free_end_percent}%</b> (${hrs(b.free_end_hours)}), पहिल्या payment वर` : '<br>🎓 मोफत दिवसांनंतरची सूट <b>बंद</b>');
    $('of-preview').innerHTML = `${test}<br>${team}${stopAllAt ? `<br><small>🛑 शेवटचं "सगळ्या थांबवा": ${_esc(new Date(stopAllAt).toLocaleString('en-IN'))}</small>` : ''}`;
  }
  async function _saveOfferSettings(extra = {}) {
    const body = { ..._offerBody(), ...extra };
    if (body.test_enabled && (!(body.step1_percent >= 1 && body.step1_percent <= 90) || !(body.step1_hours >= 1))) { APP.toast('पहिल्या पायरीचे % (1–90) आणि तास द्या', 'error'); return; }
    if (body.team_enabled && !body.team_percents.length) { APP.toast('Team सूटचे % द्या (उदा. 30, 50)', 'error'); return; }
    if (body.start_date && body.until && body.until < body.start_date) { APP.toast('"कधीपर्यंत" ही तारीख "कधीपासून" नंतरची हवी', 'error'); return; }
    if (body.new_campaign && window.UI?.confirmAsync && !(await UI.confirmAsync('नवीन offer: आधी सूट मिळालेल्या सगळ्या कुटुंबांना पुढच्या test नंतर परत सूट मिळेल. चालेल?'))) return;
    try {
      await API.adminOfferConfig('PUT', body);
      APP.toast(extra.stop_all ? '🛑 सगळ्या चालू सूट थांबल्या' : '✅ सूट settings save झाल्या', 'success');
      _loadOfferSettings();
    } catch (err) { APP.toast(err?.message || 'Save झालं नाही', 'error'); }
  }

  // ── Weekly महा-Test (automatic) ──
  const _WK_DAYS = ['रविवार', 'सोमवार', 'मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];
  let _wkEditing = null;
  let _wkSchedules = [];

  function _wkEnd(s) {
    const [h, m] = String(s.start_time || '18:00').split(':').map(Number);
    const t = h * 60 + m + (Number(s.window_minutes) || 0);
    return `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
  }

  function _wkTypes() { return [...document.querySelectorAll('.wk-type')].filter(c => c.checked).map(c => c.value); }

  // ── Mixed papers: each paper = name, order, negative marks, and per subject: count, marks, chapters ──
  let _wkPool = [];          // [{ subject, questions, chapters:[{chapter, questions}] }] for the chosen class / types / source
  let _wkPapers = [];        // the papers being edited
  const _wkMode = () => document.querySelector('input[name="wk-mode"]:checked')?.value || 'subject';
  const _wkKind = () => document.querySelector('input[name="wk-kind"]:checked')?.value || 'weekly';
  function _wkShowMode() {
    const daily = _wkKind() === 'daily';
    // the daily practice is always made of whole papers
    if (daily) document.querySelectorAll('input[name="wk-mode"]').forEach(r => { r.checked = r.value === 'papers'; });
    const papers = _wkMode() === 'papers';
    document.querySelectorAll('.wk-only-subject').forEach(e => { e.hidden = papers; });
    document.querySelectorAll('.wk-only-papers').forEach(e => { e.hidden = !papers; });
    document.querySelectorAll('.wk-only-daily').forEach(e => { e.hidden = !daily; });
    document.querySelectorAll('.wk-only-weekly, .wk-only-mode').forEach(e => { e.hidden = daily; });
    document.querySelectorAll('.wk-only-sameday').forEach(e => { e.hidden = daily || !papers; });
    if (papers && !_wkPapers.length) _wkPapers = [_wkNewPaper()];
    if (papers) _wkPaintPapers();
    if (daily) _wkPaintSlots();
  }

  // ── Daily practice timetable: for each paper, a time on each day (empty = no paper that day) ──
  const _WK_ORDER = [1, 2, 3, 4, 5, 6, 0];   // सोमवार … रविवार
  let _wkGrid = [];                          // _wkGrid[paperIndex][dow] = 'HH:MM'
  function _wkPaintSlots() {
    const box = $('wk-slots');
    if (!box) return;
    while (_wkGrid.length < _wkPapers.length) _wkGrid.push({});
    box.innerHTML = `<b>⏰ वेळापत्रक</b> <small>(प्रत्येक पेपरची वेळ, दिवसानुसार — रिकामं = त्या दिवशी नाही)</small>
      <table class="wka-parts"><thead><tr><th>पेपर</th>${_WK_ORDER.map(d => `<th>${_WK_DAYS[d].slice(0, 3)}</th>`).join('')}</tr></thead><tbody>
      ${_wkPapers.map((p, pi) => `<tr data-pi="${pi}"><td><b>${_esc(p.name || 'पेपर ' + (pi + 1))}</b></td>${_WK_ORDER.map(d => `<td><input type="time" class="admin-input wk-slot" data-pi="${pi}" data-dow="${d}" value="${_esc(_wkGrid[pi]?.[d] || '')}" aria-label="${_esc(p.name)} ${_WK_DAYS[d]}" /></td>`).join('')}</tr>`).join('')}
      </tbody></table>
      <div class="admin-toolbar"><button type="button" class="admin-btn-secondary" data-a="copy">↔ सोमवारची वेळ सोम–शुक्र ला लावा</button></div>`;
  }
  function _wkSlotEvent(e) {
    const t = e.target;
    if (t.classList?.contains('wk-slot')) { const pi = Number(t.dataset.pi); (_wkGrid[pi] ||= {})[Number(t.dataset.dow)] = t.value; return; }
    if (t.dataset?.a === 'copy') { _wkGrid.forEach(g => { if (g[1]) [2, 3, 4, 5].forEach(d => { g[d] = g[1]; }); }); _wkPaintSlots(); }
  }
  const _wkSlotsOut = () => _wkPapers.flatMap((p, pi) => Object.entries(_wkGrid[pi] || {}).filter(([, t]) => /^\d{2}:\d{2}$/.test(t)).map(([d, time]) => ({ paper: String(p.name || '').trim(), dow: Number(d), time })));
  const _wkSlotsIn = s => { _wkGrid = (s?.papers || []).map(p => Object.fromEntries((s.slots || []).filter(x => x.paper === p.name).map(x => [x.dow, x.time]))); };

  // ── Exam patterns: one click fills the papers + timetable. Each new exam's pattern is added here
  // (owner 2026-11-19: "जो नवीन paper देईन त्याचा pattern अभ्यासून इथे जोडा"). Subjects are found in the
  // class by name; `count` is shared among the matching subjects.
  const _WK_PATTERNS = [
    {
      id: 'nmms8', name: '8th NMMS — MAT 90 + SAT 90 (Sci 35 · Social 35 · Maths 20)',
      title: 'NMMS Paper Practice', duration: 90, join: 15, top: 3, open_to: 'paid',
      papers: [
        { name: 'MAT', parts: [{ label: 'MAT (बौद्धिक क्षमता)', match: ['mat', 'बौद्धिक', 'mental', 'reasoning'], count: 90 }] },
        { name: 'SAT', parts: [
          { label: 'Science', match: ['science', 'विज्ञान'], not: ['social', 'सामाजिक'], count: 35 },
          { label: 'Social Science', match: ['social', 'सामाजिक', 'इतिहास', 'भूगोल', 'नागरिक', 'history', 'geography', 'civics'], count: 35 },
          { label: 'Maths', match: ['math', 'गणित'], count: 20 },
        ] },
      ],
      // MAT: सोम–शुक्र सकाळी 7, शनिवारी दुपारी 4; SAT: सोम–शनि संध्याकाळी 7; रविवारी नाही (महा-Test)
      slots: { MAT: { 1: '07:00', 2: '07:00', 3: '07:00', 4: '07:00', 5: '07:00', 6: '16:00' }, SAT: { 1: '19:00', 2: '19:00', 3: '19:00', 4: '19:00', 5: '19:00', 6: '19:00' } },
    },
    {
      // 4थी शिष्यवृत्ती (पूर्वीची 5वी), 2020–2024 papers: पेपर 1 = मराठी 1–25 + गणित 26–75, पेपर 2 = इंग्रजी 1–25 + बुद्धिमत्ता 26–75;
      // every question 2 marks (150), 90 minutes, no negative marking. `gen` = the subject in Create Quiz › 🎓 शिष्यवृत्ती
      // that can fill this part's bank (📦 सराव बँक).
      id: 'sch4', exam: '4', name: '4थी शिष्यवृत्ती — पेपर 1 (मराठी 25 + गणित 50) · पेपर 2 (इंग्रजी 25 + बुद्धिमत्ता 50)',
      title: 'शिष्यवृत्ती Paper Practice', duration: 90, join: 15, top: 3, open_to: 'paid',
      papers: [
        { name: 'पेपर 1', parts: [
          { label: 'मराठी', match: ['मराठी', 'marathi'], count: 25, marks: 2, gen: 'मराठी' },
          { label: 'गणित', match: ['गणित', 'math'], count: 50, marks: 2, gen: 'गणित' },
        ] },
        { name: 'पेपर 2', parts: [
          { label: 'इंग्रजी', match: ['english', 'इंग्रजी', 'इंग्लिश'], count: 25, marks: 2, gen: 'English' },
          { label: 'बुद्धिमत्ता', match: ['बुद्धिमत्ता', 'intelligence', 'reasoning', 'बौद्धिक'], count: 50, marks: 2, gen: 'बुद्धिमत्ता' },
        ] },
      ],
      // 9-10 वर्षांची मुलं: रोज एक पेपर, आलटून पालटून — सोम/बुध/शुक्र पेपर 1, मंगळ/गुरु/शनि पेपर 2, संध्याकाळी 6; रविवारी महा-Test
      slots: { 'पेपर 1': { 1: '18:00', 3: '18:00', 5: '18:00' }, 'पेपर 2': { 2: '18:00', 4: '18:00', 6: '18:00' } },
    },
    {
      // 7वी शिष्यवृत्ती (UPS, पूर्वीची 8वी पूर्व माध्यमिक), 2021–2026 papers: same shape as 4थी — पेपर 1 = मराठी 1–25 + गणित 26–75,
      // पेपर 2 = इंग्रजी 1–25 + बुद्धिमत्ता 26–75; 2 marks each (150), 90 minutes, no negative marking.
      id: 'sch7', exam: '7', name: '7वी शिष्यवृत्ती (UPS) — पेपर 1 (मराठी 25 + गणित 50) · पेपर 2 (इंग्रजी 25 + बुद्धिमत्ता 50)',
      title: 'शिष्यवृत्ती Paper Practice', duration: 90, join: 15, top: 3, open_to: 'paid',
      papers: [
        { name: 'पेपर 1', parts: [
          { label: 'मराठी', match: ['मराठी', 'marathi'], count: 25, marks: 2, gen: 'मराठी' },
          { label: 'गणित', match: ['गणित', 'math'], count: 50, marks: 2, gen: 'गणित' },
        ] },
        { name: 'पेपर 2', parts: [
          { label: 'इंग्रजी', match: ['english', 'इंग्रजी', 'इंग्लिश'], count: 25, marks: 2, gen: 'English' },
          { label: 'बुद्धिमत्ता', match: ['बुद्धिमत्ता', 'intelligence', 'reasoning', 'बौद्धिक'], count: 50, marks: 2, gen: 'बुद्धिमत्ता' },
        ] },
      ],
      slots: { 'पेपर 1': { 1: '18:00', 3: '18:00', 5: '18:00' }, 'पेपर 2': { 2: '18:00', 4: '18:00', 6: '18:00' } },
    },
    // English medium (owner 2026-12-05, the 2026 papers 0501/0502 and 0511/0522): पेपर 1 = English (first language) 1–25 +
    // गणित 26–75, पेपर 2 = मराठी (third language) 1–25 + बुद्धिमत्ता 26–75; 2 marks each, 90 minutes.
    ...['4', '7'].map(ex => ({
      id: `sch${ex}en`, exam: ex, name: `${ex === '4' ? '4थी' : '7वी'} शिष्यवृत्ती English माध्यम — पेपर 1 (English 25 + गणित 50) · पेपर 2 (मराठी 25 + बुद्धिमत्ता 50)`,
      title: 'शिष्यवृत्ती Paper Practice', duration: 90, join: 15, top: 3, open_to: 'paid',
      papers: [
        { name: 'पेपर 1', parts: [
          { label: 'English', match: ['english', 'इंग्रजी', 'इंग्लिश'], count: 25, marks: 2, gen: 'English' },
          { label: 'गणित', match: ['गणित', 'math'], count: 50, marks: 2, gen: 'गणित' },
        ] },
        { name: 'पेपर 2', parts: [
          { label: 'मराठी', match: ['मराठी', 'marathi'], count: 25, marks: 2, gen: 'मराठी' },
          { label: 'बुद्धिमत्ता', match: ['बुद्धिमत्ता', 'intelligence', 'reasoning', 'बौद्धिक'], count: 50, marks: 2, gen: 'बुद्धिमत्ता' },
        ] },
      ],
      slots: { 'पेपर 1': { 1: '18:00', 3: '18:00', 5: '18:00' }, 'पेपर 2': { 2: '18:00', 4: '18:00', 6: '18:00' } },
    })),
  ];
  function _wkFillPatternList() {
    const sel = $('wk-pattern');
    if (sel && !sel.options.length) sel.innerHTML = _WK_PATTERNS.map(x => `<option value="${x.id}">${_esc(x.name)}</option>`).join('');
  }
  function _wkApplyPattern() {
    const pt = _WK_PATTERNS.find(x => x.id === $('wk-pattern')?.value);
    if (!pt) return;
    const subjects = _wkPool.map(x => x.subject);
    const missing = [], gens = [];
    const find = part => subjects.filter(n => { const l = n.toLowerCase(); return part.match.some(m => l.includes(m)) && !(part.not || []).some(m => l.includes(m)); })
      // "MAT" must not catch "Maths"
      .filter(n => !(part.match.includes('mat') && /math|गणित/i.test(n)));
    _wkPapers = pt.papers.map(pp => {
      const parts = [];
      for (const part of pp.parts) {
        const hit = find(part);
        if (!hit.length) { missing.push(part.label); continue; }
        hit.forEach((subject, i) => parts.push({ subject, chapters: [], count: Math.floor(part.count / hit.length) + (i < part.count % hit.length ? 1 : 0), marks: part.marks || 1 }));
        if (part.gen) gens.push({ label: part.label, subject: hit[0], gen: part.gen });
      }
      return { name: pp.name, order: 'sections', negative: 0, parts };
    });
    _wkGrid = pt.papers.map(pp => ({ ...(pt.slots[pp.name] || {}) }));
    $('wk-title').value = pt.title;
    $('wk-dur').value = pt.duration;
    $('wk-join').value = pt.join;
    $('wk-top').value = String(pt.top);
    $('wk-open').value = pt.open_to;
    _wkGenExam = pt.exam || ''; _wkGenParts = gens.filter(g => window.SCHGEN?.GROUPS[_wkGenExam]?.[g.gen]); _wkGenBatch = $('wk-batch')?.value || '';
    _wkPaintPapers(); _wkPaintSlots(); _wkPaintBank();
    APP.toast(missing.length ? `⚠️ या class मध्ये हे विषय सापडले नाहीत: ${missing.join(', ')} — खालच्या पेपरमध्ये हाताने निवडा` : '✅ Pattern भरला — तपासा आणि Save करा', missing.length ? 'info' : 'success');
  }
  const _wkNewPaper = () => ({ name: '', order: 'sections', negative: 0, parts: [] });

  // ── 📦 सराव बँक (owner 2026-11-20): the daily papers draw from the class's question bank, least-used first.
  // For an exam the scholarship generator knows (4थी), one click makes N paper-like questions of a subject
  // (types in the same proportion as the 2020–2024 papers, easy / medium / hard mixed) and saves them in that
  // subject of the class. q_id comes from the question's own text, so the same question is never saved twice.
  let _wkGenParts = [], _wkGenExam = '', _wkGenBusy = false, _wkGenBatch = '', _wkGenMsg = {}, _wkGenN = {};
  const _wkHash = s => { let h1 = 0xdeadbeef, h2 = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); } h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909); return (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36); };
  function _wkPaintBank() {
    const box = $('wk-bank');
    if (!box) return;
    if (_wkGenBatch !== ($('wk-batch')?.value || '')) { _wkGenParts = []; _wkGenExam = ''; _wkGenMsg = {}; _wkGenBatch = $('wk-batch')?.value || ''; }
    // a saved 4थी / 7वी schedule opened again: find the bank subjects without pressing the pattern button
    const bn = $('wk-batch')?.value || '', ek = (API.engineKeyOf && API.engineKeyOf(bn)) || '', ex = ek ? (API.engineExamOf ? API.engineExamOf(ek) : ek.slice(3, 4)) : !/(शिष्यवृत्ती|scholar|UPS)/i.test(bn) ? '' : /(4\s*थी|चौथी|4th)/i.test(bn) ? '4' : /(7\s*वी|सातवी|7th|8\s*वी|आठवी|8th|UPS)/i.test(bn) ? '7' : '';
    if (!_wkGenParts.length && ex) {
      const pt = _WK_PATTERNS.find(x => x.exam === ex && /en$/.test(x.id) === (_wkLang(bn) === 'en')), subs = _wkPool.map(x => x.subject);
      _wkGenParts = pt.papers.flatMap(p => p.parts).filter(part => window.SCHGEN?.GROUPS[ex]?.[part.gen]).map(part => ({ label: part.label, gen: part.gen, subject: subs.find(n => part.match.some(m => n.toLowerCase().includes(m))) })).filter(g => g.subject);
      _wkGenExam = _wkGenParts.length ? ex : '';
    }
    if (!_wkGenParts.length || !_wkGenExam || !window.SCHGEN) { box.hidden = true; box.innerHTML = ''; return; }
    box.hidden = false;
    const cnt = s => _wkPool.find(x => x.subject === s)?.questions ?? 0;
    box.innerHTML = `<div class="wka-bank-head"><b>📦 सराव बँक</b> <span class="import-hint">रोजचे पेपर याच प्रश्नांतून बनतात (आधी न आलेले आधी). प्रत्येक विषयात किमान 300–500 प्रश्न ठेवा; कमी पडले की इथूनच आणखी बनवा. एकच प्रश्न दोनदा save होत नाही.</span></div>
      <table class="wka-bank"><tbody>${_wkGenParts.map((g, i) => `<tr><td><b>${_esc(g.label)}</b> → ${_esc(g.subject)}</td><td>${cnt(g.subject)} प्रश्न</td>
        <td><select class="admin-input wk-gen-n" data-i="${i}" aria-label="किती प्रश्न">${[100, 200, 300, 500].map(n => `<option${n === (_wkGenN[i] || 200) ? ' selected' : ''}>${n}</option>`).join('')}</select></td>
        <td><button type="button" class="admin-btn-secondary" data-a="genfill" data-i="${i}"${_wkGenBusy ? ' disabled' : ''}>➕ प्रश्न बनवा</button></td><td class="import-hint" id="wk-gen-st-${i}">${_esc(_wkGenMsg[i] || '')}</td></tr>`).join('')}</tbody></table>`;
  }
  // the class's medium (owner 2026-12-05): English medium → English questions, its मराठी (third language) in मराठी;
  // सेमी → गणित English + मराठी; the English-medium (first language) English lessons only for English medium
  const _wkLang = bn => { const k = (API.engineKeyOf && API.engineKeyOf(bn)) || ''; return k ? k.split('-')[1] : /semi|सेमी/i.test(bn || '') ? 'semi' : /english/i.test(bn || '') ? 'en' : 'mr'; };
  async function _wkGenFill(i) {
    const g = _wkGenParts[i], batch = $('wk-batch')?.value, n = Number($('wk-bank').querySelector(`.wk-gen-n[data-i="${i}"]`)?.value || 200);
    if (!g || !batch || _wkGenBusy) return;
    const st = m => { _wkGenMsg[i] = m; const el = $('wk-gen-st-' + i); if (el) el.textContent = m; };
    _wkGenBusy = true; _wkPaintBank();
    try {
      if (/^(मराठी|English)$/.test(g.gen)) await window.SCHSTOCK?.load();
      const lang = _wkLang(batch), glang = lang === 'en' && g.gen === 'मराठी' ? 'mr' : lang;
      const keys = (SCHGEN.GROUPS[_wkGenExam]?.[g.gen] || []).filter(([name]) => !(g.gen === 'English' && lang !== 'en' && /^English medium/i.test(name))).flatMap(([, ks]) => ks).filter(k => !k.startsWith('f:') || window.FIGGEN?.TYPES.find(t => t.id === k.slice(2))?.fn);
      if (!keys.length) throw new Error('या विषयाचे प्रकार सापडले नाहीत');
      let saved = 0;
      for (let done = 0; done < n; done += 50) {
        const want = Math.min(50, n - done);
        st(`⏳ ${done + 1}–${done + want} / ${n}: प्रश्न बनत आहेत…`);
        const items = SCHGEN.generate(_wkGenExam, g.gen, keys, want, 3, true, glang);
        const recs = await SCHGEN.toBankQuestions(items, { exam: _wkGenExam, batch, subject: g.subject }, (stage, a, b) => st(`⏳ ${done + 1}–${done + want} / ${n}: ${stage === 'draw' ? 'आकृत्या' : stage === 'upload' ? 'चित्रं upload' : 'save'} ${a || ''}${b ? '/' + b : ''}`));
        const out = recs.map(r => ({ ...r, batch, subject: g.subject, q_id: 'sch' + _wkGenExam + '_' + _wkHash([batch, g.subject, r.question, JSON.stringify(r.options), /* a figure-reasoning picture is the question itself; a scholarship picture (clock, chart) is redrawn each time */ (r.tags || []).includes('reasoning') || Object.values(r.option_images || {}).some(Boolean) ? JSON.stringify(r.option_images || {}) + (r.image || '') : ''].join('|')) }));
        await API.bulkSaveQuestions(out);
        saved += out.length;
      }
      st('⏳ प्रश्न मोजत आहे…');
      await _loadWeeklySubjects();
      st(`✅ ${saved} प्रश्न save झाले`);
      APP.toast(`✅ ${g.subject}: ${saved} प्रश्न सराव बँकेत गेले`, 'success');
    } catch (err) { st('⚠️ ' + (err?.message || 'झालं नाही')); APP.toast(err?.message || 'प्रश्न save झाले नाहीत', 'error'); }
    _wkGenBusy = false; _wkPaintBank();
  }
  // questions a part can get: its chosen chapters (or the whole subject)
  function _wkAvail(part) {
    const s = _wkPool.find(x => x.subject === part.subject);
    if (!s) return 0;
    if (!part.chapters?.length) return s.questions;
    const want = new Set(part.chapters);
    return (s.chapters || []).filter(c => want.has(c.chapter)).reduce((n, c) => n + c.questions, 0);
  }
  function _wkPaintPapers() {
    const box = $('wk-papers');
    if (!box) return;
    box.innerHTML = _wkPapers.map((p, pi) => {
      // rows: the paper's parts first (in their order), then the class's other subjects (not ticked)
      const used = new Set(p.parts.map(x => x.subject));
      const rows = [...p.parts.map(x => ({ ...x, on: true })), ..._wkPool.filter(s => !used.has(s.subject)).map(s => ({ subject: s.subject, chapters: [], count: 10, marks: 1, on: false }))];
      const total = p.parts.reduce((n, x) => n + (Number(x.count) || 0), 0);
      const marks = p.parts.reduce((n, x) => n + (Number(x.count) || 0) * (Number(x.marks) || 0), 0);
      return `<div class="wka-paper" data-p="${pi}">
        <div class="wka-paper-head">
          <b>पेपर ${pi + 1}</b>
          <input class="admin-input" data-f="name" placeholder="पेपरचं नाव, उदा. SAT पेपर" maxlength="60" value="${_esc(p.name)}" aria-label="पेपरचं नाव" />
          <label>क्रम <select class="admin-input" data-f="order"><option value="sections" ${p.order !== 'mix' ? 'selected' : ''}>📚 विषय क्रमाने</option><option value="mix" ${p.order === 'mix' ? 'selected' : ''}>🔀 Mix</option></select></label>
          <label>चुकीच्या उत्तराला वजा <input class="admin-input" data-f="negative" type="number" min="0" max="10" step="0.25" value="${Number(p.negative) || 0}" style="width:70px" /></label>
          ${_wkPapers.length > 1 ? '<button type="button" class="admin-btn-secondary" data-a="delp">🗑️ पेपर काढा</button>' : ''}
        </div>
        <table class="wka-parts"><thead><tr><th></th><th>विषय</th><th>Chapters</th><th>प्रश्न</th><th>गुण / प्रश्न</th><th></th></tr></thead><tbody>
          ${rows.map((x, ri) => {
            const avail = _wkAvail(x), short = x.on && (Number(x.count) || 0) > avail;
            const all = !x.chapters?.length, chs = _wkPool.find(s => s.subject === x.subject)?.chapters || [];
            return `<tr class="${x.on ? '' : 'off'}" data-s="${_esc(x.subject)}">
              <td><input type="checkbox" data-a="on" ${x.on ? 'checked' : ''} aria-label="${_esc(x.subject)} घ्या" /></td>
              <td>${_esc(x.subject)}<br><small>${avail} प्रश्न उपलब्ध</small>${short ? `<div class="wka-warn">⚠️ ${x.count} मागितले, फक्त ${avail} आहेत</div>` : ''}</td>
              <td>${x.on ? `<details><summary>${all ? 'सगळे chapters' : x.chapters.length + ' chapters'}</summary><div class="wka-chap">
                  <label><input type="checkbox" data-a="allch" ${all ? 'checked' : ''} /> <b>सगळे निवडा</b></label>
                  ${chs.map(c => `<label><input type="checkbox" data-a="ch" value="${_esc(c.chapter)}" ${all || x.chapters.includes(c.chapter) ? 'checked' : ''} /> ${_esc(c.chapter)} <small>(${c.questions})</small></label>`).join('')}
                </div></details>` : '—'}</td>
              <td><input type="number" class="admin-input" data-f="count" min="1" max="200" value="${Number(x.count) || 10}" ${x.on ? '' : 'disabled'} aria-label="प्रश्न" /></td>
              <td><input type="number" class="admin-input" data-f="marks" min="0.25" max="20" step="0.25" value="${Number(x.marks) || 1}" ${x.on ? '' : 'disabled'} aria-label="गुण" /></td>
              <td>${x.on && p.order !== 'mix' ? `<button type="button" class="admin-btn-secondary" data-a="up" ${ri === 0 ? 'disabled' : ''} aria-label="वर">⬆</button><button type="button" class="admin-btn-secondary" data-a="down" ${ri >= p.parts.length - 1 ? 'disabled' : ''} aria-label="खाली">⬇</button>` : ''}</td>
            </tr>`;
          }).join('')}
        </tbody></table>
        <div class="wka-sum">एकूण ${total} प्रश्न · ${marks} गुण${Number(p.negative) ? ` · चुकीला −${Number(p.negative)}` : ''}${p.parts.some(x => (Number(x.count) || 0) > _wkAvail(x)) ? ' · <span class="wka-warn">⚠️ काही विषयांत प्रश्न कमी — जितके आहेत तितके येतील</span>' : ''}</div>
      </div>`;
    }).join('') + `<div><button type="button" class="admin-btn-secondary" data-a="addp">➕ आणखी पेपर${_wkKind() === 'daily' ? '' : ' (आलटून-पालटून येतील)'}</button></div>`;
  }
  function _wkPaperEvent(e) {
    const t = e.target, pBox = t.closest('.wka-paper');
    if (t.dataset.a === 'addp') { _wkPapers.push(_wkNewPaper()); _wkGrid.push({}); _wkPaintPapers(); if (_wkKind() === 'daily') _wkPaintSlots(); return; }
    if (!pBox) return;
    const p = _wkPapers[Number(pBox.dataset.p)];
    if (t.dataset.a === 'delp') { _wkPapers.splice(Number(pBox.dataset.p), 1); _wkGrid.splice(Number(pBox.dataset.p), 1); _wkPaintPapers(); if (_wkKind() === 'daily') _wkPaintSlots(); return; }
    if (t.dataset.f === 'name') { p.name = t.value; if (e.type === 'change' && _wkKind() === 'daily') _wkPaintSlots(); return; }
    if (t.dataset.f === 'order') { p.order = t.value; _wkPaintPapers(); return; }
    if (t.dataset.f === 'negative') { p.negative = Number(t.value) || 0; if (e.type === 'change') _wkPaintPapers(); return; }
    const row = t.closest('tr[data-s]'); if (!row) return;
    const subject = row.dataset.s, idx = p.parts.findIndex(x => x.subject === subject), part = p.parts[idx];
    if (t.dataset.a === 'on') {
      if (t.checked && !part) p.parts.push({ subject, chapters: [], count: Number(row.querySelector('[data-f="count"]').value) || 10, marks: Number(row.querySelector('[data-f="marks"]').value) || 1 });
      if (!t.checked && part) p.parts.splice(idx, 1);
      _wkPaintPapers(); return;
    }
    if (!part) return;
    if (t.dataset.f === 'count') { part.count = Number(t.value) || 1; if (e.type === 'change') _wkPaintPapers(); return; }
    if (t.dataset.f === 'marks') { part.marks = Number(t.value) || 1; if (e.type === 'change') _wkPaintPapers(); return; }
    if (t.dataset.a === 'allch') { part.chapters = []; _wkPaintPapers(); return; }
    if (t.dataset.a === 'ch') {
      const chs = [...row.querySelectorAll('[data-a="ch"]')].filter(c => c.checked).map(c => c.value);
      const allN = row.querySelectorAll('[data-a="ch"]').length;
      part.chapters = chs.length === allN ? [] : chs;
      _wkPaintPapers();
      row.isConnected || $('wk-papers').querySelector(`.wka-paper[data-p="${pBox.dataset.p}"] tr[data-s="${CSS.escape(subject)}"] details`)?.setAttribute('open', '');
      return;
    }
    if (t.dataset.a === 'up' && idx > 0) { [p.parts[idx - 1], p.parts[idx]] = [p.parts[idx], p.parts[idx - 1]]; _wkPaintPapers(); return; }
    if (t.dataset.a === 'down' && idx < p.parts.length - 1) { [p.parts[idx + 1], p.parts[idx]] = [p.parts[idx], p.parts[idx + 1]]; _wkPaintPapers(); }
  }

  async function _loadWeeklySubjects(preselect) {
    const box = $('wk-subjects'), batch = $('wk-batch')?.value;
    if (!box || !batch) return;
    box.innerHTML = '<span class="import-hint">⏳ विषय आणि प्रश्न मोजत आहे…</span>';
    try {
      const r = await API.adminWeekly('GET', `/pool?batch=${encodeURIComponent(batch)}&types=${_wkTypes().join(',')}&source=${$('wk-source').value}`);
      _wkPool = r.data || [];
      if (_wkMode() === 'papers') _wkPaintPapers();
      _wkPaintBank();
      const keep = Array.isArray(preselect) ? new Set(preselect) : null;
      box.innerHTML = 'विषय (क्रमाने दर आठवड्याला एक): ' + (r.data || []).map(s => `
        <label class="wka-subj${s.questions ? '' : ' empty'}"><input type="checkbox" class="wk-subj" value="${_esc(s.subject)}" ${(!keep || keep.has(s.subject) || (keep.size === 0)) && s.questions ? 'checked' : ''} ${s.questions ? '' : 'disabled'} />
          ${_esc(s.subject)} <small>(${s.questions} प्रश्न)</small></label>`).join('');
    } catch (err) { box.innerHTML = `<span class="import-hint">विषय आणता आले नाहीत: ${_esc(err?.message || '')}</span>`; }
  }

  function _fillWeeklyForm(s) {
    _wkEditing = s ? s._id : null;
    $('wk-batch').value = s?.batch || $('wk-batch').value;
    $('wk-batch').disabled = !!s;
    $('wk-title').value = s?.title || 'महा-Test';
    $('wk-day').value = String(s?.day_of_week ?? 0);
    $('wk-time').value = s?.start_time || '18:00';
    $('wk-dur').value = s?.duration_minutes || 30;
    $('wk-win').value = s?.window_minutes || 30;
    $('wk-result').value = s?.result_time || '20:00';
    $('wk-count').value = s?.question_count || 30;
    $('wk-source').value = s?.question_source || 'both';
    $('wk-open').value = s?.open_to || 'all';
    const types = new Set(s?.question_types?.length ? s.question_types : ['mcq']);
    document.querySelectorAll('.wk-type').forEach(c => { c.checked = types.has(c.value); });
    $('btn-wk-save').textContent = s ? '💾 बदल Save करा' : '💾 Save — automation सुरू';
    _wkPapers = (s?.papers || []).map(p => ({ ...p, parts: (p.parts || []).map(x => ({ ...x, chapters: [...(x.chapters || [])] })) }));
    const mode = s?.mode === 'papers' ? 'papers' : 'subject';
    document.querySelectorAll('input[name="wk-mode"]').forEach(r => { r.checked = r.value === mode; });
    const kind = s?.kind === 'daily' ? 'daily' : (s ? 'weekly' : _wkKind());
    document.querySelectorAll('input[name="wk-kind"]').forEach(r => { r.checked = r.value === kind; });
    $('wk-join').value = s?.join_minutes ?? 15;
    $('wk-until').value = s?.open_until || '';
    $('wk-from').value = s?.start_date || '';
    $('wk-to').value = s?.end_date || '';
    $('wk-holidays').value = (s?.skip_dates || []).join(', ');
    $('wk-top').value = String([3, 5, 10].includes(s?.banner_top) ? s.banner_top : (kind === 'daily' ? 3 : 10));
    $('wk-sameday').checked = !!s?.papers_same_day;
    $('wk-gap').value = s?.gap_minutes ?? 60;
    _wkSlotsIn(s);
    _wkFillPatternList();
    _wkShowMode();
    _loadWeeklySubjects(s?.subjects || null);
  }

  async function _saveWeekly() {
    const body = {
      batch: $('wk-batch').value, title: $('wk-title').value.trim() || 'महा-Test',
      day_of_week: Number($('wk-day').value), start_time: $('wk-time').value || '18:00', result_time: $('wk-result').value || '',
      duration_minutes: Number($('wk-dur').value), window_minutes: Number($('wk-win').value),
      question_count: Number($('wk-count').value), question_source: $('wk-source').value, open_to: $('wk-open').value,
      question_types: _wkTypes(), subjects: [...document.querySelectorAll('.wk-subj')].filter(c => c.checked).map(c => c.value), enabled: true,
      mode: _wkMode(),
    };
    if (body.mode === 'papers') body.papers = _wkPapers;
    body.kind = _wkKind();
    if (body.kind === 'daily') {
      body.mode = 'papers'; body.papers = _wkPapers;
      body.slots = _wkSlotsOut();
      body.window_minutes = body.duration_minutes;   // one fixed end for the whole class
      body.result_time = '';
      body.join_minutes = Number($('wk-join').value) || 0;
      body.open_until = $('wk-until').value || '';   // '' = everyone at the paper's time; '22:00' = any time till then
      if (body.open_until) body.join_minutes = 0;     // open all day → may start any time in it
      body.start_date = $('wk-from').value || '';
      body.end_date = $('wk-to').value || '';
      body.skip_dates = String($('wk-holidays').value || '').split(/[\s,]+/).map(x => x.trim()).filter(Boolean);
      body.banner_top = Number($('wk-top').value) || 3;
      body.papers_same_day = false;
      if (body.skip_dates.some(d => !/^\d{4}-\d{2}-\d{2}$/.test(d))) { APP.toast('सुट्टीच्या तारखा 2026-12-25 अशा लिहा', 'error'); return; }
      if (!body.slots.length) { APP.toast('वेळापत्रकात किमान एका पेपरची वेळ द्या', 'error'); return; }
      if (body.end_date && body.start_date && body.end_date < body.start_date) { APP.toast('"कधीपर्यंत" ही तारीख "कधीपासून" नंतरची हवी', 'error'); return; }
    } else if (body.mode === 'papers') {
      body.papers_same_day = $('wk-sameday').checked;
      body.gap_minutes = Number($('wk-gap').value) || 0;
    }
    if (!body.batch) { APP.toast('Class निवडा', 'error'); return; }
    if (!body.question_types.length) { APP.toast('किमान एक प्रश्न प्रकार निवडा', 'error'); return; }
    if (body.mode === 'papers') {
      if (!_wkPapers.length) { APP.toast('किमान एक पेपर बनवा', 'error'); return; }
      if (_wkPapers.some(p => !String(p.name || '').trim())) { APP.toast('प्रत्येक पेपरला नाव द्या', 'error'); return; }
      if (_wkPapers.some(p => !p.parts.length)) { APP.toast('प्रत्येक पेपरमध्ये किमान एक विषय निवडा', 'error'); return; }
      if (!body.subjects.length) body.subjects = [...new Set(_wkPapers.flatMap(p => p.parts.map(x => x.subject)))];
    } else if (!body.subjects.length) { APP.toast('किमान एक विषय निवडा (ज्यात प्रश्न आहेत)', 'error'); return; }
    if (body.kind !== 'daily' && body.window_minutes < body.duration_minutes) { APP.toast('खिडकी test च्या वेळेइतकी किंवा जास्त हवी', 'error'); return; }
    const toMin = t => { const [h, m] = String(t).split(':').map(Number); return h * 60 + m; };
    const lastEnd = toMin(body.start_time) + (body.papers_same_day ? (_wkPapers.length - 1) * (Math.max(body.window_minutes, body.duration_minutes) + body.gap_minutes) : 0) + body.window_minutes;
    if (body.kind !== 'daily' && body.result_time && toMin(body.result_time) < lastEnd) { APP.toast(body.papers_same_day ? 'Result ची वेळ शेवटचा पेपर संपल्यानंतरची हवी' : 'Result ची वेळ test संपल्यानंतरची हवी', 'error'); return; }
    try {
      if (_wkEditing) await API.adminWeekly('PUT', `/schedules/${_wkEditing}`, body);
      else await API.adminWeekly('POST', '/schedules', body);
      APP.toast(body.kind === 'daily' ? '✅ Save झालं — पुढचा practice पेपर तयार' : '✅ Save झालं — पुढचा महा-Test तयार', 'success');
      _fillWeeklyForm(null);
      _loadWeekly();
    } catch (err) { APP.toast(err?.message || 'Save झालं नाही', 'error'); }
  }

  async function _loadWeekly() {
    const list = $('wk-schedules'), evList = $('wk-events'), sel = $('wk-batch');
    if (!list) return;
    if (sel && !sel.options.length) {
      try {
        const batches = await API.fetchGuestBatches();
        sel.innerHTML = batches.map(b => `<option value="${_esc(b.name)}">${_esc(b.name)}</option>`).join('');
        _loadWeeklySubjects();
      } catch { /* list stays empty */ }
    }
    try {
      _wkSchedules = (await API.adminWeekly('GET', '/schedules'))?.data || [];
      list.innerHTML = _wkSchedules.length ? '' : '<p class="import-hint">अजून कोणताही महा-Test set केलेला नाही.</p>';
      _wkSchedules.forEach(s => {
        const item = document.createElement('div');
        item.className = 'batch-admin-item';
        item.dataset.kind = s.kind === 'daily' ? 'daily' : 'weekly';   // the Sync sub-tabs show one kind
        const short = (s.next?.shortages || []).map(x => `${_esc(x.subject)}: ${x.want} मागितले, ${x.got} मिळाले`).join(' · ');
        const next = s.next ? (s.next.status === 'skipped' ? '⚠️ पुढचा test बनला नाही (प्रश्न नाहीत)' : `पुढचा: <b>${_esc(s.next.subject)}</b> · ${_esc(new Date(s.next.starts_at).toLocaleString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }))} · ${s.next.questions} प्रश्न${short ? ` <span class="wka-warn">⚠️ प्रश्न कमी — ${short}</span>` : ''}`) : '—';
        const what = s.mode === 'papers' ? (s.kind === 'daily' ? `पेपर: ${(s.papers || []).map(p => `${_esc(p.name)} (${(p.parts || []).reduce((n, x) => n + (Number(x.count) || 0), 0)} प्रश्न)`).join(', ')}` : s.papers_same_day ? `सगळे पेपर एकाच दिवशी: ${(s.papers || []).map(p => _esc(p.name)).join(` → ${s.gap_minutes} मि gap → `)}` : `पेपर आलटून-पालटून: ${(s.papers || []).map(p => _esc(p.name)).join(' → ')}`) : `${s.question_count} प्रश्न`;
        const daily = s.kind === 'daily';
        const when = daily
          ? `📝 रोज: ${(s.papers || []).map(p => `<b>${_esc(p.name)}</b> ${_WK_ORDER.filter(d => (s.slots || []).some(x => x.paper === p.name && x.dow === d)).map(d => `${_WK_DAYS[d].slice(0, 3)} ${_esc((s.slots || []).find(x => x.paper === p.name && x.dow === d).time)}`).join(', ')}`).join(' · ')} · ${s.duration_minutes} मि · ${s.open_until ? `🕘 दिवसभर खुला — ${_esc(s.open_until)} पर्यंत कधीही` : `सुरू करायची मुदत ${s.join_minutes} मि`}${s.end_date ? ` · ${_esc(s.end_date)} पर्यंत` : ''}${(s.skip_dates || []).length ? ` · सुट्टी ${s.skip_dates.length}` : ''}`
          : `दर ${_WK_DAYS[s.day_of_week]} ${_esc(s.start_time)} ते ${_esc(_wkEnd(s))} · Result ${_esc(s.result_time || _wkEnd(s))} · ${s.duration_minutes} मि test`;
        item.innerHTML = `
          <div>
            <div class="batch-admin-name">${s.enabled ? '🟢' : '⏸️'} ${_esc(s.title)} · ${_esc(s.batch)}</div>
            <div class="batch-admin-meta">${when} · ${what} · ${_esc((s.question_types || []).join(', '))} · ${s.open_to === 'paid' ? 'फक्त paid' : 'सगळे'}</div>
            <div class="batch-admin-meta">${next}</div>
          </div>
          <div class="batch-admin-actions">
            <button class="admin-btn-secondary" data-a="edit" type="button">✏️ बदला</button>
            ${s.mode === 'papers' ? '<button class="admin-btn-secondary" data-a="preview" type="button">👁 Preview</button>' : ''}
            ${daily ? (s.papers || []).map((p, i) => `<button class="admin-btn-secondary" data-a="trial" data-paper="${i}" type="button">▶ Trial ${_esc(p.name)}</button>`).join('') : '<button class="admin-btn-secondary" data-a="trial" type="button">▶ Trial आत्ता</button>'}
            <button class="admin-btn-secondary" data-a="toggle" type="button">${s.enabled ? '⏸️ थांबवा' : '▶️ चालू करा'}</button>
            <button class="admin-btn-secondary" data-a="del" type="button">🗑️</button>
          </div>`;
        item.querySelector('[data-a="edit"]').onclick = () => { _fillWeeklyForm(s); $('wk-title')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
        item.querySelector('[data-a="preview"]')?.addEventListener('click', () => _showWeeklyPreview(s, 0));
        item.querySelectorAll('[data-a="trial"]').forEach(b => b.onclick = async e => {
          const btn = e.currentTarget, label = btn.textContent;
          if (btn.disabled) return;
          btn.disabled = true; btn.textContent = '⏳ बनत आहे…';   // one click = one trial (server also allows only one at a time)
          try {
            const r = await API.adminWeekly('POST', `/schedules/${s._id}/trial`, { start_in_minutes: 1, window_minutes: daily ? s.duration_minutes : 30, ...(btn.dataset.paper !== undefined ? { paper: Number(btn.dataset.paper) } : {}) });
            const short = (r.data.shortages || []).map(x => `${x.subject} ${x.got}/${x.want}`).join(', ');
            APP.toast((r.existing
              ? `ℹ️ Trial आधीच चालू आहे: ${r.data.subject}, ${r.data.questions} प्रश्न. Student app मध्ये बघा.`
              : `✅ Trial: ${r.data.subject}, ${r.data.questions} प्रश्न — 1 मिनिटात सुरू (${daily ? s.duration_minutes : 30} मि). Student app मध्ये बघा.`) + (short ? ` ⚠️ प्रश्न कमी: ${short}` : ''), short ? 'info' : 'success');
            _loadWeekly();
          } catch (err) {
            APP.toast(err?.message || 'Trial बनला नाही', 'error');
            btn.disabled = false; btn.textContent = label;
          }
        });
        item.querySelector('[data-a="toggle"]').onclick = async () => {
          try { await API.adminWeekly('PUT', `/schedules/${s._id}`, { enabled: !s.enabled }); _loadWeekly(); } catch (err) { APP.toast(err?.message || 'जमलं नाही', 'error'); }
        };
        item.querySelector('[data-a="del"]').onclick = async () => {
          if (window.UI?.confirmAsync && !(await UI.confirmAsync(`${s.batch} चा महा-Test automation काढायचा?`))) return;
          try { await API.adminWeekly('DELETE', `/schedules/${s._id}`); _loadWeekly(); } catch (err) { APP.toast(err?.message || 'जमलं नाही', 'error'); }
        };
        list.appendChild(item);
      });
      const events = (await API.adminWeekly('GET', '/events'))?.data || [];
      evList.innerHTML = events.length ? '' : '<p class="import-hint">अजून नाही.</p>';
      const now = Date.now();
      events.forEach(e => {
        const st = e.status === 'skipped' ? '⚠️ बनला नाही' : now < new Date(e.starts_at) ? '⏳ येणारा' : now < new Date(e.ends_at) ? '🔴 LIVE' : '✅ झाला';
        const item = document.createElement('div');
        item.className = 'batch-admin-item';
        item.dataset.kind = e.kind === 'daily' ? 'daily' : 'weekly';
        item.innerHTML = `
          <div>
            <div class="batch-admin-name">${st} · ${_esc(e.batch)} · ${_esc(e.subject)}${e.is_trial ? ' (trial)' : ''}</div>
            <div class="batch-admin-meta">${_esc(new Date(e.starts_at).toLocaleString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }))} · registered ${e.registered} · दिला ${e.submitted}${e.skip_reason ? ' · ' + _esc(e.skip_reason) : ''}</div>
          </div>
          <div class="batch-admin-actions">
            ${e.submitted ? '<button class="admin-btn-secondary" data-a="res" type="button">🏆 Results</button>' : e.registered ? `<button class="admin-btn-secondary" data-a="res" type="button">👥 नोंदलेले (${e.registered})</button>` : ''}
            ${e.submitted && !e.is_trial ? '<span class="batch-admin-meta" title="results असलेला test काढता येत नाही">🔒</span>' : '<button class="admin-btn-secondary" data-a="del" type="button" title="हा test काढा">🗑️</button>'}
          </div>`;
        item.querySelector('[data-a="res"]')?.addEventListener('click', () => _showWeeklyResults(e._id));
        item.querySelector('[data-a="del"]')?.addEventListener('click', async () => {
          const msg = e.submitted ? `हा test (${e.subject}) आणि त्याचे ${e.submitted} results काढायचे?` : `हा test (${e.subject}${e.is_trial ? ', trial' : ''}) काढायचा?`;
          if (window.UI?.confirmAsync && !(await UI.confirmAsync(msg))) return;
          try { await API.adminWeekly('DELETE', `/events/${e._id}`); _loadWeekly(); } catch (err) { APP.toast(err?.message || 'काढता आलं नाही', 'error'); }
        });
        evList.appendChild(item);
      });
    } catch (err) {
      list.innerHTML = `<p class="import-hint">आणता आलं नाही: ${_esc(err?.message || '')}</p>`;
    }
  }

  // 👁 the next days' papers + a sample paper made now (least-used questions; nothing is saved)
  async function _showWeeklyPreview(s, pi) {
    const box = $('wk-results');
    box.innerHTML = '<p class="import-hint">⏳ Preview बनत आहे…</p>';
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    try {
      const d = (await API.adminWeekly('GET', `/schedules/${s._id}/preview?paper=${pi}`))?.data;
      const fmt = t => new Date(t).toLocaleString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
      box.innerHTML = `<h4 class="admin-section-title">👁 Preview · ${_esc(s.title)} · ${_esc(s.batch)}</h4>
        ${d.upcoming?.length ? `<p class="import-hint"><b>पुढचे पेपर:</b> ${d.upcoming.map(x => `${_esc(fmt(x.starts_at))} ${_esc(x.paper)}${x.final ? ' 🏆' : ''}`).join(' · ')}</p>` : ''}
        <div class="admin-toolbar">${(s.papers || []).map((p, i) => `<button type="button" class="${i === pi ? 'admin-btn-primary' : 'admin-btn-secondary'}" data-pv="${i}">${_esc(p.name)}</button>`).join('')}</div>
        <p class="import-hint"><b>${_esc(d.paper)}</b>: ${d.total} प्रश्न · ${d.sections.map(x => `${_esc(x.subject)} ${x.count}`).join(' · ')} · आत्तापर्यंत एकदाही न आलेले ${d.fresh}${d.shortages.length ? ` · <span class="wka-warn">⚠️ प्रश्न कमी: ${d.shortages.map(x => `${_esc(x.subject)} ${x.got}/${x.want}`).join(', ')}</span>` : ''}<br><small>हा फक्त नमुना आहे — खरा पेपर वेळेवर याच नियमाने बनेल (कमी वेळा आलेले प्रश्न आधी).</small></p>
        <ol class="wka-preview">${d.questions.map(q => `<li><small>${_esc(q.subject)} · ${_esc(q.chapter || '')}</small><br>${_esc(q.question)}${q.image ? ' 🖼' : ''}<br><small>✅ ${_esc((q.options || {})[q.answer] ?? q.answer)}</small></li>`).join('')}</ol>`;
      box.querySelectorAll('[data-pv]').forEach(b => b.addEventListener('click', () => _showWeeklyPreview(s, Number(b.dataset.pv))));
    } catch (err) { box.innerHTML = `<p class="import-hint">${_esc(err?.message || 'Preview बनला नाही')}</p>`; }
  }

  async function _showWeeklyResults(id) {
    const box = $('wk-results');
    box.innerHTML = '<p class="import-hint">⏳ …</p>';
    try {
      const r = (await API.adminWeekly('GET', `/events/${id}`))?.data;
      const all = r.entries || [];
      // 📲 the app (noted since 2026-11-22): used the app on some day, or only the website so far
      const today = new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);
      const hasApp = x => !!(x.app_last_day || x.app_first_at || x.via === 'app');
      const appCell = x => hasApp(x)
        ? `📲 App ✓${x.app_last_day ? `<br><small>शेवटचे: ${x.app_last_day === today ? 'आज' : _esc(x.app_last_day.split('-').reverse().join('/'))}</small>` : ''}`
        : `🌐 फक्त website${x.mobile ? `<br>${appLinkBtn(x)}` : ''}`;
      // 📲 App link button: 🟢 not sent yet · 🟠 sent (date) · 🔵 the family opened the link (date)
      const dm = d => new Date(d).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
      function appLinkBtn(x) {
        const st = x.app_link_opened_at ? 'opened' : x.app_link_sent_at ? 'sent' : 'new';
        const label = st === 'opened' ? `👀 Link उघडली<br><small>${_esc(dm(x.app_link_opened_at))}</small>`
          : st === 'sent' ? `✔ पाठवली · पुन्हा<br><small>${_esc(dm(x.app_link_sent_at))}</small>` : '📲 App link पाठवा';
        return `<button type="button" class="wk-app-wa wk-al-${st}" data-id="${_esc(x._id)}" data-m="${_esc(x.mobile)}" data-n="${_esc(x.name || '')}">${label}</button>`;
      }
      const evName = `${r.event.subject} · ${r.event.batch}`;
      // 🏆 which महा-Test of this child this is ("…चा हा तिसरा महा-Test")
      const ord = n => (['', 'पहिला', 'दुसरा', 'तिसरा', 'चौथा', 'पाचवा', 'सहावा', 'सातवा', 'आठवा', 'नववा', 'दहावा'][n] || `${n} वा`);
      const mtNo = x => (x.submitted_at ? (x.mt_given || 1) : (x.mt_given || 0) + 1);   // given: this one is the Nth; not yet: it will be
      const mtCell = x => (x.submitted_at
        ? `🏆 ${ord(mtNo(x))}`
        : `<small>${x.mt_given ? `आधी ${x.mt_given} दिले` : 'आधी एकही नाही'}<br>हा ${ord(mtNo(x))}</small>`);
      const nameOf = x => x.name || 'तुमच्या पाल्या';
      const when = new Date(r.event.starts_at).toLocaleString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
      // the message under each number (WhatsApp opens with it filled in; edit before sending)
      // every message (owner 2026-11-22): the website/app rule, the app link (if no app yet) and — for a
      // child without a subscription — the daily papers + a pay link
      const RULE = '📌 नियम: पहिला महा-Test फक्त एकदाच website वर देता येतो. पुढचे सगळे महा-Test फक्त NKs EduOrbit app मध्येच.';
      const appLinkOf = x => (x._id ? `${API.getApiUrl()}/weekly/app-link/${x._id}` : PLAY_APP);
      const payUrl = x => (x.pay_gid ? `${FREE_SITE}/parent-pay.html?g=${encodeURIComponent(x.pay_gid)}` : '');
      const tail = x => [
        RULE,
        hasApp(x) ? '' : `📲 App (Play Store): ${appLinkOf(x)}`,
        x.paid
          ? `✅ ${nameOf(x)}चं subscription चालू आहे — रोजचे Paper Practice पेपर app मध्ये नक्की द्या.`
          : `📝 Subscription घेतल्यावर रोज Paper Pattern Practice पेपर, सगळे tests आणि notes मिळतात — आजच subscription घ्या 👇\n${payUrl(x) ? `💳 Pay: ${payUrl(x)}` : '💳 App उघडा → "Plan निवडा" → Pay'}`,
      ].filter(Boolean).join('\n\n');
      const msgFor = x => {
        const upcomingNow = Date.now() < new Date(r.event.starts_at).getTime();
        let head;
        if (x.submitted_at) head = `नमस्कार 🙏 ${nameOf(x)}चा हा ${ord(mtNo(x))} महा-Test (${evName}) 👏\nगुण: ${x.score}/${x.total}${x.rank ? ` · क्रमांक #${x.rank}` : ''}\nपुढचा महा-Test पण जरूर द्या 💪`;
        else if (upcomingNow) head = `नमस्कार 🙏 आठवण: ${nameOf(x)}चा हा ${ord(mtNo(x))} महा-Test ${when} ला आहे (${evName}).\nवेळेवर सुरू करा — सगळ्यांना शुभेच्छा! 🏆`;
        else head = `नमस्कार 🙏 ${nameOf(x)}ने ${evName} महा-Test साठी नोंदणी केली होती, पण test दिली नाही.\nपुढचा महा-Test जरूर द्या — तयारीत काही अडचण असेल तर कळवा 🙏`;
        return `${head}\n\n${tail(x)}`;
      };
      // a message carrying the App link counts as the App link sent (the button turns amber)
      const markSent = x => {
        if (!x?._id || hasApp(x)) return;
        API.adminWeekly('POST', `/entries/${x._id}/app-link`).then(d => {
          x.app_link_sent_at = d?.sent_at || new Date().toISOString(); x.app_link_opened_at = d?.opened_at || x.app_link_opened_at;
          draw();
        }).catch(err => APP.toast(err?.message || 'पाठवल्याची नोंद झाली नाही', 'error'));
      };
      const draw = () => {
        const noApp = box.querySelector('#wk-noapp')?.checked;
        const show = all.filter(x => !noApp || !hasApp(x));
        const done = show.filter(x => x.submitted_at), notDone = show.filter(x => !x.submitted_at);
        const row = x => `<tr><td>${x.submitted_at ? (x.rank ?? '—') : '—'}</td><td>${_esc(x.name)}${x.is_guest ? ' <small>(free)</small>' : ''}</td><td>${_esc(x.student_code)}</td><td>${mtCell(x)}</td><td>${x.mobile ? `<a class="wk-num" data-id="${_esc(x._id)}" href="https://wa.me/91${_esc(String(x.mobile).replace(/\D/g, '').slice(-10))}?text=${encodeURIComponent(msgFor(x))}" target="_blank" rel="noopener" title="WhatsApp — संदेश तयार">📱 ${_esc(x.mobile)} 💬</a>` : '—'}</td><td>${appCell(x)}</td><td>${x.submitted_at ? `${x.score}/${x.total}${(x.by_subject || []).length > 1 ? `<br><small>${x.by_subject.map(b => `${_esc(b.subject)} ${b.score}/${b.total}`).join(' · ')}</small>` : ''}` : (upcoming ? '—' : '<small>दिला नाही</small>')}</td><td>${x.submitted_at ? Math.round(x.time_taken / 60) + ' मि' : '—'}</td><td>${x.leave_count ? '⚠️ ' + x.leave_count : '—'}</td></tr>`;
        const head = '<thead><tr><th>Rank</th><th>नाव</th><th>Code</th><th>कितवा</th><th>Mobile (💬 संदेश)</th><th>App</th><th>गुण</th><th>वेळ</th><th>App सोडलं</th></tr></thead>';
        const upcoming = Date.now() < new Date(r.event.starts_at).getTime();
        box.querySelector('#wk-res-body').innerHTML = `
          ${done.length || !notDone.length ? `<table class="wka-table">${head}<tbody>${done.map(row).join('') || '<tr><td colspan="9">—</td></tr>'}</tbody></table>` : ''}
          ${notDone.length ? `<h4 class="admin-section-title" style="margin-top:14px">${upcoming ? '📝 नोंदलेले (महा-Test अजून सुरू व्हायचा)' : '📝 Register केले, test दिली नाही'} — ${notDone.length}</h4><table class="wka-table">${head}<tbody>${notDone.map(row).join('')}</tbody></table>` : ''}`;
        box.querySelectorAll('.wk-app-wa').forEach(b => b.addEventListener('click', () => {
          const x = all.find(e => String(e._id) === b.dataset.id);
          if (!x) return;
          // the link goes through our server first (it notes the tap, then opens the Play Store)
          const msg = `नमस्कार 🙏 ${nameOf(x)}ने ${evName} महा-Test मध्ये भाग घेतला 👏 (हा ${ord(mtNo(x))} महा-Test)\nपुढचे सगळे महा-Test, rank आणि सराव आता NKs EduOrbit app मध्ये मिळतील.\n\n${tail(x)}`;
          window.open(`https://wa.me/91${String(b.dataset.m).replace(/\D/g, '').slice(-10)}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
          markSent(x);
        }));
        // the ready message on a number also carries the App link → noted as sent
        box.querySelectorAll('a.wk-num').forEach(a => a.addEventListener('click', () => markSent(all.find(e => String(e._id) === a.dataset.id))));
        const sentN = all.filter(e => e.app_link_sent_at).length, openN = all.filter(e => e.app_link_opened_at).length;
        const lg = box.querySelector('#wk-al-legend');
        if (lg) lg.innerHTML = `App link: <span class="wk-al-dot wk-al-new"></span> अजून नाही · <span class="wk-al-dot wk-al-sent"></span> पाठवली <b>${sentN}</b> · <span class="wk-al-dot wk-al-opened"></span> उघडली <b>${openN}</b>`;
      };
      const appN = all.filter(hasApp).length;
      box.innerHTML = `<h4 class="admin-section-title">🏆 ${_esc(evName)} — ${all.filter(x => x.submitted_at).length} जणांनी दिला · ${all.length} नोंदले</h4>
        <p class="import-hint">📲 App वापरणारे: <b>${appN}</b> · 🌐 फक्त website: <b>${all.length - appN}</b> <small>(App ची नोंद 22/11/2026 पासून)</small></p>
        <p class="import-hint" id="wk-al-legend"></p>
        <div class="admin-toolbar"><label class="import-hint"><input type="checkbox" id="wk-noapp" /> फक्त ज्यांच्याकडे App नाही</label>
          <button type="button" class="admin-btn-secondary" id="wk-copy">📋 यादी copy करा (नाव · नंबर · App)</button></div>
        <div id="wk-res-body"></div>`;
      box.querySelector('#wk-noapp').addEventListener('change', draw);
      // the list as text (Excel / WhatsApp): name, code, number, app, marks — the rows now shown
      box.querySelector('#wk-copy').addEventListener('click', async () => {
        const noApp = box.querySelector('#wk-noapp')?.checked;
        const lines = all.filter(x => !noApp || !hasApp(x)).map(x => [x.name || '', x.student_code, x.mobile || '', hasApp(x) ? 'App' : 'Website', `${ord(mtNo(x))} महा-Test`, x.submitted_at ? `${x.score}/${x.total}` : 'दिला नाही'].join('\t'));
        const text = ['नाव\tCode\tनंबर\tApp\tकितवा\tगुण', ...lines].join('\n');
        try { await navigator.clipboard.writeText(text); APP.toast(`✅ ${lines.length} जणांची यादी copy झाली — Excel / WhatsApp मध्ये paste करा`, 'success'); }
        catch { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); APP.toast(`✅ ${lines.length} जणांची यादी copy झाली`, 'success'); }
      });
      draw();
      box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (err) { box.innerHTML = `<p class="import-hint">${_esc(err?.message || '')}</p>`; }
  }

  async function _loadExamDates() {
    const list = $('exam-dates-list');
    if (!list) return;
    try {
      const exams = await API.fetchExamDates();
      if (!exams.length) { list.innerHTML = '<p class="import-hint">अजून तारखा नाहीत.</p>'; return; }
      list.innerHTML = '';
      exams.forEach(e => {
        const days = Math.ceil((new Date(e.date) - Date.now()) / 864e5);
        const item = document.createElement('div');
        item.className = 'batch-admin-item';
        item.innerHTML = `
          <div>
            <div class="batch-admin-name">📅 ${_esc(e.title)}</div>
            <div class="batch-admin-meta">${_esc(new Date(e.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }))} · ${_esc(e.batch || 'सगळे classes')} · ${days >= 0 ? days + ' दिवस बाकी' : 'झाली'}</div>
          </div>
          <div class="batch-admin-actions"><button class="admin-btn-secondary" type="button">🗑️ काढा</button></div>`;
        item.querySelector('button').addEventListener('click', async () => {
          try { await API.deleteExamDate(e._id); _loadExamDates(); } catch (err) { APP.toast(err?.message || 'काढता आलं नाही', 'error'); }
        });
        list.appendChild(item);
      });
    } catch (err) {
      list.innerHTML = `<p class="import-hint">तारखा आणता आल्या नाहीत: ${_esc(err?.message || '')}</p>`;
    }
  }

  async function _addExamDate() {
    const title = $('ex-title')?.value.trim(), date = $('ex-date')?.value, batch = $('ex-batch')?.value.trim();
    if (!title || !date) { APP.toast('नाव आणि तारीख दोन्ही लागतात', 'error'); return; }
    try {
      await API.addExamDate({ title, date, batch });
      $('ex-title').value = ''; $('ex-date').value = ''; $('ex-batch').value = '';
      APP.toast('तारीख जोडली', 'success');
      _loadExamDates();
    } catch (err) { APP.toast(err?.message || 'जोडता आलं नाही', 'error'); }
  }

  // Where this visitor is in the funnel: every step as a chip, done ✓ / not yet.
  function _leadSteps(l) {
    const done = new Set(l.steps || []);
    if (l.paid) done.add('paid');
    const chips = [
      ['browsed', '📚 Class'], ['link_sent', '📲 पाल्याला link पाठवली'], ['engaged', '▶ Free भाग'], ['tested', `📝 Test${l.tests ? ' ×' + l.tests : ''}`],
      ['shared_friend', '👫 मित्रांना share'], ['shared_parent', '👨‍👩‍👧 पालकांना share'], ['lead', '📱 नंबर'],
      ['offer_seen', '🎁 सवलत बघितली'], ['checkout', '💳 Pay page'], ['paid', '✅ Paid'],
    ];
    const offer = l.offer?.active ? `<span class="gxa-chip gxa-live">⏳ सवलत चालू · ${_esc(new Date(l.offer.expires_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }))} पर्यंत</span>` : '';
    return chips.map(([k, label]) => `<span class="gxa-chip${done.has(k) ? ' gxa-done' : ''}">${done.has(k) ? '✓ ' : ''}${label}</span>`).join('') + offer;
  }

  // ── Leads table: search, filters (class, step, source, number, dates), sort, pages, CSV ──
  const GL_KEY = 'gl_filters_v1';
  const GL_STEPS = ['browsed', 'link_sent', 'engaged', 'tested', 'shared_friend', 'shared_parent', 'lead', 'offer_seen', 'checkout', 'paid'];
  const GL_STEP_NAME = { browsed: '📚 Class', link_sent: '📲 पाल्याला link पाठवली', engaged: '▶ Free भाग', tested: '📝 Test', shared_friend: '👫 मित्रांना share', shared_parent: '👨‍👩‍👧 पालकांना share', lead: '📱 नंबर', offer_seen: '🎁 सवलत बघितली', checkout: '💳 Pay page', paid: '✅ Paid' };
  const GL_PER = 25;
  let _leads = [], _glPage = 0, _glOpen = '';
  let _glF = { q: '', batch: '', step: '', source: '', mobile: '', mt: '', which: 'created', from: '', to: '', sort: 'last_seen_at', dir: -1 };
  try { Object.assign(_glF, JSON.parse(localStorage.getItem(GL_KEY) || '{}')); } catch { /* private window */ }
  const _glSave = () => { try { localStorage.setItem(GL_KEY, JSON.stringify(_glF)); } catch { /* ignore */ } };
  const _reach = l => { const s = new Set(l.steps || []); if (l.paid) s.add('paid'); let r = -1; GL_STEPS.forEach((k, i) => { if (s.has(k)) r = i; }); return r; };
  // 💬 a click-to-WhatsApp ad's lead: ref "<our ad>-wa" (or "wa-<Meta ad id>"); a plain message to the bot: source 'whatsapp'
  const _srcOf = l => l.source === 'ad' && l.ref ? (String(l.ref).startsWith('web-') ? 'web' : /(^wa-|-wa$)/.test(String(l.ref)) ? 'WhatsApp ad' : 'ad') : (l.source || 'direct');
  const _dayStr = d => { const t = new Date(d); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; };
  function _glFiltered() {
    const q = _glF.q.trim().toLowerCase();
    return _leads.filter(l => {
      if (q && ![l.name, l.parent_mobile, l.student_code, l.batch, l.ref].some(v => String(v || '').toLowerCase().includes(q))) return false;
      if (_glF.batch && l.batch !== _glF.batch) return false;
      if (_glF.step !== '' && _reach(l) < Number(_glF.step)) return false;
      if (_glF.source && _srcOf(l) !== _glF.source) return false;
      if (_glF.mobile === 'yes' && !l.parent_mobile) return false;
      if (_glF.mobile === 'no' && l.parent_mobile) return false;
      if (_glF.mt === 'not' && !(l.mt?.next && !l.mt.next.registered)) return false;
      if (_glF.mt === 'reg' && !l.mt?.next?.registered) return false;
      if (_glF.mt === 'done' && !l.mt?.last) return false;
      const d = _dayStr(_glF.which === 'seen' ? l.last_seen_at : l.created_at);
      if (_glF.from && d < _glF.from) return false;
      if (_glF.to && d > _glF.to) return false;
      return true;
    }).sort((a, b) => {
      const k = _glF.sort, va = k === 'reach' ? _reach(a) : a[k], vb = k === 'reach' ? _reach(b) : b[k];
      if (k === 'last_seen_at' || k === 'created_at') return (new Date(va) - new Date(vb)) * _glF.dir;
      if (typeof va === 'number' || typeof vb === 'number') return ((va || 0) - (vb || 0)) * _glF.dir;
      return String(va || '').localeCompare(String(vb || ''), 'mr') * _glF.dir;
    });
  }
  function _renderLeadFilters() {
    const box = $('gl-filters'); if (!box) return;
    const uniq = arr => [...new Set(arr.filter(Boolean))].sort();
    const batches = uniq(_leads.map(l => l.batch)), sources = uniq(_leads.map(_srcOf));
    const opt = (v, t, cur) => `<option value="${_esc(v)}"${String(cur) === String(v) ? ' selected' : ''}>${_esc(t)}</option>`;
    const today = _dayStr(new Date()), yest = _dayStr(Date.now() - 864e5), week = _dayStr(Date.now() - 6 * 864e5);
    const quick = [
      ['today', '📅 आज', _glF.from === today && _glF.to === today],
      ['yest', '📅 काल', _glF.from === yest && _glF.to === yest],
      ['week', '📅 7 दिवस', _glF.from === week && !_glF.to],
      ['call', '📱 नंबर आहे · Pay नाही', _glF.mobile === 'yes' && $('gl-status')?.value === 'unpaid'],
      ['pay', '💳 Pay page पर्यंत आले', String(_glF.step) === String(GL_STEPS.indexOf('checkout'))],
    ];
    box.innerHTML = `
      <div class="gl-row">
        <input id="gl-q" class="admin-input gl-q" type="search" placeholder="🔍 नाव / नंबर / code शोधा" value="${_esc(_glF.q)}" aria-label="शोधा">
        <select id="gl-batch" class="admin-input" aria-label="Class">${opt('', 'Class: सर्व', _glF.batch)}${batches.map(b => opt(b, b, _glF.batch)).join('')}</select>
        <select id="gl-step" class="admin-input" aria-label="कुठे पोचले">${opt('', 'कुठे पोचले: सर्व', _glF.step)}${GL_STEPS.map((k, i) => opt(i, 'किमान ' + GL_STEP_NAME[k], _glF.step)).join('')}</select>
        <select id="gl-source" class="admin-input" aria-label="कुठून">${opt('', 'कुठून: सर्व', _glF.source)}${sources.map(s => opt(s, s === 'web' ? 'web (exam pages)' : s, _glF.source)).join('')}</select>
        <select id="gl-mobile" class="admin-input" aria-label="नंबर">${opt('', 'नंबर: सर्व', _glF.mobile)}${opt('yes', '📱 नंबर आहे', _glF.mobile)}${opt('no', 'नंबर नाही', _glF.mobile)}</select>
        <select id="gl-mt" class="admin-input" aria-label="महा-Test">${opt('', '🏆 महा-Test: सर्व', _glF.mt)}${opt('not', 'पुढच्यासाठी नोंदणी नाही (आमंत्रण)', _glF.mt)}${opt('reg', 'नोंदणी झाली (आठवण)', _glF.mt)}${opt('done', 'मागचा दिला (result)', _glF.mt)}</select>
      </div>
      <div class="gl-row">
        <select id="gl-which" class="admin-input" aria-label="कोणती तारीख">${opt('created', 'तारीख: पहिल्यांदा आले', _glF.which)}${opt('seen', 'तारीख: शेवटचं आले', _glF.which)}</select>
        <label class="gl-date">पासून <input id="gl-from" class="admin-input" type="date" value="${_esc(_glF.from)}" max="${today}"></label>
        <label class="gl-date">पर्यंत <input id="gl-to" class="admin-input" type="date" value="${_esc(_glF.to)}" max="${today}"></label>
        <button type="button" class="admin-btn-secondary" id="gl-clear">✕ Filters काढा</button>
        <button type="button" class="admin-btn-secondary" id="gl-csv">⬇ CSV</button>
      </div>
      <div class="gl-quick">${quick.map(([k, t, on]) => `<button type="button" class="gl-chip" data-quick="${k}" aria-pressed="${!!on}">${t}</button>`).join('')}</div>`;
    const set = (k, v, refetch) => { _glF[k] = v; _glPage = 0; _glSave(); if (refetch) _loadGuestFunnel(); else { _renderLeadFilters(); _renderLeads(); } };
    $('gl-q').addEventListener('input', e => { _glF.q = e.target.value; _glPage = 0; _glSave(); _renderLeads(); });
    for (const k of ['batch', 'step', 'source', 'mobile', 'which', 'mt']) $('gl-' + k).addEventListener('change', e => set(k, e.target.value));
    $('gl-from').addEventListener('change', e => set('from', e.target.value, true));
    $('gl-to').addEventListener('change', e => set('to', e.target.value));
    $('gl-clear').addEventListener('click', () => { Object.assign(_glF, { q: '', batch: '', step: '', source: '', mobile: '', mt: '', from: '', to: '' }); _glPage = 0; _glSave(); _renderLeadFilters(); _renderLeads(); });
    $('gl-csv').addEventListener('click', _leadsCsv);
    box.querySelectorAll('[data-quick]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.quick, on = b.getAttribute('aria-pressed') === 'true';
      if (k === 'today') Object.assign(_glF, on ? { from: '', to: '' } : { from: today, to: today, which: 'created' });
      if (k === 'yest') Object.assign(_glF, on ? { from: '', to: '' } : { from: yest, to: yest, which: 'created' });
      if (k === 'week') Object.assign(_glF, on ? { from: '', to: '' } : { from: week, to: '', which: 'created' });
      if (k === 'call') { _glF.mobile = on ? '' : 'yes'; if (!on && $('gl-status')) $('gl-status').value = 'unpaid'; }
      if (k === 'pay') _glF.step = on ? '' : String(GL_STEPS.indexOf('checkout'));
      _glPage = 0; _glSave();
      if (k === 'call' && !on) return _loadGuestFunnel();
      _renderLeadFilters(); _renderLeads();
    }));
  }
  function _renderLeads() {
    const el = $('guest-leads'); if (!el) return;
    const rows = _glFiltered(), pages = Math.max(1, Math.ceil(rows.length / GL_PER));
    if (_glPage >= pages) _glPage = pages - 1;
    const view = rows.slice(_glPage * GL_PER, (_glPage + 1) * GL_PER);
    const when = d => new Date(d).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
    const th = (k, t) => `<th><button type="button" class="gl-sort" data-sort="${k}">${t}${_glF.sort === k ? (_glF.dir > 0 ? ' ▲' : ' ▼') : ''}</button></th>`;
    const dots = l => { const r = _reach(l); return `<span class="gl-dots" aria-label="${r + 1} / ${GL_STEPS.length}">${GL_STEPS.map((_, i) => `<i class="${i <= r ? 'on' : ''}"></i>`).join('')}</span><small>${r >= 0 ? GL_STEP_NAME[GL_STEPS[r]] : 'उघडली'}</small>`; };
    el.innerHTML = !_leads.length ? '<p class="import-hint">अजून कोणी नाही.</p>' : `
      <p class="import-hint gl-count">${_leads.length} पैकी <b>${rows.length}</b> दिसत आहेत</p>
      ${rows.length ? `<div class="gl-tablebox"><table class="gl-table">
        <thead><tr>${th('name', 'नाव')}${th('batch', 'Class')}${th('tests', 'Tests')}${th('reach', 'कुठे पोचले')}${th('best_pct', 'Best')}<th>नंबर</th><th>कुठून</th>${th('created_at', 'आले')}${th('last_seen_at', 'शेवटचं')}<th></th></tr></thead>
        <tbody>${view.map(l => `<tr data-gid="${_esc(l.gid)}" class="${l.gid === _glOpen ? 'open' : ''}${l.paid ? ' paid' : ''}">
          <td data-l="नाव"><b>${_esc(l.name || 'नाव नाही')}</b>${l.paid ? ` <span class="gxa-badge gxa-paid">✅ ${_esc(l.student_code)}</span>` : l.student_code ? ` <span class="gxa-badge">${_esc(l.student_code)}</span>` : ''}</td>
          <td data-l="Class">${_esc(l.batch || '—')}</td>
          <td data-l="Tests">${l.tests || 0}</td>
          <td data-l="कुठे">${dots(l)}</td>
          <td data-l="Best">${l.best_pct || 0}%</td>
          <td data-l="नंबर">${l.parent_mobile ? '📱 ' + _esc(l.parent_mobile) : '—'}</td>
          <td data-l="कुठून">${_esc(_srcOf(l))}${l.ref ? `<small>${_esc(l.ref)}</small>` : ''}</td>
          <td data-l="आले">${_esc(when(l.created_at))}</td>
          <td data-l="शेवटचं">${_esc(when(l.last_seen_at))}</td>
          <td>${l.parent_mobile && l.paid && l.student_code ? '<button class="admin-btn-primary btn-gl-login" type="button">🔑 Login details</button> ' : ''}${l.parent_mobile && !l.paid ? `<button class="admin-btn-primary btn-gl-wa" type="button">${!l.tests && (l.steps || []).includes('link_sent') ? '🔔 आठवण WhatsApp' : '📱 WhatsApp'}</button> ${l.mt?.next || l.mt?.last ? `<button class="admin-btn-secondary btn-gl-mt" type="button">🏆 महा-Test</button> ` : ''}<a class="admin-btn-secondary btn-gl-call" href="tel:+91${_esc(String(l.parent_mobile).replace(/\D/g, '').slice(-10))}">📞 Call</a>` : ''}</td>
        </tr>${l.gid === _glOpen ? `<tr class="gl-more"><td colspan="10"><div class="gxa-steps">${_leadSteps(l)}</div>${l.last_test ? `<p class="import-hint">शेवटची test: ${_esc(l.last_test)}</p>` : ''}</td></tr>` : ''}`).join('')}</tbody></table></div>
      ${pages > 1 ? `<div class="gl-pages"><button type="button" class="admin-btn-secondary" data-page="-1"${_glPage ? '' : ' disabled'}>◀ मागे</button> पान ${_glPage + 1} / ${pages} <button type="button" class="admin-btn-secondary" data-page="1"${_glPage < pages - 1 ? '' : ' disabled'}>पुढे ▶</button></div>` : ''}`
      : '<p class="import-hint">या filters मध्ये कोणी नाही.</p>'}`;
    el.querySelectorAll('[data-sort]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.sort; _glF.dir = _glF.sort === k ? -_glF.dir : (k === 'name' || k === 'batch' ? 1 : -1); _glF.sort = k; _glSave(); _renderLeads();
    }));
    el.querySelectorAll('[data-page]').forEach(b => b.addEventListener('click', () => { _glPage += Number(b.dataset.page); _renderLeads(); el.scrollIntoView({ block: 'start' }); }));
    el.querySelectorAll('tbody tr[data-gid]').forEach(tr => tr.addEventListener('click', e => {
      const l = _leads.find(x => x.gid === tr.dataset.gid); if (!l) return;
      if (e.target.closest('.btn-gl-call')) return;
      if (e.target.closest('.btn-gl-login')) { window.open(`https://wa.me/91${l.parent_mobile}?text=${encodeURIComponent(_leadLogin(l))}`, '_blank'); return; }
      if (e.target.closest('.btn-gl-mt')) { const t = _leadMahaTest(l); if (t) window.open(`https://wa.me/91${l.parent_mobile}?text=${encodeURIComponent(t)}`, '_blank'); return; }
      if (e.target.closest('.btn-gl-wa')) { window.open(`https://wa.me/91${l.parent_mobile}?text=${encodeURIComponent(_leadFollowUp(l))}`, '_blank'); return; }
      _glOpen = _glOpen === l.gid ? '' : l.gid; _renderLeads();
    }));
  }
  function _leadsCsv() {
    const rows = _glFiltered();
    const cell = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const head = ['नाव', 'Class', 'Tests', 'Best %', 'कुठे पोचले', 'पालकांचा नंबर', 'कुठून', 'Ad / ref', 'Student code', 'Paid', 'पहिल्यांदा आले', 'शेवटचं आले'];
    const body = rows.map(l => [l.name, l.batch, l.tests, l.best_pct, _reach(l) >= 0 ? GL_STEP_NAME[GL_STEPS[_reach(l)]] : '', l.parent_mobile, _srcOf(l), l.ref, l.student_code, l.paid ? 'हो' : '', new Date(l.created_at).toLocaleString('en-IN'), new Date(l.last_seen_at).toLocaleString('en-IN')]);
    const csv = '\ufeff' + [head, ...body].map(r => r.map(cell).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' }), name = `leads-${_dayStr(new Date())}.csv`;
    if (window.FILE_EXPORT?.saveAndShare) return window.FILE_EXPORT.saveAndShare(blob, name).catch(() => {});
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  async function _loadGuestFunnel() {
    const funnelEl = $('guest-funnel'), listEl = $('guest-leads');
    if (!funnelEl || !listEl) return;
    let days = Number($('gl-days')?.value || 30);
    const status = $('gl-status')?.value || 'unpaid';
    // a "from" date older than the chosen days → fetch far enough back (max 1 year)
    if (_glF.from) days = Math.min(365, Math.max(days, Math.ceil((Date.now() - new Date(_glF.from + 'T00:00:00').getTime()) / 864e5) + 1));
    funnelEl.innerHTML = '<p class="import-hint">⏳ उघडत आहे…</p>';
    try {
      const [f, leads] = await Promise.all([API.fetchGuestFunnel(days), API.fetchGuestLeads({ status, days })]);
      const max = Math.max(1, f.total?.opened || 0);
      funnelEl.innerHTML = (f.steps || []).map(s => {
        const n = f.total?.[s] || 0;
        return `<div class="gxa-step"><span>${_FUNNEL_LABELS[s] || s}</span><b>${n}</b><i style="width:${Math.round((n / max) * 100)}%"></i></div>`;
      }).join('') + (Object.keys(f.by_source || {}).length
        ? `<p class="import-hint" style="margin-top:8px">कुठून आले: ${Object.entries(f.by_source).map(([k, v]) => `${_esc(k)} ${v.opened} → ✅ ${v.paid}`).join(' · ')}</p>` : '')
        + (Object.keys(f.by_link || {}).length
        ? `<p class="import-hint">Class च्या link मधून: ${Object.entries(f.by_link).map(([k, v]) => `${_esc(k)} — उघडली ${v.opened}, test ${v.tested}, ✅ ${v.paid}`).join(' · ')}</p>` : '');
      _leads = leads; _glPage = 0;
      _renderLeadFilters(); _renderLeads();
    } catch (err) {
      funnelEl.innerHTML = `<p class="import-hint">आकडे आणता आले नाहीत: ${_esc(err?.message || '')}</p>`;
      listEl.innerHTML = '';
    }
  }

  function _renderQuickLinks() {
    const list = $('quick-links-list');
    if (!list) return;

    const SITE = 'https://nkseduorbit.in';
    const links = [
      { icon: '🖥️', label: 'Web Admin',                   url: `${SITE}/admin` },
      { icon: '🎓', label: 'Web Student',                  url: `${SITE}/student` },
      { icon: '🎬', label: 'Teacher Demo (Student + Teacher app)', url: `${SITE}/demo` },
      { icon: '📲', label: 'App Download',                 url: `${SITE}/get-app` },
      { icon: '🏠', label: 'Website / Home',                url: `${SITE}/` },
      { icon: '📞', label: 'Contact Us',                    url: `${SITE}/contact-us.html` },
      { icon: '🔒', label: 'Privacy Policy',                url: `${SITE}/privacy-policy.html` },
      { icon: '💳', label: 'Refund & Cancellation Policy',  url: `${SITE}/refund-policy.html` },
      { icon: '📜', label: 'Terms & Conditions',            url: `${SITE}/terms-and-conditions.html` },
    ];

    list.innerHTML = '';
    links.forEach(l => {
      const item = document.createElement('div');
      item.className = 'batch-admin-item';
      item.innerHTML = `
        <div>
          <div class="batch-admin-name">${l.icon} ${_esc(l.label)}</div>
          <div class="batch-admin-meta" style="word-break:break-all">${_esc(l.url)}</div>
        </div>
        <div class="batch-admin-actions">
          <button class="admin-btn-secondary btn-copy-link" type="button">📋 Copy</button>
          <button class="admin-btn-primary btn-wa-link" type="button">📱 WhatsApp</button>
        </div>
      `;
      item.querySelector('.btn-copy-link').addEventListener('click', () => {
        navigator.clipboard?.writeText(l.url).catch(() => {});
        APP.toast('Copied!', 'success');
      });
      item.querySelector('.btn-wa-link').addEventListener('click', () => {
        const msg = `${l.label}:\n${l.url}`;
        window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
      });
      list.appendChild(item);
    });
  }

  async function _generateServerUrlQR() {
    const serverUrl = API.getApiUrl() || API.DEFAULT_API_URL;
    const out = document.getElementById('url-qr-output');
    const textEl = document.getElementById('url-qr-text');
    if (!out) return;

    out.innerHTML = '';
    out.classList.add('visible');

    await _ensureQRCode().catch(() => {});

    // Deep-link: student app reads ?server= on startup and auto-saves the URL
    // If on same Vercel origin, build full student-app URL; else just the raw API URL
    const origin = window.location?.origin || '';
    const studentBase = origin && !origin.startsWith('file:')
      ? `${origin}/student-app/`
      : serverUrl;
    const qrText = studentBase !== serverUrl
      ? `${studentBase}?server=${encodeURIComponent(serverUrl)}`
      : serverUrl;

    if (typeof QRCode !== 'undefined') {
      new QRCode(out, {
        text: qrText,
        width: 200, height: 200,
        colorDark: '#000000', colorLight: '#ffffff',
      });
      if (textEl) { textEl.style.display = 'block'; textEl.textContent = serverUrl; }
      APP.toast('QR तयार आहे — Students ना scan करायला सांगा', 'success');
    } else {
      out.innerHTML = `<p style="font-size:0.85rem;padding:8px">QR library load झाली नाही.<br>URL share करा:<br><strong>${serverUrl}</strong></p>`;
    }
  }

  async function _generateQR() {
    const payload = await DB.exportJSON();
    const jsonStr = JSON.stringify(payload);
    const out     = $('qr-output');
    out.innerHTML = ''; out.classList.add('visible');

    await _ensureQRCode().catch(() => {});

    if (typeof QRCode !== 'undefined') {
      new QRCode(out, {
        text: jsonStr.slice(0, 2000),
        width: 200, height: 200,
        colorDark: '#000000', colorLight: '#ffffff',
      });
      APP.toast('QR generated — scan with mobile', 'success');
    } else {
      const blob = new Blob([jsonStr], { type: 'application/json' });
      out.innerHTML = `<p style="font-size:0.8rem">QR library not loaded.<br>
        <a href="${URL.createObjectURL(blob)}" download="backup.json" style="color:var(--accent)">
        Download JSON instead</a></p>`;
    }
  }

  // ════════════════════════
  // SETTINGS
  // ════════════════════════

  function _selectedStudentBatches() {
    return [...document.querySelectorAll('#student-batch-list input[type="checkbox"]:checked')]
      .map(inp => String(inp.value || '').trim())
      .filter(Boolean);
  }

  async function _renderStudentBatchOptions(selected = null) {
    const list = $('student-batch-list');
    if (!list) return;

    const batches = await DB.getAllBatches();
    const selectedSet = new Set(Array.isArray(selected) ? selected : _selectedStudentBatches());
    list.innerHTML = '';

    if (!batches.length) {
      list.innerHTML = '<p class="empty-hint">Add classes first to assign student access.</p>';
      return;
    }

    const fragment = document.createDocumentFragment();
    batches.forEach(batch => {
      const label = document.createElement('label');
      label.className = 'student-batch-item';
      label.innerHTML = `
        <input type="checkbox" value="${_escHtml(batch.name)}" ${selectedSet.has(batch.name) ? 'checked' : ''} />
        <span>${_escHtml(batch.name)}</span>
      `;
      fragment.appendChild(label);
    });
    list.appendChild(fragment);
  }

  function _resetStudentForm() {
    _setValue('student-edit-id', '');
    _setValue('student-code', '');
    _setValue('student-name', '');
    _setValue('student-mobile', '');
    _setValue('student-pin', '');
    _setValue('student-expiry', '');
    _setValue('student-status', 'active');
    _renderStudentBatchOptions([]);
    _studentPlanMode(null);
  }

  // ── 💳 the plan of one student (owner 2026-11-26): Yearly / Monthly / own date — the money taken offline (the
  // courses' price minus the सूट %, or the amount typed), the teacher (optional, active only) — or 🎁 Free: 2 days, no
  // money. A new student: the plan is part of Save. A student already here: only after 🔁 Renew (no money twice).
  // Server: studentImportController.planOne / saveOne (the same rules as 📥 Import).
  let _planKey = '', _planTimer = null, _planCur = '';
  const _newPlanKey = () => { _planKey = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); };
  const _istDayPlus = n => new Date(Date.now() + n * 864e5 + 5.5 * 3600e3).toISOString().slice(0, 10);
  const _dmy = d => String(d || '').slice(0, 10).split('-').reverse().join('-');
  function _planExpiry(plan) {
    if (plan === 'free') return _istDayPlus(2);
    // 🔁 a renewal while the plan still runs: from its end (monthly +30 days, yearly the 30 April after it)
    if ($('student-edit-id')?.value && _planCur > _istDayPlus(0)) {
      if (plan === 'monthly') { const d = new Date(_planCur + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 30); return d.toISOString().slice(0, 10); }
      if (plan === 'yearly') { const y = Number(_planCur.slice(0, 4)); return _planCur < y + '-04-30' ? y + '-04-30' : (y + 1) + '-04-30'; }
    }
    return window.STUDENT_IMPORT?.planExpiry?.(plan) || '';
  }
  // student = null: a new student (plan shown); a student: edit (plan hidden until 🔁 Renew)
  function _studentPlanMode(student) {
    const fields = $('student-plan-fields'), now = $('student-plan-now'), renew = $('btn-student-renew');
    if (!fields) return;
    _newPlanKey();
    _setValue('student-plan', 'yearly'); _setValue('student-discount', ''); _setValue('student-amount', ''); _setValue('student-teacher', ''); _setValue('student-teacher-q', '');
    if ($('student-amount')) delete $('student-amount').dataset.touched;
    window.STUDENT_IMPORT?.teacherPicker?.('student-teacher', 'student-teacher-q');
    _planCur = String(student?.expiry_date || '').slice(0, 10);
    if (student) {
      fields.hidden = true; renew.hidden = false; now.hidden = false;
      now.textContent = `सध्या: ${student.expiry_date ? 'Expiry ' + _dmy(student.expiry_date) : 'Expiry नाही'}${student.referred_by_teacher ? ' · शिक्षक ' + student.referred_by_teacher : ''} — नाव / PIN / status बदलल्याने पैशांची नोंद होत नाही.`;
      $('student-plan-info').textContent = '';
    } else {
      fields.hidden = false; renew.hidden = true; now.hidden = true;
      _setValue('student-expiry', _planExpiry('yearly'));
      _studentPlanPreview();
    }
  }
  const _planOn = () => !$('student-plan-fields')?.hidden;
  function _studentPlanBody() {
    const amt = $('student-amount');
    return {
      plan: $('student-plan')?.value || 'yearly', expiry: String($('student-expiry')?.value || ''),
      discount_percent: String($('student-discount')?.value || '').trim(),
      amount: amt?.dataset.touched ? String(amt.value || '').trim() : '',
      teacher_code: String($('student-teacher')?.value || ''), courses: _selectedStudentBatches(),
    };
  }
  function _studentPlanPreview() {
    clearTimeout(_planTimer);
    _planTimer = setTimeout(async () => {
      const info = $('student-plan-info');
      if (!info || !_planOn()) return;
      const b = _studentPlanBody();
      document.querySelectorAll('.student-paid-only').forEach(el => { el.hidden = b.plan === 'free'; });
      if (b.plan === 'free') { info.textContent = `🎁 Free: ${_dmy(b.expiry)} पर्यंत (2 दिवस) सगळं उघडं — मग access बंद होईल (app मधून pay करू शकतात). पैशांची नोंद नाही.`; return; }
      if (!b.courses.length) { info.textContent = 'वर course निवडा — मग किंमत दिसेल.'; return; }
      try {
        const p = await API.studentPlanPreview(b);
        if (!p) return;
        const amt = $('student-amount');
        if (amt && !amt.dataset.touched) amt.value = p.amount;
        const plan = { yearly: 'Yearly', monthly: 'Monthly', custom: 'स्वतः तारीख' }[p.plan] || p.plan;
        info.innerHTML = `💳 ${plan} · ${_dmy(p.expiry)} पर्यंत · किंमत ₹${p.list_total}${p.discount_percent ? ` − सूट ${p.discount_percent}%` : ''} → <b>₹${p.amount}</b> घेतले${b.amount !== '' ? ' (हाताने लिहिलेली रक्कम)' : ''}${p.teacher_name ? ` · 👩‍🏫 ${_escHtml(p.teacher_name)}` : ''}`;
      } catch (err) { info.textContent = '⚠️ ' + (err.message || 'किंमत काढता आली नाही'); }
    }, 300);
  }

  // Same rule as the backend (utils/mobile.js): 10 digits, starts 6-9, not all-same.
  function _validMobile(m) {
    return /^\d{10}$/.test(m) && !/^(\d)\1{9}$/.test(m) && Number(m[0]) >= 6;
  }

  function _studentFormPayload({ requirePin = true } = {}) {
    const student_code = String($('student-code')?.value || '').trim().toUpperCase();
    const name = String($('student-name')?.value || '').trim();
    const mobile = String($('student-mobile')?.value || '').trim();
    const pin = String($('student-pin')?.value || '').trim();
    const expiry_date = String($('student-expiry')?.value || '').trim();
    const status = String($('student-status')?.value || 'active').trim();
    const assigned_batches = _selectedStudentBatches();

    if (!student_code) throw new Error('Student code is required');
    if (!name) throw new Error('Student name is required');
    if (!_validMobile(mobile)) throw new Error('A valid 10-digit mobile number is required (starting with 6-9)');
    if (requirePin && !/^\d{4}$/.test(pin)) throw new Error('PIN must be 4 digits');
    if (!assigned_batches.length) throw new Error('Assign at least one class');

    return {
      student_code,
      name,
      mobile,
      status,
      assigned_batches,
      expiry_date: expiry_date || '',
      ...(pin ? { pin } : {}),
    };
  }

  function _closeStudentDrawer() {
    const overlay = $('student-action-overlay');
    const drawer  = $('student-action-drawer');
    if (!drawer) return;
    drawer.classList.remove('open');
    setTimeout(() => overlay?.classList.add('hidden'), 260);
  }

  // ── ↩️ Refund (owner 2026-12-04): the online payments of one student → full / part refund, the reason, the Admin
  // PIN again. Server: /payment/admin/refund (Razorpay normal refund — no charge; its fee on the payment stays).
  // Full refund → this payment's time comes off the account (free when nothing else is paid), its सूट entry cancelled.
  async function _openRefund(student) {
    document.getElementById('rf-sheet')?.remove();
    const el = document.createElement('div');
    el.id = 'rf-sheet'; el.className = 'modal-overlay'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;z-index:100000;padding:16px';
    el.innerHTML = `<div style="background:var(--bg,#fff);color:var(--text,#111);border-radius:16px;max-width:520px;width:100%;max-height:90vh;overflow:auto;padding:18px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:1.1rem">↩️ Refund — ${_escHtml(student.name)} <small style="opacity:.7">${_escHtml(student.student_code || '')}</small></b><button type="button" class="admin-btn-secondary" data-x>✕</button></div>
      <div data-body style="margin-top:12px">⏳ payments आणत आहे…</div></div>`;
    document.body.appendChild(el);
    const close = () => el.remove();
    el.addEventListener('click', e => { if (e.target === el || e.target.closest('[data-x]')) close(); });
    const body = el.querySelector('[data-body]');
    let d;
    try { d = await API.adminStudentPayments(student.student_code); } catch (err) { body.textContent = err.message || 'आणता आले नाही'; return; }
    const pays = d.data || [];
    if (!pays.length) { body.innerHTML = '<p>या student चे एकही online (Razorpay) payment नाही. हाताने घेतलेल्या पैशांचा refund इथून होत नाही.</p>'; return; }
    const dmy = x => new Date(x).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    const plan = p => (p.period === 'yearly' ? 'वर्ष' : 'महिना');
    body.innerHTML = `<p style="margin:0 0 8px">कोणते payment?</p>
      ${pays.map((p, i) => `<label style="display:flex;gap:8px;align-items:flex-start;border:1px solid var(--border,#ddd);border-radius:12px;padding:10px;margin:6px 0;${p.left <= 0 ? 'opacity:.55' : ''}">
        <input type="radio" name="rf-p" value="${i}" ${p.left > 0 && !pays.slice(0, i).some(x => x.left > 0) ? 'checked' : ''} ${p.left <= 0 ? 'disabled' : ''}>
        <span><b>₹${p.amount}</b> · ${plan(p)} · ${_escHtml(p.batch)}<br><small>${dmy(p.paid_at)} (${p.days} दिवसांपूर्वी) · ${_escHtml(p.payment_id)}</small>
        ${(p.refunds || []).map(r => `<br><small>↩️ ₹${r.amount} · ${dmy(r.at)} · ${_escHtml(r.reason)} · ${r.status === 'processed' ? '✅ पूर्ण' : r.status === 'failed' ? '❌ झाला नाही' : '⏳ प्रक्रियेत'}</small>`).join('')}</span></label>`).join('')}
      <div data-form></div>`;
    const form = body.querySelector('[data-form]');
    const draw = () => {
      const i = +(body.querySelector('input[name=rf-p]:checked')?.value ?? -1), p = pays[i];
      if (!p) { form.innerHTML = '<p>सगळ्या payments चा पूर्ण refund झाला आहे.</p>'; return; }
      // our rule (refund-policy.html): within 7 days and no test given → a full refund is fine; otherwise ask
      const fair = p.days <= 7 && !(d.tests_since > 0) && p.refunded === 0;
      form.innerHTML = `<div style="margin-top:10px;padding:10px;border-radius:12px;background:${fair ? '#e8f7ee' : '#fff4e5'};color:#222">${fair ? '✅ 7 दिवसांच्या आत आणि एकही test दिली नाही — पूर्ण refund ठीक.' : `⚠️ आपल्या नियमाप्रमाणे refund नाही (${p.days} दिवस झाले${d.tests_since ? `, ${d.tests_since} tests दिल्या` : ''}). तरीही करायचा असेल तर पुढे जा.`}</div>
        <p style="margin:10px 0 4px">किती परत? (जास्तीत जास्त ₹${p.left})</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><input id="rf-amt" type="number" min="1" max="${p.left}" value="${p.left}" style="width:120px;padding:8px;border-radius:10px;border:1px solid var(--border,#ccc)"><small style="align-self:center">पूर्ण = ₹${p.left} → खाते free होते · कमी → खाते चालू</small></div>
        <p style="margin:10px 0 4px">कारण</p>
        <select id="rf-why" style="padding:8px;border-radius:10px;border:1px solid var(--border,#ccc)">${Object.entries(d.reasons || {}).map(([k, v]) => `<option value="${k}">${_escHtml(v)}</option>`).join('')}</select>
        <input id="rf-note" placeholder="नोंद (हवी तर)" maxlength="300" style="display:block;width:100%;margin-top:8px;padding:8px;border-radius:10px;border:1px solid var(--border,#ccc)">
        <p style="margin:10px 0 4px">Admin PIN (परत)</p>
        <input id="rf-pin" type="password" inputmode="numeric" autocomplete="off" style="width:140px;padding:8px;border-radius:10px;border:1px solid var(--border,#ccc)">
        <p style="font-size:.85rem;opacity:.8;margin:10px 0">Razorpay refund ला चार्ज लावत नाही; payment वेळी कापलेली फी (सुमारे 2% + GST) परत मिळत नाही. पैसे पालकांना 5–7 कामाच्या दिवसांत. <b>Refund परत घेता येत नाही.</b></p>
        <p data-msg role="alert" style="color:#c0392b;margin:6px 0"></p>
        <button type="button" class="admin-btn-danger" data-go>↩️ Refund करा</button>`;
      form.querySelector('[data-go]').onclick = async btn => {
        const amount = Number(form.querySelector('#rf-amt').value), pin = form.querySelector('#rf-pin').value.trim(), msg = form.querySelector('[data-msg]');
        if (!(amount >= 1 && amount <= p.left)) { msg.textContent = `रक्कम ₹1 ते ₹${p.left} मध्ये लिहा`; return; }
        if (!pin) { msg.textContent = 'Admin PIN टाका'; return; }
        if (!await APP.confirmAsync(`${student.name} (${student.student_code}) ला ₹${amount} refund करायचा?\n${amount >= p.left ? 'पूर्ण refund: या payment चा काळ खात्यातून कमी होईल.' : 'थोडा refund: खाते चालू राहील.'}\n\nहे परत घेता येत नाही.`)) return;
        const b = btn.currentTarget || form.querySelector('[data-go]'); b.disabled = true; b.textContent = '⏳ …';
        try {
          const r = await API.adminRefund({ subscription_id: p.id, amount, reason: form.querySelector('#rf-why').value, note: form.querySelector('#rf-note').value, pin });
          APP.toast(`↩️ ₹${r.amount} refund ${r.status === 'processed' ? 'झाला' : 'सुरू झाला'}${r.full ? (r.free ? ' · खाते free केले' : ' · काळ कमी केला') : ''}`, 'success');
          close(); await _loadStudentsAdmin();
        } catch (err) { msg.textContent = err.message || 'Refund झाला नाही'; b.disabled = false; b.textContent = '↩️ Refund करा'; }
      };
    };
    body.addEventListener('change', e => { if (e.target.name === 'rf-p') draw(); });
    draw();
  }

  function _openStudentDrawer(student) {
    const overlay = $('student-action-overlay');
    const drawer  = $('student-action-drawer');
    const nameEl  = $('drawer-student-name');
    const codeEl  = $('drawer-student-code');
    const actions = $('drawer-actions');
    if (!drawer || !overlay || !actions) return;

    if (nameEl) nameEl.textContent = student.name;
    if (codeEl) codeEl.textContent = student.student_code || '';

    const isShared = !!student.shared_device;

    function _mkBtn(icon, label, dangerClass) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'drawer-action-btn' + (dangerClass ? ' danger' : '');
      b.innerHTML = `<span style="font-size:1.1em">${icon}</span><span>${label}</span>`;
      return b;
    }

    actions.innerHTML = '';

    // Edit
    const editBtn = _mkBtn('✏️', 'Edit');
    editBtn.addEventListener('click', () => { _closeStudentDrawer(); _fillStudentForm(student); });
    actions.appendChild(editBtn);

    // ↩️ Refund — the student's online (Razorpay) payments (owner 2026-12-04)
    const refundBtn = _mkBtn('↩️', 'Refund');
    refundBtn.addEventListener('click', () => { _closeStudentDrawer(); _openRefund(student); });
    actions.appendChild(refundBtn);

    // Block / Activate
    const isBlocked = student.status === 'blocked';
    const toggleBtn = _mkBtn(isBlocked ? '✅' : '🚫', isBlocked ? 'Activate' : 'Block');
    toggleBtn.addEventListener('click', async () => {
      _closeStudentDrawer();
      const nextStatus = isBlocked ? 'active' : 'blocked';
      try {
        await API.updateStudent(student.id, { status: nextStatus });
        APP.toast(`Student ${nextStatus === 'blocked' ? 'blocked' : 'activated'}`, 'success');
        await _loadStudentsAdmin();
      } catch (err) { APP.toast(err.message || 'Could not update student', 'error'); }
    });
    actions.appendChild(toggleBtn);

    // Shared Device toggle
    const sharedBtn = _mkBtn(
      isShared ? '🔒' : '👨‍👩‍👧',
      isShared ? 'Single Device वर lock करा' : 'Shared Device चालू करा'
    );
    sharedBtn.addEventListener('click', async () => {
      _closeStudentDrawer();
      const nextShared = !isShared;
      if (!await APP.confirmAsync(nextShared
        ? `"${student.name}" ला Shared Device चालू करायचं?`
        : `"${student.name}" ला Single Device वर lock करायचं?`)) return;
      try {
        await API.updateStudent(student.id, { shared_device: nextShared });
        APP.toast(nextShared ? 'Shared device enabled ✅' : 'Single device mode set 🔒', 'success');
        await _loadStudentsAdmin();
      } catch (err) { APP.toast(err.message || 'Update failed', 'error'); }
    });
    actions.appendChild(sharedBtn);

    // Reset Device (only if bound and not shared)
    if (student.device_bound && !isShared) {
      const resetBtn = _mkBtn('🔓', 'Reset Device Binding');
      resetBtn.addEventListener('click', async () => {
        _closeStudentDrawer();
        if (!await APP.confirmAsync(`"${student.name}" चं device binding reset करायचं?`)) return;
        try {
          await API.resetStudentDevice(student.id);
          APP.toast('Device binding reset झालं', 'success');
          await _loadStudentsAdmin();
        } catch (err) { APP.toast(err.message || 'Device reset failed', 'error'); }
      });
      actions.appendChild(resetBtn);
    }

    // Delete
    const deleteBtn = _mkBtn('🗑️', 'Delete Student', true);
    deleteBtn.addEventListener('click', async () => {
      _closeStudentDrawer();
      if (!await APP.confirmAsync(`"${student.name}" (${student.student_code}) ला delete करायचं?\n\n🗑️ Deleted मध्ये जाईल — चुकून झालं तर तिथून ♻️ Restore करता येईल (तोच code, तोच PIN).`)) return;
      try {
        const r = await API.deleteStudent(student.id);
        if (r?.blocked) APP.toast(r.message || `${student.name} Block केलं`, 'info');
        else APP.toast(`${student.name} deleted ✅`, 'success');
        await _loadStudentsAdmin();
      } catch (err) { APP.toast(err.message || 'Delete failed', 'error'); }
    });
    actions.appendChild(deleteBtn);

    overlay.classList.remove('hidden');
    requestAnimationFrame(() => drawer.classList.add('open'));
  }

  function _fillStudentForm(student) {
    _setValue('student-edit-id', student?.id || '');
    _setValue('student-code', student?.student_code || '');
    _setValue('student-name', student?.name || '');
    _setValue('student-mobile', student?.mobile || '');
    _setValue('student-pin', '');
    _setValue('student-expiry', student?.expiry_date || '');
    _setValue('student-status', student?.status || 'active');
    _renderStudentBatchOptions(student?.assigned_batches || []);
    _studentPlanMode(student || null);
  }

  // ── Students: one filter for the list and the CSV (owner 2026-11-30: numbers, Paid / Free plan / Bound /
  //    Active / Expired filters, proper search, export what is shown) ──
  const _stuDays = s => s.expiry_date ? Math.ceil((new Date(s.expiry_date) - Date.now()) / 86400000) : null;
  // plan: paid = full access today; expired = a date that has passed (not a free-plan account); free = free plan
  const _stuPlan = s => { const d = _stuDays(s); if (s.free_tier || (s.access_level === 'free' && !(d !== null && d < 0))) return 'free'; if (d !== null && d < 0) return 'expired'; return 'paid'; };
  const _stuDevice = s => s.shared_device ? 'shared' : s.device_bound ? 'bound' : 'none';
  // free plan: the server says till when its free days run (free_until); past = everything locked except महा-Test
  const _stuFreeLock = s => !s.free_until ? 'none' : new Date(s.free_until) <= new Date() ? 'locked' : 'open';
  const _STU_PLAN = { paid: '💳 Paid', free: '🆓 Free plan', expired: '🔴 Expired', soon: '🟡 7 दिवसांत संपणार' };
  const _STU_DEV = { bound: '🔒 Bound (app मध्ये login)', none: '🔓 Bound नाही', shared: '👨‍👩‍👧 Shared' };
  const _digits = v => String(v || '').replace(/\D/g, '');
  // 💬 WhatsApp one by one (owner 2026-12-18): Admin › Students — a message box above the list ({name}, {code}) and a
  // 💬 button on every student with a number; it opens WhatsApp with the message ready. Opened ones show ✅ on this phone.
  const _STU_WA_KEY = 'stuWaMsg', _STU_WA_SENT = 'stuWaSent';
  const _STU_WA_DEFAULT = 'नमस्कार {name}!\nNMMS परीक्षा 20 डिसेंबरला आहे. मागील 6 वर्षांच्या पेपरचा अभ्यास करून 160 गुणांसाठी खास उजळणी तयार केली आहे: महत्त्वाचे मुद्दे, नेहमीच्या चुका, उत्तरांसह सराव प्रश्न आणि दोन दिवसांचे नियोजन.\n👉 https://nkseduorbit.in/nmms-160\nApp मधला Student code ({code}) आणि PIN टाकून उघडा.\n— Nks EduOrbit';
  function _stuWaMsg() { try { return localStorage.getItem(_STU_WA_KEY) || _STU_WA_DEFAULT; } catch { return _STU_WA_DEFAULT; } }
  function _stuWaSentMap() { try { return JSON.parse(localStorage.getItem(_STU_WA_SENT) || '{}'); } catch { return {}; } }
  function _stuWaNum(s) { const d = String(s.mobile || '').replace(/\D/g, '').slice(-10); return d.length === 10 ? d : ''; }
  function _stuWaBtn(s) {
    if (!_stuWaNum(s)) return '';
    const sent = !!_stuWaSentMap()[s.student_code];
    return '<button type="button" class="stu-wa-btn' + (sent ? ' sent' : '') + '" title="WhatsApp वर संदेश उघडा">' + (sent ? '✅ पाठवला' : '💬 WhatsApp') + '</button>';
  }
  function _stuWaSend(s, btn) {
    const n = _stuWaNum(s); if (!n) return;
    const msg = _stuWaMsg().replace(/\{name\}/g, s.name || '').replace(/\{code\}/g, s.student_code || '');
    window.open('https://wa.me/91' + n + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    const m = _stuWaSentMap(); m[s.student_code] = Date.now();
    try { localStorage.setItem(_STU_WA_SENT, JSON.stringify(m)); } catch {}
    btn.classList.add('sent'); btn.textContent = '✅ पाठवला';
  }
  function _stuWaInit() {
    const ta = $('stu-wa-msg'); if (!ta || ta.dataset.ready) return; ta.dataset.ready = '1';
    ta.value = _stuWaMsg();
    ta.addEventListener('input', () => { try { localStorage.setItem(_STU_WA_KEY, ta.value); } catch {} });
    $('stu-wa-default')?.addEventListener('click', () => { ta.value = _STU_WA_DEFAULT; try { localStorage.removeItem(_STU_WA_KEY); } catch {} });
    $('stu-wa-reset')?.addEventListener('click', () => {
      try { localStorage.removeItem(_STU_WA_SENT); } catch {}
      document.querySelectorAll('.stu-wa-btn.sent').forEach(b => { b.classList.remove('sent'); b.textContent = '💬 WhatsApp'; });
    });
  }
  function _studentFilters() {
    return {
      q: String($('student-search')?.value || '').trim().toLowerCase(),
      course: String($('student-course-filter')?.value || '').trim(),
      status: String($('student-status-filter')?.value || ''),
      plan: String($('student-plan-filter')?.value || ''),
      device: String($('student-device-filter')?.value || ''),
    };
  }
  function _filteredStudents(f = _studentFilters(), skip = '') {
    const q = f.q, qd = _digits(q), words = q.split(/\s+/).filter(Boolean);
    return (_studentsCache || []).filter(s => {
      if (q) {
        const hay = [s.student_code, s.name, s.mobile, s.school_name, ...(s.assigned_batches || [])].map(v => String(v || '').toLowerCase()).join(' | ');
        // every word anywhere (name + school), or the number by its digits (+91 / spaces / last 4 digits)
        const byWords = words.every(w => hay.includes(w));
        const byNum = qd.length >= 3 && _digits(s.mobile).includes(qd.length > 10 ? qd.slice(-10) : qd);
        if (!byWords && !byNum) return false;
      }
      if (f.course && skip !== 'course' && !(s.assigned_batches || []).includes(f.course)) return false;
      if (f.status && skip !== 'status' && (f.status === 'active' ? s.status !== 'active' : s.status === 'active')) return false;
      if (f.plan && skip !== 'plan') {
        if (f.plan === 'freeLocked' || f.plan === 'freeOpen') { if (_stuPlan(s) !== 'free' || _stuFreeLock(s) !== (f.plan === 'freeLocked' ? 'locked' : 'open')) return false; }
        else if (f.plan === 'soon') { const d = _stuDays(s); if (!(d !== null && d >= 0 && d <= 7 && _stuPlan(s) === 'paid')) return false; }
        else if (_stuPlan(s) !== f.plan) return false;
      }
      if (f.device && skip !== 'device' && _stuDevice(s) !== f.device) return false;
      return true;
    });
  }
  // the option labels show how many each choice would give (with the other filters as they are)
  function _studentFilterCounts() {
    const f = _studentFilters();
    const put = (id, key, opts) => { const sel = $(id); if (!sel) return; const base = _filteredStudents(f, key);
      [...sel.options].forEach(o => { const v = o.value, n = !v ? base.length : base.filter(opts(v)).length; o.textContent = `${o.dataset.label || (o.dataset.label = o.textContent)} (${n})`; }); };
    put('student-status-filter', 'status', v => s => v === 'active' ? s.status === 'active' : s.status !== 'active');
    put('student-plan-filter', 'plan', v => s => v === 'freeLocked' || v === 'freeOpen' ? _stuPlan(s) === 'free' && _stuFreeLock(s) === (v === 'freeLocked' ? 'locked' : 'open') : v === 'soon' ? (_stuDays(s) !== null && _stuDays(s) >= 0 && _stuDays(s) <= 7 && _stuPlan(s) === 'paid') : _stuPlan(s) === v);
    put('student-device-filter', 'device', v => s => _stuDevice(s) === v);
  }

  function _renderStudentList() {
    const list = $('student-admin-list');
    if (!list) return;

    const students = _filteredStudents();
    _studentFilterCounts();
    const cnt = $('student-count-line');
    if (cnt) cnt.textContent = `दाखवत आहे ${students.length} / ${(_studentsCache || []).length} students — 📤 Export CSV मध्ये हेच ${students.length} जातील`;

    if (!students.length) {
      list.innerHTML = '<p class="empty-hint">No student accounts found.</p>';
      return;
    }

    list.innerHTML = '';
    _stuWaInit();
    students.forEach((student, idx) => {
      const isShared = !!student.shared_device;
      const deviceBadge = isShared
        ? '<span class="device-badge shared" title="Shared device — multiple students allowed">👨‍👩‍👧 Shared</span>'
        : student.device_bound
          ? '<span class="device-badge bound" title="Device bound — one device only">🔒 Bound</span>'
          : '<span class="device-badge free" title="No device bound yet">🔓</span>';

      let expiryBadge = '';
      if (student.expiry_date) {
        const daysLeft = Math.ceil((new Date(student.expiry_date) - Date.now()) / 86400000);
        if (daysLeft < 0)       expiryBadge = '<span class="expiry-badge expired" title="Access expired">🔴 Expired</span>';
        else if (daysLeft <= 7) expiryBadge = `<span class="expiry-badge soon" title="Expiring soon">🟡 ${daysLeft}d left</span>`;
      }

      const item = document.createElement('div');
      item.className = 'batch-admin-item';
      item.innerHTML = `
        <div class="student-card-info">
          <div class="batch-admin-name">
            <span class="student-no" title="क्रमांक (या यादीत)">#${idx + 1}</span>
            ${_escHtml(student.name)}
            <span class="student-status-badge ${_escHtml(student.status || 'active')}">${_escHtml(student.status || 'active')}</span>
            ${deviceBadge}
            ${student.access_level === 'free' ? '<span class="expiry-badge soon" title="Only free chapters until they subscribe">🆓 Free plan</span>' : ''}
            ${_stuPlan(student) === 'free' && _stuFreeLock(student) === 'locked' ? `<span class="expiry-badge expired" title="Free दिवस संपले: सगळं बंद, फक्त महा-Test खुला">🔒 बंद (${_escHtml(new Date(student.free_until).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }))} पासून)</span>` : ''}
            ${_stuPlan(student) === 'free' && _stuFreeLock(student) === 'open' ? `<span class="expiry-badge soon" title="Free chapters अजून चालू">⏳ free ${Math.max(1, Math.ceil((new Date(student.free_until) - Date.now()) / 86400000))} दिवस बाकी</span>` : ''}
          </div>
          <div class="student-meta-row">
            <span>${_escHtml(student.student_code || '')}</span>
            ${student.mobile ? `<span>${_escHtml(student.mobile)}</span>` : ''}${_stuWaBtn(student)}
            ${student.expiry_date ? `<span>Expiry: ${_escHtml(student.expiry_date)}</span>` : '<span>No expiry</span>'}
            ${expiryBadge}
          </div>
          <div class="batch-admin-meta">${_escHtml((student.assigned_batches || []).join(', ') || 'No courses')}</div>
        </div>
        <button class="student-menu-btn" type="button" aria-label="Actions for ${_escHtml(student.name)}">⋮</button>
      `;

      item.querySelector('.student-menu-btn').addEventListener('click', () => _openStudentDrawer(student));
      item.querySelector('.stu-wa-btn')?.addEventListener('click', e => _stuWaSend(student, e.currentTarget));

      list.appendChild(item);
    });
  }

  async function _populateCourseFilter() {
    const sel = $('student-course-filter');
    if (!sel) return;
    try {
      const batches = await DB.getAllBatches();
      const current = sel.value;
      sel.innerHTML = '<option value="">All Courses</option>';
      batches.forEach(b => {
        const opt = document.createElement('option');
        opt.value = b.name;
        opt.textContent = `${b.icon || ''} ${b.name}`.trim();
        if (b.name === current) opt.selected = true;
        sel.appendChild(opt);
      });
    } catch {}
  }

  async function _renderPendingStudents(pending) {
    const section = $('pending-requests-section');
    const list    = $('pending-student-list');
    const badge   = $('pending-count-badge');
    if (!section || !list) return;

    if (!pending.length) {
      section.style.display = 'none';
      return;
    }

    section.style.display = '';
    if (badge) badge.textContent = pending.length;
    list.innerHTML = '';

    const batches = await DB.getAllBatches().catch(() => []);
    const batchOptions = batches.map(b =>
      `<option value="${_escHtml(b.name)}">${_escHtml((b.icon || '') + ' ' + b.name)}</option>`
    ).join('');

    pending.forEach((student, idx) => {
      const item = document.createElement('div');
      item.className = 'batch-admin-item';
      item.innerHTML = `
        <div style="flex:1;min-width:0">
          <div class="batch-admin-name"><span class="student-no">#${idx + 1}</span> ${_escHtml(student.name)}</div>
          <div class="student-meta-row">
            <span>📞 ${_escHtml(student.mobile || '—')}</span>
            <span>🏫 ${_escHtml(student.school_name || '—')}</span>
            <span>Code: ${_escHtml(student.student_code)}</span>
          </div>
          <div style="margin-top:8px;display:flex;gap:6px;align-items:center;flex-wrap:wrap">
            <select class="admin-select pending-course-select" style="flex:1;min-width:120px">
              <option value="">-- Course निवडा --</option>
              ${batchOptions}
            </select>
            <button class="admin-btn-primary pending-approve-btn" type="button">✅ Approve</button>
            <button class="admin-btn-danger pending-reject-btn" type="button">🗑 Reject</button>
          </div>
        </div>
      `;

      item.querySelector('.pending-approve-btn')?.addEventListener('click', async () => {
        const course = item.querySelector('.pending-course-select')?.value;
        if (!course) { APP.toast('Course निवडा', 'error'); return; }
        try {
          await API.updateStudent(student.id, {
            status: 'active',
            assigned_batches: [course],
          });
          APP.toast(`${student.name} approved ✅`, 'success');
          await _loadStudentsAdmin();
        } catch (err) {
          APP.toast(err.message || 'Approve failed', 'error');
        }
      });

      item.querySelector('.pending-reject-btn')?.addEventListener('click', async () => {
        if (!await APP.confirmAsync(`"${student.name}" चा request reject करायचा?`)) return;
        try {
          await API.updateStudent(student.id, { status: 'blocked' });
          APP.toast(`${student.name} rejected`, 'info');
          await _loadStudentsAdmin();
        } catch (err) {
          APP.toast(err.message || 'Reject failed', 'error');
        }
      });

      list.appendChild(item);
    });
  }

  // Exports the CURRENTLY FILTERED student list (same search/course filter
  // as what's on screen) — Name, Mobile, Std/Batches, Expiry, Status.
  async function _exportStudentsCSV() {
    const f = _studentFilters(), students = _filteredStudents(f);

    if (!students.length) {
      APP.toast('No students to export', 'info');
      return;
    }

    const header = ['No.', 'Student Code', 'Name', 'Mobile Number', 'Std / Batches', 'Plan', 'Device', 'Expiry Date', 'Status', 'School', 'Last login', 'Joined', 'Free till'];
    const day = v => v ? new Date(v).toISOString().slice(0, 10) : '';
    const rows = students.map((s, i) => [
      i + 1,
      s.student_code || '',
      s.name || '',
      s.mobile || '',
      (s.assigned_batches || []).join('; '),
      _STU_PLAN[_stuPlan(s)].replace(/^\S+ /, '') + (_stuPlan(s) === 'free' && _stuFreeLock(s) !== 'none' ? (_stuFreeLock(s) === 'locked' ? ' — बंद' : ' — चालू') : ''),
      _STU_DEV[_stuDevice(s)].replace(/^\S+ /, ''),
      day(s.expiry_date),
      s.status || '',
      s.school_name || '',
      day(s.last_login_at),
      day(s.created_at),
      day(s.free_until),
    ]);

    const csv = [header, ...rows]
      .map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    // the file name says which filter it is
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const tag = [f.status, f.plan, f.device, f.course && f.course.replace(/[^\w\u0900-\u097F]+/g, '-')].filter(Boolean).join('_');
    await _downloadBlob(blob, `students_${tag ? tag + '_' : ''}${new Date().toISOString().slice(0, 10)}.csv`);
    APP.toast(`Exported ${students.length} student(s)`, 'success');
  }

  // ── 🧹 साफ करा / 🗑️ Deleted / ♻️ Restore (owner 2026-11-30) ──
  const _stuDay = v => v ? new Date(v).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
  let _cleanRows = [];
  function _stuToolsOpen(html) { const el = $('student-tools'); if (!el) return null; el.innerHTML = html; el.classList.remove('hidden'); el.scrollIntoView({ block: 'nearest' }); return el; }
  async function _stuCsv(rows, cols, name) {
    const csv = [cols.map(c => c[0]), ...rows.map((r, i) => cols.map(c => c[1](r, i)))].map(r => r.map(c => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    await _downloadBlob(new Blob([csv], { type: 'text/csv;charset=utf-8;' }), name);
  }
  const _CLEAN_COLS = [['No.', (r, i) => i + 1], ['Student Code', r => r.student_code], ['Name', r => r.name], ['Mobile Number', r => r.mobile], ['Std / Batches', r => (r.assigned_batches || []).join('; ')], ['School', r => r.school_name], ['Joined', r => (r.created_at || r.joined_at || '').slice(0, 10)]];
  async function _openCleanup(days) {
    days = Math.max(1, parseInt(days) || 30);
    const el = _stuToolsOpen(`<div class="stu-tools-head"><b>🧹 साफ करा</b><button type="button" class="admin-btn-secondary" data-a="close">✖</button></div><p class="import-hint">⏳ यादी बनत आहे…</p>`); if (!el) return;
    el.querySelector('[data-a="close"]').onclick = () => el.classList.add('hidden');
    let r; try { r = await API.studentCleanupList(days); } catch (err) { el.querySelector('.import-hint').textContent = '⚠️ ' + (err.message || 'यादी आली नाही'); return; }
    _cleanRows = r.data || [];
    el.innerHTML = `<div class="stu-tools-head"><b>🧹 साफ करा</b><button type="button" class="admin-btn-secondary" data-a="close">✖</button></div>
      <p class="import-hint">फक्त असे students: 🆓 free plan, free दिवस संपले, <b>app कधी उघडलं नाही</b> (Bound नाही), <b>एकही test नाही</b>, कधी पैसे भरले नाहीत, आणि नोंदणी
        <input id="stu-clean-days" class="admin-input" type="number" min="1" max="3650" value="${days}" style="width:70px;display:inline-block"> दिवसांपूर्वीची.
        <button type="button" class="admin-btn-secondary" data-a="reload">🔄 यादी पाहा</button></p>
      <p class="stu-tools-sum"><b>${_cleanRows.length}</b> students सापडले. नको असलेल्यांची ✔ काढा. Delete आधी त्यांची CSV (नाव, नंबर) आपोआप download होते, आणि सगळे 🗑️ Deleted मध्ये राहतात — ♻️ Restore करता येतं.</p>
      ${_cleanRows.length ? `<label class="stu-tools-all"><input type="checkbox" data-a="all" checked> सगळे निवडा</label>
      <div class="stu-tools-list">${_cleanRows.map((s, i) => `<label class="stu-tools-row"><input type="checkbox" data-i="${i}" checked> <span class="student-no">#${i + 1}</span> <b>${_escHtml(s.name)}</b> <span>${_escHtml(s.student_code)}</span> <span>${_escHtml(s.mobile)}</span> <span>${_escHtml((s.assigned_batches || []).join(', '))}</span> <span class="stu-tools-dim">नोंदणी ${_stuDay(s.created_at)}</span></label>`).join('')}</div>
      <div class="stu-tools-act"><input id="stu-clean-reason" class="admin-input" placeholder="कारण (उदा. call केला, उत्तर नाही)" maxlength="200">
        <button type="button" class="admin-btn-secondary" data-a="csv">📤 CSV</button>
        <button type="button" class="admin-btn-primary" data-a="run">🗑️ निवडलेले Delete करा</button></div>` : '<p class="empty-hint">असे कोणी नाहीत ✅</p>'}`;
    el.querySelector('[data-a="close"]').onclick = () => el.classList.add('hidden');
    el.querySelector('[data-a="reload"]').onclick = () => _openCleanup($('stu-clean-days')?.value);
    const picked = () => [...el.querySelectorAll('.stu-tools-list input[data-i]')].filter(x => x.checked).map(x => _cleanRows[+x.dataset.i]);
    const sum = () => { const b = el.querySelector('[data-a="run"]'); if (b) b.textContent = `🗑️ निवडलेले ${picked().length} Delete करा`; };
    el.querySelector('[data-a="all"]')?.addEventListener('change', e => { el.querySelectorAll('.stu-tools-list input[data-i]').forEach(x => { x.checked = e.target.checked; }); sum(); });
    el.querySelectorAll('.stu-tools-list input[data-i]').forEach(x => x.addEventListener('change', sum)); sum();
    el.querySelector('[data-a="csv"]')?.addEventListener('click', () => _stuCsv(picked(), _CLEAN_COLS, `saaf-yadi_${new Date().toISOString().slice(0, 10)}.csv`));
    el.querySelector('[data-a="run"]')?.addEventListener('click', async () => {
      const list = picked(); if (!list.length) { APP.toast('कोणीही निवडलेलं नाही', 'info'); return; }
      if (!await APP.confirmAsync(`${list.length} students Delete करायचे?\n\nत्यांची CSV आधी download होईल. सगळे 🗑️ Deleted मध्ये राहतील — ♻️ Restore करता येईल.`)) return;
      await _stuCsv(list, _CLEAN_COLS, `deleted-backup_${new Date().toISOString().slice(0, 10)}.csv`);   // नंबर कायम तुमच्याकडे
      try {
        const res = await API.studentCleanupRun(list.map(s => s.student_code), days, $('stu-clean-reason')?.value || '');
        APP.toast(`🗑️ ${res.deleted} Deleted${res.skipped ? ` · ${res.skipped} राहिले (यादीनंतर login / test केली)` : ''}`, 'success');
        await _loadStudentsAdmin(); _openDeleted();
      } catch (err) { APP.toast(err.message || 'झालं नाही', 'error'); }
    });
  }
  // 📱 one number + one class = one account: the old duplicates, keep one (💳 paid first), the rest → 🗑️ Deleted
  async function _openDupes() {
    const el = _stuToolsOpen(`<div class="stu-tools-head"><b>📱 एकाच नंबरचे</b><button type="button" class="admin-btn-secondary" data-a="close">✖</button></div><p class="import-hint">⏳ शोधत आहे…</p>`); if (!el) return;
    el.querySelector('[data-a="close"]').onclick = () => el.classList.add('hidden');
    let r; try { r = await API.fetchDuplicateStudents(); } catch (err) { el.querySelector('.import-hint').textContent = '⚠️ ' + (err.message || 'आलं नाही'); return; }
    const groups = r.data || [];
    const bad = g => g.paid_count > 1;
    const badge = x => [x.paid ? '<span class="expiry-badge" style="background:#dcfce7;color:#166534">💳 पैसे भरले</span>' : x.full ? '<span class="expiry-badge">full access</span>' : '<span class="expiry-badge soon">🆓 free</span>',
      x.bound ? '🔒 app' : '🔓', `tests ${x.tests}`, x.last_login_at ? `login ${_stuDay(x.last_login_at)}` : 'login नाही', `नोंदणी ${_stuDay(x.created_at)}`].join(' · ');
    el.innerHTML = `<div class="stu-tools-head"><b>📱 एकाच नंबरचे (${groups.length} गट)</b><button type="button" class="admin-btn-secondary" data-a="close">✖</button></div>
      <p class="import-hint">एका नंबरवर <b>एकाच class</b> ची एकापेक्षा जास्त accounts. प्रत्येक गटात कोणता ठेवायचा ते ● निवडा (आपोआप: 💳 पैसे भरलेला, मग जास्त tests, app वापरणारा). बाकीचे 🗑️ Deleted मध्ये जातात — ♻️ Restore करता येतं. 💳 पैसे भरलेलं account कधीच delete होत नाही. दुसऱ्या class चं भावंड इथे येत नाही.</p>
      ${groups.length ? `<div class="stu-tools-act"><button type="button" class="admin-btn-primary" data-a="all">✅ सगळ्या गटांत निवडलेलं ठेवा (${groups.filter(g => !bad(g)).length} गट)</button><button type="button" class="admin-btn-secondary" data-a="csv">📤 CSV</button></div>
      <div class="stu-tools-list">${groups.map((g, gi) => `<div class="stu-dupe" data-g="${gi}"><div class="stu-dupe-head"><span class="student-no">#${gi + 1}</span> <b>📱 ${_escHtml(g.mobile)}</b> · ${_escHtml(g.cls || 'class नाही')} · ${g.rows.length} accounts${bad(g) ? ' <span class="expiry-badge expired">⚠️ दोन्ही 💳 paid — हाताने पाहा</span>' : ''}</div>
        ${g.rows.map(x => `<label class="stu-tools-row"><input type="radio" name="dk${gi}" value="${_escHtml(x.student_code)}" ${x.student_code === g.keep ? 'checked' : ''}> <b>${_escHtml(x.name)}</b> <span>${_escHtml(x.student_code)}</span> <span>${_escHtml((x.assigned_batches || []).join(', '))}</span> <span class="stu-tools-dim">${badge(x)}</span></label>`).join('')}
        <button type="button" class="admin-btn-secondary" data-one="${gi}">हा ठेवा, बाकी Delete</button></div>`).join('')}</div>` : '<p class="empty-hint">एकाच नंबरवर एकाच class ची duplicate accounts नाहीत ✅</p>'}`;
    el.querySelector('[data-a="close"]').onclick = () => el.classList.add('hidden');
    const pick = gi => { const g = groups[gi], keep = el.querySelector(`input[name="dk${gi}"]:checked`)?.value || g.keep; return { keep, remove: g.rows.map(x => x.student_code).filter(c => c !== keep), g }; };
    const rowsOf = items => items.flatMap(({ keep, remove, g }) => g.rows.filter(x => remove.includes(x.student_code)).map(x => ({ ...x, mobile: g.mobile, keep })));
    const COLS = [['No.', (r, i) => i + 1], ['Mobile', r => r.mobile], ['Student Code', r => r.student_code], ['Name', r => r.name], ['Std / Batches', r => (r.assigned_batches || []).join('; ')], ['Paid', r => r.paid ? 'yes' : ''], ['Tests', r => r.tests], ['Kept instead', r => r.keep]];
    const run = async items => {
      const n = items.reduce((a, it) => a + it.remove.length, 0); if (!n) return;
      if (!await APP.confirmAsync(`${items.length} गटांत ${n} duplicate accounts Delete करायची?\n\nत्यांची CSV आधी download होईल. सगळी 🗑️ Deleted मध्ये राहतील — ♻️ Restore करता येईल. 💳 पैसे भरलेलं account delete होणार नाही.`)) return;
      await _stuCsv(rowsOf(items), COLS, `duplicates-backup_${new Date().toISOString().slice(0, 10)}.csv`);
      try {
        const res = await API.resolveDuplicateStudents(items.map(({ keep, remove }) => ({ keep, remove })));
        APP.toast(`🗑️ ${res.deleted} duplicate Deleted${res.skipped?.length ? ` · ${res.skipped.length} राहिले` : ''}`, 'success');
        if (res.skipped?.length) console.info('duplicates skipped', res.skipped);
        await _loadStudentsAdmin(); _openDupes();
      } catch (err) { APP.toast(err.message || 'झालं नाही', 'error'); }
    };
    el.querySelectorAll('[data-one]').forEach(b => b.addEventListener('click', () => run([pick(+b.dataset.one)])));
    el.querySelector('[data-a="all"]')?.addEventListener('click', () => run(groups.map((g, gi) => gi).filter(gi => !bad(groups[gi])).map(pick)));
    el.querySelector('[data-a="csv"]')?.addEventListener('click', () => _stuCsv(groups.flatMap(g => g.rows.map(x => ({ ...x, mobile: g.mobile, keep: g.keep }))), COLS, `same-number_${new Date().toISOString().slice(0, 10)}.csv`));
  }

  async function _openDeleted() {
    const el = _stuToolsOpen(`<div class="stu-tools-head"><b>🗑️ Deleted</b><button type="button" class="admin-btn-secondary" data-a="close">✖</button></div><p class="import-hint">⏳…</p>`); if (!el) return;
    el.querySelector('[data-a="close"]').onclick = () => el.classList.add('hidden');
    let r; try { r = await API.fetchDeletedStudents(); } catch (err) { el.querySelector('.import-hint').textContent = '⚠️ ' + (err.message || 'आलं नाही'); return; }
    const rows = r.data || [];
    el.innerHTML = `<div class="stu-tools-head"><b>🗑️ Deleted (${rows.length})</b><button type="button" class="admin-btn-secondary" data-a="close">✖</button></div>
      <p class="import-hint">यांचं account बंद आहे (login होत नाही, कुठल्याही यादीत / मोजणीत नाहीत). नाव, नंबर, class आणि जुनी पूर्ण माहिती इथे राहते. ♻️ Restore = account परत, तोच code आणि तोच PIN.</p>
      ${rows.length ? `<div class="stu-tools-act"><input id="stu-del-q" class="admin-input" type="search" placeholder="Search नाव / code / mobile"><button type="button" class="admin-btn-secondary" data-a="csv">📤 CSV</button></div>
      <div class="stu-tools-list">${rows.map((s, i) => `<div class="stu-tools-row" data-q="${_escHtml([s.name, s.student_code, s.mobile].join(' ').toLowerCase())}"><span class="student-no">#${i + 1}</span> <b>${_escHtml(s.name)}</b> <span>${_escHtml(s.student_code)}</span> <span>${_escHtml(s.mobile)}</span> <span>${_escHtml((s.assigned_batches || []).join(', '))}</span>
        <span class="stu-tools-dim">🗑️ ${_stuDay(s.deleted_at)} · ${_escHtml(s.reason || '')} · tests ${s.tests || 0}</span> <button type="button" class="admin-btn-secondary" data-restore="${_escHtml(s.id)}">♻️ Restore</button></div>`).join('')}</div>` : '<p class="empty-hint">कोणीही delete केलेलं नाही.</p>'}`;
    el.querySelector('[data-a="close"]').onclick = () => el.classList.add('hidden');
    el.querySelector('#stu-del-q')?.addEventListener('input', e => { const q = e.target.value.trim().toLowerCase(); el.querySelectorAll('.stu-tools-row').forEach(x => { x.style.display = !q || x.dataset.q.includes(q) ? '' : 'none'; }); });
    el.querySelector('[data-a="csv"]')?.addEventListener('click', () => _stuCsv(rows, [..._CLEAN_COLS, ['Deleted', r => (r.deleted_at || '').slice(0, 10)], ['Reason', r => r.reason], ['Tests', r => r.tests || 0]], `deleted-students_${new Date().toISOString().slice(0, 10)}.csv`));
    el.querySelectorAll('[data-restore]').forEach(b => b.addEventListener('click', async () => {
      b.disabled = true;
      try { const res = await API.restoreDeletedStudent(b.dataset.restore); APP.toast(res.message || '♻️ परत आला', 'success'); await _loadStudentsAdmin(); _openDeleted(); }
      catch (err) { b.disabled = false; APP.toast(err.message || 'Restore झालं नाही', 'error'); }
    }));
  }

  async function _loadStudentsAdmin() {
    const list = $('student-admin-list');
    if (!list) return;

    list.innerHTML = '<p class="empty-hint">Loading students...</p>';
    try {
      _studentsCache = await API.fetchStudents();
      // Separate pending self-registrations — these students have a
      // code/PIN but never picked a batch/plan, i.e. "interested" leads.
      const pending = _studentsCache.filter(s => s.status === 'pending' && s.request_source === 'self');
      const active  = _studentsCache.filter(s => !(s.status === 'pending' && s.request_source === 'self'));
      _studentsCache = active;
      _leadsCache = pending;
      await _renderPendingStudents(pending);
      await _populateCourseFilter();
      _renderStudentList();
    } catch (err) {
      list.innerHTML = `<p class="empty-hint">${_escHtml(err.message || 'Could not load students')}</p>`;
    }
  }

  // Dashboard "Follow Up Now" — combines two kinds of buying intent:
  //  1. Interested leads: registered (code+PIN) but never picked a batch/plan.
  //  2. Abandoned payments: picked a paid plan, opened Razorpay checkout,
  //     but never completed payment (fetched from the backend, which knows
  //     this from StudentSubscription rows stuck in status:'created').
  async function _loadDashboard() {
    const activeCount = (_studentsCache || []).filter(s => s.status === 'active').length;
    _setDashStat('dash-stat-students', activeCount);
    _setDashStat('dash-stat-leads', (_leadsCache || []).length);

    const [pendingPayments, revenue] = await Promise.all([
      API.fetchPendingPayments().catch(err => { console.warn('fetchPendingPayments failed', err); return []; }),
      API.fetchRevenueSummary().catch(err => { console.warn('fetchRevenueSummary failed', err); return { total: 0, today: 0, month: 0 }; }),
    ]);

    _setDashStat('dash-stat-pending-payment', pendingPayments.length);
    _setDashStat('dash-stat-total-income', `₹${revenue.total.toLocaleString('en-IN')}`);
    _setDashStat('dash-stat-today-income', `₹${revenue.today.toLocaleString('en-IN')}`);
    _setDashStat('dash-stat-month-income', `₹${revenue.month.toLocaleString('en-IN')}`);

    const followUps = [
      ...(_leadsCache || []).map(s => ({
        name: s.name,
        mobile: s.mobile,
        student_code: s.student_code,
        reason: 'interested',
        detail: 'Registered, अजून कुठलाही batch/plan निवडला नाही',
        at: s.created_at,
      })),
      ...pendingPayments.map(p => ({
        name: p.name,
        mobile: p.mobile,
        student_code: p.student_code,
        reason: 'abandoned',
        detail: `${p.batch} — ${p.period === 'yearly' ? 'Yearly' : 'Monthly'} ₹${p.amount} plan उघडला, payment पूर्ण केलं नाही`,
        batch: p.batch,
        period: p.period,
        amount: p.amount,
        at: p.started_at,
      })),
    ].sort((a, b) => new Date(b.at || 0) - new Date(a.at || 0));

    _renderFollowUpList(followUps);
    _renderAiInsight(pendingPayments);
  }

  function _setDashStat(id, value) {
    const el = $(id);
    if (el) el.textContent = String(value);
  }

  // Not a real ML model — just a plain-language summary of which
  // batch+plan combo has the most abandoned checkouts, so the admin knows
  // where to focus follow-up calls first.
  function _renderAiInsight(pendingPayments) {
    const textEl   = $('dash-ai-text');
    const signalEl = $('dash-ai-signal');
    if (!textEl) return;

    if (!pendingPayments.length) {
      textEl.textContent = 'सध्या कुठलाही payment अर्धवट नाही — सगळं व्यवस्थित आहे 🎉';
      if (signalEl) signalEl.textContent = '';
      return;
    }

    const groups = new Map();
    pendingPayments.forEach(p => {
      const key = `${p.batch}—${p.period}`;
      const g = groups.get(key) || { batch: p.batch, period: p.period, count: 0 };
      g.count++;
      groups.set(key, g);
    });
    const top = [...groups.values()].sort((a, b) => b.count - a.count)[0];
    const planLabel = top.period === 'yearly' ? 'Yearly' : 'Monthly';

    textEl.innerHTML = `<b>${_escHtml(top.batch)} — ${planLabel}</b> plan वर सर्वात जास्त drop-off झालाय — ` +
      `${top.count} student${top.count === 1 ? '' : 's'} payment screen पर्यंत गेले, पूर्ण केलं नाही. आधी त्यांना call करा.`;
    if (signalEl) signalEl.textContent = `based on ${pendingPayments.length} abandoned checkout${pendingPayments.length === 1 ? '' : 's'}`;
  }

  function _renderFollowUpList(items) {
    const list = $('dash-followup-list');
    const countEl = $('dash-followup-count');
    if (countEl) countEl.textContent = String(items.length);
    if (!list) return;

    if (!items.length) {
      list.innerHTML = '<p class="empty-hint">सध्या follow-up साठी कोणी नाही 🎉</p>';
      return;
    }

    list.innerHTML = '';
    const fragment = document.createDocumentFragment();
    items.forEach(item => {
      const mobile = (item.mobile || '').trim();
      const ago = _timeAgo(item.at);
      const isDanger = item.reason === 'abandoned';
      const badge = isDanger
        ? '<span class="dash-followup-badge dash-followup-badge-danger">Payment अर्धवट</span>'
        : '<span class="dash-followup-badge dash-followup-badge-warn">Interested</span>';
      const initial = (item.name || '?').trim().charAt(0);

      const row = document.createElement('div');
      row.className = `dash-followup-row ${isDanger ? 'dash-row-danger' : 'dash-row-warn'}`;
      row.innerHTML = `
        <div class="dash-avatar">${_escHtml(initial)}</div>
        <div class="dash-followup-main">
          <div class="dash-followup-top">
            <span class="dash-followup-name">${_escHtml(item.name || '')}</span>
            ${badge}
          </div>
          <div class="dash-meta-row">
            <span>📞 ${_escHtml(mobile || '—')}</span><span class="dash-sep">·</span>
            <span>${_escHtml(item.student_code || '—')}</span><span class="dash-sep">·</span>
            <span>${ago}</span>
          </div>
          <div class="dash-followup-detail">${_escHtml(item.detail)}</div>
          <div class="dash-followup-actions">
            ${mobile ? `<a class="dash-action-btn dash-action-call" href="tel:${_escHtml(mobile)}">📞 Call</a>` : ''}
            ${mobile ? `<a class="dash-action-btn dash-action-wa" target="_blank" rel="noopener noreferrer" href="https://wa.me/91${_escHtml(mobile)}?text=${encodeURIComponent(_buildFollowUpMessage(item))}">💬 WhatsApp</a>` : ''}
          </div>
        </div>
      `;
      fragment.appendChild(row);
    });
    list.appendChild(fragment);
  }

  // Pre-filled WhatsApp text (Marathi + English) so the admin doesn't have
  // to type the same follow-up message by hand for every lead.
  function _buildFollowUpMessage(item) {
    if (item.reason === 'abandoned') {
      const planLabel = item.period === 'yearly' ? 'Yearly' : 'Monthly';
      return `नमस्कार 🙏 Nks EduOrbit मधून बोलतोय.\n\n` +
        `तुम्ही ${item.batch} साठी ${planLabel} ₹${item.amount} प्लॅन उघडला होता, पण payment पूर्ण झालं नाही. काही अडचण आली का? मदत हवी असल्यास सांगा, आम्ही लगेच मदत करतो. 😊\n\n` +
        `---\n\n` +
        `Hi! This is Nks EduOrbit.\n\n` +
        `You started a ${planLabel} ₹${item.amount} plan for ${item.batch} but the payment didn't complete. Did you face any issue? Let us know, happy to help you finish it.`;
    }
    return `नमस्कार 🙏 Nks EduOrbit मधून बोलतोय.\n\n` +
      `तुम्ही नोंदणी केली आहे, पण अजून कुठलाही Batch/Plan निवडलेला नाही. काही मदत हवी आहे का? कॉल करा किंवा इथेच रिप्लाय करा. 😊\n\n` +
      `---\n\n` +
      `Hi! This is Nks EduOrbit.\n\n` +
      `You've registered but haven't picked a batch/plan yet. Need any help? Feel free to call or reply here.`;
  }

  function _timeAgo(dateStr) {
    if (!dateStr) return '';
    const diffMs = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diffMs / 60000);
    if (mins < 60) return `${mins} मि आधी`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours} तास आधी`;
    const days = Math.floor(hours / 24);
    return `${days} दिवस आधी`;
  }

  // Export students who registered (code+PIN issued) but never chose a
  // batch/plan — follow-up targets to convert into paying students.
  async function _exportLeadsCSV() {
    const leads = _leadsCache || [];
    if (!leads.length) {
      APP.toast('No interested leads to export', 'info');
      return;
    }

    // Split off leads with no mobile number — bulk-SMS-ing a CSV that
    // includes blank numbers sends empty/failed SMS for those rows, so keep
    // them in a clearly separate file instead of silently including them.
    const withMobile = leads.filter(s => (s.mobile || '').trim());
    const noMobile    = leads.filter(s => !(s.mobile || '').trim());

    const toCsv = rows => [
      ['Student Code', 'Name', 'Mobile Number', 'School', 'Registered Date'],
      ...rows.map(s => [
        s.student_code || '',
        s.name || '',
        s.mobile || '',
        s.school_name || '',
        s.created_at ? new Date(s.created_at).toISOString().slice(0, 10) : '',
      ]),
    ].map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');

    const dateStr = new Date().toISOString().slice(0, 10);
    const blob = new Blob([toCsv(withMobile)], { type: 'text/csv;charset=utf-8;' });
    await _downloadBlob(blob, `interested_leads_${dateStr}.csv`);

    if (noMobile.length) {
      const blob2 = new Blob([toCsv(noMobile)], { type: 'text/csv;charset=utf-8;' });
      await _downloadBlob(blob2, `interested_leads_NO_MOBILE_${dateStr}.csv`);
      APP.toast(`Exported ${withMobile.length} lead(s). ${noMobile.length} have no mobile number — separate file, can't SMS these.`, 'info');
    } else {
      APP.toast(`Exported ${withMobile.length} lead(s)`, 'success');
    }
  }

  function _showCredsModal(code, pin, courses, expiry) {
    const modal = $('creds-modal');
    if (!modal) return;
    const el = id => document.getElementById(id);
    if (el('creds-code'))    el('creds-code').textContent    = code;
    if (el('creds-pin'))     el('creds-pin').textContent     = pin;
    if (el('creds-courses')) el('creds-courses').textContent = courses.join(', ') || '—';
    if (el('creds-expiry'))  el('creds-expiry').textContent  = expiry || 'No expiry';
    modal.classList.remove('hidden');

    const expiryLine = expiry ? `\nExpiry: ${expiry}` : '';
    const msg = `📚 TeachingBoard Login\nCode: ${code}\nPIN: ${pin}\nCourses: ${courses.join(', ')}${expiryLine}`;
    $('btn-copy-creds').onclick = () => {
      navigator.clipboard?.writeText(msg).catch(() => {});
      APP.toast('Copied!', 'success');
    };
    $('btn-wa-creds').onclick = () => {
      window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    };
    $('btn-close-creds').onclick = () => modal.classList.add('hidden');
  }

  async function _saveStudentAccount() {
    try {
      const studentId = String($('student-edit-id')?.value || '').trim();
      const pinVal    = String($('student-pin')?.value || '').trim();
      const expiryVal = String($('student-expiry')?.value || '').trim();
      const payload   = _studentFormPayload({ requirePin: !studentId });
      // 💳 the plan (shown for a new student, or after 🔁 Renew): money taken offline; 🎁 Free = only the 2-day expiry
      const pb = _planOn() ? _studentPlanBody() : null;
      if (pb && !pb.expiry) throw new Error('Expiry तारीख निवडा');
      if (studentId && pb?.plan === 'free' && _planCur > pb.expiry) throw new Error('हा विद्यार्थी आधीच ' + _dmy(_planCur) + ' पर्यंत चालू आहे — 🎁 Free ने मुदत कमी होईल');
      const offline = pb && pb.plan !== 'free' ? { ...pb, key: _planKey } : null;
      if (offline) delete offline.courses;
      if (studentId && offline && _planCur > payload.expiry_date) payload.expiry_date = _planCur;   // a renewal never shortens
      if (studentId) {
        await API.updateStudent(studentId, payload);
        if (offline) { await API.studentPlanRenew(studentId, { ...offline, courses: payload.assigned_batches }); APP.toast(`Student updated · 💳 ₹${$('student-amount')?.value || 0} ची नोंद झाली`, 'success'); }
        else APP.toast('Student updated', 'success');
      } else {
        const auto = $('student-code')?.dataset.auto === '1';
        let created = false;
        for (const suffix of auto ? ['', ...'BCDEFGH'] : ['']) {
          try {
            await API.createStudent({ ...payload, student_code: payload.student_code + suffix, ...(offline ? { offline_plan: offline } : {}) });
            payload.student_code += suffix;
            created = true;
            break;
          } catch (err) {
            if (!auto || !/already exists/i.test(err.message || '')) throw err;
          }
        }
        if (!created) throw new Error('Student code already exists');
        _showCredsModal(payload.student_code, pinVal, payload.assigned_batches, expiryVal);
      }
      _resetStudentForm();
      await _loadStudentsAdmin();
    } catch (err) {
      APP.toast(err.message || 'Could not save student', 'error');
    }
  }

  // ════════════════════════
  // TEACHER MANAGEMENT
  // ════════════════════════

  let _teachersCache = [];
  let _teacherSearchTimer = null;

  function _autoTeacherCode(name) {
    const prefix = String(name || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 3) || 'TCH';
    return prefix + String(Math.floor(100 + Math.random() * 900));
  }

  function _resetTeacherForm() {
    _setValue('teacher-edit-id', '');
    _setValue('teacher-name', '');
    _setValue('teacher-code', '');
    _setValue('teacher-mobile', '');
    _setValue('teacher-institute', '');
    if ($('teacher-board-papers')) $('teacher-board-papers').checked = false;
    if ($('teacher-comm-on')) $('teacher-comm-on').checked = false;
    _setValue('teacher-partner-type', '');
    _setValue('teacher-comm-mode', 'flat');
    _setValue('teacher-comm-value', '');
    if ($('teacher-comm-first')) $('teacher-comm-first').checked = true;
    _setValue('teacher-validity', '');
    _setValue('teacher-bulk-discount', '');
    _setValue('teacher-status', 'active');
    _setValue('teacher-pin', '');
    _setValue('teacher-assigned-students', '');
  }

  function _renderTeacherList(search = '') {
    const list = $('teacher-admin-list');
    if (!list) return;
    const q = search.trim().toLowerCase();
    const filtered = q
      ? _teachersCache.filter(t =>
          (t.name || '').toLowerCase().includes(q) ||
          (t.teacher_code || '').toLowerCase().includes(q)
        )
      : _teachersCache;

    if (!filtered.length) {
      list.innerHTML = '<p class="empty-hint">No teachers found</p>';
      return;
    }

    list.innerHTML = filtered.map(t => {
      const stuCount = Array.isArray(t.assigned_students) ? t.assigned_students.length : 0;
      const today = new Date().toISOString().slice(0, 10);
      const validityBadge = t.validity_until
        ? `<span class="expiry-badge ${t.validity_until < today ? 'expired' : 'soon'}" title="Validity">${t.validity_until < today ? 'Validity ended ' : 'Valid till '}${_escHtml(t.validity_until)}</span>`
        : '';
      const statusBadge = t.status && t.status !== 'active'
        ? `<span class="student-status-badge ${_escHtml(t.status)}">${_escHtml(t.status)}</span>`
        : '';
      return `<div class="student-row" data-id="${_escHtml(t.id)}">
        <div class="student-row-main">
          <span class="student-row-code">${_escHtml(t.teacher_code || '—')}</span>
          <span class="student-row-name">${_escHtml(t.name)}</span>
          ${t.institute_name ? `<span class="student-meta-row"><span>${_escHtml(t.institute_name)}</span></span>` : ''}
          <span class="student-status-badge active">${stuCount} students</span>
          ${statusBadge}${validityBadge}
          ${t.request_source === 'demo' ? `<span class="student-status-badge" title="Teacher ad मधून demo">🎯 Ad demo${t.demo_booked_at ? ' · ' + _escHtml(new Date(t.demo_booked_at).toLocaleDateString('en-IN')) : ''}</span>` : ''}
          ${t.demo_student ? `<span class="student-meta-row"><span>🎓 School demo विद्यार्थी ${_escHtml(t.demo_student.code)}: <b>${t.demo_student.status === 'active' ? '✅ चालू' + (t.demo_student.why === '10' ? ' (10 विद्यार्थी)' : t.demo_student.why === 'admin' ? ' (admin)' : ' (demo)') + (t.demo_student.until ? ' · ' + _escHtml(String(t.demo_student.until).slice(0, 10)) + ' पर्यंत' : '') : '⏸️ बंद'}</b></span></span>` : ''}
        </div>
        <div class="student-row-actions">
          ${t.demo_student ? `<button class="admin-btn-secondary" data-demo-student="${_escHtml(t.teacher_code)}" data-on="${t.demo_student.status === 'active' && t.demo_student.why === 'admin' ? '' : '1'}">${t.demo_student.status === 'active' && t.demo_student.why === 'admin' ? '🎓 Demo विद्यार्थी बंद' : '🎓 Demo विद्यार्थी चालू (30 एप्रिल)'}</button>` : ''}
          <button class="admin-btn-secondary" data-teacher-edit="${_escHtml(t.id)}">Edit</button>
          <button class="admin-btn-danger" data-teacher-delete="${_escHtml(t.id)}">Delete</button>
        </div>
      </div>`;
    }).join('');

    // 🎯 the school demo student: on till 30 April / off (the 10-paid-students rule still applies by itself)
    list.querySelectorAll('[data-demo-student]').forEach(btn => btn.addEventListener('click', async () => {
      btn.disabled = true;
      try { await API.adminTeacherDemo('POST', '/admin/student/' + encodeURIComponent(btn.dataset.demoStudent), { on: !!btn.dataset.on }); APP.toast('✅ झालं', 'success'); await _loadTeachersAdmin(); }
      catch (err) { APP.toast(err.message || 'झालं नाही', 'error'); btn.disabled = false; }
    }));

    list.querySelectorAll('[data-teacher-edit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = _teachersCache.find(x => x.id === btn.dataset.teacherEdit);
        if (!t) return;
        _setValue('teacher-edit-id', t.id);
        _setValue('teacher-name', t.name);
        _setValue('teacher-code', t.teacher_code || '');
        _setValue('teacher-mobile', t.mobile || '');
        _setValue('teacher-institute', t.institute_name || '');
        if ($('teacher-board-papers')) $('teacher-board-papers').checked = t.board_papers_allowed === true;
        if ($('teacher-comm-on')) $('teacher-comm-on').checked = t.commission_enabled === true;
        _setValue('teacher-partner-type', t.partner_type || '');
        _setValue('teacher-comm-mode', t.commission_mode || 'flat');
        _setValue('teacher-comm-value', t.commission_value || '');
        if ($('teacher-comm-first')) $('teacher-comm-first').checked = t.commission_first_payment_only !== false;
        _setValue('teacher-validity', t.validity_until || '');
        _setValue('teacher-bulk-discount', t.bulk_discount_percent || '');
        _setValue('teacher-status', t.status || 'active');
        _setValue('teacher-assigned-students', (t.assigned_students || []).join(', '));
        $('atab-teachers')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    list.querySelectorAll('[data-teacher-delete]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const t = _teachersCache.find(x => x.id === btn.dataset.teacherDelete);
        if (!t) return;
        if (!await APP.confirmAsync(`Delete teacher "${t.name}"?`)) return;
        try {
          await API.deleteTeacher(t.id);
          APP.toast('Teacher deleted', 'success');
          await _loadTeachersAdmin();
        } catch (err) {
          APP.toast(err.message || 'Could not delete teacher', 'error');
        }
      });
    });
  }

  // 🎯 Teacher ad demo settings (Teachers tab)
  async function _loadTeacherDemoCfg() {
    const box = document.getElementById('tdemo-cfg');
    if (!box || box.dataset.ready) return;
    box.dataset.ready = '1';
    try {
      const [c, batches] = await Promise.all([API.adminTeacherDemo('GET', '/admin/config'), API.syncServerBatches().catch(() => [])]);
      const d = c?.data || {};
      $('tdemo-on').checked = d.on !== false;
      $('tdemo-hours').value = d.hours || 72;
      $('tdemo-course').innerHTML = '<option value="">(पहिला NMMS course)</option>' + (batches || []).map(b => `<option ${b.name === d.course ? 'selected' : ''}>${_escHtml(b.name)}</option>`).join('');
    } catch { /* not yet */ }
    $('tdemo-save').onclick = async () => {
      try { await API.adminTeacherDemo('PUT', '/admin/config', { on: $('tdemo-on').checked, hours: Number($('tdemo-hours').value), course: $('tdemo-course').value }); $('tdemo-msg').textContent = '✅ Save झालं'; }
      catch (err) { $('tdemo-msg').textContent = '⚠️ ' + (err.message || 'झालं नाही'); }
    };
  }

  async function _loadTeachersAdmin() {
    _loadTeacherDemoCfg().catch(() => {});
    const list = $('teacher-admin-list');
    if (!list) return;
    list.innerHTML = '<p class="empty-hint">Loading...</p>';
    try {
      _teachersCache = await API.fetchTeachers();
      _renderTeacherList($('teacher-search')?.value || '');
      _renderPendingTeachers();
    } catch (err) {
      list.innerHTML = `<p class="empty-hint">${_escHtml(err.message || 'Could not load teachers')}</p>`;
    }
    _loadPaperQuota();
  }

  // ── Pending self-registered teachers: contact, approve (optional validity), reject ──
  function _teacherWhatsAppUrl(t) {
    const msg = t.status === 'active'
      ? `Hello ${t.name}, your Nks EduOrbit teacher account is now active. Log in with Teacher code ${t.teacher_code} and the PIN you set during registration.`
      : `Hello ${t.name}, this is Nks EduOrbit. We received your teacher registration (code ${t.teacher_code}). We would like to confirm a few details before activating your account.`;
    return `https://wa.me/91${encodeURIComponent(t.mobile || '')}?text=${encodeURIComponent(msg)}`;
  }

  function _renderPendingTeachers() {
    const section = $('pending-teachers-section');
    const host = $('pending-teachers-list');
    if (!section || !host) return;
    const pending = _teachersCache.filter(t => t.status === 'pending');
    section.style.display = pending.length ? '' : 'none';
    // new self-registrations (teacher ads): a red count on the Teachers tab, so they are not missed
    document.querySelectorAll('.atab[data-tab="teachers"], .abn-drawer-item[data-tab="teachers"]').forEach(tab => {
      let b = tab.querySelector('.pt-badge');
      if (!pending.length) { b?.remove(); return; }
      if (!b) { b = document.createElement('b'); b.className = 'pt-badge'; b.style.cssText = 'margin-left:6px;background:#ef4444;color:#fff;border-radius:10px;padding:0 7px;font-size:.72rem'; tab.appendChild(b); }
      b.textContent = String(pending.length);
      b.title = `${pending.length} नवीन शिक्षक नोंदणी — संपर्क करून approve करा`;
    });
    host.innerHTML = '';
    pending.forEach(t => {
      const row = document.createElement('div');
      row.className = 'batch-admin-item';
      row.innerHTML = `
        <div class="student-card-info">
          <div class="batch-admin-name">${_escHtml(t.name)} <small>(${_escHtml(t.teacher_code)})</small></div>
          <div class="student-meta-row">
            <span>${_escHtml(t.mobile || '')}</span>
            <span><b>${t.partner_type === 'youtube' ? 'YouTube partner' : 'School / institute teacher'}</b></span>
            ${t.partner_type === 'youtube'
              ? `<span>${_escHtml(t.channel_name || '')} - <a href="${_escHtml(t.channel_url || '#')}" target="_blank" rel="noopener">open channel</a></span>`
              : `<span>${_escHtml(t.institute_name || 'No institute given')}</span>`}
            <span>${t.commission_enabled && t.commission_value ? `🎁 सूट ${t.commission_mode === 'percent' ? `${t.commission_value}%` : `₹${t.commission_value}`}` : 'सूट नाही'}</span>
            <span>${t.created_at ? _escHtml(new Date(t.created_at).toLocaleDateString()) : ''}</span>
            <span>${t.terms_accepted_at ? 'Terms accepted' : 'Terms not recorded'}</span>
            ${t.contact_pref ? `<span><b>${t.contact_pref === 'call' ? '📞 Call करा असं सांगितलं' : '💬 WhatsApp करा असं सांगितलं'}</b></span>` : ''}
            ${t.signup_ad ? `<span>Ad: ${_escHtml(t.signup_ad)}</span>` : ''}
          </div>
        </div>
        <div class="chapter-admin-actions">
          <label style="font-size:0.75rem">Valid until <input type="date" class="admin-input pt-validity" style="max-width:150px" /></label>
          <a class="admin-btn-secondary" href="${_teacherWhatsAppUrl(t)}" target="_blank" rel="noopener">WhatsApp</a>
          ${t.mobile ? `<a class="admin-btn-secondary" href="tel:+91${_escHtml(String(t.mobile).replace(/\D/g, '').slice(-10))}">📞 Call</a>` : ''}
          <button class="admin-btn-primary" data-approve type="button">Approve</button>
          <button class="admin-btn-danger" data-reject type="button">Reject</button>
        </div>`;
      row.querySelector('[data-approve]').addEventListener('click', async () => {
        try {
          const validity = row.querySelector('.pt-validity')?.value || '';
          await API.updateTeacher(t.id, { status: 'active', validity_until: validity });
          APP.toast(`${t.name} approved. Send them the WhatsApp message with their code.`, 'success');
          await _loadTeachersAdmin();
        } catch (err) {
          APP.toast(err.message || 'Could not approve', 'error');
        }
      });
      row.querySelector('[data-reject]').addEventListener('click', async () => {
        if (!await APP.confirmAsync(`Reject and delete the registration of "${t.name}"?`)) return;
        try {
          await API.deleteTeacher(t.id);
          APP.toast('Registration rejected', 'success');
          await _loadTeachersAdmin();
        } catch (err) {
          APP.toast(err.message || 'Could not reject', 'error');
        }
      });
      host.appendChild(row);
    });
  }

  // ── Teacher Paper Builder quota (defaults + teacher x batch table) ─────────
  async function _loadPaperQuota() {
    const table = $('pq-table');
    if (!table) return;
    table.innerHTML = '<p class="empty-hint">Loading...</p>';
    try {
      const { config, rows } = await API.fetchPaperQuotas();
      if ($('pq-free') && document.activeElement !== $('pq-free')) $('pq-free').value = config.free_papers ?? '';
      if ($('pq-need') && document.activeElement !== $('pq-need')) $('pq-need').value = config.unlock_paid_students ?? '';

      if (!rows.length) {
        table.innerHTML = '<p class="empty-hint">No teacher has students linked to a batch yet.</p>';
        return;
      }
      table.innerHTML = '';
      rows.forEach(r => {
        const isStar = r.batch === '*';
        let badge;
        if (r.override === 'unlimited') badge = '🔓 Unlimited (admin)';
        else if (r.unlimited) badge = '🔓 Unlimited (paid students)';
        else if (r.allowed === false) badge = '⚠️ Limit reached';
        else badge = '✅ Active';
        const detail = isStar
          ? 'All batches'
          : `Papers ${r.used}/${r.limit} · Paid ${r.paid}/${r.need}${r.override === 'custom' ? ' · ✏️ custom numbers' : ''}`;

        const item = document.createElement('div');
        item.className = 'batch-admin-item';
        item.innerHTML = `
          <div class="student-card-info">
            <div class="batch-admin-name">${_escHtml(r.teacher_name || '')} <small>(${_escHtml(r.teacher_code || '')})</small></div>
            <div class="student-meta-row"><span>${_escHtml(isStar ? 'All batches' : r.batch)}</span><span>${_escHtml(detail)}</span><span>${badge}</span></div>
          </div>
          <div class="chapter-admin-actions">
            ${r.override === 'unlimited' ? '' : '<button class="admin-btn-secondary" data-act="unlimited">🔓 Unlimited</button>'}
            ${isStar ? '' : '<button class="admin-btn-secondary" data-act="custom">✏️ Numbers</button>'}
            ${r.override ? '<button class="admin-btn-secondary" data-act="default">↩️ Default</button>' : ''}
          </div>`;
        item.querySelectorAll('[data-act]').forEach(btn => {
          btn.addEventListener('click', () => _setPaperOverride(r, btn.dataset.act));
        });
        table.appendChild(item);
      });
    } catch (err) {
      table.innerHTML = `<p class="empty-hint">${_escHtml(err.message || 'Could not load quotas')}</p>`;
    }
  }

  async function _setPaperOverride(row, act) {
    try {
      const payload = { batch: row.batch, mode: act };
      if (act === 'custom') {
        const free = await APP.promptAsync(`${row.teacher_name} — ${row.batch}: how many free papers? (currently ${row.limit})`, 'text', String(row.limit ?? ''));
        if (free === null || free === undefined) return;
        const need = await APP.promptAsync(`How many paid students to unlock? (currently ${row.need})`, 'text', String(row.need ?? ''));
        if (need === null || need === undefined) return;
        payload.free_papers = Number(free);
        payload.unlock_paid_students = Number(need);
      }
      await API.setTeacherPaperOverride(row.teacher_id, payload);
      APP.toast('✅ Saved', 'success');
      await _loadPaperQuota();
    } catch (err) {
      APP.toast(`Failed: ${err.message}`, 'error');
    }
  }

  async function _savePaperQuotaConfig() {
    try {
      await API.setPaperQuotaConfig({
        free_papers: Number($('pq-free')?.value),
        unlock_paid_students: Number($('pq-need')?.value),
      });
      APP.toast('✅ Numbers saved', 'success');
      await _loadPaperQuota();
    } catch (err) {
      APP.toast(`Failed: ${err.message}`, 'error');
    }
  }

  function _showTeacherCredsModal(code, pin, students) {
    const modal = $('teacher-creds-modal');
    if (!modal) return;
    document.getElementById('teacher-creds-code').textContent    = code;
    document.getElementById('teacher-creds-pin').textContent     = pin;
    document.getElementById('teacher-creds-students').textContent = students.join(', ') || '—';
    modal.classList.remove('hidden');
    const msg = `👩‍🏫 TeachingBoard Teacher Login\nCode: ${code}\nPIN: ${pin}\nStudents: ${students.join(', ')}`;
    $('btn-copy-teacher-creds').onclick = () => { navigator.clipboard?.writeText(msg).catch(() => {}); APP.toast('Copied!', 'success'); };
    $('btn-wa-teacher-creds').onclick = () => window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    $('btn-close-teacher-creds').onclick = () => modal.classList.add('hidden');
  }

  // ── Assign unassigned students (checklist picker) ─────────────────────────

  let _unassignedStudentsCache = [];
  let _unassignedSearchTimer = null;

  function _renderUnassignedList(filter = '') {
    const box = $('pick-unassigned-list');
    if (!box) return;
    const q = filter.trim().toLowerCase();
    const items = _unassignedStudentsCache.filter(s =>
      !q || s.name.toLowerCase().includes(q) || s.student_code.toLowerCase().includes(q)
    );
    if (!items.length) {
      box.innerHTML = `<p class="empty-hint">${_unassignedStudentsCache.length ? 'No match' : 'सर्व students आधीच कोणत्या ना कोणत्या teacher ला assign झाले आहेत 🎉'}</p>`;
      return;
    }
    box.innerHTML = items.map(s => `
      <label class="admin-list-item" style="display:flex;align-items:center;gap:10px;cursor:pointer">
        <input type="checkbox" class="pick-unassigned-cb" value="${_escHtml(s.student_code)}" style="width:18px;height:18px" />
        <span><strong>${_escHtml(s.name)}</strong> — ${_escHtml(s.student_code)}</span>
      </label>
    `).join('');
  }

  async function _openPickUnassignedModal() {
    const modal = $('pick-unassigned-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    const box = $('pick-unassigned-list');
    if (box) box.innerHTML = '<p class="empty-hint">Loading...</p>';
    try {
      _unassignedStudentsCache = await API.fetchUnassignedStudents();
      _renderUnassignedList($('pick-unassigned-search')?.value || '');
    } catch (err) {
      if (box) box.innerHTML = `<p class="empty-hint">${_escHtml(err.message || 'Could not load students')}</p>`;
    }
  }

  function _closePickUnassignedModal() {
    $('pick-unassigned-modal')?.classList.add('hidden');
  }

  async function _assignSelectedUnassigned() {
    const selected = Array.from(document.querySelectorAll('.pick-unassigned-cb:checked')).map(cb => cb.value);
    if (!selected.length) { APP.toast('कोणीही निवडलेलं नाही', 'error'); return; }

    const teacherId = String($('teacher-edit-id')?.value || '').trim();
    const textarea = $('teacher-assigned-students');
    const existingCodes = String(textarea?.value || '').split(/[\s,]+/).map(s => s.trim().toUpperCase()).filter(Boolean);
    const merged = [...new Set([...existingCodes, ...selected])];

    if (teacherId) {
      // Editing an existing teacher — assign immediately.
      try {
        await API.updateTeacher(teacherId, { assigned_students: merged });
        APP.toast(`${selected.length} student(s) assigned`, 'success');
        _closePickUnassignedModal();
        await _loadTeachersAdmin();
        if (textarea) textarea.value = merged.join(', ');
      } catch (err) {
        APP.toast(err.message || 'Assign failed', 'error');
      }
    } else {
      // New teacher not saved yet — just populate the textarea; actual
      // assignment happens when "Save Teacher" is clicked.
      if (textarea) textarea.value = merged.join(', ');
      APP.toast(`${selected.length} student(s) added — click "Save Teacher" to confirm`, 'info');
      _closePickUnassignedModal();
    }
  }

  async function _saveTeacherAccount() {
    try {
      const teacherId = String($('teacher-edit-id')?.value || '').trim();
      const name      = String($('teacher-name')?.value || '').trim();
      const code      = String($('teacher-code')?.value || '').trim().toUpperCase();
      const pin       = String($('teacher-pin')?.value || '').trim();
      const mobile    = String($('teacher-mobile')?.value || '').trim();
      const rawStudents = String($('teacher-assigned-students')?.value || '').split(/[\s,]+/).map(s => s.trim().toUpperCase()).filter(Boolean);

      if (!name) { APP.toast('Name is required', 'error'); return; }
      if (!_validMobile(mobile)) { APP.toast('A valid 10-digit mobile number is required (starting with 6-9)', 'error'); return; }

      const payload = {
        name,
        mobile,
        assigned_students: rawStudents,
        institute_name: String($('teacher-institute')?.value || '').trim(),
        board_papers_allowed: !!$('teacher-board-papers')?.checked,
        partner_type: String($('teacher-partner-type')?.value || ''),
        commission_enabled: !!$('teacher-comm-on')?.checked,
        commission_mode: String($('teacher-comm-mode')?.value || 'flat'),
        commission_value: Number($('teacher-comm-value')?.value || 0),
        commission_first_payment_only: !!$('teacher-comm-first')?.checked,
        validity_until: String($('teacher-validity')?.value || '').trim(),
        bulk_discount_percent: String($('teacher-bulk-discount')?.value || '').trim(),
        status: String($('teacher-status')?.value || 'active'),
      };
      if (code)  payload.teacher_code = code;
      if (pin) {
        if (!/^\d{4}$/.test(pin)) { APP.toast('PIN must be 4 digits', 'error'); return; }
        payload.pin = pin;
      }

      if (teacherId) {
        await API.updateTeacher(teacherId, payload);
        APP.toast('Teacher updated', 'success');
      } else {
        if (!pin) { APP.toast('PIN is required for new teacher', 'error'); return; }
        const result = await API.createTeacher(payload);
        const created = result?.data || {};
        _showTeacherCredsModal(created.teacher_code || code, result?.pin || pin, rawStudents);
      }
      _resetTeacherForm();
      await _loadTeachersAdmin();
    } catch (err) {
      APP.toast(err.message || 'Could not save teacher', 'error');
    }
  }

  // ════════════════════════
  // PARENT MANAGEMENT
  // ════════════════════════

  let _parentsCache = [];
  let _parentSearchTimer = null;

  function _autoParentCode(name) {
    const prefix = String(name || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 2) || 'PA';
    return 'P' + prefix + String(Math.floor(100 + Math.random() * 900));
  }

  function _resetParentForm() {
    _setValue('parent-edit-id', '');
    _setValue('parent-name', '');
    _setValue('parent-code', '');
    _setValue('parent-mobile', '');
    _setValue('parent-pin', '');
    _setValue('parent-children', '');
  }

  function _renderParentList(search = '') {
    const list = $('parent-admin-list');
    if (!list) return;
    const q = search.trim().toLowerCase();
    const filtered = q
      ? _parentsCache.filter(p =>
          (p.name || '').toLowerCase().includes(q) ||
          (p.parent_code || '').toLowerCase().includes(q)
        )
      : _parentsCache;

    if (!filtered.length) {
      list.innerHTML = '<p class="empty-hint">No parents found</p>';
      return;
    }

    list.innerHTML = filtered.map(p => {
      const childCount = Array.isArray(p.children) ? p.children.length : 0;
      return `<div class="student-row" data-id="${_escHtml(p.id)}">
        <div class="student-row-main">
          <span class="student-row-code">${_escHtml(p.parent_code || '—')}</span>
          <span class="student-row-name">${_escHtml(p.name)}</span>
          <span class="student-status-badge active">${childCount} children</span>
        </div>
        <div class="student-row-actions">
          <button class="admin-btn-secondary" data-parent-edit="${_escHtml(p.id)}">Edit</button>
          <button class="admin-btn-danger" data-parent-delete="${_escHtml(p.id)}">Delete</button>
        </div>
      </div>`;
    }).join('');

    list.querySelectorAll('[data-parent-edit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = _parentsCache.find(x => x.id === btn.dataset.parentEdit);
        if (!p) return;
        _setValue('parent-edit-id', p.id);
        _setValue('parent-name', p.name);
        _setValue('parent-code', p.parent_code || '');
        _setValue('parent-mobile', p.mobile || '');
        _setValue('parent-children', (p.children || []).join(', '));
        $('atab-parents')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    list.querySelectorAll('[data-parent-delete]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const p = _parentsCache.find(x => x.id === btn.dataset.parentDelete);
        if (!p) return;
        if (!await APP.confirmAsync(`Delete parent "${p.name}"?`)) return;
        try {
          await API.deleteParent(p.id);
          APP.toast('Parent deleted', 'success');
          await _loadParentsAdmin();
        } catch (err) {
          APP.toast(err.message || 'Could not delete parent', 'error');
        }
      });
    });
  }

  async function _loadParentsAdmin() {
    const list = $('parent-admin-list');
    if (!list) return;
    list.innerHTML = '<p class="empty-hint">Loading...</p>';
    try {
      _parentsCache = await API.fetchParents();
      _renderParentList($('parent-search')?.value || '');
    } catch (err) {
      list.innerHTML = `<p class="empty-hint">${_escHtml(err.message || 'Could not load parents')}</p>`;
    }
  }

  function _showParentCredsModal(code, pin, children) {
    const modal = $('parent-creds-modal');
    if (!modal) return;
    document.getElementById('parent-creds-code').textContent    = code;
    document.getElementById('parent-creds-pin').textContent     = pin;
    document.getElementById('parent-creds-children').textContent = children.join(', ') || '—';
    modal.classList.remove('hidden');
    const msg = `👨‍👩‍👧 TeachingBoard Parent Login\nCode: ${code}\nPIN: ${pin}\nChildren: ${children.join(', ')}`;
    $('btn-copy-parent-creds').onclick = () => { navigator.clipboard?.writeText(msg).catch(() => {}); APP.toast('Copied!', 'success'); };
    $('btn-wa-parent-creds').onclick = () => window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    $('btn-close-parent-creds').onclick = () => modal.classList.add('hidden');
  }

  async function _saveParentAccount() {
    try {
      const parentId = String($('parent-edit-id')?.value || '').trim();
      const name     = String($('parent-name')?.value || '').trim();
      const code     = String($('parent-code')?.value || '').trim().toUpperCase();
      const pin      = String($('parent-pin')?.value || '').trim();
      const mobile   = String($('parent-mobile')?.value || '').trim();
      const rawChildren = String($('parent-children')?.value || '').split(/[\s,]+/).map(s => s.trim().toUpperCase()).filter(Boolean);

      if (!name) { APP.toast('Name is required', 'error'); return; }

      const payload = { name, mobile, children: rawChildren };
      if (code)  payload.parent_code = code;
      if (pin) {
        if (!/^\d{4}$/.test(pin)) { APP.toast('PIN must be 4 digits', 'error'); return; }
        payload.pin = pin;
      }

      if (parentId) {
        await API.updateParent(parentId, payload);
        APP.toast('Parent updated', 'success');
      } else {
        if (!pin) { APP.toast('PIN is required for new parent', 'error'); return; }
        const result = await API.createParent(payload);
        const created = result?.data || {};
        _showParentCredsModal(created.parent_code || code, result?.pin || pin, rawChildren);
      }
      _resetParentForm();
      await _loadParentsAdmin();
    } catch (err) {
      APP.toast(err.message || 'Could not save parent', 'error');
    }
  }

  // ════════════════════════
  // APP VERSIONS
  // ════════════════════════

  let _versionsCache = [];

  async function _loadVersionsAdmin() {
    const listEl = $('version-list');
    if (!listEl) return;
    listEl.innerHTML = '<p class="empty-hint">Loading…</p>';
    try {
      _versionsCache = await API.fetchAllAppVersions();
      _renderVersionList();
    } catch (err) {
      listEl.innerHTML = `<p class="empty-hint">${String(err?.message || 'Failed to load versions')}</p>`;
    }
  }

  function _renderVersionList() {
    const listEl = $('version-list');
    if (!listEl) return;
    if (!_versionsCache.length) {
      listEl.innerHTML = '<p class="empty-hint">कोणतेही versions नाहीत. वर form भरा.</p>';
      return;
    }
    listEl.innerHTML = _versionsCache.map(v => {
      const badge = v.is_latest
        ? '<span class="ver-badge-latest">● LATEST</span>'
        : '';
      const date = v.created_at
        ? new Date(v.created_at).toLocaleDateString('mr-IN')
        : '';
      const platformLabel = { android: '🤖 Android', web: '🌐 Web', all: '📱 All' }[v.platform] || v.platform;
      return `<div class="student-card ver-card">
        <div class="student-card-main">
          <div class="student-card-name">v${_esc(v.version)} ${badge}</div>
          <div class="student-card-meta">${platformLabel} · ${date}</div>
          ${v.release_notes ? `<div class="student-card-meta ver-notes">${_esc(v.release_notes)}</div>` : ''}
          ${v.apk_url ? `<div class="student-card-meta"><a href="${_esc(v.apk_url)}" target="_blank" rel="noopener" class="ver-link">${/play\.google\.com/i.test(v.apk_url) ? '▶️ Play Store Link' : '🔗 APK Download URL'}</a></div>` : ''}
        </div>
        <div class="student-card-actions">
          ${!v.is_latest
            ? `<button class="admin-btn-secondary btn-activate-ver" data-id="${_esc(v.version_id)}">✓ Activate</button>`
            : ''}
          <button class="admin-btn-danger btn-delete-ver" data-id="${_esc(v.version_id)}">🗑️</button>
        </div>
      </div>`;
    }).join('');

    listEl.querySelectorAll('.btn-activate-ver').forEach(btn => {
      btn.addEventListener('click', () => _activateVersion(btn.dataset.id));
    });
    listEl.querySelectorAll('.btn-delete-ver').forEach(btn => {
      btn.addEventListener('click', () => _deleteVersion(btn.dataset.id));
    });
  }

  async function _saveVersion() {
    const version  = String($('ver-version')?.value  || '').trim();
    const apk_url  = String($('ver-apk-url')?.value  || '').trim();
    const notes    = String($('ver-notes')?.value     || '').trim();
    const platform = $('ver-platform')?.value || 'android';
    const activate = $('ver-activate')?.checked ?? true;

    if (!version) { APP.toast('Version number आवश्यक आहे (उदा. 1.2.0)', 'error'); return; }
    if (!/^\d+\.\d+\.\d+$/.test(version)) { APP.toast('Format: 1.2.0 असा असावा', 'error'); return; }
    if (apk_url && !/^https?:\/\/.+/.test(apk_url)) { APP.toast('APK URL https:// ने सुरू असावा', 'error'); return; }

    try {
      await API.createAppVersion({ version, apk_url, release_notes: notes, platform, activate });
      APP.toast(`v${version} added${activate ? ' and activated' : ''}`, 'success');
      if ($('ver-version'))  $('ver-version').value  = '';
      if ($('ver-apk-url'))  $('ver-apk-url').value  = '';
      if ($('ver-notes'))    $('ver-notes').value    = '';
      if ($('ver-activate')) $('ver-activate').checked = true;
      await _loadVersionsAdmin();
    } catch (err) {
      APP.toast(err.message || 'Version save failed', 'error');
    }
  }

  async function _fetchFromGitHub() {
    const btn = $('btn-fetch-github');
    if (btn) { btn.disabled = true; btn.textContent = '⏳ Fetching...'; }
    try {
      const REPO = 'nageshkumbhar113-blip/TeachingBoard-frontend';
      const res  = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
      const data = await res.json();

      const apkAsset = (data.assets || []).find(a => a.name.endsWith('.apk'));
      const version  = String(data.tag_name || '').replace(/^v/i, '').trim();
      const apkUrl   = apkAsset?.browser_download_url || '';
      const notes    = String(data.body || '').trim().slice(0, 500);

      if (!version) throw new Error('GitHub release tag सापडला नाही');

      if ($('ver-version'))  $('ver-version').value  = version;
      if ($('ver-apk-url'))  $('ver-apk-url').value  = apkUrl;
      if ($('ver-notes'))    $('ver-notes').value    = notes;
      if ($('ver-platform')) $('ver-platform').value = 'android';

      const sizeKb = apkAsset ? Math.round(apkAsset.size / 1024) : 0;
      APP.toast(`v${version} fetch झाले${sizeKb ? ` (${sizeKb} KB)` : ''} — खाली Save करा`, 'success');
    } catch (err) {
      APP.toast('GitHub fetch failed: ' + (err.message || 'Unknown error'), 'error');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = '📦 GitHub वरून Fetch करा'; }
    }
  }

  async function _activateVersion(versionId) {
    if (!versionId) return;
    try {
      await API.activateAppVersion(versionId);
      APP.toast('Version activated — students ला update दिसेल', 'success');
      await _loadVersionsAdmin();
    } catch (err) {
      APP.toast(err.message || 'Activation failed', 'error');
    }
  }

  async function _deleteVersion(versionId) {
    if (!versionId) return;
    if (!await APP.confirmAsync('हे version delete करायचे आहे का?')) return;
    try {
      await API.deleteAppVersion(versionId);
      APP.toast('Version deleted', 'success');
      await _loadVersionsAdmin();
    } catch (err) {
      APP.toast(err.message || 'Delete failed', 'error');
    }
  }

  function _esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // Compress image file using Canvas API → returns base64 WebP data URL
  // maxW/maxH: max dimensions; quality: 0-1 WebP quality
  function _compressImage(file, maxW, maxH, quality) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('File read failed'));
      reader.onload = ev => {
        const img = new Image();
        img.onerror = () => reject(new Error('Image decode failed'));
        img.onload = () => {
          let { width: w, height: h } = img;
          if (w > maxW || h > maxH) {
            const ratio = Math.min(maxW / w, maxH / h);
            w = Math.round(w * ratio);
            h = Math.round(h * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width  = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          // Try WebP; fall back to JPEG if browser doesn't support WebP output
          let dataUrl = canvas.toDataURL('image/webp', quality);
          if (!dataUrl.startsWith('data:image/webp')) {
            dataUrl = canvas.toDataURL('image/jpeg', quality);
          }
          resolve(dataUrl);
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function _loadSettings() {
    _setValue('default-timer', await DB.getSetting('timer', '30'));
    _setValue('default-theme', await DB.getSetting('admin_theme', 'theme-light'));
    if ($('setting-shuffle')) $('setting-shuffle').checked = await DB.getSetting('shuffle', false);
    _setValue('api-url', await DB.getSetting('api_url', API.DEFAULT_API_URL));
    window.ADMIN_SECURITY?.mount($('admin-security'));   // 🔐 PIN, Authenticator, devices, log (adminSecurity.js)
  }

  // (the admin PIN is changed in Settings › 🔐 Admin सुरक्षा — on the server; adminSecurity.js)

  // ════════════════════════
  // INIT
  // ════════════════════════
  // SYNC STATUS BAR
  // ════════════════════════

  function _formatLastSync(ts) {
    if (!ts) return '';
    const mins = Math.round((Date.now() - ts) / 60000);
    if (mins < 1)  return ' · just now';
    if (mins < 60) return ` · ${mins}m ago`;
    const hrs = Math.round(mins / 60);
    return ` · ${hrs}h ago`;
  }

  function _renderSyncStatus({ pending = 0, failed = 0, syncing = false, online = true, lastSync = 0, locked = false } = {}) {
    const bar      = $('sync-status-bar');
    const iconEl   = $('sync-status-icon');
    const textEl   = $('sync-status-text');
    const retryBtn = $('sync-retry-btn');
    if (!bar) return;

    bar.classList.remove('sync-all-synced', 'sync-pending', 'sync-syncing', 'sync-failed', 'sync-offline');

    let icon, text, cls, showRetry = false;

    if (!online) {
      cls = 'sync-offline'; icon = '⚪'; text = 'Offline — changes queued';
    } else if (syncing) {
      cls = 'sync-syncing'; icon = '🔄'; text = 'Syncing…';
    } else if (failed > 0) {
      cls = 'sync-failed'; icon = '🔴';
      text = `${failed} item${failed > 1 ? 's' : ''} failed to sync`;
      showRetry = true;
    } else if (pending > 0) {
      cls = 'sync-pending'; icon = '🟡';
      text = `${pending} item${pending > 1 ? 's' : ''} pending sync`;
      showRetry = true;
    } else {
      cls = 'sync-all-synced'; icon = '🟢';
      text = 'All synced' + _formatLastSync(lastSync);
    }

    bar.classList.add(cls);
    if (iconEl) iconEl.textContent = icon;
    if (textEl) textEl.textContent = text;
    if (retryBtn) retryBtn.classList.toggle('hidden', !showRetry);

    // Disable publish button while sync is in progress to prevent double-publish
    const publishBtn = document.getElementById('tb-publish');
    if (publishBtn) publishBtn.disabled = locked;
  }

  // ════════════════════════

  function init() {
    _initPinInputs();
    _initTabs();

    // Overlay / close
    $('admin-close')?.addEventListener('click', close);
    $('admin-overlay')?.addEventListener('click', e => {
      if (e.target === $('admin-overlay')) close();
    });
    $('qedit-overlay')?.addEventListener('click', e => {
      if (e.target === $('qedit-overlay')) $('qedit-overlay')?.classList.add('hidden');
    });
    $('word-edit-overlay')?.addEventListener('click', e => {
      if (e.target === $('word-edit-overlay')) $('word-edit-overlay')?.classList.add('hidden');
    });

    _initWordsTab();
    _initClassAnalytics();

    // Question editor
    $('btn-add-question')?.addEventListener('click', () => _openQEditor());
    $('qedit-close')?.addEventListener('click', () => $('qedit-overlay')?.classList.add('hidden'));
    $('qedit-form')?.addEventListener('submit', _saveQEditor);
    $('btn-qe-delete')?.addEventListener('click', _deleteCurrentQ);
    $('qe-type')?.addEventListener('change', _updateQETypeView);
    // Live preview — delegation on form catches all input/change inside it
    $('qedit-form')?.addEventListener('input',  _updateQEPreview);
    $('qedit-form')?.addEventListener('change', _updateQEPreview);
    $('qe-batch')?.addEventListener('change', () => _refreshFormHierarchy({
      batchId: 'qe-batch',
      subjectId: 'qe-subject',
      chapterId: 'qe-chapter',
    }));
    $('qe-subject')?.addEventListener('change', () => _refreshFormHierarchy({
      batchId: 'qe-batch',
      subjectId: 'qe-subject',
      chapterId: 'qe-chapter',
      subjectValue: $('qe-subject')?.value || '',
    }));

    // Question filters
    ['admin-batch-filter','admin-subject-filter','admin-chapter-filter'].forEach(id => {
      $(id)?.addEventListener('change', () => loadQuestionBank({ resetLimit: true }));
    });
    $('admin-search-filter')?.addEventListener('input', () => {
      clearTimeout(_questionSearchTimer);
      _questionSearchTimer = setTimeout(() => loadQuestionBank({ resetLimit: true }), 160);
    });
    $('btn-q-bank-more')?.addEventListener('click', () => {
      _questionBankLimit += QUESTION_BANK_PAGE_SIZE;
      loadQuestionBank();
    });

    // Lesson editor
    $('btn-save-lesson')?.addEventListener('click', _saveLessonItem);
    $('btn-cancel-lesson')?.addEventListener('click', _resetLessonEditor);

    // CSV drop zone
    const dropZone = $('csv-drop-zone');
    dropZone?.addEventListener('dragover', e => { e.preventDefault(); dropZone.classList.add('drag-over'); });
    dropZone?.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
    dropZone?.addEventListener('drop', e => {
      e.preventDefault(); dropZone.classList.remove('drag-over');
      if (e.dataTransfer.files[0]) $('csv-file-input').files = e.dataTransfer.files;
    });

    // Import / export
    $('import-batch')?.addEventListener('change', () => _refreshFormHierarchy({
      batchId: 'import-batch',
      subjectId: 'import-subject',
      chapterId: 'import-chapter',
    }));
    $('import-subject')?.addEventListener('change', () => _refreshFormHierarchy({
      batchId: 'import-batch',
      subjectId: 'import-subject',
      chapterId: 'import-chapter',
      subjectValue: $('import-subject')?.value || '',
    }));
    $('bulk-batch')?.addEventListener('change', () => _refreshFormHierarchy({
      batchId: 'bulk-batch',
      subjectId: 'bulk-subject',
      chapterId: 'bulk-chapter',
    }));
    $('bulk-subject')?.addEventListener('change', () => _refreshFormHierarchy({
      batchId: 'bulk-batch',
      subjectId: 'bulk-subject',
      chapterId: 'bulk-chapter',
      subjectValue: $('bulk-subject')?.value || '',
    }));
    $('btn-sample-csv')?.addEventListener('click', _downloadSampleCSV);
    $('btn-copy-prompt')?.addEventListener('click', _copyAIPrompt);
    $('btn-bulk-import')?.addEventListener('click', _bulkImport);
    $('btn-csv-import')?.addEventListener('click', _importCSV);
    $('btn-zip-import')?.addEventListener('click', _importZIP);
    $('btn-export-zip')?.addEventListener('click', _exportZIP);
    $('btn-export-pdf')?.addEventListener('click', async () => {
      const qs = await DB.getAllQuestions();
      PDF.exportQuestionPaper(qs, {});
    });
    $('btn-gdrive-backup')?.addEventListener('click', async () => {
      APP.toast('Google Drive integration — add gapi.js for full support', 'info');
      const payload = await DB.exportJSON();
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      await _downloadBlob(blob, `teachingboard_backup_${new Date().toISOString().slice(0,10)}.json`);
    });

    // Test portal
    $('btn-create-quiz')?.addEventListener('click', () => TEST_BUILDER.open());
    $('quiz-search')?.addEventListener('input', () => {
      clearTimeout(_quizSearchTimer);
      _quizSearchTimer = setTimeout(() => loadQuizList(), 200);
    });
    $('quiz-batch-filter')?.addEventListener('change', () => {
      const sub = $('quiz-subject-filter'); if (sub) sub.value = '';
      const ch  = $('quiz-chapter-filter'); if (ch)  ch.value  = '';
      loadQuizList();
    });
    $('quiz-subject-filter')?.addEventListener('change', () => {
      const ch = $('quiz-chapter-filter'); if (ch) ch.value = '';
      loadQuizList();
    });
    $('quiz-chapter-filter')?.addEventListener('change', () => loadQuizList());
    $('quiz-status-filter')?.addEventListener('change',  () => loadQuizList());

    // Batch
    $('btn-add-batch')?.addEventListener('click', () => _openBatchDetailsModal('create'));
    $('btn-save-batch-details')?.addEventListener('click', _saveBatchDetails);
    $('btn-close-batch-details')?.addEventListener('click', _closeBatchDetailsModal);
    _wireBatchDetailsCustomToggle('bd-board', 'bd-board-custom');
    _wireBatchDetailsCustomToggle('bd-medium', 'bd-medium-custom');
    _wireBatchDetailsCustomToggle('bd-standard', 'bd-standard-custom');
    $('btn-add-class-subject')?.addEventListener('click', _addBatchSubject);
    $('btn-add-subject-chapter')?.addEventListener('click', _addSubjectChapter);
    $('class-subject-batch')?.addEventListener('change', _loadSubjectAdmin);
    $('class-chapter-batch')?.addEventListener('change', async () => {
      await _refreshFormHierarchy({
        batchId: 'class-chapter-batch',
        subjectId: 'class-chapter-subject',
        chapterId: null,
      });
      await _loadChapterAdmin();
    });
    $('class-chapter-subject')?.addEventListener('change', _loadChapterAdmin);

    // Students
    $('btn-admin-refresh')?.addEventListener('click', _refresh);   // 🔄 the same tab after the reload
    $('btn-save-student')?.addEventListener('click', _saveStudentAccount);
    $('btn-reset-student')?.addEventListener('click', _resetStudentForm);
    // 💳 the plan box
    $('student-plan')?.addEventListener('change', e => { if (e.target.value !== 'custom') _setValue('student-expiry', _planExpiry(e.target.value)); _studentPlanPreview(); });
    $('student-discount')?.addEventListener('input', () => { if ($('student-amount')) delete $('student-amount').dataset.touched; _studentPlanPreview(); });
    $('student-amount')?.addEventListener('input', e => { e.target.dataset.touched = e.target.value === '' ? '' : '1'; if (!e.target.dataset.touched) delete e.target.dataset.touched; _studentPlanPreview(); });
    $('student-teacher')?.addEventListener('change', _studentPlanPreview);
    $('student-expiry')?.addEventListener('change', () => { if (_planOn() && $('student-plan')?.value !== 'free') { if (!['custom'].includes($('student-plan').value)) _setValue('student-plan', 'custom'); _studentPlanPreview(); } });
    $('student-batch-list')?.addEventListener('change', _studentPlanPreview);
    $('btn-student-renew')?.addEventListener('click', () => {
      $('student-plan-fields').hidden = false; $('btn-student-renew').hidden = true;
      _newPlanKey(); _setValue('student-expiry', _planExpiry('yearly')); _studentPlanPreview();
    });
    setTimeout(() => _studentPlanMode(null), 0);
    $('btn-refresh-students')?.addEventListener('click', _loadStudentsAdmin);
    $('btn-export-students-csv')?.addEventListener('click', _exportStudentsCSV);
    $('btn-export-leads-csv')?.addEventListener('click', _exportLeadsCSV);
    $('btn-refresh-dashboard')?.addEventListener('click', () => _loadDashboard());
    $('btn-gen-code')?.addEventListener('click', () => {
      const name = String($('student-name')?.value || '').trim();
      const code = _autoStudentCode(name, $('student-mobile')?.value);
      if ($('student-code')) { $('student-code').value = code; $('student-code').dataset.auto = '1'; }
    });
    // New student: code and PIN fill themselves from the name + mobile (still editable)
    const _autoFillStudent = () => {
      if (String($('student-edit-id')?.value || '').trim()) return; // editing an existing student
      const name = String($('student-name')?.value || '').trim();
      const mobile = String($('student-mobile')?.value || '').replace(/D/g, '');
      const codeEl = $('student-code');
      const pinEl = $('student-pin');
      if (name && mobile.length === 10) {
        if (codeEl && (!codeEl.value || codeEl.dataset.auto === '1')) { codeEl.value = _autoStudentCode(name, mobile); codeEl.dataset.auto = '1'; }
        if (pinEl && (!pinEl.value || pinEl.dataset.auto === '1')) { pinEl.value = mobile.slice(-4); pinEl.dataset.auto = '1'; pinEl.type = 'text'; }
      }
    };
    $('student-name')?.addEventListener('input', _autoFillStudent);
    $('student-mobile')?.addEventListener('input', _autoFillStudent);
    $('student-code')?.addEventListener('input', e => { e.target.dataset.auto = ''; });
    $('student-pin')?.addEventListener('input', e => { e.target.dataset.auto = ''; });
    $('btn-gen-pin')?.addEventListener('click', () => {
      const pin = _genPin();
      if ($('student-pin')) {
        $('student-pin').value = pin;
        $('student-pin').type = 'text';
      }
    });
    $('btn-toggle-pin')?.addEventListener('click', () => {
      const inp = $('student-pin');
      if (!inp) return;
      inp.type = inp.type === 'password' ? 'text' : 'password';
    });
    $('student-search')?.addEventListener('input', e => {
      clearTimeout(_studentSearchTimer);
      _studentSearchTimer = setTimeout(() => _renderStudentList(), 120);
    });
    ['student-course-filter', 'student-status-filter', 'student-plan-filter', 'student-device-filter'].forEach(id => $(id)?.addEventListener('change', () => {
      clearTimeout(_studentSearchTimer);
      _renderStudentList();
    }));
    $('btn-student-cleanup')?.addEventListener('click', () => _openCleanup(30));
    $('btn-student-deleted')?.addEventListener('click', () => _openDeleted());
    $('btn-student-dupes')?.addEventListener('click', () => _openDupes());
    $('btn-student-filters-clear')?.addEventListener('click', () => {
      ['student-search', 'student-course-filter', 'student-status-filter', 'student-plan-filter', 'student-device-filter'].forEach(id => { const el = $(id); if (el) el.value = ''; });
      _renderStudentList();
    });

    // Student drawer close
    $('student-action-overlay')?.addEventListener('click', _closeStudentDrawer);
    $('drawer-cancel-btn')?.addEventListener('click', _closeStudentDrawer);

    // Teachers
    $('btn-save-teacher')?.addEventListener('click', _saveTeacherAccount);
    $('btn-reset-teacher')?.addEventListener('click', _resetTeacherForm);
    $('btn-refresh-teachers')?.addEventListener('click', _loadTeachersAdmin);
    $('pq-refresh')?.addEventListener('click', _loadPaperQuota);
    $('pq-save-config')?.addEventListener('click', _savePaperQuotaConfig);
    $('btn-gen-teacher-code')?.addEventListener('click', () => {
      const name = String($('teacher-name')?.value || '').trim();
      if ($('teacher-code')) $('teacher-code').value = _autoTeacherCode(name);
    });
    $('btn-gen-teacher-pin')?.addEventListener('click', () => {
      const pin = _genPin();
      if ($('teacher-pin')) { $('teacher-pin').value = pin; $('teacher-pin').type = 'text'; }
    });
    $('teacher-search')?.addEventListener('input', e => {
      clearTimeout(_teacherSearchTimer);
      _teacherSearchTimer = setTimeout(() => _renderTeacherList(e.target.value), 120);
    });
    $('btn-pick-unassigned-students')?.addEventListener('click', _openPickUnassignedModal);
    $('btn-close-pick-unassigned')?.addEventListener('click', _closePickUnassignedModal);
    $('btn-assign-unassigned')?.addEventListener('click', _assignSelectedUnassigned);
    $('pick-unassigned-search')?.addEventListener('input', e => {
      clearTimeout(_unassignedSearchTimer);
      _unassignedSearchTimer = setTimeout(() => _renderUnassignedList(e.target.value), 120);
    });

    // Parents
    $('btn-save-parent')?.addEventListener('click', _saveParentAccount);
    $('btn-reset-parent')?.addEventListener('click', _resetParentForm);
    $('btn-refresh-parents')?.addEventListener('click', _loadParentsAdmin);
    $('btn-gen-parent-code')?.addEventListener('click', () => {
      const name = String($('parent-name')?.value || '').trim();
      if ($('parent-code')) $('parent-code').value = _autoParentCode(name);
    });
    $('btn-gen-parent-pin')?.addEventListener('click', () => {
      const pin = _genPin();
      if ($('parent-pin')) { $('parent-pin').value = pin; $('parent-pin').type = 'text'; }
    });
    $('parent-search')?.addEventListener('input', e => {
      clearTimeout(_parentSearchTimer);
      _parentSearchTimer = setTimeout(() => _renderParentList(e.target.value), 120);
    });

    // App Versions
    $('btn-save-version')?.addEventListener('click', _saveVersion);
    $('btn-refresh-versions')?.addEventListener('click', _loadVersionsAdmin);
    $('btn-fetch-github')?.addEventListener('click', _fetchFromGitHub);

    // Sync
    _renderFreeLink();
    $('btn-gl-refresh')?.addEventListener('click', _loadGuestFunnel);
    $('btn-ex-add')?.addEventListener('click', _addExamDate);
    $('btn-of-save')?.addEventListener('click', () => _saveOfferSettings());
    $('btn-of-stop')?.addEventListener('click', async () => {
      if (window.UI?.confirmAsync && !(await UI.confirmAsync('सगळ्या कुटुंबांच्या चालू सूट (free test नंतरच्या आणि Team च्या) आत्ताच थांबवायच्या? हे परत करता येणार नाही.'))) return;
      _saveOfferSettings({ stop_all: true });
    });
    $('offer-settings')?.addEventListener('input', () => _offerPreview());
    $('offer-settings')?.addEventListener('change', () => _offerPreview());
    $('btn-wk-save')?.addEventListener('click', _saveWeekly);
    $('btn-wk-new')?.addEventListener('click', () => _fillWeeklyForm(null));
    $('wk-batch')?.addEventListener('change', () => { _wkPapers = _wkPapers.map(p => ({ ...p, parts: [] })); _loadWeeklySubjects(); });
    document.querySelectorAll('input[name="wk-mode"]').forEach(r => r.addEventListener('change', _wkShowMode));
    document.querySelectorAll('input[name="wk-kind"]').forEach(r => r.addEventListener('change', () => {
      if (_wkKind() === 'daily' && $('wk-title').value === 'महा-Test') { $('wk-title').value = 'Paper Practice'; $('wk-open').value = 'paid'; $('wk-top').value = '3'; }
      _wkShowMode();
    }));
    $('wk-slots')?.addEventListener('input', _wkSlotEvent);
    $('wk-slots')?.addEventListener('click', e => { if (e.target.closest('button')) _wkSlotEvent({ target: e.target.closest('button') }); });
    $('btn-wk-pattern')?.addEventListener('click', _wkApplyPattern);
    $('wk-bank')?.addEventListener('change', e => { if (e.target.classList.contains('wk-gen-n')) _wkGenN[e.target.dataset.i] = Number(e.target.value); });
    $('wk-bank')?.addEventListener('click', e => { const b = e.target.closest('[data-a="genfill"]'); if (b) _wkGenFill(Number(b.dataset.i)); });
    _wkFillPatternList();
    $('wk-papers')?.addEventListener('input', _wkPaperEvent);
    $('wk-papers')?.addEventListener('change', _wkPaperEvent);
    $('wk-papers')?.addEventListener('click', e => { if (e.target.closest('button')) _wkPaperEvent({ target: e.target.closest('button'), type: 'click' }); });
    $('wk-source')?.addEventListener('change', _loadWeeklySubjects);
    document.querySelectorAll('.wk-type').forEach(c => c.addEventListener('change', _loadWeeklySubjects));
    $('gl-days')?.addEventListener('change', _loadGuestFunnel);
    $('gl-status')?.addEventListener('change', _loadGuestFunnel);
    _renderQuickLinks();
    $('btn-share-url-qr')?.addEventListener('click', _generateServerUrlQR);
    $('btn-gen-qr')?.addEventListener('click', _generateQR);
    $('btn-api-sync')?.addEventListener('click', () => SYNC.deltaSync($('api-url').value));

    // Sync status bar
    _renderSyncStatus(SYNC.getSyncStatus());
    SYNC.onSyncStatusChange(_renderSyncStatus);
    $('sync-retry-btn')?.addEventListener('click', () => SYNC.retryQueue());

    // Settings
    $('default-timer')?.addEventListener('change', e => DB.setSetting('timer', e.target.value));
    $('default-theme')?.addEventListener('change', e => {
      APP.setTheme(e.target.value);
      DB.setSetting('admin_theme', e.target.value);
    });
    $('setting-shuffle')?.addEventListener('change', e => DB.setSetting('shuffle', e.target.checked));
    $('btn-reset-data')?.addEventListener('click', async () => {
      if (await APP.confirmAsync(I18N.t('reset.confirm'))) {
        await DB.resetAll();
        APP.toast('✅ Data reset complete', 'info');
        APP.refreshHome();
        await _loadAdminContent();
      }
    });
  }

  // ════════════════════════
  // WORDS / VOCABULARY
  // ════════════════════════

  let _wordsSkip = 0;
  const _wordsLimit = 50;
  let _wordsTotal   = 0;
  let _bulkPreviewData = [];

  async function _loadWordBank() {
    const batch   = $('words-filter-batch')?.value || '';
    const subject = $('words-filter-subject')?.value || '';
    const search  = $('words-search')?.value || '';
    const tbody   = $('words-table-body');
    const pagination = $('words-pagination');
    if (!tbody) return;

    try {
      const res = await API.fetchAdminWords({ batch, subject, search, skip: _wordsSkip, limit: _wordsLimit });
      _wordsTotal = res.total || 0;
      const words = res.data || [];

      tbody.innerHTML = '';
      const selectAll = $('words-select-all');
      if (selectAll) selectAll.checked = false;
      _updateWordsBulkBar();
      if (!words.length) {
        tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:20px;color:var(--text2)">No words found</td></tr>`;
      } else {
        words.forEach(w => {
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td style="padding:4px 8px"><input type="checkbox" class="words-row-cb" data-wid="${_esc(w.word_id)}" style="cursor:pointer;width:16px;height:16px"></td>
            <td class="words-seq">${w.seq_num}</td>
            <td class="words-word-cell">${_esc(w.word)}</td>
            <td class="words-meaning-cell">${_esc(w.meaning_mr)}</td>
            <td class="words-meaning-cell">${_esc(w.meaning_en)}</td>
            <td class="words-phonics-cell">${_esc(w.phonics)}</td>
            <td><span class="words-diff-badge words-diff-${w.difficulty}">${w.difficulty}</span></td>
            <td class="words-addedby-badge">${w.added_by}</td>
            <td class="words-actions">
              <button class="admin-btn-secondary words-btn-edit"
                data-wid="${_esc(w.word_id)}"
                data-emoji="${_esc(w.emoji || '')}"
                data-image-url="${_esc(w.image_url || '')}"
                data-visual-type="${_esc(w.visual_type || 'word')}">Edit</button>
              <button class="admin-btn-secondary words-btn-delete" data-wid="${_esc(w.word_id)}" data-wname="${_esc(w.word)}">Del</button>
            </td>`;
          tbody.appendChild(tr);
        });
      }

      if (pagination) {
        const page = Math.floor(_wordsSkip / _wordsLimit) + 1;
        const pages = Math.ceil(_wordsTotal / _wordsLimit) || 1;
        pagination.innerHTML = `
          <button class="admin-btn-secondary" id="words-prev" ${_wordsSkip === 0 ? 'disabled' : ''}>&#8249;</button>
          <span>Page ${page} / ${pages} &nbsp;(${_wordsTotal} words)</span>
          <button class="admin-btn-secondary" id="words-next" ${_wordsSkip + _wordsLimit >= _wordsTotal ? 'disabled' : ''}>&#8250;</button>`;
        $('words-prev')?.addEventListener('click', () => { _wordsSkip = Math.max(0, _wordsSkip - _wordsLimit); _loadWordBank(); });
        $('words-next')?.addEventListener('click', () => { _wordsSkip += _wordsLimit; _loadWordBank(); });
      }

      // Test info bar — show how many tests are ready for this batch+subject
      _updateTestInfoBar(batch, subject, _wordsTotal);

    } catch (err) {
      if (tbody) tbody.innerHTML = `<tr><td colspan="9" style="color:#f87171;padding:12px">${_esc(err.message)}</td></tr>`;
    }
  }

  function _updateTestInfoBar(batch, subject, total) {
    const bar     = $('words-test-info-bar');
    const text    = $('words-test-info-text');
    const btn     = $('btn-words-test-info');
    const reseqBtn = $('btn-resequence-words');
    if (!bar || !text) return;

    if (reseqBtn) reseqBtn.style.display = (batch && subject) ? '' : 'none';

    if (batch && subject && total > 0) {
      const tc = Math.ceil(total / 20);
      let chips = '';
      for (let i = 1; i <= tc; i++) {
        const from = (i - 1) * 20 + 1;
        const to   = Math.min(i * 20, total);
        chips += `<span class="tpi-chip" data-testnum="${i}" data-from="${from}" data-to="${to}" title="Preview Test ${i}">Test ${i} (${from}–${to})</span>`;
      }
      text.innerHTML = `📝 <strong>${tc} test${tc !== 1 ? 's' : ''} ready</strong> — ${total} words &nbsp;|&nbsp; <span class="tpi-chips">${chips}</span>`;

      // Chip click → open preview
      text.querySelectorAll('.tpi-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          _openTestPreview(
            parseInt(chip.dataset.testnum),
            batch, subject,
            parseInt(chip.dataset.from),
            parseInt(chip.dataset.to)
          );
        });
      });

      bar.classList.remove('hidden');
      if (btn) btn.style.display = '';
    } else {
      bar.classList.add('hidden');
      if (btn) btn.style.display = 'none';
    }
  }

  async function _openTestPreview(testNum, batch, subject, wordFrom, wordTo) {
    const overlay = $('test-preview-overlay');
    const title   = $('test-preview-title');
    const meta    = $('test-preview-meta');
    const body    = $('test-preview-body');
    if (!overlay) return;

    if (title) title.textContent = `Test ${testNum} — Preview`;
    if (meta)  meta.textContent  = `${batch} / ${subject} · Words ${wordFrom}–${wordTo}`;
    if (body)  body.innerHTML    = '<div class="test-preview-loading">Loading…</div>';
    overlay.classList.remove('hidden');

    // Store context for re-load after word edit
    overlay.dataset.testNum  = testNum;
    overlay.dataset.batch    = batch;
    overlay.dataset.subject  = subject;
    overlay.dataset.wordFrom = wordFrom;
    overlay.dataset.wordTo   = wordTo;

    await _refreshTestPreview();
  }

  async function _refreshTestPreview() {
    const overlay = $('test-preview-overlay');
    const body    = $('test-preview-body');
    if (!overlay || !body) return;

    const batch   = overlay.dataset.batch    || '';
    const subject = overlay.dataset.subject  || '';
    const testNum = parseInt(overlay.dataset.testNum) || 1;

    try {
      const res   = await API.fetchAdminTestWords({ batch, subject, testNum });
      const words = res.data || [];

      if (!words.length) {
        body.innerHTML = '<div class="test-preview-loading">No words found.</div>';
        return;
      }

      let rows = '';
      words.forEach(w => {
        rows += `
          <tr>
            <td class="tp-seq">${w.seq_num}</td>
            <td class="tp-word">${_esc(w.word)}</td>
            <td class="tp-meaning">${_esc(w.meaning_mr || '—')}</td>
            <td class="tp-meaning">${_esc(w.meaning_en || '—')}</td>
            <td class="tp-phonics">${_esc(w.phonics || '—')}</td>
            <td class="tp-actions">
              <button class="admin-btn-secondary admin-btn-sm tp-edit-btn"
                data-wid="${_esc(w.word_id)}"
                data-word="${_esc(w.word)}"
                data-meaning-mr="${_esc(w.meaning_mr || '')}"
                data-meaning-en="${_esc(w.meaning_en || '')}"
                data-phonics="${_esc(w.phonics || '')}"
                data-image-url="${_esc(w.image_url || '')}"
                data-emoji="${_esc(w.emoji || '')}"
                data-visual-type="${_esc(w.visual_type || 'word')}"
                data-difficulty="${_esc(w.difficulty || 'medium')}"
                data-batch="${_esc(batch)}"
                data-subject="${_esc(subject)}">Edit</button>
            </td>
          </tr>`;
      });

      body.innerHTML = `
        <table class="test-preview-table">
          <thead>
            <tr>
              <th class="tp-seq">#</th>
              <th>Word</th>
              <th>Meaning (MR)</th>
              <th>Meaning (EN)</th>
              <th>Phonics</th>
              <th></th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>`;

      // Edit button delegation inside preview
      body.querySelectorAll('.tp-edit-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
          await _openWordEditor({
            word_id:     btn.dataset.wid,
            word:        btn.dataset.word,
            meaning_mr:  btn.dataset.meaningMr,
            meaning_en:  btn.dataset.meaningEn,
            phonics:     btn.dataset.phonics,
            image_url:   btn.dataset.imageUrl,
            emoji:       btn.dataset.emoji,
            visual_type: btn.dataset.visualType || 'word',
            difficulty:  btn.dataset.difficulty,
            batch:       btn.dataset.batch,
            subject:     btn.dataset.subject,
          });
          // After editor closes, refresh preview automatically
          _schedulePreviewRefresh();
        });
      });
    } catch (err) {
      body.innerHTML = `<div class="test-preview-loading" style="color:#f87171">${_esc(err.message)}</div>`;
    }
  }

  let _previewRefreshTimer = null;
  function _schedulePreviewRefresh() {
    // Refresh preview 400ms after word-edit-overlay closes
    const observer = new MutationObserver(() => {
      const overlay = $('word-edit-overlay');
      if (overlay?.classList.contains('hidden')) {
        observer.disconnect();
        clearTimeout(_previewRefreshTimer);
        _previewRefreshTimer = setTimeout(() => _refreshTestPreview(), 300);
      }
    });
    const target = $('word-edit-overlay');
    if (target) observer.observe(target, { attributes: true, attributeFilter: ['class'] });
  }

  function _weSetVisualType(vt) {
    const valid = ['word', 'emoji', 'image'].includes(vt) ? vt : 'word';
    document.querySelectorAll('input[name="we-visual-type"]').forEach(r => {
      r.checked = (r.value === valid);
    });
    const emojiRow = $('we-emoji-row');
    const imageRow = $('we-image-row');
    if (emojiRow) emojiRow.style.display = valid === 'emoji' ? '' : 'none';
    if (imageRow) imageRow.style.display = valid === 'image' ? '' : 'none';
  }

  function _weGetVisualType() {
    return document.querySelector('input[name="we-visual-type"]:checked')?.value || 'word';
  }

  async function _openWordEditor(wordData) {
    const overlay = $('word-edit-overlay');
    const title   = $('word-edit-title');
    if (!overlay) return;

    $('we-word-id').value    = wordData?.word_id || '';
    $('we-word').value       = wordData?.word       || '';
    $('we-meaning-mr').value = wordData?.meaning_mr || '';
    $('we-meaning-en').value = wordData?.meaning_en || '';
    $('we-phonics').value    = wordData?.phonics     || '';
    $('we-image-url').value  = wordData?.image_url   || '';
    $('we-emoji').value      = wordData?.emoji        || '';
    $('we-emoji-preview').textContent = wordData?.emoji || '';
    $('we-difficulty').value = wordData?.difficulty  || 'medium';
    _weSetVisualType(wordData?.visual_type || 'word');

    // Image preview for existing image_url
    const imgUrl = wordData?.image_url || '';
    const imgPreviewWrap = $('we-image-preview-wrap');
    const imgPreviewEl   = $('we-image-preview-img');
    const uploadStatus   = $('we-upload-status');
    if (imgUrl && imgPreviewWrap && imgPreviewEl) {
      imgPreviewEl.src = imgUrl;
      imgPreviewWrap.style.display = '';
    } else if (imgPreviewWrap) {
      imgPreviewWrap.style.display = 'none';
    }
    if (uploadStatus) uploadStatus.textContent = '';

    // Clear previous emoji suggestions
    const sugBox = $('we-emoji-suggestions');
    if (sugBox) { sugBox.innerHTML = ''; sugBox.style.display = 'none'; }

    // Populate batch options then subject options
    const weBatch = $('we-batch');
    if (weBatch) {
      const filterBatch = $('words-filter-batch');
      if (filterBatch) weBatch.innerHTML = filterBatch.innerHTML;
      if (wordData?.batch) weBatch.value = wordData.batch;

      const batch = weBatch.value;
      const subjects = batch ? (await DB.getSubjectsByBatch(batch).catch(() => [])).map(s => s.name) : [];
      _setSelectOptions($('we-subject'), subjects, 'Select Subject');
      if (wordData?.subject) $('we-subject').value = wordData.subject;
    }

    if (title) title.textContent = wordData?.word_id ? 'Edit Word' : 'Add Word';
    $('we-error').classList.add('hidden');
    $('we-autofill-status').classList.add('hidden');
    overlay.classList.remove('hidden');
    $('we-word').focus();
  }

  async function _weAutoFill() {
    const word = ($('we-word')?.value || '').trim();
    if (!word) return APP.toast('Enter a word first', 'error');
    const status = $('we-autofill-status');
    if (status) { status.textContent = 'Fetching...'; status.classList.remove('hidden'); }
    try {
      const res = await API.autoFillWord(word);
      const d = res.data || {};
      if (d.meaning_mr && !$('we-meaning-mr')?.value) $('we-meaning-mr').value = d.meaning_mr;
      if (d.meaning_en && !$('we-meaning-en')?.value) $('we-meaning-en').value = d.meaning_en;
      if (d.phonics    && !$('we-phonics')?.value)    $('we-phonics').value    = d.phonics;
      if (status) status.textContent = 'Auto-fill complete';
    } catch (err) {
      if (status) status.textContent = 'Auto-fill failed: ' + err.message;
    }
  }

  async function _weSubmit(e) {
    e.preventDefault();
    const wordId  = $('we-word-id')?.value || '';
    const errEl   = $('we-error');

    const data = {
      word:         ($('we-word')?.value       || '').trim(),
      batch:        ($('we-batch')?.value      || '').trim(),
      subject:      ($('we-subject')?.value    || '').trim(),
      meaning_mr:   ($('we-meaning-mr')?.value || '').trim(),
      meaning_en:   ($('we-meaning-en')?.value || '').trim(),
      phonics:      ($('we-phonics')?.value    || '').trim(),
      image_url:    ($('we-image-url')?.value  || '').trim(),
      emoji:        ($('we-emoji')?.value      || '').trim(),
      visual_type:  _weGetVisualType(),
      difficulty:   $('we-difficulty')?.value  || 'medium',
    };

    if (!data.word)    { if (errEl) { errEl.textContent = 'Word is required'; errEl.classList.remove('hidden'); } return; }
    if (!data.batch)   { if (errEl) { errEl.textContent = 'Batch is required'; errEl.classList.remove('hidden'); } return; }
    if (!data.subject) { if (errEl) { errEl.textContent = 'Subject is required'; errEl.classList.remove('hidden'); } return; }

    const btn = $('btn-we-save');
    if (btn) btn.disabled = true;
    try {
      if (wordId) {
        await API.updateAdminWord(wordId, data);
        APP.toast('Word updated', 'success');
      } else {
        await API.createAdminWord(data);
        APP.toast('Word added', 'success');
      }
      $('word-edit-overlay').classList.add('hidden');
      _wordsSkip = 0;
      _loadWordBank();
    } catch (err) {
      if (errEl) { errEl.textContent = err.message; errEl.classList.remove('hidden'); }
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  async function _bulkAutoFill() {
    const batch   = $('word-bulk-batch')?.value?.trim();
    const subject = $('word-bulk-subject')?.value?.trim();
    if (!batch || !subject) return APP.toast('Select batch and subject first', 'error');

    const raw  = $('bulk-words-textarea')?.value || '';

    // Parse: comma-separated on one line → split into multiple words
    //        pipe-separated → word | meaning_mr | phonics
    //        plain line     → single word
    const entries = [];
    for (const line of raw.split('\n').map(l => l.trim()).filter(Boolean)) {
      if (line.includes('|')) {
        entries.push(line); // pipe format — keep as-is
      } else {
        // comma-separated or single word
        for (const w of line.split(',').map(w => w.trim()).filter(Boolean)) {
          entries.push(w);
        }
      }
    }
    if (!entries.length) return APP.toast('Paste some words first', 'error');

    const progress = $('bulk-progress-wrap');
    const bar      = $('bulk-progress-bar');
    const txt      = $('bulk-progress-text');
    const btn      = $('btn-bulk-autofill');
    const previewWrap = $('bulk-preview-wrap');
    const previewBody = $('bulk-preview-body');

    if (progress) progress.classList.remove('hidden');
    if (btn) btn.disabled = true;
    _bulkPreviewData = [];
    if (previewBody) previewBody.innerHTML = '';

    for (let i = 0; i < entries.length; i++) {
      const parts = entries[i].split('|').map(p => p.trim());
      const word  = parts[0];
      let row = {
        word,
        batch,
        subject,
        meaning_mr: parts[1] || '',
        meaning_en: '',
        phonics:    parts[2] || '',
        status: 'pending',
      };

      if (!row.meaning_mr || !row.phonics) {
        try {
          const res = await API.autoFillWord(word);
          const d = res.data || {};
          if (!row.meaning_mr) row.meaning_mr = d.meaning_mr || '';
          if (!row.meaning_en) row.meaning_en = d.meaning_en || '';
          if (!row.phonics)    row.phonics    = d.phonics    || '';
          row.status = 'ok';
        } catch {
          row.status = 'skip';
        }
      } else {
        row.status = 'ok';
      }

      _bulkPreviewData.push(row);

      const pct = Math.round(((i + 1) / entries.length) * 100);
      if (bar) bar.style.width = pct + '%';
      if (txt) txt.textContent = `${i + 1} / ${entries.length}`;

      // Render preview row
      if (previewBody) {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${_esc(row.word)}</td>
          <td>${_esc(row.meaning_mr)}</td>
          <td>${_esc(row.meaning_en)}</td>
          <td>${_esc(row.phonics)}</td>
          <td class="${row.status === 'ok' ? 'words-preview-ok' : 'words-preview-skip'}">${row.status}</td>`;
        previewBody.appendChild(tr);
      }

      await new Promise(r => setTimeout(r, 120)); // brief pause between API calls
    }

    if (previewWrap) previewWrap.classList.remove('hidden');
    const saveBtn = $('btn-bulk-save');
    if (saveBtn) saveBtn.disabled = false;
    if (btn) btn.disabled = false;
    APP.toast(`${_bulkPreviewData.filter(r => r.status === 'ok').length} words ready to save`, 'info');
  }

  async function _bulkSave() {
    const toSave = _bulkPreviewData.filter(r => r.status === 'ok');
    if (!toSave.length) return APP.toast('Nothing to save', 'error');
    const btn     = $('btn-bulk-save');
    if (btn) btn.disabled = true;
    const batch   = $('word-bulk-batch')?.value   || '';
    const subject = $('word-bulk-subject')?.value || '';
    try {
      await API.bulkCreateAdminWords(toSave);
      $('bulk-words-textarea').value = '';
      $('bulk-preview-wrap').classList.add('hidden');
      $('bulk-progress-wrap').classList.add('hidden');
      _bulkPreviewData = [];
      _wordsSkip = 0;

      // Sync filter bar to the saved batch+subject so test info shows
      if (batch && $('words-filter-batch')) {
        $('words-filter-batch').value = batch;
        const subjects = batch ? (await DB.getSubjectsByBatch(batch).catch(() => [])).map(s => s.name) : [];
        _setSelectOptions($('words-filter-subject'), subjects, 'All Subjects');
        if (subject) {
          const subSel = $('words-filter-subject');
          if (subSel && !subSel.querySelector(`option[value="${subject}"]`)) {
            const opt = document.createElement('option');
            opt.value = subject;
            opt.textContent = subject;
            subSel.appendChild(opt);
          }
          if (subSel) subSel.value = subject;
        }
      }

      await _loadWordBank();
      const tc = Math.ceil(_wordsTotal / 20);
      APP.toast(`${toSave.length} words saved · ${tc} test${tc !== 1 ? 's' : ''} ready for students ✓`, 'success');
    } catch (err) {
      APP.toast('Save failed: ' + err.message, 'error');
      if (btn) btn.disabled = false;
    }
  }

  async function _loadVocabSectionsCard() {
    const batch   = $('words-filter-batch')?.value  || '';
    const subject = $('words-filter-subject')?.value || '';
    const card    = $('vocab-sections-card');
    if (!card) return;
    if (!batch || !subject) { card.classList.add('hidden'); return; }
    card.classList.remove('hidden');
    const status = $('vocab-sections-status');
    if (status) status.textContent = 'Loading…';
    try {
      const res = await API.getVocabConfig(batch, subject);
      const active = res?.data?.active_sections || ['listen','meaning','picture','spelling'];
      card.querySelectorAll('input[name="vsec"]').forEach(cb => {
        cb.checked = active.includes(cb.value);
      });
      if (status) status.textContent = '';
    } catch (e) {
      if (status) status.textContent = 'Could not load sections config.';
    }
  }

  // ════════════════════════════════════════════════════════════
  // CLASS ANALYTICS (Word Tests)
  // ════════════════════════════════════════════════════════════

  function _initClassAnalytics() {
    $('btn-wt-analytics')?.addEventListener('click', _loadClassAnalytics);
  }

  async function _loadClassAnalytics() {
    const batch   = $('wt-list-batch-sel')?.value   || '';
    const subject = $('wt-list-subject-sel')?.value || '';
    const body    = $('wt-analytics-body');
    const btn     = $('btn-wt-analytics');
    if (!body) return;

    if (!batch || !subject) {
      APP.toast('Batch आणि Subject निवडा, मग analytics load करा.', 'error');
      return;
    }

    body.style.display = 'block';
    body.innerHTML = '<p style="color:var(--text2);padding:12px">Loading…</p>';
    if (btn) btn.disabled = true;

    let data;
    try {
      data = await API.fetchClassWordTestAnalytics({ batch, subject });
    } catch (err) {
      body.innerHTML = `<p style="color:#ef4444;padding:12px">Error: ${_escHtml(err.message || 'unknown')}</p>`;
      if (btn) btn.disabled = false;
      return;
    }
    if (btn) btn.disabled = false;

    const cs = data.class_summary || {};
    if (!cs.students_attempted) {
      body.innerHTML = '<p style="color:var(--text2);padding:12px">या batch+subject साठी अजून कोणत्याही student ने Word Test दिला नाही.</p>';
      return;
    }

    const SKILL_LABEL = { listening: '🎧 Listening', vocabulary: '📖 Vocabulary', spelling: '✏️ Spelling' };
    const secAvgs = cs.sections || {};

    const secHtml = ['listening', 'vocabulary', 'spelling'].map(skill => {
      const avg = secAvgs[skill]?.avg;
      if (avg === null || avg === undefined) return '';
      const color = avg >= 80 ? '#22c55e' : avg >= 60 ? '#eab308' : avg >= 40 ? '#f97316' : '#ef4444';
      return `
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
          <span style="width:120px;font-size:0.85rem">${SKILL_LABEL[skill]}</span>
          <div style="flex:1;background:var(--c-border);border-radius:4px;height:10px;overflow:hidden">
            <div style="width:${avg}%;height:100%;background:${color};border-radius:4px;transition:width 0.5s"></div>
          </div>
          <span style="width:36px;text-align:right;font-size:0.85rem;color:${color};font-weight:600">${avg}%</span>
        </div>`;
    }).join('');

    const attentionStudents = (data.students || []).filter(s => s.attention);
    const attHtml = attentionStudents.length ? `
      <div style="background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);border-radius:8px;padding:10px 14px;margin-bottom:12px">
        <div style="font-weight:600;margin-bottom:6px;font-size:0.88rem;color:#ef4444">⚠️ Needs Attention (${attentionStudents.length} students)</div>
        ${attentionStudents.map(s => {
          const ws = s.weakest_section ? SKILL_LABEL[s.weakest_section] : '';
          const wv = s.weakest_section ? (s.sections[s.weakest_section] ?? '—') : '—';
          return `<div style="font-size:0.82rem;padding:3px 0;border-top:1px solid rgba(239,68,68,0.15)">
            <span style="font-weight:500">${_escHtml(s.name)}</span>
            <span style="color:var(--text2);margin-left:8px">${s.avg_percent}% avg</span>
            ${ws ? `<span style="color:#ef4444;margin-left:8px">Weak: ${ws} ${wv}%</span>` : ''}
          </div>`;
        }).join('')}
      </div>` : '';

    const studentRows = (data.students || []).map(s => {
      const color = s.avg_percent >= 60 ? '#22c55e' : s.avg_percent >= 40 ? '#f97316' : '#ef4444';
      const _p = v => (v !== null && v !== undefined) ? v + '%' : '—';
      return `
        <tr style="border-top:1px solid var(--c-border)">
          <td style="padding:5px 8px">${_escHtml(s.name)}</td>
          <td style="padding:5px 8px;text-align:center">${s.attempts}</td>
          <td style="padding:5px 8px;text-align:center;font-weight:600;color:${color}">${s.avg_percent}%</td>
          <td style="padding:5px 8px;text-align:center;color:#64748b">${_p(s.sections.listening)}</td>
          <td style="padding:5px 8px;text-align:center;color:#64748b">${_p(s.sections.vocabulary)}</td>
          <td style="padding:5px 8px;text-align:center;color:#64748b">${_p(s.sections.spelling)}</td>
          <td style="padding:5px 8px;text-align:center">${s.attention ? '🔴' : '🟢'}</td>
        </tr>`;
    }).join('');

    const weakWordsHtml = (data.common_weak_words || []).length ? `
      <div style="margin-top:12px">
        <p style="font-size:0.85rem;font-weight:600;margin-bottom:6px">🔤 Most missed words (class-wide):</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          ${data.common_weak_words.map(w =>
            `<span style="background:rgba(239,68,68,0.1);color:#ef4444;border:1px solid rgba(239,68,68,0.3);border-radius:6px;padding:2px 10px;font-size:0.82rem">
              ${_escHtml(w.word)} <span style="opacity:0.7">(${w.miss_count}×)</span>
            </span>`
          ).join('')}
        </div>
      </div>` : '';

    body.innerHTML = `
      <div class="admin-card" style="padding:14px">
        <div style="display:flex;gap:16px;flex-wrap:wrap;margin-bottom:14px">
          <div class="an-kpi-card" style="flex:1;min-width:100px;text-align:center">
            <div style="font-size:1.4rem;font-weight:700">${cs.students_attempted}</div>
            <div style="font-size:0.78rem;color:var(--text2)">Students</div>
          </div>
          <div class="an-kpi-card" style="flex:1;min-width:100px;text-align:center">
            <div style="font-size:1.4rem;font-weight:700">${cs.avg_percent}%</div>
            <div style="font-size:0.78rem;color:var(--text2)">Class Avg</div>
          </div>
          <div class="an-kpi-card" style="flex:1;min-width:100px;text-align:center">
            <div style="font-size:1.4rem;font-weight:700">${cs.pass_rate}%</div>
            <div style="font-size:0.78rem;color:var(--text2)">Pass Rate</div>
          </div>
        </div>

        <p style="font-size:0.85rem;font-weight:600;margin-bottom:8px">Section Averages:</p>
        ${secHtml}

        ${attHtml}

        <div style="overflow-x:auto;margin-top:12px">
          <table style="width:100%;border-collapse:collapse;font-size:0.82rem">
            <thead>
              <tr style="color:var(--text2);text-align:left">
                <th style="padding:4px 8px">Student</th>
                <th style="padding:4px 8px;text-align:center">Tests</th>
                <th style="padding:4px 8px;text-align:center">Avg</th>
                <th style="padding:4px 8px;text-align:center">🎧</th>
                <th style="padding:4px 8px;text-align:center">📖</th>
                <th style="padding:4px 8px;text-align:center">✏️</th>
                <th style="padding:4px 8px;text-align:center"></th>
              </tr>
            </thead>
            <tbody>${studentRows}</tbody>
          </table>
        </div>
        ${weakWordsHtml}
      </div>`;
  }

  function _updateWordsBulkBar() {
    const bar     = $('words-bulk-bar');
    const countEl = $('words-selected-count');
    const checked = document.querySelectorAll('.words-row-cb:checked');
    if (!bar) return;
    if (checked.length > 0) {
      bar.classList.remove('hidden');
      bar.style.display = 'flex';
      if (countEl) countEl.textContent = `${checked.length} selected`;
    } else {
      bar.classList.add('hidden');
      bar.style.display = '';
    }
  }

  function _initWordsTab() {
    // Filter events
    $('btn-words-search')?.addEventListener('click', () => { _wordsSkip = 0; _loadWordBank(); });
    $('words-search')?.addEventListener('keydown', e => { if (e.key === 'Enter') { _wordsSkip = 0; _loadWordBank(); } });
    $('words-filter-batch')?.addEventListener('change', async () => {
      const batch = $('words-filter-batch')?.value || '';
      const subjects = batch ? (await DB.getSubjectsByBatch(batch).catch(() => [])).map(s => s.name) : [];
      _setSelectOptions($('words-filter-subject'), subjects, 'All Subjects');
      _wordsSkip = 0;
      _loadWordBank();
      _loadVocabSectionsCard();
    });

    // "Tests" button — scroll to / highlight the test info bar
    $('btn-words-test-info')?.addEventListener('click', () => {
      const bar = $('words-test-info-bar');
      if (bar) {
        bar.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        bar.style.outline = '2px solid #60a5fa';
        setTimeout(() => { bar.style.outline = ''; }, 1800);
      }
    });

    // "Re-sequence" button — renumber seq_num 1,2,3… for current batch+subject
    $('btn-resequence-words')?.addEventListener('click', async () => {
      const batch   = $('words-filter-batch')?.value  || '';
      const subject = $('words-filter-subject')?.value || '';
      if (!batch || !subject) {
        APP.toast('Please select a Batch and Subject first.', 'error');
        return;
      }
      if (!await APP.confirmAsync(`Re-sequence all words in "${batch} / ${subject}"?\nThis renumbers seq_num 1,2,3… in current order and fixes test boundaries.`)) return;
      try {
        const res = await API.resequenceAdminWords({ batch, subject });
        APP.toast(`Re-sequenced ${res.count} words.`, 'success');
        _loadWordBank();
      } catch (err) {
        APP.toast('Re-sequence failed: ' + (err?.message || 'unknown error'), 'error');
      }
    });

    $('words-filter-subject')?.addEventListener('change', () => {
      _wordsSkip = 0;
      _loadWordBank();
      _loadVocabSectionsCard();
    });

    // Save sections config
    $('btn-save-sections')?.addEventListener('click', async () => {
      const batch   = $('words-filter-batch')?.value  || '';
      const subject = $('words-filter-subject')?.value || '';
      if (!batch || !subject) return;
      const active_sections = [...document.querySelectorAll('input[name="vsec"]:checked')].map(cb => cb.value);
      if (!active_sections.length) { APP.toast('At least one section must be selected.', 'error'); return; }
      const status = $('vocab-sections-status');
      if (status) status.textContent = 'Saving…';
      try {
        await API.saveVocabConfig(batch, subject, active_sections);
        if (status) status.textContent = 'Saved!';
        setTimeout(() => { if (status) status.textContent = ''; }, 2000);
      } catch (e) {
        if (status) status.textContent = 'Save failed: ' + (e?.message || 'error');
      }
    });

    // Select-all checkbox
    $('words-select-all')?.addEventListener('change', e => {
      document.querySelectorAll('.words-row-cb').forEach(cb => { cb.checked = e.target.checked; });
      _updateWordsBulkBar();
    });

    // Individual row checkbox — update bulk bar + sync select-all state
    $('words-table-body')?.addEventListener('change', e => {
      if (!e.target.classList.contains('words-row-cb')) return;
      const all  = document.querySelectorAll('.words-row-cb');
      const checked = document.querySelectorAll('.words-row-cb:checked');
      const selAll = $('words-select-all');
      if (selAll) selAll.checked = all.length > 0 && checked.length === all.length;
      _updateWordsBulkBar();
    });

    // Bulk delete selected
    $('btn-delete-selected-words')?.addEventListener('click', async () => {
      const checked = [...document.querySelectorAll('.words-row-cb:checked')];
      if (!checked.length) return;
      if (!await APP.confirmAsync(`Delete ${checked.length} selected word${checked.length > 1 ? 's' : ''}?`)) return;
      const btn = $('btn-delete-selected-words');
      if (btn) btn.disabled = true;
      let failed = 0;
      for (const cb of checked) {
        try { await API.deleteAdminWord(cb.dataset.wid); }
        catch { failed++; }
      }
      if (btn) btn.disabled = false;
      if (failed) APP.toast(`${checked.length - failed} deleted, ${failed} failed`, 'error');
      else        APP.toast(`${checked.length} word${checked.length > 1 ? 's' : ''} deleted`, 'success');
      _loadWordBank();
    });

    // Word list delegation (edit/delete)
    $('words-table-body')?.addEventListener('click', async e => {
      const editBtn = e.target.closest('.words-btn-edit');
      const delBtn  = e.target.closest('.words-btn-delete');
      if (editBtn) {
        const wid = editBtn.dataset.wid;
        const tbody = $('words-table-body');
        const row = tbody?.querySelector(`[data-wid="${wid}"]`)?.closest('tr');
        if (!row) return;
        const cells = row.querySelectorAll('td');
        await _openWordEditor({
          word_id:     wid,
          batch:       $('words-filter-batch')?.value   || '',
          subject:     $('words-filter-subject')?.value || '',
          word:        cells[2]?.textContent || '',
          meaning_mr:  cells[3]?.textContent || '',
          meaning_en:  cells[4]?.textContent || '',
          phonics:     cells[5]?.textContent || '',
          difficulty:  cells[6]?.querySelector('span')?.textContent?.trim() || 'medium',
          emoji:       editBtn.dataset.emoji      || '',
          image_url:   editBtn.dataset.imageUrl   || '',
          visual_type: editBtn.dataset.visualType || 'word',
        });
      }
      if (delBtn) {
        const wid  = delBtn.dataset.wid;
        const name = delBtn.dataset.wname;
        if (!await APP.confirmAsync(`Delete word "${name}"?`)) return;
        try {
          await API.deleteAdminWord(wid);
          APP.toast('Word deleted', 'success');
          _loadWordBank();
        } catch (err) {
          APP.toast('Delete failed: ' + err.message, 'error');
        }
      }
    });

    // Add word button
    $('btn-add-word')?.addEventListener('click', () => _openWordEditor(null));

    // Test preview modal
    $('test-preview-close')?.addEventListener('click', () => $('test-preview-overlay')?.classList.add('hidden'));
    $('test-preview-overlay')?.addEventListener('click', e => {
      if (e.target === $('test-preview-overlay')) $('test-preview-overlay').classList.add('hidden');
    });

    // Word editor modal
    $('word-edit-close')?.addEventListener('click', () => $('word-edit-overlay')?.classList.add('hidden'));
    $('btn-we-cancel')?.addEventListener('click', () => $('word-edit-overlay')?.classList.add('hidden'));
    $('btn-we-autofill')?.addEventListener('click', _weAutoFill);
    $('word-edit-form')?.addEventListener('submit', _weSubmit);

    // Visual type radio → show/hide emoji & image rows
    $('we-visual-type-group')?.addEventListener('change', () => {
      _weSetVisualType(_weGetVisualType());
    });

    // Emoji input → live preview
    $('we-emoji')?.addEventListener('input', e => {
      const preview = $('we-emoji-preview');
      if (preview) preview.textContent = e.target.value.trim();
    });

    // Emoji suggest button
    $('btn-we-suggest-emoji')?.addEventListener('click', async () => {
      const word = ($('we-word')?.value || '').trim();
      if (!word) return APP.toast('Word field रिकामे आहे', 'error');
      const btn = $('btn-we-suggest-emoji');
      if (btn) btn.disabled = true;
      try {
        const res = await API.suggestEmoji(word);
        const suggestions = res.suggestions || [];
        const sugBox = $('we-emoji-suggestions');
        if (!sugBox) return;
        if (!suggestions.length) {
          sugBox.innerHTML = '<span style="font-size:0.8rem;color:var(--text2)">कोणताही emoji सापडला नाही</span>';
          sugBox.style.display = 'flex';
          return;
        }
        sugBox.innerHTML = suggestions.map(s =>
          `<button type="button" class="we-emoji-chip" data-emoji="${_esc(s.emoji)}" title="${_esc(s.annotation)}">
            ${s.emoji}<span>${_esc(s.annotation)}</span>
           </button>`
        ).join('');
        sugBox.style.display = 'flex';
        sugBox.querySelectorAll('.we-emoji-chip').forEach(chip => {
          chip.addEventListener('click', () => {
            const emoji = chip.dataset.emoji;
            const input = $('we-emoji');
            if (input) { input.value = emoji; }
            const preview = $('we-emoji-preview');
            if (preview) preview.textContent = emoji;
            // Auto-select emoji visual type
            _weSetVisualType('emoji');
          });
        });
      } catch (err) {
        APP.toast('Emoji suggest failed: ' + err.message, 'error');
      } finally {
        if (btn) btn.disabled = false;
      }
    });

    // Image upload button
    $('btn-we-upload-image')?.addEventListener('click', () => {
      $('we-image-file')?.click();
    });

    $('we-image-url')?.addEventListener('input', e => {
      const url = e.target.value.trim();
      const wrap = $('we-image-preview-wrap');
      const img  = $('we-image-preview-img');
      if (url && wrap && img) {
        img.src = url;
        wrap.style.display = '';
      } else if (wrap) {
        wrap.style.display = 'none';
      }
    });

    $('btn-we-remove-image')?.addEventListener('click', () => {
      const urlInput = $('we-image-url');
      const wrap = $('we-image-preview-wrap');
      if (urlInput) urlInput.value = '';
      if (wrap) wrap.style.display = 'none';
    });

    $('we-image-file')?.addEventListener('change', async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      e.target.value = '';

      const status = $('we-upload-status');
      const uploadBtn = $('btn-we-upload-image');
      if (status) status.textContent = 'Compressing...';
      if (uploadBtn) uploadBtn.disabled = true;

      try {
        // Client-side compression via Canvas — target max 200KB, WebP
        const base64 = await _compressImage(file, 1200, 900, 0.80);

        if (status) status.textContent = 'Uploading...';
        const res = await API.uploadWordImage(base64);
        const url = res.url;

        const urlInput = $('we-image-url');
        if (urlInput) urlInput.value = url;

        const wrap = $('we-image-preview-wrap');
        const img  = $('we-image-preview-img');
        if (wrap && img) { img.src = url; wrap.style.display = ''; }

        if (status) status.textContent = '✓ Uploaded';
        APP.toast('Image uploaded', 'success');
      } catch (err) {
        APP.toast('Upload failed: ' + err.message, 'error');
        if (status) status.textContent = 'Upload failed';
      } finally {
        if (uploadBtn) uploadBtn.disabled = false;
      }
    });

    // we-batch → populate we-subject
    $('we-batch')?.addEventListener('change', async () => {
      const batch = $('we-batch')?.value || '';
      const subjects = batch ? (await DB.getSubjectsByBatch(batch)).map(s => s.name) : [];
      _setSelectOptions($('we-subject'), subjects, 'Select Subject');
    });

    // Bulk import
    $('btn-bulk-autofill')?.addEventListener('click', _bulkAutoFill);
    $('btn-bulk-save')?.addEventListener('click', _bulkSave);

    // word-bulk-batch → populate word-bulk-subject
    $('word-bulk-batch')?.addEventListener('change', async () => {
      const batch = $('word-bulk-batch')?.value || '';
      const subjects = batch ? (await DB.getSubjectsByBatch(batch)).map(s => s.name) : [];
      _setSelectOptions($('word-bulk-subject'), subjects, 'Select Subject');
    });
  }

  // ════════════════════════
  // PUBLIC API
  // ════════════════════════

  window.ADMIN_UTILS = { compressImage: _compressImage };
  return {
    init, open, close, loadQuestionBank, loadQuizList, loadWordBank: _loadWordBank, loadDashboard: _loadDashboard,
    // Test-only — not used by any production code path.
    __test: {
      openBatchDetailsModal: _openBatchDetailsModal,
      closeBatchDetailsModal: _closeBatchDetailsModal,
      saveBatchDetails: _saveBatchDetails,
      wireBatchDetailsCustomToggle: _wireBatchDetailsCustomToggle,
      buildNamePreview: _bdBuildNamePreview,
      loadSubjectAdmin: _loadSubjectAdmin,
    },
  };
})();

window.ADMIN = ADMIN;
