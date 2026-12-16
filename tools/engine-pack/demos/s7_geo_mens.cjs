const { step, saveBoth } = require('./lib.cjs');
const S = (h, x) => ({ h, ...x });
const W = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const T = (x, y, t, c = '#e8590c', s = 16) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" fill="${c}">${t}</text>`;
const G = 'fill="none" stroke="currentColor" stroke-width="2.5"';
const parallel = W(300, 180, `<g ${G}><line x1="10" y1="50" x2="290" y2="50"/><line x1="10" y1="130" x2="290" y2="130"/><line x1="90" y1="10" x2="210" y2="170"/></g>` + T(268, 44, 'l', 'currentColor') + T(268, 124, 'm', 'currentColor') + T(130, 44, '65°') + T(110, 150, 'a', '#1c7ed6'));
const triBis = W(260, 190, `<g ${G}><polygon points="130,15 20,170 240,170"/></g><g stroke="#1c7ed6" stroke-width="2" stroke-dasharray="6 4"><line x1="20" y1="170" x2="130" y2="118"/><line x1="240" y1="170" x2="130" y2="118"/></g>` + T(124, 12, 'P', 'currentColor') + T(4, 184, 'Q', 'currentColor') + T(242, 184, 'R', 'currentColor') + T(124, 110, 'O', '#1c7ed6') + T(104, 152, '125°'));
const hexPts = Array.from({ length: 6 }, (_, i) => [100 + 75 * Math.cos(i * Math.PI / 3), 90 + 75 * Math.sin(i * Math.PI / 3)].map(v => v.toFixed(1)).join(',')).join(' ');
const hex = W(200, 180, `<polygon points="${hexPts}" ${G}/><g stroke="#1c7ed6" stroke-width="2" stroke-dasharray="6 4"><line x1="175" y1="90" x2="62.5" y2="25"/><line x1="175" y1="90" x2="25" y2="90"/><line x1="175" y1="90" x2="62.5" y2="155"/></g>` + T(80, 60, '1', '#1c7ed6') + T(80, 85, '2', '#1c7ed6') + T(80, 118, '3', '#1c7ed6') + T(80, 145, '4', '#1c7ed6'));
const pyth = W(240, 190, `<g ${G}><polygon points="20,170 20,20 220,170"/></g><line x1="20" y1="170" x2="92" y2="74" stroke="#1c7ed6" stroke-width="2" stroke-dasharray="6 4"/><rect x="20" y="155" width="15" height="15" fill="none" stroke="currentColor"/>` + T(4, 18, 'P', 'currentColor') + T(4, 186, 'Q', 'currentColor') + T(222, 186, 'R', 'currentColor') + T(94, 70, 'M', '#1c7ed6') + T(0, 100, '6') + T(110, 188, '8'));
const cyc = W(220, 210, `<circle cx="110" cy="105" r="90" ${G}/><polygon points="30,64 160,30 190,146 60,180" fill="none" stroke="#1c7ed6" stroke-width="2.5"/>` + T(12, 62, 'A') + T(162, 26, 'B') + T(192, 162, 'C') + T(46, 200, 'D') + T(40, 84, '75°'));
const ctr = W(220, 210, `<circle cx="110" cy="110" r="90" ${G}/><g stroke="#1c7ed6" stroke-width="2.5" fill="none"><polyline points="30,150 110,110 190,150"/></g><g stroke="#e8590c" stroke-width="2.5" fill="none"><polyline points="30,150 110,20 190,150"/></g><circle cx="110" cy="110" r="4" fill="currentColor"/>` + T(14, 164, 'A', 'currentColor') + T(192, 164, 'B', 'currentColor') + T(104, 16, 'C') + T(96, 140, 'O 140°', '#1c7ed6', 14));
const road = W(260, 190, `<rect x="10" y="10" width="240" height="170" fill="#ffe8cc" stroke="currentColor" stroke-width="2"/><rect x="30" y="30" width="200" height="130" fill="#d3f9d8" stroke="currentColor" stroke-width="2"/>` + T(90, 100, '30 × 20', '#2b8a3e') + T(14, 26, '2 m', '#e8590c', 12));
const cut = W(260, 170, `<polygon points="10,10 190,10 190,40 250,40 250,160 10,160" fill="#d0ebff" stroke="currentColor" stroke-width="2.5"/><rect x="190" y="10" width="60" height="30" fill="none" stroke="#e8590c" stroke-width="2" stroke-dasharray="5 4"/>` + T(100, 100, '20 × 12', '#1c7ed6'));
const mid = W(200, 200, `<rect x="20" y="20" width="160" height="160" ${G}/><polygon points="100,20 180,100 100,180 20,100" fill="#ffe8cc" stroke="#e8590c" stroke-width="2.5"/><g stroke="#1c7ed6" stroke-width="1.5" stroke-dasharray="5 4"><line x1="100" y1="20" x2="100" y2="180"/><line x1="20" y1="100" x2="180" y2="100"/></g>`);
const rhombus = W(240, 160, `<polygon points="120,10 230,80 120,150 10,80" ${G}/><g stroke="#1c7ed6" stroke-width="2" stroke-dasharray="6 4"><line x1="10" y1="80" x2="230" y2="80"/><line x1="120" y1="10" x2="120" y2="150"/></g>` + T(150, 75, '12', '#1c7ed6') + T(124, 40, '5', '#1c7ed6') + T(170, 40, '13'));
const sqc = W(200, 200, `<circle cx="100" cy="100" r="85" fill="#ffe8cc" stroke="currentColor" stroke-width="2.5"/><polygon points="100,15 185,100 100,185 15,100" fill="#ffffff" fill-opacity="0.9" stroke="#1c7ed6" stroke-width="2.5"/><line x1="15" y1="100" x2="185" y2="100" stroke="#1c7ed6" stroke-width="1.5" stroke-dasharray="5 4"/>` + T(60, 95, '7', '#1c7ed6') + T(130, 95, '7', '#1c7ed6'));
const prism = W(220, 170, `<g ${G}><polygon points="20,60 50,40 100,40 130,60 100,80 50,80"/><polygon points="80,140 110,120 160,120 190,140 160,160 110,160"/>${[[20, 60, 80, 140], [50, 40, 110, 120], [100, 40, 160, 120], [130, 60, 190, 140], [100, 80, 160, 160], [50, 80, 110, 160]].map(([a, b, c, d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`).join('')}</g>`);
const bars = (() => { const d = [[30, 25], [35, 40], [20, 30]]; let s = `<line x1="30" y1="170" x2="290" y2="170" stroke="currentColor" stroke-width="2"/><line x1="30" y1="10" x2="30" y2="170" stroke="currentColor" stroke-width="2"/>`; [10, 20, 30, 40].forEach(v => { s += `<text x="4" y="${174 - v * 3.6}" font-size="12" fill="currentColor">${v}</text><line x1="30" y1="${170 - v * 3.6}" x2="290" y2="${170 - v * 3.6}" stroke="currentColor" stroke-opacity="0.15"/>`; }); d.forEach(([b, g], i) => { const x = 55 + i * 80; s += `<rect x="${x}" y="${170 - b * 3.6}" width="24" height="${b * 3.6}" fill="#1c7ed6"/><rect x="${x + 26}" y="${170 - g * 3.6}" width="24" height="${g * 3.6}" fill="#e8590c"/><text x="${x + 14}" y="188" font-size="13" fill="currentColor">${5 + i}</text>`; }); return W(300, 194, s); })();
const pieF = (() => { const sl = [[120, '#e8590c'], [90, '#1c7ed6'], [150, '#2b8a3e']]; let a0 = -90, s = ''; sl.forEach(([d, c]) => { const a1 = a0 + d, r = 80, p = a => [100 + r * Math.cos(a * Math.PI / 180), 100 + r * Math.sin(a * Math.PI / 180)].map(v => v.toFixed(1)); const [x0, y0] = p(a0), [x1, y1] = p(a1); s += `<path d="M100,100 L${x0},${y0} A80,80 0 ${d > 180 ? 1 : 0} 1 ${x1},${y1} Z" fill="${c}" stroke="#fff" stroke-width="2"/>`; const [tx, ty] = [100 + 45 * Math.cos((a0 + d / 2) * Math.PI / 180), 100 + 45 * Math.sin((a0 + d / 2) * Math.PI / 180)]; s += `<text x="${(tx - 16).toFixed(0)}" y="${(ty + 5).toFixed(0)}" font-size="14" font-weight="700" fill="#fff">${d}°</text>`; a0 = a1; }); return W(200, 200, s); })();
saveBoth([
step('m7angles', 'कोटिकोन, पूरककोन || Complementary and supplementary angles', 'कोटिकोन: बेरीज 90°; पूरककोन: बेरीज 180° || Complementary: sum 90°; supplementary: sum 180°', { title: 'कोन शोधा || Find the angle',
  q: 'एका कोनाच्या कोटिकोनाचा पूरककोन 150° आहे. तो कोन किती? || The supplement of the complement of an angle is 150°. Find the angle.', opts: { A: '30°', B: '60°', C: '120°', D: '90°' },
  steps: [
    S('पायरी 1: कोन x || Step 1: Call it x', { board: ['कोटिकोन = 90° − x || complement = 90° − x', 'त्याचा पूरककोन = 180° − (90° − x) = 90° + x || its supplement = 180° − (90° − x) = 90° + x'], again: 'आतून बाहेर उलगडा: आधी कोटिकोन, मग त्याचा पूरककोन. || Unwrap from inside: first the complement, then its supplement.' }),
    S('पायरी 2: समीकरण || Step 2: Equation', { board: ['90° + x = 150°', 'x = 60°'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 60°. || So the right answer is B, 60°.', tip: 'कोटिकोनाचा पूरककोन नेहमी 90° अधिक तो कोन. || The supplement of the complement is always 90° plus the angle.' }),
step('m7parallel', 'समांतर रेषा व छेदिका || Parallel lines and a transversal', 'एकाच बाजूचे आंतरकोन: बेरीज 180° || Interior angles on the same side add to 180°', { title: '∠a किती || Find ∠a',
  q: 'आकृतीत रेषा l ∥ रेषा m व एक छेदिका आहे. वरचा कोन 65° असेल तर ∠a किती? || In the figure l ∥ m with a transversal. The top angle is 65°. Find ∠a.', opts: { A: '65°', B: '115°', C: '125°', D: '25°' },
  steps: [
    S('पायरी 1: आकृती पाहा || Step 1: Look at the figure', { svg: parallel, again: '65° आणि ∠a दोन्ही दोन समांतर रेषांच्या मधे आणि छेदिकेच्या एकाच बाजूला आहेत. || 65° and ∠a both lie between the parallel lines on the same side of the transversal.' }),
    S('पायरी 2: आंतरकोन || Step 2: Interior angles', { board: ['65° + ∠a = 180°', '∠a = 115°'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 115°. || So the right answer is B, 115°.', tip: 'संगत कोन आणि व्युत्क्रम कोन समान; एकाच बाजूचे आंतरकोन पूरक. || Corresponding and alternate angles are equal; same-side interior angles add to 180°.' }),
step('m7triAngle', 'त्रिकोणाचे कोनदुभाजक || Angle bisectors of a triangle', '∠QOR = 90° + ∠P/2 || ∠QOR = 90° + ∠P/2', { title: '∠P किती || Find ∠P',
  q: '△PQR मध्ये ∠Q व ∠R चे दुभाजक O मध्ये छेदतात आणि ∠QOR = 125°. ∠P किती? || In △PQR the bisectors of ∠Q and ∠R meet at O and ∠QOR = 125°. Find ∠P.', opts: { A: '70°', B: '55°', C: '35°', D: '60°' },
  steps: [
    S('पायरी 1: लहान त्रिकोण || Step 1: The small triangle', { svg: triBis, board: ['△QOR: ∠Q/2 + ∠R/2 = 180° − 125° = 55°', '∠Q + ∠R = 110°'], again: 'दुभाजक कोनाचे दोन सारखे भाग करतो, म्हणून लहान त्रिकोणात अर्धे कोन येतात. || A bisector cuts an angle into two equal halves, so the small triangle has the half angles.' }),
    S('पायरी 2: मोठा त्रिकोण || Step 2: The big triangle', { board: ['∠P = 180° − 110° = 70°'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 70°. || So the right answer is A, 70°.', tip: 'थेट: ∠P = 2 × (125° − 90°) = 70°. || Directly: ∠P = 2 × (125° − 90°) = 70°.' }),
step('m7polygon', 'बहुभुजाकृतीचे कोन || Angles of a polygon', 'आंतरकोनांची बेरीज = (n − 2) × 180° || Sum of interior angles = (n − 2) × 180°', { title: 'नियमित षट्कोन || Regular hexagon',
  q: 'नियमित षट्कोनाचा प्रत्येक आंतरकोन किती? || What is each interior angle of a regular hexagon?', opts: { A: '108°', B: '120°', C: '135°', D: '720°' },
  steps: [
    S('पायरी 1: त्रिकोण पाडा || Step 1: Cut into triangles', { svg: hex, board: ['6 बाजू → 4 त्रिकोण || 6 sides → 4 triangles', '4 × 180° = 720°'], again: 'एका कोपऱ्यातून कर्ण काढले की 6 − 2 = 4 त्रिकोण बनतात. प्रत्येकात 180°. || Diagonals from one corner make 6 − 2 = 4 triangles, each with 180°.' }),
    S('पायरी 2: एक कोन || Step 2: One angle', { board: ['720° ÷ 6 = 120°'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 120°. || So the right answer is B, 120°.', trap: '720° ही सर्व कोनांची बेरीज आहे, एक कोन नाही. || 720° is the sum, not one angle.', tip: 'बाह्यकोनांची बेरीज नेहमी 360°, म्हणून एक बाह्यकोन 360° ÷ 6 = 60°, आंतरकोन 180° − 60°. || Exterior angles always add to 360°, so one is 60° and the interior is 180° − 60°.' }),
step('m7lineStmt', 'रेषा व त्रिकोण: विधाने || Lines and triangles: statements', 'प्रत्येक विधानासाठी आकृती काढून पाहा || Draw a quick figure for each statement', { title: 'अचूक विधान || The true statement',
  q: 'अचूक विधान कोणते? || Which statement is true?', opts: { A: 'रेषेबाहेरील बिंदूतून त्या रेषेला समांतर एकच रेषा काढता येते || through a point outside a line exactly one parallel can be drawn', B: 'त्रिकोणात दोन काटकोन असू शकतात || a triangle can have two right angles', C: 'त्रिकोणाच्या दोन बाजूंची बेरीज तिसरीपेक्षा लहान असते || two sides of a triangle add to less than the third', D: 'बाह्यकोन = तिन्ही आंतरकोनांची बेरीज || an exterior angle = all three interior angles' },
  steps: [
    S('पायरी 1: चुकीची विधाने || Step 1: The false ones', { board: ['B: 90° + 90° = 180°, तिसऱ्या कोनाला जागा नाही ✗ || B: 90° + 90° = 180°, no room for a third ✗', 'C: दोन बाजूंची बेरीज नेहमी मोठी ✗ || C: two sides always add to more ✗', 'D: बाह्यकोन = दूरच्या दोन आंतरकोनांची बेरीज ✗ || D: exterior angle = the two far interior angles ✗'], again: 'तीन काड्यांनी त्रिकोण करा. दोन काड्या मिळून तिसरीपेक्षा लहान असतील तर टोके जुळतच नाहीत. || Make a triangle with three sticks. If two together are shorter than the third, the ends never meet.' }),
    S('पायरी 2: उरलेले || Step 2: What is left', { board: ['A ✓'] }) ],
  answer: 'म्हणून बरोबर उत्तर A. || So the right answer is A.' }),
step('m7pyth', 'पायथागोरसचे प्रमेय || Pythagoras theorem', 'कर्ण² = बाजू² + बाजू² || Hypotenuse² = side² + side²', { title: 'लंबाची लांबी || Length of the perpendicular',
  q: '△PQR मध्ये ∠Q = 90°, PQ = 6 सेमी, QR = 8 सेमी आणि QM ⊥ PR. QM किती? || In △PQR, ∠Q = 90°, PQ = 6 cm, QR = 8 cm and QM ⊥ PR. Find QM.', opts: { A: '4.8 सेमी || 4.8 cm', B: '5 सेमी || 5 cm', C: '7 सेमी || 7 cm', D: '2.4 सेमी || 2.4 cm' },
  steps: [
    S('पायरी 1: कर्ण || Step 1: Hypotenuse', { svg: pyth, board: ['PR² = 6² + 8² = 36 + 64 = 100', 'PR = 10'] }),
    S('पायरी 2: क्षेत्रफळ दोन प्रकारे || Step 2: Area two ways', { board: ['1/2 × 6 × 8 = 1/2 × 10 × QM', 'QM = 48 ÷ 10 = 4.8'], again: 'एकाच त्रिकोणाचे क्षेत्रफळ: एकदा PQ आणि QR घेऊन, एकदा PR पाया आणि QM उंची घेऊन. दोन्ही सारखेच. || The same triangle\'s area once with PQ and QR, once with base PR and height QM. Both are equal.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 4.8 सेमी. || So the right answer is A, 4.8 cm.', tip: 'लंब = दोन बाजूंचा गुणाकार ÷ कर्ण. 3, 4, 5 आणि 5, 12, 13 या त्रिकुटांची आठवण ठेवा. || Perpendicular = product of the two sides ÷ hypotenuse. Remember the triples 3, 4, 5 and 5, 12, 13.' }),
step('m7quad', 'चौकोनांचे गुणधर्म || Properties of quadrilaterals', 'कर्णांचे तीन गुण पाहा: समान, दुभागतात, लंब || Check three things about the diagonals: equal, bisect, perpendicular', { title: 'कोणता चौकोन || Which quadrilateral',
  q: 'ज्या चौकोनाचे कर्ण समान असून एकमेकांना काटकोनात दुभागतात तो कोणता? || Which quadrilateral has equal diagonals that bisect each other at right angles?', opts: { A: 'समभुज चौकोन || rhombus', B: 'आयत || rectangle', C: 'चौरस || square', D: 'समलंब चौकोन || trapezium' },
  steps: [
    S('पायरी 1: तक्ता || Step 1: The table', { board: ['आयत: समान ✓, दुभागतात ✓, लंब ✗ || rectangle: equal ✓, bisect ✓, perpendicular ✗', 'समभुज: समान ✗, दुभागतात ✓, लंब ✓ || rhombus: equal ✗, bisect ✓, perpendicular ✓', 'चौरस: तिन्ही ✓ || square: all three ✓'], again: 'चौरस म्हणजे आयतही आणि समभुज चौकोनही, म्हणून दोघांचे गुण त्याच्याकडे असतात. || A square is both a rectangle and a rhombus, so it has the properties of both.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, चौरस. || So the right answer is C, square.', tip: 'समलंब चौकोन: संमुख बाजूंची एकच जोडी समांतर. || Trapezium: only one pair of opposite sides parallel.' }),
step('m7cyclic', 'चक्रीय चौकोन || Cyclic quadrilateral', 'संमुख कोनांची बेरीज 180° || Opposite angles add to 180°', { title: '∠C किती || Find ∠C',
  q: 'चौकोन ABCD हा चक्रीय चौकोन आहे. ∠A = 75° असेल तर ∠C किती? || ABCD is a cyclic quadrilateral with ∠A = 75°. Find ∠C.', opts: { A: '75°', B: '105°', C: '115°', D: '285°' },
  steps: [
    S('पायरी 1: आकृती || Step 1: Figure', { svg: cyc, again: 'चारही शिरोबिंदू वर्तुळावर, म्हणून तो चक्रीय. A आणि C समोरासमोर आहेत. || All four corners are on the circle, so it is cyclic. A and C face each other.' }),
    S('पायरी 2: संमुख कोन || Step 2: Opposite angles', { board: ['∠A + ∠C = 180°', '∠C = 180° − 75° = 105°'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 105°. || So the right answer is B, 105°.', tip: 'वर्तुळकंस: लघुकंस + विशालकंस = 360°. || Arcs: minor arc + major arc = 360°.' }),
step('m7inscribed', 'परिघी कोन व केंद्रीय कोन || Inscribed and central angles', 'परिघी कोन = केंद्रीय कोनाचा अर्धा || Inscribed angle = half the central angle', { title: '∠ACB किती || Find ∠ACB',
  q: 'वर्तुळाचे केंद्र O. कंस AB ने केंद्राशी केलेला कोन 140° आहे. त्याच कंसाने परिघावरील C बिंदूशी केलेला ∠ACB किती? || O is the centre. Arc AB makes 140° at the centre. What angle does it make at C on the circle?', opts: { A: '140°', B: '70°', C: '35°', D: '110°' },
  steps: [
    S('पायरी 1: आकृती || Step 1: Figure', { svg: ctr, again: 'एकाच कंसाने केंद्राशी केलेला कोन परिघावरील कोनाच्या दुप्पट असतो. || The angle a chord makes at the centre is double the angle it makes on the circle.' }),
    S('पायरी 2: अर्धा || Step 2: Half', { board: ['∠ACB = 140° ÷ 2 = 70°'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 70°. || So the right answer is B, 70°.', tip: 'एकाच कंसातील सर्व परिघी कोन समान. कोन वेगळा शोधायचा असेल तर कोणता कोन दुसऱ्या कंसावर उभा आहे ते पाहा. || All angles on the same arc are equal. To find the odd one, see which angle stands on a different arc.' }),
step('m7sqArea', 'आयत: क्षेत्रफळ व परिमिती || Rectangle: area and perimeter', 'परिमिती = 2(ल + रुं), क्षेत्रफळ = ल × रुं || Perimeter = 2(l + b), area = l × b', { title: 'क्षेत्रफळ काढा || Find the area',
  q: 'एका आयताची परिमिती 60 सेमी आणि लांबी 18 सेमी आहे. क्षेत्रफळ किती? || A rectangle has perimeter 60 cm and length 18 cm. Find its area.', opts: { A: '216 चौसेमी || 216 sq cm', B: '1080 चौसेमी || 1080 sq cm', C: '108 चौसेमी || 108 sq cm', D: '240 चौसेमी || 240 sq cm' },
  steps: [
    S('पायरी 1: रुंदी || Step 1: Breadth', { board: ['ल + रुं = 60 ÷ 2 = 30 || l + b = 60 ÷ 2 = 30', 'रुं = 30 − 18 = 12 || b = 30 − 18 = 12'], again: 'परिमितीत लांबी दोनदा आणि रुंदी दोनदा येते. म्हणून अर्धी परिमिती म्हणजे एक लांबी अधिक एक रुंदी. || The perimeter has the length twice and the breadth twice. Half of it is one length plus one breadth.' }),
    S('पायरी 2: क्षेत्रफळ || Step 2: Area', { board: ['18 × 12 = 216'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 216 चौसेमी. || So the right answer is A, 216 sq cm.' }),
step('m7road', 'बागेभोवती रस्ता || Path around a garden', 'रस्ता = बाहेरचा आयत − आतला आयत || Path = outer rectangle − inner rectangle', { title: 'रस्त्याचे क्षेत्रफळ || Area of the path',
  q: '30 मी × 20 मी बागेच्या बाहेरून 2 मी रुंद रस्ता आहे. रस्त्याचे क्षेत्रफळ किती? || A 2 m wide path runs outside a 30 m by 20 m garden. Find the area of the path.', opts: { A: '200 चौमी || 200 sq m', B: '216 चौमी || 216 sq m', C: '100 चौमी || 100 sq m', D: '196 चौमी || 196 sq m' },
  steps: [
    S('पायरी 1: बाहेरचा आयत || Step 1: Outer rectangle', { svg: road, board: ['30 + 2 + 2 = 34', '20 + 2 + 2 = 24', '34 × 24 = 816'], again: 'रस्ता दोन्ही बाजूंना आहे, म्हणून लांबीत आणि रुंदीत 2 दोनदा मिळवायचे. || The path is on both sides, so add 2 twice to the length and the breadth.' }),
    S('पायरी 2: वजा करा || Step 2: Subtract', { board: ['30 × 20 = 600', '816 − 600 = 216'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 216 चौमी. || So the right answer is B, 216 sq m.', trap: '2 एकदाच मिळवून 32 × 22 घेऊ नका. || Do not add 2 only once to get 32 × 22.' }),
step('m7perimCut', 'कोपरा कापल्यावर परिमिती || Perimeter after cutting a corner', 'कोपऱ्याचा तुकडा: आत गेलेल्या बाजू = काढलेल्या बाजू || Corner cut: the sides that go in = the sides taken out', { title: 'नवी परिमिती || New perimeter',
  q: '20 सेमी × 12 सेमी आयताच्या एका कोपऱ्यातून 3 सेमी × 4 सेमी तुकडा कापला. उरलेल्या आकृतीची परिमिती किती? || A 3 cm by 4 cm piece is cut from one corner of a 20 cm by 12 cm rectangle. What is the perimeter now?', opts: { A: '50 सेमी || 50 cm', B: '57 सेमी || 57 cm', C: '64 सेमी || 64 cm', D: '71 सेमी || 71 cm' },
  steps: [
    S('पायरी 1: आधी || Step 1: Before', { board: ['2 × (20 + 12) = 64'] }),
    S('पायरी 2: कापल्यावर || Step 2: After the cut', { svg: cut, board: ['गेले: 3 + 4, आले: 3 + 4 || lost: 3 + 4, gained: 3 + 4', 'परिमिती = 64 || perimeter = 64'], again: 'कोपरा आत दाबला तरी आडवी आणि उभी रेषा फक्त आत सरकते, लांबी तेवढीच राहते. क्षेत्रफळ मात्र कमी होते. || Pushing the corner in only moves the lines inward; their lengths stay the same. The area does go down.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, 64 सेमी. || So the right answer is C, 64 cm.', trap: 'तुकडा बाजूच्या मधून कापला तर मात्र परिमिती वाढते. || If the piece is cut from the middle of a side, the perimeter does go up.' }),
step('m7midSquare', 'मध्यबिंदू जोडून चौरस || Square from the midpoints', 'आतला चौरस = बाहेरच्याचा अर्धा || Inner square = half the outer', { title: 'बाहेरचा चौरस || The outer square',
  q: 'एका चौरसाच्या बाजूंचे मध्यबिंदू जोडून बनलेल्या चौरसाचे क्षेत्रफळ 72 चौसेमी आहे. मोठ्या चौरसाचे क्षेत्रफळ किती? || The square made by joining the midpoints of a square has area 72 sq cm. Find the area of the big square.', opts: { A: '144 चौसेमी || 144 sq cm', B: '36 चौसेमी || 36 sq cm', C: '288 चौसेमी || 288 sq cm', D: '72 चौसेमी || 72 sq cm' },
  steps: [
    S('पायरी 1: घडी घालून पाहा || Step 1: Fold and see', { svg: mid, board: ['8 लहान त्रिकोण, आत 4 || 8 small triangles, 4 inside'], again: 'मधल्या रेषा काढल्या की मोठा चौरस 8 सारख्या त्रिकोणांत जातो. आतल्या चौरसात त्यांपैकी 4. म्हणजे अर्धा. || With the middle lines the big square splits into 8 equal triangles. The inner square holds 4 of them, so half.' }),
    S('पायरी 2: दुप्पट || Step 2: Double', { board: ['72 × 2 = 144'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 144 चौसेमी. || So the right answer is A, 144 sq cm.' }),
step('m7eqTri', 'समभुज चौकोन || Rhombus', 'कर्ण एकमेकांना काटकोनात दुभागतात || The diagonals bisect at right angles', { title: 'परिमिती || Perimeter',
  q: 'समभुज चौकोनाचे कर्ण 10 सेमी व 24 सेमी आहेत. परिमिती किती? || A rhombus has diagonals 10 cm and 24 cm. Find its perimeter.', opts: { A: '52 सेमी || 52 cm', B: '34 सेमी || 34 cm', C: '68 सेमी || 68 cm', D: '48 सेमी || 48 cm' },
  steps: [
    S('पायरी 1: अर्धे कर्ण || Step 1: Half diagonals', { svg: rhombus, board: ['10 ÷ 2 = 5, 24 ÷ 2 = 12'], again: 'कर्ण मध्यावर काटकोनात मिळतात, म्हणून 4 काटकोन त्रिकोण तयार होतात. || The diagonals meet at the middle at right angles, making 4 right triangles.' }),
    S('पायरी 2: बाजू || Step 2: Side', { board: ['बाजू² = 5² + 12² = 169 || side² = 5² + 12² = 169', 'बाजू = 13 || side = 13', 'परिमिती = 4 × 13 = 52 || perimeter = 4 × 13 = 52'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 52 सेमी. || So the right answer is A, 52 cm.', tip: 'क्षेत्रफळ = कर्णांचा गुणाकार ÷ 2 = 120. समभुज त्रिकोणाचे क्षेत्रफळ = √3/4 × बाजू². || Area = product of diagonals ÷ 2 = 120. Equilateral triangle area = √3/4 × side².' }),
step('m7circle', 'वर्तुळ: परिघ व क्षेत्रफळ || Circle: circumference and area', 'परिघ = 2πr, क्षेत्रफळ = πr² || Circumference = 2πr, area = πr²', { title: 'तारेचे वर्तुळ || Circle from a wire',
  q: '44 सेमी लांबीची तार वाकवून वर्तुळ केले. त्याचे क्षेत्रफळ किती? (π = 22/7) || A 44 cm wire is bent into a circle. Find its area (π = 22/7).', opts: { A: '154 चौसेमी || 154 sq cm', B: '616 चौसेमी || 616 sq cm', C: '44 चौसेमी || 44 sq cm', D: '77 चौसेमी || 77 sq cm' },
  steps: [
    S('पायरी 1: त्रिज्या || Step 1: Radius', { board: ['2 × 22/7 × r = 44', 'r = 44 × 7 ÷ 44 = 7'], again: 'तारेची लांबी म्हणजे वर्तुळाचा परिघ, कारण तार कडेने फिरते. || The wire length is the circumference, as the wire goes round the edge.' }),
    S('पायरी 2: क्षेत्रफळ || Step 2: Area', { board: ['22/7 × 7 × 7 = 154'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 154 चौसेमी. || So the right answer is A, 154 sq cm.', tip: 'त्याच तारेचा चौरस: बाजू 11, क्षेत्रफळ 121. वर्तुळ नेहमी जास्त जागा घेते. || A square from the same wire: side 11, area 121. The circle always holds more.' }),
step('m7squareCircle', 'वर्तुळातील चौरस || Square inside a circle', 'चौरसाचा कर्ण = वर्तुळाचा व्यास || Square\'s diagonal = circle\'s diameter', { title: 'रेखांकित भाग || Shaded part',
  q: 'त्रिज्या 7 सेमी असलेल्या वर्तुळात चौरस असा आहे की त्याचे चारही शिरोबिंदू वर्तुळावर आहेत. वर्तुळाच्या चौरसाबाहेरील भागाचे क्षेत्रफळ किती? || A square has all four corners on a circle of radius 7 cm. Find the area of the circle outside the square.', opts: { A: '56 चौसेमी || 56 sq cm', B: '98 चौसेमी || 98 sq cm', C: '154 चौसेमी || 154 sq cm', D: '42 चौसेमी || 42 sq cm' },
  steps: [
    S('पायरी 1: चौरस || Step 1: The square', { svg: sqc, board: ['कर्ण = 14 || diagonal = 14', 'क्षेत्रफळ = 14 × 14 ÷ 2 = 98 || area = 14 × 14 ÷ 2 = 98'], again: 'चौरस हा समभुज चौकोनच, म्हणून क्षेत्रफळ = कर्णांचा गुणाकार ÷ 2. दोन्ही कर्ण 14. || A square is also a rhombus, so area = product of diagonals ÷ 2. Both diagonals are 14.' }),
    S('पायरी 2: वजा || Step 2: Subtract', { board: ['वर्तुळ = 154 || circle = 154', '154 − 98 = 56'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 56 चौसेमी. || So the right answer is A, 56 sq cm.' }),
step('m7solid', 'वितळवून नवे घन || Melting into new solids', 'घनफळ बदलत नाही || The volume stays the same', { title: 'किती घन || How many cubes',
  q: '10 सेमी × 8 सेमी × 6 सेमी इष्टिकाचिती वितळवून 2 सेमी बाजूचे किती घन बनतील? || A 10 cm by 8 cm by 6 cm cuboid is melted into cubes of side 2 cm. How many cubes?', opts: { A: '60', B: '240', C: '30', D: '48' },
  steps: [
    S('पायरी 1: दोन्ही घनफळे || Step 1: Both volumes', { board: ['10 × 8 × 6 = 480', '2 × 2 × 2 = 8'], again: 'वितळवल्यावर धातू तेवढाच राहतो, फक्त आकार बदलतो. म्हणून घनफळ भागायचे. || Melting keeps the same metal; only the shape changes. So divide the volumes.' }),
    S('पायरी 2: भागा || Step 2: Divide', { board: ['480 ÷ 8 = 60'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 60. || So the right answer is A, 60.', tip: 'वृत्तचिती = πr²h, शंकू = 1/3 πr²h, गोल = 4/3 πr³. || Cylinder = πr²h, cone = 1/3 πr²h, sphere = 4/3 πr³.' }),
step('m7soil', 'खड्ड्यातील माती पसरणे || Spreading the earth from a pit', 'खड्ड्याचे घनफळ = पसरलेल्या थराचे घनफळ || Pit volume = spread layer volume', { title: 'थराची जाडी || Thickness of the layer',
  q: '10 मी × 8 मी × 3 मी खड्ड्यातील माती 40 मी × 30 मी शेतावर सारखी पसरली. थर किती जाड होईल? || Earth from a 10 m by 8 m by 3 m pit is spread evenly over a 40 m by 30 m field. How thick is the layer?', opts: { A: '20 सेमी || 20 cm', B: '2 सेमी || 2 cm', C: '25 सेमी || 25 cm', D: '0.2 सेमी || 0.2 cm' },
  steps: [
    S('पायरी 1: मातीचे घनफळ || Step 1: Volume of earth', { board: ['10 × 8 × 3 = 240 घनमी || 10 × 8 × 3 = 240 cubic m'] }),
    S('पायरी 2: जाडी || Step 2: Thickness', { board: ['40 × 30 × h = 240', 'h = 240 ÷ 1200 = 0.2 मी = 20 सेमी || h = 240 ÷ 1200 = 0.2 m = 20 cm'], again: 'माती तेवढीच; फक्त खोल खड्ड्याऐवजी पातळ आणि रुंद थर झाला. || The earth is the same; it just became a thin wide layer instead of a deep pit.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 20 सेमी. || So the right answer is A, 20 cm.', trap: '0.2 हे मीटरमध्ये आहे; सेमीत 20. || 0.2 is in metres; in cm it is 20.' }),
step('m7tank', 'टाकी भरणे || Filling a tank', '1 घनमीटर = 1000 लीटर || 1 cubic metre = 1000 litres', { title: 'किती वेळ || How long',
  q: '2 मी × 1.5 मी × 1 मी टाकीत दर मिनिटाला 50 लीटर पाणी पडते. टाकी भरायला किती वेळ? || Water flows at 50 litres a minute into a 2 m by 1.5 m by 1 m tank. How long to fill it?', opts: { A: '1 तास || 1 hour', B: '60 तास || 60 hours', C: '6 तास || 6 hours', D: '30 मिनिटे || 30 minutes' },
  steps: [
    S('पायरी 1: घनफळ लीटरमध्ये || Step 1: Volume in litres', { board: ['2 × 1.5 × 1 = 3 घनमी || 2 × 1.5 × 1 = 3 cubic m', '3 × 1000 = 3000 लीटर || 3 × 1000 = 3000 litres'], again: '1 मीटर बाजूच्या घनात 10 सेमीचे 1000 छोटे घन बसतात, आणि प्रत्येक छोटा घन म्हणजे 1 लीटर. || A 1 m cube holds 1000 small 10 cm cubes, and each small cube is 1 litre.' }),
    S('पायरी 2: वेळ || Step 2: Time', { board: ['3000 ÷ 50 = 60 मिनिटे = 1 तास || 3000 ÷ 50 = 60 minutes = 1 hour'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 1 तास. || So the right answer is A, 1 hour.' }),
step('m7euler', 'पृष्ठे, शिरोबिंदू, कडा || Faces, vertices, edges', 'पृष्ठे + शिरोबिंदू − कडा = 2 || Faces + vertices − edges = 2', { title: 'षट्कोनी प्रिझम || Hexagonal prism',
  q: 'षट्कोनी प्रिझमला 8 पृष्ठे व 12 शिरोबिंदू आहेत. कडा किती? || A hexagonal prism has 8 faces and 12 vertices. How many edges?', opts: { A: '18', B: '20', C: '16', D: '12' },
  steps: [
    S('पायरी 1: आकृती मोजा || Step 1: Count on the figure', { svg: prism, board: ['वर 6, खाली 6, उभ्या 6 || 6 on top, 6 below, 6 standing'], again: 'वरच्या षट्कोनाच्या 6 कडा, खालच्याच्या 6, आणि त्यांना जोडणाऱ्या 6. || The top hexagon has 6 edges, the bottom 6, and 6 join them.' }),
    S('पायरी 2: सूत्राने तपासा || Step 2: Check by the formula', { board: ['8 + 12 − E = 2', 'E = 18'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 18. || So the right answer is A, 18.', tip: 'n बाजूंचा प्रिझम: पृष्ठे n + 2, शिरोबिंदू 2n, कडा 3n. || A prism on n sides: n + 2 faces, 2n vertices, 3n edges.' }),
step('m7graph', 'जोड स्तंभालेख || Double bar graph', 'प्रत्येक जोडीतील रंग ओळखा, मग वाचा || Know which colour is which, then read', { title: 'एकूण मुली || Total girls',
  q: 'जोड स्तंभालेखात इयत्ता 5, 6, 7 मधील मुलगे (निळा) व मुली (केशरी) दाखवल्या आहेत. तिन्ही इयत्तांतील एकूण मुली किती? || The double bar graph shows boys (blue) and girls (orange) in classes 5, 6, 7. How many girls in all three?', opts: { A: '85', B: '95', C: '180', D: '90' },
  steps: [
    S('पायरी 1: केशरी स्तंभ वाचा || Step 1: Read the orange bars', { svg: bars, board: ['25 + 40 + 30 = 95'], again: 'स्तंभाचे टोक डावीकडच्या मापाशी आडवे जुळवून वाचा. || Read each bar top straight across to the scale on the left.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 95. || So the right answer is B, 95.', trap: '180 म्हणजे मुलगे आणि मुली मिळून. || 180 is boys and girls together.' }),
step('m7pie', 'वृत्तालेख || Pie chart', 'भाग = एकूण × कोन ÷ 360° || Part = total × angle ÷ 360°', { title: 'आंब्याची झाडे || Mango trees',
  q: 'एका बागेत 600 फळझाडे आहेत. वृत्तालेखात आंब्याचा भाग 120° आहे. आंब्याची झाडे किती? || A garden has 600 fruit trees. In the pie chart mango has 120°. How many mango trees?', opts: { A: '120', B: '200', C: '300', D: '240' },
  steps: [
    S('पायरी 1: पूर्ण वर्तुळ || Step 1: The whole circle', { svg: pieF, board: ['360° = 600 झाडे || 360° = 600 trees'] }),
    S('पायरी 2: 120° || Step 2: 120°', { board: ['120 ÷ 360 = 1/3', '600 × 1/3 = 200'], again: '120 अंश म्हणजे वर्तुळाचा तिसरा भाग. म्हणून झाडांचाही तिसरा भाग. || 120 degrees is a third of the circle, so a third of the trees.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 200. || So the right answer is B, 200.', tip: 'उलटा प्रश्न: झाडे दिली असतील तर कोन = झाडे ÷ एकूण × 360°. || The reverse: from trees to angle, angle = trees ÷ total × 360°.' }),
]);
