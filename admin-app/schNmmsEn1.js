// schNmmsEn1.js — 8वी NMMS in English, group 1 (विज्ञान 1-7): the English of the own calculation kinds of schNmms.js.
// Kinds: n8x_press n8x_elec n8x_atom n8x_gold
// Each kind: copy its gen from schNmms.js, change ONLY the words. Same R calls in the same order, same numbers, same wrong options
// (so the semi child sees the same question in both languages). Check: node "E:/NMMS PAPERS/notes_src/_tools/engate.cjs" --kinds <key>…
(function (root) {
  'use strict';
  const S = root.SCH, K = S && S.N8K; if (!K) return;
  const { opt4, nf, pickW, EL, conf, valOf, ig, hm, SFNT, r1, svg, tx, INK, ln, dot, withFig, gcd, fr, sg, lin, FG, PAR, ACUTE, AZ, CODE4, OPT, en } = K;

  en('n8x_press', { teach: {
    idea: 'Pressure = force ÷ area. Density = mass ÷ volume. Relative density = density of substance ÷ density of water.',
    easy: 'Float or sink? Look only at the density: more than 1 g/cm³ = sinks, less = floats. Weight in water = weight in air − weight of the displaced water.',
    trap: 'To change cm² to m², multiply by 10⁻⁴. The smaller the area, the higher the pressure, not lower.',
    tip: 'First make the units the same (N, m²), then divide.' }, gen: R => {
    const t = R.pick(['p', 'block', 'rd', 'float', 'water']);
    if (t === 'p') { const A = R.pick([0.25, 0.5, 2, 4, 5]), p = R.pick([20, 40, 50, 100, 200]), F = A * p;
      return opt4(R, `A box of weight ${nf(F)} N stands on its bottom of area ${A} m². What pressure does it exert on the shelf?`, `${p} N/m²`, pickW(R, `${p} N/m²`, [`${nf(F * A)} N/m²`, `${nf(A / F)} N/m²`, `${nf(F + A)} N/m²`, `${p * 10} N/m²`]),
        ['Pressure = force ÷ area', `${nf(F)} ÷ ${A} = ${p} N/m² (Pa)`]); }
    if (t === 'block') { const [l, b, h] = R.pick([[50, 20, 10], [40, 20, 10], [30, 20, 10], [60, 30, 10]]);
      const faces = [[`${l} cm × ${b} cm`, l * b], [`${l} cm × ${h} cm`, l * h], [`${b} cm × ${h} cm`, b * h]];
      return opt4(R, `A block of ${l} cm × ${b} cm × ${h} cm is kept on a table. On which surface should it stand so that the pressure is the highest?`, `On the ${b} cm × ${h} cm surface`,
        [`On the ${l} cm × ${b} cm surface`, `On the ${l} cm × ${h} cm surface`, 'The same on all three'],
        [...faces.map(([n, a]) => `${n} = ${a} cm²`), 'The weight is the same; the smaller the area, the higher the pressure', `The smallest surface is ${b} × ${h} = ${b * h} cm², so the pressure is highest there`]); }
    if (t === 'rd') { const r = R.pick([2.5, 2.7, 7.8, 7.85, 8.5, 10.8, 11.3, 13.6]);
      return opt4(R, `The density of a metal is ${nf(r * 1000)} kg/m³. If the density of water is 1000 kg/m³, what is the relative density of the metal?`, nf(r), pickW(R, nf(r), [`${nf(r * 1000)} kg/m³`, nf(r * 10), nf(r / 10), `${nf(r)} kg/m³`]),
        ['Relative density = density of substance ÷ density of water', `${nf(r * 1000)} ÷ 1000 = ${nf(r)}`, 'It is a ratio of two densities, so it has no unit']); }
    if (t === 'float') { const v = R.pick([20, 25, 40, 50, 100, 350]), m = R.pick([v / 2, v * 0.8, v * 1.4, v * 2.5, v + 150]), d = m / v;
      const a = d > 1 ? 'It will sink' : 'It will float';
      return opt4(R, `An object has a mass of ${nf(m)} g and a volume of ${v} cm³. The density of water is 1 g/cm³. Will the object float or sink in water?`, a,
        [d > 1 ? 'It will float' : 'It will sink', 'Half will sink, half will float', 'It cannot be told'],
        [`Density = mass ÷ volume = ${nf(m)} ÷ ${v} = ${nf(d)} g/cm³`, d > 1 ? `${nf(d)} > 1: denser than water, so the weight is more than the buoyant force → it will sink` : `${nf(d)} < 1: less dense than water, so the buoyant force is enough → it will float`], ['It will float', 'It will sink', 'Half will sink, half will float', 'It cannot be told']); }
    const w = R.pick([100, 150, 200, 250, 300]), d = R.pick([2, 2.5, 4, 5]), v = w / d;
    return opt4(R, `A stone weighs ${w} g in air and its density is ${d} g/cm³. What will it weigh when fully dipped in water?`, `${nf(w - v)} g`, pickW(R, `${nf(w - v)} g`, [`${nf(v)} g`, `${w} g`, `${nf(w + v)} g`, `${nf(w / 2)} g`]),
      [`Volume = weight ÷ density = ${w} ÷ ${d} = ${nf(v)} cm³`, `Archimedes: it displaces ${nf(v)} cm³ of water, so the buoyant force is ${nf(v)} g`, `Weight in water = ${w} − ${nf(v)} = ${nf(w - v)} g`]);
  } });

  const NM = { He: 'Helium', Li: 'Lithium', C: 'Carbon', N: 'Nitrogen', O: 'Oxygen', F: 'Fluorine', Ne: 'Neon', Na: 'Sodium', Mg: 'Magnesium', Al: 'Aluminium', S: 'Sulphur', Cl: 'Chlorine', Ar: 'Argon', K: 'Potassium', Ca: 'Calcium' };
  en('n8x_atom', { teach: {
    idea: 'Z = protons = electrons (neutral atom). A = protons + neutrons. Neutrons = A − Z. Shells are filled as K 2, L 8, M 8.',
    easy: 'Valency: the last shell has x electrons. If x ≤ 4, valency is x. If x > 4, valency is 8 − x. A full shell = 0.',
    trap: 'A is not the number of neutrons. The valency of Cl (2, 8, 7) is not 7; it is 8 − 7 = 1.',
    tip: 'The numbers in the configuration add up to the atomic number. This is enough to check the options.' }, gen: R => {
    const [sy, mr, z, a] = R.pick(EL.filter(e => e[2] > 1)), nm = NM[sy], t = R.pick(['n', 'e', 'conf', 'val', 'z']), c = conf(z).join(', ');
    if (t === 'n') return opt4(R, `The atomic number of ${nm} (${sy}) is ${z} and its atomic mass number is ${a}. How many neutrons are in its nucleus?`, String(a - z), pickW(R, String(a - z), [a, z, a + z, a - z + 1, a - z - 1]),
      ['Mass number A = protons + neutrons; atomic number Z = protons', `Neutrons = A − Z = ${a} − ${z} = ${a - z}`]);
    if (t === 'e') return opt4(R, `The atomic number of ${nm} (${sy}) is ${z}. How many electrons are in its neutral atom?`, String(z), pickW(R, String(z), [a, a - z, z + 1, z - 1, 2 * z]),
      ['The atom is neutral, so electrons = protons', `Protons = atomic number = ${z}, so electrons = ${z}`]);
    if (t === 'conf') { const wr = [conf(z + 1).join(', '), conf(z - 1).join(', '), z > 10 ? `2, ${z - 2}` : `${z}`, z > 2 ? `${Math.min(z, 8)}, ${Math.max(z - 8, 0)}`.replace(/, 0$/, '') : '1, 1'];
      return opt4(R, `What is the electronic configuration of ${nm} (atomic number ${z})?`, c, pickW(R, c, wr),
        [`Fill ${z} electrons: at most 2 in the K shell, 8 in L, then in M`, `So ${c} (total ${z}, correct)`]); }
    if (t === 'val') { const v = valOf(z), last = conf(z).slice(-1)[0];
      return opt4(R, `What is the valency of ${nm} (atomic number ${z})?`, String(v), pickW(R, String(v), [last, 8 - last, v + 1, 0, 4].filter(x => x >= 0)),
        [`Configuration ${c}; ${last} electrons in the outermost shell`, [2, 10, 18].includes(z) ? 'The shell is full (duplet / octet), so the valency is 0' : last <= 4 ? `${last} ≤ 4, so valency = ${last}` : `${last} > 4, so valency = 8 − ${last} = ${8 - last}`]); }
    return opt4(R, `The electronic configuration of an atom is ${c}. What is its atomic number?`, String(z), pickW(R, String(z), [z + 1, z - 1, a, conf(z).length, z + 2]),
      ['In a neutral atom, electrons = protons = atomic number', `${c.split(', ').join(' + ')} = ${z}`]);
  } });

  en('n8x_gold', { teach: {
    idea: '24 carat = 100% pure. So purity % = carat ÷ 24 × 100.',
    easy: 'Remember the parts of 24: 12 = half (50%), 18 = three fourths (75%), 6 = one fourth (25%).',
    trap: 'Do not divide the carat by 100. The divisor is 24.',
    tip: 'Gold in an ornament = weight of the ornament × carat ÷ 24.' }, gen: R => {
    const t = R.pick(['pct', 'mass']), k = R.pick([6, 12, 18, 22, 24]), p = { 6: '25%', 12: '50%', 18: '75%', 22: '91.66%', 24: '100%' }[k];
    if (t === 'pct') return opt4(R, `What is the percentage purity of ${k} carat gold?`, p, pickW(R, p, ['25%', '50%', '75%', '91.66%', '100%', `${k}%`]),
      ['24 carat = 100% pure', `${k} ÷ 24 × 100 = ${p}`]);
    const w = R.pick([12, 24, 36, 48]), kk = R.pick([12, 18, 22]), g = w * kk / 24;
    return opt4(R, `How many grams of pure gold are there in a ${kk} carat ornament of ${w} grams?`, `${g} grams`, pickW(R, `${g} grams`, [`${w} grams`, `${w - g} grams`, `${nf(w * kk / 100)} grams`, `${kk} grams`]),
      [`${kk} carat means ${kk} parts of gold out of 24`, `${w} × ${kk} ÷ 24 = ${g} grams`, `The other ${w - g} grams are copper or silver`]);
  } });

  en('n8x_elec', { teach: {
    idea: 'In a series connection the potential differences of the cells are added. Electric current (A) = charge (C) ÷ time (s).',
    easy: 'If the cells are alike, total = number of cells × volts of one cell.',
    trap: 'In a series connection we add; we do not take the average.',
    tip: 'Remember: dry cell 1.5 V, lead-acid cell about 2 V, Ni-Cd cell 1.2 V.' }, gen: R => {
    if (R.pick([0, 1])) { const n = R.pick([2, 3, 4, 6]), v = R.pick([1.5, 2, 1.2]);
      return opt4(R, `A battery is made by joining ${n} cells of ${v} V each in series. What is the total potential difference of the battery?`, `${nf(n * v)} V`, pickW(R, `${nf(n * v)} V`, [`${v} V`, `${nf(v / n)} V`, `${nf(n + v)} V`, `${nf(n * v * 2)} V`]),
        ['In series the positive end of one cell is joined to the negative end of the next, so the potential differences add up', `${n} × ${v} = ${nf(n * v)} V`]); }
    const q = R.pick([10, 20, 30, 60, 120]), s = R.pick([2, 5, 10]), i = q / s;
    return opt4(R, `A charge of ${q} coulomb flows through a wire in ${s} seconds. What is the electric current?`, `${nf(i)} A`, pickW(R, `${nf(i)} A`, [`${q * s} A`, `${nf(s / q)} A`, `${q + s} A`, `${q} A`]),
      ['Current = charge flowing per second (1 A = 1 C/s)', `${q} ÷ ${s} = ${nf(i)} A`]);
  } });

})(typeof window !== 'undefined' ? window : globalThis);
