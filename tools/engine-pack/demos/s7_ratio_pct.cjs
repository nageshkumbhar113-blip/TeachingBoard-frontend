const { step, saveBoth, bar, clockFace } = require('./lib.cjs');
const S = (h, x) => ({ h, ...x });
const W = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const parts = (a, b, la, lb) => W(332, 60, Array.from({ length: a + b }, (_, i) => `<rect x="${2 + i * 300 / (a + b)}" y="4" width="${300 / (a + b) - 2}" height="34" fill="${i < a ? '#1c7ed6' : '#e8590c'}" opacity="0.85"/>`).join('') + `<text x="4" y="56" font-size="14" fill="#1c7ed6">${la}</text><text x="${4 + a * 300 / (a + b)}" y="56" font-size="14" fill="#e8590c">${lb}</text>`);
const train = W(330, 90, '<rect x="10" y="20" width="120" height="30" rx="6" fill="#1c7ed6"/><circle cx="35" cy="54" r="6" fill="currentColor"/><circle cx="105" cy="54" r="6" fill="currentColor"/><rect x="130" y="58" width="190" height="10" fill="#e8590c"/><line x1="10" y1="80" x2="320" y2="80" stroke="currentColor" stroke-width="2"/><text x="40" y="14" font-size="13" fill="currentColor">300 m</text><text x="200" y="52" font-size="13" fill="#e8590c">200 m</text>');
saveBoth([
step('m7ageRatio', 'वयांचे गुणोत्तर || Ratio of ages', 'बेरीज ÷ गुणोत्तराच्या भागांची बेरीज = एक भाग || Sum ÷ total parts = one part', { title: 'ब चे वय || B\'s age',
  q: 'अ आणि ब यांच्या आजच्या वयांची बेरीज 55 वर्षे व गुणोत्तर 4:7 आहे. 3 वर्षांनी ब चे वय किती? || The ages of A and B add to 55 years in the ratio 4:7. What will B\'s age be after 3 years?', opts: { A: '35', B: '38', C: '23', D: '41' },
  steps: [
    S('पायरी 1: भाग || Step 1: Parts', { svg: parts(4, 7, 'अ 4', 'ब 7') + ' || ' + parts(4, 7, 'A 4', 'B 7'), board: ['4 + 7 = 11 भाग || 4 + 7 = 11 parts', '55 ÷ 11 = 5 वर्षे एक भाग || 55 ÷ 11 = 5 years a part'] }),
    S('पायरी 2: आजचे वय || Step 2: Age today', { board: ['ब = 7 × 5 = 35 || B = 7 × 5 = 35'] }),
    S('पायरी 3: 3 वर्षांनी || Step 3: After 3 years', { board: ['35 + 3 = 38'], again: 'प्रश्न आजचे वय नाही, 3 वर्षांनंतरचे विचारतो. म्हणून 3 मिळवा. || The question asks for the age after 3 years, not today, so add 3.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 38. || So the right answer is B, 38.', trap: '35 हे आजचे वय, तो सापळा पर्याय आहे. || 35 is the age today; it is the trap option.' }),
step('m7ratioPct', 'गुणोत्तरावरून शेकडा || Percent from a ratio', 'x ही y च्या किती टक्के = x/y × 100 || x as a percent of y = x/y × 100', { title: 'x ही y च्या किती टक्के || x is what percent of y',
  q: 'x : y = 7 : 4 असेल तर x ही y च्या किती टक्के? || If x : y = 7 : 4, x is what percent of y?', opts: { A: '57%', B: '75%', C: '175%', D: '70%' },
  steps: [
    S('पायरी 1: y ला 100 मानू || Step 1: Take y as 100', { board: ['4 → 100', '7 → 7 × 25 = 175'], again: '4 चे 100 करायला 25 ने गुणले, म्हणून 7 लाही 25 ने गुणायचे. || To make 4 into 100 we multiply by 25, so 7 is multiplied by 25 too.' }),
    S('पायरी 2: टक्के || Step 2: Percent', { board: ['7/4 × 100 = 175%'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, 175%. || So the right answer is C, 175%.', trap: 'x मोठी आहे, म्हणून उत्तर 100 पेक्षा जास्त. 57% म्हणजे y ही x च्या किती टक्के. || x is bigger, so the answer is above 100. 57% is y as a percent of x.' }),
step('m7share', 'भागीदारी || Partnership', 'नफा = रक्कम × महिने यांच्या प्रमाणात || Profit in the ratio of money × months', { title: 'नफ्याची वाटणी || Sharing the profit',
  q: 'अमितने 40,000 रुपये 12 महिने आणि सुमितने 60,000 रुपये 6 महिने गुंतवले. वर्षाअखेर नफा 14,000 रुपये. सुमितचा वाटा किती? || Amit put in 40,000 rupees for 12 months and Sumit 60,000 rupees for 6 months. The profit at year end is 14,000 rupees. What is Sumit\'s share?', opts: { A: '8000', B: '6000', C: '7000', D: '9000' },
  steps: [
    S('पायरी 1: रक्कम × महिने || Step 1: Money × months', { board: ['अमित: 40 × 12 = 480 || Amit: 40 × 12 = 480', 'सुमित: 60 × 6 = 360 || Sumit: 60 × 6 = 360', '480 : 360 = 4 : 3'], again: 'जास्त पैसे किंवा जास्त काळ, दोन्हींमुळे वाटा वाढतो. म्हणून दोन्हींचा गुणाकार. शून्ये दोघांत सारखी, ती गाळली. || More money or more time both raise the share, so multiply them. The zeros are the same for both, so drop them.' }),
    S('पायरी 2: वाटणी || Step 2: Share', { svg: parts(4, 3, 'अमित 4', 'सुमित 3') + ' || ' + parts(4, 3, 'Amit 4', 'Sumit 3'), board: ['14,000 ÷ 7 = 2000', 'सुमित = 3 × 2000 = 6000 || Sumit = 3 × 2000 = 6000'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 6000. || So the right answer is B, 6000.', trap: 'फक्त रकमेचे 40 : 60 घेतले तर उत्तर चुकते, महिने विसरू नका. || Taking only 40 : 60 is wrong; do not forget the months.' }),
step('m7coins', 'नाणी व नोटा || Coins and notes', 'एक संच = प्रत्येक नाण्याचे एक || One set = one of each coin', { title: '5 रुपयांची नाणी || The 5 rupee coins',
  q: 'एका डब्यात 1, 2 व 5 रुपयांची सारख्या संख्येने नाणी आहेत. एकूण किंमत 240 रुपये. 5 रुपयांच्या नाण्यांची एकूण किंमत किती? || A box has equal numbers of 1, 2 and 5 rupee coins worth 240 rupees in all. What are the 5 rupee coins worth?', opts: { A: '30', B: '150', C: '60', D: '90' },
  steps: [
    S('पायरी 1: एक संच || Step 1: One set', { board: ['1 + 2 + 5 = 8 रुपये || 1 + 2 + 5 = 8 rupees', '240 ÷ 8 = 30 संच || 240 ÷ 8 = 30 sets'], again: 'प्रत्येक प्रकारचे एक नाणे घेतले की 8 रुपये. असे 30 संच, म्हणजे प्रत्येक प्रकारची 30 नाणी. || One coin of each kind makes 8 rupees. There are 30 such sets, so 30 coins of each kind.' }),
    S('पायरी 2: 5 ची नाणी || Step 2: The fives', { board: ['30 × 5 = 150'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 150. || So the right answer is B, 150.', trap: '30 ही नाण्यांची संख्या आहे, किंमत नाही. || 30 is the number of coins, not their value.' }),
step('m7birds', 'अपूर्णांक भाग व उरलेले || Fraction and the rest', 'उरलेला अपूर्णांक = दिलेली संख्या || The remaining fraction = the given number', { title: 'मुली किती || How many girls',
  q: 'एका वर्गात 3/7 मुली आहेत आणि 24 मुलगे आहेत. मुली किती? || In a class 3/7 are girls and there are 24 boys. How many girls?', opts: { A: '18', B: '24', C: '42', D: '14' },
  steps: [
    S('पायरी 1: मुलगे कोणता भाग || Step 1: The boys\' part', { svg: bar(7, 3), board: ['मुलगे = 1 − 3/7 = 4/7 || boys = 1 − 3/7 = 4/7'], again: 'पट्टीचे 7 भाग. रंगवलेले 3 मुली, कोरे 4 मुलगे. || The strip has 7 parts. 3 shaded are girls, 4 blank are boys.' }),
    S('पायरी 2: एक भाग || Step 2: One part', { board: ['4 भाग = 24, 1 भाग = 6 || 4 parts = 24, 1 part = 6', 'मुली = 3 × 6 = 18 || girls = 3 × 6 = 18'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 18. || So the right answer is A, 18.', trap: '24 चे 3/7 घेऊ नका. 24 हे मुलगे आहेत, पूर्ण वर्ग नाही. || Do not take 3/7 of 24. 24 is the boys, not the whole class.' }),
step('m7lossTimes', 'तोटा = नफ्याच्या k पट || Loss = k times the profit', 'खरेदी किंमत x धरा || Let the cost price be x', { title: 'खरेदी किंमत || Cost price',
  q: 'एक वस्तू 60 रुपयांना विकल्यावर होणारा तोटा, ती 100 रुपयांना विकल्यावर होणाऱ्या नफ्याच्या तिप्पट आहे. खरेदी किंमत किती? || The loss on selling an item for 60 rupees is three times the profit on selling it for 100 rupees. What is the cost price?', opts: { A: '80', B: '90', C: '85', D: '95' },
  steps: [
    S('पायरी 1: समीकरण || Step 1: The equation', { board: ['तोटा = x − 60 || loss = x − 60', 'नफा = 100 − x || profit = 100 − x', 'x − 60 = 3(100 − x)'] }),
    S('पायरी 2: सोडवा || Step 2: Solve', { board: ['x − 60 = 300 − 3x', '4x = 360, x = 90'] }),
    S('पायरी 3: तपासा || Step 3: Check', { board: ['तोटा 30, नफा 10, 30 = 3 × 10 ✓ || loss 30, profit 10, 30 = 3 × 10 ✓'], again: 'उत्तर मिळाले की तोटा आणि नफा पुन्हा काढून अट पाळली का ते पाहा. || Once you have the answer, find the loss and profit again and check the condition.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 90. || So the right answer is B, 90.', tip: 'k पट असेल तर थेट: (k × मोठी + लहान) ÷ (k + 1) = (300 + 60) ÷ 4. || For k times, directly: (k × higher + lower) ÷ (k + 1) = (300 + 60) ÷ 4.' }),
step('m7pctEq', 'शेकडेवारीचे समीकरण || Percent equation', 'टक्के म्हणजे शंभरातील भाग || Percent means out of a hundred', { title: 'x काढा || Find x',
  q: 'x चे 20% = 5000 चे 8% असेल तर x = किती? || If 20% of x = 8% of 5000, find x.', opts: { A: '2000', B: '200', C: '4000', D: '1000' },
  steps: [
    S('पायरी 1: उजवी बाजू || Step 1: Right side', { board: ['5000 चे 8% = 400 || 8% of 5000 = 400'] }),
    S('पायरी 2: x || Step 2: x', { board: ['x चे 20% = 400 || 20% of x = 400', 'x = 400 × 5 = 2000'], again: '20 टक्के म्हणजे पाचवा भाग. पाचवा भाग 400 तर पूर्ण 5 पट. || 20 percent is one fifth. If a fifth is 400, the whole is 5 times.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 2000. || So the right answer is A, 2000.' }),
step('m7priceSale', 'किंमत वाढ व खप घट || Price up, sales down', 'नवे उत्पन्न = किंमत गुणक × खप गुणक || New income = price factor × sales factor', { title: 'उत्पन्नात बदल || Change in income',
  q: 'एका वस्तूची किंमत 25% वाढली आणि खप 20% कमी झाला. उत्पन्नात काय बदल झाला? || The price of an item rose 25% and its sales fell 20%. What happened to the income?', opts: { A: '5% वाढ || 5% up', B: '5% घट || 5% down', C: 'बदल नाही || no change', D: '45% वाढ || 45% up' },
  steps: [
    S('पायरी 1: 100 ने सुरू करा || Step 1: Start with 100', { board: ['किंमत 10, खप 10, उत्पन्न 100 || price 10, sales 10, income 100'] }),
    S('पायरी 2: नवे || Step 2: New', { board: ['किंमत 12.5, खप 8 || price 12.5, sales 8', '12.5 × 8 = 100'], again: 'उत्पन्न म्हणजे किंमत गुणिले खप. टक्के मिळवायचे-वजा करायचे नसतात, गुणायचे असतात. || Income is price times sales. Percents are multiplied, not added and subtracted.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, बदल नाही. || So the right answer is C, no change.', trap: '25 − 20 = 5% वाढ हे चूक. || 25 − 20 = 5% up is wrong.', tip: 'सूत्र: a + b + ab/100 = 25 − 20 − 5 = 0. || Formula: a + b + ab/100 = 25 − 20 − 5 = 0.' }),
step('m7votes', 'निवडणूक: मतांची शेकडेवारी || Election: percent of votes', 'फरकाचे टक्के = फरकाची मते || The percent gap = the vote gap', { title: 'एकूण मते || Total votes',
  q: 'दोन उमेदवारांच्या निवडणुकीत विजेत्याला 62% मते मिळाली आणि तो 7200 मतांनी जिंकला. एकूण मते किती? || In a two-person election the winner got 62% of the votes and won by 7200 votes. How many votes in all?', opts: { A: '30,000', B: '24,000', C: '36,000', D: '72,000' },
  steps: [
    S('पायरी 1: दोघांचे टक्के || Step 1: Both percents', { board: ['पराभूत = 100 − 62 = 38% || loser = 100 − 62 = 38%', 'फरक = 62 − 38 = 24% || gap = 62 − 38 = 24%'] }),
    S('पायरी 2: एकूण || Step 2: Total', { board: ['24% = 7200', '1% = 300', '100% = 30,000'], again: 'जिंकण्याचे अंतर म्हणजे दोघांच्या मतांतील फरक. तोच 24 टक्के आहे. || The winning margin is the gap between the two, and that gap is 24 percent.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 30,000. || So the right answer is A, 30,000.' }),
step('m7mix', 'मिश्रण || Mixtures', 'आधी प्रत्यक्ष प्रमाण काढा, मग एकूणाशी टक्के || Find the actual amounts, then percent of the total', { title: 'मलईचे प्रमाण || Cream in the mix',
  q: '40 लीटर दुधात 10% मलई आणि 60 लीटर दुधात 15% मलई आहे. दोन्ही एकत्र केल्यास मलई किती टक्के? || 40 litres of milk have 10% cream and 60 litres have 15%. Mixed together, what percent is cream?', opts: { A: '12.5%', B: '13%', C: '25%', D: '12%' },
  steps: [
    S('पायरी 1: प्रत्यक्ष मलई || Step 1: Actual cream', { board: ['40 चे 10% = 4 लीटर || 10% of 40 = 4 litres', '60 चे 15% = 9 लीटर || 15% of 60 = 9 litres'] }),
    S('पायरी 2: एकूणात || Step 2: In the total', { board: ['13 लीटर मलई, 100 लीटर दूध || 13 litres cream in 100 litres', '13%'], again: 'दूध जास्त असलेल्या भागाचा प्रभाव जास्त. म्हणून सरळ सरासरी 12.5 नाही. || The bigger quantity pulls more, so it is not the plain average 12.5.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 13%. || So the right answer is B, 13%.', trap: '10 + 15 = 25 किंवा सरासरी 12.5 घेऊ नका. || Do not take 10 + 15 = 25 or the plain average 12.5.' }),
step('m7profit', 'नफा-तोटा: सारखी विक्री किंमत || Profit and loss: same selling price', 'सारख्या टक्क्याने नफा व तोटा → नेहमी तोटा (r²/100)% || Equal percent gain and loss → always a loss of r²/100 percent', { title: 'एकूण व्यवहार || The whole deal',
  q: 'दोन वस्तू प्रत्येकी 2000 रुपयांना विकल्या. एकीवर 20% नफा, दुसरीवर 20% तोटा. एकूण काय झाले? || Two items were sold for 2000 rupees each, one at 20% profit and one at 20% loss. What is the overall result?', opts: { A: 'नफा-तोटा नाही || no profit no loss', B: '4% तोटा || 4% loss', C: '4% नफा || 4% profit', D: '2% तोटा || 2% loss' },
  steps: [
    S('पायरी 1: खरेदी किमती || Step 1: Cost prices', { board: ['2000 ÷ 1.2 = 1666.67', '2000 ÷ 0.8 = 2500', 'एकूण खरेदी 4166.67, विक्री 4000 || total cost 4166.67, sale 4000'], again: 'तोट्याच्या वस्तूची खरेदी किंमत जास्त होती, म्हणून तिचा 20 टक्के मोठा. नफ्याचा 20 टक्के लहान रकमेवर. || The loss item cost more, so its 20 percent is bigger than the 20 percent profit on a smaller cost.' }),
    S('पायरी 2: छोटा नियम || Step 2: The short rule', { board: ['तोटा = 20 × 20 ÷ 100 = 4% || loss = 20 × 20 ÷ 100 = 4%'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 4% तोटा. || So the right answer is B, a 4% loss.', trap: '20 − 20 = 0 म्हणून नफा-तोटा नाही, हा सापळा. || No profit no loss because 20 − 20 = 0 is the trap.' }),
step('m7disc', 'सूट || Discount', 'दिलेली किंमत = छापील किंमतीचे (100 − सूट)% || Price paid = (100 − discount)% of the marked price', { title: 'छापील किंमत || Marked price',
  q: '20% सूट मिळाल्यावर एक सायकल 2400 रुपयांना मिळाली. छापील किंमत किती? || After a 20% discount a cycle cost 2400 rupees. What was the marked price?', opts: { A: '2880', B: '3000', C: '2000', D: '3200' },
  steps: [
    S('पायरी 1: किती टक्के दिले || Step 1: What percent was paid', { board: ['100 − 20 = 80%'] }),
    S('पायरी 2: पूर्ण किंमत || Step 2: Full price', { board: ['80% = 2400', '10% = 300', '100% = 3000'], again: 'सूट छापील किंमतीवर असते, दिलेल्या किंमतीवर नव्हे. म्हणून 2400 चे 20% मिळवू नका. || The discount is on the marked price, not the price paid. So do not add 20% of 2400.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 3000. || So the right answer is B, 3000.', trap: '2400 + 480 = 2880 हा सापळा. || 2400 + 480 = 2880 is the trap.' }),
step('m7comm', 'दलाली || Commission', 'दलाली = किंमतीचे दर टक्के || Commission = rate percent of the price', { title: 'घराची किंमत || Price of the house',
  q: 'एका दलालाला 3% दराने 4500 रुपये दलाली मिळाली. व्यवहाराची किंमत किती? || An agent got 4500 rupees as commission at 3%. What was the value of the deal?', opts: { A: '1,35,000', B: '15,000', C: '1,50,000', D: '4,50,000' },
  steps: [
    S('पायरी 1: 1% किती || Step 1: What is 1%', { board: ['3% = 4500', '1% = 1500'] }),
    S('पायरी 2: 100% || Step 2: 100%', { board: ['1500 × 100 = 1,50,000'], again: 'दर टक्के म्हणजे प्रत्येक 100 रुपयांवर 3 रुपये. 4500 रुपये मिळाले म्हणजे 1500 वेळा 100 रुपये. || The rate means 3 rupees on every 100. Getting 4500 means 1500 lots of 100 rupees.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, 1,50,000. || So the right answer is C, 1,50,000.' }),
step('m7si', 'सरळव्याज || Simple interest', 'व्याज = मुद्दल × दर × वर्षे ÷ 100 || Interest = principal × rate × years ÷ 100', { title: 'रास किती || The amount',
  q: '15,000 रुपये द.सा.द.शे. 8 दराने 3 वर्षांसाठी ठेवले. 3 वर्षांनी एकूण रास किती? || 15,000 rupees are kept at 8 percent a year for 3 years. What is the amount after 3 years?', opts: { A: '3600', B: '18,600', C: '16,200', D: '19,200' },
  steps: [
    S('पायरी 1: एका वर्षाचे व्याज || Step 1: One year\'s interest', { board: ['15,000 चे 8% = 1200 || 8% of 15,000 = 1200'] }),
    S('पायरी 2: 3 वर्षे || Step 2: 3 years', { board: ['1200 × 3 = 3600'], again: 'सरळव्याजात दरवर्षी व्याज तेवढेच, कारण ते नेहमी मूळ मुद्दलावर लागते. || In simple interest each year\'s interest is the same, as it is always on the first principal.' }),
    S('पायरी 3: रास || Step 3: Amount', { board: ['रास = 15,000 + 3600 = 18,600 || amount = 15,000 + 3600 = 18,600'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 18,600. || So the right answer is B, 18,600.', trap: '3600 हे व्याज आहे, रास नाही. || 3600 is the interest, not the amount.' }),
step('m7ci', 'चक्रवाढव्याज || Compound interest', 'दुसऱ्या वर्षी व्याजावरही व्याज || In year two, interest on interest too', { title: 'चक्रवाढ व सरळ व्याजातील फरक || CI minus SI',
  q: 'द.सा.द.शे. 10 दराने 10,000 रुपयांचे 2 वर्षांचे चक्रवाढव्याज व सरळव्याज यांतील फरक किती? || At 10 percent a year, what is the difference between compound and simple interest on 10,000 rupees for 2 years?', opts: { A: '100', B: '200', C: '2100', D: '2000' },
  steps: [
    S('पायरी 1: वर्षानुसार || Step 1: Year by year', { board: ['वर्ष 1: 10,000 चे 10% = 1000 || year 1: 10% of 10,000 = 1000', 'वर्ष 2: 11,000 चे 10% = 1100 || year 2: 10% of 11,000 = 1100', 'चक्रवाढ = 2100, सरळ = 2000 || compound = 2100, simple = 2000'] }),
    S('पायरी 2: फरक || Step 2: Difference', { board: ['2100 − 2000 = 100'], again: 'फरक फक्त पहिल्या वर्षाच्या 1000 व्याजावरील 10 टक्के, म्हणजे 100. || The gap is just 10 percent on the first year\'s 1000 interest, that is 100.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 100. || So the right answer is A, 100.', tip: '2 वर्षांचा फरक = मुद्दल × (दर/100)² = 10,000 × 1/100. || 2 year gap = principal × (rate/100)² = 10,000 × 1/100.' }),
step('m7deprec', 'घसारा || Depreciation', 'दरवर्षी आधीच्या किंमतीवर घट || Each year a drop on last year\'s value', { title: 'दोन वर्षांनी किंमत || Value after two years',
  q: '50,000 रुपयांच्या यंत्राचा घसारा द.सा.द.शे. 10 आहे. 2 वर्षांनी त्याची किंमत किती? || A 50,000 rupee machine loses value at 10 percent a year. What is it worth after 2 years?', opts: { A: '40,000', B: '40,500', C: '41,000', D: '45,000' },
  steps: [
    S('पायरी 1: पहिले वर्ष || Step 1: First year', { board: ['50,000 − 5000 = 45,000'] }),
    S('पायरी 2: दुसरे वर्ष || Step 2: Second year', { board: ['45,000 − 4500 = 40,500'], again: 'घसारा चक्रवाढीसारखा: दुसऱ्या वर्षी घट नव्या किंमतीवर, 45,000 वर. म्हणून घट 4500, 5000 नाही. || Depreciation works like compound interest: the second drop is on the new value 45,000, so 4500, not 5000.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 40,500. || So the right answer is B, 40,500.', tip: 'उलटा प्रश्न: वापरलेल्या यंत्रावरून मूळ किंमत हवी तर 0.9 ने भागा. || The reverse: to get the first price from a used one, divide by 0.9 each year.' }),
step('m7avg', 'सरासरी: गाळलेली संख्या || Average: the missing number', 'एकूण = सरासरी × संख्या || Total = average × count', { title: 'x काढा || Find x',
  q: '12, 15, 18, 20, 25, x या 6 संख्यांची सरासरी 19 आहे. x = किती? || The average of 12, 15, 18, 20, 25, x is 19. Find x.', opts: { A: '24', B: '19', C: '18', D: '20' },
  steps: [
    S('पायरी 1: एकूण असायला हवी || Step 1: Total needed', { board: ['19 × 6 = 114'] }),
    S('पायरी 2: दिलेल्यांची बेरीज || Step 2: Sum given', { board: ['12 + 15 + 18 + 20 + 25 = 90', 'x = 114 − 90 = 24'], again: 'सरासरी म्हणजे सर्वांना सारखे वाटल्यावर प्रत्येकाला मिळणारा भाग. म्हणून एकूण = सरासरी गुणिले किती जण. || The average is each one\'s share when all is shared equally. So total = average times how many.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 24. || So the right answer is A, 24.' }),
step('m7avgTable', 'सारणीवरून सरासरी || Average from a table', 'प्रत्येक किंमत × वारंवारता, बेरीज ÷ एकूण वारंवारता || Each value × frequency, sum ÷ total frequency', { title: 'सरासरी गुण || Average mark',
  q: '10 विद्यार्थ्यांचे गुण: 5 गुण → 3 जण, 6 गुण → 4 जण, 8 गुण → 3 जण. सरासरी गुण किती? || Marks of 10 pupils: 5 marks → 3 pupils, 6 marks → 4, 8 marks → 3. What is the average mark?', opts: { A: '6.3', B: '6.33', C: '19', D: '7' },
  steps: [
    S('पायरी 1: गुणाकार || Step 1: Multiply', { board: ['5 × 3 = 15', '6 × 4 = 24', '8 × 3 = 24', 'बेरीज = 63 || sum = 63'], again: '5 गुण तिघांना, म्हणजे 5 तीनदा मोजायचा. म्हणून वारंवारतेने गुणायचे. || Three pupils got 5, so 5 is counted three times. That is why we multiply by the frequency.' }),
    S('पायरी 2: भागा || Step 2: Divide', { board: ['63 ÷ 10 = 6.3'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 6.3. || So the right answer is A, 6.3.', trap: '(5 + 6 + 8) ÷ 3 = 6.33 हे चूक, वारंवारता विसरली. || (5 + 6 + 8) ÷ 3 = 6.33 is wrong; it forgets the frequencies.' }),
step('m7workers', 'काम-वेळ: मजूर || Work and time: workers', 'मजूर × दिवस = एकूण काम || Workers × days = total work', { title: 'आणखी मजूर || More workers',
  q: '30 मजूर एक काम 24 दिवसांत करतात. तेच काम 18 दिवसांत करण्यासाठी आणखी किती मजूर लागतील? || 30 workers finish a job in 24 days. How many more workers are needed to finish it in 18 days?', opts: { A: '40', B: '10', C: '12', D: '6' },
  steps: [
    S('पायरी 1: एकूण काम || Step 1: Total work', { board: ['30 × 24 = 720 मजूर-दिवस || 30 × 24 = 720 worker-days'], again: 'एका मजुराने एक दिवस केलेले काम हे एक माप. 720 असे माप म्हणजे पूर्ण काम. || One worker for one day is one unit. 720 such units make the whole job.' }),
    S('पायरी 2: 18 दिवसांत || Step 2: In 18 days', { board: ['720 ÷ 18 = 40 मजूर || 720 ÷ 18 = 40 workers', 'आणखी = 40 − 30 = 10 || more = 40 − 30 = 10'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 10. || So the right answer is B, 10.', trap: '40 हे एकूण मजूर, आणखी नव्हेत. || 40 is the total, not the extra.' }),
step('m7train', 'आगगाडी: पूल ओलांडणे || Train crossing a bridge', 'अंतर = गाडीची लांबी + पुलाची लांबी || Distance = train + bridge', { title: 'किती सेकंद || How many seconds',
  q: '300 मीटर लांबीची गाडी ताशी 72 किमी वेगाने 200 मीटर लांबीचा पूल किती सेकंदांत ओलांडेल? || How many seconds does a 300 m train at 72 km an hour take to cross a 200 m bridge?', opts: { A: '15', B: '10', C: '25', D: '20' },
  steps: [
    S('पायरी 1: अंतर || Step 1: Distance', { svg: train, board: ['300 + 200 = 500 मी || 300 + 200 = 500 m'], again: 'गाडीचे इंजिन पुलावर येते तेव्हापासून शेवटचा डबा पुलापलीकडे जाईपर्यंत. म्हणून दोन्ही लांबी. || From the engine entering the bridge until the last coach leaves it. So both lengths.' }),
    S('पायरी 2: वेग मीटर प्रति सेकंद || Step 2: Speed in metres a second', { board: ['72 × 5/18 = 20 मी/से || 72 × 5/18 = 20 m/s'] }),
    S('पायरी 3: वेळ || Step 3: Time', { board: ['500 ÷ 20 = 25 सेकंद || 500 ÷ 20 = 25 seconds'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, 25. || So the right answer is C, 25.', tip: 'दोन गाड्या विरुद्ध दिशेने: वेग मिळवा, एकाच दिशेने: वेग वजा करा. अंतर = दोन्ही लांबी. || Two trains towards each other: add speeds; same way: subtract. Distance = both lengths.' }),
step('m7boat', 'नाव व प्रवाह || Boat and stream', 'प्रवाहाबरोबर: वेग अधिक; विरुद्ध: वेग वजा || Downstream: add; upstream: subtract', { title: 'प्रवाहाविरुद्ध || Upstream',
  q: 'स्थिर पाण्यात नावेचा वेग ताशी 12 किमी आणि प्रवाहाचा वेग ताशी 3 किमी. प्रवाहाविरुद्ध 45 किमी जायला किती तास? || A boat goes 12 km an hour in still water and the stream flows at 3 km an hour. How many hours to go 45 km upstream?', opts: { A: '3', B: '5', C: '4', D: '3.75' },
  steps: [
    S('पायरी 1: वेग || Step 1: Speed', { board: ['12 − 3 = 9 किमी/तास || 12 − 3 = 9 km/h'], again: 'पाणी उलटे ढकलते, म्हणून नावेच्या वेगातून प्रवाहाचा वेग वजा होतो. || The water pushes back, so the stream speed is taken away.' }),
    S('पायरी 2: वेळ || Step 2: Time', { board: ['45 ÷ 9 = 5 तास || 45 ÷ 9 = 5 hours'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 5. || So the right answer is B, 5.', trap: '45 ÷ 15 = 3 म्हणजे प्रवाहाबरोबरचा वेळ. || 45 ÷ 15 = 3 is the downstream time.' }),
step('m7timeAdd', 'वेळेची बेरीज || Adding time', '60 मिनिटे = 1 तास || 60 minutes = 1 hour', { title: 'बस कधी पोहोचेल || When does the bus arrive',
  q: 'एक बस सकाळी 9:45 ला सुटते आणि 5 तास 30 मिनिटांनी पोहोचते. ती किती वाजता पोहोचेल? || A bus leaves at 9:45 in the morning and takes 5 hours 30 minutes. When does it arrive?', opts: { A: 'दुपारी 2:15 || 2:15 p.m.', B: 'दुपारी 3:15 || 3:15 p.m.', C: 'रात्री 3:15 || 3:15 a.m.', D: 'दुपारी 4:15 || 4:15 p.m.' },
  steps: [
    S('पायरी 1: तास आणि मिनिटे || Step 1: Hours and minutes', { board: ['9 तास 45 मि + 5 तास 30 मि = 14 तास 75 मि || 9 h 45 min + 5 h 30 min = 14 h 75 min', '75 मि = 1 तास 15 मि || 75 min = 1 h 15 min', '15 तास 15 मि || 15 h 15 min'], again: 'मिनिटे 60 पेक्षा जास्त झाली की 60 मिनिटांचा एक तास पुढे न्या. || When minutes pass 60, carry 60 minutes as one hour.' }),
    S('पायरी 2: 12 तासांचे घड्याळ || Step 2: The 12 hour clock', { svg: clockFace(3, 15), board: ['15:15 − 12 = दुपारी 3:15 || 15:15 − 12 = 3:15 p.m.'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, दुपारी 3:15. || So the right answer is B, 3:15 p.m.' }),
step('m7unit', 'मापनाची रूपांतरे || Converting units', 'सगळे एकाच लहान एककात आणा || Bring all to one small unit', { title: 'लांबीची बेरीज || Adding lengths',
  q: '3 मी 4 डेसिमी 5 सेमी + 2 मी 7 डेसिमी 8 सेमी = किती मीटर? || 3 m 4 dm 5 cm + 2 m 7 dm 8 cm = how many metres?', opts: { A: '6.23 मी || 6.23 m', B: '5.123 मी || 5.123 m', C: '62.3 मी || 62.3 m', D: '6.13 मी || 6.13 m' },
  steps: [
    S('पायरी 1: सेमी मध्ये || Step 1: In centimetres', { board: ['1 मी = 10 डेसिमी = 100 सेमी || 1 m = 10 dm = 100 cm', '3 मी 4 डेसिमी 5 सेमी = 345 सेमी || 3 m 4 dm 5 cm = 345 cm', '2 मी 7 डेसिमी 8 सेमी = 278 सेमी || 2 m 7 dm 8 cm = 278 cm'], again: 'मीटर, डेसिमी, सेमी हे शतक, दशक, एकक यासारखे. म्हणून 3, 4, 5 एकापुढे एक लिहिले की 345. || Metre, decimetre, centimetre are like hundreds, tens and ones. So 3, 4, 5 side by side give 345.' }),
    S('पायरी 2: बेरीज व मीटर || Step 2: Add and turn to metres', { board: ['345 + 278 = 623 सेमी || 345 + 278 = 623 cm', '623 ÷ 100 = 6.23 मी || 623 ÷ 100 = 6.23 m'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 6.23 मीटर. || So the right answer is A, 6.23 metres.' }),
]);
