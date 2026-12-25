// schNmmsEn3.js — 8वी NMMS in English, group 3 (विज्ञान 16-19 + 7वी): the English of the own calculation kinds of schNmms.js.
// Kinds: n8x_reflect
// Each kind: copy its gen from schNmms.js, change ONLY the words. Same R calls in the same order, same numbers, same wrong options
// (so the semi child sees the same question in both languages). Check: node "E:/NMMS PAPERS/notes_src/_tools/engate.cjs" --kinds <key>…
(function (root) {
  'use strict';
  const S = root.SCH, K = S && S.N8K; if (!K) return;
  const { opt4, nf, pickW, EL, conf, valOf, ig, hm, SFNT, r1, svg, tx, INK, ln, dot, withFig, gcd, fr, sg, lin, FG, PAR, ACUTE, AZ, CODE4, OPT, en } = K;

  en('n8x_reflect', { teach: {
    idea: 'All angles are measured from the normal (perpendicular to the mirror), and angle of incidence = angle of reflection.',
    easy: 'Angle with the mirror given → subtract it from 90. Angle between the two rays given → take half. Angle of incidence given → angle between the two rays = double.',
    trap: 'The angle between the mirror and the ray is not the angle of incidence — it must be subtracted from 90.',
    tip: 'First draw the figure in your mind: mirror flat, normal upright. Then decide which angle is given.' }, gen: R => {
    const t = R.pick(['mirror', 'between', 'i2r', 'r2mirror']), a = R.pick([20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70]);
    if (t === 'mirror') return opt4(R, `The angle between a plane mirror and the incident ray is ${a}°. What is the angle of reflection?`, `${90 - a}°`, pickW(R, `${90 - a}°`, [`${a}°`, `${2 * a}°`, `${180 - a}°`, `${90 + a}°`]),
      ['The normal makes 90° with the mirror', `Angle of incidence = 90° − ${a}° = ${90 - a}°`, `By the law of reflection, angle of reflection = angle of incidence = ${90 - a}°`]);
    if (t === 'between') { const b = 2 * a > 170 ? 80 : 2 * a;
      return opt4(R, `The angle between the incident ray and the reflected ray is ${b}°. What is the angle of incidence?`, `${b / 2}°`, pickW(R, `${b / 2}°`, [`${b}°`, `${90 - b / 2}°`, `${2 * b}°`, `${180 - b}°`]),
        ['Angle between the two rays = angle of incidence + angle of reflection', 'Both are equal, so 2 × angle of incidence = the given angle', `Angle of incidence = ${b} ÷ 2 = ${b / 2}°`]); }
    if (t === 'i2r') return opt4(R, `If the angle of incidence is ${a}°, what is the angle between the incident ray and the reflected ray?`, `${2 * a}°`, pickW(R, `${2 * a}°`, [`${a}°`, `${90 - a}°`, `${180 - 2 * a}°`, `${90 + a}°`]),
      [`Angle of reflection = angle of incidence = ${a}°`, `Angle between the two rays = ${a}° + ${a}° = ${2 * a}°`]);
    return opt4(R, `A light ray has an angle of incidence of ${a}°. After reflection, what angle will it make with the mirror?`, `${90 - a}°`, pickW(R, `${90 - a}°`, [`${a}°`, `${2 * a}°`, `${180 - a}°`, `${90 + a}°`]),
      [`Angle of reflection = ${a}° (from the normal)`, `The mirror makes 90° with the normal, so the angle with the mirror = 90° − ${a}° = ${90 - a}°`]);
  } });

})(typeof window !== 'undefined' ? window : globalThis);
