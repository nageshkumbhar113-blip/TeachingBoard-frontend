/* ════════════════════════════════════════
   schGen.js — शिष्यवृत्ती (गणित / बुद्धिमत्ता) questions for Admin › Create Quiz
   No AI: every type is a template built from the 2020–2024 papers; numbers change
   every time, the answer and the step-by-step उकल are computed by code, wrong options
   come from common mistakes. Figures are drawn as SVG and saved as PNG pictures.
   Figure-reasoning types reuse figureGen.js (FIGGEN) at a 4th-standard level.
   Same flow as figureGen.js: "+ जोडा" → local bank + server bank → active section.
   Globals: QGen (engine), SCH (templates), SCHGEN (panel)
════════════════════════════════════════ */
// Question engine without AI: templates (maths, reasoning) + fact banks (GK, Marathi), exam profiles.
// Every answer is computed by code; wrong options come from common mistakes.
(function (root) {
  'use strict';

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function tools(seed) {
    const r = rng(seed);
    const R = {
      r,
      ri: (a, b, s = 1) => a + s * Math.floor(r() * (Math.floor((b - a) / s) + 1)),
      pick: arr => arr[Math.floor(r() * arr.length)],
      shuffle: arr => { const x = arr.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; },
    };
    return R;
  }
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  // language layer: ln(मराठी, English) — words only (SCH.lang set by schFig.js / Admin माध्यम)
  const ln = (mr, en) => (root.SCH && root.SCH.lang === 'en' && en !== undefined ? en : mr);

  // o: { a, w:[...], fmt?, num?, q, steps }
  function mk(R, o) {
    const fmt = o.fmt || (v => String(v));
    const A = fmt(o.a);
    const ws = [];
    const add = v => {
      if (v === undefined || v === null) return;
      if (typeof v === 'number' && (!isFinite(v) || v <= 0 || v !== Math.round(v))) return;
      const s = fmt(v);
      if (s !== A && !ws.includes(s)) ws.push(s);
    };
    o.w.forEach(add);
    if (typeof o.a === 'number') {
      for (let k = 1; ws.length < 3 && k < 50; k++) [o.a + k, o.a - k].forEach(v => ws.length < 3 && add(v));
    }
    if (ws.length < 3) return null;
    const opts = R.shuffle([A, ...ws.slice(0, 3)]);
    return { q: o.q, options: { A: opts[0], B: opts[1], C: opts[2], D: opts[3] }, answer: 'ABCD'[opts.indexOf(A)], steps: o.steps || [] };
  }
  const rs = v => '₹' + v, pc = v => v + '%';

  // ---------- maths ----------
  const T = {};
  T.percent = { name: 'शेकडेवारी', gen(R, L) {
    if (L === 1) {
      const p = R.pick([10, 20, 25, 50]), n = 100 * R.ri(1, 9), a = p * n / 100;
      return mk(R, { q: `${n} चे ${p}% किती?`, a, w: [n - a, p * n / 10, a + p], steps: [`${p}% म्हणजे ${p}/100`, `${n} × ${p} ÷ 100 = ${a}`] });
    }
    if (L === 2) {
      const p = R.ri(5, 95, 5), n = 20 * R.ri(3, 30), x = p * n / 100;
      if (R.r() < 0.5) return mk(R, { q: `${n} चे ${p}% किती?`, a: x, w: [n - x, x + 10, p * n / 10], steps: [`${n} × ${p} ÷ 100 = ${x}`] });
      return mk(R, { q: `${x} ही संख्या ${n} च्या किती टक्के आहे?`, a: p, fmt: pc, w: [100 - p, p + 10, p - 5], steps: [`टक्के = ${x} × 100 ÷ ${n}`, `= ${p}%`] });
    }
    const n = 100 * R.ri(2, 20), x = 10 * R.ri(1, 4), y = 10 * R.ri(1, 4);
    const mid = n * (100 + x) / 100, a = mid * (100 - y) / 100;
    return mk(R, { q: `एका वस्तूची किंमत ₹${n} आहे. ती आधी ${x}% वाढली आणि नंतर ${y}% कमी झाली. आता किंमत किती?`, a, fmt: rs,
      w: [n * (100 + x - y) / 100, mid, n * (100 - y) / 100],
      steps: [`${x}% वाढ: ${n} × ${100 + x} ÷ 100 = ₹${mid}`, `${y}% घट: ${mid} × ${100 - y} ÷ 100 = ₹${a}`, `(सरळ ${x}−${y} टक्के करणं चूक — दुसरी टक्केवारी नव्या किमतीवर)`] });
  } };

  T.si = { name: 'सरळव्याज', gen(R, L) {
    if (L === 3) {
      const P = 500 * R.ri(2, 20), Rt = R.ri(4, 12), Tm = R.ri(2, 5), I = P * Rt * Tm / 100;
      return mk(R, { q: ln(`₹${P} रकमेवर ${Tm} वर्षांत ₹${I} सरळव्याज मिळाले. व्याजाचा दर दरसाल किती?`, `A simple interest of ₹${I} was received on ₹${P} in ${Tm} years. What is the rate of interest per annum?`), a: Rt, fmt: pc, w: [Rt + 1, Rt * Tm, Rt - 1],
        steps: [ln('दर = I × 100 ÷ (P × T)', 'Rate = I × 100 ÷ (P × T)'), `= ${I} × 100 ÷ (${P} × ${Tm})`, `= ${Rt}%`] });
    }
    const P = L === 1 ? 1000 * R.ri(1, 10) : 500 * R.ri(2, 20), Rt = L === 1 ? R.pick([5, 10]) : R.ri(4, 12), Tm = L === 1 ? R.ri(2, 4) : R.ri(2, 5);
    const I = P * Rt * Tm / 100;
    if (L === 2 && R.r() < 0.5)
      return mk(R, { q: ln(`₹${P} रकमेवर दरसाल ${Rt}% दराने ${Tm} वर्षांनी रास (मुद्दल + व्याज) किती होईल?`, `What will be the amount (principal + interest) on ₹${P} after ${Tm} years at ${Rt}% per annum?`), a: P + I, fmt: rs, w: [I, P + P * Rt / 100, P + 2 * I],
        steps: [ln(`व्याज = ${P} × ${Rt} × ${Tm} ÷ 100 = ₹${I}`, `Interest = ${P} × ${Rt} × ${Tm} ÷ 100 = ₹${I}`), ln(`रास = ${P} + ${I} = ₹${P + I}`, `Amount = ${P} + ${I} = ₹${P + I}`)] });
    return mk(R, { q: ln(`₹${P} रकमेवर दरसाल ${Rt}% दराने ${Tm} वर्षांचे सरळव्याज किती?`, `What is the simple interest on ₹${P} for ${Tm} years at ${Rt}% per annum?`), a: I, fmt: rs, w: [P + I, P * Rt / 100, P * Rt * Tm],
      steps: [ln('सरळव्याज = P × R × T ÷ 100', 'Simple interest = P × R × T ÷ 100'), `= ${P} × ${Rt} × ${Tm} ÷ 100`, `= ₹${I}`] });
  } };

  T.profit = { name: 'नफा-तोटा', gen(R, L) {
    if (L === 1) {
      const CP = R.ri(100, 900, 50), pr = R.ri(20, 200, 10), SP = CP + pr;
      return mk(R, { q: `एक वस्तू ₹${CP} ला घेऊन ₹${SP} ला विकली. नफा किती?`, a: pr, fmt: rs, w: [pr + 10, 2 * pr, CP], steps: [`नफा = विक्री − खरेदी = ${SP} − ${CP} = ₹${pr}`] });
    }
    if (L === 2) {
      const CP = 100 * R.ri(2, 20), p = R.ri(5, 40, 5), SP = CP * (100 + p) / 100;
      return mk(R, { q: `₹${CP} ला घेतलेली वस्तू ₹${SP} ला विकली. शेकडा नफा किती?`, a: p, fmt: pc, w: [p + 5, 2 * p, p - 5],
        steps: [`नफा = ${SP} − ${CP} = ₹${SP - CP}`, `शेकडा नफा = ${SP - CP} × 100 ÷ ${CP} = ${p}%`, '(टक्के नेहमी खरेदी किमतीवर)'] });
    }
    const CP = 100 * R.ri(2, 30), l = R.ri(5, 30, 5), SP = CP * (100 - l) / 100;
    return mk(R, { q: `₹${CP} ला घेतलेली वस्तू ${l}% तोट्याने विकली. विक्री किंमत किती?`, a: SP, fmt: rs, w: [CP * (100 + l) / 100, CP * l / 100, CP - l],
      steps: [`तोटा = ${CP} × ${l} ÷ 100 = ₹${CP * l / 100}`, `विक्री = ${CP} − ${CP * l / 100} = ₹${SP}`] });
  } };

  T.avg = { name: 'सरासरी', gen(R, L) {
    if (L === 1) {
      for (let t = 0; t < 20; t++) {
        const avg = R.ri(10, 60), nums = [0, 1, 2, 3].map(() => avg + R.ri(-9, 9)), last = 5 * avg - nums.reduce((s, x) => s + x, 0);
        if (last <= 0) continue;
        nums.push(last);
        return mk(R, { q: `${nums.join(', ')} यांची सरासरी किती?`, a: avg, w: [avg + 2, avg - 2, avg + 5], steps: [`बेरीज = ${5 * avg}`, `सरासरी = ${5 * avg} ÷ 5 = ${avg}`] });
      }
      return null;
    }
    if (L === 2) {
      const n = R.ri(5, 8), A = R.ri(20, 60), B = A + R.pick([-3, -2, -1, 1, 2, 3]), x = n * A - (n - 1) * B;
      if (x <= 0) return null;
      return mk(R, { q: `${n} संख्यांची सरासरी ${A} आहे. त्यातील एक संख्या वगळल्यास उरलेल्यांची सरासरी ${B} होते. वगळलेली संख्या कोणती?`, a: x, w: [x + n, A + B, x - n],
        steps: [`सर्वांची बेरीज = ${n} × ${A} = ${n * A}`, `उरलेल्या ${n - 1} ची बेरीज = ${n - 1} × ${B} = ${(n - 1) * B}`, `वगळलेली = ${n * A} − ${(n - 1) * B} = ${x}`] });
    }
    const n = R.ri(20, 40), A = R.ri(10, 15), a = A + n + 1;
    return mk(R, { q: `वर्गातील ${n} विद्यार्थ्यांचे सरासरी वय ${A} वर्षे आहे. शिक्षकाचे वय मिळवल्यास सरासरी 1 वर्षाने वाढते. शिक्षकाचे वय किती?`, a, w: [A + n, a + 1, n + 1],
      steps: [`विद्यार्थ्यांची बेरीज = ${n} × ${A} = ${n * A}`, `नवी बेरीज = ${n + 1} × ${A + 1} = ${(n + 1) * (A + 1)}`, `शिक्षक = ${(n + 1) * (A + 1)} − ${n * A} = ${a}`] });
  } };

  T.lcm = { name: 'ल.सा.वि. / म.सा.वि.', gen(R, L) {
    let m, n;
    do { m = R.ri(2, L === 1 ? 6 : 9); n = R.ri(2, L === 1 ? 6 : 9); } while (m === n || gcd(m, n) !== 1);
    const h = L === 1 ? R.ri(2, 9) : R.ri(4, 15), a = h * m, b = h * n, l = h * m * n;
    if (L === 3) {
      return mk(R, { q: ln(`दोन संख्यांचा गुणाकार ${a * b} आहे आणि त्यांचा म.सा.वि. ${h} आहे. त्यांचा ल.सा.वि. किती?`, `The product of two numbers is ${a * b} and their H.C.F. is ${h}. What is their L.C.M.?`), a: l, w: [a * b * h, 2 * l, a * b / 2],
        steps: [ln('गुणाकार = म.सा.वि. × ल.सा.वि.', 'Product = H.C.F. × L.C.M.'), ln(`ल.सा.वि. = ${a * b} ÷ ${h} = ${l}`, `L.C.M. = ${a * b} ÷ ${h} = ${l}`)] });
    }
    if (R.r() < 0.5)
      return mk(R, { q: ln(`${a} आणि ${b} यांचा म.सा.वि. किती?`, `What is the H.C.F. of ${a} and ${b}?`), a: h, w: [2 * h, m * n, h + 1], steps: [`${a} = ${h} × ${m}`, `${b} = ${h} × ${n}`, ln(`सामाईक मोठा विभाजक = ${h}`, `Highest common factor = ${h}`)] });
    return mk(R, { q: ln(`${a} आणि ${b} यांचा ल.सा.वि. किती?`, `What is the L.C.M. of ${a} and ${b}?`), a: l, w: [a * b, h, 2 * l], steps: [ln(`म.सा.वि. = ${h}`, `H.C.F. = ${h}`), ln(`ल.सा.वि. = ${a} × ${b} ÷ ${h} = ${l}`, `L.C.M. = ${a} × ${b} ÷ ${h} = ${l}`)] });
  } };

  T.speed = { name: 'वेग-अंतर-वेळ', gen(R, L) {
    const km = v => v + ' किमी';
    if (L === 1) {
      const v = R.ri(20, 80, 5), t = R.ri(2, 6), d = v * t;
      return mk(R, { q: `एक वाहन ताशी ${v} किमी वेगाने ${t} तास धावले. त्याने किती अंतर कापले?`, a: d, fmt: km, w: [d + v, d - v, v + t], steps: [`अंतर = वेग × वेळ = ${v} × ${t} = ${d} किमी`] });
    }
    if (L === 2) {
      const v = 18 * R.ri(1, 6), ms = v * 5 / 18;
      return mk(R, { q: `ताशी ${v} किमी हा वेग मीटर प्रति सेकंदात किती?`, a: ms, fmt: x => x + ' मी/से', w: [ms + 5, 2 * ms, v * 18 / 5], steps: [`किमी/तास → मी/से: × 5/18`, `${v} × 5 ÷ 18 = ${ms} मी/से`] });
    }
    const t = R.ri(8, 30), ms = 5 * R.ri(2, 8), v = ms * 18 / 5, len = ms * t;
    return mk(R, { q: `${len} मीटर लांबीची आगगाडी ताशी ${v} किमी वेगाने धावते. ती एका खांबाला किती सेकंदात ओलांडेल?`, a: t, fmt: x => x + ' सेकंद', w: [t + 2, 2 * t, t - 2],
      steps: [`वेग = ${v} × 5 ÷ 18 = ${ms} मी/से`, `वेळ = लांबी ÷ वेग = ${len} ÷ ${ms} = ${t} सेकंद`] });
  } };

  T.work = { name: 'काम-वेळ', minL: 2, gen(R) {
    const [a, b] = R.pick([[12, 24], [10, 15], [20, 30], [6, 12], [4, 12], [3, 6], [30, 60], [12, 36], [18, 36], [24, 8], [15, 30], [20, 5]]);
    const d = a * b / (a + b);
    return mk(R, { q: `अ एक काम ${a} दिवसांत आणि ब तेच काम ${b} दिवसांत पूर्ण करतो. दोघे मिळून ते काम किती दिवसांत पूर्ण करतील?`, a: d, fmt: x => x + ' दिवस', w: [a + b, (a + b) / 2, Math.abs(a - b)],
      steps: [`एका दिवसाचे काम = 1/${a} + 1/${b} = ${a + b}/${a * b}`, `दिवस = ${a * b} ÷ ${a + b} = ${d}`] });
  } };

  T.rect = { name: 'क्षेत्रफळ-परिमिती', gen(R, L) {
    const l = R.ri(6, 25), b = R.ri(2, l - 1), SQ = ln(' चौ.मी.', ' sq.m.'), MU = ln(' मी', ' m'), sq = v => v + SQ, m = v => v + MU;
    if (L === 1) return mk(R, { q: ln(`एका आयताची लांबी ${l} मी आणि रुंदी ${b} मी आहे. त्याचे क्षेत्रफळ किती?`, `The length of a rectangle is ${l} m and its breadth is ${b} m. What is its area?`), a: l * b, fmt: sq, w: [2 * (l + b), l + b, l * b + l], steps: [ln(`क्षेत्रफळ = लांबी × रुंदी = ${l} × ${b} = ${l * b} चौ.मी.`, `Area = length × breadth = ${l} × ${b} = ${l * b} sq.m.`)] });
    if (L === 2) return mk(R, { q: ln(`एका आयताचे क्षेत्रफळ ${l * b} चौ.मी. आणि लांबी ${l} मी आहे. त्याची परिमिती किती?`, `The area of a rectangle is ${l * b} sq.m. and its length is ${l} m. What is its perimeter?`), a: 2 * (l + b), fmt: m, w: [l + b, 2 * l + b, l * b],
      steps: [ln(`रुंदी = ${l * b} ÷ ${l} = ${b} मी`, `Breadth = ${l * b} ÷ ${l} = ${b} m`), ln(`परिमिती = 2 × (${l} + ${b}) = ${2 * (l + b)} मी`, `Perimeter = 2 × (${l} + ${b}) = ${2 * (l + b)} m`)] });
    const P = 2 * (l + b);
    return mk(R, { q: ln(`एका आयताची परिमिती ${P} मी आणि लांबी ${l} मी आहे. त्याचे क्षेत्रफळ किती?`, `The perimeter of a rectangle is ${P} m and its length is ${l} m. What is its area?`), a: l * b, fmt: sq, w: [P * l, l * (P - l), l * (P / 2)],
      steps: [ln(`रुंदी = ${P} ÷ 2 − ${l} = ${b} मी`, `Breadth = ${P} ÷ 2 − ${l} = ${b} m`), ln(`क्षेत्रफळ = ${l} × ${b} = ${l * b} चौ.मी.`, `Area = ${l} × ${b} = ${l * b} sq.m.`)] });
  } };

  // ---------- reasoning ----------
  T.series = { name: 'संख्या मालिका', gen(R, L) {
    const ask = (terms, a, w, steps) => mk(R, { q: ln(`मालिकेतील पुढील संख्या कोणती?  ${terms.join(', ')}, ?`, `Which number comes next in the series?  ${terms.join(', ')}, ?`), a, w, steps });
    if (L === 1) {
      const a = R.ri(2, 20), d = R.ri(2, 9), t = [0, 1, 2, 3, 4].map(i => a + i * d), ans = a + 5 * d;
      return ask(t, ans, [ans + d, ans - 1, ans + 1], [ln(`प्रत्येक वेळी +${d}`, `+${d} every time`), `${t[4]} + ${d} = ${ans}`]);
    }
    if (L === 2) {
      if (R.r() < 0.5) {
        const a = R.ri(2, 15), d = R.ri(1, 5), k = R.ri(1, 3), t = [a];
        for (let i = 0; i < 5; i++) t.push(t[i] + d + i * k);
        const ans = t.pop(), df = t.slice(1).map((x, i) => '+' + (x - t[i])).join(', ');
        return ask(t, ans, [ans + k, ans - k, t[4] + d + 3 * k], [ln(`फरक: ${df} — दर वेळी ${k} ने वाढतो`, `Differences: ${df} — growing by ${k} each time`), ln(`पुढचा फरक +${ans - t[4]} → ${ans}`, `Next difference +${ans - t[4]} → ${ans}`)]);
      }
      const a = R.ri(2, 5), r = R.pick([2, 3]), t = [0, 1, 2, 3, 4].map(i => a * r ** i), ans = a * r ** 5;
      return ask(t, ans, [t[4] + r, ans + t[4], ans - a], [ln(`प्रत्येक वेळी × ${r}`, `× ${r} every time`), `${t[4]} × ${r} = ${ans}`]);
    }
    const kind = R.ri(0, 2);
    if (kind === 0) {
      const s = R.ri(2, 6), c = R.pick([-1, 1, 2]), f = i => (s + i) ** 2 + c, t = [0, 1, 2, 3, 4].map(f), ans = f(5);
      return ask(t, ans, [ans + 1, ans - 1, f(6)], [`${s}², ${s + 1}², ${s + 2}²… ${c > 0 ? '+' : '−'} ${Math.abs(c)}`, `${s + 5}² ${c > 0 ? '+' : '−'} ${Math.abs(c)} = ${ans}`]);
    }
    if (kind === 1) {
      const s = R.ri(1, 4), t = [0, 1, 2, 3, 4].map(i => (s + i) ** 3), ans = (s + 5) ** 3;
      return ask(t, ans, [ans + 1, (s + 5) ** 2, ans - (s + 5)], [ln(`घन संख्या: ${s}³, ${s + 1}³ …`, `Cube numbers: ${s}³, ${s + 1}³ …`), `${s + 5}³ = ${ans}`]);
    }
    const a = R.ri(1, 6), add = R.ri(1, 5), t = [a];
    for (let i = 0; i < 5; i++) t.push(i % 2 === 0 ? t[i] * 2 : t[i] + add);
    const ans = t.pop();
    return ask(t, ans, [t[4] + add, ans + add, t[4] * 2 + add], [ln(`आलटून-पालटून: × 2, + ${add}`, `Alternately: × 2, + ${add}`), `${t[4]} ${t.length % 2 === 1 ? '× 2' : '+ ' + add} = ${ans}`]);
  } };

  const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', ch = i => AB[((i % 26) + 26) % 26];
  T.letters = { name: 'अक्षर मालिका', gen(R, L) {
    const ask = (t, a, w, steps) => mk(R, { q: ln(`मालिकेतील पुढील पद कोणते?  ${t.join(', ')}, ?`, `Which term comes next in the series?  ${t.join(', ')}, ?`), a, w, steps });
    if (L === 1) {
      const k = R.ri(1, 3), s = R.ri(0, 25 - 5 * k), t = [0, 1, 2, 3].map(i => AB[s + i * k]), p = s + 4 * k;
      return ask(t, AB[p], [ch(p + 1), ch(p - 1), ch(p + k + 1)], [ln(`प्रत्येक वेळी ${k} अक्षरं पुढे`, `${k} letter${k > 1 ? 's' : ''} ahead every time`), `${t[3]} + ${k} = ${AB[p]}`]);
    }
    if (L === 2) {
      const s = R.ri(0, 13), pos = [0, 1, 3, 6].map(x => s + x), p = s + 10;
      return ask(pos.map(i => AB[i]), AB[p], [ch(p + 1), ch(p - 1), ch(p + 2)], [ln('अंतर +1, +2, +3, … वाढत जाते', 'The gap grows +1, +2, +3, …'), `${AB[s + 6]} + 4 = ${AB[p]}`]);
    }
    const i0 = R.ri(0, 8), pair = i => AB[i0 + i] + AB[25 - i0 - i], t = [0, 1, 2].map(pair);
    return ask(t, pair(3), [AB[i0 + 3] + AB[25 - i0 - 2], AB[i0 + 4] + AB[25 - i0 - 3], AB[i0 + 3] + AB[25 - i0 - 4]], [ln('पहिलं अक्षर पुढे (A→B→C), दुसरं उलट (Z→Y→X)', 'The first letter moves forward (A→B→C), the second backward (Z→Y→X)'), `→ ${pair(3)}`]);
  } };

  T.code = { name: 'सांकेतिक भाषा', gen(R, L) {
    const words = ['CAT', 'DOG', 'SUN', 'PEN', 'BOOK', 'TREE', 'FISH', 'LAMP', 'STAR', 'MILK', 'RAIN', 'BALL', 'GOLD', 'NOTE'];
    const [w1, w2] = R.shuffle(words);
    const sh = (w, k) => w.split('').map(c => ch(AB.indexOf(c) + k)).join(''), rev = w => w.split('').reverse().join('');
    const k = L === 1 ? R.pick([1, 2]) : L === 2 ? R.pick([-1, -2, 3]) : 1;
    const enc = w => L === 3 ? rev(sh(w, k)) : sh(w, k);
    const ks = (k > 0 ? '+' : '') + k;
    return mk(R, { q: ln(`एका सांकेतिक भाषेत ${w1} हा शब्द ${enc(w1)} असा लिहितात. तर ${w2} कसा लिहाल?`, `In a code language, ${w1} is written as ${enc(w1)}. How will ${w2} be written?`), a: enc(w2),
      w: L === 3 ? [sh(w2, k), rev(sh(w2, k + 1)), rev(w2)] : [sh(w2, k + 1), sh(w2, k === 1 ? -1 : k - 1), rev(sh(w2, k))],
      steps: L === 3 ? [ln(`प्रत्येक अक्षर +1 आणि शब्द उलटा`, 'Each letter +1 and the word reversed'), `${w2} → ${sh(w2, 1)} → ${enc(w2)}`] : [ln(`प्रत्येक अक्षर ${ks}`, `Each letter ${ks}`), `${w2} → ${enc(w2)}`] });
  } };

  const DAYS = ['रविवार', 'सोमवार', 'मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'], DAYS_E = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MON = ['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'], MON_E = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  T.calendar = { name: 'दिनदर्शिका', gen(R, L) {
    const d = R.ri(0, 6), DY = i => ln(DAYS[i], DAYS_E[i]);
    if (L === 1) {
      const N = R.ri(10, 100), a = (d + N) % 7;
      return mk(R, { q: ln(`आज ${DAYS[d]} आहे. ${N} दिवसांनंतर कोणता वार असेल?`, `Today is ${DAYS_E[d]}. Which day will it be after ${N} days?`), a: DY(a), w: [DY((a + 1) % 7), DY((a + 6) % 7), DY((a + 2) % 7)],
        steps: [ln(`${N} ÷ 7 → बाकी ${N % 7}`, `${N} ÷ 7 → remainder ${N % 7}`), ln(`${DAYS[d]} + ${N % 7} दिवस = ${DAYS[a]}`, `${DAYS_E[d]} + ${N % 7} days = ${DAYS_E[a]}`)] });
    }
    const leap = L === 3, len = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    const m1 = R.ri(0, 5), m2 = R.ri(m1 + 1, 11), d1 = R.ri(1, len[m1]), d2 = R.ri(1, len[m2]);
    const doy = (m, dd) => len.slice(0, m).reduce((s, x) => s + x, 0) + dd, N = doy(m2, d2) - doy(m1, d1), a = (d + N) % 7;
    return mk(R, { q: ln(`एका ${leap ? 'लीप' : 'साध्या (लीप नसलेल्या)'} वर्षी ${d1} ${MON[m1]} रोजी ${DAYS[d]} होता. तर त्याच वर्षी ${d2} ${MON[m2]} रोजी कोणता वार असेल?`, `In a ${leap ? 'leap' : 'non-leap'} year, ${d1} ${MON_E[m1]} was a ${DAYS_E[d]}. Which day will ${d2} ${MON_E[m2]} be in the same year?`),
      a: DY(a), w: [DY((a + 1) % 7), DY((a + 6) % 7), DY((a + 2) % 7)],
      steps: [ln(`मधले दिवस = ${N}${m1 <= 1 && m2 >= 2 ? ` (फेब्रुवारी ${len[1]} दिवस)` : ''}`, `Days in between = ${N}${m1 <= 1 && m2 >= 2 ? ` (February ${len[1]} days)` : ''}`), ln(`${N} ÷ 7 → बाकी ${N % 7}`, `${N} ÷ 7 → remainder ${N % 7}`), `${DY(d)} + ${N % 7} = ${DY(a)}`] });
  } };

  T.age = { name: 'वय', gen(R, L) {
    const YR = ln(' वर्षे', ' years'), yr = v => v + YR;
    if (L === 1) {
      const s = R.ri(5, 15), g = R.ri(20, 32), y = R.ri(2, 10);
      return mk(R, { q: ln(`आई मुलापेक्षा ${g} वर्षांनी मोठी आहे. मुलाचे आजचे वय ${s} वर्षे आहे. ${y} वर्षांनंतर आईचे वय किती असेल?`, `A mother is ${g} years older than her son. The son is ${s} years old today. What will be the mother's age after ${y} years?`), a: s + g + y, fmt: yr, w: [s + g, g + y, s + g + 2 * y],
        steps: [ln(`आईचे आजचे वय = ${s} + ${g} = ${s + g}`, `Mother's age today = ${s} + ${g} = ${s + g}`), ln(`${y} वर्षांनंतर = ${s + g} + ${y} = ${s + g + y}`, `After ${y} years = ${s + g} + ${y} = ${s + g + y}`)] });
    }
    if (L === 2) {
      const [p, q] = R.pick([[3, 5], [2, 3], [4, 7], [5, 6], [3, 4], [5, 7]]), k = R.ri(3, 8), S = (p + q) * k;
      return mk(R, { q: ln(`राम आणि श्याम यांच्या आजच्या वयांचे गुणोत्तर ${p}:${q} आहे. त्यांच्या वयांची बेरीज ${S} वर्षे आहे. श्यामचे वय किती?`, `The ratio of the present ages of Ram and Shyam is ${p}:${q}. The sum of their ages is ${S} years. What is Shyam's age?`), a: q * k, fmt: yr, w: [p * k, q * k + q, S / 2],
        steps: [ln(`एकूण भाग = ${p} + ${q} = ${p + q}`, `Total parts = ${p} + ${q} = ${p + q}`), ln(`एक भाग = ${S} ÷ ${p + q} = ${k}`, `One part = ${S} ÷ ${p + q} = ${k}`), ln(`श्याम = ${q} × ${k} = ${q * k}`, `Shyam = ${q} × ${k} = ${q * k}`)] });
    }
    const m = R.ri(2, 4), b = R.ri(3, 10), y = R.ri(3, 8), S = (m + 1) * b + 2 * y, A = m * b + y;
    return mk(R, { q: ln(`${y} वर्षांपूर्वी रामचे वय श्यामच्या वयाच्या ${m} पट होते. आज दोघांच्या वयांची बेरीज ${S} वर्षे आहे. रामचे आजचे वय किती?`, `${y} years ago Ram's age was ${m} times Shyam's age. Today the sum of their ages is ${S} years. What is Ram's present age?`), a: A, fmt: yr, w: [m * b, b + y, m * (b + y)],
      steps: [ln(`${y} वर्षांपूर्वीची बेरीज = ${S} − 2 × ${y} = ${S - 2 * y}`, `Sum ${y} years ago = ${S} − 2 × ${y} = ${S - 2 * y}`), ln(`तेव्हा श्याम = ${S - 2 * y} ÷ ${m + 1} = ${b}, राम = ${m} × ${b} = ${m * b}`, `Then Shyam = ${S - 2 * y} ÷ ${m + 1} = ${b}, Ram = ${m} × ${b} = ${m * b}`), ln(`रामचे आजचे वय = ${m * b} + ${y} = ${A}`, `Ram's present age = ${m * b} + ${y} = ${A}`)] });
  } };

  // ---------- fact banks (sample — real banks are filled per exam) ----------
  const GK = [
    ['महाराष्ट्र राज्याची स्थापना कधी झाली?', '1 मे 1960', ['15 ऑगस्ट 1947', '26 जानेवारी 1950', '1 नोव्हेंबर 1956']],
    ['महाराष्ट्राचे पहिले मुख्यमंत्री कोण?', 'यशवंतराव चव्हाण', ['वसंतराव नाईक', 'शंकरराव चव्हाण', 'मारोतराव कन्नमवार']],
    ['महाराष्ट्रातील सर्वोच्च शिखर कोणते?', 'कळसूबाई', ['साल्हेर', 'महाबळेश्वर', 'तोरणा']],
    ['महाराष्ट्राची उपराजधानी कोणती?', 'नागपूर', ['पुणे', 'नाशिक', 'कोल्हापूर']],
    ['महाराष्ट्राचा राज्य प्राणी कोणता?', 'शेकरू', ['वाघ', 'हरीण', 'हत्ती']],
    ['महाराष्ट्राचा राज्य पक्षी कोणता?', 'हरियाल', ['मोर', 'पोपट', 'सारस']],
    ['महाराष्ट्राचे राज्य फूल कोणते?', 'ताम्हण', ['कमळ', 'गुलाब', 'झेंडू']],
    ['भारताचे पहिले राष्ट्रपती कोण?', 'डॉ. राजेंद्र प्रसाद', ['डॉ. सर्वपल्ली राधाकृष्णन', 'डॉ. झाकीर हुसेन', 'पं. जवाहरलाल नेहरू']],
    ['भारतीय संविधान कधी अंमलात आले?', '26 जानेवारी 1950', ['15 ऑगस्ट 1947', '26 नोव्हेंबर 1949', '1 मे 1960']],
    ['भारतीय संविधानाचे शिल्पकार कोणास म्हणतात?', 'डॉ. बाबासाहेब आंबेडकर', ['पं. जवाहरलाल नेहरू', 'सरदार वल्लभभाई पटेल', 'डॉ. राजेंद्र प्रसाद']],
    ['महाराष्ट्रातील सर्वात लांब नदी कोणती?', 'गोदावरी', ['कृष्णा', 'भीमा', 'तापी']],
    ['सध्या महाराष्ट्रात किती जिल्हे आहेत?', '36', ['35', '34', '38']],
    ['सह्याद्री पर्वताला दुसरे कोणते नाव आहे?', 'पश्चिम घाट', ['पूर्व घाट', 'सातपुडा', 'अरवली']],
    ['छत्रपती शिवाजी महाराजांचा राज्याभिषेक कोणत्या किल्ल्यावर झाला?', 'रायगड', ['शिवनेरी', 'प्रतापगड', 'सिंहगड']],
    ['छत्रपती शिवाजी महाराजांचा जन्म कोणत्या किल्ल्यावर झाला?', 'शिवनेरी', ['रायगड', 'राजगड', 'तोरणा']],
  ];
  const SYN = [['पाणी', 'जल'], ['सूर्य', 'रवी'], ['चंद्र', 'शशी'], ['घर', 'सदन'], ['डोळा', 'नयन'], ['आई', 'माता'], ['पृथ्वी', 'धरणी'], ['झाड', 'वृक्ष']];
  const ANT = [['दिवस', 'रात्र'], ['सुख', 'दुःख'], ['खरे', 'खोटे'], ['आशा', 'निराशा'], ['स्तुती', 'निंदा'], ['जय', 'पराजय'], ['आरंभ', 'शेवट'], ['ज्ञानी', 'अज्ञानी']];

  function factPool() {
    const pool = [];
    GK.forEach(([q, a, w]) => pool.push({ sec: 'gk', name: 'सामान्य ज्ञान', mk: R => mk(R, { q, a, w, steps: [`उत्तर: ${a}`] }) }));
    SYN.forEach(([x, y], i) => pool.push({ sec: 'mr', name: 'समानार्थी शब्द', mk: R => mk(R, { q: `'${x}' या शब्दाचा समानार्थी शब्द कोणता?`, a: y, w: R.shuffle(SYN.filter((_, j) => j !== i).map(p => p[1])), steps: [`${x} = ${y}`] }) }));
    ANT.forEach(([x, y], i) => pool.push({ sec: 'mr', name: 'विरुद्धार्थी शब्द', mk: R => mk(R, { q: `'${x}' या शब्दाचा विरुद्धार्थी शब्द कोणता?`, a: y, w: R.shuffle([...ANT.filter((_, j) => j !== i).map(p => p[1]), ...SYN.map(p => p[1])]), steps: [`${x} × ${y}`] }) }));
    return pool;
  }

  // ---------- exam profiles (sample counts — to be replaced after studying real papers) ----------
  const EXAMS = {
    police: { name: 'पोलीस भरती', note: 'सोपे–मध्यम, जलद गणित', mix: [0.55, 0.35, 0.10], neg: 0,
      sections: [
        { name: 'अंकगणित', n: 5, topics: ['percent', 'si', 'profit', 'avg', 'speed', 'rect', 'lcm'] },
        { name: 'बुद्धिमत्ता', n: 5, topics: ['series', 'letters', 'code', 'calendar', 'age'] },
        { name: 'मराठी व्याकरण', n: 5, facts: 'mr' },
        { name: 'सामान्य ज्ञान', n: 5, facts: 'gk' }] },
    talathi: { name: 'तलाठी भरती', note: 'मध्यम, थोडे कठीण', mix: [0.2, 0.5, 0.3], neg: 0,
      sections: [
        { name: 'अंकगणित', n: 5, topics: ['percent', 'si', 'profit', 'avg', 'work', 'speed', 'lcm', 'rect'] },
        { name: 'बुद्धिमत्ता', n: 5, topics: ['series', 'letters', 'code', 'calendar', 'age'] },
        { name: 'मराठी व्याकरण', n: 5, facts: 'mr' },
        { name: 'सामान्य ज्ञान', n: 5, facts: 'gk' }] },
    nmms: { name: '8वी NMMS', note: 'मध्यम–कठीण, विचार करायला लावणारे', mix: [0.1, 0.4, 0.5], neg: 0,
      sections: [
        { name: 'बुद्धिमत्ता (MAT)', n: 10, topics: ['series', 'letters', 'code', 'calendar', 'age'] },
        { name: 'गणित (SAT)', n: 10, topics: ['percent', 'lcm', 'si', 'profit', 'avg', 'work', 'speed', 'rect'] }] },
  };

  function paper(examKey, opts = {}) {
    const ex = EXAMS[examKey], seed = opts.seed || (Date.now() % 1e9), R = tools(seed);
    const levelOf = () => {
      if (opts.level) return opts.level;
      const x = R.r(); return x < ex.mix[0] ? 1 : x < ex.mix[0] + ex.mix[1] ? 2 : 3;
    };
    const facts = R.shuffle(factPool()), seen = new Set(), out = [];
    for (const s of ex.sections) {
      const qs = [];
      if (s.facts) {
        for (const f of facts) { if (qs.length >= s.n) break; if (f.sec !== s.facts) continue; const q = f.mk(R); if (q && !seen.has(q.q)) { seen.add(q.q); qs.push({ ...q, topic: f.name, level: 1 }); } }
      } else {
        let order = R.shuffle(s.topics);
        for (let i = 0, tries = 0; qs.length < s.n && tries < 200; tries++) {
          const key = order[i % order.length]; i++;
          const t = T[key]; let L = levelOf(); if (t.minL && L < t.minL) L = t.minL;
          const q = t.gen(R, L);
          if (q && !seen.has(q.q)) { seen.add(q.q); qs.push({ ...q, topic: t.name, level: L }); }
        }
      }
      out.push({ name: s.name, questions: qs });
    }
    return { exam: ex.name, note: ex.note, seed, sections: out };
  }

  const api = { paper, EXAMS, TEMPLATES: T, tools };
  if (typeof module !== 'undefined') module.exports = api; else root.QGen = api;
})(this);

// Scholarship (4th / 7th) question types, built from the 2020–2024 papers. No AI: answers computed by code.
(function (root) {
  'use strict';
  const G = (typeof module !== 'undefined') ? require('./engine.js') : root.QGen;
  const T0 = G.TEMPLATES;

  function mk(R, o) {
    const fmt = o.fmt || (v => String(v));
    const A = fmt(o.a), ws = [];
    const add = v => {
      if (v === undefined || v === null || (typeof v === 'number' && (!isFinite(v) || v <= 0 || v !== Math.round(v)))) return;
      const s = fmt(v); if (s !== A && !ws.includes(s) && !/NaN|undefined/.test(s)) ws.push(s);
    };
    o.w.forEach(add);
    if (typeof o.a === 'number') for (let k = 1; ws.length < 3 && k < 60; k++) [o.a + k, o.a - k].forEach(v => ws.length < 3 && add(v));
    if (ws.length < 3) return null;
    const opts = R.shuffle([A, ...ws.slice(0, 3)]);
    return { q: o.q, fig: o.fig || '', sfig: o.sfig || '', options: { A: opts[0], B: opts[1], C: opts[2], D: opts[3] }, answer: 'ABCD'[opts.indexOf(A)], steps: o.steps || [] };
  }
  const nf = v => (Math.abs(v) >= 10000 ? v.toLocaleString('en-IN') : String(v));
  const rs = v => '₹' + nf(v);
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const frac = (p, q) => { const g = gcd(p, q); p /= g; q /= g; return q === 1 ? String(p) : `${p}/${q}`; };
  const W = ['शून्य', 'एक', 'दोन', 'तीन', 'चार', 'पाच', 'सहा', 'सात', 'आठ', 'नऊ', 'दहा', 'अकरा', 'बारा', 'तेरा', 'चौदा', 'पंधरा', 'सोळा', 'सतरा', 'अठरा', 'एकोणीस', 'वीस', 'एकवीस', 'बावीस', 'तेवीस', 'चोवीस', 'पंचवीस', 'सव्वीस', 'सत्तावीस', 'अठ्ठावीस', 'एकोणतीस', 'तीस'];
  const DAYS = ['रविवार', 'सोमवार', 'मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];
  const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  // language layer (owner 2026-11-30): ln(मराठी, English) picks only words — numbers, random draws and option order never depend on it
  const ln = (mr, en) => (root.SCH && root.SCH.lang === 'en' && en !== undefined ? en : mr);
  const DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const ordS = d => (d % 100 >= 11 && d % 100 <= 13) ? 'th' : ['th', 'st', 'nd', 'rd'][d % 10] || 'th';
  const T = {};
  // old templates with the grade folded into the level (7th = one step harder)
  const wrap = (key, name) => ({ name, gen: (R, L, g7) => { const t = T0[key]; let l = Math.min(3, L + (g7 ? 1 : 0)); if (t.minL && l < t.minL) l = t.minL; return t.gen(R, l); } });

  // ═════════════ गणित ═════════════
  T.sawa = { name: 'सव्वा / साडे / पावणे', gen(R, L, g7) {
    const unit = (g7 || L > 1) && R.r() < 0.5 ? 'लाख' : 'हजार', m = unit === 'हजार' ? 1000 : 100000;
    const n = R.ri(3, 30), kind = R.pick(['सव्वा', 'साडे', 'पावणे']);
    const val = kind === 'सव्वा' ? n * m + m / 4 : kind === 'साडे' ? n * m + m / 2 : n * m - m / 4;
    const ph = `${kind} ${W[n]} ${unit}`;
    const why = kind === 'सव्वा' ? `सव्वा = ${W[n]} ${unit} + पाव (${nf(m / 4)})` : kind === 'साडे' ? `साडे = ${W[n]} ${unit} + अर्धा (${nf(m / 2)})` : `पावणे = ${W[n]} ${unit} − पाव (${nf(m / 4)})`;
    if (L === 1 && !g7) return mk(R, { q: `"${ph}" ही संख्या अंकांत कशी लिहाल?`, a: val, fmt: nf,
      w: [n * m + m / 4, n * m + m / 2, n * m + 3 * m / 4, n * m - m / 4, (n - 1) * m + m / 4], steps: [why, `= ${nf(val)}`] });
    if (unit === 'हजार') return mk(R, { q: `"${ph}" या संख्येतून किती वजा केल्यास लहानात लहान चार अंकी सम संख्या मिळेल?`, a: val - 1000, fmt: nf,
      w: [val - 1001, val - 999, (kind === 'पावणे' ? n * m + 3 * m / 4 : n * m - m / 4) - 1000, val - 100], steps: [why, `= ${nf(val)}`, 'लहानात लहान चार अंकी सम संख्या = 1000', `${nf(val)} − 1000 = ${nf(val - 1000)}`] });
    const k = R.ri(2, 9), v2 = k * m + m / 4;
    return mk(R, { q: `"${ph}" आणि "सव्वा ${W[k]} लाख" यांची बेरीज किती?`, a: val + v2, fmt: nf,
      w: [val + v2 + m / 4, val + v2 - m / 2, val + k * m, val + v2 + m], steps: [why, `= ${nf(val)}`, `सव्वा ${W[k]} लाख = ${nf(v2)}`, `बेरीज = ${nf(val + v2)}`] });
  } };

  const PLACE = ['एकक', 'दशक', 'शतक', 'हजार', 'दशहजार', 'लाख', 'दशलाख'], PLACE_EN = ['units', 'tens', 'hundreds', 'thousands', 'ten thousands', 'lakhs', 'ten lakhs'];
  T.place = { name: 'स्थानिक किंमत', gen(R, L, g7) {
    const len = Math.min(7, 4 + L + (g7 ? 1 : 0));
    const ds = R.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, len);
    if (ds[0] === 0) [ds[0], ds[1]] = [ds[1], ds[0]];
    const N = +ds.join(''), p = R.ri(1, len - 1), d = ds[len - 1 - p];
    if (d === 0) return null;
    const a = d * 10 ** p;
    return mk(R, { q: ln(`${nf(N)} या संख्येतील ${d} ची स्थानिक किंमत किती?`, `What is the place value of ${d} in the number ${nf(N)}?`), a, fmt: nf, w: [d * 10 ** (p + 1), d * 10 ** (p - 1), d, d * 10 ** (p + 2)],
      steps: [ln(`${d} हा ${PLACE[p]} स्थानी आहे`, `${d} is in the ${PLACE_EN[p]} place`), ln(`स्थानिक किंमत = ${d} × ${nf(10 ** p)} = ${nf(a)}`, `Place value = ${d} × ${nf(10 ** p)} = ${nf(a)}`), ln(`(${d} ही दर्शनी किंमत)`, `(${d} is the face value)`)] });
  } };

  T.extremes = { name: 'लहानात लहान / मोठ्यात मोठी संख्या', gen(R, L, g7) {
    const top = 3 + L + (g7 ? 1 : 0);
    const D = { 'लहानात लहान विषम': k => 10 ** (k - 1) + 1, 'मोठ्यात मोठी सम': k => 10 ** k - 2, 'लहानात लहान सम': k => 10 ** (k - 1), 'मोठ्यात मोठी विषम': k => 10 ** k - 1 };
    const DE = { 'लहानात लहान विषम': 'smallest odd', 'मोठ्यात मोठी सम': 'greatest even', 'लहानात लहान सम': 'smallest even', 'मोठ्यात मोठी विषम': 'greatest odd' };
    const names = Object.keys(D), d1 = R.pick(names), d2 = R.pick(names.filter(x => x !== d1));
    const k1 = R.ri(2, top), k2 = R.ri(2, top);
    const a = D[d1](k1), b = D[d2](k2), ans = Math.abs(a - b);
    if (ans === 0) return null;
    return mk(R, { q: ln(`${W[k1]} अंकी ${d1} संख्या आणि ${W[k2]} अंकी ${d2} संख्या यांतील फरक किती?`, `What is the difference between the ${DE[d1]} ${k1}-digit number and the ${DE[d2]} ${k2}-digit number?`), a: ans, fmt: nf, w: [a + b, ans + 2, ans - 2, ans + 10],
      steps: [ln(`${W[k1]} अंकी ${d1} = ${nf(a)}`, `${DE[d1]} ${k1}-digit number = ${nf(a)}`), ln(`${W[k2]} अंकी ${d2} = ${nf(b)}`, `${DE[d2]} ${k2}-digit number = ${nf(b)}`), ln(`फरक = ${nf(ans)}`, `Difference = ${nf(ans)}`)] });
  } };

  function perms(a) { if (a.length <= 1) return [a]; const o = []; a.forEach((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).forEach(p => o.push([x, ...p]))); return o; }
  T.digits = { name: 'दिलेल्या अंकांपासून संख्या', gen(R, L, g7) {
    const n = Math.min(6, 4 + L + (g7 ? 1 : 0) - 1);
    const ds = R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, n - 1).concat([0]);
    if (!ds.some(x => x % 2) || !ds.some(x => x && x % 2 === 0)) return null;
    const all = perms(ds).filter(p => p[0] !== 0).map(p => +p.join(''));
    const big = R.r() < 0.5, odd = R.r() < 0.5;
    const pick = arr => (big ? Math.max(...arr) : Math.min(...arr));
    const same = all.filter(x => x % 2 === (odd ? 1 : 0)), other = all.filter(x => x % 2 === (odd ? 0 : 1));
    const a = pick(same), rest = same.filter(x => x !== a);
    const desc = ln(`${big ? 'मोठ्यात मोठी' : 'लहानात लहान'} ${odd ? 'विषम' : 'सम'}`, `${big ? 'greatest' : 'smallest'} ${odd ? 'odd' : 'even'}`);
    const dl = R.shuffle(ds).join(', ');
    return mk(R, { q: ln(`${dl} यांपैकी प्रत्येक अंक एकदाच वापरून ${W[n]} अंकी ${desc} संख्या कोणती?`, `Using each of the digits ${dl} only once, which is the ${desc} ${n}-digit number?`), a, w: [pick(all), pick(other), pick(rest)],
      steps: [odd ? ln('विषम संख्येच्या एकक स्थानी विषम अंक हवा', 'An odd number needs an odd digit in the units place') : ln('सम संख्येच्या एकक स्थानी सम अंक (0 सुद्धा) हवा', 'An even number needs an even digit (0 too) in the units place'), big ? ln('उरलेले अंक मोठ्याकडून लहानाकडे', 'The other digits from the greatest to the smallest') : ln('उरलेले अंक लहानाकडून मोठ्याकडे (सुरुवातीला 0 नाही)', 'The other digits from the smallest to the greatest (not 0 first)'), ln(`उत्तर: ${a}`, `Answer: ${a}`)] });
  } };

  const roman = n => { const v = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let s = ''; for (const [x, r] of v) while (n >= x) { s += r; n -= x; } return s; };
  T.roman = { name: 'रोमन अंक', gen(R, L, g7) {
    const top = [0, 40, 100, 1000][Math.min(3, L + (g7 ? 1 : 0))], n = R.ri(4, top);
    return mk(R, { q: ln(`${n} ही संख्या रोमन अंकांत कशी लिहाल?`, `How will you write ${n} in Roman numerals?`), a: roman(n), w: [roman(n + 1), roman(n - 1), roman(n + 10), roman(n + 5)],
      steps: ['I=1, V=5, X=10, L=50, C=100, D=500, M=1000', ln('लहान अंक मोठ्याच्या आधी आला की वजा (IV=4, IX=9, XL=40)', 'A smaller numeral before a bigger one is subtracted (IV=4, IX=9, XL=40)'), `${n} = ${roman(n)}`] });
  } };

  T.count = { name: 'डझन / ग्रोस / रीम', gen(R, L, g7) {
    if (L === 1 && !g7) {
      const a = R.ri(2, 9), b = R.ri(1, 5);
      return mk(R, { q: ln(`${a} डझन + ${b} ग्रोस = किती डझन?`, `${a} dozen + ${b} gross = how many dozen?`), a: a + 12 * b, w: [a + b, a * 12 + b * 144, a + 144 * b, a + 12 * b + 12], steps: [ln('1 ग्रोस = 12 डझन', '1 gross = 12 dozen'), ln(`${b} ग्रोस = ${12 * b} डझन`, `${b} gross = ${12 * b} dozen`), ln(`${a} + ${12 * b} = ${a + 12 * b} डझन`, `${a} + ${12 * b} = ${a + 12 * b} dozen`)] });
    }
    const a = R.ri(1, 5), b = R.ri(1, Math.floor(a * 480 / 144) - 1 || 1), left = a * 480 - b * 144;
    if (left <= 0) return null;
    return mk(R, { q: ln(`${a} रीम कागदांपैकी ${b} ग्रोस कागद वापरले. तर किती डझन कागद शिल्लक राहिले?`, `Out of ${a} ream${a > 1 ? 's' : ''} of paper, ${b} gross sheets were used. How many dozen sheets are left?`), a: left / 12, w: [left, (a * 480 + b * 144) / 12, 40 * a - b, (a * 500 - b * 144) / 12],
      steps: [ln('1 रीम = 480 कागद, 1 ग्रोस = 144, 1 डझन = 12', '1 ream = 480 sheets, 1 gross = 144, 1 dozen = 12'), ln(`${a} × 480 − ${b} × 144 = ${left} कागद`, `${a} × 480 − ${b} × 144 = ${left} sheets`), ln(`${left} ÷ 12 = ${left / 12} डझन`, `${left} ÷ 12 = ${left / 12} dozen`)] });
  } };

  T.measure = { name: 'कि.ग्रॅ.–ग्रॅ., ली.–मिली, किमी–मी', gen(R, L, g7) {
    const ui = R.ri(0, 2), U = ln([['कि.ग्रॅ.', 'ग्रॅ.'], ['लीटर', 'मिली'], ['किमी', 'मी']][ui], [['kg', 'g'], ['l', 'ml'], ['km', 'm']][ui]);
    const st = L === 1 ? 50 : L === 2 ? 10 : 5;
    const x = R.ri(2, 60) * 1000 + R.ri(1, 19) * st * 10 % 1000, y = R.ri(1, 30) * 1000 + R.ri(1, 19) * st * 10 % 1000;
    const add = R.r() < 0.5, big = Math.max(x, y), sm = Math.min(x, y), ans = add ? x + y : big - sm;
    if (ans <= 0) return null;
    const dec = g7 && L >= 2;
    const fmt = v => dec ? `${(v / 1000).toFixed(3)} ${U[0]}` : `${Math.floor(v / 1000)} ${U[0]} ${v % 1000} ${U[1]}`;
    const f2 = v => `${Math.floor(v / 1000)} ${U[0]} ${v % 1000} ${U[1]}`;
    const [p, q] = add ? [x, y] : [big, sm];
    return mk(R, { q: ln(`${f2(p)} ${add ? '+' : '−'} ${f2(q)} = किती?`, `${f2(p)} ${add ? '+' : '−'} ${f2(q)} = ?`), a: ans, fmt, w: [ans + 1000, ans - 100, ans + 100, ans - 1000],
      steps: [ln(`सगळे ${U[1]} मध्ये: ${p} ${add ? '+' : '−'} ${q} = ${ans} ${U[1]}`, `All in ${U[1]}: ${p} ${add ? '+' : '−'} ${q} = ${ans} ${U[1]}`), `1000 ${U[1]} = 1 ${U[0]} → ${fmt(ans)}`] });
  } };

  T.fracAdd = { name: 'अपूर्णांकांची बेरीज', gen(R, L, g7) {
    const l = Math.min(3, L + (g7 ? 1 : 0));
    if (l === 1) {
      const b = R.ri(3, 12), a = R.ri(1, b - 1), c = R.ri(1, b - 1);
      return mk(R, { q: `${a}/${b} + ${c}/${b} = ?`, a: frac(a + c, b), w: [frac(a + c, 2 * b), frac(a + c + 1, b), frac(a * c, b), frac(a + c, b + 1)], steps: [ln('छेद सारखे → फक्त अंश मिळवा', 'Same denominators → add only the numerators'), `${a} + ${c} = ${a + c}`, `= ${frac(a + c, b)}`] });
    }
    const b = R.ri(2, 9), d = R.ri(2, 9); if (b === d) return null;
    const a = R.ri(1, b - 1), c = R.ri(1, d - 1), p = a * d + c * b, q = b * d;
    if (l === 2) return mk(R, { q: `${a}/${b} + ${c}/${d} = ?`, a: frac(p, q), w: [frac(a + c, b + d), frac(a + c, b * d), frac(p, b + d), frac(p + 1, q)], steps: [ln(`छेद सारखे करा: ${a}/${b} = ${a * d}/${q}, ${c}/${d} = ${c * b}/${q}`, `Make the denominators equal: ${a}/${b} = ${a * d}/${q}, ${c}/${d} = ${c * b}/${q}`), `${a * d} + ${c * b} = ${p}`, `= ${frac(p, q)}`] });
    const e = R.ri(2, 8), f = R.ri(1, e - 1), P = p * e + f * q, Q = q * e;
    return mk(R, { q: `${a}/${b} + ${c}/${d} + ${f}/${e} = ?`, a: frac(P, Q), w: [frac(a + c + f, b + d + e), frac(P + Q / gcd(P, Q), Q), frac(p, q), frac(P, Q * 2)], steps: [ln(`सामाईक छेद ${Q}`, `Common denominator ${Q}`), ln(`अंशांची बेरीज = ${P}`, `Sum of the numerators = ${P}`), `= ${frac(P, Q)}`] });
  } };

  T.fracOf = { name: 'संख्येची अपूर्णांक पट', gen(R, L, g7) {
    const b = R.ri(2, 9 + (g7 ? 3 : 0)), a = R.ri(1, b - 1), n = b * R.ri(2, 12); if (gcd(a, b) !== 1) return null;
    return mk(R, { q: ln(`${n} ची ${a}/${b} पट किती?`, `What is ${a}/${b} of ${n}?`), a: n * a / b, w: [n / b, n * a, n - n * a / b, n * a / b + a], steps: [`${n} ÷ ${b} = ${n / b}`, `${n / b} × ${a} = ${n * a / b}`], sfig: b <= 12 ? sfFracBar(n, a, b) : '' });
  } };

  T.fracOrder = { name: 'अपूर्णांकांची तुलना', gen(R, L, g7) {
    const l = Math.min(3, L + (g7 ? 1 : 0)), big = R.r() < 0.5, fs = [];
    if (l === 1) { const q = R.ri(5, 12); R.shuffle([...Array(q - 1).keys()].map(x => x + 1)).slice(0, 4).forEach(p => fs.push([p, q])); }
    else if (l === 2) { const p = R.ri(1, 5); R.shuffle([...Array(10).keys()].map(x => x + p + 1)).slice(0, 4).forEach(q => fs.push([p, q])); }
    else { const seen = new Set(); for (let k = 0; fs.length < 4 && k < 50; k++) { const q = R.ri(3, 12), p = R.ri(1, q - 1), v = (p / q).toFixed(6); if (!seen.has(v)) { seen.add(v); fs.push([p, q]); } } }
    if (fs.length < 4) return null;
    const val = f => f[0] / f[1], best = fs.reduce((x, y) => ((big ? val(y) > val(x) : val(y) < val(x)) ? y : x));
    const s = f => `${f[0]}/${f[1]}`, BG = ln(big ? 'मोठा' : 'लहान', big ? 'greatest' : 'smallest');
    return mk(R, { q: ln(`खालीलपैकी सर्वांत ${big ? 'मोठा' : 'लहान'} अपूर्णांक कोणता?`, `Which of the following is the ${BG} fraction?`), a: s(best), w: fs.filter(f => f !== best).map(s),
      steps: [l === 1 ? ln(`छेद सारखे → ज्याचा अंश ${big ? 'मोठा' : 'लहान'} तो ${big ? 'मोठा' : 'लहान'}`, `Same denominators → the one with the ${big ? 'bigger' : 'smaller'} numerator is the ${BG}`) : l === 2 ? ln(`अंश सारखे → ज्याचा छेद ${big ? 'लहान' : 'मोठा'} तो ${big ? 'मोठा' : 'लहान'}`, `Same numerators → the one with the ${big ? 'smaller' : 'bigger'} denominator is the ${BG}`) : ln('तिरकस गुणाकार करून तुलना करा', 'Compare by cross multiplication'), ln(`उत्तर: ${s(best)}`, `Answer: ${s(best)}`)] });
  } };

  const pl = (d, other) => [`₹${nf(Math.abs(d))} ${d > 0 ? 'नफा' : 'तोटा'}`, other];
  T.profit2 = { name: 'नफा-तोटा (व्यवहार)', gen(R, L, g7) {
    const l = Math.min(3, L + (g7 ? 1 : 0)); const PR = () => ln('नफा', 'profit'), LS = () => ln('तोटा', 'loss');
    const lab = d => `₹${nf(Math.abs(d))} ${d > 0 ? PR() : LS()}`, flip = d => `₹${nf(Math.abs(d))} ${d > 0 ? LS() : PR()}`;
    const res = d => d > 0 ? ln(`विक्री जास्त → ₹${nf(d)} नफा`, `Selling price is more → ₹${nf(d)} profit`) : ln(`विक्री कमी → ₹${nf(-d)} तोटा`, `Selling price is less → ₹${nf(-d)} loss`);
    if (l === 1) {
      const CP = R.ri(10, 60) * 50, SP = CP + R.pick([-1, 1]) * R.ri(2, 20) * 10, d = SP - CP;
      return mk(R, { q: ln(`${nf(CP)} रुपयांना घेतलेली वस्तू ${nf(SP)} रुपयांना विकली. नफा झाला की तोटा, आणि किती?`, `An article bought for Rs. ${nf(CP)} was sold for Rs. ${nf(SP)}. Was there a profit or a loss, and how much?`), a: lab(d), w: [flip(d), lab(d + 50 * Math.sign(d)), lab(2 * d)], steps: [ln(`विक्री ${nf(SP)}, खरेदी ${nf(CP)}`, `Selling price ${nf(SP)}, cost price ${nf(CP)}`), res(d)] });
    }
    if (l === 2) {
      const CP = R.ri(20, 400) * 100, E = R.ri(5, 60) * 50, SP = CP + E + R.pick([-1, 1]) * R.ri(2, 40) * 50, d = SP - CP - E;
      return mk(R, { q: ln(`एकाने जुनी गाडी ${nf(CP)} रुपयांना घेतली, दुरुस्तीसाठी ${nf(E)} रुपये खर्च केले आणि ती ${nf(SP)} रुपयांना विकली. नफा की तोटा, किती?`, `A man bought an old vehicle for Rs. ${nf(CP)}, spent Rs. ${nf(E)} on its repairs and sold it for Rs. ${nf(SP)}. Profit or loss, and how much?`), a: lab(d), w: [flip(d), lab(SP - CP), lab(d + E * Math.sign(d)), lab(2 * d), flip(SP - CP)],
        steps: [ln(`एकूण खर्च = ${nf(CP)} + ${nf(E)} = ${nf(CP + E)}`, `Total cost = ${nf(CP)} + ${nf(E)} = ${nf(CP + E)}`), `${nf(SP)} − ${nf(CP + E)} → ${res(d)}`] });
    }
    const dz = R.ri(5, 40), r = R.ri(4, 12) * 10, s = R.ri(3, 24), p = R.ri(4, 15), cost = dz * r, rev = (12 * dz - s) * p, d = rev - cost;
    if (!d) return null;
    return mk(R, { q: ln(`विक्रेत्याने ₹${r} डझन या दराने ${dz} डझन संत्री घेतली. त्यातील ${s} संत्री खराब झाली. उरलेली सर्व ₹${p} ला एक या दराने विकली. नफा की तोटा, किती?`, `A fruit seller bought ${dz} dozen oranges at Rs. ${r} a dozen. ${s} of them got spoilt. He sold all the rest at Rs. ${p} each. Profit or loss, and how much?`), a: lab(d), w: [flip(d), lab(12 * dz * p - cost), lab(2 * d), lab(d + 10 * Math.sign(d)), flip(12 * dz * p - cost)],
      steps: [ln(`खरेदी = ${dz} × ${r} = ₹${nf(cost)}`, `Cost = ${dz} × ${r} = ₹${nf(cost)}`), ln(`उरलेली संत्री = ${12 * dz} − ${s} = ${12 * dz - s}`, `Oranges left = ${12 * dz} − ${s} = ${12 * dz - s}`), ln(`विक्री = ${12 * dz - s} × ${p} = ₹${nf(rev)}`, `Sale = ${12 * dz - s} × ${p} = ₹${nf(rev)}`), `${nf(rev)} − ${nf(cost)} → ${d > 0 ? '₹' + nf(d) + ' ' + PR() : '₹' + nf(-d) + ' ' + LS()}`] });
  } };

  T.pct = { name: 'शेकडेवारी (उरलेले / एकूण)', gen(R, L, g7) {
    const l = Math.min(3, L + (g7 ? 1 : 0));
    if (l < 3) {
      const N = 100 * R.ri(2, 20), p = R.ri(1, 19) * (l === 1 ? 5 : 1) * (l === 1 ? 1 : 4) % 96 + 2, girls = N * p / 100;
      if (girls !== Math.round(girls)) return null;
      return mk(R, { q: ln(`एका शाळेत ${nf(N)} विद्यार्थी आहेत. त्यापैकी ${p}% मुली आहेत. तर मुलगे किती?`, `There are ${nf(N)} students in a school. ${p}% of them are girls. How many boys are there?`), a: N - girls, w: [girls, N - p, 100 - p], steps: [ln(`मुलगे = ${100 - p}%`, `Boys = ${100 - p}%`), `${nf(N)} × ${100 - p} ÷ 100 = ${nf(N - girls)}`] });
    }
    const N1 = 20 * R.ri(3, 15), N2 = 20 * R.ri(3, 15), p1 = 5 * R.ri(6, 14), p2 = 5 * R.ri(6, 14), g1 = N1 * p1 / 100, g2 = N2 * p2 / 100;
    return mk(R, { q: ln(`एका शाळेत ${N1} पैकी ${p1}% मुली आहेत आणि त्याच गावातील दुसऱ्या शाळेत ${N2} पैकी ${p2}% मुली आहेत. तर दोन्ही शाळांत मिळून किती मुली?`, `In a school, ${p1}% of ${N1} students are girls, and in another school of the same village, ${p2}% of ${N2} students are girls. How many girls are there in both schools together?`), a: g1 + g2, w: [(N1 + N2) * (p1 + p2) / 200, N1 + N2 - g1 - g2, g1 + g2 + 10],
      steps: [`${N1} × ${p1} ÷ 100 = ${g1}`, `${N2} × ${p2} ÷ 100 = ${g2}`, ln(`एकूण = ${g1 + g2}`, `Total = ${g1 + g2}`)] });
  } };

  T.unitary = { name: 'एकक पद्धत', gen(R, L, g7) {
    const ii = R.ri(0, 3), items = ['आंब्याच्या पेट्यांची', 'वह्यांची', 'खुर्च्यांची', 'तांदळाच्या पिशव्यांची'][ii], itE = ['boxes of mangoes', 'notebooks', 'chairs', 'bags of rice'][ii];
    const a = R.ri(3, 20 + (g7 ? 20 : 0)), u = R.ri(5, 60 + L * 100) * (L > 1 ? 5 : 1), b = R.ri(2, 30); if (a === b) return null;
    return mk(R, { q: ln(`${a} ${items} किंमत ₹${nf(a * u)} आहे. तर अशा ${b} ${items} किंमत किती?`, `The cost of ${a} ${itE} is ₹${nf(a * u)}. What is the cost of ${b} such ${itE}?`), a: b * u, fmt: rs, w: [a * u + b, b * u + u, u, a * u * b],
      steps: [ln(`एकाची किंमत = ${nf(a * u)} ÷ ${a} = ₹${u}`, `Cost of one = ${nf(a * u)} ÷ ${a} = ₹${u}`), `${b} × ${u} = ₹${nf(b * u)}`] });
  } };

  T.notes = { name: 'नोटा बदलणे', gen(R, L, g7) {
    const kinds = R.shuffle([500, 200, 100, 50]).slice(0, L + 1 > 3 ? 3 : L + 1);
    const cnt = kinds.map(() => R.ri(1, 4)), total = kinds.reduce((s, k, i) => s + k * cnt[i], 0);
    const D = R.pick([10, 20, 50].filter(d => total % d === 0 && d < Math.min(...kinds)));
    if (!D) return null;
    return mk(R, { q: ln(`${kinds.map((k, i) => `₹${k} च्या ${cnt[i]}`).join(', ')} नोटा देऊन त्याऐवजी ₹${D} च्या नोटा घेतल्या. तर ₹${D} च्या किती नोटा मिळतील?`, `${kinds.map((k, i) => `${cnt[i]} note${cnt[i] > 1 ? 's' : ''} of ₹${k}`).join(', ')} were exchanged for notes of ₹${D}. How many notes of ₹${D} will be received?`), a: total / D, w: [total, total / D + kinds.length, cnt.reduce((a, b) => a + b, 0) * 2],
      steps: [ln(`एकूण रक्कम = ${kinds.map((k, i) => `${k}×${cnt[i]}`).join(' + ')} = ₹${total}`, `Total amount = ${kinds.map((k, i) => `${k}×${cnt[i]}`).join(' + ')} = ₹${total}`), ln(`${total} ÷ ${D} = ${total / D} नोटा`, `${total} ÷ ${D} = ${total / D} notes`)] });
  } };

  const hm = (h, m) => ln(`${h} तास ${m} मिनिटे`, `${h} hr ${m} min`);
  T.time = { name: 'वेळ: तास-मिनिटे', gen(R, L, g7) {
    const l = Math.min(3, L + (g7 ? 1 : 0));
    if (l < 3) {
      const add = l === 1 || R.r() < 0.5, h1 = R.ri(2, 12), m1 = R.ri(5, 55), h2 = R.ri(1, h1 - 1 || 1), m2 = R.ri(5, 55);
      if (add) { const tm = (h1 + h2) * 60 + m1 + m2; if (m1 + m2 < 60) return null;
        return mk(R, { q: ln(`${hm(h1, m1)} + ${hm(h2, m2)} = किती?`, `${hm(h1, m1)} + ${hm(h2, m2)} = ?`), a: hm(Math.floor(tm / 60), tm % 60), w: [hm(h1 + h2, (m1 + m2) % 60), hm(Math.floor(tm / 60) + 1, tm % 60), hm(Math.floor(tm / 60), (tm % 60 + 10) % 60), hm(Math.floor(tm / 60) - 1, tm % 60)], steps: [ln(`मिनिटे: ${m1} + ${m2} = ${m1 + m2} = 1 तास ${m1 + m2 - 60} मिनिटे`, `Minutes: ${m1} + ${m2} = ${m1 + m2} = 1 hr ${m1 + m2 - 60} min`), ln(`तास: ${h1} + ${h2} + 1 = ${Math.floor(tm / 60)}`, `Hours: ${h1} + ${h2} + 1 = ${Math.floor(tm / 60)}`)] }); }
      const tm = h1 * 60 + m1 - h2 * 60 - m2; if (m1 >= m2 || tm <= 0) return null;
      return mk(R, { q: ln(`${hm(h1, m1)} − ${hm(h2, m2)} = किती?`, `${hm(h1, m1)} − ${hm(h2, m2)} = ?`), a: hm(Math.floor(tm / 60), tm % 60), w: [hm(h1 - h2, m2 - m1), hm(Math.floor(tm / 60), (tm % 60 + 10) % 60), hm(Math.floor(tm / 60) + 1, tm % 60), hm(Math.floor(tm / 60) - 1 || Math.floor(tm / 60) + 2, tm % 60)], steps: [ln(`${m1} मधून ${m2} जात नाहीत → 1 तास (60 मि) उसना`, `${m2} cannot be taken from ${m1} → borrow 1 hour (60 min)`), ln(`${m1 + 60} − ${m2} = ${tm % 60} मि, ${h1 - 1} − ${h2} = ${Math.floor(tm / 60)} तास`, `${m1 + 60} − ${m2} = ${tm % 60} min, ${h1 - 1} − ${h2} = ${Math.floor(tm / 60)} hr`)] });
    }
    const s = R.ri(5, 11) * 60 + R.pick([0, 10, 15, 20, 30, 40, 45]), d = R.ri(2, 6) * 60 + R.pick([15, 20, 35, 40, 50]), e = s + d;
    const c = v => `${String(Math.floor(v / 60) % 24).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`;
    return mk(R, { q: ln(`एक बस सकाळी ${c(s)} वाजता निघाली. प्रवासाला ${hm(Math.floor(d / 60), d % 60)} लागली. तर बस किती वाजता पोहोचली? (24 तासांचे घड्याळ)`, `A bus left at ${c(s)} in the morning. The journey took ${hm(Math.floor(d / 60), d % 60)}. At what time did the bus arrive? (24-hour clock)`), a: c(e), w: [c(e + 60), c(e - 10), c(e - 12 * 60 + 24 * 60), c(e + 10)],
      steps: [`${c(s)} + ${hm(Math.floor(d / 60), d % 60)}`, `= ${c(e)}`] });
  } };

  T.cal5 = { name: 'महिन्यात 5 वेळा येणारे वार', gen(R, L, g7) {
    const n = L === 1 && !g7 ? 31 : R.pick([30, 31]), d = R.ri(8, 28), w = R.ri(0, 6), w1 = ((w - (d - 1)) % 7 + 7) % 7;
    const k = n - 28, DY = i => ln(DAYS[i], DAYS_EN[i]), set = s => [...Array(k).keys()].map(i => DY((s + i) % 7)).join(', ');
    return mk(R, { q: ln(`एका ${n} दिवसांच्या महिन्यात ${d} तारखेला ${DAYS[w]} आहे. तर त्या महिन्यात कोणते वार 5 वेळा येतील?`, `In a month of ${n} days, the ${d}${ordS(d)} is a ${DAYS_EN[w]}. Which days will come 5 times in that month?`), a: set(w1), w: [set(w1 + 1), set(w1 + 6), set(w1 + 2), set(w)],
      steps: [ln(`${d} − 1 = ${d - 1} दिवस मागे → 1 तारखेला ${DAYS[w1]}`, `${d} − 1 = ${d - 1} days back → the 1st is a ${DAYS_EN[w1]}`), ln(`28 दिवसांत प्रत्येक वार 4 वेळा; उरलेले ${k} दिवस (29${k > 2 ? ', 30, 31' : ', 30'}) 1 तारखेपासूनचे वार`, `In 28 days every day comes 4 times; the other ${k} days (29${k > 2 ? ', 30, 31' : ', 30'}) are the days from the 1st`), `→ ${set(w1)}`] });
  } };

  const divs = n => [...Array(n).keys()].map(x => x + 1).filter(x => n % x === 0);
  T.divisors = { name: 'विभाजक', gen(R, L, g7) {
    const N = R.pick(L === 1 && !g7 ? [12, 15, 18, 20, 24, 28, 30, 36] : [36, 40, 45, 48, 60, 72, 84, 90, 96, 100]), ds = divs(N);
    if (R.r() < 0.5) return mk(R, { q: ln(`${N} चे एकूण विभाजक किती?`, `How many divisors does ${N} have in all?`), a: ds.length, w: [ds.length - 2, ds.length + 1, ds.length - 1], steps: [ln(`${N} चे विभाजक: ${ds.join(', ')}`, `Divisors of ${N}: ${ds.join(', ')}`), ln(`एकूण ${ds.length}`, `In all ${ds.length}`)] });
    const s = ds.reduce((a, b) => a + b, 0);
    return mk(R, { q: ln(`${N} च्या सर्व विभाजकांची बेरीज किती?`, `What is the sum of all the divisors of ${N}?`), a: s, w: [s - N, s - 1, s + N / 2], steps: [ln(`${N} चे विभाजक: ${ds.join(', ')}`, `Divisors of ${N}: ${ds.join(', ')}`), ln(`बेरीज = ${s}`, `Sum = ${s}`)] });
  } };

  const RULE = { 2: 'एकक स्थानी 0, 2, 4, 6, 8', 3: 'अंकांची बेरीज 3 ने विभाज्य', 4: 'शेवटच्या दोन अंकांची संख्या 4 ने विभाज्य', 5: 'एकक स्थानी 0 किंवा 5', 6: '2 ने आणि 3 ने दोन्हीने विभाज्य', 9: 'अंकांची बेरीज 9 ने विभाज्य' };
  const RULE_EN = { 2: '0, 2, 4, 6 or 8 in the units place', 3: 'sum of the digits divisible by 3', 4: 'number formed by the last two digits divisible by 4', 5: '0 or 5 in the units place', 6: 'divisible by both 2 and 3', 9: 'sum of the digits divisible by 9' };
  T.divisible = { name: 'विभाज्यतेच्या कसोट्या', gen(R, L, g7) {
    const k = R.pick(L === 1 && !g7 ? [2, 3, 5] : [3, 4, 6, 9]), lo = 1000, hi = g7 ? 999999 : 99999;
    let yes = 0; const no = [];
    for (let z = 0; z < 200 && (!yes || no.length < 3); z++) { const x = R.ri(lo, hi); if (x % k === 0) { if (!yes) yes = x; } else if (no.length < 3 && !no.includes(x)) no.push(x); }
    if (!yes || no.length < 3) return null;
    const ds = String(yes).split('').reduce((s, c) => s + +c, 0);
    return mk(R, { q: ln(`खालीलपैकी कोणत्या संख्येला ${k} ने निःशेष भाग जातो?`, `Which of the following numbers is exactly divisible by ${k}?`), a: nf(yes), w: no.map(nf), steps: [ln(`कसोटी: ${RULE[k]}`, `Test: ${RULE_EN[k]}`), k === 3 || k === 9 || k === 6 ? ln(`${yes}: अंकांची बेरीज = ${ds}`, `${yes}: sum of the digits = ${ds}`) : ln(`${yes} कसोटीत बसते`, `${yes} passes the test`)] });
  } };

  T.fence = { name: 'चौरस: परिमिती व कुंपण', gen(R, L, g7) {
    const s = R.ri(5, 30), A = s * s, MU = ln(' मी', ' m');
    if (L === 1 && !g7) return mk(R, { q: ln(`एका चौरसाकृती बागेचे क्षेत्रफळ ${A} चौ.मी. आहे. तर तिची परिमिती किती?`, `The area of a square garden is ${A} sq.m. What is its perimeter?`), a: 4 * s, fmt: v => v + MU, w: [2 * s, s, A / 2 === Math.round(A / 2) ? A / 2 : A + 1], steps: [ln(`बाजू = √${A} = ${s} मी`, `Side = √${A} = ${s} m`), ln(`परिमिती = 4 × ${s} = ${4 * s} मी`, `Perimeter = 4 × ${s} = ${4 * s} m`)] });
    const n = R.ri(2, 4), r = R.ri(2, 10) * 10;
    return mk(R, { q: ln(`${A} चौ.मी. क्षेत्रफळ असलेल्या चौरसाकृती बागेला ${W[n]} पदरी कुंपण घालायचे आहे. तारेचा दर ₹${r} प्रति मीटर असेल तर खर्च किती?`, `A fence of ${n} rounds of wire is to be put around a square garden of area ${A} sq.m. If the wire costs ₹${r} per metre, what is the cost?`), a: 4 * s * n * r, fmt: rs, w: [4 * s * r, A * n * r, s * n * r, 4 * s * n * r + r],
      steps: [ln(`बाजू = √${A} = ${s} मी`, `Side = √${A} = ${s} m`), ln(`परिमिती = ${4 * s} मी`, `Perimeter = ${4 * s} m`), ln(`${n} पदरी तार = ${4 * s} × ${n} = ${4 * s * n} मी`, `Wire for ${n} rounds = ${4 * s} × ${n} = ${4 * s * n} m`), ln(`खर्च = ${4 * s * n} × ${r} = ₹${nf(4 * s * n * r)}`, `Cost = ${4 * s * n} × ${r} = ₹${nf(4 * s * n * r)}`)] });
  } };

  const SOL = { 'घन': { 'कडा': 12, 'पृष्ठे': 6, 'शिरोबिंदू': 8 }, 'इष्टिकाचिती': { 'कडा': 12, 'पृष्ठे': 6, 'शिरोबिंदू': 8 } };
  const SOL_W = { 'घन': 'cube', 'इष्टिकाचिती': 'cuboid', 'कडा': 'edges', 'पृष्ठे': 'faces', 'शिरोबिंदू': 'vertices' };
  T.solids = { name: 'घन व इष्टिकाचिती', gen(R) {
    const sh = R.pick(Object.keys(SOL)), [p1, p2] = R.shuffle(['कडा', 'पृष्ठे', 'शिरोबिंदू']).slice(0, 2), a = SOL[sh][p1], b = SOL[sh][p2], sum = R.r() < 0.5;
    const ans = sum ? a + b : Math.abs(a - b);
    return mk(R, { q: ln(`${sh === 'घन' ? 'घनाच्या' : 'इष्टिकाचितीच्या'} ${p1} आणि ${p2} यांची ${sum ? 'बेरीज' : 'वजाबाकी (फरक)'} किती?`, `What is the ${sum ? 'sum' : 'difference'} of the number of ${SOL_W[p1]} and ${SOL_W[p2]} of a ${SOL_W[sh]}?`), a: ans, w: [20, 18, 14, 6, 4, 2, 26].filter(x => x !== ans),
      steps: [ln('घन व इष्टिकाचिती: पृष्ठे 6, कडा 12, शिरोबिंदू 8', 'Cube and cuboid: 6 faces, 12 edges, 8 vertices'), `${sum ? a : Math.max(a, b)} ${sum ? '+' : '−'} ${sum ? b : Math.min(a, b)} = ${ans}`] });
  } };

  T.circle = { name: 'वर्तुळ: त्रिज्या, व्यास, जीवा', gen(R) {
    const r = R.ri(2, 15), c = R.ri(1, 2 * r - 1), CM = ln(' सेमी', ' cm');
    return mk(R, { q: ln(`एका वर्तुळाची त्रिज्या ${r} सेमी आहे आणि त्याची एक जीवा ${c} सेमी आहे. तर सर्वांत मोठ्या जीवेची लांबी किती?`, `The radius of a circle is ${r} cm and one of its chords is ${c} cm. What is the length of its longest chord?`), a: 2 * r, fmt: v => v + CM, w: [r, c, r + c, 2 * c],
      steps: [ln('सर्वांत मोठी जीवा = व्यास', 'The longest chord = the diameter'), ln(`व्यास = 2 × त्रिज्या = 2 × ${r} = ${2 * r} सेमी`, `Diameter = 2 × radius = 2 × ${r} = ${2 * r} cm`)] });
  } };

  const PICT = [['खेळ', ['क्रिकेट', 'कबड्डी', 'खो-खो', 'फुटबॉल', 'हॉकी'], 'face', 'विद्यार्थी'], ['वाद्य', ['तबला', 'हार्मोनियम', 'बासरी', 'गिटार'], 'face', 'विद्यार्थी'], ['शाळा', ['ज्ञानदा विद्यालय', 'विद्यानिकेतन', 'जि.प. शाळा', 'साधना विद्यालय'], 'tree', 'झाडे'], ['रेशनकार्ड', ['पांढरे', 'पिवळे', 'केशरी'], 'house', 'घरे']];
  const PICT_EN = [['Game', ['Cricket', 'Kabaddi', 'Kho-kho', 'Football', 'Hockey'], 'face', 'students'], ['Instrument', ['Tabla', 'Harmonium', 'Flute', 'Guitar'], 'face', 'students'], ['School', ['Dnyanada Vidyalaya', 'Vidyaniketan', 'Z.P. School', 'Sadhana Vidyalaya'], 'tree', 'trees'], ['Ration card', ['White', 'Yellow', 'Orange'], 'house', 'houses']];
  const FONT = 'font-family="Nirmala UI, Noto Sans Devanagari, Mangal, Arial, sans-serif"';
  const ICON = { face: (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#ffd54f" stroke="#222" stroke-width="1.3"/><circle cx="${x - 3}" cy="${y - 2}" r="1.3" fill="#222"/><circle cx="${x + 3}" cy="${y - 2}" r="1.3" fill="#222"/><path d="M${x - 4},${y + 3} Q${x},${y + 7} ${x + 4},${y + 3}" fill="none" stroke="#222" stroke-width="1.3"/>`,
    tree: (x, y) => `<rect x="${x - 2}" y="${y + 2}" width="4" height="8" fill="#8d6e63"/><circle cx="${x}" cy="${y - 2}" r="8" fill="#43a047" stroke="#1b5e20" stroke-width="1"/>`,
    house: (x, y) => `<rect x="${x - 7}" y="${y - 1}" width="14" height="10" fill="#ffcc80" stroke="#222" stroke-width="1.2"/><path d="M${x - 9},${y} L${x},${y - 9} L${x + 9},${y} Z" fill="#e57373" stroke="#222" stroke-width="1.2"/>` };
  function pictoSvg(title, cats, icon, what, n, sc) {
    const LW = 150, RH = 30, IW = 24, cols = Math.max(...n), W = LW + cols * IW + 20, H = (cats.length + 1) * RH + 40;
    let b = `<rect x="1" y="1" width="${W - 2}" height="${(cats.length + 1) * RH}" fill="#fff" stroke="#222" stroke-width="1.5"/><line x1="${LW}" y1="1" x2="${LW}" y2="${(cats.length + 1) * RH + 1}" stroke="#222" stroke-width="1.5"/>`;
    b += `<text x="${LW / 2}" y="${RH / 2 + 5}" font-size="14" font-weight="700" text-anchor="middle" ${FONT}>${title}</text><text x="${LW + (W - LW) / 2}" y="${RH / 2 + 5}" font-size="14" font-weight="700" text-anchor="middle" ${FONT}>${what}</text>`;
    cats.forEach((c, i) => { const y = (i + 1) * RH; b += `<line x1="1" y1="${y}" x2="${W - 1}" y2="${y}" stroke="#222" stroke-width="1"/><text x="8" y="${y + RH / 2 + 5}" font-size="13" ${FONT}>${c}</text>`;
      for (let k = 0; k < n[i]; k++) b += ICON[icon](LW + 14 + k * IW, y + RH / 2); });
    const sy = (cats.length + 1) * RH + 24, sk = ln('प्रमाण: 1', 'Scale: 1');
    b += `<text x="4" y="${sy}" font-size="13" ${FONT}>${sk}</text>${ICON[icon](72, sy - 5)}<text x="86" y="${sy}" font-size="13" ${FONT}>= ${sc} ${what}</text>`;
    return svg(W, H, b);
  }
  T.picto = { name: 'चित्रालेख', gen(R, L, g7) {
    const pi = R.ri(0, PICT.length - 1), [title, cats, icon, what] = ln(PICT[pi], PICT_EN[pi]), sc = R.pick(L === 1 && !g7 ? [5, 10] : [10, 20, 25, 50, 100]);
    const n = cats.map(() => R.ri(1, 7)), fig = pictoSvg(title, cats, icon, what, n, sc);
    const kind = R.ri(0, 2), i = R.ri(0, cats.length - 1); let j = R.ri(0, cats.length - 1); if (j === i) j = (i + 1) % cats.length;
    if (kind === 0) return mk(R, { fig, q: ln(`चित्रालेखानुसार "${cats[i]}" (${title}) या ओळीत किती ${what} आहेत?`, `According to the pictograph, how many ${what} are there in the row "${cats[i]}" (${title})?`), a: n[i] * sc, w: [n[i], (n[i] + 1) * sc, (n[i] - 1) * sc], steps: [ln(`${n[i]} चित्रे × ${sc} = ${n[i] * sc}`, `${n[i]} pictures × ${sc} = ${n[i] * sc}`)] });
    if (kind === 1) { const tot = n.reduce((a, b) => a + b, 0) * sc; return mk(R, { fig, q: ln(`एकूण ${what} किती?`, `How many ${what} are there in all?`), a: tot, w: [tot / sc, tot + sc, tot - sc], steps: [ln(`एकूण चित्रे = ${n.reduce((a, b) => a + b, 0)}`, `Total pictures = ${n.reduce((a, b) => a + b, 0)}`), `× ${sc} = ${tot}`] }); }
    if (n[i] === n[j]) return null;
    const d = Math.abs(n[i] - n[j]) * sc;
    return mk(R, { fig, q: ln(`${cats[i]} आणि ${cats[j]} यांच्या संख्येत फरक किती?`, `What is the difference between the numbers for ${cats[i]} and ${cats[j]}?`), a: d, w: [d / sc, (n[i] + n[j]) * sc, d + sc], steps: [ln(`चित्रांचा फरक = ${Math.abs(n[i] - n[j])}`, `Difference in pictures = ${Math.abs(n[i] - n[j])}`), `× ${sc} = ${d}`] });
  } };

  T.si = wrap('si', 'सरळव्याज');
  T.lcm = wrap('lcm', 'ल.सा.वि. / म.सा.वि.');
  T.rect = wrap('rect', 'आयत: क्षेत्रफळ-परिमिती');

  // ═════════════ बुद्धिमत्ता ═════════════
  T.series = wrap('series', 'संख्या मालिका');
  T.letters = wrap('letters', 'अक्षर मालिका');
  T.code = wrap('code', 'सांकेतिक भाषा: अक्षरे सरकवणे');
  T.calendar = wrap('calendar', 'दिनदर्शिका');
  T.age = wrap('age', 'वय');

  T.wrongTerm = { name: 'मालिकेतील चुकीचे पद', gen(R, L, g7) {
    const l = Math.min(3, L + (g7 ? 1 : 0)), n = 7; let t = [], rule = '';
    if (l === 1) { const a = R.ri(2, 20), d = R.ri(2, 9); t = [...Array(n).keys()].map(i => a + i * d); rule = ln(`प्रत्येक वेळी +${d}`, `+${d} every time`); }
    else if (l === 2) { const a = R.ri(2, 15), d = R.ri(1, 4), k = R.ri(1, 3); t = [a]; for (let i = 1; i < n; i++) t.push(t[i - 1] + d + (i - 1) * k); rule = ln(`फरक दर वेळी ${k} ने वाढतो (+${d}, +${d + k}, …)`, `The difference grows by ${k} each time (+${d}, +${d + k}, …)`); }
    else { const s = R.ri(2, 6), c = R.pick([0, 1, -1]); t = [...Array(n).keys()].map(i => (s + i) ** 2 + c); rule = `${s}², ${s + 1}², …${c ? (c > 0 ? ' + 1' : ' − 1') : ''}`; }
    const i = R.ri(1, n - 2), good = t[i], bad = good + R.pick([-3, -2, -1, 1, 2, 3]);
    if (t.includes(bad) || bad <= 0) return null;
    const shown = t.slice(); shown[i] = bad;
    const others = R.shuffle(shown.filter((x, k) => k !== i)).slice(0, 3);
    return mk(R, { q: ln(`खालील संख्यामालिकेतील चुकीचे पद ओळखा.  ${shown.join(', ')}`, `Find the wrong term in the following number series.  ${shown.join(', ')}`), a: bad, w: others, steps: [rule, ln(`${bad} च्या जागी ${good} हवे`, `${good} should be in place of ${bad}`)] });
  } };

  const WORDS = ['CAT', 'DOG', 'SUN', 'PEN', 'BAT', 'CAP', 'TOP', 'BUS', 'HEN', 'COW', 'RAT', 'BED', 'JAM', 'FAN'];
  const pos = c => AB.indexOf(c) + 1;
  T.numCode = { name: 'सांकेतिक भाषा: अक्षरांचे क्रमांक', gen(R, L, g7) {
    const [w1, w2] = R.shuffle(WORDS), rev = (L === 3 || g7) && R.r() < 0.5;
    const enc = (w, k = 0, r = rev) => w.split('').map(c => (r ? 27 - pos(c) : pos(c)) + k).join('');
    return mk(R, { q: ln(`एका सांकेतिक भाषेत ${w1} = ${enc(w1)} असे लिहितात. तर ${w2} = ?`, `In a code language, ${w1} = ${enc(w1)}. Then ${w2} = ?`), a: enc(w2), w: [enc(w2, 1), enc(w2, 0, !rev), enc(w2.split('').reverse().join('')), enc(w2, -1)],
      steps: [rev ? ln('प्रत्येक अक्षराचा उलट क्रमांक (Z=1, Y=2 … A=26)', 'Each letter gets its reverse number (Z=1, Y=2 … A=26)') : ln('प्रत्येक अक्षराचा वर्णमालेतील क्रमांक (A=1 … Z=26)', 'Each letter gets its number in the alphabet (A=1 … Z=26)'), `${w2} → ${w2.split('').map(c => `${c}=${rev ? 27 - pos(c) : pos(c)}`).join(', ')}`] });
  } };

  const NAMEF = [['माणूस', 'सर्वांत बुद्धिमान प्राणी'], ['उंट', 'वाळवंटातील जहाज'], ['शेकरू', 'महाराष्ट्राचा राज्यप्राणी'], ['वाघ', 'भारताचा राष्ट्रीय प्राणी'], ['गाय', 'हंबरणारा प्राणी'], ['घोडा', 'तबेल्यात राहणारा प्राणी']];
  const ANI = ['उंदीर', 'मांजर', 'गाढव', 'कुत्रा', 'हरीण', 'ससा', 'हत्ती', 'सिंह', 'बैल', 'माकड'];
  const OBL = { 'उंदीर': 'उंदराला', 'मांजर': 'मांजराला', 'गाढव': 'गाढवाला', 'कुत्रा': 'कुत्र्याला', 'हरीण': 'हरणाला', 'ससा': 'सशाला', 'हत्ती': 'हत्तीला', 'सिंह': 'सिंहाला', 'बैल': 'बैलाला', 'माकड': 'माकडाला', 'माणूस': 'माणसाला', 'उंट': 'उंटाला', 'शेकरू': 'शेकराला', 'वाघ': 'वाघाला', 'गाय': 'गायीला', 'घोडा': 'घोड्याला' };
  const ANI_EN = { 'उंदीर': 'rat', 'मांजर': 'cat', 'गाढव': 'donkey', 'कुत्रा': 'dog', 'हरीण': 'deer', 'ससा': 'rabbit', 'हत्ती': 'elephant', 'सिंह': 'lion', 'बैल': 'ox', 'माकड': 'monkey', 'माणूस': 'man', 'उंट': 'camel', 'शेकरू': 'giant squirrel', 'वाघ': 'tiger', 'गाय': 'cow', 'घोडा': 'horse' };
  const FACT_EN = { 'माणूस': 'the most intelligent animal', 'उंट': 'the ship of the desert', 'शेकरू': 'the state animal of Maharashtra', 'वाघ': 'the national animal of India', 'गाय': 'the animal that moos', 'घोडा': 'the animal that lives in a stable' };
  T.naming = { name: 'नाव बदलले तर…', gen(R) {
    const [A, fact] = R.pick(NAMEF), pool = R.shuffle(ANI.concat(NAMEF.map(x => x[0])).filter(x => x !== A)).slice(0, 4);
    const k = R.ri(0, 3), chain = pool.slice(); chain.splice(k, 0, A); // A is never last
    const an = x => ln(x, ANI_EN[x]);
    const pairs = ln(chain.slice(0, -1).map((x, i) => `${OBL[x] || x + 'ला'} ${chain[i + 1]}`).join(', '), chain.slice(0, -1).map((x, i) => `'${ANI_EN[x]}' is called '${ANI_EN[chain[i + 1]]}'`).join(', '));
    const ans = chain[k + 1];
    return mk(R, { q: ln(`${pairs} असे म्हटले, तर ${fact} कोणाला म्हणावे?`, `If ${pairs}, then what is ${FACT_EN[A]} called?`), a: an(ans), w: [A, chain[k + 2], k > 0 ? chain[k - 1] : chain[chain.length - 1], chain[0]].filter(Boolean).map(an),
      steps: [ln(`${fact} = ${A}`, `${cap1(FACT_EN[A])} = ${ANI_EN[A]}`), ln(`${OBL[A] || A + 'ला'} ${ans} म्हटले → उत्तर ${ans}`, `'${ANI_EN[A]}' is called '${ANI_EN[ans]}' → answer ${ANI_EN[ans]}`)] });
  } };

  const DIR = ['उत्तर', 'ईशान्य', 'पूर्व', 'आग्नेय', 'दक्षिण', 'नैर्ऋत्य', 'पश्चिम', 'वायव्य'], DIR_EN = ['North', 'North-East', 'East', 'South-East', 'South', 'South-West', 'West', 'North-West'];
  const PEOPLE = ['रशीद', 'प्रणव', 'जॉन', 'अहमद', 'विजय', 'सोहम'], PEOPLE_EN = ['Rashid', 'Pranav', 'John', 'Ahmad', 'Vijay', 'Soham'];
  const person = R => { const i = R.ri(0, PEOPLE.length - 1); return ln(PEOPLE[i], PEOPLE_EN[i]); };
  T.direction = { name: 'दिशा: वळणे', gen(R, L, g7) {
    const l = Math.min(3, L + (g7 ? 1 : 0)), s = l === 1 ? R.pick([0, 2, 4, 6]) : R.ri(0, 7), who = person(R), DR = ln(DIR, DIR_EN);
    const turns = [...Array(R.ri(1, 3)).keys()].map(() => ({ r: R.r() < 0.5, d: l === 3 && R.r() < 0.5 ? 135 : 90 }));
    let f = s; turns.forEach(tn => { f += (tn.r ? 1 : -1) * tn.d / 45; }); f = ((f % 8) + 8) % 8;
    const tt = tn => ln(`${tn.r ? 'उजवीकडे' : 'डावीकडे'} ${tn.d === 90 ? 'काटकोनात' : '135 अंशात'}`, `${tn.d === 90 ? 'through a right angle' : 'through 135°'} to the ${tn.r ? 'right' : 'left'}`);
    const same = turns.every(tn => tn.r === turns[0].r && tn.d === turns[0].d);
    const how = same ? ln(`${tt(turns[0])} ${turns.length === 1 ? 'एकदा' : W[turns.length] + ' वेळा'} वळला`, `turns ${tt(turns[0])} ${turns.length === 1 ? 'once' : ['', '', 'twice', 'three times'][turns.length]}`) : ln(turns.map((tn, i) => (i ? 'नंतर ' : 'आधी ') + tt(tn)).join(', ') + ' वळला', 'turns ' + turns.map((tn, i) => (i ? 'then ' : 'first ') + tt(tn)).join(', '));
    const hand = l >= 2 && R.r() < 0.5, ans = hand ? (f + 2) % 8 : f;
    return mk(R, { q: ln(`${who} ${DIR[s]} दिशेकडे तोंड करून उभा आहे. तो ${how}. तर आता ${hand ? 'त्याच्या उजव्या हाताकडे कोणती दिशा असेल?' : 'त्याचे तोंड कोणत्या दिशेला असेल?'}`, `${who} is standing facing ${DIR_EN[s]}. He ${how}. ${hand ? 'Which direction is now on his right hand?' : 'Which direction is he facing now?'}`), a: DR[ans], w: [DR[(ans + 4) % 8], DR[(ans + 2) % 8], DR[(ans + 6) % 8], DR[(ans + 1) % 8]],
      steps: [ln('उजवीकडे वळणे = घड्याळाच्या दिशेने, डावीकडे वळणे = घड्याळाच्या उलट दिशेने; काटकोन = 90°', 'Turning right = clockwise, turning left = anticlockwise; a right angle = 90°'), ln(`शेवटी तोंड ${DIR[f]} कडे`, `In the end he faces ${DIR_EN[f]}`), hand ? ln(`उजवा हात = तोंडापासून 90° उजवीकडे → ${DIR[ans]}`, `Right hand = 90° to the right of the face → ${DIR_EN[ans]}`) : ln(`उत्तर: ${DIR[ans]}`, `Answer: ${DIR_EN[ans]}`)], sfig: sfCompass(DR, s, f, hand ? ans : null) });
  } };

  T.distance = { name: 'दिशा: अंतर', gen(R) {
    const rot = R.ri(0, 3), D4 = ln(['उत्तर', 'पूर्व', 'दक्षिण', 'पश्चिम'], ['North', 'East', 'South', 'West']).map((_, i, a) => a[(i + rot) % 4]);
    const a = R.ri(8, 30), c = R.ri(2, a - 2), b = R.ri(3, 20), who = person(R), KM = ln(' किमी', ' km');
    return mk(R, { q: ln(`${who} आधी ${D4[3]}ेला ${a} किमी गेला, नंतर ${D4[2]}ेला ${b} किमी, नंतर ${D4[1]}ेला ${c} किमी आणि शेवटी ${D4[0]}ेला ${b} किमी जाऊन थांबला. तर तो मूळ ठिकाणापासून किती किमी अंतरावर आहे?`, `${who} first went ${a} km towards the ${D4[3]}, then ${b} km towards the ${D4[2]}, then ${c} km towards the ${D4[1]} and at last ${b} km towards the ${D4[0]} and stopped. How far is he from the starting place?`), a: a - c, fmt: v => v + KM, w: [a + c, a + 2 * b + c, b, a],
      steps: [ln(`${D4[2]} ${b} आणि ${D4[0]} ${b} एकमेकांना रद्द करतात`, `${D4[2]} ${b} and ${D4[0]} ${b} cancel each other`), ln(`${D4[3]} ${a} − ${D4[1]} ${c} = ${a - c} किमी`, `${D4[3]} ${a} − ${D4[1]} ${c} = ${a - c} km`)], sfig: sfDistance([[D4[3], a], [D4[2], b], [D4[1], c], [D4[0], b]], a - c) });
  } };

  T.rank = { name: 'रांगेतील क्रमांक', gen(R, L, g7) {
    const l = Math.min(3, L + (g7 ? 1 : 0)), a = R.ri(5, 30), b = R.ri(5, 30), who = person(R);
    if (l === 1) return mk(R, { q: ln(`एका रांगेत ${who} पुढून ${a} वा आणि मागून ${b} वा आहे. तर रांगेत एकूण किती मुले आहेत?`, `In a row, ${who} is ${a}${ordS(a)} from the front and ${b}${ordS(b)} from the back. How many children are there in the row?`), a: a + b - 1, w: [a + b, a + b + 1, a + b - 2], steps: [ln(`एकूण = ${a} + ${b} − 1 (${who} दोनदा मोजला)`, `Total = ${a} + ${b} − 1 (${who} is counted twice)`), `= ${a + b - 1}`], sfig: sfRank(a, b, who) });
    if (l === 2) { const N = a + b; return mk(R, { q: ln(`${N} मुलांच्या रांगेत ${who} पुढून ${a} वा आहे. तर मागून तो कितवा?`, `In a row of ${N} children, ${who} is ${a}${ordS(a)} from the front. What is his place from the back?`), a: N - a + 1, w: [N - a, N - a + 2, a], steps: [ln(`मागून = ${N} − ${a} + 1 = ${N - a + 1}`, `From the back = ${N} − ${a} + 1 = ${N - a + 1}`)], sfig: sfRank(a, N - a + 1, who) }); }
    const N = a + b - 1, c = R.ri(1, N); if (c === a) return null;
    return mk(R, { q: ln(`एका रांगेत ${who} पुढून ${a} वा आणि मागून ${b} वा आहे. त्याच रांगेत सोहम पुढून ${c} वा आहे. तर सोहम मागून कितवा?`, `In a row, ${who} is ${a}${ordS(a)} from the front and ${b}${ordS(b)} from the back. In the same row Soham is ${c}${ordS(c)} from the front. What is Soham's place from the back?`), a: N - c + 1, w: [N - c, N - c + 2, a + b - c], steps: [ln(`एकूण = ${a} + ${b} − 1 = ${N}`, `Total = ${a} + ${b} − 1 = ${N}`), ln(`सोहम मागून = ${N} − ${c} + 1 = ${N - c + 1}`, `Soham from the back = ${N} − ${c} + 1 = ${N - c + 1}`)] });
  } };

  T.compare = { name: 'तुलना (उंच / ठेंगणा)', gen(R) {
    const oi = R.shuffle([0, 1, 2, 3]), ord = oi.map(i => ln(['अजय', 'रमेश', 'सदू', 'विजय'], ['Ajay', 'Ramesh', 'Sadu', 'Vijay'])[i]), tallQ = R.r() < 0.5;
    const st = R.shuffle([0, 1, 2]).map(i => ln(`${ord[i]} ${ord[i + 1]}पेक्षा उंच आहे`, `${ord[i]} is taller than ${ord[i + 1]}`));
    const ans = tallQ ? ord[0] : ord[3];
    return mk(R, { q: ln(`${st.join('. ')}. तर सर्वांत ${tallQ ? 'उंच' : 'ठेंगणा'} कोण?`, `${st.join('. ')}. Who is the ${tallQ ? 'tallest' : 'shortest'}?`), a: ans, w: ord.filter(x => x !== ans), steps: [ln(`क्रम (उंच → ठेंगणा): ${ord.join(' > ')}`, `Order (tall → short): ${ord.join(' > ')}`)], sfig: sfHeights(ord) });
  } };

  T.ageSum = { name: 'वयांची बेरीज', gen(R) {
    const k = R.ri(2, 4), y = R.ri(2, 8), z = R.ri(2, 8), S = R.ri(5 * k, 20 * k), ans = S + k * (y + z), YR = ln(' वर्षे', ' years');
    const nm = R.shuffle([0, 1, 2, 3, 4, 5]).slice(0, k).map(i => ln(['कविता', 'मनिषा', 'सुवर्णा', 'अजय', 'सुनील', 'राहुल'], ['Kavita', 'Manisha', 'Suvarna', 'Ajay', 'Sunil', 'Rahul'])[i]).join(', ');
    return mk(R, { q: ln(`${y} वर्षांपूर्वी ${nm} यांच्या वयांची बेरीज ${S} वर्षे होती. तर ${z} वर्षांनंतर त्यांच्या वयांची बेरीज किती असेल?`, `${y} years ago the sum of the ages of ${nm} was ${S} years. What will be the sum of their ages after ${z} years?`), a: ans, fmt: v => v + YR, w: [S + y + z, S + k * z, S + k * y, ans + k],
      steps: [ln(`प्रत्येकाचे वय ${y} + ${z} = ${y + z} वर्षांनी वाढते`, `Each one's age grows by ${y} + ${z} = ${y + z} years`), ln(`${k} जण → ${k} × ${y + z} = ${k * (y + z)}`, `${k} persons → ${k} × ${y + z} = ${k * (y + z)}`), `${S} + ${k * (y + z)} = ${ans}`] });
  } };

  T.alpha = { name: 'वर्णमालेतील स्थान', gen(R, L, g7) {
    const l = Math.min(3, L + (g7 ? 1 : 0));
    if (l === 1) { const p = R.ri(3, 24); return mk(R, { q: ln(`इंग्रजी वर्णमालेत (A ते Z) डावीकडून ${p} वे अक्षर कोणते?`, `Which is the ${p}${ordS(p)} letter from the left in the English alphabet (A to Z)?`), a: AB[p - 1], w: [AB[p], AB[p - 2], AB[26 - p]], steps: [`A=1 … ${AB[p - 1]}=${p}`], sfig: sfLetters(AB.split(''), null, p - 1) }); }
    const p = R.ri(5, 22), q = R.ri(2, 6), fromR = l === 3;
    const i = fromR ? 26 - p - q : p - 1 + q; if (i < 0 || i > 25) return null;
    return mk(R, { q: ln(`इंग्रजी वर्णमालेत (A ते Z) ${fromR ? 'उजवीकडून' : 'डावीकडून'} ${p} व्या अक्षराच्या ${fromR ? 'डावीकडील' : 'उजवीकडील'} ${q} वे अक्षर कोणते?`, `In the English alphabet (A to Z), which is the ${q}${ordS(q)} letter to the ${fromR ? 'left' : 'right'} of the ${p}${ordS(p)} letter from the ${fromR ? 'right' : 'left'}?`), a: AB[i], w: [AB[i + 1], AB[i - 1], AB[25 - i]].filter(Boolean).concat([AB[(i + 2) % 26]]),
      steps: [fromR ? ln(`उजवीकडून ${p} वे = ${AB[26 - p]}`, `${p}${ordS(p)} from the right = ${AB[26 - p]}`) : ln(`डावीकडून ${p} वे = ${AB[p - 1]}`, `${p}${ordS(p)} from the left = ${AB[p - 1]}`), ln(`${fromR ? 'डावीकडे' : 'उजवीकडे'} ${q} → ${AB[i]}`, `${q} to the ${fromR ? 'left' : 'right'} → ${AB[i]}`)], sfig: sfLetters(AB.split(''), fromR ? 26 - p : p - 1, i) });
  } };

  const LONG = ['EXTRAORDINARY', 'ADJECTIVE', 'INTELLIGENCE', 'BEAUTIFUL', 'MAHARASHTRA', 'SCHOLARSHIP', 'EDUCATION', 'COMPUTER', 'KNOWLEDGE', 'PLAYGROUND'];
  T.wordPos = { name: 'शब्दातील अक्षराचे स्थान', gen(R) {
    const w = R.pick(LONG), once = [...w].map((c, i) => [c, i]).filter(([c]) => w.indexOf(c) === w.lastIndexOf(c));
    if (!once.length) return null;
    const [c, i] = R.pick(once), right = R.r() < 0.5, k = R.ri(2, 4), j = right ? i + k : i - k;
    if (j < 0 || j >= w.length) return null;
    const pool = [...new Set(w)].filter(x => x !== w[j]);
    return mk(R, { q: ln(`'${w}' या शब्दात '${c}' या अक्षराच्या ${right ? 'उजवीकडील' : 'डावीकडील'} ${k} वे अक्षर कोणते?`, `In the word '${w}', which is the ${k}${ordS(k)} letter to the ${right ? 'right' : 'left'} of the letter '${c}'?`), a: w[j], w: [w[j + 1], w[j - 1], ...R.shuffle(pool)].filter(x => x && x !== w[j]),
      steps: [ln(`${c} हे ${i + 1} वे अक्षर`, `${c} is the ${i + 1}${ordS(i + 1)} letter`), ln(`${right ? '+' : '−'}${k} → ${j + 1} वे = ${w[j]}`, `${right ? '+' : '−'}${k} → ${j + 1}${ordS(j + 1)} = ${w[j]}`)], sfig: sfLetters(w.split(''), i, j) });
  } };

  T.digitCount = { name: 'मालिकेत अटीनुसार मोजणी', gen(R) {
    const a = R.ri(1, 9), b = R.ri(1, 9), c = R.ri(1, 9); if (a === b || b === c || a === c) return null;
    const seq = [...Array(R.ri(22, 28)).keys()].map(() => R.pick([a, b, c, a, b, R.ri(1, 9)]));
    let n = 0; for (let i = 1; i < seq.length; i++) if (seq[i] === b && seq[i - 1] === a && seq[i + 1] !== c) n++;
    if (n < 2) return null;
    const TM = ln(' वेळा', ' times');
    return mk(R, { q: ln(`खालील संख्यामालिकेत '${b}' च्या लगेच आधी '${a}' आहे, पण '${b}' च्या लगेच नंतर '${c}' नाही, असे किती वेळा झाले आहे?  ${seq.join(' ')}`, `In the following series, how many times is '${b}' immediately preceded by '${a}' but not immediately followed by '${c}'?  ${seq.join(' ')}`), a: n, w: [n + 1, n - 1, n + 2], fmt: v => v + TM,
      steps: [ln(`'${a} ${b}' जोड्या शोधा`, `Find the pairs '${a} ${b}'`), ln(`त्यानंतर '${c}' आलेल्या वगळा`, `Leave out those followed by '${c}'`), ln(`उत्तर: ${n}`, `Answer: ${n}`)] });
  } };

  const RULES = [['a × b', (a, b) => a * b], ['a + b', (a, b) => a + b], ['a² + b', (a, b) => a * a + b], ['(a + b) × 2', (a, b) => (a + b) * 2], ['a × b − a', (a, b) => a * b - a], ['a² + b²', (a, b) => a * a + b * b]];
  T.matrix = { name: 'अंकांचे कोडे (तक्ता)', gen(R, L, g7) {
    const [rn, f] = R.pick(RULES.slice(0, 2 + L + (g7 ? 1 : 0))), rows = [0, 1, 2].map(() => [R.ri(2, 9), R.ri(2, 9)]);
    const vals = rows.map(([a, b]) => f(a, b)), [a, b] = rows[2], ans = vals[2];
    let gb = ''; rows.forEach((r, i) => [r[0], r[1], i === 2 ? '?' : vals[i]].forEach((v, j) => { gb += `<rect x="${2 + j * 56}" y="${2 + i * 40}" width="56" height="40" fill="#fff" stroke="#222" stroke-width="2"/><text x="${30 + j * 56}" y="${28 + i * 40}" font-size="18" font-weight="700" text-anchor="middle" font-family="Arial">${v}</text>`; }));
    const fig = svg(172, 124, gb);
    return mk(R, { fig, q: ln('तक्त्यातील प्रश्नचिन्हाच्या जागी कोणती संख्या येईल?', 'Which number will come in place of the question mark in the table?'), a: ans, w: RULES.map(([, g]) => g(a, b)).filter(v => v !== ans).concat([ans + 1]), steps: [ln(`नियम: तिसरी संख्या = ${rn}`, `Rule: third number = ${rn}`), `${a}, ${b} → ${ans}`] });
  } };

  const FUN = [['x²', x => x * x], ['x³', x => x ** 3], ['x² + 1', x => x * x + 1], ['x² − 1', x => x * x - 1], ['2x + 1', x => 2 * x + 1], ['x × (x + 1)', x => x * (x + 1)]];
  T.analogy = { name: 'संख्या सहसंबंध', gen(R) {
    const a = R.ri(2, 9), b = R.ri(2, 9); if (a === b) return null;
    const [fn, f] = R.pick(FUN), ok = FUN.filter(([, g]) => g(a) !== f(a)).map(([, g]) => g(b)).filter(v => v !== f(b));
    return mk(R, { q: `${a} : ${f(a)} :: ${b} : ?`, a: f(b), w: ok, steps: [ln(`नियम: ${fn}`, `Rule: ${fn}`), `${b} → ${f(b)}`] });
  } };

  const PROP = [['वर्ग संख्या', x => Number.isInteger(Math.sqrt(x)), 4, 400, 'square numbers'], ['मूळ संख्या', x => x > 1 && divs(x).length === 2, 11, 97, 'prime numbers'], ['7 च्या पटीतील', x => x % 7 === 0, 14, 140, 'multiples of 7'], ['अंकांची बेरीज 9 असलेली', x => String(x).split('').reduce((s, c) => s + +c, 0) === 9, 18, 900, 'numbers with digit sum 9']];
  T.odd = { name: 'गटात न बसणारी संख्या', gen(R) {
    const [pn, p, lo, hi, pe] = R.pick(PROP), yes = [], no = [];
    for (let z = 0; z < 4000 && (yes.length < 3 || !no.length); z++) { const x = R.ri(lo, hi); if (p(x)) { if (yes.length < 3 && !yes.includes(x)) yes.push(x); } else if (!no.length && x % 2 === yes[0] % 2) no.push(x); }
    if (yes.length < 3 || !no.length) return null;
    return mk(R, { q: ln('गटात न बसणारी संख्या ओळखा.', 'Find the number that does not belong to the group.'), a: no[0], w: yes, steps: [ln(`बाकीच्या सर्व ${pn} आहेत`, `All the others are ${pe}`), ln(`${no[0]} ही ${pn} नाही`, `${no[0]} is not one of the ${pe}`)] });
  } };

  // ═════════════ आकृतीवाले प्रश्न (SVG code काढतो) ═════════════
  const svg = (w, h, body) => `<svg class="qfig" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const INK = 'stroke="#222" stroke-width="2"', SH = 'fill="#9aa5b1"';

  T.shadePct = { name: 'आकृती: रेखांकित भागाची शेकडेवारी', gen(R, L, g7) {
    const [r, c] = R.pick(L === 1 && !g7 ? [[2, 5], [4, 5], [5, 2]] : [[4, 5], [5, 5], [5, 4], [2, 5]]), N = r * c, k = R.ri(1, N - 1), pct = k * 100 / N;
    if (pct !== Math.round(pct)) return null;
    const on = new Set(R.shuffle([...Array(N).keys()]).slice(0, k)), s = 36;
    let b = ''; for (let i = 0; i < N; i++) { const x = (i % c) * s + 2, y = Math.floor(i / c) * s + 2; b += `<rect x="${x}" y="${y}" width="${s}" height="${s}" ${on.has(i) ? SH : 'fill="#fff"'} ${INK}/>`; }
    return mk(R, { fig: svg(c * s + 4, r * s + 4, b), q: ln('आकृतीतील रेखांकित भागाची शेकडेवारी किती?', 'What percentage of the figure is shaded?'), a: pct, fmt: v => v + '%', w: [100 - pct, k, pct + (100 / N)], steps: [ln(`एकूण भाग = ${N}, रेखांकित = ${k}`, `Total parts = ${N}, shaded = ${k}`), `${k}/${N} × 100 = ${pct}%`] });
  } };

  const sector = (cx, cy, rr, a0, a1, fill) => { const p = a => [cx + rr * Math.cos(a), cy + rr * Math.sin(a)].map(v => v.toFixed(1)).join(','); return `<path d="M${cx},${cy} L${p(a0)} A${rr},${rr} 0 0,1 ${p(a1)} Z" fill="${fill}" stroke="#222" stroke-width="2"/>`; };
  T.circleFrac = { name: 'आकृती: रेखांकित भागाचा सममूल्य अपूर्णांक', gen(R) {
    const n = R.pick([4, 6, 8, 10, 12]), k = R.ri(1, n - 1), m = R.ri(2, 4), on = new Set(R.shuffle([...Array(n).keys()]).slice(0, k));
    let b = ''; for (let i = 0; i < n; i++) b += sector(80, 80, 72, -Math.PI / 2 + i * 2 * Math.PI / n, -Math.PI / 2 + (i + 1) * 2 * Math.PI / n, on.has(i) ? '#9aa5b1' : '#fff');
    if (2 * k === n) return null;
    return mk(R, { fig: svg(160, 160, b), q: ln('आकृतीतील रेखांकित भागाचा सममूल्य अपूर्णांक कोणता?', 'Which fraction is equivalent to the shaded part of the figure?'), a: `${k * m}/${n * m}`, w: (() => { const seen = new Set([Math.round(k / n * 1e9)]); return [`${(n - k) * m}/${n * m}`, `${k * m}/${(n - k) * m}`, `${(k + 1) * m}/${n * m}`, `${k * m}/${(n + 1) * m}`, `${k * m + 1}/${n * m}`, `${(k + 2) * m}/${n * m}`, `${k * m}/${(n + 2) * m}`].filter(f => { const [x, y] = f.split('/').map(Number), v = Math.round(x / y * 1e9); if (seen.has(v)) return false; seen.add(v); return true; }); })(),
      steps: [ln(`एकूण ${n} समान भाग, रेखांकित ${k} → ${k}/${n}`, `${n} equal parts in all, ${k} shaded → ${k}/${n}`), ln(`अंश व छेद दोन्हीला ${m} ने गुणले → ${k * m}/${n * m}`, `Numerator and denominator both multiplied by ${m} → ${k * m}/${n * m}`)] });
  } };

  T.gridPerim = { name: 'आकृती: चौरसांच्या आकृतीची परिमिती', gen(R, L, g7) {
    const n = R.ri(5, 8 + L), cells = [[0, 0]], has = (x, y) => cells.some(c => c[0] === x && c[1] === y);
    for (let z = 0; cells.length < n && z < 200; z++) { const [x, y] = R.pick(cells), [dx, dy] = R.pick([[1, 0], [-1, 0], [0, 1], [0, -1]]); if (!has(x + dx, y + dy) && Math.abs(x + dx) < 4 && Math.abs(y + dy) < 3) cells.push([x + dx, y + dy]); }
    let adj = 0; cells.forEach(([x, y]) => { if (has(x + 1, y)) adj++; if (has(x, y + 1)) adj++; });
    const side = L === 1 && !g7 ? 1 : R.pick([1, 2, 3]), per = (4 * cells.length - 2 * adj) * side, CM = ln(' सेमी', ' cm');
    const mx = Math.min(...cells.map(c => c[0])), my = Math.min(...cells.map(c => c[1])), s = 34;
    const b = cells.map(([x, y]) => `<rect x="${(x - mx) * s + 2}" y="${(y - my) * s + 2}" width="${s}" height="${s}" fill="#fff" ${INK}/>`).join('');
    const wd = (Math.max(...cells.map(c => c[0])) - mx + 1) * s + 4, ht = (Math.max(...cells.map(c => c[1])) - my + 1) * s + 4;
    return mk(R, { fig: svg(wd, ht, b), q: ln(`आकृतीतील प्रत्येक चौरसाची बाजू ${side} सेमी आहे. तर आकृतीची परिमिती किती?`, `The side of each square in the figure is ${side} cm. What is the perimeter of the figure?`), a: per, fmt: v => v + CM, w: [cells.length * side, per + 2 * side, per - 2 * side, 4 * cells.length * side],
      steps: [ln(`बाहेरच्या कडा मोजा: ${per / side} कडा`, `Count the outer edges: ${per / side} edges`), ln(`${per / side} × ${side} = ${per} सेमी`, `${per / side} × ${side} = ${per} cm`), ln(`(आतल्या रेषा परिमितीत मोजत नाहीत)`, '(inner lines are not counted in the perimeter)')] });
  } };

  const clockSvg = (h, m) => { let b = '<circle cx="80" cy="80" r="72" fill="#fff" stroke="#222" stroke-width="3"/>';
    for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6 - Math.PI / 2; b += `<text x="${(80 + 58 * Math.cos(a)).toFixed(1)}" y="${(85 + 58 * Math.sin(a)).toFixed(1)}" font-size="14" text-anchor="middle" font-family="Arial">${i}</text>`; }
    const ha = ((h % 12) + m / 60) * Math.PI / 6 - Math.PI / 2, ma = m * Math.PI / 30 - Math.PI / 2;
    b += `<line x1="80" y1="80" x2="${(80 + 36 * Math.cos(ha)).toFixed(1)}" y2="${(80 + 36 * Math.sin(ha)).toFixed(1)}" stroke="#222" stroke-width="5" stroke-linecap="round"/>`;
    b += `<line x1="80" y1="80" x2="${(80 + 56 * Math.cos(ma)).toFixed(1)}" y2="${(80 + 56 * Math.sin(ma)).toFixed(1)}" stroke="#222" stroke-width="3" stroke-linecap="round"/><circle cx="80" cy="80" r="4"/>`;
    return svg(160, 160, b); };
  const tm = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
  T.clock = { name: 'आकृती: घड्याळ', gen(R, L, g7) {
    const h = R.ri(1, 12), m = L === 1 && !g7 ? R.pick([0, 15, 30, 45]) : R.ri(1, 11) * 5, nh = (h % 12) + 1;
    if (L === 3 || (g7 && L === 2)) { const add = R.pick([25, 40, 55, 75, 95]), tt = (h * 60 + m + add), H = Math.floor(tt / 60) % 12 || 12, M = tt % 60;
      return mk(R, { fig: clockSvg(h, m), q: ln(`घड्याळात दाखवलेल्या वेळेनंतर ${add} मिनिटांनी किती वाजतील?`, `What time will it be ${add} minutes after the time shown in the clock?`), a: tm(H, M), w: [tm(H % 12 + 1, M), tm(H, (M + 5) % 60), tm(h, (m + add) % 60), tm((H + 10) % 12 + 1, M)], steps: [ln(`घड्याळात ${tm(h, m)}`, `The clock shows ${tm(h, m)}`), ln(`+ ${add} मिनिटे = ${tm(H, M)}`, `+ ${add} minutes = ${tm(H, M)}`)], sfig: clockSvg(H, M) }); }
    const sw = m % 5 === 0 && m / 5 >= 1 && m / 5 <= 12 ? tm(m / 5, (h % 12) * 5) : tm(nh, m);
    return mk(R, { fig: clockSvg(h, m), q: ln('घड्याळात किती वाजले आहेत?', 'What is the time shown in the clock?'), a: tm(h, m), w: [sw, tm(nh, m), tm(h, (60 - m) % 60 || 30), tm(h === 1 ? 12 : h - 1, m)],
      steps: [ln('लहान काटा = तास, मोठा काटा = मिनिटे', 'Short hand = hours, long hand = minutes'), ln(`मोठा काटा ${m / 5 || 12} वर → ${m} मिनिटे`, `Long hand at ${m / 5 || 12} → ${m} minutes`), ln(`उत्तर: ${tm(h, m)}`, `Answer: ${tm(h, m)}`)] });
  } };

  T.venn = { name: 'वेन आकृती', gen(R) {
    const li = R.ri(0, 2), lab = ln([['क्रिकेट', 'कबड्डी', 'हॉकी'], ['नृत्य', 'नाट्य', 'वादन'], ['गायक', 'संगीतकार', 'नट']][li], [['Cricket', 'Kabaddi', 'Hockey'], ['Dance', 'Drama', 'Music'], ['Singers', 'Composers', 'Actors']][li]);
    const v = { a: R.ri(5, 30), b: R.ri(5, 30), c: R.ri(5, 30), ab: R.ri(2, 20), ac: R.ri(2, 20), bc: R.ri(2, 20), abc: R.ri(2, 30) };
    const C = [[95, 85], [165, 85], [130, 145]], at = [['a', 70, 70], ['b', 190, 70], ['c', 130, 185], ['ab', 130, 62], ['ac', 92, 135], ['bc', 168, 135], ['abc', 130, 108]];
    let b = C.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="62" fill="none" stroke="#222" stroke-width="2"/>`).join('');
    b += `<text x="40" y="22" font-size="13" font-family="Arial">${lab[0]}</text><text x="255" y="22" font-size="13" text-anchor="end" font-family="Arial">${lab[1]}</text><text x="255" y="205" font-size="13" text-anchor="end" font-family="Arial">${lab[2]}</text>`;
    b += at.map(([k, x, y]) => `<text x="${x}" y="${y}" font-size="15" font-weight="700" text-anchor="middle" font-family="Arial">${v[k]}</text>`).join('');
    const kind = R.ri(0, 3);
    const Q = ln([[`किमान दोन प्रकारांत असणाऱ्यांची संख्या किती?`, v.ab + v.ac + v.bc + v.abc, 'दोन किंवा तीन वर्तुळांच्या सामाईक भागांची बेरीज'],
      [`फक्त एकाच प्रकारात असणाऱ्यांची संख्या किती?`, v.a + v.b + v.c, 'फक्त एका वर्तुळात असलेल्या भागांची बेरीज'],
      [`तिन्ही प्रकारांत असणाऱ्यांची संख्या किती?`, v.abc, 'तिन्ही वर्तुळांचा मधला भाग'],
      [`"${lab[0]}" या वर्तुळात असणाऱ्यांची एकूण संख्या किती?`, v.a + v.ab + v.ac + v.abc, `${lab[0]} वर्तुळातील सर्व भागांची बेरीज`]][kind],
      [['How many are in at least two groups?', v.ab + v.ac + v.bc + v.abc, 'Sum of the parts common to two or three circles'],
      ['How many are in only one group?', v.a + v.b + v.c, 'Sum of the parts inside only one circle'],
      ['How many are in all three groups?', v.abc, 'The middle part of the three circles'],
      [`How many are there in all in the circle "${lab[0]}"?`, v.a + v.ab + v.ac + v.abc, `Sum of all the parts of the circle ${lab[0]}`]][kind]);
    return mk(R, { fig: svg(260, 215, b), q: Q[0], a: Q[1], w: [v.ab + v.ac + v.bc, v.a + v.b + v.c + v.abc, v.abc + v.ab, Q[1] + v.abc], steps: [Q[2], `= ${Q[1]}`] });
  } };

  T.speed = wrap('speed', 'वेग-अंतर-वेळ');
  T.avg = wrap('avg', 'सरासरी');
  T.percent = wrap('percent', 'शेकडेवारी');

  const WE = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty', 'twenty-one', 'twenty-two', 'twenty-three', 'twenty-four', 'twenty-five', 'twenty-six', 'twenty-seven', 'twenty-eight', 'twenty-nine', 'thirty'];
  const cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);
  const lak = (a, b, c, d) => ln([a ? `${W[a]} लक्ष` : '', b ? `${W[b]} हजार` : '', c ? `${W[c]}शे` : '', d ? W[d] : ''], [a ? `${WE[a]} lakh` : '', b ? `${WE[b]} thousand` : '', c ? `${WE[c]} hundred` : '', d ? WE[d] : '']).filter(Boolean).join(' ');
  T.words = { name: 'अक्षरी संख्या → अंक', gen(R, L) {
    const a = R.ri(1, 9), b = L === 1 ? 0 : R.ri(1, 30), c = R.ri(0, 9), d = R.ri(1, 30), N = a * 100000 + b * 1000 + c * 100 + d;
    return mk(R, { q: ln(`"${lak(a, b, c, d)}" ही संख्या अंकांत कशी लिहाल?`, `How will you write "${cap1(lak(a, b, c, d))}" in figures?`), a: N, fmt: nf, w: [a * 1000000 + b * 1000 + c * 100 + d, a * 10000 + b * 1000 + c * 100 + d, a * 100000 + b * 100 + c * 10 + d, a * 100000 + b * 1000 + d],
      steps: [ln(`${W[a]} लक्ष = ${nf(a * 100000)}`, `${cap1(WE[a])} lakh = ${nf(a * 100000)}`), b ? ln(`${W[b]} हजार = ${nf(b * 1000)}`, `${cap1(WE[b])} thousand = ${nf(b * 1000)}`) : ln('हजार स्थानी 0', '0 in the thousands place'), ln(`${c ? W[c] + 'शे = ' + c * 100 : 'शतक स्थानी 0'}, ${W[d]} = ${d}`, `${c ? cap1(WE[c]) + ' hundred = ' + c * 100 : '0 in the hundreds place'}, ${WE[d]} = ${d}`), ln(`एकूण = ${nf(N)}`, `Total = ${nf(N)}`)] });
  } };
  T.numErr = { name: 'संख्या लिहिताना झालेली चूक', gen(R) {
    const a = R.ri(2, 9), b = R.ri(1, 9), ok = a * 100000 + b, extra = R.r() < 0.5, bad = extra ? a * 1000000 + b : a * 10000 + b, wi = R.ri(0, 3), who = ['समीर', 'ईश्वर', 'प्रणव', 'सोहम'][wi], whoE = ['Sameer', 'Ishwar', 'Pranav', 'Soham'][wi];
    const d = Math.abs(bad - ok);
    return mk(R, { q: ln(`"${W[a]} लक्ष ${W[b]}" ही संख्या अंकांत लिहिताना ${who}ने चुकून ${bad} अशी लिहिली. तर त्याचे उत्तर किती फरकाने चुकले?`, `While writing "${cap1(WE[a])} lakh ${WE[b]}" in figures, ${whoE} wrote ${bad} by mistake. By how much was his answer wrong?`), a: d, fmt: nf, w: [bad, ok, extra ? d / 10 : d * 10, d + b],
      steps: [ln(`बरोबर संख्या = ${nf(ok)}`, `Correct number = ${nf(ok)}`), ln(`लिहिलेली = ${nf(bad)} (${extra ? 'एक शून्य जास्त' : 'एक शून्य कमी'})`, `Written = ${nf(bad)} (${extra ? 'one zero more' : 'one zero less'})`), ln(`फरक = ${nf(d)}`, `Difference = ${nf(d)}`)] });
  } };
  T.countDigit = { name: 'ठरावीक अंक असलेल्या संख्या', gen(R) {
    const d = R.ri(1, 9), occ = R.r() < 0.5;
    let has = 0, times = 0; for (let x = 10; x <= 99; x++) { const s = String(x); if (s.includes(d)) has++; times += s.split('').filter(c => +c === d).length; }
    const a = occ ? times : has;
    return mk(R, { q: occ ? ln(`10 ते 99 या सर्व दोन अंकी संख्या लिहिल्यास ${d} हा अंक एकूण किती वेळा लिहावा लागेल?`, `If all the two-digit numbers from 10 to 99 are written, how many times will the digit ${d} be written in all?`) : ln(`दोन अंकी संख्यांपैकी ${d} हा अंक असलेल्या संख्या किती?`, `How many two-digit numbers have the digit ${d} in them?`), a, w: [occ ? has : times, a + 1, a - 1, 20],
      steps: [ln(`दशक स्थानी ${d}: ${d}0 ते ${d}9 → 10 संख्या`, `${d} in the tens place: ${d}0 to ${d}9 → 10 numbers`), ln(`एकक स्थानी ${d}: 9 संख्या (${d}${d} दोनदा मोजली जाते)`, `${d} in the units place: 9 numbers (${d}${d} is counted twice)`), occ ? ln(`अंक लिहिले = 10 + 9 = ${times}`, `Digits written = 10 + 9 = ${times}`) : ln(`संख्या = 10 + 9 − 1 = ${has}`, `Numbers = 10 + 9 − 1 = ${has}`)] });
  } };
  T.multNth = { name: 'पट (n वी संख्या)', gen(R, L) {
    const k = R.ri(11, 49), n = R.ri(3, 9), even = L > 1 && k % 2 === 1 && R.r() < 0.6, a = even ? 2 * k * n : k * n;
    return mk(R, { q: even ? ln(`${k} ने विभाज्य असलेल्या सम संख्या चढत्या क्रमाने लावल्यास ${n} व्या स्थानावर कोणती संख्या येईल?`, `If the even numbers divisible by ${k} are written in increasing order, which number will be in the ${n}${ordS(n)} place?`) : ln(`${k} ने विभाज्य असलेल्या संख्या चढत्या क्रमाने मांडल्यास ${n} व्या स्थानावर कोणती संख्या येईल?`, `If the numbers divisible by ${k} are written in increasing order, which number will be in the ${n}${ordS(n)} place?`), a, w: [k * n, k * (n + 1), k * (n - 1), 2 * k * (n - 1)].filter(x => x !== a),
      steps: even ? [ln(`${k} च्या सम पटी = ${2 * k}, ${4 * k}, ${6 * k}…`, `Even multiples of ${k} = ${2 * k}, ${4 * k}, ${6 * k}…`), ln(`${n} वी = ${2 * k} × ${n} = ${a}`, `${n}${ordS(n)} = ${2 * k} × ${n} = ${a}`)] : [ln(`${k} च्या पटी: ${k}, ${2 * k}, ${3 * k}…`, `Multiples of ${k}: ${k}, ${2 * k}, ${3 * k}…`), ln(`${n} वी = ${k} × ${n} = ${a}`, `${n}${ordS(n)} = ${k} × ${n} = ${a}`)] });
  } };
  T.orderDiff = { name: 'चढता / उतरता क्रम', gen(R) {
    const base = R.ri(20, 89) * 1000, xs = []; while (xs.length < 5) { const x = base + R.ri(0, 2999); if (!xs.includes(x)) xs.push(x); }
    const desc = R.r() < 0.5, s = xs.slice().sort((a, b) => (desc ? b - a : a - b)), i = R.ri(0, 1), j = R.ri(3, 4), a = s[i] + s[j];
    return mk(R, { q: ln(`${xs.join(', ')} या संख्या ${desc ? 'उतरत्या' : 'चढत्या'} क्रमाने लावल्यास ${i + 1} ली/री व ${j + 1} वी संख्या यांची बेरीज किती?`, `If the numbers ${xs.join(', ')} are arranged in ${desc ? 'descending' : 'ascending'} order, what is the sum of the ${i + 1}${ordS(i + 1)} and the ${j + 1}${ordS(j + 1)} numbers?`), a, fmt: nf, w: [s[i] + s[j - 1], s[i + 1] + s[j], s[0] + s[4], s[1] + s[3]].filter(x => x !== a),
      steps: [ln(`${desc ? 'उतरता' : 'चढता'} क्रम: ${s.join(', ')}`, `${desc ? 'Descending' : 'Ascending'} order: ${s.join(', ')}`), `${s[i]} + ${s[j]} = ${nf(a)}`] });
  } };
  T.bodmas = { name: 'कंसाचा नियम (BODMAS)', gen(R) {
    if (R.r() < 0.5) { const b = R.ri(2, 9), k = R.ri(2, 9), a = b * k, c = R.ri(2, 9), d = R.ri(2, 9), ans = k + c * d;
      return mk(R, { q: ln(`सोडवा: ${a} ÷ ${b} + ${c} × ${d} = ?`, `Solve: ${a} ÷ ${b} + ${c} × ${d} = ?`), a: ans, w: [(k + c) * d, k + c + d, a / b + c + d * 2, ans + d], steps: [ln('आधी भागाकार व गुणाकार, मग बेरीज', 'First division and multiplication, then addition'), `${a} ÷ ${b} = ${k}, ${c} × ${d} = ${c * d}`, `${k} + ${c * d} = ${ans}`] }); }
    const b = R.ri(2, 6), c = R.ri(2, 6), a = b * c + R.ri(5, 30), d = R.ri(2, 15), ans = a - b * c + d;
    return mk(R, { q: ln(`सोडवा: ${a} − ${b} × ${c} + ${d} = ?`, `Solve: ${a} − ${b} × ${c} + ${d} = ?`), a: ans, w: [(a - b) * c + d, a - b * (c + d), a - b * c - d, ans + c], steps: [ln('आधी गुणाकार', 'Multiplication first'), `${b} × ${c} = ${b * c}`, `${a} − ${b * c} + ${d} = ${ans}`] });
  } };
  T.missing = { name: 'गाळलेली संख्या', gen(R) {
    const a = R.ri(20000, 90000), b = R.ri(10000, 60000), add = R.r() < 0.5, WQ = () => ln('तर □ मध्ये कोणती संख्या येईल?', 'Which number will come in □?');
    if (add) return mk(R, { q: `${a} + □ = ${a + b} ${ln('', '. ')}${WQ()}`.replace(' . ', '. '), a: b, w: [b + 10, b - 100, b + 1000, b + 6], steps: [`□ = ${a + b} − ${a} = ${b}`] });
    const big = a + b;
    return mk(R, { q: `${big} − □ = ${b} ${ln('', '. ')}${WQ()}`.replace(' . ', '. '), a, w: [a + 10, a - 100, a + 1000, big + b], steps: [`□ = ${big} − ${b} = ${a}`] });
  } };
  T.divRem = { name: 'भाज्य, भाजक, भागाकार, बाकी', gen(R) {
    const d = R.ri(12, 120), q = R.ri(20, 999), r = R.ri(1, d - 1), N = d * q + r;
    if (R.r() < 0.5) return mk(R, { q: ln(`भाजक = ${d}, भागाकार = ${q}, बाकी = ${r} असेल तर भाज्य किती?`, `If divisor = ${d}, quotient = ${q} and remainder = ${r}, what is the dividend?`), a: N, w: [d * q, d * q - r, d * (q + r), N + d], steps: [ln('भाज्य = भाजक × भागाकार + बाकी', 'Dividend = divisor × quotient + remainder'), `${d} × ${q} + ${r} = ${N}`] });
    if (q > 120) return null;
    return mk(R, { q: ln(`${N} या संख्येला कितीने भागले असता भागाकार ${q} व बाकी ${r} उरेल?`, `By which number should ${N} be divided to get the quotient ${q} and the remainder ${r}?`), a: d, w: [d + 10, d - 10, d + 5, d - 5], steps: [`${N} − ${r} = ${N - r}`, `${N - r} ÷ ${q} = ${d}`] });
  } };
  T.crypt = { name: 'अंक-कोडे (★ च्या जागी अंक)', gen(R) {
    for (let z = 0; z < 30; z++) {
      const a = R.ri(12, 98), m = R.ri(3, 9), p = a * m, as = String(a), ps = String(p);
      const dgs = [...as].filter(c => ps.includes(c)); if (!dgs.length) continue;
      const d = R.pick(dgs), A = as.replace(d, '★'), P = ps.split(d).join('★');
      const sols = [...Array(10).keys()].filter(x => { const aa = +A.replace('★', x), pp = +P.split('★').join(x); return A.replace('★', x)[0] !== '0' && aa * m === pp; });
      if (sols.length !== 1) continue;
      return mk(R, { q: ln(`${A} × ${m} = ${P}. या गुणाकारात ★ च्या जागी सगळीकडे एकच अंक आहे. तो अंक कोणता?`, `${A} × ${m} = ${P}. In this multiplication the same digit is in place of every ★. Which is that digit?`), a: +d, w: [(+d + 1) % 10, (+d + 2) % 10, (+d + 9) % 10, (+d + 5) % 10].map(x => x || 10).filter(x => x !== 10),
        steps: [ln(`★ = ${d} ठेवून पाहा`, `Try ★ = ${d}`), `${a} × ${m} = ${p} ✔`] });
    } return null;
  } };
  const TRUE = ['कोणत्याही संख्येला शून्याने गुणल्यास गुणाकार शून्य येतो.', 'कोणत्याही संख्येला 1 ने भागल्यास भागाकार तीच संख्या येते.', 'त्रिकोणाच्या तिन्ही कोनांची बेरीज 180° असते.', 'चौकोनाच्या चारही कोनांची बेरीज 360° असते.', 'आयताचा प्रत्येक कोन काटकोन असतो.', '2 ही एकमेव सम मूळ संख्या आहे.', 'वर्तुळाचा व्यास त्रिज्येच्या दुप्पट असतो.', 'दोन विषम संख्यांचा गुणाकार विषम संख्या असतो.', 'विक्री किंमत − खरेदी किंमत = नफा (विक्री जास्त असल्यास).', '25% = 25/100'];
  const TRUE_EN = ['Any number multiplied by zero gives zero.', 'Any number divided by 1 gives the same number.', 'The sum of the three angles of a triangle is 180°.', 'The sum of the four angles of a quadrilateral is 360°.', 'Every angle of a rectangle is a right angle.', '2 is the only even prime number.', 'The diameter of a circle is double its radius.', 'The product of two odd numbers is an odd number.', 'Selling price − cost price = profit (when the selling price is more).', '25% = 25/100'];
  const FALSE = [['कोणत्याही संख्येला शून्याने गुणल्यास गुणाकार तीच संख्या येते.', 'शून्याने गुणल्यास गुणाकार शून्य येतो.'], ['त्रिकोणाच्या सर्व कोनांची बेरीज एका काटकोनाएवढी असते.', 'बेरीज 180° म्हणजे दोन काटकोन.'], ['चौरसाच्या चारही कोनांची बेरीज 180° असते.', 'ती 360° असते.'], ['खरेदी किंमत + विक्री किंमत = तोटा', 'तोटा = खरेदी − विक्री.'], ['25% = 25/1000', '25% = 25/100.'], ['दोन विषम संख्यांचा गुणाकार सम संख्या असतो.', 'विषम × विषम = विषम.'], ['1 ही मूळ संख्या आहे.', '1 ला एकच विभाजक, ती मूळ नाही.'], ['वर्तुळाची त्रिज्या व्यासाच्या दुप्पट असते.', 'व्यास त्रिज्येच्या दुप्पट.'], ['कोणत्याही मूळ संख्येला दोनपेक्षा जास्त विभाजक असतात.', 'मूळ संख्येला फक्त 2 विभाजक.'], ['0.68 = 6.8%', '0.68 = 68%.']];
  const FALSE_EN = [['Any number multiplied by zero gives the same number.', 'Multiplying by zero gives zero.'], ['The sum of all the angles of a triangle is one right angle.', 'The sum is 180°, i.e. two right angles.'], ['The sum of the four angles of a square is 180°.', 'It is 360°.'], ['Cost price + selling price = loss', 'Loss = cost price − selling price.'], ['25% = 25/1000', '25% = 25/100.'], ['The product of two odd numbers is an even number.', 'odd × odd = odd.'], ['1 is a prime number.', '1 has only one divisor, so it is not prime.'], ['The radius of a circle is double its diameter.', 'The diameter is double the radius.'], ['Every prime number has more than two divisors.', 'A prime number has only 2 divisors.'], ['0.68 = 6.8%', '0.68 = 68%.']];
  T.stmt = { name: 'बरोबर / चुकीचे विधान', gen(R) {
    const TR = ln(TRUE, TRUE_EN), FA = ln(FALSE, FALSE_EN);
    const askWrong = R.r() < 0.5, f = R.pick(FA), tt = R.pick(TR);
    if (askWrong) return mk(R, { q: ln('खालीलपैकी अयोग्य (चुकीचे) विधान कोणते?', 'Which of the following statements is incorrect?'), a: f[0], w: R.shuffle(TR).slice(0, 3), steps: [ln(`"${f[0]}" चूक: ${f[1]}`, `"${f[0]}" is wrong: ${f[1]}`)] });
    return mk(R, { q: ln('खालीलपैकी अचूक (बरोबर) विधान कोणते?', 'Which of the following statements is correct?'), a: tt, w: R.shuffle(FA).slice(0, 3).map(x => x[0]), steps: [ln(`"${tt}" बरोबर`, `"${tt}" is correct`), ln('बाकीची तिन्ही विधाने चुकीची', 'The other three statements are wrong')] });
  } };
  T.fracMissing = { name: 'अपूर्णांक: गाळलेला अंश', gen(R) {
    const b = R.ri(3, 9), d = R.ri(3, 9); if (b === d || gcd(b, d) !== 1) return null;
    const a = R.ri(1, b - 1), x = R.ri(1, d - 1), num = a * d + x * b;
    return mk(R, { q: ln(`${a}/${b} + □/${d} = ${num}/${b * d} तर □ मध्ये कोणती संख्या येईल?`, `${a}/${b} + □/${d} = ${num}/${b * d}. Which number will come in □?`), a: x, w: [x + 1, x - 1, num - a, x + 2], steps: [`${a}/${b} = ${a * d}/${b * d}`, `${num} − ${a * d} = ${num - a * d} = □ × ${b}`, `□ = ${x}`] });
  } };
  T.mixed = { name: 'पूर्णांकयुक्त अपूर्णांक', gen(R) {
    const q = R.ri(2, 9), w = R.ri(2, 20), r = R.ri(1, q - 1), p = w * q + r, m = (a, b, c) => `${a} ${b}/${c}`;
    if (R.r() < 0.5) return mk(R, { q: ln(`${p}/${q} या अपूर्णांकाचे पूर्णांकयुक्त अपूर्णांकात रूपांतर करा.`, `Convert the fraction ${p}/${q} into a mixed number.`), a: m(w, r, q), w: [m(w, q, r), m(q, r, w), m(w, r + q, q), m(w - 1, r, q)], steps: [ln(`${p} ÷ ${q} = भागाकार ${w}, बाकी ${r}`, `${p} ÷ ${q} = quotient ${w}, remainder ${r}`), `= ${m(w, r, q)}`] });
    return mk(R, { q: ln(`${m(w, r, q)} हा अपूर्णांक साध्या रूपात कसा लिहाल?`, `How will you write the mixed number ${m(w, r, q)} as an improper fraction?`), a: `${p}/${q}`, w: [`${w * r + q}/${q}`, `${w + r}/${q}`, `${p}/${w}`, `${p + 1}/${q}`], steps: [`${w} × ${q} + ${r} = ${p}`, `= ${p}/${q}`] });
  } };
  T.fracTimes = { name: 'अपूर्णांक किती वेळा मिळवला', gen(R) {
    const b = R.ri(2, 6), a = R.ri(1, b - 1), N = R.ri(2, 5); if ((N * b) % a) return null;
    const k = N * b / a; if (k < 3) return null;
    return mk(R, { q: ln(`${a}/${b} या अपूर्णांकात ${a}/${b} किती वेळा मिळवल्यास बेरीज ${N} येईल?`, `How many times should ${a}/${b} be added to ${a}/${b} to get the sum ${N}?`), a: k - 1, w: [k, k - 2, k + 1], steps: [ln(`${N} ÷ ${a}/${b} = ${k} वेळा ${a}/${b}`, `${N} ÷ ${a}/${b} = ${k} times ${a}/${b}`), ln(`एक ${a}/${b} आधीच आहे → ${k} − 1 = ${k - 1}`, `One ${a}/${b} is already there → ${k} − 1 = ${k - 1}`)] });
  } };
  const dfx = (v, n = 3) => (v / 10 ** n).toFixed(n);
  T.decCompare = { name: 'दशांश: तुलना', gen(R) {
    const xs = []; for (let z = 0; xs.length < 4 && z < 50; z++) { const v = R.ri(50, 999), dp = R.pick([2, 3]); const s = dp === 2 ? (Math.round(v / 10) / 100).toFixed(2) : (v / 1000).toFixed(3); if (!xs.some(y => +y === +s)) xs.push(s); }
    if (xs.length < 4) return null;
    const big = R.r() < 0.5, best = xs.reduce((a, b) => ((big ? +b > +a : +b < +a) ? b : a));
    return mk(R, { q: ln(`खालीलपैकी सर्वांत ${big ? 'मोठी' : 'लहान'} संख्या कोणती?`, `Which is the ${big ? 'greatest' : 'smallest'} number of the following?`), a: best, w: xs.filter(x => x !== best), steps: [ln('सगळ्या संख्यांना 3 दशांश स्थळे करा', 'Write every number with 3 decimal places'), xs.map(x => (+x).toFixed(3)).join(', '), ln(`सर्वांत ${big ? 'मोठी' : 'लहान'} = ${best}`, `${big ? 'Greatest' : 'Smallest'} = ${best}`)] });
  } };
  T.decOrder = { name: 'दशांश: क्रम व फरक', gen(R) {
    const w = R.ri(1, 9), xs = []; while (xs.length < 4) { const v = w * 1000 + R.ri(10, 499); if (!xs.includes(v)) xs.push(v); }
    const s = xs.slice().sort((a, b) => a - b), d = s[3] - s[0];
    return mk(R, { q: ln(`${xs.map(x => dfx(x)).join(', ')} या संख्या चढत्या क्रमाने मांडल्यास पहिली व शेवटची संख्या यांतील फरक किती?`, `If ${xs.map(x => dfx(x)).join(', ')} are arranged in ascending order, what is the difference between the first and the last number?`), a: d, fmt: v => dfx(v), w: [s[3] - s[1], s[2] - s[0], d + 10, d + 100], steps: [ln(`चढता क्रम: ${s.map(x => dfx(x)).join(', ')}`, `Ascending order: ${s.map(x => dfx(x)).join(', ')}`), `${dfx(s[3])} − ${dfx(s[0])} = ${dfx(d)}`] });
  } };
  T.decExpand = { name: 'दशांश: विस्तारित रूप', gen(R) {
    const tn = R.ri(1, 9), u = R.ri(0, 9), te = R.ri(1, 9), h = R.ri(1, 9); if (te === h) return null;
    const parts = R.shuffle([0, 1, 2, 3]).map(i => ln([`${tn} दशक`, `${u} एकक`, `${te} दशांश`, `${h} शतांश`], [`${tn} tens`, `${u} units`, `${te} tenths`, `${h} hundredths`])[i]);
    return mk(R, { q: `${parts.join(' + ')} = ?`, a: `${tn}${u}.${te}${h}`, w: [`${tn}${u}.${h}${te}`, `${tn}${u}${te}.${h}`, `${tn}${u}${te}${h}`, `${tn}.${u}${te}${h}`], steps: [ln('दशक-एकक बिंदूच्या आधी, दशांश-शतांश बिंदूनंतर', 'Tens and units before the decimal point, tenths and hundredths after it'), `= ${tn}${u}.${te}${h}`] });
  } };
  T.decAddSub = { name: 'दशांश: बेरीज-वजाबाकी', gen(R) {
    const a = R.ri(10000, 49999), b = R.ri(1001, 9999), sub = R.r() < 0.5;
    if (sub) return mk(R, { q: ln(`दोन संख्यांची बेरीज ${dfx(a, 2)} आहे. एक संख्या ${dfx(b)} असेल तर दुसरी संख्या कोणती?`, `The sum of two numbers is ${dfx(a, 2)}. If one number is ${dfx(b)}, what is the other number?`), a: a * 10 - b, fmt: v => dfx(v), w: [a * 10 + b, a * 10 - b * 10, a * 10 - Math.floor(b / 10), a * 10 - b + 1000], steps: [ln('दशांश स्थळे सारखी करा', 'Make the decimal places equal'), `${dfx(a * 10)} − ${dfx(b)} = ${dfx(a * 10 - b)}`] });
    return mk(R, { q: `${dfx(a, 2)} + ${dfx(b)} = ?`, a: a * 10 + b, fmt: v => dfx(v), w: [a * 10 + b * 10, a + b, a * 10 + Math.floor(b / 10), a * 10 + b + 100], steps: [ln('दशांश बिंदू एकाखाली एक ठेवा', 'Keep the decimal points one below the other'), `${dfx(a * 10)} + ${dfx(b)} = ${dfx(a * 10 + b)}`] });
  } };
  const rp = v => `₹${(v / 100).toFixed(2)}`;
  T.rupee = { name: 'रुपये-पैसे', gen(R) {
    if (R.r() < 0.4) { const r = R.ri(10, 99), p = R.ri(1, 9); return mk(R, { q: ln(`${W[Math.min(r, 30)] && r <= 30 ? W[r] : r} रुपये ${W[p]} पैसे ही रक्कम दशांशात कशी लिहाल?`, `How will you write ${r <= 30 ? WE[r] : r} rupees ${WE[p]} paise in decimal form?`), a: `₹${r}.0${p}`, w: [`₹${r}.${p}`, `₹${r}.${p}${p}`, `₹${r}.00${p}`, `₹${r + 1}.0${p}`], steps: [ln('100 पैसे = 1 रुपया', '100 paise = 1 rupee'), ln(`${p} पैसे = 0.0${p} रुपया → ₹${r}.0${p}`, `${p} paise = 0.0${p} rupee → ₹${r}.0${p}`)] }); }
    const p1 = R.ri(5, 25) * 100 + R.pick([25, 50, 75]), n1 = R.ri(2, 5), p2 = R.ri(2, 9) * 100 + R.pick([25, 50, 75]), n2 = R.ri(2, 6), tot = p1 * n1 + p2 * n2;
    return mk(R, { q: ln(`${rp(p1)} या दराने ${n1} पेन आणि ${rp(p2)} या दराने ${n2} पेन्सिली घेतल्या. एकूण किती रुपये खर्च झाले?`, `${n1} pens at ${rp(p1)} each and ${n2} pencils at ${rp(p2)} each were bought. How much money was spent in all?`), a: tot, fmt: rp, w: [p1 + p2, p1 * n2 + p2 * n1, tot + 100, tot - 25], steps: [`${n1} × ${rp(p1)} = ${rp(p1 * n1)}`, `${n2} × ${rp(p2)} = ${rp(p2 * n2)}`, ln(`एकूण = ${rp(tot)}`, `Total = ${rp(tot)}`)] });
  } };
  T.unitMul = { name: 'मापन: गुणाकार-भागाकार', gen(R) {
    if (R.r() < 0.5) { const cap = R.pick([100, 125, 200, 250, 500]), L = R.ri(1, 10), n = L * 1000 / cap;
      return mk(R, { q: ln(`एका बाटलीत ${cap} मिली सुवासिक तेल मावते. ${L} लीटर तेल भरण्यासाठी किती बाटल्या लागतील?`, `A bottle holds ${cap} ml of scented oil. How many bottles are needed to fill ${L} l of oil?`), a: n, w: [n * 2, L * cap / 10, n + 2, n - 2], steps: [ln(`${L} लीटर = ${L * 1000} मिली`, `${L} l = ${L * 1000} ml`), `${L * 1000} ÷ ${cap} = ${n}`] }); }
    const kg = R.ri(2, 20), g = R.ri(1, 9) * 100, n = R.ri(3, 12), tot = (kg * 1000 + g) * n;
    const KG = ln('कि.ग्रॅ.', 'kg'), GR = ln('ग्रॅ.', 'g');
    const f = v => (v % 1000 ? `${Math.floor(v / 1000)} ${KG} ${v % 1000} ${GR}` : `${v / 1000} ${KG}`);
    return mk(R, { q: ln(`एका डब्यात ${kg} कि.ग्रॅ. ${g} ग्रॅ. तांदूळ मावतो. तर ${n} डब्यांत किती तांदूळ मावेल?`, `A box holds ${kg} kg ${g} g of rice. How much rice will ${n} boxes hold?`), a: tot, fmt: f, w: [kg * n * 1000 + g, tot * 10, tot - 1000, tot + 1000], steps: [`${kg} ${KG} ${g} ${GR} = ${kg * 1000 + g} ${GR}`, `× ${n} = ${tot} ${GR} = ${f(tot)}`] });
  } };
  const PRE = [['किलो', 3], ['हेक्टो', 2], ['डेका', 1], ['', 0], ['डेसि', -1], ['सेंटि', -2], ['मिलि', -3]], PRE_EN = ['kilo', 'hecto', 'deca', '', 'deci', 'centi', 'milli'];
  T.prefix = { name: 'किलो, हेक्टो, डेसि…', gen(R) {
    const ui = R.ri(0, 2), U = ln(['मीटर', 'ग्रॅम', 'लीटर'][ui], ['metre', 'gram', 'litre'][ui]), st = () => { const i = R.ri(0, 5), j = R.ri(i + 1, Math.min(6, i + 3)); return [i, j]; };
    const pn = i => ln(PRE[i][0], PRE_EN[i]);
    const sTxt = ([i, j], bad) => `1 ${pn(i)}${U} = ${10 ** (PRE[i][1] - PRE[j][1]) * (bad ? 10 : 1)} ${pn(j)}${U}`;
    const seen = new Set(), goods = []; for (let z = 0; goods.length < 3 && z < 40; z++) { const p = st(), s = sTxt(p); if (!seen.has(s)) { seen.add(s); goods.push(s); } }
    const bp = st(), bad = sTxt(bp, true); if (goods.length < 3 || seen.has(bad)) return null;
    return mk(R, { q: ln('खालीलपैकी चुकीचा पर्याय निवडा.', 'Choose the wrong option.'), a: bad, w: goods, steps: [ln('किलो = 1000, हेक्टो = 100, डेका = 10, डेसि = 1/10, सेंटि = 1/100, मिलि = 1/1000', 'kilo = 1000, hecto = 100, deca = 10, deci = 1/10, centi = 1/100, milli = 1/1000'), ln(`बरोबर: ${sTxt(bp)}`, `Correct: ${sTxt(bp)}`)] });
  } };
  T.thick = { name: 'जाडी / उंची', gen(R) {
    const dz = R.ri(2, 15), tk = R.pick([2, 5, 10]), h = dz * 12 * tk; if (h % 10) return null;
    const CM = ln(' सेमी', ' cm');
    return mk(R, { q: ln(`${dz} डझन वह्यांचा एक गठ्ठा बांधला. एका वहीची जाडी ${tk} मिमी आहे. तर गठ्ठ्याची उंची किती सेमी?`, `A bundle of ${dz} dozen notebooks was tied. Each notebook is ${tk} mm thick. What is the height of the bundle in cm?`), a: h / 10, fmt: v => v + CM, w: [h, dz * tk, h / 100 === Math.round(h / 100) ? h / 100 : h / 10 + 12, h / 10 + dz], steps: [ln(`वह्या = ${dz} × 12 = ${dz * 12}`, `Notebooks = ${dz} × 12 = ${dz * 12}`), ln(`उंची = ${dz * 12} × ${tk} = ${h} मिमी`, `Height = ${dz * 12} × ${tk} = ${h} mm`), ln(`${h} मिमी = ${h / 10} सेमी`, `${h} mm = ${h / 10} cm`)] });
  } };
  const TWIN = [[3, 5], [5, 7], [11, 13], [17, 19], [29, 31], [41, 43], [59, 61], [71, 73]];
  T.primePair = { name: 'जोडमूळ, सहमूळ संख्या', gen(R) {
    const tw = R.shuffle(TWIN), ev = 2 * R.ri(10, 45), pr = s => `${s[0]}, ${s[1]}`;
    if (R.r() < 0.5) { const nb = [ev, ev + R.pick([2, 4, 6])];
      return mk(R, { q: ln('खालीलपैकी कोणती जोडी जोडमूळही नाही व सहमूळही नाही?', 'Which of the following pairs is neither twin primes nor co-primes?'), a: pr(nb), w: tw.slice(0, 3).map(pr), steps: [ln(`${nb[0]} व ${nb[1]} दोन्ही सम → 2 हा सामाईक विभाजक → सहमूळ नाहीत`, `${nb[0]} and ${nb[1]} are both even → 2 is a common divisor → not co-primes`), ln('बाकीच्या जोड्या जोडमूळ (फरक 2 असलेल्या मूळ संख्या)', 'The other pairs are twin primes (prime numbers with difference 2)')] }); }
    const co = R.pick([[8, 9], [14, 15], [25, 27], [16, 21], [9, 10]]), cp = R.pick([[13, 17], [19, 23], [37, 41]]);
    return mk(R, { q: ln('खालीलपैकी जोडमूळ संख्यांची जोडी कोणती?', 'Which of the following is a pair of twin primes?'), a: pr(tw[0]), w: [pr(co), pr(cp), pr([ev, ev + 2])], steps: [ln('जोडमूळ = फरक 2 असलेल्या दोन मूळ संख्या', 'Twin primes = two prime numbers with difference 2'), `${pr(tw[0])} ✔`] });
  } };
  const isP = x => x > 1 && divs(x).length === 2;
  T.primeCount = { name: 'मूळ व संयुक्त संख्या मोजणे', gen(R) {
    const N = R.pick([20, 30, 40, 50, 100]), p = [...Array(N).keys()].map(x => x + 1).filter(isP).length, comp = N - p - 1, askC = R.r() < 0.5;
    return mk(R, { q: ln(`1 ते ${N} या संख्यांमध्ये किती ${askC ? 'संयुक्त' : 'मूळ'} संख्या आहेत?`, `How many ${askC ? 'composite' : 'prime'} numbers are there from 1 to ${N}?`), a: askC ? comp : p, w: askC ? [N - p, p, comp - 1] : [comp, p + 1, p - 1], steps: [ln(`1 ते ${N} मध्ये मूळ संख्या ${p}`, `Prime numbers from 1 to ${N}: ${p}`), ln('1 ही मूळही नाही, संयुक्तही नाही', '1 is neither prime nor composite'), ln(`संयुक्त = ${N} − ${p} − 1 = ${comp}`, `Composite = ${N} − ${p} − 1 = ${comp}`)] });
  } };
  T.squareCount = { name: 'वर्गसंख्या', gen(R) {
    const ds = R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).sort(), sq = [...Array(9).keys()].map(x => (x + 1) ** 2).filter(v => String(v).split('').some(c => ds.includes(+c)));
    return mk(R, { q: ln(`${ds.join(', ')} यांपैकी किमान एक अंक असलेल्या एक अंकी व दोन अंकी वर्गसंख्या किती?`, `How many one-digit and two-digit square numbers have at least one of the digits ${ds.join(', ')}?`), a: sq.length, w: [sq.length + 1, sq.length - 1, 9], steps: [ln('1 ते 99 मधील वर्गसंख्या: 1, 4, 9, 16, 25, 36, 49, 64, 81', 'Square numbers from 1 to 99: 1, 4, 9, 16, 25, 36, 49, 64, 81'), ln(`यांपैकी ${ds.join(', ')} असलेल्या: ${sq.join(', ')}`, `Those with ${ds.join(', ')}: ${sq.join(', ')}`), ln(`एकूण ${sq.length}`, `In all ${sq.length}`)] });
  } };
  T.si2 = { name: 'सरळव्याज: वर्षे, मुद्दल', gen(R) {
    const k = R.ri(0, 2);
    if (k === 0) { const r = R.pick([4, 5, 8, 10, 20, 25]), YR = ln(' वर्षे', ' years'); return mk(R, { q: ln(`₹${R.ri(2, 9) * 1000} रक्कम दरसाल ${r}% सरळव्याजाने किती वर्षांत दुप्पट होईल?`, `In how many years will an amount of ₹${R.ri(2, 9) * 1000} become double at ${r}% simple interest per annum?`), a: 100 / r, fmt: v => v + YR, w: [200 / r, r, 50 / r === Math.round(50 / r) ? 50 / r : 100 / r + 2, 100 / r + 5], steps: [ln('दुप्पट होणे = व्याज मुद्दलाएवढे', 'Double = interest equal to the principal'), ln(`${r}% दराने 100% व्याज → 100 ÷ ${r} = ${100 / r} वर्षे`, `100% interest at ${r}% → 100 ÷ ${r} = ${100 / r} years`)] }); }
    if (k === 1) { const P = R.ri(4, 40) * 500, r = R.ri(3, 10), tm = R.ri(2, 5), I = P * r * tm / 100; if (I !== Math.round(I)) return null;
      return mk(R, { q: ln(`दरसाल ${r}% दराने ${tm} वर्षांनी ₹${nf(I)} सरळव्याज मिळाले. तर मुद्दल किती?`, `A simple interest of ₹${nf(I)} was received after ${tm} years at ${r}% per annum. What is the principal?`), a: P, fmt: rs, w: [P + 1000, I * 100 / r, P / 2, P + I], steps: [ln('मुद्दल = व्याज × 100 ÷ (दर × वर्षे)', 'Principal = interest × 100 ÷ (rate × years)'), `${I} × 100 ÷ (${r} × ${tm}) = ₹${nf(P)}`] }); }
    const r1 = R.ri(6, 12), r2 = r1 - R.pick([1, 2]), P = R.ri(2, 20) * 5000, d = P * (r1 - r2) / 100;
    return mk(R, { q: ln(`रमेश व सुधा यांनी एका वर्षासाठी सारखी रक्कम ठेवली. रमेशला दरसाल ${r1}% व सुधाला ${r2}% व्याज मिळाले. रमेशला ₹${nf(d)} जास्त मिळाले, तर प्रत्येकाने किती रक्कम ठेवली?`, `Ramesh and Sudha deposited the same amount for one year. Ramesh got ${r1}% and Sudha got ${r2}% interest per annum. Ramesh got ₹${nf(d)} more. How much did each of them deposit?`), a: P, fmt: rs, w: [P * 2, P / 2, d * 100, P + d], steps: [ln(`दरांतील फरक = ${r1 - r2}%`, `Difference in the rates = ${r1 - r2}%`), ln(`${r1 - r2}% म्हणजे ₹${nf(d)}`, `${r1 - r2}% means ₹${nf(d)}`), `100% = ${nf(d)} × 100 ÷ ${r1 - r2} = ₹${nf(P)}`] });
  } };
  T.trees = { name: 'झाडे लावणे / तार कापणे', gen(R) {
    if (R.r() < 0.5) { const g = R.pick([2, 4, 5, 10]), Lk = g * R.ri(5, 25), both = R.r() < 0.6, n = (Lk / g + 1) * (both ? 2 : 1);
      return mk(R, { q: ln(`${Lk} किमी लांबीच्या रस्त्यावर ${both ? 'दुतर्फा' : 'एका बाजूला'} दर ${g} किमी अंतरावर एक झाड (सुरुवात व शेवट धरून) लावायचे आहे. एकूण किती झाडे लागतील?`, `Trees are to be planted on ${both ? 'both sides' : 'one side'} of a ${Lk} km long road, one tree every ${g} km (including the start and the end). How many trees are needed in all?`), a: n, w: [Lk / g * (both ? 2 : 1), (Lk / g + 1) * (both ? 1 : 2), Lk / g, n + 2], steps: [ln(`एका बाजूला: ${Lk} ÷ ${g} + 1 = ${Lk / g + 1}`, `One side: ${Lk} ÷ ${g} + 1 = ${Lk / g + 1}`), both ? ln(`दुतर्फा: × 2 = ${n}`, `Both sides: × 2 = ${n}`) : ln(`उत्तर ${n}`, `Answer ${n}`)], sfig: sfPosts(Lk / g, g, ln('किमी', 'km'), both) }); }
    const c = R.ri(3, 11), each = R.ri(5, 70), L = each * (c + 1), MU = ln(' मी', ' m');
    return mk(R, { q: ln(`${L} मीटर लांब तार ${c} ठिकाणी कापून तिचे समान तुकडे केले. तर प्रत्येक तुकड्याची लांबी किती?`, `A wire ${L} m long was cut at ${c} places into equal pieces. What is the length of each piece?`), a: each, fmt: v => v + MU, w: [L % c === 0 ? L / c : each + 7, each - 1, L % (c + 2) === 0 ? L / (c + 2) : each + 3, each + 5], steps: [ln(`${c} ठिकाणी कापले → ${c + 1} तुकडे`, `Cut at ${c} places → ${c + 1} pieces`), ln(`${L} ÷ ${c + 1} = ${each} मी`, `${L} ÷ ${c + 1} = ${each} m`)], sfig: sfCuts(c, each) });
  } };
  T.serial = { name: 'नोटांचे अनुक्रमांक', gen(R) {
    const k = R.ri(4, 15), cnt = 5 * k, A = R.ri(10000, 89999), B = A + cnt - 1;
    return mk(R, { q: ln(`एका बंडलात ${A} क्रमांकापासून ${B} क्रमांकापर्यंत ₹100 च्या नोटा आहेत. त्याऐवजी ₹500 च्या नोटा घेतल्यास किती नोटा मिळतील?`, `A bundle has ₹100 notes with serial numbers from ${A} to ${B}. How many ₹500 notes will be received in exchange?`), a: k, w: [cnt, k - 1, cnt - 1, k + 1], steps: [ln(`नोटा = ${B} − ${A} + 1 = ${cnt}`, `Notes = ${B} − ${A} + 1 = ${cnt}`), ln(`रक्कम = ₹${cnt * 100}`, `Amount = ₹${cnt * 100}`), `${cnt * 100} ÷ 500 = ${k}`] });
  } };
  T.cancel = { name: 'रक्कम कपात (%)', gen(R) {
    const X = R.ri(200, 900) * 10, p = R.pick([10, 20, 25, 30, 40, 50]), loss = X * p / 100;
    if (loss !== Math.round(loss)) return null;
    return mk(R, { q: ln(`स्वराने ₹${nf(X)} चे आगाऊ तिकीट काढले. ते रद्द केल्यावर ${p}% रक्कम कापून उरलेली रक्कम परत मिळाली. तर तिचे किती नुकसान झाले?`, `Swara booked a ticket in advance for ₹${nf(X)}. On cancelling it, ${p}% of the amount was cut and the rest was returned. How much did she lose?`), a: loss, fmt: rs, w: [X - loss, X * p / 1000 === Math.round(X * p / 1000) ? X * p / 1000 : loss + 200, loss + 100, loss - 100], steps: [ln(`नुकसान = कापलेली रक्कम`, 'Loss = the amount cut'), `${nf(X)} × ${p} ÷ 100 = ₹${nf(loss)}`] });
  } };
  T.expr = { name: 'अक्षरी पदावली', gen(R) {
    const a = R.ri(2, 9), b = R.ri(2, 9); if (a === b) return null;
    const X = ln('क्ष', 'x'), Y = ln('म', 'y');
    return mk(R, { q: ln(`चंदूने एका तासाला 'क्ष' अक्षरे या प्रमाणे ${a} तास व अलीने एका तासाला 'म' अक्षरे या प्रमाणे ${b} तास टंकलेखन केले. दोघांनी मिळून किती अक्षरांचे टंकलेखन केले?`, `Chandu typed 'x' letters per hour for ${a} hours and Ali typed 'y' letters per hour for ${b} hours. How many letters did they type together?`), a: `${a}${X} + ${b}${Y}`, w: [`${a}${X} × ${b}${Y}`, `${b}${Y} − ${a}${X}`, `${a}${Y} + ${b}${X}`], steps: [ln(`चंदू: ${a} × क्ष = ${a}क्ष`, `Chandu: ${a} × x = ${a}x`), ln(`अली: ${b} × म = ${b}म`, `Ali: ${b} × y = ${b}y`), ln(`एकूण = ${a}क्ष + ${b}म`, `Total = ${a}x + ${b}y`)] });
  } };
  T.star = { name: 'आकृती: शिरोबिंदू मोजणे', gen(R) {
    const n = R.ri(4, 8), pts = [];
    for (let i = 0; i < 2 * n; i++) { const a = -Math.PI / 2 + i * Math.PI / n, r = i % 2 ? 32 : 70; pts.push(`${(80 + r * Math.cos(a)).toFixed(1)},${(80 + r * Math.sin(a)).toFixed(1)}`); }
    return mk(R, { fig: svg(160, 160, `<polygon points="${pts.join(' ')}" fill="#fff" stroke="#222" stroke-width="2"/>`), q: ln('दिलेल्या आकृतीला किती शिरोबिंदू आहेत?', 'How many vertices does the given figure have?'), a: 2 * n, w: [n, 2 * n + 1, 2 * n - 1, 2 * n + 2], steps: [ln(`बाहेरची टोके ${n} + आतली कोपरे ${n}`, `Outer points ${n} + inner corners ${n}`), `= ${2 * n}`] });
  } };
  T.tiling = { name: 'क्षेत्रफळ व खर्च', gen(R) {
    const l = R.ri(6, 20), b = R.ri(3, l - 1), r = R.ri(2, 9) * 10, SQ = ln('चौ.मी.', 'sq.m.'), MU = ln(' मी', ' m');
    if (R.r() < 0.5) return mk(R, { q: ln(`एका आयताकृती वर्गखोलीची लांबी ${l} मी व रुंदी ${b} मी आहे. फरशी बसवण्यासाठी ₹${r} प्रति चौ.मी. दराने किती खर्च येईल?`, `A rectangular classroom is ${l} m long and ${b} m wide. What will be the cost of tiling its floor at ₹${r} per sq.m.?`), a: l * b * r, fmt: rs, w: [2 * (l + b) * r, (l + b) * r, l * b, l * b * r + r], steps: [ln(`क्षेत्रफळ = ${l} × ${b} = ${l * b} चौ.मी.`, `Area = ${l} × ${b} = ${l * b} sq.m.`), `× ₹${r} = ₹${nf(l * b * r)}`], sfig: sfRect(l, b, `${l} × ${b} = ${l * b} ${SQ}`) });
    const cost = l * b * r;
    return mk(R, { q: ln(`एका आयताकृती भिंतीला रंग देण्यासाठी ₹${r} प्रति चौ.मी. दराने ₹${nf(cost)} खर्च येतो. भिंतीची लांबी ${l} मी असल्यास रुंदी किती?`, `Painting a rectangular wall at ₹${r} per sq.m. costs ₹${nf(cost)}. If the wall is ${l} m long, what is its breadth?`), a: b, fmt: v => v + MU, w: [cost / r, b + 2, b + 1, l], steps: [ln(`क्षेत्रफळ = ${nf(cost)} ÷ ${r} = ${l * b} चौ.मी.`, `Area = ${nf(cost)} ÷ ${r} = ${l * b} sq.m.`), ln(`रुंदी = ${l * b} ÷ ${l} = ${b} मी`, `Breadth = ${l * b} ÷ ${l} = ${b} m`)], sfig: sfRect(l, b, ln(`क्षेत्रफळ ${l * b} चौ.मी.`, `Area ${l * b} sq.m.`)) });
  } };


  // ═════════════ बुद्धिमत्ता: शब्दांवरचे व तर्काचे प्रश्न (4थी पातळी) ═════════════
  const REL = [ // [संबंध, जोड्या]
    ['व्यक्ती → कामाचे ठिकाण', [['डॉक्टर', 'दवाखाना'], ['शिक्षक', 'शाळा'], ['शेतकरी', 'शेत'], ['वकील', 'न्यायालय'], ['पुजारी', 'मंदिर'], ['विक्रेता', 'दुकान'], ['कामगार', 'कारखाना'], ['वैमानिक', 'विमान']]],
    ['प्राणी → राहण्याची जागा', [['पक्षी', 'घरटे'], ['घोडा', 'तबेला'], ['गाय', 'गोठा'], ['सिंह', 'गुहा'], ['मधमाशी', 'पोळे'], ['उंदीर', 'बीळ'], ['माणूस', 'घर'], ['कोळी', 'जाळे']]],
    ['प्राणी → त्याचा आवाज', [['गाय', 'हंबरणे'], ['घोडा', 'खिंकाळणे'], ['सिंह', 'गर्जना'], ['कुत्रा', 'भुंकणे'], ['हत्ती', 'चीत्कार'], ['कावळा', 'कावकाव']]],
    ['प्राणी → त्याचे पिल्लू', [['गाय', 'वासरू'], ['घोडा', 'शिंगरू'], ['शेळी', 'करडू'], ['म्हैस', 'रेडकू'], ['हरीण', 'पाडस'], ['कोंबडी', 'पिल्लू']]],
    ['व्यक्ती → वापरण्याचे साधन', [['शिंपी', 'सुई'], ['सुतार', 'करवत'], ['शेतकरी', 'नांगर'], ['चित्रकार', 'कुंचला'], ['न्हावी', 'वस्तरा'], ['माळी', 'खुरपे'], ['लेखक', 'लेखणी']]],
    ['अवयव → त्याचे काम', [['डोळे', 'पाहणे'], ['कान', 'ऐकणे'], ['नाक', 'वास घेणे'], ['जीभ', 'चव घेणे'], ['पाय', 'चालणे'], ['दात', 'चावणे']]],
    ['पदार्थ → कशापासून बनतो', [['लोणी', 'दूध'], ['कपडा', 'धागा'], ['साखर', 'ऊस'], ['कागद', 'लाकूड'], ['तेल', 'शेंगदाणे'], ['पोळी', 'कणीक']]],
    ['विरुद्ध अर्थ', [['उंच', 'ठेंगणा'], ['जाड', 'बारीक'], ['सुरुवात', 'शेवट'], ['जय', 'पराजय'], ['आळशी', 'उद्योगी'], ['श्रीमंत', 'गरीब'], ['प्रकाश', 'अंधार']]],
    ['राशी → तिचे एकक', [['लांबी', 'मीटर'], ['वस्तुमान', 'किलोग्रॅम'], ['वेळ', 'सेकंद'], ['धारकता', 'लीटर'], ['तापमान', 'अंश सेल्सिअस']]],
  ];
  const REL_EN = ['person → place of work', 'animal → its home', 'animal → its sound', 'animal → its young one', 'person → tool used', 'body part → its work', 'thing → what it is made from', 'opposite meaning', 'quantity → its unit'];
  // English words for the word banks (same item, same position → same question in both languages)
  const WEN = { 'डॉक्टर': 'doctor', 'दवाखाना': 'hospital', 'शिक्षक': 'teacher', 'शाळा': 'school', 'शेतकरी': 'farmer', 'शेत': 'farm', 'वकील': 'lawyer', 'न्यायालय': 'court', 'पुजारी': 'priest', 'मंदिर': 'temple', 'विक्रेता': 'shopkeeper', 'दुकान': 'shop', 'कामगार': 'worker', 'कारखाना': 'factory', 'वैमानिक': 'pilot', 'विमान': 'aeroplane',
    'पक्षी': 'bird', 'घरटे': 'nest', 'घोडा': 'horse', 'तबेला': 'stable', 'गाय': 'cow', 'गोठा': 'cowshed', 'सिंह': 'lion', 'गुहा': 'den', 'मधमाशी': 'bee', 'पोळे': 'hive', 'उंदीर': 'rat', 'बीळ': 'hole', 'माणूस': 'man', 'घर': 'house', 'कोळी': 'spider', 'जाळे': 'web',
    'हंबरणे': 'moo', 'खिंकाळणे': 'neigh', 'गर्जना': 'roar', 'कुत्रा': 'dog', 'भुंकणे': 'bark', 'हत्ती': 'elephant', 'चीत्कार': 'trumpet', 'कावळा': 'crow', 'कावकाव': 'caw',
    'वासरू': 'calf', 'शिंगरू': 'foal', 'शेळी': 'goat', 'करडू': 'kid', 'म्हैस': 'buffalo', 'रेडकू': 'buffalo calf', 'हरीण': 'deer', 'पाडस': 'fawn', 'कोंबडी': 'hen', 'पिल्लू': 'chick',
    'शिंपी': 'tailor', 'सुई': 'needle', 'सुतार': 'carpenter', 'करवत': 'saw', 'नांगर': 'plough', 'चित्रकार': 'painter', 'कुंचला': 'brush', 'न्हावी': 'barber', 'वस्तरा': 'razor', 'माळी': 'gardener', 'खुरपे': 'trowel', 'लेखक': 'writer', 'लेखणी': 'pen',
    'डोळे': 'eyes', 'पाहणे': 'see', 'कान': 'ears', 'ऐकणे': 'hear', 'नाक': 'nose', 'वास घेणे': 'smell', 'जीभ': 'tongue', 'चव घेणे': 'taste', 'पाय': 'legs', 'चालणे': 'walk', 'दात': 'teeth', 'चावणे': 'chew',
    'लोणी': 'butter', 'दूध': 'milk', 'कपडा': 'cloth', 'धागा': 'thread', 'साखर': 'sugar', 'ऊस': 'sugarcane', 'कागद': 'paper', 'लाकूड': 'wood', 'तेल': 'oil', 'शेंगदाणे': 'groundnuts', 'पोळी': 'chapati', 'कणीक': 'dough',
    'उंच': 'tall', 'ठेंगणा': 'short', 'जाड': 'thick', 'बारीक': 'thin', 'सुरुवात': 'beginning', 'शेवट': 'end', 'जय': 'victory', 'पराजय': 'defeat', 'आळशी': 'lazy', 'उद्योगी': 'hard-working', 'श्रीमंत': 'rich', 'गरीब': 'poor', 'प्रकाश': 'light', 'अंधार': 'darkness',
    'लांबी': 'length', 'मीटर': 'metre', 'वस्तुमान': 'mass', 'किलोग्रॅम': 'kilogram', 'वेळ': 'time', 'सेकंद': 'second', 'धारकता': 'capacity', 'लीटर': 'litre', 'तापमान': 'temperature', 'अंश सेल्सिअस': 'degree Celsius',
    'फळे': 'fruits', 'आंबा': 'mango', 'पेरू': 'guava', 'केळे': 'banana', 'संत्रे': 'orange', 'चिकू': 'chikoo', 'डाळिंब': 'pomegranate', 'पपई': 'papaya', 'सफरचंद': 'apple',
    'भाज्या': 'vegetables', 'वांगी': 'brinjal', 'भेंडी': 'lady finger', 'कोबी': 'cabbage', 'बटाटा': 'potato', 'गाजर': 'carrot', 'मेथी': 'fenugreek', 'पालक': 'spinach',
    'पाळीव प्राणी': 'pet animals', 'मांजर': 'cat', 'जंगली प्राणी': 'wild animals', 'वाघ': 'tiger', 'लांडगा': 'wolf', 'कोल्हा': 'fox', 'अस्वल': 'bear', 'चित्ता': 'cheetah',
    'चिमणी': 'sparrow', 'पोपट': 'parrot', 'मोर': 'peacock', 'कबूतर': 'pigeon', 'घार': 'kite',
    'वाद्ये': 'musical instruments', 'तबला': 'tabla', 'ढोलकी': 'dholki', 'बासरी': 'flute', 'सतार': 'sitar', 'हार्मोनियम': 'harmonium', 'वीणा': 'veena',
    'फुले': 'flowers', 'गुलाब': 'rose', 'मोगरा': 'mogra', 'जाई': 'jasmine', 'झेंडू': 'marigold', 'कमळ': 'lotus', 'सूर्यफूल': 'sunflower',
    'ग्रह': 'planets', 'बुध': 'Mercury', 'शुक्र': 'Venus', 'मंगळ': 'Mars', 'गुरू': 'Jupiter', 'शनी': 'Saturn', 'पृथ्वी': 'Earth',
    'वाहने': 'vehicles', 'बस': 'bus', 'रिक्षा': 'rickshaw', 'सायकल': 'bicycle', 'मोटार': 'car', 'ट्रक': 'truck', 'रेल्वे': 'train',
    'धातू': 'metals', 'लोखंड': 'iron', 'तांबे': 'copper', 'सोने': 'gold', 'चांदी': 'silver', 'ॲल्युमिनियम': 'aluminium',
    'महिने': 'months', 'जानेवारी': 'January', 'मार्च': 'March', 'मे': 'May', 'जुलै': 'July', 'ऑगस्ट': 'August', 'डिसेंबर': 'December',
    'रंग': 'colours', 'लाल': 'red', 'निळा': 'blue', 'पिवळा': 'yellow', 'हिरवा': 'green', 'जांभळा': 'purple', 'पांढरा': 'white' };
  const wd = x => ln(x, WEN[x] || x);
  T.wordAnalogy = { name: 'शब्द सहसंबंध', gen(R) {
    const ri = R.ri(0, REL.length - 1), [rel, pairs] = REL[ri], [p1, p2] = R.shuffle(pairs);
    const others = pairs.filter(p => p !== p1 && p !== p2).map(p => p[1]).filter(x => x !== p2[1] && x !== p1[1]);
    return mk(R, { q: `${wd(p1[0])} : ${wd(p1[1])} :: ${wd(p2[0])} : ?`, a: wd(p2[1]), w: R.shuffle(others).map(wd),
      steps: [ln(`संबंध: ${rel} (${p1[0]} → ${p1[1]})`, `Relation: ${REL_EN[ri]} (${wd(p1[0])} → ${wd(p1[1])})`), ln(`तसेच ${p2[0]} → ${p2[1]}`, `In the same way ${wd(p2[0])} → ${wd(p2[1])}`)] });
  } };

  const CAT = [
    ['फळे', ['आंबा', 'पेरू', 'केळे', 'संत्रे', 'चिकू', 'डाळिंब', 'पपई', 'सफरचंद']],
    ['भाज्या', ['वांगी', 'भेंडी', 'कोबी', 'बटाटा', 'गाजर', 'मेथी', 'पालक']],
    ['पाळीव प्राणी', ['गाय', 'म्हैस', 'शेळी', 'कुत्रा', 'मांजर', 'घोडा']],
    ['जंगली प्राणी', ['वाघ', 'सिंह', 'लांडगा', 'कोल्हा', 'अस्वल', 'चित्ता']],
    ['पक्षी', ['कावळा', 'चिमणी', 'पोपट', 'मोर', 'कबूतर', 'घार']],
    ['वाद्ये', ['तबला', 'ढोलकी', 'बासरी', 'सतार', 'हार्मोनियम', 'वीणा']],
    ['फुले', ['गुलाब', 'मोगरा', 'जाई', 'झेंडू', 'कमळ', 'सूर्यफूल']],
    ['ग्रह', ['बुध', 'शुक्र', 'मंगळ', 'गुरू', 'शनी', 'पृथ्वी']],
    ['वाहने', ['बस', 'रिक्षा', 'सायकल', 'मोटार', 'ट्रक', 'रेल्वे']],
    ['धातू', ['लोखंड', 'तांबे', 'सोने', 'चांदी', 'ॲल्युमिनियम']],
    ['महिने', ['जानेवारी', 'मार्च', 'मे', 'जुलै', 'ऑगस्ट', 'डिसेंबर']],
    ['रंग', ['लाल', 'निळा', 'पिवळा', 'हिरवा', 'जांभळा', 'पांढरा']],
  ];
  // groups that must never be mixed (the odd one would not be clearly odd)
  const NOMIX = { 'पाळीव प्राणी': ['जंगली प्राणी'], 'जंगली प्राणी': ['पाळीव प्राणी'], 'फळे': ['भाज्या'], 'भाज्या': ['फळे'] };
  T.wordOdd = { name: 'गटात न बसणारा शब्द', gen(R, L) {
    const [cn, items] = R.pick(CAT), near = L > 1 && NOMIX[cn] ? NOMIX[cn] : [];
    const pool = CAT.filter(c => c[0] !== cn && (near.length ? near.includes(c[0]) : !(NOMIX[cn] || []).includes(c[0])));
    const [on, oitems] = R.pick(pool), odd = R.pick(oitems.filter(x => !items.includes(x)));
    if (!odd) return null;
    return mk(R, { q: ln('गटात न बसणारा शब्द ओळखा.', 'Find the word that does not belong to the group.'), a: wd(odd), w: R.shuffle(items).slice(0, 3).map(wd), steps: [ln(`बाकीचे सर्व ${cn} आहेत`, `All the others are ${wd(cn)}`), ln(`${odd} हे "${on}" या गटात येते`, `${wd(odd)} belongs to the group "${wd(on)}"`)] });
  } };

  T.letterOdd = { name: 'गटात न बसणारा अक्षरगट', gen(R, L) {
    const k = L === 1 ? R.ri(1, 2) : R.ri(1, 3), len = L === 3 ? 4 : 3, span = k * (len - 1) + 1;
    const starts = R.shuffle([...Array(25 - span).keys()]).slice(0, 4);
    const grp = (s, bump) => [...Array(len).keys()].map(i => AB[s + i * k + (bump && i === len - 1 ? 1 : 0)]).join('');
    const odd = grp(starts[0], true);
    return mk(R, { q: ln('गटात न बसणारा अक्षरगट ओळखा.', 'Find the letter group that does not belong to the group.'), a: odd, w: starts.slice(1).map(s => grp(s, false)),
      steps: [ln(`बाकीच्या गटांत पुढचे अक्षर ${k === 1 ? 'लगेच पुढचे' : k + ' जागा पुढे'} आहे (+${k})`, `In the other groups the next letter is ${k === 1 ? 'the very next one' : k + ' places ahead'} (+${k})`), ln(`${odd} मध्ये शेवटचे अक्षर +${k + 1} आहे`, `In ${odd} the last letter is +${k + 1}`)] });
  } };

  T.letterAnalogy = { name: 'अक्षर सहसंबंध', gen(R, L) {
    const m = R.ri(1, L === 1 ? 3 : 6), g = R.ri(1, 3), len = L === 3 ? 3 : 2;
    const grp = s => [...Array(len).keys()].map(i => AB[s + i * g]).join('');
    const top = 25 - g * (len - 1) - m - 1, a = R.ri(0, top), c = R.ri(0, top); if (a === c) return null;
    const sh = (s, d) => s.split('').map(ch => AB[(AB.indexOf(ch) + d + 26) % 26]).join('');
    const A1 = grp(a), C1 = grp(c), ans = sh(C1, m);
    return mk(R, { q: `${A1} : ${sh(A1, m)} :: ${C1} : ?`, a: ans, w: [sh(C1, m + 1), sh(C1, m - 1 || m + 2), ans.split('').reverse().join(''), sh(C1, -m)],
      steps: [ln(`${A1} मधील प्रत्येक अक्षर ${m} जागा पुढे → ${sh(A1, m)}`, `Each letter of ${A1} moves ${m} place${m > 1 ? 's' : ''} ahead → ${sh(A1, m)}`), `${C1} → ${ans}`] });
  } };

  // नातेसंबंध: {m} = मुलगा, {f} = मुलगी, {m2} दुसरा मुलगा
  const RELQ = [
    ['{m}च्या वडिलांची बहीण ही {m}ची कोण?', 'आत्या', ['मावशी', 'मामी', 'काकू'], 'वडिलांची बहीण = आत्या'],
    ['{m}च्या आईचा भाऊ हा {m}चा कोण?', 'मामा', ['काका', 'आजोबा', 'मेव्हणा'], 'आईचा भाऊ = मामा'],
    ['{m}च्या वडिलांचा भाऊ हा {m}चा कोण?', 'काका', ['मामा', 'आजोबा', 'मेव्हणा'], 'वडिलांचा भाऊ = काका'],
    ['{f}च्या आईची बहीण ही {f}ची कोण?', 'मावशी', ['आत्या', 'मामी', 'काकू'], 'आईची बहीण = मावशी'],
    ['{f}च्या मामाची पत्नी ही {f}ची कोण?', 'मामी', ['मावशी', 'आत्या', 'काकू'], 'मामाची पत्नी = मामी'],
    ['{m}च्या काकांची पत्नी ही {m}ची कोण?', 'काकू', ['मामी', 'आत्या', 'मावशी'], 'काकांची पत्नी = काकू'],
    ['{m}च्या वडिलांचे वडील हे {m}चे कोण?', 'आजोबा', ['काका', 'पणजोबा', 'मामा'], 'वडिलांचे वडील = आजोबा'],
    ['{f}च्या आईची आई ही {f}ची कोण?', 'आजी', ['मावशी', 'पणजी', 'मामी'], 'आईची आई = आजी'],
    ['{m}च्या आजोबांचा (वडिलांच्या वडिलांचा) एकुलता एक मुलगा हा {m}चा कोण?', 'वडील', ['काका', 'भाऊ', 'मामा'], 'आजोबांचा एकुलता एक मुलगा = {m}चे वडीलच'],
    ['{m} म्हणतो, "माझ्या वडिलांच्या एकुलत्या एका मुलाचा मुलगा" हा {m}चा कोण?', 'मुलगा', ['भाऊ', 'पुतण्या', 'नातू'], 'वडिलांचा एकुलता एक मुलगा = {m} स्वतः', '{m}चा मुलगा = मुलगा'],
    ['{m}ची आई ही {f}च्या वडिलांची बहीण आहे. तर {f} ही {m}ची कोण?', 'मामेबहीण', ['आतेबहीण', 'मावसबहीण', 'चुलतबहीण'], '{f}चे वडील = {m}च्या आईचा भाऊ = {m}चे मामा', 'मामाची मुलगी = मामेबहीण'],
    ['{m}चे वडील आणि {m2}चे वडील सख्खे भाऊ आहेत. तर {m2} हा {m}चा कोण?', 'चुलतभाऊ', ['मामेभाऊ', 'आतेभाऊ', 'मावसभाऊ'], 'काकांचा मुलगा = चुलतभाऊ'],
    ['{m}ची आई आणि {m2}ची आई सख्ख्या बहिणी आहेत. तर {m2} हा {m}चा कोण?', 'मावसभाऊ', ['चुलतभाऊ', 'आतेभाऊ', 'मामेभाऊ'], 'मावशीचा मुलगा = मावसभाऊ'],
    ['{m}चे वडील हे {m2}च्या आईचे भाऊ आहेत. तर {m2} हा {m}चा कोण?', 'आतेभाऊ', ['मामेभाऊ', 'चुलतभाऊ', 'मावसभाऊ'], '{m2}ची आई = {m}च्या वडिलांची बहीण = {m}ची आत्या', 'आत्याचा मुलगा = आतेभाऊ'],
    ['{m}च्या भावाचा मुलगा हा {m}चा कोण?', 'पुतण्या', ['भाचा', 'नातू', 'मुलगा'], 'भावाचा मुलगा = पुतण्या'],
    ['{f}च्या बहिणीचा मुलगा हा {f}चा कोण?', 'भाचा', ['पुतण्या', 'नातू', 'मेव्हणा'], 'बहिणीचा मुलगा = भाचा'],
    ['{m}च्या मुलाचा मुलगा हा {m}चा कोण?', 'नातू', ['पुतण्या', 'भाचा', 'पणतू'], 'मुलाचा मुलगा = नातू'],
    ['एका मुलाकडे बोट दाखवून {f} म्हणाली, "याची आई माझ्या आईची एकुलती एक मुलगी आहे." तर तो मुलगा {f}चा कोण?', 'मुलगा', ['भाऊ', 'भाचा', 'पुतण्या'], 'आईची एकुलती एक मुलगी = {f} स्वतः', 'म्हणजे मुलाची आई {f} → तो {f}चा मुलगा'],
    ['एका स्त्रीकडे बोट दाखवून {m} म्हणाला, "ही माझ्या आजोबांच्या एकुलत्या एका मुलाची पत्नी आहे." तर ती स्त्री {m}ची कोण?', 'आई', ['काकू', 'आजी', 'मावशी'], 'आजोबांचा एकुलता एक मुलगा = {m}चे वडील', 'वडिलांची पत्नी = आई'],
  ];
  // English has fewer words for relatives (aunt, uncle, cousin), so its bank is its own — same length, same draws
  const RELQ_EN = [
    ["Who is {m}'s father's sister to {m}?", 'aunt', ['sister', 'niece', 'grandmother'], "Father's sister = aunt"],
    ["Who is {m}'s mother's brother to {m}?", 'uncle', ['brother', 'grandfather', 'nephew'], "Mother's brother = uncle"],
    ["Who is {m}'s father's brother to {m}?", 'uncle', ['cousin', 'grandfather', 'nephew'], "Father's brother = uncle"],
    ["Who is {f}'s mother's sister to {f}?", 'aunt', ['cousin', 'grandmother', 'niece'], "Mother's sister = aunt"],
    ["Who is {f}'s uncle's wife to {f}?", 'aunt', ['sister', 'grandmother', 'mother'], "Uncle's wife = aunt"],
    ["Who is {m}'s uncle's son to {m}?", 'cousin', ['brother', 'nephew', 'uncle'], "Uncle's son = cousin"],
    ["Who is {m}'s father's father to {m}?", 'grandfather', ['uncle', 'great-grandfather', 'father'], "Father's father = grandfather"],
    ["Who is {f}'s mother's mother to {f}?", 'grandmother', ['aunt', 'great-grandmother', 'mother'], "Mother's mother = grandmother"],
    ["Who is the only son of {m}'s grandfather (father's father) to {m}?", 'father', ['uncle', 'brother', 'cousin'], "Grandfather's only son = {m}'s own father"],
    ["{m} says, \"my father's only son's son\". Who is he to {m}?", 'son', ['brother', 'nephew', 'grandson'], "Father's only son = {m} himself", "{m}'s son = son"],
    ["{m}'s mother is the sister of {f}'s father. Who is {f} to {m}?", 'cousin', ['sister', 'niece', 'aunt'], "{f}'s father = {m}'s mother's brother = {m}'s uncle", "Uncle's daughter = cousin"],
    ["{m}'s father and {m2}'s father are brothers. Who is {m2} to {m}?", 'cousin', ['brother', 'nephew', 'uncle'], "Uncle's son = cousin"],
    ["{m}'s mother and {m2}'s mother are sisters. Who is {m2} to {m}?", 'cousin', ['brother', 'nephew', 'uncle'], "Aunt's son = cousin"],
    ["{m}'s father is the brother of {m2}'s mother. Who is {m2} to {m}?", 'cousin', ['brother', 'nephew', 'uncle'], "{m2}'s mother = {m}'s father's sister = {m}'s aunt", "Aunt's son = cousin"],
    ["Who is {m}'s brother's son to {m}?", 'nephew', ['cousin', 'grandson', 'son'], "Brother's son = nephew"],
    ["Who is {f}'s sister's daughter to {f}?", 'niece', ['cousin', 'granddaughter', 'daughter'], "Sister's daughter = niece"],
    ["Who is {m}'s son's son to {m}?", 'grandson', ['nephew', 'son', 'great-grandson'], "Son's son = grandson"],
    ["Pointing to a boy, {f} said, \"His mother is the only daughter of my mother.\" Who is the boy to {f}?", 'son', ['brother', 'nephew', 'cousin'], "Mother's only daughter = {f} herself", "So the boy's mother is {f} → he is {f}'s son"],
    ["Pointing to a woman, {m} said, \"She is the wife of the only son of my grandfather.\" Who is the woman to {m}?", 'mother', ['aunt', 'grandmother', 'sister'], "Grandfather's only son = {m}'s father", "Father's wife = mother"],
  ];
  const GIRLS = ['सीमा', 'पूजा', 'स्नेहा', 'कविता', 'मीना', 'रिया'], GIRLS_EN = ['Seema', 'Pooja', 'Sneha', 'Kavita', 'Meena', 'Riya'];
  T.relation = { name: 'नातेसंबंध', gen(R) {
    const qi = R.ri(0, RELQ.length - 1), [q, a, w, ...st] = ln(RELQ, RELQ_EN)[qi], [m, m2] = R.shuffle(ln(PEOPLE, PEOPLE_EN)), f = ln(GIRLS, GIRLS_EN)[R.ri(0, GIRLS.length - 1)];
    const fill = s => s.replace(/\{m2\}/g, m2).replace(/\{m\}/g, m).replace(/\{f\}/g, f);
    return mk(R, { q: fill(q), a, w, steps: st.map(fill) });
  } };

  // बैठक व्यवस्था: एका रांगेत उत्तरेकडे तोंड (डावीकडून उजवीकडे)
  const SEAT = ['अमर', 'बबन', 'चेतन', 'दीपक', 'ईश्वर', 'फारूक'], SEAT_EN = { 'अमर': 'Amar', 'बबन': 'Baban', 'चेतन': 'Chetan', 'दीपक': 'Deepak', 'ईश्वर': 'Ishwar', 'फारूक': 'Farooq' };
  const permsOf = a => a.length < 2 ? [a] : a.flatMap((x, i) => permsOf(a.slice(0, i).concat(a.slice(i + 1))).map(p => [x, ...p]));
  T.seating = { name: 'बैठक व्यवस्था (रांग)', gen(R, L) {
    const n = L === 1 ? 4 : 5, names = R.shuffle(SEAT).slice(0, n), sol = R.shuffle(names), all = permsOf(names);
    const P = (p, x) => p.indexOf(x), E = x => ln(x, SEAT_EN[x]);
    const C = [];
    for (const x of names) for (const y of names) if (x !== y) {
      C.push([ln(`${x} हा ${y}च्या लगेच डावीकडे आहे`, `${E(x)} is just to the left of ${E(y)}`), p => P(p, x) === P(p, y) - 1]);
      C.push([ln(`${x} हा ${y}च्या डावीकडे (कुठेतरी) आहे`, `${E(x)} is somewhere to the left of ${E(y)}`), p => P(p, x) < P(p, y)]);
      if (x < y) C.push([ln(`${x} आणि ${y} यांच्यामध्ये फक्त एक जण आहे`, `There is only one person between ${E(x)} and ${E(y)}`), p => Math.abs(P(p, x) - P(p, y)) === 2]);
      if (x < y) C.push([ln(`${x} आणि ${y} शेजारी बसले आहेत`, `${E(x)} and ${E(y)} are sitting next to each other`), p => Math.abs(P(p, x) - P(p, y)) === 1]);
    }
    for (const x of names) {
      C.push([ln(`${x} डाव्या टोकाला आहे`, `${E(x)} is at the left end`), p => P(p, x) === 0]);
      C.push([ln(`${x} एका टोकाला आहे`, `${E(x)} is at one of the ends`), p => P(p, x) === 0 || P(p, x) === n - 1]);
      C.push([ln(`${x} कोणत्याही टोकाला नाही`, `${E(x)} is not at any end`), p => P(p, x) > 0 && P(p, x) < n - 1]);
    }
    let clues = R.shuffle(C.filter(([, f]) => f(sol))), cand = all, used = [];
    for (const c of clues) { const nx = cand.filter(c[1]); if (nx.length < cand.length) { used.push(c); cand = nx; } if (cand.length === 1) break; }
    if (cand.length !== 1) return null;
    for (let i = used.length - 1; i >= 0; i--) { const rest = used.filter((_, j) => j !== i); if (all.filter(p => rest.every(c => c[1](p))).length === 1) used = rest; }
    if (used.length > 5) return null;
    const kind = R.ri(0, 2), x = R.pick(names), i = sol.indexOf(x);
    let q, a;
    if (kind === 0 && n === 5) { q = ln('तर मध्यभागी कोण बसला आहे?', 'Who is sitting in the middle?'); a = sol[2]; }
    else if (kind === 1 && i < n - 1) { q = ln(`तर ${x}च्या लगेच उजवीकडे कोण आहे?`, `Who is just to the right of ${E(x)}?`); a = sol[i + 1]; }
    else { q = ln('तर उजव्या टोकाला कोण आहे?', 'Who is at the right end?'); a = sol[n - 1]; }
    return mk(R, { q: ln(`${names.join(', ')} हे ${W[n]} मित्र एका रांगेत उत्तरेकडे तोंड करून बसले आहेत. ${R.shuffle(used).map(c => c[0]).join('. ')}. ${q}`, `${names.map(E).join(', ')} — ${n} friends are sitting in a row facing North. ${R.shuffle(used).map(c => c[0]).join('. ')}. ${q}`), a: E(a), w: names.filter(y => y !== a).map(E),
      steps: [ln('माहितीप्रमाणे एक-एक जागा ठरवा (डावीकडून उजवीकडे)', 'Fix the places one by one from the clues (left to right)'), ln(`रांग: ${sol.join(' – ')}`, `Row: ${sol.map(E).join(' – ')}`), ln(`उत्तर: ${a}`, `Answer: ${E(a)}`)], sfig: sfRow(sol.map(E), E(a)) });
  } };

  // वर्तनविषयक (योग्य कृती ओळखा)
  const BEH = [
    ['शाळेत जाताना रस्त्यावर एक पैशांचे पाकीट पडलेले दिसले. तुम्ही काय कराल?', 'ते शिक्षकांकडे किंवा पोलिसांकडे जमा कराल', ['ते घरी घेऊन जाल', 'त्यातील पैसे मित्रांना वाटाल', 'दुर्लक्ष करून पुढे जाल']],
    ['वर्गातील तुमचा मित्र आजारी असल्याने आठ दिवस शाळेत येऊ शकला नाही. तुम्ही काय कराल?', 'त्याला झालेला अभ्यास वही देऊन समजावून सांगाल', ['त्याची चेष्टा कराल', 'त्याच्याशी बोलणे बंद कराल', 'त्याची तक्रार शिक्षकांकडे कराल']],
    ['एक अंध व्यक्ती रस्ता ओलांडण्यासाठी थांबली आहे. तुम्ही काय कराल?', 'त्यांचा हात धरून सावकाश रस्ता ओलांडण्यास मदत कराल', ['त्यांच्याकडे पाहत उभे राहाल', 'घाईने पुढे निघून जाल', 'त्यांना दुसऱ्याला मदत मागायला सांगाल']],
    ['परीक्षेत शेजारी बसलेला मित्र तुम्हाला उत्तर विचारतो. तुम्ही काय कराल?', 'परीक्षेनंतर त्याला अभ्यासात मदत करीन असे सांगाल', ['त्याला उत्तर सांगाल', 'तुमची उत्तरपत्रिका दाखवाल', 'त्याच्याशी मोठ्याने भांडाल']],
    ['शाळेतील नळ सुरू राहून पाणी वाया जात आहे. तुम्ही काय कराल?', 'लगेच नळ बंद कराल', ['कोणीतरी बंद करेल म्हणून दुर्लक्ष कराल', 'मित्रांना पाहायला बोलवाल', 'नळाखाली हात धुवत बसाल']],
    ['शाळेच्या आवारात कागद, कचरा पडलेला दिसला. तुम्ही काय कराल?', 'तो उचलून कचराकुंडीत टाकाल', ['तसाच राहू द्याल', 'शिपायाची वाट पाहाल', 'तो दुसऱ्या बाजूला ढकलाल']],
    ['खेळताना तुमच्याकडून चुकून मित्राची वस्तू तुटली. तुम्ही काय कराल?', 'खरे सांगून त्याची माफी मागाल', ['ती लपवून ठेवाल', 'दुसऱ्याने तोडली असे सांगाल', 'काहीच बोलणार नाही']],
    ['वर्गात नवीन विद्यार्थी आला आहे, तो कोणाशीच बोलत नाही. तुम्ही काय कराल?', 'त्याच्याशी ओळख करून मैत्री कराल', ['त्याच्याकडे दुर्लक्ष कराल', 'त्याला चिडवाल', 'तो बोलेपर्यंत थांबाल']],
    ['बसमध्ये तुम्ही बसलेले आहात आणि एक वृद्ध व्यक्ती उभी आहे. तुम्ही काय कराल?', 'उठून त्यांना बसायला जागा द्याल', ['खिडकीबाहेर पाहत बसाल', 'झोपेचे सोंग घ्याल', 'त्यांना दुसरी जागा शोधायला सांगाल']],
    ['एक अनोळखी माणूस खाऊ देऊन तुम्हाला सोबत चल म्हणतो. तुम्ही काय कराल?', 'नकार देऊन लगेच शिक्षकांना किंवा घरच्यांना सांगाल', ['खाऊ घेऊन त्याच्यासोबत जाल', 'फक्त खाऊ घ्याल', 'मित्रालाही सोबत न्याल']],
    ['खेळाच्या सामन्यात तुमचा संघ हरला. तुम्ही काय कराल?', 'जिंकलेल्या संघाचे अभिनंदन कराल', ['पंचांशी भांडाल', 'रागावून खेळ सोडून द्याल', 'जिंकलेल्या संघाला चिडवाल']],
    ['घराजवळ एका ठिकाणी आग लागलेली दिसली. तुम्ही काय कराल?', 'मोठ्यांना सांगून अग्निशमन दलाला (101) कळवाल', ['आग पाहत उभे राहाल', 'स्वतः आगीत जाऊन पाहाल', 'घरी जाऊन लपून बसाल']],
    ['शाळेतील झाडांना कोणी पाणी घालत नाही, ती सुकत आहेत. तुम्ही काय कराल?', 'मित्रांसोबत रोज पाणी घालायचे ठरवाल', ['झाडे सुकू द्याल', 'झाडांच्या फांद्या तोडाल', 'फक्त शिक्षकांना दोष द्याल']],
    ['रस्त्यावर एक जखमी पक्षी दिसला. तुम्ही काय कराल?', 'मोठ्यांच्या मदतीने त्याला सुरक्षित जागी नेऊन उपचार कराल', ['त्याला दगड माराल', 'त्याच्याकडे दुर्लक्ष कराल', 'त्याला पकडून पिंजऱ्यात ठेवाल']],
    ['तुमच्या मित्राला गणितातील एक उदाहरण समजत नाही. तुम्ही काय कराल?', 'त्याला उदाहरण समजावून सांगाल', ['त्याला "तुला काही येत नाही" म्हणाल', 'त्याची वही घेऊन ते सोडवून द्याल', 'त्याला दुसऱ्याकडे जायला सांगाल']],
    ['दुकानदाराने चुकून तुम्हाला ₹10 जास्त परत दिले. तुम्ही काय कराल?', 'जास्तीचे ₹10 दुकानदाराला परत कराल', ['ते पैसे खाऊसाठी वापराल', 'काहीच न बोलता घरी जाल', 'मित्रांना सांगून हसाल']],
    ['ग्रंथालयातून आणलेल्या पुस्तकाचे पान चुकून फाटले. तुम्ही काय कराल?', 'ग्रंथपालांना खरे सांगून पान चिकटवून द्याल', ['पुस्तक गुपचूप परत ठेवाल', 'ते पान काढून टाकाल', 'पुस्तक परतच करणार नाही']],
    ['घरी कोणी नसताना दारावर अनोळखी व्यक्ती येऊन दार उघडायला सांगते. तुम्ही काय कराल?', 'दार न उघडता घरच्यांना फोन करून सांगाल', ['लगेच दार उघडाल', 'त्याला घरात बसायला सांगाल', 'घरात कोणी नाही असे त्याला सांगाल']],
    ['तुमचा मित्र रस्त्यावरच्या भटक्या कुत्र्याला दगड मारत आहे. तुम्ही काय कराल?', 'त्याला थांबवून प्राण्यांना त्रास देऊ नये असे समजावाल', ['तुम्हीही दगड माराल', 'हसत पाहत राहाल', 'कुत्र्याला हाकलून लावाल']],
    ['वर्गात शिक्षकांनी शिकवलेले तुम्हाला समजले नाही. तुम्ही काय कराल?', 'शिक्षकांना नम्रपणे पुन्हा समजावून सांगायला विनंती कराल', ['समजल्यासारखे गप्प बसाल', 'तो भाग सोडून द्याल', 'शेजाऱ्याशी गप्पा माराल']],
    ['शाळेत खेळताना तुमच्या मित्राच्या पायाला लागून रक्त येत आहे. तुम्ही काय कराल?', 'लगेच शिक्षकांना सांगून प्रथमोपचार करायला मदत कराल', ['खेळ सुरूच ठेवाल', 'त्याला घरी जायला सांगाल', 'इतरांना बोलावून गर्दी कराल']],
    ['वर्गातील एका मुलाला सगळे त्याच्या रंगावरून चिडवतात. तुम्ही काय कराल?', 'चिडवणे चुकीचे आहे असे सांगून त्याची बाजू घ्याल', ['तुम्हीही त्याला चिडवाल', 'गंमत म्हणून पाहत राहाल', 'त्याच्याशी बोलणे टाळाल']],
    ['तुम्ही खोलीतून बाहेर जाताना पंखा आणि दिवा सुरू आहेत. तुम्ही काय कराल?', 'बाहेर पडण्यापूर्वी पंखा आणि दिवा बंद कराल', ['तसेच सुरू ठेवाल', 'परत आल्यावर बंद कराल', 'दुसऱ्या कोणाला बंद करायला सांगाल']],
    ['परीक्षेत तुम्हाला कमी गुण मिळाले. तुम्ही काय कराल?', 'झालेल्या चुका समजून घेऊन जास्त अभ्यास कराल', ['उत्तरपत्रिका लपवून ठेवाल', 'शिक्षकांना दोष द्याल', 'अभ्यास सोडून द्याल']],
  ];
  const BEH_EN = [
    ['On your way to school you see a purse full of money lying on the road. What will you do?', 'Hand it over to the teacher or the police', ['Take it home', 'Share the money with friends', 'Ignore it and walk on']],
    ['Your classmate was ill and could not come to school for eight days. What will you do?', 'Give him your notebook and explain the lessons', ['Make fun of him', 'Stop talking to him', 'Complain about him to the teacher']],
    ['A blind person is waiting to cross the road. What will you do?', 'Hold his hand and help him cross the road slowly', ['Stand and watch him', 'Hurry away', 'Tell him to ask someone else for help']],
    ['In the examination the friend sitting next to you asks you an answer. What will you do?', 'Tell him you will help him study after the examination', ['Tell him the answer', 'Show him your answer sheet', 'Quarrel with him loudly']],
    ['A tap in the school is running and water is being wasted. What will you do?', 'Turn off the tap at once', ['Ignore it, someone will turn it off', 'Call friends to see it', 'Keep washing your hands under it']],
    ['You see paper and litter lying in the school yard. What will you do?', 'Pick it up and put it in the dustbin', ['Leave it as it is', 'Wait for the peon', 'Push it to one side']],
    ["While playing, you break your friend's thing by mistake. What will you do?", 'Tell the truth and say sorry to him', ['Hide it', 'Say someone else broke it', 'Say nothing at all']],
    ['A new student has come to the class and does not talk to anyone. What will you do?', 'Get to know him and make friends with him', ['Ignore him', 'Tease him', 'Wait till he speaks']],
    ['You are sitting in a bus and an old person is standing. What will you do?', 'Get up and give him your seat', ['Keep looking out of the window', 'Pretend to sleep', 'Tell him to find another seat']],
    ['A stranger offers you sweets and asks you to come with him. What will you do?', 'Say no and tell your teacher or family at once', ['Take the sweets and go with him', 'Only take the sweets', 'Take your friend along too']],
    ['Your team lost a match. What will you do?', 'Congratulate the winning team', ['Quarrel with the umpire', 'Leave the game in anger', 'Tease the winning team']],
    ['You see a fire near your house. What will you do?', 'Tell the elders and call the fire brigade (101)', ['Stand and watch the fire', 'Go into the fire to see', 'Go home and hide']],
    ['Nobody waters the trees in the school and they are drying up. What will you do?', 'Decide to water them every day with friends', ['Let the trees dry', 'Break their branches', 'Only blame the teachers']],
    ['You see an injured bird on the road. What will you do?', 'With the help of elders, take it to a safe place and treat it', ['Throw stones at it', 'Ignore it', 'Catch it and keep it in a cage']],
    ['Your friend cannot understand a maths problem. What will you do?', 'Explain the problem to him', ['Tell him "you know nothing"', 'Take his notebook and solve it for him', 'Tell him to go to someone else']],
    ['A shopkeeper gives you ₹10 more by mistake. What will you do?', 'Return the extra ₹10 to the shopkeeper', ['Spend it on snacks', 'Go home without saying anything', 'Tell friends and laugh']],
    ['A page of a library book tears by mistake. What will you do?', 'Tell the librarian the truth and stick the page back', ['Put the book back quietly', 'Pull that page out', 'Never return the book']],
    ['You are alone at home and a stranger at the door asks you to open it. What will you do?', 'Keep the door shut and phone your family', ['Open the door at once', 'Ask him to sit inside', 'Tell him nobody is at home']],
    ['Your friend is throwing stones at a stray dog. What will you do?', 'Stop him and explain that animals must not be hurt', ['Throw stones too', 'Laugh and watch', 'Chase the dog away']],
    ['You did not understand what the teacher taught in class. What will you do?', 'Politely ask the teacher to explain it again', ['Keep quiet as if you understood', 'Leave that part', 'Chat with the student next to you']],
    ["While playing at school your friend's leg is hurt and bleeding. What will you do?", 'Tell a teacher at once and help with first aid', ['Go on playing', 'Tell him to go home', 'Call others and make a crowd']],
    ['Everyone in the class teases a boy about his skin colour. What will you do?', 'Say that teasing is wrong and stand by him', ['Tease him too', 'Watch it for fun', 'Avoid talking to him']],
    ['The fan and the light are on as you leave the room. What will you do?', 'Switch off the fan and the light before going out', ['Leave them on', 'Switch them off when you come back', 'Ask someone else to switch them off']],
    ['You got low marks in the examination. What will you do?', 'Understand your mistakes and study harder', ['Hide the answer sheet', 'Blame the teacher', 'Give up studying']],
  ];
  T.behaviour = { name: 'वर्तनविषयक प्रश्न', gen(R) {
    const [q, a, w] = ln(BEH, BEH_EN)[R.ri(0, BEH.length - 1)];
    return mk(R, { q, a, w, steps: [ln(`योग्य वर्तन: ${a}`, `Right behaviour: ${a}`), ln('प्रामाणिकपणा, मदत, सुरक्षितता आणि जबाबदारी दाखवणारी कृती निवडा', 'Choose the action that shows honesty, help, safety and responsibility')] });
  } };


  // ═════════════ उकलीतील आकृती (solution figures, SVG) — drawn from the same numbers as the answer ═════════════
  const SF = 'font-family="Nirmala UI, Noto Sans Devanagari, Mangal, Arial, sans-serif"';
  const T_ = (x, y, t, o = '') => `<text x="${x}" y="${y}" ${SF}${/font-size=/.test(o) ? '' : ' font-size="13"'} text-anchor="middle" ${o}>${t}</text>`;

  const ARROWDEF = '<defs><marker id="sa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#e16b13"/></marker><marker id="sb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#15803d"/></marker><marker id="sg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#9aa5b1"/></marker></defs>';
  const VEC = { 'उत्तर': [0, -1], 'पूर्व': [1, 0], 'दक्षिण': [0, 1], 'पश्चिम': [-1, 0], North: [0, -1], East: [1, 0], South: [0, 1], West: [-1, 0] };
  // path on a grid: every leg with its length, start, end and the straight distance
  function sfDistance(legs, ans) {
    let x = 0, y = 0; const pts = [[0, 0]];
    for (const [d, k] of legs) { x += VEC[d][0] * k; y += VEC[d][1] * k; pts.push([x, y]); }
    const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]);
    const W = 420, H = 330, pad = 66, sx = (W - 2 * pad) / Math.max(1, Math.max(...xs) - Math.min(...xs)), sy = (H - 2 * pad) / Math.max(1, Math.max(...ys) - Math.min(...ys)), k = Math.min(sx, sy);
    // not to scale (as in the papers): the order of the points stays, but every gap is at least 40 px — a 30 km leg next to 4 km legs no longer squeezes them
    const axis = (vals, avail) => { const u = [...new Set(vals)].sort((p, q) => p - q), gaps = u.slice(1).map((v, i) => Math.max(72, (v - u[i]) * k)), tot = gaps.reduce((p, q) => p + q, 0), f = tot > avail ? avail / tot : 1, pos = new Map([[u[0], 0]]); let c = 0; gaps.forEach((g, i) => { c += g * f; pos.set(u[i + 1], c); }); return v => pos.get(v); };
    const AX = axis(xs, W - 2 * pad), AY = axis(ys, H - 2 * pad);
    const P = ([a, b]) => [pad + AX(a), pad + AY(b)];
    const PP = pts.map(P), cx = PP.reduce((t, q) => t + q[0], 0) / PP.length, cy = PP.reduce((t, q) => t + q[1], 0) / PP.length;
    let o = ARROWDEF;
    for (let i = 0; i < legs.length; i++) {
      const [x1, y1] = PP[i], [x2, y2] = PP[i + 1];
      o += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#e16b13" stroke-width="3" marker-end="url(#sa)"/>`;
      // the length on the outer side of each leg, so labels never sit on the path
      let mx = (x1 + x2) / 2, my = (y1 + y2) / 2; const horiz = Math.abs(y1 - y2) < 1;
      // the walk ends on this leg: put its length on the part before the end point
      const [ex0, ey0] = PP[PP.length - 1];
      if (i === 0 && !horiz && Math.abs(ex0 - x1) < 1 && (ey0 - y1) * (ey0 - y2) < 0) my = (y1 + ey0) / 2;
      if (i === 0 && horiz && Math.abs(ey0 - y1) < 1 && (ex0 - x1) * (ex0 - x2) < 0) mx = (x1 + ex0) / 2;
      const endOnLeg = i === 0 && horiz && Math.abs(ey0 - y1) < 1 && (ex0 - x1) * (ex0 - x2) < 0;   // then the 'शेवट' label sits on the outer side → the length goes on the other side
      if (horiz) o += T_(mx, endOnLeg ? (ey0 >= cy ? my - 9 : my + 20) : my <= cy ? my - 9 : my + 20, `${legs[i][1]} ${ln('किमी', 'km')}`, 'font-weight="700"');
      else o += `<text x="${mx <= cx ? mx - 8 : mx + 8}" y="${my + 4}" ${SF} font-size="13" font-weight="700" text-anchor="${mx <= cx ? 'end' : 'start'}">${legs[i][1]} ${ln('किमी', 'km')}</text>`;
    }
    const [sx0, sy0] = PP[0], [ex, ey] = PP[PP.length - 1];
    o += `<line x1="${sx0}" y1="${sy0}" x2="${ex}" y2="${ey}" stroke="#15803d" stroke-width="2.5" stroke-dasharray="6 4"/>`;
    const side = (px, py) => (px <= cx ? { x: px - 10, a: 'end' } : { x: px + 10, a: 'start' });
    const st = side(sx0, sy0), en = side(ex, ey);
    o += `<circle cx="${sx0}" cy="${sy0}" r="6" fill="#1e3a8a"/><text x="${st.x}" y="${sy0 + (sy0 >= cy ? 18 : -10)}" ${SF} font-size="13" fill="#1e3a8a" text-anchor="${st.a}">${ln('सुरुवात', 'start')}</text>`;
    o += `<circle cx="${ex}" cy="${ey}" r="6" fill="#15803d"/><text x="${en.x}" y="${ey + (ey >= cy ? 18 : -10)}" ${SF} font-size="13" fill="#15803d" font-weight="700" text-anchor="${en.a}">${ln('शेवट', 'end')}</text>`;
    o += `<rect x="6" y="${H - 30}" width="${W - 12}" height="24" rx="8" fill="#e4f4e9"/>` + T_(W / 2, H - 13, ln(`सुरुवात ते शेवट (हिरवी रेषा) = ${ans} किमी`, `start to end (green line) = ${ans} km`), 'font-weight="700" fill="#15803d"');
    const NC = [[W - 20, 34], [24, 34], [W - 20, H - 78], [24, H - 78]].map(c => [c, Math.min(...PP.map(q => Math.hypot(q[0] - c[0], q[1] - c[1])))]).sort((p, q) => q[1] - p[1])[0][0];   // the north arrow in the corner farthest from the path
    o += `<g transform="translate(${NC[0]} ${NC[1]})"><line x1="0" y1="14" x2="0" y2="-8" stroke="#111" stroke-width="2" marker-end="url(#sa)"/>${T_(0, 28, ln('उत्तर', 'N'), 'font-size="11"')}</g>`;
    return svg(W, H, o);
  }
  // compass: where the face was, where it is now (and the right hand when asked)
  function sfCompass(dirNames, start, end, hand) {
    const W = 260, H = 300, c = 130, r = 92;
    let o = ARROWDEF + `<circle cx="${c}" cy="${c}" r="${r + 18}" fill="#fff7ef" stroke="#e7c9a9"/>`;
    dirNames.forEach((d, i) => { const a = (-90 + i * 45) * Math.PI / 180; o += T_((c + (r + 2) * Math.cos(a)).toFixed(1), (c + 5 + (r + 2) * Math.sin(a)).toFixed(1), d, i % 2 ? 'font-size="11" fill="#666"' : 'font-weight="700"'); });
    const arm = (i, col, mk, len = 62) => { const a = (-90 + i * 45) * Math.PI / 180; return `<line x1="${c}" y1="${c}" x2="${(c + len * Math.cos(a)).toFixed(1)}" y2="${(c + len * Math.sin(a)).toFixed(1)}" stroke="${col}" stroke-width="4" marker-end="url(#${mk})"/>`; };
    o += arm(start, '#9aa5b1', 'sg', 50) + arm(end, '#e16b13', 'sa');
    if (hand != null) o += arm(hand, '#15803d', 'sb', 70);
    o += `<circle cx="${c}" cy="${c}" r="6" fill="#111"/>`;
    o += `<text x="8" y="${H - 24}" ${SF} font-size="12" fill="#666">${ln('राखाडी: सुरुवातीचं तोंड', 'grey: facing at first')}</text><text x="8" y="${H - 8}" ${SF} font-size="12" fill="#e16b13">${ln('नारिंगी: आता तोंड', 'orange: facing now')}${hand != null ? ln(' · हिरवा: उजवा हात', ' · green: right hand') : ''}</text>`;
    return svg(W, H, o);
  }
  // a queue: front block, the child, back block
  function sfRank(front, back, who) {
    const W = 320, H = 120;
    let o = `${T_(24, 20, ln('पुढे', 'front'), 'font-weight="700"')}${T_(W - 24, 20, ln('मागे', 'back'), 'font-weight="700"')}`;
    o += `<rect x="10" y="34" width="110" height="40" rx="8" fill="#e8eef7" stroke="#1e3a8a"/>${T_(65, 59, ln(`${front - 1} मुले`, `${front - 1} children`))}`;
    o += `<rect x="130" y="30" width="60" height="48" rx="8" fill="#e16b13"/>${T_(160, 59, who, 'fill="#fff" font-weight="700"')}`;
    o += `<rect x="200" y="34" width="110" height="40" rx="8" fill="#e8eef7" stroke="#1e3a8a"/>${T_(255, 59, ln(`${back - 1} मुले`, `${back - 1} children`))}`;
    o += T_(160, 100, ln(`पुढून ${front} वा · मागून ${back} वा · एकूण ${front - 1} + 1 + ${back - 1} = ${front + back - 1}`, `${front}${ordS(front)} from front · ${back}${ordS(back)} from back · total ${front - 1} + 1 + ${back - 1} = ${front + back - 1}`), 'font-size="12"');
    return svg(W, H + 10, o);
  }
  // tallest → shortest
  function sfHeights(order) {
    const W = 300, H = 170, n = order.length;
    let o = '';
    order.forEach((nm, i) => { const h = 120 - i * 24, x = 20 + i * (W - 40) / n; o += `<rect x="${x}" y="${140 - h}" width="${(W - 40) / n - 14}" height="${h}" rx="6" fill="${i === 0 ? '#e16b13' : i === n - 1 ? '#1e3a8a' : '#9aa5b1'}"/>${T_(x + ((W - 40) / n - 14) / 2, 160, nm, 'font-weight="700"')}`; });
    return svg(W, H + 6, o);
  }
  // seats left → right, facing north
  function sfRow(names, mark) {
    const n = names.length, bw = 58, W = n * (bw + 8) + 16, H = 110;
    let o = T_(W / 2, 16, ln('↑ उत्तरेकडे तोंड', '↑ facing North'), 'font-size="12" fill="#666"');
    names.forEach((nm, i) => { const x = 12 + i * (bw + 8); o += `<rect x="${x}" y="28" width="${bw}" height="44" rx="8" fill="${nm === mark ? '#e16b13' : '#e8eef7'}" stroke="#1e3a8a"/>${T_(x + bw / 2, 55, nm, nm === mark ? 'fill="#fff" font-weight="700"' : 'font-weight="700"')}${T_(x + bw / 2, 92, i + 1, 'font-size="11" fill="#666"')}`; });
    o += T_(W / 2, 106, ln('डावीकडून → उजवीकडे', 'left → right'), 'font-size="11" fill="#666"');
    return svg(W, H + 4, o);
  }
  // A–Z strip: the starting letter and the answer
  function sfLetters(letters, from, to) {
    const n = letters.length, bw = 22, W = n * bw + 8, H = 78;
    let o = '';
    for (let i = 0; i < n; i++) { const x = 4 + i * bw, col = i === to ? '#15803d' : i === from ? '#e16b13' : '#fff'; o += `<rect x="${x}" y="20" width="${bw - 2}" height="26" fill="${col}" stroke="#555"/>${T_(x + bw / 2 - 1, 38, letters[i], `font-weight="700" ${i === to || i === from ? 'fill="#fff"' : ''}`)}${T_(x + bw / 2 - 1, 62, i + 1, 'font-size="10" fill="#666"')}`; }
    if (from != null && from !== to) { const x1 = 4 + from * bw + bw / 2, x2 = 4 + to * bw + bw / 2; o += ARROWDEF + `<path d="M${x1} 18 Q${(x1 + x2) / 2} 0 ${x2} 18" fill="none" stroke="#15803d" stroke-width="2" marker-end="url(#sb)"/>`; }
    return svg(W, H, o);
  }
  // bar model: n split into b equal parts, a of them taken
  function sfFracBar(n, a, b) {
    const W = 300, H = 90, pw = (W - 20) / b;
    let o = '';
    for (let i = 0; i < b; i++) o += `<rect x="${10 + i * pw}" y="24" width="${pw}" height="34" fill="${i < a ? '#f59e0b' : '#fff'}" stroke="#333"/>${T_(10 + i * pw + pw / 2, 46, n / b, 'font-weight="700" font-size="12"')}`;
    o += T_(W / 2, 16, ln(`${n} चे ${b} समान भाग · प्रत्येक ${n / b}`, `${n} in ${b} equal parts · each ${n / b}`), 'font-size="12"') + T_(W / 2, 80, ln(`${a} भाग = ${a} × ${n / b} = ${n * a / b}`, `${a} parts = ${a} × ${n / b} = ${n * a / b}`), 'font-weight="700" fill="#b45309"');
    return svg(W, H, o);
  }
  // posts along a road (first and last counted) / a wire cut in c places
  function sfPosts(gaps, gap, unit, both) {
    const W = 320, H = 96, show = Math.min(gaps, 8), step = (W - 40) / show;
    let o = `<line x1="20" y1="50" x2="${W - 20}" y2="50" stroke="#555" stroke-width="3"/>`;
    for (let i = 0; i <= show; i++) { const x = 20 + i * step; o += `<circle cx="${x}" cy="40" r="7" fill="#15803d"/><rect x="${x - 1.5}" y="44" width="3" height="10" fill="#7c4a1e"/>`; if (i < show) o += T_(x + step / 2, 72, gaps > show && i === show - 2 ? '…' : `${gap} ${unit}`, 'font-size="11"'); }
    o += T_(W / 2, 92, ln(`${gaps} अंतरे → ${gaps + 1} झाडे${both ? ` · दुतर्फा × 2 = ${(gaps + 1) * 2}` : ''}`, `${gaps} gaps → ${gaps + 1} trees${both ? ` · both sides × 2 = ${(gaps + 1) * 2}` : ''}`), 'font-weight="700"');
    return svg(W, H + 4, o);
  }
  function sfCuts(cuts, each) {
    const W = 320, H = 86, pieces = cuts + 1, show = Math.min(pieces, 9), pw = (W - 40) / show;
    let o = '';
    for (let i = 0; i < show; i++) o += `<rect x="${20 + i * pw}" y="30" width="${pw - 4}" height="12" rx="3" fill="#9aa5b1"/>${i < show - 1 ? `<text x="${20 + (i + 1) * pw - 2}" y="26" font-size="13" text-anchor="middle">✂</text>` : ''}`;
    o += T_(W / 2, 64, ln(`${cuts} ठिकाणी कापले → ${pieces} तुकडे · प्रत्येक ${each} मी`, `cut at ${cuts} places → ${pieces} pieces · each ${each} m`), 'font-weight="700"');
    return svg(W, H, o);
  }
  // a room / wall with its sides
  function sfRect(l, b, inner) {
    const W = 280, H = 190, k = Math.min(200 / l, 120 / b), w = l * k, h = b * k, x = (W - w) / 2, y = 24;
    return svg(W, H, `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff7ef" stroke="#e16b13" stroke-width="3"/>${T_(W / 2, y - 6, ln(`लांबी ${l} मी`, `length ${l} m`), 'font-weight="700"')}<text x="${x - 6}" y="${y + h / 2}" ${SF} font-size="13" text-anchor="end" font-weight="700">${b} ${ln('मी', 'm')}</text>${T_(W / 2, y + h / 2 + 5, inner, 'font-weight="700" fill="#b45309"')}`);
  }

  // lessons per standard (draft — the real build takes the chapter list from the batch)
  // 4थी शिष्यवृत्ती: प्रकरणे (2020–2024 च्या papers मधून)
  const GROUPS = {
    4: {
      'गणित': [
        ['संख्याज्ञान', ['words', 'sawa', 'place', 'extremes', 'digits', 'numErr', 'countDigit', 'orderDiff', 'roman']],
        ['मूलभूत क्रिया', ['bodmas', 'missing', 'divRem', 'crypt', 'stmt']],
        ['अपूर्णांक', ['fracAdd', 'fracMissing', 'fracOf', 'fracOrder', 'mixed', 'fracTimes', 'circleFrac', 'shadePct']],
        ['दशांश अपूर्णांक', ['decCompare', 'decOrder', 'decExpand', 'decAddSub', 'rupee']],
        ['मापन', ['count', 'measure', 'unitMul', 'prefix', 'thick']],
        ['विभाज्यता, मूळ संख्या', ['divisors', 'divisible', 'multNth', 'primePair', 'primeCount', 'squareCount']],
        ['नफा-तोटा, शेकडेवारी, व्याज', ['profit2', 'pct', 'cancel', 'si', 'si2']],
        ['व्यवहारी उदाहरणे', ['unitary', 'notes', 'serial', 'trees', 'expr']],
        ['वेळ व दिनदर्शिका', ['time', 'clock', 'cal5', 'calendar']],
        ['भूमिती, परिमिती, क्षेत्रफळ', ['gridPerim', 'tiling', 'fence', 'solids', 'circle', 'star']],
        ['माहितीचे वाचन', ['picto']],
      ],
      'बुद्धिमत्ता': [
        ['मालिका (संख्या, अक्षर, आकृती)', ['series', 'wrongTerm', 'letters', 'f:series']],
        ['सांकेतिक भाषा', ['code', 'numCode', 'naming']],
        ['दिशा, क्रम व बैठक व्यवस्था', ['direction', 'distance', 'rank', 'compare', 'seating']],
        ['नातेसंबंध', ['relation']],
        ['दिनदर्शिका व वय', ['calendar', 'age', 'ageSum']],
        ['अक्षर-अंक मोजणी', ['alpha', 'wordPos', 'digitCount']],
        ['सहसंबंध', ['wordAnalogy', 'analogy', 'letterAnalogy', 'f:analogy']],
        ['वर्गीकरण (गटात न बसणारे)', ['wordOdd', 'odd', 'letterOdd', 'f:odd']],
        ['वेन आकृती', ['venn', 'f:vennrel']],
        ['आरशातील व पाण्यातील प्रतिमा', ['f:mirror', 'f:water', 'f:textmirror']],
        ['अपूर्ण व लपलेली आकृती', ['f:complete', 'f:embed']],
        ['आकृती मोजणी व अंकांचे कोडे', ['f:count', 'matrix', 'f:numfig']],
        ['कागदाची घडी, कापणी व घन', ['f:fold', 'f:cut', 'f:cube']],
        ['वर्तनविषयक प्रश्न', ['behaviour']],
      ],

    },
  };
  // how often a type showed up in the 2020–2024 papers (weights for a full 50-question section)
  const WEIGHT = { words: 2, numErr: 1, countDigit: 1, orderDiff: 2, multNth: 1, bodmas: 2, missing: 2, divRem: 1, crypt: 1, stmt: 2, fracMissing: 1, mixed: 1, fracTimes: 1, decCompare: 1, decOrder: 1, decExpand: 1, decAddSub: 1, rupee: 1, unitMul: 2, prefix: 1, thick: 1, primePair: 1, primeCount: 1, squareCount: 1, si2: 2, trees: 1, serial: 1, cancel: 1, expr: 1, star: 1, tiling: 1, sawa: 2, place: 1, extremes: 2, digits: 1, roman: 1, count: 2, measure: 3, fracAdd: 2, fracOf: 1, fracOrder: 2, circleFrac: 1, shadePct: 2, profit2: 4, si: 3, pct: 2, percent: 2, unitary: 2, notes: 2, time: 2, clock: 1, cal5: 2, speed: 2, avg: 1, divisors: 2, divisible: 2, lcm: 2, rect: 2, fence: 2, gridPerim: 2, solids: 2, circle: 1, picto: 2,
    series: 3, wrongTerm: 2, letters: 2, code: 2, numCode: 2, naming: 1, direction: 2, distance: 1, rank: 2, compare: 1, calendar: 2, age: 1, ageSum: 1, alpha: 1, wordPos: 1, digitCount: 1, analogy: 2, odd: 2, matrix: 2, venn: 1, seating: 1, relation: 2, wordAnalogy: 2, letterAnalogy: 1, wordOdd: 2, letterOdd: 1, behaviour: 2,
    'f:series': 2, 'f:analogy': 1, 'f:odd': 2, 'f:vennrel': 1, 'f:mirror': 2, 'f:water': 1, 'f:textmirror': 1, 'f:complete': 1, 'f:embed': 2, 'f:count': 2, 'f:numfig': 1, 'f:fold': 1, 'f:cut': 1, 'f:cube': 1 };

  // ═════════════ 30 सेकंदांच्या युक्त्या (owner 2026-12-02) — schGen / schLang types without one get it here (make()) ═════════════
  const TRICK4 = {
    figRect2: [[/'\?'/, 'युक्ती: समोरासमोरच्या बाजू — एका बाजूचे सगळे तुकडे मिळून समोरच्या बाजूएवढे; मोठ्यातून लहान वजा करा', 'Trick: sides facing each other — the pieces on one side add up to the side opposite; take the small from the big'], [/परिमिती|perimeter|कुंपण|fence|wire/, 'युक्ती: सगळे कोन काटकोन असतील तर परिमिती = पूर्ण आयताची परिमिती + आत गेलेल्या खाचेच्या दोन्ही बाजू', 'Trick: when all the angles are right angles, perimeter = perimeter of the full rectangle + both sides of any cut going inside'], [null, 'युक्ती: पूर्ण आयताचे क्षेत्रफळ काढा आणि कापलेला भाग वजा करा', 'Trick: find the area of the full rectangle and take away the cut part']],
    words: [[null, 'युक्ती: लक्ष → 6 अंक, हजार → 4–5 अंक; जे स्थान दिले नाही तिथे 0 ठेवा', 'Trick: lakh → 6 digits, thousand → 4–5 digits; put 0 in every place not mentioned']],
    sawa: [[null, 'युक्ती: सव्वा = + पाव, साडे = + अर्धा, पावणे = − पाव (हजार: 250, 500, 250)', 'Trick: sawa = + a quarter, sade = + a half, paawne = − a quarter']],
    place: [[null, 'युक्ती: स्थानिक किंमत = अंक × त्याच्या स्थानाची किंमत; दर्शनी किंमत = अंक स्वतः', 'Trick: place value = digit × value of its place; face value = the digit itself']],
    extremes: [[null, 'युक्ती: n अंकी लहानात लहान = 1 नंतर (n−1) शून्ये; मोठ्यात मोठी = n वेळा 9; सम/विषमसाठी फक्त शेवटचा अंक बदला', 'Trick: smallest n-digit = 1 followed by (n−1) zeros; greatest = n nines; for even/odd change only the last digit']],
    digits: [[null, 'युक्ती: आधी एकक स्थान ठरवा (सम/विषम), मग उरलेले अंक क्रमाने; 0 पहिल्या जागी कधीच नाही', 'Trick: fix the units digit first (even/odd), then the rest in order; never 0 in the first place']],
    numErr: [[null, 'युक्ती: एक शून्य जास्त = 10 पट, एक कमी = 1/10 — फरक = मोठी − लहान', 'Trick: one extra zero = 10 times, one less = 1/10 — difference = bigger − smaller']],
    countDigit: [[null, 'युक्ती: 10–99 मध्ये प्रत्येक अंक: दशक स्थानी 10 वेळा + एकक स्थानी 9 वेळा = 19 (अंक लिहिले); असलेल्या संख्या 18', 'Trick: in 10–99 each digit comes 10 times in the tens place + 9 times in the units = 19 (digits written); numbers containing it = 18']],
    orderDiff: [[null, 'युक्ती: पहिले दोन अंक सारखे असतील तर फक्त शेवटच्या तीन अंकांची तुलना करा', 'Trick: if the first two digits are the same, compare only the last three']],
    roman: [[null, 'युक्ती: I V X L C D M = 1 5 10 50 100 500 1000; लहान आधी आले तर वजा (IV = 4, IX = 9, XL = 40, XC = 90)', 'Trick: I V X L C D M = 1 5 10 50 100 500 1000; a smaller one before is subtracted (IV = 4, IX = 9, XL = 40, XC = 90)']],
    count: [[null, 'युक्ती: 1 डझन = 12, 1 ग्रोस = 144 = 12 डझन, 1 रीम = 480 = 20 दस्ते', 'Trick: 1 dozen = 12, 1 gross = 144 = 12 dozen, 1 ream = 480 = 20 quires']],
    measure: [[null, 'युक्ती: सगळे लहान एककात (ग्रॅ., मिली, मी) करा, मग बेरीज/वजाबाकी करून पुन्हा मोठ्या एककात', 'Trick: change all to the small unit (g, ml, m), add/subtract, then change back']],
    fracAdd: [[null, 'युक्ती: छेद सारखे करा (ल.सा.वि.), फक्त अंश मिळवा; शेवटी संक्षिप्त रूप', 'Trick: make the denominators equal (L.C.M.), add only the numerators; reduce at the end']],
    fracMissing: [[null, 'युक्ती: दोन्ही बाजू एकाच छेदात आणा, मग अंशांची वजाबाकी', 'Trick: bring both sides to one denominator, then subtract the numerators']],
    fracOf: [[null, 'युक्ती: आधी छेदाने भागा (1 भाग), मग अंशाने गुणा', 'Trick: divide by the denominator first (one part), then multiply by the numerator']],
    fracOrder: [[null, 'युक्ती: छेद सारखे → मोठा अंश मोठा; अंश सारखे → लहान छेद मोठा; नाहीतर तिरकस गुणाकार', 'Trick: same denominators → bigger numerator is bigger; same numerators → smaller denominator is bigger; otherwise cross-multiply']],
    mixed: [[null, 'युक्ती: अंश ÷ छेद = भागाकार (पूर्णांक) + बाकी/छेद; उलट: पूर्णांक × छेद + अंश', 'Trick: numerator ÷ denominator = quotient (whole) + remainder/denominator; back: whole × denominator + numerator']],
    fracTimes: [[null, 'युक्ती: बेरीज ÷ अपूर्णांक = एकूण किती वेळा; एक आधीच आहे म्हणून 1 वजा करा', 'Trick: sum ÷ fraction = how many in all; one is already there, so subtract 1']],
    circleFrac: [[null, 'युक्ती: रेखांकित/एकूण लिहा, मग पर्यायांतील अपूर्णांक संक्षिप्त करून जुळवा', 'Trick: write shaded/total, then reduce each option and match']],
    shadePct: [[null, 'युक्ती: रेखांकित ÷ एकूण × 100; 20 भागांत 1 भाग = 5%, 25 भागांत 1 = 4%', 'Trick: shaded ÷ total × 100; 1 part of 20 = 5%, 1 part of 25 = 4%']],
    decCompare: [[null, 'युक्ती: सगळ्यांना शेवटी 0 जोडून दशांश स्थळे सारखी करा (0.5 = 0.500), मग पूर्ण संख्यांसारखी तुलना', 'Trick: add zeros to make the decimal places equal (0.5 = 0.500), then compare like whole numbers']],
    decOrder: [[null, 'युक्ती: पूर्णांक भाग सारखा असेल तर फक्त दशांशानंतरचे अंक पाहा', 'Trick: if the whole parts are equal, look only at the digits after the point']],
    decExpand: [[null, 'युक्ती: दशक, एकक बिंदूच्या आधी; दशांश, शतांश बिंदूनंतर — स्थाने क्रमाने लिहा', 'Trick: tens and units before the point; tenths and hundredths after it — write the places in order']],
    decAddSub: [[null, 'युक्ती: दशांश बिंदू एकाखाली एक ठेवा; रिकाम्या जागी 0', 'Trick: keep the decimal points one below the other; 0 in empty places']],
    rupee: [[null, 'युक्ती: 100 पैसे = 1 रुपया; 5 पैसे = 0.05 (दोन दशांश स्थळे)', 'Trick: 100 paise = 1 rupee; 5 paise = 0.05 (two decimal places)']],
    unitMul: [[null, 'युक्ती: लीटरचे मिली (× 1000) किंवा कि.ग्रॅ.चे ग्रॅ. करा, मग गुणाकार/भागाकार', 'Trick: change litres to ml (× 1000) or kg to g, then multiply/divide']],
    prefix: [[null, 'युक्ती: किलो-हेक्टो-डेका-मूळ-डेसि-सेंटि-मिलि: प्रत्येक पायरीला 10 पट', 'Trick: kilo-hecto-deca-base-deci-centi-milli: 10 times at each step']],
    thick: [[null, 'युक्ती: वस्तूंची संख्या × एकाची जाडी; 10 मिमी = 1 सेमी', 'Trick: number of items × thickness of one; 10 mm = 1 cm']],
    divisors: [[null, 'युक्ती: विभाजक जोडीने येतात (उदा. 36: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6) — √ पर्यंतच तपासा', 'Trick: divisors come in pairs (e.g. 36: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6) — check only up to the square root']],
    divisible: [[null, 'युक्ती: 3 व 9 → अंकांची बेरीज; 4 → शेवटचे दोन अंक; 6 → 2 व 3 दोन्ही', 'Trick: 3 and 9 → digit sum; 4 → last two digits; 6 → both 2 and 3']],
    multNth: [[null, 'युक्ती: k च्या पटीत n वी संख्या = k × n; सम पटीत = 2k × n', 'Trick: n-th multiple of k = k × n; n-th even multiple = 2k × n']],
    primePair: [[null, 'युक्ती: जोडमूळ = फरक 2 असलेल्या मूळ संख्या; सहमूळ = म.सा.वि. 1 (दोन्ही सम कधीच नाहीत)', 'Trick: twin primes = primes 2 apart; co-primes = H.C.F. 1 (never both even)']],
    primeCount: [[null, 'युक्ती: 1–100 मध्ये 25 मूळ संख्या (1–50 मध्ये 15, 1–20 मध्ये 8); 1 मूळही नाही संयुक्तही नाही', 'Trick: 25 primes from 1–100 (15 up to 50, 8 up to 20); 1 is neither prime nor composite']],
    squareCount: [[null, 'युक्ती: 1, 4, 9, 16, 25, 36, 49, 64, 81 — फक्त या 9 संख्या तपासा', 'Trick: only these 9 numbers to check: 1, 4, 9, 16, 25, 36, 49, 64, 81']],
    profit2: [[null, 'युक्ती: एकूण खर्च (खरेदी + इतर खर्च) व एकूण विक्री काढा; विक्री जास्त → नफा', 'Trick: find the total cost (purchase + other costs) and the total sale; more sale → profit']],
    pct: [[null, 'युक्ती: उरलेले % = 100 − दिलेले %; 1% = एकूण ÷ 100', 'Trick: remaining % = 100 − given %; 1% = total ÷ 100']],
    cancel: [[null, 'युक्ती: कापलेली रक्कम = तिकीट × % ÷ 100 (10% = एक शून्य काढा)', 'Trick: amount cut = ticket × % ÷ 100 (10% = drop one zero)']],
    si: [[null, 'युक्ती: व्याज = P × R × T ÷ 100; रास = मुद्दल + व्याज', 'Trick: interest = P × R × T ÷ 100; amount = principal + interest']],
    si2: [[/दुप्पट|double/, 'युक्ती: दुप्पट होण्याचा काळ = 100 ÷ दर', 'Trick: time to double = 100 ÷ rate'], [null, 'युक्ती: मुद्दल = व्याज × 100 ÷ (दर × वर्षे); दर-फरक % = व्याज-फरक', 'Trick: principal = interest × 100 ÷ (rate × years); difference in rates % = difference in interest']],
    unitary: [[null, 'युक्ती: आधी एकाची किंमत (भागाकार), मग हव्या तितक्यांची (गुणाकार)', 'Trick: first the price of one (divide), then of as many as needed (multiply)']],
    notes: [[null, 'युक्ती: एकूण रक्कम ÷ नव्या नोटेची किंमत', 'Trick: total amount ÷ value of the new note']],
    serial: [[null, 'युक्ती: नोटा = शेवटचा क्रमांक − पहिला + 1; मग एकूण रक्कम ÷ 500', 'Trick: notes = last number − first + 1; then total ÷ 500']],
    trees: [[/कापून|cut/, 'युक्ती: n ठिकाणी कापले → n + 1 तुकडे', 'Trick: cut at n places → n + 1 pieces'], [null, 'युक्ती: झाडे = अंतरे + 1 (एका बाजूला); दुतर्फा × 2', 'Trick: trees = gaps + 1 (one side); both sides × 2']],
    expr: [[null, 'युक्ती: दर × वेळ = एकूण; अक्षरी पद तसेच लिहा (a क्ष + b म)', 'Trick: rate × time = total; keep the letter terms as they are (ax + by)']],
    time: [[null, 'युक्ती: मिनिटे 60 पेक्षा जास्त झाली तर 1 तास वाढवा; वजाबाकीत कमी पडले तर 1 तास = 60 मिनिटे उसने', 'Trick: if minutes cross 60, add 1 hour; in subtraction borrow 1 hour = 60 minutes']],
    clock: [[null, 'युक्ती: मोठा काटा अंक × 5 = मिनिटे; लहान काटा ज्या अंकाच्या पुढे गेला तो तास', 'Trick: long hand number × 5 = minutes; the short hand gives the hour it has passed']],
    cal5: [[null, 'युक्ती: 1 तारखेचा वार काढा; 30 दिवस → तो व पुढचा वार 5 वेळा, 31 → तीन वार', 'Trick: find the day of the 1st; 30 days → that day and the next come 5 times, 31 → three days']],
    calendar: [[null, 'युक्ती: दिवस ÷ 7 ची बाकीच मोजा; लीप वर्षात फेब्रुवारी 29 दिवस', 'Trick: count only the remainder of days ÷ 7; February has 29 days in a leap year']],
    gridPerim: [[null, 'युक्ती: बाहेरच्या कडा मोजा — दोन चौरस जोडले की 2 कडा कमी होतात', 'Trick: count the outer edges — each join between two squares removes 2 edges']],
    tiling: [[null, 'युक्ती: खर्च = क्षेत्रफळ × दर; रुंदी = क्षेत्रफळ ÷ लांबी', 'Trick: cost = area × rate; breadth = area ÷ length']],
    fence: [[null, 'युक्ती: बाजू = √क्षेत्रफळ; कुंपण = 4 × बाजू × पदर × दर', 'Trick: side = √area; fence = 4 × side × rounds × rate']],
    solids: [[null, 'युक्ती: घन व इष्टिकाचिती: पृष्ठे 6, शिरोबिंदू 8, कडा 12 (6 + 8 = 12 + 2)', 'Trick: cube and cuboid: 6 faces, 8 vertices, 12 edges (6 + 8 = 12 + 2)']],
    circle: [[null, 'युक्ती: सर्वात मोठी जीवा = व्यास = 2 × त्रिज्या', 'Trick: the longest chord = diameter = 2 × radius']],
    star: [[null, 'युक्ती: n टोकांच्या ताऱ्याला 2n शिरोबिंदू (बाहेरची n + आतली n)', 'Trick: an n-pointed star has 2n vertices (n outer + n inner)']],
    picto: [[null, 'युक्ती: आधी चित्रे मोजा, शेवटी एकदाच प्रमाणाने गुणा', 'Trick: count the pictures first, multiply by the scale only once at the end']],
    lcm: [[null, 'युक्ती: दोन संख्यांचा गुणाकार = म.सा.वि. × ल.सा.वि.', 'Trick: product of two numbers = H.C.F. × L.C.M.']],
    rect: [[null, 'युक्ती: क्षेत्रफळ = l × b; परिमिती = 2(l + b); रुंदी = परिमिती ÷ 2 − लांबी', 'Trick: area = l × b; perimeter = 2(l + b); breadth = perimeter ÷ 2 − length']],
    series: [[null, 'युक्ती: लगतच्या पदांतील फरक लिहा — फरक सारखा/वाढता/गुणाकार दिसतो; नाहीतर वर्ग, घन तपासा', 'Trick: write the differences — they are equal, growing or a multiplication; otherwise check squares and cubes']],
    wrongTerm: [[null, 'युक्ती: फरकांची रांग लिहा — एक फरक नियम मोडतो, तिथेच चुकीचे पद', 'Trick: write the differences — the one that breaks the rule points to the wrong term']],
    letters: [[null, 'युक्ती: अक्षरांचे क्रमांक लिहा (EJOTY = 5, 10, 15, 20, 25) आणि संख्या-मालिकेसारखे सोडवा', 'Trick: write the letter numbers (EJOTY = 5, 10, 15, 20, 25) and solve like a number series']],
    code: [[null, 'युक्ती: पहिल्या अक्षराचे बदल पाहा (+1, −2) — तोच नियम सगळ्या अक्षरांना', 'Trick: see how the first letter changes (+1, −2) — the same rule for all letters']],
    numCode: [[null, 'युक्ती: A=1 … Z=26; उलट क्रम = 27 − क्रमांक', 'Trick: A=1 … Z=26; reverse order = 27 − number']],
    naming: [[null, 'युक्ती: आधी खरे उत्तर ओळखा (उदा. उंट), मग "उंटाला काय म्हटले?" — तेच उत्तर', 'Trick: first find the real answer (e.g. camel), then ask "what is the camel called?" — that is the answer']],
    direction: [[null, 'युक्ती: उजवीकडे = घड्याळाच्या दिशेने 90°; दोनदा डावीकडे = उलट दिशा', 'Trick: right = 90° clockwise; turning left twice = the opposite direction']],
    distance: [[null, 'युक्ती: उलट दिशांची अंतरे वजा करा; उरलेली एकच दिशा = उत्तर', 'Trick: cancel the distances in opposite directions; what is left is the answer']],
    rank: [[null, 'युक्ती: एकूण = पुढून + मागून − 1; मागून = एकूण − पुढून + 1', 'Trick: total = from front + from back − 1; from back = total − from front + 1']],
    compare: [[null, 'युक्ती: नावांची एक रेघ करा (उंच → ठेंगणा) आणि प्रत्येक वाक्याने जागा ठरवा', 'Trick: put the names on one line (tall → short) and place each one by the clues']],
    seating: [[null, 'युक्ती: टोकावरची माहिती आधी वापरा, मग "लगेच डावीकडे" अशी जोडी', 'Trick: use the end clues first, then the "just left of" pairs']],
    relation: [[null, 'युक्ती: नाते शेवटून मागे वाचा आणि छोटे झाड काढा', 'Trick: read the relation backwards and draw a small family tree']],
    age: [[null, 'युक्ती: वयांतील फरक कधीच बदलत नाही; गुणोत्तर असेल तर एक भाग काढा', 'Trick: the difference of ages never changes; with a ratio, find one part']],
    ageSum: [[null, 'युक्ती: n जणांची बेरीज प्रत्येक वर्षी n ने वाढते', 'Trick: the sum of n people\'s ages grows by n every year']],
    alpha: [[null, 'युक्ती: EJOTY = 5, 10, 15, 20, 25; उजवीकडून n वे = डावीकडून (27 − n) वे', 'Trick: EJOTY = 5, 10, 15, 20, 25; n-th from the right = (27 − n)-th from the left']],
    wordPos: [[null, 'युक्ती: अक्षराखाली क्रमांक लिहा आणि दिलेल्या जागा मोजा', 'Trick: write numbers under the letters and count the places']],
    digitCount: [[null, 'युक्ती: फक्त पहिल्या अंकावर बोट ठेवून पुढे जा, अटीत बसणाऱ्यांवर खूण करा', 'Trick: move your finger over the first number of each pair and tick the ones that fit']],
    wordAnalogy: [[null, 'युक्ती: पहिल्या जोडीचे नाते एका वाक्यात सांगा ("डॉक्टर दवाखान्यात काम करतो") आणि तेच वाक्य दुसऱ्याला', 'Trick: say the first pair\'s relation in one sentence ("a doctor works in a hospital") and use it for the second']],
    analogy: [[null, 'युक्ती: पहिल्या जोडीत वर्ग, घन, +1, ×2 पैकी नियम शोधा', 'Trick: find the rule of the first pair among square, cube, +1, ×2']],
    letterAnalogy: [[null, 'युक्ती: प्रत्येक अक्षर किती पुढे गेले ते मोजा (+2, +2) आणि तेच दुसऱ्या गटाला', 'Trick: count how far each letter moved (+2, +2) and do the same to the other group']],
    wordOdd: [[null, 'युक्ती: तिघांचा गट एका नावात सांगा (फळे, पक्षी) — जो बसत नाही तो उत्तर', 'Trick: name the group of three (fruits, birds) — the one that does not fit is the answer']],
    odd: [[null, 'युक्ती: वर्ग, मूळ, पट, अंकांची बेरीज — एक-एक नियम तपासा', 'Trick: check one rule at a time: square, prime, multiple, digit sum']],
    letterOdd: [[null, 'युक्ती: प्रत्येक गटातील अक्षरांतील अंतर मोजा — वेगळे अंतर असलेला गट उत्तर', 'Trick: count the gaps between the letters of each group — the one with a different gap is the answer']],
    venn: [[null, 'युक्ती: "फक्त" = एकाच वर्तुळातील भाग; "किमान दोन" = सामाईक भाग + मधला', 'Trick: "only" = the part inside one circle only; "at least two" = common parts + the middle']],
    matrix: [[null, 'युक्ती: पहिल्या दोन ओळींत नियम शोधा (×, +, वर्ग) आणि तिसऱ्या ओळीत लावा', 'Trick: find the rule in the first two rows (×, +, square) and apply it to the third']],
    bodmas: [[null, 'युक्ती: कंस → भागाकार/गुणाकार (डावीकडून) → बेरीज/वजाबाकी', 'Trick: brackets → division/multiplication (left to right) → addition/subtraction']],
    missing: [[null, 'युक्ती: बेरजेत गाळलेली = बेरीज − दिलेली; वजाबाकीत गाळलेली = मोठी − उत्तर', 'Trick: in addition, missing = sum − given; in subtraction, missing = bigger − answer']],
    divRem: [[null, 'युक्ती: भाज्य = भाजक × भागाकार + बाकी; भाजक = (भाज्य − बाकी) ÷ भागाकार', 'Trick: dividend = divisor × quotient + remainder; divisor = (dividend − remainder) ÷ quotient']],
    crypt: [[null, 'युक्ती: आधी एकक स्थानाचा गुणाकार तपासा — ★ चा अंक बहुतेक तिथेच ठरतो; पर्याय ठेवून पाहा', 'Trick: check the units place first — the ★ digit is usually fixed there; try the options']],
    stmt: [[null, 'युक्ती: प्रत्येक विधानाला एक लहान उदाहरण लावा — एकच उदाहरण चुकले तरी विधान चुकीचे', 'Trick: test each statement with a small example — one failing example makes it false']],
    behaviour: [[null, 'युक्ती: प्रामाणिक, मदत करणारी, सुरक्षित आणि जबाबदार कृती निवडा', 'Trick: choose the honest, helpful, safe and responsible action']],
  };
  const addTrick4 = (key, q) => {
    if (!q || (q.steps || []).some(s => /युक्ती|Trick/.test(String(s)))) return q;
    const rules = TRICK4[key]; if (!rules) return q;
    const r = rules.find(([rx]) => !rx || rx.test(q.q)); if (!r) return q;
    return { ...q, steps: [...(q.steps || []), ln(r[1], r[2])] };
  };
  // every part of a figure pair (q.pair chain) gets exactly one युक्ती (audit 2026-12-03: figRect2 had none, solidPair sometimes two)
  const oneTrick = (key, x) => { if (!x) return x; let seen = false; const steps = (x.steps || []).filter(s => !/युक्ती|Trick/.test(String(s)) || (!seen && (seen = true))); const y = addTrick4(key, { ...x, steps }); if (x.pair) y.pair = oneTrick(key, x.pair); return y; };
  function make(key, L, g7, R) { const t = T[key]; for (let i = 0; i < 40; i++) { const q = t.gen(R, L, g7); if (q) return { key, L, topic: t.name, ...oneTrick(key, q) }; } return null; }
  const api = { T, GROUPS, WEIGHT, make, tools: G.tools };
  // types that speak मराठी + English (owner 2026-12-02: 4थी first). सव्वा/साडे/पावणे stays मराठी only (no English idea).
  api.EN_TYPES = new Set(['place', 'extremes', 'digits', 'roman', 'count', 'measure', 'fracAdd', 'fracOf', 'fracOrder', 'profit2', 'pct', 'unitary', 'notes', 'time', 'cal5', 'divisors', 'divisible', 'fence', 'solids', 'circle', 'picto', 'si', 'lcm', 'rect', 'series', 'letters', 'code', 'calendar', 'age', 'wrongTerm', 'numCode', 'naming', 'direction', 'distance', 'rank', 'compare', 'ageSum', 'alpha', 'wordPos', 'digitCount', 'matrix', 'analogy', 'odd', 'shadePct', 'circleFrac', 'gridPerim', 'clock', 'venn', 'words', 'numErr', 'countDigit', 'multNth', 'orderDiff', 'bodmas', 'missing', 'divRem', 'crypt', 'stmt', 'fracMissing', 'mixed', 'fracTimes', 'decCompare', 'decOrder', 'decExpand', 'decAddSub', 'rupee', 'unitMul', 'prefix', 'thick', 'primePair', 'primeCount', 'squareCount', 'si2', 'trees', 'serial', 'cancel', 'expr', 'star', 'tiling', 'wordAnalogy', 'wordOdd', 'letterOdd', 'letterAnalogy', 'relation', 'seating', 'behaviour']);
  if (typeof module !== 'undefined') module.exports = api; else root.SCH = api;
})(this);


/* ════════════════ Admin panel (Create Quiz › step 2 › "🎓 शिष्यवृत्ती प्रश्न") ════════════════
   परीक्षा → विषय → प्रकरणे → प्रकार → पातळी → तयार करा → + जोडा. Figure-reasoning types ("f:…")
   come from FIGGEN (figureGen.js) at a 4th-standard level; everything else from SCH above. */
const SCHGEN = (() => {
  const S = window.SCH, OPTL = ['A', 'B', 'C', 'D'], LEVELS = ['easy', 'medium', 'hard'], LVN = ['सोपी', 'मध्यम', 'कठीण'];
  const EXAMS = [{ id: '4', name: '4थी शिष्यवृत्ती (पूर्वीची 5वी)', tag: 'sch4' }, { id: '7', name: '7वी शिष्यवृत्ती (UPS, पूर्वीची 8वी)', tag: 'sch7' }];
  // FIGGEN has 3 levels made for 8th (NMMS). 4th: सोपी / मध्यम → its easy, कठीण → its medium.
  const FIG_LEVEL = { 4: [0, 0, 1], 7: [0, 1, 2] };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const isFig = k => k.startsWith('f:');
  const figType = k => window.FIGGEN?.TYPES.find(t => t.id === k.slice(2));
  const typeName = k => isFig(k) ? (figType(k)?.nm || k) : (S.T[k]?.name || k);
  const groupsOf = (exam, sub) => S.GROUPS[exam][sub];
  const lessonOf = (exam, sub, key) => (groupsOf(exam, sub).find(([, ks]) => ks.includes(key)) || [''])[0];

  // माध्यम (owner 2026-11-30/12-02): 'mr' मराठी (अंक 1 2 3), 'mrd' मराठी (अंक १ २ ३ — as the Marathi-medium paper prints them), 'en' English
  // (only the types in S.EN_TYPES speak English). The same random draws in every language → same question, same answer letter.
  let LANG = 'mr';
  const setLang = l => { LANG = l === 'en' || l === 'mrd' || l === 'semi' || l === 'semix' ? l : 'mr'; };   // 'semix' (owner 2026-12-07): this subject in English + मराठी, picked by the सेमी child   // 'semi' (owner 2026-12-03): गणित English + मराठी, बाकी मराठी — the 2026 सेमी paper = मराठी paper
  // LANG is set only for the length of one generate / 🔄 call (other callers, e.g. सराव बँक, always get मराठी)
  const withL = (l, fn) => { const o = LANG; setLang(l); try { return fn(); } finally { LANG = o; } };
  const langOk = (k, l = LANG) => l !== 'en' || (isFig(k) ? !!window.FIGGEN : !!S.EN_TYPES?.has(k));   // figure types (figureGen.js) all speak English
  const DEV = '०१२३४५६७८९', dev = s => String(s).replace(/[0-9]/g, d => DEV[d]);
  // markup (SVG / HTML): only the text between tags — never the coordinates in the attributes
  const devAny = s => s == null || s === '' ? s : /<(svg|div|span|text|tspan|b|i|br)\b/i.test(s) ? String(s).replace(/>([^<]+)</g, (m, x) => '>' + dev(x) + '<') : dev(s);
  function toDevItem(it) {
    const q = it.q;
    for (const f of ['q', 'fig', 'sfig', 'text', 'head']) if (typeof q[f] === 'string') q[f] = devAny(q[f]);
    if (q.options) q.options = Object.fromEntries(Object.entries(q.options).map(([k, v]) => [k, devAny(v)]));
    if (q.ofig) q.ofig = Object.fromEntries(Object.entries(q.ofig).map(([k, v]) => [k, devAny(v)]));
    if (Array.isArray(q.opts)) q.opts = q.opts.map(devAny);
    if (Array.isArray(q.steps)) q.steps = q.steps.map(devAny);
    q.lang = 'mrd';
    if (it.next) toDevItem(it.next);
    return it;
  }
  // one question of a type; L = 1..3
  // सेमी इंग्रजी: the same draw in English and in मराठी, shown one under the other (answer letter is the same in both)
  function semiMerge(en, mr) {
    const out = [];
    for (let a = en, b = mr; a || b; a = a && a.next, b = b && b.next) {
      if (!a || !b || a.src !== 'sch' || b.src !== 'sch' || a.q.answer !== b.q.answer || a.q.rid !== b.q.rid) return null;   // rid: the bank / past-paper row (8वी NMMS) — never two different questions together
      const o = {}; for (const k of OPTL) { const x = String(a.q.options[k]), y = String(b.q.options[k]); o[k] = x === y ? x : `${x} / ${y}`; }
      if (new Set(Object.values(o)).size < 4) return null;
      out.push({ ...b, q: { ...b.q, q: a.q.q === b.q.q ? b.q.q : `${a.q.q}
${b.q.q}`, options: o, fig: a.q.fig || b.q.fig, lang: 'semi' } });
    }
    out.forEach((it, i) => { it.next = out[i + 1]; if (!it.next) delete it.next; });
    return out[0];
  }
  function makeOne(exam, sub, key, L, R) {
    if (LANG === 'semi' || LANG === 'semix') {
      if ((LANG === 'semi' && !(S.PROFILE?.[exam]?.semiSubs || ['गणित']).includes(sub)) || sub === 'मराठी' || sub === 'English' || isFig(key) || !S.EN_TYPES?.has(key)) return withL('mr', () => makeOne(exam, sub, key, L, R));
      const seed = Math.floor(R.r() * 1e9), en = withL('en', () => makeOne(exam, sub, key, L, S.tools(seed))), mr = withL('mr', () => makeOne(exam, sub, key, L, S.tools(seed)));
      return en && mr ? semiMerge(en, mr) || mr : mr;
    }
    if (!langOk(key)) return null;
    if (LANG === 'mrd' && S.T[key]?.noMrd) return null;   // a kind about 1 2 3 ↔ १ २ ३ itself has no meaning in the १२३ medium
    const it = makeOne0(exam, sub, key, L, R);
    if (it && LANG === 'en') for (let x = it; x; x = x.next) x.q.lang = 'en';
    return it && LANG === 'mrd' && sub !== 'English' ? toDevItem(it) : it;   // the English subject keeps 1 2 3 in every medium
  }
  function makeOne0(exam, sub, key, L, R) {
    const lesson = lessonOf(exam, sub, key);
    if (isFig(key)) {
      const t = figType(key); if (!t || !t.fn) return null;
      const mkF = () => window.FIGGEN.make(t, (FIG_LEVEL[exam] || FIG_LEVEL[S.PROFILE?.[exam]?.figLevel] || FIG_LEVEL[4])[L - 1]), q = S.withLang ? S.withLang(LANG === 'en' ? 'en' : 'mr', mkF) : mkF();
      return q ? { src: 'fig', key, L, lesson, q } : null;
    }
    const g7 = exam === '7' || String(exam).startsWith('tet') || !!S.PROFILE?.[exam]?.g7;   // TET / AISSEE (profile g7): 4थी चे प्रकार 7वी पातळीवर
    const q = S.withLang ? S.withLang(LANG === 'en' ? 'en' : 'mr', () => S.make(key, L, g7, R)) : S.make(key, L, g7, R);
    if (!q) return null;
    if (q.pair) {   // 📐 one figure, 2 or 3 questions (schFig.js): every item carries the figure + one group id, linked by .next
      const grp = 'g' + Math.floor(R.r() * 1e9).toString(36), parts = [];
      for (let x = q; x; x = x.pair) parts.push(x);
      const items = parts.map((x, i) => { const qq = i ? { ...x, key: q.key, L: q.L, topic: q.topic } : x; delete qq.pair; return { src: 'sch', key, L, lesson, q: qq, grp, part: i + 1 }; });
      items.forEach((it, i) => { if (items[i + 1]) it.next = items[i + 1]; });
      return items[0];
    }
    return { src: 'sch', key, L, lesson, q };
  }
  const ansIdx = it => it.src === 'fig' ? it.q.ans : OPTL.indexOf(it.q.answer);
  function moveAnswer(it, to) {
    const from = ansIdx(it); if (from === to) return;
    const q = it.q;
    if (q.keepOrder) return;   // a real past-paper question keeps the paper's own option order ("वरील सर्व", "(अ) आणि (ड)")
    if (it.src === 'sch') { const o = { ...q.options }; [o[OPTL[from]], o[OPTL[to]]] = [o[OPTL[to]], o[OPTL[from]]]; q.options = o; q.answer = OPTL[to];
      if (q.ofig) { const f = { ...q.ofig }; [f[OPTL[from]], f[OPTL[to]]] = [f[OPTL[to]], f[OPTL[from]]]; q.ofig = f; }   // option pictures move with their text
      return; }
    const sw = a => { if (!a) return a; const b = a.slice(); [b[from], b[to]] = [b[to], b[from]]; return b; };
    q.opts = sw(q.opts); q.raw = sw(q.raw); q.why = sw(q.why); q.note = sw(q.note); q.ans = to;
  }
  // correct answers spread evenly over A–D (never "mostly one letter")
  function balanceAnswers(items) {
    let slots = [];
    while (slots.length < items.length) slots.push(...shuffle([0, 1, 2, 3]));
    slots = shuffle(slots.slice(0, items.length));
    items.forEach((it, i) => moveAnswer(it, slots[i]));
  }
  // [[key, n], …]: evenly, or by how often each type came in the 2020–2024 papers
  function plan(keys, total, weighted) {
    const w = keys.map(k => weighted ? (S.WEIGHT[k] || 1) : 1), sum = w.reduce((a, b) => a + b, 0);
    const raw = w.map(x => x * total / sum), n = raw.map(Math.floor);
    let left = total - n.reduce((a, b) => a + b, 0);
    raw.map((x, i) => [x - n[i] + Math.random() * 1e-6, i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left > 0) { n[i]++; left--; } });
    return keys.map((k, i) => [k, n[i]]).filter(([, c]) => c > 0);
  }
  const chainLen = it => { let n = 0; for (let x = it; x; x = x.next) n++; return n; };
  const pushChain = (out, it) => { for (let x = it; x;) { const nx = x.next; delete x.next; out.push(x); x = nx; } };
  function generate(exam, sub, keys, total, level, weighted, lang = 'mr') { return withL(lang, () => generate0(exam, sub, keys, total, level, weighted)); }
  function generate0(exam, sub, keys, total, level, weighted) {
    const R = S.tools(Math.floor(Math.random() * 1e9)), out = [], seen = new Set();
    const lv = () => level === 3 ? 1 + Math.floor(Math.random() * 3) : level + 1;
    for (const [k, c] of plan(shuffle(keys), total, weighted)) {
      for (let i = 0, tries = 0; i < c && tries < c * 15; tries++) {
        const it = makeOne(exam, sub, k, lv(), R); if (!it) continue;
        const sig = it.src === 'sch' ? it.q.q + it.q.fig : it.q.q + it.q.opts.join('');
        const len = chainLen(it);
        if (seen.has(sig) || (len > 1 && i + len > c)) continue;   // a figure's 2–3 questions need that many places
        seen.add(sig); pushChain(out, it); i += len;
      }
    }
    // some types have few distinct questions (fact banks): fill the rest from the other chosen types
    for (let tries = 0; out.length < total && tries < total * 20; tries++) {
      const it = makeOne(exam, sub, keys[Math.floor(Math.random() * keys.length)], lv(), R); if (!it) continue;
      const sig = it.src === 'sch' ? it.q.q + it.q.fig : it.q.q + it.q.opts.join('');
      if (seen.has(sig) || out.length + chainLen(it) > total) continue;
      seen.add(sig); pushChain(out, it);
    }
    // mix the questions, but the two questions of one figure stay side by side (1 then 2)
    const units = []; for (const it of out) { if (it.part > 1 && units.length && units[units.length - 1][0].grp === it.grp) units[units.length - 1].push(it); else units.push([it]); }
    const order = shuffle(units).flat();
    balanceAnswers(order);
    return order;
  }

  // ── saved as the question's "explanation" (student app shows it in 💡) ──
  const explText = q => q.lang === 'en' ? `Answer: ${q.answer}) ${q.options[q.answer]}\n\n**How we get it**\n` + q.steps.map((x, i) => `${i + 1}. ${x}`).join('\n') : explMr(q);
  const explMr = q => `उत्तर: ${q.answer}) ${q.options[q.answer]}\n\n**उत्तर कसं आलं**\n` + q.steps.map((x, i) => `${i + 1}. ${x}`).join('\n');
  // inline SVG figure → PNG (white background, 2× for sharp lines)
  async function svgToPng(svg, scale = 2) {
    const m = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/); if (!m) return null;
    const w = +m[1], h = +m[2], P = 8;
    const src = svg.replace(' class="qfig"', '').replace(/ width="[\d.]+" height="[\d.]+"/, ` width="${w * scale}" height="${h * scale}"`);
    const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(src); await img.decode();
    const cv = document.createElement('canvas'); cv.width = Math.ceil((w + 2 * P) * scale); cv.height = Math.ceil((h + 2 * P) * scale);
    const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(img, P * scale, P * scale, w * scale, h * scale);
    return cv.toDataURL('image/png');
  }
  // generator items → question-bank records (no q_id yet; DB.saveQuestion gives one)
  async function toBankQuestions(items, meta, onProgress) {
    const tag = (EXAMS.find(e => e.id === meta.exam) || EXAMS[0]).tag;
    const sch = items.filter(it => it.src === 'sch'), fig = items.filter(it => it.src === 'fig');
    // question pictures and उकल pictures (the solution drawn: path, compass, queue, bar model…)
    const png = new Map(), spng = new Map(), opng = new Map(), withFig = sch.filter(it => it.q.fig || it.q.sfig || it.q.ofig);
    for (let i = 0; i < withFig.length; i++) {
      const it = withFig[i];
      if (it.q.fig) { const same = it.part === 2 && withFig[i - 1]?.grp === it.grp && withFig[i - 1].q.fig === it.q.fig; png.set(it, same ? png.get(withFig[i - 1]) : await svgToPng(it.q.fig)); }
      if (it.q.sfig) spng.set(it, await svgToPng(it.q.sfig));
      // options drawn as pictures (e.g. the net's squares) → option_images
      if (it.q.ofig) { const o = {}; for (const k of OPTL) o[k] = it.q.ofig[k] ? await svgToPng(it.q.ofig[k]) : null; opng.set(it, o); }
      onProgress?.('draw', i + 1, withFig.length);
    }
    const figRecs = fig.length ? await window.FIGGEN.toBankQuestions(fig.map(it => it.q), { ...meta, level: 1 }, onProgress) : [];
    const allPng = [...png.values(), ...spng.values(), ...[...opng.values()].flatMap(o => Object.values(o))].filter(Boolean);
    const urls = allPng.length ? await window.FIGGEN.uploadAll([...new Set(allPng)], (a, b) => onProgress?.('upload', a, b)) : new Map();
    let k = 0;
    return items.map(it => {
      const base = { difficulty: LEVELS[it.L - 1] || 'medium', batch: meta.batch || '', subject: meta.subject || '', chapter: meta.chapter || it.lesson };
      if (it.src === 'fig') { const r = figRecs[k++], lg = it.q.lang;
        // मराठी (अंक १ २ ३): the instruction and the युक्ती are added only now, so turn their digits too
        const d = lg === 'mrd' ? { question: devAny(r.question), explanation: devAny(r.explanation), options: Object.fromEntries(Object.entries(r.options || {}).map(([o, v]) => [o, devAny(v)])) } : {};
        return { ...r, ...d, ...base, tags: [...(r.tags || []), 'qgen', tag, ...(lg ? ['lang:' + lg] : [])] }; }
      const q = it.q;
      return { ...base, question: q.q, image: png.has(it) ? urls.get(png.get(it)) || null : null, type: 'mcq', tags: ['qgen', tag, it.key, ...(q.lang ? ['lang:' + q.lang] : []), ...(it.grp ? ['grp:' + it.grp, 'grp' + it.part] : [])],
        ...(() => { const o = opng.get(it), im = o && Object.fromEntries(OPTL.map(k => [k, o[k] ? urls.get(o[k]) || null : null])), all = im && OPTL.every(k => im[k]);
          // all four pictures uploaded → picture options only (text would show twice); else the text options
          return all ? { options: { A: '', B: '', C: '', D: '' }, option_images: im } : { options: { ...q.options }, option_images: { A: null, B: null, C: null, D: null } }; })(),
        answer: q.answer,
        // "🖼 <url>" on its own line: the app draws it as a picture under the उकल
        explanation: (q.lang === 'mrd' ? devAny(explText(q)) : explText(q)) + (spng.has(it) && urls.get(spng.get(it)) ? `

🖼 ${urls.get(spng.get(it))}` : '') };
    });
  }

  function _css() {
    if (document.getElementById('schgen-css')) return;
    const st = document.createElement('style'); st.id = 'schgen-css';
    st.textContent = `
.sg-panel{display:flex;flex-direction:column;gap:10px}
.sg-lab{font-size:.75rem;font-weight:700;color:var(--text2);margin:0 0 4px}
.sg-chips{display:flex;flex-wrap:wrap;gap:5px}
.sg-chip{border:1px solid var(--border);background:var(--bg3);color:var(--text2);border-radius:20px;padding:4px 10px;font:inherit;font-size:.75rem;font-weight:600;cursor:pointer}
.sg-chip[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:#fff}
.sg-chip.sm{font-size:.7rem;padding:3px 8px}
.sg-row{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end}
.sg-list{display:flex;flex-direction:column;gap:8px;max-height:560px;overflow-y:auto;padding-right:2px}
.sg-card{border:1px solid var(--border);border-radius:10px;padding:8px 10px;background:var(--bg3);display:flex;flex-direction:column;gap:6px;min-width:0}
.sg-head{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.sg-tag{font-size:.7rem;font-weight:700;background:var(--accent);color:#fff;border-radius:6px;padding:1px 7px}
.sg-lv{font-size:.7rem;color:var(--text2)}
.sg-sp{flex:1}
.sg-q{margin:0;font-size:.9rem;line-height:1.55;white-space:pre-line}
.sg-fig{background:#fff;color:#111;border-radius:8px;padding:6px;align-self:flex-start;max-width:100%;overflow-x:auto}
.sg-fig svg{display:block;max-width:100%;height:auto}
.sg-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}
.sg-opt{font-size:.82rem;border:1.5px solid var(--border);border-radius:6px;padding:2px 8px}
.sg-ofig{display:inline-block;vertical-align:middle;background:#fff;border-radius:4px;padding:2px}
.sg-opt.ans{border-color:#15803d;background:rgba(21,128,61,.14);font-weight:700}
.sg-steps{font-size:.78rem;color:var(--text2);margin:0;padding-left:1.2em}
.sg-status{font-size:.78rem;color:var(--text2)}
.sg-mini{background:#fff;color:#111;border-radius:8px;padding:6px;display:flex;flex-direction:column;gap:5px;overflow-x:auto}
.sg-mini .tile{width:52px;height:52px;background:#fff;border:1px solid #222;display:flex;align-items:center;justify-content:center;flex:none}
.sg-mini .tile svg{width:100%;height:100%;display:block}
.sg-mini .tile.big{width:96px;height:96px}.sg-mini .tile.wtile{width:110px;height:33px}.sg-mini .tile.vtile{width:70px;height:56px}.sg-mini .tile.htile{width:30px;height:60px}.sg-mini .tile.wtile2{width:60px;height:30px}
.sg-mini .tile.qm{font:700 28px Georgia,serif;color:#111}
.sg-mini .qrow{display:flex;align-items:center;gap:3px}.sg-mini .qcol{display:flex;flex-direction:column;align-items:center;gap:3px}
.sg-mini .sep{font-weight:700}
.sg-mini .mirror.v{width:8px;align-self:stretch;border-left:2px solid #111;background:repeating-linear-gradient(-45deg,#111 0 1px,transparent 1px 4px)}
.sg-mini .mirror.h{height:8px;width:52px;border-top:2px solid #111;background:repeating-linear-gradient(-45deg,#111 0 1px,transparent 1px 4px)}
.sg-mini .wide svg{width:min(var(--w),230px);height:auto;display:block}
.sg-fopts{display:flex;gap:5px;flex-wrap:wrap}
.sg-fopt{display:flex;flex-direction:column;align-items:center;font-size:.8rem;border:1.5px solid transparent;border-radius:6px;padding:2px}
.sg-fopt.ans{border-color:#15803d;background:#e3f5e8}
.sg-fopt small{font-weight:700;color:#555}`;
    document.head.appendChild(st);
  }
  const strip = s => String(s).replace(/<[^>]+>/g, '');
  function _cardHTML(it, i) {
    const head = `<div class="sg-head"><span class="sg-tag">${esc(typeName(it.key))}</span><span class="sg-lv">${esc(it.lesson)} · ${LVN[it.L - 1]}${it.src === 'fig' || it.q.fig ? ' · 🖼 आकृती' : ''}</span><span class="sg-sp"></span>
      <button type="button" class="admin-btn-secondary" data-sg-re="${i}" title="हा प्रश्न बदला" aria-label="हा प्रश्न बदला">🔄</button>
      <button type="button" class="admin-btn-primary" data-sg-add="${i}">+ जोडा</button></div>`;
    const q = it.q;
    if (it.src === 'fig') {
      return `<div class="sg-card">${head}<p class="sg-q">${esc(window.FIGGEN.questionText(q))}</p><div class="sg-mini">${q.q || ''}<div class="sg-fopts">${q.opts.map((o, j) => `<span class="sg-fopt${j === q.ans ? ' ans' : ''}">${o}<small>${OPTL[j]}</small></span>`).join('')}</div></div>
        <ol class="sg-steps">${q.steps.map(s => `<li>${esc(strip(s))}</li>`).join('')}</ol></div>`;
    }
    return `<div class="sg-card">${head}<p class="sg-q">${esc(q.q)}</p>${q.fig ? `<div class="sg-fig">${q.fig}</div>` : ''}
      <div class="sg-opts">${OPTL.map(k => `<span class="sg-opt${k === q.answer ? ' ans' : ''}">${k}) ${q.ofig && q.ofig[k] ? `<span class="sg-ofig">${q.ofig[k]}</span>` : esc(q.options[k])}</span>`).join('')}</div>
      <ol class="sg-steps">${q.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>${q.sfig ? `<div class="sg-fig" title="उकलीतील आकृती">${q.sfig}</div>` : ''}</div>`;
  }

  // host: element to fill. opts.onAdd(items, meta, progress) → Promise (saves them and puts them in the quiz)
  function mountPanel(host, opts = {}) {
    _css();
    window.SCHSTOCK?.load();   // 📚 the admin's saved stock joins the built-in banks
    const subjects = ex => Object.keys(S.GROUPS[ex]);
    const st = { lang: 'mr', exam: EXAMS[0].id, sub: subjects(EXAMS[0].id)[0], lessons: new Set(), types: new Set(), level: 3, count: 20, items: [], busy: false };
    const okKey = k => (!isFig(k) || !!figType(k)?.fn) && langOk(k, st.lang);
    const selectAll = () => { const g = groupsOf(st.exam, st.sub); st.lessons = new Set(g.map(x => x[0])); st.types = new Set(g.flatMap(x => x[1]).filter(okKey)); };
    selectAll();
    const selKeys = () => groupsOf(st.exam, st.sub).filter(([l]) => st.lessons.has(l)).flatMap(([, ks]) => ks).filter(k => st.types.has(k) && okKey(k));
    const nQ = () => st.items.length;
    function render(status = '') {
      const G = groupsOf(st.exam, st.sub), allOn = G.every(([l]) => st.lessons.has(l));
      host.innerHTML = `<div class="sg-panel">
        <div class="sg-row">
          <label class="sg-lab">परीक्षा<br><select class="admin-select" id="sg-exam">${EXAMS.map(e => `<option value="${e.id}"${e.id === st.exam ? ' selected' : ''}>${esc(e.name)}</option>`).join('')}</select></label>
          <div><p class="sg-lab">विषय</p><div class="sg-chips">${subjects(st.exam).map(s => `<button type="button" class="sg-chip" aria-pressed="${s === st.sub}" data-sg-sub="${esc(s)}">${esc(s)}</button>`).join('')}</div></div>
        </div>
        <div><p class="sg-lab">प्रकरणे (${G.filter(([l]) => st.lessons.has(l)).length}/${G.length})</p><div class="sg-chips">
          <button type="button" class="sg-chip" aria-pressed="${allOn}" data-sg-all="1">सर्व प्रकरणे</button>
          ${G.map(([l]) => `<button type="button" class="sg-chip" aria-pressed="${st.lessons.has(l)}" data-sg-lesson="${esc(l)}">${esc(l)}</button>`).join('')}</div></div>
        <div><p class="sg-lab">प्रश्नांचे प्रकार (निवडलेल्या प्रकरणांतील; 🖼 = आकृती)</p><div class="sg-chips">
          ${G.filter(([l]) => st.lessons.has(l)).flatMap(([, ks]) => ks).filter(okKey).map(k => `<button type="button" class="sg-chip sm" aria-pressed="${st.types.has(k)}" data-sg-type="${k}">${esc(typeName(k))}${isFig(k) || /^आकृती/.test(typeName(k)) || ['picto', 'venn', 'matrix', 'clock'].includes(k) ? ' 🖼' : ''}</button>`).join('')}</div></div>
        <div class="sg-row">
          <label class="sg-lab">पातळी<br><select class="admin-select" id="sg-level">${[...LVN, 'मिश्र (paper सारखी)'].map((x, i) => `<option value="${i}"${i === st.level ? ' selected' : ''}>${x}</option>`).join('')}</select></label>
          <label class="sg-lab">माध्यम<br><select class="admin-select" id="sg-lang">${[['mr', 'मराठी (अंक 1 2 3)'], ['mrd', 'मराठी (अंक १ २ ३)'], ['en', 'English'], ['semi', 'सेमी इंग्रजी (गणित English + मराठी)']].map(([v, n]) => `<option value="${v}"${v === st.lang ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
          <label class="sg-lab">प्रश्न<br><select class="admin-select" id="sg-count">${[5, 10, 20, 25, 50].map(x => `<option${x === st.count ? ' selected' : ''}>${x}</option>`).join('')}</select></label>
          <button type="button" class="admin-btn-primary" id="sg-go">🎲 तयार करा</button>
          <button type="button" class="admin-btn-secondary" id="sg-paper" title="निवडलेल्या प्रकारांतून, 2020–2024 च्या papers मध्ये जितक्या वेळा आले त्या प्रमाणात">📄 Paper सारखे ${S.PAPER_N?.[st.sub] || 50}</button>
          ${window.ENGINE_TEST_VIEW && window.ENGINE ? '<button type="button" class="admin-btn-secondary" id="sg-dtests" title="Digital Teacher: प्रत्येक धड्याच्या Test 1–4 (सगळ्यांसाठी सारख्या) — पाहणे + शिक्षकांना दाखवा चालू / बंद">📝 Test 1–4</button>' : ''}
          ${window.SCHSTOCK && /^(मराठी|English)$/.test(st.sub) ? '<button type="button" class="admin-btn-secondary" id="sg-stock" title="AI कडून किंवा स्वतः शब्द / उतारे आणून साठा वाढवा — आधीचे आपोआप वगळले जातात">📚 साठा वाढवा</button>' : ''}
          ${nQ() ? `<button type="button" class="admin-btn-secondary" id="sg-addall">+ सगळे जोडा (${nQ()})</button>` : ''}
        </div>
        <p class="sg-status" id="sg-status">${status || (nQ() ? 'बरोबर उत्तर हिरव्या चौकटीत, खाली उकल. "+ जोडा" केल्यावर प्रश्न चालू Section मध्ये आणि प्रश्न-बँकेत जातात; उकल student ला 💡 मध्ये दिसते.' : 'प्रकरणे, पातळी आणि संख्या निवडून "🎲 तयार करा". उत्तर code मोजतं (AI नाही), दर वेळी नवे आकडे.')}</p>
        <div class="sg-list">${st.items.map(_cardHTML).join('')}</div></div>`;
    }
    async function add(items) {
      if (st.busy || !items.length) return;
      st.busy = true;
      host.querySelectorAll('button,select').forEach(b => { b.disabled = true; });
      const stat = host.querySelector('#sg-status');
      try {
        await opts.onAdd(items, { exam: st.exam }, (stage, a, b) => { if (stat) stat.textContent = stage === 'draw' ? `⏳ आकृत्या तयार होत आहेत… ${a}/${b}` : stage === 'upload' ? `⏳ चित्रं upload होत आहेत… ${a}/${b}` : '⏳ प्रश्न save होत आहेत…'; });
        st.items = st.items.filter(it => !items.includes(it));
        render(`✅ ${items.length} प्रश्न जोडले.`);
      } catch (err) {
        render(`⚠️ जोडता आले नाहीत: ${err?.message || err}. Internet तपासून पुन्हा "+ जोडा" करा.`);
      } finally { st.busy = false; }
    }
    const readSel = () => { st.level = +host.querySelector('#sg-level').value; st.count = +host.querySelector('#sg-count').value; };
    function run(total, weighted) {
      const keys = selKeys();
      if (!keys.length) { render('⚠️ किमान एक प्रकार निवडा.'); return; }
      st.items = generate(st.exam, st.sub, keys, total, st.level, weighted, st.lang);
      render(st.items.length < total ? `${st.items.length} प्रश्न तयार झाले (काही प्रकारांत एवढेच वेगळे प्रश्न बनतात).` : '');
    }
    host.addEventListener('click', e => {
      if (st.busy) return;
      const t = e.target.closest('button'); if (!t || !host.contains(t)) return;
      const d = t.dataset;
      if (d.sgSub) { if (d.sgSub !== st.sub) { st.sub = d.sgSub; st.items = []; selectAll(); render(); } return; }
      if (d.sgAll) { const G = groupsOf(st.exam, st.sub); if (G.every(([l]) => st.lessons.has(l))) { st.lessons = new Set([G[0][0]]); st.types = new Set(G[0][1].filter(okKey)); } else selectAll(); render(); return; }
      if (d.sgLesson) {
        const l = d.sgLesson, ks = groupsOf(st.exam, st.sub).find(x => x[0] === l)[1].filter(okKey);
        if (st.lessons.has(l)) { if (st.lessons.size > 1) { st.lessons.delete(l); ks.forEach(k => st.types.delete(k)); } }
        else { st.lessons.add(l); ks.forEach(k => st.types.add(k)); }
        render(); return;
      }
      if (d.sgType) { const k = d.sgType; if (st.types.has(k)) { if (selKeys().length > 1) st.types.delete(k); } else st.types.add(k); t.setAttribute('aria-pressed', st.types.has(k)); return; }
      if (t.id === 'sg-go') { readSel(); run(st.count, false); return; }
      if (t.id === 'sg-stock') { window.SCHSTOCK.open({ sub: st.sub, exam: st.exam }); return; }
      if (t.id === 'sg-dtests') { window.ENGINE_TEST_VIEW.open({ engine: async () => window.ENGINE, admin: true }); return; }
      if (t.id === 'sg-paper') { readSel(); run(S.PAPER_N?.[st.sub] || 50, true); return; }
      if (t.id === 'sg-addall') { add(st.items.slice()); return; }
      if (d.sgAdd) { const it = st.items[+d.sgAdd]; add(it.grp ? st.items.filter(x => x.grp === it.grp) : [it]); return; }   // a figure's 2 questions go together
      if (d.sgRe) {
        const i = +d.sgRe, old = st.items[i], to = ansIdx(old), R = S.tools(Math.floor(Math.random() * 1e9));
        for (let k = 0; k < 20; k++) {
          const nx = withL(st.lang, () => makeOne(st.exam, st.sub, old.key, old.L, R));
          if (nx && old.grp && nx.next) {   // 📐 a new figure → all of its questions change (same places, same answer letters)
            const pos = st.items.map((x, n) => [x, n]).filter(([x]) => x.grp === old.grp).sort((a, b) => a[0].part - b[0].part).map(([, n]) => n);
            const fresh = []; pushChain(fresh, nx);
            if (fresh.length !== pos.length) continue;
            pos.forEach((n, k) => { moveAnswer(fresh[k], ansIdx(st.items[n])); st.items[n] = fresh[k]; });
            break;
          }
          if (nx && nx.next) continue;
          if (nx && !(nx.src === 'sch' && st.items.some(x => x.src === 'sch' && x.q.q === nx.q.q && x.q.fig === nx.q.fig))) { moveAnswer(nx, to); st.items[i] = nx; break; }
        }
        render();
      }
    });
    host.addEventListener('change', e => {
      if (e.target.id === 'sg-level') st.level = +e.target.value;
      if (e.target.id === 'sg-count') st.count = +e.target.value;
      if (e.target.id === 'sg-lang') { st.lang = e.target.value; st.items = []; selectAll(); render(st.lang === 'en' && !selKeys().length ? '⚠️ या विषयाचे English प्रश्न अजून तयार नाहीत (आकृती / नवे प्रकार तयार आहेत).' : ''); }
      if (e.target.id === 'sg-exam') { st.exam = e.target.value; st.sub = subjects(st.exam)[0]; st.items = []; selectAll(); render(); }
    });
    render();
  }
  return { EXAMS, GROUPS: S.GROUPS, generate, plan, balanceAnswers, explText, devAny, svgToPng, toBankQuestions, mountPanel };
})();
window.SCHGEN = SCHGEN;
