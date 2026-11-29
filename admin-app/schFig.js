/* ════════════════════════════════════════
   schFig.js — शिष्यवृत्ती: नव्या आकृत्या + "एका आकृतीवर 2 प्रश्न" (owner 2026-11-29)
   Paper style (old 5th / new 4th papers): one figure, two questions on it; the figure
   itself changes every time (L, T, U, +, जिना, H, Z, खाच …) with side lengths written on it,
   one or two sides hidden as "?" (found from the other sides).
   A type here returns a normal question plus q.pair = the second question on the SAME figure.
   No AI: every answer is computed by code; wrong options are the usual mistakes
   (चौसेमी ↔ सेमी, outer rectangle instead of the figure, only the written sides …).
   Adds types to SCH.T, lessons to SCH.GROUPS[4]/[7] (schGen.js).
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const S = root.SCH; if (!S) return;
  const T = S.T;

  function mk(R, o) {
    const fmt = o.fmt || (v => String(v));
    const A = fmt(o.a), ws = [];
    const add = v => { if (v === undefined || v === null || (typeof v === 'number' && (!isFinite(v) || v <= 0))) return; const s = typeof v === 'string' ? v : fmt(v); if (s && s !== A && !ws.includes(s)) ws.push(s); };
    o.w.forEach(add);
    if (typeof o.a === 'number') for (let k = 1; ws.length < 3 && k < 40; k++) [o.a + k * (o.step || 1), o.a - k * (o.step || 1)].forEach(v => ws.length < 3 && add(v));
    if (ws.length < 3) return null;
    const opts = R.shuffle([A, ...ws.slice(0, 3)]);
    return { q: o.q, fig: o.fig || '', sfig: '', options: { A: opts[0], B: opts[1], C: opts[2], D: opts[3] }, answer: 'ABCD'[opts.indexOf(A)], steps: o.steps || [] };
  }
  const nf = v => (Math.abs(v) >= 10000 ? v.toLocaleString('en-IN') : String(v));
  const FONT = 'font-family="Nirmala UI, Noto Sans Devanagari, Mangal, Arial, sans-serif"';
  const svg = (w, h, body) => `<svg class="qfig" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

  // ── a figure made of whole squares: a W×H block with blocks cut away ──
  // cut(x, y, w, h) removes cells; the shapes are the ones the papers draw
  const SHAPES = {
    L: (W, H, R) => [[W - R.ri(1, W - 2), 0, W, R.ri(1, H - 2)]],
    step: (W, H, R) => { const a = R.ri(1, Math.floor(W / 2)), b = R.ri(1, Math.floor(H / 2)); return [[W - a, 0, W, H - b], [W - 2 * a < 1 ? W - a : W - 2 * a, 0, W, b]]; },
    U: (W, H, R) => { const a = R.ri(1, W - 3), x = R.ri(1, W - 1 - a); return [[x, 0, x + a, R.ri(1, H - 1)]]; },
    T: (W, H, R) => { const a = R.ri(1, Math.floor((W - 1) / 2)), b = R.ri(1, H - 1); return [[0, H - b, a, H], [W - a, H - b, W, H]]; },
    plus: (W, H, R) => { const a = R.ri(1, Math.floor((W - 1) / 2)), b = R.ri(1, Math.floor((H - 1) / 2)); return [[0, 0, a, b], [W - a, 0, W, b], [0, H - b, a, H], [W - a, H - b, W, H]]; },
    H: (W, H, R) => { const a = R.ri(1, W - 2), x = R.ri(1, W - 1 - a), b = R.ri(1, Math.floor((H - 1) / 2)); return [[x, 0, x + a, b], [x, H - b, x + a, H]]; },
    Z: (W, H, R) => { const a = R.ri(1, W - 2), b = R.ri(1, H - 2); return [[W - a, 0, W, b], [0, H - b, a, H]]; },
    notch: (W, H, R) => { const b = R.ri(1, H - 2), y = R.ri(1, H - 1 - b); return [[W - R.ri(1, W - 2), y, W, y + b]]; },
    corner2: (W, H, R) => [[0, 0, R.ri(1, W - 2), R.ri(1, H - 2)], [W - R.ri(1, 2), H - R.ri(1, H - 2), W, H]],
  };
  const SHAPE_BY_LEVEL = [['L', 'notch', 'T'], ['L', 'step', 'T', 'U', 'Z', 'notch', 'corner2'], ['U', 'H', 'plus', 'step', 'Z', 'corner2', 'T']];

  function makeShape(R, L) {
    for (let t = 0; t < 60; t++) {
      const kind = R.pick(SHAPE_BY_LEVEL[L - 1]), W = R.ri(4, L === 1 ? 6 : 8), H = R.ri(3, L === 1 ? 5 : 6);
      const filled = new Set(); for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) filled.add(x + ',' + y);
      for (const [x0, y0, x1, y1] of SHAPES[kind](W, H, R)) for (let x = x0; x < x1; x++) for (let y = y0; y < y1; y++) filled.delete(x + ',' + y);
      const poly = trace(filled); if (!poly || poly.length < 6) continue;
      // the outer box must still be the full W×H (else the "?" sides are not what we think)
      const xs = poly.map(p => p[0]), ys = poly.map(p => p[1]);
      if (Math.min(...xs) !== 0 || Math.min(...ys) !== 0 || Math.max(...xs) !== W || Math.max(...ys) !== H) continue;
      return { kind, W, H, cells: filled.size, poly };
    }
    return null;
  }
  // boundary of the squares, clockwise on screen (y down), corners only (straight runs merged)
  function trace(filled) {
    const has = (x, y) => filled.has(x + ',' + y), next = new Map();
    let ok = true;
    const put = (a, b) => { const k = a.join(','); if (next.has(k)) ok = false; next.set(k, b); };
    for (const c of filled) {
      const [x, y] = c.split(',').map(Number);
      if (!has(x, y - 1)) put([x, y], [x + 1, y]);
      if (!has(x + 1, y)) put([x + 1, y], [x + 1, y + 1]);
      if (!has(x, y + 1)) put([x + 1, y + 1], [x, y + 1]);
      if (!has(x - 1, y)) put([x, y + 1], [x, y]);
    }
    if (!ok || !next.size) return null;
    const start = next.keys().next().value, pts = [];
    let cur = start.split(',').map(Number), n = 0;
    do { pts.push(cur); cur = next.get(cur.join(',')); n++; } while (cur && cur.join(',') !== start && n < 500);
    if (!cur || n !== next.size) return null;   // two pieces or a hole → not a single figure
    const out = pts.filter((p, i) => { const a = pts[(i - 1 + pts.length) % pts.length], b = pts[(i + 1) % pts.length]; return !((a[0] === p[0] && p[0] === b[0]) || (a[1] === p[1] && p[1] === b[1])); });
    return out;
  }
  // edges with their length (in squares) and direction
  const edges = poly => poly.map((p, i) => { const q = poly[(i + 1) % poly.length]; return { a: p, b: q, len: Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]), hor: p[1] === q[1] }; });

  // draw: side lengths on every side except the hidden ones ("?" on the asked one).
  // Returns '' when two labels would overlap (the caller then takes another figure).
  function drawShape(sh, unit, scale, hide, ask) {
    const s = 30, P = 44, Wp = sh.W * s + 2 * P, Hp = sh.H * s + 2 * P, E = edges(sh.poly);
    const X = x => P + x * s, Y = y => P + y * s;
    let b = `<polygon points="${sh.poly.map(([x, y]) => X(x) + ',' + Y(y)).join(' ')}" fill="#eef4ff" stroke="#222" stroke-width="2.2"/>`;
    const boxes = [];
    for (let i = 0; i < E.length; i++) {
      const e = E[i]; if (hide.has(i) && i !== ask) continue;
      const mx = (X(e.a[0]) + X(e.b[0])) / 2, my = (Y(e.a[1]) + Y(e.b[1])) / 2, dx = Math.sign(e.b[0] - e.a[0]), dy = Math.sign(e.b[1] - e.a[1]);
      const nx = dy, ny = -dx, t = i === ask ? '?' : `${e.len * scale} ${unit}`, w = i === ask ? 10 : 7 * t.length + 4;
      let x, y, anchor;
      if (e.hor) { x = mx; y = ny < 0 ? my - 7 : my + 17; anchor = 'middle'; }
      else { x = mx + nx * 6; y = my + 5; anchor = nx > 0 ? 'start' : 'end'; }
      const bx = anchor === 'middle' ? x - w / 2 : anchor === 'start' ? x : x - w, by = y - 13;
      if (bx < 1 || by < 1 || bx + w > Wp - 1 || by + 16 > Hp - 1) return '';
      if (boxes.some(o => bx < o[0] + o[2] && o[0] < bx + w && by < o[1] + 16 && o[1] < by + 16)) return '';
      // a label must not sit on another side of the figure
      if (E.some((f, j) => j !== i && (f.hor ? (Y(f.a[1]) > by && Y(f.a[1]) < by + 16 && Math.max(X(f.a[0]), X(f.b[0])) > bx && Math.min(X(f.a[0]), X(f.b[0])) < bx + w)
        : (X(f.a[0]) > bx && X(f.a[0]) < bx + w && Math.max(Y(f.a[1]), Y(f.b[1])) > by && Math.min(Y(f.a[1]), Y(f.b[1])) < by + 16)))) return '';
      boxes.push([bx, by, w]);
      b += `<text x="${x}" y="${y}" font-size="13" text-anchor="${anchor}" ${FONT}${i === ask ? ' font-weight="700" fill="#c62828"' : ''}>${t}</text>`;
    }
    return svg(Wp, Hp, b);
  }

  // ── the type: आयतांची जोड-आकृती — परिमिती, क्षेत्रफळ, '?' बाजू, कुंपण, फरशी, पूर्ण आयत ──
  T.figRect2 = { name: 'आकृती: जोड-आकृती (परिमिती, क्षेत्रफळ, ? बाजू) — 2 प्रश्न', gen(R, L, g7) {
    L = L || 2;
    let sh, E, field, unit, sq, scale, hide, ask, fig = '';
    for (let t = 0; t < 25 && !fig; t++) {
      sh = makeShape(R, L); if (!sh) return null;
      E = edges(sh.poly); field = R.r() < 0.45;
      unit = field ? 'मी' : 'सेमी'; sq = field ? 'चौ.मी.' : 'चौसेमी';
      scale = field ? R.pick(g7 ? [3, 4, 5, 6, 8, 10] : [2, 3, 4, 5, 10]) : R.pick(L === 1 && !g7 ? [1, 2] : [1, 2, 3, 4, 5]);
    // hide one horizontal and (level 2+) one vertical side — each one comes from the others
      const hor = E.map((e, i) => e.hor ? i : -1).filter(i => i >= 0), ver = E.map((e, i) => !e.hor ? i : -1).filter(i => i >= 0);
      const hH = R.pick(hor), hV = L >= 2 ? R.pick(ver) : -1; hide = new Set([hH, hV].filter(i => i >= 0));
      ask = R.pick([...hide]);
      fig = drawShape(sh, unit, scale, hide, ask);
    }
    if (!fig) return null;
    const per = E.reduce((a, e) => a + e.len, 0) * scale, area = sh.cells * scale * scale;
    const boxP = 2 * (sh.W + sh.H) * scale, boxA = sh.W * sh.H * scale * scale, shown = E.filter((e, i) => !hide.has(i)).reduce((a, e) => a + e.len, 0) * scale;
    const what = field ? R.pick(['एका शेताचा', 'एका बागेचा', 'शाळेच्या मैदानाचा', 'एका भूखंडाचा']) + ' आराखडा आकृतीत दिला आहे.' : 'दिलेल्या आकृतीतील सर्व कोन काटकोन आहेत.';
    const askLen = E[ask].len * scale;
    const u = v => nf(v) + ' ' + unit, a2 = v => nf(v) + ' ' + sq;
    const rate = field ? R.pick([10, 20, 25, 40, 50, 60, 75, 100]) : 0, rows = field ? R.pick([2, 3, 4]) : 1;
    const why = {
      sides: `लपलेली बाजू: समोरासमोरच्या बाजूंची बेरीज सारखी असते`,
      per: `परिमिती = सर्व बाजूंची बेरीज = ${E.map(e => e.len * scale).join(' + ')} = ${per} ${unit}`,
      area: `आकृतीचे आयतांत तुकडे करा (किंवा मोठ्या आयतातून कापलेला भाग वजा करा): ${sh.W * scale} × ${sh.H * scale} = ${boxA}; कापलेला भाग ${boxA - area}; ${boxA} − ${boxA - area} = ${area} ${sq}`,
    };
    const Q = {
      side: () => mk(R, { q: `${what} '?' ने दाखवलेल्या बाजूची लांबी किती?`, a: askLen, fmt: u, w: [askLen + scale, Math.abs(askLen - scale) || 2 * askLen, sh.W * scale, sh.H * scale, 2 * askLen],
        steps: [why.sides, `उत्तर: ${askLen} ${unit}`] }),
      per: () => mk(R, { q: `${what} तर आकृतीची परिमिती किती?`, a: per, fmt: u, step: scale, w: [shown, boxP === per ? per + 2 * scale : boxP, a2(per), area],
        steps: [why.sides, why.per, sh.kind === 'U' || sh.kind === 'H' || sh.kind === 'notch' ? `(आत गेलेल्या खाचेच्या दोन्ही बाजूही मोजायच्या)` : `(बाहेरच्या आयताची परिमिती ${boxP} ${unit} — जिन्यासारखी आकृती असेल तर तेवढीच येते)`] }),
      area: () => mk(R, { q: `${what} तर आकृतीचे क्षेत्रफळ किती?`, a: area, fmt: a2, step: scale * scale, w: [boxA, u(area), per, area + scale * scale * R.ri(1, 3)],
        steps: [why.sides, why.area] }),
      fill: () => mk(R, { q: `${what} या आकृतीचा पूर्ण आयत बनवण्यासाठी आणखी किती क्षेत्रफळ जोडावे लागेल?`, a: boxA - area, fmt: a2, step: scale * scale, w: [area, boxA, boxP],
        steps: [`पूर्ण आयत = ${sh.W * scale} × ${sh.H * scale} = ${boxA} ${sq}`, `आकृती = ${area} ${sq}`, `${boxA} − ${area} = ${boxA - area} ${sq}`] }),
      fence: () => field && mk(R, { q: `${what} त्याच्याभोवती ${['', 'एक', 'दोन', 'तीन', 'चार'][rows]} पदरी तारेचे कुंपण घालायचे आहे. तारेचा दर ₹${rate} प्रति मीटर असल्यास एकूण खर्च किती?`, a: per * rows * rate, fmt: v => '₹' + nf(v), step: rate * rows,
        w: [per * rate, boxP * rows * rate, area * rate, shown * rows * rate], steps: [why.per, `${rows} पदरी तार = ${per} × ${rows} = ${per * rows} मी`, `खर्च = ${per * rows} × ${rate} = ₹${nf(per * rows * rate)}`] }),
      tile: () => field && mk(R, { q: `${what} त्यात ₹${rate} प्रति चौ.मी. दराने फरशी बसवायची आहे. एकूण खर्च किती?`, a: area * rate, fmt: v => '₹' + nf(v), step: rate,
        w: [boxA * rate, per * rate, (area + scale * scale) * rate], steps: [why.area, `खर्च = ${area} × ${rate} = ₹${nf(area * rate)}`] }),
    };
    const order = (L === 1 ? [['side', 'per'], ['per', 'area'], ['side', 'area']] : L === 2 ? [['side', 'per'], ['per', 'area'], ['side', 'area'], ['area', 'fill'], ['per', 'fence'], ['area', 'tile']] : [['per', 'area'], ['area', 'fill'], ['per', 'fence'], ['area', 'tile'], ['fence', 'tile'], ['side', 'fill']]);
    const two = R.pick(order.filter(([a, b]) => Q[a]() !== false && Q[b]() !== false && (field || !['fence', 'tile'].includes(a) && !['fence', 'tile'].includes(b))));
    if (!two) return null;
    const q1 = Q[two[0]](), q2 = Q[two[1]]();
    if (!q1 || !q2) return null;
    const head = n => `📐 आकृतीवरून प्रश्न (${n}/2) — `;
    q1.q = head(1) + q1.q; q2.q = head(2) + q2.q;
    q1.fig = q2.fig = fig;
    q1.pair = q2;
    return q1;
  } };

  // lessons: 4थी भूमिती, 7वी क्षेत्रफळ (first in the list so the panel shows it)
  const add = (exam, sub, lessonStart, key) => { const g = S.GROUPS[exam] && S.GROUPS[exam][sub]; if (!g) return; const row = g.find(([l]) => l.startsWith(lessonStart)); if (row && !row[1].includes(key)) row[1].unshift(key); };
  add(4, 'गणित', 'भूमिती', 'figRect2');
  add(7, 'गणित', 'क्षेत्रफळ', 'figRect2');
  Object.assign(S.WEIGHT, { figRect2: 4 });   // ≈ 2 places in a 50-question paper = one figure with its 2 questions
})(this);
