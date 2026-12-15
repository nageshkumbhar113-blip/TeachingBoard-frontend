/* ════════════════════════════════════════
   teach4.js — the experienced teacher for class 4 (owner 2026-12-15). One teacher per kind of question:
   idea (समजून घ्या: why, with an everyday picture), easy (पद्धत 2: mental / logic / check backwards),
   trap (नेहमीची चूक), tip (परीक्षेत). The rule's steps come from the generator's own worked steps
   (kindTeach.js genSteps) unless a teacher gives its own. Own words; mr + en (en: English medium).
   Lesson by lesson: संख्याज्ञान 1, संख्याज्ञान 2 …
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const E = root.ENGINE; if (!E || !E.teachAdd) return;
  const { nums, OPT } = E.teachKit;
  const tx = (en, m, e) => (en ? e : m);
  const wrongOpts = q => OPT.filter(k => k !== q.answer).map(k => String(q.options[k] ?? ''));

  E.teachAdd({
    // ───────── संख्याज्ञान 1 — वाचन, लेखन व स्थानिक किंमत ─────────
    words: (q, en) => ({
      idea: tx(en, 'संख्या म्हणजे घरांची रांग: एकक, दशक, शतक, हजार, दशहजार, लक्ष. प्रत्येक घरात एकच अंक राहतो, आणि रिकाम्या घरात 0 बसतो.', 'A number is a row of houses: ones, tens, hundreds, thousands, ten-thousands, lakhs. Each house holds one digit, and an empty house holds 0.'),
      easy: tx(en, 'आधी किती अंकी संख्या ते ठरवा: लक्ष आलं की 6 अंक. मग 6 जागा काढा (_ _,_ _ _) आणि अक्षरांप्रमाणे भरा; उरलेल्या जागी 0.', 'First decide how many digits: lakh means 6 digits. Draw 6 blanks (_ _,_ _ _) and fill them from the words; the rest are 0.'),
      trap: tx(en, `शून्य विसरणे किंवा जास्त लिहिणे: ${wrongOpts(q).slice(0, 2).join(' / ')} असे पर्याय याच चुकीतून येतात.`, `Forgetting a zero or adding one: options like ${wrongOpts(q).slice(0, 2).join(' / ')} come from this mistake.`),
      tip: tx(en, 'उत्तर निवडल्यावर ते पुन्हा अक्षरांत वाचून पाहा — 5 सेकंद, पण गुण पक्का.', 'After choosing, read your answer back in words — 5 seconds, sure marks.'),
    }),
    numWords: (q, en) => ({
      idea: tx(en, 'धनादेशावर रक्कम अक्षरांत लिहितात, म्हणजे कोणी आकडा बदलू नये. संख्या डावीकडून गटांत वाचतात: लाख, हजार, शे, आणि शेवटचे दोन अंक एकत्र.', 'On a cheque the amount is written in words so nobody can change it. Read a number from the left in groups: lakh, thousand, hundred, and the last two digits together.'),
      easy: tx(en, 'पर्यायांचा सुरुवातीचा भाग सारखाच असतो. म्हणून फक्त शेवटच्या दोन अंकांचे नाव जुळवा.', 'The options all start the same. So match only the name of the last two digits.'),
      trap: tx(en, 'सत्तावीस (27) आणि बाहत्तर (72), एकोणनव्वद (89) आणि अठ्ठ्याण्णव (98) — अंक उलटे झालेले नाव पर्यायात मुद्दाम दिलेले असते.', 'Twenty-seven and seventy-two, eighty-nine and ninety-eight — the name with the digits swapped is put in the options on purpose.'),
      tip: tx(en, 'शेवटच्या दोन अंकांचे नाव मनात आधी म्हणा, मग पर्याय पाहा.', 'Say the last two digits\' name in your head first, then look at the options.'),
    }),
    sawa: (q, en) => ({
      idea: tx(en, 'एक रुपयाचा पाव भाग 25 पैसे, तसा एक हजाराचा पाव भाग 250. सव्वा म्हणजे एक पूर्ण आणि वर पाव; साडे म्हणजे वर अर्धा; पावणे म्हणजे पूर्णातून पाव कमी.', 'A quarter of a rupee is 25 paise; a quarter of a thousand is 250. Savva = a whole plus a quarter; sade = plus a half; pavne = a quarter less than the whole.'),
      easy: tx(en, 'पाव, अर्धा, पाऊण ही तीन मूल्यं लक्षात ठेवा: हजारासाठी 250, 500, 750; लाखासाठी 25,000, 50,000, 75,000.', 'Remember three values: for a thousand 250, 500, 750; for a lakh 25,000, 50,000, 75,000.'),
      trap: tx(en, '"पावणे" म्हणजे पुढच्या संख्येतून पाव कमी: पावणे पाच हजार = 4,750, 5,250 नाही.', '"Pavne" is a quarter LESS than the next number: pavne five thousand = 4,750, not 5,250.'),
      tip: tx(en, 'सव्वा/साडे/पावणे पाहताच आधी + किंवा − ठरवा, मग आकडा.', 'On seeing savva/sade/pavne, first decide + or −, then the number.'),
    }),
    roman: (q, en) => ({
      idea: tx(en, 'रोमन अंकांत शून्य नाही. ते अक्षरांची बेरीज करतात: X = 10, म्हणून XXX = 30. लहान अक्षर मोठ्याच्या आधी आलं तर तेवढं वजा: IV = 5 − 1 = 4.', 'Roman numerals have no zero. They add letters: X = 10, so XXX = 30. A smaller letter before a bigger one is taken away: IV = 5 − 1 = 4.'),
      easy: tx(en, 'संख्या स्थानानुसार तोडा: शतक, दशक, एकक वेगवेगळे लिहा आणि जोडा. उदा. 282 = 200 + 80 + 2 = CC + LXXX + II.', 'Break the number by place: write hundreds, tens and ones separately and join them. E.g. 282 = 200 + 80 + 2 = CC + LXXX + II.'),
      trap: tx(en, 'एकच अक्षर तीनपेक्षा जास्त वेळा येत नाही: 4 = IV, IIII नाही; 40 = XL, XXXX नाही.', 'No letter comes more than three times: 4 = IV, not IIII; 40 = XL, not XXXX.'),
      tip: tx(en, 'पर्यायांत फक्त शेवटचं अक्षर वेगळं असतं — एककाचा भाग नीट तपासा.', 'Options differ only at the end — check the ones part carefully.'),
    }),
    place: (q, en) => ({
      idea: tx(en, 'एकच अंक वेगवेगळ्या जागी वेगळी किंमत देतो: 5 रुपयांची नोट आणि 500 रुपयांची नोट — अंक 5 च, पण जागेमुळे किंमत बदलते. दर्शनी किंमत म्हणजे अंक स्वतः.', 'The same digit is worth different amounts in different places: a ₹5 note and a ₹500 note — both show 5, but the place changes the value. Face value is the digit itself.'),
      easy: tx(en, 'त्या अंकाच्या उजवीकडे जितके अंक, तितकी शून्ये त्या अंकापुढे लिहा — तीच स्थानिक किंमत.', 'Count the digits to the right of it and write that many zeros after the digit — that is its place value.'),
      trap: tx(en, 'दर्शनी किंमत (फक्त अंक) हा पर्यायात दिलेला असतो — प्रश्न स्थानिक किंमत विचारतो.','The face value (just the digit) is in the options — the question asks for the place value.'),
      tip: tx(en, 'उजवीकडील अंक मोजा, शून्ये लावा — 5 सेकंद.', 'Count digits to the right, add the zeros — 5 seconds.'),
    }),
    expandMix: (q, en) => ({
      idea: tx(en, 'विस्तारित रूप उलटसुलट दिलं तरी प्रत्येक भागाला स्वतःचं घर आहे. आधी घरं काढा, मग प्रत्येक अंक त्याच्या घरात ठेवा.', 'Even if the expanded form is jumbled, each part has its own house. Draw the houses first, then put each digit in its house.'),
      easy: tx(en, 'सर्वांत मोठं स्थान पाहून किती अंकी संख्या ते ठरवा. दिलेलं नसलेलं प्रत्येक स्थान = 0.', 'The biggest place tells how many digits. Every place not given = 0.'),
      trap: tx(en, 'दिलेल्या क्रमाने अंक शेजारी लिहिणे (उदा. 8 हजार + 9 एकक + 3 शतक = 893) ही मोठी चूक — शून्य हरवते.', 'Writing the digits side by side in the given order (e.g. 8 thousand + 9 ones + 3 hundreds = 893) is the big mistake — the zero is lost.'),
      tip: tx(en, 'स्थानांची नावे लिहून त्याखाली अंक भरा — चूक होत नाही.', 'Write the place names and fill digits under them — no mistakes.'),
    }),
    numErr: (q, en) => ({
      idea: tx(en, 'एक शून्य जास्त लिहिलं की संख्या 10 पट होते, एक कमी लिहिलं की 10 पट लहान. म्हणून शून्याची छोटी चूक मोठा फरक करते.', 'One extra zero makes a number 10 times bigger; one less makes it 10 times smaller. A tiny zero mistake makes a big difference.'),
      easy: tx(en, 'फरक काढताना मोठ्या संख्येतून लहान वजा करा. शून्य एक जास्त झालं असेल तर फरक = लहान संख्या × 9.', 'Take the smaller from the bigger. If one zero was added, the difference = the smaller number × 9.'),
      trap: tx(en, 'चुकून लिहिलेली संख्याच उत्तर म्हणून निवडणे — प्रश्न फरक विचारतो.', 'Picking the wrongly written number itself — the question asks for the difference.'),
      tip: tx(en, 'आधी बरोबर संख्या स्वतः लिहा, मग दोघांची वजाबाकी.', 'Write the correct number yourself first, then subtract.'),
    }),
    regroup: (q, en) => ({
      idea: tx(en, '10 एकक = 1 दशक, 10 दशक = 1 शतक. पेटीत 10 पेनं मावतात: 19 दशक म्हणजे 190 पेनं, म्हणजे 1 शतक आणि 9 दशक.', '10 ones = 1 ten, 10 tens = 1 hundred. A box holds 10 pens: 19 tens is 190 pens, i.e. 1 hundred and 9 tens.'),
      easy: tx(en, 'प्रत्येक भागाला शून्ये लावा (शतक → 00, दशक → 0) आणि सरळ बेरीज करा.', 'Add zeros to each part (hundreds → 00, tens → 0) and just add.'),
      trap: tx(en, '8 शतक + 19 दशक + 8 एकक = 8198 असे आकडे शेजारी लिहिणे — 9 पेक्षा मोठा आकडा एका घरात बसत नाही.', 'Writing 8 hundreds + 19 tens + 8 ones as 8198 — a number bigger than 9 cannot sit in one house.'),
      tip: tx(en, 'आधी एककांत बदला, मग बेरीज — दोन ओळींत उत्तर.', 'Change to ones first, then add — the answer in two lines.'),
    }),
    placeOps: (q, en) => ({
      idea: tx(en, 'एकाच संख्येत एकच अंक दोनदा आला तरी दोघांची किंमत वेगळी: डावीकडचा जितकी स्थानं पुढे, तितक्या वेळा 10 पट मोठा.', 'The same digit twice in a number has two values: the left one is 10 times bigger for every place it is ahead.'),
      easy: tx(en, 'दोन अंकांमध्ये किती स्थानांचं अंतर आहे ते मोजा: 1 स्थान = 10 पट, 2 स्थानं = 100 पट, 3 स्थानं = 1000 पट.', 'Count the places between the two digits: 1 place = 10 times, 2 places = 100 times, 3 places = 1000 times.'),
      trap: tx(en, 'स्थानिक किंमतीऐवजी दर्शनी किंमत (फक्त अंक) घेऊन क्रिया करणे.', 'Doing the sum with the face value (just the digit) instead of the place value.'),
      tip: tx(en, 'प्रत्येक अंकाखाली त्याची स्थानिक किंमत लिहा, मग क्रिया.', 'Write each digit\'s place value under it, then work.'),
    }),
    numScript: (q, en) => ({
      idea: tx(en, 'आपण दोन प्रकारे अंक लिहितो: देवनागरी (० १ २ … ९) आणि आंतरराष्ट्रीय (0 1 2 … 9). संख्या तीच, फक्त अंकांचा आकार वेगळा.', 'We write digits two ways: Devanagari (० १ २ … ९) and international (0 1 2 … 9). The number is the same, only the shape of the digits differs.'),
      easy: tx(en, 'डावीकडून एकेक अंक बदला; संख्येतील अंकांची संख्या सारखीच राहिली पाहिजे.', 'Change one digit at a time from the left; the number of digits must stay the same.'),
      trap: tx(en, '६ आणि ९, ४ आणि ८, १ आणि ७ यांचे आकार जवळचे — इथेच मुलं चुकतात.', '६ and ९, ४ and ८, १ and ७ look alike — this is where children slip.'),
      tip: tx(en, 'फक्त गोंधळाचे अंक (६, ९, ४, ८, १, ७) नीट पाहा, बाकी लगेच जुळतात.', 'Look closely only at the confusing digits (६, ९, ४, ८, १, ७); the rest match at once.'),
    }),
    placeFig: (q, en) => ({
      idea: tx(en, 'मणी-चौकटीत प्रत्येक तार एक घर आहे: उजवीकडची एकक, मग दशक, शतक. तारेवरचे मणी = त्या घरातला अंक.', 'On an abacus each rod is a house: the right one is ones, then tens, hundreds. The beads on a rod = the digit in that house.'),
      easy: tx(en, 'उजवीकडून मोजायला सुरुवात करा आणि प्रत्येक तारेचा अंक लिहा; रिकामी तार = 0.', 'Start counting from the right and write each rod\'s digit; an empty rod = 0.'),
      trap: tx(en, 'डावीकडून उलट वाचणे किंवा रिकाम्या तारेचं 0 विसरणे.', 'Reading from the wrong side, or forgetting the 0 of an empty rod.'),
      tip: tx(en, 'प्रत्येक तारेखाली अंक लिहून मग संख्या वाचा.', 'Write the digit under each rod, then read the number.'),
    }),
    numWords2: (q, en) => ({
      idea: tx(en, 'अक्षरांतली संख्या थेट पुढे-मागे करणं कठीण. आधी अंकांत लिहा, 1 मिळवा किंवा वजा करा, मग पुन्हा अक्षरांत वाचा.', 'It is hard to move a number in words forward or back directly. Write it in figures, add or take 1, then read it back in words.'),
      easy: tx(en, 'बहुतेक वेळा फक्त शेवटच्या दोन अंकांचं नाव बदलतं — ते आधी पाहा.', 'Usually only the name of the last two digits changes — look at that first.'),
      trap: tx(en, '29 नंतर 30, 99 नंतर 100 — दशक किंवा शतक बदलतं तिथे नाव पूर्ण बदलतं.', 'After 29 comes 30, after 99 comes 100 — where the ten or hundred changes, the whole name changes.'),
      tip: tx(en, 'अंकांत लिहा → बदला → अक्षरांत जुळवा.', 'Figures → change → match in words.'),
    }),

    // ───────── संख्याज्ञान 2 — अंकांपासून संख्या, तुलना व क्रम ─────────
    digits: (q, en) => ({
      idea: tx(en, 'मोठी संख्या बनवायची तर मोठा अंक सर्वांत डावीकडे (सर्वांत मोठ्या घरात) बसवा. लहान बनवायची तर लहान अंक डावीकडे — पण 0 पहिल्या जागी नाही.', 'To make the biggest number, put the biggest digit on the far left (the biggest house). For the smallest, the smallest digit goes left — but never 0 first.'),
      easy: tx(en, 'सम/विषम अट असेल तर आधी एककाचा अंक ठरवा, मग उरलेले अंक क्रमाने लावा.', 'If even/odd is asked, choose the ones digit first, then arrange the rest.'),
      trap: tx(en, 'सम संख्येसाठी शेवटी 0 सुद्धा चालतो — 0 विसरून विषम संख्या निवडणे ही नेहमीची चूक.', 'For an even number, 0 at the end works too — forgetting 0 and choosing an odd number is the usual slip.'),
      tip: tx(en, 'एकक → मग डावीकडून मोठे/लहान अंक — 10 सेकंद.', 'Ones digit → then the others from the left — 10 seconds.'),
    }),
    extremes: (q, en) => ({
      idea: tx(en, 'n अंकी सर्वांत मोठी संख्या म्हणजे सगळे 9 (999); सर्वांत लहान म्हणजे 1 आणि मग शून्ये (100).', 'The biggest n-digit number is all 9s (999); the smallest is 1 followed by zeros (100).'),
      easy: tx(en, 'सम/विषम हवी असेल तर फक्त शेवटचा अंक बदला: 999 → 998 (सम), 100 → 101 (विषम).', 'For even/odd, change only the last digit: 999 → 998 (even), 100 → 101 (odd).'),
      trap: tx(en, 'सर्वांत लहान दोन अंकी संख्या 10 आहे, 11 नाही; सर्वांत लहान सम दोन अंकी पण 10.', 'The smallest 2-digit number is 10, not 11; the smallest even 2-digit number is also 10.'),
      tip: tx(en, 'दोन्ही संख्या आधी कागदावर लिहा, मग क्रिया.', 'Write both numbers first, then do the operation.'),
    }),
    countDigit: (q, en) => ({
      idea: tx(en, 'अंक मोजताना दोन जागा पाहा: दशक स्थानी आणि एकक स्थानी. 55 मध्ये 5 दोनदा लिहावा लागतो, पण ती संख्या एकच.', 'When counting a digit, look at two places: the tens and the ones. In 55 the 5 is written twice, but it is one number.'),
      easy: tx(en, '10 ते 99 मध्ये प्रत्येक अंक (1–9) दशक स्थानी 10 वेळा, एकक स्थानी 9 वेळा येतो.', 'From 10 to 99 each digit (1–9) comes 10 times in the tens and 9 times in the ones.'),
      trap: tx(en, '"किती वेळा लिहावा लागेल" (19) आणि "किती संख्यांत आहे" (18) — दोन वेगळे प्रश्न.', '"How many times is it written" (19) and "in how many numbers" (18) are two different questions.'),
      tip: tx(en, 'प्रश्नातला शब्द नीट वाचा: "वेळा" की "संख्या".', 'Read the word carefully: "times" or "numbers".'),
    }),
    whoRight: (q, en) => ({
      idea: tx(en, 'चार मुलांची उत्तरं तपासायची आहेत. आधी स्वतः बरोबर संख्या बनवा; मग जुळणारं नाव शोधा.', 'Four children\'s answers to check. Make the right number yourself first; then find the matching name.'),
      easy: tx(en, 'ज्या उत्तराच्या सुरुवातीला 0 आहे ते लगेच बाद — ती संख्या तितक्या अंकी राहत नाही.', 'An answer starting with 0 is out at once — it is not that many digits.'),
      trap: tx(en, 'लहानात लहान संख्येसाठी 0 पहिल्या जागी ठेवणे (01458) — हीच मुद्दाम दिलेली चूक.', 'Putting 0 first for the smallest number (01458) — that is the trap answer.'),
      tip: tx(en, 'बरोबर संख्या लिहा, मग नावं पाहा.', 'Write the right number, then look at the names.'),
    }),
    orderDiff: (q, en) => ({
      idea: tx(en, 'संख्या लहान-मोठी ठरवताना डावीकडून पाहा: पहिला अंक मोठा तो मोठा; तो सारखा असेल तर दुसरा अंक पाहा.', 'To compare numbers, look from the left: the bigger first digit wins; if equal, look at the second digit.'),
      easy: tx(en, 'पूर्ण क्रम लावायची गरज नाही: फक्त सर्वांत मोठी आणि सर्वांत लहान शोधा, कारण प्रश्न पहिल्या व शेवटच्या संख्येचा आहे.', 'No need to order all of them: just find the biggest and the smallest, since the question is about the first and last.'),
      trap: tx(en, 'चढता आणि उतरता गोंधळणे: उतरता = मोठ्याकडून लहानाकडे.', 'Mixing up ascending and descending: descending = big to small.'),
      tip: tx(en, 'फक्त टोकाच्या दोन संख्या शोधा, मग बेरीज/फरक.', 'Find only the two ends, then add/subtract.'),
    }),
    orderPick: (q, en) => ({
      idea: tx(en, 'अंक सारखे पण जागा वेगळ्या असतील तर संख्या वेगळ्या होतात. डावीकडून एकेक अंक तुलना करत जा.', 'Same digits in different places make different numbers. Compare digit by digit from the left.'),
      easy: tx(en, 'पहिल्या अंकावरून गट करा (1… / 3… / 8…), मग गटात दुसरा अंक पाहा.', 'Group by the first digit (1… / 3… / 8…), then look at the second digit inside the group.'),
      trap: tx(en, '"तिसरी" मोजताना चढता की उतरता ते विसरणे.', 'Forgetting whether it is ascending or descending when counting "the third".'),
      tip: tx(en, 'क्रम लिहून त्यावर 1, 2, 3 असे क्रमांक टाका.', 'Write the order and number them 1, 2, 3.'),
    }),
    digitCmp: (q, en) => ({
      idea: tx(en, '1 ते 99 मध्ये प्रत्येक अंक (1–9) 20 वेळा येतो: 10 वेळा दशक स्थानी, 10 वेळा एकक स्थानी. 100 मध्ये 1 आणि दोन 0 वाढतात.', 'From 1 to 99 each digit (1–9) appears 20 times: 10 in the tens, 10 in the ones. 100 adds one 1 and two 0s.'),
      easy: tx(en, 'तुलना करताना 1 ते 99 सारखे सोडा; फरक फक्त 100 मुळे येतो.', 'In a comparison, 1 to 99 is equal for both; the difference comes only from 100.'),
      trap: tx(en, '1 ही मूळ संख्या नाही — सर्वांत लहान मूळ संख्या 2.', '1 is not a prime — the smallest prime is 2.'),
      tip: tx(en, '20 हा आकडा लक्षात ठेवा — बहुतेक प्रश्न त्यावरच.', 'Remember the number 20 — most questions rest on it.'),
    }),
    oddEven2: (q, en) => ({
      idea: tx(en, 'सम म्हणजे जोड्या पूर्ण होतात (2, 4, 6…), विषम म्हणजे एक उरतो (1, 3, 5…). संख्येचा फक्त एकक अंक पाहून सम-विषम कळते.', 'Even means pairs come out complete (2, 4, 6…), odd means one is left (1, 3, 5…). The ones digit alone tells even or odd.'),
      easy: tx(en, 'सम + सम = सम, विषम + विषम = सम, सम + विषम = विषम; गुणाकारात एक जरी सम असेल तर उत्तर सम.', 'even + even = even, odd + odd = even, even + odd = odd; in a product, one even number makes it even.'),
      trap: tx(en, 'सर्वांत लहान दोन अंकी विषम 11, सम 10; सर्वांत मोठी दोन अंकी सम 98, विषम 99 — यांत गोंधळ होतो.', 'Smallest 2-digit odd is 11, even is 10; biggest 2-digit even is 98, odd is 99 — easy to mix up.'),
      tip: tx(en, 'दोन पायऱ्यांचा प्रश्न: आधी दोन्ही संख्या लिहा, मग क्रिया.', 'Two-step question: write both numbers first, then the operation.'),
    }),
  });
})(typeof window !== 'undefined' ? window : globalThis);
