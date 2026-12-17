/* ════════════════════════════════════════
   core/engineCourseData.js — what an engine course holds, read from the engine (owner 2026-12-06)
   Global: ENGINE_COURSE_DATA.make(E, { key, exam, lang }) → { key, subjects: [{ name, aliases, chapters }], kinds, samples }
   One source for: the engine-pack build (tools/engine-pack/courses.cjs writes the server's course list, so the
   server makes the courses by itself) and the Admin's 🎓 Engine courses panel.
   Each medium's own subjects: English medium also has मराठी (third language); the English-medium (first language)
   English lessons only for English medium; English medium sees lesson / subject names in English.
════════════════════════════════════════ */
(function () {
  const SUBN = { mr: { 'मराठी': 'मराठी', 'गणित': 'गणित', 'बुद्धिमत्ता': 'बुद्धिमत्ता', 'English': 'इंग्रजी', 'सामान्य ज्ञान': 'सामान्य ज्ञान' }, en: { 'English': 'English', 'गणित': 'Maths', 'बुद्धिमत्ता': 'Intelligence', 'मराठी': 'Marathi', 'सामान्य ज्ञान': 'General Knowledge', 'बालमानसशास्त्र': 'Child Development and Pedagogy', 'परिसर अभ्यास': 'Environmental Studies', 'विज्ञान': 'Science', 'इतिहास': 'History', 'भूगोल': 'Geography', 'नागरिकशास्त्र व अर्थशास्त्र': 'Civics and Economics', 'इतिहास व नागरिकशास्त्र': 'History and Civics' } };
  const ALIAS = { 'English': ['english', 'इंग्रजी', 'eng'], 'गणित': ['गणित', 'maths', 'math', 'mathematics'], 'बुद्धिमत्ता': ['बुद्धिमत्ता', 'intelligence', 'mat'], 'मराठी': ['मराठी', 'marathi'], 'बालमानसशास्त्र': ['बालमानसशास्त्र', 'child development', 'cdp', 'pedagogy'], 'परिसर अभ्यास': ['परिसर अभ्यास', 'environmental studies', 'evs'], 'विज्ञान': ['विज्ञान', 'science'], 'इतिहास': ['इतिहास', 'history'], 'भूगोल': ['भूगोल', 'geography'], 'नागरिकशास्त्र व अर्थशास्त्र': ['नागरिकशास्त्र व अर्थशास्त्र', 'नागरिकशास्त्र', 'civics', 'economics'], 'इतिहास व नागरिकशास्त्र': ['इतिहास व नागरिकशास्त्र', 'इतिहास', 'नागरिकशास्त्र', 'history', 'civics'], 'सामान्य ज्ञान': ['सामान्य ज्ञान', 'general knowledge', 'gk', 'सा. ज्ञान'] };
  const firstLangEn = name => /^English medium/i.test(String(name || ''));
  // an exam with its own pattern (ENGINE.profile, e.g. AISSEE): only its subjects for the medium, in the paper's order
  // (the Marathi-medium course has मराठी and no English, the English-medium course English and no मराठी)
  const profSubs = (cat, lang) => window.ENGINE?.profile?.(cat?.exam)?.subjects?.[lang === 'en' ? 'en' : 'mr'] || null;
  const subsFor = (cat, lang) => { const only = profSubs(cat, lang); return only ? only.map(n => (cat?.subjects || []).find(s => s.subject === n)).filter(s => s && s.lessons.length) : subsFor0(cat, lang); };
  const subsFor0 = (cat, lang) => (cat?.subjects || []).map(s => (s.subject === 'English' && lang !== 'en' ? { ...s, lessons: s.lessons.filter(l => !firstLangEn(l.name)) } : s)).filter(s => s.lessons.length);
  const plain = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  function subjects(E, c) {
    const en = c.lang === 'en', names = SUBN[en ? 'en' : 'mr'];
    return subsFor(E.catalog(c.exam)[0], c.lang).map(s => ({ name: names[s.subject] || s.subject, aliases: ALIAS[s.subject] || [], chapters: s.lessons.map(l => (en ? l.name_en || l.name : l.name)) }));
  }
  const kinds = (E, c) => subsFor(E.catalog(c.exam)[0], c.lang).reduce((n, s) => n + s.lessons.reduce((m, l) => m + (l.kinds?.length || l.types || 0), 0), 0);
  // 🌐 a few text-only questions for the website / ads (the same every build: seeded)
  async function samples(E, c) {
    const out = [];
    for (const s of subsFor(E.catalog(c.exam)[0], c.lang)) {
      const lang = c.lang === 'en' || s.subject === 'English' ? 'en' : 'mr';
      let qs = []; try { qs = await E.make({ exam: c.exam, subject: s.subject, lessons: s.lessons.slice(0, 6).map(l => l.name), count: 30, level: 0, lang, seed: 'site|' + c.key + '|' + s.subject }); } catch { /* next subject */ }
      let n = 0;
      for (const q of qs) {
        if (n >= 4 || q.image || Object.values(q.option_images || {}).some(Boolean)) continue;
        const o = q.options || {}, keys = ['A', 'B', 'C', 'D'];
        const text = plain(q.question), opts = keys.map(k => plain(o[k]));
        if (!text || text.length > 120 || opts.some(t => !t || t.length > 26) || /svg|\$/.test(text + opts.join(''))) continue;
        out.push({ q: text, options: opts, answer: Math.max(0, keys.indexOf(q.answer)), why: plain(q.explanation).replace(/\*\*/g, '').replace(/^Answer:\s*[A-D]\)\s*[^\s]+\s*/i, '').slice(0, 140), subject: SUBN[c.lang === 'en' ? 'en' : 'mr'][s.subject] || s.subject });
        n++;
      }
    }
    return out;
  }
  async function make(E, c) { return { key: c.key, subjects: subjects(E, c), kinds: kinds(E, c), samples: await samples(E, c) }; }
  window.ENGINE_COURSE_DATA = { make, subjects, kinds, samples, subsFor, SUBN, ALIAS };
})();
