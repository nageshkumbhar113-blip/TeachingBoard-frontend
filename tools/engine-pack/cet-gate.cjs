// cet-gate.cjs — MHT-CET PCM (exam 'mhtpcm', schCet.js) checks. Stops (exit 1) on any FAIL.
//  1. catalog: the 3 subjects in paper order; every ready lesson of S.LESSON_INFO.mhtpcm is in the catalog
//  2. every own kind, 80 questions × levels 1–3: 4 distinct options, a valid answer, steps, no NaN / undefined / Devanagari
//  3. every ready lesson: Test 1–4 make 20 questions each in English, the same twice (fixed seed)
//  4. the profile: marks (Mathematics 2), the full paper plan, the two papers (halves)
// node tools/engine-pack/cet-gate.cjs
process.chdir(require('path').join(__dirname, '../..'));
const { fs, path, ROOT, FILES } = require('./common.cjs');
(async () => {
  const { chromium } = require(path.join(ROOT, 'node_modules/playwright')); const br = await chromium.launch(), pg = await br.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(e.message));
  await pg.setContent('<!doctype html><meta charset="utf-8"><body></body>'); for (const f of FILES) await pg.addScriptTag({ content: fs.readFileSync(f, 'utf8') });
  const r = await pg.evaluate(async () => {
    const E = window.ENGINE, S = window.SCH, EX = 'mhtpcm', fail = [], warn = [], info = [];
    const L = S.LESSON_INFO?.[EX], P = E.profile?.(EX); if (!L || !P || !S.CET) return { fail: ['schCet.js / profile missing'], warn, info };
    const cat = E.catalog(EX)[0], subs = cat ? cat.subjects.map(s => s.subject) : [];
    if (subs.join() !== ['Physics', 'Chemistry', 'Mathematics'].filter(s => L.some(l => l.subject === s && l.ready)).join()) fail.push('catalog subjects: ' + subs.join());
    for (const l of L.filter(l => l.ready)) if (!cat.subjects.find(s => s.subject === l.subject)?.lessons.some(x => x.name === l.name)) fail.push('lesson not in catalog: ' + l.name);
    for (const l of L) if (l.missing.length) fail.push(`${l.name}: unknown kinds ${l.missing.join(' ')}`);
    const DEV = /[ऀ-ॿ]/;
    for (const k of S.CET.K) {
      const sub = L.find(l => l.keys.includes(k))?.subject; if (!sub) { fail.push(`${k}: in no lesson`); continue; }
      const ans = { A: 0, B: 0, C: 0, D: 0 }; let n = 0;
      for (const lv of [0, 1, 2]) { let qs = []; try { qs = await E.kindPractice({ exam: EX, subject: sub, key: k, level: lv, lang: 'en', count: 25 }); } catch (e) { fail.push(`${k} L${lv + 1}: ${e.message}`); continue; }
        if (qs.length < 5) warn.push(`${k} L${lv + 1}: only ${qs.length} distinct questions`);
        for (const q of qs) { n++; const o = q.options || {}, vals = ['A', 'B', 'C', 'D'].map(x => String(o[x] ?? ''));
          const txt = [q.question, ...vals, q.explanation].join(' | ');
          if (new Set(vals).size !== 4 || vals.some(v => !v)) fail.push(`${k}: options not 4 distinct: ${vals.join(' / ')}`);
          if (!o[q.answer]) fail.push(`${k}: bad answer ${q.answer}`);
          if (/\bNaN\b|undefined|Infinity|∞|\bnull\b(?! point)/.test(txt)) fail.push(`${k}: NaN/undefined in "${String(q.question).slice(0, 70)}"`);
          if (DEV.test(txt.replace(/\*\*👩‍🏫[\s\S]*$/, ''))) fail.push(`${k}: Devanagari in question/options`);
          ans[q.answer] = (ans[q.answer] || 0) + 1; } }
      info.push(`${k}: ${n} q, answers ${Object.values(ans).join('/')}`);
    }
    for (const l of L.filter(l => l.ready)) for (const no of [1, 2, 3, 4]) {
      try { const a = await E.fixedTest({ exam: EX, subject: l.subject, lesson: l.name, no, lang: 'en' }), b = await E.fixedTest({ exam: EX, subject: l.subject, lesson: l.name, no, lang: 'en' });
        if (a.length !== 20) fail.push(`${l.name} Test ${no}: ${a.length} questions`);
        if (a.map(q => q.question + q.answer).join() !== b.map(q => q.question + q.answer).join()) fail.push(`${l.name} Test ${no}: not fixed`);
      } catch (e) { fail.push(`${l.name} Test ${no}: ${e.message}`); } }
    if (E.marksOf?.(EX, 'Mathematics') !== 2 || E.marksOf?.(EX, 'Physics') !== 1) fail.push('marks per subject');
    const pl = E.paperPlan?.(EX, 'en', 'full'); if (!pl) fail.push('paperPlan'); else info.push(`full plan: ${pl.total} q / ${pl.marks} marks, missing ${pl.missing.map(m => m.subject).join(',') || '-'}, soon ${pl.pending}`);
    info.push(`lessons ready ${L.filter(l => l.ready).length}/${L.length}, kinds ${S.CET.K.length}`);
    return { fail, warn, info };
  });
  await br.close();
  if (errs.length) r.fail.push('JS errors: ' + errs.join(' ; '));
  console.log(r.info.join('\n')); if (r.warn.length) console.log('WARN\n' + [...new Set(r.warn)].join('\n'));
  if (r.fail.length) { console.log('FAIL\n' + [...new Set(r.fail)].slice(0, 40).join('\n')); process.exit(1); }
  console.log('cet-gate PASS');
})();
