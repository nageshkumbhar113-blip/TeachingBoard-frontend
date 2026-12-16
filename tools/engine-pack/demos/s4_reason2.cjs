const { step, saveBoth } = require('./lib.cjs');
const S = (h, x) => ({ h, ...x });
const W = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const T = (x, y, t, c = 'currentColor', s = 16) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="middle" fill="${c}">${t}</text>`;
const figAna = W(330, 90, '<circle cx="35" cy="45" r="14" fill="none" stroke="currentColor" stroke-width="3"/>' + T(80, 52, ':') + '<circle cx="125" cy="45" r="34" fill="none" stroke="currentColor" stroke-width="3"/>' + T(175, 52, '::') + '<rect x="205" y="31" width="28" height="28" fill="none" stroke="currentColor" stroke-width="3"/>' + T(255, 52, ':') + T(300, 55, '?', '#e8590c', 28));
const figOdd = W(330, 90, [['<rect x="15" y="20" width="50" height="50"/>', 'A'], ['<rect x="95" y="28" width="70" height="36"/>', 'B'], ['<polygon points="185,70 205,22 255,22 235,70"/>', 'C'], ['<polygon points="295,20 270,70 320,70"/>', 'D']].map(([s, l], i) => `<g fill="none" stroke="currentColor" stroke-width="3">${s}</g>` + T([40, 130, 220, 295][i], 88, l, '#e8590c', 13)).join(''));
const venn2 = W(260, 160, '<circle cx="95" cy="80" r="65" fill="#1c7ed6" fill-opacity=".2" stroke="#1c7ed6" stroke-width="2"/><circle cx="165" cy="80" r="65" fill="#f59f00" fill-opacity=".25" stroke="#f59f00" stroke-width="2"/>' + T(70, 85, '15') + T(130, 85, '3', '#e03131') + T(190, 85, '12') + T(70, 155, 'C', '#1c7ed6', 13) + T(190, 155, 'F', '#f59f00', 13));
const nest = W(200, 200, '<circle cx="100" cy="100" r="90" fill="#d0ebff" stroke="currentColor" stroke-width="2"/><circle cx="100" cy="115" r="58" fill="#ffe8cc" stroke="currentColor" stroke-width="2"/><circle cx="100" cy="130" r="28" fill="#b2f2bb" stroke="currentColor" stroke-width="2"/>' + T(100, 40, '1', 'currentColor', 15) + T(100, 82, '2', 'currentColor', 15) + T(100, 136, '3', 'currentColor', 15));
saveBoth([
// ── अक्षर-अंक मोजणी ──
step('poemCount', 'ओळीतील शब्द मोजणे || Counting words in a line', 'प्रत्येक शब्दाचे अक्षर मोजा || Count each word', { title: 'तीन अक्षरी शब्द || Five-letter words',
  q: '"पाऊस आला मोठा, धावत आला गोठा" या ओळीत तीन अक्षरी शब्द किती? || How many five-letter words are in the line "The small birds sang sweet songs"?', opts: { A: '1', B: '2', C: '3', D: '4' },
  steps: [
    S('पायरी 1: एक एक शब्द || Step 1: Word by word', { board: ['पाऊस: पा, ऊ, स = 3 ✓ || The 3, small 5 ✓', 'आला 2, मोठा 2 || birds 5 ✓, sang 4', 'धावत: धा, व, त = 3 ✓ || sweet 5 ✓', 'आला 2, गोठा 2 || songs 5 ✓'], again: 'प्रत्येक शब्दावर बोट ठेवून अक्षरे मोजा आणि बरोबर असलेल्यावर खूण करा. एकही शब्द सोडू नका. || Put a finger on each word, count its letters and tick the ones that fit. Skip none.' }),
    S('पायरी 2: मोजा || Step 2: Count', { board: ['पाऊस, धावत = 2 || small, birds, sweet, songs = 4'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 2. || So the right answer is D, 4.', tip: 'मोजताना शब्दांवर खुणा करा, म्हणजे एकही सुटत नाही. || Tick the words while counting so none is missed.' }),
step('alphaWord', 'स्थानांवरून शब्द || A word from letter places', 'उजवीकडून n वे = 27 − n || n-th from the right = 27 − n', { title: 'प्राण्याचे नाव || An animal’s name',
  q: 'इंग्रजी वर्णमालेत उजवीकडून 24 वे, 26 वे आणि 7 वे अक्षर क्रमाने जोडले तर कोणता प्राणी? || Join the 24th, 26th and 7th letters from the right of the English alphabet. Which animal?', opts: { A: 'DOG', B: 'CAT', C: 'RAT', D: 'COW' },
  steps: [
    S('पायरी 1: डावीकडून क्रमांक || Step 1: Number from the left', { board: ['27 − 24 = 3 → C', '27 − 26 = 1 → A', '27 − 7 = 20 → T'], again: 'Z उजवीकडून पहिले आणि डावीकडून 26 वे. म्हणून दोन्ही क्रमांकांची बेरीज नेहमी 27. || Z is 1st from the right and 26th from the left. So the two numbers always add up to 27.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, CAT. || So the right answer is B, CAT.' }),
step('letterFreq', 'सारख्या वेळा येणारी अक्षरे || Letters that come equally often', 'प्रत्येक अक्षराचे टॅली || Tally each letter', { title: 'किती वेळा || How many times',
  q: 'प प प भ प भ प र र त त त यात कोणती अक्षरे सारख्या वेळा आली आहेत? || In P P P B P B P R R T T T, which letters come the same number of times?', opts: { A: 'प आणि त || P and T', B: 'भ आणि र || B and R', C: 'र आणि त || R and T', D: 'प आणि भ || P and B' },
  steps: [
    S('पायरी 1: मोजा || Step 1: Count', { board: ['प 5, भ 2, र 2, त 3 || P 5, B 2, R 2, T 3'], again: 'एक अक्षर घेऊन पूर्ण ओळीत किती वेळा आले ते मोजा, मग पुढचे अक्षर. || Take one letter, count it through the whole line, then the next letter.' }) ],
  answer: 'म्हणून बरोबर उत्तर B. || So the right answer is B.' }),
step('pairCond', 'अटीनुसार जोड्या || Pairs by a condition', 'शेजारी शेजारी पाहा || Look at neighbours', { title: '5 नंतर लगेच 4 || 4 right after 5',
  q: '5 3 2 7 5 4 5 4 5 4 9 3 5 4 2 6 या मालिकेत 5 च्या लगेच नंतर 4 असे किती वेळा आले? || In 5 3 2 7 5 4 5 4 5 4 9 3 5 4 2 6, how many times does 4 come right after 5?', opts: { A: '3', B: '5', C: '4', D: '2' },
  steps: [
    S('पायरी 1: प्रत्येक 5 पाहा || Step 1: Check every 5', { board: ['5 3 नाही || 5 3 no', '5 4 ✓, 5 4 ✓, 5 4 ✓', '5 4 ✓ (शेवटचा) || 5 4 ✓ (last one)'], again: 'प्रत्येक 5 वर थांबा आणि फक्त त्याच्या लगेच उजवीकडचा अंक पाहा. || Stop at each 5 and look only at the digit just to its right.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, 4. || So the right answer is C, 4.' }),
step('alpha', 'वर्णमालेतील स्थान || Place in the alphabet', 'EJOTY वापरा || Use EJOTY', { title: '22 वे अक्षर || The 22nd letter',
  q: 'इंग्रजी वर्णमालेत डावीकडून 22 व्या अक्षराच्या उजवीकडील तिसरे अक्षर कोणते? || In the English alphabet, which is the 3rd letter to the right of the 22nd letter from the left?', opts: { A: 'X', B: 'Y', C: 'Z', D: 'W' },
  steps: [
    S('पायरी 1: 22 वे || Step 1: The 22nd', { board: ['T = 20, U 21, V 22'] }),
    S('पायरी 2: उजवीकडे 3 || Step 2: 3 to the right', { board: ['22 + 3 = 25 → Y'], again: 'उजवीकडे म्हणजे पुढची अक्षरे: W, X, Y. तिसरे Y. || To the right means the letters after: W, X, Y. The third is Y.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, Y. || So the right answer is B, Y.' }),
step('wordPos', 'शब्दातील अक्षराचे स्थान || A letter’s place in a word', 'शब्दात मोजा, वर्णमालेत नाही || Count in the word, not the alphabet', { title: 'KNOWLEDGE', q: 'KNOWLEDGE या शब्दात K च्या उजवीकडील तिसरे अक्षर कोणते? || In KNOWLEDGE, which is the 3rd letter to the right of K?', opts: { A: 'N', B: 'O', C: 'W', D: 'L' },
  steps: [
    S('पायरी 1: मोजा || Step 1: Count', { board: ['K → N 1, O 2, W 3'], again: 'वर्णमालेतले K नंतरचे अक्षर नाही, तर या शब्दात K नंतर आलेली अक्षरे मोजायची. || Not the letters after K in the alphabet, but those after K in this word.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, W. || So the right answer is C, W.' }),
step('digitCount', 'अटीनुसार मोजणी || Counting by a condition', 'प्रत्येक 7 तपासा || Check every 7', { title: '3 नंतर 7 || 7 after 3',
  q: '3 7 5 7 3 7 1 3 7 4 3 7 या मालिकेत ज्या 7 च्या लगेच आधी 3 आहे असे 7 किती? || In 3 7 5 7 3 7 1 3 7 4 3 7, how many 7s have a 3 just before them?', opts: { A: '3', B: '4', C: '5', D: '6' },
  steps: [
    S('पायरी 1: प्रत्येक 7 || Step 1: Every 7', { board: ['3 7 ✓, 5 7 नाही || 3 7 ✓, 5 7 no', '3 7 ✓, 3 7 ✓, 3 7 ✓', 'एकूण 4 || total 4'], again: 'प्रत्येक 7 वर बोट ठेवा आणि फक्त त्याच्या डावीकडचा अंक पाहा. || Put a finger on each 7 and look only at the digit on its left.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 4. || So the right answer is B, 4.' }),
// ── सहसंबंध ──
step('wordAnalogy', 'शब्द सहसंबंध || Word analogy', 'पहिल्या जोडीचे नाते शोधा || Find the link in the first pair', { title: 'विरुद्ध अर्थ || Opposites',
  q: 'सुरुवात : शेवट :: प्रकाश : ? || Beginning : end :: light : ?', opts: { A: 'दिवा || lamp', B: 'सूर्य || sun', C: 'अंधार || darkness', D: 'उजेड || brightness' },
  steps: [
    S('पायरी 1: पहिली जोडी || Step 1: The first pair', { board: ['सुरुवात आणि शेवट विरुद्धार्थी || beginning and end are opposites'], again: 'पहिल्या जोडीचे नाते एका वाक्यात सांगा: शेवट म्हणजे सुरुवातीच्या उलट. मग तेच वाक्य दुसऱ्या जोडीला लावा. || Say the first pair’s link in a sentence: end is the opposite of beginning. Use the same sentence for the second pair.' }),
    S('पायरी 2: लावा || Step 2: Apply', { board: ['प्रकाशाच्या उलट अंधार || the opposite of light is darkness'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, अंधार. || So the right answer is C, darkness.', trap: 'दिवा, सूर्य प्रकाशाशी जोडलेले आहेत, पण विरुद्ध नाहीत. || Lamp and sun go with light, but are not its opposite.' }),
step('analogy', 'संख्या सहसंबंध || Number analogy', 'पहिल्या जोडीचा नियम || The first pair’s rule', { title: 'वर्ग || Squares',
  q: '5 : 25 :: 7 : ? || 5 : 25 :: 7 : ?', opts: { A: '35', B: '14', C: '42', D: '49' },
  steps: [
    S('पायरी 1: नियम || Step 1: The rule', { board: ['5 × 5 = 25'], again: '25 म्हणजे 5 पाच वेळा, म्हणजे 5 चा वर्ग. 5 गुणिले 5 असेही होते आणि 5 अधिक 20 असेही. दुसऱ्या जोडीत जो नियम नेमका बसेल तो घ्या. || 25 is 5 five times, the square of 5. Choose the rule that fits exactly.' }),
    S('पायरी 2: लावा || Step 2: Apply', { board: ['7 × 7 = 49'] }) ],
  answer: 'म्हणून बरोबर उत्तर D, 49. || So the right answer is D, 49.', trap: '7 × 5 = 35 करू नका. नियम म्हणजे संख्येचा स्वतःशी गुणाकार. || Do not do 7 × 5 = 35. The rule is the number times itself.' }),
step('letterAnalogy', 'अक्षर सहसंबंध || Letter analogy', 'प्रत्येक अक्षर किती पुढे || How far each letter moves', { title: 'LN : NP',
  q: 'LN : NP :: PR : ? || LN : NP :: PR : ?', opts: { A: 'RT', B: 'QS', C: 'ST', D: 'RS' },
  steps: [
    S('पायरी 1: नियम || Step 1: The rule', { board: ['L → N (+2), N → P (+2)'] }),
    S('पायरी 2: लावा || Step 2: Apply', { board: ['P → R, R → T', 'RT'], again: 'प्रत्येक अक्षर दोन पावले पुढे. P नंतर Q, R; R नंतर S, T. || Each letter moves two steps on. After P come Q, R; after R come S, T.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, RT. || So the right answer is A, RT.' }),
step('f:analogy', 'आकृती सहसंबंध || Figure analogy', 'पहिल्या जोडीत काय बदलले || What changed in the first pair', { title: 'लहान ते मोठा || Small to big',
  q: 'लहान वर्तुळ : मोठे वर्तुळ :: लहान चौरस : ? || Small circle : big circle :: small square : ?', opts: { A: 'मोठा चौरस || big square', B: 'मोठे वर्तुळ || big circle', C: 'लहान त्रिकोण || small triangle', D: 'लहान चौरस || small square' },
  steps: [
    S('पायरी 1: बदल पाहा || Step 1: See the change', { svg: figAna, board: ['आकार तोच, फक्त मोठा झाला || same shape, only bigger'], again: 'पहिल्या जोडीत आकार बदलला नाही, रंग बदलला नाही, फक्त मोठा झाला. तेवढाच बदल चौरसात करा. || In the first pair the shape and colour stay; only the size grows. Make the same change to the square.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, मोठा चौरस. || So the right answer is A, big square.' }),
// ── वर्गीकरण ──
step('groupMatch', 'गटाशी जुळणारे || What fits the group', 'गटाचा सामाईक गुण || The group’s common feature', { title: 'फुलांचा गट || A group of flowers',
  q: 'गुलाब, मोगरा, जास्वंद या गटात कोणते बसेल? || Which fits the group rose, jasmine, hibiscus?', opts: { A: 'आंबा || mango', B: 'चाफा || champa flower', C: 'गहू || wheat', D: 'कडुनिंब || neem' },
  steps: [
    S('पायरी 1: सामाईक गुण || Step 1: The common feature', { board: ['तिन्ही फुले || all three are flowers', 'चाफा पण फूल || champa is also a flower'], again: 'गटातल्या सगळ्यांना लागू पडणारे एक वाक्य शोधा: ही सगळी फुले आहेत. मग त्या वाक्यात कोणता पर्याय बसतो ते पाहा. || Find one sentence true for all: these are all flowers. Then see which option fits that sentence.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, चाफा. || So the right answer is B, champa.' }),
step('wordOdd', 'गटात न बसणारा शब्द || The odd word', 'तिघांचा सामाईक गुण, चौथ्याचा वेगळा || Three share a feature, one does not', { title: 'जमिनीखाली वाढणारे || Growing under the ground',
  q: 'गटात न बसणारा शब्द: गाजर, मुळा, बटाटा, आंबा || The odd one: carrot, radish, potato, mango', opts: { A: 'गाजर || carrot', B: 'मुळा || radish', C: 'बटाटा || potato', D: 'आंबा || mango' },
  steps: [
    S('पायरी 1: सामाईक गुण || Step 1: The common feature', { board: ['गाजर, मुळा, बटाटा जमिनीखाली वाढतात || carrot, radish, potato grow under the ground', 'आंबा झाडावर येतो || mango grows on a tree'], again: 'प्रत्येक शब्दाबद्दल विचारा: कुठे वाढतो, कसा खातो, कोणता रंग. ज्या प्रश्नाने एकच वेगळा पडतो तो नियम. || Ask about each: where it grows, how it is eaten, its colour. The question that leaves only one out is the rule.' }) ],
  answer: 'म्हणून बरोबर उत्तर D, आंबा. || So the right answer is D, mango.' }),
step('odd', 'गटात न बसणारी संख्या || The odd number', 'वर्ग, मूळ, सम ? || Square, prime, even?', { title: 'वर्गसंख्या नाही || Not a square',
  q: 'गटात न बसणारी संख्या: 121, 144, 169, 182 || The odd number: 121, 144, 169, 182', opts: { A: '121', B: '144', C: '169', D: '182' },
  steps: [
    S('पायरी 1: तपासा || Step 1: Check', { board: ['121 = 11 × 11, 144 = 12 × 12, 169 = 13 × 13', '182 वर्ग नाही || 182 is not a square'], again: 'संख्यांचा सम-विषम, मूळ, वर्ग, पाढा असे एकेक गुण तपासा. इथे तीन वर्गसंख्या आहेत. || Check each feature: even or odd, prime, square, a table. Here three are squares.' }) ],
  answer: 'म्हणून बरोबर उत्तर D, 182. || So the right answer is D, 182.' }),
step('letterOdd', 'गटात न बसणारा अक्षरगट || The odd letter group', 'अक्षरांमधील अंतर || Gaps between letters', { title: 'अंतर सारखे नाही || The gap is not equal',
  q: 'गटात न बसणारा अक्षरगट: ACE, BDF, LNQ, PRT || The odd group: ACE, BDF, LNQ, PRT', opts: { A: 'ACE', B: 'BDF', C: 'LNQ', D: 'PRT' },
  steps: [
    S('पायरी 1: अंतरे || Step 1: Gaps', { board: ['ACE: +2 +2', 'BDF: +2 +2', 'LNQ: +2 +3', 'PRT: +2 +2'], again: 'प्रत्येक गटात एक एक अक्षर सोडले आहे का ते पाहा. LNQ मध्ये N नंतर O आणि P दोन्ही सोडले. || See if one letter is skipped each time. In LNQ both O and P are skipped after N.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, LNQ. || So the right answer is C, LNQ.' }),
step('f:odd', 'विसंगत आकृती || The odd figure', 'बाजू, कोपरे, रेषा मोजा || Count sides, corners, lines', { title: 'तीन बाजूंची आकृती || The three-sided figure',
  q: 'चौरस, आयत, समांतरभुज चौकोन, त्रिकोण यांपैकी विसंगत आकृती कोणती? || Which is the odd figure: square, rectangle, parallelogram, triangle?', opts: { A: 'A', B: 'B', C: 'C', D: 'D' },
  steps: [
    S('पायरी 1: बाजू मोजा || Step 1: Count the sides', { svg: figOdd, board: ['A, B, C: 4 बाजू || A, B, C: 4 sides', 'D: 3 बाजू || D: 3 sides'], again: 'आकृतीत आधी बाजू मोजा, मग कोपरे, मग आतल्या रेषा, मग रंग. एकच वेगळी पडेपर्यंत. || Count sides first, then corners, then inside lines, then colour, until only one is different.' }) ],
  answer: 'म्हणून बरोबर उत्तर D. || So the right answer is D.' }),
// ── वेन आकृती ──
step('venn', 'वेन आकृती || Venn diagram', 'दोन्ही = पहिले + दुसरे − एकूण || Both = first + second − total', { title: 'दोन्ही खेळ || Both games',
  q: '30 मुलांपैकी 18 क्रिकेट आणि 15 फुटबॉल खेळतात. प्रत्येक जण किमान एक खेळ खेळतो. दोन्ही खेळणारे किती? || Of 30 children, 18 play cricket and 15 play football. Each plays at least one. How many play both?', opts: { A: '3', B: '33', C: '12', D: '15' },
  steps: [
    S('पायरी 1: जास्त मोजलेले || Step 1: Counted twice', { board: ['18 + 15 = 33', '33 − 30 = 3'], say: ['दोन्ही खेळणारे दोन्ही गटांत मोजले गेले. म्हणून बेरीज एकूणपेक्षा जास्त आली. जितकी जास्त, तितके दोन्ही खेळणारे. || Those who play both were counted in both groups. So the sum is more than the total, and the extra is those who play both.'] }),
    S('पायरी 2: आकृती || Step 2: The diagram', { svg: venn2, board: ['फक्त क्रिकेट 15, दोन्ही 3, फक्त फुटबॉल 12 || only cricket 15, both 3, only football 12', '15 + 3 + 12 = 30 ✓'], again: 'दोन वर्तुळे एकमेकांत शिरलेली आहेत. मधला भाग म्हणजे दोन्हींमध्ये असलेले. || The two circles overlap. The middle part is those in both.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 3. || So the right answer is A, 3.' }),
step('f:vennrel', 'संबंध दाखवणारी वेन आकृती || A Venn diagram of relations', 'कोण कशात सामावले आहे || What is inside what', { title: 'भारत, महाराष्ट्र, पुणे || India, Maharashtra, Pune',
  q: 'भारत, महाराष्ट्र, पुणे यांचा संबंध कोणती आकृती दाखवते? || Which diagram shows India, Maharashtra, Pune?', opts: { A: 'एकात एक तीन वर्तुळे || three circles one inside another', B: 'तीन वेगळी वर्तुळे || three separate circles', C: 'तीन एकमेकांत शिरलेली वर्तुळे || three overlapping circles', D: 'दोन वेगळी, एक आत || two apart, one inside' },
  steps: [
    S('पायरी 1: सामावणे || Step 1: Inside', { svg: nest, board: ['1 भारत, 2 महाराष्ट्र, 3 पुणे || 1 India, 2 Maharashtra, 3 Pune', 'पुणे महाराष्ट्रात, महाराष्ट्र भारतात || Pune is in Maharashtra, Maharashtra is in India'], again: 'मोठा डबा, त्यात लहान डबा, त्यात आणखी लहान. एक पूर्ण दुसऱ्याच्या आत असेल तर वर्तुळ आत काढायचे. || A big box, a smaller box inside it, and a smaller one inside that. If one is fully inside another, draw its circle inside.' }) ],
  answer: 'म्हणून बरोबर उत्तर A. || So the right answer is A.', tip: 'काही भाग सामाईक असेल, जसे शिक्षक, पुरुष, खेळाडू, तर वर्तुळे एकमेकांत शिरतात. || If only some are common, like teachers, men, players, the circles overlap.' }),
]);
