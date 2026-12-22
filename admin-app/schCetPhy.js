/* ════════════════════════════════════════
   schCetPhy.js — MHT-CET Physics kinds (Std XII whole book, Std XI listed chapters).
   Own question forms (2025 paper forms), facts checked in the Balbharati English books (E:MHT CET PAPERSooks).
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const S = root.SCH, C = S && S.CETKIT; if (!C) return;
  const { fmt, u, q4, qn, pick, kind, G } = C;
  /* ═════════════ PHYSICS — Std XII ═════════════ */

  /* ── 1. Rotational Dynamics ── */
  kind('cp_rot_bank', 'Banking of roads: safe speed / angle', (R, L) => {
    for (let i = 0; i < 50; i++) {
      const r = pick(R, [20, 25, 40, 50, 80, 100, 125, 160, 200, 250]), v = R.ri(5, 30), t = v * v / (10 * r);
      if (t > 1 || Math.round(t * 1000) !== t * 1000) continue;
      if (L === 1 || R.r() < 0.5) return qn(R, `A curved road of radius ${r} m is banked so that tan θ = ${fmt(t)}. Neglecting friction, the speed at which a car can take the turn safely is (${G})`, v, 'm/s',
        [v * v, Math.sqrt(r * t), Math.sqrt(10 * r / t), Math.sqrt(r * 10 * t / 2)],
        [`On a banked road without friction, the horizontal part of the normal force gives the centripetal force: tan θ = v²/(rg).`, `So v = √(r g tan θ) = √(${r} × 10 × ${fmt(t)}) = √${v * v} = ${v} m/s.`]);
      const tf = x => `tan θ = ${fmt(x)}`;
      return q4(R, `A car moves at ${v} m/s on a curve of radius ${r} m. For no friction to be needed, the road must be banked at an angle θ given by (${G})`, tf(t),
        [tf(v / (10 * r) < 0.001 ? 0.0011 : v / (10 * r)), tf(10 * r / (v * v) > 50 ? 3 * t : 10 * r / (v * v)), tf(v * v / r), tf(2 * t)],
        [`Banking condition: tan θ = v²/(r g).`, `tan θ = ${v}² / (${r} × 10) = ${v * v}/${10 * r} = ${fmt(t)}.`]);
    }
    return null;
  }, { idea: 'On a banked road the normal force tilts inward; its horizontal part supplies the centripetal force mv²/r.', easy: 'Remember the triangle: tan θ = v²/(rg). Safe speed rises with √(r tan θ) — it does not depend on the mass.', trap: 'Forgetting the square root (writing v = r g tan θ) or dropping g.', tip: 'Check units: r g tan θ is in m²/s², so its square root is a speed.' });

  kind('cp_rot_vcircle', 'Vertical circle: critical speeds and tension', (R, L) => {
    const f = R.ri(0, L === 1 ? 1 : 2);
    if (f === 0) { const r = pick(R, [0.1, 0.4, 0.9, 1.6, 2.5, 3.6, 4.9, 6.4, 8.1, 10]), v = Math.sqrt(10 * r);
      return qn(R, `A stone tied to a string of length ${r} m is whirled in a vertical circle. The minimum speed at the highest point so that the string just stays taut is (${G})`, v, 'm/s',
        [Math.sqrt(50 * r), Math.sqrt(20 * r), 10 * r], [`At the top, for the minimum speed the tension is zero and gravity alone gives the centripetal force: mg = mv²/r.`, `v = √(g r) = √(10 × ${r}) = ${fmt(v)} m/s.`]); }
    if (f === 1) { const r = pick(R, [0.08, 0.32, 0.5, 0.72, 1.28, 1.62, 2, 4.5, 8]), v = Math.sqrt(50 * r);
      return qn(R, `A body is revolved in a vertical circle of radius ${r} m. The minimum speed it must have at the lowest point to complete the circle is (${G})`, v, 'm/s',
        [Math.sqrt(10 * r), Math.sqrt(20 * r), Math.sqrt(40 * r)], [`Minimum speed at the top is √(gr). Energy from bottom to top: ½mv₁² = ½m(gr) + mg(2r) ⇒ v₁² = 5gr.`, `v₁ = √(5 × 10 × ${r}) = √${fmt(50 * r)} = ${fmt(v)} m/s.`]); }
    const m = pick(R, [0.1, 0.2, 0.25, 0.5, 1, 2]), d = 6 * m * 10;
    return qn(R, `A mass of ${m} kg moves in a vertical circle on a string. The difference between the tensions at the lowest and the highest points is (${G})`, d, 'N',
      [2 * m * 10, 4 * m * 10, 5 * m * 10], [`T(bottom) − T(top) = 6 mg, for any speed (from energy conservation over a height 2r).`, `6 × ${m} × 10 = ${fmt(d)} N.`]);
  }, { idea: 'At the top gravity helps the tension; at the bottom tension must beat gravity. Energy links the two points (height 2r).', easy: 'Top: √(gr). Bottom: √(5gr). Tension difference: 6 mg — learn the three numbers 1, 5, 6.', trap: 'Using √(2gr) or √(4gr) at the bottom (forgetting the speed needed at the top).', tip: 'Read whether the question asks the top or the bottom.' });

  const BODY = [ // body, axis, factor of M R² (= K²/R²), formula
    ['thin ring', 'about its own axis (through the centre, perpendicular to its plane)', 1, 'MR²'], ['disc', 'about its own axis (through the centre, perpendicular to its plane)', 0.5, 'MR²/2'],
    ['solid sphere', 'about a diameter', 0.4, '2MR²/5'], ['thin hollow sphere', 'about a diameter', 2 / 3, '2MR²/3'],
    ['solid cylinder', 'about its own axis', 0.5, 'MR²/2'], ['thin ring', 'about a diameter', 0.5, 'MR²/2'], ['disc', 'about a diameter', 0.25, 'MR²/4']].map(([b, ax, f, l]) => [b, ax, f, l, `${b} ${ax.split(' (')[0]}`]);
  kind('cp_rot_mi', 'Moment of inertia of standard bodies', (R, L) => {
    if (L >= 2 && R.r() < 0.5) {   // rod: centre vs end (parallel axes)
      const M = pick(R, [0.3, 0.6, 1.2, 1.5, 3, 6]), Lr = pick(R, [0.5, 1, 1.2, 2]), c = M * Lr * Lr / 12, e = M * Lr * Lr / 3, end = R.r() < 0.5;
      return qn(R, `A thin uniform rod of mass ${M} kg and length ${Lr} m. Its moment of inertia about an axis perpendicular to it through ${end ? 'one end' : 'its centre'} is`, end ? e : c, 'kg m²',
        [end ? c : e, M * Lr * Lr, M * Lr * Lr / 2], end ? [`About the centre: I = ML²/12. Parallel axes: I(end) = ML²/12 + M(L/2)² = ML²/3.`, `I = ${M} × ${Lr}² / 3 = ${fmt(e)} kg m².`] : [`About the centre: I = ML²/12.`, `I = ${M} × ${Lr}² / 12 = ${fmt(c)} kg m².`]);
    }
    const b = pick(R, BODY.slice(0, L === 1 ? 4 : 7)), M = pick(R, [0.5, 1, 2, 2.5, 4, 5]), r = pick(R, [0.1, 0.2, 0.3, 0.5, 0.4]), I = b[2] * M * r * r;
    const other = BODY.filter(x => x[2] !== b[2]).map(x => x[2] * M * r * r);
    return qn(R, `A ${b[0]} has mass ${M} kg and radius ${fmt(r * 100)} cm. Its moment of inertia ${b[1]} is`, I, 'kg m²', [...other, b[2] * M * r, b[2] * M * 4 * r * r],
      [`For a ${b[4]}: I = ${b[3]}.`, `Radius ${fmt(r * 100)} cm = ${r} m (always change to metres).`, `I = ${fmt(b[2])} × ${M} × ${r}² = ${fmt(I)} kg m².`]);
  }, { idea: 'Moment of inertia is how the mass is spread from the axis: the farther the mass, the larger I. A ring keeps all mass at R, so it has the largest.', easy: 'Order for the same M and R: ring (1) > hollow sphere (2/3) > disc (1/2) > solid sphere (2/5).', trap: 'Using the radius in cm, or the diameter in place of the radius.', tip: 'First write the body’s formula, then the units in metres.' });

  kind('cp_rot_gyr', 'Radius of gyration', (R, L) => {
    const b = pick(R, BODY), kk = b[2], k = Math.sqrt(kk), lab = { 1: 'R', 0.5: 'R/√2', 0.4: '√(2/5) R', [2 / 3]: '√(2/3) R', 0.25: 'R/2' };
    if (L === 1) return q4(R, `The radius of gyration of a ${b[0]} of radius R, ${b[1]}, is`, lab[kk], Object.values(lab).filter(x => x !== lab[kk]),
      [`I = M K², so K = √(I/M).`, `For a ${b[4]}, I = ${b[3]} ⇒ K² = ${fmt(kk)} R² ⇒ K = ${lab[kk]}.`]);
    const r = pick(R, [10, 20, 30, 40, 50]), K0 = k * r;
    return qn(R, `A ${b[0]} has radius ${r} cm. Its radius of gyration ${b[1]} is`, K0, 'cm', BODY.filter(x => x[2] !== kk).map(x => Math.sqrt(x[2]) * r).concat([kk * r]),
      [`K = √(I/M). For a ${b[4]}: K² = ${fmt(kk)} R².`, `K = √${fmt(kk)} × ${r} = ${fmt(K0)} cm.`]);
  }, { idea: 'Radius of gyration K is the distance at which all the mass could sit and give the same I: I = MK².', easy: 'K is the square root of the number in front of MR².', trap: 'Writing K = I/M (forgetting the square root), e.g. R/2 for a disc.', tip: 'Take √ of the factor: disc ½ → 1/√2.' });

  kind('cp_rot_amc', 'Conservation of angular momentum', (R, L) => {
    const f = L === 1 ? 0 : R.ri(0, 1);
    if (f === 0) { const I1 = pick(R, [2, 3, 4, 5, 6, 8]), k = pick(R, [2, 3, 4]), n1 = pick(R, [1, 1.5, 2, 3]), n2 = n1 * k;
      return qn(R, `A dancer spins at ${n1} rotations per second with arms stretched (moment of inertia ${I1} kg m²). She folds her arms and her moment of inertia becomes ${fmt(I1 / k)} kg m². Her new rate of spinning is`, n2, 'rotations/s',
        [n1 / k, n1 * k * k, n1 * Math.sqrt(k)], [`No outside torque ⇒ angular momentum stays the same: I₁ω₁ = I₂ω₂.`, `ω₂ = I₁ω₁ / I₂ = ${I1} × ${n1} / ${fmt(I1 / k)} = ${fmt(n2)} rotations/s.`]); }
    const I1 = pick(R, [2, 3, 4, 6]), k = pick(R, [2, 3, 4]), E = k;
    return q4(R, `When a spinning body pulls in its mass, its moment of inertia becomes 1/${k} of the first value. Its rotational kinetic energy becomes`, `${E} times`,
      [`1/${k} times`, `${k * k} times`, 'unchanged', `√${k} times`], [`L = Iω is conserved ⇒ ω becomes ${k} times.`, `K = L²/(2I): L is fixed and I is 1/${k} ⇒ K becomes ${k} times (the work done by the muscles adds energy).`]);
  }, { idea: 'With no outside torque, Iω stays the same: smaller I means faster spin.', easy: 'I down by k ⇒ ω up by k ⇒ kinetic energy up by k (use K = L²/2I).', trap: 'Thinking kinetic energy stays the same — only angular momentum is conserved.', tip: 'Write I₁ω₁ = I₂ω₂ first.' });

  const ROLL = [['ring', 1], ['hollow sphere', 2 / 3], ['disc', 0.5], ['solid sphere', 0.4]];
  kind('cp_rot_roll', 'Rolling motion: energy share and acceleration on an incline', (R, L) => {
    const [nm, kk] = pick(R, ROLL);
    if (L === 1 || R.r() < 0.4) { const fr = kk / (1 + kk), lab = x => { const t = [[1, 2], [2, 5], [1, 3], [2, 7]].find(([p, q]) => Math.abs(p / q - x) < 1e-9); return `${t[0]}/${t[1]}`; };
      return q4(R, `A ${nm} rolls without slipping. The fraction of its total kinetic energy that is rotational is`, lab(fr), ['1/2', '2/5', '1/3', '2/7'].filter(x => x !== lab(fr)),
        [`Rolling KE = ½mv²(1 + K²/R²); rotational part = ½mv²(K²/R²).`, `For a ${nm}, K²/R² = ${fmt(kk)} ⇒ fraction = ${fmt(kk)}/(1 + ${fmt(kk)}) = ${lab(fr)}.`]); }
    const th = pick(R, [30, 30, 37, 53]), s = { 30: 0.5, 37: 0.6, 53: 0.8 }[th], a = 10 * s / (1 + kk);
    return qn(R, `A ${nm} rolls down an incline of ${th}° without slipping. Its acceleration is (${G}${th !== 30 ? `, sin ${th}° = ${s}` : ''})`, a, 'm/s²',
      ROLL.filter(x => x[1] !== kk).map(x => 10 * s / (1 + x[1])).concat([10 * s]), [`a = g sin θ / (1 + K²/R²).`, `For a ${nm}, K²/R² = ${fmt(kk)}: a = 10 × ${s} / ${fmt(1 + kk)} = ${fmt(a)} m/s².`]);
  }, { idea: 'A rolling body shares its energy between moving forward and spinning; the more it must spin (larger K²/R²), the slower it rolls down.', easy: 'Race down an incline: solid sphere wins, then disc, then hollow sphere, ring last.', trap: 'Using g sin θ (that is sliding with no friction, no rolling).', tip: 'Find K²/R² of the body first: ring 1, hollow sphere 2/3, disc 1/2, solid sphere 2/5.' });

  /* ── 2. Mechanical Properties of Fluids ── */
  kind('cp_flu_cap', 'Capillary rise', (R, L) => {
    const T = pick(R, [0.07, 0.072, 0.075]), r = pick(R, [0.1, 0.2, 0.25, 0.5]) * 1e-3, h = 2 * T / (r * 1000 * 10);
    if (L === 3) return q4(R, `Water rises to a height h in a capillary tube. In a tube of half the radius it will rise to`, '2h', ['h/2', '4h', 'h/4', '√2 h'], [`Jurin’s law: h = 2T cos θ / (rρg) ⇒ h ∝ 1/r.`, `Half the radius ⇒ twice the height: 2h.`]);
    return qn(R, `Water (surface tension ${T} N/m, density 1000 kg/m³, angle of contact 0°) rises in a capillary tube of radius ${fmt(r * 1000)} mm. The height of rise is (${G})`, h * 100, 'cm',
      [h * 50, h * 200, T / (r * 1000 * 10) * 100 * 4], [`h = 2T cos θ / (r ρ g), and cos 0° = 1.`, `r = ${fmt(r * 1000)} mm = ${fmt(r)} m.`, `h = 2 × ${T} / (${fmt(r)} × 1000 × 10) = ${fmt(h)} m = ${fmt(h * 100)} cm.`]);
  }, { idea: 'Surface tension pulls the liquid up along the wall; the column stops when its weight balances that pull.', easy: 'h ∝ 1/r: thinner tube, higher rise.', trap: 'Using the diameter in place of the radius (gives half the height).', tip: 'Change mm to m before putting the numbers in.' });

  kind('cp_flu_excess', 'Excess pressure in drops and bubbles; work to blow a bubble', (R, L) => {
    const T = pick(R, [0.03, 0.04, 0.05, 0.06, 0.07]), r = pick(R, [1, 2, 5, 10]) * 1e-3, f = R.ri(0, L === 1 ? 1 : 2);
    if (f === 0) return qn(R, `The excess pressure inside a liquid drop of radius ${fmt(r * 1000)} mm (surface tension ${T} N/m) is`, 2 * T / r, 'N/m²', [4 * T / r, T / r, 2 * T / (r * 1000)],
      [`A drop has one surface: P = 2T/r.`, `P = 2 × ${T} / ${fmt(r)} = ${fmt(2 * T / r)} N/m².`]);
    if (f === 1) return qn(R, `The excess pressure inside a soap bubble of radius ${fmt(r * 1000)} mm (surface tension ${T} N/m) is`, 4 * T / r, 'N/m²', [2 * T / r, 8 * T / r, T / r],
      [`A soap bubble has two surfaces (inside and outside): P = 4T/r.`, `P = 4 × ${T} / ${fmt(r)} = ${fmt(4 * T / r)} N/m².`]);
    const rc = pick(R, [1, 2, 3, 5]) * 1e-2, W = 8 * Math.PI * rc * rc * T;
    return qn(R, `The work done in blowing a soap bubble of radius ${fmt(rc * 100)} cm (surface tension ${T} N/m) is (take π = 3.14)`, 8 * 3.14 * rc * rc * T, 'J', [4 * 3.14 * rc * rc * T, 16 * 3.14 * rc * rc * T, 8 * 3.14 * rc * T],
      [`Work = T × increase in surface area. A bubble has two surfaces: area = 2 × 4πr² = 8πr².`, `W = 8 × 3.14 × (${fmt(rc)})² × ${T} = ${fmt(8 * 3.14 * rc * rc * T)} J.`]);
  }, { idea: 'A curved surface pulls inward, so the pressure inside is higher. Each surface adds 2T/r.', easy: 'Drop: 2T/r (one surface). Bubble in air: 4T/r (two surfaces).', trap: 'Forgetting that a soap bubble has two surfaces.', tip: 'Count the surfaces first.' });

  kind('cp_flu_drops', 'Small drops merge into one big drop', (R, L) => {
    const n = pick(R, [8, 27, 64, 125, 1000]), c = Math.round(Math.cbrt(n)), f = R.ri(0, 1);
    if (f === 0) return q4(R, `${n} identical rain drops falling with terminal velocity v join to form one big drop. The terminal velocity of the big drop is`, `${c * c} v`, [`${c} v`, `${n} v`, `${c ** 3 * c} v`, `v/${c}`],
      [`Volume is the same: (4/3)πR³ = ${n} × (4/3)πr³ ⇒ R = ${c} r.`, `Terminal velocity v ∝ r² (Stokes): new v = ${c}² v = ${c * c} v.`]);
    return q4(R, `${n} identical small drops of a liquid combine into one big drop. The ratio of the total surface energy before to after is`, `${c} : 1`, [`1 : ${c}`, `${c * c} : 1`, `${n} : 1`, '1 : 1'],
      [`R = ${c} r (same volume).`, `Before: ${n} × 4πr² T; after: 4π(${c}r)² T = ${c * c} × 4πr² T.`, `Ratio = ${n} : ${c * c} = ${c} : 1 (energy is released when drops merge).`]);
  }, { idea: 'When drops merge the volume is kept: n small cubes of r make one R = n^(1/3) r. Surface area falls, so energy is released.', easy: 'n = 8, 27, 64 → R = 2r, 3r, 4r. Terminal velocity ∝ r², surface ∝ r².', trap: 'Taking R = n r (that keeps length, not volume).', tip: 'Write R = ∛n · r first.' });

  kind('cp_flu_stokes', 'Terminal velocity (Stokes’ law)', (R, L) => {
    const r = pick(R, [0.1, 0.2, 0.3, 0.5]) * 1e-3, rho = pick(R, [2000, 2700, 7800, 8000]), s = pick(R, [1000, 1260]), eta = pick(R, [0.1, 0.5, 1, 1.5]), v = 2 * r * r * (rho - s) * 10 / (9 * eta);
    return qn(R, `A small ball of radius ${fmt(r * 1000)} mm and density ${rho} kg/m³ falls through a liquid of density ${s} kg/m³ and viscosity ${eta} Pa s. Its terminal velocity is (${G})`, v, 'm/s',
      [2 * r * r * rho * 10 / (9 * eta), 2 * r * (rho - s) * 10 / (9 * eta), 2 * 4 * r * r * (rho - s) * 10 / (9 * eta)],
      [`At terminal velocity: weight = buoyancy + viscous force ⇒ v = 2r²(ρ − σ)g / (9η).`, `v = 2 × (${fmt(r)})² × (${rho} − ${s}) × 10 / (9 × ${eta}) = ${fmt(v)} m/s.`]);
  }, { idea: 'Viscous drag grows with speed; when drag + buoyancy equals weight, the speed stops growing.', easy: 'v ∝ r²: double radius, four times speed.', trap: 'Forgetting to subtract the liquid’s density (buoyancy).', tip: 'Write ρ − σ in the bracket first.' });

  kind('cp_flu_flow', 'Equation of continuity and Torricelli', (R, L) => {
    if (R.r() < 0.5) { const d1 = pick(R, [2, 4, 6]), k = pick(R, [2, 3]), d2 = d1 / k, v1 = pick(R, [1, 2, 3]), v2 = v1 * k * k;
      return qn(R, `Water flows through a pipe at ${v1} m/s where its diameter is ${d1} cm. Where the diameter is ${fmt(d2)} cm, the speed is`, v2, 'm/s', [v1 * k, v1 / (k * k), v1 * k * k * k],
        [`Continuity: A₁v₁ = A₂v₂, and A ∝ d².`, `v₂ = v₁ (d₁/d₂)² = ${v1} × ${k}² = ${v2} m/s.`]); }
    const h = pick(R, [0.2, 0.45, 0.8, 1.25, 1.8, 3.2, 5]), v = Math.sqrt(20 * h);
    return qn(R, `Water comes out of a small hole ${h} m below the water surface in a wide tank. Its speed is (${G})`, v, 'm/s', [Math.sqrt(10 * h), 20 * h, Math.sqrt(40 * h)],
      [`Torricelli: v = √(2gh) (same as a free fall through h).`, `v = √(2 × 10 × ${h}) = ${fmt(v)} m/s.`]);
  }, { idea: 'Liquid cannot pile up in a pipe: where the pipe is narrow it must move faster.', easy: 'Speed ∝ 1/d²: half the diameter → four times the speed.', trap: 'Using v ∝ 1/d (forgetting the area goes as d²).', tip: 'Area, not diameter, goes into A₁v₁ = A₂v₂.' });

  /* ── 3. Kinetic Theory of Gases and Radiation ── */
  kind('cp_ktg_rms', 'RMS speed and temperature', (R, L) => {
    const f = R.ri(0, L === 1 ? 0 : 1);
    if (f === 0) { const k = pick(R, [4, 9, 16]), T1 = pick(R, [27, 127, 227]), K1 = T1 + 273, K2 = K1 * k, T2 = K2 - 273;
      return q4(R, `The temperature of a gas is ${T1} °C. To make the rms speed of its molecules ${Math.sqrt(k)} times, the temperature must be raised to`, `${T2} °C`, [`${T1 * k} °C`, `${K1 * Math.sqrt(k) - 273} °C`, `${K2} °C`, `${T1 * Math.sqrt(k)} °C`],
        [`v(rms) = √(3RT/M) ⇒ v ∝ √T (T in kelvin).`, `${Math.sqrt(k)} times speed ⇒ ${k} times T: ${K1} K × ${k} = ${K2} K = ${T2} °C.`]); }
    const pairs = [['oxygen (M = 32)', 'hydrogen (M = 2)', 32, 2], ['oxygen (M = 32)', 'helium (M = 4)', 32, 4], ['nitrogen (M = 28)', 'hydrogen (M = 2)', 28, 2]].filter(p => Number.isInteger(Math.sqrt(p[2] / p[3])));
    const p = pick(R, pairs), r0 = Math.sqrt(p[2] / p[3]);
    return q4(R, `At the same temperature, the ratio of the rms speed of ${p[1].split(' (')[0]} to that of ${p[0].split(' (')[0]} is (${p[1].split('(')[1].replace(')', '')}, ${p[0].split('(')[1].replace(')', '')})`, `${r0} : 1`, [`1 : ${r0}`, `${r0 * r0} : 1`, `1 : ${r0 * r0}`, '1 : 1'],
      [`v(rms) ∝ 1/√M at the same T.`, `Ratio = √(${p[2]}/${p[3]}) = ${r0} : 1 (the lighter gas is faster).`]);
  }, { idea: 'Temperature measures the average kinetic energy of molecules; ½mv² ∝ T.', easy: 'v ∝ √(T/M). Twice the speed needs four times the kelvin temperature.', trap: 'Multiplying the °C value — always change to kelvin first.', tip: 'Convert °C → K, square the speed factor, convert back.' });

  kind('cp_ktg_rad', 'Radiation: Stefan’s law and Wien’s law', (R, L) => {
    const f = R.ri(0, 2);
    if (f === 0) { const k = pick(R, [2, 3]), K = k ** 4;
      return q4(R, `The absolute temperature of a black body is made ${k} times. The energy it radiates per second becomes`, `${K} times`, [`${k} times`, `${k * k} times`, `${k ** 3} times`, `${2 * K} times`],
        [`Stefan–Boltzmann law: E = σT⁴.`, `${k}⁴ = ${K} times.`]); }
    if (f === 1) { const b = 2.9e-3, T = pick(R, [2900, 5800, 1450, 6000]), lm = b / T;
      return qn(R, `The temperature of a black body is ${T} K. The wavelength at which it radiates most energy is (Wien’s constant b = 2.9 × 10⁻³ m K)`, lm * 1e9, 'nm', [lm * 1e9 * 2, T / b * 1e-9, lm * 1e9 / 2],
        [`Wien’s law: λₘ T = b.`, `λₘ = 2.9 × 10⁻³ / ${T} = ${fmt(lm)} m = ${fmt(lm * 1e9)} nm.`]); }
    const a = pick(R, [0.2, 0.3, 0.4, 0.5]), t = pick(R, [0.1, 0.2, 0.3]), r = +(1 - a - t).toFixed(2);
    return q4(R, `A body absorbs ${a * 100}% and transmits ${t * 100}% of the radiant energy falling on it. Its coefficient of reflection is`, `${r}`, [`${+(a + t).toFixed(2)}`, `${+(1 - a).toFixed(2)}`, `${+(1 - t).toFixed(2)}`, `${+(a - t).toFixed(2)}`].filter(x => x !== `${r}`),
      [`a + r + t = 1 (all the falling energy is absorbed, reflected or transmitted).`, `r = 1 − ${a} − ${t} = ${r}.`]);
  }, { idea: 'A hotter body radiates much more (T⁴) and its peak colour shifts to shorter wavelength (λₘ ∝ 1/T).', easy: 'Double T → 16 times power; peak wavelength halves.', trap: 'Using °C in Stefan’s law, or T² in place of T⁴.', tip: 'Kelvin only.' });

  kind('cp_ktg_gamma', 'Degrees of freedom, Cp, Cv and γ', (R, L) => {
    const G2 = [['monatomic (e.g. He)', 3, '5/3', '3R/2', '5R/2'], ['diatomic (e.g. O₂, rigid)', 5, '7/5', '5R/2', '7R/2'], ['triatomic non-linear (rigid)', 6, '4/3', '3R', '4R']];
    const g = pick(R, L === 1 ? G2.slice(0, 2) : G2), f = R.ri(0, 2);
    if (f === 0) return q4(R, `For a ${g[0]} ideal gas, γ = Cp/Cv is`, g[2], ['5/3', '7/5', '4/3', '9/7'].filter(x => x !== g[2]), [`Degrees of freedom f = ${g[1]}; Cv = (f/2)R = ${g[3]}, Cp = Cv + R = ${g[4]}.`, `γ = 1 + 2/f = ${g[2]}.`]);
    if (f === 1) return q4(R, `The molar specific heat at constant volume of a ${g[0]} ideal gas is`, g[3], ['3R/2', '5R/2', '3R', '7R/2'].filter(x => x !== g[3]), [`f = ${g[1]}; each degree of freedom has ½RT per mole (equipartition).`, `Cv = (f/2)R = ${g[3]}.`]);
    return q4(R, `The number of degrees of freedom of a molecule of a ${g[0]} gas (ignore vibration) is`, `${g[1]}`, ['3', '5', '6', '7'].filter(x => x !== `${g[1]}`), [`Monatomic: 3 translation. Diatomic: 3 translation + 2 rotation = 5. Non-linear: 3 + 3 = 6.`]);
  }, { idea: 'Each way a molecule can store energy (degree of freedom) gets ½kT; more ways → larger heat capacity, smaller γ.', easy: 'γ = 1 + 2/f: 3 → 5/3, 5 → 7/5, 6 → 4/3.', trap: 'Mixing Cp and Cv (Cp is the bigger one, Cp − Cv = R).', tip: 'Find f first.' });

  /* ── 4. Thermodynamics ── */
  kind('cp_th_first', 'First law of thermodynamics', (R, L) => {
    const Q = pick(R, [200, 300, 500, 800, 1000]), W = pick(R, [50, 100, 150, 200, 300]), dU = Q - W;
    if (W >= Q) return null;
    if (R.r() < 0.5) return qn(R, `A gas is given ${Q} J of heat and does ${W} J of work on the surroundings. The change in its internal energy is`, dU, 'J', [Q + W, -dU, Q, W], [`First law: ΔU = Q − W (W = work done BY the gas).`, `ΔU = ${Q} − ${W} = ${dU} J.`], { anySign: true });
    return qn(R, `A gas does ${W} J of work while its internal energy rises by ${dU} J. The heat supplied is`, Q, 'J', [Math.abs(dU - W) || dU + 2 * W, dU, W, Q + W], [`Q = ΔU + W.`, `Q = ${dU} + ${W} = ${Q} J.`]);
  }, { idea: 'Heat given to a gas does two things: raises its internal energy and does work outside.', easy: 'Q = ΔU + W. Signs: heat in +, work by the gas +.', trap: 'Adding W in place of subtracting it.', tip: 'Write the sign of every term first.' });

  kind('cp_th_work', 'Work done by a gas (isobaric, isothermal)', (R, L) => {
    if (L === 1 || R.r() < 0.5) { const P = pick(R, [1e5, 2e5, 1.5e5]), V1 = pick(R, [1, 2, 3]), V2 = V1 + pick(R, [1, 2, 3]), Wv = P * (V2 - V1) * 1e-3;
      return qn(R, `A gas expands at a constant pressure of ${fmt(P)} Pa from ${V1} litre to ${V2} litres. The work done by the gas is`, Wv, 'J', [P * (V2 - V1), P * V2 * 1e-3, P * (V2 + V1) * 1e-3],
        [`At constant pressure: W = P ΔV.`, `ΔV = ${V2 - V1} litre${V2 - V1 > 1 ? 's' : ''} = ${V2 - V1} × 10⁻³ m³.`, `W = ${fmt(P)} × ${V2 - V1} × 10⁻³ = ${fmt(Wv)} J.`]); }
    const n = pick(R, [1, 2]), T = pick(R, [300, 400, 500]), r = pick(R, [2, 4, 8]), ln = { 2: 0.693, 4: 1.386, 8: 2.079 }[r], W = n * 8.31 * T * ln;
    return qn(R, `${n} mol of an ideal gas expands isothermally at ${T} K to ${r} times its volume. The work done by the gas is (R = 8.31 J/mol K, ln ${r} = ${ln})`, W, 'J', [n * 8.31 * T * r, n * 8.31 * T, n * 8.31 * T * ln / 2.303],
      [`Isothermal: W = nRT ln(V₂/V₁).`, `W = ${n} × 8.31 × ${T} × ${ln} = ${fmt(W)} J.`]);
  }, { idea: 'Work by a gas is the area under its P–V graph.', easy: 'Constant P: rectangle P × ΔV. Isothermal: nRT ln(V₂/V₁).', trap: 'Not changing litre to m³ (1 L = 10⁻³ m³).', tip: 'Units first: Pa × m³ = J.' });

  kind('cp_th_engine', 'Carnot engine efficiency and refrigerator', (R, L) => {
    const Th = pick(R, [400, 500, 600, 800, 1000]), Tc = pick(R, [200, 250, 300, 400]); if (Tc >= Th) return null;
    if (R.r() < 0.6) { const e = (1 - Tc / Th) * 100;
      return q4(R, `A Carnot engine works between ${Th} K and ${Tc} K. Its efficiency is`, `${fmt(e)}%`, [`${fmt(Tc / Th * 100)}%`, `${fmt((Th - Tc) / Tc * 100)}%`, `${fmt(100 - e / 2)}%`, `${fmt(e / 2)}%`],
        [`η = 1 − T(cold)/T(hot).`, `η = 1 − ${Tc}/${Th} = ${fmt(1 - Tc / Th)} = ${fmt(e)}%.`]); }
    const K = Tc / (Th - Tc);
    return q4(R, `A Carnot refrigerator takes heat from ${Tc} K and gives it to ${Th} K. Its coefficient of performance is`, fmt(K), [fmt(Th / (Th - Tc)), fmt(1 - Tc / Th), fmt((Th - Tc) / Tc), fmt(K * 2)],
      [`COP of a refrigerator K = T(cold) / (T(hot) − T(cold)).`, `K = ${Tc} / (${Th} − ${Tc}) = ${fmt(K)}.`]);
  }, { idea: 'No engine can turn all heat into work; the colder the sink compared with the source, the better the engine.', easy: 'η = 1 − Tc/Th; refrigerator COP = Tc/(Th − Tc).', trap: 'Using °C temperatures.', tip: 'Kelvin only; check η < 1.' });

})(this);
