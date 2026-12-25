// schNmmsEn2.js — 8वी NMMS in English, group 2 (विज्ञान 8-15): the English of the own calculation kinds of schNmms.js.
// Kinds: n8x_temp n8x_heat n8x_expand n8x_sound
// Each kind: copy its gen from schNmms.js, change ONLY the words. Same R calls in the same order, same numbers, same wrong options
// (so the semi child sees the same question in both languages). Check: node "E:/NMMS PAPERS/notes_src/_tools/engate.cjs" --kinds <key>…
(function (root) {
  'use strict';
  const S = root.SCH, K = S && S.N8K; if (!K) return;
  const { opt4, nf, pickW, EL, conf, valOf, ig, hm, SFNT, r1, svg, tx, INK, ln, dot, withFig, gcd, fr, sg, lin, FG, PAR, ACUTE, AZ, CODE4, OPT, en } = K;

  en('n8x_temp', { teach: {
    idea: 'Relation of °C and °F: (F − 32) ÷ 9 = C ÷ 5; for kelvin just add 273.',
    easy: 'Quick: °C → °F = double it, subtract 10%, add 32 (40 → 80 − 8 + 32 = 104). °F → °C = first subtract 32, then × 5 ÷ 9.',
    trap: 'For °F → °C subtract 32 first, not later. K = °C + 273 (do not subtract).',
    tip: 'The options have numbers where "+32 is forgotten" or "273 is subtracted"; check your answer backwards.' }, gen: R => {
    const t = R.pick(['c2f', 'f2c', 'c2k', 'k2c', 'same']);
    if (t === 'c2f') { const c = R.pick([-40, -10, -5, 0, 5, 10, 15, 20, 25, 30, 35, 37, 40, 45, 50, 60, 100]), f = c * 9 / 5 + 32;
      return opt4(R, `${c} °C is how many °F?`, `${nf(f)} °F`, pickW(R, `${nf(f)} °F`, [`${nf(c * 9 / 5)} °F`, `${nf(c * 5 / 9 + 32)} °F`, `${nf((c + 32) * 9 / 5)} °F`, `${nf(f + 10)} °F`]),
        [`Formula: F = C × 9 ÷ 5 + 32 (a rise of 1 °C = a rise of 1.8 °F, and °F starts from 32)`, `C × 9 ÷ 5 = ${c} × 9 ÷ 5 = ${nf(c * 9 / 5)}`, `Add 32 to it: ${nf(c * 9 / 5)} + 32 = ${nf(f)} °F`]); }
    if (t === 'f2c') { const c = R.pick([-40, -10, 0, 5, 10, 20, 25, 30, 35, 40, 45, 50, 100]), f = c * 9 / 5 + 32;
      return opt4(R, `${nf(f)} °F is how many °C?`, `${c} °C`, pickW(R, `${c} °C`, [`${nf(f * 5 / 9)} °C`, `${nf((f + 32) * 5 / 9)} °C`, `${nf((f - 32) * 9 / 5)} °C`, `${c + 5} °C`]),
        [`Formula: C = (F − 32) × 5 ÷ 9`, `First subtract 32 (°F starts from 32): ${nf(f)} − 32 = ${nf(f - 32)}`, `Then × 5 ÷ 9: ${nf(f - 32)} × 5 ÷ 9 = ${c} °C`]); }
    if (t === 'c2k') { const c = R.pick([-73, -23, 0, 7, 17, 23, 27, 37, 50, 77, 100, 127]), k = c + 273;
      return opt4(R, `${c} °C is how many kelvin (K)? (Take K = °C + 273)`, `${k} K`, pickW(R, `${k} K`, [`${c - 273} K`, `${273 - c} K`, `${k + 100} K`, `${c} K`]),
        [`The kelvin scale starts from −273 °C, so 273 is added to °C`, `K = ${c} + 273 = ${k} K`]); }
    if (t === 'k2c') { const c = R.pick([-73, -23, 0, 27, 37, 50, 77, 100, 127, 227]), k = c + 273;
      return opt4(R, `${k} K is how many °C? (Take K = °C + 273)`, `${c} °C`, pickW(R, `${c} °C`, [`${k + 273} °C`, `${273 - k} °C`, `${c + 10} °C`, `${k} °C`]),
        [`°C = K − 273 (take 273 away from K to get °C)`, `${k} − 273 = ${c} °C`]); }
    return opt4(R, 'At which temperature is the number the same on the Celsius and Fahrenheit scales?', '−40°', ['0°', '32°', '−32°', '100°', '273°'],
      ['Let F = C: (C − 32) ÷ 9 = C ÷ 5', '5C − 160 = 9C, so 4C = −160', 'C = −40, so −40 °C = −40 °F']);
  } });
  en('n8x_heat', { teach: {
    idea: '1 gram of water needs 1 calorie for a rise of 1 °C, so for water heat (cal) = mass (g) × rise in temperature (°C).',
    easy: 'First change kg to g (× 1000); rise = bigger − smaller; then just multiply. For joule, × 4.18.',
    trap: 'The rise is not the final temperature; take the difference. If you leave kg as it is, the answer is 1000 times too small.',
    tip: 'See what is asked: heat, mass or rise in temperature. Then turn the formula around.' }, gen: R => {
    const t = R.pick(['q', 'q', 'm', 'dt']);
    if (t === 'q') { const kg = R.pick([0.5, 1, 1.5, 2, 2.5]), t1 = R.pick([10, 15, 20, 25, 30]), t2 = t1 + R.pick([10, 20, 30, 40, 50]), g = kg * 1000, q = g * (t2 - t1);
      return opt4(R, `How much heat (in calories) is needed to raise the temperature of ${kg} kg of water from ${t1} °C to ${t2} °C?`, `${q} cal`, pickW(R, `${q} cal`, [`${kg * (t2 - t1)} cal`, `${g * t2} cal`, `${g * (t2 + t1)} cal`, `${q * 2} cal`]),
        [`Mass in grams: ${kg} kg = ${g} g (the calorie is defined with a gram)`, `Rise in temperature = ${t2} − ${t1} = ${t2 - t1} °C`, `Heat = ${g} × ${t2 - t1} = ${q} cal`]); }
    if (t === 'm') { const m = R.pick([20, 30, 40, 50, 60, 80, 100]), d = R.pick([5, 10, 15, 20]), q = m * d;
      return opt4(R, `On giving ${q} cal of heat, the temperature of water rises by ${d} °C. What is the mass of the water?`, `${m} g`, pickW(R, `${m} g`, [`${q * d} g`, `${q + d} g`, `${q - d} g`, `${m * 2} g`]),
        ['Heat = mass × rise in temperature, so mass = heat ÷ rise in temperature', `${q} ÷ ${d} = ${m} g`]); }
    const m = R.pick([50, 100, 200, 250, 500]), d = R.pick([4, 5, 8, 10, 20]), q = m * d;
    return opt4(R, `${q} cal of heat is given to ${m} g of water. By how many degrees will its temperature rise?`, `${d} °C`, pickW(R, `${d} °C`, [`${q * m} °C`, `${q - m} °C`, `${d * 10} °C`, `${d + 5} °C`]),
      ['Rise in temperature = heat ÷ mass', `${q} ÷ ${m} = ${d} °C`]);
  } });
  en('n8x_expand', { teach: {
    idea: 'Increase in length = coefficient of expansion × original length × rise in temperature (Δl = λ l₁ ΔT).',
    easy: 'First do λ × ΔT (a small decimal), then multiply by the length; for the answer in cm, × 100.',
    trap: 'If the new length is asked, add the increase to the original length.',
    tip: 'The unit of the coefficient of expansion is 1/°C.' }, gen: R => {
    const l = R.pick([0.5, 1, 2, 5]), dt = R.pick([20, 50, 60, 100]), lam = R.pick([0.00001, 0.000012, 0.000013, 0.00002]), d = lam * l * dt;
    const cm = Math.round(d * 100 * 10000) / 10000;
    return opt4(R, `The temperature of a rod ${l} m long is raised by ${dt} °C. The coefficient of expansion is ${lam} /°C. By how many centimetres will its length increase?`, `${cm} cm`, pickW(R, `${cm} cm`, [`${nf(cm * 10)} cm`, `${Math.round(cm / 10 * 100000) / 100000} cm`, `${Math.round(lam * dt * 100 * 10000) / 10000} cm`, `${nf(cm * 2)} cm`]),
      ['Δl = λ × l₁ × ΔT', `${lam} × ${l} × ${dt} = ${Math.round(d * 1e7) / 1e7} m`, `For centimetres × 100 = ${cm} cm`]);
  } });
  en('n8x_sound', { teach: {
    idea: 'Frequency = number of vibrations in one second; its unit is hertz (Hz).',
    easy: 'Total vibrations ÷ seconds taken. If minutes are given, first divide by 60.',
    trap: 'One compression + one rarefaction = only one cycle; do not count them separately.',
    tip: 'Middle octave: Sa 256 Hz to Ni 480 Hz.' }, gen: R => {
    const f = R.pick([128, 256, 320, 384, 480, 512, 600, 1000]), s = R.pick([2, 3, 4, 5, 60]), n = f * s;
    const tq = s === 60 ? `A tuning fork vibrates ${n} times in one minute. What is its frequency?` : `A tuning fork vibrates ${n} times in ${s} seconds. What is its frequency?`;
    return opt4(R, tq, `${f} Hz`, pickW(R, `${f} Hz`, [`${n} Hz`, `${n * s} Hz`, `${f * 2} Hz`, `${nf(f / 2)} Hz`]),
      [s === 60 ? 'One minute = 60 seconds' : `Time = ${s} seconds`, 'Frequency = vibrations ÷ seconds', `${n} ÷ ${s} = ${f} Hz`]);
  } });

})(typeof window !== 'undefined' ? window : globalThis);
