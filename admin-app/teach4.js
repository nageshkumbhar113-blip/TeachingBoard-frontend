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
  // mrd (अंक १२३): the teacher's own text gets Devanagari digits too, as in teach7m.js
  const DV = '०१२३४५६७८९', toDv = v => String(v).replace(/[0-9]/g, d => DV[+d]);
  const dvT = f => (q, en) => { const t = f(q, en); if (t && q.lang === 'mrd') for (const k of Object.keys(t)) t[k] = Array.isArray(t[k]) ? t[k].map(toDv) : toDv(t[k]); return t; };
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
    digitCmp: (q, en) => (/मूळ संख्या|prime/i.test(String(q.question || '')) ? {   // the prime-number questions of this kind (owner 2026-12-23: the digit trick was said for them)
      idea: tx(en, 'मूळ संख्येला फक्त दोन विभाजक असतात: 1 आणि ती संख्या स्वतः. 1 ते 20 मधील मूळ संख्या: 2, 3, 5, 7, 11, 13, 17, 19.', 'A prime has only two factors: 1 and itself. The primes from 1 to 20: 2, 3, 5, 7, 11, 13, 17, 19.'),
      easy: tx(en, '20 पर्यंतच्या 8 मूळ संख्या एकदा पाठ करा — सर्वांत लहान 2, सर्वांत मोठी 19; मग फक्त बेरीज किंवा फरक.', 'Learn the 8 primes up to 20 once — the smallest is 2, the biggest 19; then just add or subtract.'),
      trap: tx(en, '1 ही मूळ संख्या नाही — सर्वांत लहान मूळ संख्या 2.', '1 is not a prime — the smallest prime is 2.'),
      tip: tx(en, 'विषम म्हणजे मूळ नव्हे: 9 आणि 15 विषम आहेत, पण मूळ नाहीत.', 'Odd does not mean prime: 9 and 15 are odd but not prime.'),
    } : {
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

  // ───────── मूलभूत क्रिया ─────────
  E.teachAdd({
    divLayout: (q, en) => ({
      idea: tx(en, 'भागाकार म्हणजे समान वाटणी. मांडणीत प्रत्येक पायरीला एकच प्रश्न: "भाजकाचा कितवा पाढा या संख्येत मावतो?" — तो अंक वर, गुणाकार खाली, वजाबाकी करून पुढचा अंक खाली घ्या.', 'Division is fair sharing. In the layout each step asks one thing: "how many times does the divisor fit in this number?" — that digit goes on top, the product below, subtract and bring down the next digit.'),
      easy: tx(en, 'उत्तर तपासा: भाजक × भागाकार + बाकी = भाज्य आला तर □ चा अंक बरोबर.', 'Check: divisor × quotient + remainder = dividend means the □ digit is right.'),
      trap: tx(en, 'बाकी भाजकापेक्षा मोठी राहिली तर तो अंक चुकलेला आहे — एक जास्त घ्या.', 'If a remainder is bigger than the divisor, that digit is wrong — take one more.'),
      tip: tx(en, '□ ज्या ओळीत आहे फक्त तीच पायरी करा — पूर्ण भागाकाराची गरज नसते.', 'Work only the step where □ is — you rarely need the whole division.'),
    }),
    colPuzzle: (q, en) => ({
      idea: tx(en, 'बेरीज-वजाबाकीची मांडणी स्तंभांनी चालते: प्रत्येक स्तंभात एककापासून सुरुवात, आणि 10 झाले की 1 हातचा पुढच्या स्तंभात.', 'Column sums work column by column: start at the ones, and when a column makes 10 or more, carry 1 to the next.'),
      easy: tx(en, 'पर्यायातील अंक जागी ठेवून बेरीज करून पाहा — दोन पर्यायांत उत्तर मिळतं.', 'Put an option\'s digits in and add — you find it within two tries.'),
      trap: tx(en, 'हातचा विसरणे: त्यामुळे □ चा अंक 1 ने चुकतो, आणि तो चुकीचा अंक पर्यायात असतो.', 'Forgetting the carry: the □ digit comes out 1 wrong, and that wrong digit is in the options.'),
      tip: tx(en, 'ज्या स्तंभात एकच अनोळखी अंक आहे, तिथून सुरुवात करा.', 'Start with the column that has only one unknown.'),
    }),
    sqStory: (q, en) => ({
      idea: tx(en, '"जितके मित्र, तितकी पेनं प्रत्येकाला" म्हणजे संख्या × तीच संख्या = वर्गसंख्या. रांगा जितक्या, तितकी मुलं प्रत्येक रांगेत — तोही चौरस.', '"As many pens each as there are friends" means a number × itself = a square number. As many rows as children in each row — also a square.'),
      easy: tx(en, 'पर्यायांत फक्त वर्गसंख्या शोधा: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.', 'Just find the square number in the options: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.'),
      trap: tx(en, 'जवळच्या संख्या (80, 82, 90) वर्गसंख्येसारख्या वाटतात — पाढ्यात आहेत का ते तपासा.', 'Nearby numbers (80, 82, 90) look like squares — check them in the tables.'),
      tip: tx(en, '1 ते 12 चे वर्ग पाठ असले की हा प्रश्न 3 सेकंदांत.', 'Know the squares of 1 to 12 and this takes 3 seconds.'),
    }),
    opErr: (q, en) => ({
      idea: tx(en, 'चुकीची क्रिया केली तर उत्तर किती ने चुकलं ते शोधायचं. बरोबर आणि चुकीचं — दोन्ही उत्तरं काढा आणि फरक घ्या.', 'A wrong operation was done; find by how much the answer is off. Work out both the right and the wrong answer and take the difference.'),
      easy: tx(en, 'गुणाकारात लहान मार्ग: फरक = संख्या × (दोन गुणकांचा फरक). उदा. 31 × 83 आणि 31 × 38 → 31 × 45.', 'Shortcut for multiplication: difference = number × (difference of the two multipliers). E.g. 31 × 83 and 31 × 38 → 31 × 45.'),
      trap: tx(en, 'फक्त चुकीचं उत्तर निवडणे, किंवा फक्त दोन गुणकांचा फरक (उदा. 45) निवडणे — दोन्ही पर्यायात असतात.', 'Choosing only the wrong answer, or only the difference of the multipliers (e.g. 45) — both are in the options.'),
      tip: tx(en, 'लहान मार्ग वापरा — एकच गुणाकार.', 'Use the shortcut — one multiplication.'),
    }),
    bodmas: (q, en) => ({
      idea: tx(en, 'सगळ्यांनी एकाच क्रमाने सोडवलं तर सगळ्यांना एकच उत्तर येतं. म्हणून नियम: आधी कंस, मग भागाकार-गुणाकार (डावीकडून), मग बेरीज-वजाबाकी (डावीकडून).', 'If everyone solves in the same order, everyone gets the same answer. So the rule: brackets first, then ÷ and × (left to right), then + and − (left to right).'),
      easy: tx(en, 'गुणाकार/भागाकाराच्या भागांभोवती मनात कंस काढा, मग राहिलेली बेरीज-वजाबाकी.', 'Draw imaginary brackets around the × and ÷ parts, then do the + and −.'),
      trap: tx(en, 'डावीकडून सरळ सोडवणे (27 − 6 = 21, मग × 2) — हे उत्तर पर्यायात दिलेलं असतं.', 'Solving straight from the left (27 − 6 = 21, then × 2) — that answer is in the options.'),
      tip: tx(en, 'आधी × ÷ च्या खाली रेघ ओढा, ते भाग आधी.', 'Underline the × and ÷ parts first and do them first.'),
    }),
    missing: (q, en) => ({
      idea: tx(en, 'बेरीज म्हणजे दोन भाग मिळून पूर्ण. एक भाग हरवला तर: पूर्ण − दिलेला भाग = हरवलेला भाग.', 'A sum is two parts making a whole. If one part is missing: whole − given part = missing part.'),
      easy: tx(en, 'एकक अंक आधी तपासा: पर्यायांतील फक्त एकाचा एकक अंक बरोबर बसतो.', 'Check the ones digit first: only one option has the right ones digit.'),
      trap: tx(en, 'वजाबाकीत "हातचा" (उसने) विसरणे — उत्तर 100 किंवा 1000 ने चुकतं.', 'Forgetting to borrow in subtraction — the answer is off by 100 or 1000.'),
      tip: tx(en, 'उत्तर मिळाल्यावर ते परत मिळवून तपासा.', 'Add the answer back to check.'),
    }),
    divRem: (q, en) => ({
      idea: tx(en, '17 लाडू 5 जणांत वाटले: प्रत्येकाला 3 (भागाकार), 2 उरले (बाकी). म्हणजे 17 = 5 × 3 + 2 — भाज्य = भाजक × भागाकार + बाकी.', 'Share 17 sweets among 5: each gets 3 (quotient), 2 are left (remainder). So 17 = 5 × 3 + 2 — dividend = divisor × quotient + remainder.'),
      easy: tx(en, 'नियम उलटा वापरा: भाजक = (भाज्य − बाकी) ÷ भागाकार.', 'Use the rule backwards: divisor = (dividend − remainder) ÷ quotient.'),
      trap: tx(en, 'बाकी मिळवायला विसरणे — उत्तर बाकीइतकं कमी येतं, आणि तेही पर्यायात असतं.', 'Forgetting to add the remainder — the answer is short by the remainder, and that is in the options.'),
      tip: tx(en, 'बाकी नेहमी भाजकापेक्षा लहान — याने चुकीचे पर्याय पटकन बाद.', 'The remainder is always smaller than the divisor — this rules out wrong options fast.'),
    }),
    crypt: (q, en) => ({
      idea: tx(en, '★ सगळीकडे एकच अंक आहे. म्हणून एकक स्थानाचा गुणाकार पाहिला तरी ★ बहुतेक कळतो.', '★ is the same digit everywhere. So the ones place alone usually tells you ★.'),
      easy: tx(en, 'पर्याय एक-एक ठेवून पाहा: फक्त एकच पर्याय संपूर्ण गुणाकार बरोबर करतो.', 'Try the options one by one: only one makes the whole product right.'),
      trap: tx(en, 'फक्त एकक स्थान जुळलं म्हणून उत्तर ठरवणे — पूर्ण गुणाकार तपासा.', 'Deciding just because the ones digit matched — check the full product.'),
      tip: tx(en, 'पर्याय ठेवून पूर्ण गुणाकार करा — 15 सेकंद.', 'Put in an option and do the whole product — 15 seconds.'),
    }),
    stmt: (q, en) => ({
      idea: tx(en, 'एखादं विधान खरं आहे का हे तपासण्याचा सोपा मार्ग: त्यावर एक छोटं उदाहरण लावा. एक जरी उदाहरण विरुद्ध गेलं तरी विधान चूक.', 'The easy way to test a statement: try one small example. If even one example goes against it, the statement is wrong.'),
      easy: tx(en, 'प्रत्येक विधानातला मुख्य शब्द पकडा (मूळ संख्या, काटकोन, नफा) आणि त्याची व्याख्या मनात आठवा.', 'Catch the key word in each statement (prime, right angle, profit) and recall its definition.'),
      trap: tx(en, '"योग्य" आणि "अयोग्य" विधान — प्रश्न नक्की कोणतं विचारतो ते आधी पाहा.', '"Correct" or "incorrect" statement — first see which one the question asks for.'),
      tip: tx(en, 'विधानात "नेहमी", "कोणत्याही", "फक्त" असे शब्द असतील तर ते जास्त तपासा.', 'Words like "always", "any", "only" in a statement need the most checking.'),
    }),
    unitDigit: (q, en) => ({
      idea: tx(en, 'गुणाकाराचा एकक अंक फक्त दोन्ही संख्यांच्या एकक अंकांवर ठरतो. 23 × 47 चा एकक अंक = 3 × 7 = 21 चा 1.', 'The ones digit of a product depends only on the ones digits of the two numbers. 23 × 47 ends like 3 × 7 = 21, i.e. 1.'),
      easy: tx(en, 'पूर्ण गुणाकार करू नका — फक्त एकक अंक गुणा.', 'Do not do the whole product — multiply only the ones digits.'),
      trap: tx(en, 'पूर्ण गुणाकार करताना वेळ जातो आणि चूकही होते.', 'Doing the full product wastes time and invites mistakes.'),
      tip: tx(en, '0, 1, 5, 6 ने संपणाऱ्या संख्यांचे गुणाकार नेहमी त्याच अंकाने संपतात (5 × 5 = 25, 6 × 6 = 36).', 'Numbers ending in 0, 1, 5, 6 multiplied by themselves end in the same digit (5 × 5 = 25, 6 × 6 = 36).'),
    }),
    letterCrypt: (q, en) => ({
      idea: tx(en, 'प्रत्येक अक्षर म्हणजे एक लपलेला अंक, आणि वेगळी अक्षरं म्हणजे वेगळे अंक. बेरजेत उत्तरात एक अंक वाढला असेल तर तो सुरुवातीचा अंक हातचा — तो 1 च असतो.', 'Each letter hides a digit, and different letters are different digits. If the answer has one more digit, that first digit is a carry — it is 1.'),
      easy: tx(en, 'आधी सर्वांत डावीकडचा अंक (हातचा = 1) ठरवा, मग एकक स्तंभ.', 'Fix the leftmost digit first (the carry = 1), then the ones column.'),
      trap: tx(en, 'दोन वेगळ्या अक्षरांना एकच अंक देणे — नियमात ते चालत नाही.', 'Giving two different letters the same digit — not allowed.'),
      tip: tx(en, 'उत्तर मिळालं की अक्षरांच्या जागी अंक ठेवून बेरीज तपासा.', 'Once found, put the digits in place of the letters and check the sum.'),
    }),
  });

  // ───────── अपूर्णांक 1 (fracPair) व अपूर्णांक 2 ─────────
  const { gcd, lcm, red, fs } = E.teachKit;
  E.teachAdd({
    fracPair: (q, en) => ({
      idea: tx(en, 'अपूर्णांक = समान भागांपैकी घेतलेले भाग. सम-छेद म्हणजे खालचे आकडे सारखे (भाग सारख्या आकाराचे); सम-अंश म्हणजे वरचे सारखे (घेतलेले तुकडे तितकेच). दीड = 1½ = 3/2, अडीच = 2½ = 5/2.', 'A fraction = parts taken out of equal parts. Like fractions have the same bottom number (same-size parts); same numerator means the same number of pieces taken. 1½ = 3/2, 2½ = 5/2.'),
      easy: tx(en, '1 पेक्षा लहान अपूर्णांक म्हणजे अंश छेदापेक्षा लहान. आकृती पाहताना आधी एकूण समान भाग मोजा, मग रंगवलेले.', 'A fraction less than 1 has a numerator smaller than the denominator. In a picture, count all equal parts first, then the shaded ones.'),
      trap: tx(en, 'भाग समान नसतील तर तो अपूर्णांक नाही — असमान तुकड्यांची आकृती पर्यायात असते.', 'If the parts are not equal it is not a fraction — a picture with unequal pieces is in the options.'),
      tip: tx(en, 'प्रश्नातला शब्द पकडा: सम-छेद, सम-अंश, 1 पेक्षा लहान, दीड/अडीच.', 'Catch the key word: like denominators, same numerators, less than 1, 1½/2½.'),
    }),
    fracAdd: (q, en) => {
      const terms = [...String(q.question).matchAll(/([+−-])?\s*(\d+)\/(\d+)/g)].map(m => ({ s: m[1] === '−' || m[1] === '-' ? -1 : 1, f: [+m[2], +m[3]] }));
      if (terms.length < 2) return null;
      const L = terms.reduce((a, t) => lcm(a, t.f[1]), 1), parts = terms.map(t => t.f[0] * L / t.f[1]), tot = terms.reduce((a, t, i) => a + t.s * parts[i], 0), r = red([tot, L]);
      return {
        idea: tx(en, 'वेगवेगळ्या आकाराचे तुकडे थेट मिळवता येत नाहीत — अर्धी भाकरी आणि पाव भाकरी. आधी सगळे तुकडे एकाच आकाराचे करा (छेद सारखे), मग मोजा.', 'Pieces of different sizes cannot be added directly — half a bread and a quarter. First make all pieces the same size (same denominator), then count.'),
        steps: [
          tx(en, `छेद ${terms.map(t => t.f[1]).join(', ')} यांचा ल.सा.वि. = ${L}.`, `The LCM of ${terms.map(t => t.f[1]).join(', ')} is ${L}.`),
          terms.map((t, i) => `${fs(t.f)} = ${parts[i]}/${L}`).join(',  '),
          tx(en, `अंश: ${terms.map((t, i) => (i ? (t.s < 0 ? '− ' : '+ ') : '') + parts[i]).join(' ')} = ${tot}  →  ${tot}/${L}${fs(r) !== `${tot}/${L}` ? ` = ${fs(r)}` : ''}.`, `Numerators: ${terms.map((t, i) => (i ? (t.s < 0 ? '− ' : '+ ') : '') + parts[i]).join(' ')} = ${tot}  →  ${tot}/${L}${fs(r) !== `${tot}/${L}` ? ` = ${fs(r)}` : ''}.`),
        ],
        easy: tx(en, 'अंदाज करा: प्रत्येक अपूर्णांक ½ किंवा 1 च्या किती जवळ आहे ते पाहून बेरीज अंदाजे काढा — दूरचे पर्याय लगेच बाद.', 'Estimate: see how close each fraction is to ½ or 1 and add roughly — far-off options drop out at once.'),
        trap: tx(en, 'अंश-अंश आणि छेद-छेद मिळवणे (1/2 + 1/3 = 2/5) — ही सर्वांत मोठी चूक.', 'Adding tops and bottoms (1/2 + 1/3 = 2/5) — the biggest mistake.'),
        tip: tx(en, 'छेदांचा ल.सा.वि. लवकर काढा; उत्तर संक्षिप्त रूपात आहे का ते पाहा.', 'Find the LCM of the denominators quickly; check if the answer is in simplest form.'),
      };
    },
    fracMissing: (q, en) => ({
      idea: tx(en, 'गाळलेला अंश शोधायला दोन्ही बाजू एकाच छेदात आणा — मग फक्त अंशांची बेरीज-वजाबाकी उरते.', 'To find a missing numerator, bring both sides to the same denominator — then only the numerators remain to add or subtract.'),
      easy: tx(en, 'पर्याय □ मध्ये ठेवून बेरीज करून पाहा.', 'Put an option in □ and add to check.'),
      trap: tx(en, 'छेद सारखे न करता अंशांची वजाबाकी करणे.', 'Subtracting numerators without making the denominators equal.'),
      tip: tx(en, 'उत्तर दिलेल्या छेदातच (उदा. 30) सगळं बदला.', 'Change everything into the given answer\'s denominator (e.g. 30).'),
    }),
    fracOf: (q, en) => ({
      idea: tx(en, '36 ची 1/3 पट म्हणजे 36 चे 3 समान भाग केले आणि त्यातला 1 घेतला. आधी भागा (छेद), मग गुणा (अंश).', '1/3 of 36 means cut 36 into 3 equal parts and take 1. Divide first (denominator), then multiply (numerator).'),
      easy: tx(en, '"चे" म्हणजे गुणाकार: 2/3 चे 36 = 36 ÷ 3 × 2.', '"Of" means multiply: 2/3 of 36 = 36 ÷ 3 × 2.'),
      trap: tx(en, 'आधी अंशाने गुणून मोठा आकडा होतो आणि भागाकार चुकतो — आधी भागा.', 'Multiplying by the numerator first makes big numbers and errors — divide first.'),
      tip: tx(en, 'आधी छेदाने भागा — आकडे लहान राहतात.', 'Divide by the denominator first — the numbers stay small.'),
    }),
    fracTimes: (q, en) => ({
      idea: tx(en, '5 मध्ये 1/2 किती वेळा मावतो? प्रत्येक पूर्णात 2 अर्धे, म्हणजे 5 मध्ये 10 अर्धे. पण एक अर्धा आधीच घेतलेला आहे.', 'How many halves fit in 5? Each whole has 2 halves, so 5 has 10 halves. But one half is already there.'),
      easy: tx(en, 'बेरीज ÷ अपूर्णांक = एकूण वेळा; "आणखी किती वेळा" विचारलं तर 1 वजा.', 'Sum ÷ fraction = total times; for "how many more times", subtract 1.'),
      trap: tx(en, '1 वजा करायला विसरणे — ते चुकीचं उत्तर (एकूण वेळा) पर्यायात असतं.', 'Forgetting to subtract 1 — that wrong answer (the total) is in the options.'),
      tip: tx(en, 'प्रश्नात "या अपूर्णांकात" शब्द दिसला की 1 वजा करा.', 'When it says "added to this fraction", subtract 1.'),
    }),
    fracStory: (q, en) => ({
      idea: tx(en, 'शाब्दिक उदाहरणात आधी चित्र डोळ्यासमोर आणा: किती होतं, किती गेलं, किती उरलं. दीड = 1.5, अडीच = 2.5, पाव = 0.25.', 'In a word problem, first picture it: how much there was, how much went, how much is left. 1½ = 1.5, 2½ = 2.5, a quarter = 0.25.'),
      easy: tx(en, 'अपूर्णांक दशांशात बदला (½ = 0.5, ¼ = 0.25) — बेरीज-वजाबाकी सोपी होते.', 'Turn fractions into decimals (½ = 0.5, ¼ = 0.25) — adding and subtracting gets easy.'),
      trap: tx(en, '"प्रत्येकी" शब्द दुर्लक्षित करणे — दोघींसाठी दोनदा मोजायचं असतं.', 'Ignoring the word "each" — for two people it must be counted twice.'),
      tip: tx(en, 'प्रश्नातील संख्या आणि "प्रत्येकी", "उरले" असे शब्द अधोरेखित करा.', 'Underline the numbers and words like "each" and "left".'),
    }),

    // ───────── दशांश अपूर्णांक ─────────
    decCompare: (q, en) => ({
      idea: tx(en, 'दशांश म्हणजे पैसे: 0.5 रुपया = 50 पैसे, 0.05 रुपया = 5 पैसे. 0.5 हा 0.25 पेक्षा मोठा, कारण 50 पैसे > 25 पैसे.', 'Decimals are like money: ₹0.5 = 50 paise, ₹0.05 = 5 paise. 0.5 is bigger than 0.25 because 50 paise > 25 paise.'),
      easy: tx(en, 'सगळ्यांना शेवटी 0 जोडून दशांश स्थळे सारखी करा (0.5 = 0.500), मग पूर्ण संख्यांसारखी तुलना.', 'Add zeros at the end to make the decimal places equal (0.5 = 0.500), then compare like whole numbers.'),
      trap: tx(en, 'जास्त अंक म्हणजे मोठी संख्या असं समजणे: 0.16 हा 0.5 पेक्षा लहान आहे.', 'Thinking more digits means bigger: 0.16 is smaller than 0.5.'),
      tip: tx(en, 'दशांशानंतरचा पहिला अंक आधी पाहा — बहुतेक तिथेच उत्तर.', 'Look at the first digit after the point first — usually that decides.'),
    }),
    decOrder: (q, en) => ({
      idea: tx(en, 'क्रम लावताना आधी पूर्णांक भाग, तो सारखा असेल तर दशांशानंतरचे अंक डावीकडून.', 'To order, look at the whole part first; if equal, the digits after the point from the left.'),
      easy: tx(en, 'फक्त सर्वांत मोठी आणि सर्वांत लहान शोधा — प्रश्न पहिली व शेवटची विचारतो.', 'Find only the biggest and smallest — the question asks about the first and last.'),
      trap: tx(en, 'दशांश बिंदू एकाखाली एक न ठेवता वजाबाकी करणे.', 'Subtracting without lining up the decimal points.'),
      tip: tx(en, 'वजाबाकी करताना बिंदू एकाखाली एक.', 'Line up the points when subtracting.'),
    }),
    decExpand: (q, en) => ({
      idea: tx(en, 'दशांश बिंदू मध्ये उभा आहे: डावीकडे एकक, दशक; उजवीकडे दशांश (1/10), शतांश (1/100). जसे रुपये आणि पैसे.', 'The decimal point stands in the middle: to its left ones, tens; to its right tenths (1/10), hundredths (1/100). Like rupees and paise.'),
      easy: tx(en, 'स्थानांची नावे काढा: दशक | एकक . दशांश | शतांश — आणि अंक भरा, रिकाम्या जागी 0.', 'Draw the places: tens | ones . tenths | hundredths — fill the digits, 0 in empty places.'),
      trap: tx(en, 'दशांश आणि दशक गोंधळणे (नावं सारखी वाटतात) — दशांश बिंदूनंतर, दशक बिंदूआधी.', 'Mixing up tenths and tens (the names sound alike) — tenths after the point, tens before it.'),
      tip: tx(en, 'आधी बिंदू ठेवा, मग दोन्ही बाजू भरा.', 'Put the point first, then fill both sides.'),
    }),
    decAddSub: (q, en) => ({
      idea: tx(en, 'दशांशांची बेरीज-वजाबाकी पैशांसारखीच: रुपयाखाली रुपया, पैशाखाली पैसा. म्हणून बिंदू एकाखाली एक.', 'Adding decimals is like money: rupees under rupees, paise under paise. So the points go one under the other.'),
      easy: tx(en, 'रिकाम्या जागी 0 लावून सगळ्यांना सारखी दशांश स्थळे द्या, मग पूर्ण संख्यांसारखी क्रिया.', 'Fill empty places with 0 to give equal decimal places, then work like whole numbers.'),
      trap: tx(en, 'संख्या उजवीकडून जुळवणे (बिंदूप्रमाणे नाही) — उत्तर 10 पटीने चुकतं.', 'Aligning numbers from the right instead of by the point — the answer is off by 10 times.'),
      tip: tx(en, 'उत्तरातही तितकीच दशांश स्थळे आहेत का ते पाहा.', 'Check the answer has the same number of decimal places.'),
    }),
    rupee: (q, en) => ({
      idea: tx(en, '100 पैसे = 1 रुपया. म्हणून पैसे लिहायला दशांशानंतर दोन जागा: 5 पैसे = 0.05, 50 पैसे = 0.50.', '100 paise = 1 rupee. So paise take two places after the point: 5 paise = 0.05, 50 paise = 0.50.'),
      easy: tx(en, 'पैसे नेहमी दोन अंकी लिहा (5 → 05), मग रुपयांनंतर बिंदू लावून जोडा.', 'Always write paise as two digits (5 → 05), then join after the rupees with a point.'),
      trap: tx(en, '₹11.5 म्हणजे 11 रुपये 50 पैसे, 5 पैसे नाही — हा पर्याय मुद्दाम असतो.', '₹11.5 means 11 rupees 50 paise, not 5 paise — that option is a trap.'),
      tip: tx(en, 'पैशांचे दोन अंक — लक्षात ठेवा.', 'Two digits for paise — remember.'),
    }),

    // ───────── मापन ─────────
    count: (q, en) => ({
      idea: tx(en, 'मोजण्याची मोठी एककं: 1 डझन = 12, 1 ग्रोस = 12 डझन = 144, 1 दस्ता = 24 कागद, 1 रीम = 20 दस्ते = 480.', 'Big counting units: 1 dozen = 12, 1 gross = 12 dozen = 144, 1 quire = 24 sheets, 1 ream = 20 quires = 480.'),
      easy: tx(en, 'सगळं आधी सुट्ट्या नगांत बदला, क्रिया करा, मग हवं ते एकक.', 'Turn everything into single pieces first, work, then change to the unit asked.'),
      trap: tx(en, 'उत्तर डझनात विचारलं असताना नगांत देणे — तो आकडा पर्यायात असतो.', 'Giving the answer in pieces when dozens are asked — that number is in the options.'),
      tip: tx(en, '12, 144, 24, 480 हे चार आकडे पाठ करा.', 'Learn four numbers: 12, 144, 24, 480.'),
    }),
    measure: (q, en) => ({
      idea: tx(en, 'किलो म्हणजे 1000: 1 कि.ग्रॅ. = 1000 ग्रॅ., 1 लीटर = 1000 मिली, 1 किमी = 1000 मी. लहान आणि मोठं एकक एकत्र असेल तर हातचा 1000 चा.', 'Kilo means 1000: 1 kg = 1000 g, 1 litre = 1000 ml, 1 km = 1000 m. With big and small units together, the carry is 1000.'),
      easy: tx(en, 'सगळं लहान एककात बदला (मिली, ग्रॅ.), क्रिया करा, मग 1000 ने भागून परत मोठ्या एककात.', 'Change all to the small unit (ml, g), work, then divide by 1000 to go back.'),
      trap: tx(en, 'मिली 1000 पेक्षा जास्त झाले तरी लीटर न वाढवणे.', 'Not raising the litres when the ml go past 1000.'),
      tip: tx(en, 'एककं वेगळी असतील तर आधी एकच एकक.', 'Different units? Make them one unit first.'),
    }),
    unitMul: (q, en) => ({
      idea: tx(en, '5 लीटर तेल 100 मिलीच्या बाटल्यांत भरायचं: आधी दोन्ही एकाच एककात आणा (5 लीटर = 5000 मिली), मग भागा.', 'Fill 5 litres into 100 ml bottles: first bring both to one unit (5 litres = 5000 ml), then divide.'),
      easy: tx(en, '1 लीटरमध्ये 100 मिलीच्या 10 बाटल्या — मग 5 लीटरमध्ये 50.', '1 litre holds 10 bottles of 100 ml — so 5 litres hold 50.'),
      trap: tx(en, 'एकक न बदलता 5 ÷ 100 असं करणे.', 'Doing 5 ÷ 100 without changing the unit.'),
      tip: tx(en, '1 मोठ्या एककात किती लहान मावतात ते आधी पाहा.', 'First see how many small ones fit in 1 big unit.'),
    }),
    prefix: (q, en) => ({
      idea: tx(en, 'किलो-हेक्टो-डेका-मूळ एकक-डेसि-सेंटि-मिलि ही शिडी आहे: एक पायरी उतरलं की 10 पट. मीटर, ग्रॅम, लीटर सगळ्यांना हीच शिडी.', 'Kilo-hecto-deca-base-deci-centi-milli is a ladder: each step down is 10 times. Metre, gram and litre all use this ladder.'),
      easy: tx(en, 'दोन एककांमध्ये किती पायऱ्या ते मोजा: 2 पायऱ्या = 100, 3 = 1000.', 'Count the steps between two units: 2 steps = 100, 3 = 1000.'),
      trap: tx(en, 'डेका (10 पट मोठा) आणि डेसि (10 पट लहान) — नावं सारखी, अर्थ उलट.', 'Deca (10 times bigger) and deci (10 times smaller) — similar names, opposite meaning.'),
      tip: tx(en, '"किंग हेन्री डाइड …" सारखी आपली ओळ बनवा: कि-हे-डे-मू-डे-से-मि.', 'Make your own line to remember: ki-he-de-base-de-ce-mi.'),
    }),
    thick: (q, en) => ({
      idea: tx(en, 'गठ्ठ्याची उंची = वस्तूंची संख्या × एकाची जाडी. जसे वह्या एकावर एक ठेवल्या.', 'A stack\'s height = number of items × thickness of one. Like notebooks piled up.'),
      easy: tx(en, 'डझन असतील तर आधी नग (× 12); उत्तर सेमीत हवं असेल तर शेवटी 10 ने भागा.', 'Dozens? Turn into pieces first (× 12); if cm are asked, divide by 10 at the end.'),
      trap: tx(en, 'मिमी आणि सेमी गोंधळणे — 720 मिमी = 72 सेमी.', 'Mixing mm and cm — 720 mm = 72 cm.'),
      tip: tx(en, 'उत्तराचं एकक आधी पाहा.', 'Check the unit of the answer first.'),
    }),
    convert: (q, en) => ({
      idea: tx(en, 'एकक बदलणं म्हणजे तेच अंतर/वजन वेगळ्या मापाने सांगणं: 1 मी = 100 सेमी, 1 सेमी = 10 मिमी. पाव = 1/4, अर्धा = 1/2, दीड = 1½.', 'Changing units is saying the same length/weight with a different measure: 1 m = 100 cm, 1 cm = 10 mm. Quarter = 1/4, half = 1/2, one and a half = 1½.'),
      easy: tx(en, 'मोठ्यातून लहान एककात जाताना गुणा, लहानातून मोठ्यात जाताना भागा.', 'Big unit to small: multiply; small to big: divide.'),
      trap: tx(en, 'गुणाकाराऐवजी भागाकार (किंवा उलट) केल्याने उत्तर 100 पट चुकतं.', 'Dividing instead of multiplying (or the reverse) makes the answer 100 times off.'),
      tip: tx(en, 'उत्तराचा आकडा मोठा हवा की लहान, ते आधी अंदाजाने ठरवा.', 'Guess first whether the answer should be a bigger or smaller number.'),
    }),
    massStory: (q, en) => ({
      idea: tx(en, 'वजनाच्या शाब्दिक उदाहरणात कि.ग्रॅ. आणि ग्रॅ. मिसळलेले असतात. सगळं ग्रॅममध्ये बदललं की सरळ बेरीज-वजाबाकी होते.', 'Weight word problems mix kg and g. Turn everything into grams and it becomes plain adding and subtracting.'),
      easy: tx(en, '1 कि.ग्रॅ. 550 ग्रॅ. = 1550 ग्रॅ. — कि.ग्रॅ. च्या आकड्यापुढे ग्रॅम तीन अंकी लिहा.', '1 kg 550 g = 1550 g — write the grams as three digits after the kg number.'),
      trap: tx(en, '1 कि.ग्रॅ. 50 ग्रॅ. = 1050 ग्रॅ., 150 नाही — शून्य विसरू नका.', '1 kg 50 g = 1050 g, not 150 — do not lose the zero.'),
      tip: tx(en, 'शेवटी उत्तर परत कि.ग्रॅ.–ग्रॅ. मध्ये पर्यायांसारखं लिहा.', 'Finally write the answer back in kg–g like the options.'),
    }),
  });

  // ───────── विभाज्यता, मूळ संख्या ─────────
  E.teachAdd({
    divisors: (q, en) => ({
      idea: tx(en, '36 लाडू समान रांगांत लावायचे: 1 रांग 36, 2 रांगा 18, 3 रांगा 12, 4 रांगा 9, 6 रांगा 6. प्रत्येक रांगांची संख्या म्हणजे एक विभाजक — म्हणून विभाजक जोडीने येतात.', 'Arrange 36 sweets in equal rows: 1 row of 36, 2 of 18, 3 of 12, 4 of 9, 6 of 6. Each number of rows is a divisor — so divisors come in pairs.'),
      easy: tx(en, '1 पासून भागत जा आणि जोडी लिहा; जोडीतले दोन आकडे एकमेकांना भेटले की थांबा.', 'Divide from 1 upwards and write the pairs; stop when the pair meets in the middle.'),
      trap: tx(en, '1 आणि ती संख्या स्वतः हेही विभाजक आहेत — त्यांना मोजायला विसरू नका. वर्गसंख्येत मधला विभाजक (6 × 6) एकदाच मोजा.', '1 and the number itself are divisors too — do not forget them. In a square number count the middle divisor (6 × 6) once.'),
      tip: tx(en, 'जोड्या लिहा, मग मोजा — काहीही सुटत नाही.', 'Write the pairs, then count — nothing is missed.'),
    }),
    divisible: (q, en) => ({
      idea: tx(en, 'मोठी संख्या न भागता "भाग जातो का" हे ओळखायच्या कसोट्या: 2 — शेवटचा अंक सम; 5 — शेवटी 0 किंवा 5; 10 — शेवटी 0; 3 आणि 9 — अंकांची बेरीज 3/9 ने भागते; 4 — शेवटचे दोन अंक 4 ने भागतात.', 'Tests to know "does it divide" without dividing: 2 — last digit even; 5 — ends in 0 or 5; 10 — ends in 0; 3 and 9 — digit sum divisible by 3/9; 4 — last two digits divisible by 4.'),
      easy: tx(en, 'अंकांची बेरीज मोठी आली तर तिचीही पुन्हा बेरीज करा (33 → 6).', 'If the digit sum is big, add its digits again (33 → 6).'),
      trap: tx(en, '3 ची कसोटी फक्त शेवटच्या अंकावर लावणे — 3 साठी सगळ्या अंकांची बेरीज लागते.', 'Using only the last digit for 3 — the test for 3 needs the sum of all digits.'),
      tip: tx(en, 'प्रत्येक पर्यायाची अंक-बेरीज मनात करा — भागाकार नको.', 'Add each option\'s digits in your head — no division needed.'),
    }),
    multNth: (q, en) => ({
      idea: tx(en, '14 च्या पटी म्हणजे 14 चा पाढा: 14, 28, 42, 56… पाढ्यात 4 थी संख्या = 14 × 4.', 'Multiples of 14 are its table: 14, 28, 42, 56… The 4th one = 14 × 4.'),
      easy: tx(en, 'n वी संख्या = संख्या × n — पाढा लिहायची गरज नाही.', 'The nth one = number × n — no need to write the table.'),
      trap: tx(en, 'पहिली पट 0 समजणे — पहिली पट ती संख्या स्वतःच.', 'Taking 0 as the first multiple — the first multiple is the number itself.'),
      tip: tx(en, 'एक गुणाकार — 5 सेकंद.', 'One multiplication — 5 seconds.'),
    }),
    primePair: (q, en) => ({
      idea: tx(en, 'जोडमूळ = दोन्ही मूळ संख्या आणि फरक 2 (11, 13). सहमूळ = दोघांना 1 शिवाय दुसरा सामाईक विभाजक नाही (8, 9) — त्या मूळ असायलाच हव्या असं नाही.', 'Twin primes = both prime with a difference of 2 (11, 13). Co-primes = no common divisor except 1 (8, 9) — they need not be prime.'),
      easy: tx(en, 'दोन्ही सम असतील तर 2 सामाईक — लगेच सहमूळ नाहीत.', 'If both are even, 2 is common — at once not co-prime.'),
      trap: tx(en, 'सहमूळ संख्या मूळच असल्या पाहिजेत असं समजणे — 8 व 9 सहमूळ आहेत.', 'Thinking co-primes must be primes — 8 and 9 are co-prime.'),
      tip: tx(en, 'फरक 2 आणि दोन्ही मूळ? → जोडमूळ. सामाईक विभाजक फक्त 1? → सहमूळ.', 'Difference 2 and both prime? → twin. Only 1 in common? → co-prime.'),
    }),
    primeCount: (q, en) => ({
      idea: tx(en, 'मूळ संख्येला फक्त दोन विभाजक: 1 आणि ती स्वतः. 1 ला एकच विभाजक, म्हणून 1 मूळही नाही, संयुक्तही नाही.', 'A prime has exactly two divisors: 1 and itself. 1 has only one, so 1 is neither prime nor composite.'),
      easy: tx(en, 'हे आकडे पाठ करा: 1–10 मध्ये 4, 1–20 मध्ये 8, 1–30 मध्ये 10, 1–50 मध्ये 15, 1–100 मध्ये 25 मूळ संख्या.', 'Learn these: 4 primes in 1–10, 8 in 1–20, 10 in 1–30, 15 in 1–50, 25 in 1–100.'),
      trap: tx(en, 'संयुक्त संख्या मोजताना 1 सुद्धा मोजणे — संयुक्त = एकूण − मूळ − 1.', 'Counting 1 among composites — composites = total − primes − 1.'),
      tip: tx(en, 'पाठ असलेले आकडे वापरा — मोजायची गरज नाही.', 'Use the numbers you learnt — no counting.'),
    }),
    squareCount: (q, en) => ({
      idea: tx(en, 'वर्गसंख्या = एखादी संख्या × तीच: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100. चौरसात मांडता येणारे ठिपके.', 'A square number = a number × itself: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100. Dots that make a square.'),
      easy: tx(en, '1 ते 10 चे वर्ग एका ओळीत लिहा, मग अट लावून मोजा.', 'Write the squares of 1 to 10 in a row, then count those that fit the condition.'),
      trap: tx(en, '1 ही सुद्धा वर्गसंख्या (1 × 1) — ती विसरू नका.', '1 is also a square (1 × 1) — do not forget it.'),
      tip: tx(en, 'वर्गांची ओळ पाठ असली की प्रश्न 10 सेकंदांत.', 'With the squares learnt, 10 seconds.'),
    }),
    triNum: (q, en) => ({
      idea: tx(en, 'त्रिकोणी संख्या = ठिपक्यांचा त्रिकोण: 1, 3, 6, 10, 15 … म्हणजे 1, 1+2, 1+2+3 … वर्गसंख्येचा एकक अंक फक्त 0, 1, 4, 5, 6, 9 असतो.', 'Triangular numbers make a triangle of dots: 1, 3, 6, 10, 15 … i.e. 1, 1+2, 1+2+3 … A square number ends only in 0, 1, 4, 5, 6, 9.'),
      easy: tx(en, 'n वी त्रिकोणी संख्या = n × (n + 1) ÷ 2. उदा. 10 वी = 10 × 11 ÷ 2 = 55.', 'The nth triangular number = n × (n + 1) ÷ 2. E.g. the 10th = 10 × 11 ÷ 2 = 55.'),
      trap: tx(en, '2, 3, 7, 8 ने संपणारी संख्या कधीच पूर्ण वर्ग नसते.', 'A number ending in 2, 3, 7 or 8 is never a perfect square.'),
      tip: tx(en, 'सूत्र वापरा: बेरीज लिहीत बसू नका.', 'Use the formula: do not write out the sum.'),
    }),
  });

  // ───────── नफा-तोटा, शेकडेवारी, व्याज ─────────
  E.teachAdd({
    profit2: (q, en) => ({
      idea: tx(en, 'खरेदीपेक्षा जास्त किमतीला विकलं तर नफा, कमी किमतीला विकलं तर तोटा. खराब झालेला माल विकता येत नाही, पण त्याचे पैसे खरेदीत आधीच गेले.', 'Sell for more than you paid — profit; for less — loss. Spoiled goods cannot be sold, but their cost was already paid.'),
      easy: tx(en, 'तीन ओळी: एकूण खरेदी, एकूण विक्री (फक्त चांगल्या मालाची), फरक.', 'Three lines: total cost, total sale (good items only), difference.'),
      trap: tx(en, 'खराब माल वजा न करता सगळ्यांची विक्री मोजणे; किंवा नफा-तोटा उलटा लिहिणे — दोन्ही पर्यायात.', 'Counting the sale of all items without removing spoiled ones; or swapping profit and loss — both in the options.'),
      tip: tx(en, 'डझन असेल तर आधी नग करा (× 12).', 'Dozens? Turn into pieces first (× 12).'),
    }),
    pct: (q, en) => ({
      idea: tx(en, 'टक्के = 100 पैकी किती. 45% मुली म्हणजे प्रत्येक 100 पैकी 45. 80 मुलांत किती? 80 × 45 ÷ 100.', 'Percent = how many out of 100. 45% girls means 45 in every 100. How many in 80? 80 × 45 ÷ 100.'),
      easy: tx(en, '10% म्हणजे एक शून्य काढा, 5% म्हणजे त्याचा अर्धा, 1% म्हणजे दोन शून्य काढा — यांनी कोणताही टक्का बनवा.', '10% means drop one zero, 5% is half of that, 1% means drop two zeros — build any percent from these.'),
      trap: tx(en, 'दोन्ही टक्के आधी मिळवून (45% + 70%) एकूण विद्यार्थ्यांवर लावणे — शाळा वेगवेगळ्या आहेत.', 'Adding the two percents first (45% + 70%) and applying to all — the schools are different.'),
      tip: tx(en, 'प्रत्येक गटाचे टक्के वेगळे काढा, मग बेरीज.', 'Work each group\'s percent separately, then add.'),
    }),
    cancel: (q, en) => ({
      idea: tx(en, 'तिकीट रद्द केलं की कंपनी काही टक्के रक्कम ठेवून घेते — तेच आपलं नुकसान. उरलेली रक्कम परत मिळते.', 'When a ticket is cancelled, the company keeps some percent — that is our loss. The rest is returned.'),
      easy: tx(en, '10% = एक शून्य काढा; 20% = त्याचे दुप्पट.', '10% = drop a zero; 20% = double that.'),
      trap: tx(en, 'परत मिळालेली रक्कम आणि नुकसान गोंधळणे — प्रश्न कोणतं विचारतो ते पाहा.', 'Mixing up the money returned and the loss — check which one is asked.'),
      tip: tx(en, 'नुकसान + परत मिळालेले = तिकीट — हे तपासून पाहा.', 'Check: loss + returned = ticket price.'),
    }),
    si: (q, en) => ({
      idea: tx(en, 'सरळव्याज म्हणजे दरवर्षी मुद्दलावर तेवढंच व्याज. ₹100 वर 4% म्हणजे दरवर्षी ₹4.', 'Simple interest is the same interest on the principal every year. 4% on ₹100 is ₹4 a year.'),
      easy: tx(en, 'एका वर्षाचं व्याज आधी काढा, मग वर्षांनी गुणा — सूत्राची गरजच नाही.', 'Find one year\'s interest first, then multiply by the years — no formula needed.'),
      trap: tx(en, 'रास (मुद्दल + व्याज) आणि व्याज गोंधळणे.', 'Confusing the amount (principal + interest) with the interest.'),
      tip: tx(en, 'व्याज = मुद्दल × दर × वर्षे ÷ 100 — कोणताही एक माहीत नसेल तर तो या सूत्रातून.', 'Interest = P × R × T ÷ 100 — any one unknown comes from it.'),
    }),
    si2: (q, en) => ({
      idea: tx(en, 'मुद्दल शोधायचं: व्याज, दर, वर्षे माहीत आहेत. एका वर्षाचं व्याज = एकूण व्याज ÷ वर्षे; ते मुद्दलाचे दर% आहे.', 'Find the principal: interest, rate and years are known. One year\'s interest = total ÷ years; that is rate% of the principal.'),
      easy: tx(en, '10% दर असेल तर मुद्दल = एका वर्षाचं व्याज × 10.', 'At 10%, principal = one year\'s interest × 10.'),
      trap: tx(en, 'वर्षांनी न भागता व्याजावरून थेट मुद्दल काढणे.', 'Getting the principal straight from the interest without dividing by the years.'),
      tip: tx(en, 'उत्तर तपासा: मुद्दल × दर × वर्षे ÷ 100 = दिलेलं व्याज.', 'Check: P × R × T ÷ 100 = the given interest.'),
    }),
  });

  // ───────── व्यवहारी उदाहरणे ─────────
  E.teachAdd({
    notesQuire: (q, en) => ({
      idea: tx(en, '1 दस्ता = 24 कागद, 1 रीम = 20 दस्ते = 480 कागद. एका फाईलला एक दस्ता लागत असेल तर फाईली = दस्ते.', '1 quire = 24 sheets, 1 ream = 20 quires = 480 sheets. If one file takes a quire, files = quires.'),
      easy: tx(en, 'सगळं दस्त्यांत बदला: रीम × 20.', 'Turn everything into quires: reams × 20.'),
      trap: tx(en, 'कागद (480) हाच उत्तर म्हणून निवडणे — प्रश्न फाईली विचारतो.', 'Choosing the sheets (480) — the question asks for files.'),
      tip: tx(en, 'एकक पाहा: कागद, दस्ते की रीम.', 'Watch the unit: sheets, quires or reams.'),
    }),
    wordStory: (q, en) => ({
      idea: tx(en, 'शाब्दिक उदाहरणात एक शब्द क्रिया ठरवतो: "एकूण/मिळून/जास्त" → बेरीज; "फरक/कमी/उरले" → वजाबाकी; "प्रत्येकी" → गुणाकार; "वाटले" → भागाकार.', 'In a word problem one word decides the operation: "total/together/more" → add; "difference/less/left" → subtract; "each" → multiply; "shared" → divide.'),
      easy: tx(en, 'उत्तराचा अंदाज आधी करा (हजारात पूर्णांक करून) — दूरचे पर्याय बाद.', 'Estimate first (round to thousands) — far-off options are out.'),
      trap: tx(en, '"जास्त" पाहून वजाबाकी करणे: "ब मध्ये अ पेक्षा जास्त" म्हणजे अ + जास्त.', 'Seeing "more" and subtracting: "B has more than A" means A + more.'),
      tip: tx(en, 'क्रिया ठरवणारा शब्द आधी अधोरेखित करा.', 'Underline the operation word first.'),
    }),
    wheels: (q, en) => ({
      idea: tx(en, 'सगळी वाहनं आधी तीनचाकी आहेत असं समजा. मग उरलेली चाकं म्हणजे चारचाकींची जादा चाकं.', 'First pretend every vehicle is a three-wheeler. The extra wheels left over belong to the four-wheelers.'),
      easy: tx(en, 'माहीत असलेल्या वाहनांची चाकं वजा करा, उरलेली ÷ 4 (किंवा ÷ 2).', 'Take away the known vehicles\' wheels; divide the rest by 4 (or 2).'),
      trap: tx(en, 'उरलेली चाकं (32) हेच उत्तर म्हणून निवडणे — ती वाहनं नाहीत.', 'Choosing the leftover wheels (32) — those are not vehicles.'),
      tip: tx(en, 'उत्तर तपासा: सगळ्या वाहनांची चाकं मिळवून दिलेली संख्या आली का.', 'Check: do all the wheels add to the given number?'),
    }),
    unitary: (q, en) => ({
      idea: tx(en, 'एकमान पद्धत: आधी एकाची किंमत, मग हव्या तितक्यांची. 17 पिशव्यांची किंमत माहीत → 1 ची → 13 ची.', 'The unitary method: first the price of one, then of as many as you need. 17 bags → 1 bag → 13 bags.'),
      easy: tx(en, 'गुणाकार-भागाकार एकत्र: किंमत × हवी संख्या ÷ दिलेली संख्या.', 'All in one: price × wanted ÷ given.'),
      trap: tx(en, 'एकाची किंमत (मधलं उत्तर) हेच अंतिम उत्तर म्हणून निवडणे.', 'Choosing the price of one (the middle step) as the final answer.'),
      tip: tx(en, 'आधी एकाची — हे पायरी कधीच वगळू नका.', 'One first — never skip that step.'),
    }),
    notes: (q, en) => ({
      idea: tx(en, 'नोटा बदलल्या तरी रक्कम तीच. म्हणून आधी एकूण रक्कम, मग नव्या नोटेच्या किमतीने भागा.', 'Changing notes keeps the total the same. So find the total first, then divide by the new note\'s value.'),
      easy: tx(en, 'प्रत्येक जुन्या नोटेत किती नव्या नोटा बसतात ते मनात मोजा आणि मिळवा.', 'Count how many new notes fit in each old note and add them up.'),
      trap: tx(en, 'नोटांची संख्या आणि रक्कम गोंधळणे (800 नोटा नव्हे, ₹800).', 'Mixing up the number of notes and the amount (not 800 notes but ₹800).'),
      tip: tx(en, 'एकूण रक्कम ÷ नव्या नोटेची किंमत.', 'Total ÷ the new note\'s value.'),
    }),
    serial: (q, en) => ({
      idea: tx(en, '5 ते 9 क्रमांकाच्या नोटा किती? 5, 6, 7, 8, 9 = 5 नोटा, म्हणजे 9 − 5 + 1. दोन्ही टोकांच्या नोटा मोजायच्या.', 'How many notes numbered 5 to 9? 5, 6, 7, 8, 9 = 5 notes, i.e. 9 − 5 + 1. Both end notes count.'),
      easy: tx(en, 'शेवटचा − पहिला + 1 = नोटा; मग नोटा × किंमत = रक्कम.', 'Last − first + 1 = notes; then notes × value = amount.'),
      trap: tx(en, '+1 विसरणे — एक नोट कमी मोजली जाते (69 ऐवजी 70).', 'Forgetting +1 — one note short (69 instead of 70).'),
      tip: tx(en, '+1 कधीच विसरू नका.', 'Never forget the +1.'),
    }),
    trees: (q, en) => ({
      idea: tx(en, 'तार एका ठिकाणी कापली की 2 तुकडे, 2 ठिकाणी कापली की 3. म्हणजे तुकडे = कापलेली ठिकाणं + 1. रस्त्याच्या दोन्ही टोकांना झाडं लावली तर झाडं = अंतरं + 1.', 'Cut a wire once → 2 pieces; twice → 3. So pieces = cuts + 1. Trees at both ends of a road: trees = gaps + 1.'),
      easy: tx(en, 'छोटं चित्र काढा: 3–4 रेषा काढून मोजा, मग नियम लावा.', 'Draw a small picture: 3–4 lines, count, then apply the rule.'),
      trap: tx(en, 'कापलेल्या ठिकाणांनी थेट भागणे (25 ÷ 4) — तुकडे एक जास्त असतात.', 'Dividing by the cuts directly (25 ÷ 4) — there is one more piece.'),
      tip: tx(en, 'कापणी → +1; गोल रस्ता (टोकं जुळलेली) → अंतरं = झाडं.', 'Cuts → +1; a closed loop → gaps = trees.'),
    }),
    expr: (q, en) => ({
      idea: tx(en, 'अक्षर म्हणजे माहीत नसलेली संख्या. दर × वेळ = एकूण, आकडा अक्षराच्या आधी लिहितात: 3 × क्ष = 3क्ष.', 'A letter is an unknown number. Rate × time = total; the number is written before the letter: 3 × x = 3x.'),
      easy: tx(en, 'प्रत्येक व्यक्तीचं काम वेगळं लिहा, मग "+" ने जोडा.', 'Write each person\'s work separately, then join with "+".'),
      trap: tx(en, 'अक्षर आणि आकडे अदलाबदल करणे (3म ऐवजी 3क्ष) — कोणाचा दर कोणता ते नीट पाहा.', 'Swapping letters and numbers (3m instead of 3x) — match each person\'s rate carefully.'),
      tip: tx(en, 'वेगवेगळी अक्षरं एकत्र होत नाहीत: 3क्ष + 6म असंच राहतं.', 'Different letters do not combine: 3x + 6m stays as it is.'),
    }),
  });

  // ───────── वेळ व दिनदर्शिका ─────────
  const weekDays = en => tx(en, '7 दिवसांनी तोच वार परत येतो. म्हणून दिवस 7 ने भागा — बाकी जेवढी, तेवढे वार पुढे (किंवा मागे).', 'The same weekday comes back every 7 days. So divide the days by 7 — the remainder is how many weekdays forward (or back).');
  E.teachAdd({
    festDay: (q, en) => ({
      idea: weekDays(en),
      easy: tx(en, 'आधी महिन्याची 1 तारीख कोणत्या वाराची ते काढा. 31 दिवसांच्या महिन्यात पहिले 3 वार 5 वेळा येतात, 30 दिवसांत पहिले 2.', 'First find the weekday of the 1st. In a 31-day month the first 3 weekdays come 5 times; in 30 days the first 2.'),
      trap: tx(en, 'मागे जाताना वार उलट मोजायचे — पुढे मोजले तर उत्तर चुकतं.', 'Going back, count the weekdays backwards — counting forward gives the wrong answer.'),
      tip: tx(en, '7 च्या पटीत दिवस सोडून द्या; फक्त बाकी मोजा.', 'Drop the multiples of 7; count only the remainder.'),
    }),
    timeUnits: (q, en) => ({
      idea: tx(en, '1 तास = 60 मिनिटे, 1 मिनिट = 60 सेकंद. पाव तास = 15 मिनिटे, अर्धा = 30, पाऊण = 45.', '1 hour = 60 minutes, 1 minute = 60 seconds. A quarter hour = 15 minutes, half = 30, three quarters = 45.'),
      easy: tx(en, 'सेकंदांचे मिनिटे: शेवटचा 0 काढा आणि 6 ने भागा (780 → 78 ÷ 6 = 13).', 'Seconds to minutes: drop the last 0 and divide by 6 (780 → 78 ÷ 6 = 13).'),
      trap: tx(en, 'वेळेत 100 नाही, 60 चा हातचा — 1 तास 70 मिनिटे असं लिहीत नाहीत.', 'Time carries at 60, not 100 — you never write 1 hour 70 minutes.'),
      tip: tx(en, '15, 30, 45 हे तीन आकडे लक्षात ठेवा.', 'Remember 15, 30, 45.'),
    }),
    dayTime: (q, en) => ({
      idea: tx(en, 'रात्रीतून सकाळपर्यंतचा वेळ एकदम काढू नका: रात्री 12 पर्यंत आणि 12 पासून सकाळपर्यंत असे दोन तुकडे करा.', 'Do not jump from night to morning at once: split into two parts — up to midnight, and from midnight to the morning.'),
      easy: tx(en, '24 तासांच्या घड्याळात दुपारनंतरच्या वेळेत 12 मिळवा (3 PM = 15:00) — मग सरळ वजाबाकी.', 'On the 24-hour clock add 12 to afternoon times (3 PM = 15:00) — then just subtract.'),
      trap: tx(en, 'रात्री 9 ते सकाळी 5 = 5 − 9 असं करणे — उलटी वजाबाकी.', 'Doing 5 − 9 for 9 PM to 5 AM — a backwards subtraction.'),
      tip: tx(en, 'वेळ रेषा काढा: सुरुवात → 12 → शेवट.', 'Draw a time line: start → 12 → end.'),
    }),
    clockPair: (q, en) => ({
      idea: tx(en, 'घड्याळात मोठा काटा मिनिटे दाखवतो (अंक × 5), लहान काटा तास. लहान काटा दोन अंकांच्या मध्ये असेल तर आधीचा अंक हा तास.', 'On a clock the long hand shows minutes (number × 5), the short hand the hour. If the short hand is between two numbers, the earlier number is the hour.'),
      easy: tx(en, 'मोठ्या काट्याचा अंक × 5 = मिनिटे; मग पुढे/मागे गेलेली मिनिटे मिळवा.', 'Long-hand number × 5 = minutes; then add the minutes moved.'),
      trap: tx(en, 'दोन काटे उलट वाचणे — 4:50 ऐवजी 10:20.', 'Reading the two hands the wrong way round — 10:20 instead of 4:50.'),
      tip: tx(en, 'आधी लहान काटा (तास), मग मोठा (मिनिटे).', 'Short hand first (hour), then long (minutes).'),
    }),
    time: (q, en) => ({
      idea: tx(en, 'वेळ मिळवताना तास तासांत, मिनिटे मिनिटांत. मिनिटे 60 झाली की 1 तास पुढे.', 'Adding time: hours with hours, minutes with minutes. When minutes reach 60, one hour moves up.'),
      easy: tx(en, 'आधी पूर्ण तास मिळवा, मग मिनिटे — 05:15 + 5 तास = 10:15, + 50 मिनिटे = 11:05.', 'Add whole hours first, then minutes — 05:15 + 5 h = 10:15, + 50 min = 11:05.'),
      trap: tx(en, '10:65 असं उत्तर लिहिणे — 65 मिनिटे = 1 तास 5 मिनिटे.', 'Writing 10:65 — 65 minutes = 1 hour 5 minutes.'),
      tip: tx(en, 'दोन टप्प्यांत: तास, मग मिनिटे.', 'Two steps: hours, then minutes.'),
    }),
    clock: (q, en) => ({
      idea: tx(en, 'मोठा काटा एका अंकावरून पुढच्यावर गेला की 5 मिनिटे. 12 वर असेल तर बरोबर तास.', 'The long hand moving one number is 5 minutes. On 12 it is exactly the hour.'),
      easy: tx(en, 'घड्याळातील वेळ आधी लिहा, मग दिलेली मिनिटे मिळवा/वजा करा.', 'Write the clock\'s time first, then add or subtract the given minutes.'),
      trap: tx(en, 'लहान काटा दोन अंकांच्या मध्ये असताना पुढचा अंक तास म्हणून घेणे.', 'Taking the next number as the hour when the short hand is between two numbers.'),
      tip: tx(en, '60 ओलांडलं की तास 1 ने वाढवा.', 'Crossing 60? Raise the hour by 1.'),
    }),
    cal5: (q, en) => ({
      idea: tx(en, '28 दिवसांत प्रत्येक वार बरोबर 4 वेळा येतो. उरलेले 2 किंवा 3 दिवस ज्या वारांचे, तेच वार 5 वेळा येतात — आणि ते महिन्याच्या पहिल्या तारखेपासून सुरू होतात.', 'In 28 days every weekday comes exactly 4 times. The 2 or 3 extra days\' weekdays come 5 times — starting from the 1st of the month.'),
      easy: tx(en, '1 तारखेचा वार शोधा; 30 दिवस → तो व पुढचा; 31 दिवस → तो व पुढचे दोन.', 'Find the 1st\'s weekday; 30 days → it and the next; 31 days → it and the next two.'),
      trap: tx(en, 'दिलेल्या तारखेचाच वार 5 वेळा येतो असं समजणे.', 'Assuming the given date\'s weekday is the one that comes 5 times.'),
      tip: tx(en, 'महिन्यात किती दिवस ते आधी पाहा (28/29/30/31).', 'Check the month length first (28/29/30/31).'),
    }),
    calendar: (q, en) => ({
      idea: weekDays(en),
      easy: tx(en, 'महिन्यांचे दिवस 7 ने भागून फक्त बाकी मिळवा: 31 → 3, 30 → 2, 28 → 0, 29 → 1. मग बाक्यांची बेरीज.', 'Divide each month\'s days by 7 and keep only the remainder: 31 → 3, 30 → 2, 28 → 0, 29 → 1. Then add the remainders.'),
      trap: tx(en, 'लीप वर्षात फेब्रुवारी 29 दिवसांचा — तो 28 धरला तर वार एकाने चुकतो.', 'In a leap year February has 29 days — taking 28 makes the weekday one off.'),
      tip: tx(en, 'पहिल्या दिवसाचे उरलेले दिवस + मधले महिने + शेवटची तारीख — एवढेच मोजा.', 'Count: the rest of the first month + the months between + the last date.'),
    }),
    dateValid: (q, en) => ({
      idea: tx(en, 'प्रत्येक महिन्यात दिवस ठरलेले: एप्रिल, जून, सप्टेंबर, नोव्हेंबर — 30; फेब्रुवारी 28 (लीप वर्षी 29); बाकी 31. म्हणून 31 सप्टेंबर ही तारीख नसते.', 'Every month has fixed days: April, June, September, November — 30; February 28 (29 in a leap year); the rest 31. So 31 September does not exist.'),
      easy: tx(en, 'लीप वर्ष: 4 ने भाग जातो; पण 100 ने भाग जात असेल तर 400 ने सुद्धा जायला हवा (2000 लीप, 1900 नाही).', 'Leap year: divisible by 4; but if divisible by 100 it must also divide by 400 (2000 is leap, 1900 is not).'),
      trap: tx(en, '29 फेब्रुवारीचा वाढदिवस दर 4 वर्षांनी येतो — जन्माचं वर्ष मोजू नका.', 'A 29 February birthday comes every 4 years — do not count the birth year.'),
      tip: tx(en, 'मुठीवरच्या उंचवट्यांनी 31 दिवसांचे महिने मोजा.', 'Count the 31-day months on your knuckles.'),
    }),
  });

  // ───────── भूमिती, परिमिती व क्षेत्रफळ, माहितीचे वाचन, आकृतिबंध ─────────
  E.teachAdd({
    solidPair: (q, en) => ({
      idea: tx(en, 'घनाकृतीचे तीन भाग: पृष्ठ (सपाट बाजू), कडा (दोन पृष्ठे जिथे मिळतात ती रेषा), शिरोबिंदू (कोपरा). डबा हातात घेऊन मोजा: 6 पृष्ठे, 12 कडा, 8 कोपरे.', 'A solid has faces (flat sides), edges (where two faces meet) and vertices (corners). Hold a box and count: 6 faces, 12 edges, 8 corners.'),
      easy: tx(en, 'वस्तू आठवा: पेटी = इष्टिकाचिती, फासा = घन, पाईप = दंडगोल, आईसक्रीम कोन = शंकू, चेंडू = गोल.', 'Think of objects: a box = cuboid, a dice = cube, a pipe = cylinder, an ice-cream cone = cone, a ball = sphere.'),
      trap: tx(en, 'गोलाला कडा आणि शिरोबिंदू नसतात; शंकूला 1 शिरोबिंदू.', 'A sphere has no edges or vertices; a cone has 1 vertex.'),
      tip: tx(en, 'घन व इष्टिकाचिती: 6, 12, 8 — हे तीन आकडे पाठ.', 'Cube and cuboid: 6, 12, 8 — learn these three.'),
    }),
    solids: (q, en) => ({
      idea: tx(en, 'घन आणि इष्टिकाचिती दोघांनाही 6 पृष्ठे, 12 कडा, 8 शिरोबिंदू — फरक फक्त एवढा की घनाच्या सगळ्या कडा सारख्या.', 'A cube and a cuboid both have 6 faces, 12 edges, 8 vertices — the cube\'s edges are just all equal.'),
      easy: tx(en, 'पृष्ठे + शिरोबिंदू − कडा = 2 (6 + 8 − 12 = 2) — याने उत्तर तपासा.', 'Faces + vertices − edges = 2 (6 + 8 − 12 = 2) — use it to check.'),
      trap: tx(en, 'कडा आणि शिरोबिंदू यांची अदलाबदल.', 'Swapping edges and vertices.'),
      tip: tx(en, '6–12–8 वापरून लगेच बेरीज/फरक.', 'Use 6–12–8 for any sum or difference.'),
    }),
    star: (q, en) => ({
      idea: tx(en, 'शिरोबिंदू म्हणजे जिथे दोन रेषा मिळून कोपरा होतो. ताऱ्यात बाहेरचे टोक आणि आतले कोपरे दोन्ही शिरोबिंदू.', 'A vertex is where two lines meet to make a corner. In a star, both the outer tips and the inner corners are vertices.'),
      easy: tx(en, 'n टोकांच्या ताऱ्याला 2n शिरोबिंदू.', 'An n-pointed star has 2n vertices.'),
      trap: tx(en, 'फक्त बाहेरची टोकं मोजणे — उत्तर अर्धं येतं.', 'Counting only the outer tips — you get half.'),
      tip: tx(en, 'एका टोकापासून फिरत मोजा आणि सुरुवात खूण करा.', 'Count going round from one tip and mark where you began.'),
    }),
    symPair: (q, en) => ({
      idea: tx(en, 'सममिती रेषेवर कागद दुमडला तर दोन्ही अर्धे हुबेहूब एकमेकांवर बसतात. चौरसाला 4, आयताला 2, वर्तुळाला अगणित सममिती रेषा.', 'Fold along a line of symmetry and the two halves fit exactly. A square has 4, a rectangle 2, a circle countless lines of symmetry.'),
      easy: tx(en, 'मनात आकृती दुमडून पाहा: दोन्ही बाजू सारख्या दिसल्या तर ती सममिती रेषा.', 'Fold the figure in your mind: if both sides match, it is a line of symmetry.'),
      trap: tx(en, 'आयताचे कर्ण सममिती रेषा नाहीत — दुमडल्यावर कोपरे जुळत नाहीत.', 'A rectangle\'s diagonals are not lines of symmetry — the corners do not match when folded.'),
      tip: tx(en, 'अक्षरांत A, M, T, U, V, W, Y — उभी सममिती.', 'Letters A, M, T, U, V, W, Y have a vertical line of symmetry.'),
    }),
    anglePair: (q, en) => ({
      idea: tx(en, 'कोन म्हणजे दोन रेषांमधलं उघडलेपण. काटकोन = 90° (वहीचा कोपरा); त्यापेक्षा लहान लघुकोन, मोठा विशालकोन; सरळ रेषा = 180°.', 'An angle is the opening between two lines. A right angle = 90° (a notebook corner); smaller is acute, bigger is obtuse; a straight line = 180°.'),
      easy: tx(en, 'घड्याळात दोन शेजारच्या अंकांमध्ये 30°. 3 वाजता काटे 3 × 30 = 90°.', 'On a clock two neighbouring numbers are 30° apart. At 3 o\'clock the hands make 3 × 30 = 90°.'),
      trap: tx(en, 'आकृतीत कोन मोजताना मोठे (दोन छोटे मिळून बनलेले) कोन विसरणे.', 'Forgetting the bigger angles made of two small ones when counting.'),
      tip: tx(en, 'वहीचा कोपरा मनात ठेवा — काटकोनाशी तुलना करा.', 'Keep a notebook corner in mind — compare with the right angle.'),
    }),
    countPair: (q, en) => ({
      idea: tx(en, 'आकृतीतील त्रिकोण/आयत मोजताना एकटे लहान, मग दोन मिळून, मग तीन मिळून… असे गट करत मोजा.', 'To count triangles/rectangles, count the single small ones, then those made of two, then of three… in groups.'),
      easy: tx(en, 'एका रेषेवर n बिंदू आणि वर एक शिरोबिंदू असतील तर त्रिकोण = n(n−1)/2.', 'With n points on a base line and one top vertex, triangles = n(n−1)/2.'),
      trap: tx(en, 'मोठी, संपूर्ण आकृती स्वतः एक त्रिकोण/आयत आहे — ती मोजायला विसरणे.', 'Forgetting that the whole big figure is itself one triangle/rectangle.'),
      tip: tx(en, 'प्रत्येक आकाराला क्रमांक देऊन मोजा.', 'Number each shape as you count.'),
    }),
    circlePair: dvT((q, en) => ({
      idea: tx(en, 'केंद्रापासून वर्तुळापर्यंतचं अंतर म्हणजे त्रिज्या; केंद्रातून जाणारी जीवा म्हणजे व्यास = 2 × त्रिज्या. व्यास ही सर्वांत मोठी जीवा.', 'The distance from the centre to the circle is the radius; a chord through the centre is the diameter = 2 × radius. The diameter is the longest chord.'),
      easy: tx(en, 'आयतात सारखी वर्तुळं ओळीत असतील तर आयताची लांबी = वर्तुळांची संख्या × व्यास.', 'Equal circles in a row inside a rectangle: its length = number of circles × diameter.'),
      trap: tx(en, 'त्रिज्या आणि व्यास अदलाबदल — उत्तर दुप्पट किंवा अर्धं.', 'Swapping radius and diameter — the answer doubles or halves.'),
      tip: tx(en, 'प्रश्नात "त्रिज्या" की "व्यास" — आधी गोल करा.', 'Circle the word "radius" or "diameter" first.'),
    })),
    circle: (q, en) => ({
      idea: tx(en, 'वर्तुळात सर्वांत मोठी जीवा व्यास, कारण ती केंद्रातून जाते. व्यास = 2 × त्रिज्या.', 'The longest chord of a circle is the diameter, because it passes through the centre. Diameter = 2 × radius.'),
      easy: tx(en, 'त्रिज्या दिली → दुप्पट करा. कोणतीही दुसरी जीवा व्यासापेक्षा लहान.', 'Radius given → double it. Any other chord is shorter than the diameter.'),
      trap: tx(en, 'दिलेली जीवा (उदा. 14 सेमी) हीच सर्वांत मोठी समजणे.', 'Taking the given chord (e.g. 14 cm) as the longest.'),
      tip: tx(en, '"सर्वांत मोठी जीवा" = व्यास, लगेच.', '"Longest chord" = diameter, at once.'),
    }),
    polyLabel: (q, en) => ({
      idea: tx(en, 'कोनाचं नाव तीन अक्षरांचं: मधलं अक्षर नेहमी शिरोबिंदू. म्हणून कोन डअब = कोन बअड — टोकं उलट करता येतात, मधलं नाही.', 'An angle\'s name has three letters: the middle one is always the vertex. So ∠DAB = ∠BAD — the ends can swap, the middle cannot.'),
      easy: tx(en, 'चौकोनात समोरासमोरचे शिरोबिंदू शेजारी नसतात; शेजारच्या बाजू एक शिरोबिंदू सामाईक ठेवतात.', 'In a quadrilateral opposite vertices are not next to each other; adjacent sides share one vertex.'),
      trap: tx(en, 'शिरोबिंदूचं अक्षर टोकाला ठेवणे (कोन अडब) — तो वेगळा कोन होतो.', 'Putting the vertex letter at an end (∠ADB) — that is a different angle.'),
      tip: tx(en, 'मधलं अक्षर तेच आहे का — एवढं तपासा.', 'Just check the middle letter is the same.'),
    }),
    circlePos: (q, en) => ({
      idea: tx(en, 'केंद्रापासूनचं अंतर त्रिज्येशी तुलना करा: कमी → आत, बरोबर → वर्तुळावर, जास्त → बाहेर.', 'Compare the distance from the centre with the radius: less → inside, equal → on the circle, more → outside.'),
      easy: tx(en, 'व्यास दिला असेल तर आधी 2 ने भागून त्रिज्या काढा.', 'If the diameter is given, halve it first to get the radius.'),
      trap: tx(en, 'व्यासाशी तुलना करणे — त्रिज्येशी करायची असते.', 'Comparing with the diameter — compare with the radius.'),
      tip: tx(en, 'एक तुलना: अंतर ? त्रिज्या.', 'One comparison: distance ? radius.'),
    }),
    figRect2: (q, en) => ({
      idea: tx(en, 'जोड-आकृतीचं क्षेत्रफळ: तिचे आयतांत तुकडे करा आणि प्रत्येकाचं क्षेत्रफळ मिळवा. परिमिती: फक्त बाहेरच्या कडा फिरून मोजा.', 'Area of a combined figure: cut it into rectangles and add their areas. Perimeter: walk round the outside edges only.'),
      easy: tx(en, 'L आकाराची परिमिती = त्याच्याभोवतीच्या मोठ्या आयताची परिमिती.', 'The perimeter of an L shape = the perimeter of the big rectangle around it.'),
      trap: tx(en, 'आतल्या रेषा परिमितीत मोजणे.', 'Counting the inside lines in the perimeter.'),
      tip: tx(en, '"?" बाजू = समोरच्या बाजूंमधील फरक.', 'The "?" side = the difference of the opposite sides.'),
    }),
    gridPerim: (q, en) => ({
      idea: tx(en, 'परिमिती म्हणजे आकृतीभोवती चालत गेलं तर चाललेलं अंतर — फक्त बाहेरच्या कडा.', 'Perimeter is the distance walked around the figure — the outside edges only.'),
      easy: tx(en, 'बाहेरच्या कडा मोजा आणि एका चौरसाच्या बाजूने गुणा.', 'Count the outside edges and multiply by one square\'s side.'),
      trap: tx(en, 'आतल्या (दोन चौरसांच्या मधल्या) रेषा मोजणे.', 'Counting the lines between two squares inside.'),
      tip: tx(en, 'एका कोपऱ्यापासून गोल फिरत मोजा.', 'Count going round from one corner.'),
    }),
    fence: (q, en) => ({
      idea: tx(en, 'कुंपण बागेच्या भोवती — म्हणून परिमिती लागते, क्षेत्रफळ नाही. चार पदरी म्हणजे तार चार वेळा फिरते.', 'A fence goes around the garden — so we need the perimeter, not the area. Four strands means the wire goes round four times.'),
      easy: tx(en, 'चौरसाचं क्षेत्रफळ दिलं असेल तर बाजू = त्याचं वर्गमूळ (64 → 8).', 'If the square\'s area is given, side = its square root (64 → 8).'),
      trap: tx(en, 'क्षेत्रफळ × दर करणे (कुंपणाऐवजी फरशी).', 'Doing area × rate (that is tiles, not a fence).'),
      tip: tx(en, 'परिमिती × पदर × दर.', 'Perimeter × strands × rate.'),
    }),
    tiling: (q, en) => ({
      idea: tx(en, 'फरशी जमिनीवर — म्हणून क्षेत्रफळ लागतं (लांबी × रुंदी). कुंपण भोवती — परिमिती.', 'Tiles cover the floor — so the area is needed (length × breadth). A fence goes around — the perimeter.'),
      easy: tx(en, 'खर्च = क्षेत्रफळ × दर; रुंदी हवी असेल तर क्षेत्रफळ ÷ लांबी.', 'Cost = area × rate; for the breadth, area ÷ length.'),
      trap: tx(en, 'परिमितीने गुणणे — फरशीसाठी चूक.', 'Multiplying by the perimeter — wrong for tiles.'),
      tip: tx(en, 'जमीन/भिंत झाकायची → क्षेत्रफळ; भोवती → परिमिती.', 'Cover a floor/wall → area; go around → perimeter.'),
    }),
    perimStory: (q, en) => ({
      idea: tx(en, 'तार वाकवून आकार बदलला तरी तारेची लांबी बदलत नाही — म्हणजे परिमिती तीच राहते.', 'Bend a wire into a new shape and its length stays the same — so the perimeter stays the same.'),
      easy: tx(en, 'आयतात लांबी + रुंदी = परिमितीचे अर्धे.', 'In a rectangle, length + breadth = half the perimeter.'),
      trap: tx(en, 'अर्धी परिमिती न घेता पूर्ण परिमितीतून लांबी वजा करणे.', 'Subtracting the length from the whole perimeter instead of half of it.'),
      tip: tx(en, 'आधी तारेची लांबी, मग नवा आकार.', 'Wire length first, then the new shape.'),
    }),
    fitCount: (q, en) => ({
      idea: tx(en, 'किती फरशा बसतील: लांबीत किती आणि रुंदीत किती — मग दोन्हींचा गुणाकार. जसं वहीतले चौकोन: ओळी × स्तंभ.', 'How many tiles fit: how many along the length and how many along the breadth — then multiply. Like squares in a notebook: rows × columns.'),
      easy: tx(en, 'आधी सगळं एकाच एककात (मी → सेमी), मग भागाकार.', 'Bring everything to one unit first (m → cm), then divide.'),
      trap: tx(en, 'मीटर आणि सेंटीमीटर मिसळून भागणे — उत्तर 100 पट चुकतं.', 'Dividing with metres and centimetres mixed — the answer is 100 times off.'),
      tip: tx(en, 'क्षेत्रफळ ÷ एका फरशीचं क्षेत्रफळ — असंही तपासता येतं.', 'Check also: area ÷ one tile\'s area.'),
    }),
    picto: (q, en) => ({
      idea: tx(en, 'चित्रालेखात एक चित्र म्हणजे ठरावीक संख्या (उदा. 1 चित्र = 20). म्हणून चित्रे मोजा आणि त्या संख्येने गुणा.', 'In a pictograph one picture stands for a fixed number (e.g. 1 picture = 20). Count the pictures and multiply by that number.'),
      easy: tx(en, 'अर्धं चित्र = अर्धी किंमत.', 'Half a picture = half the value.'),
      trap: tx(en, 'चित्रांची संख्या हेच उत्तर म्हणून निवडणे (7) — गुणायला विसरणे.', 'Choosing the number of pictures (7) — forgetting to multiply.'),
      tip: tx(en, 'आधी "1 चित्र = ?" वाचा.', 'Read "1 picture = ?" first.'),
    }),
    pictoPair: dvT((q, en) => ({
      idea: tx(en, 'एका चित्रालेखावर दोन प्रश्न: आधी प्रत्येक ओळीची किंमत एकदाच काढून ठेवा, मग दोन्ही प्रश्न लगेच.', 'Two questions on one pictograph: work out each row\'s value once, then answer both at once.'),
      easy: tx(en, 'फरक विचारला असेल तर चित्रांचा फरक × प्रमाण — पूर्ण किंमत काढायची गरज नाही.', 'For a difference: difference in pictures × the scale — no need for full values.'),
      trap: tx(en, 'प्रमाण (1 चित्र = ?) प्रत्येक चित्रालेखात वेगळं असू शकतं.', 'The scale (1 picture = ?) can differ in each pictograph.'),
      tip: tx(en, 'ओळींच्या बाजूला किंमत लिहून ठेवा.', 'Write each row\'s value beside it.'),
    })),
    pictoSet: (q, en) => ({
      idea: tx(en, 'एका चित्रालेखावर तीन प्रश्न येतात — म्हणून आधी सगळ्या ओळींच्या किमती एकदाच काढा; वेळ वाचतो.', 'Three questions come on one pictograph — so work out all rows\' values once; it saves time.'),
      easy: tx(en, 'सर्वांत जास्त/कमी विचारलं तर गुणाकार न करता फक्त चित्रे तुलना करा.', 'For most/least, compare the pictures without multiplying.'),
      trap: tx(en, 'अर्धं चित्र पूर्ण मोजणे.', 'Counting a half picture as whole.'),
      tip: tx(en, 'एकदा तक्ता बनवा, तीन उत्तरं.', 'Make the table once, answer three.'),
    }),
    patternPair: (q, en) => ({
      idea: tx(en, 'आकृतिबंध म्हणजे दरवेळी एकाच नियमाने बदलणारी रचना. पहिल्या दोन-तीन आकृतींमध्ये काय वाढतं/फिरतं ते शोधा.', 'A pattern changes by the same rule every time. Find what grows or turns between the first two or three figures.'),
      easy: tx(en, 'संख्या असेल तर लगतच्या पदांतील फरक लिहा; फरकातच नियम दिसतो.', 'With numbers, write the differences between neighbours; the rule shows in the differences.'),
      trap: tx(en, 'फक्त पहिल्या दोन पदांवरून नियम ठरवणे — तिसऱ्यावर तपासा.', 'Deciding the rule from the first two terms only — check it on the third.'),
      tip: tx(en, 'नियम सापडला की तो सगळ्या पदांवर लावून पाहा.', 'Once found, test the rule on every term.'),
    }),
  });
})(typeof window !== 'undefined' ? window : globalThis);
