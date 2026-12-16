const { step, saveBoth, grid } = require('./lib.cjs');
const S = (h, x) => ({ h, ...x });
const W = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const T = (x, y, t, c = 'currentColor', s = 16, extra = '') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="middle" fill="${c}" ${extra}>${t}</text>`;
const flag = (tr) => `<g transform="${tr}"><line x1="0" y1="0" x2="0" y2="70" stroke="currentColor" stroke-width="4"/><polygon points="0,0 40,12 0,24" fill="#e8590c"/></g>`;
const mirror = W(260, 110, flag('translate(60,20)') + '<line x1="130" y1="5" x2="130" y2="105" stroke="#1c7ed6" stroke-width="4" stroke-dasharray="6 4"/>' + flag('translate(200,20) scale(-1,1)'));
const water = W(160, 200, flag('translate(60,10)') + '<line x1="10" y1="95" x2="150" y2="95" stroke="#1c7ed6" stroke-width="4" stroke-dasharray="6 4"/>' + flag('translate(60,180) scale(1,-1)'));
const textMir = W(300, 70, T(75, 45, 'TOOT', 'currentColor', 30) + '<line x1="150" y1="5" x2="150" y2="65" stroke="#1c7ed6" stroke-width="3" stroke-dasharray="6 4"/>' + T(-225, 45, 'TOOT', '#e8590c', 30, 'transform="scale(-1,1)"'));
const quad4 = (cells) => W(150, 150, cells.map((c, i) => `<rect x="${5 + (i % 2) * 70}" y="${5 + Math.floor(i / 2) * 70}" width="70" height="70" fill="none" stroke="currentColor" stroke-width="2"/>` + (c === '?' ? T(40 + (i % 2) * 70, 50 + Math.floor(i / 2) * 70, '?', '#e8590c', 28) : c ? `<circle cx="${40 + (i % 2) * 70}" cy="${40 + Math.floor(i / 2) * 70}" r="20" fill="${c === 'b' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="3"/>` : '')).join(''));
const embed = W(330, 110, '<polygon points="30,95 60,15 90,95" fill="none" stroke="#e8590c" stroke-width="3"/>' + T(60, 108, '?', '#e8590c', 12) + '<g fill="none" stroke="currentColor" stroke-width="2"><rect x="120" y="15" width="80" height="80"/><line x1="120" y1="95" x2="160" y2="15"/><line x1="160" y1="15" x2="200" y2="95"/><circle cx="270" cy="55" r="40"/><line x1="230" y1="55" x2="310" y2="55"/></g><polygon points="120,95 160,15 200,95" fill="#e8590c" fill-opacity=".3"/>' + T(160, 108, 'A', '#e8590c', 12) + T(270, 108, 'B', 'currentColor', 12));
const sq2 = W(150, 150, '<g fill="none" stroke="currentColor" stroke-width="3"><rect x="5" y="5" width="140" height="140"/><line x1="75" y1="5" x2="75" y2="145"/><line x1="5" y1="75" x2="145" y2="75"/></g>');
const numFig = W(330, 110, [[6, 2, 3], [20, 4, 5], ['?', 3, 7]].map(([t, a, b], i) => { const x = 10 + i * 110; return `<polygon points="${x + 45},8 ${x},95 ${x + 90},95" fill="none" stroke="currentColor" stroke-width="2"/>` + T(x + 45, 40, t, t === '?' ? '#e8590c' : 'currentColor') + T(x + 20, 88, a) + T(x + 70, 88, b); }).join(''));
const mat = W(200, 140, [[2, 4, 6], [3, 5, 8], [4, 6, '?']].map((r, i) => r.map((v, j) => `<rect x="${10 + j * 60}" y="${5 + i * 43}" width="60" height="43" fill="none" stroke="currentColor"/>` + T(40 + j * 60, 33 + i * 43, v, v === '?' ? '#e8590c' : 'currentColor', 18)).join('')).join(''));
const rays = W(220, 150, ['200,140', '190,60', '120,15', '30,40'].map(p => `<line x1="20" y1="140" x2="${p.split(',')[0]}" y2="${p.split(',')[1]}" stroke="currentColor" stroke-width="2.5"/>`).join('') + '<circle cx="20" cy="140" r="5" fill="#e8590c"/>' + T(205, 135, 'A', '#e8590c', 13) + T(198, 55, 'B', '#e8590c', 13) + T(124, 12, 'C', '#e8590c', 13) + T(28, 32, 'D', '#e8590c', 13) + T(12, 150, 'O', 'currentColor', 13));
const fold = W(330, 110, '<rect x="5" y="5" width="90" height="90" fill="#fff3bf" stroke="currentColor" stroke-width="2"/><line x1="50" y1="5" x2="50" y2="95" stroke="#1c7ed6" stroke-dasharray="5 4"/><line x1="5" y1="50" x2="95" y2="50" stroke="#1c7ed6" stroke-dasharray="5 4"/>' + T(115, 55, '→') + '<rect x="135" y="30" width="45" height="45" fill="#fff3bf" stroke="currentColor" stroke-width="2"/><circle cx="150" cy="45" r="5" fill="currentColor"/>' + T(200, 55, '→') + '<rect x="225" y="5" width="90" height="90" fill="#fff3bf" stroke="currentColor" stroke-width="2"/>' + [[245, 25], [295, 25], [245, 75], [295, 75]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="currentColor"/>`).join(''));
const cut = W(300, 110, '<rect x="5" y="5" width="60" height="100" fill="#fff3bf" stroke="currentColor" stroke-width="2"/><polygon points="65,40 45,55 65,70" fill="#fff" stroke="#e03131" stroke-width="2"/>' + T(100, 60, '→') + '<rect x="130" y="5" width="120" height="100" fill="#fff3bf" stroke="currentColor" stroke-width="2"/><polygon points="190,40 170,55 190,70 210,55" fill="#fff" stroke="#e03131" stroke-width="2"/><line x1="190" y1="5" x2="190" y2="105" stroke="#1c7ed6" stroke-dasharray="5 4"/>');
const dice = W(320, 120, '<g fill="none" stroke="currentColor" stroke-width="2">' + [[0, 40], [40, 40], [80, 40], [120, 40], [40, 0], [40, 80]].map(([x, y]) => `<rect x="${10 + x}" y="${y}" width="40" height="40"/>`).join('') + '</g>' + [[30, 60, 1], [70, 60, 2], [110, 60, 6], [150, 60, 5], [70, 20, 3], [70, 100, 4]].map(([x, y, n]) => T(x, y + 6, n)).join('') + T(250, 50, '1 ↔ 6', '#e8590c', 15) + T(250, 75, '2 ↔ 5', '#e8590c', 15) + T(250, 100, '3 ↔ 4', '#e8590c', 15));
const cube3 = W(200, 200, grid(3, 3, 0, 50).replace(/<svg[^>]*>|<\/svg>/g, '').replace(/x="(\d+)"/g, (m, x) => `x="${+x + 20}"`).replace(/y="(\d+)"/g, (m, y) => `y="${+y + 20}"`) + [[45, 45], [145, 45], [45, 145], [145, 145]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#e03131"/>`).join('') + [[95, 45], [45, 95], [145, 95], [95, 145]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#1c7ed6"/>`).join('') + '<circle cx="95" cy="95" r="9" fill="#2b8a3e"/>');
saveBoth([
step('f:mirror', 'आरशातील प्रतिमा || Mirror image', 'डावे-उजवे उलटते, वर-खाली नाही || Left and right swap, up and down do not', { title: 'उजवीकडे आरसा || Mirror on the right',
  q: 'झेंडा उजवीकडे फडकतो. उभा आरसा उजवीकडे धरला तर आरशात झेंडा कोणत्या बाजूला फडकताना दिसेल? || A flag points right. With a standing mirror on the right, which way does the flag point in the mirror?', opts: { A: 'उजवीकडे || right', B: 'डावीकडे || left', C: 'वर || up', D: 'खाली || down' },
  steps: [
    S('पायरी 1: आकृती || Step 1: The figure', { svg: mirror, board: ['उभ्या आरशात डावे ↔ उजवे || standing mirror: left ↔ right', 'वर आणि खाली तसेच || up and down stay'], again: 'आरशासमोर उजवा हात वर करा. आरशातली व्यक्ती डावा हात वर करताना दिसते. डोके मात्र वरच राहते. || Raise your right hand before a mirror. The person in it seems to raise the left hand. The head stays on top.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, डावीकडे. || So the right answer is B, left.' }),
step('f:water', 'पाण्यातील प्रतिमा || Water image', 'वर-खाली उलटते || Up and down swap', { title: 'पाण्यात झेंडा || A flag in water',
  q: 'खांबाच्या वरच्या टोकाला झेंडा आहे. पाण्यातील प्रतिमेत झेंडा कुठे दिसेल? || A flag is at the top of a pole. Where is the flag in its water image?', opts: { A: 'वर || at the top', B: 'खाली || at the bottom', C: 'डावीकडे || on the left', D: 'दिसणार नाही || not seen' },
  steps: [
    S('पायरी 1: आकृती || Step 1: The figure', { svg: water, board: ['पाण्यात वर ↔ खाली || in water: up ↔ down', 'डावे आणि उजवे तसेच || left and right stay'], again: 'तलावाकाठचे झाड पाण्यात उलटे दिसते: फांद्या खाली, बुंधा वर. || A tree by a lake looks upside down in the water: branches below, trunk above.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, खाली. || So the right answer is B, at the bottom.' }),
step('f:textmirror', 'अक्षरांची आरशातील प्रतिमा || Mirror image of letters', 'अक्षरांचा क्रम उलटतो आणि प्रत्येक अक्षर उलटते || The order reverses and each letter flips', { title: 'तसाच दिसणारा शब्द || A word that looks the same',
  q: 'उभ्या आरशात कोणता शब्द जसाच्या तसा दिसेल? || Which word looks exactly the same in a standing mirror?', opts: { A: 'BOOK', B: 'TOOT', C: 'DEER', D: 'PARK' },
  steps: [
    S('पायरी 1: दोन अटी || Step 1: Two conditions', { svg: textMir, board: ['उलट वाचला तरी शब्द तसाच || the word reads the same backwards', 'प्रत्येक अक्षर डाव्या-उजव्या बाजूने सारखे: A H I M O T U V W X Y || each letter is the same on both sides: A H I M O T U V W X Y'], again: 'आरसा शब्दाचा क्रम उलटा करतो आणि प्रत्येक अक्षराला उलटवतो. TOOT उलट वाचला तरी TOOT, आणि T, O दोन्ही बाजूंनी सारखे. || A mirror reverses the order and flips each letter. TOOT backwards is TOOT, and T and O look the same both ways.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, TOOT. || So the right answer is B, TOOT.', trap: 'BOOK मध्ये B आणि K आरशात उलटतात. || In BOOK, B and K flip in a mirror.' }),
step('f:complete', 'अपूर्ण आकृती || Completing a figure', 'ओळ आणि स्तंभाचा नियम || The rule of rows and columns', { title: 'रिकामी जागा || The empty box',
  q: 'चौकटीत वरची ओळ: भरलेले वर्तुळ, रिकामे वर्तुळ. खालची ओळ: रिकामे वर्तुळ, ?. ? च्या जागी काय? || The top row has a filled circle, an empty circle. The bottom row has an empty circle and ?. What is ?', opts: { A: 'भरलेले वर्तुळ || filled circle', B: 'रिकामे वर्तुळ || empty circle', C: 'चौरस || square', D: 'काही नाही || nothing' },
  steps: [
    S('पायरी 1: नियम || Step 1: The rule', { svg: quad4(['b', 'w', 'w', '?']), board: ['प्रत्येक ओळीत एक भरलेले, एक रिकामे || each row has one filled, one empty', 'कर्णावर सारखे || the diagonal matches'], again: 'वरची ओळ आणि खालची ओळ पाहा: रंग अदलाबदल झाले आहेत. म्हणून खाली उजवीकडे भरलेले. || Look at the two rows: the colours have swapped. So the bottom right is filled.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, भरलेले वर्तुळ. || So the right answer is A, filled circle.' }),
step('f:embed', 'लपलेली आकृती || The hidden figure', 'तोच आकार, तोच आकार-मान || The same shape, the same size', { title: 'त्रिकोण कुठे लपला || Where is the triangle hidden',
  q: 'दिलेला त्रिकोण A आणि B पैकी कोणत्या आकृतीत लपलेला आहे? || In which figure, A or B, is the given triangle hidden?', opts: { A: 'A', B: 'B', C: 'दोन्हींत || both', D: 'एकातही नाही || neither' },
  steps: [
    S('पायरी 1: शोधा || Step 1: Search', { svg: embed, board: ['A: चौरसात दोन रेषा मिळून तोच त्रिकोण || A: two lines in the square make the same triangle', 'B: त्रिकोण नाही || B: no triangle'], again: 'प्रश्नातला आकार बोटाने गिरवा आणि त्याच रेषा उत्तरातल्या आकृतीत शोधा. आकार आणि मोठेपणा दोन्ही जुळायला हवेत. || Trace the given shape with a finger and find the same lines in the answer figure. Shape and size must both match.' }) ],
  answer: 'म्हणून बरोबर उत्तर A. || So the right answer is A.' }),
step('sameFig', 'हुबेहूब आकृती || The exact same figure', 'प्रत्येक भाग एक एक तपासा || Check each part one by one', { title: 'तशीच आकृती || The same figure',
  q: 'हुबेहूब आकृती शोधताना काय तपासायचे? || What do you check to find an exactly matching figure?', opts: { A: 'फक्त बाहेरचा आकार || only the outline', B: 'आकार, आतल्या रेषा, ठिपके, दिशा सगळे || shape, inside lines, dots, direction, all', C: 'फक्त रंग || only colour', D: 'फक्त आकारमान || only size' },
  steps: [
    S('पायरी 1: एक एक भाग || Step 1: Part by part', { board: ['बाहेरचा आकार || outline', 'आतल्या रेषा आणि त्यांची दिशा || inside lines and their direction', 'ठिपके किती आणि कुठे || how many dots and where'], again: 'एकावेळी एकच भाग पाहा आणि न जुळणारे पर्याय खोडा. शेवटी जो उरतो तो हुबेहूब. || Look at one part at a time and strike out options that differ. The one left is the match.' }) ],
  answer: 'म्हणून बरोबर उत्तर B. || So the right answer is B.' }),
step('nestMatch', 'एकात एक आकार || Shapes one inside another', 'क्रम आणि संख्या पाहा || See the order and the number', { title: 'आतले आकार || Inner shapes',
  q: 'चौरसात वर्तुळ आणि वर्तुळात त्रिकोण असा गट आहे. गटाशी जुळणारी आकृती कोणती? || The group has a circle inside a square and a triangle inside the circle. Which figure matches the group?', opts: { A: 'वर्तुळात चौरस, चौरसात त्रिकोण || a square in a circle, a triangle in the square', B: 'चौरसात वर्तुळ, वर्तुळात त्रिकोण || a circle in a square, a triangle in the circle', C: 'त्रिकोणात वर्तुळ || a circle in a triangle', D: 'दोन वर्तुळे || two circles' },
  steps: [
    S('पायरी 1: बाहेरून आत || Step 1: Outside to inside', { board: ['बाहेर चौरस, मग वर्तुळ, मग त्रिकोण || square outside, then circle, then triangle'], again: 'कांद्याचे पापुद्रे काढावे तसे बाहेरून आत एकेक आकार लिहा. तोच क्रम पर्यायात शोधा. || Like peeling an onion, write the shapes from outside in. Find the same order in an option.' }) ],
  answer: 'म्हणून बरोबर उत्तर B. || So the right answer is B.' }),
// ── आकृती मोजणी, अंकांचे कोडे ──
step('f:count', 'आकृतीतील चौरस मोजणे || Counting squares', 'लहान आणि मोठे दोन्ही || Small and big both', { title: 'किती चौरस || How many squares',
  q: 'एका चौरसाचे 4 सारखे लहान चौरस केले. आकृतीत एकूण किती चौरस? || A square is divided into 4 equal small squares. How many squares in all?', opts: { A: '4', B: '5', C: '6', D: '8' },
  steps: [
    S('पायरी 1: मोजा || Step 1: Count', { svg: sq2, board: ['लहान 4 + मोठा 1 = 5 || 4 small + 1 big = 5'], again: 'आधी सर्वात लहान चौरस मोजा, मग ते जोडून बनणारे मोठे. बाहेरचा पूर्ण चौरस विसरू नका. || Count the smallest first, then the bigger ones they make. Do not forget the whole outer square.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 5. || So the right answer is B, 5.', tip: '3 × 3 चौकटीत 9 + 4 + 1 = 14 चौरस. || A 3 × 3 grid has 9 + 4 + 1 = 14 squares.' }),
step('f:numfig', 'संख्या आकृती || Number figure', 'पहिल्या आकृत्यांचा नियम || The rule from the first figures', { title: 'वरची संख्या || The top number',
  q: 'त्रिकोणांत वर 6, खाली 2 आणि 3; वर 20, खाली 4 आणि 5; वर ?, खाली 3 आणि 7. ? = ? || Triangles: top 6, bottom 2 and 3; top 20, bottom 4 and 5; top ?, bottom 3 and 7. ? = ?', opts: { A: '10', B: '21', C: '4', D: '24' },
  steps: [
    S('पायरी 1: नियम || Step 1: The rule', { svg: numFig, board: ['2 × 3 = 6 ✓', '4 × 5 = 20 ✓'], again: 'बेरीज करून पाहा: 2 + 3 = 5, 6 नाही. गुणाकार: 2 × 3 = 6, जुळतो. दुसऱ्या आकृतीतही गुणाकारच जुळतो. || Try adding: 2 + 3 = 5, not 6. Multiplying: 2 × 3 = 6, it fits. In the second figure too, multiplying fits.' }),
    S('पायरी 2: लावा || Step 2: Apply', { board: ['3 × 7 = 21'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 21. || So the right answer is B, 21.' }),
step('matrix', 'अंकांचा तक्ता || Number table', 'ओळीचा नियम || The rule of each row', { title: 'तक्त्यातील ? || The ? in the table',
  q: 'तक्ता: 2 4 6 / 3 5 8 / 4 6 ?. ? च्या जागी कोणती संख्या? || Table: 2 4 6 / 3 5 8 / 4 6 ?. What is ?', opts: { A: '8', B: '12', C: '10', D: '24' },
  steps: [
    S('पायरी 1: ओळीचा नियम || Step 1: The row rule', { svg: mat, board: ['2 + 4 = 6 ✓', '3 + 5 = 8 ✓'], again: 'प्रत्येक ओळीत तिसरी संख्या पहिल्या दोन संख्यांची बेरीज आहे का ते पाहा. नसेल तर स्तंभ तपासा. || See if the third number in each row is the sum of the first two. If not, check the columns.' }),
    S('पायरी 2: लावा || Step 2: Apply', { board: ['4 + 6 = 10'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, 10. || So the right answer is C, 10.' }),
step('angleCount', 'आकृतीतील कोन मोजणे || Counting angles', 'दोन किरणांची प्रत्येक जोडी एक कोन || Every pair of rays is one angle', { title: 'किती कोन || How many angles',
  q: 'एका बिंदू O पासून OA, OB, OC, OD असे चार किरण काढले. आकृतीत एकूण किती कोन? || Four rays OA, OB, OC, OD start from a point O. How many angles are there?', opts: { A: '3', B: '4', C: '6', D: '8' },
  steps: [
    S('पायरी 1: जोड्या || Step 1: Pairs', { svg: rays, board: ['AOB, AOC, AOD', 'BOC, BOD', 'COD', '3 + 2 + 1 = 6'], again: 'OA ला बाकीच्या तिघांबरोबर जोडा, मग OB ला पुढच्या दोघांबरोबर, मग OC ला OD बरोबर. || Pair OA with the other three, then OB with the next two, then OC with OD.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, 6. || So the right answer is C, 6.', trap: 'फक्त शेजारचे 3 कोन मोजले तर चूक. || Counting only the 3 side-by-side angles is wrong.' }),
// ── कागदाची घडी, कापणी, घन ──
step('f:fold', 'घडी आणि छिद्र || Fold and punch', 'प्रत्येक घडी छिद्रे दुप्पट करते || Each fold doubles the holes', { title: 'उघडल्यावर छिद्रे || Holes when opened',
  q: 'चौरस कागदाची अर्धी घडी, मग पुन्हा अर्धी घडी करून एक छिद्र पाडले. उघडल्यावर किती छिद्रे? || A square paper is folded in half, then in half again, and one hole is punched. How many holes when opened?', opts: { A: '1', B: '2', C: '4', D: '8' },
  steps: [
    S('पायरी 1: थर मोजा || Step 1: Count the layers', { svg: fold, board: ['एक घडी: 2 थर, दोन घड्या: 4 थर || one fold: 2 layers, two folds: 4 layers', 'एक छिद्र सगळ्या 4 थरांतून || one punch goes through all 4 layers'], again: 'घडी घातलेला कागद म्हणजे एकावर एक ठेवलेले थर. छिद्र प्रत्येक थरात पडते. || A folded paper is layers on top of each other. The hole goes through every layer.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, 4. || So the right answer is C, 4.' }),
step('f:cut', 'घडी आणि कापणी || Fold and cut', 'घडीवर कापले तर आकार दुप्पट होतो || A cut on the fold opens twice as big', { title: 'उघडल्यावर आकार || The shape when opened',
  q: 'कागदाची उभी घडी घालून घडीच्या कडेवर त्रिकोणी तुकडा कापला. उघडल्यावर छिद्र कोणत्या आकाराचे? || A paper is folded once and a triangle is cut on the folded edge. What shape is the hole when opened?', opts: { A: 'त्रिकोण || triangle', B: 'समभुज चौकोन || rhombus', C: 'वर्तुळ || circle', D: 'दोन त्रिकोण || two triangles' },
  steps: [
    S('पायरी 1: आकृती || Step 1: The figure', { svg: cut, board: ['घडीवरचा त्रिकोण + त्याची आरशातली प्रतिमा = समभुज चौकोन || the triangle on the fold + its mirror image = a rhombus'], again: 'घडी म्हणजे आरसा. घडीवर कापलेला आकार उघडल्यावर त्याच्या आरशातील प्रतिमेला जोडलेला दिसतो. || The fold is a mirror. A shape cut on the fold opens joined to its mirror image.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, समभुज चौकोन. || So the right answer is B, rhombus.', trap: 'घडीपासून दूर कापले असते तर दोन वेगळे त्रिकोण आले असते. || Cut away from the fold, it would give two separate triangles.' }),
step('f:cube', 'फासा || The dice', 'समोरासमोरच्या बाजूंची बेरीज 7 || Opposite faces add up to 7', { title: '3 च्या समोर || Opposite 3',
  q: 'फाशावर 1 च्या समोर 6 आणि 2 च्या समोर 5 आहे. 3 च्या समोर कोणता अंक? || On a dice, 6 is opposite 1 and 5 is opposite 2. Which number is opposite 3?', opts: { A: '1', B: '4', C: '5', D: '6' },
  steps: [
    S('पायरी 1: घडी उघडलेला फासा || Step 1: The opened dice', { svg: dice, board: ['1 + 6 = 7, 2 + 5 = 7', '3 + 4 = 7'], again: 'उरलेले अंक 3 आणि 4 च. ते एकमेकांच्या समोर येतात. || The only numbers left are 3 and 4, so they face each other.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 4. || So the right answer is B, 4.', tip: 'फाशाच्या उघडलेल्या आकृतीत एक आड एक चौरस समोरासमोर येतात. || In an opened net, squares with one square between them face each other.' }),
step('cubePair', 'रंगवलेला घन || A painted cube', 'कोपरे, कडा, पृष्ठे, आत || Corners, edges, faces, inside', { title: 'दोन बाजू रंगलेले घन || Cubes with two painted faces',
  q: 'सगळ्या बाजूंनी रंगवलेल्या घनाचे 3 × 3 × 3 = 27 सारखे लहान घन केले. फक्त दोन बाजू रंगलेले लहान घन किती? || A cube painted on all sides is cut into 3 × 3 × 3 = 27 small cubes. How many have exactly two painted faces?', opts: { A: '8', B: '12', C: '6', D: '1' },
  steps: [
    S('पायरी 1: एक पृष्ठ पाहा || Step 1: Look at one face', { svg: cube3, board: ['लाल: कोपरा, 3 बाजू || red: corner, 3 faces', 'निळा: कडा, 2 बाजू || blue: edge, 2 faces', 'हिरवा: मध्य, 1 बाजू || green: middle, 1 face'] }),
    S('पायरी 2: पूर्ण घन || Step 2: The whole cube', { board: ['कोपरे 8 (3 बाजू) || corners 8 (3 faces)', 'कडांच्या मधले 12 (2 बाजू) || middle of edges 12 (2 faces)', 'पृष्ठांच्या मधले 6 (1 बाजू) || centre of faces 6 (1 face)', 'आतला 1 (0 बाजू) || inside 1 (0 faces)', '8 + 12 + 6 + 1 = 27 ✓'], again: 'घनाला 12 कडा. प्रत्येक कडेवर 3 लहान घन, त्यातले टोकाचे दोन कोपरे. म्हणून प्रत्येक कडेवर मधला एकच, 12 कडा म्हणजे 12. || A cube has 12 edges. Each edge has 3 small cubes; the two at the ends are corners. So one middle cube per edge, 12 in all.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 12. || So the right answer is B, 12.' }),
]);
