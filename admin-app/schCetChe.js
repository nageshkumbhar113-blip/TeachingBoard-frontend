/* ════════════════════════════════════════
   schCetChe.js — MHT-CET Chemistry, Std XII physical chemistry (Solid State, Solutions, Ionic Equilibria, Chemical
   Thermodynamics, Electrochemistry, Chemical Kinetics). Own question forms; laws, symbols and constants as in the
   Balbharati English Std XII book (E:\MHT CET PAPERS\books\12_chemistry_en): R = 8.314 J K⁻¹ mol⁻¹ = 0.08205 L atm K⁻¹ mol⁻¹,
   W = −Pext ΔV (work done ON the system is +), 2.303RT/F = 0.0592 V at 25 °C, F = 96500 C, Kw = 1 × 10⁻¹⁴ at 298 K.
   The wrong options are the slips students make (n of the wrong cell, °C for K, forgot i, sign of W, log of the wrong ratio).
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const S = root.SCH, C = S && S.CETKIT; if (!C) return;
  const { fmt, q4, qn, pick, kind, sup } = C;
  const NA = 6.022e23, R8 = 8.314, RL = 0.08205, F = 96500;
  const lg = Math.log10, r2 = x => Math.round(x * 100) / 100;

  /* ── Solid State ── */
  kind('cc_ss_cell', 'Cubic cells: particles per cell, density, radius and edge, packing', (R, L) => {
    const CELL = { sc: { n: 1, name: 'simple cubic', ar: 'a = 2r', k: 2, pe: '52.4%', cn: 6 }, bcc: { n: 2, name: 'body-centred cubic (bcc)', ar: '√3 a = 4r', k: 4 / Math.sqrt(3), pe: '68%', cn: 8 }, fcc: { n: 4, name: 'face-centred cubic (fcc)', ar: '√2 a = 4r', k: 2 * Math.SQRT2, pe: '74%', cn: 12 } };
    const t = pick(R, ['sc', 'bcc', 'fcc']), c = CELL[t], f = R.ri(0, 3);
    if (f === 0) {   // density
      const M = pick(R, [27, 56, 63.5, 108, 197, 40, 23]), a = pick(R, [300, 350, 400, 408, 500]), d = c.n * M / ((a * 1e-10) ** 3 * NA);
      const wr = Object.values(CELL).filter(x => x !== c).map(x => x.n * M / ((a * 1e-10) ** 3 * NA));
      return qn(R, `A metal (molar mass ${M} g mol⁻¹) forms a ${c.name} lattice with edge length ${a} pm. Its density is (Nₐ = 6.022 × 10²³ mol⁻¹)`, d, 'g cm⁻³', [...wr, c.n * M / ((a * 1e-8) ** 3 * NA)],
        [`ρ = n M / (a³ Nₐ), n = ${c.n} for ${t}.`, `a = ${a} pm = ${a} × 10⁻¹⁰ cm ⇒ a³ = ${fmt((a * 1e-10) ** 3)} cm³.`, `ρ = ${c.n} × ${M} / (${fmt((a * 1e-10) ** 3)} × 6.022 × 10²³) = ${fmt(d)} g cm⁻³.`]);
    }
    if (f === 1) {   // radius from edge
      const a = pick(R, [300, 352, 400, 408, 500, 286]), r = a / c.k;
      return qn(R, `A metal crystallises in a ${c.name} lattice of edge length ${a} pm. The radius of the metal atom is`, r, 'pm', Object.values(CELL).filter(x => x !== c).map(x => a / x.k).concat([a / 4]),
        [`In ${t} the atoms touch along ${t === 'sc' ? 'the edge' : t === 'bcc' ? 'the body diagonal' : 'the face diagonal'}: ${c.ar}.`, `r = ${a} / ${fmt(c.k)} = ${fmt(r)} pm.`]);
    }
    if (f === 2) {   // particles per cell / compound formula
      if (R.r() < 0.5) return q4(R, `The number of atoms in one ${c.name} unit cell is`, String(c.n), ['1', '2', '4', '6', '8'], [`Corner atoms count 1/8, face atoms 1/2, a body-centre atom 1.`, `${t}: ${t === 'sc' ? '8 × 1/8 = 1' : t === 'bcc' ? '8 × 1/8 + 1 = 2' : '8 × 1/8 + 6 × 1/2 = 4'}.`]);
      return q4(R, `In a compound, atoms of A are at the corners of a cube and atoms of B at the centres of the faces. Its formula is`, 'AB₃', ['A₃B', 'AB', 'AB₂', 'A₂B'], [`A: 8 × 1/8 = 1; B: 6 × 1/2 = 3.`, `A : B = 1 : 3 ⇒ AB₃.`]);
    }
    if (R.r() < 0.5) return q4(R, `The packing efficiency of a ${c.name} lattice is`, c.pe, ['52.4%', '68%', '74%', '100%', '32%'], [`sc 52.4%, bcc 68%, fcc / ccp / hcp 74%.`]);
    return q4(R, `The coordination number of an atom in a ${c.name} lattice is`, String(c.cn), ['4', '6', '8', '12'], [`sc 6, bcc 8, fcc 12 (nearest neighbours).`]);
  }, { idea: 'A unit cell is the smallest box that repeats; corner atoms are shared by 8 boxes, face atoms by 2.', easy: 'Atoms per cell: sc 1, bcc 2, fcc 4. Touching line: sc edge (a = 2r), bcc body diagonal (√3a = 4r), fcc face diagonal (√2a = 4r).', trap: 'Leaving pm in the density formula: change a to cm (1 pm = 10⁻¹⁰ cm).', tip: 'Write n, M, a in cm first; then one line ρ = nM/(a³Nₐ).' });

  kind('cc_ss_defect', 'Crystal defects and kinds of solids', (R, L) => {
    const B = [
      ['Equal numbers of cations and anions are missing from their lattice sites. This defect is', 'Schottky defect', ['Frenkel defect', 'Metal excess defect', 'Interstitial defect'], 'Schottky: a cation–anion pair is missing; the density falls.'],
      ['A cation leaves its lattice site and sits in an interstitial site. This defect is', 'Frenkel defect', ['Schottky defect', 'Vacancy defect', 'Impurity defect'], 'Frenkel: the ion only moves inside the crystal; the density does not change.'],
      ['The density of an ionic crystal decreases in', 'Schottky defect', ['Frenkel defect', 'Interstitial defect', 'no defect'], 'Particles are missing (not moved) only in a Schottky defect.'],
      ['The density of a crystal does NOT change in', 'Frenkel defect', ['Schottky defect', 'Vacancy defect', 'Metal deficiency defect'], 'In a Frenkel defect no particle leaves the crystal.'],
      ['A substance with the same properties in all directions is called', 'isotropic', ['anisotropic', 'polymorphous', 'crystalline'], 'Amorphous solids are isotropic; crystals are anisotropic.'],
      ['Which is an amorphous solid?', 'Glass', ['Sodium chloride', 'Diamond', 'Quartz'], 'Glass has no long-range order (a supercooled liquid).'],
      ['Diamond is an example of', 'a covalent network solid', ['a molecular solid', 'an ionic solid', 'a metallic solid'], 'Each C is joined by covalent bonds to 4 others in a giant network.'],
    ];
    const [q, a, w, s] = pick(R, B);
    return q4(R, q, a, w, [s]);
  }, { idea: 'A defect is a fault in the regular order: a missing particle (vacancy) or a particle in the wrong place (interstitial).', easy: 'Schottky = pair Missing (density down); Frenkel = ion Moved inside (density same).', trap: 'Saying Frenkel lowers the density.', tip: 'Ask: did the particle leave the crystal or only move?' }, 1);

  /* ── Solutions ── */
  kind('cc_soln_coll', 'Colligative properties: ΔTb, ΔTf, osmotic pressure, molar mass, van\'t Hoff i', (R, L) => {
    const f = R.ri(0, 3);
    if (f === 0) {   // molar mass from ΔTb
      const Kb = pick(R, [0.52, 2.53, 0.52]), M0 = pick(R, [60, 90, 120, 180, 342]), w2 = pick(R, [1.8, 3.6, 6, 9, 12]), w1 = pick(R, [100, 200, 250]), dT = +fmt(Kb * w2 * 1000 / (M0 * w1)), M = Kb * w2 * 1000 / (dT * w1);   // the answer from the ΔTb as printed
      return qn(R, `${w2} g of a non-volatile non-electrolyte dissolved in ${w1} g of solvent raises its boiling point by ${fmt(dT)} K (Kb = ${Kb} K kg mol⁻¹). The molar mass of the solute is`, M, 'g mol⁻¹', [M / 1000 * 1000 / w1 * 100 || M * 2, Kb * w2 / (dT * w1), M * w1 / 1000],
        [`ΔTb = Kb m, m = (W₂ × 1000) / (M₂ × W₁).`, `M₂ = Kb × W₂ × 1000 / (ΔTb × W₁) = ${Kb} × ${w2} × 1000 / (${fmt(dT)} × ${w1}) = ${fmt(M)} g mol⁻¹.`]);
    }
    if (f === 1) {   // ΔTf of an electrolyte
      const salt = pick(R, [['NaCl', 2], ['KCl', 2], ['CaCl₂', 3], ['K₂SO₄', 3], ['AlCl₃', 4], ['glucose', 1], ['urea', 1]]), m = pick(R, [0.1, 0.2, 0.25, 0.5]), Kf = 1.86, dT = salt[1] * Kf * m;
      return qn(R, `The depression in freezing point of a ${m} m aqueous solution of ${salt[0]} (complete dissociation, Kf = 1.86 K kg mol⁻¹) is`, dT, 'K', [Kf * m, (salt[1] + 1) * Kf * m, Kf / m],
        [`ΔTf = i Kf m; ${salt[0]} gives i = ${salt[1]} particles${salt[1] === 1 ? ' (does not dissociate)' : ''}.`, `ΔTf = ${salt[1]} × 1.86 × ${m} = ${fmt(dT)} K.`]);
    }
    if (f === 2) {   // osmotic pressure
      const n = pick(R, [0.1, 0.2, 0.25, 0.5]), V = pick(R, [1, 2, 0.5]), T = pick(R, [273, 298, 300, 310]), P = n / V * RL * T;
      return qn(R, `${n} mol of a non-electrolyte is dissolved to make ${V} L of solution at ${T} K. Its osmotic pressure is (R = 0.08205 L atm K⁻¹ mol⁻¹)`, P, 'atm', [n * V * RL * T, n / V * R8 * T, n / V * RL * (T - 273) || P * 3],
        [`π = MRT, M = n/V = ${fmt(n / V)} mol L⁻¹.`, `π = ${fmt(n / V)} × 0.08205 × ${T} = ${fmt(P)} atm.`]);
    }
    const ion = pick(R, [['K₄[Fe(CN)₆]', 5], ['Al₂(SO₄)₃', 5], ['CaCl₂', 3], ['NaCl', 2], ['Na₃PO₄', 4]]);
    return q4(R, `The van't Hoff factor (complete dissociation) of ${ion[0]} is`, String(ion[1]), ['1', '2', '3', '4', '5', '6'], [`i = number of ions from one formula unit.`, `${ion[0]} → ${ion[1]} ions ⇒ i = ${ion[1]}.`]);
  }, { idea: 'Colligative properties depend only on the NUMBER of solute particles, not on what they are.', easy: 'One line each: ΔTb = iKbm, ΔTf = iKfm, π = iMRT. For an electrolyte first count the ions (i).', trap: 'Forgetting i for a salt, or using grams of solution in place of kg of solvent.', tip: 'Molality uses kg of SOLVENT: m = W₂ × 1000 / (M₂ W₁).' });

  kind('cc_soln_raoult', 'Raoult\'s law, relative lowering of vapour pressure, Henry\'s law', (R, L) => {
    if (R.r() < 0.6) {
      const P0 = pick(R, [20, 23.8, 30, 40, 100]), x2 = pick(R, [0.02, 0.05, 0.1, 0.2]), P = P0 * (1 - x2);
      return qn(R, `The vapour pressure of a pure solvent is ${P0} mm Hg. A non-volatile solute is added so that its mole fraction is ${x2}. The vapour pressure of the solution is`, P, 'mm Hg', [P0 * x2, P0 * (1 + x2), P0 - x2],
        [`(P₁⁰ − P) / P₁⁰ = x₂ ⇒ P = P₁⁰ (1 − x₂).`, `P = ${P0} × ${fmt(1 - x2)} = ${fmt(P)} mm Hg.`]);
    }
    const B = [['The solubility of a gas in a liquid at constant temperature is proportional to its partial pressure. This is', "Henry's law", ["Raoult's law", "Dalton's law", "Boyle's law"], "Henry's law: S = KH P."],
      ['The solubility of most gases in water on raising the temperature', 'decreases', ['increases', 'stays the same', 'first rises, then falls'], 'Dissolving a gas gives out heat; heating drives the gas out.'],
      ['A solution that obeys Raoult\'s law at all concentrations is called', 'an ideal solution', ['a saturated solution', 'an azeotrope', 'a colloid'], 'Ideal: ΔmixH = 0 and ΔmixV = 0.']];
    const [q, a, w, s] = pick(R, B);
    return q4(R, q, a, w, [s]);
  }, { idea: 'A non-volatile solute takes some places at the surface, so fewer solvent molecules escape — vapour pressure falls.', easy: 'Relative lowering = mole fraction of the solute: ΔP / P⁰ = x₂.', trap: 'Writing P = P⁰ x₂ (that is the lowering, not the new pressure).', tip: 'If x₂ is small, P ≈ P⁰ − P⁰x₂.' });

  /* ── Ionic Equilibria ── */
  kind('cc_ion_ph', 'pH: strong and weak acids/bases, degree of dissociation, buffer', (R, L) => {
    const f = R.ri(0, 3);
    if (f === 0) {   // strong acid / base
      const e = pick(R, [1, 2, 3, 4]), base = R.r() < 0.5, ph = base ? 14 - e : e;
      return qn(R, `The pH of a 1 × 10${sup(-e)} M ${base ? 'NaOH' : 'HCl'} solution at 298 K is`, ph, '', [base ? e : 14 - e, e + 1, ph === 7 ? 6 : 7], [base ? `[OH⁻] = 10${sup(-e)} ⇒ pOH = ${e}.` : `[H₃O⁺] = 10${sup(-e)} ⇒ pH = −log₁₀[H₃O⁺] = ${e}.`, ...(base ? [`pH = 14 − pOH = ${ph}.`] : [])]);
    }
    if (f === 1) {   // weak acid
      const Ka = pick(R, [1e-5, 1.8e-5, 4e-6, 1e-6]), c = pick(R, [0.1, 0.01, 0.04]), h = Math.sqrt(Ka * c), ph = -lg(h);
      return qn(R, `The pH of a ${c} M solution of a weak monobasic acid (Ka = ${fmt(Ka)}) is`, r2(ph), '', [r2(-lg(Ka * c)), r2(-lg(c)), r2(-lg(Math.sqrt(Ka / c)))],
        [`[H₃O⁺] = √(Ka c) = √(${fmt(Ka)} × ${c}) = ${fmt(h)} M.`, `pH = −log₁₀(${fmt(h)}) = ${fmt(ph)}.`], { sf: 3 });
    }
    if (f === 2) {   // degree of dissociation
      const Ka = pick(R, [1.8e-5, 1e-5, 4e-6]), c = pick(R, [0.1, 0.01, 0.05]), a = Math.sqrt(Ka / c);
      return qn(R, `The degree of dissociation of a ${c} M weak acid with Ka = ${fmt(Ka)} is (Ostwald's dilution law)`, a, '', [Math.sqrt(Ka * c), Ka / c, Math.sqrt(c / Ka) / 1e3], [`α = √(Ka / c).`, `α = √(${fmt(Ka)} / ${c}) = ${fmt(a)}.`]);
    }
    const pKa = pick(R, [4.74, 4.76, 3.75, 9.25]), ratio = pick(R, [[1, 1], [10, 1], [1, 10], [2, 1]]), ph = pKa + lg(ratio[0] / ratio[1]);
    return qn(R, `A buffer contains a weak acid (pKa = ${pKa}) and its salt; [salt] : [acid] = ${ratio[0]} : ${ratio[1]}. Its pH is`, r2(ph), '', [r2(pKa - lg(ratio[0] / ratio[1])), r2(14 - ph), r2(pKa + ratio[0] / ratio[1])],
      [`Henderson–Hasselbalch: pH = pKa + log₁₀([salt]/[acid]).`, `pH = ${pKa} + log₁₀(${ratio[0]}/${ratio[1]}) = ${fmt(ph)}.`], { sf: 3 });
  }, { idea: 'pH counts the H₃O⁺ ions on a log scale: each step of 1 is ten times more or less acid.', easy: 'Strong acid 10⁻ⁿ M → pH n; strong base 10⁻ⁿ M → pH 14 − n; weak acid [H⁺] = √(Ka c).', trap: 'Using pOH as the pH for a base, or log(acid/salt) in the buffer equation.', tip: 'Buffer with equal acid and salt: pH = pKa at once.' });

  kind('cc_ion_ksp', 'Solubility product: Ksp from S, S from Ksp, common ion', (R, L) => {
    const T = pick(R, [['AgCl', 'S²', 1, 1], ['BaSO₄', 'S²', 1, 1], ['CaF₂', '4S³', 1, 2], ['PbI₂', '4S³', 1, 2], ['Ag₂CrO₄', '4S³', 2, 1], ['Bi₂S₃', '108S⁵', 2, 3]]);
    const [x, y] = [T[2], T[3]], k = x ** x * y ** y, n = x + y;
    if (R.r() < 0.6) {
      const Sx = pick(R, [1, 2, 4, 5]), Se = pick(R, [-3, -4, -5]), Sv = Sx * 10 ** Se, Ksp = k * Sv ** n;
      return qn(R, `The molar solubility of ${T[0]} in water is ${fmt(Sv)} mol L⁻¹. Its solubility product is`, Ksp, '', [Sv ** n, Sv * Sv, k * Sv ** (n + 1) || Ksp * 3, 2 * Sv ** n],
        [`${T[0]} → ions: Ksp = ${T[1]}.`, `Ksp = ${k === 1 ? '' : k + ' × '}(${fmt(Sv)})${n === 2 ? '²' : n === 3 ? '³' : '⁵'} = ${fmt(Ksp)}.`]);
    }
    const Ksp = pick(R, [1.6e-9, 4e-12, 3.2e-11, 1e-10]), Sv = (Ksp / k) ** (1 / n);
    return qn(R, `The solubility product of ${T[0]} is ${fmt(Ksp)}. Its molar solubility is`, Sv, 'mol L⁻¹', [Math.sqrt(Ksp), Ksp ** (1 / 3), (Ksp / 2) ** (1 / n)],
      [`Ksp = ${T[1]} ⇒ S = (Ksp / ${k})^(1/${n}).`, `S = ${fmt(Sv)} mol L⁻¹.`]);
  }, { idea: 'Ksp is the product of the ion concentrations in a saturated solution, each raised to its number in the formula.', easy: 'AB: Ksp = S²; AB₂ or A₂B: 4S³; A₂B₃: 108S⁵.', trap: 'Using S² for every salt.', tip: 'Write the ions with S, 2S … first, then multiply.' });

  /* ── Chemical Thermodynamics ── */
  kind('cc_thd_first', 'First law, work of expansion, ΔH and ΔU, Gibbs energy, spontaneity', (R, L) => {
    const f = R.ri(0, 3);
    if (f === 0) {   // work at constant external pressure
      const P = pick(R, [1, 2, 3]), V1 = pick(R, [2, 5, 10]), V2 = V1 + pick(R, [3, 5, 10]), W = -P * (V2 - V1) * 101.3;
      return qn(R, `A gas expands from ${V1} L to ${V2} L against a constant external pressure of ${P} atm. The work done is (1 L atm = 101.3 J)`, W, 'J', [-W, -P * (V2 - V1), W / 101.3 * 8.314], [`W = −Pext ΔV (expansion: the system does work, W is negative).`, `W = −${P} × ${V2 - V1} L atm = −${P * (V2 - V1)} × 101.3 J = ${fmt(W)} J.`], { anySign: true });
    }
    if (f === 1) {   // ΔH = ΔU + Δn RT
      const rx = pick(R, [['N₂(g) + 3H₂(g) → 2NH₃(g)', -2, -87], ['2H₂(g) + O₂(g) → 2H₂O(l)', -3, -564], ['PCl₅(g) → PCl₃(g) + Cl₂(g)', 1, 85], ['CaCO₃(s) → CaO(s) + CO₂(g)', 1, 176], ['2SO₂(g) + O₂(g) → 2SO₃(g)', -1, -195]]);
      const dU = rx[2], T = 298, dH = dU + rx[1] * R8 * T / 1000;
      return qn(R, `For ${rx[0]}, ΔU = ${dU} kJ at 298 K. ΔH for the reaction is (R = 8.314 J K⁻¹ mol⁻¹)`, dH, 'kJ', [dU - rx[1] * R8 * T / 1000 || dU + 2.48, dU + rx[1] * R8 * T, dU + rx[1] * 0.08205 * T], [`ΔH = ΔU + Δn(g) RT; Δn(g) = moles of gaseous products − reactants = ${rx[1]}.`, `ΔH = ${dU} + (${rx[1]}) × 8.314 × 298 / 1000 = ${fmt(dH)} kJ.`], { anySign: true });
    }
    if (f === 2) {   // temperature above which spontaneous
      const dH = pick(R, [30, 44, 120, 178]), dS = pick(R, [80, 100, 120, 160]), T = dH * 1000 / dS;
      return qn(R, `For a reaction ΔH = +${dH} kJ mol⁻¹ and ΔS = +${dS} J K⁻¹ mol⁻¹. It becomes spontaneous above`, T, 'K', [dH / dS, dS / dH * 1000, T - 273], [`Spontaneous when ΔG = ΔH − TΔS < 0 ⇒ T > ΔH / ΔS.`, `T = ${dH} × 1000 / ${dS} = ${fmt(T)} K (kJ changed to J).`]);
    }
    const B = [['For a spontaneous process at constant T and P', 'ΔG is negative', ['ΔG is positive', 'ΔS of the system must be negative', 'ΔH must be positive'], 'ΔG < 0: spontaneous; ΔG = 0: equilibrium.'],
      ['A reaction with ΔH < 0 and ΔS > 0 is', 'spontaneous at all temperatures', ['never spontaneous', 'spontaneous only at high temperature', 'spontaneous only at low temperature'], 'ΔG = ΔH − TΔS is negative for every T.'],
      ['Which is an extensive property?', 'Enthalpy', ['Temperature', 'Density', 'Pressure'], 'Extensive properties depend on the amount of matter (volume, mass, H, U, S, G).'],
      ['In an isothermal process for an ideal gas', 'ΔU = 0', ['q = 0', 'W = 0', 'ΔV = 0'], 'U of an ideal gas depends only on T.'],
      ['In an adiabatic process', 'q = 0', ['ΔU = 0', 'ΔT = 0', 'W = 0'], 'No heat crosses the boundary: ΔU = W.']];
    const [q, a, w, s] = pick(R, B);
    return q4(R, q, a, w, [s]);
  }, { idea: 'Energy is conserved: ΔU = q + W, where W is the work done ON the system (expansion makes W negative).', easy: 'W = −Pext ΔV; ΔH = ΔU + Δn(g)RT; ΔG = ΔH − TΔS, and T(switch) = ΔH/ΔS.', trap: 'Mixing kJ and J (ΔH in kJ, ΔS in J), or counting solids and liquids in Δn.', tip: 'Δn counts only the gas moles.' });

  /* ── Electrochemistry ── */
  kind('cc_elec_cell', 'Cell emf, Nernst equation, ΔG° = −nFE°, Faraday\'s law, molar conductivity', (R, L) => {
    const f = R.ri(0, 4);
    if (f === 0) {   // E° cell
      const P = pick(R, [[['Zn²⁺/Zn', -0.76], ['Cu²⁺/Cu', 0.34]], [['Mg²⁺/Mg', -2.37], ['Ag⁺/Ag', 0.8]], [['Fe²⁺/Fe', -0.44], ['Cu²⁺/Cu', 0.34]], [['Zn²⁺/Zn', -0.76], ['Ag⁺/Ag', 0.8]]]), [an, ca] = P, E = ca[1] - an[1];
      return qn(R, `E° of ${an[0]} = ${fmt(an[1])} V and of ${ca[0]} = ${fmt(ca[1])} V. The standard emf of the cell made from them is`, E, 'V', [an[1] - ca[1], ca[1] + an[1], Math.abs(an[1]) + 2 * ca[1]], [`The electrode with the higher reduction potential is the cathode.`, `E°cell = E°cathode − E°anode = ${fmt(ca[1])} − (${fmt(an[1])}) = ${fmt(E)} V.`], { anySign: true });
    }
    if (f === 1) {   // Nernst
      const n = 2, E0 = pick(R, [1.1, 0.46, 0.78]), Q = pick(R, [[0.1, 1], [1, 0.1], [0.01, 1], [1, 0.01]]), Ec = E0 - 0.0592 / n * lg(Q[0] / Q[1]);
      return qn(R, `For Zn(s) | Zn²⁺(${Q[0]} M) || Cu²⁺(${Q[1]} M) | Cu(s), E°cell = ${E0} V. The emf at 25 °C is`, r2(Ec * 1000) / 1000, 'V', [E0 + 0.0592 / n * lg(Q[0] / Q[1]), E0 - 0.0592 * lg(Q[0] / Q[1]), E0], [`Ecell = E°cell − (0.0592/n) log₁₀([Zn²⁺]/[Cu²⁺]), n = 2.`, `= ${E0} − 0.0296 × log₁₀(${Q[0]}/${Q[1]}) = ${fmt(Ec, 4)} V.`], { sf: 4 });
    }
    if (f === 2) {   // ΔG°
      const n = pick(R, [1, 2, 3]), E = pick(R, [0.46, 1.1, 0.8, 1.56]), G = -n * F * E / 1000;
      return qn(R, `For a cell reaction with n = ${n}, E°cell = ${E} V. ΔG° is (F = 96500 C mol⁻¹)`, G, 'kJ', [-G, -F * E / 1000, -n * F * E], [`ΔG° = −nFE°cell.`, `= −${n} × 96500 × ${E} J = ${fmt(G)} kJ.`], { anySign: true });
    }
    if (f === 3) {   // Faraday
      const ion = pick(R, [['Ag⁺', 108, 1, 'silver'], ['Cu²⁺', 63.5, 2, 'copper'], ['Al³⁺', 27, 3, 'aluminium'], ['Ni²⁺', 58.7, 2, 'nickel']]), I = pick(R, [1, 2, 5, 10]), t = pick(R, [965, 1930, 3860, 9650]), m = I * t * ion[1] / (ion[2] * F);
      return qn(R, `A current of ${I} A is passed for ${t} s through a solution of ${ion[0]}. The mass of ${ion[3]} deposited is (F = 96500 C)`, m, 'g', [I * t * ion[1] / F, I * t * ion[1] * ion[2] / F, I * t / F], [`Moles of e⁻ = It / F = ${I * t} / 96500 = ${fmt(I * t / F)}.`, `${ion[0]} needs ${ion[2]} e⁻ per atom ⇒ moles of metal = ${fmt(I * t / F / ion[2])}.`, `Mass = ${fmt(I * t / F / ion[2])} × ${ion[1]} = ${fmt(m)} g.`]);
    }
    const k = pick(R, [0.0129, 0.025, 1.4e-3, 3.9e-3]), c = pick(R, [0.1, 0.05, 0.01, 0.02]), Lm = k * 1000 / c;
    return qn(R, `The conductivity of a ${c} M solution is ${fmt(k)} S cm⁻¹. Its molar conductivity is`, Lm, 'S cm² mol⁻¹', [k / c, k * c * 1000, k * 100 / c], [`Λm = 1000 κ / c (κ in S cm⁻¹, c in mol L⁻¹).`, `Λm = 1000 × ${fmt(k)} / ${c} = ${fmt(Lm)} S cm² mol⁻¹.`]);
  }, { idea: 'A cell turns a redox reaction into a current: oxidation at the anode, reduction at the cathode.', easy: 'E°cell = E°(right, cathode) − E°(left, anode); Nernst at 25 °C: E = E° − (0.0592/n) log Q; ΔG° = −nFE°.', trap: 'Taking n = 1 for Cu²⁺ / Zn²⁺, or forgetting the 1000 in Λm.', tip: 'Higher reduction potential = cathode; the emf of a working cell is positive.' });

  /* ── Chemical Kinetics ── */
  kind('cc_kin_order', 'Rate laws: first-order half-life and decay, zero order, order from data, temperature', (R, L) => {
    const f = R.ri(0, 4);
    if (f === 0) {   // k from t1/2
      const t = pick(R, [10, 20, 30, 69.3, 100]), k = 0.693 / t;
      return qn(R, `The half-life of a first-order reaction is ${t} min. Its rate constant is`, k, 'min⁻¹', [t / 0.693, 0.693 * t, 1 / t], [`First order: t½ = 0.693 / k.`, `k = 0.693 / ${t} = ${fmt(k)} min⁻¹.`]);
    }
    if (f === 1) {   // fraction left after n half-lives
      const n = pick(R, [2, 3, 4, 5]), t = pick(R, [10, 15, 20]), left = 100 / 2 ** n;
      return qn(R, `A first-order reaction has t½ = ${t} min. The percentage of the reactant left after ${n * t} min is`, left, '%', [100 - left, 100 / (2 * n), 100 / 2 ** (n - 1)], [`${n * t} min = ${n} half-lives.`, `Left = 100 × (1/2)^${n} = ${fmt(left)}%.`]);
    }
    if (f === 2) {   // time for 90 % / 99 %
      const k = pick(R, [0.01, 0.02, 0.05, 0.1]), p = pick(R, [90, 99, 99.9]), t = 2.303 / k * lg(100 / (100 - p));
      return qn(R, `The rate constant of a first-order reaction is ${k} s⁻¹. The time for ${p}% completion is`, t, 's', [0.693 / k, 2.303 / k, t / 2], [`t = (2.303 / k) log₁₀([A]₀/[A]); [A]₀/[A] = 100/${fmt(100 - p)} = ${fmt(100 / (100 - p))}.`, `t = (2.303 / ${k}) × ${fmt(lg(100 / (100 - p)))} = ${fmt(t)} s.`]);
    }
    if (f === 3) {   // order from data
      const m = pick(R, [0, 1, 2]), x = pick(R, [2, 3]);
      return q4(R, `When the concentration of a reactant is made ${x} times, the rate becomes ${x ** m} time${x ** m === 1 ? '' : 's'} as fast. The order with respect to it is`, String(m), ['0', '1', '2', '3'], [`Rate ∝ [A]ⁿ ⇒ ${x ** m} = ${x}ⁿ.`, `n = ${m}.`]);
    }
    const k0 = pick(R, [0.01, 0.02, 0.05]), a0 = pick(R, [0.5, 1, 2]), t = a0 / (2 * k0);
    return qn(R, `A zero-order reaction has k = ${k0} mol L⁻¹ s⁻¹ and initial concentration ${a0} mol L⁻¹. Its half-life is`, t, 's', [0.693 / k0, a0 / k0, 2 * k0 / a0], [`Zero order: t½ = [A]₀ / (2k).`, `t½ = ${a0} / (2 × ${k0}) = ${fmt(t)} s.`]);
  }, { idea: 'The order tells how strongly the rate follows the concentration; first-order reactions lose the same FRACTION in equal times.', easy: 'First order: t½ = 0.693/k (does not depend on concentration); after n half-lives (1/2)ⁿ is left. Zero order: t½ = [A]₀/2k.', trap: 'Using log of the fraction reacted instead of [A]₀/[A] (the fraction LEFT).', tip: '99% needs twice the time of 90%; 99.9% three times.' });
})(this);
