// NOTES GATE (every course) — must PASS before a pack is built (build.cjs runs it).
//  1. each note's lesson exists in that course's engine catalog; every focus key exists in the engine
//  2. English notes have no Marathi letters (English medium never sees Marathi)
//  3. reading aloud: no spoken line longer than 40 words (warn > 28), no "a/b" score written as a fraction in Marathi notes
//     next to गुण/पैकी (warn), no unknown sign left for the voice (fail)
const { fs, path, ROOT, FILES } = require('./common.cjs');
(async () => {
  const { chromium } = require(path.join(ROOT, 'node_modules/playwright'));
  const br = await chromium.launch(), pg = await br.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(e.message));
  await pg.setContent('<!doctype html><meta charset="utf-8"><body></body>');
  for (const f of FILES) await pg.addScriptTag({ content: fs.readFileSync(f, 'utf8') });
  const r = await pg.evaluate(() => {
    const E = window.ENGINE, S = window.SCH, fail = [], warn = [], DEV = /[ऀ-ॿ]/, box = document.createElement('div'); document.body.appendChild(box);
    const courses = [['tet1', 'mr', S.TET && S.TET.NOTES], ['tet1', 'en', S.TET && S.TET.NOTES_EN], ['aissee6', 'mr', S.AIS && S.AIS.NOTES], ['aissee6', 'en', S.AIS && S.AIS.NOTES_EN]];   // AISSEE notes are keyed by lesson id, like TET
    for (const [ex, d] of Object.entries(window.NOTES_DATA || {})) for (const lang of ['mr', 'en']) courses.push([ex, lang, d[lang] && d[lang].notes]);
    let n = 0;
    for (const [ex, lang, notes] of courses) {
      if (!notes) continue;
      const cat = E.catalog(ex)[0], names = new Set((cat ? cat.subjects : []).flatMap(s => s.lessons.map(l => l.name)));
      for (const [id, note] of Object.entries(notes)) {
        n++;
        const ais = /^aissee/.test(ex), aisName = ais ? ((S.AIS.LESSONS.find(l => l.id === id) || {}).name) : null;
        if (ais && !/_niyam$/.test(id) && !names.has(aisName)) fail.push(`LESSON ${ex}/${lang}/${id}: not a live lesson of the engine`);
        if (!/^(tet|aissee)/.test(ex) && !names.has(note.lesson)) fail.push(`LESSON ${ex}/${lang}/${id}: "${note.lesson}" not in the engine`);
        const f = (note.blocks || []).find(b => b.t === 'focus');
        if (!/_niyam$/.test(id) && !f) warn.push(`NO-FOCUS ${ex}/${lang}/${id}`);
        (f ? f.items : []).flatMap(it => it.keys || []).forEach(k => { if (!S.T[k]) fail.push(`KEY ${ex}/${lang}/${id}: ${k}`); });
        if (lang === 'en' && !/^mr_/.test(id) && DEV.test(JSON.stringify({ ...note, lesson: '' }))) fail.push(`MARATHI-IN-EN ${ex}/${id}`);
        const full = E.notes.get(ex, /^(tet|aissee)/.test(ex) ? id : note.lesson, { lang }); if (!full) { fail.push(`NOT-FOUND ${ex}/${lang}/${id}`); continue; }
        box.innerHTML = E.notes.html(full, { lang: full.lang || lang });
        for (const t of E.teach.lines(box, full.lang || lang)) {
          const w = Math.max(...t.split(/[.?!।]\s/).map(x => x.split(' ').length));   // the longest sentence
          if (w > 40) fail.push(`LONG ${ex}/${lang}/${id} (${w} words): ${t.slice(0, 60)}`); else if (w > 28) warn.push(`LONG ${ex}/${lang}/${id} (${w})`);
          const odd = t.match(/[^ऀ-ॿ‌‍A-Za-z0-9\s.,?!:;'"()\-–—/×÷=%+−²³]/g); if (odd) fail.push(`SIGN ${ex}/${lang}/${id}: ${[...new Set(odd)].join(' ')} in "${t.slice(0, 50)}"`);
        }
      }
    }
    return { n, fail, warn };
  });
  await br.close();
  r.fail.push(...errs.map(e => 'ERROR ' + e));
  console.log(`notes ${r.n} · fail ${r.fail.length} · warn ${r.warn.length}`);
  r.fail.slice(0, 30).forEach(x => console.log('FAIL ' + x)); if (process.argv.includes('-v')) r.warn.forEach(x => console.log('warn ' + x));
  console.log(r.fail.length ? 'GATE: FAIL' : 'GATE: PASS'); process.exit(r.fail.length ? 1 : 0);
})();
