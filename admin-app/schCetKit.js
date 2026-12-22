/* ════════════════════════════════════════
   schCetKit.js — MHT-CET (schCet*.js) shared kit: number format, the 4-option makers, the kind / teacher registry.
   Loads first of the MHT-CET files; schCetPhy.js, schCetChe.js, schCetMat.js add kinds; schCet.js builds the lessons.
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const S = root.SCH; if (!S || !S.T || !S.GROUPS) return;
  const OPT = ['A', 'B', 'C', 'D'];
  /* ── helpers ── */
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const sup = n => String(n).split('').map(c => SUP[c] || c).join('');
  // a number as the paper writes it: 3 significant figures, × 10ⁿ outside 0.01 … 99999
  const fmt = (x, sf = 3) => {
    if (!isFinite(x)) return '∞'; if (Math.abs(x) < 1e-12) return '0';
    x = +x.toPrecision(sf); const a = Math.abs(x);
    if (a >= 0.01 && a < 1e5) return String(+x.toPrecision(sf)).replace('-', '−');
    const e = Math.floor(Math.log10(a)), m = +(x / 10 ** e).toPrecision(sf);
    return m === 1 ? `10${sup(e)}` : `${m} × 10${sup(e)}`;
  };
  const u = (x, unit, sf) => `${fmt(x, sf)}${unit ? ' ' + unit : ''}`;
  // one question: right answer a + wrong ones (slips first) → 4 options; null if fewer than 3 distinct wrong options
  function q4(R, q, a, wrong, steps, o = {}) {
    a = String(a);
    if (o.keep) { const i = o.keep.map(String).indexOf(a); if (i < 0 || new Set(o.keep.map(String)).size !== 4) return null;
      return { q, fig: o.fig || '', sfig: o.sfig || '', keepOrder: true, options: { A: o.keep[0], B: o.keep[1], C: o.keep[2], D: o.keep[3] }, answer: OPT[i], steps }; }
    const ws = []; for (const w of wrong.map(String)) if (w && w !== a && !ws.includes(w) && !/NaN|undefined|∞/.test(w)) ws.push(w);
    if (ws.length < 3) return null;
    const opts = R.shuffle([a, ...ws.slice(0, 3)]);
    return { q, fig: o.fig || '', sfig: o.sfig || '', options: { A: opts[0], B: opts[1], C: opts[2], D: opts[3] }, answer: OPT[opts.indexOf(a)], steps };
  }
  // numeric question: value v with unit; slips = other values (computed from real mistakes); extra fillers ×2, ÷2, ×10
  function qn(R, q, v, unit, slips, steps, o = {}) {
    const f = x => u(x, unit, o.sf), a = f(v), w = slips.filter(x => isFinite(x) && x > 0 === v > 0 || o.anySign).map(f);
    for (const k of [2, 0.5, 10, 4, 0.1]) w.push(f(v * k));
    return q4(R, q, a, w, steps, o);
  }
  const pick = (R, a) => R.pick(a);
  const K = {}, TEACH = {};
  // add a kind: key, name, gen(R, L), teacher { idea, easy, trap, tip }
  const kind = (key, name, gen, t, w = 2) => { K[key] = { name, gen, w }; if (t) TEACH[key] = () => ({ idea: t.idea, steps: undefined, easy: t.easy, trap: t.trap, tip: t.tip }); };
  const G = 'g = 10 m/s²';
  S.CETKIT = { OPT, sup, fmt, u, q4, qn, pick, K, TEACH, kind, G };
})(this);
