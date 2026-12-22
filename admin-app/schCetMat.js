/* ════════════════════════════════════════
   schCetMat.js — MHT-CET Mathematics (Paper I, 2 marks each): Std XII Part 1 + Part 2 (whole) and the Std XI chapters
   of the syllabus. Own question forms (2025 paper forms); results as in the Balbharati English books.
   Every answer is computed exactly (fractions, surds) so exactly one option is right.
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const S = root.SCH, C = S && S.CETKIT; if (!C) return;
  const { fmt, q4, pick, kind, sup } = C;
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  // p/q in lowest terms with the sign in front ("−3/4", "5")
  const fr = (p, q = 1) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; p /= g; q /= g; const s = p < 0 ? '−' : ''; return q === 1 ? `${s}${Math.abs(p)}` : `${s}${Math.abs(p)}/${q}`; };
  const sg = (n, first) => (first ? (n < 0 ? `−${-n}` : `${n}`) : (n < 0 ? ` − ${-n}` : ` + ${n}`));
  const term = (c, v, first) => { if (!c) return ''; const a = Math.abs(c), s = c < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + '); return `${s}${a === 1 && v ? '' : a}${v}`; };
  const poly = ts => { let out = '', first = true; for (const [c, v] of ts) { if (!c) continue; out += term(c, v, first); first = false; } return out || '0'; };
  // √n simplified: k√m
  const surd = n => { let k = 1, m = n; for (let d = 2; d * d <= m; d++) while (m % (d * d) === 0) { m /= d * d; k *= d; } return m === 1 ? `${k}` : `${k === 1 ? '' : k}√${m}`; };
  const C2 = (n, r) => { let x = 1; for (let i = 1; i <= r; i++) x = x * (n - r + i) / i; return Math.round(x); };
  const fact = n => (n <= 1 ? 1 : n * fact(n - 1));

  /* ═════════════ Std XII — Part 1 ═════════════ */
  /* ── Mathematical Logic ── */
  const EXPR = [['p ∧ q', (p, q) => p && q], ['p ∨ q', (p, q) => p || q], ['p → q', (p, q) => !p || q], ['p ↔ q', (p, q) => p === q], ['~p ∧ q', (p, q) => !p && q], ['p ∧ ~q', (p, q) => p && !q],
    ['~p ∨ q', (p, q) => !p || q], ['~(p ∨ q)', (p, q) => !(p || q)], ['~(p ∧ q)', (p, q) => !(p && q)], ['q → p', (p, q) => !q || p], ['~p → ~q', (p, q) => p || !q], ['~q ∧ ~p', (p, q) => !p && !q]];
  kind('cm_log_truth', 'Logic: truth value of compound statements', (R, L) => {
    const p = R.r() < 0.5, q = R.r() < 0.5, T = x => (x ? 'T' : 'F'), ev = R.shuffle(EXPR), want = R.r() < 0.5;
    const right = ev.find(e => e[1](p, q) === want), wrong = ev.filter(e => e[1](p, q) !== want).slice(0, 3); if (!right || wrong.length < 3) return null;
    return q4(R, `If p is ${p ? 'true' : 'false'} and q is ${q ? 'true' : 'false'}, which of the following statements is ${want ? 'TRUE' : 'FALSE'}?`, right[0], wrong.map(e => e[0]),
      [`Put p = ${T(p)}, q = ${T(q)} in each: ${[right, ...wrong].map(e => `${e[0]} = ${T(e[1](p, q))}`).join('; ')}.`, `Only ${right[0]} is ${want ? 'T' : 'F'}.`]);
  }, { idea: 'A compound statement’s truth comes only from the truth of its parts and the connective.', easy: 'p → q is false only when p is T and q is F; p ↔ q is true when both are alike.', trap: 'Treating p → q as false when p is false (it is then true).', tip: 'Write T/F under each part, then combine.' });
  const NEG = [['p ∧ q', '~p ∨ ~q', ['~p ∧ ~q', 'p ∨ q', '~p ∧ q']], ['p ∨ q', '~p ∧ ~q', ['~p ∨ ~q', 'p ∧ q', 'p ∧ ~q']], ['p → q', 'p ∧ ~q', ['~p → ~q', '~p ∨ q', 'q → p']], ['p ↔ q', '(p ∧ ~q) ∨ (q ∧ ~p)', ['(p ∧ q) ∨ (~p ∧ ~q)', '~p ↔ ~q', 'p ∧ ~q']],
    ['p ∧ ~q', '~p ∨ q', ['~p ∧ q', 'p ∨ ~q', 'p → ~q']], ['~p ∨ q', 'p ∧ ~q', ['~p ∧ q', 'p ∨ ~q', '~p → q']], ['∀ x ∈ A, P(x)', '∃ x ∈ A such that ~P(x)', ['∀ x ∈ A, ~P(x)', '∃ x ∈ A such that P(x)', 'no x ∈ A has P(x)']]];
  kind('cm_log_neg', 'Logic: negation (De Morgan, implication, quantifiers)', (R, L) => {
    const [e, n, w] = pick(R, NEG);
    return q4(R, `The negation of ${e} is`, n, w, [`De Morgan: ~(p ∧ q) ≡ ~p ∨ ~q, ~(p ∨ q) ≡ ~p ∧ ~q; and ~(p → q) ≡ p ∧ ~q; ~(∀) ≡ ∃ … not.`, `So ~(${e}) ≡ ${n}.`]);
  }, { idea: 'Negating swaps ∧ and ∨ and negates each part; "if p then q" is broken only by "p and not q".', easy: '~(p → q) ≡ p ∧ ~q.', trap: 'Writing ~p → ~q for the negation of p → q (that is the inverse, not the negation).', tip: 'Check with p = T, q = F.' });

  /* ── Matrices ── */
  const M2 = m => `[${m[0]} ${m[1]} ; ${m[2]} ${m[3]}]`.replace(/-/g, '−');
  kind('cm_mat_inv', 'Matrices: inverse of a 2 × 2 matrix, determinant', (R, L) => {
    for (let i = 0; i < 60; i++) {
      const a = R.ri(1, 6), b = R.ri(-4, 4), c = R.ri(-4, 4), d = R.ri(1, 6), D = a * d - b * c; if (!D || Math.abs(D) > 12) continue;
      if (R.r() < 0.3) { const e = R.ri(-3, 3), f = R.ri(-3, 3), g = R.ri(1, 4), m3 = [[a, b, e], [c, d, f], [0, 0, g]], det = g * D;
        return q4(R, `The value of the determinant |${a} ${b} ${e} ; ${c} ${d} ${f} ; 0 0 ${g}|`.replace(/-/g, '−') + ' is', fr(det), [fr(-det), fr(det + g), fr(D), fr(a * d + b * c)].filter(x => x !== fr(det)), [`Expand along the third row: only the last entry is non-zero.`, `= ${g} × (${a}×${d} − ${b}×${c}) = ${g} × ${D} = ${det}.`]); }
      const pre = x => (x === 1 ? '' : x === -1 ? '−' : x < 0 ? `−(1/${-x}) ` : `(1/${x}) `);
      const right = pre(D) + M2([d, -b, -c, a]), W = [pre(D) + M2([a, -b, -c, d]), pre(D) + M2([d, b, c, a]), pre(-D) + M2([d, -b, -c, a]), pre(D) + M2([-d, b, c, -a]), M2([d, c, b, a])];
      return q4(R, `If A = ${M2([a, b, c, d])}, then A⁻¹ is`, right, W, [`|A| = ${a}×${d} − (${b})(${c}) = ${D}.`, `A⁻¹ = (1/|A|) adj A, and adj [a b ; c d] = [d −b ; −c a].`, `A⁻¹ = ${right}.`]);
    }
    return null;
  }, { idea: 'A matrix has an inverse only when its determinant is not zero; for 2 × 2, swap the diagonal and change the signs of the others.', easy: 'adj [a b ; c d] = [d −b ; −c a]; then divide by ad − bc.', trap: 'Swapping b and c in place of changing their signs.', tip: 'Check A × A⁻¹ = I on one entry.' });

  /* ── Trigonometric Functions (inverse, principal values, general solutions) ── */
  const PV = [['sin⁻¹(1/2)', 'π/6'], ['sin⁻¹(−1/2)', '−π/6'], ['cos⁻¹(1/2)', 'π/3'], ['cos⁻¹(−1/2)', '2π/3'], ['tan⁻¹(1)', 'π/4'], ['tan⁻¹(−1)', '−π/4'], ['tan⁻¹(√3)', 'π/3'], ['tan⁻¹(−√3)', '−π/3'],
    ['cos⁻¹(−√3/2)', '5π/6'], ['sin⁻¹(−√3/2)', '−π/3'], ['cot⁻¹(−1)', '3π/4'], ['sec⁻¹(2)', 'π/3'], ['cosec⁻¹(−2)', '−π/6'], ['cos⁻¹(−1)', 'π'], ['sin⁻¹(√3/2)', 'π/3'], ['cot⁻¹(√3)', 'π/6']];
  const ANG = ['π/6', '−π/6', 'π/3', '−π/3', '2π/3', '5π/6', 'π/4', '−π/4', '3π/4', 'π', '7π/6', '4π/3'];
  kind('cm_trig_pv', 'Inverse trigonometric functions: principal values', (R, L) => {
    if (L >= 2 && R.r() < 0.5) { const [a, b] = pick(R, [[2, 3], [1, 2], [1, 3]]), right = 'π/4';
      if (a === 1 && b === 2) return q4(R, 'The value of tan⁻¹(1/2) + tan⁻¹(1/3) is', 'π/4', ['π/3', 'π/6', 'π/2', 'tan⁻¹(5/6)'], [`tan⁻¹x + tan⁻¹y = tan⁻¹[(x + y)/(1 − xy)] when xy < 1.`, `(1/2 + 1/3)/(1 − 1/6) = (5/6)/(5/6) = 1 ⇒ π/4.`]);
      return q4(R, 'The value of sin⁻¹(3/5) + cos⁻¹(3/5) is', 'π/2', ['π/4', 'π', '0', 'π/3'], [`sin⁻¹x + cos⁻¹x = π/2 for every x in [−1, 1].`]); }
    const [e, v] = pick(R, PV), w = R.shuffle(ANG.filter(x => x !== v));
    const near = v.startsWith('−') ? [v.slice(1)] : [];
    return q4(R, `The principal value of ${e} is`, v, [...near, ...w], [`Principal ranges: sin⁻¹ [−π/2, π/2]; cos⁻¹ [0, π]; tan⁻¹ (−π/2, π/2).`, `Also: cot⁻¹ (0, π); sec⁻¹ [0, π] without π/2; cosec⁻¹ [−π/2, π/2] without 0.`, `${e} = ${v} (it lies in the principal range).`]);
  }, { idea: 'Each inverse function gives back only one angle — the one in its principal range.', easy: 'cos⁻¹(−x) = π − cos⁻¹x; sin⁻¹(−x) = −sin⁻¹x; tan⁻¹(−x) = −tan⁻¹x.', trap: 'Giving −π/3 for cos⁻¹(−1/2) (cos⁻¹ is never negative).', tip: 'Check that your angle is inside the range.' });
  const GS = [['sin θ = 1/2', 'θ = nπ + (−1)ⁿ π/6', ['θ = 2nπ ± π/6', 'θ = nπ + π/6', 'θ = nπ ± π/3']], ['cos θ = 1/2', 'θ = 2nπ ± π/3', ['θ = nπ + (−1)ⁿ π/3', 'θ = nπ ± π/3', 'θ = 2nπ ± π/6']], ['tan θ = √3', 'θ = nπ + π/3', ['θ = 2nπ + π/3', 'θ = nπ ± π/6', 'θ = nπ + (−1)ⁿ π/3']],
    ['tan θ = 1', 'θ = nπ + π/4', ['θ = 2nπ ± π/4', 'θ = nπ + (−1)ⁿ π/4', 'θ = nπ/4']], ['sin θ = 0', 'θ = nπ', ['θ = 2nπ', 'θ = (2n + 1)π/2', 'θ = nπ/2']], ['cos θ = 0', 'θ = (2n + 1)π/2', ['θ = nπ', 'θ = 2nπ', 'θ = nπ + π/4']], ['cos θ = −1/2', 'θ = 2nπ ± 2π/3', ['θ = 2nπ ± π/3', 'θ = nπ ± 2π/3', 'θ = nπ + (−1)ⁿ 2π/3']], ['sin² θ = 1/4', 'θ = nπ ± π/6', ['θ = nπ + (−1)ⁿ π/6', 'θ = 2nπ ± π/6', 'θ = nπ ± π/3']]];
  kind('cm_trig_gen', 'Trigonometric equations: general solution', (R, L) => {
    const [e, s, w] = pick(R, GS);
    return q4(R, `The general solution of ${e} is (n ∈ Z)`, s, w, [`sin θ = sin α ⇒ θ = nπ + (−1)ⁿ α; cos θ = cos α ⇒ θ = 2nπ ± α; tan θ = tan α ⇒ θ = nπ + α; sin²θ = sin²α ⇒ θ = nπ ± α.`, `Here ${e} ⇒ ${s}.`]);
  }, { idea: 'A trig equation has infinitely many solutions because the functions repeat.', easy: 'sin: nπ + (−1)ⁿα. cos: 2nπ ± α. tan: nπ + α.', trap: 'Using the cos form for a sin equation.', tip: 'Find the one principal angle α first.' });

  /* ── Pair of Straight Lines ── */
  kind('cm_pair', 'Pair of straight lines through the origin', (R, L) => {
    for (let i = 0; i < 40; i++) {
      const m1 = R.ri(-4, 4), m2 = R.ri(-4, 4); if (m1 === m2) continue;
      // (y − m1 x)(y − m2 x) = 0  ⇒  m1m2 x² − (m1 + m2) xy + y² = 0
      const a = m1 * m2, h2 = -(m1 + m2), eq = `${poly([[a, 'x²'], [h2, 'xy'], [1, 'y²']])} = 0`, f = R.ri(0, 2);
      if (f === 0) return q4(R, `The sum of the slopes of the lines represented by ${eq} is`, fr(m1 + m2), [fr(-(m1 + m2)), fr(a), fr(m1 + m2 + 1), fr(-a)].filter(x => x !== fr(m1 + m2)), [`For ax² + 2hxy + by² = 0: m₁ + m₂ = −2h/b, m₁m₂ = a/b.`, `Here a = ${a}, 2h = ${h2}, b = 1 ⇒ m₁ + m₂ = ${fr(-h2)}.`]);
      if (f === 1) return q4(R, `The product of the slopes of the lines represented by ${eq} is`, fr(a), [fr(-a), fr(m1 + m2), fr(-(m1 + m2)), fr(a + 1)].filter(x => x !== fr(a)), [`m₁m₂ = a/b = ${a}/1 = ${fr(a)}.`]);
      const A = R.ri(1, 6), H = R.ri(-4, 4), B = -A; const eq2 = `${poly([[A, 'x²'], [2 * H, 'xy'], [B, 'y²']])} = 0`;
      return q4(R, `The angle between the lines represented by ${eq2} is`, '90°', ['0°', '45°', '60°', '30°'], [`The lines ax² + 2hxy + by² = 0 are perpendicular when a + b = 0.`, `${A} + (${B}) = 0 ⇒ 90°.`]);
    }
    return null;
  }, { idea: 'A second-degree equation with no constant and no x, y terms is two lines through the origin multiplied together.', easy: 'm₁ + m₂ = −2h/b, m₁m₂ = a/b; perpendicular if a + b = 0; coincident if h² = ab.', trap: 'Forgetting the minus sign in −2h/b.', tip: 'Write a, 2h, b from the equation first.' });

  /* ── Vectors ── */
  const V3 = v => `${term(v[0], 'î', true)}${term(v[1], 'ĵ', !v[0])}${term(v[2], 'k̂', !v[0] && !v[1])}` || '0';
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  kind('cm_vec', 'Vectors: area, volume (scalar triple product), angle', (R, L) => {
    const rv = () => [R.ri(-3, 3), R.ri(-3, 3), R.ri(-3, 3)], a = rv(), b = rv(), cx = cross(a, b), n2 = cx[0] ** 2 + cx[1] ** 2 + cx[2] ** 2; if (!n2) return null;
    const f = R.ri(0, 1);
    if (f === 0) { const tri = R.r() < 0.5, ar = tri ? (surd(n2) === `${Math.sqrt(n2)}` ? fr(Math.sqrt(n2), 2) : `(1/2)${surd(n2)}`) : surd(n2);
      return q4(R, `The area of the ${tri ? 'triangle with adjacent sides' : 'parallelogram with adjacent sides'} a = ${V3(a)} and b = ${V3(b)} is (sq. units)`, ar, [tri ? surd(n2) : `(1/2)${surd(n2)}`, surd(n2 + 1), `${n2}`, tri ? `(1/2)${surd(n2 + 4)}` : surd(n2 + 4)].filter(x => x !== ar),
        [`a × b = ${V3(cx)}, |a × b| = √${n2} = ${surd(n2)}.`, tri ? `Triangle = ½|a × b|.` : `Parallelogram = |a × b|.`]); }
    const c = rv(), v = Math.abs(cx[0] * c[0] + cx[1] * c[1] + cx[2] * c[2]); if (!v) return null;
    return q4(R, `The volume of the parallelepiped with coterminous edges ${V3(a)}, ${V3(b)} and ${V3(c)} is (cubic units)`, `${v}`, [`${v + 1}`, `${v * 2}`, fr(v, 6), `${v + 2}`].filter(x => x !== `${v}`), [`Volume = |[a b c]| = |a · (b × c)| (the 3 × 3 determinant of the components).`, `(a × b) · c = ${cx[0] * c[0] + cx[1] * c[1] + cx[2] * c[2]} ⇒ volume = ${v}.`]);
  }, { idea: 'The cross product’s size is the area of the parallelogram the two vectors make; the triple product is the box’s volume.', easy: 'Triangle = ½|a × b|; volume = |determinant|; coplanar if it is 0.', trap: 'Forgetting the ½ for the triangle.', tip: 'Work the determinant row by row.' });

  /* ── Line and Plane ── */
  const NORM = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [4, 4, 7, 9], [2, 1, 2, 3], [3, 4, 12, 13]];
  kind('cm_3d', 'Line and plane: distance of a point from a plane, between parallel planes', (R, L) => {
    const [a0, b0, c0, n] = pick(R, NORM), sgn = () => (R.r() < 0.5 ? -1 : 1), a = a0 * sgn(), b = b0 * sgn(), c = c0, d = R.ri(-12, 12);
    const pl = `${poly([[a, 'x'], [b, 'y'], [c, 'z']])}${sg(d)} = 0`;
    if (R.r() < 0.6) { const P = [R.ri(-3, 3), R.ri(-3, 3), R.ri(-3, 3)], v = Math.abs(a * P[0] + b * P[1] + c * P[2] + d);
      return q4(R, `The distance of the point (${P.join(', ').replace(/-/g, '−')}) from the plane ${pl} is`, fr(v, n), [fr(v, n * n), `${v}`, fr(v + 2 * Math.abs(d), n), fr(v, n + 1)].filter(x => x !== fr(v, n)), [`Distance = |ax₁ + by₁ + cz₁ + d| / √(a² + b² + c²).`, `= |${a * P[0] + b * P[1] + c * P[2] + d}| / √${n * n} = ${fr(v, n)}.`]); }
    const d2 = d + R.ri(1, 9) * (R.r() < 0.5 ? -1 : 1), v = Math.abs(d - d2);
    return q4(R, `The distance between the parallel planes ${pl} and ${poly([[a, 'x'], [b, 'y'], [c, 'z']])}${sg(d2)} = 0 is`, fr(v, n), [fr(Math.abs(d) + Math.abs(d2), n) === fr(v, n) ? fr(v + 1, n) : fr(Math.abs(d) + Math.abs(d2), n), `${v}`, fr(v, n * n)].filter(x => x !== fr(v, n)), [`Parallel planes ax + by + cz + d₁ = 0, … + d₂ = 0: distance = |d₁ − d₂| / √(a² + b² + c²).`, `= |${d} − (${d2})| / ${n} = ${fr(v, n)}.`]);
  }, { idea: 'The distance from a plane is measured along its normal (a, b, c).', easy: 'Put the point in the plane’s left side, take the absolute value, divide by the normal’s length.', trap: 'Dividing by a² + b² + c² without the square root.', tip: 'Normal length: (1, 2, 2) → 3, (2, 3, 6) → 7.' });

  /* ── Linear Programming ── */
  kind('cm_lpp', 'Linear programming: optimum at a corner point', (R, L) => {
    for (let i = 0; i < 50; i++) {
      const s = R.ri(5, 10), p = R.ri(2, s - 1), q = R.ri(2, s - 1); if (p + q <= s) continue;
      const cs = [[0, 0], [p, 0], [p, s - p], [s - q, q], [0, q]], A = R.ri(1, 6), B = R.ri(1, 6), Z = c => A * c[0] + B * c[1], best = Math.max(...cs.map(Z));
      if (cs.filter(c => Z(c) === best).length > 1) continue;
      const vals = [...new Set(cs.map(Z))].filter(v => v !== best).sort((x, y) => y - x);
      return q4(R, `Maximise Z = ${A}x + ${B}y subject to x + y ≤ ${s}, x ≤ ${p}, y ≤ ${q}, x ≥ 0, y ≥ 0. The maximum value of Z is`, `${best}`, [...vals.map(String), `${A * p + B * q}`, `${best + A}`].filter(x => x !== `${best}`),
        [`The feasible region is bounded; its corner points are ${cs.map(c => `(${c.join(', ')})`).join(', ')}.`, `Z at these points: ${cs.map(Z).join(', ')}.`, `Maximum Z = ${best} at (${cs.find(c => Z(c) === best).join(', ')}). (${A * p + B * q} at (${p}, ${q}) is not allowed: ${p} + ${q} > ${s}.)`]);
    }
    return null;
  }, { idea: 'For a bounded feasible region the best value of a linear Z is always at a corner point.', easy: 'List the corners, put each in Z, take the largest.', trap: 'Using (p, q) where both limits meet — it may break x + y ≤ s.', tip: 'Check every corner against all the constraints.' });

  /* ═════════════ Std XII — Part 2 ═════════════ */
  /* ── Differentiation ── */
  kind('cm_diff', 'Differentiation: chain rule, parametric, logarithmic', (R, L) => {
    const f = R.ri(0, 2);
    if (f === 0) { const a = R.ri(1, 4), b = R.ri(-3, 3), n = R.ri(2, 4), x0 = R.ri(0, 2), inner = a * x0 + b, d = n * a * inner ** (n - 1);
      return q4(R, `If y = (${poly([[a, 'x']])}${sg(b)})${['', '', '²', '³', '⁴'][n]}, then dy/dx at x = ${x0} is`, `${d}`, [`${n * inner ** (n - 1)}`, `${a * inner ** (n - 1)}`, `${n * a * inner ** n}`, `${d + n * a}`].filter(x => x !== `${d}`), [`Chain rule: dy/dx = n(ax + b)ⁿ⁻¹ × a.`, `At x = ${x0}: ${n} × (${inner})${['', '', '', '²', '³'][n] || ''}${n === 2 ? '' : ''} × ${a} = ${d}.`]); }
    if (f === 1) { const t = R.ri(1, 4), a = R.ri(1, 5);
      return q4(R, `If x = ${a}t², y = ${2 * a}t, then dy/dx at t = ${t} is`, fr(1, t), [`${t}`, fr(2, t), fr(1, 2 * t), fr(a, t)].filter(x => x !== fr(1, t)), [`dx/dt = ${2 * a}t, dy/dt = ${2 * a}.`, `dy/dx = (dy/dt)/(dx/dt) = 1/t = ${fr(1, t)}.`]); }
    return q4(R, 'If y = xˣ, then dy/dx is', 'xˣ (1 + log x)', ['x · xˣ⁻¹', 'xˣ log x', 'xˣ (1 − log x)', 'xˣ / log x'], [`Take log: log y = x log x.`, `(1/y) dy/dx = log x + 1 ⇒ dy/dx = xˣ (1 + log x).`]);
  }, { idea: 'Differentiate the outside, keep the inside, then multiply by the inside’s derivative.', easy: 'Parametric: dy/dx = (dy/dt)/(dx/dt). Power with x in the exponent: take log first.', trap: 'Forgetting to multiply by the inside’s derivative (a).', tip: 'Name the inside u first.' });

  /* ── Applications of Derivatives ── */
  kind('cm_aod', 'Applications of derivatives: maxima / minima, rate of change, tangent', (R, L) => {
    const f = R.ri(0, 2);
    if (f === 0) { const p = R.ri(-2, 1), q = p + R.ri(1, 3), F = x => 2 * x ** 3 - 3 * (p + q) * x * x + 6 * p * q * x, mx = F(p);
      return q4(R, `The local maximum value of f(x) = ${poly([[2, 'x³'], [-3 * (p + q), 'x²'], [6 * p * q, 'x']])} is`, `${mx}`, [`${F(q)}`, `${p}`, `${q}`, `${mx + 1}`].filter((x, i, A) => x !== `${mx}` && A.indexOf(x) === i), [`f′(x) = 6x² − ${6 * (p + q)}x + ${6 * p * q} = 6(x − ${p})(x − ${q}) ⇒ x = ${p}, ${q}.`.replace(/− −/g, '+ ').replace(/\+ −/g, '− '), `f″(x) = 12x − ${6 * (p + q)}: negative at x = ${p} ⇒ maximum there.`, `f(${p}) = ${mx}.`]); }
    if (f === 1) { const r = R.ri(2, 10), dr = R.ri(1, 4);
      return q4(R, `The radius of a circle increases at ${dr} cm/s. The rate of increase of its area when the radius is ${r} cm is`, `${2 * r * dr}π cm²/s`, [`${r * r * dr}π cm²/s`, `${r * dr}π cm²/s`, `${2 * r}π cm²/s`, `${4 * r * dr}π cm²/s`], [`A = πr² ⇒ dA/dt = 2πr dr/dt.`, `= 2π × ${r} × ${dr} = ${2 * r * dr}π cm²/s.`]); }
    const a = R.ri(1, 3), b = R.ri(-4, 4), x0 = R.ri(-2, 2), m = 2 * a * x0 + b;
    return q4(R, `The slope of the tangent to the curve y = ${poly([[a, 'x²'], [b, 'x']])} at x = ${x0} is`, `${m}`.replace('-', '−'), [`${a * x0 * x0 + b * x0}`, `${2 * a * x0}`, `${-m || 1}`, `${m + 2}`].map(x => x.replace('-', '−')).filter(x => x !== `${m}`.replace('-', '−')), [`Slope = dy/dx = ${2 * a}x${sg(b)}.`, `At x = ${x0}: ${m}.`]);
  }, { idea: 'Where the slope changes from + to −, the curve has a peak (local maximum).', easy: 'f′ = 0, then the sign of f″: negative → maximum, positive → minimum.', trap: 'Giving the x-value in place of the function value.', tip: 'Read: "value" means f(x), "point" means x.' });

  /* ── Indefinite Integration ── */
  kind('cm_int', 'Indefinite integrals: standard forms, by parts', (R, L) => {
    const a = pick(R, [2, 3, 4, 5]), A2 = a * a, F = [
      [`∫ dx/(x² + ${A2})`, `(1/${a}) tan⁻¹(x/${a}) + c`],
      [`∫ dx/√(${A2} − x²)`, `sin⁻¹(x/${a}) + c`],
      [`∫ dx/(x² − ${A2})`, `(1/${2 * a}) log |(x − ${a})/(x + ${a})| + c`],
      [`∫ dx/√(x² + ${A2})`, `log |x + √(x² + ${A2})| + c`]];
    if (R.r() < 0.25) return q4(R, '∫ x eˣ dx is equal to', 'eˣ (x − 1) + c', ['eˣ (x + 1) + c', 'x² eˣ/2 + c', 'x eˣ + c', 'eˣ (1 − x) + c'], [`By parts: ∫ u v dx with u = x, v = eˣ: x eˣ − ∫ eˣ dx = eˣ (x − 1) + c.`]);
    const i = R.ri(0, 3), wrong = F.filter((_, j) => j !== i).map(x => x[1]);
    return q4(R, `${F[i][0]} is equal to`, F[i][1], wrong, [`Standard forms: ∫dx/(x² + a²) = (1/a) tan⁻¹(x/a); ∫dx/√(a² − x²) = sin⁻¹(x/a); ∫dx/(x² − a²) = (1/2a) log|(x − a)/(x + a)|; ∫dx/√(x² + a²) = log|x + √(x² + a²)|.`, `Here a = ${a}: ${F[i][1]}.`]);
  }, { idea: 'Each standard integral is a derivative read backwards.', easy: 'Learn the four forms with a² and check by differentiating your answer.', trap: 'Forgetting the 1/a in front of tan⁻¹.', tip: 'Spot the form, then find a.' });

  /* ── Definite Integration ── */
  kind('cm_dint', 'Definite integrals: value, properties', (R, L) => {
    if (R.r() < 0.35) { const P = pick(R, [['∫ from −1 to 1 of x³ cos x dx', '0', ['1', '2', 'π']], ['∫ from 0 to π/2 of sin x/(sin x + cos x) dx', 'π/4', ['π/2', '0', '1']], ['∫ from 0 to π/2 of √(tan x)/(√(tan x) + √(cot x)) dx', 'π/4', ['π/2', '0', 'π']], ['∫ from −π/2 to π/2 of sin⁵ x dx', '0', ['1', 'π', '2']], ['∫ from 0 to π of sin x dx', '2', ['0', '1', 'π']]]);
      return q4(R, `The value of ${P[0]} is`, P[1], P[2], [`Use ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx, or: the integral of an odd function over (−a, a) is 0.`, `So the value is ${P[1]}.`]); }
    const p = R.ri(1, 3) * 3, q = R.ri(-4, 4) * 2, r = R.ri(-3, 3), b = R.ri(1, 3), v = [p * b ** 3, 3], val = fr(p * b ** 3 / 3 * 2 + q * b * b + 2 * r * b, 2);
    return q4(R, `∫ from 0 to ${b} of (${poly([[p, 'x²'], [q, 'x'], [r, '']])}) dx =`, val, [fr(2 * p * b + q, 1), fr(p * b ** 3 + q * b * b + r * b, 1), fr(p * b ** 3 / 3 * 2 + q * b * b + 2 * r * b + 2, 2), fr(p * b ** 3 / 3 + q * b * b + r * b, 1)].filter(x => x !== val),
      [`∫(${poly([[p, 'x²'], [q, 'x'], [r, '']])}) dx = ${poly([[p / 3, 'x³'], [q / 2, 'x²'], [r, 'x']])}.`, `From 0 to ${b}: ${val}.`]);
  }, { idea: 'A definite integral is the area under the curve; symmetry often makes it 0 or halves the work.', easy: 'Odd function on (−a, a) → 0; ∫₀^{π/2} f(sin)/(f(sin) + f(cos)) → π/4.', trap: 'Not raising the power by one before dividing.', tip: 'Look for symmetry before integrating.' });

  /* ── Application of Definite Integration ── */
  kind('cm_area', 'Area under curves', (R, L) => {
    const f = R.ri(0, 2);
    if (f === 0) { const a = R.ri(1, 4); return q4(R, `The area bounded by the parabola y² = ${4 * a}x and its latus rectum is (sq. units)`, fr(8 * a * a, 3), [fr(4 * a * a, 3), fr(16 * a * a, 3), `${8 * a * a}`, fr(2 * a * a, 3)], [`y² = 4ax with a = ${a}; latus rectum x = ${a}.`, `Area = 2 ∫₀^${a} √(${4 * a}x) dx = (8/3)a² = ${fr(8 * a * a, 3)}.`]); }
    if (f === 1) { const a = R.ri(2, 6), b = R.ri(1, a - 1); return q4(R, `The area of the ellipse x²/${a * a} + y²/${b * b} = 1 is (sq. units)`, `${a * b}π`, [`${a * a * b * b}π`, `${(a + b)}π`, `${2 * a * b}π`, `${a * b}`], [`Area of an ellipse = πab.`, `= π × ${a} × ${b} = ${a * b}π.`]); }
    const k = R.ri(1, 3); return q4(R, `The area enclosed between y = ${k === 1 ? '' : k}x² and y = ${k === 1 ? '' : k}x is (sq. units)`, fr(k, 6), [fr(k, 3), fr(k, 2), fr(k, 12), `${k}`].filter(x => x !== fr(k, 6)), [`They meet at x = 0 and x = 1.`, `Area = ∫₀¹ (${k}x − ${k}x²) dx = ${k}(1/2 − 1/3) = ${fr(k, 6)}.`]);
  }, { idea: 'Area between two curves = ∫ (upper − lower) dx between the meeting points.', easy: 'Ellipse πab; parabola and latus rectum (8/3)a²; y = x and y = x²: 1/6.', trap: 'Subtracting the curves the wrong way (negative area).', tip: 'Find where the curves meet first.' });

  /* ── Differential Equations ── */
  const DE = [['d²y/dx² + 3(dy/dx)² + y = 0', 2, 1], ['(d³y/dx³)² + (dy/dx)⁴ = x', 3, 2], ['dy/dx + y = eˣ', 1, 1], ['(d²y/dx²)³ = (1 + dy/dx)²', 2, 3], ['√(1 + (dy/dx)²) = (d²y/dx²)', 2, 2], ['x (dy/dx)³ + y = 0', 1, 3], ['(d²y/dx²)² + sin x = dy/dx', 2, 2]];
  kind('cm_de', 'Differential equations: order and degree; growth and decay', (R, L) => {
    if (R.r() < 0.6) { const [e, o, d] = pick(R, DE); return q4(R, `The order and degree of the differential equation ${e} are`, `order ${o}, degree ${d}`, [`order ${d}, degree ${o}`, `order ${o}, degree ${d + 1}`, `order ${o + 1}, degree ${d}`, `order ${o}, degree ${d === 1 ? 2 : 1}`].filter(x => x !== `order ${o}, degree ${d}`),
      [`Order = the highest derivative present. Degree = the power of that highest derivative once the equation is free of roots and fractions of derivatives.`, `Highest derivative is of order ${o}; its power is ${d}.`]); }
    const k = pick(R, [2]), T = pick(R, [5, 10, 20]), m = pick(R, [3, 4]);
    return q4(R, `The number of bacteria in a culture doubles in ${T} hours (rate of growth ∝ number present). It becomes ${2 ** m} times in`, `${T * m} hours`, [`${T * 2 ** m / 2} hours`, `${T * (m + 1)} hours`, `${T * 2 ** m} hours`, `${T * m / 2} hours`].filter(x => x !== `${T * m} hours`), [`dN/dt = kN ⇒ N = N₀ e^{kt}: equal times multiply N by the same factor.`, `${2 ** m} = 2^${m} ⇒ ${m} doubling times = ${T * m} hours.`]);
  }, { idea: 'Order is how many times y was differentiated; degree is the power of that derivative.', easy: 'Clear the root first, then read the power of the highest derivative.', trap: 'Reading the degree before removing the square root.', tip: 'Square both sides when there is a √.' });

  /* ── Probability Distributions ── */
  kind('cm_pd', 'Probability distribution: find k, mean', (R, L) => {
    const n = R.ri(3, 6), S0 = n * (n + 1) / 2, k = fr(1, S0);
    if (R.r() < 0.5) return q4(R, `A random variable X takes the values 1, 2, …, ${n} with P(X = x) = kx. Then k =`, k, [fr(1, n), fr(2, n * (n + 1) + 2), fr(1, S0 + 1), fr(1, n * n)].filter(x => x !== k), [`The probabilities add to 1: k(1 + 2 + … + ${n}) = 1.`, `k × ${S0} = 1 ⇒ k = ${k}.`]);
    const sq = n * (n + 1) * (2 * n + 1) / 6, mean = fr(sq, S0);
    return q4(R, `A random variable X takes the values 1, 2, …, ${n} with P(X = x) = kx. The mean of X is`, mean, [fr(n + 1, 2), fr(S0, n), fr(sq, S0 + 1), fr(2 * n + 1, 2)].filter(x => x !== mean), [`k = 1/${S0}.`, `E(X) = Σ x·kx = k Σx² = ${sq}/${S0} = ${mean}.`]);
  }, { idea: 'All the probabilities of a distribution add up to 1; the mean is the weighted average Σ x p(x).', easy: 'Σ x = n(n + 1)/2, Σ x² = n(n + 1)(2n + 1)/6.', trap: 'Using the plain average (n + 1)/2 as the mean.', tip: 'Find k first.' });

  /* ── Binomial Distribution ── */
  kind('cm_bin', 'Binomial distribution: probability, mean, variance', (R, L) => {
    const f = R.ri(0, 1);
    if (f === 0) { const n = pick(R, [4, 5, 6]), r = R.ri(1, n - 1), P = C2(n, r), Q = 2 ** n;
      return q4(R, `A fair coin is tossed ${n} times. The probability of getting exactly ${r} heads is`, fr(P, Q), [fr(1, Q), fr(r, n), fr(C2(n, r - 1), Q) === fr(P, Q) ? fr(P + 1, Q) : fr(C2(n, r - 1), Q), fr(P, 2 ** (n - 1))].filter(x => x !== fr(P, Q)), [`P(X = r) = ⁿCᵣ pʳ qⁿ⁻ʳ, p = q = 1/2.`, `= ${n}C${r} / 2^${n} = ${P}/${Q} = ${fr(P, Q)}.`]); }
    const n = pick(R, [8, 10, 12, 16, 20]), [p, q] = pick(R, [[1, 2], [1, 4], [3, 4]]), mean = n * p / q, vr = n * p * (q - p) / (q * q);
    if (!Number.isInteger(mean)) return null;
    return q4(R, `The mean and variance of a binomial distribution are ${mean} and ${fr(n * p * (q - p), q * q)}. The number of trials n is`, `${n}`, [`${n / 2}`, `${n * 2}`, `${n + 4}`, `${mean}`].filter(x => x !== `${n}`), [`np = ${mean}, npq = ${fr(n * p * (q - p), q * q)} ⇒ q = variance/mean = ${fr(q - p, q)} ⇒ p = ${fr(p, q)}.`, `n = mean/p = ${mean} ÷ ${fr(p, q)} = ${n}.`]);
  }, { idea: 'In n independent trials with the same success chance p, the count of successes is binomial.', easy: 'Mean np, variance npq, so q = variance/mean.', trap: 'A variance bigger than the mean is impossible (q < 1).', tip: 'Divide variance by mean to get q.' });

  /* ── more forms for the lessons whose first kinds give few distinct questions ── */
  const TAUT = [['p ∨ ~p', 'a tautology'], ['p ∧ ~p', 'a contradiction'], ['p → (p ∨ q)', 'a tautology'], ['(p ∧ q) → p', 'a tautology'], ['(p ∧ ~p) ∧ q', 'a contradiction'], ['~(p ∨ ~p)', 'a contradiction'], ['p → q', 'a contingency'], ['p ∧ q', 'a contingency'], ['(p → q) ↔ (~q → ~p)', 'a tautology'], ['p ∨ q', 'a contingency'], ['(p ∨ q) ∧ ~p ∧ ~q', 'a contradiction'], ['p ↔ ~p', 'a contradiction']];
  const CCI = [['converse', 'q → p'], ['inverse', '~p → ~q'], ['contrapositive', '~q → ~p']];
  kind('cm_log_taut', 'Logic: tautology / contradiction; converse, inverse, contrapositive', (R, L) => {
    if (R.r() < 0.5) { const [e, t] = pick(R, TAUT); return q4(R, `The statement pattern ${e} is`, t, ['a tautology', 'a contradiction', 'a contingency', 'none of these'].filter(x => x !== t), [`Make its truth table for the four cases of p, q.`, `All T → tautology; all F → contradiction; mixed → contingency. ${e} is ${t}.`]); }
    const [nm, f] = pick(R, CCI); return q4(R, `The ${nm} of the statement p → q is`, f, ['q → p', '~p → ~q', '~q → ~p', 'p ∧ ~q'].filter(x => x !== f), [`Converse: q → p. Inverse: ~p → ~q. Contrapositive: ~q → ~p (the only one equivalent to p → q).`]);
  }, { idea: 'A tautology is true in every case; a contradiction is false in every case.', easy: 'p → q ≡ ~q → ~p (contrapositive).', trap: 'Thinking the converse is equivalent to the statement.', tip: 'Try p = T, q = F.' });
  kind('cm_int_sub', 'Indefinite integrals: substitution and linear forms', (R, L) => {
    const a = R.ri(2, 6), b = R.ri(-5, 5), n = R.ri(2, 5), f = R.ri(0, 2), lin = `${a}x${sg(b)}`;
    if (f === 0) return q4(R, `∫ (${lin})${sup(n)} dx is equal to`, `(${lin})${sup(n + 1)}/${a * (n + 1)} + c`, [`(${lin})${sup(n + 1)}/${n + 1} + c`, `${n}(${lin})${sup(n - 1)} + c`, `(${lin})${sup(n + 1)}/${a} + c`, `${a}(${lin})${sup(n + 1)}/${n + 1} + c`], [`∫ (ax + b)ⁿ dx = (ax + b)ⁿ⁺¹ / (a(n + 1)) + c.`, `a = ${a}, n = ${n} ⇒ divide by ${a} × ${n + 1} = ${a * (n + 1)}.`]);
    if (f === 1) return q4(R, `∫ e^(${a}x) dx is equal to`, `e^(${a}x)/${a} + c`, [`${a}e^(${a}x) + c`, `e^(${a}x) + c`, `e^(${a + 1}x)/${a + 1} + c`, `x e^(${a}x) + c`], [`d/dx e^(ax) = a e^(ax) ⇒ ∫ e^(ax) dx = e^(ax)/a + c.`]);
    const [fn, I, W] = pick(R, [['sin', `−cos ${a}x / ${a} + c`, [`cos ${a}x / ${a} + c`, `−${a} cos ${a}x + c`, `sin ${a}x / ${a} + c`, `−cos ${a}x + c`]], ['cos', `sin ${a}x / ${a} + c`, [`−sin ${a}x / ${a} + c`, `${a} sin ${a}x + c`, `cos ${a}x / ${a} + c`, `sin ${a}x + c`]], ['sec²', `tan ${a}x / ${a} + c`, [`${a} tan ${a}x + c`, `sec ${a}x / ${a} + c`, `tan ${a}x + c`, `−tan ${a}x / ${a} + c`]]]);
    return q4(R, `∫ ${fn} ${a}x dx is equal to`, I, W, [`Put u = ${a}x, du = ${a} dx: the answer is the basic integral divided by ${a}.`, `= ${I}.`]);
  }, { idea: 'When the inside is ax + b, integrate as usual and divide by a.', easy: 'Check by differentiating: the chain rule must give back the integrand.', trap: 'Forgetting to divide by a.', tip: 'Differentiate your answer once.' });
  kind('cm_de_sol', 'Differential equations: solving (variables separable, linear)', (R, L) => {
    const k = R.ri(2, 5), f = R.ri(0, 2);
    if (f === 0) return q4(R, `The general solution of dy/dx = ${k}y is`, `y = c e^(${k}x)`, [`y = c e^(x/${k})`, `y = ${k}x + c`, `y = c e^(−${k}x)`, `y = e^(${k}x) + c`], [`Separate: dy/y = ${k} dx ⇒ log y = ${k}x + log c ⇒ y = c e^(${k}x).`]);
    if (f === 1) return q4(R, `The integrating factor of dy/dx + ${k}y/x = x² (x > 0) is`, `x${sup(k)}`, [`e^(${k}x)`, `x${sup(-k)}`, `${k}x`, `log x${sup(k)}`], [`For dy/dx + P y = Q, I.F. = e^(∫P dx).`, `P = ${k}/x ⇒ ∫P dx = ${k} log x ⇒ I.F. = x${sup(k)}.`]);
    return q4(R, `The general solution of dy/dx = x/y is`, 'y² − x² = c', ['y² + x² = c', 'y = x + c', 'xy = c', 'y = c x²'], [`y dy = x dx ⇒ y²/2 = x²/2 + c₁ ⇒ y² − x² = c.`]);
  }, { idea: 'Separate the variables (y with dy, x with dx) and integrate both sides.', easy: 'dy/dx = ky ⇒ y = ce^(kx). Linear: I.F. = e^(∫P dx).', trap: 'Forgetting the constant of integration.', tip: 'Write the form first: separable or linear.' });
  kind('cm_pd2', 'Probability distribution: k from a table, variance, P(X ≤ a)', (R, L) => {
    const n = R.ri(3, 5), a = R.ri(1, 3), ws = Array.from({ length: n }, (_, i) => (i % 2 ? a : 1) * (i + 1)), tot = ws.reduce((x, y) => x + y, 0), k = fr(1, tot), t = R.ri(1, n - 1);
    const pl = ws.reduce((x, y, i) => (i < t ? x + y : x), 0);
    if (R.r() < 0.5) return q4(R, `X takes the values 0, 1, …, ${n - 1} with probabilities ${ws.map(w => `${w === 1 ? '' : w}k`).join(', ')}. Then k =`, k, [fr(1, n), fr(1, tot - 1), fr(2, tot), fr(1, tot + n)].filter(x => x !== k), [`Σ P = 1 ⇒ ${tot}k = 1 ⇒ k = ${k}.`]);
    return q4(R, `X takes the values 0, 1, …, ${n - 1} with probabilities ${ws.map(w => `${w === 1 ? '' : w}k`).join(', ')}. Then P(X < ${t}) =`, fr(pl, tot), [fr(pl + ws[t], tot), fr(t, n), fr(pl, tot + 1), fr(tot - pl, tot)].filter((x, i, A) => x !== fr(pl, tot) && A.indexOf(x) === i), [`k = 1/${tot}.`, `P(X < ${t}) = (${ws.slice(0, t).join(' + ')})k = ${pl}/${tot} = ${fr(pl, tot)}.`]);
  }, { idea: 'Every probability table adds up to 1 — that fixes the unknown k.', easy: 'Add the coefficients of k and invert.', trap: 'Including X = a in "X < a".', tip: 'Read < and ≤ carefully.' });

  /* ═════════════ Std XI chapters of the syllabus ═════════════ */
  const TV = [['sin 75°', '(√6 + √2)/4', ['(√6 − √2)/4', '(√3 + 1)/2', '(√2 + 1)/2']], ['cos 75°', '(√6 − √2)/4', ['(√6 + √2)/4', '(√3 − 1)/2', '(2 − √3)/4']], ['tan 15°', '2 − √3', ['2 + √3', '√3 − 1', '1/√3']], ['tan 75°', '2 + √3', ['2 − √3', '√3 + 1', '√3']],
    ['cos 15°', '(√6 + √2)/4', ['(√6 − √2)/4', '(√3 + 1)/4', '(√2 − 1)/2']], ['sin 15°', '(√6 − √2)/4', ['(√6 + √2)/4', '(√3 − 1)/2', '(2 − √3)/2']], ['sin 18°', '(√5 − 1)/4', ['(√5 + 1)/4', '(√5 − 1)/2', '√5/4']], ['cos 36°', '(√5 + 1)/4', ['(√5 − 1)/4', '(√5 + 1)/2', '√5/4']]];
  kind('cm_t11', 'Trigonometry II: compound and multiple angles', (R, L) => {
    if (R.r() < 0.25) { const [e, v, w] = pick(R, [['sin 105° + cos 105°', '1/√2', ['−1/√2', '√2', '0']], ['cos² 15° − sin² 15°', '√3/2', ['1/2', '1', '1/√2']], ['2 sin 15° cos 15°', '1/2', ['√3/2', '1', '1/4']], ['tan 22½°', '√2 − 1', ['√2 + 1', '1/√2', '2 − √2']], ['sin 75° cos 15° + cos 75° sin 15°', '1', ['0', '1/2', '√3/2']], ['(1 − tan² 15°)/(1 + tan² 15°)', '√3/2', ['1/2', '1/√3', '√3']]]);
      return q4(R, `The value of ${e} is`, v, w, [`Spot the compound or double angle identity it hides.`, `Useful: sin(A + B); cos 2A = cos²A − sin²A; sin 2A = 2 sin A cos A; cos 2A = (1 − tan²A)/(1 + tan²A).`, `${e} = ${v}.`]); }
    if (R.r() < 0.5) { const [e, v, w] = pick(R, TV); return q4(R, `The value of ${e} is`, v, w, [`Write the angle as a sum or difference of standard angles (e.g. 75° = 45° + 30°) and use sin(A ± B), cos(A ± B), tan(A ± B).`, `${e} = ${v}.`]); }
    const [s, c] = pick(R, [[3, 5], [4, 5], [5, 13], [12, 13], [8, 17]]), cs = Math.round(Math.sqrt(c * c - s * s)), s2 = fr(2 * s * cs, c * c), c2 = fr(cs * cs - s * s, c * c);
    const want = R.r() < 0.5;
    return q4(R, `If sin A = ${s}/${c} and A is acute, then ${want ? 'sin 2A' : 'cos 2A'} =`, want ? s2 : c2, [want ? c2 : s2, fr(2 * s, c), fr(s * cs, c * c), want ? fr(2 * s * cs + 1, c * c) : fr(cs * cs + s * s, c * c)].filter(x => x !== (want ? s2 : c2)), [`cos A = ${cs}/${c} (Pythagoras, A acute).`, want ? `sin 2A = 2 sin A cos A = 2 × ${s}/${c} × ${cs}/${c} = ${s2}.` : `cos 2A = cos²A − sin²A = (${cs * cs} − ${s * s})/${c * c} = ${c2}.`]);
  }, { idea: 'Odd angles like 15° and 75° are sums or differences of 30°, 45°, 60°.', easy: 'sin 2A = 2 sin A cos A; cos 2A = 1 − 2 sin²A.', trap: 'Writing sin 2A = 2 sin A.', tip: 'Find cos A from a right triangle first.' });

  kind('cm_l11', 'Straight line: slope, distance from a line', (R, L) => {
    const [a0, b0, n] = pick(R, [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]), a = a0 * (R.r() < 0.5 ? -1 : 1), b = b0, c = R.ri(-10, 10);
    if (R.r() < 0.6) { const P = [R.ri(-3, 4), R.ri(-3, 4)], v = Math.abs(a * P[0] + b * P[1] + c);
      return q4(R, `The perpendicular distance of the point (${P.join(', ').replace(/-/g, '−')}) from the line ${poly([[a, 'x'], [b, 'y']])}${sg(c)} = 0 is`, fr(v, n), [fr(v, n * n), `${v}`, fr(Math.abs(a * P[0] + b * P[1] - c), n) === fr(v, n) ? fr(v + 1, n) : fr(Math.abs(a * P[0] + b * P[1] - c), n), fr(v, a0 + b0)].filter(x => x !== fr(v, n)), [`d = |ax₁ + by₁ + c| / √(a² + b²).`, `= |${a * P[0] + b * P[1] + c}| / ${n} = ${fr(v, n)}.`]); }
    const x1 = R.ri(-4, 4), y1 = R.ri(-4, 4), x2 = x1 + R.ri(1, 5), y2 = R.ri(-4, 4), m = fr(y2 - y1, x2 - x1);
    return q4(R, `The slope of the line joining (${x1}, ${y1}) and (${x2}, ${y2}) is`.replace(/-/g, '−'), m, [fr(x2 - x1, y2 - y1 || 7), fr(y2 + y1, x2 + x1 || 9), fr(-(y2 - y1) || 5, x2 - x1), fr(y2 - y1 + 1, x2 - x1)].filter(x => x !== m), [`m = (y₂ − y₁)/(x₂ − x₁).`, `= (${y2} − (${y1}))/(${x2} − (${x1})) = ${m}.`]);
  }, { idea: 'The slope is the rise over the run; the distance from a line is along its perpendicular.', easy: 'Choose (3, 4, 5)-type lines: √(a² + b²) is then a whole number.', trap: 'Swapping rise and run.', tip: 'Keep the order of the points the same in both differences.' });

  kind('cm_c11', 'Circle: centre and radius', (R, L) => {
    const h = R.ri(-5, 5), k = R.ri(-5, 5), r = R.ri(1, 7), c = h * h + k * k - r * r, eq = `x² + y²${poly([[-2 * h, 'x'], [-2 * k, 'y']]) === '0' ? '' : ' ' + poly([[-2 * h, 'x'], [-2 * k, 'y']]).replace(/^(?!−)/, '+ ').replace(/^−/, '− ')}${c ? sg(c) : ''} = 0`;
    const cen = `(${h}, ${k})`.replace(/-/g, '−');
    if (R.r() < 0.5) return q4(R, `The radius of the circle ${eq} is`, `${r}`, [`${r * r}`, surd(Math.abs(c) || 2), `${r + 1}`, surd(h * h + k * k + r * r)].filter(x => x !== `${r}`), [`x² + y² + 2gx + 2fy + c = 0 has centre (−g, −f) and radius √(g² + f² − c).`, `g = ${-h}, f = ${-k}, c = ${c}: r = √(${h * h} + ${k * k} − (${c})) = ${r}.`]);
    return q4(R, `The centre of the circle ${eq} is`, cen, [`(${-h}, ${-k})`.replace(/-/g, '−'), `(${2 * h}, ${2 * k})`.replace(/-/g, '−'), `(${k}, ${h})`.replace(/-/g, '−'), `(${-2 * h}, ${-2 * k})`.replace(/-/g, '−')].filter(x => x !== cen), [`Centre = (−g, −f) where 2g = ${-2 * h}, 2f = ${-2 * k}.`, `Centre = ${cen}.`]);
  }, { idea: 'Completing the square turns the general equation into (x − h)² + (y − k)² = r².', easy: 'Centre = (−½ coefficient of x, −½ coefficient of y).', trap: 'Forgetting to change the sign (taking the centre as (g, f)).', tip: 'Halve, then change the sign.' });

  kind('cm_p11', 'Probability: dice, coins, cards', (R, L) => {
    const f = R.ri(0, 2);
    if (f === 0) { const s = R.ri(2, 12), n = 6 - Math.abs(7 - s); return q4(R, `Two fair dice are thrown. The probability that the sum of the numbers is ${s} is`, fr(n, 36), [fr(n, 12), fr(s, 36), fr(n + 1, 36), fr(1, 11)].filter(x => x !== fr(n, 36)), [`There are 36 equally likely outcomes.`, `Sum ${s} occurs in ${n} way${n > 1 ? 's' : ''} ⇒ P = ${n}/36 = ${fr(n, 36)}.`]); }
    if (f === 1) { const n = R.ri(2, 5); return q4(R, `${n} fair coins are tossed. The probability of getting at least one head is`, fr(2 ** n - 1, 2 ** n), [fr(1, 2 ** n), fr(n, 2 ** n), fr(1, 2), fr(2 ** n - 1, 2 ** (n + 1))], [`P(at least one head) = 1 − P(no head) = 1 − (1/2)^${n}.`, `= ${fr(2 ** n - 1, 2 ** n)}.`]); }
    const [e, c] = pick(R, [['a king', 4], ['a heart', 13], ['a red card', 26], ['a face card', 12], ['a red king', 2], ['an ace or a king', 8]]);
    return q4(R, `One card is drawn from a well-shuffled pack of 52. The probability that it is ${e} is`, fr(c, 52), [fr(c, 26), fr(1, c), fr(c + 1, 52), fr(c, 13) === fr(c, 52) ? '1/2' : fr(c, 13)].filter(x => x !== fr(c, 52)), [`Favourable cards: ${c} out of 52.`, `P = ${c}/52 = ${fr(c, 52)}.`]);
  }, { idea: 'Probability = favourable outcomes ÷ all equally likely outcomes.', easy: '"At least one" = 1 − "none".', trap: 'Counting (1, 2) and (2, 1) as the same outcome with two dice.', tip: 'List the pairs for small sums.' });

  kind('cm_cx', 'Complex numbers: modulus, powers of i, cube roots of unity', (R, L) => {
    const f = R.ri(0, 2);
    if (f === 0) { const [a, b, m] = pick(R, [[3, 4, 5], [5, 12, 13], [8, 6, 10], [1, 1, '√2'], [2, 2, '2√2']]), sa = R.r() < 0.5 ? -1 : 1, z = `${a * sa}${b < 0 ? ' − ' : ' + '}${b}i`.replace('-', '−');
      return q4(R, `The modulus of z = ${z} is`, `${m}`, [`${a + b}`, `${a * a + b * b}`, `${Math.abs(a - b) || 7}`, surd(a * a + b * b + 1)].filter(x => x !== `${m}`), [`|a + ib| = √(a² + b²).`, `= √(${a * a} + ${b * b}) = ${m}.`]); }
    if (f === 1) { const n = R.ri(10, 103), v = ['1', 'i', '−1', '−i'][n % 4]; return q4(R, `The value of i^${n} is`, v, ['1', 'i', '−1', '−i'].filter(x => x !== v), [`Powers of i repeat every 4: i⁴ = 1.`, `${n} = 4 × ${Math.floor(n / 4)} + ${n % 4} ⇒ i^${n} = i^${n % 4} = ${v}.`]); }
    const n = R.ri(2, 30), v = ['3', '0', '0'][n % 3]; const ex = `(1 + ω + ω²)^${n} + ω^${3 * n}`;
    return q4(R, `If ω is a complex cube root of unity, then 1 + ω^${n} + ω^${2 * n} is`, n % 3 === 0 ? '3' : '0', ['3', '0', '1', '−1', 'ω'].filter(x => x !== (n % 3 === 0 ? '3' : '0')), [`ω³ = 1 and 1 + ω + ω² = 0.`, n % 3 === 0 ? `${n} is a multiple of 3 ⇒ each term is 1 ⇒ sum 3.` : `${n} is not a multiple of 3 ⇒ the terms are 1, ω, ω² in some order ⇒ sum 0.`]);
  }, { idea: 'i turns a number by 90°; after four turns it is back.', easy: 'iⁿ: divide n by 4, use the remainder. 1 + ω + ω² = 0, ω³ = 1.', trap: 'Taking |a + ib| = a + b.', tip: 'Square, add, root.' });

  kind('cm_pc', 'Permutations and combinations', (R, L) => {
    const f = R.ri(0, 3);
    if (f === 0) { const n = R.ri(5, 12); return q4(R, `The number of diagonals of a polygon with ${n} sides is`, `${n * (n - 3) / 2}`, [`${n * (n - 1) / 2}`, `${n * (n - 3)}`, `${n * (n - 2) / 2}`, `${n * (n - 3) / 2 + n}`].filter(x => x !== `${n * (n - 3) / 2}`), [`Lines joining any 2 vertices: ⁿC₂ = ${n * (n - 1) / 2}; ${n} of them are sides.`, `Diagonals = ${n * (n - 1) / 2} − ${n} = ${n * (n - 3) / 2}.`]); }
    if (f === 1) { const n = R.ri(5, 12); return q4(R, `At a meeting each of ${n} persons shakes hands once with every other. The number of handshakes is`, `${C2(n, 2)}`, [`${n * (n - 1)}`, `${n * n}`, `${C2(n, 2) - n}`, `${n}`].filter(x => x !== `${C2(n, 2)}`), [`A handshake is a choice of 2 persons: ⁿC₂.`, `${n}C2 = ${n} × ${n - 1}/2 = ${C2(n, 2)}.`]); }
    if (f === 2) { const [w, cnt] = pick(R, [['LEVEL', { L: 2, E: 2, V: 1 }], ['RADAR', { R: 2, A: 2, D: 1 }], ['ARRANGE', { A: 2, R: 2, N: 1, G: 1, E: 1 }], ['COFFEE', { F: 2, E: 2, C: 1, O: 1 }], ['BALLOON', { L: 2, O: 2, B: 1, A: 1, N: 1 }], ['ENGINEER', { E: 3, N: 2, G: 1, I: 1, R: 1 }]]), N = w.length, den = Object.values(cnt).reduce((a, x) => a * fact(x), 1), v = fact(N) / den;
      return q4(R, `The number of different arrangements of the letters of the word ${w} is`, `${v}`, [`${fact(N)}`, `${v * 2}`, `${fact(N - 1)}`, `${v / 2}`].filter(x => x !== `${v}` && Number.isInteger(+x)), [`n letters with repeats: n! / (p! q! …).`, `${N}! / (${Object.values(cnt).filter(x => x > 1).map(x => x + '!').join(' ')}) = ${fact(N)} / ${den} = ${v}.`]); }
    const n = R.ri(6, 10), r = R.ri(2, 4); return q4(R, `If ⁿCᵣ is written ${n}C${r}, its value is`, `${C2(n, r)}`, [`${C2(n, r) * fact(r)}`, `${C2(n, r - 1)}`, `${C2(n, r + 1)}`, `${n * r}`].filter((x, i, A) => x !== `${C2(n, r)}` && A.indexOf(x) === i), [`ⁿCᵣ = n! / (r!(n − r)!).`, `${n}C${r} = ${C2(n, r)}.`]);
  }, { idea: 'Order matters → permutation; only the group matters → combination.', easy: 'Handshakes ⁿC₂; diagonals n(n − 3)/2; repeated letters: divide by p!q!.', trap: 'Using ⁿP₂ for handshakes (counts each twice).', tip: 'Ask: does the order change the outcome?' });

  kind('cm_fn', 'Functions: composition, inverse, domain', (R, L) => {
    const f = R.ri(0, 2);
    if (f === 0) { const a = R.ri(1, 4), b = R.ri(-3, 3), c = R.ri(1, 3), x0 = R.ri(-2, 3), g = c * x0 * x0, v = a * g + b;
      return q4(R, `If f(x) = ${poly([[a, 'x']])}${sg(b)} and g(x) = ${poly([[c, 'x²']])}, then (f ∘ g)(${x0}) is`, `${v}`.replace('-', '−'), [`${c * (a * x0 + b) ** 2}`, `${a * x0 + b + g}`, `${v + a}`, `${a * c * x0 + b}`].map(x => x.replace('-', '−')).filter(x => x !== `${v}`.replace('-', '−')), [`(f ∘ g)(x) = f(g(x)): first g, then f.`, `g(${x0}) = ${g}; f(${g}) = ${a} × ${g}${sg(b)} = ${v}.`]); }
    if (f === 1) { const a = R.ri(2, 5), b = R.ri(-6, 6); return q4(R, `The inverse of f(x) = ${a}x${sg(b)} is`, `f⁻¹(x) = (x${sg(-b)})/${a}`, [`f⁻¹(x) = (x${sg(b)})/${a}`, `f⁻¹(x) = ${a}x${sg(-b)}`, `f⁻¹(x) = 1/(${a}x${sg(b)})`, `f⁻¹(x) = x/${a}${sg(b)}`], [`Put y = ${a}x${sg(b)} and solve for x: x = (y${sg(-b)})/${a}.`, `So f⁻¹(x) = (x${sg(-b)})/${a}.`]); }
    const a = R.ri(1, 6); return q4(R, `The domain of f(x) = √(${a * a} − x²) is`, `[−${a}, ${a}]`, [`(−${a}, ${a})`, `[0, ${a}]`, `R − {−${a}, ${a}}`, `[−${a * a}, ${a * a}]`], [`Need ${a * a} − x² ≥ 0 ⇒ x² ≤ ${a * a} ⇒ −${a} ≤ x ≤ ${a}.`]);
  }, { idea: 'A function is a rule; composition applies one rule after another, and the inverse undoes the rule.', easy: 'f ∘ g: work from the inside out. Inverse: swap x and y, solve.', trap: 'Computing g(f(x)) for (f ∘ g)(x).', tip: 'Inner function first.' });

  kind('cm_lim', 'Limits: standard limits', (R, L) => {
    const f = R.ri(0, 2);
    if (f === 0) { const a = R.ri(1, 4), n = R.ri(2, 6), v = n * a ** (n - 1); return q4(R, `lim (x → ${a}) (xⁿ − ${a}ⁿ)/(x − ${a}) with n = ${n} is`, `${v}`, [`${a ** n}`, `${n * a ** n}`, `${(n - 1) * a ** (n - 1)}`, `${n}`].filter((x, i, A) => x !== `${v}` && A.indexOf(x) === i), [`lim (x → a) (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹.`, `= ${n} × ${a}^${n - 1} = ${v}.`]); }
    if (f === 1) { const a = R.ri(1, 9), b = R.ri(1, 9); return q4(R, `lim (x → 0) sin ${a}x / (${b}x) is`, fr(a, b), [fr(b, a) === fr(a, b) ? '0' : fr(b, a), '1', '0', fr(a * a, b)].filter((x, i, A) => x !== fr(a, b) && A.indexOf(x) === i), [`lim (x → 0) sin ax / x = a.`, `So the limit = ${a}/${b} = ${fr(a, b)}.`]); }
    const a = R.ri(1, 5); return q4(R, `lim (x → 0) (1 + ${a}x)^(1/x) is`, `e${a === 1 ? '' : sup(a)}`, ['1', 'e', `${a}e`, `e^(1/${a})`, 'e²'].filter(x => x !== `e${a === 1 ? '' : sup(a)}`), [`lim (x → 0) (1 + ax)^(1/x) = eᵃ.`]);
  }, { idea: 'A limit is the value a function approaches, even where it is not defined.', easy: '(xⁿ − aⁿ)/(x − a) → naⁿ⁻¹; sin ax/bx → a/b; (1 + ax)^(1/x) → eᵃ.', trap: 'Putting x = a directly and getting 0/0, then stopping.', tip: 'Match the standard form.' });

  kind('cm_cont', 'Continuity: value of k', (R, L) => {
    const a = R.ri(1, 6), z = R.r();
    if (z < 0.3) { const m = R.ri(1, 5), c = R.ri(-5, 5), b = R.ri(2, 6), k = m * b + c - b * b;
      return q4(R, `f(x) = ${poly([[m, 'x']])}${sg(c)} for x ≤ ${b} and f(x) = x² + k for x > ${b}. If f is continuous at x = ${b}, then k =`, `${k}`.replace('-', '−'), [`${m * b + c}`, `${-k}`, `${m * b + c + b * b}`, `${k + 1}`].map(x => x.replace('-', '−')).filter(x => x !== `${k}`.replace('-', '−')), [`Left limit = ${m} × ${b}${sg(c)} = ${m * b + c}; right limit = ${b * b} + k.`, `Equal ⇒ k = ${m * b + c} − ${b * b} = ${k}.`]); }
    if (z < 0.65) return q4(R, `f(x) = (x² − ${a * a})/(x − ${a}) for x ≠ ${a}, and f(${a}) = k. If f is continuous at x = ${a}, then k =`, `${2 * a}`, [`${a}`, `${a * a}`, '0', `${2 * a + 1}`], [`For continuity: k = lim (x → ${a}) f(x).`, `(x² − ${a * a})/(x − ${a}) = x + ${a} → ${2 * a}.`]);
    const b = R.ri(1, 6); return q4(R, `f(x) = sin ${a}x / x for x ≠ 0, and f(0) = k. If f is continuous at x = 0, then k =`, `${a}`, ['1', '0', fr(1, a), `${a + 1}`].filter(x => x !== `${a}`), [`k = lim (x → 0) sin ${a}x / x = ${a}.`]);
  }, { idea: 'Continuous means no jump: the value at the point equals the limit there.', easy: 'Factor and cancel, then put the value.', trap: 'Taking k = 0 because the formula gives 0/0.', tip: 'Find the limit first.' });

  const CON = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]];
  kind('cm_con', 'Conic sections: parabola, ellipse, hyperbola', (R, L) => {
    const f = R.ri(0, 2);
    if (f === 0) { const a = R.ri(1, 6), w = pick(R, ['focus', 'latus rectum']); return q4(R, `For the parabola y² = ${4 * a}x, the ${w === 'focus' ? 'focus is' : 'length of the latus rectum is'}`, w === 'focus' ? `(${a}, 0)` : `${4 * a}`, w === 'focus' ? [`(0, ${a})`, `(${4 * a}, 0)`, `(${-a}, 0)`.replace('-', '−'), `(${2 * a}, 0)`] : [`${a}`, `${2 * a}`, `${8 * a}`, `${16 * a}`], [`y² = 4ax with 4a = ${4 * a} ⇒ a = ${a}.`, w === 'focus' ? `Focus (a, 0) = (${a}, 0).` : `Latus rectum = 4a = ${4 * a}.`]); }
    const [b, c, a] = pick(R, CON), ell = f === 1;
    if (ell) { const e = fr(c, a); return q4(R, `The eccentricity of the ellipse x²/${a * a} + y²/${c * c === b * b ? b * b : b * b} = 1 is`, e, [fr(b, a), fr(a, c), fr(b, c), fr(a, b)].filter((x, i, A) => x !== e && A.indexOf(x) === i), [`e = √(1 − b²/a²) = √(1 − ${b * b}/${a * a}) = √(${c * c}/${a * a}) = ${e}.`]); }
    const e = fr(a, b); return q4(R, `The eccentricity of the hyperbola x²/${b * b} − y²/${c * c} = 1 is`, e, [fr(c, b), fr(b, a), fr(c, a), fr(a, c)].filter((x, i, A) => x !== e && A.indexOf(x) === i), [`e = √(1 + b²/a²) = √(1 + ${c * c}/${b * b}) = √(${a * a}/${b * b}) = ${e}.`]);
  }, { idea: 'Eccentricity tells the shape: ellipse e < 1, parabola e = 1, hyperbola e > 1.', easy: 'Ellipse e = √(1 − b²/a²); hyperbola e = √(1 + b²/a²).', trap: 'Using + for the ellipse (gives e > 1).', tip: 'Check that the ellipse’s e is less than 1.' });
})(this);
