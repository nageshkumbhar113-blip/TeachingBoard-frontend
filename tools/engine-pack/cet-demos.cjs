// cet-demos.cjs — one solved teaching demo for every MHT-CET kind (2026-12-23), made from the kind's own generator
// (a real question of that kind with its worked steps) and its teacher (idea, quick way, trap, paper tip).
// Writes content/demos/en/<kind>.json (English only — MHT-CET is an English-medium course). Run: node tools/engine-pack/cet-demos.cjs
// A kind that already has a demo file is left alone (--again: only the hand-written ones).
process.chdir(require('path').join(__dirname, '../..'));
const { fs, path, ROOT, FILES } = require('./common.cjs');
(async () => {
  const { chromium } = require(path.join(ROOT, 'node_modules/playwright')); const br = await chromium.launch(), pg = await br.newPage();
  await pg.setContent('<meta charset="utf-8">'); for (const f of FILES) await pg.addScriptTag({ content: fs.readFileSync(f, 'utf8') });
  const rows = await pg.evaluate(async () => {
    const S = window.SCH, E = window.ENGINE, out = [];
    for (const k of S.CET.K) {
      const pcm = S.LESSON_INFO.mhtpcm.find(l => l.keys.includes(k)), les = pcm || (S.LESSON_INFO.mhtpcb || []).find(l => l.keys.includes(k)); if (!les) continue;   // cb_… = Biology (PCB)
      const qs = await E.kindPractice({ exam: pcm ? 'mhtpcm' : 'mhtpcb', subject: les.subject, key: k, level: 1, lang: 'en', count: pcm ? 6 : 14 });
      // the clearest example: a worked (numeric) one with the most steps, not a statement list
      const q = qs.filter(x => !/^Which of these statements/.test(x.question)).sort((a, b) => (String(b.explanation).match(/^\d+\./gm) || []).length - (String(a.explanation).match(/^\d+\./gm) || []).length)[0] || qs[0];
      if (!q) continue;
      const stepsOf = q => String(q.explanation || '').split('\n').map(x => x.trim()).filter(x => /^\d+\.\s/.test(x)).map(x => x.replace(/^\d+\.\s*/, '').replace(/\*\*/g, ''));
      // Biology: facts, so three different examples of the form
      const more = pcm ? [] : qs.filter((x, i) => x !== q && x.question !== q.question && !/^Which of these statements/.test(x.question) && stepsOf(x).length && qs.findIndex(y => y.question === x.question) === i).slice(0, 2).map(x => ({ q: x.question, opts: x.options, ans: x.answer, steps: stepsOf(x) }));
      const steps = String(q.explanation || '').split('\n').map(x => x.trim()).filter(x => /^\d+\.\s/.test(x)).map(x => x.replace(/^\d+\.\s*/, '').replace(/\*\*/g, ''));
      const t = S.CET.TEACH[k] ? S.CET.TEACH[k]() : {};
      out.push({ k, name: S.T[k].name, q: q.question, opts: q.options, ans: q.answer, steps, t, more });
    }
    return out;
  });
  await br.close();
  const dir = path.join(ROOT, 'content', 'demos', 'en'); let n = 0, kept = 0;
  for (const r of rows) {
    const f = path.join(dir, r.k + '.json');
    if (fs.existsSync(f) && (!process.argv.includes('--again') || !JSON.parse(fs.readFileSync(f, 'utf8')).auto)) { kept++; continue; }   // --again makes the auto ones anew
    const board = r.steps.length ? r.steps : ['Read the question and pick the rule.'];
    const demo = {
      title: 'Solved example',
      q: r.q, opts: r.opts,
      steps: [
        ...(r.t.idea ? [{ h: 'Understand first', board: [r.t.idea], again: r.t.easy || undefined }] : []),
        ...board.map((b, i) => ({ h: board.length > 1 ? `Step ${i + 1}` : 'Solve', board: [b] })),
      ],
      answer: `So the right answer is ${r.ans}, ${r.opts[r.ans]}.`,
      ...(r.t.trap ? { trap: r.t.trap } : {}), ...(r.t.tip ? { tip: r.t.tip } : {}),
    };
    fs.writeFileSync(f, JSON.stringify({ kind: r.k, auto: 1, items: [{ title: r.name, goal: r.t.easy || r.t.idea || '', demo }, ...r.more.map((m, i) => ({ title: `Solved example ${i + 2}`, goal: r.t.easy || r.t.idea || '', demo: { title: `Solved example ${i + 2}`, q: m.q, opts: m.opts, steps: m.steps.map((b, n) => ({ h: m.steps.length > 1 ? `Step ${n + 1}` : 'Solve', board: [b] })), answer: `So the right answer is ${m.ans}, ${m.opts[m.ans]}.`, ...(r.t.trap ? { trap: r.t.trap } : {}) } }))] }, null, 1) + '\n'); n++;
  }
  console.log(`MHT-CET demos: ${n} written, ${kept} hand-written kept, ${rows.length} kinds`);
})();
