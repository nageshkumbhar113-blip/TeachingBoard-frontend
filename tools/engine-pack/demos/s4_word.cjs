const { step, saveBoth } = require('./lib.cjs');
const S = (h, x) => ({ h, ...x });
saveBoth([
step('notesQuire', 'सारख्या संख्येच्या नोटा || Equal numbers of notes', 'एक संच = प्रत्येक नोटेची एक || One set = one of each note', { title: 'प्रत्येक नोटा किती || How many of each note',
  q: 'ओंकारकडे 20, 50, 100, 200 रुपयांच्या सारख्याच संख्येने नोटा आहेत. एकूण रक्कम 2220 रुपये. प्रत्येक प्रकारच्या किती नोटा? || Omkar has equal numbers of 20, 50, 100 and 200 rupee notes. The total is 2220 rupees. How many of each?', opts: { A: '5', B: '6', C: '4', D: '10' },
  steps: [
    S('पायरी 1: एक संच || Step 1: One set', { board: ['20 + 50 + 100 + 200 = 370'], again: 'प्रत्येक प्रकारची एक एक नोट घेतली तर 370 रुपये होतात. असे किती संच आहेत तेच उत्तर. || One note of each kind makes 370 rupees. The number of such sets is the answer.' }),
    S('पायरी 2: किती संच || Step 2: How many sets', { board: ['2220 ÷ 370 = 6'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 6. || So the right answer is B, 6.', tip: 'रीम = 20 दस्ते, दस्ता = 24 कागद. || A ream = 20 quires, a quire = 24 sheets.' }),
step('wordStory', 'शाब्दिक उदाहरणे || Word problems', 'काय विचारले ते आधी ठरवा || Decide what is asked first', { title: 'सुटे पैसे || The change',
  q: 'तन्वीने 85 रुपयांचे एक पुस्तक आणि 45 रुपयांचे एक पुस्तक घेतले आणि 500 रुपयांची नोट दिली. तिला किती रुपये परत मिळाले? || Tanvi bought a book for 85 rupees and one for 45 rupees and paid with a 500 rupee note. How much change did she get?', opts: { A: '130', B: '370', C: '415', D: '455' },
  steps: [
    S('पायरी 1: एकूण खर्च || Step 1: Total cost', { board: ['85 + 45 = 130'] }),
    S('पायरी 2: परत रक्कम || Step 2: Change', { board: ['500 − 130 = 370'], again: 'दिलेले पैसे वजा खर्च म्हणजे परत मिळणारे पैसे. || Money given minus money spent is the change.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 370. || So the right answer is B, 370.', trap: '130 हा खर्च आहे, परत मिळालेले नाहीत. || 130 is the cost, not the change.' }),
step('wheels', 'चाके आणि वाहने || Wheels and vehicles', 'सगळे कमी चाकांचे समजा || Take all as the fewer-wheeled', { title: 'किती मोटारी || How many cars',
  q: 'एका स्टँडवर 26 रिक्षा आणि काही मोटारी आहेत. सगळ्या वाहनांची चाके मिळून 138 आहेत. मोटारी किती? || A stand has 26 rickshaws and some cars. All the wheels together are 138. How many cars?', opts: { A: '15', B: '20', C: '12', D: '18' },
  steps: [
    S('पायरी 1: रिक्षांची चाके || Step 1: Rickshaw wheels', { board: ['26 × 3 = 78'], again: 'रिक्षा तीनचाकी. 26 रिक्षांना प्रत्येकी 3 चाके. || A rickshaw has three wheels. 26 rickshaws, 3 each.' }),
    S('पायरी 2: मोटारी || Step 2: Cars', { board: ['138 − 78 = 60 चाके || 138 − 78 = 60 wheels', '60 ÷ 4 = 15 मोटारी || 60 ÷ 4 = 15 cars'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 15. || So the right answer is A, 15.', tip: 'कोंबड्या-शेळ्या प्रश्नातही असेच: आधी सगळ्यांना 2 पाय धरा, उरलेले पाय 2 ने भागले की शेळ्या. || The hens and goats question is the same: give everyone 2 legs first; the extra legs divided by 2 give the goats.' }),
step('unitary', 'एकक पद्धत || Unitary method', 'आधी एकाची किंमत || The price of one first', { title: 'खुर्च्यांची किंमत || Price of chairs',
  q: '8 खुर्च्यांची किंमत 5480 रुपये. अशा 15 खुर्च्यांची किंमत किती? || 8 chairs cost 5480 rupees. What do 15 such chairs cost?', opts: { A: '10,960', B: '10,275', C: '685', D: '9,590' },
  steps: [
    S('पायरी 1: एका खुर्चीची || Step 1: One chair', { board: ['5480 ÷ 8 = 685'], again: 'आधी एकाची किंमत काढली की कितीही खुर्च्यांची किंमत काढता येते. || Once the price of one is known, the price of any number can be found.' }),
    S('पायरी 2: 15 खुर्च्या || Step 2: 15 chairs', { board: ['685 × 15 = 10,275'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 10,275. || So the right answer is B, 10,275.' }),
step('notes', 'नोटा बदलणे || Changing notes', 'एकूण रक्कम ÷ नव्या नोटेची किंमत || Total ÷ the new note', { title: '10 च्या नोटा || 10 rupee notes',
  q: '500 च्या 4, 50 च्या 2 आणि 200 च्या 3 नोटा देऊन त्याऐवजी 10 रुपयांच्या नोटा घेतल्या. 10 च्या किती नोटा मिळतील? || 4 notes of 500, 2 of 50 and 3 of 200 are changed for 10 rupee notes. How many 10 rupee notes?', opts: { A: '270', B: '9', C: '2700', D: '250' },
  steps: [
    S('पायरी 1: एकूण रक्कम || Step 1: Total money', { board: ['4 × 500 = 2000', '2 × 50 = 100', '3 × 200 = 600', '2000 + 100 + 600 = 2700'] }),
    S('पायरी 2: भागा || Step 2: Divide', { board: ['2700 ÷ 10 = 270'], again: 'रक्कम तीच राहते, फक्त नोटा बदलतात. म्हणून एकूण रकमेत 10 किती वेळा बसतो ते पाहा. || The money stays the same, only the notes change. So see how many 10s fit in the total.' }) ],
  answer: 'म्हणून बरोबर उत्तर A, 270. || So the right answer is A, 270.', trap: 'नोटा मोजून 9 देऊ नका. || Do not just count the 9 notes.' }),
step('serial', 'नोटांचे अनुक्रमांक || Serial numbers of notes', 'शेवटचा − पहिला + 1 || Last − first + 1', { title: 'बंडलातील नोटा || Notes in a bundle',
  q: 'एका बंडलात 65867 ते 65886 क्रमांकाच्या 100 रुपयांच्या नोटा आहेत. त्याऐवजी 500 रुपयांच्या किती नोटा मिळतील? || A bundle has 100 rupee notes numbered 65867 to 65886. How many 500 rupee notes can it be changed for?', opts: { A: '19', B: '4', C: '20', D: '5' },
  steps: [
    S('पायरी 1: नोटा किती || Step 1: How many notes', { board: ['65886 − 65867 + 1 = 20'], again: '1 ते 5 मध्ये 5 संख्या, म्हणजे 5 − 1 + 1. पहिलीसुद्धा मोजायची म्हणून 1 मिळवा. || From 1 to 5 there are 5 numbers, that is 5 − 1 + 1. The first also counts, so add 1.' }),
    S('पायरी 2: रक्कम आणि बदल || Step 2: Money and change', { board: ['20 × 100 = 2000', '2000 ÷ 500 = 4'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 4. || So the right answer is B, 4.', trap: '1 न मिळवता 19 नोटा धरल्या तर उत्तर चुकते. || Taking 19 notes without adding 1 is wrong.' }),
step('trees', 'तार कापणे, झाडे लावणे || Cutting wire, planting trees', 'काप n तर तुकडे n + 1 || n cuts make n + 1 pieces', { title: 'तारेचे तुकडे || Pieces of wire',
  q: '126 मीटर लांब तार 6 ठिकाणी कापून समान तुकडे केले. प्रत्येक तुकड्याची लांबी किती? || A 126 m wire is cut at 6 places into equal pieces. How long is each piece?', opts: { A: '21 मी || 21 m', B: '25 मी || 25 m', C: '18 मी || 18 m', D: '20 मी || 20 m' },
  steps: [
    S('पायरी 1: तुकडे किती || Step 1: How many pieces', { board: ['6 काप → 7 तुकडे || 6 cuts → 7 pieces'], again: 'दोरी एका ठिकाणी कापली की 2 तुकडे होतात. दोन ठिकाणी, 3 तुकडे. म्हणजे काप अधिक 1. || Cut a rope at one place and you get 2 pieces; at two places, 3. Cuts plus 1.' }),
    S('पायरी 2: लांबी || Step 2: Length', { board: ['126 ÷ 7 = 18 मी || 126 ÷ 7 = 18 m'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, 18 मी. || So the right answer is C, 18 m.', trap: '6 ने भागून 21 घेतले तर एक तुकडा कमी धरला. || Dividing by 6 to get 21 misses one piece.' }),
step('expr', 'अक्षरी पदावली || Algebraic expression', 'अक्षर म्हणजे एक संख्या || A letter stands for a number', { title: 'एकूण अक्षरे || Total letters',
  q: 'चंदू तासाला क्ष अक्षरे या दराने 9 तास आणि अली तासाला म अक्षरे या दराने 3 तास टंकलेखन करतो. क्ष = 5 आणि म = 10 असेल तर एकूण अक्षरे किती? || Chandu types x letters an hour for 9 hours and Ali types y letters an hour for 3 hours. If x = 5 and y = 10, how many letters in all?', opts: { A: '45', B: '30', C: '75', D: '60' },
  steps: [
    S('पायरी 1: पदावली || Step 1: The expression', { board: ['चंदू: 9 × क्ष, अली: 3 × म || Chandu: 9 × x, Ali: 3 × y', 'एकूण = 9क्ष + 3म || total = 9x + 3y'], again: 'तासाला 5 अक्षरे, 9 तास म्हणजे 9 गुणिले 5. अक्षर फक्त न माहीत असलेल्या संख्येची जागा राखते. || 5 letters an hour for 9 hours is 9 times 5. A letter just holds the place of an unknown number.' }),
    S('पायरी 2: किंमत घाला || Step 2: Put the values', { board: ['9 × 5 + 3 × 10 = 45 + 30 = 75'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, 75. || So the right answer is C, 75.' }),
]);
