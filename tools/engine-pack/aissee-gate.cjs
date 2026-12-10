// AISSEE Class 6 GATE — must PASS before a pack is built (build.cjs runs it with --quick). node tools/engine-pack/aissee-gate.cjs [--quick]
// ENGINE_PLAN_C6.md §6. Job J1 (skeleton) checks:
//  1. catalog: aissee6 has the 5 subjects (मराठी, English, गणित, बुद्धिमत्ता, सामान्य ज्ञान), every one of the 55 lessons
//     is either in the catalog (with kinds) or listed by ENGINE.soon as "लवकरच" — never an empty lesson
//  2. courses: the mr course has मराठी and no English, the en course English and no मराठी (ENGINE.profile)
//  3. every ready lesson × its media × Test 1–4: 20 questions, 4 different options, the answer among them
//  4. generator: every ready lesson × its media, 400 questions (quick: 60): 0 bad; distinct count reported
//  5. English medium: no Devanagari anywhere (questions, options, explanations), notes included
//  6. papers: the full mock = 125 Q / 300 marks / 150 min on the profile; the ready sections build with their marks;
//     the two halves add up to the full paper
//  7. notes (when they come, J2+): every note of a ready lesson has focus keys that exist, ⚡ and trap; en notes no Marathi
const { fs, path, ROOT, FILES } = require('./common.cjs');
const quick = process.argv.includes('--quick');
(async () => {
  const { chromium } = require(path.join(ROOT, 'node_modules/playwright'));
  const br = await chromium.launch(), pg = await br.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(e.message));
  await pg.setContent('<!doctype html><meta charset="utf-8"><body></body>');
  for (const f of FILES) await pg.addScriptTag({ content: fs.readFileSync(f, 'utf8') });
  const r = await pg.evaluate(async quick => {
    const E = window.ENGINE, S = window.SCH, A = S.AIS, fail = [], warn = [], info = [], DEV = /[ऀ-ॿ]/, EX = 'aissee6';
    if (!A || !E.profile) return { fail: ['schAissee.js / ENGINE.profile missing'], warn, info };
    const P = E.profile(EX), cat = E.catalog(EX)[0];
    // 1
    const WANT = { 'मराठी': 9, 'English': 9, 'गणित': 21, 'बुद्धिमत्ता': 12, 'सामान्य ज्ञान': 13 };
    for (const [sub, n] of Object.entries(WANT)) { const got = A.LESSONS.filter(l => l.subject === sub).length; if (got !== n) fail.push(`LESSONS ${sub}: ${got} ≠ ${n}`); }
    const inCat = new Set((cat?.subjects || []).flatMap(s => s.lessons.map(l => s.subject + '|' + l.name)));
    const soonAll = [...E.soon(EX, 'mr'), ...E.soon(EX, 'en')].map(l => l.subject + '|' + l.name);
    for (const l of A.LESSONS) { const k = l.subject + '|' + l.name, c = inCat.has(k), s = soonAll.includes(k);
      if (l.ready !== c) fail.push(`CATALOG ${l.id}: ready ${l.ready} but in catalog ${c}`);
      if (!c && !s) fail.push(`LOST ${l.id}: neither in the catalog nor "लवकरच"`);
      if (c && s) fail.push(`BOTH ${l.id}: in the catalog and "लवकरच"`);
      if (l.missing.length) warn.push(`KINDS ${l.id}: not in the engine / no English: ${l.missing.join(' ')}`); }
    for (const s of cat?.subjects || []) for (const l of s.lessons) if (!l.kinds.length) fail.push(`EMPTY ${s.subject}/${l.name}`);
    info.push(`catalog ${(cat?.subjects || []).map(s => `${s.subject} ${s.lessons.length}`).join(', ')} · लवकरच mr ${E.soon(EX, 'mr').length}, en ${E.soon(EX, 'en').length}`);
    // 2
    if (P.subjects.mr.includes('English') || !P.subjects.mr.includes('मराठी')) fail.push('COURSE mr: must have मराठी and no English');
    if (P.subjects.en.includes('मराठी') || !P.subjects.en.includes('English')) fail.push('COURSE en: must have English and no मराठी');
    const mediaOf = sub => (P.subjects.mr.includes(sub) ? ['mr'] : []).concat(P.subjects.en.includes(sub) ? ['en'] : []);
    // 3 + 5
    let tests = 0;
    const checkQ = (q, where, lang) => {
      const o = ['A', 'B', 'C', 'D'].map(k => q.options?.[k]), pics = Object.values(q.option_images || {}).filter(Boolean).length;
      if (pics !== 4 && (new Set(o).size !== 4 || o.some(x => x === '' || x == null))) fail.push(`OPTIONS ${where} ${q.key}: ${String(q.question).slice(0, 60)}`);
      if (!['A', 'B', 'C', 'D'].includes(q.answer) || (pics !== 4 && !q.options[q.answer])) fail.push(`ANSWER ${where} ${q.key}`);
      if (lang === 'en' && DEV.test(String(q.question) + o.join('') + String(q.explanation || '') + (q.steps || []).join(''))) fail.push(`MARATHI-IN-EN ${where} ${q.key}: ${String(q.question).slice(0, 60)}`);
    };
    for (const s of cat?.subjects || []) for (const l of s.lessons) for (const lang of mediaOf(s.subject)) for (const no of [1, 2, 3, 4]) {
      const where = `T${no} ${lang} ${s.subject}/${l.name}`;
      let qs; try { qs = await E.fixedTest({ exam: EX, subject: s.subject, lesson: l.name, no, lang }); } catch (e) { fail.push(`TEST ${where}: ${e.message}`); continue; }
      tests++; if (qs.length !== 20) fail.push(`TEST ${where}: ${qs.length} questions`);
      if (new Set(qs.map(q => q.id)).size !== qs.length) fail.push(`REPEAT ${where}`);
      qs.forEach(q => checkQ(q, where, lang));
    }
    info.push(`Test 1–4: ${tests} tests made`);
    // 4
    const N = quick ? 60 : 400, dist = [];
    for (const s of cat?.subjects || []) for (const l of s.lessons) for (const lang of mediaOf(s.subject)) {
      let qs = []; try { qs = await E.make({ exam: EX, subject: s.subject, lessons: [l.name], count: N, level: 3, lang }); } catch (e) { fail.push(`MAKE ${lang} ${s.subject}/${l.name}: ${e.message}`); continue; }
      qs.forEach(q => checkQ(q, `GEN ${lang} ${l.name}`, lang));
      const d = new Set(qs.map(q => q.question + '|' + Object.values(q.options).join('|'))).size;
      dist.push(`${lang} ${l.name}: ${qs.length}/${N}, ${d} distinct, ${l.kinds.length} kinds`);
      if (qs.length < Math.min(N, 40)) warn.push(`FEW ${lang} ${s.subject}/${l.name}: ${qs.length} of ${N}`);
    }
    // 9. own figures (J2+): the SVG is phone width (≤ 340) and parses, and the answer is recomputed from the drawing itself
    const val = s => { const m = String(s).trim().match(/^(\d+)(?: (\d+)\/(\d+)|\/(\d+))?$/); if (!m) return NaN; return m[3] ? +m[1] + m[2] / m[3] : m[4] ? m[1] / m[4] : +m[1]; };
    let figN = 0;
    for (const k of A.FIG || []) for (const lang of ['mr', 'en']) {
      const l = A.LESSONS.find(x => x.keys.includes(k)); if (!l) { fail.push(`FIG ${k}: in no lesson`); continue; }
      const qs = await E.make({ exam: EX, subject: l.subject, only: [k], count: quick ? 20 : 120, level: 3, lang });
      for (const q of qs) {
        if (!q.image) { fail.push(`FIG ${k} ${lang}: no picture`); continue; }
        const svg = decodeURIComponent(escape(atob(q.image.split(',')[1]))), doc = new DOMParser().parseFromString(svg, 'image/svg+xml'), root = doc.documentElement;
        if (root.nodeName !== 'svg' || doc.querySelector('parsererror')) { fail.push(`FIG ${k} ${lang}: SVG does not parse`); continue; }
        if (+root.getAttribute('width') > 340) fail.push(`FIG ${k} ${lang}: wider than 340`);
        figN++; const ans = val(q.options[q.answer]);
        if (/P show|P हा बिंदू/.test(q.question)) { const x0 = +root.getAttribute('data-x0'), x1 = +root.getAttribute('data-x1'), p = +doc.querySelector('circle.pt').getAttribute('cx');
          if (Math.abs((p - x0) / (x1 - x0) - ans) > 0.02) fail.push(`FIG ${k} ${lang}: drawing says ${((p - x0) / (x1 - x0)).toFixed(3)}, answer ${q.options[q.answer]}`); }
        if (/whole figure|पूर्ण आकृतीचा/.test(q.question)) { const all = doc.querySelectorAll('rect.c').length, sh = doc.querySelectorAll('rect.sh').length, f = /NOT|न रंगवलेला/.test(q.question) ? (all - sh) / all : sh / all;
          if (Math.abs(f - ans) > 1e-9) fail.push(`FIG ${k} ${lang}: drawing ${sh}/${all}, answer ${q.options[q.answer]}`); }
      }
    }
    info.push(`own figures: ${figN} pictures checked (${(A.FIG || []).join(', ')})`);
    // variety rule: every ready lesson ≥ 6 kinds
    for (const s of cat?.subjects || []) for (const l of s.lessons) if (l.kinds.length < 6) warn.push(`VARIETY ${s.subject}/${l.name}: ${l.kinds.length} kinds (< 6)`);
    // 6
    const fullQ = P.full.reduce((a, x) => a + x.count, 0), fullM = P.full.reduce((a, x) => a + x.count * E.marksOf(EX, x.subject === '$lang' ? 'मराठी' : x.subject), 0);
    if (fullQ !== 125 || fullM !== 300 || P.time !== 150) fail.push(`PROFILE full mock ${fullQ} Q / ${fullM} marks / ${P.time} min ≠ 125 / 300 / 150`);
    const halves = P.halves[0].map((n, i) => n + P.halves[1][i]); if (halves.join() !== P.full.map(x => x.count).join()) fail.push(`PROFILE halves ${halves} ≠ full`);
    for (const lang of ['mr', 'en']) {
      const plan = E.paperPlan(EX, lang, 'full'), qs = await E.paper({ exam: EX, lang, level: 3, parts: plan.parts, seed: 'gate|' + lang });
      const marks = qs.reduce((a, q) => a + E.marksOf(EX, q.subject), 0), want = plan.sections.reduce((a, x) => a + x.count * x.marks, 0);
      if (qs.length !== plan.total || marks !== want) fail.push(`PAPER ${lang}: ${qs.length} Q / ${marks} marks ≠ plan ${plan.total} / ${want}`);
      if (plan.ready && (qs.length !== 125 || marks !== 300)) fail.push(`PAPER ${lang}: full mock ${qs.length} / ${marks} ≠ 125 / 300`);
      const order = [...new Set(qs.map(q => q.subject))].join(' → ');
      if (order !== plan.sections.map(x => x.subject).join(' → ')) fail.push(`PAPER ${lang} order ${order}`);
      qs.forEach(q => checkQ(q, `PAPER ${lang}`, lang));
      info.push(`full mock ${lang}: profile 125 Q / 300 marks / 150 min · now ${qs.length} Q / ${marks} marks (${order})${plan.missing.length ? ` · waiting: ${plan.missing.map(m => `${m.subject} ${m.count}`).join(', ')}` : ''}`);
      for (const w of [1, 2]) { const h = E.paperPlan(EX, lang, w); info.push(`half ${w} ${lang}: ${h.total} Q / ${h.marks} marks`); }
    }
    // 7
    for (const [lang, notes] of [['mr', A.NOTES], ['en', A.NOTES_EN]]) for (const [id, n] of Object.entries(notes || {})) {
      const bl = n.blocks || [], niyam = /niyam/.test(id), fo = bl.find(b => b.t === 'focus');
      if (!niyam && !fo) fail.push(`NOTES ${lang} no focus: ${id}`);
      (fo?.items || []).forEach(it => (it.keys || []).forEach(k => { if (!S.T[k] && !k.startsWith('f:')) fail.push(`NOTES ${lang} key ${id}: ${k}`); }));
      if (!niyam && !bl.some(b => b.quick)) warn.push(`NOTES ${lang} no ⚡ step: ${id}`);
      if (!niyam && !bl.some(b => b.t === 'trap')) warn.push(`NOTES ${lang} no trap: ${id}`);
      if (lang === 'en' && DEV.test(JSON.stringify(n))) fail.push(`NOTES en has Marathi: ${id}`);
    }
    info.push(`notes mr ${Object.keys(A.NOTES || {}).length}, en ${Object.keys(A.NOTES_EN || {}).length}`);
    return { fail: [...new Set(fail)], warn, info, dist };
  }, quick);
  await br.close();
  if (errs.length) r.fail.push(...errs.map(e => 'PAGE ' + e));
  r.info.forEach(x => console.log(x));
  if (process.argv.includes('--dist')) (r.dist || []).forEach(x => console.log('  ' + x));
  r.warn.slice(0, 40).forEach(w => console.log('warn', w));
  r.fail.slice(0, 60).forEach(f => console.log('FAIL', f));
  console.log(`GATE: ${r.fail.length ? 'FAIL' : 'PASS'} (${r.fail.length} fail, ${r.warn.length} warn)`);
  process.exit(r.fail.length ? 1 : 0);
})();
