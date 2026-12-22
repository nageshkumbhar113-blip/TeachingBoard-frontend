/* ════════════════════════════════════════
   schCetPhy3.js — MHT-CET Physics, the Std XI chapters of the syllabus (Vectors, Error Analysis, Motion in a Plane,
   Laws of Motion, Gravitation, Thermal Properties of Matter, Sound, Optics, Electrostatics, Semiconductors).
   Own question forms; laws as in the Balbharati English Std XI book (E:\MHT CET PAPERS\books).
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const S = root.SCH, C = S && S.CETKIT; if (!C) return;
  const { fmt, q4, qn, pick, kind, G } = C;
  const rad = d => d * Math.PI / 180, COS = { 0: 1, 60: 0.5, 90: 0, 120: -0.5, 180: -1 };

  /* ── Vectors ── */
  kind('cp_v11_res', 'Vectors: resultant, dot and cross product', (R, L) => {
    const f = R.ri(0, 2);
    if (f === 0) { const th = pick(R, [0, 60, 90, 120, 180]), A = pick(R, [3, 4, 5, 6, 8]), B = pick(R, [3, 4, 5, 6, 8]), r = Math.sqrt(A * A + B * B + 2 * A * B * COS[th]);
      return qn(R, `Two forces of ${A} N and ${B} N act at a point at an angle of ${th}°. The magnitude of their resultant is`, r, 'N', [A + B === r ? Math.sqrt(A * A + B * B) : A + B, Math.sqrt(A * A + B * B - 2 * A * B * COS[th]) || Math.abs(A - B) + 1, Math.abs(A - B) || A * 2],
        [`R = √(A² + B² + 2AB cos θ), cos ${th}° = ${COS[th]}.`, `R = √(${A * A} + ${B * B} + ${2 * A * B * COS[th]}) = ${fmt(r)} N.`]); }
    const v = [R.ri(1, 4), R.ri(-3, 3), R.ri(1, 3)], w = [R.ri(-2, 3), R.ri(1, 4), R.ri(-2, 2)], dot = v[0] * w[0] + v[1] * w[1] + v[2] * w[2];
    const vs = a => `${a[0]}î ${a[1] < 0 ? '−' : '+'} ${Math.abs(a[1])}ĵ ${a[2] < 0 ? '−' : '+'} ${Math.abs(a[2])}k̂`;
    if (f === 1) return qn(R, `If A = ${vs(v)} and B = ${vs(w)}, then A · B is`, dot, '', [v[0] * w[0] + v[1] * w[1] - v[2] * w[2], dot + 2, -dot || 3, v[0] + w[0] + v[1] + w[1]], [`A · B = AₓBₓ + A_yB_y + A_zB_z.`, `= ${v[0] * w[0]} + ${v[1] * w[1]} + ${v[2] * w[2]} = ${dot}.`], { anySign: true });
    const [a, b, th] = [pick(R, [2, 3, 4, 5]), pick(R, [2, 4, 6]), pick(R, [30, 90, 150])], s = { 30: 0.5, 90: 1, 150: 0.5 }[th];
    return qn(R, `Two vectors of magnitudes ${a} and ${b} make an angle of ${th}°. The magnitude of their cross product is`, a * b * s, '', [a * b * Math.abs(Math.cos(rad(th))), a * b, a + b], [`|A × B| = AB sin θ.`, `= ${a} × ${b} × sin ${th}° = ${a * b} × ${s} = ${fmt(a * b * s)}.`]);
  }, { idea: 'Vectors add head to tail; the angle between them decides how much they help each other.', easy: 'Same direction: A + B; opposite: A − B; at 90°: √(A² + B²). Dot uses cos, cross uses sin.', trap: 'Using sin in the dot product or cos in the cross product.', tip: 'Write the formula with the angle first.' });

  /* ── Error Analysis ── */
  kind('cp_e11_err', 'Errors: percentage error of a product / power; significant figures', (R, L) => {
    if (R.r() < 0.6) { const p = pick(R, [1, 2, 3]), q = pick(R, [1, 2]), r = pick(R, [1, 2, 3]), ea = pick(R, [1, 2]), eb = pick(R, [1, 2, 3]), ec = pick(R, [1, 0.5, 2]), E = p * ea + q * eb + r * ec;
      const pw = (n, x) => n === 1 ? x : `${x}${['', '', '²', '³'][n]}`;
      return qn(R, `A quantity is found from X = ${pw(p, 'a')}${pw(q, 'b')} / ${pw(r, 'c')}. The percentage errors in a, b and c are ${ea}%, ${eb}% and ${ec}%. The maximum percentage error in X is`, E, '%', [ea + eb + ec, p * ea + q * eb - r * ec, E * 2 === E ? 1 : p * ea * q * eb * r * ec + 0.1].filter(x => x > 0), [`In a product or a quotient the percentage errors ADD; a power multiplies its error.`, `%X = ${p}×${ea} + ${q}×${eb} + ${r}×${ec} = ${fmt(E)}%.`]); }
    const [n, sf] = pick(R, [['0.00320', 3], ['2.050', 4], ['4700', 2], ['0.0405', 3], ['3.00 × 10⁸', 3], ['100.20', 5]]);
    return qn(R, `The number of significant figures in ${n} is`, sf, '', [sf + 1, sf - 1 || sf + 2, sf + 2], [`Leading zeros do not count; zeros between digits count; trailing zeros after a decimal point count; trailing zeros of a whole number without a decimal point do not.`, `${n} has ${sf} significant figures.`]);
  }, { idea: 'Errors pile up: when quantities are multiplied or divided, their percentage errors add.', easy: '%error of aᵖbᵠ/cʳ = p·%a + q·%b + r·%c (always add, even for division).', trap: 'Subtracting the error of the quantity in the denominator.', tip: 'Multiply each error by its power, then add.' });

  /* ── Motion in a Plane ── */
  kind('cp_m11_proj', 'Projectile: range, height, time of flight', (R, L) => {
    const u = pick(R, [10, 20, 30, 40, 50]), th = pick(R, [30, 45, 60]), s2 = { 30: Math.sqrt(3) / 2, 45: 1, 60: Math.sqrt(3) / 2 }[th], s = Math.sin(rad(th)), f = R.ri(0, 2);
    if (f === 0) { const Rg = u * u * s2 / 10;
      return qn(R, `A ball is thrown at ${u} m/s at ${th}° to the horizontal. Its horizontal range is (${G})`, Rg, 'm', [u * u * s * s / 20, u * u / 10 === Rg ? Rg / 2 : u * u / 10, 2 * u * s / 10], [`R = u² sin 2θ / g.`, `sin ${2 * th}° = ${fmt(s2)} ⇒ R = ${u * u} × ${fmt(s2)} / 10 = ${fmt(Rg)} m.`]); }
    if (f === 1) { const H = u * u * s * s / 20;
      return qn(R, `A ball is thrown at ${u} m/s at ${th}° to the horizontal. The greatest height it reaches is (${G})`, H, 'm', [u * u * s2 / 10, u * u * s / 20, u * u * s * s / 10], [`H = u² sin²θ / (2g).`, `H = ${u * u} × ${fmt(s * s)} / 20 = ${fmt(H)} m.`]); }
    const T = 2 * u * s / 10;
    return qn(R, `A ball is thrown at ${u} m/s at ${th}° to the horizontal. Its time of flight is (${G})`, T, 's', [u * s / 10, 2 * u / 10, u * u * s * s / 20], [`T = 2u sin θ / g.`, `T = 2 × ${u} × ${fmt(s)} / 10 = ${fmt(T)} s.`]);
  }, { idea: 'Sideways the ball keeps a steady speed; up and down it slows, stops and falls — the two parts are separate.', easy: 'Range is greatest at 45°; θ and 90° − θ give the same range.', trap: 'Using sin θ in place of sin 2θ for the range.', tip: 'Split u into u cos θ and u sin θ.' });

  /* ── Laws of Motion ── */
  kind('cp_l11_newton', 'Laws of motion: lift, connected masses, recoil, friction', (R, L) => {
    const f = R.ri(0, 3);
    if (f === 0) { const m = pick(R, [40, 50, 60, 70]), a = pick(R, [1, 2, 2.5, 5]), up = R.r() < 0.5, W = m * (10 + (up ? a : -a));
      return qn(R, `A person of mass ${m} kg stands on a weighing machine in a lift moving ${up ? 'up' : 'down'} with an acceleration of ${a} m/s². The machine reads (${G})`, W, 'N', [m * (10 + (up ? -a : a)), m * 10, m * a], [`Normal force N − mg = ma (taking the direction of a as +).`, `N = m(g ${up ? '+' : '−'} a) = ${m} × ${10 + (up ? a : -a)} = ${W} N.`]); }
    if (f === 1) { const m1 = pick(R, [3, 4, 5, 6]), m2 = pick(R, [1, 2]), a = (m1 - m2) * 10 / (m1 + m2);
      return qn(R, `Masses of ${m1} kg and ${m2} kg hang at the two ends of a light string over a smooth pulley. The acceleration of the masses is (${G})`, a, 'm/s²', [(m1 + m2) * 10 / (m1 - m2), (m1 - m2) * 10 / m1, 10], [`a = (m₁ − m₂) g / (m₁ + m₂).`, `a = ${m1 - m2} × 10 / ${m1 + m2} = ${fmt(a)} m/s².`]); }
    if (f === 2) { const M = pick(R, [2, 4, 5]), m = pick(R, [0.01, 0.02, 0.05]), v = pick(R, [200, 400, 500]), V = m * v / M;
      return qn(R, `A gun of mass ${M} kg fires a bullet of mass ${fmt(m * 1000)} g at ${v} m/s. The recoil speed of the gun is`, V, 'm/s', [M * v / m / 1e3, m * v, V * 10], [`Momentum is conserved (zero before firing): M V = m v.`, `V = ${m} × ${v} / ${M} = ${fmt(V)} m/s.`]); }
    const mu = pick(R, [0.2, 0.25, 0.4, 0.5]), m = pick(R, [2, 5, 10]), F = mu * m * 10;
    return qn(R, `A block of ${m} kg lies on a horizontal floor. The coefficient of static friction is ${mu}. The least horizontal force that just moves it is (${G})`, F, 'N', [mu * m, m * 10, F / 2], [`Limiting friction f = μ N = μ m g.`, `f = ${mu} × ${m} × 10 = ${fmt(F)} N.`]);
  }, { idea: 'Net force = mass × acceleration; inside a lift the floor must push harder when accelerating up.', easy: 'Lift up: m(g + a); down: m(g − a); free fall: 0.', trap: 'Using grams for the bullet.', tip: 'Draw the forces on one body at a time.' });

  /* ── Gravitation ── */
  kind('cp_g11_grav', 'Gravitation: g with height/depth, escape and orbital speed, Kepler', (R, L) => {
    const f = R.ri(0, 5);
    if (f === 4) { const [fr, t] = pick(R, [[0.5, 'half'], [0.25, 'one fourth'], [0.75, 'three fourths'], [0.2, 'one fifth']]), g = pick(R, [9.8, 10]), gd = g * (1 - fr);
      return qn(R, `g on the earth’s surface is ${g} m/s². Its value at a depth equal to ${t} of the earth’s radius is`, gd, 'm/s²', [g * fr, g / ((1 + fr) ** 2), g * (1 - 2 * fr) || g / 3], [`Below the surface only the inner sphere pulls: g(d) = g (1 − d/R).`, `g(d) = ${g} × (1 − ${fr}) = ${fmt(gd)} m/s².`]); }
    if (f === 5) { const m = pick(R, [2, 3, 4, 8]), r = pick(R, [2, 0.5]), W = pick(R, [60, 120, 600]), Wp = W * m / (r * r);
      return qn(R, `A body weighs ${W} N on the earth. On a planet of ${m} times the earth’s mass and ${r === 2 ? 'twice' : 'half'} its radius it would weigh`, Wp, 'N', [W * m / r, W * m * r * r, W * r / m], [`g = GM/R² ⇒ g ∝ M/R².`, `W′ = ${W} × ${m} / ${r}² = ${fmt(Wp)} N.`]); }
    if (f === 0) { const k = pick(R, [1, 2, 3]), g2 = 9.8 / ((1 + k) ** 2);
      return qn(R, `The value of g on the earth’s surface is 9.8 m/s². At a height equal to ${k === 1 ? 'the' : k + ' times the'} radius of the earth it is`, g2, 'm/s²', [9.8 / (1 + k), 9.8 / (k * k), 9.8 * (1 - 2 * k) < 0 ? 9.8 / (2 * (1 + k)) : 9.8 * (1 - 2 * k)], [`g(h) = g / (1 + h/R)².`, `h = ${k}R ⇒ g(h) = 9.8 / ${(1 + k) ** 2} = ${fmt(g2)} m/s².`]); }
    if (f === 1) { const k = pick(R, [2, 4, 9]), ve = 11.2 * Math.sqrt(k);
      return qn(R, `The escape speed from the earth is 11.2 km/s. For a planet of the same density but radius ${k} times, it would be`, 11.2 * k, 'km/s', [ve, 11.2 / k, 11.2 * k * k], [`vₑ = √(2GM/R) and M ∝ R³ (same density) ⇒ vₑ ∝ R.`, `vₑ = 11.2 × ${k} = ${fmt(11.2 * k)} km/s.`]); }
    if (f === 2) return q4(R, 'The ratio of the escape speed to the orbital speed of a satellite close to the earth’s surface is', '√2 : 1', ['1 : √2', '2 : 1', '1 : 1', '√3 : 1'], [`Orbital speed near the surface v₀ = √(gR); escape speed vₑ = √(2gR).`, `vₑ/v₀ = √2.`]);
    const k = pick(R, [4, 9, 16]), T = Math.round(k ** 1.5);
    return qn(R, `The radius of a planet’s orbit is ${k} times that of the earth’s orbit. Its period of revolution is (earth: 1 year)`, T, 'years', [k, k * k, Math.sqrt(k)], [`Kepler’s third law: T² ∝ r³ ⇒ T ∝ r^(3/2).`, `T = ${k}^(3/2) = ${T} years.`]);
  }, { idea: 'Gravity weakens with the square of the distance from the earth’s centre.', easy: 'At h = R: g/4. vₑ = √2 × orbital speed near the surface. T² ∝ r³.', trap: 'Using h from the surface where the distance from the centre is needed.', tip: 'Distance from the centre = R + h.' });

  /* ── Thermal Properties of Matter ── */
  kind('cp_t11_heat', 'Thermal properties: expansion, calorimetry, conduction', (R, L) => {
    const f = R.ri(0, 2);
    if (f === 0) { const a = pick(R, [1.2, 1.7, 2.4]) * 1e-5, l = pick(R, [1, 2, 5, 10]), dT = pick(R, [50, 80, 100]), dl = a * l * dT;
      return qn(R, `A metal rod of length ${l} m (α = ${fmt(a)} /°C) is heated through ${dT} °C. Its increase in length is`, dl * 1000, 'mm', [dl * 3000, dl * 100, a * dT * 1000], [`ΔL = α L ΔT.`, `ΔL = ${fmt(a)} × ${l} × ${dT} = ${fmt(dl)} m = ${fmt(dl * 1000)} mm.`]); }
    if (f === 1) { const m1 = pick(R, [100, 200]), t1 = pick(R, [80, 90]), m2 = pick(R, [100, 200, 300]), t2 = pick(R, [20, 30]), T = (m1 * t1 + m2 * t2) / (m1 + m2);
      return qn(R, `${m1} g of water at ${t1} °C is mixed with ${m2} g of water at ${t2} °C. With no heat lost, the final temperature is`, T, '°C', [(t1 + t2) / 2 === T ? T + 5 : (t1 + t2) / 2, (m1 * t2 + m2 * t1) / (m1 + m2), t1 - t2], [`Heat lost by hot water = heat gained by cold water: m₁c(t₁ − T) = m₂c(T − t₂).`, `T = (${m1} × ${t1} + ${m2} × ${t2}) / ${m1 + m2} = ${fmt(T)} °C.`]); }
    return q4(R, 'For an isotropic solid, the relation between the coefficients of linear (α), areal (β) and cubical (γ) expansion is', 'α : β : γ = 1 : 2 : 3', ['α : β : γ = 1 : 3 : 2', 'α : β : γ = 3 : 2 : 1', 'α : β : γ = 1 : 1 : 1', 'α : β : γ = 1 : 4 : 9'], [`β = 2α and γ = 3α (each extra dimension adds one α).`]);
  }, { idea: 'Heated solids grow a little in every direction; in mixing, heat flows from hot to cold until they meet.', easy: 'ΔL = αLΔT; β = 2α, γ = 3α; mixing same liquid: weighted average.', trap: 'Taking the plain average when the masses differ.', tip: 'Heat lost = heat gained.' });

  /* ── Sound ── */
  kind('cp_s11_sound', 'Sound: wave speed, Doppler effect, speed and temperature', (R, L) => {
    const f = R.ri(0, 2);
    if (f === 0) { const v = pick(R, [330, 340]), fq = pick(R, [170, 340, 680, 510]); return qn(R, `A sound of frequency ${fq} Hz travels at ${v} m/s in air. Its wavelength is`, v / fq, 'm', [fq / v, v * fq / 1000, v / (2 * fq)], [`v = f λ ⇒ λ = v/f.`, `λ = ${v}/${fq} = ${fmt(v / fq)} m.`]); }
    if (f === 1) { const v = 340, vs = pick(R, [10, 20, 34]), f0 = pick(R, [500, 640, 1000]), toward = R.r() < 0.5, fo = f0 * v / (v + (toward ? -vs : vs));
      return qn(R, `A source of sound of ${f0} Hz moves at ${vs} m/s ${toward ? 'towards' : 'away from'} a still listener. The frequency heard is (speed of sound 340 m/s)`, fo, 'Hz', [f0 * v / (v + (toward ? vs : -vs)), f0 * (v + (toward ? vs : -vs)) / v, f0], [`Source moving: n′ = n v / (v ∓ vₛ) (− towards, + away).`, `n′ = ${f0} × 340 / ${v + (toward ? -vs : vs)} = ${fmt(fo)} Hz.`]); }
    const T1 = pick(R, [0, 27]), k = pick(R, [4]), T2 = (T1 + 273) * k - 273, ok = true;
    return q4(R, `The speed of sound in a gas at ${T1} °C is v. It becomes 2v at`, `${T2} °C`, [`${T1 * 4 || 4} °C`, `${(T1 + 273) * 2 - 273} °C`, `${(T1 + 273) * 4} °C`, `${T1 * 2 + 273} °C`], [`v ∝ √T (kelvin).`, `2v needs 4T: ${T1 + 273} × 4 = ${(T1 + 273) * 4} K = ${T2} °C.`]);
  }, { idea: 'Sound is a pressure wave; a moving source crowds its waves in front, so the pitch heard rises.', easy: 'λ = v/f. Approaching source → higher pitch.', trap: 'Using the °C value in v ∝ √T.', tip: 'Kelvin, then square.' });

  /* ── Optics (Std XI) ── */
  kind('cp_o11_lens', 'Lens and mirror formula, power, refraction', (R, L) => {
    const f = R.ri(0, 3);
    if (f === 0) { const fl = pick(R, [10, 15, 20, 25]), u = -pick(R, [30, 40, 50, 60]), v = 1 / (1 / fl + 1 / u);
      return qn(R, `An object is placed ${-u} cm in front of a convex lens of focal length ${fl} cm. The image is formed at a distance of`, v, 'cm (on the other side)', [1 / (1 / fl - 1 / u), fl * -u / (fl - u) / 2, -u - fl], [`Lens formula: 1/v − 1/u = 1/f, with u = −${-u} cm.`, `1/v = 1/${fl} − 1/${-u} = ${fmt(1 / v, 4)} ⇒ v = ${fmt(v)} cm.`]); }
    if (f === 1) { const f1 = pick(R, [20, 25, 50]), f2 = pick(R, [-50, -100, 100, 40]), P = 100 / f1 + 100 / f2;
      return qn(R, `Two thin lenses of focal lengths ${f1} cm and ${fmt(f2)} cm are kept in contact. The power of the combination is`, P, 'D', [100 / (f1 + f2), 1 / f1 + 1 / f2, 100 / f1 - 100 / f2], [`P = 100/f (f in cm), and powers add: P = P₁ + P₂.`, `P = ${fmt(100 / f1)} + ${fmt(100 / f2)} = ${fmt(P)} D.`], { anySign: true }); }
    if (f === 2) { const [n, c] = pick(R, [['√2', 45], ['2', 30], ['2/√3', 60]]);
      return q4(R, `The critical angle for a medium of refractive index ${n} (with air) is`, `${c}°`, ['30°', '45°', '60°', '90°'].filter(x => x !== `${c}°`), [`sin C = 1/n.`, `sin C = 1/${n} ⇒ C = ${c}°.`]); }
    const real = pick(R, [12, 20, 24, 30]), n = pick(R, [1.5, 4 / 3]), app = real / n;
    return qn(R, `A coin lies at the bottom of a tank of ${n === 1.5 ? 'glass-like liquid of refractive index 1.5' : 'water (refractive index 4/3)'} ${real} cm deep. Seen from above, it appears raised by`, real - app, 'cm', [app, real * (n - 1), real / (n * n)], [`Apparent depth = real depth / n = ${real}/${fmt(n)} = ${fmt(app)} cm.`, `Shift = ${real} − ${fmt(app)} = ${fmt(real - app)} cm.`]);
  }, { idea: 'A lens bends light to a point; sign rules keep track of which side the object and image are on.', easy: 'P (D) = 100/f (cm). Lenses in contact: powers add. sin C = 1/n.', trap: 'Forgetting the sign of u (object distance is negative).', tip: 'Write u with its sign before putting it in.' });

  /* ── Electrostatics (Std XI) ── */
  kind('cp_e11_coul', 'Coulomb’s law and electric field of a point charge', (R, L) => {
    const f = R.ri(0, 2);
    if (f === 0) { const q1 = pick(R, [1, 2, 3]), q2 = pick(R, [2, 4, 5]), r = pick(R, [0.1, 0.3, 0.5, 1]), F = 9e9 * q1 * q2 * 1e-12 / (r * r);
      return qn(R, `Two point charges of ${q1} μC and ${q2} μC are ${fmt(r * 100)} cm apart in air. The force between them is (1/4πε₀ = 9 × 10⁹ SI)`, F, 'N', [9e9 * q1 * q2 * 1e-12 / r, F * 1e6, F / 2], [`F = k q₁q₂ / r².`, `F = 9 × 10⁹ × ${q1} × 10⁻⁶ × ${q2} × 10⁻⁶ / ${r}² = ${fmt(F)} N.`]); }
    if (f === 1) { const k = pick(R, [2, 3, 4]); return q4(R, `The distance between two point charges is reduced to ${k === 2 ? "half" : `one ${k === 3 ? "third" : "fourth"}`} of its value. The force between them becomes`, `${k * k} times`, [`${k} times`, `1/${k * k} times`, `1/${k} times`, `${2 * k} times`], [`F ∝ 1/r².`, `r → r/${k} ⇒ F → ${k * k} F.`]); }
    const q = pick(R, [1, 2, 5]), r = pick(R, [0.1, 0.3]), E = 9e9 * q * 1e-6 / (r * r), K = pick(R, [2, 4]);
    return qn(R, `The electric field at ${fmt(r * 100)} cm from a point charge of ${q} μC placed in a medium of dielectric constant ${K} is (1/4πε₀ = 9 × 10⁹ SI)`, E / K, 'N/C', [E, E * K, E / (K * r)], [`E = k q / (K r²) (the medium weakens the field K times).`, `E = 9 × 10⁹ × ${q} × 10⁻⁶ / (${K} × ${r}²) = ${fmt(E / K)} N/C.`]);
  }, { idea: 'Like charges push, unlike pull; the force falls with the square of the distance.', easy: 'F ∝ q₁q₂/r²; in a medium divide by K.', trap: 'Forgetting μC = 10⁻⁶ C.', tip: 'Powers of ten first.' });

  /* ── Semiconductors (Std XI) ── */
  kind('cp_s11_semi', 'Semiconductors: doping, carriers, n·p = nᵢ²', (R, L) => {
    const z = R.r();
    if (z < 0.3) { const F = pick(R, [['In an n-type semiconductor the majority charge carriers are', 'electrons', ['holes', 'protons', 'positive ions']], ['In a p-type semiconductor the majority charge carriers are', 'holes', ['electrons', 'protons', 'negative ions']], ['When the temperature of a pure semiconductor rises, its resistance', 'decreases', ['increases', 'stays the same', 'first rises then falls']], ['The forbidden energy gap of silicon is about', '1.1 eV', ['0.01 eV', '6 eV', '11 eV']], ['The forbidden energy gap of germanium is about', '0.7 eV', ['1.1 eV', '6 eV', '0.07 eV']], ['A p–n junction is forward biased when', 'the p-side is joined to the positive terminal', ['the n-side is joined to the positive terminal', 'both sides are earthed', 'no battery is joined']], ['The energy gap of an insulator is about', 'more than 3 eV', ['about 1 eV', 'zero', 'less than 0.1 eV']]]);
      return q4(R, F[0], F[1], F[2], [`${F[0]} ${F[1]}.`]); }
    if (z < 0.6) { const [el, val, ty] = pick(R, [['boron', 3, 'p-type'], ['aluminium', 3, 'p-type'], ['indium', 3, 'p-type'], ['phosphorus', 5, 'n-type'], ['arsenic', 5, 'n-type'], ['antimony', 5, 'n-type']]);
      return q4(R, `Pure silicon is doped with ${el}. The semiconductor formed is`, ty, ['p-type', 'n-type', 'intrinsic', 'an insulator'].filter(x => x !== ty), [`${el[0].toUpperCase() + el.slice(1)} has valency ${val}. ${val === 3 ? 'A trivalent atom leaves a hole (acceptor)' : 'A pentavalent atom gives a free electron (donor)'} ⇒ ${ty}.`]); }
    const ni = pick(R, [1.5e16, 1e16, 2e16]), nd = pick(R, [1e20, 5e21, 1e22]), p = ni * ni / nd;
    return qn(R, `In silicon nᵢ = ${fmt(ni)} m⁻³. It is doped so that the electron density is ${fmt(nd)} m⁻³. The hole density is`, p, 'm⁻³', [ni, nd / ni, ni * ni * nd / 1e40], [`Mass action law: nₑ n_h = nᵢ².`, `n_h = (${fmt(ni)})² / ${fmt(nd)} = ${fmt(p)} m⁻³.`]);
  }, { idea: 'Adding a few atoms with one electron more (or less) than silicon gives free electrons (or holes).', easy: 'Group 13 (B, Al, In) → p-type; group 15 (P, As, Sb) → n-type. nₑn_h = nᵢ².', trap: 'Thinking a p-type crystal has a net positive charge (it is neutral).', tip: 'Valency 3 → holes, 5 → electrons.' });
})(this);
