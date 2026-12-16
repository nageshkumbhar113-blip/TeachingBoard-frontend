const { step, saveBoth } = require('./lib.cjs');
const S = (h, x) => ({ h, ...x });
const W = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
// L-shapes: 1 + 3 + 5 + 7 make a 4 by 4 square
const lSq = W(170, 170, [0, 1, 2, 3].map(k => { const c = ['#e8590c', '#1c7ed6', '#2b8a3e', '#ae3ec9'][k]; let s = ''; for (let i = 0; i <= k; i++) for (let j = 0; j <= k; j++) if (i === k || j === k) s += `<rect x="${5 + j * 40}" y="${5 + i * 40}" width="36" height="36" fill="${c}" opacity="0.8"/>`; return s; }).join(''));
// number line -6..-5 with -5 4/11
const nl = (a, b, n, k, lab) => { let s = `<line x1="10" y1="40" x2="330" y2="40" stroke="currentColor" stroke-width="2"/>`; for (let i = 0; i <= n; i++) { const x = 20 + i * 300 / n; s += `<line x1="${x}" y1="${i % n ? 33 : 28}" x2="${x}" y2="${i % n ? 47 : 52}" stroke="currentColor" stroke-width="2"/>`; } s += `<text x="12" y="72" font-size="16" fill="currentColor">${a}</text><text x="310" y="72" font-size="16" fill="currentColor">${b}</text>`; const x = 20 + k * 300 / n; return W(340, 80, s + `<circle cx="${x}" cy="40" r="7" fill="#e8590c"/><text x="${x - 14}" y="20" font-size="15" font-weight="700" fill="#e8590c">${lab}</text>`); };
saveBoth([
step('m7intDiff', 'पूर्णांक: सर्वात लहान, सर्वात मोठी || Integers: smallest and largest', 'संख्यारेषा डोळ्यासमोर आणा || Picture the number line', { title: 'ऋण आणि नैसर्गिक || Negative and natural',
  q: 'सर्वात मोठी ऋण पूर्णांक संख्या व सर्वात लहान नैसर्गिक संख्या यांची बेरीज किती? || What is the sum of the largest negative integer and the smallest natural number?', opts: { A: '0', B: '1', C: '−1', D: '2' },
  steps: [
    S('पायरी 1: संख्यारेषा || Step 1: The number line', { svg: nl('−1', '1', 2, 0, '−1'), board: ['... −3, −2, −1, 0, 1, 2, 3 ...'], again: 'ऋण संख्या 0 च्या डावीकडे. 0 च्या सर्वात जवळची, म्हणजे सर्वात मोठी, −1. नैसर्गिक संख्या 1 पासून सुरू. || Negative numbers are left of 0. The one nearest 0, so the largest, is −1. Natural numbers start at 1.' }),
    S('पायरी 2: बेरीज || Step 2: Add', { board: ['−1 + 1 = 0'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 0. || So the right answer is A, 0.', trap: 'सर्वात मोठी ऋण संख्या −100 नव्हे, −1 आहे. 0 नैसर्गिक संख्या नाही, पूर्ण संख्या आहे. || The largest negative is −1, not −100. 0 is a whole number, not a natural number.' }),
step('m7oddSum', 'विषम संख्यांची बेरीज || Sum of odd numbers', 'पहिल्या n विषम संख्यांची बेरीज = n² || The first n odd numbers add to n²', { title: '1 ते 100 मधील विषम || Odd numbers 1 to 100',
  q: '1 ते 100 पर्यंतच्या सर्व विषम संख्यांची बेरीज किती? || What is the sum of all odd numbers from 1 to 100?', opts: { A: '5000', B: '2550', C: '2450', D: '2500' },
  steps: [
    S('पायरी 1: चित्रात पाहा || Step 1: See it in a picture', { svg: lSq, board: ['1 + 3 + 5 + 7 = 16 = 4²'], again: 'प्रत्येक रंगाचा काटकोन पुढची विषम संख्या आहे: 1, 3, 5, 7. चार काटकोन मिळून 4 बाय 4 चा चौरस बनतो. || Each coloured L is the next odd number: 1, 3, 5, 7. Four Ls make a 4 by 4 square.' }),
    S('पायरी 2: विषम संख्या किती || Step 2: How many odd numbers', { board: ['1 ते 100: 100 ÷ 2 = 50 विषम संख्या || 1 to 100: 100 ÷ 2 = 50 odd numbers'] }),
    S('पायरी 3: वर्ग || Step 3: Square', { board: ['50² = 2500'] }) ],
  answer: 'म्हणून बरोबर उत्तर D, 2500. || So the right answer is D, 2500.', tip: 'सम संख्या 2 ते 2n ची बेरीज = n(n + 1). घनांची बेरीज 1³ ते n³ = (1 + 2 + ... + n)². || Even numbers 2 to 2n add to n(n + 1). Cubes 1³ to n³ add to (1 + 2 + ... + n)².' }),
step('m7recur', 'आवर्ती दशांश || Recurring decimals', 'आवर्ती अंक ÷ तितके 9 || Repeating digits over as many 9s', { title: '0.3636 ... अपूर्णांकात || 0.3636 ... as a fraction',
  q: '0.363636 ... (36 आवर्ती) अपूर्णांक रूपात कोणता? || Write 0.363636 ... (36 repeating) as a fraction.', opts: { A: '36/100', B: '4/11', C: '9/25', D: '3/10' },
  steps: [
    S('पायरी 1: समजा x || Step 1: Call it x', { board: ['x = 0.3636 ...', '100x = 36.3636 ...'], again: 'दोन अंक फिरतात म्हणून 100 ने गुणले. मग दोन्हींमध्ये दशांशानंतरचा भाग सारखाच राहतो. || Two digits repeat, so multiply by 100. Then both have the same part after the point.' }),
    S('पायरी 2: वजा करा || Step 2: Subtract', { board: ['100x − x = 36', '99x = 36', 'x = 36/99 = 4/11'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 4/11. || So the right answer is B, 4/11.', tip: 'थेट नियम: एक अंक फिरत असेल तर खाली 9, दोन अंक तर 99. 0.777 ... = 7/9. || Shortcut: one repeating digit gives 9 below, two give 99. 0.777 ... = 7/9.' }),
step('m7between', 'परिमेय संख्या कोणत्या पूर्णांकांमध्ये || Between which integers', 'आधी पूर्णांक भाग काढा || Find the whole part first', { title: '−59/11 कुठे || Where is −59/11',
  q: '−59/11 ही संख्या कोणत्या दोन लगतच्या पूर्णांकांच्या दरम्यान आहे? || Between which two consecutive integers does −59/11 lie?', opts: { A: '−5 आणि −4 || −5 and −4', B: '−6 आणि −5 || −6 and −5', C: '5 आणि 6 || 5 and 6', D: '−7 आणि −6 || −7 and −6' },
  steps: [
    S('पायरी 1: भागाकार || Step 1: Divide', { board: ['59 ÷ 11 = 5 बाकी 4 || 59 ÷ 11 = 5 remainder 4', '59/11 = 5 पूर्णांक 4/11 || 59/11 = 5 and 4/11'] }),
    S('पायरी 2: ऋण चिन्ह || Step 2: The minus sign', { svg: nl('−6', '−5', 11, 7, '−59/11'), board: ['−59/11 = −5 पूर्णांक 4/11 || −59/11 = −5 and 4/11', '−6 < −59/11 < −5'], again: 'ऋण बाजूला संख्या −5 पेक्षा आणखी डावीकडे जाते, म्हणजे −5 आणि −6 च्या मध्ये. || On the negative side it goes further left than −5, so it sits between −5 and −6.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, −6 आणि −5. || So the right answer is B, −6 and −5.', trap: '−4 आणि −5 घेऊ नका. −5 पूर्णांक 4/11 हे −5 पेक्षा लहान आहे. || Do not pick −5 and −4. −5 and 4/11 is less than −5.' }),
step('m7numLine', 'संख्यारेषेवरील बिंदू || Point on a number line', 'दोन पूर्णांकांमध्ये किती भाग ते मोजा || Count the parts between two integers', { title: '19/5 कुठे || Where is 19/5',
  q: '3 ते 4 मधील अंतराचे 5 समान भाग केले आहेत. 19/5 ही संख्या कोणत्या खुणेवर येईल? || The gap from 3 to 4 is cut into 5 equal parts. At which mark is 19/5?', opts: { A: 'पहिली || first', B: 'दुसरी || second', C: 'तिसरी || third', D: 'चौथी || fourth' },
  steps: [
    S('पायरी 1: मिश्र संख्या || Step 1: Mixed number', { board: ['19 ÷ 5 = 3 बाकी 4 || 19 ÷ 5 = 3 remainder 4', '19/5 = 3 पूर्णांक 4/5 || 19/5 = 3 and 4/5'] }),
    S('पायरी 2: खुणा मोजा || Step 2: Count the marks', { svg: nl('3', '4', 5, 4, '19/5'), again: '3 पासून पुढे चार छोटे भाग, म्हणजे चौथी खूण. || Four small parts after 3, so the fourth mark.' }) ],
  answer: 'म्हणून बरोबर उत्तर D, चौथी खूण. || So the right answer is D, the fourth mark.' }),
step('m7greatest', 'परिमेय संख्यांची तुलना || Comparing rational numbers', 'दशांशात रूपांतर करा || Turn them into decimals', { title: 'सर्वात लहान कोणती || Which is smallest',
  q: '5/9, 5/8, 9/14, 2/3 यांपैकी सर्वात लहान संख्या कोणती? || Which is the smallest of 5/9, 5/8, 9/14, 2/3?', opts: { A: '5/9', B: '5/8', C: '9/14', D: '2/3' },
  steps: [
    S('पायरी 1: अंश सारखे || Step 1: Same top', { board: ['5/9 आणि 5/8: छेद मोठा तर संख्या लहान || 5/9 and 5/8: bigger bottom, smaller number', '5/9 < 5/8'], again: 'एक भाकरी 9 जणांत वाटली तर प्रत्येकाला कमी मिळते, 8 जणांत वाटली तर जास्त. || A loaf shared by 9 gives each less than shared by 8.' }),
    S('पायरी 2: दशांश || Step 2: Decimals', { board: ['5/9 = 0.55', '5/8 = 0.62', '9/14 = 0.64', '2/3 = 0.66'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 5/9. || So the right answer is A, 5/9.', tip: 'दोन अपूर्णांक तिरकस गुणाकाराने पटकन तुलना करा: 5/9 व 9/14 मध्ये 5 × 14 = 70 आणि 9 × 9 = 81, म्हणून 5/9 लहान. || Compare two fractions by cross multiplying: for 5/9 and 9/14, 5 × 14 = 70 and 9 × 9 = 81, so 5/9 is smaller.' }),
step('m7inverse', 'बेरीज व गुणाकार व्यस्त || Additive and multiplicative inverse', 'बेरीज व्यस्त: चिन्ह बदला; गुणाकार व्यस्त: उलटा करा || Additive: change sign; multiplicative: flip', { title: '−7/3 चा गुणाकार व्यस्त || Multiplicative inverse of −7/3',
  q: '−7/3 चा गुणाकार व्यस्त कोणता? || What is the multiplicative inverse of −7/3?', opts: { A: '7/3', B: '3/7', C: '−3/7', D: '−7/3' },
  steps: [
    S('पायरी 1: नियम || Step 1: The rule', { board: ['बेरीज व्यस्त: a + (−a) = 0 || additive: a + (−a) = 0', 'गुणाकार व्यस्त: a × (1/a) = 1 || multiplicative: a × (1/a) = 1'] }),
    S('पायरी 2: उलटा करा || Step 2: Flip it', { board: ['−7/3 × −3/7 = 1'], again: 'अंश आणि छेद जागा बदलतात, चिन्ह तेच राहते. ऋण गुणिले ऋण धन, म्हणून गुणाकार 1. || Top and bottom swap, the sign stays. Minus times minus is plus, so the product is 1.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, −3/7. || So the right answer is C, −3/7.', trap: 'गुणाकार व्यस्तात चिन्ह बदलू नका. 3/7 घेतले तर गुणाकार −1 येतो. || Do not change the sign for the multiplicative inverse. 3/7 gives a product of −1.' }),
step('m7divisible', 'सर्व संख्यांना भाग जाणारी संख्या || A divisor of all the numbers', '7 ची कसोटी: शेवटचा अंक दुप्पट करून वजा करा || Test for 7: double the last digit and subtract', { title: '7 ने भाग जातो का || Divisible by 7?',
  q: '203, 427, 133, 413, 553 या सर्व संख्यांना कोणत्या संख्येने निःशेष भाग जातो? || Which number divides all of 203, 427, 133, 413, 553?', opts: { A: '3', B: '9', C: '7', D: '11' },
  steps: [
    S('पायरी 1: सोपे पर्याय बाद || Step 1: Drop easy options', { board: ['203: 2 + 0 + 3 = 5, म्हणून 3 नाही, 9 नाही || 203: 2 + 0 + 3 = 5, so not 3, not 9'] }),
    S('पायरी 2: 7 ची कसोटी || Step 2: Test for 7', { board: ['203: 20 − 2 × 3 = 14 ✓', '427: 42 − 14 = 28 ✓', '553: 55 − 6 = 49 ✓'], again: 'शेवटचा अंक काढून त्याचा दुप्पट उरलेल्या संख्येतून वजा करायचा. उत्तर 7 च्या पाढ्यात आले तर मूळ संख्येला 7 ने भाग जातो. || Remove the last digit and subtract twice it from what is left. If the answer is in the 7 times table, so is the number.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, 7. || So the right answer is C, 7.', tip: 'प्रत्येक संख्या पर्यायाने भागून पाहण्यापेक्षा पहिल्या एका संख्येवर सगळे पर्याय तपासा. || Test all options on the first number instead of every number.' }),
step('m7cycStmt', 'विभाज्यतेची विधाने || Statements on divisibility', 'दोन संख्या सहमूळ असतील तरच गुणाकार चालतो || Multiply only when the two are co-prime', { title: 'अचूक विधान || The true statement',
  q: 'अचूक विधान कोणते? || Which statement is true?', opts: { A: '4 व 6 ने विभाज्य संख्येला 24 ने भाग जातो || divisible by 4 and 6 means divisible by 24', B: '5 व 6 ने विभाज्य संख्येला 30 ने भाग जातो || divisible by 5 and 6 means divisible by 30', C: '2 व 4 ने विभाज्य संख्येला 8 ने भाग जातो || divisible by 2 and 4 means divisible by 8', D: 'यापैकी नाही || none' },
  steps: [
    S('पायरी 1: उदाहरणाने तपासा || Step 1: Test with an example', { board: ['12: 4 ने ✓, 6 ने ✓, 24 ने ✗ || 12: by 4 ✓, by 6 ✓, by 24 ✗', '4: 2 ने ✓, 4 ने ✓, 8 ने ✗ || 4: by 2 ✓, by 4 ✓, by 8 ✗'], again: 'विधान चुकीचे ठरवायला एक उलटे उदाहरण पुरते. 12 ला 4 आणि 6 ने भाग जातो पण 24 ने नाही. || One counter example is enough to break a statement. 12 divides by 4 and 6 but not by 24.' }),
    S('पायरी 2: सहमूळ || Step 2: Co-prime', { board: ['5 व 6 चा मसावि = 1 || HCF of 5 and 6 = 1', 'म्हणून 5 × 6 = 30 ने भाग जातो ✓ || so divisible by 5 × 6 = 30 ✓'] }) ],
  answer: 'म्हणून बरोबर उत्तर B. || So the right answer is B.', tip: 'मसावि 1 असेल तरच दोन विभाजकांचा गुणाकार विभाजक होतो. नाहीतर लसावि घ्या: 4 व 6 चा लसावि 12. || Only when the HCF is 1 is the product a divisor. Otherwise take the LCM: for 4 and 6 it is 12.' }),
step('m7lcmOdd', 'क्रमवार विषम संख्यांचा लसावि || LCM of consecutive odd numbers', 'क्रमवार विषम संख्या सहमूळ: लसावि = गुणाकार || Consecutive odds are co-prime: LCM = product', { title: 'मोठी संख्या || The larger number',
  q: 'दोन क्रमवार विषम संख्यांचा लसावि 5475 आहे. मोठी संख्या कोणती? || The LCM of two consecutive odd numbers is 5475. What is the larger one?', opts: { A: '73', B: '75', C: '77', D: '71' },
  steps: [
    S('पायरी 1: लसावि = गुणाकार || Step 1: LCM = product', { board: ['n × (n + 2) = 5475'], again: 'दोन क्रमवार विषम संख्यांना 1 शिवाय दुसरा सामाईक विभाजक नसतो, म्हणून लसावि म्हणजे सरळ गुणाकार. || Two consecutive odd numbers share no divisor but 1, so the LCM is just the product.' }),
    S('पायरी 2: वर्गमूळाजवळ शोधा || Step 2: Look near the square root', { board: ['74² = 5476', '73 × 75 = 74² − 1 = 5475'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 75. || So the right answer is B, 75.', trap: 'लहान संख्या 73 विचारली नाही, मोठी विचारली आहे. || The question asks for the larger one, not 73.' }),
step('m7stmt', 'संख्यांबाबत विधाने || Statements about numbers', 'प्रत्येक विधान एका उदाहरणाने तपासा || Check each statement with one example', { title: 'अचूक विधान ओळखा || Find the true statement',
  q: 'अचूक विधान ओळखा. || Find the true statement.', opts: { A: 'प्रत्येक पूर्ण संख्या नैसर्गिक संख्या असते || every whole number is natural', B: 'प्रत्येक मूळ संख्या विषम असते || every prime is odd', C: 'प्रत्येक मूळ संख्या नैसर्गिक संख्या असते || every prime is a natural number', D: '1 ही मूळ संख्या आहे || 1 is prime' },
  steps: [
    S('पायरी 1: उलटी उदाहरणे || Step 1: Counter examples', { board: ['A: 0 पूर्ण आहे पण नैसर्गिक नाही ✗ || A: 0 is whole but not natural ✗', 'B: 2 मूळ आणि सम ✗ || B: 2 is prime and even ✗', 'D: 1 ला एकच विभाजक ✗ || D: 1 has only one divisor ✗'], again: 'मूळ संख्येला नेमके दोन विभाजक असतात: 1 आणि ती स्वतः. 1 ला एकच, म्हणून ती मूळ नाही. || A prime has exactly two divisors, 1 and itself. 1 has only one, so it is not prime.' }),
    S('पायरी 2: उरलेले || Step 2: What is left', { board: ['2, 3, 5, 7 ... सर्व 1, 2, 3 ... मध्ये ✓ || 2, 3, 5, 7 ... all lie in 1, 2, 3 ... ✓'] }) ],
  answer: 'म्हणून बरोबर उत्तर C. || So the right answer is C.' }),
step('m7index', 'घातांकाचे नियम || Laws of indices', 'सगळे एकाच पायावर आणा || Bring everything to one base', { title: 'घातांक सोपे करा || Simplify the powers',
  q: '(2⁴)³ ÷ (2⁴ × 4³) = किती? || (2⁴)³ ÷ (2⁴ × 4³) = ?', opts: { A: '2', B: '8', C: '16', D: '4' },
  steps: [
    S('पायरी 1: 4 = 2² || Step 1: 4 = 2²', { board: ['4³ = (2²)³ = 2⁶'], again: 'घाताचा घात असेल तर घातांक गुणायचे: 2 गुणिले 3 म्हणजे 6. || A power of a power multiplies the indices: 2 times 3 is 6.' }),
    S('पायरी 2: वरचा आणि खालचा || Step 2: Top and bottom', { board: ['(2⁴)³ = 2¹²', '2⁴ × 2⁶ = 2¹⁰', '2¹² ÷ 2¹⁰ = 2² = 4'] }) ],
  answer: 'म्हणून बरोबर उत्तर D, 4. || So the right answer is D, 4.', tip: 'गुणाकारात घातांक मिळवा, भागाकारात वजा करा, घाताच्या घातात गुणा. || Add indices when multiplying, subtract when dividing, multiply for a power of a power.' }),
step('m7nested', 'चार क्रमवार संख्यांचा गुणाकार + 1 || Four consecutive numbers times + 1', 'पहिली × शेवटची + 1 || First × last + 1', { title: 'वर्गमूळ काढा || Find the square root',
  q: '√(7 × 8 × 9 × 10 + 1) = किती? || √(7 × 8 × 9 × 10 + 1) = ?', opts: { A: '71', B: '70', C: '72', D: '5041' },
  steps: [
    S('पायरी 1: लहान उदाहरणाने नियम || Step 1: See the rule on a small one', { board: ['1 × 2 × 3 × 4 + 1 = 25 = 5²', '1 × 4 + 1 = 5'], again: 'चार क्रमवार संख्यांच्या गुणाकारात 1 मिळवला की पूर्ण वर्ग मिळतो. त्याचे वर्गमूळ म्हणजे पहिली गुणिले शेवटची अधिक 1. || Four consecutive numbers multiplied, plus 1, is always a perfect square. Its root is first times last plus 1.' }),
    S('पायरी 2: लावा || Step 2: Apply', { board: ['7 × 10 + 1 = 71', 'तपासा: 71² = 5041 = 5040 + 1 || check: 71² = 5041 = 5040 + 1'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 71. || So the right answer is A, 71.', trap: '5041 हे वर्गमूळाच्या आतले आहे, उत्तर नव्हे. || 5041 is the number under the root, not the answer.' }),
step('m7sqFrac', 'वर्गांचा फरक || Difference of squares', 'a² − b² = (a + b)(a − b) || a² − b² = (a + b)(a − b)', { title: 'पटकन गुणाकार || Quick product',
  q: '102 × 98 = किती? || 102 × 98 = ?', opts: { A: '9996', B: '10004', C: '9994', D: '9896' },
  steps: [
    S('पायरी 1: 100 भोवती लिहा || Step 1: Write around 100', { board: ['102 × 98 = (100 + 2)(100 − 2)'], again: 'दोन्ही संख्या 100 पासून सारख्याच अंतरावर आहेत, एक 2 ने पुढे एक 2 ने मागे. || Both are the same distance from 100, one 2 above and one 2 below.' }),
    S('पायरी 2: वर्गांचा फरक || Step 2: Difference of squares', { board: ['100² − 2² = 10000 − 4 = 9996'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 9996. || So the right answer is A, 9996.', tip: 'उलटा उपयोग: (196² − 1) ÷ 197 = 195, कारण 196² − 1 = 197 × 195. || Used the other way: (196² − 1) ÷ 197 = 195, since 196² − 1 = 197 × 195.' }),
step('m7identity', 'नित्यसमानता || Identities', '(a + b)² − (a − b)² = 4ab || (a + b)² − (a − b)² = 4ab', { title: 'विस्तार न करता || Without expanding',
  q: '(7a + 6b)² − (7a − 6b)² = ? || (7a + 6b)² − (7a − 6b)² = ?', opts: { A: '168ab', B: '84ab', C: '0', D: '42ab' },
  steps: [
    S('पायरी 1: दोन्ही विस्तार || Step 1: Both expansions', { board: ['(x + y)² = x² + 2xy + y²', '(x − y)² = x² − 2xy + y²', 'फरक = 4xy || difference = 4xy'], again: 'वर्ग पदे दोन्हीकडे सारखी, ती वजा होऊन जातात. फक्त मधले पद दोनदा उरते. || The square terms are the same in both and cancel. Only the middle term is left, twice.' }),
    S('पायरी 2: लावा || Step 2: Apply', { board: ['4 × 7a × 6b = 168ab'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 168ab. || So the right answer is A, 168ab.', trap: '2 × 7 × 6 = 84 घेऊ नका, 4 ने गुणायचे. || Do not take 2 × 7 × 6 = 84; multiply by 4.' }),
step('m7factor', 'अवयव पाडणे || Factorising', 'कोणती नित्यसमानता लागते ते ओळखा || Spot which identity fits', { title: 'घनांचा फरक || Difference of cubes',
  q: 'a³ − 8b³ चे अवयव कोणते? || Factorise a³ − 8b³.', opts: { A: '(a − 2b)(a² + 2ab + 4b²)', B: '(a − 2b)(a² − 2ab + 4b²)', C: '(a − 2b)³', D: '(a + 2b)(a² − 2ab + 4b²)' },
  steps: [
    S('पायरी 1: घन ओळखा || Step 1: Spot the cubes', { board: ['8b³ = (2b)³', 'x³ − y³ = (x − y)(x² + xy + y²)'] }),
    S('पायरी 2: लावा || Step 2: Apply', { board: ['x = a, y = 2b', '(a − 2b)(a² + 2ab + 4b²)'], again: 'पहिल्या कंसात वजा, दुसऱ्या कंसात मधले पद अधिक. घनांच्या बेरजेत उलट: पहिल्यात अधिक, मधले वजा. || Minus in the first bracket, plus for the middle term. For a sum of cubes it flips: plus first, minus in the middle.' }) ],
  answer: 'म्हणून बरोबर उत्तर A. || So the right answer is A.', tip: 'वर्गांचा फरक: 4a² − b²/25 = (2a + b/5)(2a − b/5). || Difference of squares: 4a² − b²/25 = (2a + b/5)(2a − b/5).' }),
step('m7perfect', 'पूर्ण वर्ग || Perfect square', 'मधले पद = 2 × पहिले × शेवटचे || Middle term = 2 × first × last', { title: 'पूर्ण वर्ग ओळखा || Spot the perfect square',
  q: 'x² − 14xy + 49y² = ? || x² − 14xy + 49y² = ?', opts: { A: '(x + 7y)²', B: '(x − 7y)²', C: '(x − 7y)(x + 7y)', D: '(x − 49y)²' },
  steps: [
    S('पायरी 1: टोकांची वर्गमुळे || Step 1: Roots of the ends', { board: ['x² → x', '49y² → 7y'] }),
    S('पायरी 2: मधले पद तपासा || Step 2: Check the middle', { board: ['2 × x × 7y = 14xy ✓', 'चिन्ह वजा → (x − 7y)² || sign minus → (x − 7y)²'], again: 'मधल्या पदाचे चिन्ह कंसात जाते. मधले पद वजा तर कंसात वजा. || The sign of the middle term goes into the bracket. Minus in the middle means minus inside.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, (x − 7y)². || So the right answer is B, (x − 7y)².' }),
step('m7polyDeg', 'बहुपदीची कोटी || Degree of a polynomial', 'सर्वात मोठा घातांक म्हणजे कोटी || The highest power is the degree', { title: 'कोटी किती || What is the degree',
  q: '4x³ − 2x⁵ + 7x + 9 या बहुपदीची कोटी किती? || What is the degree of 4x³ − 2x⁵ + 7x + 9?', opts: { A: '3', B: '9', C: '5', D: '4' },
  steps: [
    S('पायरी 1: घातांक लिहा || Step 1: List the powers', { board: ['4x³ → 3', '−2x⁵ → 5', '7x → 1', '9 → 0'] }),
    S('पायरी 2: सहगुणक रूप || Step 2: Coefficient form', { board: ['x⁵ पासून खाली: (−2, 0, 4, 0, 7, 9) || from x⁵ down: (−2, 0, 4, 0, 7, 9)'], again: 'सहगुणक रूप लिहिताना मोठ्या घातापासून सुरू करा, आणि नसलेल्या घातासाठी 0 लिहा. || In coefficient form start from the highest power and write 0 for a missing power.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, 5. || So the right answer is C, 5.', trap: 'पहिल्या पदाचा घातांक 3 कोटी नाही. सर्वात मोठा घातांक पाहा. || The first term power 3 is not the degree. Look for the highest.' }),
step('m7polyAdd', 'बहुपदींची बेरीज-वजाबाकी || Adding and subtracting polynomials', 'सजातीय पदे एकाखाली एक || Like terms one under another', { title: 'कोणती राशी मिळवावी || What must be added',
  q: '2x² − 3x + 1 मध्ये कोणती राशी मिळवल्यास 7x² − x + 7 येईल? || What must be added to 2x² − 3x + 1 to get 7x² − x + 7?', opts: { A: '5x² − 4x + 6', B: '5x² + 2x + 6', C: '9x² − 4x + 8', D: '5x² + 2x + 8' },
  steps: [
    S('पायरी 1: वजाबाकी || Step 1: Subtract', { board: ['मिळवायची = उत्तर − दिलेली || to add = result − given', '(7x² − x + 7) − (2x² − 3x + 1)'], again: '5 मध्ये किती मिळवले की 8 होतात? 8 − 5. तसेच इथे. || What is added to 5 to make 8? 8 − 5. Same here.' }),
    S('पायरी 2: सजातीय पदे || Step 2: Like terms', { board: ['x²: 7 − 2 = 5', 'x: −1 − (−3) = 2', 'संख्या: 7 − 1 = 6 || number: 7 − 1 = 6'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 5x² + 2x + 6. || So the right answer is B, 5x² + 2x + 6.', trap: 'कंस काढताना प्रत्येक चिन्ह बदला: −(−3x) = +3x. || Every sign changes when the bracket opens: −(−3x) = +3x.' }),
step('m7value', 'राशीची किंमत || Value of an expression', 'अक्षरांऐवजी कंसात संख्या घाला || Put numbers in brackets for letters', { title: 'किंमत काढा || Find the value',
  q: 'x = −3, y = 4, z = 1/2 असेल तर 5x − 2y + 4z ची किंमत किती? || If x = −3, y = 4, z = 1/2, find 5x − 2y + 4z.', opts: { A: '−21', B: '−25', C: '9', D: '−19' },
  steps: [
    S('पायरी 1: कंसात किंमत || Step 1: Values in brackets', { board: ['5(−3) − 2(4) + 4(1/2)'], again: 'ऋण संख्या नेहमी कंसात घाला, म्हणजे चिन्ह चुकत नाही. || Always put a negative number in brackets so the sign is not lost.' }),
    S('पायरी 2: सोडवा || Step 2: Work it out', { board: ['−15 − 8 + 2 = −21'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, −21. || So the right answer is A, −21.' }),
step('m7linear', 'समीकरण सोडवणे || Solving an equation', 'दोन्ही बाजूंना तीच क्रिया || Same operation on both sides', { title: 'x काढा || Find x',
  q: '(8x + 12) ÷ 3 = 20 तर x = किती? || If (8x + 12) ÷ 3 = 20, find x.', opts: { A: '6', B: '7', C: '5', D: '8' },
  steps: [
    S('पायरी 1: 3 ने गुणा || Step 1: Multiply by 3', { board: ['8x + 12 = 60'], again: 'तराजू समतोल ठेवायचा: एका बाजूला 3 ने गुणले तर दुसऱ्या बाजूलाही. || Keep the scale balanced: multiply one side by 3, the other side too.' }),
    S('पायरी 2: 12 वजा, 8 ने भागा || Step 2: Take 12, divide by 8', { board: ['8x = 48', 'x = 6'] }),
    S('पायरी 3: तपासा || Step 3: Check', { board: ['(48 + 12) ÷ 3 = 20 ✓'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 6. || So the right answer is A, 6.', tip: 'वेळ कमी असेल तर पर्याय घालून पाहा. || Short of time? Put the options in and check.' }),
]);
