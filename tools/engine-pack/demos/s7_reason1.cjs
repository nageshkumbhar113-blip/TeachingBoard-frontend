const { step, saveBoth } = require('./lib.cjs');
const S = (h, x) => ({ h, ...x });
const W = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const compass = (m, labs) => W(220, 220, `<circle cx="110" cy="110" r="80" fill="none" stroke="currentColor" stroke-opacity="0.3"/><g stroke="currentColor" stroke-width="1.5">${[0, 45, 90, 135].map(a => { const r = a * Math.PI / 180; return `<line x1="${(110 - 85 * Math.sin(r)).toFixed(1)}" y1="${(110 + 85 * Math.cos(r)).toFixed(1)}" x2="${(110 + 85 * Math.sin(r)).toFixed(1)}" y2="${(110 - 85 * Math.cos(r)).toFixed(1)}"/>`; }).join('')}</g>` + labs.map(([x, y, t]) => `<text x="${x}" y="${y}" font-size="14" font-weight="700" fill="#1c7ed6">${t}</text>`).join('') + m);
const arrows = '<g stroke="#e8590c" stroke-width="4" fill="none"><line x1="110" y1="110" x2="180" y2="110"/><line x1="110" y1="110" x2="110" y2="40" stroke="#2b8a3e"/><line x1="110" y1="110" x2="60" y2="60" stroke="#ae3ec9"/></g>';
const dirMr = compass(arrows, [[102, 16, 'उ'], [102, 214, 'द'], [200, 115, 'पू'], [4, 115, 'प'], [22, 32, 'वा']]);
const dirEn = compass(arrows, [[104, 16, 'N'], [104, 214, 'S'], [204, 115, 'E'], [6, 115, 'W'], [24, 32, 'NW']]);
const ring = W(220, 220, Array.from({ length: 12 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 6, x = 110 + 85 * Math.cos(a), y = 110 + 85 * Math.sin(a), hi = i === 3 || i === 9; return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="${hi ? '#e8590c' : '#d0ebff'}"/><text x="${(x - (i + 1 > 9 ? 8 : 4)).toFixed(1)}" y="${(y + 5).toFixed(1)}" font-size="13" font-weight="700" fill="${hi ? '#fff' : '#1c7ed6'}">${i + 1}</text>`; }).join('') + '<line x1="195" y1="110" x2="25" y2="110" stroke="#e8590c" stroke-width="2" stroke-dasharray="6 4"/>');
const sun = (mr) => W(300, 120, `<circle cx="270" cy="40" r="20" fill="#fab005"/><text x="250" y="80" font-size="13" fill="currentColor">${mr ? 'पूर्व' : 'East'}</text><line x1="150" y1="30" x2="150" y2="95" stroke="currentColor" stroke-width="5"/><circle cx="150" cy="22" r="9" fill="currentColor"/><polygon points="150,95 40,110 40,100" fill="currentColor" opacity="0.35"/><text x="10" y="80" font-size="13" fill="currentColor">${mr ? 'पश्चिम' : 'West'}</text>`);
saveBoth([
step('r7rhythm', 'लय ओळखा || Find the rhythm', 'किती अक्षरांनंतर गट परत सुरू होतो ते पाहा || See after how many letters the group starts again', { title: 'पुढची दोन || The next two',
  q: 'M N O P M N O P M N ? ? || M N O P M N O P M N ? ?', opts: { A: 'M N', B: 'O P', C: 'N O', D: 'P M' },
  steps: [
    S('पायरी 1: गट पाडा || Step 1: Make groups', { board: ['M N O P | M N O P | M N ? ?'], again: 'M परत आला की नवा गट सुरू. प्रत्येक गटात 4 अक्षरे. || When M comes back a new group starts. Each group has 4 letters.' }),
    S('पायरी 2: गट पूर्ण करा || Step 2: Complete the group', { board: ['M N O P'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, O P. || So the right answer is B, O P.' }),
step('r7series2', 'संख्यामालिका: फरकांची मालिका || Number series: series of differences', 'लगतच्या पदांतील फरक काढा || Write the differences', { title: '? ची संख्या || The missing number',
  q: '3, 4, 7, 12, 19, ? || 3, 4, 7, 12, 19, ?', opts: { A: '26', B: '28', C: '30', D: '27' },
  steps: [
    S('पायरी 1: फरक || Step 1: Differences', { board: ['3 → 4 → 7 → 12 → 19', '+1, +3, +5, +7'], again: 'फरक 1, 3, 5, 7 या विषम संख्या आहेत, म्हणून पुढचा फरक 9. || The differences are the odd numbers 1, 3, 5, 7, so the next is 9.' }),
    S('पायरी 2: पुढचे पद || Step 2: Next term', { board: ['19 + 9 = 28'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 28. || So the right answer is B, 28.', tip: 'फरकातून नियम मिळाला नाही तर गुणाकार पाहा: × 2 − 1, × 2 + 1, n² + 1. || If differences show nothing, try products: × 2 − 1, × 2 + 1, n² + 1.' }),
step('r7wordSeries', 'अक्षरगट मालिका || Letter-pair series', 'प्रत्येक जागेतील अक्षर वेगळे पाहा || Watch each position separately', { title: 'पुढचा गट || Next pair',
  q: 'AZ, BY, CX, DW, ? || AZ, BY, CX, DW, ?', opts: { A: 'EU', B: 'FV', C: 'EV', D: 'EW' },
  steps: [
    S('पायरी 1: पहिली अक्षरे || Step 1: First letters', { board: ['A, B, C, D → E (+1)'] }),
    S('पायरी 2: दुसरी अक्षरे || Step 2: Second letters', { board: ['Z, Y, X, W → V (−1)'], again: 'पहिले अक्षर पुढे जाते, दुसरे मागे येते. दोन्ही जोड्या विरुद्ध अक्षरे आहेत: A आणि Z. || The first letter moves forward, the second moves back. Each pair is opposite letters, like A and Z.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, EV. || So the right answer is C, EV.' }),
step('r7rhythm2', 'लय: गट फिरतो || Rhythm: the group rotates', 'गट abc, bca, cab असा फिरतो || The group goes abc, bca, cab', { title: 'रिकाम्या जागा || The blanks',
  q: 'a b c b __ a c __ b || a b c b __ a c __ b', opts: { A: 'c a', B: 'a c', C: 'b a', D: 'c b' },
  steps: [
    S('पायरी 1: तीन-तीन चे गट || Step 1: Groups of three', { board: ['a b c | b __ a | c __ b'], again: 'पहिले अक्षर शेवटी गेले की पुढचा गट: abc मधून bca, bca मधून cab. || Move the first letter to the end to get the next group: abc gives bca, bca gives cab.' }),
    S('पायरी 2: भरा || Step 2: Fill', { board: ['a b c | b c a | c a b'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, c a. || So the right answer is A, c a.' }),
step('r7setCode', 'सामाईक अक्षरांवरून संकेत || Code from common letters', 'दोन शब्दांत सामाईक अक्षर = सामाईक संकेत || Letter common to two words = code common to them', { title: 'P चा संकेत || Code for P',
  q: 'एका भाषेत BAT = 5 2 7, TAN = 7 2 9, NAP = 9 3 2 (क्रम बदललेला असू शकतो). P चा संकेत कोणता? || In a code BAT = 5 2 7, TAN = 7 2 9, NAP = 9 3 2 (order may differ). What is the code for P?', opts: { A: '2', B: '9', C: '3', D: '5' },
  steps: [
    S('पायरी 1: तिन्हीत सामाईक || Step 1: Common to all three', { board: ['A तिन्हीत, 2 तिन्हीत → A = 2 || A in all three, 2 in all three → A = 2'] }),
    S('पायरी 2: जोडीने || Step 2: Pair by pair', { board: ['BAT, TAN: T → 7', 'TAN, NAP: N → 9', 'NAP: P = उरलेला 3 || NAP: P = the leftover 3'], again: 'NAP मध्ये N = 9 आणि A = 2 ठरले. उरलेले अक्षर P आणि उरलेला अंक 3. || In NAP we know N = 9 and A = 2. The leftover letter is P and the leftover number is 3.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, 3. || So the right answer is C, 3.' }),
step('r7symCalc', 'चिन्हांची अदलाबदल || Swapped signs', 'आधी खरी चिन्हे लिहा, मग कंस-भागाकार-गुणाकार-बेरीज-वजाबाकी || Write the real signs first, then follow the order', { title: 'किंमत काढा || Find the value',
  q: 'P म्हणजे +, Q म्हणजे ×, R म्हणजे −, S म्हणजे ÷ असेल तर 8 Q 3 R 12 S 4 P 5 = ? || If P means +, Q means ×, R means − and S means ÷, find 8 Q 3 R 12 S 4 P 5.', opts: { A: '26', B: '16', C: '20', D: '31' },
  steps: [
    S('पायरी 1: खरी चिन्हे || Step 1: Real signs', { board: ['8 × 3 − 12 ÷ 4 + 5'] }),
    S('पायरी 2: क्रम || Step 2: Order', { board: ['12 ÷ 4 = 3, 8 × 3 = 24', '24 − 3 + 5 = 26'], again: 'भागाकार आणि गुणाकार आधी, मग डावीकडून बेरीज-वजाबाकी. डावीकडून सरळ गेलो तर उत्तर चुकते. || Divide and multiply first, then add and subtract from the left. Going straight left to right gives a wrong answer.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 26. || So the right answer is A, 26.' }),
step('r7sentCode', 'वाक्यांची सांकेतिक भाषा || Sentence codes', 'दोन वाक्यांत सामाईक शब्द = सामाईक अंक || Word common to two sentences = number common to them', { title: 'एका शब्दाचा संकेत || Code of one word',
  q: '"लाल फूल छान" = 3 5 8, "छान पक्षी गातो" = 8 2 6, "लाल पक्षी" = 6 3 (क्रम बदललेला). "फूल" चा संकेत? || "red flower nice" = 3 5 8, "nice bird sings" = 8 2 6, "red bird" = 6 3 (order mixed). What is the code for "flower"?', opts: { A: '3', B: '8', C: '5', D: '6' },
  steps: [
    S('पायरी 1: सामाईक शब्द || Step 1: Common words', { board: ['पहिले व तिसरे: लाल → 3 || first and third: red → 3', 'पहिले व दुसरे: छान → 8 || first and second: nice → 8'], again: 'एक शब्द दोन वाक्यांत आहे आणि एकच अंक त्या दोन्हींत आहे, म्हणून तो त्याचा संकेत. || One word sits in two sentences and one number sits in both, so that is its code.' }),
    S('पायरी 2: उरलेला || Step 2: The leftover', { board: ['लाल फूल छान = 3 5 8 → फूल = 5 || red flower nice = 3 5 8 → flower = 5'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, 5. || So the right answer is C, 5.' }),
step('r7headstand', 'दिशा व वळणे || Directions and turns', 'वळण चित्रात काढा || Draw each turn', { title: 'शेवटी तोंड कुठे || Where does he face',
  q: 'रवी पूर्वेकडे तोंड करून उभा आहे. तो डावीकडे 90° वळला, पुन्हा डावीकडे 45° वळला. आता तोंड कोणत्या दिशेला? || Ravi faces east. He turns left 90°, then left again 45°. Which way does he face now?', opts: { A: 'उत्तर || north', B: 'वायव्य || north-west', C: 'नैर्ऋत्य || south-west', D: 'ईशान्य || north-east' },
  steps: [
    S('पायरी 1: पूर्व ते उत्तर || Step 1: East to north', { svg: dirMr + ' || ' + dirEn, board: ['पूर्व + डावीकडे 90° = उत्तर || east + left 90° = north'], again: 'डावीकडे वळणे म्हणजे घड्याळाच्या उलट दिशेने फिरणे. पूर्वेकडून उलट फिरले की उत्तर. || Turning left is turning against the clock. From east that brings you to north.' }),
    S('पायरी 2: आणखी 45° || Step 2: Another 45°', { board: ['उत्तर + डावीकडे 45° = वायव्य || north + left 45° = north-west'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, वायव्य. || So the right answer is B, north-west.', tip: 'शीर्षासन केले तर डावा-उजवा आणि वर-खाली उलटे होतात: तोंड उत्तरेकडे असेल तर उजवा हात पश्चिमेकडे. || In a headstand left-right flips: facing north, the right hand points west.' }),
step('r7rankPlus', 'वर्तुळातील रचना || Seating in a circle', 'समोरासमोर = एकूणाच्या अर्ध्याने पुढे || Opposite = half the total ahead', { title: 'समोर कोण || Who is opposite',
  q: '12 मुले वर्तुळात समान अंतरावर 1 ते 12 क्रमाने उभी आहेत. 4 क्रमांकाच्या समोर कोण? || 12 children stand evenly in a circle numbered 1 to 12. Who is opposite number 4?', opts: { A: '8', B: '10', C: '9', D: '11' },
  steps: [
    S('पायरी 1: अर्धे वर्तुळ || Step 1: Half the circle', { svg: ring, board: ['12 ÷ 2 = 6'], again: 'घड्याळातही 4 च्या समोर 10 असतो. अर्धे वर्तुळ म्हणजे 6 पावले. || On a clock face too, 10 is opposite 4. Half the circle is 6 steps.' }),
    S('पायरी 2: पुढे || Step 2: Ahead', { board: ['4 + 6 = 10'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 10. || So the right answer is B, 10.', tip: 'बेरीज 12 पेक्षा जास्त आली तर 12 वजा करा: 9 च्या समोर 15 − 12 = 3. || If it goes over 12, take 12 away: opposite 9 is 15 − 12 = 3.' }),
step('r7sunDir', 'सावली व सूर्य || Shadow and sun', 'सावली नेहमी सूर्याच्या उलट बाजूला || The shadow is always away from the sun', { title: 'तोंड कुठे || Which way he faces',
  q: 'सकाळी अजयची सावली त्याच्या डाव्या हाताला पडली. त्याचे तोंड कोणत्या दिशेला? || In the morning Ajay\'s shadow falls on his left. Which way is he facing?', opts: { A: 'उत्तर || north', B: 'दक्षिण || south', C: 'पूर्व || east', D: 'पश्चिम || west' },
  steps: [
    S('पायरी 1: सावली कुठे || Step 1: Where the shadow is', { svg: sun(true) + ' || ' + sun(false), board: ['सकाळी सूर्य पूर्वेला → सावली पश्चिमेला || morning sun in the east → shadow to the west'] }),
    S('पायरी 2: डावा हात पश्चिम || Step 2: Left hand west', { board: ['डावा हात पश्चिम → तोंड उत्तर || left hand west → facing north'], again: 'उत्तरेकडे तोंड करून उभे राहा: उजवा हात पूर्वेला, डावा हात पश्चिमेला. सावली पश्चिमेला म्हणजे डाव्या हाताला. || Stand facing north: the right hand points east and the left hand west. The shadow to the west is on the left.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, उत्तर. || So the right answer is A, north.', tip: 'संध्याकाळी सूर्य पश्चिमेला, सावली पूर्वेला. || In the evening the sun is in the west and the shadow falls east.' }),
step('r7gridPuzzle', 'माहितीचे कोडे || Logic grid puzzle', 'ठरलेले आधी लिहा, मग उरलेले || Fix the sure ones first, then the rest', { title: 'क्रिकेट कोण खेळतो || Who plays cricket',
  q: 'गौरी, हर्ष, चेतन यांचे खेळ क्रिकेट, बुद्धिबळ, कबड्डी (प्रत्येकाचा एक). हर्ष बुद्धिबळ खेळतो. गौरी क्रिकेट खेळत नाही. क्रिकेट कोण खेळतो? || Gauri, Harsh and Chetan play cricket, chess and kabaddi, one each. Harsh plays chess. Gauri does not play cricket. Who plays cricket?', opts: { A: 'गौरी || Gauri', B: 'हर्ष || Harsh', C: 'चेतन || Chetan', D: 'सांगता येत नाही || cannot say' },
  steps: [
    S('पायरी 1: ठरलेले || Step 1: Sure facts', { board: ['हर्ष: बुद्धिबळ ✓ || Harsh: chess ✓'] }),
    S('पायरी 2: उरलेले || Step 2: What is left', { board: ['गौरी: क्रिकेट नाही, बुद्धिबळ नाही → कबड्डी || Gauri: not cricket, not chess → kabaddi', 'चेतन: क्रिकेट || Chetan: cricket'], again: 'प्रत्येकाचा एकच खेळ. हर्षने बुद्धिबळ घेतला, गौरीला क्रिकेट नाही, म्हणून गौरीला कबड्डी. उरलेला क्रिकेट चेतनचा. || One game each. Harsh has chess, Gauri cannot have cricket, so Gauri has kabaddi. Cricket is left for Chetan.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, चेतन. || So the right answer is C, Chetan.' }),
step('r7calYears', 'सारखी दिनदर्शिका || Same calendar', 'विषम दिवसांची बेरीज 7 ची पट झाली की दिनदर्शिका परत || The calendar repeats when odd days add to a multiple of 7', { title: '2023 ची दिनदर्शिका || The 2023 calendar',
  q: '2023 ची दिनदर्शिका पुन्हा पहिल्यांदा कोणत्या वर्षी जशीच्या तशी लागू होईल? || In which year will the 2023 calendar first be used again?', opts: { A: '2029', B: '2030', C: '2034', D: '2028' },
  steps: [
    S('पायरी 1: विषम दिवस || Step 1: Odd days', { board: ['साधे वर्ष = 1, लीप वर्ष = 2 || ordinary year = 1, leap year = 2', '2023 1, 2024 2, 2025 1, 2026 1, 2027 1, 2028 2'], again: '365 दिवस म्हणजे 52 आठवडे आणि 1 दिवस. म्हणून पुढचे वर्ष एक वार पुढे सुरू होते, लीप वर्षानंतर दोन. || 365 days is 52 weeks and 1 day, so the next year starts one weekday later, two after a leap year.' }),
    S('पायरी 2: 7 होईपर्यंत || Step 2: Until it makes 7s', { board: ['2023 ते 2033: 1+2+1+1+1+2+1+1+1+2+1 = 14 || 2023 to 2033: 1+2+1+1+1+2+1+1+1+2+1 = 14', '14 = 7 × 2, 2034 साधे वर्ष ✓ || 14 = 7 × 2, 2034 ordinary ✓'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, 2034. || So the right answer is C, 2034.', trap: 'अंदाजाने 6 वर्षे मिळवू नका; विषम दिवस मोजा आणि नवे वर्ष लीप आहे का तेही पाहा. || Do not just add 6 years; count the odd days and check whether the new year is a leap year.' }),
step('r7dayLogic', 'वारांचे तर्क || Day logic', '7 दिवसांनी तोच वार || The same day comes every 7 days', { title: '45 दिवसांनी || 45 days later',
  q: 'आज सोमवार आहे. 45 दिवसांनी कोणता वार? || Today is Monday. What day will it be 45 days later?', opts: { A: 'बुधवार || Wednesday', B: 'गुरुवार || Thursday', C: 'शुक्रवार || Friday', D: 'मंगळवार || Tuesday' },
  steps: [
    S('पायरी 1: आठवडे काढून टाका || Step 1: Drop whole weeks', { board: ['45 = 7 × 6 + 3'], again: '42 दिवसांनी पुन्हा सोमवारच येतो, कारण पूर्ण 6 आठवडे. फक्त उरलेले 3 दिवस मोजायचे. || After 42 days it is Monday again, 6 full weeks. Only the 3 left over need counting.' }),
    S('पायरी 2: 3 पुढे || Step 2: 3 ahead', { board: ['सोमवार → मंगळ, बुध, गुरु || Monday → Tue, Wed, Thu'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, गुरुवार. || So the right answer is B, Thursday.' }),
step('r7age2', 'वय: गटाची सरासरी || Age: group average', 'नवी एकूण − जुनी एकूण = नव्याचे वय || New total − old total = newcomer\'s age', { title: 'शिक्षकांचे वय || The teacher\'s age',
  q: '30 विद्यार्थ्यांच्या वयाची सरासरी 12 वर्षे. शिक्षकांना धरल्यावर सरासरी 13 होते. शिक्षकांचे वय किती? || The average age of 30 pupils is 12. With the teacher it becomes 13. How old is the teacher?', opts: { A: '43', B: '13', C: '42', D: '40' },
  steps: [
    S('पायरी 1: जुनी बेरीज || Step 1: Old total', { board: ['30 × 12 = 360'] }),
    S('पायरी 2: नवी बेरीज || Step 2: New total', { board: ['31 × 13 = 403', '403 − 360 = 43'], again: 'शिक्षक आल्यावर माणसे 31 झाली. नव्या बेरजेतील वाढ म्हणजे शिक्षकांचे वय. || With the teacher there are 31 people. The rise in the total is the teacher\'s age.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 43. || So the right answer is A, 43.', tip: 'छोटा मार्ग: नवी सरासरी + 30 × वाढ = 13 + 30 = 43. || Shortcut: new average + 30 × rise = 13 + 30 = 43.' }),
step('r7wordMake', 'अक्षरांपासून शब्द || Make a word', 'आधी शब्द ओळखा, मग स्थान मोजा || Find the word, then count the place', { title: 'तिसरे अक्षर || The third letter',
  q: 'E, H, S, O, U या अक्षरांपासून अर्थपूर्ण इंग्रजी शब्द बनवा. डावीकडून तिसरे अक्षर कोणते? || Make an English word from E, H, S, O, U. What is the third letter from the left?', opts: { A: 'O', B: 'U', C: 'S', D: 'H' },
  steps: [
    S('पायरी 1: शब्द || Step 1: The word', { board: ['H O U S E'], again: 'पाच अक्षरी, राहायची जागा: HOUSE, म्हणजे घर. || Five letters, a place to live: HOUSE.' }),
    S('पायरी 2: स्थान || Step 2: Position', { board: ['H(1) O(2) U(3)'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, U. || So the right answer is B, U.' }),
step('r7groupLetters', 'अक्षरगटांतून अक्षर || Letter from groups', 'गट लिहून काढा || Write the groups out', { title: 'तिसऱ्या गटातील चौथे || 4th of the 3rd group',
  q: 'इंग्रजी अक्षरमाला पाच-पाच अक्षरांच्या गटांत लिहिली. तिसऱ्या गटातील चौथे अक्षर कोणते? || The English alphabet is written in groups of five. What is the fourth letter of the third group?', opts: { A: 'M', B: 'N', C: 'O', D: 'L' },
  steps: [
    S('पायरी 1: गट || Step 1: Groups', { board: ['ABCDE, FGHIJ, KLMNO, PQRST, UVWXY, Z'] }),
    S('पायरी 2: स्थान || Step 2: Position', { board: ['तिसरा गट KLMNO → चौथे N || third group KLMNO → fourth N', 'किंवा 2 × 5 + 4 = 14 = N || or 2 × 5 + 4 = 14 = N'], again: 'आधीच्या दोन गटांत 10 अक्षरे संपली. पुढचे चौथे म्हणजे 14 वे. || The first two groups use 10 letters; the fourth after that is the 14th.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, N. || So the right answer is B, N.' }),
step('r7sentPos', 'वाक्यातील शब्दाचे स्थान || Place of a word in a sentence', 'उजवीकडून स्थान = एकूण − डावीकडून + 1 || From right = total − from left + 1', { title: 'उजवीकडून कितवा || Which from the right',
  q: '"आज शाळेत सर्व मुलांनी झाडे लावली." यात "मुलांनी" उजवीकडून कितवा शब्द? || In "Today all the children planted trees." which word from the right is "children"?', opts: { A: '4', B: '3', C: '2', D: '5' },
  steps: [
    S('पायरी 1: क्रमांक द्या || Step 1: Number them', { board: ['आज 1, शाळेत 2, सर्व 3, मुलांनी 4, झाडे 5, लावली 6 || Today 1, all 2, the 3, children 4, planted 5, trees 6'] }),
    S('पायरी 2: उजवीकडून || Step 2: From the right', { board: ['6 − 4 + 1 = 3'], again: 'उजवीकडून मोजा: लावली 1, झाडे 2, मुलांनी 3. सूत्राने तेच येते. || Count from the right: last word 1, next 2, then 3. The formula gives the same.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 3. || So the right answer is B, 3.' }),
step('r7sentCount', 'वाक्यातील शब्द मोजणी || Counting words in a sentence', 'प्रत्येक शब्दावर खूण करत मोजा || Tick each word as you count', { title: 'किती शब्द || How many words',
  q: '"आंबा आणि संत्री गोड आहेत." यात अनुस्वार असलेले शब्द किती? || In "The cat and the dog ran home." how many words have exactly three letters?', opts: { A: '1 || 5', B: '2 || 6', C: '3 || 7', D: '4 || 4' },
  steps: [
    S('पायरी 1: एकेक शब्द || Step 1: Word by word', { board: ['आंबा ✓, आणि ✗, संत्री ✓, गोड ✗, आहेत ✗ || The ✓, cat ✓, and ✓, the ✓, dog ✓, ran ✓, home ✗'], again: 'अनुस्वार म्हणजे अक्षरावरचा टिंब. आणि मध्ये ण आहे, टिंब नाही. || Count the letters of each word; home has four, so it is out.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 2. || So the right answer is B, 6.' }),
step('r7jumble', 'अक्षरे लावून शब्द || Unjumble the word', 'सुरुवातीला येणारे अक्षर शोधा || Find the letter that starts it', { title: 'तो कशाचे नाव || What it names',
  q: '"र, गा, ज" ही अक्षरे योग्य क्रमाने लावून शब्द बनवा. तो कशाचे नाव आहे? || Arrange R, O, C, A, R, T into a word. What does it name?', opts: { A: 'फळ || fruit', B: 'भाजी || vegetable', C: 'फूल || flower', D: 'प्राणी || animal' },
  steps: [
    S('पायरी 1: शब्द || Step 1: The word', { board: ['गा ज र → गाजर || C A R R O T → CARROT'], again: 'केशरी, लांबट, जमिनीखाली वाढणारी. || Orange, long, grows under the ground.' }),
    S('पायरी 2: प्रकार || Step 2: Kind', { board: ['गाजर → भाजी || carrot → vegetable'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, भाजी. || So the right answer is B, vegetable.' }),
step('r7alphaRearr', 'बदललेली अक्षरमाला || Rearranged alphabet', 'नवी मालिका लिहूनच मोजा || Write the new order before counting', { title: 'पाचवे अक्षर || The fifth letter',
  q: 'इंग्रजी अक्षरमालेची पहिली 13 अक्षरे उलट्या क्रमाने आणि बाकीची तशीच लिहिली. डावीकडून पाचवे अक्षर कोणते? || The first 13 letters of the alphabet are reversed and the rest kept. What is the fifth letter from the left?', opts: { A: 'E', B: 'I', C: 'H', D: 'J' },
  steps: [
    S('पायरी 1: नवी सुरुवात || Step 1: The new start', { board: ['M L K J I H ... A N O ... Z'], again: 'पहिले 13 उलटे म्हणजे सुरुवात M ने, 13 वे अक्षर. || Reversing the first 13 means it starts with M, the 13th letter.' }),
    S('पायरी 2: मोजा || Step 2: Count', { board: ['M1 L2 K3 J4 I5', '13 − 5 + 1 = 9 = I'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, I. || So the right answer is B, I.', trap: 'जुन्या मालिकेतील पाचवे E घेऊ नका. || Do not take E, the fifth of the old order.' }),
step('r7dictOrder', 'शब्दकोशातील क्रम || Dictionary order', 'पहिले अक्षर, ते सारखे तर दुसरे || First letter; if equal, the second', { title: 'तिसरा शब्द || The third word',
  q: 'शब्दकोशाप्रमाणे लावल्यावर तिसरा शब्द कोणता? कमळ, आंबा, घर, पतंग, खडू || In dictionary order, which word is third? lotus, mango, house, kite, chalk', opts: { A: 'कमळ || lotus', B: 'खडू || kite', C: 'घर || house', D: 'पतंग || mango' },
  steps: [
    S('पायरी 1: पहिली अक्षरे || Step 1: First letters', { board: ['आ, क, ख, घ, प || c, h, k, l, m'], again: 'मराठीत आधी स्वर अ, आ, इ, मग क, ख, ग, घ. || In English just follow a, b, c to z.' }),
    S('पायरी 2: क्रम || Step 2: Order', { board: ['आंबा, कमळ, खडू, घर, पतंग || chalk, house, kite, lotus, mango'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, खडू. || So the right answer is B, kite.' }),
step('r7triNum', 'अक्षरांना त्रिकोणी संख्या || Triangular numbers for letters', '1, 3, 6, 10, 15: फरक 2, 3, 4, 5 || 1, 3, 6, 10, 15: steps 2, 3, 4, 5', { title: 'E − C',
  q: 'A = 1, B = 3, C = 6, D = 10 अशा त्रिकोणी संख्या अक्षरांना दिल्या. E − C = ? || Letters get triangular numbers: A = 1, B = 3, C = 6, D = 10. Find E − C.', opts: { A: '9', B: '5', C: '10', D: '2' },
  steps: [
    S('पायरी 1: E || Step 1: E', { board: ['10 + 5 = 15'], again: 'n वी त्रिकोणी संख्या = 1 + 2 + ... + n. E पाचवे, म्हणून 1 + 2 + 3 + 4 + 5 = 15. || The nth triangular number is 1 + 2 + ... + n. E is fifth, so 15.' }),
    S('पायरी 2: वजा || Step 2: Subtract', { board: ['15 − 6 = 9'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 9. || So the right answer is A, 9.', tip: 'उजवीकडून दिल्या तर Z = 1, Y = 3. आधी उजवीकडून स्थान काढा: 27 − स्थान. || If given from the right, Z = 1, Y = 3; first find the place from the right: 27 − place.' }),
step('r7alphaPos', 'अक्षरमालेतील स्थान || Place in the alphabet', 'उजवीकडे = स्थान अधिक, डावीकडे = वजा || Right adds, left subtracts', { title: 'H च्या उजवीकडील सहावे || 6th to the right of H',
  q: 'डावीकडून 8 व्या अक्षराच्या उजवीकडील सहावे अक्षर कोणते? || What is the 6th letter to the right of the 8th letter from the left?', opts: { A: 'M', B: 'N', C: 'O', D: 'B' },
  steps: [
    S('पायरी 1: स्थाने मिळवा || Step 1: Add places', { board: ['8 + 6 = 14'] }),
    S('पायरी 2: 14 वे अक्षर || Step 2: 14th letter', { board: ['EJOTY: E5 J10 O15 → 14 = N'], again: 'EJOTY लक्षात ठेवा: 5, 10, 15, 20, 25. 15 चा O, त्याच्या आधी N. || Remember EJOTY: 5, 10, 15, 20, 25. O is 15, so N is 14.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, N. || So the right answer is B, N.' }),
step('r7alphaCalc', 'अक्षरमाला गणित || Alphabet arithmetic', 'अक्षर → स्थान → गणित → अक्षर || Letter → number → work → letter', { title: 'D च्या चौपट || Four times D',
  q: 'ज्या अक्षराचे स्थान D च्या स्थानाच्या चौपट आहे ते अक्षर कोणते? || Which letter\'s place is four times the place of D?', opts: { A: 'P', B: 'Q', C: 'O', D: 'L' },
  steps: [
    S('पायरी 1: गणित || Step 1: Work', { board: ['D = 4', '4 × 4 = 16'] }),
    S('पायरी 2: 16 वे अक्षर || Step 2: 16th letter', { board: ['O = 15 → P = 16'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, P. || So the right answer is A, P.' }),
step('r7words', 'शब्दातील पुन्हा आलेले अक्षर || Letter repeated inside a word', 'प्रत्येक शब्द वेगळा तपासा || Check each word on its own', { title: 'किती शब्द || How many words',
  q: '"Seema reads books daily." या वाक्यात आपल्यातच एखादे अक्षर पुन्हा आलेले शब्द किती? || In "Seema reads books daily." how many words have a letter repeated inside them?', opts: { A: '1', B: '2', C: '3', D: '4' },
  steps: [
    S('पायरी 1: तपासा || Step 1: Check', { board: ['Seema: e दोनदा ✓ || Seema: e twice ✓', 'reads ✗', 'books: o दोनदा ✓ || books: o twice ✓', 'daily ✗'], again: 'एकाच शब्दात तेच अक्षर दोनदा आले का ते पाहायचे, दुसऱ्या शब्दात नव्हे. || Look for the same letter twice in one word, not across words.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 2. || So the right answer is B, 2.' }),
]);
