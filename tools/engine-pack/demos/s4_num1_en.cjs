const { placeChart, abacus, pairs, step, insert } = require('./lib.cjs');
const H6 = ['Lakh', 'T-Th', 'Th', 'H', 'T', 'U'], H5 = H6.slice(1);
const S = [
step('words', 'Type 1: Number names into figures', 'Split into lakh, thousand and the rest', { title: 'Write the number in figures',
  q: 'How will you write "six lakh seven thousand six hundred twenty-eight" in figures?', opts: { A: '67,628', B: '6,70,628', C: '6,07,628', D: '6,07,682' },
  think: 'First think: how many lakhs, how many thousands, and what is left?',
  steps: [
    { h: 'Step 1: Split the number into three parts', say: ['While reading, break the number into lakhs, thousands and the rest.'], board: ['six lakh = 6 lakh', 'seven thousand = 7 thousand', 'six hundred twenty-eight = 628'],
      again: 'Like counting money: big notes first, then small ones. Lakhs first, then thousands, then the rest.' },
    { h: 'Step 2: Write it in the place-value chart', svg: placeChart(H6, ['6', '0', '7', '6', '2', '8'], [1]), say: ['6 in the lakh place. Thousands have two places, ten thousands and thousands. Seven thousand has nothing in the ten thousands place, so write 0 there and 7 in the thousands place. Then 6, 2, 8.'],
      again: 'Each place holds one digit. Never leave a place empty, write 0 there. Otherwise the number becomes smaller.' },
    { h: 'Step 3: Put the commas', board: ['6 lakh, 07 thousand, 628', '= 6,07,628'], say: ['From the right, first three digits, then two by two. 6,07,628.'] } ],
  answer: 'So the right answer is C, 6,07,628.', trap: 'If you forget the 0 of the ten thousands place, you get 67,628, option A. Swapping the last two digits gives option D.', tip: 'Lakhs and thousands have two places each. Fill an empty place with 0.' }),
step('numWords', 'Type 2: Figures into words (cheque)', 'Split at the comma, read each part', { title: 'Amount in words on a cheque',
  q: 'Yash gave a cheque of Rs. 69,794. How should the amount be written in words?', opts: { A: 'Sixty-nine thousand seven hundred ninety-four', B: 'Fifty-nine thousand seven hundred ninety-four', C: 'Sixty-nine thousand ninety-four', D: 'Six thousand nine hundred seventy-nine' },
  steps: [
    { h: 'Step 1: Split at the comma', board: ['69,794', '69 thousand and 794'], say: ['Left of the comma, 69 thousand. Right of the comma, 794.'] },
    { h: 'Step 2: Each part in words', board: ['69 = sixty-nine', '794 = seven hundred ninety-four'],
      again: 'Read the left part as a normal number and add the word thousand. Then read the last three digits as hundreds, tens and units.' },
    { h: 'Step 3: Join them', board: ['sixty-nine thousand seven hundred ninety-four'] } ],
  answer: 'So the right answer is A.', trap: 'Fifty-nine is 59. Leaving out seven hundred gives option C.', tip: 'Split at the comma first, then read each part.' }),
step('roman', 'Type 3: Roman numerals', 'A smaller letter before a bigger one is subtracted', { title: 'Write in Roman numerals',
  q: 'How will you write 24 in Roman numerals?', opts: { A: 'XXVI', B: 'XXIV', C: 'XIVX', D: 'XXIIII' },
  steps: [
    { h: 'Step 1: Values of the letters', svg: pairs([['I', '1'], ['V', '5'], ['X', '10'], ['L', '50'], ['C', '100']]), say: ['I is 1, V is 5, X is 10, L is 50, C is 100.'] },
    { h: 'Step 2: Break the number', board: ['24 = 20 + 4', '20 = X X', '4 = I V'], say: ['A smaller letter before a bigger one is subtracted. So 4 is I V, one less than 5.'],
      again: 'The same letter is never written four times. So 4 is not I I I I, it is 1 before 5, I V.' },
    { h: 'Step 3: Join', board: ['24 = XXIV'] } ],
  answer: 'So the right answer is B, XXIV.', trap: 'XXVI is 26, because I after V is added. Four I together is wrong.' }),
step('place', 'Type 4: Place value', 'Which place is the digit in?', { title: 'Place value',
  q: 'What is the place value of 3 in 7,42,936?', opts: { A: '30', B: '3', C: '300', D: '3,000' },
  steps: [
    { h: 'Step 1: Put it in the chart', svg: placeChart(H6, ['7', '4', '2', '9', '3', '6'], [4]), say: ['3 is in the tens place.'] },
    { h: 'Step 2: Multiply by the value of the place', board: ['place value = digit × value of the place', '= 3 × 10', '= 30'],
      again: '3 tens means three ten-rupee notes, 30 rupees in all. So the place value is 30.' } ],
  answer: 'So the right answer is A, 30.', trap: '3 is the face value, not the place value. Option B is the trap.', tip: 'Place value is the digit times the value of its place. Face value is the digit itself.' }),
step('expandMix', 'Type 5: Expanded form in jumbled order', 'Each part goes to its own place', { title: 'Jumbled expanded form',
  q: 'Suraj wrote "4 units + 1 ten thousand + 2 hundreds + 5 thousands" as 1524. What is the difference between the right number and his number?', opts: { A: '13,680', B: '13,860', C: '15,204', D: '1,524' },
  steps: [
    { h: 'Step 1: Each part in its place', svg: placeChart(H5, ['1', '5', '2', '0', '4'], [3]), say: ['1 in ten thousands, 5 in thousands, 2 in hundreds, nothing in tens so 0, and 4 in units.'],
      again: 'In whatever order the parts come, each has its fixed place. Suraj wrote the digits in the given order and forgot the 0 of the tens.' },
    { h: 'Step 2: The right number', board: ['right number = 15,204'] },
    { h: 'Step 3: Difference', board: ['15,204 − 1,524', '= 13,680'] } ],
  answer: 'So the right answer is A, 13,680.', trap: 'The right number, 15,204, is not the answer. The question asks for the difference.' }),
step('numErr', 'Type 6: A mistake while writing a number', 'Right number minus the wrong one', { title: 'Wrong writing and the difference',
  q: 'While writing "eight lakh five" in figures, Pranav wrote 80,005 by mistake. By how much was his answer wrong?', opts: { A: '72,000', B: '7,20,000', C: '8,00,000', D: '7,99,995' },
  steps: [
    { h: 'Step 1: The right number', svg: placeChart(H6, ['8', '0', '0', '0', '0', '5'], [1, 2, 3, 4]), board: ['8,00,005'], say: ['Eight lakh five: 8 in the lakh place and 5 in units. All the places between are 0.'],
      again: 'After the lakh place there are five places. In eight lakh five, the four middle places are empty, so four zeros.' },
    { h: 'Step 2: Difference', board: ['8,00,005 − 80,005', '= 7,20,000'], say: ['Both end in 5, so the difference is just 8 lakh minus 80 thousand.'] } ],
  answer: 'So the right answer is B, 7,20,000.' }),
step('regroup', 'Type 7: Hundreds, tens and units together', 'Find the value of each, then add', { title: 'A number in mixed units',
  q: 'What number is 23 hundreds + 15 tens + 8 units?', opts: { A: '23,158', B: '2,458', C: '2,358', D: '3,858' },
  steps: [
    { h: 'Step 1: Value of each', board: ['23 hundreds = 23 × 100 = 2,300', '15 tens = 15 × 10 = 150', '8 units = 8'],
      again: '23 hundred-rupee notes are 2,300 rupees. 15 ten-rupee notes are 150 rupees. And 8 rupees in coins.' },
    { h: 'Step 2: Add', board: ['2,300 + 150 + 8', '= 2,458'] } ],
  answer: 'So the right answer is B, 2,458.', trap: 'Writing 23, 15, 8 side by side gives 23,158, option A. 15 tens do not fit in the tens place; they make 1 hundred and 5 tens.', tip: 'If asked the other way, like 27,100 units make how many hundreds, divide by 100: 271.' }),
step('placeOps', 'Type 8: Two place values of the same digit', 'Count the places between them', { title: 'How many times',
  q: 'In 12,454, the place value of the left 4 is how many times the place value of the right 4?', opts: { A: '10', B: '4', C: '1,000', D: '100' },
  steps: [
    { h: 'Step 1: Where are the two 4s', svg: placeChart(H5, ['1', '2', '4', '5', '4'], [2, 4]), board: ['left 4: hundreds, 400', 'right 4: units, 4'] },
    { h: 'Step 2: Divide', board: ['400 ÷ 4 = 100'], say: ['Quick way: the two 4s are two places apart. So 1 followed by two zeros, 100 times.'],
      again: 'Each place to the left is ten times bigger. Units to tens, ten times. Tens to hundreds, ten times again. So 10 times 10, 100.' } ],
  answer: 'So the right answer is D, 100.', trap: 'Two places apart does not mean 10. Each place is ten times, so two places make 100.' }),
step('placeFig', 'Type 9: The abacus', 'Count the beads; an empty rod is 0', { title: 'The number on an abacus',
  q: 'Which number is shown on the abacus? (thousands 9 beads, hundreds 2, tens 9, units none)', opts: { A: '9,209', B: '9,290', C: '2,909', D: '929' },
  steps: [
    { h: 'Step 1: Count the beads on each rod', svg: abacus(['Th', 'H', 'T', 'U'], [9, 2, 9, 0]), say: ['9 beads on thousands, 2 on hundreds, 9 on tens, and the units rod is empty.'],
      again: 'Each rod is one place. The number of beads on it is the digit of that place. No bead means 0.' },
    { h: 'Step 2: Write the digits in order', board: ['9, 2, 9, 0', '= 9,290'] } ],
  answer: 'So the right answer is B, 9,290.', trap: 'Skipping the empty rod gives 929, option D. Always write 0 for an empty rod.' }),
step('numWords2', 'Type 10: The number just before or after', 'Figures first, then words', { title: 'The number just before, in words',
  q: 'Which number comes just before "eighty-nine thousand five hundred", in words?', opts: { A: 'Eighty-nine thousand five hundred one', B: 'Eighty-nine thousand four hundred ninety-nine', C: 'Seventy-nine thousand four hundred ninety-nine', D: 'Eighty-eight thousand four hundred ninety-nine' },
  steps: [
    { h: 'Step 1: Write it in figures first', board: ['eighty-nine thousand five hundred = 89,500'] },
    { h: 'Step 2: Just before', board: ['89,500 − 1 = 89,499'], say: ['Just before means one less, just after means one more.'],
      again: 'Just before 500 comes 499, like 99 comes just before 100. The thousands part, 89, stays the same.' },
    { h: 'Step 3: In words', board: ['89,499 = eighty-nine thousand four hundred ninety-nine'] } ],
  answer: 'So the right answer is B.', trap: 'Option A is the number just after, not before.' }),
];
const fs = require('fs'), f = 'e:/Teaching Board/content/notes/4/en/s4_num1.json', note = JSON.parse(fs.readFileSync(f, 'utf8'));
fs.writeFileSync(f, JSON.stringify(insert(note, S), null, 1) + '\n');
console.log('s4_num1 en: demos', S.length, 'steps', note.blocks.filter(b => b.t === 'step').length);
