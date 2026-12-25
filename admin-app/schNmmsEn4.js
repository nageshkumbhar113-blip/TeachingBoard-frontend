// schNmmsEn4.js — 8वी NMMS in English, group 4 (गणित 1-8): the English of the own calculation kinds of schNmms.js.
// Kinds: n8m_irr n8m_rec n8m_cmp n8m_term n8m_parAng n8m_parZig n8m_fracIdx n8m_cbrtDec n8m_cent n8m_orth n8m_cubeNum n8m_idVal n8m_cubeDiff n8m_facQuad n8m_facCube n8m_algFrac n8m_varK n8m_varType n8m_rhomb n8m_quadAng n8m_quadType
// Each kind: copy its gen from schNmms.js, change ONLY the words. Same R calls in the same order, same numbers, same wrong options
// (so the semi child sees the same question in both languages). Check: node "E:/NMMS PAPERS/notes_src/_tools/engate.cjs" --kinds <key>…
(function (root) {
  'use strict';
  const S = root.SCH, K = S && S.N8K; if (!K) return;
  const { opt4, nf, pickW, EL, conf, valOf, ig, hm, SFNT, r1, svg, tx, INK, ln, dot, withFig, gcd, fr, sg, lin, FG, PAR, ACUTE, AZ, CODE4, OPT, en } = K;

  const DASH = 'stroke="#b45309" stroke-width="1.5" stroke-dasharray="5 4"', HL = 'fill="#b45309" font-weight="700"';

  // the same figures as FG.tri / FG.para, their one caption in English
  const triEn = t => FG.tri(t).replace(/>[^<]*[\u0900-\u097F][^<]*</g, `>${{ acu: 'O inside the triangle', right: 'O at the vertex of the right angle (B)', obt: 'O outside the triangle', cent: 'All three medians inside: G is always inside' }[t]}<`);
  const paraEn = (a, b, adj) => FG.para(a, b, adj, 1).replace(/>[^<]*[\u0900-\u097F][^<]*</g, `>${adj ? `adjacent angles: ${a} + ${b} = 180` : `opposite angles equal: ${a} = ${b}`}<`);

  /* Rational and irrational numbers */
  en('n8m_irr', { teach: {
    idea: 'A number that can be written as p/q (q ≠ 0) is rational. The square root of a number that is not a perfect square (√2, √3, √5 …) is irrational. Its decimal form is non-terminating and non-recurring.',
    easy: 'First see whether the number under the root is a perfect square or a perfect cube: √49 = 7, ∛8 = 2. Then it is rational.',
    trap: 'Do not say "irrational" just because you see a √ sign. A recurring decimal like 0.2323… is always rational.',
    tip: 'Work out every option (√49 = 7, 2∛8 = 4). The one that does not come out is irrational.' }, gen: R => {
    const nsq = R.pick([2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 15, 18]), sq = R.pick([4, 9, 16, 25, 36, 49, 64, 81, 100]), cb = R.pick([8, 27, 64, 125]), k = R.pick([2, 3]);
    const d = R.pick([[23, 99], [7, 9], [45, 99], [5, 9]]), dd = `0.${String(d[0]).repeat(d[0] < 10 ? 4 : 2)}…`;
    const rat = [[`√${sq}`, `√${sq} = ${Math.sqrt(sq)}, an integer, so it is rational`], [`${k}∛${cb}`, `∛${cb} = ${Math.cbrt(cb)}, so ${k}∛${cb} = ${k * Math.round(Math.cbrt(cb))}, rational`],
      [dd, `${dd} is a recurring decimal = ${fr(d[0], d[1])}, rational`], [`${R.pick([3, 5, 7])}/${R.pick([4, 8, 11])}`, 'Already given in the form p/q, rational']];
    const irr = [[`√${nsq}`, `${nsq} is not a perfect square (${Math.floor(Math.sqrt(nsq)) ** 2} < ${nsq} < ${Math.ceil(Math.sqrt(nsq)) ** 2}), so √${nsq} is irrational`],
      [`${k} + √${nsq}`, `√${nsq} is irrational; rational + irrational = irrational`], ['π', 'The decimal form of π is non-terminating and non-recurring, so it is irrational']];
    if (R.pick([1, 1, 0])) { const a = R.pick(irr.slice(0, 2)), w = R.shuffle(rat).slice(0, 3);
      return opt4(R, 'Which of the following is an irrational number?', a[0], w.map(x => x[0]), ['Let us work out every option:', ...w.map(x => x[1]), a[1]]); }
    const a = R.pick(rat), w = R.shuffle(irr).slice(0, 3);
    return opt4(R, 'Which of the following is a rational number?', a[0], w.map(x => x[0]), ['Let us check every option:', a[1], ...w.map(x => x[1])]);
  } });

  en('n8m_rec', { teach: {
    idea: 'Call the recurring decimal x. Multiply it by 10 if one digit recurs, by 100 if two digits recur. Subtract the first number, and the recurring part goes away.',
    easy: 'Quick: 0.ab ab … = ab/99 and 0.aaa … = a/9. Then reduce it to the simplest form.',
    trap: '0.4545… is not 45/100 (that is 0.45). For a recurring decimal the denominator is 99 or 9.',
    tip: 'Check the answer by dividing: 5 ÷ 11 = 0.4545… .' }, gen: R => {
    const t = R.pick(['one', 'two', 'two', 'whole']);
    if (t === 'one') { const a = R.pick([1, 2, 4, 5, 7, 8, 3, 6]), s = `0.${String(a).repeat(4)}…`, ans = fr(a, 9);
      return opt4(R, `Write the number ${s} in the form p/q.`, ans, [fr(a, 10), `${a}/99`, fr(a * 11, 100), fr(a, 90)],
        [`Let x = ${s}`, `Only one digit recurs, so multiply by 10: 10x = ${a}.${String(a).repeat(3)}…`, `10x − x = ${a} (the recurring part is subtracted)`, `9x = ${a}, so x = ${a}/9${ans !== `${a}/9` ? ` = ${ans}` : ''}`]); }
    if (t === 'two') { const ab = R.pick([12, 15, 18, 23, 27, 36, 45, 54, 63, 72, 81, 14, 21, 35]), s = `0.${String(ab).repeat(3)}…`, ans = fr(ab, 99);
      return opt4(R, `${s} = ? (in the form p/q)`, ans, [fr(ab, 100), fr(ab, 90), fr(ab, 9), fr(ab + 1, 99)],
        [`Let x = ${s}`, `Two digits (${ab}) recur, so multiply by 100: 100x = ${ab}.${String(ab).repeat(2)}…`, `100x − x = ${ab}, that is 99x = ${ab}`, `x = ${ab}/99${ans !== `${ab}/99` ? ` = ${ans} (divided by the HCF ${gcd(ab, 99)})` : ''}`]); }
    const w = R.pick([1, 2, 3]), a = R.pick([1, 2, 4, 5, 7]), s = `${w}.${String(a).repeat(4)}…`, ans = fr(9 * w + a, 9);
    return opt4(R, `Write the number ${s} in the form p/q.`, ans, [fr(10 * w + a, 10), fr(w * 10 + a, 9), fr(9 * w + a, 99), fr(w * 9 - a, 9)],
      [`${s} = ${w} + 0.${String(a).repeat(4)}…`, `0.${String(a).repeat(4)}… = ${a}/9 (one digit recurs → denominator 9)`, `${w} + ${a}/9 = ${9 * w}/9 + ${a}/9 = ${9 * w + a}/9${ans !== `${9 * w + a}/9` ? ` = ${ans}` : ''}`]);
  } });

  en('n8m_cmp', { teach: {
    idea: 'On the number line the number on the right is greater. Among negative numbers the one nearer to 0 is greater: −2 > −7.',
    easy: 'Change all the numbers to decimals (or to the same denominator). Compare them without the "−" sign, then reverse the order.',
    trap: 'The 7 in −7/2 looks big, but −7/2 is not greater. It is farther from 0, so it is smaller.',
    tip: 'If the greatest is asked, choose the one nearest to 0.' }, gen: R => {
    const pool = [[-1, 2], [-3, 4], [-2, 3], [-5, 6], [-7, 2], [-5, 4], [-7, 8], [-4, 5], [-9, 4], [-3, 2], [-11, 6], [-2, 5], [-7, 3], [-5, 3]];
    const xs = R.shuffle(pool).slice(0, 4), v = xs.map(([p, q]) => p / q);
    if (new Set(v).size < 4) return null;
    const big = R.pick([1, 0]), iA = v.indexOf(big ? Math.max(...v) : Math.min(...v)), A = fr(...xs[iA]);
    return opt4(R, `Which of the following is the ${big ? 'greatest' : 'smallest'} rational number?`, A, xs.filter((_, i) => i !== iA).map(x => fr(...x)),
      ['Write them as decimals: ' + xs.map((x, i) => `${fr(...x)} ${Math.abs(v[i] * 100 - Math.round(v[i] * 100)) < 1e-9 ? '=' : '≈'} ${String(nf(v[i])).replace('-', '−')}`).join(', '),
        'Among negative numbers the one nearer to 0 is greater (it is on the right on the number line)', `So the ${big ? 'greatest' : 'smallest'} = ${A}`]);
  } });

  en('n8m_term', { teach: {
    idea: 'Take p/q in its simplest form. If the prime factors of the denominator are only 2 and / or 5, the decimal form is terminating. With any other factor (3, 7, 11 …) it is non-terminating recurring.',
    easy: 'See whether the denominator divides 10, 100 or 1000: 3/8 = 375/1000, terminating.',
    trap: 'First reduce the fraction: 6/15 = 2/5. The 3 in the denominator goes away, so it is terminating.',
    tip: 'Find the factors of the denominator. This one rule is enough.' }, gen: R => {
    const T = [[3, 8], [7, 20], [9, 25], [11, 40], [13, 16], [17, 50], [6, 15], [21, 28]], N = [[2, 3], [5, 6], [4, 7], [7, 12], [5, 11], [8, 9], [7, 15], [10, 21]];
    const one = R.pick([1, 0]), [a, b] = one ? R.pick(T) : R.pick(N), others = R.shuffle(one ? N : T).slice(0, 3);
    const fac = q => { const f = []; let n = q; for (const p of [2, 3, 5, 7, 11, 13]) while (n % p === 0) { f.push(p); n /= p; } return f.join(' × '); };
    const g = gcd(a, b), q = b / g;
    return opt4(R, `Which of the following rational numbers has a ${one ? 'terminating' : 'non-terminating recurring'} decimal form?`, `${a}/${b}`, others.map(([p, r]) => `${p}/${r}`),
      [g > 1 ? `${a}/${b} = ${fr(a, b)} (first the simplest form)` : `${a}/${b} is already in its simplest form`, `Denominator ${q} = ${fac(q)}`,
        one ? 'Only 2 / 5 in the denominator, so the decimal form is terminating' : 'A factor other than 2 and 5 in the denominator, so the decimal form is non-terminating recurring',
        `The denominators of the other options have ${one ? 'factors like 3, 7, 11' : 'only 2 / 5'}, so they are ${one ? 'non-terminating recurring' : 'terminating'}`]);
  } });

  /* Parallel lines and transversals */
  en('n8m_parAng', { teach: {
    idea: 'When a transversal cuts two parallel lines, corresponding angles are equal and alternate angles are equal. Interior angles on the same side of the transversal are supplementary (sum 180°).',
    easy: 'The figure has only two measures: one acute and one obtuse. Both acute (or both obtuse) means equal. One acute and one obtuse means the sum is 180°.',
    trap: 'Do not take interior angles as equal; they are supplementary. After solving, read again whether x or the angle is asked.',
    tip: 'Put x back in both angles and check: are they equal, or is the sum 180°?' }, gen: R => {
    const rel = R.pick(['cor', 'alt', 'int']);
    const pairs = { cor: [['TL', 'TL'], ['TR', 'TR'], ['BL', 'BL'], ['BR', 'BR']], alt: [['BR', 'TL'], ['BL', 'TR']], int: [['BR', 'TR'], ['BL', 'TL']] }[rel];
    const [p1, p2] = R.pick(pairs), A = ACUTE[p1] ? R.pick([40, 45, 50, 55, 60, 65, 70, 75]) : R.pick([105, 110, 115, 120, 125, 130, 135, 140]);
    const B = rel === 'int' ? 180 - A : A, x = R.pick([5, 10, 15, 20, 25]), c1 = R.pick([1, 2, 3, 4]), c2 = R.pick([1, 2, 3, 4, 5].filter(c => c !== c1 || rel === 'int'));
    const k1 = A - c1 * x, k2 = B - c2 * x, e1 = lin(c1, k1), e2 = lin(c2, k2);
    const name = { cor: 'corresponding angles', alt: 'alternate angles', int: 'interior angles (on the same side of the transversal)' }[rel];
    const fig = PAR.fig(PAR.at(PAR.P, p1, `(${e1})°`) + PAR.at(PAR.Q, p2, `(${e2})°`));
    const sfig = PAR.fig(PAR.at(PAR.P, p1, `${A}°`, HL) + PAR.at(PAR.Q, p2, `${B}°`, HL));
    const eq = rel === 'int' ? `(${e1}) + (${e2}) = 180` : `${e1} = ${e2}`;
    const solve = rel === 'int' ? `${c1 + c2}x${sg(k1 + k2)} = 180 → ${c1 + c2}x = ${180 - k1 - k2} → x = ${x}` : `${c1 - c2 === 1 ? '' : c1 - c2 === -1 ? '−' : c1 - c2}x = ${k2 - k1} → x = ${x}`;
    const wrongX = [];
    if (rel === 'int') { if (c1 !== c2 && (k2 - k1) % (c1 - c2) === 0) wrongX.push((k2 - k1) / (c1 - c2)); } else { const s = 180 - k1 - k2; if (s % (c1 + c2) === 0) wrongX.push(s / (c1 + c2)); }
    const askAng = R.pick([0, 1]);
    const o = askAng
      ? opt4(R, `In the figure line l ∥ line m and t is a transversal. From the measures shown in the figure, what is the measure of the upper angle (on line l)?`, `${A}°`, [`${180 - A}°`, `${x}°`, `${A + 10}°`, `${Math.abs(A - 10)}°`, ...wrongX.map(w => `${c1 * w + k1}°`)],
        [`These two angles are ${name}: ${rel === 'int' ? 'they are supplementary' : 'they are equal'}`, eq, solve, `Upper angle = ${e1} = ${c1 === 1 ? '' : c1 + ' × '}${x}${sg(k1)} = ${A}°`, `Check: lower angle ${B}°, ${rel === 'int' ? `${A} + ${B} = 180 ✓` : `${A} = ${B} ✓`}`])
      : opt4(R, 'In the figure line l ∥ line m and t is a transversal. What is the value of x?', `${x}`, [...wrongX.filter(w => w > 0).map(String), `${A}`, `${x + 5}`, `${x * 2}`, `${Math.max(1, x - 5)}`],
        [`These two angles are ${name}: ${rel === 'int' ? 'interior angles of parallel lines are supplementary, sum 180°' : 'for parallel lines such angles are equal'}`, eq, solve, `Check: ${e1} = ${A}°, ${e2} = ${B}°, ${rel === 'int' ? `${A} + ${B} = 180 ✓` : `both ${A}° ✓`}`]);
    return withFig(o, fig, sfig);
  } });

  en('n8m_parZig', { teach: {
    idea: 'Through the point between the two parallel lines draw one more line parallel to them. Alternate angles are formed on both its sides, so the middle angle = sum of the two outer angles.',
    easy: 'Direct rule: ∠AEC = ∠BAE + ∠DCE (both angles open to the same side, the right).',
    trap: 'Do not subtract from 180. The middle angle is a sum (for example 50° + 70° = 120°).',
    tip: 'If in doubt, draw a dashed parallel line through E and add the two alternate angles.' }, gen: R => {
    const p = R.pick([30, 35, 40, 45, 50, 55, 60]), q = R.pick([25, 30, 40, 50, 65, 70].filter(v => v !== p)), A = [80, 50], C = [80, 170], E = [210, 110];
    const base = b => svg(320, 210, ln([20, 50], [300, 50]) + ln([20, 170], [300, 170]) + ln(A, E) + ln(C, E) + dot(A) + dot(C) + dot(E) +
      tx(72, 40, 'A') + tx(290, 40, 'B') + tx(72, 192, 'C') + tx(290, 192, 'D') + tx(222, 100, 'E') + tx(310, 54, 'l', 'font-style="italic"') + tx(310, 174, 'm', 'font-style="italic"') + b);
    const r = R.pick([0, 1]);
    const fig = base(tx(122, 66, r ? `${p}°` : `${p}°`) + tx(122, 162, r ? '?' : `${q}°`) + tx(188, 114, r ? `${p + q}°` : '?'));
    const sfig = base(ln([110, 110], [300, 110], DASH) + tx(122, 66, `${p}°`) + tx(122, 162, `${q}°`, r ? HL : '') + tx(160, 104, `${p}°`, `font-size="12" ${HL}`) + tx(160, 126, `${q}°`, `font-size="12" ${HL}`) + tx(298, 104, '∥ l', 'font-size="12" text-anchor="end" fill="#b45309"'));
    const o = r
      ? opt4(R, `In the figure line l ∥ line m. If ∠BAE = ${p}° and ∠AEC = ${p + q}°, then ∠DCE = ?`, `${q}°`, [`${180 - p - q}°`, `${p}°`, `${180 - q}°`, `${p + q}°`, `${q + 10}°`],
        ['Through E draw a dashed line parallel to l; it is parallel to m too', `Upper part: alternate angle of ∠BAE = ${p}°, so ${p}°`, `So the lower part = ${p + q} − ${p} = ${q}°`, `The lower part is the alternate angle of ∠DCE, so ∠DCE = ${q}°`])
      : opt4(R, `In the figure line l ∥ line m. If ∠BAE = ${p}° and ∠DCE = ${q}°, then ∠AEC = ?`, `${p + q}°`, [`${180 - p - q}°`, `${Math.abs(p - q)}°`, `${360 - p - q}°`, `${180 - Math.abs(p - q)}°`],
        ['Through E draw a dashed line parallel to l; it is parallel to m too', `∠BAE and the upper part are alternate angles, so the upper part is ${p}°`, `∠DCE and the lower part are alternate angles, so the lower part is ${q}°`, `∠AEC = ${p} + ${q} = ${p + q}°`]);
    return withFig(o, fig, sfig);
  } });

  /* Indices and cube root */
  en('n8m_fracIdx', { teach: {
    idea: 'a^(m/n) = (nth root of a)^m. The denominator n tells the root, the numerator m tells the power. A negative index means the multiplicative inverse: a^(−k) = 1 / a^k.',
    easy: 'First take the root, then the power. The numbers stay small: 27^(2/3) = (∛27)² = 3² = 9.',
    trap: 'Do not do 27^(2/3) = 27 × 2 ÷ 3 = 18. A negative index does not make the answer negative; it makes a fraction.',
    tip: 'Write the base as a power: 81 = 3⁴, 32 = 2⁵. Then multiply the indices.' }, gen: R => {
    const B = [[8, 3, 2], [27, 3, 3], [64, 3, 4], [125, 3, 5], [16, 4, 2], [81, 4, 3], [32, 5, 2], [243, 5, 3], [25, 2, 5], [36, 2, 6], [49, 2, 7], [64, 6, 2], [16, 2, 4]];
    const [a, n, r] = R.pick(B), m = R.pick([1, 2, 3, 4].filter(v => v % n && r ** v <= 1100)), neg = R.pick([0, 0, 1]), val = r ** m;
    const ans = neg ? `1/${val}` : `${val}`, rootName = n === 2 ? 'square root' : n === 3 ? 'cube root' : `${n}th root`;
    const W = neg ? [`${val}`, `−${val}`, `1/${r * m}`, `−1/${val}`, `1/${r ** (m + 1)}`] : [`${nf(a * m / n)}`, `${r * m}`, `${r ** (m + 1)}`, `1/${val}`, `${r ** n}`];
    return opt4(R, `${a}^(${neg ? '−' : ''}${m}/${n}) = ?`, ans, W,
      [`${a}^(${m}/${n}) means: take the ${rootName} of ${a}, then raise it to the power ${m}`, `${a} = ${r}^${n}, so the ${rootName} of ${a} = ${r}`, `${r}^${m} = ${val}`, ...(neg ? [`The index is negative, so take the multiplicative inverse: 1/${val}`] : [])]);
  } });

  en('n8m_cbrtDec', { teach: {
    idea: 'In a cube the decimal places become three times (0.7³ = 0.343: 1 place → 3 places). So for a cube root divide the number of decimal places by 3.',
    easy: 'Forget the decimal point and take the cube root of the digits (343 → 7). Then keep (decimal places ÷ 3) places.',
    trap: 'The cube root of 0.000343 is not 0.7. 6 places ÷ 3 = 2 places, so it is 0.07. Do not use the square root rule (÷ 2).',
    tip: 'Check by taking the cube of the answer.' }, gen: R => {
    const k = R.pick([2, 3, 4, 5, 6, 7, 8, 9, 11, 12]), d = R.pick([1, 1, 2]), cube = k ** 3, s = (cube / 10 ** (3 * d)).toFixed(3 * d), ans = (k / 10 ** d).toFixed(d);
    const W = [(k / 10 ** (d + 1)).toFixed(d + 1), d > 1 ? (k / 10 ** (d - 1)).toFixed(d - 1) : `${k}`, (k * k / 10 ** (2 * d)).toFixed(2 * d), (k * 3 / 10 ** d).toFixed(d), (k / 10 ** (3 * d)).toFixed(3 * d)];
    return opt4(R, `∛${s} = ?`, ans, W.map(w => String(Number(w))),
      [`${s} = ${cube} / ${'1' + '0'.repeat(3 * d)} (${3 * d} decimal places)`, `∛${cube} = ${k} (because ${k} × ${k} × ${k} = ${cube})`, `∛${'1' + '0'.repeat(3 * d)} = ${'1' + '0'.repeat(d)}`, `So the answer is ${k}/${'1' + '0'.repeat(d)} = ${ans}; ${3 * d} places ÷ 3 = ${d} place${d > 1 ? 's' : ''}`, `Check: ${ans}³ = ${s} ✓`]);
  } });

  /* Altitudes and medians of a triangle */
  en('n8m_cent', { teach: {
    idea: 'The three medians of a triangle meet in one point, the centroid G. G divides each median in the ratio 2 : 1. The part near the vertex is double.',
    easy: 'Median = 3 parts. Vertex to G = 2 parts, G to the midpoint of the side = 1 part.',
    trap: 'Do not mix up AG and GD. The part near the vertex (AG) is longer. AD = AG + GD, not only AG.',
    tip: 'First find how much one part is. Then the part asked comes at once.' }, gen: R => {
    const A = [150, 20], B = [40, 190], C = [270, 190], D = [155, 190], G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    const u = R.pick([2, 2.5, 3, 4, 5, 6, 7, 1.5, 8]), AG = 2 * u, GD = u, AD = 3 * u, t = R.pick(['AD', 'AG', 'GD']);
    const base = b => svg(310, 215, `<polygon points="${[A, B, C].map(p => p.join(',')).join(' ')}" fill="#fff7ef" ${INK}/>` + ln(A, D) + dot(G) + dot(D) +
      tx(150, 14, 'A') + tx(30, 204, 'B') + tx(282, 204, 'C') + tx(155, 208, 'D') + tx(170, 136, 'G') + b);
    const lab = (who, v, o = '') => tx(who === 'AG' ? 146 : 148, who === 'AG' ? 84 : 172, v, `text-anchor="end" ${o}`);
    const give = { AD: [`l(AD) = ${nf(AD)}`], AG: [`l(AG) = ${nf(AG)}`], GD: [`l(GD) = ${nf(GD)}`] }[t][0];
    const ask = t === 'AD' ? R.pick(['AG', 'GD']) : t === 'AG' ? R.pick(['GD', 'AD']) : R.pick(['AG', 'AD']);
    const val = { AG, GD, AD }[ask];
    const fig = base((t === 'AG' ? lab('AG', nf(AG)) : t === 'GD' ? lab('GD', nf(GD)) : tx(146, 120, `AD = ${nf(AD)}`, 'text-anchor="end"')) + (ask === 'AD' ? '' : lab(ask, '?')));
    const sfig = base(lab('AG', nf(AG), HL) + lab('GD', nf(GD), HL) + tx(162, 104, '2 parts', `font-size="11" text-anchor="start" ${HL}`) + tx(164, 172, '1 part', `font-size="11" text-anchor="start" ${HL}`));
    const W = [nf(val * 2), nf(val / 2), nf(val + u), nf(Math.abs(val - u)), nf(val * 1.5), nf(val / 3)].filter(w => w !== '0');
    return withFig(opt4(R, `In ΔABC, AD is a median and G is the centroid. If ${give}, then l(${ask}) = ?`, nf(val), W,
      ['G divides the median in the ratio 2 : 1. So AG = 2 parts, GD = 1 part, AD = 3 parts',
        t === 'AD' ? `3 parts = ${nf(AD)}, so 1 part = ${nf(AD)} ÷ 3 = ${nf(u)}` : t === 'AG' ? `2 parts = ${nf(AG)}, so 1 part = ${nf(u)}` : `1 part = GD = ${nf(u)}`,
        `${ask} = ${ask === 'AG' ? 2 : ask === 'GD' ? 1 : 3} part${ask === 'GD' ? '' : 's'} = ${nf(val)}`]), fig, sfig);
  } });

  en('n8m_orth', { teach: {
    idea: 'Orthocentre (O): inside an acute angled triangle, at the vertex of the right angle in a right angled triangle, outside an obtuse angled triangle. The centroid (G) is always inside.',
    easy: 'In a right angled triangle the two sides of the right angle are already perpendicular. They are themselves two altitudes, and they meet at the vertex of the right angle.',
    trap: 'The centroid never goes outside. "Outside" is only for the orthocentre of an obtuse angled triangle.',
    tip: 'When you see "right angled" in the question, the answer is "the vertex of the right angle".' }, gen: R => {
    const t = R.pick(['right', 'right', 'obt', 'acu', 'cent']);
    const S = { right: ['a right angled', 'At the vertex of the right angle'], obt: ['an obtuse angled', 'Outside the triangle'], acu: ['an acute angled', 'Inside the triangle'] };
    const all = ['Inside the triangle', 'Outside the triangle', 'At the vertex of the right angle', 'At the midpoint of the hypotenuse'];
    if (t === 'cent') return withFig(opt4(R, 'Where is the centroid of any triangle?', 'Always inside the triangle', ['Always outside the triangle', 'At one vertex of the triangle', 'Inside or outside, depending on the type of triangle'],
      ['A median joins a vertex to the midpoint of the opposite side, so it always goes through the inside of the triangle', 'All three medians are inside, so their point of concurrence is also always inside']), '', triEn('cent'));
    const [nm, a] = S[t];
    return withFig(opt4(R, `Where is the orthocentre of ${nm} triangle?`, a, all.filter(x => x !== a),
      [t === 'right' ? 'The two sides of the right angle are perpendicular to each other, so these two sides are themselves two altitudes' : t === 'obt' ? 'For the altitudes on the two sides of the obtuse angle, those sides have to be extended' : 'In an acute angled triangle every altitude falls on the opposite side, inside the triangle',
        t === 'right' ? 'They meet at the vertex of the right angle, and that is the orthocentre' : t === 'obt' ? 'So the altitudes meet outside the triangle' : 'So all three altitudes meet inside']), '', triEn(t));
  } });

  /* Expansion formulae */
  en('n8m_cubeNum', { teach: {
    idea: '(a + b)³ = a³ + 3a²b + 3ab² + b³ and (a − b)³ = a³ − 3a²b + 3ab² − b³. Break 101 as 100 + 1 and 98 as 100 − 2, and the cube comes in your head.',
    easy: '(100 + b)³ = 10,00,000 + 30,000b + 300b² + b³. Only b has to be worked out.',
    trap: '(a + b)³ is not a³ + b³. Do not forget the two middle terms (3a²b, 3ab²). In (a − b)³ the signs go +, −, +, −.',
    tip: 'Check the last digit: the units digit of 102³ is the units digit of 2³ = 8.' }, gen: R => {
    const a = 100, b = R.pick([1, 2, 3, -1, -2, -3]), n = a + b, v = n ** 3, I = x => x.toLocaleString('en-IN');
    const t1 = a ** 3, t2 = 3 * a * a * Math.abs(b), t3 = 3 * a * b * b, t4 = Math.abs(b) ** 3;
    return opt4(R, `Find the value of ${n}³ using an expansion formula.`, I(v), [I(a ** 3 + b ** 3), I(v + 2 * t2 * (b < 0 ? 1 : -1)), I(v + 2 * (b < 0 ? -t4 : t4)), I(v + (b < 0 ? 2 * t3 : -2 * t3)), I(a ** 3 + 3 * a * b + b ** 3)],
      [`${n} = 100 ${b < 0 ? '−' : '+'} ${Math.abs(b)}, so use (a ${b < 0 ? '−' : '+'} b)³ with a = 100, b = ${Math.abs(b)}`,
        `a³ = ${I(t1)}, 3a²b = 3 × 10000 × ${Math.abs(b)} = ${I(t2)}, 3ab² = 3 × 100 × ${b * b} = ${I(t3)}, b³ = ${t4}`,
        b < 0 ? `${I(t1)} − ${I(t2)} + ${I(t3)} − ${t4} = ${I(v)}` : `${I(t1)} + ${I(t2)} + ${I(t3)} + ${t4} = ${I(v)}`]);
  } });

  en('n8m_idVal', { teach: {
    idea: 'a² + b² = (a + b)² − 2ab; a³ + b³ = (a + b)³ − 3ab(a + b). For a difference: a² + b² = (a − b)² + 2ab; a³ − b³ = (a − b)³ + 3ab(a − b).',
    easy: 'Do not look for a and b separately. Use the formula straight on the given sum and product.',
    trap: '(a + b)² is not a² + b²; subtract 2ab. In a³ + b³ subtract 3ab(a + b), in a³ − b³ add 3ab(a − b).',
    tip: 'Check with small numbers: a = 2, b = 1 → a + b = 3, ab = 2 → a² + b² = 9 − 4 = 5 ✓.' }, gen: R => {
    const pr = R.pick([[5, 2], [4, 3], [6, 1], [5, 3], [7, 2], [6, 4], [4, 1], [8, 3], [7, 5]]), [a, b] = R.shuffle([0, 1]).map(i => pr[i]).sort((x, y) => y - x);
    const s = a + b, d = a - b, p = a * b, t = R.pick(['sq+', 'cu+', 'sq-', 'cu-']);
    if (t === 'sq+') return opt4(R, `If a + b = ${s} and ab = ${p}, then a² + b² = ?`, `${a * a + b * b}`, [`${s * s + 2 * p}`, `${s * s}`, `${s * s - p}`, `${s * s - 4 * p}`],
      ['(a + b)² = a² + 2ab + b², so a² + b² = (a + b)² − 2ab', `= ${s}² − 2 × ${p} = ${s * s} − ${2 * p} = ${a * a + b * b}`]);
    if (t === 'cu+') return opt4(R, `If a + b = ${s} and ab = ${p}, then a³ + b³ = ?`, `${a ** 3 + b ** 3}`, [`${s ** 3 + 3 * p * s}`, `${s ** 3 - p * s}`, `${s ** 3}`, `${s ** 3 - 3 * p}`],
      ['(a + b)³ = a³ + b³ + 3ab(a + b), so a³ + b³ = (a + b)³ − 3ab(a + b)', `= ${s}³ − 3 × ${p} × ${s} = ${s ** 3} − ${3 * p * s} = ${a ** 3 + b ** 3}`]);
    if (t === 'sq-') return opt4(R, `If a − b = ${d} and ab = ${p}, then a² + b² = ?`, `${a * a + b * b}`, [`${d * d - 2 * p}`, `${d * d}`, `${d * d + p}`, `${d * d + 4 * p}`].filter(w => w !== `${a * a + b * b}`),
      ['(a − b)² = a² − 2ab + b², so a² + b² = (a − b)² + 2ab', `= ${d}² + 2 × ${p} = ${d * d} + ${2 * p} = ${a * a + b * b}`]);
    return opt4(R, `If a − b = ${d} and ab = ${p}, then a³ − b³ = ?`, `${a ** 3 - b ** 3}`, [`${d ** 3 - 3 * p * d}`, `${d ** 3 + p * d}`, `${d ** 3}`, `${d ** 3 + 3 * p}`].filter(w => w !== `${a ** 3 - b ** 3}`),
      ['(a − b)³ = a³ − b³ − 3ab(a − b), so a³ − b³ = (a − b)³ + 3ab(a − b)', `= ${d}³ + 3 × ${p} × ${d} = ${d ** 3} + ${3 * p * d} = ${a ** 3 - b ** 3}`]);
  } });

  en('n8m_cubeDiff', { teach: {
    idea: 'In (a + b)³ and (a − b)³ the terms a³ and 3ab² are the same; 3a²b and b³ have opposite signs. So the difference leaves 6a²b + 2b³ and the sum leaves 2a³ + 6ab².',
    easy: 'Write both expansions one below the other and look only at the terms whose sign changes.',
    trap: 'In the difference a³ is cancelled, not b³. The b³ term is doubled (2b³).',
    tip: 'Check with a = 1, b = 1: (2)³ − 0³ = 8 and 6 + 2 = 8 ✓.' }, gen: R => {
    const [a, b] = R.pick([['a', 'b'], ['m', 'n'], ['x', 'y'], ['p', 'q']]), minus = R.pick([1, 1, 0]);
    if (minus) return opt4(R, `(${a} + ${b})³ − (${a} − ${b})³ = ?`, `6${a}²${b} + 2${b}³`, [`2${a}³ + 6${a}${b}²`, `6${a}${b}² + 2${b}³`, `2${b}³`, `6${a}²${b} − 2${b}³`],
      [`(${a} + ${b})³ = ${a}³ + 3${a}²${b} + 3${a}${b}² + ${b}³`, `(${a} − ${b})³ = ${a}³ − 3${a}²${b} + 3${a}${b}² − ${b}³`, `On subtracting, ${a}³ and 3${a}${b}² are cancelled; 3${a}²${b} − (−3${a}²${b}) = 6${a}²${b}, ${b}³ − (−${b}³) = 2${b}³`, `Answer: 6${a}²${b} + 2${b}³`]);
    return opt4(R, `(${a} + ${b})³ + (${a} − ${b})³ = ?`, `2${a}³ + 6${a}${b}²`, [`6${a}²${b} + 2${b}³`, `2${a}³ + 6${a}²${b}`, `2${a}³`, `2${a}³ + 2${b}³`],
      [`(${a} + ${b})³ = ${a}³ + 3${a}²${b} + 3${a}${b}² + ${b}³`, `(${a} − ${b})³ = ${a}³ − 3${a}²${b} + 3${a}${b}² − ${b}³`, `On adding, 3${a}²${b} and ${b}³ are cancelled; 2${a}³ + 6${a}${b}² is left`]);
  } });

  /* Factors of algebraic expressions */
  en('n8m_facQuad', { teach: {
    idea: 'x² + px + q = (x + r)(x + s) when r + s = p and r × s = q. So find two factors of q whose sum is p.',
    easy: 'If q is positive, both factors have the sign of p. If q is negative, one is positive and one negative, and the bigger one has the sign of p.',
    trap: 'Do not reverse the signs: x² − 5x + 6 = (x − 2)(x − 3), not (x + 2)(x + 3).',
    tip: 'Multiply the answer back and see whether the middle term p x comes.' }, gen: R => {
    let r = R.pick([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7]), s = R.pick([-7, -5, -3, -2, 1, 2, 3, 4, 6, 8, 9]);
    if (r === s || r + s === 0) return null;
    const p = r + s, q = r * s, F = (u, v) => `(x${sg(u)})(x${sg(v)})`, ex = `x²${p === 1 ? ' + x' : p === -1 ? ' − x' : `${sg(p)}x`}${sg(q)}`;
    return opt4(R, `What are the factors of ${ex}?`, F(r, s), [F(-r, -s), F(r, -s), F(-r, s), F(r + 1, s - 1)].filter(w => w !== F(r, s) && w !== F(s, r) && !/[+−] 0\)/.test(w)),
      [`We need two numbers: product ${sg(q, 1)} and sum ${sg(p, 1)}`, `${sg(r, 1)} × ${s < 0 ? `(−${-s})` : s} = ${sg(q, 1)} and ${sg(r, 1)} + ${s < 0 ? `(−${-s})` : s} = ${sg(p, 1)} ✓`, `So ${ex} = ${F(r, s)}`, `Check: multiplying (x${sg(r)})(x${sg(s)}) gives ${ex} again ✓`]);
  } });

  en('n8m_facCube', { teach: {
    idea: 'a³ − b³ = (a − b)(a² + ab + b²) and a³ + b³ = (a + b)(a² − ab + b²). First see the cubes: 8x³ = (2x)³, 27y³ = (3y)³.',
    easy: 'The sign of the first bracket is the sign of the expression. The middle sign of the second bracket is the opposite. The last sign is always +.',
    trap: 'The middle term of the second bracket is ab, not 2ab (it is not (a ± b)²).',
    tip: 'a³ − b³ ÷ (a − b) = a² + ab + b². Questions on division of polynomials are also solved by this formula.' }, gen: R => {
    const [c1, c2] = R.pick([[1, 2], [2, 3], [1, 3], [2, 1], [3, 1], [1, 4], [4, 1], [2, 5]]), minus = R.pick([1, 0]), sgn = minus ? '−' : '+', mid = minus ? '+' : '−';
    const T = (c, v) => (c === 1 ? v : `${c}${v}`), cube = (c, v) => (c === 1 ? `${v}³` : `${c ** 3}${v}³`);
    const ex = `${cube(c1, 'x')} ${sgn} ${cube(c2, 'y')}`, a = T(c1, 'x'), b = T(c2, 'y'), sq = (c, v) => (c === 1 ? `${v}²` : `${c * c}${v}²`), ab = `${c1 * c2 === 1 ? '' : c1 * c2}xy`;
    const ans = `(${a} ${sgn} ${b})(${sq(c1, 'x')} ${mid} ${ab} + ${sq(c2, 'y')})`;
    return opt4(R, `What are the factors of ${ex}?`, ans, [`(${a} ${sgn} ${b})(${sq(c1, 'x')} ${sgn} ${ab} + ${sq(c2, 'y')})`, `(${a} ${sgn} ${b})(${sq(c1, 'x')} ${mid} ${2 * c1 * c2}xy + ${sq(c2, 'y')})`, `(${a} ${mid} ${b})(${sq(c1, 'x')} ${sgn} ${ab} + ${sq(c2, 'y')})`, `(${a} ${sgn} ${b})³`],
      [`${cube(c1, 'x')} = (${a})³ and ${cube(c2, 'y')} = (${b})³, so this is the form a³ ${sgn} b³ with a = ${a}, b = ${b}`, `a³ ${sgn} b³ = (a ${sgn} b)(a² ${mid} ab + b²)`, `a² = ${sq(c1, 'x')}, ab = ${ab}, b² = ${sq(c2, 'y')}`, `Answer: ${ans}`]);
  } });

  en('n8m_algFrac', { teach: {
    idea: 'First find the factors of the numerator and of the denominator. Only a common factor can be cancelled, never a term.',
    easy: 'a² − b² = (a + b)(a − b), a² + 2ab + b² = (a + b)². When you see these two forms, write the factors at once.',
    trap: 'In (x² − 9)/(x² + 5x + 6) do not cancel x². Only after factorising can (x + 3) be cancelled.',
    tip: 'Give x a value (for example x = 1) and see whether the fraction and the answer have the same value.' }, gen: R => {
    if (R.pick([1, 0])) { const [m, n] = R.pick([['m', 'n'], ['a', 'b'], ['x', 'y'], ['p', 'q']]);
      return opt4(R, `(${m}² − ${n}²) / (${m} + ${n})² = ?`, `(${m} − ${n})/(${m} + ${n})`, [`(${m} + ${n})/(${m} − ${n})`, `${m} − ${n}`, `1/(${m} + ${n})`, `(${m} − ${n})²`],
        [`Numerator: ${m}² − ${n}² = (${m} + ${n})(${m} − ${n})`, `Denominator: (${m} + ${n})² = (${m} + ${n})(${m} + ${n})`, `The common factor (${m} + ${n}) is cancelled`, `Answer: (${m} − ${n})/(${m} + ${n})`]); }
    const r = R.pick([1, 2, 3, 4, 5]), s = R.pick([1, 2, 3, 4, 5, 6].filter(v => v !== r));
    const den = `x²${sg(r + s)}x${sg(r * s)}`;
    return opt4(R, `(x² − ${r * r}) / (${den}) = ?`, `(x − ${r})/(x + ${s})`, [`(x + ${r})/(x + ${s})`, `(x − ${r})/(x − ${s})`, `−${r * r}/(${r + s}x${sg(r * s)})`, `(x + ${s})/(x − ${r})`],
      [`Numerator: x² − ${r * r} = x² − ${r}² = (x + ${r})(x − ${r})`, `Denominator: ${r} × ${s} = ${r * s} and ${r} + ${s} = ${r + s}, so ${den} = (x + ${r})(x + ${s})`, `The common factor (x + ${r}) is cancelled`, `Answer: (x − ${r})/(x + ${s})`]);
  } });

  /* Variation */
  en('n8m_varK', { teach: {
    idea: 'Direct variation: x ∝ y means x = ky (x/y is constant). Inverse variation: x ∝ 1/y means xy = k (the product is constant). First find k from the given pair, then the new value.',
    easy: 'In direct variation x becomes as many times as y. In inverse variation, when y is doubled x becomes half.',
    trap: 'In inverse variation the quotient (x/y) is not constant; the product (xy) is. If a square or cube is given, use it while finding k too.',
    tip: 'Check k again with the answer: does the new pair give the same k?' }, gen: R => {
    const t = R.pick(['dir', 'inv', 'inv', 'invSq', 'dirSq']);
    if (t === 'dir') { const k = R.pick([2, 3, 4, 5, 6, 1.5, 2.5]), y1 = R.pick([4, 6, 8, 10, 12]), y2 = R.pick([5, 7, 9, 14, 15, 18].filter(v => v !== y1)), x1 = k * y1, x2 = k * y2;
      return opt4(R, `x ∝ y, and when y = ${y1}, x = ${nf(x1)}. Then when y = ${y2}, x = ?`, nf(x2), [nf(x1 * y1 / y2), nf(x1 + y2 - y1), nf(y2 / k), nf(x2 * 2)],
        ['x ∝ y, so x = ky (k = constant of variation)', `${nf(x1)} = k × ${y1}, so k = ${nf(x1)} ÷ ${y1} = ${nf(k)}`, `x = ${nf(k)} × ${y2} = ${nf(x2)}`]); }
    if (t === 'inv') { const k = R.pick([24, 36, 48, 60, 72, 90, 120, 144]), ds = [2, 3, 4, 5, 6, 8, 9, 10, 12].filter(d => k % d === 0), y1 = R.pick(ds), y2 = R.pick(ds.filter(d => d !== y1)), x1 = k / y1, x2 = k / y2;
      return opt4(R, `x ∝ 1/y, and when y = ${y1}, x = ${x1}. Then when y = ${y2}, x = ?`, `${x2}`, [nf(x1 * y2 / y1), `${k}`, nf(x1 + Math.abs(y1 - y2)), nf(y2 / x1 * k / y1)].filter(w => w !== `${x2}`).concat([nf(x2 * 2), nf(x2 + 1)]),
        ['x ∝ 1/y means x × y = k (the product is constant)', `k = ${x1} × ${y1} = ${k}`, `x × ${y2} = ${k}, so x = ${k} ÷ ${y2} = ${x2}`, `Check: y ${y2 > y1 ? 'increased, so x decreased' : 'decreased, so x increased'} ✓`]); }
    if (t === 'invSq') { const b1 = R.pick([2, 3, 4, 6]), m = R.pick([2, 3]), b2 = b1 * m, a2 = R.pick([1, 2, 3, 4, 5]), a1 = a2 * m * m, k = a1 * b1 * b1;
      return opt4(R, `a varies inversely as b². When b = ${b1}, a = ${a1}. Then when b = ${b2}, a = ?`, `${a2}`, [nf(a1 / m), `${a1 * m * m}`, nf(a1 * m), nf(a1 / (m * m * m))].filter(w => w !== `${a2}`),
        ['a ∝ 1/b² means a × b² = k', `k = ${a1} × ${b1}² = ${a1} × ${b1 * b1} = ${k}`, `a × ${b2}² = ${k} → a × ${b2 * b2} = ${k} → a = ${a2}`, `b became ${m} times, so a is divided by ${m}² = ${m * m}`]); }
    const r1 = R.pick([2, 3, 4, 5]), m = R.pick([2, 3]), A1 = R.pick([12, 20, 28, 36, 44]), A2 = A1 * m * m;
    return opt4(R, `The area of a circle varies directly as the square of its radius. When the radius is ${r1} cm, the area is ${A1} sq cm. What is the area when the radius is ${r1 * m} cm?`, `${A2} sq cm`, [`${A1 * m} sq cm`, `${A1 + m * m} sq cm`, `${A1 * m * m * m} sq cm`, `${nf(A1 / m)} sq cm`],
      ['A ∝ r² means A = k r²', `The radius became ${m} times, so the area becomes ${m}² = ${m * m} times`, `${A1} × ${m * m} = ${A2} sq cm`]);
  } });

  en('n8m_varType', { teach: {
    idea: 'One quantity increases and the other increases in the same proportion → direct variation (x/y constant). One increases and the other decreases in the same proportion → inverse variation (xy constant).',
    easy: 'Ask: "What if I double it?" If the other also doubles, direct variation. If it becomes half, inverse variation.',
    trap: '"One goes up, the other goes down" is not enough. It is inverse variation only if the product stays constant. Age and height is not a variation.',
    tip: 'y = k/x, xy = k and x ∝ 1/y are all forms of inverse variation.' }, gen: R => {
    const D = ['Number of notebooks bought at a fixed rate and their total cost', 'Distance covered and time taken by a vehicle at uniform speed', 'Radius and circumference of a circle', 'Number of days of work and total wages, when the daily wage is fixed'];
    const I = ['Speed of a vehicle and time taken to cover a fixed distance', 'Number of workers and days needed to finish a fixed work', 'Number of animals eating a fixed stock of grain and the days it lasts', 'Length and breadth of a rectangle when its area is constant'];
    if (R.pick([1, 0])) { const inv = R.pick([1, 0]), a = R.pick(inv ? I : D), w = R.shuffle(inv ? D : I).slice(0, 3);
      return opt4(R, `Which of the following pairs is in ${inv ? 'inverse' : 'direct'} variation?`, a, w,
        [inv ? `${a}: when one quantity is doubled, the other becomes half; the product is constant` : `${a}: when one quantity is doubled, the other also doubles; the ratio is constant`, `The other pairs are in ${inv ? 'direct variation (both increase together)' : 'inverse variation (one increases, the other decreases)'}`]); }
    const k = R.pick([12, 24, 36, 60]);
    return opt4(R, `If x ∝ 1/z, which of the following equations is correct? (k is a constant)`, 'x × z = k', ['x = k × z', 'x + z = k', 'x ÷ z = k'],
      ['x ∝ 1/z means x = k × (1/z) = k/z', 'Multiply both sides by z: x × z = k', `For example k = ${k}: z = 2 gives x = ${k / 2}, z = 4 gives x = ${k / 4}; z is doubled, x is half ✓`]);
  } });

  /* Quadrilaterals: construction and types */
  en('n8m_rhomb', { teach: {
    idea: 'The diagonals of a rhombus are perpendicular bisectors of each other. So half diagonals and the side make a right angled triangle: side² = (d₁/2)² + (d₂/2)². Area = ½ × d₁ × d₂.',
    easy: 'If the half diagonals are 3 and 4, the side is 5 (triplet 3-4-5). Remember 5-12-13, 8-15-17 and 7-24-25 too.',
    trap: 'Do not use Pythagoras on the full diagonals; take the half diagonals. Do not forget ½ in the area.',
    tip: 'Perimeter = 4 × side. From a given area, second diagonal = 2 × area ÷ first diagonal.' }, gen: R => {
    const [h1, h2, s] = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [8, 6, 10]]), d1 = 2 * h1, d2 = 2 * h2, area = d1 * d2 / 2, t = R.pick(['side', 'per', 'area', 'd2']);
    const O = [150, 105], P = { A: [150, 20], B: [270, 105], C: [150, 190], D: [30, 105] };
    const base = b => svg(310, 215, `<polygon points="${['A', 'B', 'C', 'D'].map(k => P[k].join(',')).join(' ')}" fill="#fff7ef" ${INK}/>` + ln(P.A, P.C, 'stroke="#222" stroke-width="1.5"') + ln(P.B, P.D, 'stroke="#222" stroke-width="1.5"') +
      `<polyline points="150,95 160,95 160,105" fill="none" stroke="#222" stroke-width="1.2"/>` + tx(150, 14, 'P') + tx(282, 110, 'Q') + tx(150, 207, 'R') + tx(18, 110, 'S') + tx(140, 122, 'O') + b);
    const fig = base(''), sfig = base(tx(160, 62, `${h1}`, `text-anchor="start" ${HL}`) + tx(210, 100, `${h2}`, HL) + tx(222, 56, `${s}`, HL));
    const pre = `The diagonals of rhombus PQRS are PR = ${d1} cm and QS = ${d2} cm.`;
    const why = ['The diagonals of a rhombus are perpendicular bisectors of each other, so ΔPOQ is a right angled triangle', `PO = ${d1} ÷ 2 = ${h1}, OQ = ${d2} ÷ 2 = ${h2}`, `PQ² = ${h1}² + ${h2}² = ${h1 * h1} + ${h2 * h2} = ${s * s}, so PQ = ${s} cm`];
    let o;
    if (t === 'side') o = opt4(R, `${pre} What is the length of its side?`, `${s} cm`, [`${2 * s} cm`, `${h1 + h2} cm`, `${d1 + d2} cm`, `${nf(Math.sqrt(d1 * d1 + d2 * d2))} cm`], why);
    else if (t === 'per') o = opt4(R, `${pre} What is its perimeter?`, `${4 * s} cm`, [`${s} cm`, `${2 * (d1 + d2)} cm`, `${8 * s} cm`, `${4 * (h1 + h2)} cm`], [...why, `Perimeter = 4 × ${s} = ${4 * s} cm`]);
    else if (t === 'area') o = opt4(R, `${pre} What is its area?`, `${area} sq cm`, [`${d1 * d2} sq cm`, `${s * s} sq cm`, `${area / 2} sq cm`, `${4 * s} sq cm`],
      ['Area of a rhombus = ½ × product of the diagonals (because the diagonals are perpendicular)', `½ × ${d1} × ${d2} = ${area} sq cm`]);
    else o = opt4(R, `The area of a rhombus is ${area} sq cm and one diagonal is ${d1} cm. What is the length of the other diagonal?`, `${d2} cm`, [`${area / d1} cm`, `${area - d1} cm`, `${2 * d2} cm`, `${h2} cm`],
      ['Area = ½ × d₁ × d₂', `${area} = ½ × ${d1} × d₂ → ${area} = ${h1} × d₂`, `d₂ = ${area} ÷ ${h1} = ${d2} cm`]);
    return withFig(o, fig, sfig);
  } });

  en('n8m_quadAng', { teach: {
    idea: 'Opposite angles of a parallelogram are equal and adjacent angles are supplementary (sum 180°). The sum of all four angles of a quadrilateral is 360°.',
    easy: 'Adjacent angles = the two angles on one side (∠A and ∠B). Opposite angles = the ones facing each other (∠A and ∠C).',
    trap: 'Do not take adjacent angles as equal. They are equal (90°) only in a rectangle or a square.',
    tip: 'After finding x, find the angles and check that two adjacent angles add up to 180°.' }, gen: R => {
    const A = R.pick([60, 65, 70, 75, 80, 100, 105, 110, 115, 120]), x = R.pick([5, 10, 15, 20, 25]), adj = R.pick([1, 1, 0]);
    const c1 = R.pick([2, 3, 4]), c2 = R.pick([1, 2, 3, 5].filter(c => c !== c1)), B = adj ? 180 - A : A, k1 = A - c1 * x, k2 = B - c2 * x;
    const e1 = lin(c1, k1), e2 = lin(c2, k2), name = adj ? '∠B' : '∠C';
    const eq = adj ? `(${e1}) + (${e2}) = 180` : `${e1} = ${e2}`;
    const sol = adj ? `${c1 + c2}x${sg(k1 + k2)} = 180 → x = ${x}` : `${c1 - c2 === 1 ? '' : c1 - c2 === -1 ? '−' : c1 - c2}x = ${k2 - k1} → x = ${x}`;
    const wx = []; if (adj && c1 !== c2 && (k2 - k1) % (c1 - c2) === 0) wx.push((k2 - k1) / (c1 - c2)); if (!adj && (180 - k1 - k2) % (c1 + c2) === 0) wx.push((180 - k1 - k2) / (c1 + c2));
    return withFig(opt4(R, `In parallelogram ABCD, ∠A = (${e1})° and ${name} = (${e2})°. Then x = ?`, `${x}`, [...wx.filter(w => w > 0).map(String), `${A}`, `${x + 5}`, `${2 * x}`, `${x + 10}`],
      [adj ? '∠A and ∠B are adjacent angles; adjacent angles of a parallelogram are supplementary' : '∠A and ∠C are opposite angles; opposite angles of a parallelogram are equal', eq, sol, `Check: ∠A = ${A}°, ${name} = ${B}° ${adj ? `(${A} + ${B} = 180 ✓)` : '(equal ✓)'}`]), FG.para(`(${e1})`, `(${e2})`, adj), paraEn(A, B, adj));
  } });

  en('n8m_quadType', { teach: {
    idea: 'Diagonals bisect each other → parallelogram. Also congruent → rectangle. Also perpendicular → rhombus. Congruent + perpendicular bisectors → square. Only one pair of opposite sides parallel → trapezium.',
    easy: 'Square = rectangle + rhombus. It has the properties of both.',
    trap: 'The diagonals of a rhombus are perpendicular bisectors but not congruent. Those of a rectangle are congruent but not perpendicular.',
    tip: 'Tick each property in the question and choose the most exact type that fits all of them.' }, gen: R => {
    const T = [['the diagonals are congruent and are perpendicular bisectors of each other', 'Square'], ['the diagonals are congruent and bisect each other, but are not perpendicular', 'Rectangle'],
      ['the diagonals are perpendicular bisectors of each other, but are not congruent', 'Rhombus'], ['the diagonals bisect each other, but are neither congruent nor perpendicular', 'Parallelogram'], ['only one pair of opposite sides is parallel', 'Trapezium']];
    const [d, a] = R.pick(T), w = T.map(x => x[1]).filter(x => x !== a);
    return opt4(R, `In a quadrilateral ${d}. Which quadrilateral is it?`, a, w, [`"${d[0].toUpperCase() + d.slice(1)}" is exactly the property of a ${a.toLowerCase()}`, a === 'Square' ? 'Congruent diagonals (property of a rectangle) + perpendicular bisectors (property of a rhombus) = square' : a === 'Rectangle' ? 'If the diagonals were perpendicular it would be a square; they are not, so it is a rectangle' : a === 'Rhombus' ? 'If the diagonals were congruent it would be a square; they are not, so it is a rhombus' : a === 'Parallelogram' ? 'They only bisect each other; the special properties of a rectangle or a rhombus are not there' : 'In a parallelogram both pairs are parallel; here there is only one pair']);
  } });

})(typeof window !== 'undefined' ? window : globalThis);
