/* ════════════════════════════════════════
   engineApp.js — the app's engine courses (owner 2026-12-06)   Global: ENGINE_APP
   A course with an engine key (4थी / 7वी शिष्यवृत्ती today, later more) studies only from the engine on the phone.
   The old app stays as it is for every other course; each old screen asks ENGINE_APP.owns(batch) once and, for an
   engine course, takes the engine's way from here. Kept in one place so the old ways can be switched off later, and
   so a new engine (a new key in the engine pack + the course list) gets all of this with no new work.
     • course page: every lesson "4 tests · ✅ given · 📥 offline" (ui.js), 🎯 सराव = the lesson's kinds (app.js)
     • the Words tab and Me › Word Tests are hidden for an engine student
════════════════════════════════════════ */
const ENGINE_APP = (() => {
  const keyOf = b => (window.API?.engineKeyOf ? API.engineKeyOf(b) : '');
  const owns = batch => !!keyOf(batch);
  let _profile = null;
  // the logged-in student's (first) course is an engine course
  function isEngineStudent() {
    const b = (_profile?.assigned_batches || [])[0] || '';
    return !!b && owns(b);
  }
  let _restoring = false;
  // English medium (owner 2026-12-06: English medium never gets Marathi): the app's own words in English too
  function isEnglish() {
    const b = (_profile?.assigned_batches || [])[0] || '';
    return !!b && owns(b) && (window.DT_ENGINE?.langOf?.(b) === 'en');
  }
  const t = (mr, en) => (isEnglish() ? String(en).replace(/महा-Test/g, 'Maha-Test') : mr);
  async function refreshProfile() {
    _profile = await window.API?.getStudentProfile?.().catch(() => null) || _profile; applyTabs();
    // a new phone: the engine tests come back once (DT_ENGINE.restoreHistory)
    if (isEngineStudent() && !_restoring) { _restoring = true; window.DT_ENGINE?.restoreHistory?.().catch(() => 0).finally(() => { _restoring = false; }); }
    return _profile;
  }

  // course page facts (DT_ENGINE knows the lessons and the phone's tests)
  const chapterFacts = (batch, subject, chapters) => window.DT_ENGINE?.chapterFacts?.(batch, subject, chapters) || Promise.resolve({});

  // 🎯 सराव करा: the Digital Teacher opens on the lesson's kinds (10 new questions of one kind)
  async function practice(batch, subject, chapter) {
    const x = await window.DT_ENGINE?.lessonOf?.(batch, subject, chapter).catch(() => null);
    if (!x) return window.APP?.toast?.(t('हा धडा अजून तयार होत आहे', 'This lesson is still being made'), 'info');
    return window.DIGITAL_TEACHER?.ask?.({ practice: x }, `🎯 ${chapter} — ${t('सराव', 'Practice')}`);
  }

  // 📘 नोट्स: a lesson with engine notes opens them with the Digital Teacher (note → समजले का → सराव → टेस्ट); else false
  async function notes(batch, subject, chapter) {
    const x = await window.DT_ENGINE?.lessonOf?.(batch, subject, chapter).catch(() => null);
    if (!x || !window.ENGINE?.notes?.get?.(API.engineExamOf?.(keyOf(batch)) || '', x.les, { lang: isEnglish() ? 'en' : 'mr' })) return false;
    window.DIGITAL_TEACHER?.ask?.({ notes: x }, `📘 ${chapter} — ${t('नोट्स', 'Notes')}`);
    return true;
  }

  // 🔍 Home search: the course's lessons (names on the phone), every word of the query must match
  async function searchLessons(q) {
    const batch = (_profile?.assigned_batches || [])[0] || ''; if (!owns(batch)) return [];
    const words = String(q || '').toLowerCase().split(/\s+/).filter(Boolean), out = [];
    for (const s of (await DB.getSubjectsByBatch(batch).catch(() => [])) || []) {
      const subject = s.name || s;
      for (const c of (await DB.getChaptersByBatchSubject(batch, subject).catch(() => [])) || []) {
        const chapter = c.name || c, hay = `${chapter} ${subject}`.toLowerCase();
        if (words.every(w => hay.includes(w))) out.push({ batch, subject, chapter });
      }
    }
    return out.slice(0, 12);
  }

  // Me tab: the engine questions a student met (they live inside the engine tests, not in the question bank)
  async function questionsOf(attempts) {
    const ids = new Set((attempts || []).filter(a => /^dt-/.test(a.quiz_id || '')).map(a => a.quiz_id));
    if (!ids.size) return [];
    const out = [];
    for (const q of (await DB.getAllQuizzes().catch(() => [])) || []) {
      if (!ids.has(q.quiz_id)) continue;
      for (const x of q.questions || []) out.push({ ...x, batch: q.batch, subject: q.subject, chapter: q.chapter, quiz_id: q.quiz_id });
    }
    return out;
  }

  // the Words tab (word learning is for the regular classes)
  function applyTabs() {
    const on = isEngineStudent();
    const b = document.getElementById('bnav-vocab');
    if (b) b.classList.toggle('hidden', on);
    // Home search finds the lessons here (not notes / exercise questions)
    const si = document.getElementById('home-search-input');
    if (si) { if (!si.dataset.ph0) si.dataset.ph0 = si.placeholder; si.placeholder = on ? t('धडा शोधा…', 'Search a lesson…') : si.dataset.ph0; }
    // the course page's "विषय" heading
    const h = [...document.querySelectorAll('#screen-course .section-label')].find(x => /^(विषय|Subjects)$/.test(x.textContent.trim()));
    if (h) h.textContent = t('विषय', 'Subjects');
    // Home's share button (English medium: English, owner 2026-12-14)
    const sh = document.getElementById('home-share-app-btn');
    if (sh) sh.textContent = t('📤 मित्रांना App Share करा', '📤 Share the app with friends');
  }

  document.addEventListener('DOMContentLoaded', () => { setTimeout(refreshProfile, 1500); });
  return { owns, keyOf, isEngineStudent, isEnglish, t, refreshProfile, chapterFacts, practice, notes, searchLessons, questionsOf, applyTabs };
})();
window.ENGINE_APP = ENGINE_APP;
