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
    // J4: own figures carry their drawing data (data-ask); the answer is measured back from the picture itself
    const num = s => { const m = String(s).replace(/,/g, '').replace(/−/g, '-').match(/-?\d+(\.\d+)?/); return m ? +m[0] : NaN; };
    const rayAng = (l, cx, cy) => (Math.atan2(cy - +l.getAttribute('y2'), +l.getAttribute('x2') - cx) * 180 / Math.PI + 360) % 360;
    const arcsOf = (g, cx, cy) => { const rays = [...g.querySelectorAll('line.ray')], by = i => rays.find(l => l.getAttribute('data-r') === i);
      return [...g.querySelectorAll('path.arc')].map(p => ({ v: p.getAttribute('data-v'), k: +p.getAttribute('data-k') || 1, d: ((rayAng(by(p.getAttribute('data-r2')), cx, cy) - rayAng(by(p.getAttribute('data-r1')), cx, cy)) % 360 + 360) % 360 })); };
    const pts = el => el.getAttribute('points').trim().split(/\s+/).map(p => p.split(',').map(Number));
    const pArea = P => Math.abs(P.reduce((s, p, i) => { const r = P[(i + 1) % P.length]; return s + p[0] * r[1] - r[0] * p[1]; }, 0)) / 2;
    const pPer = P => P.reduce((s, p, i) => { const r = P[(i + 1) % P.length]; return s + Math.hypot(r[0] - p[0], r[1] - p[1]); }, 0);
    function figAsk(doc, root, ask, opt) {
      const want = num(opt), cx = +root.getAttribute('data-cx'), cy = +root.getAttribute('data-cy'), sc = +root.getAttribute('data-scale') || 1, mul = +root.getAttribute('data-mul') || 1;
      const close = (got, tol) => (Math.abs(got - want) <= tol ? '' : `drawing says ${+got.toFixed(3)}, answer ${opt}`);
      if (/^(\d*[xy])(\+\d*[xy])*$/.test(ask)) { const arcs = arcsOf(root, cx, cy); let tot = 0;
        for (const tok of ask.split('+')) { const m = tok.match(/^(\d*)([a-z])$/), a = arcs.find(z => z.v === m[2]); if (!a) return `no arc ${tok}`; tot += (m[1] ? +m[1] : 1) * a.d / a.k; } return close(tot, 0.6); }
      if (ask.startsWith('cnt:')) { const kind = ask.slice(4), as = [...root.querySelectorAll('line.ray')].map(l => rayAng(l, cx, cy)); let n = 0;
        for (let i = 0; i < as.length; i++) for (let j = i + 1; j < as.length; j++) { let d = Math.abs(as[i] - as[j]); d = Math.round(Math.min(d, 360 - d)); if (d === 180 || d === 0) continue; if ((kind === 'acute' && d < 90) || (kind === 'right' && d === 90) || (kind === 'obtuse' && d > 90)) n++; }
        return close(n, 0); }
      if (ask.startsWith('sub:')) { const rule = ask.slice(4), hits = [...root.querySelectorAll('g.sub')].filter(g => { const d = arcsOf(g, +g.getAttribute('data-cx'), +g.getAttribute('data-cy'))[0].d; return rule === 'gt180' ? d > 180.5 && d < 359.5 : rule === 'eq270' ? Math.abs(d - 270) < 0.6 : d < 89.5; });
        if (hits.length !== 1) return `${hits.length} figures fit ${rule}`; return hits[0].getAttribute('data-name') === opt ? '' : `drawing says ${hits[0].getAttribute('data-name')}, answer ${opt}`; }
      if (ask === 'perim' || ask === 'area') { const cells = [...root.querySelectorAll('rect.cell')];
        if (cells.length) { const s = +cells[0].getAttribute('width'), g = new Set(cells.map(c => `${Math.round(+c.getAttribute('x') / s * 1000)},${Math.round(+c.getAttribute('y') / s * 1000)}`)); let e = 0;
          for (const c of g) { const [x, y] = c.split(',').map(Number); for (const [dx, dy] of [[1000, 0], [-1000, 0], [0, 1000], [0, -1000]]) if (!g.has(`${x + dx},${y + dy}`)) e++; }
          return close(ask === 'perim' ? e * s / sc : cells.length * (s / sc) ** 2, 0.02); }
        const P = pts(root.querySelector('polygon.shape')); return close(ask === 'perim' ? pPer(P) / sc : pArea(P) / sc / sc, 0.05); }
      if (ask === 'shaded' || ask === 'unshaded') { const A = sel => [...root.querySelectorAll(sel)].reduce((s, e) => s + pArea(pts(e)), 0) / sc / sc, sh = A('polygon.sh') - A('polygon.hole');
        return close((ask === 'shaded' ? sh : A('polygon.shape') - sh) * mul, 0.05 * mul); }
      if (ask === 'r' || ask === 'd' || ask === 'r2') { const c = root.querySelector(ask === 'r2' ? 'circle.small' : 'circle.circ'), r = +c.getAttribute('r') / sc; return close(ask === 'd' ? 2 * r : r, 0.02); }
      if (ask === 'tri') { const P = pts(root.querySelector('polygon.tri')), sd = [0, 1, 2].map(i => Math.hypot(P[(i + 1) % 3][0] - P[i][0], P[(i + 1) % 3][1] - P[i][1])), ang = [0, 1, 2].map(i => { const a = sd[(i + 1) % 3], b = sd[i], c = sd[(i + 2) % 3]; return Math.acos((b * b + c * c - a * a) / (2 * b * c)) * 180 / Math.PI; });
        const eq = (u, w) => Math.abs(u - w) / Math.max(u, w) < 0.01, ne = [eq(sd[0], sd[1]), eq(sd[1], sd[2]), eq(sd[0], sd[2])].filter(Boolean).length, si = ne === 3 ? 0 : ne ? 1 : 2, m = Math.max(...ang), ai = m < 89.5 ? 0 : m < 90.5 ? 1 : 2;
        const W = [['समभुज', 'equilateral'], ['समद्विभुज', 'isosceles'], ['विषमभुज', 'scalene']][si], A2 = [['लघुकोन', 'acute-angled'], ['काटकोन', 'right-angled'], ['विशालकोन', 'obtuse-angled']][ai];
        return (opt.includes(W[0]) || opt.includes(W[1])) && (opt.includes(A2[0]) || opt.includes(A2[1])) ? '' : `drawing says ${W[1]} ${A2[1]}, answer ${opt}`; }
      if (ask === 'sym') { const P = pts(root.querySelector('polygon.sym')), c = [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length], dirs = [];
        P.forEach((p, i) => { const r = P[(i + 1) % P.length]; dirs.push(Math.atan2(p[1] - c[1], p[0] - c[0]), Math.atan2((p[1] + r[1]) / 2 - c[1], (p[0] + r[0]) / 2 - c[0])); });
        const axes = new Set(); for (const t of dirs) { const ux = Math.cos(t), uy = Math.sin(t), refl = p => { const dx = p[0] - c[0], dy = p[1] - c[1], k = dx * ux + dy * uy; return [c[0] + 2 * k * ux - dx, c[1] + 2 * k * uy - dy]; };
          if (P.every(p => { const q2 = refl(p); return P.some(z => Math.hypot(z[0] - q2[0], z[1] - q2[1]) < 0.5); })) axes.add(Math.round((((t * 180 / Math.PI) % 180) + 180) % 180)); }
        const merged = [...axes].sort((a, b) => a - b).filter((a, i, s) => i === 0 || a - s[i - 1] > 1); if (merged.length > 1 && merged[merged.length - 1] - merged[0] > 178) merged.pop();
        return close(merged.length, 0); }
      const bars = [...root.querySelectorAll('rect.bar')]; if (bars.length) { const v = bars.map(b => +b.getAttribute('height') / sc), lab = bars.map(b => b.getAttribute('data-lab'));
        if (ask === 'max' || ask === 'min') { const t = ask === 'max' ? Math.max(...v) : Math.min(...v), i = v.findIndex(z => Math.abs(z - t) < 1e-6); return lab[i] === opt ? '' : `drawing says ${lab[i]}, answer ${opt}`; }
        if (ask.startsWith('diff:')) { const [, i, j] = ask.split(':').map(Number); return close(Math.abs(v[i] - v[j]), 0.01); }
        if (ask === 'sum') return close(v.reduce((a, b) => a + b, 0), 0.01); if (ask === 'avg') return close(v.reduce((a, b) => a + b, 0) / v.length, 0.01);
        if (ask.startsWith('val:')) return close(v[+ask.slice(4)], 0.01); }
      return `unknown data-ask ${ask}`;
    }
    let figN = 0, figAskN = 0; const noPic = {}, withPic = {};
    for (const k of A.FIG || []) for (const lang of ['mr', 'en']) {
      const l = A.LESSONS.find(x => x.keys.includes(k)); if (!l) { fail.push(`FIG ${k}: in no lesson`); continue; }
      const qs = await E.make({ exam: EX, subject: l.subject, only: [k], count: quick ? 20 : 120, level: 3, lang });
      for (const q of qs) {
        if (!q.image) { noPic[k] = (noPic[k] || 0) + 1; continue; }
        const svg = decodeURIComponent(escape(atob(q.image.split(',')[1]))), doc = new DOMParser().parseFromString(svg, 'image/svg+xml'), root = doc.documentElement;
        if (root.nodeName !== 'svg' || doc.querySelector('parsererror')) { fail.push(`FIG ${k} ${lang}: SVG does not parse`); continue; }
        if (+root.getAttribute('width') > 340) fail.push(`FIG ${k} ${lang}: wider than 340`);
        figN++; withPic[k] = 1; const ans = val(q.options[q.answer]);
        const ask = root.getAttribute('data-ask'); if (ask) { const bad = figAsk(doc, root, ask, q.options[q.answer]); if (bad) fail.push(`FIG ${k} ${lang}: ${bad} · ${String(q.question).slice(0, 70)}`); else figAskN++; }
        if (/P show|P हा बिंदू/.test(q.question)) { const x0 = +root.getAttribute('data-x0'), x1 = +root.getAttribute('data-x1'), p = +doc.querySelector('circle.pt').getAttribute('cx');
          if (Math.abs((p - x0) / (x1 - x0) - ans) > 0.02) fail.push(`FIG ${k} ${lang}: drawing says ${((p - x0) / (x1 - x0)).toFixed(3)}, answer ${q.options[q.answer]}`); }
        if (/whole figure|पूर्ण आकृतीचा/.test(q.question)) { const all = doc.querySelectorAll('rect.c').length, sh = doc.querySelectorAll('rect.sh').length, f = /NOT|न रंगवलेला/.test(q.question) ? (all - sh) / all : sh / all;
          if (Math.abs(f - ans) > 1e-9) fail.push(`FIG ${k} ${lang}: drawing ${sh}/${all}, answer ${q.options[q.answer]}`); }
      }
    }
    for (const k of A.FIG || []) if (!withPic[k]) fail.push(`FIG ${k}: never draws a picture`);
    info.push(`own figures: ${figN} pictures checked, ${figAskN} answers measured back from the drawing (${(A.FIG || []).join(', ')})`);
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
