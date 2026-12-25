// schNmmsEn5.js — 8वी NMMS in English, group 5 (गणित 9-17): the English of the own calculation kinds of schNmms.js.
// Kinds: n8m_disc n8m_comm n8m_polyDiv n8m_mean n8m_pctBar n8m_consec n8m_eqFrac n8m_congTest n8m_congCorr n8m_ciCalc n8m_ciPop n8m_ring n8m_trap n8m_euler n8m_vol n8m_chord n8m_wheel n8m_arc
// Each kind: copy its gen from schNmms.js, change ONLY the words. Same R calls in the same order, same numbers, same wrong options
// (so the semi child sees the same question in both languages). Check: node "E:/NMMS PAPERS/notes_src/_tools/engate.cjs" --kinds <key>…
(function (root) {
  'use strict';
  const S = root.SCH, K = S && S.N8K; if (!K) return;
  const { opt4, nf, pickW, EL, conf, valOf, ig, hm, SFNT, r1, svg, tx, INK, ln, dot, withFig, gcd, fr, sg, lin, FG, PAR, ACUTE, AZ, CODE4, OPT, en } = K;

  const HL = 'fill="#b45309" font-weight="700"', RS = x => `₹ ${Number(x).toLocaleString('en-IN')}`, IN = x => Number(x).toLocaleString('en-IN');
  // the figures of schNmms.js (FG) with their few words in English; the box gets a little room on the left for "h = 100"
  const TST = { 'बाबाबा': 'SSS', 'बाकोबा': 'SAS', 'कोबाको': 'ASA', 'कोकोबा': 'AAS', 'कर्णभुजा': 'Hypotenuse-side', 'कोकोको': 'AAA' };
  const WD = [['सारख्या खुणा = एकरूप भाग', 'Same marks = equal parts'], ['(सारखा रंग = संगत)', '(same colour = match)'], ['विशालकंस AXB', 'Major arc AXB'], ['एका फेऱ्यात किती अंतर?', 'How far in one turn?'], ['1 फेरा', '1 turn'], ['लांबी ', 'l = '], ['रुंदी ', 'b = '], ['उंची ', 'h = '], [' घसेमी', ' cubic cm'], [' लीटर', ' litres'], [' सेमी', ' cm'], ...Object.entries(TST)];
  const ef = s => WD.reduce((t, [m, e]) => t.split(m).join(e), String(s)), wide = s => ef(s).replace('viewBox="0 0 300 200"', 'viewBox="-20 0 320 200"').replace('width="300"', 'width="320"');

  /* Discount and commission */
  en('n8m_disc', { teach: {
    idea: 'Discount is always on the marked price. Selling price = marked price × (100 − discount %) / 100. The other way: marked price = selling price × 100 / (100 − discount %).',
    easy: 'A discount of 7 % means an article marked 100 rupees is sold for 93 rupees. So marked price = selling price ÷ 0.93.',
    trap: 'Do not take the discount % of the selling price and add it. The discount is a part of the marked price (3,813 + 7 % ≠ 4,100).',
    tip: 'Check: take the discount away from the marked price. Do you get the given selling price?' }, gen: R => {
    const p = R.pick([5, 8, 10, 12, 15, 20, 25, 7, 4]), mp = R.pick([400, 500, 800, 1200, 1500, 2000, 2500, 4000, 4100, 1700, 3600]), d = mp * p / 100, sp = mp - d, t = R.pick(['mp', 'mp', 'sp', 'pc']);
    if (!Number.isInteger(d)) return null;
    const I = RS;
    if (t === 'mp') return opt4(R, `After a discount of ${p} %, an article is sold for ${I(sp)}. What is its marked price?`, I(mp), [I(Math.round(sp * (100 + p) / 100)), I(sp + p * 10), I(Math.round(sp * (100 - p) / 100)), I(mp + d)].filter(w => w !== I(mp)),
      [`A discount of ${p} % means an article marked ₹ 100 is sold for ₹ ${100 - p}`, `So marked price = selling price × 100 ÷ ${100 - p}`, `${sp} × 100 ÷ ${100 - p} = ${mp}`, `Check: ${p} % of ${mp} = ${d}; ${mp} − ${d} = ${sp} ✓`]);
    if (t === 'sp') return opt4(R, `The marked price of an article is ${I(mp)} and the shopkeeper gives a discount of ${p} %. For how many rupees will the customer get it?`, I(sp), [I(mp + d), I(d), I(mp - p), I(mp - 2 * d)],
      [`Discount = ${mp} × ${p} ÷ 100 = ${d}`, `Selling price = marked price − discount = ${mp} − ${d} = ${sp}`]);
    return opt4(R, `An article with a marked price of ${I(mp)} was sold for ${I(sp)}. What per cent discount was given?`, `${p} %`, [`${nf(d / sp * 100)} %`, `${nf(d / 10)} %`, `${100 - p} %`, `${p + 5} %`],
      [`Discount = ${mp} − ${sp} = ${d}`, 'Discount % is always on the marked price: discount ÷ marked price × 100', `${d} ÷ ${mp} × 100 = ${p} %`]);
  } });
  en('n8m_comm', { teach: {
    idea: 'Commission: the payment an agent gets for selling (or buying) goods, at a fixed per cent of their price. Rebate: a discount on the marked price under a special scheme.',
    easy: 'Commission = amount of the deal × rate ÷ 100. The owner gets the amount of the deal − commission.',
    trap: 'The commission goes to the agent, so do not add it to the amount of the owner. Apply the rate to the selling price.',
    tip: 'If the commission and the rate are given, then sale = commission × 100 ÷ rate.' }, gen: R => {
    const r = R.pick([2, 2.5, 3, 4, 5, 6, 8, 10]), v = R.pick([20000, 40000, 50000, 80000, 120000, 250000, 300000, 600000]), c = v * r / 100, t = R.pick(['c', 'own', 'v', 'reb']);
    const I = RS;
    if (t === 'c') return opt4(R, `An agent sold goods worth ${I(v)}. He gets commission at the rate of ${r} %. How much is his commission?`, I(c), [I(c * 10), I(c / 10), I(v - c), I(r * 100)],
      ['Commission = selling price × rate ÷ 100', `${v} × ${r} ÷ 100 = ${c}`]);
    if (t === 'own') return opt4(R, `A farmer sold farm produce worth ${I(v)} through an agent. The rate of commission is ${r} %. How much money did the farmer get?`, I(v - c), [I(v + c), I(c), I(v - r * 100), I(v - 2 * c)],
      [`Commission = ${v} × ${r} ÷ 100 = ${c}`, `The commission goes to the agent, so the farmer gets ${v} − ${c} = ${v - c}`]);
    if (t === 'v') return opt4(R, `An agent got a commission of ${I(c)} at the rate of ${r} %. Goods worth how many rupees did he sell?`, I(v), [I(c * r), I(c * 10), I(v / 10), I(v + c)],
      [`Commission = sale × ${r} ÷ 100, so sale = commission × 100 ÷ ${r}`, `${c} × 100 ÷ ${r} = ${v}`]);
    const mp = R.pick([400, 600, 800, 1200, 1500, 2000]), rb = R.pick([5, 10, 15, 20]), rbA = mp * rb / 100, n = R.pick([2, 3, 4]);
    return opt4(R, `A Khadi store gives a rebate of ${rb} % on the marked price under a special scheme. How many rupees must be paid for ${n} kurtas with a marked price of ${I(mp)} each?`, I((mp - rbA) * n), [I(mp * n - rbA), I((mp + rbA) * n), I(rbA * n), I(mp * n)],
      [`Rebate on one kurta = ${mp} × ${rb} ÷ 100 = ${rbA}`, `Price of one kurta = ${mp} − ${rbA} = ${mp - rbA}`, `${n} kurtas = ${mp - rbA} × ${n} = ${(mp - rbA) * n}`]);
  } });

  /* Division of polynomials */
  en('n8m_polyDiv', { teach: {
    idea: 'Dividend = divisor × quotient + remainder. For (x² + bx + c) ÷ (x − a) the first term is x² ÷ x = x. Then multiply, subtract and go on. (a³ − b³) ÷ (a − b) = a² + ab + b².',
    easy: 'The remainder on dividing by (x − a) is the value of the polynomial at x = a. So you can check the remainder without dividing.',
    trap: 'Change the sign of every term when you subtract. In x³ − 27 the terms of x² and x are 0; do not forget them.',
    tip: 'Check the answer: divisor × quotient + remainder = dividend.' }, gen: R => {
    const t = R.pick(['cube', 'quad', 'rem']);
    if (t === 'cube') { const a = R.pick([2, 3, 4, 5]), c = a ** 3, minus = R.pick([1, 0]);
      const ans = minus ? `x² + ${a}x + ${a * a}` : `x² − ${a}x + ${a * a}`;
      return opt4(R, `(x³ ${minus ? '−' : '+'} ${c}) ÷ (x ${minus ? '−' : '+'} ${a}) = ?`, ans, [minus ? `x² − ${a}x + ${a * a}` : `x² + ${a}x + ${a * a}`, `x² ${minus ? '+' : '−'} ${2 * a}x + ${a * a}`, `x² + ${a * a}`, `x² ${minus ? '+' : '−'} ${a}x − ${a * a}`],
        [`x³ ${minus ? '−' : '+'} ${c} = x³ ${minus ? '−' : '+'} ${a}³, which is of the form a³ ${minus ? '−' : '+'} b³`, minus ? 'a³ − b³ = (a − b)(a² + ab + b²)' : 'a³ + b³ = (a + b)(a² − ab + b²)', `So quotient = ${ans}, remainder 0`]); }
    const a = R.pick([1, 2, 3, 4, -1, -2, -3]), b = R.pick([-3, -2, -1, 1, 2, 3, 4, 5]), q0 = b + a, rem = R.pick([0, 1, 2, 3, 5, -2]), c = rem - a * q0;
    const div = `x${sg(-a)}`, dvd = `x²${b === 1 ? ' + x' : b === -1 ? ' − x' : `${sg(b)}x`}${c ? sg(c) : ''}`, quo = `x${q0 ? sg(q0) : ''}`;
    if (!b || !q0) return null;
    if (t === 'quad') return opt4(R, `What is the quotient of (${dvd}) ÷ (${div})?`, quo, [`x${sg(b - a) === ' + 0' ? '' : sg(b - a)}`, `x${sg(-q0) === ' + 0' ? '' : sg(-q0)}`, `x${sg(b) }`, `x${sg(q0 + 1)}`].filter(w => !/[+−] 0$/.test(w)),
      [`First term: x² ÷ x = x; x × (${div}) = x²${Math.abs(a) === 1 ? (a > 0 ? ' − ' : ' + ') : sg(-a)}x; after subtracting, ${q0 === 1 ? '' : q0 === -1 ? '−' : q0}x${c ? sg(c) : ''} is left`, `Next term: ${q0}x ÷ x = ${q0}; ${q0} × (${div}) = ${q0}x${sg(-a * q0)}; after subtracting, the remainder is ${rem}`, `Quotient = ${quo}, remainder = ${rem}`]);
    const pv = a * a + b * a + c;
    return opt4(R, `What is the remainder when (${dvd}) is divided by (${div})?`, `${sg(pv, 1)}`, [`${sg(a * a - b * a + c, 1)}`, `${sg(c, 1)}`, `${sg(pv + 2 * a, 1)}`, `${sg(-pv, 1)}`, `${sg(pv + 1, 1)}`],
      [`Remainder on dividing by (x − a) = value of the polynomial at x = a; here x${sg(-a)} = 0 means x = ${sg(a, 1)}`, `(${sg(a, 1)})²${b === 1 ? ' + ' : b === -1 ? ' − ' : sg(b) + ' × '}(${sg(a, 1)})${c ? sg(c) : ''} = ${a * a}${sg(b * a)}${c ? sg(c) : ''} = ${sg(pv, 1)}`, `Remainder = ${sg(pv, 1)}`]);
  } });

  /* Statistics */
  en('n8m_mean', { teach: {
    idea: 'In a frequency table, mean = (sum of each score × its frequency) ÷ (total frequency) = Σfᵢxᵢ ÷ Σfᵢ.',
    easy: 'First make the fx column. Then find two sums, Σfx and Σf, and divide once.',
    trap: 'Do not do sum of the scores ÷ number of rows. Every score must be multiplied by its frequency.',
    tip: 'The mean always lies between the smallest and the greatest score. Check the options at once.' }, gen: R => {
    for (let k = 0; k < 20; k++) {
      const xs = R.shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 4).sort((a, b) => a - b), fs = xs.map(() => R.pick([1, 2, 3, 4, 5, 6])), N = fs.reduce((a, b) => a + b, 0), S2 = xs.reduce((a, x, i) => a + x * fs[i], 0);
      if (S2 % N && (S2 * 10) % N) continue; const m = S2 / N, plain = xs.reduce((a, b) => a + b, 0) / 4;
      const tbl = xs.map((x, i) => `${x} marks: ${fs[i]} student${fs[i] > 1 ? 's' : ''}`).join('; ');
      return opt4(R, `Marks obtained in a test: ${tbl}. What is the mean of the marks?`, nf(m), [nf(plain), nf(S2 / 4), nf(N / 4), nf(m + 1), nf(S2)].filter(w => w !== nf(m)),
        ['Mean = Σfx ÷ Σf', `fx: ${xs.map((x, i) => `${x} × ${fs[i]} = ${x * fs[i]}`).join(', ')}`, `Σfx = ${S2}, Σf = ${N}`, `Mean = ${S2} ÷ ${N} = ${nf(m)}`]);
    }
    return null;
  } });
  en('n8m_pctBar', { teach: {
    idea: 'In a percentage bar graph every bar is taken as 100 %. Each part = (number in that part ÷ total) × 100.',
    easy: 'If the total is 50, do × 2. If it is 25, do × 4. If it is 20, do × 5. You get the per cent at once.',
    trap: 'Do not divide one part by the other part. Always divide by the total.',
    tip: 'The per cents of the two parts must add up to 100 %.' }, gen: R => {
    const tot = R.pick([20, 25, 40, 50, 80, 200, 400, 500]), pc = R.pick([20, 25, 30, 35, 40, 45, 55, 60, 65, 75, 80]), a = tot * pc / 100;
    if (!Number.isInteger(a)) return null;
    const cls = tot > 80 ? 'In a school' : `In ${R.pick(['Std 8 A', 'Std 8 B'])}`;
    return opt4(R, `${cls} there are ${a} boys and ${tot - a} girls. What per cent should be shown for the boys in a percentage bar graph?`, `${pc} %`, [`${100 - pc} %`, `${nf(a / (tot - a) * 100)} %`, `${a} %`, `${nf(pc / 2)} %`].filter(w => w !== `${pc} %`),
      [`Total = ${a} + ${tot - a} = ${tot}`, `Per cent of boys = ${a} ÷ ${tot} × 100 = ${pc} %`, `Girls = 100 − ${pc} = ${100 - pc} %; together 100 % ✓`]);
  } });

  /* Equations in one variable */
  en('n8m_consec', { teach: {
    idea: 'Consecutive even (or odd) numbers: x, x + 2, x + 4, x + 6 … The gap is always two. Use the sum to write an equation and find x.',
    easy: 'Quick: sum ÷ how many numbers = the middle value (average). For 4 numbers it is the average of the middle two; then go ±1, ±3.',
    trap: 'Do not take x + 1 for consecutive even numbers; the gap is 2. See which number is asked, the smallest or the greatest.',
    tip: 'Check two things: are the numbers even (or odd) as asked, and is their sum right?' }, gen: R => {
    const n = R.pick([3, 4, 5]), even = R.pick([1, 0]), x = R.pick(even ? [12, 24, 36, 48, 62, 84, 112, 128] : [11, 17, 23, 35, 41, 57, 73, 99]), ns = Array.from({ length: n }, (_, i) => x + 2 * i), S2 = ns.reduce((a, b) => a + b, 0), big = R.pick([1, 0]), a = big ? ns[n - 1] : x;
    const terms = ns.map((_, i) => (i ? `x + ${2 * i}` : 'x')).join(', ');
    return opt4(R, `The sum of ${n} consecutive ${even ? 'even' : 'odd'} numbers is ${S2}. Which is the ${big ? 'greatest' : 'smallest'} of them?`, `${a}`, [`${big ? x : ns[n - 1]}`, `${big ? a - 1 : x + 1}`, `${nf(S2 / n)}`, `${big ? a + 2 : x - 2}`, `${ns[1]}`].filter(w => w !== `${a}`),
      [`Numbers: ${terms}`, `Sum: ${n}x + ${ns.reduce((s, v) => s + v - x, 0)} = ${S2}`, `${n}x = ${S2 - ns.reduce((s, v) => s + v - x, 0)} → x = ${x}`, `The numbers are ${ns.join(', ')}; the ${big ? 'greatest' : 'smallest'} = ${a}`]);
  } });
  en('n8m_eqFrac', { teach: {
    idea: 'If an equation has fractions, multiply both sides by the LCM of the denominators. The fractions go away. Then bring the variable to one side and the numbers to the other.',
    easy: 'x/2 + 5 = 12 → first subtract 5: x/2 = 7 → then × 2: x = 14 (solve in the reverse order).',
    trap: 'Change the sign when a term changes sides (+5 → −5). Multiply both sides by the same number, not just one term.',
    tip: 'Put your x in the first equation and see whether left side = right side.' }, gen: R => {
    const t = R.pick(['half', 'two']);
    if (t === 'half') { const d = R.pick([2, 3, 4, 5]), x = d * R.pick([2, 3, 4, 5, 6, 7, 8, 9]), b = R.pick([3, 4, 5, 6, 7, 9]), c = x / d + b;
      return opt4(R, `If x/${d} + ${b} = ${c}, then x = ?`, `${x}`, [`${(c - b) / d === Math.round((c - b) / d) ? nf((c - b) / d) : c * d}`, `${(c + b) * d}`, `${c * d - b}`, `${x + d}`].filter(w => w !== `${x}`),
        [`Take ${b} to the other side (+ → −): x/${d} = ${c} − ${b} = ${c - b}`, `Multiply both sides by ${d}: x = ${c - b} × ${d} = ${x}`, `Check: ${x} ÷ ${d} + ${b} = ${c} ✓`]); }
    const p = R.pick([2, 3]), q = R.pick([3, 4, 5, 6].filter(v => v !== p && gcd(v, p) === 1)), L = p * q, x = L * R.pick([1, 2, 3]), c = x / p + x / q;
    return opt4(R, `If x/${p} + x/${q} = ${c}, then x = ?`, `${x}`, [`${nf(c * (p + q) / 2)}`, `${c * L}`, `${nf(c / (p + q) * L)}`, `${x + L}`].filter(w => w !== `${x}`),
      [`The LCM of the denominators ${p} and ${q} is ${L}; multiply both sides by ${L}`, `${L / p}x + ${L / q}x = ${c * L}`, `${L / p + L / q}x = ${c * L} → x = ${x}`, `Check: ${x}/${p} + ${x}/${q} = ${x / p} + ${x / q} = ${c} ✓`]);
  } });

  /* Congruence of triangles: names of the tests as in the book (SSS, SAS, ASA, AAS, Hypotenuse-side) */
  en('n8m_congTest', { teach: {
    idea: 'Read in order which three corresponding parts are given congruent. Three sides = SSS. Two sides and the included angle = SAS. Two angles and the included side = ASA. Two angles and a side not included = AAS. In right angled triangles, the hypotenuse and one side = Hypotenuse-side.',
    easy: 'See whether the angle is between the two sides; if yes, it is SAS. If the side is between the two angles, it is ASA.',
    trap: 'AAA (three angles) and SSA (an angle that is not included) are not tests. They do not prove congruence.',
    tip: 'Count a common side (one that is in both triangles) as one "side".' }, gen: R => {
    const T = [['AB = PQ, BC = QR, CA = RP', 'बाबाबा', 'All three corresponding sides are congruent'], ['AB = PQ, ∠B = ∠Q, BC = QR', 'बाकोबा', '∠B is between the two sides AB and BC (included angle)'],
      ['∠B = ∠Q, BC = QR, ∠C = ∠R', 'कोबाको', 'Side BC is between ∠B and ∠C (included side)'], ['∠A = ∠P, ∠B = ∠Q, BC = QR', 'कोकोबा', 'BC is not between ∠A and ∠B: two angles and a side not included'],
      ['∠B = ∠Q = 90°, hypotenuse AC = hypotenuse PR, AB = PQ', 'कर्णभुजा', 'Right angled triangles, the hypotenuse and one side are congruent']];
    const [g, a, w] = R.pick(T), A = TST[a];
    return withFig(opt4(R, `In ΔABC and ΔPQR, ${g}. By which test are they congruent?`, A, Object.keys(TST).filter(x => x !== a).map(x => TST[x]),
      [`Given parts: ${g}`, w, `So it is the ${A} test`]), ef(FG.cong(a)), ef(FG.cong(a, 1)));
  } });
  en('n8m_congCorr', { teach: {
    idea: 'When we write ΔPQR ≅ ΔUST, the order of the letters shows the matching: P ↔ U, Q ↔ S, R ↔ T. So side PQ ↔ US, QR ↔ ST, PR ↔ UT and ∠Q ↔ ∠S.',
    easy: 'Write the two names one below the other (P Q R / U S T) and join the letters in the same place.',
    trap: 'Letters may be anywhere in the figure. The matching comes from the order in the statement, not from alphabetical order.',
    tip: 'Two letters for a side, the middle letter for an angle; change them in the same order.' }, gen: R => {
    const N1 = R.pick([['P', 'Q', 'R'], ['A', 'B', 'C'], ['L', 'M', 'N'], ['X', 'Y', 'Z']]), N2 = R.pick([['U', 'S', 'T'], ['D', 'E', 'F'], ['K', 'J', 'H'], ['G', 'H', 'I']].filter(n => !n.some(c => N1.includes(c))));
    const side = R.pick([1, 1, 0]);
    if (side) { const [i, j] = R.pick([[0, 1], [1, 2], [0, 2]]), a = N2[i] + N2[j], w = [[0, 1], [1, 2], [0, 2]].filter(p => p.join() !== [i, j].join()).map(([x, y]) => N2[x] + N2[y]).concat([N2[j] + N2[i] === a ? '' : N2[i] + N2[(j + 1) % 3]]);
      return withFig(opt4(R, `If Δ${N1.join('')} ≅ Δ${N2.join('')}, which side corresponds to side ${N1[i]}${N1[j]}?`, a, [...new Set(w.filter(x => x && x !== a && x.split('').reverse().join('') !== a))].concat([`${N1[j]}${N1[i]}`]),
        [`Matching in order: ${N1.map((c, k) => `${c} ↔ ${N2[k]}`).join(', ')}`, `${N1[i]} ↔ ${N2[i]} and ${N1[j]} ↔ ${N2[j]}`, `So ${N1[i]}${N1[j]} ↔ ${a}`]), '', ef(FG.corr(N1, N2))); }
    const k = R.pick([0, 1, 2]), a = `∠${N2[k]}`;
    return withFig(opt4(R, `If Δ${N1.join('')} ≅ Δ${N2.join('')}, which angle corresponds to ∠${N1[k]}?`, a, N2.filter((_, x) => x !== k).map(c => `∠${c}`).concat([`∠${N1[(k + 1) % 3]}`]),
      [`Matching in order: ${N1.map((c, x) => `${c} ↔ ${N2[x]}`).join(', ')}`, `${N1[k]} is in place ${k + 1}, so ${N2[k]} corresponds to it`, `∠${N1[k]} ≅ ${a}`]), '', ef(FG.corr(N1, N2)));
  } });

  /* Compound interest */
  en('n8m_ciCalc', { teach: {
    idea: 'Amount A = P × (1 + R/100)ⁿ; compound interest = A − P. Every year the interest is on the amount of the year before. So it is more than simple interest.',
    easy: 'At 10 % the multiplier is 1.1: 2 years → 1.21, 3 years → 1.331. At 5 % → 1.05, 1.1025.',
    trap: 'See whether the amount or the interest is asked. Do not use P × R × N / 100; that is simple interest.',
    tip: 'If A ÷ P = 1.21, it is 2 years at 10 %. If it is 1.331, it is 3 years. The multiplier tells you the years.' }, gen: R => {
    const t = R.pick(['A', 'CI', 'n', 'next']), I = RS, yr = k => `${k} ${k === 1 ? 'year' : 'years'}`;
    if (t === 'n') { const P = R.pick([1000, 2000, 5000, 10000, 8000]), [n, A] = R.pick([[2, P * 1.21], [3, P * 1.331]]);
      return opt4(R, `At the rate of 10 p.c.p.a. compound interest, ${I(P)} amounts to ${I(Math.round(A))}. In how many years?`, yr(n), [yr(n + 1), yr(n - 1), yr(n * 10), yr(n + 2)].filter(w => w !== yr(n)),
        [`A ÷ P = ${Math.round(A)} ÷ ${P} = ${n === 2 ? '1.21' : '1.331'}`, `The multiplier at 10 % is 1.1: 1.1² = 1.21, 1.1³ = 1.331`, `So n = ${n} years`]); }
    const [R0, n, f] = R.pick([[10, 2, 1.21], [10, 3, 1.331], [5, 2, 1.1025], [20, 2, 1.44], [4, 2, 1.0816]]), P = R.pick(R0 === 4 || R0 === 5 ? [4000, 8000, 10000, 20000] : [1000, 2000, 5000, 10000, 12000, 15000]), A = Math.round(P * f * 100) / 100, CI = Math.round((A - P) * 100) / 100, SI = P * R0 * n / 100;
    if (t === 'A') return opt4(R, `What is the amount on ${I(P)} at ${R0} p.c.p.a. compound interest for ${n} years?`, I(A), [I(P + SI), I(CI), I(Math.round(P * (1 + R0 * n / 100) * (1 + R0 / 100))), I(Math.round(P * f * (1 + R0 / 100)))],
      [`A = P (1 + R/100)ⁿ = ${P} × (1 + ${R0}/100)^${n}`, `(${1 + R0 / 100})^${n} = ${f}`, `${P} × ${f} = ${A}`]);
    if (t === 'CI') return opt4(R, `What is the compound interest on ${I(P)} at ${R0} p.c.p.a. for ${n} years?`, I(CI), [I(SI), I(A), I(CI * 2), I(Math.round(CI - P * R0 / 100))],
      [`Amount A = ${P} × ${f} = ${A}`, `Compound interest = A − P = ${A} − ${P} = ${CI}`, `(Simple interest is only ${SI}. Compound interest is more, because from the second year there is interest on interest.)`]);
    const A1 = P * (1 + R0 / 100);
    return opt4(R, `At ${R0} p.c.p.a. compound interest, a sum of money amounts to ${I(A1)} after one year. What will the amount be after one more year?`, I(Math.round(A1 * (1 + R0 / 100) * 100) / 100), [I(A1 + P * R0 / 100), I(A1 * 2), I(A1 + R0 * 10), I(Math.round(A1 * (1 + 2 * R0 / 100)))],
      ['In compound interest the second year\'s interest is on the amount of the first year', `${A1} × ${R0} ÷ 100 = ${nf(A1 * R0 / 100)}`, `${A1} + ${nf(A1 * R0 / 100)} = ${nf(A1 * (1 + R0 / 100))}`]);
  } });
  en('n8m_ciPop', { teach: {
    idea: 'Population and trees grow like compound interest: new value = old × (1 + R/100)ⁿ. Depreciation (fall in price): new value = old × (1 − R/100)ⁿ.',
    easy: 'In depreciation the multiplier is less than 1: 10 % → 0.9, 20 % → 0.8.',
    trap: 'For two years of depreciation do not take away 2 × 10 % = 20 % at once. Every year the fall is on the price that is left.',
    tip: 'Check by common sense: a growth gives more than the old value, a depreciation gives less.' }, gen: R => {
    const up = R.pick([1, 0]), I = IN;
    if (up) { const P = R.pick([10000, 20000, 25000, 40000, 50000]), r = R.pick([5, 10, 20]), f = (1 + r / 100) ** 2, A = Math.round(P * f);
      return opt4(R, `The population of a village is ${I(P)}. It increases by ${r} % every year. What will the population be after 2 years?`, I(A), [I(P + P * 2 * r / 100), I(Math.round(P * (1 - r / 100) ** 2)), I(P + P * r / 100), I(A - P)],
        [`The growth is at a compound rate: P × (1 + ${r}/100)²`, `${I(P)} × ${1 + r / 100} = ${I(P * (1 + r / 100))} (after year 1)`, `${I(P * (1 + r / 100))} × ${1 + r / 100} = ${I(A)} (after year 2)`]); }
    const P = R.pick([20000, 40000, 50000, 80000, 100000, 150000]), r = R.pick([10, 20]), A = Math.round(P * (1 - r / 100) ** 2);
    return opt4(R, `The price of a machine is ₹ ${I(P)}. It depreciates by ${r} % every year. What will be its price after 2 years?`, `₹ ${I(A)}`, [`₹ ${I(P - P * 2 * r / 100)}`, `₹ ${I(Math.round(P * (1 + r / 100) ** 2))}`, `₹ ${I(P - A)}`, `₹ ${I(P * (1 - r / 100))}`],
      [`Depreciation is a fall every year on the price that is left: P × (1 − ${r}/100)²`, `${I(P)} × ${1 - r / 100} = ${I(P * (1 - r / 100))} (after year 1)`, `${I(P * (1 - r / 100))} × ${1 - r / 100} = ${I(A)} (after year 2)`]);
  } });

  /* Area */
  en('n8m_ring', { teach: {
    idea: 'Area of a circle = πr². The ring between two circles with the same centre = area of the big circle − area of the small circle = π(R² − r²). The diameter of a circle that just fits in a square = side of the square.',
    easy: 'With π = 22/7, remember the radii that are multiples of 7: r = 7 → πr² = 154, r = 14 → 616.',
    trap: 'Do not subtract the radii first and then square: (R − r)² ≠ R² − r².',
    tip: 'R² − r² = (R + r)(R − r). It makes big numbers small.' }, gen: R => {
    const t = R.pick(['ring', 'sq']), I = IN;
    if (t === 'ring') { const [Rr, r] = R.pick([[14, 7], [21, 14], [35, 28], [28, 21], [21, 7], [7, 3.5]]), A = 22 / 7 * (Rr * Rr - r * r);
      const C = [150, 105], base = b => svg(300, 215, `<circle cx="150" cy="105" r="90" fill="#fde7cf" ${INK}/><circle cx="150" cy="105" r="${90 * r / Rr}" fill="#fff" ${INK}/>` + `<circle cx="150" cy="105" r="3" fill="#222"/>` + ln(C, [240, 105], 'stroke="#222" stroke-width="1.5"') + ln(C, [150 - 90 * r / Rr * 0.7071, 105 - 90 * r / Rr * 0.7071], 'stroke="#222" stroke-width="1.5"') + b);
      const fig = base(tx(195, 96, `${Rr} cm`, 'font-size="12"') + tx(118, 88, `${r}`)), sfig = base(tx(200, 98, `${Rr}`, HL) + tx(118, 88, `${r}`, HL) + tx(150, 205, `${I(22 / 7 * Rr * Rr)} − ${I(22 / 7 * r * r)} = ${I(A)}`, `font-size="12" ${HL}`));
      return withFig(opt4(R, `In the figure, two circles with the same centre have radii ${Rr} cm and ${r} cm. What is the area of the coloured ring? (π = 22/7)`, `${I(A)} sq cm`,
        [`${I(22 / 7 * (Rr - r) ** 2)} sq cm`, `${I(22 / 7 * Rr * Rr)} sq cm`, `${I(2 * 22 / 7 * (Rr - r))} sq cm`, `${I(22 / 7 * (Rr * Rr + r * r))} sq cm`],
        ['Ring = big circle − small circle = π(R² − r²)', `R² − r² = ${Rr * Rr} − ${r * r} = ${Rr * Rr - r * r}`, `22/7 × ${Rr * Rr - r * r} = ${I(A)} sq cm`]), fig, sfig); }
    const s = R.pick([14, 28, 42, 21]), r = s / 2, sq = s * s, ci = 22 / 7 * r * r, A = sq - ci;
    const base = b => svg(260, 230, `<rect x="30" y="20" width="190" height="190" fill="#fde7cf" ${INK}/><circle cx="125" cy="115" r="95" fill="#fff" ${INK}/>` + b);
    const fig = base(tx(125, 16, `${s} cm`)), sfig = base(tx(125, 16, `${s}`, HL) + tx(125, 120, `r = ${nf(r)}`, HL) + tx(125, 226, `${I(sq)} − ${I(ci)} = ${I(A)}`, `font-size="12" ${HL}`));
    return withFig(opt4(R, `The largest possible circle is drawn in a square of side ${s} cm. What is the area of the (coloured) part of the square outside the circle? (π = 22/7)`, `${I(A)} sq cm`,
      [`${I(ci)} sq cm`, `${I(sq - 22 / 7 * s * s / 2)} sq cm`, `${I(sq - 2 * 22 / 7 * r)} sq cm`, `${I(A * 2)} sq cm`].filter(w => !w.startsWith('-')),
      ['Diameter of the largest circle in a square = side of the square', `r = ${s} ÷ 2 = ${nf(r)}`, `Square = ${s}² = ${I(sq)}; circle = 22/7 × ${nf(r)}² = ${I(ci)}`, `Coloured part = ${I(sq)} − ${I(ci)} = ${I(A)} sq cm`]), fig, sfig);
  } });
  en('n8m_trap', { teach: {
    idea: 'Area of a trapezium = ½ × (sum of the parallel sides) × the perpendicular distance between them (height).',
    easy: 'Average of the parallel sides × height. It is the same as a rectangle of that length.',
    trap: 'Do not take the length of the slanting side as the height, and do not forget the ½.',
    tip: 'If the area is given, height = 2 × area ÷ (sum of the parallel sides).' }, gen: R => {
    const a = R.pick([8, 10, 12, 14, 15, 18, 20]), b = R.pick([6, 9, 10, 16, 22, 24, 30].filter(v => v !== a)), h = R.pick([4, 5, 6, 8, 10, 12]), A = (a + b) * h / 2;
    if (!Number.isInteger(A)) return null;
    if (R.pick([1, 0])) return withFig(opt4(R, `The parallel sides of a trapezium are ${a} cm and ${b} cm, and the distance between them is ${h} cm. What is its area?`, `${A} sq cm`, [`${(a + b) * h} sq cm`, `${a * b * h / 2} sq cm`, `${(a + b + h)} sq cm`, `${Math.abs(a - b) * h / 2} sq cm`],
      ['Area = ½ × (sum of the parallel sides) × height', `= ½ × (${a} + ${b}) × ${h} = ½ × ${a + b} × ${h} = ${A} sq cm`]), FG.trap(a, b, h), FG.trap(a, b, h, 1, A));
    return withFig(opt4(R, `The area of a trapezium is ${A} sq cm and its parallel sides are ${a} cm and ${b} cm. What is the distance between them?`, `${h} cm`, [`${nf(A / (a + b))} cm`, `${2 * h} cm`, `${nf(A * 2 / a)} cm`, `${h + 2} cm`],
      ['Area = ½ × (a + b) × h, so h = 2 × area ÷ (a + b)', `h = 2 × ${A} ÷ ${a + b} = ${h} cm`]), FG.trap(a, b, '?'), FG.trap(a, b, h, 1, A));
  } });

  /* Surface area and volume */
  en('n8m_euler', { teach: {
    idea: 'For any solid with flat faces, faces (F) + vertices (V) = edges (E) + 2.',
    easy: 'Remember the check for a cube: F = 6, V = 8, E = 12 → 6 + 8 = 12 + 2 ✓.',
    trap: 'Take care of the signs when you turn the formula around: V = E − F + 2, F = E − V + 2, but E = F + V − 2.',
    tip: 'When you get the answer, put all three numbers in the formula and check.' }, gen: R => {
    const S = [['cube', 6, 8, 12], ['triangular prism', 5, 6, 9], ['pyramid with a square base', 5, 5, 8], ['pentagonal prism', 7, 10, 15], ['hexagonal prism', 8, 12, 18], ['triangular pyramid', 4, 4, 6], ['hexagonal pyramid', 7, 7, 12]];
    const [nm, F, V, E] = R.pick(S), ask = R.pick(['V', 'E', 'F']);
    const give = { V: `${F} faces and ${E} edges`, E: `${F} faces and ${V} vertices`, F: `${V} vertices and ${E} edges` }[ask], val = { F, V, E }[ask], nmA = { V: 'vertices', E: 'edges', F: 'faces' }[ask];
    const W = { V: [E + F + 2, E - F - 2, E - F], E: [F + V + 2, F + V, F + V - 4], F: [E + V + 2, E - V, E - V - 2] }[ask];
    return opt4(R, `A solid with flat faces (${nm}) has ${give}. How many ${nmA} does it have?`, `${val}`, W.filter(w => w > 0 && w !== val).map(String).concat([`${val + 1}`, `${val + 2}`]),
      ['Euler\'s formula: F + V = E + 2', ask === 'V' ? `${F} + V = ${E} + 2 → V = ${E + 2} − ${F} = ${V}` : ask === 'E' ? `${F} + ${V} = E + 2 → E = ${F + V} − 2 = ${E}` : `F + ${V} = ${E} + 2 → F = ${E + 2} − ${V} = ${F}`, `Check: ${F} + ${V} = ${F + V} = ${E} + 2 ✓`]);
  } });
  en('n8m_vol', { teach: {
    idea: 'Volume of a cuboid = length × breadth × height; volume of a cylinder = πr²h. 1 litre = 1000 cubic cm, 1 cubic metre = 1000 litres.',
    easy: 'How many litres in a tank? First find the volume in cubic cm, then ÷ 1000.',
    trap: 'Make the units the same; do not multiply metres and centimetres together. If the diameter is given, radius = diameter ÷ 2.',
    tip: 'If the volume is given, one measure = volume ÷ product of the other two.' }, gen: R => {
    const t = R.pick(['box', 'cyl', 'h', 'cubes']), I = IN;
    if (t === 'box') { const l = R.pick([50, 60, 80, 100, 120, 150]), b = R.pick([30, 40, 50, 60]), h = R.pick([20, 25, 40, 50, 100]), V = l * b * h;
      return withFig(opt4(R, `How many litres of water can a tank measuring ${l} cm × ${b} cm × ${h} cm hold?`, `${I(V / 1000)} litres`, [`${I(V)} litres`, `${I(V / 100)} litres`, `${I(2 * (l * b + b * h + l * h) / 1000)} litres`, `${I(V / 10000)} litres`],
        [`Volume = ${l} × ${b} × ${h} = ${I(V)} cubic cm`, '1 litre = 1000 cubic cm', `${I(V)} ÷ 1000 = ${I(V / 1000)} litres`]), wide(FG.box(l, b, h)), wide(FG.box(l, b, h, 1, `${I(V)} cubic cm = ${I(V / 1000)} litres`))); }
    if (t === 'cyl') { const r = R.pick([7, 14, 3.5, 21]), h = R.pick([10, 20, 30, 50]), V = 22 / 7 * r * r * h;
      return withFig(opt4(R, `What is the volume of a cylinder with radius ${r} cm and height ${h} cm? (π = 22/7)`, `${I(V)} cubic cm`, [`${I(2 * 22 / 7 * r * h)} cubic cm`, `${I(22 / 7 * 4 * r * r * h)} cubic cm`, `${I(22 / 7 * r * h)} cubic cm`, `${I(2 * 22 / 7 * r * (r + h))} cubic cm`],
        ['Volume of a cylinder = πr²h (area of the base × height)', `πr² = 22/7 × ${r} × ${r} = ${I(22 / 7 * r * r)}`, `× ${h} = ${I(V)} cubic cm`]), FG.cyl(r, h), FG.cyl(r, h, 1, `22/7 × ${r} × ${r} × ${h} = ${I(V)}`)); }
    if (t === 'h') { const l = R.pick([10, 12, 15, 20]), b = R.pick([5, 8, 10]), h = R.pick([4, 6, 10, 12]), V = l * b * h;
      return withFig(opt4(R, `The volume of a cuboid is ${V} cubic cm. Its length is ${l} cm and its breadth is ${b} cm. What is its height?`, `${h} cm`, [`${nf(V / l)} cm`, `${nf(V / (l + b))} cm`, `${V - l - b} cm`, `${2 * h} cm`],
        ['Volume = l × b × h, so h = volume ÷ (l × b)', `l × b = ${l} × ${b} = ${l * b}`, `h = ${V} ÷ ${l * b} = ${h} cm`]), wide(FG.box(l, b, '?')), wide(FG.box(l, b, h, 1, `${V} ÷ (${l} × ${b}) = ${h}`))); }
    const a = R.pick([2, 3, 4, 5]), n = R.pick([2, 3, 4]), big = a * n;
    return withFig(opt4(R, `How many small cubes of side ${a} cm can be made from a cube of side ${big} cm?`, `${n ** 3}`, [`${n}`, `${n * n}`, `${3 * n}`, `${big ** 3 / a}`],
      [`Volume of the big cube = ${big}³ = ${big ** 3}`, `Volume of one small cube = ${a}³ = ${a ** 3}`, `${big ** 3} ÷ ${a ** 3} = ${n ** 3} (${n} cubes in every direction: ${n} × ${n} × ${n})`]), '', FG.cubes(n).replace('viewBox="0 0 300 ', 'viewBox="0 0 370 ').replace('width="300"', 'width="370"'));
  } });

  /* Circle: chord and arc */
  en('n8m_chord', { teach: {
    idea: 'The perpendicular from the centre of a circle to a chord bisects the chord. The radius, the distance from the centre and half the chord make a right angled triangle: (half chord)² = r² − d².',
    easy: 'Pythagorean triplets: 6-8-10, 5-12-13, 9-12-15, 8-15-17. When you get half the chord, double it.',
    trap: 'Do not write half the chord as the answer. Full chord = 2 × half chord.',
    tip: 'If the distance from the centre is asked, d = √(r² − (half chord)²).' }, gen: R => {
    const [d, h, r] = R.pick([[6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [7, 24, 25]]), ask = R.pick(['c', 'c', 'd']);
    const O = [150, 110], R0 = 85, dy = R0 * d / r, hx = R0 * h / r, A = [150 - hx, 110 + dy], B = [150 + hx, 110 + dy], M = [150, 110 + dy];
    const base = b => svg(300, 225, `<circle cx="150" cy="110" r="${R0}" fill="none" ${INK}/>` + ln(A, B) + ln(O, M, 'stroke="#222" stroke-width="1.5"') + ln(O, B, 'stroke="#222" stroke-width="1.5"') + dot(O) +
      `<polyline points="150,${r1(M[1] - 8)} 158,${r1(M[1] - 8)} 158,${r1(M[1])}" fill="none" stroke="#222" stroke-width="1.2"/>` + tx(138, 106, 'O') + tx(A[0] - 10, A[1] + 6, 'A') + tx(B[0] + 10, B[1] + 6, 'B') + tx(150, M[1] + 16, 'M') + b);
    const fig = base(tx((O[0] + B[0]) / 2 + 12, (O[1] + B[1]) / 2 - 4, `${r}`) + (ask === 'c' ? tx(140, (O[1] + M[1]) / 2 + 4, `${d}`, 'text-anchor="end"') : tx(150, M[1] + 32, `AB = ${2 * h}`)));
    const sfig = base(tx((O[0] + B[0]) / 2 + 12, (O[1] + B[1]) / 2 - 4, `${r}`, HL) + tx(140, (O[1] + M[1]) / 2 + 4, `${d}`, `text-anchor="end" ${HL}`) + tx((M[0] + B[0]) / 2, M[1] + 16, `${h}`, HL));
    const o = ask === 'c'
      ? opt4(R, `In a circle of radius ${r} cm, a chord AB is at a distance of ${d} cm from the centre. What is the length of the chord?`, `${2 * h} cm`, [`${h} cm`, `${r + d} cm`, `${2 * (r - d)} cm`, `${nf(2 * Math.sqrt(r * r + d * d))} cm`],
        ['OM is the perpendicular from the centre O to the chord; it bisects the chord (AM = MB)', `ΔOMB is right angled: MB² = OB² − OM² = ${r}² − ${d}² = ${r * r} − ${d * d} = ${h * h}`, `MB = ${h}, so AB = 2 × ${h} = ${2 * h} cm`])
      : opt4(R, `In a circle of radius ${r} cm, the length of chord AB is ${2 * h} cm. How far is it from the centre?`, `${d} cm`, [`${r - h} cm`, `${h} cm`, `${nf(Math.sqrt(r * r - 4 * h * h) || r + 1)} cm`, `${d + 2} cm`].filter(w => !/NaN/.test(w)),
        ['The perpendicular from the centre bisects the chord: MB = ' + `${2 * h} ÷ 2 = ${h}`, `OM² = OB² − MB² = ${r * r} − ${h * h} = ${d * d}`, `OM = ${d} cm`]);
    return withFig(o, fig, sfig);
  } });
  en('n8m_wheel', { teach: {
    idea: 'In one turn a wheel goes forward by its own circumference. Circumference = 2πr = πd. Turns = total distance ÷ circumference.',
    easy: 'π = 22/7 and a radius that is a multiple of 7: r = 35 cm → circumference 220 cm = 2.2 m.',
    trap: 'If the distance is in km or metres and the circumference in cm, first make the units the same.',
    tip: 'The number of turns comes as a whole number. If you get a fraction, check the units.' }, gen: R => {
    const r = R.pick([35, 70, 21, 28, 42, 14]), c = 2 * 22 / 7 * r, n = R.pick([100, 250, 500, 1000, 200]), dist = c * n / 100;
    return withFig(opt4(R, `How many turns will a wheel of radius ${r} cm take to cover a distance of ${nf(dist)} metres? (π = 22/7)`, `${n}`, [`${n * 2}`, `${n / 2}`, `${Math.round(dist * 100 / (22 / 7 * r * r))}`, `${n * 10}`],
      [`Distance in one turn = circumference = 2 × 22/7 × ${r} = ${nf(c)} cm = ${nf(c / 100)} m`, `Turns = ${nf(dist)} ÷ ${nf(c / 100)} = ${n}`]), ef(FG.wheel(r)), ef(FG.wheel(r, nf(c))));
  } });
  en('n8m_arc', { teach: {
    idea: 'Measure of a minor arc = measure of its central angle. Measure of a major arc = 360° − measure of its minor arc. A semicircle measures 180°.',
    easy: 'A minor arc is less than 180° and a major arc is more than 180°. Check your answer at once.',
    trap: 'For a major arc do not subtract from 180. A full circle is 360°.',
    tip: 'In the same circle, congruent chords have congruent arcs too.' }, gen: R => {
    const a = R.pick([40, 50, 60, 70, 80, 100, 110, 120, 140, 150]), big = R.pick([1, 0]);
    if (big) return withFig(opt4(R, `O is the centre of the circle and ∠AOB = ${a}°. What is the measure of the major arc AXB?`, `${360 - a}°`, [`${180 - a}°`, `${a}°`, `${2 * a}°`, `${360 - 2 * a}°`].filter(w => w !== `${360 - a}°`).concat([`${a + 180}°`]),
      [`Measure of minor arc AB = central angle = ${a}°`, `Major arc = 360° − minor arc = 360 − ${a} = ${360 - a}°`]), ef(FG.arc(a, `${a}°`, '?')), ef(FG.arc(a, `${a}°`, `${360 - a}°`, 1)));
    return withFig(opt4(R, `O is the centre of the circle and the major arc AXB measures ${360 - a}°. Then ∠AOB = ?`, `${a}°`, [`${180 - a}°`, `${360 - a}°`, `${nf((360 - a) / 2)}°`, `${a + 10}°`].filter(w => w !== `${a}°`),
      [`Minor arc = 360° − major arc = 360 − ${360 - a} = ${a}°`, `Measure of a minor arc = its central angle, so ∠AOB = ${a}°`]), ef(FG.arc(a, '?', `${360 - a}°`)), ef(FG.arc(a, `${a}°`, `${360 - a}°`, 1)));
  } });

})(typeof window !== 'undefined' ? window : globalThis);
