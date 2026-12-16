const { step, saveBoth, clockFace } = require('./lib.cjs');
const S = (h, x) => ({ h, ...x });
const W = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const cuboid = W(220, 150, '<g fill="none" stroke="currentColor" stroke-width="2"><rect x="20" y="50" width="140" height="80"/><polyline points="20,50 60,15 200,15 160,50"/><polyline points="200,15 200,95 160,130"/><line x1="20" y1="130" x2="60" y2="95" stroke-dasharray="5 4"/><line x1="60" y1="95" x2="200" y2="95" stroke-dasharray="5 4"/><line x1="60" y1="15" x2="60" y2="95" stroke-dasharray="5 4"/></g>' + [[20, 50], [160, 50], [60, 15], [200, 15], [20, 130], [160, 130], [200, 95], [60, 95]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#e8590c"/>`).join(''));
const cube = W(180, 170, '<g fill="none" stroke="currentColor" stroke-width="2"><rect x="20" y="55" width="100" height="100"/><polyline points="20,55 65,15 165,15 120,55"/><polyline points="165,15 165,115 120,155"/><g stroke-dasharray="5 4"><line x1="20" y1="155" x2="65" y2="115"/><line x1="65" y1="115" x2="165" y2="115"/><line x1="65" y1="15" x2="65" y2="115"/></g></g>');
const starPts = Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 38 : 90, a = -Math.PI / 2 + i * Math.PI / 5; return [(100 + r * Math.cos(a)).toFixed(1), (100 + r * Math.sin(a)).toFixed(1)]; });
const star = W(200, 200, `<polygon points="${starPts.map(p => p.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="3"/>` + starPts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#e8590c"/>`).join(''));
const sqSym = W(180, 180, '<rect x="30" y="30" width="120" height="120" fill="#ffe8cc" stroke="currentColor" stroke-width="3"/><g stroke="#1c7ed6" stroke-width="2" stroke-dasharray="7 5"><line x1="90" y1="10" x2="90" y2="170"/><line x1="10" y1="90" x2="170" y2="90"/><line x1="20" y1="20" x2="160" y2="160"/><line x1="160" y1="20" x2="20" y2="160"/></g>');
const triCount = W(240, 170, '<g fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="120,15 15,155 225,155"/><line x1="120" y1="15" x2="85" y2="155"/><line x1="120" y1="15" x2="155" y2="155"/></g><g font-size="16" font-weight="700" fill="#e8590c"><text x="60" y="140">1</text><text x="115" y="140">2</text><text x="170" y="140">3</text></g>');
const circ3 = W(300, 120, '<rect x="10" y="10" width="270" height="90" fill="none" stroke="currentColor" stroke-width="2.5"/>' + [55, 145, 235].map(x => `<circle cx="${x}" cy="55" r="45" fill="#d0ebff" stroke="#1c7ed6" stroke-width="2"/>`).join('') + '<line x1="10" y1="112" x2="280" y2="112" stroke="#e8590c" stroke-width="2"/>');
const quad = W(220, 170, '<polygon points="30,30 190,30 200,140 20,140" fill="none" stroke="currentColor" stroke-width="2.5"/><g font-size="18" font-weight="700" fill="#e8590c"><text x="14" y="26">P</text><text x="194" y="26">Q</text><text x="204" y="160">R</text><text x="4" y="160">S</text></g>');
const circPos = W(220, 200, '<circle cx="100" cy="100" r="75" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="100" cy="100" r="4" fill="currentColor"/><g font-size="16" font-weight="700"><circle cx="150" cy="100" r="5" fill="#2b8a3e"/><text x="146" y="92" fill="#2b8a3e">A</text><circle cx="100" cy="25" r="5" fill="#1c7ed6"/><text x="106" y="22" fill="#1c7ed6">B</text><circle cx="100" cy="188" r="5" fill="#e03131"/><text x="108" y="192" fill="#e03131">C</text></g>');
saveBoth([
// ── नफा-तोटा, शेकडेवारी, व्याज ──
step('profit2', 'नफा-तोटा व्यवहार || Profit and loss', 'एकूण खर्च आधी काढा || Find the total cost first', { title: 'दुरुस्तीनंतर विक्री || Sold after repairs',
  q: 'एकाने जुनी सायकल 5800 रुपयांना घेतली, दुरुस्तीला 700 रुपये खर्च केले आणि ती 7000 रुपयांना विकली. नफा की तोटा, किती? || A man bought an old cycle for 5800 rupees, spent 700 rupees on repairs and sold it for 7000 rupees. Profit or loss, and how much?', opts: { A: '1200 नफा || 1200 profit', B: '500 नफा || 500 profit', C: '500 तोटा || 500 loss', D: '700 तोटा || 700 loss' },
  steps: [
    S('पायरी 1: एकूण खरेदी किंमत || Step 1: Total cost price', { board: ['5800 + 700 = 6500'], again: 'दुरुस्तीचा खर्च पण त्याच्या खिशातून गेला, म्हणून तोही खरेदीत धरायचा. || The repair money also came from his pocket, so it is part of the cost.' }),
    S('पायरी 2: तुलना || Step 2: Compare', { board: ['विक्री 7000 > खरेदी 6500 → नफा || selling 7000 > cost 6500 → profit', '7000 − 6500 = 500'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 500 नफा. || So the right answer is B, 500 profit.', trap: 'दुरुस्ती विसरली तर 1200 नफा येतो, पर्याय A. || Forgetting the repairs gives 1200 profit, option A.' }),
step('pct', 'शेकडेवारी: उरलेले || Percentage: the rest', 'उरलेले टक्के आधी || The remaining per cent first', { title: 'मुलगे किती || How many boys',
  q: 'एका शाळेत 1200 विद्यार्थी आहेत. त्यांपैकी 45% मुली आहेत. मुलगे किती? || A school has 1200 students. 45% are girls. How many are boys?', opts: { A: '540', B: '660', C: '600', D: '755' },
  steps: [
    S('पायरी 1: मुलगे किती टक्के || Step 1: Boys in per cent', { board: ['100% − 45% = 55%'] }),
    S('पायरी 2: 1200 चे 55% || Step 2: 55% of 1200', { board: ['1200 ÷ 100 = 12', '12 × 55 = 660'], again: '1200 चे 1 टक्का म्हणजे 12. मग 55 टक्के म्हणजे 12 गुणिले 55. || 1 per cent of 1200 is 12. So 55 per cent is 12 times 55.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 660. || So the right answer is B, 660.', trap: '540 म्हणजे मुली. प्रश्न मुलगे विचारतो. || 540 is the girls. The question asks for boys.' }),
step('cancel', 'रक्कम कपात || A cut in the amount', 'कपात काढा, मग वजा करा || Find the cut, then subtract', { title: 'तिकीट रद्द || Ticket cancelled',
  q: 'स्वराने 7630 रुपयांचे तिकीट काढले. रद्द केल्यावर 10% रक्कम कापली. तिला किती रुपये परत मिळाले? || Swara bought a ticket for 7630 rupees. On cancelling, 10% was cut. How much did she get back?', opts: { A: '763', B: '6867', C: '7553', D: '6967' },
  steps: [
    S('पायरी 1: 10% कपात || Step 1: 10% cut', { board: ['7630 चे 10% = 763 || 10% of 7630 = 763'], say: ['10 टक्के म्हणजे 10 ने भागणे. || 10 per cent means divide by 10.'] }),
    S('पायरी 2: परत रक्कम || Step 2: Money back', { board: ['7630 − 763 = 6867'], again: 'कापलेली रक्कम परत मिळत नाही. म्हणून एकूणमधून ती वजा करा. || The cut money is not returned. So take it away from the total.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 6867. || So the right answer is B, 6867.', trap: '763 ही कापलेली रक्कम आहे, परत मिळालेली नाही. || 763 is the money cut, not the money returned.' }),
step('si', 'सरळव्याज || Simple interest', 'व्याज = मुद्दल × दर × वर्षे ÷ 100 || Interest = principal × rate × years ÷ 100', { title: 'व्याज किती || How much interest',
  q: '3500 रुपयांवर दरसाल 7% दराने 2 वर्षांचे सरळव्याज किती? || What is the simple interest on 3500 rupees at 7% a year for 2 years?', opts: { A: '245', B: '3990', C: '490', D: '700' },
  steps: [
    S('पायरी 1: एका वर्षाचे व्याज || Step 1: Interest for one year', { board: ['3500 × 7 ÷ 100 = 245'], again: 'दरसाल 7 टक्के म्हणजे दर 100 रुपयांना वर्षाला 7 रुपये. 3500 मध्ये 35 शंभर, म्हणून 35 गुणिले 7, 245. || 7 per cent a year means 7 rupees a year on every 100. 3500 has 35 hundreds, so 35 times 7, 245.' }),
    S('पायरी 2: 2 वर्षांचे || Step 2: For 2 years', { board: ['245 × 2 = 490'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, 490. || So the right answer is C, 490.', trap: '3990 ही रास आहे, म्हणजे मुद्दल अधिक व्याज. प्रश्न फक्त व्याज विचारतो. || 3990 is the amount, principal plus interest. The question asks only for interest.' }),
step('si2', 'व्याजावरून मुद्दल || Principal from interest', 'मुद्दल = व्याज × 100 ÷ (दर × वर्षे) || Principal = interest × 100 ÷ (rate × years)', { title: 'मुद्दल किती || How much principal',
  q: 'दरसाल 8% दराने 3 वर्षांचे सरळव्याज 1200 रुपये झाले. मुद्दल किती? || The simple interest for 3 years at 8% a year is 1200 rupees. What is the principal?', opts: { A: '4000', B: '5000', C: '3600', D: '6000' },
  steps: [
    S('पायरी 1: एका वर्षाचे व्याज || Step 1: One year’s interest', { board: ['1200 ÷ 3 = 400'] }),
    S('पायरी 2: 8% म्हणजे 400 || Step 2: 8% is 400', { board: ['1% = 400 ÷ 8 = 50', '100% = 50 × 100 = 5000'], again: 'मुद्दलाचे 8 टक्के म्हणजे 400. मग 1 टक्का 50 आणि पूर्ण 100 टक्के 5000. || 8 per cent of the principal is 400. So 1 per cent is 50 and the full 100 per cent is 5000.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 5000. || So the right answer is B, 5000.' }),
// ── भूमिती ──
step('solidPair', 'घनाकृतीचे भाग || Parts of a solid', 'पृष्ठे, कडा, शिरोबिंदू मोजा || Count faces, edges, vertices', { title: 'इष्टिकाचिती || The cuboid',
  q: 'इष्टिकाचितीची पृष्ठे, कडा आणि शिरोबिंदू यांची बेरीज किती? || What is the sum of the faces, edges and vertices of a cuboid?', opts: { A: '24', B: '26', C: '20', D: '18' },
  steps: [
    S('पायरी 1: आकृतीत मोजा || Step 1: Count in the figure', { svg: cuboid, board: ['पृष्ठे 6, कडा 12, शिरोबिंदू 8 || faces 6, edges 12, vertices 8'], say: ['खोक्याला वर, खाली, पुढे, मागे, डावे, उजवे अशी 6 पृष्ठे. कोपरे 8. कडा वर 4, खाली 4, उभ्या 4, म्हणजे 12. || A box has 6 faces: top, bottom, front, back, left, right. 8 corners. Edges: 4 on top, 4 at the bottom, 4 standing, 12.'], again: 'आगपेटी हातात घेऊन मोजा: 6 बाजू, 8 कोपरे, 12 कडा. || Take a matchbox and count: 6 sides, 8 corners, 12 edges.' }),
    S('पायरी 2: बेरीज || Step 2: Add', { board: ['6 + 12 + 8 = 26'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 26. || So the right answer is B, 26.' }),
step('solids', 'घनाच्या कडा व शिरोबिंदू || Edges and vertices of a cube', 'घन = सारख्या बाजूंची इष्टिकाचिती || A cube is a cuboid with equal sides', { title: 'घन || The cube',
  q: 'घनाच्या कडा आणि शिरोबिंदू यांची बेरीज किती? || What is the sum of the edges and vertices of a cube?', opts: { A: '18', B: '20', C: '14', D: '26' },
  steps: [
    S('पायरी 1: मोजा || Step 1: Count', { svg: cube, board: ['कडा 12, शिरोबिंदू 8 || edges 12, vertices 8', '12 + 8 = 20'], again: 'फासा पाहा: वरच्या चौरसाला 4 कडा, खालच्याला 4, आणि उभ्या 4. कोपरे वर 4, खाली 4. || Look at a dice: 4 edges on the top square, 4 at the bottom and 4 standing. Corners: 4 on top, 4 below.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 20. || So the right answer is B, 20.', trap: 'पृष्ठे 6 पण मिळवली तर 26. प्रश्न फक्त कडा आणि शिरोबिंदू विचारतो. || Adding the 6 faces too gives 26. The question asks only edges and vertices.' }),
step('star', 'आकृतीचे शिरोबिंदू || Vertices of a figure', 'आत आणि बाहेरचे कोपरे दोन्ही || Inner and outer corners both', { title: 'चांदणीचे शिरोबिंदू || Corners of a star',
  q: 'पाच टोकांच्या चांदणीच्या आकृतीला किती शिरोबिंदू आहेत? || How many vertices does a five-pointed star figure have?', opts: { A: '5', B: '8', C: '10', D: '12' },
  steps: [
    S('पायरी 1: मोजा || Step 1: Count', { svg: star, board: ['बाहेरची टोके 5, आतले कोपरे 5 || 5 outer points, 5 inner corners', '5 + 5 = 10'], say: ['जिथे दोन रेषा मिळतात तो प्रत्येक कोपरा शिरोबिंदू. आतल्या बाजूचे कोपरे पण मोजा. || Every corner where two lines meet is a vertex. Count the inner corners too.'], again: 'एका बिंदूपासून सुरू करून रेषेवरून फिरा आणि प्रत्येक वळणावर एक मोजा. 10 वळणे येतात. || Start at one point, go along the lines and count each turn. There are 10 turns.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, 10. || So the right answer is C, 10.', trap: 'फक्त टोके मोजली तर 5. || Counting only the points gives 5.' }),
step('symPair', 'सममिती रेषा || Lines of symmetry', 'घडी घालून दोन भाग जुळतात का || Do the halves match when folded', { title: 'चौरसाच्या सममिती रेषा || Symmetry lines of a square',
  q: 'चौरसाला किती सममिती रेषा असतात? || How many lines of symmetry does a square have?', opts: { A: '2', B: '4', C: '1', D: '8' },
  steps: [
    S('पायरी 1: आकृती || Step 1: The figure', { svg: sqSym, board: ['उभी 1, आडवी 1, कर्ण 2 || 1 standing, 1 lying, 2 diagonals', 'एकूण 4 || total 4'], say: ['सममिती रेषा म्हणजे जिच्यावर घडी घातली की दोन्ही भाग एकमेकांवर पूर्ण बसतात. || A line of symmetry is a fold line where both halves sit exactly on each other.'], again: 'चौरसाकृती कागद घ्या. मधोमध उभी घडी, आडवी घडी, आणि कोपऱ्यातून कोपऱ्यात दोन घड्या. चारही वेळा भाग जुळतात. || Take a square paper. Fold it down the middle, across, and corner to corner both ways. All four times the halves match.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 4. || So the right answer is B, 4.', trap: 'आयताला फक्त 2 असतात, त्याचा कर्ण सममिती रेषा नाही. चौरसाला 4. || A rectangle has only 2; its diagonal is not a symmetry line. A square has 4.' }),
step('anglePair', 'घड्याळातील कोन || Angles on a clock', 'दोन आकड्यांमध्ये 30 अंश || 30 degrees between two numbers', { title: '3 वाजताचा कोन || The angle at 3 o’clock',
  q: 'घड्याळात 3 वाजता दोन काट्यांमध्ये कोणत्या प्रकारचा कोन होतो? || At 3 o’clock, what kind of angle do the two hands make?', opts: { A: 'लघुकोन || Acute', B: 'काटकोन || Right angle', C: 'विशालकोन || Obtuse', D: 'सरळकोन || Straight' },
  steps: [
    S('पायरी 1: अंश मोजा || Step 1: Count the degrees', { svg: clockFace(3, 0), board: ['पूर्ण फेरी 360 अंश, 12 आकडे || full turn 360 degrees, 12 numbers', 'दोन आकड्यांमध्ये 30 अंश || 30 degrees between two numbers', '12 ते 3: 3 × 30 = 90 अंश || 12 to 3: 3 × 30 = 90 degrees'] }),
    S('पायरी 2: प्रकार || Step 2: The kind', { board: ['90 पेक्षा कमी: लघुकोन || less than 90: acute', '90: काटकोन || 90: right angle', '90 ते 180: विशालकोन || 90 to 180: obtuse'], again: 'वहीचा कोपरा म्हणजे काटकोन, 90 अंश. 3 वाजता काटे वहीच्या कोपऱ्यासारखे दिसतात. || The corner of a notebook is a right angle, 90 degrees. At 3 o’clock the hands look like that corner.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, काटकोन. || So the right answer is B, right angle.' }),
step('countPair', 'आकृतीतील त्रिकोण मोजणे || Counting triangles', 'एक, दोन, तीन भाग जोडून मोजा || Count single, double and triple parts', { title: 'किती त्रिकोण || How many triangles',
  q: 'एका त्रिकोणात वरच्या शिरोबिंदूपासून पायावर दोन रेषा काढल्या. आकृतीत एकूण किती त्रिकोण? || In a triangle, two lines are drawn from the top vertex to the base. How many triangles are there in all?', opts: { A: '3', B: '5', C: '6', D: '4' },
  steps: [
    S('पायरी 1: लहान भाग || Step 1: Small parts', { svg: triCount, board: ['एकटे भाग: 1, 2, 3 → 3 त्रिकोण || single parts: 1, 2, 3 → 3 triangles'] }),
    S('पायरी 2: जोडून || Step 2: Joined', { board: ['दोन जोडून: 1+2, 2+3 → 2 || two together: 1+2, 2+3 → 2', 'तिन्ही जोडून: 1+2+3 → 1 || all three: 1+2+3 → 1', 'एकूण 3 + 2 + 1 = 6 || total 3 + 2 + 1 = 6'], again: 'पायावर 3 भाग आहेत. शेजारी शेजारी भाग जोडत जा: एकेक, दोन दोन, सगळे. 3 अधिक 2 अधिक 1. || There are 3 parts on the base. Join side by side: one at a time, two at a time, all. 3 plus 2 plus 1.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, 6. || So the right answer is C, 6.', trap: 'फक्त दिसणारे 3 लहान त्रिकोण मोजले तर चूक. || Counting only the 3 small ones is wrong.', tip: 'पायावर n भाग असतील तर त्रिकोण = 1 + 2 + ... + n. || With n parts on the base, triangles = 1 + 2 + ... + n.' }),
step('circlePair', 'आयतातील वर्तुळे || Circles in a rectangle', 'व्यास = 2 × त्रिज्या || Diameter = 2 × radius', { title: 'आयताची लांबी || Length of the rectangle',
  q: 'एका आयतात 2 सेमी त्रिज्येची 3 सारखी वर्तुळे एका रांगेत अगदी बसतात. आयताची लांबी किती? || Three equal circles of radius 2 cm fit exactly in a row inside a rectangle. What is its length?', opts: { A: '6 सेमी || 6 cm', B: '12 सेमी || 12 cm', C: '8 सेमी || 8 cm', D: '18 सेमी || 18 cm' },
  steps: [
    S('पायरी 1: एक वर्तुळ किती जागा घेते || Step 1: Space taken by one circle', { svg: circ3, board: ['व्यास = 2 × 2 = 4 सेमी || diameter = 2 × 2 = 4 cm'], again: 'त्रिज्या म्हणजे केंद्रापासून कडेपर्यंत, व्यास म्हणजे एका कडेपासून दुसऱ्या कडेपर्यंत, म्हणून दुप्पट. || The radius is from the centre to the edge; the diameter is edge to edge, so double.' }),
    S('पायरी 2: तीन वर्तुळे || Step 2: Three circles', { board: ['3 × 4 = 12 सेमी || 3 × 4 = 12 cm'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 12 सेमी. || So the right answer is B, 12 cm.', trap: 'त्रिज्या × 3 केले तर 6, पर्याय A. || Radius times 3 gives 6, option A.' }),
step('circle', 'त्रिज्या, व्यास, जीवा || Radius, diameter, chord', 'सर्वात मोठी जीवा = व्यास || The longest chord = the diameter', { title: 'सर्वात मोठी जीवा || The longest chord',
  q: 'एका वर्तुळाची त्रिज्या 8 सेमी आहे. त्या वर्तुळाच्या सर्वात मोठ्या जीवेची लांबी किती? || A circle has radius 8 cm. How long is its longest chord?', opts: { A: '8 सेमी || 8 cm', B: '16 सेमी || 16 cm', C: '4 सेमी || 4 cm', D: '24 सेमी || 24 cm' },
  steps: [
    S('पायरी 1: जीवा म्हणजे || Step 1: What a chord is', { board: ['जीवा: वर्तुळावरचे दोन बिंदू जोडणारी रेषा || chord: a line joining two points on the circle', 'केंद्रातून जाणारी जीवा = व्यास, सर्वात मोठी || the chord through the centre = diameter, the longest'], again: 'वर्तुळावर दोन बिंदू घेऊन रेषा काढा. ती केंद्राच्या जवळ आली की मोठी होते, केंद्रातून गेली की सर्वात मोठी. || Join two points on the circle. The closer the line comes to the centre, the longer it is; through the centre it is the longest.' }),
    S('पायरी 2: व्यास || Step 2: The diameter', { board: ['2 × 8 = 16 सेमी || 2 × 8 = 16 cm'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 16 सेमी. || So the right answer is B, 16 cm.' }),
step('polyLabel', 'नावे दिलेला चौकोन || A named quadrilateral', 'क्रमाने फिरा || Go round in order', { title: 'समोरची बाजू || The opposite side',
  q: 'चौकोन PQRS मध्ये बाजू PQ ची समोरची बाजू कोणती? || In quadrilateral PQRS, which side is opposite to PQ?', opts: { A: 'QR', B: 'PS', C: 'SR', D: 'PR' },
  steps: [
    S('पायरी 1: आकृती || Step 1: The figure', { svg: quad, board: ['बाजू: PQ, QR, RS, SP || sides: PQ, QR, RS, SP'], say: ['चौकोनाची नावे क्रमाने फिरत असतात: P, Q, R, S आणि परत P. || A quadrilateral is named going round in order: P, Q, R, S and back to P.'] }),
    S('पायरी 2: समोरची आणि लगतची || Step 2: Opposite and adjacent', { board: ['PQ ला लागून: QR आणि SP || next to PQ: QR and SP', 'PQ च्या समोर: SR || opposite PQ: SR', 'PR हा कर्ण, बाजू नाही || PR is a diagonal, not a side'], again: 'ज्या बाजूचा PQ शी एकही बिंदू सामाईक नाही, ती समोरची. SR मध्ये P पण नाही आणि Q पण नाही. || The side sharing no point with PQ is opposite. SR has neither P nor Q.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, SR. || So the right answer is C, SR.' }),
step('circlePos', 'बिंदू वर्तुळाच्या आत, वर, बाहेर || A point inside, on, or outside a circle', 'केंद्रापासूनचे अंतर आणि त्रिज्या तुलना || Compare the distance from the centre with the radius', { title: 'वर्तुळावरचा बिंदू || The point on the circle',
  q: 'वर्तुळाची त्रिज्या 6 सेमी. A केंद्रापासून 4 सेमी, B 6 सेमी, C 7 सेमी अंतरावर आहे. कोणता बिंदू वर्तुळावर आहे? || A circle has radius 6 cm. A is 4 cm, B is 6 cm and C is 7 cm from the centre. Which point is on the circle?', opts: { A: 'A', B: 'B', C: 'C', D: 'एकही नाही || none' },
  steps: [
    S('पायरी 1: नियम || Step 1: The rule', { svg: circPos, board: ['अंतर < त्रिज्या: आत || distance < radius: inside', 'अंतर = त्रिज्या: वर्तुळावर || distance = radius: on the circle', 'अंतर > त्रिज्या: बाहेर || distance > radius: outside'], again: 'वर्तुळ म्हणजे केंद्रापासून बरोबर त्रिज्येइतक्या अंतरावरचे सगळे बिंदू. म्हणून अंतर त्रिज्येइतके तोच बिंदू वर्तुळावर. || A circle is all points exactly one radius from the centre. So the point at exactly that distance is on the circle.' }),
    S('पायरी 2: तपासा || Step 2: Check', { board: ['A: 4 < 6, आत || A: 4 < 6, inside', 'B: 6 = 6, वर्तुळावर || B: 6 = 6, on the circle', 'C: 7 > 6, बाहेर || C: 7 > 6, outside'] }) ],
  answer: 'म्हणून बरोबर उत्तर B. || So the right answer is B.' }),
]);
