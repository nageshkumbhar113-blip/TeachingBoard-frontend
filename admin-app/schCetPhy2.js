/* ════════════════════════════════════════
   schCetPhy2.js — MHT-CET Physics Std XII chapters 5–16 (Oscillations … Semiconductor Devices).
   Own question forms (2025 paper forms), laws as in the Balbharati English Std XII book (E:\MHT CET PAPERS\books).
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const S = root.SCH, C = S && S.CETKIT; if (!C) return;
  const { fmt, q4, qn, pick, kind, G } = C;
  const PI2 = 2 * Math.PI;

  /* ── 5. Oscillations ── */
  kind('cp_osc_period', 'SHM: period of a spring and of a pendulum', (R, L) => {
    const f = R.ri(0, L === 1 ? 1 : 2);
    if (f === 0) { const m = pick(R, [0.1, 0.2, 0.4, 0.5, 1]), k = pick(R, [10, 20, 40, 80, 100]), T = PI2 * Math.sqrt(m / k);
      return qn(R, `A mass of ${m} kg hangs from a spring of force constant ${k} N/m. The period of its oscillation is (π = 3.14)`, 6.28 * Math.sqrt(m / k), 's', [6.28 * Math.sqrt(k / m), 6.28 * m / k, 3.14 * Math.sqrt(m / k)],
        [`T = 2π √(m/k).`, `T = 2 × 3.14 × √(${m}/${k}) = ${fmt(6.28 * Math.sqrt(m / k))} s.`]); }
    if (f === 1) { const l = pick(R, [0.25, 0.4, 0.9, 1, 1.6, 2.5]), T = 2 * Math.PI * Math.sqrt(l / 9.8);
      const k = pick(R, [4, 9, 16]);
      return q4(R, `The length of a simple pendulum is made ${k} times. Its period becomes`, `${Math.sqrt(k)} times`, [`${k} times`, `1/${Math.sqrt(k)} times`, `${k * k} times`, 'unchanged'],
        [`T = 2π √(L/g) ⇒ T ∝ √L.`, `√${k} = ${Math.sqrt(k)} times.`]); }
    const k1 = pick(R, [100, 200, 300, 600]), k2 = pick(R, [100, 200, 300, 600]), ser = k1 * k2 / (k1 + k2), par = k1 + k2, s = R.r() < 0.5;
    return qn(R, `Two springs of force constants ${k1} N/m and ${k2} N/m are joined in ${s ? 'series' : 'parallel'}. The force constant of the combination is`, s ? ser : par, 'N/m', [s ? par : ser, (k1 + k2) / 2, Math.abs(k1 - k2) || k1 * 3],
      [s ? `Series: 1/k = 1/k₁ + 1/k₂ ⇒ k = k₁k₂/(k₁ + k₂).` : `Parallel: k = k₁ + k₂ (both stretch by the same amount).`, `k = ${fmt(s ? ser : par)} N/m.`]);
  }, { idea: 'A stiffer spring or a lighter mass oscillates faster; a pendulum’s period depends only on its length and g, not on the mass.', easy: 'T ∝ √m, T ∝ 1/√k, T ∝ √L. Springs: series like resistors in parallel; parallel adds.', trap: 'Forgetting the square root (writing T ∝ L).', tip: 'Write the formula, then see which quantity changes.' });

  kind('cp_osc_vmax', 'SHM: maximum speed, acceleration, energy', (R, L) => {
    const A = pick(R, [0.02, 0.05, 0.1, 0.2]), w = pick(R, [2, 5, 10, 20]), f = R.ri(0, L === 1 ? 1 : 3);
    if (f === 0) return qn(R, `A particle performs SHM of amplitude ${fmt(A * 100)} cm and angular frequency ${w} rad/s. Its maximum speed is`, A * w, 'm/s', [A * w * w, A / w, A * w * 2], [`v(max) = Aω (at the mean position).`, `v = ${A} × ${w} = ${fmt(A * w)} m/s.`]);
    if (f === 1) return qn(R, `A particle performs SHM of amplitude ${fmt(A * 100)} cm and angular frequency ${w} rad/s. Its maximum acceleration is`, A * w * w, 'm/s²', [A * w, A * w * w / 2, A * A * w], [`a(max) = Aω² (at the extreme position).`, `a = ${A} × ${w}² = ${fmt(A * w * w)} m/s².`]);
    if (f === 2) return q4(R, `In SHM of amplitude A, at what displacement are the kinetic and the potential energies equal?`, 'A/√2', ['A/2', 'A', 'A/4', '√3 A/2'],
      [`PE = ½kx², total = ½kA². KE = PE ⇒ PE = half the total ⇒ x² = A²/2 ⇒ x = A/√2.`]);
    const m = pick(R, [0.1, 0.2, 0.5, 1]), E = 0.5 * m * w * w * A * A;
    return qn(R, `A body of mass ${m} kg performs SHM of amplitude ${fmt(A * 100)} cm and angular frequency ${w} rad/s. Its total energy is`, E, 'J', [m * w * w * A * A, 0.5 * m * w * A * A, 0.5 * m * w * w * A],
      [`E = ½ m ω² A².`, `E = ½ × ${m} × ${w}² × ${A}² = ${fmt(E)} J.`]);
  }, { idea: 'Speed is greatest at the centre, acceleration greatest at the ends; the total energy stays the same.', easy: 'vmax = Aω, amax = Aω², E = ½mω²A².', trap: 'Using cm in place of m.', tip: 'Change cm to m first.' });

  /* ── 6. Superposition of Waves ── */
  kind('cp_sow_pipe', 'Air columns: open and closed pipes', (R, L) => {
    const v = pick(R, [320, 330, 340, 350]), l = pick(R, [0.25, 0.5, 0.85, 1, 0.4]), open = R.r() < 0.5, n = L >= 2 ? pick(R, [2, 3]) : 1;
    if (open) { const f = n * v / (2 * l);
      return qn(R, `The speed of sound is ${v} m/s. The ${['', 'fundamental', 'second harmonic', 'third harmonic'][n]} frequency of a pipe of length ${l * 100} cm open at both ends is`, f, 'Hz', [n * v / (4 * l), n * v / l, (2 * n - 1) * v / (4 * l)],
        [`Open pipe: f = n v / (2L) (all harmonics).`, `f = ${n} × ${v} / (2 × ${l}) = ${fmt(f)} Hz.`]); }
    const m = 2 * n - 1, f = m * v / (4 * l);
    return qn(R, `The speed of sound is ${v} m/s. A pipe of length ${l * 100} cm is closed at one end. Its ${['', 'fundamental frequency', 'first overtone', 'second overtone'][n]} is`, f, 'Hz', [m * v / (2 * l), n * v / (4 * l) === f ? 2 * f : n * v / (4 * l), v / (4 * l) * (m + 1)],
      [`Closed pipe: only odd harmonics, f = (2n − 1) v / (4L).`, `${['', 'Fundamental', 'First overtone = 3rd harmonic', 'Second overtone = 5th harmonic'][n]}: f = ${m} × ${v} / (4 × ${l}) = ${fmt(f)} Hz.`]);
  }, { idea: 'An open end is a free end (antinode), a closed end is a node. The fundamental fits ½λ in an open pipe and ¼λ in a closed pipe.', easy: 'Open: v/2L, all harmonics. Closed: v/4L, only odd ones (1, 3, 5).', trap: 'Calling the first overtone of a closed pipe the 2nd harmonic (it is the 3rd).', tip: 'Draw the node and antinode positions.' });

  kind('cp_sow_beats', 'Beats and stationary waves on a string', (R, L) => {
    if (R.r() < 0.5) { const f1 = pick(R, [256, 320, 384, 480, 512]), b = R.ri(2, 8), f2 = f1 + b * (R.r() < 0.5 ? 1 : -1);
      return qn(R, `Two tuning forks of frequencies ${f1} Hz and ${f2} Hz are sounded together. The number of beats heard per second is`, b, '', [f1 + f2, (f1 + f2) / 2, 2 * b], [`Beat frequency = |f₁ − f₂|.`, `|${f1} − ${f2}| = ${b} beats per second.`]); }
    const T = pick(R, [16, 36, 64, 100, 144]), mu = pick(R, [0.01, 0.04, 0.0025]), l = pick(R, [0.5, 1, 2]), v = Math.sqrt(T / mu), f = v / (2 * l);
    return qn(R, `A string of length ${l} m and mass per unit length ${mu} kg/m is stretched by a tension of ${T} N. Its fundamental frequency is`, f, 'Hz', [v / l, Math.sqrt(T * mu) / (2 * l), v / (4 * l)],
      [`Wave speed v = √(T/m) = √(${T}/${mu}) = ${fmt(v)} m/s.`, `Fundamental: f = v / (2L) = ${fmt(v)} / ${2 * l} = ${fmt(f)} Hz.`]);
  }, { idea: 'Two close notes add and cancel in turn, giving beats; a string fixed at both ends fits half a wave in its fundamental.', easy: 'Beats = difference of frequencies; string: f = (1/2L)√(T/m).', trap: 'Adding the frequencies for beats.', tip: 'Find v first, then f.' });

  /* ── 7. Wave Optics ── */
  kind('cp_wop_ydse', 'Young’s double slit: fringe width', (R, L) => {
    const lam = pick(R, [400, 500, 600, 589, 700]) * 1e-9, D = pick(R, [1, 1.2, 1.5, 2]), d = pick(R, [0.2, 0.5, 1, 2]) * 1e-3, b = lam * D / d;
    if (L === 3 && R.r() < 0.5) { const k = pick(R, [2, 3]); return q4(R, `In Young’s experiment the slit separation is made ${k} times and the screen distance is made half. The fringe width becomes`, `1/${2 * k} times`, [`${2 * k} times`, `${k}/2 times`, `2/${k} times`, `${k * k} times`],
      [`β = λD/d.`, `D → D/2 and d → ${k}d ⇒ β → β/(2 × ${k}) = β/${2 * k}.`]); }
    return qn(R, `In Young’s double slit experiment, λ = ${fmt(lam * 1e9)} nm, slit separation ${fmt(d * 1000)} mm and screen distance ${D} m. The fringe width is`, b * 1000, 'mm', [lam * d / D * 1e3 * 1e6, b * 2000, lam * D / (2 * d) * 1000],
      [`β = λD/d.`, `β = ${fmt(lam)} × ${D} / ${fmt(d)} = ${fmt(b)} m = ${fmt(b * 1000)} mm.`]);
  }, { idea: 'Bright and dark bands come from two coherent waves adding in step or out of step; the band width grows with λ and D, shrinks with d.', easy: 'β = λD/d — "Lambda D over d".', trap: 'Not changing nm and mm to metres.', tip: 'Powers of ten: 10⁻⁹ × 1 / 10⁻³ = 10⁻⁶ m = 10⁻³ mm.' });

  kind('cp_wop_polar', 'Polarisation: Brewster’s law and Malus’ law', (R, L) => {
    if (R.r() < 0.5) { const [n, th] = pick(R, [['√3', 60], ['1', 45], ['1/√3', 30]]);
      return q4(R, `Light is reflected from a surface of refractive index ${n}. The polarising (Brewster) angle is`, `${th}°`, ['30°', '45°', '60°', '90°'].filter(x => x !== `${th}°`), [`Brewster’s law: tan θp = n.`, `tan θp = ${n} ⇒ θp = ${th}°.`]); }
    const th = pick(R, [30, 45, 60]), c2 = { 30: 0.75, 45: 0.5, 60: 0.25 }[th], I = pick(R, [8, 16, 20, 40]);
    return qn(R, `Polarised light of intensity ${I} W/m² falls on an analyser whose axis makes ${th}° with the light’s plane of polarisation. The intensity that comes out is`, I * c2, 'W/m²', [I * Math.cos(th * Math.PI / 180), I * (1 - c2), I / 2 === I * c2 ? I / 4 : I / 2],
      [`Malus’ law: I = I₀ cos² θ.`, `cos² ${th}° = ${c2} ⇒ I = ${I} × ${c2} = ${fmt(I * c2)} W/m².`]);
  }, { idea: 'Light waves vibrate across the direction of travel; a polaroid passes only one direction.', easy: 'Brewster: tan θ = n (then reflected and refracted rays are at 90°). Malus: cos², not cos.', trap: 'Using cos θ in Malus’ law.', tip: 'Square the cosine.' });

  /* ── 8. Electrostatics ── */
  kind('cp_est_cap', 'Capacitors: capacitance, dielectric, energy, combination', (R, L) => {
    const f = R.ri(0, L === 1 ? 1 : 3);
    if (f === 0) { const C1 = pick(R, [2, 3, 4, 6]), K = pick(R, [2, 3, 5]);
      return qn(R, `A parallel plate capacitor has capacitance ${C1} μF in air. The space between its plates is filled with a dielectric of constant ${K}. The new capacitance is`, C1 * K, 'μF', [C1 / K, C1 + K, C1 * K * K], [`C = Kε₀A/d ⇒ C ∝ K.`, `C = ${K} × ${C1} = ${C1 * K} μF.`]); }
    if (f === 1) { const Cc = pick(R, [2, 4, 5, 10]), V = pick(R, [10, 20, 50, 100]), E = 0.5 * Cc * 1e-6 * V * V;
      return qn(R, `A ${Cc} μF capacitor is charged to ${V} V. The energy stored in it is`, E, 'J', [Cc * 1e-6 * V * V, 0.5 * Cc * 1e-6 * V, 0.5 * Cc * V * V], [`U = ½CV².`, `U = ½ × ${Cc} × 10⁻⁶ × ${V}² = ${fmt(E)} J.`]); }
    if (f === 2) { const a = pick(R, [2, 3, 6]), b = pick(R, [3, 6, 4]), c = pick(R, [6, 2, 12]), s = 1 / (1 / a + 1 / b + 1 / c);
      return qn(R, `Capacitors of ${a} μF, ${b} μF and ${c} μF are connected in series. Their equivalent capacitance is`, s, 'μF', [a + b + c, (a + b + c) / 3, 1 / s], [`Series: 1/C = 1/C₁ + 1/C₂ + 1/C₃ = 1/${a} + 1/${b} + 1/${c} = ${fmt(1 / s)}.`, `C = ${fmt(s)} μF (smaller than the smallest).`]); }
    const A = pick(R, [0.01, 0.02, 0.05]), d = pick(R, [1, 2, 5]) * 1e-3, Cv = 8.85e-12 * A / d;
    return qn(R, `A parallel plate capacitor has plates of area ${A} m² separated by ${fmt(d * 1000)} mm of air. Its capacitance is (ε₀ = 8.85 × 10⁻¹² F/m)`, Cv * 1e12, 'pF', [8.85e-12 * A * d * 1e12 * 1e6, Cv * 1e12 * 10, 8.85e-12 / (A * d) * 1e12 / 1e6], [`C = ε₀A/d.`, `C = 8.85 × 10⁻¹² × ${A} / ${fmt(d)} = ${fmt(Cv)} F = ${fmt(Cv * 1e12)} pF.`]);
  }, { idea: 'A capacitor stores charge on two plates; a dielectric weakens the field inside so more charge fits for the same voltage.', easy: 'Capacitors: series like resistors in parallel, parallel simply add. U = ½CV² = Q²/2C.', trap: 'Adding capacitances in series.', tip: 'Keep μF and pF as powers of ten.' });

  kind('cp_est_gauss', 'Gauss’s law: flux and field', (R, L) => {
    if (R.r() < 0.5) { const q = pick(R, [1, 2, 4.425, 8.85]), Phi = q * 1e-6 / 8.85e-12;
      return qn(R, `A charge of ${q} μC is placed at the centre of a cube. The total electric flux through the cube is (ε₀ = 8.85 × 10⁻¹² SI units)`, Phi, 'N m²/C', [Phi / 6, Phi * 6, q * 1e-6 * 8.85e-12 * 1e20], [`Gauss: total flux = q/ε₀ (shape and size do not matter).`, `Φ = ${q} × 10⁻⁶ / 8.85 × 10⁻¹² = ${fmt(Phi)} N m²/C.`]); }
    const k = pick(R, [6]); return q4(R, 'A point charge q is at the centre of a cube. The electric flux through one face of the cube is', 'q/(6ε₀)', ['q/ε₀', '6q/ε₀', 'q/(4ε₀)', 'q/(8ε₀)'], [`Total flux = q/ε₀; the six faces are alike ⇒ each face gets q/(${k}ε₀).`]);
  }, { idea: 'Field lines start on charges; the number crossing any closed surface depends only on the charge inside.', easy: 'Closed surface: q/ε₀. One face of a cube with q at the centre: q/6ε₀.', trap: 'Thinking the cube’s size changes the flux.', tip: 'Ask: what charge is inside?' });

  /* ── 9. Current Electricity ── */
  kind('cp_cur_bridge', 'Metre bridge and Wheatstone bridge', (R, L) => {
    const l = pick(R, [20, 25, 40, 60, 75, 80]), Rr = pick(R, [2, 3, 4, 6, 10]), X = Rr * l / (100 - l);
    return qn(R, `In a metre bridge the null point is at ${l} cm from the end of the unknown resistance X, with a ${Rr} Ω resistance in the other gap. X is`, X, 'Ω', [Rr * (100 - l) / l, Rr * l / 100, Rr * 100 / l],
      [`Balance: X / R = l / (100 − l).`, `X = ${Rr} × ${l} / ${100 - l} = ${fmt(X)} Ω.`]);
  }, { idea: 'At balance no current flows through the galvanometer, so the ratios of the two arms are equal.', easy: 'Each side resistance ∝ its length of wire.', trap: 'Putting the lengths the wrong way round.', tip: 'Check: the bigger resistance faces the longer wire.' });

  kind('cp_cur_potm', 'Potentiometer: emfs, internal resistance', (R, L) => {
    if (R.r() < 0.5) { const E1 = pick(R, [1.5, 2, 1.08]), l1 = pick(R, [300, 400, 500, 600]), l2 = pick(R, [200, 250, 450, 360]), E2 = E1 * l2 / l1;
      return qn(R, `A cell of emf ${E1} V balances at ${l1} cm on a potentiometer wire. Another cell balances at ${l2} cm. Its emf is`, E2, 'V', [E1 * l1 / l2, E1 * (l1 - l2) / l1, E1 + (l2 - l1) / 100], [`E ∝ balancing length: E₂/E₁ = l₂/l₁.`, `E₂ = ${E1} × ${l2}/${l1} = ${fmt(E2)} V.`]); }
    const l1 = pick(R, [300, 400, 500, 600]), l2 = l1 - pick(R, [50, 100, 150]), Rr = pick(R, [2, 4, 5, 10]), r = Rr * (l1 - l2) / l2;
    return qn(R, `A cell balances at ${l1} cm on a potentiometer. When a ${Rr} Ω resistance is joined across the cell, it balances at ${l2} cm. The internal resistance of the cell is`, r, 'Ω', [Rr * (l1 - l2) / l1, Rr * l2 / (l1 - l2), Rr * l1 / l2], [`r = R (l₁ − l₂) / l₂.`, `r = ${Rr} × (${l1} − ${l2}) / ${l2} = ${fmt(r)} Ω.`]);
  }, { idea: 'A potentiometer measures voltage without taking current: the voltage is proportional to the balancing length.', easy: 'E ∝ l. Internal resistance: r = R(l₁ − l₂)/l₂.', trap: 'Dividing by l₁ in place of l₂.', tip: 'l₁ is the open-circuit length (larger).' });

  kind('cp_cur_shunt', 'Galvanometer into ammeter / voltmeter', (R, L) => {
    const G0 = pick(R, [10, 20, 50, 100]), Ig = pick(R, [1, 2, 5, 10]) * 1e-3;
    if (R.r() < 0.5) { const I = pick(R, [1, 2, 5]), Sv = G0 * Ig / (I - Ig);
      return qn(R, `A galvanometer of resistance ${G0} Ω gives full deflection for ${fmt(Ig * 1000)} mA. The shunt needed to make it an ammeter of range ${I} A is`, Sv, 'Ω', [G0 * I / Ig, G0 * (I - Ig) / Ig, G0 * Ig / I * 10], [`Shunt in parallel: Ig G = (I − Ig) S ⇒ S = Ig G / (I − Ig).`, `S = ${fmt(Ig)} × ${G0} / (${I} − ${fmt(Ig)}) = ${fmt(Sv)} Ω.`]); }
    const V = pick(R, [5, 10, 20, 50]), Rs = V / Ig - G0;
    return qn(R, `A galvanometer of resistance ${G0} Ω gives full deflection for ${fmt(Ig * 1000)} mA. The resistance to be put in series to make it a voltmeter of range ${V} V is`, Rs, 'Ω', [V / Ig, V / Ig + G0, G0 * Ig / V], [`In series: V = Ig (G + R) ⇒ R = V/Ig − G.`, `R = ${V}/${fmt(Ig)} − ${G0} = ${fmt(Rs)} Ω.`]);
  }, { idea: 'An ammeter must pass large current, so most of it is sent round a small parallel resistance; a voltmeter must take little current, so a big series resistance is added.', easy: 'Ammeter: small shunt in parallel. Voltmeter: large resistance in series.', trap: 'Forgetting to subtract G for the voltmeter.', tip: 'Write the current through the galvanometer = Ig in both cases.' });

  /* ── 10. Magnetic Fields due to Electric Current ── */
  kind('cp_mfc_field', 'Magnetic field of a wire, loop, solenoid', (R, L) => {
    const I = pick(R, [1, 2, 5, 10]), f = R.ri(0, 2);
    if (f === 0) { const r = pick(R, [0.02, 0.05, 0.1]), B = 2e-7 * I / r;
      return qn(R, `The magnetic field at ${fmt(r * 100)} cm from a long straight wire carrying ${I} A is (μ₀ = 4π × 10⁻⁷ T m/A)`, B, 'T', [4e-7 * Math.PI * I / r, 2e-7 * I / (r * r), 1e-7 * I / r], [`B = μ₀ I / (2π r) = 2 × 10⁻⁷ I / r.`, `B = 2 × 10⁻⁷ × ${I} / ${r} = ${fmt(B)} T.`]); }
    if (f === 1) { const r = pick(R, [0.05, 0.1, 0.2]), N = pick(R, [1, 10, 50, 100]), B = 4 * Math.PI * 1e-7 * N * I / (2 * r);
      return qn(R, `A circular coil of ${N} turn${N > 1 ? 's' : ''} and radius ${fmt(r * 100)} cm carries ${I} A. The field at its centre is (μ₀ = 4π × 10⁻⁷ T m/A)`, B, 'T', [B / Math.PI, 2 * B, B / N === B ? B / 2 : B / N], [`B = μ₀ N I / (2R).`, `B = 4π × 10⁻⁷ × ${N} × ${I} / (2 × ${r}) = ${fmt(B)} T.`]); }
    const n = pick(R, [500, 1000, 2000]), B = 4 * Math.PI * 1e-7 * n * I;
    return qn(R, `A long solenoid has ${n} turns per metre and carries ${I} A. The field inside it is (μ₀ = 4π × 10⁻⁷ T m/A)`, B, 'T', [B / 2, 2e-7 * n * I, B * 2], [`Inside a long solenoid: B = μ₀ n I (n = turns per metre).`, `B = 4π × 10⁻⁷ × ${n} × ${I} = ${fmt(B)} T.`]);
  }, { idea: 'A current makes circles of magnetic field round it; a coil adds the fields of all its turns.', easy: 'Wire: μ₀I/2πr. Loop centre: μ₀NI/2R. Solenoid: μ₀nI.', trap: 'Mixing 2πr (wire) and 2R (loop).', tip: 'Which shape? Then which formula.' });

  kind('cp_mfc_charge', 'Charged particle in a magnetic field', (R, L) => {
    const mq = R.r() < 0.5, m = mq ? 9.1e-31 : 1.67e-27, q = 1.6e-19, B = pick(R, [0.01, 0.1, 0.5, 1]), v = pick(R, [1e5, 2e5, 1e6, 3e6]), r = m * v / (q * B);
    if (L === 3) return q4(R, 'A charged particle enters a uniform magnetic field at right angles to it. Its speed is doubled. The radius of its circle becomes', 'twice', ['half', 'four times', 'one fourth', 'unchanged'], [`qvB = mv²/r ⇒ r = mv/(qB) ⇒ r ∝ v.`, `Double speed ⇒ double radius (the period 2πm/qB stays the same).`]);
    return qn(R, `${mq ? 'An electron (m = 9.1 × 10⁻³¹ kg)' : 'A proton (m = 1.67 × 10⁻²⁷ kg)'} moves at ${fmt(v)} m/s at right angles to a magnetic field of ${B} T. The radius of its path is (e = 1.6 × 10⁻¹⁹ C)`, r, 'm', [q * B / (m * v), m * v * v / (q * B), r * 2],
      [`The magnetic force gives the centripetal force: qvB = mv²/r ⇒ r = mv/(qB).`, `r = ${fmt(m)} × ${fmt(v)} / (1.6 × 10⁻¹⁹ × ${B}) = ${fmt(r)} m.`]);
  }, { idea: 'The magnetic force is always at right angles to the motion, so it bends the path into a circle without changing the speed.', easy: 'r = mv/qB; period T = 2πm/qB does not depend on speed (cyclotron).', trap: 'Thinking the magnetic force changes the speed or kinetic energy.', tip: 'Equate qvB to mv²/r.' });

  /* ── 11. Magnetic Materials ── */
  kind('cp_mag_mat', 'Magnetic materials: susceptibility, permeability, Curie law', (R, L) => {
    const f = R.ri(0, 2);
    if (f === 0) { const chi = pick(R, [0.5, 1.5, 99, 499, 999]); return qn(R, `A material has magnetic susceptibility ${chi}. Its relative permeability is`, 1 + chi, '', [chi - 1, chi, 1 / chi], [`μr = 1 + χ.`, `μr = 1 + ${chi} = ${fmt(1 + chi)}.`]); }
    if (f === 1) { const T1 = pick(R, [200, 300]), c1 = pick(R, [0.003, 0.006, 0.0012]), T2 = T1 * pick(R, [2, 3]), c2 = c1 * T1 / T2;
      return qn(R, `A paramagnetic salt has susceptibility ${c1} at ${T1} K. Its susceptibility at ${T2} K is`, c2, '', [c1 * T2 / T1, c1, c1 * T1 * T1 / (T2 * T2)], [`Curie law: χ = C/T ⇒ χ ∝ 1/T.`, `χ₂ = ${c1} × ${T1}/${T2} = ${fmt(c2)}.`]); }
    const all = [['diamagnetic', 'small and negative'], ['paramagnetic', 'small and positive'], ['ferromagnetic', 'very large and positive']], c = pick(R, all);
    return q4(R, `The magnetic susceptibility of a ${c[0]} substance is`, c[1], ['small and negative', 'small and positive', 'very large and positive', 'zero'].filter(x => x !== c[1]),
      [`Diamagnetic: weakly repelled, χ small and negative. Paramagnetic: weakly attracted, χ small and positive. Ferromagnetic: strongly attracted, χ very large.`]);
  }, { idea: 'Materials respond to a magnet in three ways: weakly pushed away (dia), weakly pulled (para), strongly pulled (ferro).', easy: 'μr = 1 + χ. Para: χ ∝ 1/T (Curie). Ferro becomes para above the Curie temperature.', trap: 'Giving diamagnetic materials a positive χ.', tip: 'Sign of χ tells the class.' });

  /* ── 12. Electromagnetic Induction ── */
  kind('cp_emi_emf', 'Induced emf: moving rod, changing flux, self inductance', (R, L) => {
    const f = R.ri(0, 2);
    if (f === 0) { const B = pick(R, [0.2, 0.5, 1, 2]), l = pick(R, [0.2, 0.5, 1]), v = pick(R, [2, 5, 10]), e = B * l * v;
      return qn(R, `A rod of length ${l} m moves at ${v} m/s at right angles to a magnetic field of ${B} T. The emf induced across its ends is`, e, 'V', [B * v / l, B * l / v, B * l * v * v], [`Motional emf: e = B l v.`, `e = ${B} × ${l} × ${v} = ${fmt(e)} V.`]); }
    if (f === 1) { const N = pick(R, [50, 100, 200]), d = pick(R, [0.01, 0.02, 0.05]), t = pick(R, [0.1, 0.2, 0.5]), e = N * d / t;
      return qn(R, `The magnetic flux through each turn of a coil of ${N} turns changes by ${d} Wb in ${t} s. The average induced emf is`, e, 'V', [d / t, N * d * t, N * t / d], [`Faraday: e = N ΔΦ/Δt.`, `e = ${N} × ${d} / ${t} = ${fmt(e)} V.`]); }
    const Lh = pick(R, [0.1, 0.2, 0.5, 2]), I = pick(R, [2, 4, 5, 10]), t = pick(R, [0.1, 0.01, 0.05]), e = Lh * I / t;
    return qn(R, `The current in a coil of self inductance ${Lh} H falls from ${I} A to zero in ${t} s. The average emf induced is`, e, 'V', [Lh * I * t, Lh / (I * t), 0.5 * Lh * I * I], [`e = L ΔI/Δt.`, `e = ${Lh} × ${I} / ${t} = ${fmt(e)} V.`]);
  }, { idea: 'A changing magnetic flux through a circuit pushes charges round it; the faster the change, the larger the emf.', easy: 'e = Blv; e = N ΔΦ/Δt; e = L ΔI/Δt.', trap: 'Forgetting N, the number of turns.', tip: 'Find the change, divide by the time.' });

  /* ── 13. AC Circuits ── */
  kind('cp_acc_basic', 'AC: rms values, reactance, resonance', (R, L) => {
    const f = R.ri(0, 2);
    if (f === 0) { const V0 = pick(R, [100, 141.4, 200, 311, 282.8]), Vr = V0 / Math.SQRT2;
      return qn(R, `An AC voltage has a peak value of ${V0} V. Its rms value is`, Vr, 'V', [V0 * Math.SQRT2, V0 / 2, V0 * 2 / Math.PI], [`V(rms) = V₀/√2.`, `${V0}/1.414 = ${fmt(Vr)} V.`]); }
    if (f === 1) { const Lh = pick(R, [0.1, 0.2, 0.5]), fr = pick(R, [50, 100]), X = 2 * Math.PI * fr * Lh;
      return qn(R, `The inductive reactance of a ${Lh} H coil at ${fr} Hz is (π = 3.14)`, 2 * 3.14 * fr * Lh, 'Ω', [3.14 * fr * Lh, 1 / (2 * 3.14 * fr * Lh), fr * Lh], [`X(L) = ωL = 2πfL.`, `X(L) = 2 × 3.14 × ${fr} × ${Lh} = ${fmt(2 * 3.14 * fr * Lh)} Ω.`]); }
    const Lh = pick(R, [0.1, 0.4, 1]), Cf = pick(R, [10, 25, 100]) * 1e-6, w = 1 / Math.sqrt(Lh * Cf);
    return qn(R, `An LC circuit has L = ${Lh} H and C = ${fmt(Cf * 1e6)} μF. Its angular frequency at resonance is`, w, 'rad/s', [Math.sqrt(Lh * Cf), 1 / (Lh * Cf), w / (2 * Math.PI)], [`At resonance X(L) = X(C) ⇒ ω₀ = 1/√(LC).`, `ω₀ = 1/√(${Lh} × ${fmt(Cf)}) = ${fmt(w)} rad/s.`]);
  }, { idea: 'The rms value is the steady DC that heats a resistor equally; a coil opposes AC more at high frequency, a capacitor less.', easy: 'rms = peak × 0.707. XL = 2πfL, XC = 1/2πfC. Resonance: ω = 1/√LC.', trap: 'Multiplying by √2 in place of dividing.', tip: 'rms is always smaller than the peak.' });

  /* ── 14. Dual Nature of Radiation and Matter ── */
  kind('cp_dual_photo', 'Photoelectric effect', (R, L) => {
    const phi = pick(R, [1.8, 2, 2.2, 2.5, 3]), lam = pick(R, [248, 310, 400, 413.3]), E = 1240 / lam, K = E - phi;
    if (K <= 0) return null;
    if (R.r() < 0.5) return qn(R, `Light of wavelength ${lam} nm falls on a metal of work function ${phi} eV. The maximum kinetic energy of the photoelectrons is (hc = 1240 eV nm)`, K, 'eV', [E, E + phi, phi], [`Photon energy E = hc/λ = 1240/${lam} = ${fmt(E)} eV.`, `Einstein: K(max) = E − φ = ${fmt(E)} − ${phi} = ${fmt(K)} eV.`]);
    return qn(R, `The work function of a metal is ${phi} eV. Its threshold wavelength is (hc = 1240 eV nm)`, 1240 / phi, 'nm', [phi * 1240 / 1000, 1240 / phi / 2, 1240 * phi], [`At threshold the photon energy equals φ: λ₀ = hc/φ.`, `λ₀ = 1240/${phi} = ${fmt(1240 / phi)} nm.`]);
  }, { idea: 'Light comes in packets (photons); one photon frees one electron only if its energy beats the work function.', easy: 'E (eV) = 1240 / λ (nm). Kmax = E − φ; stopping potential in volts = Kmax in eV.', trap: 'Thinking brighter light gives faster electrons (it gives more electrons).', tip: 'Work in eV and nm.' });

  kind('cp_dual_debroglie', 'de Broglie wavelength', (R, L) => {
    const V = pick(R, [100, 400, 900, 2500, 10000]), lam = 1.227 / Math.sqrt(V);
    if (L === 3) { const k = pick(R, [4, 9]); return q4(R, `The accelerating voltage of an electron is made ${k} times. Its de Broglie wavelength becomes`, `1/${Math.sqrt(k)} times`, [`${Math.sqrt(k)} times`, `1/${k} times`, `${k} times`, 'unchanged'], [`λ = h/√(2meV) ⇒ λ ∝ 1/√V.`, `${k} times V ⇒ λ/${Math.sqrt(k)}.`]); }
    return qn(R, `An electron is accelerated from rest through ${V} V. Its de Broglie wavelength is (use λ = 1.227/√V nm)`, lam, 'nm', [1.227 / V, 1.227 * Math.sqrt(V) / 100, lam * 2], [`λ = h/p = h/√(2meV) = 1.227/√V nm.`, `λ = 1.227/√${V} = 1.227/${Math.sqrt(V)} = ${fmt(lam)} nm.`]);
  }, { idea: 'Moving particles behave like waves; the larger the momentum, the shorter the wave.', easy: 'Electron: λ = 1.227/√V nm.', trap: 'Using 1/V in place of 1/√V.', tip: 'Take the square root of V.' });

  /* ── 15. Structure of Atoms and Nuclei ── */
  kind('cp_atom_bohr', 'Bohr model: radius, energy, spectral lines', (R, L) => {
    const f = R.ri(0, 2), n = R.ri(2, 5);
    if (f === 0) return qn(R, `The energy of the electron of a hydrogen atom in the n = ${n} orbit is (ground state −13.6 eV)`, -13.6 / (n * n), 'eV', [-13.6 / n, 13.6 / (n * n), -13.6 * n * n], [`Eₙ = −13.6/n² eV.`, `E = −13.6/${n * n} = ${fmt(-13.6 / (n * n))} eV.`], { anySign: true });
    if (f === 1) return qn(R, `The radius of the n = ${n} Bohr orbit of hydrogen, if the first orbit has radius 0.53 Å, is`, 0.53 * n * n, 'Å', [0.53 * n, 0.53 / (n * n), 0.53 * n * n * n], [`rₙ = r₁ n².`, `r = 0.53 × ${n * n} = ${fmt(0.53 * n * n)} Å.`]);
    const m = R.ri(3, 6), c = m * (m - 1) / 2;
    return qn(R, `Hydrogen atoms are excited to the n = ${m} level. The number of spectral lines they can emit on returning to the ground state is`, c, '', [m - 1, m, m * (m - 1)], [`Lines from level n: n(n − 1)/2 (every pair of levels gives one line).`, `${m} × ${m - 1} / 2 = ${c}.`]);
  }, { idea: 'The electron can stay only in fixed orbits; it gives out light when it jumps down.', easy: 'r ∝ n², E ∝ −1/n², lines = n(n − 1)/2.', trap: 'Using r ∝ n.', tip: 'Square n.' });

  kind('cp_atom_decay', 'Radioactive decay and binding energy', (R, L) => {
    if (R.r() < 0.6) { const T = pick(R, [2, 5, 10, 20, 30]), k = R.ri(2, 4), t = T * k, fr = 1 / 2 ** k, N0 = pick(R, [800, 1600, 6400]);
      return qn(R, `A radioactive sample has a half-life of ${T} days. Of ${N0} nuclei, the number left after ${t} days is`, N0 * fr, '', [N0 / k, N0 * (1 - fr), N0 / (2 * k)], [`After each half-life half the nuclei are left: N = N₀ (½)^(t/T).`, `t/T = ${k} ⇒ N = ${N0} / ${2 ** k} = ${N0 * fr}.`]); }
    const dm = pick(R, [0.1, 0.2, 0.03, 0.5]), E = dm * 931.5;
    return qn(R, `The mass defect of a nucleus is ${dm} u. Its binding energy is (1 u = 931.5 MeV)`, E, 'MeV', [dm * 931.5 / 2, dm / 931.5 * 1e4, E * 10], [`Binding energy = Δm × 931.5 MeV/u.`, `E = ${dm} × 931.5 = ${fmt(E)} MeV.`]);
  }, { idea: 'Each half-life removes half of what is left — never all of it.', easy: 'Count half-lives: 1 → ½, 2 → ¼, 3 → ⅛.', trap: 'Thinking two half-lives finish the sample.', tip: 'Find t/T first.' });

  /* ── 16. Semiconductor Devices ── */
  const GATES = { AND: (a, b) => a & b, OR: (a, b) => a | b, NAND: (a, b) => 1 - (a & b), NOR: (a, b) => 1 - (a | b), XOR: (a, b) => a ^ b };
  kind('cp_semi_gate', 'Logic gates: output for given inputs', (R, L) => {
    if (R.r() < 0.5) { const W = { AND: 'both inputs are 1', NAND: 'at least one input is 0', OR: 'at least one input is 1', NOR: 'both inputs are 0', XOR: 'the two inputs are different' }, g = pick(R, Object.keys(W));
      return q4(R, `The output of a two-input ${g} gate is 1 only when`, W[g], Object.values(W).filter(x => x !== W[g]), [`${g}: ${{ AND: 'Y = A·B', OR: 'Y = A + B', NAND: 'Y = (A·B)′, the opposite of AND', NOR: 'Y = (A + B)′, the opposite of OR', XOR: 'Y = AB′ + A′B' }[g]}.`, `So Y = 1 only when ${W[g]}.`]); }
    const [nm, row] = pick(R, [['NAND', [1, 1, 1, 0]], ['NOR', [1, 0, 0, 0]], ['AND', [0, 0, 0, 1]], ['OR', [0, 1, 1, 1]], ['XOR', [0, 1, 1, 0]]]);
    return q4(R, `A gate gives outputs ${row.join(', ')} for the inputs (A, B) = (0, 0), (0, 1), (1, 0), (1, 1). The gate is`, nm, ['NAND', 'NOR', 'AND', 'OR', 'XOR'].filter(x => x !== nm), [`Check (1, 1) and (0, 0) first: ${nm} gives ${row[3]} and ${row[0]}.`]);
  }, { idea: 'A gate is a rule turning input 0s and 1s into an output.', easy: 'AND: all 1. OR: any 1. NAND/NOR: the opposite of AND/OR. XOR: different inputs.', trap: 'Mixing NAND with NOR.', tip: 'Test the (1, 1) row first.' });

  kind('cp_semi_trans', 'Transistor: α and β; rectifier', (R, L) => {
    if (R.r() < 0.6) { const b = pick(R, [19, 24, 49, 99, 199]), a = b / (b + 1);
      if (R.r() < 0.5) return q4(R, `For a transistor the current gain β = ${b}. Its α is`, fmt(a, 4), [fmt(1 / (b + 1), 4), fmt((b + 1) / b, 4), fmt(b / (b - 1), 4), fmt(1 - a / 2, 4)], [`α = β/(1 + β).`, `α = ${b}/${b + 1} = ${fmt(a, 4)}.`]);
      const Ib = pick(R, [10, 20, 40, 50]), Ic = b * Ib / 1000;
      return qn(R, `The base current of a transistor with β = ${b} is ${Ib} μA. Its collector current is`, Ic, 'mA', [Ic + Ib / 1000, Ib / b, Ic * 10], [`Ic = β Ib.`, `Ic = ${b} × ${Ib} μA = ${fmt(b * Ib)} μA = ${fmt(Ic)} mA.`]); }
    const f = pick(R, [50, 60]), full = R.r() < 0.5;
    return qn(R, `The input to a ${full ? 'full' : 'half'}-wave rectifier is AC of ${f} Hz. The frequency of the ripple in its output is`, full ? 2 * f : f, 'Hz', [full ? f : 2 * f, f / 2, 4 * f], [full ? `A full-wave rectifier gives two pulses in each cycle ⇒ 2f.` : `A half-wave rectifier gives one pulse in each cycle ⇒ f.`]);
  }, { idea: 'In a transistor a small base current controls a large collector current.', easy: 'β = α/(1 − α), α = β/(1 + β); Ie = Ib + Ic.', trap: 'Thinking α can be more than 1 (it is always a little less).', tip: 'α ≈ 0.95–0.99, β ≈ 20–200.' });
})(this);
