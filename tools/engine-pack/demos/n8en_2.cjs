// 8वी NMMS in English, group 2: teaching demos of the own kinds (English of the demos in n8_sci_geo.cjs)
const { step, saveAll } = require('./lib.cjs'), S = (h, x) => ({ h, ...x });
const W = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const T = (x, y, t, o = '') => `<text x="${x}" y="${y}" font-size="14" text-anchor="middle" fill="currentColor" ${o}>${t}</text>`;
const thermo = W(330, 110, [['°C', 0, 100], ['°F', 32, 212], ['K', 273, 373]].map(([u, lo, hi], i) => { const x = 60 + i * 105; return `<rect x="${x - 10}" y="14" width="20" height="72" rx="9" fill="none" stroke="currentColor" stroke-width="2"/>` + T(x, 104, u) + T(x + 36, 22, hi, 'font-size="12"') + T(x + 36, 86, lo, 'font-size="12"'); }).join('') + T(165, 54, '0 to 100 = 32 to 212 = 273 to 373', 'font-size="12" fill="#e8590c"'));
saveAll('en', [
step('n8x_temp', 'Difference in temperature', 'A difference of 5 degrees in C = 9 degrees in F', { title: 'Changing a difference',
  q: 'A difference of 10 degrees in the Celsius scale is how much in the Fahrenheit scale?', opts: { A: '50°', B: '18°', C: '42°', D: '10°' },
  steps: [S('Step 1: only the difference', { svg: thermo, board: ['Difference of 100 degrees C = 180 degrees F', 'So 1 degree C = 1.8 degrees F'] }), S('Step 2: multiply', { board: ['10 × 1.8 = 18°'], again: 'Do not add 32 to a difference; add 32 only when you change a temperature reading.' })],
  answer: 'So the correct answer is B, 18°.', trap: '50° means 32 was added; do not use 32 for a difference.', tip: 'At −40 the C and F numbers are the same.' }),
step('n8x_heat', 'Heat = mass × specific heat × rise in temperature', 'For water, 1 cal per g per °C', { title: 'How much will the temperature rise',
  q: '1000 cal of heat is given to 250 g of water. By how many degrees will its temperature rise?', opts: { A: '4 °C', B: '250 °C', C: '40 °C', D: '0.25 °C' },
  steps: [S('Step 1: formula', { board: ['Q = m × c × rise in temperature', 'For water c = 1'] }), S('Step 2: rise in temperature', { board: ['1000 = 250 × 1 × rise', 'Rise = 1000 ÷ 250 = 4 °C'] })],
  answer: 'So the correct answer is A, 4 °C.', trap: '0.25 means the division was done upside down (250 ÷ 1000).' }),
step('n8x_expand', 'Increase in length by expansion', 'Increase = original length × coefficient × rise in temperature', { title: 'How much longer',
  q: 'The temperature of a rod 2 m long is raised by 50 °C. The coefficient of expansion is 0.00001 per °C. By how many millimetres will its length increase?', opts: { A: '1 mm', B: '0.1 mm', C: '10 mm', D: '100 mm' },
  steps: [S('Step 1: multiply', { board: ['Increase = 2 × 0.00001 × 50', '= 0.001 m'] }), S('Step 2: change the unit', { board: ['0.001 m = 1 mm'], again: '1 metre = 1000 millimetres, so multiply by 1000.' })],
  answer: 'So the correct answer is A, 1 mm.', trap: 'If you leave the answer in metres you see 0.001; the question asks for millimetres.' }),
step('n8x_sound', 'Frequency = vibrations ÷ time', 'Hz means vibrations in every second', { title: 'Frequency',
  q: 'A tuning fork vibrates 2048 times in 4 seconds. What is its frequency?', opts: { A: '8192 Hz', B: '512 Hz', C: '2048 Hz', D: '256 Hz' },
  steps: [S('Step 1: in one second', { board: ['2048 ÷ 4 = 512 Hz'] })],
  answer: 'So the correct answer is B, 512 Hz.', trap: '2048 is the total number of vibrations, for 4 seconds.', tip: 'Speed = frequency × wavelength. Given any two, you can find the third.' }),
]);
