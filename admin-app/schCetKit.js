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
  // a fact bank: rows [question, right, [wrong…], why]. Besides the plain question, rows that read as a sentence
  // ("Glucose is" + "an aldohexose") make the paper's statement forms: "Which statement is correct / NOT correct?"
  // with true and false sentences from different rows — many different questions from one checked bank.
  const sent = (q, x) => `${q.replace(/[:\s]+$/, '')} ${x}`.replace(/\s+/g, ' ').trim().replace(/[^.?!]$/, m => m + '.');
  const bank = rows => (R, L) => {
    const st = rows.filter(r => !/\?\s*$/.test(r[0]) && !/^Which\b/i.test(r[0]));
    const f = R.r();
    if (st.length >= 5 && f < 0.5) {   // three numbered statements, true or false: "Which of these is / are correct?"
      const rs = R.shuffle(st.slice()).slice(0, 3); let tv = rs.map(() => R.r() < 0.55); if (!tv.some(Boolean)) tv[R.ri(0, 2)] = true;
      const txt = rs.map((r, i) => (tv[i] ? sent(r[0], r[1]) : sent(r[0], R.pick(r[2]))));
      const N = ['I', 'II', 'III'], lab = set => { const t = N.filter((_, i) => set[i]); return t.length === 3 ? 'I, II and III' : t.length === 2 ? `${t[0]} and ${t[1]}` : `${t[0]} only`; };
      const all = []; for (let m = 1; m < 8; m++) all.push([m & 1, m & 2, m & 4].map(Boolean));
      const right = lab(tv), wrong = R.shuffle(all.map(lab).filter(x => x !== right));
      return q4(R, `Which of these statements is / are correct?\n(I) ${txt[0]}\n(II) ${txt[1]}\n(III) ${txt[2]}`, right, wrong,
        rs.map((r, i) => `(${N[i]}) ${tv[i] ? 'Correct' : 'Wrong — ' + sent(r[0], r[1])}${tv[i] ? ' — ' + r[3] : ''}`));
    }
    const [q, a, w, s] = R.pick(rows); return q4(R, q, a, w, [s]);
  };
  S.CETKIT = { OPT, sup, fmt, u, q4, qn, pick, K, TEACH, kind, G, bank };
})(this);
