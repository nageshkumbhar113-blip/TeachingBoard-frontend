/* ════════════════════════════════════════
   teacherPaperBuilder.js — Teacher Dashboard, Paper Builder tab
   Cut-down version of admin-app/paperBuilder.js: teachers can only
   build/save papers from the existing (admin-curated) question bank —
   no question create/edit/delete here. Supports the same multi-Subject/
   multi-Chapter selection as the admin version (the backend already
   treats teacher and admin identically for these routes — requireTeacherOrAdmin).
   Global: TEACHER_PAPER_BUILDER
════════════════════════════════════════ */

const TEACHER_PAPER_BUILDER = (() => {
  const $ = id => document.getElementById(id);
  const _esc = s => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');

  let _batch = '';
  // Multi-select: a single paper can span multiple Subjects/Chapters.
  // _subjects is a plain array of subject names (checked boxes); _chapters
  // is an array of { chapterId, chapter, subject } for every CHECKED
  // chapter, combined across all checked subjects.
  let _subjects = [];
  let _chapters = [];
  let _initialized = false;
  let _selectedQuestions = [];
  let _searchDebounce = null;
  let _isExam = false;          // competitive course (Batch.kind 'exam', else guessed from the name)
  let _plans = null;            // public batch list (kind), fetched once

  const INSTITUTION_NAME_KEY = 'paper_builder_institution_name';
  // Same key as admin-app/paperBuilder.js — DB.getSetting/setSetting is a
  // per-device local store, shared between the Admin and Student(Teacher)
  // apps only in the sense that both apps' users each have their own copy;
  // this constant just needs to match its own app's usage.
  const PDF_LANGUAGE_KEY = 'paper_builder_pdf_language';

  function _makeChapterId(batch, subject, chapter) {
    const norm = s => String(s || '').trim().toLowerCase().replace(/\s+/g, '-');
    return `${norm(batch)}::${norm(subject)}::${norm(chapter)}`;
  }

  // Comma-joined chapterId list for the question-search/auto-fill API (see
  // slsController.js's getQuestions — a single chapterId still behaves
  // exactly as before; more than one uses $in server-side).
  function _chapterIdsParam() {
    return _chapters.map(c => c.chapterId).join(',');
  }

  // Chapter/subject label for a question, shown only once multiple chapters
  // are selected (a single-chapter selection stays exactly as clean as before).
  function _chapterLabelFor(chapterId) {
    if (_chapters.length < 2) return '';
    const ch = _chapters.find(c => c.chapterId === chapterId);
    return ch ? ` · ${ch.subject} — ${ch.chapter}` : '';
  }

  async function init() {
    if (_initialized) return;
    _initialized = true;
    _setupEventListeners();
    // A teacher session never ran the admin sync flow, so the local
    // batch/subject/chapter catalog is empty on first use — pull it once.
    await API.syncServerBatches().catch(() => {});
    _populateBatches();
  }

  let _sections = null;

  function _setupEventListeners() {
    if (window.PAPER_SECTIONS && !_sections) {
      _sections = PAPER_SECTIONS.create({ getSelected: () => _selectedQuestions, onChange: () => _renderSelectedList(true),
        canFill: () => !!(_batch && _subjects.length && _chapters.length),
        canFillPassage: () => !!(_batch && _subjects.length),
        fetchByMarks: marks => API.fetchTeacherSlsQuestions({ chapterId: _chapterIdsParam(), marks, status: 'published', sort: 'usageCount', limit: 300 }),
        fetchMcq: async () => {
          const out = []; const seen = new Set();
          for (const c of _chapters) {
            const rows = await API.fetchMcqBankTeacher({ batch: _batch, subject: c.subject, chapter: c.chapter, type: 'mcq' });
            rows.forEach(r => { if (!seen.has(r._id)) { seen.add(r._id); out.push(r); } });
          }
          return out;
        },
        fetchPassageBlocks: () => API.fetchPassageBlocksTeacher({ batchId: _batch, subjectId: _subjects[0] }),
        addQuestion: _addSelectedQuestion,
        toast: (m, k) => APP?.toast?.(m, k) });
      _sections.mount($('tpb-board-panel'));
      _applyBoardAccess(false);
    }
    $('tpb-batch-sel')?.addEventListener('change', e => _onBatchChange(e.target.value));
    // Subject/Chapter checklists re-bind their own change listeners each
    // time they're re-rendered (see _renderSubjectChecklist/_renderChapterChecklist).

    document.querySelectorAll('.tpb-mark-btn').forEach(btn => {
      btn.addEventListener('click', () => _openMarkPicker(parseInt(btn.dataset.marks, 10)));
    });

    $('tpb-autofill-btn')?.addEventListener('click', () => _runAutoFill());
    $('tpb-comp-btn')?.addEventListener('click', () => _createCompetitive());
    $('tpb-save-btn')?.addEventListener('click', () => _savePaper());

    $('tpb-preview-btn')?.addEventListener('click', () => _previewPaper());
    $('tpb-preview-close')?.addEventListener('click', () => _closePreview());
    $('tpb-preview-modal')?.addEventListener('click', e => {
      if (e.target === $('tpb-preview-modal')) _closePreview();
    });
    document.querySelectorAll('.tpb-preview-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => _renderPreviewMode(btn.dataset.mode));
    });
  }

  async function _populateBatches() {
    const sel = $('tpb-batch-sel');
    // Second real bug found live, alongside the missing init() call: DB
    // (core/db.js) is a plain top-level `const`, never assigned to
    // `window.DB` — so this guard's `window.DB?.getAllBatches` was always
    // undefined and always bailed out here, even after the init()/sync fix
    // made local batches genuinely available. Confirmed via Playwright:
    // after fixing init(), local batch count was correct but the <select>
    // still had only the placeholder option until this line was fixed too.
    if (!sel || typeof DB === 'undefined' || !DB.getAllBatches) return;
    try {
      const batches = await DB.getAllBatches();
      sel.innerHTML = '<option value="">Select Batch</option>';
      batches.forEach(b => {
        const opt = document.createElement('option');
        opt.value = b.name;
        opt.textContent = b.name;
        sel.appendChild(opt);
      });
    } catch (err) {
      console.error('Failed to load batches:', err);
    }
  }

  // Per-batch paper quota (server enforces it; this only shows progress and
  // avoids a pointless save attempt).
  let _quota = null;
  // Board-style papers are an admin-granted permission; the panel stays hidden otherwise.
  function _applyBoardAccess(allowed) {
    const host = $('tpb-board-panel');
    if (host) host.style.display = allowed ? '' : 'none';
    if (!allowed && _sections?.isEnabled()) { _sections.reset(); _renderSelectedList(); }
  }

  async function _refreshQuota() {
    const bar = $('tpb-quota-bar');
    _quota = null;
    if (!bar) return;
    if (!_batch) { bar.classList.add('hidden'); return; }
    try {
      const q = await API.fetchMyPaperQuota(_batch);
      _applyBoardAccess(q?.board_papers_allowed === true);
      if (!q || _batch !== q.batch) { bar.classList.add('hidden'); return; }
      _quota = q;
      bar.classList.remove('hidden', 'unlimited', 'exceeded');
      if (q.unlimited) {
        bar.classList.add('unlimited');
        bar.textContent = '🔓 Paper Builder is unlimited for this batch.';
      } else {
        if (!q.allowed) bar.classList.add('exceeded');
        bar.textContent = `📄 Papers: ${q.used} / ${q.limit} used · Paid students: ${q.paid} / ${q.need}` +
          (q.allowed ? ` - ${q.remaining_students} more paid students unlock unlimited.` : ' - free papers used up; ' + q.remaining_students + ' more paid students unlock unlimited.');
      }
    } catch {
      bar.classList.add('hidden');
    }
  }

  async function _batchIsExam(batch) {
    if (!batch) return false;
    if (!_plans) _plans = await API.getBatchPlans().catch(() => []);
    const b = (_plans || []).find(x => x.name === batch) || { name: batch };
    return window.COURSE_CARD?.kindOf ? COURSE_CARD.kindOf(b) === 'exam' : /nmms|scholar|शिष्यवृत्ती|navodaya|नवोदय|olymp|ntse|exam|परीक्षा|police|भरती|competitive|स्पर्धा/i.test(batch);
  }

  async function _onBatchChange(batch) {
    _batch = batch;
    _isExam = await _batchIsExam(batch);
    _refreshQuota();
    _subjects = [];
    _chapters = [];
    _resetPaperState();
    // 🤖 an engine course: the full-paper buttons show at once (no lesson needs to be picked for them)
    if ($('tpb-comp-section')) $('tpb-comp-section').style.display = _engKey() && _isExam ? '' : 'none';
    _engineControls();

    const subjectList = $('tpb-subject-list');
    const chapterList = $('tpb-chapter-list');
    if (subjectList) subjectList.innerHTML = '<p class="td-hint td-hint-sm">आधी Batch निवडा.</p>';
    if (chapterList) chapterList.innerHTML = '<p class="td-hint td-hint-sm">आधी Subject निवडा.</p>';

    if (!batch) return;
    try {
      const subs = await DB.getSubjectsByBatch(batch);
      _renderSubjectChecklist(subs.map(s => s.name));
    } catch (err) {
      console.error('Failed to load subjects:', err);
    }
  }

  function _renderSubjectChecklist(subjectNames) {
    const list = $('tpb-subject-list');
    if (!list) return;
    if (!subjectNames.length) {
      list.innerHTML = '<p class="td-hint td-hint-sm">या Batch मध्ये अजून Subject नाही.</p>';
      return;
    }
    list.innerHTML = subjectNames.map(name => `
      <label class="student-batch-item">
        <input type="checkbox" class="tpb-subject-cb" value="${_esc(name)}" />
        <span>${_esc(name)}</span>
      </label>`).join('');
    list.querySelectorAll('.tpb-subject-cb').forEach(cb => {
      cb.addEventListener('change', _onSubjectsChanged);
    });
  }

  async function _onSubjectsChanged() {
    _subjects = [...document.querySelectorAll('#tpb-subject-list input.tpb-subject-cb:checked')].map(cb => cb.value);
    _chapters = [];
    _resetPaperState();

    const chapterList = $('tpb-chapter-list');
    if (!_subjects.length) {
      if (chapterList) chapterList.innerHTML = '<p class="td-hint td-hint-sm">आधी Subject निवडा.</p>';
      return;
    }
    if (chapterList) chapterList.innerHTML = '<p class="td-hint td-hint-sm">Loading…</p>';
    try {
      const perSubject = await Promise.all(
        _subjects.map(async subject => {
          const chapters = await DB.getChaptersByBatchSubject(_batch, subject);
          return chapters.map(ch => ({ subject, chapter: ch.name, chapterId: _makeChapterId(_batch, subject, ch.name) }));
        })
      );
      _renderChapterChecklist(perSubject.flat());
      _compPrefetch();
    } catch (err) {
      console.error('Failed to load chapters:', err);
    }
  }

  function _renderChapterChecklist(items) {
    const list = $('tpb-chapter-list');
    if (!list) return;
    if (!items.length) {
      list.innerHTML = '<p class="td-hint td-hint-sm">या Subject(s) मध्ये अजून Chapter नाही.</p>';
      return;
    }
    list.innerHTML = items.map(it => `
      <label class="student-batch-item">
        <input type="checkbox" class="tpb-chapter-cb" value="${_esc(it.chapterId)}" data-subject="${_esc(it.subject)}" data-chapter="${_esc(it.chapter)}" />
        <span>${_esc(it.chapter)}<span class="pb-chapter-subject-tag">(${_esc(it.subject)})</span></span>
      </label>`).join('');
    list.querySelectorAll('.tpb-chapter-cb').forEach(cb => {
      cb.addEventListener('change', _onChaptersChanged);
    });
  }

  function _onChaptersChanged() {
    _chapters = [...document.querySelectorAll('#tpb-chapter-list input.tpb-chapter-cb:checked')].map(cb => ({
      chapterId: cb.value,
      chapter: cb.dataset.chapter,
      subject: cb.dataset.subject,
    }));
    _resetPaperState();

    const hasChapter = _chapters.length > 0;
    // competitive: no 1/2/3-mark pickers or board sections — only "how many questions" + one click
    $('tpb-marks-section').style.display = hasChapter && !_isExam ? '' : 'none';
    $('tpb-comp-section').style.display = (hasChapter || _engKey()) && _isExam ? '' : 'none';
    _engineControls();
    const bp = $('tpb-board-panel'); if (bp && _isExam) bp.style.display = 'none';
    // competitive: one click saves the paper; its Preview / PDFs are in the panel below
    $('tpb-selected-section').style.display = hasChapter && !_isExam ? '' : 'none';
  }

  function _resetPaperState(hidePdfPanel = true) {
    _selectedQuestions = [];
    $('tpb-mark-picker')?.classList.add('hidden');
    _renderSelectedList();
    if (hidePdfPanel) {
      const panel = $('tpb-pdf-section');
      if (panel) panel.style.display = 'none';
    }
  }

  async function _openMarkPicker(marks) {
    if (!_chapters.length) return;
    const picker = $('tpb-mark-picker');
    picker.classList.remove('hidden');
    picker.innerHTML = `
      <div class="tpb-picker-head">
        <b>${marks} Mark प्रश्न निवडा</b>
        <button type="button" class="btn-icon" id="tpb-picker-close">✕</button>
      </div>
      <input id="tpb-picker-search" class="td-modal-select" style="width:100%" type="search" placeholder="प्रश्न शोधा..." />
      <div id="tpb-picker-list" class="tpb-picker-list"><p class="td-hint td-hint-sm">Loading…</p></div>
    `;
    $('tpb-picker-close').addEventListener('click', () => picker.classList.add('hidden'));
    $('tpb-picker-search').addEventListener('input', () => {
      clearTimeout(_searchDebounce);
      _searchDebounce = setTimeout(() => _loadPickerQuestions(marks, $('tpb-picker-search').value), 300);
    });
    await _loadPickerQuestions(marks, '');
  }

  async function _loadPickerQuestions(marks, q) {
    const list = $('tpb-picker-list');
    if (!list) return;
    list.innerHTML = '<p class="td-hint td-hint-sm">Loading…</p>';
    try {
      const questions = await API.fetchTeacherSlsQuestions({
        chapterId: _chapterIdsParam(), marks, status: 'published', q, sort: 'usageCount', limit: 50
      });
      if (!questions.length) {
        list.innerHTML = '<p class="td-hint td-hint-sm">या chapter/marks साठी published प्रश्न नाहीत.</p>';
        return;
      }
      list.innerHTML = questions.map(qq => {
        const already = _selectedQuestions.some(s => s._id === qq._id);
        const text = qq.questionText?.marathi || qq.questionText?.english || '';
        return `
        <div class="tpb-picker-item">
          <div class="tpb-picker-qtext">${_esc(text)}</div>
          <div class="tpb-picker-meta">वापर: ${qq.usageCount || 0}x${_esc(_chapterLabelFor(qq.chapterId))}</div>
          <button type="button" class="tpb-picker-add-btn" data-id="${qq._id}" ${already ? 'disabled' : ''}>
            ${already ? '✓ जोडलं' : '+ जोडा'}
          </button>
        </div>`;
      }).join('');
      // Real bug found live: this list showed raw "$x^2-3x-2=0$" text
      // instead of rendered math — Preview already renders it correctly
      // (same PAPER_PDF/KaTeX pipeline), so a question was only actually
      // readable AFTER adding it and opening Preview. Render here too.
      window.PAPER_PDF?.ensureKatex().then(() => window.PAPER_PDF.renderMath(list)).catch(() => {});
      list.querySelectorAll('.tpb-picker-add-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const qq = questions.find(x => x._id === btn.dataset.id);
          if (qq) _addSelectedQuestion(qq);
          btn.disabled = true;
          btn.textContent = '✓ जोडलं';
        });
      });
    } catch (err) {
      console.error('Failed to load questions:', err);
      list.innerHTML = '<p class="td-hint td-hint-sm">Error — पुन्हा प्रयत्न करा.</p>';
    }
  }

  function _addSelectedQuestion(qq) {
    if (_selectedQuestions.some(s => s._id === qq._id)) return;
    // answerText/diagrams kept too (previously dropped) — needed for the
    // "Preview" button to show a real Answer Sheet preview before saving,
    // without a second server round-trip.
    _selectedQuestions.push({
      _id: qq._id, marks: qq.marks, questionText: qq.questionText, chapterId: qq.chapterId,
      answerText: qq.answerText, questionDiagrams: qq.questionDiagrams, answerDiagrams: qq.answerDiagrams,
      ...(qq.isMcq ? { isMcq: true, mcqId: qq.mcqId } : {}),
    });
    const added = _selectedQuestions[_selectedQuestions.length - 1];
    if (_sections?.isEnabled() && !_sections.assign(added)) {
      _selectedQuestions.pop();
      APP?.toast?.('Add a section first, then add questions', 'error');
      return;
    }
    _renderSelectedList();
  }

  function _removeSelectedQuestion(id) {
    _selectedQuestions = _selectedQuestions.filter(s => s._id !== id);
    _renderSelectedList();
  }

  function _renderSelectedList(fromPanel) {
    const list = $('tpb-selected-list');
    const chip = $('tpb-total-marks');
    if (!list || !chip) return;
    const board = !!_sections?.isEnabled();
    if (!fromPanel) _sections?.refresh();

    if (board) {
      chip.textContent = `Total: ${_sections.summary().total} marks (${_selectedQuestions.length} questions, board style)`;
    } else {
      const total = _selectedQuestions.reduce((sum, q) => sum + q.marks, 0);
      chip.textContent = `Total: ${total} marks (${_selectedQuestions.length} प्रश्न)`;
    }

    if (!_selectedQuestions.length) {
      list.innerHTML = '<p class="td-hint td-hint-sm">अजून प्रश्न जोडलेले नाहीत.</p>';
      return;
    }

    const row = (q, i) => {
      const text = q.questionText?.marathi || q.questionText?.english || '';
      const move = board
        ? `<select class="pps-move" data-move="${q._id}" title="Move to section">${_sections.optionsHtml(q.sectionId)}</select>`
        : '';
      return `
      <div class="tpb-selected-item" data-id="${q._id}">
        <span class="tpb-marks-chip">${q.marks} marks</span>
        <span class="tpb-selected-text">${i + 1}. ${_esc(text)}${_esc(_chapterLabelFor(q.chapterId))}</span>
        ${move}
        <button type="button" class="btn-icon tpb-remove-btn" data-id="${q._id}" title="Remove">&#128465;</button>
      </div>`;
    };

    if (!board) {
      list.innerHTML = _selectedQuestions.map(row).join('');
    } else {
      const secs = _sections.getSections();
      const parts = [];
      for (const sec of secs) {
        const qs = _selectedQuestions.filter(q => q.sectionId === sec.id);
        parts.push(`<div class="pps-list-head">${_esc(_sections.label(sec.id))} - ${_esc(sec.instruction || '')} (${qs.length} added, attempt ${sec.attempt})</div>`);
        qs.forEach((q, k) => parts.push(row(q, k)));
      }
      const loose = _selectedQuestions.filter(q => !secs.some(s => s.id === q.sectionId));
      if (loose.length) {
        parts.push('<div class="pps-list-head" style="color:#ef4444">Not in any section</div>');
        loose.forEach((q, k) => parts.push(row(q, k)));
      }
      list.innerHTML = parts.join('');
    }

    list.querySelectorAll('.tpb-remove-btn').forEach(btn => {
      btn.addEventListener('click', () => _removeSelectedQuestion(btn.dataset.id));
    });
    list.querySelectorAll('.pps-move').forEach(sel => {
      sel.addEventListener('change', () => {
        const q = _selectedQuestions.find(x => x._id === sel.dataset.move);
        if (q) { q.sectionId = sel.value; _renderSelectedList(); }
      });
    });
    // Same raw-LaTeX-vs-rendered-math fix as the picker list above.
    window.PAPER_PDF?.ensureKatex().then(() => window.PAPER_PDF.renderMath(list)).catch(() => {});
  }

  // ── Competitive: one click → N one-mark MCQs spread over the chosen lessons → saved → PDF panel ──
  const _shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const _usable = r => (r.type || 'mcq') === 'mcq' && ['A', 'B', 'C', 'D'].includes(String(r.answer || '').toUpperCase())
    && (String(r.question || '').trim() || r.image) && ['A', 'B', 'C', 'D'].filter(k => (r.options || {})[k] || (r.option_images || {})[k]).length >= 2;
  // Downloads for the competitive test (owner 2026-11-28: "तयार होत आहे" took very long): kept for 10 min per class /
  // subject, all asked at the same time, and started as soon as the subjects are ticked — so by the time the teacher
  // presses ✨ Test तयार करा the questions are usually already on the phone.
  const _compCache = new Map();
  function _compGet(key, load) {
    const hit = _compCache.get(key);
    if (hit && Date.now() - hit.at < 10 * 60e3) return hit.p;
    const p = load();
    _compCache.set(key, { at: Date.now(), p });
    p.catch(() => { if (_compCache.get(key)?.p === p) _compCache.delete(key); });
    return p;
  }
  const _compBank = (batch, subject) => _compGet(`bank|${batch}|${subject}`, () => API.fetchMcqBankTeacher({ batch, subject, type: 'mcq' }));
  const _compQuizzes = batch => _compGet(`quiz|${batch}`, () => API.fetchQuizzesTeacher(batch));
  function _compPrefetch() {
    if (!_isExam || !_batch || !_subjects.length || !navigator.onLine) return;
    _subjects.forEach(s => _compBank(_batch, s).catch(() => {}));
    _compQuizzes(_batch).catch(() => {});
  }

  // ── 🤖 4थी / 7वी engine course (owner 2026-12-05): the paper is made on this phone from the engine; the server keeps
  // only the recipe (key, lessons, seed) — the same questions come back for the preview / PDF on any phone ──
  const _engKey = () => (_batch && window.API?.engineKeyOf ? API.engineKeyOf(_batch) : '');
  // the engine exam of a course key (sch4-mr → '4', aissee6-en → 'aissee6'): core/helpers.js engineExamOf
  const _engExam = key => (window.API?.engineExamOf ? API.engineExamOf(key) : String(key).slice(3, 4));
  const _ESUB = { 'English': ['english', 'इंग्रजी', 'eng'], 'गणित': ['गणित', 'maths', 'math', 'mathematics'], 'बुद्धिमत्ता': ['बुद्धिमत्ता', 'intelligence', 'mat'], 'मराठी': ['मराठी', 'marathi'], 'सामान्य ज्ञान': ['सामान्य ज्ञान', 'general knowledge', 'gk'],
    'विज्ञान': ['विज्ञान', 'science'], 'इतिहास व नागरिकशास्त्र': ['इतिहास व नागरिकशास्त्र', 'history and civics'], 'भूगोल': ['भूगोल', 'geography'] };   // 8वी NMMS
  const _engSub = classSub => Object.keys(_ESUB).find(k => _ESUB[k].includes(String(classSub || '').trim().toLowerCase())) || '';
  function _engineControls() {
    const sec = $('tpb-comp-section'); if (!sec) return;
    let box = $('tpb-eng-box'); const key = _engKey();
    if (!key) { box?.remove(); return; }
    if (!box) { box = document.createElement('div'); box.id = 'tpb-eng-box'; box.className = 'tpb-autofill-row'; box.style.flexWrap = 'wrap'; sec.querySelector('h4')?.after(box); }
    box.innerHTML = `<span class="td-hint td-hint-sm" style="flex:1 1 100%">🤖 हे पेपर engine मधून तुमच्या phone वरच बनतात (परीक्षेसारखे प्रश्न, उत्तर व उकलसह).</span>
      <select id="tpb-eng-level" class="td-modal-select" aria-label="पातळी"><option value="3">Mix</option><option value="0">सोपी</option><option value="1">मध्यम</option><option value="2">कठीण</option></select>
      <button type="button" class="td-send-notif-btn" data-engp="1">📄 पूर्ण पेपर 1 (${_engPaperParts(1, key.split('-')[1], key).reduce((a, p) => a + p.count, 0)})</button><button type="button" class="td-send-notif-btn" data-engp="2">📄 पूर्ण पेपर 2 (${_engPaperParts(2, key.split('-')[1], key).reduce((a, p) => a + p.count, 0)})</button>`;
    box.querySelectorAll('[data-engp]').forEach(b => { b.onclick = () => _createEngine(null, +b.dataset.engp); });
  }
  // the exam's papers (dtEngine paperParts): English medium P1 = English 25 + गणित 50, P2 = मराठी 25 + बुद्धिमत्ता 50
  function _engPaperParts(k, lang, key = _engKey()) {
    // an exam with its own pattern (ENGINE.profile, e.g. AISSEE): its two practice papers, lesson by lesson
    const plan = window.ENGINE?.paperPlan?.(_engExam(key), lang === 'en' ? 'en' : 'mr', k);
    if (plan) return plan.parts;
    if (k === 1) return [{ subject: lang === 'en' ? 'English' : 'मराठी', count: 25 }, { subject: 'गणित', count: 50 }];
    return [{ subject: lang === 'en' ? 'मराठी' : 'English', count: 25 }, { subject: 'बुद्धिमत्ता', count: 50 }];
  }
  async function _engineQuiz(full) {
    const E = await ENGINE_LOADER.ready(), e = full.engine, ex = _engExam(e.key), lang = e.key.split('-')[1], out = [];
    for (const [i, p] of e.parts.entries()) {
      const L = lang === 'en' && p.subject === 'मराठी' ? 'mr' : lang;
      out.push(...await E.paper({ exam: ex, lang: L, level: e.level, parts: [{ subject: p.subject, lessons: p.lessons?.length ? p.lessons : undefined, count: p.count }], seed: `${e.seed}|${i}` }));
    }
    return { title: full.paperTitle || 'Test', batch: full.batchId || _batch, subject: e.parts.map(p => p.subject).join(', '), positive_marks: 1,
      questions: out.map((q, k) => ({ q_id: `e${k + 1}`, question: q.question, options: q.options || {}, option_images: q.option_images || {}, image: q.image || '', answer: q.answer, explanation: (q.explanation || '') + (q.sol_image ? '\n🖼 ' + q.sol_image : '') })) };
  }
  async function _createEngine(n, paperNo) {
    const key = _engKey(), status = $('tpb-comp-status'), lang = key.split('-')[1];
    if (_quota && !_quota.allowed) { APP?.toast?.(`You have used the ${_quota.limit} free papers for this batch.`, 'error'); return; }
    let E; try { E = await ENGINE_LOADER.ready(); } catch { APP?.toast?.('Engine उघडले नाही', 'error'); return; }
    const level = +($('tpb-eng-level')?.value ?? 3);
    let parts;
    if (paperNo) parts = _engPaperParts(paperNo, lang, key).map(p => ({ ...p, lessons: p.lessons || [] }));
    else {
      // the chosen lessons → the engine's subjects and lessons (English medium shows the English lesson names)
      const cat = E.catalog(_engExam(key))[0], by = new Map();
      for (const c of _chapters) {
        const es = _engSub(c.subject), s = cat?.subjects.find(x => x.subject === es), l = s?.lessons.find(x => x.name === c.chapter || x.name_en === c.chapter);
        if (!l) continue;
        if (!by.has(es)) by.set(es, []); by.get(es).push(l.name);
      }
      if (!by.size) { if (status) status.textContent = '❌ निवडलेले धडे engine मध्ये सापडले नाहीत. दुसरे धडे निवडा.'; return; }
      const subs = [...by.keys()], per = Math.floor(n / subs.length);
      parts = subs.map((sub, i) => ({ subject: sub, lessons: by.get(sub), count: per + (i < n - per * subs.length ? 1 : 0) }));
    }
    const engine = { key, parts, seed: Math.random().toString(36).slice(2, 12), level, v: E.version || '' };
    if (status) status.textContent = '⏳ प्रश्न तयार होत आहेत…';
    try {
      const quiz = await _engineQuiz({ engine, paperTitle: '', batchId: _batch });
      if (!quiz.questions.length) { if (status) status.textContent = '❌ प्रश्न बनले नाहीत.'; return; }
      const subIds = _subjects.length ? _subjects : [...new Set(parts.map(p => p.subject))];
      const chIds = _chapters.length ? _chapters.map(c => c.chapterId) : parts.map(p => _makeChapterId(_batch, p.subject, `पेपर ${paperNo}`));
      const title = $('tpb-title')?.value?.trim() || (paperNo ? `सराव पेपर ${paperNo}` : `Test (${quiz.questions.length} प्रश्न)`);
      const paper = await API.createTeacherSlsPaperManual({ batchId: _batch, chapterId: chIds[0], subjectId: subIds[0], chapterIds: chIds, subjectIds: subIds, paperTitle: title, questions: [], engine });
      paper._mcqPaper = true; paper.engine = paper.engine || engine;
      APP?.toast?.(`✅ "${paper.paperTitle}" तयार (${quiz.questions.length} प्रश्न)`, 'success');
      if (status) status.textContent = `✅ ${quiz.questions.length} प्रश्नांचा पेपर तयार — खाली Preview / PDF.`;
      window.USAGE?.bump('papers');
      _showPdfExportPanel(paper);
      _refreshQuota();
    } catch (err) {
      console.error('engine paper failed', err);
      if (status) status.textContent = err?.code === 'PAPER_LIMIT' ? '❌ ' + err.message : '❌ पेपर save झाला नाही. Internet तपासा.';
    }
  }

  async function _createCompetitive() {
    const n = Math.max(1, Math.min(200, parseInt($('tpb-comp-count')?.value, 10) || 0));
    if (_engKey()) { if (!_chapters.length) { APP?.toast?.('आधी विषय आणि धडे निवडा', 'error'); return; } return _createEngine(n, 0); }
    const status = $('tpb-comp-status'), btn = $('tpb-comp-btn');
    if (!_batch || !_chapters.length) { APP?.toast?.('आधी विषय आणि धडे निवडा', 'error'); return; }
    if (_quota && !_quota.allowed) { APP?.toast?.(`You have used the ${_quota.limit} free papers for this batch. Unlimited unlocks when ${_quota.need} students of this batch have paid (${_quota.paid} / ${_quota.need}).`, 'error'); return; }
    btn.disabled = true; const orig = btn.textContent; btn.textContent = '⏳ तयार होत आहे…';
    try {
      // one request per subject; a question with no lesson (made from a whole-subject quiz) counts for that
      // subject when all of its lessons are chosen
      if (status) status.textContent = '⏳ प्रश्न आणत आहे…';
      const groups = new Map(_chapters.map(c => [c.chapterId, []]));
      const subjectsUsed = [...new Set(_chapters.map(c => c.subject))];
      const quizzesP = _compQuizzes(_batch).catch(() => []);
      const banks = await Promise.all(subjectsUsed.map(subject => _compBank(_batch, subject)));
      for (const [si, subject] of subjectsUsed.entries()) {
        const rows = banks[si].filter(_usable);
        const chosen = _chapters.filter(c => c.subject === subject);
        const allLessons = (await DB.getChaptersByBatchSubject(_batch, subject).catch(() => [])).length <= chosen.length;
        for (const r of rows) {
          const c = chosen.find(x => String(x.chapter).trim().toLowerCase() === String(r.chapter || '').trim().toLowerCase());
          if (c) groups.get(c.chapterId).push(r);
          else if (!String(r.chapter || '').trim() && allLessons) {
            const key = `subject::${subject}`;
            if (!groups.has(key)) groups.set(key, []);
            groups.get(key).push(r);
          }
        }
      }
      // + the questions inside every published test of this class (same lessons), not already in the bank
      const haveQ = new Set([...groups.values()].flat().map(r => r.q_id).filter(Boolean));
      const quizzes = (await quizzesP).filter(qz => qz.batch === _batch);
      for (const qz of quizzes) {
        for (const qq of qz.questions || []) {
          const r = { ...qq, _id: `quiz:${qz.quiz_id}:${qq.q_id}`, quizRef: { quizId: qz.quiz_id, qId: qq.q_id }, subject: qq.subject || qz.subject, chapter: qq.chapter || qz.chapter };
          if (!qq.q_id || haveQ.has(qq.q_id) || !_usable(r)) continue;
          const c = _chapters.find(x => x.subject === r.subject && String(x.chapter).trim().toLowerCase() === String(r.chapter || '').trim().toLowerCase());
          if (!c) continue;
          haveQ.add(qq.q_id); groups.get(c.chapterId).push(r);
        }
      }
      // questions on one figure are one unit: both or none, 1 then 2 (core/figPairs.js)
      const pools = [...groups.values()].map(p => _shuffle(window.FIG_PAIRS ? FIG_PAIRS.units(p) : p.map(r => [r]))).filter(p => p.length);
      const picked = []; const seen = new Set();
      while (picked.length < n && pools.some(p => p.length)) {
        for (const p of pools) {
          if (picked.length >= n) break;
          const u = (p.shift() || []).filter(r => !seen.has(r._id)); if (!u.length || picked.length + u.length > n) continue;
          u.forEach(r => { seen.add(r._id); picked.push(r); });
        }
      }
      if (!picked.length) { if (status) status.textContent = '❌ या धड्यांत अजून MCQ प्रश्न नाहीत. दुसरे धडे निवडा.'; return; }
      // pictures saved on the phone now (like the student app's tests), so preview / PDF work offline and fast
      if (window.IMAGE_CACHE) for (const r of picked) for (const u of [r.image, ...Object.values(r.option_images || {})].filter(Boolean)) IMAGE_CACHE.save(u).catch(() => {});
      _selectedQuestions = picked.map(r => ({
        _id: r._id, ...(r.quizRef ? { quizRef: r.quizRef } : { isMcq: true, mcqId: r._id }), marks: 1,
        questionText: { english: String(r.question || '').trim() || '🖼 आकृती प्रश्न' },
        chapterId: _makeChapterId(_batch, r.subject, r.chapter || ''),
      }));
      _renderSelectedList();
      if (status) status.textContent = '⏳ Paper save होत आहे…';
      await _savePaper();
      if (status) status.textContent = picked.length < n ? `फक्त ${picked.length} प्रश्न मिळाले (या धड्यांत एवढेच आहेत).` : `✅ ${picked.length} प्रश्न तयार.`;
    } catch (err) {
      console.error('competitive test failed', err);
      if (status) status.textContent = '❌ Test तयार करता आला नाही. Internet तपासा.';
    } finally { btn.disabled = false; btn.textContent = orig; }
  }
  // saved competitive paper → the MCQ quiz shape core/quizPdf.js prints (pictures, 2 columns, answer key)
  async function _localPics(quiz) {
    if (!window.IMAGE_CACHE) return quiz;
    const loc = async u => (u ? (await IMAGE_CACHE.urlFor(u).catch(() => null)) || u : u);
    for (const q of quiz.questions) {
      q.image = await loc(q.image);
      for (const k of Object.keys(q.option_images || {})) q.option_images[k] = await loc(q.option_images[k]);
    }
    return quiz;
  }
  function _quizFromPaper(full) {
    const qs = (full.questions || []).filter(q => q.mcq).map(q => ({
      q_id: q.mcq.qid, question: q.mcq.text, options: q.mcq.options || {}, option_images: q.mcq.option_images || {},
      image: q.mcq.image || '', answer: q.mcq.answer, explanation: q.mcq.explanation || '',
    }));
    return { title: full.paperTitle || 'Test', batch: full.batchId || _batch, subject: (full.subjectIds || [full.subjectId]).filter(Boolean).join(', '), questions: qs, positive_marks: 1 };
  }
  const _isMcqPaper = full => (full.questions || []).length > 0 && (full.questions || []).every(q => q.mcq) && !(full.sections || []).length;

  async function _runAutoFill() {
    const target = parseInt($('tpb-autofill-target')?.value, 10);
    if (!target || target <= 0) {
      APP?.toast?.('आधी Target Marks टाका', 'error');
      return;
    }
    let remaining = target - _selectedQuestions.reduce((s, q) => s + q.marks, 0);
    if (remaining <= 0) {
      APP?.toast?.('Target आधीच पूर्ण झालं आहे', 'info');
      return;
    }

    const btn = $('tpb-autofill-btn');
    btn.disabled = true;
    btn.textContent = '⏳ शोधत आहे...';

    let addedCount = 0;
    let guard = 0;
    try {
      while (remaining > 0 && guard < 30) {
        guard++;
        const tryMarks = Math.min(5, remaining);
        let picked = null;
        for (let m = tryMarks; m >= 1 && !picked; m--) {
          const candidates = await API.fetchTeacherSlsQuestions({
            chapterId: _chapterIdsParam(), marks: m, status: 'published', sort: 'usageCount', limit: 20
          });
          picked = candidates.find(c => !_selectedQuestions.some(s => s._id === c._id));
          if (picked) {
            _addSelectedQuestion(picked);
            remaining -= picked.marks;
            addedCount++;
          }
        }
        if (!picked) break;
      }
    } finally {
      btn.disabled = false;
      btn.textContent = '⚡ उरलेलं Auto-fill करा';
    }

    if (addedCount === 0) {
      APP?.toast?.('अजून प्रश्न सापडले नाहीत', 'error');
    } else if (remaining > 0) {
      APP?.toast?.(`${addedCount} प्रश्न जोडले, पण ${remaining} marks अजून बाकी`, 'info');
    } else {
      APP?.toast?.(`✅ ${addedCount} प्रश्न auto-fill झाले, target पूर्ण!`, 'success');
    }
  }

  // Builds the same shape core/paperPdf.js's _buildHtml expects, straight
  // from current in-memory selection — no server round-trip, so Preview
  // works on a draft that hasn't been (and might never be) saved.
  function _draftPaperForPreview() {
    return {
      paperTitle: $('tpb-title')?.value?.trim() || 'Practice Paper',
      subjectIds: _subjects,
      subjectId: _subjects[0] || '',
      ...(_sections?.payload({ withSnapshots: true }) || {}),
      questions: _selectedQuestions.map((q, i) => ({ ...q, displayOrder: i + 1 })),
    };
  }

  let _previewMode = 'question';

  async function _previewPaper() {
    const secs = _sections?.isEnabled() ? _sections.getSections() : [];
    const hasPassage = secs.some(s => s.kind === 'passage' && s.passageBlockId);
    if (!_selectedQuestions.length && !hasPassage) {
      APP?.toast?.('आधी किमान एक प्रश्न किंवा Passage जोडा', 'error');
      return;
    }
    const btn = $('tpb-preview-btn');
    const original = btn.textContent;
    btn.disabled = true;
    btn.textContent = '⏳ तयार करत आहे...';
    try {
      _previewMode = 'question';
      document.querySelectorAll('.tpb-preview-mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === 'question'));
      await _renderPreviewMode('question');
      $('tpb-preview-modal')?.classList.remove('hidden');
      _fitPreview();
    } catch (err) {
      console.error('Preview failed:', err);
      APP?.toast?.('Preview तयार करताना error आला', 'error');
    } finally {
      btn.disabled = false;
      btn.textContent = original;
    }
  }

  async function _renderPreviewMode(mode) {
    _previewMode = mode;
    document.querySelectorAll('.tpb-preview-mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
    const body = $('tpb-preview-body');
    if (body) body.innerHTML = '<p class="td-hint td-hint-sm">Loading…</p>';
    const html = await window.PAPER_PDF.previewHtml(_draftPaperForPreview(), mode === 'answer', {});
    if (body) body.innerHTML = `<div class="tpb-prev-page">${html}</div>`;
    _fitPreview();
  }

  // the preview is the PDF's A4 page (≈ 800 px wide): on a phone it is shown whole, made smaller to fit
  // the window (it used to run off the right edge)
  function _fitPreview() {
    requestAnimationFrame(() => {
      const body = $('tpb-preview-body'), page = body?.querySelector('.tpb-prev-page');
      if (!page || !body.clientWidth) return;
      page.style.zoom = '';
      const room = body.clientWidth - 24, w = page.scrollWidth;
      if (w > room) page.style.zoom = String(Math.max(.3, room / w));
    });
  }

  function _closePreview() {
    $('tpb-preview-modal')?.classList.add('hidden');
  }

  async function _savePaper() {
    // A board paper made only of Passage sections needs no individually-picked question — a
    // chapter is still required, even though the passage content itself may be from the
    // chapterless "unseen" pool.
    const _pSections = _sections?.isEnabled() ? _sections.getSections() : [];
    const _passageOnly = _pSections.length > 0 && _pSections.every(s => s.kind === 'passage');
    if (!_batch || !_subjects.length || !_chapters.length) {
      APP?.toast?.('आधी Batch/Subject/Chapter निवडा', 'error');
      return;
    }
    if (!_selectedQuestions.length && !_passageOnly) {
      APP?.toast?.('किमान एक प्रश्न जोडा', 'error');
      return;
    }
    if (_quota && !_quota.allowed) {
      APP?.toast?.(`You have used the ${_quota.limit} free papers for this batch. Unlimited unlocks when ${_quota.need} students of this batch have paid (${_quota.paid} / ${_quota.need}).`, 'error');
      return;
    }
    const title = $('tpb-title')?.value?.trim();
    if (_sections?.isEnabled()) {
      const issues = _sections.summary().issues;
      if (issues.length) { APP?.toast?.(issues[0], 'error'); return; }
    }

    const btn = $('tpb-save-btn');
    btn.disabled = true;
    btn.textContent = '⏳ Saving...';
    try {
      const chapterIds = _chapters.map(c => c.chapterId);
      const paper = await API.createTeacherSlsPaperManual({
        batchId: _batch,
        // Singular fields = first selected one, for any older reader that
        // still expects a single chapterId/subjectId. chapterIds/subjectIds
        // carry the FULL selection.
        chapterId: chapterIds[0],
        subjectId: _subjects[0],
        chapterIds,
        subjectIds: _subjects,
        paperTitle: title || undefined,
        ...(_sections?.payload() || {}),
        questions: _selectedQuestions.map(q => ({ ...(q.isMcq ? { mcqId: q.mcqId } : q.quizRef ? { quizRef: q.quizRef } : { questionId: q._id }), marks: q.marks, ...(q.sectionId ? { sectionId: q.sectionId } : {}) }))
      });
      APP?.toast?.(`✅ Paper "${paper.paperTitle}" saved (Paper #${paper.paperNumber})`, 'success');
      if (_isExam && _selectedQuestions.length && _selectedQuestions.every(q => q.isMcq || q.quizRef)) paper._mcqPaper = true;
      window.USAGE?.bump('papers');
      _showPdfExportPanel(paper);
      _resetPaperState(false);
      _refreshQuota();
      if ($('tpb-title')) $('tpb-title').value = '';
      if ($('tpb-autofill-target')) $('tpb-autofill-target').value = '';
    } catch (err) {
      console.error('Failed to save paper:', err);
      if (err?.code === 'PAPER_LIMIT') {
        APP?.toast?.(err.message, 'error');
        _refreshQuota();
      } else {
        APP?.toast?.('Could not save the paper', 'error');
      }
    } finally {
      btn.disabled = false;
      btn.textContent = '💾 Paper Save करा';
    }
  }

  // ════════════════════════════════════════════════════════════════════════════
  // PDF EXPORT (Phase 4 — core/paperPdf.js, shared with admin paperBuilder.js)
  // ════════════════════════════════════════════════════════════════════════════

  async function _showPdfExportPanel(paper) {
    const panel = $('tpb-pdf-section');
    if (!panel) return;
    const savedName = (await DB.getSetting?.(INSTITUTION_NAME_KEY, '').catch(() => '') || '')
      || (await API.getTeacherProfile?.().catch(() => null))?.institute_name
      || '';
    const savedLang = await DB.getSetting?.(PDF_LANGUAGE_KEY, 'marathi').catch(() => 'marathi') || 'marathi';
    panel.style.display = '';
    panel.innerHTML = `
      <h4>📄 "${_esc(paper.paperTitle)}" तयार झाला</h4>
      <div class="tpb-form-section">
        <label class="pb-multi-label" for="tpb-institution-name">Institution Name (PDF वर दिसेल — रिकामं ठेवल्यास "Nks EduOrbit" दिसेल)</label>
        <input id="tpb-institution-name" class="td-modal-select" type="text" placeholder="उदा. तुमच्या Coaching Class चं नाव" value="${_esc(savedName)}" />
        <label class="pb-multi-label" for="tpb-pdf-language">PDF Language (फक्त Date/Total Marks/Section सारखे लेबल्स बदलतात)</label>
        <select id="tpb-pdf-language" class="td-modal-select">
          <option value="marathi" ${savedLang === 'marathi' ? 'selected' : ''}>🇮🇳 मराठी</option>
          <option value="english" ${savedLang === 'english' ? 'selected' : ''}>🇬🇧 English</option>
        </select>
      </div>
      <div class="tpb-pdf-actions">
        ${paper._mcqPaper ? '<button type="button" class="admin-btn-secondary" id="tpb-pdf-prev-btn">👁 Preview करा</button>' : ''}
        <button type="button" class="td-send-notif-btn" id="tpb-pdf-qp-btn">📄 Question Paper PDF</button>
        <button type="button" class="td-send-notif-btn" id="tpb-pdf-ans-btn">📝 Answer Sheet PDF</button>
      </div>
      <p class="td-hint td-hint-sm" id="tpb-pdf-status"></p>
    `;
    $('tpb-pdf-qp-btn').addEventListener('click', () => _exportPdf(paper, false, $('tpb-pdf-qp-btn')));
    $('tpb-pdf-prev-btn')?.addEventListener('click', () => _previewSavedMcq(paper));
    $('tpb-pdf-ans-btn').addEventListener('click', () => _exportPdf(paper, true, $('tpb-pdf-ans-btn')));
  }

  // Preview of a saved competitive MCQ paper (same page as its PDF), Question Paper / Answer Sheet
  async function _previewSavedMcq(paper) {
    const body = $('tpb-preview-body');
    const institutionName = $('tpb-institution-name')?.value?.trim() || '';
    const language = $('tpb-pdf-language')?.value || 'marathi';
    const full = await API.fetchTeacherSlsPaper(paper._id).catch(() => null);
    if (!full) { APP?.toast?.('Paper उघडता आला नाही', 'error'); return; }
    const show = async withAns => {
      document.querySelectorAll('.tpb-preview-mode-btn').forEach(b => b.classList.toggle('active', (b.dataset.mode === 'answer') === withAns));
      if (body) body.innerHTML = `<div class="tpb-prev-page">${await QUIZ_PDF.previewHtml(full.engine ? await _engineQuiz(full) : await _localPics(_quizFromPaper(full)), withAns, { institutionName, language })}</div>`;
      // the maths ($\dfrac{1}{3}$ …) was shown as raw text in this preview (owner 2026-11-28) — draw it like the PDF does
      if (body && QUIZ_PDF.ensureKatex) {
        try { await QUIZ_PDF.ensureKatex(); QUIZ_PDF.renderMath(body); } catch (e) { console.warn('KaTeX unavailable in preview:', e.message); }
      }
      _fitPreview();
    };
    document.querySelectorAll('.tpb-preview-mode-btn').forEach(b => { b.onclick = () => show(b.dataset.mode === 'answer'); });
    await show(false);
    $('tpb-preview-modal')?.classList.remove('hidden');
    _fitPreview();
  }

  async function _exportPdf(paper, withAnswers, btn) {
    const status = $('tpb-pdf-status');
    const original = btn.textContent;
    const institutionName = $('tpb-institution-name')?.value?.trim() || '';
    const language = $('tpb-pdf-language')?.value || 'marathi';
    btn.disabled = true;
    btn.textContent = '⏳ तयार करत आहे...';
    if (status) status.textContent = '';
    try {
      await DB.setSetting?.(INSTITUTION_NAME_KEY, institutionName).catch(() => {});
      await DB.setSetting?.(PDF_LANGUAGE_KEY, language).catch(() => {});
      const full = await API.fetchTeacherSlsPaper(paper._id);
      if (full.engine && window.QUIZ_PDF) await QUIZ_PDF.exportQuizPaper(await _engineQuiz(full), { withAnswers, institutionName, language });
      else if (_isMcqPaper(full) && window.QUIZ_PDF) await QUIZ_PDF.exportQuizPaper(await _localPics(_quizFromPaper(full)), { withAnswers, institutionName, language });
      else if (withAnswers) await PAPER_PDF.exportAnswerSheet(full, { institutionName, language });
      else await PAPER_PDF.exportQuestionPaper(full, { institutionName, language });
      if (status) status.textContent = '✅ PDF तयार झाला — share sheet उघडलं आहे.';
    } catch (err) {
      console.error('PDF export failed:', err);
      if (status) status.textContent = '❌ PDF तयार करताना error आला.';
      APP?.toast?.('PDF export failed', 'error');
    } finally {
      btn.disabled = false;
      btn.textContent = original;
    }
  }

  return {
    init,
    __test: {
      setState: ({ batch, subjects, chapters } = {}) => {
        if (batch !== undefined) _batch = batch;
        if (subjects !== undefined) _subjects = subjects;
        if (chapters !== undefined) _chapters = chapters;
      },
      getState: () => ({ batch: _batch, subjects: _subjects, chapters: _chapters, selectedQuestions: _selectedQuestions }),
      onBatchChange: _onBatchChange,
      onSubjectsChanged: _onSubjectsChanged,
      onChaptersChanged: _onChaptersChanged,
      chapterIdsParam: _chapterIdsParam,
      chapterLabelFor: _chapterLabelFor,
      openMarkPicker: _openMarkPicker,
      runAutoFill: _runAutoFill,
      savePaper: _savePaper,
      addSelectedQuestion: _addSelectedQuestion,
      showPdfExportPanel: _showPdfExportPanel,
      exportPdf: _exportPdf,
    },
  };
})();

window.TEACHER_PAPER_BUILDER = TEACHER_PAPER_BUILDER;
