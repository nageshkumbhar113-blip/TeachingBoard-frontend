// node kinds.cjs <exam> <lessonRegex> [lang] → every kind of that lesson with one sample question (browser, full engine source)
const fs = require('fs'), path = require('path'); const ROOT = 'e:/Teaching Board';
const { FILES } = require(ROOT + '/tools/engine-pack/common.cjs');
(async () => {
  const [exam, re, lang = 'mr'] = process.argv.slice(2);
  const { chromium } = require(ROOT + '/node_modules/playwright'); const br = await chromium.launch(), pg = await br.newPage();
  await pg.setContent('<!doctype html><meta charset="utf-8"><body></body>');
  await pg.addScriptTag({ content: '(function(){' + FILES.map(f => fs.readFileSync(f, 'utf8')).join('\n;\n') + '\n})();' });
  const out = await pg.evaluate(async ([exam, re, lang]) => { const E = ENGINE, r = [];
    for (const s of E.catalog(exam)[0].subjects) for (const l of s.lessons) { if (!new RegExp(re).test(s.subject + '/' + l.name)) continue;
      r.push('### ' + s.subject + ' / ' + l.name);
      for (const k of l.kinds) { const key = k.key || k; if (E.demo && E.demo.has(key, lang)) continue; let q = null; try { q = (await E.kindPractice({ exam, subject: s.subject, key, lang, count: 1, level: 1 }))[0]; } catch (e) {}
        r.push(`${key} | ${E.kindLabel(exam, s.subject, key, lang)} | ${q ? String(q.question).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 110) + ' → ' + q.answer + ') ' + String(q.options[q.answer]).replace(/<[^>]+>/g, '').slice(0, 30) : '-'}`); } }
    return r.join('\n'); }, [exam, re, lang]);
  console.log(out); await br.close();
})();
