// 8वी NMMS in English, group 6 (बुद्धिमत्ता): teaching demos of the own kinds (English of the demos in n8_mat.cjs)
const { step, saveAll } = require('./lib.cjs');
const S = (h, x) => ({ h, ...x });
const W = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const T = (x, y, t, o = '') => `<text x="${x}" y="${y}" font-size="14" text-anchor="middle" fill="currentColor" ${o}>${t}</text>`;
const OR = 'fill="#e8590c" font-weight="700"';
const hex = (names) => { const P = [0, 1, 2, 3, 4, 5].map(i => [150 + 85 * Math.cos(Math.PI / 2 + i * Math.PI / 3), 105 - 85 * Math.sin(Math.PI / 2 + i * Math.PI / 3)]);
  return W(300, 215, `<polygon points="${P.map(p => p.map(v => Math.round(v)).join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="2"/>` + P.map((p, i) => `<circle cx="${Math.round(p[0])}" cy="${Math.round(p[1])}" r="5" fill="#1c7ed6"/>` + T(Math.round(p[0]), Math.round(p[1]) + (p[1] < 105 ? -10 : 22), names[i], 'font-size="13"')).join('') + T(150, 110, 'table', 'font-size="12"')); };
const pyr = W(300, 130, [['9'], ['8', '7'], ['6', '5', '4'], ['3', '2', '1', '0']].map((row, r) => row.map((v, i) => T(150 + (i - (row.length - 1) / 2) * 44, 24 + r * 30, v, r === 1 || (r === 2 && i < 2) ? OR : '')).join('')).join(''));
const cube = (n) => { const a = 26, ox = 150, oy = 20, cx = a * 0.866, cy = a / 2, P = (i, j, k) => [ox + (i - j) * cx, oy + (i + j) * cy + k * a];
  const poly = (pts, f) => `<polygon points="${pts.map(p => p.map(v => Math.round(v)).join(',')).join(' ')}" fill="${f}" stroke="currentColor" stroke-width="1"/>`; let s = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += poly([P(i, j, 0), P(i + 1, j, 0), P(i + 1, j + 1, 0), P(i, j + 1, 0)], '#fde047');
  for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) s += poly([P(i, n, k), P(i + 1, n, k), P(i + 1, n, k + 1), P(i, n, k + 1)], '#fca5a5');
  for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) s += poly([P(n, j, k), P(n, j + 1, k), P(n, j + 1, k + 1), P(n, j, k + 1)], '#93c5fd');
  return W(300, 260, s); };


saveAll('en', [
step('n8q_oddNum', 'The odd number', 'Test the property of each number: prime, square, cube, divisible', { title: 'Which does not fit the group',
  q: 'Find the odd number: 27, 64, 125, 144', opts: { A: '27', B: '64', C: '125', D: '144' },
  steps: [S('Step 1: know each number', { board: ['27 = 3³, 64 = 4³, 125 = 5³', '144 = 12², but it is not a cube'] }), S('Step 2: choose', { board: ['The other three are perfect cubes', 'So 144 is different'], again: '64 is also a square (8²). But the property that three numbers share is being a cube.' })],
  answer: 'So the correct answer is D, 144.', trap: 'Do not think 64 is different because it is a square. Find the rule that three numbers share.' }),
step('n8q_code4', 'Four codes of one word', 'Find the rule of each code from the first two or three letters', { title: 'Which code',
  q: 'The word PEN in four codes: (1) QFO (2) NEP (3) KVM (4) RGP. In which code is BAT = CBU?', opts: { A: '(1)', B: '(2)', C: '(3)', D: '(4)' },
  steps: [S('Step 1: find the rules', { board: ['(1) P→Q, E→F, N→O : each letter +1', '(2) reverse order', '(3) opposite letters (A↔Z)', '(4) each letter +2'] }),
    S('Step 2: check', { board: ['B→C, A→B, T→U : +1', 'So it is code (1)'] })],
  answer: 'So the correct answer is A, code (1).', trap: 'Do not stop when only the first letter matches. Check all the letters.' }),
step('n8q_codeTab', 'Words in one column, digits in the other (order changed)', 'Letters common to two words = digits common to two codes', { title: 'The digit of a letter',
  q: 'SUN = 231, NUT = 432, SIT = 451 (the digits are not in the order of the letters). What is the digit of T?', opts: { A: '2', B: '3', C: '4', D: '5' },
  steps: [S('Step 1: SUN and NUT', { board: ['Common letters U, N', 'Common digits 2, 3', 'So the digit left in NUT is 4 = T'] }),
    S('Step 2: check', { board: ['SIT has T and its code has 4 ✓'], again: 'When one word gives you the digit, check it in another word.' })],
  answer: 'So the correct answer is C, 4.', trap: 'T is the last letter of NUT, but do not take the last digit 2. The order is changed.' }),
step('n8q_bracket', 'The number in brackets', 'One rule on the two outer numbers gives the number in brackets', { title: 'What is in the brackets',
  q: '30 (8) 14   25 (6) 13   40 (?) 18', opts: { A: '9', B: '11', C: '22', D: '29' },
  steps: [S('Step 1: the first two groups', { board: ['(30 − 14) ÷ 2 = 8 ✓', '(25 − 13) ÷ 2 = 6 ✓'] }), S('Step 2: the third', { board: ['(40 − 18) ÷ 2 = 11'] })],
  answer: 'So the correct answer is B, 11.', trap: 'Do not test the rule on the first group only. It must fit the second group too.' }),
step('n8q_letArith', 'Letters for digits: a product', 'BBB = B × 111 = B × 3 × 37', { title: 'Find D',
  q: 'Each letter is a different digit. If AP × DP = BBB, then D = ?', opts: { A: '1', B: '2', C: '4', D: '9' },
  steps: [S('Step 1: factors of BBB', { board: ['BBB = B × 111 = B × 3 × 37', 'So one number is 37, and P = 7'] }),
    S('Step 2: the other number', { board: ['It also ends in 7: 17, 27, 47 and so on', '37 × 27 = 999 → B = 9 ✓', '37 × 17 = 629 (not three equal digits)'] }),
    S('Step 3: answer', { board: ['The numbers are 27 and 37, so D is 2 or 3', 'Only 2 is in the options: D = 2, A = 3, B = 9'] })],
  answer: 'So the correct answer is B, 2.', trap: 'A and D cannot both be 3. The digit of each letter is different.' }),
step('n8q_hex', 'Sitting around a hexagonal table', 'First place the sure facts, then fill the rest', { title: 'Who is opposite',
  q: 'A, B, C, D, E, F sit around a hexagonal table facing the centre. B is to the right of A, C is to the right of B, D is opposite A, E is to the right of D. Who is opposite F?', opts: { A: 'B', B: 'C', C: 'E', D: 'D' },
  steps: [S('Step 1: A, B, C', { svg: hex(['A', 'B', 'C', 'D', 'E', 'F']), board: ['Facing the centre, right = the next place anticlockwise', 'After A come B, C, D (opposite A), E, F'] }), S('Step 2: opposite places', { board: ['In a hexagon 3 places ahead = opposite', '3 ahead of F: A, B, C → C'] })],
  answer: 'So the correct answer is B, C.', trap: 'When they face the centre, right and left feel reversed. Decide only after drawing the figure.' }),
step('n8q_table', 'Puzzle with a table of facts', 'Make a table of names × subjects and fill ✓ or ✗', { title: 'Table',
  q: 'Among Ravi, Seema and Ajay: Ravi and Seema passed in Mathematics. Ajay passed only in Science. Ravi passed in Science too, but Seema failed in Science. Who passed in both subjects?', opts: { A: 'Ravi', B: 'Seema', C: 'Ajay', D: 'No one' },
  steps: [S('Step 1: table', { board: ['Ravi: Mathematics ✓, Science ✓', 'Seema: Mathematics ✓, Science ✗', 'Ajay: Mathematics ✗, Science ✓'] }), S('Step 2: read the rows', { board: ['Only the row of Ravi has ✓ in both columns', 'So it is Ravi'] })],
  answer: 'So the correct answer is A, Ravi.', trap: 'The word "only" is important in the sentence: Ajay did not pass in Mathematics.' }),
step('n8q_pyr', 'Number pyramid', 'Move the same shape to another place in the figure', { title: 'The same shape',
  q: 'A pyramid has 9 at the top, then 8 7, then 6 5 4, and 3 2 1 0 in the fourth row. If 87 : 65, then 65 : ?', opts: { A: '32', B: '21', C: '54', D: '43' },
  steps: [S('Step 1: see the shape', { svg: pyr, board: ['87 is row 2; 65 is the first two of the next row', 'So: one row down, from the left'] }), S('Step 2: do the same again', { board: ['From 65 go one row down, take two from the left: 3 2'] })],
  answer: 'So the correct answer is A, 32.', trap: '54 is a move along the same row. Here the shape moves one row down.' }),
step('n8q_cube3', 'Cube painted in three colours', 'n × n × n cube: 3 faces = 8, 2 faces = 12(n−2), 1 face = 6(n−2)², 0 = (n−2)³', { title: 'Painted small cubes',
  q: 'A 4 × 4 × 4 cube is painted on all sides and cut into 1 × 1 × 1 cubes. How many cubes have exactly two painted faces?', opts: { A: '8', B: '24', C: '12', D: '36' },
  steps: [S('Step 1: edges', { svg: cube(4), board: ['Cubes with two painted faces are on the edges (not the corners)', 'On one edge: 4 − 2 = 2'] }), S('Step 2: 12 edges', { board: ['12 × 2 = 24'] })],
  answer: 'So the correct answer is B, 24.', trap: '8 is the number of corners. They have three painted faces.', tip: 'If opposite faces have the same colour, no small cube has two painted faces of the same colour.' }),
]);
