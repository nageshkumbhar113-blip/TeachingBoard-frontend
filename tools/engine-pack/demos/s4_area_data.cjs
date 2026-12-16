const { step, saveBoth } = require('./lib.cjs');
const S = (h, x) => ({ h, ...x });
const W = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const lShape = (mr) => W(280, 190, '<polygon points="20,20 220,20 220,100 140,100 140,140 20,140" fill="#ffe8cc" stroke="currentColor" stroke-width="2.5"/><polygon points="140,100 220,100 220,140 140,140" fill="none" stroke="#e03131" stroke-width="2" stroke-dasharray="6 4"/><g font-size="15" font-weight="700" fill="currentColor"><text x="105" y="15">10</text><text x="226" y="65">4</text><text x="2" y="85">6</text><text x="165" y="160" fill="#e03131">4</text><text x="226" y="125" fill="#e03131">2</text></g>');
const cross = W(200, 200, ['70,10', '10,70', '70,70', '130,70', '70,130'].map(p => { const [x, y] = p.split(','); return `<rect x="${x}" y="${y}" width="60" height="60" fill="#d0ebff" stroke="currentColor" stroke-width="2"/>`; }).join('') + '<polygon points="70,10 130,10 130,70 190,70 190,130 130,130 130,190 70,190 70,130 10,130 10,70 70,70" fill="none" stroke="#e8590c" stroke-width="4"/>');
const pic = (rows, unit) => W(320, 40 + rows.length * 44, `<text x="10" y="24" font-size="14" font-weight="700" fill="currentColor">${unit}</text>` + rows.map(([n, k], i) => `<text x="10" y="${64 + i * 44}" font-size="16" font-weight="700" fill="currentColor">${n}</text>` + Array.from({ length: k }, (_, j) => `<circle cx="${110 + j * 34}" cy="${58 + i * 44}" r="13" fill="#f59f00"/><text x="${110 + j * 34}" y="${63 + i * 44}" font-size="13" text-anchor="middle" fill="#fff">☺</text>`).join('')).join(''));
const triNums = W(330, 120, [[[2, 3, 4], 9], [[5, 1, 6], 12], [[3, 7, 2], '?']].map(([[a, b, c], m], i) => { const x = 10 + i * 108; return `<polygon points="${x + 50},10 ${x},100 ${x + 100},100" fill="none" stroke="currentColor" stroke-width="2"/><g font-size="16" font-weight="700" fill="currentColor"><text x="${x + 45}" y="30">${a}</text><text x="${x + 6}" y="95">${b}</text><text x="${x + 84}" y="95">${c}</text><text x="${x + 44}" y="75" fill="#e8590c">${m}</text></g>`; }).join(''));
saveBoth([
step('figRect2', 'जोड-आकृतीचे क्षेत्रफळ || Area of a joined figure', 'पूर्ण आयत − कापलेला भाग || Full rectangle − the cut part', { title: 'L आकाराचे क्षेत्रफळ || Area of an L shape',
  q: '10 सेमी × 6 सेमी च्या आयताच्या एका कोपऱ्यातून 4 सेमी × 2 सेमी चा आयत कापला. उरलेल्या आकृतीचे क्षेत्रफळ किती? || A 4 cm × 2 cm rectangle is cut from a corner of a 10 cm × 6 cm rectangle. What is the area left?', opts: { A: '60 चौ.सेमी || 60 sq cm', B: '52 चौ.सेमी || 52 sq cm', C: '48 चौ.सेमी || 48 sq cm', D: '32 चौ.सेमी || 32 sq cm' },
  steps: [
    S('पायरी 1: पूर्ण आयत || Step 1: The full rectangle', { svg: lShape(), board: ['10 × 6 = 60 चौरस सेंटिमीटर || 10 × 6 = 60 square cm'] }),
    S('पायरी 2: कापलेला भाग वजा || Step 2: Take away the cut part', { board: ['4 × 2 = 8', '60 − 8 = 52 चौरस सेंटिमीटर || 60 − 8 = 52 square cm'], again: 'कागदाचा एक तुकडा कापला की उरलेला कागद तितका कमी होतो. म्हणून पूर्णमधून कापलेले वजा. || When a piece of paper is cut off, what is left is less by that much. So full minus the cut.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 52 चौरस सेंटिमीटर. || So the right answer is B, 52 square cm.', tip: 'अशा आकृतीची परिमिती मात्र पूर्ण आयताइतकीच राहते: 2 × (10 + 6) = 32. || The perimeter of such a figure stays the same as the full rectangle: 2 × (10 + 6) = 32.' }),
step('gridPerim', 'चौरसांच्या आकृतीची परिमिती || Perimeter of a figure made of squares', 'बाहेरच्या कडा मोजा || Count the outside edges', { title: 'अधिक चिन्हाची परिमिती || Perimeter of a plus shape',
  q: '2 सेमी बाजूच्या 5 चौरसांनी अधिक चिन्हाचा आकार बनवला. त्याची परिमिती किती? || A plus shape is made of 5 squares of side 2 cm. What is its perimeter?', opts: { A: '20 सेमी || 20 cm', B: '24 सेमी || 24 cm', C: '40 सेमी || 40 cm', D: '10 सेमी || 10 cm' },
  steps: [
    S('पायरी 1: बाहेरच्या कडा || Step 1: Outside edges', { svg: cross, board: ['बाहेरच्या कडा = 12 || outside edges = 12'], say: ['फक्त नारिंगी बाहेरची रेषा परिमितीत येते. आतल्या कडा दोन चौरसांमध्ये सामाईक आहेत, त्या मोजायच्या नाहीत. || Only the orange outside line is the perimeter. Inside edges are shared by two squares and are not counted.'], again: 'आकृतीभोवती मुंगी फिरली तर ती किती कडांवरून चालते ते मोजा. प्रत्येक बाहेरच्या हातावर 3 कडा, 4 हात, 12. || Count the edges an ant walks along going round the figure. Each arm has 3 outside edges, 4 arms, 12.' }),
    S('पायरी 2: लांबी || Step 2: Length', { board: ['12 × 2 = 24 सेमी || 12 × 2 = 24 cm'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 24 सेमी. || So the right answer is B, 24 cm.', trap: '5 चौरसांच्या सगळ्या 20 कडा मोजल्या तर 40, पर्याय C. || Counting all 20 edges of the 5 squares gives 40, option C.' }),
step('fence', 'चौरसाची परिमिती आणि कुंपण || Square perimeter and fencing', 'क्षेत्रफळावरून बाजू || Side from the area', { title: 'तारेच्या फेऱ्या || Rounds of wire',
  q: '36 चौरस मीटर क्षेत्रफळाच्या चौरसाकृती बागेला तारेच्या 3 फेऱ्या घालायच्या आहेत. किती मीटर तार लागेल? || A square garden of area 36 sq m needs 3 rounds of wire. How many metres of wire are needed?', opts: { A: '24', B: '108', C: '72', D: '36' },
  steps: [
    S('पायरी 1: बाजू || Step 1: The side', { board: ['बाजू × बाजू = 36 || side × side = 36', 'बाजू = 6 मी || side = 6 m'] }),
    S('पायरी 2: एक फेरी = परिमिती || Step 2: One round = perimeter', { board: ['4 × 6 = 24 मी || 4 × 6 = 24 m', '3 फेऱ्या: 3 × 24 = 72 मी || 3 rounds: 3 × 24 = 72 m'], again: 'बागेभोवती एकदा फिरलो की चारही बाजू चाललो, म्हणजे परिमिती. तीनदा फिरलो तर तिप्पट. || Walking once round the garden covers all four sides, the perimeter. Three rounds is three times that.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, 72. || So the right answer is C, 72.', trap: '36 ला 3 ने गुणले तर 108. क्षेत्रफळ आणि परिमिती वेगळे. || Multiplying 36 by 3 gives 108. Area and perimeter are different.' }),
step('tiling', 'क्षेत्रफळ आणि खर्च || Area and cost', 'क्षेत्रफळ × दर || Area × rate', { title: 'फरशीचा खर्च || Cost of flooring',
  q: 'वर्गखोलीची लांबी 9 मीटर आणि रुंदी 7 मीटर आहे. दर चौरस मीटरला 50 रुपये दराने फरशीचा खर्च किती? || A classroom is 9 m long and 7 m wide. What is the cost of flooring at 50 rupees per square metre?', opts: { A: '1600', B: '3150', C: '800', D: '3500' },
  steps: [
    S('पायरी 1: क्षेत्रफळ || Step 1: Area', { board: ['9 × 7 = 63 चौरस मीटर || 9 × 7 = 63 square metres'] }),
    S('पायरी 2: खर्च || Step 2: Cost', { board: ['63 × 50 = 3150 रुपये || 63 × 50 = 3150 rupees'], again: 'प्रत्येक चौरस मीटर फरशीला 50 रुपये. खोलीत 63 चौरस मीटर, म्हणून 63 वेळा 50. || Each square metre costs 50. The room has 63 square metres, so 63 times 50.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 3150. || So the right answer is B, 3150.', trap: 'परिमिती 32 ने गुणले तर 1600. फरशीला क्षेत्रफळ लागते. || Using the perimeter 32 gives 1600. Flooring needs the area.' }),
step('perimStory', 'तार वाकवून दुसरा आकार || Bending wire into another shape', 'तार तीच म्हणजे परिमिती तीच || Same wire, same perimeter', { title: 'आयताचा चौरस || Rectangle into a square',
  q: '9 सेमी × 6 सेमी च्या आयताकृती तारेला सरळ करून त्याचा चौरस बनवला. चौरसाची बाजू किती? || A wire bent as a 9 cm × 6 cm rectangle is straightened and bent into a square. What is the side of the square?', opts: { A: '7.5 सेमी || 7.5 cm', B: '15 सेमी || 15 cm', C: '30 सेमी || 30 cm', D: '6 सेमी || 6 cm' },
  steps: [
    S('पायरी 1: तारेची लांबी || Step 1: Length of the wire', { board: ['2 × (9 + 6) = 30 सेमी || 2 × (9 + 6) = 30 cm'], again: 'तार तीच आहे, फक्त आकार बदलला. म्हणून तारेची लांबी म्हणजे दोन्ही आकृत्यांची परिमिती. || The wire is the same, only the shape changes. So its length is the perimeter of both shapes.' }),
    S('पायरी 2: चौरसाची बाजू || Step 2: Side of the square', { board: ['30 ÷ 4 = 7.5 सेमी || 30 ÷ 4 = 7.5 cm'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 7.5 सेमी. || So the right answer is A, 7.5 cm.', trap: '9 + 6 = 15 घेतले तर अर्धी परिमिती. || Taking 9 + 6 = 15 is only half the perimeter.' }),
step('fitCount', 'किती भूखंड बसतील || How many plots fit', 'लांबीत किती × रुंदीत किती || How many along × how many across', { title: 'मैदानात भूखंड || Plots in a ground',
  q: '20 मीटर × 12 मीटर च्या मैदानात 4 मीटर × 3 मीटर चे किती भूखंड बसतील? || How many 4 m × 3 m plots fit in a 20 m × 12 m ground?', opts: { A: '24', B: '20', C: '16', D: '12' },
  steps: [
    S('पायरी 1: लांबीत आणि रुंदीत || Step 1: Along and across', { board: ['20 ÷ 4 = 5', '12 ÷ 3 = 4'] }),
    S('पायरी 2: गुणा || Step 2: Multiply', { board: ['5 × 4 = 20'], say: ['तपासणी: क्षेत्रफळ 240 भागिले 12, म्हणजे 20. || Check: area 240 divided by 12 is 20.'], again: 'एका रांगेत 5 भूखंड, आणि अशा 4 रांगा. म्हणून 5 गुणिले 4. || 5 plots in a row, and 4 such rows. So 5 times 4.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 20. || So the right answer is B, 20.' }),
step('picto', 'चित्रालेख वाचणे || Reading a pictograph', 'एका चित्राची किंमत पाहा || See what one picture stands for', { title: 'चित्रालेखातील फरक || Difference in a pictograph',
  q: 'चित्रालेखात एक चित्र = 10 विद्यार्थी. वर्ग A: 4 चित्रे, वर्ग B: 6 चित्रे, वर्ग C: 3 चित्रे. वर्ग B आणि वर्ग C मधील विद्यार्थ्यांचा फरक किती? || In a pictograph one picture = 10 students. Class A: 4 pictures, B: 6, C: 3. What is the difference between B and C?', opts: { A: '3', B: '30', C: '90', D: '20' },
  steps: [
    S('पायरी 1: चित्रालेख वाचा || Step 1: Read the pictograph', { svg: pic([['A', 4], ['B', 6], ['C', 3]], '1 = 10'), board: ['B = 6 × 10 = 60', 'C = 3 × 10 = 30'], again: 'प्रत्येक चित्र म्हणजे एक विद्यार्थी नाही, 10 विद्यार्थी. म्हणून चित्रांना 10 ने गुणा. || Each picture is not one student but 10. So multiply the pictures by 10.' }),
    S('पायरी 2: फरक || Step 2: Difference', { board: ['60 − 30 = 30'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 30. || So the right answer is B, 30.', trap: 'फक्त चित्रांचा फरक 3 हे उत्तर नाही. || Just the difference of pictures, 3, is not the answer.' }),
step('pictoSet', 'चित्रालेखावरील प्रश्न || Questions on a pictograph', 'एकूण = सगळी चित्रे × किंमत || Total = all pictures × value', { title: 'एकूण विद्यार्थी || Total students',
  q: 'त्याच चित्रालेखात (A 4, B 6, C 3 चित्रे, एक चित्र = 10) एकूण विद्यार्थी किती? || In the same pictograph (A 4, B 6, C 3 pictures, one picture = 10), how many students in all?', opts: { A: '13', B: '130', C: '120', D: '100' },
  steps: [
    S('पायरी 1: चित्रे मोजा || Step 1: Count pictures', { board: ['4 + 6 + 3 = 13 चित्रे || 4 + 6 + 3 = 13 pictures'] }),
    S('पायरी 2: किंमत || Step 2: Value', { board: ['13 × 10 = 130'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 130. || So the right answer is B, 130.' }),
step('pictoPair', 'चित्रालेखावरून तुलना || Comparing on a pictograph', 'जास्त म्हणजे बरोबर नाही || More than is not equal to', { title: '40 पेक्षा जास्त || More than 40',
  q: 'त्याच चित्रालेखात किती वर्गांत 40 पेक्षा जास्त विद्यार्थी आहेत? || In the same pictograph, how many classes have more than 40 students?', opts: { A: '1', B: '2', C: '3', D: '0' },
  steps: [
    S('पायरी 1: प्रत्येक वर्ग || Step 1: Each class', { board: ['A = 40, B = 60, C = 30'] }),
    S('पायरी 2: 40 पेक्षा जास्त || Step 2: More than 40', { board: ['फक्त B || only B'], again: 'A मध्ये बरोबर 40 आहेत. 40 पेक्षा जास्त म्हणजे 41 किंवा अधिक, म्हणून A मोजायचा नाही. || A has exactly 40. More than 40 means 41 or more, so A is not counted.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 1. || So the right answer is A, 1.', trap: 'A ला मोजले तर 2. 40 पेक्षा जास्त, 40 नाही. || Counting A gives 2. More than 40, not 40.' }),
step('patternPair', 'आकृतिबंधातील संख्या || Numbers in a pattern', 'आधीच्या आकृत्यांचा नियम शोधा || Find the rule from the first figures', { title: 'त्रिकोणातील संख्या || Numbers in triangles',
  q: 'तीन त्रिकोणांच्या कोपऱ्यांत (2, 3, 4), (5, 1, 6), (3, 7, 2) आणि मध्यभागी 9, 12, ? आहेत. ? च्या जागी कोणती संख्या? || Three triangles have corners (2, 3, 4), (5, 1, 6), (3, 7, 2) and middles 9, 12, ?. What is ?', opts: { A: '42', B: '12', C: '10', D: '14' },
  steps: [
    S('पायरी 1: नियम शोधा || Step 1: Find the rule', { svg: triNums, board: ['2 + 3 + 4 = 9 ✓', '5 + 1 + 6 = 12 ✓'], say: ['पहिल्या दोन आकृत्यांत कोपऱ्यांच्या संख्या मिळवल्या की मधली संख्या येते. || In the first two figures, adding the corners gives the middle number.'], again: 'आधी बेरीज करून पाहा, न जुळल्यास गुणाकार, मग फरक. जो नियम दोन्ही आकृत्यांत जुळेल तोच. || Try adding first; if it fails, multiplying, then the difference. The rule that fits both figures is the one.' }),
    S('पायरी 2: लावा || Step 2: Apply', { board: ['3 + 7 + 2 = 12'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 12. || So the right answer is B, 12.', trap: 'नियम फक्त एका आकृतीवर तपासू नका. दोन्हींवर जुळायला हवा. || Do not check the rule on one figure only. It must fit both.' }),
]);
