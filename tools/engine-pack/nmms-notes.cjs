// nmms-notes.cjs — 8वी NMMS notes (Marathi) for EVERY lesson → content/notes/nmms8/mr/<lesson id>.json
// Built from the engine itself (own content only): the lesson's fact tables (E:\NMMS PAPERS\Data\facts → nmmsData.facts:
// rows, statements, orders, the per-table trick / trap), the PYQ count, and for maths / MAT the kind's own teacher
// explanation (q.teach: idea → method → quick way → trap). notesView adds the solved demos and the PYQ list live.
// node tools/engine-pack/nmms-notes.cjs   then   node tools/engine-pack/notes-compile.cjs   and the notes gate.
process.chdir(require('path').join(__dirname, '../..'));
const { fs, path, ROOT, FILES } = require('./common.cjs');
const OUT = path.join(ROOT, 'content', 'notes', 'nmms8', 'mr');
(async () => {
  const { chromium } = require(path.join(ROOT, 'node_modules/playwright')); const br = await chromium.launch(), pg = await br.newPage();
  await pg.setContent('<!doctype html><meta charset="utf-8"><body></body>'); for (const f of FILES) await pg.addScriptTag({ content: fs.readFileSync(f, 'utf8') });
  const notes = await pg.evaluate(async () => {
    const E = window.ENGINE, S = window.SCH, D = window.SCH_N8_DATA || {}, F = D.facts || {}, PYQ = D.pyq || [];
    const clean = s => String(s == null ? '' : s).replace(/…/g, '').replace(/\|/g, '/').replace(/₹\s?/g, 'रुपये ').replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
    const SAY = { 'Δ': 'त्रिकोण ', '′': ' मिनिटे', '″': ' सेकंद', '●': ' काळे वर्तुळ ', '○': ' पांढरे वर्तुळ ', '◇': ' चौकोन ', '■': ' काळा चौरस ', '□': ' चौरस ', '▲': ' त्रिकोण ', '△': ' त्रिकोण ', '◆': ' काळा चौकोन ', '★': ' तारा ' };
    const speak = s => clean(String(s).replace(/_+( _+)*/g, ' रिकामी जागा ').replace(/[Δ′″●○◇■□▲△◆★]/g, c => SAY[c]));
    const words = s => speak(s).split(' ').slice(0, 16).join(' ');
    const out = {}, cat = E.catalog('nmms8')[0], INFO = Object.fromEntries(S.LESSON_INFO.nmms8.map(l => [l.name, l]));
    for (const sub of cat.subjects) for (const les of sub.lessons) {
      const info = INFO[les.name]; if (!info) continue; const id = info.id;
      const keys = les.kinds.map(k => k.key || k).filter(k => S.T[k]), name = Object.fromEntries(les.kinds.map(k => [k.key || k, k.name]));
      const pyq = PYQ.filter(p => p[0] === id), yrs = [...new Set(pyq.map(p => p[6] && p[6].y).filter(Boolean))].sort();
      const blocks = [], focus = [], traps = [];
      const rel = (F.rel || []).filter(r => r[0] === id), st = (F.st || []).filter(r => r[0] === id), seq = (F.seq || []).filter(r => r[0] === id), ar = (F.ar || []).filter(r => r[0] === id);
      const tips = (F.tips || {})[id] || {};
      if (rel.length || st.length) {
        // ── a fact lesson (science / history / civics / geography) ──
        const cats = [...new Set(rel.map(r => r[1]))];
        const fk = keys.filter(k => /^n8f_|^n8b_/.test(k)), ck = keys.filter(k => !/^n8f_|^n8b_|_pyq$/.test(k));
        for (const c of cats) { const C = (F.cats || {})[c] || {}, n = rel.filter(r => r[1] === c).length;
          focus.push({ stars: n >= 12 ? 3 : n >= 6 ? 2 : 1, topic: clean((C.head || []).join(' → ')), form: 'ओळखा (थेट / उलट), जोड्या', keys: fk.filter(k => /_(what|who|not|match)$/.test(k)) }); }
        if (st.length) focus.push({ stars: 2, topic: 'बरोबर / चुकीचे विधान', form: 'विधाने', keys: fk.filter(k => /_(ok|bad|two|all)$/.test(k)) });
        if (seq.length) focus.push({ stars: 1, topic: 'योग्य क्रम', form: 'क्रम लावा', keys: fk.filter(k => /_order$/.test(k)) });
        if (ck.length) focus.push({ stars: 2, topic: 'आकडेमोड', form: 'उदाहरण सोडवा', keys: ck });
        for (const c of cats) { const C = (F.cats || {})[c] || {}, rows = rel.filter(r => r[1] === c), t = (tips.by || {})[c] || {};
          const say = [t.trick ? words(t.trick) : words(`${rows[0][2]} — ${rows[0][3]}.`)].concat(rows[1] ? [words(`${rows[1][2]} — ${rows[1][3]}.`)] : []);
          const b = [{ t: 'table', title: clean((C.head || ['', '']).join(' → ')), head: (C.head || ['', '']).map(clean).concat(['खूण']), rows: rows.map(r => [clean(r[2]), clean(r[3]), clean(r[4] || '')]) }];
          if (t.trick) b.push({ t: 'trick', items: [['युक्ती', speak(t.trick)]] }); if (t.trap) traps.push(speak(t.trap));
          blocks.push({ t: 'step', title: clean((C.head || [])[0] || les.name) + ' → ' + clean((C.head || [])[1] || ''), goal: `${rows.length} ओळी, पुस्तकातून`, min: Math.min(6, 2 + Math.ceil(rows.length / 6)), say, blocks: b }); }
        if (st.length) { const t = (tips.by || {}).st || {};
          blocks.push({ t: 'step', title: 'बरोबर व चुकीची विधाने', goal: 'एक शब्द बदलला की विधान चुकते', min: Math.min(6, 2 + Math.ceil(st.length / 5)), say: [words(t.trick || 'प्रत्येक विधानात कोण, काय, कधी हा शब्द नीट पाहा. चुकीच्या विधानात नेमका तोच शब्द बदललेला असतो.')],
            blocks: [{ t: 'table', title: 'विधाने', head: ['बरोबर ✓', 'चूक ✗ (सापळा)'], rows: st.map(r => [clean(r[1]), clean(r[2])]) }] });
          if (t.trap) traps.push(speak(t.trap)); }
        if (seq.length) blocks.push({ t: 'step', title: 'योग्य क्रम', goal: 'आधी काय, नंतर काय', min: 2, say: [words(`${clean(seq[0][1])}: ${seq[0][2].map(clean).join(', ')}.`)],
          blocks: [{ t: 'points', title: 'क्रम', items: seq.map(r => `**${clean(r[1])}:** ${r[2].map(clean).join(' → ')}`) }] });
        if (ar.length) blocks.push({ t: 'step', title: 'विधान व कारण', goal: 'कारण बरोबर आहे का व तेच स्पष्टीकरण आहे का', min: 2, say: ['आधी विधान बरोबर का ते पाहा, मग कारण बरोबर का, आणि शेवटी तेच कारण त्या विधानाचे स्पष्टीकरण आहे का.'],
          blocks: [{ t: 'points', title: 'उदाहरणे', items: ar.slice(0, 8).map(r => r.slice(1).filter(x => typeof x === 'string').map(clean).join(' — ')) }] });
        if (tips.trap) traps.push(speak(tips.trap));
      } else {
        // ── maths / MAT lesson: one rule step per own type, from the kind's own teacher explanation ──
        for (const k of keys.filter(k => !/_pyq$/.test(k))) {
          let q = null; try { q = (await E.kindPractice({ exam: 'nmms8', subject: sub.subject, key: k, lang: 'mr', count: 1, level: 1 }))[0]; } catch (e) {}
          const t = (q && q.teach) || {}; focus.push({ stars: pyq.length ? 3 : 2, topic: clean(name[k] || k), form: 'उदाहरण सोडवा', keys: [k] });
          if (!t.idea && !t.easy && !t.trap) continue;
          const b = []; if (t.easy) b.push({ t: 'trick', items: [['सोपी पद्धत', speak(t.easy)]] });
          if (t.tip) b.push({ t: 'points', title: 'परीक्षेत', items: [speak(t.tip)] });
          blocks.push({ t: 'step', title: clean(name[k] || k), goal: 'नियम समजून घ्या', min: 2, say: [words(t.idea || t.easy)], blocks: b, keys: [k] });
          if (t.trap) traps.push(speak(t.trap));
        }
      }
      if (pyq.length) blocks.unshift({ t: 'step', title: 'पेपरमध्ये प्रश्न कसे येतात', goal: `${pyq.length} मूळ प्रश्न, ${yrs.join(', ')}`, min: 2,
        say: [`या धड्यावर NMMS च्या जुन्या पेपरमध्ये ${pyq.length} प्रश्न आले आहेत. शेवटी ते सर्व प्रश्न उकलीसह दिले आहेत.`], blocks: [] });
      if (traps.length) blocks.push({ t: 'trap', title: 'इथे चूक होते', items: [...new Set(traps)].slice(0, 8) });
      out[id] = { id, lesson: les.name, title: les.name, sub: sub.subject, read_min: Math.max(5, blocks.reduce((a, b) => a + (b.min || 0), 0)), paper_q: `पेपरमध्ये सुमारे ${info.share || 1} प्रश्न`, src: 'बालभारती 7वी–8वी (स्वतःचे शब्द); NMMS जुने पेपर 2020–2026', blocks: [{ t: 'focus', title: 'पेपरसाठी कशावर जास्त लक्ष द्यायचे', items: focus.filter(f => f.keys.length) }].concat(blocks) };
    }
    const brk = t => t.split(/(?<=[.?!])\s/).map(x => x.split(' ').length <= 20 ? x : x.replace(/[,;:]\s/g, '. ').replace(/\s[—–-]\s/g, '. ').replace(/\s→\s/g, '. ')).join(' ');
    const deep = (v, k) => Array.isArray(v) ? (k === "keys" ? v : v.map(x => deep(x))) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([a, b]) => [a, ["t", "id", "lesson"].includes(a) ? b : deep(b, a)])) : typeof v === "string" ? brk(speak(v)) : v;
    return deep(out);
  });
  await br.close();
  fs.mkdirSync(OUT, { recursive: true }); const full = new Set();   // notes rewritten in full by hand (E:\NMMS PAPERS\notes_src, full: 1) are never touched
  for (const f of fs.readdirSync(OUT)) { if (JSON.parse(fs.readFileSync(path.join(OUT, f), 'utf8')).full) full.add(f.replace('.json', '')); else fs.unlinkSync(path.join(OUT, f)); }
  for (const [id, n] of Object.entries(notes)) if (!full.has(id)) fs.writeFileSync(path.join(OUT, id + '.json'), JSON.stringify(n, null, 1) + '\n');
  console.log(`nmms8 notes: ${Object.keys(notes).length} lessons → ${OUT}`);
})();
