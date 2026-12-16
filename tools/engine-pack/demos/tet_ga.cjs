// TET P1 / P2 maths types also used by AISSEE (both languages)
const { step, saveBoth } = require('./lib.cjs');
const S = (h, x) => ({ h, ...x });
const W = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const T = (x, y, t, c = 'currentColor', s = 16) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" fill="${c}">${t}</text>`;
const rectD = W(240, 160, '<rect x="20" y="20" width="200" height="120" fill="none" stroke="currentColor" stroke-width="2.5"/><g stroke="#1c7ed6" stroke-width="2"><line x1="20" y1="20" x2="220" y2="140"/><line x1="220" y1="20" x2="20" y2="140"/></g>' + T(4, 18, 'A') + T(222, 18, 'B') + T(222, 156, 'C') + T(4, 156, 'D') + T(112, 72, 'O', '#1c7ed6') + T(40, 40, '25°', '#e8590c', 13));
const tang = W(260, 180, '<circle cx="80" cy="90" r="60" fill="none" stroke="currentColor" stroke-width="2.5"/><g stroke="#1c7ed6" stroke-width="2"><line x1="80" y1="30" x2="245" y2="90"/><line x1="80" y1="150" x2="245" y2="90"/></g><g stroke="#e8590c" stroke-width="2" stroke-dasharray="5 4"><line x1="80" y1="90" x2="80" y2="30"/><line x1="80" y1="90" x2="80" y2="150"/></g><circle cx="80" cy="90" r="4" fill="currentColor"/>' + T(64, 96, 'O') + T(72, 24, 'A') + T(72, 172, 'B') + T(240, 84, 'D') + T(200, 96, '50°', '#e8590c', 13));
const net = W(260, 180, [['B', 10, 65], ['A', 70, 65], ['F', 130, 65], ['C', 190, 65], ['D', 190, 5], ['E', 70, 125]].map(([t, x, y]) => `<rect x="${x}" y="${y}" width="58" height="58" fill="#d0ebff" stroke="currentColor" stroke-width="2"/>` + T(x + 22, y + 36, t, '#1c7ed6', 18)).join(''));
saveBoth([
step('ga_unit', 'घाताचा एकक अंक || Unit digit of a power', 'एकक अंकाचे चक्र 4 ने फिरते || The unit digit repeats in a cycle of 4', { title: '23 घात 71 || 23 to the power 71',
  q: '23 ही संख्या 71 वेळा घेऊन गुणाकार केला. गुणाकाराचा एकक अंक कोणता? || 23 is multiplied by itself 71 times. What is the unit digit?', opts: { A: '3', B: '9', C: '7', D: '1' },
  steps: [
    S('पायरी 1: फक्त एकक अंक || Step 1: Only the unit digit', { board: ['3, 3 × 3 = 9, 9 × 3 = 27 → 7, 7 × 3 = 21 → 1', 'चक्र: 3, 9, 7, 1 || cycle: 3, 9, 7, 1'], again: 'एकक अंक फक्त एकक अंकांवरूनच ठरतो, 20 चा काहीही परिणाम नाही. 4 पावलांनी तोच अंक परत येतो. || The unit digit depends only on unit digits; the 20 does not matter. After 4 steps the digit comes back.' }),
    S('पायरी 2: 71 ÷ 4 || Step 2: 71 ÷ 4', { board: ['71 = 4 × 17 + 3', 'चक्रातील तिसरा = 7 || third in the cycle = 7'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, 7. || So the right answer is C, 7.', tip: 'बाकी 0 आली तर चक्रातील चौथा अंक घ्या. 0, 1, 5, 6 यांचा एकक अंक बदलत नाही. || If the remainder is 0, take the fourth digit. 0, 1, 5, 6 never change.' }),
step('ga_cfac', 'सामाईक विभाजक || Common divisors', 'सामाईक विभाजक = मसाविचे विभाजक || Common divisors = divisors of the HCF', { title: 'किती सामाईक विभाजक || How many common divisors',
  q: '120 आणि 150 यांचे सामाईक विभाजक किती? || How many common divisors do 120 and 150 have?', opts: { A: '6', B: '8', C: '4', D: '10' },
  steps: [
    S('पायरी 1: मसावि || Step 1: HCF', { board: ['150 − 120 = 30', '120 ÷ 30 = 4 ✓, 150 ÷ 30 = 5 ✓', 'मसावि = 30 || HCF = 30'], again: 'दोन संख्यांना भाग जाणारी संख्या त्यांच्या फरकालाही भाग जाते. म्हणून फरक 30 पासून शोधायला सुरुवात. || A number dividing both also divides their difference, so start from the difference 30.' }),
    S('पायरी 2: 30 चे विभाजक || Step 2: Divisors of 30', { board: ['1, 2, 3, 5, 6, 10, 15, 30 → 8'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 8. || So the right answer is B, 8.' }),
step('ga_sqrt', 'दशांशाचे वर्गमूळ || Square root of a decimal', 'दशांश स्थळे अर्धी होतात || The decimal places halve', { title: 'वर्गमुळांची बेरीज || Sum of roots',
  q: '√0.81 + √0.0016 = किती? || √0.81 + √0.0016 = ?', opts: { A: '0.94', B: '0.13', C: '0.904', D: '9.4' },
  steps: [
    S('पायरी 1: पहिले || Step 1: First', { board: ['√81 = 9, दोन स्थळे → एक स्थळ || √81 = 9, two places → one place', '√0.81 = 0.9'], again: '0.9 × 0.9 = 0.81. एका स्थळाच्या दशांशाचा वर्ग दोन स्थळांचा होतो. म्हणून उलट करताना अर्धी स्थळे. || 0.9 × 0.9 = 0.81. Squaring a one-place decimal gives two places, so the root has half.' }),
    S('पायरी 2: दुसरे || Step 2: Second', { board: ['√16 = 4, चार स्थळे → दोन || √16 = 4, four places → two', '√0.0016 = 0.04', '0.9 + 0.04 = 0.94'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 0.94. || So the right answer is A, 0.94.', trap: '√0.0016 = 0.4 नव्हे; 0.4 × 0.4 = 0.16. || √0.0016 is not 0.4; 0.4 × 0.4 = 0.16.' }),
step('ga_fracBetween', 'दोन अपूर्णांकांमधील संख्या || A number between two fractions', 'सगळे दशांशात बदला || Change all to decimals', { title: 'मध्ये कोणती || Which lies between',
  q: '2/9 व 4/7 यांच्या दरम्यान कोणती संख्या आहे? || Which number lies between 2/9 and 4/7?', opts: { A: '1/5', B: '1/2', C: '3/5', D: '2/3' },
  steps: [
    S('पायरी 1: टोके || Step 1: The ends', { board: ['2/9 = 0.22', '4/7 = 0.57'] }),
    S('पायरी 2: पर्याय || Step 2: Options', { board: ['1/5 = 0.2 ✗', '1/2 = 0.5 ✓', '3/5 = 0.6 ✗', '2/3 = 0.67 ✗'], again: '0.22 पेक्षा मोठी आणि 0.57 पेक्षा लहान अशी फक्त 0.5. || Only 0.5 is above 0.22 and below 0.57.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 1/2. || So the right answer is B, 1/2.' }),
step('ga_hcf', 'समान गठ्ठे: मसावि || Equal bundles: HCF', 'सर्वात मोठा समान गठ्ठा = मसावि || The biggest equal bundle = HCF', { title: 'एका गठ्ठ्यात किती || How many in a bundle',
  q: '36 पेन आणि 48 पेन्सिली एकाच प्रकारच्या, समान संख्येच्या गठ्ठ्यांत बांधायच्या. एका गठ्ठ्यात जास्तीत जास्त किती? || 36 pens and 48 pencils are tied in bundles of one kind each, all bundles the same size. What is the largest bundle?', opts: { A: '6', B: '12', C: '144', D: '4' },
  steps: [
    S('पायरी 1: अवयव || Step 1: Factors', { board: ['36 = 2 × 2 × 3 × 3', '48 = 2 × 2 × 2 × 2 × 3', 'सामाईक = 2 × 2 × 3 = 12 || common = 2 × 2 × 3 = 12'], again: 'गठ्ठ्याचा आकार दोन्ही संख्यांना भाग जाणारा हवा, आणि सर्वात मोठा. म्हणजे मसावि. || The bundle size must divide both, and be the biggest. That is the HCF.' }),
    S('पायरी 2: तपासा || Step 2: Check', { board: ['36 ÷ 12 = 3, 48 ÷ 12 = 4'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 12. || So the right answer is B, 12.', tip: 'वाटणे, कापणे, गठ्ठे → मसावि. पुन्हा एकत्र येणे, किमान संख्या → लसावि. || Sharing, cutting, bundles → HCF. Meeting again, the least number → LCM.' }),
step('ga_lcmRem', 'लसावि: तीच बाकी || LCM: the same remainder', 'उत्तर = लसावि + बाकी || Answer = LCM + remainder', { title: 'लहानात लहान संख्या || Smallest number',
  q: 'एका संख्येला 6, 8, 10 ने भागले की प्रत्येक वेळी 3 बाकी उरते. अशी लहानात लहान संख्या कोणती? || A number leaves remainder 3 when divided by 6, 8 or 10. What is the smallest such number?', opts: { A: '120', B: '123', C: '117', D: '243' },
  steps: [
    S('पायरी 1: लसावि || Step 1: LCM', { board: ['6 = 2 × 3, 8 = 2 × 2 × 2, 10 = 2 × 5', 'लसावि = 8 × 3 × 5 = 120 || LCM = 8 × 3 × 5 = 120'] }),
    S('पायरी 2: बाकी मिळवा || Step 2: Add the remainder', { board: ['120 + 3 = 123'], again: '120 ला तिघांनीही पूर्ण भाग जातो. 3 जास्त घेतले की प्रत्येक वेळी 3 उरतात. || 120 divides exactly by all three. Take 3 more and 3 is left each time.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 123. || So the right answer is B, 123.', tip: 'प्रत्येक वेळी 2 कमी पडतात असे असेल तर लसावि − 2. || If it is short by 2 each time, take LCM − 2.' }),
step('lcm', 'लसावि व मसावि || LCM and HCF', 'मूळ अवयव: मसावि = सामाईक, लसावि = सर्व सर्वाधिक वेळा || Prime factors: HCF = common, LCM = all, most times', { title: '12 व 18 || 12 and 18',
  q: '12 व 18 यांचा लसावि किती? || What is the LCM of 12 and 18?', opts: { A: '6', B: '36', C: '216', D: '72' },
  steps: [
    S('पायरी 1: अवयव || Step 1: Factors', { board: ['12 = 2 × 2 × 3', '18 = 2 × 3 × 3'] }),
    S('पायरी 2: लसावि || Step 2: LCM', { board: ['2 × 2 × 3 × 3 = 36', 'मसावि = 2 × 3 = 6 || HCF = 2 × 3 = 6'], again: 'लसावि मध्ये प्रत्येक अवयव जितक्या जास्तीत जास्त वेळा कुठेही आला तितक्या वेळा घ्यायचा: 2 दोनदा, 3 दोनदा. || In the LCM take each factor as many times as it appears most: 2 twice, 3 twice.' }),
    S('पायरी 3: तपासा || Step 3: Check', { board: ['6 × 36 = 216 = 12 × 18 ✓'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 36. || So the right answer is B, 36.', trap: '216 हा गुणाकार आहे, लसावि नाही. || 216 is the product, not the LCM.' }),
step('ga_chain', 'रकमांची साखळी || Chain of amounts', 'शेवटच्यापासून उलटे चला || Walk back from the known one', { title: 'नेहाचे वेतन || Neha\'s pay',
  q: 'सविताचे वेतन वेदिकाच्या सव्वापट आहे. वेदिकाचे वेतन नेहाच्या दुप्पट आहे. सविताचे वेतन 6000 रुपये. नेहाचे किती? || Savita earns one and a quarter times Vedika. Vedika earns twice Neha. Savita earns 6000 rupees. What does Neha earn?', opts: { A: '2400', B: '4800', C: '3000', D: '1200' },
  steps: [
    S('पायरी 1: वेदिका || Step 1: Vedika', { board: ['सव्वापट = 5/4 पट || one and a quarter = 5/4 times', '6000 ÷ 5/4 = 6000 × 4/5 = 4800'], again: 'सव्वा म्हणजे एक आणि एक चतुर्थांश. पट दिली असेल तर उलटे जाताना भागायचे. || One and a quarter is 5/4. Going backwards we divide.' }),
    S('पायरी 2: नेहा || Step 2: Neha', { board: ['4800 ÷ 2 = 2400'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 2400. || So the right answer is A, 2400.' }),
step('ga_pctMax', 'कोणत्या विषयात शेकडा जास्त || Which subject has the higher percent', 'सगळे 100 पैकी करा || Turn all into out of 100', { title: 'सर्वात चांगला विषय || The best subject',
  q: 'हिंदी 150 पैकी 126, विज्ञान 75 पैकी 66, इंग्रजी 90 पैकी 72, गणित 100 पैकी 85. शेकडा गुण सर्वात जास्त कोणत्या विषयात? || Hindi 126 out of 150, Science 66 out of 75, English 72 out of 90, Maths 85 out of 100. Which has the highest percent?', opts: { A: 'हिंदी || Hindi', B: 'विज्ञान || Science', C: 'इंग्रजी || English', D: 'गणित || Maths' },
  steps: [
    S('पायरी 1: शेकडा || Step 1: Percents', { board: ['126/150 = 84%', '66/75 = 88%', '72/90 = 80%', '85/100 = 85%'], again: 'गुण जास्त म्हणजे टक्के जास्त नसतात. प्रत्येक विषयाचे एकूण गुण वेगळे, म्हणून 100 पैकी करून तुलना. || More marks is not more percent. Each subject is out of a different total, so compare out of 100.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, विज्ञान. || So the right answer is B, Science.', trap: 'सर्वात जास्त गुण 126 हिंदीत, पण टक्के विज्ञानात जास्त. || Hindi has the most marks, 126, but Science has the best percent.' }),
step('ga_pctBase', 'कितीने जास्त: पाया कोणता || More by what percent: which base', '"च्या" नंतरची संख्या पाया || The number after "than" is the base', { title: 'उपस्थितीची तुलना || Comparing attendance',
  q: 'ऑक्टोबरची उपस्थिती 80 आणि ऑगस्टची 75 आहे. ऑक्टोबरची उपस्थिती ऑगस्टच्या शेकडा किती जास्त? || October attendance is 80 and August is 75. October is what percent more than August?', opts: { A: '5%', B: '6.67%', C: '6.25%', D: '20%' },
  steps: [
    S('पायरी 1: फरक || Step 1: Difference', { board: ['80 − 75 = 5'] }),
    S('पायरी 2: पाया = ऑगस्ट || Step 2: Base = August', { board: ['5 ÷ 75 × 100 = 6.67%'], again: 'ऑगस्टच्या तुलनेत विचारले, म्हणून ऑगस्टचे 75 हा पाया. उलटे विचारले असते तर 80 पाया. || It compares with August, so August\'s 75 is the base. Asked the other way, 80 would be the base.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 6.67%. || So the right answer is B, 6.67%.', trap: '5 ÷ 80 = 6.25% हा चुकीचा पाया. || 5 ÷ 80 = 6.25% uses the wrong base.' }),
step('ga_dozen', 'डझनाने खरेदी, शेकड्याने विक्री || Buy by the dozen, sell by the hundred', 'आधी एकाच एककात आणा: नग || First bring both to single pieces', { title: 'नफा किती || The profit',
  q: '10 डझन केळी 30 रुपये डझन दराने घेतली आणि 300 रुपये शेकडा दराने विकली. नफा किती? || 10 dozen bananas were bought at 30 rupees a dozen and sold at 300 rupees a hundred. What is the profit?', opts: { A: '60', B: '0', C: '30', D: '120' },
  steps: [
    S('पायरी 1: खरेदी || Step 1: Cost', { board: ['10 × 30 = 300 रुपये, 120 केळी || 10 × 30 = 300 rupees, 120 bananas'] }),
    S('पायरी 2: विक्री || Step 2: Sale', { board: ['300 रुपये शेकडा = 3 रुपये नग || 300 rupees a hundred = 3 rupees each', '120 × 3 = 360', 'नफा = 360 − 300 = 60 || profit = 360 − 300 = 60'], again: 'डझन म्हणजे 12, शेकडा म्हणजे 100. एका केळीची किंमत काढली की तुलना सोपी. || A dozen is 12 and a hundred is 100. Price of one banana makes it easy.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 60. || So the right answer is A, 60.', trap: 'दोन्ही 300 पाहून नफा 0 म्हणू नका; केळींची संख्या वेगळी. || Do not say 0 because both are 300; the counts differ.' }),
step('ga_nItems', 'm वस्तूंची विक्री = n वस्तूंची खरेदी || Selling price of m = cost of n', 'नफा% = (n − m) ÷ m × 100 || Profit% = (n − m) ÷ m × 100', { title: 'नफा शेकडा || Profit percent',
  q: '8 वस्तूंची विक्री किंमत 10 वस्तूंच्या खरेदी किंमतीएवढी आहे. नफा शेकडा किती? || The selling price of 8 items equals the cost of 10. What is the profit percent?', opts: { A: '20%', B: '25%', C: '2%', D: '80%' },
  steps: [
    S('पायरी 1: एका वस्तूची किंमत 1 धरा || Step 1: Let one cost 1', { board: ['8 वस्तूंची खरेदी = 8, विक्री = 10 || 8 items cost 8, sell for 10'], again: '8 वस्तू विकून 10 वस्तूंचे पैसे मिळाले, म्हणजे 2 वस्तूंच्या किमतीचा नफा. || Selling 8 brings the money of 10, so the profit is the price of 2.' }),
    S('पायरी 2: शेकडा || Step 2: Percent', { board: ['2 ÷ 8 × 100 = 25%'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 25%. || So the right answer is B, 25%.', trap: '2 ÷ 10 = 20% हा चुकीचा पाया; नफा नेहमी खरेदीवर. || 2 ÷ 10 = 20% uses the wrong base; profit is on cost.' }),
step('ga_swing', 'तोट्यातून नफ्यात || From loss to profit', 'तोटा% + नफा% = वाढलेली रक्कम || Loss% + profit% = the added money', { title: 'खरेदी किंमत || Cost price',
  q: 'एक वस्तू विकल्याने 7% तोटा होतो. विक्री किंमत 480 रुपयांनी वाढवली तर 5% नफा होतो. खरेदी किंमत किती? || Selling an item gives a 7% loss. Raising the price by 480 rupees gives a 5% profit. Find the cost.', opts: { A: '4000', B: '480', C: '3600', D: '4800' },
  steps: [
    S('पायरी 1: टक्क्यांतील उडी || Step 1: The jump in percent', { board: ['−7% ते +5% = 12% || −7% to +5% = 12%'], again: 'तोटा 7 टक्के होता तो शून्यावर आणायला 7 टक्के, मग आणखी 5 टक्के. एकूण 12. || 7 percent to get from loss to zero, then 5 more. 12 in all.' }),
    S('पायरी 2: खरेदी || Step 2: Cost', { board: ['12% = 480, 1% = 40', '100% = 4000'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 4000. || So the right answer is A, 4000.', tip: 'दोन्ही नफे असतील (5% व 12%) तर फरक घ्या: 7%. || If both are profits, like 5% and 12%, take the difference, 7%.' }),
step('ga_eq2', 'दोन वस्तू, दोन किंमती || Two items, two prices', 'दोन्ही ओळी मिळवा आणि वजा करा || Add the two lines and subtract them', { title: 'ताटाची किंमत || Price of a plate',
  q: '2 ताटे व 3 वाट्यांची किंमत 130 रुपये, 3 ताटे व 2 वाट्यांची 120 रुपये. एका ताटाची किंमत किती? || 2 plates and 3 bowls cost 130 rupees; 3 plates and 2 bowls cost 120. What does one plate cost?', opts: { A: '20', B: '30', C: '50', D: '25' },
  steps: [
    S('पायरी 1: बेरीज || Step 1: Add', { board: ['5 ताटे + 5 वाट्या = 250 || 5 plates + 5 bowls = 250', '1 ताट + 1 वाटी = 50 || 1 plate + 1 bowl = 50'] }),
    S('पायरी 2: वजाबाकी || Step 2: Subtract', { board: ['पहिली − दुसरी: वाटी − ताट = 10 || first − second: bowl − plate = 10', 'ताट = (50 − 10) ÷ 2 = 20 || plate = (50 − 10) ÷ 2 = 20'], again: 'बेरीज आणि फरक माहीत असले की लहान = (बेरीज − फरक) ÷ 2. वाटी 10 ने महाग, म्हणून ताट लहान. || With sum and difference known, the smaller = (sum − difference) ÷ 2. The bowl costs 10 more, so the plate is smaller.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 20. || So the right answer is A, 20.' }),
step('ga_short', 'जास्त वाटले तर कमी पडले || Giving more falls short', 'कमी पडले ÷ प्रत्येकी वाढ = माणसे || Shortfall ÷ extra each = people', { title: 'मुले किती || How many children',
  q: 'काही मुलांना प्रत्येकी 12 वह्या वाटल्या तर सगळ्या संपतात. प्रत्येकी 15 वाटल्या तर 30 वह्या कमी पडतात. मुले किती? || Giving 12 notebooks to each child uses them all. Giving 15 each falls 30 short. How many children?', opts: { A: '10', B: '30', C: '12', D: '120' },
  steps: [
    S('पायरी 1: प्रत्येकाला जास्त || Step 1: Extra for each', { board: ['15 − 12 = 3 वह्या जास्त || 15 − 12 = 3 more each'] }),
    S('पायरी 2: मुले || Step 2: Children', { board: ['30 ÷ 3 = 10 मुले || 30 ÷ 3 = 10 children', 'वह्या = 10 × 12 = 120 || notebooks = 10 × 12 = 120'], again: 'प्रत्येकाला 3 जास्त दिल्यामुळे एकूण 30 कमी पडल्या. म्हणून 30 मध्ये 3 किती वेळा, तितकी मुले. || Giving each child 3 more made it 30 short, so the children are 30 ÷ 3.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 10. || So the right answer is A, 10.' }),
step('ga_sumDif', 'बेरीज व फरक || Sum and difference', 'लहान = (बेरीज − फरक) ÷ 2 || Smaller = (sum − difference) ÷ 2', { title: 'स्टूलची किंमत || Price of the stool',
  q: 'एक बाक व एक स्टूल मिळून 900 रुपये. बाक स्टूलपेक्षा 300 रुपयांनी महाग. स्टूलची किंमत? || A bench and a stool cost 900 rupees. The bench costs 300 more than the stool. What does the stool cost?', opts: { A: '300', B: '600', C: '450', D: '200' },
  steps: [
    S('पायरी 1: जास्तीचा भाग काढा || Step 1: Take away the extra', { board: ['900 − 300 = 600 = दोन स्टूल || 900 − 300 = 600 = two stools'], again: 'बाकातून जास्तीचे 300 काढले की बाक आणि स्टूल सारखे होतात. || Take the extra 300 off the bench and both become equal.' }),
    S('पायरी 2: अर्धे || Step 2: Half', { board: ['600 ÷ 2 = 300', 'बाक = 600 || bench = 600'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 300. || So the right answer is A, 300.', trap: '450 हे सरळ अर्धे; फरक विसरला. || 450 is the plain half; it forgets the difference.' }),
step('ga_consec', 'क्रमवार सम संख्या || Consecutive even numbers', 'मधली संख्या = बेरीज ÷ संख्या || Middle = sum ÷ count', { title: 'सर्वात मोठी || The largest',
  q: '5 क्रमवार सम संख्यांची बेरीज 120 आहे. त्यातील सर्वात मोठी संख्या कोणती? || 5 consecutive even numbers add to 120. What is the largest?', opts: { A: '24', B: '28', C: '26', D: '30' },
  steps: [
    S('पायरी 1: मधली || Step 1: The middle one', { board: ['120 ÷ 5 = 24'], again: 'क्रमवार संख्या मधल्याभोवती समतोल असतात, म्हणून त्यांची सरासरी म्हणजे मधली संख्या. || Consecutive numbers balance around the middle, so the average is the middle one.' }),
    S('पायरी 2: दोन्ही बाजूंना || Step 2: Both sides', { board: ['20, 22, 24, 26, 28'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 28. || So the right answer is B, 28.', tip: 'संख्या सम असेल तर (उदा. 10 संख्या) मधल्या दोन संख्यांची सरासरी = बेरीज ÷ 10. || With an even count, like 10, the sum ÷ 10 is the average of the two middle ones.' }),
step('ga_wage', 'मजुरी || Wages', 'एका मजुराची एका दिवसाची मजुरी आधी || One worker\'s pay for one day first', { title: 'नवी मजुरी || New wages',
  q: '12 मजुरांना 5 दिवसांची मजुरी 7200 रुपये मिळते. 8 मजुरांना 9 दिवसांची मजुरी किती? || 12 workers earn 7200 rupees for 5 days. What do 8 workers earn for 9 days?', opts: { A: '8640', B: '7200', C: '9600', D: '6480' },
  steps: [
    S('पायरी 1: एक मजूर एक दिवस || Step 1: One worker, one day', { board: ['12 × 5 = 60 मजूर-दिवस || 12 × 5 = 60 worker-days', '7200 ÷ 60 = 120'] }),
    S('पायरी 2: नवे || Step 2: New', { board: ['8 × 9 = 72 मजूर-दिवस || 8 × 9 = 72 worker-days', '72 × 120 = 8640'], again: 'मजुरी मजुरांच्या संख्येने आणि दिवसांनी, दोन्हींनी वाढते. म्हणून दोन्ही गुणून मजूर-दिवस. || Pay grows with both workers and days, so multiply them into worker-days.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 8640. || So the right answer is A, 8640.' }),
step('ga_round', 'मैदानाच्या फेऱ्या || Rounds of a field', 'एक फेरी = परिमिती || One round = the perimeter', { title: 'रुंदी किती || The breadth',
  q: '60 मी लांब आयताकृती मैदानाला 10 फेऱ्या मारल्या की 2 किमी होतात. मैदानाची रुंदी किती? || 10 rounds of a rectangular field 60 m long make 2 km. Find its breadth.', opts: { A: '40 मी || 40 m', B: '50 मी || 50 m', C: '140 मी || 140 m', D: '20 मी || 20 m' },
  steps: [
    S('पायरी 1: एक फेरी || Step 1: One round', { board: ['2 किमी = 2000 मी || 2 km = 2000 m', '2000 ÷ 10 = 200 मी = परिमिती || 2000 ÷ 10 = 200 m = perimeter'] }),
    S('पायरी 2: रुंदी || Step 2: Breadth', { board: ['ल + रुं = 100 || l + b = 100', 'रुं = 100 − 60 = 40 || b = 100 − 60 = 40'], again: 'कडेने एक फेरी म्हणजे दोन लांबी आणि दोन रुंदी. अर्धी फेरी म्हणजे एक लांबी आणि एक रुंदी. || One round along the edge is two lengths and two breadths. Half a round is one of each.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 40 मी. || So the right answer is A, 40 m.' }),
step('ga_rope', 'दुपदरी दोरी कापणे || Cutting a doubled rope', 'दुपदरी दोरीचा एक काप = मूळ दोरीचे दोन काप || One cut on a doubled rope = two cuts on the rope', { title: 'किती तुकडे || How many pieces',
  q: '12 मी दोरीची दोन्ही टोके जुळवून दुपदरी केली आणि तिला 2 ठिकाणी कापले. किती तुकडे होतील? || A 12 m rope is folded so the ends meet, and the doubled rope is cut at 2 places. How many pieces?', opts: { A: '3', B: '4', C: '5', D: '6' },
  steps: [
    S('पायरी 1: मूळ दोरीवर काप || Step 1: Cuts on the real rope', { board: ['2 काप × 2 पदर = 4 काप || 2 cuts × 2 strands = 4 cuts', '4 काप → 5 तुकडे || 4 cuts → 5 pieces'], again: 'घडी घातलेल्या दोरीतून कात्री दोन्ही पदरांमधून जाते. मूळ दोरी उलगडली की 4 काप दिसतात. || The scissors go through both strands. Unfold the rope and you see 4 cuts.' }),
    S('पायरी 2: लांबी || Step 2: Lengths', { board: ['2, 2, 4, 2, 2 मी || 2, 2, 4, 2, 2 m'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, 5. || So the right answer is C, 5.', tip: 'घडीजवळचा मधला तुकडा दुप्पट लांब असतो. || The middle piece at the fold is twice as long.' }),
step('ga_decHr', 'दशांश तास → मिनिटे || Decimal hours to minutes', '0.1 तास = 6 मिनिटे || 0.1 hour = 6 minutes', { title: 'एकूण वेळ || Total time',
  q: 'सविताने सोमवारी 1.45 तास व मंगळवारी 1.5 तास अभ्यास केला. एकूण किती? || Savita studied 1.45 hours on Monday and 1.5 hours on Tuesday. How long in all?', opts: { A: '3 तास 35 मि || 3 h 35 min', B: '2 तास 57 मि || 2 h 57 min', C: '2 तास 95 मि || 2 h 95 min', D: '3 तास 15 मि || 3 h 15 min' },
  steps: [
    S('पायरी 1: दशांश बेरीज || Step 1: Add as decimals', { board: ['1.45 + 1.5 = 2.95 तास || 1.45 + 1.5 = 2.95 hours'] }),
    S('पायरी 2: मिनिटे || Step 2: Minutes', { board: ['0.95 × 60 = 57 मिनिटे || 0.95 × 60 = 57 minutes', '2 तास 57 मि || 2 h 57 min'], again: '1.45 तास म्हणजे 1 तास 45 मिनिटे नाही. 0.45 तास म्हणजे 0.45 × 60 = 27 मिनिटे. || 1.45 hours is not 1 hour 45 minutes. 0.45 hour is 0.45 × 60 = 27 minutes.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 2 तास 57 मिनिटे. || So the right answer is B, 2 hours 57 minutes.', trap: '2.95 ला 2 तास 95 मिनिटे वाचू नका. || Do not read 2.95 as 2 hours 95 minutes.' }),
step('ga_circ', 'स्पर्शिका व त्रिज्या || Tangent and radius', 'स्पर्शिका ⊥ त्रिज्या || Tangent ⊥ radius', { title: '∠AOB किती || Find ∠AOB',
  q: 'D बिंदूतून वर्तुळाला DA व DB स्पर्शिका आहेत, O केंद्र. ∠ADB = 50° तर ∠AOB = ? || DA and DB are tangents from D to a circle with centre O. ∠ADB = 50°. Find ∠AOB.', opts: { A: '130°', B: '50°', C: '40°', D: '230°' },
  steps: [
    S('पायरी 1: काटकोन || Step 1: Right angles', { svg: tang, board: ['∠OAD = ∠OBD = 90°'], again: 'स्पर्शबिंदूत त्रिज्या स्पर्शिकेला लंब असते. चौकोन OADB मध्ये दोन कोन 90 अंश. || At the touching point the radius is perpendicular to the tangent. Quadrilateral OADB has two 90 degree angles.' }),
    S('पायरी 2: चौकोन || Step 2: The quadrilateral', { board: ['360° − 90° − 90° − 50° = 130°'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 130°. || So the right answer is A, 130°.', tip: 'विशालकंस = 360° − लघुकंस = 230°. || Major arc = 360° − minor arc = 230°.' }),
step('ga_rightCnt', 'काटकोन किती वेळा || How often a right angle', '12 तासांत 22 वेळा || 22 times in 12 hours', { title: 'एका दिवसात || In one day',
  q: 'एका दिवसात (24 तास) घड्याळाचे काटे किती वेळा काटकोन करतात? || How many times in a day (24 hours) do the hands make a right angle?', opts: { A: '48', B: '44', C: '22', D: '24' },
  steps: [
    S('पायरी 1: तासाला दोनदा || Step 1: Twice an hour', { board: ['12 तास × 2 = 24 || 12 hours × 2 = 24'], again: 'मिनिट काटा तास काट्याला एकदा 90 अंश पुढे आणि एकदा 90 अंश मागे असतो, म्हणून तासाला साधारण दोनदा. || The minute hand is once 90 degrees ahead and once 90 behind, so about twice an hour.' }),
    S('पायरी 2: सामाईक वेळा || Step 2: Shared times', { board: ['3:00 आणि 9:00 दोन तासांत मोजले गेले → 24 − 2 = 22 || 3:00 and 9:00 count for two hours → 24 − 2 = 22', '24 तास: 22 × 2 = 44 || 24 hours: 22 × 2 = 44'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 44. || So the right answer is B, 44.', tip: 'काटे एकरेषेत (0°): 12 तासांत 11 वेळा; विरुद्ध (180°): 11 वेळा. || Hands together: 11 times in 12 hours; opposite: 11 times.' }),
step('ga_tri3', 'त्रिकोण होऊ शकतो का || Can it be a triangle', 'लहान दोन बाजूंची बेरीज > मोठी बाजू || The two shorter sides add to more than the longest', { title: 'कोणत्या बाजू || Which sides',
  q: 'कोणत्या मापांचा त्रिकोण होऊ शकतो? || Which lengths can form a triangle?', opts: { A: '3, 4, 8', B: '5, 6, 12', C: '4, 6, 9', D: '2, 3, 5' },
  steps: [
    S('पायरी 1: तपासा || Step 1: Check', { board: ['3 + 4 = 7 < 8 ✗', '5 + 6 = 11 < 12 ✗', '4 + 6 = 10 > 9 ✓', '2 + 3 = 5, समान ✗ || 2 + 3 = 5, equal ✗'], again: 'लहान दोन काड्या मिळून मोठीपेक्षा लांब हव्या, नाहीतर टोके जुळत नाहीत. बरोबर असल्या तर त्या सपाट पडतात. || The two short sticks together must be longer than the long one, or the ends do not meet. Equal means they lie flat.' }) ],
  answer: 'म्हणून बरोबर उत्तर C. || So the right answer is C.', tip: 'तिसरी बाजू नेहमी (फरक, बेरीज) यांच्या मधे असते. || The third side always lies between the difference and the sum.' }),
step('ga_rectDiag', 'आयताचे कर्ण व कोन || Rectangle diagonals and angles', 'कर्ण समान व दुभागतात → समद्विभुज त्रिकोण || Equal diagonals that bisect → isosceles triangles', { title: '∠BOC किती || Find ∠BOC',
  q: 'आयत ABCD चे कर्ण O मध्ये छेदतात. ∠OAB = 25° तर ∠BOC = ? || The diagonals of rectangle ABCD meet at O. ∠OAB = 25°. Find ∠BOC.', opts: { A: '25°', B: '130°', C: '65°', D: '50°' },
  steps: [
    S('पायरी 1: समद्विभुज || Step 1: Isosceles', { svg: rectD, board: ['OA = OB → ∠OBA = 25°', '∠AOB = 180° − 50° = 130°'], again: 'आयताचे कर्ण समान आणि मध्यावर दुभागतात, म्हणून OA आणि OB समान. समान बाजूंसमोरचे कोन समान. || The diagonals are equal and bisect each other, so OA = OB, and the angles facing them are equal.' }),
    S('पायरी 2: रेषीय जोडी || Step 2: Linear pair', { board: ['∠BOC = 180° − 130° = 50°'] }) ],
  answer: 'म्हणून बरोबर उत्तर D, 50°. || So the right answer is D, 50°.' }),
step('ga_eqCircle', 'वर्तुळातील समभुज त्रिकोण || Equilateral triangle in a circle', 'चक्रीय चौकोनाचे संमुख कोन पूरक || Opposite angles of a cyclic quadrilateral add to 180°', { title: '∠BEC किती || Find ∠BEC',
  q: 'समभुज △ABC चे शिरोबिंदू वर्तुळावर आहेत. E हा लघुकंस BC वरील बिंदू. ∠BEC = ? || Equilateral △ABC has its corners on a circle. E is on the minor arc BC. Find ∠BEC.', opts: { A: '60°', B: '120°', C: '90°', D: '30°' },
  steps: [
    S('पायरी 1: चक्रीय चौकोन || Step 1: Cyclic quadrilateral', { board: ['ABEC चक्रीय, ∠A = 60° || ABEC is cyclic, ∠A = 60°'], again: 'A, B, E, C चारही वर्तुळावर, आणि A व E समोरासमोर. || A, B, E, C are all on the circle, with A and E facing each other.' }),
    S('पायरी 2: पूरक || Step 2: Supplement', { board: ['∠BEC = 180° − 60° = 120°'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 120°. || So the right answer is B, 120°.', tip: 'E विशालकंसावर असता तर ∠BEC = ∠A = 60°. || If E were on the major arc, ∠BEC = ∠A = 60°.' }),
step('ga_pits', 'जागेतून खड्डे वजा || Plot minus pits', 'उरलेली जागा = एकूण − खड्ड्यांचे तोंड || Land left = total − the pit openings', { title: 'उरलेली जागा || Land left',
  q: '13 मी × 9 मी जागेत 2 मी बाजूचे 6 घनाकृती खड्डे खणले. खड्डे सोडून उरलेल्या जागेचे क्षेत्रफळ किती? || Six cube-shaped pits of side 2 m are dug in a 13 m by 9 m plot. What area is left?', opts: { A: '93 चौमी || 93 sq m', B: '117 चौमी || 117 sq m', C: '69 चौमी || 69 sq m', D: '105 चौमी || 105 sq m' },
  steps: [
    S('पायरी 1: जागा || Step 1: Plot', { board: ['13 × 9 = 117'] }),
    S('पायरी 2: खड्डे || Step 2: Pits', { board: ['एक तोंड 2 × 2 = 4, सहा = 24 || one opening 2 × 2 = 4, six = 24', '117 − 24 = 93'], again: 'जमिनीवर फक्त खड्ड्याचे वरचे तोंड जागा घेते, खोली नाही. || Only the top opening takes up ground, not the depth.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 93 चौमी. || So the right answer is A, 93 sq m.', tip: 'निघालेली माती = 6 × 2 × 2 × 2 = 48 घनमी. || Earth dug out = 6 × 2 × 2 × 2 = 48 cubic m.' }),
step('ga_scale', 'बाजू बदलल्यावर क्षेत्रफळ || Area when sides change', 'नवे क्षेत्रफळ = जुने × दोन्ही बदल || New area = old × both changes', { title: 'नवे क्षेत्रफळ || New area',
  q: 'आयताचे क्षेत्रफळ 400 चौसेमी. लांबी दुप्पट आणि रुंदी तिप्पट केली. नवे क्षेत्रफळ? || A rectangle has area 400 sq cm. Its length is doubled and breadth tripled. New area?', opts: { A: '2400', B: '800', C: '1200', D: '500' },
  steps: [
    S('पायरी 1: गुणक || Step 1: Factors', { board: ['2 × 3 = 6 पट || 2 × 3 = 6 times'], again: 'क्षेत्रफळ लांबी गुणिले रुंदी, म्हणून दोन्ही बदल गुणले जातात, मिळवले जात नाहीत. || Area is length times breadth, so the changes multiply, not add.' }),
    S('पायरी 2: क्षेत्रफळ || Step 2: Area', { board: ['400 × 6 = 2400'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 2400. || So the right answer is A, 2400.', tip: 'रुंदी दुप्पट आणि लांबी निम्मी केली तर क्षेत्रफळ तेच. || Double one side and halve the other: the area stays.' }),
step('ga_flags', 'कर्णांवर कापून पताका || Flags cut on the diagonals', 'कर्णांनी झालेले चारही त्रिकोण क्षेत्रफळात समान || The four triangles from the diagonals have equal area', { title: 'एका पताकेचे क्षेत्रफळ || Area of one flag',
  q: '12 सेमी × 16 सेमी आयताकृती कागद दोन्ही कर्णांवर कापून चार पताका केल्या. एका पताकेचे क्षेत्रफळ? || A 12 cm by 16 cm paper is cut on both diagonals into four flags. Area of one flag?', opts: { A: '48 चौसेमी || 48 sq cm', B: '96 चौसेमी || 96 sq cm', C: '24 चौसेमी || 24 sq cm', D: '64 चौसेमी || 64 sq cm' },
  steps: [
    S('पायरी 1: एकूण || Step 1: Total', { svg: rectD, board: ['12 × 16 = 192'] }),
    S('पायरी 2: चार भाग || Step 2: Four parts', { board: ['192 ÷ 4 = 48'], again: 'आकार वेगळे दिसले तरी प्रत्येक त्रिकोणाचा पाया आणि उंची यांचा गुणाकार सारखाच, कारण O मधोमध आहे. || The shapes look different, but base times height is the same for each because O is in the middle.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 48 चौसेमी. || So the right answer is A, 48 sq cm.' }),
step('ga_rectCirc', 'वर्तुळातील आयत || Rectangle inside a circle', 'आयताचा कर्ण = वर्तुळाचा व्यास || The rectangle\'s diagonal = the circle\'s diameter', { title: 'त्रिज्या किती || The radius',
  q: 'वर्तुळाकृती बागेत 56 मी × 42 मी आयताकृती मैदान आहे; त्याचे कोपरे वर्तुळावर आहेत. बागेची त्रिज्या किती? || A 56 m by 42 m field has its corners on a circular garden\'s edge. Find the radius.', opts: { A: '35 मी || 35 m', B: '70 मी || 70 m', C: '49 मी || 49 m', D: '28 मी || 28 m' },
  steps: [
    S('पायरी 1: कर्ण || Step 1: Diagonal', { board: ['56² + 42² = 3136 + 1764 = 4900', 'कर्ण = 70 || diagonal = 70'], again: '56 आणि 42 हे 14 चे 4 पट आणि 3 पट, म्हणून 3, 4, 5 त्रिकूट: कर्ण 14 × 5 = 70. || 56 and 42 are 14 times 4 and 3, the 3, 4, 5 triple: diagonal 14 × 5 = 70.' }),
    S('पायरी 2: त्रिज्या || Step 2: Radius', { board: ['70 ÷ 2 = 35'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 35 मी. || So the right answer is A, 35 m.', tip: 'बागेचा उरलेला भाग = 22/7 × 35 × 35 − 56 × 42 = 3850 − 2352 = 1498 चौमी. || Garden left = 3850 − 2352 = 1498 sq m.' }),
step('ga_paint', 'पेटी रंगवण्याचा खर्च || Cost of painting a box', 'आधी सेमीचे मीटर करा || Change cm to m first', { title: 'रंगाचा खर्च || Painting cost',
  q: '90 सेमी × 150 सेमी × 60 सेमी पेटीच्या बाहेरील सर्व बाजू 20 रुपये चौमी दराने रंगवायच्या. खर्च किती? || A 90 cm by 150 cm by 60 cm box is painted outside at 20 rupees a sq m. What is the cost?', opts: { A: '111.60', B: '5.58', C: '1116', D: '55.80' },
  steps: [
    S('पायरी 1: मीटर || Step 1: Metres', { board: ['0.9 मी, 1.5 मी, 0.6 मी || 0.9 m, 1.5 m, 0.6 m'] }),
    S('पायरी 2: पृष्ठफळ || Step 2: Surface area', { board: ['2(0.9 × 1.5 + 1.5 × 0.6 + 0.9 × 0.6)', '2(1.35 + 0.9 + 0.54) = 5.58 चौमी || 2(1.35 + 0.9 + 0.54) = 5.58 sq m'], again: 'पेटीला 6 बाजू, समोरासमोरच्या जोड्या सारख्या. म्हणून तीन वेगळी क्षेत्रफळे काढून दुप्पट. || A box has 6 faces in matching pairs, so find three areas and double.' }),
    S('पायरी 3: खर्च || Step 3: Cost', { board: ['5.58 × 20 = 111.60'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 111.60 रुपये. || So the right answer is A, 111.60 rupees.', trap: 'सेमीत काढले तर 55,800 चौसेमी येते, दर मात्र चौमीचा. || In cm you get 55,800 sq cm, but the rate is per sq m.' }),
step('ga_net', 'घडण: समोरासमोरची पृष्ठे || Net of a cube: opposite faces', 'ओळीत एक सोडून पुढचे समोरासमोर || In a row, faces one apart are opposite', { title: 'A च्या समोर || Opposite A',
  q: 'घनाच्या घडणीत B, A, F, C एका ओळीत आहेत, D हे C च्या वर आणि E हे A च्या खाली. A च्या समोर कोणते पृष्ठ? || In a cube net B, A, F, C are in a row, D is above C and E is below A. Which face is opposite A?', opts: { A: 'B', B: 'F', C: 'C', D: 'D' },
  steps: [
    S('पायरी 1: ओळ || Step 1: The row', { svg: net, board: ['B, F: समोरासमोर || B, F: opposite', 'A, C: समोरासमोर || A, C: opposite'], again: 'ओळ गुंडाळली की चार पृष्ठे एका पट्ट्यासारखी फिरतात; एक सोडून पुढचे पृष्ठ बरोबर समोर येते. || Roll the row into a band: the face one step away lands opposite.' }),
    S('पायरी 2: उरलेले || Step 2: The rest', { board: ['D आणि E समोरासमोर || D and E: opposite'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, C. || So the right answer is C, face C.', tip: 'लगतची पृष्ठे कधीच समोरासमोर नसतात. || Touching faces are never opposite.' }),
step('ga_table', 'तक्त्यावरून प्रश्न || Questions on a table', 'प्रत्येक ओळीसाठी हवा तो हिशोब शेजारी लिहा || Write the needed working beside each row', { title: 'सर्वात जास्त फरक || The biggest gap',
  q: 'कमाल/किमान तापमान: सोम 32/20, मंगळ 35/21, बुध 30/19, गुरू 33/22. कमाल व किमान यांतील फरक सर्वात जास्त कोणत्या दिवशी? || Highest/lowest temperatures: Mon 32/20, Tue 35/21, Wed 30/19, Thu 33/22. Which day has the biggest gap?', opts: { A: 'सोमवार || Monday', B: 'मंगळवार || Tuesday', C: 'बुधवार || Wednesday', D: 'गुरुवार || Thursday' },
  steps: [
    S('पायरी 1: फरक || Step 1: Gaps', { board: ['सोम 12, मंगळ 14, बुध 11, गुरू 11 || Mon 12, Tue 14, Wed 11, Thu 11'], again: 'सर्वात जास्त कमाल तापमान विचारलेले नाही; फरक विचारला आहे. प्रत्येक दिवसाचा फरक काढूनच तुलना. || The question is not the highest temperature but the gap, so work out each day\'s gap.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, मंगळवार. || So the right answer is B, Tuesday.', tip: 'एकाच तक्त्यावर 4 ते 5 प्रश्न येतात; आधी सगळे फरक व बेरजा एकदाच लिहून ठेवा. || One table carries 4 or 5 questions; write all gaps and totals once.' }),
]);
