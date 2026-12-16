const { step, saveBoth, clockFace } = require('./lib.cjs');
const S = (h, x) => ({ h, ...x });
saveBoth([
step('count', 'डझन, ग्रोस, रीम || Dozen, gross, ream', 'सगळे कागदांत बदला || Turn everything into sheets', { title: 'शिल्लक कागद || Sheets left',
  q: '1 रीम कागदांपैकी 2 ग्रोस कागद वापरले. किती डझन कागद शिल्लक राहिले? || Out of 1 ream of paper, 2 gross sheets were used. How many dozen sheets are left?', opts: { A: '24', B: '16', C: '12', D: '18' },
  steps: [
    S('पायरी 1: एकके || Step 1: Units', { board: ['1 रीम = 480 कागद || 1 ream = 480 sheets', '1 ग्रोस = 144 || 1 gross = 144', '1 डझन = 12 || 1 dozen = 12'], again: '1 ग्रोस म्हणजे 12 डझन, म्हणून 12 गुणिले 12, 144. || 1 gross is 12 dozen, so 12 times 12, 144.' }),
    S('पायरी 2: शिल्लक || Step 2: Left', { board: ['480 − 2 × 144 = 480 − 288 = 192', '192 ÷ 12 = 16 डझन || 192 ÷ 12 = 16 dozen'] }) ],
  answer: 'म्हणून बरोबर उत्तर B, 16. || So the right answer is B, 16.' }),
step('measure', 'किलोग्रॅम आणि ग्रॅम || Kilograms and grams', '1000 ग्रॅम = 1 किलोग्रॅम || 1000 g = 1 kg', { title: 'वजनांची बेरीज || Adding weights',
  q: '5 किलोग्रॅम 250 ग्रॅम + 3 किलोग्रॅम 875 ग्रॅम = ? || 5 kg 250 g + 3 kg 875 g = ?', opts: { A: '8 किलोग्रॅम 125 ग्रॅम || 8 kg 125 g', B: '9 किलोग्रॅम 125 ग्रॅम || 9 kg 125 g', C: '9 किलोग्रॅम 25 ग्रॅम || 9 kg 25 g', D: '8 किलोग्रॅम 925 ग्रॅम || 8 kg 925 g' },
  steps: [
    S('पायरी 1: ग्रॅम मिळवा || Step 1: Add the grams', { board: ['250 + 875 = 1125 ग्रॅम || 250 + 875 = 1125 g', '1125 ग्रॅम = 1 किलोग्रॅम 125 ग्रॅम || 1125 g = 1 kg 125 g'], again: '1000 ग्रॅम झाले की त्याचा एक किलोग्रॅम होतो, जसा बेरजेत हातचा. || Every 1000 g becomes 1 kg, like a carry in addition.' }),
    S('पायरी 2: किलोग्रॅम मिळवा || Step 2: Add the kilograms', { board: ['5 + 3 + 1 = 9 किलोग्रॅम || 5 + 3 + 1 = 9 kg', 'उत्तर: 9 किलोग्रॅम 125 ग्रॅम || answer: 9 kg 125 g'] }) ],
  answer: 'म्हणून बरोबर उत्तर B. || So the right answer is B.', trap: 'हातच्याचा 1 किलोग्रॅम विसरला तर पर्याय A. || Forgetting the carried 1 kg gives option A.' }),
step('unitMul', 'मापनात भागाकार || Division in measures', 'आधी एकच एकक करा || Use one unit first', { title: 'किती बाटल्या || How many bottles',
  q: 'एका बाटलीत 250 मिलीलीटर तेल मावते. 2 लीटर तेल भरण्यासाठी किती बाटल्या लागतील? || A bottle holds 250 ml of oil. How many bottles are needed for 2 litres?', opts: { A: '4', B: '8', C: '125', D: '6' },
  steps: [
    S('पायरी 1: लीटरचे मिलीलीटर || Step 1: Litres into ml', { board: ['2 लीटर = 2000 मिलीलीटर || 2 litres = 2000 ml'] }),
    S('पायरी 2: भागा || Step 2: Divide', { board: ['2000 ÷ 250 = 8'], again: '1 लीटर म्हणजे चार 250 च्या बाटल्या. 2 लीटर म्हणजे आठ. || 1 litre fills four 250 ml bottles. 2 litres fill eight.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 8. || So the right answer is B, 8.', trap: 'लीटर आणि मिलीलीटर मिसळून 250 ÷ 2 केले तर 125. || Mixing units and doing 250 ÷ 2 gives 125.' }),
step('prefix', 'किलो, हेक्टो, डेसि, सेंटि, मिलि || Kilo, hecto, deci, centi, milli', 'पायऱ्या दहा दहाच्या || Steps of ten', { title: 'चुकीचे रूपांतर || The wrong conversion',
  q: 'खालीलपैकी चुकीचे विधान कोणते? || Which statement is wrong?', opts: { A: '1 किलोग्रॅम = 1000 ग्रॅम || 1 kilogram = 1000 grams', B: '1 सेंटिलीटर = 100 मिलिलीटर || 1 centilitre = 100 millilitres', C: '1 मीटर = 100 सेंटिमीटर || 1 metre = 100 centimetres', D: '1 डेसिमीटर = 10 सेंटिमीटर || 1 decimetre = 10 centimetres' },
  steps: [
    S('पायरी 1: शिडी || Step 1: The ladder', { board: ['किलो → हेक्टो → डेका → मूळ → डेसि → सेंटि → मिलि || kilo → hecto → deca → base → deci → centi → milli', 'प्रत्येक पायरी 10 पट || each step is 10 times'], again: 'मूळ एकक मीटर, ग्रॅम, लीटर. त्याच्या वर किलो 1000 पट, खाली मिलि 1000 वा भाग. || The base is metre, gram, litre. Kilo above is 1000 times, milli below is one thousandth.' }),
    S('पायरी 2: तपासा || Step 2: Check', { board: ['सेंटि ते मिलि: एक पायरी, 10 पट || centi to milli: one step, 10 times', '1 सेंटिलीटर = 10 मिलिलीटर || 1 centilitre = 10 millilitres'] }) ],
  answer: 'म्हणून चुकीचे विधान B. || So the wrong statement is B.' }),
step('thick', 'जाडी आणि उंची || Thickness and height', 'एकाची जाडी × संख्या || One thickness × the number', { title: 'गठ्ठ्याची उंची || Height of a bundle',
  q: '7 डझन वह्यांचा गठ्ठा आहे. एका वहीची जाडी 10 मिलीमीटर. गठ्ठ्याची उंची किती? || A bundle has 7 dozen notebooks. One notebook is 10 mm thick. How tall is the bundle?', opts: { A: '70 सेमी || 70 cm', B: '84 सेमी || 84 cm', C: '8.4 सेमी || 8.4 cm', D: '840 सेमी || 840 cm' },
  steps: [
    S('पायरी 1: वह्या किती || Step 1: How many notebooks', { board: ['7 × 12 = 84'] }),
    S('पायरी 2: उंची || Step 2: Height', { board: ['84 × 10 मिलीमीटर = 840 मिलीमीटर || 84 × 10 mm = 840 mm', '840 मिलीमीटर = 84 सेंटिमीटर || 840 mm = 84 cm'], again: '10 मिलीमीटर म्हणजे 1 सेंटिमीटर. म्हणून प्रत्येक वही 1 सेंटिमीटर, 84 वह्या 84 सेंटिमीटर. || 10 mm is 1 cm. So each notebook is 1 cm and 84 notebooks are 84 cm.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 84 सेमी. || So the right answer is B, 84 cm.', trap: 'डझन विसरून 7 × 10 केले तर 70. || Forgetting the dozen and doing 7 × 10 gives 70.' }),
step('convert', 'मीटरचे किलोमीटर || Metres into kilometres', '1000 मीटर = 1 किलोमीटर || 1000 m = 1 km', { title: 'रूपांतर || Conversion',
  q: '19,477 मीटर = ? || 19,477 m = ?', opts: { A: '194 किमी 77 मी || 194 km 77 m', B: '19 किमी 477 मी || 19 km 477 m', C: '1 किमी 9477 मी || 1 km 9477 m', D: '1947 किमी 7 मी || 1947 km 7 m' },
  steps: [
    S('पायरी 1: हजाराने भाग || Step 1: Split by thousands', { board: ['19,477 = 19 हजार + 477 || 19,477 = 19 thousand + 477', '= 19 किलोमीटर 477 मीटर || = 19 km 477 m'], again: 'स्वल्पविरामाच्या डावीकडे हजार, म्हणजे किलोमीटर. उजवीकडचे तीन अंक मीटर. || Left of the comma are thousands, that is kilometres. The three digits on the right are metres.' }) ],
  answer: 'म्हणून बरोबर उत्तर B. || So the right answer is B.' }),
step('massStory', 'वजनाचे शाब्दिक उदाहरण || A weight word problem', 'भरलेले − रिकामे || Full − empty', { title: 'आतले तूप || The ghee inside',
  q: 'भरलेल्या डब्याचे वजन 5 किलोग्रॅम 300 ग्रॅम आणि रिकाम्या डब्याचे 750 ग्रॅम आहे. आतल्या तुपाचे वजन किती? || A full tin weighs 5 kg 300 g and the empty tin 750 g. How much does the ghee weigh?', opts: { A: '4 किलोग्रॅम 550 ग्रॅम || 4 kg 550 g', B: '5 किलोग्रॅम 450 ग्रॅम || 5 kg 450 g', C: '4 किलोग्रॅम 450 ग्रॅम || 4 kg 450 g', D: '6 किलोग्रॅम 50 ग्रॅम || 6 kg 50 g' },
  steps: [
    S('पायरी 1: ग्रॅममध्ये || Step 1: In grams', { board: ['5 किलोग्रॅम 300 ग्रॅम = 5300 ग्रॅम || 5 kg 300 g = 5300 g'] }),
    S('पायरी 2: वजा करा || Step 2: Subtract', { board: ['5300 − 750 = 4550 ग्रॅम || 5300 − 750 = 4550 g', '= 4 किलोग्रॅम 550 ग्रॅम || = 4 kg 550 g'], again: 'भरलेला डबा म्हणजे डबा अधिक तूप. डब्याचे वजन काढले की तूप उरते. || The full tin is tin plus ghee. Take away the tin and the ghee is left.' }) ],
  answer: 'म्हणून बरोबर उत्तर A. || So the right answer is A.', trap: 'मिळवले तर पर्याय D. || Adding gives option D.' }),
step('festDay', 'तारखेवरून वार || The day from a date', 'दिवस मोजा, 7 ने भागा || Count the days, divide by 7', { title: '26 जानेवारी ते 15 ऑगस्ट || 26 January to 15 August',
  q: 'एका साध्या वर्षी 26 जानेवारीला शुक्रवार होता. त्याच वर्षी 15 ऑगस्टला कोणता वार? || In an ordinary year, 26 January was a Friday. What day was 15 August that year?', opts: { A: 'बुधवार || Wednesday', B: 'गुरुवार || Thursday', C: 'मंगळवार || Tuesday', D: 'शुक्रवार || Friday' },
  steps: [
    S('पायरी 1: दिवस मोजा || Step 1: Count the days', { board: ['जानेवारी 5, फेब्रुवारी 28, मार्च 31 || January 5, February 28, March 31', 'एप्रिल 30, मे 31, जून 30, जुलै 31, ऑगस्ट 15 || April 30, May 31, June 30, July 31, August 15', 'एकूण 201 || total 201'], again: '26 जानेवारी नंतर जानेवारीचे 27 ते 31, म्हणजे 5 दिवस उरतात. मग प्रत्येक महिना पूर्ण, आणि ऑगस्टचे 15. || After 26 January, 27 to 31 leaves 5 days. Then each full month, and 15 days of August.' }),
    S('पायरी 2: 7 ने भागा || Step 2: Divide by 7', { board: ['201 ÷ 7 = 28, बाकी 5 || 201 ÷ 7 = 28, remainder 5', 'शुक्रवार + 5 = बुधवार || Friday + 5 = Wednesday'], say: ['पूर्ण आठवड्यांनी वार बदलत नाही. फक्त बाकी इतके वार पुढे जा: शनि, रवि, सोम, मंगळ, बुध. || Whole weeks do not change the day. Move only the remainder: Saturday, Sunday, Monday, Tuesday, Wednesday.'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, बुधवार. || So the right answer is A, Wednesday.', trap: '26 जानेवारी हा दिवस मोजू नका. तो सुरुवातीचा दिवस आहे. || Do not count 26 January itself. It is the starting day.' }),
step('timeUnits', 'वेळेची एकके || Units of time', 'पाव 15, अर्धा 30, पाऊण 45 मिनिटे || Quarter 15, half 30, three quarters 45 minutes', { title: 'एकूण मिनिटे || Total minutes',
  q: 'बागेला पाणी घालायला सोमवारी पाऊण तास आणि मंगळवारी सव्वा तास लागला. एकूण किती मिनिटे? || Watering the garden took three quarters of an hour on Monday and one and a quarter hours on Tuesday. How many minutes in all?', opts: { A: '100', B: '90', C: '120', D: '130' },
  steps: [
    S('पायरी 1: मिनिटांत || Step 1: In minutes', { svg: clockFace(12, 45), board: ['पाऊण तास = 45 मिनिटे || three quarters of an hour = 45 minutes', 'सव्वा तास = 60 + 15 = 75 मिनिटे || one and a quarter hours = 60 + 15 = 75 minutes'], again: 'घड्याळात मोठा काटा 12 पासून 9 पर्यंत गेला की पाऊण तास, म्हणजे 45 मिनिटे. || When the big hand goes from 12 to 9, that is three quarters of an hour, 45 minutes.' }),
    S('पायरी 2: बेरीज || Step 2: Add', { board: ['45 + 75 = 120 मिनिटे || 45 + 75 = 120 minutes'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, 120. || So the right answer is C, 120.' }),
step('dayTime', 'दिवस बदलणारी वेळ || Time across midnight', 'रात्री 12 पर्यंत, मग पुढे || Up to midnight, then on', { title: 'किती वेळ झोपला || How long he slept',
  q: 'राहुल रात्री 10:30 ला झोपला आणि सकाळी 6:15 ला उठला. तो किती वेळ झोपला? || Rahul slept at 10:30 at night and woke at 6:15 in the morning. How long did he sleep?', opts: { A: '4 तास 15 मिनिटे || 4 h 15 min', B: '7 तास 45 मिनिटे || 7 h 45 min', C: '8 तास 15 मिनिटे || 8 h 15 min', D: '7 तास 15 मिनिटे || 7 h 15 min' },
  steps: [
    S('पायरी 1: रात्री 12 पर्यंत || Step 1: Up to midnight', { board: ['10:30 ते 12:00 = 1 तास 30 मिनिटे || 10:30 to 12:00 = 1 h 30 min'] }),
    S('पायरी 2: 12 पासून सकाळपर्यंत || Step 2: Midnight to morning', { board: ['12:00 ते 6:15 = 6 तास 15 मिनिटे || 12:00 to 6:15 = 6 h 15 min', 'एकूण 7 तास 45 मिनिटे || total 7 h 45 min'], again: 'रात्री 12 ला दिवस बदलतो. म्हणून वेळ दोन तुकड्यांत मोजा. || The day changes at midnight. So count the time in two pieces.' }) ],
  answer: 'म्हणून बरोबर उत्तर B. || So the right answer is B.', trap: '10:30 मधून 6:15 वजा केले तर 4 तास 15 मिनिटे येतात, ते चूक. || Subtracting 6:15 from 10:30 gives 4 h 15 min, which is wrong.' }),
step('clockPair', 'घड्याळ आणि पुढची वेळ || The clock and a later time', 'तास आणि मिनिटे वेगळी मिळवा || Add hours and minutes separately', { title: 'काही वेळानंतर || After some time',
  q: 'घड्याळात 3 वाजून 40 मिनिटे झाली आहेत. 1 तास 35 मिनिटांनी किती वाजतील? || The clock shows 3:40. What time will it be after 1 hour 35 minutes?', opts: { A: '4:75', B: '5:15', C: '4:15', D: '5:05' },
  steps: [
    S('पायरी 1: घड्याळ वाचा || Step 1: Read the clock', { svg: clockFace(3, 40), say: ['लहान काटा 3 च्या पुढे, मोठा काटा 8 वर, म्हणजे 40 मिनिटे. 3 वाजून 40 मिनिटे. || The small hand is past 3 and the big hand on 8, that is 40 minutes. 3:40.'] }),
    S('पायरी 2: मिळवा || Step 2: Add', { board: ['3 तास + 1 तास = 4 तास || 3 h + 1 h = 4 h', '40 + 35 = 75 मिनिटे = 1 तास 15 मिनिटे || 40 + 35 = 75 min = 1 h 15 min', '4 + 1 = 5, म्हणून 5:15 || 4 + 1 = 5, so 5:15'], again: '60 मिनिटे झाली की एक तास होतो. 75 मिनिटे म्हणजे एक तास आणि 15 मिनिटे. || 60 minutes make an hour. 75 minutes is one hour and 15 minutes.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 5:15. || So the right answer is B, 5:15.', trap: '4:75 अशी वेळ नसते. मिनिटे 60 च्या पुढे गेली की तास वाढवा. || There is no time like 4:75. When minutes pass 60, add an hour.' }),
step('time', 'तास-मिनिटांची वजाबाकी || Subtracting hours and minutes', '1 तास = 60 मिनिटे उसने || Borrow 1 hour = 60 minutes', { title: 'वेळेची वजाबाकी || Time subtraction',
  q: '10 तास 40 मिनिटे − 3 तास 46 मिनिटे = ? || 10 h 40 min − 3 h 46 min = ?', opts: { A: '6 तास 54 मिनिटे || 6 h 54 min', B: '7 तास 6 मिनिटे || 7 h 6 min', C: '7 तास 54 मिनिटे || 7 h 54 min', D: '6 तास 94 मिनिटे || 6 h 94 min' },
  steps: [
    S('पायरी 1: मिनिटे पुरत नाहीत || Step 1: Not enough minutes', { board: ['40 मधून 46 जात नाहीत || 46 cannot come out of 40', '1 तास उसना: 9 तास 100 मिनिटे || borrow 1 hour: 9 h 100 min'], again: 'वजाबाकीत दशकातून 10 उसने घेतो, तसे इथे तासातून 60 मिनिटे उसनी. 40 अधिक 60 म्हणजे 100. || In subtraction we borrow 10 from tens; here we borrow 60 minutes from an hour. 40 plus 60 is 100.' }),
    S('पायरी 2: वजा करा || Step 2: Subtract', { board: ['100 − 46 = 54 मिनिटे || 100 − 46 = 54 min', '9 − 3 = 6 तास || 9 − 3 = 6 h'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 6 तास 54 मिनिटे. || So the right answer is A, 6 h 54 min.', trap: '100 उसने घेतले तर चूक होते. तासातून नेहमी 60 मिनिटेच. || Borrowing 100 is wrong. An hour always gives 60 minutes.' }),
step('clock', 'घड्याळ वाचणे || Reading a clock', 'लहान काटा तास, मोठा काटा मिनिटे || Small hand hours, big hand minutes', { title: 'किती वाजले || What time is it',
  q: 'घड्याळात लहान काटा 4 आणि 5 च्या मध्ये, 5 च्या अगदी जवळ, आणि मोठा काटा 11 वर आहे. किती वाजले? || The small hand is between 4 and 5, very close to 5, and the big hand is on 11. What time is it?', opts: { A: '5:55', B: '11:20', C: '4:55', D: '5:11' },
  steps: [
    S('पायरी 1: मोठा काटा || Step 1: The big hand', { svg: clockFace(4, 55), board: ['11 × 5 = 55 मिनिटे || 11 × 5 = 55 minutes'], say: ['मोठ्या काट्याचा प्रत्येक आकडा म्हणजे 5 मिनिटे. 11 वर म्हणजे 55 मिनिटे. || Each number for the big hand is 5 minutes. On 11 means 55 minutes.'] }),
    S('पायरी 2: लहान काटा || Step 2: The small hand', { board: ['5 पर्यंत पोचला नाही, म्हणून 4 वाजून 55 मिनिटे || not yet at 5, so 4:55'], again: 'लहान काटा 5 वर पोचतो तेव्हा बरोबर 5 वाजतात. अजून पोचला नाही, म्हणून अजून 4 च. || When the small hand reaches 5, it is exactly 5. It has not reached, so it is still 4.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, 4:55. || So the right answer is C, 4:55.', trap: 'लहान काटा 5 जवळ दिसला म्हणून 5:55 म्हणू नका. || Do not say 5:55 just because the small hand looks close to 5.' }),
step('cal5', 'महिन्यात 5 वेळा येणारे वार || Days that come 5 times in a month', '31 = 4 आठवडे + 3 दिवस || 31 = 4 weeks + 3 days', { title: '5 वेळा येणारे वार || Days that come 5 times',
  q: '31 दिवसांच्या एका महिन्यात 26 तारखेला गुरुवार आहे. कोणता वार या महिन्यात 5 वेळा येत नाही? || In a 31-day month the 26th is a Thursday. Which day does NOT come 5 times?', opts: { A: 'रविवार || Sunday', B: 'सोमवार || Monday', C: 'मंगळवार || Tuesday', D: 'गुरुवार || Thursday' },
  steps: [
    S('पायरी 1: 1 तारखेचा वार || Step 1: The day of the 1st', { board: ['26, 19, 12, 5 गुरुवार || 26, 19, 12, 5 are Thursdays', '4 बुध, 3 मंगळ, 2 सोम, 1 रवि || 4 Wed, 3 Tue, 2 Mon, 1 Sun'] }),
    S('पायरी 2: पहिले 3 वार || Step 2: The first 3 days', { board: ['31 = 28 + 3', 'रवि, सोम, मंगळ 5 वेळा || Sun, Mon, Tue come 5 times'], again: '28 दिवसांत प्रत्येक वार 4 वेळा येतो. उरलेले 29, 30, 31 हे पुन्हा रवि, सोम, मंगळ. म्हणून त्यांना 5 वेळा. || In 28 days every day comes 4 times. The extra 29, 30, 31 are again Sun, Mon, Tue, so they come 5 times.' }) ],
  answer: 'म्हणून बरोबर उत्तर D, गुरुवार. || So the right answer is D, Thursday.' }),
step('calendar', 'दिनदर्शिका || Calendar', 'फेब्रुवारीचे 28 दिवस = 4 आठवडे || February’s 28 days = 4 weeks', { title: 'महिन्यानंतरचा वार || The day a month later',
  q: 'एका साध्या वर्षी 3 फेब्रुवारीला रविवार होता. 3 मार्चला कोणता वार? || In an ordinary year 3 February was a Sunday. What day was 3 March?', opts: { A: 'बुधवार || Wednesday', B: 'रविवार || Sunday', C: 'सोमवार || Monday', D: 'शनिवार || Saturday' },
  steps: [
    S('पायरी 1: दिवस मोजा || Step 1: Count the days', { board: ['साध्या वर्षी फेब्रुवारी = 28 दिवस || ordinary year: February = 28 days', '3 फेब्रुवारी ते 3 मार्च = 28 दिवस || 3 February to 3 March = 28 days'] }),
    S('पायरी 2: 7 ने भागा || Step 2: Divide by 7', { board: ['28 ÷ 7 = 4, बाकी 0 || 28 ÷ 7 = 4, remainder 0', 'वार तोच: रविवार || same day: Sunday'], again: 'बरोबर 4 आठवडे गेले, म्हणून वार तोच राहतो. लीप वर्ष असते तर एक दिवस पुढे, सोमवार. || Exactly 4 weeks pass, so the day stays the same. In a leap year it would be one day on, Monday.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, रविवार. || So the right answer is B, Sunday.' }),
step('dateValid', 'शक्य दिनांक || A possible date', 'महिन्याचे दिवस लक्षात ठेवा || Remember the days of each month', { title: 'अशक्य दिनांक || An impossible date',
  q: 'खालीलपैकी कोणता दिनांक शक्य नाही? || Which date is not possible?', opts: { A: '31 मार्च || 31 March', B: '30 एप्रिल || 30 April', C: '31 एप्रिल || 31 April', D: '29 फेब्रुवारी 2024 || 29 February 2024' },
  steps: [
    S('पायरी 1: 30 दिवसांचे महिने || Step 1: Months of 30 days', { board: ['एप्रिल, जून, सप्टेंबर, नोव्हेंबर = 30 || April, June, September, November = 30', 'फेब्रुवारी 28, लीप वर्षी 29 || February 28, 29 in a leap year', 'बाकीचे 31 || the rest 31'], again: 'मुठीवर मोजा: उंचवटा म्हणजे 31 दिवस, खड्डा म्हणजे 30 किंवा फेब्रुवारी. एप्रिल खड्ड्यात येतो. || Count on your knuckles: a knuckle is 31 days, a dip is 30 or February. April falls in a dip.' }),
    S('पायरी 2: तपासा || Step 2: Check', { board: ['31 एप्रिल शक्य नाही || 31 April is not possible', '2024 ÷ 4 = 506, लीप वर्ष || 2024 ÷ 4 = 506, a leap year'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, 31 एप्रिल. || So the right answer is C, 31 April.' }),
]);
