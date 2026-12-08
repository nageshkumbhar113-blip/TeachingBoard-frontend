/* ════════════════════════════════════════
   sync.js — Backend Sync & Offline Bridge

   Features
   ────────
   setApiUrl      — validate + persist server URL
   publishQuiz    — upload local quiz to server; queue when offline
   fetchQuizzes   — pull remote quizzes into local DB
   deltaSync      — manual full sync (admin panel button)
   autoSync       — startup entry point: restores URL, drains queue,
                    starts periodic background sync

   Offline handling
   ────────────────
   All write ops enqueue when offline (localStorage).
   Queue is drained automatically on reconnect and on each auto-sync tick.
   Items are retried up to MAX_RETRY times, then dropped with a warning.

   Error handling
   ──────────────
   Network errors  → offline status + queue
   4xx client err  → toast + throw (no retry — bad data)
   5xx / unknown   → toast + throw
   404 on /quizzes → silent skip (endpoint optional)
   Expired account → API.markExpired() (handled in helpers.js)

   Global: SYNC
════════════════════════════════════════ */

const SYNC = (() => {

  // ════════════════════════
  // CONSTANTS / STATE
  // ════════════════════════

  const QUEUE_KEY  = 'teachingboard_sync_queue';
  const MAX_RETRY  = 3;
  const AUTO_MS    = 5 * 60 * 1000;   // 5 minutes between background cycles
  // Was 45s — polling that aggressively while the app sits open kept the
  // backend permanently "awake" (no 15-min idle gap ever), which is what
  // burned through Render's free-tier instance-hours in a single month.
  // 2 minutes still keeps content reasonably fresh during active use.
  const STUDENT_AUTO_MS = 2 * 60 * 1000;

  let _autoInterval       = null;
  let _isSyncing          = false;
  let _lastSyncAt         = 0;
  let _onlineWired        = false;      // guard: wire online/offline once
  let _studentAutoInterval = null;
  let _studentSyncing     = false;
  let _studentOnlineWired = false;
  let _statusListeners    = [];         // callbacks for sync status bar updates
  let _onlineDebounce     = null;       // debounce timer for rapid online events
  let _visibilityWired    = false;      // guard: wire visibilitychange once
  let _wasAutoRunning        = false;   // remembers which interval(s) were
  let _wasStudentAutoRunning = false;   // active before a background pause

  // ════════════════════════
  // STATUS DOT
  // ════════════════════════

  /**
   * @param {'online'|'offline'|'syncing'} s
   */
  function _setStatus(s) {
    const dot = document.querySelector('.status-dot');
    if (!dot) return;
    dot.classList.remove('online', 'offline', 'syncing');
    dot.classList.add(s);

    // Propagate text next to dot if the element exists
    const label = document.querySelector('.status-label');
    if (label) {
      label.textContent = s === 'syncing' ? 'Syncing…'
                        : s === 'online'  ? 'Online'
                                          : 'Offline';
    }
  }

  // ════════════════════════
  // HELPERS
  // ════════════════════════

  const _isOnline = () => navigator.onLine;

  function _notifyStatusListeners() {
    const status = _buildSyncStatus();
    for (const cb of _statusListeners) {
      try { cb(status); } catch {}
    }
  }

  function _buildSyncStatus() {
    const queue   = _loadQueue();
    const pending = queue.filter(i => i.attempts < MAX_RETRY).length;
    const failed  = queue.filter(i => i.attempts >= MAX_RETRY).length;
    return {
      pending,
      failed,
      syncing : _isSyncing,
      online  : _isOnline(),
      lastSync: _lastSyncAt,
      locked  : _isSyncing,     // UI should disable publish while syncing
    };
  }

  /** Throws a user-readable error if `url` is not a valid absolute URL. */
  function _validateUrl(url) {
    const clean = String(url || '').trim().replace(/\/+$/, '');
    if (!clean) throw new Error('API URL cannot be empty');
    try { new URL(clean); }
    catch { throw new Error(`Invalid URL: "${clean}"`); }
    return clean;
  }

  /** True when an error looks like a network/connection failure. */
  function _isNetworkError(err) {
    if (!_isOnline()) return true;
    if (err?.code === 'OFFLINE' || err?.code === 'TIMEOUT') return true;   // helpers.js safeFetch (Marathi messages)
    return /failed to fetch|network|connection|timeout/i.test(err?.message || '');
  }

  // ════════════════════════
  // OFFLINE QUEUE  (IDB-backed, crash-safe)
  // localStorage is kept only for migration of existing items on first load
  // ════════════════════════

  let _queueCache   = null;   // in-memory mirror so getSyncStatus() stays sync
  let _queueReady   = false;

  async function _initQueue() {
    if (_queueReady) return;
    _queueReady = true;

    // One-time migration: pull any items from old localStorage queue into IDB
    try {
      const raw = localStorage.getItem(QUEUE_KEY);
      if (raw) {
        const old = JSON.parse(raw);
        if (Array.isArray(old) && old.length) {
          for (const item of old) {
            const id = item.id || `q_${item.at || Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
            await DB.enqueueSyncItem({ ...item, id }).catch(() => {});
          }
          localStorage.removeItem(QUEUE_KEY);
          console.info(`SYNC: migrated ${old.length} queue item(s) from localStorage → IDB`);
        } else {
          localStorage.removeItem(QUEUE_KEY);
        }
      }
    } catch {}

    _queueCache = await DB.getSyncQueue().catch(() => []);
  }

  /** Sync-safe read: returns in-memory cache (may be null before _initQueue resolves) */
  function _loadQueue() {
    return _queueCache || [];
  }

  // Queue ops that carry one student's test result.
  const RESULT_OPS = new Set(['submitAttempt', 'submitWordTestAttempt']);

  async function _currentStudentCode() {
    const p = await API.getStudentProfile?.().catch(() => null);
    return String(p?.student_code || '').trim().toUpperCase();
  }

  // A queued result made by a different student than the one now logged in
  // (account switched on this phone while it was still waiting to upload).
  // It stays queued — untouched, retries not counted — until its owner logs
  // in again, instead of being uploaded under the wrong student's name.
  // Items queued before owner tagging existed have no owner and drain as before.
  function _isForeignResult(item, currentCode) {
    return RESULT_OPS.has(item.op) && !!item.owner && item.owner !== currentCode;
  }

  /**
   * Add an operation to the IDB-backed offline queue.
   * Deduplicates by stable ID (attempt_id / quiz_id) when available,
   * falls back to full payload comparison.
   */
  async function _enqueue(op, payload) {
    if (!_queueReady) await _initQueue();
    const stableId = payload?.attempt_id || payload?.quizId || payload?.quiz_id || payload?.local_id || null;
    const dupe = stableId
      ? _loadQueue().some(i => i.op === op && (i.payload?.attempt_id || i.payload?.quizId || i.payload?.quiz_id || i.payload?.local_id) === stableId)
      : _loadQueue().some(i => i.op === op && JSON.stringify(i.payload) === JSON.stringify(payload));
    if (!dupe) {
      const item = { id: `q_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`, op, payload, at: Date.now(), attempts: 0 };
      // A student's result must only ever upload under that student's own
      // login — tag it with its owner (see _isForeignResult).
      if (RESULT_OPS.has(op)) item.owner = await _currentStudentCode();
      await DB.enqueueSyncItem(item).catch(err => console.warn('SYNC enqueue failed:', err.message));
      _queueCache = await DB.getSyncQueue().catch(() => _queueCache || []);
      console.info(`SYNC queue: +${op}`);
      _notifyStatusListeners();
    }
  }

  function _getQuizId(quizOrId) {
    if (typeof quizOrId === 'string') return quizOrId;
    return String(quizOrId?.quiz_id || '').trim();
  }

  async function _loadQuizSnapshot(quizOrId) {
    const quizId = _getQuizId(quizOrId);
    if (!quizId) return null;

    const stored = await DB.getQuiz(quizId).catch(() => null);
    if (stored) return stored;
    if (quizOrId && typeof quizOrId === 'object') return quizOrId;
    return null;
  }

  function _normalizeQueuePublishPayload(payload = {}) {
    return {
      quizId: String(payload.quizId || '').trim(),
      opts  : payload.opts || {},
    };
  }

  function _toBackendQuizQuestion(question, quizTitle) {
    if (!question?.question) {
      throw new Error(`Quiz "${quizTitle}" contains an empty question`);
    }

    const optionEntries = Object.entries(question.options || {})
      .filter(([key, value]) => String(value || '').trim() || question.option_images?.[key])
      .sort(([a], [b]) => a.localeCompare(b));

    if (optionEntries.length < 2) {
      throw new Error(
        `Question "${String(question.question).slice(0, 48)}" cannot be published because it does not have at least 2 options`
      );
    }

    const normalizedAnswer = String(question.answer || '').trim().toUpperCase();
    if (!normalizedAnswer || !optionEntries.some(([key]) => key === normalizedAnswer)) {
      throw new Error(
        `Question "${String(question.question).slice(0, 48)}" has an answer that does not match its options`
      );
    }

    return {
      q_id         : question.q_id,
      question     : String(question.question).trim(),
      options      : Object.fromEntries(optionEntries.map(([key, value]) => [key, String(value || '').trim()])),
      option_images: Object.fromEntries(optionEntries.map(([key]) => [key, question.option_images?.[key] || null])),
      answer       : normalizedAnswer,
      image        : question.image || null,
      explanation  : question.explanation ? String(question.explanation).trim() : '',
    };
  }

  async function _buildPublishPayload(quiz) {
    const sections = Array.isArray(quiz.sections) ? quiz.sections : [];
    const allQIds  = sections.flatMap(section => section.question_ids || []);
    const allQs    = await DB.getAllQuestions();
    const qMap     = new Map(allQs.map(question => [question.q_id, question]));

    // The flat questions[] array stays the source of truth; a question
    // referenced by more than one section must appear once here (each
    // section keeps its own full question_ids list, duplicates and all).
    const seenQIds = new Set();
    const orderedUniqueQIds = [];
    allQIds.forEach(qId => {
      if (!seenQIds.has(qId)) {
        seenQIds.add(qId);
        orderedUniqueQIds.push(qId);
      }
    });

    const questions = orderedUniqueQIds.map(qId => qMap.get(qId)).filter(Boolean);

    if (!questions.length) {
      throw new Error(`Quiz "${quiz.title || quiz.quiz_id}" has no questions to publish`);
    }

    if (questions.length !== orderedUniqueQIds.length) {
      throw new Error(`Quiz "${quiz.title || quiz.quiz_id}" is missing ${orderedUniqueQIds.length - questions.length} local question(s)`);
    }

    // First section that references a q_id "owns" it for marks resolution.
    const sectionByQId = new Map();
    sections.forEach(section => {
      (section.question_ids || []).forEach(qId => {
        if (!sectionByQId.has(qId)) sectionByQId.set(qId, section);
      });
    });

    const backendQuestions = questions.map(question => {
      const backendQuestion = _toBackendQuizQuestion(question, quiz.title || quiz.quiz_id);
      const owningSection = sectionByQId.get(question.q_id);
      const posMarks = owningSection?.positive_marks ?? quiz.positive_marks;
      const negMarks = owningSection?.negative_marks ?? quiz.negative_marks;
      return {
        ...backendQuestion,
        ...(posMarks !== undefined && posMarks !== null && posMarks !== '' ? { marks: Number(posMarks) } : {}),
        ...(negMarks !== undefined && negMarks !== null && negMarks !== '' ? { negative_marks: Number(negMarks) } : {}),
      };
    });

    // Single common value across sections wins; otherwise "Mixed"; if no
    // section carries its own subject/chapter (today's manual/random-only
    // quizzes), fall back to the quiz-level value — unchanged behavior.
    const distinctSubjects = new Set(sections.map(s => s.subject).filter(Boolean));
    const distinctChapters = new Set(sections.map(s => s.chapter).filter(Boolean));
    const derivedSubject =
      distinctSubjects.size === 1 ? [...distinctSubjects][0] : distinctSubjects.size > 1 ? 'Mixed' : (quiz.subject || '');
    const derivedChapter =
      distinctChapters.size === 1 ? [...distinctChapters][0] : distinctChapters.size > 1 ? 'Mixed' : (quiz.chapter || '');

    const backendSections = sections.length
      ? sections.map(section => ({
          id: section.id,
          label: section.label || '',
          type: 'mcq',
          question_ids: section.question_ids || [],
          source_batch: section.source_batch || quiz.batch || '',
          subject: section.subject || quiz.subject || '',
          chapter: section.chapter || quiz.chapter || '',
          mode: section.mode === 'random' ? 'random' : 'manual',
          ...(section.count !== undefined && section.count !== null && section.count !== '' ? { count: Number(section.count) } : {}),
          ...(section.positive_marks !== undefined && section.positive_marks !== null && section.positive_marks !== ''
            ? { positive_marks: Number(section.positive_marks) }
            : {}),
          ...(section.negative_marks !== undefined && section.negative_marks !== null && section.negative_marks !== ''
            ? { negative_marks: Number(section.negative_marks) }
            : {}),
          ...(section.timer !== undefined && section.timer !== null && section.timer !== '' ? { timer: Number(section.timer) } : {}),
        }))
      : undefined;

    return {
      quiz_id    : quiz.quiz_id,
      title      : quiz.title || 'Untitled Quiz',
      subject    : derivedSubject,
      chapter    : derivedChapter,
      batch      : quiz.batch || '',
      status     : 'published',
      timer_mode : quiz.timer_mode || 'none',
      timer_value: Number(quiz.timer_value || 0) || 0,
      shuffle    : !!quiz.shuffle,
      questions  : backendQuestions,
      ...(backendSections ? { sections: backendSections } : {}),
      ...(quiz.positive_marks !== undefined && quiz.positive_marks !== null && quiz.positive_marks !== ''
        ? { positive_marks: Number(quiz.positive_marks) }
        : {}),
      ...(quiz.negative_marks !== undefined && quiz.negative_marks !== null && quiz.negative_marks !== ''
        ? { negative_marks: Number(quiz.negative_marks) }
        : {}),
      ...(quiz.paper_mode ? { paper_mode: quiz.paper_mode } : {}),
    };
  }

  async function _markQuizQueued(quizOrId) {
    const quiz = await _loadQuizSnapshot(quizOrId);
    if (!quiz) return null;

    return DB.saveQuiz({
      ...quiz,
      status            : 'draft',
      synced            : false,
      pending_publish   : true,
      last_publish_error: '',
      queued_at         : Date.now(),
    });
  }

  async function _markPublishFailed(quizOrId, message) {
    const quiz = await _loadQuizSnapshot(quizOrId);
    if (!quiz) return null;

    return DB.saveQuiz({
      ...quiz,
      status            : 'draft',
      synced            : false,
      pending_publish   : false,
      last_publish_error: String(message || 'Publish failed'),
    });
  }

  function _toLocalQuizQuestion(remoteQuestion, quizMeta, index) {
    const optionKeys = ['A', 'B', 'C', 'D', 'E', 'F'];
    const optionMap = {};
    const optionImages = {};

    if (remoteQuestion?.options && typeof remoteQuestion.options === 'object' && !Array.isArray(remoteQuestion.options)) {
      Object.entries(remoteQuestion.options).forEach(([key, value]) => {
        optionMap[key] = String(value || '').trim();
      });
      const images = remoteQuestion.option_images && typeof remoteQuestion.option_images === 'object'
        ? remoteQuestion.option_images
        : {};
      Object.keys(optionMap).forEach(key => {
        optionImages[key] = String(images[key] || '').trim() || null;
      });
    } else {
      const options = Array.isArray(remoteQuestion?.options)
        ? remoteQuestion.options.map(option => String(option || '').trim())
        : [];
      options.forEach((option, optionIndex) => {
        optionMap[optionKeys[optionIndex] || `O${optionIndex + 1}`] = option;
      });
      const images = Array.isArray(remoteQuestion?.option_images) ? remoteQuestion.option_images : [];
      Object.keys(optionMap).forEach((key, optionIndex) => {
        optionImages[key] = String(images[optionIndex] || '').trim() || null;
      });
    }

    const populatedKeys = Object.keys(optionMap).filter(key => optionMap[key] || optionImages[key]);
    if (populatedKeys.length < 2) return null;

    const rawAnswer = String(remoteQuestion?.answer || '').trim();
    const upperAnswer = rawAnswer.toUpperCase();
    const answerKey = populatedKeys.includes(upperAnswer)
      ? upperAnswer
      : populatedKeys.find(key => optionMap[key] === rawAnswer);
    if (!answerKey) return null;

    const optionValues = populatedKeys.map(key => optionMap[key]);
    const isTrueFalse =
      populatedKeys.length === 2 &&
      optionValues.some(option => /^true$/i.test(option)) &&
      optionValues.some(option => /^false$/i.test(option));

    return {
      q_id      : remoteQuestion.q_id || `${quizMeta.quiz_id}_q_${index + 1}`,
      batch     : quizMeta.batch || '',
      subject   : quizMeta.subject || '',
      chapter   : quizMeta.chapter || '',
      question  : String(remoteQuestion.question || '').trim(),
      options   : optionMap,
      option_images: optionImages,
      answer    : answerKey,
      type      : isTrueFalse ? 'tf' : 'mcq',
      image     : remoteQuestion.image || null,
      explanation: String(remoteQuestion?.explanation || '').trim(),
      source    : 'api',
      synced    : true,
      synced_at : Date.now(),
      difficulty: 'medium',
      tags      : [],
      ...(remoteQuestion.marks !== undefined && remoteQuestion.marks !== null ? { marks: remoteQuestion.marks } : {}),
      ...(remoteQuestion.negative_marks !== undefined && remoteQuestion.negative_marks !== null
        ? { negative_marks: remoteQuestion.negative_marks }
        : {}),
    };
  }

  function _buildFallbackSections(quizId, questions, timerValue = 0) {
    if (!questions.length) return [];

    const uniformType = questions.every(question => question.type === questions[0].type)
      ? questions[0].type
      : 'mcq';

    return [{
      id            : `sec_${quizId}_1`,
      label         : 'Section A',
      type          : uniformType,
      question_ids  : questions.map(question => question.q_id),
      timer         : Number(timerValue || 0) || 0,
      positive_marks: 1,
      negative_marks: 0,
    }];
  }

  async function _cacheRemoteQuiz(remoteQuiz) {
    const localId  = remoteQuiz?.quiz_id || `remote_${remoteQuiz?.id || Date.now()}`;
    const existing = await DB.getQuiz(localId).catch(() => null);
    const remoteQuestions = Array.isArray(remoteQuiz?.questions)
      ? remoteQuiz.questions
          .map((question, index) => _toLocalQuizQuestion(question, remoteQuiz, index))
          .filter(Boolean)
      : [];

    // The server sends a quiz the student may not open (free/expired plan)
    // as metadata only, flagged `locked`. Its content must then leave the
    // phone too — keeping the previously cached questions let an expired
    // student keep taking paid tests. A later unlocked copy restores it.
    const locked = remoteQuiz?.locked === true;

    const resolvedQuestions = locked
      ? []
      : remoteQuestions.length
        ? remoteQuestions
        : Array.isArray(existing?.questions)
          ? existing.questions
          : [];

    const resolvedSections = locked
      ? []
      : Array.isArray(remoteQuiz?.sections) && remoteQuiz.sections.length
        ? remoteQuiz.sections
        : resolvedQuestions.length
          ? _buildFallbackSections(localId, resolvedQuestions, remoteQuiz?.timer_value)
          : Array.isArray(existing?.sections)
            ? existing.sections
            : [];

    return DB.saveQuiz({
      ...(existing || {}),
      quiz_id        : localId,
      title          : remoteQuiz?.title || existing?.title || 'Remote Quiz',
      subject        : remoteQuiz?.subject || existing?.subject || '',
      chapter        : remoteQuiz?.chapter || existing?.chapter || '',
      batch          : remoteQuiz?.batch || existing?.batch || API.REMOTE_BATCH,
      sections       : resolvedSections,
      questions      : resolvedQuestions,
      status         : remoteQuiz?.status || existing?.status || 'published',
      shuffle        : !!remoteQuiz?.shuffle,
      timer_mode     : remoteQuiz?.timer_mode || existing?.timer_mode || 'none',
      timer_value    : Number(remoteQuiz?.timer_value || existing?.timer_value || 0) || 0,
      ...((remoteQuiz?.positive_marks ?? existing?.positive_marks) !== undefined
        ? { positive_marks: remoteQuiz?.positive_marks ?? existing?.positive_marks }
        : {}),
      ...((remoteQuiz?.negative_marks ?? existing?.negative_marks) !== undefined
        ? { negative_marks: remoteQuiz?.negative_marks ?? existing?.negative_marks }
        : {}),
      ...((remoteQuiz?.paper_mode || existing?.paper_mode)
        ? { paper_mode: remoteQuiz?.paper_mode || existing?.paper_mode }
        : {}),
      locked,
      source         : 'api',
      synced         : true,
      synced_at      : Date.now(),
      backend_id     : remoteQuiz?.quiz_id || remoteQuiz?.id || existing?.backend_id || localId,
      pending_publish: false,
      last_publish_error: '',
      created_at     : remoteQuiz?.created_at || existing?.created_at,
      updated_at     : remoteQuiz?.updated_at || existing?.updated_at,
      version        : remoteQuiz?.version || existing?.version,
    });
  }

  async function _markAttemptState(attempt, patch = {}) {
    if (!attempt) return null;
    const merged = {
      ...attempt,
      ...patch,
    };

    if (!merged.attempt_id) return merged;
    return DB.saveTestAttempt(merged, { queueOnFailure: false }).catch(() => merged);
  }

  async function _doSubmitAttempt(attempt) {
    // Idempotency guard: re-read IDB state; skip if already synced (drain retry race)
    const current = attempt?.attempt_id
      ? await DB.getAttemptsByQuiz(attempt.quiz_id).then(list =>
          list.find(a => a.attempt_id === attempt.attempt_id)
        ).catch(() => null)
      : null;
    if ((current ?? attempt)?.synced === true) {
      return { synced: true, attempt: current || attempt, skipped: true };
    }

    const response = await API.submitAttempt(attempt);
    const storedAttempt = await _markAttemptState(attempt, {
      synced        : true,
      synced_at     : Date.now(),
      pending_sync  : false,
      sync_error    : '',
      backend_result: response?.data || response || null,
    });

    return {
      synced : true,
      attempt: storedAttempt,
      response,
    };
  }

  // Word Test submission — separate from the classic quiz's submitAttempt
  // above (different payload shape: testId+answers, not a single attempt
  // object) but reuses the exact same queue/drain machinery via the
  // 'submitWordTestAttempt' op tag, so entries never collide with quiz
  // attempts even though both live in the same sync_queue store.
  async function _doSubmitWordTestAttempt(payload) {
    const current = payload?.local_id
      ? await DB.getWordTestAttempt(payload.local_id).catch(() => null)
      : null;
    if (current?.synced === true) {
      return { synced: true, attempt: current, skipped: true };
    }

    const response = await API.submitWordTestAttempt(payload.test_id, payload.answers);
    const stored = await DB.saveWordTestAttempt({
      ...payload,
      synced        : true,
      synced_at     : Date.now(),
      pending_sync  : false,
      sync_error    : '',
      backend_result: response?.data || response || null,
    });

    return { synced: true, attempt: stored, response };
  }

  async function submitWordTestAttempt(localAttempt) {
    if (!_isOnline()) {
      const queued = await DB.saveWordTestAttempt({ ...localAttempt, synced: false, pending_sync: true, sync_error: '' });
      await _enqueue('submitWordTestAttempt', localAttempt);
      return { queued: true, attempt: queued };
    }
    try {
      return await _doSubmitWordTestAttempt(localAttempt);
    } catch (err) {
      if (_isNetworkError(err)) {
        const queued = await DB.saveWordTestAttempt({ ...localAttempt, synced: false, pending_sync: true, sync_error: '' });
        await _enqueue('submitWordTestAttempt', localAttempt);
        return { queued: true, attempt: queued };
      }
      await DB.saveWordTestAttempt({ ...localAttempt, synced: false, pending_sync: false, sync_error: String(err?.message || 'Attempt sync failed') });
      throw err;
    }
  }

  /**
   * Replay queued operations now that we're online.
   * Each successful item is removed; failed items increment their attempt counter
   * and are removed after MAX_RETRY failures.
   */
  async function _drainQueue() {
    if (!_queueReady) await _initQueue();
    const queue = _loadQueue();
    if (!queue.length) return { drained: 0, remaining: 0 };

    let drained = 0;
    const currentCode = await _currentStudentCode();

    for (const item of queue) {
      if (_isForeignResult(item, currentCode)) continue;
      if (item.attempts >= MAX_RETRY) {
        console.warn(`SYNC queue: dropping "${item.op}" after ${MAX_RETRY} failures`);
        await DB.removeSyncItem(item.id).catch(() => {});
        continue;
      }

      try {
        if (item.op === 'publishQuiz') {
          const payload = _normalizeQueuePublishPayload(item.payload);
          await _doPublishQuiz(payload.quizId, payload.opts || {});
        } else if (item.op === 'deltaSync') {
          await _doSyncAll();
        } else if (item.op === 'submitAttempt') {
          await _doSubmitAttempt(item.payload);
        } else if (item.op === 'submitWordTestAttempt') {
          await _doSubmitWordTestAttempt(item.payload);
        }
        await DB.removeSyncItem(item.id).catch(() => {});
        drained++;
      } catch (err) {
        const updated = { ...item, attempts: item.attempts + 1 };
        await DB.updateSyncItem(updated).catch(() => {});
        console.warn(`SYNC queue: "${item.op}" attempt ${updated.attempts} failed — ${err.message}`);
      }
    }

    _queueCache = await DB.getSyncQueue().catch(() => []);
    _notifyStatusListeners();

    if (drained > 0) {
      APP.toast(`${drained} queued item${drained > 1 ? 's' : ''} synced`, 'success');
      if (typeof ADMIN !== 'undefined' && typeof ADMIN.loadQuizList === 'function') {
        Promise.resolve(ADMIN.loadQuizList()).catch(() => {});
      }
      APP.refreshHome().catch(() => {});
    }

    return { drained, remaining: _queueCache.length };
  }

  // ════════════════════════
  // SET / GET API URL
  // ════════════════════════

  /**
   * Validate and persist a new API server URL.
   * Saves to both localStorage (via API module) and IndexedDB settings.
   *
   * @param   {string} url
   * @returns {string} The normalised URL
   * @throws  {Error}  If url is empty or not a valid absolute URL
   */
  function setApiUrl(url) {
    const clean = _validateUrl(url);
    API.setApiUrl(clean);
    DB.setSetting('api_url', clean).catch(() => {});
    _setStatus(_isOnline() ? 'online' : 'offline');
    return clean;
  }

  /** Return the currently configured API base URL. */
  function getApiUrl() {
    return API.getApiUrl();
  }

  // ════════════════════════
  // PUBLISH QUIZ  (internal)
  // ════════════════════════

  /**
   * Core publish logic — no queue wrapping, called by both the
   * public publishQuiz() and the queue drainer.
   */
  async function _doPublishQuiz(quizOrId, opts = {}) {
    const quiz = await _loadQuizSnapshot(quizOrId);
    if (!quiz) throw new Error(`Quiz "${_getQuizId(quizOrId)}" not found`);

    // Idempotency guard: skip if already synced (queue retry race condition)
    if (quiz.synced === true && quiz.status === 'published' && !opts.force) {
      return {
        synced    : true,
        backend_id: quiz.backend_id || quiz.quiz_id,
        status    : 'published',
        quiz,
        skipped   : true,
      };
    }

    const body  = await _buildPublishPayload(quiz);
    // the admin's current login is used; the PIN is no longer kept on the device (security audit 2026-11-22) —
    // when the login has run out, ensureAdminSession asks for the PIN again (the PIN screen opens)
    const token = await API.ensureAdminSession(opts.pin || '');
    const result = await API.request('/quizzes', {
      method : 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body   : JSON.stringify(body),
    });

    const response  = result?.data || result || {};
    const backendId = response.quiz_id || result?.quiz_id || response.id || result?.id || quiz.quiz_id;

    const publishedQuiz = await DB.saveQuiz({
      ...quiz,
      status            : 'published',
      synced            : true,
      synced_at         : Date.now(),
      backend_id        : backendId,
      pending_publish   : false,
      last_publish_error: '',
    });

    return {
      synced    : true,
      backend_id: backendId,
      status    : 'published',
      quiz      : publishedQuiz,
      response,
    };
  }

  // ════════════════════════
  // PUBLISH QUIZ  (public)
  // ════════════════════════

  /**
   * Upload a local quiz to the server.
   * When offline, the operation is queued and replayed on reconnect.
   *
   * @param   {Object|string} quizOrId
   * @param   {Object}  [options]
   * @param   {string}  [options.pin]  Admin PIN (defaults to saved setting)
   * @returns {Object}  Server response, or { queued: true } when offline
   */
  async function publishQuiz(quizOrId, options = {}) {
    const quizId = _getQuizId(quizOrId);
    if (!quizId) throw new Error('Quiz must be saved locally before it can be published');

    if (!_isOnline()) {
      const queuedQuiz = await _markQuizQueued(quizOrId);
      await _enqueue('publishQuiz', { quizId, opts: { pin: options.pin } });
      APP.toast('Offline — quiz queued, will sync on reconnect', 'info');
      return {
        queued: true,
        synced: false,
        status: queuedQuiz?.status || 'draft',
        quiz  : queuedQuiz,
      };
    }

    _setStatus('syncing');
    try {
      const result = await _doPublishQuiz(quizOrId, options);
      _setStatus('online');
      return result;
    } catch (err) {
      if (_isNetworkError(err)) {
        const queuedQuiz = await _markQuizQueued(quizOrId);
        _setStatus('offline');
        await _enqueue('publishQuiz', { quizId, opts: { pin: options.pin } });
        APP.toast('Connection lost — quiz queued for sync', 'info');
        return {
          queued: true,
          synced: false,
          status: queuedQuiz?.status || 'draft',
          quiz  : queuedQuiz,
        };
      }
      await _markPublishFailed(quizOrId, err.message);
      _setStatus('online');
      const msg = err.message || 'Publish failed';
      APP.toast(`Publish failed: ${msg}`, 'error');
      throw err;
    }
  }

  async function retryQueue() {
    if (!_isOnline()) {
      _setStatus('offline');
      return { drained: 0, remaining: _loadQueue().length, offline: true };
    }

    _setStatus('syncing');
    try {
      const result = await _drainQueue();
      _setStatus('online');
      return result;
    } catch (err) {
      _setStatus('offline');
      throw err;
    }
  }

  // Before an account switch: try to upload the current student's waiting
  // results (if online) and report how many are still waiting. Those are not
  // lost on a switch — they upload when this student logs in again here.
  async function flushOwnResults() {
    if (!_queueReady) await _initQueue();
    if (_isOnline()) await retryQueue().catch(() => {});
    const code = await _currentStudentCode();
    _queueCache = await DB.getSyncQueue().catch(() => _queueCache || []);
    const pending = _loadQueue().filter(i => RESULT_OPS.has(i.op) && (!i.owner || i.owner === code) && i.attempts < MAX_RETRY).length;
    return { pending };
  }

  // ════════════════════════
  // SUBMIT ATTEMPT
  // ════════════════════════

  /**
   * Push a finished test attempt to the server.
   * Queued automatically when offline — drained on next sync cycle.
   */
  async function submitAttempt(attempt) {
    if (!_isOnline()) {
      const queuedAttempt = await _markAttemptState(attempt, {
        synced      : false,
        pending_sync: true,
        sync_error  : '',
      });
      await _enqueue('submitAttempt', attempt);
      return { queued: true, attempt: queuedAttempt };
    }
    try {
      return await _doSubmitAttempt(attempt);
    } catch (err) {
      if (_isNetworkError(err)) {
        const queuedAttempt = await _markAttemptState(attempt, {
          synced      : false,
          pending_sync: true,
          sync_error  : '',
        });
        await _enqueue('submitAttempt', attempt);
        return { queued: true, attempt: queuedAttempt };
      }
      await _markAttemptState(attempt, {
        synced      : false,
        pending_sync: false,
        sync_error  : String(err?.message || 'Attempt sync failed'),
      });
      throw err;
    }
  }

  // ════════════════════════
  // FETCH QUIZZES
  // ════════════════════════

  /**
   * Pull published quizzes from the server and upsert them into local DB.
   * Silently skips if the `/quizzes` endpoint returns 404 (not yet implemented).
   *
   * @param   {Object}  [options]
   * @param   {boolean} [options.silent=false]  Suppress console warnings
   * @returns {{ fetched: number }}
   */
  async function fetchQuizzes(options = {}) {
    if (!_isOnline()) return { fetched: 0 };

    let payload;
    const requestedStatus = options.status !== undefined
      ? String(options.status || '').trim().toLowerCase()
      : (API.getAdminToken() ? '' : 'published');
    try {
      if (requestedStatus === 'published') {
        payload = await API.fetchPublishedQuizzes();
      } else {
        const profile = typeof API.getStudentProfile === 'function'
          ? await API.getStudentProfile().catch(() => null)
          : null;
        const adminToken = API.getAdminToken();
        const studentToken = profile?.student_code
          ? await API.ensureStudentSession().catch(() => '')
          : '';
        const token = adminToken || studentToken;
        const query = requestedStatus
          ? `/quizzes?status=${encodeURIComponent(requestedStatus)}`
          : '/quizzes';
        payload = await API.request(query, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
      }
    } catch (err) {
      // 404 means the endpoint isn't live yet — skip silently
      if (/404|not found/i.test(err.message)) return { fetched: 0 };
      if (!options.silent) console.warn('fetchQuizzes:', err.message);
      throw err;
    }

    const remoteList = Array.isArray(payload) ? payload : (payload?.data || []);
    let fetched = 0;
    const seenIds = new Set();

    for (const rq of remoteList) {
      const cachedQuiz = await _cacheRemoteQuiz(rq);
      seenIds.add(cachedQuiz.quiz_id);
      if (cachedQuiz.backend_id) seenIds.add(String(cachedQuiz.backend_id));
      fetched++;
    }

    const cachedQuizzes = await DB.getAllQuizzes().catch(() => []);
    // Tests already on the phone stay on the phone (owner 2026-12-08): an empty list, or one that would wipe most of
    // the saved tests at once, is taken as a server hiccup, not as "the Admin removed them" — nothing is deleted.
    const gone = cachedQuizzes.filter(q => q?.source === 'api' && !seenIds.has(String(q.quiz_id || '')) && !(q.backend_id && seenIds.has(String(q.backend_id))));
    const apiCount = cachedQuizzes.filter(q => q?.source === 'api').length;
    if (gone.length && (!remoteList.length || (gone.length > 5 && gone.length * 2 > apiCount))) {
      console.warn(`fetchQuizzes: server list would remove ${gone.length} of ${apiCount} saved tests — kept them`);
      return { fetched, removed: 0, kept: gone.length };
    }
    let removed = 0;
    for (const cachedQuiz of gone) {
      await DB.deleteQuiz(String(cachedQuiz.quiz_id || ''));
      removed++;
    }

    return { fetched, removed };
  }

  // ── Student tests: only what changed (owner 2026-11-27) ──
  // Before: any change in the class's tests (one Admin edit) and the daily full sync downloaded EVERY test with its
  // questions again (~5.5 MB for a full-access student). Now the app asks each test's version (a few KB) and
  // downloads just the new / changed / newly (un)locked ones; tests no longer offered leave the phone as before.
  // The versions it has are kept in a setting; a test missing on the phone is fetched even if its version matches.
  // An older server (no versions) or a first run without saved versions → the whole list, as before.
  const QUIZ_VER_KEY = 'quiz_versions';   // { student_code, v: { quiz_id: "updated|version|L/U" } }
  async function fetchQuizzesDelta(code) {
    if (!_isOnline()) return { fetched: 0 };
    let versions = null;
    try { versions = await API.fetchQuizVersions?.(); } catch (err) { if (!/404|not found/i.test(err.message)) throw err; }
    const saved = await DB.getSetting(QUIZ_VER_KEY, null).catch(() => null);
    const have = saved && saved.student_code === code && saved.v ? saved.v : null;
    if (!versions || !have) {
      const r = await fetchQuizzes({ silent: true, status: 'published' });
      if (versions) await DB.setSetting(QUIZ_VER_KEY, { student_code: code, v: versions }).catch(() => {});
      return { ...r, mode: 'full' };
    }
    const local = new Map();
    for (const q of await DB.getAllQuizzes().catch(() => [])) if (q && q.source === 'api') local.set(String(q.quiz_id), q);
    const ids = Object.keys(versions);
    const need = ids.filter(id => have[id] !== versions[id] || !local.has(id)
      || (versions[id].endsWith('|U') && !(local.get(id).questions || []).length));   // open but empty on the phone
    // most of it changed (a new class, a long time away): one whole download is cheaper than many small ones
    if (need.length > Math.max(40, ids.length * 0.6)) {
      const r = await fetchQuizzes({ silent: true, status: 'published' });
      await DB.setSetting(QUIZ_VER_KEY, { student_code: code, v: versions }).catch(() => {});
      return { ...r, mode: 'full' };
    }
    const next = {};
    for (const id of ids) if (have[id] === versions[id] && local.has(id)) next[id] = versions[id];
    let fetched = 0;
    for (let i = 0; i < need.length; i += 40) {
      const part = need.slice(i, i + 40);
      const list = await API.fetchQuizzesByIds(part);
      for (const rq of list) {
        const c = await _cacheRemoteQuiz(rq);
        if (versions[c.quiz_id] !== undefined) next[c.quiz_id] = versions[c.quiz_id];
        fetched++;
      }
    }
    // tests no longer offered to this student leave the phone (same rule as the whole list)
    let removed = 0;
    const keep = new Set(ids);
    const gone = [...local].filter(([id, q]) => !(keep.has(id) || (q.backend_id && keep.has(String(q.backend_id)))));
    // saved tests stay when the server's list looks wrong (empty, or most tests gone at once) — owner 2026-12-08
    const wipe = gone.length && (!ids.length || (gone.length > 5 && gone.length * 2 > local.size));
    if (wipe) console.warn(`quiz delta: server list would remove ${gone.length} of ${local.size} saved tests — kept them`);
    else for (const [id] of gone) { await DB.deleteQuiz(id); removed++; }
    if (wipe) return { fetched, removed: 0, kept: gone.length, mode: 'delta' };
    await DB.setSetting(QUIZ_VER_KEY, { student_code: code, v: next }).catch(() => {});
    return { fetched, removed, mode: 'delta', asked: need.length };
  }

  async function refreshQuiz(quizId, options = {}) {
    const cleanId = String(quizId || '').trim();
    if (!cleanId) throw new Error('Quiz id is required');

    let remoteError = null;
    if (_isOnline() && !options.cacheOnly) {
      try {
        const remoteQuiz = await API.fetchQuizById(cleanId);
        return await _cacheRemoteQuiz(remoteQuiz);
      } catch (err) {
        remoteError = err;
        if (!_isNetworkError(err)) {
          throw err;
        }
      }
    }

    const cachedQuiz = await DB.getQuiz(cleanId).catch(() => null);
    if (cachedQuiz) return cachedQuiz;
    if (remoteError) throw remoteError;
    return null;
  }

  // ════════════════════════
  // SLS NOTES — offline-cache refresh (mirrors refreshQuiz above)
  // ════════════════════════

  async function refreshSlsChapters() {
    if (!_isOnline()) return null;
    const chapters = await API.fetchSlsChapters();
    await DB.saveChaptersCache(chapters).catch(() => {});
    return chapters;
  }

  async function refreshSlsConcepts(chapterId) {
    if (!_isOnline()) return null;
    const concepts = await API.fetchSlsConcepts(chapterId);
    await DB.saveConceptsCache(chapterId, concepts).catch(() => {});
    return concepts;
  }

  async function refreshSlsConcept(conceptId) {
    if (!_isOnline()) return null;
    const concept = await API.fetchSlsConcept(conceptId);
    if (concept) await DB.saveConceptCache(concept).catch(() => {});
    return concept;
  }

  // ════════════════════════
  // FULL SYNC  (internal)
  // ════════════════════════

  /**
   * Runs all three sync streams in parallel.
   * Individual failures are caught and logged but do NOT abort the others.
   */
  // ── Admin: download only what changed (Admin audit 2026-11-27) ──
  // The Admin used to download every test (~20 MB), 1,000 questions and the lessons every 5 minutes and each time its
  // browser tab came back — the server ran out of memory. Now it asks GET /admin/sync-state (~200 bytes) and downloads
  // a part only when its fingerprint changed; everything at least every few hours (server hint), and always with the
  // "Delta Sync" button. A part's fingerprint is kept only after its download worked.
  const ADMIN_FP_KEY = 'admin_sync_fp';   // { questions, lessons, quizzes, fullAt }
  async function _adminPlan(force) {
    const st = await API.fetchAdminSyncState?.().catch(() => null);
    if (!st) return { st: null, full: true, need: { questions: true, lessons: true, quizzes: true } };
    const old = (await DB.getSetting(ADMIN_FP_KEY, null).catch(() => null)) || {};
    const full = !!force || !old.fullAt || Date.now() - old.fullAt > (Number(st.fullEverySec) || 10800) * 1000;
    return { st, full, old, need: { questions: full || old.questions !== st.questions, lessons: full || old.lessons !== st.lessons, quizzes: full || old.quizzes !== st.quizzes } };
  }
  async function _adminSaveFp(plan, done) {
    if (!plan.st) return;
    const fp = { ...(plan.old || {}) };
    for (const k of ['questions', 'lessons', 'quizzes']) if (done[k]) fp[k] = plan.st[k];
    // a part that failed has no fingerprint, so the next cycle tries just that part again (not everything)
    if (plan.full) fp.fullAt = Date.now();
    await DB.setSetting(ADMIN_FP_KEY, fp).catch(() => {});
  }
  // the Admin opening (after the PIN): only the questions, and only if they changed
  async function adminSyncQuestions() {
    if (!API.getAdminToken()) return [];
    const plan = await _adminPlan(false);
    if (!plan.need.questions) return [];
    const got = await API.syncServerQuestions();
    await _adminSaveFp({ ...plan, full: false }, { questions: true });
    return got;
  }

  async function _doSyncAll(apiUrl, opts = {}) {
    if (apiUrl) setApiUrl(apiUrl);   // throws on invalid URL, intentional

    if (API.getAdminToken()) {
      const plan = await _adminPlan(!!opts.force);
      const done = { questions: !plan.need.questions, lessons: !plan.need.lessons, quizzes: !plan.need.quizzes };
      const [syncedQ, syncedL, qz] = await Promise.all([
        plan.need.questions ? API.syncServerQuestions().then(r => { done.questions = true; return r; }).catch(err => { console.warn('SYNC questions:', err.message); return []; }) : [],
        plan.need.lessons ? API.syncServerLessons().then(r => { done.lessons = true; return r; }).catch(err => { console.warn('SYNC lessons:', err.message); return []; }) : [],
        plan.need.quizzes ? fetchQuizzes({ silent: true }).then(r => { done.quizzes = true; return r; }).catch(err => { console.warn('SYNC quizzes:', err.message); return { fetched: 0 }; }) : { fetched: 0 },
      ]);
      await _adminSaveFp(plan, done);
      _lastSyncAt = Date.now();
      DB.setSetting('last_sync_at', _lastSyncAt).catch(() => {});
      return { questions: syncedQ, lessons: syncedL, quizzes: qz.fetched || 0 };
    }

    // Use admin question sync when admin token is present; fall back to student sync
    const questionSync = API.getAdminToken()
      ? API.syncServerQuestions().catch(err => { console.warn('SYNC questions:', err.message); return []; })
      // student: the bank's index (core/qbank.js) where the server has it; else the old whole-bank download
      : (typeof QBANK !== 'undefined'
        ? QBANK.refresh().then(ok => (ok ? [] : API.syncStudentQuestions()))
        : API.syncStudentQuestions()
      ).catch(err => { console.warn('SYNC questions (student):', err.message); return []; });

    const [syncedQ, syncedL, { fetched: syncedQz }] = await Promise.all([
      questionSync,
      API.syncServerLessons()
        .catch(err => { console.warn('SYNC lessons:',   err.message); return []; }),
      fetchQuizzes({ silent: true })
        .catch(err => { console.warn('SYNC quizzes:',   err.message); return { fetched: 0 }; }),
    ]);

    _lastSyncAt = Date.now();
    DB.setSetting('last_sync_at', _lastSyncAt).catch(() => {});

    return { questions: syncedQ, lessons: syncedL, quizzes: syncedQz };
  }

  // ════════════════════════
  // DELTA SYNC  (admin panel)
  // ════════════════════════

  /**
   * Full sync triggered from the admin panel's "Delta Sync" button.
   * Optionally sets a new API URL first.
   *
   * @param {string} [apiUrl]  If provided, validates + saves before syncing
   */
  async function deltaSync(apiUrl) {
    if (!_isOnline()) {
      _setStatus('offline');
      APP.toast('Offline — connect to the internet and retry', 'error');
      return;
    }

    if (apiUrl) {
      try { setApiUrl(apiUrl); }
      catch (err) { APP.toast(err.message, 'error'); return; }
    }

    _setStatus('syncing');
    try {
      const { questions, lessons, quizzes } = await _doSyncAll(undefined, { force: true });   // the button: everything
      _setStatus('online');

      const parts = [];
      if (questions.length) parts.push(`${questions.length} question${questions.length !== 1 ? 's' : ''}`);
      if (lessons.length)   parts.push(`${lessons.length} lesson${lessons.length !== 1 ? 's' : ''}`);
      if (quizzes)          parts.push(`${quizzes} quiz${quizzes !== 1 ? 'zes' : ''}`);

      APP.toast(parts.length ? `Synced: ${parts.join(', ')}` : 'Already up to date', 'success');
      APP.refreshHome().catch(() => {});
      return { questions, lessons, quizzes };
    } catch (err) {
      _setStatus('offline');
      APP.toast(`Sync failed: ${err.message}`, 'error');
      throw err;
    }
  }

  // ════════════════════════
  // AUTO-SYNC CYCLE
  // ════════════════════════

  function _runCycle() {
    if (_isSyncing || !_isOnline()) return;
    _isSyncing = true;
    _setStatus('syncing');
    _notifyStatusListeners();

    Promise.resolve()
      .then(() => DB.flushPendingWrites?.())
      .then(result => {
        if (result?.flushed) {
          APP.toast(`${result.flushed} pending local write${result.flushed !== 1 ? 's' : ''} recovered`, 'success');
        }
      })
      .then(() => _drainQueue())
      .then(() => _doSyncAll())
      .then(() => APP.refreshHome().catch(() => {}))
      .catch(err => console.warn('SYNC cycle:', err.message))
      .finally(() => {
        _isSyncing = false;
        _setStatus(_isOnline() ? 'online' : 'offline');
        _notifyStatusListeners();
      });
  }

  // ── Student change-fingerprint sync ──────────────────────────────
  // Each cycle first asks GET /student/sync-state (~180 bytes) and only
  // downloads the parts whose fingerprint changed, instead of re-downloading
  // every quiz (with questions), every question and the profile each time.
  // A FULL sync (all three) still happens: on the first cycle of each app
  // launch, when forced (requestFullSync after a payment), when the server's
  // `access` marker changes (payment, expiry, class change), and at least every
  // `fullEverySec` (safety net). If sync-state is unavailable — old backend,
  // SYNC_STATE_DISABLED, or any error — the cycle is a full sync exactly as before.
  // A fingerprint is only stored after its download succeeded, so a failed
  // fetch is retried on the next cycle.
  const STUDENT_FP_KEY = 'student_sync_fp'; // { student_code, quizzes, questions, access, fullAt }
  let _studentFp      = null;
  // App launch (audit 2026-11-21): the first cycle used to be a FULL download every time — the whole question
  // bank and every quiz, even when nothing had changed. Now it trusts the fingerprints like every other cycle,
  // and is full only when: no full sync yet on this phone, the hourly full sync is due, access changed,
  // the server can't answer sync-state, or the phone's own copy looks incomplete (fewer quizzes / questions
  // than the server counts — e.g. storage was cleared). Payment / re-login still force a full sync.
  // Back to the old way without an app update: Render SYNC_STATE_DISABLED=1 (or a small SYNC_FULL_SEC).
  let _forceFullNext  = false;
  let _launchCycle    = true;
  let _lastStudentCheckAt = 0;
  let _studentHints   = null;               // { checkEverySec, resumeMinSec, fullEverySec } from server

  async function _loadStudentFp() {
    const code = (await API.getStudentProfile?.().catch(() => null))?.student_code || '';
    if (!_studentFp) _studentFp = await DB.getSetting(STUDENT_FP_KEY, null).catch(() => null) || {};
    if (_studentFp.student_code !== code) _studentFp = { student_code: code }; // other account: start over
    return _studentFp;
  }

  // Free-chapter list, saved for EVERY student (not only free-plan ones) so a
  // phone whose subscription runs out while offline still knows which
  // chapters stay open. Refreshed on each full sync (launch, hourly, access
  // change); the running app is told so cached lock decisions (app.js
  // free-chapter keys, Notes lock icons) update without a restart.
  async function _refreshFreeChapters() {
    try {
      const list = await API.fetchStudentFreeChapters?.();
      if (!Array.isArray(list)) return;
      await DB.setSetting('free_chapters', list);
      window.dispatchEvent(new CustomEvent('teachingboard:access-refresh'));
    } catch { /* keep the previously saved list */ }
  }

  // Which part of the phone's copy is short: fewer published quizzes / questions of the student's classes than
  // the server counts (each fingerprint starts with that count). Unsure → both short (downloaded, as before).
  async function _localGaps(state, qbankMode = false) {
    try {
      const want = f => Number(String(f || '').split(':')[0]) || 0;
      const prof = await API.getStudentProfile?.();
      const mine = new Set((prof?.assigned_batches || []).map(b => String(b || '').trim()).filter(Boolean));
      if (!mine.size) return { quizzes: true, questions: !qbankMode };
      const qz = (await DB.getQuizzesByStatus('published')).filter(q => mine.has(String(q.batch || '').trim())).length;
      // chapter-wise bank: core/qbank.js knows what is missing; the whole bank is not read for a count
      if (qbankMode) return { quizzes: qz < want(state.quizzes), questions: false };
      const qs = (await DB.getAllQuestions()).filter(q => mine.has(String(q.batch || '').trim())).length;
      return { quizzes: qz < want(state.quizzes), questions: qs < want(state.questions) };
    } catch { return { quizzes: true, questions: true }; }
  }

  async function _studentSyncOnce(force, launch) {
    const fp = await _loadStudentFp();
    let state = null;
    try { state = await API.fetchSyncState?.(); } catch { state = null; } // old server / offline → legacy full
    _lastStudentCheckAt = Date.now();
    const smart = !!(state && state.enabled);
    _studentHints = smart ? {
      checkEverySec: Number(state.checkEverySec) || 600,
      resumeMinSec:  Number(state.resumeMinSec)  || 120,
      fullEverySec:  Number(state.fullEverySec)  || 3600,
    } : null;

    const fullEveryMs = (_studentHints?.fullEverySec || 3600) * 1000;
    const full = force || !smart || !fp.fullAt || (Date.now() - fp.fullAt) >= fullEveryMs || state.access !== fp.access;
    // The question bank one chapter at a time (core/qbank.js, 2026-11-22) when the server sends
    // its index fingerprint: only the index is fetched, and only when it changed; the chapters
    // themselves come on opening / quietly in the background. No more whole bank every hour.
    const qbankMode = smart && typeof state.qbank === 'string' && typeof QBANK !== 'undefined' && QBANK.usable() !== false;
    const gap = !full && launch ? await _localGaps(state, qbankMode) : { quizzes: false, questions: false };
    const doQuizzes   = full || state.quizzes !== fp.quizzes || gap.quizzes;
    const doQuestions = !qbankMode && (full || state.questions !== fp.questions || gap.questions);
    const doQbank     = qbankMode && state.qbank !== (await QBANK.fp());

    let okQuizzes = false, okQuestions = false, okMe = false;
    const tasks = [];
    if (doQuizzes) tasks.push(fetchQuizzesDelta(fp.student_code)   // only the changed tests (was: all of them)
      .then(() => { okQuizzes = true; })
      .catch(err => console.warn('SYNC quizzes (student cycle):', err.message)));
    if (doQuestions) tasks.push(API.syncStudentQuestions()
      .then(() => { okQuestions = true; })
      .catch(err => console.warn('SYNC questions (student cycle):', err.message)));
    if (doQbank) tasks.push(QBANK.refresh(state.qbank)
      .then(async ok => { if (!ok) await API.syncStudentQuestions(); okQuestions = true; })   // not offered here → the old way
      .catch(err => console.warn('SYNC question index (student cycle):', err.message)));
    else if (qbankMode) { okQuestions = true; QBANK.kick(); }
    // the engine's साठा (Digital Teacher): an exam's stock is downloaded only when its version changed
    if (smart && state.sch_stock && typeof state.sch_stock === 'object' && typeof ENGINE_STOCK !== 'undefined')
      tasks.push(ENGINE_STOCK.sync(state.sch_stock).catch(err => console.warn('SYNC sch-stock (student cycle):', err.message)));
    if (full) tasks.push(API.fetchStudentMe()
      .then(() => { okMe = true; })
      .catch(err => console.warn('SYNC profile (student cycle):', err.message)));
    await Promise.all(tasks);

    if (smart) {
      if (okQuizzes)   fp.quizzes   = state.quizzes;
      if (okQuestions) fp.questions = state.questions;
    } else {
      delete fp.quizzes; delete fp.questions; // unknown — compare afresh once sync-state is back
    }
    if (full && okQuizzes && okQuestions && okMe) {
      fp.fullAt = Date.now();
      fp.access = smart ? state.access : undefined;
      _forceFullNext = false;
    }
    if (full || doQuizzes) await _refreshFreeChapters();   // a free-chapter change also changes the quizzes fingerprint
    DB.setSetting(STUDENT_FP_KEY, fp).catch(() => {});
    return { changed: tasks.length > 0, full, smart };
  }

  // A request that arrives while a cycle is already running (e.g. the
  // internet-back event, with offline results waiting to upload) used to be
  // dropped and wait for the next 10-min tick. It now schedules one more
  // cycle right after the current one finishes.
  let _studentRerunPending = false;

  function _runStudentCycle(opts) {
    if (_studentSyncing) { _studentRerunPending = true; return Promise.resolve(null); }
    if (!_isOnline()) return Promise.resolve(null);
    if (!API.getStudentToken()) return Promise.resolve(null); // no student logged in — skip silently
    _studentSyncing = true;
    _setStatus('syncing');
    const force = !!(opts && opts.force) || _forceFullNext;
    const launch = _launchCycle; _launchCycle = false;
    let result = null;

    return Promise.resolve()
      .then(() => _drainQueue())
      .then(() => _studentSyncOnce(force, launch))
      .then(r => {
        result = r;
        // Nothing downloaded → nothing on Home can have changed; skip the re-render.
        if (r.changed && typeof APP !== 'undefined' && typeof APP.refreshHome === 'function') {
          return Promise.resolve(APP.refreshHome()).catch(() => {});
        }
        return null;
      })
      .catch(err => console.warn('SYNC student cycle:', err.message))
      .finally(() => {
        _studentSyncing = false;
        _setStatus(_isOnline() ? 'online' : 'offline');
        if (_studentRerunPending) {
          _studentRerunPending = false;
          setTimeout(() => _runStudentCycle(), 0);
        }
      })
      .then(() => result);
  }

  // ════════════════════════
  // AUTO-SYNC  (public entry point)
  // ════════════════════════

  /**
   * Called once by app.js on startup.
   * Restores the saved API URL, sets up periodic sync, and wires
   * the online/offline events exactly once.
   */
  async function autoSync() {
    await _initQueue();   // migrate localStorage queue → IDB, warm cache

    // Restore persisted API URL — ignore stale localhost URLs on Capacitor native
    const savedUrl = await DB.getSetting('api_url', '').catch(() => '');
    const isNative = !!(window.Capacitor?.isNativePlatform?.() || (window.location?.protocol === 'https:' && window.location?.hostname === 'localhost'));
    const isStaleLocal = isNative && /localhost|127\.0\.0\.1/.test(savedUrl);
    try { setApiUrl((!isStaleLocal && savedUrl) || API.DEFAULT_API_URL); } catch { /* ignore stale bad URL */ }

    _lastSyncAt = Number(await DB.getSetting('last_sync_at', 0).catch(() => 0)) || 0;

    _setStatus(_isOnline() ? 'online' : 'offline');

    // Start the repeating interval
    startAutoSync();
    _wireVisibilityPause();

    // Wire online/offline exactly once; debounce rapid on/off/on flapping
    if (!_onlineWired) {
      _onlineWired = true;
      window.addEventListener('online', () => {
        _setStatus('online');
        clearTimeout(_onlineDebounce);
        _onlineDebounce = setTimeout(_runCycle, 2500);
      });
      window.addEventListener('offline', () => {
        clearTimeout(_onlineDebounce);
        _setStatus('offline');
        _notifyStatusListeners();
      });
    }

    // Fire an immediate background cycle without blocking app startup
    if (_isOnline()) {
      setTimeout(_runCycle, 0);
    }
  }

  async function autoSyncStudent() {
    await _initQueue();

    const savedUrl = await DB.getSetting('api_url', '').catch(() => '');
    const isNative2 = !!(window.Capacitor?.isNativePlatform?.() || (window.location?.protocol === 'https:' && window.location?.hostname === 'localhost'));
    const isStaleLocal2 = isNative2 && /localhost|127\.0\.0\.1/.test(savedUrl);
    try { setApiUrl((!isStaleLocal2 && savedUrl) || API.DEFAULT_API_URL); } catch {}

    _setStatus(_isOnline() ? 'online' : 'offline');

    startStudentAutoSync();
    _wireVisibilityPause();

    if (!_studentOnlineWired) {
      _studentOnlineWired = true;
      window.addEventListener('online', () => {
        _setStatus('online');
        clearTimeout(_onlineDebounce);
        _onlineDebounce = setTimeout(_runStudentCycle, 2500);
      });
      window.addEventListener('offline', () => {
        clearTimeout(_onlineDebounce);
        _setStatus('offline');
      });
    }

    if (_isOnline()) {
      setTimeout(_runStudentCycle, 0);
    }
  }

  // ════════════════════════
  // INTERVAL MANAGEMENT
  // ════════════════════════

  function startAutoSync() {
    if (_autoInterval) return;
    _autoInterval = setInterval(_runCycle, AUTO_MS);
  }

  function stopAutoSync() {
    if (_autoInterval) { clearInterval(_autoInterval); _autoInterval = null; }
  }

  // Student ticks are a self-rescheduling timeout rather than a fixed
  // setInterval, so the gap follows the server's `checkEverySec` hint
  // (default 10 min) once sync-state answers, and stays at the old 2 min
  // while it doesn't (old backend / kill switch — each tick is then a full sync).
  let _studentAutoRunning = false;

  function _studentTickMs() {
    return _studentHints ? _studentHints.checkEverySec * 1000 : STUDENT_AUTO_MS;
  }

  function _scheduleStudentTick() {
    clearTimeout(_studentAutoInterval);
    _studentAutoInterval = setTimeout(() => {
      _studentAutoInterval = null;
      Promise.resolve(_runStudentCycle()).finally(() => {
        if (_studentAutoRunning) _scheduleStudentTick();
      });
    }, _studentTickMs());
  }

  function startStudentAutoSync() {
    if (_studentAutoRunning) return;
    _studentAutoRunning = true;
    _scheduleStudentTick();
  }

  function stopStudentAutoSync() {
    _studentAutoRunning = false;
    clearTimeout(_studentAutoInterval);
    _studentAutoInterval = null;
  }

  // Payment activated / renewed: the next cycle must be a FULL sync so newly
  // unlocked tests and questions arrive at once. Runs one shortly (callers may
  // still be re-logging in) and keeps the flag until a full sync succeeds.
  // Also restarts the timer, which the expired→renew flow stops.
  function requestFullSync() {
    _forceFullNext = true;
    startStudentAutoSync();
    // If a regular cycle happens to be running at that moment, the forced one
    // would be skipped and wait for the next 10-min tick — retry a few times.
    let tries = 0;
    const attempt = () => {
      tries++;
      const busy = _studentSyncing;
      Promise.resolve(_runStudentCycle({ force: true })).then(r => {
        if (!r && busy && _forceFullNext && tries < 10) setTimeout(attempt, 2000);
      });
    };
    setTimeout(attempt, 1500);
  }

  // After any student login: make sure background sync is running. Several
  // flows stop it (expired→renew, auth error → re-login) and nothing restarted
  // it until the app was relaunched. No-op when it is already running, so it
  // never adds a duplicate download.
  function ensureStudentSync() {
    if (_studentAutoRunning || !API.getStudentToken()) return;
    startStudentAutoSync();
    setTimeout(() => _runStudentCycle(), 0);
  }

  // Coming back to the app re-checks right away only if the last check is
  // older than `resumeMinSec` (default 2 min) — a quick hop to WhatsApp and
  // back no longer costs a sync. Without sync-state hints it re-checks every
  // time, as before.
  function _resumeStudentSync() {
    startStudentAutoSync();
    const minMs = _studentHints ? _studentHints.resumeMinSec * 1000 : 0;
    if (Date.now() - _lastStudentCheckAt >= minMs) setTimeout(_runStudentCycle, 0);
  }

  // Pause both auto-sync intervals while the app is backgrounded (Home
  // button, screen lock, app switch) and resume — with an immediate catch-up
  // sync — once it's foregrounded again. Without this, an app left open but
  // untouched still polls forever, so the backend never gets the 15-minute
  // idle gap a free-tier host needs to spin down (this is what silently
  // burned through Render's free-tier monthly instance-hours).
  function _wireVisibilityPause() {
    if (_visibilityWired) return;
    _visibilityWired = true;
    if (typeof document === 'undefined') return;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        _wasAutoRunning = !!_autoInterval;
        _wasStudentAutoRunning = _studentAutoRunning;
        stopAutoSync();
        stopStudentAutoSync();
      } else {
        // back to the Admin's tab: the 5-minute rhythm again; a cycle now only if one is due (it used to download
        // everything on every switch, e.g. Ads Manager ↔ Admin — Admin audit 2026-11-27)
        if (_wasAutoRunning) { startAutoSync(); if (Date.now() - _lastSyncAt >= AUTO_MS) setTimeout(_runCycle, 0); }
        if (_wasStudentAutoRunning) _resumeStudentSync();
      }
    });
  }

  // ════════════════════════
  // LEGACY ALIAS
  // ════════════════════════

  /** @deprecated  Use autoSync() — kept so older callers don't break. */
  async function preloadRemoteQuiz() {
    return autoSync();
  }

  // ════════════════════════
  // PUBLIC API
  // ════════════════════════

  function getSyncStatus() {
    return _buildSyncStatus();
  }

  function onSyncStatusChange(cb) {
    if (typeof cb === 'function' && !_statusListeners.includes(cb)) {
      _statusListeners.push(cb);
    }
    return () => { _statusListeners = _statusListeners.filter(l => l !== cb); };
  }

  return {
    // Configuration
    setApiUrl,
    getApiUrl,

    // Quiz sync
    adminSyncQuestions,
    publishQuiz,
    retryQueue,
    fetchQuizzes,
    fetchQuizzesDelta,
    refreshQuiz,

    // SLS Notes offline-cache refresh
    refreshSlsChapters,
    refreshSlsConcepts,
    refreshSlsConcept,

    // Attempt sync
    submitAttempt,
    submitWordTestAttempt,

    // Full sync
    deltaSync,

    // Lifecycle
    autoSync,
    autoSyncStudent,
    startAutoSync,
    stopAutoSync,
    startStudentAutoSync,
    stopStudentAutoSync,
    requestFullSync,
    flushOwnResults,
    ensureStudentSync,

    // Sync status
    getSyncStatus,
    onSyncStatusChange,

    // Legacy
    preloadRemoteQuiz,
  };

})();

window.SYNC = SYNC;
