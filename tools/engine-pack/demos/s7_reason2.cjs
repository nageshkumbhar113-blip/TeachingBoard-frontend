const { step, saveBoth, clockFace } = require('./lib.cjs');
const S = (h, x) => ({ h, ...x });
const W = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const T = (x, y, t, c = 'currentColor', s = 16) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" fill="${c}">${t}</text>`;
const pyr = W(240, 150, T(112, 24, 'A', '#e8590c') + T(92, 56, 'B ★', '#1c7ed6') + T(72, 88, 'C ★ ★', '#2b8a3e') + T(52, 120, '? ? ? ?', '#ae3ec9'));
const poly = (n, cx, cy, r) => Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
const dots = (k, cx, cy) => Array.from({ length: k }, (_, i) => `<circle cx="${cx - (k - 1) * 5 + i * 10}" cy="${cy}" r="3.5" fill="#e8590c"/>`).join('');
const figG = W(330, 100, [3, 4, 5].map((n, i) => `<polygon points="${poly(n, 55 + i * 100, 50, 40)}" fill="none" stroke="currentColor" stroke-width="2.5"/>` + dots(n, 55 + i * 100, 55)).join(''));
const venn = W(280, 170, '<circle cx="105" cy="85" r="70" fill="#1c7ed6" fill-opacity="0.15" stroke="#1c7ed6" stroke-width="2.5"/><polygon points="190,10 270,160 110,160" fill="#e8590c" fill-opacity="0.15" stroke="#e8590c" stroke-width="2.5"/>' + T(60, 80, '4') + T(70, 120, '7') + T(140, 110, '3') + T(150, 140, '8') + T(210, 130, '5'));
const hole = (() => { let s = ''; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const h = (i === 2 && j === 2) || (i === 3 && j === 2) || (i === 3 && j === 3); s += `<rect x="${4 + j * 36}" y="${4 + i * 36}" width="36" height="36" fill="${h ? 'none' : '#d0ebff'}" stroke="currentColor" stroke-width="${h ? 1 : 1.5}" stroke-dasharray="${h ? '4 3' : ''}"/>`; } return W(152, 152, s); })();
const sqDiag = W(170, 170, '<rect x="10" y="10" width="150" height="150" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="10" y1="10" x2="160" y2="160" stroke="currentColor" stroke-width="2.5"/><line x1="160" y1="10" x2="10" y2="160" stroke="currentColor" stroke-width="2.5"/><polygon points="10,160 160,160 85,85" fill="#e8590c" fill-opacity="0.35"/>');
const fold = W(300, 130, '<rect x="10" y="10" width="280" height="110" fill="none" stroke="currentColor" stroke-width="2"/><line x1="150" y1="5" x2="150" y2="125" stroke="#e03131" stroke-width="2.5" stroke-dasharray="7 5"/><circle cx="80" cy="35" r="10" fill="#1c7ed6"/><rect x="200" y="85" width="22" height="22" fill="#2b8a3e"/>');
const triQ = W(240, 190, '<g fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="120,10 10,180 230,180"/><line x1="120" y1="10" x2="120" y2="180"/><line x1="65" y1="95" x2="175" y2="95"/></g>');
const pts = W(220, 200, poly(5, 110, 105, 85).split(' ').map(p => { const [x, y] = p.split(','); return `<circle cx="${x}" cy="${y}" r="6" fill="#e8590c"/>`; }).join('') + `<g stroke="#1c7ed6" stroke-width="1.5" stroke-opacity="0.7">${(() => { const P = poly(5, 110, 105, 85).split(' ').map(p => p.split(',')); let s = ''; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) s += `<line x1="${P[i][0]}" y1="${P[i][1]}" x2="${P[j][0]}" y2="${P[j][1]}"/>`; return s; })()}</g>`);
const syl = (a, b, c) => W(300, 170, `<ellipse cx="150" cy="85" rx="140" ry="78" fill="#2b8a3e" fill-opacity="0.12" stroke="#2b8a3e" stroke-width="2.5"/><circle cx="95" cy="90" r="45" fill="#1c7ed6" fill-opacity="0.2" stroke="#1c7ed6" stroke-width="2.5"/><circle cx="215" cy="85" r="45" fill="#e8590c" fill-opacity="0.2" stroke="#e8590c" stroke-width="2.5"/>` + T(78, 95, a, '#1c7ed6', 14) + T(130, 30, b, '#2b8a3e', 14) + T(196, 90, c, '#e8590c', 14));
const syl2 = (a, b, c) => W(320, 150, `<ellipse cx="90" cy="75" rx="80" ry="65" fill="#2b8a3e" fill-opacity="0.12" stroke="#2b8a3e" stroke-width="2.5"/><circle cx="80" cy="80" r="35" fill="#e8590c" fill-opacity="0.25" stroke="#e8590c" stroke-width="2.5"/><circle cx="255" cy="75" r="55" fill="#868e96" fill-opacity="0.2" stroke="#868e96" stroke-width="2.5"/>` + T(62, 85, a, '#e8590c', 14) + T(60, 30, b, '#2b8a3e', 14) + T(232, 80, c, '#495057', 14));
saveBoth([
step('r7unitAnalogy', 'राशी व एकक || Quantity and unit', 'पहिल्या जोडीचा संबंध शब्दात सांगा || Say the first pair\'s link in words', { title: 'ऊर्जेचे एकक || Unit of energy',
  q: 'बल : न्यूटन :: ऊर्जा : ? || force : newton :: energy : ?', opts: { A: 'वॅट || watt', B: 'ज्यूल || joule', C: 'पास्कल || pascal', D: 'मीटर || metre' },
  steps: [
    S('पायरी 1: संबंध || Step 1: The link', { board: ['बल मोजतात न्यूटनमध्ये || force is measured in newtons'], again: 'राशी आणि तिचे एकक. वॅट हे शक्तीचे, पास्कल दाबाचे एकक. || A quantity and its unit. Watt is for power, pascal for pressure.' }),
    S('पायरी 2: लावा || Step 2: Apply', { board: ['ऊर्जा → ज्यूल || energy → joule'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, ज्यूल. || So the right answer is B, joule.' }),
step('r7capital', 'राज्ये व राजधान्या || States and capitals', 'प्रत्येक नाव कोणत्या राज्याची राजधानी ते आठवा || Recall which state each is the capital of', { title: 'गटात न बसणारे || The odd one',
  q: 'गटात न बसणारे: भोपाळ, पाटणा, नागपूर, लखनौ || Odd one out: Bhopal, Patna, Nagpur, Lucknow', opts: { A: 'भोपाळ || Bhopal', B: 'पाटणा || Patna', C: 'नागपूर || Nagpur', D: 'लखनौ || Lucknow' },
  steps: [
    S('पायरी 1: राजधानी? || Step 1: Capital?', { board: ['भोपाळ: मध्य प्रदेश ✓ || Bhopal: Madhya Pradesh ✓', 'पाटणा: बिहार ✓ || Patna: Bihar ✓', 'लखनौ: उत्तर प्रदेश ✓ || Lucknow: Uttar Pradesh ✓', 'नागपूर: उपराजधानी, राजधानी नाही ✗ || Nagpur: second capital, not the capital ✗'], again: 'महाराष्ट्राची राजधानी मुंबई. नागपूर मोठे शहर आहे पण राजधानी नाही. || The capital of Maharashtra is Mumbai. Nagpur is big but not the capital.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, नागपूर. || So the right answer is C, Nagpur.' }),
step('r7pyramid', 'मनोरा || Pyramid', 'प्रत्येक ओळीत काय वाढते ते पाहा || See what grows in each row', { title: 'चौथी ओळ || The fourth row',
  q: 'मनोरा: A; B ★; C ★ ★; चौथी ओळ कोणती? || Pyramid: A; B ★; C ★ ★; what is the fourth row?', opts: { A: 'D ★ ★', B: 'D ★ ★ ★', C: 'E ★ ★ ★', D: '★ ★ ★ D' },
  steps: [
    S('पायरी 1: निरीक्षण || Step 1: Observe', { svg: pyr, board: ['अक्षर: A, B, C → D || letter: A, B, C → D', 'चांदण्या: 0, 1, 2 → 3 || stars: 0, 1, 2 → 3'], again: 'दोन गोष्टी वेगळ्या पाहा: ओळीतील अक्षर आणि चांदण्यांची संख्या. अक्षर नेहमी सुरुवातीला. || Watch two things apart: the letter and the number of stars. The letter is always first.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, D ★ ★ ★. || So the right answer is B, D ★ ★ ★.' }),
step('r7numAnalogy2', 'संख्या सहसंबंध || Number analogy', 'दोन्ही जोड्यांना एकच नियम लागला पाहिजे || One rule must fit both pairs', { title: '? ची संख्या || The missing number',
  q: '4 : 17 :: 6 : 37 :: 9 : ? || 4 : 17 :: 6 : 37 :: 9 : ?', opts: { A: '81', B: '82', C: '83', D: '80' },
  steps: [
    S('पायरी 1: नियम शोधा || Step 1: Find the rule', { board: ['4² + 1 = 17', '6² + 1 = 37'], again: '17 हे 16 च्या जवळ, 37 हे 36 च्या जवळ. 16 आणि 36 वर्ग आहेत. || 17 is next to 16, and 37 next to 36. 16 and 36 are squares.' }),
    S('पायरी 2: लावा || Step 2: Apply', { board: ['9² + 1 = 82'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 82. || So the right answer is B, 82.', tip: 'नेहमी तपासा: वर्ग, घन, वर्ग ± 1, n(n − 1), पुढची मूळ संख्या. || Always try: square, cube, square ± 1, n(n − 1), next prime.' }),
step('r7letterAnalogy2', 'अक्षर सहसंबंध: विरुद्ध अक्षरे || Letter analogy: opposite letters', 'A ↔ Z, B ↔ Y: स्थानांची बेरीज 27 || A ↔ Z, B ↔ Y: places add to 27', { title: 'DEF चा जोडीदार || Partner of DEF',
  q: 'ABC : ZYX :: DEF : ? || ABC : ZYX :: DEF : ?', opts: { A: 'WVU', B: 'UVW', C: 'XWV', D: 'VUT' },
  steps: [
    S('पायरी 1: नियम || Step 1: Rule', { board: ['A → Z, B → Y, C → X'], again: 'प्रत्येक अक्षराच्या जागी त्याचे विरुद्ध अक्षर, म्हणजे 27 मधून स्थान वजा. || Each letter becomes its opposite: 27 minus its place.' }),
    S('पायरी 2: लावा || Step 2: Apply', { board: ['D 4 → 23 W', 'E 5 → 22 V', 'F 6 → 21 U'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, WVU. || So the right answer is A, WVU.' }),
step('r7wordAnalogy2', 'शब्द सहसंबंध || Word analogy', 'पहिल्या जोडीचा संबंध वाक्यात बोला || Put the first pair\'s link in a sentence', { title: 'हीरक महोत्सव || Diamond jubilee',
  q: 'सुवर्ण महोत्सव : 50 वर्षे :: हीरक महोत्सव : ? || golden jubilee : 50 years :: diamond jubilee : ?', opts: { A: '25 वर्षे || 25 years', B: '60 वर्षे || 60 years', C: '75 वर्षे || 75 years', D: '100 वर्षे || 100 years' },
  steps: [
    S('पायरी 1: संबंध || Step 1: Link', { board: ['रौप्य 25, सुवर्ण 50, हीरक 60, अमृत 75, शताब्दी 100 || silver 25, golden 50, diamond 60, platinum 70, centenary 100'], again: 'महोत्सव आणि त्याला लागणारी वर्षे ही जोडी. यादी एकदा पाठ करा. || A jubilee and the years it marks. Learn the list once.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 60 वर्षे. || So the right answer is B, 60 years.' }),
step('r7figGroup', 'आकृत्यांचा गट || Group of figures', 'बाजू आणि ठिपके यांचा संबंध पाहा || Link the sides and the dots', { title: 'जुळणारी आकृती || The matching figure',
  q: 'गट: त्रिकोणात 3 ठिपके, चौरसात 4, पंचकोनात 5. गटाशी जुळणारी आकृती कोणती? || Group: a triangle with 3 dots, a square with 4, a pentagon with 5. Which figure fits the group?', opts: { A: 'षट्कोन, 5 ठिपके || hexagon, 5 dots', B: 'षट्कोन, 6 ठिपके || hexagon, 6 dots', C: 'चौरस, 3 ठिपके || square, 3 dots', D: 'त्रिकोण, 4 ठिपके || triangle, 4 dots' },
  steps: [
    S('पायरी 1: नियम || Step 1: Rule', { svg: figG, board: ['ठिपके = बाजू || dots = sides'], again: 'प्रत्येक आकृतीच्या बाजू मोजा आणि आतले ठिपके मोजा. दोन्ही सारखे. || Count the sides and the dots inside each figure. They match.' }),
    S('पायरी 2: पर्याय || Step 2: Options', { board: ['षट्कोन 6 बाजू, 6 ठिपके ✓ || hexagon 6 sides, 6 dots ✓'] }) ],
  answer: 'म्हणून बरोबर उत्तर B. || So the right answer is B.' }),
step('r7numOdd2', 'गटात न बसणारी संख्या || Odd number out', 'अंकांमधील नियम शोधा || Find the rule among the digits', { title: 'वेगळी संख्या || The odd number',
  q: '253, 374, 495, 362 यांतील गटात न बसणारी संख्या? || Which is the odd one: 253, 374, 495, 362?', opts: { A: '253', B: '374', C: '495', D: '362' },
  steps: [
    S('पायरी 1: मधला अंक || Step 1: The middle digit', { board: ['253: 2 + 3 = 5 ✓', '374: 3 + 4 = 7 ✓', '495: 4 + 5 = 9 ✓', '362: 3 + 2 = 5, मधला 6 ✗ || 362: 3 + 2 = 5, middle 6 ✗'], again: 'मधला अंक म्हणजे दोन्ही टोकांच्या अंकांची बेरीज. 362 मध्ये ते जुळत नाही. || The middle digit is the sum of the two end digits. In 362 it does not fit.' }) ],
  answer: 'म्हणून बरोबर उत्तर D, 362. || So the right answer is D, 362.' }),
step('r7letterOdd2', 'गटात न बसणारा अक्षरगट || Odd letter group', 'प्रत्येक गटातील उड्या मोजा || Count the jumps in each group', { title: 'वेगळा गट || The odd group',
  q: 'ACE, BDF, GIK, MNP यांतील गटात न बसणारा? || Which is the odd one: ACE, BDF, GIK, MNP?', opts: { A: 'ACE', B: 'BDF', C: 'GIK', D: 'MNP' },
  steps: [
    S('पायरी 1: उड्या || Step 1: Jumps', { board: ['A +2 C +2 E ✓', 'B +2 D +2 F ✓', 'G +2 I +2 K ✓', 'M +1 N +2 P ✗'] }) ],
  answer: 'म्हणून बरोबर उत्तर D, MNP. || So the right answer is D, MNP.', tip: 'स्थाने लिहिली की उडी लगेच दिसते: M 13, N 14, P 16. || Writing the places shows the jump at once: M 13, N 14, P 16.' }),
step('r7wordOdd2', 'गटात न बसणारा शब्द || Odd word out', 'तिघांचा सामाईक गुण शोधा || Find what three share', { title: 'वेगळा शब्द || The odd word',
  q: 'पृथ्वी, मंगळ, गुरू, सूर्य यांतील गटात न बसणारा? || Which is the odd one: Earth, Mars, Jupiter, Sun?', opts: { A: 'पृथ्वी || Earth', B: 'मंगळ || Mars', C: 'गुरू || Jupiter', D: 'सूर्य || Sun' },
  steps: [
    S('पायरी 1: गुण || Step 1: What they share', { board: ['पृथ्वी, मंगळ, गुरू: ग्रह || Earth, Mars, Jupiter: planets', 'सूर्य: तारा || Sun: a star'], again: 'ग्रह सूर्याभोवती फिरतात. सूर्य स्वतः प्रकाश देणारा तारा. || Planets go round the Sun. The Sun is a star that gives its own light.' }) ],
  answer: 'म्हणून बरोबर उत्तर D, सूर्य. || So the right answer is D, Sun.', trap: 'चंद्र असता तर तोही वेगळा, कारण तो उपग्रह. || The Moon would also be odd; it is a satellite.' }),
step('r7shapeVenn', 'आकृत्यांची वेन आकृती || Venn diagram of shapes', 'प्रत्येक संख्या कोणत्या आकृत्यांत आहे ते पाहा || See which shapes hold each number', { title: 'दोन्हींत असलेल्या || In both',
  q: 'आकृतीत वर्तुळ आणि त्रिकोण एकमेकांवर आहेत. दोन्ही आकृत्यांत असलेल्या संख्यांची बेरीज किती? || A circle and a triangle overlap. What is the sum of the numbers inside both?', opts: { A: '11', B: '16', C: '27', D: '5' },
  steps: [
    S('पायरी 1: सामाईक भाग || Step 1: The shared part', { svg: venn, board: ['फक्त वर्तुळ: 4, 7 || circle only: 4, 7', 'दोन्ही: 3, 8 || both: 3, 8', 'फक्त त्रिकोण: 5 || triangle only: 5'], again: 'दोन्ही आकृत्या जिथे एकमेकांवर येतात, तो भाग दोन्हींत असतो. || Where the two shapes lie on each other, that part is in both.' }),
    S('पायरी 2: बेरीज || Step 2: Add', { board: ['3 + 8 = 11'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 11. || So the right answer is A, 11.' }),
step('r7symLetters', 'आरशात जसेच्या तसे || Same in a mirror', 'प्रत्येक अक्षर उभ्या रेषेने दोन सारख्या भागांत जाते का || Can each letter be split into equal halves by a standing line', { title: 'कोणता शब्द || Which word',
  q: 'उभा आरसा शब्दाच्या उजवीकडे आहे. कोणता शब्द आरशात जसाच्या तसा दिसेल? || A standing mirror is on the right of the word. Which word looks the same in it?', opts: { A: 'DAD', B: 'MOM', C: 'BOB', D: 'NUN' },
  steps: [
    S('पायरी 1: अक्षरे || Step 1: Letters', { board: ['A H I M O T U V W X Y: सममित ✓ || symmetric ✓', 'B D N: सममित नाहीत ✗ || not symmetric ✗'], again: 'उभ्या आरशात डावे-उजवे उलटते. ज्या अक्षराचे डावे-उजवे सारखे, ते तसेच दिसते. शब्दही उलट्या क्रमाने दिसतो. || A standing mirror swaps left and right. Letters with matching halves look the same, and the word is read backwards too.' }),
    S('पायरी 2: शब्द || Step 2: Word', { board: ['MOM: सममित अक्षरे आणि उलटा तोच ✓ || MOM: symmetric letters and the same backwards ✓'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, MOM. || So the right answer is B, MOM.' }),
step('r7piece', 'हरवलेला तुकडा || The missing piece', 'रिकाम्या जागेचे चौकोन मोजा आणि आकार पाहा || Count the empty squares and see the shape', { title: 'कोणता तुकडा || Which piece',
  q: '4 × 4 चौरसातून एक तुकडा काढला आहे. कोणता तुकडा बसवला तर चौरस पूर्ण होईल? || A piece is missing from a 4 by 4 square. Which piece completes it?', opts: { A: '2 चौकोनांचा तुकडा || a 2-square piece', B: '3 चौकोनांचा L तुकडा || a 3-square L piece', C: '3 चौकोनांची सरळ पट्टी || a straight 3-square strip', D: '4 चौकोनांचा L || a 4-square L' },
  steps: [
    S('पायरी 1: रिकामी जागा || Step 1: The empty space', { svg: hole, board: ['रिकामे चौकोन = 3 || empty squares = 3', 'आकार: L || shape: L'], again: 'तुकड्यात चौकोन तितकेच हवेत आणि आकारही तोच, फिरवला तरी चालेल. || The piece needs as many squares and the same shape; turning it is allowed.' }) ],
  answer: 'म्हणून बरोबर उत्तर B. || So the right answer is B.' }),
step('r7hidden2', 'लपलेली आकृती || Hidden figure', 'मोठ्या आकृतीच्या रेषांवरच लहान आकृती शोधा || Trace the small figure along the big one\'s lines', { title: 'कोणती लपली आहे || Which is hidden',
  q: 'चौरस आणि त्याचे दोन्ही कर्ण अशा आकृतीत खालीलपैकी कोणती आकृती लपलेली आहे? || In a square with both diagonals drawn, which figure is hidden?', opts: { A: 'वर्तुळ || circle', B: 'पंचकोन || pentagon', C: 'काटकोन त्रिकोण || right triangle', D: 'षट्कोन || hexagon' },
  steps: [
    S('पायरी 1: रेषा पाहा || Step 1: Look at the lines', { svg: sqDiag, board: ['खालची बाजू + दोन अर्धे कर्ण = काटकोन त्रिकोण || bottom side + two half diagonals = right triangle'], again: 'कर्ण मध्यावर काटकोनात मिळतात, म्हणून रंगवलेल्या त्रिकोणाचा वरचा कोन 90 अंश. || The diagonals of a square meet at right angles, so the shaded triangle has a 90 degree top.' }) ],
  answer: 'म्हणून बरोबर उत्तर C. || So the right answer is C.' }),
step('r7foldOver', 'पारदर्शक कागदाची घडी || Folding see-through paper', 'घडीच्या रेषेपासून अंतर तेच राहते || The distance from the fold line stays the same', { title: 'घडीनंतर || After the fold',
  q: 'पारदर्शक कागदाच्या डाव्या भागात वरती निळे वर्तुळ आणि उजव्या भागात खाली हिरवा चौरस आहे. लाल रेषेवर घडी घालून डावा भाग उजवीकडे आणला. उजव्या भागात काय दिसेल? || See-through paper has a blue circle at top left and a green square at bottom right. It is folded on the red line, left over right. What shows on the right half?', opts: { A: 'फक्त चौरस || only the square', B: 'वर्तुळ वरती, चौरस खाली || circle at the top, square below', C: 'वर्तुळ खाली, चौरस वरती || circle below, square at the top', D: 'फक्त वर्तुळ || only the circle' },
  steps: [
    S('पायरी 1: आकृती || Step 1: Figure', { svg: fold, again: 'घडी उभ्या रेषेवर, म्हणून वर-खाली बदलत नाही; फक्त डावे-उजवे आरशासारखे. कागद पारदर्शक, म्हणून दोन्ही दिसतात. || The fold is on a standing line, so top and bottom stay; only left and right flip. The paper is see-through, so both show.' }),
    S('पायरी 2: उत्तर || Step 2: Answer', { board: ['वर्तुळ वरच राहते, चौरस खालीच || the circle stays at the top, the square below'] }) ],
  answer: 'म्हणून बरोबर उत्तर B. || So the right answer is B.' }),
step('r7triQuad', 'त्रिकोण व चौकोन मोजणी || Counting triangles and quadrilaterals', 'लहान, मग जोडलेले, मग मोठे || Small ones, then joined ones, then the big one', { title: 'त्रिकोण किती || How many triangles',
  q: 'मोठ्या त्रिकोणात शिखरापासून पायापर्यंत एक उभी रेषा आणि मधोमध एक आडवी रेषा आहे. त्रिकोण किती? || A big triangle has a line from the top to the base and a line across the middle. How many triangles?', opts: { A: '3', B: '5', C: '6', D: '4' },
  steps: [
    S('पायरी 1: वरचा भाग || Step 1: Top part', { svg: triQ, board: ['वरचे लहान 2 + दोन्ही मिळून 1 = 3 || 2 small at the top + both together 1 = 3'] }),
    S('पायरी 2: पूर्ण उंचीचे || Step 2: Full height', { board: ['डावा अर्धा, उजवा अर्धा, पूर्ण = 3 || left half, right half, whole = 3', 'एकूण = 6 || total = 6'], again: 'खालचे तुकडे चौकोन आहेत, ते त्रिकोण नाहीत. पण पायापर्यंत पोहोचणारे मोठे अर्धे त्रिकोण मोजायला विसरू नका. || The lower pieces are four-sided, not triangles. But do count the big half triangles that reach the base.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, 6. || So the right answer is C, 6.', tip: 'चौकोन: खालचे 2 + मिळून 1 = 3. || Quadrilaterals: 2 lower + both together 1 = 3.' }),
step('r7segPoints', 'बिंदूंमधून रेषा || Lines through points', 'दर दोन बिंदूंना एक रेषा: n(n − 1) ÷ 2 || One line for every two points: n(n − 1) ÷ 2', { title: 'किती रेषा || How many lines',
  q: '5 बिंदूंपैकी कोणतेही तीन एका रेषेत नाहीत. दर दोन बिंदू जोडले तर किती रेषा? || 5 points, no three in a line. Joining every two, how many lines?', opts: { A: '10', B: '20', C: '5', D: '15' },
  steps: [
    S('पायरी 1: मोजा || Step 1: Count', { svg: pts, board: ['5 × 4 ÷ 2 = 10'], again: 'प्रत्येक बिंदूतून 4 रेषा, 5 बिंदू म्हणजे 20. पण एक रेषा दोन बिंदूंनी दोनदा मोजली, म्हणून 2 ने भागा. || Each point sends 4 lines, 20 in all, but each line was counted from both ends, so halve it.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 10. || So the right answer is A, 10.', tip: '6 बिंदू, त्यांपैकी 3 एका रेषेत: 15 − 3 + 1 = 13 रेषा. || 6 points with 3 in a line: 15 − 3 + 1 = 13 lines.' }),
step('r7clock', 'घड्याळातील कोन || Angle between the hands', 'कोन = 30 × तास आणि 5.5 × मिनिटे यांतील फरक || Angle = the gap between 30 × hours and 5.5 × minutes', { title: '4:20 चा कोन || Angle at 4:20',
  q: '4 वाजून 20 मिनिटे झाली आहेत. काट्यांमधील कोन किती? || It is 4:20. What is the angle between the hands?', opts: { A: '10°', B: '20°', C: '0°', D: '30°' },
  steps: [
    S('पायरी 1: घड्याळ || Step 1: The clock', { svg: clockFace(4, 20), again: 'मिनिट काटा 4 वर आहे, पण तास काटा 4 च्या थोडा पुढे गेलाय, कारण 20 मिनिटांत तो पुढे सरकतो. || The minute hand is on 4, but the hour hand has moved a little past 4 in 20 minutes.' }),
    S('पायरी 2: सूत्र || Step 2: Formula', { board: ['30 × 4 = 120', '5.5 × 20 = 110', '120 − 110 = 10°'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 10°. || So the right answer is A, 10°.', trap: 'दोन्ही काटे 4 वर समजून 0° घेऊ नका. || Do not take 0° as if both hands were on 4.' }),
step('r7score', 'गुण: बरोबर व चूक || Marks: right and wrong', 'सगळे बरोबर धरा, मग प्रत्येक चुकीचा किती कमी करतो ते पाहा || Take all right, then see what each wrong one costs', { title: 'बरोबर किती || How many right',
  q: '25 प्रश्न, बरोबरला 4 गुण, चुकीला 1 गुण वजा. सर्व प्रश्न सोडवले आणि 60 गुण मिळाले. बरोबर किती? || 25 questions, 4 marks for right, minus 1 for wrong. All were tried and the score is 60. How many were right?', opts: { A: '17', B: '15', C: '8', D: '20' },
  steps: [
    S('पायरी 1: सगळे बरोबर तर || Step 1: If all were right', { board: ['25 × 4 = 100', '100 − 60 = 40 गुण कमी || 100 − 60 = 40 marks short'] }),
    S('पायरी 2: एका चुकीचा फटका || Step 2: Cost of one wrong', { board: ['4 + 1 = 5 गुण || 4 + 1 = 5 marks', '40 ÷ 5 = 8 चुकीचे || 40 ÷ 5 = 8 wrong', '25 − 8 = 17 बरोबर || 25 − 8 = 17 right'], again: 'एक उत्तर चुकले की 4 मिळायचे ते गेले आणि 1 कापला, म्हणजे 5 चा फरक. || One wrong answer loses the 4 and also takes 1, a swing of 5.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 17. || So the right answer is A, 17.', trap: '8 ही चुकीच्यांची संख्या आहे. || 8 is the number wrong.' }),
step('r7legs', 'डोकी व पाय || Heads and legs', 'सगळ्यांना 2 पाय धरा || Give everyone 2 legs first', { title: 'गायी किती || How many cows',
  q: 'गोठ्यात कोंबड्या व गायी मिळून 30 डोकी आणि 84 पाय आहेत. गायी किती? || Hens and cows have 30 heads and 84 legs. How many cows?', opts: { A: '18', B: '12', C: '15', D: '10' },
  steps: [
    S('पायरी 1: सगळ्या कोंबड्या धरा || Step 1: Pretend all are hens', { board: ['30 × 2 = 60 पाय || 30 × 2 = 60 legs', '84 − 60 = 24 जास्तीचे || 84 − 60 = 24 extra'] }),
    S('पायरी 2: गायी || Step 2: Cows', { board: ['24 ÷ 2 = 12 गायी || 24 ÷ 2 = 12 cows'], again: 'प्रत्येक गायीला कोंबडीपेक्षा 2 पाय जास्त. 24 जास्तीचे पाय म्हणजे 12 गायी. || Each cow has 2 legs more than a hen. 24 extra legs means 12 cows.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 12. || So the right answer is B, 12.', tip: 'पाय डोक्यांच्या दुपटीपेक्षा 24 ने जास्त, असे दिले तर थेट 24 ÷ 2. || If legs are 24 more than twice the heads, it is straight 24 ÷ 2.' }),
step('r7clock2', 'आरशातील वेळ || Time in a mirror', 'आरशातील वेळ = 11:60 − खरी वेळ || Mirror time = 11:60 − real time', { title: '3:40 आरशात || 3:40 in a mirror',
  q: 'घड्याळात 3:40 झाले आहेत. आरशात कोणती वेळ दिसेल? || A clock shows 3:40. What time does its mirror image show?', opts: { A: '8:20', B: '9:20', C: '8:40', D: '9:40' },
  steps: [
    S('पायरी 1: वजा करा || Step 1: Subtract', { board: ['11:60 − 3:40 = 8:20'], again: 'आरशात 12 ते 6 ची रेषा तशीच राहते आणि डावे-उजवे उलटते. म्हणून दोन्ही वेळांची बेरीज 12 तास. || In a mirror the 12 to 6 line stays and left and right swap. So the two times add to 12 hours.' }),
    S('पायरी 2: तपासा || Step 2: Check', { board: ['3:40 + 8:20 = 12:00 ✓'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 8:20. || So the right answer is A, 8:20.', tip: 'पुढे जाणारे घड्याळ: 7 तासांत 2 मिनिटे दर तासाला, म्हणजे 14 मिनिटे पुढे. || A clock gaining 2 minutes an hour is 14 minutes ahead after 7 hours.' }),
step('r7arrive', 'पोहोचण्याची वेळ || Arrival time', 'वेळ = अंतर ÷ वेग || Time = distance ÷ speed', { title: 'बस कधी पोहोचेल || When the bus arrives',
  q: 'एक बस सकाळी 8:00 ला निघाली आणि ताशी 50 किमी वेगाने 225 किमी गेली. ती किती वाजता पोहोचली? || A bus left at 8:00 in the morning and went 225 km at 50 km an hour. When did it arrive?', opts: { A: '12:00', B: '12:15', C: '12:30', D: '1:30' },
  steps: [
    S('पायरी 1: प्रवासाचा वेळ || Step 1: Journey time', { board: ['225 ÷ 50 = 4.5 तास = 4 तास 30 मिनिटे || 225 ÷ 50 = 4.5 hours = 4 h 30 min'], again: '0.5 तास म्हणजे अर्धा तास, 30 मिनिटे, 50 मिनिटे नाही. || 0.5 hour is half an hour, 30 minutes, not 50.' }),
    S('पायरी 2: बेरीज || Step 2: Add', { board: ['8:00 + 4:30 = 12:30'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, 12:30. || So the right answer is C, 12:30.', tip: 'खांब ओलांडणारी गाडी: अंतर = फक्त गाडीची लांबी. || A train passing a pole covers only its own length.' }),
step('r7mathPuzzle', 'गणिती कोडी || Maths puzzles', 'लहान संख्येवर करून नियम पाहा || Try it with a small number to see the rule', { title: 'हस्तांदोलने || Handshakes',
  q: '8 जण प्रत्येक जण प्रत्येकाशी एकदाच हस्तांदोलन करतो. एकूण हस्तांदोलने किती? || 8 people each shake hands once with every other. How many handshakes?', opts: { A: '56', B: '28', C: '64', D: '16' },
  steps: [
    S('पायरी 1: लहान उदाहरण || Step 1: Small case', { board: ['3 जण: 3 हस्तांदोलने = 3 × 2 ÷ 2 || 3 people: 3 handshakes = 3 × 2 ÷ 2'] }),
    S('पायरी 2: 8 जण || Step 2: 8 people', { board: ['8 × 7 ÷ 2 = 28'], again: 'प्रत्येक जण 7 जणांशी हात मिळवतो, पण अ-ब आणि ब-अ हे एकच हस्तांदोलन, म्हणून 2 ने भागा. || Each person shakes 7 hands, but A with B and B with A is one handshake, so halve it.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 28. || So the right answer is B, 28.', tip: 'दोन विषयांत नापास: एकूण − (नापास1 + नापास2 − दोन्ही) = उत्तीर्ण. 80 − (15 + 11 − 7) = 61. || Two subjects: total − (fail1 + fail2 − both) = passed both. 80 − (15 + 11 − 7) = 61.' }),
step('r7cubePaint', 'रंगवलेला घन कापणे || Cutting a painted cube', 'आतले घन = (n − 2)³ || Inside cubes = (n − 2)³', { title: 'रंग नसलेले || No paint',
  q: 'सर्व बाजू रंगवलेला घन 125 सारख्या लहान घनांत कापला. एकाही बाजूला रंग नसलेले घन किती? || A cube painted on all faces is cut into 125 equal small cubes. How many have no paint?', opts: { A: '27', B: '8', C: '54', D: '36' },
  steps: [
    S('पायरी 1: n || Step 1: n', { board: ['125 = 5 × 5 × 5, n = 5'] }),
    S('पायरी 2: आतला गाभा || Step 2: The inner core', { board: ['(5 − 2)³ = 3³ = 27'], again: 'प्रत्येक दिशेने बाहेरचा एक थर रंगलेला. दोन्ही बाजूंचे थर काढले की प्रत्येक दिशेत 3 उरतात. || In each direction the outer layer is painted. Remove both outer layers and 3 remain each way.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 27. || So the right answer is A, 27.', tip: '3 बाजू रंगीत = 8 कोपरे; 2 बाजू = 12(n − 2); 1 बाजू = 6(n − 2)². || 3 faces painted = 8 corners; 2 faces = 12(n − 2); 1 face = 6(n − 2)².' }),
step('r7cubePaint2', 'तीन रंगांचा घन || Cube with three colours', 'समोरासमोरची पृष्ठे एका रंगाची → कड म्हणजे दोन रंग || Opposite faces share a colour → an edge has two colours', { title: 'दोन रंग असलेले || Two colours',
  q: 'घनाच्या समोरासमोरच्या पृष्ठांना एकच रंग (पिवळा, हिरवा, लाल) दिला आणि त्याचे 27 सारखे घन केले. नेमके दोन रंग असलेले घन किती? || Opposite faces of a cube are painted the same colour (yellow, green, red). It is cut into 27 equal cubes. How many have exactly two colours?', opts: { A: '8', B: '12', C: '6', D: '24' },
  steps: [
    S('पायरी 1: कुठे दोन रंग || Step 1: Where two colours meet', { board: ['27 = 3³, n = 3', 'कडेवरचे मधले घन = 12(n − 2) = 12 || middle cubes on the edges = 12(n − 2) = 12'], again: 'लगतची दोन पृष्ठे नेहमी वेगळ्या रंगांची, कारण एका रंगाची पृष्ठे समोरासमोर आहेत. म्हणून कडेवरच्या प्रत्येक घनाला दोन वेगळे रंग. || Two touching faces always differ, since same-coloured faces are opposite. So each edge cube gets two different colours.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 12. || So the right answer is B, 12.', tip: 'कोपऱ्यावरचे 8 घन तिन्ही रंगांचे. || The 8 corner cubes have all three colours.' }),
step('r7syllog', 'विधाने व अनुमाने || Statements and conclusions', 'वेन आकृती काढा, फक्त नक्की असलेले घ्या || Draw circles and take only what is certain', { title: 'कोणते अनुमान || Which conclusion',
  q: 'विधाने: सर्व पेन पुस्तके आहेत. काही पुस्तके पिशव्या आहेत. अनुमाने: I) काही पेन पिशव्या आहेत. II) काही पुस्तके पेन आहेत. || Statements: All pens are books. Some books are bags. Conclusions: I) Some pens are bags. II) Some books are pens.', opts: { A: 'फक्त I || only I', B: 'फक्त II || only II', C: 'दोन्ही || both', D: 'एकही नाही || neither' },
  steps: [
    S('पायरी 1: आकृती || Step 1: Diagram', { svg: syl('पेन', 'पुस्तके', 'पिशव्या') + ' || ' + syl('pens', 'books', 'bags'), again: 'पेनचे वर्तुळ पुस्तकांच्या आत. पिशव्या पुस्तकांना भेटतात, पण पेनला भेटतीलच असे नाही. || The pens circle sits inside books. Bags touch books but need not touch pens.' }),
    S('पायरी 2: तपासा || Step 2: Check', { board: ['I: पेन व पिशव्या वेगळ्या असू शकतात ✗ || I: pens and bags may be apart ✗', 'II: सर्व पेन पुस्तके → काही पुस्तके पेन ✓ || II: all pens are books → some books are pens ✓'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, फक्त II. || So the right answer is B, only II.' }),
step('r7syllog2', 'सर्व, काही, एकही नाही || All, some, none', 'प्रत्येक शक्य आकृतीत खरे तेच निष्कर्ष || A conclusion must hold in every possible diagram', { title: 'नक्की निष्कर्ष || The sure conclusion',
  q: 'विधाने: सर्व गुलाब फुले आहेत. एकही फूल दगड नाही. नक्की निष्कर्ष कोणता? || Statements: All roses are flowers. No flower is a stone. Which conclusion is sure?', opts: { A: 'काही गुलाब दगड आहेत || some roses are stones', B: 'एकही गुलाब दगड नाही || no rose is a stone', C: 'सर्व दगड गुलाब आहेत || all stones are roses', D: 'काही फुले दगड आहेत || some flowers are stones' },
  steps: [
    S('पायरी 1: आकृती || Step 1: Diagram', { svg: syl2('गुलाब', 'फुले', 'दगड') + ' || ' + syl2('roses', 'flowers', 'stones'), again: 'गुलाब फुलांच्या वर्तुळात आत, आणि दगड फुलांपासून पूर्ण वेगळे. म्हणून गुलाबही दगडांपासून वेगळे. || Roses sit inside flowers, and stones are fully apart from flowers. So roses are apart from stones too.' }),
    S('पायरी 2: निष्कर्ष || Step 2: Conclusion', { board: ['एकही गुलाब दगड नाही ✓ || no rose is a stone ✓'] }) ],
  answer: 'म्हणून बरोबर उत्तर B. || So the right answer is B.' }),
]);
