/* ═══════════════════════════════════════════════════════════════
   student-app/dtEngine.js — the Digital Teacher's test series (plan P4, owner 2026-12-03)

   ONLY for classes whose question engine is ready (4थी / 7वी शिष्यवृत्ती). Every other class
   (8वी NMMS, 10वी …) keeps today's Digital Teacher exactly as it is — this file does nothing there.

   • Every lesson: "‹धडा› टेस्ट 1 सोपी / 2 मध्यम / 3 कठीण / 4 मिक्स" — the same 20 questions for every
     student (engine seed), then 🎲 new tests. 20 questions = 20 marks.
   • A test is kept on the phone as a quiz (source 'engine') of the student's class with the lesson as its
     chapter, so it opens in the app's own test player (page with "▶ सुरू करा") and stays in Tests,
     lesson-wise. The result goes to the server as an attempt (/api/attempts/engine) → teacher / parent reports.
   • No locks: 60% → the teacher suggests the next test, but "पुढची test दे" always gives it.
   • A test left half-way → "पुढे सुरू करा" (the test player keeps the answers until Submit).
   • No chat is saved: the next step is read from the saved tests.
   • Voice: the teacher's lines, numbers read as Marathi words (🔊 in the chat).
   Global: DT_ENGINE
═══════════════════════════════════════════════════════════════ */
const DT_ENGINE = (() => {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
  const SEC = 60;   // 60 सेकंद प्रत्येक प्रश्नाला (शिष्यवृत्ती व TET दोन्ही)
  const isTet = () => /^tet/.test(String(C?.exam || ''));
  // 📋 an exam with its own pattern in the engine (ENGINE.profile: AISSEE …) — subjects, marks, papers come from it;
  // without one (4थी / 7वी / TET) everything stays as before
  const prof = () => { if (!C) return null; if (C._p === undefined && window.ENGINE?.profile) C._p = ENGINE.profile(C.exam) || null; return C._p || null; };
  const examProf = () => prof();   // for functions whose own `prof` (the student's profile) hides the one above
  // marks of one question of a subject: the profile's (AISSEE गणित 3, the rest 2), else शिष्यवृत्ती 2, TET 1
  const MARKS_OF = sub => { const p = prof(); if (p) return p.marks?.[sub] ?? p.marks?.['*'] ?? 2; return isTet() ? 1 : 2; };
  const marksSum = (qs, sub) => qs.reduce((a, q) => a + MARKS_OF(q.subject || sub), 0);
  const PASS = 60, RATE_KEY = 'dt_rate', VOICE_KEY = 'dt_voice', PLAY = 'https://play.google.com/store/apps/details?id=com.nkseduorbit.student';

  // ── which classes: 4थी / 7वी शिष्यवृत्ती only ──
  // 🎓 the course's fixed engine key from the server (sch4-mr, sch7-en …; owner 2026-12-05) — never its name;
  // an older course without a key: guessed from the name as before (API.engineKeyOf does both)
  const keyOf = batch => (window.API?.engineKeyOf ? API.engineKeyOf(batch) : '');
  // the exam of a course key (sch4-mr → '4', a later engine nmms8-mr → '8'): the number in the key's first part
  function examOf(batch) { const k = keyOf(batch); return k ? (window.API?.engineExamOf ? API.engineExamOf(k) : (k.split('-')[0].match(/\d+/) || [null])[0]) || null : null; }
  function langOf(batch, medium) {
    const k = keyOf(batch);
    if (k && !medium) return k.split('-')[1];
    const t = `${batch || ''} ${medium || ''}`;
    if (/semi|सेमी/i.test(t)) return 'semi';
    if (/english/i.test(t)) return 'en';
    return k ? k.split('-')[1] : 'mr';
  }
  let C = null;   // { exam, lang, batch, en }
  async function context(profile) {
    const batch = API.activeBatch(profile) || '';
    const exam = examOf(batch);
    if (!exam) { C = null; return null; }
    const md = await DB.getSetting('dt_medium', null).catch(() => null);
    const lang = langOf(batch, md && md.batch === batch ? md.medium : '');
    // 🧩 the engine started only the last course's pieces: a new course needs its own → the app starts again once
    if (window.ENGINE && window.ENGINE_LOADER?.want && !(await ENGINE_LOADER.want(exam))) { location.reload(); return null; }
    C = { exam, lang, batch, en: lang === 'en' };
    if (lang === 'semi') setSemi(await DB.getSetting('dt_semi_en', null).catch(() => null));
    return C;
  }
  const active = () => !!C;
  // the lesson's name in the course: English medium sees it in English (the key inside stays the मराठी name)
  const chName = les => (C?.en && window.ENGINE?.nameEn ? ENGINE.nameEn(les) || les : les);
  // ── each medium studies its own paper (owner 2026-12-05) ──
  // English medium: Paper 1 = English (first language) 25 + गणित 50, Paper 2 = मराठी (third language) 25 + बुद्धिमत्ता 50 —
  // its मराठी questions are made in मराठी. Marathi / सेमी medium: Paper 1 = मराठी 25 + गणित 50, Paper 2 = English 25 +
  // बुद्धिमत्ता 50, without the English-medium (first language) lessons.
  const firstLangEn = name => /^English medium/i.test(String(name || ''));
  // सेमी इंग्रजी (owner 2026-12-07): the child picks which subjects come in English (गणित, बुद्धिमत्ता) — those questions come in English with
  // मराठी under them ('semix'), their notes and the teacher in English; the rest मराठी. Nothing picked yet = as before (गणित in both).
  const SEMI_SUBS = ['गणित', 'बुद्धिमत्ता'];
  function setSemi(v) {
    if (!C) return; C.semiEn = Array.isArray(v) ? v : null;
    const cat = C.semiEn && window.ENGINE?.catalog?.(C.exam)?.[0];
    C.semiLes = new Set(cat ? cat.subjects.filter(x => C.semiEn.includes(x.subject)).flatMap(x => x.lessons.map(l => l.name)) : []);
  }
  const semiOn = sub => C?.lang === 'semi' && Array.isArray(C.semiEn) && C.semiEn.includes(sub);
  const langFor = sub => (C?.lang === 'semi' && Array.isArray(C.semiEn) ? (C.semiEn.includes(sub) ? 'semix' : 'mr') : C?.en && sub === 'मराठी' ? 'mr' : C?.lang || 'mr');
  const noteLang = les => (C?.en || (C?.semiLes && C.semiLes.has(les)) ? 'en' : 'mr');
  function chooseSemi(then) {
    const pick = new Set(C.semiEn || []);
    const draw = () => {
      UI.say('🌐 कोणते विषय English मध्ये शिकायचे? निवडलेल्या विषयाचे प्रश्न English मध्ये (खाली मराठी), नोट्स व शिक्षक English मध्ये. निवडा आणि ✓ झाले दाबा.');
      UI.buttons([...SEMI_SUBS.map(x => [`${pick.has(x) ? '☑' : '☐'} ${x}`, () => { pick.has(x) ? pick.delete(x) : pick.add(x); draw(); }]),
        ['✓ झाले', async () => { const v = [...pick]; await DB.setSetting('dt_semi_en', v).catch(() => {}); setSemi(v);
          UI.say(v.length ? `ठीक आहे: ${v.join(', ')} English मध्ये, बाकी मराठीत. हे कधीही बदलता येईल.` : 'ठीक आहे: सगळे विषय मराठीत. हे कधीही बदलता येईल.'); if (then) then(); }]]);
    };
    draw();
  }
  function subjectsOf(cat) {
    // a profile's subjects for the medium, in the paper's order (AISSEE: मराठी course has no English, English course no मराठी)
    const only = prof()?.subjects?.[C?.en ? 'en' : 'mr'];
    if (only) return only.map(n => (cat?.subjects || []).find(s => s.subject === n)).filter(s => s && s.lessons.length);
    return (cat?.subjects || []).map(s => (s.subject === 'English' && !C?.en ? { ...s, lessons: s.lessons.filter(l => !firstLangEn(l.name)) } : s)).filter(s => s.lessons.length);
  }
  // a paper whose parts may be in two languages (English medium: मराठी + बुद्धिमत्ता) — one language: as before
  async function paperOf(E, { parts, level = 3, seed }) {
    const langs = [...new Set(parts.map(p => langFor(p.subject)))];
    // extra: the guide-book kinds come after the pattern questions (old packs ignore it)
    if (langs.length === 1) return E.paper({ exam: C.exam, lang: langs[0], level, parts, seed, extra: true });
    const out = [];
    for (let i = 0; i < parts.length; i++) out.push(...await E.paper({ exam: C.exam, lang: langFor(parts[i].subject), level, parts: [parts[i]], seed: seed === undefined ? undefined : `${seed}|${i}`, extra: true }));
    return out.filter(q => !q.extra).concat(out.filter(q => q.extra));
  }
  // 🎯 an exam-group student is an adult (owner 2026-12-09): the same words, no parents, "तुम्ही" (EXAM_SECTION.tone)
  const T = (mr, en) => { const s = C?.en ? String(en).replace(/महा-Test/g, 'Maha-Test') : mr; return window.EXAM_SECTION?.tone ? EXAM_SECTION.tone(s) : s; };

  // ── the engine's subject → the class's subject as the Admin named it (English → इंग्रजी …) ──
  // the class's subject for an engine subject — an English-medium class carries the English names (core/engineCourseData.js SUBN.en)
  const ALIAS = { 'English': ['English', 'इंग्रजी', 'Eng'], 'गणित': ['गणित', 'Maths', 'Math', 'Mathematics'], 'बुद्धिमत्ता': ['बुद्धिमत्ता', 'Intelligence', 'MAT'], 'मराठी': ['मराठी', 'Marathi'],
    'बालमानसशास्त्र': ['बालमानसशास्त्र', 'Child Development and Pedagogy'], 'परिसर अभ्यास': ['परिसर अभ्यास', 'Environmental Studies', 'EVS'], 'विज्ञान': ['विज्ञान', 'Science'],
    'इतिहास': ['इतिहास', 'History'], 'भूगोल': ['भूगोल', 'Geography'], 'नागरिकशास्त्र व अर्थशास्त्र': ['नागरिकशास्त्र व अर्थशास्त्र', 'Civics and Economics'],
    'सामान्य ज्ञान': ['सामान्य ज्ञान', 'General Knowledge', 'GK', 'सा. ज्ञान'], 'इतिहास व नागरिकशास्त्र': ['इतिहास व नागरिकशास्त्र', 'History and Civics'] };   // the last: 8वी NMMS
  let _bsubs = null;
  async function classSub(sub, batch = C?.batch) {
    if (!_bsubs || _bsubs.batch !== batch) _bsubs = { batch, list: ((await DB.getSubjectsByBatch(batch).catch(() => [])) || []).map(x => x.name || x) };
    const want = (ALIAS[sub] || [sub]).map(x => x.toLowerCase());
    return _bsubs.list.find(n => want.includes(String(n).toLowerCase())) || sub;
  }
  // every engine lesson is a chapter of the class's subject (Course → subject → chapter → Test 1–4), like the Admin's tests
  async function addLessonChapters(batch) {
    if (!examOf(batch)) return false;
    const p = await API.getStudentProfile?.().catch(() => null); if (!(await context(p)) || C.batch !== batch) return false;
    const E = await ENGINE_LOADER.ready().catch(() => null); if (!E) return false;
    _bsubs = null;
    const have = new Set();
    for (const s of subjectsOf(E.catalog(C.exam)[0])) {
      let sub = await classSub(s.subject, batch);
      // the class has no such subject yet (an English-medium class has no मराठी): add it on this phone, named for the medium
      if (!_bsubs.list.some(n => String(n).toLowerCase() === String(sub).toLowerCase())) {
        sub = C.en ? s.subject_en || s.subject : s.subject;
        await DB.saveBatchSubject({ batch, name: sub }, { queueOnFailure: false }).catch(() => {});
        _bsubs = null; await classSub(s.subject, batch);
      }
      if (!have.has(sub)) { have.add(sub); for (const ch of (await DB.getChaptersByBatchSubject(batch, sub).catch(() => [])) || []) have.add(sub + '' + (ch.name || ch)); }
      for (const l of s.lessons) { const cn = chName(l.name); if (!have.has(sub + '' + cn)) { await DB.saveSubjectChapter({ batch, subject: sub, name: cn }, { queueOnFailure: false }).catch(() => {}); have.add(sub + '' + cn); } }
    }
    return true;
  }
  // a chapter of the class that is an engine lesson: its Test 1–4 are made (once) so they are listed like the Admin's tests
  async function ensureLessonTests(batch, subject, chapter) {
    if (!examOf(batch)) return false;
    const p = await API.getStudentProfile?.().catch(() => null); if (!(await context(p)) || C.batch !== batch) return false;
    const E = await ENGINE_LOADER.ready().catch(() => null); if (!E) return false;
    for (const s of subjectsOf(E.catalog(C.exam)[0])) {
      const les = s.lessons.find(l => l.name === chapter || chName(l.name) === chapter)?.name;
      if (await classSub(s.subject, batch) !== subject || !les) continue;
      for (const no of [1, 2, 3, 4]) if (!(await DB.getQuiz(quizId(s.subject, les, no)).catch(() => null))) await makeTest(s.subject, les, no).catch(e => console.warn('engine test', e));
      return true;
    }
    return false;
  }

  // ── tests on the phone ──
  async function myQuizzes() { return (await DB.getAllQuizzes().catch(() => [])).filter(q => q.source === 'engine' && q.batch === C.batch && q.dt); }
  async function myAttempts() { return (await DB.getAllAttempts().catch(() => [])).filter(a => /^dt-/.test(a.quiz_id || '')).sort((a, b) => Date.parse(b.date || 0) - Date.parse(a.date || 0)); }
  const quizId = (sub, les, no) => no ? `dt-${C.exam}-${C.lang}-t${no}-${hash(sub + '|' + les)}` : `dt-${C.exam}-${C.lang}-r-${Date.now().toString(36)}`;

  // a reported question → another of the same kind, the same for everybody (seeded by the question's place)
  async function replaceQ(dt, q, isBad) {
    if (!dt?.subject || !q?.key) return null;
    const E = await ENGINE_LOADER.ready();
    const cands = await E.make({ exam: dt.exam, subject: dt.subject, lessons: dt.lesson ? [dt.lesson] : undefined, only: [q.key], count: 4, level: dt.level || 0, lang: dt.lang, seed: 'rep|' + q.q_id });
    for (const c of cands || []) {
      if (c.question === q.question || await isBad(c)) continue;
      return { ...q, question: c.question, image: c.image || '', options: c.options, option_images: c.option_images, answer: c.answer, explanation: c.explanation + (c.sol_image ? '\n🖼 ' + c.sol_image : '') };
    }
    return null;
  }
  async function makeTest(sub, les, no, level) {
    const E = await ENGINE_LOADER.ready();
    const lang = langFor(sub);
    const qs = no ? await E.fixedTest({ exam: C.exam, subject: sub, lesson: les, no, lang })
      : await E.make({ exam: C.exam, subject: sub, lessons: [les], count: 20, level, lang });
    const id = quizId(sub, les, no), name = E.testName(les, no, no ? no - 1 : level, C.en ? 'en' : 'mr'), now = new Date().toISOString();
    const old = no ? await DB.getQuiz(id).catch(() => null) : null;
    const quiz = {
      quiz_id: id, title: name, batch: C.batch, subject: await classSub(sub), chapter: chName(les), status: 'published', source: 'engine',
      timer_mode: 'per_question', timer_value: SEC, shuffle: false, version: 1, synced: true,
      created_at: old?.created_at || now, updated_at: now,
      dt: { exam: C.exam, lang, subject: sub, lesson: les, no, level: no ? no - 1 : level },
      dt_intro: { title: name, start: T('▶ सुरू करा', '▶ Start'), text: T(`${qs.length} प्रश्न · ${marksSum(qs, sub)} गुण · प्रत्येक प्रश्नाला ${SEC} सेकंद\nप्रत्येक प्रश्नाला 4 पर्याय, एक बरोबर.\nउत्तर दिले की लगेच उकल आणि युक्ती दिसेल.\nमध्येच थांबलात तरी चालेल — पुढच्या वेळी तिथून सुरू होईल.`, `${qs.length} questions · ${marksSum(qs, sub)} marks · ${SEC} seconds a question\nEach question has 4 options, one is right.\nAfter each answer you see the solution and a trick.\nYou can stop any time — next time it goes on from there.`) },
      questions: qs.map((q, i) => ({
        q_id: `${id}-${i + 1}`, key: q.key || '', type: 'mcq', question: q.question, image: q.image || '', options: q.options, option_images: q.option_images,
        answer: q.answer, explanation: q.explanation + (q.sol_image ? '\n🖼 ' + q.sol_image : ''), marks: MARKS_OF(sub),
        ...(q.grp ? { grp: q.grp, tags: ['grp:' + q.grp] } : {}),
      })),
    };
    await DB.saveQuiz(quiz, { queueOnFailure: false });
    return quiz;
  }

  // which kinds of question this student has answered (any engine test), and how each went
  async function kindStats() {
    const qz = new Map((await myQuizzes()).map(q => [q.quiz_id, q])), st = {};
    for (const a of await myAttempts()) {
      const q = qz.get(a.quiz_id); if (!q) continue;
      const keyOf = new Map(q.questions.map(x => [x.q_id, x.key]));
      for (const x of a.answers || []) { const k = keyOf.get(x.q_id); if (!k || x.given == null) continue; const r = (st[k] = st[k] || { n: 0, ok: 0 }); r.n++; if (x.correct) r.ok++; }
    }
    return st;
  }
  // the kinds that went wrong in one attempt: [{ key, n, wrong }] worst first
  function weakKinds(quiz, att) {
    const keyOf = new Map(quiz.questions.map(x => [x.q_id, x.key])), by = {};
    for (const x of att.answers || []) { const k = keyOf.get(x.q_id); if (!k) continue; const r = (by[k] = by[k] || { key: k, n: 0, wrong: 0 }); r.n++; if (!x.correct) r.wrong++; }
    return Object.values(by).filter(r => r.wrong >= 2 || (r.wrong && r.wrong === r.n)).sort((a, b) => b.wrong - a.wrong || b.wrong / b.n - a.wrong / a.n);
  }
  const kindOf = (sub, les, key) => (ENGINE.catalog(C.exam)[0]?.subjects.find(s => s.subject === sub)?.lessons.find(l => l.name === les)?.kinds || []).find(k => k.key === key);
  const kindLbl = (sub, key) => ENGINE.kindLabel(C.exam, sub, key, langFor(sub));
  // 🎯 practice of one kind: 10 new questions, kept under its lesson in "📂 माझ्या Tests"
  async function makeKind(sub, les, key, level) {
    const E = await ENGINE_LOADER.ready();
    const qs = await E.kindPractice({ exam: C.exam, subject: sub, key, level, lang: langFor(sub), count: 10 });
    const id = `dt-${C.exam}-${C.lang}-k-${Date.now().toString(36)}`, lv = (C.en ? ['Easy', 'Medium', 'Hard', 'Mix'] : ['सोपी', 'मध्यम', 'कठीण', 'मिक्स'])[level];
    return saveQuiz(id, `🎯 ${kindLbl(sub, key)} — ${T('सराव', 'practice')} (${lv})`, les, qs, { kind: 'type', subject: sub, lesson: les, key, level }, await classSub(sub));
  }
  async function pickKind(sub, les) {
    const ks = ENGINE.catalog(C.exam)[0].subjects.find(s => s.subject === sub)?.lessons.find(l => l.name === les)?.kinds || [], st = await kindStats();
    UI.say(T(`🎯 <b>${esc(les)}</b> — कोणत्या प्रकाराचा सराव? (✓ = सराव झाला)`, `🎯 <b>${esc(subName(les))}</b> — practise which kind? (✓ = practised)`));
    UI.buttons(ks.map(k => [`${st[k.key] ? (st[k.key].ok / st[k.key].n >= 0.6 ? '✓ ' : '⚠️ ') : ''}${kindLbl(sub, k.key)}`, () => pickKindLevel(sub, les, k.key)]));
  }
  function pickKindLevel(sub, les, key) {
    UI.buttons([0, 1, 2].map(lv => [`🎯 ${(C.en ? ['Easy', 'Medium', 'Hard'] : ['सोपी', 'मध्यम', 'कठीण'])[lv]} (10)`, () => startPaper(() => makeKind(sub, les, key, lv))]));
  }

  // best % per test number of a lesson, and the latest results
  async function lessonState(sub, les) {
    const qz = (await myQuizzes()).filter(q => q.dt.subject === sub && q.dt.lesson === les), at = await myAttempts(), by = {};
    for (const q of qz) { const a = at.filter(x => x.quiz_id === q.quiz_id); if (a.length) { const k = q.dt.no || 'r'; by[k] = Math.max(by[k] ?? -1, ...a.map(x => x.percent || 0)); } }
    // Test 1–4 by their fixed ids too (a new phone has the results back, not the tests)
    for (const no of [1, 2, 3, 4]) { const a = at.filter(x => x.quiz_id === quizId(sub, les, no)); if (a.length) by[no] = Math.max(by[no] ?? -1, ...a.map(x => x.percent || 0)); }
    return by;
  }

  // ── voice: numbers as Marathi words ──
  const MRN = ('शून्य एक दोन तीन चार पाच सहा सात आठ नऊ दहा अकरा बारा तेरा चौदा पंधरा सोळा सतरा अठरा एकोणीस वीस एकवीस बावीस तेवीस चोवीस पंचवीस सव्वीस सत्तावीस अठ्ठावीस एकोणतीस तीस ' +
    'एकतीस बत्तीस तेहेतीस चौतीस पस्तीस छत्तीस सदतीस अडतीस एकोणचाळीस चाळीस एकेचाळीस बेचाळीस त्रेचाळीस चव्वेचाळीस पंचेचाळीस सेहेचाळीस सत्तेचाळीस अठ्ठेचाळीस एकोणपन्नास पन्नास ' +
    'एक्कावन्न बावन्न त्रेपन्न चोपन्न पंचावन्न छप्पन्न सत्तावन्न अठ्ठावन्न एकोणसाठ साठ एकसष्ट बासष्ट त्रेसष्ट चौसष्ट पासष्ट सहासष्ट सदुसष्ट अडुसष्ट एकोणसत्तर सत्तर ' +
    'एकाहत्तर बाहत्तर त्र्याहत्तर चौऱ्याहत्तर पंचाहत्तर शहात्तर सत्याहत्तर अठ्ठ्याहत्तर एकोणऐंशी ऐंशी एक्याऐंशी ब्याऐंशी त्र्याऐंशी चौऱ्याऐंशी पंच्याऐंशी शहाऐंशी सत्त्याऐंशी अठ्ठ्याऐंशी एकोणनव्वद नव्वद ' +
    'एक्याण्णव ब्याण्णव त्र्याण्णव चौऱ्याण्णव पंच्याण्णव शहाण्णव सत्त्याण्णव अठ्ठ्याण्णव नव्व्याण्णव').split(' ');
  const HUN = ['', 'एकशे', 'दोनशे', 'तीनशे', 'चारशे', 'पाचशे', 'सहाशे', 'सातशे', 'आठशे', 'नऊशे'];
  function mrNum(n) {
    n = Math.floor(n); if (n < 100) return MRN[n];
    const parts = [], cr = Math.floor(n / 1e7), lk = Math.floor(n / 1e5) % 100, th = Math.floor(n / 1000) % 100, hu = Math.floor(n / 100) % 10, re = n % 100;
    if (cr) parts.push(mrNum(cr) + ' कोटी'); if (lk) parts.push(MRN[lk] + ' लाख'); if (th) parts.push(MRN[th] + ' हजार');
    if (hu) parts.push(hu === 1 && !re && !th && !lk && !cr ? 'शंभर' : HUN[hu]); if (re) parts.push(MRN[re]);
    return parts.join(' ');
  }
  const MATH = /[÷×=+−]|\s-\s/;
  function mrSpeak(t) {
    t = String(t).replace(/[०-९]/g, d => '०१२३४५६७८९'.indexOf(d));
    return String(t).replace(/[०-९]/g, d => '०१२३४५६७८९'.indexOf(d)).replace(/(\d),(?=\d)/g, '$1')
      .replace(/₹\s*/g, '').replace(/(\d+)\.(\d+)/g, (m, a, b) => `${mrNum(+a)} पूर्णांक ${b.split('').map(d => MRN[+d]).join(' ')}`)
      // owner 2026-12-03: textbook words, never "बटे" — a fraction in a sum: "तीन चतुर्थांश" / "सात छेद बारा";
      // a score or a count (28/40, 3/7): "चाळीस पैकी अठ्ठावीस"; ÷ भागिले, × गुणिले, + अधिक, − वजा, = बरोबर
      .replace(/(\d+)\s*\/\s*(\d+)/g, (m, a, b) => (MATH.test(t) ? `${mrNum(+a)} छेद ${mrNum(+b)}` : `${mrNum(+b)} पैकी ${mrNum(+a)}`))
      .replace(/÷/g, ' भागिले ').replace(/×/g, ' गुणिले ').replace(/\s\+\s|\+/g, ' अधिक ').replace(/−|\s-\s/g, ' वजा ').replace(/=/g, ' बरोबर ')
      .replace(/(\d+)\s*%/g, (m, a) => `${mrNum(+a)} टक्के`)
      .replace(/\d+/g, m => (m.length > 12 ? m.split('').map(d => MRN[+d]).join(' ') : mrNum(+m)));
  }
  let voiceOn = false, voices = [];
  const loadVoices = () => { try { voices = speechSynthesis.getVoices() || []; } catch { voices = []; } };
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  // the voice is ON from the start (owner: sound without any phone setting); 🔊 / 🔇 in the chat
  async function initVoice() { voiceOn = !!(await DB.getSetting(VOICE_KEY, true).catch(() => true)); return voiceOn; }
  function toggleVoice() { voiceOn = !voiceOn; DB.setSetting(VOICE_KEY, voiceOn).catch(() => {}); if (!voiceOn) { try { speechSynthesis.cancel(); } catch {} try { NT()?.stop(); } catch {} } return voiceOn; }
  // In the app (Android) the WebView has no reliable speechSynthesis → the phone's own text-to-speech
  // (Capacitor TextToSpeech): मराठी if the phone has it, else हिंदी (reads देवनागरी; on almost every Android), else English
  const NT = () => (window.Capacitor?.isNativePlatform?.() ? window.Capacitor?.Plugins?.TextToSpeech : null);
  let ntLang = null;
  async function nativeLang() {
    if (ntLang) return ntLang;
    for (const l of C.en ? ['en-IN', 'en-US'] : ['mr-IN', 'hi-IN', 'en-IN']) { try { const r = await NT().isLanguageSupported({ lang: l }); if (r?.supported) return (ntLang = l); } catch { /* next */ } }
    return (ntLang = C.en ? 'en-US' : 'hi-IN');
  }
  let lastSay = 0;
  // stop the teacher at once (a button, Next / Prev, a test opening, the chat closing)
  function hush(keepClock) { if (!keepClock) lastSay = 0; try { window.speechSynthesis?.cancel(); } catch {} try { NT()?.stop().catch(() => {}); } catch {} }
  function speak(html) {
    if (!voiceOn || !C) return;
    const text = String(html).replace(/<[^>]+>/g, ' ').replace(/&#39;/g, "'").replace(/&[a-z]+;|&#\d+;/g, ' ').replace(/[\u{1F300}-\u{1FAFF}⌀-⏿☀-➿✓✕]/gu, '').replace(/\s+/g, ' ').trim();
    if (!text) return;
    // owner 2026-12-03: short lines only — the first sentence, at most 12 words (the rest stays written in the chat)
    const parts = text.split(/(?<=[.!?।])\s+|\s+—\s+/).map(x => x.trim()).filter(Boolean);
    let first = parts[0] || text;
    for (const x of parts.slice(1)) { if ((first + ' ' + x).split(' ').length > 12) break; first += ' ' + x; }
    const w = first.split(' '); if (w.length > 12) first = w.slice(0, 12).join(' ');
    const say = C.en ? first : mrSpeak(first);
    // lines said together (one reply) play one after another; a new reply stops what was still playing
    const now = Date.now(), burst = now - lastSay < 1500; lastSay = now;
    if (!burst) hush(true);
    if (NT()) { nativeLang().then(lang => NT().speak({ text: say, lang, rate: 0.85, pitch: 1.05, volume: 1, queueStrategy: 1 })).catch(() => {}); return; }
    if (!window.speechSynthesis) return;
    try {
      const u = new SpeechSynthesisUtterance(say);
      const want = C.en ? ['en-IN', 'en'] : ['mr-IN', 'mr', 'hi-IN', 'hi'];
      u.voice = want.map(l => voices.find(v => v.lang && v.lang.toLowerCase().startsWith(l.toLowerCase()))).find(Boolean) || null;
      u.lang = u.voice?.lang || (C.en ? 'en-IN' : 'mr-IN'); u.rate = 0.85; u.pitch = 1.08;
      speechSynthesis.speak(u);   // queued: the teacher's lines one after another
    } catch { /* no voice on this phone */ }
  }

  // ── the chat part (called by DIGITAL_TEACHER while it draws the day) ──
  // ui: { say(html), buttons([[label, fn]]), card(html), open(quizId) }
  let UI = null;
  const lvlName = i => (C.en ? ['Easy', 'Medium', 'Hard', 'Mix'] : ['सोपी', 'मध्यम', 'कठीण', 'मिक्स'])[i] || '';
  const subName = s => (C.en && window.ENGINE?.nameEn ? ENGINE.nameEn(s) : s);
  /* ── 📘 नोट → समजले का → सराव → चाचणी → उजळणी (owner 2026-12-06) ──
     Only for a course whose engine has notes (ENGINE.notes — TET today; any later engine that ships notes gets it).
     • Test 1 of a lesson opens after its practice reaches 80% (10 questions over the lesson's paper kinds), or after
       3 practice tries (nobody stays stuck); a lesson already tested is never locked; the full papers are always open.
     • Review: a kind answered wrong comes back after 1, 3, 7, 14, 30 days — worked out from the phone's own attempts. */
  const GATE = 80, GATE_TRIES = 3, REVIEW_DAYS = [1, 3, 7, 14, 30];
  const noteOf = les => { try { return (C && window.ENGINE?.notes?.get?.(C.exam, les, { lang: noteLang(les) })) || null; } catch { return null; } };
  async function notesRead(les) {
    const n = noteOf(les); if (!n) return null;
    const m = (await DB.getSetting('dt_notes_read', {}).catch(() => ({}))) || {}, steps = n.blocks.filter(b => b.t === 'step').length, r = (m[n.id] || []).length;
    return { id: n.id, steps, read: r, done: r >= steps };
  }
  async function lessonPractice(sub, les) {
    const ids = new Set((await myQuizzes()).filter(q => q.dt.kind === 'lp' && q.dt.subject === sub && q.dt.lesson === les).map(q => q.quiz_id));
    const at = (await myAttempts()).filter(a => ids.has(a.quiz_id));
    return { tries: at.length, best: at.length ? Math.max(...at.map(a => a.percent || 0)) : -1 };
  }
  // 🎯 the lesson's practice: 10 questions over the kinds the note marks for the paper (⭐⭐⭐ first), with solutions
  async function makeLessonPractice(sub, les) {
    const E = await ENGINE_LOADER.ready(), n = noteOf(les);
    const f = (n?.blocks || []).find(b => b.t === 'focus'), items = (f?.items || []).slice().sort((a, b) => (b.stars || 0) - (a.stars || 0));
    const all = (E.catalog(C.exam)[0].subjects.find(s => s.subject === sub)?.lessons.find(l => l.name === les)?.kinds || []).map(k => k.key || k);
    let keys = [...new Set(items.flatMap(it => it.keys || []))].filter(k => all.includes(k)); if (!keys.length) keys = all;
    const qs = [];
    for (let i = 0; qs.length < 10 && i < keys.length * 3 + 10; i++) {
      const got = await E.kindPractice({ exam: C.exam, subject: sub, key: keys[i % keys.length], level: i < keys.length ? 0 : 1, lang: langFor(sub), count: 1 }).catch(() => []);
      qs.push(...got.filter(q => !qs.some(x => x.question === q.question)).slice(0, 10 - qs.length));
    }
    if (!qs.length) throw new Error(T('या धड्याचे प्रश्न सापडले नाहीत', 'no questions for this lesson'));
    const id = `dt-${C.exam}-${C.lang}-lp-${Date.now().toString(36)}`;
    return saveQuiz(id, `🎯 ${chName(les)} — ${T('धड्याचा सराव', 'lesson practice')}`, chName(les), qs, { kind: 'lp', subject: sub, lesson: les }, await classSub(sub));
  }
  // 🔁 kinds due for review today: the last day with a mistake, then each later day with all right pushes it on
  async function reviewDue() {
    const qz = new Map((await myQuizzes()).map(q => [q.quiz_id, q])), by = {};
    for (const a of [...await myAttempts()].reverse()) {
      const q = qz.get(a.quiz_id); if (!q) continue;
      const keyOf = new Map(q.questions.map(x => [x.q_id, x.key])), day = Math.floor(Date.parse(a.date || 0) / 864e5), seen = {};
      const subOf = k => q.dt.subject || q.dt.by?.[k]?.sub, lesOf = k => q.dt.lesson || q.dt.by?.[k]?.les;
      for (const x of a.answers || []) { const k = keyOf.get(x.q_id); if (!k || x.given == null) continue; (seen[k] ||= { ok: true }); if (!x.correct) seen[k].ok = false; }
      for (const [k, r] of Object.entries(seen)) {
        const st = (by[k] ||= { sub: subOf(k), les: lesOf(k), wrongDay: null, okDays: new Set() });
        if (!st.sub) st.sub = subOf(k);
        if (!r.ok) { st.wrongDay = day; st.okDays = new Set(); } else if (st.wrongDay != null && day > st.wrongDay) st.okDays.add(day);
      }
    }
    const today = Math.floor(Date.now() / 864e5);
    return Object.entries(by).filter(([, s]) => s.sub && s.wrongDay != null && s.okDays.size < REVIEW_DAYS.length && today >= s.wrongDay + REVIEW_DAYS[s.okDays.size]).map(([key, s]) => ({ key, ...s }));
  }
  async function makeReview(due) {
    const E = await ENGINE_LOADER.ready(), qs = [], by = {};
    for (const d of due.slice(0, 5)) { const got = await E.kindPractice({ exam: C.exam, subject: d.sub, key: d.key, level: 1, lang: langFor(d.sub), count: 2 }).catch(() => []); qs.push(...got); by[d.key] = { sub: d.sub, les: d.les }; }
    if (!qs.length) throw new Error(T('उजळणीचे प्रश्न सापडले नाहीत', 'no review questions'));
    const id = `dt-${C.exam}-${C.lang}-rv-${Date.now().toString(36)}`;
    return saveQuiz(id, T(`🔁 उजळणी — ${qs.length} प्रश्न`, `🔁 Review — ${qs.length} questions`), T('उजळणी', 'Review'), qs, { kind: 'rv', by });
  }
  // 🛠 the week's fix (owner 2026-12-15): the kinds got wrong in the last 7 days — the progress card's rule (under 75 %
  // with 2+ wrong, or most of them wrong) — become one test of new questions, from Saturday, once a week
  const weekNo = () => { const d = new Date(), m = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7); return `${m.getFullYear()}${String(m.getMonth() + 1).padStart(2, '0')}${String(m.getDate()).padStart(2, '0')}`; };
  const fixId = () => `dt-${C.exam}-${C.lang}-wf-${weekNo()}`;
  async function weekWeak() {
    const qz = new Map((await myQuizzes()).map(q => [q.quiz_id, q])), by = {}, from = Date.now() - 7 * 864e5;
    for (const a of await myAttempts()) {
      if (Date.parse(a.date || 0) < from) continue;
      const q = qz.get(a.quiz_id); if (!q || ['maha', 'wf', 'mb'].includes(q.dt.kind)) continue;
      const keyOf = new Map(q.questions.map(x => [x.q_id, x.key]));
      for (const x of a.answers || []) {
        const k = keyOf.get(x.q_id); if (!k || x.given == null) continue;
        const sub = q.dt.subject || q.dt.by?.[k]?.sub, les = q.dt.lesson || q.dt.by?.[k]?.les; if (!sub) continue;
        const r = (by[k] ||= { key: k, sub, les, ok: 0, of: 0 }); r.of++; if (x.correct) r.ok++;
      }
    }
    return Object.values(by).map(r => ({ ...r, wrong: r.of - r.ok, acc: Math.round(r.ok * 100 / r.of) }))
      .filter(r => (r.wrong >= 2 && r.acc < 75) || (r.wrong >= 1 && r.acc < 50)).sort((a, b) => a.acc - b.acc);
  }
  async function makeWeekFix(weak) {
    const E = await ENGINE_LOADER.ready(), qs = [], by = {}, list = weak.slice(0, 6), per = list.length <= 3 ? 4 : list.length <= 5 ? 3 : 2;
    for (const d of list) {
      const got = await E.kindPractice({ exam: C.exam, subject: d.sub, key: d.key, level: 1, lang: langFor(d.sub), count: per }).catch(() => []);
      qs.push(...got.filter(q => !qs.some(x => x.question === q.question))); by[d.key] = { sub: d.sub, les: d.les };
    }
    if (!qs.length) throw new Error(T('दुरुस्तीचे प्रश्न सापडले नाहीत', 'no questions for the fix'));
    return saveQuiz(fixId(), T(`🛠 आठवड्याची दुरुस्ती — ${qs.length} प्रश्न`, `🛠 The week's fix — ${qs.length} questions`), T('आठवड्याची दुरुस्ती', "Week's fix"), qs, { kind: 'wf', by });
  }
  // 📕 the mistake book (owner 2026-12-15): every question got wrong (lesson tests, papers, practice, review); it leaves
  // the book after it is right twice in a row in the book's own tests. Nothing goes to the server.
  async function mistakes() {
    const qz = new Map((await myQuizzes()).map(q => [q.quiz_id, q])), wrong = new Map(), okN = {};
    const sig = x => String(x.question || '') + '|' + String(x.answer || '');
    for (const a of [...await myAttempts()].reverse()) {   // the oldest first
      const q = qz.get(a.quiz_id); if (!q || q.dt.kind === 'maha') continue;
      const byId = new Map(q.questions.map(x => [x.q_id, x]));
      for (const x of a.answers || []) {
        const qq = byId.get(x.q_id); if (!qq || x.given == null) continue;
        const sg = sig(qq);
        if (q.dt.kind === 'mb') { if (wrong.has(sg)) okN[sg] = x.correct ? (okN[sg] || 0) + 1 : 0; continue; }
        if (!x.correct) { wrong.set(sg, { q: qq, sub: q.dt.subject || q.dt.by?.[qq.key]?.sub || '', les: q.dt.lesson || q.dt.by?.[qq.key]?.les || '', at: Date.parse(a.date || 0) }); okN[sg] = 0; }
      }
    }
    return [...wrong.entries()].filter(([sg]) => (okN[sg] || 0) < 2).map(([, v]) => v).sort((a, b) => b.at - a.at);
  }
  async function makeMistakeTest(list) {
    const pick = list.slice(0, 20), by = {};
    const qs = pick.map((v, i) => { if (v.q.key) by[v.q.key] = { sub: v.sub, les: v.les }; return { ...v.q, q_id: `mb${i}-${v.q.q_id}` }; });
    if (!qs.length) throw new Error(T('वहीत प्रश्न नाहीत', 'the book is empty'));
    const id = `dt-${C.exam}-${C.lang}-mb-${Date.now().toString(36)}`;
    return saveQuiz(id, T(`📕 चुकांची वही — ${qs.length} प्रश्न`, `📕 Mistake book — ${qs.length} questions`), T('चुकांची वही', 'Mistake book'), qs, { kind: 'mb', by });
  }
  // 📘 a wrong answer → the lesson's notes, at the point that question tests (owner 2026-12-15)
  function notesPlace(dt, key) {
    const les = dt?.lesson || dt?.by?.[key]?.les, sub = dt?.subject || dt?.by?.[key]?.sub;
    return C && les && sub && noteOf(les) ? { sub, les } : null;
  }
  // 🔒 free days over: no notes, no test, no practice — only the Test Series offer (owner 2026-12-16; महा-Test stays open)
  async function lockedNow() {
    const p = await API.getStudentProfile().catch(() => null);
    if (!isFreeOver(p)) return false;
    window.dispatchEvent(new Event('teachingboard:locked'));
    return true;
  }
  function openNotesAt(dt, key) {
    const p = notesPlace(dt, key); if (!p || !window.DT_NOTES) return false;
    lockedNow().then(l => { if (!l) openNotesAtNow(dt, key, p); });
    return true;
  }
  function openNotesAtNow(dt, key, p) {
    hush();
    DT_NOTES.open({ exam: C.exam, lang: noteLang(p.les), subject: p.sub, lesson: p.les, title: chName(p.les), focusKey: key, focusName: key ? kindLbl(p.sub, key) : '', keep: true,
      onPractice: k => startPaper(() => makeKind(p.sub, p.les, k || key, 0)), onTest: () => start(p.sub, p.les, 1) });
    return true;
  }
  async function openNotes(sub, les, teach) {
    if (!window.DT_NOTES || await lockedNow()) return;
    hush();
    DT_NOTES.open({ exam: C.exam, lang: noteLang(les), subject: sub, lesson: les, title: chName(les), teach: !!teach,
      onPractice: key => (key ? startPaper(() => makeKind(sub, les, key, 0)) : startPaper(() => makeLessonPractice(sub, les))),
      onTest: () => start(sub, les, 1) });
  }
  // the gate before a lesson's first test (only where the lesson has notes)
  async function gateOk(sub, les, no) {
    if (!no || !noteOf(les)) return true;
    const st = await lessonState(sub, les); if ([1, 2, 3, 4].some(n => st[n] != null)) return true;   // this lesson already has a test given
    const nr = await notesRead(les), pr = await lessonPractice(sub, les);
    if (pr.best >= GATE || pr.tries >= GATE_TRIES) return true;
    if (nr && !nr.done) UI.say(T(`📘 <b>${esc(chName(les))}</b> — आधी नोट्स पायरी-पायरीने वाचूया (${nr.read}/${nr.steps} झाल्या). प्रत्येक पायरीनंतर 3 छोटे प्रश्न.`, `📘 <b>${esc(chName(les))}</b> — first read the notes step by step (${nr.read}/${nr.steps} done). 3 short questions after each step.`));
    UI.say(pr.tries <= 0 ? T(`मग 🎯 धड्याचा सराव (10 प्रश्न, उकलीसह). ${GATE}% आले की टेस्ट उघडेल.`, `Then 🎯 lesson practice (10 questions, with solutions). At ${GATE}% the test opens.`)
      : T(`सरावात आतापर्यंत सर्वोत्तम ${Math.round(pr.best)}%. ${GATE}% आले की (किंवा ${GATE_TRIES} सरावांनंतर) टेस्ट उघडेल.`, `Best practice so far ${Math.round(pr.best)}%. The test opens at ${GATE}% (or after ${GATE_TRIES} practices).`));
    UI.buttons([[T('📘 नोट्स शिकवा', '📘 Teach me the notes'), () => openNotes(sub, les, true)], [T('🎯 धड्याचा सराव (10)', '🎯 Lesson practice (10)'), () => startPaper(() => makeLessonPractice(sub, les))]]);
    return false;
  }
  async function start(sub, les, no, level = 0) {
    if (await lockedNow()) return;
    // the free days are over → the course page (the teacher says why)
    if (await window.APP?.isQuizLocked?.({ source: 'engine', batch: C.batch })) {
      UI.say(T(`${nmC()}तू छान अभ्यास करत आहेस. पुढेही चालू ठेवूया!`, `${NM ? NM + ', y' : 'Y'}ou are studying well. Let's keep going!`));
      UI.say(T('आई-बाबांना सांगा: NKs Edu ची Test Series घेतली की सगळ्या tests उघडतील.', 'Ask your parents: take the NKs Edu Test Series to open all tests.'));
      return window.APP?.offerSubscribe?.();
    }
    if (!(await gateOk(sub, les, no))) return;
    try {
      UI.say(T('test तयार करत आहे… ⏳', 'Making your test… ⏳'));
      const q = await makeTest(sub, les, no, level);
      UI.open(q.quiz_id);
    } catch (e) {
      UI.say(T(`test बनवता आला नाही (${esc(e.message || '')}). पुन्हा प्रयत्न करा.`, `Could not make the test (${esc(e.message || '')}). Please try again.`));
    }
  }
  // ── the student's name in the teacher's words (owner 2026-12-03) ──
  let NM = '';
  const nm1 = () => (NM ? ' ' + NM : '');              // "शाब्बास विक्रम!"
  const nmC = () => (NM ? NM + ', ' : '');             // "विक्रम, …"
  const dayOf = a => { const d = new Date(a.date || 0); return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`; };
  function streak(at) {   // days in a row up to today (or yesterday)
    const days = new Set(at.map(dayOf)); let n = 0; const d = new Date();
    if (!days.has(dayOf({ date: d }))) d.setDate(d.getDate() - 1);
    while (days.has(dayOf({ date: d }))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  // the first line when the chat opens
  async function greetLine(name, hi, again) {
    NM = esc(String(name || '').trim());
    if (C.en) { const h = new Date().getHours(); hi = h < 12 ? '☀️ Good morning' : h < 17 ? '🙏 Hello' : h < 21 ? '🌇 Good evening' : '🌙 Good night'; }
    if (isFreeOver(await API.getStudentProfile().catch(() => null))) return T(`${hi}${nm1()}! 🙏`, `${hi}${NM ? ', ' + NM : ''}! 🙏`);   // the free days are over: no "let's take a test"
    const at = await myAttempts(), y = new Date(); y.setDate(y.getDate() - 1);
    const st = streak(at), yesterday = at.some(a => dayOf(a) === dayOf({ date: y })), todayDone = at.some(a => dayOf(a) === dayOf({ date: new Date() }));
    if (st >= 2) return T(`${nmC()}सलग ${st} दिवस अभ्यास! असाच चालू ठेव.`, `${nmC()}${st} days in a row! Keep it up.`);
    if (at.length && !yesterday && !todayDone) return T(`${nmC()}काल अभ्यास राहिला. आज थोडा तरी करूया.`, `${nmC()}you missed yesterday. Let's do a little today.`);
    if (again && at.length) return T(`${nmC()}तुझी वाट पाहत होते! आज पुढचा धडा.`, `${nmC()}I was waiting for you! Next lesson today.`);
    return T(`${hi}${nm1()}! चला, आज test देऊया.`, `${hi}${NM ? ', ' + NM : ''}! Let's take a test today.`);
  }
  const once = async (key, days) => { const r = (await DB.getSetting(key, null).catch(() => null)) || {}; if (r.done || Date.now() - (r.at || 0) < days * 864e5) return false; await DB.setSetting(key, { ...r, at: Date.now() }).catch(() => {}); return true; };
  async function chat(ui) {
    UI = ui; _post = null; if (ui.name != null) NM = esc(String(ui.name || '').trim());
    const note = h => (UI.note ? UI.note(h) : UI.say(h));   // written only, not spoken
    // the free days are over → the teacher helps the family take the Test Series; paid → study only
    const prof = await API.getStudentProfile().catch(() => null);
    // ⚠️ a question this student reported has been fixed → thanks
    try {
      // 2026-12-04: they come with the day packet (no call here)
      const fixed = (await DB.getSetting('dt_fixed', []).catch(() => [])) || [];
      if (fixed.length) { UI.say(T(`${nmC()}तू कळवलेला प्रश्न दुरुस्त झाला. धन्यवाद! 🙏`, `${nmC()}the question you reported is fixed. Thank you! 🙏`)); DB.setSetting('dt_fixed', []).catch(() => {}); }
    } catch { /* next time */ }
    await teacherNews();
    if (prof?.access_level === 'free') DB.setSetting('dt_was_free', true).catch(() => {});   // → "अभिनंदन" once after paying
    if (await freeEndFlow(prof)) return;
    await paidFlow(prof);
    const E = await ENGINE_LOADER.ready().catch(() => null);
    if (!E) return;
    // owner 2026-12-04: the chat is as before (study: the result, the next test, धडा निवडा, the weekly test, the
    // papers) — the "आजचे काम" cards stay on Home only
    // 1) a test left half-way
    const r = await DB.getSetting('dt_resume', null).catch(() => null);
    if (r && r.quiz_id && await DB.getQuiz(r.quiz_id).catch(() => null)) {
      const done = Object.keys(r.answers || {}).length;
      UI.say(T(`📝 <b>${esc(r.title)}</b> अपूर्ण आहे — ${done}/${r.n} प्रश्न झाले.`, `📝 <b>${esc(r.title)}</b> is not finished — ${done}/${r.n} done.`));
      UI.buttons([[T('▶ पुढे सुरू करा', '▶ Continue'), () => UI.open(r.quiz_id)], [T('नंतर', 'Later'), () => {}]]);
    }
    // 2) the last result → the next step (spoken once, right after the test; written every time)
    const at = await myAttempts(), qzOf = new Map((await myQuizzes()).map(q => [q.quiz_id, q]));
    const top = at[0], topQ = top && qzOf.get(top.quiz_id);
    const seen = await DB.getSetting('dt_seen_attempt', '').catch(() => '');
    const fresh = !!top && top.attempt_id !== seen;
    if (top) DB.setSetting('dt_seen_attempt', top.attempt_id).catch(() => {});
    let post = null;   // after a test: the Test Series / rating / share — after the study part (owner 2026-12-04)
    if (topQ?.dt?.kind) {   // a practice paper / weekly test / kind practice was the last thing done
      if (fresh) {
        const pk = topQ.dt.kind === 'weekly' ? T('साप्ताहिक test मध्ये', 'In the weekly test') : topQ.dt.kind === 'paper' ? T('सराव पेपरमध्ये', 'In the practice paper') : T('सरावात', 'In the practice');
        UI.say(T(`${nmC()}${pk} ${top.max_score} पैकी ${top.score} गुण. ${top.percent >= PASS ? 'छान! 👍' : 'चुकलेल्या प्रश्नांची उकल एकदा वाच 💪'}`, `${nmC()}${pk.toLowerCase()}: ${top.score} out of ${top.max_score} marks. ${top.percent >= PASS ? 'Good! 👍' : 'Read the solutions of the wrong ones 💪'}`));
      }
      note(`📄 <b>${esc(topQ.title)}</b>: ${top.score}/${top.max_score} (${Math.round(top.percent || 0)}%)`);
      if (fresh) post = [top.percent, topQ.dt.kind === 'weekly' && top.percent >= PASS ? 'weekly' : ''];
    }
    const last = at.find(a => qzOf.get(a.quiz_id) && !qzOf.get(a.quiz_id).dt.kind), qz = last ? qzOf.get(last.quiz_id) : null;
    if (last && qz?.dt) {
      const d = qz.dt, pc = Math.round(last.percent || 0), sc = `${last.score}/${last.max_score}`, nTest = at.length;
      const now = fresh && last === top;   // just done → the teacher talks about it
      const scW = T(`${last.max_score} पैकी ${last.score} गुण`, `${last.score} out of ${last.max_score} marks`);   // "40 पैकी 36 गुण"
      const lessonDone = d.no === 4 && pc >= PASS;
      if (now) {
        const prev = at.find(a => a !== last && a.quiz_id === last.quiz_id);
        if (prev && last.score > prev.score) UI.say(T(`${nmC()}मागच्यापेक्षा ${last.score - prev.score} गुण जास्त! प्रगती होत आहे!`, `${nmC()}${last.score - prev.score} marks more than last time! You're improving!`));
        if (pc >= 80) UI.say([T(`शाब्बास${nm1()}! ${scW}. खूप छान!`, `Well done${NM ? ', ' + NM : ''}! ${scW}. Excellent!`), T(`${nmC()}तू आता छान अभ्यास करत आहेस!`, `${nmC()}you are studying really well now!`), T(`वा${nm1()}! असाच सराव ठेव, शिष्यवृत्ती नक्की!`, `Wow${nm1()}! Keep practising, the scholarship is yours!`)][nTest % 3]);
        else if (pc >= 50) UI.say([T(`छान प्रयत्न${nm1()}! थोडा अजून सराव करूया.`, `Good try${NM ? ', ' + NM : ''}! Let's practise a little more.`), T(`${nmC()}चुकलेल्या प्रश्नांची उकल एकदा वाच.`, `${nmC()}read the solutions of the wrong ones once.`)][nTest % 2]);
        else UI.say([T(`काळजी नको${nm1()}, आपण पुन्हा प्रयत्न करू.`, `Don't worry${NM ? ', ' + NM : ''}, we'll try again.`), T(`${nmC()}चुकांमधूनच शिकतो. चल, पुन्हा करूया.`, `${nmC()}we learn from mistakes. Come, let's do it again.`)][nTest % 2]);
        if (lessonDone) UI.say(T(`अभिनंदन${nm1()}! हा धडा पूर्ण झाला.`, `Congratulations${NM ? ', ' + NM : ''}! This lesson is complete.`));
        const wkN = at.filter(a => Date.now() - Date.parse(a.date || 0) < 7 * 864e5).length;
        if (wkN >= 10 && await once('dt_week_praise', 7)) UI.say(T(`${nmC()}या आठवड्यात ${wkN} tests! तू खरंच मेहनती आहेस.`, `${nmC()}${wkN} tests this week! You really work hard.`));
      }
      const nextNo = d.no && d.no < 4 ? d.no + 1 : 0, nextName = nextNo ? E.testName(d.lesson, nextNo, nextNo - 1, C.en ? 'en' : 'mr') : E.testName(d.lesson, 0, d.level, C.en ? 'en' : 'mr');
      const goNext = () => (nextNo ? start(d.subject, d.lesson, nextNo) : start(d.subject, d.lesson, 0, d.level));
      const wk = qz.questions?.some(x => x.key) ? weakKinds(qz, last)[0] : null;
      if (wk && d.lesson) { (now ? h => UI.say(h) : note)(T(`🎯 <b>${esc(kindLbl(d.subject, wk.key))}</b> मध्ये ${wk.n} पैकी ${wk.wrong} चुकले. याचा वेगळा सराव करूया?`, `🎯 <b>${esc(kindLbl(d.subject, wk.key))}</b>: ${wk.wrong} of ${wk.n} wrong. Practise this kind?`)); UI.buttons([[T('🎯 हो, सराव (10 प्रश्न)', '🎯 Yes, practise (10)'), () => startPaper(() => makeKind(d.subject, d.lesson, wk.key, Math.min(2, d.level || 0)))], [T('नंतर', 'Later'), () => {}]]); }
      if (pc >= PASS) {
        note(T(`🎉 <b>${esc(qz.title)}</b>: ${sc} (${pc}%). पुढची test: <b>${esc(nextName)}</b>`, `🎉 <b>${esc(qz.title)}</b>: ${sc} (${pc}%). Next: <b>${esc(nextName)}</b>`));
        UI.buttons([[T('⬆️ पुढची test', '⬆️ Next test'), goNext], [T('📚 दुसरा धडा', '📚 Another lesson'), () => pickSubject()]]);
      } else {
        note(T(`<b>${esc(qz.title)}</b>: ${sc} (${pc}%). ${PASS}% आले की पुढे जाऊ — चुकलेल्या प्रश्नांची उकल वाचा आणि पुन्हा प्रयत्न करा 💪 हवी तर पुढची test लगेच देते.`,
          `<b>${esc(qz.title)}</b>: ${sc} (${pc}%). At ${PASS}% we move on — read the solutions of the wrong ones and try again 💪 Or take the next test now if you like.`));
        UI.buttons([[T('🔁 हीच test पुन्हा', '🔁 This test again'), () => UI.open(qz.quiz_id)], [T('⬆️ पुढची test दे', '⬆️ Next test'), goNext], [T('📚 दुसरा धडा', '📚 Another lesson'), () => pickSubject()]]);
      }
      // 🎬 this test solved on video (owner 2026-12-21): the student's own teacher's video, else NKs's default one
      const vid = await testVideo(qz);
      if (vid) UI.buttons([[T('🎬 या टेस्टचा व्हिडिओ पाहा', "🎬 Watch this test's video"), () => window.VIDEO_TEACHER_SELECT?.play?.(vid.id || null, vid.v, vid.t)]]);
      if (now) post = [pc, lessonDone ? 'lesson:' + d.subject + '|' + d.lesson : ''];
    } else {
      note(T('📚 प्रत्येक धड्याच्या 4 tests: सोपी, मध्यम, कठीण, मिक्स — 20 प्रश्न, 40 गुण.', '📚 Every lesson has 4 tests: Easy, Medium, Hard, Mix — 20 questions, 40 marks.'));
      UI.buttons([[T('📚 धडा निवडा', '📚 Choose a lesson'), () => pickSubject()]]);
    }
    // 3) a weekly test after every 5 lessons
    await weeklyOffer(at, qzOf);
    // 4) today's practice papers (Admin switches them on and says how many a day)
    await practiceOffer(at);
    // 5) only after a test just done: Test Series (free), rating, share — said by afterChat(), after the Study Plan
    _post = post ? [prof, at, ...post] : null;
  }
  // 🎬 the video of a lesson Test 1–4: a video the student's own teacher put on this test (Teacher › Videos › धड्याची
  // Test) wins; else NKs's default video (tools/yt-live → /api/engine-videos). null = none yet.
  async function testVideo(qz) {
    const d = qz?.dt; if (!d?.no || !d.lesson) return null;
    try {
      const mine = (await API.fetchMyTeacherVideos().catch(() => [])).find(v => v.engine_no === String(d.no) && v.chapter === qz.chapter && v.subject === qz.subject);
      if (mine) return { v: mine.video_id, t: mine.title, id: mine.id };
      const x = (await API.fetchEngineVideos(d.exam, d.lang))[[d.exam, d.lang, d.subject, d.lesson, d.no].join('|')];
      return x ? { v: x.v, t: x.t || qz.title } : null;
    } catch { return null; }
  }
  let _post = null;
  async function afterChat() { const p = _post; _post = null; if (p && UI) await afterTest(...p); }

  // after a test: Test Series for a free student (every test), rating (once), share (once a day, or a special moment)
  async function afterTest(prof, at, pc, moment) {
    const free = prof?.access_level === 'free';
    if (free) UI.card(`<b>🎯 NKs Edu Test Series</b><small>${T('सगळ्या tests, सराव पेपर, उकली आणि महा-Test — रोज.', 'All tests, practice papers, solutions and the महा-Test — every day.')}</small><div class="dt-row"><button type="button" class="dt-pill dt-go" data-act="buy">💳 ${T('Test Series घ्या', 'Take the Test Series')}</button></div>`);
    // ⭐ owner 2026-12-16: the Play stars matter most — asked in the free days too (a good result, 2 tests), and once
    // more after paying when not rated yet (rateCard: never again after a tap)
    if (pc >= 70 && await rateCard(at.length, free, prof)) return;
    const st = streak(at);
    const special = moment || (st === 3 || st === 7 ? 'streak' + st : '');
    if (special) return shareCard(special);
    if (pc >= PASS) await shareCard('');
  }

  // ── 🗓️ weekly test: every 5 lessons the student has tested → one test on those 5 (5 questions each) ──
  async function weeklyOffer(at, qzOf, ask = false) {
    const seen = new Set(), lessons = [];
    for (const a of [...at].reverse()) { const q = qzOf.get(a.quiz_id); if (!q || q.dt.kind) continue; const k = q.dt.subject + '|' + q.dt.lesson; if (!seen.has(k)) { seen.add(k); lessons.push([q.dt.subject, q.dt.lesson]); } }
    const done = new Set(at.map(a => a.quiz_id));
    for (let w = 1; w * 5 <= lessons.length; w++) {
      const id = `dt-${C.exam}-${C.lang}-w-${w}`;
      if (done.has(id)) continue;
      const five = lessons.slice((w - 1) * 5, w * 5);
      UI.say(T(`${nmC()}पाच धडे पूर्ण! आता साप्ताहिक test देऊया.`, `${nmC()}five lessons done! Now the weekly test.`));
      (UI.note || UI.say)(T(`🗓️ <b>साप्ताहिक test ${w}</b> (25 प्रश्न): ${five.map(x => esc(x[1])).join(', ')}`, `🗓️ <b>Weekly test ${w}</b> (25 questions): ${five.map(x => esc(subName(x[1]))).join(', ')}`));
      UI.buttons([[T(`🗓️ साप्ताहिक test ${w}`, `🗓️ Weekly test ${w}`), () => startPaper(() => makeWeekly(w, five))], [T('नंतर', 'Later'), () => {}]]);
      return true;   // one at a time
    }
    if (ask) {   // the student asked: how far the next weekly test is
      const need = 5 - (lessons.length % 5);
      UI.say(T(`${nmC()}साप्ताहिक test साठी अजून ${need} धडे बाकी आहेत. आधी धड्यांच्या tests सोडवा.`, `${nmC()}${need} more lessons for the weekly test. Take the lesson tests first.`));
      UI.buttons([[T('📚 धडा निवडा', '📚 Choose a lesson'), () => pickSubject()]]);
    }
    return false;
  }
  async function makeWeekly(w, five) {
    const E = await ENGINE_LOADER.ready();
    const qs = await paperOf(E, { level: 3, parts: five.map(([subject, les]) => ({ subject, lessons: [les], count: 5 })) });
    return saveQuiz(`dt-${C.exam}-${C.lang}-w-${w}`, T(`साप्ताहिक test ${w}`, `Weekly test ${w}`), T('साप्ताहिक test', 'Weekly test'), qs, { kind: 'weekly', w, lessons: five });
  }

  // ── 📄 practice papers: the exam's pattern, the same paper for every student of the class / medium that day ──
  const ymd = () => { const d = new Date(); return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`; };
  // TET: the paper's own part after the three common subjects (पेपर 1: गणित + परिसर अभ्यास; पेपर 2: गणित + विज्ञान, or इतिहास + भूगोल + नागरिकशास्त्र as in the 2025 paper)
  const TET_SPLIT = { 'इतिहास': 21, 'भूगोल': 28, 'नागरिकशास्त्र व अर्थशास्त्र': 11 };
  const tetRest = () => { const r = (ENGINE.catalog(C.exam)[0]?.subjects || []).map(s => s.subject).filter(s => !['मराठी', 'English', 'बालमानसशास्त्र'].includes(s)); return r.map(subject => ({ subject, count: TET_SPLIT[subject] || Math.round(60 / r.length) })); };
  function paperParts(k) {   // paper 1: first language + गणित; paper 2: the other language + बुद्धिमत्ता (the real 2026 papers)
    // an exam with its own pattern (AISSEE): its two halves of the real paper, each section shared by the lessons' PYQ share
    if (prof()) return ENGINE.paperPlan(C.exam, C.en ? 'en' : 'mr', k)?.parts || [];
    // TET (owner 2026-12-06): the real paper is 150 (30 per subject) — the two practice papers together make one full paper
    if (isTet()) return k === 1 ? [{ subject: 'बालमानसशास्त्र', count: 30 }, { subject: 'मराठी', count: 30 }, { subject: 'English', count: 15 }] : [{ subject: 'English', count: 15 }, ...tetRest()];
    const eng = () => ({ subject: 'English', count: 25, lessons: subjectsOf(ENGINE.catalog(C.exam)[0]).find(s => s.subject === 'English')?.lessons.map(l => l.name) });
    if (k === 1) return [C.en ? eng() : { subject: 'मराठी', count: 25 }, { subject: 'गणित', count: 50 }];
    return [C.en ? { subject: 'मराठी', count: 25 } : eng(), { subject: 'बुद्धिमत्ता', count: 50 }];
  }
  const subLbl = x => T(x, ENGINE.nameEn ? ENGINE.nameEn(x) : x);
  const paperLabel = k => prof() ? (ENGINE.paperPlan(C.exam, C.en ? 'en' : 'mr', k)?.sections || []).map(x => subLbl(x.subject)).join(' + ') : (isTet() ? (k === 1 ? T('बालमानसशास्त्र + मराठी + English', 'CDP + Marathi + English') : ['English', ...tetRest().map(p => p.subject)].map(x => T(x, ENGINE.nameEn ? ENGINE.nameEn(x) : x)).join(' + ')) : k === 1 ? T('मराठी + गणित', 'English + Maths') : T('इंग्रजी + बुद्धिमत्ता', 'Marathi + Intelligence'));
  async function config(fresh = false, maxAge = 3 * 3600_000) {
    const c = await DB.getSetting('dt_engine_cfg', null).catch(() => null);
    // 2026-12-04: the day packet's reply says when the settings change → no reading every few hours
    if (c && (!fresh || Date.now() - c.at < 3600e3)) return c.data;
    void maxAge;
    if (navigator.onLine === false) return c?.data || {};
    try { const data = await API.getEngineConfig(); DB.setSetting('dt_engine_cfg', { at: Date.now(), data }).catch(() => {}); return data; } catch { return c?.data || {}; }
  }
  async function practiceOffer(at, fresh = false) {
    const p = (await config(fresh)).practice?.[C.exam];
    if (!p?.on) return false;
    const day = ymd(), done = new Set(at.map(a => a.quiz_id)), left = [];
    for (let i = 1; i <= p.per_day; i++) if (!done.has(`dt-${C.exam}-${C.lang}-p-${day}-${i}`)) left.push(i);
    if (!left.length) { UI.say(T('📄 आजचे सगळे सराव पेपर झाले ✓ उद्या नवे पेपर.', '📄 All of today\'s practice papers are done ✓ New ones tomorrow.')); return true; }
    UI.say(T(`📄 आजचे सराव पेपर (परीक्षेसारखे): ${left.length}`, `📄 Today's practice papers (like the exam): ${left.length}`));
    const mk = mockPlan(), mock = mk?.ready ? [[`📝 ${T('पूर्ण पेपर', 'Full paper')} (${mk.total} ${T('प्रश्न', 'questions')} · ${mk.marks} ${T('गुण', 'marks')} · ${mk.time} ${T('मिनिटे', 'min')})`, () => startPaper(makeMock)]] : [];
    UI.buttons([...left.map(i => { const k = i % 2 ? 1 : 2, n = paperParts(k).reduce((s, x) => s + x.count, 0); return [`📄 ${T('पेपर', 'Paper')} ${i} — ${paperLabel(k)} (${n})`, () => startPaper(() => makePaper(day, i))]; }), ...mock]);
    return true;
  }
  async function makePaper(day, i) {
    const E = await ENGINE_LOADER.ready(), k = i % 2 ? 1 : 2, id = `dt-${C.exam}-${C.lang}-p-${day}-${i}`;
    const old = await DB.getQuiz(id).catch(() => null);
    if (old) return old;
    const qs = await paperOf(E, { level: 3, parts: paperParts(k), seed: `${day}|${C.exam}|${C.lang}|${i}` });
    const d = `${+day.slice(6)}/${+day.slice(4, 6)}`;
    return saveQuiz(id, T(`सराव पेपर ${i} (${d}) — ${paperLabel(k)}`, `Practice paper ${i} (${d}) — ${paperLabel(k)}`), T('सराव पेपर', 'Practice papers'), qs, { kind: 'paper', day, i, k });
  }
  async function startPaper(make) {
    if (await lockedNow()) return;
    if (await window.APP?.isQuizLocked?.({ source: 'engine', batch: C.batch })) {
      UI.say(T('🎁 मोफत दिवस संपले. NKs Edu ची Test Series घेतली की सगळे पेपर उघडतील.', '🎁 Your free days are over. Take the NKs Edu Test Series to open all papers.'));
      return window.APP?.offerSubscribe?.();
    }
    try { UI.say(T('पेपर तयार करत आहे… ⏳', 'Making the paper… ⏳')); const q = await make(); UI.open(q.quiz_id); }
    catch (e) { UI.say(T(`पेपर बनवता आला नाही (${esc(e.message || '')}).`, `Could not make the paper (${esc(e.message || '')}).`)); }
  }
  // 🏆 the exam-group महा-Test (owner 2026-12-09): the whole exam paper (both practice papers' parts, one subject once),
  // made on the phone with the seed of the week + the course key → every phone of the course gets the same paper
  function mahaParts() {
    const m = new Map();
    for (const p of [...paperParts(1), ...paperParts(2)]) m.set(p.subject, (m.get(p.subject) || 0) + p.count);
    return [...m].map(([subject, count]) => ({ subject, count }));
  }
  async function makeMahaPaper(week, { startsAt = '', secPer = SEC } = {}) {
    if (!C) return null;
    const id = `dt-${C.exam}-${C.lang}-m-${week}`;
    const old = await DB.getQuiz(id).catch(() => null);
    if (old) return old;
    const E = await ENGINE_LOADER.ready(), key = keyOf(C.batch);
    const qs = await paperOf(E, { level: 3, parts: mahaParts(), seed: `maha|${week}|${key}` });
    const d = `${+week.slice(6)}/${+week.slice(4, 6)}`, title = T(`🏆 महा-Test ${d}`, `🏆 Maha-Test ${d}`);
    const quiz = await saveQuiz(id, title, T('महा-Test', 'Maha-Test'), qs, { kind: 'maha', phone: true, week, key, at: startsAt || new Date().toISOString() });
    quiz.timer_mode = 'full_test'; quiz.timer_value = qs.length * secPer;
    quiz.dt_intro = { title, start: T('▶ सुरू करा', '▶ Start'), text: T(`${qs.length} प्रश्न · ${marksSum(qs)} गुण · ${Math.round(qs.length * secPer / 60)} मिनिटे\nपरीक्षेसारखा पूर्ण पेपर. सगळ्यांना हाच पेपर.\nउत्तरे शेवटी, गुण आणि rank लगेच.`, `${qs.length} questions · ${marksSum(qs)} marks · ${Math.round(qs.length * secPer / 60)} minutes\nThe full exam paper. Everyone gets the same paper.\nAnswers at the end, marks and rank at once.`) };
    await DB.saveQuiz(quiz, { queueOnFailure: false });
    return quiz;
  }
  // a paper / weekly test on the phone: subject 'Mixed' → the app's "Mixed / Paper Pattern Tests" list
  async function saveQuiz(id, title, chapter, qs, dt, subject = 'Mixed') {
    const now = new Date().toISOString();
    const quiz = {
      quiz_id: id, title, batch: C.batch, subject, chapter, status: 'published', source: 'engine',
      timer_mode: 'per_question', timer_value: SEC, shuffle: false, version: 1, synced: true, created_at: now, updated_at: now,
      dt: { exam: C.exam, lang: C.lang, ...dt },
      dt_intro: { title, start: T('▶ सुरू करा', '▶ Start'), text: T(`${qs.length} प्रश्न · ${marksSum(qs, dt?.subject)} गुण · प्रत्येक प्रश्नाला ${SEC} सेकंद\nपरीक्षेसारखे प्रश्न, सगळे धडे मिसळून.\nउत्तर दिले की लगेच उकल आणि युक्ती दिसेल.\nमध्येच थांबलात तरी चालेल — पुढच्या वेळी तिथून सुरू होईल.`, `${qs.length} questions · ${marksSum(qs, dt?.subject)} marks · ${SEC} seconds a question\nExam-style questions from all lessons.\nAfter each answer you see the solution and a trick.\nYou can stop any time — next time it goes on from there.`) },
      questions: qs.map((q, n) => ({ q_id: `${id}-${n + 1}`, key: q.key || '', type: 'mcq', question: q.question, image: q.image || '', options: q.options, option_images: q.option_images, answer: q.answer, explanation: q.explanation + (q.sol_image ? '\n🖼 ' + q.sol_image : ''), marks: MARKS_OF(q.subject || dt?.subject), ...(q.grp ? { grp: q.grp, tags: ['grp:' + q.grp] } : {}) })),
    };
    withSections(quiz, qs);
    await DB.saveQuiz(quiz, { queueOnFailure: false });
    return quiz;
  }
  // 📋 a profile exam's paper (AISSEE): one section per subject → the result shows each section's score, and the
  // "पात्र?" line (≥ 25 % in each section and ≥ 40 % in all, the real rule) — 4थी / 7वी / TET papers stay as they are
  function withSections(quiz, qs) {
    const p = prof(); if (!p || !['paper', 'maha', 'mock'].includes(quiz.dt?.kind)) return quiz;
    const order = [...new Set(qs.map(q => q.subject).filter(Boolean))]; if (order.length < 2) return quiz;
    quiz.sections = order.map((sub, i) => ({ id: `${quiz.quiz_id}-s${i + 1}`, label: subLbl(sub), type: 'mcq', question_ids: quiz.questions.filter((_, n) => qs[n].subject === sub).map(x => x.q_id), timer: quiz.timer_value, positive_marks: MARKS_OF(sub), negative_marks: 0 }));
    if (p.qualify) quiz.dt.qualify = p.qualify;
    return quiz;
  }
  // 📝 the whole paper on demand (AISSEE: 125 प्रश्न · 300 गुण · 150 मिनिटे) — only when every section has its lessons
  const mockPlan = () => (prof() ? ENGINE.paperPlan(C.exam, C.en ? 'en' : 'mr', 'full') : null);
  async function makeMock() {
    const E = await ENGINE_LOADER.ready(), plan = mockPlan(), p = prof(); if (!plan?.ready) throw new Error(T('पूर्ण पेपर लवकरच', 'The full paper comes soon'));
    const id = `dt-${C.exam}-${C.lang}-full-${Date.now().toString(36)}`;
    const qs = await paperOf(E, { level: 3, parts: plan.parts, seed: id });
    const title = T(`📝 पूर्ण पेपर — ${p.name?.mr || ''}`, `📝 Full paper — ${p.name?.en || ''}`);
    const quiz = await saveQuiz(id, title, T('पूर्ण पेपर', 'Full paper'), qs, { kind: 'mock' });
    quiz.timer_mode = 'full_test'; quiz.timer_value = (p.time || 150) * 60;
    quiz.dt_intro = { title, start: T('▶ सुरू करा', '▶ Start'), text: T(`${qs.length} प्रश्न · ${marksSum(qs)} गुण · ${p.time} मिनिटे
खऱ्या परीक्षेसारखा पूर्ण पेपर: ${plan.sections.map(x => `${subLbl(x.subject)} ${x.count}`).join(', ')}. चुकीच्या उत्तराला गुण कापत नाहीत — सगळे प्रश्न सोडवा.
उत्तरे शेवटी.`,
      `${qs.length} questions · ${marksSum(qs)} marks · ${p.time} minutes
The whole paper, like the real exam: ${plan.sections.map(x => `${subLbl(x.subject)} ${x.count}`).join(', ')}. No marks are cut for a wrong answer — attempt every question.
Answers at the end.`) };
    await DB.saveQuiz(quiz, { queueOnFailure: false });
    return quiz;
  }
  function pickSubject() {
    const cat = ENGINE.catalog(C.exam)[0]; if (!cat) return;
    const subs = subjectsOf(cat);
    if (C.lang === 'semi' && !Array.isArray(C.semiEn)) return chooseSemi(pickSubject);   // सेमी: ask once which subjects in English
    UI.say(T('कोणता विषय?', 'Which subject?'));
    // lessons the engine has not made yet (AISSEE GK …): named as "लवकरच", never an empty test
    const soon = window.ENGINE?.soon?.(C.exam, C.en ? 'en' : 'mr') || [];
    if (soon.length) { const by = {}; soon.forEach(l => { by[l.subject] = (by[l.subject] || 0) + 1; }); UI.say(T(`🔜 लवकरच: ${Object.entries(by).map(([x, n]) => `${esc(x)} (${n} धडे)`).join(', ')}`, `🔜 Coming soon: ${Object.entries(by).map(([x, n]) => `${esc(subLbl(x))} (${n} lessons)`).join(', ')}`)); }
    UI.buttons([...subs.map(s => [C.en ? s.subject_en : semiOn(s.subject) ? `${s.subject} (English)` : s.subject, () => pickLesson(s)]),
      ...(C.lang === 'semi' ? [['🌐 English मध्ये कोणते विषय? (बदला)', () => chooseSemi(pickSubject)]] : [])]);
  }
  async function pickLesson(s) {
    const marks = {};
    for (const l of s.lessons) { const st = await lessonState(s.subject, l.name); marks[l.name] = [1, 2, 3, 4].filter(n => (st[n] ?? -1) >= PASS).length; }
    UI.say(T(`${esc(s.subject)} — कोणता धडा?`, `${esc(s.subject_en)} — which lesson?`));
    UI.buttons(s.lessons.map(l => [`${marks[l.name] ? '✓'.repeat(Math.min(4, marks[l.name])) + ' ' : ''}${C.en ? l.name_en : l.name}`, () => pickTest(s.subject, l.name)]));
  }
  async function pickTest(sub, les) {
    const st = await lessonState(sub, les), E = window.ENGINE, L = C.en ? 'en' : 'mr';
    UI.say(T(`<b>${esc(les)}</b>: पहिल्या 4 tests सगळ्यांसाठी सारख्या. कोणतीही test कधीही देता येते.`, `<b>${esc(subName(les))}</b>: the first 4 tests are the same for everyone. Any test, any time.`));
    // short names on the buttons (the lesson's name is in the line above them)
    const lvN = i => (C.en ? ['Easy', 'Medium', 'Hard', 'Mix'] : ['सोपी', 'मध्यम', 'कठीण', 'मिक्स'])[i];
    const list = [1, 2, 3, 4].map(n => [`${T('टेस्ट', 'Test')} ${n} ${lvN(n - 1)}${st[n] != null ? ` · ${Math.round(st[n])}%` : ''}`, () => start(sub, les, n)]);
    if (st[1] != null) [0, 1, 2, 3].forEach(lv => list.push([`🎲 ${T('नवी टेस्ट', 'New test')} ${lvN(lv)}`, () => start(sub, les, 0, lv)]));
    void L;
    const ks = E.catalog(C.exam)[0].subjects.find(s => s.subject === sub)?.lessons.find(l => l.name === les)?.kinds || [];
    const kst = await kindStats(), done = ks.filter(k => kst[k.key]).length;
    if (ks.length > 1) { UI.say(T(`प्रकार सराव: <b>${done}/${ks.length}</b>`, `Kinds practised: <b>${done}/${ks.length}</b>`)); list.push([T(`🎯 प्रकारानुसार सराव (${ks.length})`, `🎯 Practise by kind (${ks.length})`), () => pickKind(sub, les)]); }
    UI.buttons(list);
  }

  // ── 📄 Practice paper (owner 2026-12-04): a tile in every chapter of a 4थी / 7वी class (under Exercise) →
  //    📄 सराव पेपर (date-wise) · 🗓️ साप्ताहिक test (numbered, with dates) · 🏆 महा-Test (date-wise, rank); today's
  //    work on top; everything solved can be solved again. The lesson tests stay in Test (not here). ──
  const PLACES = [['paper', '📄', 'सराव पेपर', 'Practice papers'], ['weekly', '🗓️', 'साप्ताहिक', 'Weekly'], ['maha', '🏆', 'महा-Test', 'Maha-Test']];
  const MON = { mr: ['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
  const dLbl = d => { d = new Date(d); if (isNaN(d)) return ''; const t = `${d.getDate()} ${MON[C.en ? 'en' : 'mr'][d.getMonth()]}`; return d.toDateString() === new Date().toDateString() ? T(`आज · ${t}`, `Today · ${t}`) : t; };
  const ymdDate = y => (y && /^\d{8}$/.test(y) ? new Date(+y.slice(0, 4), +y.slice(4, 6) - 1, +y.slice(6)) : null);
  async function placeList(kind) {
    const qz = (await myQuizzes()).filter(q => q.dt.kind === kind), at = await myAttempts();
    return qz.map(q => {
      const a = at.filter(x => x.quiz_id === q.quiz_id), last = a[0], first = a[a.length - 1];
      const day = kind === 'paper' ? ymdDate(q.dt.day) : kind === 'maha' ? (q.dt.at ? new Date(q.dt.at) : null) : null;
      return { q, n: a.length, last, when: day || (first ? new Date(first.date) : new Date(q.created_at || Date.now())) };
    }).filter(x => x.n > 0 || kind === 'maha')
      .sort((x, y) => (kind === 'weekly' ? (y.q.dt.w || 0) - (x.q.dt.w || 0) : (y.when - x.when) || ((x.q.dt.i || 0) - (y.q.dt.i || 0))));
  }
  // the box on top: today's paper / the next weekly test / the महा-Test now or next
  async function placeTop(kind) {
    const t = (await todayTasks(await API.getStudentProfile().catch(() => null)).catch(() => [])).find(x => x.k === kind);
    if (!t) return '';
    const go = !t.off && t.k !== 'done';
    let b = t.sub, s = t.meta;
    if (kind === 'paper' && !t.off) b = T(`आजचा पेपर ${t.i} बाकी`, `Today's paper ${t.i} is waiting`);
    if (kind === 'weekly' && t.off) { const n = (await placeList('weekly')).length + 1; b = T(`साप्ताहिक test ${n}`, `Weekly test ${n}`); s = T(`${t.sub} झाले की तयार`, `Ready after ${String(t.sub).replace(/ to go$/, '')}`); }
    if (kind === 'maha' && !t.off) b = T('🏆 महा-Test आत्ता चालू!', '🏆 The महा-Test is on now!');
    return `<div class="dtp-top-box ${kind}"><div><b>${esc(b)}</b><small>${s || ''}</small></div>${go ? `<button type="button" class="dtp-go" data-run="${kind}">${T('▶ सोडवा', '▶ Solve')}</button>` : ''}</div>`;
  }
  async function openPlace(kind = 'paper') {
    if (!PLACES.some(x => x[0] === kind)) kind = 'paper';
    if (!C) { const p = await API.getStudentProfile?.().catch(() => null); if (!(await context(p))) return window.APP?.toast?.('📄 Practice paper साठी आधी login करा', 'info'); }
    if (!document.getElementById('dtp-css')) { const st = document.createElement('style'); st.id = 'dtp-css'; st.textContent = `
      .dtp{position:fixed;inset:0;z-index:1100;background:var(--bg,#f6f8fa);color:var(--text,#111);display:flex;flex-direction:column}
      .dtp-top{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--border,#d0d7de)}.dtp-top b{flex:1}.dtp-top small{display:block;font-weight:400;opacity:.7;font-size:12px}
      .dtp-x{border:1px solid var(--border,#d0d7de);background:transparent;border-radius:10px;padding:6px 12px;font-size:16px;color:inherit}
      .dtp-tabs{display:flex;gap:6px;padding:10px 14px}.dtp-tab{flex:1;border:1px solid #e16b13;border-radius:20px;padding:7px 6px;background:transparent;color:#e16b13;font-weight:700;font-size:13px}
      .dtp-tab.on{background:#e16b13;color:#fff}.dtp-list{flex:1;overflow:auto;padding:4px 14px 30px}
      .dtp-top-box{display:flex;align-items:center;gap:10px;border-radius:14px;padding:12px;margin:4px 0 10px;background:#d8f0ed;color:#111}.dtp-top-box.weekly{background:#fdebd9}.dtp-top-box.maha{background:#ece6fb}
      .dtp-top-box div{flex:1;min-width:0}.dtp-top-box small{display:block;opacity:.75}
      .dtp-g{font-size:13px;font-weight:700;opacity:.7;margin:12px 2px 4px}.dtp-row{display:flex;align-items:center;gap:10px;border:1px solid var(--border,#d0d7de);border-radius:12px;padding:10px;margin:6px 0;background:var(--bg2,#fff)}
      .dtp-row div{flex:1;min-width:0}.dtp-row small{display:block;opacity:.75}.dtp-sc{font-weight:700;color:#15803d;white-space:nowrap}
      .dtp-go{border:0;border-radius:18px;padding:8px 12px;background:#e16b13;color:#fff;font-weight:700;white-space:nowrap}.dtp-again{border:1px solid var(--border,#d0d7de);background:transparent;color:inherit;border-radius:10px;padding:6px 8px;font-size:13px;white-space:nowrap}`; document.head.appendChild(st); }
    document.getElementById('dtp')?.remove();
    const el = document.createElement('div'); el.id = 'dtp'; el.className = 'dtp'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.innerHTML = `<div class="dtp-top"><b>📄 Practice paper<small>${T('सोडवलेले सगळे इथे · परत सोडवता येतात', 'Everything you solved · solve again any time')}</small></b><button type="button" class="dtp-x" aria-label="${T('बंद', 'Close')}">✕</button></div><div class="dtp-tabs" role="tablist">${PLACES.map(([k, ic, mr, en]) => `<button type="button" role="tab" aria-selected="${k === kind}" class="dtp-tab${k === kind ? ' on' : ''}" data-k="${k}">${ic} ${C.en ? en : mr}</button>`).join('')}</div><div class="dtp-list" id="dtp-list"></div>`;
    document.body.appendChild(el);
    el.querySelector('.dtp-x').onclick = () => el.remove();
    el.querySelector('.dtp-tabs').onclick = e => { const b = e.target.closest('[data-k]'); if (b) openPlace(b.dataset.k); };
    const box = el.querySelector('#dtp-list');
    box.onclick = e => {
      const r = e.target.closest('[data-run]'), b = e.target.closest('[data-q]');
      if (r) { el.remove(); return window.DIGITAL_TEACHER?.ask?.(r.dataset.run); }
      if (!b) return;
      el.remove(); window.DIGITAL_TEACHER?.close?.(); window.TEST_PLAYER?.startTest(b.dataset.q, 'practice');
    };
    const [top, list] = await Promise.all([placeTop(kind).catch(() => ''), placeList(kind)]);
    if (!document.body.contains(el)) return;
    if (!list.length) { box.innerHTML = top + `<p>${T('अजून इथे काही नाही. सोडवलेले इथे जमा होतील आणि कधीही परत सोडवता येतील.', 'Nothing here yet. What you solve is kept here to solve again any time.')}</p>`; return; }
    let html = top, grp = '';
    for (const x of list) {
      const g = kind === 'weekly' ? '' : dLbl(x.when);
      if (g && g !== grp) { grp = g; html += `<div class="dtp-g">${esc(g)}</div>`; }
      const d = x.q.dt, n = x.q.questions.length;
      let name = x.q.title, sm = `${n} ${T('प्रश्न', 'questions')}`;
      if (kind === 'paper') name = `${T('पेपर', 'Paper')} ${d.i || ''} — ${paperLabel(d.k || (d.i % 2 ? 1 : 2))}`;
      if (kind === 'weekly') { name = T(`साप्ताहिक test ${d.w}`, `Weekly test ${d.w}`); sm = `${esc(dLbl(x.when).replace(/^.*· /, ''))} · ${(d.lessons || []).length || 5} ${T('धडे', 'lessons')} · ${sm}`; }
      if (kind === 'maha') { name = `🏆 ${T('महा-Test', 'Maha-Test')}${d.subject_name ? ' · ' + d.subject_name : ''}`; if (d.rank) sm = `Rank ${d.rank}${d.of ? ` · ${d.of} ${T('मुले', 'students')}` : ''}`; }
      const sc = x.last ? `${x.last.score}/${x.last.max_score}` : (d.score != null && d.total ? `${d.score}/${d.total}` : '');
      html += `<div class="dtp-row"><div><b>${esc(name)}</b><small>${sm}${x.n > 1 ? ` · ${x.n} ${T('वेळा', 'times')}` : ''}</small></div>${sc ? `<span class="dtp-sc">${sc}</span>` : ''}<button type="button" class="dtp-again" data-q="${esc(x.q.quiz_id)}">${x.n ? T('🔁 परत', '🔁 Again') : T('▶ सोडवा', '▶ Solve')}</button></div>`;
    }
    box.innerHTML = html;
  }
  // the old "📂 माझ्या Tests" card on the Course screen is gone (owner 2026-12-04): the way in is the chapter's
  // "📄 Practice paper" tile
  function courseCard() { document.getElementById('dt-places-section')?.remove(); }
  // the chapter's tile: only for a 4थी / 7वी class
  const hasPapers = batch => !!examOf(batch);
  // the महा-Test paper after its result (paid students see the answers): kept on the phone to solve again
  async function keepMaha(ev, d) {
    try {
      if (!d || d.review_locked || !Array.isArray(d.review) || !d.review.length) return false;
      const p = await API.getStudentProfile?.().catch(() => null);
      if (!(await context(p))) return false;   // 4थी / 7वी only
      const id = `dt-${C.exam}-${C.lang}-m-${String(ev.event_id || d.event_id || '').replace(/[^a-z0-9]/gi, '').slice(-24)}`;
      if (await DB.getQuiz(id).catch(() => null)) return true;
      const day = new Date(d.starts_at || ev.starts_at || Date.now()), dd = `${day.getDate()}/${day.getMonth() + 1}`;
      const title = `🏆 महा-Test ${dd} · ${d.subject || ''}`.trim();
      const qs = d.review.map(q => ({ question: q.question, image: q.image || '', options: q.options || {}, option_images: q.option_images || {}, answer: q.answer, explanation: q.explanation || '', grp: q.grp || null }));
      await saveQuiz(id, title, T('महा-Test', 'महा-Test'), qs, { kind: 'maha', event_id: ev.event_id || '', at: day.toISOString(), subject_name: d.subject || '', rank: d.me?.rank || 0, of: d.participants || 0, score: d.me?.score ?? null, total: d.me?.total || 0 });
      return true;
    } catch (e) { console.warn('keep महा-Test', e); return false; }
  }

  // ── 🎁 the free days are over (owner 2026-12-03): the teacher shows the child's own progress, the 30 % offer for
  // 24 h (first payment only), a pay link the parents can open on their phone, and the team's numbers for help ──
  const HELP = ['8390484545', '9226719313'];
  const isFreeOver = p => !!p && p.access_level === 'free' && !!p.free_until && (window.API?.safeNow ? API.safeNow(p) : Date.now()) >= Date.parse(p.free_until);
  const leftTxt = ms => { const h = Math.floor(ms / 3600e3), m = Math.floor((ms % 3600e3) / 60e3); return h ? T(`${h} तास ${m} मिनिटे`, `${h} h ${m} min`) : T(`${m} मिनिटे`, `${m} min`); };
  function helpHtml() {
    const wa = n => `https://wa.me/91${n}?text=${encodeURIComponent(T(`नमस्कार, मला NKs Edu Test Series घ्यायला मदत हवी आहे. (Student: ${NM || ''})`, `Hello, I need help to take the NKs Edu Test Series. (Student: ${NM || ''})`))}`;
    return `<div class="dtf-help"><small>${T('📞 पैसे भरायला काही अडचण आली तर call किंवा WhatsApp करा — ते मदत करतील:', '📞 Any trouble paying? Call or WhatsApp — they will help:')}</small>${HELP.map(n => `<div class="dt-row"><a class="dt-pill" href="tel:+91${n}">📞 ${n}</a><a class="dt-pill alt" href="${wa(n)}" target="_blank" rel="noopener">💬 WhatsApp</a></div>`).join('')}</div>`;
  }
  async function payLink(fe, plan) {   // the pay page with an order made for this child (kept while the price is the same)
    const key = `${C.batch}|${plan}|${fe[plan].offer_price}`;
    const old = await DB.getSetting('dt_paylink', null).catch(() => null);
    if (old && old.key === key && Date.now() - old.at < 20 * 3600e3) return old.url;
    const code = String(await DB.getSetting('student_code', '').catch(() => '') || ''), pin = String(await DB.getSetting('student_pin', '').catch(() => '') || '');
    const prof = await API.getStudentProfile().catch(() => null);
    const order = await API.createPaymentOrder({ student_code: code, pin, batch: C.batch, period: plan });
    const q = new URLSearchParams({ order_id: order.order_id, amount: String(order.amount), currency: order.currency || 'INR', key_id: order.key_id, batch: C.batch, period: plan, name: prof?.name || '', contact: prof?.mobile || '' });
    const url = `https://nkseduorbit.in/pay.html?${q}`;
    DB.setSetting('dt_paylink', { key, url, at: Date.now() }).catch(() => {});
    return url;
  }
  async function freeEndFlow(prof) {
    if (!isFreeOver(prof)) return false;
    let fe = null;
    try { fe = await API.freeEndOffer(); } catch { /* offline: the card without prices */ }
    if (fe) DB.setSetting('dt_fe_cache', { at: Date.now(), fe }).catch(() => {});   // the phone's offer card notification (cardNotify.js)
    const at = await myAttempts(), lessons = new Set(at.map(a => a.quiz_id).filter(id => /-t\d-/.test(id)));
    const best = at.length ? Math.max(...at.map(a => a.score || 0)) : 0, bestOf = at.find(a => a.score === best)?.max_score || 40;
    const offer = fe?.offer, ms = offer ? Date.parse(offer.ends) - Date.now() : 0;
    const seen = await DB.getSetting('dt_fe_intro', null).catch(() => null);
    if (!seen || (offer && seen.ends !== offer.ends)) {
      UI.say(T(`${nmC()}तुझे मोफत दिवस संपले.`, `${nmC()}your free days are over.`));
      if (at.length) (UI.note || UI.say)(T(`📊 मोफत दिवसांत: <b>${at.length}</b> tests · सर्वात जास्त <b>${best}/${bestOf}</b> · <b>${lessons.size}</b> धड्यांच्या tests`, `📊 In your free days: <b>${at.length}</b> tests · best <b>${best}/${bestOf}</b> · <b>${lessons.size}</b> lesson tests`));
      UI.say(T(`तू छान अभ्यास करत आहेस. पुढेही चालू ठेवूया!`, `You are studying well. Let's keep going!`));
      if (offer) UI.say(T(`आई-बाबांना सांगा: ${offer.percent >= 1 ? 'आज' : ''} ${Math.round(ms / 3600e3) || 1} तासांत NKs Edu ची Test Series घेतली तर ${offer.percent}% सूट!`, `Tell your parents: take the NKs Edu Test Series within ${Math.round(ms / 3600e3) || 1} hours and get ${offer.percent}% off!`));
      else UI.say(T('आई-बाबांना सांगा: NKs Edu ची Test Series घेतली की सगळ्या tests उघडतील.', 'Ask your parents: take the NKs Edu Test Series to open all tests.'));
      DB.setSetting('dt_fe_intro', { at: Date.now(), ends: offer?.ends || '' }).catch(() => {});
    } else if (offer) UI.say(T(`${nmC()}सूट संपायला अजून ${leftTxt(ms)}.`, `${nmC()}the offer ends in ${leftTxt(ms)}.`));
    else UI.say(T(`${nmC()}Test Series घेतली की सगळ्या tests पुन्हा उघडतील.`, `${nmC()}take the Test Series to open all tests again.`));
    // the card: prices, ⏳, pay here, the message + forward to the parents, help
    const plans = ['monthly', 'quarterly', 'halfyearly', 'yearly'].filter(k => fe?.[k]);
    const main = plans[0];
    const pr = k => fe[k].offer_price < fe[k].price ? `<s>₹${fe[k].price}</s> <b>₹${fe[k].offer_price}</b>` : `<b>₹${fe[k].price}</b>`;
    const id = 'dtf' + Date.now().toString(36);
    UI.card(`<div id="${id}" class="dtf"><b>🎯 NKs Edu Test Series${offer ? ` — 🎁 ${offer.percent}% ${T('सूट', 'off')}` : ''}</b>
      ${offer ? `<div class="dtf-timer">⏳ ${T('सूट संपायला', 'Offer ends in')} <b data-left>${leftTxt(ms)}</b> <small>(${T('फक्त पहिल्या payment वर', 'first payment only')})</small></div>` : ''}
      ${plans.map(k => `<div class="dtf-price">${({ monthly: T('📅 1 महिना', '📅 1 month'), quarterly: T('🗓️ 3 महिने', '🗓️ 3 months'), halfyearly: T('🗓️ 6 महिने', '🗓️ 6 months'), yearly: T('🏆 वर्ष', '🏆 1 year') })[k]}: ${pr(k)}</div>`).join('')}
      <div class="dt-row"><button type="button" class="dt-pill dt-go" data-act="buy">💳 ${T('आत्ता घ्या', 'Take it now')}</button></div>
      <div class="dtf-msg" data-msg>${main ? T('pay link तयार करत आहे…', 'Making the pay link…') : ''}</div>
      ${helpHtml()}</div>`);
    const box = document.getElementById(id);
    if (offer && box) { const tm = setInterval(() => { const el = box.querySelector('[data-left]'); if (!el || !el.isConnected) return clearInterval(tm); const l = Date.parse(offer.ends) - Date.now(); if (l <= 0) { clearInterval(tm); el.textContent = T('संपली', 'over'); return; } el.textContent = leftTxt(l); }, 30e3); }
    if (main && box) {
      const msgEl = box.querySelector('[data-msg]');
      try {
        const url = await payLink(fe, main);
        const amt = fe[main].offer_price;
        const text = T(`नमस्कार 🙏\n${NM || 'आमच्या मुलाच्या'} साठी NKs Edu ची ${examProf()?.name?.mr || `${C.exam === '4' ? '4थी' : '7वी'} शिष्यवृत्ती`} Test Series${offer ? ` — ${offer.percent}% सूट (${leftTxt(ms)} साठी)` : ''}: ₹${amt} (${main === 'monthly' ? 'महिना' : 'वर्ष'}).\nपैसे भरण्यासाठी link:\n${url}\nमदत: ${HELP.join(' / ')}`,
          `Hello 🙏\nNKs Edu ${examProf()?.name?.en || `${C.exam}th Scholarship`} Test Series for ${NM || 'our child'}${offer ? ` — ${offer.percent}% off (for ${leftTxt(ms)})` : ''}: ₹${amt} (${main}).\nPay here:\n${url}\nHelp: ${HELP.join(' / ')}`);
        msgEl.innerHTML = `<small>${T('👇 हा message आई-बाबांना पाठवा, किंवा याच phone वर pay करा:', '👇 Send this message to your parents, or pay on this phone:')}</small><pre class="dtf-text">${esc(text.replace(url, T('🔗 (pay link — पाठवल्यावर पूर्ण दिसेल)', '🔗 (pay link — sent in full)')))}</pre>
          <div class="dt-row"><a class="dt-pill" href="${esc(url)}" target="_blank" rel="noopener">💳 ${T('इथेच pay करा', 'Pay here')}</a><button type="button" class="dt-pill alt" data-fwd>📤 ${T('आई-बाबांना पाठवा', 'Send to parents')}</button></div>`;
        msgEl.querySelector('[data-fwd]').onclick = async () => {
          try { if (window.Capacitor?.Plugins?.Share) return await window.Capacitor.Plugins.Share.share({ text }); if (navigator.share) return await navigator.share({ text }); } catch { /* closed */ }
          window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
        };
      } catch (e) { msgEl.innerHTML = `<small>${T('pay link आत्ता बनली नाही (internet?). "आत्ता घ्या" दाबा किंवा खालील क्रमांकावर call करा.', 'Could not make the pay link now (internet?). Tap "Take it now" or call the numbers below.')}</small>`; }
    }
    if (!document.getElementById('dtf-css')) { const st = document.createElement('style'); st.id = 'dtf-css'; st.textContent = `
      .dtf { display: flex; flex-direction: column; gap: 6px; }
      .dtf-timer { font-size: .9rem; color: #b45309; } .dtf-price { font-size: .92rem; } .dtf-price s { opacity: .6; }
      .dtf-text { white-space: pre-wrap; word-break: break-word; font: inherit; font-size: .8rem; background: var(--surface2, rgba(127,127,127,.1)); border-radius: 10px; padding: 8px 10px; margin: 4px 0; }
      .dtf-help { border-top: 1px dashed var(--border, #ddd); padding-top: 6px; } .dtf a.dt-pill { text-decoration: none; }`; document.head.appendChild(st); }
    // महा-Test stays open; the menu stays (the papers / tests then say "Test Series")
    return true;
  }
  // ── 💳 paid: no offers any more — study only; once "अभिनंदन", and a reminder before the Test Series ends ──
  async function paidFlow(prof) {
    if (!prof || prof.access_level === 'free') return;
    if (await DB.getSetting('dt_was_free', false).catch(() => false)) {
      DB.setSetting('dt_was_free', false).catch(() => {});
      UI.say(T(`अभिनंदन${nm1()}! आता सगळ्या tests, पेपर आणि उकली उघडल्या. 🎉`, `Congratulations${NM ? ', ' + NM : ''}! All tests, papers and solutions are open now. 🎉`));
    }
    const exp = Date.parse(prof.expiry_date || '');
    if (!Number.isFinite(exp)) return;
    const days = Math.ceil((exp - (window.API?.safeNow ? API.safeNow(prof) : Date.now())) / 864e5);
    const step = days <= 1 ? 1 : days <= 7 ? 7 : 0;
    if (!step || days < 0) return;
    const key = `${new Date(exp).toISOString().slice(0, 10)}|${step}`;
    if ((await DB.getSetting('dt_renew_seen', '').catch(() => '')) === key) return;
    DB.setSetting('dt_renew_seen', key).catch(() => {});
    UI.say(T(`${nmC()}Test Series ${days <= 1 ? 'उद्या' : days + ' दिवसांत'} संपत आहे. पुढे चालू ठेवूया!`, `${nmC()}your Test Series ends ${days <= 1 ? 'tomorrow' : 'in ' + days + ' days'}. Let's keep going!`));
    UI.card(`<div class="dt-row"><button type="button" class="dt-pill dt-go" data-act="buy">💳 ${T('पुढे चालू ठेवा', 'Renew')}</button></div>${helpHtml()}`);
  }

  // ── the course page of an engine course (owner 2026-12-06, ENGINE_APP): a class chapter ↔ its engine lesson ──
  async function lessonOf(batch, subject, chapter) {
    if (!examOf(batch)) return null;
    const p = await API.getStudentProfile?.().catch(() => null); if (!(await context(p)) || C.batch !== batch) return null;
    const E = await ENGINE_LOADER.ready().catch(() => null); if (!E) return null;
    for (const s of subjectsOf(E.catalog(C.exam)[0])) {
      if (await classSub(s.subject, batch) !== subject) continue;
      const l = s.lessons.find(x => x.name === chapter || chName(x.name) === chapter);
      if (l) return { sub: s.subject, les: l.name };
    }
    return null;
  }
  // { chapter: { tests: 4, given: n (of Test 1–4), best: % } } for one subject's chapters — one pass over the phone's tests
  async function chapterFacts(batch, subject, chapters) {
    const out = {}; if (!examOf(batch)) return out;
    const p = await API.getStudentProfile?.().catch(() => null); if (!(await context(p)) || C.batch !== batch) return out;
    const E = await ENGINE_LOADER.ready().catch(() => null); if (!E) return out;
    const s = (await Promise.all(subjectsOf(E.catalog(C.exam)[0]).map(async x => [x, await classSub(x.subject, batch)]))).find(([, n]) => n === subject)?.[0];
    if (!s) return out;
    const qz = (await myQuizzes()).filter(q => q.dt.subject === s.subject), at = await myAttempts();
    for (const ch of chapters) {
      const l = s.lessons.find(x => x.name === ch || chName(x.name) === ch); if (!l) continue;
      const done = new Set(); let best = null;
      // Test 1–4 by their fixed ids (a new phone's results come back without the tests themselves)
      for (const no of [1, 2, 3, 4]) { const a = at.filter(x => x.quiz_id === quizId(s.subject, l.name, no)); if (a.length) { done.add(no); best = Math.max(best ?? 0, ...a.map(x => x.percent || 0)); } }
      for (const q of qz.filter(x => x.dt.lesson === l.name && !x.dt.no)) { const a = at.filter(x => x.quiz_id === q.quiz_id); if (a.length) best = Math.max(best ?? 0, ...a.map(x => x.percent || 0)); }
      out[ch] = { tests: 4, given: done.size, best };
    }
    return out;
  }

  // 🗓️ Study Plan of an engine course (owner 2026-12-06): made and kept on the phone — the exam date, every lesson's
  // Test 1–4 spread over the days left (the last week for papers), today's target; the Digital Teacher's "आजचा धडा"
  // keeps choosing the next test. The day packet carries a short copy (sp) so the parents see it.
  const PLAN_KEY = () => 'dt_plan_' + (C?.batch || '');
  async function planGet() { return C ? await DB.getSetting(PLAN_KEY(), null).catch(() => null) : null; }
  async function planMake(exam, date) {
    const t = new Date(), made = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
    const p = { exam: String(exam || '').slice(0, 60), date: String(date).slice(0, 10), made };
    await DB.setSetting(PLAN_KEY(), p).catch(() => {}); return p;
  }
  async function planProgress(plan) {
    plan = plan || await planGet(); if (!plan || !C) return null;
    const E = await ENGINE_LOADER.ready().catch(() => null); if (!E) return null;
    const subs = subjectsOf(E.catalog(C.exam)[0]), at = await myAttempts();
    const given = new Set(at.map(a => a.quiz_id)), todayK = dayOf({ date: new Date() });
    const bySub = await Promise.all(subs.map(async s => { const ids = s.lessons.flatMap(l => [1, 2, 3, 4].map(no => quizId(s.subject, l.name, no))); return [await classSub(s.subject), ids.filter(id => given.has(id)).length, ids.length]; }));
    const total = bySub.reduce((x, s) => x + s[2], 0), done = bySub.reduce((x, s) => x + s[1], 0);
    const DAYMS = 864e5, start = Date.parse(plan.made + 'T00:00:00'), end = Date.parse(plan.date + 'T00:00:00');
    const studyEnd = Math.max(start + DAYMS, end - 7 * DAYMS);   // the last week: papers
    const daysLeft = Math.max(1, Math.ceil((studyEnd - Date.now()) / DAYMS));
    const todayDone = at.filter(a => dayOf(a) === todayK && /-t[1-4]-/.test(a.quiz_id)).length;
    const perDay = Math.max(1, Math.ceil((total - done + todayDone) / daysLeft));
    const expected = Math.min(100, Math.max(0, Math.round(100 * (Date.now() - start) / Math.max(DAYMS, studyEnd - start))));
    const actual = total ? Math.round(100 * done / total) : 0;
    return { exam: plan.exam, date: plan.date, made: plan.made, total, done, perDay, todayDone, expected, actual, bySub,
      examDays: Math.max(0, Math.ceil((end - Date.now()) / DAYMS)), streak: streak(at), status: actual >= expected + 5 ? 'ahead' : actual >= expected - 5 ? 'on_track' : 'behind' };
  }
  // the chat: show the plan, or ask the exam date and make it
  async function planFlow() {
    if (!C || !UI) return;
    const pr = await planProgress();
    if (pr) {
      const st = { ahead: T('🚀 पुढे आहेस', '🚀 Ahead'), on_track: T('✅ वेळेवर', '✅ On track'), behind: T('⚠️ थोडा मागे', '⚠️ A little behind') }[pr.status];
      const B = t => `<span style="font-weight:700">${t}</span>`;
      UI.card(`<div style="font-weight:700;margin-bottom:6px">🗓️ ${esc(pr.exam || T('परीक्षा', 'Exam'))} — ${T(`${pr.examDays} दिवस बाकी`, `${pr.examDays} days left`)}</div>
        <div>${T('धड्यांच्या tests', 'Lesson tests')}: ${B(`${pr.done}/${pr.total}`)} (${pr.actual}%) · ${st}</div>
        <div>${T('आजचं लक्ष्य', "Today's target")}: ${B(`${pr.todayDone}/${pr.perDay}`)} tests · 🔥 ${pr.streak}</div>
        <div style="height:6px;border-radius:4px;background:#0001;margin:6px 0"><div style="height:6px;border-radius:4px;background:#e16b13;width:${Math.max(2, pr.actual)}%"></div></div>
        <div style="font-size:12px;opacity:.75">${pr.bySub.map(s => `${esc(s[0])} ${s[1]}/${s[2]}`).join(' · ')}</div>`);
      return UI.buttons([[T('▶ आजची test', "▶ Today's test"), () => runTask('lesson')], [T('📅 तारीख बदला', '📅 Change the date'), () => planAsk(true)]]);
    }
    return planAsk(false);
  }
  async function planAsk(change) {
    const ex = navigator.onLine ? await API.fetchNextExam?.(C.batch).catch(() => null) : null;
    const d = ex?.date ? String(ex.date).slice(0, 10) : '';
    const make = async (name, date) => { await planMake(name, date); UI.say(T('✅ Study Plan तयार! रोज मी सांगेन किती tests करायच्या.', '✅ Study Plan ready! I will tell you every day how many tests to do.')); return planFlow(); };
    if (d && Date.parse(d) > Date.now() && !change) {
      UI.say(T(`📅 ${esc(ex.title || 'परीक्षा')}: ${d.split('-').reverse().join('-')}. याच तारखेसाठी plan करू?`, `📅 ${esc(ex.title || 'Exam')}: ${d.split('-').reverse().join('-')}. Plan for this date?`));
      return UI.buttons([[T('हो', 'Yes'), () => make(ex.title || '', d)], [T('दुसरी तारीख', 'Another date'), () => planAsk(true)]]);
    }
    const id = 'dtp' + Date.now().toString(36), min = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
    UI.card(`<label>${T('परीक्षेची तारीख', 'Exam date')} <input type="date" min="${min}" id="${id}-d"></label> <button type="button" class="dt-pill" id="${id}-go">${T('Plan बनवा', 'Make the plan')}</button>`);
    setTimeout(() => { const b = document.getElementById(id + '-go'); if (b) b.onclick = () => { const v = document.getElementById(id + '-d')?.value; if (!v) return window.APP?.toast?.(T('तारीख निवडा', 'Pick a date'), 'error'); make(ex?.title || '', v); }; }, 0);
  }
  // the short copy for the day packet: [exam, date, made, done, total, perDay, todayDone, expected, actual, streak, bySub]
  async function planShort() {
    const pr = await planProgress().catch(() => null); if (!pr) return null;
    return [pr.exam, pr.date, pr.made, pr.done, pr.total, pr.perDay, pr.todayDone, pr.expected, pr.actual, pr.streak, pr.bySub];
  }

  // ➕ unlimited tests of a lesson (owner 2026-12-06): "Test 5, 6 …" — 20 new questions (mixed levels), made on the phone
  async function newLessonTest(batch, subject, chapter) {
    const x = await lessonOf(batch, subject, chapter); if (!x) return null;
    if (await window.APP?.isQuizLocked?.({ source: 'engine', batch })) { window.APP?.offerSubscribe?.(); return null; }
    const seq = 5 + (await myQuizzes()).filter(q => q.dt.lesson === x.les && q.dt.seq).length;
    const q = await makeTest(x.sub, x.les, 0, 3);
    q.dt = { ...q.dt, seq }; q.title = `${chName(x.les)} · ${T('टेस्ट', 'Test')} ${seq}`;
    if (q.dt_intro) q.dt_intro.title = q.title;
    await DB.saveQuiz(q, { queueOnFailure: false });
    return q;
  }

  // 🎁 a visitor (free link, no login) of an engine course: the free tests are lessons' Test 1, made on the phone —
  // every subject in turn (गणित first); the next 3 not yet solved (owner 2026-12-06)
  async function guestTests(batch, done = {}, name = '') {
    if (!examOf(batch)) return [];
    await context({ assigned_batches: [batch], name });
    const E = await ENGINE_LOADER.ready().catch(() => null); if (!E || !C) return [];
    const subs = subjectsOf(E.catalog(C.exam)[0]);
    const order = [...subs.filter(s => s.subject === 'गणित'), ...subs.filter(s => s.subject !== 'गणित')];
    const out = [];
    for (let i = 0; out.length < 3 && i < 60; i++) {
      for (const s of order) {
        const l = s.lessons[i]; if (!l) continue;
        const id = quizId(s.subject, l.name, 1); if (done[id]) continue;
        out.push((await DB.getQuiz(id).catch(() => null)) || await makeTest(s.subject, l.name, 1));
        if (out.length >= 3) break;
      }
    }
    return out;
  }

  // 📱 a new phone (owner 2026-12-06): the child's engine tests come back from the month records once — as short
  // results (no answers), so Me, the course page (✅ Test 1–4) and the teacher know what was done. Never sent again.
  async function restoreHistory() {
    const p = await API.getStudentProfile?.().catch(() => null); if (!p?.student_code || p.guest || window.GUEST?.isActive?.() || !(await context(p))) return 0;   // a visitor has no history
    const KEY = 'dt_restored_' + p.student_code;
    if (await DB.getSetting(KEY, null).catch(() => null)) return 0;
    if (!navigator.onLine) return 0;
    if ((await myAttempts()).length) { await DB.setSetting(KEY, Date.now()).catch(() => {}); return 0; }   // this phone has them
    const rows = await API.fetchDayHistory?.().catch(() => null); if (!Array.isArray(rows)) return 0;
    let n = 0;
    for (const [day, sub, les, kind, right, total, marks, max, sec] of rows) {
      const no = /^t[1-4]$/.test(kind) ? +kind.slice(1) : 0;
      const id = no && sub && les ? quizId(sub, les, no) : `dt-${C.exam}-${C.lang}-old-${day}-${n}`;
      const cs = sub && sub !== 'Mixed' ? await classSub(sub) : 'Mixed';
      await DB.saveTestAttempt({ quiz_id: id, quiz_title: les ? `${chName(les)}${no ? ` · ${T('टेस्ट', 'Test')} ${no}` : ''}` : T('सराव पेपर', 'Practice paper'), batch: C.batch, subject: cs, chapter: les ? chName(les) : '',
        student_name: p.name || '', student_code: String(p.student_code).toUpperCase(), mode: 'practice', answers: [], score: +marks || 0, max_score: +max || 0,
        percent: max ? Math.round(100 * marks / max) : 0, correct: +right || 0, wrong: Math.max(0, (+total || 0) - (+right || 0)), skipped: 0, time_taken: +sec || 0,
        date: new Date(`${day}T12:00:00+05:30`).toISOString(), synced: true, pending_sync: false, sync_error: '', restored: true }).catch(() => {});
      n++;
    }
    await DB.setSetting(KEY, Date.now()).catch(() => {});
    return n;
  }

  // ── the student asks (the menu under the chat, owner 2026-12-03) ──
  async function ask(what, ui) {
    if (ui) { UI = ui; if (ui.name != null) NM = esc(String(ui.name || '').trim()); }
    if (!C || !UI) return;
    if (what && what.practice) return noteOf(what.practice.les) ? startPaper(() => makeLessonPractice(what.practice.sub, what.practice.les)) : pickKind(what.practice.sub, what.practice.les);   // 🎯 सराव from the course page (a lesson with notes: the lesson practice)
    if (what && what.notes) return openNotes(what.notes.sub, what.notes.les);   // 📘 नोट्स from the course page
    if (what === 'review') return runTask('review');
    if (what === 'plan') return planFlow();   // 🗓️ Study Plan (on the phone)
    if (['resume', 'kind', 'teacher', 'series', 'done', 'fix', 'mb'].includes(what) || (what === 'lesson' && _hasLessonTask)) return runTask(what);
    if (['paper', 'weekly', 'maha'].includes(what) && (await todayTasks(await API.getStudentProfile().catch(() => null))).some(x => x.k === what && !x.off)) return runTask(what);
    if (what === 'lesson') return pickSubject();
    if (what === 'places') return openPlace();   // 📄 Practice paper
    const at = await myAttempts();
    if (what === 'paper') {
      if (await practiceOffer(at, true)) return;
      UI.say(T(`${nmC()}सराव पेपर अजून सुरू नाहीत. आधी बाकीच्या tests सोडवा.`, `${nmC()}practice papers have not started yet. Finish your other tests first.`));
      return UI.buttons([[T('📚 धडा निवडा', '📚 Choose a lesson'), () => pickSubject()]]);
    }
    if (what === 'weekly') {
      const qzOf = new Map((await myQuizzes()).map(q => [q.quiz_id, q]));
      const done = at.filter(a => qzOf.get(a.quiz_id)?.dt?.kind === 'weekly');
      if (await weeklyOffer(at, qzOf, true)) return;
      if (done.length) UI.buttons([[T('📂 सोडवलेल्या साप्ताहिक tests', '📂 Weekly tests done'), () => openPlace('weekly')]]);
      return;
    }
    if (what === 'maha' && window.EXAM_SECTION?.isExamBatch?.(C.batch)) return EXAM_SECTION.openMaha();   // 🎯 the phone's महा-Test
    if (what === 'maha') {
      let evs = [];
      try { evs = (await API.fetchWeeklyTests({ fresh: true })) || []; } catch { /* offline */ }
      const maha = evs.filter(e => !/practice|paper/i.test(e.kind || '') && e.kind !== 'daily');
      const live = maha.find(e => e.state === 'live' && !e.me?.submitted);
      if (live) { UI.say(T(`🏆 ${esc(live.title || 'महा-Test')} आत्ता चालू आहे!`, `🏆 ${esc(live.title || 'महा-Test')} is on now!`)); return UI.buttons([[T('🏆 महा-Test सुरू करा', '🏆 Start the महा-Test'), () => window.WEEKLY?.start?.(live)]]); }
      const next = maha.filter(e => e.state === 'upcoming').sort((x, y) => new Date(x.starts_at) - new Date(y.starts_at))[0];
      if (next) { const d = new Date(next.starts_at); return UI.say(T(`🏆 पुढचा महा-Test: ${d.getDate()}/${d.getMonth() + 1}, ${d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}. तयारी करूया!`, `🏆 Next महा-Test: ${d.getDate()}/${d.getMonth() + 1}, ${d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}. Let's get ready!`)); }
      UI.say(T('🏆 महा-Test अजून सुरू नाही. तो आला की मी सांगेन.', '🏆 The महा-Test has not started yet. I will tell you when it comes.'));
      if (navigator.onLine === false) UI.say(T('internet चालू करून पुन्हा पाहा.', 'Turn on the internet and check again.'));
      return UI.buttons([[T('📂 सोडवलेले महा-Test', '📂 महा-Tests done'), () => openPlace('maha')]]);
    }
  }

  // ── Home: the features always in sight (owner 2026-12-03) — 📄 आजचा सराव पेपर · 🗓️ साप्ताहिक test · 🏆 महा-Test.
  // A tap opens the teacher with that request; switched off by the Admin → "अजून सुरू नाही".
  async function homeCards() {
    const home = document.getElementById('screen-home');
    if (!home) return;
    if (!C) { const p = (await API.getStudentProfile?.().catch(() => null)) || (await DB.getSetting('student_profile', null).catch(() => null)); if (!(await context(p))) { document.getElementById('dt-home-cards')?.remove(); return; } }
    { const rb = document.getElementById('btn-report'); if (rb) { rb.classList.remove('hidden'); rb.textContent = T('📊 प्रगती पत्रक', '📊 Progress card'); } }   // 📊 the progress card (reportEngine.js)
    // 🗂️ the same "आजचे काम" as in the Digital Teacher, in the महा-Test row's card design; the first one "▶ आत्ता हे करा"
    const prof = await API.getStudentProfile().catch(() => null);
    let tasks = await todayTasks(prof);
    // the app's own महा-Test card is on Home when there is an event → no second महा-Test card here
    let hasMaha = false;
    if (window.EXAM_SECTION?.isExamBatch?.(C.batch)) hasMaha = !!document.getElementById('xs-maha');   // 🎯 its own countdown card
    else try { hasMaha = ((await API.fetchWeeklyTests({})) || []).some(e => e.kind !== 'daily' && (e.state === 'live' || e.state === 'upcoming')); } catch { /* offline */ }
    if (hasMaha) tasks = tasks.filter(x => x.k !== 'maha');
    const cards = tasks.map((c, i) => ({ ...c, on: !c.off, btn: i === 0 && !c.off && c.k !== 'done' ? T('▶ आत्ता हे करा', '▶ Do this now') : c.btn }));
    _hc = cards;
    placeCards();
  }
  // the cards go into the महा-Test / Paper Practice swipe row when it is on Home (one horizontal row), else a row of their own
  let _hc = null;
  function cardEls() {
    // the same card design as the महा-Test / Paper Practice cards (no new design — owner 2026-12-03)
    return (_hc || []).map(c => {
      const d = document.createElement('div');
      d.className = `wk-card dth-c ${c.cls}`; d.dataset.ask = c.k; d.setAttribute('role', 'button'); d.tabIndex = 0;
      d.innerHTML = `<div class="wk-tag">${c.tag}</div><div class="wk-sub">${esc(c.sub)}</div><div class="wk-meta">${c.meta || ''}</div><button type="button" class="gx-btn ${c.on ? 'gx-big gx-shine' : 'gx-ghost'} wk-btn">${c.btn}</button>`;
      d.onclick = () => window.DIGITAL_TEACHER?.ask?.(c.k, c.tag.replace(/^\S+\s/, ''));   // → runTask for today's tasks
      return d;
    });
  }
  // called by WEEKLY while it builds its row (before it counts the cards for the dots)
  function stripCards(strip) {
    if (!strip || !_hc) return;
    strip.querySelectorAll('.dth-c').forEach(x => x.remove());
    cardEls().forEach(d => strip.appendChild(d));
    document.getElementById('dt-home-cards')?.remove();
  }
  function placeCards() {
    const home = document.getElementById('screen-home');
    if (!home || !_hc) return;
    const row = home.querySelector('.wk-strip-wrap:not(#dt-home-cards) .wk-strip');
    if (row) return stripCards(row);
    let el = document.getElementById('dt-home-cards');
    if (!el) {
      el = document.createElement('div'); el.id = 'dt-home-cards'; el.className = 'wk-strip-wrap'; el.setAttribute('role', 'region'); el.setAttribute('aria-label', T('सराव', 'Practice'));
      home.insertBefore(el, home.querySelector('.gx-guide')?.nextSibling || home.firstElementChild);
    }
    el.innerHTML = '<div class="wk-strip"></div>';
    el.classList.toggle('wk-one', _hc.length === 1);
    cardEls().forEach(d => el.firstElementChild.appendChild(d));
  }

  // ── 🗂️ आजचे काम (owner 2026-12-03): the teacher lines up today's work; the student only taps ──
  // order: महा-Test (live) → the test left half-way → today's lesson test → the weak kind → today's paper → the weekly
  // test; then what is not yet open (papers / weekly / महा-Test), the teacher to join, the Test Series (free students)
  async function nextLesson(at, qzOf) {
    const cat = ENGINE.catalog(C.exam)[0]; if (!cat) return null;
    const subs = subjectsOf(cat);
    const lastLes = at.map(a => qzOf.get(a.quiz_id)).find(q => q?.dt && !q.dt.kind && q.dt.lesson);
    let si = 0, li = 0;
    if (lastLes) { si = Math.max(0, subs.findIndex(x => x.subject === lastLes.dt.subject)); li = Math.max(0, subs[si].lessons.findIndex(l => l.name === lastLes.dt.lesson)); }
    else { const g = subs.findIndex(x => x.subject === 'गणित'); si = g >= 0 ? g : 0; }
    for (let step = 0; step < 200; step++) {
      const sub = subs[si], les = sub?.lessons[li]; if (!les) break;
      const st = await lessonState(sub.subject, les.name);
      const no = [1, 2, 3, 4].find(n => (st[n] ?? -1) < PASS);
      if (no) return { subject: sub.subject, lesson: les.name, no };
      li++; if (li >= sub.lessons.length) { li = 0; si = (si + 1) % subs.length; }
    }
    return null;
  }
  async function todayTasks(prof, at, qzOf) {
    if (!C) return [];
    at = at || await myAttempts(); qzOf = qzOf || new Map((await myQuizzes()).map(q => [q.quiz_id, q]));
    const E = await ENGINE_LOADER.ready().catch(() => null); if (!E) return [];
    const today = dayOf({ date: new Date() }), todayAt = at.filter(a => dayOf(a) === today);
    const L = [], later = [];
    // 🏆 महा-Test
    let mahaLive = null, mahaNext = null;
    // 🎯 an exam-group course (owner 2026-12-09): its महा-Test is made on the phone (EXAM_SECTION) — no server call
    const xg = !!window.EXAM_SECTION?.isExamBatch?.(C.batch);
    if (xg) {
      const ms = await EXAM_SECTION.mahaState().catch(() => null);
      if (ms?.state === 'live' && !ms.done) mahaLive = { phone: true, starts_at: ms.start };
      else if (ms) mahaNext = { phone: true, starts_at: ms.next };
    } else try {
      const evs = ((await API.fetchWeeklyTests({})) || []).filter(e => e.kind !== 'daily');
      mahaLive = evs.find(e => e.state === 'live' && !e.me?.submitted) || null;
      mahaNext = evs.filter(e => e.state === 'upcoming').sort((x, y) => new Date(x.starts_at) - new Date(y.starts_at))[0] || null;
    } catch { /* offline */ }
    if (mahaLive) L.push({ k: 'maha', cls: '', tag: T('🏆 महा-Test', '🏆 Maha-Test'), sub: T('आत्ता चालू!', 'On now!'), meta: T('सगळ्या class सोबत एकाच वेळी · Rank', 'With the whole class · Rank'), btn: T('▶ आत्ता सुरू करा', '▶ Start now'), say: T(`${nmC()}महा-Test चालू आहे! आधी तो देऊया.`, `${nmC()}the महा-Test is on! Let's take it first.`), ev: mahaLive });
    // 📝 left half-way
    const r = await DB.getSetting('dt_resume', null).catch(() => null);
    if (r && r.quiz_id && await DB.getQuiz(r.quiz_id).catch(() => null)) L.push({ k: 'resume', cls: 'wk-prac', tag: T('📝 अर्धी test', '📝 Unfinished test'), sub: r.title, meta: T(`${Object.keys(r.answers || {}).length}/${r.n} प्रश्न झाले`, `${Object.keys(r.answers || {}).length}/${r.n} done`), btn: T('▶ पुढे सुरू करा', '▶ Continue'), say: T(`${nmC()}अर्धी test राहिली आहे. ती पूर्ण करूया.`, `${nmC()}a test is half done. Let's finish it.`), quiz: r.quiz_id });
    // 📚 today's lesson
    const nl = await nextLesson(at, qzOf);
    const lessonToday = todayAt.some(a => { const q = qzOf.get(a.quiz_id); return q?.dt && !q.dt.kind; });
    if (nl && noteOf(nl.lesson)) { const nr = await notesRead(nl.lesson); if (nr && !nr.done) nl.notes = nr; }
    const due = await reviewDue().catch(() => []);   // every engine course (owner 2026-12-15: 4थी / 7वी / AISSEE too)
    if (due.length) L.push({ k: 'review', cls: 'wk-prac', tag: T('🔁 आजची उजळणी', "🔁 Today's review"), sub: T(`${due.length} चुकलेले प्रकार`, `${due.length} kinds you got wrong`), meta: T('1, 3, 7, 14, 30 दिवसांनी परत', 'Back after 1, 3, 7, 14, 30 days'), btn: T('🔁 उजळणी करा', '🔁 Review'), due });
    // 🛠 Saturday / Sunday: the week's fix, once a week
    const dow = new Date().getDay();
    if ((dow === 6 || dow === 0) && !at.some(a => a.quiz_id === fixId())) {
      const weak = await weekWeak().catch(() => []);
      if (weak.length >= 2) L.push({ k: 'fix', cls: 'wk-prac', tag: T('🛠 आठवड्याची दुरुस्ती', "🛠 The week's fix"), sub: T(`या आठवड्यात चुकलेले ${weak.length} प्रकार`, `${weak.length} kinds you got wrong this week`), meta: T('नवे प्रश्न · महा-Test आधी', 'New questions · before the Maha-Test'), btn: T('🛠 सुरू करा', '🛠 Start'), weak });
    }
    // 📕 the mistake book (3+ questions waiting)
    const mb = await mistakes().catch(() => []);
    if (mb.length >= 3) L.push({ k: 'mb', cls: 'wk-prac', tag: T('📕 चुकांची वही', '📕 Mistake book'), sub: T(`${mb.length} प्रश्न पुन्हा सोडवायचे`, `${mb.length} questions to solve again`), meta: T('सलग 2 वेळा बरोबर आला की वहीतून जातो', 'Right twice in a row and it leaves the book'), btn: T('📕 पुन्हा सोडवा', '📕 Solve again'), mb });
    if (nl) L.push({ k: 'lesson', cls: 'wk-prac', tag: T('📚 आजचा धडा', "📚 Today's lesson"), sub: E.testName(nl.lesson, nl.no, nl.no - 1, C.en ? 'en' : 'mr'), meta: `${esc(subName(nl.subject))} · ${esc(subName(nl.lesson))}`, btn: T('▶ सुरू करा', '▶ Start'), say: T(`${nmC()}चला, ${nl.no === 1 ? 'नवा धडा' : 'पुढची test'} देऊया.`, `${nmC()}let's take the ${nl.no === 1 ? 'new lesson' : 'next test'}.`), alt: true, nl, done: lessonToday });
    // 🎯 the weak kind of the last lesson test (not practised today)
    const lastA = at.find(a => { const q = qzOf.get(a.quiz_id); return q?.dt && !q.dt.kind; });
    const lastQ = lastA && qzOf.get(lastA.quiz_id);
    const wk = lastQ?.questions?.some(x => x.key) ? weakKinds(lastQ, lastA)[0] : null;
    const kindToday = todayAt.some(a => /-k-/.test(a.quiz_id));
    if (wk && !kindToday) L.push({ k: 'kind', cls: 'wk-prac', tag: T('🎯 चुकलेल्या प्रकाराचा सराव', '🎯 Practise the weak kind'), sub: kindLbl(lastQ.dt.subject, wk.key), meta: T(`${wk.n} पैकी ${wk.wrong} चुकले · 10 प्रश्न`, `${wk.wrong} of ${wk.n} wrong · 10 questions`), btn: T('▶ सराव करा', '▶ Practise'), wk, d: lastQ.dt });
    // 📄 today's paper
    const p = (await config(false, 600_000)).practice?.[C.exam], day = ymd(), done = new Set(at.map(a => a.quiz_id));
    const pLeft = p?.on ? Array.from({ length: p.per_day }, (_, i) => i + 1).filter(i => !done.has(`dt-${C.exam}-${C.lang}-p-${day}-${i}`)) : [];
    const nP = paperParts(1).reduce((a, x) => a + x.count, 0), mP = paperParts(1).reduce((a, x) => a + x.count * MARKS_OF(x.subject), 0);
    if (pLeft.length) L.push({ k: 'paper', cls: 'wk-prac', tag: T('📄 आजचा सराव पेपर', "📄 Today's practice paper"), sub: T(`पेपर ${pLeft[0]} — आज ${pLeft.length} बाकी`, `Paper ${pLeft[0]} — ${pLeft.length} left today`), meta: T(`परीक्षेसारखा · ${nP} प्रश्न · ${mP} गुण`, `Exam-style · ${nP} questions · ${mP} marks`), btn: T('▶ पेपर सोडवा', '▶ Solve the paper'), i: pLeft[0], day });
    else later.push({ k: 'paper', cls: 'wk-prac', tag: T('📄 रोजचा सराव पेपर', '📄 Daily practice paper'), sub: p?.on ? T('आजचे झाले ✓', 'Done today ✓') : T('अजून सुरू नाही', 'Not started yet'), meta: p?.on ? T('उद्या नवे पेपर', 'New papers tomorrow') : T('सुरू झाले की इथे येतील', 'They will come here'), btn: T('📂 सोडवलेले पेपर', '📂 Papers done'), off: true });
    // 🗓️ the weekly test
    const seenL = new Set(), lessons = [];
    for (const a of [...at].reverse()) { const q = qzOf.get(a.quiz_id); if (!q || q.dt.kind) continue; const kk = q.dt.subject + '|' + q.dt.lesson; if (!seenL.has(kk)) { seenL.add(kk); lessons.push([q.dt.subject, q.dt.lesson]); } }
    let wDue = 0; for (let w = 1; w * 5 <= lessons.length; w++) if (!done.has(`dt-${C.exam}-${C.lang}-w-${w}`)) { wDue = w; break; }
    if (wDue) L.push({ k: 'weekly', cls: '', tag: T('🗓️ साप्ताहिक test', '🗓️ Weekly test'), sub: T(`साप्ताहिक test ${wDue} तयार`, `Weekly test ${wDue} is ready`), meta: T('5 धड्यांवर 25 प्रश्न · 50 गुण', '25 questions on 5 lessons · 50 marks'), btn: T('▶ test सुरू करा', '▶ Start the test'), w: wDue, five: lessons.slice((wDue - 1) * 5, wDue * 5) });
    else later.push({ k: 'weekly', cls: '', tag: T('🗓️ साप्ताहिक test', '🗓️ Weekly test'), sub: T(`अजून ${5 - (lessons.length % 5)} धडे`, `${5 - (lessons.length % 5)} lessons to go`), meta: T('5 धडे झाले की आपोआप', 'Comes after 5 lessons'), btn: T('📚 आधी धडे', '📚 Lessons first'), off: true });
    if (!mahaLive) later.push({ k: 'maha', cls: '', tag: T('🏆 महा-Test', '🏆 Maha-Test'), sub: mahaNext ? T(`पुढचा: ${new Date(mahaNext.starts_at).getDate()}/${new Date(mahaNext.starts_at).getMonth() + 1}`, `Next: ${new Date(mahaNext.starts_at).getDate()}/${new Date(mahaNext.starts_at).getMonth() + 1}`) : T('अजून सुरू नाही', 'Not started yet'), meta: T('सगळ्या class सोबत · Rank', 'With the whole class · Rank'), btn: T('📂 सोडवलेले महा-Test', '📂 महा-Tests done'), off: true });
    // 👩‍🏫 the teacher (until one is joined)
    let hasTeacher = true;
    // 2026-12-04: the list is on the phone (from the day packet / the code typed) — no call
    hasTeacher = ((await DB.getSetting('dt_tlist', []).catch(() => [])) || []).length > 0;
    if (!hasTeacher && !xg) later.push({ k: 'teacher', cls: 'wk-prac', tag: T('👩‍🏫 तुझे शिक्षक जोड', '👩‍🏫 Add your teacher'), sub: T('तुझे गुण त्यांना दिसतील', 'They will see your marks'), meta: T('code असेल तर टाक, नसेल तर त्यांना पाठव', 'Type their code, or send them a message'), btn: T('👩‍🏫 जोडा', '👩‍🏫 Add') });
    // 🎯 the Test Series (a free student)
    if (prof?.access_level === 'free') later.push({ k: 'series', cls: '', tag: '🎯 NKs Edu Test Series', sub: T('सगळे उघडा', 'Open everything'), meta: T('सगळ्या tests, पेपर, उकली, महा-Test', 'All tests, papers, solutions, महा-Test'), btn: T('💳 घ्या', '💳 Take it') });
    // today's work done: a lesson test today, no paper left, no weekly test due, nothing half-way
    const allDone = lessonToday && !pLeft.length && !wDue && !L.some(x => x.k === 'resume' || x.k === 'maha');
    const main = L.filter(x => !(x.k === 'lesson' && allDone));
    if (allDone) main.unshift({ k: 'done', cls: 'wk-prac', tag: T('✅ आजचे काम पूर्ण', "✅ Today's work done"), sub: T(`सलग ${streak(at)} दिवस 🔥`, `${streak(at)} days in a row 🔥`), meta: T('हवे तर आणखी एक test', 'One more test if you like'), btn: T('▶ आणखी सराव', '▶ More practice') });
    return [...main, ...later];
  }
  function renderTasks(host, tasks, onRun) {
    host.innerHTML = `<div class="wk-strip-wrap${tasks.length === 1 ? ' wk-one' : ''}" style="margin:0"><div class="wk-strip" style="padding:0 0 6px">${tasks.map((c, i) => `<div class="wk-card ${c.cls || ''}" data-task="${c.k}" role="button" tabindex="0">
        <div class="wk-tag">${c.tag}</div><div class="wk-sub">${esc(c.sub || '')}</div><div class="wk-meta">${c.meta || ''}</div>
        <button type="button" class="gx-btn ${c.off ? 'gx-ghost' : 'gx-big gx-shine'} wk-btn">${i === 0 && !c.off && c.k !== 'done' ? T('▶ आत्ता हे करा', '▶ Do this now') : c.btn}</button>
        ${c.alt ? `<div style="margin-top:6px"><a href="#" data-alt="1" style="color:#fff;font-size:.85rem;text-decoration:underline">${T('📚 दुसरा धडा निवडा', '📚 Choose another lesson')}</a></div>` : ''}</div>`).join('')}</div>
      ${tasks.length > 1 ? `<div style="text-align:center;font-size:.78rem;font-weight:700;color:#6b5fa3">⇠ ${T('बाजूला सरकवा', 'swipe')} · ${tasks.length} ⇢</div>` : ''}</div>`;
    host.onclick = e => {
      const card = e.target.closest('[data-task]'); if (!card) return;
      e.preventDefault();
      window.DT_ENGINE?.hush?.();
      onRun(card.dataset.task, !!e.target.closest('[data-alt]'));
    };
  }
  // run one of today's tasks (from the chat, or from Home through the Digital Teacher)
  let _hasLessonTask = true;
  async function runTask(k, alt = false) {
    if (!C || !UI) return;
    const tasks = await todayTasks(await API.getStudentProfile().catch(() => null));
    const t = tasks.find(x => x.k === k);
    if (alt || k === 'done') return pickSubject();
    if (!t) return;
    if (k !== 'maha' && await lockedNow()) return;
    if (k === 'maha') return t.ev?.phone ? window.EXAM_SECTION?.openMaha?.() : t.ev ? window.WEEKLY?.start?.(t.ev) : openPlace('maha');
    if (k === 'resume') return UI.open(t.quiz);
    if (k === 'lesson') return t.nl.notes ? openNotes(t.nl.subject, t.nl.lesson, true) : start(t.nl.subject, t.nl.lesson, t.nl.no);
    if (k === 'review') return startPaper(() => makeReview(t.due));
    if (k === 'fix') return startPaper(() => makeWeekFix(t.weak));
    if (k === 'mb') return startPaper(() => makeMistakeTest(t.mb));
    if (k === 'kind') return startPaper(() => makeKind(t.d.subject, t.d.lesson, t.wk.key, Math.min(2, t.d.level || 0)));
    if (k === 'paper') return t.off ? (/✓/.test(t.sub) ? openPlace('paper') : ask('paper')) : startPaper(() => makePaper(t.day, t.i));
    if (k === 'weekly') return t.off ? ask('weekly') : startPaper(() => makeWeekly(t.w, t.five));
    if (k === 'teacher') return teacherFlow();
    if (k === 'series') return window.APP?.offerSubscribe?.();
  }
  // 👩‍🏫 join a teacher: the code, or a message to the teacher with the bot's link (the bot makes the teacher's
  // account and joins this student by itself — utils/teacherDemo + teacherConnect.linkFromLead)
  async function teacherFlow() {
    const code = String(await DB.getSetting('student_code', '').catch(() => '') || '');
    UI.say(T('तुझ्या शिक्षकांचा code आहे का?', "Do you have your teacher's code?"));
    UI.buttons([
      [T('🔢 हो, code आहे', '🔢 Yes, I have it'), () => {
        UI.card(`<div class="dt-row"><input type="text" id="dtt-tcode" maxlength="20" placeholder="${T('उदा. PAT123', 'e.g. PAT123')}" style="flex:1;padding:10px;border-radius:10px;border:1px solid #ddd;font:inherit;text-transform:uppercase"><button type="button" class="dt-pill" id="dtt-tjoin">${T('जोडा', 'Add')}</button></div>`);
        const b = [...document.querySelectorAll('#dtt-tjoin')].pop(), inp = [...document.querySelectorAll('#dtt-tcode')].pop();
        b.onclick = async () => {
          const c = inp.value.trim().toUpperCase(); if (!c) return;
          b.disabled = true;
          try { const t = await window.TEACHER_CONNECT.join(c); { const l = (await DB.getSetting('dt_tlist', []).catch(() => [])) || []; if (!l.some(x => x.code === t.code)) DB.setSetting('dt_tlist', [...l, { code: t.code || c, name: t.name || '' }]).catch(() => {}); } UI.say(T(`✅ ${esc(t.name)} जोडले गेले! आता तुझे गुण त्यांना दिसतील.`, `✅ ${esc(t.name)} added! They will see your marks.`)); }
          catch (e) { b.disabled = false; UI.say(T(`हा code सापडला नाही. पुन्हा पाहा.`, `This code was not found. Check it again.`)); }
        };
      }],
      [T('📤 code नाही — शिक्षकांना पाठवा', '📤 No code — send to my teacher'), () => {
        const link = `https://wa.me/919226719313?text=${encodeURIComponent('TEACHER ' + code)}`;
        const text = T(`नमस्कार Sir/Madam 🙏\nमी ${NM || ''}, NKs EduOrbit app वर ${prof()?.name?.mr ? prof().name.mr + ' चा' : `${C.exam === '4' ? '4थी' : '7वी'} शिष्यवृत्तीचा`} अभ्यास करतो/करते.\nतुम्हीही मोफत शिक्षक खाते उघडा — माझे गुण तुम्हाला दिसतील:\n👉 ${link}`,
          `Hello Sir/Madam 🙏\nI am ${NM || ''}, preparing for the ${prof()?.name?.en || `${C.exam}th Scholarship`} on the NKs EduOrbit app.\nOpen your free teacher account — you will see my marks:\n👉 ${link}`);
        DB.setSetting('dt_teacher_asked', Date.now()).catch(() => {});
        try { if (window.Capacitor?.Plugins?.Share) { window.Capacitor.Plugins.Share.share({ text }).catch(() => {}); } else if (navigator.share) navigator.share({ text }).catch(() => {}); else window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank'); }
        catch { window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank'); }
        UI.say(T('छान! शिक्षकांनी link दाबली की ते आपोआप तुला जोडले जातील.', 'Great! When your teacher taps the link, you are added by itself.'));
      }],
    ]);
  }
  // a teacher joined since last time (e.g. from the bot) → 🎉 once
  async function teacherNews() {
    try {
      // 2026-12-04: a teacher joined by the WhatsApp bot comes with the day packet (dayPacket.js → dt_tnew)
      const nw = await DB.getSetting('dt_tnew', '').catch(() => '');
      if (nw) { DB.setSetting('dt_tnew', '').catch(() => {}); UI.say(T(`🎉 ${nmC()}तुझे शिक्षक ${esc(nw)} app वर आले आणि तुला जोडले!`, `🎉 ${nmC()}your teacher ${esc(nw)} joined the app and added you!`)); }
    } catch { /* offline */ }
  }

  // ── ⭐ rating card (Play Store): after good results, at most once a week, never again after a tap ──
  // asked once (3 tests done, 70%+); not rated → once more after 30 days. Never "give 5 stars" (Play policy);
  // children under 13 cannot write a review → the parents are asked
  async function rateCard(nTests, free = false, prof = null) {
    if (nTests < (free ? 2 : 3)) return false;
    const r = (await DB.getSetting(RATE_KEY, null).catch(() => null)) || {};
    const paidAsk = !free && !r.done && !r.paid && prof?.access_level !== 'free';   // first good test after paying: once, whatever the 30 days
    if (paidAsk) await DB.setSetting(RATE_KEY, { ...r, paid: true, at: Date.now() }).catch(() => {});
    else if (!(await once(RATE_KEY, free ? 2 : 30))) return false;
    UI.say(T(`${nmC()}आज खूप छान गुण! आई-बाबांना दाखव.`, `${nmC()}great marks today! Show your parents.`));
    UI.say(T('आई-बाबांना सांगा: Play Store वर app ला rating द्या.', 'Ask your parents to rate the app on the Play Store.'));
    UI.card(`<b>⭐ ${T('तुम्हाला app कसे वाटले?', 'How do you like the app?')}</b><small>${T('तुम्हाला app कसे वाटले ते Play Store वर लिहा.', 'Write on the Play Store how you like the app.')}</small><div class="dt-row"><button type="button" class="dt-pill dt-go" data-act="rate">⭐ ${T('Rating द्या', 'Rate the app')}</button></div>`);
    return true;
  }
  // share with friends: at most once a week, after a weekly test or a very good result
  async function shareCard(moment = '') {
    if (moment) {
      const seenM = (await DB.getSetting('dt_share_m', [])) || [];
      if (seenM.includes(moment)) return false;
      DB.setSetting('dt_share_m', [...seenM, moment].slice(-200)).catch(() => {});
    } else if (!(await once('dt_share', 1))) return false;
    UI.say(T(`${nmC()}तुझ्या मित्रांनाही हे app पाठव!`, `${nmC()}send this app to your friends too!`));
    UI.card(`<small>${T('मित्रांसोबत सराव केला तर अजून मजा येईल.', 'Practising with friends is more fun.')}</small><div class="dt-row"><button type="button" class="dt-pill dt-go" data-act="share">📤 Share</button></div>`);
    return true;
  }
  async function rate() {
    await DB.setSetting(RATE_KEY, { done: true, at: Date.now() }).catch(() => {});
    try { const p = window.Capacitor?.isNativePlatform?.() && window.Capacitor?.Plugins?.InAppReview; if (p) { const res = await p.request(); if (res?.shown) return; } } catch { /* fall back to the listing */ }
    window.open(PLAY, '_blank');
  }

  return { examOf, langOf, context, active, chat, afterChat, greetLine, ask, openNotes, openNotesAt, notesPlace, mistakes, weekWeak, makeWeekFix, notesRead, reviewDue, homeCards, stripCards, replaceQ, todayTasks, runTask, rate, speak, hush, initVoice, toggleVoice, isVoiceOn: () => voiceOn, makeTest, makePaper, makeMahaPaper, mahaParts, makeWeekly, makeKind, kindStats, weakKinds, lessonState, lessonOf, chapterFacts, restoreHistory, guestTests, newLessonTest, planGet, planProgress, planShort, openPlace, hasPapers, keepMaha, courseCard, addLessonChapters, ensureLessonTests, _mrSpeak: mrSpeak };
})();
window.DT_ENGINE = DT_ENGINE;
