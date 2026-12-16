// teaching-demo coverage: per maths/reasoning lesson, how many kinds have a solved demo step (mr notes)
const fs = require('fs'), path = require('path'); const ROOT = 'e:/Teaching Board';
const { FILES } = require(ROOT + '/tools/engine-pack/common.cjs');
(async () => {
  const { chromium } = require(ROOT + '/node_modules/playwright'); const br = await chromium.launch(), pg = await br.newPage();
  await pg.setContent('<!doctype html><meta charset="utf-8"><body></body>');
  await pg.addScriptTag({ content: '(function(){' + FILES.map(f => fs.readFileSync(f, 'utf8')).join('\n;\n') + '\n})();' });
  const r = await pg.evaluate(() => { const E = ENGINE, out = [];
    for (const ex of ['4', '7', 'tet1', 'tet2ms', 'aissee6']) { let kinds = 0, done = 0, les = 0, lesDone = 0;
      for (const s of E.catalog(ex)[0].subjects) { if (!/गणित|बुद्धिमत्ता/.test(s.subject)) continue;
        for (const l of s.lessons) { const n = E.notes.get(ex, l.name, { lang: 'mr' }); const cov = new Set((n?.blocks || []).filter(b => b.t === 'step' && (b.blocks || []).some(x => x.t === 'demo')).flatMap(b => b.keys || []));
          const ks = l.kinds.map(k => k.key || k); kinds += ks.length; const d = ks.filter(k => cov.has(k)).length; done += d; les++; if (d) lesDone++; } }
      out.push(`${ex}: lessons ${les} (with demos ${lesDone}), kinds ${kinds}, demos ${done}`); }
    return out.join('\n'); });
  console.log(r); await br.close();
})();
