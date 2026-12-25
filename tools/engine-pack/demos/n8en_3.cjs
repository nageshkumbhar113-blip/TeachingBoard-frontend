// 8वी NMMS in English, group 3: teaching demos of the own kinds (English of the demos in n8_sci_geo.cjs)
const { step, saveAll } = require('./lib.cjs'), S = (h, x) => ({ h, ...x });
const T = (x, y, t, o = '') => `<text x="${x}" y="${y}" text-anchor="middle" fill="currentColor" ${o}>${t}</text>`;
const L = (x1, y1, x2, y2, o) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${o}/>`;
const mirror = i => { const a = i * Math.PI / 180, len = 90, dx = len * Math.sin(a), y = 120 - len * Math.cos(a);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 150" width="320" height="150">` + L(40, 120, 280, 120, 'stroke="currentColor" stroke-width="4"') + L(160, 120, 160, 20, 'stroke="#868e96" stroke-width="1.5" stroke-dasharray="5 4"')
    + L(160 - dx, y, 160, 120, 'stroke="#1c7ed6" stroke-width="2.5"') + L(160, 120, 160 + dx, y, 'stroke="#e8590c" stroke-width="2.5"')
    + `<text x="154" y="58" font-size="13" text-anchor="end" fill="#1c7ed6">i = ${i}°</text><text x="166" y="58" font-size="13" fill="#e8590c">r = ${i}°</text>` + T(160, 16, 'normal', 'font-size="12"') + T(160, 142, 'mirror', 'font-size="12"') + '</svg>'; };
saveAll('en', [
step('n8x_reflect', 'Angle between the incident and reflected rays', 'Angle between the two rays = i + r = 2i', { title: 'Angle between the rays',
  q: 'If the angle of incidence is 35°, what is the angle between the incident ray and the reflected ray?', opts: { A: '35°', B: '55°', C: '70°', D: '110°' },
  steps: [S('Step 1: the figure', { svg: mirror(35), board: ['i = 35°, r = 35°'] }), S('Step 2: add', { board: ['35 + 35 = 70°'] })],
  answer: 'So the correct answer is C, 70°.', trap: '55° is the angle with the mirror (90 − 35).' }),
]);
