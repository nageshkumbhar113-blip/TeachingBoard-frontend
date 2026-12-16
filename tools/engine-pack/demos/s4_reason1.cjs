const { step, saveBoth } = require('./lib.cjs');
const S = (h, x) => ({ h, ...x });
const W = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const arrow = (x, deg, c) => `<g transform="translate(${x},45) rotate(${deg})"><line x1="0" y1="22" x2="0" y2="-20" stroke="${c}" stroke-width="5"/><polygon points="0,-30 -11,-12 11,-12" fill="${c}"/></g>`;
const arrows = W(330, 90, [0, 90, 180].map((d, i) => `<rect x="${8 + i * 80}" y="5" width="70" height="80" fill="none" stroke="currentColor"/>` + arrow(43 + i * 80, d, 'currentColor')).join('') + '<rect x="248" y="5" width="70" height="80" fill="none" stroke="#e8590c" stroke-dasharray="5 4"/><text x="283" y="55" font-size="30" text-anchor="middle" fill="#e8590c">?</text>');
const compass = W(220, 220, '<circle cx="110" cy="110" r="95" fill="none" stroke="currentColor" stroke-width="1.5"/>' + [['N', 0], ['NE', 45], ['E', 90], ['SE', 135], ['S', 180], ['SW', 225], ['W', 270], ['NW', 315]].map(([t, d]) => { const a = (d - 90) * Math.PI / 180; return `<line x1="110" y1="110" x2="${(110 + 80 * Math.cos(a)).toFixed(1)}" y2="${(110 + 80 * Math.sin(a)).toFixed(1)}" stroke="${t.length > 1 ? '#adb5bd' : 'currentColor'}" stroke-width="2"/><text x="${(110 + 100 * Math.cos(a)).toFixed(1)}" y="${(115 + 100 * Math.sin(a)).toFixed(1)}" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">${t}</text>`; }).join(''));
const route = W(220, 170, '<polyline points="40,20 40,140 140,140 140,20" fill="none" stroke="#1c7ed6" stroke-width="4"/><circle cx="40" cy="20" r="7" fill="#2b8a3e"/><circle cx="140" cy="20" r="7" fill="#e03131"/><line x1="40" y1="20" x2="140" y2="20" stroke="#e8590c" stroke-width="3" stroke-dasharray="6 4"/><g font-size="14" font-weight="700" fill="currentColor"><text x="8" y="85">28</text><text x="80" y="160">19</text><text x="148" y="85">28</text><text x="80" y="14" fill="#e8590c">?</text></g>');
const row = W(330, 70, ['F', 'C', 'D', 'E', 'B'].map((t, i) => `<circle cx="${35 + i * 65}" cy="30" r="22" fill="${t === 'D' ? '#f59f00' : '#d0ebff'}" stroke="currentColor"/><text x="${35 + i * 65}" y="36" font-size="18" font-weight="700" text-anchor="middle" fill="#222">${t}</text>`).join('') + '<text x="5" y="66" font-size="12" fill="currentColor">←</text><text x="315" y="66" font-size="12" fill="currentColor">→</text>');
saveBoth([
// ── मालिका ──
step('symSeries', 'चिन्ह मालिका || Symbol series', 'प्रत्येक वेळी काय सरकते ते पाहा || See what moves each time', { title: 'शेवटचे पुढे येते || The last comes to the front',
  q: 'मालिका: ABCD, DABC, CDAB, ? || Series: ABCD, DABC, CDAB, ?', opts: { A: 'BCDA', B: 'DCBA', C: 'ABCD', D: 'CABD' },
  steps: [
    S('पायरी 1: बदल पाहा || Step 1: Watch the change', { board: ['ABCD → DABC: शेवटचा D पुढे आला || ABCD → DABC: the last D came to the front', 'DABC → CDAB: शेवटचा C पुढे आला || DABC → CDAB: the last C came to the front'], again: 'रांगेत शेवटचा मुलगा उठून पुढे उभा राहतो, आणि बाकीचे एक एक जागा मागे सरकतात. || The last child in the line comes to the front and the rest move back one place.' }),
    S('पायरी 2: पुढचे पद || Step 2: The next term', { board: ['CDAB → BCDA'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, BCDA. || So the right answer is A, BCDA.', tip: 'चिन्हांची मालिका असली तरी असाच एक चिन्ह सरकवण्याचा नियम शोधा. || With symbols too, look for one symbol moving like this.' }),
step('wrongAlt', 'आलटून-पालटून मालिकेतील चूक || The wrong term in an alternating series', 'दोन वेगवेगळ्या मालिका वेगळ्या करा || Split into two series', { title: 'चुकीचे पद || The wrong term',
  q: '2, 10, 4, 20, 6, 30, 9, 40 या मालिकेतील चुकीचे पद कोणते? || Which term is wrong in 2, 10, 4, 20, 6, 30, 9, 40?', opts: { A: '30', B: '9', C: '4', D: '40' },
  steps: [
    S('पायरी 1: दोन मालिका || Step 1: Two series', { board: ['पहिली, तिसरी, पाचवी, सातवी: 2, 4, 6, 9 || 1st, 3rd, 5th, 7th: 2, 4, 6, 9', 'दुसरी, चौथी, सहावी, आठवी: 10, 20, 30, 40 || 2nd, 4th, 6th, 8th: 10, 20, 30, 40'], again: 'एक आड एक पदे वेगळ्या रंगाने पाहा. दोन वेगळ्या मालिका एकात गुंफल्या आहेत. || Look at every other term in a different colour. Two series are woven into one.' }),
    S('पायरी 2: चूक || Step 2: The mistake', { board: ['2, 4, 6, 8 हवे || 2, 4, 6, 8 expected', '9 चुकीचे || 9 is wrong'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 9. || So the right answer is B, 9.' }),
step('seriesDown', 'उतरती मालिका, बदलणारा फरक || Falling series, changing gap', 'फरक लिहा || Write the gaps', { title: 'पुढची संख्या || The next number',
  q: '200, 171, 143, 116, 90, 65, ? || 200, 171, 143, 116, 90, 65, ?', opts: { A: '40', B: '39', C: '42', D: '41' },
  steps: [
    S('पायरी 1: फरक || Step 1: The gaps', { board: ['29, 28, 27, 26, 25'], again: 'प्रत्येक दोन शेजारच्या संख्यांची वजाबाकी करा: 200 − 171 = 29, 171 − 143 = 28. || Subtract each pair of neighbours: 200 − 171 = 29, 171 − 143 = 28.' }),
    S('पायरी 2: पुढचा फरक 24 || Step 2: The next gap is 24', { board: ['65 − 24 = 41'] }) ],
  answer: 'म्हणून बरोबर उत्तर D, 41. || So the right answer is D, 41.' }),
step('series', 'संख्या मालिका || Number series', 'फरक की पट? || A gap or a multiple?', { title: 'दुप्पट होणारी मालिका || A doubling series',
  q: '3, 6, 12, 24, 48, ? || 3, 6, 12, 24, 48, ?', opts: { A: '72', B: '96', C: '60', D: '84' },
  steps: [
    S('पायरी 1: फरक पाहा || Step 1: Look at the gaps', { board: ['3, 6, 12, 24: फरक वाढतात || 3, 6, 12, 24: the gaps grow'], say: ['फरक सारखे नसतील तर पट पाहा. || If the gaps are not equal, look for a multiple.'] }),
    S('पायरी 2: पट || Step 2: The multiple', { board: ['प्रत्येक पद × 2 || each term × 2', '48 × 2 = 96'], again: 'प्रत्येक संख्या आधीच्या संख्येची दुप्पट आहे: 3 ची 6, 6 ची 12. || Each number is double the one before: 3 to 6, 6 to 12.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 96. || So the right answer is B, 96.' }),
step('wrongTerm', 'मालिकेतील चुकीचे पद || The wrong term in a series', 'फरकांचा नियम शोधा || Find the rule of the gaps', { title: 'चुकीचे पद || The wrong term',
  q: '9, 12, 18, 27, 39, 51, 72 या मालिकेतील चुकीचे पद कोणते? || Which term is wrong in 9, 12, 18, 27, 39, 51, 72?', opts: { A: '27', B: '39', C: '51', D: '18' },
  steps: [
    S('पायरी 1: फरक || Step 1: The gaps', { board: ['3, 6, 9, 12, 12, 21'], say: ['फरक 3 च्या पाढ्याने वाढतात: 3, 6, 9, 12, मग 15, 18 हवेत. || The gaps follow the 3 table: 3, 6, 9, 12, then 15 and 18.'] }),
    S('पायरी 2: दुरुस्ती || Step 2: Correct it', { board: ['39 + 15 = 54', '54 + 18 = 72 ✓', '51 चुकीचे || 51 is wrong'], again: 'चूक शोधताना बरोबर पद घालून पुढचे पद जुळते का ते तपासा. 54 घातल्यावर 72 जुळते. || To find the mistake, put the right term and check the next one fits. With 54, 72 fits.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, 51. || So the right answer is C, 51.' }),
step('letters', 'अक्षर मालिका || Letter series', 'अक्षरांचे क्रमांक वापरा || Use letter numbers', { title: 'पुढचे अक्षर || The next letter',
  q: 'N, O, Q, T, ? || N, O, Q, T, ?', opts: { A: 'V', B: 'W', C: 'U', D: 'X' },
  steps: [
    S('पायरी 1: अंतर || Step 1: The jumps', { board: ['N ते O: +1, O ते Q: +2, Q ते T: +3 || N to O: +1, O to Q: +2, Q to T: +3'], again: 'प्रत्येक अक्षरानंतर किती अक्षरे सोडली ते मोजा: एकही नाही, एक, दोन. पुढे तीन सोडायची. || Count how many letters are skipped: none, one, two. Next skip three.' }),
    S('पायरी 2: +4 || Step 2: +4', { board: ['T + 4 = X'] }) ],
  answer: 'म्हणून बरोबर उत्तर D, X. || So the right answer is D, X.', tip: 'EJOTY लक्षात ठेवा: E 5, J 10, O 15, T 20, Y 25. || Remember EJOTY: E 5, J 10, O 15, T 20, Y 25.' }),
step('f:series', 'क्रमाने बदलणारी आकृती || Figures changing in order', 'प्रत्येक वेळी किती फिरते || How much it turns each time', { title: 'फिरणारा बाण || The turning arrow',
  q: 'बाण वर, उजवीकडे, खाली असा फिरतो. पुढच्या आकृतीत बाण कोणत्या दिशेला? || The arrow turns up, right, down. Where does it point next?', opts: { A: 'वर || up', B: 'डावीकडे || left', C: 'उजवीकडे || right', D: 'खाली || down' },
  steps: [
    S('पायरी 1: फिरणे पाहा || Step 1: Watch the turn', { svg: arrows, board: ['प्रत्येक वेळी घड्याळाच्या दिशेने काटकोनात || each time a right-angle turn, clockwise'], again: 'घड्याळाचा काटा 12 वरून 3 वर, मग 6 वर जातो. पुढे 9, म्हणजे डावीकडे. || A clock hand goes from 12 to 3, then 6. Next 9, that is left.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, डावीकडे. || So the right answer is B, left.' }),
// ── सांकेतिक भाषा ──
step('partCode', 'शब्दांच्या भागांचा संकेत || Code for parts of words', 'सामाईक भाग = सामाईक संकेत || Common part = common code', { title: 'भागांची सांकेतिक भाषा || Code by parts',
  q: 'एका सांकेतिक भाषेत "सूर्यफूल" = 12 34 आणि "फूलबाग" = 34 56. तर "सूर्य" = ? || In a code, SUNFLOWER = 12 34 and FLOWERBED = 34 56. Then SUN = ?', opts: { A: '34', B: '56', C: '12', D: '13' },
  steps: [
    S('पायरी 1: सामाईक भाग || Step 1: The common part', { board: ['दोन्हींमध्ये "फूल" आणि दोन्हींमध्ये 34 || both have FLOWER and both have 34', 'म्हणून फूल = 34 || so FLOWER = 34'], again: 'दोन शब्दांत जो भाग सारखा, त्याचा संकेतही सारखा असतो. || The part that is the same in two words has the same code.' }),
    S('पायरी 2: उरलेला भाग || Step 2: The other part', { board: ['सूर्य = 12 || SUN = 12'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, 12. || So the right answer is C, 12.' }),
step('digitCode', 'अंकांची सांकेतिक भाषा || Digit code', 'तीनही उदाहरणांत जुळणारा नियम || A rule that fits all examples', { title: 'अंकांचा नियम || The digit rule',
  q: 'एका सांकेतिक भाषेत 888 = 56, 813 = 5, 864 = 44. तर 625 = ? || In a code 888 = 56, 813 = 5, 864 = 44. Then 625 = ?', opts: { A: '7', B: '17', C: '13', D: '10' },
  steps: [
    S('पायरी 1: नियम शोधा || Step 1: Find the rule', { board: ['8 × 8 − 8 = 56 ✓', '8 × 1 − 3 = 5 ✓', '8 × 6 − 4 = 44 ✓', 'पहिला × दुसरा − तिसरा || first × second − third'], again: 'आधी बेरीज, मग गुणाकार असे करून पाहा. पहिल्या दोन अंकांचा गुणाकार करून तिसरा वजा केला की तिन्ही जुळतात. || Try adding, then multiplying. Multiplying the first two digits and taking away the third fits all three.' }),
    S('पायरी 2: लावा || Step 2: Apply', { board: ['6 × 2 − 5 = 7'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 7. || So the right answer is A, 7.' }),
step('symTable', 'तक्त्यातील संकेत || A code table', 'प्रत्येक अक्षराचा संकेत तक्त्यातून || Each letter’s code from the table', { title: 'तक्त्याने शब्द || A word from the table',
  q: 'तक्ता: क = 1, म = 2, ल = 3, र = 4. "कमल" = 123 तर "लकम" = ? || Table: C = 1, A = 2, T = 3, R = 4. CAT = 123, then TCA = ?', opts: { A: '213', B: '312', C: '321', D: '132' },
  steps: [
    S('पायरी 1: एक एक अक्षर || Step 1: Letter by letter', { board: ['ल = 3, क = 1, म = 2 || T = 3, C = 1, A = 2', 'लकम = 312 || TCA = 312'], again: 'शब्दातल्या अक्षरांचा क्रम जसा, तसाच संकेतांचा क्रम. || The codes come in the same order as the letters of the word.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 312. || So the right answer is B, 312.' }),
step('code', 'अक्षरे सरकवणे || Shifting letters', 'प्रत्येक अक्षर किती मागे-पुढे || How far each letter moves', { title: 'MILK = KGJI', q: 'एका सांकेतिक भाषेत MILK = KGJI. तर SOFT = ? || In a code MILK = KGJI. Then SOFT = ?', opts: { A: 'QMDR', B: 'UQHV', C: 'QNDR', D: 'RMDQ' },
  steps: [
    S('पायरी 1: नियम || Step 1: The rule', { board: ['M → K, I → G, L → J, K → I', 'प्रत्येक अक्षर 2 मागे || each letter 2 back'], again: 'M च्या आधी L, त्याच्या आधी K. म्हणजे दोन पावले मागे. || Before M is L, before that K. Two steps back.' }),
    S('पायरी 2: लावा || Step 2: Apply', { board: ['S → Q, O → M, F → D, T → R', 'SOFT = QMDR'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, QMDR. || So the right answer is A, QMDR.' }),
step('numCode', 'अक्षरांचे क्रमांक || Letter numbers', 'A = 1, B = 2 … Z = 26', { title: 'BAT = 2120', q: 'एका सांकेतिक भाषेत BAT = 2120. तर CAT = ? || In a code BAT = 2120. Then CAT = ?', opts: { A: '3120', B: '3220', C: '2130', D: '31200' },
  steps: [
    S('पायरी 1: नियम || Step 1: The rule', { board: ['B = 2, A = 1, T = 20', 'क्रमांक शेजारी लिहिले: 2 1 20 || numbers written side by side: 2 1 20'] }),
    S('पायरी 2: CAT || Step 2: CAT', { board: ['C = 3, A = 1, T = 20', '3120'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 3120. || So the right answer is A, 3120.' }),
step('naming', 'नाव बदलले तर || If names are changed', 'खऱ्या उत्तराचे नवे नाव सांगा || Give the new name of the real answer', { title: 'झाडावर कोण राहतो || Who lives on a tree',
  q: 'शेकराला ससा, सशाला हत्ती, हत्तीला वाघ, वाघाला उंदीर म्हटले, तर झाडावर कोण राहतो? || If squirrel is called rabbit, rabbit is called elephant, elephant is called tiger and tiger is called mouse, who lives on a tree?', opts: { A: 'शेकरू || squirrel', B: 'ससा || rabbit', C: 'हत्ती || elephant', D: 'उंदीर || mouse' },
  steps: [
    S('पायरी 1: खरे उत्तर || Step 1: The real answer', { board: ['झाडावर खरे तर शेकरू राहते || in fact the squirrel lives on a tree'] }),
    S('पायरी 2: त्याचे नवे नाव || Step 2: Its new name', { board: ['शेकराला ससा म्हणतात → ससा || the squirrel is called rabbit → rabbit'], again: 'आधी खऱ्या जगात उत्तर शोधा, मग त्या उत्तराला प्रश्नात काय नाव दिले ते पाहा. || First find the answer in the real world, then see what the question calls it.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, ससा. || So the right answer is B, rabbit.', trap: 'शेकरू हे खरे नाव आहे, पण प्रश्नाच्या भाषेत त्याला ससा म्हणतात. || Squirrel is the real name, but in the question’s language it is called rabbit.' }),
// ── दिशा, क्रम ──
step('compare2', 'तुलना: पण … नाही || Comparison: but not', 'ओळीत मांडा || Put them in a line', { title: 'सर्वात उंच || The tallest',
  q: 'अमित बबनपेक्षा उंच आहे, पण चंदूपेक्षा उंच नाही. सर्वात उंच कोण? || Amit is taller than Baban but not taller than Chandu. Who is the tallest?', opts: { A: 'अमित || Amit', B: 'बबन || Baban', C: 'चंदू || Chandu', D: 'सांगता येत नाही || cannot say' },
  steps: [
    S('पायरी 1: ओळ || Step 1: The line', { board: ['अमित > बबन || Amit > Baban', 'चंदू > अमित || Chandu > Amit', 'चंदू > अमित > बबन || Chandu > Amit > Baban'], again: 'पण उंच नाही म्हणजे चंदू अमितपेक्षा उंच. उंचीप्रमाणे उभे करा. || Not taller means Chandu is taller than Amit. Stand them by height.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, चंदू. || So the right answer is C, Chandu.' }),
step('poles', 'खांबांमधील अंतर || Distance between poles', 'खांब n तर अंतरे n − 1 || n poles, n − 1 gaps', { title: 'पहिल्या ते शेवटच्या खांबापर्यंत || First pole to last',
  q: 'रस्त्यावर 15 खांब प्रत्येकी 3 मीटर अंतरावर आहेत. पहिल्या ते शेवटच्या खांबापर्यंत अंतर किती? || 15 poles stand 3 m apart. What is the distance from the first to the last?', opts: { A: '45 मी || 45 m', B: '42 मी || 42 m', C: '48 मी || 48 m', D: '39 मी || 39 m' },
  steps: [
    S('पायरी 1: अंतरे किती || Step 1: How many gaps', { board: ['15 खांब → 14 अंतरे || 15 poles → 14 gaps'], again: 'हाताची 5 बोटे पाहा: बोटांमध्ये 4 मोकळ्या जागा. तसेच 15 खांबांमध्ये 14 अंतरे. || Look at your 5 fingers: 4 gaps between them. So 15 poles have 14 gaps.' }),
    S('पायरी 2: अंतर || Step 2: Distance', { board: ['14 × 3 = 42 मी || 14 × 3 = 42 m'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 42 मी. || So the right answer is B, 42 m.', trap: '15 × 3 = 45 केले तर एक अंतर जास्त मोजले. || 15 × 3 = 45 counts one gap too many.' }),
step('direction', 'दिशा आणि वळणे || Directions and turns', 'डावे = घड्याळाच्या उलट || Left = anticlockwise', { title: 'दोनदा डावीकडे || Left twice',
  q: 'प्रणव नैऋत्येकडे तोंड करून उभा आहे. तो डावीकडे काटकोनात वळला, मग पुन्हा डावीकडे काटकोनात वळला. आता त्याचे तोंड कोणत्या दिशेला? || Pranav faces south-west. He turns left by a right angle, then left again by a right angle. Which way does he face now?', opts: { A: 'वायव्य || north-west', B: 'आग्नेय || south-east', C: 'ईशान्य || north-east', D: 'उत्तर || north' },
  steps: [
    S('पायरी 1: दिशांचे चक्र || Step 1: The direction wheel', { svg: compass, board: ['N उत्तर, E पूर्व, S दक्षिण, W पश्चिम || N north, E east, S south, W west', 'NE ईशान्य, SE आग्नेय, SW नैऋत्य, NW वायव्य || NE, SE, SW, NW'] }),
    S('पायरी 2: वळा || Step 2: Turn', { board: ['SW, डावीकडे 90 → SE || SW, left 90 → SE', 'SE, डावीकडे 90 → NE || SE, left 90 → NE'], again: 'दोनदा काटकोनात एकाच बाजूला वळले की तोंड पूर्ण उलटे होते. नैऋत्याच्या उलट ईशान्य. || Two right-angle turns the same way make you face the opposite. The opposite of south-west is north-east.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, ईशान्य. || So the right answer is C, north-east.' }),
step('distance', 'दिशा आणि अंतर || Direction and distance', 'रस्ता काढा || Draw the path', { title: 'सुरुवातीपासून अंतर || Distance from the start',
  q: 'विजय दक्षिणेला 28 किमी, मग पूर्वेला 19 किमी, मग उत्तरेला 28 किमी गेला. तो सुरुवातीपासून किती दूर आहे? || Vijay went 28 km south, then 19 km east, then 28 km north. How far is he from the start?', opts: { A: '75 किमी || 75 km', B: '19 किमी || 19 km', C: '28 किमी || 28 km', D: '47 किमी || 47 km' },
  steps: [
    S('पायरी 1: रस्ता काढा || Step 1: Draw the path', { svg: route, say: ['खाली 28, उजवीकडे 19, वर 28. खाली आणि वर सारखेच, म्हणून ते रद्द होतात. || Down 28, right 19, up 28. Down and up are equal, so they cancel.'], again: 'चित्रात हिरवा बिंदू सुरुवात आणि लाल शेवट. त्यांना जोडणारी रेषा 19 किलोमीटरची. || In the picture the green dot is the start and the red the end. The line joining them is 19 km.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 19 किमी. || So the right answer is B, 19 km.', trap: 'सगळे अंतर मिळवले तर 75, ते चाललेले अंतर आहे, सुरुवातीपासूनचे नाही. || Adding all gives 75, the distance walked, not from the start.' }),
step('rank', 'रांगेतील क्रमांक || Rank in a line', 'पुढून + मागून = एकूण + 1 || From front + from back = total + 1', { title: 'मागून कितवा || From the back',
  q: '23 मुलांच्या रांगेत सोहम पुढून 16 वा आहे. मागून तो कितवा? || In a line of 23 children Soham is 16th from the front. What is his place from the back?', opts: { A: '7 वा || 7th', B: '8 वा || 8th', C: '9 वा || 9th', D: '6 वा || 6th' },
  steps: [
    S('पायरी 1: नियम || Step 1: The rule', { board: ['मागून = एकूण − पुढून + 1 || from back = total − from front + 1', '23 − 16 + 1 = 8'], again: 'सोहमच्या पुढे 15 मुले. एकूण 23 मधून ती 15 आणि सोहम काढला की मागे 7 उरतात. म्हणून तो मागून 8 वा. || 15 children are ahead of Soham. Take those 15 and Soham from 23 and 7 are behind. So he is 8th from the back.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 8 वा. || So the right answer is B, 8th.', trap: 'फक्त 23 − 16 = 7 केले तर एक कमी येतो. || Just 23 − 16 = 7 is one short.' }),
step('compare', 'उंचीची तुलना || Comparing heights', 'सगळे एका ओळीत || All in one line', { title: 'सर्वात ठेंगणा || The shortest',
  q: 'अजय रमेशपेक्षा उंच आहे. सदू अजयपेक्षा उंच आहे. रमेश विनयपेक्षा उंच आहे. सर्वात ठेंगणा कोण? || Ajay is taller than Ramesh. Sadu is taller than Ajay. Ramesh is taller than Vinay. Who is the shortest?', opts: { A: 'रमेश || Ramesh', B: 'अजय || Ajay', C: 'विनय || Vinay', D: 'सदू || Sadu' },
  steps: [
    S('पायरी 1: ओळ || Step 1: The line', { board: ['सदू > अजय > रमेश > विनय || Sadu > Ajay > Ramesh > Vinay'], again: 'प्रत्येक वाक्यातून दोघांचा क्रम लिहा आणि सामाईक नाव जोडून एक ओळ करा. || From each sentence write the order of two, and join them at the common name into one line.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, विनय. || So the right answer is C, Vinay.' }),
step('seating', 'बैठक व्यवस्था || Seating', 'पक्की माहिती आधी || Fixed facts first', { title: 'रांगेत कोण कुठे || Who sits where',
  q: 'फारूक, चेतन, दीपक, ईश्वर, बबन एका रांगेत बसले. दीपक मध्यभागी आहे. चेतन दीपकच्या लगेच डावीकडे. बबन उजव्या टोकाला. फारूक चेतनच्या डावीकडे. ईश्वरच्या लगेच डावीकडे कोण? || Farukh, Chetan, Deepak, Ishwar and Baban sit in a row. Deepak is in the middle. Chetan is just left of Deepak. Baban is at the right end. Farukh is left of Chetan. Who is just left of Ishwar?', opts: { A: 'चेतन || Chetan', B: 'दीपक || Deepak', C: 'बबन || Baban', D: 'फारूक || Farukh' },
  steps: [
    S('पायरी 1: पक्की जागा || Step 1: Fixed places', { board: ['दीपक 3 री जागा, बबन 5 वी || Deepak 3rd, Baban 5th', 'चेतन 2 री, फारूक 1 ली || Chetan 2nd, Farukh 1st', 'उरलेली 4 थी: ईश्वर || the 4th left: Ishwar'], again: 'आधी ज्याची जागा नक्की सांगितली ते बसवा: मध्यभागी आणि टोकाला. मग त्यांच्या शेजारचे. || First seat those whose place is fixed: the middle and the end. Then their neighbours.' }),
    S('पायरी 2: रांग || Step 2: The row', { svg: row, board: ['F, C, D, E, B', 'ईश्वरच्या डावीकडे दीपक || Deepak is left of Ishwar'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, दीपक. || So the right answer is B, Deepak.' }),
step('relation', 'नातेसंबंध || Relations', 'एक एक नाते पुढे न्या || Take one relation at a time', { title: 'मामाची पत्नी || Maternal uncle’s wife',
  q: 'कविताच्या मामाची पत्नी ही कविताची कोण? || Who is Kavita’s maternal uncle’s wife to Kavita?', opts: { A: 'आत्या || paternal aunt', B: 'काकू || father’s brother’s wife', C: 'मामी || maternal aunt by marriage', D: 'मावशी || mother’s sister' },
  steps: [
    S('पायरी 1: मामा कोण || Step 1: Who is the uncle', { board: ['मामा = आईचा भाऊ || mama = mother’s brother'] }),
    S('पायरी 2: त्याची पत्नी || Step 2: His wife', { board: ['मामाची पत्नी = मामी || mama’s wife = mami'], again: 'वडिलांच्या भावाची पत्नी काकू, आईच्या भावाची पत्नी मामी. आईची बहीण मावशी, वडिलांची बहीण आत्या. || Father’s brother’s wife is kaku, mother’s brother’s wife is mami. Mother’s sister is mavshi, father’s sister is atya.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, मामी. || So the right answer is C, mami.' }),
step('age', 'वयांचे गुणोत्तर || Ratio of ages', 'एक भाग = बेरीज ÷ भाग || One part = sum ÷ parts', { title: 'रामचे वय || Ram’s age',
  q: 'राम आणि श्याम यांच्या वयांचे गुणोत्तर 4 : 7 आहे आणि बेरीज 33 वर्षे. रामचे वय किती? || The ratio of Ram’s and Shyam’s ages is 4 : 7 and their sum is 33 years. How old is Ram?', opts: { A: '12', B: '21', C: '11', D: '16' },
  steps: [
    S('पायरी 1: एक भाग || Step 1: One part', { board: ['4 + 7 = 11 भाग || 4 + 7 = 11 parts', '33 ÷ 11 = 3 वर्षे || 33 ÷ 11 = 3 years'], again: '33 लाडू 4 आणि 7 या प्रमाणात वाटायचे म्हणजे 11 सारखे वाटे करून रामला 4 वाटे. || Sharing 33 sweets as 4 and 7 means 11 equal shares, and Ram gets 4 shares.' }),
    S('पायरी 2: रामचे || Step 2: Ram’s', { board: ['4 × 3 = 12'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 12. || So the right answer is A, 12.', trap: '21 हे श्यामचे वय. || 21 is Shyam’s age.' }),
step('ageSum', 'वयांची बेरीज || Sum of ages', 'प्रत्येकाचे वय सारखे वाढते || Everyone grows the same', { title: 'आजची बेरीज || The sum today',
  q: '2 वर्षांपूर्वी चौघांच्या वयांची बेरीज 40 वर्षे होती. आज त्यांच्या वयांची बेरीज किती? || 2 years ago the sum of the ages of four people was 40. What is the sum today?', opts: { A: '42', B: '44', C: '48', D: '46' },
  steps: [
    S('पायरी 1: प्रत्येकी 2 वर्षे || Step 1: 2 years each', { board: ['4 जण × 2 वर्षे = 8 || 4 people × 2 years = 8', '40 + 8 = 48'], again: 'दोन वर्षांत प्रत्येकाचे वय 2 ने वाढले. चौघांचे मिळून 8 ने. || In two years each grew 2 years older. All four together, 8.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, 48. || So the right answer is C, 48.', trap: 'फक्त 2 मिळवले तर 42. || Adding just 2 gives 42.' }),
]);
