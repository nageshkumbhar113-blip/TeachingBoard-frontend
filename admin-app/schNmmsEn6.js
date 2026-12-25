// schNmmsEn6.js — 8वी NMMS in English, group 6 (बुद्धिमत्ता): the English of the own calculation kinds of schNmms.js.
// Kinds: n8q_code4 n8q_codeTab n8q_bracket n8q_letArith n8q_pyr n8q_oddNum n8q_cube3 n8q_hex n8q_table
// Each kind: copy its gen from schNmms.js, change ONLY the words. Same R calls in the same order, same numbers, same wrong options
// (so the semi child sees the same question in both languages). Check: node "E:/NMMS PAPERS/notes_src/_tools/engate.cjs" --kinds <key>…
(function (root) {
  'use strict';
  const S = root.SCH, K = S && S.N8K; if (!K) return;
  const { opt4, nf, pickW, EL, conf, valOf, ig, hm, SFNT, r1, svg, tx, INK, ln, dot, withFig, gcd, fr, sg, lin, FG, PAR, ACUTE, AZ, CODE4, OPT, en } = K;

  const HL = 'fill="#b45309" font-weight="700"', and = l => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}`);
  // the names of the rules of CODE4, in the same order as in schNmms.js
  const RULE = ['each letter moves 1 forward', 'each letter moves 2 forward', 'each letter moves 1 back', 'each letter moves 3 back', 'the opposite letter of each (A ↔ Z, B ↔ Y)', 'the word is reversed, then the opposite letter of each',
    '+2 and −1 by turns', '+1, +2, +3, +4 in pairs of letters', 'first the letters in odd places, then those in even places', 'the word is reversed and each letter moves 1 forward'];

  en('n8q_code4', { teach: {
    idea: 'First find the rule of each of the four codes of the given word. The first two or three letters are enough: next or previous letter, opposite letter, reversed word, or changes by turns. Then try each rule on the word asked.',
    easy: 'Opposite pairs: A-Z, B-Y, C-X, D-W, E-V, F-U, G-T, H-S, I-R, J-Q, K-P, L-O, M-N (total 27).',
    trap: 'Do not decide because the first letter matches. Check at least three letters; two rules can give the same first letter.',
    tip: 'Compare the letters of the word and its code. If they are the same letters in new places, the rule is a "change of places".' }, gen: R => {
    const W = ['MULTIPLE', 'TRIANGLE', 'NOTEBOOK', 'COMPUTER', 'HOSPITAL', 'ELEPHANT', 'MOUNTAIN', 'TEACHING', 'BRIGHTEN', 'SCHOLAR', 'PLANETS', 'FARMING'];
    const Q = ['PREMIUM', 'GRAPHIC', 'DRYING', 'LASERJET', 'SUNDAY', 'WINDOW', 'MARKET', 'GARDEN', 'FRIEND', 'CANDLE', 'PENCIL', 'RIVER', 'TABLE', 'SCHOOL'];
    const base = R.pick(W), q = R.pick(Q.filter(x => x !== base)), rules = R.shuffle(CODE4).slice(0, 4), k = R.ri(0, 3), code = rules[k][1](q);
    if (new Set(rules.map(r => r[1](q))).size < 4 || new Set(rules.map(r => r[1](base))).size < 4) return null;
    const show = rules.map((r, i) => `(${i + 1}) ${r[1](base)}`).join('  ');
    return opt4(R, `In a code language the word ${base} is written in four ways: ${show}. In which of these ways is ${q} written as ${code}?`, `Way (${k + 1})`, [0, 1, 2, 3].filter(i => i !== k).map(i => `Way (${i + 1})`), [
      ...rules.map((r, i) => `(${i + 1}) ${base} → ${r[1](base)}: ${RULE[CODE4.indexOf(r)]}`), `Use the rule of way (${k + 1}) on ${q}: ${q} → ${code} ✓`], ['Way (1)', 'Way (2)', 'Way (3)', 'Way (4)']);
  } });

  en('n8q_codeTab', { teach: {
    idea: 'The letters of a word and the digits of its code are not in the same order. Match the letter common to two words with the digit common to their codes. This gives the digit of each letter one by one.',
    easy: 'Count in how many words a letter comes. The digit that comes in the same codes is most likely its digit.',
    trap: 'Do not give the first digit of the code to the first letter of the word. The digits are in a changed order.',
    tip: 'When all the letters are fixed, write the digits in the order of the letters of the word asked.' }, gen: R => {
    const L = R.shuffle('AEIMOPRSTWY'.split('')).slice(0, 7), D = R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 7), M = Object.fromEntries(L.map((l, i) => [l, D[i]]));
    const words = []; for (let k = 0; k < 40 && words.length < 4; k++) { const w = R.shuffle(L).slice(0, 3); if (!words.some(x => x.join() === w.join())) words.push(w); }
    const enc = w => R.shuffle(w.map(c => M[c])).join('');
    const rows = words.map(w => [w.join(''), enc(w)]);
    const sets = rows.map(([w, c]) => [w.split(''), c.split('').map(Number)]), letters = [...new Set(words.flat())], sols = [];
    const fit = (i, A, used) => { if (sols.length > 2) return; if (i === letters.length) { sols.push({ ...A }); return; }
      for (const d of D) { if (used.has(d)) continue; A[letters[i]] = d; if (sets.every(([w, c]) => { const ds = w.filter(x => x in A).map(x => A[x]); return ds.every(x => c.includes(x)) && new Set(ds).size === ds.length; })) { used.add(d); fit(i + 1, A, used); used.delete(d); } delete A[letters[i]]; } };
    fit(0, {}, new Set());
    const ask = R.shuffle(letters).slice(0, 3); if (sols.length < 1) return null;
    const codeOf = s => ask.map(c => s[c]).join(''); if (new Set(sols.map(codeOf)).size !== 1) return null;
    const a = codeOf(M), w = [ask.map(c => M[c]).reverse().join(''), [M[ask[1]], M[ask[0]], M[ask[2]]].join(''), [M[ask[0]], M[ask[2]], M[ask[1]]].join(''), ask.map(c => (M[c] % 9) + 1).join('')];
    const steps = letters.filter(c => ask.includes(c)).map(c => { const inW = rows.filter(([x]) => x.includes(c)); return `${c}: ${and(inW.map(([x, y]) => `${x} (${y})`))} — ${inW.length > 1 ? 'common digit' : 'its digit is'} ${M[c]}`; });
    return opt4(R, `The codes of the words in column I are in column II, but the digits are not in the order of the letters: ${rows.map(([x, y]) => `${x} – ${y}`).join(', ')}. Then ${ask.join('')} = ?`, a, w, [...steps, `So ${ask.join('')} = ${a}`]);
  } });

  en('n8q_bracket', { teach: {
    idea: 'In groups like a (b) c, find the rule of the number in brackets from the first two groups: sum, difference, average, half the difference, sum of digits, sum of cube roots, or the sum written in reverse. Then use it on the third group.',
    easy: 'First find the sum and the difference. If they do not fit, look at the digits (sum of digits, reversed digits) and at cubes and squares.',
    trap: 'A rule that fits only one group is not enough. It must be right in both examples.',
    tip: 'If the numbers are 8, 27, 64, 125 and so on, think of cube roots.' }, gen: R => {
    const ds = n => String(n).split('').reduce((a, b) => a + +b, 0), rev = n => +String(n).split('').reverse().join('');
    const RU = [
      ['sum of the two numbers', (a, c) => a + c, () => [R.ri(11, 60), R.ri(11, 60)]],
      ['smaller number taken away from the bigger', (a, c) => Math.abs(a - c), () => [R.ri(40, 99), R.ri(10, 39)]],
      ['average of the two', (a, c) => (a + c) / 2, () => { const a = R.ri(10, 80); return [a, a + 2 * R.ri(2, 15)]; }],
      ['half of the difference', (a, c) => Math.abs(a - c) / 2, () => { const c = R.ri(10, 40); return [c + 2 * R.ri(3, 25), c]; }],
      ['sum of the digits of both numbers', (a, c) => ds(a) + ds(c), () => [R.ri(12, 98), R.ri(12, 98)]],
      ['sum of the cube roots', (a, c) => Math.round(Math.cbrt(a) + Math.cbrt(c)), () => R.shuffle([8, 27, 64, 125, 216, 343, 512, 729]).slice(0, 2)],
      ['add the two and write the digits of the sum in reverse', (a, c) => rev(a + c), () => { for (;;) { const a = R.ri(12, 60), c = R.ri(12, 38), s = a + c; if (s < 100 && s % 10 && s % 11 && Math.floor(s / 10) !== s % 10) return [a, c]; } }]];
    const k = R.ri(0, RU.length - 1), [nm, f, g] = RU[k], G = [g(), g(), g()].map(([a, c]) => [a, f(a, c), c]);
    if (G.some(x => !Number.isInteger(x[1]) || x[1] < 0) || new Set(G.map(x => x[1])).size < 3) return null;
    const ans = G[2][1], others = RU.filter((_, i) => i !== k).map(([, h]) => h(G[2][0], G[2][2])).filter(v => Number.isInteger(v) && v >= 0 && v !== ans);
    if (RU.some((r, i) => i !== k && G.slice(0, 2).every(([a, b, c]) => r[1](a, c) === b))) return null;
    return opt4(R, `${G.map(([a, b, c], i) => `${a} (${i === 2 ? '?' : b}) ${c}`).join('  ')}`, `${ans}`, [...others, ans + 1, ans + 10].map(String),
      [`Rule: ${nm}`, ...G.slice(0, 2).map(([a, b, c]) => `${a}, ${c} → ${b} ✓`), `Third group: ${G[2][0]}, ${G[2][2]} → ${ans}`]);
  } });

  en('n8q_letArith', { teach: {
    idea: 'BBB = B × 111 = B × 3 × 37. So one of the two 2-digit numbers is 37 or 74 (37 × 2). The other comes from the factors that are left. Check that both numbers end in the same digit (P).',
    easy: 'Units digit trick: the units digit of P × P is B. Take 37, then P = 7 and 7 × 7 = 49, so B = 9 and 999 ÷ 37 = 27. Remember 27 × 37 = 999.',
    trap: 'Different letters mean different digits. Do not give the same digit to two letters.',
    tip: 'When you get the answer, do the full multiplication and see that it gives BBB.' }, gen: R => {
    const S = []; for (let b = 1; b <= 9; b++) for (let x = 10; x <= 99; x++) { const n = 111 * b; if (n % x) continue; const y = n / x; if (y < 10 || y > 99 || x % 10 !== y % 10 || x >= y) continue;
      const A = Math.floor(x / 10), D = Math.floor(y / 10), P = x % 10; if (new Set([A, D, P, b]).size === 4) S.push([A, D, P, b]); }
    let [A, D, P, B] = R.pick(S); if (R.pick([0, 1])) [A, D] = [D, A];
    const ask = R.pick(['P', 'A', 'D', 'B', 'sum']), val = { P, A, D, B, sum: 10 * A + P + 10 * D + P }[ask], nm = { P: 'P', A: 'A', D: 'D', B: 'B', sum: 'AP + DP' }[ask], other = ask === 'A' ? D : ask === 'D' ? A : -1;
    const W = ask === 'sum' ? [val + 10, val - 10, val + 1, 10 * A + 10 * D + P, 111 * B / 37] : [val + 1, val + 2, val + 3, val - 1, val - 2, P === val ? 4 : P, B === val ? 6 : B];
    const how = { P: 'From the options: one number must be 37, so P = 7. Look for 7', B: 'From the options: P = 7 → 7 × 7 = 49 ends in 9, so B = 9', sum: 'From the options: 27 + 37 = 64. Look for 64',
      A: `From the options: AP and DP are 27 and 37, so A is 2 or 3. Only ${val} is in the options (${other} is not), so A = ${val}`, D: `From the options: AP and DP are 27 and 37, so D is 2 or 3. Only ${val} is in the options (${other} is not), so D = ${val}` }[ask];
    return opt4(R, `Each letter stands for a different digit from 0 to 9. If AP × DP = BBB, what is the value of ${nm}?`, `${val}`, W.filter(v => v >= 0 && v !== val && v !== other && (ask === 'sum' || v <= 9)).map(String),
      ['BBB = B × 111 and 111 = 3 × 37, so BBB = B × 3 × 37', '37 is a prime number, so one of the two numbers must be 37 or 74 (37 × 2); 37 × 3 = 111 has three digits',
        'If we take 74, P = 4 and the other number = 3B ÷ 2, one of 3, 6, 9, 12: none has two digits and ends in 4 ✗', 'So one number is 37 and P = 7; the other = 3 × B and must end in 7 → 3 × 9 = 27, so B = 9',
        `Check: P × P = 7 × 7 = 49, units digit 9 = B ✓; ${10 * A + P} × ${10 * D + P} = ${111 * B} ✓`, `So A = ${A}, D = ${D}, P = ${P}, B = ${B}`, ask === 'sum' ? `AP + DP = ${10 * A + P} + ${10 * D + P} = ${val}` : `${nm} = ${val}`, how]);
  } });

  en('n8q_pyr', { teach: {
    idea: 'See the shape in which the letters are taken from one place of the pyramid: a level row, a slanting line or a triangle. Use the same shape and the same reading order from the second given letter.',
    easy: 'Show with your finger where the first letter is and which way the next one lies: along the row, in the row below or in the row above.',
    trap: 'The rows are written in turns from the left and from the right. The place in the pyramid matters, not the order of the alphabet.',
    tip: 'When you pick an answer, trace that shape once in the pyramid with your finger.' }, gen: R => {
    const N = 7, dig = R.pick([0, 0, 1]), start = R.ri(0, 25), rows = []; let t = start;
    for (let r = 1; r <= N; r++) { const row = []; for (let c = 0; c < r; c++) row.push(dig ? String((t++) % 10) : AZ[(t++) % 26].toLowerCase()); rows.push(r % 2 ? row : row.reverse()); }
    const SH = [['3 places along the row, left to right', [[0, 0], [0, 1], [0, 2]]], ['3 places slanting down to the left', [[0, 0], [1, 0], [2, 0]]], ['3 places slanting down to the right', [[0, 0], [1, 1], [2, 2]]], ['a triangle: one above, two below', [[0, 0], [1, 0], [1, 1]]]];
    const [snm, sh0] = R.pick(SH), ok = (r, c) => sh0.every(([dr, dc]) => r + dr < N && c + dc >= 0 && c + dc <= r + dr), at = (r, c) => sh0.map(([dr, dc]) => rows[r + dr][c + dc]).join('');
    const spots = []; for (let r = 0; r < N; r++) for (let c = 0; c <= r; c++) if (ok(r, c)) spots.push([r, c]);
    if (spots.length < 4) return null; const [p1, p2] = R.shuffle(spots).slice(0, 2); if (at(...p1) === at(...p2)) return null;
    const ans = at(...p2), wr = [ans.split('').reverse().join(''), ...R.shuffle(spots).filter(s => at(...s) !== ans).slice(0, 2).map(s => at(...s)), rows[p2[0]].slice(0, 3).join('')].filter(w => w !== ans);
    const W2 = 26, base = (hl, col) => svg(N * W2 + 20, N * 24 + 12, rows.map((row, r) => row.map((ch, c) => { const x = 10 + (N - 1 - r) * W2 / 2 + c * W2 + W2 / 2, y = 22 + r * 24, on = hl && hl.some(([rr, cc]) => rr === r && cc === c);
      return (on ? `<circle cx="${x}" cy="${y - 5}" r="11" fill="${col}"/>` : '') + tx(x, y, ch, on ? 'font-weight="700"' : ''); }).join('')).join(''));
    const cells = p => sh0.map(([dr, dc]) => [p[0] + dr, p[1] + dc]);
    const fig = base(cells(p1), '#e5e7eb'), sfig = base([...cells(p1), ...cells(p2)], '#fde7cf');
    return withFig(opt4(R, `Look at the pyramid of ${dig ? 'digits' : 'letters'} in the figure. ${at(...p1)} : ? — Which group starts from ${rows[p2[0]][p2[1]]} and has the same shape as ${at(...p1)}?`, ans, wr,
      [`${at(...p1)}: ${snm} (grey in the figure)`, `The same shape and order from ${rows[p2[0]][p2[1]]}: ${ans}`]), fig, sfig);
  } });

  en('n8q_oddNum', { teach: {
    idea: 'Three numbers share one property: all divisible by one number (7, 9, 17 and so on), all prime, all perfect squares or cubes, or a pair like n and n³ (2 | 8, 4 | 64). The number without it is the odd one.',
    easy: 'For 9, see whether the sum of digits is divisible by 9. To test a prime, divide by the primes up to its square root (133 = 7 × 19).',
    trap: 'Do not stop at odd or even. The paper mostly uses divisors, squares, cubes or a link between the digits.',
    tip: 'Write the factors of all four numbers. The rule then shows itself quickly.' }, gen: R => {
    const isP = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
    const sm = n => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return d; return n; }, Q = 'Which of the following numbers is the odd one out?';
    const t = R.pick(['div', 'div', 'prime', 'sq', 'cube', 'acube']);
    if (t === 'div') { const k = R.pick([7, 9, 11, 13, 17]), good = R.shuffle([...Array(60)].map((_, i) => k * (i + 8)).filter(v => v < 1000)).slice(0, 3);
      let bad; do bad = R.ri(100, 999); while (bad % k === 0 || good.includes(bad));
      return opt4(R, Q, `${bad}`, good.map(String), [`${good.join(', ')}: each is exactly divisible by ${k} (${good.map(g => `${g} = ${k} × ${g / k}`).join(', ')})`, `${bad} ÷ ${k} → remainder ${bad % k}, so ${bad} is the odd one`]); }
    if (t === 'prime') { const P = R.shuffle([101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199]), B = R.pick([119, 133, 143, 161, 187, 169, 121, 209, 221, 247]);
      const three = P.slice(0, 3), odd = R.pick([1, 0]);
      if (odd) return opt4(R, Q, `${B}`, three.map(String), [`${three.join(', ')}: prime numbers (no divisor except 1 and itself)`, `${B} = ${sm(B)} × ${B / sm(B)}, so it is composite: the odd one`]);
      const C = R.shuffle([119, 133, 143, 161, 187, 169, 121, 209, 221, 247]).slice(0, 3), p = P[3];
      return opt4(R, Q, `${p}`, C.map(String), [`${C.map(c => `${c} = ${sm(c)} × ${c / sm(c)}`).join(', ')}: composite numbers`, `${p} has no divisor except 1 and ${p}: it is prime, so it is the odd one`]); }
    if (t === 'sq' || t === 'cube') { const e = t === 'sq' ? 2 : 3, base = R.shuffle(e === 2 ? [13, 14, 15, 16, 17, 18, 19, 21, 23, 24, 25, 27] : [4, 5, 6, 7, 8, 9, 11, 12]).slice(0, 3), good = base.map(b => b ** e), n = R.pick(base) ** e + R.pick([1, -1, 2]);
      return opt4(R, Q, `${n}`, good.map(String), [`${good.map((g, i) => `${g} = ${base[i]}${e === 2 ? '²' : '³'}`).join(', ')}: perfect ${e === 2 ? 'squares' : 'cubes'}`, `${n} is not a perfect ${e === 2 ? 'square' : 'cube'}, so it is the odd one`]); }
    const ns = R.shuffle([2, 3, 4, 5, 6, 7, 9]).slice(0, 4), good = ns.slice(0, 3).map(a => `${a}${a ** 3}`), m = ns[3], bad = `${m}${m * m}`;
    return opt4(R, Q, bad, good, [`${good.map((g, i) => `${g} = ${ns[i]} | ${ns[i] ** 3} (${ns[i]} and its cube)`).join(', ')}`, `${bad} = ${m} | ${m * m}: here we have the square of ${m}, not its cube, so it is the odd one`]);
  } });

  en('n8q_cube3', { teach: {
    idea: 'Opposite faces of an n × n × n cube have the same colour, so each colour is on two opposite faces. Corners (8) have three colours. Edge cubes (12 edges × (n − 2)) have two. Face-middle cubes (6 × (n − 2)²) have one. Inside cubes (n − 2)³ have none.',
    easy: 'Two different colours meet on an edge. Each pair of colours meets on 4 edges, so "only these two colours" = 4 × (n − 2).',
    trap: 'The two faces of one colour are opposite, so they never touch: "two red faces" gives 0 cubes. If "both colours" is asked, count the 8 corners too.',
    tip: 'Check: 8 + 12(n − 2) + 6(n − 2)² + (n − 2)³ = n³.' }, gen: R => {
    const EC = { 'लाल': 'red', 'निळा': 'blue', 'पिवळा': 'yellow' }, say = x => String(x).replace(/लाल|निळा|पिवळा/g, c => EC[c]);
    const n = R.pick([3, 4, 4, 5]), m = n - 2, C = R.shuffle(['red', 'blue', 'yellow']), t = R.pick(['none', 'only2', 'both2', 'two', 'one1', 'any', 'max3', 'atleast2']);
    const Q = {
      none: ['How many cubes have no painted face?', m ** 3, [`Inside cubes = (n − 2)³ = ${m}³ = ${m ** 3}`]],
      only2: [`How many cubes have only the two colours ${C[0]} and ${C[1]}?`, 4 * m, [`${C[0]} and ${C[1]} faces meet on 4 edges`, `Each edge has ${m} cubes without the corners`, `4 × ${m} = ${4 * m}`]],
      both2: [`How many cubes have both ${C[0]} and ${C[1]}? (The third colour may also be there.)`, 4 * m + 8, [`Edge cubes without corners: 4 × ${m} = ${4 * m}`, 'All 8 corners have three colours, so they have both of these too: 8', `${4 * m} + 8 = ${4 * m + 8}`]],
      two: [`How many cubes have ${C[0]} on two faces?`, 0, [`The two ${C[0]} faces are opposite each other, so they never touch`, 'So no small cube can have two faces of the same colour: 0']],
      one1: [`How many cubes have only one face ${C[0]} and all other faces without colour?`, 2 * m * m, [`There are 2 ${C[0]} faces; the middle part of each has ${m} × ${m} = ${m * m} cubes`, `2 × ${m * m} = ${2 * m * m}`]],
      any: [`How many cubes have ${C[0]} on at least one face?`, 2 * n * n, [`There are 2 opposite ${C[0]} faces, each with ${n} × ${n} = ${n * n} cubes`, `The two faces share no cube: 2 × ${n * n} = ${2 * n * n}`]],
      max3: ['How many cubes have at most 3 painted faces?', n ** 3, ['No cube has more than 3 painted faces (even a corner has 3)', `So all the cubes: ${n}³ = ${n ** 3}`]],
      atleast2: ['How many cubes have at least two painted faces?', 12 * m + 8, [`Two painted faces: 12 edges × ${m} = ${12 * m}`, 'Three painted faces: 8 corners', `${12 * m} + 8 = ${12 * m + 8}`]] }[t];
    const [q, a, steps] = Q, W = [m ** 3, 4 * m, 4 * m + 8, 8, 6 * m * m, 12 * m, 2 * m * m, 2 * n * n, n * n, n ** 3, 12 * m + 8, 24].filter(v => v !== a);
    const PICK = { none: () => false, two: () => false, max3: () => true, atleast2: c => c.size >= 2, only2: c => c.size === 2 && c.has(C[0]) && c.has(C[1]), both2: c => c.has(C[0]) && c.has(C[1]), one1: c => c.size === 1 && c.has(C[0]), any: c => c.has(C[0]) }[t];
    const NOTE = { none: `Inside cubes: (n − 2)³ = ${m ** 3}`, two: 'Same colour = opposite faces', max3: 'Count all the cubes', atleast2: 'Marked = edges and corners', only2: `Marked = only ${C[0]} + ${C[1]}`, both2: `Marked = both ${C[0]} and ${C[1]}`, one1: `Marked = only ${C[0]}`, any: `Marked = all with ${C[0]}` }[t];
    const s = 22, top = (x0, y0) => { let b = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = x0 + j * s + i * s * 0.5, y = y0 - i * s * 0.5;
      b += `<polygon points="${x},${y} ${x + s},${y} ${x + s * 1.5},${y - s * 0.5} ${x + s * 0.5},${y - s * 0.5}" fill="#fde68a" stroke="#222" stroke-width="1"/>`; } return b; };
    const X0 = 20, Y0 = 30 + n * s * 0.5, front = Array.from({ length: n * n }, (_, k) => `<rect x="${X0 + (k % n) * s}" y="${Y0 + Math.floor(k / n) * s}" width="${s}" height="${s}" fill="#fca5a5" stroke="#222" stroke-width="1"/>`).join('');
    const side = Array.from({ length: n * n }, (_, k) => { const i = k % n, j = Math.floor(k / n), x = X0 + n * s + i * s * 0.5, y = Y0 + j * s - i * s * 0.5;
      return `<polygon points="${x},${y} ${x + s * 0.5},${y - s * 0.5} ${x + s * 0.5},${y + s * 0.5} ${x},${y + s}" fill="#93c5fd" stroke="#222" stroke-width="1"/>`; }).join('');
    const fig = svg(X0 * 2 + n * s * 1.5 + 70, Y0 + n * s + 14, top(X0, Y0) + front + side + tx(X0 + n * s * 1.5 + 40, 30, 'yellow', 'font-size="11"') + tx(X0 + n * s / 2, Y0 + n * s + 12, 'red', 'font-size="11"') + tx(X0 + n * s * 1.5 + 40, Y0 + n * s / 2, 'blue', 'font-size="11"'));
    return withFig(opt4(R, `A wooden cube of size ${n} × ${n} × ${n} is painted red, blue and yellow so that opposite faces have the same colour. It is then cut into ${n ** 3} cubes of size 1 × 1 × 1. ${q}`, `${a}`, W.map(String), [`Small cubes: n = ${n}, so n − 2 = ${m}`, ...steps]), fig, say(FG.cube3(n, c => PICK(new Set([...c].map(say))), NOTE)));
  } });

  en('n8q_hex', { teach: {
    idea: 'All sit facing the centre of the table. First put the sure facts (opposite, neighbours) in a figure. When a person faces the centre, the left hand is on the clockwise side, seen from above.',
    easy: 'With six places, the opposite place is three places ahead. Put one person at the top and fix the others around.',
    trap: 'The left side of a person facing the centre is not always the left side of you who look at the paper.',
    tip: 'When every fact is in the figure, the names left over go to the empty places. At the end check all the facts again.' }, gen: R => {
    const NM = R.shuffle(['Farida', 'Isha', 'Deepika', 'Sameera', 'Babita', 'Antara', 'Neha', 'Pooja']).slice(0, 6), pos = R.shuffle([0, 1, 2, 3, 4, 5]), at = {}; NM.forEach((x, i) => { at[x] = pos[i]; });
    const who = p => NM.find(x => at[x] === ((p % 6) + 6) % 6);
    const all = []; for (const x of NM) { all.push(['opp', x, who(at[x] + 3)]); all.push(['left', x, who(at[x] + 1)]); all.push(['both', x, who(at[x] + 1), who(at[x] - 1)]); }
    const holds = (c, A) => c[0] === 'opp' ? (A[c[1]] + 3) % 6 === A[c[2]] : c[0] === 'left' ? (A[c[1]] + 1) % 6 === A[c[2]] : new Set([(A[c[1]] + 1) % 6, (A[c[1]] + 5) % 6]).size && [A[c[2]], A[c[3]]].sort().join() === [(A[c[1]] + 1) % 6, (A[c[1]] + 5) % 6].sort().join();
    const perms = []; const rest = NM.slice(1); const pm = (arr, p) => { if (!arr.length) { perms.push(p); return; } arr.forEach((v, i) => pm([...arr.slice(0, i), ...arr.slice(i + 1)], [...p, v])); }; pm(rest, []);
    const sols = cl => perms.map(p => { const A = { [NM[0]]: 0 }; p.forEach((x, i) => { A[x] = i + 1; }); return A; }).filter(A => cl.every(c => holds(c, A)));
    let clues = []; for (const c of R.shuffle(all)) { if (sols(clues).length === 1) break; if (sols([...clues, c]).length < sols(clues).length) clues.push(c); }
    if (sols(clues).length !== 1 || clues.length > 5) return null;
    const txt = c => c[0] === 'opp' ? `${c[1]} and ${c[2]} sit opposite each other` : c[0] === 'left' ? `${c[2]} is to the left of ${c[1]}` : `${c[1]} has ${c[2]} on one side and ${c[3]} on the other`;
    const t = R.pick(['opp', 'swapOpp', 'swap2']), x = R.pick(NM);
    let q, a, st, fin = at;
    if (t === 'opp') { a = who(at[x] + 3); q = `Who sits opposite ${x}?`; st = [`Opposite place = three places ahead: opposite ${x} is ${a}`]; }
    else if (t === 'swapOpp') {
      const B = {}; NM.forEach(z => { B[z] = (at[z] + 3) % 6; }); const y2 = NM.find(z => B[z] === (B[x] + 2) % 6), mid = NM.find(z => B[z] === (B[x] + 1) % 6); a = mid; fin = B;
      q = `If each one changes places with the person opposite, who will be between ${x} and ${y2}?`; st = ['Each one moves three places ahead, so the whole ring turns half-way and the neighbours stay the same', `In the first seating ${a} was between ${x} and ${y2}, so it is still ${a}`]; }
    else { const [p1, p2] = R.shuffle(NM).slice(0, 2), B = { ...at }; [B[p1], B[p2]] = [at[p2], at[p1]]; fin = B; const s0 = R.pick([0, 1, 2, 3, 4, 5]), L = NM.find(z => B[z] === s0), Rr = NM.find(z => B[z] === (s0 + 2) % 6); a = NM.find(z => B[z] === (s0 + 1) % 6);
      q = `If only ${p1} and ${p2} change places in the first seating, who will be between ${L} and ${Rr}?`; st = [`${p1} goes to the place of ${p2}, and ${p2} to the place of ${p1}; all the others stay`, `The place between ${L} and ${Rr} now has ${a}`]; }
    const W = NM.filter(z => z !== a);
    const ang = k => -Math.PI / 2 + k * Math.PI / 3, P6 = [0, 1, 2, 3, 4, 5].map(k => [150 + 70 * Math.cos(ang(k)), 110 + 70 * Math.sin(ang(k))]);
    const sfig = svg(300, 220, `<polygon points="${P6.map(p => p.map(r1).join(',')).join(' ')}" fill="#fff7ef" ${INK}/>` + NM.map(z => { const k = fin[z], x0 = 150 + 98 * Math.cos(ang(k)), y0 = 114 + 96 * Math.sin(ang(k)); return tx(x0, y0, z, `font-size="12" ${z === a ? HL : ''}`); }).join('') + tx(150, 114, 'facing the centre', 'font-size="10" fill="#666"'));
    return withFig(opt4(R, `${and(NM)} sit at the six corners of a hexagonal table, facing the centre. ${clues.map(txt).join('. ')}. ${q}`, a, W,
      ['The seating from all the facts (see the answer figure; from above, the left side is clockwise):', ...clues.map(c => `${txt(c)} ✓`), ...st]), '', sfig);
  } });

  en('n8q_table', { teach: {
    idea: 'Draw a table with names in rows and subjects in columns. Put ✓ or ✗ for each fact. Fill facts like "all except" or "only two" at the end.',
    easy: 'When you read the question, look only at that row or that column of the table. You need not read the whole puzzle again.',
    trap: 'If "did not get" is asked, pick the name with ✗. If two subjects are asked, there must be ✓ in both columns.',
    tip: 'When the table is full, see that the number of ✓ in each subject agrees with the facts.' }, gen: R => {
    const P = R.shuffle(['Raj', 'Sangeeta', 'Alka', 'Vaibhav', 'Prasad', 'Nisha', 'Vijay']).slice(0, 5), S2 = R.shuffle(['Mathematics', 'History', 'Science', 'English', 'Geography']).slice(0, 4);
    const T = S2.map(() => { let r; do r = P.map(() => R.pick([0, 1])); while (r.every(Boolean) || !r.some(Boolean)); return r; });
    const has = (si, pi) => T[si][pi], list = si => P.filter((_, pi) => has(si, pi)), not = si => P.filter((_, pi) => !has(si, pi));
    const info = S2.map((s, si) => (not(si).length === 1 ? `All except ${not(si)[0]} got a first class in ${s}` : `${and(list(si))} got a first class in ${s}`));
    const t = R.pick(['no', 'count', 'both']); let q, a, W, st;
    if (t === 'no') { const si = R.ri(0, 3); if (not(si).length !== 1) return null; a = not(si)[0]; q = `Who did not get a first class in ${S2[si]}?`; W = list(si); st = [`In the ${S2[si]} column only ${a} has ✗`]; }
    else if (t === 'count') { const pi = R.ri(0, 4), c = S2.filter((_, si) => has(si, pi)).length; a = `${c}`; q = `In how many subjects did ${P[pi]} get a first class?`; W = [c + 1, c - 1, c + 2, 4 - c].filter(v => v >= 0 && v !== c && v <= 4).map(String);
      st = [`Row of ${P[pi]}: ${S2.map((s, si) => `${s} ${has(si, pi) ? '✓' : '✗'}`).join(', ')}`, `✓ = ${c}`]; }
    else { const [s1, s2] = R.shuffle([0, 1, 2, 3]).slice(0, 2), bothP = P.filter((_, pi) => has(s1, pi) && has(s2, pi)); if (bothP.length !== 2) return null; a = bothP.join(' and ');
      const pairs = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) pairs.push(`${P[i]} and ${P[j]}`); W = R.shuffle(pairs.filter(x => x !== a && x !== bothP.slice().reverse().join(' and ')));
      q = `Who got a first class in both ${S2[s1]} and ${S2[s2]}?`; st = [`${S2[s1]}: ${list(s1).join(', ')}`, `${S2[s2]}: ${list(s2).join(', ')}`, `In both lists: ${a}`]; }
    return opt4(R, `Results of ${and(P)}: ${info.join('. ')}. ${q}`, a, W, ['Table: ' + P.map((p, pi) => `${p}: ${S2.filter((_, si) => has(si, pi)).join(', ') || 'none'}`).join('; '), ...st]);
  } });

})(typeof window !== 'undefined' ? window : globalThis);
