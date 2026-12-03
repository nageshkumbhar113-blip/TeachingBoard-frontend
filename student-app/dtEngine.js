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
  const MARKS = 2, SEC = 60;   // शिष्यवृत्ती: 2 गुण, 60 सेकंद प्रत्येक प्रश्नाला
  const PASS = 60, RATE_KEY = 'dt_rate', VOICE_KEY = 'dt_voice', PLAY = 'https://play.google.com/store/apps/details?id=com.nkseduorbit.student';

  // ── which classes: 4थी / 7वी शिष्यवृत्ती only ──
  function examOf(batch) {
    const b = String(batch || '');
    if (!/शिष्यवृत्ती|scholarship/i.test(b)) return null;
    if (/(^|[^0-9])4\s*(थी|th)|चौथी/i.test(b)) return '4';
    if (/(^|[^0-9])7\s*(वी|th)|सातवी/i.test(b)) return '7';
    return null;
  }
  function langOf(batch, medium) {
    const t = `${batch || ''} ${medium || ''}`;
    if (/semi|सेमी/i.test(t)) return 'semi';
    if (/english/i.test(t)) return 'en';
    return 'mr';
  }
  let C = null;   // { exam, lang, batch, en }
  async function context(profile) {
    const batch = (profile?.assigned_batches || [])[0] || '';
    const exam = examOf(batch);
    if (!exam) { C = null; return null; }
    const md = await DB.getSetting('dt_medium', null).catch(() => null);
    const lang = langOf(batch, md && md.batch === batch ? md.medium : '');
    C = { exam, lang, batch, en: lang === 'en' };
    return C;
  }
  const active = () => !!C;
  const T = (mr, en) => (C?.en ? en : mr);

  // ── the engine's subject → the class's subject as the Admin named it (English → इंग्रजी …) ──
  const ALIAS = { 'English': ['English', 'इंग्रजी', 'Eng'], 'गणित': ['गणित', 'Maths', 'Math', 'Mathematics'], 'बुद्धिमत्ता': ['बुद्धिमत्ता', 'Intelligence', 'MAT'], 'मराठी': ['मराठी', 'Marathi'] };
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
    for (const s of E.catalog(C.exam)[0]?.subjects || []) {
      if (C.lang === 'en' && s.subject === 'मराठी') continue;
      const sub = await classSub(s.subject, batch);
      if (!have.has(sub)) { have.add(sub); for (const ch of (await DB.getChaptersByBatchSubject(batch, sub).catch(() => [])) || []) have.add(sub + '' + (ch.name || ch)); }
      for (const l of s.lessons) if (!have.has(sub + '' + l.name)) { await DB.saveSubjectChapter({ batch, subject: sub, name: l.name }, { queueOnFailure: false }).catch(() => {}); have.add(sub + '' + l.name); }
    }
    return true;
  }
  // a chapter of the class that is an engine lesson: its Test 1–4 are made (once) so they are listed like the Admin's tests
  async function ensureLessonTests(batch, subject, chapter) {
    if (!examOf(batch)) return false;
    const p = await API.getStudentProfile?.().catch(() => null); if (!(await context(p)) || C.batch !== batch) return false;
    const E = await ENGINE_LOADER.ready().catch(() => null); if (!E) return false;
    for (const s of E.catalog(C.exam)[0]?.subjects || []) {
      if (await classSub(s.subject, batch) !== subject || !s.lessons.some(l => l.name === chapter)) continue;
      for (const no of [1, 2, 3, 4]) if (!(await DB.getQuiz(quizId(s.subject, chapter, no)).catch(() => null))) await makeTest(s.subject, chapter, no).catch(e => console.warn('engine test', e));
      return true;
    }
    return false;
  }

  // ── tests on the phone ──
  async function myQuizzes() { return (await DB.getAllQuizzes().catch(() => [])).filter(q => q.source === 'engine' && q.batch === C.batch && q.dt); }
  async function myAttempts() { return (await DB.getAllAttempts().catch(() => [])).filter(a => /^dt-/.test(a.quiz_id || '')).sort((a, b) => Date.parse(b.date || 0) - Date.parse(a.date || 0)); }
  const quizId = (sub, les, no) => no ? `dt-${C.exam}-${C.lang}-t${no}-${hash(sub + '|' + les)}` : `dt-${C.exam}-${C.lang}-r-${Date.now().toString(36)}`;

  async function makeTest(sub, les, no, level) {
    const E = await ENGINE_LOADER.ready();
    const lang = C.lang;
    const qs = no ? await E.fixedTest({ exam: C.exam, subject: sub, lesson: les, no, lang })
      : await E.make({ exam: C.exam, subject: sub, lessons: [les], count: 20, level, lang });
    const id = quizId(sub, les, no), name = E.testName(les, no, no ? no - 1 : level, C.en ? 'en' : 'mr'), now = new Date().toISOString();
    const old = no ? await DB.getQuiz(id).catch(() => null) : null;
    const quiz = {
      quiz_id: id, title: name, batch: C.batch, subject: await classSub(sub), chapter: les, status: 'published', source: 'engine',
      timer_mode: 'per_question', timer_value: SEC, shuffle: false, version: 1, synced: true,
      created_at: old?.created_at || now, updated_at: now,
      dt: { exam: C.exam, lang, subject: sub, lesson: les, no, level: no ? no - 1 : level },
      dt_intro: { title: name, start: T('▶ सुरू करा', '▶ Start'), text: T(`${qs.length} प्रश्न · ${qs.length * MARKS} गुण · प्रत्येक प्रश्नाला ${SEC} सेकंद\nप्रत्येक प्रश्नाला 4 पर्याय, एक बरोबर.\nउत्तर दिले की लगेच उकल आणि युक्ती दिसेल.\nमध्येच थांबलात तरी चालेल — पुढच्या वेळी तिथून सुरू होईल.`, `${qs.length} questions · ${qs.length * MARKS} marks · ${SEC} seconds a question\nEach question has 4 options, one is right.\nAfter each answer you see the solution and a trick.\nYou can stop any time — next time it goes on from there.`) },
      questions: qs.map((q, i) => ({
        q_id: `${id}-${i + 1}`, key: q.key || '', type: 'mcq', question: q.question, image: q.image || '', options: q.options, option_images: q.option_images,
        answer: q.answer, explanation: q.explanation + (q.sol_image ? '\n🖼 ' + q.sol_image : ''), marks: MARKS,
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
  const kindLbl = (sub, key) => ENGINE.kindLabel(C.exam, sub, key, C.lang);
  // 🎯 practice of one kind: 10 new questions, kept under its lesson in "📂 माझ्या Tests"
  async function makeKind(sub, les, key, level) {
    const E = await ENGINE_LOADER.ready();
    const qs = await E.kindPractice({ exam: C.exam, subject: sub, key, level, lang: C.lang, count: 10 });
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
    if (NT()) { nativeLang().then(lang => NT().speak({ text: say, lang, rate: 0.95, pitch: 1.05, volume: 1, queueStrategy: 1 })).catch(() => {}); return; }
    if (!window.speechSynthesis) return;
    try {
      const u = new SpeechSynthesisUtterance(say);
      const want = C.en ? ['en-IN', 'en'] : ['mr-IN', 'mr', 'hi-IN', 'hi'];
      u.voice = want.map(l => voices.find(v => v.lang && v.lang.toLowerCase().startsWith(l.toLowerCase()))).find(Boolean) || null;
      u.lang = u.voice?.lang || (C.en ? 'en-IN' : 'mr-IN'); u.rate = 0.95; u.pitch = 1.08;
      speechSynthesis.speak(u);   // queued: the teacher's lines one after another
    } catch { /* no voice on this phone */ }
  }

  // ── the chat part (called by DIGITAL_TEACHER while it draws the day) ──
  // ui: { say(html), buttons([[label, fn]]), card(html), open(quizId) }
  let UI = null;
  const lvlName = i => (C.en ? ['Easy', 'Medium', 'Hard', 'Mix'] : ['सोपी', 'मध्यम', 'कठीण', 'मिक्स'])[i] || '';
  const subName = s => (C.en && window.ENGINE?.nameEn ? ENGINE.nameEn(s) : s);
  async function start(sub, les, no, level = 0) {
    // the free days are over → the course page (the teacher says why)
    if (await window.APP?.isQuizLocked?.({ source: 'engine', batch: C.batch })) {
      UI.say(T(`${nmC()}तू छान अभ्यास करत आहेस. पुढेही चालू ठेवूया!`, `${NM ? NM + ', y' : 'Y'}ou are studying well. Let's keep going!`));
      UI.say(T('आई-बाबांना सांगा: NKs Edu ची Test Series घेतली की सगळ्या tests उघडतील.', 'Ask your parents: take the NKs Edu Test Series to open all tests.'));
      return window.APP?.offerSubscribe?.();
    }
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
    UI = ui; if (ui.name != null) NM = esc(String(ui.name || '').trim());
    const note = h => (UI.note ? UI.note(h) : UI.say(h));   // written only, not spoken
    // the free days are over → the teacher helps the family take the Test Series; paid → study only
    const prof = await API.getStudentProfile().catch(() => null);
    // ⚠️ a question this student reported has been fixed → thanks
    try {
      const fixed = navigator.onLine === false ? [] : await API.myFixedReports();
      if (fixed.length) { UI.say(T(`${nmC()}तू कळवलेला प्रश्न दुरुस्त झाला. धन्यवाद! 🙏`, `${nmC()}the question you reported is fixed. Thank you! 🙏`)); API.toldFixedReports(fixed.map(x => x.key)).catch(() => {}); }
    } catch { /* next time */ }
    if (prof?.access_level === 'free') DB.setSetting('dt_was_free', true).catch(() => {});   // → "अभिनंदन" once after paying
    if (await freeEndFlow(prof)) return;
    await paidFlow(prof);
    const E = await ENGINE_LOADER.ready().catch(() => null);
    if (!E) return;
    // 1) a test left half-way
    const r = await DB.getSetting('dt_resume', null).catch(() => null);
    if (r && r.quiz_id && await DB.getQuiz(r.quiz_id).catch(() => null)) {
      const done = Object.keys(r.answers || {}).length;
      UI.say(T(`📝 <b>${esc(r.title)}</b> अपूर्ण आहे — ${done}/${r.n} प्रश्न झाले.`, `📝 <b>${esc(r.title)}</b> is not finished — ${done}/${r.n} done.`));
      UI.buttons([[T('▶ पुढे सुरू करा', '▶ Continue'), () => UI.open(r.quiz_id)], [T('नंतर', 'Later'), () => {}]]);
    }
    // 2) the last result → the next step (no lock)
    const at = await myAttempts(), qzOf = new Map((await myQuizzes()).map(q => [q.quiz_id, q]));
    const top = at[0], topQ = top && qzOf.get(top.quiz_id);
    if (topQ?.dt?.kind === 'weekly' && top.percent >= 60) await shareCard();
    if (topQ?.dt?.kind) {   // a practice paper / weekly test was the last thing done
      // owner 2026-12-03: the marks said as "20 पैकी 8 गुण" (the paper's name and the date only written)
      const pk = topQ.dt.kind === 'weekly' ? T('साप्ताहिक test मध्ये', 'In the weekly test') : T('सराव पेपरमध्ये', 'In the practice paper');
      UI.say(T(`${nmC()}${pk} ${top.max_score} पैकी ${top.score} गुण. ${top.percent >= PASS ? 'छान! 👍' : 'चुकलेल्या प्रश्नांची उकल एकदा वाच 💪'}`, `${nmC()}${pk.toLowerCase()}: ${top.score} out of ${top.max_score} marks. ${top.percent >= PASS ? 'Good! 👍' : 'Read the solutions of the wrong ones 💪'}`));
      (UI.note || UI.say)(`📄 <b>${esc(topQ.title)}</b>: ${top.score}/${top.max_score} (${Math.round(top.percent || 0)}%)`);
    }
    const last = at.find(a => qzOf.get(a.quiz_id) && !qzOf.get(a.quiz_id).dt.kind), qz = last ? qzOf.get(last.quiz_id) : null;
    if (last && qz?.dt) {
      const d = qz.dt, pc = Math.round(last.percent || 0), sc = `${last.score}/${last.max_score}`, ln = esc(subName(d.lesson));
      const scW = T(`${last.max_score} पैकी ${last.score} गुण`, `${last.score} out of ${last.max_score} marks`), nTest = at.length;   // "40 पैकी 36 गुण"
      // the teacher's words for this result (short, by name); the details are written only
      const prev = at.find(a => a !== last && a.quiz_id === last.quiz_id);
      if (prev && last.score > prev.score) UI.say(T(`${nmC()}मागच्यापेक्षा ${last.score - prev.score} गुण जास्त! प्रगती होत आहे!`, `${nmC()}${last.score - prev.score} marks more than last time! You're improving!`));
      if (pc >= 80) UI.say([T(`शाब्बास${nm1()}! ${scW}. खूप छान!`, `Well done${NM ? ', ' + NM : ''}! ${scW}. Excellent!`), T(`${nmC()}तू आता छान अभ्यास करत आहेस!`, `${nmC()}you are studying really well now!`), T(`वा${nm1()}! असाच सराव ठेव, शिष्यवृत्ती नक्की!`, `Wow${nm1()}! Keep practising, the scholarship is yours!`)][nTest % 3]);
      else if (pc >= 50) UI.say([T(`छान प्रयत्न${nm1()}! थोडा अजून सराव करूया.`, `Good try${NM ? ', ' + NM : ''}! Let's practise a little more.`), T(`${nmC()}चुकलेल्या प्रश्नांची उकल एकदा वाच.`, `${nmC()}read the solutions of the wrong ones once.`)][nTest % 2]);
      else UI.say([T(`काळजी नको${nm1()}, आपण पुन्हा प्रयत्न करू.`, `Don't worry${NM ? ', ' + NM : ''}, we'll try again.`), T(`${nmC()}चुकांमधूनच शिकतो. चल, पुन्हा करूया.`, `${nmC()}we learn from mistakes. Come, let's do it again.`)][nTest % 2]);
      if (d.no === 4 && pc >= PASS) UI.say(T(`अभिनंदन${nm1()}! हा धडा पूर्ण झाला.`, `Congratulations${NM ? ', ' + NM : ''}! This lesson is complete.`));
      const wkN = at.filter(a => Date.now() - Date.parse(a.date || 0) < 7 * 864e5).length;
      if (wkN >= 10 && await once('dt_week_praise', 7)) UI.say(T(`${nmC()}या आठवड्यात ${wkN} tests! तू खरंच मेहनती आहेस.`, `${nmC()}${wkN} tests this week! You really work hard.`));
      const nextNo = d.no && d.no < 4 ? d.no + 1 : 0, nextName = nextNo ? E.testName(d.lesson, nextNo, nextNo - 1, C.en ? 'en' : 'mr') : E.testName(d.lesson, 0, d.level, C.en ? 'en' : 'mr');
      const goNext = () => (nextNo ? start(d.subject, d.lesson, nextNo) : start(d.subject, d.lesson, 0, d.level));
      const wk = qz.questions?.some(x => x.key) ? weakKinds(qz, last)[0] : null;
      if (wk && d.lesson) { UI.say(T(`🎯 <b>${esc(kindLbl(d.subject, wk.key))}</b> मध्ये ${wk.n} पैकी ${wk.wrong} चुकले. याचा वेगळा सराव करूया?`, `🎯 <b>${esc(kindLbl(d.subject, wk.key))}</b>: ${wk.wrong} of ${wk.n} wrong. Practise this kind?`)); UI.buttons([[T('🎯 हो, सराव (10 प्रश्न)', '🎯 Yes, practise (10)'), () => startPaper(() => makeKind(d.subject, d.lesson, wk.key, Math.min(2, d.level || 0)))], [T('नंतर', 'Later'), () => {}]]); }
      if (pc >= PASS) {
        note(T(`🎉 <b>${esc(qz.title)}</b>: ${sc} (${pc}%). पुढची test: <b>${esc(nextName)}</b>`, `🎉 <b>${esc(qz.title)}</b>: ${sc} (${pc}%). Next: <b>${esc(nextName)}</b>`));
        UI.buttons([[T('⬆️ पुढची test', '⬆️ Next test'), goNext], [T('📚 दुसरा धडा', '📚 Another lesson'), () => pickSubject()]]);
        if (!(pc >= 70 && await rateCard(at.length)) && pc >= 80) await shareCard();
      } else {
        note(T(`<b>${esc(qz.title)}</b>: ${sc} (${pc}%). ${PASS}% आले की पुढे जाऊ — चुकलेल्या प्रश्नांची उकल वाचा आणि पुन्हा प्रयत्न करा 💪 हवी तर पुढची test लगेच देते.`,
          `<b>${esc(qz.title)}</b>: ${sc} (${pc}%). At ${PASS}% we move on — read the solutions of the wrong ones and try again 💪 Or take the next test now if you like.`));
        UI.buttons([[T('🔁 हीच test पुन्हा', '🔁 This test again'), () => UI.open(qz.quiz_id)], [T('⬆️ पुढची test दे', '⬆️ Next test'), goNext], [T('📚 दुसरा धडा', '📚 Another lesson'), () => pickSubject()]]);
      }
      void ln;
    } else {
      note(T('📚 प्रत्येक धड्याच्या 4 tests: सोपी, मध्यम, कठीण, मिक्स — 20 प्रश्न, 40 गुण.', '📚 Every lesson has 4 tests: Easy, Medium, Hard, Mix — 20 questions, 40 marks.'));
      UI.buttons([[T('📚 धडा निवडा', '📚 Choose a lesson'), () => pickSubject()]]);
    }
    // 3) a weekly test after every 5 lessons
    await weeklyOffer(at, qzOf);
    // 4) today's practice papers (Admin switches them on and says how many a day)
    await practiceOffer(at);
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
    const qs = await E.paper({ exam: C.exam, lang: C.lang, level: 3, parts: five.map(([subject, les]) => ({ subject, lessons: [les], count: 5 })) });
    return saveQuiz(`dt-${C.exam}-${C.lang}-w-${w}`, T(`साप्ताहिक test ${w}`, `Weekly test ${w}`), T('साप्ताहिक test', 'Weekly test'), qs, { kind: 'weekly', w, lessons: five });
  }

  // ── 📄 practice papers: the exam's pattern, the same paper for every student of the class / medium that day ──
  const ymd = () => { const d = new Date(); return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`; };
  function paperParts(k) {   // paper 1: first language + गणित; paper 2: English + बुद्धिमत्ता (English medium: बुद्धिमत्ता)
    if (k === 1) return [{ subject: C.lang === 'en' ? 'English' : 'मराठी', count: 25 }, { subject: 'गणित', count: 50 }];
    return C.lang === 'en' ? [{ subject: 'बुद्धिमत्ता', count: 50 }] : [{ subject: 'English', count: 25 }, { subject: 'बुद्धिमत्ता', count: 50 }];
  }
  const paperLabel = k => (k === 1 ? T(`${C.lang === 'en' ? 'English' : 'मराठी'} + गणित`, 'English + Maths') : C.lang === 'en' ? 'Intelligence' : T('इंग्रजी + बुद्धिमत्ता', 'English + Intelligence'));
  async function config(fresh = false, maxAge = 3 * 3600_000) {
    const c = await DB.getSetting('dt_engine_cfg', null).catch(() => null);
    if (c && !fresh && Date.now() - c.at < maxAge) return c.data;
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
    UI.buttons(left.map(i => { const k = i % 2 ? 1 : 2, n = paperParts(k).reduce((s, x) => s + x.count, 0); return [`📄 ${T('पेपर', 'Paper')} ${i} — ${paperLabel(k)} (${n})`, () => startPaper(() => makePaper(day, i))]; }));
    return true;
  }
  async function makePaper(day, i) {
    const E = await ENGINE_LOADER.ready(), k = i % 2 ? 1 : 2, id = `dt-${C.exam}-${C.lang}-p-${day}-${i}`;
    const old = await DB.getQuiz(id).catch(() => null);
    if (old) return old;
    const qs = await E.paper({ exam: C.exam, lang: C.lang, level: 3, parts: paperParts(k), seed: `${day}|${C.exam}|${C.lang}|${i}` });
    const d = `${+day.slice(6)}/${+day.slice(4, 6)}`;
    return saveQuiz(id, T(`सराव पेपर ${i} (${d}) — ${paperLabel(k)}`, `Practice paper ${i} (${d}) — ${paperLabel(k)}`), T('सराव पेपर', 'Practice papers'), qs, { kind: 'paper', day, i, k });
  }
  async function startPaper(make) {
    if (await window.APP?.isQuizLocked?.({ source: 'engine', batch: C.batch })) {
      UI.say(T('🎁 मोफत दिवस संपले. NKs Edu ची Test Series घेतली की सगळे पेपर उघडतील.', '🎁 Your free days are over. Take the NKs Edu Test Series to open all papers.'));
      return window.APP?.offerSubscribe?.();
    }
    try { UI.say(T('पेपर तयार करत आहे… ⏳', 'Making the paper… ⏳')); const q = await make(); UI.open(q.quiz_id); }
    catch (e) { UI.say(T(`पेपर बनवता आला नाही (${esc(e.message || '')}).`, `Could not make the paper (${esc(e.message || '')}).`)); }
  }
  // a paper / weekly test on the phone: subject 'Mixed' → the app's "Mixed / Paper Pattern Tests" list
  async function saveQuiz(id, title, chapter, qs, dt, subject = 'Mixed') {
    const now = new Date().toISOString();
    const quiz = {
      quiz_id: id, title, batch: C.batch, subject, chapter, status: 'published', source: 'engine',
      timer_mode: 'per_question', timer_value: SEC, shuffle: false, version: 1, synced: true, created_at: now, updated_at: now,
      dt: { exam: C.exam, lang: C.lang, ...dt },
      dt_intro: { title, start: T('▶ सुरू करा', '▶ Start'), text: T(`${qs.length} प्रश्न · ${qs.length * MARKS} गुण · प्रत्येक प्रश्नाला ${SEC} सेकंद\nपरीक्षेसारखे प्रश्न, सगळे धडे मिसळून.\nउत्तर दिले की लगेच उकल आणि युक्ती दिसेल.\nमध्येच थांबलात तरी चालेल — पुढच्या वेळी तिथून सुरू होईल.`, `${qs.length} questions · ${qs.length * MARKS} marks · ${SEC} seconds a question\nExam-style questions from all lessons.\nAfter each answer you see the solution and a trick.\nYou can stop any time — next time it goes on from there.`) },
      questions: qs.map((q, n) => ({ q_id: `${id}-${n + 1}`, key: q.key || '', type: 'mcq', question: q.question, image: q.image || '', options: q.options, option_images: q.option_images, answer: q.answer, explanation: q.explanation + (q.sol_image ? '\n🖼 ' + q.sol_image : ''), marks: MARKS, ...(q.grp ? { grp: q.grp, tags: ['grp:' + q.grp] } : {}) })),
    };
    await DB.saveQuiz(quiz, { queueOnFailure: false });
    return quiz;
  }
  function pickSubject() {
    const cat = ENGINE.catalog(C.exam)[0]; if (!cat) return;
    const subs = cat.subjects.filter(s => !(C.lang === 'en' && s.subject === 'मराठी'));
    UI.say(T('कोणता विषय?', 'Which subject?'));
    UI.buttons(subs.map(s => [C.en ? s.subject_en : s.subject, () => pickLesson(s)]));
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

  // ── 📂 "माझ्या Tests": one place for each kind — lesson tests, daily papers, weekly tests, महा-Test papers.
  //    Everything solved stays here and can be solved again any time (owner 2026-12-03). ──
  const PLACES = [['lesson', '📚', 'धड्यांच्या tests', 'Lesson tests'], ['paper', '📄', 'रोजचे पेपर', 'Daily papers'], ['weekly', '🗓️', 'साप्ताहिक test', 'Weekly tests'], ['maha', '🏆', 'महा-Test', 'महा-Test']];
  async function placeList(kind) {
    const qz = (await myQuizzes()).filter(q => (q.dt.kind === 'type' ? 'lesson' : (q.dt.kind || 'lesson')) === kind), at = await myAttempts();
    return qz.map(q => { const a = at.filter(x => x.quiz_id === q.quiz_id); return { q, n: a.length, best: a.length ? Math.max(...a.map(x => Math.round(x.percent || 0))) : null, last: a[0]?.date || q.updated_at }; })
      .filter(x => x.n > 0 || kind === 'maha')
      .sort((x, y) => Date.parse(y.last || 0) - Date.parse(x.last || 0));
  }
  async function openPlace(kind = 'lesson') {
    if (!C) { const p = await API.getStudentProfile?.().catch(() => null); if (!(await context(p))) return; }
    if (!document.getElementById('dtp-css')) { const st = document.createElement('style'); st.id = 'dtp-css'; st.textContent = `
      .dtp{position:fixed;inset:0;z-index:1100;background:var(--bg,#f6f8fa);color:var(--text,#111);display:flex;flex-direction:column}
      .dtp-top{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--border,#d0d7de)}.dtp-top b{flex:1}
      .dtp-x{border:1px solid var(--border,#d0d7de);background:transparent;border-radius:10px;padding:6px 12px;font-size:16px;color:inherit}
      .dtp-tabs{display:flex;flex-wrap:wrap;gap:6px;padding:10px 14px}.dtp-tab{flex:0 0 auto;border:1px solid #e16b13;border-radius:20px;padding:7px 12px;background:transparent;color:#e16b13;font-weight:700}
      .dtp-tab.on{background:#e16b13;color:#fff}.dtp-list{flex:1;overflow:auto;padding:4px 14px 30px}
      .dtp-g{font-size:13px;opacity:.75;margin:12px 0 4px}.dtp-row{display:flex;align-items:center;gap:10px;border:1px solid var(--border,#d0d7de);border-radius:12px;padding:10px;margin:6px 0;background:var(--bg2,#fff)}
      .dtp-row div{flex:1;min-width:0}.dtp-row small{display:block;opacity:.75}.dtp-go{border:0;border-radius:18px;padding:8px 12px;background:#e16b13;color:#fff;font-weight:700}`; document.head.appendChild(st); }
    document.getElementById('dtp')?.remove();
    const el = document.createElement('div'); el.id = 'dtp'; el.className = 'dtp'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.innerHTML = `<div class="dtp-top"><b>📂 ${T('माझ्या Tests', 'My tests')}</b><button type="button" class="dtp-x" aria-label="${T('बंद', 'Close')}">✕</button></div><div class="dtp-tabs" role="tablist">${PLACES.map(([k, ic, mr, en]) => `<button type="button" role="tab" class="dtp-tab${k === kind ? ' on' : ''}" data-k="${k}">${ic} ${C.en ? en : mr}</button>`).join('')}</div><div class="dtp-list" id="dtp-list"></div>`;
    document.body.appendChild(el);
    el.querySelector('.dtp-x').onclick = () => el.remove();
    el.querySelector('.dtp-tabs').onclick = e => { const b = e.target.closest('[data-k]'); if (b) openPlace(b.dataset.k); };
    const list = await placeList(kind), box = el.querySelector('#dtp-list');
    if (!list.length) { box.innerHTML = `<p>${T('अजून इथे काही नाही. सोडवलेल्या tests इथे जमा होतील आणि कधीही पुन्हा सोडवता येतील.', 'Nothing here yet. Tests you solve are kept here to solve again any time.')}</p>`; return; }
    let html = '', grp = '';
    for (const x of list) {
      const g = kind === 'lesson' ? `${C.en ? subName(x.q.dt.subject) : x.q.dt.subject} › ${C.en ? subName(x.q.dt.lesson) : x.q.dt.lesson}` : '';
      if (g && g !== grp) { grp = g; html += `<div class="dtp-g">${esc(g)}</div>`; }
      html += `<div class="dtp-row"><div><b>${esc(x.q.title)}</b><small>${x.q.questions.length} ${T('प्रश्न', 'questions')}${x.best != null ? ` · ${T('सर्वोत्तम', 'best')} ${x.best}% · ${x.n} ${T('वेळा', 'times')}` : ''}</small></div><button type="button" class="dtp-go" data-q="${esc(x.q.quiz_id)}">${x.n ? T('🔁 पुन्हा सोडवा', '🔁 Solve again') : T('▶ सोडवा', '▶ Solve')}</button></div>`;
    }
    box.innerHTML = html;
    box.onclick = e => { const b = e.target.closest('[data-q]'); if (!b) return; el.remove(); window.DIGITAL_TEACHER?.close?.(); window.TEST_PLAYER?.startTest(b.dataset.q, 'practice'); };
  }
  // Course screen: the way into "📂 माझ्या Tests" for a 4थी / 7वी class (nothing for other classes)
  function courseCard(batch) {
    let sec = document.getElementById('dt-places-section');
    if (!examOf(batch)) { sec?.classList.add('hidden'); return; }
    if (!sec) {
      const mixed = document.getElementById('mixed-tests-section'); if (!mixed) return;
      sec = document.createElement('section'); sec.id = 'dt-places-section'; sec.className = 'home-section'; sec.setAttribute('aria-label', 'Digital Teacher tests');
      sec.innerHTML = '<button type="button" class="quiz-portal-card" id="dt-places-btn" style="width:100%;text-align:left;cursor:pointer"><div class="quiz-portal-info"><div class="quiz-portal-title">📂 माझ्या Tests (Digital Teacher)</div><div class="quiz-portal-meta">📚 धडे · 📄 रोजचे पेपर · 🗓️ साप्ताहिक test · 🏆 महा-Test — सोडवलेल्या tests पुन्हा सोडवा</div></div></button>';
      mixed.before(sec);
      sec.querySelector('#dt-places-btn').onclick = () => openPlace();
    }
    sec.classList.remove('hidden');
  }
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
      await saveQuiz(id, title, T('महा-Test', 'महा-Test'), qs, { kind: 'maha', event_id: ev.event_id || '' });
      return true;
    } catch (e) { console.warn('keep महा-Test', e); return false; }
  }

  // ── 🎁 the free days are over (owner 2026-12-03): the teacher shows the child's own progress, the 30 % offer for
  // 24 h (first payment only), a pay link the parents can open on their phone, and the team's numbers for help ──
  const HELP = ['8390484545', '9226719313'];
  const isFreeOver = p => !!p && p.access_level === 'free' && !!p.free_until && Date.now() >= Date.parse(p.free_until);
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
    const plans = ['monthly', 'yearly'].filter(k => fe?.[k]);
    const main = plans[0];
    const pr = k => fe[k].offer_price < fe[k].price ? `<s>₹${fe[k].price}</s> <b>₹${fe[k].offer_price}</b>` : `<b>₹${fe[k].price}</b>`;
    const id = 'dtf' + Date.now().toString(36);
    UI.card(`<div id="${id}" class="dtf"><b>🎯 NKs Edu Test Series${offer ? ` — 🎁 ${offer.percent}% ${T('सूट', 'off')}` : ''}</b>
      ${offer ? `<div class="dtf-timer">⏳ ${T('सूट संपायला', 'Offer ends in')} <b data-left>${leftTxt(ms)}</b> <small>(${T('फक्त पहिल्या payment वर', 'first payment only')})</small></div>` : ''}
      ${plans.map(k => `<div class="dtf-price">${k === 'monthly' ? T('📅 महिना', '📅 Monthly') : T('🗓️ वर्ष', '🗓️ Yearly')}: ${pr(k)}</div>`).join('')}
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
        const text = T(`नमस्कार 🙏\n${NM || 'आमच्या मुलाच्या'} साठी NKs Edu ची ${C.exam === '4' ? '4थी' : '7वी'} शिष्यवृत्ती Test Series${offer ? ` — ${offer.percent}% सूट (${leftTxt(ms)} साठी)` : ''}: ₹${amt} (${main === 'monthly' ? 'महिना' : 'वर्ष'}).\nपैसे भरण्यासाठी link:\n${url}\nमदत: ${HELP.join(' / ')}`,
          `Hello 🙏\nNKs Edu ${C.exam}th Scholarship Test Series for ${NM || 'our child'}${offer ? ` — ${offer.percent}% off (for ${leftTxt(ms)})` : ''}: ₹${amt} (${main}).\nPay here:\n${url}\nHelp: ${HELP.join(' / ')}`);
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
    const days = Math.ceil((exp - Date.now()) / 864e5);
    const step = days <= 1 ? 1 : days <= 7 ? 7 : 0;
    if (!step || days < 0) return;
    const key = `${new Date(exp).toISOString().slice(0, 10)}|${step}`;
    if ((await DB.getSetting('dt_renew_seen', '').catch(() => '')) === key) return;
    DB.setSetting('dt_renew_seen', key).catch(() => {});
    UI.say(T(`${nmC()}Test Series ${days <= 1 ? 'उद्या' : days + ' दिवसांत'} संपत आहे. पुढे चालू ठेवूया!`, `${nmC()}your Test Series ends ${days <= 1 ? 'tomorrow' : 'in ' + days + ' days'}. Let's keep going!`));
    UI.card(`<div class="dt-row"><button type="button" class="dt-pill dt-go" data-act="buy">💳 ${T('पुढे चालू ठेवा', 'Renew')}</button></div>${helpHtml()}`);
  }

  // ── the student asks (the menu under the chat, owner 2026-12-03) ──
  async function ask(what, ui) {
    if (ui) { UI = ui; if (ui.name != null) NM = esc(String(ui.name || '').trim()); }
    if (!C || !UI) return;
    if (what === 'lesson') return pickSubject();
    if (what === 'places') return openPlace();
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
    const at = await myAttempts(), qzOf = new Map((await myQuizzes()).map(q => [q.quiz_id, q]));
    // 📄 papers
    // Home: the Admin's switch shows within 10 min
    const p = (await config(false, 600_000)).practice?.[C.exam], day = ymd(), done = new Set(at.map(a => a.quiz_id));
    let paperSub = T('अजून सुरू नाही', 'Not started yet'), paperOn = false;
    if (p?.on) { paperOn = true; const left = Array.from({ length: p.per_day }, (_, i) => i + 1).filter(i => !done.has(`dt-${C.exam}-${C.lang}-p-${day}-${i}`)).length; paperSub = left ? T(`आज ${left} पेपर`, `${left} today`) : T('आजचे झाले ✓', 'Done today ✓'); }
    // 🗓️ weekly
    const seen = new Set(); for (const a of at) { const q = qzOf.get(a.quiz_id); if (q && !q.dt.kind) seen.add(q.dt.subject + '|' + q.dt.lesson); }
    const wDone = at.filter(a => qzOf.get(a.quiz_id)?.dt?.kind === 'weekly').map(a => a.quiz_id), wReady = Math.floor(seen.size / 5) > new Set(wDone).size;
    const weekSub = wReady ? T('तयार आहे ▶', 'Ready ▶') : T(`अजून ${5 - (seen.size % 5)} धडे`, `${5 - (seen.size % 5)} lessons to go`);
    // 🏆 महा-Test: when the app's own महा-Test card is on Home (an event is there), no second one here
    let mahaSub = T('अजून सुरू नाही', 'Not started yet'), mahaOn = false, hasMaha = false;
    try {
      const evs = ((await API.fetchWeeklyTests({})) || []).filter(e => e.kind !== 'daily');
      hasMaha = evs.some(e => e.state === 'live' || e.state === 'upcoming');
      const live = evs.find(e => e.state === 'live' && !e.me?.submitted), next = evs.filter(e => e.state === 'upcoming').sort((x, y) => new Date(x.starts_at) - new Date(y.starts_at))[0];
      if (live) { mahaOn = true; mahaSub = T('आत्ता चालू!', 'On now!'); }
      else if (next) { const d = new Date(next.starts_at); mahaSub = T(`पुढचा: ${d.getDate()}/${d.getMonth() + 1}`, `Next: ${d.getDate()}/${d.getMonth() + 1}`); }
    } catch { /* offline: stays "not started" */ }
    // the same bright swipe cards as the महा-Test / Paper Practice cards (8th NMMS)
    const nP = paperParts(1).reduce((a, x) => a + x.count, 0);
    const cards = [
      { k: 'paper', cls: 'wk-prac', tag: T('📄 रोजचा सराव पेपर', '📄 Daily practice paper'), sub: paperSub, meta: T(`परीक्षेसारखा पेपर · ${nP} प्रश्न · ${nP * MARKS} गुण`, `Exam-style paper · ${nP} questions · ${nP * MARKS} marks`), on: paperOn, btn: paperOn ? T('▶ पेपर सोडवा', '▶ Solve the paper') : T('🔔 अजून सुरू नाही', '🔔 Not started yet') },
      { k: 'weekly', cls: 'wk-prac', tag: T('🗓️ साप्ताहिक test', '🗓️ Weekly test'), sub: weekSub, meta: T('5 धड्यांवर 25 प्रश्न · 50 गुण', '25 questions on 5 lessons · 50 marks'), on: wReady, btn: wReady ? T('▶ test सुरू करा', '▶ Start the test') : T('📚 आधी धडे सोडवा', '📚 Lessons first') },
      ...(hasMaha ? [] : [{ k: 'maha', cls: '', tag: '🏆 महा-Test', sub: mahaSub, meta: T('सगळ्या class सोबत एकाच वेळी · Rank', 'With the whole class at once · Rank'), on: mahaOn, btn: mahaOn ? T('▶ आत्ता सुरू करा', '▶ Start now') : T('🔔 अजून सुरू नाही', '🔔 Not started yet') }]),
    ];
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
      d.innerHTML = `<div class="wk-tag">${c.tag}</div><div class="wk-sub">${esc(c.sub)}</div><div class="wk-meta">${esc(c.meta)}</div><button type="button" class="gx-btn gx-big gx-shine wk-btn">${c.btn}</button>`;
      d.onclick = () => window.DIGITAL_TEACHER?.ask?.(c.k, c.tag.replace(/^\S+\s/, ''));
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

  // ── ⭐ rating card (Play Store): after good results, at most once a week, never again after a tap ──
  // asked once (3 tests done, 70%+); not rated → once more after 30 days. Never "give 5 stars" (Play policy);
  // children under 13 cannot write a review → the parents are asked
  async function rateCard(nTests) {
    if (nTests < 3 || !(await once(RATE_KEY, 30))) return false;
    UI.say(T(`${nmC()}आज खूप छान गुण! आई-बाबांना दाखव.`, `${nmC()}great marks today! Show your parents.`));
    UI.say(T('आई-बाबांना सांगा: Play Store वर app ला rating द्या.', 'Ask your parents to rate the app on the Play Store.'));
    UI.card(`<b>⭐ ${T('तुम्हाला app कसे वाटले?', 'How do you like the app?')}</b><small>${T('तुम्हाला app कसे वाटले ते Play Store वर लिहा.', 'Write on the Play Store how you like the app.')}</small><div class="dt-row"><button type="button" class="dt-pill dt-go" data-act="rate">⭐ ${T('Rating द्या', 'Rate the app')}</button></div>`);
    return true;
  }
  // share with friends: at most once a week, after a weekly test or a very good result
  async function shareCard() {
    if (!(await once('dt_share', 7))) return false;
    UI.say(T(`${nmC()}तुझ्या मित्रांनाही हे app पाठव!`, `${nmC()}send this app to your friends too!`));
    UI.card(`<small>${T('मित्रांसोबत सराव केला तर अजून मजा येईल.', 'Practising with friends is more fun.')}</small><div class="dt-row"><button type="button" class="dt-pill dt-go" data-act="share">📤 Share</button></div>`);
    return true;
  }
  async function rate() {
    await DB.setSetting(RATE_KEY, { done: true, at: Date.now() }).catch(() => {});
    try { const p = window.Capacitor?.isNativePlatform?.() && window.Capacitor?.Plugins?.InAppReview; if (p) { const res = await p.request(); if (res?.shown) return; } } catch { /* fall back to the listing */ }
    window.open(PLAY, '_blank');
  }

  return { examOf, langOf, context, active, chat, greetLine, ask, homeCards, stripCards, rate, speak, hush, initVoice, toggleVoice, isVoiceOn: () => voiceOn, makeTest, makePaper, makeWeekly, makeKind, kindStats, weakKinds, lessonState, openPlace, keepMaha, courseCard, addLessonChapters, ensureLessonTests, _mrSpeak: mrSpeak };
})();
window.DT_ENGINE = DT_ENGINE;
