const { step, saveBoth, pie, bar, grid } = require('./lib.cjs');
const S = (h, x) => ({ h, ...x });
saveBoth([
step('fracPair', 'आकृती आणि अपूर्णांक || Figures and fractions', 'अंश लहान, छेद मोठा तर 1 पेक्षा लहान || Numerator smaller than denominator: less than 1', { title: '1 पेक्षा लहान अपूर्णांक || A fraction less than 1',
  q: 'खालीलपैकी 1 पेक्षा लहान अपूर्णांक कोणता? || Which fraction is less than 1?', opts: { A: '7/5', B: '3/3', C: '5/8', D: '9/4' },
  steps: [
    S('पायरी 1: आकृतीत पाहा || Step 1: See it in a figure', { svg: bar(8, 5), say: ['5/8 म्हणजे एका पट्टीचे 8 समान भाग करून त्यातले 5 भाग. पूर्ण पट्टी भरली नाही, म्हणून 1 पेक्षा लहान. || 5/8 means a strip cut into 8 equal parts and 5 of them taken. The whole strip is not filled, so it is less than 1.'], again: 'एक भाकरी 8 तुकड्यांत कापली आणि 5 तुकडे खाल्ले, तर पूर्ण भाकरी संपली नाही. || A bread cut into 8 pieces with 5 eaten: the whole bread is not finished.' }),
    S('पायरी 2: नियम || Step 2: The rule', { board: ['अंश < छेद → 1 पेक्षा लहान || numerator < denominator → less than 1', 'अंश = छेद → 1 || numerator = denominator → 1', 'अंश > छेद → 1 पेक्षा मोठा || numerator > denominator → more than 1'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, 5/8. || So the right answer is C, 5/8.', trap: '3/3 म्हणजे पूर्ण 1, त्यापेक्षा लहान नाही. || 3/3 is exactly 1, not less than 1.' }),
step('circleFrac', 'रेखांकित भागाचा सममूल्य अपूर्णांक || Equivalent fraction of the shaded part', 'आधी अपूर्णांक, मग संक्षिप्त रूप || Fraction first, then simplify', { title: 'वर्तुळाचा रेखांकित भाग || Shaded part of a circle',
  q: 'वर्तुळाचे 8 समान भाग करून 6 भाग रंगवले. रंगवलेल्या भागाचा सममूल्य अपूर्णांक कोणता? || A circle is cut into 8 equal parts and 6 are shaded. Which fraction is equal to the shaded part?', opts: { A: '2/3', B: '3/4', C: '6/10', D: '1/2' },
  steps: [
    S('पायरी 1: आकृती || Step 1: The figure', { svg: pie(8, 6), board: ['रंगवलेले/एकूण = 6/8 || shaded/total = 6/8'] }),
    S('पायरी 2: सममूल्य रूप || Step 2: Equal form', { board: ['6/8 = (6 ÷ 2)/(8 ÷ 2) = 3/4'], say: ['अंश आणि छेद दोन्हींना एकाच संख्येने भागले तरी किंमत बदलत नाही. || Dividing both numerator and denominator by the same number does not change the value.'], again: 'चित्रात दोन दोन भाग एकत्र केले तर 4 मोठे भाग होतात आणि त्यातले 3 रंगवलेले दिसतात. म्हणजे 3/4. || Join the parts two by two: 4 big parts, 3 of them shaded. That is 3/4.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 3/4. || So the right answer is B, 3/4.', trap: '6/10 मध्ये अंश तोच पण छेद वेगळा. तो सममूल्य नाही. || 6/10 has the same numerator but a different denominator. It is not equal.' }),
step('shadePct', 'रेखांकित भागाची शेकडेवारी || Percentage of the shaded part', 'अपूर्णांक × 100 || Fraction × 100', { title: 'शेकडेवारी || Percentage',
  q: '20 घरांच्या आकृतीतील 7 घरे रंगवली आहेत. रंगवलेला भाग किती टक्के? || 7 squares out of 20 are shaded. What percentage is shaded?', opts: { A: '7%', B: '20%', C: '35%', D: '70%' },
  steps: [
    S('पायरी 1: अपूर्णांक || Step 1: The fraction', { svg: grid(4, 5, 7), board: ['7/20'] }),
    S('पायरी 2: 100 पैकी किती || Step 2: Out of 100', { board: ['7/20 = (7 × 5)/(20 × 5) = 35/100', '= 35%'], say: ['टक्के म्हणजे शंभरापैकी किती. 20 चे 100 करायला 5 ने गुणा, अंशालाही 5 ने. || Per cent means out of a hundred. To make 20 into 100 multiply by 5, and the numerator too.'], again: '20 घरे म्हणजे 100 टक्के, म्हणून एक घर म्हणजे 5 टक्के. 7 घरे म्हणजे 35 टक्के. || 20 squares are 100 per cent, so one square is 5 per cent. 7 squares are 35 per cent.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, 35%. || So the right answer is C, 35%.', trap: '7 घरे म्हणजे 7 टक्के नाही. एकूण घरे 100 नाहीत. || 7 squares are not 7 per cent. There are not 100 squares in all.' }),
step('fracOrder', 'अपूर्णांकांची तुलना || Comparing fractions', 'छेद सारखे करा || Make the denominators equal', { title: 'सर्वात मोठा अपूर्णांक || The greatest fraction',
  q: '1/2, 2/5, 3/4, 3/10 यांपैकी सर्वात मोठा अपूर्णांक कोणता? || Which is the greatest of 1/2, 2/5, 3/4, 3/10?', opts: { A: '1/2', B: '2/5', C: '3/4', D: '3/10' },
  steps: [
    S('पायरी 1: छेद 20 करा || Step 1: Make the denominator 20', { board: ['1/2 = 10/20', '2/5 = 8/20', '3/4 = 15/20', '3/10 = 6/20'], again: '2, 5, 4, 10 या सगळ्यांच्या पाढ्यात येणारी लहान संख्या 20. म्हणून सगळ्यांचा छेद 20 करा. || 20 is the smallest number in the tables of 2, 5, 4 and 10. So make every denominator 20.' }),
    S('पायरी 2: अंश तुलना || Step 2: Compare numerators', { board: ['15 > 10 > 8 > 6'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, 3/4. || So the right answer is C, 3/4.', trap: 'मोठा छेद पाहून 3/10 मोठा समजू नका. || Do not take 3/10 as big because of its big denominator.' }),
step('mixed', 'पूर्णांकयुक्त अपूर्णांक || Mixed fractions', 'अंशाला छेदाने भागा || Divide the numerator by the denominator', { title: '66/8 पूर्णांकयुक्त रूपात || 66/8 as a mixed fraction',
  q: '66/8 चे पूर्णांकयुक्त रूप कोणते? || What is 66/8 as a mixed fraction?', opts: { A: '8 पूर्णांक 1/4 || 8 and 1/4', B: '8 पूर्णांक 1/2 || 8 and 1/2', C: '7 पूर्णांक 2/8 || 7 and 2/8', D: '6 पूर्णांक 6/8 || 6 and 6/8' },
  steps: [
    S('पायरी 1: भागा || Step 1: Divide', { board: ['66 ÷ 8 = 8, बाकी 2 || 66 ÷ 8 = 8, remainder 2'], say: ['भागाकार म्हणजे पूर्णांक, बाकी म्हणजे नवा अंश, छेद तोच. || The quotient is the whole number, the remainder is the new numerator, the denominator stays.'], again: '66 तुकडे, आणि 8 तुकड्यांची एक पूर्ण भाकरी. 8 पूर्ण भाकऱ्या होतात आणि 2 तुकडे उरतात. || 66 pieces, and 8 pieces make one whole bread. That is 8 whole breads with 2 pieces left.' }),
    S('पायरी 2: लिहा || Step 2: Write', { board: ['8 पूर्णांक 2/8 = 8 पूर्णांक 1/4 || 8 and 2/8 = 8 and 1/4'] }) ],
  answer: 'म्हणून बरोबर उत्तर A, 8 पूर्णांक 1/4. || So the right answer is A, 8 and 1/4.' }),
step('fracAdd', 'अपूर्णांकांची बेरीज || Adding fractions', 'छेद सारखे करा, मग अंश मिळवा || Make denominators equal, then add numerators', { title: 'बेरीज || Addition',
  q: '4/6 + 5/7 = ? || 4/6 + 5/7 = ?', opts: { A: '9/13', B: '9/42', C: '29/21', D: '20/42' },
  steps: [
    S('पायरी 1: संक्षिप्त करा || Step 1: Simplify', { board: ['4/6 = 2/3'] }),
    S('पायरी 2: छेद 21 करा || Step 2: Make the denominator 21', { board: ['2/3 = 14/21', '5/7 = 15/21'], again: 'वेगवेगळ्या आकाराचे तुकडे थेट मिळवता येत नाहीत. आधी सगळे तुकडे सारख्या आकाराचे करा, म्हणजे छेद सारखा. || Pieces of different sizes cannot be added directly. First make all pieces the same size, that is, the same denominator.' }),
    S('पायरी 3: मिळवा || Step 3: Add', { board: ['14/21 + 15/21 = 29/21'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, 29/21. || So the right answer is C, 29/21.', trap: 'अंश अंशात आणि छेद छेदात मिळवले तर 9/13 येते. ती मोठी चूक आहे. || Adding top to top and bottom to bottom gives 9/13. That is a big mistake.' }),
step('fracMissing', 'अपूर्णांकात गाळलेला अंश || A missing numerator', 'छेद 15 करा || Make the denominator 15', { title: 'गाळलेला अंश || Missing numerator',
  q: '3/5 + □/3 = 14/15 तर □ = ? || If 3/5 + □/3 = 14/15, then □ = ?', opts: { A: '3', B: '2', C: '1', D: '5' },
  steps: [
    S('पायरी 1: छेद 15 करा || Step 1: Denominator 15', { board: ['3/5 = 9/15', '□/3 = (5 × □)/15'] }),
    S('पायरी 2: अंश जुळवा || Step 2: Match numerators', { board: ['9 + 5 × □ = 14', '5 × □ = 5', '□ = 1'], again: '14 मधून 9 गेले की 5 उरतात. 5 गुणिले किती म्हणजे 5? 1. || Take 9 from 14 and 5 is left. 5 times what is 5? 1.' }) ],
  answer: 'म्हणून बरोबर उत्तर C, 1. || So the right answer is C, 1.' }),
step('fracOf', 'संख्येची अपूर्णांक पट || A fraction of a number', 'छेदाने भागा, अंशाने गुणा || Divide by the denominator, multiply by the numerator', { title: '55 ची 2/5 पट || 2/5 of 55',
  q: '55 ची 2/5 पट किती? || What is 2/5 of 55?', opts: { A: '11', B: '27', C: '22', D: '33' },
  steps: [
    S('पायरी 1: एक भाग || Step 1: One part', { svg: bar(5, 2), board: ['55 ÷ 5 = 11'], say: ['55 चे 5 समान भाग केले, तर एक भाग 11. || Cut 55 into 5 equal parts; one part is 11.'], again: '55 लाडू 5 मुलांना सारखे वाटले, तर प्रत्येकाला 11. || 55 sweets shared equally among 5 children gives 11 each.' }),
    S('पायरी 2: दोन भाग || Step 2: Two parts', { board: ['11 × 2 = 22'] }) ],
  answer: 'म्हणून बरोबर उत्तर C, 22. || So the right answer is C, 22.', trap: 'फक्त 5 ने भागून थांबलात तर 11, पर्याय A. || Stopping after dividing by 5 gives 11, option A.' }),
step('fracTimes', 'अपूर्णांक किती वेळा मिळवला || How many times a fraction is added', 'लागणारा फरक ÷ एक भाग || The gap ÷ one part', { title: 'किती वेळा || How many times',
  q: '1/2 मध्ये 1/4 किती वेळा मिळवल्यास बेरीज 2 होईल? || How many times must 1/4 be added to 1/2 to make 2?', opts: { A: '4', B: '6', C: '8', D: '3' },
  steps: [
    S('पायरी 1: किती कमी आहे || Step 1: How much is short', { board: ['2 − 1/2 = 3/2'] }),
    S('पायरी 2: पावांमध्ये || Step 2: In quarters', { board: ['3/2 = 6/4', '6/4 ÷ 1/4 = 6'], again: 'अर्धी पोळी आहे, 2 पोळ्या हव्यात. दीड पोळी कमी. दीड पोळी म्हणजे 6 पाव तुकडे. || Half a roti is there, 2 are needed. One and a half is short, which is 6 quarter pieces.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 6. || So the right answer is B, 6.', trap: '2 ला 1/4 ने भागून 8 घेतले तर सुरुवातीचा 1/2 विसरता. || Dividing 2 by 1/4 to get 8 forgets the 1/2 already there.' }),
step('fracStory', 'अपूर्णांकांची शाब्दिक उदाहरणे || Fraction word problems', 'प्रत्येक भाग काढा, मग उरलेले || Find each part, then what is left', { title: 'कापड किती उरले || How much cloth is left',
  q: 'अमेयकडे 12 मीटर कापड होते. त्यातील 1/3 शर्टसाठी आणि 1/4 पॅंटसाठी वापरले. किती कापड उरले? || Amey had 12 m of cloth. He used 1/3 for a shirt and 1/4 for trousers. How much is left?', opts: { A: '7 मी || 7 m', B: '5 मी || 5 m', C: '4 मी || 4 m', D: '6 मी || 6 m' },
  steps: [
    S('पायरी 1: प्रत्येक भाग || Step 1: Each part', { board: ['12 ची 1/3 = 4 मी || 1/3 of 12 = 4 m', '12 ची 1/4 = 3 मी || 1/4 of 12 = 3 m'] }),
    S('पायरी 2: उरलेले || Step 2: What is left', { board: ['4 + 3 = 7 मी वापरले || 4 + 3 = 7 m used', '12 − 7 = 5 मी || 12 − 7 = 5 m'], again: 'प्रश्न उरलेले विचारतो. वापरलेले 7 मीटर हे उत्तर नाही. || The question asks what is left. The 7 m used is not the answer.' }) ],
  answer: 'म्हणून बरोबर उत्तर B, 5 मी. || So the right answer is B, 5 m.', trap: 'वापरलेले 7 मीटर, पर्याय A, हा सापळा. || The 7 m used, option A, is the trap.' }),
]);
