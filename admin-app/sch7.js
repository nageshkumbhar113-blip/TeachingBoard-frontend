/* ════════════════════════════════════════
   sch7.js — 7वी शिष्यवृत्ती (UPS, पूर्वीची 8वी पूर्व माध्यमिक): गणित (पेपर 1, प्रश्न 26–75)
   आणि बुद्धिमत्ता (पेपर 2, प्रश्न 26–75) for Admin › Create Quiz › 🎓 शिष्यवृत्ती.
   Built from the 8th papers 2021, 2023, 2024, 2025, 2026 and the first 7th (UPS) paper, April 2026.
   No AI: every answer is computed by code; wrong options are the usual mistakes.
   Adds types to SCH.T, lessons to SCH.GROUPS[7] and weights to SCH.WEIGHT (schGen.js).
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const S = root.SCH; if (!S) return;
  // language layer (owner 2026-12-02): LNG(मराठी, English) — words only; this file has its own ln() for drawing lines
  const LNG = (mr, en) => (S.lang === 'en' && en !== undefined ? en : mr);

  // ═════════════ 30 सेकंदांच्या युक्त्या (owner 2026-12-02): every 7th question ends with a quick method ═════════════
  // key: [[regex on the question (मराठी | English) or null = default, मराठी, English], …] — the first match wins
  const TRICK7 = {
    m7oddSum: [[/√|cube|घन/, 'युक्ती: 1³ + 2³ + … + n³ चे वर्गमूळ = 1 + 2 + … + n = n(n+1)/2', 'Trick: √(1³ + 2³ + … + n³) = 1 + 2 + … + n = n(n+1)/2'], [null, 'युक्ती: 1 पासून n विषम संख्यांची बेरीज = n². 1 ते 100 मध्ये 50 विषम → 2500', 'Trick: sum of the first n odd numbers = n². 1 to 100 has 50 odd numbers → 2500']],
    m7recur: [[/अपूर्णांक रूपात|as a fraction/, 'युक्ती: 0.ab ab … = ab/99, 0.a a … = a/9; मग संक्षिप्त रूप', 'Trick: 0.abab… = ab/99, 0.aaa… = a/9; then reduce'], [null, 'युक्ती: अंश/9 → एक अंक आवर्ती, अंश/99 → दोन अंक आवर्ती (73/99 = 0.7373…)', 'Trick: numerator/9 → one digit repeats, numerator/99 → two digits repeat (73/99 = 0.7373…)']],
    m7between: [[/किती पूर्णांक|How many integers/, 'युक्ती: दोन्ही संख्यांचे पूर्णांक भाग काढा; मधले सर्व पूर्णांक (शून्यासह) मोजा = मोठा − लहान + 1', 'Trick: find the whole parts of both numbers; count every integer between them (with zero) = bigger − smaller + 1'], [null, 'युक्ती: अंशाला छेदाने भागा — भागाकार q असेल तर संख्या q व q+1 च्या मध्ये (ऋण असेल तर −q−1 व −q)', 'Trick: divide the numerator by the denominator — quotient q means it lies between q and q+1 (for a negative number, −q−1 and −q)']],
    m7numLine: [[null, 'युक्ती: एका एककात किती भाग ते मोजा; बिंदू = पूर्णांक + भाग/एकूण भाग', 'Trick: count the parts in one unit; point = whole number + parts/total parts']],
    m7lcmOdd: [[null, 'युक्ती: ल.सा.वि. = n(n+2) — √ल.सा.वि. च्या लगेच खालची विषम संख्या ही लहान संख्या (√2499 ≈ 50 → 49 व 51)', 'Trick: L.C.M. = n(n+2) — the odd number just below √L.C.M. is the smaller one (√2499 ≈ 50 → 49 and 51)']],
    m7greatest: [[null, 'युक्ती: सर्वांचा छेद सारखा करा (ल.सा.वि.) किंवा प्रत्येकाचे दशांश रूप 2 अंकांपर्यंत काढा', 'Trick: make all denominators equal (L.C.M.) or write each as a decimal to 2 places']],
    m7divisible: [[null, 'युक्ती: सर्वांत लहान संख्या घ्या आणि तिचे अवयव पाडा — तेच अवयव बाकीच्यांना लागू होतात का ते तपासा', 'Trick: take the smallest number and factorise it — check whether those factors divide the others']],
    m7cycStmt: [[null, 'युक्ती: a व b सहमूळ असतील तरच "a व b ने विभाज्य ⇒ a×b ने विभाज्य" (उदा. 3 व 4 → 12, पण 4 व 6 → 24 नाही)', 'Trick: only when a and b are co-prime does "divisible by a and b ⇒ divisible by a×b" hold (3 and 4 → 12, but 4 and 6 → not 24)']],
    m7stmt: [[null, 'युक्ती: प्रत्येक विधानाला एक लहान उदाहरण लावून पाहा — एका उदाहरणाने चूक दिसली तर ते विधान चुकीचे (1 मूळ नाही, 0 नैसर्गिक नाही)', 'Trick: test each statement with a small example — one counter-example makes it false (1 is not prime, 0 is not natural)']],
    m7inverse: [[/या संख्येचा|inverse of −/, 'युक्ती: गुणाकार व्यस्त = उलटा अपूर्णांक, चिन्ह तेच; बेरीज व्यस्त = फक्त चिन्ह बदला', 'Trick: multiplicative inverse = turn the fraction upside down, same sign; additive inverse = change only the sign'], [null, 'युक्ती: गुणाकार व्यस्त = उलटा अपूर्णांक, बेरीज व्यस्त = चिन्ह बदला', 'Trick: multiplicative inverse = turn the fraction upside down; additive inverse = change the sign']],
    m7index: [[/x\b|=.*x/, 'युक्ती: aˣ + aˣ⁺¹ = aˣ(1 + a) — आधी (1 + a) ने भागा, मग a चा घात ओळखा', 'Trick: aˣ + aˣ⁺¹ = aˣ(1 + a) — divide by (1 + a) first, then spot the power of a'], [null, 'युक्ती: सगळे एकाच पायात (2, 3, 5) लिहा, मग घात मिळवा/वजा करा: (aᵐ)ⁿ = aᵐⁿ', 'Trick: write everything with the same base (2, 3, 5), then add/subtract the powers: (aᵐ)ⁿ = aᵐⁿ']],
    m7nested: [[null, 'युक्ती: √(n(n+1)(n+2)(n+3) + 1) = n² + 3n + 1 — थेट उत्तर', 'Trick: √(n(n+1)(n+2)(n+3) + 1) = n² + 3n + 1 — direct answer']],
    m7sqFrac: [[/^\d+ × \d+ = \?/, 'युक्ती: दोन्ही संख्यांच्या मधली गोल संख्या a घ्या: (a + b)(a − b) = a² − b²', 'Trick: take the round number a in the middle: (a + b)(a − b) = a² − b²'], [null, 'युक्ती: a⁴ − 1 = (a² − 1)(a² + 1) — म्हणून भागाकार उरलेला कंसच', 'Trick: a⁴ − 1 = (a² − 1)(a² + 1) — so the quotient is just the other bracket']],
    m7identity: [[/−.*\)².*−|\)² − \(/, 'युक्ती: (a + b)² − (a − b)² = 4ab — विस्तार करायची गरज नाही', 'Trick: (a + b)² − (a − b)² = 4ab — no need to expand'], [/\+.*\)².*\+|\)² \+ \(/, 'युक्ती: (a + b)² + (a − b)² = 2(a² + b²)', 'Trick: (a + b)² + (a − b)² = 2(a² + b²)'], [null, 'युक्ती: मधले पद = 2 × पहिले × दुसरे; चिन्ह कंसातील चिन्हासारखे. शेवटचे पद नेहमी +', 'Trick: middle term = 2 × first × second with the bracket\'s sign; the last term is always +']],
    m7factor: [[/³/, 'युक्ती: a³ − b³ = (a − b)(a² + ab + b²) — दुसऱ्या कंसात ab चे चिन्ह +', 'Trick: a³ − b³ = (a − b)(a² + ab + b²) — the ab in the second bracket is +'], [null, 'युक्ती: पर्यायातील कंस गुणून पाहण्याऐवजी शेवटचे पद (गुणाकार) व मधले पद (बेरीज) तपासा', 'Trick: instead of multiplying out, check the last term (product) and the middle term (sum) of each option']],
    m7perfect: [[null, 'युक्ती: a² + b² पूर्ण वर्ग होण्यासाठी मधले पद = 2ab (√पहिले × √दुसरे × 2)', 'Trick: to make a² + b² a perfect square, add 2ab (√first × √second × 2)']],
    m7polyDeg: [[/सहगुणक|coefficient/, 'युक्ती: सर्वोच्च घातापासून 0 पर्यंत सगळे सहगुणक, नसलेल्या पदासाठी 0', 'Trick: all coefficients from the highest power down to 0, with 0 for every missing term'], [null, 'युक्ती: गुणाकाराची कोटी = दोन्ही कोटींची बेरीज — फक्त सर्वोच्च घात पाहा', 'Trick: degree of a product = sum of the degrees — look only at the highest powers']],
    m7polyAdd: [[null, 'युक्ती: हवी असलेली राशी = बेरीज − दिलेली राशी; प्रत्येक घात वेगळा वजा करा', 'Trick: required expression = sum − given expression; subtract power by power']],
    m7value: [[null, 'युक्ती: आधी प्रत्येक पदाची किंमत वेगळी काढा, मग चिन्हांसह बेरीज करा (ऋण × ऋण = धन)', 'Trick: find each term separately, then add with signs (negative × negative = positive)']],
    m7linear: [[/पट|times/, 'युक्ती: p पट + q पट = (p + q) पट — थेट N ÷ (p + q)', 'Trick: p times + q times = (p + q) times — directly N ÷ (p + q)'], [null, 'युक्ती: पर्यायातील किंमत समीकरणात ठेवून पाहा — बहुधा पहिल्या 10 सेकंदांत उत्तर मिळते', 'Trick: put the options into the equation — usually the answer comes in 10 seconds']],
    m7ageRatio: [[/होईल\. तर ब चे आजचे|will be \d+ years old/, 'युक्ती: आधी भावी वयातून वर्षे वजा करा → आजचे वय → k; मग दुसऱ्याचे वय = भाग × k', 'Trick: first take the years away from the future age → present age → k; then the other age = parts × k'], [/बेरीज|sum of/, 'युक्ती: बेरीज ÷ गुणोत्तरांच्या भागांची बेरीज = k; मग वय = भाग × k, आणि पुढील वर्षे मिळवा', 'Trick: sum ÷ (sum of the ratio parts) = k; age = parts × k, then add the years'], [null, 'युक्ती: वय = गुणोत्तराचा भाग × k; पर्यायातील वय घेऊन k काढा आणि t वर्षांनंतरचे गुणोत्तर जुळते का ते पाहा — 20 सेकंदांत उत्तर', 'Trick: age = ratio term × k; take the age in an option, find k and check that the ratio after t years matches — answer in 20 seconds']],
    m7ratioPct: [[/किती टक्के|what percent/, 'युक्ती: x : y = a : b ⇒ x हा y चे (a ÷ b × 100)%', 'Trick: x : y = a : b ⇒ x is (a ÷ b × 100)% of y'], [null, 'युक्ती: x चे p% = y चे q% ⇒ x : y = q : p (उलटे)', 'Trick: p% of x = q% of y ⇒ x : y = q : p (crossed)']],
    m7share: [[/एकूण नफा किती|total profit/, 'युक्ती: एकाचा वाटा ÷ त्याचे भाग = 1 भाग; × एकूण भाग = एकूण नफा', 'Trick: one share ÷ its parts = 1 part; × total parts = total profit'], [/महिन्यांसाठी|months/, 'युक्ती: वाटा ∝ गुंतवणूक × महिने; दोन्ही गुणाकार सोप्या गुणोत्तरात आणा', 'Trick: share ∝ investment × months; reduce both products to a simple ratio'], [null, 'युक्ती: गुंतवणूक सोप्या गुणोत्तरात आणा (91000 : 65000 = 7 : 5), मग नफा ÷ एकूण भाग × आपले भाग', 'Trick: reduce the investments to a simple ratio (91000 : 65000 = 7 : 5), then profit ÷ total parts × own parts']],
    m7coins: [[/प्रमाणात|ratio/, 'युक्ती: गुणोत्तराप्रमाणे एक संच करा (1×a + 2×b + 5×c रुपये); एकूण ÷ संचाची किंमत = संच', 'Trick: make one set by the ratio (1×a + 2×b + 5×c rupees); total ÷ value of a set = number of sets'], [null, 'युक्ती: प्रत्येकी एक नाणे घेऊन एक संच करा (5 + 10 + 20 = 35) — एकूण ÷ संच = प्रत्येक प्रकारची नाणी', 'Trick: one coin of each kind makes a set (5 + 10 + 20 = 35) — total ÷ set value = coins of each kind']],
    m7birds: [[/मुली|girls/, 'युक्ती: उरलेला भाग (1 − दिलेला अपूर्णांक) = दिलेली संख्या → 1 भाग काढा', 'Trick: the other part (1 − the fraction) = the given number → find one part'], [null, 'युक्ती: अपूर्णांकांची बेरीज करून 1 मधून वजा करा — उरलेला भाग = दिलेली संख्या', 'Trick: add the fractions and subtract from 1 — the remaining part equals the given number']],
    m7pctEq: [[/वाढ केल्यावर|घट केल्यावर|increased by|decreased by/, 'युक्ती: नवी किंमत = (100 ± p)%; मूळ = नवी × 100 ÷ (100 ± p) — नव्या किमतीचे p% वजा करू नका', 'Trick: the new value is (100 ± p)%; original = new × 100 ÷ (100 ± p) — do not just take p% off the new value'], [/किती टक्के|what percent/, 'युक्ती: टक्के = भाग ÷ पूर्ण × 100; 1/4 = 25%, 1/5 = 20%, 3/4 = 75% लक्षात ठेवा', 'Trick: percent = part ÷ whole × 100; remember 1/4 = 25%, 1/5 = 20%, 3/4 = 75%'], [null, 'युक्ती: x चे a% = N चे b% ⇒ x = N × b ÷ a (20% x = 10% of 8000 → x = 4000)', 'Trick: a% of x = b% of N ⇒ x = N × b ÷ a (20% of x = 10% of 8000 → x = 4000)']],
    m7priceSale: [[null, 'युक्ती: एकूण बदल = x + y + xy/100 % (वाढ +, घट −): 25 व −10 → 25 − 10 − 2.5 = 12.5% वाढ', 'Trick: net change = x + y + xy/100 % (increase +, decrease −): 25 and −10 → 25 − 10 − 2.5 = 12.5% increase']],
    m7votes: [[/अवैध|invalid/, 'युक्ती: आधी वैध मते = एकूण × (100 − अवैध)%; मग त्याचे p%', 'Trick: first valid votes = total × (100 − invalid)%; then p% of that'], [/विजयी झाला|won by/, 'युक्ती: दोघांतील फरक = p − (100 − p) = (2p − 100)%; दिलेला फरक ÷ तो % × 100', 'Trick: difference = p − (100 − p) = (2p − 100)%; given margin ÷ that % × 100'], [null, 'युक्ती: तिसऱ्याचा % = 100 − बाकीचे; मग दिलेली मते ÷ तो % × 100', 'Trick: third candidate\'s % = 100 − the others; then given votes ÷ that % × 100']],
    m7mix: [[/मिसळावे|must be added/, 'युक्ती: दूध बदलत नाही — दुधावरून नव्या प्रमाणातील पाणी काढा, जुने पाणी वजा करा', 'Trick: the milk does not change — find the new water from the milk, then take away the old water'], [null, 'युक्ती: एकूण मलई (लीटर) ÷ एकूण दूध × 100 — टक्केवारींची सरळ सरासरी घेऊ नका', 'Trick: total cream (litres) ÷ total milk × 100 — never just average the percentages']],
    m7profit: [[/पट|times/, 'युक्ती: खरेदी = (k × मोठी विक्री + लहान विक्री) ÷ (k + 1)', 'Trick: cost price = (k × bigger S.P. + smaller S.P.) ÷ (k + 1)'], [/प्रत्येकी|each/, 'युक्ती: दोन्ही विक्री सारखी व नफा% = तोटा% = r ⇒ नेहमी तोटा = r²/100 %', 'Trick: equal selling prices and profit% = loss% = r ⇒ always a loss of r²/100 %'], [/शेकडा|per hundred/, 'युक्ती: दोन्ही किमती एकाच मापात (1 वस्तू) आणा, मग (फरक ÷ खरेदी) × 100', 'Trick: bring both prices to one item, then (difference ÷ cost) × 100'], [null, 'युक्ती: नासलेला माल विकला जात नाही — विक्री = उरलेले × दर, खर्च = सर्व × दर', 'Trick: spoilt goods are not sold — sale = remaining × rate, cost = all × rate']],
    m7disc: [[/छापील किंमत किती|marked price\?/, 'युक्ती: छापील = विक्री × 100 ÷ (100 − सूट%)', 'Trick: marked price = selling price × 100 ÷ (100 − discount%)'], [null, 'युक्ती: सूट% = (छापील − विक्री) ÷ छापील × 100 — पर्यायाचा % छापील किमतीला लावून पाहा', 'Trick: discount% = (marked − selling) ÷ marked × 100 — or try each option\'s % on the marked price']],
    m7comm: [[/किती रुपये मिळाले|did Sanjay get/, 'युक्ती: विकणारा दलाली देतो → मिळालेली रक्कम = किंमत − दलाली', 'Trick: the seller pays the commission → money received = price − commission'], [/दलाली मिळाली|got a commission/, 'युक्ती: r% = दलाली → किंमत = दलाली × 100 ÷ r', 'Trick: r% = commission → price = commission × 100 ÷ r'], [null, 'युक्ती: 1% = किमतीचे शंभरावे; 1½% = 1% + ½% (650000 → 6500 + 3250)', 'Trick: 1% = one hundredth of the price; 1½% = 1% + ½% (650000 → 6500 + 3250)']],
    m7si: [[/रास|amount of a principal/, 'युक्ती: दोन राशींचा फरक = तेवढ्या वर्षांचे व्याज; त्यावरून 1 वर्षाचे व्याज, मग मुद्दल', 'Trick: difference of the two amounts = interest for those years; find 1 year\'s interest, then the principal'], [null, 'युक्ती: व्याज = P × R × T ÷ 100; दोन कर्जे असतील तर दोन्ही व्याज वेगळे काढून मुद्दलासह बेरीज', 'Trick: interest = P × R × T ÷ 100; for two loans find both interests separately and add with the principals']],
    m7ci: [[/फरक|difference/, 'युक्ती: 2 वर्षांचा चक्रवाढ − सरळव्याज फरक = P × (r/100)²; 3 वर्षांसाठी × (3 + r/100)', 'Trick: CI − SI for 2 years = P × (r/100)²; for 3 years × (3 + r/100)'], [/1½/, 'युक्ती: आधी 1 वर्षाची रास, मग उरलेल्या ½ वर्षासाठी r/2 % व्याज', 'Trick: first the amount after 1 year, then r/2 % interest for the remaining ½ year'], [null, 'युक्ती: 2 वर्षांचा एकूण दर = 2r + r²/100 % (10% → 21%, 5% → 10.25%); किंवा वर्षानुसार: 1000 → 1100 → 1210', 'Trick: total rate for 2 years = 2r + r²/100 % (10% → 21%, 5% → 10.25%); or year by year: 1000 → 1100 → 1210']],
    m7deprec: [[/मूळ|originally/, 'युक्ती: मूळ किंमत = आजची किंमत ÷ (1 − r/100)ⁿ; 10% → दर वर्षी × 10/9', 'Trick: original price = today\'s price ÷ (1 − r/100)ⁿ; 10% → × 10/9 each year'], [null, 'युक्ती: दर वर्षी (100 − r)/100 ने गुणा: 10% → × 9/10, 20% → × 4/5', 'Trick: multiply by (100 − r)/100 each year: 10% → × 9/10, 20% → × 4/5']],
    m7avg: [[null, 'युक्ती: प्रत्येक संख्या सरासरीपेक्षा किती जास्त/कमी (विचलन) ते लिहा; त्यांची बेरीज 0 हवी — उरलेले x ने भरून काढा', 'Trick: write how much each number is above/below the average; these must add up to 0 — x makes up the rest']],
    m7avgTable: [[/f ची किंमत|value of f/, 'युक्ती: Σfx = मध्यमान × Σf असे समीकरण मांडा; f एकाच बाजूला आणा', 'Trick: write Σfx = mean × Σf; bring f to one side'], [null, 'युक्ती: मध्यमान = Σ(किंमत × वारंवारता) ÷ Σ वारंवारता', 'Trick: mean = Σ(value × frequency) ÷ Σ frequency']],
    m7workers: [[/दोघांनी|together/, 'युक्ती: दोघे मिळून = (a × b) ÷ (a + b) दिवस (10 व 15 → 150 ÷ 25 = 6)', 'Trick: together = (a × b) ÷ (a + b) days (10 and 15 → 150 ÷ 25 = 6)'], [null, 'युक्ती: मजूर × दिवस = काम कायम (56 × 60 = x × 42)', 'Trick: workers × days stays the same (56 × 60 = x × 42)']],
    m7train: [[/विरुद्ध दिशेने|opposite directions/, 'युक्ती: विरुद्ध दिशा → वेग मिळवा, एकाच दिशा → वेग वजा करा; अंतर = दोन्ही लांबींची बेरीज', 'Trick: opposite directions → add the speeds, same direction → subtract; distance = sum of both lengths'], [/फलाट|platform/, 'युक्ती: वेग × वेळ = गाडी + फलाट; त्यातून फलाट वजा करा', 'Trick: speed × time = train + platform; take away the platform'], [/खांब|pole/, 'युक्ती: खांब ओलांडणे → अंतर = फक्त गाडीची लांबी = वेग (मी/से) × वेळ', 'Trick: crossing a pole → distance = only the length of the train = speed (m/s) × time'], [null, 'युक्ती: किमी/तास → मी/से: × 5/18; अंतर = गाडीची लांबी + बोगदा/पूल', 'Trick: km/h → m/s: × 5/18; distance = length of the train + tunnel/bridge']],
    m7boat: [[/प्रवाहाच्या दिशेने ताशी|goes downstream at/, 'युक्ती: नाव = (खाली + वर) ÷ 2, प्रवाह = (खाली − वर) ÷ 2', 'Trick: boat = (down + up) ÷ 2, stream = (down − up) ÷ 2'], [null, 'युक्ती: विरुद्ध = नाव − प्रवाह, प्रवाहाबरोबर = नाव + प्रवाह; अंतर एकच म्हणून वेळ उलट्या प्रमाणात', 'Trick: upstream = boat − stream, downstream = boat + stream; the distance is the same, so time is in inverse proportion']],
    m7timeAdd: [[/संपला|ended at/, 'युक्ती: p.m. ची वेळ 24 तासांत लिहा (3 p.m. = 15:00) आणि मग वजा करा', 'Trick: write the p.m. time on the 24-hour clock (3 p.m. = 15:00), then subtract'], [/सुटते|leaves at/, 'युक्ती: आधी तास मिळवा, मग मिनिटे; 12 ओलांडले की a.m. → p.m.', 'Trick: add the hours first, then the minutes; past 12, a.m. becomes p.m.'], [null, 'युक्ती: तास व मिनिटे वेगळे मिळवा; 60 मिनिटे = 1 तास; ½ तास = 30 मि, ¼ तास = 15 मि', 'Trick: add hours and minutes separately; 60 minutes = 1 hour; ½ hour = 30 min, ¼ hour = 15 min']],
    m7unit: [[/कापला|cut/, 'युक्ती: n ठिकाणी कापले → n + 1 तुकडे; 1 मीटर = 10 डेसिमीटर', 'Trick: cut at n places → n + 1 pieces; 1 metre = 10 decimetres'], [null, 'युक्ती: किलो (1000) → हेक्टो (100) → डेका (10) → मूळ → डेसि (1/10) → सेंटि (1/100) → मिलि (1/1000)', 'Trick: kilo (1000) → hecto (100) → deca (10) → base → deci (1/10) → centi (1/100) → milli (1/1000)']],
    m7polygon: [[/बाह्यकोन|exterior/, 'युक्ती: बाजू = 360 ÷ एक बाह्यकोन', 'Trick: sides = 360 ÷ one exterior angle'], [null, 'युक्ती: आंतरकोनांची बेरीज = (n − 2) × 180 (षटकोन 720°, अष्टकोन 1080°); प्रत्येक कोन = 180 − 360/n', 'Trick: sum of interior angles = (n − 2) × 180 (hexagon 720°, octagon 1080°); each angle = 180 − 360/n']],
    m7angles: [[null, 'युक्ती: कोटिकोनाचा पूरककोन = 90 + मूळ कोन (55° → 145°)', 'Trick: the supplement of the complement = 90 + the angle (55° → 145°)']],
    m7parallel: [[/आहेत\. तर x|are (alternate|corresponding|interior)/, 'युक्ती: व्युत्क्रम व संगत कोन समान — दोन्ही राशी बरोबर ठेवा; एकाच बाजूचे आंतरकोन मिळून 180°', 'Trick: alternate and corresponding angles are equal — put the two expressions equal; interior angles on the same side add up to 180°'], [null, 'युक्ती: संगत व व्युत्क्रम कोन समान, आंतरकोन मिळून 180° — आधी x काढा, मग एकच कोन', 'Trick: corresponding and alternate angles are equal, interior angles add to 180° — find x first, then the one angle']],
    m7triAngle: [[/दुभाजक|bisectors/, 'युक्ती: कोनदुभाजक O मध्ये मिळाले तर ∠QOR = 90 + ∠P/2 ⇒ ∠P = 2(∠QOR − 90)', 'Trick: if the bisectors meet at O, ∠QOR = 90 + ∠P/2 ⇒ ∠P = 2(∠QOR − 90)'], [null, 'युक्ती: बाह्यकोनांचे पूरक = आतले कोन; तिसरा कोन = 180 − दोन्ही', 'Trick: supplements of the exterior angles = the inner angles; third angle = 180 − both']],
    m7cyclic: [[/कंस|arc/, 'युक्ती: लघुकंस + विशाल कंस = 360°', 'Trick: minor arc + major arc = 360°'], [null, 'युक्ती: चक्रीय चौकोनाचे संमुख कोन मिळून 180°; बाह्यकोन = संमुख आंतरकोन', 'Trick: opposite angles of a cyclic quadrilateral add up to 180°; exterior angle = opposite interior angle']],
    m7pyth: [[/त्रिकूट|triplet/, 'युक्ती: पाठ असलेली त्रिकुटे: (3,4,5), (5,12,13), (8,15,17), (7,24,25) व त्यांच्या पटी', 'Trick: remember the triplets (3,4,5), (5,12,13), (8,15,17), (7,24,25) and their multiples'], [/QM|शिडी|ladder/, 'युक्ती: त्रिकूट ओळखा (6, 8 → 10); काटकोनातून लंब = (दोन बाजूंचा गुणाकार) ÷ कर्ण', 'Trick: spot the triplet (6, 8 → 10); the perpendicular from the right angle = (product of the two sides) ÷ hypotenuse'], [null, 'युक्ती: 20 व 21 सारख्या बाजू पाहताच त्रिकूट ओळखा (20, 21, 29); कर्ण काढून बेरीज करा', 'Trick: spot the triplet at once from sides like 20 and 21 (20, 21, 29); find the hypotenuse and add']],
    m7lineStmt: [[null, 'युक्ती: त्रिकोणाचे कोनदुभाजक, लंबदुभाजक, मध्यगा व शिरोलंब — चारही एकसंपाती असतात', 'Trick: angle bisectors, perpendicular bisectors, medians and altitudes of a triangle — all four are concurrent']],
    m7quad: [[null, 'युक्ती: कर्ण लंब ⇒ समभुज चौकोन/पतंग; कर्ण एकरूप ⇒ आयत; दोन्ही ⇒ चौरस', 'Trick: perpendicular diagonals ⇒ rhombus/kite; congruent diagonals ⇒ rectangle; both ⇒ square']],
    m7sqArea: [[/मध्यबिंदू|midpoints/, 'युक्ती: मध्यबिंदू जोडून बनणारा चौरस = मोठ्याच्या निम्मा', 'Trick: the square made by joining the midpoints = half of the big one'], [/कर्ण|diagonal/, 'युक्ती: चौरसाची बाजू = कर्ण ÷ √2; क्षेत्रफळ = कर्ण² ÷ 2', 'Trick: side of a square = diagonal ÷ √2; area = diagonal² ÷ 2'], [null, 'युक्ती: चौरसाची बाजू = √क्षेत्रफळ (729 → 27), परिमिती = 4 × बाजू; समान परिमितीचा चौरस: बाजू = (l + b) ÷ 2', 'Trick: side of a square = √area (729 → 27), perimeter = 4 × side; square with the same perimeter: side = (l + b) ÷ 2']],
    m7road: [[null, 'युक्ती: बाहेरचा रस्ता = 2w(l + b) + 4w²; आतला रस्ता = 2w(l + b) − 4w²', 'Trick: outer road = 2w(l + b) + 4w²; inner road = 2w(l + b) − 4w²']],
    m7circle: [[/कुंपण|fenced|fence/, 'युक्ती: परिघ = 22/7 × व्यास (700 → 2200); मग × फेऱ्या × दर', 'Trick: circumference = 22/7 × diameter (700 → 2200); then × rounds × rate'], [/चौरस|square/, 'युक्ती: तार L: चौरसाचे क्षेत्रफळ = (L/4)², वर्तुळाचे = L²/(4π) — वर्तुळ नेहमी मोठे', 'Trick: wire L: square area = (L/4)², circle area = L²/(4π) — the circle is always bigger'], [null, 'युक्ती: अर्धपरिघ − व्यास = r(π − 2) = 8r/7 ⇒ r = फरक × 7/8', 'Trick: semicircumference − diameter = r(π − 2) = 8r/7 ⇒ r = difference × 7/8']],
    m7squareCircle: [[/चार समान|Four equal|प्रत्येक वर्तुळ|each circle/, 'युक्ती: मधला भाग = (2r)² − πr² = r²(4 − π) = 6r²/7', 'Trick: the middle part = (2r)² − πr² = r²(4 − π) = 6r²/7'], [null, 'युक्ती: वर्तुळातील चौरसाचे क्षेत्रफळ = 2r²; रेखांकित = πr² − 2r² = 8r²/7', 'Trick: square inside the circle = 2r²; shaded = πr² − 2r² = 8r²/7']],
    m7eqTri: [[/समभुज चौकोन|rhombus/, 'युक्ती: अर्धे कर्ण काटकोन त्रिकोण करतात — बाजू = √((d₁/2)² + (d₂/2)²)', 'Trick: the half-diagonals make a right triangle — side = √((d₁/2)² + (d₂/2)²)'], [null, 'युक्ती: समभुज त्रिकोणाचे क्षेत्रफळ = (√3/4) × a²', 'Trick: area of an equilateral triangle = (√3/4) × a²']],
    m7perimCut: [[null, 'युक्ती: कोपऱ्यातून कापले → परिमिती तेवढीच; बाजूच्या मधून कापले → 2 × खोली ने वाढते', 'Trick: cut from a corner → the perimeter stays the same; cut from the middle of a side → it increases by 2 × depth']],
    m7solid: [[/पृष्ठफळ|surface area/, 'युक्ती: घनाचे पृष्ठफळ = 6a² ⇒ a = √(पृष्ठफळ ÷ 6) (294 → 7), घनफळ = a³', 'Trick: surface area of a cube = 6a² ⇒ a = √(SA ÷ 6) (294 → 7), volume = a³'], [/lb|bh/, 'युक्ती: घनफळ = √(lb × bh × hl)', 'Trick: volume = √(lb × bh × hl)'], [/चकत्या|discs/, 'युक्ती: चकत्या = (R² × H) ÷ (r² × t) — π रद्द होतो', 'Trick: discs = (R² × H) ÷ (r² × t) — π cancels'], [null, 'युक्ती: गोल = 4/3 πr³, शंकू = 1/3 πr²h — r = 7 किंवा 21 असेल तर 22/7 पटकन रद्द होते', 'Trick: sphere = 4/3 πr³, cone = 1/3 πr²h — with r = 7 or 21, 22/7 cancels quickly']],
    m7soil: [[/किती मीटर लांबीचा|How many metres of road/, 'युक्ती: सेमी → मी (÷100); रस्त्याची लांबी = मातीचे घनफळ ÷ (रुंदी × जाडी)', 'Trick: cm → m (÷100); length of road = volume of soil ÷ (width × thickness)'], [null, 'युक्ती: खड्ड्याचे घनफळ = रस्त्याचे क्षेत्रफळ × जाडी ⇒ जाडी = घनफळ ÷ (लांबी × रुंदी); किमी चे मीटर करायला विसरू नका', 'Trick: volume of the pit = area of the road × thickness ⇒ thickness = volume ÷ (length × breadth); change km to metres first']],
    m7tank: [[null, 'युक्ती: 1 घनमीटर = 1000 लीटर; उरलेला भाग = (1 − भरलेला भाग) × एकूण', 'Trick: 1 cubic metre = 1000 litres; part to fill = (1 − filled part) × total']],
    m7euler: [[null, 'युक्ती: ऑयलर — पृष्ठे + शिरोबिंदू = कडा + 2 (इष्टिकाचिती: 6 + 8 = 12 + 2)', "Trick: Euler — faces + vertices = edges + 2 (cuboid: 6 + 8 = 12 + 2)"]],
    m7graph: [[null, 'युक्ती: स्तंभांचे आकडे आधी एका ओळीत लिहा, मग फक्त विचारलेले स्तंभ मिळवा; गुणोत्तर सोपे करायला म.सा.वि.', 'Trick: write the bar values in one line first, then add only the bars asked; simplify the ratio with the H.C.F.']],
    m7pie: [[null, 'युक्ती: उरलेला % = 100 − दिलेले; ज्याची संख्या दिली त्याच्या % वरून 1% = ?, मग एकूण', 'Trick: missing % = 100 − the given ones; from the item whose number is given find 1%, then the total']],
    r7clock: [[/ओलांडतो|cross/, 'युक्ती: काटे प्रत्येक तासात एकदा भेटतात (h वाजून सुमारे 5½ × h मिनिटांनी) — फक्त 11 ते 12 च्या तासात भेट नाही (ती 12:00 ला); म्हणून तास मोजा व 11–12 चा तास वगळा', 'Trick: the hands meet once in every hour (about 5½ × h minutes past h) — except in the hour 11 to 12 (that meeting is at 12:00); so count the hours and leave out 11–12'], [null, 'युक्ती: कोन = |30 × तास − 5.5 × मिनिटे|; 180 पेक्षा जास्त आला तर 360 मधून वजा करा', 'Trick: angle = |30 × hours − 5.5 × minutes|; if more than 180, subtract from 360']],
    r7score: [[/चुकली|were wrong/, 'युक्ती: सगळी बरोबर मानून गुण काढा; कमी पडलेले गुण ÷ (बरोबरचे + कापलेले) = चुका', 'Trick: assume all right; marks short ÷ (marks for right + marks cut) = wrong answers'], [null, 'युक्ती: सर्व बरोबर मानून गुण काढा; प्रत्येक चूक (बरोबरचे + कापलेले) गुण कमी करते', 'Trick: assume all correct; each wrong shot reduces (marks for correct + marks cut)']],
    r7legs: [[/दुपटीपेक्षा|twice the number/, 'युक्ती: जादा पाय ÷ 2 = चार पायांचे प्राणी', 'Trick: extra legs ÷ 2 = four-legged animals'], [null, 'युक्ती: सर्व 2 पायांचे मानून पाय मोजा; जादा पाय ÷ 2 = 4 पायांचे प्राणी', 'Trick: assume all have 2 legs; extra legs ÷ 2 = four-legged animals']],
    r7cubePaint: [[null, 'युक्ती: 3 बाजू = 8, 2 बाजू = 12(n−2), 1 बाजू = 6(n−2)², 0 बाजू = (n−2)³', 'Trick: 3 faces = 8, 2 faces = 12(n−2), 1 face = 6(n−2)², 0 faces = (n−2)³']],
    r7alphaPos: [[null, 'युक्ती: EJOTY (5, 10, 15, 20, 25) लक्षात ठेवा; उजवीकडून n वे = डावीकडून (27 − n) वे', 'Trick: remember EJOTY (5, 10, 15, 20, 25); n-th from the right = (27 − n)-th from the left']],
    r7triNum: [[null, 'युक्ती: n वी त्रिकोणी संख्या = n(n+1)/2 (A=1, B=3, C=6, D=10, E=15 …)', 'Trick: n-th triangular number = n(n+1)/2 (A=1, B=3, C=6, D=10, E=15 …)']],
    r7syllog: [[null, 'युक्ती: वेन आकृती काढा — "सर्व" म्हणजे वर्तुळ आत, "काही" म्हणजे छेद; जे प्रत्येक आकृतीत खरे तेच निश्चित', 'Trick: draw Venn circles — "all" means one inside the other, "some" means overlapping; only what is true in every drawing definitely follows']],
    m7inscribed: [[null, 'युक्ती: प्रत्येक कोनाच्या दोन्ही भुजा वर्तुळावर कोणत्या दोन बिंदूंवर पडतात ते पाहा — एकाच जीवेवरचे (एकाच कंसातील) परिघी कोन समान', 'Trick: see on which two points of the circle the arms of each angle end — angles on the same chord (same arc) are equal']],
    r7figGroup: [[null, 'युक्ती: प्रत्येक आकृतीच्या बाजू व आतील ठिपके मोजा; दोन्हींतील संबंध (फरक किंवा पट) सगळ्या आकृत्यांत सारखा असतो', 'Trick: count the sides and the dots inside each figure; the relation (difference or times) is the same in every figure']],
    r7wordMake: [[null, 'युक्ती: आधी ओळखीचा शेवट शोधा (ER, LE, ET, OR); शब्द लिहून प्रत्येक अक्षराखाली क्रमांक लिहा', 'Trick: first find a known ending (ER, LE, ET, OR); write the word and number every letter']],
    r7unitAnalogy: [[null, 'युक्ती: SI एकके शास्त्रज्ञांच्या नावावरून — न्यूटन (बल), ज्यूल (कार्य), वॅट (शक्ती), पास्कल (दाब), अँपिअर, ओहम, व्होल्ट; जोडीतला संबंध तोच ठेवा', 'Trick: SI units named after scientists — Newton (force), Joule (work), Watt (power), Pascal (pressure), Ampere, Ohm, Volt; keep the same relation as in the first pair']],
    r7capital: [[null, 'युक्ती: प्रत्येक शहरापुढे मनात राज्य लिहा — जे शहर कुठल्याही राज्याची राजधानी नाही ते वेगळे (अमृतसर, नागपूर, पुणे)', 'Trick: say the state next to each city — the city that is no state’s capital is the odd one (Amritsar, Nagpur, Pune)']],
    r7headstand: [[/शीर्षासन|Shirshasana/, 'युक्ती: शीर्षासनात (पुढे वाकून डोके खाली) हात जागा बदलत नाहीत — उभा असताना जो हात जिकडे, तोच उत्तर; एकाच बाजूला दोनदा काटकोन = तोंड उलट दिशेला', 'Trick: in Shirshasana (bending forward, head down) the hands do not change sides — the direction of the hand while standing is the answer; two right angles to one side = facing the opposite way'], [null, 'युक्ती: उजवा हात = तोंडाच्या दिशेपासून घड्याळाच्या दिशेने 90°, डावा = उलट 90°; दोनदा एकाच बाजूला काटकोन = उलट दिशा', 'Trick: right hand = 90° clockwise from the facing direction, left = 90° anticlockwise; two right angles to one side = the opposite direction']],
    r7setCode: [[null, 'युक्ती: तिन्ही संकेतांत असलेला अंक/चिन्ह = तिन्ही शब्दांतील सामाईक अक्षर; फक्त दोन संकेतांत सामाईक = त्या दोन शब्दांतील दुसरे सामाईक अक्षर; उरलेले आपोआप', 'Trick: the digit/symbol in all three codes = the letter in all three words; common to only two codes = the other letter common to those two words; the rest follow']],
    r7symCalc: [[null, 'युक्ती: आधी प्रत्येक चिन्हाखाली त्याची संख्या लिहा; मग BODMAS — × व ÷ आधी (डावीकडून), नंतर + व −; उत्तराची संख्या तक्त्यात पाहून चिन्हात बदला', 'Trick: first write the number under each symbol; then BODMAS — × and ÷ first (from the left), then + and −; turn the answer back into its symbol from the table']],
    r7pyramid: [[null, 'युक्ती: पहिल्या जोडीतील एक पद कुठे गेले ते पाहा — मधल्या रेषेचा आरसा (डावीकडून k वे ↔ उजवीकडून k वे), उजवीकडचा शेजारी किंवा खाली तिरपे; मधल्या रेषेवरचे पद आरशात तसेच राहते', 'Trick: see where one term of the first pair went — mirror about the middle line (k-th from left ↔ k-th from right), next one to the right, or diagonally below; a term on the middle line stays in a mirror']],
    r7groupLetters: [[null, 'युक्ती: प्रत्येक गटातून 2 अक्षरे → गट k ची अक्षरे 2k−1 व 2k व्या स्थानी; 10 पर्यंत मूळ संख्या फक्त 2, 3, 5, 7', 'Trick: 2 letters from each group → group k gives places 2k−1 and 2k; the primes up to 10 are only 2, 3, 5, 7']],
    r7rhythm: [[null, 'युक्ती: पहिले पद पुन्हा कुठे येते ते पाहा → गटाची लांबी; मालिका गटांत तोडा व प्रत्येक ? खाली दुसऱ्या गटातील त्याच जागेचे पद लिहा', 'Trick: see where the first term comes again → length of the group; break the series into groups and under each ? write the term at the same place in another group']],
    r7triQuad: [[null, 'युक्ती: सर्व बिंदूंना अक्षरे द्या; आधी एका भागाचे, मग 2 भाग जोडून, 3 भाग जोडून होणारे आकार मोजा — त्रिकोण (3 कोपरे) व चौकोन (4 कोपरे) वेगवेगळ्या ओळीत लिहा', 'Trick: name every point with a letter; count the shapes of one part, then of 2 parts joined, 3 parts joined — write triangles (3 corners) and quadrilaterals (4 corners) in separate lists']],
    r7words: [[/स्वर|vowel/, 'युक्ती: प्रत्येक शब्दातील a, e, i, o, u वर गोल करा व वेगवेगळे स्वर मोजा — y स्वर नाही; information, about सारख्या शब्दांत 3 स्वर येतात', 'Trick: circle a, e, i, o, u in each word and count the different ones — y is not a vowel; words like information, about have 3'], [null, 'युक्ती: प्रत्येक शब्दाखाली पेन्सिलने खूण करत मोजा — एकही शब्द सुटत नाही', 'Trick: tick each word with a pencil as you count — no word is missed']],
  };
  const addTrick = (key, q) => {
    if (!q || (q.steps || []).some(s => /युक्ती|Trick/.test(String(s)))) return q;
    const rules = TRICK7[key]; if (!rules) return q;
    const r = rules.find(([rx]) => !rx || rx.test(q.q)); if (!r) return q;
    q.steps = [...(q.steps || []), LNG(r[1], r[2])];
    return q;
  };
  const T = S.T;

  // o: { a, w:[...], fmt?, q, steps } — numbers or strings; integer answers get near misses if short
  function mk(R, o) {
    // J4 (2026-12-10): no option shows a long decimal or float noise (666.6666…, 199.99999999999997) — rounded to 2 places
    const fmt0 = o.fmt || (v => String(v)), fmt = v => String(fmt0(v)).replace(/\d+\.\d{4,}/g, m => String(+(+m).toFixed(2)));
    const A = fmt(o.a), ws = [];
    const add = v => { if (v === undefined || v === null || (typeof v === 'number' && !isFinite(v))) return; const s = fmt(v); if (s && s !== A && !ws.includes(s) && !/NaN|undefined|Infinity/.test(s)) ws.push(s); };
    o.w.forEach(add);
    if (typeof o.a === 'number' && Number.isInteger(o.a)) for (let k = 1; ws.length < 3 && k < 40; k++) [o.a + k, o.a - k].forEach(v => ws.length < 3 && v > 0 && add(v));
    if (ws.length < 3) return null;
    const opts = R.shuffle([A, ...ws.slice(0, 3)]);
    return { q: o.q, fig: o.fig || '', sfig: o.sfig || '', options: { A: opts[0], B: opts[1], C: opts[2], D: opts[3] }, answer: 'ABCD'[opts.indexOf(A)], steps: o.steps || [] };
  }
  const def = (key, name, gen) => { T[key] = { name, gen: (R, L) => addTrick(key, gen(R, L || 2)) }; };   // every question ends with a 30-second युक्ती
  const nf = v => (Math.abs(v) >= 10000 ? v.toLocaleString('en-IN') : String(v));
  const rs = v => nf(v) + LNG(' रुपये', " rupees");
  const r2 = v => Math.round(v * 100) / 100;
  const dec = v => String(r2(v));
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const fr = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; p /= g; q /= g; return q === 1 ? String(p) : `${p}/${q}`; };
  const deg = v => v + '°';
  const sq = v => v + LNG(' चौसेमी', " sq.cm.");
  const sign = (c, first) => (c < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + ')) + Math.abs(c);
  // a·v term with sign: term(3,'x',true) = "3x", term(-1,'y') = " − y"
  const term = (c, v, first) => c === 0 ? '' : (c < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + ')) + (Math.abs(c) === 1 && v ? '' : Math.abs(c)) + v;
  // पातळी: a type's variants are listed easy → hard; सोपी takes the first ones, कठीण the last ones
  const vt = (R, Lv, order) => { const n = order.length, a = Lv === 1 ? 0 : Lv === 2 ? Math.floor(n / 3) : Math.floor(n / 2), b = Lv === 1 ? Math.max(0, Math.ceil(n / 2) - 1) : n - 1; return order[R.ri(a, b)]; };

  // ── figures (inline SVG → PNG when saved), drawn like the paper's figures ──
  const SF = 'font-family="Nirmala UI, Noto Sans Devanagari, Mangal, Arial, sans-serif"';
  const svg = (w, h, body) => `<svg class="qfig" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const tx = (x, y, t, o = '') => `<text x="${r2(x)}" y="${r2(y)}" ${SF}${/font-size=/.test(o) ? '' : ' font-size="13"'}${/text-anchor=/.test(o) ? '' : ' text-anchor="middle"'} ${o}>${t}</text>`;
  const INK = 'stroke="#222" stroke-width="2"';
  const ln = (x1, y1, x2, y2, o = INK) => `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" ${o}/>`;
  const pg = (ps, o) => `<polygon points="${ps.map(p => p.map(r2).join(',')).join(' ')}" ${o}/>`;
  const dot = (x, y) => `<circle cx="${r2(x)}" cy="${r2(y)}" r="3" fill="#222"/>`;
  const GRAY = 'fill="#b8c0c8"', HL = 'fill="#b45309" font-weight="700"';

  /* ═════════════ गणित: संख्या ═════════════ */
  def('m7oddSum', 'विषम संख्यांची बेरीज, घनांची बेरीज', (R, Lv) => {
    if (vt(R, Lv, [1, 2]) === 1) {
      const n = R.pick([20, 25, 30, 40, 50, 60]), top = 2 * n;
      return mk(R, { q: LNG(`1 ते ${top} पर्यंतच्या सर्व विषम संख्यांची बेरीज किती?`, `What is the sum of all the odd numbers from 1 to ${top}?`), a: n * n, fmt: nf, w: [n * (n + 1), (top * (top + 1)) / 2, (n - 1) * (n - 1), n * n + n],
        steps: [LNG(`1 ते ${top} मध्ये ${n} विषम संख्या आहेत`, `There are ${n} odd numbers from 1 to ${top}`), LNG(`पहिल्या n विषम संख्यांची बेरीज = n²`, "Sum of the first n odd numbers = n²"), `${n}² = ${nf(n * n)}`] });
    }
    const n = R.ri(5, 10), s = (n * (n + 1)) / 2;
    return mk(R, { q: LNG(`√(1³ + 2³ + 3³ + … + ${n}³) = किती?`, `√(1³ + 2³ + 3³ + … + ${n}³) = ?`), a: s, w: [s + n, s - 1, n * n, s + 2],
      steps: [`1³ + 2³ + … + n³ = (1 + 2 + … + n)²`, LNG(`म्हणून वर्गमूळ = 1 + 2 + … + ${n} = ${n}×${n + 1}/2 = ${s}`, `So the square root = 1 + 2 + … + ${n} = ${n}×${n + 1}/2 = ${s}`)] });
  });

  def('m7recur', 'आवर्ती दशांश अपूर्णांक', (R, Lv) => {
    const p = R.ri(11, 98); if (p % 11 === 0) return null;
    const ab = String(p).padStart(2, '0');
    return mk(R, { q: LNG(`${p}/99 = किती?`, `${p}/99 = ?`), a: LNG(`0.${ab} (${ab} वर बार)`, `0.${ab} (bar on ${ab})`), w: [`0.${ab}`, LNG(`0.${ab}${ab[0]} (${ab}${ab[0]} वर बार)`, `0.${ab}${ab[0]} (bar on ${ab}${ab[0]})`), LNG(`0.${ab[1]}${ab[0]} (${ab[1]}${ab[0]} वर बार)`, `0.${ab[1]}${ab[0]} (bar on ${ab[1]}${ab[0]})`), `0.${ab}0${ab}`],
      steps: [LNG(`भाजक 99 असल्यास अंशातील दोन अंक पुन्हा पुन्हा येतात`, "When the denominator is 99, the two digits of the numerator repeat again and again"), LNG(`${p}/99 = 0.${ab}${ab}${ab}… = 0.${ab} (${ab} वर बार)`, `${p}/99 = 0.${ab}${ab}${ab}… = 0.${ab} (bar on ${ab})`)] });
  });

  def('m7between', 'परिमेय संख्या कोणत्या पूर्णांकांच्या दरम्यान', (R, Lv) => {
    const q = R.pick([7, 9, 11, 13]), k = R.ri(3, 11), p = -(k * q + R.ri(1, q - 1));
    const lo = -(k + 1), hi = -k, a = lo * hi;
    return mk(R, { q: LNG(`${p}/${q} ही परिमेय संख्या ज्या दोन लगतच्या पूर्णांकांच्या दरम्यान आहे, त्या पूर्णांकांचा गुणाकार किती?`, `The rational number ${p}/${q} lies between two consecutive integers. What is the product of those integers?`), a, w: [-a, k * (k - 1), (k + 1) * (k + 2), -k * (k - 1)],
      steps: [`${p}/${q} = ${r2(p / q)}`, LNG(`ती ${lo} आणि ${hi} यांच्या दरम्यान आहे`, `It lies between ${lo} and ${hi}`), `(${lo}) × (${hi}) = ${a}`] });
  });

  def('m7lcmOdd', 'क्रमवार विषम संख्यांचा ल.सा.वि.', (R, Lv) => {
    const n = R.pick([21, 27, 33, 37, 39, 41, 43, 47, 49, 51, 53, 57, 59, 61, 63, 67, 69, 71, 73, 79, 81, 87, 89, 91, 93]);
    const L = n * (n + 2), big = R.r() < 0.5;
    return mk(R, { q: LNG(`दोन क्रमवार विषम नैसर्गिक संख्यांचा ल.सा.वि. ${nf(L)} आहे. तर त्यांपैकी ${big ? 'मोठी' : 'लहान'} संख्या कोणती?`, `The L.C.M. of two consecutive odd natural numbers is ${nf(L)}. Which is the ${big ? 'greater' : 'smaller'} of the two numbers?`), a: big ? n + 2 : n, w: [big ? n : n + 2, n - 2, n + 4, n + 1],
      steps: [LNG('क्रमवार विषम संख्या सहमूळ असतात, म्हणून ल.सा.वि. = त्यांचा गुणाकार', "Consecutive odd numbers are co-prime, so L.C.M. = their product"), `${n} × ${n + 2} = ${nf(L)}`, LNG(`${big ? 'मोठी' : 'लहान'} संख्या = ${big ? n + 2 : n}`, `${big ? 'Greater' : 'Smaller'} number = ${big ? n + 2 : n}`)] });
  });

  def('m7greatest', 'परिमेय संख्यांची तुलना', (R, Lv) => {
    const pool = [[16, 27], [5, 9], [2, 3], [125, 243], [7, 12], [3, 5], [5, 8], [11, 16], [4, 7], [9, 14], [13, 20], [17, 25], [7, 10], [3, 4], [5, 6], [8, 13]];
    const f = R.shuffle(pool).slice(0, 4), big = R.r() < 0.6, v = f.map(([p, q]) => p / q);
    if (new Set(v).size < 4) return null;
    const i = v.indexOf(big ? Math.max(...v) : Math.min(...v));
    return mk(R, { q: LNG(`${f.map(([p, q]) => `${p}/${q}`).join(', ')} यांपैकी ${big ? 'सर्वांत मोठी' : 'सर्वांत लहान'} परिमेय संख्या कोणती?`, `Which is the ${big ? 'greatest' : 'smallest'} rational number of ${f.map(([p, q]) => `${p}/${q}`).join(', ')}?`), a: `${f[i][0]}/${f[i][1]}`, w: f.filter((_, j) => j !== i).map(([p, q]) => `${p}/${q}`),
      steps: [f.map(([p, q]) => `${p}/${q} ≈ ${r2(p / q)}`).join(', '), LNG(`${big ? 'मोठी' : 'लहान'} = ${f[i][0]}/${f[i][1]}`, `${big ? 'Greatest' : 'Smallest'} = ${f[i][0]}/${f[i][1]}`)] });
  });

  def('m7index', 'घातांक', (R, Lv) => {
    const t = vt(R, Lv, [3, 1, 2]);
    if (t === 1) {
      const m = R.ri(2, 5), n = R.ri(2, 4), p = R.ri(2, 6), q = R.ri(1, 3), e = m * n - p - 2 * q;
      if (e < 1 || e > 6) return null;
      return mk(R, { q: LNG(`(2^${m})^${n} ÷ (2^${p} × 4^${q}) = किती?`, `(2^${m})^${n} ÷ (2^${p} × 4^${q}) = ?`), a: 2 ** e, w: [2 ** (e + 1), 2 ** (e - 1) || 3, 2 ** (e + 2), e * 2 + 2],
        steps: [`(2^${m})^${n} = 2^${m * n}`, `4^${q} = 2^${2 * q}`, `2^${m * n} ÷ 2^${p + 2 * q} = 2^${e} = ${2 ** e}`] });
    }
    if (t === 2) {
      const b = R.pick([2, 3, 4, 5]), x = R.ri(2, 4), s = b ** x * (1 + b);
      return mk(R, { q: LNG(`${b}^x + ${b}^(x+1) = ${nf(s)} तर x = किती?`, `If ${b}^x + ${b}^(x+1) = ${nf(s)}, then x = ?`), a: x, w: [x + 1, x - 1 || 5, x + 2, 2 * x],
        steps: [`${b}^x + ${b}^(x+1) = ${b}^x (1 + ${b}) = ${b}^x × ${1 + b}`, `${b}^x = ${nf(s)} ÷ ${1 + b} = ${b ** x}`, `x = ${x}`] });
    }
    const a = R.pick([[27, 3, 3], [8, 3, 2], [64, 3, 4], [125, 3, 5]]), b = R.pick([[36, 2, 6], [25, 2, 5], [49, 2, 7], [16, 2, 4], [81, 2, 9]]);
    const v = a[2] * b[2];
    return mk(R, { q: LNG(`${a[0]}^(1/${a[1]}) × ${b[0]}^(1/${b[1]}) = किती?`, `${a[0]}^(1/${a[1]}) × ${b[0]}^(1/${b[1]}) = ?`), a: v, w: [a[0] + b[0], a[2] + b[2], v * 2, a[2] * b[0]],
      steps: [`${a[0]}^(1/3) = ∛${a[0]} = ${a[2]}`, `${b[0]}^(1/2) = √${b[0]} = ${b[2]}`, `${a[2]} × ${b[2]} = ${v}`] });
  });

  def('m7nested', 'चार क्रमवार संख्यांचा गुणाकार + 1 चे वर्गमूळ', (R, Lv) => {
    const n = R.ri(5, 32), a = n * n + 3 * n + 1;
    return mk(R, { q: LNG(`√(${n} × ${n + 1} × ${n + 2} × ${n + 3} + 1) = किती?`, `√(${n} × ${n + 1} × ${n + 2} × ${n + 3} + 1) = ?`), a, fmt: nf, w: [a + 1, a - 1, (n + 1) * (n + 2), n * (n + 3)],
      steps: [`n(n+1)(n+2)(n+3) + 1 = (n² + 3n + 1)²`, `n = ${n}: ${n}² + 3×${n} + 1 = ${a}`] });
  });

  def('m7sqFrac', 'वर्गांच्या फरकाने सोपे करणे', (R, Lv) => {
    const b = R.ri(9, 16), A = b * b;
    if (R.r() < 0.5) return mk(R, { q: LNG(`(${A}² − 1) ÷ (${b}² − 1) = किती?`, `(${A}² − 1) ÷ (${b}² − 1) = ?`), a: b * b + 1, fmt: nf, w: [b * b - 1, b * b, A + b, b * b + 2],
      steps: [LNG(`${A} = ${b}², म्हणून ${A}² − 1 = (${b}² − 1)(${b}² + 1)`, `${A} = ${b}², so ${A}² − 1 = (${b}² − 1)(${b}² + 1)`), LNG(`उत्तर = ${b}² + 1 = ${b * b + 1}`, `Answer = ${b}² + 1 = ${b * b + 1}`)] });
    return mk(R, { q: LNG(`(${A}² − 1) ÷ (${b}² + 1) = किती?`, `(${A}² − 1) ÷ (${b}² + 1) = ?`), a: b * b - 1, fmt: nf, w: [b * b + 1, b * b, A - b, b * b - 2],
      steps: [`${A}² − 1 = (${b}² − 1)(${b}² + 1)`, LNG(`उत्तर = ${b}² − 1 = ${b * b - 1}`, `Answer = ${b}² − 1 = ${b * b - 1}`)] });
  });

  def('m7inverse', 'बेरीज व गुणाकार व्यस्त', (R, Lv) => {
    const p = R.ri(2, 9), q = R.ri(2, 9), r = R.ri(2, 9), s = R.ri(2, 9);
    if (gcd(p, q) > 1 || gcd(r, s) > 1 || p === q || r === s) return null;
    const N = q * s, D = p * r, A = fr(-N, D), P = fr(N, D);
    return mk(R, { q: LNG(`${p}/${q} च्या गुणाकार व्यस्त संख्येला ${r}/${s} च्या गुणाकार व्यस्त संख्येने गुणले असता येणाऱ्या गुणाकाराची बेरीज व्यस्त संख्या कोणती?`, `The multiplicative inverse of ${p}/${q} is multiplied by the multiplicative inverse of ${r}/${s}. What is the additive inverse of the product?`), a: A, w: [P, fr(-D, N), fr(D, N), fr(-p * s, q * r)],
      steps: [LNG(`${p}/${q} चा गुणाकार व्यस्त = ${q}/${p}; ${r}/${s} चा = ${s}/${r}`, `Multiplicative inverse of ${p}/${q} = ${q}/${p}; of ${r}/${s} = ${s}/${r}`), LNG(`गुणाकार = ${P}`, `Product = ${P}`), LNG(`बेरीज व्यस्त = ${A}`, `Additive inverse = ${A}`)] });
  });

  def('m7stmt', 'संख्यांबाबत अचूक / चुकीचे विधान', (R, Lv) => {
    const TRUE = [LNG('प्रत्येक मूळ संख्या ही नैसर्गिक संख्या असते.', "Every prime number is a natural number."), LNG('प्रत्येक परिमेय संख्या ही वास्तव संख्या असते.', "Every rational number is a real number."), LNG('जोडमूळ संख्यांचा म.सा.वि. 1 असतो.', "The H.C.F. of twin primes is 1."), LNG('प्रत्येक पूर्ण संख्या ही परिमेय संख्या असते.', "Every whole number is a rational number."),
      LNG('सर्वांत लहान मूळ संख्या 2 आहे.', "The smallest prime number is 2."), LNG('शून्य ही सम संख्या आहे.', "Zero is an even number."), LNG('2 ही एकमेव सम मूळ संख्या आहे.', "2 is the only even prime number."), LNG('दोन क्रमवार नैसर्गिक संख्या नेहमी सहमूळ असतात.', "Two consecutive natural numbers are always co-prime."), LNG('पूर्णांक संख्यांत धन, ऋण पूर्णांक व शून्य येतात.', "Integers include positive integers, negative integers and zero.")];
    const FALSE = [LNG('कोणत्याही दोन मूळ संख्यांची बेरीज नेहमी सम संख्याच येते.', "The sum of any two prime numbers is always an even number."), LNG('पूर्ण वर्गसंख्या नसलेल्या संख्यांची वर्गमुळे परिमेय संख्या असतात.', "The square roots of numbers that are not perfect squares are rational numbers."), LNG('1 ही मूळ संख्या आहे.', "1 is a prime number."), LNG('प्रत्येक परिमेय संख्या ही पूर्णांक असते.', "Every rational number is an integer."),
      LNG('दोन विषम संख्यांचा गुणाकार सम असतो.', "The product of two odd numbers is even."), LNG('प्रत्येक सम संख्या ही संयुक्त संख्या असते.', "Every even number is a composite number."), LNG('शून्य ही नैसर्गिक संख्या आहे.', "Zero is a natural number."), LNG('3 व 4 ने विभाज्य असणाऱ्या सर्व संख्या 8 ने विभाज्य असतात.', "All numbers divisible by 3 and 4 are divisible by 8.")];
    const wantFalse = R.r() < 0.6;
    const a = R.pick(wantFalse ? FALSE : TRUE), w = R.shuffle(wantFalse ? TRUE : FALSE).slice(0, 3);
    return mk(R, { q: LNG(`पुढीलपैकी ${wantFalse ? 'चुकीचे' : 'अचूक'} विधान ओळखा.`, `Identify the ${wantFalse ? 'false' : 'true'} statement from the following.`), a, w, steps: [LNG(`"${a}" — हे विधान ${wantFalse ? 'चुकीचे' : 'अचूक'} आहे; बाकीची तिन्ही विधाने ${wantFalse ? 'अचूक' : 'चुकीची'} आहेत.`, `"${a}" — this statement is ${wantFalse ? 'false' : 'true'}; the other three are ${wantFalse ? 'true' : 'false'}.`)] });
  });

  def('m7divisible', 'सर्व संख्यांना लागू होणारी विभाज्यता', (R, Lv) => {
    const base = R.pick([7, 11, 13]), k = R.shuffle([3, 5, 7, 9, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 49, 53, 59, 61, 67, 71, 73, 79]).filter(x => x % base && x * base < 1000).slice(0, 5);
    if (k.length < 5) return null;
    const ns = k.map(x => x * base);
    const all = [3, 7, 9, 11, 13].filter(d => d !== base);
    return mk(R, { q: LNG(`${ns.join(', ')} या सर्व संख्यांना खालीलपैकी कोणत्या संख्येने निःशेष भाग जातो?`, `Which of the following numbers divides all the numbers ${ns.join(', ')} exactly?`), a: base, w: R.shuffle(all).filter(d => !ns.every(n => n % d === 0)),
      steps: ns.map(n => `${n} = ${base} × ${n / base}`).slice(0, 3).concat([LNG(`म्हणून सर्वांना ${base} ने भाग जातो`, `So all of them are divisible by ${base}`)]) });
  });

  def('m7cycStmt', 'विभाज्यतेची विधाने', (R, Lv) => {
    const a = R.pick([[3, 4, 12], [2, 9, 18], [3, 5, 15], [4, 5, 20], [2, 7, 14], [5, 6, 30]]);
    const [x, y, z] = a, bad = R.pick([[3, 4, 8], [2, 6, 12], [4, 6, 24], [6, 10, 60]]);
    return mk(R, { q: LNG('खालीलपैकी अचूक विधान कोणते?', "Which of the following statements is true?"), a: LNG(`${x} व ${y} ने विभाज्य असणाऱ्या सर्व संख्या ${z} ने विभाज्य असतात.`, `All numbers divisible by ${x} and ${y} are divisible by ${z}.`),
      w: [LNG(`${bad[0]} व ${bad[1]} ने विभाज्य असणाऱ्या सर्व संख्या ${bad[2]} ने विभाज्य असतात.`, `All numbers divisible by ${bad[0]} and ${bad[1]} are divisible by ${bad[2]}.`), LNG(`${x} ने विभाज्य असणाऱ्या सर्व संख्या ${z} ने विभाज्य असतात.`, `All numbers divisible by ${x} are divisible by ${z}.`), LNG(`${z} ने विभाज्य असणारी संख्या ${z * 2} ने विभाज्य असतेच.`, `A number divisible by ${z} is always divisible by ${z * 2}.`)],
      steps: [LNG(`${x} व ${y} सहमूळ आहेत, म्हणून दोघांनी विभाज्य संख्या ${x}×${y} = ${z} ने विभाज्य असते`, `${x} and ${y} are co-prime, so a number divisible by both is divisible by ${x}×${y} = ${z}`), LNG(`${bad[0]} व ${bad[1]} सहमूळ नाहीत — उदा. ${bad[0] * bad[1] / gcd(bad[0], bad[1])} ला ${bad[2]} ने भाग जात नाही`, `${bad[0]} and ${bad[1]} are not co-prime — e.g. ${bad[0] * bad[1] / gcd(bad[0], bad[1])} is not divisible by ${bad[2]}`)] });
  });

  /* ═════════════ गणित: बीजगणित ═════════════ */
  def('m7identity', 'नित्यसमानता: विस्तार', (R, Lv) => {
    const a = R.ri(2, 7), b = R.ri(2, 7), x = R.pick(['x', 'a', 'm', 'p']), y = R.pick(['y', 'b', 'n', 'q']);
    if (x === 'a' && y !== 'b') return null;
    const t = vt(R, Lv, [1, 2, 3]);
    if (t === 1) {
      const A = `${a * a}${x}² − ${2 * a * b}${x}${y} + ${b * b}${y}²`;
      return mk(R, { q: LNG(`(${a}${x} − ${b}${y})² चा विस्तार कोणता?`, `Find the expansion of (${a}${x} − ${b}${y})².`), a: A, w: [`${a * a}${x}² + ${2 * a * b}${x}${y} + ${b * b}${y}²`, `${a * a}${x}² − ${a * b}${x}${y} + ${b * b}${y}²`, `${a * a}${x}² − ${b * b}${y}²`, `${a * a}${x}² − ${4 * a * b}${x}${y} + ${b * b}${y}²`],
        steps: ['(p − q)² = p² − 2pq + q²', `= (${a}${x})² − 2(${a}${x})(${b}${y}) + (${b}${y})²`, `= ${A}`] });
    }
    if (t === 2) {
      const A = `${2 * a * a}${x}² + ${2 * b * b}${y}²`;
      return mk(R, { q: `(${a}${x} + ${b}${y})² + (${a}${x} − ${b}${y})² = ?`, a: A, w: [`${4 * a * b}${x}${y}`, `${a * a}${x}² + ${b * b}${y}²`, `${a * a}${x}² − ${b * b}${y}²`, `${2 * a * a}${x}² − ${2 * b * b}${y}²`],
        steps: ['(p + q)² + (p − q)² = 2(p² + q²)', `= 2(${a * a}${x}² + ${b * b}${y}²) = ${A}`] });
    }
    const A = `${4 * a * b}${x}${y}`;
    return mk(R, { q: `(${a}${x} + ${b}${y})² − (${a}${x} − ${b}${y})² = ?`, a: A, w: [`${2 * a * b}${x}${y}`, `${2 * a * a}${x}² + ${2 * b * b}${y}²`, `${a * b}${x}${y}`, '0'],
      steps: ['(p + q)² − (p − q)² = 4pq', `= 4 × ${a}${x} × ${b}${y} = ${A}`] });
  });

  def('m7factor', 'अवयव पाडणे', (R, Lv) => {
    const t = vt(R, Lv, [1, 2, 3, 4]), x = R.pick(['x', 'a', 'm']);
    if (t === 1) {
      const k = R.ri(3, 13);
      return mk(R, { q: LNG(`(${x} + ${k})(${x} − ${k}) हे खालीलपैकी कोणत्या बैजिक राशीचे अवयव आहेत?`, `(${x} + ${k})(${x} − ${k}) are factors of which of the following algebraic expressions?`), a: `${x}² − ${k * k}`, w: [`${x}² + ${k * k}`, `${x}² − ${2 * k}${x} − ${k * k}`, `${x}² + ${2 * k}${x} − ${k * k}`, `${x}² − ${k}`],
        steps: ['(p + q)(p − q) = p² − q²', `= ${x}² − ${k * k}`] });
    }
    if (t === 2) {
      const a = R.ri(2, 9), d = R.pick([2, 3, 4, 5]), y = x === 'a' ? 'b' : 'y';
      return mk(R, { q: `${a * a}${x}² − (1/${d * d})${y}² = ?`, a: `(${a}${x} + ${y}/${d})(${a}${x} − ${y}/${d})`, w: [`(${a}${x} − ${y}/${d})(${a}${x} − ${y}/${d})`, `(${a * a}${x} + ${y}/${d})(${a * a}${x} − ${y}/${d})`, `(${a}${x} + ${d}${y})(${a}${x} − ${d}${y})`, `(${a}${x} + ${y}/${d * d})(${a}${x} − ${y}/${d * d})`],
        steps: [`${a * a}${x}² = (${a}${x})², (1/${d * d})${y}² = (${y}/${d})²`, 'p² − q² = (p + q)(p − q)'] });
    }
    if (t === 3) {
      const p = R.ri(2, 15), q = R.ri(2, 15); if (p === q) return null;
      const s = q - p, P = p * q, z = R.r() < 0.5 ? x : `(a − b)`;
      const A = `(${z} + ${p})(${z} − ${q})`;
      return mk(R, { q: LNG(`${z}² ${s >= 0 ? '−' : '+'} ${Math.abs(s) === 1 ? '' : Math.abs(s)}${z} − ${P} या त्रिपदीचे अवयव कोणते?`, `What are the factors of the trinomial ${z}² ${s >= 0 ? '−' : '+'} ${Math.abs(s) === 1 ? '' : Math.abs(s)}${z} − ${P}?`), a: A, w: [`(${z} − ${p})(${z} + ${q})`, `(${z} + ${q})(${z} − ${p})`.replace(/./g, c => c), `(${z} − ${p})(${z} − ${q})`, `(${z} + ${p})(${z} + ${q})`].filter(v => v !== A),
        steps: [LNG(`गुणाकार −${P} व बेरीज ${-s} असणाऱ्या संख्या: +${p} व −${q}`, `Numbers with product −${P} and sum ${-s}: +${p} and −${q}`), LNG(`म्हणून ${A}`, `So ${A}`)] });
    }
    const k = R.ri(1, 4), y = x === 'a' ? 'b' : 'y', kk = k === 1 ? '' : k;
    return mk(R, { q: LNG(`(${x}³ − ${k ** 3 === 1 ? '' : k ** 3}${y}³) चे अवयव खालीलपैकी कोणते?`, `What are the factors of (${x}³ − ${k ** 3 === 1 ? '' : k ** 3}${y}³)?`), a: `(${x} − ${kk}${y})(${x}² + ${kk}${x}${y} + ${k * k === 1 ? '' : k * k}${y}²)`,
      w: [`(${x} − ${kk}${y})(${x}² − ${kk}${x}${y} + ${k * k === 1 ? '' : k * k}${y}²)`, `(${x} + ${kk}${y})(${x}² − ${kk}${x}${y} + ${k * k === 1 ? '' : k * k}${y}²)`, `(${x} − ${kk}${y})(${x}² + ${2 * k}${x}${y} + ${k * k === 1 ? '' : k * k}${y}²)`],
      steps: ['p³ − q³ = (p − q)(p² + pq + q²)', `p = ${x}, q = ${kk}${y}`] });
  });

  def('m7perfect', 'पूर्ण वर्ग होण्यासाठी मधले पद', (R, Lv) => {
    const a = R.ri(2, 13), b = R.ri(2, 13), x = 'x', y = 'y';
    if (R.r() < 0.5) {
      const m = 2 * a * b;
      return mk(R, { q: LNG(`${a * a}${x}² + ${b * b}${y}² ही राशी पूर्ण वर्ग होण्यासाठी त्यात कोणते धन पद मिळवावे?`, `Which positive term should be added to ${a * a}${x}² + ${b * b}${y}² to make it a perfect square?`), a: `${m}${x}${y}`, w: [`${a * b}${x}${y}`, `${4 * a * b}${x}${y}`, `${a * a + b * b}${x}${y}`, `${m / 2 + 1}${x}${y}`],
        steps: [`(${a}${x} + ${b}${y})² = ${a * a}${x}² + 2·${a}${x}·${b}${y} + ${b * b}${y}²`, LNG(`मधले पद = ${m}${x}${y}`, `Middle term = ${m}${x}${y}`)] });
    }
    return mk(R, { q: `${x}² − ${2 * a}${x}${y} + ${a * a}${y}² = ?`, a: `(${x} − ${a}${y})(${x} − ${a}${y})`, w: [`(${x} + ${a}${y})(${x} − ${a}${y})`, `(${x} − ${2 * a}${y})(${x} − ${a}${y})`, `(${x} + ${a}${y})(${x} + ${a}${y})`],
      steps: ['p² − 2pq + q² = (p − q)²', `= (${x} − ${a}${y})²`] });
  });

  def('m7polyDeg', 'बहुपदीची कोटी व सहगुणक रूप', (R, Lv) => {
    if (R.r() < 0.5) {
      const m = R.ri(2, 5), n = R.ri(2, 4), c = R.ri(2, 30), d = R.ri(1, 12);
      return mk(R, { q: LNG(`(x^${m} − ${c})(x^${n} + ${d}x + 2) या गुणाकाराची कोटी किती?`, `What is the degree of the product (x^${m} − ${c})(x^${n} + ${d}x + 2)?`), a: m + n, w: [m * n, Math.max(m, n), m + n + 1, m + n - 1],
        steps: [LNG('गुणाकाराची कोटी = दोन्ही बहुपदींच्या कोटींची बेरीज', "Degree of a product = sum of the degrees of the two polynomials"), `${m} + ${n} = ${m + n}`] });
    }
    const n = R.ri(3, 6), k = R.ri(1, n - 1), c = R.ri(2, 9);
    const co = Array.from({ length: n + 1 }, (_, i) => (i === 0 ? 1 : i === n - k ? -c : 0));
    const A = `(${co.join(', ')})`.replace(/-/g, '−');
    return mk(R, { q: LNG(`(x^${n} − ${c}x${k === 1 ? '' : '^' + k}) या बहुपदीचे सहगुणक रूप कोणते?`, `What is the coefficient form of the polynomial (x^${n} − ${c}x${k === 1 ? '' : '^' + k})?`), a: A, w: [`(1, −${c})`, `(${co.slice(0, -1).join(', ')})`, `(${co.map(v => Math.abs(v)).join(', ')})`, `(${co.concat([0]).join(', ')})`].map(s => s.replace(/-/g, '−')),
      steps: [LNG(`x^${n} पासून x^0 पर्यंत सर्व सहगुणक लिहा (नसलेल्या पदासाठी 0)`, `Write all the coefficients from x^${n} to x^0 (0 for a missing term)`), `= ${A.replace(/-/g, '−')}`] });
  });

  def('m7polyAdd', 'बहुपदींची बेरीज-वजाबाकी', (R, Lv) => {
    const P = [R.ri(1, 6), R.ri(-9, 9), R.ri(-9, 9), R.ri(-12, 12)], Q = [P[0], R.ri(-14, 9), R.ri(-9, 9), R.ri(-12, 12)];
    const Dx = Q.map((v, i) => v - P[i]);
    const show = (c) => [term(c[0], 'x³', true), term(c[1], 'x²'), term(c[2], 'x'), term(c[3], '')].join('') || '0';
    const s0 = show(Dx.map(v => v)).replace(/^ \+ /, '').replace(/^ − /, '−');
    if (Dx.every(v => v === 0)) return null;
    return mk(R, { q: LNG(`${show(P)} या राशीत कोणती राशी मिळवल्यास बेरीज ${show(Q)} येईल?`, `Which expression should be added to ${show(P)} to get the sum ${show(Q)}?`), a: s0, w: [show(P.map((v, i) => v + Q[i])), show(Dx.map(v => -v)).replace(/^ \+ /, '').replace(/^ − /, '−'), show([0, Dx[1], -Dx[2], Dx[3]]).replace(/^ \+ /, '').replace(/^ − /, '−')],
      steps: [LNG('हवी असलेली राशी = बेरीज − दिलेली राशी', "Required expression = sum − given expression"), `= ${s0}`] });
  });

  def('m7linear', 'समीकरण सोडवणे', (R, Lv) => {
    const t = vt(R, Lv, [2, 1, 3]);
    if (t === 1) {
      const x = R.ri(1, 12), a = R.ri(2, 9), b = R.ri(1, 20), c = R.ri(2, 7), N = a * x + b; if (N % c) return null;
      return mk(R, { q: LNG(`(${a}x + ${b}) / ${c} = ${N / c} तर x = किती?`, `If (${a}x + ${b}) / ${c} = ${N / c}, then x = ?`), a: x, w: [x + 1, x * 2, N / c - b > 0 ? N / c - b : x + 3, x + 5],
        steps: [`${a}x + ${b} = ${N / c} × ${c} = ${N}`, `${a}x = ${N - b}`, `x = ${x}`] });
    }
    if (t === 2) {
      const n = R.ri(11, 40), p = R.ri(2, 5), q = R.ri(2, 4); if (p === q) return null; const s = (p + q) * n;
      return mk(R, { q: LNG(`एका संख्येच्या ${p} पटीत त्याच संख्येची ${q} पट मिळवली असता ${s} येतात. तर ती संख्या कोणती?`, `If ${p} times a number is added to ${q} times the same number, the result is ${s}. Which is the number?`), a: n, w: [n + p, n - q, s / p, n + 6].map(Math.round),
        steps: [`${p}x + ${q}x = ${s}`, `${p + q}x = ${s}`, `x = ${n}`] });
    }
    const x = R.ri(2, 15), A = R.pick([3, 5]), B = R.pick([2, 4]), lhs = (x - A) / A + (x + B) / B;
    if (!Number.isInteger(lhs * A * B)) return null;
    const c = lhs; if (!Number.isInteger(c)) return null;
    return mk(R, { q: LNG(`(x − ${A})/${A} + (x + ${B})/${B} = ${c} तर x = किती?`, `If (x − ${A})/${A} + (x + ${B})/${B} = ${c}, then x = ?`), a: x, w: [x + 2, x - 1 || 20, c, x + 4],
      steps: [LNG(`दोन्ही बाजूंना ${A * B} ने गुणा`, `Multiply both sides by ${A * B}`), `${B}(x − ${A}) + ${A}(x + ${B}) = ${c * A * B}`, `${A + B}x = ${c * A * B}`, `x = ${x}`] });
  });

  def('m7ageRatio', 'वयांचे गुणोत्तर', (R, Lv) => {
    const p = R.ri(2, 5), q = R.ri(p + 1, 8); if (gcd(p, q) > 1) return null;
    const k = R.ri(2, 6), t = R.ri(2, 8), A = p * k, B = q * k;
    const r1 = A + t, r2_ = B + t, g = gcd(r1, r2_);
    return mk(R, { q: LNG(`अ आणि ब यांच्या आजच्या वयांचे गुणोत्तर ${p}:${q} आहे. ${t} वर्षांनंतर ते ${r1 / g}:${r2_ / g} होईल. तर ब चे आजचे वय किती?`, `The ratio of the present ages of A and B is ${p}:${q}. After ${t} years it will be ${r1 / g}:${r2_ / g}. What is the present age of B?`), a: B, w: [A, B + t, B - t, r2_ / g * 2],
      steps: [LNG(`आजची वये ${p}k व ${q}k`, `Present ages ${p}k and ${q}k`), `(${p}k + ${t}) : (${q}k + ${t}) = ${r1 / g} : ${r2_ / g} → k = ${k}`, LNG(`ब चे वय = ${q} × ${k} = ${B} वर्षे`, `Age of B = ${q} × ${k} = ${B} years`)] });
  });

  def('m7value', 'राशीची किंमत', (R, Lv) => {
    const x = R.ri(-5, -1), y = R.ri(2, 6), z = R.pick([[2, 3], [1, 3], [3, 4], [1, 2]]), a = R.ri(2, 6), b = R.ri(2, 5), c = z[1] * R.ri(1, 3);
    const v = a * x - b * y + c * z[0] / z[1];
    return mk(R, { q: LNG(`x = ${x}, y = ${y}, z = ${z[0]}/${z[1]} असेल तर ${a}x − ${b}y + ${c}z ची किंमत किती?`, `If x = ${x}, y = ${y}, z = ${z[0]}/${z[1]}, what is the value of ${a}x − ${b}y + ${c}z?`), a: v, w: [-v, a * x + b * y + c * z[0] / z[1], v + 2 * b * y, v - c * z[0] / z[1] * 2],
      steps: [`${a}(${x}) − ${b}(${y}) + ${c}(${z[0]}/${z[1]})`, `= ${a * x} − ${b * y} + ${c * z[0] / z[1]} = ${v}`] });
  });

  /* ═════════════ गणित: शेकडेवारी, नफा-तोटा, व्याज ═════════════ */
  def('m7pctEq', 'शेकडेवारी: x चे a% = N चे b%', (R, Lv) => {
    const a = R.pick([10, 20, 25, 40, 50]), b = R.pick([5, 10, 15, 20, 30]), N = R.pick([1000, 2000, 4000, 8000, 6000, 12000]);
    const x = (b * N) / a; if (!Number.isInteger(x)) return null;
    return mk(R, { q: LNG(`x चे ${a}% = ${nf(N)} चे ${b}% असेल तर x = किती?`, `If ${a}% of x = ${b}% of ${nf(N)}, then x = ?`), a: x, fmt: nf, w: [Math.round((a * N) / b), x * 2, x / 2, N * b / 100],   // rounded: never a long decimal as an option (J4)
      steps: [LNG(`${nf(N)} चे ${b}% = ${nf(N * b / 100)}`, `${b}% of ${nf(N)} = ${nf(N * b / 100)}`), `x × ${a}/100 = ${nf(N * b / 100)}`, `x = ${nf(x)}`] });
  });

  def('m7ratioPct', 'शेकडेवारीवरून गुणोत्तर', (R, Lv) => {
    const p = R.pick([10, 20, 25, 30, 40]), q = R.pick([15, 20, 25, 50]); if (p === q) return null;
    const g = gcd(q, p);
    return mk(R, { q: LNG(`एका संख्येचे (x) ${p}% व दुसऱ्या संख्येचे (y) ${q}% समान आहेत. तर x : y = ?`, `${p}% of one number (x) is equal to ${q}% of another number (y). Then x : y = ?`), a: `${q / g} : ${p / g}`, w: [`${p / g} : ${q / g}`, `${(q + 5) / 5} : ${p / 5}`, `${q / g + 1} : ${p / g}`, `1 : 1`],
      steps: [`${p}x/100 = ${q}y/100`, `x/y = ${q}/${p} = ${q / g}/${p / g}`] });
  });

  def('m7priceSale', 'किंमत वाढ/घट व खप', (R, Lv) => {
    const up = R.r() < 0.5, a = R.pick([10, 20, 25, 30, 50]), b = R.pick([10, 15, 20, 25]);
    const ch = up ? (1 + a / 100) * (1 - b / 100) - 1 : (1 - a / 100) * (1 + b / 100) - 1, v = r2(ch * 100);
    const w = (n) => (n === 0 ? LNG('उत्पन्नात बदल नाही', "no change in income") : LNG(`${Math.abs(n)}% ${n > 0 ? 'वाढ' : 'घट'}`, `${Math.abs(n)}% ${n > 0 ? 'increase' : 'decrease'}`));
    return mk(R, { q: LNG(`एका वस्तूची किंमत ${a}% ने ${up ? 'वाढल्यामुळे' : 'कमी केल्यामुळे'} तिचा खप ${b}% ने ${up ? 'कमी झाला' : 'वाढला'}. तर एकूण उत्पन्नात शेकडा किती वाढ किंवा घट झाली?`, `The price of an item was ${up ? 'increased' : 'decreased'} by ${a}% and its sale ${up ? 'decreased' : 'increased'} by ${b}%. By what percent did the total income increase or decrease?`),
      a: w(v), w: [w(-v), w(up ? a - b : b - a), w(r2(v + 2.5)), w(0)],
      steps: [LNG(`नवे उत्पन्न = ${up ? 100 + a : 100 - a}% × ${up ? 100 - b : 100 + b}% = ${r2(100 + v)}%`, `New income = ${up ? 100 + a : 100 - a}% × ${up ? 100 - b : 100 + b}% = ${r2(100 + v)}%`), LNG(`बदल = ${v > 0 ? '+' : ''}${v}%`, `Change = ${v > 0 ? '+' : ''}${v}%`)] });
  });

  def('m7votes', 'निवडणूक: मतांची शेकडेवारी', (R, Lv) => {
    const p1 = R.pick([30, 35, 40, 45]), p2 = R.pick([20, 25, 30, 36]), p3 = 100 - p1 - p2; if (p3 <= 5) return null;
    const N = R.pick([20000, 24000, 30000, 32000, 36000, 40000, 45000]), v3 = (N * p3) / 100; if (!Number.isInteger(v3)) return null;
    return mk(R, { q: LNG(`एका निवडणुकीत तीन उमेदवार होते. पहिल्याला ${p1}% व दुसऱ्याला ${p2}% मते मिळाली. तिसऱ्याला ${nf(v3)} मते मिळाली. तर एकूण किती मतदारांनी मतदान केले?`, `There were three candidates in an election. The first got ${p1}% and the second ${p2}% of the votes. The third got ${nf(v3)} votes. How many voters voted in all?`), a: N, fmt: nf, w: [N + 4000, N - 4000, v3 * 2, N + 8000],
      steps: [LNG(`तिसऱ्याची मते = 100 − ${p1} − ${p2} = ${p3}%`, `Votes of the third = 100 − ${p1} − ${p2} = ${p3}%`), `${p3}% = ${nf(v3)} → 100% = ${nf(N)}`] });
  });

  def('m7mix', 'मिश्रण: मलईचे प्रमाण', (R, Lv) => {
    const a = R.pick([200, 300, 400, 600, 60]), b = R.pick([300, 400, 600, 40, 100]), p = R.ri(6, 15), q = R.ri(4, 12); if (p === q) return null;
    const v = r2((a * p + b * q) / (a + b));
    return mk(R, { q: LNG(`${a} लीटर दुधात मलईचे प्रमाण ${p}% व ${b} लीटर दुधात ${q}% आहे. दोन्ही दूध एकत्र केल्यास मिश्रणात मलईचे प्रमाण किती?`, `${a} litres of milk has ${p}% cream and ${b} litres of milk has ${q}% cream. If both are mixed, what is the percentage of cream in the mixture?`), a: v + '%', w: [r2((p + q) / 2) + '%', r2(v * 10) + '%', r2(v + 1) + '%', r2(p + q) + '%'],
      steps: [LNG(`मलई = ${a}×${p}% + ${b}×${q}% = ${r2(a * p / 100 + b * q / 100)} लीटर`, `Cream = ${a}×${p}% + ${b}×${q}% = ${r2(a * p / 100 + b * q / 100)} litres`), LNG(`एकूण दूध = ${a + b} लीटर`, `Total milk = ${a + b} litres`), LNG(`प्रमाण = ${r2(a * p / 100 + b * q / 100)} ÷ ${a + b} × 100 = ${v}%`, `Percentage = ${r2(a * p / 100 + b * q / 100)} ÷ ${a + b} × 100 = ${v}%`)] });
  });

  def('m7si', 'सरळव्याज (कर्ज, फरक)', (R, Lv) => {
    if (vt(R, Lv, [1, 2]) === 1) {
      const P1 = R.pick([8000, 10000, 12000, 15000]), r1 = R.pick([8, 9, 10, 12]), P2 = R.pick([10000, 12000, 16000, 20000]), r2_ = R.pick([6, 8, 9, 10]), n = R.ri(2, 4);
      const I = (P1 * r1 * n + P2 * r2_ * n) / 100, A = P1 + P2 + I;
      return mk(R, { q: LNG(`सुरेशने बँकेकडून ${nf(P1)} रुपये द.सा.द.शे. ${r1} दराने आणि ${nf(P2)} रुपये द.सा.द.शे. ${r2_} दराने कर्ज घेतले. ${n} वर्षांनी व्याजासह सर्व कर्ज फेडले. तर त्याने एकूण किती रक्कम दिली?`, `Suresh took a loan of Rs. ${nf(P1)} at ${r1} p.c.p.a. and Rs. ${nf(P2)} at ${r2_} p.c.p.a. from a bank. He repaid all the loan with interest after ${n} years. What total amount did he pay?`), a: A, fmt: rs, w: [I, A - P1 * r1 * n / 100, A + P2 * r2_ / 100, P1 + P2 + I / n],
        steps: [LNG(`व्याज 1 = ${nf(P1)}×${r1}×${n}/100 = ${nf(P1 * r1 * n / 100)}`, `Interest 1 = ${nf(P1)}×${r1}×${n}/100 = ${nf(P1 * r1 * n / 100)}`), LNG(`व्याज 2 = ${nf(P2)}×${r2_}×${n}/100 = ${nf(P2 * r2_ * n / 100)}`, `Interest 2 = ${nf(P2)}×${r2_}×${n}/100 = ${nf(P2 * r2_ * n / 100)}`), LNG(`एकूण = ${nf(P1 + P2)} + ${nf(I)} = ${nf(A)}`, `Total = ${nf(P1 + P2)} + ${nf(I)} = ${nf(A)}`)] });
    }
    const P = R.pick([8000, 10000, 12000, 16000, 20000]), A5 = R.ri(5, 9), r = R.pick([5, 6, 7, 8, 9, 10]), n1 = 3, n2 = 5;
    const a3 = P + P * r * n1 / 100, a5 = P + P * r * n2 / 100;
    return mk(R, { q: LNG(`काही ठरावीक दराने एका मुद्दलाची सरळव्याजाने ${n2} वर्षांची रास ${nf(a5)} रुपये आणि ${n1} वर्षांची रास ${nf(a3)} रुपये होते. तर मुद्दल किती?`, `At a certain rate of simple interest, the amount of a principal for ${n2} years is Rs. ${nf(a5)} and for ${n1} years is Rs. ${nf(a3)}. What is the principal?`), a: P, fmt: rs, w: [P + 1000, P - 1000, a3 - (a5 - a3), (a5 - a3) / 2 * 10 + A5],
      steps: [LNG(`2 वर्षांचे व्याज = ${nf(a5)} − ${nf(a3)} = ${nf(a5 - a3)}`, `Interest for 2 years = ${nf(a5)} − ${nf(a3)} = ${nf(a5 - a3)}`), LNG(`1 वर्षाचे व्याज = ${nf((a5 - a3) / 2)}`, `Interest for 1 year = ${nf((a5 - a3) / 2)}`), LNG(`मुद्दल = ${nf(a3)} − 3 × ${nf((a5 - a3) / 2)} = ${nf(P)}`, `Principal = ${nf(a3)} − 3 × ${nf((a5 - a3) / 2)} = ${nf(P)}`)] });
  });

  def('m7ci', 'चक्रवाढ व्याज', (R, Lv) => {
    const t = vt(R, Lv, [2, 1, 3]), P = R.pick([10000, 20000, 25000, 30000, 40000]), r = R.pick([5, 8, 10, 12, 15, 20]);
    if (t === 1) {
      const d = (P * r * r) / 10000;
      return mk(R, { q: LNG(`द.सा.द.शे. ${r} दराने ${nf(P)} रुपयांचे 2 वर्षांचे चक्रवाढव्याज व सरळव्याज यांतील फरक किती?`, `What is the difference between the compound interest and the simple interest on Rs. ${nf(P)} for 2 years at ${r} p.c.p.a.?`), a: d, fmt: nf, w: [d * 2, P * r / 100, d + r, d / 2],
        steps: [LNG('2 वर्षांसाठी फरक = P × (r/100)²', "Difference for 2 years = P × (r/100)²"), LNG(`= ${nf(P)} × (${r}/100)² = ${nf(d)} रुपये`, `= ${nf(P)} × (${r}/100)² = Rs. ${nf(d)}`)] });
    }
    if (t === 2) {
      const n = R.ri(2, 3), A = Math.round(P * (1 + r / 100) ** n), I = A - P;
      return mk(R, { q: LNG(`द.सा.द.शे. ${r} दराने ${nf(P)} रुपयांचे ${n} वर्षांचे चक्रवाढव्याज किती?`, `What is the compound interest on Rs. ${nf(P)} for ${n} years at ${r} p.c.p.a.?`), a: I, fmt: rs, w: [P * r * n / 100, A, I + P * r / 100, Math.round(I * 1.1)],
        steps: [LNG(`रास = ${nf(P)} × (1 + ${r}/100)^${n} = ${nf(A)}`, `Amount = ${nf(P)} × (1 + ${r}/100)^${n} = ${nf(A)}`), LNG(`चक्रवाढव्याज = ${nf(A)} − ${nf(P)} = ${nf(I)}`, `Compound interest = ${nf(A)} − ${nf(P)} = ${nf(I)}`)] });
    }
    const A1 = P * (1 + r / 100), A = Math.round(A1 * (1 + r / 200)), I = A - P;
    if (A1 * (1 + r / 200) !== A) return null;
    return mk(R, { q: LNG(`द.सा.द.शे. ${r}% दराने ${nf(P)} रुपयांचे 1½ वर्षाचे चक्रवाढव्याज किती होईल?`, `What will be the compound interest on Rs. ${nf(P)} for 1½ years at ${r}% p.c.p.a.?`), a: I, fmt: rs, w: [P * r * 1.5 / 100, Math.round(P * (1 + r / 100) ** 2) - P, I + 100, I - P * r / 200],
      steps: [LNG(`1 वर्षाची रास = ${nf(A1)}`, `Amount after 1 year = ${nf(A1)}`), LNG(`पुढील ½ वर्षाचे व्याज (${r / 2}%) = ${nf(A - A1)}`, `Interest for the next ½ year (${r / 2}%) = ${nf(A - A1)}`), LNG(`चक्रवाढव्याज = ${nf(A)} − ${nf(P)} = ${nf(I)}`, `Compound interest = ${nf(A)} − ${nf(P)} = ${nf(I)}`)] });
  });

  def('m7deprec', 'घसारा', (R, Lv) => {
    const P = R.pick([100000, 200000, 500000, 1000000, 800000]), r = R.pick([5, 10, 20]), n = R.ri(2, 3);
    const V = Math.round(P * (1 - r / 100) ** n);
    if (vt(R, Lv, [1, 2]) === 1) return mk(R, { q: LNG(`सुनिलने ${n} वर्षांपूर्वी एक यंत्र ${nf(P)} रुपयांना घेतले. यंत्राची किंमत दरवर्षी ${r}% ने कमी होते. तर आज त्याची किंमत किती?`, `Sunil bought a machine for Rs. ${nf(P)} ${n} years ago. Its value decreases by ${r}% every year. What is its value today?`), a: V, fmt: rs, w: [P - P * r * n / 100, Math.round(P * (1 - r / 100) ** (n + 1)), Math.round(P * (1 - r / 100) ** (n - 1)), V + P * r / 100],
      steps: [LNG(`किंमत = ${nf(P)} × (1 − ${r}/100)^${n}`, `Value = ${nf(P)} × (1 − ${r}/100)^${n}`), LNG(`= ${nf(V)} रुपये`, `= Rs. ${nf(V)}`)] });
    return mk(R, { q: LNG(`रोहितने ${n} वर्षे वापरलेले जुने यंत्र ${nf(V)} रुपयांना घेतले. घसाऱ्याचा दर द.सा.द.शे. ${r}% असेल तर ते यंत्र मूळ किती रुपयांना घेतले असेल?`, `Rohit bought an old machine, used for ${n} years, for Rs. ${nf(V)}. If the rate of depreciation is ${r}% p.c.p.a., for how much was the machine bought originally?`), a: P, fmt: rs, w: [P + 100000, P - 100000, Math.round(V / (1 - r / 100)), P * 1.2],
      steps: [LNG(`मूळ किंमत × (${(100 - r) / 100})^${n} = ${nf(V)}`, `Original price × (${(100 - r) / 100})^${n} = ${nf(V)}`), LNG(`मूळ किंमत = ${nf(P)} रुपये`, `Original price = Rs. ${nf(P)}`)] });
  });

  def('m7profit', 'नफा-तोटा', (R, Lv) => {
    const t = vt(R, Lv, [3, 4, 2, 1]);
    if (t === 1) {
      const C = R.ri(30, 300), k = R.pick([2, 3, 4]), p = R.ri(2, 15), s2 = C + p, s1 = C - k * p;
      return mk(R, { q: LNG(`एक वस्तू ${s1} रुपयांना विकल्यास होणारा तोटा, ती ${s2} रुपयांना विकल्यास होणाऱ्या नफ्याच्या ${k} पट आहे. तर वस्तूची खरेदी किंमत किती?`, `If an item is sold for Rs. ${s1}, the loss is ${k} times the profit gained by selling it for Rs. ${s2}. What is the cost price of the item?`), a: C, fmt: rs, w: [(s1 + s2) / 2, C + 2, C - 2, s2 - k],
        steps: [LNG(`तोटा = C − ${s1}, नफा = ${s2} − C`, `Loss = C − ${s1}, profit = ${s2} − C`), `C − ${s1} = ${k}(${s2} − C)`, `${k + 1}C = ${s1 + k * s2} → C = ${C}`] });
    }
    if (t === 2) {
      const S_ = R.pick([1200, 1500, 2400, 960, 600]), r = R.pick([10, 20, 25]), L = r2(r * r / 100);
      return mk(R, { q: LNG(`एका दुकानदाराने दोन वस्तू प्रत्येकी ${nf(S_)} रुपयांना विकल्या. पहिल्यावर ${r}% नफा व दुसरीवर ${r}% तोटा झाला. तर या व्यवहारात शेकडा नफा किंवा तोटा किती?`, `A shopkeeper sold two items for Rs. ${nf(S_)} each. He made ${r}% profit on the first and ${r}% loss on the second. What is the percentage profit or loss in this deal?`), a: LNG(`${L}% तोटा`, `${L}% loss`), w: [LNG(`${L}% नफा`, `${L}% profit`), LNG('ना नफा ना तोटा', "neither profit nor loss"), LNG(`${r2(L * 2)}% तोटा`, `${r2(L * 2)}% loss`), LNG(`${r}% तोटा`, `${r}% loss`)],
        steps: [LNG('विक्री समान व नफा-तोटा समान % असल्यास नेहमी तोटा होतो', "When the selling prices are equal and the profit % = loss %, there is always a loss"), LNG(`तोटा% = (${r})²/100 = ${L}%`, `Loss% = (${r})²/100 = ${L}%`)] });
    }
    if (t === 3) {
      const n = R.pick([40, 48, 50, 60]), c = R.pick([40, 48, 50, 60]), k = R.ri(1, 4), s = R.pick([60, 66, 70, 72, 75]);
      const C = n * c, S2 = (n - k) * s, d = S2 - C; if (d === 0) return null;
      return mk(R, { q: LNG(`एका फळविक्रेत्याने ${c} रुपये डझन दराने ${n} डझन केळी घेतली. त्यातील ${k} डझन नासली. उरलेली केळी ${s} रुपये डझन दराने विकली. तर त्याला नफा झाला की तोटा? किती?`, `A fruit seller bought ${n} dozen bananas at Rs. ${c} a dozen. ${k} dozen of them got spoilt. He sold the rest at Rs. ${s} a dozen. Did he make a profit or a loss? How much?`),
        a: LNG(`${d > 0 ? 'नफा' : 'तोटा'}, ${Math.abs(d)} रुपये`, `${d > 0 ? 'Profit' : 'Loss'}, Rs. ${Math.abs(d)}`), w: [LNG(`${d > 0 ? 'तोटा' : 'नफा'}, ${Math.abs(d)} रुपये`, `${d > 0 ? 'Loss' : 'Profit'}, Rs. ${Math.abs(d)}`), LNG(`${d > 0 ? 'नफा' : 'तोटा'}, ${Math.abs(d) + k * s} रुपये`, `${d > 0 ? 'Profit' : 'Loss'}, Rs. ${Math.abs(d) + k * s}`), LNG(`${d > 0 ? 'नफा' : 'तोटा'}, ${n * (s - c)} रुपये`, `${d > 0 ? 'Profit' : 'Loss'}, Rs. ${n * (s - c)}`)],
        steps: [LNG(`खरेदी = ${n} × ${c} = ${C}`, `Cost = ${n} × ${c} = ${C}`), LNG(`विक्री = ${n - k} × ${s} = ${S2}`, `Sale = ${n - k} × ${s} = ${S2}`), LNG(`${d > 0 ? 'नफा' : 'तोटा'} = ${Math.abs(d)} रुपये`, `${d > 0 ? 'Profit' : 'Loss'} = Rs. ${Math.abs(d)}`)] });
    }
    const c = R.pick([1200, 1500, 1800]), s12 = R.pick([216, 240, 180, 204]), cost1 = c / 100, sell1 = s12 / 12, p = r2((sell1 - cost1) / cost1 * 100);
    if (!Number.isInteger(p)) return null;
    if (p === 0) return mk(R, { q: LNG(`${c} रुपये शेकडा दराने घेतलेली मोसंबी ${s12} रुपये डझन दराने विकली. तर या व्यवहारात शेकडा नफा किंवा तोटा किती?`, `Sweet limes bought at Rs. ${c} per hundred were sold at Rs. ${s12} a dozen. What is the percentage profit or loss in this deal?`), a: LNG('ना नफा ना तोटा', 'neither profit nor loss'), w: [LNG('5% नफा', '5% profit'), LNG('5% तोटा', '5% loss'), LNG('10% नफा', '10% profit')],
      steps: [LNG(`1 मोसंबीची खरेदी = ${cost1} रुपये`, `Cost of 1 sweet lime = Rs. ${cost1}`), LNG(`1 मोसंबीची विक्री = ${s12}/12 = ${sell1} रुपये`, `Sale of 1 sweet lime = ${s12}/12 = Rs. ${sell1}`), LNG('खरेदी = विक्री → ना नफा ना तोटा', 'Cost = sale → neither profit nor loss')] });
    return mk(R, { q: LNG(`${c} रुपये शेकडा दराने घेतलेली मोसंबी ${s12} रुपये डझन दराने विकली. तर या व्यवहारात शेकडा नफा किंवा तोटा किती?`, `Sweet limes bought at Rs. ${c} per hundred were sold at Rs. ${s12} a dozen. What is the percentage profit or loss in this deal?`), a: LNG(`${Math.abs(p)}% ${p >= 0 ? 'नफा' : 'तोटा'}`, `${Math.abs(p)}% ${p >= 0 ? 'profit' : 'loss'}`), w: [LNG(`${Math.abs(p)}% ${p >= 0 ? 'तोटा' : 'नफा'}`, `${Math.abs(p)}% ${p >= 0 ? 'loss' : 'profit'}`), LNG(`${Math.abs(p) + 2}% ${p >= 0 ? 'नफा' : 'तोटा'}`, `${Math.abs(p) + 2}% ${p >= 0 ? 'profit' : 'loss'}`), LNG(`${Math.abs(p) + 5}% ${p >= 0 ? 'नफा' : 'तोटा'}`, `${Math.abs(p) + 5}% ${p >= 0 ? 'profit' : 'loss'}`)],
      steps: [LNG(`1 मोसंबीची खरेदी = ${cost1} रुपये`, `Cost of 1 sweet lime = Rs. ${cost1}`), LNG(`1 मोसंबीची विक्री = ${s12}/12 = ${sell1} रुपये`, `Sale of 1 sweet lime = ${s12}/12 = Rs. ${sell1}`), LNG(`${p >= 0 ? 'नफा' : 'तोटा'}% = ${Math.abs(r2(sell1 - cost1))}/${cost1} × 100 = ${Math.abs(p)}%`, `${p >= 0 ? 'Profit' : 'Loss'}% = ${Math.abs(r2(sell1 - cost1))}/${cost1} × 100 = ${Math.abs(p)}%`)] });
  });

  def('m7disc', 'सूट (छापील किंमत)', (R, Lv) => {
    const M = R.pick([2300, 4500, 7500, 12000, 42700, 6000, 325000 / 0.65]), d = R.pick([6, 8, 9, 12, 13, 15, 20, 35]);
    const S_ = r2(M * (100 - d) / 100); if (!Number.isInteger(S_)) return null;
    if (vt(R, Lv, [1, 2]) === 1) return mk(R, { q: LNG(`एका दुकानदाराने ${nf(M)} रुपये छापील किंमतीची वस्तू ${nf(S_)} रुपयांना विकली. तर त्याने शेकडा किती सूट दिली?`, `A shopkeeper sold an item with a marked price of Rs. ${nf(M)} for Rs. ${nf(S_)}. What percentage discount did he give?`), a: d + '%', w: [(d + 1) + '%', (d - 1) + '%', (d + 2) + '%', (d + 5) + '%'],
      steps: [LNG(`सूट = ${nf(M)} − ${nf(S_)} = ${nf(M - S_)}`, `Discount = ${nf(M)} − ${nf(S_)} = ${nf(M - S_)}`), LNG(`शेकडा सूट = ${nf(M - S_)}/${nf(M)} × 100 = ${d}%`, `Percentage discount = ${nf(M - S_)}/${nf(M)} × 100 = ${d}%`)] });
    return mk(R, { q: LNG(`एका शेतकऱ्याला एक पंप छापील किंमतीवर शेकडा ${d} सूट मिळाल्यानंतर ${nf(S_)} रुपयांना मिळाला. तर छापील किंमत किती?`, `A farmer got a pump for Rs. ${nf(S_)} after a discount of ${d}% on the marked price. What is the marked price?`), a: M, fmt: rs, w: [Math.round(S_ * (100 + d) / 100), M + 1000, M - 500, S_ + d * 100],
      steps: [`${100 - d}% = ${nf(S_)}`, `100% = ${nf(S_)} × 100/${100 - d} = ${nf(M)}`] });
  });

  def('m7comm', 'दलाली (कमिशन)', (R, Lv) => {
    const P = R.pick([272000, 650000, 450000, 120000, 360000]), r = R.pick([1, 1.5, 2, 2.5, 3]), extra = R.r() < 0.5 ? R.pick([2500, 9250, 4000]) : 0;
    const c = (P * r) / 100, A = P + c + extra; if (!Number.isInteger(c)) return null;
    return mk(R, { q: LNG(`रामरावांनी दलालामार्फत ${nf(P)} रुपयांना एक ${R.pick(['ट्रॅक्टर', 'बैलजोडी', 'जमीन'])} घेतली. दलाली ${r}% द्यावी लागली${extra ? ` आणि ते घरी आणण्यासाठी ${nf(extra)} रुपये भाडे दिले` : ''}. तर रामरावांनी एकूण किती रक्कम दिली?`, `Ramrao bought a tractor for Rs. ${nf(P)} through a commission agent. He paid ${r}% commission${extra ? ` and Rs. ${nf(extra)} as fare to bring it home` : ''}. What total amount did Ramrao pay?`),
      a: A, fmt: rs, w: [P + extra, P - c + extra, A + c, A - extra + 1000], steps: [LNG(`दलाली = ${nf(P)} × ${r}/100 = ${nf(c)}`, `Commission = ${nf(P)} × ${r}/100 = ${nf(c)}`), LNG(`एकूण = ${nf(P)} + ${nf(c)}${extra ? ' + ' + nf(extra) : ''} = ${nf(A)}`, `Total = ${nf(P)} + ${nf(c)}${extra ? ' + ' + nf(extra) : ''} = ${nf(A)}`)] });
  });

  def('m7share', 'भागीदारी: नफ्याची वाटणी', (R, Lv) => {
    const a = R.pick([91000, 65000, 45000, 30000, 60000, 75000]), b = R.pick([65000, 39000, 35000, 50000, 25000]); if (a === b) return null;
    const g = gcd(a, b), pa = a / g, pb = b / g, k = R.ri(500, 3000), P = (pa + pb) * k * 1;
    if (P > 200000) return null;
    return mk(R, { q: LNG(`सुनील व अनिल यांनी अनुक्रमे ${nf(a)} रुपये व ${nf(b)} रुपये गुंतवून व्यवसाय सुरू केला. वर्षाअखेर ${nf(P)} रुपये नफा झाला. तर सुनीलचा वाटा किती?`, `Sunil and Anil invested Rs. ${nf(a)} and Rs. ${nf(b)} respectively and started a business. At the end of the year they made a profit of Rs. ${nf(P)}. How much is Sunil's share?`), a: pa * k, fmt: rs, w: [pb * k, P / 2, pa * k + k, pa * k - k],
      steps: [LNG(`गुंतवणुकीचे गुणोत्तर = ${pa} : ${pb}`, `Ratio of investments = ${pa} : ${pb}`), LNG(`सुनीलचा वाटा = ${nf(P)} × ${pa}/${pa + pb} = ${nf(pa * k)}`, `Sunil's share = ${nf(P)} × ${pa}/${pa + pb} = ${nf(pa * k)}`)] });
  });

  def('m7coins', 'नाणी व नोटा', (R, Lv) => {
    const vals = [5, 10, 20], n = R.ri(10, 40), T_ = n * 35, pick = R.pick([[10, 20], [5, 20], [5, 10]]), a = n * (pick[0] + pick[1]);
    return mk(R, { q: LNG(`एका डब्यात 5 रु., 10 रु. व 20 रु. ची समान संख्येने नाणी आहेत. त्यांची एकूण किंमत ${T_} रुपये आहे. तर ${pick[0]} रु. व ${pick[1]} रु. च्या नाण्यांची एकूण रक्कम किती?`, `A box has an equal number of Rs. 5, Rs. 10 and Rs. 20 coins. Their total value is Rs. ${T_}. What is the total value of the Rs. ${pick[0]} and Rs. ${pick[1]} coins?`), a, fmt: rs, w: [T_ - a + n * 5, a + n * 5, n * 30, T_ / 2],
      steps: [LNG(`प्रत्येक प्रकारची n नाणी: 5n + 10n + 20n = 35n = ${T_}`, `n coins of each kind: 5n + 10n + 20n = 35n = ${T_}`), `n = ${n}`, LNG(`${pick[0]} + ${pick[1]} = ${pick[0] + pick[1]} → ${n} × ${pick[0] + pick[1]} = ${a} रुपये`, `${pick[0]} + ${pick[1]} = ${pick[0] + pick[1]} → ${n} × ${pick[0] + pick[1]} = Rs. ${a}`)] });
  });

  /* ═════════════ गणित: व्यवहारी उदाहरणे ═════════════ */
  def('m7avg', 'सरासरी: गाळलेली संख्या', (R, Lv) => {
    const n = Lv === 1 ? 5 : R.ri(6, 9), avg = R.pick(Lv === 1 ? [20, 21, 24, 50] : Lv === 2 ? [21, 24, 50, 620] : [620, 2800, 3500]), spread = avg > 500 ? R.pick([50, 100, 25]) : 1;
    const xs = Array.from({ length: n - 1 }, () => avg + spread * R.ri(-5, 5));
    const x = avg * n - xs.reduce((a, b) => a + b, 0); if (x <= 0) return null;
    return mk(R, { q: LNG(`${xs.map(nf).join(', ')}, x या ${n} संख्यांची सरासरी ${nf(avg)} आहे. तर x = किती?`, `The average of the ${n} numbers ${xs.map(nf).join(', ')}, x is ${nf(avg)}. Then x = ?`), a: x, fmt: nf, w: [x + spread, x - spread, avg, x + 2 * spread],
      steps: [LNG(`एकूण बेरीज = ${nf(avg)} × ${n} = ${nf(avg * n)}`, `Total = ${nf(avg)} × ${n} = ${nf(avg * n)}`), LNG(`दिलेल्यांची बेरीज = ${nf(avg * n - x)}`, `Sum of the given numbers = ${nf(avg * n - x)}`), `x = ${nf(x)}`] });
  });

  def('m7avgTable', 'सरासरी: वारंवारता सारणी', (R, Lv) => {
    const base = R.pick([20, 35, 40, 45]), step = R.pick([1, 5]), xs = [base, base + step, base + 2 * step, base + 3 * step].slice(0, R.ri(3, 4));
    const fs = xs.map(() => R.ri(1, 11)), N = fs.reduce((a, b) => a + b, 0), S_ = xs.reduce((a, x, i) => a + x * fs[i], 0);
    const m = S_ / N; if (!Number.isInteger(m * 100)) return null;
    return mk(R, { q: LNG(`${N} खेळाडूंचे वजन (किग्रॅ) व वारंवारता अशी आहे:\n${xs.map((x, i) => `वजन ${x} → ${fs[i]} खेळाडू`).join('\n')}\nतर वजनाचे मध्यमान किती?`, `The weights (kg) of ${N} players and their frequencies are:\n${xs.map((x, i) => `weight ${x} → ${fs[i]} players`).join('\n')}\nWhat is the mean weight?`), a: r2(m) + LNG(' किग्रॅ', " kg"), w: [r2(m + 0.5) + LNG(' किग्रॅ', " kg"), r2(xs.reduce((a, b) => a + b) / xs.length) + LNG(' किग्रॅ', " kg"), r2(m - 0.45) + LNG(' किग्रॅ', " kg"), r2(m + 1) + LNG(' किग्रॅ', " kg")],
      steps: [`Σfx = ${xs.map((x, i) => `${x}×${fs[i]}`).join(' + ')} = ${S_}`, LNG(`मध्यमान = ${S_} ÷ ${N} = ${r2(m)}`, `Mean = ${S_} ÷ ${N} = ${r2(m)}`)] });
  });

  def('m7workers', 'काम-वेळ (मजूर)', (R, Lv) => {
    if (vt(R, Lv, [1, 2]) === 1) {
      const m = R.pick([24, 30, 36, 42, 56, 60]), d = R.pick([20, 30, 40, 60]), W_ = m * d, d2 = R.pick([12, 15, 20, 24, 30, 42]); if (d2 >= d || W_ % d2) return null;
      const m2 = W_ / d2;
      return mk(R, { q: LNG(`${m} मजूर एक काम ${d} दिवसांत पूर्ण करतात. तेच काम ${d2} दिवसांत पूर्ण करण्यासाठी आणखी किती मजूर लागतील?`, `${m} workers complete a work in ${d} days. To complete the same work in ${d2} days, how many more workers are required?`), a: m2 - m, w: [m2, m2 - m + 4, d - d2, m * 2 - m],
        steps: [LNG(`एकूण काम = ${m} × ${d} = ${W_} मजूर-दिवस`, `Total work = ${m} × ${d} = ${W_} worker-days`), LNG(`${d2} दिवसांत = ${W_} ÷ ${d2} = ${m2} मजूर`, `In ${d2} days = ${W_} ÷ ${d2} = ${m2} workers`), LNG(`आणखी = ${m2} − ${m} = ${m2 - m}`, `More = ${m2} − ${m} = ${m2 - m}`)] });
    }
    const p = R.pick([[10, 15], [12, 24], [20, 30], [6, 12], [15, 10], [18, 9], [12, 4]]), t = (p[0] * p[1]) / (p[0] + p[1]); if (!Number.isInteger(t)) return null;
    return mk(R, { q: LNG(`प्रकाश एक काम ${p[0]} दिवसांत व प्रसाद तेच काम ${p[1]} दिवसांत करतो. दोघांनी मिळून केल्यास ते काम किती दिवसांत पूर्ण होईल?`, `Prakash completes a work in ${p[0]} days and Prasad completes the same work in ${p[1]} days. In how many days will the work be completed if both work together?`), a: t, w: [(p[0] + p[1]) / 2, t + 1, t + 2, Math.abs(p[0] - p[1])],
      steps: [LNG(`1 दिवसाचे एकत्र काम = 1/${p[0]} + 1/${p[1]} = 1/${t}`, `Work of 1 day together = 1/${p[0]} + 1/${p[1]} = 1/${t}`), LNG(`म्हणून ${t} दिवस`, `So ${t} days`)] });
  });

  def('m7train', 'आगगाडी: बोगदा / पूल ओलांडणे', (R, Lv) => {
    const v = R.pick([36, 54, 72, 90]), ms = v * 5 / 18, L = R.pick([200, 300, 400, 500, 1000]), B = R.pick([300, 400, 500, 800, 1000]), t = (L + B) / ms;
    if (!Number.isInteger(t)) return null;
    return mk(R, { sfig: sfTrain(L, B), q: LNG(`${L} मीटर लांबीच्या आगगाडीचा वेग ताशी ${v} किमी आहे. तर तिला ${B} मीटर लांबीचा बोगदा ओलांडण्यास किती वेळ लागेल?`, `A train ${L} metres long runs at ${v} km per hour. How long will it take to cross a tunnel ${B} metres long?`), a: t + LNG(' सेकंद', " seconds"), w: [(B / ms) + LNG(' सेकंद', " seconds"), (L / ms) + LNG(' सेकंद', " seconds"), (t + 10) + LNG(' सेकंद', " seconds"), r2((L + B) / v) + LNG(' सेकंद', " seconds")],
      steps: [LNG('का × 5/18? 1 किमी = 1000 मी आणि 1 तास = 3600 सेकंद, म्हणून 1 किमी/तास = 1000 ÷ 3600 = 5/18 मी/से', 'Why × 5/18? 1 km = 1000 m and 1 hour = 3600 s, so 1 km/h = 1000 ÷ 3600 = 5/18 m/s'), LNG(`वेग = ${v} × 5/18 = ${ms} मी/से`, `Speed = ${v} × 5/18 = ${ms} m/s`), LNG(`एकूण अंतर = ${L} + ${B} = ${L + B} मी`, `Total distance = ${L} + ${B} = ${L + B} m`), LNG(`वेळ = ${L + B} ÷ ${ms} = ${t} सेकंद`, `Time = ${L + B} ÷ ${ms} = ${t} seconds`)] });
  });

  def('m7boat', 'नाव व प्रवाह', (R, Lv) => {
    const s = R.pick([2, 3, 4]), b = R.pick([10, 12, 14, 15, 18]), t = R.ri(2, 6), D = (b - s) * t, t2 = D / (b + s);
    if (!Number.isInteger(t2)) return null;
    return mk(R, { q: LNG(`नदीच्या प्रवाहाचा वेग ताशी ${s} किमी व नावेचा (स्थिर पाण्यातील) वेग ताशी ${b} किमी आहे. नाव प्रवाहाच्या विरुद्ध दिशेने ${t} तासांत जेवढे अंतर जाते, तेवढेच अंतर प्रवाहाच्या दिशेने जाण्यास किती वेळ लागेल?`, `The speed of the river is ${s} km per hour and the speed of a boat (in still water) is ${b} km per hour. The boat covers a certain distance in ${t} hours against the stream. How long will it take to cover the same distance with the stream?`), a: t2 + LNG(' तास', " hours"), w: [t + LNG(' तास', " hours"), (t2 + 1) + LNG(' तास', " hours"), (t + 1) + LNG(' तास', " hours"), r2(D / b) + LNG(' तास', " hours")],
      steps: [LNG(`विरुद्ध दिशेचा वेग = ${b} − ${s} = ${b - s}; अंतर = ${b - s} × ${t} = ${D} किमी`, `Speed against the stream = ${b} − ${s} = ${b - s}; distance = ${b - s} × ${t} = ${D} km`), LNG(`प्रवाहाच्या दिशेचा वेग = ${b + s}`, `Speed with the stream = ${b + s}`), LNG(`वेळ = ${D} ÷ ${b + s} = ${t2} तास`, `Time = ${D} ÷ ${b + s} = ${t2} hours`)] });
  });

  def('m7unit', 'मापनाची रूपांतरे', (R, Lv) => {
    const t = vt(R, Lv, [1, 2, 3]);
    if (t === 1) {
      const k = R.ri(2, 12), [p, q] = R.pick([[1, 8], [3, 8], [1, 4], [3, 4], [1, 2], [2, 5], [1, 5]]), m = k * 1000 + (1000 * p) / q;
      return mk(R, { q: LNG(`${k} ${p}/${q} किमी = किती मीटर?`, `${k} ${p}/${q} km = how many metres?`), a: m, fmt: nf, w: [m * 10, m / 10, k * 1000 + p * 100, k * 100 + (100 * p) / q],
        steps: [LNG(`${p}/${q} किमी = ${(1000 * p) / q} मी`, `${p}/${q} km = ${(1000 * p) / q} m`), LNG(`${k} किमी = ${k * 1000} मी`, `${k} km = ${k * 1000} m`), LNG(`एकूण ${nf(m)} मीटर`, `In all ${nf(m)} metres`)] });
    }
    if (t === 2) {
      const cuts = R.ri(3, 11), piece = R.ri(4, 90), L = piece * (cuts + 1);
      return mk(R, { q: LNG(`${L} मीटर लांबीचा दोर ${cuts} ठिकाणी समान अंतरावर कापला. तर प्रत्येक तुकड्याची लांबी किती डेसिमीटर?`, `A rope ${L} metres long is cut at ${cuts} places at equal distances. What is the length of each piece in decimetres?`), a: piece * 10, fmt: v => v + LNG(' डेसिमीटर', " decimetres"), w: [r2(L / cuts * 10), piece, L, piece * 100],
        steps: [LNG(`${cuts} ठिकाणी कापल्यास ${cuts + 1} तुकडे`, `Cut at ${cuts} places → ${cuts + 1} pieces`), LNG(`प्रत्येक = ${L} ÷ ${cuts + 1} = ${piece} मी = ${piece * 10} डेसिमीटर`, `Each = ${L} ÷ ${cuts + 1} = ${piece} m = ${piece * 10} decimetres`)] });
    }
    const a = [R.ri(2, 6), R.ri(1, 9), R.ri(1, 9)], b = [R.ri(2, 6), R.ri(1, 9), R.ri(1, 9)], c = [R.ri(1, 4), R.ri(1, 9), R.ri(1, 9)];
    const dm = [a, b, c].reduce((s, x) => s + x[0] * 100 + x[1] * 10 + x[2], 0), m = dm / 10;
    return mk(R, { q: LNG(`${a[0]} डेकामी ${a[1]} मी ${a[2]} डेसिमी + ${b[0]} डेकामी ${b[1]} मी ${b[2]} डेसिमी + ${c[0]} डेकामी ${c[1]} मी ${c[2]} डेसिमी = किती?`, `${a[0]} dam ${a[1]} m ${a[2]} dm + ${b[0]} dam ${b[1]} m ${b[2]} dm + ${c[0]} dam ${c[1]} m ${c[2]} dm = ?`), a: LNG(`${r2(m)} मीटर`, `${r2(m)} metres`), w: [LNG(`${r2(m * 10)} मीटर`, `${r2(m * 10)} metres`), LNG(`${r2(m / 1000)} किमी`, `${r2(m / 1000)} km`).replace(/^(.*)$/, s => s), LNG(`${r2(m + 10)} मीटर`, `${r2(m + 10)} metres`), LNG(`${r2(m - 1)} मीटर`, `${r2(m - 1)} metres`)],
      steps: [LNG('सर्व डेसिमीटरमध्ये: 1 डेकामी = 100 डेसिमी, 1 मी = 10 डेसिमी', "All in decimetres: 1 dam = 100 dm, 1 m = 10 dm"), LNG(`बेरीज = ${dm} डेसिमी = ${r2(m)} मीटर`, `Sum = ${dm} dm = ${r2(m)} metres`)] });
  });

  def('m7timeAdd', 'वेळेची बेरीज', (R, Lv) => {
    const a = R.ri(2, 9) + 0.5, h2 = R.ri(2, 9), m2 = R.pick([15, 30, 45]), c = R.ri(2, 8) + R.pick([0.25, 0.75]);
    const tot = Math.round((a + h2 + m2 / 60 + c) * 60), H = Math.floor(tot / 60), M = tot % 60;
    const f = (h, m) => LNG(`${h} तास ${String(m).padStart(2, '0')} मि.`, `${h} hr ${String(m).padStart(2, '0')} min`);
    return mk(R, { q: LNG(`${Math.floor(a)}½ तास + ${h2} ता. ${m2} मि. + ${c} तास = किती?`, `${Math.floor(a)}½ hours + ${h2} hr ${m2} min + ${c} hours = ?`), a: f(H, M), w: [f(H, (M + 20) % 60), f(H - 1, M), f(H, (M + 30) % 60), f(H + 1, M)],
      steps: [LNG(`${Math.floor(a)}½ तास = ${Math.floor(a)} ता. 30 मि.; ${c} तास = ${Math.floor(c)} ता. ${Math.round((c % 1) * 60)} मि.`, `${Math.floor(a)}½ hours = ${Math.floor(a)} hr 30 min; ${c} hours = ${Math.floor(c)} hr ${Math.round((c % 1) * 60)} min`), LNG(`एकूण = ${f(H, M)}`, `Total = ${f(H, M)}`)] });
  });

  def('m7birds', 'अपूर्णांक भाग व उरलेले', (R, Lv) => {
    const fs = R.pick([[2, 3, 8], [2, 4, 5], [3, 4, 6], [2, 5, 10], [3, 6, 4]]), L = fs.reduce((a, b) => a * b / gcd(a, b)), rem = L - fs.reduce((s, d) => s + L / d, 0);
    if (rem <= 0) return null;
    const k = R.ri(3, 12), N = L * k, left = rem * k;
    return mk(R, { q: LNG(`एका अभयारण्यातील पक्ष्यांपैकी 1/${fs[0]} आकाशात, 1/${fs[1]} झाडावर व 1/${fs[2]} जमिनीवर आहेत. उरलेले ${left} पक्षी तलावात पोहत आहेत. तर पक्ष्यांची एकूण संख्या किती?`, `In a sanctuary, 1/${fs[0]} of the birds are in the sky, 1/${fs[1]} on the trees and 1/${fs[2]} on the ground. The remaining ${left} birds are swimming in the lake. How many birds are there in all?`), a: N, fmt: nf, w: [N + L, N - L, left * fs[2], N * 2],
      steps: [`1/${fs[0]} + 1/${fs[1]} + 1/${fs[2]} = ${L - rem}/${L}`, LNG(`उरलेले = ${rem}/${L} = ${left}`, `Remaining = ${rem}/${L} = ${left}`), LNG(`एकूण = ${left} × ${L}/${rem} = ${N}`, `Total = ${left} × ${L}/${rem} = ${N}`)] });
  });

  /* ═════════════ गणित: भूमिती व मापन ═════════════ */
  def('m7polygon', 'नियमित बहुभुजाकृतीचे कोन', (R, Lv) => {
    const n = R.pick([5, 6, 8, 9, 10, 12]), nm = { 5: LNG('पंचकोन', "pentagon"), 6: LNG('षट्कोन', "hexagon"), 8: LNG('अष्टकोन', "octagon"), 9: LNG('नवकोन', "nonagon"), 10: LNG('दशकोन', "decagon"), 12: LNG('द्वादशकोन', "dodecagon") }[n], t = R.ri(1, 3);
    const S_ = (n - 2) * 180, fig = figPoly(n);
    if (t === 1) return mk(R, { fig, q: LNG(`आकृतीतील नियमित ${nm}ाच्या सर्व आंतरकोनांच्या मापांची बेरीज किती?`, `What is the sum of the measures of all the interior angles of the regular ${nm} in the figure?`), a: deg(S_), w: [deg(S_ - 180), deg(S_ + 180), deg(n * 180), deg(360)],
      steps: [LNG(`आंतरकोनांची बेरीज = (n − 2) × 180°`, "Sum of interior angles = (n − 2) × 180°"), `= (${n} − 2) × 180° = ${S_}°`] });
    if (t === 2) return mk(R, { fig, q: LNG(`आकृतीतील नियमित ${nm}ाच्या प्रत्येक आंतरकोनाचे माप किती?`, `What is the measure of each interior angle of the regular ${nm} in the figure?`), a: deg(S_ / n), w: [deg(360 / n), deg(180 - S_ / n + 10), deg(S_ / n + 15), deg(S_ / (n - 1))].map(s => s.replace(/\.\d+/, '')),
      steps: [LNG(`बेरीज = ${S_}°`, `Sum = ${S_}°`), LNG(`प्रत्येक = ${S_} ÷ ${n} = ${S_ / n}°`, `Each = ${S_} ÷ ${n} = ${S_ / n}°`)] });
    return mk(R, { q: LNG(`एका नियमित बहुभुजाकृतीचा प्रत्येक बाह्यकोन ${360 / n}° आहे. तर तिला किती बाजू आहेत?`, `Each exterior angle of a regular polygon is ${360 / n}°. How many sides does it have?`), a: n, w: [n + 1, n - 1, n + 2, 360 / n / 2 | 0],
      steps: [LNG('बाह्यकोनांची बेरीज = 360°', "Sum of exterior angles = 360°"), LNG(`बाजू = 360 ÷ ${360 / n} = ${n}`, `Sides = 360 ÷ ${360 / n} = ${n}`)] });
  });

  def('m7angles', 'कोटिकोन व पूरककोन', (R, Lv) => {
    const p = R.ri(15, 80), c = 90 - p, s = 180 - c;
    if (vt(R, Lv, [1, 2]) === 1) return mk(R, { q: LNG(`m∠P = ${p}° असेल तर ∠P च्या कोटिकोनाच्या पूरककोनाचे माप किती?`, `If m∠P = ${p}°, what is the measure of the supplementary angle of the complementary angle of ∠P?`), a: deg(s), w: [deg(c), deg(180 - p), deg(s - 10), deg(90 + c)],
      steps: [LNG(`कोटिकोन = 90 − ${p} = ${c}°`, `Complementary angle = 90 − ${p} = ${c}°`), LNG(`त्याचा पूरककोन = 180 − ${c} = ${s}°`, `Its supplementary angle = 180 − ${c} = ${s}°`)] });
    return mk(R, { q: LNG(`एका कोनाच्या कोटिकोनाचा पूरककोन ${s}° आहे. तर त्या कोनाचे माप किती?`, `The supplementary angle of the complementary angle of an angle is ${s}°. What is the measure of the angle?`), a: deg(p), w: [deg(c), deg(180 - s + 90), deg(s - 90 + 10), deg(180 - p)].filter(Boolean),
      steps: [LNG(`पूरककोन ${s}° → कोटिकोन = 180 − ${s} = ${c}°`, `Supplementary ${s}° → complementary = 180 − ${s} = ${c}°`), LNG(`कोन = 90 − ${c} = ${p}°`, `Angle = 90 − ${c} = ${p}°`)] });
  });

  def('m7parallel', 'समांतर रेषा व छेदिका', (R, Lv) => {
    const x = R.ri(25, 55), a1 = 3 * x - 20, a2 = x + 20; if (a1 + a2 !== 180) {
      const k = R.pick([[3, 20, 1, 40], [2, 30, 1, 60], [4, 10, 1, 25], [3, 10, 2, 20]]);
      const xx = (180 + k[1] - k[3]) / (k[0] + k[2]); if (!Number.isInteger(xx)) return null;
      const A1 = k[0] * xx - k[1], A2 = k[2] * xx + k[3]; if (A1 <= 0 || A2 <= 0) return null;
      return mk(R, { q: LNG(`दोन समांतर रेषांना एका छेदिकेने छेदले आहे. एका छेदनबिंदूवरील रेषीय जोडीतील कोन (${k[0]}x − ${k[1]})° व (${k[2] === 1 ? '' : k[2]}x + ${k[3]})° आहेत. तर दुसऱ्या छेदनबिंदूवरील (${k[2] === 1 ? '' : k[2]}x + ${k[3]})° च्या संगत कोनाचे माप किती?`, `Two parallel lines are cut by a transversal. The angles of a linear pair at one point of intersection are (${k[0]}x − ${k[1]})° and (${k[2] === 1 ? '' : k[2]}x + ${k[3]})°. What is the measure of the corresponding angle of (${k[2] === 1 ? '' : k[2]}x + ${k[3]})° at the other point of intersection?`), a: deg(A2), w: [deg(A1), deg(xx), deg(90 - A2 > 0 ? 90 - A2 + 90 : A2 + 15), deg(A2 + 10)],
        steps: [LNG(`रेषीय जोडी: (${k[0]}x − ${k[1]}) + (${k[2]}x + ${k[3]}) = 180`, `Linear pair: (${k[0]}x − ${k[1]}) + (${k[2]}x + ${k[3]}) = 180`), `x = ${xx}`, LNG(`संगत कोन समान = ${A2}°`, `Corresponding angles are equal = ${A2}°`)] });
    }
    return null;
  });

  def('m7triAngle', 'त्रिकोण: कोनदुभाजक व बाह्यकोन', (R, Lv) => {
    if (R.r() < 0.5) {
      const A = R.pick([40, 50, 60, 70, 80, 100]), O = 90 + A / 2;
      return mk(R, { q: LNG(`△PQR मध्ये ∠Q व ∠R चे दुभाजक O बिंदूत छेदतात व m∠QOR = ${O}° आहे. तर m∠P = किती?`, `In △PQR the bisectors of ∠Q and ∠R meet at point O and m∠QOR = ${O}°. Then m∠P = ?`), a: deg(A), w: [deg(180 - O), deg(2 * (180 - O)), deg(O - 90), deg(A + 10)],
        steps: ['∠QOR = 90° + ∠P/2', `${O} = 90 + ∠P/2 → ∠P = ${A}°`] });
    }
    const q = R.ri(100, 140), r = R.ri(100, 150), P = q + r - 180; if (P >= 180 || P < 20) return null;
    const isEq = 180 - q === P || 180 - r === P;
    return mk(R, { q: LNG(`△PQR मध्ये बाजू QR दोन्ही दिशांना वाढवली आहे. Q जवळील बाह्यकोन ${q}° व R जवळील बाह्यकोन ${r}° आहे. तर m∠P किती?`, `In △PQR, side QR is extended both ways. The exterior angle at Q is ${q}° and the exterior angle at R is ${r}°. What is m∠P?`), a: deg(P), w: [deg(360 - q - r), deg(P + 10), deg(180 - P), deg(P + 20)],
      steps: [`∠Q = 180 − ${q} = ${180 - q}°, ∠R = 180 − ${r} = ${180 - r}°`, `∠P = 180 − ${180 - q} − ${180 - r} = ${P}°`].concat(isEq ? [] : []) });
  });

  def('m7cyclic', 'चक्रीय चौकोन व वर्तुळकंस', (R, Lv) => {
    const t = R.ri(1, 3);
    if (t === 1) {
      const [a, b, c, d] = R.pick([[3, 10, 4, 30], [2, 10, 3, 15], [5, 10, 4, 8], [2, 20, 3, 10], [4, 5, 5, 4]]), x = (180 - b - d) / (a + c);
      if (!Number.isInteger(x)) return null; const A1 = a * x + b, A2 = c * x + d;
      return mk(R, { q: LNG(`एका चक्रीय चौकोनाच्या संमुख कोनांची मापे (${a}x + ${b})° व (${c}x + ${d})° आहेत. तर ती अनुक्रमे किती?`, `The opposite angles of a cyclic quadrilateral are (${a}x + ${b})° and (${c}x + ${d})°. What are they respectively?`), a: `${A1}°, ${A2}°`, w: [`${A2}°, ${A1}°`, `${A1 + 5}°, ${A2 - 5}°`, `${x}°, ${180 - x}°`, `90°, 90°`],
        steps: [LNG('चक्रीय चौकोनाचे संमुख कोन पूरक असतात', "Opposite angles of a cyclic quadrilateral are supplementary"), `(${a}x + ${b}) + (${c}x + ${d}) = 180 → x = ${x}`, LNG(`कोन ${A1}° व ${A2}°`, `Angles ${A1}° and ${A2}°`)] });
    }
    if (t === 2) {
      const e = R.ri(70, 120);
      return mk(R, { q: LNG(`□ABCD हा चक्रीय चौकोन आहे. किरण BC वर B − C − E असा बिंदू E आहे. m∠DCE = ${e}° तर m∠DAB = किती?`, `□ABCD is a cyclic quadrilateral. Point E is on ray BC such that B − C − E. If m∠DCE = ${e}°, then m∠DAB = ?`), a: deg(e), w: [deg(180 - e), deg(2 * e > 180 ? 360 - 2 * e : 2 * e), deg(e + 10), deg(90)],
        steps: [LNG('चक्रीय चौकोनाचा बाह्यकोन = संमुख आंतरकोन', "Exterior angle of a cyclic quadrilateral = opposite interior angle"), `m∠DAB = m∠DCE = ${e}°`] });
    }
    const k = R.pick([30, 60, 90, 120]), minor = (360 - k) / 3, major = 2 * minor + k; if (!Number.isInteger(minor)) return null;
    return mk(R, { q: LNG(`एका वर्तुळात विशाल कंसाचे माप हे संबंधित लघुकंसाच्या दुपटीपेक्षा ${k}° ने जास्त आहे. तर विशाल कंसाचे माप किती?`, `In a circle, the measure of a major arc is ${k}° more than twice its minor arc. What is the measure of the major arc?`), a: deg(major), w: [deg(minor), deg(major - k), deg(360 - minor + k), deg(major + 20)],
      steps: [LNG(`लघुकंस x, विशाल कंस 2x + ${k}`, `Minor arc x, major arc 2x + ${k}`), `x + 2x + ${k} = 360 → x = ${minor}`, LNG(`विशाल कंस = ${major}°`, `Major arc = ${major}°`)] });
  });

  def('m7pyth', 'पायथागोरसचे प्रमेय', (R, Lv) => {
    const trip = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37], [11, 60, 61]];
    const t = R.ri(1, 3);
    if (t === 1) {
      const [a, b, c] = R.pick(trip), k = R.pick([1, 1, 2, 3]);
      return mk(R, { q: LNG(`△PQR मध्ये ∠Q = 90°, PQ = ${a * k} सेमी व QR = ${b * k} सेमी आहे. तर △PQR ची परिमिती किती?`, `In △PQR, ∠Q = 90°, PQ = ${a * k} cm and QR = ${b * k} cm. What is the perimeter of △PQR?`), a: (a + b + c) * k + LNG(' सेमी', " cm"), w: [c * k + LNG(' सेमी', " cm"), (a + b) * k + LNG(' सेमी', " cm"), (a + b + c + 2) * k + LNG(' सेमी', " cm"), (2 * c + a) * k + LNG(' सेमी', " cm")],
        steps: [`PR² = ${a * k}² + ${b * k}² → PR = ${c * k}`, LNG(`परिमिती = ${a * k} + ${b * k} + ${c * k} = ${(a + b + c) * k} सेमी`, `Perimeter = ${a * k} + ${b * k} + ${c * k} = ${(a + b + c) * k} cm`)] });
    }
    if (t === 2) {
      const ok = R.shuffle(trip).slice(0, 3).map(([a, b, c]) => { const k = R.pick([1, 2, 3, 6]); return `(${a * k}, ${b * k}, ${c * k})`; });
      const [a, b, c] = R.pick(trip), bad = `(${a}, ${b + 1}, ${c + R.pick([0, 1])})`;
      return mk(R, { q: LNG('खालीलपैकी कोणता संख्यासमूह पायथागोरसचे त्रिकूट नाही?', "Which of the following sets of numbers is not a Pythagorean triplet?"), a: bad, w: ok, steps: [LNG(`${bad} : ${a}² + ${b + 1}² = ${a * a + (b + 1) ** 2}, जे कर्णाच्या वर्गाएवढे नाही`, `${bad} : ${a}² + ${b + 1}² = ${a * a + (b + 1) ** 2}, which is not equal to the square of the hypotenuse`), LNG('बाकीचे सर्व त्रिकूट आहेत', "All the others are triplets")] });
    }
    const [a, b, c] = R.pick(trip.slice(0, 4)), k = R.pick([2, 3, 4]), h = r2((a * b * k) / c);
    return mk(R, { q: LNG(`△PQR मध्ये ∠Q = 90°, PQ = ${a * k} सेमी, QR = ${b * k} सेमी व QM ⊥ PR आहे. तर QM = किती?`, `In △PQR, ∠Q = 90°, PQ = ${a * k} cm, QR = ${b * k} cm and QM ⊥ PR. Then QM = ?`), a: h + LNG(' सेमी', " cm"), w: [r2(h * 2) + LNG(' सेमी', " cm"), r2(h / 2) + LNG(' सेमी', " cm"), c * k + LNG(' सेमी', " cm"), r2(h + 1) + LNG(' सेमी', " cm")],
      steps: [`PR = ${c * k}`, LNG(`QM × PR = PQ × QR → QM = ${a * k}×${b * k}/${c * k} = ${h} सेमी`, `QM × PR = PQ × QR → QM = ${a * k}×${b * k}/${c * k} = ${h} cm`)] });
  });

  def('m7sqArea', 'चौरस, आयत: क्षेत्रफळ व परिमिती', (R, Lv) => {
    const t = R.ri(1, 4);
    if (t === 1) { const s = R.ri(12, 40); return mk(R, { q: LNG(`एका चौरसाचे क्षेत्रफळ ${s * s} चौसेमी आहे. तर त्याची परिमिती किती?`, `The area of a square is ${s * s} sq.cm. What is its perimeter?`), a: 4 * s + LNG(' सेमी', " cm"), w: [s + LNG(' सेमी', " cm"), 2 * s + LNG(' सेमी', " cm"), 4 * s + 4 + LNG(' सेमी', " cm"), 4 * s - 8 + LNG(' सेमी', " cm")], steps: [LNG(`बाजू = √${s * s} = ${s}`, `Side = √${s * s} = ${s}`), LNG(`परिमिती = 4 × ${s} = ${4 * s} सेमी`, `Perimeter = 4 × ${s} = ${4 * s} cm`)] }); }
    if (t === 2) { const l = R.ri(15, 40), b = R.ri(10, l - 2), s = (l + b) / 2; if (!Number.isInteger(s)) return null; return mk(R, { q: LNG(`एका आयताची लांबी ${l} सेमी व रुंदी ${b} सेमी आहे. त्याच परिमितीच्या चौरसाचे क्षेत्रफळ किती?`, `The length of a rectangle is ${l} cm and its breadth is ${b} cm. What is the area of the square whose perimeter is the same?`), a: sq(s * s), w: [sq(l * b), sq((s + 1) ** 2), sq((s - 1) ** 2), sq(4 * s)], steps: [LNG(`परिमिती = 2(${l} + ${b}) = ${2 * (l + b)}`, `Perimeter = 2(${l} + ${b}) = ${2 * (l + b)}`), LNG(`चौरसाची बाजू = ${s}`, `Side of the square = ${s}`), LNG(`क्षेत्रफळ = ${s * s} चौसेमी`, `Area = ${s * s} sq.cm.`)] }); }
    if (t === 3) { const s = R.pick([20, 28, 30, 40, 14]), area = s * s; return mk(R, { q: LNG(`चौरस PQRS चे क्षेत्रफळ ${area} चौसेमी आहे. त्याच्या बाजूंचे मध्यबिंदू जोडून तयार होणाऱ्या चौरसाचे क्षेत्रफळ किती?`, `The area of square PQRS is ${area} sq.cm. What is the area of the square formed by joining the midpoints of its sides?`), a: sq(area / 2), w: [sq(area), sq(area / 4), sq((area * 2) / 3), sq(area / 2 + s)], steps: [LNG('मध्यबिंदू जोडून मिळणाऱ्या चौरसाचे क्षेत्रफळ = मूळ चौरसाच्या निम्मे', "The square formed by joining the midpoints has half the area of the original square"), LNG(`= ${area / 2} चौसेमी`, `= ${area / 2} sq.cm.`)] }); }
    const d = R.pick([10, 12, 14, 16, 20]); return mk(R, { q: LNG(`एका चौरसाचा कर्ण ${d} सेमी आहे. तर त्याच्या प्रत्येक बाजूची लांबी किती?`, `The diagonal of a square is ${d} cm. What is the length of each side?`), a: LNG(`${d / 2}√2 सेमी`, `${d / 2}√2 cm`), w: [LNG(`${d / 2} सेमी`, `${d / 2} cm`), LNG(`${d}√2 सेमी`, `${d}√2 cm`), LNG(`${d / 2}/√2 सेमी`, `${d / 2}/√2 cm`)], steps: [LNG('कर्ण = बाजू × √2', "Diagonal = side × √2"), LNG(`बाजू = ${d}/√2 = ${d / 2}√2 सेमी`, `Side = ${d}/√2 = ${d / 2}√2 cm`)] });
  });

  def('m7road', 'आयताकृती बागेभोवती रस्ता', (R, Lv) => {
    const l = R.pick([40, 50, 60, 80]), b = R.pick([20, 30, 40]), w = R.pick([1.5, 2, 2.5, 3, 3.5]), out = R.r() < 0.6;
    const A = out ? (l + 2 * w) * (b + 2 * w) - l * b : l * b - (l - 2 * w) * (b - 2 * w);
    return mk(R, { q: LNG(`${l} मी लांब व ${b} मी रुंद आयताकृती बागेच्या ${out ? 'बाहेरील' : 'आतील'} बाजूने ${w} मी रुंदीचा रस्ता आहे. तर रस्त्याचे क्षेत्रफळ किती?`, `A rectangular garden is ${l} m long and ${b} m wide. A road ${w} m wide runs along its ${out ? 'outer' : 'inner'} side. What is the area of the road?`), a: r2(A) + LNG(' चौ.मी.', " sq.m."), w: [r2(out ? l * b - (l - 2 * w) * (b - 2 * w) : (l + 2 * w) * (b + 2 * w) - l * b) + LNG(' चौ.मी.', " sq.m."), r2(2 * w * (l + b)) + LNG(' चौ.मी.', " sq.m."), r2(A + 100) + LNG(' चौ.मी.', " sq.m."), r2(w * (l + b)) + LNG(' चौ.मी.', " sq.m.")],
      steps: out ? [LNG(`रस्त्यासह आयत = ${l + 2 * w} × ${b + 2 * w} = ${r2((l + 2 * w) * (b + 2 * w))}`, `Rectangle with the road = ${l + 2 * w} × ${b + 2 * w} = ${r2((l + 2 * w) * (b + 2 * w))}`), LNG(`रस्ता = ${r2((l + 2 * w) * (b + 2 * w))} − ${l * b} = ${r2(A)} चौ.मी.`, `Road = ${r2((l + 2 * w) * (b + 2 * w))} − ${l * b} = ${r2(A)} sq.m.`)] : [LNG(`आतील आयत = ${l - 2 * w} × ${b - 2 * w} = ${r2((l - 2 * w) * (b - 2 * w))}`, `Inner rectangle = ${l - 2 * w} × ${b - 2 * w} = ${r2((l - 2 * w) * (b - 2 * w))}`), LNG(`रस्ता = ${l * b} − ${r2((l - 2 * w) * (b - 2 * w))} = ${r2(A)} चौ.मी.`, `Road = ${l * b} − ${r2((l - 2 * w) * (b - 2 * w))} = ${r2(A)} sq.m.`)] });
  });

  def('m7circle', 'वर्तुळ: परिघ, कुंपण, क्षेत्रफळ', (R, Lv) => {
    const t = vt(R, Lv, [1, 2, 3]);
    if (t === 1) {
      const d = 14 * R.ri(5, 50), k = R.ri(2, 5), rate = R.pick([20, 40, 50, 60]), P = (22 / 7) * d, C = P * k * rate;
      return mk(R, { q: LNG(`एका वर्तुळाकार बागेचा व्यास ${d} मीटर आहे. तिच्याभोवती तारेच्या ${k} फेऱ्यांचे कुंपण करायचे आहे. तार ${rate} रुपये प्रति मीटर असल्यास एकूण खर्च किती?`, `The diameter of a circular garden is ${d} metres. It is to be fenced with ${k} rounds of wire. If the wire costs Rs. ${rate} per metre, what is the total cost?`), a: C, fmt: rs, w: [C / 2, P * rate, C + P * rate, C * 2],
        steps: [LNG(`परिघ = 22/7 × ${d} = ${P} मी`, `Circumference = 22/7 × ${d} = ${P} m`), LNG(`तार = ${P} × ${k} = ${P * k} मी`, `Wire = ${P} × ${k} = ${P * k} m`), LNG(`खर्च = ${P * k} × ${rate} = ${nf(C)} रुपये`, `Cost = ${P * k} × ${rate} = Rs. ${nf(C)}`)] });
    }
    if (t === 2) {
      const P = 44 * R.ri(1, 4), s = P / 4, r = (P * 7) / 44, Ac = (22 / 7) * r * r, D = Ac - s * s;
      return mk(R, { q: LNG(`${P} सेमी लांबीच्या तारेपासून एक चौरस तयार केला आणि तेवढ्याच लांबीच्या तारेपासून एक वर्तुळ तयार केले. तर वर्तुळ व चौरस यांच्या क्षेत्रफळांतील फरक किती?`, `A square is formed from a wire ${P} cm long and a circle from another wire of the same length. What is the difference between the areas of the circle and the square?`), a: sq(r2(D)), w: [sq(r2(Ac)), sq(s * s), sq(r2(D + 11)), sq(r2(D - 7))],
        steps: [LNG(`चौरस: बाजू ${s}, क्षेत्रफळ ${s * s}`, `Square: side ${s}, area ${s * s}`), LNG(`वर्तुळ: 2πr = ${P} → r = ${r}, क्षेत्रफळ = ${r2(Ac)}`, `Circle: 2πr = ${P} → r = ${r}, area = ${r2(Ac)}`), LNG(`फरक = ${r2(D)} चौसेमी`, `Difference = ${r2(D)} sq.cm.`)] });
    }
    const r = 7 * R.ri(1, 3), dd = r * (22 / 7 - 2);
    return mk(R, { q: LNG(`एका वर्तुळाचा अर्धपरिघ व व्यास यांतील फरक ${r2(dd)} सेमी आहे. तर वर्तुळाचे क्षेत्रफळ किती?`, `The difference between the semicircumference and the diameter of a circle is ${r2(dd)} cm. What is the area of the circle?`), a: sq(r2((22 / 7) * r * r)), w: [sq(r2((22 / 7) * r * r / 2)), sq(r2((22 / 7) * (r * 2) ** 2)), sq(r2((22 / 7) * r * r / 4)), sq(r2((22 / 7) * r * r + 7))],
      steps: [`πr − 2r = r(22/7 − 2) = 8r/7 = ${r2(dd)} → r = ${r}`, LNG(`क्षेत्रफळ = 22/7 × ${r}² = ${r2((22 / 7) * r * r)}`, `Area = 22/7 × ${r}² = ${r2((22 / 7) * r * r)}`)] });
  });

  def('m7squareCircle', 'वर्तुळ व चौरस: रेखांकित भाग', (R, Lv) => {
    if (R.r() < 0.5) {
      const r = 7 * R.ri(1, 2), A = (22 / 7) * r * r - 2 * r * r;
      return mk(R, { q: LNG(`एका वर्तुळात चौरसाचे चारही शिरोबिंदू वर्तुळावर आहेत. वर्तुळाची त्रिज्या ${r} सेमी आहे. वर्तुळाच्या आत पण चौरसाच्या बाहेरच्या (रेखांकित) भागाचे क्षेत्रफळ किती?`, `All four vertices of a square lie on a circle of radius ${r} cm. What is the area of the shaded part inside the circle but outside the square?`), a: sq(r2(A)), w: [sq(r2(A + 2)), sq(r2(A - 1)), sq(2 * r * r), sq(r2((22 / 7) * r * r))],
        steps: [LNG(`वर्तुळ = 22/7 × ${r}² = ${r2((22 / 7) * r * r)}`, `Circle = 22/7 × ${r}² = ${r2((22 / 7) * r * r)}`), LNG(`चौरसाचा कर्ण = ${2 * r} → क्षेत्रफळ = ${2 * r * r}`, `Diagonal of the square = ${2 * r} → area = ${2 * r * r}`), LNG(`रेखांकित = ${r2(A)} चौसेमी`, `Shaded = ${r2(A)} sq.cm.`)] });
    }
    const r = 3.5 * R.ri(1, 2), A = (2 * r) ** 2 - (22 / 7) * r * r;
    return mk(R, { q: LNG(`चार समान वर्तुळे एकमेकांना स्पर्श करतात (2×2). प्रत्येक वर्तुळाची त्रिज्या ${r} सेमी आहे. चारही वर्तुळांच्या मधल्या (रेखांकित) भागाचे क्षेत्रफळ किती?`, `Four equal circles touch each other (2×2). The radius of each circle is ${r} cm. What is the area of the shaded part in the middle of the four circles?`), a: sq(r2(A)), w: [sq(r2((22 / 7) * r * r)), sq(r2(A + 8)), sq(r2(4 * r * r)), sq(r2(A * 2))],
      steps: [LNG(`केंद्रे जोडून चौरस: बाजू ${2 * r}, क्षेत्रफळ ${(2 * r) ** 2}`, `Joining the centres gives a square: side ${2 * r}, area ${(2 * r) ** 2}`), LNG(`चौरसातील चार पाव वर्तुळे = एक वर्तुळ = ${r2((22 / 7) * r * r)}`, `Four quarter circles in the square = one circle = ${r2((22 / 7) * r * r)}`), LNG(`रेखांकित = ${r2(A)} चौसेमी`, `Shaded = ${r2(A)} sq.cm.`)] });
  });

  def('m7eqTri', 'समभुज त्रिकोण, समभुज चौकोन', (R, Lv) => {
    if (R.r() < 0.5) {
      const a = R.pick([10, 12, 14, 16, 20]), Ar = (a * a) / 4;
      if (R.r() < 0.5) return mk(R, { q: LNG(`एका समभुज त्रिकोणाची बाजू ${a} सेमी आहे. तर त्याचे क्षेत्रफळ किती?`, `The side of an equilateral triangle is ${a} cm. What is its area?`), a: LNG(`${Ar}√3 चौसेमी`, `${Ar}√3 sq.cm.`), w: [LNG(`${a * a} चौसेमी`, `${a * a} sq.cm.`), LNG(`${Ar * 2}√3 चौसेमी`, `${Ar * 2}√3 sq.cm.`), LNG(`${a}√3 चौसेमी`, `${a}√3 sq.cm.`), LNG(`${Ar / 2}√3 चौसेमी`, `${Ar / 2}√3 sq.cm.`)], steps: [LNG('क्षेत्रफळ = (√3/4) × a²', "Area = (√3/4) × a²"), `= (√3/4) × ${a * a} = ${Ar}√3`] });
      return mk(R, { q: LNG(`एका समभुज त्रिकोणाचे क्षेत्रफळ ${Ar}√3 चौसेमी आहे. तर त्याची परिमिती किती?`, `The area of an equilateral triangle is ${Ar}√3 sq.cm. What is its perimeter?`), a: 3 * a + LNG(' सेमी', " cm"), w: [a + LNG(' सेमी', " cm"), 4 * a + LNG(' सेमी', " cm"), 2 * a + LNG(' सेमी', " cm"), 3 * a + 6 + LNG(' सेमी', " cm")], steps: [`(√3/4)a² = ${Ar}√3 → a² = ${a * a} → a = ${a}`, LNG(`परिमिती = 3 × ${a} = ${3 * a} सेमी`, `Perimeter = 3 × ${a} = ${3 * a} cm`)] });
    }
    const [h1, h2, s] = R.pick([[6, 8, 5], [12, 16, 10], [8, 15, 8.5], [5, 12, 6.5], [9, 12, 7.5]]), d1 = 2 * h1, d2 = 2 * h2;
    return mk(R, { q: LNG(`□PQRS हा समभुज चौकोन आहे. त्याचे कर्ण PR = ${d1} सेमी व QS = ${d2} सेमी आहेत. तर त्याची परिमिती किती?`, `□PQRS is a rhombus. Its diagonals PR = ${d1} cm and QS = ${d2} cm. What is its perimeter?`), a: 4 * s * 1 + LNG(' सेमी', " cm"), w: [d1 + d2 + LNG(' सेमी', " cm"), 2 * s * 1 + LNG(' सेमी', " cm"), (4 * s + 8) + LNG(' सेमी', " cm"), (d1 * d2) / 2 + LNG(' सेमी', " cm")],
      steps: [LNG('समभुज चौकोनाचे कर्ण परस्परांना काटकोनात दुभागतात', "The diagonals of a rhombus bisect each other at right angles"), LNG(`बाजू = √(${h1}² + ${h2}²) = ${s}`, `Side = √(${h1}² + ${h2}²) = ${s}`), LNG(`परिमिती = 4 × ${s} = ${4 * s} सेमी`, `Perimeter = 4 × ${s} = ${4 * s} cm`)] });
  });

  def('m7solid', 'घन, इष्टिकाचिती, वृत्तचिती, गोल, शंकू', (R, Lv) => {
    const t = vt(R, Lv, [1, 3, 4, 6, 2, 5]);
    if (t === 1) { const a = R.ri(3, 12); return mk(R, { q: LNG(`एका घनाचे एकूण पृष्ठफळ ${6 * a * a} चौसेमी आहे. तर त्याचे घनफळ किती?`, `The total surface area of a cube is ${6 * a * a} sq.cm. What is its volume?`), a: a ** 3 + LNG(' घसेमी', " c.c."), w: [(a + 1) ** 3 + LNG(' घसेमी', " c.c."), (a - 1) ** 3 + LNG(' घसेमी', " c.c."), 6 * a * a + LNG(' घसेमी', " c.c."), a ** 3 + 100 + LNG(' घसेमी', " c.c.")], steps: [`6a² = ${6 * a * a} → a = ${a}`, LNG(`घनफळ = ${a}³ = ${a ** 3}`, `Volume = ${a}³ = ${a ** 3}`)] }); }
    if (t === 2) { const [l, b, h] = R.pick([[10, 6, 4], [12, 5, 8], [15, 4, 6], [8, 6, 5]]); return mk(R, { q: LNG(`एका इष्टिकाचिती ठोकळ्याच्या lb = ${l * b}, bh = ${b * h}, hl = ${h * l} चौसेमी आहेत. तर घनफळ किती?`, `For a cuboid block, lb = ${l * b}, bh = ${b * h} and hl = ${h * l} sq.cm. What is its volume?`), a: l * b * h + LNG(' घसेमी', " c.c."), w: [l * b + b * h + h * l + LNG(' घसेमी', " c.c."), l * b * h * 2 + LNG(' घसेमी', " c.c."), l * b * h + 20 + LNG(' घसेमी', " c.c."), (l * b * h) / 2 + LNG(' घसेमी', " c.c.")], steps: [`(lbh)² = ${l * b} × ${b * h} × ${h * l} = ${(l * b * h) ** 2}`, `lbh = ${l * b * h}`] }); }
    if (t === 3) {
      const r = R.pick([7, 14, 21]), V = r2((4 / 3) * (22 / 7) * r ** 3);
      return mk(R, { q: LNG(`हवा भरलेल्या गोलाकार फुग्याची त्रिज्या ${r} सेमी आहे. तर त्यात किती घनसेंटीमीटर हवा मावेल?`, `The radius of a spherical balloon filled with air is ${r} cm. How many cubic centimetres of air will it hold?`), a: nf(V) + LNG(' घसेमी', " c.c."), w: [nf(r2(V * 3 / 4)) + LNG(' घसेमी', " c.c."), nf(r2((22 / 7) * r * r * 4)) + LNG(' घसेमी', " c.c."), nf(r2(V + 72)) + LNG(' घसेमी', " c.c."), nf(r2(V / 2)) + LNG(' घसेमी', " c.c.")], steps: [LNG('गोलाचे घनफळ = 4/3 πr³', "Volume of a sphere = 4/3 πr³"), `= 4/3 × 22/7 × ${r}³ = ${nf(V)}`] });
    }
    if (t === 4) {
      const r = R.pick([7, 14, 21]), h = R.pick([10, 12, 15, 20, 30]), V = r2((1 / 3) * (22 / 7) * r * r * h);
      return mk(R, { q: LNG(`एका शंकूच्या तळाची त्रिज्या ${r} सेमी व उंची ${h} सेमी आहे. तर त्याचे घनफळ किती?`, `The radius of the base of a cone is ${r} cm and its height is ${h} cm. What is its volume?`), a: nf(V) + LNG(' घसेमी', " c.c."), w: [nf(r2((22 / 7) * r * r * h)) + LNG(' घसेमी', " c.c."), nf(r2(V + 36)) + LNG(' घसेमी', " c.c."), nf(r2(V / 2)) + LNG(' घसेमी', " c.c."), nf(r2(V - 33)) + LNG(' घसेमी', " c.c.")], steps: [LNG('शंकूचे घनफळ = 1/3 πr²h', "Volume of a cone = 1/3 πr²h"), LNG(`= ${nf(V)} घसेमी`, `= ${nf(V)} c.c.`)] });
    }
    if (t === 5) {
      const R0 = 7, H0 = R.pick([5, 10, 20]), r = 3.5, th = R.pick([0.2, 0.5, 1]), n = Math.round((R0 * R0 * H0) / (r * r * th));
      return mk(R, { q: LNG(`वृत्तचिती आकाराच्या धातूच्या ठोकळ्याची त्रिज्या ${R0} सेमी व उंची ${H0} सेमी आहे. तो वितळवून ${r} सेमी त्रिज्येच्या व ${th} सेमी जाडीच्या जास्तीत जास्त किती चकत्या तयार होतील?`, `A cylindrical metal block has radius ${R0} cm and height ${H0} cm. It is melted to make discs of radius ${r} cm and thickness ${th} cm. At most how many discs can be made?`), a: n, w: [n / 2, n * 2, n / 4, n + 25], steps: [LNG(`चकत्या = (${R0}² × ${H0}) ÷ (${r}² × ${th})`, `Discs = (${R0}² × ${H0}) ÷ (${r}² × ${th})`), `= ${n}`] });
    }
    const d = 7, h = R.pick([2, 3, 4]), V = r2((22 / 7) * 3.5 * 3.5 * h);
    return mk(R, { q: LNG(`वृत्तचिती आकाराच्या टाकीचा व्यास ${d} मीटर व उंची ${h} मीटर आहे. तर टाकीत किती लीटर पाणी मावेल?`, `A cylindrical tank has a diameter of ${d} metres and a height of ${h} metres. How many litres of water will it hold?`), a: nf(V * 1000) + LNG(' लीटर', " litres"), w: [nf(r2(V * 4 * 1000)) + LNG(' लीटर', " litres"), nf(V) + LNG(' लीटर', " litres"), nf(r2(V * 1000 + 11000)) + LNG(' लीटर', " litres"), nf(r2(V * 100)) + LNG(' लीटर', " litres")], steps: [LNG(`घनफळ = 22/7 × 3.5² × ${h} = ${V} घमी`, `Volume = 22/7 × 3.5² × ${h} = ${V} cu.m.`), LNG(`1 घमी = 1000 लीटर → ${nf(V * 1000)} लीटर`, `1 cu.m. = 1000 litres → ${nf(V * 1000)} litres`)] });
  });

  def('m7soil', 'खड्ड्यातील माती रस्त्यावर पसरणे', (R, Lv) => {
    for (let i = 0; i < 30; i++) {
      const l = R.pick([100, 150, 200, 250, 300]), b = R.pick([50, 100, 150, 200]), d = R.ri(1, 3), V = l * b * d, W_ = R.pick([10, 15, 20, 25]), t = R.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 1]);
      const L = V / (W_ * t); if (!Number.isInteger(L) || L % 500 || L < 1000 || L > 15000) continue;
      return mk(R, { q: LNG(`${l} मी लांब, ${b} मी रुंद व ${d} मी खोल खड्ड्यातील माती ${L / 1000} किमी लांब व ${W_} मी रुंद रस्त्यावर सारख्या जाडीने पसरली. तर मातीच्या थराची जाडी किती?`, `The soil from a pit ${l} m long, ${b} m wide and ${d} m deep is spread evenly on a road ${L / 1000} km long and ${W_} m wide. What is the thickness of the soil layer?`), a: t + LNG(' मीटर', " metre"), w: [r2(t * 2) + LNG(' मीटर', " metre"), r2(t / 2) + LNG(' मीटर', " metre"), r2(t + 0.1) + LNG(' मीटर', " metre"), LNG('1.5 मीटर', "1.5 metres")],
        steps: [LNG(`मातीचे घनफळ = ${l}×${b}×${d} = ${nf(V)} घमी`, `Volume of soil = ${l}×${b}×${d} = ${nf(V)} cu.m.`), LNG(`रस्त्याचे क्षेत्रफळ = ${L} × ${W_} = ${nf(L * W_)} चौमी`, `Area of the road = ${L} × ${W_} = ${nf(L * W_)} sq.m.`), LNG(`जाडी = ${nf(V)} ÷ ${nf(L * W_)} = ${t} मी`, `Thickness = ${nf(V)} ÷ ${nf(L * W_)} = ${t} m`)] });
    }
    return null;
  });

  def('m7tank', 'टाकी भरणे (घनफळ व लीटर)', (R, Lv) => {
    if (R.r() < 0.5) {
      const [l, b, h] = R.pick([[5, 3, 2], [4, 3, 2], [6, 2, 2], [5, 4, 3]]), f = R.pick([[3, 4], [1, 2], [2, 3]]), cap = R.pick([10, 15, 20, 25]);
      const left = (l * b * h * 1000 * (f[1] - f[0])) / f[1], n = left / cap; if (!Number.isInteger(n)) return null;
      return mk(R, { q: LNG(`एका पाण्याच्या टाकीची लांबी ${l} मी, रुंदी ${b} मी व उंची ${h} मी आहे. टाकी ${f[0]}/${f[1]} भाग भरलेली आहे. उरलेली टाकी भरण्यासाठी ${cap} लीटरच्या किती बादल्या ओताव्या लागतील?`, `A water tank is ${l} m long, ${b} m wide and ${h} m high. ${f[0]}/${f[1]} of the tank is full. How many buckets of ${cap} litres must be poured to fill the rest of the tank?`), a: n, w: [(l * b * h * 1000) / cap, n / 10, n * 2, n + 50], steps: [LNG(`टाकी = ${l * b * h} घमी = ${l * b * h * 1000} लीटर`, `Tank = ${l * b * h} cu.m. = ${l * b * h * 1000} litres`), LNG(`उरलेला भाग = ${left} लीटर`, `Part left = ${left} litres`), LNG(`बादल्या = ${left} ÷ ${cap} = ${n}`, `Buckets = ${left} ÷ ${cap} = ${n}`)] });
    }
    const V = R.pick([54, 72, 108, 36]), rate = R.pick([30, 50, 60, 100]), hrs = (V * 1000) / 2 / rate / 60;
    if (!Number.isInteger(hrs)) return null;
    return mk(R, { q: LNG(`${V} घनमीटर धारकतेच्या टाकीत दर मिनिटाला ${rate} लीटर पाणी पडत आहे. टाकी अर्धी भरण्यास किती वेळ लागेल?`, `Water falls at ${rate} litres per minute into a tank of capacity ${V} cubic metres. How long will it take to fill half the tank?`), a: hrs + LNG(' तास', " hours"), w: [hrs * 2 + LNG(' तास', " hours"), hrs / 2 + LNG(' तास', " hours"), hrs + 5 + LNG(' तास', " hours"), (hrs * 60) / 10 + LNG(' तास', " hours")], steps: [LNG(`अर्धी टाकी = ${V * 500} लीटर`, `Half the tank = ${V * 500} litres`), LNG(`वेळ = ${V * 500} ÷ ${rate} = ${(V * 500) / rate} मिनिटे = ${hrs} तास`, `Time = ${V * 500} ÷ ${rate} = ${(V * 500) / rate} minutes = ${hrs} hours`)] });
  });

  def('m7euler', 'घनाकृती: पृष्ठे, शिरोबिंदू, कडा', (R, Lv) => {
    if (R.r() < 0.3) {   // 2026 पेपर 1 प्र. 74: गटात न बसणारे पद (घनाकृती की सपाट आकृती)
      const SOL = [LNG('घन', 'Cube'), LNG('इष्टिकाचिती', 'Cuboid'), LNG('प्रिझम', 'Prism'), LNG('शंकू', 'Cone'), LNG('वृत्तचिती', 'Cylinder'), LNG('गोल', 'Sphere'), LNG('पिरॅमिड', 'Pyramid')];
      const PL = [LNG('चौरस', 'Square'), LNG('आयत', 'Rectangle'), LNG('त्रिकोण', 'Triangle'), LNG('वर्तुळ', 'Circle'), LNG('समभुज चौकोन', 'Rhombus')];
      const flatOdd = R.r() < 0.7, three = R.shuffle(flatOdd ? SOL : PL).slice(0, 3), odd = R.pick(flatOdd ? PL : SOL);
      return mk(R, { q: LNG(`गटात न बसणारे पद निवडा: ${R.shuffle([...three, odd]).join(', ')}`, `Select the odd term: ${R.shuffle([...three, odd]).join(', ')}`), a: odd, w: three,
        steps: [flatOdd ? LNG(`${three.join(', ')} या घनाकृती (लांबी, रुंदी, उंची); ${odd} ही सपाट आकृती`, `${three.join(', ')} are solids (length, breadth, height); ${odd} is a flat figure`) : LNG(`${three.join(', ')} या सपाट आकृत्या; ${odd} ही घनाकृती`, `${three.join(', ')} are flat figures; ${odd} is a solid`)] });
    }
    const s = R.pick([[LNG('इष्टिकाचिती', "cuboid"), 6, 8, 12], [LNG('त्रिकोणी प्रिझम', "triangular prism"), 5, 6, 9], [LNG('चौरसाकार पिरॅमिड', "square pyramid"), 5, 5, 8], [LNG('त्रिकोणी पिरॅमिड', "triangular pyramid"), 4, 4, 6], [LNG('पंचकोनी प्रिझम', "pentagonal prism"), 7, 10, 15]]);
    const ask = R.ri(0, 2), nm = [LNG('पृष्ठे', "faces"), LNG('शिरोबिंदू', "vertices"), LNG('कडा', "edges")][ask], v = s[1 + ask];
    const given = [0, 1, 2].filter(i => i !== ask).map(i => LNG(`${s[1 + i]} ${['पृष्ठे', 'शिरोबिंदू', 'कडा'][i]}`, `${s[1 + i]} ${['faces', 'vertices', 'edges'][i]}`)).join(LNG(' व ', " and "));
    return mk(R, { q: LNG(`एका ${s[0]}ला ${given} आहेत. तर तिला किती ${nm} आहेत?`, `A ${s[0]} has ${given}. How many ${nm} does it have?`), a: v, w: [v + 1, v - 1, v + 2, v * 2], steps: [LNG('ऑयलरचे सूत्र: पृष्ठे + शिरोबिंदू − कडा = 2', "Euler's formula: faces + vertices − edges = 2"), `${nm} = ${v}`] });
  });

  def('m7lineStmt', 'रेषा, त्रिकोण: अचूक / चुकीचे विधान', (R, Lv) => {
    const TRUE = [LNG('रेषाखंडाला एकच मध्यबिंदू असतो.', "A line segment has only one midpoint."), LNG('वर्तुळातील जीवेला एक मध्यबिंदू असतो.', "A chord of a circle has one midpoint."), LNG('रेषाखंडाचा लंबदुभाजक त्याच्या मध्यबिंदूतून जातो.', "The perpendicular bisector of a line segment passes through its midpoint."), LNG('त्रिकोणाच्या लंबदुभाजकांचा एकसंपाती बिंदू असतो.', "The perpendicular bisectors of a triangle are concurrent."),
      LNG('त्रिकोणाच्या कोनांच्या मापांची बेरीज 180° असते.', "The sum of the measures of the angles of a triangle is 180°."), LNG('त्रिकोणाच्या कोणत्याही दोन बाजूंची बेरीज तिसऱ्या बाजूपेक्षा मोठी असते.', "The sum of any two sides of a triangle is greater than the third side."), LNG('एका रेषेवरील व एका बाहेरील बिंदूतून एकच प्रतल जाते.', "Only one plane passes through a line and a point outside it."), LNG('दोन भिन्न रेषा एकमेकींना एकाच बिंदूत छेदतात.', "Two different lines intersect each other in only one point.")];
    const FALSE = [LNG('किरणाला एक मध्यबिंदू असतो.', "A ray has a midpoint."), LNG('रेषेला एक मध्यबिंदू असतो.', "A line has a midpoint."), LNG('त्रिकोणाचे कोनदुभाजक एकसंपाती नसतात.', "The angle bisectors of a triangle are not concurrent."), LNG('त्रिकोणाच्या दोन लहान बाजूंची बेरीज मोठ्या बाजूपेक्षा लहान असते.', "In a triangle the sum of the two smaller sides is less than the bigger side."), LNG('एका बिंदूतून एकच रेषा काढता येते.', "Only one line can be drawn through a point."), LNG('आयताचे कर्ण परस्परांना लंब असतात.', "The diagonals of a rectangle are perpendicular to each other.")];
    const f = R.r() < 0.6, a = R.pick(f ? FALSE : TRUE);
    return mk(R, { q: LNG(`खालीलपैकी ${f ? 'चुकीचे' : 'अचूक'} विधान कोणते?`, `Which of the following is a ${f ? 'false' : 'true'} statement?`), a, w: R.shuffle(f ? TRUE : FALSE).slice(0, 3), steps: [LNG(`"${a}" हे ${f ? 'चुकीचे' : 'अचूक'} विधान आहे.`, `"${a}" is a ${f ? 'false' : 'true'} statement.`)] });
  });

  def('m7quad', 'चौकोनांचे गुणधर्म', (R, Lv) => {
    const Q = [[LNG('पतंग', "kite"), LNG('संमुख कोनांची एक जोडी एकरूप असते व कर्ण परस्परांना लंब असतात', "one pair of opposite angles is congruent and the diagonals are perpendicular to each other")], [LNG('समभुज चौकोन', "rhombus"), LNG('कर्ण परस्परांना काटकोनात दुभागतात', "the diagonals bisect each other at right angles")], [LNG('आयत', "rectangle"), LNG('कर्ण एकरूप असतात व परस्परांना दुभागतात', "the diagonals are congruent and bisect each other")],
      [LNG('समांतरभुज चौकोन', "parallelogram"), LNG('संमुख बाजू समांतर व एकरूप असतात', "the opposite sides are parallel and congruent")], [LNG('समलंब चौकोन', "trapezium"), LNG('संमुख बाजूंची एकच जोडी समांतर असते', "only one pair of opposite sides is parallel")], [LNG('चौरस', "square"), LNG('कर्ण एकरूप असून परस्परांना काटकोनात दुभागतात', "the diagonals are congruent and bisect each other at right angles")]];
    const i = R.ri(0, Q.length - 1);
    return mk(R, { q: LNG(`"${Q[i][1]}" हा गुणधर्म खालीलपैकी कोणत्या चौकोनाचा (सर्वांत योग्य) आहे?`, `To which quadrilateral does the property "${Q[i][1]}" belong (most correctly)?`), a: Q[i][0], w: Q.filter((_, j) => j !== i && !(i === 5 && j === 1) && !(i === 1 && j === 5)).map(x => x[0]), steps: [`${Q[i][0]}: ${Q[i][1]}`] });
  });

  def('m7perimCut', 'आयतातून तुकडा कापल्यावर परिमिती', (R, Lv) => {
    const l = R.pick([20, 24, 30]), b = R.pick([10, 12, 15]), x = R.ri(2, 5), y = R.ri(2, 5), corner = R.r() < 0.6;
    return mk(R, { q: LNG(`${l} सेमी × ${b} सेमी मापाच्या आयताकृती कागदाच्या ${corner ? 'एका कोपऱ्यातून' : 'एका बाजूच्या मधून'} ${x} सेमी × ${y} सेमी मापाचा आयताकृती तुकडा कापला. तर उरलेल्या कागदाच्या परिमितीबाबत कोणते विधान अचूक आहे?`, `From a rectangular paper ${l} cm × ${b} cm, a rectangular piece ${x} cm × ${y} cm is cut ${corner ? 'from a corner' : 'from the middle of one side'}. Which statement about the perimeter of the remaining paper is true?`),
      a: corner ? LNG('परिमिती तेवढीच राहील.', "The perimeter will remain the same.") : LNG(`परिमिती ${2 * y} सेमीने वाढेल.`, `The perimeter will increase by ${2 * y} cm.`), w: corner ? [LNG('परिमिती वाढेल.', "The perimeter will increase."), LNG('परिमिती कमी होईल.', "The perimeter will decrease."), LNG('परिमिती दुप्पट होईल.', "The perimeter will be doubled.")] : [LNG('परिमिती तेवढीच राहील.', "The perimeter will remain the same."), LNG('परिमिती कमी होईल.', "The perimeter will decrease."), LNG('परिमिती दुप्पट होईल.', "The perimeter will be doubled.")],
      steps: corner ? [LNG('कोपऱ्यातून कापल्यावर आत गेलेल्या दोन बाजू, कमी झालेल्या दोन भागांएवढ्याच असतात', "When cut from a corner, the two sides that go in are equal to the two parts that are removed"), LNG('म्हणून परिमिती बदलत नाही', "So the perimeter does not change")] : [LNG(`मधून कापल्यावर ${y} सेमीच्या दोन नवीन कडा वाढतात`, `When cut from the middle, two new edges of ${y} cm are added`)] });
  });

  def('m7graph', 'स्तंभालेख वाचन', (R, Lv) => {
    const cls = [LNG('8वी', "8th"), LNG('9वी', "9th"), LNG('10वी', "10th")], a = cls.map(() => R.ri(5, 18) * 5), b = cls.map(() => R.ri(5, 18) * 5);
    const tbl = cls.map((c, i) => LNG(`${c}: फुलझाडे ${a[i]}, फळझाडे ${b[i]}`, `${c}: flowering plants ${a[i]}, fruit plants ${b[i]}`)).join('\n'), sa = a.reduce((x, y) => x + y), sb = b.reduce((x, y) => x + y), g = gcd(sa, sb);
    if (R.r() < 0.5) return mk(R, { q: LNG(`एका जोड स्तंभालेखात शाळेतील विद्यार्थ्यांनी लावलेली झाडे दाखवली आहेत:\n${tbl}\nतर एकूण फळझाडे किती लावली?`, `A joint bar graph shows the plants planted by the students of a school:\n${tbl}\nHow many fruit plants were planted in all?`), a: sb, w: [sa, sb + 10, sb - 10, sa + sb], steps: [LNG(`फळझाडे = ${b.join(' + ')} = ${sb}`, `Fruit plants = ${b.join(' + ')} = ${sb}`)] });
    return mk(R, { q: LNG(`एका जोड स्तंभालेखात शाळेतील विद्यार्थ्यांनी लावलेली झाडे दाखवली आहेत:\n${tbl}\nतर एकूण फुलझाडांचे एकूण फळझाडांशी गुणोत्तर किती?`, `A joint bar graph shows the plants planted by the students of a school:\n${tbl}\nWhat is the ratio of the total flowering plants to the total fruit plants?`), a: `${sa / g} : ${sb / g}`, w: [`${sb / g} : ${sa / g}`, `${sa / g + 1} : ${sb / g}`, `${sa / g} : ${sb / g + 1}`, `1 : 1`],
      steps: [LNG(`फुलझाडे = ${sa}, फळझाडे = ${sb}`, `Flowering plants = ${sa}, fruit plants = ${sb}`), LNG(`गुणोत्तर = ${sa}:${sb} = ${sa / g}:${sb / g}`, `Ratio = ${sa}:${sb} = ${sa / g}:${sb / g}`)] });
  });

  def('m7pie', 'वृत्तालेख वाचन', (R, Lv) => {
    const p = [R.pick([10, 15, 20]), R.pick([20, 25, 30]), R.pick([10, 15, 20]), R.pick([5, 10])], rest = 100 - p.reduce((a, b) => a + b); if (rest <= 5) return null;
    const n = rest * R.ri(4, 14), N = (n * 100) / rest; if (!Number.isInteger(N)) return null;
    const names = [LNG('लिंबू', "lemon"), LNG('आंबा', "mango"), LNG('चिक्कू', "chikoo"), LNG('संत्री', "orange")];
    return mk(R, { q: LNG(`एका शेतकऱ्याच्या फळझाडांचा वृत्तालेख: ${names.map((x, i) => `${x} ${p[i]}%`).join(', ')} आणि नारळाची ${n} झाडे. तर एकूण फळझाडे किती?`, `Pie diagram of a farmer's fruit trees: ${names.map((x, i) => `${x} ${p[i]}%`).join(', ')} and ${n} coconut trees. How many fruit trees are there in all?`), a: N, fmt: nf, w: [N + 100, N - 100, n * 4, N + rest], steps: [LNG(`नारळ = 100 − ${p.reduce((a, b) => a + b)} = ${rest}%`, `Coconut = 100 − ${p.reduce((a, b) => a + b)} = ${rest}%`), `${rest}% = ${n} → 100% = ${N}`] });
  });

  /* ═════════════ बुद्धिमत्ता (7वी: नवे प्रकार) ═════════════ */
  def('r7clock', 'घड्याळ: काट्यांमधील कोन', (R, Lv) => {
    if (R.r() < 0.7) {
      const h = R.ri(1, 11), m = R.pick([10, 20, 30, 40, 50]), ang = Math.abs(30 * h - 5.5 * m), A = ang > 180 ? 360 - ang : ang;
      if (!Number.isInteger(A)) return null;
      return mk(R, { q: LNG(`घड्याळात ${h} वाजून ${m} मिनिटे झाली असता तास काटा व मिनिट काटा यांच्यातील (लहान) कोन किती?`, `What is the (smaller) angle between the hour hand and the minute hand when the time is ${h}:${String(m).padStart(2, '0')}?`), a: deg(A), w: [deg(Math.abs(30 * h - 6 * m) > 180 ? 360 - Math.abs(30 * h - 6 * m) : Math.abs(30 * h - 6 * m)), deg(360 - A), deg(A + 15), deg(Math.abs(A - 30))],
        steps: [LNG('कोन = |30 × तास − 5.5 × मिनिटे|', "Angle = |30 × hours − 5.5 × minutes|"), `= |${30 * h} − ${5.5 * m}| = ${ang}°${ang > 180 ? ` → 360 − ${ang} = ${A}°` : ''}`] });
    }
    const a = R.ri(6, 12), span = R.ri(6, 12), crosses = Math.floor((span * 11) / 12);
    return mk(R, { q: LNG(`घड्याळात ${a}:30 पासून पुढील ${span} तासांत मिनिट काटा तास काट्याला किती वेळा ओलांडतो?`, `From ${a}:30, how many times does the minute hand cross the hour hand in the next ${span} hours?`), a: crosses, w: [span, span - 2, crosses + 1, crosses - 1].filter(v => v > 0), steps: [LNG('12 तासांत काटे 11 वेळा एकत्र येतात', "In 12 hours the hands come together 11 times"), LNG(`${span} तासांत सुमारे ${crosses} वेळा (प्रत्येक वेळ तपासून)`, `About ${crosses} times in ${span} hours (checking each time)`)] });
  });

  def('r7legs', 'डोकी व पाय', (R, Lv) => {
    const a = R.ri(4, 20), b = R.ri(4, 20), heads = a + b, legs = 4 * a + 2 * b;
    return mk(R, { q: LNG(`एका प्राणिसंग्रहालयात हरिणे व बदके मिळून ${heads} डोकी व ${legs} पाय आहेत. तर बदके किती?`, `In a zoo, deer and ducks together have ${heads} heads and ${legs} legs. How many ducks are there?`), a: b, w: [a, heads - b + 2, legs / 4 | 0, b + 2], steps: [LNG(`सर्व बदके मानल्यास पाय = ${2 * heads}`, `If all were ducks, legs = ${2 * heads}`), LNG(`जादा पाय = ${legs - 2 * heads} → हरिणे = ${a}`, `Extra legs = ${legs - 2 * heads} → deer = ${a}`), LNG(`बदके = ${heads} − ${a} = ${b}`, `Ducks = ${heads} − ${a} = ${b}`)] });
  });

  def('r7score', 'गुण: अचूक व चुकीचे प्रयत्न', (R, Lv) => {
    const n = R.pick([20, 25, 30]), p = R.pick([4, 5]), m = R.pick([1, 2]), c = R.ri(Math.ceil(n / 2), n - 1), S_ = c * p - (n - c) * m;
    return mk(R, { q: LNG(`नेमबाजीत प्रत्येकाला ${n} संधी मिळतात. अचूक नेमासाठी ${p} गुण मिळतात व चुकल्यास ${m} गुण कमी होतात. विहानने सर्व संधी घेऊन ${S_} गुण मिळवले. तर त्याचे किती नेम अचूक होते?`, `In shooting, each person gets ${n} chances. ${p} marks are given for a correct shot and ${m} ${m === 1 ? 'mark is' : 'marks are'} cut for a miss. Vihan took all the chances and got ${S_} marks. How many of his shots were correct?`), a: c, w: [n - c, c + 1, c - 1, Math.round(S_ / p)], steps: [LNG(`अचूक x: ${p}x − ${m}(${n} − x) = ${S_}`, `Correct x: ${p}x − ${m}(${n} − x) = ${S_}`), `${p + m}x = ${S_ + m * n} → x = ${c}`] });
  });

  def('r7cubePaint', 'रंगवलेला घन कापणे', (R, Lv) => {
    const n = [3, 4, 5][Lv - 1] || 3, cuts = n - 1, t = R.ri(1, 4);
    const vals = [8, 12 * (n - 2), 6 * (n - 2) ** 2, (n - 2) ** 3], names = [LNG('तीन बाजूंना', "three faces"), LNG('फक्त दोन बाजूंना', "only two faces"), LNG('फक्त एका बाजूला', "only one face"), LNG('एकाही बाजूला नाही', "no face")];
    const i = t - 1;
    return mk(R, { sfig: sfCube(n), q: LNG(`एका घनाच्या सर्व पृष्ठांना रंग दिला. नंतर प्रत्येक दिशेने ${cuts} समान अंतरावर काप घेऊन ${n ** 3} लहान घन केले. ${names[i]} रंग असलेले लहान घन किती?`, `All the faces of a cube are painted. Then ${cuts} equal cuts are made in each direction to get ${n ** 3} small cubes. How many small cubes have ${names[i]} painted?`), a: vals[i], w: vals.filter((_, j) => j !== i).concat([vals[i] + 4]), steps: [`n = ${n}`, [LNG('कोपरे = 8', "Corners = 8"), LNG(`कडा: 12(n−2) = ${vals[1]}`, `Edges: 12(n−2) = ${vals[1]}`), LNG(`पृष्ठमध्य: 6(n−2)² = ${vals[2]}`, `Middle of faces: 6(n−2)² = ${vals[2]}`), LNG(`आतले: (n−2)³ = ${vals[3]}`, `Inside: (n−2)³ = ${vals[3]}`)][i]] });
  });

  def('r7alphaPos', 'अक्षरमालेतील स्थान (डावीकडून / उजवीकडून)', (R, Lv) => {
    const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', a = R.ri(8, 15), b = Lv === 1 ? R.ri(2, 4) : R.ri(3, 8), dir = R.r() < 0.5;
    const pos = a - 1 + (dir ? -b : b); if (pos < 0 || pos > 25) return null;
    return mk(R, { q: LNG(`इंग्रजी अक्षरमालेतील डावीकडून ${a} व्या अक्षराच्या ${dir ? 'डावीकडील' : 'उजवीकडील'} ${b} वे अक्षर कोणते?`, `In the English alphabet, which is the ${b}th letter to the ${dir ? 'left' : 'right'} of the ${a}th letter from the left?`), a: AB[pos], w: [AB[a - 1], AB[pos + (dir ? 1 : -1)], AB[25 - pos], AB[(pos + 2) % 26]], steps: [LNG(`डावीकडून ${a} वे = ${AB[a - 1]}`, `${a}th from the left = ${AB[a - 1]}`), LNG(`${dir ? 'डावीकडे' : 'उजवीकडे'} ${b} → ${AB[pos]}`, `${b} to the ${dir ? 'left' : 'right'} → ${AB[pos]}`)] });
  });

  const SENT = ['Education is the passport to the future for tomorrow belongs to those who prepare for it today',
    'When you want to give a speech plan your speech in advance and note the points properly',
    'Kadam sir was giving information about Konkan very emotionally', 'The little bird sang a sweet song on the green tree near our school',
    'Reading good books every day makes our mind sharp and our thoughts clear', 'Hard work and honesty always lead us to success in life'];
  def('r7words', 'वाक्यातील शब्द मोजणी', (R, Lv) => {
    const s = R.pick(SENT), w = s.split(' '), t = R.ri(1, 3);
    if (t === 1) { const n = w.filter(x => new Set(x.toLowerCase()).size < x.length).length; return mk(R, { q: LNG(`"${s}." या वाक्यात आपल्यातच एखादे अक्षर पुन्हा आलेले असे किती शब्द आहेत?`, `How many words in the sentence "${s}." have some letter repeated in them?`), a: n, w: [n + 1, n - 1, n + 2, n + 3].filter(v => v >= 0), steps: [w.filter(x => new Set(x.toLowerCase()).size < x.length).join(', ') + ` → ${n}`] }); }
    if (t === 2) { const k3 = w.filter(x => x.length === 3).length, k4 = w.filter(x => x.length === 4).length, d = k4 - k3; const f = v => (v === 0 ? LNG('समान', "equal") : LNG(`${Math.abs(v)} ने ${v > 0 ? 'जास्त' : 'कमी'}`, `more by ${Math.abs(v)}`.replace('more', v > 0 ? 'more' : 'less'))); return mk(R, { q: LNG(`"${s}." या वाक्यात चार अक्षरी शब्द तीन अक्षरी शब्दांपेक्षा किती जास्त किंवा कमी आहेत?`, `In the sentence "${s}.", how many more or fewer four-letter words are there than three-letter words?`), a: f(d), w: [f(-d), f(d + 1), f(d - 1), f(d + 2)], steps: [LNG(`तीन अक्षरी: ${k3}, चार अक्षरी: ${k4}`, `Three-letter: ${k3}, four-letter: ${k4}`)] }); }
    const n = w.filter(x => new Set(x.toLowerCase().replace(/[^aeiou]/g, '')).size === 2).length;
    return mk(R, { q: LNG(`"${s}." या वाक्यात नेमके दोन वेगवेगळे स्वर (a, e, i, o, u) असलेले किती शब्द आहेत?`, `In the sentence "${s}.", how many words have exactly two different vowels (a, e, i, o, u)?`), a: n, w: [n + 1, n - 1, n + 2, n + 3].filter(v => v >= 0), steps: [w.filter(x => new Set(x.toLowerCase().replace(/[^aeiou]/g, '')).size === 2).join(', ') + ` → ${n}`] });
  });

  const SYL = () => [   // a function: the words follow the language of each call (LNG)
    [[LNG('सर्व मोबाईल लॅपटॉप आहेत.', "All mobiles are laptops."), LNG('काही स्मार्टवॉच लॅपटॉप आहेत.', "Some smartwatches are laptops.")], [LNG('काही लॅपटॉप मोबाईल आहेत.', "Some laptops are mobiles."), LNG('काही स्मार्टवॉच मोबाईल आहेत.', "Some smartwatches are mobiles.")], [true, false]],
    [[LNG('सर्व पेन वह्या आहेत.', "All pens are notebooks."), LNG('काही पुस्तके पेन आहेत.', "Some books are pens.")], [LNG('काही पुस्तके वह्या आहेत.', "Some books are notebooks."), LNG('सर्व वह्या पेन आहेत.', "All notebooks are pens.")], [true, false]],
    [[LNG('काही सुतार गवंडी आहेत.', "Some carpenters are masons."), LNG('सर्व गवंडी कुंभार आहेत.', "All masons are potters.")], [LNG('काही कुंभार सुतार आहेत.', "Some potters are carpenters."), LNG('सर्व सुतार कुंभार आहेत.', "All carpenters are potters.")], [true, false]],
    [[LNG('सर्व गुलाब फुले आहेत.', "All roses are flowers."), LNG('सर्व फुले सुंदर आहेत.', "All flowers are beautiful.")], [LNG('सर्व गुलाब सुंदर आहेत.', "All roses are beautiful."), LNG('काही सुंदर गोष्टी गुलाब आहेत.', "Some beautiful things are roses.")], [true, true]],
    [[LNG('कोणतीही मांजर कुत्रा नाही.', "No cat is a dog."), LNG('सर्व कुत्रे प्राणी आहेत.', "All dogs are animals.")], [LNG('काही प्राणी मांजर नाहीत.', "Some animals are not cats."), LNG('सर्व प्राणी कुत्रे आहेत.', "All animals are dogs.")], [true, false]],
    [[LNG('फळझाडांसाठी जैविक खते वापरतात.', "Organic manure is used for fruit trees."), LNG('जैविक खतांमुळे उत्पादन वाढते.', "Organic manure increases the yield.")], [LNG('जैविक खतांमुळे फळधारणा जास्त होते.', "Organic manure gives more fruits."), LNG('जैविक खतांशिवाय झाडांना फळे येत नाहीत.', "Trees do not bear fruit without organic manure.")], [true, false]],
    [[LNG('सर्व शिक्षक वाचक आहेत.', "All teachers are readers."), LNG('काही वाचक लेखक आहेत.', "Some readers are writers.")], [LNG('काही शिक्षक लेखक आहेत.', "Some teachers are writers."), LNG('काही वाचक शिक्षक आहेत.', "Some readers are teachers.")], [false, true]],
  ];
  def('r7syllog', 'विधाने व अनुमाने', (R, Lv) => {
    const [st, inf, tv] = R.pick(SYL());
    const ans = tv[0] && tv[1] ? LNG('A व B दोन्ही अचूक', "Both A and B are true") : tv[0] ? LNG('फक्त A अचूक', "Only A is true") : tv[1] ? LNG('फक्त B अचूक', "Only B is true") : LNG('A व B दोन्ही चूक', "Both A and B are false");
    return mk(R, { q: LNG(`विधाने: (1) ${st[0]} (2) ${st[1]}\nअनुमाने: (A) ${inf[0]} (B) ${inf[1]}\nयोग्य पर्याय निवडा.`, `Statements: (1) ${st[0]} (2) ${st[1]}\nInferences: (A) ${inf[0]} (B) ${inf[1]}\nChoose the correct option.`), a: ans, w: [LNG('A व B दोन्ही अचूक', "Both A and B are true"), LNG('फक्त A अचूक', "Only A is true"), LNG('फक्त B अचूक', "Only B is true"), LNG('A व B दोन्ही चूक', "Both A and B are false")],
      steps: [LNG(`A: ${tv[0] ? 'विधानांवरून निश्चित निघते' : 'निश्चित निघत नाही'}`, `A: ${tv[0] ? 'definitely follows from the statements' : 'does not definitely follow'}`), LNG(`B: ${tv[1] ? 'विधानांवरून निश्चित निघते' : 'निश्चित निघत नाही'}`, `B: ${tv[1] ? 'definitely follows from the statements' : 'does not definitely follow'}`)] });
  });

  def('r7triNum', 'अक्षरांना त्रिकोणी संख्या देणे', (R, Lv) => {
    const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', tri = n => (n * (n + 1)) / 2, fromRight = R.r() < 0.5;
    const i = R.ri(0, 25), j = R.ri(0, 25); if (i === j) return null;
    const val = k => tri(fromRight ? 26 - k : k + 1), v = val(i) - val(j);
    return mk(R, { q: LNG(`अक्षरमालेतील अक्षरांना ${fromRight ? 'उजवीकडून' : 'डावीकडून'} अनुक्रमे त्रिकोणी संख्या (1, 3, 6, 10, …) दिल्यास ${AB[i]} − ${AB[j]} = किती?`, `If the letters of the alphabet are given triangular numbers (1, 3, 6, 10, …) in order from the ${fromRight ? 'right' : 'left'}, then ${AB[i]} − ${AB[j]} = ?`), a: v, w: [-v, v + (fromRight ? 26 - i : i + 1), (fromRight ? 26 - i : i + 1) - (fromRight ? 26 - j : j + 1), v + 3],
      steps: [`${AB[i]} = ${val(i)}, ${AB[j]} = ${val(j)}`, LNG(`फरक = ${v}`, `Difference = ${v}`)] });
  });

  /* ═════════════ आकृतीचे प्रश्न (papers मध्ये आकृती असते) ═════════════ */
  const ring = (n, cx, cy, r, rot = -Math.PI / 2) => Array.from({ length: n }, (_, i) => { const a = rot + (2 * Math.PI * i) / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  const figPoly = n => svg(200, 170, pg(ring(n, 100, 85, 72), 'fill="#fff7ef" ' + INK));
  // उकल: आगगाडी + बोगदा = एकूण अंतर
  const sfTrain = (L, B) => {
    const k = 260 / (L + B), a = 20, b = a + B * k, c = b + L * k;
    return svg(300, 110, LNG(`<rect x="${a}" y="30" width="${r2(B * k)}" height="26" fill="#e5e7eb" stroke="#555"/>${tx(a + (B * k) / 2, 48, `बोगदा ${B} मी`)}<rect x="${r2(b)}" y="34" width="${r2(L * k)}" height="18" rx="5" fill="#fde68a" stroke="#b45309"/>${tx(b + (L * k) / 2, 48, `गाडी ${L} मी`)}${ln(a, 76, c, 76, 'stroke="#b45309" stroke-width="2"')}${ln(a, 70, a, 82)}${ln(c, 70, c, 82)}${tx((a + c) / 2, 98, `एकूण अंतर = ${B} + ${L} = ${B + L} मी`, HL)}`, `<rect x="${a}" y="30" width="${r2(B * k)}" height="26" fill="#e5e7eb" stroke="#555"/>${tx(a + (B * k) / 2, 48, `tunnel ${B} m`)}<rect x="${r2(b)}" y="34" width="${r2(L * k)}" height="18" rx="5" fill="#fde68a" stroke="#b45309"/>${tx(b + (L * k) / 2, 48, `train ${L} m`)}${ln(a, 76, c, 76, 'stroke="#b45309" stroke-width="2"')}${ln(a, 70, a, 82)}${ln(c, 70, c, 82)}${tx((a + c) / 2, 98, `total distance = ${B} + ${L} = ${B + L} m`, HL)}`));
  };
  // उकल: घनाचे एक पृष्ठ — कोपरा (3 रंग), कडा (2), मधला (1)
  const sfCube = n => {
    const c = 150 / n, col = (i, j) => { const e = i === 0 || i === n - 1, f = j === 0 || j === n - 1; return e && f ? '#ef4444' : e || f ? '#f59e0b' : '#fde68a'; };
    let b = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) b += `<rect x="${r2(20 + j * c)}" y="${r2(15 + i * c)}" width="${r2(c)}" height="${r2(c)}" fill="${col(i, j)}" stroke="#222"/>`;
    return svg(410, 185, b + LNG(`<rect x="190" y="30" width="14" height="14" fill="#ef4444"/>${tx(210, 42, 'कोपरा: 3 रंग (8)', 'text-anchor="start"')}<rect x="190" y="62" width="14" height="14" fill="#f59e0b"/>${tx(210, 74, `कडा: 2 रंग (12×${n - 2})`, 'text-anchor="start"')}<rect x="190" y="94" width="14" height="14" fill="#fde68a"/>${tx(210, 106, `मधला: 1 रंग (6×${(n - 2) ** 2})`, 'text-anchor="start"')}${tx(190, 140, `आतले: रंग नाही (${(n - 2) ** 3})`, 'text-anchor="start"')}`, `<rect x="190" y="30" width="14" height="14" fill="#ef4444"/>${tx(210, 42, 'corner: 3 colours (8)', 'text-anchor="start"')}<rect x="190" y="62" width="14" height="14" fill="#f59e0b"/>${tx(210, 74, `edge: 2 colours (12×${n - 2})`, 'text-anchor="start"')}<rect x="190" y="94" width="14" height="14" fill="#fde68a"/>${tx(210, 106, `middle: 1 colour (6×${(n - 2) ** 2})`, 'text-anchor="start"')}${tx(190, 140, `inside: no colour (${(n - 2) ** 3})`, 'text-anchor="start"')}`));
  };

  def('m7parallel', 'आकृती: समांतर रेषा व छेदिका', (R, Lv) => {
    const k = R.pick([[3, 20, 1, 20], [3, 20, 1, 40], [2, 30, 1, 60], [4, 10, 1, 25], [3, 10, 2, 20], [5, 20, 1, 20]]);
    const x = (180 + k[1] - k[3]) / (k[0] + k[2]); if (!Number.isInteger(x)) return null;
    const A1 = k[0] * x - k[1], A2 = k[2] * x + k[3]; if (A1 <= 0 || A2 <= 0 || A1 === A2) return null;
    const e1 = `(${k[0]}x − ${k[1]})°`, e2 = `(${k[2] === 1 ? '' : k[2]}x + ${k[3]})°`;
    // where "a" sits at the lower crossing: same side as e2 above m (corresponding), below-left (vertically opposite of that), …
    const P = { ra: [152, 127, A2, LNG(`∠a हा ${e2} चा संगत कोन`, `∠a is the corresponding angle of ${e2}`)], lb: [86, 152, A2, LNG(`∠a हा ${e2} च्या संगत कोनाचा विरुद्ध कोन`, `∠a is vertically opposite to the corresponding angle of ${e2}`)], la: [76, 127, A1, LNG(`∠a हा ${e1} चा संगत कोन`, `∠a is the corresponding angle of ${e1}`)], rb: [140, 152, A1, LNG(`∠a हा ${e1} च्या संगत कोनाचा विरुद्ध कोन`, `∠a is vertically opposite to the corresponding angle of ${e1}`)] };
    const where = R.pick(Lv === 1 ? ['ra', 'la'] : ['ra', 'la', 'lb', 'rb']), [ax, ay, ans, why] = P[where];
    const base = vals => svg(300, 190, ln(20, 55, 280, 55) + ln(20, 135, 280, 135) + ln(200, 15, 80, 175) + tx(290, 59, 'l', 'font-style="italic"') + tx(290, 139, 'm', 'font-style="italic"') + tx(206, 14, 'p', 'font-style="italic"') + vals);
    const fig = base(tx(120, 47, e1) + tx(222, 47, e2) + tx(ax, ay, 'a = ?', HL));
    const sfig = base(tx(120, 47, `${A1}°`, HL) + tx(222, 47, `${A2}°`, HL) + tx(ax, ay, `a = ${ans}°`, HL));
    return mk(R, { fig, sfig, q: LNG(`आकृतीत रेषा l ∥ रेषा m आणि रेषा p ही छेदिका आहे. तर ∠a = किती?`, "In the figure, line l ∥ line m and line p is a transversal. Then ∠a = ?"), a: deg(ans), w: [deg(ans === A1 ? A2 : A1), deg(x), deg(Math.abs(90 - ans) || 45), deg(ans + 10)],
      steps: [LNG(`${e1} + ${e2} = 180° (रेषीय जोडी)`, `${e1} + ${e2} = 180° (linear pair)`), `${k[0] + k[2]}x + ${k[3] - k[1]} = 180 → x = ${x}`, LNG(`म्हणून कोन ${A1}° व ${A2}°`, `So the angles are ${A1}° and ${A2}°`), `${why} → a = ${ans}°`] });
  });

  def('m7cyclic', 'चक्रीय चौकोन व वर्तुळकंस', (R, Lv) => {
    const t = vt(R, Lv, [2, 1, 3]);
    if (t === 1) {
      const [a, b, c, d] = R.pick([[3, 10, 4, 30], [2, 10, 3, 15], [5, 10, 4, 8], [2, 20, 3, 10], [4, 5, 5, 4]]), x = (180 - b - d) / (a + c);
      if (!Number.isInteger(x)) return null; const A1 = a * x + b, A2 = c * x + d;
      return mk(R, { q: LNG(`एका चक्रीय चौकोनाच्या संमुख कोनांची मापे (${a}x + ${b})° व (${c}x + ${d})° आहेत. तर ती अनुक्रमे किती?`, `The opposite angles of a cyclic quadrilateral are (${a}x + ${b})° and (${c}x + ${d})°. What are they respectively?`), a: `${A1}°, ${A2}°`, w: [`${A2}°, ${A1}°`, `${A1 + 5}°, ${A2 - 5}°`, `${x}°, ${180 - x}°`, `90°, 90°`],
        steps: [LNG('चक्रीय चौकोनाचे संमुख कोन पूरक असतात', "Opposite angles of a cyclic quadrilateral are supplementary"), `(${a}x + ${b}) + (${c}x + ${d}) = 180 → x = ${x}`, LNG(`कोन ${A1}° व ${A2}°`, `Angles ${A1}° and ${A2}°`)] });
    }
    if (t === 2) {
      const e = R.ri(70, 120), P = d => [110 + 70 * Math.cos((d * Math.PI) / 180), 100 - 70 * Math.sin((d * Math.PI) / 180)];
      const A = P(115), B = P(25), C = P(290), D = P(200), E = [C[0] + (C[0] - B[0]) * 0.5, C[1] + (C[1] - B[1]) * 0.5];
      const fig = svg(230, 228, `<circle cx="110" cy="100" r="70" fill="none" ${INK}/>${pg([A, B, C, D], 'fill="none" ' + INK)}${ln(C[0], C[1], E[0], E[1])}${dot(E[0], E[1])}` +
        [[A, 'A', 0, -8], [B, 'B', 12, 0], [C, 'C', 12, 6], [D, 'D', -12, 0], [E, 'E', 12, 4]].map(([p, n, dx, dy]) => tx(p[0] + dx, p[1] + dy, n, 'font-weight="700"')).join('') + tx(C[0] - 30, C[1] + 18, `${e}°`, HL));
      return mk(R, { fig, q: LNG(`आकृतीत □ABCD चक्रीय चौकोन आहे. किरण BC वर B − C − E असा बिंदू E आहे. m∠DCE = ${e}° तर m∠DAB = किती?`, `In the figure, □ABCD is a cyclic quadrilateral. Point E is on ray BC such that B − C − E. If m∠DCE = ${e}°, then m∠DAB = ?`), a: deg(e), w: [deg(180 - e), deg(2 * e > 180 ? 360 - 2 * e : 2 * e), deg(e + 10), deg(90)],
        steps: [LNG('चक्रीय चौकोनाचा बाह्यकोन = संमुख आंतरकोन', "Exterior angle of a cyclic quadrilateral = opposite interior angle"), `m∠DAB = m∠DCE = ${e}°`] });
    }
    const k = R.pick([30, 60, 90, 120]), minor = (360 - k) / 3, major = 2 * minor + k; if (!Number.isInteger(minor)) return null;
    return mk(R, { q: LNG(`एका वर्तुळात विशाल कंसाचे माप हे संबंधित लघुकंसाच्या दुपटीपेक्षा ${k}° ने जास्त आहे. तर विशाल कंसाचे माप किती?`, `In a circle, the measure of a major arc is ${k}° more than twice its minor arc. What is the measure of the major arc?`), a: deg(major), w: [deg(minor), deg(major - k), deg(360 - minor + k), deg(major + 20)],
      steps: [LNG(`लघुकंस x, विशाल कंस 2x + ${k}`, `Minor arc x, major arc 2x + ${k}`), `x + 2x + ${k} = 360 → x = ${minor}`, LNG(`विशाल कंस = ${major}°`, `Major arc = ${major}°`)] });
  });

  def('m7triAngle', 'आकृती: त्रिकोणाचे कोनदुभाजक व बाह्यकोन', (R, Lv) => {
    if (vt(R, Lv, [2, 1]) === 1) {
      const A = R.pick([40, 50, 60, 70, 80, 100]), O = 90 + A / 2;
      const P = [120, 20], Q = [25, 170], Rr = [235, 170], d = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1]);
      const a = d(Q, Rr), b = d(P, Rr), c = d(P, Q), I = [(a * P[0] + b * Q[0] + c * Rr[0]) / (a + b + c), (a * P[1] + b * Q[1] + c * Rr[1]) / (a + b + c)];
      const ext = (S, k) => [S[0] + (I[0] - S[0]) * k, S[1] + (I[1] - S[1]) * k];
      const fig = svg(260, 195, pg([P, Q, Rr], 'fill="#fff7ef" ' + INK) + ln(...Q, ...ext(Q, 1.35), 'stroke="#222" stroke-width="1.5"') + ln(...Rr, ...ext(Rr, 1.35), 'stroke="#222" stroke-width="1.5"') + dot(...I) +
        tx(P[0], P[1] - 6, 'P', 'font-weight="700"') + tx(Q[0] - 10, Q[1] + 6, 'Q', 'font-weight="700"') + tx(Rr[0] + 10, Rr[1] + 6, 'R', 'font-weight="700"') + tx(I[0], I[1] - 10, 'O', 'font-weight="700"') + tx(I[0], I[1] + 22, `${O}°`, HL) +
        tx(Q[0] + 40, Q[1] - 4, 'x', 'font-style="italic" font-size="12"') + tx(Q[0] + 36, Q[1] - 18, 'x', 'font-style="italic" font-size="12"') + tx(Rr[0] - 42, Rr[1] - 4, 'y', 'font-style="italic" font-size="12"') + tx(Rr[0] - 38, Rr[1] - 18, 'y', 'font-style="italic" font-size="12"'));
      return mk(R, { fig, q: LNG(`आकृतीत △PQR मध्ये ∠Q व ∠R चे दुभाजक O बिंदूत छेदतात व m∠QOR = ${O}° आहे. तर m∠P = किती?`, `In the figure, the bisectors of ∠Q and ∠R of △PQR meet at point O and m∠QOR = ${O}°. Then m∠P = ?`), a: deg(A), w: [deg(180 - O), deg(2 * (180 - O)), deg(O - 90), deg(A + 10)],
        steps: [LNG('△QOR मध्ये x + y + ∠O = 180°, आणि 2x + 2y + ∠P = 180°', "In △QOR, x + y + ∠O = 180°, and 2x + 2y + ∠P = 180°"), LNG('म्हणून ∠QOR = 90° + ∠P/2', "So ∠QOR = 90° + ∠P/2"), `${O} = 90 + ∠P/2 → ∠P = ${A}°`] });
    }
    const q = R.ri(100, 140), r = R.ri(105, 150), P = q + r - 180; if (P >= 120 || P < 25) return null;
    const fig = svg(300, 195, ln(10, 170, 290, 170) + pg([[150, 30], [80, 170], [225, 170]], 'fill="#fff7ef" ' + INK) + tx(150, 22, 'P', 'font-weight="700"') + tx(80, 188, 'Q', 'font-weight="700"') + tx(225, 188, 'R', 'font-weight="700"') + tx(14, 188, 'A', 'font-weight="700"') + tx(286, 188, 'B', 'font-weight="700"') + tx(58, 158, `${q}°`, HL) + tx(250, 158, `${r}°`, HL));
    return mk(R, { fig, q: LNG(`आकृतीत △PQR ची बाजू QR दोन्ही बाजूंनी वाढवली आहे. m∠AQP = ${q}° व m∠BRP = ${r}° आहे. तर m∠QPR = किती?`, `In the figure, side QR of △PQR is extended both ways. m∠AQP = ${q}° and m∠BRP = ${r}°. Then m∠QPR = ?`), a: deg(P), w: [deg(360 - q - r), deg(180 - P), deg(P + 20), deg(Math.abs(q - r) || 40)],
      steps: [`∠PQR = 180 − ${q} = ${180 - q}°, ∠PRQ = 180 − ${r} = ${180 - r}°`, `∠P = 180 − ${180 - q} − ${180 - r} = ${P}°`] });
  });

  def('m7squareCircle', 'आकृती: वर्तुळ व चौरस (रेखांकित भाग)', (R, Lv) => {
    if (vt(R, Lv, [1, 2]) === 2) {
      const r = 7 * R.ri(1, 2), A = (22 / 7) * r * r - 2 * r * r, h = 70 / Math.SQRT2;
      const fig = svg(180, 180, `<circle cx="90" cy="90" r="70" ${GRAY} ${INK}/><rect x="${r2(90 - h)}" y="${r2(90 - h)}" width="${r2(2 * h)}" height="${r2(2 * h)}" fill="#fff" ${INK}/>${dot(90, 90)}${tx(100, 86, 'O', 'font-weight="700"')}`);
      return mk(R, { fig, q: LNG(`आकृतीत चौरसाचे चारही शिरोबिंदू वर्तुळावर आहेत. वर्तुळाचे केंद्र O व त्रिज्या ${r} सेमी आहे. तर रेखांकित भागाचे क्षेत्रफळ किती?`, `In the figure, all four vertices of a square lie on a circle with centre O and radius ${r} cm. What is the area of the shaded part?`), a: sq(r2(A)), w: [sq(r2(A + 2)), sq(r2(A - 1)), sq(2 * r * r), sq(r2((22 / 7) * r * r))],
        steps: [LNG(`वर्तुळ = 22/7 × ${r}² = ${r2((22 / 7) * r * r)}`, `Circle = 22/7 × ${r}² = ${r2((22 / 7) * r * r)}`), LNG(`चौरसाचा कर्ण = व्यास = ${2 * r} → क्षेत्रफळ = ${2 * r}²/2 = ${2 * r * r}`, `Diagonal of the square = diameter = ${2 * r} → area = ${2 * r}²/2 = ${2 * r * r}`), LNG(`रेखांकित = ${r2((22 / 7) * r * r)} − ${2 * r * r} = ${r2(A)} चौसेमी`, `Shaded = ${r2((22 / 7) * r * r)} − ${2 * r * r} = ${r2(A)} sq.cm.`)] });
    }
    const r = 3.5 * R.ri(1, 2), A = (2 * r) ** 2 - (22 / 7) * r * r;
    const fig = svg(200, 200, `<rect x="60" y="60" width="80" height="80" ${GRAY}/>` + [[60, 60], [140, 60], [60, 140], [140, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="40" fill="#fff" ${INK}/>${dot(x, y)}`).join(''));
    return mk(R, { fig, q: LNG(`आकृतीतील प्रत्येक वर्तुळाची त्रिज्या ${r} सेमी आहे. तर रेखांकित भागाचे क्षेत्रफळ किती?`, `The radius of each circle in the figure is ${r} cm. What is the area of the shaded part?`), a: sq(r2(A)), w: [sq(r2((22 / 7) * r * r)), sq(r2(A + 8)), sq(r2(4 * r * r)), sq(r2(A * 2))],
      steps: [LNG(`केंद्रे जोडून चौरस: बाजू ${2 * r}, क्षेत्रफळ ${(2 * r) ** 2}`, `Joining the centres gives a square: side ${2 * r}, area ${(2 * r) ** 2}`), LNG(`चौरसातील चार पाव वर्तुळे = एक वर्तुळ = ${r2((22 / 7) * r * r)}`, `Four quarter circles in the square = one circle = ${r2((22 / 7) * r * r)}`), LNG(`रेखांकित = ${r2(A)} चौसेमी`, `Shaded = ${r2(A)} sq.cm.`)] });
  });

  def('m7sqArea', 'चौरस, आयत: क्षेत्रफळ व परिमिती', (R, Lv) => {
    const t = vt(R, Lv, [1, 3, 2, 4]);
    if (t === 1) { const s_ = R.ri(12, 40); return mk(R, { q: LNG(`एका चौरसाचे क्षेत्रफळ ${s_ * s_} चौसेमी आहे. तर त्याची परिमिती किती?`, `The area of a square is ${s_ * s_} sq.cm. What is its perimeter?`), a: 4 * s_ + LNG(' सेमी', " cm"), w: [s_ + LNG(' सेमी', " cm"), 2 * s_ + LNG(' सेमी', " cm"), 4 * s_ + 4 + LNG(' सेमी', " cm"), 4 * s_ - 8 + LNG(' सेमी', " cm")], steps: [LNG(`बाजू = √${s_ * s_} = ${s_}`, `Side = √${s_ * s_} = ${s_}`), LNG(`परिमिती = 4 × ${s_} = ${4 * s_} सेमी`, `Perimeter = 4 × ${s_} = ${4 * s_} cm`)] }); }
    if (t === 2) { const l = R.ri(15, 40), b = R.ri(10, l - 2), s_ = (l + b) / 2; if (!Number.isInteger(s_)) return null; return mk(R, { q: LNG(`एका आयताची लांबी ${l} सेमी व रुंदी ${b} सेमी आहे. त्याच परिमितीच्या चौरसाचे क्षेत्रफळ किती?`, `The length of a rectangle is ${l} cm and its breadth is ${b} cm. What is the area of the square with the same perimeter?`), a: sq(s_ * s_), w: [sq(l * b), sq((s_ + 1) ** 2), sq((s_ - 1) ** 2), sq(4 * s_)], steps: [LNG(`परिमिती = 2(${l} + ${b}) = ${2 * (l + b)}`, `Perimeter = 2(${l} + ${b}) = ${2 * (l + b)}`), LNG(`चौरसाची बाजू = ${s_}`, `Side of the square = ${s_}`), LNG(`क्षेत्रफळ = ${s_ * s_} चौसेमी`, `Area = ${s_ * s_} sq.cm.`)] }); }
    if (t === 3) {
      const s_ = R.pick([20, 28, 30, 40, 14]), area = s_ * s_;
      const fig = svg(200, 190, `<rect x="30" y="20" width="140" height="140" fill="#fff" ${INK}/>${pg([[100, 20], [170, 90], [100, 160], [30, 90]], 'fill="#fff7ef" ' + INK)}` + [[30, 14, 'P'], [170, 14, 'Q'], [176, 176, 'R'], [24, 176, 'S'], [100, 14, 'A'], [184, 94, 'B'], [100, 178, 'C'], [16, 94, 'D']].map(([x, y, n]) => tx(x, y, n, 'font-weight="700"')).join(''));
      return mk(R, { fig, q: LNG(`आकृतीत चौरस PQRS चे क्षेत्रफळ ${area} चौसेमी आहे. त्याच्या बाजूंचे मध्यबिंदू A, B, C, D जोडून तयार झालेल्या चौरस ABCD चे क्षेत्रफळ किती?`, `In the figure, the area of square PQRS is ${area} sq.cm. What is the area of square ABCD formed by joining the midpoints A, B, C, D of its sides?`), a: sq(area / 2), w: [sq(area), sq(area / 4), sq((area * 2) / 3), sq(area / 2 + s_)], steps: [LNG('चौरस PQRS चे कर्ण जोडल्यास 8 एकरूप त्रिकोण होतात; ABCD मध्ये त्यांपैकी 4 येतात', "Joining the diagonals of PQRS gives 8 congruent triangles; 4 of them are in ABCD"), LNG(`म्हणून ABCD = ${area}/2 = ${area / 2} चौसेमी`, `So ABCD = ${area}/2 = ${area / 2} sq.cm.`)] });
    }
    const d = R.pick([10, 12, 14, 16, 20]);
    const fig = svg(170, 160, LNG(`<rect x="25" y="15" width="120" height="120" fill="#fff" ${INK}/>${ln(25, 135, 145, 15)}${tx(80, 70, `${d} सेमी`, 'transform="rotate(-45 80 70)" ' + HL)}`, `<rect x="25" y="15" width="120" height="120" fill="#fff" ${INK}/>${ln(25, 135, 145, 15)}${tx(80, 70, `${d} cm`, 'transform="rotate(-45 80 70)" ' + HL)}`));
    return mk(R, { fig, q: LNG(`आकृतीतील चौरसाचा कर्ण ${d} सेमी आहे. तर त्याच्या प्रत्येक बाजूची लांबी किती?`, `The diagonal of the square in the figure is ${d} cm. What is the length of each side?`), a: LNG(`${d / 2}√2 सेमी`, `${d / 2}√2 cm`), w: [LNG(`${d / 2} सेमी`, `${d / 2} cm`), LNG(`${d}√2 सेमी`, `${d}√2 cm`), LNG(`${d / 2}/√2 सेमी`, `${d / 2}/√2 cm`)], steps: [LNG('कर्ण = बाजू × √2', "Diagonal = side × √2"), LNG(`बाजू = ${d}/√2 = ${d / 2}√2 सेमी`, `Side = ${d}/√2 = ${d / 2}√2 cm`)] });
  });

  def('m7eqTri', 'समभुज त्रिकोण, समभुज चौकोन', (R, Lv) => {
    if (vt(R, Lv, [1, 2]) === 1) {
      const a = R.pick([10, 12, 14, 16, 20]), Ar = (a * a) / 4;
      if (R.r() < 0.5) return mk(R, { q: LNG(`एका समभुज त्रिकोणाची बाजू ${a} सेमी आहे. तर त्याचे क्षेत्रफळ किती?`, `The side of an equilateral triangle is ${a} cm. What is its area?`), a: LNG(`${Ar}√3 चौसेमी`, `${Ar}√3 sq.cm.`), w: [LNG(`${a * a} चौसेमी`, `${a * a} sq.cm.`), LNG(`${Ar * 2}√3 चौसेमी`, `${Ar * 2}√3 sq.cm.`), LNG(`${a}√3 चौसेमी`, `${a}√3 sq.cm.`), LNG(`${Ar / 2}√3 चौसेमी`, `${Ar / 2}√3 sq.cm.`)], steps: [LNG('क्षेत्रफळ = (√3/4) × a²', "Area = (√3/4) × a²"), `= (√3/4) × ${a * a} = ${Ar}√3`] });
      return mk(R, { q: LNG(`एका समभुज त्रिकोणाचे क्षेत्रफळ ${Ar}√3 चौसेमी आहे. तर त्याची परिमिती किती?`, `The area of an equilateral triangle is ${Ar}√3 sq.cm. What is its perimeter?`), a: 3 * a + LNG(' सेमी', " cm"), w: [a + LNG(' सेमी', " cm"), 4 * a + LNG(' सेमी', " cm"), 2 * a + LNG(' सेमी', " cm"), 3 * a + 6 + LNG(' सेमी', " cm")], steps: [`(√3/4)a² = ${Ar}√3 → a² = ${a * a} → a = ${a}`, LNG(`परिमिती = 3 × ${a} = ${3 * a} सेमी`, `Perimeter = 3 × ${a} = ${3 * a} cm`)] });
    }
    const [h1, h2, s_] = R.pick([[6, 8, 10], [8, 15, 17], [5, 12, 13], [9, 12, 15], [12, 16, 20]]), d1 = 2 * h1, d2 = 2 * h2;
    const k = 80 / Math.max(h1, h2), P = [120 - h2 * k, 95], Rr = [120 + h2 * k, 95], Q = [120, 95 - h1 * k], S = [120, 95 + h1 * k];
    const fig = svg(240, 195, pg([P, [Q[0], Q[1]], Rr, S], 'fill="#fff7ef" ' + INK) + ln(...P, ...Rr, 'stroke="#222" stroke-width="1.5"') + ln(...Q, ...S, 'stroke="#222" stroke-width="1.5"') + tx(P[0] - 10, P[1] + 5, 'P', 'font-weight="700"') + tx(Q[0], Q[1] - 6, 'Q', 'font-weight="700"') + tx(Rr[0] + 10, Rr[1] + 5, 'R', 'font-weight="700"') + tx(S[0], S[1] + 16, 'S', 'font-weight="700"') + tx(127, 90, 'O', 'font-size="12"'));
    return mk(R, { fig, q: LNG(`आकृतीत □PQRS हा समभुज चौकोन आहे. त्याचे कर्ण PR = ${d2} सेमी व QS = ${d1} सेमी आहेत. तर त्याची परिमिती किती?`, `In the figure, □PQRS is a rhombus. Its diagonals PR = ${d2} cm and QS = ${d1} cm. What is its perimeter?`), a: 4 * s_ + LNG(' सेमी', " cm"), w: [d1 + d2 + LNG(' सेमी', " cm"), 2 * s_ + LNG(' सेमी', " cm"), (4 * s_ + 8) + LNG(' सेमी', " cm"), (d1 * d2) / 2 + LNG(' सेमी', " cm")],
      steps: [LNG('समभुज चौकोनाचे कर्ण परस्परांना काटकोनात दुभागतात', "The diagonals of a rhombus bisect each other at right angles"), LNG(`OP = ${h2}, OQ = ${h1} → बाजू = √(${h2}² + ${h1}²) = ${s_}`, `OP = ${h2}, OQ = ${h1} → side = √(${h2}² + ${h1}²) = ${s_}`), LNG(`परिमिती = 4 × ${s_} = ${4 * s_} सेमी`, `Perimeter = 4 × ${s_} = ${4 * s_} cm`)] });
  });

  def('m7road', 'आकृती: आयताकृती बागेभोवती रस्ता', (R, Lv) => {
    const l = R.pick([40, 50, 60, 80]), b = R.pick([20, 30, 40]), w = R.pick([1.5, 2, 2.5, 3, 3.5]), out = vt(R, Lv, [1, 2]) === 1;
    const A = out ? (l + 2 * w) * (b + 2 * w) - l * b : l * b - (l - 2 * w) * (b - 2 * w);
    const draw = labels => svg(300, 200, LNG(`<rect x="30" y="20" width="240" height="150" ${GRAY} stroke="#222"/><rect x="${out ? 52 : 52}" y="42" width="196" height="106" fill="#e8f5e9" stroke="#222"/>${tx(150, 100, out ? 'बाग' : 'बाग (मधला भाग)')}`, `<rect x="30" y="20" width="240" height="150" ${GRAY} stroke="#222"/><rect x="${out ? 52 : 52}" y="42" width="196" height="106" fill="#e8f5e9" stroke="#222"/>${tx(150, 100, out ? 'garden' : 'garden (middle part)')}`) + labels);
    const fig = draw(out ? tx(150, 60, LNG(`${l} मी`, `${l} m`)) + tx(234, 100, LNG(`${b} मी`, `${b} m`)) + tx(150, 16, LNG(`रस्ता ${w} मी`, `road ${w} m`), HL) : tx(150, 16, LNG(`${l} मी`, `${l} m`)) + tx(285, 100, LNG(`${b} मी`, `${b} m`)) + tx(150, 34, LNG(`रस्ता ${w} मी`, `road ${w} m`), HL));
    const sfig = draw(out ? tx(150, 16, LNG(`बाहेरचा आयत ${l + 2 * w} × ${b + 2 * w}`, `outer rectangle ${l + 2 * w} × ${b + 2 * w}`), HL) + tx(150, 60, LNG(`बाग ${l} × ${b}`, `garden ${l} × ${b}`)) : tx(150, 16, LNG(`मोठा आयत ${l} × ${b}`, `big rectangle ${l} × ${b}`)) + tx(150, 60, LNG(`बाग ${l - 2 * w} × ${b - 2 * w}`, `garden ${l - 2 * w} × ${b - 2 * w}`), HL));
    return mk(R, { fig, sfig, q: LNG(`आकृतीत ${l} मी लांब व ${b} मी रुंद आयताकृती ${out ? 'बागेच्या बाहेरील बाजूने' : 'जागेच्या आतील बाजूने (बागेभोवती)'} ${w} मी रुंदीचा रस्ता (रेखांकित भाग) आहे. तर रस्त्याचे क्षेत्रफळ किती?`, `In the figure, a road ${w} m wide (shaded) runs ${out ? 'along the outer side of' : 'along the inner side of'} a rectangular ${out ? 'garden' : 'plot'} ${l} m long and ${b} m wide. What is the area of the road?`),
      a: r2(A) + LNG(' चौ.मी.', " sq.m."), w: [r2(out ? l * b - (l - 2 * w) * (b - 2 * w) : (l + 2 * w) * (b + 2 * w) - l * b) + LNG(' चौ.मी.', " sq.m."), r2(2 * w * (l + b)) + LNG(' चौ.मी.', " sq.m."), r2(A + 100) + LNG(' चौ.मी.', " sq.m."), r2(w * (l + b)) + LNG(' चौ.मी.', " sq.m.")],
      steps: out ? [LNG(`रस्त्यासह आयत = ${l + 2 * w} × ${b + 2 * w} = ${r2((l + 2 * w) * (b + 2 * w))}`, `Rectangle with the road = ${l + 2 * w} × ${b + 2 * w} = ${r2((l + 2 * w) * (b + 2 * w))}`), LNG(`रस्ता = ${r2((l + 2 * w) * (b + 2 * w))} − ${l * b} = ${r2(A)} चौ.मी.`, `Road = ${r2((l + 2 * w) * (b + 2 * w))} − ${l * b} = ${r2(A)} sq.m.`)] : [LNG(`आतील बाग = ${l - 2 * w} × ${b - 2 * w} = ${r2((l - 2 * w) * (b - 2 * w))}`, `Inner garden = ${l - 2 * w} × ${b - 2 * w} = ${r2((l - 2 * w) * (b - 2 * w))}`), LNG(`रस्ता = ${l * b} − ${r2((l - 2 * w) * (b - 2 * w))} = ${r2(A)} चौ.मी.`, `Road = ${l * b} − ${r2((l - 2 * w) * (b - 2 * w))} = ${r2(A)} sq.m.`)] });
  });

  def('m7perimCut', 'आकृती: आयतातून तुकडा कापल्यावर परिमिती', (R, Lv) => {
    const l = R.pick([20, 24, 30]), b = R.pick([10, 12, 15]), x = R.ri(2, 5), y = R.ri(2, 5), corner = vt(R, Lv, [1, 2]) === 1;
    const W = 220, H = 120, kx = W / l, ky = H / b, cx = x * kx, cy = y * ky, X0 = 70, Y0 = 25;
    const path = corner ? `M${X0},${Y0} H${X0 + W - cx} V${Y0 + cy} H${X0 + W} V${Y0 + H} H${X0} Z` : `M${X0},${Y0} H${X0 + W / 2 - cx / 2} V${Y0 + cy} H${X0 + W / 2 + cx / 2} V${Y0} H${X0 + W} V${Y0 + H} H${X0} Z`;
    const cut = corner ? `<rect x="${r2(X0 + W - cx)}" y="${Y0}" width="${r2(cx)}" height="${r2(cy)}" fill="none" stroke="#888" stroke-dasharray="4 3"/>` : `<rect x="${r2(X0 + W / 2 - cx / 2)}" y="${Y0}" width="${r2(cx)}" height="${r2(cy)}" fill="none" stroke="#888" stroke-dasharray="4 3"/>`;
    const fig = svg(300, 175, LNG(`<path d="${path}" fill="#fff7ef" ${INK}/>${cut}${tx(X0 + W / 2, Y0 + H + 18, `${l} सेमी`)}${tx(X0 - 6, Y0 + H / 2, `${b} सेमी`, 'text-anchor="end"')}`, `<path d="${path}" fill="#fff7ef" ${INK}/>${cut}${tx(X0 + W / 2, Y0 + H + 18, `${l} cm`)}${tx(X0 - 6, Y0 + H / 2, `${b} cm`, 'text-anchor="end"')}`));
    return mk(R, { fig, q: LNG(`${l} सेमी × ${b} सेमी मापाच्या आयताकृती कागदाच्या ${corner ? 'एका कोपऱ्यातून' : 'वरच्या बाजूच्या मधून'} ${x} सेमी × ${y} सेमी मापाचा आयताकृती तुकडा आकृतीप्रमाणे कापला. तर उरलेल्या कागदाच्या परिमितीबाबत कोणते विधान अचूक आहे?`, `From a rectangular paper ${l} cm × ${b} cm, a rectangular piece ${x} cm × ${y} cm is cut ${corner ? 'from a corner' : 'from the middle of the top side'} as shown in the figure. Which statement about the perimeter of the remaining paper is true?`),
      a: corner ? LNG('परिमिती तेवढीच राहील.', "The perimeter will remain the same.") : LNG(`परिमिती ${2 * y} सेमीने वाढेल.`, `The perimeter will increase by ${2 * y} cm.`), w: corner ? [LNG('परिमिती वाढेल.', "The perimeter will increase."), LNG('परिमिती कमी होईल.', "The perimeter will decrease."), LNG('परिमिती दुप्पट होईल.', "The perimeter will be doubled.")] : [LNG('परिमिती तेवढीच राहील.', "The perimeter will remain the same."), LNG('परिमिती कमी होईल.', "The perimeter will decrease."), LNG('परिमिती दुप्पट होईल.', "The perimeter will be doubled.")],
      steps: corner ? [LNG('कोपऱ्यातून कापल्यावर आत गेलेल्या दोन कडा (ठिपक्यांच्या), कापून गेलेल्या दोन भागांएवढ्याच असतात', "When cut from a corner, the two (dotted) edges that go in are equal to the two parts cut away"), LNG('म्हणून परिमिती बदलत नाही', "So the perimeter does not change")] : [LNG(`वरची कड तेवढीच राहते, पण ${y} सेमीच्या दोन नवीन कडा वाढतात`, `The top edge stays the same, but two new edges of ${y} cm are added`), LNG(`परिमिती ${2 * y} सेमीने वाढते`, `The perimeter increases by ${2 * y} cm`)] });
  });

  // joint bar graph like the paper's (scale on the Y axis, legend)
  function barGraph(cats, A, B, nA, nB, unit) {
    const X0 = 55, Y0 = 215, top = Math.max(...A, ...B), max = Math.ceil(top / 20) * 20, k = 170 / max, gw = 255 / cats.length;
    let g = ln(X0, Y0, 320, Y0) + ln(X0, Y0, X0, 30);
    for (let v = 0; v <= max; v += 10) g += ln(X0 - 4, Y0 - v * k, X0, Y0 - v * k, 'stroke="#222" stroke-width="1"') + (v % 20 === 0 ? tx(X0 - 8, Y0 - v * k + 4, v, 'text-anchor="end" font-size="11"') : '') + `<line x1="${X0}" y1="${r2(Y0 - v * k)}" x2="320" y2="${r2(Y0 - v * k)}" stroke="#e5e7eb" stroke-width="1"/>`;
    cats.forEach((c, i) => {
      const x = X0 + gw * i + gw / 2 - 26;
      g += `<rect x="${r2(x)}" y="${r2(Y0 - A[i] * k)}" width="24" height="${r2(A[i] * k)}" ${GRAY} stroke="#222"/><rect x="${r2(x + 24)}" y="${r2(Y0 - B[i] * k)}" width="24" height="${r2(B[i] * k)}" fill="#fff" stroke="#222"/>${tx(x + 24, Y0 + 16, c)}`;
    });
    g += LNG(`<rect x="215" y="10" width="12" height="12" ${GRAY} stroke="#222"/>${tx(232, 21, nA, 'text-anchor="start" font-size="12"')}<rect x="215" y="28" width="12" height="12" fill="#fff" stroke="#222"/>${tx(232, 39, nB, 'text-anchor="start" font-size="12"')}${tx(X0 + 6, 22, `प्रमाण: Y अक्षावर 1 सेमी = 10 ${unit}`, 'text-anchor="start" font-size="11"')}`, `<rect x="215" y="10" width="12" height="12" ${GRAY} stroke="#222"/>${tx(232, 21, nA, 'text-anchor="start" font-size="12"')}<rect x="215" y="28" width="12" height="12" fill="#fff" stroke="#222"/>${tx(232, 39, nB, 'text-anchor="start" font-size="12"')}${tx(X0 + 6, 22, `Scale: Y axis 1 cm = 10 ${unit}`, 'text-anchor="start" font-size="11"')}`);
    return svg(330, 240, g);
  }
  def('m7graph', 'आकृती: जोड स्तंभालेख', (R, Lv) => {
    const cls = [LNG('8वी', "8th"), LNG('9वी', "9th"), LNG('10वी', "10th")], a = cls.map(() => R.ri(10, 18) * 5), b = cls.map(() => R.ri(10, 18) * 5);
    const fig = barGraph(cls, a, b, LNG('फुलझाडे', "Flowering plants"), LNG('फळझाडे', "Fruit plants"), LNG('झाडे', "plants")), sa = a.reduce((x, y) => x + y), sb = b.reduce((x, y) => x + y), g = gcd(sa, sb);
    const head = LNG('जोड स्तंभालेखात एका शाळेतील 8वी, 9वी व 10वी च्या विद्यार्थ्यांनी बागेत लावलेली फुलझाडे व फळझाडे दाखवली आहेत. ', "The joint bar graph shows the flowering plants and fruit plants planted in the garden by the students of 8th, 9th and 10th standard of a school. ");
    const t = vt(R, Lv, [1, 2, 3]);
    if (t === 1) return mk(R, { fig, q: head + LNG('तर तिन्ही वर्गांनी एकूण किती फळझाडे लावली?', "How many fruit plants were planted by the three classes in all?"), a: sb, w: [sa, sb + 10, sb - 10, sa + sb], steps: [LNG(`फळझाडे (पांढरे स्तंभ) = ${b.join(' + ')} = ${sb}`, `Fruit plants (white bars) = ${b.join(' + ')} = ${sb}`)] });
    if (t === 2) { const i = R.ri(0, 2); return mk(R, { fig, q: head + LNG(`${cls[i]} च्या विद्यार्थ्यांनी लावलेल्या फुलझाडांची व फळझाडांची एकूण संख्या किती?`, `What is the total number of flowering plants and fruit plants planted by the students of ${cls[i]}?`), a: a[i] + b[i], w: [a[i], b[i], a[i] + b[i] + 10, Math.abs(a[i] - b[i])].filter(v => v > 0), steps: [LNG(`${cls[i]}: फुलझाडे ${a[i]} + फळझाडे ${b[i]} = ${a[i] + b[i]}`, `${cls[i]}: flowering ${a[i]} + fruit ${b[i]} = ${a[i] + b[i]}`)] }); }
    return mk(R, { fig, q: head + LNG('तर एकूण फुलझाडांचे एकूण फळझाडांशी गुणोत्तर किती?', "What is the ratio of the total flowering plants to the total fruit plants?"), a: `${sa / g} : ${sb / g}`, w: [`${sb / g} : ${sa / g}`, `${sa / g + 1} : ${sb / g}`, `${sa / g} : ${sb / g + 1}`, `1 : 1`],
      steps: [LNG(`फुलझाडे = ${a.join(' + ')} = ${sa}`, `Flowering plants = ${a.join(' + ')} = ${sa}`), LNG(`फळझाडे = ${b.join(' + ')} = ${sb}`, `Fruit plants = ${b.join(' + ')} = ${sb}`), LNG(`गुणोत्तर = ${sa}:${sb} = ${sa / g}:${sb / g}`, `Ratio = ${sa}:${sb} = ${sa / g}:${sb / g}`)] });
  });

  def('m7pie', 'आकृती: वृत्तालेख', (R, Lv) => {
    const p = [R.pick([10, 15, 20]), R.pick([20, 25, 30]), R.pick([10, 15, 20]), R.pick([5, 10])], rest = 100 - p.reduce((a, b) => a + b); if (rest <= 5) return null;
    const n = rest * R.ri(4, 14), N = (n * 100) / rest; if (!Number.isInteger(N)) return null;
    const names = [LNG('लिंबू', "lemon"), LNG('आंबा', "mango"), LNG('चिक्कू', "chikoo"), LNG('संत्री', "orange"), LNG('नारळ', "coconut")], vals = p.concat([rest]), cx = 105, cy = 105, rr = 90;
    let a0 = -Math.PI / 2, body = '';
    vals.forEach((v, i) => {
      const a1 = a0 + (2 * Math.PI * v) / 100, big = v > 50 ? 1 : 0, P1 = [cx + rr * Math.cos(a0), cy + rr * Math.sin(a0)], P2 = [cx + rr * Math.cos(a1), cy + rr * Math.sin(a1)], m = (a0 + a1) / 2;
      body += `<path d="M${cx},${cy} L${r2(P1[0])},${r2(P1[1])} A${rr},${rr} 0 ${big} 1 ${r2(P2[0])},${r2(P2[1])} Z" fill="${i === 4 ? '#fde68a' : '#fff'}" ${INK}/>`;
      body += tx(cx + 58 * Math.cos(m), cy + 58 * Math.sin(m) - 3, names[i], 'font-size="12"') + tx(cx + 58 * Math.cos(m), cy + 58 * Math.sin(m) + 12, i === 4 ? LNG(`${n} झाडे`, `${n} trees`) : `${v}%`, 'font-size="12"');
      a0 = a1;
    });
    const fig = svg(210, 210, body), t = vt(R, Lv, [1, 2]);
    if (t === 1) return mk(R, { fig, q: LNG('वृत्तालेखात एका शेतकऱ्याने बागेत लावलेली फळझाडे दाखवली आहेत. तर एकूण फळझाडे किती?', "The pie diagram shows the fruit trees planted by a farmer in his orchard. How many fruit trees are there in all?"), a: N, fmt: nf, w: [N + 100, N - 100, n * 4, N + rest], steps: [LNG(`नारळ = 100 − ${p.reduce((a, b) => a + b)} = ${rest}%`, `Coconut = 100 − ${p.reduce((a, b) => a + b)} = ${rest}%`), `${rest}% = ${n} → 100% = ${nf(N)}`] });
    const i = R.ri(0, 3), v = (N * p[i]) / 100; if (!Number.isInteger(v)) return null;
    return mk(R, { fig, q: LNG(`वृत्तालेखात एका शेतकऱ्याने बागेत लावलेली फळझाडे दाखवली आहेत. तर ${names[i]}ची झाडे किती?`, `The pie diagram shows the fruit trees planted by a farmer in his orchard. How many ${names[i]} trees are there?`), a: v, w: [p[i], (n * p[i]) / 10, v + n / 2, N - v].map(Math.round), steps: [LNG(`नारळ ${rest}% = ${n} → एकूण = ${nf(N)}`, `Coconut ${rest}% = ${n} → total = ${nf(N)}`), `${names[i]} = ${p[i]}% × ${nf(N)} = ${v}`] });
  });

  // clock face for r7clock
  const clock = (h, m) => {
    const c = 80, r = 64, ha = ((h % 12) + m / 60) * 30 * Math.PI / 180, ma = m * 6 * Math.PI / 180;
    let b = `<circle cx="${c}" cy="${c}" r="${r}" fill="#fff" ${INK}/>`;
    for (let i = 1; i <= 12; i++) { const a = i * 30 * Math.PI / 180; b += tx(c + 50 * Math.sin(a), c - 50 * Math.cos(a) + 5, i, 'font-size="12"'); }
    b += ln(c, c, c + 32 * Math.sin(ha), c - 32 * Math.cos(ha), 'stroke="#222" stroke-width="4" stroke-linecap="round"') + ln(c, c, c + 48 * Math.sin(ma), c - 48 * Math.cos(ma), 'stroke="#b45309" stroke-width="2.5" stroke-linecap="round"') + dot(c, c);
    return svg(160, 160, b);
  };
  def('r7clock', 'घड्याळ: काट्यांमधील कोन', (R, Lv) => {
    if (Lv < 3 || R.r() < 0.5) {
      const h = R.ri(1, 11), m = R.pick(Lv === 1 ? [0, 30] : [10, 20, 30, 40, 50]), ang = Math.abs(30 * h - 5.5 * m), A = ang > 180 ? 360 - ang : ang;
      if (!Number.isInteger(A) || A === 0) return null;
      const wrong = Math.abs(30 * h - 6 * m) > 180 ? 360 - Math.abs(30 * h - 6 * m) : Math.abs(30 * h - 6 * m);
      return mk(R, { fig: clock(h, m), q: LNG(`आकृतीतील घड्याळात ${m ? `${h} वाजून ${m} मिनिटे झाली` : `${h} वाजले`} आहेत. तास काटा व मिनिट काटा यांच्यातील (लहान) कोन किती?`, `The clock in the figure shows ${h}:${String(m).padStart(2, '0')}. What is the (smaller) angle between the hour hand and the minute hand?`), a: deg(A), w: [deg(wrong), deg(360 - A), deg(A + 15), deg(Math.abs(A - 30) || 45)],
        steps: [LNG('तास काटा मिनिटाला ½° व मिनिट काटा 6° फिरतो', "The hour hand turns ½° and the minute hand 6° per minute"), LNG('कोन = |30 × तास − 5.5 × मिनिटे|', "Angle = |30 × hours − 5.5 × minutes|"), `= |${30 * h} − ${5.5 * m}| = ${ang}°${ang > 180 ? ` → 360 − ${ang} = ${A}°` : ''}`] });
    }
    // प्र. 64: सकाळी 11:30 ते रात्री 10:30 — काटे k × 720/11 मिनिटांनी एकत्र येतात; त्या वेळेतील भेटी नेमक्या मोजून
    const S0 = R.ri(5, 14) * 60 + R.pick([0, 30]), span = R.ri(Lv === 1 ? 3 : 6, Lv === 1 ? 6 : 13), E0 = S0 + span * 60;
    if (E0 > 23 * 60 + 30 || S0 % 720 === 0 || E0 % 720 === 0) return null;
    const meet = []; for (let k = 0; k * 720 / 11 < E0; k++) { const t = k * 720 / 11; if (t > S0 && t < E0) meet.push(t); }
    const hm = t => { const h = Math.floor(t / 60) % 24, m = Math.floor(t % 60); return `${h % 12 || 12}:${String(m).padStart(2, '0')}`; };
    const part = t => { const h = Math.floor(t / 60); return LNG(h < 12 ? 'सकाळी' : h < 16 ? 'दुपारी' : h < 20 ? 'सायंकाळी' : 'रात्री', h < 12 ? 'a.m.' : 'p.m.'); };
    const when = t => LNG(`${part(t)} ${hm(t)}`, `${hm(t)} ${part(t)}`), n = meet.length;
    const tm = v => LNG(`${v} वेळा`, `${v} times`);
    return mk(R, { q: LNG(`${when(S0)} ते ${when(E0)} या वेळेत मिनिट काटा तास काट्याला किती वेळा ओलांडतो?`, `From ${when(S0)} to ${when(E0)}, how many times does the minute hand cross the hour hand?`), a: tm(n), w: [tm(span), tm(n + 1), tm(n - 1), tm(n + 2)],
      steps: [LNG('काटे दर 65 5/11 मिनिटांनी एकत्र येतात: 12:00, 1:05, 2:10, 3:16, 4:21, 5:27, 6:32, 7:38, 8:43, 9:49, 10:54 (11 ते 12 मध्ये भेट नाही)', 'The hands meet every 65 5/11 minutes: 12:00, 1:05, 2:10, 3:16, 4:21, 5:27, 6:32, 7:38, 8:43, 9:49, 10:54 (no meeting between 11 and 12)'), LNG(`या वेळेतील भेटी: ${meet.map(hm).join(', ')}`, `Meetings in this time: ${meet.map(hm).join(', ')}`), `→ ${tm(n)}`] });
  });

  /* ───── आकृती: पायथागोरस, कोन (रेषीय जोडी, पूरक/कोटिकोनांच्या जोड्या), संख्यारेषा ───── */
  const minus = v => String(v).replace(/-/g, '−');
  const PT = (cx, cy, r, d) => [cx + r * Math.cos((d * Math.PI) / 180), cy - r * Math.sin((d * Math.PI) / 180)];
  const arc = (cx, cy, r, d1, d2, o = 'fill="none" stroke="#b45309" stroke-width="1.5"') => { const a = PT(cx, cy, r, d1), b = PT(cx, cy, r, d2); return `<path d="M${r2(a[0])} ${r2(a[1])} A${r} ${r} 0 ${d2 - d1 > 180 ? 1 : 0} 0 ${r2(b[0])} ${r2(b[1])}" ${o}/>`; };
  const B7 = 'font-weight="700"';
  // काटकोनाची खूण: कोपरा C, दोन्ही दिशांचे एकक सदिश u, v
  const rightMark = (C, u, v, s = 11) => `<polyline points="${r2(C[0] + u[0] * s)},${r2(C[1] + u[1] * s)} ${r2(C[0] + (u[0] + v[0]) * s)},${r2(C[1] + (u[1] + v[1]) * s)} ${r2(C[0] + v[0] * s)},${r2(C[1] + v[1] * s)}" fill="none" stroke="#222" stroke-width="1.5"/>`;
  const unit = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };

  // △PQR, ∠Q = 90°: PQ उभी, QR आडवी (आकृती प्रमाणात नसते, पेपरसारखीच)
  const rtTri = (A, B, o = {}) => {
    let W = 210, H = (210 * A) / B; if (H > 150) { H = 150; W = (150 * B) / A; } H = Math.max(H, 70); W = Math.max(W, 90);
    const Q = [55, 175], P = [55, 175 - H], Rr = [55 + W, 175], w = W + 110;
    let b = pg([P, Q, Rr], 'fill="#fff7ef" ' + INK) + rightMark(Q, [0, -1], [1, 0]) + tx(P[0], P[1] - 7, 'P', B7) + tx(Q[0] - 10, Q[1] + 14, 'Q', B7) + tx(Rr[0] + 10, Rr[1] + 14, 'R', B7);
    b += tx(Q[0] - 8, (P[1] + Q[1]) / 2 + 4, o.pq, 'text-anchor="end"') + tx((Q[0] + Rr[0]) / 2, Q[1] + 18, o.qr);
    const n = unit(P, Rr), mid = [(P[0] + Rr[0]) / 2, (P[1] + Rr[1]) / 2];
    if (o.pr) b += tx(mid[0] + n[1] * 12, mid[1] - n[0] * 12, o.pr, 'text-anchor="start"' + (o.prHL ? ' ' + HL : ''));
    if (o.alt) {
      const t = ((Q[0] - P[0]) * n[0] + (Q[1] - P[1]) * n[1]), M = [P[0] + n[0] * t, P[1] + n[1] * t];
      b += ln(...Q, ...M, 'stroke="#222" stroke-width="1.6"') + rightMark(M, unit(M, Q), unit(M, Rr), 9) + tx(M[0] + 10, M[1] - 6, 'M', B7) + tx((Q[0] + M[0]) / 2 + 4, (Q[1] + M[1]) / 2 + 16, o.alt, HL);
    }
    return svg(r2(w), 200, b);
  };

  def('m7pyth', 'आकृती: पायथागोरसचे प्रमेय', (R, Lv) => {
    const trip = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37], [6, 8, 10]];
    const t = vt(R, Lv, [1, 4, 2, 3]);
    if (t === 1) {
      const [a, b, c] = R.pick(Lv === 1 ? trip.slice(0, 3) : trip), k = R.pick([1, 1, 2, 3]), A = a * k, B = b * k, C = c * k;
      const fig = rtTri(A, B, { pq: LNG(`${A} सेमी`, `${A} cm`), qr: LNG(`${B} सेमी`, `${B} cm`) }), sfig = rtTri(A, B, { pq: `${A}`, qr: `${B}`, pr: `PR = ${C}`, prHL: 1 });
      return mk(R, { fig, sfig, q: LNG(`आकृतीत △PQR मध्ये ∠Q = 90°, PQ = ${A} सेमी व QR = ${B} सेमी आहे. तर △PQR ची परिमिती किती?`, `In the figure, in △PQR, ∠Q = 90°, PQ = ${A} cm and QR = ${B} cm. What is the perimeter of △PQR?`), a: (A + B + C) + LNG(' सेमी', " cm"), w: [C + LNG(' सेमी', " cm"), (A + B) + LNG(' सेमी', " cm"), (A + B + C + 2 * k) + LNG(' सेमी', " cm"), (2 * C + A) + LNG(' सेमी', " cm")],
        steps: [LNG(`कर्ण PR² = PQ² + QR² = ${A * A} + ${B * B} = ${C * C}`, `Hypotenuse PR² = PQ² + QR² = ${A * A} + ${B * B} = ${C * C}`), LNG(`PR = ${C} सेमी`, `PR = ${C} cm`), LNG(`परिमिती = ${A} + ${B} + ${C} = ${A + B + C} सेमी`, `Perimeter = ${A} + ${B} + ${C} = ${A + B + C} cm`)] });
    }
    if (t === 2) {
      const ok = R.shuffle(trip).slice(0, 3).map(([a, b, c]) => { const k = R.pick([1, 2, 3]); return `(${a * k}, ${b * k}, ${c * k})`; });
      const [a, b, c] = R.pick(trip), bad = `(${a}, ${b + 1}, ${c + R.pick([0, 1])})`; if (ok.includes(bad)) return null;
      return mk(R, { q: LNG('खालीलपैकी कोणता संख्यासमूह पायथागोरसचे त्रिकूट नाही?', "Which of the following sets of numbers is not a Pythagorean triplet?"), a: bad, w: ok, steps: [LNG(`${bad} : ${a}² + ${b + 1}² = ${a * a + (b + 1) ** 2}, हे मोठ्या संख्येच्या वर्गाएवढे नाही`, `${bad} : ${a}² + ${b + 1}² = ${a * a + (b + 1) ** 2}, which is not equal to the square of the biggest number`), LNG('बाकीच्या प्रत्येकात लहान दोन संख्यांच्या वर्गांची बेरीज = मोठ्या संख्येचा वर्ग', "In each of the others, the sum of the squares of the two smaller numbers = the square of the biggest")] });
    }
    if (t === 4) {
      // शिडी भिंतीला टेकवलेली
      const [a, b, c] = R.pick([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [7, 24, 25], [12, 16, 20]]);
      const wall = (top, foot, lad, hl) => svg(250, 200, `<rect x="30" y="15" width="22" height="165" fill="#d6d3d1" stroke="#57534e"/>${ln(20, 180, 235, 180)}${ln(52, 35, 200, 180, 'stroke="#b45309" stroke-width="4"')}` +
        rightMark([52, 180], [0, -1], [1, 0]) + tx(66, 110, top, 'text-anchor="start" ' + (hl === 'h' ? HL : '')) + tx(126, 196, foot) + tx(138, 98, lad, 'text-anchor="start"') + tx(41, 12, LNG('भिंत', "wall"), 'font-size="11"'));
      const fig = wall(LNG('? मी', "? m"), LNG(`${a} मी`, `${a} m`), LNG(`शिडी ${c} मी`, `ladder ${c} m`)), sfig = wall(LNG(`${b} मी`, `${b} m`), LNG(`${a} मी`, `${a} m`), LNG(`शिडी ${c} मी`, `ladder ${c} m`), 'h');
      return mk(R, { fig, sfig, q: LNG(`आकृतीत ${c} मीटर लांबीची शिडी उभ्या भिंतीला टेकवली आहे. शिडीचा खालचा टोक भिंतीपासून ${a} मीटर अंतरावर आहे. तर शिडी भिंतीला जमिनीपासून किती उंचीवर टेकली आहे?`, `In the figure, a ladder ${c} metres long rests against a vertical wall. The foot of the ladder is ${a} metres away from the wall. At what height from the ground does the ladder touch the wall?`), a: b + LNG(' मीटर', " metres"), w: [c - a + LNG(' मीटर', " metres"), c + a + LNG(' मीटर', " metres"), r2(Math.sqrt(c * c + a * a)) + LNG(' मीटर', " metres"), b + 2 + LNG(' मीटर', " metres")],
        steps: [LNG('भिंत, जमीन व शिडी यांचा काटकोन त्रिकोण होतो; शिडी हा कर्ण', "The wall, the ground and the ladder form a right-angled triangle; the ladder is the hypotenuse"), LNG(`उंची² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b}`, `Height² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b}`), LNG(`उंची = ${b} मीटर`, `Height = ${b} metres`)] });
    }
    const [a, b, c] = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]), k = R.pick([1, 2, 3]), A = a * k, B = b * k, C = c * k, h = r2((A * B) / C);
    if ((A * B * 100) % C) return null; // उत्तर नेमके (आवर्ती दशांश नको)
    const fig = rtTri(A, B, { pq: LNG(`${A} सेमी`, `${A} cm`), qr: LNG(`${B} सेमी`, `${B} cm`), alt: '?' }), sfig = rtTri(A, B, { pq: `${A}`, qr: `${B}`, pr: `PR = ${C}`, alt: `${h}` });
    return mk(R, { fig, sfig, q: LNG(`आकृतीत △PQR मध्ये ∠Q = 90°, PQ = ${A} सेमी, QR = ${B} सेमी व QM ⊥ PR आहे. तर QM = किती?`, `In the figure, in △PQR, ∠Q = 90°, PQ = ${A} cm, QR = ${B} cm and QM ⊥ PR. Then QM = ?`), a: h + LNG(' सेमी', " cm"), w: [r2(h * 2) + LNG(' सेमी', " cm"), r2(h / 2) + LNG(' सेमी', " cm"), C + LNG(' सेमी', " cm"), r2(h + 1) + LNG(' सेमी', " cm")],
      steps: [LNG(`PR² = ${A}² + ${B}² → PR = ${C} सेमी`, `PR² = ${A}² + ${B}² → PR = ${C} cm`), LNG('△PQR चे क्षेत्रफळ दोन प्रकारे: ½ × PQ × QR = ½ × PR × QM', "Area of △PQR in two ways: ½ × PQ × QR = ½ × PR × QM"), LNG(`QM = ${A} × ${B} ÷ ${C} = ${h} सेमी`, `QM = ${A} × ${B} ÷ ${C} = ${h} cm`)] });
  });

  // एका रेषेवरील बिंदू O मधून किरण: कोनांची मापे राशींनी
  const ex = (p, c) => `(${p === 1 ? '' : p}x${c === 0 ? '' : c < 0 ? ` − ${-c}` : ` + ${c}`})°`;
  const linFig = (angs, labs, hlIdx) => {
    const O = [170, 160], L = 140; let b = ln(20, 160, 320, 160) + dot(...O) + tx(O[0], O[1] + 18, 'O', B7) + tx(18, 178, 'A', B7) + tx(322, 178, 'B', B7);
    let s = 0; const names = ['C', 'D', 'E'];
    angs.forEach((g, i) => {
      const mid = s + g / 2, rr = g < 45 ? 92 : 66, p = PT(...O, rr, mid);
      b += arc(...O, 20 + 7 * (i % 2), s, s + g) + tx(p[0], p[1] + 5, labs[i], hlIdx === i || hlIdx === -1 ? HL : '');
      s += g; if (i < angs.length - 1) { const e = PT(...O, L, s); b += ln(...O, ...e) + tx(...PT(...O, L + 12, s), names[i], B7); }
    });
    return svg(340, 190, b);
  };
  // वेगवेगळे कोन, खाली नाव व माप
  const angSet = (ms) => {
    let b = ''; ms.forEach((m, i) => {
      const cx = 15 + (i % 3) * 110, cy = 70 + Math.floor(i / 3) * 95, V = [cx + (m > 90 ? 50 : 10), cy];
      b += ln(...V, V[0] + 48, V[1]) + ln(...V, ...PT(...V, 48, m)) + arc(...V, 13, 0, m) + tx(V[0] + (m > 90 ? 0 : 22), cy + 20, `∠${'ABCDEF'[i]} = ${m}°`);
    });
    return svg(345, 190, b);
  };

  def('m7angles', 'आकृती: कोटिकोन, पूरककोन व रेषीय जोडी', (R, Lv) => {
    const t = vt(R, Lv, [1, 2, 3, 4]);
    if (t === 1 || t === 4) {
      const p = R.ri(3, 16) * 5, c = 90 - p, s = 180 - c;
      if (t === 1) return mk(R, { q: LNG(`m∠P = ${p}° असेल तर ∠P च्या कोटिकोनाच्या पूरककोनाचे माप किती?`, `If m∠P = ${p}°, what is the measure of the supplementary angle of the complementary angle of ∠P?`), a: deg(s), w: [deg(c), deg(180 - p), deg(s - 10), deg(90 + c)],
        steps: [LNG(`कोटिकोन = 90 − ${p} = ${c}°`, `Complementary angle = 90 − ${p} = ${c}°`), LNG(`त्याचा पूरककोन = 180 − ${c} = ${s}°`, `Its supplementary angle = 180 − ${c} = ${s}°`)] });
      return mk(R, { q: LNG(`एका कोनाच्या कोटिकोनाचा पूरककोन ${s}° आहे. तर त्या कोनाचे माप किती?`, `The supplementary angle of the complementary angle of an angle is ${s}°. What is the measure of the angle?`), a: deg(p), w: [deg(c), deg(s - 90 + 10), deg(180 - p), deg(p + 10)],
        steps: [LNG(`पूरककोन ${s}° → कोटिकोन = 180 − ${s} = ${c}°`, `Supplementary ${s}° → complementary = 180 − ${s} = ${c}°`), LNG(`कोन = 90 − ${c} = ${p}°`, `Angle = 90 − ${c} = ${p}°`)] });
    }
    if (t === 2) {
      // रेषा AB वर O; ∠BOC, ∠COD, ∠DOA राशींनी — x किंवा एक कोन
      const x = R.ri(2, 6) * 5, ps = [R.ri(1, 3), R.ri(1, 4), R.ri(1, 3)], c1 = R.ri(-2, 4) * 5, c2 = R.ri(-2, 4) * 5, c3 = 180 - x * (ps[0] + ps[1] + ps[2]) - c1 - c2;
      if (Math.abs(c3) > 40 || c3 % 5) return null;
      const cs = [c1, c2, c3], angs = ps.map((p, i) => p * x + cs[i]); if (angs.some(g => g < 32) || new Set(angs).size < 3) return null;
      const askAng = Lv > 1 && R.r() < 0.6, j = R.ri(0, 2), nm = ['∠BOC', '∠COD', '∠DOA'][j];
      const fig = linFig(angs, ps.map((p, i) => ex(p, cs[i]))), sfig = linFig(angs, angs.map(g => g + '°'), askAng ? j : -1);
      const sum = ps[0] + ps[1] + ps[2], cc = c1 + c2 + c3;
      const steps = [LNG(`A-O-B ही रेषा, म्हणून ${ps.map((p, i) => ex(p, cs[i]).replace(/[()°]/g, '')).join(' + ')} = 180`, `A-O-B is a line, so ${ps.map((p, i) => ex(p, cs[i]).replace(/[()°]/g, '')).join(' + ')} = 180`), `${sum}x ${cc < 0 ? '−' : '+'} ${Math.abs(cc)} = 180 → x = ${x}`];
      if (!askAng) return mk(R, { fig, sfig, q: LNG('आकृतीत A-O-B ही रेषा आहे. तर x ची किंमत किती?', "In the figure, A-O-B is a line. What is the value of x?"), a: x, w: [x + 5, x - 5, r2(180 / sum), angs[0]], steps: steps.concat([LNG(`तपासा: ${angs.join(' + ')} = 180°`, `Check: ${angs.join(' + ')} = 180°`)]) });
      return mk(R, { fig, sfig, q: LNG(`आकृतीत A-O-B ही रेषा आहे. तर m${nm} किती?`, `In the figure, A-O-B is a line. What is m${nm}?`), a: deg(angs[j]), w: [deg(x), deg(angs[(j + 1) % 3]), deg(180 - angs[j]), deg(angs[j] + 10)], steps: steps.concat([`m${nm} = ${angs[j]}°`]) });
    }
    // आकृतीतील कोनांपैकी पूरक / कोटिकोनांच्या जोड्या मोजा
    const supp = R.r() < 0.55, tot = supp ? 180 : 90, np = R.ri(Lv === 1 ? 1 : 2, Lv === 3 ? 3 : 2), ms = [];
    const pool = R.shuffle(Array.from({ length: supp ? 27 : 13 }, (_, i) => 25 + 5 * i).filter(m => m !== tot / 2 && m < tot));
    for (const m of pool) { if (ms.length >= 2 * np) break; if (!ms.includes(m) && !ms.includes(tot - m)) ms.push(m, tot - m); }
    // उरलेले कोन: दुसऱ्या प्रकारच्या जोडीचा सापळा (उदा. पूरकसाठी 90 बेरीज)
    for (let g = 0; ms.length < 6 && g < 60; g++) { const m = R.ri(3, supp ? 32 : 16) * 5; if (m !== tot / 2 && !ms.includes(m) && !ms.includes(tot - m)) ms.push(m); }
    if (ms.length < 6) return null;
    const show = R.shuffle(ms), pairs = [], other = [];
    for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) { if (show[i] + show[j] === tot) pairs.push(LNG(`∠${'ABCDEF'[i]} व ∠${'ABCDEF'[j]}`, `∠${'ABCDEF'[i]} and ∠${'ABCDEF'[j]}`)); if (show[i] + show[j] === 270 - tot) other.push(1); }
    const kind = supp ? LNG('पूरक कोनांच्या', "supplementary") : LNG('कोटिकोनांच्या', "complementary"), n = pairs.length;
    return mk(R, { fig: angSet(show), q: LNG(`आकृतीत दिलेल्या कोनांपैकी ${kind} जोड्या किती आहेत?`, `How many pairs of ${kind} angles are there among the angles in the figure?`), a: n, w: [n + 1, n - 1 || n + 2, other.length !== n ? other.length || n + 3 : n + 3, 2 * n],
      steps: [LNG(`${supp ? 'पूरक' : 'कोटि'}कोन: मापांची बेरीज ${tot}°`, `${supp ? 'Supplementary' : 'Complementary'} angles: sum of measures ${tot}°`), ...pairs.map(p => LNG(`${p} : बेरीज ${tot}°`, `${p} : sum ${tot}°`)), LNG(`एकूण जोड्या = ${n}`, `Pairs in all = ${n}`)] });
  });

  // संख्यारेषा: lo पासून 4 एकके, प्रत्येक एकक d भागांत
  const numLine = (lo, d, marks) => {
    const x0 = 35, u = 72, y = 70; let b = ln(10, y, 345, y) + `<polygon points="345,${y} 337,${y - 5} 337,${y + 5}" fill="#222"/><polygon points="10,${y} 18,${y - 5} 18,${y + 5}" fill="#222"/>`;
    for (let i = 0; i <= 4 * d; i++) { const x = x0 + (i * u) / d, big = i % d === 0; b += ln(x, y - (big ? 9 : 5), x, y + (big ? 9 : 5), `stroke="#222" stroke-width="${big ? 2 : 1.2}"`); if (big) b += tx(x, y + 26, minus(lo + i / d), B7); }
    marks.forEach(([S, lab, val]) => { const x = x0 + ((S - lo * d) * u) / d; b += `<circle cx="${r2(x)}" cy="${y}" r="4.5" fill="#b45309"/>` + tx(x, y - 16, lab, B7) + (val ? tx(x, y - 33, val, HL) : ''); });
    return svg(355, 110, b);
  };
  def('m7numLine', 'आकृती: संख्यारेषेवरील बिंदू', (R, Lv) => {
    const t = vt(R, Lv, [1, 2, 3]), d = R.pick(Lv === 1 ? [2, 4] : [3, 4, 5]), lo = R.ri(-4, 0), F = S => minus(fr(S, d));
    const pickS = () => { let S; do S = lo * d + R.ri(1, 4 * d - 1); while (S % d === 0); return S; };
    const where = S => { const n = Math.floor(S / d), r = S - n * d; return LNG(`${minus(n)} पासून पुढे ${r} भाग → ${minus(n)} + ${r}/${d} = ${F(S)}`, `${r} parts on from ${minus(n)} → ${minus(n)} + ${r}/${d} = ${F(S)}`); };
    if (t === 1) {
      const S = pickS();
      return mk(R, { fig: numLine(lo, d, [[S, 'P']]), sfig: numLine(lo, d, [[S, 'P', F(S)]]), q: LNG('आकृतीतील संख्यारेषेवर बिंदू P कोणती संख्या दर्शवतो?', "Which number does point P show on the number line in the figure?"), a: F(S), w: [F(S + 1), F(S - 1), F(-S), minus(fr(S, d + 1))],
        steps: [LNG(`एका एककाचे ${d} समान भाग → प्रत्येक भाग 1/${d}`, `One unit is divided into ${d} equal parts → each part is 1/${d}`), where(S)] });
    }
    if (t === 2) {
      const Ss = []; while (Ss.length < 4) { const S = pickS(); if (!Ss.some(z => Math.abs(z - S) < 2)) Ss.push(S); }
      Ss.sort((a, b) => a - b); const j = R.ri(0, 3), L4 = 'ABCD';
      return mk(R, { fig: numLine(lo, d, Ss.map((S, i) => [S, L4[i]])), sfig: numLine(lo, d, Ss.map((S, i) => [S, L4[i], i === j ? F(S) : ''])), q: LNG(`आकृतीतील संख्यारेषेवर ${F(Ss[j])} ही संख्या कोणत्या बिंदूने दर्शवली आहे?`, `Which point shows the number ${F(Ss[j])} on the number line in the figure?`),
        a: LNG(`बिंदू ${L4[j]}`, `point ${L4[j]}`), w: [0, 1, 2, 3].filter(i => i !== j).map(i => LNG(`बिंदू ${L4[i]}`, `point ${L4[i]}`)), steps: [LNG(`प्रत्येक भाग 1/${d}`, `Each part 1/${d}`), where(Ss[j]), LNG(`म्हणून बिंदू ${L4[j]}`, `So point ${L4[j]}`)] });
    }
    let S1 = pickS(), S2 = pickS(); if (Math.abs(S1 - S2) < 2) return null; if (S1 > S2) [S1, S2] = [S2, S1];
    const D = S2 - S1;
    return mk(R, { fig: numLine(lo, d, [[S1, 'P'], [S2, 'Q']]), sfig: numLine(lo, d, [[S1, 'P', F(S1)], [S2, 'Q', F(S2)]]), q: LNG('आकृतीतील संख्यारेषेवर बिंदू P व बिंदू Q यांतील अंतर किती एकक आहे?', "How many units apart are point P and point Q on the number line in the figure?"), a: fr(D, d), w: [fr(D + 1, d), fr(D - 1, d), fr(Math.abs(S1 + S2) || D + 2, d), String(D)],
      steps: [`P = ${F(S1)}, Q = ${F(S2)}`, LNG(`अंतर = ${F(S2)} − (${F(S1)}) = ${D}/${d}${fr(D, d) !== `${D}/${d}` ? ` = ${fr(D, d)}` : ''}`, `Distance = ${F(S2)} − (${F(S1)}) = ${D}/${d}${fr(D, d) !== `${D}/${d}` ? ` = ${fr(D, d)}` : ''}`)] });
  });

  /* ═════════════ 7वी बुद्धिमत्ता — ब्लॉक 7-4 (2026 पेपर 2 प्र. 34, 35, 41, 43, 44, 63, 64, 65, 66, 67); प्रत्येक प्रकारात अनेक रूपे ═════════════ */
  const ordMr = n => n + ({ 1: 'ले', 2: 'रे', 3: 'रे', 4: 'थे' }[n] || 'वे');
  const ordEn = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
  const DIR8 = () => [LNG('उत्तर', 'North'), LNG('ईशान्य (उत्तर-पूर्व)', 'North-East'), LNG('पूर्व', 'East'), LNG('आग्नेय (दक्षिण-पूर्व)', 'South-East'), LNG('दक्षिण', 'South'), LNG('नैर्ऋत्य (दक्षिण-पश्चिम)', 'South-West'), LNG('पश्चिम', 'West'), LNG('वायव्य (उत्तर-पश्चिम)', 'North-West')];
  // a few unique answers; a seeded shuffle-and-pick that never repeats
  const uniq = a => a.filter((x, i) => x !== undefined && x !== null && a.indexOf(x) === i);

  // उकल: दिशादर्शक — राखाडी = आधीची तोंडे, नारिंगी = शेवटचे तोंड, हिरवा = विचारलेला हात
  const sfDir = (path, hand, hm, head) => {
    const c = 120, R0 = 70, P = (i, r) => [c + r * Math.sin(i * Math.PI / 4), c - r * Math.cos(i * Math.PI / 4)];
    const AB = ['उ', 'ई', 'पू', 'आ', 'द', 'नै', 'प', 'वा'], AE = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const arrow = (i, r, col, w) => { const [x, y] = P(i, r), [l1, l2] = [P(i - 0.25, r - 12), P(i + 0.25, r - 12)]; return ln(c, c, x, y, `stroke="${col}" stroke-width="${w}"`) + pg([[x, y], l1, l2], `fill="${col}"`); };
    let b = `<circle cx="${c}" cy="${c}" r="${R0 + 6}" fill="#fafafa" stroke="#ccc"/>`;
    for (let i = 0; i < 8; i++) { const [x, y] = P(i, R0 + 20); b += tx(x, y + 5, LNG(AB[i], AE[i]), 'font-size="13" font-weight="700"'); }
    b += arrow(path[path.length - 1], R0, '#ea580c', 4) + arrow(hand, R0, '#16a34a', 4);
    // आधीची तोंडे वर, तुटक रेषेने व क्रमांकासह — हिरव्या/नारिंगी बाणाखाली लपत नाहीत
    path.slice(0, -1).forEach((i, k) => { const [x, y] = P(i, R0 - 26); b += ln(c, c, x, y, 'stroke="#6b7280" stroke-width="2" stroke-dasharray="4 3"') + `<circle cx="${r2(x)}" cy="${r2(y)}" r="8" fill="#fff" stroke="#6b7280"/>` + tx(x, y + 4, k + 1, 'font-size="11"'); });
    b += dot(c, c);
    b += `<circle cx="257" cy="43" r="7" fill="#fff" stroke="#6b7280"/>${tx(270, 47, LNG('1, 2 = आधीची तोंडे', '1, 2 = earlier facings'), 'text-anchor="start" font-size="12"')}`;
    b += `<rect x="250" y="66" width="14" height="6" fill="#ea580c"/>${tx(270, 73, LNG('शेवटी तोंड', 'final facing'), 'text-anchor="start" font-size="12"')}`;
    b += `<rect x="250" y="92" width="14" height="6" fill="#16a34a"/>${tx(270, 99, LNG(`${hm} हात → योग्य पर्याय`, `${hm} hand → correct option`), 'text-anchor="start" font-size="12" font-weight="700"')}`;
    if (head) b += tx(250, 130, LNG('शीर्षासन: हात जागीच', 'Shirshasana: hands stay'), 'text-anchor="start" font-size="12"');
    return svg(470, 240, b);
  };
  // प्र. 34: वळणे + शीर्षासन. शीर्षासनात माणूस पुढे वाकून डोके खाली ठेवतो — हात त्याच दिशेला राहतात (मंडळाची उत्तरसूची: ईशान्य)
  def('r7headstand', 'दिशा: वळणे, हात व शीर्षासन', (R, Lv) => {
    const D = DIR8(), f0 = Lv === 1 ? 2 * R.ri(0, 3) : R.ri(0, 7);
    // वळण: [दिशा ±1, एककात 45°]: काटकोन = 2, अर्धा काटकोन = 1, मागे वळणे = 4
    const kinds = Lv === 1 ? [2] : Lv === 2 ? [2, 2, 4] : [2, 1, 3, 4];
    const nT = Lv === 1 ? R.ri(1, 2) : R.ri(2, 3);
    const turns = Array.from({ length: nT }, () => [R.r() < 0.5 ? 1 : -1, R.pick(kinds)]);
    if (Lv === 1 && nT === 2) turns[1] = turns[0].slice();
    if (turns.some((t, i) => i && t[1] === 4 && turns[i - 1][1] === 4)) return null;   // दोनदा मागे वळणे = काहीच बदल नाही
    let f = f0; const path = [f0]; turns.forEach(([s, k]) => { f = (f + s * k + 8) % 8; path.push(f); });
    const right = R.r() < 0.6, hand = (f + (right ? 2 : 6)) % 8, head = Lv > 1 ? R.r() < 0.75 : R.r() < 0.6;
    const nm = R.pick([['कैलास', 'Kailas'], ['राहुल', 'Rahul'], ['अमित', 'Amit'], ['सुनील', 'Sunil'], ['विहान', 'Vihan']]);
    const tw = ([s, k]) => k === 4 ? LNG('मागे वळला', 'turned back') : LNG(`${s > 0 ? 'उजवीकडे' : 'डावीकडे'} ${k === 2 ? 'काटकोनात (90°)' : k === 1 ? '45° ने' : '135° ने'} वळला`, `turned ${s > 0 ? 'right' : 'left'} through ${k * 45}°`);
    const same = nT === 2 && turns[0][0] === turns[1][0] && turns[0][1] === 2 && turns[1][1] === 2;
    const tt = same ? LNG(`${turns[0][0] > 0 ? 'उजवीकडे' : 'डावीकडे'} काटकोनात दोन वेळा वळला`, `turned to the ${turns[0][0] > 0 ? 'right' : 'left'} in a right angle two times`) : turns.map(tw).join(LNG(', नंतर ', ', then '));
    const hm = right ? LNG('उजवा', 'right') : LNG('डावा', 'left');
    return mk(R, { sfig: sfDir(path, hand, hm, head), q: LNG(`${nm[0]} ${D[f0]} दिशेकडे तोंड करून उभा आहे. तो ${tt}.${head ? ' नंतर त्याने शीर्षासन केले.' : ''} आता त्याचा ${hm} हात कोणत्या दिशेला असेल?`, `${nm[1]} is standing facing ${D[f0]}. He ${tt}.${head ? " Then he did 'Shirshasana'." : ''} Now in which direction will his ${hm} hand be?`),
      a: D[hand], w: [D[(hand + 4) % 8], D[f], D[(f + 4) % 8], D[(f0 + (right ? 2 : 6)) % 8]],
      steps: [LNG(`तोंड: ${path.map(i => D[i]).join(' → ')}`, `Facing: ${path.map(i => D[i]).join(' → ')}`), LNG(`तोंड ${D[f]} दिशेला → ${hm} हात ${D[hand]} दिशेला`, `Facing ${D[f]} → ${hm} hand towards ${D[hand]}`)]
        .concat(head ? [LNG('शीर्षासनात तो पुढे वाकून डोके जमिनीवर ठेवतो — हात त्याच दिशेला राहतात', 'In Shirshasana he bends forward and puts his head on the ground — the hands stay in the same directions')] : [])
        .concat([LNG(`योग्य पर्याय: ${D[hand]}`, `Answer: ${D[hand]}`)]) });
  });

  // प्र. 35 / 44: सामाईक अक्षरांवरून सांकेतिक भाषा — 538 = abc, 365 = bcd, 695 = cde; CAN = ○△□, ANT = △□✱, NOT = □+✱
  const SETW = [['CAN', 'ANT', 'NOT', ['COT', 'CAT', 'COAT']], ['PEN', 'TEN', 'NOT', ['PET', 'TOP', 'NOTE', 'OPEN']], ['RAT', 'TAP', 'PAN', ['RAN', 'PART', 'TRAP', 'PANT']], ['SUN', 'NUT', 'TUB', ['BUS', 'BUN', 'STUN']],
    ['DOG', 'GOT', 'TOP', ['DOT', 'POD']], ['CAR', 'ARM', 'MAP', ['CAP', 'RAP', 'CAMP', 'RAMP']], ['BAT', 'TAN', 'NAP', ['PAT', 'BAN', 'TAP']], ['LOT', 'TOP', 'POD', ['PLOT', 'DOT', 'TOLD']]];
  const CODE_S = ['○', '△', '□', '✱', '+', '●', '◇', '☆', '▲', '■'];
  def('r7setCode', 'सामाईक अक्षरांवरून सांकेतिक भाषा (538 = abc, CAN = ○△□)', (R, Lv) => {
    const sym = R.r() < 0.45; let X, words, asks;
    if (sym) {
      const [w1, w2, w3, ask] = R.pick(SETW), s1 = new Set(w1), s3 = new Set(w3), x2 = [...w2].find(c => s1.has(c) && s3.has(c));
      const x1 = [...w1].find(c => c !== x2 && w2.includes(c)), x3 = [...w3].find(c => c !== x2 && w2.includes(c));
      X = [[...w1].find(c => c !== x1 && c !== x2), x1, x2, x3, [...w3].find(c => c !== x2 && c !== x3)]; words = [w1, w2, w3]; asks = ask;
    } else {
      X = R.pick(['abcde', 'pqrst', 'klmno', 'uvwxy']).split('');
      words = [0, 1, 2].map(i => X.slice(i, i + 3).join(''));
      const all = []; for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) for (let c = 0; c < 5; c++) if (a !== b && b !== c && a !== c) all.push(X[a] + X[b] + X[c]);
      asks = all.filter(w => !words.some(v => [...v].sort().join('') === [...w].sort().join('')));
    }
    const V = sym ? R.shuffle(CODE_S).slice(0, 5) : R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5).map(String);
    const val = c => V[X.indexOf(c)], J = sym ? ' ' : '';
    const enc = w => [...w].map(val).join(J);
    const shown = w => (Lv === 1 && sym ? [...w].map(val) : R.shuffle([...w].map(val))).join(J);
    const given = words.map(w => [w, shown(w)]);
    const ask = R.pick(asks), back = !sym && R.r() < 0.35, which = Lv > 1 && R.r() < 0.25;
    const qw = sym ? s => s : s => `'${s}'`;
    const intro = LNG(`एका सांकेतिक भाषेत ${given.map(([w, c]) => `${w} हे ${qw(c)}`).join(', ')} असे लिहितात.`, `In a certain code language ${given.map(([w, c]) => `${w} is written as ${qw(c)}`).join(', ')}.`);
    const conf = c => { const m = { [X[0]]: X[1], [X[1]]: X[0], [X[3]]: X[4], [X[4]]: X[3] }; return val(m[c] || c); };
    const steps = [LNG(`तिन्ही संकेतांत असलेले ${val(X[2])} = तिन्ही शब्दांतील ${X[2]}`, `${val(X[2])}, in all three codes = ${X[2]}, in all three words`),
      LNG(`पहिल्या दोनांत सामाईक: ${X[1]} = ${val(X[1])}; शेवटच्या दोनांत: ${X[3]} = ${val(X[3])}`, `Common to the first two: ${X[1]} = ${val(X[1])}; to the last two: ${X[3]} = ${val(X[3])}`),
      LNG(`उरलेले: ${X[0]} = ${val(X[0])}, ${X[4]} = ${val(X[4])}`, `The rest: ${X[0]} = ${val(X[0])}, ${X[4]} = ${val(X[4])}`)];
    if (which) {
      const i = R.pick([0, 1, 3, 4]);
      return mk(R, { q: intro + LNG(` तर ${qw(val(X[i]))} हा संकेत कोणत्या अक्षरासाठी आहे?`, ` Then which letter is coded as ${qw(val(X[i]))}?`), a: X[i], w: uniq([X[[1, 0, 2, 4, 3][i]], X[2], ...X]).filter(c => c !== X[i]), steps });
    }
    if (back) {
      // the codes are shown in shuffled order → a word with the same letters in another order would also fit: never offer one
      const code = enc(ask), srt = w => [...w].sort().join(''), free = X.filter(c => !ask.includes(c));
      const wr = uniq([[...ask].map(c => X[X.indexOf(conf(c) === val(c) ? c : X[V.indexOf(conf(c))])]).join(''), free[0] + ask.slice(1), ask[0] + free[1 % free.length] + ask[2], ask.slice(0, 2) + free[0], free[1 % free.length] + ask[1] + ask[2]]).filter(w => w !== ask && srt(w) !== srt(ask));
      return mk(R, { q: intro + LNG(` तर ${qw(code)} हा संकेत कोणत्या शब्दाचा आहे?`, ` Then which word is written as ${qw(code)}?`), a: ask, w: wr, steps: steps.concat([`${qw(code)} → ${ask}`]) });
    }
    const a = enc(ask), arr = [...ask].map(val);
    // ordered codes (सोपी, चिन्हे): a changed order is a fair wrong option; shuffled codes: only other signs / digits (a reordering would also be right)
    const ordered = Lv === 1 && sym, srtC = w => w.split(J).filter(Boolean).sort().join('|'), unused = V.filter(v => !arr.includes(v));
    const wr = uniq([...(ordered ? [arr.slice().reverse().join(J), [arr[1], arr[0], ...arr.slice(2)].join(J)] : []), [...ask].map(conf).join(J), [...arr.slice(0, -1), unused[0]].join(J), [unused[1] || unused[0], ...arr.slice(1)].join(J), [arr[0], unused[0], ...arr.slice(2)].join(J)])
      .filter(w => w !== a && (ordered || srtC(w) !== srtC(a)));
    return mk(R, { q: intro + LNG(` तर त्याच भाषेत ${ask} कसे लिहाल?`, ` In the same code how will ${ask} be written?`), a, w: wr, steps: steps.concat([`${ask} → ${a}`]) });
  });

  // प्र. 65: संख्या ↔ चिन्ह तक्ता + BODMAS
  const CALC_S = ['△', '□', '○', '●', '☆', '◇', '▲', '■', 'Ψ', 'Ω', '♦', '✱'];
  const OPS = { '×': (a, b) => a * b, '÷': (a, b) => a / b, '+': (a, b) => a + b, '−': (a, b) => a - b };
  const evalT = (tk, bod) => { const t = tk.slice(); if (bod) for (let i = 1; i < t.length;) { if (t[i] === '×' || t[i] === '÷') { const r = OPS[t[i]](t[i - 1], t[i + 1]); if (!Number.isInteger(r)) return [NaN, t]; t.splice(i - 1, 3, r); } else i += 2; } const red = t.slice(); let v = t[0]; for (let i = 1; i < t.length; i += 2) v = OPS[t[i]](v, t[i + 1]); return [v, red]; };
  def('r7symCalc', 'संख्या ↔ चिन्ह तक्ता: चिन्हांची क्रिया (BODMAS)', (R, Lv) => {
    const nums = R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 8), sy = R.shuffle(CALC_S).slice(0, 8), S_ = n => sy[nums.indexOf(n)];
    const [a, b, c, d, e] = R.shuffle(nums).slice(0, 5);
    const F = [[a, '+', b, '×', c, '−', d], [a, '×', b, '−', c, '+', d], [a, '×', b, '÷', c, '−', d, '+', e], [a, '÷', b, '×', c, '+', d, '−', e], [a, '+', b, '÷', c, '×', d, '−', e]];
    const tk = F[Lv === 1 ? R.ri(0, 1) : R.ri(1, 4)], [v, red] = evalT(tk, true), [lr] = evalT(tk, false);
    if (!Number.isInteger(v) || !nums.includes(v)) return null;
    const symQ = tk.map((x, i) => (i % 2 ? x : S_(x))).join(' '), numQ = tk.join(' ');
    let fig = `<rect x="2" y="2" width="${88 + 8 * 34}" height="62" fill="#fff" stroke="#222"/>${ln(2, 33, 90 + 8 * 34, 33, 'stroke="#222"')}`;
    for (let i = 0; i <= 8; i++) fig += ln(88 + i * 34, 2, 88 + i * 34, 64, 'stroke="#222"');
    fig += tx(45, 23, LNG('संख्या', 'Numbers')) + tx(45, 54, LNG('चिन्हे', 'Symbols'));
    nums.forEach((n, i) => { fig += tx(105 + i * 34, 23, n, 'font-size="15"') + tx(105 + i * 34, 55, sy[i], 'font-size="19"'); });
    const toNum = R.r() < 0.3;   // रूप 2: उत्तर संख्येत
    const wN = uniq([lr, v + 1, v - 1, v + 2, v - 2, a]).filter(x => Number.isInteger(x) && nums.includes(x) && x !== v);
    const steps = [LNG(`चिन्हांच्या जागी संख्या: ${numQ}`, `Numbers in place of the symbols: ${numQ}`), LNG(`आधी × व ÷ (डावीकडून): ${red.join(' ')}`, `First × and ÷ (from the left): ${red.join(' ')}`), `= ${v}${toNum ? '' : ` → ${S_(v)}`}`];
    return mk(R, { fig: svg(94 + 8 * 34, 68, fig), q: LNG(`खालील तक्त्यात संख्यांच्या जागी चिन्हे दिली आहेत. तक्त्याचे निरीक्षण करून उत्तर द्या:\n${symQ} = ?${toNum ? ' (उत्तर संख्येत)' : ''}`, `In the following table numbers are replaced by symbols. Observe the table and answer:\n${symQ} = ?${toNum ? ' (answer as a number)' : ''}`),
      a: toNum ? v : S_(v), w: toNum ? wN : wN.map(S_).concat(R.shuffle(sy).filter(s => s !== S_(v))), steps });
  });

  // प्र. 66, 67: मनोरा (पिरॅमिड) — अक्षरे व चिन्हांचे स्थान-संबंध: आरसा (मधली उभी रेषा) किंवा त्याच ओळीत एक जागा उजवीकडे
  const PYR_S = ['☆', '△', '□', '✱', '●', '◇', '▲', 'Ψ', 'Ω', '■', '♦', '○'];
  def('r7pyramid', 'मनोरा (पिरॅमिड): अक्षरे व चिन्हांचे स्थान-संबंध', (R, Lv) => {
    const sy = R.shuffle(PYR_S).slice(0, 9); let si = 0, li = 0;
    const rows = [1, 2, 3, 4, 5, 6].map(n => Array.from({ length: n }, () => (n % 2 ? sy[si++] : 'ABCDEFGHIJKL'[li++])));
    const cells = rows.flatMap((r, ri) => r.map((_, i) => [ri, i]));
    const at = ([ri, i]) => rows[ri][i], mir = ([ri, i]) => [ri, rows[ri].length - 1 - i], sh = ([ri, i]) => [ri, i + 1], dn = ([ri, i]) => [ri + 1, i + 1];
    const rule = Lv === 1 ? 0 : R.pick([0, 0, 1, 2]);   // 0 आरसा, 1 उजवीकडील शेजारी, 2 खालच्या ओळीत उजवीकडे तिरपे
    const f = [mir, sh, dn][rule], ok = c => (rule === 0 ? true : rule === 1 ? c[1] < rows[c[0]].length - 1 : c[0] < 5);
    const k = Lv === 3 ? 5 : 4, pool = cells.filter(ok);
    const term = () => { const t = R.shuffle(pool).slice(0, k); return rule || t.filter(c => mir(c)[1] !== c[1]).length >= 2 ? t : null; };
    const t1 = term(), t3 = term(); if (!t1 || !t3) return null;
    // the example pair must not fit another rule too
    const show = t => t.map(at).join(' ');
    const alt = [mir, sh, dn].filter((g, j) => j !== rule);
    if (alt.some(g => t1.every(c => { try { const m = g(c); return rows[m[0]] && rows[m[0]][m[1]] === at(f(c)); } catch (e) { return false; } }))) return null;
    const ans = show(t3.map(f)), fwd = R.r() < 0.5, nm = t3.map(f);
    const j = R.ri(0, k - 1), other = alt[0](t3[j]);
    const w = [show(nm.slice().reverse()), show(nm.map((c, i) => (i === j ? t3[i] : c))), show(t3),
      rows[other[0]] && rows[other[0]][other[1]] ? show(nm.map((c, i) => (i === j ? other : c))) : null, show(nm.map((c, i) => (i === (j + 1) % k ? t3[i] : c)))];
    const rName = [LNG('मधल्या उभ्या रेषेचा आरसा: डावीकडून k वे ↔ उजवीकडून k वे; मधल्या रेषेवरचे पद तसेच राहते', 'Mirror about the middle vertical line: k-th from the left ↔ k-th from the right; a term on the middle line stays'),
      LNG('त्याच ओळीत लगेच उजवीकडचे पद', 'The very next term to the right in the same row'), LNG('खालच्या ओळीत उजवीकडे तिरपे (↘) असलेले पद', 'The term diagonally below to the right (↘) in the next row')][rule];
    let b = ''; rows.forEach((r, ri) => r.forEach((c, i) => { b += tx(160 + (i - (r.length - 1) / 2) * 46, 26 + ri * 29, c, 'font-size="17"'); }));
    return mk(R, { fig: svg(320, 186, b), q: LNG(`खालील मनोऱ्याचे (पिरॅमिडचे) निरीक्षण करा. अक्षरे व चिन्हे यांच्या स्थानांमधील संबंध ओळखून गाळलेले पद शोधा.\n${show(t1)} : ${show(t1.map(f))} :: ${fwd ? show(t3) + ' : ?' : '? : ' + show(nm)}`, `Observe the pyramid below carefully. Find the positional relation between the letters and symbols and find the missing term.\n${show(t1)} : ${show(t1.map(f))} :: ${fwd ? show(t3) + ' : ?' : '? : ' + show(nm)}`),
      a: fwd ? ans : show(t3), w: fwd ? w : [ans, show(t3.slice().reverse()), show(t3.map((c, i) => (i === j ? nm[i] : c))), rows[other[0]] && rows[other[0]][other[1]] ? show(t3.map((c, i) => (i === j ? other : c))) : null],
      steps: [LNG(`पहिली जोडी: ${at(t1[0])} → ${at(f(t1[0]))}, ${at(t1[1])} → ${at(f(t1[1]))}`, `First pair: ${at(t1[0])} → ${at(f(t1[0]))}, ${at(t1[1])} → ${at(f(t1[1]))}`), LNG(`नियम: ${rName}`, `Rule: ${rName}`), fwd ? `${show(t3)} → ${ans}` : LNG(`उलट नियम: ${show(nm)} ← ${show(t3)}`, `Rule backwards: ${show(t3)} → ${show(nm)}`)] });
  });

  // प्र. 63: पाच-पाच अक्षरांच्या गटांतून नवी मालिका
  def('r7groupLetters', 'अक्षरगटांतून नवी मालिका (स्थान, मूळ संख्या स्थाने)', (R, Lv) => {
    const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXY', G = [0, 1, 2, 3, 4].map(g => AB.slice(5 * g, 5 * g + 5));
    const [p, q] = R.shuffle([1, 2, 3, 4, 5]).slice(0, 2).sort((x, y) => x - y), s = G.flatMap(g => [g[p - 1], g[q - 1]]);
    const head = G.map(g => g.split('').join(' ')).join(' | ');
    const intro = LNG(`इंग्रजी अक्षरमाला पाच-पाच अक्षरांच्या गटांत दिली आहे: ${head}. प्रत्येक गटातील ${ordMr(p)} व ${ordMr(q)} अक्षर घेऊन नवी अक्षरमालिका तयार केली.`, `The English alphabet is given in groups of five: ${head}. A new series is formed by taking the ${ordEn(p)} and ${ordEn(q)} letter from every group.`);
    const st = [LNG(`नवी मालिका: ${s.join(' ')}`, `New series: ${s.join(' ')}`), s.map((c, i) => `${i + 1}-${c}`).join(', ')];
    const pr = [2, 3, 5, 7], pair = (i, j) => s[i - 1] + s[j - 1];
    const t = Lv === 1 ? R.pick([1, 2]) : R.ri(1, 5);
    if (t === 1 || t === 2) {   // n वे स्थान डावीकडून / उजवीकडून
      const n = R.ri(3, 9), fromR = t === 2, i = fromR ? 10 - n : n - 1;
      return mk(R, { q: intro + LNG(` तर नव्या मालिकेत ${fromR ? 'उजवीकडून' : 'डावीकडून'} ${ordMr(n)} अक्षर कोणते?`, ` Which is the ${ordEn(n)} letter from the ${fromR ? 'right' : 'left'} in the new series?`), a: s[i], w: [s[i - 1], s[i + 1], AB[n - 1], s[9 - i], AB[25 - n]], steps: st.concat([`→ ${s[i]}`]) });
    }
    if (t === 3) {   // मूळ संख्या स्थाने (पेपरसारखे)
      const k = R.ri(0, 2), a = pair(pr[k], pr[k + 1]);
      const bad = R.shuffle([[1, 3], [3, 4], [7, 9], [4, 6], [6, 8], [8, 10], [1, 2], [5, 6], [9, 10], [2, 4]]).map(([x, y]) => pair(x, y));
      return mk(R, { q: intro + LNG(' तर कोणत्या पर्यायातील दोन्ही अक्षरे नव्या मालिकेत मूळ संख्येच्या स्थानी आहेत?', ' Which option has both letters at prime-number places in the new series?'), a, w: bad, steps: st.concat([LNG(`मूळ संख्या स्थाने 2, 3, 5, 7: ${pr.map(x => s[x - 1]).join(', ')} → ${a}`, `Prime places 2, 3, 5, 7: ${pr.map(x => s[x - 1]).join(', ')} → ${a}`)]) });
    }
    if (t === 4) {   // किती स्वर
      const n = s.filter(c => 'AEIOU'.includes(c)).length;
      return mk(R, { q: intro + LNG(' तर नव्या मालिकेत स्वर (A, E, I, O, U) किती आहेत?', ' How many vowels (A, E, I, O, U) are there in the new series?'), a: n, w: [n + 1, n + 2, 5, 0, 1].filter(x => x !== n), steps: st.concat([LNG(`स्वर: ${s.filter(c => 'AEIOU'.includes(c)).join(', ') || 'एकही नाही'} → ${n}`, `Vowels: ${s.filter(c => 'AEIOU'.includes(c)).join(', ') || 'none'} → ${n}`)]) });
    }
    const x = R.ri(0, 9), y = R.ri(0, 9); if (x === y) return null;   // दोन अक्षरांमधील अंतर
    const lo = Math.min(x, y), hi = Math.max(x, y), n = hi - lo - 1;
    return mk(R, { q: intro + LNG(` तर नव्या मालिकेत ${s[lo]} व ${s[hi]} यांच्या मध्ये किती अक्षरे आहेत?`, ` How many letters are there between ${s[lo]} and ${s[hi]} in the new series?`), a: n, w: [n + 1, n + 2, AB.indexOf(s[hi]) - AB.indexOf(s[lo]) - 1, Math.max(0, n - 1)], steps: st.concat([`${s[lo]} (${lo + 1}) … ${s[hi]} (${hi + 1}) → ${hi + 1} − ${lo + 1} − 1 = ${n}`]) });
  });

  // प्र. 41, 42: लय ओळखा — अनेक ? असलेली मालिका (अंक, अक्षरे, चिन्हे)
  def('r7rhythm', 'लय ओळखा: अनेक ? असलेली मालिका', (R, Lv) => {
    const kind = R.pick(['n', 'n', 'l', 's']), P = kind === 'n' ? '123456789'.split('') : kind === 'l' ? 'ABCDEFGHKMPRST'.split('') : ['○', '△', '□', '♡', '☆', '◇'];
    const p = Lv === 1 ? R.ri(3, 4) : R.ri(4, 5), reps = Lv === 3 ? 5 : 4, nH = Lv === 1 ? 3 : 4;
    const block = Array.from({ length: p }, () => R.pick(P));
    for (let k = 1; k < p; k++) if (p % k === 0 && block.every((x, i) => x === block[i % k])) return null;
    if (new Set(block).size < Math.min(3, p)) return null;
    const seq = Array.from({ length: p * reps }, (_, i) => block[i % p]);
    const js = R.shuffle([...Array(p).keys()]).slice(0, nH), bs = R.shuffle([...Array(reps).keys()]).slice(0, nH).sort((x, y) => x - y);
    const hid = bs.map((b, i) => b * p + js[i]).sort((x, y) => x - y);
    const next = Lv > 1 && R.r() < 0.25;   // रूप 2: पुढील दोन पदे
    if (next) {
      const a = [block[0], block[1]].join(' '), w = uniq([[block[1], block[0]].join(' '), [block[p - 1], block[0]].join(' '), [block[1], block[2]].join(' '), [block[0], block[2]].join(' ')]).filter(x => x !== a);
      return mk(R, { q: LNG(`खालील मालिकेतील लय ओळखा व पुढील दोन पदे निवडा:\n${seq.join(' ')} ? ?`, `Identify the rhythm in the series and choose the next two terms:\n${seq.join(' ')} ? ?`), a, w, steps: [LNG(`पुन्हा येणारा गट (${p} पदे): ${block.join(' ')}`, `Repeating group (${p} terms): ${block.join(' ')}`), LNG(`मालिका गटाच्या शेवटी थांबली → पुढे ${a}`, `The series stops at the end of a group → next ${a}`)] });
    }
    const ansA = hid.map(i => seq[i]), a = ansA.join(' ');
    const w = []; for (let t = 0; t < 30 && w.length < 4; t++) { const x = R.shuffle(ansA).join(' '); if (x !== a && !w.includes(x)) w.push(x); }
    for (let t = 0; t < 30 && w.length < 4; t++) { const z = ansA.slice(), i = R.ri(0, nH - 1); z[i] = R.pick(block); const x = z.join(' '); if (x !== a && !w.includes(x)) w.push(x); }
    const shown = seq.map((x, i) => (hid.includes(i) ? '?' : x)).join(' ');
    return mk(R, { q: LNG(`खालील मालिकेतील पदांची लय ओळखा व प्रश्नचिन्हांच्या जागी येणारी पदे क्रमाने निवडा:\n${shown}`, `Identify the rhythm in the terms of the series and choose the terms at the places of the question marks, in order:\n${shown}`), a, w,
      steps: [LNG(`पुन्हा येणारा गट (${p} पदे): ${block.join(' ')}`, `Repeating group (${p} terms): ${block.join(' ')}`), Array.from({ length: reps }, (_, r) => seq.slice(r * p, r * p + p).map((x, i) => (hid.includes(r * p + i) ? `[${x}]` : x)).join(' ')).join(' | '), LNG(`? च्या जागी: ${a}`, `In place of ?: ${a}`)] });
  });

  // प्र. 43: आकृतीतील त्रिकोण व चौकोन मोजणी — रेषांवरून सर्व आकार संगणकाने मोजून (सगळे बहिर्वक्र; अंतर्वक्र चौकोन आल्यास आकृती बदलली)
  const shapeCount = segs => {
    const P = [], cr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    const addP = p => { if (!P.some(q => Math.abs(q[0] - p[0]) < 1e-4 && Math.abs(q[1] - p[1]) < 1e-4)) P.push(p); };
    segs.forEach(s => { addP([s[0], s[1]]); addP([s[2], s[3]]); });
    segs.forEach((a, i) => segs.slice(i + 1).forEach(b => {
      const [x1, y1, x2, y2] = a, [x3, y3, x4, y4] = b, d = (x2 - x1) * (y4 - y3) - (y2 - y1) * (x4 - x3); if (Math.abs(d) < 1e-9) return;
      const t = ((x3 - x1) * (y4 - y3) - (y3 - y1) * (x4 - x3)) / d, u = ((x3 - x1) * (y2 - y1) - (y3 - y1) * (x2 - x1)) / d;
      if (t > -1e-9 && t < 1 + 1e-9 && u > -1e-9 && u < 1 + 1e-9) addP([x1 + t * (x2 - x1), y1 + t * (y2 - y1)]);
    }));
    const on = (p, s) => Math.abs(cr([s[0], s[1]], [s[2], s[3]], p)) / Math.hypot(s[2] - s[0], s[3] - s[1]) < 1e-3 && p[0] >= Math.min(s[0], s[2]) - 1e-3 && p[0] <= Math.max(s[0], s[2]) + 1e-3 && p[1] >= Math.min(s[1], s[3]) - 1e-3 && p[1] <= Math.max(s[1], s[3]) + 1e-3;
    const n = P.length, C = P.map((p, i) => P.map((q, j) => i !== j && segs.some(s => on(p, s) && on(q, s))));
    const col = (a, b, c) => Math.abs(cr(P[a], P[b], P[c])) < 1e-2;
    const xs = (a, b, c, d) => { const s1 = cr(P[a], P[b], P[c]), s2 = cr(P[a], P[b], P[d]), s3 = cr(P[c], P[d], P[a]), s4 = cr(P[c], P[d], P[b]); return s1 * s2 < -1e-6 && s3 * s4 < -1e-6; };
    const tris = [], quads = []; let concave = 0;
    for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) if (C[a][b] && C[b][c] && C[a][c] && !col(a, b, c)) tris.push([a, b, c]);
    for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) for (let d = c + 1; d < n; d++) for (const o of [[a, b, c, d], [a, b, d, c], [a, c, b, d]]) {
      if (!o.every((v, i) => C[v][o[(i + 1) % 4]])) continue;
      if (o.some((v, i) => col(o[(i + 3) % 4], v, o[(i + 1) % 4]))) continue;
      if (xs(o[0], o[1], o[2], o[3]) || xs(o[1], o[2], o[3], o[0])) continue;
      const sg = o.map((v, i) => Math.sign(cr(P[v], P[o[(i + 1) % 4]], P[o[(i + 2) % 4]])));
      if (sg.every(x => x === sg[0])) quads.push(o); else concave++;
    }
    return { P, tris, quads, concave };
  };
  def('r7triQuad', 'आकृतीतील त्रिकोण व चौकोन मोजणी', (R, Lv) => {
    // प्रत्येक प्रश्नाला नवी आकृती: आयत / चौरस / त्रिकोण + कोपरे, मध्यबिंदू, बाजूंवरील बिंदू जोडणाऱ्या रेषा (पेपरसारखी आकृतीही कधी कधी)
    const base = R.pick(['rect', 'rect', 'sq', 'tri', 'paper']);
    let W = R.pick([200, 220, 240]), H = R.pick([100, 110, 120]), segs;
    if (base === 'paper') {
      const v = R.pick([110, 120, 130, 140, 150]); W = 240; H = 110; segs = [[0, 0, W, 0], [W, 0, W, H], [W, H, 0, H], [0, H, 0, 0], [v, 0, v, H]];
      const top = R.r() < 0.5, O = top ? [0, 0] : [0, H], far = top ? H : 0;
      (Lv === 1 ? [R.pick([[v, far], [v, H / 2]])] : [[v, far], [v, H / 2]]).forEach(p => segs.push([O[0], O[1], p[0], p[1]]));
      const right = R.pick(['h', 'd', 'n', 'x']);
      if (right === 'h') segs.push([v, H / 2, W, H / 2]);
      if (right === 'd') segs.push(R.r() < 0.5 ? [v, 0, W, H] : [v, H, W, 0]);
      if (right === 'x') segs.push([v, 0, W, H], [v, H, W, 0]);
    } else {
      if (base === 'sq') W = H = 140;
      if (base === 'tri') { W = 220; H = 150; }
      const C = base === 'tri' ? [[0, H], [W / 2, 0], [W, H]] : [[0, 0], [W, 0], [W, H], [0, H]];
      const fr = Lv === 3 ? [0, 1 / 3, 1 / 2, 2 / 3] : [0, 1 / 2];
      const bp = []; C.forEach((a, k) => { const b = C[(k + 1) % C.length]; fr.forEach(f => bp.push({ p: [a[0] + f * (b[0] - a[0]), a[1] + f * (b[1] - a[1])], sides: f === 0 ? [k, (k + C.length - 1) % C.length] : [k] })); });
      segs = C.map((a, k) => [a[0], a[1], C[(k + 1) % C.length][0], C[(k + 1) % C.length][1]]);
      const nC = Lv === 1 ? 2 : Lv === 2 ? R.ri(2, 3) : R.ri(3, 4), used = new Set();
      for (let t = 0; t < 60 && used.size < nC; t++) {
        const a = R.pick(bp), b = R.pick(bp); if (a === b || a.sides.some(x => b.sides.includes(x))) continue;
        const key = [bp.indexOf(a), bp.indexOf(b)].sort().join(); if (used.has(key)) continue;
        used.add(key); segs.push([a.p[0], a.p[1], b.p[0], b.p[1]]);
      }
      if (used.size < nC) return null;
    }
    const { P, tris, quads, concave } = shapeCount(segs);
    if (concave || tris.length > 18 || quads.length > 18 || tris.length < 2 || quads.length < 2) return null;
    const dPS = (p, q) => { const [x1, y1, x2, y2] = q, L2 = (x2 - x1) ** 2 + (y2 - y1) ** 2, t = Math.max(0, Math.min(1, ((p[0] - x1) * (x2 - x1) + (p[1] - y1) * (y2 - y1)) / L2)); return Math.hypot(p[0] - x1 - t * (x2 - x1), p[1] - y1 - t * (y2 - y1)); };
    if (P.some((p, i) => P.some((q, j) => j > i && Math.hypot(p[0] - q[0], p[1] - q[1]) < 14) || segs.some(q => { const d = dPS(p, q); return d > 1e-3 && d < 8; }))) return null;   // बिंदू खूप जवळ किंवा रेषेला जवळजवळ चिकटलेला — मुलांना गोंधळ
    const T_ = tris.length, Q = quads.length, t = Lv === 1 ? R.ri(1, 2) : R.pick([1, 2, 3, 3]);
    if (t === 3 && T_ === Q) return null;
    const X = 20, Y = 22, LB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', lab = i => LB[i];
    const draw = labels => svg(W + 2 * X + 10, H + 2 * Y + 12, segs.map(s => ln(s[0] + X, s[1] + Y, s[2] + X, s[3] + Y)).join('') + (labels ? P.map((p, i) => { const dx = p[0] - W / 2, dy = p[1] - H / 2, d = Math.hypot(dx, dy) || 1; return [p[0] + 12 * dx / d, p[1] + 12 * dy / d + 4]; }).map((p, i) => tx(p[0] + X, p[1] + Y, lab(i), 'font-size="12" fill="#b45309" font-weight="700"')).join('') : ''));
    const nmS = sh => sh.map(lab).join('');
    const less = Q > T_, d = Math.abs(Q - T_), by = x => LNG(`${x} ने`, `by ${x}`);
    const q = t === 1 ? LNG('खालील आकृतीत एकूण त्रिकोण किती आहेत?', 'How many triangles are there in the following figure?') : t === 2 ? LNG('खालील आकृतीत एकूण चौकोन किती आहेत?', 'How many quadrilaterals are there in the following figure?')
      : LNG(`खालील आकृतीत त्रिकोणांची संख्या चौकोनांच्या संख्येपेक्षा किती ने ${less ? 'कमी' : 'जास्त'} आहे?`, `By how much is the number of triangles ${less ? 'less' : 'more'} than the number of quadrilaterals in the following figure?`);
    const a = t === 1 ? T_ : t === 2 ? Q : by(d), w = t === 3 ? [by(d + 1), by(d + 2), by(Math.max(1, d - 1)) , by(d + 3)] : [(t === 1 ? T_ : Q) + 1, (t === 1 ? T_ : Q) - 1, (t === 1 ? T_ : Q) + 2, t === 1 ? Q : T_];
    return mk(R, { fig: draw(false), sfig: draw(true), q, a, w, steps: [LNG(`त्रिकोण (${T_}): ${tris.map(nmS).join(', ')}`, `Triangles (${T_}): ${tris.map(nmS).join(', ')}`), LNG(`चौकोन (${Q}): ${quads.map(nmS).join(', ')}`, `Quadrilaterals (${Q}): ${quads.map(nmS).join(', ')}`)].concat(t === 3 ? [`${Q} − ${T_} = ${Q - T_}`.replace(`${Q} − ${T_} = −`, `${T_} − ${Q} = `)] : []) });
  });

  // 2026 पेपर 2 प्र. 47: Work : Joule :: Force : ? — राशी व तिचे SI एकक
  const UNITS = () => [[LNG('कार्य', 'Work'), LNG('ज्यूल', 'Joule')], [LNG('बल', 'Force'), LNG('न्यूटन', 'Newton')], [LNG('शक्ती', 'Power'), LNG('वॅट', 'Watt')], [LNG('दाब', 'Pressure'), LNG('पास्कल', 'Pascal')],
    [LNG('विद्युतधारा', 'Electric current'), LNG('अँपिअर', 'Ampere')], [LNG('रोध', 'Resistance'), LNG('ओहम', 'Ohm')], [LNG('विभवांतर', 'Potential difference'), LNG('व्होल्ट', 'Volt')], [LNG('वारंवारता', 'Frequency'), LNG('हर्ट्झ', 'Hertz')],
    [LNG('लांबी', 'Length'), LNG('मीटर', 'Metre')], [LNG('वस्तुमान', 'Mass'), LNG('किलोग्रॅम', 'Kilogram')], [LNG('काल', 'Time'), LNG('सेकंद', 'Second')], [LNG('तापमान', 'Temperature'), LNG('केल्विन', 'Kelvin')]];
  def('r7unitAnalogy', 'सहसंबंध: राशी व एकक (कार्य : ज्यूल)', (R, Lv) => {
    const U = UNITS(), [x, y, z] = R.shuffle(U.slice()).slice(0, 3), back = Lv > 1 && R.r() < 0.35, others = R.shuffle(U.filter(u => u !== y)).slice(0, 4);
    if (!back) return mk(R, { q: `${x[0]} : ${x[1]} :: ${y[0]} : ?`, a: y[1], w: others.map(u => u[1]).concat([LNG('डाईन', 'Dyne'), LNG('अर्ग', 'Erg')]), steps: [LNG(`${x[1]} हे ${x[0]}चे SI एकक; तसेच ${y[0]}चे SI एकक ${y[1]}`, `${x[1]} is the SI unit of ${x[0].toLowerCase()}; so the SI unit of ${y[0].toLowerCase()} is ${y[1]}`)] });
    return mk(R, { q: `${x[0]} : ${x[1]} :: ? : ${z[1]}`, a: z[0], w: others.filter(u => u !== z).map(u => u[0]), steps: [LNG(`${z[1]} हे ${z[0]}चे SI एकक`, `${z[1]} is the SI unit of ${z[0].toLowerCase()}`)] });
  });
  // 2026 पेपर 2 प्र. 58: Lucknow, Jaipur, Ranchi, Amritsar — राज्यांच्या राजधान्या
  const CAPS = () => [[LNG('महाराष्ट्र', 'Maharashtra'), LNG('मुंबई', 'Mumbai')], [LNG('उत्तर प्रदेश', 'Uttar Pradesh'), LNG('लखनौ', 'Lucknow')], [LNG('राजस्थान', 'Rajasthan'), LNG('जयपूर', 'Jaipur')], [LNG('झारखंड', 'Jharkhand'), LNG('रांची', 'Ranchi')],
    [LNG('गुजरात', 'Gujarat'), LNG('गांधीनगर', 'Gandhinagar')], [LNG('कर्नाटक', 'Karnataka'), LNG('बंगळुरू', 'Bengaluru')], [LNG('तमिळनाडू', 'Tamil Nadu'), LNG('चेन्नई', 'Chennai')], [LNG('केरळ', 'Kerala'), LNG('तिरुवनंतपुरम', 'Thiruvananthapuram')],
    [LNG('पश्चिम बंगाल', 'West Bengal'), LNG('कोलकाता', 'Kolkata')], [LNG('बिहार', 'Bihar'), LNG('पाटणा', 'Patna')], [LNG('मध्य प्रदेश', 'Madhya Pradesh'), LNG('भोपाळ', 'Bhopal')], [LNG('ओडिशा', 'Odisha'), LNG('भुवनेश्वर', 'Bhubaneswar')],
    [LNG('आसाम', 'Assam'), LNG('दिसपूर', 'Dispur')], [LNG('गोवा', 'Goa'), LNG('पणजी', 'Panaji')], [LNG('हिमाचल प्रदेश', 'Himachal Pradesh'), LNG('शिमला', 'Shimla')], [LNG('उत्तराखंड', 'Uttarakhand'), LNG('डेहराडून', 'Dehradun')], [LNG('छत्तीसगड', 'Chhattisgarh'), LNG('रायपूर', 'Raipur')]];
  const NOTCAP = () => [LNG('अमृतसर', 'Amritsar'), LNG('नागपूर', 'Nagpur'), LNG('पुणे', 'Pune'), LNG('इंदूर', 'Indore'), LNG('सुरत', 'Surat'), LNG('आग्रा', 'Agra'), LNG('वाराणसी', 'Varanasi'), LNG('कानपूर', 'Kanpur'), LNG('म्हैसूर', 'Mysuru'), LNG('उदयपूर', 'Udaipur'), LNG('नाशिक', 'Nashik')];
  def('r7capital', 'वर्गीकरण व सहसंबंध: राज्ये व राजधान्या', (R, Lv) => {
    const C = R.shuffle(CAPS().slice()), f = Lv === 1 ? 1 : R.ri(1, 2);
    if (f === 1) { const three = C.slice(0, 3).map(x => x[1]), odd = R.pick(NOTCAP());
      return mk(R, { q: LNG(`गटात न बसणारे पद निवडा: ${R.shuffle([...three, odd]).join(', ')}`, `Find the odd term: ${R.shuffle([...three, odd]).join(', ')}`), a: odd, w: three, steps: [LNG(`${C.slice(0, 3).map(x => `${x[1]} — ${x[0]}`).join('; ')} या राजधान्या; ${odd} राजधानी नाही`, `${C.slice(0, 3).map(x => `${x[1]} — ${x[0]}`).join('; ')} are state capitals; ${odd} is not`)] }); }
    const [x, y] = C;
    return mk(R, { q: `${x[0]} : ${x[1]} :: ${y[0]} : ?`, a: y[1], w: C.slice(2, 5).map(c => c[1]).concat(NOTCAP().slice(0, 2)), steps: [LNG(`${x[1]} ही ${x[0]}ची राजधानी; ${y[0]}ची राजधानी ${y[1]}`, `${x[1]} is the capital of ${x[0]}; the capital of ${y[0]} is ${y[1]}`)] });
  });

  /* ═════════════ धडा-निहाय फेरतपासणी (owner 2026-12-03): एकाच धड्यात एकसारखे प्रश्न नकोत — शिक्षक विचारतात ती इतर रूपे ═════════════ */
  // extra forms of a type: the type's own form stays; these come in turn (same seed → same form in every language)
  const FORMS7 = {};
  const form = (key, fn) => { (FORMS7[key] = FORMS7[key] || []).push(fn); };
  const HM = (h, m) => `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'a.m.' : 'p.m.'}`;

  // ── समीकरणे व गुणोत्तर ──
  form('m7ageRatio', (R) => {   // बेरीज व गुणोत्तर → t वर्षांनी वय
    const p = R.ri(2, 5), q = R.ri(p + 1, 8); if (gcd(p, q) > 1) return null;
    const k = R.ri(3, 8), t = R.ri(2, 9), S_ = (p + q) * k;
    return mk(R, { q: LNG(`अ आणि ब यांच्या आजच्या वयांची बेरीज ${S_} वर्षे असून गुणोत्तर ${p}:${q} आहे. तर ${t} वर्षांनंतर ब चे वय किती असेल?`, `The sum of the present ages of A and B is ${S_} years and their ratio is ${p}:${q}. What will be the age of B after ${t} years?`),
      a: q * k + t, w: [q * k, p * k + t, q * k + 2 * t, q * k - t], steps: [LNG(`${p}k + ${q}k = ${S_} → k = ${k}`, `${p}k + ${q}k = ${S_} → k = ${k}`), LNG(`ब चे आजचे वय = ${q * k}; ${t} वर्षांनंतर ${q * k + t}`, `B is ${q * k} now; after ${t} years ${q * k + t}`)] });
  });
  form('m7ageRatio', (R) => {   // गुणोत्तर व एकाचे भावी वय → दुसऱ्याचे आजचे वय
    const p = R.ri(2, 6), q = R.ri(p + 1, 9); if (gcd(p, q) > 1) return null;
    const k = R.ri(2, 7), t = R.ri(3, 10), X = p * k + t;
    return mk(R, { q: LNG(`अ आणि ब यांच्या आजच्या वयांचे गुणोत्तर ${p}:${q} आहे. ${t} वर्षांनंतर अ चे वय ${X} वर्षे होईल. तर ब चे आजचे वय किती?`, `The ratio of the present ages of A and B is ${p}:${q}. After ${t} years A will be ${X} years old. What is the present age of B?`),
      a: q * k, w: [q * k + t, p * k, Math.round(X * q / p), q * k - 1], steps: [LNG(`अ चे आजचे वय = ${X} − ${t} = ${p * k} = ${p}k → k = ${k}`, `A now = ${X} − ${t} = ${p * k} = ${p}k → k = ${k}`), LNG(`ब = ${q} × ${k} = ${q * k}`, `B = ${q} × ${k} = ${q * k}`)] });
  });
  form('m7share', (R) => {   // वेगवेगळ्या महिन्यांसाठी गुंतवणूक
    const a = R.pick([20000, 30000, 40000, 50000, 60000]), b = R.pick([25000, 30000, 45000, 60000]), m1 = 12, m2 = R.pick([4, 6, 8, 9]);
    const x = a * m1, y = b * m2, g = gcd(x, y), pa = x / g, pb = y / g; if (pa + pb > 30) return null;
    const k = R.ri(400, 2000), P = (pa + pb) * k;
    return mk(R, { q: LNG(`सुनीलने ${nf(a)} रुपये 12 महिन्यांसाठी व अनिलने ${nf(b)} रुपये ${m2} महिन्यांसाठी व्यवसायात गुंतवले. वर्षाअखेर ${nf(P)} रुपये नफा झाला. तर अनिलचा वाटा किती?`, `Sunil invested Rs. ${nf(a)} for 12 months and Anil Rs. ${nf(b)} for ${m2} months in a business. The profit at the end of the year was Rs. ${nf(P)}. What is Anil's share?`),
      a: pb * k, fmt: rs, w: [pa * k, Math.round(P * b / (a + b)), pb * k + k, P - pb * k + k], steps: [LNG(`गुंतवणूक × महिने: ${nf(x)} : ${nf(y)} = ${pa} : ${pb}`, `Investment × months: ${nf(x)} : ${nf(y)} = ${pa} : ${pb}`), LNG(`अनिल = ${nf(P)} × ${pb}/${pa + pb} = ${nf(pb * k)}`, `Anil = ${nf(P)} × ${pb}/${pa + pb} = ${nf(pb * k)}`)] });
  });
  form('m7share', (R) => {   // एकाच्या वाट्यावरून एकूण नफा
    const pa = R.ri(2, 7), pb = R.ri(2, 7); if (pa === pb || gcd(pa, pb) > 1) return null;
    const k = R.ri(500, 3000), u = R.pick([5000, 10000, 15000]);
    return mk(R, { q: LNG(`सुनील व अनिल यांनी अनुक्रमे ${nf(pa * u)} रुपये व ${nf(pb * u)} रुपये गुंतवले. नफ्यात सुनीलचा वाटा ${nf(pa * k)} रुपये आला. तर एकूण नफा किती?`, `Sunil and Anil invested Rs. ${nf(pa * u)} and Rs. ${nf(pb * u)} respectively. Sunil's share of the profit was Rs. ${nf(pa * k)}. What was the total profit?`),
      a: (pa + pb) * k, fmt: rs, w: [pb * k, 2 * pa * k, (pa + pb) * k + k, pa * k + pb * k * 2], steps: [LNG(`गुणोत्तर ${pa} : ${pb}; सुनीलचे ${pa} भाग = ${nf(pa * k)} → 1 भाग = ${nf(k)}`, `Ratio ${pa} : ${pb}; Sunil's ${pa} parts = ${nf(pa * k)} → 1 part = ${nf(k)}`), LNG(`एकूण ${pa + pb} भाग = ${nf((pa + pb) * k)}`, `Total ${pa + pb} parts = ${nf((pa + pb) * k)}`)] });
  });
  form('m7coins', (R) => {   // नाण्यांचे गुणोत्तर व एकूण रक्कम
    const [a, b, c] = [R.ri(1, 5), R.ri(1, 5), R.ri(1, 4)], unit = a * 1 + b * 2 + c * 5, k = R.ri(4, 20), V = unit * k, ask = R.ri(0, 2);
    const nm = [LNG('1 रुपयाची', '1-rupee'), LNG('2 रुपयांची', '2-rupee'), LNG('5 रुपयांची', '5-rupee')][ask], ans = [a, b, c][ask] * k;
    return mk(R, { q: LNG(`एका पिशवीत 1 रु., 2 रु. व 5 रु. ची नाणी ${a}:${b}:${c} या प्रमाणात आहेत. त्यांची एकूण किंमत ${V} रुपये आहे. तर ${nm} नाणी किती?`, `A bag has 1-rupee, 2-rupee and 5-rupee coins in the ratio ${a}:${b}:${c}. Their total value is Rs. ${V}. How many ${nm} coins are there?`),
      a: ans, w: [k, ans * 2, Math.round(V / (a + b + c)), ans + k], steps: [LNG(`एका गटाची किंमत = ${a}×1 + ${b}×2 + ${c}×5 = ${unit} रुपये`, `Value of one set = ${a}×1 + ${b}×2 + ${c}×5 = Rs. ${unit}`), LNG(`गट = ${V} ÷ ${unit} = ${k}`, `Sets = ${V} ÷ ${unit} = ${k}`), `${[a, b, c][ask]} × ${k} = ${ans}`] });
  });

  // ── शेकडेवारी ──
  form('m7pctEq', (R) => {   // A चे किती टक्के B
    const A = R.pick([40, 50, 60, 80, 120, 150, 200, 250, 400, 500]), p = R.pick([5, 10, 12, 15, 20, 25, 30, 40, 60, 75]), B = A * p / 100; if (!Number.isInteger(B)) return null;
    return mk(R, { q: LNG(`${A} चे किती टक्के म्हणजे ${B}?`, `${B} is what percent of ${A}?`), a: p + '%', w: [r2(10000 / p) + '%', (100 - p) + '%', (p * 2) + '%', (p + 5) + '%'], steps: [`${B} ÷ ${A} × 100 = ${p}%`] });
  });
  form('m7pctEq', (R) => {   // p% ने वाढून N
    const x = R.pick([200, 250, 400, 500, 600, 800, 1200, 1500]), p = R.pick([10, 20, 25, 30, 40, 50]), N = x * (100 + p) / 100; if (!Number.isInteger(N)) return null;
    const up = R.r() < 0.6, M = up ? N : x * (100 - p) / 100; if (!Number.isInteger(M)) return null;
    return mk(R, { q: LNG(`एका संख्येत ${p}% ${up ? 'वाढ' : 'घट'} केल्यावर ती ${M} होते. तर ती संख्या कोणती?`, `When a number is ${up ? 'increased' : 'decreased'} by ${p}%, it becomes ${M}. What is the number?`), a: x, w: [up ? M - M * p / 100 : M + M * p / 100, x + 10, x - 10, M].map(v => Math.round(v)),
      steps: [LNG(`${up ? 100 + p : 100 - p}% = ${M}`, `${up ? 100 + p : 100 - p}% = ${M}`), `100% = ${M} × 100 ÷ ${up ? 100 + p : 100 - p} = ${x}`] });
  });
  form('m7votes', (R) => {   // दोन उमेदवार: विजयाचे अंतर
    const p = R.pick([52, 55, 56, 58, 60, 62, 65]), N = R.pick([5000, 8000, 10000, 12000, 15000, 20000, 25000]), M = N * (2 * p - 100) / 100; if (!Number.isInteger(M)) return null;
    return mk(R, { q: LNG(`दोन उमेदवारांच्या निवडणुकीत विजयी उमेदवाराला ${p}% मते मिळाली व तो ${nf(M)} मतांनी विजयी झाला. तर एकूण मते किती?`, `In an election between two candidates, the winner got ${p}% of the votes and won by ${nf(M)} votes. How many votes were cast in all?`),
      a: N, fmt: nf, w: [M * 100 / p, N / 2, N + M, Math.round(M * 100 / (100 - p))].map(v => Math.round(v)), steps: [LNG(`हरलेल्याला ${100 - p}%; फरक = ${p} − ${100 - p} = ${2 * p - 100}%`, `The loser got ${100 - p}%; difference = ${p} − ${100 - p} = ${2 * p - 100}%`), `${2 * p - 100}% = ${nf(M)} → 100% = ${nf(N)}`] });
  });
  form('m7votes', (R) => {   // अवैध मते
    const N = R.pick([10000, 20000, 25000, 40000, 50000]), i = R.pick([5, 10, 15, 20]), p = R.pick([55, 60, 65, 70]), V = N * (100 - i) / 100, W = V * p / 100; if (!Number.isInteger(W)) return null;
    return mk(R, { q: LNG(`एका निवडणुकीत ${nf(N)} मतदारांनी मतदान केले. त्यापैकी ${i}% मते अवैध ठरली. विजयी उमेदवाराला वैध मतांपैकी ${p}% मते मिळाली. तर त्याला किती मते मिळाली?`, `In an election ${nf(N)} people voted. ${i}% of the votes were invalid. The winner got ${p}% of the valid votes. How many votes did he get?`),
      a: W, fmt: nf, w: [N * p / 100, V, V - W, N * (p - i) / 100].map(v => Math.round(v)), steps: [LNG(`वैध मते = ${nf(N)} × ${100 - i}% = ${nf(V)}`, `Valid votes = ${nf(N)} × ${100 - i}% = ${nf(V)}`), `${nf(V)} × ${p}% = ${nf(W)}`] });
  });
  form('m7mix', (R) => {   // गुणोत्तर बदलण्यासाठी किती पाणी
    const a = R.ri(2, 7), b = R.ri(1, 3), d = b + R.ri(1, 3), k = R.ri(4, 12), T_ = (a + b) * k, M = a * k, W = b * k; if (gcd(a, b) > 1 || (M * d) % a) return null;
    const add = M * d / a - W;
    return mk(R, { q: LNG(`${T_} लीटर मिश्रणात दूध व पाणी ${a}:${b} या प्रमाणात आहे. हे प्रमाण ${a}:${d} करण्यासाठी किती लीटर पाणी मिसळावे लागेल?`, `${T_} litres of a mixture has milk and water in the ratio ${a}:${b}. How many litres of water must be added to make the ratio ${a}:${d}?`),
      a: add, w: [add + k, M * d / a, add - 1 || add + 2, (d - b) * a], steps: [LNG(`दूध = ${M}, पाणी = ${W} लीटर`, `Milk = ${M}, water = ${W} litres`), LNG(`${a}:${d} साठी पाणी = ${M} × ${d}/${a} = ${M * d / a}`, `For ${a}:${d}, water = ${M} × ${d}/${a} = ${M * d / a}`), `${M * d / a} − ${W} = ${add}`] });
  });
  form('m7comm', (R) => {   // दलालीवरून किंमत
    const P = R.pick([120000, 240000, 360000, 450000, 600000, 800000]), r = R.pick([1, 1.5, 2, 2.5, 4]), c = P * r / 100; if (!Number.isInteger(c)) return null;
    return mk(R, { q: LNG(`एका दलालाला एका घराच्या विक्रीत ${r}% दराने ${nf(c)} रुपये दलाली मिळाली. तर घराची किंमत किती?`, `An agent got a commission of Rs. ${nf(c)} at ${r}% on selling a house. What was the price of the house?`),
      a: P, fmt: rs, w: [c * r * 100, P / 2, P + c, P * 10].map(v => Math.round(v)), steps: [`${r}% = ${nf(c)}`, `100% = ${nf(c)} × 100 ÷ ${r} = ${nf(P)}`] });
  });
  form('m7comm', (R) => {   // विकणाऱ्याला मिळालेली रक्कम
    const P = R.pick([250000, 400000, 520000, 750000, 900000]), r = R.pick([1, 2, 2.5, 3]), c = P * r / 100; if (!Number.isInteger(c)) return null;
    return mk(R, { q: LNG(`संजयने दलालामार्फत आपली जमीन ${nf(P)} रुपयांना विकली. दलालाला ${r}% दलाली दिली. तर संजयला किती रुपये मिळाले?`, `Sanjay sold his land through an agent for Rs. ${nf(P)}. He paid ${r}% commission to the agent. How much money did Sanjay get?`),
      a: P - c, fmt: rs, w: [P + c, P, c, P - 2 * c], steps: [LNG(`दलाली = ${nf(c)}`, `Commission = ${nf(c)}`), `${nf(P)} − ${nf(c)} = ${nf(P - c)}`] });
  });

  // ── सरासरी, काम-वेळ, वेग ──
  form('m7avgTable', (R) => {   // मध्यमानावरून गाळलेली वारंवारता
    const xs = R.pick([[10, 20, 30, 40], [5, 10, 15, 20], [20, 30, 40, 50]]), fs = xs.map(() => R.ri(2, 9)), j = R.ri(0, 3), N = fs.reduce((a, b) => a + b, 0), S_ = xs.reduce((a, x, i) => a + x * fs[i], 0);
    if ((S_ * 100) % N) return null; const m = S_ / N, f = fs[j]; if (xs[j] === m) return null;
    return mk(R, { q: LNG(`खालील सारणीचे मध्यमान ${r2(m)} आहे. तर f ची किंमत किती?\n${xs.map((x, i) => `${x} → ${i === j ? 'f' : fs[i]}`).join('\n')}`, `The mean of the following data is ${r2(m)}. Find the value of f.\n${xs.map((x, i) => `${x} → ${i === j ? 'f' : fs[i]}`).join('\n')}`),
      a: f, w: [f + 1, f - 1, f + 2, N - f], steps: [LNG(`Σfx = ${r2(m)} × Σf`, `Σfx = ${r2(m)} × Σf`), `${S_ - xs[j] * f} + ${xs[j]}f = ${r2(m)}(${N - f} + f) → f = ${f}`] });
  });
  form('m7train', (R) => {   // खांब ओलांडणे
    const v = R.pick([36, 54, 72, 90, 108]), ms = v * 5 / 18, t = R.ri(6, 30), L = ms * t;
    return mk(R, { q: LNG(`ताशी ${v} किमी वेगाने धावणारी आगगाडी एक खांब ${t} सेकंदांत ओलांडते. तर आगगाडीची लांबी किती?`, `A train running at ${v} km/hr crosses a pole in ${t} seconds. What is the length of the train?`), a: L + LNG(' मीटर', ' m'), w: [v * t, L * 2, L + 50, Math.round(v * t / 5)].map(x => x + LNG(' मीटर', ' m')),
      steps: [LNG('का × 5/18? 1 किमी = 1000 मी आणि 1 तास = 3600 सेकंद, म्हणून 1 किमी/तास = 1000 ÷ 3600 = 5/18 मी/से', 'Why × 5/18? 1 km = 1000 m and 1 hour = 3600 s, so 1 km/h = 1000 ÷ 3600 = 5/18 m/s'), `${v} × 5/18 = ${ms} ${LNG('मी/से', 'm/s')}`, LNG(`खांब ओलांडताना अंतर = गाडीची लांबी = ${ms} × ${t} = ${L} मी`, `To cross a pole the distance = length of the train = ${ms} × ${t} = ${L} m`)] });
  });
  form('m7train', (R) => {   // फलाट ओलांडणे → गाडीची लांबी
    const v = R.pick([36, 54, 72, 90]), ms = v * 5 / 18, t = R.ri(20, 60), P = R.pick([150, 200, 250, 300, 400]), L = ms * t - P; if (L < 80 || L > 600) return null;
    return mk(R, { q: LNG(`ताशी ${v} किमी वेगाने धावणारी आगगाडी ${P} मीटर लांबीचा फलाट ${t} सेकंदांत ओलांडते. तर आगगाडीची लांबी किती?`, `A train running at ${v} km/hr crosses a platform ${P} m long in ${t} seconds. What is the length of the train?`), a: L + LNG(' मीटर', ' m'), w: [ms * t, ms * t + P, L + 50, Math.abs(L - 50)].map(x => x + LNG(' मीटर', ' m')),
      steps: [LNG('का × 5/18? 1 किमी = 1000 मी आणि 1 तास = 3600 सेकंद, म्हणून 1 किमी/तास = 1000 ÷ 3600 = 5/18 मी/से', 'Why × 5/18? 1 km = 1000 m and 1 hour = 3600 s, so 1 km/h = 1000 ÷ 3600 = 5/18 m/s'), `${v} × 5/18 = ${ms} ${LNG('मी/से', 'm/s')}`, LNG(`एकूण अंतर = ${ms} × ${t} = ${ms * t} मी`, `Total distance = ${ms} × ${t} = ${ms * t} m`), LNG(`गाडी = ${ms * t} − ${P} = ${L} मी`, `Train = ${ms * t} − ${P} = ${L} m`)] });
  });
  form('m7train', (R, Lv) => {   // विरुद्ध दिशेने जाणाऱ्या दोन गाड्या
    if (Lv < 2) return null;
    const v1 = R.pick([36, 54, 72]), v2 = R.pick([18, 36, 54, 90]), ms = (v1 + v2) * 5 / 18, L1 = R.pick([100, 150, 200, 250]), L2 = R.pick([100, 150, 200, 300]), t = (L1 + L2) / ms; if (!Number.isInteger(t)) return null;
    return mk(R, { q: LNG(`${L1} मीटर व ${L2} मीटर लांबीच्या दोन आगगाड्या ताशी ${v1} किमी व ${v2} किमी वेगाने एकमेकींच्या विरुद्ध दिशेने धावत आहेत. त्या एकमेकींना किती सेकंदांत ओलांडतील?`, `Two trains ${L1} m and ${L2} m long are running in opposite directions at ${v1} km/hr and ${v2} km/hr. In how many seconds will they cross each other?`),
      a: t + LNG(' सेकंद', ' seconds'), w: [Math.round((L1 + L2) / (Math.abs(v1 - v2) * 5 / 18 || 1)), t * 2, Math.round(L1 / ms), t + 3].map(x => x + LNG(' सेकंद', ' seconds')),
      steps: [LNG(`विरुद्ध दिशा → सापेक्ष वेग = ${v1} + ${v2} = ${v1 + v2} किमी/तास = ${r2(ms)} मी/से`, `Opposite directions → relative speed = ${v1} + ${v2} = ${v1 + v2} km/hr = ${r2(ms)} m/s`), `(${L1} + ${L2}) ÷ ${r2(ms)} = ${t}`] });
  });
  form('m7boat', (R) => {   // प्रवाहासह व विरुद्ध वेगांवरून
    const b = R.ri(8, 20), s = R.ri(1, 6); if (s >= b) return null; const d = b + s, u = b - s, askS = R.r() < 0.5;
    return mk(R, { q: LNG(`एक नाव प्रवाहाच्या दिशेने ताशी ${d} किमी व प्रवाहाच्या विरुद्ध दिशेने ताशी ${u} किमी वेगाने जाते. तर ${askS ? 'प्रवाहाचा' : 'स्थिर पाण्यातील नावेचा'} वेग किती?`, `A boat goes downstream at ${d} km/hr and upstream at ${u} km/hr. What is the speed of ${askS ? 'the stream' : 'the boat in still water'}?`),
      a: (askS ? s : b) + LNG(' किमी/तास', ' km/hr'), w: [askS ? b : s, d - u, (d + u), askS ? s + 1 : b + 1].map(x => x + LNG(' किमी/तास', ' km/hr')),
      steps: [askS ? LNG(`प्रवाह = (${d} − ${u}) ÷ 2 = ${s}`, `Stream = (${d} − ${u}) ÷ 2 = ${s}`) : LNG(`नाव = (${d} + ${u}) ÷ 2 = ${b}`, `Boat = (${d} + ${u}) ÷ 2 = ${b}`)] });
  });
  form('m7timeAdd', (R) => {   // सुरुवात + कालावधी → पोहोचण्याची वेळ
    const h = R.ri(6, 14), m = R.pick([0, 15, 20, 30, 40, 45]), dh = R.ri(1, 6), dm = R.pick([10, 20, 25, 35, 40, 50]), e = h * 60 + m + dh * 60 + dm; if (e >= 24 * 60) return null;
    const E = HM(Math.floor(e / 60), e % 60);
    return mk(R, { q: LNG(`एक बस ${HM(h, m)} ला सुटते व ${dh} तास ${dm} मिनिटांनी पोहोचते. तर ती किती वाजता पोहोचेल?`, `A bus leaves at ${HM(h, m)} and takes ${dh} hr ${dm} min to reach. At what time will it reach?`), a: E,
      w: [HM(Math.floor((e - 60) / 60), e % 60), HM(Math.floor((e + 60) / 60) % 24, e % 60), HM(Math.floor(e / 60), (e + 10) % 60), HM(Math.floor((e + 12 * 60) / 60) % 24, e % 60)],
      steps: [`${HM(h, m)} + ${dh} ${LNG('तास', 'hr')} = ${HM(h + dh, m)}`, `+ ${dm} ${LNG('मि.', 'min')} = ${E}`] });
  });
  form('m7timeAdd', (R) => {   // दोन वेळांमधील कालावधी
    const h1 = R.ri(6, 11), m1 = R.pick([10, 15, 30, 40, 45]), h2 = R.ri(13, 20), m2 = R.pick([0, 5, 20, 25, 35, 50]), d = (h2 * 60 + m2) - (h1 * 60 + m1), f = (H, M) => LNG(`${H} तास ${M} मिनिटे`, `${H} hr ${M} min`);
    return mk(R, { q: LNG(`एक कार्यक्रम ${HM(h1, m1)} ला सुरू होऊन ${HM(h2, m2)} ला संपला. तर तो किती वेळ चालला?`, `A programme started at ${HM(h1, m1)} and ended at ${HM(h2, m2)}. How long did it last?`.replace('m.. ', 'm. ')), a: f(Math.floor(d / 60), d % 60),
      w: [f(Math.floor(d / 60) + 1, d % 60), f(Math.floor(d / 60) - 1, d % 60), f(h2 % 12 - h1 % 12 >= 0 ? h2 % 12 - h1 % 12 : 12 + h2 % 12 - h1 % 12, d % 60 ? 60 - d % 60 : 30), f(Math.floor(d / 60), (d + 20) % 60)],
      steps: [LNG(`${HM(h2, m2)} = ${h2}:${String(m2).padStart(2, '0')} (24 तासांच्या घड्याळात)`, `${HM(h2, m2)} = ${h2}:${String(m2).padStart(2, '0')} (24-hour clock)`), `${h2}:${String(m2).padStart(2, '0')} − ${h1}:${String(m1).padStart(2, '0')} = ${f(Math.floor(d / 60), d % 60)}`] });
  });
  // ── संख्याज्ञान, घातांक ──
  form('m7recur', (R) => {   // आवर्ती दशांश → अपूर्णांक
    const two = R.r() < 0.6, n = two ? R.ri(10, 98) : R.ri(1, 8); if (two && n % 11 === 0) return null;
    const d = two ? 99 : 9, g = gcd(n, d), s = two ? String(n).padStart(2, '0') : String(n);
    return mk(R, { q: LNG(`0.${s}${s}${s}… (${s} आवर्ती) हा अपूर्णांक रूपात कसा लिहाल?`, `How is 0.${s}${s}${s}… (${s} recurring) written as a fraction?`), a: `${n / g}/${d / g}`, w: [`${n}/${two ? 100 : 10}`, `${n}/${two ? 9 : 99}`, `${n / g}/${d / g + 1}`, `${n}/${two ? 999 : 90}`],
      steps: [LNG(`${two ? 'दोन' : 'एक'} अंक आवर्ती → छेद ${d}`, `${two ? 'Two digits' : 'One digit'} recurring → denominator ${d}`), `${n}/${d}${g > 1 ? ` = ${n / g}/${d / g}` : ''}`] });
  });
  form('m7sqFrac', (R) => {   // (a+b)(a−b) = a² − b²: 103 × 97
    const a = R.pick([20, 30, 40, 50, 60, 100]), b = R.ri(1, 9), x = a + b, y = a - b;
    return mk(R, { q: LNG(`${x} × ${y} = ?`, `${x} × ${y} = ?`), a: x * y, w: [x * y + b * b * 2, a * a + b * b, x * y - 10, x * y + 10], steps: [`(${a} + ${b})(${a} − ${b}) = ${a}² − ${b}²`, `${a * a} − ${b * b} = ${x * y}`] });
  });
  // ── फेरी 2: संख्याज्ञान, गुणोत्तर, अपूर्णांक, घनफळ, परिमिती, बुद्धिमत्ता ──
  form('m7between', (R) => {   // दोन परिमेय संख्यांमधील पूर्णांक किती
    const q1 = R.pick([3, 4, 5, 7]), q2 = R.pick([3, 4, 5, 7, 9]), a = -(R.ri(2, 9) * q1 + R.ri(1, q1 - 1)), b = R.ri(1, 9) * q2 + R.ri(1, q2 - 1);
    const lo = Math.ceil(a / q1), hi = Math.floor(b / q2), n = hi - lo + 1;
    return mk(R, { q: LNG(`${a}/${q1} व ${b}/${q2} या परिमेय संख्यांच्या दरम्यान किती पूर्णांक आहेत?`, `How many integers lie between the rational numbers ${a}/${q1} and ${b}/${q2}?`), a: n, w: [n + 1, n - 1, n + 2, hi - lo],
      steps: [`${a}/${q1} = ${r2(a / q1)}, ${b}/${q2} = ${r2(b / q2)}`, LNG(`पूर्णांक ${lo} ते ${hi} (शून्यासह) → ${n}`, `Integers ${lo} to ${hi} (with zero) → ${n}`)] });
  });
  form('m7inverse', (R) => {   // ऋण अपूर्णांकाचा गुणाकार व्यस्त व बेरीज व्यस्त
    const p = R.ri(2, 9), q = R.ri(2, 9); if (gcd(p, q) > 1 || p === q) return null;
    const mul = R.r() < 0.6;
    return mk(R, { q: LNG(`−${p}/${q} या संख्येचा ${mul ? 'गुणाकार' : 'बेरीज'} व्यस्त कोणता?`, `What is the ${mul ? 'multiplicative' : 'additive'} inverse of −${p}/${q}?`), a: mul ? `−${q}/${p}` : `${p}/${q}`, w: mul ? [`${q}/${p}`, `${p}/${q}`, `−${p}/${q}`, '1'] : [`−${q}/${p}`, `${q}/${p}`, `−${p}/${q}`, '0'],
      steps: [mul ? LNG(`गुणाकार व्यस्त: अंश-छेद अदलाबदल, चिन्ह तेच → −${q}/${p} (गुणाकार = 1)`, `Multiplicative inverse: swap numerator and denominator, same sign → −${q}/${p} (product = 1)`) : LNG(`बेरीज व्यस्त: फक्त चिन्ह बदला → ${p}/${q} (बेरीज = 0)`, `Additive inverse: change only the sign → ${p}/${q} (sum = 0)`)] });
  });
  form('m7ratioPct', (R) => {   // x : y वरून x हा y चे किती टक्के
    const b = R.pick([2, 4, 5, 8, 10, 20, 25]), a = R.ri(1, 3 * b); if (a === b || gcd(a, b) > 1) return null; const p = a * 100 / b; if (!Number.isInteger(p * 2)) return null;
    return mk(R, { q: LNG(`x : y = ${a} : ${b} असेल तर x ही y च्या किती टक्के आहे?`, `If x : y = ${a} : ${b}, then x is what percent of y?`), a: p + '%', w: [r2(b * 100 / a) + '%', (a + b) + '%', r2(a * 100 / (a + b)) + '%', (p + 10) + '%'],
      steps: [`x/y = ${a}/${b}`, `${a}/${b} × 100 = ${p}%`] });
  });
  form('m7birds', (R) => {   // वर्गात मुली p/q, मुले दिली → मुली
    const q = R.pick([3, 4, 5, 7, 8, 9]), p = R.ri(1, q - 1); if (gcd(p, q) > 1) return null; const k = R.ri(3, 8), boys = (q - p) * k, girls = p * k;
    return mk(R, { q: LNG(`एका वर्गातील विद्यार्थ्यांपैकी ${p}/${q} मुली आहेत. वर्गात ${boys} मुले आहेत. तर मुली किती?`, `${p}/${q} of the students in a class are girls. There are ${boys} boys in the class. How many girls are there?`), a: girls, w: [q * k, boys * p / q > 0 ? Math.round(boys * p / q) : girls + 2, girls + k, boys > girls ? boys - girls : boys],
      steps: [LNG(`मुले = 1 − ${p}/${q} = ${q - p}/${q} भाग = ${boys} → 1/${q} भाग = ${k}`, `Boys = 1 − ${p}/${q} = ${q - p}/${q} = ${boys} → 1/${q} part = ${k}`), LNG(`मुली = ${p} × ${k} = ${girls}`, `Girls = ${p} × ${k} = ${girls}`)] });
  });
  form('m7soil', (R) => {   // उलट: थराची जाडी दिली → रस्त्याची लांबी
    const l = R.pick([20, 25, 30, 40, 50]), b = R.pick([10, 15, 20, 25]), d = R.ri(2, 4), W_ = R.pick([5, 8, 10]), tc = R.pick([5, 10, 20, 25]), V = l * b * d, L = V / (W_ * tc / 100); if (!Number.isInteger(L)) return null;
    return mk(R, { q: LNG(`${l} मी लांब, ${b} मी रुंद व ${d} मी खोल खड्ड्यातील माती ${W_} मी रुंद रस्त्यावर ${tc} सेमी जाडीचा थर होईल अशी पसरली. तर किती मीटर लांबीचा रस्ता तयार होईल?`, `The soil from a pit ${l} m long, ${b} m wide and ${d} m deep is spread on a road ${W_} m wide in a layer ${tc} cm thick. How many metres of road will be covered?`),
      a: L, fmt: nf, w: [V / (W_ * tc), L / 10, L * 2, V / W_].map(x => Math.round(x)), steps: [LNG(`मातीचे घनफळ = ${l}×${b}×${d} = ${nf(V)} घमी`, `Volume of soil = ${l}×${b}×${d} = ${nf(V)} cu.m.`), LNG(`${tc} सेमी = ${tc / 100} मी`, `${tc} cm = ${tc / 100} m`), `${nf(V)} ÷ (${W_} × ${tc / 100}) = ${nf(L)}`] });
  });
  form('r7legs', (R) => {   // पाय डोक्यांच्या दुपटीपेक्षा k ने जास्त
    const c = R.ri(3, 15), h = R.ri(3, 20), heads = c + h, legs = 4 * c + 2 * h, extra = legs - 2 * heads;
    return mk(R, { q: LNG(`एका गोठ्यात गायी व कोंबड्या आहेत. त्यांच्या पायांची संख्या डोक्यांच्या संख्येच्या दुपटीपेक्षा ${extra} ने जास्त आहे. तर गायी किती?`, `In a farm there are cows and hens. The number of their legs is ${extra} more than twice the number of their heads. How many cows are there?`),
      a: c, w: [extra, c + 2, Math.max(1, c - 2), extra / 4 | 0 || c + 1], steps: [LNG('प्रत्येक डोक्याचे 2 पाय मोजले की उरलेले पाय फक्त गायींचे (प्रत्येकी 2 जादा)', 'Count 2 legs for every head; the extra legs belong only to cows (2 extra each)'), `${extra} ÷ 2 = ${c}`] });
  });
  form('r7score', (R) => {   // चुकीची उत्तरे किती
    const n = R.pick([20, 25, 30, 40]), p = R.pick([2, 3, 4]), m = 1, c = R.ri(Math.ceil(n / 2), n - 1), S_ = c * p - (n - c) * m;
    return mk(R, { q: LNG(`एका परीक्षेत ${n} प्रश्न आहेत. बरोबर उत्तराला ${p} गुण मिळतात व चुकीच्या उत्तराला 1 गुण कापला जातो. नेहाने सर्व प्रश्न सोडवून ${S_} गुण मिळवले. तर तिची किती उत्तरे चुकली?`, `A test has ${n} questions. ${p} marks are given for a right answer and 1 mark is cut for a wrong answer. Neha answered all the questions and got ${S_} marks. How many of her answers were wrong?`),
      a: n - c, w: [c, n - c + 1, n - c - 1 || n - c + 2, Math.round((p * n - S_) / p)], steps: [LNG(`सगळी बरोबर असती तर ${p * n} गुण`, `If all were right: ${p * n} marks`), LNG(`प्रत्येक चूक ${p} + 1 = ${p + 1} गुण कमी करते: (${p * n} − ${S_}) ÷ ${p + 1} = ${n - c}`, `Each wrong answer costs ${p} + 1 = ${p + 1}: (${p * n} − ${S_}) ÷ ${p + 1} = ${n - c}`)] });
  });
  // ── फेरी 2 ──
  // 2026 पेपर 1 प्र. 67: वर्तुळात ∠a, ∠b, ∠c, ∠d — तीन कोन एकाच कंसाने (जीवेने) केलेले परिघी कोन, एक वेगळ्या कंसाचा
  def('m7inscribed', 'आकृती: एकाच कंसातील परिघी कोन — वेगळा कोन', (R, Lv) => {
    const cx = 110, cy = 105, r = 80, P = d => [cx + r * Math.cos(d * Math.PI / 180), cy + r * Math.sin(d * Math.PI / 180)];
    const aA = R.ri(150, 168), aB = R.ri(15, 35), aC = R.pick([95, 105, 115]);   // A डावीकडे, B उजवीकडे खाली, C खाली (वेगळी जीवा AC)
    const tops = R.shuffle([222, 248, 274, 300, 326]).slice(0, 4).sort((x, y) => x - y), odd = R.ri(0, 3), L4 = ['a', 'b', 'c', 'd'];
    const A = P(aA), B = P(aB), C = P(aC);
    let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" ${INK}/>`;
    tops.forEach((d, i) => { const V = P(d), E = i === odd ? C : B; b += ln(V[0], V[1], A[0], A[1], 'stroke="#334155" stroke-width="1.4"') + ln(V[0], V[1], E[0], E[1], 'stroke="#334155" stroke-width="1.4"') + dot(V[0], V[1]);
      const mA = Math.atan2(A[1] - V[1], A[0] - V[0]), mE = Math.atan2(E[1] - V[1], E[0] - V[0]); let m = (mA + mE) / 2; if (Math.abs(mA - mE) > Math.PI) m += Math.PI;
      b += tx(V[0] + 17 * Math.cos(m), V[1] + 17 * Math.sin(m) + 4, L4[i], 'font-size="12" font-weight="700" fill="#b45309"'); });
    b += dot(A[0], A[1]) + dot(B[0], B[1]) + dot(C[0], C[1]) + tx(A[0] - 10, A[1] + 4, 'A', B7) + tx(B[0] + 10, B[1] + 4, 'B', B7) + tx(C[0], C[1] + 15, 'C', B7);
    const same = L4.filter((_, i) => i !== odd).map(x => '∠' + x).join(', ');
    return mk(R, { fig: svg(230, 215, b), q: LNG('आकृतीतील ∠a, ∠b, ∠c, ∠d यांपैकी कोणता कोन वेगळा आहे?', 'In the adjoining figure, out of ∠a, ∠b, ∠c, ∠d which angle is different?'), a: '∠' + L4[odd], w: L4.filter((_, i) => i !== odd).map(x => '∠' + x),
      steps: [LNG(`${same} हे तिन्ही जीवा AB समोरचे (कंस AB मधील) परिघी कोन → तिन्ही समान`, `${same} all stand on chord AB (arc AB) → they are equal`), LNG(`∠${L4[odd]} जीवा AC समोरचा कोन → वेगळा`, `∠${L4[odd]} stands on chord AC → different`)] });
  });
  // समांतर रेषा व छेदिका: कोनांच्या जोड्यांची नावे व बीजगणित
  form('m7parallel', (R) => {
    const k = R.pick(['alt', 'corr', 'co']), nm = { alt: LNG('व्युत्क्रम कोन', 'alternate angles'), corr: LNG('संगत कोन', 'corresponding angles'), co: LNG('आंतरकोन (छेदिकेच्या एकाच बाजूचे)', 'interior angles on the same side') }[k];
    const x = R.ri(8, 30), p = R.ri(2, 5), q = R.ri(p + 1, 7);
    let c1, c2;
    if (k === 'co') { const t = 180 - (p + q) * x; if (t < 10 || t > 120) return null; c1 = R.ri(0, t); c2 = t - c1; }
    else { c2 = R.ri(5, 40); c1 = (q - p) * x + c2; if (p * x + c1 >= 180) return null; }
    return mk(R, { q: LNG(`दोन समांतर रेषांना एका छेदिकेने छेदले आहे. (${p}x + ${c1})° व (${q}x + ${c2})° हे ${nm} आहेत. तर x = ?`, `Two parallel lines are cut by a transversal. (${p}x + ${c1})° and (${q}x + ${c2})° are ${nm}. Then x = ?`),
      a: x, w: [k === 'co' ? (c1 - c2) / (q - p) : (180 - c1 - c2) / (p + q)].map(v => (Number.isInteger(v) && v > 0 ? v : x + 3)).concat([x + 2, x - 2, x + 5]),
      steps: [k === 'co' ? LNG('आंतरकोनांची बेरीज 180°', 'Interior angles on the same side add up to 180°') : LNG(`${nm} समान असतात`, `${nm} are equal`), k === 'co' ? `${p}x + ${c1} + ${q}x + ${c2} = 180 → ${p + q}x = ${180 - c1 - c2} → x = ${x}` : `${p}x + ${c1} = ${q}x + ${c2} → ${q - p}x = ${c1 - c2} → x = ${x}`] });
  });
  // 2026 पेपर 2 प्र. 72: गटाशी जुळणारी आकृती — बाजू व आतील ठिपके यांचा नियम
  const polyDots = (n, dots, R) => {
    const cx = 45, cy = n === 3 ? 52 : 45, rr = n === 3 ? 44 : 38; let b = '';
    const pts = Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + 2 * Math.PI * i / n; return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; });
    b += pg(pts, 'fill="#fff" stroke="#222" stroke-width="1.8"');
    const rad = rr * Math.cos(Math.PI / n) * 0.8 - 3.5, spots = [];   // inside the inner circle of the polygon → every dot is inside the figure
    for (let t = 0; t < 600 && spots.length < dots; t++) { const a = R.r() * 2 * Math.PI, d = Math.sqrt(R.r()) * rad, s = [cx + d * Math.cos(a), cy + d * Math.sin(a)]; if (spots.every(o => Math.hypot(o[0] - s[0], o[1] - s[1]) > 8)) spots.push(s); }
    if (spots.length < dots) return null;
    spots.forEach(s => { b += `<circle cx="${r2(s[0])}" cy="${r2(s[1])}" r="3.2" fill="#fff" stroke="#222" stroke-width="1.2"/>`; });
    return b;
  };
  def('r7figGroup', 'आकृत्यांचा गट: जुळणारी आकृती (बाजू व ठिपके)', (R, Lv) => {
    const rule = Lv === 1 ? 'add' : R.pick(['add', 'add', 'dbl', 'sub']), k = rule === 'add' ? R.ri(1, 3) : 1;
    const f = n => rule === 'add' ? n + k : rule === 'dbl' ? 2 * n : n - 1, ruleTxt = rule === 'add' ? LNG(`ठिपके = बाजू + ${k}`, `dots = sides + ${k}`) : rule === 'dbl' ? LNG('ठिपके = बाजूंच्या दुप्पट', 'dots = twice the sides') : LNG('ठिपके = बाजू − 1', 'dots = sides − 1');
    const qs = R.shuffle([3, 4, 5, 6]).slice(0, 3), right = R.pick([5, 6, 7, 8].filter(n => !qs.includes(n)));
    const wrong = R.shuffle([3, 4, 5, 6, 7, 8]).slice(0, 3).map((n, i) => [n, f(n) + (i % 2 ? 1 : -1) * R.ri(1, 2)]).filter(([, d]) => d > 0);
    if (wrong.length < 3) return null;
    const opts = [[right, f(right)], ...wrong], draw = ([n, d]) => polyDots(n, d, R), parts = qs.map(n => draw([n, f(n)])), od = opts.map(draw);
    if (parts.some(x => !x) || od.some(x => !x) || f(right) > 14) return null;
    const qfig = svg(330, 95, parts.map((p, i) => `<g transform="translate(${i * 110 + 10},2)">${p}</g>`).join(''));
    const ofig = od.map(p => svg(92, 92, p));
    const lab = ([n, d]) => LNG(`${n} बाजू, ${d} ठिपके`, `${n} sides, ${d} dots`), A = lab(opts[0]);
    const order = [0, 1, 2, 3], o = mk(R, { fig: qfig, q: LNG('दिलेल्या आकृत्यांच्या गटाशी जुळणारी आकृती पर्यायांतून निवडा.', 'Find the figure that matches the given group.'), a: A, w: opts.slice(1).map(lab),
      steps: [LNG(`प्रश्न आकृत्या: ${qs.map(n => `${n} बाजू → ${f(n)} ठिपके`).join('; ')}`, `Question figures: ${qs.map(n => `${n} sides → ${f(n)} dots`).join('; ')}`), LNG(`नियम: ${ruleTxt}`, `Rule: ${ruleTxt}`), LNG(`${right} बाजू → ${f(right)} ठिपके हवेत`, `${right} sides → ${f(right)} dots needed`)] });
    if (!o) return null;
    o.ofig = {}; for (const L of 'ABCD') { const i = opts.findIndex(x => lab(x) === o.options[L]); o.ofig[L] = ofig[i]; }
    return o;
  });
  // 2026 पेपर 2 प्र. 56: अक्षरांपासून अर्थपूर्ण इंग्रजी शब्द → n वे अक्षर
  const ANAG = ['PENCIL', 'SCHOOL', 'MARKET', 'BRIDGE', 'CAMERA', 'WINDOW', 'MONKEY', 'RABBIT', 'JACKET', 'BOTTLE', 'BUTTER', 'DOCTOR', 'FAMILY', 'PURPLE', 'YELLOW', 'VENDOR', 'KITCHEN', 'TEACHER', 'FARMER', 'GUITAR', 'PLANET', 'CIRCLE', 'BUCKET', 'TOMATO', 'POTATO'];
  def('r7wordMake', 'अक्षरांपासून अर्थपूर्ण शब्द: n वे अक्षर', (R, Lv) => {
    const w = R.pick(ANAG), letters = R.shuffle(w.split('')); if (letters.join('') === w) return null;
    const right = R.r() < 0.4, k = R.ri(2, w.length - 1), i = right ? w.length - k : k - 1, a = w[i];
    if (w.split('').filter(c => c === a).length > 1) return null;
    return mk(R, { q: LNG(`${letters.join(', ')} या अक्षरांपासून एक अर्थपूर्ण इंग्रजी शब्द तयार करा. त्या शब्दात ${right ? 'उजवीकडून' : 'डावीकडून'} ${k} व्या स्थानी कोणते अक्षर येईल?`, `Make a meaningful word from the letters ${letters.join(', ')}. Which letter will be at the ${k}${k === 2 ? 'nd' : k === 3 ? 'rd' : 'th'} place from the ${right ? 'right' : 'left'}?`),
      a, w: [w[right ? i - 1 : i + 1], w[w.length - 1 - i], letters[i], letters[(i + 1) % letters.length], w[0], w[w.length - 1]].filter(c => c && c !== a),
      steps: [LNG(`शब्द: ${w}`, `Word: ${w}`), `${w.split('').map((c, j) => `${j + 1}-${c}`).join(' ')}`, LNG(`${right ? 'उजवीकडून' : 'डावीकडून'} ${k} वे → ${a}`, `${k} from the ${right ? 'right' : 'left'} → ${a}`)] });
  });

  // every type keeps its own form; the extra forms come in turn with it
  Object.entries(FORMS7).forEach(([key, fns]) => { const base = T[key].gen; T[key].gen = (R, L) => { const k = R.ri(0, fns.length); if (k === fns.length) return base(R, L); const q = fns[k](R, L || 2); return q ? addTrick(key, q) : base(R, L); }; });

  /* ───────────── lessons and paper weights ───────────── */
  const B = S.GROUPS[4]['बुद्धिमत्ता'];
  S.GROUPS[7] = {
    'गणित': [
      ['संख्याज्ञान व विभाज्यता', ['m7oddSum', 'm7recur', 'm7between', 'm7numLine', 'm7lcmOdd', 'm7greatest', 'm7divisible', 'm7cycStmt', 'm7stmt', 'm7inverse']],
      ['घातांक व वर्गमूळ', ['m7index', 'm7nested', 'm7sqFrac']],
      ['बैजिक राशी', ['m7identity', 'm7factor', 'm7perfect', 'm7polyDeg', 'm7polyAdd', 'm7value']],
      ['समीकरणे व गुणोत्तर', ['m7linear', 'm7ageRatio', 'm7ratioPct', 'm7share', 'm7coins', 'm7birds']],
      ['शेकडेवारी, नफा-तोटा, सूट', ['m7pctEq', 'm7priceSale', 'm7votes', 'm7mix', 'm7profit', 'm7disc', 'm7comm']],
      ['सरळव्याज, चक्रवाढव्याज, घसारा', ['m7si', 'm7ci', 'm7deprec']],
      ['सरासरी, काम-वेळ, वेग', ['m7avg', 'm7avgTable', 'm7workers', 'm7train', 'm7boat', 'm7timeAdd', 'm7unit']],
      ['भूमिती: कोन, त्रिकोण, चौकोन', ['m7inscribed', 'm7polygon', 'm7angles', 'm7parallel', 'm7triAngle', 'm7cyclic', 'm7pyth', 'm7lineStmt', 'm7quad']],
      ['क्षेत्रफळ, परिमिती, वर्तुळ', ['m7sqArea', 'm7road', 'm7circle', 'm7squareCircle', 'm7eqTri', 'm7perimCut']],
      ['घनफळ व पृष्ठफळ', ['m7solid', 'm7soil', 'm7tank', 'm7euler']],
      ['सांख्यिकी: स्तंभालेख, वृत्तालेख', ['m7graph', 'm7pie']],
    ],
    // 4थी चे प्रकार 7वी च्या पातळीवर (g7) + 7वी चे नवे प्रकार
    'बुद्धिमत्ता': B.map(([l, ks]) => [l, ks.filter(k => k !== 'behaviour')]).filter(([, ks]) => ks.length)
      .concat([['घड्याळ, गुण, डोकी-पाय', ['r7clock', 'r7score', 'r7legs']], ['घन रंगवणे व अक्षरमाला', ['r7cubePaint', 'r7alphaPos', 'r7triNum']], ['विधाने व शब्द मोजणी', ['r7syllog', 'r7words']]]),
  };
  // ब्लॉक 7-4: नवे प्रकार त्या त्या धड्यात (एका धड्यात अनेक प्रकार)
  [['वर्गीकरण', ['r7figGroup']], ['अक्षर-अंक', ['r7wordMake']],
   ['सहसंबंध', ['r7unitAnalogy', 'r7capital']], ['दिनदर्शिका व वय', ['m7ageRatio']], ['घड्याळ, गुण, डोकी-पाय', ['m7boat']],
   ['सांकेतिक भाषा', ['r7setCode', 'r7symCalc']], ['दिशा', ['r7headstand']], ['मालिका', ['r7rhythm']], ['अक्षर-अंक', ['r7groupLetters']], ['सहसंबंध', ['r7pyramid']], ['आकृती मोजणी', ['r7triQuad']]]
    .forEach(([l, ks]) => { const row = S.GROUPS[7]['बुद्धिमत्ता'].find(([n]) => n.startsWith(l)); if (row) ks.forEach(k => row[1].includes(k) || row[1].push(k)); });
  Object.assign(S.WEIGHT, {
    m7oddSum: 1, m7recur: 1, m7between: 1, m7numLine: 1, m7lcmOdd: 1, m7greatest: 1, m7divisible: 1, m7cycStmt: 1, m7stmt: 1, m7inverse: 1, m7index: 2, m7nested: 1, m7sqFrac: 1,
    m7identity: 2, m7factor: 2, m7perfect: 1, m7polyDeg: 1, m7polyAdd: 1, m7value: 1, m7linear: 2, m7ageRatio: 1, m7ratioPct: 1, m7share: 1, m7coins: 1, m7birds: 1,
    m7pctEq: 1, m7priceSale: 1, m7votes: 1, m7mix: 1, m7profit: 3, m7disc: 2, m7comm: 1, m7si: 2, m7ci: 2, m7deprec: 1, m7avg: 2, m7avgTable: 1, m7workers: 2, m7train: 1, m7boat: 1, m7timeAdd: 1, m7unit: 1,
    m7polygon: 1, m7angles: 2, m7parallel: 1, m7triAngle: 1, m7cyclic: 2, m7pyth: 2, m7lineStmt: 1, m7quad: 1, m7sqArea: 2, m7road: 1, m7circle: 2, m7squareCircle: 1, m7eqTri: 1, m7perimCut: 1,
    m7solid: 3, m7soil: 1, m7tank: 1, m7euler: 1, m7graph: 2, m7pie: 1,
    r7clock: 2, r7score: 1, r7legs: 1, r7cubePaint: 1, r7alphaPos: 2, r7triNum: 1, r7syllog: 2, r7words: 2,
    r7setCode: 2, r7symCalc: 1, r7headstand: 1, r7rhythm: 1, r7groupLetters: 1, r7pyramid: 2, r7triQuad: 1, r7unitAnalogy: 1, r7capital: 1, m7inscribed: 1, r7figGroup: 1, r7wordMake: 1 });
  /* ═════════════ 7वी बुद्धिमत्ता: मार्गदर्शक पुस्तकातील राहिलेले प्रकार (owner 2026-12-15) ═════════════
     आमचे स्वतःचे शब्द, वाक्ये, संख्या व आकृत्या — पुस्तक फक्त कोणते प्रकार येतात ते पाहण्यासाठी.
     late = धड्याच्या Test 1–4 मध्ये कधीच नाहीत; बाकी सर्व टेस्ट, सराव व पेपरमध्ये येतात. मराठी + English (सेमी = मराठी). */
  const BL7 = S.GROUPS[7]['बुद्धिमत्ता'];
  // the right option is always named in the explanation (just before the युक्ती line)
  const withAnsB = q => { if (!q) return q; const A = String(q.options[q.answer]); if (q.steps.join(' ').includes(A)) return q;
    const k = q.steps.findIndex(x => /युक्ती|Trick/.test(String(x))); q.steps.splice(k < 0 ? q.steps.length : k, 0, LNG(`उत्तर: ${A}`, `Answer: ${A}`)); return q; };
  const defB = (lesson, key, name, gen) => { def(key, name, (R, Lv) => withAnsB(gen(R, Lv))); T[key].late = 1; S.WEIGHT[key] = 1;
    const row = BL7.find(([n]) => n.startsWith(lesson)); if (!row) throw new Error('sch7 lesson ' + lesson); if (!row[1].includes(key)) row[1].push(key); };
  const TRB = (mr, en) => LNG('युक्ती: ' + mr, 'Trick: ' + en);
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', pl = c => ABC.indexOf(c) + 1, lp = n => ABC[(((n - 1) % 26) + 26) % 26];
  const DAYN = [['रविवार', 'Sunday'], ['सोमवार', 'Monday'], ['मंगळवार', 'Tuesday'], ['बुधवार', 'Wednesday'], ['गुरुवार', 'Thursday'], ['शुक्रवार', 'Friday'], ['शनिवार', 'Saturday']];
  const dn = i => LNG(...DAYN[((i % 7) + 7) % 7]);
  const MONB = [['जानेवारी', 'January'], ['फेब्रुवारी', 'February'], ['मार्च', 'March'], ['एप्रिल', 'April'], ['मे', 'May'], ['जून', 'June'], ['जुलै', 'July'], ['ऑगस्ट', 'August'], ['सप्टेंबर', 'September'], ['ऑक्टोबर', 'October'], ['नोव्हेंबर', 'November'], ['डिसेंबर', 'December']];
  const monB = i => LNG(...MONB[i]);
  const ordM = n => n + ({ 1: 'ला', 2: 'रा', 3: 'रा', 4: 'था' }[n] || 'वा'), ordF = n => n + ({ 1: 'ली', 2: 'री', 3: 'री', 4: 'थी' }[n] || 'वी'), ordO = n => n + ({ 1: 'ल्या', 2: 'ऱ्या', 3: 'ऱ्या', 4: 'थ्या' }[n] || 'व्या');   // शब्द / व्यक्ती (पुल्लिंगी), तपासणी (स्त्रीलिंगी), …च्या (सामान्यरूप)
  const C2 = n => n * (n - 1) / 2, C3 = n => n * (n - 1) * (n - 2) / 6;
  const gcdB = (a, b) => (b ? gcdB(b, a % b) : a);
  const CIRC = ['①', '②', '③', '④'];
  // options as pictures: pics[0] is the right one; every picture carries its own mark ①–④ (the mark moves with the picture)
  function picMk(R, o, pics, W, H) {
    const id = R.shuffle([0, 1, 2, 3]), lab = i => CIRC[id[i]];
    const q = mk(R, { fig: o.fig, q: o.q, a: lab(0), w: [1, 2, 3].map(lab), steps: o.steps(lab(0)) });
    if (!q) return null;
    q.ofig = {}; for (const L of 'ABCD') { const i = [0, 1, 2, 3].find(j => lab(j) === q.options[L]); q.ofig[L] = svg(W, H + 20, tx(W / 2, 15, lab(i), 'font-size="14" font-weight="700"') + `<g transform="translate(0,20)">${pics[i]}</g>`); }
    return q;
  }

  // ── वाक्ये (स्वतःची) — प्रत्येक वाक्यात प्रत्येक शब्द एकदाच ──
  const SENT7 = [
    ['आज सकाळी आमच्या शाळेत झाडे लावण्याचा मोठा कार्यक्रम झाला.', 'Every morning my grandfather walks to the old temple near our river.'],
    ['माझी लहान बहीण रोज संध्याकाळी बागेत फुलांना पाणी घालते.', 'The little girl painted a bright yellow sun on her school wall.'],
    ['पावसाळ्यात डोंगरावरून पांढरे शुभ्र धबधबे जोरात खाली कोसळतात.', 'During the rainy season many farmers plant rice in wet fields.'],
    ['आमच्या गावातील वाचनालयात नवीन गोष्टींची पुस्तके आली आहेत.', 'Our class teacher brought new story books for the reading corner.'],
    ['शेतकरी पहाटे उठून बैलांसह शेतावर नांगरणी करायला जातो.', 'A clever crow dropped small stones into the pot to drink water.'],
    ['सहलीला जाताना आम्ही बसमध्ये गाणी म्हणत खूप मजा केली.', 'We packed sandwiches and fruit before leaving for the picnic spot.'],
    ['आईने केलेले गरम पोहे खाऊन सगळे मित्र खेळायला गेले.', 'The busy market was full of colourful kites before Sankranti.'],
    ['रात्री आकाशात चमकणारे तारे पाहून छोटी मीना आनंदली.', 'My elder brother repairs broken bicycles in his small shop.'],
    ['नदीच्या काठावर बसून आजोबा आम्हाला जुन्या गोष्टी सांगत होते.', 'Tall coconut trees stood along the sandy beach near our village.'],
    ['वर्गातील प्रत्येक मुलाने स्वच्छतेची शपथ मोठ्याने घेतली.', 'After dinner we sat outside and counted the shining stars.'],
    ['उन्हाळ्याच्या सुट्टीत मामाच्या गावी पिकलेले आंबे खायला मिळतात.', 'The doctor advised him to drink more water every day.'],
    ['बाजारातून येताना बाबांनी ताजी फळे आणि भाज्या आणल्या.', 'Bright green parrots were eating ripe guavas in our garden.'],
  ];
  const wordsB = s => s.replace(/[.,!?"“”]/g, '').split(/\s+/).filter(Boolean);
  const numList = W => W.map((w, i) => `${i + 1}-${w}`).join(', ');

  defB('अक्षर-अंक', 'r7sentPos', 'वाक्यातील शब्दाचे स्थान — शेवटून n वा शब्द, त्याचा शेजारी, दोन शब्दांमधील शब्द', (R, Lv) => {
    const si = R.ri(0, SENT7.length - 1), s = LNG(...SENT7[si]), W = wordsB(s), n = W.length, nb = SENT7[si].map(x => wordsB(x).length), nmin = Math.min(...nb);   // limits from both languages → the same draws, the same answer letter
    if (new Set(W.map(w => w.toLowerCase())).size !== n) return null;
    const f = Lv === 1 ? R.pick([1, 2]) : R.ri(1, 4), st0 = LNG(`शब्दांना क्रमांक: ${numList(W)}`, `Number the words: ${numList(W)}`);
    if (f <= 2) {
      const fromR = f === 1, k0 = R.ri(2, nmin - 2), i = fromR ? n - k0 : k0 - 1, k = Lv === 1 ? 1 : R.ri(1, 2), toL = R.r() < 0.5, j = toL ? i - k : i + k;
      if (nb.some(m => { const ii = fromR ? m - k0 : k0 - 1, jj = toL ? ii - k : ii + k; return jj < 0 || jj >= m; })) return null;
      const sideM = fromR ? 'उजवीकडून (शेवटून)' : 'डावीकडून', sideE = fromR ? 'from the right (end)' : 'from the left';
      const qm = `खालील वाक्यात ${sideM} ${ordO(k0)} शब्दाच्या ${toL ? 'डावीकडे' : 'उजवीकडे'} ${k === 1 ? 'लगेच असलेला' : 'दुसरा'} शब्द कोणता?\n"${s}"`;
      const qe = `In the sentence below, which word is ${k === 1 ? 'just' : 'second'} to the ${toL ? 'left' : 'right'} of the ${ordEn(k0)} word ${sideE}?\n"${s}"`;
      const other = toL ? i + k : i - k;
      return mk(R, { q: LNG(qm, qe), a: W[j], w: [W[i], W[other], W[n - 1 - i], W[j - 1], W[j + 1], W[n - 1 - j]].filter(Boolean),
        steps: [st0, LNG(`${sideM} ${ordM(k0)} शब्द = ${W[i]} (डावीकडून ${ordM(i + 1)})`, `The ${ordEn(k0)} word ${sideE} = ${W[i]} (${ordEn(i + 1)} from the left)`),
          LNG(`त्याच्या ${toL ? 'डावीकडे' : 'उजवीकडे'} ${k} जागा → ${ordM(j + 1)} शब्द = ${W[j]}`, `${k} place${k > 1 ? 's' : ''} to its ${toL ? 'left' : 'right'} → word ${j + 1} = ${W[j]}`),
          TRB('उजवीकडून n वा शब्द = डावीकडून (एकूण शब्द − n + 1) वा; मग डावीकडे म्हणजे क्रमांक कमी, उजवीकडे म्हणजे क्रमांक जास्त', 'the n-th word from the right = the (total − n + 1)-th from the left; to the left means a smaller number, to the right a bigger one')] });
    }
    if (f === 3) {
      const i = R.ri(1, nmin - 2), fromR = R.r() < 0.5, a = fromR ? n - i : i + 1;
      return mk(R, { q: LNG(`खालील वाक्यात "${W[i]}" हा शब्द ${fromR ? 'उजवीकडून (शेवटून)' : 'डावीकडून'} कितवा आहे?\n"${s}"`, `In the sentence below, what is the position of the word "${W[i]}" ${fromR ? 'from the right (end)' : 'from the left'}?\n"${s}"`),
        a, w: [fromR ? i + 1 : n - i, a + 1, a - 1, n],
        steps: [st0, LNG(`"${W[i]}" डावीकडून ${ordM(i + 1)}; एकूण शब्द ${n}`, `"${W[i]}" is ${ordEn(i + 1)} from the left; total words ${n}`), fromR ? LNG(`उजवीकडून = ${n} − ${i + 1} + 1 = ${a}`, `From the right = ${n} − ${i + 1} + 1 = ${a}`) : LNG(`डावीकडून = ${a}`, `From the left = ${a}`),
          TRB('डावीकडून + उजवीकडून = एकूण + 1', 'position from the left + position from the right = total + 1')] });
    }
    const x = R.ri(0, nmin - 5), y = R.ri(x + 3, nmin - 1), b = y - x - 1;
    return mk(R, { q: LNG(`खालील वाक्यात "${W[x]}" आणि "${W[y]}" या दोन शब्दांच्या मध्ये किती शब्द आहेत?\n"${s}"`, `In the sentence below, how many words are there between "${W[x]}" and "${W[y]}"?\n"${s}"`),
      a: b, w: [b + 1, b + 2, n - b - 2, b - 1].filter(v => v > 0),
      steps: [st0, LNG(`"${W[x]}" = ${x + 1}, "${W[y]}" = ${y + 1}`, `"${W[x]}" = ${x + 1}, "${W[y]}" = ${y + 1}`), LNG(`मधले शब्द = ${y + 1} − ${x + 1} − 1 = ${b}`, `Words between = ${y + 1} − ${x + 1} − 1 = ${b}`),
        TRB('दोन क्रमांकांमधील शब्द = मोठा क्रमांक − लहान क्रमांक − 1', 'words between two places = bigger number − smaller number − 1')] });
  });

  const AKS7 = /(?:[क-हक़-य़]़?(?:्‍?[क-हक़-य़]़?)*[ा-ौ]?|[अ-औ])[ँ-ः]?/g;
  const akB = w => w.replace(/[^ऀ-ॿ‍]/g, '').match(AKS7) || [];
  const CNT7 = [
    ['दोन अक्षरी', w => akB(w).length === 2, '4-letter', w => w.length === 4],
    ['तीन अक्षरी', w => akB(w).length === 3, 'vowel-first (a, e, i, o, u)', w => /^[aeiou]/i.test(w)],
    ['जोडाक्षर असलेले', w => /[क-ह]्[क-ह]/.test(w), 'double-letter (ee, ll, oo …)', w => /(.)\1/i.test(w)],
    ['अनुस्वार (ं) असलेले', w => w.includes('ं'), 'long (more than 5 letters)', w => w.length > 5],
  ];
  defB('अक्षर-अंक', 'r7sentCount', 'वाक्यातील शब्द मोजणी — दोन/तीन अक्षरी, जोडाक्षर, अनुस्वार असलेले शब्द', (R, Lv) => {
    const si = R.ri(0, SENT7.length - 1), s = LNG(...SENT7[si]), W = wordsB(s), t = CNT7[R.ri(0, Lv === 1 ? 1 : 3)];
    if (!wordsB(SENT7[si][0]).filter(t[1]).length || !wordsB(SENT7[si][1]).filter(t[3]).length) return null;
    const en = S.lang === 'en', fit = W.filter(en ? t[3] : t[1]), n = fit.length, nm = en ? t[2] : t[0];
    if (!n) return null;
    const show = w => en ? w : `${w} (${akB(w).join(' + ')})`;
    return mk(R, { q: LNG(`खालील वाक्यात ${nm} शब्द किती आहेत?\n"${s}"`, `How many ${nm} words are there in the sentence below?\n"${s}"`), a: n, w: [n + 1, n + 2, n + 3, n - 1, W.length].filter(v => v > 0),
      steps: [LNG(`${nm} शब्द: ${fit.map(show).join(', ')}`, `${nm} words: ${fit.map(show).join(', ')}`), LNG(`एकूण = ${n}`, `Total = ${n}`),
        TRB('प्रत्येक शब्द एकदाच पाहा आणि जुळणाऱ्या शब्दावर खूण करत मोजा — अक्षर मोजताना जोडाक्षर म्हणजे एकच अक्षर', 'go through the words one by one and tick each one that fits, then count the ticks')] });
  });

  // ── अक्षरे / अक्षरमाला क्रमाने लावा → शब्द ओळखा ──
  const JCAT = [['फळ', 'fruit'], ['पक्षी', 'bird'], ['प्राणी', 'animal'], ['वाद्य', 'musical instrument'], ['फूल', 'flower'], ['भाजी', 'vegetable'], ['वाहन', 'vehicle']];
  const JMR = [
    ['अ न न स', 'डा ळिं ब', 'क लिं ग ड', 'सी ता फ ळ', 'रा म फ ळ', 'अं जी र'],
    ['क बू त र', 'पो प ट', 'चि म णी', 'का व ळा', 'ग रु ड', 'को कि ळा'],
    ['ह रि ण', 'का स व', 'जि रा फ', 'मा क ड', 'उं दी र', 'ब क री'],
    ['त ब ला', 'बा स री', 'स ता र', 'ढो ल की', 'स न ई', 'मृ दं ग'],
    ['गु ला ब', 'मो ग रा', 'क म ळ', 'जा स्वं द', 'शे वं ती', 'सू र्य फू ल'],
    ['भो प ळा', 'गा ज र', 'का र ले', 'टो मॅ टो', 'पा ल क', 'वा टा णा'],
    ['वि मा न', 'सा य क ल', 'मो टा र', 'ज हा ज', 'आ ग गा डी', 'रॉ के ट'],
  ].map(r => r.map(w => w.split(' ')));
  const JEN = [['GUAVA', 'BANANA', 'CHERRY', 'PAPAYA', 'ORANGE', 'LEMON'], ['PARROT', 'PIGEON', 'SPARROW', 'EAGLE', 'PEACOCK', 'OSTRICH'], ['MONKEY', 'RABBIT', 'DONKEY', 'TIGER', 'ZEBRA', 'GIRAFFE'],
    ['GUITAR', 'VIOLIN', 'TRUMPET', 'FLUTE', 'PIANO', 'DRUM'], ['LOTUS', 'TULIP', 'JASMINE', 'DAISY', 'LILY', 'MARIGOLD'], ['CARROT', 'POTATO', 'TOMATO', 'CABBAGE', 'ONION', 'PUMPKIN'], ['BICYCLE', 'TRACTOR', 'SCOOTER', 'TRUCK', 'JEEP', 'TRAIN']].map(r => r.map(w => w.split('')));
  defB('अक्षर-अंक', 'r7jumble', 'अक्षरे योग्य क्रमाने लावून शब्द — तो कशाचे नाव, पहिले / शेवटचे अक्षर', (R, Lv) => {
    const c = R.ri(0, 6), i = R.ri(0, 5), R2 = S.tools(R.ri(1, 1e9)), en = S.lang === 'en', B = en ? JEN : JMR, w = B[c][i], word = w.join('');   // R2: the draws that depend on the word (same main draws in मराठी and English)
    const key = a => a.slice().sort().join('|');
    if ([JMR, JEN].some(Bk => Bk.some((r, ci) => r.some((x, xi) => (ci !== c || xi !== i) && key(x) === key(Bk[c][i]))))) return null;
    let mix = R2.shuffle(w); for (let z = 0; z < 30 && mix.join('') === word; z++) mix = R2.shuffle(w);
    const sep = en ? ', ' : ', ', head = LNG(`'${mix.join(sep)}' ही अक्षरे योग्य क्रमाने लावून अर्थपूर्ण शब्द तयार करा.`, `Arrange the letters '${mix.join(sep)}' to make a meaningful word.`);
    const st1 = LNG(`योग्य क्रम: ${w.join(' + ')} = ${word}`, `Right order: ${word}`), f = Lv === 1 ? 0 : R.ri(0, 2);
    if (f === 0) {
      const others = R2.shuffle([0, 1, 2, 3, 4, 5, 6].filter(x => x !== c)).slice(0, 3);
      return mk(R, { q: head + LNG(' तो शब्द कशाचे नाव आहे?', ' What is it the name of?'), a: LNG(...JCAT[c]), w: others.map(x => LNG(...JCAT[x])),
        steps: [st1, LNG(`${word} हे एका ${JCAT[c][0]}चे नाव आहे`, `${word} is a ${JCAT[c][1]}`), TRB('आधी सुरुवातीचे अक्षर शोधा (जे शब्दाच्या सुरुवातीला येऊ शकते), मग उरलेली अक्षरे जोडून पाहा', 'first find a letter that can start the word, then try joining the rest')] });
    }
    const last = f === 2, a = last ? w[w.length - 1] : w[0], okW = x => { const b = last ? x[x.length - 1] : x[0]; return x.filter(y => y === b).length === 1 && new Set(x.filter(y => y !== b)).size >= 3; };
    if (!okW(JMR[c][i]) || !okW(JEN[c][i])) return null;
    return mk(R, { q: head + LNG(` त्या शब्दाचे ${last ? 'शेवटचे' : 'पहिले'} अक्षर कोणते?`, ` What is the ${last ? 'last' : 'first'} letter of that word?`), a, w: R2.shuffle(w.filter(x => x !== a)),
      steps: [st1, LNG(`${last ? 'शेवटचे' : 'पहिले'} अक्षर = ${a}`, `${last ? 'Last' : 'First'} letter = ${a}`), TRB('शब्द पूर्ण बनवल्याशिवाय उत्तर निवडू नका — दिलेल्या क्रमातील पहिले अक्षर हे उत्तर नसते', 'make the whole word first — the first letter in the jumbled list is usually not the answer')] });
  });

  // ── संख्या सहसंबंध: दोन उदाहरण-जोड्या → नियम ──
  const isPrB = n => { if (n < 2 || !Number.isInteger(n)) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  const nextPrB = n => { let m = Math.floor(n) + 1; while (!isPrB(m)) m++; return m; };
  const dsB = n => String(n).split('').reduce((s, d) => s + +d, 0);
  const NAR7 = [
    { f: a => a * (a - 1), d: R => R.ri(5, 19), mr: 'संख्या × (संख्या − 1)', en: 'number × (number − 1)', ex: a => `${a} × ${a - 1} = ${a * (a - 1)}` },
    { f: a => a * (a + 1), d: R => R.ri(5, 19), mr: 'संख्या × (संख्या + 1)', en: 'number × (number + 1)', ex: a => `${a} × ${a + 1} = ${a * (a + 1)}` },
    { f: a => a * a + 1, d: R => R.ri(4, 20), mr: 'संख्येचा वर्ग + 1', en: 'square of the number + 1', ex: a => `${a}² + 1 = ${a * a + 1}` },
    { f: a => a ** 3, d: R => R.ri(3, 12), mr: 'संख्येचा घन', en: 'cube of the number', ex: a => `${a}³ = ${a ** 3}` },
    { f: a => nextPrB(a), d: R => R.pick([7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89]), mr: 'पुढची मूळ संख्या', en: 'the next prime number', ex: a => LNG(`${a} नंतरची मूळ संख्या ${nextPrB(a)}`, `the prime after ${a} is ${nextPrB(a)}`) },
    { f: a => dsB(a) ** 3, d: R => { const s = R.ri(2, 6), x = R.ri(1, s); return 10 * x + (s - x); }, mr: '(अंकांची बेरीज)³', en: '(sum of the digits)³', ex: a => `(${String(a).split('').join(' + ')})³ = ${dsB(a)}³ = ${dsB(a) ** 3}` },
    { f: a => Math.sqrt(a), d: R => R.ri(11, 25) ** 2, mr: 'संख्येचे वर्गमूळ', en: 'square root of the number', ex: a => `√${a} = ${Math.sqrt(a)}` },
  ];
  defB('सहसंबंध', 'r7numAnalogy2', 'संख्या सहसंबंध — n(n−1), वर्ग+1, घन, पुढची मूळ संख्या, (अंकबेरीज)³, वर्गमूळ', (R, Lv) => {
    const ri = R.ri(0, NAR7.length - 1), r = NAR7[ri], a1 = r.d(R), a2 = r.d(R), c = r.d(R);
    if (new Set([a1, a2, c]).size < 3) return null;
    const b1 = r.f(a1), b2 = r.f(a2), ans = r.f(c);
    if (b1 === b2 || !Number.isInteger(ans)) return null;
    // the two examples must fit only this rule (also not "add k" or "times k")
    if (NAR7.some((o, j) => j !== ri && o.f(a1) === b1 && o.f(a2) === b2) || b1 - a1 === b2 - a2 || b1 * a2 === b2 * a1) return null;
    const w = NAR7.map(o => o.f(c)).filter(v => Number.isInteger(v) && v > 0 && v !== ans).concat([ans + 1, ans - 1, ans + c, ans + 2]);
    return mk(R, { q: LNG(`पहिल्या दोन जोड्यांतील संबंध ओळखा आणि ? च्या जागी योग्य संख्या निवडा.\n${a1} : ${b1} :: ${a2} : ${b2} :: ${c} : ?`, `Find the relation in the first two pairs and choose the number for ?.\n${a1} : ${b1} :: ${a2} : ${b2} :: ${c} : ?`),
      a: ans, w: R.shuffle(w.slice(0, -4)).concat(w.slice(-4)),
      steps: [r.ex(a1), r.ex(a2), LNG(`नियम: ${r.mr}`, `Rule: ${r.en}`), r.ex(c), TRB('एकाच जोडीवर थांबू नका — नियम दोन्ही जोड्यांना लागू पडतो का ते तपासा (बेरीज, गुणाकार, वर्ग, घन, मूळ संख्या)', 'do not stop at one pair — check that the rule fits both pairs (add, multiply, square, cube, prime)')] });
  });

  // ── अक्षर सहसंबंध: विरुद्ध अक्षर, प्रत्येक अक्षराला वेगळी उडी, उलटा क्रम + उडी, स्थानांची बेरीज ──
  const oppW = w => w.split('').map(c => lp(27 - pl(c))).join('');
  const revW = w => w.split('').reverse().join('');
  const vecOf = (x, y) => x.split('').map((c, i) => ((pl(y[i]) - pl(c)) % 26 + 26) % 26);
  const shW = (w, v) => w.split('').map((c, i) => lp(pl(c) + v[i % v.length])).join('');
  const sumW = w => w.split('').reduce((s, c) => s + pl(c), 0);
  const sgn = v => (v > 13 ? `−${26 - v}` : `+${v}`);
  defB('सहसंबंध', 'r7letterAnalogy2', 'अक्षर सहसंबंध — विरुद्ध अक्षर (A↔Z), प्रत्येक अक्षराला वेगळी उडी, उलटा क्रम, स्थानांची बेरीज', (R, Lv) => {
    const m = Lv === 3 ? 4 : 3, rule = R.pick(Lv === 1 ? ['opp', 'vec'] : ['opp', 'vec', 'rev', 'sum']);
    const word = () => R.shuffle(ABC.split('')).slice(0, m).join(''), x1 = word(), x2 = word(), c = word();
    let v = Array.from({ length: m }, () => R.pick([1, 2, 3, 25, 24])); if (new Set(v).size < 2) return null;
    const k = R.ri(1, 3);
    const f = { opp: oppW, vec: w => shW(w, v), rev: w => shW(revW(w), [k]), sum: w => String(sumW(w)) }[rule];
    const y1 = f(x1), y2 = f(x2), ans = f(c);
    const fits = { opp: () => oppW(x1) === y1 && oppW(x2) === y2, vec: () => rule !== 'sum' && vecOf(x1, y1).join() === vecOf(x2, y2).join(),
      rev: () => rule !== 'sum' && [x1, x2].every((x, j) => { const y = j ? y2 : y1, d = vecOf(revW(x), y); return d.every(e => e === d[0]); }) && vecOf(revW(x1), y1)[0] === vecOf(revW(x2), y2)[0] };
    if (Object.keys(fits).some(o => o !== rule && fits[o]())) return null;
    const one = (w, i, d) => w.slice(0, i) + lp(pl(w[i]) + d) + w.slice(i + 1);
    const w = rule === 'sum' ? [+ans + 1, +ans - 1, +ans + 2, sumW(oppW(c)), +ans - 2].map(String)
      : uniq([oppW(c), shW(c, vecOf(x1, y1)), shW(revW(c), [k]), revW(ans), shW(c, [1]), one(ans, R.ri(0, m - 1), 1), one(ans, R.ri(0, m - 1), -1)]).filter(x => x !== ans);
    const exp = { opp: [LNG('प्रत्येक अक्षराच्या जागी त्याचे विरुद्ध अक्षर (A↔Z, B↔Y …): स्थान + विरुद्धाचे स्थान = 27', 'Each letter becomes its opposite letter (A↔Z, B↔Y …): place + opposite place = 27')],
      vec: [LNG(`प्रत्येक स्थानाची उडी: ${v.map(sgn).join(', ')} (दोन्ही जोड्यांत तीच)`, `Jump at each place: ${v.map(sgn).join(', ')} (the same in both pairs)`)],
      rev: [LNG(`आधी अक्षरे उलट्या क्रमाने, मग प्रत्येक अक्षर +${k}`, `First the letters in reverse order, then every letter +${k}`), `${x1} → ${revW(x1)} → ${y1}`],
      sum: [LNG('अक्षरांच्या स्थानांची बेरीज', 'Sum of the places of the letters'), `${x1}: ${x1.split('').map(pl).join(' + ')} = ${y1}`] }[rule];
    const last = rule === 'sum' ? `${c}: ${c.split('').map(pl).join(' + ')} = ${ans}` : rule === 'rev' ? `${c} → ${revW(c)} → ${ans}` : `${c} → ${ans}`;
    return mk(R, { q: LNG(`पहिल्या दोन जोड्यांतील संबंध ओळखा आणि ? च्या जागी योग्य पर्याय निवडा.\n${x1} : ${y1} :: ${x2} : ${y2} :: ${c} : ?`, `Find the relation in the first two pairs and choose the right option for ?.\n${x1} : ${y1} :: ${x2} : ${y2} :: ${c} : ?`),
      a: ans, w, steps: [...exp, last, TRB('A ते Z ला 1 ते 26 क्रमांक लिहा; प्रत्येक स्थानाची उडी दोन्ही जोड्यांत तपासा — सर्व स्थानांची बेरीज 27 आली तर विरुद्ध अक्षरे', 'write 1–26 under A–Z; check the jump at every place in both pairs — if the places always add up to 27, the letters are opposites')] });
  });

  // ── शब्द सहसंबंध: नवीन संबंध (समानार्थी, समूह, रत्न-रंग, महोत्सव-वर्षे, दिन-दिनांक, प्रमुख-संस्था, व्यक्ती-साधन, प्राणी-आवाज) ──
  const WREL7 = [
    { mr: 'रत्न व त्याचा रंग', en: 'a gem and its colour', sym: 0, p: [['पाचू', 'हिरवा', 'Emerald', 'green'], ['माणिक', 'लाल', 'Ruby', 'red'], ['नीलम', 'निळा', 'Sapphire', 'blue'], ['पुष्कराज', 'पिवळा', 'Topaz', 'yellow'], ['मोती', 'पांढरा', 'Pearl', 'white']] },
    { mr: 'महोत्सव व वर्षे', en: 'a jubilee and its years', sym: 0, p: [['रौप्य महोत्सव', '25 वर्षे', 'Silver jubilee', '25 years'], ['सुवर्ण महोत्सव', '50 वर्षे', 'Golden jubilee', '50 years'], ['हीरक महोत्सव', '60 वर्षे', 'Diamond jubilee', '60 years'], ['शताब्दी', '100 वर्षे', 'Centenary', '100 years']] },
    { mr: 'दिन व दिनांक', en: 'a special day and its date', sym: 0, p: [['शिक्षक दिन', '5 सप्टेंबर', "Teachers' Day", '5 September'], ['बालदिन', '14 नोव्हेंबर', "Children's Day", '14 November'], ['स्वातंत्र्य दिन', '15 ऑगस्ट', 'Independence Day', '15 August'],
      ['प्रजासत्ताक दिन', '26 जानेवारी', 'Republic Day', '26 January'], ['महाराष्ट्र दिन', '1 मे', 'Maharashtra Day', '1 May'], ['गांधी जयंती', '2 ऑक्टोबर', 'Gandhi Jayanti', '2 October'], ['जागतिक पर्यावरण दिन', '5 जून', 'World Environment Day', '5 June'], ['राष्ट्रीय विज्ञान दिन', '28 फेब्रुवारी', 'National Science Day', '28 February']] },
    { mr: 'प्रमुख व संस्था', en: 'a head and the body he or she leads', sym: 0, p: [['मुख्याध्यापक', 'शाळा', 'Headmaster', 'school'], ['सरपंच', 'ग्रामपंचायत', 'Sarpanch', 'gram panchayat'], ['महापौर', 'महानगरपालिका', 'Mayor', 'municipal corporation'], ['कुलगुरू', 'विद्यापीठ', 'Vice-chancellor', 'university'], ['कर्णधार', 'संघ', 'Captain', 'team'], ['मुख्यमंत्री', 'राज्य', 'Chief Minister', 'state']] },
    { mr: 'व्यक्ती व तिचे साधन', en: 'a worker and his or her tool', sym: 0, p: [['शेतकरी', 'नांगर', 'Farmer', 'plough'], ['सुतार', 'करवत', 'Carpenter', 'saw'], ['शिंपी', 'सुई', 'Tailor', 'needle'], ['लोहार', 'ऐरण', 'Blacksmith', 'anvil'], ['चित्रकार', 'कुंचला', 'Painter', 'brush'], ['डॉक्टर', 'स्टेथोस्कोप', 'Doctor', 'stethoscope'], ['लेखक', 'लेखणी', 'Writer', 'pen']] },
    { mr: 'प्राणी व त्याचा आवाज', en: 'an animal and its sound', sym: 0, p: [['गाय', 'हंबरणे', 'Cow', 'moo'], ['कुत्रा', 'भुंकणे', 'Dog', 'bark'], ['सिंह', 'गर्जना', 'Lion', 'roar'], ['घोडा', 'खिंकाळणे', 'Horse', 'neigh'], ['हत्ती', 'चीत्कार', 'Elephant', 'trumpet'], ['बेडूक', 'डरांव डरांव', 'Frog', 'croak'], ['साप', 'फुत्कार', 'Snake', 'hiss']] },
    { mr: 'वस्तू व त्यांचा समूह', en: 'things and the word for their group', sym: 0, p: [['पक्षी', 'थवा', 'Birds', 'flock'], ['गुरे', 'कळप', 'Cattle', 'herd'], ['फुले', 'गुच्छ', 'Flowers', 'bouquet'], ['केळी', 'घड', 'Bananas', 'bunch'], ['मधमाश्या', 'मोहोळ', 'Bees', 'swarm'], ['जहाजे', 'ताफा', 'Ships', 'fleet'], ['उंट', 'तांडा', 'Camels', 'caravan']] },
    { mr: 'समानार्थी शब्द', en: 'words with the same meaning', sym: 1, p: [['सूर्य', 'रवी', 'Big', 'large'], ['पाणी', 'नीर', 'Quick', 'fast'], ['ढग', 'मेघ', 'Begin', 'start'], ['कमळ', 'पंकज', 'Gift', 'present'], ['डोंगर', 'पर्वत', 'Close', 'shut'], ['आकाश', 'गगन', 'Reply', 'answer'], ['वारा', 'पवन', 'Glad', 'happy'], ['रात्र', 'निशा', 'Little', 'small']] },
  ];
  defB('सहसंबंध', 'r7wordAnalogy2', 'शब्द सहसंबंध — रत्न-रंग, महोत्सव-वर्षे, दिन-दिनांक, प्रमुख-संस्था, व्यक्ती-साधन, प्राणी-आवाज, समूह, समानार्थी', (R, Lv) => {
    const ri = R.ri(0, WREL7.length - 1), rel = WREL7[ri], [i, j] = R.shuffle([...rel.p.keys()]).slice(0, 2), P = rel.p[i], Q = rel.p[j];
    const A = LNG(P[0], P[2]), B = LNG(P[1], P[3]), C = LNG(Q[0], Q[2]), D = LNG(Q[1], Q[3]), relT = LNG(rel.mr, rel.en);
    const tr = TRB('पहिल्या जोडीचे नाते एका वाक्यात सांगा ("… चा रंग … असतो") आणि तेच वाक्य दुसऱ्या जोडीला लावा', 'say the first pair in one sentence ("the colour of … is …") and use the same sentence for the second pair');
    if (Lv === 1 || R.r() < 0.5) {
      const w = rel.p.filter((_, x) => x !== j && x !== i).map(p => LNG(p[1], p[3])).concat([A]);
      return mk(R, { q: LNG(`${A} : ${B} :: ${C} : ?`, `${A} : ${B} :: ${C} : ?`), a: D, w: R.shuffle(w.slice(0, -1)).concat(w.slice(-1)),
        steps: [LNG(`${A} : ${B} — नाते: ${relT}`, `${A} : ${B} — relation: ${relT}`), LNG(`त्याचप्रमाणे ${C} : ${D}`, `In the same way ${C} : ${D}`), tr] });
    }
    const others = R.shuffle(WREL7.map((_, x) => x).filter(x => x !== ri)).slice(0, 3).map(x => R.pick(WREL7[x].p)).map(p => `${LNG(p[0], p[2])} : ${LNG(p[1], p[3])}`);
    const w = (rel.sym ? [] : [`${D} : ${C}`]).concat(others);
    return mk(R, { q: LNG(`'${A} : ${B}' या जोडीसारखा संबंध असलेली जोडी कोणती?`, `Which pair has the same relation as '${A} : ${B}'?`), a: `${C} : ${D}`, w,
      steps: [LNG(`${A} : ${B} — नाते: ${relT}`, `${A} : ${B} — relation: ${relT}`), LNG(`${C} : ${D} — हेच नाते`, `${C} : ${D} — the same relation`), ...(rel.sym ? [] : [LNG(`${D} : ${C} मध्ये क्रम उलटा आहे`, `${D} : ${C} has the order reversed`)]), tr] });
  });

  // ── वर्गीकरण: अंकांमधील नियम मोडणारी संख्या / जोडी ──
  // three items follow the rule, one breaks it; no other simple property (even/odd, ÷3, ÷5) may single out a different item
  const NODD7 = [
    { mr: 'मधला अंक = पहिला अंक + शेवटचा अंक', en: 'middle digit = first digit + last digit',
      good: R => { const a = R.ri(1, 6), c = R.ri(1, 9 - a); return 100 * a + 10 * (a + c) + c; }, bad: R => { const a = R.ri(1, 6), c = R.ri(1, 8 - a), d = R.pick([1, -1]); return 100 * a + 10 * (a + c + d) + c; },
      why: n => { const [a, b, c] = String(n).split('').map(Number); return `${a} + ${c} = ${a + c}${a + c === b ? ' ✓' : ` ≠ ${b}`}`; } },
    { mr: 'अंकांची बेरीज सारखी', en: 'the same sum of digits', pre: R => R.ri(10, 17),
      good: (R, s) => { for (let z = 0; z < 50; z++) { const a = R.ri(1, 9), b = R.ri(0, 9), c = s - a - b; if (c >= 0 && c <= 9) return 100 * a + 10 * b + c; } return null; },
      bad: (R, s) => { const t = s + R.pick([1, -1]); for (let z = 0; z < 50; z++) { const a = R.ri(1, 9), b = R.ri(0, 9), c = t - a - b; if (c >= 0 && c <= 9) return 100 * a + 10 * b + c; } return null; },
      why: n => `${String(n).split('').join(' + ')} = ${dsB(n)}` },
    { mr: '7 च्या पटीतील संख्या', en: 'multiples of 7', good: R => 7 * R.ri(15, 140), bad: R => 7 * R.ri(15, 140) + R.pick([1, 2, 3, -1, -2]), why: n => (n % 7 ? `${n} ÷ 7 → ${LNG('बाकी', 'remainder')} ${n % 7}` : `${n} = 7 × ${n / 7}`) },
    { mr: 'जोडीतील दुसरी संख्या = पहिलीचा वर्ग', en: 'second number = square of the first', pair: 1, good: R => { const a = R.ri(3, 15); return [a, a * a]; }, bad: R => { const a = R.ri(3, 15); return [a, a * a + R.pick([1, -1, a])]; },
      why: ([a, b]) => `${a}² = ${a * a}${a * a === b ? ' ✓' : ` ≠ ${b}`}` },
    { mr: 'जोडीतील दुसरी संख्या = पहिलीच्या दुप्पट + 1', en: 'second number = twice the first + 1', pair: 1, good: R => { const a = R.ri(6, 40); return [a, 2 * a + 1]; }, bad: R => { const a = R.ri(6, 40); return [a, 2 * a + R.pick([-1, 2, 3])]; },
      why: ([a, b]) => `2 × ${a} + 1 = ${2 * a + 1}${2 * a + 1 === b ? ' ✓' : ` ≠ ${b}`}` },
  ];
  defB('वर्गीकरण', 'r7numOdd2', 'गटात न बसणारी संख्या / जोडी — अंकांमधील नियम (मधला अंक, अंकबेरीज, पट, वर्ग, दुप्पट + 1)', (R, Lv) => {
    const r = NODD7[R.ri(Lv === 1 ? 2 : 0, NODD7.length - 1)], s = r.pre ? r.pre(R) : 0;
    const items = [r.good(R, s), r.good(R, s), r.good(R, s), r.bad(R, s)];
    if (items.some(x => x === null || (Array.isArray(x) && x.some(v => v <= 0)))) return null;
    const show = x => (Array.isArray(x) ? `${x[0]} – ${x[1]}` : String(x)), txt = items.map(show);
    if (new Set(txt).size < 4 || (r.pair && new Set(items.map(x => x[0])).size < 4)) return null;
    // the odd one must be the only item that breaks some easy property? → reject when even/odd, ÷3 or ÷5 picks out a different single item
    const val = x => (Array.isArray(x) ? x[1] : x);
    for (const p of [v => v % 2, v => v % 3 === 0, v => v % 5 === 0, v => (Array.isArray(v) ? 0 : String(v).length)]) {
      const ps = items.map(x => p(Array.isArray(x) ? x[1] : x)); for (let k = 0; k < 3; k++) if (ps.filter(z => z === ps[k]).length === 1) return null;
    }
    void val;
    return mk(R, { q: LNG(`गटात न बसणारी ${r.pair ? 'संख्याजोडी' : 'संख्या'} ओळखा.\n${R.shuffle(txt).join(', ')}`, `Find the odd ${r.pair ? 'pair' : 'number'} out.\n${R.shuffle(txt).join(', ')}`),
      a: txt[3], w: txt.slice(0, 3),
      steps: [LNG(`नियम: ${r.mr}`, `Rule: ${r.en}`), ...items.map(x => `${show(x)}: ${r.why(x)}`), LNG(`${txt[3]} हा नियम पाळत नाही`, `${txt[3]} does not follow the rule`),
        TRB('पहिल्या दोन पदांत सारखे काय आहे ते शोधा (अंकांची बेरीज, मधला अंक, वर्ग, पट) आणि तो नियम सर्वांवर तपासा', 'find what the first two items share (digit sum, middle digit, square, multiple) and test it on all four')] });
  });

  // ── वर्गीकरण: अक्षरगट — विरुद्ध अक्षरांच्या जोड्या, उलटी उडी, स्वर + पुढचे अक्षर, क्रम मोडलेला गट ──
  defB('वर्गीकरण', 'r7letterOdd2', 'गटात न बसणारा अक्षरगट — विरुद्ध अक्षरे, उलटी उडी, स्वर + पुढचे अक्षर, क्रम मोडलेला गट', (R, Lv) => {
    const kind = R.pick(Lv === 1 ? ['opp', 'vow'] : ['opp', 'vow', 'back', 'order']);
    let good = [], bad, rule, why;
    if (kind === 'opp') {
      const ps = R.shuffle([...Array(12).keys()]).slice(0, 4).map(i => i + 2);
      good = ps.slice(0, 3).map(p => lp(p) + lp(27 - p)); const p = ps[3], d = R.pick([1, -1]); bad = lp(p) + lp(27 - p + d);
      rule = LNG('दोन्ही अक्षरांच्या स्थानांची बेरीज 27 (विरुद्ध अक्षरे)', 'the places of the two letters add up to 27 (opposite letters)');
      why = g => `${g[0]} (${pl(g[0])}) + ${g[1]} (${pl(g[1])}) = ${pl(g[0]) + pl(g[1])}`;
    } else if (kind === 'vow') {
      const v = R.shuffle(['A', 'E', 'I', 'O', 'U']).slice(0, 3); good = v.map(c => c + lp(pl(c) + 1));
      const c = R.pick('BCDFGHJKLMNPRST'.split('')); bad = c + lp(pl(c) + 1);
      rule = LNG('स्वर आणि त्याच्या लगेच पुढचे अक्षर', 'a vowel and the letter just after it'); why = g => `${g[0]} ${'AEIOU'.includes(g[0]) ? LNG('स्वर', 'vowel') : LNG('व्यंजन', 'consonant')} → ${g[1]}`;
    } else if (kind === 'back') {
      const k = R.ri(2, 4), st = R.shuffle([...Array(26).keys()].map(i => i + 1).filter(i => i > 2 * k + 1)).slice(0, 4);
      good = st.slice(0, 3).map(s => lp(s) + lp(s - k) + lp(s - 2 * k)); const s = st[3], k2 = R.pick([k - 1, k + 1]); bad = lp(s) + lp(s - k2) + lp(s - 2 * k2);
      if (k2 < 1 || s - 2 * k2 < 1) return null;
      rule = LNG(`प्रत्येक पुढचे अक्षर ${k} ने मागे`, `each next letter is ${k} places back`); why = g => g.split('').map(pl).join(' → ');
    } else {
      const st = R.shuffle([...Array(23).keys()].map(i => i + 1)).slice(0, 4);
      good = st.slice(0, 3).map(s => lp(s) + lp(s + 1) + lp(s + 2)); const s = st[3]; bad = lp(s + 1) + lp(s) + lp(s + 2);
      rule = LNG('तीन लगतची अक्षरे सरळ क्रमाने', 'three neighbouring letters in order'); why = g => g.split('').map(pl).join(', ');
    }
    if (new Set([...good, bad]).size < 4) return null;
    return mk(R, { q: LNG(`गटात न बसणारा अक्षरगट ओळखा.\n${R.shuffle([...good, bad]).join(', ')}`, `Find the odd letter group out.\n${R.shuffle([...good, bad]).join(', ')}`), a: bad, w: good,
      steps: [LNG(`नियम: ${rule}`, `Rule: ${rule}`), ...[...good, bad].map(g => `${g}: ${why(g)}`), LNG(`${bad} नियम पाळत नाही`, `${bad} breaks the rule`),
        TRB('अक्षरांखाली त्यांचे क्रमांक (A = 1 … Z = 26) लिहा; बेरीज किंवा फरक बघितला की वेगळा गट लगेच दिसतो', 'write the place numbers (A = 1 … Z = 26) under the letters; the sum or the gap shows the odd group at once')] });
  });

  // ── वर्गीकरण: शब्द-गट (समानार्थी, 31 दिवसांचे महिने, राजधानी-राज्य, धागे, शब्दजाती, ग्रह) ──
  const WODD7 = [
    { mr: 'सूर्याचे समानार्थी शब्द', en: 'words that mean big', g: [['रवी', 'भानू', 'दिनकर', 'भास्कर', 'आदित्य'], ['large', 'huge', 'giant', 'enormous', 'vast']], o: [['शशी', 'इंदू', 'सुधाकर'], ['tiny', 'narrow', 'little']] },
    { mr: '31 दिवसांचे महिने', en: 'months with 31 days', g: [['जानेवारी', 'मार्च', 'मे', 'जुलै', 'ऑगस्ट'], ['January', 'March', 'May', 'July', 'August']], o: [['एप्रिल', 'जून', 'सप्टेंबर'], ['April', 'June', 'September']] },
    { mr: 'राज्यांच्या राजधान्या (शहरे)', en: 'capital cities of states', g: [['मुंबई', 'चेन्नई', 'कोलकाता', 'भोपाळ', 'जयपूर'], ['Mumbai', 'Chennai', 'Kolkata', 'Bhopal', 'Jaipur']], o: [['गुजरात', 'केरळ', 'ओडिशा'], ['Gujarat', 'Kerala', 'Odisha']] },
    { mr: 'वनस्पतींपासून मिळणारे धागे', en: 'fibres we get from plants', g: [['कापूस', 'ताग', 'काथ्या', 'अंबाडी', 'कापूस'], ['cotton', 'jute', 'coir', 'flax', 'cotton']], o: [['रेशीम', 'लोकर', 'रेशीम'], ['silk', 'wool', 'silk']] },
    { mr: 'शब्दांच्या जाती', en: 'parts of speech', g: [['नाम', 'सर्वनाम', 'विशेषण', 'क्रियापद', 'क्रियाविशेषण'], ['noun', 'pronoun', 'adjective', 'verb', 'adverb']], o: [['स्वर', 'व्यंजन', 'विरामचिन्ह'], ['vowel', 'consonant', 'comma']] },
    { mr: 'ग्रह', en: 'planets', g: [['बुध', 'शुक्र', 'मंगळ', 'गुरू', 'शनी'], ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn']], o: [['चंद्र', 'सूर्य', 'ध्रुवतारा'], ['Moon', 'Sun', 'Pole Star']] },
  ];
  defB('वर्गीकरण', 'r7wordOdd2', 'गटात न बसणारा शब्द — समानार्थी, 31 दिवसांचे महिने, राजधानी-राज्य, धागे, शब्दजाती, ग्रह', (R, Lv) => {
    const c = WODD7[R.ri(0, WODD7.length - 1)], li = S.lang === 'en' ? 1 : 0, gi = R.shuffle([0, 1, 2, 3, 4]).slice(0, 3), oi = R.ri(0, 2);
    const good = gi.map(i => c.g[li][i]), odd = c.o[li][oi];
    if (new Set(good).size < 3) return null;
    void Lv;
    return mk(R, { q: LNG(`गटात न बसणारा शब्द ओळखा.\n${R.shuffle([...good, odd]).join(', ')}`, `Find the odd word out.\n${R.shuffle([...good, odd]).join(', ')}`), a: odd, w: good,
      steps: [LNG(`${good.join(', ')} — ${c.mr}`, `${good.join(', ')} — ${c.en}`), LNG(`${odd} — या गटात बसत नाही`, `${odd} — does not belong to this group`),
        TRB('तिघांना एकाच नावाखाली (गटाचे नाव) आणता येते का ते पाहा; जो त्या नावाखाली येत नाही तो वेगळा', 'find one name for the group of three; the word that does not fit that name is the odd one')] });
  });

  // ── बदललेली अक्षरमाला ──
  const ARR7 = [
    { mr: 'पहिली 13 अक्षरे (A ते M) उलट्या क्रमाने आणि बाकीची (N ते Z) आहेत तशीच', en: 'the first 13 letters (A to M) in reverse order and the rest (N to Z) as they are', s: () => ABC.slice(0, 13).split('').reverse().join('') + ABC.slice(13) },
    { mr: 'पहिली 13 अक्षरे आहेत तशीच आणि शेवटची 13 (N ते Z) उलट्या क्रमाने', en: 'the first 13 letters as they are and the last 13 (N to Z) in reverse order', s: () => ABC.slice(0, 13) + ABC.slice(13).split('').reverse().join('') },
    { mr: 'आधी विषम स्थानांची अक्षरे (A, C, E …) आणि नंतर सम स्थानांची (B, D, F …)', en: 'first the letters at odd places (A, C, E …) and then those at even places (B, D, F …)', s: () => ABC.split('').filter((_, i) => i % 2 === 0).join('') + ABC.split('').filter((_, i) => i % 2).join('') },
    { mr: 'पाच-पाच अक्षरांचे गट (A–E, F–J, K–O, P–T, U–Y) प्रत्येकी उलटे आणि शेवटी Z', en: 'each group of five (A–E, F–J, K–O, P–T, U–Y) reversed, and Z at the end', s: () => [0, 1, 2, 3, 4].map(g => ABC.slice(5 * g, 5 * g + 5).split('').reverse().join('')).join('') + 'Z' },
  ];
  defB('अक्षर-अंक', 'r7alphaRearr', 'बदललेली अक्षरमाला — उलटे भाग, विषम/सम स्थाने, उलटे गट: n वे अक्षर, मधले अक्षर', (R, Lv) => {
    const A = ARR7[R.ri(0, Lv === 1 ? 1 : 3)], s = A.s(), at = n => s[n - 1];
    const head = LNG(`इंग्रजी अक्षरमाला अशी लिहिली: ${A.mr}.`, `The English alphabet is written like this: ${A.en}.`), st0 = LNG(`नवी मालिका: ${s.split('').join(' ')}`, `New order: ${s.split('').join(' ')}`);
    const f = R.ri(0, Lv === 1 ? 1 : 2);
    if (f <= 1) {
      const n = R.ri(4, 22), fromR = f === 1, i = fromR ? 27 - n : n, k = Lv === 1 ? 0 : R.ri(2, 4) * R.pick([1, -1]), j = i + k;
      if (j < 1 || j > 26) return null;
      const side = fromR ? LNG('उजवीकडून', 'from the right') : LNG('डावीकडून', 'from the left');
      const extra = k ? LNG(` त्या अक्षराच्या ${k < 0 ? 'डावीकडे' : 'उजवीकडे'} ${ordMr(Math.abs(k))} अक्षर कोणते?`, ` Which letter is ${ordEn(Math.abs(k))} to the ${k < 0 ? 'left' : 'right'} of that letter?`) : LNG(' ते अक्षर कोणते?', ' Which letter is it?');
      return mk(R, { q: head + LNG(` या नव्या मालिकेत ${side} ${ordMr(n)} अक्षर पाहा.`, ` Look at the ${ordEn(n)} letter ${side} in the new order.`) + extra, a: at(j),
        w: [ABC[j - 1], at(27 - j), at(j + 1), at(j - 1), ABC[n - 1], at(i)].filter(x => x),
        steps: [st0, LNG(`${side} ${ordMr(n)} = डावीकडून ${i} वे = ${at(i)}`, `${ordEn(n)} ${side} = ${ordEn(i)} from the left = ${at(i)}`), ...(k ? [LNG(`${Math.abs(k)} जागा ${k < 0 ? 'डावीकडे' : 'उजवीकडे'} → ${j} वे = ${at(j)}`, `${Math.abs(k)} places to the ${k < 0 ? 'left' : 'right'} → ${ordEn(j)} = ${at(j)}`)] : []),
          TRB('नवी मालिका आधी कागदावर लिहा आणि खाली 1 ते 26 क्रमांक द्या; उजवीकडून n वे = डावीकडून (27 − n) वे', 'write the new order first with 1–26 under it; n-th from the right = (27 − n)-th from the left')] });
    }
    const x = R.ri(1, 20), y = x + 2 * R.ri(2, 3), m = (x + y) / 2;
    return mk(R, { q: head + LNG(` नव्या मालिकेत ${at(x)} आणि ${at(y)} यांच्या बरोबर मध्यभागी कोणते अक्षर आहे?`, ` In the new order, which letter is exactly midway between ${at(x)} and ${at(y)}?`), a: at(m),
      w: [lp((pl(at(x)) + pl(at(y))) / 2), at(m + 1), at(m - 1), ABC[m - 1]].filter(c => c && c !== at(m)),
      steps: [st0, LNG(`${at(x)} = ${x} वे, ${at(y)} = ${y} वे`, `${at(x)} is ${ordEn(x)}, ${at(y)} is ${ordEn(y)}`), LNG(`मध्य = (${x} + ${y}) ÷ 2 = ${m} वे = ${at(m)}`, `Middle = (${x} + ${y}) ÷ 2 = ${ordEn(m)} = ${at(m)}`),
        TRB('मधले अक्षर = दोन्ही स्थानांच्या बेरजेचे अर्धे स्थान — पण स्थाने नव्या मालिकेतील घ्या, मूळ अक्षरमालेतील नव्हे', 'middle place = half of the sum of the two places — use the places in the new order, not in A–Z')] });
  });

  // ── अक्षरमाला गणित ──
  defB('घन रंगवणे व अक्षरमाला', 'r7alphaCalc', 'अक्षरमाला गणित — k पट स्थान, मधले अक्षर, स्थानांची बेरीज-संकेत, मूळ संख्या स्थाने', (R, Lv) => {
    const f = R.ri(0, Lv === 1 ? 1 : 3), st0 = LNG('A = 1, B = 2, … Z = 26', 'A = 1, B = 2, … Z = 26');
    if (f === 0) {
      const k = R.ri(2, 3), x = R.ri(2, Math.floor(26 / k)), X = lp(x), a = lp(k * x);
      return mk(R, { q: LNG(`इंग्रजी अक्षरमालेत ज्या अक्षराचे स्थान ${X} च्या स्थानाच्या ${k} पट आहे ते अक्षर कोणते?`, `Which letter's place in the English alphabet is ${k} times the place of ${X}?`), a,
        w: [lp(k * x + 1), lp(k * x - 1), lp(x + k), lp(27 - k * x)].filter(c => c !== a),
        steps: [st0, `${X} = ${x}`, `${x} × ${k} = ${k * x} → ${a}`, TRB('5, 10, 15, 20, 25 = E, J, O, T, Y लक्षात ठेवा; त्यावरून कोणतेही स्थान पटकन मिळते', 'remember E, J, O, T, Y = 5, 10, 15, 20, 25; any place is quick to find from them')] });
    }
    if (f === 1) {
      const x = R.ri(1, 20), y = x + 2 * R.ri(2, 3), X = lp(x), Y = lp(y), a = lp((x + y) / 2);
      return mk(R, { q: LNG(`इंग्रजी अक्षरमालेत ${X} आणि ${Y} यांच्या बरोबर मध्यभागी कोणते अक्षर आहे?`, `Which letter is exactly midway between ${X} and ${Y} in the English alphabet?`), a,
        w: [lp((x + y) / 2 + 1), lp((x + y) / 2 - 1), lp(y - x), lp(27 - (x + y) / 2)].filter(c => c !== a),
        steps: [st0, `${X} = ${x}, ${Y} = ${y}`, `(${x} + ${y}) ÷ 2 = ${(x + y) / 2} → ${a}`, TRB('मधले स्थान = (पहिले + दुसरे) ÷ 2', 'middle place = (first + second) ÷ 2')] });
    }
    if (f === 2) {
      const wd = () => R.shuffle(ABC.split('')).slice(0, 3).join(''), w1 = wd(), w2 = wd(), w3 = wd(), a = sumW(w3);
      return mk(R, { q: LNG(`एका सांकेतिक भाषेत ${w1} = ${sumW(w1)} आणि ${w2} = ${sumW(w2)} असे लिहितात. तर ${w3} = ?`, `In a code ${w1} = ${sumW(w1)} and ${w2} = ${sumW(w2)}. Then ${w3} = ?`), a,
        w: [a + 1, a - 1, a + 2, w3.split('').reduce((s, c) => s + 27 - pl(c), 0)],
        steps: [`${w1}: ${w1.split('').map(pl).join(' + ')} = ${sumW(w1)}`, LNG('नियम: अक्षरांच्या स्थानांची बेरीज', 'Rule: sum of the places of the letters'), `${w3}: ${w3.split('').map(pl).join(' + ')} = ${a}`,
          TRB('आधी एका शब्दावर बेरीज, गुणाकार, उलटे स्थान (27 − स्थान) करून पाहा; दिलेली संख्या मिळाली की तोच नियम', 'try sum, product or the opposite place (27 − place) on one word; the one that gives the number is the rule')] });
    }
    const x = R.ri(1, 8), y = R.ri(x + 10, 26), pr = []; for (let i = x; i <= y; i++) if (isPrB(i)) pr.push(lp(i));
    const n = pr.length;
    return mk(R, { q: LNG(`इंग्रजी अक्षरमालेत ${lp(x)} पासून ${lp(y)} पर्यंत (दोन्ही धरून) किती अक्षरे मूळ संख्येच्या स्थानी आहेत?`, `From ${lp(x)} to ${lp(y)} (both included), how many letters of the English alphabet are at prime-number places?`), a: n,
      w: [n + 1, n - 1, n + 2, y - x + 1 - n],
      steps: [st0, LNG(`मूळ संख्या स्थाने: ${pr.map(c => `${c} (${pl(c)})`).join(', ')}`, `Prime places: ${pr.map(c => `${c} (${pl(c)})`).join(', ')}`), LNG(`एकूण ${n}`, `Total ${n}`),
        TRB('1 ते 26 मधील मूळ संख्या: 2, 3, 5, 7, 11, 13, 17, 19, 23 — म्हणजे B C E G K M Q S W', 'primes up to 26: 2, 3, 5, 7, 11, 13, 17, 19, 23 — that is B C E G K M Q S W')] });
  });

  // ── संख्यामालिका: नवे नियम आणि मधले ? ──
  const PR7 = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
  defB('मालिका', 'r7series2', 'संख्यामालिका — फरक मूळ/विषम संख्या, × 2 − 1, × 1, × 2, × 3 …, n² + 1, दशांश; ? मधे किंवा शेवटी', (R, Lv) => {
    const kind = R.ri(0, 6), n = 6; let t = [], why;
    if (kind === 0) { const p0 = R.ri(0, 3); t = [R.ri(2, 20)]; for (let i = 1; i < n; i++) t.push(t[i - 1] + PR7[p0 + i - 1]); why = LNG(`फरक लागोपाठच्या मूळ संख्या: ${PR7.slice(p0, p0 + n - 1).join(', ')}`, `The differences are consecutive primes: ${PR7.slice(p0, p0 + n - 1).join(', ')}`); }
    if (kind === 1) { const o = 2 * R.ri(1, 4) + 1; t = [R.ri(1, 15)]; for (let i = 1; i < n; i++) t.push(t[i - 1] + o + 2 * (i - 1)); why = LNG(`फरक विषम संख्या: ${o}, ${o + 2}, ${o + 4} …`, `The differences are odd numbers: ${o}, ${o + 2}, ${o + 4} …`); }
    if (kind === 2) { const m = R.pick([2, 3]), c = R.pick([1, -1]); t = [R.ri(2, 6)]; for (let i = 1; i < n; i++) t.push(t[i - 1] * m + c); why = LNG(`प्रत्येक पद = मागील पद × ${m} ${c > 0 ? '+' : '−'} 1`, `Each term = previous term × ${m} ${c > 0 ? '+' : '−'} 1`); if (t[n - 1] > 2000) return null; }
    if (kind === 3) { t = [R.ri(1, 4)]; for (let i = 1; i < n; i++) t.push(t[i - 1] * i); why = LNG('गुणक वाढतो: × 1, × 2, × 3, × 4, × 5', 'The multiplier grows: × 1, × 2, × 3, × 4, × 5'); }
    if (kind === 4) { const s = R.ri(1, 5), c = R.pick([1, -1]); t = Array.from({ length: n }, (_, i) => (s + i) ** 2 + c); why = LNG(`पदे = वर्गसंख्या ${c > 0 ? '+' : '−'} 1 (${s}², ${s + 1}², …)`, `Terms = square numbers ${c > 0 ? '+' : '−'} 1 (${s}², ${s + 1}², …)`); }
    if (kind === 5) { const s = R.ri(1, 4), c = R.pick([1, -1]); t = Array.from({ length: n }, (_, i) => (s + i) ** 3 + c); why = LNG(`पदे = घनसंख्या ${c > 0 ? '+' : '−'} 1 (${s}³, ${s + 1}³, …)`, `Terms = cube numbers ${c > 0 ? '+' : '−'} 1 (${s}³, ${s + 1}³, …)`); }
    if (kind === 6) { const d = R.pick([0.25, 0.75, 1.5, 0.4]), m = R.pick([2, 1]); t = [R.pick([0.5, 1.25, 2.5, 0.75])]; for (let i = 1; i < n; i++) t.push(r2(m === 2 && i % 2 ? t[i - 1] * 2 : t[i - 1] + d)); why = m === 2 ? LNG(`आलटून पालटून × 2 आणि + ${d}`, `Turn by turn × 2 and + ${d}`) : LNG(`प्रत्येक वेळी + ${d}`, `+ ${d} every time`); }
    const mid = Lv > 1 && R.r() < 0.6, h = mid ? R.ri(1, n - 2) : n - 1, a = t[h];
    const shown = t.map((v, i) => (i === h ? '?' : v)).join(', ') + (mid ? '' : '');
    const near = Number.isInteger(a) ? [a + 1, a - 1, a + 2, a - 2] : [r2(a + 0.25), r2(a - 0.25), r2(a + 0.5)];
    const w = [h > 0 && h < n - 1 ? r2((t[h - 1] + t[h + 1]) / 2) : null, h > 1 ? r2(2 * t[h - 1] - t[h - 2]) : null, ...near].filter(v => v !== null && v !== a && v > 0);
    return mk(R, { q: LNG(`खालील मालिकेत ? च्या जागी कोणती संख्या येईल?\n${shown}`, `Which number comes in place of ? in the series?\n${shown}`), a, w,
      steps: [why, LNG(`पूर्ण मालिका: ${t.join(', ')}`, `Full series: ${t.join(', ')}`), TRB('आधी लगतच्या पदांतील फरक लिहा; फरक नियमित नसेल तर गुणाकार (× 2, × 3) किंवा वर्ग/घन जवळ आहेत का ते पाहा', 'write the differences first; if they are not regular, look for × 2, × 3 or squares and cubes nearby')] });
  });

  // ── अक्षर / शब्द / अक्षर-अंक मालिका ──
  defB('मालिका', 'r7wordSeries', 'अक्षरगट मालिका — वाढणारे गट (K, LL, MMM), फिरणारा शब्द, अक्षर-अंक (B2, E5), विरुद्ध जोड्या', (R, Lv) => {
    const kind = R.ri(0, Lv === 1 ? 1 : 3);
    if (kind === 0) {
      const s = R.ri(1, 18), k = Lv === 1 ? 1 : R.ri(1, 2), terms = [0, 1, 2, 3].map(i => lp(s + k * i).repeat(i + 1)), a = lp(s + 4 * k).repeat(5);
      return mk(R, { q: LNG(`मालिकेतील पुढचे पद कोणते?\n${terms.join(', ')}, ?`, `What is the next term?\n${terms.join(', ')}, ?`), a, w: [lp(s + 4 * k).repeat(4), lp(s + 3 * k).repeat(5), lp(s + 5 * k).repeat(5), lp(s + 4 * k + 1).repeat(5)],
        steps: [LNG(`अक्षर दर वेळी ${k} ने पुढे: ${[0, 1, 2, 3, 4].map(i => lp(s + k * i)).join(', ')}`, `The letter moves ${k} each time: ${[0, 1, 2, 3, 4].map(i => lp(s + k * i)).join(', ')}`), LNG(`अक्षर किती वेळा: 1, 2, 3, 4, 5 → ${a}`, `How many times: 1, 2, 3, 4, 5 → ${a}`),
          TRB('अशा मालिकेत दोन गोष्टी वेगळ्या तपासा: कोणते अक्षर आणि किती वेळा', 'check two things separately: which letter, and how many times')] });
    }
    if (kind === 1) {
      const W = R.pick(['MANGO', 'TIGER', 'PLANE', 'CLOUD', 'BRICK', 'STAMP', 'GLOBE', 'FROST', 'CHAIR', 'DRINK']), rot = (w, k) => w.slice(k) + w.slice(0, k);
      const a = rot(W, 4);
      return mk(R, { q: LNG(`मालिकेतील पुढचे पद कोणते?\n${[0, 1, 2, 3].map(k => rot(W, k)).join(', ')}, ?`, `What is the next term?\n${[0, 1, 2, 3].map(k => rot(W, k)).join(', ')}, ?`), a, w: [W, revW(a), rot(W, 2), a.slice(1) + a[0], a[1] + a[0] + a.slice(2)],
        steps: [LNG('प्रत्येक पदात पहिले अक्षर उचलून शेवटी लावले आहे', 'In each term the first letter is moved to the end'), `${rot(W, 3)} → ${a}`, TRB('पहिल्या दोन पदांत कोणते अक्षर कुठे गेले ते बाणाने दाखवा; तोच बदल पुढे करा', 'draw an arrow for where each letter went between the first two terms; repeat that move')] });
    }
    if (kind === 2) {
      const s = R.ri(1, 6), k = R.ri(2, 4), term = i => `${lp(s + k * i)}${s + k * i}`, a = term(4);
      if (s + 4 * k > 26) return null;
      return mk(R, { q: LNG(`मालिकेतील पुढचे पद कोणते?\n${[0, 1, 2, 3].map(term).join(', ')}, ?`, `What is the next term?\n${[0, 1, 2, 3].map(term).join(', ')}, ?`), a,
        w: [`${lp(s + 4 * k)}${s + 4 * k + 1}`, `${lp(s + 4 * k + 1)}${s + 4 * k}`, `${lp(s + 4 * k - 1)}${s + 4 * k}`, `${lp(s + 3 * k)}${s + 4 * k}`],
        steps: [LNG(`संख्या = त्या अक्षराचे स्थान; दर वेळी ${k} ने पुढे`, `The number is the place of the letter; ${k} more each time`), `${lp(s + 4 * k)} = ${s + 4 * k} → ${a}`, TRB('अक्षर-अंक पदात आधी अक्षर व संख्या यांचा संबंध पाहा (बहुधा स्थान)', 'in letter-number terms first see how the number is linked to the letter (usually its place)')] });
    }
    const s = R.ri(1, 7), k = R.ri(1, 2), term = i => lp(s + k * i) + lp(27 - (s + k * i)), a = term(4);
    return mk(R, { q: LNG(`मालिकेतील पुढचे पद कोणते?\n${[0, 1, 2, 3].map(term).join(', ')}, ?`, `What is the next term?\n${[0, 1, 2, 3].map(term).join(', ')}, ?`), a,
      w: [lp(s + 4 * k) + lp(26 - (s + 4 * k)), lp(s + 4 * k + 1) + lp(27 - (s + 4 * k)), lp(s + 3 * k) + lp(27 - (s + 4 * k)), lp(28 - (s + 4 * k)) + lp(s + 4 * k)],
      steps: [LNG(`पहिले अक्षर ${k} ने पुढे, दुसरे अक्षर त्याचे विरुद्ध (स्थानांची बेरीज 27)`, `The first letter moves ${k} forward, the second is its opposite (places add up to 27)`), `${lp(s + 4 * k)} + ${lp(27 - (s + 4 * k))} = ${a}`,
        TRB('विरुद्ध अक्षरे: A–Z, B–Y, C–X … (बेरीज 27)', 'opposite letters: A–Z, B–Y, C–X … (they add up to 27)')] });
  });

  // ── लय: गट फिरतो, आरशासारखा उलटतो, वाढतो ──
  defB('मालिका', 'r7rhythm2', 'लय ओळखा — गट फिरतो (abc, bca), आरशासारखा (abc cba), वाढतो (a bb ccc)', (R, Lv) => {
    const kind = R.ri(0, 2), P = R.pick([['a', 'b', 'c', 'd'], ['1', '2', '3', '4'], ['○', '△', '□', '☆'], ['p', 'q', 'r', 's']]), m = Lv === 3 ? 4 : 3, B = P.slice(0, m);
    let seq = [], why;
    if (kind === 0) { for (let r = 0; r < m + 1; r++) seq.push(...B.slice(r % m), ...B.slice(0, r % m)); why = LNG(`गट दर वेळी एक जागा फिरतो: ${B.join('')} → ${B.slice(1).join('')}${B[0]} → …`, `The block turns one place each time: ${B.join('')} → ${B.slice(1).join('')}${B[0]} → …`); }
    if (kind === 1) { for (let r = 0; r < 4; r++) seq.push(...(r % 2 ? B.slice().reverse() : B)); why = LNG(`गट आणि त्याची आरशातील उलटी प्रत आलटून पालटून: ${B.join('')} ${B.slice().reverse().join('')}`, `The block and its mirror turn by turn: ${B.join('')} ${B.slice().reverse().join('')}`); }
    if (kind === 2) { B.forEach((c, i) => { for (let z = 0; z <= i; z++) seq.push(c); }); B.forEach((c, i) => { for (let z = 0; z <= i; z++) seq.push(c); }); why = LNG(`प्रत्येक चिन्ह 1, 2, 3 … वेळा, आणि हा गट पुन्हा: ${B.map((c, i) => c.repeat(i + 1)).join(' ')}`, `Each sign 1, 2, 3 … times, then the block again: ${B.map((c, i) => c.repeat(i + 1)).join(' ')}`); }
    const nH = Lv === 1 ? 3 : 4, hid = R.shuffle([...seq.keys()].slice(1)).slice(0, nH).sort((x, y) => x - y), ansA = hid.map(i => seq[i]), a = ansA.join('');
    if (new Set(ansA).size < 2) return null;
    const w = []; for (let z = 0; z < 40 && w.length < 4; z++) { const x = R.shuffle(ansA).join(''); if (x !== a && !w.includes(x)) w.push(x); }
    for (let z = 0; z < 40 && w.length < 5; z++) { const y = ansA.slice(); y[R.ri(0, nH - 1)] = R.pick(B); const x = y.join(''); if (x !== a && !w.includes(x)) w.push(x); }
    const shown = seq.map((c, i) => (hid.includes(i) ? '_' : c)).join(' ');
    return mk(R, { q: LNG(`खालील मालिकेतील रिकाम्या जागा (_) क्रमाने भरणारा पर्याय कोणता?\n${shown}`, `Which option fills the blanks (_) of the series in order?\n${shown}`), a, w,
      steps: [why, LNG(`पूर्ण मालिका: ${seq.join(' ')}`, `Full series: ${seq.join(' ')}`), LNG(`रिकाम्या जागा क्रमाने: ${a}`, `Blanks in order: ${a}`),
        TRB('मालिका गटांत तोडा (3–4 चिन्हांचा एक गट) आणि पहिला पूर्ण गट शोधा; त्यावरून पुढचे गट कसे बदलतात ते दिसते', 'cut the series into blocks of 3–4 and find one full block; it shows how the next blocks change')] });
  });

  // ── रांग, वर्तुळ, मण्यांची माळ, चौरस रचना ──
  const NM7 = [['अमर', 'Amar'], ['बिना', 'Bina'], ['चेतन', 'Chetan'], ['दिया', 'Diya'], ['ईशा', 'Isha'], ['फिरोज', 'Firoz'], ['गौरी', 'Gauri'], ['हर्ष', 'Harsh']];
  const nm7 = i => LNG(...NM7[i]);
  const COL7 = [['लाल', 'red'], ['हिरवा', 'green'], ['निळा', 'blue'], ['पिवळा', 'yellow'], ['पांढरा', 'white']];
  defB('दिशा', 'r7rankPlus', 'रांग व रचना — दोघांमध्ये मुले, वर्तुळात समोरासमोर, मण्यांची माळ, चौरस रचना, नवी मुले आल्यावर स्थान', (R, Lv) => {
    const f = R.ri(0, Lv === 1 ? 2 : 4), [A, B] = R.shuffle([0, 2, 5, 7]).slice(0, 2);   // boys' names (हा / उभा)
    if (f === 0) {
      const p = R.ri(4, 15), q = R.ri(4, 15), m = R.ri(3, 12), a = p + m + q;
      return mk(R, { q: LNG(`एका रांगेत ${nm7(A)} डावीकडून ${ordM(p)} आणि ${nm7(B)} उजवीकडून ${ordM(q)} आहे. ${nm7(A)} हा ${nm7(B)} च्या डावीकडे असून त्यांच्या मध्ये ${m} मुले आहेत. तर रांगेत एकूण किती मुले आहेत?`,
        `In a row ${nm7(A)} is ${ordEn(p)} from the left and ${nm7(B)} is ${ordEn(q)} from the right. ${nm7(A)} is to the left of ${nm7(B)} and there are ${m} children between them. How many children are there in the row?`),
        a, w: [a - 1, a + 1, p + q + m - 2, p + q - m - 1].filter(v => v > 0),
        steps: [LNG(`${nm7(A)} पर्यंत ${p} मुले, मध्ये ${m}, ${nm7(B)} पासून उजवीकडे ${q} मुले`, `Up to ${nm7(A)}: ${p}, between: ${m}, from ${nm7(B)} to the right end: ${q}`), `${p} + ${m} + ${q} = ${a}`,
          TRB('रेषा काढून दोघांना खूण करा: दोघे वेगवेगळे मोजले जातात म्हणून इथे 1 वजा करायचा नाही', 'draw a line and mark both: they are counted separately, so nothing is subtracted here')] });
    }
    if (f === 1) {
      const n = 2 * R.ri(4, 10), k = R.ri(1, n), a = ((k - 1 + n / 2) % n) + 1;
      return mk(R, { q: LNG(`${n} मुले एका वर्तुळात समान अंतरावर केंद्राकडे तोंड करून उभी आहेत. त्यांना क्रमाने 1 ते ${n} क्रमांक दिले आहेत. ${k} क्रमांकाच्या मुलाच्या बरोबर समोर कोणत्या क्रमांकाचे मूल आहे?`,
        `${n} children stand in a circle at equal distances, facing the centre, numbered 1 to ${n} in order. Which child stands exactly opposite child number ${k}?`),
        a, w: [((a) % n) + 1, ((a + n - 2) % n) + 1, n - k || n, ((k - 1 + n / 2 + 1) % n) + 2].filter(v => v > 0 && v <= n),
        steps: [LNG(`समोरचे मूल = ${n} ÷ 2 = ${n / 2} जागा पुढे`, `The opposite child is ${n} ÷ 2 = ${n / 2} places away`), `${k} + ${n / 2} = ${k + n / 2}${k + n / 2 > n ? ` → ${k + n / 2} − ${n} = ${a}` : ''}`,
          TRB('वर्तुळात समोरचा क्रमांक = क्रमांक ± (एकूण ÷ 2)', 'in a circle, the opposite number = number ± (total ÷ 2)')] });
    }
    if (f === 2) {
      const c = R.ri(3, Lv === 1 ? 3 : 5), cols = R.shuffle([0, 1, 2, 3, 4]).slice(0, c), n = R.ri(20, 99), r = (n - 1) % c, a = LNG(...COL7[cols[r]]);
      const pat = cols.map(i => LNG(...COL7[i])).join(', ');
      return mk(R, { q: LNG(`एका माळेत मणी या क्रमाने पुन्हा पुन्हा ओवले आहेत: ${pat}, ${pat}, … तर ${n} वा मणी कोणत्या रंगाचा असेल?`, `Beads are put on a string again and again in this order: ${pat}, ${pat}, … What is the colour of bead number ${n}?`),
        a, w: cols.filter((_, i) => i !== r).map(i => LNG(...COL7[i])).concat(R.shuffle([0, 1, 2, 3, 4].filter(i => !cols.includes(i))).map(i => LNG(...COL7[i]))),
        steps: [LNG(`एका गटात ${c} मणी`, `${c} beads in one group`), LNG(`${n} ÷ ${c} → बाकी ${n % c}${n % c === 0 ? ` (बाकी 0 म्हणजे गटातील शेवटचा मणी)` : ''}`, `${n} ÷ ${c} → remainder ${n % c}${n % c === 0 ? ' (remainder 0 means the last bead of the group)' : ''}`), LNG(`गटातील ${r + 1} वा मणी = ${a}`, `Bead ${r + 1} of the group = ${a}`),
          TRB('गटाच्या लांबीने भागा आणि फक्त बाकी पाहा; बाकी 0 = गटातील शेवटचा', 'divide by the length of the group and look only at the remainder; remainder 0 = the last one in the group')] });
    }
    if (f === 3) {
      const p = R.ri(3, 9), a = (2 * p - 1) ** 2;
      return mk(R, { q: LNG(`काही मुले चौरस रचनेत (ओळी व स्तंभ सारखे) उभी आहेत. ${nm7(A)} पुढून, मागून, डावीकडून आणि उजवीकडून ${ordM(p)} आहे. तर एकूण किती मुले आहेत?`, `Some children stand in a square formation (as many rows as columns). ${nm7(A)} is ${ordEn(p)} from the front, the back, the left and the right. How many children are there?`),
        a, w: [(2 * p) ** 2, (2 * p + 1) ** 2, 4 * p, (2 * p - 1) * 4],
        steps: [LNG(`एका ओळीत = ${p} + ${p} − 1 = ${2 * p - 1}`, `In one row = ${p} + ${p} − 1 = ${2 * p - 1}`), `${2 * p - 1} × ${2 * p - 1} = ${a}`, TRB('ओळीतील मुले = (एका बाजूने) + (दुसऱ्या बाजूने) − 1; चौरसात तेवढ्याच ओळी', 'children in a row = from one end + from the other − 1; a square has that many rows')] });
    }
    const p = R.ri(5, 15), q = R.ri(5, 15), k = R.ri(2, 4), toLeft = R.r() < 0.5, askR = R.r() < 0.5, a = askR ? (toLeft ? q : q + k) : (toLeft ? p + k : p);
    return mk(R, { q: LNG(`एका रांगेत ${nm7(A)} डावीकडून ${ordM(p)} आणि उजवीकडून ${ordM(q)} आहे. नंतर ${k} नवी मुले ${nm7(A)} च्या ${toLeft ? 'डावीकडे' : 'उजवीकडे'} येऊन उभी राहिली. आता ${nm7(A)} ${askR ? 'उजवीकडून' : 'डावीकडून'} कितवा आहे?`,
      `In a row ${nm7(A)} is ${ordEn(p)} from the left and ${ordEn(q)} from the right. Then ${k} new children join the row to the ${toLeft ? 'left' : 'right'} of ${nm7(A)}. What is ${nm7(A)}'s position from the ${askR ? 'right' : 'left'} now?`),
      a, w: [askR ? (toLeft ? q + k : q) : (toLeft ? p : p + k), a + 1, a - 1, p + q + k - a],
      steps: [LNG(`नवी मुले ${toLeft ? 'डावीकडे' : 'उजवीकडे'} आली → ${toLeft ? 'डावीकडून' : 'उजवीकडून'} क्रमांक ${k} ने वाढतो, दुसऱ्या बाजूचा तसाच`, `New children on the ${toLeft ? 'left' : 'right'} → the place from the ${toLeft ? 'left' : 'right'} grows by ${k}, the other stays`), LNG(`${askR ? 'उजवीकडून' : 'डावीकडून'} = ${a}`, `From the ${askR ? 'right' : 'left'} = ${a}`),
        TRB('ज्या बाजूला नवी मुले येतात त्याच बाजूचा क्रमांक बदलतो', 'only the place counted from the side where the new children join changes')] });
  });

  // ── दिनदर्शिका: वर्षे ओलांडून (खरी दिनदर्शिका, Date ने तपासलेली) ──
  const wdB = (y, m, d) => new Date(Date.UTC(y, m, d)).getUTCDay();
  const leapB = y => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  const sameCal = (a, b) => leapB(a) === leapB(b) && wdB(a, 0, 1) === wdB(b, 0, 1);
  const dmB = (d, m) => LNG(`${d} ${MONB[m][0]}`, `${d} ${MONB[m][1]}`);
  defB('दिनदर्शिका', 'r7calYears', 'दिनदर्शिका वर्षे ओलांडून — विषम दिवस, लीप वर्ष, सारखी दिनदर्शिका असलेले वर्ष, 5 वेळा येणारे वार', (R, Lv) => {
    const f = R.ri(0, Lv === 1 ? 1 : 4), Y = R.ri(2001, 2039);
    const tr = TRB('साधे वर्ष = 52 आठवडे + 1 दिवस, लीप वर्ष = 52 आठवडे + 2 दिवस; म्हणून पुढच्या वर्षी तोच दिनांक 1 (लीप असल्यास 2) वार पुढे', 'an ordinary year = 52 weeks + 1 day, a leap year = 52 weeks + 2 days; so the same date next year moves 1 day (2 across a 29 February)');
    if (f <= 1) {
      const d = R.ri(1, 28), m = R.ri(0, 11), k = f === 0 ? 1 : R.ri(2, 4), w0 = wdB(Y, m, d), w1 = wdB(Y + k, m, d), shift = ((w1 - w0) % 7 + 7) % 7;
      const febs = []; for (let y = Y; y < Y + k; y++) { const yy = m >= 2 ? y + 1 : y; if (leapB(yy)) febs.push(yy); }
      if ((k + febs.length) % 7 !== shift) return null;   // the explanation must match the real calendar
      return mk(R, { q: LNG(`${Y} मध्ये ${dmB(d, m)} रोजी ${dn(w0)} होता. तर ${Y + k} मध्ये ${dmB(d, m)} रोजी कोणता वार असेल?`, `${dmB(d, m)} ${Y} was a ${dn(w0)}. What day of the week will ${dmB(d, m)} ${Y + k} be?`),
        a: dn(w1), w: [dn(w1 + 1), dn(w1 - 1), dn(w0 + k), dn(w0)].filter(x => x !== dn(w1)).concat([dn(w1 + 2)]),
        steps: [LNG(`मधल्या काळात 29 फेब्रुवारी: ${febs.length ? febs.join(', ') : 'एकदाही नाही'}`, `29 February in between: ${febs.length ? febs.join(', ') : 'none'}`), LNG(`विषम दिवस = ${k} + ${febs.length} = ${k + febs.length} → ${shift} वार पुढे`, `Odd days = ${k} + ${febs.length} = ${k + febs.length} → ${shift} days ahead`), `${dn(w0)} + ${shift} = ${dn(w1)}`, tr] });
    }
    if (f === 2) {
      let a = Y + 1; while (!sameCal(Y, a)) a++;
      const pool = []; for (let y = Y + 1; y <= Y + 12; y++) if (!sameCal(Y, y) && y !== a) pool.push(y);
      return mk(R, { q: LNG(`${Y} या वर्षाची दिनदर्शिका पुन्हा पहिल्यांदा कोणत्या वर्षी जशीच्या तशी लागू होईल?`, `In which year will the calendar of ${Y} next be exactly the same again?`), a,
        w: R.shuffle(pool.filter(y => [4, 5, 6, 7, 11].includes(y - Y))).concat(R.shuffle(pool)),
        steps: [LNG(`${Y} ${leapB(Y) ? 'लीप' : 'साधे'} वर्ष, 1 जानेवारी ${dn(wdB(Y, 0, 1))}`, `${Y} is ${leapB(Y) ? 'a leap' : 'an ordinary'} year, 1 January was a ${dn(wdB(Y, 0, 1))}`),
          LNG(`विषम दिवसांची बेरीज 7 ची पट होईपर्यंत पुढे जा आणि वर्षाचा प्रकार (लीप / साधे) तोच हवा → ${a}`, `Move on until the odd days add up to a multiple of 7 and the year is of the same kind (leap / ordinary) → ${a}`), `1 ${LNG('जानेवारी', 'January')} ${a}: ${dn(wdB(a, 0, 1))}`,
          TRB('साध्या वर्षाची दिनदर्शिका बहुधा 6 किंवा 11 वर्षांनी, लीप वर्षाची 28 वर्षांनी परत येते', 'an ordinary year\'s calendar usually comes back after 6 or 11 years, a leap year\'s after 28')] });
    }
    if (f === 3) {
      const m = R.pick([0, 2, 4, 6, 7, 9, 11]), w0 = wdB(Y, m, 1), tri = s => [0, 1, 2].map(i => dn(s + i)).join(', ');
      return mk(R, { q: LNG(`${Y} मध्ये ${MONB[m][0]} महिन्याची 1 तारीख ${dn(w0)} होती. तर त्या महिन्यात कोणते वार 5 वेळा येतात?`, `In ${Y}, 1 ${MONB[m][1]} was a ${dn(w0)}. Which days come 5 times in that month?`), a: tri(w0),
        w: [tri(w0 + 1), tri(w0 - 1), tri(w0 + 3), tri(w0 - 2)],
        steps: [LNG(`${MONB[m][0]} = 31 दिवस = 4 आठवडे + 3 दिवस`, `${MONB[m][1]} = 31 days = 4 weeks + 3 days`), LNG(`उरलेले 3 दिवस 1 तारखेच्या वारापासून: ${tri(w0)}`, `The 3 extra days start from the day of the 1st: ${tri(w0)}`),
          TRB('31 दिवसांच्या महिन्यात 1, 2 व 3 तारखेचे वार 5 वेळा; 30 दिवसांच्या महिन्यात 1 व 2 तारखेचे', 'in a 31-day month the days of the 1st, 2nd and 3rd come 5 times; in a 30-day month those of the 1st and 2nd')] });
    }
    const d1 = R.ri(1, 28), m1 = R.ri(0, 4), d2 = R.ri(1, 28), m2 = R.ri(m1 + 2, 11), w0 = wdB(Y, m1, d1), w1 = wdB(Y, m2, d2);
    const days = Math.round((Date.UTC(Y, m2, d2) - Date.UTC(Y, m1, d1)) / 864e5);
    return mk(R, { q: LNG(`${Y} मध्ये ${dmB(d1, m1)} रोजी ${dn(w0)} होता. तर त्याच वर्षी ${dmB(d2, m2)} रोजी कोणता वार असेल?`, `In ${Y}, ${dmB(d1, m1)} was a ${dn(w0)}. What day was ${dmB(d2, m2)} in the same year?`),
      a: dn(w1), w: [dn(w1 + 1), dn(w1 - 1), dn(w1 + 2), dn(w1 - 3)],
      steps: [LNG(`${dmB(d1, m1)} ते ${dmB(d2, m2)} = ${days} दिवस (${leapB(Y) ? 'लीप वर्ष: फेब्रुवारी 29' : 'फेब्रुवारी 28'})`, `${dmB(d1, m1)} to ${dmB(d2, m2)} = ${days} days (${leapB(Y) ? 'leap year: February 29' : 'February 28'})`), `${days} ÷ 7 → ${LNG('बाकी', 'remainder')} ${days % 7}`, `${dn(w0)} + ${days % 7} = ${dn(w1)}`, tr] });
  });

  // ── वारांचे तर्क ──
  defB('दिनदर्शिका', 'r7dayLogic', 'वारांचे तर्क — परवा/काल, गेल्याला किती दिवस, ठरावीक दिवसांनी होणारे काम, दोन कामे एकाच दिवशी', (R, Lv) => {
    const f = R.ri(0, Lv === 1 ? 1 : 3), w = R.ri(0, 6), A = R.pick([1, 3, 4, 6]);   // girls' names (गेली / ती)
    const tr = TRB('आजचा वार 0 धरा: काल = −1, परवा (मागचा) = −2, उद्या = +1; बेरीज करून 7 ने भागून बाकी पाहा', 'take today as 0: yesterday = −1, the day before yesterday = −2, tomorrow = +1; add, divide by 7 and use the remainder');
    if (f === 0) {
      const back = R.ri(1, 3), fwd = R.ri(1, 3), today = w + back, a = today + fwd;
      const bk = [LNG('काल', 'Yesterday'), LNG('परवा (कालच्या आधीचा दिवस)', 'The day before yesterday'), LNG('तीन दिवसांपूर्वी', 'Three days ago')][back - 1];
      const fw = [LNG('उद्या', 'tomorrow'), LNG('परवा (उद्याच्या नंतरचा दिवस)', 'the day after tomorrow'), LNG('तीन दिवसांनंतर', 'three days later')][fwd - 1];
      return mk(R, { q: LNG(`${bk} ${dn(w)} होता. तर ${fw} कोणता वार असेल?`, `${bk} was a ${dn(w)}. What day will it be ${fw}?`), a: dn(a), w: [dn(a + 1), dn(a - 1), dn(w + fwd), dn(a + 2)],
        steps: [LNG(`आज = ${dn(w)} + ${back} = ${dn(today)}`, `Today = ${dn(w)} + ${back} = ${dn(today)}`), `${dn(today)} + ${fwd} = ${dn(a)}`, tr] });
    }
    if (f === 1) {
      const d1 = R.ri(2, 5), d2 = R.ri(2, 6), a = w - d1 - d2;
      return mk(R, { q: LNG(`${nm7(A)} ${d1} दिवसांपूर्वी गावाला गेली. ती आजपासून ${d2} दिवसांनी परत येणार आहे आणि त्या दिवशी ${dn(w)} आहे. तर ती कोणत्या वारी गावाला गेली?`, `${nm7(A)} left for her village ${d1} days ago. She will come back ${d2} days from today, and that day is a ${dn(w)}. On which day did she leave?`),
        a: dn(a), w: [dn(w - d2), dn(w - d1), dn(a + 1), dn(a - 1)],
        steps: [LNG(`आज = ${dn(w)} − ${d2} = ${dn(w - d2)}`, `Today = ${dn(w)} − ${d2} = ${dn(w - d2)}`), LNG(`गेली = आज − ${d1} = ${dn(a)}`, `She left = today − ${d1} = ${dn(a)}`), tr] });
    }
    if (f === 2) {
      const k = R.ri(3, 9), n = R.ri(4, 12), a = w + (n - 1) * k;
      return mk(R, { q: LNG(`शाळेची घंटा दर ${k} दिवसांनी तपासतात. पहिली तपासणी ${dn(w)} रोजी झाली. तर ${ordF(n)} तपासणी कोणत्या वारी होईल?`, `The school bell is checked every ${k} days. The first check was on a ${dn(w)}. On which day will the ${ordEn(n)} check be?`),
        a: dn(a), w: [dn(w + n * k), dn(a + 1), dn(a - 1), dn(w + n)],
        steps: [LNG(`पहिल्यापासून ${ordO(n)} तपासणीपर्यंत ${n - 1} × ${k} = ${(n - 1) * k} दिवस`, `From the 1st to the ${ordEn(n)} check: ${n - 1} × ${k} = ${(n - 1) * k} days`), `${(n - 1) * k} ÷ 7 → ${LNG('बाकी', 'remainder')} ${((n - 1) * k) % 7}`, `${dn(w)} + ${((n - 1) * k) % 7} = ${dn(a)}`, tr] });
    }
    const p = R.ri(3, 6), q = R.ri(p + 1, 9), L = p * q / gcdB(p, q), a = w + L;
    if (L > 60) return null;
    return mk(R, { q: LNG(`${nm7(A)} दर ${p} दिवसांनी वाचनालयात जाते आणि दर ${q} दिवसांनी पोहायला जाते. आज ${dn(w)} आहे आणि आज तिने दोन्ही केले. पुन्हा दोन्ही एकाच दिवशी कोणत्या वारी होतील?`, `${nm7(A)} goes to the library every ${p} days and swimming every ${q} days. Today, a ${dn(w)}, she did both. On which day will she next do both on the same day?`),
      a: dn(a), w: [dn(w + p * q), dn(w + p + q), dn(a + 1), dn(a - 1)],
      steps: [LNG(`${p} व ${q} चा लसावि = ${L} दिवस`, `LCM of ${p} and ${q} = ${L} days`), `${L} ÷ 7 → ${LNG('बाकी', 'remainder')} ${L % 7}`, `${dn(w)} + ${L % 7} = ${dn(a)}`, tr] });
  });

  // ── घड्याळ: दिलेल्या कोनासाठी वेळ, आरशातील वेळ, पुढे जाणारे घड्याळ, काटकोन किती वेळा ──
  const mixB = (num, den) => { const g = gcdB(num, den); num /= g; den /= g; const w = Math.floor(num / den), r = num % den; return r ? (w ? `${w} ${r}/${den}` : `${r}/${den}`) : String(w); };
  const hmB = t => { t = ((t % 720) + 720) % 720; const h = Math.floor(t / 60), m = t % 60; return `${h || 12}:${String(m).padStart(2, '0')}`; };
  defB('घड्याळ', 'r7clock2', 'घड्याळ — दिलेल्या कोनाची वेळ, आरशातील वेळ, पुढे जाणारे घड्याळ, काटकोन किती वेळा', (R, Lv) => {
    const f = R.ri(0, Lv === 1 ? 1 : 3);
    if (f === 0) {
      const t = R.ri(1, 11) * 60 + R.ri(1, 59), a = hmB(720 - t);
      return mk(R, { q: LNG(`आरशात पाहिल्यावर घड्याळ ${hmB(t)} दाखवते. तर घड्याळातील खरी वेळ किती?`, `In a mirror a clock seems to show ${hmB(t)}. What is the real time?`), a,
        w: [hmB(780 - t), hmB(660 - t), hmB(t + 360), hmB(690 - t), hmB(t)],
        steps: [LNG('आरशातील वेळ + खरी वेळ = 12:00', 'Mirror time + real time = 12:00'), `12:00 − ${hmB(t)} = ${a}`, TRB('11:60 मधून आरशातील वेळ वजा करा (तास व मिनिटे वेगळी)', 'subtract the mirror time from 11:60 (hours and minutes separately)')] });
    }
    if (f === 1) {
      const k = R.ri(2, 6), h0 = R.ri(5, 9), n = R.ri(3, 9), a = hmB(h0 * 60 + n * 60 + n * k);
      return mk(R, { q: LNG(`एक घड्याळ दर तासाला ${k} मिनिटे पुढे जाते. सकाळी ${h0}:00 वाजता ते बरोबर लावले. ${n} तासांनी खरी वेळ ${hmB(h0 * 60 + n * 60)} असताना ते घड्याळ किती वेळ दाखवेल?`, `A clock gains ${k} minutes every hour. It was set right at ${h0}:00 in the morning. What will it show ${n} hours later, when the real time is ${hmB(h0 * 60 + n * 60)}?`),
        a, w: [hmB(h0 * 60 + n * 60 - n * k), hmB(h0 * 60 + n * 60 + k), hmB(h0 * 60 + n * 60 + (n + 1) * k), hmB(h0 * 60 + n * 60 + (n - 1) * k)],
        steps: [LNG(`${n} तासांत पुढे = ${n} × ${k} = ${n * k} मिनिटे`, `Gain in ${n} hours = ${n} × ${k} = ${n * k} minutes`), `${hmB(h0 * 60 + n * 60)} + ${n * k} ${LNG('मिनिटे', 'min')} = ${a}`, TRB('पुढे जाणारे घड्याळ = खरी वेळ + (तास × दर तासाचा फरक); मागे पडणारे घड्याळ वजा', 'a fast clock = real time + (hours × gain per hour); a slow clock: subtract')] });
    }
    if (f === 2) {
      const h = R.ri(1, 11), th = R.pick([90, 180, 0, 60, 120]), sols = [];
      for (const s of [1, -1]) for (const j of [-1, 0, 1]) { const num = 2 * (30 * h + s * th + 360 * j); if (num > 0 && num < 660) sols.push(num); }
      const u = [...new Set(sols)].sort((x, y) => x - y); if (!u.length) return null;
      const first = R.r() < 0.6 || u.length === 1, num = first ? u[0] : u[1], a = mixB(num, 11) + LNG(' मिनिटे', ' minutes');
      const thT = th === 0 ? LNG('एकमेकांवर (0°)', 'together (0°)') : th === 180 ? LNG('एका सरळ रेषेत, विरुद्ध दिशांना (180°)', 'in a straight line, pointing opposite ways (180°)') : `${th}°`;
      const wr = [...(u.length > 1 ? [mixB(first ? u[1] : u[0], 11)] : []), mixB(num, 12), mixB(num + 11, 11), ...(num > 11 ? [mixB(num - 11, 11)] : []), mixB(num + 22, 11)].map(x => x + LNG(' मिनिटे', ' minutes'));
      return mk(R, { q: LNG(`${h} ते ${h + 1} वाजण्याच्या दरम्यान ${first ? 'पहिल्यांदा' : 'दुसऱ्यांदा'} घड्याळाचे काटे ${thT} केव्हा असतील? (${h} वाजल्यानंतर किती मिनिटांनी)`, `Between ${h} and ${h + 1} o'clock, when will the hands be ${thT} for the ${first ? 'first' : 'second'} time? (how many minutes past ${h})`),
        a, w: wr,
        steps: [LNG(`m मिनिटांनी कोन = |30 × ${h} − 5.5m| = ${th}`, `After m minutes the angle = |30 × ${h} − 5.5m| = ${th}`), `5.5m = ${30 * h} ${num / 2 >= 30 * h ? '+' : '−'} ${Math.abs(num / 2 - 30 * h)} → m = ${num / 2} ÷ 5.5 = ${mixB(num, 11)}`,
          TRB('मिनिट काटा तास काट्यापेक्षा दर मिनिटाला 5.5° जास्त फिरतो: m = (2/11) × (30 × तास ± कोन)', 'the minute hand gains 5.5° a minute on the hour hand: m = (2/11) × (30 × hour ± angle)')] });
    }
    const s = R.pick([1, 2, 4, 5, 7, 8, 10]), span = R.ri(2, 5), e = s + span, ts = [];
    if (e > 12 || [3, 9].includes(e % 12)) return null;
    for (let k = 0; k < 50; k++) for (const base of [90, 270]) { const m = (base + 360 * k) / 5.5; if (m > s * 60 && m < e * 60) ts.push(m); }
    const a = ts.length;
    return mk(R, { q: LNG(`${s} वाजल्यापासून ${e} वाजेपर्यंत घड्याळाचे काटे किती वेळा एकमेकांशी काटकोन करतात?`, `From ${s} o'clock to ${e} o'clock, how many times are the hands of a clock at right angles?`), a: LNG(`${a} वेळा`, `${a} times`),
      w: [a + 1, a - 1, 2 * span, a + 2].filter(v => v > 0 && v !== a).map(v => LNG(`${v} वेळा`, `${v} times`)),
      steps: [LNG('साधारण प्रत्येक तासात 2 वेळा काटकोन, पण 2 ते 4 आणि 8 ते 10 या दोन तासांत मिळून फक्त 3 वेळा (3:00 आणि 9:00 ला एकच)', 'Usually twice every hour, but only 3 times in each 2-hour block 2–4 and 8–10 (3:00 and 9:00 count once)'),
        LNG(`या वेळेत: ${ts.map(m => hmB(Math.floor(m))).join(', ')} च्या आसपास → ${a} वेळा`, `In this time: near ${ts.map(m => hmB(Math.floor(m))).join(', ')} → ${a} times`), TRB('12 तासांत काटकोन 22 वेळा (44 नव्हे); प्रत्येक तासात 2, वजा 3 व 9 च्या आसपासची एकेक', 'right angles: 22 times in 12 hours (not 24); 2 every hour, minus one each near 3 and 9')] });
  });

  // ── पोहोचण्याची वेळ, खांब ओलांडणारी गाडी ──
  const clkB = t => { const h = Math.floor(t / 60) % 24, m = t % 60, hh = `${h % 12 || 12}:${String(m).padStart(2, '0')}`; return LNG(`${h < 12 ? 'सकाळी' : h < 16 ? 'दुपारी' : h < 20 ? 'सायंकाळी' : 'रात्री'} ${hh}`, `${hh} ${h < 12 ? 'a.m.' : 'p.m.'}`); };
  defB('घड्याळ', 'r7arrive', 'पोहोचण्याची वेळ (अंतर ÷ वेग) आणि खांब ओलांडणारी आगगाडी', (R, Lv) => {
    if (Lv === 1 || R.r() < 0.6) {
      const v = R.pick([30, 40, 45, 50, 60, 80]), mins = R.pick([75, 90, 105, 120, 135, 150, 180, 210, 240, 270]), D = v * mins / 60;
      if (!Number.isInteger(D)) return null;
      const t0 = R.ri(6, 12) * 60 + R.pick([0, 15, 30, 45]), a = clkB(t0 + mins);
      return mk(R, { q: LNG(`एक बस ${clkB(t0)} वाजता निघाली आणि ताशी ${v} किमी वेगाने ${D} किमी अंतर गेली. ती किती वाजता पोहोचली?`, `A bus left at ${clkB(t0)} and covered ${D} km at ${v} km per hour. At what time did it arrive?`),
        a, w: [clkB(t0 + mins + 30), clkB(t0 + mins - 15), clkB(t0 + Math.round(D / v) * 60 === t0 + mins ? t0 + mins + 60 : t0 + Math.round(D / v) * 60), clkB(t0 + mins + 60), clkB(t0 + D)],
        steps: [LNG(`वेळ = अंतर ÷ वेग = ${D} ÷ ${v} = ${mins / 60} तास = ${Math.floor(mins / 60)} तास ${mins % 60} मिनिटे`, `Time = distance ÷ speed = ${D} ÷ ${v} = ${mins / 60} hours = ${Math.floor(mins / 60)} h ${mins % 60} min`), `${clkB(t0)} + ${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')} = ${a}`,
          TRB('तासाचा दशांश भाग मिनिटांत: 0.25 = 15, 0.5 = 30, 0.75 = 45 मिनिटे', 'decimal hours into minutes: 0.25 = 15, 0.5 = 30, 0.75 = 45 minutes')] });
    }
    const v = 18 * R.ri(2, 5), ms = v * 5 / 18, t = R.ri(6, 20), L = ms * t;
    return mk(R, { q: LNG(`${L} मीटर लांबीची आगगाडी ताशी ${v} किमी वेगाने जात आहे. ती एक खांब किती सेकंदांत ओलांडेल?`, `A train ${L} metres long runs at ${v} km per hour. In how many seconds will it pass a pole?`), a: LNG(`${t} सेकंद`, `${t} seconds`),
      w: [t + 2, t - 2, Math.round(L / v), 2 * t].filter(x => x > 0 && x !== t).map(x => LNG(`${x} सेकंद`, `${x} seconds`)),
      steps: [LNG('का × 5/18? 1 किमी = 1000 मी आणि 1 तास = 3600 सेकंद, म्हणून 1 किमी/तास = 1000 ÷ 3600 = 5/18 मी/से', 'Why × 5/18? 1 km = 1000 m and 1 hour = 3600 s, so 1 km/h = 1000 ÷ 3600 = 5/18 m/s'), `${v} ${LNG('किमी/तास', 'km/h')} × 5/18 = ${ms} ${LNG('मी/से', 'm/s')}`, LNG(`वेळ = गाडीची लांबी ÷ वेग = ${L} ÷ ${ms} = ${t} सेकंद`, `Time = length of the train ÷ speed = ${L} ÷ ${ms} = ${t} seconds`),
        TRB('खांब ओलांडताना गाडी फक्त स्वतःची लांबी जाते; किमी/तास × 5/18 = मी/से', 'to pass a pole the train covers only its own length; km/h × 5/18 = m/s')] });
  });

  // ── गणिती कोडी ──
  defB('घड्याळ', 'r7mathPuzzle', 'गणिती कोडी — हस्तांदोलने, विहिरीतील गोगलगाय, "N सोडून सर्व", 1 ते n बचत, लगतच्या सम संख्या, दोन विषयांत उत्तीर्ण', (R, Lv) => {
    const f = R.ri(0, 5);
    if (f === 0) {
      const n = R.ri(5, 15), H = C2(n), back = Lv > 1 && R.r() < 0.5;
      if (back) return mk(R, { q: LNG(`एका सभेत प्रत्येकाने प्रत्येकाशी एकदाच हस्तांदोलन केले. एकूण ${H} हस्तांदोलने झाली. तर सभेत किती लोक होते?`, `At a meeting everyone shook hands once with everyone else. There were ${H} handshakes in all. How many people were there?`), a: n, w: [n + 1, n - 1, Math.round(Math.sqrt(2 * H)) + 2, Math.round(H / 2)],
        steps: [LNG('हस्तांदोलने = n × (n − 1) ÷ 2', 'Handshakes = n × (n − 1) ÷ 2'), `${n} × ${n - 1} ÷ 2 = ${H}`, LNG(`म्हणून ${n} लोक`, `So ${n} people`), TRB('n(n − 1) = 2 × हस्तांदोलने; लगतच्या दोन संख्यांचा गुणाकार शोधा', 'n(n − 1) = 2 × handshakes; look for two numbers next to each other with that product')] });
      return mk(R, { q: LNG(`एका सभेत ${n} लोक आहेत. प्रत्येकाने प्रत्येकाशी एकदाच हस्तांदोलन केले. एकूण किती हस्तांदोलने झाली?`, `There are ${n} people at a meeting. Everyone shakes hands once with everyone else. How many handshakes are there?`), a: H, w: [n * (n - 1), n * n, C2(n + 1), C2(n - 1)],
        steps: [LNG(`प्रत्येकजण ${n - 1} जणांशी; पण एक हस्तांदोलन दोघांचे → ÷ 2`, `Each person with ${n - 1} others; one handshake is shared by two → ÷ 2`), `${n} × ${n - 1} ÷ 2 = ${H}`, TRB('हस्तांदोलने = n × (n − 1) ÷ 2', 'handshakes = n × (n − 1) ÷ 2')] });
    }
    if (f === 1) {
      const u = R.ri(3, 6), d = R.ri(1, u - 1), net = u - d, k = R.ri(4, 12), h = u + net * k - R.ri(0, net - 1), days = Math.ceil((h - u) / net) + 1;
      return mk(R, { q: LNG(`${h} मीटर खोल विहिरीच्या तळाशी एक गोगलगाय आहे. ती दिवसा ${u} मीटर वर चढते आणि रात्री ${d} मीटर खाली घसरते. ती कितव्या दिवशी विहिरीबाहेर येईल?`, `A snail is at the bottom of a well ${h} metres deep. It climbs ${u} metres by day and slips ${d} metres at night. On which day will it get out?`),
        a: LNG(`${days} व्या दिवशी`, `on day ${days}`), w: [Math.ceil(h / net), days + 1, days - 1, Math.floor(h / u)].filter(x => x > 0 && x !== days).map(x => LNG(`${x} व्या दिवशी`, `on day ${x}`)),
        steps: [LNG(`एका पूर्ण दिवसात (दिवस + रात्र) ${u} − ${d} = ${net} मीटर`, `One full day (day + night) = ${u} − ${d} = ${net} m`), LNG(`शेवटच्या दिवशी ${u} मीटर चढून बाहेर — आधी ${h} − ${u} = ${h - u} मीटर चढायचे`, `On the last day it climbs ${u} m and is out — first it must reach ${h} − ${u} = ${h - u} m`),
          LNG(`${h - u} ÷ ${net} → ${days - 1} दिवस, + शेवटचा 1 = ${days}`, `${h - u} ÷ ${net} → ${days - 1} days, + the last 1 = ${days}`), TRB('शेवटच्या दिवशी घसरणे नाही — म्हणून आधी एकूणमधून एका दिवसाची चढाई वजा करा', 'there is no slipping on the last day — so first take one day\'s climb away from the total')] });
    }
    if (f === 2) {
      const S0 = R.ri(15, 40), N = R.ri(4, S0 - 6);
      return mk(R, { q: LNG(`एका मेंढपाळाकडे ${S0} मेंढ्या होत्या. ${N} सोडून बाकी सर्व मेंढ्या पळून गेल्या. तर त्याच्याकडे किती मेंढ्या उरल्या?`, `A shepherd had ${S0} sheep. All but ${N} ran away. How many sheep are left with him?`), a: N, w: [S0 - N, S0, S0 + N, N - 1],
        steps: [LNG(`"${N} सोडून सर्व पळाल्या" म्हणजे ${N} मेंढ्या राहिल्या`, `"All but ${N} ran away" means ${N} stayed`), TRB('प्रश्नातील शब्द नीट वाचा — "N सोडून सर्व" म्हणजे उरलेले N', 'read the words carefully — "all but N" means N are left')] });
    }
    if (f === 3) {
      const n = R.ri(10, 30), a = n * (n + 1) / 2;
      return mk(R, { q: LNG(`${nm7(R.pick([1, 3, 4, 6]))} पहिल्या दिवशी 1 रुपया, दुसऱ्या दिवशी 2 रुपये, तिसऱ्या दिवशी 3 रुपये असे रोज एक रुपया जास्त साठवते. ${n} दिवसांत किती रुपये साठतील?`, `A child saves 1 rupee on the first day, 2 rupees on the second, 3 on the third and so on, one rupee more each day. How many rupees are saved in ${n} days?`),
        a, w: [n * n, n * (n - 1) / 2, a + n, n * (n + 1)],
        steps: [LNG(`1 + 2 + … + ${n} = ${n} × ${n + 1} ÷ 2`, `1 + 2 + … + ${n} = ${n} × ${n + 1} ÷ 2`), `= ${a}`, TRB('1 ते n ची बेरीज = n × (n + 1) ÷ 2', 'sum of 1 to n = n × (n + 1) ÷ 2')] });
    }
    if (f === 4) {
      const k = R.ri(4, 20), x = 2 * k, P = x * (x + 2);
      return mk(R, { q: LNG(`दोन लगतच्या सम संख्यांचा गुणाकार ${P} आहे. तर त्यांपैकी मोठी संख्या कोणती?`, `The product of two consecutive even numbers is ${P}. Which is the bigger number?`), a: x + 2, w: [x, x + 4, x + 1, x - 2],
        steps: [`√${P} ≈ ${Math.round(Math.sqrt(P))} → ${x} × ${x + 2} = ${P}`, LNG(`मोठी संख्या ${x + 2}`, `The bigger number is ${x + 2}`), TRB('गुणाकाराचे अंदाजे वर्गमूळ घ्या; त्याच्या दोन्ही बाजूंच्या सम संख्या तपासा', 'take the rough square root of the product and test the even numbers on either side')] });
    }
    const T0 = 10 * R.ri(4, 12), m = R.ri(5, 15), e = R.ri(4, 14), b = R.ri(1, Math.min(m, e) - 1), a = T0 - (m + e - b);
    return mk(R, { q: LNG(`एका वर्गात ${T0} विद्यार्थी आहेत. ${m} विद्यार्थी गणितात, ${e} विद्यार्थी इंग्रजीत नापास झाले आणि ${b} विद्यार्थी दोन्ही विषयांत नापास झाले. तर दोन्ही विषयांत उत्तीर्ण किती?`, `There are ${T0} students in a class. ${m} failed in Maths, ${e} failed in English and ${b} failed in both. How many passed in both subjects?`),
      a, w: [T0 - m - e, T0 - (m + e + b), T0 - b, a + b],
      steps: [LNG(`किमान एका विषयात नापास = ${m} + ${e} − ${b} = ${m + e - b}`, `Failed in at least one = ${m} + ${e} − ${b} = ${m + e - b}`), `${T0} − ${m + e - b} = ${a}`, TRB('दोन्हीत नापास झालेले दोनदा मोजले जातात — एकदा वजा करा', 'those who failed in both are counted twice — take them away once')] });
  });

  // ── सावली व सूर्य ──
  const D4 = [['उत्तर', 'North'], ['पूर्व', 'East'], ['दक्षिण', 'South'], ['पश्चिम', 'West']], SIDE4 = [['समोर', 'in front'], ['उजवीकडे', 'to the right'], ['मागे', 'behind'], ['डावीकडे', 'to the left']];
  defB('दिशा', 'r7sunDir', 'सावली व सूर्य — सकाळी/संध्याकाळी सावली कोणत्या बाजूला, सावलीवरून तोंडाची दिशा', (R, Lv) => {
    const morn = R.r() < 0.5, sh = morn ? 3 : 1, when = LNG(morn ? 'सकाळी' : 'संध्याकाळी', morn ? 'in the morning' : 'in the evening'), A = R.pick([0, 2, 5, 7]), f = R.ri(0, Lv === 1 ? 0 : 2);
    const tr = TRB('सकाळी सूर्य पूर्वेला → सावली पश्चिमेला; संध्याकाळी सूर्य पश्चिमेला → सावली पूर्वेला. आधी सावलीची दिशा, मग उजवा-डावा', 'morning sun in the east → shadow to the west; evening sun in the west → shadow to the east. Find the shadow\'s direction first, then left/right');
    const sunT = LNG(`${when} सूर्य ${morn ? 'पूर्वेला' : 'पश्चिमेला'} → सावली ${D4[sh][0]}ेला`, `${when} the sun is in the ${morn ? 'east' : 'west'} → the shadow falls to the ${D4[sh][1].toLowerCase()}`);
    if (f === 0) {
      const face = R.ri(0, 3), rel = (sh - face + 4) % 4;
      return mk(R, { q: LNG(`${when} ${nm7(A)} ${D4[face][0]}ेकडे तोंड करून उभा आहे. तर त्याची सावली त्याच्या कोणत्या बाजूला पडेल?`, `${when[0].toUpperCase() + when.slice(1)}, ${nm7(A)} stands facing ${D4[face][1]}. On which side of him will his shadow fall?`),
        a: LNG(...SIDE4[rel]), w: [0, 1, 2, 3].filter(i => i !== rel).map(i => LNG(...SIDE4[i])),
        steps: [sunT, LNG(`तोंड ${D4[face][0]}ेकडे → ${D4[sh][0]} = ${SIDE4[rel][0]}`, `Facing ${D4[face][1]} → ${D4[sh][1]} is ${SIDE4[rel][1]}`), tr] });
    }
    if (f === 1) {
      const rel = R.ri(0, 3), face = (sh - rel + 4) % 4;
      return mk(R, { q: LNG(`${when} ${nm7(A)} ची सावली त्याच्या ${SIDE4[rel][0]} पडली आहे. तर तो कोणत्या दिशेला तोंड करून उभा आहे?`, `${when[0].toUpperCase() + when.slice(1)}, ${nm7(A)}'s shadow falls ${SIDE4[rel][1]} of him. Which direction is he facing?`),
        a: LNG(...D4[face]), w: [0, 1, 2, 3].filter(i => i !== face).map(i => LNG(...D4[i])),
        steps: [sunT, LNG(`सावली ${SIDE4[rel][0]} आणि ती ${D4[sh][0]}ेला → तोंड ${D4[face][0]}ेकडे`, `The shadow is ${SIDE4[rel][1]} and points ${D4[sh][1]} → facing ${D4[face][1]}`), tr] });
    }
    // two friends back to back; the first one's shadow falls in front of him
    const rel = R.pick([0, 2]), face1 = (sh - rel + 4) % 4, face2 = (face1 + 2) % 4, B = [0, 2, 5, 7][([0, 2, 5, 7].indexOf(A) + 1) % 4];
    return mk(R, { q: LNG(`${when} ${nm7(A)} व ${nm7(B)} एकमेकांकडे पाठ करून उभे आहेत. ${nm7(A)} ची सावली त्याच्या ${SIDE4[rel][0]} पडते. तर ${nm7(B)} चे तोंड कोणत्या दिशेला आहे?`, `${when[0].toUpperCase() + when.slice(1)}, ${nm7(A)} and ${nm7(B)} stand back to back. ${nm7(A)}'s shadow falls ${SIDE4[rel][1]} of him. Which direction is ${nm7(B)} facing?`),
      a: LNG(...D4[face2]), w: [0, 1, 2, 3].filter(i => i !== face2).map(i => LNG(...D4[i])),
      steps: [sunT, LNG(`${nm7(A)} चे तोंड ${D4[face1][0]}ेकडे`, `${nm7(A)} faces ${D4[face1][1]}`), LNG(`पाठीला पाठ → ${nm7(B)} चे तोंड उलट दिशेला: ${D4[face2][0]}`, `Back to back → ${nm7(B)} faces the opposite way: ${D4[face2][1]}`), tr] });
  });

  // ── आरशात / पाण्यात न बदलणारी अक्षरे व शब्द ──
  const VSYM = 'AHIMOTUVWXY', HSYM = 'BCDEHIKOX';
  const MIRW = ['WOW', 'MOM', 'TOOT', 'OTTO', 'AHA', 'TOT', 'TUT'], MIRP = ['DAD', 'POP', 'BOB', 'NUN', 'EYE', 'PEEP', 'NOON', 'SOS', 'GIG', 'REFER'], MIRN = ['MAT', 'HAT', 'TOY', 'WAY', 'YAM', 'HIT', 'MOAT', 'AUTO'];
  const WATW = ['BOX', 'HIDE', 'CODE', 'BOOK', 'KICK', 'DECK', 'ECHO', 'HOOK', 'DICE', 'COOK', 'BIKE'], WATN = ['BOAT', 'CAKE', 'BELL', 'DOOR', 'MILK', 'BEAD', 'TOOK', 'CARD', 'BIRD', 'DUCK', 'COIN', 'BOWL'];
  defB('आरशातील', 'r7symLetters', 'आरशात / पाण्यात जसेच्या तसे दिसणारे शब्द व अक्षरे (इंग्रजी कॅपिटल)', (R, Lv) => {
    const f = R.ri(0, Lv === 1 ? 1 : 2);
    if (f === 0) {
      const a = R.pick(MIRW), w = [R.pick(MIRP), R.pick(MIRN), R.pick(MIRP.filter(x => x.length > 3)), R.pick(MIRN)];
      return mk(R, { q: LNG('उभा आरसा शब्दाच्या उजवीकडे ठेवला आहे. खालीलपैकी कोणता इंग्रजी शब्द (कॅपिटल अक्षरे) आरशात जसाच्या तसा दिसेल?', 'A mirror is placed upright to the right of the word. Which English word (capital letters) looks exactly the same in the mirror?'), a, w,
        steps: [LNG(`आरशात अक्षरांचा क्रम उलटतो आणि प्रत्येक अक्षर डावे-उजवे उलटते`, 'In a mirror the order of the letters turns round and every letter flips left-right'), LNG(`उभ्या रेषेने दोन सारखे भाग होणारी अक्षरे: ${VSYM.split('').join(' ')}`, `Letters with a left-right balance: ${VSYM.split('').join(' ')}`),
          LNG(`${a}: सर्व अक्षरे त्या यादीत आणि उलट वाचले तरी तोच शब्द`, `${a}: every letter is in that list and it reads the same backwards`), TRB('दोन अटी: (1) सर्व अक्षरे उभ्या रेषेने सम (A H I M O T U V W X Y) आणि (2) शब्द उलट वाचला तरी तोच', 'two checks: (1) every letter is left-right balanced (A H I M O T U V W X Y) and (2) the word reads the same backwards')] });
    }
    if (f === 1) {
      const a = R.pick(WATW), w = R.shuffle(WATN).slice(0, 4);
      return mk(R, { q: LNG('खालीलपैकी कोणत्या इंग्रजी शब्दाची (कॅपिटल अक्षरे) पाण्यातील प्रतिमा जशीच्या तशी दिसेल?', 'The water image of which English word (capital letters) looks exactly the same as the word?'), a, w,
        steps: [LNG('पाण्यातील प्रतिमेत वरचा भाग खाली जातो; अक्षरांचा क्रम तसाच राहतो', 'In a water image top and bottom change places; the order of the letters stays'), LNG(`आडव्या रेषेने दोन सारखे भाग होणारी अक्षरे: ${HSYM.split('').join(' ')}`, `Letters with a top-bottom balance: ${HSYM.split('').join(' ')}`),
          LNG(`${a}: सर्व अक्षरे त्या यादीत`, `${a}: every letter is in that list`), TRB('पाण्यातील प्रतिमा: फक्त प्रत्येक अक्षर आडव्या रेषेने सम आहे का ते पाहा (B C D E H I K O X)', 'water image: just check that each letter is balanced top-bottom (B C D E H I K O X)')] });
    }
    const water = R.r() < 0.5, set = water ? HSYM : VSYM, L8 = R.shuffle(ABC.split('').filter(c => !'QRSJLNZG'.includes(c))).slice(0, 8), n = L8.filter(c => set.includes(c)).length;
    if (!n) return null;
    return mk(R, { q: LNG(`खालील इंग्रजी कॅपिटल अक्षरांपैकी किती अक्षरे ${water ? 'पाण्यातील प्रतिमेत' : 'आरशात (उभा आरसा)'} जशीच्या तशी दिसतील?\n${L8.join(' ')}`, `How many of these capital letters look exactly the same ${water ? 'in water (image below)' : 'in an upright mirror'}?\n${L8.join(' ')}`), a: n, w: [n + 1, n - 1, n + 2, 8 - n].filter(v => v >= 0),
      steps: [LNG(`जशी दिसणारी: ${L8.filter(c => set.includes(c)).join(', ')}`, `Same-looking letters: ${L8.filter(c => set.includes(c)).join(', ')}`), LNG(`एकूण ${n}`, `Total ${n}`),
        TRB(water ? 'पाणी: आडव्या रेषेने सम अक्षरे B C D E H I K O X' : 'आरसा: उभ्या रेषेने सम अक्षरे A H I M O T U V W X Y', water ? 'water: top-bottom balanced letters B C D E H I K O X' : 'mirror: left-right balanced letters A H I M O T U V W X Y')] });
  });

  // ── शब्दकोशातील क्रम (अकारविल्हे / alphabetical) ──
  const VARNA = 'अआइईउऊएऐओऔकखगघचछजझटठडढणतथदधनपफबभमयरलवशषसहळ';
  const DICTM = ['आकाश', 'इमारत', 'उंदीर', 'एकता', 'ओढा', 'कमळ', 'खजिना', 'गवत', 'घड्याळ', 'चमचा', 'छत्री', 'जहाज', 'झरा', 'टपाल', 'ठसा', 'डोंगर', 'ढग', 'तलाव', 'थवा', 'दगड', 'धनुष्य', 'नदी', 'पतंग', 'फणस', 'बदक', 'भाकरी', 'मासा', 'यात्रा', 'रस्ता', 'लाकूड', 'वारा', 'शाळा', 'सकाळ', 'हरिण'];
  const DICTE = ['apple', 'bridge', 'candle', 'dolphin', 'engine', 'forest', 'garden', 'harbour', 'island', 'jungle', 'kettle', 'ladder', 'mirror', 'needle', 'orange', 'pencil', 'queen', 'rocket', 'saddle', 'tunnel', 'umbrella', 'valley', 'window', 'yellow', 'zebra', 'banana', 'basket', 'bottle', 'cabbage', 'castle', 'market', 'marble', 'monkey', 'pepper'];
  defB('अक्षर-अंक', 'r7dictOrder', 'शब्दकोशातील क्रम (अकारविल्हे) — मधला / n वा शब्द', (R, Lv) => {
    const en = S.lang === 'en', B = en ? DICTE : DICTM, pick = R.shuffle([...Array(Math.min(DICTE.length, DICTM.length)).keys()]).slice(0, 5).map(i => B[i]);
    if (!en && new Set(pick.map(w => w[0])).size < 5) return null;
    const sorted = en ? pick.slice().sort() : pick.slice().sort((x, y) => VARNA.indexOf(x[0]) - VARNA.indexOf(y[0]));
    const k = Lv === 1 ? 3 : R.ri(2, 4), fromEnd = Lv === 3 && R.r() < 0.5, idx = fromEnd ? 5 - k : k - 1, a = sorted[idx];
    return mk(R, { q: LNG(`खालील शब्द शब्दकोशाप्रमाणे (अकारविल्हे) लावले तर ${fromEnd ? 'शेवटून' : 'सुरुवातीपासून'} ${ordM(k)} शब्द कोणता?\n${pick.join(', ')}`, `If these words are put in dictionary (alphabetical) order, which word comes ${ordEn(k)} ${fromEnd ? 'from the end' : 'from the start'}?\n${pick.join(', ')}`),
      a, w: [pick[idx], sorted[4 - idx], sorted[idx + 1], sorted[idx - 1], sorted[(idx + 2) % 5], sorted[(idx + 3) % 5]].filter(x => x && x !== a),
      steps: [LNG(`क्रम: ${sorted.join(', ')}`, `Order: ${sorted.join(', ')}`), LNG(`${fromEnd ? 'शेवटून' : 'सुरुवातीपासून'} ${ordM(k)} = ${a}`, `${ordEn(k)} ${fromEnd ? 'from the end' : 'from the start'} = ${a}`),
        TRB(en ? 'compare the first letters; if they are the same, compare the second letters' : 'आधी स्वर (अ आ इ ई …), मग व्यंजने क ख ग … ह ळ या क्रमाने पहिली अक्षरे लावा', 'compare the first letters; if they are the same, compare the second letters')] });
  });

  // ── तीन रंगांचा घन ──
  defB('घन रंगवणे', 'r7cubePaint2', 'समोरासमोरची पृष्ठे एका रंगाची (3 रंग) घन कापणे — दोन ठरावीक रंग, फक्त एक रंग, किमान एक रंग', (R, Lv) => {
    const n = [3, 4, 5, 6][R.ri(Lv - 1, Lv)], [c1, c2, c3] = R.shuffle([0, 1, 2, 3]).slice(0, 3).map(i => COL7[i]), m = n - 2, f = R.ri(0, 4);
    const head = LNG(`एका घनाच्या समोरासमोरच्या दोन पृष्ठांना ${c1[0]} रंग, दुसऱ्या दोन पृष्ठांना ${c2[0]} रंग आणि उरलेल्या दोन पृष्ठांना ${c3[0]} रंग दिला. नंतर त्याचे ${n ** 3} सारखे लहान घन (प्रत्येक बाजूला ${n}) केले.`,
      `Two opposite faces of a cube are painted ${c1[1]}, two others ${c2[1]} and the last two ${c3[1]}. It is then cut into ${n ** 3} equal small cubes (${n} along each edge).`);
    const Q = [[LNG(`ज्यांच्यावर फक्त ${c1[0]} व ${c2[0]} हे दोनच रंग आहेत असे किती घन?`, `How many small cubes have only ${c1[1]} and ${c2[1]}?`), 4 * m, LNG(`${c1[0]} व ${c2[0]} पृष्ठे 4 कडांवर भेटतात; प्रत्येक कडेवर कोपरे सोडून ${m} घन → 4 × ${m}`, `${c1[1]} and ${c2[1]} faces meet along 4 edges; ${m} cubes on each, leaving the corners → 4 × ${m}`)],
      [LNG('तीनही रंग असलेले किती घन?', 'How many small cubes have all three colours?'), 8, LNG('तीन रंग फक्त कोपऱ्यातील घनांवर → 8', 'Only the corner cubes have three colours → 8')],
      [LNG(`फक्त ${c3[0]} रंग (एकच रंग) असलेले किती घन?`, `How many small cubes have only ${c3[1]} (one colour only)?`), 2 * m * m, LNG(`${c3[0]} दोन पृष्ठे; प्रत्येकाच्या मधोमध ${m} × ${m} → 2 × ${m * m}`, `Two ${c3[1]} faces; the middle ${m} × ${m} of each → 2 × ${m * m}`)],
      [LNG(`ज्यांच्यावर ${c1[0]} रंग आहे (इतर रंग असले तरी) असे किती घन?`, `How many small cubes have ${c1[1]} on them (with or without other colours)?`), 2 * n * n, LNG(`${c1[0]} दोन समोरासमोरची पृष्ठे; प्रत्येकावर ${n} × ${n} → 2 × ${n * n}`, `Two opposite ${c1[1]} faces; ${n} × ${n} on each → 2 × ${n * n}`)],
      [LNG('एकाही रंग नसलेले किती घन?', 'How many small cubes have no colour?'), m ** 3, `(${n} − 2)³ = ${m ** 3}`]][f];
    return mk(R, { q: `${head} ${Q[0]}`, a: Q[1], w: [12 * m, 4 * n, 6 * m * m, n * n, 8 * m, m * m, (m + 1) ** 3].filter(v => v !== Q[1]),
      steps: [Q[2], TRB('समोरासमोरची पृष्ठे एका रंगाची असली की ती कधीच एकमेकांना भेटत नाहीत; दोन रंग = कड (n − 2), तीन रंग = कोपरा (8)', 'opposite faces of one colour never meet; two colours = an edge (n − 2 each), three colours = a corner (8)')] });
  });

  // ── बिंदूंमधून रेषा व त्रिकोण ──
  defB('आकृती मोजणी', 'r7segPoints', 'बिंदूंमधून जाणाऱ्या रेषा व त्रिकोण — काही बिंदू एका रेषेत असताना', (R, Lv) => {
    const n = R.ri(6, 12), k = Lv === 1 ? 0 : R.ri(3, Math.min(5, n - 2)), tri = R.r() < 0.5;
    const a = tri ? C3(n) - C3(k) : C2(n) - C2(k) + (k ? 1 : 0);
    const what = tri ? LNG('किती त्रिकोण काढता येतील (शिरोबिंदू हे बिंदू)', 'how many triangles can be drawn (with these points as corners)') : LNG('किती वेगवेगळ्या सरळ रेषा काढता येतील', 'how many different straight lines can be drawn');
    return mk(R, { q: LNG(`एका कागदावर ${n} बिंदू आहेत${k ? `; त्यांपैकी ${k} बिंदू एकाच सरळ रेषेत आहेत आणि बाकी कोणतेही तीन एका रेषेत नाहीत` : ' आणि त्यांपैकी कोणतेही तीन एका रेषेत नाहीत'}. प्रत्येक दोन बिंदू जोडून ${what}?`,
      `There are ${n} points on a paper${k ? `; ${k} of them lie on one straight line and no other three are in a line` : ' and no three of them are in a line'}. Joining the points, ${what}?`),
      a, w: tri ? [C3(n), C3(n) - k, C2(n), a + 1] : [C2(n), C2(n) - C2(k), n * (n - 1), a + 1],
      steps: (tri ? [LNG(`सर्व ${n} बिंदूंतून त्रिकोण = ${n} × ${n - 1} × ${n - 2} ÷ 6 = ${C3(n)}`, `Triangles from ${n} points = ${n} × ${n - 1} × ${n - 2} ÷ 6 = ${C3(n)}`), ...(k ? [LNG(`एका रेषेतील ${k} बिंदूंतून त्रिकोण होत नाही: ${C3(k)} वजा`, `${k} points on a line make no triangle: take away ${C3(k)}`)] : []), `= ${a}`]
        : [LNG(`सर्व जोड्या = ${n} × ${n - 1} ÷ 2 = ${C2(n)}`, `All pairs = ${n} × ${n - 1} ÷ 2 = ${C2(n)}`), ...(k ? [LNG(`एका रेषेतील ${k} बिंदूंच्या ${C2(k)} जोड्या म्हणजे एकच रेषा: − ${C2(k)} + 1`, `The ${C2(k)} pairs of the ${k} points in a line give just one line: − ${C2(k)} + 1`)] : []), `= ${a}`])
        .concat([TRB('रेषा = n(n − 1)/2, त्रिकोण = n(n − 1)(n − 2)/6; एका रेषेतील बिंदूंसाठी वजा करा', 'lines = n(n − 1)/2, triangles = n(n − 1)(n − 2)/6; correct for the points that lie on one line')]) });
  });

  // ── वय: सरासरी, अपूर्णांकांची साखळी ──
  defB('दिनदर्शिका', 'r7age2', 'वय — गटाची सरासरी (शिक्षक धरून), अपूर्णांकांची साखळी, काही वर्षांपूर्वीची सरासरी', (R, Lv) => {
    const f = R.ri(0, Lv === 1 ? 0 : 2);
    if (f === 0) {
      const n = R.ri(22, 40), av = R.ri(10, 13), r = 1, a = (n + 1) * (av + r) - n * av;
      return mk(R, { q: LNG(`एका वर्गातील ${n} मुलांच्या वयांची सरासरी ${av} वर्षे आहे. शिक्षकांचे वय धरले तर सरासरी ${r} वर्षाने वाढते. तर शिक्षकांचे वय किती?`, `The average age of ${n} children in a class is ${av} years. With the teacher's age added, the average goes up by ${r} year${r > 1 ? 's' : ''}. How old is the teacher?`),
        a: LNG(`${a} वर्षे`, `${a} years`), w: [av + r, a - r, (n) * r + av, a + 1].filter(v => v !== a).map(v => LNG(`${v} वर्षे`, `${v} years`)),
        steps: [LNG(`नवी एकूण = ${n + 1} × ${av + r} = ${(n + 1) * (av + r)}`, `New total = ${n + 1} × ${av + r} = ${(n + 1) * (av + r)}`), LNG(`जुनी एकूण = ${n} × ${av} = ${n * av}`, `Old total = ${n} × ${av} = ${n * av}`), `${(n + 1) * (av + r)} − ${n * av} = ${a}`,
          TRB('नवीन व्यक्तीचे वय = नवी सरासरी + (एकूण व्यक्ती × वाढ) … म्हणजे ' + `${av + r} + ${n} × ${r}`, 'the newcomer\'s age = new average + (old number of people × rise) … that is ' + `${av + r} + ${n} × ${r}`)] });
    }
    if (f === 1) {
      const p = R.pick([[1, 2], [2, 3], [3, 4], [1, 3], [3, 5]]), q = R.pick([[1, 2], [2, 3], [3, 4], [4, 5], [5, 6]]), C = q[1] * p[1] * R.ri(1, 4), Bv = C * q[0] / q[1], a = Bv * p[0] / p[1];
      if (!Number.isInteger(Bv) || !Number.isInteger(a) || a < 3) return null;
      return mk(R, { q: LNG(`अनूचे वय मीराच्या वयाच्या ${p[0]}/${p[1]} आहे आणि मीराचे वय आजोबांच्या वयाच्या ${q[0]}/${q[1]} आहे. आजोबांचे वय ${C} वर्षे असेल तर अनूचे वय किती?`, `Anu's age is ${p[0]}/${p[1]} of Meera's age and Meera's age is ${q[0]}/${q[1]} of Grandpa's age. If Grandpa is ${C}, how old is Anu?`),
        a: LNG(`${a} वर्षे`, `${a} years`), w: [Bv, C * p[0] / p[1], a + p[0], a * 2].filter(v => Number.isInteger(v) && v !== a).map(v => LNG(`${v} वर्षे`, `${v} years`)),
        steps: [LNG(`मीरा = ${C} × ${q[0]}/${q[1]} = ${Bv}`, `Meera = ${C} × ${q[0]}/${q[1]} = ${Bv}`), LNG(`अनू = ${Bv} × ${p[0]}/${p[1]} = ${a}`, `Anu = ${Bv} × ${p[0]}/${p[1]} = ${a}`), TRB('साखळी शेवटून सुरू करा — ज्याचे वय माहीत आहे त्याच्यापासून', 'start the chain from the end — from the person whose age is known')] });
    }
    const n = R.ri(3, 6), av = R.ri(8, 30), y = R.ri(3, 8), a = av + y;
    return mk(R, { q: LNG(`${y} वर्षांपूर्वी ${n} भावंडांच्या वयांची सरासरी ${av} वर्षे होती. तर आज त्यांची सरासरी किती?`, `${y} years ago the average age of ${n} brothers and sisters was ${av} years. What is their average age today?`),
      a: LNG(`${a} वर्षे`, `${a} years`), w: [av + n * y, av, av + y * 2, av - y].filter(v => v !== a && v > 0).map(v => LNG(`${v} वर्षे`, `${v} years`)),
      steps: [LNG(`प्रत्येकाचे वय ${y} ने वाढले → सरासरीही ${y} ने वाढली`, `Everyone is ${y} years older → the average also rises by ${y}`), `${av} + ${y} = ${a}`, TRB('सर्वांचे वय सारखेच वाढले तर सरासरी तेवढीच वाढते — लोकांची संख्या लागत नाही', 'when everyone gets older by the same years the average rises by those years — the number of people does not matter')] });
  });

  // ── विधाने व निष्कर्ष: तीन गट, सर्व शक्य वेन रचना तपासून (कोणता निष्कर्ष नक्की निघतो) ──
  const SYN7 = [['पेन', 'पेन', 'pens'], ['पुस्तके', 'पुस्तक', 'books'], ['खुर्च्या', 'खुर्ची', 'chairs'], ['फुले', 'फूल', 'flowers'], ['झाडे', 'झाड', 'trees'], ['घड्याळे', 'घड्याळ', 'clocks'], ['चेंडू', 'चेंडू', 'balls'], ['पिशव्या', 'पिशवी', 'bags'], ['गाड्या', 'गाडी', 'cars'], ['दगड', 'दगड', 'stones']];
  // a statement: [type, x, y] — type 0 all x are y, 1 some x are y, 2 no x is y, 3 some x are not y; sets 0, 1, 2
  const stTrue = ([t, x, y], M) => { const inX = M.filter(r => r >> x & 1), both = inX.filter(r => r >> y & 1);
    return t === 0 ? both.length === inX.length : t === 1 ? both.length > 0 : t === 2 ? both.length === 0 : both.length < inX.length; };
  const MODELS7 = (() => { const out = []; for (let mask = 1; mask < 128; mask++) { const M = []; for (let r = 1; r < 8; r++) if (mask >> (r - 1) & 1) M.push(r); if ([0, 1, 2].every(s => M.some(r => r >> s & 1))) out.push(M); } return out; })();
  defB('विधाने', 'r7syllog2', 'विधाने व निष्कर्ष — "सर्व / काही / एकही नाही" (सर्व शक्य वेन आकृत्या तपासून)', (R, Lv) => {
    const nouns = R.shuffle([...SYN7.keys()]).slice(0, 3).map(i => SYN7[i]);
    const say = ([t, x, y]) => { const X = nouns[x], Y = nouns[y]; return LNG([`सर्व ${X[0]} ${Y[0]} आहेत.`, `काही ${X[0]} ${Y[0]} आहेत.`, `एकही ${X[1]} ${Y[1]} नाही.`, `काही ${X[0]} ${Y[0]} नाहीत.`][t], [`All ${X[2]} are ${Y[2]}.`, `Some ${X[2]} are ${Y[2]}.`, `No ${X[2]} are ${Y[2]}.`, `Some ${X[2]} are not ${Y[2]}.`][t]); };
    const prem = [[R.pick(Lv === 1 ? [0, 0, 1] : [0, 1, 2]), 0, 1], [R.pick(Lv === 1 ? [0, 2] : [0, 1, 2]), 1, 2]];
    const ok = MODELS7.filter(M => prem.every(p => stTrue(p, M)));
    if (!ok.length) return null;
    const cands = []; for (let t = 0; t < 4; t++) for (const [x, y] of [[0, 2], [2, 0], [0, 1], [1, 0], [1, 2], [2, 1]]) cands.push([t, x, y]);
    const same = (a, b) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
    const follows = c => ok.every(M => stTrue(c, M));
    const good = cands.filter(c => follows(c) && !prem.some(p => same(p, c)) && !((c[0] === 1 || c[0] === 2) && prem.some(p => p[0] === c[0] && p[1] === c[2] && p[2] === c[1])));
    const goodAC = good.filter(c => c[1] !== 1 && c[2] !== 1);   // prefer a conclusion that joins the two end groups
    const pickFrom = goodAC.length ? goodAC : good; if (!pickFrom.length) return null;
    const ans = R.pick(pickFrom), bad = R.shuffle(cands.filter(c => !follows(c) && (c[1] === ans[1] || c[1] === ans[2] || c[2] === ans[1] || c[2] === ans[2])));
    if (bad.length < 3) return null;
    const why = c => (ok.some(M => stTrue(c, M)) ? LNG('काही आकृत्यांत खरे, काहींत नाही — नक्की नाही', 'true in some diagrams, false in others — not certain') : LNG('कोणत्याही आकृतीत खरे नाही', 'never true'));
    return mk(R, { q: LNG(`विधाने:\n1) ${say(prem[0])}\n2) ${say(prem[1])}\nया विधानांवरून कोणता निष्कर्ष नक्की निघतो?`, `Statements:\n1) ${say(prem[0])}\n2) ${say(prem[1])}\nWhich conclusion definitely follows from these statements?`),
      a: say(ans), w: bad.map(say),
      steps: [LNG(`तिन्ही गटांची वेन आकृती काढा: ${nouns.map(n => n[0]).join(', ')}`, `Draw a Venn diagram of the three groups: ${nouns.map(n => n[2]).join(', ')}`), LNG(`विधाने खरी ठेवून आकृती जितक्या प्रकारे काढता येते त्या सर्वांत "${say(ans)}" खरे राहते`, `In every way of drawing the diagram that keeps the statements true, "${say(ans)}" stays true`),
        ...bad.slice(0, 2).map(c => `${say(c)} — ${why(c)}`), TRB('"काही" साठी दोन वर्तुळे थोडी एकमेकांवर, "सर्व" साठी एक वर्तुळ दुसऱ्याच्या आत, "एकही नाही" साठी वेगळी वर्तुळे; निष्कर्ष प्रत्येक शक्य आकृतीत खरा असला तरच निघतो', '"some" = two circles that overlap, "all" = one circle inside the other, "no" = circles apart; a conclusion follows only if it is true in every possible diagram')] });
  });

  // ── माहितीचे कोडे: 4 व्यक्ती × 4 गोष्टी, संकेतांवरून एकच उत्तर (सर्व 24 रचना तपासून) ──
  const GRIDT = [{ mr: 'आवडता रंग', en: 'favourite colour', it: COL7.slice(0, 4), vm: 'ला आवडतो', ve: 'likes' },
    { mr: 'आवडते फळ', en: 'favourite fruit', it: [['आंबा', 'mango'], ['केळे', 'banana'], ['पेरू', 'guava'], ['चिकू', 'chikoo']], vm: 'ला आवडते', ve: 'likes' },
    { mr: 'आवडता खेळ', en: 'favourite game', it: [['क्रिकेट', 'cricket'], ['खो-खो', 'kho-kho'], ['कबड्डी', 'kabaddi'], ['बुद्धिबळ', 'chess']], vm: 'खेळतो/खेळते', ve: 'plays' }];
  const PERMS4 = (() => { const o = []; const go = (a) => { if (a.length === 4) { o.push(a); return; } for (let i = 0; i < 4; i++) if (!a.includes(i)) go([...a, i]); }; go([]); return o; })();
  defB('दिशा', 'r7gridPuzzle', 'माहितीचे कोडे — चार मुले व चार आवडी, संकेतांवरून कोणाला काय (एकच उत्तर)', (R, Lv) => {
    const th = GRIDT[R.ri(0, 2)], ppl = R.shuffle([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, 4), sol = R.shuffle([0, 1, 2, 3]);   // sol[p] = item of person p
    const it = i => LNG(...th.it[i]), pn = p => nm7(ppl[p]);
    // clue pool: [p, item, yes?]
    const pool = R.shuffle([0, 1, 2, 3].flatMap(p => [0, 1, 2, 3].filter(i => i !== sol[p]).map(i => [p, i, false]))).concat(R.shuffle([0, 1, 2, 3].map(p => [p, sol[p], true])).slice(0, Lv === 1 ? 2 : 1));
    const fit = (perm, cl) => cl.every(([p, i, y]) => (perm[p] === i) === y);
    const clues = []; for (const c of pool) { if (PERMS4.filter(pm => fit(pm, clues)).length === 1) break; if (PERMS4.filter(pm => fit(pm, [...clues, c])).length < PERMS4.filter(pm => fit(pm, clues)).length) clues.push(c); }
    if (PERMS4.filter(pm => fit(pm, clues)).length !== 1 || clues.length > (Lv === 1 ? 6 : 7)) return null;
    // say the clues person by person: "X likes neither A nor B"
    const lines = [0, 1, 2, 3].map(p => { const yes = clues.find(c => c[0] === p && c[2]), no = clues.filter(c => c[0] === p && !c[2]).map(c => it(c[1]));
      if (yes) return LNG(`${pn(p)} ची आवड: ${it(yes[1])}.`, `${pn(p)}: ${it(yes[1])}.`);
      return no.length ? LNG(`${pn(p)} ची आवड ${no.join(' किंवा ')} नाही.`, `${pn(p)}'s ${th.en} is not ${no.join(' or ')}.`) : null; }).filter(Boolean);
    const askP = R.r() < 0.5, p = R.ri(0, 3), i0 = sol[p];
    const q = LNG(`${ppl.map(nm7).join(', ')} या चार मुलांच्या आवडी (${th.mr}) वेगवेगळ्या आहेत: ${[0, 1, 2, 3].map(it).join(', ')}. (प्रत्येकाची एकच)\n${lines.join('\n')}\n`, `Four children ${ppl.map(nm7).join(', ')} each have a different ${th.en}: ${[0, 1, 2, 3].map(it).join(', ')}. (one each)\n${lines.join('\n')}\n`)
      + (askP ? LNG(`तर ${pn(p)} ची आवड कोणती?`, `What is ${pn(p)}'s ${th.en}?`) : LNG(`तर ${it(i0)} कोणाची आवड आहे?`, `Whose ${th.en} is ${it(i0)}?`));
    const table = [0, 1, 2, 3].map(x => `${pn(x)} – ${it(sol[x])}`).join(', ');
    return mk(R, { q, a: askP ? it(i0) : pn(p), w: askP ? [0, 1, 2, 3].filter(i => i !== i0).map(it) : [0, 1, 2, 3].filter(x => x !== p).map(pn),
      steps: [LNG('4 × 4 तक्ता करा; "नाही" असलेल्या जागी × करा', 'Make a 4 × 4 table and put × for every "not"'), LNG('ज्या ओळीत किंवा स्तंभात एकच जागा उरते ती भरा; मग त्या स्तंभात इतरांना ×', 'Fill any row or column with only one place left; then put × for the others in that column'),
        LNG(`पूर्ण तक्ता: ${table}`, `Full table: ${table}`), TRB('ज्या व्यक्तीला सर्वाधिक "नाही" आहेत तिथून सुरुवात करा — 3 "नाही" म्हणजे उरलेली चौथी गोष्ट तिची', 'start with the person with the most "not"s — three "not"s means the fourth thing is theirs')] });
  });

  // ── वाक्यांची सांकेतिक भाषा: शब्द ↔ अंक (क्रम बदललेला) ──
  const SCW = [['मोर', 'peacock'], ['नाचतो', 'dances'], ['बागेत', 'garden'], ['सुंदर', 'pretty'], ['पाऊस', 'rain'], ['आज', 'today'], ['पडतो', 'falls'], ['जोरात', 'loudly'], ['पक्षी', 'birds'], ['गातात', 'sing']];
  defB('सांकेतिक', 'r7sentCode', 'वाक्यांची सांकेतिक भाषा — तीन वाक्यांचे अंक-संकेत (क्रम बदललेला), एका शब्दाचा संकेत', (R, Lv) => {
    const W = R.shuffle([...SCW.keys()]).slice(0, 5), dg = R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5), code = w => dg[W.indexOf(w)], wd = w => LNG(...SCW[w]);
    const S3 = [[W[0], W[1], W[2]], [W[1], W[3], W[0]], [W[2], W[4], W[1]]].map(s => R.shuffle(s));
    const tgt = R.pick([0, 1, 2, 3, 4].map(i => W[i]));
    // deduce: intersection of codes of sentences with the word minus codes of sentences without it
    let cand = new Set(dg); S3.forEach(s => { const cs = s.map(code); if (s.includes(tgt)) cand = new Set([...cand].filter(c => cs.includes(c))); else cs.forEach(c => cand.delete(c)); });
    if (cand.size !== 1) return null;
    const a = code(tgt), show = s => `'${s.map(wd).join(' ')}' = ${R.shuffle(s.map(code)).join(' ')}`;
    const lines = S3.map(show);
    const inS = S3.map((s, i) => (s.includes(tgt) ? i + 1 : 0)).filter(Boolean);
    return mk(R, { q: LNG(`एका सांकेतिक भाषेत (शब्दांचा व अंकांचा क्रम सारखा नाही):\n${lines.join('\n')}\nतर '${wd(tgt)}' साठी कोणता अंक?`, `In a code language (the order of words and digits is not the same):\n${lines.join('\n')}\nWhich digit stands for '${wd(tgt)}'?`),
      a, w: dg.filter(d => d !== a),
      steps: [(inS.length > 1 ? LNG(`'${wd(tgt)}' वाक्य ${inS.join(' व ')} मध्ये आहे → त्या संकेतांत सामाईक अंक`, `'${wd(tgt)}' is in sentences ${inS.join(' and ')} → the digit common to their codes`) : LNG(`'${wd(tgt)}' फक्त वाक्य ${inS[0]} मध्ये आहे → त्याच्या संकेतातील अंक`, `'${wd(tgt)}' is only in sentence ${inS[0]} → one of the digits of its code`)), LNG(`ज्या वाक्यात हा शब्द नाही त्याचे अंक बाद करा → ${a}`, `Strike out the digits of a sentence without the word → ${a}`),
        TRB('एकच शब्द दोन वाक्यांत असेल तर त्याचा अंकही दोन्ही संकेतांत असतो — सामाईक शब्द ↔ सामाईक अंक', 'a word in two sentences has its digit in both codes — common word ↔ common digit')] });
  });

  // ── वेन: वर्तुळ, त्रिकोण, चौरस आणि त्यांतील संख्या ──
  const VSH = { c: p => (p[0] - 95) ** 2 + (p[1] - 85) ** 2 < 62 ** 2,
    s: p => p[0] > 110 && p[0] < 225 && p[1] > 30 && p[1] < 145,
    t: p => { const [x, y] = p, A = [25, 200], B = [235, 200], C = [132, 70]; const sd = (P, Q) => (Q[0] - P[0]) * (y - P[1]) - (Q[1] - P[1]) * (x - P[0]); const d1 = sd(A, B), d2 = sd(B, C), d3 = sd(C, A); return (d1 < 0 && d2 < 0 && d3 < 0) || (d1 > 0 && d2 > 0 && d3 > 0); } };
  const VREG = (() => { const best = {}; for (let x = 6; x < 254; x += 3) for (let y = 6; y < 214; y += 3) { const code = (VSH.c([x, y]) ? 1 : 0) | (VSH.t([x, y]) ? 2 : 0) | (VSH.s([x, y]) ? 4 : 0); if (!code) continue;
    let ok = 0; for (const [dx, dy] of [[0, 0], [11, 0], [-11, 0], [0, 9], [0, -9], [8, 7], [-8, 7], [8, -7], [-8, -7]]) { const p = [x + dx, y + dy]; if (((VSH.c(p) ? 1 : 0) | (VSH.t(p) ? 2 : 0) | (VSH.s(p) ? 4 : 0)) === code) ok++; }
    if (ok === 9 && !best[code]) best[code] = [x, y]; } return best; })();
  defB('वेन', 'r7shapeVenn', 'वर्तुळ, त्रिकोण, चौरस यांची वेन आकृती — दोन्हींत पण तिसऱ्यात नाही, फक्त एका आकृतीत, बेरीज', (R, Lv) => {
    const codes = Object.keys(VREG).map(Number); if (codes.length < 7) return null;
    const val = {}; const nums = R.shuffle([...Array(19).keys()].map(i => i + 2)).slice(0, 7); codes.forEach((c, i) => { val[c] = nums[i]; });
    const SN = [LNG('वर्तुळ', 'circle'), LNG('त्रिकोण', 'triangle'), LNG('चौरस', 'square')], SO = ['वर्तुळा', 'त्रिकोणा', 'चौरसा'], bits = c => [0, 1, 2].filter(b => c >> b & 1);
    let fig = `<path d="M25,200 L235,200 L132,70 Z" fill="none" stroke="#1d4ed8" stroke-width="2"/><rect x="110" y="30" width="115" height="115" fill="none" stroke="#b91c1c" stroke-width="2"/><circle cx="95" cy="85" r="62" fill="none" stroke="#15803d" stroke-width="2"/>`;
    codes.forEach(c => { fig += tx(VREG[c][0], VREG[c][1] + 5, val[c], 'font-size="14" font-weight="700"'); });
    const f = R.ri(0, Lv === 1 ? 1 : 4);
    let q, a, w, how;
    const sumOf = cs => cs.reduce((s, c) => s + val[c], 0);
    if (f === 0) { const [i, j] = R.shuffle([0, 1, 2]).slice(0, 2), k = 3 - i - j, c = (1 << i) | (1 << j); a = val[c]; q = LNG(`${SN[i]} आणि ${SN[j]} या दोन्हींत आहे पण ${SO[k]}त नाही अशी संख्या कोणती?`, `Which number is in both the ${SN[i]} and the ${SN[j]} but not in the ${SN[k]}?`); w = codes.filter(x => x !== c).map(x => val[x]); how = LNG(`${SN[i]} व ${SN[j]} यांच्या सामाईक भागातील, ${SO[k]}च्या बाहेरची जागा → ${a}`, `The shared part of the ${SN[i]} and the ${SN[j]}, outside the ${SN[k]} → ${a}`); }
    else if (f === 1) { a = val[7]; q = LNG('तिन्ही आकृत्यांत असलेली संख्या कोणती?', 'Which number is inside all three figures?'); w = codes.filter(x => x !== 7).map(x => val[x]); how = LNG(`तिन्ही आकृत्या एकमेकांवर येतात त्या जागी ${a}`, `Where all three figures overlap: ${a}`); }
    else if (f === 2) { const cs = codes.filter(c => bits(c).length === 2); a = sumOf(cs); q = LNG('बरोबर दोनच आकृत्यांत असलेल्या संख्यांची बेरीज किती?', 'What is the sum of the numbers that are in exactly two figures?'); w = [a + val[7], sumOf(codes.filter(c => bits(c).length === 1)), a - val[cs[0]], sumOf(codes) - a]; how = `${cs.map(c => val[c]).join(' + ')} = ${a}`; }
    else if (f === 3) { const cs = codes.filter(c => bits(c).length === 1); a = sumOf(cs); q = LNG('फक्त एकाच आकृतीत असलेल्या संख्यांची बेरीज किती?', 'What is the sum of the numbers that are in only one figure?'); w = [a + val[7], sumOf(codes.filter(c => bits(c).length === 2)), a - val[cs[0]], sumOf(codes) - a]; how = `${cs.map(c => val[c]).join(' + ')} = ${a}`; }
    else { const i = R.ri(0, 2), cs = codes.filter(c => c >> i & 1); a = sumOf(cs); q = LNG(`${SO[i]}तील सर्व संख्यांची बेरीज किती?`, `What is the sum of all the numbers inside the ${SN[i]}?`); w = [a - val[7], sumOf(codes.filter(c => (c >> i & 1) && bits(c).length === 1)), sumOf(codes) - a, a + 1]; how = `${cs.map(c => val[c]).join(' + ')} = ${a}`; }
    return mk(R, { fig: svg(250, 210, fig), q: LNG('आकृतीचे निरीक्षण करा. ', 'Look at the figure. ') + q, a, w,
      steps: [how, TRB('प्रत्येक संख्येसाठी "ती कोणकोणत्या आकृत्यांच्या आत आहे" ते बोटाने तपासा — रेषेच्या आत/बाहेर', 'for each number check with a finger which figures it is inside — inside or outside each line')] });
  });

  /* ── आकृती: हरवलेला तुकडा, लपलेली आकृती (उलटे), पारदर्शक कागदाची घडी ── */
  const CELL = 22;
  const keyCells = cs => cs.map(c => c.join(',')).sort().join(';');
  const normC = cs => { const mx = Math.min(...cs.map(c => c[0])), my = Math.min(...cs.map(c => c[1])); return cs.map(([x, y]) => [x - mx, y - my]); };
  const rotC = cs => normC(cs.map(([x, y]) => [-y, x])), flipC = cs => normC(cs.map(([x, y]) => [-x, y]));
  const canonC = cs => { let best = null, s = normC(cs); for (let f = 0; f < 2; f++) { for (let r = 0; r < 4; r++) { const k = keyCells(s); if (best === null || k < best) best = k; s = rotC(s); } s = flipC(s); } return best; };
  const connC = cs => { const set = new Set(cs.map(c => c.join(','))), seen = new Set([cs[0].join(',')]), st = [cs[0]]; while (st.length) { const [x, y] = st.pop(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = `${x + dx},${y + dy}`; if (set.has(k) && !seen.has(k)) { seen.add(k); st.push([x + dx, y + dy]); } } } return seen.size === cs.length; };
  const drawCells = (cs, ox, oy, fill) => cs.map(([x, y]) => `<rect x="${ox + x * CELL}" y="${oy + y * CELL}" width="${CELL}" height="${CELL}" fill="${fill}" stroke="#334155" stroke-width="1.2"/>`).join('');
  defB('अपूर्ण व लपलेली', 'r7piece', 'हरवलेला तुकडा — चौरस पूर्ण करणारा तुकडा (तुकडा फिरवलेला)', (R, Lv) => {
    const N = Lv === 1 ? 4 : 5, sz = Lv === 1 ? 4 : Lv === 2 ? 5 : 6;
    // grow a piece from a border cell
    let pc = [[R.ri(0, N - 1), 0]]; if (R.r() < 0.5) pc = [[0, R.ri(0, N - 1)]];
    for (let z = 0; z < 60 && pc.length < sz; z++) { const [x, y] = R.pick(pc), [dx, dy] = R.pick([[1, 0], [-1, 0], [0, 1], [0, -1]]), c = [x + dx, y + dy]; if (c[0] >= 0 && c[1] >= 0 && c[0] < N && c[1] < N && !pc.some(p => p[0] === c[0] && p[1] === c[1])) pc.push(c); }
    if (pc.length < sz || new Set(pc.map(c => c[0])).size < 2 || new Set(pc.map(c => c[1])).size < 2) return null;
    const rest = []; for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) if (!pc.some(p => p[0] === x && p[1] === y)) rest.push([x, y]);
    if (!connC(rest)) return null;
    const base = canonC(pc), wrong = [];
    for (let z = 0; z < 200 && wrong.length < 3; z++) {   // move one cell of the piece → a near-miss shape that no turn or flip can make equal
      const i = R.ri(0, pc.length - 1), others = pc.filter((_, j) => j !== i), [x, y] = R.pick(others), [dx, dy] = R.pick([[1, 0], [-1, 0], [0, 1], [0, -1]]), c = [x + dx, y + dy];
      if (others.some(p => p[0] === c[0] && p[1] === c[1])) continue; const sh = normC([...others, c]);
      if (!connC(sh) || canonC(sh) === base || wrong.some(wc => canonC(wc) === canonC(sh))) continue; wrong.push(sh);
    }
    if (wrong.length < 3) return null;
    const turn = cs => { let s = normC(cs); for (let r = R.ri(Lv === 1 ? 0 : 1, 3); r > 0; r--) s = rotC(s); return s; };
    const shapes = [turn(pc), ...wrong.map(turn)], W = 6 * CELL + 8;
    const pics = shapes.map(cs => { const w = Math.max(...cs.map(c => c[0])) + 1, h = Math.max(...cs.map(c => c[1])) + 1; return drawCells(cs, (W - w * CELL) / 2, (W - h * CELL) / 2, '#fde68a'); });
    const M = N * CELL, fig = svg(M + 20, M + 20, drawCells(rest, 10, 10, '#93c5fd') + `<rect x="10" y="10" width="${M}" height="${M}" fill="none" stroke="#111" stroke-width="2" stroke-dasharray="6 4"/>`);
    return picMk(R, { fig, q: LNG('आकृतीतील चौरसाचा एक तुकडा काढला आहे. खालीलपैकी कोणता तुकडा (गरज तर फिरवून) त्या रिकाम्या जागी बसवला तर चौरस पूर्ण होईल?', 'A piece has been taken out of the square in the figure. Which piece (turned if needed) fills the empty part and completes the square?'),
      steps: L => [LNG(`रिकाम्या जागी ${sz} छोटे चौरस आहेत; त्यांचा आकार नीट पाहा`, `The empty part has ${sz} small squares; look at its shape`), LNG(`तुकडा ${L} फिरवला की रिकाम्या जागेशी तंतोतंत जुळतो`, `Piece ${L}, when turned, matches the empty part exactly`),
        LNG('बाकीच्या तुकड्यांत एक छोटा चौरस वेगळ्या जागी आहे — कसेही फिरवले तरी ते बसत नाहीत', 'In the other pieces one small square is in a different place — no turn makes them fit'),
        TRB('रिकाम्या जागेतील छोटे चौरस मोजा आणि सर्वांत लांब ओळ / कोपरा पाहा; मग तुकडा मनात फिरवून तेच जुळते का ते तपासा', 'count the small squares of the gap and note its longest row or corner; then turn each piece in your mind and check')] }, pics, W, W);
  });

  // lattice figures: edges between lattice points (unit h / v / diagonal)
  const U = 40, ekey = ([a, b]) => { const p = [a, b].map(q => q.join(',')).sort(); return p.join('|'); };
  const EUNI = (() => { const o = []; for (let x = 0; x <= 2; x++) for (let y = 0; y <= 2; y++) { if (x < 2) o.push([[x, y], [x + 1, y]]); if (y < 2) o.push([[x, y], [x, y + 1]]); if (x < 2 && y < 2) { o.push([[x, y], [x + 1, y + 1]]); o.push([[x + 1, y], [x, y + 1]]); } } return o; })();
  const onSeg = (p, [a, b]) => { const cr = (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); if (Math.abs(cr) > 1e-9) return false; const d = (p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1]), L2 = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2; return d >= -1e-9 && d <= L2 + 1e-9; };
  const covered = (seg, F) => { for (let k = 0; k <= 8; k++) { const p = [seg[0][0] + (seg[1][0] - seg[0][0]) * k / 8, seg[0][1] + (seg[1][1] - seg[0][1]) * k / 8]; if (!F.some(f => onSeg(p, f))) return false; } return true; };
  const normE = es => { const mx = Math.min(...es.flat().map(p => p[0])), my = Math.min(...es.flat().map(p => p[1])); return es.map(e => e.map(([x, y]) => [x - mx, y - my])); };
  const embeds = (shape, F) => { for (let dx = -2; dx <= 2; dx += 0.5) for (let dy = -2; dy <= 2; dy += 0.5) if (shape.every(e => covered(e.map(([x, y]) => [x + dx, y + dy]), F))) return true; return false; };
  const growE = (R, pool, n) => { let es = [R.pick(pool)]; for (let z = 0; z < 80 && es.length < n; z++) { const pts = es.flat().map(p => p.join(',')), c = R.pick(pool); if (es.some(e => ekey(e) === ekey(c))) continue; if (c.some(p => pts.includes(p.join(',')))) es.push(c); } return es.length === n ? es : null; };
  const drawE = (es, ox, oy, col = '#111') => es.map(([a, b]) => ln(ox + a[0] * U, oy + a[1] * U, ox + b[0] * U, oy + b[1] * U, `stroke="${col}" stroke-width="2.4" stroke-linecap="round"`)).join('');
  defB('अपूर्ण व लपलेली', 'r7hidden2', 'लपलेली आकृती (उलटे) — मोठ्या आकृतीत लपलेली लहान आकृती कोणती', (R, Lv) => {
    const border = EUNI.filter(([a, b]) => (a[0] === b[0] && (a[0] === 0 || a[0] === 2)) || (a[1] === b[1] && (a[1] === 0 || a[1] === 2)));
    const inner = R.shuffle(EUNI.filter(e => !border.includes(e))).slice(0, Lv === 1 ? 5 : Lv === 2 ? 7 : 9), F = [...border, ...inner];
    const n = Lv === 1 ? 3 : 4, ans = growE(R, F, n); if (!ans) return null;
    const ansN = normE(ans);
    if (ans.every(e => border.includes(e))) return null;
    const wrong = [];
    for (let z = 0; z < 300 && wrong.length < 3; z++) { const g = growE(R, EUNI, n); if (!g) continue; const gn = normE(g), k = gn.map(ekey).sort().join(';');
      if (embeds(gn, F) || k === ansN.map(ekey).sort().join(';') || wrong.some(w => w.map(ekey).sort().join(';') === k)) continue; wrong.push(gn); }
    if (wrong.length < 3 || !embeds(ansN, F)) return null;
    const W = 2 * U + 24, pics = [ansN, ...wrong].map(es => drawE(es, 12, 4));
    const fig = svg(2 * U + 24, 2 * U + 24, drawE(F, 12, 12));
    return picMk(R, { fig, q: LNG('खालीलपैकी कोणती आकृती वरील मोठ्या आकृतीत जशीच्या तशी (त्याच आकाराची, त्याच दिशेने) लपलेली आहे?', 'Which of these figures is hidden in the big figure exactly as it is (same size, same direction)?'),
      steps: L => [LNG(`आकृती ${L} च्या सर्व रेषा मोठ्या आकृतीत त्याच दिशेने व त्याच लांबीच्या सापडतात`, `Every line of figure ${L} is found in the big figure with the same direction and length`), LNG('बाकीच्या आकृत्यांतील किमान एक रेषा मोठ्या आकृतीत त्या जागी नाही', 'Each other figure has at least one line that is not there in the big figure'),
        TRB('लहान आकृतीतील सर्वांत वेगळी रेषा (उदा. तिरपी) आधी मोठ्या आकृतीत शोधा आणि तिथून बाकीच्या रेषा जुळवा', 'first find the most unusual line of the small figure (say a slanting one) in the big figure and match the rest from there')] }, pics, W, 2 * U + 8);
  });

  defB('कागदाची घडी', 'r7foldOver', 'पारदर्शक कागदाची घडी — ठिपकेदार रेषेवर घडी घातल्यावर दिसणारी आकृती', (R, Lv) => {
    // sheet 4 × 3 units, fold line x = 2; edges on the lattice
    const E = []; for (let x = 0; x <= 4; x++) for (let y = 0; y <= 3; y++) { if (x < 4) E.push([[x, y], [x + 1, y]]); if (y < 3) E.push([[x, y], [x, y + 1]]); if (x < 4 && y < 3) { E.push([[x, y], [x + 1, y + 1]]); E.push([[x + 1, y], [x, y + 1]]); } }
    const leftE = E.filter(e => e.every(p => p[0] <= 2) && !(e[0][0] === 2 && e[1][0] === 2)), rightE = E.filter(e => e.every(p => p[0] >= 2) && !(e[0][0] === 2 && e[1][0] === 2));
    const L = R.shuffle(leftE).slice(0, Lv === 1 ? 3 : 4), Rt = R.shuffle(rightE).slice(0, Lv === 1 ? 2 : 3);
    const mir = e => e.map(([x, y]) => [4 - x, y]), sh = e => e.map(([x, y]) => [x + 2, y]), vf = e => e.map(([x, y]) => [4 - x, 3 - y]);
    const setK = es => [...new Set(es.map(ekey))].sort().join(';');
    const right = [...Rt, ...L.map(mir)], cands = [right, [...Rt, ...L.map(sh)], [...Rt, ...L.map(vf)], L.map(mir), [...Rt, ...L.slice(1).map(mir)]];
    const keys = cands.map(setK); if (new Set(keys.slice(0, 3)).size < 3) return null;
    const opts = [0]; for (let i = 1; i < cands.length && opts.length < 4; i++) if (!opts.some(j => keys[j] === keys[i])) opts.push(i);
    if (opts.length < 4) return null;
    const S2 = 30, sheet = (es, ox, oy, x0, x1) => `<rect x="${ox}" y="${oy}" width="${(x1 - x0) * S2}" height="${3 * S2}" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>` + es.map(([a, b]) => ln(ox + (a[0] - x0) * S2, oy + a[1] * S2, ox + (b[0] - x0) * S2, oy + b[1] * S2, 'stroke="#111" stroke-width="2.4" stroke-linecap="round"')).join('');
    const fig = svg(4 * S2 + 20, 3 * S2 + 20, sheet([...L, ...Rt], 10, 10, 0, 4) + ln(10 + 2 * S2, 4, 10 + 2 * S2, 3 * S2 + 16, 'stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 4"'));
    const pics = opts.map(i => sheet(cands[i], 10, 4, 2, 4));
    return picMk(R, { fig, q: LNG('आकृती पारदर्शक कागदावर काढली आहे. ठिपकेदार (लाल) रेषेवर घडी घालून डावा भाग उजव्या भागावर आणला तर कशी आकृती दिसेल?', 'The figure is drawn on a transparent sheet. If the sheet is folded on the dotted (red) line so that the left half lies on the right half, what will you see?'),
      steps: Lb => [LNG('घडी घातल्यावर डाव्या भागाच्या रेषा घडीच्या रेषेशी आरशासारख्या उलटतात (जवळची रेषा जवळच, लांबची लांबच)', 'On folding, the lines of the left half turn over like a mirror image in the fold line (near stays near, far stays far)'),
        LNG('उजव्या भागाच्या रेषा जशाच्या तशा राहतात — कागद पारदर्शक म्हणून दोन्ही दिसतात', 'The lines of the right half stay as they are — the sheet is transparent, so both are seen'), LNG(`म्हणून बरोबर आकृती ${Lb}`, `So the right figure is ${Lb}`),
        TRB('डाव्या भागातील प्रत्येक रेषेचे घडीपासूनचे अंतर मोजा; घडीनंतर ती उजवीकडे तेवढ्याच अंतरावर येते, वर-खाली बदलत नाही', 'measure each left-half line from the fold; after folding it is the same distance to the right, and up-down does not change')] }, pics, 2 * S2 + 20, 3 * S2 + 8);
  });

})(this);
