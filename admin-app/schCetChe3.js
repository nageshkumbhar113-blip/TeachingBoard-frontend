/* ════════════════════════════════════════
   schCetChe3.js — MHT-CET Chemistry, the Std XI chapters of the syllabus (Some Basic Concepts, Structure of Atom,
   Chemical Bonding, Redox Reactions, Group 1 and 2, States of Matter, Adsorption and Colloids, Hydrocarbons, Basic
   Principles of Organic Chemistry, Chemistry in Everyday Life). Facts and constants as in the Balbharati English
   Std XI book (E:\MHT CET PAPERS\books\11_chemistry_en): Bohr Eₙ = −2.18 × 10⁻¹⁸ / n² J, rₙ = 52.9 n² pm (H),
   Nₐ = 6.022 × 10²³, R = 0.0821 L atm K⁻¹ mol⁻¹. Own sentences.
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const S = root.SCH, C = S && S.CETKIT; if (!C) return;
  const { fmt, q4, qn, pick, kind } = C;
  const NA = 6.022e23;
  const { bank } = C;

  /* ── Some Basic Concepts of Chemistry ── */
  kind('cc_x_mole', 'Mole concept: moles, particles, molarity, empirical formula', (R, L) => {
    const f = R.ri(0, 3);
    const SUB = [['H₂O', 18], ['CO₂', 44], ['NaCl', 58.5], ['CH₄', 16], ['NH₃', 17], ['glucose (C₆H₁₂O₆)', 180], ['O₂', 32]];
    const [nm, M] = pick(R, SUB);
    if (f === 0) { const m = M * pick(R, [0.5, 2, 0.25, 3, 0.1]), n = m / M;
      return qn(R, `The number of moles in ${fmt(m)} g of ${nm} (molar mass ${M} g mol⁻¹) is`, n, 'mol', [m * M, M / m, n * 2], [`n = mass / molar mass.`, `n = ${fmt(m)} / ${M} = ${fmt(n)} mol.`]); }
    if (f === 1) { const m = M * pick(R, [0.5, 2, 0.1, 0.25]), N = m / M * NA;
      return qn(R, `The number of molecules in ${fmt(m)} g of ${nm} (molar mass ${M} g mol⁻¹) is`, N, '', [m * NA, NA / M * 10, N * 3], [`Molecules = (mass / M) × Nₐ.`, `= (${fmt(m)} / ${M}) × 6.022 × 10²³ = ${fmt(N)}.`]); }
    if (f === 2) { const sol = pick(R, [['NaOH', 40], ['NaCl', 58.5], ['glucose', 180], ['KOH', 56]]), w = sol[1] * pick(R, [0.1, 0.2, 0.5, 1]), V = pick(R, [250, 500, 1000, 200]), Mo = w / sol[1] / (V / 1000);
      return qn(R, `${fmt(w)} g of ${sol[0]} (molar mass ${sol[1]} g mol⁻¹) is dissolved to make ${V} mL of solution. Its molarity is`, Mo, 'M', [w / sol[1] / V, w / (V / 1000), Mo / 2 === Mo ? 1 : Mo * 4], [`Molarity = moles of solute / volume of solution in L.`, `= (${fmt(w)} / ${sol[1]}) / ${V / 1000} = ${fmt(Mo)} M.`]); }
    const EF = pick(R, [['C 40%, H 6.67%, O 53.33%', 'CH₂O', ['C₂H₄O', 'CHO', 'CH₃O']], ['C 92.3%, H 7.7%', 'CH', ['CH₂', 'C₂H', 'CH₃']], ['C 85.7%, H 14.3%', 'CH₂', ['CH', 'CH₃', 'C₂H₃']], ['N 82.35%, H 17.65%', 'NH₃', ['NH₂', 'N₂H', 'NH']]]);
    return q4(R, `A compound contains ${EF[0]} by mass. Its empirical formula is (C = 12, H = 1, O = 16, N = 14)`, EF[1], EF[2], [`Divide each % by the atomic mass to get relative moles, then divide by the smallest.`, `The simplest whole-number ratio gives ${EF[1]}.`]);
  }, { idea: 'A mole is a counting unit: 6.022 × 10²³ particles; its mass in grams equals the molar mass.', easy: 'n = m/M; particles = n × Nₐ; molarity = n / V(L).', trap: 'Using mL in place of L for molarity.', tip: 'Always write n first — every other quantity follows from it.' });

  /* ── Structure of Atom ── */
  kind('cc_x_atom', 'Atom: Bohr energy and radius, quantum numbers, orbitals, de Broglie', (R, L) => {
    const f = R.ri(0, 3);
    if (f === 0) { const n = pick(R, [1, 2, 3, 4]), E = -2.18e-18 / (n * n);
      return qn(R, `The energy of the electron in the n = ${n} orbit of a hydrogen atom is (Eₙ = −2.18 × 10⁻¹⁸ / n² J)`, E, 'J', [-2.18e-18 / n, -2.18e-18 * n * n, 2.18e-18 / (n * n)], [`Eₙ = −2.18 × 10⁻¹⁸ / n² J.`, `E = −2.18 × 10⁻¹⁸ / ${n * n} = ${fmt(E)} J.`], { anySign: true }); }
    if (f === 1) { const n = pick(R, [2, 3, 4]), r = 52.9 * n * n;
      return qn(R, `The radius of the n = ${n} Bohr orbit of a hydrogen atom is (a₀ = 52.9 pm)`, r, 'pm', [52.9 * n, 52.9 / n, 52.9 * n * n * n], [`rₙ = a₀ n² for hydrogen.`, `r = 52.9 × ${n * n} = ${fmt(r)} pm.`]); }
    if (f === 2) { const n = pick(R, [2, 3, 4]), w = R.ri(0, 1);
      return w ? qn(R, `The maximum number of electrons in the shell with n = ${n} is`, 2 * n * n, '', [n * n, 2 * n, 2 * n * n + 2], [`A shell holds 2n² electrons.`, `2 × ${n}² = ${2 * n * n}.`])
        : qn(R, `The number of orbitals in the shell with n = ${n} is`, n * n, '', [2 * n * n, n, 2 * n], [`A shell has n² orbitals.`, `${n}² = ${n * n}.`]); }
    return bank([
      ['For n = 3, the possible values of l are', '0, 1, 2', ['1, 2, 3', '0, 1, 2, 3', '−1, 0, +1'], 'l runs from 0 to n − 1.'],
      ['For l = 2 (d subshell), the number of orbitals is', '5', ['3', '7', '2'], 'm runs from −l to +l: 2l + 1 = 5.'],
      ['The de Broglie wavelength of a particle of mass m moving with velocity v is', 'λ = h / mv', ['λ = mv / h', 'λ = h mv', 'λ = hc / E only for electrons'], 'Every moving particle has a wave nature; λ is larger for lighter, slower particles.'],
      ['The principle that no two electrons in an atom can have the same four quantum numbers is', "Pauli's exclusion principle", ["Hund's rule", 'the Aufbau principle', "Heisenberg's uncertainty principle"], 'So one orbital holds at most two electrons of opposite spin.'],
      ['Electrons fill orbitals of the same energy singly first, with parallel spins. This is', "Hund's rule of maximum multiplicity", ["Pauli's exclusion principle", 'the Aufbau principle', "Bohr's postulate"], 'Pairing starts only after every orbital has one electron.'],
    ])(R, L);
  }, { idea: 'Electrons sit in energy levels; an electron jumps between levels by taking in or giving out exactly the energy difference.', easy: 'H atom: Eₙ = −2.18 × 10⁻¹⁸/n² J, rₙ = 52.9 n² pm; shell: n² orbitals, 2n² electrons; l = 0 … n − 1.', trap: 'Using n in place of n² for the radius or the energy.', tip: 'Energy is negative and rises towards 0 as n grows.' });

  /* ── Chemical Bonding ── */
  kind('cc_x_bond', 'Bonding: hybridisation and shape, bond angle, bond order, magnetism', (R, L) => {
    if (R.r() < 0.55) {
      const M = pick(R, [['CH₄', 'sp³', 'tetrahedral', '109.5°'], ['NH₃', 'sp³', 'trigonal pyramidal', '107°'], ['H₂O', 'sp³', 'bent (angular)', '104.5°'], ['BF₃', 'sp²', 'trigonal planar', '120°'], ['BeCl₂', 'sp', 'linear', '180°'], ['C₂H₄ (around each C)', 'sp²', 'trigonal planar', '120°'], ['C₂H₂ (around each C)', 'sp', 'linear', '180°']]);
      const w = R.ri(0, 2);
      if (w === 0) return q4(R, `The hybridisation of ${/around/.test(M[0]) ? 'carbon' : 'the central atom'} in ${M[0].replace(/ \(around each C\)/, '')} is`, M[1], ['sp', 'sp²', 'sp³', 'sp³d'], [`Count σ bonds + lone pairs on the central atom: 2 → sp, 3 → sp², 4 → sp³.`, `${M[0]}: ${M[1]}.`]);
      if (w === 1) return q4(R, `The shape of ${M[0]} is`, M[2], ['tetrahedral', 'trigonal pyramidal', 'bent (angular)', 'trigonal planar', 'linear'], [`Lone pairs change the shape from the electron-pair arrangement.`, `${M[0]}: ${M[2]}.`]);
      return q4(R, `The bond angle in ${M[0]} is about`, M[3], ['109.5°', '107°', '104.5°', '120°', '180°'], [`Lone pair–bond pair repulsion squeezes the angle: CH₄ 109.5° > NH₃ 107° > H₂O 104.5°.`]);
    }
    const MO = pick(R, [['N₂', 3, 'diamagnetic'], ['O₂', 2, 'paramagnetic'], ['O₂⁺', 2.5, 'paramagnetic'], ['O₂⁻', 1.5, 'paramagnetic'], ['H₂', 1, 'diamagnetic'], ['He₂', 0, 'does not exist']]);
    if (R.r() < 0.6) return q4(R, `The bond order of ${MO[0]} is`, String(MO[1]), ['0', '1', '1.5', '2', '2.5', '3'], [`Bond order = ½ (bonding electrons − antibonding electrons).`, `${MO[0]}: ${MO[1]}.`]);
    return q4(R, `The O₂ molecule is`, 'paramagnetic, with two unpaired electrons', ['diamagnetic', 'paramagnetic, with one unpaired electron', 'without any π bond'], [`In the MO picture the two π* orbitals hold one electron each — O₂ is attracted by a magnet.`]);
  }, { idea: 'Atoms mix their orbitals (hybridise) to point bonds in the best directions; lone pairs push the bonds closer.', easy: '2 pairs sp linear 180°; 3 pairs sp² planar 120°; 4 pairs sp³ 109.5° (NH₃ 107°, H₂O 104.5°). Bond order = ½(Nb − Na).', trap: 'Forgetting the lone pairs while counting for hybridisation.', tip: 'Count σ bonds + lone pairs on the central atom only.' });

  /* ── Redox Reactions ── */
  kind('cc_x_redox', 'Redox: oxidation number, oxidising and reducing agents', (R, L) => {
    if (R.r() < 0.7) {
      const X = pick(R, [['S', 'H₂SO₄', 6], ['S', 'SO₂', 4], ['S', 'H₂S', -2], ['N', 'HNO₃', 5], ['N', 'NH₃', -3], ['N', 'NO₂', 4], ['Cr', 'Cr₂O₇²⁻', 6], ['Mn', 'MnO₄⁻', 7], ['P', 'H₃PO₄', 5], ['C', 'CH₄', -4], ['C', 'CO₂', 4], ['Cl', 'HClO₄', 7], ['O', 'H₂O₂', -1], ['Fe', 'Fe₃O₄', 8 / 3], ['N', 'N₂O', 1], ['N', 'NO', 2], ['Cl', 'ClO₃⁻', 5], ['S', 'S₂O₃²⁻', 2], ['Cr', 'CrO₄²⁻', 6], ['O', 'OF₂', 2], ['P', 'PH₃', -3], ['S', 'SO₃²⁻', 4]]);
      const show = v => (Number.isInteger(v) ? (v > 0 ? '+' + v : v < 0 ? '−' + -v : '0') : '+8/3');
      return q4(R, `The oxidation number of ${X[0]} in ${X[1]} is`, show(X[2]), ['+1', '+2', '+3', '+4', '+5', '+6', '+7', '−2', '−3', '−4', '+8/3', '−1'], [`H = +1, O = −2 (−1 in peroxides); the sum equals the charge of the species.`, `${X[0]} = ${show(X[2])}.`]);
    }
    return bank([
      ['In a redox reaction, the oxidising agent', 'is itself reduced (gains electrons)', ['is itself oxidised', 'loses electrons', 'does not change'], 'It takes electrons from the other substance.'],
      ['Oxidation is', 'loss of electrons (increase in oxidation number)', ['gain of electrons', 'decrease in oxidation number', 'gain of hydrogen'], 'OIL RIG: Oxidation Is Loss, Reduction Is Gain.'],
      ['In 2Na + Cl₂ → 2NaCl, the substance reduced is', 'Cl₂', ['Na', 'NaCl', 'none'], 'Cl goes from 0 to −1 (gains an electron).'],
      ['A reaction in which the same element is both oxidised and reduced is called', 'disproportionation', ['combination', 'displacement', 'decomposition only'], 'Example: 2H₂O₂ → 2H₂O + O₂ (O: −1 → −2 and 0).'],
    ])(R, L);
  }, { idea: 'Redox = electron transfer: one substance loses electrons (oxidised), another gains them (reduced).', easy: 'Sum of oxidation numbers = charge; H +1, O −2, alkali metals +1, F −1.', trap: 'Calling the oxidising agent the substance that is oxidised.', tip: 'Write the unknown as x and solve one small equation.' });

  /* ── Elements of Group 1 and 2 ── */
  kind('cc_x_sblock', 'Groups 1 and 2: trends, compounds, diagonal relationship', bank([
    ['The diagonal relationship is shown by', 'Li and Mg', ['Li and Na', 'Na and Mg', 'Be and Mg'], 'Li and Mg have very similar ionic sizes (Be and Al also resemble each other).'],
    ['Be resembles Al; for example, both form', 'amphoteric oxides', ['strongly basic oxides', 'ionic hydrides only', 'coloured salts'], 'BeO and Al₂O₃ react with acids and with bases.'],
    ['Sodium carbonate (washing soda) is made by the', 'Solvay (ammonia–soda) process', ['contact process', 'Haber process', 'Ostwald process'], 'Brine saturated with NH₃ and CO₂ gives NaHCO₃, heated to Na₂CO₃.'],
    ['On heating, NaHCO₃ gives', 'Na₂CO₃, H₂O and CO₂', ['Na₂O and CO₂ only', 'NaOH and CO₂', 'Na and CO₂'], '2NaHCO₃ → Na₂CO₃ + H₂O + CO₂.'],
    ['Slaked lime is', 'Ca(OH)₂', ['CaO', 'CaCO₃', 'CaSO₄'], 'Quicklime CaO + water → slaked lime Ca(OH)₂.'],
    ['Down group 1, the ionisation enthalpy', 'decreases', ['increases', 'stays the same', 'first increases, then decreases'], 'The outer electron is farther from the nucleus.'],
    ['Alkali metals dissolve in liquid ammonia giving a blue solution because of', 'ammoniated (solvated) electrons', ['metal atoms', 'hydride ions', 'oxide ions'], 'M → M⁺(am) + e⁻(am).'],
  ]), { idea: 'Group 1 and 2 metals lose their outer s electrons easily — they are strong reducing agents that form ionic compounds.', easy: 'Diagonal pairs: Li–Mg, Be–Al. NaHCO₃ heated → Na₂CO₃ + H₂O + CO₂.', trap: 'Choosing Li–Na as the diagonal pair (they are in the same group).', tip: 'Diagonal = one step down and one step right in the table.' });

  /* ── States of Matter ── */
  kind('cc_x_gas', 'Gases: ideal gas equation, gas laws, partial pressures, diffusion', (R, L) => {
    const f = R.ri(0, 3);
    if (f === 0) { const n = pick(R, [0.5, 1, 2]), T = pick(R, [273, 300, 400]), V = pick(R, [10, 22.4, 24.6, 5]), P = n * 0.0821 * T / V;
      return qn(R, `${n} mol of an ideal gas occupies ${V} L at ${T} K. Its pressure is (R = 0.0821 L atm K⁻¹ mol⁻¹)`, P, 'atm', [n * 8.314 * T / V, n * 0.0821 * (T - 273 || 1) / V, P * 2], [`PV = nRT ⇒ P = nRT / V.`, `P = ${n} × 0.0821 × ${T} / ${V} = ${fmt(P)} atm.`]); }
    if (f === 1) { const P1 = pick(R, [1, 2, 3]), V1 = pick(R, [6, 10, 12]), P2 = pick(R, [2, 4, 6].filter(x => x !== P1)), V2 = P1 * V1 / P2;
      return qn(R, `At constant temperature a gas occupies ${V1} L at ${P1} atm. Its volume at ${P2} atm is`, V2, 'L', [V1 * P2 / P1, P1 * P2 / V1, V1 + P2 - P1 || 1], [`Boyle's law: P₁V₁ = P₂V₂.`, `V₂ = ${P1} × ${V1} / ${P2} = ${fmt(V2)} L.`]); }
    if (f === 2) { const V1 = pick(R, [2, 3, 5]), T1 = pick(R, [300, 250]), T2 = pick(R, [600, 450, 375]), V2 = V1 * T2 / T1;
      return qn(R, `At constant pressure, ${V1} L of a gas at ${T1} K is heated to ${T2} K. Its new volume is`, V2, 'L', [V1 * T1 / T2, V1 * (T2 - 273) / (T1 - 273), V1 + (T2 - T1) / 100], [`Charles' law: V₁/T₁ = V₂/T₂ (T in kelvin).`, `V₂ = ${V1} × ${T2} / ${T1} = ${fmt(V2)} L.`]); }
    const PP = pick(R, [[1, 3, 4], [2, 2, 2], [1, 4, 5]]), xA = PP[0] / (PP[0] + PP[1]), pA = xA * PP[2];
    return qn(R, `A mixture contains ${PP[0]} mol of N₂ and ${PP[1]} mol of O₂ at a total pressure of ${PP[2]} atm. The partial pressure of N₂ is`, pA, 'atm', [PP[2] - pA || PP[2] / 4, PP[0] * PP[2], PP[2] / PP[0]], [`Dalton's law: p(N₂) = x(N₂) × P(total).`, `x(N₂) = ${PP[0]}/${PP[0] + PP[1]} ⇒ p = ${fmt(xA)} × ${PP[2]} = ${fmt(pA)} atm.`]);
  }, { idea: 'Gas molecules move freely; P, V, T and n are tied together by PV = nRT.', easy: 'Boyle P₁V₁ = P₂V₂ (T fixed); Charles V₁/T₁ = V₂/T₂ (P fixed); partial pressure = mole fraction × total.', trap: 'Using °C in Charles\' law — always kelvin.', tip: 'Choose R by the units: 0.0821 with L and atm, 8.314 with SI units.' });

  /* ── Adsorption and Colloids ── */
  kind('cc_x_surf', 'Adsorption and colloids: kinds, isotherm, properties', bank([
    ['The scattering of light by colloidal particles, making the path of the beam visible, is called', 'the Tyndall effect', ['Brownian motion', 'electrophoresis', 'coagulation'], 'Colloidal particles are large enough to scatter light.'],
    ['The zig-zag movement of colloidal particles is called', 'Brownian motion', ['the Tyndall effect', 'electro-osmosis', 'dialysis'], 'Molecules of the medium hit the particles unevenly.'],
    ['According to the Hardy–Schulze rule, the coagulating power of an ion', 'increases with its charge (valency)', ['decreases with its charge', 'does not depend on charge', 'depends only on its size'], 'Al³⁺ coagulates a negative sol far better than Na⁺.'],
    ['To coagulate a negatively charged sol, the most effective ion is', 'Al³⁺', ['Na⁺', 'Mg²⁺', 'K⁺'], 'The higher the opposite charge, the stronger the coagulation.'],
    ['The Freundlich adsorption isotherm is', 'x/m = k P^(1/n)', ['x/m = k / P', 'PV = nRT', 'x/m = k P²'], 'n > 1; adsorption rises with pressure but more and more slowly.'],
    ['Adsorption by weak van der Waals forces is', 'physisorption', ['chemisorption', 'absorption', 'catalysis'], 'Physisorption is reversible, multilayer and falls with temperature.'],
    ['Chemisorption usually', 'forms a single (unimolecular) layer and needs activation energy', ['forms many layers', 'is always reversible', 'decreases with rise of temperature at first'], 'A chemical bond forms between the surface and the adsorbate.'],
    ['Adsorption is', 'exothermic', ['endothermic', 'without any heat change', 'endothermic at low pressure only'], 'Surface forces are partly satisfied, so heat is given out.'],
  ]), { idea: 'Adsorption collects molecules on a surface; colloids are particles of 1–1000 nm spread in a medium.', easy: 'Tyndall = light scattering; Brownian = zig-zag motion; Hardy–Schulze: higher charge coagulates more (Al³⁺ > Mg²⁺ > Na⁺).', trap: 'Mixing adsorption (surface) with absorption (whole body).', tip: 'For coagulation look at the charge OPPOSITE to the sol.' });

  /* ── Hydrocarbons ── */
  kind('cc_x_hc', 'Hydrocarbons: addition rules, ozonolysis, conformations, aromaticity', bank([
    ['When HBr adds to propene (no peroxide), the main product is', '2-bromopropane', ['1-bromopropane', '1,2-dibromopropane', 'propane'], "Markovnikov's rule: H goes to the carbon that already has more H atoms."],
    ['In the presence of a peroxide, HBr adds to propene to give mainly', '1-bromopropane', ['2-bromopropane', '2,2-dibromopropane', 'propan-2-ol'], 'The peroxide (anti-Markovnikov) effect works only for HBr.'],
    ['Ozonolysis of ethene (then Zn / H₂O) gives', 'two molecules of methanal (formaldehyde)', ['ethanal', 'ethanoic acid', 'ethanol'], 'The C=C breaks and each carbon becomes C=O.'],
    ['Ozonolysis of 2-butene gives', 'two molecules of ethanal', ['propanal and methanal', 'two molecules of methanal', 'butanone'], 'CH₃CH=CHCH₃ splits in the middle: 2 CH₃CHO.'],
    ['The more stable conformation of ethane is', 'staggered', ['eclipsed', 'both equally stable', 'skew only'], 'In the staggered form the H atoms are farthest apart.'],
    ['A ring is aromatic (Hückel) if it is planar, fully conjugated and has', '(4n + 2) π electrons', ['4n π electrons', 'an odd number of carbons', 'no π electrons'], 'Benzene has 6 π electrons (n = 1).'],
    ['Benzene mainly undergoes', 'electrophilic substitution reactions', ['addition reactions', 'nucleophilic substitution', 'elimination'], 'Substitution keeps the stable aromatic ring.'],
    ['The hydrogen of a terminal alkyne (like ethyne) is', 'weakly acidic', ['strongly basic', 'not replaceable', 'ionic'], 'The sp carbon holds the electron pair closely, so H⁺ can leave (with Na or NaNH₂).'],
  ]), { idea: 'C=C and C≡C bonds add reagents; the benzene ring prefers to keep its ring and substitute.', easy: 'HX to an alkene: H to the C with more H (Markovnikov); HBr + peroxide: the opposite. Ozonolysis cuts C=C into two C=O.', trap: 'Using the peroxide effect for HCl or HI (it is only for HBr).', tip: 'For ozonolysis, cut the double bond and put =O on each side.' });

  /* ── Basic Principles of Organic Chemistry ── */
  kind('cc_x_goc', 'Organic basics: hybridisation of carbon, effects, intermediates, fission', bank([
    ['The order of stability of carbocations is', '3° > 2° > 1° > CH₃⁺', ['CH₃⁺ > 1° > 2° > 3°', '1° > 2° > 3° > CH₃⁺', '2° > 3° > 1° > CH₃⁺'], 'Alkyl groups push electrons (+I and hyperconjugation) and spread the positive charge.'],
    ['The hybridisation of the carbon atoms in ethyne is', 'sp', ['sp²', 'sp³', 'sp³d'], 'A triple bond: 2 σ directions ⇒ sp.'],
    ['Breaking a covalent bond so that each atom keeps one electron is called', 'homolytic fission', ['heterolytic fission', 'ionisation', 'hydrolysis'], 'It gives free radicals.'],
    ['Breaking a covalent bond so that one atom takes both electrons is called', 'heterolytic fission', ['homolytic fission', 'radical formation', 'resonance'], 'It gives a cation and an anion.'],
    ['Which is a nucleophile?', 'OH⁻', ['H⁺', 'NO₂⁺', 'AlCl₃'], 'A nucleophile brings an electron pair (nucleus-loving).'],
    ['Which is an electrophile?', 'NO₂⁺', ['NH₃', 'OH⁻', 'CN⁻'], 'An electrophile is electron-deficient (electron-loving).'],
    ['The permanent shift of σ-electrons along a chain because of an electronegative atom is the', 'inductive effect', ['resonance effect', 'electromeric effect', 'hyperconjugation'], 'It weakens with distance along the chain.'],
    ['A free radical is', 'a species with an unpaired electron', ['a positive ion', 'a negative ion', 'a neutral molecule with no unpaired electron'], 'It forms by homolytic fission.'],
  ]), { idea: 'Reactions happen where electrons are rich or poor; groups that push or pull electrons decide which intermediate is stable.', easy: 'Carbocations: 3° > 2° > 1° > CH₃⁺. sp (triple), sp² (double), sp³ (single).', trap: 'Calling NH₃ an electrophile — it has a lone pair (nucleophile).', tip: 'Ask: does it bring an electron pair or want one?' });

  /* ── Chemistry in Everyday Life ── */
  kind('cc_x_life', 'Chemistry in everyday life: drugs, antiseptics, antioxidants', bank([
    ['Drugs that relieve pain are called', 'analgesics', ['antipyretics', 'antibiotics', 'antiseptics'], 'Algesis = feeling of pain.'],
    ['Drugs that reduce fever are called', 'antipyretics', ['analgesics', 'antacids', 'antioxidants'], 'Paracetamol is a common example.'],
    ['Aspirin is the acetyl derivative of', 'salicylic acid', ['benzoic acid', 'phenol', 'acetic acid'], 'Aspirin = acetylsalicylic acid.'],
    ['The active ingredient of the antiseptic Dettol is', 'chloroxylenol', ['iodoform', 'boric acid', 'penicillin'], 'The other ingredients include isopropyl alcohol and pine oil.'],
    ['A weak antiseptic used for the eyes is', 'boric acid', ['phenol (1%)', 'tincture of iodine', 'iodoform'], 'It is mild enough for the eyes.'],
    ['Penicillin was discovered by', 'Alexander Fleming', ['Louis Pasteur', 'Paul Ehrlich', 'Robert Koch'], 'He found it in a mould (Penicillium).'],
    ['Penicillin is', 'an antibiotic', ['an analgesic', 'an antioxidant', 'an antacid'], 'Antibiotics are drugs of microbial origin that act on microbes.'],
    ['A substance that delays the oxidation of food and extends its shelf life is called', 'an antioxidant', ['an antibiotic', 'an antipyretic', 'a sweetener'], 'Examples: BHT, vitamin E (tocopherol).'],
    ['A natural antioxidant added to edible oils is', 'vitamin E (tocopherol)', ['vitamin C only', 'chloramphenicol', 'aspirin'], 'Its phenolic –OH traps the free radicals.'],
  ]), { idea: 'Chemistry builds the medicines and food additives we use daily; each class is named by what it does.', easy: 'Analgesic = pain; antipyretic = fever; antiseptic = on living tissue; antibiotic = from microbes against microbes; antioxidant = stops food going rancid.', trap: 'Mixing antiseptic (on skin) and antibiotic (inside the body).', tip: 'Break the word: anti-pyre (fire/fever), an-algesic (no pain).' });
})(this);
