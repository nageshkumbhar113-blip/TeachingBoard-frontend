// 8वी NMMS GATE — must PASS before a pack is built (build.cjs runs it with --quick). node tools/engine-pack/nmms-gate.cjs [--quick]
// ENGINE_PLAN_N8.md §3. Job J1 (skeleton) checks:
//  1. catalog: nmms8 has the 5 subjects in paper order with every lesson of S.LESSON_INFO.nmms8 (none empty, none lost)
//  2. every lesson × Test 1–4: 20 questions, 4 different options, the answer among them, no repeat
//  3. generator: every lesson 400 questions (quick: 60): 0 bad; distinct count; FEW warns
//  4. papers: full = 180 Q (MAT 90 + SAT 90: 35 / 20 / 15 / 20), paper 1 = MAT 90, paper 2 = SAT 90, 1 mark each
//  5. the checked bank kinds answer from their own rows (the option shown as the answer is the row's key)
const { fs, path, ROOT, FILES } = require('./common.cjs');
const quick = process.argv.includes('--quick');
(async () => {
  const { chromium } = require(path.join(ROOT, 'node_modules/playwright'));
  const br = await chromium.launch(), pg = await br.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(e.message));
  await pg.setContent('<!doctype html><meta charset="utf-8"><body></body>');
  for (const f of FILES) await pg.addScriptTag({ content: fs.readFileSync(f, 'utf8') });
  const r = await pg.evaluate(async quick => {
    const E = window.ENGINE, S = window.SCH, fail = [], warn = [], info = [], EX = 'nmms8';
    const L = S.LESSON_INFO?.[EX], P = E.profile?.(EX); if (!L || !P) return { fail: ['schNmms.js / profile missing'], warn, info };
    const cat = E.catalog(EX)[0], ORDER = ['बुद्धिमत्ता', 'विज्ञान', 'इतिहास व नागरिकशास्त्र', 'भूगोल', 'गणित'];
    // 1
    const subs = (cat?.subjects || []).map(s => s.subject);
    if (subs.join('|') !== ORDER.join('|')) fail.push(`SUBJECTS ${subs.join(', ')}`);
    const inCat = new Set((cat?.subjects || []).flatMap(s => s.lessons.map(l => s.subject + '|' + l.name)));
    for (const l of L) { if (!inCat.has(l.subject + '|' + l.name) && !E.soon(EX, 'mr').some(z => z.id === l.id)) fail.push(`LOST ${l.id}`); if (l.missing.length) warn.push(`KINDS ${l.id}: ${l.missing.join(' ')}`); }
    for (const s of cat?.subjects || []) for (const l of s.lessons) if (!l.kinds.length) fail.push(`EMPTY ${s.subject}/${l.name}`);
    info.push(`catalog ${(cat?.subjects || []).map(s => `${s.subject} ${s.lessons.length}`).join(', ')} · bank rows ${L.reduce((a, l) => a + l.bank, 0)}`);
    // 2
    const checkQ = (q, where) => {
      const o = ['A', 'B', 'C', 'D'].map(k => q.options?.[k]), pics = Object.values(q.option_images || {}).filter(Boolean).length;
      if (pics !== 4 && (new Set(o).size !== 4 || o.some(x => x === '' || x == null))) fail.push(`OPTIONS ${where} ${q.key}: ${String(q.question).slice(0, 60)}`);
      if (!['A', 'B', 'C', 'D'].includes(q.answer) || (pics !== 4 && !q.options[q.answer])) fail.push(`ANSWER ${where} ${q.key}`);
    };
    let tests = 0;
    for (const s of cat?.subjects || []) for (const l of s.lessons) for (const no of [1, 2, 3, 4]) {
      const where = `T${no} ${s.subject}/${l.name}`;
      let qs; try { qs = await E.fixedTest({ exam: EX, subject: s.subject, lesson: l.name, no, lang: 'mr' }); } catch (e) { fail.push(`TEST ${where}: ${e.message}`); continue; }
      tests++; if (qs.length !== 20) fail.push(`TEST ${where}: ${qs.length} questions`);
      if (new Set(qs.map(q => q.id)).size !== qs.length) fail.push(`REPEAT ${where}`);
      qs.forEach(q => checkQ(q, where));
    }
    info.push(`Test 1–4: ${tests} tests made`);
    // 3 + 5
    const N = quick ? 60 : 400, dist = [], bankKey = {};
    for (const [id, rows] of Object.entries(window.SCH_N8_DATA?.bank || {})) for (const [q, o, a] of rows) bankKey[q] = (bankKey[q] || new Set()).add(o[a]);
    for (const s of cat?.subjects || []) for (const l of s.lessons) {
      let qs = []; try { qs = await E.make({ exam: EX, subject: s.subject, lessons: [l.name], count: N, level: 3, lang: 'mr' }); } catch (e) { fail.push(`MAKE ${s.subject}/${l.name}: ${e.message}`); continue; }
      qs.forEach(q => { checkQ(q, `GEN ${l.name}`); if (/^n8b_/.test(q.key) && bankKey[q.question] && !bankKey[q.question].has(q.options[q.answer])) fail.push(`BANKKEY ${l.name}: ${q.question.slice(0, 60)}`); });
      const d = new Set(qs.map(q => q.question + '|' + Object.values(q.options).join('|'))).size;
      dist.push(`${l.name}: ${qs.length}/${N}, ${d} distinct, ${l.kinds.length} kinds`);
      if (qs.length < Math.min(N, 40)) warn.push(`FEW ${s.subject}/${l.name}: ${qs.length} of ${N}`);
    }
    // 4
    const want = { full: [180, 180], 1: [90, 90], 2: [90, 90] };
    for (const w of ['full', 1, 2]) { const pp = E.paperPlan(EX, 'mr', w); if (!pp) { fail.push(`PAPER ${w} missing`); continue; }
      if (pp.total !== want[w][0] || pp.marks !== want[w][1]) fail.push(`PAPER ${w}: ${pp.total} Q / ${pp.marks} marks`);
      info.push(`paper ${w}: ${pp.sections.map(x => `${x.subject} ${x.count}`).join(' + ')} = ${pp.total} Q / ${pp.marks} marks${pp.ready ? '' : ' (not ready)'}`); }
    return { fail, warn, info, dist };
  }, quick);
  await br.close();
  if (errs.length) r.fail.unshift(...errs.slice(0, 3).map(e => `PAGE ${e}`));
  console.log(`NMMS gate ${quick ? '(quick) ' : ''}— ${r.info.join(' | ')}`);
  if (!quick) console.log(r.dist.join('\n'));
  if (r.warn.length) console.log(`warn ${r.warn.length}:\n  ${r.warn.slice(0, 30).join('\n  ')}`);
  if (r.fail.length) { console.log(`FAIL ${r.fail.length}:\n  ${r.fail.slice(0, 40).join('\n  ')}`); process.exit(1); }
  console.log('NMMS gate PASS');
})().catch(e => { console.error('ERROR', e.message); process.exit(1); });
