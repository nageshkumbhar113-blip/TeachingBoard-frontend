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

  // two different question kinds on one figure → q1 with q1.pair = q2
  function pairUp(R, fig, Q, order, icon) {
    for (let t = 0; t < 12; t++) {
      const [a, b] = R.pick(order), q1 = Q[a] && Q[a](), q2 = Q[b] && Q[b]();
      if (!q1 || !q2) continue;
      q1.q = `${icon} आकृतीवरून प्रश्न (1/2) — ` + q1.q; q2.q = `${icon} आकृतीवरून प्रश्न (2/2) — ` + q2.q;
      q1.fig = q2.fig = fig; q1.pair = q2;
      return q1;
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
    ['खेळ', ['क्रिकेट', 'कबड्डी', 'खो-खो', 'फुटबॉल', 'हॉकी'], 'face', 'विद्यार्थी', 'एका शाळेत कोणता खेळ किती विद्यार्थी खेळतात ते चित्रालेखात दाखवले आहे.'],
    ['वाद्य', ['तबला', 'हार्मोनियम', 'बासरी', 'गिटार'], 'face', 'विद्यार्थी', 'संगीत वर्गात वाद्य शिकणारे विद्यार्थी चित्रालेखात दाखवले आहेत.'],
    ['शाळा', ['ज्ञानदा विद्यालय', 'विद्यानिकेतन', 'जि.प. शाळा', 'साधना विद्यालय'], 'tree', 'झाडे', 'वृक्षारोपण कार्यक्रमात शाळांनी लावलेली झाडे चित्रालेखात दाखवली आहेत.'],
    ['रेशनकार्ड', ['पांढरे', 'पिवळे', 'केशरी'], 'house', 'घरे', 'एका गावात कोणत्या रंगाचे रेशनकार्ड किती घरांकडे आहे ते चित्रालेखात दाखवले आहे.'],
    ['वार', ['सोमवार', 'मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार'], 'book', 'पुस्तके', 'वाचनालयातून दररोज दिलेली पुस्तके चित्रालेखात दाखवली आहेत.'],
    ['शेतकरी', ['रामराव', 'सुदाम', 'गणपत', 'बाळू'], 'sack', 'पोती', 'शेतकऱ्यांनी बाजारात विकलेली धान्याची पोती चित्रालेखात दाखवली आहेत.'],
    ['गाव', ['शिरूर', 'वडगाव', 'पिंपळगाव', 'नांदगाव', 'केळगाव'], 'bus', 'प्रवासी', 'एका दिवसात प्रत्येक गावातून एस.टी.ने गेलेले प्रवासी चित्रालेखात दाखवले आहेत.'],
    ['फळ', ['आंबा', 'चिकू', 'पेरू', 'संत्री'], 'fruit', 'डझन', 'एका फळविक्रेत्याने आठवड्यात विकलेली फळे (डझन) चित्रालेखात दाखवली आहेत.'],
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
    b += `<text x="4" y="${sy}" font-size="13" ${FONT}>प्रमाण: 1</text>${ICON[icon](72, sy - 5)}<text x="86" y="${sy}" font-size="13" ${FONT}>= ${sc} ${what}</text>`;
    return svg(W, H, b);
  }
  T.pictoPair = { name: 'चित्रालेख — एका चित्रालेखावर 2 प्रश्न', gen(R, L, g7) {
    L = L || 2;
    const [title, cats0, icon, what, intro] = R.pick(PICT), cats = R.shuffle(cats0).slice(0, R.ri(Math.min(4, cats0.length), cats0.length));
    // प्रमाण that fits the story (no 3,500 students in a music class): easy → the first ones
    const SC = { 'विद्यार्थी': [2, 5, 10, 20, 25, 50], 'झाडे': [5, 10, 20, 25, 50, 100], 'घरे': [5, 10, 20, 50, 100], 'पुस्तके': [2, 5, 10, 20], 'पोती': [2, 5, 10, 20, 25], 'प्रवासी': [5, 10, 20, 25, 50], 'डझन': [2, 5, 10, 20] }[what];
    const sc = R.pick(L === 1 && !g7 ? SC.slice(0, 3) : L === 2 ? SC.slice(1, 5) : SC.slice(2));
    const half = L >= 2 && sc % 2 === 0 && R.r() < 0.5;   // अर्धे चित्र = अर्धी संख्या
    const n = cats.map(() => R.ri(1, 7) + (half && R.r() < 0.4 ? 0.5 : 0));
    if (new Set(n).size < n.length) return null;
    const fig = pictoSvg(title, cats, icon, what, n, sc), v = i => n[i] * sc, tot = n.reduce((a, b) => a + b, 0) * sc;
    const pic = x => (x % 1 ? `${Math.floor(x)} पूर्ण व 1 अर्धे` : x) + ' चित्रे';
    const hi = n.indexOf(Math.max(...n)), lo = n.indexOf(Math.min(...n));
    const [i, j] = R.shuffle([...cats.keys()]).slice(0, 2);
    const k4 = cats.length >= 4 ? R.shuffle([...cats.keys()]).slice(0, 4) : null;
    const halfNote = half ? ` (अर्धे चित्र = ${sc / 2} ${what})` : '';
    const Q = {
      row: () => mk(R, { q: `${intro} "${cats[i]}" साठी किती ${what} आहेत?${halfNote}`, a: v(i), w: [n[i], v(i) + sc, Math.max(sc, v(i) - sc), Math.floor(n[i]) * sc], steps: [`${pic(n[i])} × ${sc} = ${v(i)}`] }),
      total: () => mk(R, { q: `${intro} एकूण ${what} किती?`, a: tot, w: [tot / sc, tot + sc, tot - sc, tot + 2 * sc], step: sc, steps: [`एकूण चित्रे = ${n.reduce((a, b) => a + b, 0)}`, `× ${sc} = ${tot}`] }),
      diff: () => mk(R, { q: `${intro} "${cats[i]}" आणि "${cats[j]}" यांत किती ${what} चा फरक आहे?`, a: Math.abs(v(i) - v(j)), w: [Math.abs(n[i] - n[j]), v(i) + v(j), Math.abs(v(i) - v(j)) + sc], step: sc, steps: [`चित्रांचा फरक = ${Math.abs(n[i] - n[j])}`, `× ${sc} = ${Math.abs(v(i) - v(j))}`] }),
      times: () => { const p = R.shuffle([...cats.keys()]).find(a => cats.some((_, b) => b !== a && n[a] % n[b] === 0 && n[a] / n[b] >= 2)); if (p === undefined) return null; const q = [...cats.keys()].find(b => b !== p && n[p] % n[b] === 0 && n[p] / n[b] >= 2); const t = n[p] / n[q];
        return mk(R, { q: `${intro} "${cats[p]}" च्या ${what}, "${cats[q]}" च्या ${what} च्या किती पट आहेत?`, a: t, fmt: x => x + ' पट', w: [t + 1, t - 1 || t + 2, n[p] + n[q], t * 2], steps: [`${v(p)} ÷ ${v(q)} = ${t}`] }); },
      most: () => mk(R, { q: `${intro} सर्वांत जास्त आणि सर्वांत कमी ${what} यांतील फरक किती?`, a: v(hi) - v(lo), w: [n[hi] - n[lo], v(hi) + v(lo), v(hi)], step: sc, steps: [`जास्त: ${cats[hi]} = ${v(hi)}, कमी: ${cats[lo]} = ${v(lo)}`, `${v(hi)} − ${v(lo)} = ${v(hi) - v(lo)}`] }),
      four: () => { if (!k4) return null; const [a, b, c, d] = k4, s1 = v(a) + v(b), s2 = v(c) + v(d); if (s1 === s2) return null;
        return mk(R, { q: `${intro} "${cats[a]}" व "${cats[b]}" यांच्या एकूण ${what}, "${cats[c]}" व "${cats[d]}" यांच्या एकूण ${what} पेक्षा किती ${s1 > s2 ? 'जास्त' : 'कमी'} आहेत?`, a: Math.abs(s1 - s2), w: [Math.abs(s1 - s2) / sc, s1 + s2, Math.abs(s1 - s2) + sc], step: sc,
          steps: [`${cats[a]} + ${cats[b]} = ${v(a)} + ${v(b)} = ${s1}`, `${cats[c]} + ${cats[d]} = ${v(c)} + ${v(d)} = ${s2}`, `फरक = ${Math.abs(s1 - s2)}`] }); },
      draw: () => { const add = R.ri(2, 6) * sc; return mk(R, { q: `${intro} "${cats[i]}" मध्ये आणखी ${add} ${what} वाढले तर त्या ओळीत एकूण किती चित्रे काढावी लागतील?`, a: n[i] + add / sc, fmt: x => x + ' चित्रे', w: [add / sc, n[i] + add / sc + 1, (n[i] + add / sc) * sc], steps: [`आधी ${pic(n[i])}`, `${add} ÷ ${sc} = ${add / sc} चित्रे जास्त`, `एकूण ${n[i] + add / sc} चित्रे`] }); },
    };
    const order = L === 1 ? [['row', 'total'], ['row', 'diff'], ['total', 'most']] : L === 2 ? [['row', 'diff'], ['total', 'times'], ['most', 'four'], ['row', 'times'], ['diff', 'total']] : [['four', 'times'], ['draw', 'four'], ['times', 'most'], ['draw', 'total']];
    return pairUp(R, fig, Q, order, '📊');
  } };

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
  const dur = d => d >= 60 ? `${Math.floor(d / 60)} तास${d % 60 ? ' ' + (d % 60) + ' मिनिटे' : ''}` : d + ' मिनिटे';
  const sayTime = (h, m) => m === 15 ? `सव्वा ${h}` : m === 30 ? (h === 1 ? 'दीड' : h === 2 ? 'अडीच' : `साडे ${h}`) : m === 45 ? `पावणे ${h12(h + 1)}` : m === 0 ? `${h} वाजले` : tm(h, m);
  T.clockPair = { name: 'घड्याळ — वेगवेगळी घड्याळे, एका आकृतीवर 2 प्रश्न', gen(R, L, g7) {
    L = L || 2;
    const style = R.pick(L === 1 ? ['arabic', 'arabic', 'roman'] : ['arabic', 'roman', 'quarter', 'ticks']);
    const step = L === 1 && !g7 ? 15 : 5;
    const h = R.ri(1, 12), m = R.ri(0, 59 / step | 0) * step;
    const part = R.pick(h >= 6 && h <= 11 ? ['सकाळी'] : h === 12 || h <= 4 ? ['दुपारी'] : ['संध्याकाळी']);
    const pm = part !== 'सकाळी' && !(part === 'दुपारी' && h === 12) ? 12 : 0;
    const two = L >= 2 && R.r() < 0.5;
    const [who, f] = R.pick([['रिया', 1], ['समीर', 0], ['आर्यन', 0], ['सई', 1], ['ओम', 0], ['प्राची', 1]]);
    const g = (a, b) => f ? a : b;
    const act = R.pick([[`अभ्यासाला ${g('बसली', 'बसला')}`, 'अभ्यास संपवला'], [`शाळेत ${g('पोहोचली', 'पोहोचला')}`, 'शाळा सुटली'], [`बागेत खेळायला ${g('गेली', 'गेला')}`, `घरी परत ${g('आली', 'आला')}`], ['प्रवास सुरू केला', `गावाला ${g('पोहोचली', 'पोहोचला')}`]]);
    const d = two ? R.ri(L === 2 ? 3 : 5, L === 2 ? 30 : 60) * 5 : 0, [h2, m2] = addMin(h, m, d);
    const sw = (hh, mm) => mm % 5 === 0 && mm / 5 >= 1 && mm / 5 <= 12 ? tm(mm / 5, (hh % 12) * 5) : tm(h12(hh + 1), mm);   // काटे उलटे वाचले
    let fig, intro;
    if (two) { fig = svg(340, 180, clockFace(80, 76, h, m, style, 'सुरुवात') + clockFace(255, 76, h2, m2, style, 'शेवट')); intro = `${who} ${part} ${act[0]} ती वेळ पहिल्या घड्याळात आणि ${act[1]} ती वेळ दुसऱ्या घड्याळात दाखवली आहे.`; }
    else { fig = svg(160, 160, clockFace(80, 80, h, m, style)); intro = `आकृतीतील घड्याळ ${part}ची वेळ दाखवते.`; }
    const after = R.pick([20, 25, 35, 40, 45, 50, 70, 85, 95]), before = R.pick([10, 20, 25, 35, 40, 55]);
    const [ah, am] = addMin(h, m, after), [bh, bm] = addMin(h, m, -before);
    const angle = m === 0 ? ({ 3: 'काटकोन', 9: 'काटकोन', 6: 'सरळकोन', 12: 'शून्य कोन (काटे एकावर एक)' })[h] || ([1, 2, 10, 11].includes(h) ? 'लघुकोन' : 'विशालकोन') : null;
    const Q = {
      read: () => mk(R, { q: `${intro} घड्याळात किती वाजले आहेत?`, a: m % 15 === 0 && L === 1 ? sayTime(h, m) : tm(h, m), w: m % 15 === 0 && L === 1 ? [sayTime(h12(h + 1), m), sayTime(h, (m + 30) % 60), sayTime(h12(h - 1), m), `${h} वाजले`] : [sw(h, m), tm(h12(h + 1), m), tm(h, (m + 30) % 60), tm(h12(h - 1), m)],
        steps: ['लहान काटा = तास, मोठा काटा = मिनिटे', `मोठा काटा ${m / 5 || 12} वर → ${m} मिनिटे`, `उत्तर: ${tm(h, m)}`] }),
      after: () => mk(R, { q: `${two ? 'पहिल्या घड्याळातल्या वेळेनंतर' : intro + ' या वेळेनंतर'} ${dur(after)}नी किती वाजतील?`, a: tm(ah, am), w: [tm(h12(ah + 1), am), tm(ah, (am + 10) % 60), tm(h12(ah - 1), am), tm(...addMin(h, m, -after))], steps: [`${tm(h, m)} + ${dur(after)} = ${tm(ah, am)}`] }),
      before: () => mk(R, { q: `${intro} ${dur(before)}पूर्वी किती वाजले होते?`, a: tm(bh, bm), w: [tm(...addMin(h, m, before)), tm(h12(bh - 1), bm), tm(bh, (bm + 10) % 60)], steps: [`${tm(h, m)} − ${dur(before)} = ${tm(bh, bm)}`] }),
      h24: () => mk(R, { q: `${intro} ही वेळ 24 तासांच्या पद्धतीने कशी लिहाल?`, a: tm(h + pm === 24 ? 12 : h + pm, m).padStart(5, '0'), w: [tm(h, m).padStart(5, '0'), tm((h + 12) % 24, m).padStart(5, '0'), tm(h + pm + 1 > 23 ? 1 : h + pm + 1, m).padStart(5, '0'), tm(h + pm === 24 ? 12 : h + pm, (m + 30) % 60).padStart(5, '0')],
        steps: [part === 'सकाळी' || h === 12 ? 'म.पू. (सकाळ) आणि दुपारचे 12 तसेच लिहितात' : `म.उ. वेळेत 12 मिळवा: ${h} + 12 = ${h + 12}`, `उत्तर: ${tm(h + pm === 24 ? 12 : h + pm, m).padStart(5, '0')}`] }),
      toHour: () => m && mk(R, { q: `${intro} पुढचा पूर्ण तास (${h12(h + 1)} वाजायला) किती मिनिटे बाकी आहेत?`, a: 60 - m, fmt: v => v + ' मिनिटे', w: [m, 60 - m + 5, Math.abs(60 - m - 5) || 55], steps: [`60 − ${m} = ${60 - m} मिनिटे`] }),
      angle: () => angle && mk(R, { q: `${intro} दोन्ही काट्यांमध्ये कोणत्या प्रकारचा कोन झाला आहे?`, a: angle, w: ['काटकोन', 'लघुकोन', 'विशालकोन', 'सरळकोन'], steps: ['3 किंवा 9 वाजता काटकोन, 6 वाजता सरळकोन', `${h} वाजता: ${angle}`] }),
      dur: () => two && mk(R, { q: `${intro} यासाठी किती वेळ लागला?`, a: dur(d), w: [dur(d + 60), dur(Math.abs(d - 5) || d + 10), dur(d + 5), dur(Math.max(5, 60 - d % 60) + Math.floor(d / 60) * 60)], steps: [`${tm(h, m)} ते ${tm(h2, m2)}`, `= ${dur(d)}`] }),
      end: () => two && mk(R, { q: `${intro} शेवटची वेळ 24 तासांच्या पद्धतीने कोणती?`, a: (() => { const t = (h + pm) * 60 + m + d; return tm(Math.floor(t / 60) % 24, t % 60).padStart(5, '0'); })(),
        w: [tm(h2, m2).padStart(5, '0'), tm((h2 + 11) % 24 || 12, m2).padStart(5, '0'), tm(h2, (m2 + 5) % 60).padStart(5, '0')], steps: [`सुरुवात ${tm(h, m)} + ${dur(d)}`, 'दुपारी 12 नंतरच्या वेळेत 12 मिळवा'] }),
      half: () => two && mk(R, { q: `${intro} ${who}ने अर्धा तास आधी सुरुवात केली असती तर किती वेळ लागला असता?`, a: dur(d + 30), w: [dur(d), dur(Math.max(5, d - 30)), dur(d + 60)], steps: [`आधीचा वेळ ${dur(d)}`, `+ 30 मिनिटे = ${dur(d + 30)}`] }),
    };
    const order = two ? (L === 2 ? [['read', 'dur'], ['dur', 'after'], ['read', 'end']] : [['dur', 'end'], ['dur', 'half'], ['end', 'half']])
      : L === 1 ? [['read', 'after'], ['read', 'toHour'], ['read', 'angle']] : [['read', 'h24'], ['after', 'before'], ['h24', 'toHour'], ['read', 'angle'], ['before', 'h24']];
    return pairUp(R, fig, Q, order, '🕒');
  } };

  // lessons (first in the list so the panel shows them)
  const add = (exam, sub, lessonStart, key) => { const g = S.GROUPS[exam] && S.GROUPS[exam][sub]; if (!g) return; const row = g.find(([l]) => l.startsWith(lessonStart)); if (row && !row[1].includes(key)) row[1].unshift(key); };
  add(4, 'गणित', 'भूमिती', 'figRect2');
  add(7, 'गणित', 'क्षेत्रफळ', 'figRect2');
  add(4, 'गणित', 'माहितीचे वाचन', 'pictoPair');
  add(7, 'गणित', 'सांख्यिकी', 'pictoPair');
  add(4, 'गणित', 'वेळ व दिनदर्शिका', 'clockPair');
  add(7, 'बुद्धिमत्ता', 'घड्याळ', 'clockPair');
  // ≈ 2 places in a 50-question paper = one figure with its 2 questions
  Object.assign(S.WEIGHT, { figRect2: 4, pictoPair: 4, clockPair: 4 });
})(this);
