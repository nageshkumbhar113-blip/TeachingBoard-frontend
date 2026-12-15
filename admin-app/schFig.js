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
  // 🌐 भाषा (owner 2026-11-30): S.lang = 'mr' | 'en'. t(मराठी, English) only picks words — numbers, the random draws and the
  // option order never depend on it, so one seed gives the same question (same answer letter) in every language.
  S.lang = S.lang || 'mr';
  const t = (mr, en) => (S.lang === 'en' && en !== undefined ? en : mr);
  S.withLang = (lang, fn) => { const old = S.lang; S.lang = lang; try { return fn(); } finally { S.lang = old; } };

  function mk(R, o) {
    // J4 (2026-12-10): no option shows a long decimal (66.66666666666667) — rounded to 2 places
    const cut = s => String(s).replace(/\d+\.\d{4,}/g, m => String(+(+m).toFixed(2))), fmt0 = o.fmt || (v => String(v)), fmt = v => cut(fmt0(v));
    const A = fmt(o.a), ws = [];
    const add = v => { if (v === undefined || v === null || (typeof v === 'number' && (!isFinite(v) || v <= 0))) return; const s = typeof v === 'string' ? cut(v) : fmt(v); if (s && s !== A && !ws.includes(s)) ws.push(s); };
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
    const s = 30, P = 66, Wp = sh.W * s + 2 * P, Hp = sh.H * s + 2 * P, E = edges(sh.poly);   // P ≥ the widest side label ("120 सेमी"), else the left side never fits and the type made nothing
    const X = x => P + x * s, Y = y => P + y * s;
    let b = `<polygon points="${sh.poly.map(([x, y]) => X(x) + ',' + Y(y)).join(' ')}" fill="#eef4ff" stroke="#222" stroke-width="2.2"/>`;
    const boxes = [];
    for (let i = 0; i < E.length; i++) {
      const e = E[i]; if (hide.has(i) && i !== ask) continue;
      const mx = (X(e.a[0]) + X(e.b[0])) / 2, my = (Y(e.a[1]) + Y(e.b[1])) / 2, dx = Math.sign(e.b[0] - e.a[0]), dy = Math.sign(e.b[1] - e.a[1]);
      const nx = dy, ny = -dx, t = i === ask ? '?' : `${e.len * scale} ${unit}`, w = i === ask ? 10 : 7 * (String(e.len * scale).length + 5) + 4;   // same width in every language (so the same figures are kept)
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
    for (let tr = 0; tr < 25 && !fig; tr++) {
      sh = makeShape(R, L); if (!sh) return null;
      E = edges(sh.poly); field = R.r() < 0.45;
      unit = field ? t('मी', 'm') : t('सेमी', 'cm'); sq = field ? t('चौ.मी.', 'sq.m') : t('चौसेमी', 'sq.cm');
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
    const wi = field ? R.ri(0, 3) : 0, what = field ? t(['एका शेताचा', 'एका बागेचा', 'शाळेच्या मैदानाचा', 'एका भूखंडाचा'][wi] + ' आराखडा आकृतीत दिला आहे.', `The plan of ${['a field', 'a garden', 'the school ground', 'a plot'][wi]} is given in the figure.`) : t('दिलेल्या आकृतीतील सर्व कोन काटकोन आहेत.', 'All the angles in the given figure are right angles.');
    const RS = v => t('₹' + nf(v), 'Rs. ' + nf(v));
    const askLen = E[ask].len * scale;
    const u = v => nf(v) + ' ' + unit, a2 = v => nf(v) + ' ' + sq;
    const rate = field ? R.pick([10, 20, 25, 40, 50, 60, 75, 100]) : 0, rows = field ? R.pick([2, 3, 4]) : 1;
    const why = {
      sides: t('लपलेली बाजू: समोरासमोरच्या बाजूंची बेरीज सारखी असते', 'Hidden side: the sides facing each other add up to the same length'),
      per: t(`परिमिती = सर्व बाजूंची बेरीज = ${E.map(e => e.len * scale).join(' + ')} = ${per} ${unit}`, `Perimeter = sum of all the sides = ${E.map(e => e.len * scale).join(' + ')} = ${per} ${unit}`),
      area: t(`आकृतीचे आयतांत तुकडे करा (किंवा मोठ्या आयतातून कापलेला भाग वजा करा): ${sh.W * scale} × ${sh.H * scale} = ${boxA}; कापलेला भाग ${boxA - area}; ${boxA} − ${boxA - area} = ${area} ${sq}`, `Cut the figure into rectangles (or take the cut-away part from the big rectangle): ${sh.W * scale} × ${sh.H * scale} = ${boxA}; cut-away part ${boxA - area}; ${boxA} − ${boxA - area} = ${area} ${sq}`),
    };
    const Q = {
      side: () => mk(R, { q: t(`${what} '?' ने दाखवलेल्या बाजूची लांबी किती?`, `${what} What is the length of the side marked '?'?`), a: askLen, fmt: u, w: [askLen + scale, Math.abs(askLen - scale) || 2 * askLen, sh.W * scale, sh.H * scale, 2 * askLen],
        steps: [why.sides, t(`उत्तर: ${askLen} ${unit}`, `Answer: ${askLen} ${unit}`)] }),
      per: () => mk(R, { q: t(`${what} तर आकृतीची परिमिती किती?`, `${what} What is the perimeter of the figure?`), a: per, fmt: u, step: scale, w: [shown, boxP === per ? per + 2 * scale : boxP, a2(per), area],
        steps: [why.sides, why.per, sh.kind === 'U' || sh.kind === 'H' || sh.kind === 'notch' ? t('(आत गेलेल्या खाचेच्या दोन्ही बाजूही मोजायच्या)', '(count both sides of the notch that goes inside too)') : t(`(बाहेरच्या आयताची परिमिती ${boxP} ${unit} — जिन्यासारखी आकृती असेल तर तेवढीच येते)`, `(the outer rectangle's perimeter is ${boxP} ${unit} — a staircase figure has the same)`)] }),
      area: () => mk(R, { q: t(`${what} तर आकृतीचे क्षेत्रफळ किती?`, `${what} What is the area of the figure?`), a: area, fmt: a2, step: scale * scale, w: [boxA, u(area), per, area + scale * scale * R.ri(1, 3)],
        steps: [why.sides, why.area] }),
      fill: () => mk(R, { q: t(`${what} या आकृतीचा पूर्ण आयत बनवण्यासाठी आणखी किती क्षेत्रफळ जोडावे लागेल?`, `${what} How much more area must be added to make the figure a full rectangle?`), a: boxA - area, fmt: a2, step: scale * scale, w: [area, boxA, boxP],
        steps: [t(`पूर्ण आयत = ${sh.W * scale} × ${sh.H * scale} = ${boxA} ${sq}`, `Full rectangle = ${sh.W * scale} × ${sh.H * scale} = ${boxA} ${sq}`), t(`आकृती = ${area} ${sq}`, `Figure = ${area} ${sq}`), `${boxA} − ${area} = ${boxA - area} ${sq}`, t('युक्ती: पूर्ण आयत − आकृती = उरलेला भाग', 'Trick: full rectangle − figure = the missing part')] }),
      fence: () => field && mk(R, { q: t(`${what} त्याच्याभोवती ${['', 'एक', 'दोन', 'तीन', 'चार'][rows]} पदरी तारेचे कुंपण घालायचे आहे. तारेचा दर ₹${rate} प्रति मीटर असल्यास एकूण खर्च किती?`, `${what} A fence of ${rows} rounds of wire is to be put around it. If the wire costs Rs. ${rate} per metre, what is the total cost?`), a: per * rows * rate, fmt: RS, step: rate * rows,
        w: [per * rate, boxP * rows * rate, area * rate, shown * rows * rate], steps: [why.per, t(`${rows} पदरी तार = ${per} × ${rows} = ${per * rows} मी`, `${rows} rounds of wire = ${per} × ${rows} = ${per * rows} m`), t(`खर्च = ${per * rows} × ${rate} = ₹${nf(per * rows * rate)}`, `Cost = ${per * rows} × ${rate} = Rs. ${nf(per * rows * rate)}`), t('युक्ती: कुंपण = परिमिती × पदर', 'Trick: fence = perimeter × rounds')] }),
      tile: () => field && mk(R, { q: t(`${what} त्यात ₹${rate} प्रति चौ.मी. दराने फरशी बसवायची आहे. एकूण खर्च किती?`, `${what} Tiles are to be laid in it at Rs. ${rate} per sq.m. What is the total cost?`), a: area * rate, fmt: RS, step: rate,
        w: [boxA * rate, per * rate, (area + scale * scale) * rate], steps: [why.area, t(`खर्च = ${area} × ${rate} = ₹${nf(area * rate)}`, `Cost = ${area} × ${rate} = Rs. ${nf(area * rate)}`), t('युक्ती: फरशी = क्षेत्रफळ × दर', 'Trick: tiles = area × rate')] }),
    };
    const order = (L === 1 ? [['side', 'per'], ['per', 'area'], ['side', 'area']] : L === 2 ? [['side', 'per'], ['per', 'area'], ['side', 'area'], ['area', 'fill'], ['per', 'fence'], ['area', 'tile']] : [['per', 'area'], ['area', 'fill'], ['per', 'fence'], ['area', 'tile'], ['fence', 'tile'], ['side', 'fill']]);
    const two = R.pick(order.filter(([a, b]) => Q[a]() !== false && Q[b]() !== false && (field || !['fence', 'tile'].includes(a) && !['fence', 'tile'].includes(b))));
    if (!two) return null;
    const q1 = Q[two[0]](), q2 = Q[two[1]]();
    if (!q1 || !q2) return null;
    // no '(1/2)' in the text: the app / PDF print the paper's line 'प्रश्न क्र. 12 व 13 साठी सूचना' (core/figPairs.js)
    q1.fig = q2.fig = fig;
    q1.pair = q2;
    return q1;
  } };

  // two different question kinds on one figure → q1 with q1.pair = q2
  function pairUp(R, fig, Q, order, icon) {
    // order: lists of 2 (or 3, A11) question kinds on one figure → q1.pair = q2, q2.pair = q3
    for (let t = 0; t < 12; t++) {
      const qs = R.pick(order).map(k => Q[k] && Q[k]());
      if (qs.some(q => !q)) continue;
      qs.forEach((q, i) => { q.fig = fig; if (qs[i + 1]) q.pair = qs[i + 1]; });
      return qs[0];
    }
    return null;
  }

  // ═════════════ 📊 चित्रालेख: एका चित्रालेखावर 2 प्रश्न (paper: "प्रश्न 74 व 75 साठी सूचना") ═════════════
  const ICON = {
    face: (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#ffd54f" stroke="#222" stroke-width="1.3"/><circle cx="${x - 3}" cy="${y - 2}" r="1.3" fill="#222"/><circle cx="${x + 3}" cy="${y - 2}" r="1.3" fill="#222"/><path d="M${x - 4},${y + 3} Q${x},${y + 7} ${x + 4},${y + 3}" fill="none" stroke="#222" stroke-width="1.3"/>`,
    tree: (x, y) => `<rect x="${x - 2}" y="${y + 2}" width="4" height="8" fill="#8d6e63"/><circle cx="${x}" cy="${y - 2}" r="8" fill="#43a047" stroke="#1b5e20" stroke-width="1"/>`,
    house: (x, y) => `<rect x="${x - 7}" y="${y - 1}" width="14" height="10" fill="#ffcc80" stroke="#222" stroke-width="1.2"/><path d="M${x - 9},${y} L${x},${y - 9} L${x + 9},${y} Z" fill="#e57373" stroke="#222" stroke-width="1.2"/>`,
    book: (x, y) => `<rect x="${x - 8}" y="${y - 8}" width="16" height="16" rx="1" fill="#64b5f6" stroke="#222" stroke-width="1.2"/><line x1="${x}" y1="${y - 8}" x2="${x}" y2="${y + 8}" stroke="#222" stroke-width="1.2"/>`,
    sack: (x, y) => `<path d="M${x - 7},${y - 6} Q${x},${y - 11} ${x + 7},${y - 6} L${x + 8},${y + 8} L${x - 8},${y + 8} Z" fill="#d7ccc8" stroke="#222" stroke-width="1.2"/>`,
    bus: (x, y) => `<rect x="${x - 9}" y="${y - 6}" width="18" height="11" rx="2" fill="#ffb74d" stroke="#222" stroke-width="1.2"/><circle cx="${x - 5}" cy="${y + 6}" r="2.2" fill="#222"/><circle cx="${x + 5}" cy="${y + 6}" r="2.2" fill="#222"/>`,
    fruit: (x, y) => `<circle cx="${x}" cy="${y + 1}" r="8" fill="#ef5350" stroke="#222" stroke-width="1.2"/><path d="M${x},${y - 7} q3,-4 6,-3" fill="none" stroke="#2e7d32" stroke-width="1.6"/>`,
  };
  // [शीर्षक, ओळी, चित्र, काय मोजतो, वाक्य]
  const PICT = [
    ['खेळ', ['क्रिकेट', 'कबड्डी', 'खो-खो', 'फुटबॉल', 'हॉकी'], 'face', 'विद्यार्थी', 'एका शाळेत कोणता खेळ किती विद्यार्थी खेळतात ते चित्रालेखात दाखवले आहे.', 'Game', ['Cricket', 'Kabaddi', 'Kho-kho', 'Football', 'Hockey'], 'students', 'The pictograph shows how many students of a school play each game.'],
    ['वाद्य', ['तबला', 'हार्मोनियम', 'बासरी', 'गिटार'], 'face', 'विद्यार्थी', 'संगीत वर्गात वाद्य शिकणारे विद्यार्थी चित्रालेखात दाखवले आहेत.', 'Instrument', ['Tabla', 'Harmonium', 'Flute', 'Guitar'], 'students', 'The pictograph shows the students learning each instrument in a music class.'],
    ['शाळा', ['ज्ञानदा विद्यालय', 'विद्यानिकेतन', 'जि.प. शाळा', 'साधना विद्यालय'], 'tree', 'झाडे', 'वृक्षारोपण कार्यक्रमात शाळांनी लावलेली झाडे चित्रालेखात दाखवली आहेत.', 'School', ['Dnyanada Vidyalaya', 'Vidyaniketan', 'Z.P. School', 'Sadhana Vidyalaya'], 'trees', 'The pictograph shows the trees planted by schools in a tree-planting programme.'],
    ['रेशनकार्ड', ['पांढरे', 'पिवळे', 'केशरी'], 'house', 'घरे', 'एका गावात कोणत्या रंगाचे रेशनकार्ड किती घरांकडे आहे ते चित्रालेखात दाखवले आहे.', 'Ration card', ['White', 'Yellow', 'Saffron'], 'houses', 'The pictograph shows how many houses in a village have each colour of ration card.'],
    ['वार', ['सोमवार', 'मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार'], 'book', 'पुस्तके', 'वाचनालयातून दररोज दिलेली पुस्तके चित्रालेखात दाखवली आहेत.', 'Day', ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], 'books', 'The pictograph shows the books given out by a library each day.'],
    ['शेतकरी', ['रामराव', 'सुदाम', 'गणपत', 'बाळू'], 'sack', 'पोती', 'शेतकऱ्यांनी बाजारात विकलेली धान्याची पोती चित्रालेखात दाखवली आहेत.', 'Farmer', ['Ramrao', 'Sudam', 'Ganpat', 'Balu'], 'sacks', 'The pictograph shows the sacks of grain the farmers sold in the market.'],
    ['गाव', ['शिरूर', 'वडगाव', 'पिंपळगाव', 'नांदगाव', 'केळगाव'], 'bus', 'प्रवासी', 'एका दिवसात प्रत्येक गावातून एस.टी.ने गेलेले प्रवासी चित्रालेखात दाखवले आहेत.', 'Village', ['Shirur', 'Vadgaon', 'Pimpalgaon', 'Nandgaon', 'Kelgaon'], 'passengers', 'The pictograph shows the passengers who travelled by S.T. bus from each village in a day.'],
    ['फळ', ['आंबा', 'चिकू', 'पेरू', 'संत्री'], 'fruit', 'डझन', 'एका फळविक्रेत्याने आठवड्यात विकलेली फळे (डझन) चित्रालेखात दाखवली आहेत.', 'Fruit', ['Mango', 'Chikoo', 'Guava', 'Orange'], 'dozens', 'The pictograph shows the fruits (in dozens) a fruit seller sold in a week.'],
  ];
  function pictoSvg(title, cats, icon, what, n, sc) {
    const LW = 136, RH = 30, IW = 24, cols = Math.max(...n.map(Math.ceil)), W = LW + cols * IW + 20, H = (cats.length + 1) * RH + 40;
    let b = `<rect x="1" y="1" width="${W - 2}" height="${(cats.length + 1) * RH}" fill="#fff" stroke="#222" stroke-width="1.5"/><line x1="${LW}" y1="1" x2="${LW}" y2="${(cats.length + 1) * RH + 1}" stroke="#222" stroke-width="1.5"/>`;
    b += `<text x="${LW / 2}" y="${RH / 2 + 5}" font-size="14" font-weight="700" text-anchor="middle" ${FONT}>${title}</text><text x="${LW + (W - LW) / 2}" y="${RH / 2 + 5}" font-size="14" font-weight="700" text-anchor="middle" ${FONT}>${what}</text>`;
    cats.forEach((c, i) => {
      const y = (i + 1) * RH; b += `<line x1="1" y1="${y}" x2="${W - 1}" y2="${y}" stroke="#222" stroke-width="1"/><text x="8" y="${y + RH / 2 + 5}" font-size="13" ${FONT}>${c}</text>`;
      const full = Math.floor(n[i]);
      for (let k = 0; k < full; k++) b += ICON[icon](LW + 14 + k * IW, y + RH / 2);
      if (n[i] > full) { const x = LW + 14 + full * IW, id = 'h' + i + Math.round(x); b += `<clipPath id="${id}"><rect x="${x - 12}" y="${y}" width="12" height="${RH}"/></clipPath><g clip-path="url(#${id})">${ICON[icon](x, y + RH / 2)}</g>`; }
    });
    const sy = (cats.length + 1) * RH + 24;
    b += `<text x="4" y="${sy}" font-size="13" ${FONT}>${t('प्रमाण', 'Scale')}: 1</text>${ICON[icon](72, sy - 5)}<text x="86" y="${sy}" font-size="13" ${FONT}>= ${sc} ${what}</text>`;
    return svg(W, H, b);
  }
  // A11 (2026 paper Q47–49): one pictograph, 3 questions; pictoPair = 2 questions
  function pictoGen(R, L, g7, three) {
    L = L || 2;
    const PK = R.pick(PICT), [, cats0, icon, whatMr] = PK, ix = R.shuffle([...cats0.keys()]).slice(0, R.ri(Math.min(4, cats0.length), cats0.length));
    const title = t(PK[0], PK[5]), cats = ix.map(k => t(cats0[k], PK[6][k])), what = t(whatMr, PK[7]), intro = t(PK[4], PK[8]);
    // प्रमाण that fits the story (no 3,500 students in a music class): easy → the first ones
    const SC = { 'विद्यार्थी': [2, 5, 10, 20, 25, 50], 'झाडे': [5, 10, 20, 25, 50, 100], 'घरे': [5, 10, 20, 50, 100], 'पुस्तके': [2, 5, 10, 20], 'पोती': [2, 5, 10, 20, 25], 'प्रवासी': [5, 10, 20, 25, 50], 'डझन': [2, 5, 10, 20] }[whatMr];
    const sc = R.pick(L === 1 && !g7 ? SC.slice(0, 3) : L === 2 ? SC.slice(1, 5) : SC.slice(2));
    const half = L >= 2 && sc % 2 === 0 && R.r() < 0.5;   // अर्धे चित्र = अर्धी संख्या
    const n = cats.map(() => R.ri(1, 7) + (half && R.r() < 0.4 ? 0.5 : 0));
    if (new Set(n).size < n.length) return null;
    const fig = pictoSvg(title, cats, icon, what, n, sc), v = i => n[i] * sc, tot = n.reduce((a, b) => a + b, 0) * sc;
    const pic = x => x % 1 ? t(`${Math.floor(x)} पूर्ण व 1 अर्धे चित्रे`, `${Math.floor(x)} full and 1 half pictures`) : t(`${x} चित्रे`, `${x} pictures`);
    const hi = n.indexOf(Math.max(...n)), lo = n.indexOf(Math.min(...n));
    const [i, j] = R.shuffle([...cats.keys()]).slice(0, 2);
    const k4 = cats.length >= 4 ? R.shuffle([...cats.keys()]).slice(0, 4) : null;
    const halfNote = half ? t(` (अर्धे चित्र = ${sc / 2} ${what})`, ` (half picture = ${sc / 2} ${what})`) : '';
    const Q = {
      row: () => mk(R, { q: t(`${intro} "${cats[i]}" साठी किती ${what} आहेत?${halfNote}`, `${intro} How many ${what} are there for "${cats[i]}"?${halfNote}`), a: v(i), w: [n[i], v(i) + sc, Math.max(sc, v(i) - sc), Math.floor(n[i]) * sc], steps: [`${pic(n[i])} × ${sc} = ${v(i)}`, t('युक्ती: चित्रे मोजा आणि प्रमाणाने गुणा', 'Trick: count the pictures and multiply by the scale')] }),
      total: () => mk(R, { q: t(`${intro} एकूण ${what} किती?`, `${intro} How many ${what} are there in all?`), a: tot, w: [tot / sc, tot + sc, tot - sc, tot + 2 * sc], step: sc, steps: [t(`एकूण चित्रे = ${n.reduce((a, b) => a + b, 0)}`, `Total pictures = ${n.reduce((a, b) => a + b, 0)}`), `× ${sc} = ${tot}`, t('युक्ती: आधी सगळी चित्रे मोजा, मग एकदाच प्रमाणाने गुणा', 'Trick: first count all the pictures, then multiply by the scale once')] }),
      diff: () => mk(R, { q: t(`${intro} "${cats[i]}" आणि "${cats[j]}" यांत किती ${what} चा फरक आहे?`, `${intro} What is the difference between the ${what} of "${cats[i]}" and "${cats[j]}"?`), a: Math.abs(v(i) - v(j)), w: [Math.abs(n[i] - n[j]), v(i) + v(j), Math.abs(v(i) - v(j)) + sc], step: sc, steps: [t(`चित्रांचा फरक = ${Math.abs(n[i] - n[j])}`, `Difference in pictures = ${Math.abs(n[i] - n[j])}`), `× ${sc} = ${Math.abs(v(i) - v(j))}`, t('युक्ती: आधी चित्रांचा फरक, मग प्रमाणाने गुणा', 'Trick: first the difference in pictures, then multiply by the scale')] }),
      times: () => { const p = R.shuffle([...cats.keys()]).find(a => cats.some((_, b) => b !== a && n[a] % n[b] === 0 && n[a] / n[b] >= 2)); if (p === undefined) return null; const q = [...cats.keys()].find(b => b !== p && n[p] % n[b] === 0 && n[p] / n[b] >= 2); const tm2 = n[p] / n[q];
        return mk(R, { q: t(`${intro} "${cats[p]}" च्या ${what}, "${cats[q]}" च्या ${what} च्या किती पट आहेत?`, `${intro} The ${what} of "${cats[p]}" are how many times the ${what} of "${cats[q]}"?`), a: tm2, fmt: x => t(x + ' पट', x + ' times'), w: [tm2 + 1, tm2 - 1 || tm2 + 2, n[p] + n[q], tm2 * 2], steps: [`${v(p)} ÷ ${v(q)} = ${tm2}`, t('युक्ती: चित्रांची संख्याच भागली तरी चालते', 'Trick: you can simply divide the numbers of pictures')] }); },
      most: () => mk(R, { q: t(`${intro} सर्वांत जास्त आणि सर्वांत कमी ${what} यांतील फरक किती?`, `${intro} What is the difference between the most and the fewest ${what}?`), a: v(hi) - v(lo), w: [n[hi] - n[lo], v(hi) + v(lo), v(hi)], step: sc, steps: [t(`जास्त: ${cats[hi]} = ${v(hi)}, कमी: ${cats[lo]} = ${v(lo)}`, `Most: ${cats[hi]} = ${v(hi)}, fewest: ${cats[lo]} = ${v(lo)}`), `${v(hi)} − ${v(lo)} = ${v(hi) - v(lo)}`, t('युक्ती: सर्वांत लांब व सर्वांत लहान ओळ शोधा', 'Trick: find the longest and the shortest row')] }),
      four: () => { if (!k4) return null; const [a, b, c, d] = k4, s1 = v(a) + v(b), s2 = v(c) + v(d); if (s1 === s2) return null;
        return mk(R, { q: t(`${intro} "${cats[a]}" व "${cats[b]}" यांच्या एकूण ${what}, "${cats[c]}" व "${cats[d]}" यांच्या एकूण ${what} पेक्षा किती ${s1 > s2 ? 'जास्त' : 'कमी'} आहेत?`, `${intro} By how much are the ${what} of "${cats[a]}" and "${cats[b]}" together ${s1 > s2 ? 'more' : 'less'} than those of "${cats[c]}" and "${cats[d]}" together?`), a: Math.abs(s1 - s2), w: [Math.abs(s1 - s2) / sc, s1 + s2, Math.abs(s1 - s2) + sc], step: sc,
          steps: [`${cats[a]} + ${cats[b]} = ${v(a)} + ${v(b)} = ${s1}`, `${cats[c]} + ${cats[d]} = ${v(c)} + ${v(d)} = ${s2}`, t(`फरक = ${Math.abs(s1 - s2)}`, `Difference = ${Math.abs(s1 - s2)}`), t('युक्ती: दोन्ही जोड्यांची बेरीज वेगळी करा, मग वजा करा', 'Trick: add each pair separately, then subtract')] }); },
      draw: () => { const add = R.ri(2, 6) * sc; return mk(R, { q: t(`${intro} "${cats[i]}" मध्ये आणखी ${add} ${what} वाढले तर त्या ओळीत एकूण किती चित्रे काढावी लागतील?`, `${intro} If ${add} more ${what} are added to "${cats[i]}", how many pictures will that row have in all?`), a: n[i] + add / sc, fmt: x => t(x + ' चित्रे', x + ' pictures'), w: [add / sc, n[i] + add / sc + 1, (n[i] + add / sc) * sc], steps: [t(`आधी ${pic(n[i])}`, `Before: ${pic(n[i])}`), t(`${add} ÷ ${sc} = ${add / sc} चित्रे जास्त`, `${add} ÷ ${sc} = ${add / sc} more pictures`), t(`एकूण ${n[i] + add / sc} चित्रे`, `In all ${n[i] + add / sc} pictures`), t('युक्ती: वाढलेली संख्या ÷ प्रमाण = वाढलेली चित्रे', 'Trick: added number ÷ scale = added pictures')] }); },
    };
    const order = L === 1 ? [['row', 'total'], ['row', 'diff'], ['total', 'most']] : L === 2 ? [['row', 'diff'], ['total', 'times'], ['most', 'four'], ['row', 'times'], ['diff', 'total']] : [['four', 'times'], ['draw', 'four'], ['times', 'most'], ['draw', 'total']];
    const order3 = L === 1 ? [['row', 'total', 'diff'], ['row', 'diff', 'most']] : L === 2 ? [['row', 'diff', 'times'], ['total', 'most', 'four'], ['row', 'times', 'total']] : [['four', 'times', 'draw'], ['draw', 'total', 'most'], ['times', 'four', 'diff']];
    return pairUp(R, fig, Q, three ? order3 : order, '📊');
  }
  T.pictoPair = { name: 'चित्रालेख — एका चित्रालेखावर 2 प्रश्न', gen: (R, L, g7) => pictoGen(R, L, g7, false) };
  T.pictoSet = { name: 'चित्रालेख — एका चित्रालेखावर 3 प्रश्न (प्रश्न 47–49 सारखे)', gen: (R, L, g7) => pictoGen(R, L, g7, true) };

  // ═════════════ 🕒 घड्याळ: घड्याळे वेगवेगळी (अंक / रोमन / फक्त खुणा / 12-3-6-9) + 2 प्रश्न ═════════════
  const ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  function clockFace(cx, cy, h, m, style, label) {
    let b = `<circle cx="${cx}" cy="${cy}" r="66" fill="#fff" stroke="#222" stroke-width="3"/>`;
    for (let i = 1; i <= 60; i++) { const a = i * Math.PI / 30 - Math.PI / 2, big = i % 5 === 0; if (style === 'ticks' || big) b += `<line x1="${(cx + (big ? 56 : 60) * Math.cos(a)).toFixed(1)}" y1="${(cy + (big ? 56 : 60) * Math.sin(a)).toFixed(1)}" x2="${(cx + 64 * Math.cos(a)).toFixed(1)}" y2="${(cy + 64 * Math.sin(a)).toFixed(1)}" stroke="#222" stroke-width="${big ? 2.5 : 1}"/>`; }
    for (let i = 1; i <= 12; i++) {
      if (style === 'ticks' || (style === 'quarter' && i % 3)) continue;
      const a = i * Math.PI / 6 - Math.PI / 2, t = style === 'roman' ? ROM[i] : i;
      b += `<text x="${(cx + 45 * Math.cos(a)).toFixed(1)}" y="${(cy + 5 + 45 * Math.sin(a)).toFixed(1)}" font-size="${style === 'roman' ? 11 : 14}" text-anchor="middle" font-family="Times New Roman, serif" font-weight="700">${t}</text>`;
    }
    const ha = ((h % 12) + m / 60) * Math.PI / 6 - Math.PI / 2, ma = m * Math.PI / 30 - Math.PI / 2;
    b += `<line x1="${cx}" y1="${cy}" x2="${(cx + 32 * Math.cos(ha)).toFixed(1)}" y2="${(cy + 32 * Math.sin(ha)).toFixed(1)}" stroke="#222" stroke-width="5" stroke-linecap="round"/>`;
    b += `<line x1="${cx}" y1="${cy}" x2="${(cx + 52 * Math.cos(ma)).toFixed(1)}" y2="${(cy + 52 * Math.sin(ma)).toFixed(1)}" stroke="#222" stroke-width="3" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="4"/>`;
    if (label) b += `<text x="${cx}" y="${cy + 88}" font-size="14" font-weight="700" text-anchor="middle" ${FONT}>${label}</text>`;
    return b;
  }
  const tm = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
  const h12 = x => ((x % 12) + 12) % 12 || 12;
  const addMin = (h, m, d) => { const t = ((h % 12) * 60 + m + d + 720 * 4) % 720; return [h12(Math.floor(t / 60)), t % 60]; };
  const dur = d => t(d >= 60 ? `${Math.floor(d / 60)} तास${d % 60 ? ' ' + (d % 60) + ' मिनिटे' : ''}` : d + ' मिनिटे', d >= 60 ? `${Math.floor(d / 60)} ${Math.floor(d / 60) === 1 ? 'hour' : 'hours'}${d % 60 ? ' ' + (d % 60) + ' minutes' : ''}` : d + ' minutes');
  const sayTime = (h, m) => t(m === 15 ? `सव्वा ${h}` : m === 30 ? (h === 1 ? 'दीड' : h === 2 ? 'अडीच' : `साडे ${h}`) : m === 45 ? `पावणे ${h12(h + 1)}` : m === 0 ? `${h} वाजले` : tm(h, m),
    m === 15 ? `quarter past ${h}` : m === 30 ? `half past ${h}` : m === 45 ? `quarter to ${h12(h + 1)}` : m === 0 ? `${h} o'clock` : tm(h, m));
  T.clockPair = { name: 'घड्याळ — वेगवेगळी घड्याळे, एका आकृतीवर 2 प्रश्न', gen(R, L, g7) {
    L = L || 2;
    const style = R.pick(L === 1 ? ['arabic', 'arabic', 'roman'] : ['arabic', 'roman', 'quarter', 'ticks']);
    const step = L === 1 && !g7 ? 15 : 5;
    const h = R.ri(1, 12), m = R.ri(0, 59 / step | 0) * step;
    const part = R.pick(h >= 6 && h <= 11 ? ['सकाळी'] : h === 12 || h <= 4 ? ['दुपारी'] : ['संध्याकाळी']), partW = t(part, { 'सकाळी': 'morning', 'दुपारी': 'afternoon', 'संध्याकाळी': 'evening' }[part]);
    const pm = part !== 'सकाळी' && !(part === 'दुपारी' && h === 12) ? 12 : 0;
    const two = L >= 2 && R.r() < 0.5;
    const [whoMr, f, whoEn] = R.pick([['रिया', 1, 'Riya'], ['समीर', 0, 'Sameer'], ['आर्यन', 0, 'Aryan'], ['सई', 1, 'Sai'], ['ओम', 0, 'Om'], ['प्राची', 1, 'Prachi']]), who = t(whoMr, whoEn), pron = f ? 'she' : 'he';
    const g = (a, b) => f ? a : b;
    const act = R.pick([[`अभ्यासाला ${g('बसली', 'बसला')}`, 'अभ्यास संपवला', 'sat down to study', `${pron} finished studying`], [`शाळेत ${g('पोहोचली', 'पोहोचला')}`, 'शाळा सुटली', 'reached school', 'school got over'], [`बागेत खेळायला ${g('गेली', 'गेला')}`, `घरी परत ${g('आली', 'आला')}`, 'went to play in the garden', `${pron} came back home`], ['प्रवास सुरू केला', `गावाला ${g('पोहोचली', 'पोहोचला')}`, 'started a journey', `${pron} reached the village`]]);
    const d = two ? R.ri(L === 2 ? 3 : 5, L === 2 ? 30 : 60) * 5 : 0, [h2, m2] = addMin(h, m, d);
    const sw = (hh, mm) => mm % 5 === 0 && mm / 5 >= 1 && mm / 5 <= 12 ? tm(mm / 5, (hh % 12) * 5) : tm(h12(hh + 1), mm);   // काटे उलटे वाचले
    let fig, intro;
    if (two) { fig = svg(340, 180, clockFace(80, 76, h, m, style, t('सुरुवात', 'Start')) + clockFace(255, 76, h2, m2, style, t('शेवट', 'End'))); intro = t(`${who} ${part} ${act[0]} ती वेळ पहिल्या घड्याळात आणि ${act[1]} ती वेळ दुसऱ्या घड्याळात दाखवली आहे.`, `The first clock shows the time when ${who} ${act[2]} in the ${partW}, and the second clock shows the time when ${act[3]}.`); }
    else { fig = svg(160, 160, clockFace(80, 80, h, m, style)); intro = t(`आकृतीतील घड्याळ ${part}ची वेळ दाखवते.`, `The clock in the figure shows a time in the ${partW}.`); }
    const after = R.pick([20, 25, 35, 40, 45, 50, 70, 85, 95]), before = R.pick([10, 20, 25, 35, 40, 55]);
    const [ah, am] = addMin(h, m, after), [bh, bm] = addMin(h, m, -before);
    const AN = k => t({ r: 'काटकोन', s: 'सरळकोन', z: 'शून्य कोन (काटे एकावर एक)', a: 'लघुकोन', o: 'विशालकोन' }[k], { r: 'right angle', s: 'straight angle', z: 'zero angle (hands one on the other)', a: 'acute angle', o: 'obtuse angle' }[k]);
    const angle = m === 0 ? AN(({ 3: 'r', 9: 'r', 6: 's', 12: 'z' })[h] || ([1, 2, 10, 11].includes(h) ? 'a' : 'o')) : null;
    const Q = {
      read: () => mk(R, { q: t(`${intro} घड्याळात किती वाजले आहेत?`, `${intro} What time does the clock show?`), a: m % 15 === 0 && L === 1 ? sayTime(h, m) : tm(h, m), w: m % 15 === 0 && L === 1 ? [sayTime(h12(h + 1), m), sayTime(h, (m + 30) % 60), sayTime(h12(h - 1), m), t(`${h} वाजले`, `${h} o'clock`)] : [sw(h, m), tm(h12(h + 1), m), tm(h, (m + 30) % 60), tm(h12(h - 1), m)],
        steps: [t('लहान काटा = तास, मोठा काटा = मिनिटे', 'Short hand = hours, long hand = minutes'), t(`मोठा काटा ${m / 5 || 12} वर → ${m} मिनिटे`, `The long hand is on ${m / 5 || 12} → ${m} minutes`), t(`उत्तर: ${tm(h, m)}`, `Answer: ${tm(h, m)}`), t('युक्ती: मोठ्या काट्याचा आकडा × 5 = मिनिटे', 'Trick: the number at the long hand × 5 = minutes')] }),
      after: () => mk(R, { q: t(`${two ? 'पहिल्या घड्याळातल्या वेळेनंतर' : intro + ' या वेळेनंतर'} ${dur(after)}नी किती वाजतील?`, two ? `What will the time be ${dur(after)} after the time on the first clock?` : `${intro} What will the time be ${dur(after)} after this time?`), a: tm(ah, am), w: [tm(h12(ah + 1), am), tm(ah, (am + 10) % 60), tm(h12(ah - 1), am), tm(...addMin(h, m, -after))], steps: [`${tm(h, m)} + ${dur(after)} = ${tm(ah, am)}`, t('युक्ती: आधी तास मिळवा, मग मिनिटे; 60 मिनिटे झाली की 1 तास', 'Trick: add the hours first, then the minutes; 60 minutes make 1 hour')] }),
      before: () => mk(R, { q: t(`${intro} ${dur(before)}पूर्वी किती वाजले होते?`, `${intro} What was the time ${dur(before)} before it?`), a: tm(bh, bm), w: [tm(...addMin(h, m, before)), tm(h12(bh - 1), bm), tm(bh, (bm + 10) % 60)], steps: [`${tm(h, m)} − ${dur(before)} = ${tm(bh, bm)}`, t('युक्ती: मिनिटे कमी पडली तर 1 तास = 60 मिनिटे उसने घ्या', 'Trick: if the minutes are not enough, borrow 1 hour = 60 minutes')] }),
      h24: () => mk(R, { q: t(`${intro} ही वेळ 24 तासांच्या पद्धतीने कशी लिहाल?`, `${intro} How will you write this time in the 24-hour clock?`), a: tm(h + pm === 24 ? 12 : h + pm, m).padStart(5, '0'), w: [tm(h, m).padStart(5, '0'), tm((h + 12) % 24, m).padStart(5, '0'), tm(h + pm + 1 > 23 ? 1 : h + pm + 1, m).padStart(5, '0'), tm(h + pm === 24 ? 12 : h + pm, (m + 30) % 60).padStart(5, '0')],
        steps: [part === 'सकाळी' || h === 12 ? t('म.पू. (सकाळ) आणि दुपारचे 12 तसेच लिहितात', 'a.m. times (morning) and 12 noon are written as they are') : t(`म.उ. वेळेत 12 मिळवा: ${h} + 12 = ${h + 12}`, `Add 12 to a p.m. time: ${h} + 12 = ${h + 12}`), t(`उत्तर: ${tm(h + pm === 24 ? 12 : h + pm, m).padStart(5, '0')}`, `Answer: ${tm(h + pm === 24 ? 12 : h + pm, m).padStart(5, '0')}`), t('युक्ती: दुपारी 1 नंतरच्या वेळेत 12 मिळवा', 'Trick: after 1 p.m., add 12')] }),
      toHour: () => m && mk(R, { q: t(`${intro} पुढचा पूर्ण तास (${h12(h + 1)} वाजायला) किती मिनिटे बाकी आहेत?`, `${intro} How many minutes are left for the next full hour (${h12(h + 1)} o'clock)?`), a: 60 - m, fmt: v => t(v + ' मिनिटे', v + ' minutes'), w: [m, 60 - m + 5, Math.abs(60 - m - 5) || 55], steps: [t(`60 − ${m} = ${60 - m} मिनिटे`, `60 − ${m} = ${60 - m} minutes`), t('युक्ती: एका तासात 60 मिनिटे', 'Trick: an hour has 60 minutes')] }),
      angle: () => angle && mk(R, { q: t(`${intro} दोन्ही काट्यांमध्ये कोणत्या प्रकारचा कोन झाला आहे?`, `${intro} What type of angle do the two hands make?`), a: angle, w: ['r', 'a', 'o', 's'].map(AN), steps: [t('3 किंवा 9 वाजता काटकोन, 6 वाजता सरळकोन', 'At 3 or 9 o\'clock a right angle, at 6 o\'clock a straight angle'), t(`${h} वाजता: ${angle}`, `At ${h} o'clock: ${angle}`), t('युक्ती: 3 अंकांचे अंतर = काटकोन', 'Trick: 3 numbers apart = right angle')] }),
      dur: () => two && mk(R, { q: t(`${intro} यासाठी किती वेळ लागला?`, `${intro} How long did it take?`), a: dur(d), w: [dur(d + 60), dur(Math.abs(d - 5) || d + 10), dur(d + 5), dur(Math.max(5, 60 - d % 60) + Math.floor(d / 60) * 60)], steps: [t(`${tm(h, m)} ते ${tm(h2, m2)}`, `${tm(h, m)} to ${tm(h2, m2)}`), `= ${dur(d)}`, t('युक्ती: पुढच्या पूर्ण तासापर्यंत मोजा, मग उरलेले', 'Trick: count up to the next full hour, then the rest')] }),
      end: () => two && mk(R, { q: t(`${intro} शेवटची वेळ 24 तासांच्या पद्धतीने कोणती?`, `${intro} What is the end time in the 24-hour clock?`), a: (() => { const t = (h + pm) * 60 + m + d; return tm(Math.floor(t / 60) % 24, t % 60).padStart(5, '0'); })(),
        w: [tm(h2, m2).padStart(5, '0'), tm((h2 + 11) % 24 || 12, m2).padStart(5, '0'), tm(h2, (m2 + 5) % 60).padStart(5, '0')], steps: [t(`सुरुवात ${tm(h, m)} + ${dur(d)}`, `Start ${tm(h, m)} + ${dur(d)}`), t('युक्ती: दुपारी 12 नंतरच्या वेळेत 12 मिळवा', 'Trick: add 12 to a time after 12 noon')] }),
      half: () => two && mk(R, { q: t(`${intro} ${who}ने अर्धा तास आधी सुरुवात केली असती तर किती वेळ लागला असता?`, `${intro} If ${who} had started half an hour earlier, how long would it have taken?`), a: dur(d + 30), w: [dur(d), dur(Math.max(5, d - 30)), dur(d + 60)], steps: [t(`आधीचा वेळ ${dur(d)}`, `Time before: ${dur(d)}`), t(`+ 30 मिनिटे = ${dur(d + 30)}`, `+ 30 minutes = ${dur(d + 30)}`), t('युक्ती: लवकर सुरुवात = जास्त वेळ', 'Trick: an earlier start = a longer time')] }),
    };
    const order = two ? (L === 2 ? [['read', 'dur'], ['dur', 'after'], ['read', 'end']] : [['dur', 'end'], ['dur', 'half'], ['end', 'half']])
      : L === 1 ? [['read', 'after'], ['read', 'toHour'], ['read', 'angle']] : [['read', 'h24'], ['after', 'before'], ['h24', 'toHour'], ['read', 'angle'], ['before', 'h24']];
    return pairUp(R, fig, Q, order, '🕒');
  } };

  // ═════════════ ⭕ वर्तुळ: 3 प्रकारच्या आकृत्या, प्रत्येकीवर 2 प्रश्न ═════════════
  //  parts — केंद्र, व्यास, त्रिज्या, जीवा, आत/बाहेरचे बिंदू (बिंदू दरवेळी वेगळ्या जागी, अक्षरे वेगळी)
  //  box   — आयतात एकमेकांना स्पर्श करणारी समान वर्तुळे (ओळी × स्तंभ)
  //  ring  — एककेंद्री वर्तुळे (आतली/बाहेरची त्रिज्या, कड्याची रुंदी)
  const LET = 'ABCDEFGHJKLMNPQRSTUVWXYZ'.split('');
  const segD = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
  const angGap = (a, b) => { const d = Math.abs(((a - b) % 360 + 360) % 360); return Math.min(d, 360 - d); };
  const lbl = (x, y, t, o) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${(o && o.fs) || 14}" text-anchor="middle" ${FONT}${o && o.red ? ' font-weight="700" fill="#c62828"' : ' font-weight="700"'}>${t}</text>`;
  const dot = (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="#222"/>`;
  const line = (a, b, dash) => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="#222" stroke-width="2"${dash ? ' stroke-dasharray="5 4"' : ''}/>`;
  // a length written beside a segment (on the side away from the centre point c)
  const sideLbl = (a, b, t, c) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const l = Math.hypot(nx, ny); nx /= l; ny /= l; if (c && (mx + nx - c[0]) ** 2 + (my + ny - c[1]) ** 2 < (mx - nx - c[0]) ** 2 + (my - ny - c[1]) ** 2) { nx = -nx; ny = -ny; } return lbl(mx + nx * 14, my + ny * 14 + 5, t, { fs: 12, red: t.startsWith('?') }); };

  function circleParts(R, L, g7) {
    const cx = 150, cy = 130, r = 85, C = [cx, cy], P = (a, k) => [cx + k * r * Math.cos(a * Math.PI / 180), cy + k * r * Math.sin(a * Math.PI / 180)];
    for (let t = 0; t < 80; t++) {
      const d0 = R.ri(0, 179), tri = L === 3;
      const ang = [d0, d0 + 180];
      const put = (min) => { for (let k = 0; k < 40; k++) { const a = R.ri(0, 359); if (ang.every(b => angGap(a, b) >= min)) { ang.push(a); return a; } } return null; };
      const r1 = put(28), r2 = put(28); if (r1 === null || r2 === null) continue;
      if (angGap(r1, r2) < (tri ? 50 : 40) || angGap(r1, r2) > (tri ? 140 : 150)) continue;   // two radii in one line would look like a second diameter
      const ch = [];
      if (tri) ch.push([r1, r2]);
      while (ch.length < 2) { const a = put(24); if (a === null) break; const b = put(24); if (b === null) break; if (angGap(a, b) < 50 || angGap(a, b) > 145) { ang.splice(-2); continue; } ch.push([a, b]); }
      if (ch.length < 2) continue;
      const extra = R.r() < 0.4 ? put(24) : null;
      // segments: [name points, kind]
      const names = R.shuffle(LET.slice()), O = R.pick(['O', 'P', 'M', 'K', 'C']), used = names.filter(x => x !== O);
      const nameOf = new Map(); ang.forEach((a, i) => nameOf.set(a, used[i]));
      const segs = [[nameOf.get(d0), nameOf.get(d0 + 180), 'diam', P(d0, 1), P(d0 + 180, 1)], [O, nameOf.get(r1), 'rad', C, P(r1, 1)], [O, nameOf.get(r2), 'rad', C, P(r2, 1)],
        ...ch.map(([a, b]) => [nameOf.get(a), nameOf.get(b), 'chord', P(a, 1), P(b, 1)])];
      // points inside / outside, away from every segment and label
      let k = ang.length; const inP = [], outP = [], nIn = R.ri(1, L === 1 ? 1 : 2), nOut = R.ri(1, 2);
      for (let z = 0; z < 60 && (inP.length < nIn || outP.length < nOut); z++) {
        const isIn = inP.length < nIn, a = R.ri(0, 359), p = P(a, isIn ? 0.35 + R.r() * 0.35 : 1.24 + R.r() * 0.08);
        if (p[0] < 16 || p[0] > 284 || p[1] < 18 || p[1] > 244) continue;
        if (segs.some(s => segD(p, s[3], s[4]) < 16) || [...inP, ...outP].some(q => Math.hypot(p[0] - q[1][0], p[1] - q[1][1]) < 30)) continue;
        if (!isIn && ang.some(b => angGap(a, b) < 16)) continue;
        if (isIn && Math.hypot(p[0] - cx, p[1] - cy) < 28) continue;
        (isIn ? inP : outP).push([used[k++], p]);
      }
      if (inP.length < nIn || outP.length < nOut) continue;
      // centre letter in the widest gap between the lines that leave the centre
      const dirs = [d0, d0 + 180, r1, r2].map(a => ((a % 360) + 360) % 360).sort((a, b) => a - b);
      let best = 0, bd = 0; dirs.forEach((a, i) => { const b = i + 1 < dirs.length ? dirs[i + 1] : dirs[0] + 360; if (b - a > bd) { bd = b - a; best = a + (b - a) / 2; } });
      const ol = [cx + 17 * Math.cos(best * Math.PI / 180), cy + 17 * Math.sin(best * Math.PI / 180) + 5];
      if (inP.some(q => Math.hypot(q[1][0] - ol[0], q[1][1] - ol[1]) < 22)) continue;
      return { C, P, r, O, d0, r1, r2, ch, extra, segs, nameOf, inP, outP, ol, ang };
    }
    return null;
  }

  T.circlePair = { name: 'वर्तुळ — केंद्र, त्रिज्या, व्यास, जीवा, आयतातील वर्तुळे, एककेंद्री वर्तुळे (2 प्रश्न)', gen(R, L, g7) {
    L = L || 2;
    const kind = R.pick(L === 1 ? ['parts', 'parts', 'box'] : g7 ? ['parts', 'box', 'box', 'ring'] : ['parts', 'parts', 'box', 'ring']);
    const CM = t(' सेमी', ' cm'), cm = v => nf(v) + CM, cm2 = v => nf(v) + t(' चौसेमी', ' sq.cm'), rx = x => t('रेख ', 'seg ') + x;
    if (kind === 'parts') {
      const f = circleParts(R, L, g7); if (!f) return null;
      const rad = g7 ? R.ri(3, 21) : R.ri(L === 1 ? 2 : 3, L === 1 ? 9 : 15), c = R.ri(rad + 1, 2 * rad - 1);
      const [, , , ra, rb] = f.segs[1];
      let b = `<circle cx="${f.C[0]}" cy="${f.C[1]}" r="${f.r}" fill="#f3f8ff" stroke="#222" stroke-width="2.4"/>`;
      f.segs.forEach(s => { b += line(s[3], s[4]); });
      f.ang.forEach(a => { const p = f.P(a, 1), q = f.P(a, 1.16); b += dot(p[0], p[1]) + lbl(q[0], q[1] + 5, f.nameOf.get(a)); });
      [...f.inP, ...f.outP].forEach(([n, p]) => { b += dot(p[0], p[1]) + lbl(p[0] + 11, p[1] - 6, n); });
      b += dot(f.C[0], f.C[1]) + lbl(f.ol[0], f.ol[1], f.O);
      b += sideLbl(ra, rb, rad + CM, null);
      if (L === 3) b += sideLbl(f.segs[3][3], f.segs[3][4], c + CM, f.C);
      const fig = svg(300, 262, b);
      const diam = rx(f.segs[0][0] + f.segs[0][1]), radN = f.segs.filter(s => s[2] === 'rad').map(s => rx(s[0] + s[1])), chN = f.segs.filter(s => s[2] === 'chord').map(s => rx(s[0] + s[1]));
      const onN = f.ang.length, X = f.nameOf.get(f.r1), Y = f.nameOf.get(f.r2), D1 = f.segs[0][0], D2 = f.segs[0][1];
      const intro = t(`आकृतीत ${f.O} हे वर्तुळाचे केंद्र आहे आणि ${f.O}${X} = ${rad} सेमी.`, `In the figure, ${f.O} is the centre of the circle and ${f.O}${X} = ${rad} cm.`);
      const Q = {
        diam: () => mk(R, { q: t(`${intro} आकृतीतील वर्तुळाचा व्यास कोणता?`, `${intro} Which is a diameter of the circle in the figure?`), a: diam, w: [...radN, ...chN], steps: [t('युक्ती: व्यास = केंद्रातून जाणारी, वर्तुळावरील दोन बिंदूंना जोडणारी जीवा', 'Trick: a diameter = a chord through the centre, joining two points on the circle'), t(`${diam} केंद्र ${f.O} मधून जातो`, `${diam} passes through the centre ${f.O}`)] }),
        radius: () => mk(R, { q: t(`${intro} खालीलपैकी कोणता रेषाखंड वर्तुळाची त्रिज्या आहे?`, `${intro} Which of the following segments is a radius of the circle?`), a: radN[1], w: [diam, ...chN], steps: [t('युक्ती: त्रिज्या = केंद्र आणि वर्तुळावरील बिंदू जोडणारा रेषाखंड', 'Trick: a radius = the segment joining the centre and a point on the circle'), t(`${radN[1]}: केंद्र ${f.O} ते वर्तुळावरील बिंदू`, `${radN[1]}: from the centre ${f.O} to a point on the circle`)] }),
        chord: () => mk(R, { q: t(`${intro} खालीलपैकी कोणता रेषाखंड जीवा आहे पण व्यास नाही?`, `${intro} Which of the following segments is a chord but not a diameter?`), a: chN[R.ri(0, 1)], w: [diam, ...radN], steps: [t('युक्ती: जीवा = वर्तुळावरील कोणतेही दोन बिंदू जोडणारा रेषाखंड', 'Trick: a chord = a segment joining any two points on the circle'), t('जी जीवा केंद्रातून जात नाही ती व्यास नाही', 'A chord that does not pass through the centre is not a diameter'), t('त्रिज्येचे एक टोक केंद्रात असते — ती जीवा नाही', 'One end of a radius is at the centre — it is not a chord')] }),
        countOn: () => mk(R, { q: t(`${intro} आकृतीत किती बिंदू वर्तुळावर आहेत?`, `${intro} How many points in the figure lie on the circle?`), a: onN, w: [onN + f.inP.length + f.outP.length + 1, onN - 1, onN + f.outP.length, onN + 1], steps: [t(`वर्तुळावरचे बिंदू: ${f.ang.map(a => f.nameOf.get(a)).join(', ')}`, `Points on the circle: ${f.ang.map(a => f.nameOf.get(a)).join(', ')}`), t(`एकूण ${onN} (केंद्र आणि आत-बाहेरचे बिंदू मोजायचे नाहीत)`, `In all ${onN} (do not count the centre and the points inside or outside)`), t('युक्ती: फक्त वर्तुळाच्या रेषेवर बसलेले बिंदू मोजा', 'Trick: count only the points sitting on the circle line')] }),
        outside: () => mk(R, { q: t(`${intro} खालीलपैकी कोणता बिंदू वर्तुळाच्या बाह्यभागात आहे?`, `${intro} Which of the following points lies in the exterior of the circle?`), a: f.outP[0][0], w: [f.inP[0][0], f.O, D1, X], steps: [t('युक्ती: केंद्रापासूनचे अंतर त्रिज्येपेक्षा जास्त → बाह्यभाग', 'Trick: distance from the centre more than the radius → exterior'), t(`${f.outP[0][0]} वर्तुळाच्या बाहेर आहे`, `${f.outP[0][0]} is outside the circle`)] }),
        countIn: () => mk(R, { q: t(`${intro} केंद्र सोडून वर्तुळाच्या अंतर्भागात किती बिंदू आहेत?`, `${intro} Leaving out the centre, how many points lie in the interior of the circle?`), a: f.inP.length, w: [f.inP.length + 1, f.inP.length + f.outP.length + 1, onN, f.inP.length + 2], steps: [t(`अंतर्भागातील बिंदू: ${f.inP.map(x => x[0]).join(', ')}`, `Points in the interior: ${f.inP.map(x => x[0]).join(', ')}`), t('युक्ती: वर्तुळावरचे बिंदू अंतर्भागात मोजत नाहीत', 'Trick: points on the circle are not in the interior')] }),
        diamLen: () => mk(R, { q: t(`${intro} तर ${diam} ची लांबी किती?`, `${intro} What is the length of ${diam}?`), a: 2 * rad, fmt: cm, w: [rad, 4 * rad, rad + 2, 3 * rad], steps: [t('युक्ती: व्यास = 2 × त्रिज्या', 'Trick: diameter = 2 × radius'), `2 × ${rad} = ${2 * rad}${CM}`] }),
        countRadii: () => mk(R, { q: t(`${intro} आकृतीत एकूण किती त्रिज्या दिसतात?`, `${intro} How many radii are there in the figure in all?`), a: 4, w: [2, 3, 5, 6], steps: [t(`${radN.join(', ')} — 2 त्रिज्या`, `${radN.join(', ')} — 2 radii`), t(`व्यासाचे दोन भाग ${f.O}${D1} आणि ${f.O}${D2} याही त्रिज्या`, `The two halves of the diameter, ${f.O}${D1} and ${f.O}${D2}, are radii too`), t('युक्ती: एकूण 4 — व्यासात 2 त्रिज्या लपलेल्या असतात', 'Trick: 4 in all — a diameter hides 2 radii')] }),
        sumRad: () => mk(R, { q: t(`${intro} तर ${f.O}${D1} + ${f.O}${X} + ${f.O}${Y} + ${D1}${D2} = किती?`, `${intro} Then ${f.O}${D1} + ${f.O}${X} + ${f.O}${Y} + ${D1}${D2} = ?`), a: 5 * rad, fmt: cm, step: rad, w: [4 * rad, 3 * rad, 6 * rad], steps: [t(`त्रिज्या ${f.O}${D1}, ${f.O}${X}, ${f.O}${Y} = प्रत्येकी ${rad}`, `Radii ${f.O}${D1}, ${f.O}${X}, ${f.O}${Y} = ${rad} each`), t(`व्यास ${D1}${D2} = ${2 * rad}`, `Diameter ${D1}${D2} = ${2 * rad}`), `${rad} × 3 + ${2 * rad} = ${5 * rad}${CM}`, t('युक्ती: व्यास = 2 त्रिज्या → सगळे त्रिज्येत मोजा: 3 + 2 = 5 त्रिज्या', 'Trick: diameter = 2 radii → count everything in radii: 3 + 2 = 5 radii')] }),
        chordCan: () => { const ch = chN[L === 3 ? 1 : 0], A = R.ri(rad + 1, 2 * rad - 1);
          return mk(R, { q: t(`${intro} तर जीवा ${ch.slice(4)} ची लांबी खालीलपैकी कोणती असू शकते?`, `${intro} Which of the following can be the length of chord ${ch.slice(4)}?`), a: A, fmt: cm, w: [2 * rad + R.ri(1, 4), 3 * rad, 4 * rad, 2 * rad + 10], steps: [t('युक्ती: सर्वांत मोठी जीवा = व्यास', 'Trick: the longest chord = the diameter'), t(`व्यास = ${2 * rad} सेमी → कोणतीही (व्यास नसलेली) जीवा ${2 * rad} पेक्षा लहान`, `Diameter = ${2 * rad} cm → any chord (not a diameter) is shorter than ${2 * rad}`), t(`म्हणून ${A} सेमी`, `So ${A} cm`)] }); },
        tri: () => mk(R, { q: t(`${intro} जीवा ${X}${Y} = ${c} सेमी असेल तर △${f.O}${X}${Y} ची परिमिती किती?`, `${intro} If chord ${X}${Y} = ${c} cm, what is the perimeter of △${f.O}${X}${Y}?`), a: 2 * rad + c, fmt: cm, w: [rad + c, 2 * c + rad, 4 * rad + c, 2 * rad], steps: [t(`${f.O}${X} = ${f.O}${Y} = ${rad} (दोन्ही त्रिज्या)`, `${f.O}${X} = ${f.O}${Y} = ${rad} (both are radii)`), `${rad} + ${rad} + ${c} = ${2 * rad + c}${CM}`, t('युक्ती: केंद्रापासून वर्तुळापर्यंतची प्रत्येक रेषा = त्रिज्या', 'Trick: every line from the centre to the circle = the radius')] }),
      };
      const order = L === 1 ? [['diam', 'diamLen'], ['radius', 'outside'], ['chord', 'countOn'], ['diam', 'radius'], ['countIn', 'diamLen']]
        : L === 2 ? [['countRadii', 'diamLen'], ['chord', 'chordCan'], ['outside', 'countOn'], ['diam', 'sumRad'], ['countIn', 'chordCan'], ['radius', 'countRadii']]
          : [['tri', 'chordCan'], ['countRadii', 'tri'], ['sumRad', 'chordCan'], ['tri', 'sumRad']];
      return pairUp(R, fig, Q, order, '⭕');
    }
    if (kind === 'box') {
      const rows = L === 1 ? 1 : R.ri(1, L === 2 ? 2 : 3), cols = R.ri(rows === 1 ? 2 : 2, L === 1 ? 3 : 4);
      const r = g7 ? R.pick([7, 7, 14, 3.5 * 2]) : R.pick(L === 1 ? [1, 2, 3, 4, 5] : [2, 3, 4, 5, 6, 7, 10]);
      const pr = Math.min(30, Math.floor(200 / (2 * cols))), ox = 30, oy = 34, W = cols * 2 * pr, H = rows * 2 * pr;
      const L1 = 2 * r * cols, W1 = 2 * r * rows, per = 2 * (L1 + W1), area = L1 * W1, n = rows * cols;
      const rev = L >= 2 && R.r() < 0.4;   // the figure gives the length of the box, the radius is to be found
      const [A, B, C2, D] = R.pick([['A', 'B', 'C', 'D'], ['P', 'Q', 'R', 'S'], ['W', 'X', 'Y', 'Z'], ['K', 'L', 'M', 'N']]);
      let b = `<rect x="${ox}" y="${oy}" width="${W}" height="${H}" fill="#fff8e1" stroke="#222" stroke-width="2.4"/>`;
      for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) b += `<circle cx="${ox + pr + 2 * pr * j}" cy="${oy + pr + 2 * pr * i}" r="${pr}" fill="#e3f2fd" stroke="#1565c0" stroke-width="1.8"/>`;
      const c1 = [ox + pr, oy + pr], c2 = [ox + pr + 2 * pr * (cols - 1), oy + pr];
      b += dot(c1[0], c1[1]) + dot(c2[0], c2[1]) + line(c1, c2, true) + lbl(c1[0] - 3, c1[1] + 16, 'E', { fs: 12 }) + lbl(c2[0] + 3, c2[1] + 16, 'F', { fs: 12 });
      if (!rev) b += line(c1, [c1[0], oy]) + `<text x="${c1[0] + 4}" y="${oy + pr / 2 + 4}" font-size="11" ${FONT}>${nf(r)}${CM}</text>`;
      else b += lbl(ox + W / 2, oy + H + 20, nf(L1) + CM, { fs: 12 });
      b += lbl(ox - 10, oy - 6, A) + lbl(ox + W + 10, oy - 6, B) + lbl(ox + W + 10, oy + H + 16, C2) + lbl(ox - 10, oy + H + 16, D);
      const fig = svg(W + 2 * ox, H + oy + 34, b);
      const intro = t(`आयत ${A}${B}${C2}${D} मध्ये ${n} समान वर्तुळे एकमेकांना व आयताच्या बाजूंना स्पर्श करतात${rev ? ` आणि ${A}${B} = ${nf(L1)} सेमी` : ` (प्रत्येक वर्तुळाची त्रिज्या ${nf(r)} सेमी)`}. E व F ही वर्तुळांची केंद्रे आहेत.`,
        `In rectangle ${A}${B}${C2}${D}, ${n} equal circles touch one another and the sides of the rectangle${rev ? ` and ${A}${B} = ${nf(L1)} cm` : ` (the radius of each circle is ${nf(r)} cm)`}. E and F are centres of the circles.`);
      const pi = g7 && r % 7 === 0, circ = pi ? 44 * r / 7 : 0, cA = pi ? 22 * r * r / 7 : 0;
      const Q = {
        len: () => !rev && mk(R, { q: t(`${intro} तर ${A}${B} ची लांबी किती?`, `${intro} What is the length of ${A}${B}?`), a: L1, fmt: cm, step: r, w: [r * cols, L1 + 2 * r, 2 * r, W1 === L1 ? L1 + r : W1], steps: [t(`एका वर्तुळाचा व्यास = ${2 * r}`, `Diameter of one circle = ${2 * r}`), t(`${cols} वर्तुळे → ${cols} × ${2 * r} = ${L1} सेमी`, `${cols} circles → ${cols} × ${2 * r} = ${L1} cm`), t('युक्ती: लांबी = एका ओळीतील वर्तुळे × व्यास', 'Trick: length = circles in a row × diameter')] }),
        wid: () => mk(R, { q: t(`${intro} तर ${B}${C2} ची लांबी किती?`, `${intro} What is the length of ${B}${C2}?`), a: W1, fmt: cm, step: r, w: [r * rows, W1 + 2 * r, L1, W1 + r], steps: [t(`उंचीत ${rows} वर्तुळे`, `${rows} ${rows === 1 ? 'circle' : 'circles'} in the height`), `${rows} × ${2 * r} = ${W1}${CM}`, t('युक्ती: उभ्या ओळीतील वर्तुळे × व्यास', 'Trick: circles in a column × diameter')] }),
        per: () => mk(R, { q: t(`${intro} तर आयताची परिमिती किती?`, `${intro} What is the perimeter of the rectangle?`), a: per, fmt: cm, step: 2 * r, w: [L1 + W1, per / 2 + L1, 2 * (r * cols + r * rows), area], steps: [t(`लांबी ${L1}, रुंदी ${W1}`, `Length ${L1}, breadth ${W1}`), `2 × (${L1} + ${W1}) = ${per}${CM}`, t('युक्ती: आधी लांबी-रुंदी वर्तुळांवरून काढा', 'Trick: first find the length and breadth from the circles')] }),
        area: () => mk(R, { q: t(`${intro} तर आयताचे क्षेत्रफळ किती?`, `${intro} What is the area of the rectangle?`), a: area, fmt: cm2, step: 4 * r * r > 40 ? r * r : 4, w: [per, r * r * n, area / 2, cm(area)], steps: [`${L1} × ${W1} = ${cm2(area)}`, t('युक्ती: क्षेत्रफळाचे एकक चौसेमी', 'Trick: area is in sq.cm')] }),
        rev: () => rev && mk(R, { q: t(`${intro} तर प्रत्येक वर्तुळाची त्रिज्या किती?`, `${intro} What is the radius of each circle?`), a: r, fmt: cm, w: [2 * r, L1 / cols * 2, r / 2 >= 1 ? r / 2 : r + 3, r + 1], steps: [t(`${cols} व्यास = ${L1} → व्यास = ${L1} ÷ ${cols} = ${2 * r}`, `${cols} diameters = ${L1} → diameter = ${L1} ÷ ${cols} = ${2 * r}`), t(`त्रिज्या = ${2 * r} ÷ 2 = ${r} सेमी`, `Radius = ${2 * r} ÷ 2 = ${r} cm`), t('युक्ती: आधी व्यास, मग त्याचा अर्धा', 'Trick: first the diameter, then half of it')] }),
        centers: () => mk(R, { q: t(`${intro} तर रेख EF ची लांबी किती?`, `${intro} What is the length of seg EF?`), a: 2 * r * (cols - 1), fmt: cm, step: r, w: [L1, 2 * r * cols - r, 2 * r * (cols - 1) + 2 * r === L1 ? L1 - r : L1], steps: [t('युक्ती: शेजारच्या दोन केंद्रांतील अंतर = 2 त्रिज्या = व्यास', 'Trick: the distance between two neighbouring centres = 2 radii = a diameter'), t(`${cols - 1} अंतरे × ${2 * r} = ${2 * r * (cols - 1)} सेमी`, `${cols - 1} gaps × ${2 * r} = ${2 * r * (cols - 1)} cm`)] }),
        circ: () => pi && mk(R, { q: t(`${intro} तर एका वर्तुळाचा परीघ किती? (π = 22/7)`, `${intro} What is the circumference of one circle? (π = 22/7)`), a: circ, fmt: cm, w: [cA, 22 * r / 7, circ * 2], steps: [t(`परीघ = 2πr = 2 × 22/7 × ${r} = ${circ} सेमी`, `Circumference = 2πr = 2 × 22/7 × ${r} = ${circ} cm`), t('युक्ती: त्रिज्या 7 ची पट असेल तर 7 आधी कापा', 'Trick: when the radius is a multiple of 7, cancel the 7 first')] }),
        shade: () => pi && mk(R, { q: t(`${intro} तर आयतातील वर्तुळांबाहेरच्या भागाचे क्षेत्रफळ किती? (π = 22/7)`, `${intro} What is the area of the part of the rectangle outside the circles? (π = 22/7)`), a: area - n * cA, fmt: cm2, w: [area - cA, n * cA, area], steps: [t(`आयत = ${area}`, `Rectangle = ${area}`), t(`${n} वर्तुळे = ${n} × 22/7 × ${r} × ${r} = ${n * cA}`, `${n} circles = ${n} × 22/7 × ${r} × ${r} = ${n * cA}`), `${area} − ${n * cA} = ${cm2(area - n * cA)}`, t('युक्ती: मोठा भाग − लहान भाग', 'Trick: the big part − the small parts')] }),
      };
      const order = L === 1 ? [['len', 'wid'], ['len', 'per'], ['wid', 'centers']] : L === 2 ? [['len', 'per'], ['wid', 'centers'], ['rev', 'per'], ['area', 'len'], ['rev', 'wid']]
        : [['per', 'area'], ['rev', 'area'], ['centers', 'per'], ['rev', 'centers'], ...(pi ? [['shade', 'circ'], ['area', 'shade']] : [])];
      return pairUp(R, fig, Q, order, '⭕');
    }
    // ring
    const a = g7 ? R.pick([7, 14]) : R.ri(2, 8), bR = g7 ? a + R.pick([7, 14]) : a + R.ri(2, 7);
    const O = R.pick(['O', 'M', 'K']), [Pn, An, Qn] = R.pick([['P', 'A', 'Q'], ['B', 'C', 'D'], ['X', 'Y', 'Z'], ['S', 'T', 'U']]);
    const cx = 130, cy = 120, ro = 95, ri = Math.round(95 * Math.max(0.45, Math.min(0.7, a / bR))), t1 = R.ri(0, 359), t2 = t1 + R.pick([110, 130, 230, 250]);
    const pt = (t, k) => [cx + k * Math.cos(t * Math.PI / 180), cy + k * Math.sin(t * Math.PI / 180)];
    let b = `<circle cx="${cx}" cy="${cy}" r="${ro}" fill="#fff3e0" stroke="#222" stroke-width="2.4"/><circle cx="${cx}" cy="${cy}" r="${ri}" fill="#fff" stroke="#222" stroke-width="2.2"/>`;
    const p1 = pt(t1, ro), a1 = pt(t1, ri), q2 = pt(t2, ri);
    b += line([cx, cy], p1) + line([cx, cy], q2) + dot(cx, cy) + dot(p1[0], p1[1]) + dot(a1[0], a1[1]) + dot(q2[0], q2[1]);
    const L1 = pt(t1, ro + 14), L2 = pt(t1 + 14, ri - 12), L3 = pt(t2, ri + 14), Lo = pt(t1 + 180 + (t2 - t1) / 2 + 90, 16);
    b += lbl(L1[0], L1[1] + 5, Pn) + lbl(L2[0], L2[1] + 5, An) + lbl(L3[0], L3[1] + 5, Qn) + (() => { const ux = Math.cos(t1 * Math.PI / 180) + Math.cos(t2 * Math.PI / 180), uy = Math.sin(t1 * Math.PI / 180) + Math.sin(t2 * Math.PI / 180), l = Math.hypot(ux, uy); return lbl(cx - ux / l * 17, cy - uy / l * 17 + 5, O); })();
    b += sideLbl(a1, p1, '?', [cx, cy]) + sideLbl([cx, cy], q2, a + CM, null);
    const fig = svg(260, 240, b);
    const intro = t(`आकृतीत ${O} केंद्र असलेली दोन वर्तुळे आहेत. ${O}${Qn} = ${a} सेमी (आतल्या वर्तुळाची त्रिज्या) आणि ${O}${Pn} = ${bR} सेमी (बाहेरच्या वर्तुळाची त्रिज्या).`, `In the figure there are two circles with centre ${O}. ${O}${Qn} = ${a} cm (radius of the inner circle) and ${O}${Pn} = ${bR} cm (radius of the outer circle).`);
    const Q = {
      width: () => mk(R, { q: t(`${intro} तर रेख ${An}${Pn} ('?') ची लांबी किती?`, `${intro} What is the length of seg ${An}${Pn} ('?')?`), a: bR - a, fmt: cm, w: [bR + a, 2 * (bR - a), bR, a], steps: [t(`${O}${An} = ${O}${Qn} = ${a} (आतल्या वर्तुळाची त्रिज्या)`, `${O}${An} = ${O}${Qn} = ${a} (radius of the inner circle)`), `${An}${Pn} = ${bR} − ${a} = ${bR - a}${CM}`, t('युक्ती: बाहेरची त्रिज्या − आतली त्रिज्या', 'Trick: outer radius − inner radius')] }),
      outD: () => mk(R, { q: t(`${intro} तर बाहेरच्या वर्तुळाचा व्यास किती?`, `${intro} What is the diameter of the outer circle?`), a: 2 * bR, fmt: cm, w: [bR, 2 * a, 2 * (bR - a), bR + a], steps: [`2 × ${bR} = ${2 * bR}${CM}`, t('युक्ती: व्यास = 2 × त्रिज्या', 'Trick: diameter = 2 × radius')] }),
      inD: () => mk(R, { q: t(`${intro} तर आतल्या वर्तुळाचा व्यास किती?`, `${intro} What is the diameter of the inner circle?`), a: 2 * a, fmt: cm, w: [a, 2 * bR, bR - a, a + 2], steps: [`2 × ${a} = ${2 * a}${CM}`, t('युक्ती: व्यास = 2 × त्रिज्या', 'Trick: diameter = 2 × radius')] }),
      diffD: () => mk(R, { q: t(`${intro} तर दोन्ही वर्तुळांच्या व्यासांतील फरक किती?`, `${intro} What is the difference between the diameters of the two circles?`), a: 2 * (bR - a), fmt: cm, w: [bR - a, 2 * (bR + a), bR + a], steps: [`${2 * bR} − ${2 * a} = ${2 * (bR - a)}${CM}`, t('युक्ती: व्यासांतील फरक = 2 × त्रिज्यांतील फरक', 'Trick: difference of diameters = 2 × difference of radii')] }),
      ringA: () => g7 && mk(R, { q: t(`${intro} तर दोन वर्तुळांमधल्या (रंगवलेल्या) भागाचे क्षेत्रफळ किती? (π = 22/7)`, `${intro} What is the area of the (coloured) part between the two circles? (π = 22/7)`), a: 22 * (bR * bR - a * a) / 7, fmt: cm2, w: [22 * bR * bR / 7, 22 * (bR - a) * (bR - a) / 7, 22 * a * a / 7], steps: [`π(R² − r²) = 22/7 × (${bR * bR} − ${a * a}) = ${cm2(22 * (bR * bR - a * a) / 7)}`, t('युक्ती: मोठे वर्तुळ − लहान वर्तुळ', 'Trick: the big circle − the small circle')] }),
    };
    const order = L === 1 ? [['width', 'outD'], ['inD', 'outD']] : L === 2 ? [['width', 'outD'], ['diffD', 'inD'], ['width', 'diffD']] : g7 ? [['ringA', 'width'], ['ringA', 'diffD']] : [['diffD', 'width'], ['width', 'outD']];
    return pairUp(R, fig, Q, order, '⭕');
  } };

  // ═════════════ 🧊 घन: घडी (net) / घनांची रास / रंगवलेला घन — एका आकृतीवर 2 प्रश्न ═════════════
  // net: 6 squares grown at random (every one of the 11 nets, turned and flipped); it is a net only when
  // folding (rolling a cube over the squares) gives 6 different faces → the opposite faces come from the fold
  const vadd = (a, k) => a.map(x => x * k), veq = (a, b) => a.every((x, i) => x === b[i]);
  function makeNet(R) {
    for (let t = 0; t < 400; t++) {
      const cells = [[0, 0]], has = (x, y) => cells.some(c => c[0] === x && c[1] === y);
      while (cells.length < 6) { const [x, y] = R.pick(cells), [dx, dy] = R.pick([[1, 0], [-1, 0], [0, 1], [0, -1]]); if (!has(x + dx, y + dy)) cells.push([x + dx, y + dy]); }
      const mx = Math.min(...cells.map(c => c[0])), my = Math.min(...cells.map(c => c[1]));
      cells.forEach(c => { c[0] -= mx; c[1] -= my; });
      if (Math.max(...cells.map(c => c[0])) > 4 || Math.max(...cells.map(c => c[1])) > 4) continue;
      // fold: n = the cube face this square becomes, ex/ey = the square's x/y directions on the cube
      const st = new Map([[cells[0].join(','), { n: [0, 0, -1], ex: [1, 0, 0], ey: [0, 1, 0] }]]), q = [cells[0]];
      while (q.length) {
        const [x, y] = q.shift(), f = st.get(x + ',' + y);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const k = (x + dx) + ',' + (y + dy); if (!has(x + dx, y + dy) || st.has(k)) continue;
          const g = dx === 1 ? { n: f.ex, ex: vadd(f.n, -1), ey: f.ey } : dx === -1 ? { n: vadd(f.ex, -1), ex: f.n, ey: f.ey } : dy === 1 ? { n: f.ey, ex: f.ex, ey: vadd(f.n, -1) } : { n: vadd(f.ey, -1), ex: f.ex, ey: f.n };
          st.set(k, g); q.push([x + dx, y + dy]);
        }
      }
      const ns = cells.map(c => st.get(c[0] + ',' + c[1]).n);
      if (ns.some((a, i) => ns.some((b, j) => j > i && veq(a, b)))) continue;
      const opp = cells.map((_, i) => ns.findIndex(b => veq(b, vadd(ns[i], -1))));
      return { cells, opp };
    }
    return null;
  }
  const COLORS = [['लाल', '#ef5350', 'red'], ['निळा', '#42a5f5', 'blue'], ['हिरवा', '#66bb6a', 'green'], ['पिवळा', '#ffee58', 'yellow'], ['केशरी', '#ffa726', 'orange'], ['जांभळा', '#ab47bc', 'purple']];
  const colN = c => t(c[0], c[2]), colOf = nm => COLORS.find(c => colN(c) === nm);
  // isometric unit cube at (x, y, z): x to the right-down, y to the left-down, z up
  const isoP = (ox, oy, s) => (x, y, z) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
  function isoCubeAt(P, x, y, z, fill) {
    const pts = a => a.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ');
    const top = [P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)];
    const right = [P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x + 1, y + 1, z), P(x + 1, y, z)];
    const left = [P(x, y + 1, z + 1), P(x + 1, y + 1, z + 1), P(x + 1, y + 1, z), P(x, y + 1, z)];
    return `<polygon points="${pts(top)}" fill="${fill[0]}" stroke="#222" stroke-width="1.3"/><polygon points="${pts(right)}" fill="${fill[1]}" stroke="#222" stroke-width="1.3"/><polygon points="${pts(left)}" fill="${fill[2]}" stroke="#222" stroke-width="1.3"/>`;
  }
  T.cubePair = { name: 'घन — घडी (net), घनांची रास, रंगवलेला घन (2 प्रश्न)', gen(R, L, g7) {
    L = L || 2;
    const kind = R.pick(L === 1 ? ['net', 'stack', 'paint'] : ['net', 'net', 'stack', 'stack', 'paint']);
    if (kind === 'net') {
      const N = makeNet(R); if (!N) return null;
      const style = R.pick(L === 1 ? ['num', 'color', 'sym'] : ['num', 'num', 'let', 'sym', 'color']);
      const pool = style === 'num' ? ['1', '2', '3', '4', '5', '6'] : style === 'let' ? R.shuffle('ABCDEFGHKMPRST'.split('')).slice(0, 6) : style === 'sym' ? ['★', '●', '▲', '■', '♥', '✚'] : COLORS.map(colN);
      const lab = R.shuffle(pool.slice()), s = 50, W = (Math.max(...N.cells.map(c => c[0])) + 1) * s + 8, H = (Math.max(...N.cells.map(c => c[1])) + 1) * s + 8;
      let b = '';
      N.cells.forEach(([x, y], i) => {
        const col = style === 'color' ? colOf(lab[i])[1] : '#fff';
        b += `<rect x="${4 + s * x}" y="${4 + s * y}" width="${s}" height="${s}" fill="${col}" stroke="#222" stroke-width="2"/>`;
        b += style === 'color' ? `<text x="${4 + s * x + s / 2}" y="${4 + s * y + s / 2 + 4}" font-size="13" text-anchor="middle" ${FONT} font-weight="700">${lab[i]}</text>` : `<text x="${4 + s * x + s / 2}" y="${4 + s * y + s / 2 + 9}" font-size="${'●■'.includes(lab[i]) ? 36 : 26}" text-anchor="middle" font-family="Times New Roman, serif" font-weight="700">${lab[i]}</text>`;
      });
      const fig = svg(W, H, b);
      const w = style === 'color' ? t('रंग', 'colour') : style === 'num' ? t('संख्या', 'number') : style === 'let' ? t('अक्षर', 'letter') : t('चिन्ह', 'sign');
      const qt = x => style === 'color' ? t(`${x} रंगाच्या`, `the ${x}`) : `"${x}"`;
      // three opposite pairs, in random order: X–X', Y–Y', Z–Z'
      const ax = []; N.opp.forEach((j, i) => { if (i < j) ax.push([i, j]); }); R.shuffle(ax).forEach(p => R.r() < 0.5 && p.reverse());
      const [[X, Xo], [Y, Yo], [Z, Zo]] = ax, nbs = i => lab.filter((_, k) => k !== i && k !== N.opp[i]);
      const intro = t('आकृतीतील घडी (net) दुमडून घन तयार केला.', 'A cube is made by folding the net shown in the figure.');
      const pairT = (a, c) => `${lab[a]} – ${lab[c]}`;
      const Q = {
        opp: () => mk(R, { q: t(`${intro} तर ${qt(lab[X])} बाजूच्या विरुद्ध बाजूला कोणते ${w} येईल?`, `${intro} Which ${w} will be on the face opposite ${qt(lab[X])} face?`), a: lab[Xo], w: nbs(X), steps: [t('युक्ती: घडीत एका ओळीत एक आड एक असलेल्या बाजू विरुद्ध येतात', 'Trick: in a net, faces in one line with one face between them become opposite'), t(`${lab[X]} च्या विरुद्ध: ${lab[Xo]}`, `Opposite ${lab[X]}: ${lab[Xo]}`), t(`${nbs(X).join(', ')} हे ${lab[X]} च्या शेजारी येतात`, `${nbs(X).join(', ')} come next to ${lab[X]}`)] }),
        top: () => mk(R, { q: t(`${intro} ${qt(lab[Y])} बाजू तळाशी (खाली) ठेवली तर वरच्या बाजूला कोणते ${w} दिसेल?`, `${intro} If ${qt(lab[Y])} face is kept at the bottom, which ${w} will be seen on the top?`), a: lab[Yo], w: nbs(Y), steps: [t('युक्ती: तळ आणि वरची बाजू एकमेकांच्या विरुद्ध', 'Trick: the bottom and the top are opposite faces'), t(`${lab[Y]} च्या विरुद्ध: ${lab[Yo]}`, `Opposite ${lab[Y]}: ${lab[Yo]}`)] }),
        notNb: () => mk(R, { q: t(`${intro} तर ${qt(lab[Y])} बाजूच्या शेजारी खालीलपैकी कोणते ${w} येणार नाही?`, `${intro} Which ${w} will not be next to ${qt(lab[Y])} face?`), a: lab[Yo], w: nbs(Y), steps: [t('युक्ती: प्रत्येक बाजूला 4 शेजारी आणि 1 विरुद्ध बाजू', 'Trick: every face has 4 neighbours and 1 opposite face'), t(`${lab[Y]} च्या विरुद्ध ${lab[Yo]} — ती शेजारी येत नाही`, `${lab[Yo]} is opposite ${lab[Y]} — it is not a neighbour`)] }),
        pairQ: () => mk(R, { q: t(`${intro} खालीलपैकी कोणती जोडी घनाच्या विरुद्ध बाजूंची आहे?`, `${intro} Which of the following pairs are opposite faces of the cube?`), a: pairT(Z, Zo), w: [pairT(Z, X), pairT(Zo, Y), pairT(X, Yo), pairT(Y, Z)], steps: [t(`विरुद्ध जोड्या: ${pairT(X, Xo)}, ${pairT(Y, Yo)}, ${pairT(Z, Zo)}`, `Opposite pairs: ${pairT(X, Xo)}, ${pairT(Y, Yo)}, ${pairT(Z, Zo)}`), t('युक्ती: एका ओळीत एक आड एक = विरुद्ध', 'Trick: one face apart in a line = opposite')] }),
        adjSum: () => style === 'num' && mk(R, { q: t(`${intro} तर ${lab[Z]} च्या शेजारच्या चार बाजूंवरील संख्यांची बेरीज किती?`, `${intro} What is the sum of the numbers on the four faces next to ${lab[Z]}?`), a: 21 - +lab[Z] - +lab[Zo], w: [21 - +lab[Z], 21 - +lab[Zo], 21, 21 - +lab[Z] - +lab[Zo] + 1], steps: [t('युक्ती: 1 ते 6 ची बेरीज = 21', 'Trick: the sum of 1 to 6 = 21'), t(`${lab[Z]} आणि त्याची विरुद्ध बाजू ${lab[Zo]} वगळा`, `Leave out ${lab[Z]} and its opposite face ${lab[Zo]}`), `21 − ${lab[Z]} − ${lab[Zo]} = ${21 - +lab[Z] - +lab[Zo]}`] }),
        oppSum: () => style === 'num' && mk(R, { q: t(`${intro} तर ${lab[X]} आणि ${lab[Y]} यांच्या विरुद्ध बाजूंवरील संख्यांची बेरीज किती?`, `${intro} What is the sum of the numbers on the faces opposite ${lab[X]} and ${lab[Y]}?`), a: +lab[Xo] + +lab[Yo], w: [+lab[X] + +lab[Y], +lab[Xo] + +lab[Y], +lab[X] + +lab[Yo], +lab[Zo] + +lab[Z]], steps: [`${lab[X]} ↔ ${lab[Xo]}, ${lab[Y]} ↔ ${lab[Yo]}`, `${lab[Xo]} + ${lab[Yo]} = ${+lab[Xo] + +lab[Yo]}`, t('युक्ती: आधी विरुद्ध जोड्या शोधा', 'Trick: first find the opposite pairs')] }),
      };
      // options drawn like the net's own squares (owner 2026-11-29: "fig madhe ahet tasech square madhe")
      const box = vals => { const S2 = 58, g = 10, W2 = vals.length * S2 + (vals.length - 1) * g + 4; let o = '';
        vals.forEach((vv, i) => { const x = 2 + i * (S2 + g), c = style === 'color' ? colOf(vv)[1] : '#fff';
          o += `<rect x="${x}" y="2" width="${S2}" height="${S2}" fill="${c}" stroke="#222" stroke-width="2.4"/>` + (style === 'color' ? `<text x="${x + S2 / 2}" y="${S2 / 2 + 7}" font-size="15" text-anchor="middle" ${FONT} font-weight="700">${vv}</text>` : `<text x="${x + S2 / 2}" y="${S2 / 2 + 13}" font-size="${'●■'.includes(vv) ? 46 : 32}" text-anchor="middle" font-family="Times New Roman, serif" font-weight="700">${vv}</text>`); });
        return svg(W2, S2 + 4, o); };
      const withBox = f => () => { const q = f(); if (!q) return q; q.ofig = {}; for (const k of 'ABCD') q.ofig[k] = box(q.options[k].split(' – ')); return q; };
      ['opp', 'top', 'notNb', 'pairQ'].forEach(k => { Q[k] = withBox(Q[k]); });
      const order = L === 1 ? [['opp', 'top'], ['opp', 'notNb'], ['top', 'pairQ']] : L === 2 ? [['opp', 'pairQ'], ['notNb', 'adjSum'], ['top', 'oppSum'], ['opp', 'notNb'], ['pairQ', 'adjSum']] : [['oppSum', 'adjSum'], ['pairQ', 'oppSum'], ['notNb', 'adjSum'], ['opp', 'pairQ']];
      return pairUp(R, fig, Q, order, '🧊');
    }
    if (kind === 'stack') {
      // heights never grow towards the front → every column's top is seen, nothing hidden
      const nx = R.ri(2, L === 1 ? 2 : 3), ny = R.ri(2, L === 1 ? 2 : 3), maxH = R.ri(2, L === 1 ? 3 : 4);
      const h = []; for (let x = 0; x < nx; x++) { h.push([]); for (let y = 0; y < ny; y++) { const lim = Math.min(x ? h[x - 1][y] : maxH, y ? h[x][y - 1] : maxH); h[x].push(x + y === 0 ? maxH : R.ri(L === 1 ? 1 : 0, lim)); } }
      const total = h.flat().reduce((a, c) => a + c, 0), cols = h.flat().filter(v => v).length;
      if (total < 5 || total === nx * ny * maxH) return null;
      const s = 26, P = isoP(20 + ny * s * 0.866, 16 + maxH * s, s);
      let b = '';
      const list = []; for (let x = 0; x < nx; x++) for (let y = 0; y < ny; y++) for (let z = 0; z < h[x][y]; z++) list.push([x, y, z]);
      list.sort((a, c) => (a[0] + a[1]) - (c[0] + c[1]) || a[2] - c[2]).forEach(([x, y, z]) => { b += isoCubeAt(P, x, y, z, ['#fff9c4', '#90caf9', '#cfd8dc']); });
      const Wd = 40 + (nx + ny) * s * 0.866, Hd = 32 + maxH * s + (nx + ny) * s * 0.5;
      const fig = svg(Math.ceil(Wd), Math.ceil(Hd), b);
      const box = nx * ny * maxH, big = Math.max(nx, ny, maxH), e = g7 ? R.pick([2, 3, 4, 5]) : R.pick([1, 2, 3]);
      const intro = t('आकृतीत समान आकाराचे लहान घन एकमेकांवर रचले आहेत (मागे लपलेला एकही घन नाही; प्रत्येक घन खालच्या घनावर किंवा जमिनीवर आहे).', 'In the figure, small cubes of the same size are arranged one on another (no cube is hidden behind; every cube stands on a cube below or on the ground).');
      const Q = {
        total: () => mk(R, { q: t(`${intro} आकृतीत एकूण किती घन आहेत?`, `${intro} How many cubes are there in the figure in all?`), a: total, w: [total - cols + 1, cols, total + R.ri(1, 3), total - 1], steps: [t(`युक्ती: प्रत्येक रांगेची उंची मोजा: ${h.flat().filter(v => v).join(' + ')}`, `Trick: count the height of every stack: ${h.flat().filter(v => v).join(' + ')}`), t(`= ${total} घन`, `= ${total} cubes`)] }),
        topVis: () => mk(R, { q: t(`${intro} वरून पाहिल्यास किती घनांचे वरचे पृष्ठ दिसेल?`, `${intro} Seen from above, the top faces of how many cubes will be seen?`), a: cols, w: [total, nx * ny === cols ? cols + 1 : nx * ny, cols - 1 || cols + 2, maxH], steps: [t('युक्ती: वरून प्रत्येक रांगेचा फक्त सर्वांत वरचा घन दिसतो', 'Trick: from above, only the top cube of every stack is seen'), t(`घन असलेल्या रांगा = ${cols}`, `Stacks with cubes = ${cols}`)] }),
        fill: () => mk(R, { q: t(`${intro} ही रास ${nx} × ${ny} × ${maxH} अशी पूर्ण इष्टिकाचिती (ठोकळा) बनवायला आणखी किमान किती घन लागतील?`, `${intro} At least how many more cubes are needed to make it a full ${nx} × ${ny} × ${maxH} cuboid?`), a: box - total, w: [box, total, box - total + 1, box - total - 1 || box - total + 2], steps: [t(`पूर्ण ठोकळा = ${nx} × ${ny} × ${maxH} = ${box}`, `Full cuboid = ${nx} × ${ny} × ${maxH} = ${box}`), t(`आता ${total}`, `Now ${total}`), `${box} − ${total} = ${box - total}`, t('युक्ती: पूर्ण ठोकळा − आत्ताचे घन', 'Trick: full cuboid − cubes now')] }),
        cube: () => mk(R, { q: t(`${intro} या घनांत आणखी घन मिळवून ${big} × ${big} × ${big} असा मोठा घन बनवायचा आहे. आणखी किती घन लागतील?`, `${intro} More cubes are to be added to make a big ${big} × ${big} × ${big} cube. How many more cubes are needed?`), a: big ** 3 - total, w: [big ** 3, box - total, 3 * big - total > 0 ? big * big - total + big : big ** 3 - total + big, big ** 3 - total - 1], steps: [t(`मोठा घन = ${big} × ${big} × ${big} = ${big ** 3}`, `Big cube = ${big} × ${big} × ${big} = ${big ** 3}`), `${big ** 3} − ${total} = ${big ** 3 - total}`, t('युक्ती: मोठ्या घनातले सगळे − आत्ताचे', 'Trick: all the cubes of the big cube − the ones now')] }),
        vol: () => mk(R, { q: t(`${intro} प्रत्येक लहान घनाची कडा ${e} सेमी असेल तर संपूर्ण रचनेचे घनफळ किती?`, `${intro} If the edge of each small cube is ${e} cm, what is the volume of the whole arrangement?`), a: total * e ** 3, fmt: v => nf(v) + t(' घसेमी', ' cu.cm'), w: [total * e, total * e * e, total * e ** 3 + e ** 3, box * e ** 3], steps: [t(`एका घनाचे घनफळ = ${e} × ${e} × ${e} = ${e ** 3} घसेमी`, `Volume of one cube = ${e} × ${e} × ${e} = ${e ** 3} cu.cm`), t(`${total} घन × ${e ** 3} = ${total * e ** 3} घसेमी`, `${total} cubes × ${e ** 3} = ${total * e ** 3} cu.cm`), t('युक्ती: एका घनाचे घनफळ × घनांची संख्या', 'Trick: volume of one cube × number of cubes')] }),
      };
      const order = L === 1 ? [['total', 'topVis'], ['total', 'fill']] : L === 2 ? [['total', 'fill'], ['fill', 'topVis'], ['total', 'vol'], ['topVis', 'cube']] : [['fill', 'cube'], ['vol', 'fill'], ['cube', 'vol'], ['total', 'cube']];
      return pairUp(R, fig, Q, order, '🧊');
    }
    // paint: a painted n×n×n cube cut into small cubes
    const n = L === 1 ? 3 : R.ri(L === 2 ? 3 : 4, L === 2 ? 4 : 6), col = R.pick(COLORS.slice(0, 3));
    const s = Math.round(120 / n), P = isoP(20 + n * s * 0.866, 16 + n * s, s);
    const pts = a => a.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ');
    let b = `<polygon points="${pts([P(0, 0, n), P(n, 0, n), P(n, n, n), P(0, n, n)])}" fill="${col[1]}" stroke="#222" stroke-width="2"/><polygon points="${pts([P(n, 0, n), P(n, n, n), P(n, n, 0), P(n, 0, 0)])}" fill="${col[1]}" fill-opacity="0.75" stroke="#222" stroke-width="2"/><polygon points="${pts([P(0, n, n), P(n, n, n), P(n, n, 0), P(0, n, 0)])}" fill="${col[1]}" fill-opacity="0.55" stroke="#222" stroke-width="2"/>`;
    const ln = (a, c) => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${c[0].toFixed(1)}" y2="${c[1].toFixed(1)}" stroke="#222" stroke-width="1"/>`;
    for (let k = 1; k < n; k++) b += ln(P(k, 0, n), P(k, n, n)) + ln(P(0, k, n), P(n, k, n)) + ln(P(n, k, n), P(n, k, 0)) + ln(P(n, 0, k), P(n, n, k)) + ln(P(k, n, n), P(k, n, 0)) + ln(P(0, n, k), P(n, n, k));
    const fig = svg(Math.ceil(40 + 2 * n * s * 0.866), Math.ceil(32 + 2 * n * s), b);
    const v = { 3: 8, 2: 12 * (n - 2), 1: 6 * (n - 2) ** 2, 0: (n - 2) ** 3 }, nm = { 3: 'तीन बाजू', 2: 'फक्त दोन बाजू', 1: 'फक्त एक बाजू', 0: 'एकही बाजू' }, nmE = { 3: 'three faces', 2: 'only two faces', 1: 'only one face', 0: 'no face' };
    const intro = t(`एका मोठ्या घनाच्या सर्व बाजू ${col[0]} रंगाने रंगवल्या आणि आकृतीत दाखवल्याप्रमाणे त्याचे ${n ** 3} समान लहान घन केले.`, `All the faces of a big cube are painted ${col[2]} and it is cut into ${n ** 3} equal small cubes as shown in the figure.`);
    const why = t({ 3: 'तीन बाजू रंगलेले = कोपरे = 8', 2: `दोन बाजू = कडांवरचे (कोपरे सोडून) = 12 × (${n} − 2) = ${v[2]}`, 1: `एक बाजू = प्रत्येक पृष्ठाच्या मधले = 6 × (${n} − 2)² = ${v[1]}`, 0: `एकही नाही = आतले = (${n} − 2)³ = ${v[0]}` }, { 3: 'three faces painted = the corners = 8', 2: `two faces = on the edges (not the corners) = 12 × (${n} − 2) = ${v[2]}`, 1: `one face = in the middle of each face = 6 × (${n} − 2)² = ${v[1]}`, 0: `no face = inside = (${n} − 2)³ = ${v[0]}` });
    const kq = k => () => mk(R, { q: t(`${intro} ${nm[k]} रंगलेले लहान घन किती?`, `${intro} How many small cubes have ${nmE[k]} painted?`), a: v[k], w: [...[3, 2, 1, 0].filter(j => j !== k).map(j => v[j]), n ** 3, v[k] + 4, 6 * n].filter(x => x !== v[k]), steps: [t(`प्रत्येक कडेवर ${n} लहान घन`, `${n} small cubes on every edge`), t(`युक्ती: ${why[k]}`, `Trick: ${why[k]}`)] });
    const Q = { v3: kq(3), v2: kq(2), v1: kq(1), v0: kq(0),
      some: () => mk(R, { q: t(`${intro} कमीत कमी एक बाजू रंगलेले लहान घन किती?`, `${intro} How many small cubes have at least one face painted?`), a: n ** 3 - v[0], w: [v[1], n ** 3, v[1] + v[2], v[0]], steps: [t(`एकूण ${n ** 3} − एकही न रंगलेले ${v[0]}`, `All ${n ** 3} − not painted at all ${v[0]}`), `= ${n ** 3 - v[0]}`, t('युक्ती: सगळे − आतले न रंगलेले', 'Trick: all − the unpainted ones inside')] }) };
    const order = L === 1 ? [['v3', 'v2'], ['v2', 'v1'], ['v3', 'v1'], ['v1', 'v0']] : [['v2', 'v0'], ['v1', 'some'], ['v3', 'v1'], ['v0', 'some'], ['v2', 'v1']];
    return pairUp(R, fig, Q, order, '🧊');
  } };

  // ═════════════ 🔺 आकृतीत किती त्रिकोण / आयत / चौरस? — एका आकृतीवर 2 प्रश्न ═════════════
  // The figure is made of straight lines (6 families, random parts, turned/mirrored); the answer is COUNTED by
  // code (every 3 / 4 points joined by drawn lines), never by a formula → always right, whatever the figure.
  function countFig(segs) {
    const E = 1e-6, lines = new Map();
    for (const [x1, y1, x2, y2] of segs) {
      let dx = x2 - x1, dy = y2 - y1; const l = Math.hypot(dx, dy); dx /= l; dy /= l;
      if (dx < -E || (Math.abs(dx) < E && dy < 0)) { dx = -dx; dy = -dy; }
      const c = -dy * x1 + dx * y1, key = [dx, dy, c].map(v => Math.round(v * 1e5)).join(',');
      if (!lines.has(key)) lines.set(key, { dx, dy, c, iv: [] });
      const L = lines.get(key), t1 = dx * x1 + dy * y1, t2 = dx * x2 + dy * y2; L.iv.push([Math.min(t1, t2), Math.max(t1, t2)]);
    }
    const LS = [...lines.values()];
    LS.forEach(L => { L.iv.sort((a, b) => a[0] - b[0]); const m = []; for (const v of L.iv) { if (m.length && v[0] <= m[m.length - 1][1] + E) m[m.length - 1][1] = Math.max(m[m.length - 1][1], v[1]); else m.push(v.slice()); } L.iv = m; });
    const at = (L, t) => [L.dx * t - L.dy * L.c, L.dy * t + L.dx * L.c], tOf = (L, p) => L.dx * p[0] + L.dy * p[1];
    const onL = (L, p) => Math.abs(-L.dy * p[0] + L.dx * p[1] - L.c) < 1e-5 && L.iv.some(v => tOf(L, p) >= v[0] - 1e-5 && tOf(L, p) <= v[1] + 1e-5);
    const pts = [], addP = p => { if (!pts.some(q => Math.abs(q[0] - p[0]) < 1e-5 && Math.abs(q[1] - p[1]) < 1e-5)) pts.push(p); };
    LS.forEach(L => L.iv.forEach(v => { addP(at(L, v[0])); addP(at(L, v[1])); }));
    for (let i = 0; i < LS.length; i++) for (let j = i + 1; j < LS.length; j++) {
      const A = LS[i], B = LS[j], det = A.dx * B.dy - A.dy * B.dx; if (Math.abs(det) < E) continue;
      // point on A: at(A,t); solve -B.dy*x + B.dx*y = B.c
      const t = (B.c - (-B.dy * (-A.dy * A.c) + B.dx * (A.dx * A.c))) / (-B.dy * A.dx + B.dx * A.dy), p = at(A, t);
      if (onL(A, p) && onL(B, p)) addP(p);
    }
    const n = pts.length, conn = pts.map(() => new Array(n).fill(false));
    LS.forEach(L => L.iv.forEach(v => { const on = pts.map((p, i) => i).filter(i => onL(L, pts[i]) && tOf(L, pts[i]) >= v[0] - 1e-5 && tOf(L, pts[i]) <= v[1] + 1e-5); on.forEach(i => on.forEach(j => { if (i !== j) conn[i][j] = true; })); }));
    const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    let tri = 0; const triA = [];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (conn[i][j]) for (let k = j + 1; k < n; k++) { const cr = Math.abs(cross(pts[i], pts[j], pts[k])); if (conn[i][k] && conn[j][k] && cr > 1e-4) { tri++; triA.push(cr / 2); } }
    const groups = new Map();
    for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) { const m = [(pts[i][0] + pts[k][0]) / 2, (pts[i][1] + pts[k][1]) / 2], d = Math.hypot(pts[i][0] - pts[k][0], pts[i][1] - pts[k][1]); const key = [m[0], m[1], d].map(v => Math.round(v * 1e4)).join(','); if (!groups.has(key)) groups.set(key, []); groups.get(key).push([i, k]); }
    let rect = 0, sq = 0; const recs = [];
    for (const g of groups.values()) for (let a = 0; a < g.length; a++) for (let b = a + 1; b < g.length; b++) {
      const [i, k] = g[a], [j, l] = g[b];
      if (!(conn[i][j] && conn[j][k] && conn[k][l] && conn[l][i])) continue;
      if (Math.abs(cross(pts[i], pts[j], pts[k])) < 1e-4) continue;
      const a1 = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]), a2 = Math.hypot(pts[j][0] - pts[k][0], pts[j][1] - pts[k][1]), isSq = Math.abs(a1 - a2) < 1e-4;
      rect++; if (isSq) sq++;
      recs.push({ area: a1 * a2, sq: isSq, side: isSq ? a1 : 0, tilt: Math.abs(pts[i][0] - pts[j][0]) > 1e-4 && Math.abs(pts[i][1] - pts[j][1]) > 1e-4 });
    }
    return { tri, rect, sq, triA, recs };
  }
  const COUNT_FAM = {
    // rectangle cut by lines (equal squares or unequal strips), some cells with one or two diagonals
    grid: (R, L) => { const W = R.ri(2, L === 1 ? 3 : 4), H = R.ri(1, L === 1 ? 2 : 3), wx = [0]; for (let i = 0; i < W; i++) wx.push(wx[i] + (L >= 2 && R.r() < 0.3 ? 2 : 1));
      const s = [[0, 0, wx[W], 0], [0, H, wx[W], H], ...wx.map(x => [x, 0, x, H]), ...Array.from({ length: H - 1 }, (_, i) => [0, i + 1, wx[W], i + 1])];
      const nd = R.ri(1, L === 1 ? 1 : L === 2 ? 2 : 4);
      for (let d = 0; d < nd; d++) { const cx = R.ri(0, W - 1), cy = R.ri(0, H - 1), both = L >= 2 && R.r() < 0.4; s.push(R.r() < 0.5 ? [wx[cx], cy, wx[cx + 1], cy + 1] : [wx[cx], cy + 1, wx[cx + 1], cy]); if (both) s.push([wx[cx], cy, wx[cx + 1], cy + 1], [wx[cx], cy + 1, wx[cx + 1], cy]); }
      const long = L === 3 && R.r() < 0.4; if (long) s.push([0, 0, wx[W], H]);   // one long diagonal over the whole figure
      const cell = new Map(); s.slice(4 + (W - 1) + (H - 1)).forEach(([a, b, c, d]) => { if (long && a === 0 && b === 0 && c === wx[W] && d === H) return; const k = Math.min(a, c) + ',' + Math.min(b, d); if (!cell.has(k)) cell.set(k, new Set()); cell.get(k).add((c - a) * (d - b) > 0 ? 'd' : 'u'); });
      s.meta = { V: W + 1, H: H + 1, one: [...cell.values()].filter(x => x.size === 1).length, X: [...cell.values()].filter(x => x.size === 2).length };
      return s; },
    // triangle with lines from the top to the base, and lines across
    fan: (R, L) => { const s = [[0, 0, -4, 4], [0, 0, 4, 4], [-4, 4, 4, 4]], xs = R.shuffle([-3, -2, -1, 0, 1, 2, 3]).slice(0, R.ri(1, L === 1 ? 2 : 3));
      xs.forEach(x => s.push([0, 0, x, 4])); const hs = R.shuffle([1, 2, 3]).slice(0, L === 1 ? R.ri(0, 1) : R.ri(1, 2)); hs.forEach(y => s.push([-y, y, y, y])); s.meta = { n: xs.length + 2, layers: hs.length + 1 }; return s; },
    // rectangle / square with diagonals, middle lines, the diamond joining the middles
    rectX: (R, L) => { const W = R.pick([2, 4]), H = 2, s = [[0, 0, W, 0], [W, 0, W, H], [W, H, 0, H], [0, H, 0, 0]], o = R.shuffle(['d1', 'd2', 'mv', 'mh', 'dia']).slice(0, L === 1 ? 2 : L === 2 ? 3 : 4);
      if (o.includes('d1')) s.push([0, 0, W, H]); if (o.includes('d2')) s.push([W, 0, 0, H]); if (o.includes('mv')) s.push([W / 2, 0, W / 2, H]); if (o.includes('mh')) s.push([0, 1, W, 1]);
      if (o.includes('dia')) s.push([W / 2, 0, W, 1], [W, 1, W / 2, H], [W / 2, H, 0, 1], [0, 1, W / 2, 0]);
      s.meta = { V: 2 + (o.includes('mv') ? 1 : 0), H: 2 + (o.includes('mh') ? 1 : 0), o }; return s; },
    // triangle with the triangle of its middles, medians
    // (not a right angle at the top: no tilted squares hidden in it)
    triMid: (R, L) => { const s = [[0, 5, 8, 5], [8, 5, 3, 0], [3, 0, 0, 5]], o = R.shuffle(['m1', 'm2', 'm3', 'med', 'h']).slice(0, L === 1 ? 2 : L === 2 ? 3 : 4);
      if (o.includes('m1')) s.push([1.5, 2.5, 5.5, 2.5]); if (o.includes('m2')) s.push([1.5, 2.5, 4, 5]); if (o.includes('m3')) s.push([5.5, 2.5, 4, 5]); if (o.includes('med')) s.push([3, 0, 4, 5]); if (o.includes('h')) s.push([0.75, 3.75, 6.75, 3.75]); s.meta = { o }; return s; },
    // a house: rectangle + roof
    house: (R, L) => { const s = [[0, 2, 4, 2], [4, 2, 4, 6], [4, 6, 0, 6], [0, 6, 0, 2], [0, 2, 2, 0.5], [2, 0.5, 4, 2]], o = R.shuffle(['mid', 'd1', 'd2', 'mh', 'roofMid']).slice(0, L === 1 ? 1 : L === 2 ? 2 : 3);
      if (o.includes('mid')) s.push([2, 0.5, 2, 6]); if (o.includes('d1')) s.push([0, 2, 4, 6]); if (o.includes('d2')) s.push([4, 2, 0, 6]); if (o.includes('mh')) s.push([0, 4, 4, 4]); if (o.includes('roofMid')) s.push([1, 1.25, 3, 1.25]); s.meta = { V: 2 + (o.includes('mid') ? 1 : 0), H: 2 + (o.includes('mh') ? 1 : 0), o }; return s; },
  };
  T.countPair = { name: 'आकृती मोजणी — किती त्रिकोण / आयत / चौरस (एका आकृतीवर 2 प्रश्न)', gen(R, L, g7) {
    L = L || 2;
    const lim = [0, 12, 24, 44][L];
    for (let tr = 0; tr < 30; tr++) {
      const fam = R.pick(L === 1 ? ['grid', 'fan', 'rectX', 'triMid', 'house'] : ['grid', 'grid', 'fan', 'rectX', 'triMid', 'house']);
      let segs = COUNT_FAM[fam](R, L); const meta = { ...segs.meta };
      // turn / mirror (the count does not change, the picture does)
      const fx = R.r() < 0.5, fy = fam !== 'house' && R.r() < 0.4, sw = (fam === 'grid' || fam === 'rectX') && R.r() < 0.3;
      segs = segs.map(([a, b, c, d]) => { let p = [a, b, c, d]; if (sw) p = [b, a, d, c]; if (fx) p = [-p[0], p[1], -p[2], p[3]]; if (fy) p = [p[0], -p[1], p[2], -p[3]]; return p; });
      if (sw && meta.V) [meta.V, meta.H] = [meta.H, meta.V];
      const c = countFig(segs);
      if (c.tri > lim || c.rect > lim || c.tri + c.rect < 3) continue;
      // "remove the red line": only when it changes the triangles (the figure then shows that line in red)
      const c2 = countFig(segs.slice(0, -1)), redLine = c.tri >= 3 && c2.tri < c.tri && c2.tri >= 1 && R.r() < (fam === 'fan' || fam === 'triMid' ? 0.9 : 0.35);
      const xs = segs.flatMap(s => [s[0], s[2]]), ys = segs.flatMap(s => [s[1], s[3]]), x0 = Math.min(...xs), y0 = Math.min(...ys), sc = Math.min(240 / ((Math.max(...xs) - x0) || 1), 170 / ((Math.max(...ys) - y0) || 1));
      const X = x => 14 + (x - x0) * sc, Y = y => 14 + (y - y0) * sc;
      const fig = svg(Math.ceil(28 + (Math.max(...xs) - x0) * sc), Math.ceil(28 + (Math.max(...ys) - y0) * sc), segs.map(([a, b, cc, d], i) => `<line x1="${X(a).toFixed(1)}" y1="${Y(b).toFixed(1)}" x2="${X(cc).toFixed(1)}" y2="${Y(d).toFixed(1)}" stroke="${redLine && i === segs.length - 1 ? '#d32f2f' : '#222'}" stroke-width="${redLine && i === segs.length - 1 ? 3.2 : 2.4}" stroke-linecap="round"/>`).join(''));
      const hint = { tri: t('युक्ती: एकेक लहान त्रिकोण मोजा, मग दोन-दोन, तीन-तीन भाग मिळून होणारे मोठे त्रिकोण; प्रत्येक बाजू काढलेल्या रेषेवरच हवी', 'Trick: count the small triangles one by one, then the bigger ones made of 2, 3 … parts; every side must lie on a drawn line'), rect: t('युक्ती: आडव्या व उभ्या रेषांच्या जोड्या निवडा: प्रत्येक जोडी एक आयत देते (चौरसही आयतच)', 'Trick: choose pairs of flat and upright lines: every pair gives a rectangle (a square is a rectangle too)') };
      const near = a => [a + 1, Math.max(1, a - 1), a + 2, a + 3, Math.max(1, a - 2)];
      // ── युक्ती (quick way) for this very figure: a formula only when it gives the counted answer, else "आकारानुसार" ──
      const C2 = k => k * (k - 1) / 2;
      // a triangle with lines only from the top and only across = the same पंखा rule
      const F = fam === 'fan' ? meta : fam === 'triMid' && !meta.o.includes('m2') && !meta.o.includes('m3') ? { n: 2 + (meta.o.includes('med') ? 1 : 0), layers: 1 + (meta.o.includes('m1') ? 1 : 0) + (meta.o.includes('h') ? 1 : 0) } : null;
      const bySize = list => { const m = new Map(); list.forEach(v => { const k = Math.round(v * 1e3); m.set(k, (m.get(k) || 0) + 1); }); return [...m.entries()].sort((a, b) => a[0] - b[0]).map(e => e[1]); };
      const sizeLine = (list, what) => { const g = bySize(list); return g.length > 1 ? t(`आकारानुसार (लहान → मोठे) मोजा: ${g.join(' + ')} = ${list.length} ${what}`, `Count by size (small → big): ${g.join(' + ')} = ${list.length} ${what}`) : t(`सगळे ${what} एकाच आकाराचे: ${list.length}`, `All the ${what} are of one size: ${list.length}`); };
      const TRI = t('त्रिकोण', 'triangles'), REC = t('आयत', 'rectangles');
      const triTrick = () => {
        const ANS = x => t(`उत्तर ${x}`, `Answer ${x}`);
        if (F && C2(F.n) * F.layers === c.tri) return [t(`युक्ती: शिरोबिंदूपासून तळाला जाणाऱ्या रेषा मोजा (दोन बाजू धरून) = ${F.n}`, `Trick: count the lines from the top vertex to the base (with the two sides) = ${F.n}`), t(`एका थरात त्रिकोण = ${F.n} × ${F.n - 1} ÷ 2 = ${C2(F.n)}`, `Triangles in one layer = ${F.n} × ${F.n - 1} ÷ 2 = ${C2(F.n)}`), F.layers > 1 ? t(`आडव्या रेषांमुळे ${F.layers} थर → ${C2(F.n)} × ${F.layers} = ${c.tri}`, `The flat lines make ${F.layers} layers → ${C2(F.n)} × ${F.layers} = ${c.tri}`) : ANS(c.tri)];
        if (fam === 'grid' && meta.one * 2 + meta.X * 8 === c.tri) return [t('युक्ती: एक कर्ण असलेल्या खोलीत 2 त्रिकोण; दोन्ही कर्ण (×) असलेल्या खोलीत 8 (4 लहान + 4 अर्धे)', 'Trick: a box with one diagonal has 2 triangles; a box with both diagonals (×) has 8 (4 small + 4 halves)'), `${meta.one ? meta.one + ' × 2' : ''}${meta.one && meta.X ? ' + ' : ''}${meta.X ? meta.X + ' × 8' : ''} = ${c.tri}`];
        if (fam === 'rectX' && c.tri === 8 && meta.o.includes('d1') && meta.o.includes('d2')) return [t('युक्ती: दोन्ही कर्ण असलेल्या आयतात नेहमी 8 त्रिकोण (4 लहान + कर्णाने केलेले 4 अर्धे)', 'Trick: a rectangle with both diagonals always has 8 triangles (4 small + 4 halves made by the diagonals)'), ANS(c.tri)];
        if (fam === 'rectX' && c.tri === 16 && meta.o.includes('d1') && meta.o.includes('d2') && meta.V === 3 && meta.H === 3 && !meta.o.includes('dia')) return [t('युक्ती: कर्ण + दोन्ही मधल्या रेषा = नेहमी 16 त्रिकोण', 'Trick: diagonals + both middle lines = always 16 triangles'), sizeLine(c.triA, TRI)];
        if (fam === 'triMid' && c.tri === 5) return [t('युक्ती: बाजूंचे मध्यबिंदू जोडले की 4 लहान + 1 मोठा = 5 त्रिकोण', 'Trick: joining the midpoints of the sides gives 4 small + 1 big = 5 triangles'), ANS(c.tri)];
        return [hint.tri, sizeLine(c.triA, TRI)];
      };
      const rectTrick = () => {
        const ax = c.recs.filter(r => !r.tilt).length, tl = c.rect - ax;
        if (meta.V && C2(meta.V) * C2(meta.H) === ax && ax) return [t(`युक्ती: उभ्या रेषा ${meta.V} → जोड्या ${meta.V} × ${meta.V - 1} ÷ 2 = ${C2(meta.V)}`, `Trick: ${meta.V} upright lines → pairs ${meta.V} × ${meta.V - 1} ÷ 2 = ${C2(meta.V)}`), t(`आडव्या रेषा ${meta.H} → जोड्या ${meta.H} × ${meta.H - 1} ÷ 2 = ${C2(meta.H)}`, `${meta.H} flat lines → pairs ${meta.H} × ${meta.H - 1} ÷ 2 = ${C2(meta.H)}`), t(`एक उभी जोडी + एक आडवी जोडी = एक आयत → ${C2(meta.V)} × ${C2(meta.H)} = ${ax}`, `one upright pair + one flat pair = one rectangle → ${C2(meta.V)} × ${C2(meta.H)} = ${ax}`), tl ? t(`+ तिरके चौरस ${tl} (समभुज चौकोनामुळे) = ${c.rect}`, `+ ${tl} tilted squares (from the rhombus) = ${c.rect}`) : t(`उत्तर ${c.rect}${c.sq ? ` (त्यांपैकी ${c.sq} चौरस)` : ''}`, `Answer ${c.rect}${c.sq ? ` (${c.sq} of them squares)` : ''}`)];
        return [hint.rect, sizeLine(c.recs.map(r => r.area), REC)];
      };
      const sqTrick = () => { const s2 = c.recs.filter(r => r.sq), tl = s2.filter(r => r.tilt).length, st = s2.filter(r => !r.tilt);
        const g = bySize(st.map(r => r.side)); return [t('युक्ती: लहान चौरस, मग 2 × 2 चे, 3 × 3 चे … असे आकारानुसार मोजा', 'Trick: count by size — small squares, then 2 × 2, 3 × 3 …'), t(`सरळ चौरस: ${g.length > 1 ? g.join(' + ') + ' = ' : ''}${st.length}${tl ? `; तिरके चौरस ${tl} (विसरू नका!)` : ''}`, `Straight squares: ${g.length > 1 ? g.join(' + ') + ' = ' : ''}${st.length}${tl ? `; tilted squares ${tl} (do not forget them!)` : ''}`), t(`एकूण ${c.sq}`, `In all ${c.sq}`)]; };
      const lessTrick = () => {
        const last = segs[segs.length - 1], hor = Math.abs(last[1] - last[3]) < 1e-6 && !sw;
        if (F && hor && C2(F.n) * (F.layers - 1) === c2.tri) return [t(`युक्ती: आत्ता ${F.layers} थर × ${C2(F.n)} = ${c.tri} त्रिकोण`, `Trick: now ${F.layers} layers × ${C2(F.n)} = ${c.tri} triangles`), t(`लाल आडवी रेषा काढली की ${F.layers - 1} थर उरतात`, `Without the red flat line, ${F.layers - 1} layers are left`), `${C2(F.n)} × ${F.layers - 1} = ${c2.tri}`];
        if (F && !hor && C2(F.n - 1) * F.layers === c2.tri) return [t(`युक्ती: शिरोबिंदूपासूनची एक रेषा कमी: ${F.n - 1} रेषा → ${F.n - 1} × ${F.n - 2} ÷ 2 = ${C2(F.n - 1)}`, `Trick: one line less from the top vertex: ${F.n - 1} lines → ${F.n - 1} × ${F.n - 2} ÷ 2 = ${C2(F.n - 1)}`), F.layers > 1 ? t(`${F.layers} थर → ${C2(F.n - 1)} × ${F.layers} = ${c2.tri}`, `${F.layers} layers → ${C2(F.n - 1)} × ${F.layers} = ${c2.tri}`) : t(`उत्तर ${c2.tri}`, `Answer ${c2.tri}`)];
        return [t('युक्ती: लाल रेषा नसलेली आकृती डोळ्यासमोर आणा; त्या रेषेवर बाजू असलेले त्रिकोण आता मोडतात', 'Trick: picture the figure without the red line; the triangles with a side on that line are broken now'), sizeLine(c2.triA, TRI), t(`${c.tri} पैकी ${c.tri - c2.tri} मोडले → उत्तर ${c2.tri}`, `${c.tri - c2.tri} of ${c.tri} are broken → answer ${c2.tri}`)];
      };
      const Q = {
        less: () => redLine && mk(R, { q: t('खालील आकृतीतील लाल रेषा काढून टाकली तर किती त्रिकोण उरतील?', 'If the red line in the figure below is removed, how many triangles will be left?'), a: c2.tri, w: [c.tri, ...near(c2.tri), c.tri - c2.tri].filter(v => v !== c2.tri), steps: lessTrick() }),
        tri: () => c.tri >= 2 && mk(R, { q: t(`खालील आकृतीत एकूण किती त्रिकोण आहेत?${redLine ? ' (लाल रेषाही धरून)' : ''}`, `How many triangles are there in the given figure?${redLine ? ' (with the red line too)' : ''}`), a: c.tri, w: [...near(c.tri), c.rect].filter(v => v !== c.tri), steps: triTrick() }),
        rect: () => c.rect >= 2 && mk(R, { q: t('खालील आकृतीत एकूण किती आयत आहेत? (चौरसही आयतच मोजा)', 'How many rectangles are there in the given figure? (count squares as rectangles too)'), a: c.rect, w: [...near(c.rect), c.rect - c.sq || c.rect + 4].filter(v => v !== c.rect), steps: rectTrick() }),
        sq: () => c.sq >= 2 && c.sq < c.rect && mk(R, { q: t('खालील आकृतीत एकूण किती चौरस आहेत?', 'How many squares are there in the given figure?'), a: c.sq, w: [c.rect, ...near(c.sq)].filter(v => v !== c.sq), steps: sqTrick() }),
        more: () => c.tri && c.rect && c.tri !== c.rect && mk(R, { q: t('खालील आकृतीत त्रिकोण आणि आयत (चौरसांसह) यांच्या संख्येत किती फरक आहे?', 'In the given figure, what is the difference between the number of triangles and of rectangles (with squares)?'), a: Math.abs(c.tri - c.rect), w: [c.tri + c.rect, ...near(Math.abs(c.tri - c.rect))].filter(v => v !== Math.abs(c.tri - c.rect)), steps: [t(`त्रिकोण ${c.tri}, आयत ${c.rect}`, `Triangles ${c.tri}, rectangles ${c.rect}`), t(`फरक = ${Math.abs(c.tri - c.rect)}`, `Difference = ${Math.abs(c.tri - c.rect)}`), t('युक्ती: दोन्ही वेगळे मोजा, मग वजा करा', 'Trick: count both separately, then subtract')] }),
      };
      const q = pairUp(R, fig, Q, redLine ? [['tri', 'less']] : [['tri', 'rect'], ['rect', 'sq'], ['tri', 'sq'], ...(L === 3 ? [['tri', 'more'], ['sq', 'more']] : [])], '🔺');
      if (q) { q.cnt = c; return q; }
    }
    return null;
  } };

  // ═════════════ 🔷 आकृतिबंध (4थी अभ्यासक्रम 8%; 2026 पेपर प्र. 26, 40, 66, 71) — 5 प्रकार, एका आकृतीवर 2 प्रश्न ═════════════
  //  grow   — चित्रांचे वाढणारे गट (1 त्रिकोण, 1 चौरस, 2, 2, 3, 3 …), आतली खूण वर-खाली बदलते → पुढचा गट (पर्याय चित्रांत)
  //  numTri — संख्या-त्रिकोण: वरची संख्या नियमाने वाढते, कोपरे ±, मध्ये बेरीज → पुढचा त्रिकोण (पर्याय चित्रांत)
  //  faces  — चेहऱ्यांचा क्रम (2–3 चेहरे पुन्हा पुन्हा) → पुढचे 2 चेहरे / n वा चेहरा (पर्याय चित्रांत)
  //  numSeq — संख्या आकृतिबंध (फरक 1, 2, 3 … / आलटून पालटून / दुप्पट) → पुढच्या 3 संख्या + n वे पद
  //  build  — वाढणारी आकृती (काड्यांचे चौरस, ठिपक्यांचे त्रिकोण, L) → 5 व्या आकृतीत किती / कितव्या आकृतीत N
  // option words → picture; two different pictures never share the same words (else the right answer could show a wrong picture)
  const putPic = (map, t, pic) => { while (map[t] && map[t] !== pic) t += ' ′'; map[t] = pic; return t; };
  const figOpts = (q, map) => { if (!q) return q; q.ofig = {}; for (const k of 'ABCD') { const s = map[q.options[k]]; if (!s) return null; q.ofig[k] = s; } return q; };
  const MARK = {
    dot: (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#111"/>`,
    star: (x, y) => `<text x="${x}" y="${y + 4}" font-size="12" text-anchor="middle" font-family="Arial">✱</text>`,
    cross: (x, y) => `<path d="M${x - 3},${y - 3} L${x + 3},${y + 3} M${x + 3},${y - 3} L${x - 3},${y + 3}" stroke="#111" stroke-width="1.6"/>`,
  };
  const SHP = {
    tri: { d: (x, y) => `<polygon points="${x + 16},${y + 3} ${x + 30},${y + 29} ${x + 2},${y + 29}" fill="#fff" stroke="#111" stroke-width="1.6"/>`, at: [[16, 15], [16, 24]], nm: 'त्रिकोण', en: 'triangles' },
    tdn: { d: (x, y) => `<polygon points="${x + 2},${y + 3} ${x + 30},${y + 3} ${x + 16},${y + 29}" fill="#fff" stroke="#111" stroke-width="1.6"/>`, at: [[16, 9], [16, 17]], nm: 'उलटा त्रिकोण', en: 'upside-down triangles' },
    sq: { d: (x, y) => `<rect x="${x + 4}" y="${y + 4}" width="24" height="24" fill="#fff" stroke="#111" stroke-width="1.6"/>`, at: [[16, 10], [16, 23]], nm: 'चौरस', en: 'squares' },
    ci: { d: (x, y) => `<circle cx="${x + 16}" cy="${y + 16}" r="13" fill="#fff" stroke="#111" stroke-width="1.6"/>`, at: [[16, 9], [16, 23]], nm: 'वर्तुळ', en: 'circles' },
    dia: { d: (x, y) => `<polygon points="${x + 16},${y + 2} ${x + 30},${y + 16} ${x + 16},${y + 30} ${x + 2},${y + 16}" fill="#fff" stroke="#111" stroke-width="1.6"/>`, at: [[16, 10], [16, 22]], nm: 'समभुज चौकोन', en: 'rhombuses' },
  };
  const cellSvg = (x, y, it) => SHP[it.s].d(x, y) + (it.m ? MARK[it.m](x + SHP[it.s].at[it.p][0], y + SHP[it.s].at[it.p][1]) : '');
  const strip = (items, q) => { const W = items.length * 34 + (q ? 30 : 0) + 4; return svg(W, 36, items.map((it, i) => cellSvg(2 + i * 34, 2, it)).join('') + (q ? `<text x="${W - 16}" y="27" font-size="24" font-weight="700" text-anchor="middle" font-family="Arial">?</text>` : '')); };
  // faces: h = hair (0 none, 1 spikes, 2 curl), e = eyes (0 dots, 1 rings), m = mouth (0 smile, 1 frown, 2 straight), b = beard, n = nose (0 line, 1 dot)
  function faceSvg(x, y, f) {
    const cx = x + 22, cy = y + 24;
    let s = `<circle cx="${cx}" cy="${cy}" r="15" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
    s += f.e ? `<circle cx="${cx - 5}" cy="${cy - 4}" r="2.3" fill="none" stroke="#111" stroke-width="1.2"/><circle cx="${cx + 5}" cy="${cy - 4}" r="2.3" fill="none" stroke="#111" stroke-width="1.2"/>` : `<circle cx="${cx - 5}" cy="${cy - 4}" r="1.6" fill="#111"/><circle cx="${cx + 5}" cy="${cy - 4}" r="1.6" fill="#111"/>`;
    s += f.n ? `<circle cx="${cx}" cy="${cy + 1}" r="1.2" fill="#111"/>` : `<line x1="${cx}" y1="${cy - 1}" x2="${cx}" y2="${cy + 3}" stroke="#111" stroke-width="1.2"/>`;
    s += f.m === 0 ? `<path d="M${cx - 5},${cy + 6} Q${cx},${cy + 10} ${cx + 5},${cy + 6}" fill="none" stroke="#111" stroke-width="1.3"/>` : f.m === 1 ? `<path d="M${cx - 5},${cy + 9} Q${cx},${cy + 5} ${cx + 5},${cy + 9}" fill="none" stroke="#111" stroke-width="1.3"/>` : `<line x1="${cx - 5}" y1="${cy + 7}" x2="${cx + 5}" y2="${cy + 7}" stroke="#111" stroke-width="1.3"/>`;
    if (f.h === 1) s += `<path d="M${cx - 6},${cy - 15} L${cx - 3},${cy - 21} L${cx},${cy - 15} L${cx + 3},${cy - 21} L${cx + 6},${cy - 15}" fill="none" stroke="#111" stroke-width="1.3"/>`;
    if (f.h === 2) s += `<path d="M${cx - 4},${cy - 15} q4,-8 8,0" fill="none" stroke="#111" stroke-width="1.3"/>`;
    if (f.b) s += `<path d="M${cx - 4},${cy + 15} L${cx},${cy + 21} L${cx + 4},${cy + 15}" fill="none" stroke="#111" stroke-width="1.3"/>`;
    return s;
  }
  const faceRow = (fs, q) => { const W = fs.length * 46 + (q ? 30 : 0) + 4; return svg(W, 52, fs.map((f, i) => faceSvg(2 + i * 46, 2, f)).join('') + (q ? `<text x="${W - 16}" y="32" font-size="24" font-weight="700" text-anchor="middle" font-family="Arial">?</text>` : '')); };
  const triSvg = (x, y, t) => `<polygon points="${x + 55},${y + 18} ${x + 90},${y + 72} ${x + 20},${y + 72}" fill="#fff" stroke="#111" stroke-width="1.5"/>
    <text x="${x + 55}" y="${y + 13}" font-size="14" text-anchor="middle" font-family="Arial">${t[0]}</text><text x="${x + 17}" y="${y + 88}" font-size="14" text-anchor="end" font-family="Arial">${t[1]}</text>
    <text x="${x + 93}" y="${y + 88}" font-size="14" text-anchor="start" font-family="Arial">${t[2]}</text><text x="${x + 55}" y="${y + 60}" font-size="14" text-anchor="middle" font-family="Arial">${t[3]}</text>`;

  const shN = k => t(SHP[k].nm, SHP[k].en);
  const ordE = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
  T.patternPair = { name: 'आकृतिबंध — चित्रांचे गट, संख्या-त्रिकोण, चेहऱ्यांचा क्रम, संख्या आकृतिबंध, वाढणारी आकृती (2 प्रश्न)', gen(R, L, g7) {
    L = L || 2;
    const kind = R.pick(L === 1 ? ['grow', 'faces', 'numSeq', 'build'] : ['grow', 'numTri', 'faces', 'numSeq', 'build']);
    const ord = n => t(n + ' वे', ordE(n));
    if (kind === 'grow') {
      const [A, B] = R.shuffle(['tri', 'sq', 'ci', 'dia']).slice(0, 2), marks = L === 1 ? [null, null] : R.shuffle(['dot', 'star', 'cross']).slice(0, 2);
      const step = L === 3 && R.r() < 0.5 ? 2 : 1, groups = 3;   // sizes 1,2,3 (or 1,3,5 at L3)
      const size = g => 1 + g * step, alt = L >= 2;   // each shape's mark goes top / bottom by turns, across the whole row
      const cnt = { A: 0, B: 0 }, item = (who) => { const s = who === 'A' ? A : B, m = who === 'A' ? marks[0] : marks[1], p = alt ? cnt[who]++ % 2 : 0; return { s, m, p }; };
      const seq = []; for (let g = 0; g < groups; g++) { for (let i = 0; i < size(g); i++) seq.push(item('A')); for (let i = 0; i < size(g); i++) seq.push(item('B')); }
      const n = size(groups), next = []; const c0 = { ...cnt };
      for (let i = 0; i < n; i++) next.push(item('A')); for (let i = 0; i < n; i++) next.push(item('B'));
      const fig = strip(seq, true);
      const W = {
        ok: next,
        fewer: (() => { const c = { ...c0 }, o = []; const it = w => { const s = w === 'A' ? A : B, m = w === 'A' ? marks[0] : marks[1], p = alt ? c[w]++ % 2 : 0; return { s, m, p }; }; for (let i = 0; i < n - step; i++) o.push(it('A')); for (let i = 0; i < n - step; i++) o.push(it('B')); return o; })(),
        swap: [...next.slice(n), ...next.slice(0, n)],
        same: next.map(x => ({ ...x, p: 0 })),
        flip: next.map(x => ({ ...x, p: 1 - x.p })),
        shape: next.map(x => x.s === 'tri' ? { ...x, s: 'tdn' } : x.s === A ? { ...x, s: B } : { ...x, s: A }),
      };
      const key = o => o.map(x => x.s + (x.m || '') + x.p).join(',');
      const cand = Object.entries(W).filter(([k, v]) => k === 'ok' || key(v) !== key(W.ok)).map(([k, v]) => [k, v]);
      const uniq = []; for (const [k, v] of cand) if (!uniq.some(([, u]) => key(u) === key(v))) uniq.push([k, v]);
      if (uniq.length < 4) return null;
      // the option's words (the picture is what the child sees; these words go in the उकल)
      const desc = v => { const f = v[0].s, nF = v.filter(x => x.s === f).length, g = v.find(x => x.s !== f), nG = g ? v.filter(x => x.s === g.s).length : 0;
        const up = t('वर', 'top'), dn = t('खाली', 'bottom');
        const mk2 = v[0].m ? (v.every(x => x.p === 0) ? t(' — खूण सगळीकडे वर', ' — mark always at the top') : v.every(x => x.p === 1) ? t(' — खूण सगळीकडे खाली', ' — mark always at the bottom') : t(` — खूण ${v.map(x => x.p ? dn : up).slice(0, 2).join(', ')}…`, ` — mark ${v.map(x => x.p ? dn : up).slice(0, 2).join(', ')}…`)) : '';
        return t(`${nF} ${SHP[f].nm}, मग ${nG} ${g ? SHP[g.s].nm : ''}${mk2}`, `${nF} ${SHP[f].en}, then ${nG} ${g ? SHP[g.s].en : ''}${mk2}`); };
      const map = {}, txt = (k, v) => putPic(map, desc(v), strip(v, false));
      const okT = txt('ok', W.ok), wrongT = uniq.filter(([k]) => k !== 'ok').map(([k, v]) => txt(k, v));
      const total = (groups + 1) * (2 + step * groups) / 2;   // 1+2+3+4 (or 1+3+5+7)
      const sizes = Array.from({ length: groups }, (_, g) => size(g)).join(', ');
      const Q = {
        next: () => figOpts(mk(R, { q: t('खालील चित्रांचा आकृतिबंध पूर्ण करा. "?" च्या जागी कोणती चित्रे येतील?', 'Complete the picture pattern given below. Which pictures will come in place of "?"?'), a: okT, w: wrongT,
          steps: [t(`युक्ती: गट मोजा — ${sizes} … म्हणून पुढचा गट ${n} चा`, `Trick: count the groups — ${sizes} … so the next group has ${n}`), t(`आधी ${shN(A)}, मग ${shN(B)}`, `First ${shN(A)}, then ${shN(B)}`), ...(alt ? [t('प्रत्येक आकृतीतील खूण आलटून पालटून वर-खाली येते (त्याच आकाराच्या मागच्या आकृतीपासून पुढे)', 'The mark inside goes top and bottom by turns (continue from the last shape of the same kind)')] : [])] }), map),
        total: () => mk(R, { q: t(`खालील चित्रांच्या आकृतिबंधात "?" च्या जागचा गट धरून एकूण किती ${shN(A)} होतील?`, `In the picture pattern below, how many ${shN(A)} will there be in all, including the group in place of "?"?`), a: total, w: [total - n, total + 1, n, total * 2],
          steps: [t(`${shN(A)} चे गट: ${Array.from({ length: groups + 1 }, (_, g) => size(g)).join(' + ')}`, `Groups of ${shN(A)}: ${Array.from({ length: groups + 1 }, (_, g) => size(g)).join(' + ')}`), `= ${total}`, t('युक्ती: सगळे गट (? सह) लिहून बेरीज करा', 'Trick: write all the groups (with ?) and add')] }),
      };
      return pairUp(R, fig, Q, [['next', 'total']], '🔷');
    }
    if (kind === 'numTri') {
      const rules = L === 2 ? [[3, 2], [2, 1], [2, 3], [1, 6], [1, 8]] : [[3, 2], [2, 4], [3, 1], [4, 1]];
      const [m, c] = R.pick(rules), d = R.pick([1, 1, 2]);
      const tops = [R.ri(1, L === 2 ? 4 : 3)]; for (let i = 0; i < 3; i++) tops.push(tops[i] * m + c);
      if (tops[3] > 400) return null;
      const midRule = L === 3 && R.r() < 0.5 ? 'lr' : 'sum';
      const tri = tp => { const l = tp - d, r = tp + d, mid = midRule === 'sum' ? tp + l + r : l + r; return [tp, l, r, mid]; };
      const T4 = tri(tops[3]);
      const fig = svg(3 * 125 + 60, 96, [0, 1, 2].map(i => triSvg(i * 125, 2, tri(tops[i]))).join('') + `<text x="${3 * 125 + 30}" y="60" font-size="28" text-anchor="middle" font-family="Arial">?</text>`);
      const one = tt => svg(118, 94, triSvg(2, 2, tt)), map = {};
      const v = { ok: T4, swap: [T4[0], T4[2], T4[1], T4[3]], mid: [T4[0], T4[1], T4[2], T4[3] - 10], top: [T4[1] + 2 * d + 1, T4[1], T4[1] + 1, T4[3]], ruleW: tri(tops[2] * m) };
      const key = tt => tt.join(',');
      const items = Object.entries(v).filter(([k, tt], i, a) => a.findIndex(([, u]) => key(u) === key(tt)) === i);
      if (items.length < 4) return null;
      const tx = tt => putPic(map, t(`वर ${tt[0]}, कोपरे ${tt[1]} व ${tt[2]}, मध्ये ${tt[3]}`, `top ${tt[0]}, corners ${tt[1]} and ${tt[2]}, middle ${tt[3]}`), one(tt));
      const okT = tx(v.ok), wr = items.filter(([k]) => k !== 'ok').map(([, tt]) => tx(tt));
      const ruleText = m === 1 ? t(`वरची संख्या + ${c}`, `top number + ${c}`) : t(`वरची संख्या × ${m}${c ? ' + ' + c : ''}`, `top number × ${m}${c ? ' + ' + c : ''}`), opT = m === 1 ? `+ ${c}` : `× ${m}${c ? ' + ' + c : ''}`;
      const SUM3 = t('तिन्ही कोपऱ्यांतील संख्यांची बेरीज', 'the sum of the numbers at the three corners'), SUM2 = t('खालच्या दोन संख्यांची बेरीज', 'the sum of the two lower numbers'), midText = midRule === 'sum' ? SUM3 : SUM2;
      const Q = {
        next: () => figOpts(mk(R, { q: t('खालील संख्या-आकृतिबंधात "?" च्या जागी कोणती आकृती येईल?', 'Which figure will replace "?" in the figure pattern given below?'), a: okT, w: wr,
          steps: [t(`युक्ती: आधी वरच्या संख्या पाहा: ${tops.slice(0, 3).join(' → ')} → (${ruleText}) → ${tops[3]}`, `Trick: first look at the top numbers: ${tops.slice(0, 3).join(' → ')} → (${ruleText}) → ${tops[3]}`), t(`खालचे कोपरे = वरची − ${d} व + ${d}`, `Lower corners = top − ${d} and + ${d}`), t(`मधली संख्या = ${midText} = ${T4[3]}`, `Middle number = ${midText} = ${T4[3]}`)] }), map),
        rule: () => mk(R, { q: t('खालील संख्या-आकृतिबंधात त्रिकोणाच्या मधली संख्या कशी मिळते?', 'In the figure pattern below, how is the number inside the triangle found?'), a: midText, w: [midRule === 'sum' ? SUM2 : SUM3, t('वरची संख्या × 2', 'top number × 2'), t('खालच्या दोन संख्यांचा गुणाकार', 'the product of the two lower numbers'), t('वरची संख्या × 3', 'top number × 3')].filter(x => x !== midText),
          steps: [t(`उदा. पहिल्या त्रिकोणात ${tri(tops[0]).slice(0, 3).join(', ')} → ${tri(tops[0])[3]}`, `e.g. in the first triangle ${tri(tops[0]).slice(0, 3).join(', ')} → ${tri(tops[0])[3]}`), midText, t('युक्ती: पहिल्या त्रिकोणावर नियम तपासा, मग दुसऱ्यावर', 'Trick: test the rule on the first triangle, then on the second')] }),
        top: () => mk(R, { q: t('खालील संख्या-आकृतिबंधात "?" च्या आकृतीत सर्वांत वरची संख्या कोणती असेल?', 'In the figure pattern below, what will be the top number of the figure in place of "?"?'), a: tops[3], w: [tops[2] * m, tops[3] + 1, tops[3] - c || tops[3] + 2, tops[2] + tops[1]],
          steps: [t(`युक्ती: ${tops.slice(0, 3).join(', ')} — प्रत्येक पुढची = मागची ${opT}`, `Trick: ${tops.slice(0, 3).join(', ')} — each next one = the one before ${opT}`), `${tops[2]} ${opT} = ${tops[3]}`] }),
      };
      return pairUp(R, fig, Q, [['next', 'rule'], ['top', 'next']], '🔷');
    }
    if (kind === 'faces') {
      const P = L === 1 ? 2 : L === 2 ? R.pick([2, 3]) : 3;
      const attrs = ['h', 'e', 'm', 'b', 'n'], change = R.shuffle(attrs).slice(0, L === 1 ? 1 : 2);
      const base = { h: R.ri(0, 2), e: R.ri(0, 1), m: R.ri(0, 2), b: R.r() < 0.5 ? 1 : 0, n: R.ri(0, 1) };
      const vals = { h: [0, 1, 2], e: [0, 1], m: [0, 1, 2], b: [0, 1], n: [0, 1] };
      const cyc = []; for (let i = 0; i < P; i++) { const f = { ...base }; change.forEach((a, j) => { f[a] = vals[a][(vals[a].indexOf(base[a]) + i * (j + 1)) % vals[a].length]; }); cyc.push(f); }
      if (new Set(cyc.map(f => JSON.stringify(f))).size !== P) return null;
      const shown = 6, seq = Array.from({ length: shown }, (_, i) => cyc[i % P]);
      const fig = faceRow(seq, true), ask = 2, nxt = [cyc[shown % P], cyc[(shown + 1) % P]];
      const tweak = (f, a) => ({ ...f, [a]: vals[a][(vals[a].indexOf(f[a]) + 1) % vals[a].length] });
      const other = attrs.filter(a => !change.includes(a));
      const cands = { ok: nxt, rev: [nxt[1], nxt[0]], t1: [tweak(nxt[0], R.pick(other)), nxt[1]], t2: [nxt[0], tweak(nxt[1], R.pick(other))], t3: [tweak(nxt[0], change[0]), tweak(nxt[1], change[0])] };
      const key = p => JSON.stringify(p);
      const uniq = Object.entries(cands).filter(([k, p], i, a) => a.findIndex(([, u]) => key(u) === key(p)) === i);
      if (uniq.length < 4) return null;
      const fd = f => [t(['', 'काटेरी केस', 'कुरळे केस'][f.h], ['', 'spiky hair', 'curly hair'][f.h]), f.e ? t('गोल डोळे', 'ring eyes') : t('ठिपके डोळे', 'dot eyes'), f.n ? t('ठिपका नाक', 'dot nose') : t('रेघ नाक', 'line nose'), t(['हसरा', 'उदास', 'सरळ तोंड'][f.m], ['smiling', 'sad', 'straight mouth'][f.m]), f.b ? t('दाढी', 'beard') : ''].filter(Boolean).join(', ');
      const map = {}, tx = (k, p) => putPic(map, p.map((f, i) => `${i + 1}) ${fd(f)}`).join(' · '), faceRow(p, false));
      const okT = tx('ok', cands.ok), wr = uniq.filter(([k]) => k !== 'ok').map(([k, p]) => tx(k, p));
      const N = R.ri(12, 25), fN = cyc[(N - 1) % P];
      const singles = { ok: fN, a: tweak(fN, change[0]), b: tweak(fN, R.pick(other)), c: cyc[N % P] };
      const su = Object.entries(singles).filter(([k, f], i, a) => a.findIndex(([, u]) => key(u) === key(f)) === i);
      const map2 = {}, tx2 = (k, f) => putPic(map2, fd(f), faceRow([f], false));
      const Q = {
        next: () => figOpts(mk(R, { q: t(`खालील चेहऱ्यांच्या आकृतिबंधात "?" च्या जागी पुढचे ${ask} चेहरे कोणते?`, `Which ${ask} faces will come next in place of "?" in the picture pattern below?`), a: okT, w: wr,
          steps: [t(`युक्ती: किती चेहऱ्यांनंतर तोच चेहरा परत येतो ते शोधा → दर ${P} चेहऱ्यांनी पुनरावृत्ती`, `Trick: find after how many faces the same face comes again → it repeats every ${P} faces`), t(`${shown} चेहरे दिले आहेत → पुढचा ${shown + 1} वा = ${(shown % P) + 1} वा, मग ${((shown + 1) % P) + 1} वा`, `${shown} faces are given → the ${ordE(shown + 1)} = the ${ordE((shown % P) + 1)}, then the ${ordE(((shown + 1) % P) + 1)}`)] }), map),
        nth: () => su.length >= 4 ? figOpts(mk(R, { q: t(`खालील चेहऱ्यांचा आकृतिबंध असाच पुढे चालू ठेवला तर ${ord(N)} चेहरा कोणता असेल?`, `If the face pattern below goes on in the same way, which will be the ${ordE(N)} face?`), a: tx2('ok', fN), w: su.filter(([k]) => k !== 'ok').map(([k, f]) => tx2(k, f)),
          steps: [t(`युक्ती: दर ${P} चेहऱ्यांनी पुनरावृत्ती → ${N} ÷ ${P} ची बाकी = ${N % P || P}`, `Trick: it repeats every ${P} faces → remainder of ${N} ÷ ${P} = ${N % P || P}`), t(`म्हणून ${ord(N)} चेहरा = ${ord(N % P || P)} चेहरा`, `So the ${ordE(N)} face = the ${ordE(N % P || P)} face`)] }), map2) : null,
      };
      return pairUp(R, fig, Q, [['next', 'nth']], '🔷');
    }
    if (kind === 'numSeq') {
      const fam = R.pick(L === 1 ? ['inc', 'dec'] : L === 2 ? ['inc', 'dec', 'alt', 'dbl'] : ['alt', 'dbl', 'sq', 'inc2']);
      const a0 = R.ri(fam === 'dec' ? 90 : fam === 'dbl' ? 1 : 2, fam === 'dec' ? 300 : fam === 'dbl' ? 15 : 80), d0 = R.ri(1, 6), x = R.ri(3, 9), y = R.ri(1, 4);
      const term = i => fam === 'inc' ? a0 + d0 * i + i * (i - 1) / 2 : fam === 'dec' ? a0 - (d0 * i + i * (i - 1) / 2) : fam === 'alt' ? a0 + Math.ceil(i / 2) * x - Math.floor(i / 2) * y : fam === 'dbl' ? a0 * 2 ** i + 0 : fam === 'sq' ? (i + R0) ** 2 : a0 + 2 * i * i;
      const R0 = R.ri(1, 5);
      const seq = Array.from({ length: 8 }, (_, i) => term(i));
      if (seq.some(v => v < 0 || v > 5000)) return null;
      const shown = seq.slice(0, 5), nxt = seq.slice(5, 8), T10 = term(9);
      const diffs = shown.slice(1).map((v, i) => v - shown[i]);
      const tri3 = tt => tt.join(', ');
      const rule = fam === 'inc' ? t(`फरक ${diffs.join(', ')} … दरवेळी 1 ने वाढतो`, `differences ${diffs.join(', ')} … grow by 1 every time`) : fam === 'dec' ? t(`कमी होणे ${diffs.map(v => -v).join(', ')} … दरवेळी 1 ने वाढते`, `the drops ${diffs.map(v => -v).join(', ')} … grow by 1 every time`) : fam === 'alt' ? t(`आलटून पालटून + ${x}, − ${y}`, `by turns + ${x}, − ${y}`) : fam === 'dbl' ? t('प्रत्येक पद मागच्याच्या दुप्पट', 'each term is double the one before') : fam === 'sq' ? t(`वर्गसंख्या: ${R0}², ${R0 + 1}², ${R0 + 2}² …`, `square numbers: ${R0}², ${R0 + 1}², ${R0 + 2}² …`) : t(`फरक ${diffs.join(', ')} … दरवेळी 4 ने वाढतो`, `differences ${diffs.join(', ')} … grow by 4 every time`);
      const Q = {
        next3: () => mk(R, { q: t(`खालील संख्या आकृतिबंधातील पुढच्या 3 संख्या ओळखा. ${shown.join(', ')}, ___, ___, ___`, `Identify the next 3 numbers in the following pattern. ${shown.join(', ')}, ___, ___, ___`), a: tri3(nxt), w: [tri3(nxt.map(v => v + 1)), tri3([nxt[0], nxt[1] + 1, nxt[2] + 2]), tri3([seq[4] + (seq[4] - seq[3]), seq[4] + 2 * (seq[4] - seq[3]), seq[4] + 3 * (seq[4] - seq[3])]), tri3([nxt[0] - 1, nxt[1] - 1, nxt[2] - 1])],
          steps: [t(`युक्ती: लगतच्या संख्यांतील फरक लिहा → ${rule}`, `Trick: write the differences of neighbouring numbers → ${rule}`), t(`पुढे: ${tri3(nxt)}`, `Next: ${tri3(nxt)}`)] }),
        tenth: () => mk(R, { q: t(`खालील संख्या आकृतिबंध असाच पुढे चालू ठेवल्यास 10 वे पद कोणते? ${shown.join(', ')}, …`, `If the pattern goes on in the same way, what will be the 10th term? ${shown.join(', ')}, …`), a: T10, w: [term(8), term(10), T10 + 1, T10 - 2].filter(v => v >= 0),
          steps: [t(`युक्ती: ${rule}`, `Trick: ${rule}`), t(`6 वे ते 10 वे: ${seq.slice(5).join(', ')}, ${term(8)}, ${T10}`, `6th to 10th: ${seq.slice(5).join(', ')}, ${term(8)}, ${T10}`)] }),
      };
      return pairUp(R, '', Q, [['next3', 'tenth']], '🔷');
    }
    // build: growing figures 1, 2, 3 drawn
    const fam = R.pick(L === 1 ? ['sticks', 'dots'] : ['sticks', 'dots', 'Lshape', 'tri']);
    const count = n => fam === 'sticks' ? 3 * n + 1 : fam === 'dots' ? n * (n + 1) / 2 : fam === 'Lshape' ? 2 * n + 1 : 2 * n + 1;
    const what = fam === 'sticks' ? t('काड्या', 'sticks') : fam === 'dots' ? t('ठिपके', 'dots') : fam === 'Lshape' ? t('चौरस', 'squares') : t('काड्या', 'sticks');
    let b = '', x0 = 6;
    for (let n = 1; n <= 3; n++) {
      if (fam === 'sticks') { for (let i = 0; i <= n; i++) b += `<line x1="${x0 + i * 20}" y1="10" x2="${x0 + i * 20}" y2="30" stroke="#b45309" stroke-width="3" stroke-linecap="round"/>`; for (let i = 0; i < n; i++) b += `<line x1="${x0 + i * 20}" y1="10" x2="${x0 + i * 20 + 20}" y2="10" stroke="#b45309" stroke-width="3" stroke-linecap="round"/><line x1="${x0 + i * 20}" y1="30" x2="${x0 + i * 20 + 20}" y2="30" stroke="#b45309" stroke-width="3" stroke-linecap="round"/>`; }
      if (fam === 'dots') for (let r = 0; r < n; r++) for (let c = 0; c <= r; c++) b += `<circle cx="${x0 + 30 + (c - r / 2) * 14}" cy="${8 + r * 13}" r="4" fill="#1565c0"/>`;
      if (fam === 'Lshape') for (let i = 0; i <= n; i++) { b += `<rect x="${x0}" y="${8 + i * 12}" width="12" height="12" fill="#bbdefb" stroke="#111"/>`; if (i) b += `<rect x="${x0 + i * 12}" y="${8 + n * 12}" width="12" height="12" fill="#bbdefb" stroke="#111"/>`; }
      if (fam === 'tri') { for (let i = 0; i < n; i++) { const ax = x0 + i * 8, up = i % 2 === 0; b += `<polygon points="${ax},${up ? 34 : 10} ${ax + 16},${up ? 34 : 10} ${ax + 8},${up ? 10 : 34}" fill="none" stroke="#b45309" stroke-width="2.6" stroke-linejoin="round"/>`; } }
      b += `<text x="${x0 + 20}" y="${fam === 'dots' ? 60 : 56}" font-size="12" text-anchor="middle" ${FONT}>${t('आकृती', 'Figure')} ${n}</text>`;
      x0 += fam === 'sticks' ? n * 20 + 40 : fam === 'dots' ? 70 : fam === 'Lshape' ? (n + 1) * 12 + 34 : n * 8 + 50;
    }
    const fig = svg(x0 + 10, 66, b);
    const N5 = R.pick([5, 6, 7, 8, 10]), target = R.ri(8, fam === 'dots' ? 12 : 20), tc = count(target);
    const steps0 = fam === 'sticks' ? t('युक्ती: पहिल्या चौरसाला 4, नंतर प्रत्येक नवीन चौरसाला 3 काड्या → 3n + 1', 'Trick: 4 sticks for the first square, then 3 for every new square → 3n + 1') : fam === 'dots' ? t('युक्ती: n व्या आकृतीत 1 + 2 + … + n ठिपके', 'Trick: the nth figure has 1 + 2 + … + n dots') : fam === 'Lshape' ? t('युक्ती: प्रत्येक आकृतीत 2 चौरस वाढतात → 2n + 1', 'Trick: every figure grows by 2 squares → 2n + 1') : t('युक्ती: प्रत्येक नवीन त्रिकोणाला 2 काड्या → 2n + 1', 'Trick: every new triangle needs 2 sticks → 2n + 1');
    const Q = {
      nth: () => mk(R, { q: t(`खालील वाढणाऱ्या आकृत्या पाहा. याच क्रमाने ${N5} व्या आकृतीत किती ${what} लागतील?`, `Look at the growing figures below. In the same way, how many ${what} will the ${ordE(N5)} figure need?`), a: count(N5), w: [count(N5) + 1, count(N5 - 1), count(N5 + 1), N5 * 4].filter(v => v !== count(N5)),
        steps: [steps0, t(`आकृती 1, 2, 3: ${count(1)}, ${count(2)}, ${count(3)}`, `Figures 1, 2, 3: ${count(1)}, ${count(2)}, ${count(3)}`), t(`${N5} वी: ${count(N5)}`, `${ordE(N5)}: ${count(N5)}`)] }),
      which: () => mk(R, { q: t(`खालील वाढणाऱ्या आकृत्या पाहा. याच क्रमाने कितव्या आकृतीत ${tc} ${what} असतील?`, `Look at the growing figures below. In the same way, which figure will have ${tc} ${what}?`), a: target, fmt: v => t(ord(v), `the ${ordE(v)} figure`), w: [target + 1, target - 1, tc, target + 2].filter(v => v > 0),
        steps: [steps0, t(`${count(target - 1)} (आकृती ${target - 1}) → ${tc} (आकृती ${target})`, `${count(target - 1)} (figure ${target - 1}) → ${tc} (figure ${target})`)] }),
    };
    return pairUp(R, fig, Q, [['nth', 'which']], '🔷');
  } };

  // ═════════════ 🟦 आकृती आणि अपूर्णांक (2026 paper Q50, 57, 68, 69) ═════════════
  //  pick    — दिलेला अपूर्णांक कोणती आकृती दाखवते (पर्याय चित्रांत: समान भाग / असमान भाग / उलटे भाग / रेखांकित:न रेखांकित)
  //  proper  — (अ)(ब)(क)(ड) आकृत्या: कोणती 1 पेक्षा लहान अपूर्णांक दाखवते + एका आकृतीचा अपूर्णांक
  //  words   — पूर्ण आकृत्या + अर्धी/पाव/पाऊण → "कोणता पर्याय हा अपूर्णांक दाखवत नाही" (दीड, अडीच, सव्वा, पावणे…)
  //  forms   — रेखांकित a/b: "चुकीचं रूप कोणतं" (a × 1/b, 1/b + 1/b …, a + 1/b ✗) + सममूल्य नाही
  //  cards   — अपूर्णांकांची यादी: सम-छेद / सम-अंश / 1 पेक्षा मोठे किती
  const gcdF = (a, b) => b ? gcdF(b, a % b) : a;
  const SH = '#90caf9';
  const fr = (a, b) => `${a}/${b}`, mx = (w, a, b) => `${w} ${a}/${b}`;
  // a bar of parts (widths = relative sizes), shaded = Set of indexes
  const barF = (x, y, W, H, widths, on) => { const tot = widths.reduce((s, v) => s + v, 0); let cx = x, s = ''; widths.forEach((w, i) => { const ww = W * w / tot; s += `<rect x="${cx.toFixed(1)}" y="${y}" width="${ww.toFixed(1)}" height="${H}" fill="${on.has(i) ? SH : '#fff'}" stroke="#111" stroke-width="1.5"/>`; cx += ww; }); return s; };
  const pieF = (cx, cy, r, widths, on) => { const tot = widths.reduce((s, v) => s + v, 0); let a = -Math.PI / 2, s = ''; const p = t => `${(cx + r * Math.cos(t)).toFixed(1)},${(cy + r * Math.sin(t)).toFixed(1)}`;
    if (widths.length === 1) return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${on.has(0) ? SH : '#fff'}" stroke="#111" stroke-width="1.5"/>`;
    widths.forEach((w, i) => { const b = a + 2 * Math.PI * w / tot; s += `<path d="M${cx},${cy} L${p(a)} A${r},${r} 0 ${b - a > Math.PI ? 1 : 0},1 ${p(b)} Z" fill="${on.has(i) ? SH : '#fff'}" stroke="#111" stroke-width="1.5"/>`; a = b; }); return s; };
  const gridF = (x, y, rows, cols, c, on) => { let s = ''; for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) s += `<rect x="${x + k * c}" y="${y + r * c}" width="${c}" height="${c}" fill="${on.has(r * cols + k) ? SH : '#fff'}" stroke="#111" stroke-width="1.5"/>`; return s; };
  const GRID = { 4: [2, 2], 6: [2, 3], 8: [2, 4], 9: [3, 3], 10: [2, 5], 12: [3, 4] };
  // one whole cut in n parts (equal or not), k of them shaded → small picture
  function fracPic(R, kind, n, k, equal, spread) {
    const idx = spread ? R.shuffle([...Array(n).keys()]).slice(0, k) : [...Array(k).keys()], on = new Set(idx);
    let widths = Array(n).fill(1);
    if (!equal) { for (let t = 0; t < 30; t++) { widths = Array.from({ length: n }, () => R.pick([1, 1, 2, 3])); if (Math.max(...widths) >= 2 * Math.min(...widths) && new Set(widths).size > 1) break; } }
    if (kind === 'pie') return svg(96, 96, pieF(48, 48, 42, widths, on));
    if (kind === 'grid' && equal && GRID[n]) { const [r, c] = GRID[n], cs = Math.min(26, Math.floor(110 / c)); return svg(c * cs + 6, r * cs + 6, gridF(3, 3, r, c, cs, on)); }
    const W = Math.max(110, n * 18); return svg(W + 6, 34, barF(3, 3, W, 28, widths, on));
  }
  // पूर्ण आकृती + भाग (½, ¼, ¾) — the paper draws only the piece
  function piece(kind, x, y, part) {   // part: 1 = पूर्ण, 0.5, 0.25, 0.75
    if (kind === 'pie') { const cx = x + 30, cy = y + 30, r = 28; if (part === 1) return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${SH}" stroke="#111" stroke-width="1.5"/>`;
      if (part === 0.5) return `<path d="M${cx},${cy - r} A${r},${r} 0 0,0 ${cx},${cy + r} Z" fill="${SH}" stroke="#111" stroke-width="1.5"/>`;
      if (part === 0.25) return `<path d="M${cx},${cy} L${cx},${cy - r} A${r},${r} 0 0,0 ${cx - r},${cy} Z" fill="${SH}" stroke="#111" stroke-width="1.5"/>`;
      return `<path d="M${cx},${cy} L${cx + r},${cy} A${r},${r} 0 1,1 ${cx},${cy - r} Z" fill="${SH}" stroke="#111" stroke-width="1.5"/>`; }
    const w = 56 * part; return `<rect x="${x}" y="${y + 2}" width="${w}" height="56" fill="${SH}" stroke="#111" stroke-width="1.5"/>`;
  }
  const NUMW = ['', 'एक', 'दोन', 'तीन', 'चार', 'पाच'], NUMW_EN = ['', 'one', 'two', 'three', 'four', 'five'];
  const cap1 = s => s ? s[0].toUpperCase() + s.slice(1) : s;
  // मराठी नावे: 1½ दीड, 2½ अडीच, 3½ साडेतीन; w¼ सव्वा…; w¾ पावणे (w+1) · English: "two and a half", "one and a quarter", "one and three quarters"
  const fracName = (w, p) => t(p === 0.5 ? (w === 1 ? 'दीड' : w === 2 ? 'अडीच' : 'साडे' + NUMW[w]) : p === 0.25 ? (w === 1 ? 'सव्वा' : 'सव्वा' + NUMW[w]) : (w === 0 ? 'पाऊण' : 'पावणे' + NUMW[w + 1]),
    cap1(`${w ? NUMW_EN[w] + ' and ' : ''}${p === 0.5 ? 'a half' : p === 0.25 ? 'a quarter' : 'three quarters'}`));
  const partWord = p => t(p === 0.5 ? 'अर्धा' : p === 0.25 ? 'पाव' : 'पाऊण', p === 0.5 ? 'a half' : p === 0.25 ? 'a quarter' : 'three quarters');
  const fullAnd = (w, p) => t(`${NUMW[w]} पूर्ण आणि ${partWord(p)}`, cap1(`${NUMW_EN[w]} full and ${partWord(p)}`));
  const partFr = p => p === 0.5 ? [1, 2] : p === 0.25 ? [1, 4] : [3, 4];
  // (अ)(ब)(क)(ड) in Marathi, (a)(b)(c)(d) in English — as the papers print them
  const LBL = () => t(['अ', 'ब', 'क', 'ड'], ['a', 'b', 'c', 'd']);
  const FIGW = l => t(`आकृती (${l})`, `figure (${l})`);
  // fraction cards a/b written like in the paper
  const cardsSvg = fs => svg(fs.length * 46 + 8, 62, fs.map(([a, b], i) => { const x = 27 + i * 46; return `<text x="${x}" y="24" font-size="19" text-anchor="middle" font-family="Arial">${a}</text><line x1="${x - 11}" y1="31" x2="${x + 11}" y2="31" stroke="#111" stroke-width="1.6"/><text x="${x}" y="51" font-size="19" text-anchor="middle" font-family="Arial">${b}</text>${i < fs.length - 1 ? `<text x="${x + 21}" y="38" font-size="18" font-family="Arial">,</text>` : ''}`; }).join(''));

  T.fracPair = { name: 'आकृती आणि अपूर्णांक — कोणती आकृती, 1 पेक्षा लहान, दीड/अडीच, चुकीचं रूप, सम-छेद (2 प्रश्न)', gen(R, L, g7) {
    L = L || 2;
    const kind = R.pick(L === 1 ? ['pick', 'words', 'cards', 'proper'] : ['pick', 'proper', 'words', 'forms', 'cards']);
    if (kind === 'pick') {
      const b = R.pick(L === 1 ? [2, 3, 4, 5, 6] : L === 2 ? [3, 4, 5, 6, 8] : [5, 6, 7, 8, 9, 10, 12]), a = R.ri(1, b - 1);
      const shape = R.pick(b <= 10 ? ['bar', 'pie'] : ['bar']), spread = L > 1;
      const C = [['ok', b, a, true], ['rest', b, b - a, true], ['unequal', b, a, false], ['ratio', a + b, a, true], ['more', b + 1, a, true]];
      const seen = new Set(), map = {}, txt = {}; const uniq = [];
      for (const [k, n, s, eq] of C) { const key = `${n}|${s}|${eq}`; if (seen.has(key) || s < 1 || s >= n) continue; seen.add(key); uniq.push(k);
        txt[k] = putPic(map, t(`${n} ${eq ? 'समान' : 'असमान'} भाग, ${s} रेखांकित`, `${n} ${eq ? 'equal' : 'unequal'} parts, ${s} shaded`), fracPic(R, shape, n, s, eq, spread)); }
      if (!uniq.includes('ok') || uniq.length < 4) return null;
      const fig = cardsSvg([[a, b]]);
      const Q = {
        pick: () => figOpts(mk(R, { q: t('खाली दिलेला अपूर्णांक कोणती आकृती दाखवते?', 'Which figure shows the fraction given below?'), a: txt.ok, w: R.shuffle(uniq.filter(k => k !== 'ok')).map(k => txt[k]),
          steps: [t(`युक्ती: छेद ${b} = एकूण समान भाग, अंश ${a} = रेखांकित भाग`, `Trick: denominator ${b} = total equal parts, numerator ${a} = shaded parts`), t('भाग समान असले तरच अपूर्णांक — असमान भागांची आकृती चालत नाही', 'The parts must be equal — a figure with unequal parts does not show a fraction'), t(`रेखांकित ${a} व न रेखांकित ${b - a} यांची अदलाबदल करू नका`, `Do not mix up the ${a} shaded and the ${b - a} unshaded parts`)] }), map),
        toOne: () => mk(R, { q: t('हा अपूर्णांक 1 पूर्ण होण्यासाठी त्यात आणखी किती मिळवावे लागतील?', 'How much must be added to this fraction to make 1 whole?'), a: fr(b - a, b), w: [fr(a, b), fr(1, b), fr(b - a, a), fr(b, b - a)],
          steps: [`1 = ${fr(b, b)}`, `${fr(b, b)} − ${fr(a, b)} = ${fr(b - a, b)}`, t('युक्ती: आकृतीतील न रेखांकित भाग मोजा', 'Trick: count the unshaded parts of the figure')] }),
      };
      return pairUp(R, fig, Q, [['pick', 'toOne']], '🟦');
    }
    if (kind === 'proper') {
      const LB = LBL(), ask = L === 1 || R.r() < 0.65 ? 'proper' : 'improper';
      const ns = R.shuffle(L === 1 ? [3, 4, 5, 6] : [3, 4, 5, 6, 7]).slice(0, 4);
      const one = R.ri(0, 3), panels = ns.map((n, i) => {
        const small = ask === 'proper' ? i === one : i !== one;
        if (small) return { w: 0, j: R.ri(1, n - 1), n };
        if (L === 3 && R.r() < 0.25) return { w: 1, j: 0, n };    // पूर्ण पट्टी = n/n → 1 पेक्षा लहान नाही
        return { w: L === 3 && R.r() < 0.3 ? 2 : 1, j: R.ri(1, n - 1), n };
      });
      const cw = 12, pw = p => (p.w + (p.j ? 1 : 0)) * (p.n * cw + 10);
      const PW = Math.max(...panels.map(pw)) + 24, cols = PW > 170 ? 1 : 2;   // phone width: wide panels one below the other
      let b = '';
      panels.forEach((p, i) => { const x0 = (i % cols) * (PW + 14) + 4, y0 = Math.floor(i / cols) * 70 + 4; b += `<rect x="${x0}" y="${y0}" width="${PW}" height="44" fill="none" stroke="#555" stroke-width="1.2"/>`;
        let x = x0 + 12; for (let k = 0; k < p.w; k++) { b += barF(x, y0 + 11, p.n * cw, 22, Array(p.n).fill(1), new Set([...Array(p.n).keys()])); x += p.n * cw + 10; }
        if (p.j) b += barF(x, y0 + 11, p.n * cw, 22, Array(p.n).fill(1), new Set([...Array(p.j).keys()]));
        b += `<text x="${x0 + PW / 2}" y="${y0 + 62}" font-size="14" text-anchor="middle" ${FONT}>(${LB[i]})</text>`; });
      const fig = svg(cols * (PW + 14) + 8, Math.ceil(4 / cols) * 70 + 6, b);
      const val = p => p.w === 0 ? fr(p.j, p.n) : p.j === 0 ? fr(p.n * p.w, p.n) : mx(p.w, p.j, p.n);
      const others = [0, 1, 2, 3].filter(i => i !== one), qi = R.pick(others.filter(i => panels[i].j).length ? others.filter(i => panels[i].j) : others), P = panels[qi];
      const Q = {
        which: () => mk(R, { q: ask === 'proper' ? t('खालील आकृत्यांपैकी कोणत्या आकृतीतील रेखांकित भाग 1 पेक्षा लहान अपूर्णांक (छेदापेक्षा अंश लहान) दाखवतो?', 'In the figures given below, which shaded portion shows a fraction less than 1 (a proper fraction)?')
          : t('खालील आकृत्यांपैकी कोणत्या आकृतीतील रेखांकित भाग 1 किंवा 1 पेक्षा मोठा अपूर्णांक दाखवतो?', 'In the figures given below, which shaded portion shows a fraction equal to or more than 1?'),
          a: FIGW(LB[one]), w: others.map(i => FIGW(LB[i])),
          steps: [t('युक्ती: एखादी पूर्ण पट्टी रेखांकित असेल तर तो भाग 1 किंवा 1 पेक्षा मोठा', 'Trick: if a whole strip is shaded, the portion is 1 or more'), ...panels.map((p, i) => `(${LB[i]}) = ${val(p)}`)] }),
        value: () => {
          const QV = t(`आकृती (${LB[qi]}) मधील रेखांकित भाग कोणता अपूर्णांक दाखवतो?`, `Which fraction does the shaded portion in figure (${LB[qi]}) show?`);
          if (P.w === 0) return mk(R, { q: QV, a: fr(P.j, P.n), w: [fr(P.n - P.j, P.n), fr(P.j, P.n - P.j), mx(1, P.j, P.n), fr(P.n, P.j)], steps: [t(`${P.n} समान भागांपैकी ${P.j} रेखांकित → ${fr(P.j, P.n)}`, `${P.j} of ${P.n} equal parts shaded → ${fr(P.j, P.n)}`), t('युक्ती: छेद = एकूण समान भाग, अंश = रेखांकित भाग', 'Trick: denominator = total equal parts, numerator = shaded parts')] });
          if (P.j === 0) return mk(R, { q: QV, a: fr(P.n * P.w, P.n), w: [fr(P.n - 1, P.n), fr(1, P.n), fr(P.n, P.n + 1), mx(1, 1, P.n)], steps: [t(`संपूर्ण पट्टी रेखांकित: ${fr(P.n, P.n)} = 1`, `The whole strip is shaded: ${fr(P.n, P.n)} = 1`), t('युक्ती: अंश = छेद असेल तर अपूर्णांक = 1', 'Trick: if numerator = denominator, the fraction = 1')] });
          const imp = P.w * P.n + P.j;
          if (R.r() < 0.5) return mk(R, { q: t(`आकृती (${LB[qi]}) मधील रेखांकित भाग पूर्णांकयुक्त अपूर्णांकात कोणता?`, `Write the shaded portion of figure (${LB[qi]}) as a mixed number.`), a: mx(P.w, P.j, P.n), w: [fr(P.j, P.n), P.n - P.j !== P.j ? mx(P.w, P.n - P.j, P.n) : mx(P.w + 1, P.j, P.n), mx(P.w + 1, P.j, P.n), fr(imp, (P.w + 1) * P.n)],
            steps: [t(`${P.w} पूर्ण पट्टी${P.w > 1 ? 'या' : ''} + ${P.n} पैकी ${P.j} भाग`, `${P.w} whole ${P.w > 1 ? 'strips' : 'strip'} + ${P.j} of ${P.n} parts`), `= ${mx(P.w, P.j, P.n)}`, t('युक्ती: पूर्ण रेखांकित पट्ट्या = पूर्णांक, उरलेल्या पट्टीचा भाग = अपूर्णांक', 'Trick: whole shaded strips = the whole number, the part of the last strip = the fraction')] });
          return mk(R, { q: t(`आकृती (${LB[qi]}) मधील रेखांकित भाग साध्या (अंश/छेद) रूपात कोणता?`, `Write the shaded portion of figure (${LB[qi]}) as a fraction (numerator/denominator).`), a: fr(imp, P.n), w: [fr(imp, (P.w + 1) * P.n), fr(P.j, P.n), fr(P.w + P.j, P.n), fr(P.n, imp)],
            steps: [t(`प्रत्येक पट्टीत ${P.n} भाग → रेखांकित भाग मोजा: ${P.w} × ${P.n} + ${P.j} = ${imp}`, `Each strip has ${P.n} parts → count the shaded parts: ${P.w} × ${P.n} + ${P.j} = ${imp}`), t(`छेद ${P.n} च (एका पट्टीचे भाग) → ${fr(imp, P.n)}`, `The denominator stays ${P.n} (parts of one strip) → ${fr(imp, P.n)}`), t('युक्ती: छेदासाठी सर्व पट्ट्यांचे भाग मोजू नका', 'Trick: for the denominator do not count the parts of all the strips')] });
        },
      };
      return pairUp(R, fig, Q, [['which', 'value']], '🟦');
    }
    if (kind === 'words') {
      const w = R.ri(1, L === 1 ? 2 : 3), p = L === 1 ? 0.5 : R.pick([0.5, 0.5, 0.25, 0.75]), shape = R.pick(['pie', 'bar']);
      let b = '', x = 4; for (let i = 0; i < w; i++) { b += piece(shape, x, 4, 1); x += 70; } b += piece(shape, x, 4, p);
      const fig = svg(x + 66, 66, b);
      const [pn, pd] = partFr(p), imp = w * pd + pn;
      const right = [fracName(w, p), fullAnd(w, p), mx(w, pn, pd), fr(imp, pd)];
      const wrongs = [w > 1 ? fracName(w - 1, p) : fracName(w + 1, p), fracName(w, p === 0.5 ? 0.25 : 0.5), mx(w + 1, pn, pd), fr(w + pn, pd), fullAnd(w + 1, p), fr(imp, pd * (w + 1))].filter(s => !right.includes(s));
      const Q = {
        not: () => { const bad = R.pick(wrongs.slice(0, 3)); return mk(R, { q: t('खालीलपैकी कोणता पर्याय आकृतीने दाखवलेला अपूर्णांक दाखवत नाही?', 'Which of the following options does not indicate the fraction shown in the figure?'), a: bad, w: R.shuffle(right),
          steps: [t(`${w} पूर्ण + ${partWord(p)} = ${mx(w, pn, pd)}`, `${w} whole + ${partWord(p)} = ${mx(w, pn, pd)}`), t(`म्हणजे ${right.join(' = ')}`, `That is ${right.join(' = ')}`), t('युक्ती: ½ → दीड, अडीच, साडे…; ¼ → सव्वा…; ¾ → पावणे (पुढची संख्या)', 'Trick: ½ = a half, ¼ = a quarter, ¾ = three quarters — first count the whole figures'), t(`"${bad}" बरोबर नाही`, `"${bad}" is not correct`)] }); },
        name: () => mk(R, { q: t('आकृतीतील रेखांकित भाग मराठीत कसा म्हणतात?', 'How do we say the shaded part of the figure in words?'), a: fracName(w, p), w: [w > 1 ? fracName(w - 1, p) : fracName(w + 1, p), ...[0.5, 0.25, 0.75].filter(x => x !== p).map(x => fracName(w, x))],
          steps: [t(`${w} पूर्ण + ${partWord(p)} = ${mx(w, pn, pd)}`, `${w} whole + ${partWord(p)} = ${mx(w, pn, pd)}`), t('युक्ती: पावणे म्हणजे पुढच्या संख्येतून पाव कमी (पावणेतीन = 2¾)', 'Trick: say the whole figures first, then the part — 2¾ = two and three quarters')] }),
        imp: () => mk(R, { q: t('आकृतीतील रेखांकित भाग साध्या (अंश/छेद) रूपात कोणता?', 'Write the shaded part of the figure as a fraction (numerator/denominator).'), a: fr(imp, pd), w: [fr(w + pn, pd), fr(imp, pd * (w + 1)), fr(pd, imp), fr(imp + 1, pd)],
          steps: [t(`${w} पूर्ण = ${fr(w * pd, pd)}`, `${w} whole = ${fr(w * pd, pd)}`), `${fr(w * pd, pd)} + ${fr(pn, pd)} = ${fr(imp, pd)}`, t('युक्ती: पूर्ण × छेद + अंश', 'Trick: whole × denominator + numerator')] }),
        fill: () => mk(R, { q: t(`शेवटच्या आकृतीचा आणखी किती भाग रेखांकित केला तर ${w + 1} पूर्ण आकृत्या होतील?`, `How much more of the last figure must be shaded to make ${w + 1} whole figures?`), a: fr(pd - pn, pd), w: ['1/2', '1/4', '3/4', '1', '2/3'].filter(s => s !== fr(pd - pn, pd)),
          steps: [t(`शेवटच्या आकृतीचा ${partWord(p)} भाग आहे`, `The last figure is ${partWord(p)}`), `1 − ${fr(pn, pd)} = ${fr(pd - pn, pd)}`, t('युक्ती: अर्धा + अर्धा = 1, पाव + पाऊण = 1', 'Trick: a half + a half = 1, a quarter + three quarters = 1')] }),
      };
      return pairUp(R, fig, Q, [['not', 'imp'], ['not', 'fill'], ['name', 'imp']], '🟦');
    }
    if (kind === 'forms') {
      let a, b; do { b = R.ri(3, L === 3 ? 9 : 7); a = R.ri(2, b - 1); } while (gcdF(a, b) !== 1);
      const shape = R.pick(['bar', 'pie']), fig = fracPic(R, GRID[b] && R.r() < 0.4 ? 'grid' : shape, b, a, true, L > 1);
      const unit = fr(1, b), sum = a <= 4 ? Array(a).fill(unit).join(' + ') : null;
      const right = [`${a} × ${unit}`, t(`${a} वेळा ${unit}`, `${a} times ${unit}`), ...(sum ? [sum] : []), `1 − ${fr(b - a, b)}`, fr(2 * a, 2 * b), `${a} ÷ ${b}`];
      const wrong = [`${a} + ${unit}`, `${b} × ${fr(1, a)}`, fr(b, a), `${a} − ${unit}`, `1 + ${fr(b - a, b)}`];
      const k = R.pick([2, 3, 4]), d = R.ri(1, 3);
      const Q = {
        wrongForm: () => mk(R, { q: t(`आकृतीतील रेखांकित भाग ${fr(a, b)} आहे. खालीलपैकी कोणता पर्याय ${fr(a, b)} हा अपूर्णांक चुकीच्या रूपात दाखवतो?`, `The shaded part of the figure is ${fr(a, b)}. Which of the following options expresses the fraction ${fr(a, b)} in incorrect form?`), a: R.pick(wrong.slice(0, L === 1 ? 1 : 3)), w: R.shuffle(right),
          steps: [t(`${fr(a, b)} म्हणजे ${unit} असे ${a} भाग → ${a} × ${unit} = ${sum || a + ' वेळा ' + unit}`, `${fr(a, b)} means ${a} parts of ${unit} → ${a} × ${unit} = ${sum || a + ' times ' + unit}`), t('युक्ती: पूर्ण संख्या + अपूर्णांक (उदा. 3 + 1/4) हा 1 पेक्षा मोठा असतो, तो 1 पेक्षा लहान अपूर्णांक होऊ शकत नाही', 'Trick: a whole number + a fraction (e.g. 3 + 1/4) is more than 1, so it cannot be a fraction less than 1')] }),
        rightForm: () => mk(R, { q: t(`आकृतीतील रेखांकित भाग ${fr(a, b)} आहे. खालीलपैकी कोणता पर्याय ${fr(a, b)} बरोबर दाखवतो?`, `The shaded part of the figure is ${fr(a, b)}. Which of the following options expresses ${fr(a, b)} correctly?`), a: R.pick(right.slice(0, 3)), w: R.shuffle(wrong),
          steps: [t(`${fr(a, b)} = ${unit} असे ${a} भाग`, `${fr(a, b)} = ${a} parts of ${unit}`), `= ${a} × ${unit}`, t('युक्ती: अ/ब म्हणजे 1/ब चे अ भाग — पूर्ण संख्या मिळवली (3 + 1/4) तर 1 पेक्षा मोठे होते', 'Trick: a/b means a parts of 1/b — adding a whole number (3 + 1/4) makes it more than 1')] }),
        notEq: () => mk(R, { q: t(`खालीलपैकी कोणता अपूर्णांक ${fr(a, b)} चा सममूल्य नाही?`, `Which of the following fractions is not equivalent to ${fr(a, b)}?`), a: fr(a + d, b + d), w: [fr(a * k, b * k), fr(a * (k + 1), b * (k + 1)), fr(a * (k + 3), b * (k + 3))],
          steps: [t('युक्ती: अंश व छेद दोघांनाही एकाच संख्येने गुणले तरच सममूल्य', 'Trick: a fraction is equivalent only when the numerator and the denominator are multiplied by the same number'), t(`${fr(a + d, b + d)} मध्ये दोघांत ${d} मिळवले — हे चुकीचे`, `In ${fr(a + d, b + d)}, ${d} was added to both — that is wrong`)] }),
        rest: () => mk(R, { q: t('आकृतीत रेखांकित न केलेला भाग कोणता अपूर्णांक दाखवतो?', 'Which fraction does the unshaded part of the figure show?'), a: fr(b - a, b), w: [fr(a, b), fr(b - a, a), fr(1, b), fr(a, b - a)],
          steps: [t(`एकूण ${b} भाग, रेखांकित ${a}`, `${b} parts in all, ${a} shaded`), t(`उरलेले ${b} − ${a} = ${b - a} → ${fr(b - a, b)}`, `Unshaded ${b} − ${a} = ${b - a} → ${fr(b - a, b)}`), t('युक्ती: छेद तोच राहतो, फक्त न रेखांकित भाग मोजा', 'Trick: the denominator stays the same, just count the unshaded parts')] }),
      };
      return pairUp(R, fig, Q, L === 1 ? [['rightForm', 'rest']] : [['wrongForm', 'notEq'], ['wrongForm', 'rest'], ['rightForm', 'notEq']], '🟦');
    }
    // cards — सम-छेद / सम-अंश
    for (let tr = 0; tr < 40; tr++) {
      const N = L === 1 ? 6 : 7, dens = R.shuffle([2, 3, 4, 5, 6, 7, 8, 9]), nums = R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
      const D = dens[0], A1 = nums[0], A2 = nums[1];   // सम-छेद: A1/D, A2/D
      const M = nums[2], E1 = dens[1], E2 = dens[2];   // सम-अंश: M/E1, M/E2
      const rest = []; for (let i = 3; rest.length < N - 4 && i < 9; i++) rest.push([nums[i], dens[i % 8]]);
      const list = R.shuffle([[A1, D], [A2, D], [M, E1], [M, E2], ...rest.map(([n, d]) => [n, d])]);
      if (list.some(([n, d]) => n === d) || rest.length < N - 4) continue;
      const cntD = d => list.filter(x => x[1] === d).length, cntN = n => list.filter(x => x[0] === n).length;
      if (list.some(([n, d]) => (d !== D && cntD(d) > 1) || (n !== M && cntN(n) > 1)) || cntD(D) !== 2 || cntN(M) !== 2) continue;
      const S2 = (x, y) => `${fr(...x)}, ${fr(...y)}`;
      const others = list.filter(x => !(x[1] === D) && !(x[0] === M));
      if (others.length < 2) continue;
      const big = list.filter(([n, d]) => n > d).length;
      const fig = cardsSvg(list);
      const Q = {
        sameD: () => mk(R, { q: t('खालील अपूर्णांकांपैकी सम-छेद अपूर्णांक ओळखा.', 'Identify the fractions with a common denominator.'), a: S2([A1, D], [A2, D]), w: [S2([M, E1], [M, E2]), S2([A1, D], others[0]), S2(others[0], others[1])],
          steps: [t('युक्ती: सम-छेद = खालची संख्या (छेद) सारखी', 'Trick: common denominator = the same lower number'), t(`${fr(A1, D)} व ${fr(A2, D)} — दोघांचा छेद ${D}`, `${fr(A1, D)} and ${fr(A2, D)} — both have denominator ${D}`), t(`${fr(M, E1)}, ${fr(M, E2)} यांचा अंश सारखा आहे (सम-अंश), छेद नाही`, `${fr(M, E1)}, ${fr(M, E2)} have the same numerator, not the same denominator`)] }),
        sameN: () => mk(R, { q: t('खालील अपूर्णांकांपैकी सम-अंश अपूर्णांक ओळखा.', 'Identify the fractions with a common numerator.'), a: S2([M, E1], [M, E2]), w: [S2([A1, D], [A2, D]), S2([M, E1], others[0]), S2(others[0], others[1])],
          steps: [t('युक्ती: सम-अंश = वरची संख्या (अंश) सारखी', 'Trick: common numerator = the same upper number'), t(`${fr(M, E1)} व ${fr(M, E2)} — दोघांचा अंश ${M}`, `${fr(M, E1)} and ${fr(M, E2)} — both have numerator ${M}`)] }),
        big: () => mk(R, { q: t('खालील अपूर्णांकांपैकी किती अपूर्णांक 1 पेक्षा मोठे आहेत?', 'How many of the fractions below are greater than 1?'), a: big, w: [big + 1, list.length - big, big - 1, big + 2],
          steps: [t('युक्ती: अंश > छेद असेल तर अपूर्णांक 1 पेक्षा मोठा', 'Trick: if numerator > denominator, the fraction is greater than 1'), t(`असे अपूर्णांक: ${list.filter(([n, d]) => n > d).map(x => fr(...x)).join(', ') || 'एकही नाही'}`, `Such fractions: ${list.filter(([n, d]) => n > d).map(x => fr(...x)).join(', ') || 'none'}`)] }),
      };
      const q = pairUp(R, fig, Q, L === 1 ? [['sameD', 'sameN']] : [['sameD', 'sameN'], ['sameD', 'big'], ['sameN', 'big']], '🟦');
      if (q) return q;
    }
    return null;
  } };

  // ═════════════ 📐 कोन (2026 paper: गणित Q60 घड्याळांत विशालकोन नाही, बुद्धिमत्ता Q66 आकृतीत किती कोन) ═════════════
  //  clocks — (अ)–(ड) घड्याळे: कोणत्या घड्याळात … कोन होतो / होत नाही + एका घड्याळातील कोन
  //  count  — एका बिंदूतून रेषा / त्रिकोणात रेषा / सरळ रेषेवर किरण → एकूण किती कोन + आणखी एक रेषा काढली तर
  //  types  — (अ)–(ड) कोन काढलेले: कोणता विशालकोन + किती लघुकोन / एका कोनाचा प्रकार
  const KON_MR = { acute: 'लघुकोन', right: 'काटकोन', obtuse: 'विशालकोन', straight: 'सरळकोन' }, KON_EN = { acute: 'acute angle', right: 'right angle', obtuse: 'obtuse angle', straight: 'straight angle' };
  const KONn = k => t(KON_MR[k], KON_EN[k]), KONall = () => Object.keys(KON_MR).map(KONn);
  const konOf = d => d === 90 ? 'right' : d === 180 ? 'straight' : d < 90 ? 'acute' : 'obtuse';
  const handDeg = (h, m) => { const d = Math.abs(30 * (h % 12) - 5.5 * m) % 360; return Math.min(d, 360 - d); };
  const tri2 = n => n * (n - 1) / 2;
  function angleSvg(x, y, deg, rot, kind) {   // vertex at (x+20, y+70), arms 70 long
    const vx = x + (deg > 120 ? 60 : 22), vy = y + 66, r = 62, a0 = -rot * Math.PI / 180, a1 = -(rot + deg) * Math.PI / 180;
    const p = a => [vx + r * Math.cos(a), vy + r * Math.sin(a)].map(v => v.toFixed(1)).join(',');
    let s = `<polyline points="${p(a0)} ${vx},${vy} ${p(a1)}" fill="none" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/><circle cx="${vx}" cy="${vy}" r="2.6" fill="#111"/>`;
    if (kind === 'right') { const q = 11, u = [Math.cos(a0), Math.sin(a0)], w = [Math.cos(a1), Math.sin(a1)];
      s += `<polyline points="${(vx + q * u[0]).toFixed(1)},${(vy + q * u[1]).toFixed(1)} ${(vx + q * (u[0] + w[0])).toFixed(1)},${(vy + q * (u[1] + w[1])).toFixed(1)} ${(vx + q * w[0]).toFixed(1)},${(vy + q * w[1]).toFixed(1)}" fill="none" stroke="#c62828" stroke-width="1.6"/>`; }
    else { const rr = 16, big = deg > 180 ? 1 : 0; s += `<path d="M${(vx + rr * Math.cos(a0)).toFixed(1)},${(vy + rr * Math.sin(a0)).toFixed(1)} A${rr},${rr} 0 ${big},0 ${(vx + rr * Math.cos(a1)).toFixed(1)},${(vy + rr * Math.sin(a1)).toFixed(1)}" fill="none" stroke="#c62828" stroke-width="1.6"/>`; }
    return s;
  }
  function angleGen(R, L, kinds) {
    L = L || 2;
    const kind = R.pick(kinds);
    const LB = LBL();
    if (kind === 'clocks') {
      const pool = []; for (let h = 1; h <= 12; h++) for (const m of L === 1 ? [0] : L === 2 ? [0, 0, 30] : [0, 10, 15, 20, 30, 40, 45, 50]) { const d = handDeg(h, m); if (d === 0) continue; if (d !== 90 && d !== 180 && (Math.abs(d - 90) < 20 || d > 165 || d < 20)) continue; pool.push([h, m, d]); }
      const target = R.pick(L === 1 ? ['acute', 'right', 'obtuse'] : ['acute', 'right', 'obtuse', 'obtuse', 'straight']), neg = L > 1 && R.r() < 0.5;   // neg: "…होत नाही"
      const yes = R.shuffle(pool.filter(c => konOf(c[2]) === target)), no = R.shuffle(pool.filter(c => konOf(c[2]) !== target));
      const four = neg ? [...yes.slice(0, 3), no[0]] : [yes[0], ...no.slice(0, 3)];
      if (four.length < 4 || four.some(x => !x)) return null;
      const set = R.shuffle(four), ans = set.findIndex(c => neg ? konOf(c[2]) !== target : konOf(c[2]) === target);
      const style = R.pick(['arabic', 'arabic', 'roman', 'quarter']);
      let b = ''; set.forEach(([h, m], i) => { b += `<g transform="translate(${(i % 2) * 165},${Math.floor(i / 2) * 175}) scale(0.95)">${clockFace(80, 74, h, m, style, `(${LB[i]})`)}</g>`; });
      const fig = svg(330, 350, b);
      const tmS = ([h, m]) => tm(h, m), CLK = l => t(`घड्याळ (${l})`, `clock (${l})`);
      const other = R.pick([0, 1, 2, 3].filter(i => i !== ans)), O = set[other];
      const Q = {
        which: () => mk(R, { q: t(`खालील आकृतीतील कोणत्या घड्याळात काट्यांमध्ये ${KONn(target)} ${neg ? 'होत नाही' : 'होतो'}?`, `In the figure given below, in which clock ${neg ? 'are the hands not forming' : 'are the hands forming'} ${target === 'acute' || target === 'obtuse' ? 'an' : 'a'} ${KONn(target)}?`), a: CLK(LB[ans]), w: [0, 1, 2, 3].filter(i => i !== ans).map(i => CLK(LB[i])),
          steps: [t('युक्ती: दोन लगतच्या अंकांमध्ये 30° — 3 अंकांचे अंतर = 90° (काटकोन), 6 अंकांचे = 180° (सरळकोन)', 'Trick: there are 30° between two neighbouring numbers — a gap of 3 numbers = 90° (right angle), 6 numbers = 180° (straight angle)'),
            t('काटकोनापेक्षा लहान = लघुकोन, काटकोन व सरळकोनाच्या मध्ये = विशालकोन', 'Less than a right angle = acute, between a right and a straight angle = obtuse'), ...set.map((c, i) => `(${LB[i]}) ${tmS(c)} → ${KONn(konOf(c[2]))}`)] }),
        kind: () => mk(R, { q: t(`घड्याळ (${LB[other]}) मध्ये काट्यांमध्ये कोणता कोन झाला आहे?`, `Which angle do the hands of clock (${LB[other]}) form?`), a: KONn(konOf(O[2])), w: KONall().filter(k => k !== KONn(konOf(O[2]))),
          steps: [t(`(${LB[other]}) मध्ये ${tmS(O)} वाजले आहेत`, `Clock (${LB[other]}) shows ${tmS(O)}`), t(`काट्यांमधील अंतर ≈ ${Math.round(O[2] / 30 * 10) / 10} अंकांचे → ${KONn(konOf(O[2]))}`, `The hands are about ${Math.round(O[2] / 30 * 10) / 10} numbers apart → ${KONn(konOf(O[2]))}`), t('युक्ती: 3 अंकांपेक्षा कमी अंतर = लघुकोन, बरोबर 3 = काटकोन, 3 ते 6 = विशालकोन', 'Trick: less than 3 numbers apart = acute, exactly 3 = right, between 3 and 6 = obtuse')] }),
        deg: () => O[1] === 0 && mk(R, { q: t(`घड्याळ (${LB[other]}) मधील काट्यांमधील लहान कोन किती अंशांचा आहे?`, `How many degrees is the smaller angle between the hands of clock (${LB[other]})?`), a: O[2], fmt: v => v + '°', w: [O[2] + 30, O[2] - 30, 360 - O[2], O[2] + 60], step: 30,
          steps: [t(`${O[0]} वाजले: काट्यांमध्ये ${O[2] / 30} अंकांचे अंतर`, `${O[0]} o'clock: the hands are ${O[2] / 30} numbers apart`), t(`युक्ती: प्रत्येक अंतर 30° → ${O[2] / 30} × 30 = ${O[2]}°`, `Trick: each gap is 30° → ${O[2] / 30} × 30 = ${O[2]}°`)] }),
      };
      return pairUp(R, fig, Q, L === 3 ? [['which', 'deg'], ['which', 'kind']] : [['which', 'kind']], '📐');
    }
    if (kind === 'count') {
      const fam = R.pick(L === 1 ? ['rays', 'rays', 'tri'] : ['rays', 'tri', 'line']);
      const k = fam === 'line' ? R.ri(1, L === 3 ? 4 : 3) : R.ri(3, L === 1 ? 4 : L === 2 ? 5 : 6);   // rays (line: rays above the line)
      let b = '', total, apex = null, more, steps0;
      if (fam === 'rays') {
        const spread = R.ri(100, 165), start = R.ri(0, 175 - spread), flip = R.r() < 0.5, vy = 150, vx = 170;
        const angs = Array.from({ length: k }, (_, i) => { const d = start + spread * i / (k - 1) + (i && i < k - 1 ? R.ri(-3, 3) : 0); return -(flip ? 180 - d : d) * Math.PI / 180; });
        angs.forEach(a => { b += `<line x1="${vx}" y1="${vy}" x2="${(vx + 140 * Math.cos(a)).toFixed(1)}" y2="${(vy + 140 * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="2"/>`; });
        b += `<circle cx="${vx}" cy="${vy}" r="3" fill="#111"/><text x="${vx - 6}" y="${vy + 18}" font-size="14" ${FONT}>O</text>`;
        total = tri2(k); more = tri2(k + 1); steps0 = t(`युक्ती: O मधून ${k} रेषा → लहान कोन ${k - 1} → एकूण 1 + 2 + … + ${k - 1} = ${total}`, `Trick: ${k} lines from O → ${k - 1} small angles → in all 1 + 2 + … + ${k - 1} = ${total}`);
      } else if (fam === 'tri') {
        const ax = 170, ay = 12, bl = 20, br = 320, by = 150, pts = Array.from({ length: k }, (_, i) => bl + (br - bl) * (i / (k - 1)) + (i && i < k - 1 ? R.ri(-12, 12) : 0));
        b += `<line x1="${bl}" y1="${by}" x2="${br}" y2="${by}" stroke="#111" stroke-width="2"/>`;
        pts.forEach(x => { b += `<line x1="${ax}" y1="${ay}" x2="${x.toFixed(1)}" y2="${by}" stroke="#111" stroke-width="2"/>`; });
        total = tri2(k) + 2 * (k - 2) + 2; apex = tri2(k); more = tri2(k + 1) + 2 * (k - 1) + 2;
        steps0 = t(`युक्ती: वरच्या शिरोबिंदूजवळ ${k} रेषा → 1 + 2 + … + ${k - 1} = ${apex}; पायावरच्या मधल्या ${k - 2} बिंदूंजवळ प्रत्येकी 2 = ${2 * (k - 2)}; दोन कोपरे 2 → ${total}`, `Trick: ${k} lines meet at the top vertex → 1 + 2 + … + ${k - 1} = ${apex}; 2 at each of the ${k - 2} middle points of the base = ${2 * (k - 2)}; 2 at the two corners → ${total}`);
      } else {
        const vx = 170, vy = 140; b += `<line x1="10" y1="${vy}" x2="330" y2="${vy}" stroke="#111" stroke-width="2"/>`;
        for (let i = 1; i <= k; i++) { const a = -Math.PI * i / (k + 1) + R.ri(-6, 6) * Math.PI / 180; b += `<line x1="${vx}" y1="${vy}" x2="${(vx + 130 * Math.cos(a)).toFixed(1)}" y2="${(vy + 130 * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="2"/>`; }
        b += `<circle cx="${vx}" cy="${vy}" r="3" fill="#111"/><text x="${vx - 4}" y="${vy + 18}" font-size="14" ${FONT}>O</text>`;
        total = tri2(k + 2) - 1; more = tri2(k + 3) - 1;
        steps0 = t(`युक्ती: सरळ रेषेचे 2 भाग + ${k} किरण = ${k + 2} किरण → 1 + 2 + … + ${k + 1} = ${tri2(k + 2)}, त्यातून 1 सरळकोन वजा = ${total}`, `Trick: 2 parts of the straight line + ${k} rays = ${k + 2} rays → 1 + 2 + … + ${k + 1} = ${tri2(k + 2)}, minus 1 straight angle = ${total}`);
      }
      const fig = svg(340, 172, b);
      const q1 = fam === 'line' ? t('आकृतीत सरळकोन सोडून एकूण किती कोन आहेत?', 'How many angles are there in the figure, leaving out the straight angle?') : t('आकृतीत एकूण किती कोन आहेत?', 'How many angles are there in the given figure?');
      const Q = {
        total: () => mk(R, { q: q1, a: total, w: [fam === 'tri' ? apex : k - 1 + (fam === 'line' ? 2 : 0), total + 2, fam === 'line' ? total + 1 : total - 2, k * 2], steps: [steps0] }),
        more: () => mk(R, { q: fam === 'tri' ? t('वरच्या शिरोबिंदूपासून पायापर्यंत आणखी एक रेषा काढली, तर आकृतीत एकूण किती कोन होतील?', 'If one more line is drawn from the top vertex to the base, how many angles will there be in all?')
          : t(`O बिंदूतून आणखी एक ${fam === 'line' ? 'किरण (रेषेच्या वर)' : 'रेषा'} काढला, तर ${fam === 'line' ? 'सरळकोन सोडून ' : ''}एकूण किती कोन होतील?`, `If one more ${fam === 'line' ? 'ray (above the line)' : 'line'} is drawn from O, how many angles will there be in all${fam === 'line' ? ', leaving out the straight angle' : ''}?`), a: more, w: [total + 1, more + 1, more - 1, total + 2],
          steps: [t(`आता ${fam === 'line' ? k + 3 : k + 1} रेषा`, `Now ${fam === 'line' ? k + 3 : k + 1} lines`), steps0.replace(t('युक्ती: ', 'Trick: '), t('आधी: ', 'Before: ')), t(`युक्ती: नवीन रेषा जुन्या प्रत्येक रेषेबरोबर एक नवीन कोन करते → ${more}`, `Trick: the new line makes one new angle with every old line → ${more}`)] }),
        apex: () => apex && mk(R, { q: t('आकृतीत फक्त वरच्या शिरोबिंदूजवळ किती कोन आहेत?', 'How many angles are there only at the top vertex of the figure?'), a: apex, w: [k - 1, k, apex + 1, total], steps: [t(`युक्ती: ${k} रेषा एका बिंदूत → 1 + 2 + … + ${k - 1} = ${apex}`, `Trick: ${k} lines meet at one point → 1 + 2 + … + ${k - 1} = ${apex}`)] }),
      };
      return pairUp(R, fig, Q, fam === 'tri' ? [['total', 'apex'], ['total', 'more']] : [['total', 'more']], '📐');
    }
    // types
    const kindsAll = L === 1 ? ['acute', 'right', 'obtuse'] : ['acute', 'right', 'obtuse', 'straight'];
    const target = R.pick(kindsAll.filter(x => x !== 'straight'));
    const others = R.shuffle(kindsAll.filter(x => x !== target)), set = R.shuffle([target, others[0], others[1 % others.length], R.pick(others)]);
    if (set.filter(x => x === target).length !== 1) return null;
    const degOf = c => c === 'right' ? 90 : c === 'straight' ? 180 : c === 'acute' ? R.ri(25, 65) : R.ri(115, 155);
    const degs = set.map(degOf);
    let b = ''; set.forEach((c, i) => { const rot = L === 1 ? 0 : R.pick([0, 0, 15, 30, 60, 90].filter(r => r + degs[i] <= 180)); b += `<g>${angleSvg((i % 2) * 165 + 8, Math.floor(i / 2) * 110 + 4, degs[i], c === 'straight' ? 0 : rot, c)}</g><text x="${(i % 2) * 165 + 80}" y="${Math.floor(i / 2) * 110 + 100}" font-size="14" text-anchor="middle" ${FONT}>(${LB[i]})</text>`; });
    const fig = svg(330, 222, b);
    const ai = set.indexOf(target), cnt = set.filter(c => c === 'acute').length, oi = R.pick([0, 1, 2, 3].filter(i => i !== ai)), ANG = l => t(`कोन (${l})`, `angle (${l})`);
    const Q = {
      which: () => mk(R, { q: t(`खालील कोनांपैकी ${KONn(target)} कोणता?`, `Which of the angles below is ${target === 'acute' || target === 'obtuse' ? 'an' : 'a'} ${KONn(target)}?`), a: ANG(LB[ai]), w: [0, 1, 2, 3].filter(i => i !== ai).map(i => ANG(LB[i])),
        steps: [t('युक्ती: वहीच्या कोपऱ्याएवढा = काटकोन; त्यापेक्षा निमुळता = लघुकोन; त्यापेक्षा उघडा = विशालकोन; एकाच रेषेत = सरळकोन', 'Trick: as big as the corner of a notebook = right angle; narrower = acute; wider = obtuse; in one straight line = straight angle'), ...set.map((c, i) => `(${LB[i]}) ${KONn(c)}`)] }),
      count: () => mk(R, { q: t('खालील कोनांपैकी किती लघुकोन आहेत?', 'How many of the angles below are acute angles?'), a: cnt, w: [cnt + 1, cnt + 2, cnt - 1 < 0 ? 4 : cnt - 1, 4 - cnt].filter(v => v !== cnt), fmt: String,
        steps: [t('युक्ती: काटकोनापेक्षा लहान (निमुळते) कोन मोजा', 'Trick: count the angles smaller (narrower) than a right angle'), t(`लघुकोन: ${set.map((c, i) => c === 'acute' ? '(' + LB[i] + ')' : '').filter(Boolean).join(', ') || 'एकही नाही'}`, `Acute angles: ${set.map((c, i) => c === 'acute' ? '(' + LB[i] + ')' : '').filter(Boolean).join(', ') || 'none'}`)] }),
      kind: () => mk(R, { q: t(`कोन (${LB[oi]}) कोणत्या प्रकारचा आहे?`, `What type of angle is angle (${LB[oi]})?`), a: KONn(set[oi]), w: KONall().filter(k => k !== KONn(set[oi])),
        steps: [t('युक्ती: वहीचा कोपरा ठेवून पाहा — बरोबर बसला तर काटकोन, आत राहिला तर लघुकोन, बाहेर गेला तर विशालकोन', 'Trick: place the corner of a notebook — if it fits exactly it is a right angle, if the angle is inside it is acute, if it goes outside it is obtuse'), `(${LB[oi]}) = ${KONn(set[oi])}`] }),
    };
    return pairUp(R, fig, Q, [['which', 'count'], ['which', 'kind']], '📐');
  }
  T.anglePair = { name: 'कोन — घड्याळांतील कोन, कोनांचे प्रकार, आकृतीत किती कोन (2 प्रश्न)', gen(R, L) { return angleGen(R, L, ['clocks', 'types', 'count']); } };
  T.angleCount = { name: 'आकृतीत किती कोन (2 प्रश्न)', gen(R, L) { return angleGen(R, L, ['count']); } };

  // ═════════════ 🪞 सममिती (2026 paper Q35: वर्तुळाला किती सममिती रेषा) ═════════════
  //  lines    — (अ)–(ड) आकृत्या: कोणत्या आकृतीला सममिती रेषा नाही / सर्वांत जास्त / बरोबर N + एका आकृतीला किती
  //  dashed   — (अ)–(ड) आकृत्यांत तुटक रेषा: कोणत्या आकृतीत ती सममिती रेषा आहे / नाही (आयताचा कर्ण हा सापळा)
  //  complete — चौकटीत अर्धी आकृती + सममिती रेषा → पूर्ण आकृती कोणती (पर्याय चित्रांत) + पूर्ण आकृतीत किती चौरस
  //  letters  — इंग्रजी अक्षरे: उभी / आडवी सममिती रेषा, एकही नाही
  const symW = n => n === Infinity ? t('अगणित (असंख्य)', 'infinite') : n === 0 ? t('एकही नाही', 'none') : String(n);
  const ngon = (n, r = 44) => Array.from({ length: n }, (_, i) => [50 + r * Math.cos(-Math.PI / 2 + 2 * Math.PI * i / n), 52 + r * Math.sin(-Math.PI / 2 + 2 * Math.PI * i / n)]);
  // [name, symmetry lines, points (100×100 box) | 'circle' | 'semi', level from which it appears]
  const SYMSH = {
    square: [['चौरस', 'square'], 4, [[15, 15], [85, 15], [85, 85], [15, 85]], 1],
    rect: [['आयत', 'rectangle'], 2, [[5, 28], [95, 28], [95, 76], [5, 76]], 1],
    equi: [['समभुज त्रिकोण', 'equilateral triangle'], 3, [[50, 12], [90, 81.3], [10, 81.3]], 1],
    iso: [['समद्विभुज त्रिकोण', 'isosceles triangle'], 1, [[50, 6], [78, 92], [22, 92]], 1],
    scalene: [['विषमभुज त्रिकोण', 'scalene triangle'], 0, [[12, 88], [92, 88], [32, 14]], 1],
    circle: [['वर्तुळ', 'circle'], Infinity, 'circle', 1],
    para: [['समांतरभुज चौकोन', 'parallelogram'], 0, [[28, 25], [96, 25], [72, 77], [4, 77]], 2],
    rhombus: [['समभुज चौकोन', 'rhombus'], 2, [[50, 4], [86, 50], [50, 96], [14, 50]], 2],
    kite: [['पतंग', 'kite'], 1, [[50, 4], [80, 36], [50, 96], [20, 36]], 2],
    trap: [['समलंब चौकोन', 'isosceles trapezium'], 1, [[32, 24], [68, 24], [94, 78], [6, 78]], 2],
    semi: [['अर्धवर्तुळ', 'semicircle'], 1, 'semi', 2],
    penta: [['सुसम पंचकोन', 'regular pentagon'], 5, ngon(5), 3],
    hexa: [['सुसम षट्कोन', 'regular hexagon'], 6, ngon(6), 3],
  };
  const symN = k => t(...SYMSH[k][0]);
  const shapeSvg = (x, y, k, fill = '#e3f2fd') => { const p = SYMSH[k][2];
    if (p === 'circle') return `<circle cx="${x + 50}" cy="${y + 50}" r="42" fill="${fill}" stroke="#111" stroke-width="2"/>`;
    if (p === 'semi') return `<path d="M${x + 6},${y + 72} A44,44 0 0,1 ${x + 94},${y + 72} Z" fill="${fill}" stroke="#111" stroke-width="2"/>`;
    return `<polygon points="${p.map(([a, b]) => `${(x + a).toFixed(1)},${(y + b).toFixed(1)}`).join(' ')}" fill="${fill}" stroke="#111" stroke-width="2"/>`; };
  const dash = (x, y, [a, b, c, d]) => `<line x1="${x + a}" y1="${y + b}" x2="${x + c}" y2="${y + d}" stroke="#c62828" stroke-width="2.2" stroke-dasharray="6,4"/>`;
  // dashed line cases: [shape, line (box coords), is it a symmetry line, words]
  const DASH = [
    ['square', [50, 4, 50, 96], true, ['चौरसाची उभी मधली रेषा', 'the upright middle line of a square']], ['square', [8, 8, 92, 92], true, ['चौरसाचा कर्ण', 'a diagonal of a square']], ['square', [35, 4, 35, 96], false, ['चौरसात मध्यातून न जाणारी रेषा', 'a line in a square not through its middle']],
    ['rect', [50, 18, 50, 86], true, ['आयताची उभी मधली रेषा', 'the upright middle line of a rectangle']], ['rect', [0, 52, 100, 52], true, ['आयताची आडवी मधली रेषा', 'the flat middle line of a rectangle']], ['rect', [5, 28, 95, 76], false, ['आयताचा कर्ण', 'a diagonal of a rectangle']],
    ['iso', [50, 2, 50, 96], true, ['समद्विभुज त्रिकोणाची शिरोलंब रेषा', 'the line from the top of an isosceles triangle to the middle of its base']], ['iso', [22, 92, 64, 49], false, ['समद्विभुज त्रिकोणात कोपऱ्यातून समोरच्या बाजूवर रेषा', 'a line from a base corner of an isosceles triangle to the opposite side']],
    ['equi', [50, 6, 50, 88], true, ['समभुज त्रिकोणाची मधली रेषा', 'the middle line of an equilateral triangle']], ['scalene', [32, 14, 52, 88], false, ['विषमभुज त्रिकोणाची मध्यगा', 'a median of a scalene triangle']],
    ['circle', [8, 50, 92, 50], true, ['वर्तुळाचा व्यास', 'a diameter of a circle']], ['circle', [16, 30, 84, 30], false, ['वर्तुळाची जीवा (केंद्रातून न जाणारी)', 'a chord of a circle (not through the centre)']],
    ['kite', [50, 0, 50, 100], true, ['पतंगाचा लांब कर्ण', 'the long diagonal of a kite']], ['kite', [14, 36, 86, 36], false, ['पतंगाचा आखूड कर्ण', 'the short diagonal of a kite']],
    ['para', [50, 18, 50, 84], false, ['समांतरभुज चौकोनाची उभी मधली रेषा', 'the upright middle line of a parallelogram']], ['rhombus', [50, 0, 50, 100], true, ['समभुज चौकोनाचा कर्ण', 'a diagonal of a rhombus']], ['trap', [50, 16, 50, 86], true, ['समलंब चौकोनाची मधली उभी रेषा', 'the upright middle line of an isosceles trapezium']],
  ];
  const LTR = { v: ['A', 'M', 'T', 'U', 'V', 'W', 'Y'], h: ['B', 'C', 'D', 'E', 'K'], none: ['F', 'G', 'J', 'L', 'N', 'P', 'Q', 'R', 'S', 'Z'], both: ['H', 'I', 'O', 'X'] };
  T.symPair = { name: 'सममिती — सममिती रेषा किती, तुटक रेषा सममिती आहे का, अर्धी आकृती पूर्ण करा, अक्षरे (2 प्रश्न)', gen(R, L) {
    L = L || 2;
    const LB = LBL();
    const kind = R.pick(L === 1 ? ['lines', 'dashed', 'complete'] : ['lines', 'dashed', 'complete', 'letters']);
    const panel = (i, body) => `<g transform="translate(${(i % 2) * 150 + 20},${Math.floor(i / 2) * 135 + 6})">${body}</g><text x="${(i % 2) * 150 + 70}" y="${Math.floor(i / 2) * 135 + 124}" font-size="14" text-anchor="middle" ${FONT}>(${LB[i]})</text>`;
    const trick = t('युक्ती: आकृती रेषेवर दुमडली तर दोन्ही भाग तंतोतंत जुळले पाहिजेत — वर्तुळ अगणित, चौरस 4, समभुज त्रिकोण 3, आयत 2, समद्विभुज त्रिकोण 1', 'Trick: when the figure is folded on the line, both parts must match exactly — circle infinite, square 4, equilateral triangle 3, rectangle 2, isosceles triangle 1');
    if (kind === 'lines') {
      const avail = Object.keys(SYMSH).filter(k => SYMSH[k][3] <= L), four = [];
      for (const k of R.shuffle(avail)) if (four.length < 4 && !four.some(f => SYMSH[f][1] === SYMSH[k][1])) four.push(k);
      if (four.length < 4) return null;
      const cnt = four.map(k => SYMSH[k][1]), fig = svg(320, 272, four.map((k, i) => panel(i, shapeSvg(0, 0, k))).join(''));
      const v = R.pick([...(cnt.includes(0) ? ['none'] : []), 'most', 'exact']);
      const ai = v === 'none' ? cnt.indexOf(0) : v === 'most' ? cnt.indexOf(Math.max(...cnt)) : R.ri(0, 3);
      const q1 = v === 'none' ? t('खालीलपैकी कोणत्या आकृतीला एकही सममिती रेषा नाही?', 'Which of the following figures has no line of symmetry?') : v === 'most' ? t('खालीलपैकी कोणत्या आकृतीला सर्वांत जास्त सममिती रेषा आहेत?', 'Which of the following figures has the most lines of symmetry?') : t(`खालीलपैकी कोणत्या आकृतीला ${cnt[ai] === Infinity ? 'अगणित' : 'बरोबर ' + cnt[ai]} सममिती रेषा आहेत?`, `Which of the following figures has ${cnt[ai] === Infinity ? 'infinite lines' : 'exactly ' + cnt[ai] + (cnt[ai] === 1 ? ' line' : ' lines')} of symmetry?`);
      const oi = R.pick([0, 1, 2, 3].filter(i => i !== ai)), K = four[oi];
      const Q = {
        which: () => mk(R, { q: q1, a: FIGW(LB[ai]), w: [0, 1, 2, 3].filter(i => i !== ai).map(i => FIGW(LB[i])), steps: [trick, ...four.map((k, i) => `(${LB[i]}) ${symN(k)} — ${symW(SYMSH[k][1])}`)] }),
        count: () => mk(R, { q: t(`आकृती (${LB[oi]}) ला किती सममिती रेषा आहेत?`, `How many lines of symmetry does figure (${LB[oi]}) have?`), a: symW(SYMSH[K][1]), w: [0, 1, 2, 3, 4, Infinity].filter(n => n !== SYMSH[K][1]).map(symW).sort(() => R.r() - 0.5),
          steps: [`(${LB[oi]}) ${symN(K)}`, trick] }),
      };
      return pairUp(R, fig, Q, [['which', 'count']], '🪞');
    }
    if (kind === 'dashed') {
      const neg = L > 1 && R.r() < 0.4, yes = R.shuffle(DASH.filter(d => d[2] && SYMSH[d[0]][3] <= L)), no = R.shuffle(DASH.filter(d => !d[2] && SYMSH[d[0]][3] <= L));
      const pickDistinct = (arr, n, used) => { const out = []; for (const d of arr) if (out.length < n && !used.includes(d[0]) && !out.some(o => o[0] === d[0])) out.push(d); return out; };
      const one = (neg ? no : yes)[0], rest = pickDistinct(neg ? yes : no, 3, [one[0]]);
      if (!one || rest.length < 3) return null;
      const set = R.shuffle([one, ...rest]), ai = set.indexOf(one);
      const fig = svg(320, 272, set.map((d, i) => panel(i, shapeSvg(0, 0, d[0]) + dash(0, 0, d[1]))).join(''));
      const oi = R.pick([0, 1, 2, 3].filter(i => i !== ai)), K = set[oi][0];
      const Q = {
        which: () => mk(R, { q: t(`खालीलपैकी कोणत्या आकृतीत तुटक रेषा ही सममिती रेषा ${neg ? 'नाही' : 'आहे'}?`, `In which of the following figures is the dotted line ${neg ? 'not ' : ''}a line of symmetry?`), a: FIGW(LB[ai]), w: [0, 1, 2, 3].filter(i => i !== ai).map(i => FIGW(LB[i])),
          steps: [t('युक्ती: तुटक रेषेवर आकृती दुमडल्यावर दोन्ही भाग एकमेकांवर तंतोतंत बसतात का ते पाहा — आयताचा कर्ण सममिती रेषा नसतो!', 'Trick: fold the figure on the dotted line and see whether both parts fit exactly — the diagonal of a rectangle is not a line of symmetry!'), ...set.map((d, i) => `(${LB[i]}) ${t(...d[3])} — ${d[2] ? t('सममिती रेषा', 'line of symmetry') : t('सममिती रेषा नाही', 'not a line of symmetry')}`)] }),
        count: () => mk(R, { q: t(`आकृती (${LB[oi]}) मधील आकृतीला एकूण किती सममिती रेषा आहेत?`, `How many lines of symmetry does the shape in figure (${LB[oi]}) have in all?`), a: symW(SYMSH[K][1]), w: [0, 1, 2, 3, 4, Infinity].filter(n => n !== SYMSH[K][1]).map(symW).sort(() => R.r() - 0.5), steps: [`(${LB[oi]}) ${symN(K)}`, trick] }),
      };
      return pairUp(R, fig, Q, [['which', 'count']], '🪞');
    }
    if (kind === 'complete') {
      const W = L === 1 ? 3 : 4, H = L === 1 ? 4 : 5, vert = L < 3 || R.r() < 0.6;   // vert: mirror line upright (right half missing)
      const cells = new Set(); let c0 = [W - 1, R.ri(0, H - 1)]; cells.add(c0.join(','));
      const want = L === 1 ? R.ri(4, 6) : R.ri(6, 10);
      for (let it = 0; it < 200 && cells.size < want; it++) { const [x, y] = [...cells][R.ri(0, cells.size - 1)].split(',').map(Number), [dx, dy] = R.pick([[1, 0], [-1, 0], [0, 1], [0, -1]]); if (x + dx >= 0 && x + dx < W && y + dy >= 0 && y + dy < H) cells.add(`${x + dx},${y + dy}`); }
      const half = [...cells].map(s => s.split(',').map(Number));
      const cs = 18, draw = (on, gw, gh, line) => { let s = ''; for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) s += `<rect x="${3 + x * cs}" y="${3 + y * cs}" width="${cs}" height="${cs}" fill="${on.has(x + ',' + y) ? '#1e88e5' : '#fff'}" stroke="#999" stroke-width="1"/>`; return svg(gw * cs + 6, gh * cs + 6, s + (line ? line : '')); };
      // full grid: 2W × H (vertical line) — or W×2H for a flat line (half on top)
      const tr = vert ? ([x, y]) => [x, y] : ([x, y]) => [y, x];   // flat version: transpose the half (W↔H)
      const GW = vert ? 2 * W : H, GH = vert ? H : 2 * W;
      const hset = half.map(tr);
      const mirror = ([x, y]) => vert ? [2 * W - 1 - x, y] : [x, 2 * W - 1 - y];
      const copy = ([x, y]) => vert ? [x + W, y] : [x, y + W];
      const flipO = ([x, y]) => vert ? [2 * W - 1 - x, H - 1 - y] : [GW - 1 - x, 2 * W - 1 - y];
      const S2 = f => new Set([...hset.map(c => c.join(',')), ...hset.map(f).map(c => c.join(','))]);
      const okS = S2(mirror), opts = { ok: okS, copy: S2(copy), flip: S2(flipO) };
      { const m = hset.map(mirror), k = R.ri(0, m.length - 1), [x, y] = m[k], cand = vert ? [[x, (y + 1) % H], [x, (y + H - 1) % H]] : [[(x + 1) % GW, y], [(x + GW - 1) % GW, y]];
        const moved = cand.find(c => !m.some(z => z[0] === c[0] && z[1] === c[1])); if (moved) { const mm = m.slice(); mm[k] = moved; opts.off = new Set([...hset.map(c => c.join(',')), ...mm.map(c => c.join(','))]); } }
      const key = s => [...s].sort().join(';'), uniq = []; for (const [k, s] of Object.entries(opts)) if (!uniq.some(([, u]) => key(u) === key(s))) uniq.push([k, s]);
      if (uniq.length < 4 || uniq[0][0] !== 'ok') return null;
      const lineSvg = vert ? `<line x1="${3 + W * cs}" y1="0" x2="${3 + W * cs}" y2="${H * cs + 6}" stroke="#c62828" stroke-width="2.4" stroke-dasharray="6,4"/>` : `<line x1="0" y1="${3 + W * cs}" x2="${GW * cs + 6}" y2="${3 + W * cs}" stroke="#c62828" stroke-width="2.4" stroke-dasharray="6,4"/>`;
      const fig = draw(new Set(hset.map(c => c.join(','))), GW, GH, lineSvg);
      const DESC = { ok: t('रेषेच्या पलीकडे आरशासारखी उलटी', 'turned over the line like a mirror image'), copy: t('पलीकडे तशीच (न उलटता) सरकवलेली', 'slid across without turning'), flip: t('पलीकडे उलटी पण वर-खाली फिरवलेली', 'turned over, but also upside down'), off: t('पलीकडे उलटी पण एक चौरस चुकलेला', 'turned over, but one square is wrong') };
      const map = {}, txt = {}; uniq.forEach(([k, s]) => { txt[k] = putPic(map, DESC[k], draw(s, GW, GH, lineSvg)); });
      const n2 = okS.size;
      const Q = {
        pick: () => figOpts(mk(R, { q: t('तुटक रेषा ही सममिती रेषा आहे. रेषेच्या पलीकडे आकृती पूर्ण केली तर पूर्ण आकृती कोणती दिसेल?', 'The dotted line is a line of symmetry. If the figure is completed on the other side of the line, which will be the complete figure?'), a: txt.ok, w: uniq.filter(([k]) => k !== 'ok').map(([k]) => txt[k]),
          steps: [t('युक्ती: प्रत्येक रंगवलेला चौरस रेषेपासून जितक्या अंतरावर आहे, तितक्याच अंतरावर पलीकडे — आरशात दिसते तसा', 'Trick: every coloured square goes to the other side at the same distance from the line — like in a mirror'), t('वर-खाली (किंवा डावी-उजवी) जागा बदलत नाही — फक्त रेषेच्या बाजूने उलटते', 'The up-down (or left-right) place does not change — it only turns over the line')] }), map),
        count: () => mk(R, { q: t('रेषेच्या पलीकडे आकृती पूर्ण केली तर पूर्ण आकृतीत एकूण किती चौरस रंगवलेले असतील?', 'If the figure is completed on the other side of the line, how many squares will be coloured in all?'), a: n2, w: [hset.length, n2 + 1, n2 - 1, n2 + 2], steps: [t(`अर्ध्या आकृतीत ${hset.length} चौरस`, `The half figure has ${hset.length} squares`), t(`युक्ती: सममिती रेषेमुळे दुप्पट → ${hset.length} × 2 = ${n2}`, `Trick: the line of symmetry doubles them → ${hset.length} × 2 = ${n2}`)] }),
      };
      return pairUp(R, fig, Q, [['pick', 'count']], '🪞');
    }
    // letters
    const v = R.pick(LTR.v), h1 = R.shuffle(LTR.h).slice(0, 2), no = R.pick(LTR.none), set = R.shuffle([v, ...h1, no]);
    const fig = svg(320, 80, set.map((c, i) => `<text x="${40 + i * 80}" y="52" font-size="46" font-weight="700" text-anchor="middle" font-family="Arial, Helvetica, sans-serif">${c}</text><text x="${40 + i * 80}" y="76" font-size="13" text-anchor="middle" ${FONT}>(${LB[i]})</text>`).join(''));
    const at = c => t(`अक्षर (${LB[set.indexOf(c)]}) ${c}`, `letter (${LB[set.indexOf(c)]}) ${c}`);
    const ltrTrick = t('युक्ती: अक्षराच्या मधोमध उभा आरसा ठेवा — दोन्ही बाजू सारख्या दिसल्या तर उभी सममिती रेषा (A, M, T, U…); आडवा आरसा → आडवी सममिती रेषा (B, C, D, E…)', 'Trick: hold a mirror upright in the middle of the letter — if both sides look the same it has a vertical line of symmetry (A, M, T, U…); a flat mirror → a horizontal line (B, C, D, E…)');
    const Q = {
      vert: () => mk(R, { q: t('खालीलपैकी कोणत्या अक्षराला उभी सममिती रेषा आहे?', 'Which of the following letters has a vertical line of symmetry?'), a: at(v), w: set.filter(c => c !== v).map(at), steps: [ltrTrick, t(`${v} — उभी; ${h1.join(', ')} — आडवी; ${no} — एकही नाही`, `${v} — vertical; ${h1.join(', ')} — horizontal; ${no} — none`)] }),
      none: () => mk(R, { q: t('खालीलपैकी कोणत्या अक्षराला एकही सममिती रेषा नाही?', 'Which of the following letters has no line of symmetry?'), a: at(no), w: set.filter(c => c !== no).map(at), steps: [ltrTrick, t(`${no} — कसाही दुमडला तरी दोन्ही भाग जुळत नाहीत`, `${no} — however it is folded, the two parts do not match`)] }),
      horiz: () => mk(R, { q: t('वरील अक्षरांपैकी किती अक्षरांना आडवी सममिती रेषा आहे?', 'How many of the letters above have a horizontal line of symmetry?'), a: 2, w: [1, 3, 4, 0], fmt: String, steps: [ltrTrick, t(`आडवी: ${h1.join(', ')} → 2`, `Horizontal: ${h1.join(', ')} → 2`)] }),
    };
    return pairUp(R, fig, Q, [['vert', 'none'], ['vert', 'horiz'], ['none', 'horiz']], '🪞');
  } };

  // ═════════════ 🧊 घनाकृती: घन, इष्टिकाचिती, दंडगोल, शंकू, गोल (2026 paper Q61 घडी → घनाकृती, Q75 दंडगोलाच्या कडा व शिरोबिंदू) ═════════════
  //  facts — (अ)–(ड) घनाकृती: कोणत्या घनाकृतीला N कडा / शिरोबिंदू / पृष्ठे + "कडा शिरोबिंदूंपेक्षा किती ने जास्त/कमी" (Q75)
  //  real  — (अ)–(ड) घनाकृती: लाडू / वीट / आइस्क्रीमचा कोन कोणत्या आकाराचा + त्या आकाराला किती …
  //  net   — घडी (घन, लांब/चपटी इष्टिकाचिती, दंडगोल, शंकू) → कोणती घनाकृती बनेल (पर्याय चित्रांत, Q61) + तिला किती कडा/पृष्ठे
  // [नाव, कडा, शिरोबिंदू, पृष्ठे, सपाट पृष्ठे, वक्र पृष्ठे] — पाठ्यपुस्तकाप्रमाणे: दंडगोलाला 2 वक्र कडा, शंकूला 1 कडा व 1 शिरोबिंदू
  const SOL = { cube: ['घन', 12, 8, 6, 6, 0], cuboid: ['इष्टिकाचिती', 12, 8, 6, 6, 0], cyl: ['दंडगोल (वृत्तचिती)', 2, 0, 3, 2, 1], cone: ['शंकू', 1, 1, 2, 1, 1], sphere: ['गोल', 0, 0, 1, 0, 1] };
  const SOL_EN = { cube: 'cube', cuboid: 'cuboid', cyl: 'cylinder', cone: 'cone', sphere: 'sphere' }, solN = k => t(SOL[k][0], SOL_EN[k]);
  const OBJ_EN = { sphere: ['a laddoo', 'a ball', 'an orange', 'a glass marble'], cyl: ['a water drum', 'a pencil cell (battery)', 'a round tin', 'a piece of pipe'], cone: ['an ice-cream cone', 'a birthday cap', "a joker's cap"], cube: ['a dice (of snakes and ladders)', 'a sugar cube', 'a Rubik cube'], cuboid: ['a brick', 'a matchbox', 'a duster', 'a thick book'] };
  const OBJ = { sphere: ['लाडू', 'चेंडू', 'संत्रे', 'काचेची गोटी'], cyl: ['पाण्याचे पिंप', 'पेन्सिल सेल (बॅटरी)', 'गोल डबा', 'पाइपचा तुकडा'], cone: ['आइस्क्रीमचा कोन', 'वाढदिवसाची टोपी', 'जोकरची टोपी'], cube: ['फासा (सापशिडीचा)', 'साखरेचा चौकोनी खडा', 'रुबिक क्यूब'], cuboid: ['वीट', 'आगपेटी', 'डस्टर', 'जाड पुस्तक'] };
  // a solid drawn in a 100×100 box; dims for the box shapes [w, h, d]
  function solidSvg(k, x, y, dims) {
    const st = 'stroke="#111" stroke-width="1.8" stroke-linejoin="round"';
    if (k === 'cube' || k === 'cuboid') {
      const [w, h, d] = dims || (k === 'cube' ? [1, 1, 1] : [2, 1, 1]), sc = 52 / Math.max(w + d * 0.55, h + d * 0.45), W = w * sc, H = h * sc, D = d * sc * 0.5;
      const x0 = x + (100 - W - D) / 2, y0 = y + (100 - H - D) / 2 + D;
      return `<polygon points="${x0},${y0} ${x0 + D},${y0 - D} ${x0 + D + W},${y0 - D} ${x0 + W},${y0}" fill="#bbdefb" ${st}/><polygon points="${x0 + W},${y0} ${x0 + W + D},${y0 - D} ${x0 + W + D},${y0 - D + H} ${x0 + W},${y0 + H}" fill="#90caf9" ${st}/><rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="#e3f2fd" ${st}/>`;
    }
    if (k === 'cyl') return `<path d="M${x + 25},${y + 22} L${x + 25},${y + 80} A25,9 0 0,0 ${x + 75},${y + 80} L${x + 75},${y + 22}" fill="#e3f2fd" ${st}/><ellipse cx="${x + 50}" cy="${y + 22}" rx="25" ry="9" fill="#bbdefb" ${st}/>`;
    if (k === 'cone') return `<path d="M${x + 50},${y + 8} L${x + 22},${y + 82} A28,9 0 0,0 ${x + 78},${y + 82} Z" fill="#e3f2fd" ${st}/><path d="M${x + 22},${y + 82} A28,9 0 0,1 ${x + 78},${y + 82}" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>`;
    return `<circle cx="${x + 50}" cy="${y + 50}" r="36" fill="#e3f2fd" ${st}/><path d="M${x + 14},${y + 50} A36,11 0 0,0 ${x + 86},${y + 50}" fill="none" stroke="#111" stroke-width="1.2"/><path d="M${x + 14},${y + 50} A36,11 0 0,1 ${x + 86},${y + 50}" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
  }
  // nets
  function netSvg(R, k, dims) {
    const st = 'fill="#fff8e1" stroke="#111" stroke-width="1.8"';
    if (k === 'cube') { const n = makeNet(R); if (!n) return null; const c = 30, W = (Math.max(...n.cells.map(z => z[0])) + 1) * c, H = (Math.max(...n.cells.map(z => z[1])) + 1) * c; return svg(W + 8, H + 8, n.cells.map(([a, b]) => `<rect x="${4 + a * c}" y="${4 + b * c}" width="${c}" height="${c}" ${st}/>`).join('')); }
    if (k === 'cuboid') { // cross net of a box w×h×d (units → px)
      const [w, h, d] = dims, u = 22, X = [0, d, d + w, 2 * d + w, 2 * d + 2 * w].map(v => v * u), Y = [0, d, d + h, 2 * d + h].map(v => v * u);
      const r = (x0, y0, x1, y1) => `<rect x="${4 + x0}" y="${4 + y0}" width="${x1 - x0}" height="${y1 - y0}" ${st}/>`;
      return svg(X[4] + 8, Y[3] + 8, r(X[1], Y[0], X[2], Y[1]) + r(X[0], Y[1], X[1], Y[2]) + r(X[1], Y[1], X[2], Y[2]) + r(X[2], Y[1], X[3], Y[2]) + r(X[3], Y[1], X[4], Y[2]) + r(X[1], Y[2], X[2], Y[3]));
    }
    if (k === 'cyl') { const r = 18, Wd = Math.round(2 * Math.PI * r), H = 70, x0 = 10; return svg(Wd + 20, H + 4 * r + 10, `<rect x="${x0}" y="${2 * r + 4}" width="${Wd}" height="${H}" ${st}/><circle cx="${x0 + 30}" cy="${r + 4}" r="${r}" ${st}/><circle cx="${x0 + Wd - 30}" cy="${2 * r + 4 + H + r}" r="${r}" ${st}/>`); }
    // cone: sector + base circle
    const R0 = 80, a0 = Math.PI / 2 + 1.1, a1 = Math.PI / 2 - 1.1, cx = 90, cy = 8, p = a => `${(cx + R0 * Math.cos(a)).toFixed(1)},${(cy + R0 * Math.sin(a)).toFixed(1)}`;
    return svg(180, 150, `<path d="M${cx},${cy} L${p(a0)} A${R0},${R0} 0 0,0 ${p(a1)} Z" ${st}/><circle cx="${cx}" cy="${cy + R0 + 26}" r="26" ${st}/>`);
  }
  const DIFF = (a, b) => a === b ? t('सारखीच आहे', 'the same as') : t(`${Math.abs(a - b)} ने ${a > b ? 'जास्त' : 'कमी'} आहे`, `${a > b ? 'more' : 'less'} by ${Math.abs(a - b)}`);
  const DIFFS = () => [[2, 0], [0, 2], [1, 0], [0, 1], [4, 0], [0, 0], [6, 0]].map(([p, q]) => DIFF(p, q));
  T.solidPair = { name: 'घनाकृती — घन, इष्टिकाचिती, दंडगोल, शंकू, गोल: कडा / शिरोबिंदू / पृष्ठे, वस्तूंचे आकार, घडी (2 प्रश्न)', gen(R, L) {
    L = L || 2;
    const LB = LBL(), kind = R.pick(['facts', 'real', 'net']);
    const trick = t('युक्ती: घन/इष्टिकाचिती — 12 कडा, 8 शिरोबिंदू, 6 पृष्ठे; दंडगोल — 2 कडा, 0 शिरोबिंदू, 3 पृष्ठे; शंकू — 1 कडा, 1 शिरोबिंदू, 2 पृष्ठे; गोल — 0, 0, 1 पृष्ठ', 'Trick: cube/cuboid — 12 edges, 8 vertices, 6 faces; cylinder — 2 edges, 0 vertices, 3 faces; cone — 1 edge, 1 vertex, 2 faces; sphere — 0, 0, 1 face');
    const A_MR = { 1: 'कडा', 2: 'शिरोबिंदू', 3: 'पृष्ठे' }, A_EN = { 1: 'edges', 2: 'vertices', 3: 'faces' }, A1_EN = { 1: 'edge', 2: 'vertex', 3: 'face' }, OBL = { 1: 'कडां', 2: 'शिरोबिंदूं', 3: 'पृष्ठां' }, POS = { 1: 'च्या', 2: 'चे', 3: 'ची' };
    const A = new Proxy({}, { get: (_, k) => t(A_MR[k], A_EN[k]) });
    if (kind === 'facts' || kind === 'real') {
      const set = R.shuffle([R.pick(['cube', 'cuboid']), 'cyl', 'cone', 'sphere']);
      const fig = svg(320, 250, set.map((k, i) => `<g>${solidSvg(k, (i % 2) * 160 + 10, Math.floor(i / 2) * 122)}</g><text x="${(i % 2) * 160 + 60}" y="${Math.floor(i / 2) * 122 + 112}" font-size="14" text-anchor="middle" ${FONT}>(${LB[i]})</text>`).join(''));
      const at = i => t(`घनाकृती (${LB[i]})`, `solid (${LB[i]})`);
      const others = i => [0, 1, 2, 3].filter(j => j !== i).map(at);
      // Q: which solid has N <attr>
      const which = () => { for (let it = 0; it < 10; it++) { const a = R.pick([1, 2, 3]), vals = set.map(k => SOL[k][a]), i = R.ri(0, 3); if (vals.filter(v => v === vals[i]).length !== 1) continue;
        const N = vals[i];
        const qMr = N === 0 ? `खालीलपैकी कोणत्या घनाकृतीला एकही ${A_MR[a] === 'पृष्ठे' ? 'पृष्ठ' : A_MR[a]} नाही?` : `खालीलपैकी कोणत्या घनाकृतीला ${N} ${A_MR[a]} आहेत?`.replace(' 1 कडा आहेत', ' फक्त 1 कडा आहे').replace(' 1 शिरोबिंदू आहेत', ' फक्त 1 शिरोबिंदू आहे').replace(' 1 पृष्ठे आहेत', ' फक्त 1 (वक्र) पृष्ठ आहे');
        const qEn = N === 0 ? `Which of the following solids has no ${A_EN[a]}?` : N === 1 ? `Which of the following solids has only 1 ${a === 3 ? '(curved) face' : A1_EN[a]}?` : `Which of the following solids has ${N} ${A_EN[a]}?`;
        return mk(R, { q: t(qMr, qEn), a: at(i), w: others(i),
          steps: [trick, ...set.map((k, j) => `(${LB[j]}) ${solN(k)} — ${SOL[k][a]} ${A[a]}`)] }); } return null; };
      const oi = R.ri(0, 3), K = set[oi];
      const Q = {
        which,
        flat: () => { const i = set.indexOf('sphere'); return mk(R, { q: t('खालीलपैकी कोणत्या घनाकृतीला एकही सपाट पृष्ठ नाही?', 'Which of the following solids has no flat face?'), a: at(i), w: others(i), steps: [t('युक्ती: गोलाचे पूर्ण पृष्ठ वक्र — टेबलावर ठेवला तर घरंगळतो', 'Trick: the whole face of a sphere is curved — put on a table, it rolls'), trick] }); },
        diff: () => { const a = R.pick([[1, 2], [3, 1], [3, 2]]), x = SOL[K][a[0]], y = SOL[K][a[1]], ans = DIFF(x, y);
          return mk(R, { q: t(`घनाकृती (${LB[oi]}) च्या ${OBL[a[0]]}ची संख्या तिच्या ${OBL[a[1]]}च्या संख्येपेक्षा …`, `The number of ${A_EN[a[0]]} of solid (${LB[oi]}) is ______ the number of its ${A_EN[a[1]]}.`), a: ans, w: DIFFS().filter(s => s !== ans).sort(() => R.r() - 0.5),
            steps: [`(${LB[oi]}) ${solN(K)}: ${A[a[0]]} ${x}, ${A[a[1]]} ${y}`, `${x} − ${y} → ${ans}`, trick] }); },
        sum: () => { const j = R.pick([0, 1, 2, 3].filter(z => z !== oi)), a = R.pick([1, 2, 3]), b = R.pick([1, 2, 3]), v = SOL[K][a] + SOL[set[j]][b];
          return mk(R, { q: t(`घनाकृती (${LB[oi]}) ${POS[a]} ${A_MR[a]} आणि घनाकृती (${LB[j]}) ${POS[b]} ${A_MR[b]} यांची बेरीज किती?`, `What is the sum of the number of ${A_EN[a]} of solid (${LB[oi]}) and the number of ${A_EN[b]} of solid (${LB[j]})?`), a: v, w: [v + 1, v + 2, v - 1, v + 4], fmt: String,
            steps: [`(${LB[oi]}) ${solN(K)}: ${SOL[K][a]} ${A[a]}`, `(${LB[j]}) ${solN(set[j])}: ${SOL[set[j]][b]} ${A[b]}`, `${SOL[K][a]} + ${SOL[set[j]][b]} = ${v}`, trick] }); },
        obj: () => { const tk = R.pick(set), i = set.indexOf(tk), oi2 = R.ri(0, OBJ[tk].length - 1), o = t(OBJ[tk][oi2], OBJ_EN[tk][oi2]); return mk(R, { q: t(`${o} याचा आकार खालीलपैकी कोणत्या घनाकृतीसारखा आहे?`, `The shape of ${o} is like which of the following solids?`), a: at(i), w: others(i), steps: [`${o} → ${solN(tk)}`, t('युक्ती: वस्तू डोळ्यासमोर आणा — घरंगळते (गोल), उभी गोल व वर-खाली सपाट (दंडगोल), टोक असलेली (शंकू), सगळ्या बाजू चौरस (घन), आयताकृती बाजू (इष्टिकाचिती)', 'Trick: picture the thing — it rolls (sphere), round with flat top and bottom (cylinder), has a pointed tip (cone), all sides squares (cube), rectangle sides (cuboid)')] }); },
      };
      const order = kind === 'facts' ? [['which', 'diff'], ['which', 'sum'], ['flat', 'diff']] : [['obj', 'diff'], ['obj', 'which']];
      return pairUp(R, fig, Q, L === 1 ? (kind === 'facts' ? [['which', 'flat']] : [['obj', 'which']]) : order, '🧊');
    }
    // net → solid (picture options)
    const nk = R.pick(['cube', 'cuboidLong', 'cuboidFlat', 'cyl', 'cone']);
    const DIMS = { cuboidLong: [1, 3, 1], cuboidFlat: [2.4, 0.8, 2.4] };   // box w × h × d as drawn
    const net = nk === 'cube' ? netSvg(R, 'cube') : nk.startsWith('cuboid') ? netSvg(R, 'cuboid', nk === 'cuboidLong' ? [1, 3, 1] : [2.4, 1, 2.4]) : netSvg(R, nk);
    if (!net) return null;
    const PIC = {
      cube: [t('घन (सगळ्या बाजू सारख्या)', 'cube (all sides the same)'), 'cube', [1, 1, 1]], cuboidLong: [t('उभी लांब इष्टिकाचिती', 'tall, long cuboid'), 'cuboid', DIMS.cuboidLong], cuboidFlat: [t('चपटी इष्टिकाचिती', 'flat cuboid'), 'cuboid', DIMS.cuboidFlat],
      cyl: [t('दंडगोल', 'cylinder'), 'cyl'], cone: [t('शंकू', 'cone'), 'cone'], sphere: [t('गोल', 'sphere'), 'sphere'],
    };
    const wrongBy = { cube: ['cuboidLong', 'cuboidFlat', 'cyl'], cuboidLong: ['cube', 'cuboidFlat', 'cyl'], cuboidFlat: ['cube', 'cuboidLong', 'cone'], cyl: ['cone', 'cuboidLong', 'sphere'], cone: ['cyl', 'sphere', 'cube'] };
    const map = {}, txt = {}; [nk, ...wrongBy[nk]].forEach(k => { txt[k] = putPic(map, PIC[k][0], svg(104, 104, solidSvg(PIC[k][1], 2, 2, PIC[k][2]))); });
    const solid = PIC[nk][1], nm = solN(solid);
    const why = t({ cube: '6 सारखे चौरस → घन', cuboidLong: '4 लांब आयत + 2 लहान चौरस → उभी लांब इष्टिकाचिती', cuboidFlat: '2 मोठे चौरस + 4 अरुंद आयत → चपटी इष्टिकाचिती', cyl: '1 आयत + 2 वर्तुळे → दंडगोल (आयत गुंडाळला की नळी, वर्तुळे झाकणे)', cone: '1 वर्तुळाकार पाकळी (वर्तुळखंड) + 1 वर्तुळ → शंकू' }[nk],
      { cube: '6 equal squares → cube', cuboidLong: '4 long rectangles + 2 small squares → tall, long cuboid', cuboidFlat: '2 big squares + 4 narrow rectangles → flat cuboid', cyl: '1 rectangle + 2 circles → cylinder (the rolled rectangle is the tube, the circles are the lids)', cone: '1 curved piece (sector) + 1 circle → cone' }[nk]);
    const a = R.pick([1, 2, 3]);
    const Q = {
      pick: () => figOpts(mk(R, { q: t('खालील घडी (आकृती) दुमडल्यावर कोणती घनाकृती तयार होईल?', 'Which 3 dimensional figure is formed when the paper is folded at the given lines?'), a: txt[nk], w: wrongBy[nk].map(k => txt[k]), steps: [t(`युक्ती: घडीतले आकार मोजा — ${why}`, `Trick: count the shapes in the net — ${why}`)] }), map),
      count: () => mk(R, { q: t(`ही घडी दुमडून तयार होणाऱ्या घनाकृतीला किती ${A_MR[a]} असतील?`, `How many ${A_EN[a]} will the solid made by folding this net have?`), a: SOL[solid][a], w: [SOL[solid][a] + 1, SOL[solid][a] + 2, SOL[solid][a] === 0 ? 3 : SOL[solid][a] - 1, a === 3 ? SOL[solid][1] : SOL[solid][3]], fmt: String,
        steps: [t(`घडीपासून ${nm} तयार होतो`, `The net makes a ${nm}`), t(`${nm}: ${SOL[solid][1]} कडा, ${SOL[solid][2]} शिरोबिंदू, ${SOL[solid][3]} पृष्ठे`, `${nm}: ${SOL[solid][1]} edges, ${SOL[solid][2]} vertices, ${SOL[solid][3]} faces`), trick] }),
    };
    return pairUp(R, net, Q, [['pick', 'count']], '🧊');
  } };

  // ═════════════ 🕗 दिवस बदलणारी वेळ (2026 paper Q62) + ⏱ वेळेची एकके (Q58) — साधे प्रश्न, आकृती नाही · मराठी + English ═════════════
  const VAR = ['रविवार', 'सोमवार', 'मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'], DAY_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayN = d => t(VAR[d], DAY_EN[d]), AM = () => t('म.पू.', 'a.m.'), PM = () => t('म.उ.', 'p.m.');
  // minutes since Sunday 00:00 → "मंगळवार, म.पू. 1:00" / "Tuesday, 1:00 a.m."
  const wk = x => { x = ((x % 10080) + 10080) % 10080; const d = Math.floor(x / 1440), m = x % 1440, h = Math.floor(m / 60), mi = m % 60, hm = `${h % 12 || 12}:${String(mi).padStart(2, '0')}`;
    // English as in the English-medium paper (Q62): "Tuesday 1.00 a.m."
    const tm2 = t(`${h < 12 ? 'म.पू.' : 'म.उ.'} ${hm}`, `${hm.replace(':', '.')} ${h < 12 ? 'a.m.' : 'p.m.'}`); return { d, h, mi, tm: tm2, s: t(`${dayN(d)}, ${tm2}`, `${dayN(d)} ${tm2}`) }; };
  const part = h => h < 4 || h >= 20 ? t('रात्री', 'at night') : h < 12 ? t('सकाळी', 'in the morning') : h < 16 ? t('दुपारी', 'in the afternoon') : t('संध्याकाळी', 'in the evening');
  const hmTxt = m => { const H = Math.floor(m / 60), M = m % 60; return t(`${H ? H + ' तास' : ''}${M ? (H ? ' ' : '') + M + ' मिनिटे' : ''}` || '0 मिनिटे', `${H ? H + (H === 1 ? ' hour' : ' hours') : ''}${M ? (H ? ' ' : '') + M + ' minutes' : ''}` || '0 minutes'); };
  const c24 = m => `${String(Math.floor(((m % 1440) + 1440) % 1440 / 60)).padStart(2, '0')}:${String(((m % 60) + 60) % 60).padStart(2, '0')}`;
  T.dayTime = { name: 'दिवस बदलणारी वेळ — उशिरा आलेली गाडी, आधी निघालेली बस, रात्रीची झोप, 24 तासांचे घड्याळ', gen(R, L) {
    L = L || 2;
    const step = L === 1 ? 60 : L === 2 ? 15 : 5, kind = R.pick(L === 1 ? ['late', 'sleep'] : ['late', 'before', 'sleep', 'h24']);
    const swapAP = (x, y) => wk(x + (Math.floor(((x % 1440) + 1440) % 1440 / 720) ? -720 : 720) + (y || 0)).s;
    const trick = t('युक्ती: रात्री 12 नंतर दिवस बदलतो आणि वेळ परत म.पू. 12 पासून सुरू होते — आधी 12 पर्यंतचा वेळ, मग उरलेला वेळ', 'Trick: after 12 midnight the day changes and the time starts again from 12 a.m. — first take the time up to 12, then the rest');
    if (kind === 'late' || kind === 'before') {
      const day = R.ri(0, 6), late = kind === 'late';
      const t0 = day * 1440 + (late ? R.ri(Math.ceil(18 * 60 / step), Math.floor(23 * 60 / step)) * step : R.ri(1, Math.floor(5 * 60 / step)) * step);
      const d = (late ? R.ri(3, 8) * 60 : R.ri(3, 9) * 60) + (L === 1 ? 0 : R.ri(0, 59 / step | 0) * step);
      const t1 = late ? t0 + d : t0 - d, A0 = wk(t0), A1 = wk(t1);
      if (A0.d === A1.d) return null;
      const ans = A1.s, sameDay = wk(t1 + (late ? -1440 : 1440)).s;
      const wi = R.ri(0, 5), who = t(['चेन्नम्मा एक्सप्रेस', 'देवगिरी एक्सप्रेस', 'सह्याद्री एक्सप्रेस', 'महालक्ष्मी एक्सप्रेस', 'एस.टी. बस', 'खासगी बस'][wi], ['Chennamma Express', 'Devagiri Express', 'Sahyadri Express', 'Mahalaxmi Express', 'the S.T. bus', 'the private bus'][wi]);
      const q0 = late ? t(`${who} ${VAR[A0.d]}ी ${A0.tm} (${part(A0.h)} ${A0.h % 12 || 12}:${String(A0.mi).padStart(2, '0')}) वाजता स्टेशनवर येणार होती. ती ${hmTxt(d)} उशिरा आली, तर ती केव्हा आली?`, `The arrival time of ${who} at the station was ${A0.tm} on ${DAY_EN[A0.d]}. If it arrived ${hmTxt(d)} late, then at what time did it arrive?`)
        : t(`${who} ${VAR[A0.d]}ी ${A0.tm} वाजता पोहोचली. प्रवासाला ${hmTxt(d)} लागले, तर ती केव्हा निघाली होती?`, `${who} reached at ${A0.tm} on ${DAY_EN[A0.d]}. The journey took ${hmTxt(d)}. At what time did it start?`);
      const q = q0[0].toUpperCase() + q0.slice(1);
      return mk(R, { q, a: ans, w: [sameDay, swapAP(t1), swapAP(t1, late ? -1440 : 1440)],
        steps: [late ? t(`${A0.s} पासून रात्री 12 पर्यंत ${hmTxt(1440 - (t0 % 1440))}`, `From ${A0.s} to 12 midnight: ${hmTxt(1440 - (t0 % 1440))}`) : t(`${A0.s} पासून मागे रात्री 12 पर्यंत ${hmTxt(t0 % 1440)}`, `From ${A0.s} back to 12 midnight: ${hmTxt(t0 % 1440)}`),
          late ? t(`उरलेले ${hmTxt(d - (1440 - (t0 % 1440)))} → दुसऱ्या दिवशी`, `The remaining ${hmTxt(d - (1440 - (t0 % 1440)))} → on the next day`) : t(`उरलेले ${hmTxt(d - (t0 % 1440))} → आदल्या दिवशी`, `The remaining ${hmTxt(d - (t0 % 1440))} → on the day before`), t(`उत्तर: ${ans}`, `Answer: ${ans}`), trick] });
    }
    if (kind === 'sleep') {
      const sl = R.ri(Math.ceil(20 * 60 / step), Math.floor(23.5 * 60 / step)) * step, up = R.ri(Math.ceil(5 * 60 / step), Math.floor(7.5 * 60 / step)) * step, dd = 1440 - sl + up;
      const wi = R.ri(0, 5), who = t(['आर्यन', 'सई', 'राधा', 'ओम', 'समर्थ', 'प्राची'][wi], ['Aryan', 'Sai', 'Radha', 'Om', 'Samarth', 'Prachi'][wi]), girl = [1, 2, 5].includes(wi);
      const tx = m => `${m % 720 === 0 ? 12 : Math.floor((m % 720) / 60) || 12}:${String(m % 60).padStart(2, '0')}`;
      return mk(R, { q: t(`${who} रात्री ${tx(sl)} वाजता ${girl ? 'झोपली' : 'झोपला'} आणि सकाळी ${tx(up)} वाजता ${girl ? 'उठली' : 'उठला'}. तर झोप किती वेळ झाली?`, `${who} went to sleep at ${tx(sl).replace(':', '.')} p.m. and woke up at ${tx(up).replace(':', '.')} a.m. For how long did ${girl ? 'she' : 'he'} sleep?`),
        a: hmTxt(dd), w: [hmTxt(Math.abs((sl % 720) - up)), hmTxt(dd + 60), hmTxt(dd - 60), hmTxt(720 - (sl % 720) + up + 60)].filter(s => s !== hmTxt(dd)),
        steps: [t(`रात्री ${tx(sl)} ते रात्री 12: ${hmTxt(1440 - sl)}`, `${tx(sl)} p.m. to 12 midnight: ${hmTxt(1440 - sl)}`), t(`रात्री 12 ते सकाळी ${tx(up)}: ${hmTxt(up)}`, `12 midnight to ${tx(up)} a.m.: ${hmTxt(up)}`), t(`एकूण ${hmTxt(dd)}`, `Total ${hmTxt(dd)}`), t('युक्ती: रात्री 12 ला तुकडे करा — 12 पर्यंत + 12 नंतर', 'Trick: break the time at 12 midnight — before 12 + after 12')] });
    }
    // 24-hour clock across midnight
    const s = R.ri(Math.ceil(20 * 60 / step), Math.floor(23.75 * 60 / step)) * step, d = R.ri(2, 6) * 60 + R.ri(0, 59 / step | 0) * step, e = s + d;
    if (e < 1440) return null;
    const bad24 = `${Math.floor(e / 60)}:${String(e % 60).padStart(2, '0')}`, ND = t('दुसऱ्या दिवशी', 'next day'), SD = t('त्याच दिवशी', 'same day');
    return mk(R, { q: t(`एक विमान ${c24(s)} वाजता निघाले. प्रवासाला ${hmTxt(d)} लागले. तर ते 24 तासांच्या घड्याळानुसार केव्हा पोहोचले?`, `A plane took off at ${c24(s)}. The journey took ${hmTxt(d)}. When did it land, by the 24-hour clock?`), a: `${ND} ${c24(e)}`, w: [`${SD} ${c24(e)}`, `${SD} ${bad24}`, `${ND} ${c24(e + 60)}`],
      steps: [`${c24(s)} + ${hmTxt(d)} = ${bad24}`, t(`24:00 नंतर दिवस बदलतो → ${bad24} − 24:00 = ${c24(e)}`, `After 24:00 the day changes → ${bad24} − 24:00 = ${c24(e)}`), t('युक्ती: 24 पेक्षा जास्त तास आले तर 24 वजा करा आणि "दुसऱ्या दिवशी" म्हणा', 'Trick: if the hours go past 24, subtract 24 and say "next day"')] });
  } };
  // ⏱ वेळेची एकके: तास, मिनिटे, सेकंद, पाव / अर्धा / पाऊण / दीड तास
  const TU = [[15, 'पाव तास', 'a quarter of an hour'], [30, 'अर्धा तास', 'half an hour'], [45, 'पाऊण तास', 'three quarters of an hour'], [90, 'दीड तास', 'one and a half hours'], [60, '1 तास', '1 hour'], [150, 'अडीच तास', 'two and a half hours']];
  const MIN = v => t(`${v} मिनिटे`, `${v} minutes`), SEC = v => t(`${v} सेकंद`, `${v} seconds`);
  T.timeUnits = { name: 'वेळेची एकके — तास, मिनिटे, सेकंद, पाव / अर्धा / पाऊण तास', gen(R, L) {
    L = L || 2;
    const kind = R.pick(L === 1 ? ['odd', 'conv'] : ['odd', 'most', 'conv', 'conv']);
    const forms = m => { const f = [MIN(m), SEC(m * 60)]; TU.forEach(([v, a, b]) => v === m && f.push(t(a, b))); if (m > 60 && m % 60) f.push(t(`1 तास ${m - 60} मिनिटे`, `1 hour ${m - 60} minutes`)); return f; };
    const NM = [['शिवम', 'Shivam'], ['सीमा', 'Seema'], ['सोनाली', 'Sonali'], ['राहुल', 'Rahul'], ['अमर', 'Amar'], ['पूजा', 'Pooja'], ['निखिल', 'Nikhil']], names = R.shuffle(NM).map(([a, b]) => t(a, b));
    if (kind === 'odd') {   // three forms of one time, one different (paper Q58)
      const m = R.pick([15, 30, 45, 90]), F = R.shuffle(forms(m)).slice(0, 3), other = R.pick([m + 5, m - 5, m * 2, m + 15].filter(v => v > 0 && v !== m)), O = R.pick(forms(other));
      if (F.length < 3) return null;
      return mk(R, { q: t('खालीलपैकी कोणती वेळ बाकीच्या तीन वेळांपेक्षा वेगळी आहे?', 'Which of the following times is different from the other three?'), a: O, w: F,
        steps: [`${F.join(' = ')} = ${MIN(m)}`, `${O} = ${MIN(other)}`, t('युक्ती: सगळ्या वेळा मिनिटांत बदला — 1 मिनिट = 60 सेकंद, पाव तास = 15 मिनिटे', 'Trick: change every time into minutes — 1 minute = 60 seconds, a quarter of an hour = 15 minutes')] });
    }
    if (kind === 'most') {   // who took the longest / shortest
      const ms = R.shuffle([15, 30, 45, 60, 90, 20, 40, 50]).slice(0, 4); if (new Set(ms).size < 4) return null;
      const big = R.r() < 0.5, best = big ? Math.max(...ms) : Math.min(...ms);
      const sayM = ms.map(m => R.pick(forms(m)));
      const ji = R.ri(0, 3), job = t(['शाळेची बाग पाणी घालायला', 'वर्ग झाडायला', 'गृहपाठ करायला', 'सायकलवरून शाळेत जायला'][ji], ['to water the school garden', 'to sweep the classroom', 'to finish the homework', 'to cycle to school'][ji]);
      return mk(R, { q: t(`${job} ${names[0]}ला ${sayM[0]}, ${names[1]}ला ${sayM[1]}, ${names[2]}ला ${sayM[2]} आणि ${names[3]}ला ${sayM[3]} लागतात. तर सर्वांत ${big ? 'जास्त' : 'कमी'} वेळ कोणाला लागतो?`,
        `${names[0]} takes ${sayM[0]}, ${names[1]} takes ${sayM[1]}, ${names[2]} takes ${sayM[2]} and ${names[3]} takes ${sayM[3]} ${job}. Who takes the ${big ? 'longest' : 'shortest'} time?`), a: names[ms.indexOf(best)], w: names.slice(0, 4).filter((_, i) => ms[i] !== best),
        steps: [ms.map((m, i) => `${names[i]}: ${sayM[i]} = ${MIN(m)}`).join(' · '), t(`सर्वांत ${big ? 'जास्त' : 'कमी'}: ${best} मिनिटे`, `The ${big ? 'longest' : 'shortest'}: ${best} minutes`), t('युक्ती: आधी सगळ्या वेळा मिनिटांत बदला, मग तुलना करा', 'Trick: first change every time into minutes, then compare')] });
    }
    const c = R.pick(['h2m', 's2m', 'm2s', 'frac']);
    if (c === 'h2m') { const h = R.ri(1, 4), m = R.pick([10, 15, 20, 25, 30, 40, 45]); return mk(R, { q: t(`${h} तास ${m} मिनिटे म्हणजे किती मिनिटे?`, `How many minutes are there in ${h} ${h === 1 ? 'hour' : 'hours'} ${m} minutes?`), a: h * 60 + m, w: [h * 100 + m, h * 60, h + m, (h + 1) * 60 + m], fmt: MIN, step: 10,
      steps: [t(`1 तास = 60 मिनिटे → ${h} × 60 = ${h * 60}`, `1 hour = 60 minutes → ${h} × 60 = ${h * 60}`), `${h * 60} + ${m} = ${h * 60 + m}`, t('युक्ती: तासाला 100 नाही, 60 ने गुणा', 'Trick: multiply hours by 60, not by 100')] }); }
    if (c === 's2m') { const m = R.ri(2, 15); return mk(R, { q: t(`${m * 60} सेकंद म्हणजे किती मिनिटे?`, `How many minutes are there in ${m * 60} seconds?`), a: m, w: [m * 10, m * 6, m + 1, m + 2], fmt: MIN,
      steps: [t('60 सेकंद = 1 मिनिट', '60 seconds = 1 minute'), `${m * 60} ÷ 60 = ${m}`, t('युक्ती: सेकंदांतून शेवटचा 0 काढा व 6 ने भागा', 'Trick: drop the last 0 and divide by 6')] }); }
    if (c === 'm2s') { const m = R.ri(1, 5), s = R.pick([10, 15, 20, 30, 40, 45]); return mk(R, { q: t(`${m} मिनिटे ${s} सेकंद म्हणजे किती सेकंद?`, `How many seconds are there in ${m} ${m === 1 ? 'minute' : 'minutes'} ${s} seconds?`), a: m * 60 + s, w: [m * 100 + s, m + s, m * 60, (m + 1) * 60 + s], fmt: SEC, step: 10,
      steps: [`${m} × 60 = ${m * 60}`, `${m * 60} + ${s} = ${m * 60 + s}`, t('युक्ती: 1 मिनिट = 60 सेकंद', 'Trick: 1 minute = 60 seconds')] }); }
    const [v, a, b] = R.pick(TU.filter(x => x[0] !== 60)), nm = t(a, b);
    return mk(R, { q: t(`${nm} म्हणजे किती मिनिटे?`, `How many minutes are there in ${nm}?`), a: v, w: [v + 15, v - 15, v * 2, 25, 50].filter(x => x > 0 && x !== v), fmt: MIN,
      steps: [t('1 तास = 60 मिनिटे', '1 hour = 60 minutes'), `${nm} = ${MIN(v)}`, t('युक्ती: पाव = 60 ÷ 4 = 15, अर्धा = 30, पाऊण = 45, दीड = 60 + 30', 'Trick: a quarter = 60 ÷ 4 = 15, half = 30, three quarters = 45, one and a half = 60 + 30')] });
  } };

  // ═════════════ A7–A10: क्रियेतील चूक (Q53), सम-विषम दोन पायऱ्या (Q34), चाके / डोकी-पाय (Q45), कोण बरोबर लिहिलं (Q38) · मराठी + English ═════════════
  const KIDS = [['सूरज', 'Suraj', 0], ['अमेय', 'Ameya', 0], ['सफा', 'Safa', 1], ['तन्वी', 'Tanvi', 1], ['आर्या', 'Arya', 1], ['ओंकार', 'Omkar', 0], ['मीरा', 'Meera', 1], ['कबीर', 'Kabir', 0], ['स्नेहा', 'Sneha', 1], ['यश', 'Yash', 0]];
  const kidN = k => t(k[0], k[1]), his = (k, mrM, mrF) => t(k[2] ? mrF : mrM, k[2] ? 'her' : 'his');
  const gp = (k, m, f) => k[2] ? f : m;   // inside an English sentence: he/she, him/her
  T.opErr = { name: 'क्रियेतील चूक — ऐवजी भागले / गुणले / वजा केले, उत्तर किती ने चुकले', gen(R, L) {
    L = L || 2;
    const K = R.pick(KIDS), kid = kidN(K), kind = R.pick(L === 1 ? ['div', 'addsub'] : ['div', 'mul', 'addsub', 'addmul']);
    if (kind === 'div') {
      const pairs = L === 1 ? [[2, 4], [3, 6], [2, 8], [4, 8], [3, 9], [5, 10]] : [[6, 16], [4, 14], [3, 13], [5, 15], [6, 12], [8, 18], [4, 24], [7, 14], [9, 18]];
      const [p, q] = R.shuffle(R.pick(pairs)), l = p * q / gcdF(p, q), N = l * R.ri(1, L === 1 ? 5 : 8);
      if (N > (L === 1 ? 100 : 999)) return null;
      const a = N / p, b = N / q, d = Math.abs(a - b);
      return mk(R, { q: t(`${kid}ने ${N} ला ${p} ने भागण्याऐवजी चुकून ${q} ने भागले. तर ${his(K, 'त्याचा', 'तिचा')} भागाकार किती ने चुकला?`, `${kid} divided ${N} by ${q} instead of by ${p} by mistake. By how much was ${his(K)} answer wrong?`), a: d, w: [a, b, a + b, Math.abs(q - p)],
        steps: [t(`बरोबर: ${N} ÷ ${p} = ${a}`, `Correct: ${N} ÷ ${p} = ${a}`), t(`चुकीचे: ${N} ÷ ${q} = ${b}`, `Wrong: ${N} ÷ ${q} = ${b}`), t(`फरक: ${Math.max(a, b)} − ${Math.min(a, b)} = ${d}`, `Difference: ${Math.max(a, b)} − ${Math.min(a, b)} = ${d}`),
          t(`युक्ती: दोन्ही भागाकार काढा आणि मग वजा करा — भाजकांतील फरक (${Math.abs(q - p)}) हे उत्तर नाही`, `Trick: find both answers, then subtract — the difference of the divisors (${Math.abs(q - p)}) is not the answer`)] });
    }
    if (kind === 'mul') {
      const x = R.ri(1, 9), y = R.ri(1, 9); if (x === y) return null;
      const p = 10 * x + y, q = 10 * y + x, n = R.ri(L === 3 ? 12 : 3, L === 3 ? 48 : 15), d = n * Math.abs(p - q);
      return mk(R, { q: t(`${kid}ने ${n} ला ${p} ऐवजी चुकून ${q} ने गुणले. तर ${his(K, 'त्याचे', 'तिचे')} उत्तर बरोबर उत्तरापेक्षा किती ने ${q > p ? 'जास्त' : 'कमी'} आले?`, `${kid} multiplied ${n} by ${q} instead of ${p} by mistake. By how much was ${his(K)} answer ${q > p ? 'more' : 'less'} than the correct answer?`), a: d, w: [Math.abs(p - q), n * p, n * q, d + n],
        steps: [t(`बरोबर: ${n} × ${p} = ${n * p}`, `Correct: ${n} × ${p} = ${n * p}`), t(`चुकीचे: ${n} × ${q} = ${n * q}`, `Wrong: ${n} × ${q} = ${n * q}`), t(`फरक = ${d}`, `Difference = ${d}`), t(`युक्ती: फरक = ${n} × (${Math.max(p, q)} − ${Math.min(p, q)}) = ${n} × ${Math.abs(p - q)} = ${d}`, `Trick: difference = ${n} × (${Math.max(p, q)} − ${Math.min(p, q)}) = ${n} × ${Math.abs(p - q)} = ${d}`)] });
    }
    if (kind === 'addsub') {
      const k = L === 1 ? R.ri(2, 9) * 5 : R.ri(11, 99), got = R.ri(k + 5, L === 1 ? 150 : 900), x = got + k, right = x + k;
      return mk(R, { q: t(`एका संख्येत ${k} मिळवायचे होते, पण ${kid}ने चुकून ${k} वजा केले आणि उत्तर ${got} आले. तर बरोबर उत्तर किती?`, `${kid} had to add ${k} to a number, but subtracted ${k} by mistake and got ${got}. What is the correct answer?`), a: right, w: [x, got + k * 3, got - k, got],
        steps: [t(`आधी संख्या शोधा: ${got} + ${k} = ${x}`, `First find the number: ${got} + ${k} = ${x}`), t(`बरोबर उत्तर: ${x} + ${k} = ${right}`, `Correct answer: ${x} + ${k} = ${right}`), t(`युक्ती: वजा ऐवजी मिळवायचे होते → चुकीच्या उत्तरात ${k} दोनदा मिळवा: ${got} + ${2 * k} = ${right}`, `Trick: it was to be added, not subtracted → add ${k} twice to the wrong answer: ${got} + ${2 * k} = ${right}`)] });
    }
    const n = R.ri(6, 40), k = R.ri(3, 9), d = n * k - (n + k);
    return mk(R, { q: t(`${kid}ने ${n} मध्ये ${k} मिळवण्याऐवजी ${n} ला ${k} ने गुणले. तर ${his(K, 'त्याचे', 'तिचे')} उत्तर किती ने जास्त आले?`, `${kid} multiplied ${n} by ${k} instead of adding ${k} to ${n}. By how much was ${his(K)} answer more?`), a: d, w: [n * k, n + k, d + k, d - 1],
      steps: [t(`बरोबर: ${n} + ${k} = ${n + k}`, `Correct: ${n} + ${k} = ${n + k}`), t(`चुकीचे: ${n} × ${k} = ${n * k}`, `Wrong: ${n} × ${k} = ${n * k}`), t(`फरक: ${n * k} − ${n + k} = ${d}`, `Difference: ${n * k} − ${n + k} = ${d}`), t('युक्ती: दोन्ही उत्तरे काढून मोठ्यातून लहान वजा करा', 'Trick: find both answers and subtract the smaller from the bigger')] });
  } };
  // सम-विषम: सर्वांत मोठी / लहान k-अंकी सम / विषम संख्या, दोन पायऱ्या
  const KW = ['', 'एक', 'दोन', 'तीन'], KW_EN = ['', 'one', 'two', 'three'];
  // [id, मराठी, English, f(k)]
  const OE = [['gOdd', 'सर्वांत मोठी विषम', 'greatest', 'odd', k => 10 ** k - 1], ['sOdd', 'सर्वांत लहान विषम', 'smallest', 'odd', k => k === 1 ? 1 : 10 ** (k - 1) + 1], ['gEven', 'सर्वांत मोठी सम', 'greatest', 'even', k => 10 ** k - 2], ['sEven', 'सर्वांत लहान सम', 'smallest', 'even', k => k === 1 ? 2 : 10 ** (k - 1)]];
  const oeTxt = (o, k) => t(`${KW[k]} अंकी ${o[1]} संख्या`, `the ${o[2]} ${k}-digit ${o[3]} number`);
  T.oddEven2 = { name: 'सम-विषम संख्या — दोन पायऱ्या (कवायतीच्या रांगा, बेरीज, फरक) व नियम', gen(R, L) {
    L = L || 2;
    const kind = R.pick(L === 1 ? ['story', 'rule'] : ['story', 'story', 'calc', 'rule']);
    if (kind === 'rule') {
      const R2 = [['दोन विषम संख्यांची बेरीज नेहमी सम असते', 'The sum of two odd numbers is always even', true], ['दोन सम संख्यांची बेरीज नेहमी सम असते', 'The sum of two even numbers is always even', true], ['एक सम व एक विषम संख्येची बेरीज नेहमी विषम असते', 'The sum of an even and an odd number is always odd', true], ['दोन विषम संख्यांचा गुणाकार नेहमी विषम असतो', 'The product of two odd numbers is always odd', true], ['सम व विषम संख्येचा गुणाकार नेहमी सम असतो', 'The product of an even and an odd number is always even', true],
        ['दोन विषम संख्यांची बेरीज नेहमी विषम असते', 'The sum of two odd numbers is always odd', false], ['दोन सम संख्यांचा गुणाकार विषम असतो', 'The product of two even numbers is odd', false], ['एक सम व एक विषम संख्येची बेरीज सम असते', 'The sum of an even and an odd number is even', false], ['दोन विषम संख्यांचा गुणाकार सम असतो', 'The product of two odd numbers is even', false], ['0 ही विषम संख्या आहे', '0 is an odd number', false], ['सम व विषम संख्येचा गुणाकार विषम असतो', 'The product of an even and an odd number is odd', false]];
      const want = R.r() < 0.5, one = R.pick(R2.filter(r => r[2] === want)), rest = R.shuffle(R2.filter(r => r[2] !== want)).slice(0, 3), S1 = r => t(r[0], r[1]);
      return mk(R, { q: t(`खालीलपैकी कोणते विधान ${want ? 'बरोबर' : 'चूक'} आहे?`, `Which of the following statements is ${want ? 'true' : 'false'}?`), a: S1(one), w: rest.map(S1),
        steps: [t('युक्ती: लहान उदाहरण घेऊन पाहा — 3 + 5 = 8 (सम), 3 × 5 = 15 (विषम), 2 × 3 = 6 (सम), 2 + 3 = 5 (विषम)', 'Trick: try small examples — 3 + 5 = 8 (even), 3 × 5 = 15 (odd), 2 × 3 = 6 (even), 2 + 3 = 5 (odd)'), `"${S1(one)}" — ${want ? t('बरोबर', 'true') : t('चूक', 'false')}`] });
    }
    const o1 = R.pick(OE), o2 = R.pick(OE), k1 = R.ri(1, L === 3 ? 3 : 2), k2 = R.ri(L === 1 ? 1 : 2, L === 3 ? 3 : 2);
    const a = o1[4](k1), b = o2[4](k2), d1 = oeTxt(o1, k1), d2 = oeTxt(o2, k2);
    const flip = o => OE.find(x => x[2] === o[2] && x[3] !== o[3]), a2 = flip(o1)[4](k1), b2 = flip(o2)[4](k2);
    const cap = s => s[0].toUpperCase() + s.slice(1);
    if (kind === 'story') {
      if (a * b > 2000 || a < 2 || b < 2) return null;
      const ci = R.ri(0, 2), C = [[['संगीत कवायतीसाठी विद्यार्थी रांगेत उभे आहेत. रांगांची संख्या', 'प्रत्येक रांगेतील विद्यार्थी', 'कवायतीसाठी एकूण किती विद्यार्थी उभे आहेत?'], ['Students stand in rows for a music drill. The number of rows is', 'The number of students in each row is', 'How many students are standing for the drill?']],
        [['बागेत झाडांच्या ओळी लावल्या आहेत. ओळींची संख्या', 'प्रत्येक ओळीतील झाडे', 'बागेत एकूण किती झाडे आहेत?'], ['Trees are planted in rows in a garden. The number of rows is', 'The number of trees in each row is', 'How many trees are there in the garden?']],
        [['सभागृहात खुर्च्यांच्या रांगा आहेत. रांगांची संख्या', 'प्रत्येक रांगेतील खुर्च्या', 'सभागृहात एकूण किती खुर्च्या आहेत?'], ['A hall has rows of chairs. The number of rows is', 'The number of chairs in each row is', 'How many chairs are there in the hall?']]][ci];
      return mk(R, { q: t(`${C[0][0]} ${d1} आहे. ${C[0][1]} ${d2} आहे. ${C[0][2]}`, `${C[1][0]} ${d1}. ${C[1][1]} ${d2}. ${C[1][2]}`), a: a * b, w: [a2 * b, a * b2, a + b, a2 * b2].filter(v => v !== a * b), fmt: nf,
        steps: [`${cap(d1)} = ${a}`, `${cap(d2)} = ${b}`, t(`एकूण = ${a} × ${b} = ${a * b}`, `Total = ${a} × ${b} = ${a * b}`), t('युक्ती: विषम संख्येचा एकक अंक 1, 3, 5, 7, 9; सम संख्येचा 0, 2, 4, 6, 8 — सर्वांत लहान 2-अंकी विषम 11, सर्वांत मोठी 2-अंकी सम 98', 'Trick: an odd number ends in 1, 3, 5, 7, 9; an even number in 0, 2, 4, 6, 8 — the smallest 2-digit odd number is 11, the greatest 2-digit even number is 98')] });
    }
    const sum = R.r() < 0.5, v = sum ? a + b : Math.abs(a - b);
    if (!v) return null;
    return mk(R, { q: t(`${d1} आणि ${d2} ${sum ? 'यांची बेरीज' : 'यांतील फरक'} किती?`, `What is the ${sum ? 'sum' : 'difference'} of ${d1} and ${d2}?`), a: v, w: [sum ? a2 + b : Math.abs(a2 - b), sum ? a + b2 : Math.abs(a - b2), sum ? Math.abs(a - b) : a + b, v + 2].filter(x => x !== v), fmt: nf,
      steps: [`${cap(d1)} = ${a}`, `${cap(d2)} = ${b}`, `${sum ? t('बेरीज', 'Sum') : t('फरक', 'Difference')} = ${v}`, t('युक्ती: आधी दोन्ही संख्या स्वतंत्र लिहा, मग क्रिया करा', 'Trick: first write both numbers separately, then do the operation')] });
  } };
  T.wheels = { name: 'चाके / डोकी-पाय — तीनचाकी-चारचाकी, सायकली-रिक्षा, कोंबड्या-शेळ्या', gen(R, L) {
    L = L || 2;
    const kind = R.pick(L === 3 ? ['known', 'known', 'heads'] : ['known']);
    if (kind === 'known') {
      const V = R.pick([[3, 4, ['तीनचाकी', 'three-wheelers'], ['चारचाकी', 'four-wheelers'], ['एका कंपनीच्या आवारात', 'In a company yard there are']], [2, 3, ['सायकली', 'bicycles'], ['तीनचाकी रिक्षा', 'auto-rickshaws'], ['एका दुकानात', 'In a shop there are']], [2, 4, ['दुचाकी', 'two-wheelers'], ['चारचाकी', 'four-wheelers'], ['एका वाहनतळावर', 'In a parking lot there are']], [3, 4, ['रिक्षा', 'rickshaws'], ['मोटारी', 'cars'], ['एका स्टँडवर', 'At a stand there are']]]);
      const [w1, w2] = V, n1nm = t(...V[2]), n2nm = t(...V[3]), place = t(...V[4]);
      const askFirst = R.r() < 0.5, a = R.ri(L === 1 ? 3 : 8, L === 1 ? 12 : 30), b = R.ri(L === 1 ? 2 : 5, L === 1 ? 10 : 30), tot = a * w1 + b * w2;
      if (!askFirst) return mk(R, { q: t(`${place} ${a} ${n1nm} आणि काही ${n2nm} आहेत. सर्व वाहनांची मिळून एकूण चाके ${tot} आहेत. तर ${n2nm} किती?`, `${place} ${a} ${n1nm} and some ${n2nm}. All the vehicles together have ${tot} wheels. How many ${n2nm} are there?`), a: b, w: [a * w1, tot - a * w1, (tot - a * w1) / w1 | 0, b + 2].filter(v => v !== b),
        steps: [t(`${a} ${n1nm} × ${w1} चाके = ${a * w1}`, `${a} ${n1nm} × ${w1} wheels = ${a * w1}`), t(`उरलेली चाके: ${tot} − ${a * w1} = ${tot - a * w1}`, `Wheels left: ${tot} − ${a * w1} = ${tot - a * w1}`), `${n2nm}: ${tot - a * w1} ÷ ${w2} = ${b}`, t('युक्ती: माहीत असलेल्या वाहनांची चाके आधी वजा करा, मग उरलेल्यांना एका वाहनाच्या चाकांनी भागा', 'Trick: first subtract the wheels of the known vehicles, then divide the rest by the wheels of one vehicle')] });
      return mk(R, { q: t(`${place} ${a} ${n1nm} आणि ${b} ${n2nm} आहेत. तर एकूण चाके किती?`, `${place} ${a} ${n1nm} and ${b} ${n2nm}. How many wheels are there in all?`), a: tot, w: [(a + b) * w1, (a + b) * w2, a * w2 + b * w1, a + b].filter(v => v !== tot),
        steps: [`${a} × ${w1} = ${a * w1}`, `${b} × ${w2} = ${b * w2}`, t(`एकूण ${tot}`, `Total ${tot}`), t('युक्ती: प्रत्येक प्रकाराची चाके वेगळी मोजा आणि मग बेरीज करा', 'Trick: count the wheels of each kind separately, then add')] });
    }
    const H = R.ri(10, 30), g = R.ri(2, H - 2), legs = (H - g) * 2 + g * 4;
    return mk(R, { q: t(`एका शेतात काही कोंबड्या व काही शेळ्या आहेत. त्यांची एकूण डोकी ${H} व एकूण पाय ${legs} आहेत. तर शेळ्या किती?`, `On a farm there are some hens and some goats. Together they have ${H} heads and ${legs} legs. How many goats are there?`), a: g, w: [H - g, legs / 4 | 0, legs - 2 * H, g + 1].filter(v => v !== g),
      steps: [t(`सगळे कोंबड्या मानले तर पाय = ${H} × 2 = ${2 * H}`, `If all were hens, legs = ${H} × 2 = ${2 * H}`), t(`जास्तीचे पाय = ${legs} − ${2 * H} = ${legs - 2 * H}`, `Extra legs = ${legs} − ${2 * H} = ${legs - 2 * H}`), t(`प्रत्येक शेळीला 2 पाय जास्त → ${legs - 2 * H} ÷ 2 = ${g}`, `Each goat has 2 extra legs → ${legs - 2 * H} ÷ 2 = ${g}`), t('युक्ती: आधी सगळ्यांना 2 पाय द्या, उरलेले पाय 2-2 वाटा', 'Trick: first give everyone 2 legs, then share the remaining legs 2 at a time')] });
  } };
  T.whoRight = { name: 'कोण बरोबर लिहिलं? — दिलेल्या अंकांपासून संख्या, चार मुलांची उत्तरे', gen(R, L) {
    L = L || 2;
    const n = L === 1 ? 4 : 5, ds = R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, n - 1).concat([0]);
    const target = R.pick(L === 1 ? ['small', 'big'] : ['small', 'big', 'smallOdd', 'bigEven']);
    const sorted = ds.slice().sort((a, b) => a - b), desc = ds.slice().sort((a, b) => b - a);
    const smallest = (arr) => { const nz = arr.filter(x => x).sort((a, b) => a - b)[0], rest = arr.slice(); rest.splice(rest.indexOf(nz), 1); return [nz, ...rest.sort((a, b) => a - b)]; };
    const best = (pool, pred, cmp) => { let b = null; const go = (pre, left) => { if (!left.length) { if (pre[0] !== 0 && pred(pre)) { const v = +pre.join(''); if (b === null || cmp(v, b)) b = v; } return; } left.forEach((x, i) => go([...pre, x], [...left.slice(0, i), ...left.slice(i + 1)])); }; go([], pool); return b; };
    const any = () => true, odd = p => p[p.length - 1] % 2 === 1, even = p => p[p.length - 1] % 2 === 0, lt = (a, b) => a < b, gt = (a, b) => a > b;
    const ans = target === 'small' ? best(ds, any, lt) : target === 'big' ? best(ds, any, gt) : target === 'smallOdd' ? best(ds, odd, lt) : best(ds, even, gt);
    if (ans === null) return null;
    const lead0 = '0' + sorted.filter(x => x).join(''), bigS = desc.join(''), smallS = smallest(ds).join('');
    const swapLast = s => s.slice(0, -2) + s.slice(-1) + s.slice(-2, -1);
    const wrongs = { small: [lead0, bigS, swapLast(String(ans))], big: [swapLast(String(ans)), smallS, desc.slice().reverse().join('')], smallOdd: [smallS, String(best(ds, any, lt) === ans ? swapLast(String(ans)) : best(ds, any, lt)), lead0], bigEven: [bigS === String(ans) ? swapLast(bigS) : bigS, String(best(ds, odd, gt)), swapLast(String(ans))] }[target];
    const W = [...new Set(wrongs.map(String))].filter(s => s !== String(ans)).slice(0, 3);
    if (W.length < 3) return null;
    const ks = R.shuffle(KIDS).slice(0, 4), kids = ks.map(kidN), vals = R.shuffle([String(ans), ...W]), right = kids[vals.indexOf(String(ans))];
    const what = t({ small: 'लहानात लहान', big: 'मोठ्यात मोठी', smallOdd: 'लहानात लहान विषम', bigEven: 'मोठ्यात मोठी सम' }[target], { small: 'smallest', big: 'greatest', smallOdd: 'smallest odd', bigEven: 'greatest even' }[target]);
    const dl = R.shuffle(ds).join(', ');
    return mk(R, { q: t(`${dl} हे अंक एकदाच वापरून ${n} अंकी ${what} संख्या लिहायची होती. ${kids.map((k, i) => `${k}ने ${vals[i]}`).join(', ')} अशी संख्या लिहिली. तर कोणी बरोबर संख्या लिहिली?`, `Using the digits ${dl} only once, the ${what} ${n}-digit number had to be written. ${kids.map((k, i) => `${k} wrote ${vals[i]}`).join(', ')}. Who wrote the correct number?`), a: right, w: kids.filter(k => k !== right),
      steps: [t(`बरोबर संख्या: ${ans}`, `Correct number: ${ans}`), ...kids.map((k, i) => vals[i] === String(ans) ? `${k} — ${t('बरोबर', 'correct')}` : `${k} — ${vals[i]} ${vals[i][0] === '0' ? t('(सुरुवातीला 0 चालत नाही, ती ' + n + ' अंकी संख्या होत नाही)', `(a number cannot start with 0 — it is not a ${n}-digit number)`) : t('(चूक)', '(wrong)')}`),
        t('युक्ती: लहानात लहान — 0 सोडून सर्वांत लहान अंक पहिल्या जागी, मग 0, मग चढत्या क्रमाने; मोठ्यात मोठी — उतरत्या क्रमाने; विषम/सम साठी आधी एकक स्थानाचा अंक ठरवा', 'Trick: smallest — the smallest digit except 0 first, then 0, then the rest in increasing order; greatest — in decreasing order; for odd/even, first fix the units digit')] });
  } };

  // ═════════════ बुद्धिमत्ता A13–A17 (2026 paper 2: Q33–34, Q55–56, Q51, Q59, Q38) ═════════════
  // A13 🔍 समान आकृती ओळखा — चौकटीत खुणा; पर्यायांत एकच हुबेहूब, बाकीच्यांत एकच छोटा बदल (पर्याय चित्रांत)
  const SLOT = { sqX: [[50, 18], [18, 50], [82, 50], [50, 82]], sqPlus: [[27, 27], [73, 27], [27, 73], [73, 73]], circX: [[50, 22], [22, 50], [78, 50], [50, 78]] };
  const MK = {
    ell: (x, y) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4.5" fill="none" stroke="#111" stroke-width="1.5"/>`,
    sq: (x, y) => `<rect x="${x - 5.5}" y="${y - 5.5}" width="11" height="11" fill="none" stroke="#111" stroke-width="1.5"/>`,
    sqs: (x, y) => `<rect x="${x - 5.5}" y="${y - 5.5}" width="11" height="11" fill="none" stroke="#111" stroke-width="1.5"/><line x1="${x - 5.5}" y1="${y + 5.5}" x2="${x + 5.5}" y2="${y - 5.5}" stroke="#111" stroke-width="1.3"/>`,
    tri: (x, y) => `<polygon points="${x},${y - 6} ${x + 6.5},${y + 5} ${x - 6.5},${y + 5}" fill="none" stroke="#111" stroke-width="1.5"/>`,
    tdn: (x, y) => `<polygon points="${x},${y + 6} ${x + 6.5},${y - 5} ${x - 6.5},${y - 5}" fill="none" stroke="#111" stroke-width="1.5"/>`,
    x: (x, y) => `<path d="M${x - 5},${y - 5} L${x + 5},${y + 5} M${x + 5},${y - 5} L${x - 5},${y + 5}" stroke="#111" stroke-width="1.6"/>`,
    plus: (x, y) => `<path d="M${x - 6},${y} L${x + 6},${y} M${x},${y - 6} L${x},${y + 6}" stroke="#111" stroke-width="1.6"/>`,
    dot: (x, y) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#111"/>`,
    ring: (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#111" stroke-width="1.5"/>`,
    half: (x, y) => `<path d="M${x - 6},${y + 2} A6,6 0 0,1 ${x + 6},${y + 2} Z" fill="#111"/>`,
  };
  const MK_SWAP = { x: 'plus', plus: 'x', tri: 'tdn', tdn: 'tri', sq: 'sqs', sqs: 'sq', dot: 'ring', ring: 'dot', ell: 'ring', half: 'dot' };
  function simFig(f) {   // f = { frame, marks: [slot mark | null] ×4, center: 'ring'|'ringS'|'dot'|null, extra: corner line, noLine }
    let b = `<rect x="2" y="2" width="96" height="96" fill="#fff" stroke="#111" stroke-width="1.8"/>`;
    if (f.frame === 'sqX') { if (f.noLine !== 0) b += `<line x1="2" y1="2" x2="98" y2="98" stroke="#111" stroke-width="1.4"/>`; if (f.noLine !== 1) b += `<line x1="98" y1="2" x2="2" y2="98" stroke="#111" stroke-width="1.4"/>`; }
    if (f.frame === 'sqPlus') { if (f.noLine !== 0) b += `<line x1="50" y1="2" x2="50" y2="98" stroke="#111" stroke-width="1.4"/>`; if (f.noLine !== 1) b += `<line x1="2" y1="50" x2="98" y2="50" stroke="#111" stroke-width="1.4"/>`; }
    if (f.frame === 'circX') { b = `<circle cx="50" cy="50" r="47" fill="#fff" stroke="#111" stroke-width="1.8"/>`; if (f.noLine !== 0) b += `<line x1="17" y1="17" x2="83" y2="83" stroke="#111" stroke-width="1.4"/>`; if (f.noLine !== 1) b += `<line x1="83" y1="17" x2="17" y2="83" stroke="#111" stroke-width="1.4"/>`; }
    if (f.center) b += `<circle cx="50" cy="50" r="8" fill="${f.center === 'dot' ? '#111' : '#fff'}" stroke="#111" stroke-width="1.5"/>` + (f.center === 'ringS' ? `<line x1="44" y1="56" x2="56" y2="44" stroke="#111" stroke-width="1.3"/>` : '');
    f.marks.forEach((m, i) => { if (m) b += MK[m](...SLOT[f.frame][i]); });
    if (f.extra) b += f.frame === 'circX' ? `<line x1="24" y1="34" x2="34" y2="24" stroke="#111" stroke-width="1.4"/>` : `<line x1="6" y1="20" x2="20" y2="6" stroke="#111" stroke-width="1.4"/>`;
    return b;
  }
  T.sameFig = { name: 'समान आकृती ओळखा — एकच पर्याय हुबेहूब (पर्याय चित्रांत)', gen(R, L) {
    L = L || 2;
    const frame = R.pick(['sqX', 'sqPlus', 'circX']), pool = R.shuffle(Object.keys(MK)), nm = L === 1 ? 3 : 4;
    const marks = [...pool.slice(0, nm), ...Array(4 - nm).fill(null)]; const ms = R.shuffle(marks);
    const base = { frame, marks: ms, center: L === 1 ? null : R.pick(['ring', 'ring', 'dot']), extra: false, noLine: -1 };
    const filled = ms.map((m, i) => m ? i : -1).filter(i => i >= 0);
    const V = {
      mark: () => { const i = R.pick(filled.filter(j => MK_SWAP[ms[j]])); if (i === undefined) return null; const m = ms.slice(); m[i] = MK_SWAP[ms[i]]; return [{ ...base, marks: m }, t('एका खुणेचा आकार बदललेला', 'one mark has a different shape')]; },
      move: () => { const [i, j] = R.shuffle(filled).slice(0, 2); const m = ms.slice(); [m[i], m[j]] = [m[j], m[i]]; return [{ ...base, marks: m }, t('दोन खुणांच्या जागा बदललेल्या', 'two marks have changed places')]; },
      line: () => [{ ...base, extra: true }, t('कोपऱ्यात जास्तीची रेषा', 'an extra line in a corner')],
      gone: () => { const i = R.pick(filled); const m = ms.slice(); m[i] = null; return [{ ...base, marks: m }, t('एक खूण गायब', 'one mark is missing')]; },
      center: () => base.center ? [{ ...base, center: base.center === 'ring' ? 'ringS' : 'ring' }, t('मधल्या वर्तुळात बदल', 'the middle circle is changed')] : null,
      noline: () => [{ ...base, noLine: R.ri(0, 1) }, t('एक रेषा नाही', 'one line is missing')],
    };
    const picks = R.shuffle(Object.keys(V)).map(k => V[k]()).filter(Boolean).slice(0, 3);
    if (picks.length < 3) return null;
    const map = {}, ok = putPic(map, t('हुबेहूब तीच आकृती', 'exactly the same figure'), svg(100, 100, simFig(base)));
    const wr = picks.map(([f, d]) => putPic(map, d, svg(100, 100, simFig(f))));
    return figOpts(mk(R, { q: t('प्रश्नआकृतीसारखी हुबेहूब आकृती पर्यायांतून निवडा.', 'Find the figure exactly the same as the question figure from the options.'), fig: svg(100, 100, simFig(base)), a: ok, w: wr,
      steps: [t('युक्ती: एकेक भाग क्रमाने तपासा — आधी चौकटीतील रेषा, मग मधले वर्तुळ, मग प्रत्येक कोपऱ्यातील खूण व तिची जागा', 'Trick: check one part at a time — first the lines of the frame, then the middle circle, then each mark and its place'), t(`बाकीच्या पर्यायांत: ${picks.map(p => p[1]).join('; ')}`, `In the other options: ${picks.map(p => p[1]).join('; ')}`)] }), map);
  } };

  // A14 🔣 चिन्ह-तक्ता संकेत: अक्षर ↔ चिन्ह (पेपरमध्ये तक्ता + 2 प्रश्न)
  const SYMS = ['○', '●', '△', '▲', '□', '■', '◇', '◆', '☆', '★', '♡', '×', '+', '↓', '↑'];
  // [कोडे, शब्द] — मात्रा नसलेले शब्द
  const RIDDLE = [['पाण्यात उगवणारे सुंदर फूल', 'कमल'], ['पाण्यात राहणारा मोठ्या जबड्याचा प्राणी', 'मगर'], ['वाऱ्याचे दुसरे नाव', 'पवन'], ['डोळ्यांचे दुसरे नाव', 'नयन'], ['पाण्यात पोहणारा पक्षी', 'बदक'],
    ['गाई-म्हशी खातात ते हिरवे', 'गवत'], ['देवाचे गाणे', 'भजन'], ['मोठे गाव', 'नगर'], ['आपण राहतो ते', 'घर'], ['पिण्याचे पाणी', 'जल'], ['झाडाला लागणारे', 'फळ'], ['जंगलाचे दुसरे नाव', 'वन'], ['घोडे जोडलेले जुन्या काळचे वाहन', 'रथ'], ['पैसा-संपत्ती', 'धन'], ['पाणी भरायचे तांब्याचे भांडे', 'कलश'], ['उन्हाळ्यातले थंड गोड पेय', 'सरबत'],
    // मात्रा असलेले (2026 paper Q55–56: हरणाचे पिल्लू = पाडस — काना, वेलांटी, उकार, अनुस्वार यांनाही तक्त्यात स्वतःचे चिन्ह)
    ['हरणाचे पिल्लू', 'पाडस'], ['गायीचे पिल्लू', 'वासरू'], ['शेळीचे पिल्लू', 'करडू'], ['घोड्याचे पिल्लू', 'शिंगरू'], ['गोड खाऊकडे रांगेने जाणारा लहान कीटक', 'मुंगी'], ['झाडावर उड्या मारणारा प्राणी', 'माकड'], ['शांततेचे प्रतीक असलेला पक्षी', 'कबूतर'], ['दोऱ्याने हवेत उडवायचा कागदी खेळ', 'पतंग']];
  // English medium: its own riddles and letters (a code table is about the letters of that language)
  const RIDDLE_EN = [['the young one of a sheep', 'LAMB'], ['the young one of a cow', 'CALF'], ['the young one of a horse', 'FOAL'], ['the young one of a lion', 'CUB'], ['the young one of a deer', 'FAWN'], ['the home of a bird', 'NEST'], ['the home of a lion', 'DEN'], ['the home of bees', 'HIVE'],
    ['a black bird that says caw', 'CROW'], ['it lives in water and has fins', 'FISH'], ['it twinkles in the night sky', 'STAR'], ['a bird that swims and quacks', 'DUCK'], ['it jumps and croaks', 'FROG'], ['the white drink we get from a cow', 'MILK'], ['it carries people on water', 'BOAT'], ['we write with it', 'PEN'],
    ['the young one of a dog', 'PUP'], ['the young one of a cat', 'KITTEN'], ['the young one of a goat', 'KID'], ['the home of a horse', 'STABLE'], ['it gives us light in the day', 'SUN'], ['we see with them', 'EYES'], ['the king of fruits', 'MANGO'], ['the animal with a trunk', 'ELEPHANT']];
  // one unit = one character: a letter or a matra sign (ा ि ी ु ू ं) — the paper gives every matra its own sign
  const splitAk = w => [...w];
  const MATRA = ['ा', 'ि', 'ी', 'ु', 'ू', 'ं'], isM = c => MATRA.includes(c), showU = c => isM(c) ? '◌' + c : c;
  T.symTable = { name: 'चिन्ह-तक्ता सांकेतिक भाषा — अक्षर ↔ चिन्ह, कोडे-शब्द (2 प्रश्न)', gen(R, L) {
    L = L || 2;
    const EN = S.lang === 'en', RID = EN ? RIDDLE_EN : RIDDLE;
    const [rid, word] = R.pick(RID), letters = [...new Set(splitAk(word))];
    const extraPool = R.shuffle((EN ? [...'ABCDEFGHIKLMNOPRSTUW'] : ['क', 'म', 'ल', 'ग', 'र', 'प', 'व', 'न', 'य', 'ब', 'द', 'त', 'भ', 'ज', 'घ', 'फ', 'ळ', 'थ', 'ध', 'श', 'स']).filter(c => !letters.includes(c)));
    // a word with matras: the table carries काना, वेलांटी, उकार, अनुस्वार as in the paper (and is a little wider)
    const mt = letters.some(isM) ? ['ा', 'ि', 'ू', 'ं'].filter(c => !letters.includes(c)) : [], size = (L === 1 ? 7 : 9) + (mt.length ? 2 : 0);
    const tab = [...letters, ...mt, ...extraPool.filter(c => !isM(c) && !mt.includes(c)).slice(0, Math.max(0, size - letters.length - mt.length))];
    const order = R.shuffle(tab), sym = R.shuffle(SYMS).slice(0, order.length), code = {}; order.forEach((c, i) => { code[c] = sym[i]; });
    const enc = w => splitAk(w).map(c => code[c]).join(' ');   
    const fig = svg(order.length * 36 + 4, 74, order.map((c, i) => `<rect x="${2 + i * 36}" y="2" width="36" height="34" fill="#f5f5f5" stroke="#111"/><rect x="${2 + i * 36}" y="36" width="36" height="34" fill="#fff" stroke="#111"/><text x="${20 + i * 36}" y="26" font-size="18" text-anchor="middle" ${EN ? 'font-family="Arial"' : FONT}>${showU(c)}</text><text x="${20 + i * 36}" y="61" font-size="19" text-anchor="middle" font-family="Segoe UI Symbol, Noto Sans Symbols 2, DejaVu Sans, Arial">${sym[i]}</text>`).join(''));
    const right = enc(word), w2 = right.split(' ');
    const sw = w2.length > 1 ? [w2[1], w2[0], ...w2.slice(2)].join(' ') : null, rev = w2.slice().reverse().join(' ');
    const oneOff = () => { const i = R.ri(0, w2.length - 1), o = w2.slice(); o[i] = R.pick(sym.filter(s => s !== w2[i])); return o.join(' '); };
    // other words writable with the table's letters (for the reverse question)
    const canW = RID.map(r => r[1]).filter(w => w !== word && splitAk(w).every(c => code[c]));
    const other = R.pick(RID.filter(r => r[1] !== word && splitAk(r[1]).every(c => code[c]))) || null;
    const Q = {
      toCode: () => mk(R, { q: t(`"${rid}" — हा शब्द तक्त्यातील चिन्हांत कसा लिहाल?`, `How will you write "${rid}" in the signs of the table?`), a: right, w: [sw, rev, oneOff(), oneOff()].filter(Boolean),
        steps: [t(`शब्द: ${word}`, `Word: ${word}`), ...splitAk(word).map(c => `${showU(c)} → ${code[c]}`), `= ${right}`, t('युक्ती: आधी कोड्याचा शब्द ओळखा, मग प्रत्येक अक्षराखालचे चिन्ह क्रमाने लिहा', 'Trick: first find the word of the riddle, then write the sign under each letter in order')] }),
      toWord: () => { const tw = other ? other[1] : word, tc = enc(tw), dec = s => s.split(' ').map(x => order[sym.indexOf(x)]).join('');
        const ws = [...canW.filter(w => w !== tw), ...[1, 2, 3].map(() => { const o = splitAk(tw); const i = R.ri(0, o.length - 1); o[i] = R.pick(tab.filter(c => c !== o[i] && isM(c) === isM(o[i]))); return o.join(''); })];   // a letter for a letter, a matra for a matra
        return mk(R, { q: t(`"${tc}" या चिन्हांनी कोणता शब्द दर्शवला आहे?`, `Which word do the signs "${tc}" stand for?`), a: tw, w: R.shuffle([...new Set(ws)]).filter(w => w !== tw), steps: [...tc.split(' ').map(x => `${x} → ${showU(order[sym.indexOf(x)])}`), `= ${dec(tc)}`, t('युक्ती: प्रत्येक चिन्हाच्या वरचे अक्षर तक्त्यातून वाचा', 'Trick: read the letter above each sign in the table')] }); },
    };
    return pairUp(R, fig, Q, [['toCode', 'toWord']], '🔣');
  } };

  // A15 🔢 अंकांची सांकेतिक भाषा: 625 = 32, 234 = 11, 941 = 13 → 387 = ?  (नियम: पहिला × शेवटचा + मधला)
  const DRULE = [
    [['पहिला × शेवटचा + मधला', 'first × last + middle'], (a, b, c) => a * c + b], [['तिन्ही अंकांची बेरीज', 'sum of the three digits'], (a, b, c) => a + b + c], [['पहिला × मधला + शेवटचा', 'first × middle + last'], (a, b, c) => a * b + c],
    [['पहिला + मधला × शेवटचा', 'first + middle × last'], (a, b, c) => a + b * c], [['(पहिला + शेवटचा) × मधला', '(first + last) × middle'], (a, b, c) => (a + c) * b], [['तिन्ही अंकांची बेरीज × 2', 'sum of the three digits × 2'], (a, b, c) => 2 * (a + b + c)],
    [['पहिला × मधला − शेवटचा', 'first × middle − last'], (a, b, c) => a * b - c], [['मधला × शेवटचा − पहिला', 'middle × last − first'], (a, b, c) => b * c - a],
  ];
  T.digitCode = { name: 'अंकांची सांकेतिक भाषा — 625 = 32 सारखे नियम', gen(R, L) {
    L = L || 2;
    const rules = L === 1 ? DRULE.slice(0, 3) : DRULE, ri = R.ri(0, rules.length - 1), [txt, f] = rules[ri];
    const num = () => [R.ri(1, 9), R.ri(1, 9), R.ri(1, 9)];
    const ex = [num(), num(), num()], ask = num();
    if (ex.some(d => f(...d) < 0) || f(...ask) < 0) return null;
    // the examples must rule out every other rule in the list
    if (DRULE.some(([, g], j) => j !== ri && ex.every(d => g(...d) === f(...d)))) return null;
    const A = f(...ask), w = DRULE.filter((_, j) => j !== ri).map(([, g]) => g(...ask)).filter(v => v >= 0 && v !== A);
    const s = d => d.join('');
    const exS = ex.map(d => `${s(d)} = ${f(...d)}`).join(', ');
    return mk(R, { q: t(`एका सांकेतिक भाषेत ${exS} असे लिहितात, तर त्याच भाषेत ${s(ask)} = ?`, `In a certain code language ${exS}. In the same code, ${s(ask)} = ?`), a: A, w: [...new Set(w)].slice(0, 3).concat([A + 1, A + 2]),
      steps: [t(`नियम: ${txt[0]}`, `Rule: ${txt[1]}`), ...ex.map(d => `${s(d)} → ${f(...d)}`), `${s(ask)} → ${A}`, t('युक्ती: पहिल्या उदाहरणावर बेरीज, गुणाकार, पहिला × शेवटचा असे नियम लावून पाहा; जो नियम तिन्ही उदाहरणांना लागू पडतो तोच घ्या', 'Trick: try rules like the sum, the product, first × last on the first example; take the rule that fits all three examples')] });
  } };

  // A16 📝 कवितेतील शब्द मोजणी (आपल्या स्वतःच्या छोट्या कविता)
  const POEMS = [
    ['सकाळ झाली उठा उठा', 'पक्षी गाती गोड गाणी', 'आई देते दूध भाकरी', 'चला शाळेत जाऊ आपण'],
    ['पाऊस आला धो धो धो', 'झाडे झाली हिरवीगार', 'शेतकरी दादा हसला', 'मातीला आला सुगंध फार'],
    ['माझी शाळा छान छान', 'बाई शिकवती गोड गाणी', 'मित्र मैत्रिणी खेळ खेळू', 'अभ्यास करू मन लावूनी'],
    ['चिऊताई चिऊताई दार उघड', 'बाहेर पडला मोठा पाऊस', 'घरट्यात बसली तुझी पिल्ले', 'दाणे आणले खाऊ घाल'],
    ['आभाळात चमकले तारे', 'चांदोबा आला हसत हसत', 'आजी सांगते छान गोष्टी', 'झोप आली डोळ्यांत भरत'],
    ['बागेत फुलले लाल गुलाब', 'फुलपाखरे आली रंगीत', 'मधमाशी गाते गुणगुण', 'सारे जग दिसते सुंदर'],
    ['नदीकाठी माझे गाव', 'गावात आहे मोठे देऊळ', 'देवळात वाजते घंटा', 'सगळे जमती रोज सकाळ'],
    ['झाडे लावू झाडे जगवू', 'पाणी वाचवू थेंब थेंब', 'स्वच्छ ठेवू आपले घर', 'आनंदी राहू आपण सगळे'],
  ];
  // अक्षरे मोजणे: व्यंजन + (्‌ + व्यंजन)… + मात्रा = एक अक्षर; स्वतंत्र स्वर = एक अक्षर
  const isCons = c => /[क-हक़-य़ळ]/.test(c), isVow = c => /[ऄ-औॠॡॲ]/.test(c);
  function akCount(w) { let n = 0; const a = [...w]; for (let i = 0; i < a.length; i++) { if (isVow(a[i])) n++; else if (isCons(a[i]) && a[i - 1] !== '्') n++; } return n; }
  // English medium: our own short English poems; letters are counted (paper Q59 "How many 4 letter words")
  const POEMS_EN = [
    ['The sun comes up, the birds all sing,', 'I wash my face and start the day,', 'My mother gives me milk and bread,', 'Then off to school I go to play.'],
    ['Rain, rain, falling on the ground,', 'Green trees dancing all around,', 'The farmer smiles to see the rain,', 'His fields will grow their food again.'],
    ['My school is big, my school is fine,', 'We sit and learn in a neat line,', 'We read and write and sing a song,', 'We help our friends the whole day long.'],
    ['Little sparrow at my door,', 'Rain is falling more and more,', 'Your babies wait inside the nest,', 'Come inside and take a rest.'],
    ['Stars are shining in the sky,', 'The moon is smiling up so high,', 'Grandma tells a story sweet,', 'Then I sleep from head to feet.'],
    ['Red roses bloom in the garden green,', 'The prettiest flowers I have seen,', 'The busy bee is humming low,', 'The world is lovely, row by row.'],
    ['Our village sits beside the river,', 'The temple bell rings every morning,', 'People meet and talk together,', 'Children laugh and play all day.'],
    ['Plant a tree and help it grow,', 'Save the water, drop by drop,', 'Keep our homes and streets so clean,', 'Happy people, happy scene.'],
  ];
  function poemEn(R, L) {
    const P = R.pick(POEMS_EN), words = P.join(' ').replace(/[^A-Za-z ]/g, ' ').split(/\s+/).filter(Boolean), lw = words.map(w => w.toLowerCase());
    const fig = svg(330, P.length * 26 + 14, P.map((l, i) => `<text x="14" y="${26 + i * 26}" font-size="16" font-family="Georgia, Times New Roman, serif">${l}</text>`).join(''));
    const kind = R.pick(L === 1 ? ['len', 'start'] : ['len', 'start', 'repeat', 'longest']);
    if (kind === 'len') { const k = R.pick([3, 4, 5].filter(k => words.some(w => w.length === k))), list = words.filter(w => w.length === k), c = list.length;
      return mk(R, { fig, q: `How many ${k}-letter words are there in the poem given below? (count a repeated word again)`, a: c, w: [c + 1, c - 1, c + 2, words.length], fmt: String,
        steps: [`${k}-letter words: ${list.join(', ')}`, `Total ${c}`, 'Trick: go line by line and count the letters of every word; commas and full stops are not letters'] }); }
    if (kind === 'start') { const ch = R.pick([...new Set(lw.map(w => w[0]))]), list = words.filter(w => w[0].toLowerCase() === ch), c = list.length;
      return mk(R, { fig, q: `How many words in the poem below begin with the letter "${ch.toUpperCase()}"?`, a: c, w: [c + 1, c + 2, c - 1, lw.filter(w => w.includes(ch)).length], fmt: String,
        steps: [`Words beginning with "${ch.toUpperCase()}": ${list.join(', ')}`, `Total ${c}`, 'Trick: look only at the first letter of every word, capital or small'] }); }
    if (kind === 'repeat') { const cnt = {}; lw.forEach(w => { cnt[w] = (cnt[w] || 0) + 1; }); const rep = Object.keys(cnt).filter(w => cnt[w] > 1);
      if (!rep.length) return null; const w0 = R.pick(rep);
      return mk(R, { fig, q: `How many times does the word "${w0}" appear in the poem below?`, a: cnt[w0], w: [cnt[w0] + 1, cnt[w0] - 1, cnt[w0] + 2, 1], fmt: String, steps: [`"${w0}" — ${cnt[w0]} times`, 'Trick: keep a finger on each line and count'] }); }
    const mx = Math.max(...words.map(w => w.length)), longest = [...new Set(words.filter(w => w.length === mx))];
    if (longest.length !== 1) return null;
    return mk(R, { fig, q: 'Which word in the poem below has the most letters?', a: longest[0], w: R.shuffle([...new Set(words.filter(w => w.length < mx && w.length >= mx - 2))]).slice(0, 3),
      steps: [`"${longest[0]}" — ${mx} letters`, 'Trick: count the letters of the long-looking words first'] });
  }
  T.poemCount = { name: 'कवितेतील शब्द मोजणी — 3 अक्षरी शब्द किती, ठरावीक अक्षराने सुरू होणारे, शब्द किती वेळा', gen(R, L) {
    L = L || 2;
    if (S.lang === 'en') return poemEn(R, L);
    const P = R.pick(POEMS), words = P.join(' ').split(/\s+/).filter(Boolean), fig = svg(300, P.length * 26 + 14, P.map((l, i) => `<text x="14" y="${26 + i * 26}" font-size="17" ${FONT}>${l}</text>`).join(''));
    const kind = R.pick(L === 1 ? ['len', 'start'] : ['len', 'start', 'repeat', 'longest']);
    if (kind === 'len') { const k = R.pick([2, 3, 4].filter(k => words.some(w => akCount(w) === k))), c = words.filter(w => akCount(w) === k).length;
      return mk(R, { fig, q: `खालील कवितेत ${k} अक्षरी शब्द किती आहेत? (पुन्हा आलेला शब्द पुन्हा मोजा)`, a: c, w: [c + 1, c - 1, c + 2, words.length], fmt: String,
        steps: [`${k} अक्षरी शब्द: ${words.filter(w => akCount(w) === k).join(', ')}`, `एकूण ${c}`, 'युक्ती: जोडाक्षर एकच अक्षर (उदा. "पक्षी" = प + क्षी = 2 अक्षरे); मात्रा, अनुस्वार वेगळे मोजू नका'] }); }
    if (kind === 'start') { const fa = w => { const a = [...w]; let j = 1; while (j < a.length && !(isVow(a[j]) || (isCons(a[j]) && a[j - 1] !== '्'))) j++; return a.slice(0, j).join(''); };
      const firsts = [...new Set(words.map(fa))], ch = R.pick(firsts), c = words.filter(w => fa(w) === ch).length;
      return mk(R, { fig, q: `खालील कवितेत "${ch}" या अक्षराने सुरू होणारे शब्द किती आहेत?`, a: c, w: [c + 1, c + 2, c - 1, words.filter(w => w.includes(ch)).length], fmt: String,
        steps: [`"${ch}" ने सुरू होणारे: ${words.filter(w => fa(w) === ch).join(', ')}`, `एकूण ${c}`, 'युक्ती: ओळीने ओळ, फक्त प्रत्येक शब्दाचे पहिले अक्षर पाहा'] }); }
    if (kind === 'repeat') { const cnt = {}; words.forEach(w => { cnt[w] = (cnt[w] || 0) + 1; }); const rep = Object.keys(cnt).filter(w => cnt[w] > 1);
      if (!rep.length) return null; const w0 = R.pick(rep);
      return mk(R, { fig, q: `खालील कवितेत "${w0}" हा शब्द किती वेळा आला आहे?`, a: cnt[w0], w: [cnt[w0] + 1, cnt[w0] - 1, cnt[w0] + 2, 1], fmt: String, steps: [`"${w0}" — ${cnt[w0]} वेळा`, 'युक्ती: बोट ठेवून ओळीने ओळ मोजा'] }); }
    const lens = words.map(akCount), mx = Math.max(...lens), longest = [...new Set(words.filter(w => akCount(w) === mx))];
    if (longest.length !== 1) return null;
    return mk(R, { fig, q: 'खालील कवितेतील सर्वांत जास्त अक्षरे असलेला शब्द कोणता?', a: longest[0], w: R.shuffle([...new Set(words.filter(w => akCount(w) < mx && akCount(w) >= mx - 2))]).slice(0, 3),
      steps: [`"${longest[0]}" — ${mx} अक्षरे`, 'युक्ती: जोडाक्षर एकच अक्षर, मात्रा वेगळी मोजत नाहीत'] });
  } };

  // A17 ●♡☆○ चिन्ह मालिका: दर पायरीत चिन्हे एका जागेने फिरतात / अदलाबदल होते
  T.symSeries = { name: 'चिन्ह मालिका — ●♡☆○, ○●♡☆, … पुढचे पद', gen(R, L) {
    L = L || 2;
    const n = L === 1 ? 3 : 4, s = R.shuffle(['●', '♡', '☆', '○', '□', '△', '◇', '■']).slice(0, n);
    const rules = { right: x => [x[x.length - 1], ...x.slice(0, -1)], left: x => [...x.slice(1), x[0]], swap: x => x.length === 4 ? [x[1], x[0], x[3], x[2]] : [x[1], x[0], x[2]], rev: x => x.slice().reverse() };
    const rk = R.pick(L === 1 ? ['right', 'left'] : ['right', 'left', 'right', 'swapRight']);
    const step = rk === 'swapRight' ? (x, i) => (i % 2 ? rules.right(x) : rules.swap(x)) : (x) => rules[rk](x);
    const seq = [s]; for (let i = 0; i < 3; i++) seq.push(step(seq[i], i));
    const ans = seq[3].join(''), J = x => x.join('');
    const wr = [J(rules.left(seq[2])), J(rules.right(seq[2])), J(rules.rev(seq[2])), J(rules.swap(seq[2])), J(seq[1]), J(rules.right(seq[3]))].filter(v => v !== ans);
    const say = t({ right: 'प्रत्येक पायरीत शेवटचे चिन्ह पुढे (पहिल्या जागी) येते', left: 'प्रत्येक पायरीत पहिले चिन्ह शेवटी जाते', swapRight: 'एकदा लगतच्या जोड्यांची अदलाबदल, एकदा शेवटचे चिन्ह पुढे' }[rk], { right: 'at every step the last sign comes to the front', left: 'at every step the first sign goes to the end', swapRight: 'once the neighbouring pairs swap, once the last sign comes to the front' }[rk]);
    const ser = `${seq.slice(0, 3).map(J).join(' ,  ')} ,  ?`;
    return mk(R, { q: t(`खालील मालिकेत "?" च्या जागी काय येईल?  ${ser}`, `What comes in place of "?" in the series below?  ${ser}`), a: ans, w: [...new Set(wr)],
      steps: [t(`नियम: ${say}`, `Rule: ${say}`), `${J(seq[2])} → ${ans}`, t(`युक्ती: एकाच चिन्हाचा (उदा. ${s[0]}) प्रवास पाहा — तो दर पायरीत कुठे जातो`, `Trick: follow one sign (e.g. ${s[0]}) — see where it moves at every step`)] });
  } };

  // ═════════════ B1 (2026 paper Q36, 39, 42, 46, 54, 56, 74): 📝 शाब्दिक उदाहरणे — बेरीज, वजाबाकी, "किती जास्त", गुणाकार-वजाबाकी, सुटे पैसे ═════════════
  const rsx = v => t(`₹${nf(v)}`, `Rs. ${nf(v)}/-`);
  T.wordStory = { name: 'शाब्दिक उदाहरणे — बेरीज, वजाबाकी, किती जास्त, गुणाकार-वजाबाकी, सुटे पैसे', gen(R, L) {
    L = L || 2;
    const k = R.pick(L === 1 ? ['add', 'more', 'diff', 'mulAdd'] : L === 2 ? ['add', 'more', 'diff', 'mulAdd', 'mulSub', 'change', 'perKg'] : ['mulSub', 'change', 'perKg', 'mulSub', 'more']);
    const kid = R.pick(KIDS), nm = kidN(kid), big = () => L === 1 ? R.ri(1200, 8999) : R.ri(10000, 49999);
    const trick = t('युक्ती: आधी "एकूण / जास्त / फरक / उरले" हा शब्द शोधा — तोच क्रिया सांगतो; मग एकक स्थानापासून हातचा नीट घ्या', 'Trick: first find the key word — in all / more / difference / left — it tells the operation; then carry carefully from the units place');
    if (k === 'add') {
      const a = big(), b = big(), s = a + b, P = R.pick([['विज्ञान केंद्राला', 'the Science Centre'], ['प्राणिसंग्रहालयाला', 'the zoo'], ['वस्तुसंग्रहालयाला', 'the museum'], ['किल्ल्याला', 'the fort']]), [m1, m2] = R.pick([[['जुलै', 'July'], ['ऑगस्ट', 'August']], [['जानेवारी', 'January'], ['फेब्रुवारी', 'February']], [['ऑक्टोबर', 'October'], ['नोव्हेंबर', 'November']]]);
      return mk(R, { q: t(`${m1[0]} महिन्यात ${nf(a)} विद्यार्थ्यांनी ${P[0]} भेट दिली, तर ${m2[0]} महिन्यात ${nf(b)} विद्यार्थ्यांनी भेट दिली. दोन महिन्यांत एकूण किती विद्यार्थ्यांनी भेट दिली?`, `In ${m1[1]}, ${nf(a)} students visited ${P[1]}. In ${m2[1]}, ${nf(b)} students visited ${P[1]}. How many students, in all, visited ${P[1]} in the two months?`), a: s, fmt: nf, w: [s - 100, s + 1000, s - 10, Math.abs(a - b)], step: 10,
        steps: [`${nf(a)} + ${nf(b)} = ${nf(s)}`, trick] });
    }
    if (k === 'more') {
      const a = big(), d = L === 1 ? R.ri(300, 2999) : R.ri(1000, 9999), s = a + d, P = R.pick([[['आसाममध्ये', 'आसामपेक्षा', 'Assam'], ['मेघालयात', 'Meghalaya'], ['हत्ती', 'elephants']], [['पहिल्या गावात', 'पहिल्या गावापेक्षा', 'the first village'], ['दुसऱ्या गावात', 'the second village'], ['झाडे', 'trees']], [['शाळा अ मध्ये', 'शाळा अ पेक्षा', 'school A'], ['शाळा ब मध्ये', 'school B'], ['पुस्तके', 'books']]]);
      return mk(R, { q: t(`${P[0][0]} ${nf(a)} ${P[2][0]} आहेत. ${P[1][0]} ${P[0][1]} ${nf(d)} ${P[2][0]} जास्त आहेत. तर ${P[1][0]} किती ${P[2][0]} आहेत?`, `There are ${nf(a)} ${P[2][1]} in ${P[0][2]}. ${cap1(P[1][1])} has ${nf(d)} more ${P[2][1]} than ${P[0][2]}. How many ${P[2][1]} are there in ${P[1][1]}?`),
        a: s, fmt: nf, w: [a - d, s + 1000, s - 10, s + 100], step: 10, steps: [t(`"जास्त" → बेरीज: ${nf(a)} + ${nf(d)} = ${nf(s)}`, `"more" → add: ${nf(a)} + ${nf(d)} = ${nf(s)}`), trick] });
    }
    if (k === 'diff') {
      const hi = L === 1 ? R.ri(3000, 9999) : R.ri(10000, 19999), lo = R.ri(1000, 2999), d = hi - lo;
      return mk(R, { q: t(`प्रवासासाठी ${nm}ने विमान व रेल्वे असे दोन पर्याय पाहिले. विमानाचे तिकीट ${rsx(hi)} आणि रेल्वेचे तिकीट ${rsx(lo)} आहे. विमानाचे तिकीट रेल्वेच्या तिकिटापेक्षा किती जास्त आहे?`, `For travel, ${nm} thought of two options, Airways and Railways. The air ticket fare was ${rsx(hi)} and the rail ticket fare was ${rsx(lo)}. By how much is the air ticket fare more than the rail ticket fare?`),
        a: d, fmt: rsx, w: [hi + lo, d + 100, d - 10, d + 110], step: 10, steps: [t(`"किती जास्त" → वजाबाकी: ${nf(hi)} − ${nf(lo)} = ${nf(d)}`, `"how much more" → subtract: ${nf(hi)} − ${nf(lo)} = ${nf(d)}`), trick] });
    }
    if (k === 'mulAdd') {
      const b = R.ri(L === 1 ? 6 : 12, L === 1 ? 12 : 25), e = R.ri(10, 24), r = R.ri(1, e - 1), N = b * e + r;
      return mk(R, { q: t(`${nm}ने ${b} पेट्यांत प्रत्येकी ${e} आंबे भरले. ${his(kid, 'त्याच्याकडे', 'तिच्याकडे')} ${r} आंबे उरले. तर ${his(kid, 'त्याच्याकडे', 'तिच्याकडे')} एकूण किती आंबे होते?`, `${nm} filled ${b} boxes with ${e} mangoes in each box. ${r} mangoes remained with ${gp(kid, 'him', 'her')}. How many mangoes did ${nm} have?`),
        a: N, w: [b * e, N + r, b * e - r, b + e + r], steps: [`${b} × ${e} = ${b * e}`, `${b * e} + ${r} = ${N}`, t('युक्ती: भरलेले = पेट्या × प्रत्येकी; उरलेले नेहमी मिळवायचे', 'Trick: filled = boxes × each; always add what remained')] });
    }
    if (k === 'mulSub') {
      const n = R.ri(25, 45), p = R.ri(30, 90) * 5, tot = n * p, dep = R.ri(Math.floor(tot / 2000), Math.floor(tot / 1000) - 1) * 1000;
      if (dep <= 0) return null;
      return mk(R, { q: t(`शाळेच्या सहलीसाठी ${n} विद्यार्थ्यांनी प्रत्येकी ${rsx(p)} दिले. त्यातून ${rsx(dep)} एस.टी. महामंडळाकडे भरले. तर इतर खर्चासाठी किती रक्कम उरली?`, `For a school picnic, ${n} students paid ${rsx(p)} each. ${rsx(dep)} were deposited at the State Transport Board. What is the balance amount for other expenses?`),
        a: tot - dep, fmt: rsx, w: [tot + dep, tot - dep + 100, tot - dep - 100, tot], step: 10, steps: [t(`जमा = ${n} × ${p} = ${nf(tot)}`, `Collected = ${n} × ${p} = ${nf(tot)}`), t(`उरले = ${nf(tot)} − ${nf(dep)} = ${nf(tot - dep)}`, `Balance = ${nf(tot)} − ${nf(dep)} = ${nf(tot - dep)}`), t('युक्ती: आधी गुणाकार करून एकूण रक्कम, मग खर्च वजा', 'Trick: first multiply to get the total, then subtract the expense')] });
    }
    if (k === 'change') {
      const note = R.pick([500, 500, 1000]), c = R.pick([50, 100]), q = R.ri(2, 3), p = R.pick([75, 125, 150, 175, 225, 250].filter(x => x * q < note && (note - x * q) % c === 0));
      if (!p) return null;
      const back = (note - p * q) / c;
      return mk(R, { q: t(`${nm}ने गणित प्रावीण्य परीक्षेची ${q} पुस्तके प्रत्येकी ${rsx(p)} ला घेतली. ${his(kid, 'त्याने', 'तिने')} दुकानदाराला ${rsx(note)} ची नोट दिली. दुकानदाराने ${his(kid, 'त्याला', 'तिला')} ${rsx(c)} च्या काही नोटा परत केल्या. तर किती नोटा परत केल्या?`, `${nm} bought ${q} books for the Ganit Pravinya exam at ${rsx(p)} each. ${cap1(gp(kid, 'he', 'she'))} gave a ${rsx(note)} note to the shopkeeper. He returned some ${rsx(c)} notes. How many ${rsx(c)} notes did the shopkeeper return?`),
        a: back, w: [note - p * q, back + 1, back - 1, (note - p) / c], steps: [t(`खर्च = ${q} × ${p} = ${p * q}`, `Cost = ${q} × ${p} = ${p * q}`), t(`परत = ${note} − ${p * q} = ${note - p * q}`, `Returned = ${note} − ${p * q} = ${note - p * q}`), `${note - p * q} ÷ ${c} = ${back}`, t('युक्ती: खर्च → परत रक्कम → नोटेच्या किमतीने भागा', 'Trick: cost → money returned → divide by the value of the note')] });
    }
    // perKg: earned ₹E by selling flowers at ₹r per kg → kg
    const r = R.pick([40, 50, 60, 80]), kg = R.ri(15, 60) * 10, E = r * kg, sacks = R.pick([8, 10, 16, 20].filter(s => kg % s === 0)) || 10;
    return mk(R, { q: t(`झेंडूच्या फुलांची ${sacks} पोती विकून ${nm}ला ${rsx(E)} मिळाले. 1 कि.ग्रॅ. फुले ${rsx(r)} ला विकली असतील, तर ${his(kid, 'त्याने', 'तिने')} किती कि.ग्रॅ. फुले विकली?`, `${nm} earned ${rsx(E)} by selling ${sacks} sacks of marigold flowers. If 1 kg of flowers was sold for ${rsx(r)}, how many kilograms of flowers were sold?`),
      a: kg, w: [kg / sacks, E / sacks, kg + 10, kg - 10], steps: [`${nf(E)} ÷ ${r} = ${kg}`, t('युक्ती: पोत्यांची संख्या फक्त गोंधळ घालण्यासाठी आहे — एकूण रक्कम ÷ 1 कि.ग्रॅ.चा दर', 'Trick: the number of sacks is only there to confuse you — total money ÷ rate for 1 kg')] });
  } };

  // ═════════════ B1 (2026 paper Q29, 70, 73): 🧃 अपूर्णांकांची शाब्दिक उदाहरणे — अडीच मीटर, अर्धा लीटर, पाव किलो ═════════════
  const qW = (x, uMr, uEn) => { const w = Math.floor(x), p = x - w; return p ? `${fracName(w, p)} ${t(uMr, uEn)}` : t(`${x} ${uMr}`, `${x} ${uEn}`); };
  T.fracStory = { name: 'अपूर्णांकांची शाब्दिक उदाहरणे — कापड, सरबत, द्राक्षांच्या पेट्या', gen(R, L) {
    L = L || 2;
    const k = R.pick(L === 1 ? ['bottle', 'cloth'] : ['cloth', 'bottle', 'boxes']), kid = R.pick(KIDS), nm = kidN(kid);
    if (k === 'cloth') {   // Q29: answer as a decimal, as the paper prints it
      const a = R.ri(1, 3) + 0.5, b = R.ri(1, 2) + 0.5, roll = R.pick([10, 12, 15]), used = a + 2 * b, left = roll - used;
      if (left <= 0) return null;
      const M = v => t(`${v} मीटर`, `${v} metres`);
      return mk(R, { q: t(`${nm}ला कुर्ता शिवण्यासाठी ${fracName(Math.floor(a), 0.5)} मीटर कापड लागते आणि ${his(kid, 'त्याच्या', 'तिच्या')} दोन बहिणींना प्रत्येकी ${fracName(Math.floor(b), 0.5)} मीटर कापड लागते. दुकानदाराने ${roll} मीटरच्या कापडाच्या ताग्यातून तिघींचे कापड कापून दिले. तर ताग्यात किती कापड उरले?`.replace('तिघींचे', kid[2] ? 'तिघींचे' : 'तिघांचे'), `${nm} needs ${fracName(Math.floor(a), 0.5).toLowerCase()} metres of fabric to stitch a kurta and ${gp(kid, 'his', 'her')} two sisters need ${fracName(Math.floor(b), 0.5).toLowerCase()} metres of fabric each. The shopkeeper cut the fabric for the three of them from a roll of ${roll} metres. How much fabric is left in the roll?`),
        a: left, fmt: M, w: [roll - a - b, used, left + 1, left - 1, left + 0.5], steps: [t(`लागलेले = ${a} + ${b} + ${b} = ${used} मीटर`, `Used = ${a} + ${b} + ${b} = ${used} metres`), t(`उरले = ${roll} − ${used} = ${left} मीटर`, `Left = ${roll} − ${used} = ${left} metres`), t('युक्ती: "प्रत्येकी" दिसले की दोघींसाठी दोनदा मोजा; दीड = 1.5, अडीच = 2.5', 'Trick: "each" means count it for both sisters; one and a half = 1.5, two and a half = 2.5')] });
    }
    if (k === 'bottle') {   // Q70: answer in words (दीड लीटर / two and a quarter litres)
      const n = R.ri(2, 4), each = R.pick([0.5, 0.25, 0.75]), extra = R.pick([0.25, 0.5].filter(x => (n * each + x) % 1 !== 0 || L > 1));
      if (!extra) return null;
      const tot = n * each + extra;
      if (tot > 5) return null;
      return mk(R, { q: t(`आईने ${n} बाटल्यांत प्रत्येकी ${partWord(each)} लीटर आवळ्याचे सरबत भरले. ${partWord(extra)} लीटर सरबत उरले. तर आईने एकूण किती लीटर सरबत बनवले होते?`, `Mother filled amla sherbat in ${n} bottles with ${partWord(each)} litre in each bottle. ${cap1(partWord(extra))} litre of sherbat is left. How many litres of sherbat did she make?`),
        a: qW(tot, 'लीटर', 'litres'), w: [qW(n * each, 'लीटर', 'litres'), qW(tot + 0.25, 'लीटर', 'litres'), qW(tot + 0.5, 'लीटर', 'litres'), qW(Math.max(0.25, tot - 0.25), 'लीटर', 'litres'), qW(n + extra, 'लीटर', 'litres')],
        steps: [`${n} × ${each} = ${n * each}`, `${n * each} + ${extra} = ${tot}`, t(`म्हणजे ${qW(tot, 'लीटर', 'litres')}`, `That is ${qW(tot, 'लीटर', 'litres').toLowerCase()}`), t('युक्ती: अर्धा = 0.5, पाव = 0.25, पाऊण = 0.75 — दशांशात बेरीज करून पुन्हा शब्दांत लिहा', 'Trick: a half = 0.5, a quarter = 0.25, three quarters = 0.75 — add as decimals, then write in words again')] });
    }
    // boxes (Q73): T kg; a boxes of ½ kg, b boxes of ¼ kg, the rest in 1 kg boxes
    const b = R.pick([2, 4]), a = b === 4 ? R.pick([2, 4]) : R.pick([1, 3]), used = a * 0.5 + b * 0.25, ones = R.ri(1, 5), T0 = used + ones;   // always a whole number of kg
    if (T0 % 1) return null;
    return mk(R, { q: t(`${nm}ने द्राक्षाच्या बागेतून ${T0} कि.ग्रॅ. द्राक्षे तोडली. ${his(kid, 'त्याने', 'तिने')} ${a} पेट्यांत प्रत्येकी अर्धा कि.ग्रॅ., ${b} पेट्यांत प्रत्येकी पाव कि.ग्रॅ. आणि उरलेली द्राक्षे 1 कि.ग्रॅ.च्या पेट्यांत भरली. तर 1 कि.ग्रॅ.च्या किती पेट्या भरल्या?`, `${nm} plucked ${T0} kg of grapes from a vineyard. ${cap1(gp(kid, 'he', 'she'))} filled ${a} boxes with half a kg each, ${b} boxes with a quarter kg each and the rest in 1 kg boxes. How many 1 kg boxes were filled?`),
      a: ones, w: [T0 - a - b, ones + 1, ones - 1, T0 - a * 0.5], steps: [t(`अर्ध्याच्या पेट्या: ${a} × ½ = ${a * 0.5} कि.ग्रॅ.`, `Half-kg boxes: ${a} × ½ = ${a * 0.5} kg`), t(`पावच्या पेट्या: ${b} × ¼ = ${b * 0.25} कि.ग्रॅ.`, `Quarter-kg boxes: ${b} × ¼ = ${b * 0.25} kg`), t(`उरले = ${T0} − ${used} = ${ones} कि.ग्रॅ. ⇒ ${ones} पेट्या`, `Left = ${T0} − ${used} = ${ones} kg ⇒ ${ones} boxes`), t('युक्ती: दोन अर्धे = 1, चार पाव = 1 — असे जोडून पटकन मोजा', 'Trick: two halves = 1, four quarters = 1 — group them to count fast')] });
  } };

  // ═════════════ B2 (2026 paper P1 Q27, 67 · P2 Q47, 54): 📅 सणांच्या तारखांवरून वार ═════════════
  // [मराठी नाव, English, महिना 0–11, तारीख]
  const FEST = [['स्वातंत्र्य दिन', 'Independence Day', 7, 15], ['प्रजासत्ताक दिन', 'Republic Day', 0, 26], ['महाराष्ट्र दिन', 'Maharashtra Day', 4, 1], ['गांधी जयंती', 'Gandhi Jayanti', 9, 2],
    ['शिक्षक दिन', "Teachers' Day", 8, 5], ['बालदिन', "Children's Day", 10, 14], ['नाताळ', 'Christmas', 11, 25], ['मराठी भाषा गौरव दिन', 'Marathi Bhasha Gaurav Din', 1, 27], ['जागतिक पर्यावरण दिन', 'World Environment Day', 5, 5], ['राष्ट्रीय विज्ञान दिन', 'National Science Day', 1, 28]];
  const MONMR = ['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'], MONEN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const monN = m => t(MONMR[m], MONEN[m]), dayNo = (y, m, d) => Date.UTC(y, m, d) / 864e5, mLen = (y, m) => new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const dateN = (m, d) => t(`${d} ${MONMR[m]}`, `${d} ${MONEN[m]}`), festN = f => t(`${f[0]} (${f[3]} ${MONMR[f[2]]})`, `${f[1]} (${f[3]} ${MONEN[f[2]]})`);
  const WK = n => ((n % 7) + 7) % 7;
  T.festDay = { name: 'सणांच्या तारखांवरून वार — 5 वेळा येणारे वार, दुसरा सण, वाढदिवस', gen(R, L) {
    L = L || 2;
    const kind = R.pick(L === 1 ? ['five', 'other'] : L === 2 ? ['five', 'notFive', 'other'] : ['notFive', 'other', 'birth']);
    const trick = t('युक्ती: 7 दिवसांनी तोच वार येतो — फक्त 7 ने भागून उरलेले दिवस पुढे / मागे मोजा', 'Trick: the same day comes again after 7 days — divide by 7 and count only the remainder forward or back');
    if (kind === 'five' || kind === 'notFive') {
      const f = R.pick(FEST.filter(x => mLen(2025, x[2]) > 28)), w = R.ri(0, 6), n = mLen(2025, f[2]), first = WK(w - (f[3] - 1)), k = n - 28;
      const five = [...Array(k).keys()].map(i => WK(first + i)), set = s => [...Array(k).keys()].map(i => dayN(WK(s + i))).join(', ');
      const st = [t(`${f[3] - 1} दिवस मागे → 1 तारखेला ${dayN(first)}`, `${f[3] - 1} day${f[3] === 2 ? '' : 's'} back → the 1st is a ${dayN(first)}`), t(`${monN(f[2])} मध्ये ${n} दिवस: 28 दिवसांत प्रत्येक वार 4 वेळा, उरलेले ${k} दिवस 1 तारखेपासूनचे वार`, `${monN(f[2])} has ${n} days: in 28 days every day comes 4 times; the other ${k} days are the days from the 1st`), t(`5 वेळा येणारे: ${set(first)}`, `Five times: ${set(first)}`), trick];
      if (kind === 'five') return mk(R, { q: t(`जर ${festN(f)} ${dayN(w)} असेल, तर त्याच महिन्यात कोणते वार 5 वेळा येतील?`, `If ${festN(f)} is on ${dayN(w)}, then which days will occur 5 times in the same month?`), a: set(first), w: [set(first + 1), set(first + 6), set(first + 2), set(w)], steps: st });
      const not = [0, 1, 2, 3, 4, 5, 6].filter(d => !five.includes(d)), ans = R.pick(not);
      return mk(R, { q: t(`जर ${festN(f)} ${dayN(w)} असेल, तर त्याच महिन्यात कोणता वार 5 वेळा येणार नाही?`, `If ${festN(f)} falls on ${dayN(w)}, then in the same month which day will not occur five times?`), a: dayN(ans), w: five.map(dayN), steps: st });
    }
    if (kind === 'other') {   // two festivals of the same year, the first one earlier
      const y = R.ri(2024, 2027), [f1, f2] = R.shuffle(FEST).slice(0, 2).sort((a, b) => dayNo(y, a[2], a[3]) - dayNo(y, b[2], b[3])), w = R.ri(0, 6);
      const d = dayNo(y, f2[2], f2[3]) - dayNo(y, f1[2], f1[3]); if (d <= 0) return null;
      const ans = WK(w + d), leapNote = f1[2] <= 1 && f2[2] >= 2 ? t(` (${y} मध्ये फेब्रुवारी ${mLen(y, 1)} दिवसांचा)`, ` (February ${y} has ${mLen(y, 1)} days)`) : '';
      return mk(R, { q: t(`जर ${y} मध्ये ${festN(f1)} ${dayN(w)} असेल, तर त्याच वर्षी ${festN(f2)} कोणत्या वारी येईल?`, `If ${festN(f1)} in ${y} falls on ${dayN(w)}, then on which day will ${festN(f2)} be in the same year?`), a: dayN(ans), w: [dayN(WK(ans + 1)), dayN(WK(ans - 1)), dayN(w), dayN(WK(ans + 2))],
        steps: [t(`${dateN(f1[2], f1[3])} ते ${dateN(f2[2], f2[3])}: ${d} दिवस${leapNote}`, `${dateN(f1[2], f1[3])} to ${dateN(f2[2], f2[3])}: ${d} days${leapNote}`), t(`${d} ÷ 7 → बाकी ${d % 7}`, `${d} ÷ 7 → remainder ${d % 7}`), `${dayN(w)} + ${d % 7} = ${dayN(ans)}`, trick] });
    }
    // birth (P2 Q54): the k-th birthday was one day before a festival in year Y; the festival was on day w → day of birth
    const f = R.pick(FEST.filter(x => x[3] > 1 && x[2] >= 2)), k = R.ri(2, 4), Y = R.ri(2016, 2019), w = R.ri(0, 6), kid = R.pick(KIDS);
    const bd = dayNo(Y, f[2], f[3] - 1), born = dayNo(Y - k, f[2], f[3] - 1), back = bd - born, dBirthday = WK(w - 1), ans = WK(dBirthday - back);
    const ORDM = ['', 'पहिला', 'दुसरा', 'तिसरा', 'चौथा'], ORDE = ['', 'first', 'second', 'third', 'fourth'];
    const leaps = [...Array(k).keys()].map(i => Y - k + 1 + i).filter(yy => mLen(yy, 1) === 29);
    return mk(R, { q: t(`${kidN(kid)}चा ${ORDM[k]} वाढदिवस ${Y} मध्ये ${f[0]}च्या एक दिवस आधी साजरा झाला. त्या वर्षी ${festN(f)} ${dayN(w)} होता, तर ${kidN(kid)}चा जन्म कोणत्या वारी झाला?`, `${kidN(kid)}'s ${ORDE[k]} birthday was celebrated in ${Y}, one day before ${f[1]}. If that year ${festN(f)} occurred on ${dayN(w)}, then on which day was ${kidN(kid)} born?`),
      a: dayN(ans), w: [dayN(WK(ans + 1)), dayN(WK(ans - 1)), dayN(dBirthday), dayN(WK(dBirthday - k))],
      steps: [t(`वाढदिवस = ${dayN(dBirthday)} (सणाच्या एक दिवस आधी)`, `Birthday = ${dayN(dBirthday)} (one day before the festival)`), t(`${k} वर्षे मागे: प्रत्येक साध्या वर्षाला 1 वार मागे, लीप वर्षाच्या फेब्रुवारीमुळे 2 वार मागे${leaps.length ? ` (${leaps.join(', ')} लीप)` : ''}`, `${k} years back: 1 day back for each ordinary year, 2 days back when a leap February comes in between${leaps.length ? ` (${leaps.join(', ')} leap)` : ''}`), t(`${Y - k} ते ${Y}: ${back} दिवस मागे → ${back} ÷ 7 बाकी ${back % 7} → ${dayN(dBirthday)} − ${back % 7} = ${dayN(ans)}`, `${Y - k} to ${Y}: ${back} days back → ${back} ÷ 7 remainder ${back % 7} → ${dayN(dBirthday)} − ${back % 7} = ${dayN(ans)}`), trick] });
  } };

  // ═════════════ B2 (2026 paper P2 Q26–28): 🧩 गटाशी जुळणारे पद — शब्द, संख्या, अक्षरजोड्या ═════════════
  const GRPW = [[['बेडूक', 'मगर', 'खेकडा', 'कासव', 'पाणसाप'], ['Frog', 'Crocodile', 'Crab', 'Tortoise', 'Water snake'], 'पाण्यात आणि जमिनीवर दोन्हीकडे राहणारे', 'live both in water and on land'],
    [['आंबा', 'पेरू', 'चिकू', 'डाळिंब', 'सफरचंद'], ['Mango', 'Guava', 'Chikoo', 'Pomegranate', 'Apple'], 'फळे', 'fruits'], [['वांगी', 'भेंडी', 'कोबी', 'गाजर', 'बटाटा'], ['Brinjal', 'Lady finger', 'Cabbage', 'Carrot', 'Potato'], 'भाज्या', 'vegetables'],
    [['तबला', 'बासरी', 'सतार', 'वीणा', 'ढोलकी'], ['Tabla', 'Flute', 'Sitar', 'Veena', 'Dholki'], 'वाद्ये', 'musical instruments'], [['बुध', 'शुक्र', 'मंगळ', 'शनी', 'गुरू'], ['Mercury', 'Venus', 'Mars', 'Saturn', 'Jupiter'], 'ग्रह', 'planets'],
    [['लोखंड', 'तांबे', 'सोने', 'चांदी', 'जस्त'], ['Iron', 'Copper', 'Gold', 'Silver', 'Zinc'], 'धातू', 'metals'], [['करवत', 'हातोडी', 'पक्कड', 'पटाशी', 'स्क्रू ड्रायव्हर'], ['Saw', 'Hammer', 'Pliers', 'Chisel', 'Screwdriver'], 'हत्यारे', 'tools'],
    [['कावळा', 'चिमणी', 'पोपट', 'मोर', 'कबूतर'], ['Crow', 'Sparrow', 'Parrot', 'Peacock', 'Pigeon'], 'पक्षी', 'birds'], [['गुलाब', 'मोगरा', 'झेंडू', 'कमळ', 'जाई'], ['Rose', 'Mogra', 'Marigold', 'Lotus', 'Jasmine'], 'फुले', 'flowers'],
    [['डोळा', 'कान', 'नाक', 'जीभ', 'त्वचा'], ['Eye', 'Ear', 'Nose', 'Tongue', 'Skin'], 'ज्ञानेंद्रिये', 'sense organs']];
  T.groupMatch = { name: 'गटाशी जुळणारे पद — शब्द, संख्या, अक्षरजोड्या (एक समान संबंध)', gen(R, L) {
    L = L || 2;
    const kind = R.pick(L === 1 ? ['word', 'num'] : ['word', 'num', 'letter']);
    const head = t('दिलेल्या पदांच्या गटाशी जुळणारे पद शोधा. या पदांमध्ये एक समान संबंध आहे.', 'Find the term to match the given group of terms. There is a common relation in these terms.');
    const trick = t('युक्ती: आधी गटातील तिघांचे "समान काय?" ते एका शब्दात सांगा, मग फक्त तेच पर्यायात शोधा', 'Trick: first say in one word what the three have in common, then look for only that in the options');
    if (kind === 'word') {
      const gi = R.ri(0, GRPW.length - 1), G = GRPW[gi], ix = R.shuffle([0, 1, 2, 3, 4]), three = ix.slice(0, 3), ans = ix[3];
      const w = R.shuffle(GRPW.filter((_, j) => j !== gi && !(gi === 0 && j === 0))).slice(0, 4).map(g => { const r = R.ri(0, 4); return t(g[0][r], g[1][r]); });
      return mk(R, { q: `${head}\n${three.map(i => t(G[0][i], G[1][i])).join(', ')}`, a: t(G[0][ans], G[1][ans]), w, steps: [t(`${three.map(i => G[0][i]).join(', ')} — सर्व ${G[2]}`, `${three.map(i => G[1][i]).join(', ')} — all ${G[3]}`), t(`पर्यायांत ${G[2]} फक्त: ${G[0][ans]}`, `The only one of the ${G[3]} in the options: ${G[1][ans]}`), trick] });
    }
    if (kind === 'num') {
      const k = R.pick(L === 1 ? [5, 9, 11] : [7, 11, 12, 13, 17]), lo = L === 1 ? 2 : 4, picks = R.shuffle([...Array(10).keys()].map(i => i + lo)).slice(0, 4), three = picks.slice(0, 3).map(x => x * k).sort((a, b) => b - a), ans = picks[3] * k;
      const g3 = (x, y) => y ? g3(y, x % y) : x; if (g3(g3(picks[0], picks[1]), picks[2]) !== 1) return null;   // 110, 88, 66 would also be 'multiples of 22' — keep k the only rule
      const w = [ans + 1, ans - 2, ans + k - 1, ans + 2, three[0] + 1].filter(x => x % k !== 0);
      return mk(R, { q: `${head}\n${three.join(', ')}`, a: ans, w, steps: [t(`${three.map(x => `${x} = ${k} × ${x / k}`).join(', ')} — सर्व ${k} च्या पटीत`, `${three.map(x => `${x} = ${k} × ${x / k}`).join(', ')} — all multiples of ${k}`), t(`पर्यायांत ${k} ने भाग जाणारी फक्त ${ans} (= ${k} × ${ans / k})`, `The only multiple of ${k} in the options is ${ans} (= ${k} × ${ans / k})`), trick] });
    }
    const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', g = R.ri(1, 4), pr = s => AB[s] + AB[s + g], st = R.shuffle([...Array(26 - g).keys()]).slice(0, 4), three = st.slice(0, 3).map(pr), ans = pr(st[3]);
    const wr = [1, 2, 3, 4, 5].filter(x => x !== g).map(x => { const s = R.ri(0, 25 - x); return AB[s] + AB[s + x]; });
    return mk(R, { q: `${head}\n${three.join(', ')}`, a: ans, w: wr, steps: [t(`प्रत्येक जोडीत दुसरे अक्षर पहिल्यापासून ${g} जागा पुढे: ${three.map(p => `${p[0]} +${g} → ${p[1]}`).join(', ')}`, `In each pair the second letter is ${g} place${g > 1 ? 's' : ''} after the first: ${three.map(p => `${p[0]} +${g} → ${p[1]}`).join(', ')}`), t(`पर्यायांत असे फक्त ${ans}`, `Only ${ans} in the options is like that`), trick] });
  } };

  // ═════════════ B3 (2026 paper P1 Q28, 30, 31, 37, 40, 43, 55, 63, 64, 72) ═════════════
  const MR99 = ['', 'एक', 'दोन', 'तीन', 'चार', 'पाच', 'सहा', 'सात', 'आठ', 'नऊ', 'दहा', 'अकरा', 'बारा', 'तेरा', 'चौदा', 'पंधरा', 'सोळा', 'सतरा', 'अठरा', 'एकोणीस', 'वीस',
    'एकवीस', 'बावीस', 'तेवीस', 'चोवीस', 'पंचवीस', 'सव्वीस', 'सत्तावीस', 'अठ्ठावीस', 'एकोणतीस', 'तीस', 'एकतीस', 'बत्तीस', 'तेहतीस', 'चौतीस', 'पस्तीस', 'छत्तीस', 'सदतीस', 'अडतीस', 'एकोणचाळीस', 'चाळीस',
    'एक्केचाळीस', 'बेचाळीस', 'त्रेचाळीस', 'चव्वेचाळीस', 'पंचेचाळीस', 'सेहेचाळीस', 'सत्तेचाळीस', 'अठ्ठेचाळीस', 'एकोणपन्नास', 'पन्नास', 'एक्कावन्न', 'बावन्न', 'त्रेपन्न', 'चोपन्न', 'पंचावन्न', 'छप्पन्न', 'सत्तावन्न', 'अठ्ठावन्न', 'एकोणसाठ', 'साठ',
    'एकसष्ट', 'बासष्ट', 'त्रेसष्ट', 'चौसष्ट', 'पासष्ट', 'सहासष्ट', 'सदुसष्ट', 'अडुसष्ट', 'एकोणसत्तर', 'सत्तर', 'एकाहत्तर', 'बाहत्तर', 'त्र्याहत्तर', 'चौऱ्याहत्तर', 'पंचाहत्तर', 'शहात्तर', 'सत्याहत्तर', 'अठ्ठ्याहत्तर', 'एकोणऐंशी', 'ऐंशी',
    'एक्याऐंशी', 'ब्याऐंशी', 'त्र्याऐंशी', 'चौऱ्याऐंशी', 'पंच्याऐंशी', 'शहाऐंशी', 'सत्याऐंशी', 'अठ्ठ्याऐंशी', 'एकोणनव्वद', 'नव्वद', 'एक्याण्णव', 'ब्याण्णव', 'त्र्याण्णव', 'चौऱ्याण्णव', 'पंच्याण्णव', 'शहाण्णव', 'सत्त्याण्णव', 'अठ्ठ्याण्णव', 'नव्व्याण्णव'];
  const EN19 = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], ENT = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const en99 = n => n < 20 ? EN19[n] : ENT[Math.floor(n / 10)] + (n % 10 ? ' ' + EN19[n % 10] : '');
  // 64389 → "चौसष्ट हजार तीनशे एकोणनव्वद" / "Sixty four thousand three hundred and eighty nine"
  const numWordsMr = n => { const L = Math.floor(n / 100000), H = Math.floor(n / 1000) % 100, h = Math.floor(n / 100) % 10, r = n % 100; return [L ? `${MR99[L]} लाख` : '', H ? `${MR99[H]} हजार` : '', h ? `${h === 1 ? 'एक' : MR99[h]}शे` : '', r ? MR99[r] : ''].filter(Boolean).join(' '); };
  const numWordsEn = n => { const L = Math.floor(n / 100000), H = Math.floor(n / 1000) % 100, h = Math.floor(n / 100) % 10, r = n % 100, p = [L ? `${en99(L)} lakh` : '', H ? `${en99(H)} thousand` : '', h ? `${EN19[h]} hundred` : ''].filter(Boolean).join(' '); const s = p + (r ? (p ? ' and ' : '') + en99(r) : ''); return s[0].toUpperCase() + s.slice(1); };
  const numW = n => t(numWordsMr(n), numWordsEn(n));
  T.numWords = { name: 'संख्या अक्षरांत — धनादेशावर रक्कम (प्र. 55 सारखे)', gen(R, L) {
    L = L || 2;
    const n = L === 1 ? R.ri(1001, 9999) : L === 2 ? R.ri(10001, 99999) : R.ri(100001, 999999), r = n % 100, kid = R.pick(KIDS);
    if (r < 21 || r % 10 === 0) return null;   // the last two digits must be able to swap
    const sw = Math.floor(n / 100) * 100 + (r % 10) * 10 + Math.floor(r / 10), w = [sw, n - 10, n + 10 * (r % 10 < 9 ? 1 : -1), n - 1000].filter(x => x !== n);
    const item = R.pick([['फ्रिज', 'a refrigerator'], ['सायकल', 'a bicycle'], ['कपाट', 'a cupboard'], ['टीव्ही', 'a TV'], ['शिलाई मशीन', 'a sewing machine']]);
    return mk(R, { q: t(`${item[0]} विकत घेताना ${kidN(kid)}ने दुकानदाराला ₹${n}/- चा धनादेश दिला. धनादेशावर ही रक्कम अक्षरांत कशी लिहावी?`, `While purchasing ${item[1]}, ${kidN(kid)} gave a cheque of Rs. ${n}/- to the shopkeeper. How will the amount be written in words on the cheque?`),
      a: numW(n), w: w.map(numW), steps: [t(`${n} → ${numW(n)}`, `${n} → ${numW(n)}`), t('युक्ती: आधी शेवटच्या दोन अंकांचे नाव नीट पाहा — 89 (एकोणनव्वद) आणि 98 (अठ्ठ्याण्णव) यांत गोंधळ होतो', 'Trick: look at the name of the last two digits first — 89 (eighty nine) and 98 (ninety eight) are easy to mix up')] });
  } };

  const PL5 = [['एकक', 'unit', 'units'], ['दशक', 'ten', 'tens'], ['शतक', 'hundred', 'hundreds'], ['हजार', 'thousand', 'thousands'], ['दशहजार', 'ten thousand', 'ten thousands']];
  T.expandMix = { name: 'विस्तारित रूप उलटसुलट क्रमाने — शून्य विसरले तर किती फरक (प्र. 43 सारखे)', gen(R, L) {
    L = L || 2;
    const len = L === 1 ? 4 : 5, z = R.ri(1, len - 2), ds = [...Array(len).keys()].map(i => i === z ? 0 : R.ri(1, 9));   // ds[i] = digit in place i (0 = units); place z is the forgotten 0
    const N = +[...ds].reverse().join(''), parts = R.shuffle(ds.map((d, p) => [d, p]).filter(([d]) => d)), wrong = +[...ds].reverse().filter(d => d).join(''), kid = R.pick(KIDS);
    const txt = ps => ps.map(([d, p]) => t(`${d} ${PL5[p][0]}`, `${d} ${d === 1 ? PL5[p][1] : PL5[p][2]}`)).join(' + ');
    const askDiff = L > 1 || R.r() < 0.5;
    const st = [t(`स्थानानुसार मांडा: ${N} (${PL5[z][0]} स्थानी 0)`, `Place by place: ${N} (0 in the ${PL5[z][2]} place)`), ...(askDiff ? [t(`${kidN(kid)}ने लिहिली ${wrong}; फरक = ${N} − ${wrong} = ${N - wrong}`, `${kidN(kid)} wrote ${wrong}; difference = ${N} − ${wrong} = ${N - wrong}`)] : []), t('युक्ती: सर्वात मोठे स्थान आधी लिहा आणि जे स्थान दिलेले नाही तिथे 0 ठेवा', 'Trick: write the biggest place first and put 0 in any place that is not given')];
    if (!askDiff) return mk(R, { q: t(`${txt(parts)} = ?`, `${txt(parts)} = ?`), a: N, w: [wrong, +[...parts.map(p => p[0])].join(''), N + 10 ** z, N - 10 ** (z + 1)], steps: st });
    return mk(R, { q: t(`${kidN(kid)}ने "${txt(parts)}" ही संख्या ${wrong} अशी लिहिली. बरोबर संख्या आणि ${his(kid, 'त्याने', 'तिने')} लिहिलेली संख्या यांतील फरक किती?`, `${kidN(kid)} wrote ${txt(parts)} as ${wrong}. What is the difference between the number and ${gp(kid, 'his', 'her')} written number?`),
      a: N - wrong, w: [0, N, wrong, (N - wrong) / 10, N - wrong + 10 ** z], steps: st });
  } };

  T.sqStory = { name: 'वर्गसंख्येची गोष्ट — मित्रांइतकी पेने प्रत्येकाला, रांगा = प्रत्येक रांगेतील मुले (प्र. 37 सारखे)', gen(R, L) {
    L = L || 2;
    const n = R.ri(L === 1 ? 4 : 6, L === 1 ? 9 : 15), kid = R.pick(KIDS), sq = n * n, ask = R.pick(['total', 'total', 'side']);
    const non = [sq - 2, sq + 2, sq + n, sq - n + 1, (n + 1) * (n + 1) - 3, n * (n + 1)].filter(x => !Number.isInteger(Math.sqrt(x)));
    if (ask === 'total') return mk(R, { q: t(`${kidN(kid)}ने ${his(kid, 'त्याच्या', 'तिच्या')} मित्रांना प्रत्येकी मित्रांच्या संख्येइतकी पेने वाटली. तर ${his(kid, 'त्याने', 'तिने')} एकूण किती पेने वाटली असतील?`, `${kidN(kid)} gave every friend as many pens as the number of friends. How many pens could ${gp(kid, 'he', 'she')} have given in all?`),
      a: sq, w: R.shuffle(non), steps: [t('मित्र × मित्र = एकूण पेने, म्हणजे उत्तर वर्गसंख्या असते', 'friends × friends = total pens, so the answer is a square number'), t(`पर्यायांत वर्गसंख्या फक्त ${sq} = ${n} × ${n}`, `The only square number in the options is ${sq} = ${n} × ${n}`), t('युक्ती: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144 — या वर्गसंख्या पाठ करा', 'Trick: learn the squares 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144')] });
    return mk(R, { q: t(`कवायतीसाठी ${sq} मुले उभी केली. जितक्या रांगा तितकीच मुले प्रत्येक रांगेत आहेत. तर रांगा किती?`, `${sq} children stand for a drill. There are as many children in each row as there are rows. How many rows are there?`), a: n, w: [n + 1, n - 1, sq / 2 === Math.floor(sq / 2) ? sq / 2 : n + 2, n * 2],
      steps: [t(`रांगा × रांगा = ${sq} ⇒ ${n} × ${n} = ${sq}`, `rows × rows = ${sq} ⇒ ${n} × ${n} = ${sq}`), t('युक्ती: कोणत्या संख्येला तिनेच गुणले की ही संख्या येते ते शोधा', 'Trick: find the number which multiplied by itself gives this number')] });
  } };

  T.orderPick = { name: 'क्रमाने मांडल्यावर अमुक स्थानावरील संख्या / अपूर्णांक (प्र. 28, 30 सारखे)', gen(R, L) {
    L = L || 2;
    if (R.r() < 0.5) {   // Q28: 40405, 45005, 45050, 40504 → second last in descending order
      const a = R.ri(1, 9), b = R.pick([...'0123456789'].map(Number).filter(x => x !== a)), pool = new Set();
      for (let k = 0; pool.size < 4 && k < 50; k++) { const ds = R.shuffle([a, a, b, b, R.pick([a, b, 0])]); if (ds[0]) pool.add(+ds.join('')); }
      if (pool.size < 4) return null;
      const xs = [...pool], desc = R.r() < 0.5, s = xs.slice().sort((p, q) => desc ? q - p : p - q), pos = R.pick([[1, t('दुसरी', 'second')], [2, t('तिसरी', 'third')], [3, t('शेवटची', 'last')], [2, t('शेवटून दुसरी', 'second last')]]), ans = s[pos[0]];
      return mk(R, { q: t(`खालील संख्या ${desc ? 'उतरत्या' : 'चढत्या'} क्रमाने लिहिल्यास ${pos[1]} संख्या कोणती? ${xs.join(', ')}`, `Which will be the ${pos[1]} number if the following numbers are written in ${desc ? 'descending' : 'ascending'} order? ${xs.join(', ')}`), a: ans, w: xs.filter(x => x !== ans),
        steps: [t(`${desc ? 'उतरता' : 'चढता'} क्रम: ${s.join(', ')}`, `${desc ? 'Descending' : 'Ascending'} order: ${s.join(', ')}`), t('युक्ती: डावीकडून एकेक अंक तुलना करा — पहिला अंक सारखा असेल तर दुसरा पाहा', 'Trick: compare digit by digit from the left — if the first digits are equal, look at the second')] });
    }
    // Q30: same numerators, descending → first and last
    const p = R.ri(1, 5), dens = R.shuffle([...Array(9).keys()].map(i => i + p + 1)).slice(0, 5), fr = d => `${p}/${d}`, desc = R.r() < 0.5, s = dens.slice().sort((x, y) => desc ? x - y : y - x).map(fr);
    const pr = (x, y) => t(`${x} आणि ${y}`, `${x} and ${y}`);
    return mk(R, { q: t(`${dens.map(fr).join(', ')} हे अपूर्णांक ${desc ? 'उतरत्या' : 'चढत्या'} क्रमाने मांडल्यास पहिला व शेवटचा अपूर्णांक कोणते?`, `If the fractions ${dens.map(fr).join(', ')} are arranged in ${desc ? 'descending' : 'ascending'} order, which fractions will come first and last?`), a: pr(s[0], s[4]), w: [pr(s[4], s[0]), pr(s[0], s[3]), pr(s[1], s[4]), pr(fr(dens[0]), fr(dens[4]))],
      steps: [t(`अंश सारखे → छेद लहान तो अपूर्णांक मोठा: ${s.join(', ')}`, `Same numerators → the smaller denominator gives the bigger fraction: ${s.join(', ')}`), t('युक्ती: अंश सारखे असताना छेदाचा क्रम उलटा करा', 'Trick: with equal numerators, simply reverse the order of the denominators')] });
  } };

  const countD = (d, lo, hi) => { let c = 0; for (let x = lo; x <= hi; x++) c += [...String(x)].filter(ch => +ch === d).length; return c; };
  const isPr = x => x > 1 && [...Array(Math.floor(Math.sqrt(x)) - 1).keys()].every(i => x % (i + 2));
  T.digitCmp = { name: '1 ते 100 मधील अंकांची तुलना, मूळ संख्यांचा फरक (प्र. 31, 72 सारखे)', gen(R, L) {
    L = L || 2;
    if (R.r() < 0.5) {
      const [a, b] = R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 0].slice(0, L === 1 ? 3 : 10)).slice(0, 2), ca = countD(a, 1, 100), cb = countD(b, 1, 100), d = Math.abs(ca - cb);
      const say = (x, y, k) => k ? t(`${x} हा अंक ${y} पेक्षा ${k} वेळा जास्त येतो`, `digit ${x} occurs ${k} more time${k > 1 ? 's' : ''} than ${y}`) : t(`${x} आणि ${y} सारख्याच वेळा येतात`, `digits ${x} and ${y} occur equal number of times`);
      const ans = ca >= cb ? say(a, b, d) : say(b, a, d);
      return mk(R, { q: t(`1 ते 100 मध्ये ${a} आणि ${b} यांपैकी कोणता अंक जास्त वेळा येतो आणि किती वेळा जास्त?`, `Between 1 and 100, which digit out of ${a} and ${b} occurs more number of times and by how much?`), a: ans, w: [ca >= cb ? say(b, a, d || 1) : say(a, b, d || 1), say(a, b, 0), ca >= cb ? say(a, b, d + 1) : say(b, a, d + 1), ca >= cb ? say(b, a, d + 1) : say(a, b, d + 1)],
        steps: [t(`${a}: ${ca} वेळा, ${b}: ${cb} वेळा`, `${a}: ${ca} times, ${b}: ${cb} times`), t('युक्ती: 1 ते 99 मध्ये प्रत्येक अंक (1–9) 20 वेळा येतो; 100 मध्ये 1 एकदा आणि 0 दोनदा जास्त; 0 फक्त 9 + 2 = 11 वेळा', 'Trick: from 1 to 99 each digit 1–9 comes 20 times; 100 adds one more 1 and two more 0s; 0 comes only 9 + 2 = 11 times')] });
    }
    const N = R.pick([20, 30, 50, 100]), pr = [...Array(N).keys()].map(i => i + 1).filter(isPr), big = pr[pr.length - 1], ask = R.pick(['diff', 'sum']), a = ask === 'diff' ? big - 2 : big + 2;
    return mk(R, { q: t(`1 ते ${N} मधील सर्वात मोठी मूळ संख्या सर्वात लहान मूळ संख्येपेक्षा ${ask === 'diff' ? 'किती ने मोठी आहे' : 'मिळून (बेरीज) किती'}?`, ask === 'diff' ? `Between 1 and ${N}, by how much is the biggest prime number greater than the smallest prime number?` : `Between 1 and ${N}, what is the sum of the biggest and the smallest prime numbers?`),
      a, w: ask === 'diff' ? [big - 1, big - 3, big, N - 2] : [big + 1, big + 3, N + 2, big], steps: [t(`सर्वात लहान मूळ संख्या 2 (1 मूळ नाही), सर्वात मोठी ${big}`, `Smallest prime 2 (1 is not prime), biggest ${big}`), ask === 'diff' ? `${big} − 2 = ${a}` : `${big} + 2 = ${a}`, t('युक्ती: 1 ही मूळ संख्या नाही — सर्वात लहान मूळ संख्या नेहमी 2', 'Trick: 1 is not a prime number — the smallest prime is always 2')] });
  } };

  T.next3 = { name: 'मालिकेतील पुढची तीन पदे (प्र. 40 सारखे)', gen(R, L) {
    L = L || 2;
    const start = R.ri(L === 1 ? 20 : 60, 120), d0 = R.ri(1, 3), up = R.r() < 0.5, k = R.pick([1, 1, 2]), seq = [start];
    for (let i = 0; i < 7; i++) seq.push(seq[i] + (up ? 1 : -1) * (d0 + i * k));
    if (seq.some(x => x <= 0)) return null;
    const show = seq.slice(0, 5), A = seq.slice(5, 8), f = x => x.join(', ');
    const alt = [seq[5] + (up ? 1 : -1) * k, seq[6] + (up ? 1 : -1) * k, seq[7] + (up ? 1 : -1) * k], one = [seq[5], seq[5] + (up ? 1 : -1) * (d0 + 4 * k), seq[5] + 2 * (up ? 1 : -1) * (d0 + 4 * k)];
    return mk(R, { q: t(`खालील आकृतिबंधातील पुढील 3 संख्या ओळखा.  ${f(show)}, ____, ____, ____`, `Identify the 3 numbers occurring next in the following pattern.  ${f(show)}, ____, ____, ____`), a: f(A), w: [f(alt), f(one), f([A[0], A[1], A[2] + (up ? 1 : -1)]), f([A[0] + (up ? 1 : -1), A[1], A[2]])],
      steps: [t(`फरक: ${show.slice(1).map((x, i) => (x - show[i] > 0 ? '+' : '') + (x - show[i])).join(', ')} — फरकात दर वेळी ${k} ची भर`, `Differences: ${show.slice(1).map((x, i) => (x - show[i] > 0 ? '+' : '') + (x - show[i])).join(', ')} — growing by ${k} each time`), `→ ${f(A)}`, t('युक्ती: लगतच्या पदांतील फरक लिहा; फरकांचाच नियम दिसतो', 'Trick: write the differences between neighbouring terms; the rule is in the differences')] });
  } };

  T.notesQuire = { name: 'सारख्या संख्येच्या नोटा, रीम-दस्ता (प्र. 63, 64 सारखे)', gen(R, L) {
    L = L || 2;
    if (R.r() < 0.5) {
      const ks = R.pick([[50, 100, 200, 500], [10, 20, 50, 100], [100, 200, 500], [20, 50, 100, 200]]), each = R.ri(2, 6), S1 = ks.reduce((a, b) => a + b, 0), tot = S1 * each, kid = R.pick(KIDS);
      return mk(R, { q: t(`${kidN(kid)}कडे ${ks.map(k => `₹${k}`).join(', ')} च्या सारख्याच संख्येने नोटा आहेत. एकूण रक्कम ₹${tot} आहे. तर ${his(kid, 'त्याच्याकडे', 'तिच्याकडे')} एकूण किती नोटा आहेत?`, `${kidN(kid)} has an equal number of notes of ${ks.map(k => `Rs. ${k}`).join(', ')}. The total amount is Rs. ${tot}/-. How many notes does ${gp(kid, 'he', 'she')} have in all?`),
        a: each * ks.length, w: [each, each * ks.length + ks.length, each * 2, tot / 100], steps: [t(`प्रत्येकी एक नोट = ${ks.join(' + ')} = ₹${S1}`, `One note of each = ${ks.join(' + ')} = Rs. ${S1}`), t(`${tot} ÷ ${S1} = ${each} संच → प्रत्येक प्रकारच्या ${each} नोटा`, `${tot} ÷ ${S1} = ${each} sets → ${each} notes of each kind`), `${each} × ${ks.length} = ${each * ks.length}`, t('युक्ती: "सारख्या संख्येने" दिसले की प्रत्येकी एक नोटेचा एक संच करा', 'Trick: when it says "equal number", make a set of one note of each kind')] });
    }
    const r = R.ri(1, 3), per = R.pick([1, 2]), kid = R.pick(KIDS), files = r * 20 / per;
    return mk(R, { q: t(`${kidN(kid)}कडे ${r} रीम कागद आहेत. प्रत्येक फाईलमध्ये ${per} दस्ता कागद लावायचे आहेत. तर सर्व कागद लावण्यासाठी किती फायली लागतील?`, `${kidN(kid)} has ${r} ream${r > 1 ? 's' : ''} of paper. ${per} quire${per > 1 ? 's' : ''} of paper must be filed in each file. How many files will be needed to file all the papers?`),
      a: files, w: [r * 24 / per, r * 480, r * 40 / per, files + 4], steps: [t('1 रीम = 20 दस्ते, 1 दस्ता = 24 कागद (1 रीम = 480 कागद)', '1 ream = 20 quires, 1 quire = 24 sheets (1 ream = 480 sheets)'), `${r} × 20 ÷ ${per} = ${files}`, t('युक्ती: रीम → दस्ते (× 20) एवढेच लागते; कागदांची संख्या मोजायची गरज नाही', 'Trick: only ream → quires (× 20) is needed; no need to count the sheets')] });
  } };

  // ═════════════ B4 (2026 paper P2 Q36, 40, 41, 42, 45, 58, 73): बुद्धिमत्ता ═════════════
  T.pairCond = { name: 'मालिकेत लगतच्या दोन संख्यांच्या अटीनुसार जोड्या (प्र. 41 सारखे)', gen(R, L) {
    L = L || 2;
    const prod = R.r() < 0.6, P = prod ? R.pick([12, 18, 24, 20, 36]) : R.pick([9, 10, 11, 12]), fits = (a, b) => prod ? a * b === P : a + b === P;
    const fac = [...Array(9).keys()].map(i => i + 1).filter(a => prod ? P % a === 0 && P / a <= 9 : P - a >= 1 && P - a <= 9);
    const seq = []; for (let i = 0; i < (L === 1 ? 12 : 16); i++) seq.push(R.r() < 0.45 && i ? (prod ? (P % seq[i - 1] === 0 && P / seq[i - 1] <= 9 ? P / seq[i - 1] : R.pick(fac)) : (P - seq[i - 1] >= 1 && P - seq[i - 1] <= 9 ? P - seq[i - 1] : R.pick(fac))) : R.ri(1, 9));
    let n = 0; const hits = []; for (let i = 0; i + 1 < seq.length; i++) if (fits(seq[i], seq[i + 1])) { n++; hits.push(`${seq[i]} ${seq[i + 1]}`); }
    if (n < 2) return null;
    return mk(R, { q: t(`${seq.join(' ')}\nदिलेल्या संख्यामालिकेत लगतच्या दोन संख्यांचा ${prod ? 'गुणाकार' : 'बेरीज'} ${P} असणाऱ्या किती जोड्या आहेत?`, `${seq.join(' ')}\nIn the given number series, how many pairs are such that the ${prod ? 'product' : 'sum'} of two consecutive numbers is ${P}?`), a: n, w: [n + 1, n - 1, n + 2, n * 2],
      steps: [t(`जोड्या: ${hits.join(', ')}`, `Pairs: ${hits.join(', ')}`), t(`एकूण ${n}`, `In all ${n}`), t('युक्ती: डावीकडून दोन-दोन संख्यांवर बोट ठेवत पुढे सरका — एकही जोडी सुटत नाही', 'Trick: move a two-finger window from the left one step at a time — no pair is missed')] });
  } };

  const AW = [['GOAT', 'शेळी'], ['LION', 'सिंह'], ['WOLF', 'लांडगा'], ['LAMB', 'कोकरू'], ['FROG', 'बेडूक'], ['CRAB', 'खेकडा'], ['DUCK', 'बदक'], ['CROW', 'कावळा'], ['HARE', 'ससा'], ['MOLE', 'चिचुंद्री'], ['MULE', 'खेचर'], ['DOVE', 'कबूतर'], ['BEAR', 'अस्वल'], ['CALF', 'वासरू']];
  const ABx = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  T.alphaWord = { name: 'अक्षरमालेतील स्थानांवरून प्राण्याचे नाव (प्र. 42 सारखे)', gen(R, L) {
    L = L || 2;
    const [w, wm] = R.pick(AW), cl = [...w].map(c => { const i = ABx.indexOf(c); return R.r() < 0.5 ? [i + 1, t('डावीकडून', 'from the left')] : [26 - i, t('उजवीकडून', 'from the right')]; });
    const order = R.shuffle([0, 1, 2, 3]), clue = order.map(k => t(`${cl[k][1]} ${cl[k][0]} वे`, `${cl[k][0]}${['th', 'st', 'nd', 'rd'][cl[k][0] % 10 < 4 && Math.floor(cl[k][0] / 10) !== 1 ? cl[k][0] % 10 : 0]} ${cl[k][1]}`)).join(', ');
    const pos = R.ri(1, 3), POSN2 = [t('पहिले', 'first'), t('दुसरे', 'second'), t('तिसरे', 'third'), t('चौथे', 'fourth')], ask = L === 1 ? 'word' : 'letter';
    const head = t(`इंग्रजी वर्णमालेत (A–Z) ${clue} अक्षर घेऊन एका प्राण्याचे नाव तयार होते.`, `In the English alphabet (A–Z), the ${clue} letters form the name of an animal.`);
    const st = [t(`अक्षरे: ${order.map(k => w[k]).join(', ')}`, `Letters: ${order.map(k => w[k]).join(', ')}`), t(`प्राणी: ${w} (${wm})`, `Animal: ${w}`), t('युक्ती: उजवीकडून n वे अक्षर = डावीकडून (27 − n) वे', 'Trick: n-th from the right = (27 − n)-th from the left')];
    if (ask === 'word') return mk(R, { q: t(`${head} तो प्राणी कोणता?`, `${head} Which is the animal?`), a: w, w: R.shuffle(AW.filter(x => x[0] !== w)).slice(0, 4).map(x => x[0]), steps: st });
    return mk(R, { q: t(`${head} त्या शब्दातील ${POSN2[pos]} अक्षर कोणते?`, `${head} Which is the ${POSN2[pos]} letter of that word?`), a: w[pos], w: [...new Set([...w].filter((_, j) => j !== pos))].concat([ABx[(ABx.indexOf(w[pos]) + 1) % 26]]), steps: st });
  } };

  T.poles = { name: 'खांबांमधील अंतर (प्र. 45 सारखे)', gen(R, L) {
    L = L || 2;
    const N = R.pick([9, 11, 15, 21, 25, 31]), d = R.pick([2, 3, 4, 5, 10]), mid = (N + 1) / 2, M = v => t(`${v} मीटर`, `${v} metres`);
    if (L === 1 || R.r() < 0.3) return mk(R, { q: t(`एका रस्त्यावर ${N} खांब प्रत्येकी ${d} मीटर अंतरावर लावले आहेत. पहिल्या आणि शेवटच्या खांबातील अंतर किती?`, `On a street ${N} poles are placed at a distance of ${d} metres each. What is the distance between the first and the last pole?`), a: (N - 1) * d, fmt: M, w: [N * d, (N - 2) * d, (N + 1) * d],
      steps: [t(`${N} खांबांमध्ये ${N - 1} अंतरे`, `${N} poles have ${N - 1} gaps`), `${N - 1} × ${d} = ${(N - 1) * d}`, t('युक्ती: खांब n असतील तर अंतरे n − 1', 'Trick: n poles → n − 1 gaps')] });
    const k = R.ri(mid + 2, N), g = k - mid;
    return mk(R, { q: t(`एका रस्त्यावर ${N} खांब प्रत्येकी ${d} मीटर अंतरावर लावले आहेत. मधला खांब आणि ${k} वा खांब यांच्यातील अंतर किती?`, `On a street ${N} poles are placed at a distance of ${d} metres each. What is the distance between the middle pole and the ${k}${['th', 'st', 'nd', 'rd'][k % 10 < 4 && Math.floor(k / 10) !== 1 ? k % 10 : 0]} pole?`), a: g * d, fmt: M, w: [(g + 1) * d, (g - 1) * d || d * 2 + g, k * d, (k - 1) * d],
      steps: [t(`${N} खांब → मधला खांब ${mid} वा`, `${N} poles → the middle pole is the ${mid}th`), t(`${mid} वा ते ${k} वा: ${g} अंतरे`, `${mid}th to ${k}th: ${g} gaps`), `${g} × ${d} = ${g * d}`, t('युक्ती: मधला खांब = (एकूण + 1) ÷ 2; दोन खांबांमधील अंतरे = क्रमांकांचा फरक', 'Trick: middle pole = (total + 1) ÷ 2; gaps between two poles = difference of their numbers')] });
  } };

  T.letterFreq = { name: 'अक्षरमालिकेत सारख्या वेळा येणारी अक्षरे (प्र. 58 सारखे)', gen(R, L) {
    L = L || 2;
    const ls = R.shuffle([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, 4).map(i => t(['प', 'भ', 'स', 'र', 'म', 'त', 'क', 'ल'][i], 'PBSRMTKL'[i])),   // मराठी माध्यम: मराठी अक्षरे (paper Q58)
      cnts = R.shuffle(L === 1 ? [2, 3, 4] : [2, 3, 5]).concat([0]), same = R.ri(0, 2); cnts[3] = cnts[same];
    const seq = R.shuffle(ls.flatMap((c, i) => Array(cnts[i]).fill(c))), pr = (a, b) => `${a} - ${b}`, ans = pr(ls[same], ls[3]);
    const others = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (cnts[i] !== cnts[j]) others.push(pr(ls[i], ls[j]));
    return mk(R, { q: t(`${seq.join(' ')}\nवरील अक्षरमालिकेत कोणती अक्षरे सारख्याच वेळा आली आहेत?`, `${seq.join(' ')}\nIn the above letter series, which letters occur the same number of times?`), a: ans, w: R.shuffle(others),
      steps: [ls.map((c, i) => `${c}: ${cnts[i]}`).join(', '), t(`सारखी: ${ans}`, `Same: ${ans}`), t('युक्ती: प्रत्येक अक्षरावर एकदाच खूण करत मोजा आणि खाली संख्या लिहा', 'Trick: tick each letter once while counting and write the totals below')] });
  } };

  T.seriesDown = { name: 'उतरती मालिका — फरक बदलतो (प्र. 36 सारखे)', gen(R, L) {
    L = L || 2;
    const d0 = R.ri(L === 1 ? 3 : 15, L === 1 ? 9 : 30), k = R.pick([1, 2, 3]), start = R.ri(100, 200), s = [start];
    for (let i = 0; i < 6; i++) s.push(s[i] - (d0 - i * k));
    if (d0 - 5 * k <= 0 || s.some(x => x <= 0)) return null;
    const show = s.slice(0, 6), A = s[6];
    return mk(R, { q: t(`मालिकेतील पुढील संख्या कोणती?  ${show.join(', ')}, ?`, `Which number comes next in the series?  ${show.join(', ')}, ?`), a: A, w: [A - k, A + k, A - 1, s[5] - (d0 - 4 * k)],
      steps: [t(`फरक: ${show.slice(1).map((x, i) => show[i] - x).map(v => '−' + v).join(', ')} — दर वेळी ${k} ने कमी`, `Differences: ${show.slice(1).map((x, i) => show[i] - x).map(v => '−' + v).join(', ')} — ${k} less each time`), `${s[5]} − ${d0 - 5 * k} = ${A}`, t('युक्ती: फरकांची मालिका आधी लिहा', 'Trick: first write the series of differences')] });
  } };

  T.wrongAlt = { name: 'आलटून-पालटून मालिकेतील चुकीचे पद (प्र. 40 सारखे)', gen(R, L) {
    L = L || 2;
    const a = R.ri(4, 9), b = R.ri(2, a - 1), st = R.ri(60, 99), s = [st];
    for (let i = 1; i < 8; i++) s.push(s[i - 1] + (i % 2 ? -a : b));
    const i = R.ri(2, 6), bad = s[i] + R.pick([-3, -2, 2, 3]); if (s.includes(bad)) return null;
    const shown = s.slice(); shown[i] = bad;
    return mk(R, { q: t(`दिलेल्या संख्यामालिकेतील चुकीचे पद निवडा.  ${shown.join(', ')}`, `Select the wrong term in the given number series.  ${shown.join(', ')}`), a: bad, w: R.shuffle(shown.filter((_, j) => j !== i)),
      steps: [t(`नियम: −${a}, +${b} आलटून-पालटून`, `Rule: −${a}, +${b} alternately`), t(`${bad} च्या जागी ${s[i]} हवे`, `${s[i]} should be in place of ${bad}`), t('युक्ती: एकाआड एक पदे घ्या — दोन सोप्या मालिका दिसतात', 'Trick: take every other term — you will see two simple series')] });
  } };

  const NAMES4 = [['आना', 'Aanna'], ['रिना', 'Rina'], ['सारा', 'Sara'], ['रिंकू', 'Rinku'], ['मोना', 'Mona'], ['टीना', 'Tina']];
  T.compare2 = { name: 'तुलना — "…पेक्षा उंच, पण …पेक्षा नाही" (प्र. 73 सारखे)', gen(R, L) {
    L = L || 2;
    const ix = R.shuffle([0, 1, 2, 3, 4, 5]).slice(0, 4), n = i => t(NAMES4[i][0], NAMES4[i][1]);
    const [A, B, C, D] = ix;   // order tall → short: A > B > C > D
    const s1 = t(`${n(A)} ही ${n(B)}पेक्षा उंच आहे`, `${n(A)} is taller than ${n(B)}`), s2 = t(`${n(C)} ही ${n(D)}पेक्षा उंच आहे, पण ${n(B)}पेक्षा उंच नाही`, `${n(C)} is taller than ${n(D)} but not taller than ${n(B)}`);
    const tallQ = R.r() < 0.5, ans = tallQ ? A : D;
    return mk(R, { q: t(`${s1}. ${s2}. तर त्यांच्यात सर्वात ${tallQ ? 'उंच' : 'ठेंगणी'} कोण?`, `${s1}. ${s2}. Who is the ${tallQ ? 'tallest' : 'shortest'} among them?`), a: n(ans), w: ix.filter(x => x !== ans).map(n),
      steps: [t(`क्रम (उंच → ठेंगणी): ${[A, B, C, D].map(n).join(' > ')}`, `Order (tall → short): ${[A, B, C, D].map(n).join(' > ')}`), t('युक्ती: "पण … पेक्षा उंच नाही" म्हणजे ती त्या व्यक्तीच्या खाली येते', 'Trick: "but not taller than …" means she comes below that person')] });
  } };

  // ═════════════ 7-1 (7वी 2026 पेपर 1 प्र. 42, 54, 72) ═════════════
  T.m7lossTimes = { name: 'नफा-तोटा: एका किमतीला तोटा = दुसऱ्या किमतीला नफ्याच्या k पट (प्र. 42 सारखे)', gen(R, L) {
    L = L || 2;
    const k = R.pick(L === 1 ? [2, 3] : [3, 4, 5]), CP = R.ri(30, 150), p = R.ri(2, 12), S2 = CP + p, S1 = CP - k * p;
    if (S1 <= 0) return null;
    const rs = v => t(`${v} रुपये`, `Rs. ${v}`), KM = ['', '', 'दुप्पट', 'तिप्पट', 'चौपट', 'पाचपट'], KE = ['', '', 'twice', 'three times', 'four times', 'five times'];
    return mk(R, { q: t(`एक वस्तू ${S1} रुपयांना विकल्यामुळे होणारा तोटा, ती वस्तू ${S2} रुपयांना विकल्यामुळे होणाऱ्या नफ्याच्या ${KM[k]} आहे. तर वस्तूची खरेदी किंमत किती?`, `If an item is sold for Rs. ${S1}, the loss incurred is ${KE[k]} the profit gained by selling the same item at Rs. ${S2}. What is the cost price of the item?`),
      a: CP, fmt: rs, w: [Math.round((S1 + S2) / 2), CP + k, CP - k, Math.round((S1 + k * S2) / (k + 1)) + 1, S2 - p * 2],
      steps: [t(`खरेदी = x मानू: तोटा = x − ${S1}, नफा = ${S2} − x`, `Let cost price = x: loss = x − ${S1}, profit = ${S2} − x`), `x − ${S1} = ${k}(${S2} − x) ⇒ ${k + 1}x = ${S1 + k * S2} ⇒ x = ${CP}`, t(`तपासा: तोटा ${CP - S1}, नफा ${S2 - CP} — ${KM[k]} ✔`, `Check: loss ${CP - S1}, profit ${S2 - CP} — ${KE[k]} ✔`), t('युक्ती: खरेदी किंमत दोन्ही विक्री किमतींच्या मध्ये असते; (k × मोठी किंमत + लहान किंमत) ÷ (k + 1)', 'Trick: the cost price lies between the two selling prices; (k × bigger price + smaller price) ÷ (k + 1)')] });
  } };

  T.m7intDiff = { name: 'नैसर्गिक, पूर्ण व पूर्णांक संख्या — सर्वात लहान/मोठी (प्र. 54 सारखे)', gen(R) {
    const F = [[t('सर्वात लहान नैसर्गिक संख्या', 'smallest natural number'), 1], [t('सर्वात लहान पूर्ण संख्या', 'smallest whole number'), 0], [t('सर्वात मोठी ऋण पूर्णांक संख्या', 'greatest negative integer'), -1], [t('सर्वात लहान धन पूर्णांक संख्या', 'smallest positive integer'), 1], [t('सर्वात लहान दोन अंकी नैसर्गिक संख्या', 'smallest two-digit natural number'), 10], [t('सर्वात मोठी दोन अंकी ऋण पूर्णांक संख्या', 'greatest two-digit negative integer'), -10]];
    const [a, b] = R.shuffle(F).slice(0, 2), op = R.pick(['diff', 'sum', 'prod']), v = op === 'diff' ? Math.abs(a[1] - b[1]) : op === 'sum' ? a[1] + b[1] : a[1] * b[1];
    const OPM = { diff: 'फरक', sum: 'बेरीज', prod: 'गुणाकार' }, OPE = { diff: 'difference', sum: 'sum', prod: 'product' };
    return mk(R, { q: t(`${a[0]} व ${b[0]} यांच्यातील ${OPM[op]} किती?`, `What is the ${OPE[op]} of the ${a[0]} and the ${b[0]}?`), a: String(v), w: [String(v + 1), String(v - 1), String(-v), String(v + 2), '0'].filter(x => x !== String(v)),
      steps: [`${a[0]} = ${a[1]}, ${b[0]} = ${b[1]}`, `${OPE[op] === 'difference' ? `|${a[1]} − (${b[1]})|` : op === 'sum' ? `${a[1]} + (${b[1]})` : `${a[1]} × (${b[1]})`} = ${v}`, t('युक्ती: नैसर्गिक संख्या 1 पासून, पूर्ण संख्या 0 पासून; सर्वात मोठी ऋण पूर्णांक संख्या −1', 'Trick: natural numbers start at 1, whole numbers at 0; the greatest negative integer is −1')] });
  } };

  T.m7midSquare = { name: 'चौरसाच्या बाजूंचे मध्यबिंदू जोडून बनणारा चौरस (प्र. 72 सारखे)', gen(R, L) {
    L = L || 2;
    const s = R.pick([10, 12, 14, 16, 20, 24, 30, 40]), A = s * s, ask = R.pick(L === 1 ? ['inner'] : ['inner', 'outer', 'side']);
    const fig = svg(150, 150, `<rect x="15" y="15" width="120" height="120" fill="#fff" stroke="#111" stroke-width="2"/><path d="M75,15 L135,75 L75,135 L15,75 Z" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>${[['P', 6, 12], ['Q', 138, 12], ['R', 138, 146], ['S', 6, 146], ['A', 70, 11], ['B', 139, 79], ['C', 70, 148], ['D', 3, 79]].map(([l, x, y]) => `<text x="${x}" y="${y}" font-size="12" font-family="Arial">${l}</text>`).join('')}`);
    const SQ = v => t(`${v} चौ.सेमी`, `${v} sq.cm.`);
    const st = [t('मध्यबिंदू जोडून बनलेल्या चौरसाचे क्षेत्रफळ = मोठ्या चौरसाच्या क्षेत्रफळाच्या निम्मे', 'The square formed by joining the midpoints has half the area of the big square'), t('युक्ती: आतील चौरस मोठ्या चौरसाचे 4 कोपऱ्यातील त्रिकोण कापून उरतो — ते त्रिकोण मिळून बरोबर निम्मा भाग', 'Trick: the inner square is what is left after cutting the 4 corner triangles — together they are exactly half')];
    if (ask === 'inner') return mk(R, { fig, q: t(`आकृतीत चौरस PQRS चे क्षेत्रफळ ${A} चौ.सेमी आहे. त्याच्या बाजूंचे मध्यबिंदू जोडून बनलेल्या चौरस ABCD चे क्षेत्रफळ किती?`, `In the figure, the area of square PQRS is ${A} sq.cm. What is the area of square ABCD formed by joining the midpoints of the sides of PQRS?`), a: A / 2, fmt: SQ, w: [A, A / 4, (A * 2) / 3, A / 2 + s], steps: [`${A} ÷ 2 = ${A / 2}`, ...st] });
    if (ask === 'outer') return mk(R, { fig, q: t(`आकृतीत मध्यबिंदू जोडून बनलेल्या चौरस ABCD चे क्षेत्रफळ ${A / 2} चौ.सेमी आहे. तर चौरस PQRS चे क्षेत्रफळ किती?`, `In the figure, the area of square ABCD formed by joining the midpoints is ${A / 2} sq.cm. What is the area of square PQRS?`), a: A, fmt: SQ, w: [A / 4, A / 2 + 2 * s, 2 * A, A + s], steps: [`${A / 2} × 2 = ${A}`, ...st] });
    return mk(R, { fig, q: t(`आकृतीत चौरस PQRS ची बाजू ${s} सेमी आहे. मध्यबिंदू जोडून बनलेल्या चौरस ABCD चे क्षेत्रफळ किती?`, `In the figure, the side of square PQRS is ${s} cm. What is the area of square ABCD formed by joining the midpoints?`), a: A / 2, fmt: SQ, w: [A, A / 4, s * 2, A / 2 + s], steps: [`PQRS = ${s} × ${s} = ${A}`, `${A} ÷ 2 = ${A / 2}`, ...st] });
  } };

  /* ═════════════ 4थी गणित: शिष्यवृत्ती मार्गदर्शक पुस्तकातील राहिलेले प्रकार (owner 2026-12-15) ═════════════
     आमचे स्वतःचे प्रश्न व संख्या. late = धड्यांच्या Test 1–4 मध्ये कधीच नाहीत (शिक्षकांचे व्हिडिओ). मराठी + English (numScript फक्त मराठी). */
  const defM = (key, name, gen, o = {}) => { T[key] = { name, gen, late: 1, ...o }; };
  const putM = (lessonStart, key, en = true) => { if (en) S.EN_TYPES.add(key); const row = ((S.GROUPS[4] || {})['गणित'] || []).find(([l]) => l.startsWith(lessonStart)); if (row && !row[1].includes(key)) row[1].push(key); };
  const TR = (mr, en) => t('युक्ती: ' + mr, 'Trick: ' + en);
  const ordS = d => (d % 100 >= 11 && d % 100 <= 13) ? 'th' : ['th', 'st', 'nd', 'rd'][d % 10] || 'th';
  const PLR = [['एकक', 'units'], ['दशक', 'tens'], ['शतक', 'hundreds'], ['हजार', 'thousands'], ['दशहजार', 'ten thousands']];
  const pv = (n, p) => t(`${n} ${PLR[p][0]}`, `${n} ${PLR[p][1]}`);

  defM('regroup', 'संख्या वेगळ्या एककांत — "23 शतक + 15 दशक + 8 एकक", किती दशक = किती एकक', (R, L) => {
    L = L || 2;
    const kind = L === 1 ? R.pick(['sum', 'tens']) : L === 2 ? R.pick(['sum', 'tens', 'back']) : R.pick(['odd', 'odd', 'sum']);
    if (kind === 'sum') {
      const h = R.ri(L === 1 ? 3 : 12, L === 1 ? 9 : 48), d = R.ri(11, L === 1 ? 19 : 45), u = R.ri(L === 1 ? 2 : 11, L === 1 ? 9 : 29), N = 100 * h + 10 * d + u;
      return mk(R, { q: t(`${pv(h, 2)} + ${pv(d, 1)} + ${pv(u, 0)} = किती?`, `${pv(h, 2)} + ${pv(d, 1)} + ${pv(u, 0)} = ?`), a: N, fmt: nf, w: [+`${h}${d}${u}`, 100 * h + d + u, N + 100, N - 10, 100 * h + 10 * d + 10 * u],
        steps: [`${h} × 100 = ${100 * h}`, `${d} × 10 = ${10 * d}`, `${100 * h} + ${10 * d} + ${u} = ${nf(N)}`, TR('प्रत्येक भाग आधी एककांत बदला (शतक × 100, दशक × 10) आणि मगच बेरीज करा — अंक शेजारी शेजारी लिहू नका', 'change every part into units first (hundreds × 100, tens × 10) and then add — do not just write the numbers side by side')] });
    }
    if (kind === 'tens') {
      const X = R.ri(L === 1 ? 23 : 104, L === 1 ? 98 : 2987);
      return mk(R, { q: t(`${nf(X)} दशक म्हणजे किती एकक?`, `${nf(X)} tens make how many units?`), a: 10 * X, fmt: nf, w: [100 * X, X, 10 * X + 10, 1000 * X],
        steps: [t('1 दशक = 10 एकक', '1 ten = 10 units'), `${nf(X)} × 10 = ${nf(10 * X)}`, TR('दशकाचे एकक करताना शेवटी एक शून्य जोडा', 'tens into units: put one zero at the end')] });
    }
    if (kind === 'back') {
      const k = R.pick(['u2t', 'th2t', 'u2h']);
      if (k === 'u2t') { const Y = R.ri(102, 4999) * 10; return mk(R, { q: t(`${nf(Y)} एकक म्हणजे किती दशक?`, `${nf(Y)} units make how many tens?`), a: Y / 10, fmt: nf, w: [Y / 100 === Math.round(Y / 100) ? Y / 100 : Y / 10 + 10, Y * 10, Y / 10 + 1, Y / 10 - 10],
        steps: [t('10 एकक = 1 दशक', '10 units = 1 ten'), `${nf(Y)} ÷ 10 = ${nf(Y / 10)}`, TR('एककांचे दशक करताना शेवटचे एक शून्य काढा', 'units into tens: remove one zero from the end')] }); }
      if (k === 'th2t') { const K = R.ri(2, 45); return mk(R, { q: t(`${K} हजार म्हणजे किती दशक?`, `${K} thousands make how many tens?`), a: 100 * K, fmt: nf, w: [10 * K, 1000 * K, K, 100 * K + 10],
        steps: [t('1 हजार = 100 दशक (1000 ÷ 10)', '1 thousand = 100 tens (1000 ÷ 10)'), `${K} × 100 = ${nf(100 * K)}`, TR('आधी एककांत बदला (× 1000) आणि मग 10 ने भागा', 'first change into units (× 1000), then divide by 10')] }); }
      const Y = R.ri(12, 480) * 100;
      return mk(R, { q: t(`${nf(Y)} एकक म्हणजे किती शतक?`, `${nf(Y)} units make how many hundreds?`), a: Y / 100, fmt: nf, w: [Y / 10, Y * 100, Y / 100 + 10, Y / 100 + 1],
        steps: [t('100 एकक = 1 शतक', '100 units = 1 hundred'), `${nf(Y)} ÷ 100 = ${nf(Y / 100)}`, TR('एककांचे शतक करताना शेवटची दोन शून्ये काढा', 'units into hundreds: remove two zeros from the end')] });
    }
    // वेगळी किंमत असलेले रूप
    const a = R.ri(2, 9), b = R.ri(1, 9), c = R.ri(1, 9), d = R.ri(0, 9); if (c === d) return null;
    const N = 1000 * a + 100 * b + 10 * c + d, j = (...p) => p.filter(([n]) => n).map(([n, pl]) => pv(n, pl)).join(' + ');
    const same = R.shuffle([j([a, 3], [b, 2], [c, 1], [d, 0]), j([10 * a + b, 2], [10 * c + d, 0]), j([100 * a + 10 * b + c, 1], [d, 0]), j([a - 1, 3], [b + 10, 2], [c, 1], [d, 0]), j([a, 3], [b, 2], [c - 1, 1], [d + 10, 0])]).slice(0, 3);
    const bad = R.pick([j([10 * a + b, 2], [10 * d + c, 0]), j([100 * a + 10 * b + d, 1], [c, 0]), ...(b !== c ? [j([a, 3], [c, 2], [b, 1], [d, 0])] : [])]);
    return mk(R, { q: t('खालीलपैकी कोणत्या पर्यायाची किंमत बाकीच्या तिघांपेक्षा वेगळी आहे?', 'Which of the following has a value different from the other three?'), a: bad, w: same,
      steps: [t(`बाकीचे तिन्ही = ${nf(N)}`, `The other three = ${nf(N)}`), t(`‘${bad}’ ची किंमत वेगळी येते`, `‘${bad}’ gives a different value`), TR('प्रत्येक पर्याय एककांत बदलून पाहा (हजार × 1000, शतक × 100, दशक × 10)', 'change each option into units (thousands × 1000, hundreds × 100, tens × 10)')] });
  });
  putM('संख्याज्ञान', 'regroup');

  defM('placeOps', 'स्थानिक किंमत — एकाच अंकाच्या दोन स्थानिक किमतींचा फरक / बेरीज / पट, सर्वांत लहान स्थानिक किंमत', (R, L) => {
    L = L || 2;
    const kind = L === 1 ? R.pick(['diff', 'sum']) : L === 2 ? R.pick(['diff', 'times', 'pvfv']) : R.pick(['times', 'least', 'diff']);
    const d = R.ri(2, 9), others = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== d);
    const build = (len, at) => { const ds = []; for (let i = 0; i < len; i++) ds.push(at.includes(i) ? d : R.pick(i === len - 1 ? others.filter(x => x) : others)); return ds.reduce((s, x, i) => s + x * 10 ** i, 0); };
    if (kind === 'least') {
      const places = R.shuffle([0, 1, 2, 3, 4]).slice(0, 4), nums = places.map(p => build(5, [p])), lo = Math.min(...places), ans = nums[places.indexOf(lo)];
      return mk(R, { q: t(`खालीलपैकी कोणत्या संख्येत ${d} ची स्थानिक किंमत सर्वांत लहान आहे?`, `In which of the following numbers is the place value of ${d} the smallest?`), a: ans, fmt: nf, w: nums.filter(x => x !== ans),
        steps: [nums.map((n, i) => `${nf(n)} → ${nf(d * 10 ** places[i])}`).join(' · '), t(`सर्वांत लहान: ${nf(d * 10 ** lo)} (${nf(ans)})`, `The smallest: ${nf(d * 10 ** lo)} (${nf(ans)})`), TR('अंक जितका उजवीकडे, तितकी त्याची स्थानिक किंमत लहान', 'the further right the digit, the smaller its place value')] });
    }
    const len = L === 1 ? 4 : 5, [p1, p2] = R.shuffle([...Array(len).keys()]).slice(0, 2).sort((x, y) => y - x), N = build(len, [p1, p2]), v1 = d * 10 ** p1, v2 = d * 10 ** p2;
    if (kind === 'times') {
      const a = 10 ** (p1 - p2);
      return mk(R, { q: t(`${nf(N)} या संख्येतील डावीकडील ${d} ची स्थानिक किंमत उजवीकडील ${d} च्या स्थानिक किमतीच्या किती पट आहे?`, `In ${nf(N)}, the place value of the left ${d} is how many times the place value of the right ${d}?`), a, fmt: nf, w: [10, 100, 1000, 10000, p1 - p2].filter(x => x !== a && x > 1),
        steps: [`${nf(v1)} ÷ ${nf(v2)} = ${nf(a)}`, TR('दोन्ही अंकांमध्ये किती स्थाने आहेत ते मोजा — प्रत्येक स्थानाला 10 पट', 'count the places between the two digits — each place is 10 times')] });
    }
    if (kind === 'pvfv') {
      const p = R.ri(1, len - 1), M = build(len, [p]), v = d * 10 ** p;
      return mk(R, { q: t(`${nf(M)} या संख्येतील ${d} ची स्थानिक किंमत आणि दर्शनी किंमत यांतील फरक किती?`, `What is the difference between the place value and the face value of ${d} in ${nf(M)}?`), a: v - d, fmt: nf, w: [v, v + d, d * 10 ** (p - 1) - d || v - 1, v - 10 * d],
        steps: [t(`स्थानिक किंमत = ${nf(v)}, दर्शनी किंमत = ${d}`, `Place value = ${nf(v)}, face value = ${d}`), `${nf(v)} − ${d} = ${nf(v - d)}`, TR('दर्शनी किंमत म्हणजे अंक स्वतः — ती स्थानावर अवलंबून नसते', 'the face value is the digit itself — it does not depend on the place')] });
    }
    const sum = kind === 'sum', a = sum ? v1 + v2 : v1 - v2;
    return mk(R, { q: t(`${nf(N)} या संख्येतील दोन्ही ${d} च्या स्थानिक किमतींची ${sum ? 'बेरीज' : 'वजाबाकी (फरक)'} किती?`, `What is the ${sum ? 'sum' : 'difference'} of the place values of the two ${d}s in ${nf(N)}?`), a, fmt: nf, w: [sum ? v1 - v2 : v1 + v2, 2 * d, d * 10 ** (p1 + 1) - v2, v1, sum ? a + 10 * d : a - 10 * d],
      steps: [t(`डावीकडील ${d} = ${nf(v1)}, उजवीकडील ${d} = ${nf(v2)}`, `Left ${d} = ${nf(v1)}, right ${d} = ${nf(v2)}`), `${nf(v1)} ${sum ? '+' : '−'} ${nf(v2)} = ${nf(a)}`, TR('आधी प्रत्येक अंकाची स्थानिक किंमत लिहा (अंक × स्थान), मग क्रिया करा', 'first write each place value (digit × place), then add or subtract')] });
  });
  putM('संख्याज्ञान', 'placeOps');

  const DEVD = '०१२३४५६७८९', toDev = s => String(s).replace(/[0-9]/g, x => DEVD[x]);
  const digitNear = (n, R) => { const s = String(n), out = new Set(); for (let i = 0; i + 1 < s.length; i++) if (s[i] !== s[i + 1] && !(i === 0 && s[1] === '0')) out.add(+(s.slice(0, i) + s[i + 1] + s[i] + s.slice(i + 2))); for (let i = 0; i < s.length; i++) for (const k of [1, -1]) { const v = +s[i] + k; if (v >= 0 && v <= 9 && !(i === 0 && v === 0)) out.add(+(s.slice(0, i) + v + s.slice(i + 1))); } out.delete(n); return R.shuffle([...out]); };
  defM('numScript', 'देवनागरी (१२३) ↔ आंतरराष्ट्रीय (123) अंक — रूपांतर, चुकीची जोडी, बेरीज', (R, L) => {
    L = L || 2;
    const kind = L === 1 ? R.pick(['d2i', 'i2d']) : L === 2 ? R.pick(['d2i', 'i2d', 'pair']) : R.pick(['sum', 'diff', 'pair']);
    const n = R.ri(L === 1 ? 1001 : 10001, L === 1 ? 9999 : 99999), near = digitNear(n, R);
    const st0 = `देवनागरी अंक: ${DEVD.split('').join(' ')} = 0 1 2 3 4 5 6 7 8 9`;
    if (kind === 'd2i') return mk(R, { q: `${toDev(n)} ही संख्या आंतरराष्ट्रीय अंकांत कशी लिहाल?`, a: String(n), w: near.map(String),
      steps: [st0, `${toDev(n)} = ${n}`, 'युक्ती: डावीकडून एकेक अंक बदला आणि अंकांची संख्या (चार / पाच अंकी) तपासा']});
    if (kind === 'i2d') return mk(R, { q: `${n} ही संख्या देवनागरी अंकांत कशी लिहाल?`, a: toDev(n), w: near.map(toDev),
      steps: [st0, `${n} = ${toDev(n)}`, 'युक्ती: ६ आणि ९, ४ आणि ८, १ आणि ७ यांचे आकार नीट पाहा — इथेच गोंधळ होतो']});
    if (kind === 'pair') {
      const ns = [n, ...[0, 1, 2].map(() => R.ri(L === 1 ? 1001 : 10001, L === 1 ? 9999 : 99999))], bad = `${toDev(ns[0])} = ${near[0]}`;
      return mk(R, { q: 'देवनागरी व आंतरराष्ट्रीय अंकांची चुकीची जोडी ओळखा.', a: bad, w: ns.slice(1).map(x => `${toDev(x)} = ${x}`),
        steps: [st0, `${toDev(ns[0])} = ${ns[0]}, ${near[0]} नाही`, 'युक्ती: प्रत्येक जोडीतील अंक डावीकडून एकेक जुळवून पाहा']});
    }
    const m = R.ri(1001, 9999), sum = kind === 'sum', big = Math.max(n, m), sm = Math.min(n, m), a = sum ? n + m : big - sm;
    const [x, y] = sum ? [n, m] : [big, sm];
    return mk(R, { q: `${toDev(x)} ${sum ? '+' : '−'} ${y} = किती? (उत्तर आंतरराष्ट्रीय अंकांत)`, a, fmt: v => String(v), w: digitNear(a, R),
      steps: [`${toDev(x)} = ${x}`, `${x} ${sum ? '+' : '−'} ${y} = ${a}`, 'युक्ती: आधी दोन्ही संख्या एकाच प्रकारच्या अंकांत लिहा, मग क्रिया करा'] });
  }, { noMrd: true });
  putM('संख्याज्ञान', 'numScript', false);

  // [मोठे एकक, लहान एकक, पट]
  const CU = [[['मी', 'm'], ['सेमी', 'cm'], 100], [['सेमी', 'cm'], ['मिमी', 'mm'], 10], [['किमी', 'km'], ['मी', 'm'], 1000], [['कि.ग्रॅ.', 'kg'], ['ग्रॅ.', 'g'], 1000], [['लीटर', 'l'], ['मिली', 'ml'], 1000]];
  const FW = [[1, 4, 'पाव', 'a quarter of a'], [1, 2, 'अर्धा', 'half a'], [3, 4, 'पाऊण', 'three quarters of a'], [3, 2, 'दीड', 'one and a half'], [5, 2, 'अडीच', 'two and a half'], [7, 2, 'साडेतीन', 'three and a half']];
  defM('convert', 'लांबी, वजन, धारकता — मी-सेमी-मिमी, पाव / दीड / अडीच एकक, चुकीचे रूपांतर', (R, L) => {
    L = L || 2;
    const [B, Sm, f] = R.pick(L === 1 ? CU.slice(0, 3) : CU), U1 = t(B[0], B[1]), U2 = t(Sm[0], Sm[1]), kind = L === 1 ? R.pick(['mixed', 'frac']) : L === 2 ? R.pick(['mixed', 'frac', 'back']) : R.pick(['pair', 'frac', 'back']);
    const fm = v => `${nf(v)} ${U2}`, base = t(`1 ${U1} = ${f} ${U2}`, `1 ${U1} = ${f} ${U2}`);
    if (kind === 'mixed') {
      const a = R.ri(2, 19), b = R.ri(1, f - 1), A = a * f + b;
      return mk(R, { q: t(`${a} ${U1} ${b} ${U2} = किती ${U2}?`, `${a} ${U1} ${b} ${U2} = how many ${U2}?`), a: A, fmt: fm, w: [a * f * 10 + b, +`${a}${b}`, a * f + b * 10, A + f, (a + 1) * f + b],
        steps: [base, `${a} × ${f} = ${a * f}`, `${a * f} + ${b} = ${nf(A)} ${U2}`, TR(`${U1} चे ${U2} करताना ${f} ने गुणा आणि मग उरलेले ${U2} मिळवा`, `to change ${U1} into ${U2} multiply by ${f}, then add the extra ${U2}`)] });
    }
    if (kind === 'frac') {
      const ok = FW.filter(([p, q]) => (p * f) % q === 0), [p, q, mr, en] = R.pick(ok), A = p * f / q;
      return mk(R, { q: t(`${mr} ${U1} म्हणजे किती ${U2}?`, `How many ${U2} are there in ${en} ${U1}?`), a: A, fmt: fm, w: [p * f, f / q === Math.round(f / q) ? f / q : A + f, A + f / 2 === Math.round(A + f / 2) ? A + f / 2 : A * 2, A * 10, Math.floor(p / q) * f || A + f],
        steps: [base, t(`${mr} = ${p}/${q} → ${f} × ${p} ÷ ${q} = ${A}`, `${en} = ${p}/${q} → ${f} × ${p} ÷ ${q} = ${A}`), TR('पाव = 1/4, अर्धा = 1/2, पाऊण = 3/4, दीड = 1½, अडीच = 2½, साडेतीन = 3½', 'quarter = 1/4, half = 1/2, three quarters = 3/4, one and a half = 1½, two and a half = 2½')] });
    }
    if (kind === 'back') {
      const a = R.ri(2, 19), b = R.ri(1, f - 1), A = a * f + b, txt = (x, y) => `${x} ${U1} ${y} ${U2}`;
      const w = [txt(Math.floor(A / 100), A % 100), txt(a * 10, b), txt(a, b * 10), txt(a + 1, b), txt(a, f - b)].filter(s => s !== txt(a, b));
      return mk(R, { q: t(`${nf(A)} ${U2} = किती ${U1} किती ${U2}?`, `${nf(A)} ${U2} = how many ${U1} and ${U2}?`), a: txt(a, b), w,
        steps: [base, `${nf(A)} ÷ ${f} = ${a}, ${t('बाकी', 'remainder')} ${b}`, txt(a, b), TR(`${f} ने भागा — भागाकार = ${U1}, बाकी = ${U2}`, `divide by ${f} — the quotient is ${U1}, the remainder is ${U2}`)] });
    }
    const rows = R.shuffle(CU).slice(0, 4).map(([b, s, g]) => [t(b[0], b[1]), t(s[0], s[1]), g, R.ri(2, 9)]), [bu, su, g, k] = rows[0];
    const wrongV = R.pick([k * g * 10, k * g / 10]), bad = `${k} ${bu} = ${nf(wrongV)} ${su}`;
    return mk(R, { q: t('खालीलपैकी चुकीचे रूपांतर कोणते?', 'Which of the following conversions is wrong?'), a: bad, w: rows.slice(1).map(([b, s, gg, kk]) => `${kk} ${b} = ${nf(kk * gg)} ${s}`),
      steps: [t(`1 ${bu} = ${g} ${su}`, `1 ${bu} = ${g} ${su}`), `${k} ${bu} = ${nf(k * g)} ${su}`, TR('प्रत्येक पर्यायात शून्ये मोजा — मी→सेमी दोन, सेमी→मिमी एक, किमी→मी / कि.ग्रॅ.→ग्रॅ. / लीटर→मिली तीन', 'count the zeros — m→cm two, cm→mm one, km→m, kg→g and l→ml three')] });
  });
  putM('मापन', 'convert');

  defM('massStory', 'वजन व अंतराची शाब्दिक उदाहरणे — रिकाम्या डब्याचे वजन, कि.ग्रॅ.–ग्रॅ. मिसळून, ताशी वेग', (R, L) => {
    L = L || 2;
    const kind = L === 1 ? R.pick(['box', 'three']) : L === 2 ? R.pick(['box', 'three', 'speed']) : R.pick(['box', 'speed', 'left']);
    const kg = v => v % 1000 ? t(`${Math.floor(v / 1000)} कि.ग्रॅ. ${v % 1000} ग्रॅ.`, `${Math.floor(v / 1000)} kg ${v % 1000} g`) : t(`${v / 1000} कि.ग्रॅ.`, `${v / 1000} kg`), G = v => t(`${nf(v)} ग्रॅ.`, `${nf(v)} g`), K = R.pick(KIDS);
    if (kind === 'box') {
      const n = R.ri(4, 12), w = R.pick([125, 150, 200, 250, 300, 400, 500]), box = R.ri(3, 18) * 25, T = n * w + box;
      const it = R.pick([['साबणाच्या वड्या', 'soap bars'], ['बिस्किटांचे पुडे', 'biscuit packets'], ['चहाचे पुडे', 'tea packets'], ['पुस्तके', 'books']]);
      return mk(R, { q: t(`एका खोक्यात ${n} ${it[0]} आहेत; प्रत्येकाचे वजन ${w} ग्रॅ. आहे. भरलेल्या खोक्याचे वजन ${kg(T)} आहे. तर रिकाम्या खोक्याचे वजन किती?`, `A box holds ${n} ${it[1]} of ${w} g each. The full box weighs ${kg(T)}. What is the weight of the empty box?`), a: box, fmt: G, w: [T - w, n * w, box + w, T - n * w * 10 > 0 ? T - n * w * 10 : box + 100, box + 50],
        steps: [`${n} × ${w} = ${G(n * w)}`, `${kg(T)} = ${G(T)}`, `${nf(T)} − ${nf(n * w)} = ${G(box)}`, TR('आधी सर्व वजन ग्रॅममध्ये बदला; एकूण वजनातून आतल्या वस्तूंचे वजन वजा केले की रिकामा डबा उरतो', 'change every weight into grams first; total − things inside = the empty box')] });
    }
    if (kind === 'three' || kind === 'left') {
      const ws = [0, 1, 2].map(() => R.ri(1, 4) * 1000 + R.ri(1, 19) * 50), s = ws[0] + ws[1] + ws[2], its = R.shuffle([['तांदूळ', 'rice'], ['साखर', 'sugar'], ['गहू', 'wheat'], ['डाळ', 'dal'], ['बटाटे', 'potatoes']]).slice(0, 3);
      const list = ws.map((x, i) => `${t(its[i][0], its[i][1])} ${kg(x)}`).join(', ');
      if (kind === 'three') return mk(R, { q: t(`${kidN(K)}च्या आईने बाजारातून ${list} आणले. तर एकूण वजन किती?`, `${kidN(K)}'s mother bought ${list}. What is the total weight?`), a: kg(s), w: [kg(s + 1000), kg(s - 100), kg(s + 50), kg(s - 1000), kg(s + 100)].filter(x => x !== kg(s)),
        steps: [`${ws.map(nf).join(' + ')} = ${G(s)}`, kg(s), TR('कि.ग्रॅ. आणि ग्रॅ. वेगवेगळे मिळवा; ग्रॅ. 1000 च्या पुढे गेले तर 1 कि.ग्रॅ. पुढे न्या', 'add kg and g separately; if the grams reach 1000, carry 1 kg')] });
      const bag = (Math.floor(s / 1000) + R.ri(1, 3)) * 1000;
      return mk(R, { q: t(`${bag / 1000} कि.ग्रॅ. क्षमतेच्या पिशवीत ${list} भरले. पिशवीत आणखी किती वजन मावेल?`, `A bag can hold ${bag / 1000} kg. ${list} were put in it. How much more weight can it hold?`), a: kg(bag - s), w: [kg(bag - s + 1000), kg(bag - s + 100), kg(Math.max(50, bag - s - 50)), kg(s - bag + 2000 > 0 ? s - bag + 2000 : bag - s + 500)].filter(x => x !== kg(bag - s)),
        steps: [`${ws.map(nf).join(' + ')} = ${G(s)}`, `${nf(bag)} − ${nf(s)} = ${G(bag - s)} = ${kg(bag - s)}`, TR('सर्व वजन ग्रॅममध्ये बदलून बेरीज-वजाबाकी करा आणि शेवटी पुन्हा कि.ग्रॅ.–ग्रॅ. मध्ये लिहा', 'change everything into grams, add or subtract, then write the answer back in kg and g')] });
    }
    const v = R.pick([30, 40, 45, 50, 60, 80]), h = R.ri(1, 4), m = R.pick([15, 30, 45]), d = v * h + v * m / 60;
    if (d !== Math.round(d)) return null;
    const veh = R.pick([['बस', 'A bus'], ['मोटार', 'A car'], ['ट्रक', 'A truck']]);
    return mk(R, { q: t(`${veh[0]} ताशी ${v} किमी वेगाने जाते. ती ${h} तास ${m} मिनिटांत किती अंतर जाईल?`, `${veh[1]} goes at ${v} km per hour. How far will it go in ${h} hours ${m} minutes?`), a: d, fmt: x => t(`${x} किमी`, `${x} km`), w: [v * h, v * (h + 1), v * h + m, d + v / 2 === Math.round(d + v / 2) ? d + v / 2 : d + 10],
      steps: [`${v} × ${h} = ${v * h}`, t(`${m} मिनिटे = ${m}/60 तास → ${v} × ${m} ÷ 60 = ${v * m / 60}`, `${m} minutes = ${m}/60 hour → ${v} × ${m} ÷ 60 = ${v * m / 60}`), `${v * h} + ${v * m / 60} = ${d}`, TR('ताशी वेग × तास = अंतर; पाव तास (15 मि.) = वेगाचा एक चतुर्थांश, अर्धा तास = अर्धा', 'speed per hour × hours = distance; 15 minutes = a quarter of the speed, 30 minutes = half')] });
  });
  putM('मापन', 'massStory');

  defM('triNum', 'त्रिकोणी संख्या (1, 3, 6, 10 …), वर्गसंख्येचा एकक अंक', (R, L) => {
    L = L || 2;
    const T_ = n => n * (n + 1) / 2, isT = x => { for (let n = 1; T_(n) <= x; n++) if (T_(n) === x) return true; return false; };
    const kind = L === 1 ? R.pick(['nth', 'sum']) : L === 2 ? R.pick(['nth', 'odd', 'sqd']) : R.pick(['diff', 'odd', 'sqd', 'sq']);
    const ord = n => t(`${n} वी`, `${n}${ordS(n)}`), dots = t('त्रिकोणी संख्या = 1, 3, 6, 10, 15, 21 … (प्रत्येक वेळी 2, 3, 4, 5 … ने वाढते)', 'Triangular numbers = 1, 3, 6, 10, 15, 21 … (they grow by 2, 3, 4, 5 …)');
    if (kind === 'nth') {
      const n = R.ri(L === 1 ? 4 : 7, L === 1 ? 9 : 16);
      return mk(R, { q: t(`${ord(n)} त्रिकोणी संख्या कोणती?`, `What is the ${ord(n)} triangular number?`), a: T_(n), w: [T_(n - 1), T_(n + 1), n * n, n * (n - 1), 2 * n + 1],
        steps: [dots, `1 + 2 + … + ${n} = ${n} × ${n + 1} ÷ 2 = ${T_(n)}`, TR('n वी त्रिकोणी संख्या = n × (n + 1) ÷ 2', 'the nth triangular number = n × (n + 1) ÷ 2')] });
    }
    if (kind === 'sum') {
      const n = R.ri(5, 15);
      return mk(R, { q: t(`1 + 2 + 3 + … + ${n} = किती?`, `1 + 2 + 3 + … + ${n} = ?`), a: T_(n), w: [n * n, T_(n - 1), T_(n + 1), n * (n - 1)],
        steps: [`${n} × ${n + 1} ÷ 2 = ${T_(n)}`, t(`हीच ${ord(n)} त्रिकोणी संख्या`, `This is the ${ord(n)} triangular number`), TR('शेवटची संख्या × तिच्या पुढची संख्या ÷ 2', 'last number × the next number ÷ 2')] });
    }
    if (kind === 'diff') {
      const n = R.ri(6, 15), m = R.ri(2, n - 2), a = T_(n) - T_(m);
      return mk(R, { q: t(`${ord(n)} आणि ${ord(m)} त्रिकोणी संख्यांतील फरक किती?`, `What is the difference between the ${ord(n)} and the ${ord(m)} triangular numbers?`), a, w: [T_(n) + T_(m), n * n - m * m, a + n, a - m, T_(n - m)],
        steps: [`${ord(n)} = ${T_(n)}, ${ord(m)} = ${T_(m)}`, `${T_(n)} − ${T_(m)} = ${a}`, TR(`फरक = ${m + 1} + … + ${n} (मधल्या सर्व संख्यांची बेरीज)`, `difference = ${m + 1} + … + ${n} (the numbers in between, added)`)] });
    }
    if (kind === 'odd') {
      const ns = R.shuffle([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]).slice(0, 3).map(T_), not = R.pick(ns.map(x => x + R.pick([1, 2, -1])).filter(x => x > 2 && !isT(x)));
      if (!not) return null;
      return mk(R, { q: t('खालीलपैकी त्रिकोणी संख्या नसलेली संख्या कोणती?', 'Which of the following is not a triangular number?'), a: not, w: ns,
        steps: [dots, t(`${ns.join(', ')} या त्रिकोणी संख्या; ${not} नाही`, `${ns.join(', ')} are triangular; ${not} is not`), TR('1, 3, 6, 10, 15, 21, 28, 36, 45, 55, 66, 78, 91 — ही यादी तोंडपाठ ठेवा', 'keep this list in mind: 1, 3, 6, 10, 15, 21, 28, 36, 45, 55, 66, 78, 91')] });
    }
    if (kind === 'sqd') {
      const a = R.pick([2, 3, 7, 8]);
      return mk(R, { q: t('पूर्ण वर्गसंख्येचा एकक अंक खालीलपैकी कोणता कधीच नसतो?', 'Which of the following can never be the units digit of a perfect square?'), a, w: R.shuffle([0, 1, 4, 5, 6, 9]),
        steps: [t('1², 2², … 9², 10² यांचे एकक अंक: 1, 4, 9, 6, 5, 6, 9, 4, 1, 0', 'Units digits of 1², 2², … 9², 10²: 1, 4, 9, 6, 5, 6, 9, 4, 1, 0'), t(`${a} कधीच येत नाही`, `${a} never comes`), TR('2, 3, 7, 8 ने संपणारी संख्या कधीच पूर्ण वर्ग नसते', 'a number ending in 2, 3, 7 or 8 is never a perfect square')] });
    }
    const sq = R.shuffle([...Array(30).keys()].map(k => (k + 11) ** 2)).slice(0, 3), a = R.ri(11, 40) * 10 + R.pick([2, 3, 7, 8]);
    return mk(R, { q: t('खालीलपैकी कोणती संख्या पूर्ण वर्गसंख्या नाही?', 'Which of the following is not a perfect square?'), a, fmt: nf, w: sq,
      steps: [t(`${nf(a)} चा एकक अंक ${a % 10} — वर्गसंख्येचा एकक अंक कधीच 2, 3, 7, 8 नसतो`, `${nf(a)} ends in ${a % 10} — a perfect square never ends in 2, 3, 7 or 8`), sq.map(x => `${nf(x)} = ${Math.sqrt(x)}²`).join(', '), TR('आधी एकक अंक पाहा — 2, 3, 7, 8 असेल तर ती वर्गसंख्या नाहीच', 'look at the units digit first — 2, 3, 7 or 8 means it is not a square')] });
  });
  putM('विभाज्यता', 'triNum');

  defM('unitDigit', 'गुणाकाराचा एकक अंक — सारख्या एकक अंकाच्या संख्या, गुणाकारातील हरवलेला अंक', (R, L) => {
    L = L || 2;
    const kind = L === 1 ? 'prod' : L === 2 ? R.pick(['prod', 'same']) : R.pick(['same', 'miss']);
    if (kind === 'prod') {
      const ns = [0, 1, L === 1 ? null : 2].filter(x => x !== null).map(() => R.ri(12, 98)), a = ns.reduce((p, x) => p * (x % 10), 1) % 10;
      return mk(R, { q: t(`${ns.join(' × ')} या गुणाकाराचा एकक अंक कोणता?`, `What is the units digit of ${ns.join(' × ')}?`), a: String(a), w: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== a).map(String),
        steps: [t(`फक्त एकक अंक गुणा: ${ns.map(x => x % 10).join(' × ')}`, `Multiply only the units digits: ${ns.map(x => x % 10).join(' × ')}`), t(`त्याचा एकक अंक = ${a}`, `Its units digit = ${a}`), TR('पूर्ण गुणाकार करू नका — एकक अंकांचाच गुणाकार पुरेसा', 'do not multiply the whole numbers — the units digits are enough')] });
    }
    if (kind === 'same') {
      const SOL = { 1: [1, 9], 4: [2, 8], 6: [4, 6], 9: [3, 7], 5: [5] }, target = R.pick(Object.keys(SOL).map(Number)), sols = SOL[target], ans = R.pick(sols);
      const wr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => !sols.includes(x) && x !== 0).map(String);
      return mk(R, { q: t(`दोन संख्यांचा एकक अंक सारखाच आहे आणि त्यांच्या गुणाकाराचा एकक अंक ${target} आहे. तर तो सारखा एकक अंक खालीलपैकी कोणता असू शकतो?`, `Two numbers have the same units digit and the units digit of their product is ${target}. Which of these can that units digit be?`), a: String(ans), w: wr,
        steps: [sols.map(s => `${s} × ${s} = ${s * s}`).join(', '), t(`पर्यायांतील ${ans} बरोबर`, `${ans} from the options is right`), TR('प्रत्येक पर्याय स्वतःशी गुणून एकक अंक पाहा (3×3 = 9, 7×7 = 49)', 'multiply each option by itself and look at the units digit (3×3 = 9, 7×7 = 49)')] });
    }
    const b = R.pick([3, 7, 9]), x = R.ri(2, 9), y = R.ri(1, 9), A = 10 * x + y, C = A * b, cs = String(C);
    if (cs.length < 3) return null;
    const hid = cs.slice(0, -2) + '□' + cs.slice(-1);
    return mk(R, { q: t(`${x}△ × ${b} = ${hid} या गुणाकारात △ च्या जागी कोणता अंक येईल?`, `In ${x}△ × ${b} = ${hid}, which digit comes in place of △?`), a: String(y), w: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(v => v !== y).map(String),
      steps: [t(`△ × ${b} चा एकक अंक = ${cs.slice(-1)} → △ = ${y}`, `units digit of △ × ${b} = ${cs.slice(-1)} → △ = ${y}`), `${A} × ${b} = ${C}`, TR('उत्तराचा एकक अंक पाहा आणि गुणकाच्या पाढ्यात तो एकक अंक कोणत्या अंकाने येतो ते शोधा', 'look at the units digit of the answer and find which digit gives it in the table of the multiplier')] });
  });
  putM('मूलभूत क्रिया', 'unitDigit');

  const LET4 = [['अ', 'A'], ['ब', 'B'], ['क', 'C'], ['ड', 'D']];
  const cryptSols = (rows, sum) => {
    const letters = [...new Set([...rows.join(''), ...sum])], sols = [], m = {}, used = [];
    const val = s => [...s].reduce((v, c) => v * 10 + m[c], 0);
    const rec = i => { if (sols.length > 5) return; if (i === letters.length) { if ([...rows, sum].some(s => m[s[0]] === 0)) return; if (rows.reduce((a, s) => a + val(s), 0) === val(sum)) sols.push({ ...m }); return; }
      for (let d = 0; d < 10; d++) if (!used[d]) { used[d] = 1; m[letters[i]] = d; rec(i + 1); used[d] = 0; } };
    rec(0); return sols;
  };
  const cryptFig = (rows, sum) => {
    const w = Math.max(...rows.map(r => r.length), sum.length), cx = j => 150 - j * 28, line = (s, y) => [...s].reverse().map((c, j) => `<text x="${cx(j)}" y="${y}" font-size="22" text-anchor="middle" ${FONT}>${c}</text>`).join('');
    const H = 40 + rows.length * 30 + 40;
    return svg(180, H, rows.map((r, i) => line(r, 34 + i * 30)).join('') + `<text x="${cx(w) - 4}" y="${34 + (rows.length - 1) * 30}" font-size="22" text-anchor="middle" ${FONT}>+</text>` +
      `<line x1="${cx(w) - 18}" y1="${44 + (rows.length - 1) * 30}" x2="166" y2="${44 + (rows.length - 1) * 30}" stroke="#222" stroke-width="2"/>` + line(sum, 74 + (rows.length - 1) * 30));
  };
  defM('letterCrypt', 'अक्षर-कोडे — अ, ब, क म्हणजे वेगवेगळे अंक (बेरीज)', (R, L) => {
    L = L || 2;
    for (let tr = 0; tr < 300; tr++) {
      const ds = R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]).slice(0, 3), mk2 = () => +(R.pick(ds.filter(Boolean)) + '' + R.pick(ds));
      const ns = L === 3 ? [mk2(), mk2(), mk2()] : [mk2(), mk2()], s = ns.reduce((a, b) => a + b, 0), all = [...ns, s].join('');
      if ([...all].some(c => !ds.includes(+c)) || new Set(all).size !== 3) continue;
      const map = {}; [...new Set(all)].forEach((c, i) => { map[c] = i; });
      const enc = n => [...String(n)].map(c => t(LET4[map[c]][0], LET4[map[c]][1])).join('');
      const rows = ns.map(enc), sum = enc(s), sols = cryptSols(rows, sum);
      if (sols.length !== 1) continue;
      const askSum = L >= 2 && R.r() < 0.5, li = R.ri(0, 2), Ln = t(LET4[li][0], LET4[li][1]), digOf = i => +Object.keys(map).find(c => map[c] === i);
      const ans = askSum ? digOf(0) + digOf(1) + digOf(2) : digOf(li);
      const names = [0, 1, 2].map(i => t(LET4[i][0], LET4[i][1]));
      return mk(R, { fig: cryptFig(rows, sum), q: askSum ? t(`आकृतीतील बेरजेत ${names.join(', ')} ही अक्षरे वेगवेगळे अंक दाखवतात. तर ${names.join(' + ')} = किती?`, `In the addition in the figure, ${names.join(', ')} stand for different digits. What is ${names.join(' + ')}?`)
        : t(`आकृतीतील बेरजेत ${names.join(', ')} ही अक्षरे वेगवेगळे अंक दाखवतात. तर ${Ln} = किती?`, `In the addition in the figure, ${names.join(', ')} stand for different digits. What is ${Ln}?`),
        a: ans, w: askSum ? [ans + 1, ans - 1, ans + 2, ans - 2] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== ans && x !== 0),
        steps: [`${ns.join(' + ')} = ${s}`, names.map((n, i) => `${n} = ${digOf(i)}`).join(', ') + (askSum ? ` → ${names.join(' + ')} = ${ans}` : ''), TR('उत्तरात एक अंक जास्त असेल तर त्याचा पहिला अंक म्हणजे हातचा — दोन संख्यांच्या बेरजेत तो 1 च असतो; मग एकक स्तंभ तपासा', 'if the answer has one digit more, its first digit is the carry — for two numbers it is always 1; then check the units column')] });
    }
    return null;
  });
  putM('मूलभूत क्रिया', 'letterCrypt');

  const MON = [['जानेवारी', 'January', 31], ['फेब्रुवारी', 'February', 28], ['मार्च', 'March', 31], ['एप्रिल', 'April', 30], ['मे', 'May', 31], ['जून', 'June', 30], ['जुलै', 'July', 31], ['ऑगस्ट', 'August', 31], ['सप्टेंबर', 'September', 30], ['ऑक्टोबर', 'October', 31], ['नोव्हेंबर', 'November', 30], ['डिसेंबर', 'December', 31]];
  const leapY = y => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  defM('dateValid', 'दिनांक शक्य आहे का — महिन्याचे दिवस, लीप वर्ष, 29 फेब्रुवारीचे वाढदिवस', (R, L) => {
    L = L || 2;
    const dt = (d, m, y) => `${d} ${t(MON[m][0], MON[m][1])} ${y}`, dim = (m, y) => m === 1 ? (leapY(y) ? 29 : 28) : MON[m][2];
    const valid = () => { const y = R.ri(2001, 2030), m = R.ri(0, 11); return dt(R.ri(Math.max(1, dim(m, y) - 3), dim(m, y)), m, y); };
    const invalid = () => { const k = R.ri(0, 2), y = R.ri(2001, 2030); if (k === 0) { const m = R.pick([3, 5, 8, 10]); return [dt(31, m, y), t(`${MON[m][0]} महिन्यात 30 च दिवस`, `${MON[m][1]} has only 30 days`)]; }
      if (k === 1) return [dt(R.pick([30, 31]), 1, y), t('फेब्रुवारीत 28 किंवा 29 च दिवस', 'February has only 28 or 29 days')];
      const yy = R.pick([2001, 2002, 2003, 2005, 2006, 2007, 2009, 2010, 2011, 2013, 2014, 2015, 2017, 2018, 2019, 2021, 2022, 2023, 2025, 2026, 2027]); return [dt(29, 1, yy), t(`${yy} हे लीप वर्ष नाही (4 ने भाग जात नाही)`, `${yy} is not a leap year (not divisible by 4)`)]; };
    const kind = L === 1 ? 'ok' : L === 2 ? R.pick(['ok', 'bad', 'bday']) : R.pick(['bday', 'nth', 'leap']);
    if (kind === 'ok') {
      const a = valid(), bads = [invalid(), invalid(), invalid(), invalid()];
      return mk(R, { q: t('खालीलपैकी कोणता दिनांक शक्य आहे?', 'Which of the following dates is possible?'), a, w: bads.map(b => b[0]),
        steps: [t(`शक्य दिनांक: ${a}`, `Possible date: ${a}`), ...[...new Set(bads.map(b => `${b[0]}: ${b[1]}`))].slice(0, 2)].concat(TR('30 दिवसांचे महिने: एप्रिल, जून, सप्टेंबर, नोव्हेंबर; फेब्रुवारी 28 (लीप वर्षात 29)', 'months of 30 days: April, June, September, November; February has 28 (29 in a leap year)')) });
    }
    if (kind === 'bad') {
      const b = invalid();
      return mk(R, { q: t('खालीलपैकी कोणता दिनांक अशक्य आहे?', 'Which of the following dates is not possible?'), a: b[0], w: [valid(), valid(), valid(), valid()],
        steps: [`${b[0]}: ${b[1]}`, TR('30 दिवसांचे महिने: एप्रिल, जून, सप्टेंबर, नोव्हेंबर; फेब्रुवारी 28 (लीप वर्षात 29)', 'months of 30 days: April, June, September, November; February has 28 (29 in a leap year)')] });
    }
    if (kind === 'leap') {
      const a = R.pick([1996, 2000, 2004, 2008, 2012, 2016, 2020, 2024]), w = [1900, 2100, R.pick([2002, 2006, 2010, 2014, 2018, 2022]), R.pick([1998, 2003, 2007, 2011, 2015, 2019, 2025])];
      return mk(R, { q: t('खालीलपैकी कोणत्या वर्षी 29 फेब्रुवारी हा दिनांक होता / असेल?', 'In which of these years is there a 29th February?'), a, w,
        steps: [t(`${a} ला 4 ने भाग जातो → लीप वर्ष`, `${a} is divisible by 4 → a leap year`), t('1900, 2100 ही शतक-वर्षे 400 ने विभाज्य नाहीत, म्हणून लीप वर्षे नाहीत', '1900 and 2100 are century years not divisible by 400, so they are not leap years'), TR('शतक-वर्ष (00 ने संपणारे) असेल तर 400 ने भाग जातो का ते पाहा', 'for a century year (ending in 00) check division by 400')] });
    }
    const Y = R.pick([2000, 2004, 2008, 2012, 2016]), K = R.pick(KIDS);
    if (kind === 'nth') {
      const n = R.ri(2, 6), a = Y + 4 * n;
      return mk(R, { q: t(`${kidN(K)}चा जन्म 29 फेब्रुवारी ${Y} रोजी झाला. ${his(K, 'त्याचा', 'तिचा')} ${n} वा ‘29 फेब्रुवारीचा’ वाढदिवस कोणत्या वर्षी येईल?`, `${kidN(K)} was born on 29 February ${Y}. In which year will ${gp(K, 'his', 'her')} ${n}${ordS(n)} birthday on 29 February come?`), a, w: [Y + n, a - 4, a + 4, Y + 4 * n + 1],
        steps: [t('29 फेब्रुवारी दर 4 वर्षांनी येते', '29 February comes once in 4 years'), `${Y} + 4 × ${n} = ${a}`, TR('लीप वर्षे 4-4 वर्षांनी: जन्मवर्षात 4 मिळवत जा', 'leap years come every 4 years: keep adding 4 to the birth year')] });
    }
    const N = R.ri(9, 24), till = Y + N, cnt = [...Array(N).keys()].map(i => Y + 1 + i).filter(leapY).length;
    return mk(R, { q: t(`${kidN(K)}चा जन्म 29 फेब्रुवारी ${Y} रोजी झाला. ${till} च्या मार्च महिन्यापर्यंत ${his(K, 'त्याने', 'तिने')} किती वेळा 29 फेब्रुवारीलाच वाढदिवस साजरा केला?`, `${kidN(K)} was born on 29 February ${Y}. Up to March ${till}, how many times could ${gp(K, 'he', 'she')} celebrate the birthday on 29 February itself?`), a: cnt, w: [N, Math.floor(N / 4) + 1 === cnt ? cnt + 1 : Math.floor(N / 4) + 1, cnt - 1, N - cnt],
      steps: [t(`${Y + 1} ते ${till} मधील लीप वर्षे: ${[...Array(N).keys()].map(i => Y + 1 + i).filter(leapY).join(', ')}`, `Leap years from ${Y + 1} to ${till}: ${[...Array(N).keys()].map(i => Y + 1 + i).filter(leapY).join(', ')}`), t(`म्हणून ${cnt} वेळा`, `So ${cnt} times`), TR('जन्माचे वर्ष सोडून पुढची लीप वर्षे मोजा', 'leave out the birth year and count the leap years after it')] });
  });
  putM('वेळ व दिनदर्शिका', 'dateValid');

  defM('perimStory', 'परिमितीची उदाहरणे — मैदानाला फेऱ्या, तार वाकवून दुसरा आकार, परिमितीवरून बाजू', (R, L) => {
    L = L || 2;
    const K = R.pick(KIDS), MU = v => t(`${nf(v)} मी`, `${nf(v)} m`), CMU = v => t(`${v} सेमी`, `${v} cm`);
    const kind = L === 1 ? R.pick(['rounds', 'side']) : L === 2 ? R.pick(['rounds', 'wire', 'pb', 'side']) : R.pick(['wire', 'lb', 'pb']);
    if (kind === 'rounds') {
      const sq = L === 1, l = R.ri(L === 1 ? 20 : 30, L === 1 ? 60 : 120), b = sq ? l : R.ri(15, l - 5), k = R.ri(2, 5), P = 2 * (l + b);
      return mk(R, { q: sq ? t(`${l} मी बाजू असलेल्या चौरसाकृती मैदानाला ${kidN(K)}ने ${k} फेऱ्या मारल्या. तर ${his(K, 'तो', 'ती')} एकूण किती मीटर चालला?`, `${kidN(K)} walked ${k} rounds of a square ground of side ${l} m. How many metres did ${gp(K, 'he', 'she')} walk in all?`)
        : t(`एका आयताकृती मैदानाची लांबी ${l} मी व रुंदी ${b} मी आहे. ${kidN(K)}ने मैदानाला ${k} फेऱ्या मारल्या, तर ${his(K, 'तो', 'ती')} एकूण किती मीटर चालला?`, `A rectangular ground is ${l} m long and ${b} m wide. ${kidN(K)} walked ${k} rounds of it. How many metres did ${gp(K, 'he', 'she')} walk in all?`),
        a: k * P, fmt: MU, w: [P, k * (l + b), (k + 1) * P, k * P / 2 === Math.round(k * P / 2) ? k * P / 2 : k * P + 10, k * l * b],
        steps: [sq ? t(`एका फेरीचे अंतर = परिमिती = 4 × ${l} = ${P} मी`, `One round = perimeter = 4 × ${l} = ${P} m`) : t(`एका फेरीचे अंतर = परिमिती = 2 × (${l} + ${b}) = ${P} मी`, `One round = perimeter = 2 × (${l} + ${b}) = ${P} m`), `${k} × ${P} = ${nf(k * P)}`, TR('एक फेरी = परिमिती; मग फेऱ्यांच्या संख्येने गुणा', 'one round = the perimeter; then multiply by the number of rounds')] });
    }
    if (kind === 'side') {
      const s = R.ri(15, 90), k = R.ri(2, 5), D = 4 * s * k;
      return mk(R, { q: t(`एका चौरसाकृती बागेला ${k} फेऱ्या मारल्यावर ${kidN(K)} ${nf(D)} मी ${his(K, 'चालला', 'चालली')}. तर बागेची एक बाजू किती?`, `After ${k} rounds of a square garden ${kidN(K)} walked ${nf(D)} m. What is one side of the garden?`), a: s, fmt: MU, w: [D / k, D / 4, s * 2, D / (2 * k)],
        steps: [`${t('एक फेरी', 'One round')} = ${nf(D)} ÷ ${k} = ${4 * s}`, `${t('बाजू', 'Side')} = ${4 * s} ÷ 4 = ${s}`, TR('आधी एकूण अंतराला फेऱ्यांनी भागा (परिमिती) आणि मग चौरस असल्याने 4 ने', 'divide the total by the number of rounds (perimeter), then by 4 for a square')] });
    }
    if (kind === 'wire') {
      const s = R.ri(8, 30), l = R.ri(s + 1, 2 * s - 2), b = 2 * s - l, toSq = L === 3 && R.r() < 0.5;
      if (toSq) { const P = 2 * (l + b); if (P % 4) return null;
        return mk(R, { q: t(`${l} सेमी लांब व ${b} सेमी रुंद आयताच्या आकारात वाकवलेली तार सरळ करून तिचा चौरस बनवला. चौरसाची बाजू किती?`, `A wire bent into a rectangle ${l} cm long and ${b} cm wide is straightened and bent into a square. What is the side of the square?`), a: P / 4, fmt: CMU, w: [P / 2, l - b, (l + b), P],
          steps: [t(`तारेची लांबी = आयताची परिमिती = 2 × (${l} + ${b}) = ${P} सेमी`, `Length of wire = perimeter of rectangle = 2 × (${l} + ${b}) = ${P} cm`), `${P} ÷ 4 = ${P / 4}`, TR('तार तीच राहते — दोन्ही आकारांची परिमिती सारखी', 'the wire stays the same — both shapes have the same perimeter')] }); }
      return mk(R, { q: t(`${s} सेमी बाजू असलेल्या चौरसाच्या आकारात वाकवलेली तार सरळ करून तिचा ${l} सेमी लांबीचा आयत बनवला. आयताची रुंदी किती?`, `A wire bent into a square of side ${s} cm is straightened and bent into a rectangle ${l} cm long. What is the breadth of the rectangle?`), a: b, fmt: CMU, w: [s, 4 * s - l, l - s === b ? b + 2 : l - s, 4 * s - 2 * l > 0 ? 4 * s - 2 * l : b + 1],
        steps: [t(`तारेची लांबी = 4 × ${s} = ${4 * s} सेमी`, `Length of wire = 4 × ${s} = ${4 * s} cm`), t(`लांबी + रुंदी = ${4 * s} ÷ 2 = ${2 * s} → रुंदी = ${2 * s} − ${l} = ${b}`, `length + breadth = ${4 * s} ÷ 2 = ${2 * s} → breadth = ${2 * s} − ${l} = ${b}`), TR('तार तीच राहते — दोन्ही आकारांची परिमिती सारखी', 'the wire stays the same — both shapes have the same perimeter')] });
    }
    if (kind === 'pb') {
      const l = R.ri(12, 80), b = R.ri(5, l - 3), P = 2 * (l + b);
      return mk(R, { q: t(`एका आयताची परिमिती ${P} मी व लांबी ${l} मी आहे. तर त्याची रुंदी किती?`, `The perimeter of a rectangle is ${P} m and its length is ${l} m. What is its breadth?`), a: b, fmt: MU, w: [P - l, P / 2, P - 2 * l, l - b === b ? b + 3 : l - b],
        steps: [`${P} ÷ 2 = ${l + b} (${t('लांबी + रुंदी', 'length + breadth')})`, `${l + b} − ${l} = ${b}`, TR('परिमितीचे अर्धे = लांबी + रुंदी', 'half the perimeter = length + breadth')] });
    }
    const l = R.ri(6, 20), b = R.ri(3, l - 1), P = 2 * (l + b), A = l * b, f = (x, y) => t(`लांबी ${x} मी, रुंदी ${y} मी`, `length ${x} m, breadth ${y} m`);
    const pairsA = []; for (let x = b + 1; x <= A; x++) if (A % x === 0 && x !== l && A / x < x) pairsA.push([x, A / x]);
    const w = [f(l + 1, b - 1), f(l + 2, b - 2), ...pairsA.map(([x, y]) => f(x, y))].filter((s, i) => i > 1 || (b - 1 - i) > 0);
    return mk(R, { q: t(`एका आयताची परिमिती ${P} मी आणि क्षेत्रफळ ${A} चौ.मी. आहे. तर त्याची लांबी व रुंदी किती?`, `The perimeter of a rectangle is ${P} m and its area is ${A} sq.m. What are its length and breadth?`), a: f(l, b), w,
      steps: [t(`लांबी + रुंदी = ${P} ÷ 2 = ${l + b}`, `length + breadth = ${P} ÷ 2 = ${l + b}`), t(`लांबी × रुंदी = ${A} → ${l} × ${b}`, `length × breadth = ${A} → ${l} × ${b}`), TR('बेरीज = परिमितीचे अर्धे आणि गुणाकार = क्षेत्रफळ — दोन्ही अटी पूर्ण करणारी जोडी निवडा', 'sum = half the perimeter and product = area — choose the pair that fits both')] });
  });
  putM('भूमिती', 'perimStory');

  const gridFig = (W, H) => { const c = 24, x0 = 10, y0 = 10; let b = `<rect x="${x0}" y="${y0}" width="${W * c}" height="${H * c}" fill="#fff" stroke="#222" stroke-width="2"/>`;
    for (let i = 0; i < W; i++) b += `<rect x="${x0 + i * c}" y="${y0}" width="${c}" height="${c}" fill="#90caf9" stroke="#222" stroke-width="1"/>`;
    for (let j = 1; j < H; j++) b += `<rect x="${x0}" y="${y0 + j * c}" width="${c}" height="${c}" fill="#90caf9" stroke="#222" stroke-width="1"/>`;
    return svg(W * c + 20, H * c + 20, b); };
  defM('fitCount', 'किती लहान भूखंड / फरशा बसतील — मैदान, खोली, अर्धवट भरलेला आयत (आकृती)', (R, L) => {
    L = L || 2;
    const kind = L === 1 ? R.pick(['plots', 'fig']) : L === 2 ? R.pick(['plots', 'tiles', 'fig']) : R.pick(['tiles', 'fig', 'plots']);
    if (kind === 'plots') {
      const a = R.ri(4, 15), b = R.ri(3, 12), p = R.ri(3, 9), q = R.ri(2, 8), Lm = a * p, Bm = b * q, n = p * q;
      return mk(R, { q: t(`${Lm} मी लांब व ${Bm} मी रुंद शेतात ${a} मी लांब व ${b} मी रुंद असे जास्तीत जास्त किती भूखंड पाडता येतील?`, `A field is ${Lm} m long and ${Bm} m wide. At most how many plots ${a} m long and ${b} m wide can be made in it?`), a: n, w: [p + q, 2 * (p + q), n + p, Lm * Bm / a, n - q],
        steps: [t(`लांबीकडे ${Lm} ÷ ${a} = ${p}, रुंदीकडे ${Bm} ÷ ${b} = ${q}`, `along the length ${Lm} ÷ ${a} = ${p}, along the breadth ${Bm} ÷ ${b} = ${q}`), `${p} × ${q} = ${n}`, TR('मोठ्या क्षेत्रफळाला लहान क्षेत्रफळाने भागले तरी हेच उत्तर येते', 'the big area ÷ the small area gives the same answer')] });
    }
    if (kind === 'tiles') {
      const s = R.pick([20, 25, 50]), Lm = R.ri(2, 6), Bm = R.ri(2, 5), p = 100 * Lm / s, q = 100 * Bm / s, n = p * q;
      return mk(R, { q: t(`${Lm} मी लांब व ${Bm} मी रुंद खोलीच्या जमिनीवर ${s} सेमी बाजूच्या चौरसाकृती फरशा बसवायच्या आहेत. किती फरशा लागतील?`, `Square tiles of side ${s} cm are to be laid on the floor of a room ${Lm} m long and ${Bm} m wide. How many tiles are needed?`), a: n, fmt: nf, w: [Lm * Bm, p + q, n / 2 === Math.round(n / 2) ? n / 2 : n + p, n * 10, 2 * (p + q)],
        steps: [t(`${Lm} मी = ${100 * Lm} सेमी → ${100 * Lm} ÷ ${s} = ${p}; ${Bm} मी = ${100 * Bm} सेमी → ${100 * Bm} ÷ ${s} = ${q}`, `${Lm} m = ${100 * Lm} cm → ${100 * Lm} ÷ ${s} = ${p}; ${Bm} m = ${100 * Bm} cm → ${100 * Bm} ÷ ${s} = ${q}`), `${p} × ${q} = ${nf(n)}`, TR('आधी मीटरचे सेंटिमीटर करा — मगच भागाकार', 'change metres into centimetres first — then divide')] });
    }
    const W = R.ri(L === 1 ? 4 : 5, L === 1 ? 6 : 9), H = R.ri(3, L === 1 ? 4 : 6), a = (W - 1) * (H - 1);
    return mk(R, { fig: gridFig(W, H), q: t('आकृतीतील आयत एकाच आकाराच्या चौरसांनी पूर्ण भरायचा आहे. पहिली ओळ आणि पहिला स्तंभ भरला आहे. आणखी किती चौरस लागतील?', 'The rectangle in the figure is to be filled with squares of the same size. The first row and the first column are done. How many more squares are needed?'), a, w: [W * H, W * H - W, W + H - 1, a + W - 1, a - 1],
      steps: [t(`पूर्ण आयत = ${W} × ${H} = ${W * H} चौरस`, `Whole rectangle = ${W} × ${H} = ${W * H} squares`), t(`आधीच भरलेले = ${W} + ${H} − 1 = ${W + H - 1}`, `Already done = ${W} + ${H} − 1 = ${W + H - 1}`), `${W * H} − ${W + H - 1} = ${a}`, TR('कोपऱ्यातील चौरस ओळीत आणि स्तंभात दोन्हीकडे मोजला जातो — तो एकदाच धरा', 'the corner square is in both the row and the column — count it once')] });
  });
  putM('भूमिती', 'fitCount');

  // नावे दिलेला चौकोन: शिरोबिंदू क्रमाने (घड्याळाच्या उलट दिशेने नाही — आकृतीत दिसतात तसे)
  const VSET = [[['अ', 'ब', 'क', 'ड'], ['A', 'B', 'C', 'D']], [['प', 'फ', 'ब', 'भ'], ['P', 'Q', 'R', 'S']], [['क', 'ख', 'ग', 'घ'], ['K', 'L', 'M', 'N']], [['म', 'न', 'र', 'ल'], ['W', 'X', 'Y', 'Z']]];
  const quadFig = (V, rect, R) => { const P = rect ? [[30, 30], [190, 30], [190, 120], [30, 120]] : [[40 + R.ri(0, 20), 28], [180 + R.ri(0, 15), 35], [195, 125], [25, 115 + R.ri(0, 10)]];
    const off = [[-12, -6], [12, -6], [12, 16], [-12, 16]];
    return svg(230, 150, `<polygon points="${P.map(p => p.join(',')).join(' ')}" fill="#fffde7" stroke="#222" stroke-width="2"/>` + P.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#222"/><text x="${p[0] + off[i][0]}" y="${p[1] + off[i][1]}" font-size="16" text-anchor="middle" ${FONT}>${V[i]}</text>`).join('')); };
  defM('polyLabel', 'नावे दिलेला चौकोन — समोरील शिरोबिंदू / बाजू, लगतच्या बाजू, कर्ण, कोनाचे दुसरे नाव', (R, L) => {
    L = L || 2;
    const vs = R.pick(VSET), V = t(vs[0], vs[1]), rect = L === 1 || R.r() < 0.5, nm = V.join('');
    const shape = rect ? t('आयत', 'rectangle') : t('चौकोन', 'quadrilateral'), fig = quadFig(V, rect, R);
    const kind = L === 1 ? R.pick(['oppV', 'oppS']) : L === 2 ? R.pick(['oppS', 'adj', 'diag']) : R.pick(['angle', 'adj', 'diag']);
    const S2 = (i, j) => V[i] + V[j], i0 = R.ri(0, 3), [a, b, c, d] = [0, 1, 2, 3].map(k => (i0 + k) % 4);
    const trick = TR('शिरोबिंदूंची नावे क्रमाने वाचा — लगतचे शेजारी असतात, समोरचे एक सोडून येतात', 'read the vertex names in order — next ones are neighbours, opposite ones skip one');
    if (kind === 'oppV') return mk(R, { fig, q: t(`आकृतीतील ${shape} ${nm} मध्ये शिरोबिंदू ${V[a]} च्या समोरील शिरोबिंदू कोणता?`, `In ${shape} ${nm} in the figure, which vertex is opposite vertex ${V[a]}?`), a: V[c], w: [V[b], V[d], V[a]],
      steps: [t(`${V[a]} चे शेजारी ${V[b]} व ${V[d]}; समोर ${V[c]}`, `${V[a]} has neighbours ${V[b]} and ${V[d]}; opposite is ${V[c]}`), trick] });
    if (kind === 'oppS') return mk(R, { fig, q: t(`आकृतीतील ${shape} ${nm} मध्ये बाजू ${S2(a, b)} ची समोरील बाजू कोणती?`, `In ${shape} ${nm} in the figure, which side is opposite side ${S2(a, b)}?`), a: S2(c, d), w: [S2(b, c), S2(d, a), S2(a, c)],
      steps: [t(`${S2(a, b)} ला ${V[a]} व ${V[b]} हे शिरोबिंदू; उरलेले ${V[c]} व ${V[d]} → समोरील बाजू ${S2(c, d)}`, `${S2(a, b)} uses ${V[a]} and ${V[b]}; the other two are ${V[c]} and ${V[d]} → opposite side ${S2(c, d)}`), trick] });
    if (kind === 'adj') return mk(R, { fig, q: t(`आकृतीतील ${shape} ${nm} मध्ये बाजू ${S2(a, b)} च्या लगतच्या बाजू कोणत्या?`, `In ${shape} ${nm} in the figure, which sides are adjacent to side ${S2(a, b)}?`), a: t(`${S2(b, c)} व ${S2(d, a)}`, `${S2(b, c)} and ${S2(d, a)}`),
      w: [t(`${S2(c, d)} व ${S2(d, a)}`, `${S2(c, d)} and ${S2(d, a)}`), t(`${S2(b, c)} व ${S2(c, d)}`, `${S2(b, c)} and ${S2(c, d)}`), t(`${S2(a, c)} व ${S2(b, d)}`, `${S2(a, c)} and ${S2(b, d)}`)],
      steps: [t(`${S2(a, b)} बरोबर एक शिरोबिंदू सामाईक असलेल्या बाजू: ${S2(b, c)} (${V[b]}) व ${S2(d, a)} (${V[a]})`, `Sides sharing a vertex with ${S2(a, b)}: ${S2(b, c)} (${V[b]}) and ${S2(d, a)} (${V[a]})`), t(`उत्तर: ${S2(b, c)} व ${S2(d, a)}`, `Answer: ${S2(b, c)} and ${S2(d, a)}`), trick] });
    if (kind === 'diag') return mk(R, { fig, q: t(`आकृतीतील ${shape} ${nm} चे कर्ण कोणते?`, `Which are the diagonals of ${shape} ${nm} in the figure?`), a: t(`${S2(0, 2)} व ${S2(1, 3)}`, `${S2(0, 2)} and ${S2(1, 3)}`),
      w: [t(`${S2(0, 1)} व ${S2(2, 3)}`, `${S2(0, 1)} and ${S2(2, 3)}`), t(`${S2(1, 2)} व ${S2(3, 0)}`, `${S2(1, 2)} and ${S2(3, 0)}`), t(`${S2(0, 2)} व ${S2(2, 3)}`, `${S2(0, 2)} and ${S2(2, 3)}`)],
      steps: [t('समोरासमोरचे शिरोबिंदू जोडणारे रेषाखंड म्हणजे कर्ण', 'Line segments joining opposite vertices are the diagonals'), t(`${S2(0, 2)} व ${S2(1, 3)}`, `${S2(0, 2)} and ${S2(1, 3)}`), trick] });
    const ang = (x, y, z) => t(`कोन ${V[x]}${V[y]}${V[z]}`, `angle ${V[x]}${V[y]}${V[z]}`);
    return mk(R, { fig, q: t(`आकृतीतील ${ang(a, b, c)} हा खालीलपैकी कोणत्या नावानेही लिहिता येतो?`, `In the figure, ${ang(a, b, c)} can also be written as which of the following?`), a: ang(c, b, a), w: [ang(b, a, c), ang(a, c, b), ang(b, c, a)],
      steps: [t(`कोनाचा शिरोबिंदू (${V[b]}) नेहमी मधोमध येतो; दोन्ही टोके उलट क्रमाने लिहिली तरी कोन तोच`, `The vertex of the angle (${V[b]}) is always in the middle; the two ends can be written in either order`), ang(c, b, a), TR('कोनाच्या नावात मधले अक्षर बदलू नका', 'never change the middle letter of an angle name')] });
  });
  putM('भूमिती', 'polyLabel');

  defM('circlePos', 'बिंदू वर्तुळाच्या आत / वर / बाहेर, व्यास व जीवा किती काढता येतात', (R, L) => {
    L = L || 2;
    const kind = L === 1 ? 'pos' : L === 2 ? R.pick(['pos', 'many']) : R.pick(['pos', 'count']);
    const POS = [t('वर्तुळाच्या आत', 'inside the circle'), t('वर्तुळावर', 'on the circle'), t('वर्तुळाच्या बाहेर', 'outside the circle'), t('केंद्रावर', 'at the centre')];
    const trick = TR('केंद्रापासूनचे अंतर त्रिज्येशी तुलना करा — कमी: आत, सारखे: वर, जास्त: बाहेर (व्यास दिला असेल तर आधी त्याचे अर्धे करा)', 'compare the distance from the centre with the radius — less: inside, equal: on, more: outside (if the diameter is given, halve it first)');
    if (kind === 'pos') {
      const r = R.ri(3, 15), byD = L >= 2 && R.r() < 0.5, k = R.ri(0, 2), dd = k === 0 ? R.ri(1, r - 1) : k === 1 ? r : R.ri(r + 1, 2 * r);
      return mk(R, { q: byD ? t(`O केंद्र असलेल्या वर्तुळाचा व्यास ${2 * r} सेमी आहे. बिंदू P हा O पासून ${dd} सेमी अंतरावर आहे. तर P कोठे आहे?`, `A circle with centre O has a diameter of ${2 * r} cm. Point P is ${dd} cm from O. Where is P?`)
        : t(`O केंद्र असलेल्या वर्तुळाची त्रिज्या ${r} सेमी आहे. बिंदू P हा O पासून ${dd} सेमी अंतरावर आहे. तर P कोठे आहे?`, `A circle with centre O has a radius of ${r} cm. Point P is ${dd} cm from O. Where is P?`), a: POS[k], w: POS.filter((_, i) => i !== k),
        steps: [byD ? t(`त्रिज्या = ${2 * r} ÷ 2 = ${r} सेमी`, `Radius = ${2 * r} ÷ 2 = ${r} cm`) : t(`त्रिज्या = ${r} सेमी`, `Radius = ${r} cm`), t(`${dd} ${k === 0 ? '<' : k === 1 ? '=' : '>'} ${r} → ${POS[k]}`, `${dd} ${k === 0 ? '<' : k === 1 ? '=' : '>'} ${r} → ${POS[k]}`), trick] });
    }
    if (kind === 'many') {
      const what = R.pick([[t('व्यास', 'diameters')], [t('त्रिज्या', 'radii')], [t('जीवा', 'chords')]])[0], A = t('असंख्य', 'countless');
      return mk(R, { q: t(`एका वर्तुळात किती ${what} काढता येतात?`, `How many ${what} can be drawn in a circle?`), a: A, w: [t('फक्त एक', 'only one'), t('दोन', 'two'), t('चार', 'four'), t('फक्त आठ', 'only eight')],
        steps: [t(`${what}: ${A} — केंद्रातून किंवा वर्तुळावरील बिंदूंमधून कितीही काढता येतात`, `As many ${what} as we like can be drawn → ${A}`), TR('वर्तुळावर बिंदू असंख्य असतात, म्हणून त्यांना जोडणाऱ्या रेषाही असंख्य', 'a circle has countless points, so the lines joining them are countless too')] });
    }
    const r = R.ri(5, 12), ds = [0, 1, 2, 3, 4].map(() => R.ri(1, 2 * r)), inside = ds.filter(x => x < r).length, names = ['P', 'Q', 'R', 'S', 'T'];
    return mk(R, { q: t(`वर्तुळाची त्रिज्या ${r} सेमी आहे. केंद्रापासून P, Q, R, S, T या बिंदूंची अंतरे अनुक्रमे ${ds.join(', ')} सेमी आहेत. तर किती बिंदू वर्तुळाच्या आत आहेत?`, `The radius of a circle is ${r} cm. The distances of points P, Q, R, S, T from the centre are ${ds.join(', ')} cm. How many points are inside the circle?`), a: inside, w: [0, 1, 2, 3, 4, 5].filter(x => x !== inside),
      steps: [t(`${r} पेक्षा कमी अंतरे: ${ds.map((x, i) => x < r ? `${names[i]} (${x})` : '').filter(Boolean).join(', ') || 'एकही नाही'}`, `Distances less than ${r}: ${ds.map((x, i) => x < r ? `${names[i]} (${x})` : '').filter(Boolean).join(', ') || 'none'}`), t(`म्हणून ${inside}`, `So ${inside}`), trick] });
  });
  putM('भूमिती', 'circlePos');

  // मणी-चौकट (abacus) व चिन्ह-संख्या
  const abacus = (ds, R) => { const n = ds.length, gap = 46, W = n * gap + 30, H = 190, lab = [t('ए', 'O'), t('द', 'T'), t('श', 'H'), t('ह', 'Th'), t('दह', 'TTh')];
    let b = `<rect x="8" y="160" width="${W - 16}" height="10" fill="#8d6e63"/>`;
    ds.forEach((d, i) => { const x = 22 + i * gap + 8; b += `<line x1="${x}" y1="20" x2="${x}" y2="160" stroke="#555" stroke-width="3"/>`;
      for (let k = 0; k < d; k++) b += `<ellipse cx="${x}" cy="${152 - k * 13}" rx="12" ry="6" fill="#ef6c00" stroke="#222" stroke-width="1"/>`;
      b += `<text x="${x}" y="186" font-size="13" text-anchor="middle" ${FONT}>${lab[n - 1 - i]}</text>`; });
    return svg(W, H, b); };
  const SYM4 = [['sq', 1000], ['tri', 100], ['cir', 10], ['dot', 1]];
  const symDraw = (k, x, y) => k === 'sq' ? `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" fill="#64b5f6" stroke="#222"/>` : k === 'tri' ? `<path d="M${x},${y - 8} L${x + 8},${y + 7} L${x - 8},${y + 7} Z" fill="#81c784" stroke="#222"/>` : k === 'cir' ? `<circle cx="${x}" cy="${y}" r="7" fill="#ffb74d" stroke="#222"/>` : `<circle cx="${x}" cy="${y}" r="3.5" fill="#222"/>`;
  defM('placeFig', 'आकृतीवरून संख्या — मणी-चौकट (अबॅकस), चिन्हांनी दाखवलेली संख्या', (R, L) => {
    L = L || 2;
    if (L <= 2) {
      const n = L === 1 ? R.pick([3, 4]) : R.pick([4, 5]), ds = [...Array(n).keys()].map(i => i === 0 ? R.ri(1, 9) : (L === 2 && R.r() < 0.3 ? 0 : R.ri(1, 9))), N = +ds.join('');
      const noZero = +ds.filter(Boolean).join(''), rev = +[...ds].reverse().join('');
      return mk(R, { fig: abacus(ds, R), q: t('मणी-चौकटीत दाखवलेली संख्या कोणती?', 'Which number is shown on the abacus?'), a: N, fmt: nf, w: [noZero !== N ? noZero : N + 10 ** (n - 1), rev !== N && String(rev).length === n ? rev : N + 1, N + 10, N - 1, N + 100],
        steps: [t(`उजवीकडून: एकक ${ds[n - 1]}, दशक ${ds[n - 2]}${n > 2 ? `, शतक ${ds[n - 3]}` : ''}${n > 3 ? `, हजार ${ds[n - 4]}` : ''}${n > 4 ? `, दशहजार ${ds[0]}` : ''}`, `From the right: units ${ds[n - 1]}, tens ${ds[n - 2]}${n > 2 ? `, hundreds ${ds[n - 3]}` : ''}${n > 3 ? `, thousands ${ds[n - 4]}` : ''}${n > 4 ? `, ten thousands ${ds[0]}` : ''}`), nf(N), TR('प्रत्येक तारेवरील मणी मोजा; रिकाम्या तारेसाठी 0 लिहायला विसरू नका', 'count the beads on each rod; write 0 for an empty rod')] });
    }
    const cnt = SYM4.map(() => R.ri(0, 9)); cnt[0] = R.ri(1, 6); const N = cnt.reduce((s, c, i) => s + c * SYM4[i][1], 0);
    const order = R.shuffle(SYM4.flatMap(([k], i) => Array(cnt[i]).fill(k)));
    let b = SYM4.map(([k, v], i) => symDraw(k, 18 + i * 70, 18) + `<text x="${30 + i * 70}" y="23" font-size="13" ${FONT}>= ${v}</text>`).join('');
    order.forEach((k, j) => { b += symDraw(k, 18 + (j % 12) * 22, 52 + Math.floor(j / 12) * 22); });
    const fig = svg(290, 60 + Math.ceil(order.length / 12) * 22, b);
    return mk(R, { fig, q: t('चौकटीत दिलेल्या किमती वापरून आकृतीतील सर्व चिन्हांनी दाखवलेली संख्या ओळखा.', 'Using the values given at the top, which number do all the symbols in the figure show?'), a: N, fmt: nf, w: [+cnt.join(''), N + 100, N - 10, N + 1000, N + 9],
      steps: [SYM4.map(([, v], i) => `${cnt[i]} × ${v}`).join(' + '), `= ${nf(N)}`, TR('प्रत्येक प्रकारचे चिन्ह वेगवेगळे मोजा आणि त्याच्या किमतीने गुणा', 'count each kind of symbol separately and multiply by its value')] });
  });
  putM('संख्याज्ञान', 'placeFig');

  defM('numWords2', 'अक्षरी संख्या — लगेच पुढची / मागची संख्या अक्षरांत, चुकीचे वाचन', (R, L) => {
    L = L || 2;
    const n0 = L === 1 ? R.ri(1001, 9998) : R.ri(10001, 99998), n = L >= 2 && R.r() < 0.5 ? Math.floor(n0 / 100) * 100 + R.pick([99, 0]) : n0;
    if (L === 3) {
      const ns = [n, R.ri(10001, 99999), R.ri(10001, 99999), R.ri(10001, 99999)], r = ns[0] % 100;
      if (r < 21 || r % 10 === 0 || r % 11 === 0) return null;
      const sw = Math.floor(ns[0] / 100) * 100 + (r % 10) * 10 + Math.floor(r / 10), bad = `${nf(ns[0])} = ${numW(sw)}`;
      return mk(R, { q: t('खालीलपैकी चुकीचे वाचन कोणते?', 'Which of the following is read wrongly?'), a: bad, w: ns.slice(1).map(x => `${nf(x)} = ${numW(x)}`),
        steps: [`${nf(ns[0])} = ${numW(ns[0])}`, t(`दिलेले वाचन ${nf(sw)} चे आहे`, `The reading given is of ${nf(sw)}`), TR('प्रत्येक पर्यायात शेवटच्या दोन अंकांचे नाव आधी तपासा', 'check the name of the last two digits in every option first')] });
    }
    const next = R.r() < 0.6, a = next ? n + 1 : n - 1;
    if (a < 1000) return null;
    return mk(R, { q: t(`‘${numW(n)}’ या संख्येच्या लगेच ${next ? 'पुढची' : 'मागची'} संख्या अक्षरांत कोणती?`, `Which number comes just ${next ? 'after' : 'before'} ‘${numW(n)}’, in words?`), a: numW(a), w: [numW(next ? n - 1 : n + 1), numW(a + 10), numW(a + 100), numW(next ? n + 10 : n - 10)].filter(x => x !== numW(a)),
      steps: [`${numW(n)} = ${nf(n)}`, `${nf(n)} ${next ? '+' : '−'} 1 = ${nf(a)} = ${numW(a)}`, TR('आधी संख्या अंकांत लिहा, 1 मिळवा / वजा करा आणि मग पुन्हा अक्षरांत वाचा', 'write the number in figures, add or take away 1, then read it in words again')] });
  });
  putM('संख्याज्ञान', 'numWords2');

  // lessons (first in the list so the panel shows them)
  // every type registered here speaks मराठी + English (S.lang) → Admin shows only these for an English paper
  S.EN_TYPES = S.EN_TYPES || new Set();
  const add = (exam, sub, lessonStart, key) => { S.EN_TYPES.add(key); const g = S.GROUPS[exam] && S.GROUPS[exam][sub]; if (!g) return; const row = g.find(([l]) => l.startsWith(lessonStart)); if (row && !row[1].includes(key)) row[1].unshift(key); };
  add(4, 'गणित', 'भूमिती', 'figRect2');
  add(7, 'गणित', 'क्षेत्रफळ', 'figRect2');
  add(4, 'गणित', 'माहितीचे वाचन', 'pictoPair');
  add(4, 'गणित', 'माहितीचे वाचन', 'pictoSet');
  add(7, 'गणित', 'सांख्यिकी', 'pictoPair');
  add(4, 'गणित', 'वेळ व दिनदर्शिका', 'clockPair');
  add(7, 'बुद्धिमत्ता', 'घड्याळ', 'clockPair');
  add(4, 'गणित', 'भूमिती', 'circlePair');
  add(7, 'गणित', 'क्षेत्रफळ', 'circlePair');
  add(4, 'बुद्धिमत्ता', 'कागदाची घडी', 'cubePair');
  add(7, 'बुद्धिमत्ता', 'कागदाची घडी', 'cubePair');
  add(7, 'गणित', 'घनफळ', 'cubePair');
  add(4, 'बुद्धिमत्ता', 'आकृती मोजणी', 'countPair');
  add(7, 'बुद्धिमत्ता', 'आकृती मोजणी', 'countPair');
  add(4, 'गणित', 'भूमिती', 'countPair');
  add(4, 'गणित', 'अपूर्णांक', 'fracPair');
  add(4, 'गणित', 'भूमिती', 'anglePair');
  add(4, 'गणित', 'भूमिती', 'symPair');
  add(4, 'गणित', 'भूमिती', 'solidPair');
  add(4, 'गणित', 'वेळ', 'dayTime');
  add(4, 'गणित', 'वेळ', 'timeUnits');
  add(4, 'गणित', 'मूलभूत क्रिया', 'opErr');
  add(4, 'गणित', 'संख्याज्ञान', 'oddEven2');
  add(4, 'गणित', 'संख्याज्ञान', 'whoRight');
  add(4, 'गणित', 'व्यवहारी उदाहरणे', 'wheels');
  add(4, 'गणित', 'व्यवहारी उदाहरणे', 'wordStory');
  add(4, 'गणित', 'अपूर्णांक', 'fracStory');
  add(4, 'गणित', 'वेळ व दिनदर्शिका', 'festDay');
  add(4, 'गणित', 'संख्याज्ञान', 'numWords');
  add(4, 'गणित', 'संख्याज्ञान', 'expandMix');
  add(4, 'गणित', 'संख्याज्ञान', 'orderPick');
  add(4, 'गणित', 'संख्याज्ञान', 'digitCmp');
  add(4, 'गणित', 'मूलभूत क्रिया', 'sqStory');
  add(4, 'गणित', 'आकृतिबंध', 'next3');
  add(4, 'गणित', 'व्यवहारी उदाहरणे', 'notesQuire');
  add(4, 'बुद्धिमत्ता', 'दिनदर्शिका', 'festDay');
  add(4, 'बुद्धिमत्ता', 'वर्गीकरण', 'groupMatch');
  add(4, 'बुद्धिमत्ता', 'अक्षर-अंक मोजणी', 'pairCond');
  add(4, 'बुद्धिमत्ता', 'अक्षर-अंक मोजणी', 'letterFreq');
  add(4, 'बुद्धिमत्ता', 'अक्षर-अंक मोजणी', 'alphaWord');
  add(4, 'बुद्धिमत्ता', 'दिशा', 'poles');
  add(4, 'बुद्धिमत्ता', 'दिशा', 'compare2');
  add(4, 'बुद्धिमत्ता', 'मालिका', 'seriesDown');
  add(4, 'बुद्धिमत्ता', 'मालिका', 'wrongAlt');
  // 7वी (2026 पेपर): 4थीसाठी बनवलेले प्रकार 7वीलाही लागू + 7-1 चे नवे
  add(7, 'गणित', 'शेकडेवारी', 'm7lossTimes');
  add(7, 'गणित', 'संख्याज्ञान', 'm7intDiff');
  add(7, 'गणित', 'क्षेत्रफळ', 'm7midSquare');
  add(7, 'बुद्धिमत्ता', 'मालिका', 'symSeries');
  add(7, 'बुद्धिमत्ता', 'मालिका', 'seriesDown');
  add(7, 'बुद्धिमत्ता', 'मालिका', 'wrongAlt');
  add(7, 'बुद्धिमत्ता', 'वर्गीकरण', 'groupMatch');
  add(7, 'बुद्धिमत्ता', 'दिनदर्शिका', 'festDay');
  add(7, 'बुद्धिमत्ता', 'अक्षर-अंक मोजणी', 'alphaWord');
  add(7, 'बुद्धिमत्ता', 'अक्षर-अंक मोजणी', 'pairCond');
  add(7, 'बुद्धिमत्ता', 'अक्षर-अंक मोजणी', 'letterFreq');
  add(7, 'बुद्धिमत्ता', 'दिशा', 'compare2');
  add(7, 'बुद्धिमत्ता', 'दिशा', 'poles');
  add(7, 'बुद्धिमत्ता', 'सांकेतिक भाषा', 'symTable');
  add(7, 'बुद्धिमत्ता', 'सांकेतिक भाषा', 'digitCode');
  add(4, 'बुद्धिमत्ता', 'अपूर्ण व लपलेली', 'sameFig');
  add(4, 'बुद्धिमत्ता', 'सांकेतिक भाषा', 'symTable');
  add(4, 'बुद्धिमत्ता', 'सांकेतिक भाषा', 'digitCode');
  add(4, 'बुद्धिमत्ता', 'अक्षर-अंक मोजणी', 'poemCount');
  add(4, 'बुद्धिमत्ता', 'मालिका', 'symSeries');
  add(4, 'बुद्धिमत्ता', 'आकृती मोजणी', 'angleCount');
  // 🔷 आकृतिबंध: its own lesson in 4थी गणित (official syllabus part, 8%)
  S.EN_TYPES.add('patternPair');
  // 7वी गणित व बुद्धिमत्ता (sch7.js, LNG) — English since 2026-12-02; m7mr* = मराठी विषय
  Object.keys(S.T).filter(k => /^(m7|r7)/.test(k) && !/^m7mr/.test(k)).forEach(k => S.EN_TYPES.add(k));
  // the English subject is English already (same questions for every medium) → offered when the Admin picks English
  for (const ex of Object.keys(S.GROUPS)) for (const [, ks] of (S.GROUPS[ex]['English'] || [])) ks.forEach(k => S.EN_TYPES.add(k));
  { const g = S.GROUPS[4] && S.GROUPS[4]['गणित']; if (g && !g.some(([l]) => l === 'आकृतिबंध')) g.push(['आकृतिबंध', ['patternPair']]); }
  ['tet1', 'tet2ms', 'tet2ss'].forEach(e => Object.values(S.GROUPS[e] || {}).forEach(rows => rows.forEach(row => { row[1] = [...new Set(row[1].filter(k => S.T[k]))]; })));   // TET गणित: अस्तित्वात असलेलेच जुने प्रकार
  // ≈ 2 places in a 50-question paper = one figure with its 2 questions
  Object.assign(S.WEIGHT, { m7lossTimes: 1, m7intDiff: 1, m7midSquare: 1, pairCond: 1, letterFreq: 1, alphaWord: 1, poles: 1, compare2: 1, seriesDown: 1, wrongAlt: 1, numWords: 1, expandMix: 1, orderPick: 2, digitCmp: 2, sqStory: 1, next3: 1, notesQuire: 2, festDay: 3, groupMatch: 3, wordStory: 5, fracStory: 3, pictoSet: 3, sameFig: 2, symTable: 4, digitCode: 2, poemCount: 2, symSeries: 2, opErr: 2, oddEven2: 2, whoRight: 2, wheels: 2, dayTime: 2, timeUnits: 2, solidPair: 4, symPair: 4, anglePair: 4, angleCount: 4, fracPair: 4, figRect2: 4, pictoPair: 4, clockPair: 4, circlePair: 4, cubePair: 4, countPair: 4, patternPair: 4 });
  // ═════════════ C टप्पा (owner 2026-12-05): 2026 पेपरमधले उरलेले प्रकार — "engine मध्ये काहीही बाकी नको" ═════════════
  const OPN = ['पहिले', 'दुसरे', 'तिसरे', 'चौथे', 'पाचवे', 'सहावे', 'सातवे'];
  const tx = (x, y, s, size = 20, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" ${FONT}${extra}>${s}</text>`;

  // 4थी गणित प्र. 32: बेरीज / वजाबाकीच्या मांडणीत □ व △ च्या जागी अंक (दोन वेगवेगळ्या चौकटी)
  T.colPuzzle = { name: 'अंक-कोडे: मांडणीत □ व △ च्या जागी अंक', gen(R, L) {
    L = L || 2;
    for (let z = 0; z < 80; z++) {
      const add = R.r() < 0.6, n = L === 1 ? 3 : 4, lo = 10 ** (n - 1), hi = 10 ** n - 1;
      const a = R.ri(lo + 1, hi), b = add ? R.ri(lo, hi) : R.ri(lo, a - 1), c = add ? a + b : a - b;
      if (!add && c < 10) continue;
      const rows = [String(a), String(b), String(c)], width = Math.max(...rows.map(s => s.length));
      const cells = []; rows.forEach((s, ri) => [...s].forEach((d, ci) => cells.push([ri, width - s.length + ci])));
      const [p1, p2] = R.shuffle(cells).slice(0, 2);
      if (p1[1] === p2[1] || (L === 1 && p1[0] === p2[0])) continue;
      const at = (ri, col) => +rows[ri][col - (width - rows[ri].length)], v1 = at(...p1), v2 = at(...p2);
      let sols = 0;
      for (let x = 0; x < 10; x++) for (let y = 0; y < 10; y++) {
        const N = rows.map((s, ri) => [...s].map((d, ci) => { const col = width - s.length + ci; return ri === p1[0] && col === p1[1] ? x : ri === p2[0] && col === p2[1] ? y : +d; }));
        if (N.some(dg => dg.length > 1 && dg[0] === 0)) continue;
        const [A1, B1, C1] = N.map(dg => +dg.join(''));
        if (add ? A1 + B1 === C1 : A1 - B1 === C1) sols++;
      }
      if (sols !== 1) continue;
      const cw = 24, W = (width + 1) * cw + 24, top = 32, H = 112;
      let body = `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="#fff" stroke="#bbb" stroke-width="1"/>`;
      rows.forEach((s, ri) => { const y = ri === 0 ? top : ri === 1 ? top + 30 : top + 70; [...s].forEach((d, ci) => { const col = width - s.length + ci, x = 12 + (col + 1) * cw + cw / 2;
        body += tx(x, y, ri === p1[0] && col === p1[1] ? '□' : ri === p2[0] && col === p2[1] ? '△' : d, 21); }); });
      body += tx(12 + cw / 2, top + 30, add ? '+' : '−', 22) + `<line x1="10" y1="${top + 42}" x2="${W - 10}" y2="${top + 42}" stroke="#111" stroke-width="1.8"/>`;
      const A = `${v1}, ${v2}`;
      return mk(R, { q: t('दिलेल्या उदाहरणात □ व △ यांच्या जागी अनुक्रमे कोणते अंक येतील?', 'Which digits will replace □ and △ respectively in the given example?'), fig: svg(W, H, body), a: A,
        w: [`${v2}, ${v1}`, `${(v1 + 1) % 10}, ${v2}`, `${v1}, ${(v2 + 9) % 10}`, `${(v1 + 9) % 10}, ${(v2 + 1) % 10}`],
        steps: [`${a} ${add ? '+' : '−'} ${b} = ${c}`, t(`□ = ${v1}, △ = ${v2}`, `□ = ${v1}, △ = ${v2}`), t('युक्ती: एकक स्थानापासून सुरुवात करा — प्रत्येक स्तंभात एकच अनोळखी अंक, हातचा लक्षात ठेवा', 'Trick: start from the units column — one unknown digit in a column; remember the carry')] });
    }
    return null;
  } };

  // 4थी गणित प्र. 44: भागाकाराच्या मांडणीत रिकाम्या जागी अंक
  T.divLayout = { name: 'भागाकाराची मांडणी: □ च्या जागी अंक', gen(R, L) {
    L = L || 2;
    for (let z = 0; z < 80; z++) {
      const d = R.ri(L === 1 ? 3 : 4, 9), N = R.ri(100, 999), ds = String(N);
      if (+ds[0] >= d) continue;
      const P1 = +ds.slice(0, 2), q1 = Math.floor(P1 / d), m1 = q1 * d, r1 = P1 - m1, P2 = r1 * 10 + +ds[2], q2 = Math.floor(P2 / d), m2 = q2 * d, r = P2 - m2;
      if (!q1 || !q2 || m1 < 10 || m2 < 10 || q1 === q2) continue;
      // [text, last column (0..2), row]  rows: 0 quotient, 1 dividend, 2 −m1, 3 P2, 4 −m2, 5 remainder
      const lines = [[`${q1}${q2}`, 2, 0], [ds, 2, 1], [String(m1), 1, 2], [String(P2).padStart(2, '0'), 2, 3], [String(m2), 2, 4], [String(r).padStart(2, '0'), 2, 5]];
      const hidable = [[0, 0], [0, 1], [2, 0], [2, 1], [4, 0], [4, 1]];
      const [li, ci] = R.pick(hidable), hid = +lines[li][0][ci];
      if (!hid) continue;
      const cw = 22, x0 = 66, W = x0 + 3 * cw + 24, rowY = i => 30 + i * 26, H = rowY(5) + 16;
      let body = `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="#fff" stroke="#bbb" stroke-width="1"/>`;
      lines.forEach(([s, last, row], i) => [...s].forEach((ch, k) => { const col = last - (s.length - 1 - k); body += tx(x0 + col * cw + cw / 2, rowY(row), i === li && k === ci ? '□' : ch, 20); }));
      body += tx(x0 - 26, rowY(1), String(d), 20) + `<path d="M${x0 - 10},${rowY(1) - 22} Q${x0 - 2},${rowY(1) - 8} ${x0 - 10},${rowY(1) + 6}" fill="none" stroke="#111" stroke-width="1.8"/>`
        + `<line x1="${x0 - 8}" y1="${rowY(1) - 22}" x2="${x0 + 3 * cw + 6}" y2="${rowY(1) - 22}" stroke="#111" stroke-width="1.8"/>`
        + tx(x0 - 8, rowY(2), '−', 20) + `<line x1="${x0 - 4}" y1="${rowY(2) + 7}" x2="${x0 + 2 * cw + 4}" y2="${rowY(2) + 7}" stroke="#111" stroke-width="1.4"/>`
        + tx(x0 + cw - 8, rowY(4), '−', 20) + `<line x1="${x0 + cw - 4}" y1="${rowY(4) + 7}" x2="${x0 + 3 * cw + 4}" y2="${rowY(4) + 7}" stroke="#111" stroke-width="1.4"/>`;
      return mk(R, { q: t('भागाकाराच्या दिलेल्या मांडणीत □ च्या जागी कोणता अंक येईल?', 'Which digit will replace □ in the given division?'), fig: svg(W, H, body), a: hid, w: [hid + 1, hid - 1, hid + 2, hid - 2, (hid + 5) % 10].filter(v => v >= 1 && v <= 9),
        steps: [`${N} ÷ ${d}: ${P1} ÷ ${d} = ${q1} (${q1} × ${d} = ${m1}), ${P1} − ${m1} = ${r1}`, t(`खाली ${ds[2]} घेऊन ${P2} ÷ ${d} = ${q2} (${q2} × ${d} = ${m2}), बाकी ${r}`, `bring down ${ds[2]}: ${P2} ÷ ${d} = ${q2} (${q2} × ${d} = ${m2}), remainder ${r}`), t(`भागाकार ${q1}${q2}, □ = ${hid}`, `Quotient ${q1}${q2}, □ = ${hid}`), t('युक्ती: भाजक × भागाकाराचा अंक = खाली लिहिलेली संख्या', 'Trick: divisor × digit of the quotient = the number written below')] });
    }
    return null;
  } };

  // 4थी बुद्धिमत्ता प्र. 29: एकात एक आकार — सर्वात बाहेरचा व सर्वात आतला आकार सारखा (पर्याय चित्रांत)
  const NEST = { ci: [1, 'वर्तुळ', 'circle'], sq: [0.707, 'चौरस', 'square'], tri: [0.5, 'त्रिकोण', 'triangle'], hex: [0.866, 'षटकोन', 'hexagon'], pent: [0.809, 'पंचकोन', 'pentagon'], dia: [0.707, 'समभुज चौकोन', 'rhombus'], oct: [0.924, 'अष्टकोन', 'octagon'] };
  const polyPts = (n, r, rot, cx = 50, cy = 50) => Array.from({ length: n }, (_, i) => { const a = rot + i * 2 * Math.PI / n; return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
  const nestShape = (k, r) => k === 'ci' ? `<circle cx="50" cy="50" r="${r.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.6"/>`
    : `<polygon points="${polyPts({ sq: 4, tri: 3, hex: 6, pent: 5, dia: 4, oct: 8 }[k], r, { sq: Math.PI / 4, tri: -Math.PI / 2, hex: 0, pent: -Math.PI / 2, dia: 0, oct: Math.PI / 8 }[k])}" fill="none" stroke="#111" stroke-width="1.6"/>`;
  function nestFig(ks) { let r = 40, b = `<rect x="3" y="3" width="94" height="94" fill="#fff" stroke="#111" stroke-width="1.6"/>`; for (const k of ks) { b += nestShape(k, r); r = r * NEST[k][0] * 0.86; } return b; }
  const nestOk = ks => { let r = 40; for (const k of ks) r = r * NEST[k][0] * 0.86; return r > 3; };
  T.nestMatch = { name: 'एकात एक आकार: गटाशी जुळणारी आकृती (पर्याय चित्रांत)', gen(R, L) {
    const K = Object.keys(NEST);
    for (let z = 0; z < 60; z++) {
      const qs = [0, 1, 2].map(() => { const [x, y] = R.shuffle(K); return [x, y, x]; });
      const [p, q, r2] = R.shuffle(K);
      const ok = [p, q, p], wr = [[p, q, r2], [p, q, q], [q, p, r2]];
      if (![...qs, ok, ...wr].every(nestOk)) continue;
      const nm = k => t(NEST[k][1], NEST[k][2]);
      const map = {}, A = putPic(map, `${nm(p)} → ${nm(q)} → ${nm(p)}`, svg(100, 100, nestFig(ok)));
      const W = wr.map(ks => putPic(map, ks.map(nm).join(' → '), svg(100, 100, nestFig(ks))));
      let body = ''; qs.forEach((ks, i) => { body += `<g transform="translate(${i * 108},0)">${nestFig(ks)}</g>`; }); body += `<g transform="translate(324,0)"><rect x="3" y="3" width="94" height="94" fill="#fff" stroke="#111" stroke-width="1.6"/>${tx(50, 62, '?', 34)}</g>`;
      return figOpts(mk(R, { q: t('प्रश्नआकृत्यांच्या गटाशी जुळणारी आकृती उत्तरआकृत्यांतून निवडा.', 'Find the answer figure that matches the group of question figures.'), fig: svg(424, 100, body), a: A, w: W,
        steps: [t('प्रत्येक प्रश्नआकृतीत सर्वात बाहेरचा आकार आणि सर्वात आतला आकार सारखाच आहे', 'In every question figure the outermost and the innermost shapes are the same'), t(`म्हणून उत्तर: ${nm(p)} → ${nm(q)} → ${nm(p)}`, `So the answer: ${nm(p)} → ${nm(q)} → ${nm(p)}`), t('युक्ती: आकृत्यांत काय सारखे आहे ते आधी शोधा — बाहेरचा, मधला, आतला आकार', 'Trick: first find what is common — the outer, middle and inner shapes')] }), map);
    }
    return null;
  } };

  // 4थी बुद्धिमत्ता प्र. 53: शब्दांच्या भागांची सांकेतिक भाषा (Rajpur = 32, Maharaj = 27, Rajputra = 28 → Mahapur = 73)
  const PARTS = [['राज', 'Raj'], ['पूर', 'pur'], ['महा', 'Maha'], ['पुत्र', 'putra'], ['नाग', 'Nag'], ['गाव', 'gaon'], ['राम', 'Ram'], ['नगर', 'nagar'], ['शिव', 'Shiv'], ['देव', 'dev'], ['चंद्र', 'Chandra'], ['गिरी', 'giri'], ['सुंदर', 'Sundar'], ['वन', 'van']];
  T.partCode = { name: 'शब्दांच्या भागांची सांकेतिक भाषा', gen(R, L) {
    const [C, P1, P2, P3] = R.shuffle(PARTS.map((_, i) => i)).slice(0, 4), dg = R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
    const w = i => t(PARTS[i][0], PARTS[i][1]), word = (x, y) => { const s = w(x) + w(y); return S.lang === 'en' ? s[0].toUpperCase() + s.slice(1).toLowerCase() : s; };
    const code = (x, y) => R.r() < 0.5 ? `${x}${y}` : `${y}${x}`;
    const g = [[word(C, P1), code(dg[0], dg[1])], [word(P2, C), code(dg[2], dg[0])], [word(C, P3), code(dg[0], dg[3])]];
    const ask = word(P2, P1), A = `${dg[2]}${dg[1]}`, rev = `${dg[1]}${dg[2]}`;
    const W = [`${dg[3]}${dg[1]}`, `${dg[2]}${dg[3]}`, `${dg[2]}${dg[0]}`, `${dg[0]}${dg[1]}`].filter(x => x !== rev);
    return mk(R, { q: t(`एका सांकेतिक भाषेत ${g.map(([a, b]) => `'${a}' = ${b}`).join(', ')} असे लिहितात, तर त्याच भाषेत '${ask}' कसे लिहाल?`, `In a certain code language ${g.map(([a, b]) => `${a} = ${b}`).join(', ')}. How will you write '${ask}' in the same code language?`), a: A, w: W,
      steps: [t(`'${w(C)}' तिन्ही शब्दांत आहे आणि ${dg[0]} तिन्ही संकेतांत → ${w(C)} = ${dg[0]}`, `'${w(C)}' is in all three words and ${dg[0]} is in all three codes → ${w(C)} = ${dg[0]}`), `${w(P1)} = ${dg[1]}, ${w(P2)} = ${dg[2]}, ${w(P3)} = ${dg[3]}`,
        t(`'${ask}' = ${w(P2)} + ${w(P1)} → ${dg[2]} व ${dg[1]} (पर्यायांत ${A})`, `'${ask}' = ${w(P2)} + ${w(P1)} → ${dg[2]} and ${dg[1]} (in the options: ${A})`), t('युक्ती: सगळ्या शब्दांत येणारा भाग आणि सगळ्या संकेतांत येणारा अंक आधी जुळवा', 'Trick: first match the part common to all words with the digit common to all codes')] });
  } };

  // 4थी मराठी (English माध्यम पेपर 2 प्र. 5): अक्षरांपासून शब्द, त्यातील कोणती अक्षरे घेतल्यास समानार्थी शब्द मिळेल
  const AKW = [[['ज', 'ल', 'च', 'र'], 'पाणी', 'जल'], [['न', 'य', 'न', 'र', 'म्य'], 'डोळे', 'नयन'], [['व', 'न', 'रा', 'ई'], 'जंगल', 'वन'], [['दि', 'न', 'क', 'र'], 'हात', 'कर'], [['दि', 'न', 'क', 'र'], 'दिवस', 'दिन'],
    [['प', 'व', 'न', 'पु', 'त्र'], 'वारा', 'पवन'], [['प', 'व', 'न', 'पु', 'त्र'], 'मुलगा', 'पुत्र'], [['र', 'वि', 'वा', 'र'], 'सूर्य', 'रवि'], [['ध', 'न', 'वा', 'न'], 'संपत्ती', 'धन'], [['न', 'ग', 'र', 'पा', 'लि', 'का'], 'शहर', 'नगर'],
    [['त', 'रु', 'व', 'र'], 'झाड', 'तरु'], [['म', 'धु', 'क', 'र'], 'मध', 'मधु'], [['सु', 'म', 'न', 'हा', 'र'], 'फूल', 'सुमन'], [['ग', 'ज', 'रा', 'ज'], 'हत्ती', 'गज'], [['क', 'म', 'ल', 'न', 'य', 'न'], 'कमळ', 'कमल'],
    [['नी', 'र', 'ज'], 'पाणी', 'नीर'], [['अ', 'ग्नि', 'शा', 'म', 'क'], 'आग', 'अग्नि'], [['हि', 'म', 'न', 'ग'], 'बर्फ', 'हिम'], [['सू', 'र्य', 'फू', 'ल'], 'रवी', 'सूर्य']];
  const combos = (n, k) => { const out = []; const go = (s, a) => { if (a.length === k) { out.push(a); return; } for (let i = 0; i < n; i++) if (!a.includes(i)) go(s, [...a, i]); }; go(0, []); return out; };
  T.mrAkWord = { name: 'अक्षरांपासून शब्द → समानार्थी शब्दाची अक्षरे', gen(R) {
    const [ak, tg, syn] = R.pick(AKW);
    const parts = []; { let s = syn; for (const a of ak) { if (s.startsWith(a)) { parts.push(a); s = s.slice(a.length); } if (!s) break; } if (s) return null; }
    const all = combos(ak.length, parts.length), good = all.filter(c => c.map(i => ak[i]).join('') === syn), right = good.find(c => c.every((v, i) => !i || v > c[i - 1]));
    if (!right) return null;
    const lab = c => c.map(i => OPN[i]).join(', '), bad = R.shuffle(all.filter(c => c.map(i => ak[i]).join('') !== syn));
    let mix = R.shuffle(ak.slice()); for (let z = 0; z < 10 && mix.join('') === ak.join(''); z++) mix = R.shuffle(ak.slice());
    return mk(R, { q: `‘${mix.join(', ')}’ या अक्षरांपासून तयार होणाऱ्या अर्थपूर्ण शब्दातील अनुक्रमे कोणती अक्षरे घेतल्यास ‘${tg}’ या शब्दाचा समानार्थी शब्द मिळेल?`, a: lab(right), w: bad.slice(0, 6).map(lab),
      steps: [`अर्थपूर्ण शब्द: ${ak.join('')}`, `${tg} = ${syn} → ${lab(right)} अक्षरे (${right.map(i => ak[i]).join(' + ')})`, 'युक्ती: आधी पूर्ण शब्द बनवा, मग त्यात समानार्थी शब्द शोधा आणि अक्षरांचे क्रमांक मोजा'] });
  } };

  // 4थी मराठी: उभे शब्द-जाळे — अक्षरजाळ्यात वरून खाली वाचल्यास मिळणारा शब्द
  const GRIDW = [['क', 'म', 'ळ'], ['मो', 'ग', 'रा'], ['प', 'तं', 'ग'], ['गु', 'ला', 'ब'], ['ब', 'द', 'क'], ['ह', 'रि', 'ण'], ['चि', 'म', 'णी'], ['पो', 'प', 'ट'], ['का', 'व', 'ळा'], ['मां', 'ज', 'र'], ['वा', 'स', 'रू'], ['को', 'कि', 'ळा'],
    ['स', 'र', 'डा'], ['उं', 'दी', 'र'], ['ना', 'र', 'ळ'], ['डा', 'ळिं', 'ब'], ['फ', 'ण', 'स'], ['भो', 'प', 'ळा'], ['त', 'ब', 'ला'], ['बा', 'स', 'री'], ['स', 'ता', 'र'], ['ढो', 'ल', 'की'], ['मो', 'त', 'की'], ['आ', 'का', 'श']];
  const GFILL = ['अ', 'के', 'झा', 'धू', 'शे', 'खि', 'घा', 'जो', 'टे', 'थे', 'दू', 'नि', 'फे', 'भी', 'य', 'लु', 'वै', 'सो', 'हे', 'ठा'];
  T.mrGrid = { name: 'अक्षरजाळे: उभ्या ओळीत (वरून खाली) शब्द', gen(R, L) {
    for (let z = 0; z < 60; z++) {
      const [vw, h1, h2, other] = R.shuffle(GRIDW.slice()).slice(0, 4), g = Array.from({ length: 4 }, () => Array(4).fill(null));
      const vc = R.ri(0, 3), vr = R.ri(0, 1); vw.forEach((a, i) => { g[vr + i][vc] = a; });
      const placeH = w => { for (let k = 0; k < 20; k++) { const r = R.ri(0, 3), c = R.ri(0, 1); if (w.every((a, i) => g[r][c + i] === null || g[r][c + i] === a)) { w.forEach((a, i) => { g[r][c + i] = a; }); return true; } } return false; };
      if (!placeH(h1) || !placeH(h2)) continue;
      for (const row of g) for (let c = 0; c < 4; c++) if (row[c] === null) row[c] = R.pick(GFILL);
      const cols = [0, 1, 2, 3].map(c => g.map(r => r[c]).join('')), rows = g.map(r => r.join(''));
      const inCol = w => cols.some(s => s.includes(w.join(''))), inRow = w => rows.some(s => s.includes(w.join('')));
      if (!inCol(vw) || inCol(h1) || inCol(h2) || inCol(other) || inRow(other) || inRow(vw)) continue;
      if (GRIDW.filter(w => inCol(w)).length !== 1) continue;
      let body = ''; g.forEach((row, r) => row.forEach((a, c) => { body += `<rect x="${4 + c * 46}" y="${4 + r * 46}" width="46" height="46" fill="#fff" stroke="#111" stroke-width="1.4"/>` + tx(27 + c * 46, 35 + r * 46, a, 20); }));
      return mk(R, { q: 'खालील अक्षरजाळ्यात उभ्या ओळीत (वरून खाली) वाचल्यास कोणता अर्थपूर्ण शब्द मिळतो?', fig: svg(192, 192, body), a: vw.join(''), w: [h1.join(''), h2.join(''), other.join('')],
        steps: [`${OPN[vc]} उभी ओळ, वरून खाली: ${vw.join(' + ')} = ${vw.join('')}`, `${h1.join('')} व ${h2.join('')} आडव्या ओळीत आहेत, उभ्या नाहीत`, 'युक्ती: प्रत्येक उभी ओळ वरून खाली वाचा — आडव्या ओळीतले शब्द चालणार नाहीत'] });
    }
    return null;
  } };

  // 4थी English (मराठी माध्यम पेपर 2): चित्रांवरचे प्रश्न — चेहरा, आकार, सूचना फलक, नकाशातील दिशा
  const FACES = { happy: 'M35,64 Q50,78 65,64', sad: 'M35,72 Q50,60 65,72', angry: 'M36,70 L64,70', surprised: '' };
  function faceSvg(k) {
    let b = `<circle cx="50" cy="50" r="42" fill="#ffe0a8" stroke="#111" stroke-width="2"/><circle cx="36" cy="42" r="4" fill="#111"/><circle cx="64" cy="42" r="4" fill="#111"/>`;
    if (k === 'angry') b += `<path d="M28,30 L42,36 M72,30 L58,36" stroke="#111" stroke-width="3"/>`;
    if (k === 'surprised') b += `<path d="M28,30 Q36,24 44,30 M56,30 Q64,24 72,30" fill="none" stroke="#111" stroke-width="2.4"/><ellipse cx="50" cy="68" rx="7" ry="9" fill="#111"/>`;
    else b += `<path d="${FACES[k]}" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/>`;
    if (k === 'sad') b += `<path d="M64,48 Q61,55 64,58 Q67,55 64,48 Z" fill="#4aa3df"/>`;
    return b;
  }
  const SHN = { circle: ['ci'], triangle: ['tri'], square: ['sq'], hexagon: ['hex'], pentagon: ['pent'], octagon: ['oct'] };
  const SIGNS = {
    'No parking': `<circle cx="50" cy="50" r="42" fill="#fff" stroke="#d22" stroke-width="7"/>${tx(50, 66, 'P', 46, ' font-weight="bold" fill="#1a5ad7"')}<line x1="22" y1="22" x2="78" y2="78" stroke="#d22" stroke-width="7"/>`,
    'Hospital': `<rect x="8" y="8" width="84" height="84" rx="6" fill="#1a5ad7"/><rect x="22" y="22" width="56" height="56" fill="#fff"/>${tx(50, 66, 'H', 44, ' font-weight="bold" fill="#1a5ad7"')}`,
    'Stop': `<polygon points="${polyPts(8, 44, Math.PI / 8)}" fill="#d22"/>${tx(50, 58, 'STOP', 22, ' font-weight="bold" fill="#fff"')}`,
    'Turn left': `<circle cx="50" cy="50" r="42" fill="#1a5ad7"/><path d="M74,64 L74,44 L40,44 M50,30 L34,44 L50,58" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>`,
    'Turn right': `<circle cx="50" cy="50" r="42" fill="#1a5ad7"/><path d="M26,64 L26,44 L60,44 M50,30 L66,44 L50,58" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>`,
    'No entry': `<circle cx="50" cy="50" r="42" fill="#d22"/><rect x="20" y="43" width="60" height="14" fill="#fff"/>`,
  };
  const DIRS = [[0, -1, 'North'], [0, 1, 'South'], [1, 0, 'East'], [-1, 0, 'West'], [1, -1, 'North-east'], [-1, -1, 'North-west'], [1, 1, 'South-east'], [-1, 1, 'South-west']];
  const PLACES = ['Park', 'Temple', 'Bank', 'Post office', 'Hospital', 'Library', 'Market', 'Bus stand'];
  T.enPic = { name: 'Picture questions (face, shape, sign, map)', gen(R, L) {
    L = L || 2;
    const f = R.pick(L === 1 ? ['face', 'shape', 'sign'] : ['face', 'shape', 'sign', 'map', 'map']);
    if (f === 'face') { const k = R.pick(Object.keys(FACES)), nm = { happy: 'Happy', sad: 'Sad', angry: 'Angry', surprised: 'Surprised' };
      return mk(R, { q: 'Look at the picture. How is the child feeling?', fig: svg(100, 100, faceSvg(k)), a: nm[k], w: Object.keys(nm).filter(x => x !== k).map(x => nm[x]), steps: [{ happy: 'A smiling mouth means happy.', sad: 'A down-turned mouth and a tear mean sad.', angry: 'Eyebrows pulled down and a tight mouth mean angry.', surprised: 'Raised eyebrows and an open mouth mean surprised.' }[k], `Answer: ${nm[k]}`] }); }
    if (f === 'shape') { const k = R.pick(Object.keys(SHN));
      return mk(R, { q: 'What is the name of this shape?', fig: svg(100, 100, nestShape(SHN[k][0], 40)), a: cap(k), w: R.shuffle(Object.keys(SHN).filter(x => x !== k)).concat(['rectangle']).map(cap), steps: [`${cap(k)}: ${{ circle: 'round, no corners', triangle: '3 sides', square: '4 equal sides', hexagon: '6 sides', pentagon: '5 sides', octagon: '8 sides' }[k]}.`] }); }
    if (f === 'sign') { const k = R.pick(Object.keys(SIGNS));
      return mk(R, { q: 'What does this sign tell us?', fig: svg(100, 100, SIGNS[k]), a: k, w: R.shuffle(Object.keys(SIGNS).filter(x => x !== k)), steps: [`This sign means “${k}”.`] }); }
    const [from, ...rest] = R.shuffle(['School', 'Home']), cells = R.shuffle(DIRS.slice(0, L === 2 ? 4 : 8)).slice(0, 4), pl = R.shuffle(PLACES).slice(0, 4), qi = R.ri(0, 3), [dx, dy, dir] = cells[qi];
    void rest;
    let body = `<rect x="2" y="2" width="276" height="196" fill="#f4f8ec" stroke="#111" stroke-width="1.4"/>` + tx(264, 24, 'N', 15, ' font-weight="bold"') + `<path d="M264,58 L264,32 M258,40 L264,30 L270,40" fill="none" stroke="#111" stroke-width="2"/>`;
    const box = (cx, cy, s) => `<rect x="${cx - 38}" y="${cy - 14}" width="76" height="28" rx="5" fill="#fff" stroke="#111" stroke-width="1.3"/>` + tx(cx, cy + 5, s, 12);
    body += box(128, 104, from); cells.forEach(([x, y], i) => { body += box(128 + x * 82, 104 + y * 62, pl[i]); });
    return mk(R, { q: `Look at the map. In which direction is the ${pl[qi]} from the ${from}?`, fig: svg(280, 200, body), a: dir, w: R.shuffle(DIRS.map(x => x[2]).filter(x => x !== dir && (L === 3 || !x.includes('-')))),
      steps: [`N (North) is at the top, so South is down, East is to the right and West is to the left.`, `The ${pl[qi]} is ${dir.toLowerCase()} of the ${from}.`] });
  } };
  function cap(s) { return s[0].toUpperCase() + s.slice(1); }

  add(4, 'गणित', 'मूलभूत क्रिया', 'colPuzzle');
  add(4, 'गणित', 'मूलभूत क्रिया', 'divLayout');
  add(4, 'बुद्धिमत्ता', 'वर्गीकरण', 'nestMatch');
  add(7, 'बुद्धिमत्ता', 'वर्गीकरण', 'nestMatch');
  add(4, 'बुद्धिमत्ता', 'सांकेतिक भाषा', 'partCode');
  add(7, 'बुद्धिमत्ता', 'सांकेतिक भाषा', 'partCode');
  add(7, 'बुद्धिमत्ता', 'अपूर्ण व लपलेली', 'sameFig');
  add(4, 'मराठी', 'शुद्धलेखन व वर्णमाला', 'mrAkWord');
  add(4, 'मराठी', 'शब्दसंपत्ती', 'mrGrid');
  add(4, 'English', 'Everyday English', 'enPic');
  S.EN_TYPES.delete('mrAkWord'); S.EN_TYPES.delete('mrGrid');   // मराठी विषय: always made in मराठी
  Object.assign(S.WEIGHT, { colPuzzle: 1, divLayout: 1, nestMatch: 1, partCode: 1, mrAkWord: 1, mrGrid: 1, enPic: 3 });

})(this);
