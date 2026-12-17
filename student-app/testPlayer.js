/* ════════════════════════════════════════
   testPlayer.js — Student Test Player
   Modes : Practice (instant feedback)
           Exam    (locked, no back-nav)
   Timers: per-question ring  |  full-test bar
   Global: TEST_PLAYER
════════════════════════════════════════ */

const TEST_PLAYER = (() => {
  // ── a short sound when an option is tapped (owner 2026-12-04): practice → right / wrong, exam → a tap;
  //    good marks → a little "ta-da" with the fireworks. Made on the phone (Web Audio), no files. ──
  let _ac = null;
  function _sfx(kind) {
    try {
      _ac = _ac || new (window.AudioContext || window.webkitAudioContext)();
      if (_ac.state === 'suspended') _ac.resume();
      const t = _ac.currentTime;
      const notes = { right: [660, 880], wrong: [240, 180], tap: [520], win: [523, 659, 784, 1047] }[kind] || [520];
      notes.forEach((f, i) => {
        const o = _ac.createOscillator(), g = _ac.createGain(), at = t + i * (kind === 'win' ? 0.12 : 0.09);
        o.type = kind === 'wrong' ? 'triangle' : 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(kind === 'tap' ? 0.12 : 0.2, at + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, at + (kind === 'win' ? 0.3 : 0.15));
        o.connect(g); g.connect(_ac.destination); o.start(at); o.stop(at + 0.32);
      });
    } catch { /* no sound on this phone */ }
  }
  const $ = id => document.getElementById(id);
  // English medium: the player's own words in English (owner 2026-12-06)
  const _EN = () => !!window.ENGINE_APP?.isEnglish?.();
  const _setText = (id, text) => {
    const el = $(id);
    if (el) el.textContent = text ?? '';
    return el;
  };
  const _escHtml = value => String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  // Solution/explanation text: same light markup as Exercise content —
  // **bold** and ```fenced``` code blocks (long-division layouts etc.) —
  // plus KaTeX math via MATH.renderElement() once it's in the DOM.
  function _richSolution(raw) {
    const lines = _escHtml(raw).split('\n');
    const out = [];
    let textBuf = [];
    const flushText = () => { if (textBuf.length) { out.push(`<p>${textBuf.join('<br>')}</p>`); textBuf = []; } };
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (/^\s*```/.test(line)) {
        flushText();
        const block = [];
        let j = i + 1;
        while (j < lines.length && !/^\s*```/.test(lines[j])) { block.push(lines[j]); j++; }
        out.push(`<pre class="ex-code-block">${block.join('\n')}</pre>`);
        i = j + 1;
        continue;
      }
      // "🖼 https://…png" on its own line: a picture of the उकल (Admin › शिष्यवृत्ती प्रश्न: path, compass, queue…)
      // or the picture itself (engine / Digital Teacher: 'data:image/svg+xml;base64,…')
      const pic = line.match(/^\s*🖼\s+(https:\/\/[^\s"'<>]+\.(?:png|jpe?g|webp|gif)|data:image\/(?:svg\+xml|png);base64,[A-Za-z0-9+/=]+)\s*$/i);
      if (pic) { flushText(); out.push(`<img class="sol-fig" src="${pic[1]}" alt="उकलीतील आकृती" loading="lazy">`); i++; continue; }
      textBuf.push(line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'));
      i++;
    }
    flushText();
    return out.join('');
  }

  // Fills and shows/hides a solution box element, rendering math afterward.
  function _renderSolutionBox(solutionEl, explanation) {
    if (!solutionEl) return;
    if (explanation) {
      solutionEl.innerHTML = `💡 ${_richSolution(explanation)}`;
      solutionEl.classList.remove('hidden');
      if (window.MATH) MATH.renderElement(solutionEl);
    } else {
      solutionEl.innerHTML = '';
      solutionEl.classList.add('hidden');
    }
  }

  async function _resolveImageSrc(ref) {
    if (!ref) return null;
    const localSrc = await DB.getImage(ref).catch(() => null);
    // Not on the phone: Cloudinary's light copy (core/imageCache.js lightUrl).
    const remote = String(ref || '').trim();
    return localSrc || (remote ? (window.IMAGE_CACHE ? IMAGE_CACHE.lightUrl(remote) : remote) : null);
  }

  function _getOptionText(q, key) {
    return String(q?.options?.[key] || '').trim();
  }

  function _getOptionImageRef(q, key) {
    return String(q?.option_images?.[key] || '').trim() || null;
  }

  function _hasOptionContent(q, key) {
    return !!_getOptionText(q, key) || !!_getOptionImageRef(q, key);
  }

  function _getAnswerFeedbackText(q, key) {
    const text = _getOptionText(q, key);
    if (text) return text;
    if (_getOptionImageRef(q, key)) return 'Image option';
    return '';
  }

  async function _buildOptionMarkup(q, key) {
    const text = _getOptionText(q, key);
    const imageSrc = await _resolveImageSrc(_getOptionImageRef(q, key));
    return `
      <span class="option-key">${_escHtml(key)})</span>
      <span class="option-body">
        ${text ? `<span class="option-text${imageSrc ? ' option-text-with-media' : ''}">${_escHtml(text)}</span>` : ''}
        ${imageSrc ? `<span class="option-media"><img src="${_escHtml(imageSrc)}" alt="Option ${_escHtml(key)} image" loading="lazy" decoding="async" /></span>` : ''}
      </span>
    `;
  }

  function _formatTimerValue(seconds) {
    if (!document.body.classList.contains('mode-board')) return String(seconds);
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  // ════════════════════════
  // STATE
  // ════════════════════════

  let state = {
    quiz         : null,
    questions    : [],
    current      : 0,
    answers      : {},     // { q_id: { given, correct, time_ms, skipped } }
    mode         : 'practice',
    answered     : false,
    qStartTime   : null,
    startTime    : null,

    perQInterval : null,
    perQRemaining: 0,

    fullInterval : null,
    fullRemaining: 0,
    fullTotal    : 0,

    locked          : false,
    _lockBefore     : null,
    _lockKeydown    : null,
    _lockVis        : null,
    _lockContext    : null,
    _tabSwitchCount : 0,
    actionLocked    : false,
    actionLockTimer : null,
  };

  function _beginActionLock(delay = 300) {
    if (state.actionLocked) return true;
    state.actionLocked = true;
    if (state.actionLockTimer) clearTimeout(state.actionLockTimer);
    state.actionLockTimer = setTimeout(() => {
      state.actionLocked = false;
      state.actionLockTimer = null;
    }, delay);
    return false;
  }

  // ════════════════════════
  // START TEST
  // ════════════════════════

  async function _resolveQuizForStart(quiz_id) {
    const cachedQuiz = await DB.getQuiz(quiz_id).catch(() => null);

    if (cachedQuiz) {
      // Background-refresh so next open gets latest — don't wait for it (a Digital Teacher test lives only on the phone)
      if (cachedQuiz.source !== 'engine' && window.SYNC?.refreshQuiz && navigator.onLine) {
        SYNC.refreshQuiz(quiz_id).catch(() => {});
      }
      return cachedQuiz;
    }

    // No cache — try server
    if (navigator.onLine && window.SYNC?.refreshQuiz) {
      return SYNC.refreshQuiz(quiz_id);
    }

    // Offline + no cache → clear error
    const fallback = await DB.getQuiz(quiz_id).catch(() => null);
    if (!fallback) {
      throw new Error('Internet नाही! हा quiz offline साठी download झालेला नाही. एकदा online होऊन quiz उघडा म्हणजे पुढच्या वेळी offline पण चालेल.');
    }
    return fallback;
  }

  // Shows the instructions modal and resolves true only if the student
  // ticks "I have read the instructions" and presses Start; false if they
  // close/cancel. Uses the plain openModal/closeModal(id) pair from ui.js —
  // same generic .modal-overlay markup already styled app-wide.
  // intro: true → the Digital Teacher's test page (no tick box, "▶ सुरू करा" at once)
  function _showInstructionsGate(instructionsText, intro = false) {
    return new Promise(resolve => {
      const textEl  = $('instr-gate-text');
      const ackBox  = $('instr-gate-ack');
      const startBtn = $('instr-gate-start');
      if (!textEl || !ackBox || !startBtn) { resolve(true); return; } // markup missing — never block the test

      textEl.textContent = instructionsText;
      ackBox.checked = intro;
      startBtn.disabled = !intro;
      const ackRow = ackBox.closest('label'), title = $('instr-gate-title'), oldTitle = title?.textContent, oldBtn = startBtn.textContent;
      if (ackRow) ackRow.style.display = intro ? 'none' : '';
      if (intro) { if (title) title.textContent = '📝 ' + (intro.title || 'Test'); startBtn.textContent = intro.start || (_EN() ? '▶ Start' : '▶ सुरू करा'); }

      const modal = $('instructions-gate-modal');
      const onAckChange = () => { startBtn.disabled = !ackBox.checked; };
      // Closed without Start (phone Back closes it): resolve false, so the
      // caller (and its busy "उघडत आहे" button) is not left waiting forever.
      const closedWatch = modal && new MutationObserver(() => {
        if (modal.classList.contains('hidden')) { cleanup(); resolve(false); }
      });
      const cleanup = () => {
        if (intro) { if (ackRow) ackRow.style.display = ''; if (title) title.textContent = oldTitle; startBtn.textContent = oldBtn; }
        closedWatch?.disconnect();
        ackBox.removeEventListener('change', onAckChange);
        startBtn.removeEventListener('click', onStart);
        UI.closeModal('instructions-gate-modal');
      };
      const onStart = () => { cleanup(); resolve(true); };

      ackBox.addEventListener('change', onAckChange);
      startBtn.addEventListener('click', onStart);
      UI.openModal('instructions-gate-modal');
      closedWatch?.observe(modal, { attributes: true, attributeFilter: ['class'] });
    });
  }

  async function startTest(quiz_id, mode = 'practice') {
    let quiz = null;
    try {
      quiz = await _resolveQuizForStart(quiz_id);
    } catch (err) {
      console.warn('Quiz refresh failed:', err.message);
      APP.toast(`Could not load quiz: ${err.message}`, 'error');
      return;
    }

    if (!quiz) { APP.toast('Quiz not found', 'error'); return; }

    // Paid test on a free/expired plan: offer the subscription, never start
    // it from whatever copy is still cached on the phone.
    if (await APP.isQuizLocked?.(quiz)) {
      APP.offerSubscribe?.();
      return;
    }

    // Free-part visitor: their first name before the first test (guest.js).
    if (window.GUEST?.isActive?.() && !(await GUEST.ensureName())) return;
    // website: one new free test a day (the next one by WhatsApp or in the app)
    if (window.GUEST?.isActive?.() && GUEST.mayStartTest && !(await GUEST.mayStartTest(quiz))) return;

    const hasEmbeddedQuestions = Array.isArray(quiz.questions) && quiz.questions.length > 0;
    const hasSectionRefs = (quiz.sections || []).some(section => section.question_ids?.length);
    if (!hasEmbeddedQuestions && !hasSectionRefs) {
      APP.toast('This quiz has no questions yet', 'error');
      return;
    }

    // Paper Pattern (Mixed) tests can carry exam instructions set by the
    // admin — student must read + tick before the test actually begins.
    // Quizzes without instructions skip this entirely (no behavior change).
    if (quiz.instructions && quiz.instructions.trim()) {
      const proceed = await _showInstructionsGate(quiz.instructions);
      if (!proceed) return;
    } else if (quiz.source === 'engine' && quiz.dt_intro) {
      // Digital Teacher test: its page with the test's name, questions, marks and "▶ सुरू करा"
      const proceed = await _showInstructionsGate(quiz.dt_intro.text, quiz.dt_intro);
      if (!proceed) return;
    }

    let questions = await _loadQuizQuestions(quiz);
    if (window.Q_REPORT?.clean) questions = await Q_REPORT.clean(quiz, questions);   // a reported question is out of the test (another in its place)

    if (!questions.length) { APP.toast('Could not load questions', 'error'); return; }

    // Reset state — stop any timers from a previous session first
    _stopAllTimers();
    state.quiz          = quiz;
    state.questions     = questions;
    state.current       = 0;
    state.gateDone      = false;   // free part: the name + parent's number sheet, once per test
    state.gatePaused    = false;   // timers wait while that sheet is open
    state.answers       = {};
    state.mode          = mode;
    state.answered      = false;
    state.qStartTime    = null;
    state.startTime     = Date.now();
    state.locked          = false;
    state.perQInterval    = null;
    state.fullInterval    = null;
    state.perQRemaining   = 0;
    state.fullRemaining   = 0;
    state.fullTotal       = 0;
    state._lockBefore     = null;
    state._lockKeydown    = null;
    state._lockVis        = null;
    state._lockContext    = null;
    state._tabSwitchCount = 0;
    state.actionLocked    = false;

    // a Digital Teacher test left half-way: its answers come back, it goes on from the first one not answered
    if (quiz.source === 'engine') {
      const r = await DB.getSetting(RESUME_KEY, null).catch(() => null);
      if (r && r.quiz_id === quiz.quiz_id && r.answers && typeof r.answers === 'object') {
        state.answers = r.answers;
        const i = questions.findIndex(q => !state.answers[q.q_id]);
        state.current = i < 0 ? questions.length - 1 : i;
      }
    }

    // Header
    _setText('tp-quiz-title', quiz.title || 'Quiz');
    const badge      = $('tp-mode-badge');
    if (badge) {
    badge.textContent = mode === 'exam' ? '🔒 Exam' : '📖 Practice';
    badge.className   = `quiz-mode-badge tp-mode-${mode}`;
    }

    // Show quiz view, hide results
    $('tp-quiz-view')?.classList.remove('hidden');
    $('tp-results-view')?.classList.add('hidden');

    // Prev / Skip buttons — hidden in exam mode
    $('tp-prev')?.classList.toggle('hidden', mode === 'exam');
    $('tp-skip')?.classList.toggle('hidden', mode === 'exam');

    if (mode === 'exam') _lockExamMode();

    APP.showScreen('test-player');
    APP.setBreadcrumb(quiz.title || 'Test');

    // Full-test timer
    if (quiz.timer_mode === 'full_test' && quiz.timer_value > 0) {
      state.fullTotal = quiz.timer_value;
      _startFullTimer(quiz.timer_value);
    }

    _renderQuestion();
  }

  // ════════════════════════
  // LOAD QUESTIONS
  // ════════════════════════

  function _decorateQuestionForPlay(question, quiz, section = {}, sectionIndex = 0) {
    // Per-question marks (denormalized at publish time) win first — this is
    // what makes a server-fetched quiz score correctly even if `sections`
    // were ever lost, since marks ride on the question itself.
    const posMarks = question.marks ?? section.positive_marks ?? quiz.positive_marks ?? 1;
    const negMarks = question.negative_marks ?? section.negative_marks ?? quiz.negative_marks ?? 0;
    const secTimer = section.timer ?? quiz.timer_value ?? 30;

    return {
      ...question,
      _secIdx  : sectionIndex,
      _secLabel: section.label || `Section ${sectionIndex + 1}`,
      _secType : section.type || question.type || 'mcq',
      _posMarks: posMarks,
      _negMarks: negMarks,
      _secTimer: secTimer,
    };
  }

  async function _loadQuizQuestions(quiz) {
    const embeddedQuestions = Array.isArray(quiz.questions)
      ? quiz.questions.filter(Boolean)
      : [];

    if (embeddedQuestions.length) {
      const qMap = new Map(embeddedQuestions.map(question => [question.q_id, question]));
      const sections = Array.isArray(quiz.sections) && quiz.sections.length
        ? quiz.sections
        : [{
            id           : `sec_${quiz.quiz_id}_1`,
            label        : 'Section A',
            type         : embeddedQuestions.every(question => question.type === embeddedQuestions[0]?.type)
              ? embeddedQuestions[0]?.type || 'mcq'
              : 'mcq',
            question_ids : embeddedQuestions.map(question => question.q_id),
            timer        : quiz.timer_value ?? 30,
            positive_marks: quiz.positive_marks ?? 1,
            negative_marks: quiz.negative_marks ?? 0,
          }];

      const flat = [];
      sections.forEach((section, sectionIndex) => {
        const ids = Array.isArray(section.question_ids) && section.question_ids.length
          ? section.question_ids
          : embeddedQuestions.map(question => question.q_id);

        ids.forEach(q_id => {
          const question = qMap.get(q_id);
          if (!question) return;
          flat.push(_decorateQuestionForPlay(question, quiz, section, sectionIndex));
        });
      });

      const uniqueFlat = flat.length
        ? flat
        : embeddedQuestions.map((question, index) =>
            _decorateQuestionForPlay(question, quiz, { label: 'Section A', type: question.type || 'mcq' }, index)
          );

      return _mixFig(quiz, uniqueFlat);
    }

    // an old-style test that only lists bank question ids: its chapter's bank must be on the phone
    if (quiz.batch && quiz.chapter) await window.QBANK?.ensureChapter?.(quiz.batch, quiz.subject || '', quiz.chapter);
    const batchQs = await DB.getQuestionsByBatch(quiz.batch || '');
    const allQs   = batchQs.length ? batchQs : await DB.getAllQuestions();
    const qMap    = Object.fromEntries(allQs.map(q => [q.q_id, q]));
    const flat    = [];

    (quiz.sections || []).forEach((section, sectionIndex) => {
      (section.question_ids || []).forEach(q_id => {
        const question = qMap[q_id];
        if (!question) return;
        flat.push(_decorateQuestionForPlay(question, quiz, section, sectionIndex));
      });
    });

    return _mixFig(quiz, flat);
  }

  // shuffled tests: questions on one figure stay together, 1 then 2 (core/figPairs.js)
  function _mixFig(quiz, list) {
    if (!quiz.shuffle) return list;
    return window.FIG_PAIRS ? FIG_PAIRS.mix(list, _shuffle) : _shuffle(list);
  }

  function _shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ════════════════════════
  // RENDER QUESTION
  // ════════════════════════

  async function _renderQuestion() {
    window.DT_ENGINE?.hush?.();   // owner 2026-12-03: the teacher stops at once when a test opens / Next / Prev
    _stopPerQTimer();
    // ⚠️ report button: English medium in English (owner 2026-12-14)
    const rb = $('tp-report');
    if (rb) { const e = _EN(); rb.textContent = e ? '⚠️ Report a mistake' : '⚠️ चूक कळवा'; rb.setAttribute('aria-label', e ? 'Report a mistake in this question' : 'या प्रश्नात चूक कळवा'); }
    state.answered   = false;
    state.qStartTime = Date.now();

    const q     = state.questions[state.current];
    const total = state.questions.length;
    if (!q) {
      console.warn('Missing question at index:', state.current);
      if (state.current < state.questions.length - 1) {
        state.current++;
        _renderQuestion();
      } else {
        _submitTest();
      }
      return;
    }

    // Progress
    const pct = (state.current / total) * 100;
    const progressFill = $('tp-progress-fill');
    if (progressFill) {
      progressFill.style.width = `${pct}%`;
      progressFill.setAttribute('aria-valuenow', Math.round(pct));
    }
    _setText('tp-progress-text', `${state.current + 1} / ${total}`);
    _setText('tp-q-number', `Q${state.current + 1}`);

    // First question: nothing to go back to — show Prev as off.
    const prevBtn = $('tp-prev');
    if (prevBtn) prevBtn.disabled = state.current === 0;
    _renderPalette();

    // The last question's button submits — say so, it used to read "Next →".
    const nextBtn = $('tp-next');
    if (nextBtn) {
      const last = state.current === total - 1;
      nextBtn.textContent = last ? '✅ Submit' : 'Next →';
      nextBtn.setAttribute('aria-label', last ? 'Submit test' : 'Next question');
    }

    // Section + marks
    _setText('tp-section-label', q._secLabel || '');
    // Plain words instead of "+1 / −0".
    $('tp-q-marks').textContent = q._negMarks > 0
      ? (_EN() ? `Correct +${q._posMarks} · Wrong −${q._negMarks}` : `बरोबर +${q._posMarks} · चूक −${q._negMarks}`)
      : (_EN() ? `Correct +${q._posMarks}` : `बरोबर +${q._posMarks}`);

    // Difficulty badge
    const diff = $('tp-diff-badge');
    if (diff) {
      diff.textContent = q.difficulty
        ? q.difficulty.charAt(0).toUpperCase() + q.difficulty.slice(1) : '';
      diff.className = `diff-badge ${q.difficulty || ''}`;
    }

    // Question text
    _setText('tp-q-text', window.FIG_PAIRS ? FIG_PAIRS.strip(q.question || '') : (q.question || ''));
    // the paper's line for questions on one figure: "प्रश्न क्र. 4 व 5 साठी सूचना: …"
    {
      const run = window.FIG_PAIRS ? FIG_PAIRS.runs(state.questions)[state.current] : null;
      let fi = $('tp-figins');
      if (run) {
        if (!fi) {
          fi = document.createElement('div'); fi.id = 'tp-figins'; fi.className = 'wk-figins';
          // above the figure when the figure comes before the question text (like the paper)
          const t = $('tp-q-text'), w = $('tp-q-image-wrap');
          const first = w && t && (w.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING) ? w : t;
          first?.before(fi);
        }
        fi.textContent = '📐 ' + FIG_PAIRS.label(run, /english/i.test(state.quiz?.batch || '') ? 'en' : 'mr');
        fi.style.display = '';
      } else if (fi) fi.style.display = 'none';
    }

    // Image
    const imgWrap = $('tp-q-image-wrap');
    if (q.image) {
      const qAtLoad = q;   // capture to detect stale render
      _resolveImageSrc(q.image).then(url => {
        if (state.questions[state.current] !== qAtLoad) return; // navigated away
        const src = url || null;
        const img = $('tp-q-image');
        if (src && img) {
          img.src = src;
          imgWrap?.classList.remove('hidden');
        } else {
          imgWrap?.classList.add('hidden');
        }
      }).catch(() => imgWrap?.classList.add('hidden'));
    } else {
      imgWrap?.classList.add('hidden');
    }

    // Live score
    _updateLiveScore();

    // Clear inputs + feedback
    _hideAllInputs();

    // Render by type
    const type = q.type || q._secType || 'mcq';
    if      (type === 'mcq') await _renderMCQ(q);
    else if (type === 'tf')  _renderTF(q);
    else if (type === 'fib') _renderFIB(q);
    else                     await _renderMCQ(q);

    // Render math symbols (KaTeX)
    if (window.MATH) MATH.renderElement($('tp-question-card'));

    // Restore previous answer on back-nav
    const prev = state.answers[q.q_id];
    if (prev) {
      state.answered = true;
      if (state.mode === 'practice' && !prev.skipped) {
        _showFeedback(prev.correct, q.answer, _getAnswerFeedbackText(q, q.answer), q.explanation, prev.given);
      }
    }

    // Card animation
    const card = $('tp-question-card');
    if (card) {
      card.style.animation = 'none';
      void card.offsetHeight;
      card.style.animation = 'cardIn 0.25s ease';
    }

    // Per-question timer
    if (!prev && state.quiz?.timer_mode === 'per_question') {
      const secs = q._secTimer > 0 ? q._secTimer : 0;
      if (secs > 0) _startPerQTimer(secs);
    }
  }

  function _hideAllInputs() {
    $('tp-options-grid')?.classList.add('hidden');
    $('tp-tf-grid')?.classList.add('hidden');
    $('tp-fib-wrap')?.classList.add('hidden');
    $('tp-feedback-bar')?.classList.add('hidden');
    $('tp-feedback-solution')?.classList.add('hidden');
  }

  // ════════════════════════
  // MCQ
  // ════════════════════════

  async function _renderMCQ(q) {
    const grid = $('tp-options-grid');
    if (!grid) return;
    grid.classList.remove('hidden');
    grid.innerHTML = '';

    const prev = state.answers[q.q_id];
    for (const [key] of Object.entries(q.options || {})) {
      if (!_hasOptionContent(q, key)) continue;
      const btn = document.createElement('button');
      btn.className       = 'option-btn';
      btn.dataset.key     = key;
      btn.dataset.kbIndex = grid.children.length + 1;
      btn.innerHTML = await _buildOptionMarkup(q, key);

      if (prev) {
        btn.disabled = true;
        if (key === q.answer)                          btn.classList.add('correct');
        else if (key === prev.given && !prev.correct)  btn.classList.add('wrong');
      } else {
        btn.addEventListener('click', () => _selectMCQ(btn, key, q));
      }
      grid.appendChild(btn);
    }
  }

  function _selectMCQ(btn, selected, q) {
    if (state.answered || _beginActionLock()) return;
    state.answered = true;
    _stopPerQTimer();

    const isCorrect = selected === q.answer;
    $('tp-options-grid')?.querySelectorAll('.option-btn').forEach(b => {
      b.disabled = true;
      if (b.dataset.key === q.answer)                        b.classList.add('correct');
      else if (b.dataset.key === selected && !isCorrect)     b.classList.add('wrong');
    });

    _recordAnswer(q, selected, isCorrect);
    _sfx(state.mode === 'practice' ? (isCorrect ? 'right' : 'wrong') : 'tap');
    if (state.mode === 'practice') _showFeedback(isCorrect, q.answer, _getAnswerFeedbackText(q, q.answer), q.explanation, selected);
    if (state.mode === 'exam')     setTimeout(_nextQ, 700);
  }

  // ════════════════════════
  // TRUE / FALSE
  // ════════════════════════

  function _renderTF(q) {
    const grid = $('tp-tf-grid');
    if (!grid) return;
    grid?.classList.remove('hidden');
    const prev = state.answers[q.q_id];

    const tfAnswerText = q.options?.[q.answer] || q.answer;
    grid?.querySelectorAll('.tf-btn').forEach(btn => {
      btn.disabled  = !!prev;
      btn.className = 'tf-btn';
      if (prev) {
        if (btn.dataset.val === tfAnswerText)                     btn.classList.add('correct');
        else if (btn.dataset.val === prev.given && !prev.correct) btn.classList.add('wrong');
      } else {
        btn.onclick = () => _selectTF(btn, btn.dataset.val, q);
      }
    });
  }

  function _selectTF(btn, selected, q) {
    if (state.answered || _beginActionLock()) return;
    state.answered = true;
    _stopPerQTimer();

    const tfAnswerText = q.options?.[q.answer] || q.answer;
    const isCorrect = selected === tfAnswerText;
    $('tp-tf-grid')?.querySelectorAll('.tf-btn').forEach(b => {
      b.disabled = true;
      if (b.dataset.val === tfAnswerText)                   b.classList.add('correct');
      else if (b.dataset.val === selected && !isCorrect)    b.classList.add('wrong');
    });

    _recordAnswer(q, selected, isCorrect);
    _sfx(state.mode === 'practice' ? (isCorrect ? 'right' : 'wrong') : 'tap');
    if (state.mode === 'practice') _showFeedback(isCorrect, tfAnswerText, '', q.explanation);
    if (state.mode === 'exam')     setTimeout(_nextQ, 700);
  }

  // ════════════════════════
  // FILL IN BLANK
  // ════════════════════════

  function _normFIB(s) {
    return String(s || '').trim().replace(/\s+/g, ' ').replace(/[.,;:?!।॥"'()[\]]+/g, '').toLowerCase();
  }

  function _renderFIB(q) {
    $('tp-fib-wrap')?.classList.remove('hidden');
    const inp  = $('tp-fib-input');
    const prev = state.answers[q.q_id];
    if (!inp) return;

    if (prev) {
      inp.value    = prev.given || '';
      inp.disabled = true;
      inp.style.borderColor = prev.correct ? 'var(--correct)' : 'var(--wrong)';
    } else {
      inp.value             = '';
      inp.disabled          = false;
      inp.style.borderColor = '';
      inp.focus();
      $('tp-fib-submit').onclick = () => _submitFIB(q);
      inp.onkeydown = e => { if (e.key === 'Enter') _submitFIB(q); };
    }
  }

  function _submitFIB(q) {
    if (state.answered || _beginActionLock()) return;
    const val = $('tp-fib-input')?.value.trim();
    if (!val) return;
    state.answered = true;
    _stopPerQTimer();

    const isCorrect = _normFIB(val) === _normFIB(q.answer);
    const inp = $('tp-fib-input');
    inp.disabled          = true;
    inp.style.borderColor = isCorrect ? 'var(--correct)' : 'var(--wrong)';

    _recordAnswer(q, val, isCorrect);
    _sfx(state.mode === 'practice' ? (isCorrect ? 'right' : 'wrong') : 'tap');
    if (state.mode === 'practice') _showFeedback(isCorrect, q.answer, '', q.explanation);
  }

  // ════════════════════════
  // ANSWER RECORDING
  // ════════════════════════

  function _recordAnswer(q, given, isCorrect) {
    const time_ms = Date.now() - (state.qStartTime || Date.now());
    state.answers[q.q_id] = { given, correct: isCorrect, time_ms };
    _updateLiveScore();
    _keepResume();
  }
  // Digital Teacher tests: the answers so far stay on the phone until Submit ("अपूर्ण test पुढे सुरू करा")
  const RESUME_KEY = 'dt_resume';
  function _keepResume() {
    if (state.quiz?.source !== 'engine') return;
    DB.setSetting(RESUME_KEY, { quiz_id: state.quiz.quiz_id, title: state.quiz.title || '', answers: state.answers, n: state.questions.length, at: Date.now() }).catch(() => {});
  }

  async function _persistQuizQuestionUpdate(q_id, updater) {
    if (!state.quiz || !Array.isArray(state.quiz.questions)) return null;

    let updatedQuestion = null;
    const nextQuestions = state.quiz.questions.map(question => {
      if (question.q_id !== q_id) return question;
      updatedQuestion = { ...question, ...updater(question) };
      return updatedQuestion;
    });

    if (!updatedQuestion) return null;

    state.quiz = { ...state.quiz, questions: nextQuestions };
    state.questions = state.questions.map(question =>
      question.q_id === q_id ? { ...question, ...updatedQuestion } : question
    );

    await DB.saveQuiz({
      ...state.quiz,
      questions: nextQuestions,
    }, { queueOnFailure: false }).catch(() => {});

    return updatedQuestion;
  }

  // 📘 a wrong answer in a Digital Teacher test → that point in the lesson's notes (owner 2026-12-15); the notes open
  // over the test, ← brings the student back to the same question
  function _notesBtn(q) {
    const dt = state.quiz?.dt, key = q?.key || '';
    if (!dt || !window.DT_ENGINE?.notesPlace?.(dt, key)) return '';
    const en = !!window.ENGINE_APP?.isEnglish?.();
    return `<button type="button" class="tp-notes-btn" data-nkey="${String(key).replace(/"/g, '&quot;')}" style="margin-top:10px;border:0;border-radius:10px;padding:9px 12px;font:inherit;font-weight:700;background:#0f5e7c;color:#fff">${en ? '📘 See this point in the notes' : '📘 हा मुद्दा Notes मध्ये पाहा'}</button>`;
  }
  // 👩‍🏫 the experienced teacher explains this answer on a board with the voice (engine pack teachBoard.js; owner
  // 2026-12-15: the same teacher as the YouTube live class)
  // 🧑‍🏫 the same question TYPE solved step by step, with pictures and "समजलं का?" (owner 2026-12-17: wrong answers after a
  // test are taught the same way as in the notes; ENGINE.demo = one demo per type, used in notes, here and in the live class)
  function _demoBtn(q) {
    const E = window.ENGINE, en = !!window.ENGINE_APP?.isEnglish?.(), lang = en ? 'en' : 'mr';
    if (!q?.key || !E?.demo?.has?.(q.key, lang) || !window.DT_NOTES) return '';
    const i = state.questions.indexOf(q);
    return `<button type="button" class="tp-demo-btn" data-qi="${i}" style="display:block;width:100%;margin-top:10px;border:0;border-radius:10px;padding:11px 12px;font:inherit;font-weight:800;background:#e8590c;color:#fff">${en ? '🧑‍🏫 How to solve this type — step by step' : '🧑‍🏫 हा प्रकार कसा सोडवायचा — पायरी पायरीने'}</button>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest?.('.tp-demo-btn'); if (!b) return;
    e.preventDefault(); const q = state.questions[+b.dataset.qi], E = window.ENGINE; if (!q || !E?.demo) return;
    const en = !!window.ENGINE_APP?.isEnglish?.(), lang = en ? 'en' : 'mr', dt = state.quiz?.dt || {};
    const note = E.demo.note([q.key], lang, en ? 'How to solve this type' : 'हा प्रकार कसा सोडवायचा'); if (!note) return;
    window.DT_NOTES.open({ note, exam: dt.exam || q.exam, subject: dt.subject || q.subject, lang, teach: true, demo: true });
  });
  function _teachBtn(q) {
    if (!q || !window.ENGINE?.teachBoard?.has?.(q)) return _demoBtn(q);
    const en = !!window.ENGINE_APP?.isEnglish?.(), i = state.questions.indexOf(q);
    return `<button type="button" class="tp-teach-btn" data-qi="${i}" style="display:block;width:100%;margin-top:10px;border:0;border-radius:10px;padding:11px 12px;font:inherit;font-weight:800;background:#173b2f;color:#ffd54a">${en ? '👩‍🏫 Learn it from the teacher' : '👩‍🏫 Teacher कडून समजून घ्या'}</button>` + _demoBtn(q);
  }
  document.addEventListener('click', e => {
    const b = e.target.closest?.('.tp-teach-btn'); if (!b) return;
    e.preventDefault(); const q = state.questions[+b.dataset.qi]; if (q) window.ENGINE?.teachBoard?.open(q, { en: !!window.ENGINE_APP?.isEnglish?.() });
  });
  document.addEventListener('click', e => {
    const b = e.target.closest?.('.tp-notes-btn'); if (!b) return;
    e.preventDefault(); window.DT_ENGINE?.openNotesAt?.(state.quiz?.dt, b.dataset.nkey || '');
  });
  function _showFeedback(isCorrect, correctAns, correctText, explanation, chosen) {
    const bar = $('tp-feedback-bar');
    const icon = $('tp-feedback-icon');
    const text = $('tp-feedback-text');
    if (!bar || !icon || !text) return;
    bar.className = `feedback-bar ${isCorrect ? 'correct-fb' : 'wrong-fb'}`;
    $('tp-feedback-icon').textContent = isCorrect ? '✅' : '❌';
    // owner 2026-12-16: Marathi medium reads Marathi here too
    $('tp-feedback-text').textContent = isCorrect
      ? (_EN() ? 'Correct!' : 'बरोबर!')
      : `${_EN() ? 'Wrong — Answer' : 'चूक — उत्तर'}: ${correctAns}${correctText ? ` (${correctText})` : ''}`;
    // the teacher's "नेहमीची चूक" speaks about the wrong option THIS student chose (owner 2026-12-16)
    if (!isCorrect && chosen) {
      const q = state.questions[state.current];
      try {
        const old = q?.teach?.trap, mine = old && window.ENGINE?.teachTrapFor?.(q, chosen);
        if (mine && mine !== old) { explanation = String(explanation || '').split(old).join(mine); if (q.explanation) q.explanation = q.explanation.split(old).join(mine); q.teach.trap = mine; }
      } catch { /* keep the question's own trap */ }
    }
    // correctText (an option's own text) can itself contain $..$ math — e.g. a
    // fraction option — so the feedback bar needs KaTeX too, not just the
    // solution box below it.
    if (window.MATH) MATH.renderElement(bar);
    _renderSolutionBox($('tp-feedback-solution'), explanation);
    if (!isCorrect) { const nb = _notesBtn(state.questions[state.current]); const sol = $('tp-feedback-solution'); if (nb && sol) { sol.insertAdjacentHTML('beforeend', nb); sol.classList.remove('hidden'); } }
    { const tb = _teachBtn(state.questions[state.current]); const sol = $('tp-feedback-solution'); if (tb && sol) { sol.insertAdjacentHTML('beforeend', tb); sol.classList.remove('hidden'); } }
    bar.classList.remove('hidden');
  }

  function _updateLiveScore() {
    const score = _calcRawScore();
    const el    = $('tp-live-score');
    if (el) el.textContent = `${score} pts`;
    _renderPalette();   // the answered/skipped dot follows the answer
  }

  function _calcRawScore() {
    let score = 0;
    state.questions.forEach(q => {
      const a = state.answers[q.q_id];
      if (!a || a.skipped) return;
      if (a.correct) score += (q._posMarks ?? 1);
      else           score -= (q._negMarks ?? 0);
    });
    return Math.round(score * 100) / 100;
  }

  // ════════════════════════
  // NAVIGATION
  // ════════════════════════

  function _nextQ() {
    if (_beginActionLock()) return;
    if (!state.answered) {
      const q = state.questions[state.current];
      if (q) state.answers[q.q_id] = { given: null, correct: false, time_ms: 0, skipped: true };
    }
    _advanceToNext();
  }

  function _prevQ() {
    if (_beginActionLock()) return;
    if (state.mode === 'exam') return;
    if (state.current > 0) { state.current--; _renderQuestion(); }
  }

  function _skipQ() {
    if (_beginActionLock()) return;
    // Only record skip if not already answered — prevents overwriting a real answer
    if (!state.answered) {
      const q = state.questions[state.current];
      if (q) state.answers[q.q_id] = { given: null, correct: false, time_ms: 0, skipped: true };
      state.answered = true;
      _updateLiveScore();
    }
    _advanceToNext();
  }

  function _advanceToNext() {
    if (state.current < state.questions.length - 1) {
      // free part: after the 3rd question (a short test: before its last one) the child's name and the
      // parent's number, so a child who leaves half-way is not lost; once, and never when the number is known
      const gateAt = Math.min(3, state.questions.length - 1);
      if (state.current + 1 === gateAt && !state.gateDone && window.GUEST?.isActive?.() && GUEST.needsContact?.()) {
        state.gateDone = true;
        state.gatePaused = true;
        Promise.resolve(GUEST.midTestGate()).catch(() => {}).finally(() => {
          state.gatePaused = false;
          state.current++;
          _renderQuestion();
        });
        return;
      }
      state.current++;
      _renderQuestion();
    } else {
      _confirmAndSubmit().catch(err => console.warn('submit confirm failed', err));
    }
  }

  // Practice only (an exam goes strictly forward): numbered dots for every
  // question — answered, skipped, current — tap one to jump straight to it.
  function _renderPalette() {
    const box = $('tp-palette');
    if (!box) return;
    const show = state.mode === 'practice' && state.questions.length > 1;
    box.classList.toggle('hidden', !show);
    if (!show) return;
    box.innerHTML = state.questions.map((q, i) => {
      const a = state.answers[q.q_id];
      const kind = a ? (a.skipped || a.given === null ? 'skipped' : 'answered') : '';
      const cur = i === state.current;
      return `<button type="button" class="tp-dot ${kind}${cur ? ' current' : ''}" data-i="${i}" aria-label="प्रश्न ${i + 1}"${cur ? ' aria-current="step"' : ''}>${i + 1}</button>`;
    }).join('');
    box.querySelector('.tp-dot.current')?.scrollIntoView?.({ block: 'nearest', inline: 'center' });
  }

  function _jumpTo(i) {
    if (state.mode !== 'practice' || i === state.current || !state.questions[i]) return;
    if (_beginActionLock()) return;
    state.current = i;
    _renderQuestion();
  }

  // Next/Skip on the last question used to submit at once, with no chance to
  // go back to questions left blank. Timer and exam-rule submits stay instant.
  async function _confirmAndSubmit() {
    const total = state.questions.length;
    const answered = state.questions.filter(q => {
      const a = state.answers[q.q_id];
      return a && !a.skipped && a.given !== null && a.given !== undefined;
    }).length;
    const left = total - answered;
    const msg = left > 0
      ? (_EN() ? `Submit the test?\nAnswered: ${answered} / ${total}\nLeft: ${left}` : `Test submit करायचा?\nउत्तर दिलेले: ${answered} / ${total}\nसोडलेले: ${left}`)
      : (_EN() ? `Submit the test?\nAll ${total} questions are answered.` : `Test submit करायचा?\nसगळ्या ${total} प्रश्नांची उत्तरं दिली आहेत.`);
    const ok = await UI.confirmAsync(msg, _EN() ? { yes: 'Submit', no: 'Go back' } : { yes: 'Submit करा', no: 'परत जा' });
    if (!state.quiz || $('tp-quiz-view')?.classList.contains('hidden')) return;   // already submitted (timer)
    if (ok) { _submitTest(); return; }
    // Stay on the last question. A skip recorded just now must not lock it.
    const q = state.questions[state.current];
    if (q && state.answers[q.q_id]?.skipped) {
      delete state.answers[q.q_id];
      _renderQuestion();
    }
  }

  // ════════════════════════
  // PER-QUESTION RING TIMER
  // ════════════════════════

  function _startPerQTimer(seconds) {
    if (seconds <= 0) return;
    _stopPerQTimer();  // clear any existing interval before starting a new one
    const ring  = $('tp-ring-fill');
    const wrap  = $('tp-timer-wrap');
    const count = $('tp-timer-count');
    const circ  = 2 * Math.PI * 28;

    state.perQRemaining = seconds;
    wrap?.classList.remove('hidden');
    if (count) count.textContent = _formatTimerValue(seconds);
    if (ring) {
      ring.style.strokeDasharray  = circ;
      ring.style.strokeDashoffset = 0;
      ring.classList.remove('urgent');
    }

    state.perQInterval = setInterval(() => {
      if (state.gatePaused) return;
      state.perQRemaining--;
      if (count) count.textContent = _formatTimerValue(state.perQRemaining);
      if (ring) {
        ring.style.strokeDashoffset = circ * (1 - state.perQRemaining / seconds);
        if (state.perQRemaining <= 5) ring.classList.add('urgent');
      }
      if (state.perQRemaining <= 0) {
        _stopPerQTimer();
        if (!state.answered) _onPerQTimeout();
      }
    }, 1000);
  }

  function _stopPerQTimer() {
    if (state.perQInterval) { clearInterval(state.perQInterval); state.perQInterval = null; }
    if (!state.fullInterval) $('tp-timer-wrap')?.classList.add('hidden');
  }

  function _onPerQTimeout() {
    state.answered = true;
    const q = state.questions[state.current];

    // Lock MCQ options
    $('tp-options-grid')?.querySelectorAll('.option-btn').forEach(b => {
      b.disabled = true;
      if (b.dataset.key === q?.answer) b.classList.add('correct');
    });

    // Lock TF buttons
    $('tp-tf-grid')?.querySelectorAll('.tf-btn').forEach(b => {
      b.disabled = true;
      const tfAns = q?.options?.[q?.answer] || q?.answer;
      if (b.dataset.val === tfAns) b.classList.add('correct');
    });

    // Lock FIB input
    const fibInp = $('tp-fib-input');
    if (fibInp) fibInp.disabled = true;

    const bar = $('tp-feedback-bar');
    const icon = $('tp-feedback-icon');
    const text = $('tp-feedback-text');
    if (!bar || !icon || !text) return;
    bar.className = 'feedback-bar wrong-fb';
    $('tp-feedback-icon').textContent = '⏰';
    const answerText = _getAnswerFeedbackText(q, q?.answer);
    $('tp-feedback-text').textContent = `${_EN() ? 'Time up! Answer' : 'वेळ संपली! उत्तर'}: ${q?.answer || ''}${answerText ? ` (${answerText})` : ''}`;
    if (window.MATH) MATH.renderElement(bar);
    _renderSolutionBox($('tp-feedback-solution'), q?.explanation);
    { const tb = _teachBtn(q); const sol = $('tp-feedback-solution'); if (tb && sol) { sol.insertAdjacentHTML('beforeend', tb); sol.classList.remove('hidden'); } }
    bar.classList.remove('hidden');

    if (q) state.answers[q.q_id] = { given: null, correct: false, time_ms: 0, skipped: true };

    // Strict timer: in exam mode auto-advance after showing the time-up message
    // (time is up, so the last question submits without asking)
    if (state.mode === 'exam') {
      setTimeout(() => {
        if (state.current < state.questions.length - 1) _advanceToNext();
        else _submitTest();
      }, 1500);
    }
  }

  // ════════════════════════
  // FULL-TEST BAR TIMER
  // ════════════════════════

  function _startFullTimer(seconds) {
    if (state.fullInterval) {
      clearInterval(state.fullInterval);
      state.fullInterval = null;
    }
    state.fullRemaining = seconds;
    state.fullTotal     = seconds;
    $('tp-full-timer-wrap')?.classList.remove('hidden');
    $('tp-timer-wrap')?.classList.add('hidden');

    const fill = $('tp-full-timer-fill');
    const text = $('tp-full-timer-text');

    const refresh = () => {
      const m   = Math.floor(state.fullRemaining / 60);
      const s   = state.fullRemaining % 60;
      const pct = (state.fullRemaining / state.fullTotal) * 100;
      if (text) text.textContent = `${m}:${String(s).padStart(2, '0')}`;
      if (fill) {
        fill.style.width = pct + '%';
        fill.classList.toggle('urgent', state.fullRemaining <= 60);
      }
    };

    refresh();
    state.fullInterval = setInterval(() => {
      if (state.gatePaused) return;
      state.fullRemaining--;
      refresh();
      if (state.fullRemaining <= 0) {
        _stopAllTimers();
        APP.toast('⏰ Time up! Auto-submitting…', 'info');
        _submitTest();
      }
    }, 1000);
  }

  function _stopAllTimers() {
    _stopPerQTimer();
    if (state.fullInterval) { clearInterval(state.fullInterval); state.fullInterval = null; }
    $('tp-full-timer-wrap')?.classList.add('hidden');
  }

  // ════════════════════════
  // EXAM LOCK
  // ════════════════════════

  function _lockExamMode() {
    state.locked = true;
    document.documentElement.requestFullscreen?.().catch(() => {});

    // 1. Prevent tab/window close and reload via browser UI
    state._lockBefore = e => {
      e.preventDefault();
      e.returnValue = 'Exam in progress! Leaving will submit your test.';
      return e.returnValue;
    };

    // 2. Back (phone or browser) is refused by APP.handleBack while
    //    isExamRunning() — one handler, so it can't also leave the screen.

    // 3. Block F5, Ctrl+R (keyboard reload) and devtools shortcuts
    state._lockKeydown = e => {
      const key = e.key;
      if (
        key === 'F5' ||
        (e.ctrlKey && (key === 'r' || key === 'R')) ||
        key === 'F12' ||
        (e.ctrlKey && e.shiftKey && 'ijcIJC'.includes(key))
      ) {
        e.preventDefault();
        if (key === 'F5' || key === 'r' || key === 'R') {
          APP.toast('⚠️ Reload is blocked during exam', 'error');
        }
      }
    };

    // 4. Detect tab switching — warn on first two, auto-submit on third
    state._tabSwitchCount = 0;
    state._lastTabSwitchAt = 0;
    state._lockVis = () => {
      if (!document.hidden || !state.locked) return;
      // Debounce: ignore rapid re-fires within 2 seconds (keyboard/dialog events)
      const now = Date.now();
      if (now - state._lastTabSwitchAt < 2000) return;
      state._lastTabSwitchAt = now;
      state._tabSwitchCount++;
      const remaining = 3 - state._tabSwitchCount;
      if (state._tabSwitchCount >= 3) {
        APP.toast('⚠️ Tab switching limit reached — submitting exam', 'error');
        setTimeout(_submitTest, 1500);
      } else {
        APP.toast(
          `⚠️ Tab switch detected (${state._tabSwitchCount}/3) — ${remaining} more switch${remaining === 1 ? '' : 'es'} will auto-submit`,
          'error'
        );
      }
    };

    // 5. Block right-click context menu
    state._lockContext = e => e.preventDefault();

    // 6. Keep the screen on: a phone screen timing out while the student
    //    reads a long question counted as a "tab switch" (3 = auto-submit).
    _keepScreenOn();

    window.addEventListener('beforeunload',       state._lockBefore);
    document.addEventListener('keydown',          state._lockKeydown, true);
    document.addEventListener('visibilitychange', state._lockVis);
    document.addEventListener('visibilitychange', _onVisibleAgain);
    document.addEventListener('contextmenu',      state._lockContext);
  }

  // Screen Wake Lock: released by the system whenever the app is hidden, so
  // it is asked for again on return. Not supported -> nothing changes.
  async function _keepScreenOn() {
    if (!state.locked || document.hidden || !navigator.wakeLock?.request) return;
    if (state._wakeLock && !state._wakeLock.released) return;   // already held
    try {
      state._wakeLock = await navigator.wakeLock.request('screen');
      if (!state.locked) _releaseScreen();   // exam ended while waiting
    } catch { /* low battery / not allowed: screen may still time out */ }
  }
  function _releaseScreen() {
    state._wakeLock?.release?.().catch(() => {});
    state._wakeLock = null;
  }
  function _onVisibleAgain() {
    if (document.hidden || !state.locked) return;
    if (!state._wakeLock || state._wakeLock.released) _keepScreenOn();
  }

  function _unlockExamMode() {
    if (!state.locked) return;
    state.locked = false;
    _releaseScreen();
    document.removeEventListener('visibilitychange', _onVisibleAgain);
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
    if (state._lockBefore)  window.removeEventListener('beforeunload',       state._lockBefore);
    if (state._lockKeydown) document.removeEventListener('keydown',          state._lockKeydown, true);
    if (state._lockVis)     document.removeEventListener('visibilitychange', state._lockVis);
    if (state._lockContext) document.removeEventListener('contextmenu',      state._lockContext);
  }

  // ════════════════════════
  // SUBMIT & RESULTS
  // ════════════════════════

  async function _submitTest() {
    _stopAllTimers();
    _unlockExamMode();

    const qs        = state.questions;
    const quiz      = state.quiz;
    const timeTaken = Math.round((Date.now() - state.startTime) / 1000);

    let rawScore = 0, correct = 0, wrong = 0, skipped = 0;
    const answerLog = [];

    qs.forEach(q => {
      const a = state.answers[q.q_id];
      if (!a || a.skipped || a.given === null) {
        skipped++;
        answerLog.push({ q_id: q.q_id, given: null, correct: false, time_ms: 0 });
      } else if (a.correct) {
        correct++;
        rawScore += (q._posMarks ?? 1);
        answerLog.push({ q_id: q.q_id, given: a.given, correct: true,  time_ms: a.time_ms || 0 });
      } else {
        wrong++;
        rawScore -= (q._negMarks ?? 0);
        answerLog.push({ q_id: q.q_id, given: a.given, correct: false, time_ms: a.time_ms || 0 });
      }
    });

    const score    = Math.max(0, Math.round(rawScore * 100) / 100);
    const maxScore = qs.reduce((s, q) => s + (q._posMarks ?? 1), 0);
    const percent  = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;

    const [studentName, studentProfile] = await Promise.all([
      DB.getSetting('student_name', '').catch(() => ''),
      DB.getSetting('student_profile', null).catch(() => null),
    ]);

    const attempt = {
      quiz_id     : quiz.quiz_id,
      quiz_title  : quiz.title    || 'Quiz',
      batch       : quiz.batch    || '',
      subject     : quiz.subject  || '',
      chapter     : quiz.chapter  || '',
      student_name: String(studentName || '').trim(),
      student_code: String(studentProfile?.student_code || '').trim().toUpperCase(),
      mode        : state.mode,
      answers     : answerLog,
      score, max_score: maxScore, percent,
      correct, wrong, skipped,
      time_taken  : timeTaken,
      date        : new Date().toISOString(),
      synced      : false,
      pending_sync: navigator.onLine,
      sync_error  : '',
    };

    if (quiz.source === 'engine') DB.setSetting(RESUME_KEY, null).catch(() => {});
    let storedAttempt = attempt;
    try {
      storedAttempt = await DB.saveTestAttempt(attempt);
    } catch (err) {
      console.error('DB write failed:', err);
      APP.toast('Offline save failed', 'error');
    }

    // a visitor's engine test: the first 3 are told to the server (the family's bot / offer) — owner 2026-12-06
    if (quiz.source === 'engine' && window.GUEST?.isActive?.()) {
      DB.getSetting('guest_engine_told', 0).then(n => { if ((n || 0) < 3) { DB.setSetting('guest_engine_told', (n || 0) + 1).catch(() => {}); API.guestEngineTest?.({ title: quiz.title || '', score: storedAttempt.score, total: storedAttempt.max_score }).catch(() => {}); } }).catch(() => {});
    }
    // Push to server (non-blocking — queued if offline)
    const submitted = SYNC.submitAttempt(storedAttempt).catch(err => {
      console.warn('Submit attempt sync failed:', err?.message);
      APP.toast((_EN() ? 'Result save pending — it will sync when the Internet is back' : 'Result save pending — Internet आल्यावर sync होईल'), 'info');
    });

    _showResults(storedAttempt, qs, submitted);
  }

  function _showResults(attempt, questions, submitted) {
    $('tp-quiz-view')?.classList.add('hidden');
    $('tp-results-view')?.classList.remove('hidden');

    const { correct, wrong, skipped, score, max_score, percent, time_taken } = attempt;
    const emoji = percent >= 80 ? '🏆' : percent >= 60 ? '⭐' : percent >= 40 ? '📚' : '💪';

    _setText('tp-res-emoji', emoji);
    _setText('tp-res-title', state.quiz?.title || 'Quiz');
    _setText('tp-res-correct', correct);
    _setText('tp-res-wrong', wrong);
    _setText('tp-res-skip', skipped);
    _setText('tp-res-score', `${score} / ${max_score}`);
    _setText('tp-res-time', _fmtTime(time_taken));

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const fill = $('tp-score-fill');
        if (fill) fill.style.width = percent + '%';
        _setText('tp-score-pct', percent + '%');
      });
    });

    _renderSectionChart(attempt, questions);
    _renderQualify(attempt, questions);

    const reviewWrap = $('tp-wrong-review-wrap');
    if (reviewWrap) {
      if (state.mode === 'practice') {
        reviewWrap.classList.remove('hidden');
        _renderWrongReview(attempt, questions);
      } else {
        reviewWrap.classList.add('hidden');
      }
    }

    // Free-part visitor: the animated result (marking, fireworks, rank, offer,
    // share) plays over this screen; closing it leaves the detailed review.
    window.USAGE?.bump('tests');
    if (window.GUEST?.isActive?.()) {
      GUEST.onResult({ attempt, questions, quiz: state.quiz, submitted }).catch(err => console.warn('guest result failed', err));
    } else {
      // good marks -> Google Play review sheet (app only, at most once a month)
      window.APP_REVIEW?.afterResult(percent);
      // 🎯 the exam-group महा-Test (made on the phone): its score, rank and rank card (examSection.js)
      if (state.quiz?.dt?.kind === 'maha' && state.quiz.dt.phone) window.EXAM_SECTION?.onResult?.({ attempt, quiz: state.quiz })?.catch?.(err => console.warn('maha result failed', err));
      window.EXAM_SECTION?.onAnyResult?.();   // 📨 an exam student's first test → the Telegram worker once
      // 🎆 fireworks on the result (owner 2026-12-04) — bigger for better marks; under 40 % none
      if (percent >= 40) { setTimeout(() => { window.GUEST?.fireworks?.(percent >= 90 ? 1.6 : percent >= 75 ? 1.2 : percent >= 60 ? .9 : .5); if (percent >= 60) _sfx('win'); }, 350); }
    }

    $('tp-btn-retry').onclick = () => startTest(state.quiz.quiz_id, state.mode);
    $('tp-btn-home').onclick  = () => { APP.showScreen('home'); APP.loadHome(); };
    $('tp-btn-weak').onclick  = async () => {
      const weakAnswers = attempt.answers.filter(a => !a.correct && a.given !== null);
      if (!weakAnswers.length) { APP.toast('No wrong answers — great job!', 'success'); return; }

      const saves = weakAnswers.map(answer =>
        _persistQuizQuestionUpdate(answer.q_id, () => ({ flagged: true }))
      );
      await Promise.all(saves);
      APP.toast(`${weakAnswers.length} weak question${weakAnswers.length > 1 ? 's' : ''} flagged for revision`, 'info');
      APP.showScreen('home');
    };
  }

  async function _flagCurrentQuestion() {
    const q = state.questions[state.current];
    if (!q?.q_id) return;
    const updated = await _persistQuizQuestionUpdate(q.q_id, question => ({
      flagged: !question.flagged,
    }));
    const isFlagged = !!updated?.flagged;
    q.flagged = isFlagged;
    APP.toast(isFlagged ? '🚩 Flagged for revision' : 'Flag removed', 'info');
  }

  function _renderSectionChart(attempt, questions) {
    const container = $('tp-section-chart');
    if (!container) return;
    container.innerHTML = '';

    const ansMap = new Map(attempt.answers.map(a => [a.q_id, a]));

    const secData = {};
    questions.forEach(q => {
      const lbl = q._secLabel || 'Section';
      if (!secData[lbl]) secData[lbl] = { correct: 0, total: 0 };
      secData[lbl].total++;
      if (ansMap.get(q.q_id)?.correct) secData[lbl].correct++;
    });

    Object.entries(secData).forEach(([label, { correct, total }]) => {
      const pct   = total > 0 ? Math.round((correct / total) * 100) : 0;
      const level = pct >= 70 ? 'high' : pct >= 40 ? 'mid' : 'low';
      const row   = document.createElement('div');
      row.className = 'chart-row';
      row.innerHTML = `
        <div class="chart-label">${label}</div>
        <div class="chart-bar-wrap">
          <div class="chart-bar ${level}" style="width:0%" data-pct="${pct}"></div>
        </div>
        <div class="chart-val">${pct}%</div>
      `;
      container.appendChild(row);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          row.querySelector('.chart-bar')?.style.setProperty('width', pct + '%');
        });
      });
    });
  }

  // 📋 an engine paper that carries the exam's qualifying rule (AISSEE: ≥ 25 % in each section and ≥ 40 % in all):
  // one line under the section chart — "पात्र" or which section is short. Other tests have no rule → nothing shown.
  function _renderQualify(attempt, questions) {
    const rule = state.quiz?.dt?.qualify, box = $('tp-section-chart');
    if (!rule || !box) return;
    const ans = new Map(attempt.answers.map(a => [a.q_id, a])), sec = {};
    let got = 0, max = 0;
    questions.forEach(q => { const m = Number(q._posMarks) || 1, r = (sec[q._secLabel || 'Section'] ||= { got: 0, max: 0 }); r.max += m; max += m; if (ans.get(q.q_id)?.correct) { r.got += m; got += m; } });
    const low = Object.entries(sec).filter(([, r]) => r.got < r.max * rule.each).map(([l]) => l), ok = !low.length && got >= max * rule.total;
    const en = _EN(), row = document.createElement('div');
    row.className = 'tp-qualify'; row.style.cssText = `margin:10px 0 2px;padding:10px 12px;border-radius:12px;font-weight:700;background:${ok ? '#dcfce7' : '#fef3c7'};color:${ok ? '#14532d' : '#78350f'}`;
    if (!rule.each) {   // NMMS: only the paper's total counts (40 % of MAT, 40 % of SAT)
      row.textContent = ok ? (en ? `✅ Qualifying marks reached (≥ ${rule.total * 100}% of the paper)` : `✅ पात्रता गुण मिळाले (पेपरच्या ≥ ${rule.total * 100}%)`)
        : (en ? `⚠️ Not qualifying yet: the paper needs ≥ ${rule.total * 100}%` : `⚠️ अजून पात्र नाही: पेपरचे ≥ ${rule.total * 100}% गुण हवेत`);
    } else row.textContent = ok
      ? (en ? `✅ Qualifying marks reached (each section ≥ ${rule.each * 100}% and total ≥ ${rule.total * 100}%)` : `✅ पात्रता गुण मिळाले (प्रत्येक विभागात ≥ ${rule.each * 100}% व एकूण ≥ ${rule.total * 100}%)`)
      : (en ? `⚠️ Not qualifying yet: each section needs ≥ ${rule.each * 100}% and the total ≥ ${rule.total * 100}%${low.length ? ` — short in ${low.join(', ')}` : ''}`
        : `⚠️ अजून पात्र नाही: प्रत्येक विभागात ≥ ${rule.each * 100}% व एकूण ≥ ${rule.total * 100}% हवेत${low.length ? ` — कमी: ${low.join(', ')}` : ''}`);
    box.appendChild(row);
  }

  function _renderWrongReview(attempt, questions) {
    const container = $('tp-wrong-list');
    if (!container) return;

    const wrongs = attempt.answers.filter(a => !a.correct && a.given !== null);
    if (!wrongs.length) {
      container.innerHTML = '<p style="color:var(--correct);font-weight:600;padding:10px 0">🎉 Perfect — no wrong answers!</p>';
      return;
    }

    const qMap = new Map(questions.map(q => [q.q_id, q]));

    container.innerHTML = '';
    wrongs.forEach((a, i) => {
      const q = qMap.get(a.q_id);
      if (!q) return;
      const div = document.createElement('div');
      div.className = 'tp-wrong-item';
      // after the test too: the teacher speaks about the option THIS student chose (owner 2026-12-16)
      try { const old = q.teach?.trap, mine = old && a.given && a.given !== q.answer && window.ENGINE?.teachTrapFor?.(q, a.given);
        if (mine && mine !== old) { if (q.explanation) q.explanation = q.explanation.split(old).join(mine); q.teach.trap = mine; } } catch { /* keep its own trap */ }
      div.innerHTML = `
        <div class="tp-wrong-header">
          <span class="tp-wrong-num">✗ ${i + 1}</span>
          <span class="tp-wrong-sec">${q._secLabel || ''}</span>
        </div>
        <div class="tp-wrong-qtext">${(window.FIG_PAIRS ? FIG_PAIRS.strip(q.question) : q.question) || (q.image ? '[Image Question]' : '')}</div>
        <div class="tp-wrong-ans-row">
          <span class="tp-ans-given">${_EN() ? 'Your' : 'तुमचे'}: ${a.given || '—'}</span>
          <span class="tp-ans-correct">
            ${_EN() ? 'Correct' : 'बरोबर'}: ${q.answer}${_getAnswerFeedbackText(q, q.answer) ? ` — ${_getAnswerFeedbackText(q, q.answer)}` : ''}
          </span>
        </div>
        ${q.explanation ? `<div class="feedback-solution">💡 ${_richSolution(q.explanation)}</div>` : ''}
        ${_notesBtn(q)}
        ${_teachBtn(q)}
      `;
      // "Correct: ..." line can itself contain $..$ math (a fraction option
      // etc.), not just the solution box - render the whole card.
      if (window.MATH) MATH.renderElement(div);
      container.appendChild(div);
    });
  }

  function _fmtTime(sec) {
    if (!sec) return '0s';
    const m = Math.floor(sec / 60), s = sec % 60;
    return m > 0 ? `${m}m ${s}s` : `${s}s`;
  }

  // ════════════════════════
  // KEYBOARD SHORTCUTS
  // ════════════════════════

  function _initKeyboard() {
    document.addEventListener('keydown', e => {
      const screen = document.querySelector('.screen:not(.hidden)')?.id;
      if (screen !== 'screen-test-player') return;
      if ($('tp-quiz-view')?.classList.contains('hidden')) return;
      if (document.querySelector('.modal-overlay:not(.hidden)')) return;
      if (_isTypingTarget(e.target)) return;
      // A focused answer button (remote/keyboard user tabbed onto an option)
      // already handles Enter/Space natively as a click — don't also fire
      // the global next-question/timeout shortcut on the same keypress, or
      // selecting an answer would instantly skip/lock the question instead.
      const onAnswerBtn = e.target?.matches?.('.option-btn, .tf-btn');

      switch (e.key) {
        case 'ArrowRight': _nextQ(); break;
        case 'Enter'     :
          if (onAnswerBtn) break;
          _nextQ();
          break;
        case 'ArrowLeft' : _prevQ(); break;
        case 'n':
        case 'N':
          _nextQ();
          break;
        case 'p':
        case 'P':
          _prevQ();
          break;
        case '1': _clickOptionByIdx(0); break;
        case '2': _clickOptionByIdx(1); break;
        case '3': _clickOptionByIdx(2); break;
        case '4': _clickOptionByIdx(3); break;
        case 's':
        case 'S':
          _skipQ();
          break;
        case 'f':
        case 'F':
          _flagCurrentQuestion();
          break;
        case ' ':
          if (onAnswerBtn) break;
          e.preventDefault();
          if (!state.answered) _onPerQTimeout();
          break;
      }
    });
  }

  function _clickOptionByIdx(i) {
    if (state.answered) return;
    const btns = $('tp-options-grid')?.querySelectorAll('.option-btn:not(:disabled)');
    if (btns?.[i]) btns[i].click();
  }

  function _isTypingTarget(target) {
    if (!target) return false;
    const tag = target.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
  }

  // ════════════════════════
  // INIT
  // ════════════════════════

  function init() {
    _initKeyboard();
    $('tp-next')?.addEventListener('click', _nextQ);
    $('tp-prev')?.addEventListener('click', _prevQ);
    $('tp-skip')?.addEventListener('click', _skipQ);
    $('tp-palette')?.addEventListener('click', e => {
      const dot = e.target.closest('.tp-dot');
      if (dot) _jumpTo(Number(dot.dataset.i));
    });
    // The top 🏠 goes through APP's leave-test check, which calls abandon()
    // only once leaving is allowed (it used to drop the exam lock and timers
    // on every tap, even when the student stayed in the exam).
  }

  // ════════════════════════
  // PUBLIC API
  // ════════════════════════

  // For APP.handleBack: Back is refused during an exam, and asks before
  // leaving a half-done practice test.
  function isExamRunning() { return !!state.locked; }
  function isInProgress() {
    return !!state.quiz && !$('tp-quiz-view')?.classList.contains('hidden');
  }
  // Leaving a half-done test: its timers must not keep running (and later
  // auto-submit) behind another screen.
  function abandon() {
    _stopAllTimers();
    _unlockExamMode();
  }

  // read-only look at the open test, for the Board Mode pen (core/penOverlay.js)
  function peek() { return { questions: state.questions || [], current: state.current, mode: state.mode, title: state.quiz?.title || '', quiz: state.quiz || null, answers: state.answers || {} }; }

  return { init, startTest, isExamRunning, isInProgress, abandon, peek };
})();

window.TEST_PLAYER = TEST_PLAYER;
