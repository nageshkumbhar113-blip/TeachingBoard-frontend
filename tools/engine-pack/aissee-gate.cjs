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
//  9. J7 मराठी: synonym / antonym / prefix / pair / one-word / group-word / young-one / sound / spelling / plural / gender /
//     rhyme / idiom / proverb / word-kind questions read back against their banks; every उतारा 5+ questions and 5 statements (3 true)
// 10. J8 GK (a6g_*): every row has a source and both languages, no Devanagari in English; inside one table no two strings
//     show the same text; every who / what / not / "all" question read back against its table has exactly one right option,
//     and it is the key; the J9 lessons stay "लवकरच" and the full mock waits for them (paperPlan pending)
//  8. J6 English: word / collective / simile / spelling / prefix / one-word questions read back against their banks (exactly one right option),
//     one meaning per word, one meaning per idiom, every passage with 5+ questions and 4 true / false statements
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
    const J5K = ['a6_rotAn', 'a6_sideAn', 'a6_figSer', 'a6_grid3', 'a6_starCount', 'a6_numTree', 'a6_numGrid', 'a6_mirrorFig', 'a6_mirrorText', 'a6_embed', 'a6_oddFig', 'a6_triCount', 'a6_sqCount', 'a6_dice2', 'a6_vennPick', 'a6_halfPie', 'a6_fold'];
    let figN = 0, figAskN = 0; const noPic = {}, withPic = {};
    for (const k of (A.FIG || []).filter(x => !J5K.includes(x))) for (const lang of ['mr', 'en']) {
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
    for (const k of (A.FIG || []).filter(x => !J5K.includes(x))) if (!withPic[k]) fail.push(`FIG ${k}: never draws a picture`);
    info.push(`own figures: ${figN} pictures checked, ${figAskN} answers measured back from the drawing (${(A.FIG || []).join(', ')})`);
    // ═════ J5: Intelligence figures — the answer is measured back from the question picture AND the option pictures ═════
    const pSvg = u => { const t = decodeURIComponent(escape(atob(u.split(',')[1]))), d = new DOMParser().parseFromString(t, 'image/svg+xml'); return d.querySelector('parsererror') ? null : d.documentElement; };
    const nrm = d => ((Math.round(d) % 360) + 360) % 360, ang = (cx, cy, x, y) => nrm(Math.atan2(cy - y, x - cx) * 180 / Math.PI);
    const angG = g => { const cx = +g.getAttribute('data-cx'), cy = +g.getAttribute('data-cy'), l = g.querySelector('line.arw'); if (l) return ang(cx, cy, +l.getAttribute('x2'), +l.getAttribute('y2'));
      const m = g.querySelector('circle.mk'); if (m) return ang(cx, cy, +m.getAttribute('cx'), +m.getAttribute('cy'));
      const p = g.querySelector('path.sec'); if (p) { const n = p.getAttribute('d').match(/-?[\d.]+/g).map(Number), a1 = ang(cx, cy, n[2], n[3]), a2 = ang(cx, cy, n[9], n[10]); return nrm(a1 + (((a2 - a1) % 360) + 360) % 360 / 2); } return NaN; };
    const one = (vals, ok, ansI) => { const hit = vals.map((v, i) => (ok(v) ? i : -1)).filter(i => i >= 0); return hit.length !== 1 ? `${hit.length} options fit the drawing` : hit[0] !== ansI ? `drawing says option ${'ABCD'[hit[0]]}, key ${'ABCD'[ansI]}` : ''; };
    const NR3g = [(a, b, c) => a + b + c, (a, b, c) => a * b + c, (a, b, c) => a * b - c, (a, b, c) => (a + b) * c, (a, b, c) => a * b * c, (a, b, c) => (b + c) * a, (a, b, c) => b * c - a, (a, b, c) => a + b * c];
    const NR2g = [(l, r) => l + r, (l, r) => l * r, (l, r) => l * r + 1, (l, r) => (l + r) * 2, (l, r) => l * l + r, (l, r) => l * r - l, (l, r) => l * l + r * r];
    const cellsOf = (g, s) => { const cs = [...g.querySelectorAll('rect.cell')].map(c => [Math.round(+c.getAttribute('x') / s), Math.round(+c.getAttribute('y') / s)]), d = g.querySelector('circle.dot'); return [cs, [Math.floor(+d.getAttribute('cx') / s), Math.floor(+d.getAttribute('cy') / s)]]; };
    const ckey = (cs, d) => { const all = [...cs, d], mx = Math.min(...all.map(c => c[0])), my = Math.min(...all.map(c => c[1])); return cs.map(([x, y]) => `${x - mx},${y - my}`).sort().join(' ') + '|' + (d[0] - mx) + ',' + (d[1] - my); };
    const ROT = [p => p, ([x, y]) => [-y, x], ([x, y]) => [-x, -y], ([x, y]) => [y, -x]];
    const sgOf = g => { const s = +g.getAttribute('data-s'), ox = +g.getAttribute('data-ox'), oy = +g.getAttribute('data-oy'); return [...g.querySelectorAll('line.sg')].map(l => [[(+l.getAttribute('x1') - ox) / s, (+l.getAttribute('y1') - oy) / s], [(+l.getAttribute('x2') - ox) / s, (+l.getAttribute('y2') - oy) / s]].map(p => p.map(v => Math.round(v * 1000) / 1000))); };
    const sk = (a, b) => [a, b].map(z => z.join(',')).sort().join('|');
    function countLines(segs) {   // own count: every triangle and square whose sides lie on drawn lines
      const E2 = 2e-3, E3 = 1e-2, N = [], add = p => { let k = N.findIndex(q => Math.abs(q[0] - p[0]) < E2 && Math.abs(q[1] - p[1]) < E2); if (k < 0) { N.push(p); k = N.length - 1; } return k; };
      segs.forEach(([a, b]) => { add(a); add(b); });
      segs.forEach((s1, i) => segs.slice(i + 1).forEach(s2 => { const [[x1, y1], [x2, y2]] = s1, [[x3, y3], [x4, y4]] = s2, d = (x2 - x1) * (y4 - y3) - (y2 - y1) * (x4 - x3); if (Math.abs(d) < 1e-9) return;
        const t = ((x3 - x1) * (y4 - y3) - (y3 - y1) * (x4 - x3)) / d, u = ((x3 - x1) * (y2 - y1) - (y3 - y1) * (x2 - x1)) / d; if (t >= -1e-9 && t <= 1 + 1e-9 && u >= -1e-9 && u <= 1 + 1e-9) add([x1 + t * (x2 - x1), y1 + t * (y2 - y1)]); }));
      const on = (p, [a, b]) => Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) < E3 && p[0] >= Math.min(a[0], b[0]) - E2 && p[0] <= Math.max(a[0], b[0]) + E2 && p[1] >= Math.min(a[1], b[1]) - E2 && p[1] <= Math.max(a[1], b[1]) + E2;
      const con = (i, j) => segs.some(s => on(N[i], s) && on(N[j], s)), n = N.length; let tri = 0, sq = 0;
      for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) { const cr = (N[b][0] - N[a][0]) * (N[c][1] - N[a][1]) - (N[b][1] - N[a][1]) * (N[c][0] - N[a][0]); if (Math.abs(cr) > E3 && con(a, b) && con(a, c) && con(b, c)) tri++; }
      const at = p => N.findIndex(q => Math.abs(q[0] - p[0]) < E2 && Math.abs(q[1] - p[1]) < E2);
      for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { const L = N[b][0] - N[a][0]; if (L <= E2 || Math.abs(N[b][1] - N[a][1]) > E2) continue; const c = at([N[b][0], N[b][1] + L]), d = at([N[a][0], N[a][1] + L]); if (c >= 0 && d >= 0 && con(a, b) && con(b, c) && con(c, d) && con(d, a)) sq++; }
      return { tri, sq }; }
    const VSIG = { two: 'in,in,sep', chain: 'in,in,in', sep: 'sep,sep,sep', inSep: 'in,sep,sep', mother: 'in,ov,ov' };
    function figAsk5(q, root, ops) {
      const ask = (root || ops[0]).getAttribute('data-ask'), ai = 'ABCD'.indexOf(q.answer), A = q.options[q.answer], numA = +String(A).replace(/[^\d-]/g, '');
      const pans = root ? [...root.querySelectorAll('g.pan')] : [];
      if (ask === 'rotAn') { const [a0, a1, a2] = pans.map(angG), w = nrm(a2 + a1 - a0); return one(ops.map(o => angG(o.querySelector('g.pan'))), v => Math.abs(nrm(v - w + 180) - 180) < 1.5, ai); }
      if (ask === 'serRot') { const a = pans.map(angG), d = nrm(a[1] - a[0]); if (nrm(a[2] - a[1]) !== d || nrm(a[3] - a[2]) !== d) return 'series steps differ'; const w = nrm(a[3] + d); return one(ops.map(o => angG(o.querySelector('g.pan'))), v => Math.abs(nrm(v - w + 180) - 180) < 1.5, ai); }
      if (ask === 'serCnt') { const c = pans.map(g => g.querySelectorAll('.ln').length), d = c[1] - c[0]; if (c[2] - c[1] !== d || c[3] - c[2] !== d) return 'counts do not grow evenly'; return one(ops.map(o => o.querySelectorAll('.ln').length), v => v === c[3] + d, ai); }
      if (ask === 'cntAn') { const by = root.getAttribute('data-by'), cnt = g => (by === 'sides' ? (g.querySelector('polygon.sd')?.getAttribute('points').trim().split(/\s+/).length || 0) : g.querySelectorAll('circle.dt').length), c = pans.map(cnt); return one(ops.map(o => cnt(o)), v => v === c[2] + c[1] - c[0], ai); }
      if (ask === 'grid3') { const cells = [...root.querySelectorAll('g.cell')], of = g => { const f = [...g.querySelectorAll('.f')]; return f.length ? `${f[0].tagName}${f.length}` : null; }, miss = cells.find(g => g.getAttribute('data-miss')), r = miss.getAttribute('data-r'), c = miss.getAttribute('data-c');
        const row = cells.filter(g => g.getAttribute('data-r') === r && g !== miss).map(of), col = cells.filter(g => g.getAttribute('data-c') === c && g !== miss).map(of);
        const SH = ['circle', 'rect', 'polygon'], need = l => [SH.find(s => !l.some(x => x.startsWith(s))), [1, 2, 3].find(n => !l.some(x => x.endsWith(n)))].join(''); if (need(row) !== need(col)) return 'row and column disagree';
        return one(ops.map(o => of(o.querySelector('g.cell'))), v => v === need(row), ai); }
      if (ask === 'grow') { const c = [...root.querySelectorAll('g.stage')].map(g => g.querySelectorAll('.dt').length), k = +root.getAttribute('data-k'), f = c[0] + (k - 1) * (c[1] - c[0]) + (k - 1) * (k - 2) / 2 * (c[2] - 2 * c[1] + c[0]); return f === numA ? '' : `drawing gives ${f}, key ${A}`; }
      if (ask === 'numfig') { const type = root.getAttribute('data-type'), figs = [...root.querySelectorAll('g.fg')], val = (g, p) => { const t = g.querySelector(`text.n[data-p="${p}"]`); return t ? t.textContent : null; };
        if (type === 'wheel') { const g = figs[0], C = +val(g, 'x'), v = [...Array(8).keys()].map(i => val(g, 's' + i)), m = v.indexOf('?'), full = [0, 1, 2, 3].filter(i => i !== m % 4);
          const preds = [[(x, y) => x + y === C, y => C - y], [(x, y) => x * y === C, y => C / y]].filter(([ok]) => full.every(i => ok(+v[i], +v[i + 4]))).map(([, p]) => p(+v[(m + 4) % 8]));
          return new Set(preds).size !== 1 ? `${preds.length} rules fit the wheel` : preds[0] === numA ? '' : `wheel gives ${preds[0]}, key ${A}`; }
        if (type === 'grid') { const M = [0, 1, 2].map(i => [0, 1, 2].map(j => val(figs[0], `r${i}c${j}`))), fr = NR2g.filter(f => [0, 1].every(i => f(+M[i][0], +M[i][1]) === +M[i][2])), fc = NR2g.filter(f => [0, 1].every(j => f(+M[0][j], +M[1][j]) === +M[2][j]));
          const preds = new Set([...fr.map(f => f(+M[2][0], +M[2][1])), ...fc.map(f => f(+M[0][2], +M[1][2]))]); return preds.size !== 1 ? `${preds.size} answers fit the grid` : [...preds][0] === numA ? '' : `grid gives ${[...preds][0]}, key ${A}`; }
        const ps = type === 'tree' ? ['l', 'r'] : ['a', 'b', 'c'], RS = type === 'tree' ? NR2g : NR3g, ins = figs.map(g => ps.map(p => +val(g, p))), outs = figs.map(g => val(g, 'x')), qi = outs.indexOf('?');
        const fit = RS.filter(f => ins.every((x, i) => i === qi || f(...x) === +outs[i])), preds = new Set(fit.map(f => f(...ins[qi]))); return preds.size !== 1 ? `${preds.size} answers fit the figures` : [...preds][0] === numA ? '' : `figures give ${[...preds][0]}, key ${A}`; }
      if (ask === 'mirror' || ask === 'water') { const g = root.querySelector('g.prob'), [cs, d] = cellsOf(g, +g.getAttribute('data-s')), f = ask === 'mirror' ? ([x, y]) => [-x, y] : ([x, y]) => [x, -y], want = ckey(cs.map(f), f(d));
        return one(ops.map(o => { const h = o.querySelector('g.prob'), [c2, d2] = cellsOf(h, +h.getAttribute('data-s')); return ckey(c2, d2); }), v => v === want, ai); }
      if (ask === 'tMirror' || ask === 'tWater') { const s = root.querySelector('text.mt').getAttribute('data-t'), want = ask === 'tMirror' ? 'scale(-1,1)' : 'scale(1,-1)';
        return one(ops.map(o => { const t = o.querySelector('text.mt'); return t.textContent === s && (t.getAttribute('transform') || '').includes(want); }), v => v, ai); }
      if (ask === 'embed') { const S = sgOf(root.querySelector('g.prob')), N = S.map(([a, b]) => sk(a, b));
        const has = o => { const set = new Set(sgOf(o.querySelector('g.prob')).map(([a, b]) => sk(a, b))), P = S.map(([a, b]) => [a, b]); for (let ox = -1; ox <= 4; ox++) for (let oy = -1; oy <= 4; oy++) if (P.every(([a, b]) => set.has(sk([a[0] + ox, a[1] + oy], [b[0] + ox, b[1] + oy])))) return true; return false; };
        void N; return one(ops.map(has), v => v, ai); }
      if (ask === 'oddFig') { const subs = [...root.querySelectorAll('g.sub')], can = g => { const [cs, d] = cellsOf(g, +g.getAttribute('data-s')); return ROT.map(f => ckey(cs.map(f), f(d))).sort()[0]; }, ks = subs.map(can);
        const odd = ks.findIndex(k => ks.filter(z => z === k).length === 1); if (odd < 0 || ks.filter(z => z !== ks[odd]).length !== 3 || new Set(ks).size !== 2) return 'no single odd figure in the drawing'; return subs[odd].getAttribute('data-name') === A ? '' : `drawing says ${subs[odd].getAttribute('data-name')}, key ${A}`; }
      if (ask === 'tri' || ask === 'sq') { const c = countLines(sgOf(root.querySelector('g.lf')))[ask]; return c === numA ? '' : `drawing has ${c}, key ${A}`; }
      if (ask === 'dice') { const X = +root.getAttribute('data-x'), views = [...root.querySelectorAll('g.view')].map(v => [...v.querySelectorAll('text.fc')].map(t => +t.textContent)), adj = new Set(views.filter(v => v.includes(X)).flat()), cand = [1, 2, 3, 4, 5, 6].filter(n => !adj.has(n));
        return cand.length !== 1 ? `${cand.length} faces could be opposite` : cand[0] === numA ? '' : `dice say ${cand[0]}, key ${A}`; }
      if (ask === 'venn') { const want = VSIG[ops[0].getAttribute('data-rel')], sig = o => { const c = [...o.querySelectorAll('circle.vc')].map(e => ['cx', 'cy', 'r'].map(k => +e.getAttribute(k))), rel = [];
          for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) { const d = Math.hypot(c[i][0] - c[j][0], c[i][1] - c[j][1]), [r1, r2] = [c[i][2], c[j][2]]; rel.push(d + Math.min(r1, r2) <= Math.max(r1, r2) ? 'in' : d >= r1 + r2 ? 'sep' : 'ov'); } return rel.sort().join(','); };
        return one(ops.map(sig), v => v === want, ai); }
      if (ask === 'frac') { const [n, d] = ops[0].getAttribute('data-want').split('/').map(Number); return one(ops.map(o => o.querySelectorAll('path.sh').length / o.querySelectorAll('path.sec').length), v => Math.abs(v - n / d) < 1e-9, ai); }
      if (ask === 'fold') { const g = root.querySelector('g.last'), u = +g.getAttribute('data-u'), x0 = +g.getAttribute('data-x0'), y0 = +g.getAttribute('data-y0'), fd = root.getAttribute('data-fold');
        let H = [...g.querySelectorAll('circle.hole')].map(c => [(+c.getAttribute('cx') - x0) / u, (+c.getAttribute('cy') - y0) / u]); const rf = (h, f) => (f === 'v' ? [4 - h[0], h[1]] : f === 'h' ? [h[0], 4 - h[1]] : [h[1], h[0]]);
        for (const f of fd === 'vh' ? ['h', 'v'] : [fd]) H = H.concat(H.map(h => rf(h, f))); const K = s => [...new Set(s.map(h => h.map(v => Math.round(v * 100) / 100).join(',')))].sort().join(' '), want = K(H);
        return one(ops.map(o => { const u2 = +o.getAttribute('data-u'), a = +o.getAttribute('data-x0'), b = +o.getAttribute('data-y0'); return K([...o.querySelectorAll('circle.hole')].map(c => [(+c.getAttribute('cx') - a) / u2, (+c.getAttribute('cy') - b) / u2])); }), v => v === want, ai); }
      return null;
    }
    let f5 = 0, f5ok = 0; const J5 = ['a6_rotAn', 'a6_sideAn', 'a6_figSer', 'a6_grid3', 'a6_starCount', 'a6_numTree', 'a6_numGrid', 'a6_mirrorFig', 'a6_mirrorText', 'a6_embed', 'a6_oddFig', 'a6_triCount', 'a6_sqCount', 'a6_dice2', 'a6_vennPick', 'a6_halfPie', 'a6_fold'];
    for (const k of J5.filter(x => (A.FIG || []).includes(x))) for (const lang of ['mr', 'en']) {
      const l = A.LESSONS.find(x => x.keys.includes(k)), qs = await E.make({ exam: EX, subject: l.subject, only: [k], count: quick ? 20 : 120, level: 3, lang });
      for (const q of qs) { const root = q.image ? pSvg(q.image) : null, ops = Object.values(q.option_images || {}).filter(Boolean).map(pSvg);
        if ((q.image && !root) || ops.some(o => !o)) { fail.push(`FIG ${k} ${lang}: SVG does not parse`); continue; }
        if (root && +root.getAttribute('width') > 340) fail.push(`FIG ${k} ${lang}: wider than 340`);
        if (!root && ops.length !== 4) { fail.push(`FIG ${k} ${lang}: no picture`); continue; }
        f5++; let bad; try { bad = figAsk5(q, root, ops); } catch (e) { bad = 'check crashed: ' + e.message; }
        if (bad === null) fail.push(`FIG ${k} ${lang}: no J5 data-ask`); else if (bad) fail.push(`FIG ${k} ${lang}: ${bad} · ${String(q.question).slice(0, 70)}`); else f5ok++; }
    }
    info.push(`J5 figures: ${f5} pictures (with their option pictures) checked, ${f5ok} answers measured back from the drawing`);
    // ═════ J5: word bank and the "exactly one right answer" check of word analogies and odd-pair questions ═════
    const ANR = Object.values(A.AN || {}); let nPairs = 0, nMr = 0, nEn = 0; const seenPair = {};
    for (const r of ANR) for (const p of r.pairs) { nPairs++; if (p.w[0]) nMr++; if (p.w[1]) nEn++; if (p.w[1] && DEV.test(p.w[1].a + p.w[1].all.join(''))) fail.push(`WORDS en has Marathi: ${p.w[1].a}`);
      if (p.w[0] && /[A-Za-z]/.test(p.w[0].a + p.w[0].all.join('')) && !/^(UAE|USA)$/.test(p.w[0].a)) warn.push(`WORDS mr has Latin letters: ${p.w[0].a}`);
      for (const li of [0, 1]) if (p.w[li]) for (const b of p.w[li].all) { const key = li + '|' + p.w[li].a + '|' + b; if (seenPair[key] && seenPair[key] !== r.fam) fail.push(`WORDS pair in two families: ${p.w[li].a} : ${b} (${seenPair[key]}, ${r.fam})`); seenPair[key] = r.fam; } }
    const catW = A.WCAT || []; info.push(`word bank: ${nPairs} pairs in ${ANR.length} relations (मराठी ${nMr}, English ${nEn}) + ${catW.reduce((s, c) => s + c.w[0].length + c.w[1].length, 0)} group words in ${catW.length} groups (mr + en), ${(A.SEQ || []).length} order tables, ${(A.DICT?.en || []).length} + ${(A.DICT?.mr || []).length} dictionary words`);
    const inRel = (li, a, b) => ANR.filter(r => r.pairs.some(p => p.w[li] && p.w[li].a === a && p.w[li].all.includes(b))).map(r => r.rel);
    let anN = 0;
    for (const lang of ['mr', 'en']) { const li = lang === 'en' ? 1 : 0;
      for (const k of ['a6_anWord', 'a6_anGK', 'a6_anFirst', 'a6_anTwo', 'a6_oddPair', 'a6_oddMatch']) { const qs = await E.make({ exam: EX, subject: 'बुद्धिमत्ता', only: [k], count: quick ? 30 : 300, level: 3, lang });
        for (const q of qs) { anN++; const o = ['A', 'B', 'C', 'D'].map(x => q.options[x]), ai = 'ABCD'.indexOf(q.answer), txt = q.question.replace(/\n/g, ' ');
          let m, ok;
          if (k === 'a6_anWord' || k === 'a6_anGK') { const last = q.question.split('\n').pop(); m = last.match(/^(?:जसे )?(.+?) : (.+?)(?: :: |, तसे )(.+?) : \?$/) || last.match(/^(.+?) is related to (.+?) in the same way as (.+?) is related to \?$/); if (!m) { fail.push(`ANALOGY ${lang} cannot read: ${txt.slice(0, 60)}`); continue; }
            const rs = inRel(li, m[1], m[2]); ok = o.map(x => rs.some(r => inRel(li, m[3], x).includes(r))); }
          else if (k === 'a6_anFirst') { m = q.question.split('\n').pop().match(/^\? : (.+?) :: (.+?) : (.+)$/); const rs = inRel(li, m[2], m[3]); ok = o.map(x => rs.some(r => inRel(li, x, m[1]).includes(r))); }
          else if (k === 'a6_anTwo') { m = q.question.split('\n').pop().match(/^(.+?) : \? :: \? : (.+)$/); ok = o.map(x => { const [b, c] = x.split('; '); return inRel(li, m[1], b).some(r => inRel(li, c, m[2]).includes(r)); }); }
          else if (k === 'a6_oddPair') { const pr = o.map(x => x.split(' : ')), rels = pr.map(([a, b]) => inRel(li, a, b)), maj = [...new Set(rels.flat())].filter(r => rels.filter(x => x.includes(r)).length === 3);
            if (maj.length < 1 || [...new Set(rels.flat())].some(r => rels.every(x => x.includes(r)))) { fail.push(`ODD PAIR ${lang}: no clear group · ${txt.slice(0, 80)}`); continue; } ok = rels.map(x => !x.includes(maj[0])); }
          else { const pr = o.map(x => x.split(' — ')); ok = pr.map(([a, b]) => inRel(li, a, b).length === 0); }
          const n = ok.filter(Boolean).length; if (n !== 1 || !ok[ai]) fail.push(`ANSWER CHECK ${k} ${lang}: ${n} options right${!ok[ai] ? ', key wrong' : ''} · ${txt.slice(0, 70)} | ${o.join(' / ')}`); } } }
    info.push(`word analogies / odd pairs checked against the word bank: ${anN} questions, each with exactly one right option`);
    // variety rule: every ready lesson ≥ 6 kinds
    // J6 English (schAisseeEn.js): the banks' rules, then every word / collective / simile / spelling question is read back
    // against its bank — exactly one option may be right, and it must be the key
    const EN6 = S.AIS_EN; let en6 = 0;
    if (!EN6) fail.push('EN schAisseeEn.js missing (S.AIS_EN)');
    else {
      const seenW = {}; for (const [id, ws] of Object.entries(EN6.SENSE)) for (const w of ws) { if (seenW[w]) fail.push(`EN SENSE "${w}" in two meanings: ${seenW[w]}, ${id}`); seenW[w] = id; }
      for (const p of [...EN6.NEAR, ...EN6.ANT]) for (const id of p) if (!EN6.SENSE[id]) fail.push(`EN NEAR/ANT unknown meaning ${id}`);
      const near = id => new Set([id, ...EN6.NEAR.filter(p => p.includes(id)).flat()]), antIds = id => EN6.ANT.filter(p => p.includes(id)).map(p => (p[0] === id ? p[1] : p[0]));
      const gen6 = (k, n) => E.make({ exam: EX, subject: 'English', only: [k], count: n, level: 3, lang: 'en' }), opts = q => ['A', 'B', 'C', 'D'].map(x => q.options[x]), M = quick ? 30 : 300;
      const one = (q, ok, k) => { const o = opts(q), hit = o.map(ok), n = hit.filter(Boolean).length, ai = 'ABCD'.indexOf(q.answer); en6++;
        if (n !== 1 || !hit[ai]) fail.push(`EN ONE ${k}: ${n} right${hit[ai] ? '' : ', key wrong'} · ${q.question.replace(/\n/g, ' ').slice(-90)} | ${o.join(' / ')}`); };
      const tgt = q => (q.question.match(/‘(.+?)’/) || [])[1];
      for (const q of await gen6('a6e_syn', M)) { const id = EN6.SID[tgt(q)]; if (!id) { fail.push(`EN syn: no target · ${q.question}`); continue; }
        if (/NOT/.test(q.question)) one(q, w => EN6.SID[w] !== id, 'syn-NOT'); else { one(q, w => EN6.SID[w] === id, 'syn'); opts(q).forEach(w => { if (EN6.SID[w] !== id && near(id).has(EN6.SID[w])) fail.push(`EN syn: near-meaning option ${w} · ${q.question}`); }); } }
      for (const q of await gen6('a6e_ant', M)) { const id = EN6.SID[tgt(q)], A = antIds(id); if (!id) { fail.push(`EN ant: no target · ${q.question}`); continue; }
        if (/NOT/.test(q.question)) one(q, w => !A.includes(EN6.SID[w]), 'ant-NOT');
        else { one(q, w => A.includes(EN6.SID[w]), 'ant'); const nA = new Set(A.flatMap(a => [...near(a)])); opts(q).forEach(w => { if (!A.includes(EN6.SID[w]) && nA.has(EN6.SID[w])) fail.push(`EN ant: near-opposite option ${w} · ${q.question}`); }); } }
      for (const q of await gen6('a6e_synPair', M)) { const ant = /antonyms/.test(q.question); one(q, x => { const [a, b] = x.split(' – ').map(w => EN6.SID[w]); return ant ? antIds(a).includes(b) : a === b; }, 'synPair'); }
      const COLL = EN6.COLL, collHas = (c, n) => COLL.some(r => r.c === c && r.n.includes(n));
      for (const q of await gen6('a6e_collect', M)) { const rev = q.question.match(/collective noun ‘(.+?)’/);
        if (rev) one(q, n => collHas(rev[1], n), 'collect-rev'); else { const n = q.question.split('\n').pop().match(/____ of (\w+)/)[1]; one(q, o => collHas(o.replace(/^an? /, ''), n), 'collect'); } }
      const simObj = s => s.replace(/^(an?|the) /, '');
      for (const q of await gen6('a6e_simile', M)) { const m = q.question.match(/as (\S+) as ________|as ________ as (.+)$/);
        if (m[1]) one(q, o => EN6.SIM.some(e => e.a === m[1] && e.o.includes(simObj(o))), 'simile'); else one(q, a => EN6.SIM.some(e => e.a === a && e.o.includes(simObj(m[2]))), 'simile-rev'); }
      const SPW = new Set(EN6.SPELL.map(e => e.w)); for (const e of EN6.SPELL) for (const m of e.ms) if (SPW.has(m)) fail.push(`EN SPELL misspelling is a listed word: ${m}`);
      for (const q of await gen6('a6e_spell', M)) one(q, w => (/wrongly/.test(q.question) ? !SPW.has(w) : SPW.has(w)), 'spell');
      for (const q of await gen6('a6e_prefixAnt', M)) one(q, w => EN6.PREF.some(([b, a]) => a === w && q.question.includes(`‘${b}’`)), 'prefix');
      for (const q of await gen6('a6e_oneWord', M)) { const rev = q.question.match(/meaning of the word ‘(.+?)’/);
        one(q, x => (rev ? EN6.ONE.some(([w, m]) => w === rev[1] && m.toLowerCase() === x.toLowerCase()) : EN6.ONE.some(([w, m]) => w === x && q.question.toLowerCase().includes(m.toLowerCase()))), 'oneWord'); }
      const mset = new Set(); for (const e of EN6.IDIOM) { if (mset.has(e.m)) fail.push(`EN IDIOM two idioms with one meaning: ${e.m}`); mset.add(e.m); if (!/\{.+\}/.test(e.s)) fail.push(`EN IDIOM no example sentence: ${e.i}`); }
      const PT = {}; for (const p of EN6.PASS) { PT[p.type] = (PT[p.type] || 0) + 1; if (p.qs.length < 5) fail.push(`EN PASSAGE < 5 questions: ${p.text.slice(0, 40)}`);
        if (!p.tf.some(x => x[1]) || !p.tf.some(x => !x[1]) || p.tf.length !== 4) fail.push(`EN PASSAGE statements need 4 (true and false): ${p.text.slice(0, 40)}`);
        for (const [qq, a, w] of p.qs) if (w.includes(a) || new Set(w).size !== 3) fail.push(`EN PASSAGE options: ${qq}`); }
      info.push(`English J6: ${EN6.PASS.length} own passages (${Object.entries(PT).map(([k, n]) => `${k} ${n}`).join(', ')}), ${EN6.PASS.reduce((s, p) => s + p.qs.length + p.tf.length, 0)} questions + statements; ${Object.values(EN6.SENSE).reduce((s, w) => s + w.length, 0)} words in ${Object.keys(EN6.SENSE).length} meanings, ${EN6.ANT.length} opposite pairs, ${EN6.ONE.length} one-word, ${EN6.SPELL.length} spellings, ${EN6.CONF.length} confusing-word sentences, ${EN6.PREP.length} preposition + ${EN6.CONJ.length} conjunction sentences, ${EN6.COLL.length} collectives, ${EN6.IDIOM.length} idioms, ${EN6.PROV.length} proverbs, ${EN6.SIM.length} similes; ${en6} questions read back, each with exactly one right option`);
    }
    // J7 मराठी (schAisseeMr.js): the banks' rules, then every bank question is read back — exactly one option right, and it is the key
    const MR7 = S.AIS_MR; let mr7 = 0;
    if (!MR7) fail.push('MR schAisseeMr.js missing (S.AIS_MR)');
    else {
      const seen = {}; for (const [id, ws] of Object.entries(MR7.SENSE)) for (const w of ws) { if (seen[w]) fail.push(`MR SENSE "${w}" in two meanings: ${seen[w]}, ${id}`); seen[w] = id; }
      const SPW = new Set(MR7.SPELL.map(x => x[0])); for (const [w, ms] of MR7.SPELL) for (const m of ms) if (SPW.has(m) || m === w) fail.push(`MR SPELL misspelling is a listed word: ${m}`);
      for (const p of MR7.PASS) { if (p.qs.length < 5) fail.push(`MR PASSAGE < 5 questions: ${p.text.slice(0, 30)}`);
        if (p.tf.length !== 5 || p.tf.filter(x => x[1]).length !== 3) fail.push(`MR PASSAGE statements need 5 (3 true): ${p.text.slice(0, 30)}`);
        for (const [qq, a, w] of p.qs) if (w.includes(a) || new Set(w).size !== 3) fail.push(`MR PASSAGE options: ${qq}`);
        if (/[A-Za-z]/.test(p.text.replace(/AISSEE/g, ''))) warn.push(`MR PASSAGE Latin letters: ${p.text.slice(0, 30)}`); }
      const gen7 = (k, n) => E.make({ exam: EX, subject: 'मराठी', only: [k], count: n, level: 3, lang: 'mr' }), opts = q => ['A', 'B', 'C', 'D'].map(x => q.options[x]), M = quick ? 30 : 300;
      const one = (q, ok, k) => { const o = opts(q), hit = o.map(ok), n = hit.filter(Boolean).length, ai = 'ABCD'.indexOf(q.answer); mr7++;
        if (n !== 1 || !hit[ai]) fail.push(`MR ONE ${k}: ${n} right${hit[ai] ? '' : ', key wrong'} · ${q.question.replace(/\n/g, ' ').slice(-80)} | ${o.join(' / ')}`); };
      const tg = q => (q.question.match(/‘(.+?)’/) || [])[1] || q.question.split('\n').pop().split(': ').pop().trim();
      const gid = MR7.gid, antG = w => new Set(MR7.antIds(w));
      for (const q of await gen7('a6l_syn', M)) { const t = tg(q); one(q, w => w !== t && gid(w) === gid(t), 'syn'); }
      for (const q of await gen7('a6l_synNot', M)) { const t = tg(q); one(q, w => gid(w) !== gid(t), 'synNot'); }
      for (const q of await gen7('a6l_ant', M)) { const t = tg(q), A = antG(t); one(q, w => A.has(gid(w)), 'ant'); }
      for (const q of await gen7('a6l_antPrefix', M)) { const t = tg(q); one(q, w => MR7.PREF.some(([x, y]) => x === t && y === w), 'antPrefix'); }
      for (const q of await gen7('a6l_synPair', M)) { const ant = /विरुद्धार्थी/.test(q.question); one(q, x => { const [a, b] = x.split(' – '); return ant ? antG(a).has(gid(b)) : gid(a) === gid(b) && a !== b; }, 'synPair'); }
      for (const q of await gen7('a6l_oneWord', M)) { const m = q.question.match(/‘(.+?)’/)[1], rev = /अर्थ कोणता/.test(q.question);
        one(q, x => MR7.ONE.some(([g, w]) => (rev ? w === m && g === x : g === m && w === x)), 'oneWord'); }
      for (const q of await gen7('a6l_samuh', M)) { const m = q.question.match(/‘(.+?)’/)[1], rev = /कशाच्या/.test(q.question); one(q, x => (rev ? MR7.samHas(m, x) : MR7.samHas(x, m)), 'samuh'); }
      for (const q of await gen7('a6l_pille', M)) { const rev = /कोणत्या प्राण्याचे/.test(q.question), m = rev ? q.question.match(/‘(.+?)’/)[1] : q.question.split(' ')[0];
        one(q, x => MR7.PILL.some(([a, ys]) => (rev ? a === x && ys.includes(m) : a === m && ys.includes(x))), 'pille'); }
      for (const q of await gen7('a6l_awaj', M)) { const rev = /कोणाचा असतो/.test(q.question), m = rev ? q.question.match(/‘(.+?)’/)[1] : q.question.split(' — ')[0];
        one(q, x => MR7.AWAJ.some(([a, ys]) => (rev ? a === x && ys.includes(m) : a === m && ys.includes(x))), 'awaj'); }
      for (const q of await gen7('a6l_spell', M)) one(q, w => SPW.has(w), 'spell');
      for (const q of await gen7('a6l_spellWrong', M)) one(q, w => !SPW.has(w), 'spellWrong');
      const vOf = s => MR7.VACH.find(x => x[0] === s), sOf = p => MR7.VACH.filter(x => x[1] === p).map(x => x[0]);
      for (const q of await gen7('a6l_vachan', M)) { const rev = /एकवचन कोणते/.test(q.question), t = tg(q); one(q, x => (rev ? sOf(t).includes(x) : (vOf(t) || [])[1] === x), 'vachan'); }
      for (const q of await gen7('a6l_lingBadal', M)) { const t = tg(q); one(q, x => MR7.LPAIR.some(([m, f]) => (m === t && f === x) || (f === t && m === x)), 'lingBadal'); }
      for (const q of await gen7('a6l_lingOlakh', M)) { const t = tg(q); one(q, x => x === MR7.LG[t], 'lingOlakh'); }
      for (const q of await gen7('a6l_yamak', M)) { if (/न जुळणारा/.test(q.question)) continue; const t = tg(q), gi = MR7.YAMAK.findIndex(y => y.w.includes(t)); one(q, x => MR7.YAMAK[gi].w.includes(x) && x !== t, 'yamak'); }
      for (const q of await gen7('a6l_dnyanVakya', M)) { const sen = q.question.split('\n').pop(), d = MR7.DV.find(x => x[0] === sen); if (!d) { fail.push(`MR dnyanVakya parse: ${sen}`); continue; }
        one(q, x => (d[1] === 's' ? MR7.samHas(x, d[2]) : MR7.AWAJ.some(([w, ys]) => w === d[2] && ys.includes(x))), 'dnyanVakya'); }
      const vnear = (a, b) => a === b || MR7.VNEAR.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
      for (const q of await gen7('a6l_vakArth', M)) { const t = tg(q), e = MR7.VAK.find(x => x[0] === t); one(q, x => MR7.VAK.some(v => v[1] === x && vnear(v[2], e[2])), 'vakArth'); }
      for (const q of await gen7('a6l_vakRev', M)) { const m = tg(q), e = MR7.VAK.find(x => x[1] === m); one(q, x => MR7.VAK.some(v => v[0] === x && vnear(v[2], e[2])), 'vakRev'); }
      for (const q of await gen7('a6l_mhanPurna', M)) { const f = q.question.match(/‘(.+?) ____’/)[1]; one(q, x => MR7.MHAN.some(m => m[0] === f && m[1] === x), 'mhanPurna'); }
      for (const q of await gen7('a6l_jatFind', M)) { const sen = q.question.includes('\n') ? q.question.split('\n').pop() : q.question.match(/‘(.+?)’/)[1], i = MR7.JS.findIndex(x => x.replace(/([^\s]+)\/([A-Z-])/g, '$1') === sen);
        const JN = { 'नाम': 'N', 'सर्वनाम': 'S', 'विशेषण': 'V', 'क्रियापद': 'K', 'क्रियाविशेषण अव्यय': 'A', 'शब्दयोगी अव्यय': 'Y', 'उभयान्वयी अव्यय': 'U', 'केवलप्रयोगी अव्यय': 'E' }, t = JN[Object.keys(JN).sort((a, b) => b.length - a.length).find(k => q.question.includes(k + ' ओळखा') || q.question.includes(k + ' कोणते'))];
        if (i < 0 || !t) { fail.push(`MR jatFind parse: ${sen}`); continue; } one(q, x => MR7.JT[i].some(([w, tt]) => w === x && tt === t), 'jatFind'); }
      info.push(`मराठी J7: ${MR7.PASS.length} own उतारे (${Object.entries(MR7.PASS.reduce((a, p) => ((a[p.type] = (a[p.type] || 0) + 1), a), {})).map(([k, n]) => `${k} ${n}`).join(', ')}), ${MR7.PASS.reduce((s, p) => s + p.qs.length + p.tf.length, 0)} questions + statements; ${Object.values(MR7.SENSE).reduce((s, w) => s + w.length, 0)} words in ${Object.keys(MR7.SENSE).length} meanings, ${MR7.ANTP.length} opposite pairs, ${MR7.ONE.length} one-word, ${MR7.SPELL.length} spellings, ${MR7.VAK.length} वाक्प्रचार, ${MR7.MHAN.length} म्हणी, ${MR7.SAMUH.length} समूहदर्शक, ${MR7.JS.length} tagged sentences, ${MR7.KINDS.length} kinds; ${mr7} questions read back, each with exactly one right option`);
    }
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
    // 10. J8 GK read-back
    { const K = S.TET && S.TET.kit, half = (x, l) => { const p = String(x).split('|'); return l === 'en' ? (p[1] === undefined ? p[0] : p[1]) : p[0]; };
      const SRCROWS = A.SRC || [], GKN = SRCROWS.length;
      if (!K) fail.push('GK: schTet kit (S.TET.kit) missing');
      else if (GKN) {
        for (const r of SRCROWS) { if (!r[4]) fail.push(`GK SRC ${r[0]} ${r[1]}: ${r[2]} — ${r[3]} has no source`);
          if (String(r[2]).split('|').length !== 2 || String(r[3]).split('|').length !== 2) fail.push(`GK LANG ${r[0]} ${r[1]}: ${r[2]} — ${r[3]}`);
          if (DEV.test(half(r[2], 'en') + half(r[3], 'en'))) fail.push(`GK EN ${r[0]} ${r[1]}: ${r[2]} — ${r[3]}`); }
        for (const c of Object.keys(A.CAT || {})) for (const side of [2, 3]) for (const l of ['mr', 'en']) {
          const by = {}; K.REL.filter(r => r[1] === c).forEach(r => { const d = half(r[side], l); (by[d] ||= new Set()).add(r[side]); });
          for (const [d, set] of Object.entries(by)) if (set.size > 1) fail.push(`GK ${c} ${l}: "${d}" stands for ${[...set].join(' / ')}`); }
        let n = 0; const NQ = quick ? 30 : 150;
        for (const [les, ks] of Object.entries(A.GK_KEYS || {})) for (const l of ['mr', 'en']) {
          S.lang = l; const R = S.tools('gk-readback|' + les + '|' + l), rows = K.REL.filter(r => r[0] === les), cats = [...new Set(rows.map(r => r[1]))];
          const pairs = c => rows.filter(r => r[1] === c).map(r => [half(r[2], l), half(r[3], l)]);
          for (const k of ks) { const f = k.split('_').pop(); if (!['who', 'what', 'not', 'all'].includes(f)) continue;
            for (let i = 0; i < NQ; i++) { const q = S.T[k].gen(R, 2); if (!q) continue; n++;
              const o = ['A', 'B', 'C', 'D'].map(x => q.options[x]), key = 'ABCD'.indexOf(q.answer); let hit = null;
              for (const c of cats) { const P = pairs(c), C = K.CAT[c];
                if (f === 'who') { for (const [, r] of P) if (C.who(r) === q.q) { hit = o.map(x => P.some(([a, b]) => a === x && b === r)); break; } }
                else { for (const [a] of P) if ((f === 'not' ? C.not && C.not(a) : C.what(a)) === q.q) { const ok = o.map(x => P.some(([a2, b]) => a2 === a && b === x)); hit = f === 'not' ? ok.map(v => !v) : ok; break; } }
                if (hit) break; }
              if (!hit) { fail.push(`GK ${k} ${l}: question not found in its table: ${q.q.slice(0, 70)}`); continue; }
              if (f === 'all') { const t3 = hit.slice(0, 3), want = t3.every(Boolean) ? 3 : t3.filter(Boolean).length === 1 ? t3.indexOf(true) : -1;
                if (want !== key) fail.push(`GK ${k} ${l}: "all" key ${q.answer} but the table says ${want < 0 ? 'none or two' : 'ABCD'[want]}: ${q.q.slice(0, 60)}`); continue; }
              const right = hit.map((v, j) => (v ? j : -1)).filter(j => j >= 0);
              if (right.length !== 1 || right[0] !== key) fail.push(`GK ${k} ${l}: ${right.length} right options (key ${q.answer}): ${q.q.slice(0, 60)} | ${o.join(' | ')}`); } } }
        const per = {}; SRCROWS.forEach(r => { per[r[0]] = (per[r[0]] || 0) + 1; });
        info.push(`GK: ${GKN} rows with a source (${Object.entries(per).map(([a, b]) => `${a.slice(4)} ${b}`).join(', ')}); read-back ${n} who / what / not / "all" questions, one right option each`);
        const plan = E.paperPlan(EX, 'mr', 'full'); if (plan.ready && E.soon(EX, 'mr').length) fail.push('PAPER full mock offered while GK lessons are still "लवकरच"');
        info.push(`full mock: ${plan.ready ? 'offered' : `waits (${plan.pending} लवकरच lessons)`}`);
      } }
    // ═════ J10 PYQ: the paper's own questions — every row has year / set / Q no and a key, both texts sound, English with no
    // Devanagari, no picture; every lesson's PYQ kind runs in its media. The key itself is checked against the NTA final keys below.
    const PQ = A.PYQ || [], seenPQ = new Set(), pyq = []; let pqM = 0, pqE = 0, pqT = 0;
    for (const p of PQ) { const [les, src, qM, oM, k, en, st, meta] = p, w = `PYQ ${meta?.y} ${meta?.set} Q${meta?.n} (${les})`;
      if (!A.LESSONS.some(l => l.id === les)) fail.push(`${w}: unknown lesson`);
      if (!(Number.isInteger(k) && k >= 0 && k <= 3)) fail.push(`${w}: no key`);
      if (!meta || !meta.y || !meta.set || !meta.n || !meta.kn) fail.push(`${w}: year / set / Q no / key name missing`);
      const id = `${meta?.y}|${meta?.set}|${meta?.n}|${meta?.med}`; if (seenPQ.has(id)) fail.push(`${w}: twice`); seenPQ.add(id);
      for (const [o, q, l] of [[oM, qM, 'mr'], [en?.o, en?.q, 'en']]) if (q != null && (!Array.isArray(o) || o.length !== 4 || new Set(o).size !== 4 || o.some(x => !String(x).trim()))) fail.push(`${w} ${l}: 4 different options needed`);
      if (qM != null) { pqM++; if (meta?.tr) { pqT++; if (!/भाषांतर/.test(src) || !/\n\(English\) /.test(qM)) fail.push(`${w}: a translation must say भाषांतर and carry the English under it`); } }
      if (en) { pqE++; if (DEV.test(en.q + en.o.join('') + en.src + (st || []).map(s => String(s).split('|').pop()).join(''))) fail.push(`${w}: Marathi in the English row`); }
      if (/<svg|<img|data:image|\.png|\.jpe?g/i.test(JSON.stringify(p))) fail.push(`${w}: a picture in the row (no figure of a paper)`);
      if (qM == null && !en) fail.push(`${w}: no text`);
      if (/^a6e_/.test(les) && qM != null) fail.push(`${w}: English lesson with Marathi text`); if (/^a6l_/.test(les) && en) fail.push(`${w}: मराठी lesson with English text`);
      pyq.push([meta?.y, meta?.set, meta?.n, meta?.med, k, les, meta?.kn]); }
    let pqRun = 0;
    for (const s of cat?.subjects || []) for (const l of s.lessons) { const kk = l.kinds.map(x => x.key || x).find(x => /_pyq$/.test(x)); if (!kk) continue;
      for (const lang of mediaOf(s.subject)) { const want = PQ.filter(p => p[0] === kk.replace(/_pyq$/, '') && (lang === 'en' ? p[5] : p[2] != null)).length; if (!want) continue;
        const qs = await E.make({ exam: EX, subject: s.subject, only: [kk], count: Math.min(want, 20), level: 3, lang });
        if (!qs.length) fail.push(`PYQ ${kk} ${lang}: makes no question`); qs.forEach(q => { pqRun++; checkQ(q, `PYQ ${lang}`, lang); }); } }
    const pqLes = [...new Set(PQ.map(p => p[0]))];
    info.push(`PYQ: ${PQ.length} rows (Marathi text ${pqM}, of them our translation ${pqT}; English ${pqE}) in ${pqLes.length} lessons; ${pqRun} questions made by the PYQ kinds`);
    // 7
    for (const [lang, notes] of [['mr', A.NOTES], ['en', A.NOTES_EN]]) for (const [id, n] of Object.entries(notes || {})) {
      const bl = n.blocks || [], niyam = /niyam/.test(id), fo = bl.find(b => b.t === 'focus');
      if (!niyam && !fo) fail.push(`NOTES ${lang} no focus: ${id}`);
      (fo?.items || []).forEach(it => (it.keys || []).forEach(k => { if (!S.T[k] && !k.startsWith('f:')) fail.push(`NOTES ${lang} key ${id}: ${k}`); }));
      if (!niyam && !bl.some(b => b.quick)) warn.push(`NOTES ${lang} no ⚡ step: ${id}`);
      if (!niyam && !bl.some(b => b.t === 'trap')) warn.push(`NOTES ${lang} no trap: ${id}`);
      if (lang === 'en' && DEV.test(JSON.stringify(n))) fail.push(`NOTES en has Marathi: ${id}`);
      // J10: the Digital Teacher practises the focus keys of the lesson (⭐⭐⭐ first) — each key must be a kind of that lesson
      const LL = A.LESSONS.find(l => l.id === id), kinds = LL ? (cat?.subjects.find(s => s.subject === LL.subject)?.lessons.find(l => l.name === LL.name)?.kinds || []).map(k => k.key || k) : [];
      if (LL && fo) { (fo.items || []).forEach(it => (it.keys || []).forEach(k => { if (!kinds.includes(k)) fail.push(`FOCUS ${lang} ${id}: ${k} is not a kind of the lesson`); }));
        if (!(fo.items || []).some(it => (it.keys || []).some(k => kinds.includes(k)))) fail.push(`FOCUS ${lang} ${id}: no practisable key`);
        if (A.PYQ.some(p => p[0] === id && (lang === 'en' ? p[5] : p[2] != null)) && !(fo.items || []).some(it => (it.keys || []).includes(id + '_pyq'))) fail.push(`FOCUS ${lang} ${id}: the PYQ kind is not in the focus list`); }
    }
    info.push(`notes mr ${Object.keys(A.NOTES || {}).length}, en ${Object.keys(A.NOTES_EN || {}).length}`);
    return { fail: [...new Set(fail)], warn, info, dist, pyq };
  }, quick);
  await br.close();
  // J10: every PYQ row's key = the NTA final key (E:\AISSEE PAPERS\Data\keys_final.json), and no figure question of the paper
  // (Data\pyq_map: the figure flag of the booklet read) is in the engine
  const KF = 'E:/AISSEE PAPERS/Data/keys_final.json', MAPD = 'E:/AISSEE PAPERS/Data/pyq_map';
  if (fs.existsSync(KF) && fs.existsSync(MAPD)) {
    const KEYS = JSON.parse(fs.readFileSync(KF, 'utf8')), FIGQ = {};
    for (const f of fs.readdirSync(MAPD)) { const m = f.match(/^map_(\d{4})([A-Z])\.tsv$/); if (!m) continue;
      for (const l of fs.readFileSync(path.join(MAPD, f), 'utf8').split(/\r?\n/)) { const c = l.split('\t'); if (c[5] === '1') FIGQ[`${m[1]}|${m[2]}|${+c[0]}`] = 1; } }
    let ok = 0;
    for (const [y, set, n, med, k, les, kn] of r.pyq || []) {
      const key = (KEYS[`${kn}|${med === 'M' ? 'MARATHI' : 'ENGLISH'}`] || [])[n - 1];
      if (!String(kn).startsWith(`${y}|`) || !String(kn).endsWith(`|${set}`)) r.fail.push(`PYQ KEY ${y} ${set} Q${n}: key name ${kn} is another paper`);
      if (key !== String(k + 1)) r.fail.push(`PYQ KEY ${y} ${set} Q${n} (${les}): row ${k + 1}, NTA final ${key}`); else ok++;
      if (FIGQ[`${y}|${set}|${n}`]) r.fail.push(`PYQ FIGURE ${y} ${set} Q${n} (${les}): a figure question of the paper`); }
    r.info.push(`PYQ keys: ${ok} of ${(r.pyq || []).length} rows = the NTA final key; figure questions of the booklets read: none in the engine`);
  } else r.warn.push('PYQ keys not checked: keys_final.json not found');
  if (errs.length) r.fail.push(...errs.map(e => 'PAGE ' + e));
  r.info.forEach(x => console.log(x));
  if (process.argv.includes('--dist')) (r.dist || []).forEach(x => console.log('  ' + x));
  r.warn.slice(0, 40).forEach(w => console.log('warn', w));
  r.fail.slice(0, 60).forEach(f => console.log('FAIL', f));
  console.log(`GATE: ${r.fail.length ? 'FAIL' : 'PASS'} (${r.fail.length} fail, ${r.warn.length} warn)`);
  process.exit(r.fail.length ? 1 : 0);
})();
