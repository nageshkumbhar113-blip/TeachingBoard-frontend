const { placeChart, step, saveBoth } = require('./lib.cjs');
const ch = (mr, en, d, hi) => placeChart(mr, d, hi) + ' || ' + placeChart(en, d, hi);
const grid = n => { let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n * 22 + 8} ${n * 22 + 8}" width="${n * 22 + 8}" height="${n * 22 + 8}">`; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += `<circle cx="${15 + j * 22}" cy="${15 + i * 22}" r="8" fill="${i === 0 ? '#1c7ed6' : '#f59f00'}"/>`; return s + '</svg>'; };
const L = [
// ── मूलभूत क्रिया ──
step('divLayout', 'भागाकाराच्या मांडणीत गाळलेला अंक || A missing digit in a division', 'भाज्य = भाजक × भागाकार + बाकी || Dividend = divisor × quotient + remainder', { title: 'भागाकारात □ शोधा || Find □ in the division',
  q: '□56 ÷ 4 = 139, बाकी 0. तर □ च्या जागी कोणता अंक? || □56 ÷ 4 = 139, remainder 0. Which digit is □?', opts: { A: '4', B: '5', C: '6', D: '3' },
  steps: [
    { h: 'पायरी 1: नियम || Step 1: The rule', board: ['भाज्य = भाजक × भागाकार + बाकी || dividend = divisor × quotient + remainder'], again: 'भागाकार तपासताना आपण उलटा गुणाकार करतो. तोच इथे वापरायचा. || To check a division we multiply back. Use the same here.' },
    { h: 'पायरी 2: गुणाकार करा || Step 2: Multiply', board: ['4 × 139 + 0', '= 556', '□56 = 556, □ = 5'] } ],
  answer: 'म्हणून बरोबर उत्तर B, 5. || So the right answer is B, 5.', tip: 'मांडणीत अंक शोधण्यापेक्षा उलटा गुणाकार जलद. || Multiplying back is faster than guessing digits.' }),
step('colPuzzle', 'बेरजेच्या मांडणीत □ आणि △ || □ and △ in an addition', 'एककापासून हातच्यासह || From the units, with the carry', { title: 'अंक-कोडे || Digit puzzle',
  q: '□47 + 3△8 = 925 तर □ आणि △ अनुक्रमे कोणते? || If □47 + 3△8 = 925, what are □ and △?', opts: { A: '5 आणि 7 || 5 and 7', B: '6 आणि 7 || 6 and 7', C: '5 आणि 8 || 5 and 8', D: '4 आणि 7 || 4 and 7' },
  steps: [
    { h: 'पायरी 1: एकक || Step 1: Units', board: ['7 + 8 = 15', 'लिहा 5, हातचा 1 || write 5, carry 1'] },
    { h: 'पायरी 2: दशक || Step 2: Tens', board: ['4 + △ + 1 = 12', '△ = 7, हातचा 1 || △ = 7, carry 1'], say: ['उत्तराच्या दशकात 2 आहे. 4 अधिक 1 म्हणजे 5, 2 मिळवायला 12 पर्यंत जावे लागते, म्हणून △ 7. || The tens digit of the answer is 2. 4 plus 1 is 5; to get 2 we must reach 12, so △ is 7.'], again: '5 अधिक △ चा शेवटचा अंक 2 हवा. 5 अधिक 7 म्हणजे 12, शेवटी 2. || 5 plus △ must end in 2. 5 plus 7 is 12, which ends in 2.' },
    { h: 'पायरी 3: शतक || Step 3: Hundreds', board: ['□ + 3 + 1 = 9', '□ = 5', 'तपासा: 547 + 378 = 925 || check: 547 + 378 = 925'] } ],
  answer: 'म्हणून बरोबर उत्तर A, 5 आणि 7. || So the right answer is A, 5 and 7.', trap: 'हातचा विसरला तर △ 8 आणि □ 6 येतात. || Forgetting the carry gives △ 8 and □ 6.' }),
step('sqStory', 'वर्गसंख्येची गोष्ट || A square-number story', 'जितके मित्र तितके प्रत्येकाला || As many each as there are friends', { title: 'मित्र आणि पेने || Friends and pens',
  q: 'काही मित्रांपैकी प्रत्येकाला मित्रांच्या संख्येइतकी पेने दिली. एकूण 64 पेने लागली. मित्र किती? || Each of some friends got as many pens as there were friends. 64 pens were used. How many friends?', opts: { A: '32', B: '16', C: '8', D: '6' },
  steps: [
    { h: 'पायरी 1: चित्र || Step 1: The picture', svg: grid(8), say: ['प्रत्येक ओळ म्हणजे एक मित्र आणि त्याची पेने. मित्र जितके, तितक्या ओळी आणि प्रत्येक ओळीत तितकीच पेने. म्हणून चौरस बनतो. || Each row is one friend and his pens. As many rows as friends, and as many pens in each row. So it makes a square.'], again: '3 मित्र असते तर प्रत्येकाला 3, एकूण 3 गुणिले 3, 9. म्हणजे मित्रांची संख्या गुणिले तीच संख्या. || With 3 friends, each gets 3, total 3 times 3, 9. Friends times the same number.' },
    { h: 'पायरी 2: कोणत्या संख्येचा वर्ग 64 || Step 2: Which number squared is 64', board: ['मित्र × मित्र = 64 || friends × friends = 64', '8 × 8 = 64', 'मित्र = 8 || friends = 8'] } ],
  answer: 'म्हणून बरोबर उत्तर C, 8. || So the right answer is C, 8.', trap: '64 ला 2 ने भागून 32 घेऊ नका. इथे वर्गमूळ हवे. || Do not halve 64 to 32. We need the square root here.' }),
step('opErr', 'क्रियेतील चूक || A wrong operation', 'आधी मूळ संख्या शोधा || Find the number first', { title: 'मिळवायच्या ऐवजी गुणले || Multiplied instead of adding',
  q: 'एका संख्येत 80 मिळवायचे होते, पण चुकून 80 ने गुणले आणि उत्तर 1,600 आले. बरोबर उत्तर किती? || 80 had to be added to a number, but it was multiplied by 80 by mistake and the answer was 1,600. What is the right answer?', opts: { A: '1,520', B: '100', C: '1,680', D: '20' },
  steps: [
    { h: 'पायरी 1: मूळ संख्या || Step 1: The number', board: ['संख्या × 80 = 1,600 || number × 80 = 1,600', 'संख्या = 1,600 ÷ 80 = 20 || number = 1,600 ÷ 80 = 20'], again: 'चुकीची क्रिया उलटी करा. गुणले होते म्हणून भागा. || Undo the wrong step. It was multiplied, so divide.' },
    { h: 'पायरी 2: बरोबर क्रिया || Step 2: The right operation', board: ['20 + 80 = 100'] } ],
  answer: 'म्हणून बरोबर उत्तर B, 100. || So the right answer is B, 100.', trap: '1,600 मध्ये 80 मिळवू नका किंवा वजा करू नका. आधी मूळ संख्या काढा. || Do not add or subtract 80 to 1,600. Find the number first.' }),
step('bodmas', 'कंसाचा नियम (BODMAS) || The order of operations (BODMAS)', 'आधी भाग-गुणाकार, मग बेरीज-वजाबाकी || Divide and multiply first, then add and subtract', { title: 'क्रियांचा क्रम || Order of operations',
  q: 'सोडवा: 14 ÷ 2 + 7 × 5 = ? || Solve: 14 ÷ 2 + 7 × 5 = ?', opts: { A: '70', B: '42', C: '49', D: '35' },
  steps: [
    { h: 'पायरी 1: क्रम || Step 1: The order', board: ['कंस, घात, भागाकार, गुणाकार, बेरीज, वजाबाकी || brackets, orders, divide, multiply, add, subtract'], again: 'डावीकडून सरळ जाऊ नका. आधी भाग आणि गुणाकार, ते संपले की बेरीज आणि वजाबाकी. || Do not just go left to right. Divide and multiply first, then add and subtract.' },
    { h: 'पायरी 2: सोडवा || Step 2: Solve', board: ['14 ÷ 2 = 7', '7 × 5 = 35', '7 + 35 = 42'] } ],
  answer: 'म्हणून बरोबर उत्तर B, 42. || So the right answer is B, 42.', trap: 'डावीकडून सरळ केले, 7 अधिक 7 म्हणजे 14, गुणिले 5, तर 70 येते. तो सापळा. || Going straight left to right, 7 plus 7 is 14, times 5, gives 70. That is the trap.' }),
step('missing', 'गाळलेली संख्या || The missing number', 'उलटी क्रिया || The opposite operation', { title: 'गाळलेली संख्या || Missing number',
  q: '90929 − □ = 38492 तर □ = ? || If 90929 − □ = 38492, then □ = ?', opts: { A: '52437', B: '52537', C: '1,29,421', D: '52447' },
  steps: [
    { h: 'पायरी 1: उलटी क्रिया || Step 1: Opposite operation', board: ['मोठी − □ = लहान → □ = मोठी − लहान || big − □ = small → □ = big − small'], again: '10 − □ = 3 असेल तर □ = 10 − 3 = 7. तसेच मोठ्या संख्यांचे. || If 10 − □ = 3 then □ = 10 − 3 = 7. The same with big numbers.' },
    { h: 'पायरी 2: वजाबाकी || Step 2: Subtract', board: ['90929 − 38492 = 52437', 'तपासा: 38492 + 52437 = 90929 || check: 38492 + 52437 = 90929'] } ],
  answer: 'म्हणून बरोबर उत्तर A, 52437. || So the right answer is A, 52437.', trap: 'दोन्ही मिळवले तर पर्याय C येतो. || Adding them gives option C.' }),
step('divRem', 'भाज्य, भाजक, भागाकार, बाकी || Dividend, divisor, quotient, remainder', 'भाज्य = भाजक × भागाकार + बाकी || Dividend = divisor × quotient + remainder', { title: 'भाज्य शोधा || Find the dividend',
  q: 'भाजक 17, भागाकार 201, बाकी 11 असेल तर भाज्य किती? || If the divisor is 17, quotient 201 and remainder 11, what is the dividend?', opts: { A: '3417', B: '3428', C: '3406', D: '229' },
  steps: [
    { h: 'पायरी 1: नियम || Step 1: The rule', board: ['भाज्य = भाजक × भागाकार + बाकी || dividend = divisor × quotient + remainder'], again: '7 ला 2 ने भागले तर भागाकार 3, बाकी 1. आणि 2 गुणिले 3 अधिक 1 म्हणजे 7. || 7 divided by 2 is 3, remainder 1. And 2 times 3 plus 1 is 7.' },
    { h: 'पायरी 2: किंमती घाला || Step 2: Put the values', board: ['17 × 201 = 3417', '3417 + 11 = 3428'] } ],
  answer: 'म्हणून बरोबर उत्तर B, 3428. || So the right answer is B, 3428.', trap: 'बाकी मिळवायला विसरलात तर 3417, पर्याय A. || Forgetting the remainder gives 3417, option A.' }),
step('crypt', 'गुणाकारातला ★ || The ★ in a product', 'पर्याय घालून तपासा || Try the options', { title: 'अंक-कोडे ★ || Star puzzle',
  q: '3★ × 3 = 10★. सगळीकडे ★ च्या जागी एकच अंक आहे. तो कोणता? || 3★ × 3 = 10★. The same digit is in place of every ★. Which digit?', opts: { A: '4', B: '6', C: '5', D: '7' },
  steps: [
    { h: 'पायरी 1: अंदाज || Step 1: Estimate', board: ['30 × 3 = 90, 39 × 3 = 117', 'उत्तर 100 ते 109 मध्ये || the answer is between 100 and 109'] },
    { h: 'पायरी 2: पर्याय तपासा || Step 2: Check the options', board: ['34 × 3 = 102', '35 × 3 = 105 ✓', '36 × 3 = 108'], say: ['★ म्हणजे 5 घेतले तर 35 गुणिले 3 म्हणजे 105, आणि शेवटीही 5. जुळले. || With ★ as 5, 35 times 3 is 105, which also ends in 5. It fits.'], again: 'दोन्ही ★ सारखे हवेत. 36 गुणिले 3 म्हणजे 108, पण ★ 6 असेल तर शेवटी 6 हवा, 8 नाही. || Both ★ must be the same. 36 times 3 is 108, but then the end should be 6, not 8.' } ],
  answer: 'म्हणून बरोबर उत्तर C, 5. || So the right answer is C, 5.' }),
step('stmt', 'बरोबर विधान ओळखा || Find the true statement', 'प्रत्येक विधान एकेक तपासा || Check each statement', { title: 'अचूक विधान || True statement',
  q: 'खालीलपैकी बरोबर विधान कोणते? || Which statement is true?', opts: { A: 'सर्वात लहान मूळ संख्या 1 आहे. || The smallest prime number is 1.', B: '0 ही सर्वात लहान विषम संख्या आहे. || 0 is the smallest odd number.', C: 'वर्तुळाचा व्यास त्रिज्येच्या दुप्पट असतो. || The diameter of a circle is twice its radius.', D: 'चौरसाला तीन बाजू असतात. || A square has three sides.' },
  steps: [
    { h: 'पायरी 1: प्रत्येक विधान तपासा || Step 1: Check each one', board: ['A: सर्वात लहान मूळ संख्या 2, चूक || A: the smallest prime is 2, false', 'B: 0 सम आहे, चूक || B: 0 is even, false', 'C: व्यास = 2 × त्रिज्या, बरोबर || C: diameter = 2 × radius, true', 'D: चौरसाला 4 बाजू, चूक || D: a square has 4 sides, false'], again: 'प्रत्येक विधानाबद्दल स्वतःला विचारा: हे नेहमी खरे आहे का? एक उदाहरण उलटे आले तर ते चूक. || For each statement ask: is it always true? One example against it makes it false.' } ],
  answer: 'म्हणून बरोबर उत्तर C. || So the right answer is C.', tip: 'चूक विधाने आधी खोडा, उरलेले बरोबर. || Strike out the false ones first; what is left is true.' }),
step('unitDigit', 'गुणाकाराचा एकक अंक || The units digit of a product', 'फक्त एकक अंक गुणा || Multiply only the units digits', { title: 'एकक अंक || Units digit',
  q: '23 × 47 × 61 या गुणाकाराचा एकक अंक कोणता? || What is the units digit of 23 × 47 × 61?', opts: { A: '3', B: '1', C: '7', D: '9' },
  steps: [
    { h: 'पायरी 1: फक्त एकक अंक || Step 1: Only the units digits', board: ['3, 7, 1'], say: ['गुणाकाराचा एकक अंक फक्त एकक अंकांवर ठरतो. बाकीचे अंक गुणायची गरज नाही. || The units digit of a product depends only on the units digits. No need to multiply the rest.'], again: '13 गुणिले 12 म्हणजे 156, आणि 3 गुणिले 2 म्हणजे 6. दोन्हींचा शेवटचा अंक 6. || 13 times 12 is 156, and 3 times 2 is 6. Both end in 6.' },
    { h: 'पायरी 2: गुणा || Step 2: Multiply', board: ['3 × 7 = 21, एकक 1 || 3 × 7 = 21, units 1', '1 × 1 = 1'] } ],
  answer: 'म्हणून बरोबर उत्तर B, 1. || So the right answer is B, 1.' }),
step('letterCrypt', 'अक्षर-कोडे || Letter puzzle', 'दोन अंकी संख्या = 10 × दशक + एकक || A two-digit number = 10 × tens + units', { title: 'अब + बअ || AB + BA',
  q: 'अब + बअ = 121. येथे अ आणि ब वेगवेगळे अंक आहेत. तर अ + ब = ? || AB + BA = 121, where A and B are different digits. Find A + B.', opts: { A: '10', B: '11', C: '12', D: '9' },
  steps: [
    { h: 'पायरी 1: संख्या उघडून लिहा || Step 1: Open the numbers', board: ['अब = 10 × अ + ब || AB = 10 × A + B', 'बअ = 10 × ब + अ || BA = 10 × B + A', 'बेरीज = 11 × (अ + ब) || sum = 11 × (A + B)'], again: '34 म्हणजे 3 दशक आणि 4 एकक, म्हणजे 30 अधिक 4. तसेच अब. || 34 is 3 tens and 4 units, 30 plus 4. AB is the same.' },
    { h: 'पायरी 2: भागा || Step 2: Divide', board: ['11 × (अ + ब) = 121 || 11 × (A + B) = 121', 'अ + ब = 11 || A + B = 11', 'उदा. 38 + 83 = 121 || e.g. 38 + 83 = 121'] } ],
  answer: 'म्हणून बरोबर उत्तर B, 11. || So the right answer is B, 11.' }),
// ── दशांश ──
step('decCompare', 'दशांशांची तुलना || Comparing decimals', 'अंकांची संख्या सारखी करा || Make the digits equal', { title: 'सर्वात मोठा दशांश || The greatest decimal',
  q: 'खालीलपैकी सर्वात मोठी संख्या कोणती? || Which is the greatest?', opts: { A: '0.729', B: '0.73', C: '0.7', D: '0.079' },
  steps: [
    { h: 'पायरी 1: शेवटी शून्य घालून सारखे करा || Step 1: Add zeros to make them equal', board: ['0.729', '0.730', '0.700', '0.079'], say: ['दशांशानंतर शेवटी शून्य घातल्याने किंमत बदलत नाही. म्हणून सगळे तीन अंकांचे करा. || Zeros at the end after the point do not change the value. So make all of them three digits.'], again: '0.7 म्हणजे 7 दशांश, म्हणजे 70 शतांश, म्हणजे 700 सहस्रांश. तीच किंमत. || 0.7 is 7 tenths, that is 70 hundredths, that is 700 thousandths. The same value.' },
    { h: 'पायरी 2: पूर्ण संख्येसारखी तुलना || Step 2: Compare like whole numbers', board: ['730 > 729 > 700 > 79'] } ],
  answer: 'म्हणून बरोबर उत्तर B, 0.73. || So the right answer is B, 0.73.', trap: 'जास्त अंक म्हणजे मोठी संख्या नाही. 0.729 हे 0.73 पेक्षा लहान. || More digits does not mean bigger. 0.729 is smaller than 0.73.' }),
step('decOrder', 'दशांशांचा क्रम आणि फरक || Order and difference of decimals', 'पूर्णांक, मग दशांश, मग शतांश || Whole part, then tenths, then hundredths', { title: 'चढता क्रम || Ascending order',
  q: '6.039, 6.379, 6.207, 6.306 चढत्या क्रमाने लावल्यास पहिली व शेवटची संख्या यांचा फरक किती? || Arrange 6.039, 6.379, 6.207, 6.306 in ascending order. What is the difference between the first and the last?', opts: { A: '0.34', B: '0.267', C: '0.073', D: '0.168' },
  steps: [
    { h: 'पायरी 1: क्रम || Step 1: Order', board: ['सगळ्यांचा पूर्णांक 6 || all have 6 as the whole part', 'दशांश अंक: 0, 2, 3, 3 || tenths: 0, 2, 3, 3', '6.039, 6.207, 6.306, 6.379'], again: '6.306 आणि 6.379 चा दशांश अंक 3 सारखा. मग शतांश पाहा: 0 आणि 7. म्हणून 6.306 लहान. || 6.306 and 6.379 have the same tenths, 3. Then look at hundredths: 0 and 7. So 6.306 is smaller.' },
    { h: 'पायरी 2: फरक || Step 2: Difference', board: ['6.379 − 6.039', '= 0.340 = 0.34'] } ],
  answer: 'म्हणून बरोबर उत्तर A, 0.34. || So the right answer is A, 0.34.' }),
step('decExpand', 'दशांश विस्तारित रूप || Decimal expanded form', 'प्रत्येक भाग त्याच्या घरात || Each part in its place', { title: 'विस्तारित रूपातून संख्या || Number from the expanded form',
  q: '4 दशांश + 5 एकक + 6 शतांश + 9 दशक = ? || 4 tenths + 5 units + 6 hundredths + 9 tens = ?', opts: { A: '45.69', B: '95.64', C: '95.46', D: '59.46' },
  steps: [
    { h: 'पायरी 1: तक्त्यात मांडा || Step 1: Put in the chart', svg: ch(['दशक', 'एकक', '.', 'दशांश', 'शतांश'], ['Tens', 'Units', '.', 'Tenths', 'Hundredths'], ['9', '5', '.', '4', '6'], []), say: ['दशकात 9, एककात 5, मग दशांश चिन्ह, दशांशात 4, शतांशात 6. || 9 in tens, 5 in units, then the point, 4 in tenths, 6 in hundredths.'], again: 'दिलेला क्रम उलटसुलट आहे. प्रत्येक भागाचे घर पाहा, क्रम पाहू नका. || The order given is mixed. Look at each part’s place, not the order.' },
    { h: 'पायरी 2: संख्या || Step 2: The number', board: ['95.46'] } ],
  answer: 'म्हणून बरोबर उत्तर C, 95.46. || So the right answer is C, 95.46.', trap: 'दिलेल्या क्रमाने अंक लिहिले तर 45.69 येते. || Writing the digits in the given order gives 45.69.' }),
step('decAddSub', 'दशांशांची बेरीज || Adding decimals', 'दशांश चिन्ह एका खाली एक || Points one below the other', { title: 'दशांश बेरीज || Decimal addition',
  q: '471.37 + 8.029 = ? || 471.37 + 8.029 = ?', opts: { A: '479.399', B: '551.66', C: '479.4', D: '480.399' },
  steps: [
    { h: 'पायरी 1: मांडणी || Step 1: Set it out', board: ['471.370', '+ 8.029'], say: ['दशांश चिन्ह एका खाली एक ठेवा आणि रिकाम्या घरात 0 घाला. || Keep the points one below the other and put 0 in the empty place.'], again: '8.029 मधला 8 एककाचा आहे, म्हणून तो 471 मधल्या 1 च्या खाली येतो, 7 च्या खाली नाही. || The 8 in 8.029 is units, so it goes under the 1 of 471, not under the 7.' },
    { h: 'पायरी 2: बेरीज || Step 2: Add', board: ['471.370 + 8.029 = 479.399'] } ],
  answer: 'म्हणून बरोबर उत्तर A, 479.399. || So the right answer is A, 479.399.', trap: 'शेवटचे अंक एका खाली एक लावले तर पर्याय B सारखे चुकीचे उत्तर येते. || Lining up the last digits gives a wrong answer like option B.' }),
step('rupee', 'रुपये-पैसे || Rupees and paise', 'प्रत्येक वस्तूचा खर्च, मग बेरीज || Each item’s cost, then add', { title: 'एकूण खर्च || Total cost',
  q: '8.25 रुपये दराने 5 पेन आणि 3.25 रुपये दराने 3 पेन्सिली घेतल्या. एकूण खर्च किती? || 5 pens at 8.25 rupees each and 3 pencils at 3.25 rupees each were bought. What is the total cost?', opts: { A: '50.25 रुपये || 50.25 rupees', B: '51 रुपये || 51 rupees', C: '11.50 रुपये || 11.50 rupees', D: '49.75 रुपये || 49.75 rupees' },
  steps: [
    { h: 'पायरी 1: पेन || Step 1: Pens', board: ['8.25 × 5 = 41.25'], again: '8 रुपये गुणिले 5 म्हणजे 40, आणि 25 पैसे गुणिले 5 म्हणजे 1.25. एकूण 41.25. || 8 rupees times 5 is 40, and 25 paise times 5 is 1.25. Total 41.25.' },
    { h: 'पायरी 2: पेन्सिली || Step 2: Pencils', board: ['3.25 × 3 = 9.75'] },
    { h: 'पायरी 3: बेरीज || Step 3: Add', board: ['41.25 + 9.75 = 51.00'] } ],
  answer: 'म्हणून बरोबर उत्तर B, 51 रुपये. || So the right answer is B, 51 rupees.', trap: 'फक्त दोन दर मिळवले तर 11.50 येतो, पर्याय C. || Adding just the two rates gives 11.50, option C.' }),
// ── विभाज्यता ──
step('divisors', 'विभाजकांची बेरीज || Sum of factors', 'जोड्या लावा || Make pairs', { title: 'विभाजक || Factors',
  q: '96 च्या सर्व विभाजकांची बेरीज किती? || What is the sum of all factors of 96?', opts: { A: '156', B: '252', C: '248', D: '192' },
  steps: [
    { h: 'पायरी 1: जोड्या || Step 1: Pairs', board: ['1 × 96, 2 × 48, 3 × 32', '4 × 24, 6 × 16, 8 × 12'], say: ['गुणाकार 96 येईल अशा जोड्या लावा. 1 पासून सुरू करा. 8 नंतर 12 येतो, म्हणजे जोड्या पूर्ण. || Make pairs whose product is 96. Start from 1. After 8 comes 12, so the pairs are complete.'], again: 'प्रत्येक विभाजकाला एक जोडीदार असतो. लहानाकडून जात मोठ्या जोडीदाराला भेटलो की थांबायचे. || Every factor has a partner. Going up from the small ones, stop when you meet the big partner.' },
    { h: 'पायरी 2: बेरीज || Step 2: Add', board: ['1 + 2 + 3 + 4 + 6 + 8 = 24', '96 + 48 + 32 + 24 + 16 + 12 = 228', '24 + 228 = 252'] } ],
  answer: 'म्हणून बरोबर उत्तर B, 252. || So the right answer is B, 252.', trap: '1 आणि 96 स्वतः विसरू नका. || Do not forget 1 and 96 themselves.' }),
step('divisible', 'विभाज्यतेची कसोटी || Divisibility test', '9 ची कसोटी: अंकांची बेरीज || Test of 9: sum of digits', { title: '9 ने भाग जातो का || Divisible by 9?',
  q: 'खालीलपैकी कोणत्या संख्येला 9 ने निःशेष भाग जातो? || Which number is divisible by 9?', opts: { A: '41,005', B: '40,005', C: '40,105', D: '40,015' },
  steps: [
    { h: 'पायरी 1: कसोटी || Step 1: The test', board: ['अंकांची बेरीज 9 ने विभाज्य → संख्या 9 ने विभाज्य || digit sum divisible by 9 → number divisible by 9'] },
    { h: 'पायरी 2: प्रत्येक पर्याय || Step 2: Each option', board: ['41,005: 4 + 1 + 5 = 10', '40,005: 4 + 5 = 9 ✓', '40,105: 10', '40,015: 10'], again: 'शून्य मिळवले तरी बेरीज बदलत नाही, म्हणून फक्त शून्य नसलेले अंक मिळवा. || Zeros do not change the sum, so add only the non-zero digits.' } ],
  answer: 'म्हणून बरोबर उत्तर B, 40,005. || So the right answer is B, 40,005.', tip: '3 ची कसोटी पण अशीच: अंकांची बेरीज 3 ने विभाज्य. || The test of 3 is the same: the digit sum divisible by 3.' }),
step('multNth', 'पटींमध्ये ठरावीक स्थान || A given position among multiples', 'आधी पहिली पट शोधा || Find the first multiple first', { title: '100 पुढील पटी || Multiples after 100',
  q: '100 पेक्षा मोठ्या आणि 16 ने विभाज्य संख्या चढत्या क्रमाने लावल्यास तिसरी संख्या कोणती? || Among numbers greater than 100 that are divisible by 16, in ascending order, which is third?', opts: { A: '128', B: '144', C: '112', D: '160' },
  steps: [
    { h: 'पायरी 1: 100 च्या पुढची पहिली पट || Step 1: The first multiple after 100', board: ['100 ÷ 16 = 6, बाकी 4 || 100 ÷ 16 = 6, remainder 4', '16 × 7 = 112'], again: '16 चे पाढे म्हणा: 16, 32, 48, 64, 80, 96, 112. 96 हा 100 च्या खाली, 112 वर. || Say the 16 table: 16, 32, 48, 64, 80, 96, 112. 96 is below 100, 112 above.' },
    { h: 'पायरी 2: तिसरी || Step 2: The third', board: ['112, 128, 144'] } ],
  answer: 'म्हणून बरोबर उत्तर B, 144. || So the right answer is B, 144.', trap: '112 ही पहिली आहे, तिसरी नाही. || 112 is the first, not the third.' }),
step('primePair', 'जोडमूळ संख्या || Twin primes', 'दोन्ही मूळ आणि फरक 2 || Both prime, difference 2', { title: 'जोडमूळ जोडी || A twin-prime pair',
  q: 'खालीलपैकी जोडमूळ संख्यांची जोडी कोणती? || Which pair is a twin-prime pair?', opts: { A: '7, 9', B: '9, 11', C: '5, 7', D: '13, 17' },
  steps: [
    { h: 'पायरी 1: अर्थ || Step 1: Meaning', board: ['दोन्ही मूळ संख्या आणि फरक 2 || both prime and the difference is 2'] },
    { h: 'पायरी 2: तपासा || Step 2: Check', board: ['7, 9: 9 मूळ नाही || 7, 9: 9 is not prime', '9, 11: 9 मूळ नाही || 9, 11: 9 is not prime', '5, 7: दोन्ही मूळ, फरक 2 ✓ || 5, 7: both prime, difference 2 ✓', '13, 17: फरक 4 || 13, 17: difference 4'], again: 'दोन्ही अटी हव्यात. 13 आणि 17 दोन्ही मूळ आहेत, पण फरक 4 आहे. || Both conditions are needed. 13 and 17 are both prime, but the difference is 4.' } ],
  answer: 'म्हणून बरोबर उत्तर C, 5 आणि 7. || So the right answer is C, 5 and 7.', tip: 'सहमूळ संख्या म्हणजे ज्यांचा सामाईक विभाजक फक्त 1, उदा. 8 आणि 9. || Co-primes have only 1 as a common factor, e.g. 8 and 9.' }),
step('primeCount', 'मूळ संख्या मोजणे || Counting primes', 'दहा दहाच्या गटात मोजा || Count ten by ten', { title: '1 ते 30 मधील मूळ संख्या || Primes from 1 to 30',
  q: '1 ते 30 मध्ये किती मूळ संख्या आहेत? || How many prime numbers are there from 1 to 30?', opts: { A: '11', B: '9', C: '10', D: '12' },
  steps: [
    { h: 'पायरी 1: गटाने लिहा || Step 1: Write group by group', board: ['1 ते 10: 2, 3, 5, 7 || 1 to 10: 2, 3, 5, 7', '11 ते 20: 11, 13, 17, 19 || 11 to 20: 11, 13, 17, 19', '21 ते 30: 23, 29 || 21 to 30: 23, 29'], again: 'प्रत्येक संख्येला 2, 3, 5 ने भाग जातो का पाहा. 21 ला 3 ने, 25 ला 5 ने, 27 ला 3 ने भाग जातो, म्हणून त्या मूळ नाहीत. || Check 2, 3 and 5 for each number. 21 is divided by 3, 25 by 5, 27 by 3, so they are not prime.' },
    { h: 'पायरी 2: एकूण || Step 2: Total', board: ['4 + 4 + 2 = 10'] } ],
  answer: 'म्हणून बरोबर उत्तर C, 10. || So the right answer is C, 10.', trap: '1 मूळ नाही. 1 मोजले तर 11 येतात. || 1 is not prime. Counting 1 gives 11.', tip: '1 ते 100 मध्ये 25 मूळ संख्या आहेत, हे लक्षात ठेवा. || Remember: there are 25 primes from 1 to 100.' }),
step('squareCount', 'वर्गसंख्या मोजणे || Counting square numbers', 'वर्ग लिहून मोजा || Write the squares and count', { title: 'दोन अंकी वर्गसंख्या || Two-digit squares',
  q: 'दोन अंकी वर्गसंख्या किती आहेत? || How many two-digit square numbers are there?', opts: { A: '5', B: '6', C: '7', D: '9' },
  steps: [
    { h: 'पायरी 1: वर्ग लिहा || Step 1: Write the squares', board: ['4 × 4 = 16, 5 × 5 = 25, 6 × 6 = 36', '7 × 7 = 49, 8 × 8 = 64, 9 × 9 = 81', '10 × 10 = 100, तीन अंकी || 10 × 10 = 100, three digits'], again: '3 × 3 = 9 एक अंकी आहे आणि 10 × 10 = 100 तीन अंकी. म्हणून 4 ते 9 च्या वर्गसंख्याच दोन अंकी. || 3 × 3 = 9 is one digit and 10 × 10 = 100 is three digits. So only squares of 4 to 9 are two-digit.' },
    { h: 'पायरी 2: मोजा || Step 2: Count', board: ['4 ते 9: 6 संख्या || 4 to 9: 6 numbers'] } ],
  answer: 'म्हणून बरोबर उत्तर B, 6. || So the right answer is B, 6.', tip: 'वर्गसंख्येचा एकक अंक फक्त 0, 1, 4, 5, 6, 9 असतो. 2, 3, 7, 8 कधीच नाही. || A square ends only in 0, 1, 4, 5, 6 or 9, never 2, 3, 7, 8.' }),
step('triNum', 'त्रिकोणी संख्या ओळखा || Spot the triangular number', '1, 3, 6, 10 … फरक एकेकाने वाढतो || 1, 3, 6, 10 … the gap grows by one', { title: 'त्रिकोणी नसलेली संख्या || Not a triangular number',
  q: 'खालीलपैकी त्रिकोणी संख्या नसलेली संख्या कोणती? || Which of these is NOT a triangular number?', opts: { A: '15', B: '21', C: '30', D: '28' },
  steps: [
    { h: 'पायरी 1: यादी करा || Step 1: Make the list', board: ['1, 3, 6, 10, 15, 21, 28, 36', 'फरक: 2, 3, 4, 5, 6, 7, 8 || gaps: 2, 3, 4, 5, 6, 7, 8'], say: ['त्रिकोणी संख्या म्हणजे त्रिकोणात मांडलेले ठिपके: 1, मग 2 ची ओळ, मग 3 ची. प्रत्येक वेळी एक जास्त मिळवा. || Triangular numbers are dots in a triangle: 1, then a row of 2, then 3. Add one more each time.'], again: '1 मध्ये 2 मिळवा, 3. 3 मध्ये 3 मिळवा, 6. 6 मध्ये 4, 10. असे पुढे. || 1 plus 2 is 3. 3 plus 3 is 6. 6 plus 4 is 10. And so on.' },
    { h: 'पायरी 2: जुळवा || Step 2: Match', board: ['15, 21, 28 यादीत आहेत || 15, 21, 28 are in the list', '30 यादीत नाही || 30 is not in the list'] } ],
  answer: 'म्हणून बरोबर उत्तर C, 30. || So the right answer is C, 30.' }),
];
saveBoth(L);
