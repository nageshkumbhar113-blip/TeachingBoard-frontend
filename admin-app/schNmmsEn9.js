// schNmmsEn9.js — 8वी NMMS in English, group 9 (भूगोल): the English of the own calculation kinds of schNmms.js.
// Kinds: n8x_density n8x_sexratio n8x_humid n8x_scale n8x_pie n8x_tide
// Each kind: copy its gen from schNmms.js, change ONLY the words. Same R calls in the same order, same numbers, same wrong options
// (so the semi child sees the same question in both languages). Check: node "E:/NMMS PAPERS/notes_src/_tools/engate.cjs" --kinds <key>…
(function (root) {
  'use strict';
  const S = root.SCH, K = S && S.N8K; if (!K) return;
  const { opt4, nf, pickW, EL, conf, valOf, ig, hm, SFNT, r1, svg, tx, INK, ln, dot, withFig, gcd, fr, sg, lin, FG, PAR, ACUTE, AZ, CODE4, OPT, en } = K;

  en('n8x_density', { teach: {
    idea: 'Density of population = population of a region ÷ its area. It tells how many people live in every square kilometre.',
    easy: 'First cancel the same zeros in both numbers, then divide (8,00,000 ÷ 2,000 = 800 ÷ 2 = 400).',
    trap: 'Do not divide upside down (area ÷ population). The unit of the answer is "persons per sq km".',
    tip: 'If density and area are given, population = density × area. Turn the formula around.' }, gen: R => {
    const t = R.pick(['d', 'd', 'p', 'a', 'cmp']);
    const a = R.pick([500, 1000, 2000, 2500, 4000, 5000, 8000, 10000]), d = R.pick([25, 40, 50, 80, 120, 150, 200, 250, 300, 400, 500, 800, 1000]), p = a * d;
    if (t === 'd') return opt4(R, `The population of a district is ${ig(p)} and its area is ${ig(a)} sq km. What is the density of population of that district?`, `${ig(d)} persons per sq km`,
      pickW(R, `${ig(d)} persons per sq km`, [d * 10, d / 10, d * 2, d + a / 100, Math.round(a / d)].filter(x => Number.isInteger(x) && x > 0).map(x => `${ig(x)} persons per sq km`)),
      ['Density = population ÷ area (we want the number of people in every sq km)', `${ig(p)} ÷ ${ig(a)} = ${ig(d)}`, `So the density is ${ig(d)} persons per sq km`]);
    if (t === 'p') return opt4(R, `The density of population of a region is ${ig(d)} persons per sq km and its area is ${ig(a)} sq km. What is the population of that region?`, ig(p),
      pickW(R, ig(p), [p * 10, p / 10, d + a, a * d * 2].filter(Number.isInteger).map(ig)),
      ['Density = population ÷ area, so population = density × area', `${ig(d)} × ${ig(a)} = ${ig(p)}`]);
    if (t === 'a') return opt4(R, `The population of a region is ${ig(p)} and its density of population is ${ig(d)} persons per sq km. What is the area of that region?`, `${ig(a)} sq km`,
      pickW(R, `${ig(a)} sq km`, [a * 10, a / 10, a * 2, a / 2, a + d].filter(Number.isInteger).map(x => `${ig(x)} sq km`)),
      ['Area = population ÷ density (we know how many people live in one sq km)', `${ig(p)} ÷ ${ig(d)} = ${ig(a)} sq km`]);
    const a2 = R.pick([1000, 2000, 4000, 5000].filter(x => x !== a)), d2 = R.pick([60, 90, 150, 350, 600].filter(x => x !== d)), p2 = a2 * d2, hi = d > d2;
    return opt4(R, `Region A: population ${ig(p)}, area ${ig(a)} sq km. Region B: population ${ig(p2)}, area ${ig(a2)} sq km. Which region has the higher density of population?`,
      hi ? 'Region A' : 'Region B', ['Both have the same density', hi ? 'Region B' : 'Region A', 'The region with more people; there is no need to see the area'],
      [`Region A: ${ig(p)} ÷ ${ig(a)} = ${ig(d)}`, `Region B: ${ig(p2)} ÷ ${ig(a2)} = ${ig(d2)}`, `${ig(Math.max(d, d2))} is bigger, so ${hi ? 'Region A' : 'Region B'}. Population alone does not decide density`]);
  } });
  en('n8x_sexratio', { teach: {
    idea: 'Sex ratio = number of females ÷ number of males × 1000. It tells how many females there are per thousand males.',
    easy: 'If the males are in thousands, divide the females by "males ÷ 1000" (females 9,300, males 10,000 → 9,300 ÷ 10 = 930).',
    trap: 'Do not divide upside down (males ÷ females); and multiply by 1000, not by 100 (this is not a percentage).',
    tip: 'Ratio less than 1000 = fewer females; more than 1000 = more females.' }, gen: R => {
    const m = R.pick([1000, 2000, 4000, 5000, 10000, 20000, 25000, 50000]), sr = R.pick([850, 900, 920, 925, 940, 950, 960, 980, 1020, 1050]), f = sr * m / 1000;
    if (R.pick([1, 1, 0])) return opt4(R, `A town has ${ig(m)} males and ${ig(f)} females. What is the sex ratio of that town?`, `${sr}`,
      pickW(R, `${sr}`, [Math.round(m / f * 1000), sr / 10, f - m + 1000, sr + 50, sr - 50].map(String)),
      ['Sex ratio = females ÷ males × 1000 (females per thousand males)', `${ig(f)} ÷ ${ig(m)} × 1000 = ${sr}`, sr < 1000 ? 'Less than one thousand, so the proportion of females is low' : 'More than one thousand, so the proportion of females is high']);
    return opt4(R, `The sex ratio of a taluka is ${sr} and there are ${ig(m)} males. How many females are there?`, ig(f),
      pickW(R, ig(f), [f * 10, f / 10, m - f + m, Math.round(m * 1000 / sr), m].filter(Number.isInteger).map(ig)),
      [`${sr} means ${sr} females for every 1000 males`, `Males ${ig(m)} = ${m / 1000} × 1000`, `Females = ${sr} × ${m / 1000} = ${ig(f)}`]);
  } });
  en('n8x_humid', { teach: {
    idea: 'Relative humidity = absolute humidity ÷ vapour holding capacity at that temperature × 100. The answer is in per cent.',
    easy: 'If the divisor is a factor of 100, you get the per cent at once: 15 ÷ 20 = 75 ÷ 100 = 75 %.',
    trap: 'If you divide upside down (capacity ÷ absolute), the answer is more than 100 %. Relative humidity is never more than 100 %.',
    tip: 'If absolute humidity = capacity, it is 100 %. The air is saturated, and only then condensation begins.' }, gen: R => {
    const pairs = [[10, 50], [12, 25], [12, 50], [15, 20], [15, 40], [15, 60], [20, 25], [20, 40], [20, 75], [25, 40], [25, 80], [30, 20], [30, 50], [30, 60], [40, 25], [40, 75], [50, 30], [50, 60]];
    const [cap, rh] = R.pick(pairs), ab = cap * rh / 100, t = R.pick(['rh', 'rh', 'ab', 'sat']);
    if (t === 'rh') return opt4(R, `The absolute humidity of one cubic metre of air is ${nf(ab)} gm/m³ and its vapour holding capacity at the same temperature is ${cap} gm/m³. What is the relative humidity of the air?`, `${rh} %`,
      pickW(R, `${rh} %`, [nf(cap / ab * 100), nf(cap - ab), nf(ab), nf(100 - rh)].map(x => `${x} %`)),
      ['Relative humidity = absolute humidity ÷ vapour holding capacity × 100 (how much of the capacity is filled, in per cent)', `${nf(ab)} ÷ ${cap} = ${nf(rh / 100)}`, `× 100 = ${rh} %`]);
    if (t === 'ab') return opt4(R, `The vapour holding capacity of air is ${cap} gm/m³ and its relative humidity is ${rh} %. How much vapour is actually in the air (absolute humidity)?`, `${nf(ab)} gm/m³`,
      pickW(R, `${nf(ab)} gm/m³`, [nf(cap - ab), nf(cap * 100 / rh), nf(rh / cap), nf(ab * 2)].map(x => `${x} gm/m³`)),
      ['Absolute humidity = capacity × relative humidity ÷ 100', `${cap} × ${rh} ÷ 100 = ${nf(ab)} gm/m³`]);
    const c2 = R.pick([12, 15, 20, 25, 30]);
    return opt4(R, `The absolute humidity of air is ${c2} gm/m³ and its vapour holding capacity is also ${c2} gm/m³. How is this air?`, 'Saturated: relative humidity 100 %',
      ['Dry: relative humidity 0 %', 'Half filled: relative humidity 50 %', `Relative humidity ${c2 * 2} %`],
      [`${c2} ÷ ${c2} × 100 = 100 %`, 'The capacity is full = saturated air; now even a small fall in temperature starts condensation']);
  } });
  en('n8x_scale', { teach: {
    idea: 'The verbal scale "1 cm = k km" gives the numerical scale 1 : (k × 1,00,000), because 1 km = 1,00,000 cm. Distance on the map × scale = distance on the ground.',
    easy: 'To go from km to cm, add five zeros (1 km = 1000 m = 1,00,000 cm).',
    trap: 'If you take 1 km = 1,000 cm, you lose two zeros. No unit is written in a numerical scale.',
    tip: 'The smaller the right-hand number of a numerical scale, the larger the scale and the more the details.' }, gen: R => {
    const k = R.pick([1, 2, 5, 10, 20, 25, 50, 60, 100]), rf = k * 100000, t = R.pick(['w2n', 'n2w', 'dist', 'map', 'big']);
    if (t === 'w2n') return opt4(R, `What is the numerical scale of the verbal scale "1 cm = ${k} km"?`, `1 : ${ig(rf)}`,
      pickW(R, `1 : ${ig(rf)}`, [k * 1000, k * 10000, k * 1000000, k * 100].map(x => `1 : ${ig(x)}`)),
      ['In a numerical scale both sides must be in the same unit, so change km into cm', `1 km = 1000 m = 1,00,000 cm`, `${k} km = ${k} × 1,00,000 = ${ig(rf)} cm, so 1 : ${ig(rf)}`]);
    if (t === 'n2w') return opt4(R, `What is the metric verbal scale of the numerical scale 1 : ${ig(rf)}?`, `1 cm = ${k} km`,
      pickW(R, `1 cm = ${k} km`, [`1 cm = ${ig(k * 100)} km`, `1 cm = ${ig(k * 10)} km`, `1 cm = ${ig(k * 1000)} m`, `1 m = ${k} km`]),
      [`1 cm on the map = ${ig(rf)} cm on the ground`, `To change cm into km, divide by 1,00,000: ${ig(rf)} ÷ 1,00,000 = ${k}`, `So 1 cm = ${k} km`]);
    const c = R.pick([2, 3, 4, 5, 6, 7, 8, 2.5, 3.5]), g = nf(c * k);
    if (t === 'dist') return opt4(R, `The scale of a map is 1 cm = ${k} km. The distance between two cities on the map is ${c} cm. What is the actual distance on the ground?`, `${g} km`,
      pickW(R, `${g} km`, [nf(c * k * 10), nf(c + k), nf(k / c), nf(c * k / 10)].map(x => `${x} km`)),
      [`Every 1 cm = ${k} km, so ${c} cm = ${c} × ${k}`, `= ${g} km`]);
    if (t === 'map') return opt4(R, `The scale of a map is 1 cm = ${k} km. How many cm long will a distance of ${g} km be on this map?`, `${c} cm`,
      pickW(R, `${c} cm`, [nf(c * k), nf(c * 10), nf(k / c * 10) , nf(c / 10)].map(x => `${x} cm`)),
      [`Distance on the map = distance on the ground ÷ scale`, `${g} ÷ ${k} = ${c} cm`]);
    const s = R.shuffle([10000, 50000, 250000, 1000000, 5000]).slice(0, 4), b = Math.min(...s);
    return opt4(R, 'Which of these numerical scales is the largest scale (showing the most details)?', `1 : ${ig(b)}`, s.filter(x => x !== b).map(x => `1 : ${ig(x)}`),
      ['Small right-hand number = a small part of the ground looks large on the map', `The smallest right-hand number is ${ig(b)}, so 1 : ${ig(b)} is the largest scale`]);
  } });
  en('n8x_pie', { teach: {
    idea: 'In a pie chart the full circle = 360° = 100 %, so 1 % = 3.6°; angle = percentage × 3.6.',
    easy: '25 % = a quarter circle = 90°, 50 % = half = 180°, 10 % = 36°. Add these to find the others.',
    trap: 'Do not multiply by 3 or 36 in place of 3.6; for the reverse (angle → per cent) divide by 3.6.',
    tip: 'All the angles must add up to 360° and all the percentages to 100 %. Check it at the end.' }, gen: R => {
    const N = { 'शेती': 'Agriculture', 'वनक्षेत्र': 'Forest area', 'निवासी क्षेत्र': 'Residential area', 'पडीक जमीन': 'Fallow land', 'गायरान': 'Pasture land', 'मनोरंजन क्षेत्र': 'Recreational area' };
    const pc = R.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60]), use = N[pc > 30 ? 'शेती' : R.pick(['शेती', 'वनक्षेत्र', 'निवासी क्षेत्र', 'पडीक जमीन', 'गायरान', 'मनोरंजन क्षेत्र'])], ang = nf(pc * 3.6), t = R.pick(['a', 'a', 'p', 'area']);
    if (t === 'a') return opt4(R, `${use} is ${pc} % of the land use of a village. What angle will show this part in a pie chart?`, `${ang}°`,
      pickW(R, `${ang}°`, [pc * 3, pc * 36, nf(360 / pc), pc * 4, nf(pc * 1.8)].map(x => `${x}°`)),
      ['Full circle 360° = 100 %, so 1 % = 360 ÷ 100 = 3.6°', `${pc} × 3.6 = ${ang}°`]);
    if (t === 'p') return opt4(R, `In a pie chart of land use, the angle for "${use}" is ${ang}°. What per cent of the total area is this?`, `${pc} %`,
      pickW(R, `${pc} %`, [nf(pc * 3.6 / 3), nf(pc * 2), nf(100 - pc), nf(pc / 2), nf(pc + 10)].map(x => `${x} %`)),
      ['Per cent = angle ÷ 3.6 (because 1 % = 3.6°)', `${ang} ÷ 3.6 = ${pc} %`]);
    const tot = R.pick([200, 400, 500, 800, 1000, 1200]), part = tot * pc / 100;
    return opt4(R, `The total area of a village is ${ig(tot)} hectares. "${use}" is ${pc} % of it. How many hectares is that?`, `${nf(part)} hectares`,
      pickW(R, `${nf(part)} hectares`, [nf(tot - part), nf(part * 10), nf(tot / pc), nf(pc * 3.6)].map(x => `${x} hectares`)),
      [`${pc} % means ${pc} out of 100`, `${ig(tot)} × ${pc} ÷ 100 = ${nf(part)} hectares`]);
  } });
  en('n8x_tide', { teach: {
    idea: 'Three-fourths of the tithi (× 3/4) gives the time of full high tide (afternoon and before dawn). Full low tide comes about 6 hours later. Two high tides are about 12 hours 25 minutes apart.',
    easy: 'Chaturthi → 4 × 3/4 = high tide at 3, low tide at 9. Ashtami → high tide at 6.',
    trap: 'Three-fourths means × 3/4 (= × 0.75), not half; low tide is about 6 hours after high tide, not 12 hours.',
    tip: 'This time is approximate. It changes a little with the place and the shape of the coast.' }, gen: R => {
    const N = { 2: 'Dwitiya', 4: 'Chaturthi', 6: 'Shashthi', 8: 'Ashtami', 10: 'Dashami', 12: 'Dwadashi' };
    const T = [[2, 'द्वितीया'], [4, 'चतुर्थी'], [6, 'षष्ठी'], [8, 'अष्टमी'], [10, 'दशमी'], [12, 'द्वादशी']], n = R.pick(T)[0], nm = N[n], h = n * 0.75, t = R.pick(['hi', 'hi', 'lo', 'next']);
    const h12 = x => hm(x > 12 ? x - 12 : x), lo = h + 6;
    if (t === 'hi') return opt4(R, `Use the tithi trick: at about what time is the full high tide on ${nm} (day ${n})?`, `At ${hm(h)}`,
      pickW(R, `At ${hm(h)}`, [h12(n / 2), h12(n), h12(lo), h12(n * 1.5)].map(x => `At ${x}`)),
      ['Time of full high tide = tithi × 3/4 (three-fourths)', `${n} × 3/4 = ${nf(h)} hours = ${hm(h)}`, `So full high tide is at ${hm(h)} in the afternoon and before dawn`]);
    if (t === 'lo') return opt4(R, `At about what time is the full low tide on ${nm}?`, `At ${h12(lo)}`,
      pickW(R, `At ${h12(lo)}`, [hm(h), h12(h + 3), h12(n / 2 + 6), h12(h + 4)].map(x => `At ${x}`)),
      [`First the high tide: ${n} × 3/4 = ${hm(h)}`, 'Low tide comes about 6 hours after high tide', `${hm(h)} + 6 = ${h12(lo)}`]);
    const s = R.pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]), sm = R.pick([0, 10, 20, 30]);
    const clk = mm => { const x = s * 60 + sm + mm; return `${Math.floor(x / 60) % 12 || 12}:${String(x % 60).padStart(2, '0')}`; };
    return opt4(R, `At a coast the high tide came at ${clk(0)} in the morning. At about what time will the next high tide come? (12-hour clock)`, `At ${clk(745)}`,
      pickW(R, `At ${clk(745)}`, [clk(720), clk(372), clk(770), clk(755)].map(x => `At ${x}`)),
      ['Two high tides are about 12 hours 25 minutes apart', `${clk(0)} + 12 hours = ${clk(720)}; + 25 minutes = ${clk(745)}`]);
  } });

})(typeof window !== 'undefined' ? window : globalThis);
