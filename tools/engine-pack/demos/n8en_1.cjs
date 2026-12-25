// 8वी NMMS in English, group 1: teaching demos of the own kinds (English of the demos in n8_sci_geo.cjs)
const { step, saveAll } = require('./lib.cjs'), S = (h, x) => ({ h, ...x });
saveAll('en', [
step('n8x_press', 'Float or sink, from the density', 'An object less dense than water floats', { title: 'Float or sink',
  q: 'An object has a mass of 60 g and a volume of 80 cm³. The density of water is 1 g/cm³. Will it float or sink in water?', opts: { A: 'It will sink', B: 'It will float', C: 'It will stand at the bottom', D: 'It cannot be told' },
  steps: [S('Step 1: density', { board: ['Density = mass ÷ volume', '60 ÷ 80 = 0.75 g/cm³'] }),
    S('Step 2: compare', { board: ['0.75 is less than 1', 'So the object floats'], again: 'An object of lower density than water stays up. A denser one sinks.' })],
  answer: 'So the correct answer is B, it will float.', trap: 'The mass 60 looks big, but do not say it will sink. Look at the density.' }),
step('n8x_elec', 'Electric current = charge ÷ time', 'I = Q ÷ t', { title: 'Find the amperes',
  q: 'A charge of 50 coulomb flows through a wire in 10 seconds. What is the electric current?', opts: { A: '500 A', B: '0.2 A', C: '5 A', D: '60 A' },
  steps: [S('Step 1: formula', { board: ['I = Q ÷ t'] }), S('Step 2: put the values', { board: ['50 ÷ 10 = 5 A'], again: '1 ampere means a charge of 1 coulomb every second.' })],
  answer: 'So the correct answer is C, 5 A.', trap: '500 comes from multiplying. Current is the charge per second, so we divide.', tip: 'Potential difference of cells in series: add them, as in 5 cells × 1.5 V = 7.5 V.' }),
step('n8x_atom', 'Neutrons and valency', 'Neutrons = atomic mass number − atomic number', { title: 'Find the neutrons',
  q: 'The atomic number of sodium is 11 and its atomic mass number is 23. How many neutrons are in the nucleus?', opts: { A: '11', B: '23', C: '12', D: '34' },
  steps: [S('Step 1: remember', { board: ['Atomic number = protons = 11', 'Mass number = protons + neutrons = 23'] }), S('Step 2: subtract', { board: ['Neutrons = 23 − 11 = 12'] })],
  answer: 'So the correct answer is C, 12.', trap: '11 is the number of protons (and electrons), not of neutrons.', tip: 'Valency: with 1, 2 or 3 electrons in the last shell, the valency is the same number. With 5, 6 or 7, subtract from 8.' }),
step('n8x_gold', 'Percentage purity from the carat', 'Purity = carat ÷ 24 × 100', { title: 'How many per cent pure',
  q: 'What is the percentage purity of 18 carat gold?', opts: { A: '18%', B: '50%', C: '90%', D: '75%' },
  steps: [S('Step 1: the part', { board: ['18 ÷ 24 = 3 ÷ 4'] }), S('Step 2: per cent', { board: ['3 ÷ 4 × 100 = 75%'] })],
  answer: 'So the correct answer is D, 75%.', trap: '18% takes the carat itself as per cent. Carat is counted out of 24.' }),
]);
