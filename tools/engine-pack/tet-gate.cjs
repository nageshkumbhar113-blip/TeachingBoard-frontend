// TET ACCURACY GATE — must PASS before a pack is built (build.cjs runs it). node tools/engine-pack/tet-gate.cjs [--quick]
//  1. every subject × lesson × mr/en × level 0/3: 4 different options, the answer among them, no Marathi in English
//  2. fact tables: a "right" shared by two "lefts" is reported (the forms skip such wrong options, but the data should say why)
//  3. texts: no 'मराठी|English' string with a second '|' (it would show half a sentence)
//  4. PYQ: 4 different options, key 0–3, solving steps clean
//  5. notes (SCH_TET_DATA.notes): focus block present, every focus key exists in the engine, a ⚡ quick step present
//  6. maths kinds: 300 questions each, every one with a valid answer (crash / empty = fail)
const { fs, path, ROOT, FILES } = require('./common.cjs');
const quick = process.argv.includes('--quick');
(async () => {
  const { chromium } = require(path.join(ROOT, 'node_modules/playwright'));
  const br = await chromium.launch(), pg = await br.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(e.message));
  await pg.setContent('<!doctype html><meta charset="utf-8"><body></body>');
  for (const f of FILES) await pg.addScriptTag({ content: fs.readFileSync(f, 'utf8') });
  const r = await pg.evaluate(async quick => {
    const E = window.ENGINE, S = window.SCH, T = S.TET, fail = [], warn = [], DEV = /[ऀ-ॿ]/;
    const cat = E.catalog('tet1')[0], CATS = ['tet1', 'tet2ms', 'tet2ss'].map(e => E.catalog(e)[0]).filter(Boolean);   // पेपर 2: मराठी, English, बालमानसशास्त्र = पेपर 1 चेच
    // 1
    for (const C of CATS) for (const s of C.subjects.filter(s => C.exam === 'tet1' || !['मराठी', 'English', 'बालमानसशास्त्र'].includes(s.subject))) for (const les of s.lessons) for (const lang of ['mr', 'en']) for (const level of quick ? [3] : [0, 3]) {
      let qs = []; try { qs = await E.make({ exam: C.exam, subject: s.subject, lessons: [les.name], count: quick ? 15 : 30, level, lang }); } catch (e) { fail.push(`MAKE ${C.exam} ${s.subject}/${les.name}/${lang}: ${e.message}`); continue; }
      if (!qs.length) fail.push(`EMPTY ${s.subject}/${les.name}/${lang}`);
      for (const q of qs) { const o = Object.values(q.options || {}); if (q.image || o.every(x => x === '')) continue;   // picture options (schFig) are checked by their own audit
        if (o.length !== 4 || new Set(o).size !== 4 || !q.options[q.answer]) fail.push(`OPTIONS ${q.key}: ${q.question.slice(0, 70)}`);
        if (lang === 'en' && q.lang !== 'mr' && DEV.test(q.question + o.join(''))) fail.push(`MARATHI-IN-EN ${q.key}: ${q.question.slice(0, 70)}`); }
    }
    // 2
    const byCat = {}; T.REL.forEach(([l, c, a, b]) => { const k = `${l}/${c}`; (byCat[k] ||= {})[b] = (byCat[k][b] || new Set()).add(a); });
    for (const [k, m] of Object.entries(byCat)) for (const [b, ls] of Object.entries(m)) if (ls.size > 1) warn.push(`SHARED ${k}: "${b.split('|')[0]}" ← ${[...ls].map(x => x.split('|')[0]).join(', ')}`);
    // 3
    const chk = (s, where) => { if (typeof s === 'string' && (s.match(/\|/g) || []).length > 1) fail.push(`PIPES ${where}: ${s.slice(0, 80)}`); };
    T.REL.forEach(r => { chk(r[2], r[0]); chk(r[3], r[0]); }); T.TF.forEach(t => [t[1], ...t[2], ...t[3]].forEach(x => chk(x, t[0])));
    // 3b. every TET wrong statement (TF bad) has its correction in TF_FIX ('मराठी|English' like the statement; English half without Marathi) — the teacher says WHY
    const FX = T.TF_FIX || {};
    T.TF.filter(t => !/^a6/.test(t[0])).forEach(t => t[3].forEach(b => { const v = FX[String(b).split('|')[0]];
      if (!v) { fail.push(`TF_FIX missing ${t[0]}: ${String(b).slice(0, 70)}`); return; } chk(v, t[0]);
      if (String(b).includes('|') !== v.includes('|')) fail.push(`TF_FIX languages ${t[0]}: ${v.slice(0, 70)}`);
      if (v.includes('|') && DEV.test(v.split('|')[1])) fail.push(`TF_FIX MARATHI-IN-EN ${t[0]}: ${v.slice(0, 70)}`); }));
    // 4
    T.PYQ.forEach(p => { if (new Set(p[3]).size !== 4 || !(p[4] >= 0 && p[4] <= 3)) fail.push(`PYQ ${p[1]}`); (p[6] || []).forEach(x => chk(x, p[1])); });
    // 5
    const allKeys = new Set(CATS.flatMap(c => c.subjects).flatMap(s => s.lessons.flatMap(l => l.kinds.map(k => k.key || k))));
    Object.values(S.TET.NOTES).forEach(n => { const bl = n.blocks || [];
      const fo = bl.find(b => b.t === 'focus'); if (!fo && !/niyam/.test(n.lesson)) fail.push(`NOTES no focus: ${n.lesson}`);
      (fo?.items || []).forEach(it => (it.keys || []).forEach(k => { if (!allKeys.has(k) && !S.T[k]) fail.push(`NOTES key ${n.lesson}: ${k}`); }));
      if (!bl.some(b => b.quick) && !/niyam/.test(n.lesson)) warn.push(`NOTES no ⚡ step: ${n.lesson}`); if (!bl.some(b => b.t === 'trap') && !/niyam/.test(n.lesson)) warn.push(`NOTES no trap: ${n.lesson}`); });
    // 6
    for (const k of Object.keys(S.T).filter(k => /^(ga|g2)_/.test(k))) { let ok = 0; for (let i = 0; i < (quick ? 60 : 300); i++) { let q; try { q = S.T[k].gen(S.tools(7 + i * 104729), 2); } catch (e) { fail.push(`CRASH ${k}: ${e.message}`); break; } if (q) { ok++; if (!q.options[q.answer]) fail.push(`NOANS ${k}`); } } if (!ok) fail.push(`NEVER ${k}`); }
    return { fail: [...new Set(fail)], warn, notes: Object.keys(S.TET.NOTES).length, data: S.TET.DATA_V };
  }, quick);
  await br.close();
  if (errs.length) r.fail.push(...errs.map(e => 'PAGE ' + e));
  console.log(`tetData ${r.data || '—'} · notes ${r.notes}`);
  r.warn.slice(0, 40).forEach(w => console.log('warn', w)); if (r.warn.length > 40) console.log(`… ${r.warn.length - 40} more warnings`);
  r.fail.slice(0, 60).forEach(f => console.log('FAIL', f));
  console.log(`GATE: ${r.fail.length ? 'FAIL' : 'PASS'} (${r.fail.length} fail, ${r.warn.length} warn)`);
  process.exit(r.fail.length ? 1 : 0);
})();
