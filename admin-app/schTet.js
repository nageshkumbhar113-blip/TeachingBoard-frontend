/* ════════════════════════════════════════
   schTet.js — महाटेट (MAHATET) engine, exam key 'tet1' (पेपर 1, इ. 1ली–5वी). Owner 2026-12-06.
   Built from the official papers 2013–2025 (E:\TET PAPERS, catalog_P1.md): every kind of question that came,
   in the forms the paper-setter uses — "कोणी मांडले?", "… नाही / अयोग्य" (⟲, about a quarter of the paper),
   जोड्या लावा (⇄), विधानांचे संच (∑), योग्य क्रम, उदाहरणावरून संकल्पना.
   Part 1: बालमानसशास्त्र व अध्यापनशास्त्र (प्र. 61–90). Knowledge subjects cannot be "computed", so they are
   FACT TABLES (checked against the D.Ed./B.Ed. syllabus and the papers) + generic forms that make many
   questions from every fact. Each fact is 'मराठी|English'. More facts: Admin › 📚 साठा (later).
   No AI. Adds types to SCH.T, lessons to SCH.GROUPS.tet1, English to SCH.EN_TYPES.
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const S = root.SCH; if (!S) return;
  const LNG = (mr, en) => (S.lang === 'en' && en !== undefined ? en : mr);
  const T = S.T;
  const L2 = s => { const [m, e] = String(s).split('|'); return LNG(m, e === undefined ? m : e); };   // 'मराठी|English' → the language now
  const OPT = ['A', 'B', 'C', 'D'];

  // ── a question from a right answer + wrong ones (all strings) ──
  function q4(R, q, a, wrong, steps = []) {
    const ws = [...new Set(wrong.filter(w => w && w !== a))];
    if (ws.length < 3) return null;
    const opts = R.shuffle([a, ...R.shuffle(ws).slice(0, 3)]);
    return { q, fig: '', sfig: '', options: { A: opts[0], B: opts[1], C: opts[2], D: opts[3] }, answer: OPT[opts.indexOf(a)], steps };
  }

  /* ═════════════ 1. FACT TABLES — बालमानसशास्त्र व अध्यापनशास्त्र ═════════════
     REL: [lesson, category, left, right] — one left may have many rights (then "not related" questions work)
     categories (CAT) give the sentence of each form. */
  const REL = [];
  const rel = (lesson, cat, left, rights) => rights.forEach(r => REL.push([lesson, cat, left, r]));

  // ── अध्ययन उपपत्ती ──
  rel('learn', 'th', 'थॉर्नडाईक|Thorndike', ['प्रयत्न-प्रमाद उपपत्ती|Trial and error theory', 'संबंधवाद (उद्दीपक-प्रतिसाद बंध)|Connectionism (S–R bond)', 'तत्परता, सराव व परिणामाचे नियम|Laws of readiness, exercise and effect', 'समान घटकांची अध्ययन संक्रमण उपपत्ती|Identical elements theory of transfer', 'मांजर व कोडे-पेटीचा प्रयोग|Cat and puzzle-box experiment']);
  rel('learn', 'th', 'पावलॉव|Pavlov', ['अभिजात अभिसंधान|Classical conditioning', 'कुत्रा, घंटा व लाळेचा प्रयोग|Dog, bell and saliva experiment', 'विलोपन व उत्स्फूर्त पुनरागमन|Extinction and spontaneous recovery']);
  rel('learn', 'th', 'स्किनर|Skinner', ['साधक (क्रियाप्रसूत) अभिसंधान|Operant conditioning', 'प्रबलन (Reinforcement)|Reinforcement', 'क्रमन्वित अध्ययन|Programmed learning', 'स्किनर पेटी (उंदीर, कबुतर)|Skinner box (rats, pigeons)']);
  rel('learn', 'th', 'कोहलर|Köhler', ['अंतर्दृष्टी (सूझ) उपपत्ती|Insight theory', 'चिंपांझी सुलतानचा प्रयोग|Experiment with the chimpanzee Sultan', 'गेस्टाल्ट मानसशास्त्र|Gestalt psychology']);
  rel('learn', 'th', 'बांडुरा|Bandura', ['सामाजिक (निरीक्षणात्मक) अध्ययन उपपत्ती|Social (observational) learning theory', 'बोबो बाहुलीचा प्रयोग|Bobo doll experiment', 'आदर्शाचे अनुकरण (Modelling)|Modelling']);
  rel('learn', 'th', 'टॉलमन|Tolman', ['चिन्ह (संकेत) अध्ययन उपपत्ती|Sign learning theory', 'सुप्त अध्ययन|Latent learning', 'उंदीर व चक्रव्यूहाचे प्रयोग|Rats in a maze']);
  rel('learn', 'th', 'हल|Hull', ['प्रेरणा-न्यूनता उपपत्ती|Drive-reduction theory']);
  rel('learn', 'th', 'गॅग्ने|Gagné', ['अध्ययनाचे श्रेणीबद्ध प्रकार|Hierarchy of types of learning', 'अध्यापनाच्या नऊ घटना|Nine events of instruction']);
  rel('learn', 'th', 'ऑसुबेल|Ausubel', ['अर्थपूर्ण शाब्दिक अध्ययन|Meaningful verbal learning', 'पूर्वसंघटक (Advance organizer)|Advance organizer', 'ग्रहणशील अध्ययन|Reception learning']);
  rel('learn', 'th', 'ब्रूनर|Bruner', ['शोधाधारित अध्ययन|Discovery learning', 'कृतीरूप, प्रतिमारूप व प्रतीकात्मक अवस्था|Enactive, iconic and symbolic modes', 'सर्पिल (चक्राकार) अभ्यासक्रम|Spiral curriculum']);
  rel('learn', 'th', 'लेविन|Lewin', ['क्षेत्रीय उपपत्ती (जीवन-अवकाश)|Field theory (life space)']);
  rel('learn', 'th', 'जड|Judd', ['सामान्यीकरणाची अध्ययन संक्रमण उपपत्ती|Generalisation theory of transfer']);
  rel('learn', 'th', 'वॅटसन|Watson', ['वर्तनवाद|Behaviourism']);
  rel('learn', 'th', 'एबिंगहॉस|Ebbinghaus', ['विस्मरणाचा वक्र|Forgetting curve']);
  rel('learn', 'def', 'धन अध्ययन संक्रमण|Positive transfer of learning', ['आधीचे अध्ययन नव्या अध्ययनाला मदत करते (सायकल → मोटारसायकल)|earlier learning helps new learning (bicycle → motorcycle)']);
  rel('learn', 'def', 'ऋण अध्ययन संक्रमण|Negative transfer of learning', ['आधीचे अध्ययन नव्या अध्ययनात अडथळा आणते|earlier learning gets in the way of new learning']);
  rel('learn', 'def', 'शून्य अध्ययन संक्रमण|Zero transfer of learning', ['आधीच्या अध्ययनाचा नव्या अध्ययनावर काहीच परिणाम होत नाही|earlier learning has no effect on new learning']);
  rel('learn', 'def', 'प्रबलन|Reinforcement', ['इष्ट प्रतिसाद पुन्हा होण्यासाठी दिलेले बक्षीस/प्रोत्साहन|a reward that makes a wanted response happen again']);
  rel('learn', 'def', 'विलोपन|Extinction', ['प्रबलन थांबवल्याने शिकलेला प्रतिसाद हळूहळू नाहीसा होणे|a learnt response fades when reinforcement stops']);

  // ── विकासाचे सिद्धांत ──
  rel('devth', 'th', 'पियाजे|Piaget', ['बोधात्मक (संज्ञानात्मक) विकास सिद्धांत|Theory of cognitive development', 'आत्मसातीकरण व समायोजन|Assimilation and accommodation', 'स्कीमा (बोधरचना)|Schema', 'बोधात्मक विकासाच्या चार अवस्था|Four stages of cognitive development']);
  rel('devth', 'th', 'वायगॉट्स्की|Vygotsky', ['सामाजिक-सांस्कृतिक विकास सिद्धांत|Socio-cultural theory', 'निकटतम विकास क्षेत्र (ZPD)|Zone of Proximal Development (ZPD)', 'आधार देणे (Scaffolding)|Scaffolding']);
  rel('devth', 'th', 'कोहलबर्ग|Kohlberg', ['नैतिक विकास सिद्धांत|Theory of moral development', 'पूर्व-परंपरागत, परंपरागत व उत्तर-परंपरागत स्तर|Pre-conventional, conventional and post-conventional levels', 'हाईन्झची दुविधा|Heinz dilemma']);
  rel('devth', 'th', 'एरिक्सन|Erikson', ['मनो-सामाजिक विकासाच्या आठ अवस्था|Eight stages of psychosocial development', 'ओळख विरुद्ध भूमिका-गोंधळ (कौमार्य)|Identity vs role confusion (adolescence)']);
  rel('devth', 'th', 'फ्रॉईड|Freud', ['मनोविश्लेषण|Psychoanalysis', 'इदम्, अहम् व पराहम्|Id, ego and superego', 'मनो-लैंगिक विकास अवस्था|Psychosexual stages of development']);
  rel('devth', 'stage', 'संवेदन-कारक अवस्था|Sensorimotor stage', ['वस्तुस्थायित्व|Object permanence', 'इंद्रिये व हालचालींतून शिकणे|Learning through the senses and movement']);
  rel('devth', 'stage', 'पूर्व-क्रियात्मक अवस्था|Preoperational stage', ['स्वकेंद्रितता|Egocentrism', 'सजीववाद (निर्जीव वस्तू सजीव मानणे)|Animism (thinking objects are alive)', 'प्रतीकात्मक खेळ|Symbolic play']);
  rel('devth', 'stage', 'मूर्त क्रियात्मक अवस्था|Concrete operational stage', ['संधारण (Conservation)|Conservation', 'उलटक्षमता (Reversibility)|Reversibility', 'वर्गीकरण व क्रम लावणे|Classification and seriation']);
  rel('devth', 'stage', 'औपचारिक क्रियात्मक अवस्था|Formal operational stage', ['अमूर्त विचार|Abstract thinking', 'परिकल्पना-निगमन तर्क|Hypothetico-deductive reasoning']);
  rel('devth', 'age', 'संवेदन-कारक अवस्था|Sensorimotor stage', ['जन्म ते 2 वर्षे|Birth to 2 years']);
  rel('devth', 'age', 'पूर्व-क्रियात्मक अवस्था|Preoperational stage', ['2 ते 7 वर्षे|2 to 7 years']);
  rel('devth', 'age', 'मूर्त क्रियात्मक अवस्था|Concrete operational stage', ['7 ते 11 वर्षे|7 to 11 years']);
  rel('devth', 'age', 'औपचारिक क्रियात्मक अवस्था|Formal operational stage', ['11 वर्षांनंतर|After 11 years']);
  rel('devth', 'def', 'पूर्व-परंपरागत स्तर (कोहलबर्ग)|Pre-conventional level (Kohlberg)', ['शिक्षा टाळणे व बक्षीस मिळवणे यावर आधारित नैतिकता|morality based on avoiding punishment and getting rewards']);
  rel('devth', 'def', 'परंपरागत स्तर (कोहलबर्ग)|Conventional level (Kohlberg)', ['समाजाची मान्यता व कायद्याचे पालन यावर आधारित नैतिकता|morality based on social approval and obeying the law']);
  rel('devth', 'def', 'उत्तर-परंपरागत स्तर (कोहलबर्ग)|Post-conventional level (Kohlberg)', ['सार्वत्रिक नैतिक तत्त्वांवर आधारित नैतिकता|morality based on universal ethical principles']);
  rel('devth', 'def', 'इदम् (Id)|Id', ['सुखतत्त्वावर चालणारा व्यक्तिमत्त्वाचा भाग|the part of personality run by the pleasure principle']);
  rel('devth', 'def', 'अहम् (Ego)|Ego', ['वास्तवतत्त्वावर चालणारा व्यक्तिमत्त्वाचा भाग|the part of personality run by the reality principle']);
  rel('devth', 'def', 'पराहम् (Superego)|Superego', ['नैतिकता व सदसद्विवेक|morality and conscience']);
  rel('devth', 'def', 'आत्मसातीकरण|Assimilation', ['नवी माहिती असलेल्या बोधरचनेत सामावून घेणे|fitting new information into an existing schema']);
  rel('devth', 'def', 'समायोजन|Accommodation', ['नव्या माहितीनुसार बोधरचनेत बदल करणे|changing the schema to fit new information']);
  rel('devth', 'def', 'निकटतम विकास क्षेत्र (ZPD)|Zone of Proximal Development', ['मूल एकट्याने करू शकते आणि मदतीने करू शकते यांतील अंतर|the gap between what a child can do alone and with help']);

  // ── बाल विकास (धडा 1) — data: E:\TET PAPERS\Data\P1\1_CDP\01_dev.md (बालभारती 11वी बालविकास प्र.2, मानसशास्त्र प्र.4, PYQ 2013–2024) ──
  rel('dev', 'def', 'वाढ|Growth', ['संख्यात्मक बदल (उंची, वजन), जो ठरावीक वयानंतर थांबतो|a quantitative change (height, weight) that stops at a certain age']);
  rel('dev', 'def', 'विकास|Development', ['सर्व अंगांचा गुणात्मक बदल, जो गर्भधारणेपासून मृत्यूपर्यंत चालतो|a qualitative change in every area, from conception till death']);
  rel('dev', 'def', 'परिपक्वता|Maturation', ['जन्मतः असलेल्या क्षमतांचे प्रशिक्षणाशिवाय वयानुसार आपोआप उलगडणे|inborn abilities unfolding with age by themselves, without training']);
  rel('dev', 'def', 'अध्ययन|Learning', ['अनुभव व सरावामुळे वर्तनात होणारा बदल|a change in behaviour that comes from experience and practice']);
  rel('dev', 'def', 'मस्तकाधोमुखी विकास|Cephalocaudal development', ['डोक्याकडून पायाकडे होणारा विकास|development from the head down to the feet']);
  rel('dev', 'def', 'केंद्राकडून बाह्याकडे विकास|Proximodistal development', ['शरीराच्या मध्यापासून (पाठीचा कणा) हात व बोटांकडे होणारा विकास|development from the centre of the body (spine) out to the arms and fingers']);
  rel('dev', 'def', 'सामान्याकडून विशिष्टाकडे विकास|General to specific development', ['आधी संपूर्ण शरीराची हालचाल, मग विशिष्ट अवयवांची|whole-body movement first, then movement of particular parts']);
  rel('dev', 'def', 'साधर्म्याचा नियम|Law of similarity', ['मुले आई-वडिलांसारखी असतात|children resemble their parents']);
  rel('dev', 'def', 'विविधतेचा नियम|Law of variation', ['एकाच आई-वडिलांची भावंडेही एकमेकांहून वेगळी असतात|even children of the same parents differ from each other']);
  rel('dev', 'def', 'परागमनाचा नियम|Law of regression', ['अतिबुद्धिमान किंवा अतिमंद आई-वडिलांची मुले सरासरीकडे झुकतात|children of very gifted or very dull parents tend towards the average']);
  rel('dev', 'def', 'जातिविकासात्मक क्रिया|Phylogenetic functions', ['प्रशिक्षणाशिवाय वयानुसार येणाऱ्या क्रिया (रांगणे, बसणे, चालणे)|skills that come with age without training (crawling, sitting, walking)']);
  rel('dev', 'def', 'व्यक्तिविकासात्मक क्रिया|Ontogenetic functions', ['प्रशिक्षण व सरावाने येणाऱ्या क्रिया (पोहणे, सायकल चालवणे, नृत्य)|skills that need training and practice (swimming, cycling, dancing)']);
  // अवस्था → ओळख (मराठी TET: किशोरावस्था = 6–12, कुमारावस्था = 12–18 — PYQ 2013-73)
  rel('dev', 'kstage', 'प्रसवपूर्व अवस्था|Prenatal stage', ['आयुष्यातील सर्वात वेगवान विकास|the fastest development in the whole of life', 'गर्भधारणेपासून जन्मापर्यंतचा काळ|the time from conception to birth', 'आईचा आहार, आरोग्य व औषधे यांचा परिणाम|affected by the mother\'s diet, health and medicines']);
  rel('dev', 'kstage', 'नवजात अवस्था|Neonatal stage', ['सर्वात लहान अवस्था|the shortest stage', 'बाहेरच्या वातावरणाशी मोठे समायोजन|a big adjustment to the world outside', 'दिवसातून 18–20 तास झोप|sleeping 18–20 hours a day']);
  rel('dev', 'kstage', 'अर्भकावस्था|Infancy', ['पायाभूत वय — सवयी व भावनांचा पाया|the foundation age — habits and emotions take root', 'साधारण 12व्या महिन्यात चालायला लागणे|starting to walk at about 12 months', 'झपाट्याने शारीरिक व कारक विकास|fast physical and motor development']);
  rel('dev', 'kstage', 'पूर्व बाल्यावस्था|Early childhood', ['प्रश्न विचारण्याचे (जिज्ञासेचे) वय|the questioning age (age of curiosity)', 'खेळण्यांचे वय|the toy age', 'पूर्वशालेय वय|the pre-school age']);
  rel('dev', 'kstage', 'किशोरावस्था (उत्तर बाल्यावस्था)|Late childhood', ['टोळी (गट) करून खेळण्याचे वय|the gang age', 'वाचन, लेखन व गणन कौशल्यांचा विकास|reading, writing and number skills develop', 'शारीरिक विकासाचा वेग तुलनेने मंद|physical growth is fairly slow']);
  rel('dev', 'kstage', 'कुमारावस्था|Adolescence', ['अंतःस्रावांमुळे झपाट्याने शारीरिक बदल|fast body changes because of hormones', 'स्वतःच्या ओळखीचा शोध|the search for one\'s own identity', 'अमूर्त व आदर्शवादी विचार|abstract and idealistic thinking', 'भावनिक अस्थिरता|emotional ups and downs']);
  rel('dev', 'kage', 'प्रसवपूर्व अवस्था|Prenatal stage', ['गर्भधारणा ते जन्म|conception to birth']);
  rel('dev', 'kage', 'नवजात अवस्था|Neonatal stage', ['जन्म ते 2 आठवडे|birth to 2 weeks']);
  rel('dev', 'kage', 'अर्भकावस्था|Infancy', ['2 आठवडे ते 2 वर्षे|2 weeks to 2 years']);
  rel('dev', 'kage', 'पूर्व बाल्यावस्था|Early childhood', ['2 ते 6 वर्षे|2 to 6 years']);
  rel('dev', 'kage', 'किशोरावस्था (उत्तर बाल्यावस्था)|Late childhood', ['6 ते 12 वर्षे|6 to 12 years']);
  rel('dev', 'kage', 'कुमारावस्था|Adolescence', ['12 ते 18 वर्षे|12 to 18 years']);
  // तत्त्व ← उदाहरण
  rel('dev', 'pex', 'मस्तकाधोमुखी दिशा|Cephalocaudal direction', ['बाळ आधी मान सावरते, मग बसते आणि शेवटी चालते|a baby first holds up its head, then sits, and walks last']);
  rel('dev', 'pex', 'केंद्राकडून बाह्याकडे दिशा|Proximodistal direction', ['बाळ आधी खांद्यापासून हात हलवते, मग बोटांनी लहान वस्तू उचलते|a baby first moves the whole arm from the shoulder, later picks up small things with the fingers']);
  rel('dev', 'pex', 'सामान्याकडून विशिष्टाकडे|General to specific', ['आधी सगळे शरीर हलवून प्रतिसाद, मग फक्त हात पुढे करून खेळणे पकडणे|first whole-body wriggling, later reaching out just a hand for the toy']);
  rel('dev', 'pex', 'विकासात व्यक्तिभेद असतात|There are individual differences', ['एकाच वयाची दोन मुले वेगवेगळ्या महिन्यांत चालायला लागतात|two children of the same age start walking in different months']);
  rel('dev', 'pex', 'विकास सातत्यपूर्ण असतो|Development is continuous', ['दात अचानक दिसतो, पण त्याची तयारी गर्भावस्थेपासूनच सुरू असते|a tooth appears suddenly, but it has been forming since before birth']);
  rel('dev', 'pex', 'विकासाची क्षेत्रे परस्परसंबंधित असतात|The areas of development are interrelated', ['निरोगी मूल सामाजिक व बौद्धिकदृष्ट्याही अधिक सक्रिय असते|a healthy child is also more active socially and mentally']);
  rel('dev', 'pex', 'विकास = परिपक्वता + अध्ययन|Development = maturation + learning', ['हात तयार झाल्याशिवाय कितीही शिकवले तरी मूल लिहू शकत नाही|however much you teach, a child cannot write until the hand is ready']);
  // विचारवंत
  rel('dev', 'th', 'गाल्टन|Galton', ['अनुवंशवाद — बुद्धिमत्ता प्रामुख्याने अनुवंशाने ठरते (Hereditary Genius)|hereditarianism — intelligence comes mainly from heredity (Hereditary Genius)', 'जुळ्यांचा अभ्यास|the study of twins']);
  rel('dev', 'th', 'वॅटसन|Watson', ['परिसरवाद — "मला डझनभर निरोगी मुले द्या…"|environmentalism — "give me a dozen healthy infants…"']);
  rel('dev', 'th', 'मेंडेल|Mendel', ['आनुवंशिकतेचे नियम (वाटाण्याच्या रोपांवर प्रयोग)|the laws of inheritance (experiments on pea plants)']);
  rel('dev', 'th', 'स्टॅन्ले हॉल|Stanley Hall', ['कुमारावस्था म्हणजे वादळ व तणावाचा काळ|adolescence as a time of storm and stress']);

  // ── बुद्धिमत्ता व व्यक्तिमत्त्व ──
  rel('intel', 'th', 'स्पिअरमन|Spearman', ['द्विघटक उपपत्ती (g व s घटक)|Two-factor theory (g and s)']);
  rel('intel', 'th', 'थॉर्नडाईक|Thorndike', ['बहुघटक उपपत्ती|Multi-factor theory']);
  rel('intel', 'th', 'थर्स्टन|Thurstone', ['समूह घटक उपपत्ती (प्राथमिक मानसिक क्षमता)|Group-factor theory (primary mental abilities)']);
  rel('intel', 'th', 'गिलफर्ड|Guilford', ['बुद्धीचे संरचना प्रारूप (120 घटक)|Structure of intellect model (120 factors)']);
  rel('intel', 'th', 'गार्डनर|Gardner', ['बहुविध बुद्धिमत्ता उपपत्ती|Theory of multiple intelligences']);
  rel('intel', 'th', 'गोलमन|Goleman', ['भावनिक बुद्धिमत्ता|Emotional intelligence']);
  rel('intel', 'th', 'बिने|Binet', ['पहिली बुद्धिमापन कसोटी (1905)|The first intelligence test (1905)']);
  rel('intel', 'th', 'स्टर्न|Stern', ['बुद्धिगुणांक (IQ) ही संकल्पना|The idea of the intelligence quotient (IQ)']);
  rel('intel', 'th', 'युंग|Jung', ['अंतर्मुख व बहिर्मुख व्यक्तिमत्त्व|Introvert and extrovert personality']);
  rel('intel', 'th', 'क्रेश्मर|Kretschmer', ['शरीररचनेवरून व्यक्तिमत्त्वाचे प्रकार (स्थूल, खेळाडू, कृश)|Personality types from body build (pyknic, athletic, asthenic)']);
  rel('intel', 'th', 'शेल्डन|Sheldon', ['एंडोमॉर्फ, मेसोमॉर्फ व एक्टोमॉर्फ|Endomorph, mesomorph and ectomorph']);
  rel('intel', 'th', 'ऑलपोर्ट|Allport', ['व्यक्तिमत्त्वाची गुणविशेष (Trait) उपपत्ती|Trait theory of personality']);
  rel('intel', 'mi', 'भाषिक बुद्धिमत्ता|Linguistic intelligence', ['कवी, लेखक, वक्ता|poet, writer, speaker']);
  rel('intel', 'mi', 'तार्किक-गणितीय बुद्धिमत्ता|Logical-mathematical intelligence', ['शास्त्रज्ञ, गणितज्ञ|scientist, mathematician']);
  rel('intel', 'mi', 'अवकाशीय (दृश्य) बुद्धिमत्ता|Spatial (visual) intelligence', ['चित्रकार, वास्तुविशारद|painter, architect']);
  rel('intel', 'mi', 'सांगीतिक बुद्धिमत्ता|Musical intelligence', ['गायक, संगीतकार|singer, composer']);
  rel('intel', 'mi', 'शारीरिक-गतिसंवेदी बुद्धिमत्ता|Bodily-kinaesthetic intelligence', ['खेळाडू, नर्तक|athlete, dancer']);
  rel('intel', 'mi', 'आंतरव्यक्ती बुद्धिमत्ता|Interpersonal intelligence', ['इतरांना समजून घेणारा नेता, समुपदेशक|a leader or counsellor who understands others']);
  rel('intel', 'mi', 'व्यक्ती अंतर्गत बुद्धिमत्ता|Intrapersonal intelligence', ['स्वतःच्या भावना व क्षमता ओळखणारी व्यक्ती|a person who knows his or her own feelings and abilities']);
  rel('intel', 'mi', 'निसर्गवादी बुद्धिमत्ता|Naturalist intelligence', ['वनस्पती व प्राणी ओळखणारा निसर्गअभ्यासक|a nature-lover who recognises plants and animals']);

  // ── मानसिक प्रक्रिया, प्रेरणा, संरक्षण यंत्रणा ──
  rel('cog', 'def', 'अवधान|Attention', ['मनाचे एखाद्या गोष्टीवर केंद्रीकरण|focusing the mind on one thing']);
  rel('cog', 'def', 'संवेदना|Sensation', ['ज्ञानेंद्रियांनी उद्दीपक जाणणे (प्राथमिक मानसिक प्रक्रिया)|receiving a stimulus through a sense organ']);
  rel('cog', 'def', 'अवबोध|Perception', ['संवेदनाला अर्थ लावणे|giving meaning to a sensation']);
  rel('cog', 'def', 'प्रतिमा|Image', ['उद्दीपक नसताना पूर्वानुभव मनात पुन्हा उभा राहणे|a past experience coming back to mind without the stimulus']);
  rel('cog', 'def', 'कल्पना|Imagination', ['पूर्वानुभवांतून नवी मानसिक रचना करणे|making something new in the mind from past experiences']);
  rel('cog', 'def', 'विचार|Thinking', ['समस्येचे विश्लेषण करून उकल शोधण्याची मानसिक प्रक्रिया|the mental process of analysing a problem and finding a solution']);
  rel('cog', 'def', 'इंद्रियभ्रम|Illusion', ['उद्दीपक असताना चुकीचा अवबोध (पाण्यातील काठी वाकडी दिसणे)|a wrong perception of a real stimulus (a stick looks bent in water)']);
  rel('cog', 'def', 'चित्तभ्रम|Hallucination', ['उद्दीपक नसतानाही अवबोध होणे|a perception without any stimulus']);
  rel('motiv', 'mech', 'विस्थापन|Displacement', ['बॉसचा राग घरी मुलांवर काढणे|taking the anger at the boss out on the children at home']);
  rel('motiv', 'mech', 'कृतकसमर्थन (युक्तिकरण)|Rationalisation', ['न मिळालेल्या गोष्टीला "कोल्ह्याला द्राक्षे आंबट" म्हणणे|calling what one could not get "sour grapes"']);
  rel('motiv', 'mech', 'प्रक्षेपण|Projection', ['स्वतःचे दोष दुसऱ्यावर ढकलणे|putting one\'s own faults on others']);
  rel('motiv', 'mech', 'प्रतिगमन|Regression', ['लहान भावंड आल्यावर मोठे मूल पुन्हा अंगठा चोखू लागते|an older child starts thumb-sucking again when a baby is born']);
  rel('motiv', 'mech', 'उदात्तीकरण|Sublimation', ['आक्रमकता खेळाच्या मैदानात व्यक्त करणे|letting out aggression on the sports field']);
  rel('motiv', 'mech', 'प्रतिपूरण|Compensation', ['अभ्यासातील उणीव खेळात प्रावीण्य मिळवून भरून काढणे|making up for weak studies by excelling in sport']);
  rel('motiv', 'mech', 'तादात्म्य|Identification', ['मोठ्या व्यक्तींसोबतचे फोटो दाखवून स्वतःला मोठे भासवणे|showing photos with famous people to feel important']);
  rel('motiv', 'mech', 'दमन|Repression', ['दुःखद आठवणी नेणिवेत दडपणे|pushing painful memories into the unconscious']);
  rel('motiv', 'inst', 'पलायन|Escape', ['भीती|Fear']);
  rel('motiv', 'inst', 'युयुत्सा (लढणे)|Combat', ['क्रोध|Anger']);
  rel('motiv', 'inst', 'जिज्ञासा|Curiosity', ['आश्चर्य|Wonder']);
  rel('motiv', 'inst', 'पालकत्व|Parental instinct', ['वात्सल्य|Tender emotion']);
  rel('motiv', 'inst', 'तिरस्कार|Repulsion', ['घृणा|Disgust']);
  rel('motiv', 'inst', 'संचय|Acquisition', ['स्वामित्वभाव|Feeling of ownership']);
  rel('motiv', 'inst', 'निर्मिती|Construction', ['सृजनाचा आनंद|Feeling of creativeness']);
  rel('motiv', 'inst', 'हास्य|Laughter', ['मनोरंजन|Amusement']);
  rel('cog', 'brain', 'ललाटीय खंड|Frontal lobe', ['विचार, नियोजन व निर्णय|thinking, planning and decisions']);
  rel('cog', 'brain', 'पार्श्वललाटीय खंड|Parietal lobe', ['स्पर्श, वेदना व तापमानाची संवेदना|touch, pain and temperature']);
  rel('cog', 'brain', 'शंखाकृती खंड|Temporal lobe', ['ऐकणे (श्रवण)|hearing']);
  rel('cog', 'brain', 'पश्चकपाल (पार्श्वमस्तिष्क) खंड|Occipital lobe', ['पाहणे (दृष्टी)|seeing (vision)']);
  rel('cog', 'brain', 'डावा मेंदू|Left brain', ['तर्क, भाषा व गणित|logic, language and mathematics']);
  rel('cog', 'brain', 'उजवा मेंदू|Right brain', ['भावना, सर्जनशीलता व कला|emotions, creativity and art']);
  rel('motiv', 'th', 'मॅकडूगल|McDougall', ['सहजप्रवृत्तींची उपपत्ती (14 सहजप्रवृत्ती)|Theory of instincts (14 instincts)']);
  rel('motiv', 'th', 'मॅस्लो|Maslow', ['गरजांचा श्रेणीक्रम|Hierarchy of needs']);
  rel('cog', 'th', 'वुंट|Wundt', ['मानसशास्त्राची पहिली प्रयोगशाळा (1879, लाइपझिग)|The first psychology laboratory (1879, Leipzig)']);
  rel('motiv', 'th', 'फ्रॉईड|Freud', ['संरक्षण यंत्रणा (मनोविश्लेषण)|Defence mechanisms (psychoanalysis)']);

  // ── अध्यापनशास्त्र ──
  rel('ped', 'maxim', 'ज्ञाताकडून अज्ञाताकडे|Known to unknown', ['घरातील वस्तूंपासून सुरुवात करून नवी संकल्पना शिकवणे|starting from things at home to teach a new idea']);
  rel('ped', 'maxim', 'सोप्याकडून अवघडाकडे|Simple to complex', ['आधी एक-अंकी, मग दोन-अंकी बेरीज शिकवणे|teaching one-digit addition first, then two-digit']);
  rel('ped', 'maxim', 'मूर्ताकडून अमूर्ताकडे|Concrete to abstract', ['आधी मणी मोजून मग अंक लिहायला शिकवणे|counting beads first, then writing numerals']);
  rel('ped', 'maxim', 'विशेषाकडून सामान्याकडे|Particular to general', ['अनेक त्रिकोणांचे कोन मोजून 180° चा नियम काढणे|measuring the angles of many triangles to reach the 180° rule']);
  rel('ped', 'maxim', 'पूर्णाकडून अंशाकडे|Whole to part', ['आधी पूर्ण वाक्य, मग शब्द व अक्षरे शिकवणे|teaching the whole sentence first, then words and letters']);
  rel('ped', 'th', 'किलपॅट्रिक|Kilpatrick', ['प्रकल्प पद्धत|Project method']);
  rel('ped', 'th', 'हेलन पार्कहर्स्ट|Helen Parkhurst', ['डाल्टन योजना|Dalton plan']);
  rel('ped', 'th', 'फ्रोबेल|Froebel', ['बालोद्यान (किंडरगार्टन)|Kindergarten']);
  rel('ped', 'th', 'मारिया मॉन्टेसरी|Maria Montessori', ['मॉन्टेसरी पद्धत|Montessori method']);
  rel('ped', 'th', 'जॉन ड्यूई|John Dewey', ['कृतीतून शिक्षण (प्रयोगवाद)|Learning by doing (pragmatism)']);
  rel('ped', 'th', 'आर्मस्ट्राँग|Armstrong', ['स्वयंशोध (ह्युरिस्टिक) पद्धत|Heuristic method']);
  rel('ped', 'th', 'हिल्डा टाबा|Hilda Taba', ['उद्गामी विचार प्रतिमान|Inductive thinking model']);
  rel('ped', 'th', 'रिचर्ड सचमन|Richard Suchman', ['पृच्छा प्रशिक्षण प्रतिमान|Inquiry training model']);
  rel('ped', 'th', 'ब्लूम|Bloom', ['शैक्षणिक उद्दिष्टांचे वर्गीकरण (1956)|Taxonomy of educational objectives (1956)']);
  rel('ped', 'th', 'डेव्ह|Dave', ['क्रियात्मक क्षेत्राचे वर्गीकरण|Taxonomy of the psychomotor domain']);
  rel('ped', 'th', 'क्रॅथवोल|Krathwohl', ['भावात्मक क्षेत्राचे वर्गीकरण|Taxonomy of the affective domain']);
  rel('ped', 'th', 'रॉजर बायबी|Roger Bybee', ['5E अध्यापन प्रतिमान|The 5E instructional model']);
  rel('ped', 'th', 'कार्ल रॉजर्स|Carl Rogers', ['अनुभवजन्य (विद्यार्थीकेंद्रित) अध्ययन|Experiential (student-centred) learning']);
  rel('ped', 'bloom', 'ज्ञान|Knowledge', ['व्याख्या सांगणे, आठवणे|defining, recalling']);
  rel('ped', 'bloom', 'आकलन|Comprehension', ['स्वतःच्या शब्दांत स्पष्ट करणे|explaining in one\'s own words']);
  rel('ped', 'bloom', 'उपयोजन|Application', ['सूत्र वापरून नवे उदाहरण सोडवणे|using a formula to solve a new problem']);
  rel('ped', 'bloom', 'विश्लेषण|Analysis', ['घटक, फरक व कारणे शोधणे|finding parts, differences and causes']);
  rel('ped', 'bloom', 'मूल्यमापन|Evaluation', ['योग्य-अयोग्य ठरवणे, निर्णय देणे|judging right and wrong, deciding']);

  // ── मूल्यमापन, समावेशक शिक्षण व धोरणे ──
  rel('eval', 'def', 'विश्वसनीयता|Reliability', ['कसोटी पुन्हा तपासली तरी गुण सारखेच येणे|the same marks every time the test is checked']);
  rel('eval', 'def', 'सप्रमाणता|Validity', ['जे मोजायचे तेच कसोटी मोजते|the test measures what it is meant to measure']);
  rel('eval', 'def', 'वस्तुनिष्ठता|Objectivity', ['तपासणारा बदलला तरी गुण बदलत नाहीत|marks do not change with the examiner']);
  rel('eval', 'def', 'उपयुक्तता (व्यवहार्यता)|Usability', ['वेळ, खर्च व वापर या दृष्टीने सोयीस्कर|convenient in time, cost and use']);
  rel('eval', 'def', 'आकारिक मूल्यमापन|Formative evaluation', ['अध्यापन चालू असताना सुधारणेसाठी केलेले मूल्यमापन|evaluation during teaching, to improve it']);
  rel('eval', 'def', 'संकलित मूल्यमापन|Summative evaluation', ['सत्राच्या शेवटी निकालासाठी केलेले मूल्यमापन|evaluation at the end, for the result']);
  rel('eval', 'def', 'निदानात्मक कसोटी|Diagnostic test', ['अध्ययनातील नेमक्या अडचणी शोधणारी कसोटी|a test that finds the exact learning difficulties']);
  rel('eval', 'def', 'उपचारात्मक अध्यापन|Remedial teaching', ['अडचणी दूर करण्यासाठी पुन्हा शिकवणे|teaching again to remove the difficulties']);
  rel('incl', 'ld', 'डिस्लेक्सिया|Dyslexia', ['वाचनातील अक्षमता|difficulty in reading']);
  rel('incl', 'ld', 'डिसग्राफिया|Dysgraphia', ['लेखनातील अक्षमता|difficulty in writing']);
  rel('incl', 'ld', 'डिस्कॅल्क्युलिया|Dyscalculia', ['गणितातील अक्षमता|difficulty with numbers and mathematics']);
  rel('incl', 'ld', 'डिसप्रॅक्सिया|Dyspraxia', ['हालचालींच्या समन्वयातील अक्षमता|difficulty in coordinating movements']);
  rel('incl', 'ld', 'अफेसिया|Aphasia', ['भाषा समजणे व बोलणे यांतील अक्षमता|difficulty in understanding and speaking language']);
  rel('incl', 'policy', 'शिक्षण हक्क कायदा (RTE) 2009|Right to Education Act (RTE) 2009', ['6 ते 14 वयोगटासाठी मोफत व सक्तीचे शिक्षण|free and compulsory education for children aged 6 to 14', 'खाजगी शाळांत दुर्बल घटकांसाठी 25% जागा|25% seats in private schools for weaker sections', '1 एप्रिल 2010 पासून लागू|in force from 1 April 2010']);
  rel('incl', 'policy', 'राष्ट्रीय अभ्यासक्रम आराखडा (NCF) 2005|National Curriculum Framework (NCF) 2005', ['ज्ञान शाळेबाहेरील जीवनाशी जोडणे|connecting knowledge to life outside school', 'घोकंपट्टीऐवजी समजून शिकणे|learning with understanding instead of rote learning', 'पाठ्यपुस्तकापलीकडे अभ्यासक्रम समृद्ध करणे|enriching the curriculum beyond the textbook']);
  rel('incl', 'policy', 'राष्ट्रीय शैक्षणिक धोरण (NEP) 2020|National Education Policy (NEP) 2020', ['5+3+3+4 शालेय रचना|the 5+3+3+4 school structure', 'मातृभाषेतून (किमान 5वीपर्यंत) शिक्षणावर भर|teaching in the mother tongue (at least up to class 5)']);

  // ── योग्य क्रम (SEQ) ──
  const SEQ = {
    ped: [
      ['ब्लूमच्या बोधात्मक उद्दिष्टांचा|Bloom\'s cognitive objectives', ['ज्ञान|Knowledge', 'आकलन|Comprehension', 'उपयोजन|Application', 'विश्लेषण|Analysis', 'संश्लेषण|Synthesis', 'मूल्यमापन|Evaluation']],
      ['5E प्रतिमानाच्या टप्प्यांचा|The 5E model\'s phases', ['Engage|Engage', 'Explore|Explore', 'Explain|Explain', 'Elaborate|Elaborate', 'Evaluate|Evaluate']],
      ['डेव्ह यांच्या क्रियात्मक क्षेत्राचा|Dave\'s psychomotor domain', ['अनुकरण|Imitation', 'हाताळणी (क्रियाकौशल्य)|Manipulation', 'अचूकता|Precision', 'सुसूत्रता (संधीकरण)|Articulation', 'नैसर्गिकता (स्वाभाविकीकरण)|Naturalisation']],
      ['क्रॅथवोल यांच्या भावात्मक क्षेत्राचा|Krathwohl\'s affective domain', ['ग्रहण|Receiving', 'प्रतिसाद|Responding', 'मूल्य देणे|Valuing', 'संघटन|Organisation', 'स्वभाववैशिष्ट्यीकरण|Characterisation']],
    ],
    motiv: [
      ['मॅस्लोच्या गरजांच्या श्रेणीक्रमाचा (खालून वर)|Maslow\'s hierarchy of needs (bottom to top)', ['शारीरिक गरजा|Physiological needs', 'सुरक्षितता|Safety', 'प्रेम व आपलेपणा|Love and belonging', 'आत्मसन्मान|Esteem', 'आत्मसाक्षात्कार|Self-actualisation']],
    ],
    cog: [
      ['स्मरणाच्या टप्प्यांचा|The stages of memory', ['अध्ययन (ग्रहण)|Learning', 'धारणा|Retention', 'प्रत्यावहन|Recall', 'प्रत्यभिज्ञान|Recognition']],
    ],
    devth: [
      ['पियाजेच्या बोधात्मक विकासाच्या अवस्थांचा|Piaget\'s stages of cognitive development', ['संवेदन-कारक|Sensorimotor', 'पूर्व-क्रियात्मक|Preoperational', 'मूर्त क्रियात्मक|Concrete operational', 'औपचारिक क्रियात्मक|Formal operational']],
      ['कोहलबर्ग यांच्या नैतिक विकासाच्या स्तरांचा|Kohlberg\'s levels of moral development', ['पूर्व-परंपरागत|Pre-conventional', 'परंपरागत|Conventional', 'उत्तर-परंपरागत|Post-conventional']],
    ],
  };

  // ── the sentences of each category ──
  const CAT = {
    th: {   // person → idea
      who: r => LNG(`"${r}" — हे खालीलपैकी कोणत्या मानसशास्त्रज्ञ / शिक्षणतज्ज्ञाशी संबंधित आहे?`, `"${r}" is linked with which of the following psychologists / educationists?`),
      what: l => LNG(`${l} यांचे नाव खालीलपैकी कशाशी जोडले जाते?`, `${l}'s name is linked with which of the following?`),
      not: l => LNG(`खालीलपैकी कोणती बाब ${l} यांच्याशी संबंधित नाही?`, `Which of the following is NOT linked with ${l}?`),
      head: ['मानसशास्त्रज्ञ / तज्ज्ञ|Psychologist / expert', 'उपपत्ती / संकल्पना|Theory / idea'],
    },
    def: {   // term → meaning
      who: r => LNG(`"${r}" — ही खालीलपैकी कोणत्या संज्ञेची व्याख्या / वर्णन आहे?`, `"${r}" — this describes which of the following?`),
      what: l => LNG(`"${l}" म्हणजे काय?`, `What is "${l}"?`),
      head: ['संज्ञा|Term', 'अर्थ|Meaning'],
    },
    stage: {
      who: r => LNG(`पियाजे यांच्या मते "${r}" हे वैशिष्ट्य कोणत्या अवस्थेत दिसते?`, `According to Piaget, "${r}" is seen in which stage?`),
      what: l => LNG(`पियाजे यांच्या "${l}" या अवस्थेचे वैशिष्ट्य कोणते?`, `Which is a feature of Piaget's ${l}?`),
      not: l => LNG(`पियाजे यांच्या "${l}" या अवस्थेचे वैशिष्ट्य नसलेले विधान कोणते?`, `Which is NOT a feature of Piaget's ${l}?`),
      head: ['अवस्था|Stage', 'वैशिष्ट्य|Feature'],
    },
    age: {
      who: r => LNG(`पियाजे यांच्या मते साधारण ${r} हा कालावधी कोणत्या अवस्थेचा आहे?`, `According to Piaget, about ${r} is which stage?`),
      what: l => LNG(`पियाजे यांची ${l} साधारण कोणत्या वयात असते?`, `At about what age is Piaget's ${l}?`),
      head: ['अवस्था|Stage', 'वय|Age'],
    },
    mi: {
      who: r => LNG(`हावर्ड गार्डनर यांच्या मते ${r} यांच्यामध्ये प्रामुख्याने कोणती बुद्धिमत्ता दिसते?`, `According to Howard Gardner, which intelligence is strong in a ${r}?`),
      what: l => LNG(`गार्डनर यांच्या "${l}" चे उत्तम उदाहरण कोणते?`, `Which is a good example of Gardner's "${l}"?`),
      head: ['बुद्धिमत्ता|Intelligence', 'उदाहरण|Example'],
    },
    mech: {
      who: r => LNG(`"${r}" — हे कोणत्या संरक्षण यंत्रणेचे उदाहरण आहे?`, `"${r}" — this is an example of which defence mechanism?`),
      what: l => LNG(`"${l}" या संरक्षण यंत्रणेचे उदाहरण कोणते?`, `Which is an example of the defence mechanism "${l}"?`),
      head: ['संरक्षण यंत्रणा|Defence mechanism', 'उदाहरण|Example'],
    },
    inst: {
      who: r => LNG(`मॅकडूगल यांच्या मते "${r}" ही भावना कोणत्या सहजप्रवृत्तीशी निगडित आहे?`, `According to McDougall, the emotion "${r}" goes with which instinct?`),
      what: l => LNG(`मॅकडूगल यांच्या मते "${l}" या सहजप्रवृत्तीशी निगडित भावना कोणती?`, `According to McDougall, which emotion goes with the instinct "${l}"?`),
      head: ['सहजप्रवृत्ती|Instinct', 'भावना|Emotion'],
    },
    brain: {
      who: r => LNG(`"${r}" हे काम मेंदूच्या कोणत्या भागाशी प्रामुख्याने संबंधित आहे?`, `"${r}" is mainly linked with which part of the brain?`),
      what: l => LNG(`मेंदूचा "${l}" प्रामुख्याने कोणते काम करतो?`, `What is the "${l}" of the brain mainly responsible for?`),
      head: ['मेंदूचा भाग|Part of the brain', 'काम|Work'],
    },
    maxim: {
      who: r => LNG(`शिक्षक "${r}" — यात कोणते अध्यापन सूत्र वापरले आहे?`, `A teacher is ${r}. Which maxim of teaching is used?`),
      what: l => LNG(`"${l}" या अध्यापन सूत्राचे उदाहरण कोणते?`, `Which is an example of the maxim "${l}"?`),
      head: ['अध्यापन सूत्र|Maxim of teaching', 'उदाहरण|Example'],
    },
    bloom: {
      who: r => LNG(`ब्लूम यांच्या वर्गीकरणानुसार "${r}" हे कोणत्या स्तराचे उद्दिष्ट आहे?`, `In Bloom's taxonomy, "${r}" belongs to which level?`),
      what: l => LNG(`ब्लूम यांच्या "${l}" या स्तराचे उद्दिष्ट कोणते?`, `Which objective belongs to Bloom's "${l}" level?`),
      head: ['स्तर|Level', 'उद्दिष्ट|Objective'],
    },
    ld: {
      who: r => LNG(`"${r}" या अध्ययन अक्षमतेला काय म्हणतात?`, `What is the learning disability "${r}" called?`),
      what: l => LNG(`"${l}" ही कोणती अध्ययन अक्षमता आहे?`, `What kind of learning disability is "${l}"?`),
      head: ['अक्षमता|Disability', 'अडचण|Difficulty'],
    },
    policy: {
      who: r => LNG(`"${r}" — ही तरतूद / बाब कशाशी संबंधित आहे?`, `"${r}" — this belongs to which of the following?`),
      what: l => LNG(`${l} संदर्भात योग्य विधान कोणते?`, `Which statement is correct about the ${l}?`),
      not: l => LNG(`${l} संदर्भात खालीलपैकी कोणती बाब लागू नाही?`, `Which of the following does NOT belong to the ${l}?`),
      head: ['कायदा / धोरण|Act / policy', 'तरतूद|Provision'],
    },
    kstage: {
      who: r => LNG(`"${r}" — हे विकासाच्या कोणत्या अवस्थेचे वैशिष्ट्य आहे?`, `"${r}" — this is a feature of which stage of development?`),
      what: l => LNG(`"${l}" या अवस्थेचे वैशिष्ट्य कोणते?`, `Which is a feature of ${l}?`),
      not: l => LNG(`खालीलपैकी कोणते "${l}" या अवस्थेचे वैशिष्ट्य नाही?`, `Which of the following is NOT a feature of ${l}?`),
      head: ['अवस्था|Stage', 'वैशिष्ट्य|Feature'],
    },
    kage: {
      who: r => LNG(`विकासाच्या अवस्थांमध्ये ${r} या वयोगटाला काय म्हणतात?`, `Among the stages of development, what is the age group ${r} called?`),
      what: l => LNG(`"${l}" ही अवस्था कोणत्या वयोगटात असते?`, `What age group is ${l}?`),
      head: ['अवस्था|Stage', 'वयोगट|Age group'],
    },
    pex: {
      who: r => LNG(`"${r}" — यातून विकासाचे कोणते तत्त्व दिसते?`, `"${r}" — which principle of development does this show?`),
      what: l => LNG(`"${l}" या तत्त्वाचे उदाहरण कोणते?`, `Which is an example of the principle "${l}"?`),
      head: ['तत्त्व|Principle', 'उदाहरण|Example'],
    },
  };

  /* ── TF: योग्य व अयोग्य विधाने (PYQ: "योग्य विधान कोणते / अयोग्य विधान कोणते / अ-ब-क-ड पैकी योग्य") ──
     [lesson, topic 'मराठी|English', ok[], bad[]] — every bad one is a real trap from the papers or the books. */
  const TF = [
    ['dev', 'विकासाबाबत|about development',
      ['विकास गर्भधारणेपासून मृत्यूपर्यंत सातत्याने चालतो|development goes on all the time from conception till death',
       'विकास निश्चित क्रमाने होतो, म्हणून त्याचे भाकीत करता येते|development follows a set order, so it can be predicted',
       'विकासाचा वेग वेगवेगळ्या अवस्थांमध्ये वेगळा असतो|the speed of development is different at different stages',
       'विकासाची सर्व क्षेत्रे एकमेकांशी संबंधित असतात|all areas of development are linked with each other',
       'व्यक्ती आणि वातावरण यांच्या आंतरक्रियेतून विकास घडतो|development comes from the interaction of the person and the environment',
       'विकासावर अनुवंश आणि परिसर यांचा पूरक प्रभाव असतो|heredity and environment together shape development',
       'अनुवंशाने आलेल्या गुणदोषांचा परिणाम बालकाच्या विकासावर होतो|traits passed down by heredity affect the child\'s development',
       'विकास सामान्याकडून विशिष्टाकडे होतो|development goes from general to specific',
       'अनुवंश क्षमता ठरवतो, तर परिसर ती क्षमता किती गाठली जाईल ते ठरवतो|heredity sets the potential; environment decides how much of it is reached'],
      ['विकासाचा वेग सर्व व्यक्तींच्या बाबतीत सारखा असतो|the speed of development is the same for everyone',
       'विकास भौतिक परिमाणात मोजता येतो|development can be measured in physical units',
       'जसजसे वय वाढते तसतशी विकासाची गती वाढते|the older the child, the faster the development',
       'विकासाची विविध अंगे एकमेकांवर अवलंबून नसतात|the areas of development do not depend on each other',
       'विकासावर अनुवंशाने आलेल्या गुणदोषांचा परिणाम होत नाही|traits passed down by heredity do not affect development',
       'विकास विशिष्टाकडून सामान्याकडे होतो|development goes from specific to general',
       'विकास ठरावीक वयात पूर्णपणे थांबतो|development stops completely at a fixed age']],
    ['dev', 'वाढीबाबत|about growth',
      ['वाढ हा संख्यात्मक बदल आहे|growth is a quantitative change',
       'वाढ मोजता येते (उंची, वजन)|growth can be measured (height, weight)',
       'वाढ ठरावीक वयानंतर थांबते|growth stops after a certain age',
       'वाढ हा विकासाचा एक भाग आहे|growth is one part of development'],
      ['वाढ हा गुणात्मक बदल आहे|growth is a qualitative change',
       'वाढ आयुष्यभर चालू राहते|growth goes on all through life',
       'वाढ फक्त वर्तनातूनच जाणवते|growth can be seen only in behaviour',
       'वाढ व्यक्तीच्या सर्व अंगांचा बदल आहे|growth is a change in every area of a person']],
    ['dev', 'कुमारावस्थेबाबत (12–18 वर्षे)|about adolescence (12–18 years)',
      ['अंतःस्रावांमुळे शारीरिक बदल झपाट्याने होतात|hormones bring fast physical changes',
       'स्वतःची ओळख शोधण्याचा प्रयत्न सुरू होतो|the search for one\'s own identity begins',
       'विचार अमूर्त, तार्किक व आदर्शवादी होतो|thinking becomes abstract, logical and idealistic',
       'मनःस्वास्थ्य बिघडण्याची व अस्थिरतेची शक्यता असते|there is a risk of mental upset and instability',
       'मित्रांसोबत अधिक वेळ घालवावासा वाटतो|they want to spend more time with friends'],
      ['शारीरिक विकासाचा वेग मंद असतो|physical growth is slow',
       'विचार फक्त समोरच्या मूर्त वस्तूंपुरता मर्यादित असतो|thinking stays limited to concrete things in front of them',
       'हे खेळण्यांचे व प्रश्न विचारण्याचे वय असते|this is the toy age and the questioning age',
       'भावनिक स्थिरता सर्वाधिक असते|emotions are at their steadiest']],
    ['dev', 'किशोरावस्थेबाबत (6–12 वर्षे)|about late childhood (6–12 years)',
      ['हे टोळी (गट) करून खेळण्याचे वय आहे|this is the gang age',
       'वाचन, लेखन व गणन ही मूलभूत कौशल्ये विकसित होतात|the basic skills of reading, writing and numbers develop',
       'शारीरिक विकासाचा वेग तुलनेने मंद असतो|physical growth is fairly slow',
       'नवीन मित्र मिळवण्याकडे विशेष लक्ष असते|they are keen to make new friends',
       'पाठ केलेले सहसा विसरत नाहीत|what they learn by heart they seldom forget'],
      ['तारुण्यारंभ होऊन झपाट्याने शारीरिक बदल होतात|puberty brings fast physical changes',
       'स्वतःच्या ओळखीचा पेचप्रसंग निर्माण होतो|an identity crisis begins',
       'हे आयुष्यातील सर्वात वेगवान विकासाचे वय आहे|this is the fastest-growing time of life',
       'ही सर्वात लहान विकासावस्था आहे|this is the shortest stage of development']],
  ];

  /* ── SPLIT: two sides — "कोणता घटक अनुवंशाचा / परिसराचा?" (PYQ 2021-71) ── */
  const SPLIT = [
    ['dev', ['अनुवंश|heredity', 'परिसर|environment'],
      ['डोळ्यांचा रंग|eye colour', 'त्वचेचा रंग|skin colour', 'केसांचा प्रकार|type of hair', 'रक्तगट|blood group', 'उंचीची कमाल मर्यादा|the upper limit of height', 'पक्वतेचे वय|age of maturing', 'चेहऱ्याची ठेवण|shape of the face'],
      ['स्वभाव व वृत्ती|temperament and attitudes', 'बोलण्याची भाषा व बोली|the language and dialect spoken', 'सवयी|habits', 'मूल्ये|values', 'आवडीनिवडी|likes and dislikes', 'खाण्याच्या पद्धती|eating habits', 'पोशाखाची पद्धत|style of dress']],
    ['dev', ['जातिविकासात्मक (प्रशिक्षण नको)|phylogenetic (no training needed)', 'व्यक्तिविकासात्मक (प्रशिक्षण लागते)|ontogenetic (training needed)'],
      ['रांगणे|crawling', 'बसणे|sitting', 'चालणे|walking', 'सरपटणे|creeping', 'मान सावरणे|holding up the head'],
      ['पोहणे|swimming', 'सायकल चालवणे|cycling', 'नृत्य करणे|dancing', 'वाद्य वाजवणे|playing an instrument', 'चित्र रंगवणे|painting a picture']],
  ];

  /* ── EX: उदाहरणावरून ओळखा — a story with a child's name and age → the answer (PYQ: "उदाहरणावरून अवस्था / नियम") ── */
  const KIDS = [['सई', 'Sai', 'f'], ['राहुल', 'Rahul', 'm'], ['ओम', 'Om', 'm'], ['प्रिया', 'Priya', 'f'], ['आदित्य', 'Aditya', 'm'], ['मीरा', 'Meera', 'f'], ['साहिल', 'Sahil', 'm'], ['अनुष्का', 'Anushka', 'f']];
  const EX = [
    // [lesson, (R) => {q, a, w[]}] — strings 'मराठी|English'
    ['dev', R => {   // the stage from a child's age + what the child does
      const [mk, ek, g] = R.pick(KIDS), f = g === 'f';
      const v = (m, fm) => (f ? fm : m);   // Marathi verb ending by gender
      const st = R.pick([['पूर्व बाल्यावस्था|Early childhood', 3, 5, [`सतत "हे काय? ते का?" असे प्रश्न विचारत${v('ो', 'े')}|keeps asking "what is this? why?"`, `खेळण्यांमध्ये रम${v('तो', 'ते')}|loves playing with toys`]],
        ['किशोरावस्था (उत्तर बाल्यावस्था)|Late childhood', 7, 11, [`मित्रांचा गट करून खेळ${v('तो', 'ते')}|plays in a gang of friends`, `वाचन, लेखन व गणित नीट शिकू लाग${v('ला', 'ली')} आहे|is getting good at reading, writing and sums`]],
        ['कुमारावस्था|Adolescence', 13, 17, [`स्वतःच्या दिसण्याबद्दल फार जागरूक झा${v('ला', 'ली')} आहे|has become very conscious of looks`, `"मी कोण? मला पुढे काय व्हायचे?" असा विचार कर${v('तो', 'ते')}|wonders "who am I, what should I become?"`]],
        ['अर्भकावस्था|Infancy', 1, 1, [`नुकत${v('ाच', 'ीच')} आधाराशिवाय चालायला लाग${v('ला', 'ली')} आहे|has just started walking without help`, `पहिले शब्द बोलू लाग${v('ला', 'ली')} आहे|is saying the first words`]]]);
      const age = R.ri(st[1], st[2]);
      const [f1, f2] = st[3].map(x => x.split('|'));
      return { q: `${mk} ${age} वर्षांच${v('ा', 'ी')} आहे. ${v('तो', 'ती')} ${f1[0]} आणि ${f2[0]}. ${mk} विकासाच्या कोणत्या अवस्थेत आहे?|${ek} is ${age} year${age > 1 ? 's' : ''} old, ${f1[1]} and ${f2[1]}. Which stage of development is ${ek} in?`,
        a: st[0], w: ['प्रसवपूर्व अवस्था|Prenatal stage', 'नवजात अवस्था|Neonatal stage', 'अर्भकावस्था|Infancy', 'पूर्व बाल्यावस्था|Early childhood', 'किशोरावस्था (उत्तर बाल्यावस्था)|Late childhood', 'कुमारावस्था|Adolescence'] };
    }],
    ['dev', R => {   // the law of heredity from a family story (trap option: पुनरावृत्तीचा नियम — PYQ 2014-80)
      const lw = R.pick([['विविधतेचा नियम|Law of variation', 'एकाच आई-वडिलांची दोन मुले आहेत; एक शांत व गोरी, तर दुसरी चंचल व सावळी|the same parents have two children; one is calm and fair, the other restless and dark'],
        ['साधर्म्याचा नियम|Law of similarity', 'मुलाचे डोळे, नाक व आवाज अगदी वडिलांसारखे आहेत|the boy\'s eyes, nose and voice are just like his father\'s'],
        ['परागमनाचा नियम|Law of regression', 'अतिशय बुद्धिमान आई-वडिलांचे मूल हुशार आहे, पण त्यांच्याइतके नाही — सरासरीच्या जवळ आहे|the child of very bright parents is clever, but not as much as them — closer to average']]);
      const [m, e] = lw[1].split('|');
      return { q: `"${m}" — अनुवंशाचा कोणता नियम यातून दिसतो?|"${e}" — which law of heredity does this show?`,
        a: lw[0], w: ['साधर्म्याचा नियम|Law of similarity', 'विविधतेचा नियम|Law of variation', 'परागमनाचा नियम|Law of regression', 'पुनरावृत्तीचा नियम|Law of repetition'] };
    }],
  ];

  /* ── PYQ: TET चे खरे प्रश्न, मूळ शब्दांत (MSCE — mahatet.in), अधिकृत / पक्क्या उत्तरासह. फक्त मराठी. ⚠ उत्तरे इथे नाहीत. ── */
  const PYQ = [
    ['dev', 'TET 2021 · प्र. 70', 'प्रत्येक बालक हे वेगळे असून, ते निसर्गाचे एकमेव व अद्वितीय निर्मिती असते. त्यानुसार भावंडामध्ये सामाजिक, मानसिक, भावनिक व शारीरिक भेद खालीलपैकी अनुवंशाच्या कोणत्या नियमानुसार दिसून येतात?', ['साधर्म्याचा नियम', 'विविधतेचा नियम', 'परागमनाचा नियम', 'पुनरावृत्तीचा नियम'], 1],
    ['dev', 'TET 2021 · प्र. 71', 'मानवी प्राण्याची घडण अनुवंश व परिस्थिती यांच्या संयुक्त कार्यामुळेच होत असते. खाली दिलेल्या घटकांमध्ये कोणत्या घटकावर फक्त परिस्थितीचा प्रभाव दिसून येतो?', ['स्वभाव व वृत्ती', 'पक्वतेचे वय', 'बुद्धिमत्ता', 'डोळ्यांचा व शरीराचा रंग'], 0],
    ['dev', 'TET 2021 · प्र. 87', 'किशोरावस्थेतील बालकांच्या भावनिक विकासाबाबत खालीलपैकी कोणती बाब योग्य आहे?', ['अर्थ समजूनच पाठांतर करतात.', 'या वयातील मुलांची अवधानकक्षा अमर्यादित असते.', 'नीती-अनीतीची जाणीव असते.', 'पाठ केलेले सहसा विसरत नाहीत.'], 3],
    ['dev', 'TET 2017 · प्र. 67', '"अनुवंशापेक्षा परिसर म्हणजेच शिक्षण व सुसंस्कारमय वातावरण व्यक्तिमत्त्वाच्या जडणघडणीत महत्त्वाची भूमिका बजावते" असे मत कोणी व्यक्त करून प्रयोगाने सिध्द करून दाखवले?', ['टी.पी. नन', 'हेवर्ड व वॅटसन', 'टॉलमन', 'स्किनर'], 1],
    ['dev', 'TET 2017 · प्र. 87', 'खाली दिलेल्या बालकाच्या विकासाबाबत कोणते विधान समर्थन करते?', ['बालकाच्या विकासाची विविध अंगे एकमेकांवर अवलंबून नसतात', 'अनुवंशाने संक्रमित झालेल्या गुणदोषाचा परिणाम बालकावर होतो', 'जसजसे बालकाचे वय वाढते तसतशी विकासाची गती वाढते', 'भिन्न परिस्थिती व वातावरण यात वाढलेल्या बालकांच्या विविध कौशल्यात सारखेपणा आढळतो'], 1],
    ['dev', 'TET 2016 · प्र. 83', 'खाली दिलेल्या विकासाबद्दलच्या विधानांमध्ये कोणते विधान योग्य आहे?', ['विकास भौतिक परिमाणात मोजला जातो.', 'विकासाचा वेग सर्व व्यक्तिंच्या बाबतीत सारखा असतो.', 'विकास सुसंगत असलेच असे नाही.', 'व्यक्ती आणि वातावरण यात आंतरक्रिया होऊन विकास घडून येतो.'], 3],
    ['dev', 'TET 2014 · प्र. 80', 'खालीलपैकी कोणते अनुवंशासंबंधीचे नियम आहेत?\n(अ) साधर्म्याचा नियम  (ब) वैविध्याचा नियम\n(क) पुनरावृत्तीचा नियम  (ड) परागतीचा नियम', ['(ब), (क) आणि (ड)', '(अ), (क) आणि (ड)', '(अ), (ब) आणि (क)', '(अ), (ब) आणि (ड)'], 3],
    ['dev', 'TET 2014 · प्र. 81', 'व्यक्तिविकासासंदर्भात खालीलपैकी कोणते विधान योग्य आहे?', ['विकासावर वातावरणापेक्षा अनुवंशाचा अधिक प्रभाव असतो.', 'विकासावर अनुवंशापेक्षा वातावरणाचा अधिक प्रभाव असतो.', 'विकासावर अनुवंश आणि परिसर यांचा पूरक प्रभाव असतो.', 'विकासावर अनुवंशाने संक्रमित झालेल्या गुणदोषांचा परिणाम होत नाही.'], 2],
    ['dev', 'TET 2013 · प्र. 73', 'विकास अवस्थेतील वयोगट 6-12 वर्षे या कालावधीला ________ असे म्हणतात.', ['शैशवावस्था', 'किशोरावस्था', 'कुमारावस्था', 'पौगंडावस्था'], 1],
    ['dev', 'TET 2016 · प्र. 62', 'व्यक्तिगत भेदांच्या विविध क्षेत्रांचा योग्य गट कोणता आहे?', ['प्राविण्य, बुद्धिमत्ता, सर्जनशीलता', 'प्राविण्य, बुद्धिमत्ता, भावात्मक क्षेत्र', 'सर्जनशीलता, भावात्मक क्षेत्र, भावनिक बुद्धिमत्ता', 'वरील सर्व'], 3],
  ];

  // ── the forms ──
  const enOk = x => String(x).includes('|') || !/[ऀ-ॿ]/.test(x);   // a Marathi-only row (e.g. fresh साठा) never shows in English
  const pool = (lesson, cat) => REL.filter(r => r[0] === lesson && r[1] === cat && (S.lang !== 'en' || (enOk(r[2]) && enOk(r[3]))));
  const lefts = rows => [...new Set(rows.map(r => r[2]))];
  const rightsOf = (rows, l) => rows.filter(r => r[2] === l).map(r => r[3]);
  const catsOf = lesson => [...new Set(REL.filter(r => r[0] === lesson).map(r => r[1]))];
  const pickCat = (R, lesson, need) => { const cs = catsOf(lesson).filter(need); return cs.length ? R.pick(cs) : null; };

  // right → left ("कोणी मांडले?" / "ही कोणती संज्ञा?")
  function fWho(R, lesson) {
    const cat = pickCat(R, lesson, c => lefts(pool(lesson, c)).length >= 4); if (!cat) return null;
    const rows = pool(lesson, cat), row = R.pick(rows), ls = lefts(rows);
    const a = L2(row[2]), w = ls.filter(l => l !== row[2] && !rows.some(r => r[2] === l && r[3] === row[3])).map(L2);   // a left that also has this right is not a wrong option
    return q4(R, CAT[cat].who(L2(row[3])), a, w, [LNG(`${L2(row[3])} — ${a}`, `${L2(row[3])} — ${a}`)]);
  }
  // left → right
  function fWhat(R, lesson) {
    const cat = pickCat(R, lesson, c => lefts(pool(lesson, c)).length >= 4); if (!cat) return null;
    const rows = pool(lesson, cat), row = R.pick(rows);
    const own = new Set(rightsOf(rows, row[2])), w = rows.filter(r => !own.has(r[3])).map(r => L2(r[3]));
    return q4(R, CAT[cat].what(L2(row[2])), L2(row[3]), w, [LNG(`${L2(row[2])} — ${L2(row[3])}`, `${L2(row[2])} — ${L2(row[3])}`)]);
  }
  // ⟲ the one that does NOT belong (needs a left with 3+ rights)
  function fNot(R, lesson) {
    const cat = pickCat(R, lesson, c => CAT[c].not && lefts(pool(lesson, c)).some(l => rightsOf(pool(lesson, c), l).length >= 3)); if (!cat) return null;
    const rows = pool(lesson, cat), l = R.pick(lefts(rows).filter(x => rightsOf(rows, x).length >= 3));
    const mine = new Set(rightsOf(rows, l)), own = R.shuffle([...mine]).slice(0, 3).map(L2), others = rows.filter(r => r[2] !== l && !mine.has(r[3])); if (!others.length) return null; const other = R.pick(others);
    const a = L2(other[3]), opts = R.shuffle([a, ...own]);
    return { q: CAT[cat].not(L2(l)), fig: '', sfig: '', options: { A: opts[0], B: opts[1], C: opts[2], D: opts[3] }, answer: OPT[opts.indexOf(a)],
      steps: [LNG(`"${a}" — हे ${L2(other[2])} यांच्याशी संबंधित आहे, ${L2(l)} यांच्याशी नाही.`, `"${a}" belongs to ${L2(other[2])}, not to ${L2(l)}.`)] };
  }
  // ⇄ match the pairs (4 × 4); options are the matchings
  function fMatch(R, lesson) {
    const cat = pickCat(R, lesson, c => lefts(pool(lesson, c)).length >= 4); if (!cat) return null;
    const rows = pool(lesson, cat), ls = R.shuffle(lefts(rows)).slice(0, 4);
    const rs = ls.map(l => R.pick(rightsOf(rows, l)));
    if (rs.some((r, i) => ls.some((l, j) => j !== i && rightsOf(rows, l).includes(r)))) return null;   // a right that fits two lefts makes two matchings correct
    const ro = R.shuffle([0, 1, 2, 3]);                      // the order the rights are printed in
    const NUM = ['i', 'ii', 'iii', 'iv'], AB = LNG(['अ', 'ब', 'क', 'ड'], ['A', 'B', 'C', 'D']);
    const key = ls.map((_, i) => NUM[ro.indexOf(i)]);          // left i → the printed number of its right
    const s = k => k.map((n, i) => `${AB[i]}-${n}`).join(', ');
    const wrong = new Set(); for (let t = 0; wrong.size < 3 && t < 50; t++) { const p = R.shuffle(key.slice()); if (p.join() !== key.join()) wrong.add(s(p)); }
    const [h1, h2] = CAT[cat].head;
    const lines = ls.map((l, i) => `${AB[i]}) ${L2(l)}`).join('\n'), rlines = ro.map((j, i) => `${NUM[i]}) ${L2(rs[j])}`).join('\n');
    return q4(R, LNG(`योग्य जोड्या लावा:\n'${L2(h1)}' गट:\n${lines}\n'${L2(h2)}' गट:\n${rlines}`, `Match the pairs:\nGroup '${L2(h1)}':\n${lines}\nGroup '${L2(h2)}':\n${rlines}`), s(key), [...wrong],
      ls.map((l, i) => `${L2(l)} — ${L2(rs[i])}`));
  }
  // ∑ which statements are right: 3 statements, some made wrong by swapping the right side
  function fStmt(R, lesson) {
    const cat = pickCat(R, lesson, c => lefts(pool(lesson, c)).length >= 4); if (!cat) return null;
    const rows = pool(lesson, cat), ls = R.shuffle(lefts(rows)).slice(0, 3);
    const AB = LNG(['अ', 'ब', 'क'], ['A', 'B', 'C']), truth = [], lines = [], steps = [], used = new Set();
    ls.forEach((l, i) => {
      const right = R.pick(rightsOf(rows, l)), wrongs = rows.filter(r => r[2] !== l && !rightsOf(rows, l).includes(r[3]) && !used.has(r[3]) && !ls.slice(0, i).includes(r[2]));
      const ok = R.r() < 0.55 || !wrongs.length;
      const shown = ok ? right : R.pick(wrongs)[3]; used.add(shown);
      truth.push(ok); lines.push(`(${AB[i]}) ${L2(l)} — ${L2(shown)}`);
      steps.push(ok ? `(${AB[i]}) ${LNG('योग्य', 'correct')}` : `(${AB[i]}) ${LNG('अयोग्य', 'wrong')}: ${L2(l)} — ${L2(right)}`);
    });
    const say = set => set.length === 0 ? LNG('एकही योग्य नाही', 'None is correct') : set.length === 3 ? LNG('तिन्ही (अ), (ब), (क) योग्य', 'All three (A), (B), (C) are correct') : LNG(`फक्त ${set.map(i => `(${AB[i]})`).join(' व ')} योग्य`, `Only ${set.map(i => `(${AB[i]})`).join(' and ')} correct`);
    const ans = say([0, 1, 2].filter(i => truth[i]));
    const all = [[], [0], [1], [2], [0, 1], [0, 2], [1, 2], [0, 1, 2]].map(say);
    return q4(R, LNG(`खालीलपैकी योग्य विधाने कोणती?\n${lines.join('\n')}`, `Which of the following statements are correct?\n${lines.join('\n')}`), ans, all.filter(x => x !== ans), steps);
  }
  // योग्य क्रम
  function fOrder(R, lesson) {
    const list = SEQ[lesson]; if (!list) return null;
    const [name, items] = R.pick(list);
    const n = Math.min(items.length, 5), start = R.ri(0, items.length - n), seq = items.slice(start, start + n).map(L2);
    const a = seq.join(' → '), w = new Set();
    for (let t = 0; w.size < 3 && t < 60; t++) { const p = R.shuffle(seq.slice()).join(' → '); if (p !== a) w.add(p); }
    return q4(R, LNG(`${L2(name)} योग्य क्रम कोणता?`, `What is the correct order of ${L2(name)}?`), a, [...w], [a]);
  }
  // IQ = मानसिक वय ÷ शारीरिक वय × 100 (computed — new numbers every time)
  function fIQ(R) {
    const ca = R.pick([5, 6, 8, 10, 12, 15]), iq = R.pick([80, 90, 110, 120, 125, 130, 140, 150].filter(v => (ca * v) % 100 === 0));
    if (!iq) return null;
    const ma = (ca * iq) / 100, kind = R.ri(0, 2);
    if (kind === 0) return q4(R, LNG(`एका मुलाचे शारीरिक वय ${ca} वर्षे व मानसिक वय ${ma} वर्षे आहे. तर त्याचा बुद्धिगुणांक किती?`, `A child's age is ${ca} years and mental age is ${ma} years. What is the IQ?`), String(iq), [String(Math.round(ca / ma * 100)), String(iq + 10), String(iq - 10), String(ma * 10)],
      [LNG('बुद्धिगुणांक = मानसिक वय ÷ शारीरिक वय × 100', 'IQ = mental age ÷ age × 100'), `${ma} ÷ ${ca} × 100 = ${iq}`]);
    if (kind === 1) return q4(R, LNG(`${ca} वर्षांच्या मुलाचा बुद्धिगुणांक ${iq} आहे. तर त्याचे मानसिक वय किती?`, `A ${ca}-year-old child has an IQ of ${iq}. What is the mental age?`), LNG(`${ma} वर्षे`, `${ma} years`), [ca * 100 / iq, ma + 1, ma - 1, ca + 1].map(v => LNG(`${Math.round(v * 10) / 10} वर्षे`, `${Math.round(v * 10) / 10} years`)),
      [LNG('मानसिक वय = बुद्धिगुणांक × शारीरिक वय ÷ 100', 'Mental age = IQ × age ÷ 100'), `${iq} × ${ca} ÷ 100 = ${ma}`]);
    return q4(R, LNG(`बुद्धिगुणांक (IQ) काढण्याचे सूत्र कोणते?`, 'What is the formula of the intelligence quotient (IQ)?'), LNG('मानसिक वय ÷ शारीरिक वय × 100', 'Mental age ÷ chronological age × 100'),
      [LNG('शारीरिक वय ÷ मानसिक वय × 100', 'Chronological age ÷ mental age × 100'), LNG('मानसिक वय × शारीरिक वय ÷ 100', 'Mental age × chronological age ÷ 100'), LNG('(मानसिक वय − शारीरिक वय) × 100', '(Mental age − chronological age) × 100')], []);
  }

  // ── योग्य / अयोग्य विधान (TF) ──
  const tfOf = lesson => TF.filter(t => t[0] === lesson);
  function fOk(R, lesson) {      // 1 right + 3 wrong → "योग्य विधान कोणते?"
    const [, topic, ok, bad] = R.pick(tfOf(lesson)); if (bad.length < 3) return null;
    const a = L2(R.pick(ok));
    return q4(R, LNG(`${L2(topic)} खालीलपैकी कोणते विधान योग्य आहे?`, `Which of the following statements ${L2(topic)} is correct?`), a, bad.map(L2), [a]);
  }
  function fBad(R, lesson) {     // ⟲ 1 wrong + 3 right → "अयोग्य विधान कोणते?"
    const [, topic, ok, bad] = R.pick(tfOf(lesson)); if (ok.length < 3) return null;
    const b = R.pick(bad), a = L2(b);
    return q4(R, LNG(`${L2(topic)} खालीलपैकी कोणते विधान अयोग्य आहे?`, `Which of the following statements ${L2(topic)} is NOT correct?`), a, ok.map(L2),
      [LNG(`"${a}" — हे चुकीचे आहे.`, `"${a}" — this is wrong.`)]);
  }
  function fTF(R, lesson) {      // ∑ (अ)–(ड): four statements, choose the set of the right ones (the paper's favourite, ~25%)
    const [, topic, ok, bad] = R.pick(tfOf(lesson));
    const nOk = R.pick([2, 3, 3, 4]), nBad = 4 - nOk; if (ok.length < nOk || bad.length < nBad) return null;
    const items = R.shuffle([...R.shuffle(ok).slice(0, nOk).map(s => [s, true]), ...R.shuffle(bad).slice(0, nBad).map(s => [s, false])]);
    const AB = LNG(['अ', 'ब', 'क', 'ड'], ['A', 'B', 'C', 'D']);
    const set = items.map((x, i) => x[1] ? i : -1).filter(i => i >= 0);
    const say = s => s.length === 4 ? LNG('(अ), (ब), (क), (ड) सर्व', '(A), (B), (C), (D) all') : s.map(i => `(${AB[i]})`).join(LNG(', ', ', ')).replace(/, ([^,]*)$/, LNG(' आणि $1', ' and $1'));
    const cand = [[0, 1, 2, 3], [0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3], [0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
    const a = say(set), w = R.shuffle(cand.filter(c => say(c) !== a)).slice(0, 3).map(say);
    return q4(R, LNG(`${L2(topic)} खालीलपैकी कोणती विधाने योग्य आहेत?\n${items.map((x, i) => `(${AB[i]}) ${L2(x[0])}`).join('\n')}`,
      `Which of the following statements ${L2(topic)} are correct?\n${items.map((x, i) => `(${AB[i]}) ${L2(x[0])}`).join('\n')}`), a, w,
      items.map((x, i) => `(${AB[i]}) ${x[1] ? LNG('योग्य', 'correct') : LNG('अयोग्य', 'wrong')}`));
  }
  // ── दोन विधाने: फक्त (अ) / फक्त (ब) / दोन्ही / दोन्हीही नाही (PYQ 2016-136 चा साचा) — options in the paper's fixed order ──
  function fTwo(R, lesson) {
    const [, topic, ok, bad] = R.pick(tfOf(lesson));
    const t = [R.r() < 0.5, R.r() < 0.5], used = new Set();
    const st = t.map(x => { const p = (x ? ok : bad).filter(s => !used.has(s)); const s = R.pick(p); used.add(s); return s; });
    const AB = LNG(['अ', 'ब'], ['A', 'B']);
    const opts = LNG([`फक्त (अ)`, `फक्त (ब)`, `(अ) आणि (ब) दोन्ही`, `(अ) आणि (ब) दोन्हीही नाही`], ['Only (A)', 'Only (B)', 'Both (A) and (B)', 'Neither (A) nor (B)']);
    const k = t[0] && t[1] ? 2 : t[0] ? 0 : t[1] ? 1 : 3;
    return { q: LNG(`${L2(topic)} खालील विधाने वाचा:\n(अ) ${L2(st[0])}\n(ब) ${L2(st[1])}\nयोग्य पर्याय कोणता?`, `Read these statements ${L2(topic)}:\n(A) ${L2(st[0])}\n(B) ${L2(st[1])}\nWhich option is right?`),
      fig: '', sfig: '', keepOrder: true, options: { A: opts[0], B: opts[1], C: opts[2], D: opts[3] }, answer: OPT[k],
      steps: t.map((x, i) => `(${AB[i]}) ${x ? LNG('योग्य', 'correct') : LNG('अयोग्य', 'wrong')}`) };
  }
  // ── "वरील सर्व" — three features + "वरील सर्व" (often the answer, sometimes the trap) ──
  function fAll(R, lesson) {
    const cs = catsOf(lesson).filter(c => CAT[c].what && lefts(pool(lesson, c)).some(l => rightsOf(pool(lesson, c), l).length >= 3)); if (!cs.length) return null;
    const cat = R.pick(cs), rows = pool(lesson, cat), l = R.pick(lefts(rows).filter(x => rightsOf(rows, x).length >= 3));
    const own = R.shuffle(rightsOf(rows, l)), all = R.r() < 0.6;
    const three = all ? own.slice(0, 3) : R.shuffle([own[0], ...R.shuffle(rows.filter(r => r[2] !== l).map(r => r[3])).slice(0, 2)]);
    if (new Set(three).size < 3) return null;
    const opts = [...three.map(L2), LNG('वरील सर्व', 'All of the above')], k = all ? 3 : three.indexOf(own[0]);
    return { q: CAT[cat].what(L2(l)), fig: '', sfig: '', keepOrder: true, options: { A: opts[0], B: opts[1], C: opts[2], D: opts[3] }, answer: OPT[k],
      steps: [all ? LNG('तिन्ही पर्याय योग्य — म्हणून "वरील सर्व".', 'All three are right — so "All of the above".') : LNG(`फक्त "${L2(own[0])}" योग्य; बाकीचे दुसऱ्या गटाचे.`, `Only "${L2(own[0])}" is right; the others belong elsewhere.`)] };
  }
  // ── SPLIT: "कोणता घटक अनुवंशाचा / परिसराचा?" — 1 from one side + 3 from the other ──
  function fSplit(R, lesson) {
    const [, sides, A, B] = R.pick(SPLIT.filter(s => s[0] === lesson));
    const one = R.r() < 0.5, [mine, others] = one ? [A, B] : [B, A], side = sides[one ? 0 : 1];
    const a = L2(R.pick(mine));
    return q4(R, LNG(`खालीलपैकी कोणते उदाहरण प्रामुख्याने "${L2(side)}" या गटात मोडते?`, `Which of the following mainly belongs to "${L2(side)}"?`), a, others.map(L2),
      [LNG(`${a} — ${L2(side)}`, `${a} — ${L2(side)}`)]);
  }
  // ── EX: उदाहरणावरून ओळखा ──
  function fEx(R, lesson) {
    const [, make] = R.pick(EX.filter(e => e[0] === lesson)), x = make(R);
    return q4(R, L2(x.q), L2(x.a), x.w.map(L2), [L2(x.a)]);
  }
  // ── PYQ: TET चा मूळ प्रश्न (मराठी) ──
  function fPyq(R, lesson) {
    const en = S.lang === 'en', list = PYQ.filter(p => p[0] === lesson && (!en || p[5])); if (!list.length) return null;
    const [, src0, q0, o0, k, E, p6] = R.pick(list), q = en ? E.q : q0, o = en ? E.o : o0, src = en ? src0.replace('प्र.', 'Q.') : src0;
    const ord = [0, 1, 2, 3];   // the paper's own order ("वरील सर्व", "(अ), (ब) आणि (ड)" need it)
    const fk = typeof PYQFIG === 'undefined' ? null : PYQFIG[src0] || PYQFIG[src0.replace(/ \([^)]*\)$/, '')], FX = fk ? fk() : {};   // गणित: प्रश्नाची आकृती व उत्तर समजावणारी आकृती
    let qq = (en ? FX.qen : FX.q) || q; if (FX.fig) qq = qq.replace(/\s*\((?:आलेख|Graph|स्तंभालेख|विभाजित स्तंभालेख)[^)]*\)/, '');
    return { q: `⭐ ${src}\n${qq}`, fig: FX.fig || '', sfig: FX.sfig || '', keepOrder: true, options: { A: o[ord[0]], B: o[ord[1]], C: o[ord[2]], D: o[ord[3]] }, answer: OPT[ord.indexOf(k)],
      steps: [en ? `${src} — official answer: ${o[k]}` : `${src} — ${src.includes("(उत्तर") ? "उत्तर" : "अधिकृत उत्तर"}: ${o[k]}`].concat((p6 || []).map(L2)) };
  }

  /* ═════════════ 1b. बालमानसशास्त्र धडे 2–9 (नवी पद्धत, owner 2026-12-06) — data: E:\TET PAPERS\Data\P1\1_CDP\PYQ.md + बालभारती 11वी-12वी ═════════════ */
  const cat = (key, who, what, not, head) => { CAT[key] = { who: r => LNG(...who(r)), what: l => LNG(...what(l)), head }; if (not) CAT[key].not = l => LNG(...not(l)); };

  // ── धडा 2: विकासाचे सिद्धांत ──
  cat('erik', r => [`एरिक्सन यांच्या मते "${r}" हा कोणत्या अवस्थेचा मनो-सामाजिक संघर्ष आहे?`, `According to Erikson, "${r}" is the crisis of which stage?`], l => [`एरिक्सन यांच्या मते ${l} या वयातील मनो-सामाजिक संघर्ष कोणता?`, `According to Erikson, what is the crisis at ${l}?`], null, ['वय / अवस्था|Age / stage', 'संघर्ष|Crisis']);
  [['जन्म ते 1½ वर्षे (शैशव)|Birth to 1½ years (infancy)', 'विश्वास विरुद्ध अविश्वास|Trust vs mistrust'], ['1½ ते 3 वर्षे|1½ to 3 years', 'स्वायत्तता विरुद्ध लाज व शंका|Autonomy vs shame and doubt'], ['3 ते 6 वर्षे (खेळाचे वय)|3 to 6 years (play age)', 'पुढाकार विरुद्ध अपराधभाव|Initiative vs guilt'], ['6 ते 12 वर्षे (शालेय वय)|6 to 12 years (school age)', 'उद्यमशीलता विरुद्ध न्यूनगंड|Industry vs inferiority'], ['12 ते 18 वर्षे (कुमारावस्था)|12 to 18 years (adolescence)', 'ओळख विरुद्ध भूमिका-गोंधळ|Identity vs role confusion'], ['तरुण प्रौढावस्था|Young adulthood', 'जवळीक विरुद्ध एकाकीपणा|Intimacy vs isolation'], ['मध्य प्रौढावस्था|Middle adulthood', 'उत्पादकता विरुद्ध साचलेपणा|Generativity vs stagnation'], ['वृद्धावस्था|Old age', 'एकात्मता विरुद्ध नैराश्य|Integrity vs despair']].forEach(([a, c]) => rel('devth', 'erik', a, [c]));
  cat('kohl', r => [`"${r}" — हे कोहलबर्ग यांच्या कोणत्या नैतिक स्तराचे उदाहरण आहे?`, `"${r}" — this shows which of Kohlberg's moral levels?`], l => [`कोहलबर्ग यांच्या "${l}" या स्तराचे उदाहरण कोणते?`, `Which is an example of Kohlberg's ${l}?`], l => [`खालीलपैकी कोणते कोहलबर्ग यांच्या "${l}" या स्तराचे उदाहरण नाही?`, `Which is NOT an example of Kohlberg's ${l}?`], ['स्तर|Level', 'उदाहरण|Example']);
  rel('devth', 'kohl', 'पूर्व-परंपरागत स्तर|Pre-conventional level', ['शिक्षा होईल म्हणून चोरी करत नाही|does not steal for fear of punishment', 'बक्षीस मिळेल म्हणून काम करतो|works because there will be a reward', '"तू मला मदत केलीस तर मी तुला" असा विचार|thinks "you help me and I will help you"']);
  rel('devth', 'kohl', 'परंपरागत स्तर|Conventional level', ['लोक "चांगला मुलगा" म्हणतील म्हणून नियम पाळतो|obeys so that people call him a good boy', 'कायदा मोडणे चुकीचे म्हणून सिग्नल पाळतो|stops at the signal because breaking the law is wrong', 'समाज व कुटुंबाच्या अपेक्षांप्रमाणे वागतो|lives up to what family and society expect']);
  rel('devth', 'kohl', 'उत्तर-परंपरागत स्तर|Post-conventional level', ['माणसाचा जीव कायद्यापेक्षा मोठा मानतो|holds that a human life is above the law', 'सार्वत्रिक न्याय व समानतेच्या तत्त्वांवर निर्णय घेतो|decides by universal principles of justice and equality', 'अन्यायकारक नियम बदलले पाहिजेत असे मानतो|believes unfair rules should be changed']);
  rel('devth', 'def', 'संतुलन (Equilibration)|Equilibration', ['आत्मसातीकरण व समायोजन यांच्यात समतोल साधण्याची प्रक्रिया|balancing assimilation and accommodation']);
  rel('devth', 'def', 'परावलंबी नैतिकता (पियाजे)|Heteronomous morality (Piaget)', ['मोठ्यांनी केलेले नियम न बदलणारे मानणे (साधारण 5–9 वर्षे)|seeing rules made by elders as fixed (about 5–9 years)']);
  rel('devth', 'def', 'स्वायत्त नैतिकता (पियाजे)|Autonomous morality (Piaget)', ['नियम परस्पर संमतीने बदलता येतात हे समजणे (साधारण 10 वर्षांनंतर)|understanding that rules can be changed by agreement (after about 10)']);
  rel('devth', 'def', 'आधार देणे (Scaffolding)|Scaffolding', ['मूल शिकत असताना गरजेपुरती मदत देऊन ती हळूहळू कमी करणे|giving just enough help while the child learns, then slowly removing it']);
  rel('devth', 'th', 'ब्रूनर|Bruner', ['कृतीरूप, प्रतिमारूप व प्रतीकात्मक अवस्था|Enactive, iconic and symbolic modes']);
  SEQ.devth.push(['एरिक्सन यांच्या पहिल्या पाच अवस्थांचा|Erikson\'s first five stages', ['विश्वास विरुद्ध अविश्वास|Trust vs mistrust', 'स्वायत्तता विरुद्ध लाज|Autonomy vs shame', 'पुढाकार विरुद्ध अपराधभाव|Initiative vs guilt', 'उद्यमशीलता विरुद्ध न्यूनगंड|Industry vs inferiority', 'ओळख विरुद्ध भूमिका-गोंधळ|Identity vs role confusion']],
    ['कोहलबर्ग यांच्या सहा अवस्थांचा|Kohlberg\'s six stages', ['शिक्षा व आज्ञापालन|Punishment and obedience', 'स्वहित व देवाणघेवाण|Self-interest and exchange', 'चांगला मुलगा / मुलगी|Good boy / good girl', 'कायदा व सुव्यवस्था|Law and order', 'सामाजिक करार|Social contract', 'सार्वत्रिक नैतिक तत्त्वे|Universal ethical principles']],
    ['ब्रूनर यांच्या अध्ययन रूपांचा|Bruner\'s modes of learning', ['कृतीरूप|Enactive', 'प्रतिमारूप|Iconic', 'प्रतीकात्मक|Symbolic']]);
  TF.push(['devth', 'पियाजे यांच्या सिद्धांताबाबत|about Piaget\'s theory',
    ['बालक ज्ञानाची रचना स्वतः सक्रियपणे करते|the child actively builds its own knowledge', 'अवस्थांचा क्रम सर्व मुलांमध्ये सारखाच असतो|the order of the stages is the same for every child', 'संधारणाची संकल्पना मूर्त क्रियात्मक अवस्थेत येते|conservation comes in the concrete operational stage', 'नवा अनुभव जुन्या रचनेत सामावणे म्हणजे आत्मसातीकरण|fitting a new experience into an old schema is assimilation', 'स्वकेंद्रितता हे पूर्व-क्रियात्मक अवस्थेचे वैशिष्ट्य आहे|egocentrism is a feature of the preoperational stage'],
    ['अमूर्त विचार संवेदन-कारक अवस्थेत सुरू होतो|abstract thinking begins in the sensorimotor stage', 'अवस्थांचा क्रम मुलानुसार बदलतो|the order of the stages changes from child to child', 'वस्तुस्थायित्व औपचारिक क्रियात्मक अवस्थेत येते|object permanence comes in the formal operational stage', 'स्वायत्त नैतिकता 5 वर्षांच्या आधीच येते|autonomous morality comes before age 5', 'पियाजे यांनी निकटतम विकास क्षेत्राची संकल्पना मांडली|Piaget gave the idea of the zone of proximal development']]);
  TF.push(['devth', 'वायगॉट्स्की यांच्या सिद्धांताबाबत|about Vygotsky\'s theory',
    ['सामाजिक आंतरक्रियेतून बोधात्मक विकास होतो|cognitive development comes from social interaction', 'भाषा हे विचाराचे महत्त्वाचे साधन आहे|language is a key tool of thought', 'अधिक जाणकार व्यक्तीच्या मदतीने मूल पुढे शिकते|a more knowing person helps the child learn further', 'शिक्षकाने निकटतम विकास क्षेत्रात अध्यापन करावे|the teacher should teach within the zone of proximal development'],
    ['विकासात समाजाची काहीच भूमिका नसते|society plays no part in development', 'मुलाला मदत केल्याने त्याचे अध्ययन थांबते|helping a child stops its learning', 'विकासाच्या चार निश्चित अवस्था वायगॉट्स्की यांनी मांडल्या|Vygotsky gave four fixed stages of development']]);
  EX.push(['devth', R => {
    const [mk, ek, g] = R.pick(KIDS), f = g === 'f', v = (m, fm) => (f ? fm : m);
    const st = R.pick([['संवेदन-कारक अवस्था|Sensorimotor stage', 1, 1, `कापडाखाली लपवलेले खेळणे शोधून काढ${v('तो', 'ते')}|finds a toy hidden under a cloth`],
      ['पूर्व-क्रियात्मक अवस्था|Preoperational stage', 4, 5, `"चंद्र माझ्याबरोबर चालतो" असे म्हण${v('तो', 'ते')}|says "the moon walks with me"`],
      ['पूर्व-क्रियात्मक अवस्था|Preoperational stage', 3, 5, `बाहुलीला दुखेल म्हणून तिला हळू ठेव${v('तो', 'ते')}|puts the doll down gently so that it will not be hurt`],
      ['मूर्त क्रियात्मक अवस्था|Concrete operational stage', 8, 10, `उंच बारीक ग्लासात ओतले तरी पाणी तेवढेच आहे हे ओळख${v('तो', 'ते')}|knows the water is the same when poured into a tall thin glass`],
      ['औपचारिक क्रियात्मक अवस्था|Formal operational stage', 13, 15, `"जर…तर…" अशी गृहितके मांडून प्रश्न सोडव${v('तो', 'ते')}|solves problems by making "if…then…" hypotheses`]]);
    const age = R.ri(st[1], st[2]), [q1, q2] = st[3].split('|');
    return { q: `${age} वर्षांच${v('ा', 'ी')} ${mk} ${q1}. पियाजे यांच्या मते ${v('तो', 'ती')} कोणत्या अवस्थेत आहे?|${age}-year-old ${ek} ${q2}. According to Piaget, which stage is this?`, a: st[0], w: ['संवेदन-कारक अवस्था|Sensorimotor stage', 'पूर्व-क्रियात्मक अवस्था|Preoperational stage', 'मूर्त क्रियात्मक अवस्था|Concrete operational stage', 'औपचारिक क्रियात्मक अवस्था|Formal operational stage'] };
  }]);
  EX.push(['devth', R => {
    const x = R.pick([['उद्यमशीलता विरुद्ध न्यूनगंड|Industry vs inferiority', 'वर्गात सतत अपयश आल्याने 9 वर्षांच्या मुलाला "मला काहीच जमत नाही" असे वाटू लागले|after failing again and again, a 9-year-old feels "I can\'t do anything"'],
      ['ओळख विरुद्ध भूमिका-गोंधळ|Identity vs role confusion', '15 वर्षांचा मुलगा "मी कोण? मला काय व्हायचे?" या विचाराने गोंधळलेला आहे|a 15-year-old is confused about "who am I, what should I become?"'],
      ['विश्वास विरुद्ध अविश्वास|Trust vs mistrust', 'आईने वेळेवर काळजी घेतल्याने बाळाला जगाबद्दल सुरक्षित वाटते|a baby feels the world is safe because the mother cares for it on time'],
      ['पुढाकार विरुद्ध अपराधभाव|Initiative vs guilt', '5 वर्षांचे मूल स्वतःहून खेळ ठरवते; सतत रागावल्यास त्याला अपराधी वाटते|a 5-year-old plans games on its own; scolded all the time, it feels guilty']]);
    return { q: `"${x[1].split('|')[0]}" — एरिक्सन यांच्या कोणत्या अवस्थेचा हा संघर्ष आहे?|"${x[1].split('|')[1]}" — which of Erikson's stages is this?`, a: x[0], w: ['विश्वास विरुद्ध अविश्वास|Trust vs mistrust', 'स्वायत्तता विरुद्ध लाज व शंका|Autonomy vs shame and doubt', 'पुढाकार विरुद्ध अपराधभाव|Initiative vs guilt', 'उद्यमशीलता विरुद्ध न्यूनगंड|Industry vs inferiority', 'ओळख विरुद्ध भूमिका-गोंधळ|Identity vs role confusion'] };
  }]);
  PYQ.push(['devth', 'TET 2021 · प्र. 86', 'शैशवावस्थेमध्ये ज्यायोगे बालक विचाराच्या व आकलनाच्या वर्तमान रचनेमध्ये नवीन घटक किंवा अनुभव समाविष्ट करुन घेते व ज्यावेळी वर्तमान विचारपद्धतीनुसार एखाद्या उद्दिपकाचे किंवा घटनेचे संवेदन आकलन केले जाते किंवा त्याला प्रतिक्रिया केली जाते तेव्हा ........ क्रिया घडते.', ['अभिमुखीकरण', 'आत्मसातीकरण', 'संधारण', 'समावेशन'], 1]);

  // ── धडा 3: अध्ययन उपपत्ती ──
  cat('ldef', r => [`"${r}" — अध्ययनाची ही व्याख्या कोणी केली?`, `"${r}" — whose definition of learning is this?`], l => [`${l} यांनी अध्ययनाची कोणती व्याख्या केली?`, `How did ${l} define learning?`], null, ['मानसशास्त्रज्ञ|Psychologist', 'अध्ययनाची व्याख्या|Definition of learning']);
  [['गेटस|Gates', 'अनुभवाद्वारे वर्तनात होणारी सुधारणा म्हणजे अध्ययन|learning is the change in behaviour through experience'], ['वुडवर्थ|Woodworth', 'अध्ययन ही बदल घडवून आणणारी क्रिया आहे|learning is an activity that brings about change'], ['मन (Munn)|Munn', 'अनुभव आणि वर्तन यांच्यामधील सुधारणा म्हणजे अध्ययन|learning is the improvement between experience and behaviour'], ['सिगोल|Sigel', 'अनुभवाश्रित वर्तनबदल म्हणजे अध्ययन|learning is a change in behaviour that rests on experience'], ['गिलफर्ड|Guilford', 'अनुभवांच्या सहाय्याने वर्तनात हळूहळू घडून येणारे बदल म्हणजे अध्ययन|learning is the gradual change in behaviour with the help of experience']].forEach(([a, b]) => rel('learn', 'ldef', a, [b]));
  cat('lclass', r => [`"${r}" — ही उपपत्ती कोणत्या वर्गात मोडते?`, `"${r}" — which group of theories does this belong to?`], l => [`खालीलपैकी कोणती उपपत्ती "${l}" या वर्गात मोडते?`, `Which theory belongs to the group "${l}"?`], l => [`खालीलपैकी कोणती उपपत्ती "${l}" या वर्गात मोडत नाही?`, `Which theory does NOT belong to the group "${l}"?`], ['वर्ग|Group', 'उपपत्ती|Theory']);
  rel('learn', 'lclass', 'साहचर्यवादी (वर्तनवादी) उपपत्ती|Associationist (behaviourist) theories', ['थॉर्नडाईकची सहसंबंध (प्रयत्न-प्रमाद) उपपत्ती|Thorndike\'s connectionism (trial and error)', 'पॅव्हलॉवची अभिजात अभिसंधान उपपत्ती|Pavlov\'s classical conditioning', 'स्किनरची साधक अभिसंधान उपपत्ती|Skinner\'s operant conditioning']);
  rel('learn', 'lclass', 'ज्ञानात्मक (क्षेत्रीय) उपपत्ती|Cognitive (field) theories', ['कोहलरची अंतर्दृष्टी उपपत्ती|Köhler\'s insight theory', 'लेविनची क्षेत्रीय उपपत्ती|Lewin\'s field theory', 'टॉलमनची चिन्ह अध्ययन उपपत्ती|Tolman\'s sign learning']);
  rel('learn', 'lclass', 'आधुनिक उपपत्ती|Modern theories', ['ब्लूम यांची प्रभुत्व अध्ययन उपपत्ती|Bloom\'s mastery learning', 'बांडुरा यांची सामाजिक अध्ययन उपपत्ती|Bandura\'s social learning theory', 'माहिती प्रक्रियाकरण प्रतिमान|Information processing model']);
  cat('lex', r => [`"${r}" — यात अध्ययनाची कोणती उपपत्ती / नियम दिसतो?`, `"${r}" — which theory or law of learning is seen here?`], l => [`"${l}" चे उदाहरण कोणते?`, `Which is an example of "${l}"?`], null, ['उपपत्ती / नियम|Theory / law', 'वर्गातील उदाहरण|Classroom example']);
  [['साधक अभिसंधान (प्रबलन)|Operant conditioning (reinforcement)', 'चांगल्या उत्तराला शिक्षक लगेच "शाब्बास" म्हणतात, म्हणून मुले पुन्हा उत्तर देतात|the teacher says "well done" for a good answer, so children answer again'], ['अभिजात अभिसंधान|Classical conditioning', 'मधल्या सुट्टीची घंटा वाजताच मुलांना भूक लागते|children feel hungry as soon as the lunch bell rings'], ['सामाजिक (निरीक्षणात्मक) अध्ययन|Social (observational) learning', 'मोठ्या भावाला पाहून लहान भाऊ पाहुण्यांना नमस्कार करतो|the little brother greets guests after watching his elder brother'], ['अंतर्दृष्टी (सूझ) अध्ययन|Insight learning', 'खूप विचार केल्यावर कोड्याचे उत्तर अचानक "अहा!" असे सुचते|after long thought the answer to a puzzle suddenly clicks — "aha!"'], ['प्रयत्न-प्रमाद अध्ययन|Trial and error learning', 'अनेक चुका करत करत मूल सायकलचा तोल सांभाळायला शिकते|after many mistakes a child learns to balance a bicycle'], ['सज्जतेचा (तत्परतेचा) नियम|Law of readiness', 'पूर्वज्ञान जागृत करून नवीन पाठाबद्दल जिज्ञासा निर्माण करणे|waking up old knowledge to make children curious about the new lesson'], ['सरावाचा नियम|Law of exercise', 'पाढे रोज म्हटल्याने पक्के होतात|tables said every day become firm'], ['परिणामाचा नियम|Law of effect', 'ज्या कृतीने आनंद मिळतो ती कृती मूल पुन्हा करते|a child repeats what gives it pleasure']].forEach(([a, b]) => rel('learn', 'lex', a, [b]));
  cat('trans', r => [`"${r}" — हे कोणत्या प्रकारचे अध्ययन संक्रमण आहे?`, `"${r}" — what kind of transfer of learning is this?`], l => [`"${l}" चे उदाहरण कोणते?`, `Which is an example of "${l}"?`], null, ['संक्रमण|Transfer', 'उदाहरण|Example']);
  [['धन संक्रमण|Positive transfer', 'सायकल चालवता आल्याने स्कूटर शिकणे सोपे जाते|knowing how to cycle makes learning a scooter easy'], ['ऋण संक्रमण|Negative transfer', 'मराठी उच्चारांच्या सवयीमुळे इंग्रजी उच्चारात अडथळा येतो|Marathi sound habits get in the way of English pronunciation'], ['शून्य संक्रमण|Zero transfer', 'पोहणे शिकल्याचा गणित शिकण्यावर काहीच परिणाम होत नाही|learning to swim has no effect on learning maths'], ['द्विपार्श्व संक्रमण|Bilateral transfer', 'उजव्या हाताने केलेल्या सरावाचा फायदा डाव्या हातालाही होतो|practice with the right hand also helps the left hand']].forEach(([a, b]) => rel('learn', 'trans', a, [b]));
  rel('learn', 'th', 'बॅग्ले|Bagley', ['आदर्शांची (ध्येयनिष्ठ) संक्रमण उपपत्ती|Theory of ideals in transfer']);
  SEQ.learn = [['थॉर्नडाईकच्या मांजराच्या प्रयोगातील अध्ययन प्रक्रियेचा|the learning steps in Thorndike\'s cat experiment', ['प्रेरणा (भूक)|Drive (hunger)', 'शोधनात्मक हालचाली|Random movements', 'योगायोगाने यश|Chance success', 'यशामुळे दृढीकरण|Fixing by success']],
    ['संकल्पना तयार होण्याच्या टप्प्यांचा|the steps of concept formation', ['प्रत्यक्ष ज्ञान होणे|Direct experience', 'गुणवैशिष्ट्ये ध्यानात येणे|Noticing features', 'सामान्यीकरण करणे|Generalising', 'अमूर्त रूप देणे|Abstracting', 'संकल्पना तयार होणे|Forming the concept']],
    ['गॅग्ने यांच्या अध्ययन प्रकारांचा (सोप्याकडून अवघडाकडे)|Gagné\'s types of learning (simple to hard)', ['संकेत अध्ययन|Signal learning', 'उद्दीपक-प्रतिसाद अध्ययन|Stimulus–response learning', 'साखळी अध्ययन|Chaining', 'शाब्दिक साहचर्य|Verbal association', 'भेदन अध्ययन|Discrimination', 'संकल्पना अध्ययन|Concept learning', 'नियम अध्ययन|Rule learning', 'समस्या निराकरण|Problem solving']]];
  TF.push(['learn', 'अध्ययन प्रक्रियेबाबत|about the learning process',
    ['अध्ययन सहेतुक असते|learning has a purpose', 'अध्ययन आयुष्यभर चालणारी प्रक्रिया आहे|learning goes on all through life', 'अध्ययन अनुभवावर आधारित असते|learning rests on experience', 'अध्ययनात शारीरिक व मानसिक क्रियाशीलता असते|learning needs both physical and mental activity', 'अध्ययन हळूहळू घडणारी प्रक्रिया आहे|learning happens step by step'],
    ['सर्व प्राण्यांचे अध्ययन सारखे असते|all living beings learn in the same way', 'अध्ययन फक्त शाळेतच होते|learning happens only at school', 'अध्ययनात फक्त शारीरिक क्रियाशीलता असते|learning needs only physical activity', 'अध्ययनामुळे वर्तनात बदल होत नाही|learning does not change behaviour']]);
  TF.push(['learn', 'पठारावस्था टाळण्यासाठी|to avoid a learning plateau',
    ['विद्यार्थ्यांमध्ये अभिरुची निर्माण करावी|create interest in the learners', 'कौशल्य शिकताना चुकीच्या सवयी लागू देऊ नयेत|do not let wrong habits set in while learning a skill', 'सरावात विविधता व मधे विश्रांती द्यावी|vary the practice and give short breaks', 'प्रेरणा टिकवून ठेवावी|keep the motivation going'],
    ['प्रेरकाची तीव्रता कमी करावी|reduce the motivation', 'वेग व अचूकता यापैकी एकाच गोष्टीवर लक्ष केंद्रित करावे|focus only on speed or only on accuracy', 'कठीण भाग सतत एकसारखा घोटून घ्यावा|drill the hard part the same way again and again']]);
  TF.push(['learn', 'अध्ययन संक्रमणाबाबत|about transfer of learning',
    ['दोन परिस्थितींमध्ये साम्य जेवढे अधिक तेवढे संक्रमण अधिक होते|the more alike two situations are, the more transfer there is', 'तत्त्वे समजून सामान्यीकरण केल्यास संक्रमण अधिक होते|understanding principles and generalising increases transfer', 'जड्ड यांनी सामान्यीकरणाची उपपत्ती मांडली|Judd gave the generalisation theory', 'थॉर्नडाईक यांनी समान घटकांची उपपत्ती मांडली|Thorndike gave the identical elements theory'],
    ['एका क्रियेचा सराव दुसऱ्या क्रियेला कधीच उपयोगी पडत नाही|practice of one task never helps another', 'संक्रमण नेहमी धनच असते|transfer is always positive', 'बॅग्ले यांनी समान घटकांची उपपत्ती मांडली|Bagley gave the identical elements theory']]);
  PYQ.push(['learn', 'TET 2021 · प्र. 61', 'अध्ययन उपपत्तींच्या वर्गीकरणातील आधुनिक उपपत्तीमध्ये खालीलपैकी कोणत्या उपपत्तीचा समावेश होत नाही?', ['प्रभुत्त्व अध्ययन उपपत्ती', 'क्षेत्रीय उपपत्ती', 'सामाजिक अध्ययन उपपत्ती', 'माहिती प्रक्रियाकरण प्रतिमान'], 1],
    ['learn', 'TET 2021 · प्र. 62', 'अध्ययनार्थी आदर्श शोधतो, त्याचे निरीक्षण करतो, आदर्श वर्तनाचे अनुकरण करतो आणि आपल्या वर्तन प्रबलनाची आशा करतो व अध्ययन करतो, ही वैशिष्ट्ये असणारी सामाजिक निरीक्षणात्मक उपपत्ती खालीलपैकी कोणत्या मानसशास्त्रज्ञाने मांडली?', ['बांदूरा', 'ब्लूम', 'ब्रुनर', 'आसूबेल'], 0],
    ['learn', 'TET 2021 · प्र. 65', 'खाली दिलेल्या अध्ययन प्रक्रियेच्या वैशिष्ट्यांमध्ये कोणते वैशिष्ट्य योग्य नाही?', ['अध्ययन हे नेमके कृतीद्वारा घडत असते.', 'प्रत्येक प्राणी जगण्यासाठी अध्ययन करीत असतो.', 'सर्व प्राण्यांचे अध्ययन सारखे असते.', 'अध्ययन ही हळूहळू घडणारी प्रक्रिया आहे.'], 2],
    ['learn', 'TET 2021 · प्र. 66', '"अनुभवांच्या सहाय्याने व्यक्तीच्या वर्तनात हळूहळू घडून येणारे बदल म्हणजे अध्ययन होय." अशी व्याख्या खालीलपैकी कोणत्या मानसशास्त्रज्ञाने केली?', ['फ्रँडसेन', 'मर्फी', 'वुडवर्थ', 'गिलफर्ड'], 3],
    ['learn', 'TET 2021 · प्र. 67', 'अध्ययन करतांना पठारावस्था निर्माण होऊ नये म्हणून खालीलपैकी कोणत्या गोष्टी कराव्यात?\nअ) विद्यार्थ्यांमध्ये अभिरूची निर्माण करावी.\nब) प्रेरकाची तीव्रता कमी करावी.\nक) कौशल्य संपादन करतांना चुकीच्या सवयी आत्मसात करु देऊ नये.\nड) वेग आणि अचूकता यापैकी एकाच गोष्टीवर लक्ष केंद्रित करावे.', ['अ आणि ब', 'अ आणि क', 'अ आणि ड', 'ब आणि क'], 1],
    ['learn', 'TET 2021 · प्र. 69', 'अभिसंधान म्हणजे एखाद्या प्रक्रियेत नैसर्गिक चेतकाबरोबर कृत्रिम चेतक वापरून कृत्रिम चेतकाद्वारे तीच नैसर्गिक प्रतिक्रिया घडवून आणणे होय. त्यामुळे विद्यार्थ्यांना वळण लावणे शक्य होते. खालीलपैकी कोणती बाब अभिसंधानाचे उदाहरण नाही?', ['अध्ययनार्थ्यांची वृत्ती बदलता येते.', 'अध्ययनार्थ्यांना वाटणारी अकारण भीती अभिसंधानाने नष्ट करता येते.', 'अध्ययनार्थ्यांच्या चमत्कारिक वर्तनात बदल करणे अभिसंधानाने अशक्य असते.', 'अध्ययनार्थ्यांना योग्य सवयी लावता येतात.'], 2],
    ['learn', 'TET 2021 · प्र. 85', 'दोन अध्ययन पद्धतींमध्ये नुसते समान घटक संक्रमण करतात पण त्याहीपेक्षा अधिक स्पष्ट निश्चित स्वरुपाचे अध्ययन संक्रमण त्या दोन घटकांचे सामान्यीकरण केले तर घडते. ही सामान्यीकरण अध्ययन संक्रमण उपपत्ती खालीलपैकी कोणत्या मानसशास्त्रज्ञाने मांडली?', ['पॅव्हलॉव्ह', 'बॅग्ले', 'जडड्', 'थॉर्नडाईक'], 2],
    ['learn', 'TET 2017 · प्र. 62', 'थॉर्नडाईकच्या संयोजनवादी उपपत्तीमध्ये भुकेल्या मांजरावर प्रयोग केल्यावर अध्ययन प्रक्रियेची पुढीलपैकी कोणती वैशिष्ट्ये दिसून येतात?', ['सज्जता, प्रेरणा, तयारी, दृढीकरण', 'तयारी, सज्जता, प्रेरणा, पुनरावृत्ती', 'प्रेरणा, शोधनात्मक हालचाली, योगायोगाने यश, यशामुळे दृढीकरण', 'सज्जता, पुनरावृत्ती, योगायोगाने यश, यशामुळे दृढीकरण'], 2],
    ['learn', 'TET 2017 · प्र. 65', 'अध्ययन उपपत्तींच्या \'आधुनिक उपपत्ती\' या वर्गात खालीलपैकी कोणत्या उपपत्तींचा समावेश होतो?\n(अ) स्किनरची साधक अभिसंधान उपपत्ती\n(ब) ब्लूम यांची प्रभुत्व अध्ययन उपपत्ती\n(क) थॉर्नडाईकची सहसंबंध उपपत्ती\n(ड) बांदूरा यांची सामाजिक अध्ययन उपपत्ती', ['अ आणि ब फक्त', 'ब आणि ड फक्त', 'ब आणि क फक्त', 'क आणि ड फक्त'], 1],
    ['learn', 'TET 2017 · प्र. 78', '"दोन्ही परिस्थितीमध्ये कौशल्य, माहिती, तंत्रे, मनोवृत्ती, इत्यादी घटक जर समान असतील तर एका परिस्थितीतील अध्ययन हे दुसऱ्या परिस्थितीतील अध्ययनास मदत करते" ही समान घटक उपपत्ती कोणी मांडली?', ['जड्ड', 'बॅग्ले', 'थॉर्नडाईक', 'स्किनर'], 2],
    ['learn', 'TET 2013 · प्र. 64', 'सामाजिक निरीक्षणात्मक अध्ययन उपपत्ती _______ यांनी मांडली.', ['जेरोम ब्रूनर', 'डेव्हीड असुबेल', 'डॉ. ब्लूम', 'अल्बर्ट बांदुरा'], 3],
    ['learn', 'TET 2013 · प्र. 67', 'अध्ययनविषयक क्षेत्रीय उपपत्ती _______ या मानसशास्त्रज्ञाने मांडली.', ['कुर्ट लेवीन', 'स्किनर', 'अल्बर्ट बांदुरा', 'कोहलर'], 0],
    ['learn', 'TET 2013 · प्र. 72', 'सायकलवर तोल सांभाळता आला की, स्कूटर किंवा मोटारसायकल शिकण्यास त्याचा उपयोग होतो हे _______ या संक्रमणाचे उदाहरण आहे.', ['धन', 'ऋण', 'शून्य', 'यापैकी नाही'], 0]);


  // ── धडा 4: बुद्धिमत्ता व व्यक्तिमत्त्व ──
  cat('gole', r => [`"${r}" — हा गोलमन यांच्या भावनिक बुद्धिमत्तेचा कोणता घटक आहे?`, `"${r}" — which part of Goleman's emotional intelligence is this?`], l => [`गोलमन यांच्या "${l}" या घटकाचा अर्थ कोणता?`, `What does Goleman's "${l}" mean?`], null, ['घटक|Component', 'अर्थ|Meaning']);
  [['आत्मभान (आत्मपरिचय)|Self-awareness', 'स्वतःच्या भावना, बलस्थाने व कमतरता ओळखणे|knowing one\'s own feelings, strengths and weak points'], ['आत्मनियंत्रण|Self-regulation', 'स्वतःच्या भावनांवर ताबा ठेवणे|keeping one\'s feelings under control'], ['अभिप्रेरणा|Motivation', 'ध्येयासाठी स्वतःला कार्यप्रवृत्त ठेवणे|keeping oneself driven towards a goal'], ['तद्नुभूती (सहसंवेदना)|Empathy', 'इतरांच्या भावना त्यांच्या दृष्टिकोनातून समजून घेणे|understanding others\' feelings from their point of view'], ['सामाजिक कौशल्ये|Social skills', 'इतरांशी समन्वय व चांगले संबंध राखणे|keeping good relations and teamwork with others']].forEach(([a, b]) => rel('intel', 'gole', a, [b]));
  cat('idef', r => [`"${r}" — बुद्धिमत्तेची ही व्याख्या / मत कोणाचे?`, `"${r}" — whose definition or view of intelligence is this?`], l => [`${l} यांच्या मते बुद्धिमत्ता म्हणजे काय?`, `According to ${l}, what is intelligence?`], null, ['मानसशास्त्रज्ञ|Psychologist', 'मत|View']);
  [['स्टर्न|Stern', 'बदलत्या परिस्थितीत नव्या गरजा भागवण्यासाठी वेगळ्या प्रकारे विचार करण्याची शक्ती|the power to think in new ways to meet new needs in changing situations'], ['बिने|Binet', 'आकलन, शोध, दिशा व टीका हे बुद्धीचे चार पैलू|comprehension, invention, direction and criticism — the four sides of intelligence'], ['वेश्लर|Wechsler', 'उद्देशपूर्ण कृती, तर्कशुद्ध विचार व परिसराशी परिणामकारक व्यवहार करण्याची समग्र क्षमता|the overall ability to act with purpose, think rationally and deal well with the environment'], ['पीटर सॅलोव्ही|Peter Salovey', 'भावनांवर नियंत्रण व त्यांचा विचार-कृतीसाठी उपयोग करण्याची क्षमता (भावनिक बुद्धिमत्ता)|the ability to manage feelings and use them to guide thought and action (emotional intelligence)'], ['डॅनियल गोलमन|Daniel Goleman', 'शैक्षणिक बुद्धिमत्तेला भावनिक बुद्धिमत्तेचे सहाय्य हवे|academic intelligence needs the support of emotional intelligence']].forEach(([a, b]) => rel('intel', 'idef', a, [b]));
  cat('temper', r => [`गॅलन यांच्या मते "${r}" असलेली व्यक्ती कोणत्या स्वभावप्रकारात मोडते?`, `According to Galen, a person who is "${r}" has which temperament?`], l => [`गॅलन यांच्या "${l}" स्वभावप्रकाराचे वर्णन कोणते?`, `How does Galen describe the "${l}" type?`], null, ['स्वभावप्रकार|Temperament', 'वर्णन|Description']);
  [['आशावादी (रक्तप्रधान)|Sanguine', 'उत्साही, आनंदी, आशावादी|lively, cheerful, hopeful'], ['क्रोधी (पित्तप्रधान)|Choleric', 'चिडखोर, लवकर रागावणारा|irritable, quick to anger'], ['शांत (कफप्रधान)|Phlegmatic', 'शांत, सुस्त, संथ|calm, slow, unhurried'], ['विषण्ण (कृष्णपित्तप्रधान)|Melancholic', 'उदास, निराशावादी, चिंतातुर|sad, gloomy, anxious']].forEach(([a, b]) => rel('intel', 'temper', a, [b]));
  cat('iqb', r => [`बुद्धिगुणांक ${r} असलेल्या व्यक्तीला कोणत्या गटात ठेवतात?`, `A person with an IQ of ${r} is put in which group?`], l => [`"${l}" या गटाचा बुद्धिगुणांक किती असतो?`, `What is the IQ range of the group "${l}"?`], null, ['गट|Group', 'बुद्धिगुणांक|IQ']);
  [['प्रतिभावान|Genius', '140 पेक्षा जास्त|above 140'], ['अतिश्रेष्ठ|Very superior', '120 ते 139|120 to 139'], ['श्रेष्ठ|Superior', '110 ते 119|110 to 119'], ['सामान्य (सरासरी)|Average', '90 ते 109|90 to 109'], ['मंद|Dull', '80 ते 89|80 to 89'], ['सीमारेषीय|Borderline', '70 ते 79|70 to 79'], ['मतिमंद|Intellectually disabled', '70 पेक्षा कमी|below 70']].forEach(([a, b]) => rel('intel', 'iqb', a, [b]));
  rel('intel', 'th', 'थर्स्टन|Thurstone', ['सात प्राथमिक मानसिक क्षमता|Seven primary mental abilities']);
  rel('intel', 'th', 'गिलफर्ड|Guilford', ['आशय, क्रिया व निर्मिती या तीन मिती|the three dimensions: content, operation and product']);
  rel('intel', 'th', 'गॅलन|Galen', ['चार स्वभावप्रकार (आशावादी, क्रोधी, शांत, विषण्ण)|four temperaments (sanguine, choleric, phlegmatic, melancholic)']);
  rel('intel', 'th', 'ऑलपोर्ट|Allport', ['व्यक्तिमत्त्व म्हणजे शारीरिक व मानसिक यंत्रणांची गतिशील संघटना|personality is the dynamic organisation of body–mind systems']);
  TF.push(['intel', 'स्पिअरमन यांच्या द्विघटक उपपत्तीबाबत|about Spearman\'s two-factor theory',
    ['प्रत्येक व्यक्तीमध्ये सामान्य (g) घटक असतो|every person has the general (g) factor', 'प्रत्येक व्यक्तीमध्ये सामान्य घटक मोठा असतो|the general factor is large in every person', 'विशिष्ट (s) घटक विशिष्ट कार्यापुरता उपयोगी असतो|the special (s) factor helps only in a particular task'],
    ['प्रत्येक व्यक्तीमध्ये विशेष घटक मोठा असतो|the special factor is large in every person', 'विशेष घटक सर्व कार्यात व्यक्तीला उपयुक्त असतो|the special factor helps in every task', 'बुद्धिमत्तेत फक्त एकच घटक असतो|intelligence has only one factor']]);
  TF.push(['intel', 'गार्डनर यांच्या बहुविध बुद्धिमत्तेबाबत|about Gardner\'s multiple intelligences',
    ['प्रत्येक व्यक्तीत अनेक प्रकारच्या बुद्धिमत्ता कमी-अधिक प्रमाणात असतात|everyone has many intelligences in different amounts', 'चित्रमय कोडी सोडवणे हे अवकाशीय बुद्धिमत्तेचे लक्षण आहे|solving picture puzzles shows spatial intelligence', 'स्वतःच्या भावना ओळखणे ही व्यक्ती अंतर्गत बुद्धिमत्ता आहे|knowing one\'s own feelings is intrapersonal intelligence', 'गार्डनर यांनी 1983 मध्ये ही उपपत्ती मांडली|Gardner gave this theory in 1983'],
    ['बुद्धिमत्ता फक्त भाषा व गणितापुरती असते|intelligence is only language and maths', 'प्रत्येक व्यक्तीत फक्त एकच प्रकारची बुद्धिमत्ता असते|each person has only one kind of intelligence', 'नर्तकामध्ये प्रामुख्याने तार्किक-गणितीय बुद्धिमत्ता असते|a dancer mainly has logical-mathematical intelligence']]);
  EX.push(['intel', R => {
    const x = R.pick([['तद्नुभूती (सहसंवेदना)|Empathy', 'मित्र नापास झाल्यावर त्याच्या जागी स्वतःला ठेवून त्याचे दुःख समजून घेणे|putting oneself in a failed friend\'s place to feel the hurt'], ['आत्मनियंत्रण|Self-regulation', 'राग आला तरी शांत राहून नंतर बोलणे|staying calm when angry and speaking later'], ['आत्मभान (आत्मपरिचय)|Self-awareness', 'स्वतःच्या चुका व बलस्थाने मनात डोकावून शोधणे|looking inward to find one\'s mistakes and strengths'], ['अभिप्रेरणा|Motivation', 'अपयश आले तरी ध्येयासाठी पुन्हा जोमाने प्रयत्न करणे|trying hard again for the goal after a failure'], ['सामाजिक कौशल्ये|Social skills', 'गटातील भांडण मिटवून सगळ्यांना एकत्र काम करायला लावणे|settling a quarrel and getting the group to work together']]);
    const [m, e] = x[1].split('|');
    return { q: `"${m}" — भावनिक बुद्धिमत्तेचा कोणता घटक यात दिसतो?|"${e}" — which part of emotional intelligence is seen here?`, a: x[0], w: ['आत्मभान (आत्मपरिचय)|Self-awareness', 'आत्मनियंत्रण|Self-regulation', 'अभिप्रेरणा|Motivation', 'तद्नुभूती (सहसंवेदना)|Empathy', 'सामाजिक कौशल्ये|Social skills'] };
  }]);
  PYQ.push(['intel', 'TET 2021 · प्र. 81', 'स्पिअरमन यांच्या बुद्धिमत्तेच्या द्विघटक उपपत्तीमध्ये जे सामान्य व विशिष्ट घटक आहेत त्यासंबंधी खाली दिलेल्या विधानापैकी कोणते विधान योग्य आहे?', ['प्रत्येक व्यक्तीमध्ये सामान्य घटक मोठा असतो.', 'प्रत्येक व्यक्तीमध्ये विशेष घटक मोठा असतो.', 'क्षमतांना विकासपूरक असा सामान्य घटक असतो.', 'विशेष घटक सर्व कार्यात व्यक्तीला उपयुक्त असतो.'], 0],
    ['intel', 'TET 2021 · प्र. 82', '"स्वतःच्या व इतरांच्या भावभावनांवर नियंत्रण ठेवणे व नियमन करण्याची क्षमता, विचार व कृती यांच्या मार्गदर्शनासाठी भावनांचा उपयोग करण्याची क्षमता म्हणजे भावनिक बुद्धिमत्ता होय." ही व्याख्या खालीलपैकी कोणत्या मानसशास्त्रज्ञाने दिली?', ['आल्फ्रेड बीने', 'डेव्हिड वेश्लर', 'पीटर सॅलोव्ही', 'हॉवर्ड गार्डनर'], 2],
    ['intel', 'TET 2021 · प्र. 89', '"व्यक्तिमत्त्व म्हणजे स्वतःच्या परिसराशी व्यक्तीचे जे वैशिष्ट्यपूर्ण समायोजन होत असते त्याला कारणीभूत असणारी व वर्तनाला चालना देणारी शारीरिक आणि मानसिक यंत्रणांची गतिशील संघटना होय." अशी व्यक्तिमत्त्वाची व्याख्या खालीलपैकी कोणत्या मानसशास्त्रज्ञाने दिली?', ['नॉर्मन एल मन', 'जी डब्ल्यू ऑलपोर्ट', 'जी ए किंबल', 'जे. बी. वॅटसन'], 1],
    ['intel', 'TET 2017 · प्र. 69', 'गिलफोर्ड यांनी बुद्धिचे स्वरूप ज्या संरचनेच्या आकारात मांडले आहेत त्याच्या खालीलपैकी तीन मिती कोणत्या?', ['आशय, संबंध, निर्मिती', 'क्रिया, संबंध, निर्मिती', 'संबंध, संकेत, निर्मिती', 'आशय, क्रिया, निर्मिती'], 3],
    ['intel', 'TET 2017 · प्र. 88', 'इतरांच्या क्षमता, कमतरता समजून घेणे, त्यांना योग्य प्रकारे समजावून देता येणे, इतरांच्या दृष्टिकोनातून विचार करणे, दुसऱ्यांच्या भावनांचा सन्मान करणे, ही सर्व लक्षणे खालीलपैकी कोणत्या भावनिक क्षमतेची आहेत?', ['तद्नुभूती', 'अभिप्रेरणा', 'आत्मनियंत्रण', 'आत्मपरिचय'], 0],
    ['intel', 'TET 2013 · प्र. 77', '\'बुद्धिमत्ता म्हणजे बदलत्या परिस्थितीत नव्या गरजा भागविण्यासाठी वेगवेगळ्या प्रकारे विचार करण्याची शक्ती\' असे _______ यांनी म्हटले आहे.', ['स्टर्न', 'मॅकड्यूगल', 'गेटस्', 'विल्यम जेम्स'], 0],
    ['intel', 'TET 2013 · प्र. 78', 'आकलन, शोध, दिशा व टिका हे बुद्धिचे चार पैलू आहेत असे _______ यांनी मांडले.', ['विल्यम स्टर्न', 'टर्मन', 'थॉर्नडाईक', 'अल्फ्रेड बिने'], 3],
    ['intel', 'TET 2013 · प्र. 79', 'शैक्षणिक बुद्धिमत्तेला भावनिक बुद्धिमत्तेचे सहाय्य असले पाहिजे असा विचार _______ यांनी मांडला.', ['स्पिअरमन', 'थर्स्टन', 'गिलफोर्ड', 'डॅनियल गोलमन'], 3]);

  // ── धडा 5: संवेदना, अवबोध, कल्पना, विचार व स्मरण (cog) ──
  cat('att', r => [`"${r}" — हे कोणत्या प्रकारच्या अवधानाचे उदाहरण आहे?`, `"${r}" — which kind of attention is this?`], l => [`"${l}" चे उदाहरण कोणते?`, `Which is an example of "${l}"?`], null, ['अवधानाचा प्रकार|Kind of attention', 'उदाहरण|Example']);
  [['ऐच्छिक अवधान|Voluntary attention', 'परीक्षेसाठी मुद्दाम मन लावून अभ्यास करणे|studying hard on purpose for the exam'], ['अनैच्छिक (उत्स्फूर्त) अवधान|Involuntary attention', 'अचानक मोठा आवाज झाल्यावर लक्ष तिकडे जाणे|turning towards a sudden loud bang'], ['अभ्यस्त (सवयीचे) अवधान|Habitual attention', 'चित्र रेखाटण्यात चित्रकार इतका रंगतो की स्थळकाळाचे भान राहत नाही|a painter so lost in drawing that time and place are forgotten']].forEach(([a, b]) => rel('cog', 'att', a, [b]));
  cat('gest', r => [`"${r}" — अवबोधाचे कोणते (गेस्टाल्ट) तत्त्व यात दिसते?`, `"${r}" — which (Gestalt) law of perception is this?`], l => [`"${l}" या तत्त्वाचे उदाहरण कोणते?`, `Which is an example of the law of "${l}"?`], null, ['तत्त्व|Law', 'उदाहरण|Example']);
  [['सादृश्य|Similarity', 'लहान वस्तूंचा एक गट व मोठ्या वस्तूंचा दुसरा गट दिसतो|small things are seen as one group, big things as another'], ['सान्निध्य|Proximity', 'जवळजवळ असलेले ठिपके एका गटासारखे दिसतात|dots close together are seen as one group'], ['पूर्णत्व (समापन)|Closure', 'अर्धवट काढलेले वर्तुळही पूर्ण वर्तुळ म्हणून दिसते|a broken circle is still seen as a whole circle'], ['अखंडत्व|Continuity', 'वळणदार रेषा तुटली तरी एकच रेषा म्हणून दिसते|a curving line seen as one line even where it breaks'], ['आकृती-पार्श्वभूमी|Figure and ground', 'काळ्या फळ्यावरील पांढरी अक्षरे उठून दिसतात|white letters stand out on a blackboard']].forEach(([a, b]) => rel('cog', 'gest', a, [b]));
  cat('imag', r => [`"${r}" — हे कोणत्या प्रकारच्या कल्पनेचे उदाहरण आहे?`, `"${r}" — which kind of imagination is this?`], l => [`"${l}" चे उदाहरण कोणते?`, `Which is an example of "${l}"?`], null, ['कल्पनेचा प्रकार|Kind of imagination', 'उदाहरण|Example']);
  [['पुनरुत्पादित कल्पना|Reproductive imagination', 'पाहिलेला क्रिकेटचा सामना मनःपटलावर जसाच्या तसा दिसणे|seeing a cricket match one watched exactly as it was'], ['सृजनात्मक कल्पना|Creative imagination', 'कवी, लेखक, चित्रकार यांची नवनिर्मिती|the new creations of poets, writers and painters'], ['व्यावहारिक कल्पना|Practical imagination', 'घरातील जागेत कपाट कसे बसवायचे याचा आराखडा मनात तयार करणे|planning in the mind how a cupboard will fit in a room'], ['स्वैर कल्पना (दिवास्वप्न)|Fantasy (day-dreaming)', 'वर्गात बसून "मी राजा झालो तर…" असे स्वप्न रंगवणे|day-dreaming in class "if I became a king…"']].forEach(([a, b]) => rel('cog', 'imag', a, [b]));
  cat('memdef', r => [`"${r}" — स्मरणाची ही व्याख्या कोणी केली?`, `"${r}" — whose definition of memory is this?`], l => [`${l} यांच्या मते स्मरण म्हणजे काय?`, `According to ${l}, what is memory?`], null, ['मानसशास्त्रज्ञ|Psychologist', 'व्याख्या|Definition']);
  [['वुडवर्थ व मार्क्विस|Woodworth and Marquis', 'पूर्वी केलेले अध्ययन आठवणे म्हणजे स्मरण|memory is recalling what was learnt before'], ['मॅकडूगल|McDougall', 'पूर्वानुभव बोधावस्थेच्या पातळीवर आणणे म्हणजे स्मरण|memory is bringing past experience back to awareness'], ['स्टाऊट|Stout', 'गतानुभवाचे पुनरुज्जीवन म्हणजे स्मरण|memory is the revival of past experience'], ['रॉस|Ross', 'स्मृती म्हणजे नवा अनुभव|memory is a new experience']].forEach(([a, b]) => rel('cog', 'memdef', a, [b]));
  rel('cog', 'def', 'विस्मरण|Forgetting', ['शिकलेले आठवण्यात अपयश येणे|failing to recall what was learnt']);
  rel('cog', 'def', 'धारणा|Retention', ['ज्ञानेंद्रियांमार्फत घेतलेला अनुभव जपून ठेवणे|keeping safe an experience taken in through the senses']);
  rel('cog', 'def', 'काकतालीय न्याय|Chance coincidence (false cause)', ['योगायोगाने एकामागोमाग घडलेल्या घटनांमध्ये कार्यकारण संबंध जोडणे|seeing cause and effect in two events that only happened together by chance']);
  TF.push(['cog', 'संवेदना व अवबोधाबाबत|about sensation and perception',
    ['संवेदना ही प्राथमिक स्वरूपाची मानसिक प्रक्रिया आहे|sensation is a primary mental process', 'संवेदनेला अर्थ लावणे म्हणजे अवबोध|giving meaning to a sensation is perception', 'अवबोध वस्तुनिष्ठ तर प्रतिमा व्यक्तिनिष्ठ असते|perception is objective, an image is subjective', 'प्रतिमा अवबोधापेक्षा अधिक अस्थिर असते|an image is less steady than a perception', 'पूर्वानुभवाशिवाय प्रतिमा तयार होत नाही|an image cannot form without past experience'],
    ['संवेदना ही फक्त आंतरिक प्रक्रिया आहे|sensation is only an inner process', 'आपली इच्छा असेल तरच संवेदना होते|sensation happens only when we want it', 'अवबोध व्यक्तिनिष्ठ तर प्रतिमा वस्तुनिष्ठ असते|perception is subjective, an image is objective', 'प्रतिमांची तीव्रता सर्वांमध्ये सारखीच असते|images are equally strong in everyone']]);
  TF.push(['cog', 'स्मरण व विस्मरणाबाबत|about memory and forgetting',
    ['धारणा बोधावस्थेत असेल तर चटकन आठवते|what is held in awareness is recalled quickly', 'अभ्यासानंतर लगेच दुसरे काम केल्यास विस्मरण वाढते|doing other work right after study increases forgetting', 'जाणीवपूर्वक दमन केल्यास विस्मरण होते|pushing things away on purpose causes forgetting', 'विस्मरण ही उपयुक्त प्रक्रियाही आहे|forgetting is also a useful process', 'धारणा व्यक्तिपरत्वे भिन्न असते|retention differs from person to person'],
    ['धारणा जितकी कमी तितके विस्मरण कमी|the less the retention, the less the forgetting', 'एका व्यक्तीची धारणाशक्ती सर्व गोष्टींच्या बाबतीत सारखी असते|a person remembers everything equally well', 'अभ्यासानंतर झोप घेतल्यास विस्मरण वाढते|sleeping after study increases forgetting', 'पाठोपाठ कविता पाठ केल्याने धारणेवर परिणाम होत नाही|learning poems one after another does not affect retention']]);
  SPLIT.push(['cog', ['अवधानाचे बाह्य घटक|outer factors of attention', 'अवधानाचे आंतरिक घटक|inner factors of attention'], ['तीव्रता|intensity', 'आकार|size', 'पुनरावृत्ती|repetition', 'वैचित्र्य (नावीन्य)|novelty', 'गती|movement', 'विरोध (भिन्नता)|contrast'], ['अभिरुची|interest', 'तात्कालिक गरज|immediate need', 'मनोवृत्ती|attitude', 'ध्येय|goal', 'सवय|habit']]);
  PYQ.push(['cog', 'TET 2021 · प्र. 72', 'केवळ ज्ञानेंद्रिय उद्दीपीत होऊन जी प्राथमिक स्वरूपाची मानसिक प्रक्रिया होते ती संवेदना होय. खाली दिलेल्या विधानांमध्ये संवेदनेविषयी कोणते विधान योग्य आहे?', ['संवेदना ही फक्त आंतरिक प्रक्रिया आहे.', 'आपली इच्छा असेल तरच संवेदना होते.', 'संवेदनेच्या बाबतीत व्यक्ती ही सक्रिय असते.', 'संवेदन प्रक्रिया मनाचा एक अकरणरूप व्यापार आहे.'], 3],
    ['cog', 'TET 2021 · प्र. 73', 'हरवलेले नाणे शोधतांना कागदाचा पांढरा वर्तुळाकार तुकडा ते नाणे असल्याचा भास होतो, चांदण्या रात्री दूर एखादे झुडप पाहून मनुष्य वा एखादा प्राणी असल्याचा भास होतो. हे खालीलपैकी अवबोधाच्या कोणत्या इंद्रियभ्रम दोषामुळे होते?', ['परिचितता', 'भौमितिक इंद्रियभ्रम', 'विशिष्ट मन:स्थिति', 'विशिष्ट भौतिक परिस्थिती'], 2],
    ['cog', 'TET 2021 · प्र. 74', 'ज्ञानेंद्रिय उद्दीपित न होता एखाद्या पुर्वानुभवाचे पुनरुज्जीवन होणे म्हणजे प्रतिमा होय. खाली दिलेल्या विधानांमध्ये कोणते विधान प्रतिमेचे वैशिष्ट्य आहे?', ['प्रतिमा स्थिर असतात.', 'प्रतिमांची तीव्रता सर्वांमध्ये सारखीच असते.', 'पूर्वानुभवाशिवाय प्रतिमा तयार होत नाही.', 'सर्व प्रतिमा सारख्याच तीव्रतेने निर्माण होतात.'], 2],
    ['cog', 'TET 2021 · प्र. 76', 'मन यांच्या मते पुर्वानुभवाच्या विविध अंगांची मनातल्या मनात जुळवाजुळव करणे म्हणजे ........ होय.', ['स्मरण', 'बुद्धी', 'विचार', 'प्रेरणा'], 2],
    ['cog', 'TET 2021 · प्र. 77', 'दोन घटना एकामागोमाग घडल्या तर त्यामध्ये कार्यकारण संबंध जोडण्याचा प्रयत्न केला जातो. उदा. परीक्षेला जातांना मांजर आडवे जाणे हे परीक्षेत नापास होण्याचे कारण ठरवले जाते. हे खालीलपैकी विचार प्रक्रियेतील कोणत्या अडथळ्यामुळे होते.', ['प्रतिकूल ग्रह', 'काकतालीय न्याय', 'इच्छानुगामी विचार', 'निरीक्षणातील दोष'], 1],
    ['cog', 'TET 2021 · प्र. 78', 'धारणेबाबत खालीलपैकी कोणते वैशिष्ट्य योग्य आहे?', ['पाठोपाठ कविता पाठ केल्यास धारणेवर परिणाम होत नाही.', 'धारणा बोधावस्थेत असेल तर आपल्याला चटकन आठवते.', 'धारणा उपबोधावस्थेत असेल तर आपल्याला चटकन आठवते.', 'अबोधावस्थेतील बाबी प्रयत्न केल्यावर आठवतात.'], 1],
    ['cog', 'TET 2021 · प्र. 79', 'विस्मरणाबद्दलचे खालीलपैकी कोणते वैशिष्ट्य अयोग्य आहे?', ['विस्मरण ही महत्वाची प्रक्रिया आहे.', 'स्मरण चांगले राहण्यासाठी बऱ्याच गोष्टी विसरल्या पाहिजेत.', 'धारणा जितकी कमी तितके विस्मरण कमी.', 'धारणा जितकी जास्त तितके विस्मरण कमी.'], 2],
    ['cog', 'TET 2017 · प्र. 72', 'लहान वस्तू व मोठया वस्तू एकत्र ठेवल्या तर लहान वस्तुंचा एक व मोठया वस्तुंचा एक असे दोन गट दिसतात, हे बाह्य उद्दिपकांच्या वर्गीकरणाच्या कोणत्या तत्त्वानुसार जाणवते?', ['सान्निध्य', 'सादृश्य', 'अखंडत्त्व', 'समावेश'], 1],
    ['cog', 'TET 2017 · प्र. 76', 'अवधान केंद्रिकरण करण्यास अभिरूची महत्त्वाची भूमिका वजावते, यासाठी खालीलपैकी कोणते विधान समर्थन करत नाही?', ['अभिरूचि ही नैसर्गिक व संपादित नसते', 'अध्ययनार्थ्याला यश मिळत गेले की अभिरूची निर्माण होते', 'शिक्षकाच्या व्यक्तिमत्त्वाचा परिणाम अवधान व अभिरूची निर्माण करण्यास होतो', 'विविध उपक्रमांचा वापर केल्यास मुलांमध्ये अभिरूची निर्माण होऊन त्यांचे अवधान शिक्षकाकडे खेचले जाते'], 0],
    ['cog', 'TET 2013 · प्र. 63', 'कातडयाच्या निर्जीव पट्टयाला अंधारात साप समजून आपण घाबरतो हे _______ चे उदाहरण आहे.', ['समावेश', 'मनाचा कल', 'इंद्रियभ्रम', 'चित्तभ्रम'], 2],
    ['cog', 'TET 2013 · प्र. 66', 'कवि, लेखक, कलाकार, चित्रपट यांतील कल्पना _______ प्रकारच्या असतात.', ['अनुकरणात्मक', 'सृजनात्मक', 'व्यावहारिक', 'पुनरुत्पादित'], 1],
    ['cog', 'TET 2013 · प्र. 70', 'कोणतीही गोष्ट जाणून घेण्यासाठी मनाने केलेली धडपड म्हणजे _______ होय.', ['विस्मरण', 'स्मरण', 'अवधान', 'कल्पना'], 2],
    ['cog', 'TET 2013 · प्र. 74', 'स्मृती म्हणजे नवा अनुभव असे _______ यांनी म्हटले आहे.', ['स्टाऊट', 'रॉस', 'एबिंगहॉस', 'मन'], 1],
    ['cog', 'TET 2013 · प्र. 75', 'चित्रकार चित्र रेखाटण्यात इतका रंगून जातो की त्याला स्थळकाळाचे भान राहत नाही हे _______ अवधानाचे उदाहरण होय.', ['अभ्यस्त', 'ऐच्छिक', 'अनैच्छिक', 'वरीलपैकी कोणतेही नाही'], 0],
    ['cog', 'TET 2013 · प्र. 76', 'बाह्य उद्दिपकासंबंधी मज्जातंतूमार्फत मेंदूकडे पोहचविल्या जाणाऱ्या प्राथमिक स्वरूपाच्या मानसिक क्रियेला _______ म्हणतात.', ['अवबोध', 'प्रतिमा', 'संवेदना', 'कल्पना'], 2]);


  // ── धडा 6: प्रेरणा, भावना व समायोजन (motiv) ──
  cat('confl', r => [`"${r}" — लेविन यांच्या मते हा कोणता मानसिक संघर्ष आहे?`, `"${r}" — according to Lewin, which conflict is this?`], l => [`"${l}" चे उदाहरण कोणते?`, `Which is an example of an "${l}" conflict?`], null, ['संघर्षाचा प्रकार|Kind of conflict', 'उदाहरण|Example']);
  [['हवे-हवे संघर्ष|Approach–approach', 'खिशात पैसे थोडे; मित्रांना पार्टी द्यायची आहे आणि सिनेमाही पाहायचा आहे|little money: wants to give friends a party and also see a film'], ['नको-नको संघर्ष|Avoidance–avoidance', 'अभ्यासाचे कष्ट नकोत आणि नापास होणेही नको|does not want to study hard and does not want to fail either'], ['हवे-नको संघर्ष|Approach–avoidance', 'आवडता पदार्थ खावासा वाटतो पण पोटात जागा नाही|wants the favourite dish but the stomach is full']].forEach(([a, b]) => rel('motiv', 'confl', a, [b]));
  cat('stress', r => [`"${r}" — हा कोणत्या प्रकारचा ताण आहे?`, `"${r}" — what kind of stress is this?`], l => [`"${l}" चे उदाहरण कोणते?`, `Which is an example of "${l}"?`], null, ['ताणाचा प्रकार|Kind of stress', 'उदाहरण|Example']);
  [['शारीरिक ताण|Physical stress', 'पुरेशी झोप न मिळणे|not getting enough sleep'], ['परिवेशीय ताण|Environmental stress', 'वायुप्रदूषण, गोंगाट|air pollution, noise'], ['मानसिक ताण|Mental stress', 'वैफल्य (अपयशाची भावना)|frustration'], ['सामाजिक ताण|Social stress', 'शेजाऱ्यांशी सलोख्याचे संबंध नसणे|bad relations with the neighbours']].forEach(([a, b]) => rel('motiv', 'stress', a, [b]));
  cat('gland', r => [`"${r}" — हा स्राव कोणत्या ग्रंथीतून स्रवतो?`, `"${r}" — which gland gives out this hormone?`], l => [`${l} मधून कोणता स्राव स्रवतो?`, `Which hormone does the ${l} give out?`], null, ['ग्रंथी|Gland', 'स्राव|Hormone']);
  [['कंठ ग्रंथी (थायरॉईड)|Thyroid gland', 'थायरॉक्सिन (महत्त्वाकांक्षा, चयापचय)|thyroxine (drive, metabolism)'], ['वृक्कस्थ (अधिवृक्क) ग्रंथी|Adrenal gland', 'अ‍ॅड्रेनलिन (आणीबाणीचा स्राव; कमी झाल्यास व्यक्ती अशक्त)|adrenaline (the emergency hormone; too little makes one weak)'], ['मस्तक (पीयूष) ग्रंथी|Pituitary gland', 'वृद्धी संप्रेरक (प्रमुख ग्रंथी)|growth hormone (the master gland)'], ['स्वादुपिंड|Pancreas', 'इन्सुलिन (रक्तातील साखर)|insulin (blood sugar)']].forEach(([a, b]) => rel('motiv', 'gland', a, [b]));
  rel('motiv', 'mech', 'नकारात्मकता|Negativism', ['सांगितलेल्या गोष्टीच्या उलट वागणे|doing the opposite of what one is told']);
  rel('motiv', 'mech', 'प्रतिक्रिया-निर्मिती|Reaction formation', ['मनात द्वेष असताना वरवर अति प्रेम दाखवणे|showing too much love while hating inside']);
  SEQ.motiv.push(['प्रेरणाचक्राचा|the motivation cycle', ['गरज|Need', 'चालना (प्रेरणा)|Drive', 'उद्दिष्टाभिमुख वर्तन|Goal-directed behaviour', 'उद्दिष्टप्राप्ती|Reaching the goal', 'तणावमुक्ती|Relief of tension']],
    ['मानसिक समायोजन प्रक्रियेच्या घटकांचा|the parts of mental adjustment', ['प्रेरणा|Motive', 'विफलता|Frustration', 'विविध प्रतिक्रिया|Varied responses', 'समस्यापूर्ती|Solution']]);
  SPLIT.push(['motiv', ['आंतरिक प्रेरणा|intrinsic motivation', 'बाह्य प्रेरणा|extrinsic motivation'], ['विषयाची आवड (अभिरुची)|liking for the subject', 'जिज्ञासा|curiosity', 'आत्मसमाधान|self-satisfaction', 'काहीतरी नवे शिकण्याचा आनंद|the joy of learning something new'], ['बक्षीस|a prize', 'जास्त गुण|high marks', 'शिक्षकांची स्तुती|the teacher\'s praise', 'शिक्षेची भीती|fear of punishment', 'स्पर्धेत पहिला क्रमांक|first place in a contest']]);
  TF.push(['motiv', 'आंतरिक प्रेरणेबाबत|about intrinsic motivation',
    ['विषयाची आवड ही आंतरिक प्रेरणा आहे|liking a subject is intrinsic motivation', 'आंतरिक प्रेरणा व अभिरुची यांचा निकटचा संबंध आहे|intrinsic motivation and interest are closely linked', 'अभिरुची हा आंतरिक प्रेरणेचा पाया आहे|interest is the base of intrinsic motivation', 'आंतरिक प्रेरणेने झालेले अध्ययन अधिक टिकते|learning from intrinsic motivation lasts longer'],
    ['प्रोत्साहके (बक्षीस, गुण) आंतरिक प्रेरणा आहेत|incentives (prizes, marks) are intrinsic motivation', 'आंतरिक प्रेरणा नेहमी बाहेरून दिली जाते|intrinsic motivation is always given from outside', 'शिक्षेची भीती ही आंतरिक प्रेरणा आहे|fear of punishment is intrinsic motivation']]);
  TF.push(['motiv', 'कुसमायोजनाबाबत|about maladjustment',
    ['परिस्थितीला शरण जाणे हे कुसमायोजनाचे लक्षण आहे|giving in to the situation is a sign of maladjustment', 'खोटे समाधान मानणे हे कुसमायोजनाचे लक्षण आहे|false satisfaction is a sign of maladjustment', 'सतत दिवास्वप्न पाहणे हे कुसमायोजनाचे लक्षण आहे|constant day-dreaming is a sign of maladjustment'],
    ['मानसिक ताण कमी होणे हे कुसमायोजनाचे लक्षण आहे|less mental stress is a sign of maladjustment', 'समस्येला धैर्याने सामोरे जाणे हे कुसमायोजनाचे लक्षण आहे|facing a problem bravely is a sign of maladjustment', 'मित्रांशी चांगले संबंध हे कुसमायोजनाचे लक्षण आहे|good relations with friends are a sign of maladjustment']]);
  PYQ.push(['motiv', 'TET 2021 · प्र. 80', 'आंतरिक प्रेरणेबाबत खालीलपैकी कोणते विधान अयोग्य आहे?', ['विषयाची आवड ही आंतरिक प्रेरणा आहे.', 'आंतरिक प्रेरणा व अभिरूची यांचा निकटचा संबंध आहे.', 'प्रोत्साहके ही आंतरिक प्रेरणा आहेत.', 'अभिरूची हा आंतरिक प्रेरणेचा पाया आहे.'], 2],
    ['motiv', 'TET 2021 · प्र. 84', 'परीक्षेत साधे यश मिळाल्यास "मी मुळीच अभ्यास केला नव्हता, तरी मला इतके गुण मिळाले" असे सांगत सुटणे म्हणजे ................ संरक्षण यंत्रणेचा वापर करणे.', ['तादात्म्य', 'नकारात्मकता', 'प्रतिपूरण', 'कृतकसमर्थन'], 3],
    ['motiv', 'TET 2021 · प्र. 90', 'वृकस्थ ग्रंथीतून पाझरणाऱ्या अँड्रेनलिन या स्त्रावाचे प्रमाण कमी झाल्यास खालीलपैकी कोणता परिणाम दिसून येतो?', ['पौरूषत्व दिसून येते.', 'स्वास्थ्य जाणवते.', 'व्यक्ती अशक्त दिसते.', 'व्यक्ती स्थिर वृत्तीची दिसते.'], 2],
    ['motiv', 'TET 2017 · प्र. 90', 'मानसिक पातळीवर समायोजन प्रक्रियेच्या घटकांचा खालीलपैकी कोणता गट योग्य आहे?', ['प्रेरणा, विफलता, आत्मभान, अभिप्रेरणा', 'प्रेरणा, विफलता, विविध प्रतिक्रिया, समस्यापूर्ती', 'प्रेरणा, विविध प्रतिक्रिया, आत्मभान, समस्यापूर्ती', 'प्रेरणा, समस्यापूर्ती, विविध प्रतिक्रिया, अभिप्रेरण'], 1],
    ['motiv', 'TET 2013 · प्र. 80', 'साध्य गाठण्यास प्रवृत्त करणाऱ्या, विशिष्ट दिशेने वाटचाल करावयास लावणाऱ्या आणि वर्तनासाठी उत्साह टिकवून धरणाऱ्या शक्तींचे मिश्रण म्हणजे _______ होय.', ['भावना', 'धारणा', 'प्रेरणा', 'बुद्धिमत्ता'], 2]);

  // ── धडा 7: अध्यापनशास्त्र (ped) ──
  cat('fam', r => [`"${r}" — हे प्रतिमान जॉईस व वील यांच्या कोणत्या कुलात मोडते?`, `"${r}" — which of Joyce and Weil's families does this model belong to?`], l => [`खालीलपैकी कोणते प्रतिमान "${l}" या कुलात मोडते?`, `Which model belongs to the family "${l}"?`], l => [`खालीलपैकी कोणते प्रतिमान "${l}" या कुलात मोडत नाही?`, `Which model does NOT belong to the family "${l}"?`], ['प्रतिमानांचे कुल|Family of models', 'प्रतिमान|Model']);
  rel('ped', 'fam', 'ज्ञानप्रक्रियाकरण प्रतिमाने|Information-processing models', ['उद्गमन विचार प्रतिमान (हिल्डा टाबा)|Inductive thinking (Hilda Taba)', 'पृच्छा प्रशिक्षण प्रतिमान (रिचर्ड सचमन)|Inquiry training (Richard Suchman)', 'जीवशास्त्रीय पृच्छा प्रतिमान (जोसेफ श्वाब)|Biological inquiry (Joseph Schwab)', 'संबोध साध्यता प्रतिमान (जेरोम ब्रूनर)|Concept attainment (Jerome Bruner)', 'अग्रत संघटक प्रतिमान (ऑसुबेल)|Advance organizer (Ausubel)']);
  rel('ped', 'fam', 'सामाजिक आंतरक्रिया प्रतिमाने|Social-interaction models', ['समूह अन्वेषण प्रतिमान|Group investigation', 'न्यायतत्त्व शास्त्रीय शोध प्रतिमान|Jurisprudential inquiry', 'भूमिका पालन प्रतिमान|Role playing']);
  rel('ped', 'fam', 'व्यक्तिगत विकास प्रतिमाने|Personal models', ['अनिर्देशित अध्यापन प्रतिमान (कार्ल रॉजर्स)|Non-directive teaching (Carl Rogers)', 'सर्जनात्मक (सिनेक्टिक्स) प्रतिमान|Synectics', 'जाणीव प्रशिक्षण प्रतिमान|Awareness training']);
  rel('ped', 'fam', 'वर्तन-परिवर्तन प्रतिमाने|Behaviour-modification models', ['आत्मविश्वास प्रशिक्षण|Assertive training', 'मानसिक तणाव कपातीकरण|Stress reduction', 'निःसंवेदनीकरण|Desensitisation', 'प्रभुत्व अध्ययन|Mastery learning']);
  cat('meth', r => [`"${r}" — शिक्षक कोणती अध्यापन पद्धती वापरत आहेत?`, `"${r}" — which teaching method is the teacher using?`], l => [`"${l}" चे वर्णन कोणते?`, `Which describes the "${l}"?`], null, ['पद्धती|Method', 'वर्णन|Description']);
  [['प्रयोग-दिग्दर्शन पद्धती|Demonstration method', 'पूर्वतयारी करून सर्वांना दिसेल असा प्रयोग करून दाखवतात व निरीक्षणाच्या सूचना देतात|prepare, show an experiment all can see and tell them what to watch'], ['प्रकल्प पद्धती|Project method', 'मुले गटाने एखादे खरेखुरे काम योजून पूर्ण करतात|children plan and finish a real piece of work in groups'], ['चर्चा पद्धती|Discussion method', 'एखाद्या प्रश्नावर मुले आपापली मते मांडून निष्कर्ष काढतात|children give their views on a question and reach a conclusion'], ['व्याख्यान (कथन) पद्धती|Lecture method', 'शिक्षक बोलतात व मुले ऐकतात; कमी वेळात जास्त आशय|the teacher talks and children listen; much content in little time'], ['स्वयंशोध (ह्युरिस्टिक) पद्धती|Heuristic method', 'मुले स्वतः प्रयोग करून नियम शोधतात|children find the rule themselves by doing experiments'], ['भूमिका पालन (नाट्यीकरण)|Role play', 'मुले पाठातील पात्रांची भूमिका करून प्रसंग सादर करतात|children act out the characters of the lesson']].forEach(([a, b]) => rel('ped', 'meth', a, [b]));
  cat('psyd', r => [`"${r}" — मानसशास्त्राची ही व्याख्या कोणी केली?`, `"${r}" — who defined psychology like this?`], l => [`${l} यांनी मानसशास्त्राची कोणती व्याख्या केली?`, `How did ${l} define psychology?`], null, ['मानसशास्त्रज्ञ|Psychologist', 'व्याख्या|Definition']);
  [['ॲरिस्टॉटल|Aristotle', 'आत्म्याचे शास्त्र|the science of the soul'], ['वुंट|Wundt', 'बोधावस्थेचे (जाणिवेचे) शास्त्र|the science of consciousness'], ['वॉटसन|Watson', 'मानवी वर्तनाचे शास्त्र|the science of human behaviour'], ['विल्यम जेम्स|William James', 'मानसिक जीवनाचे शास्त्र|the science of mental life']].forEach(([a, b]) => rel('ped', 'psyd', a, [b]));
  cat('edu', r => [`"${r}" — हे कार्य कोणाचे?`, `"${r}" — whose work is this?`], l => [`${l} यांचे शिक्षणातील कार्य कोणते?`, `What is ${l}'s work in education?`], null, ['शिक्षणतज्ज्ञ|Educationist', 'कार्य|Work']);
  [['गिजुभाई बधेका|Gijubhai Badheka', '1921 मध्ये दक्षिणामूर्ती (भावनगर) येथे "बालमंदिर"|"Balmandir" at Dakshinamurti (Bhavnagar), 1921'], ['ताराबाई मोडक|Tarabai Modak', 'कोसबाड येथे अंगणवाडी व आदिवासी बालशिक्षण|anganwadi and tribal pre-school at Kosbad'], ['महात्मा फुले|Mahatma Phule', '1848 मध्ये पुण्यात मुलींची पहिली शाळा|the first girls\' school in Pune, 1848'], ['महात्मा गांधी|Mahatma Gandhi', 'नई तालीम (मूलोद्योगी शिक्षण, वर्धा 1937)|Nai Talim (basic education, Wardha 1937)'], ['रवींद्रनाथ टागोर|Rabindranath Tagore', 'शांतिनिकेतन (निसर्गाच्या सान्निध्यात शिक्षण)|Shantiniketan (learning close to nature)'], ['फ्रोबेल|Froebel', 'बालोद्यान (किंडरगार्टन) — खेळातून शिक्षण|kindergarten — learning through play'], ['मारिया मॉन्टेसरी|Maria Montessori', 'इंद्रियशिक्षण साहित्य व मॉन्टेसरी पद्धत|sense-training material and the Montessori method']].forEach(([a, b]) => rel('ped', 'edu', a, [b]));
  rel('ped', 'th', 'ब्रूस जॉईस व मार्शा वील|Bruce Joyce and Marsha Weil', ['अध्यापन प्रतिमानांचे जनक (चार कुले)|fathers of models of teaching (four families)']);
  TF.push(['ped', 'अध्यापन प्रक्रियेबाबत|about the teaching process',
    ['अध्यापन ही शिक्षक, अध्ययनार्थी व विषय यांच्यातील आंतरक्रिया आहे|teaching is an interaction of teacher, learner and subject', 'अध्यापन हेतुपूर्वक आयोजित केलेले असते|teaching is planned with a purpose', 'अध्ययन गतिमान करण्याचे सामर्थ्य अध्यापनात असते|teaching has the power to speed up learning', 'यशस्वी अध्यापन म्हणजे परिणामकारक अध्ययन|successful teaching means effective learning', 'वर्ग अध्यापनात वातावरण निर्मिती महत्त्वाची असते|creating the right classroom climate matters'],
    ['अध्ययनार्थ्याचा परिणाम शिक्षकावर होत नाही|the learner has no effect on the teacher', 'अध्ययनार्थ्याच्या उपजत क्षमता विकसित करणे अनावश्यक असते|developing the learner\'s inborn abilities is not needed', 'यशस्वी अध्यापन म्हणजे फक्त 100% निकाल|successful teaching means only a 100% result', 'अध्यापनात विद्यार्थ्यांचा दैनंदिन अनुभव महत्त्वाचा नसतो|children\'s daily experience does not matter in teaching']]);
  TF.push(['ped', 'व्याख्यान पद्धतीबाबत|about the lecture method',
    ['कमी वेळात जास्त आशय शिकवता येतो|much content can be taught in little time', 'कल्पनाविलासाचे नवे दालन उघडते|it opens new doors to imagination', 'मोठ्या वर्गासाठी सोयीची असते|it suits a large class'],
    ['मुलांचा सक्रिय सहभाग सर्वाधिक असतो|children take the most active part', 'कौशल्ये शिकवण्यासाठी सर्वोत्तम पद्धत आहे|it is the best method for teaching skills', 'प्रत्येक मुलाच्या गतीनुसार शिकवता येते|it goes at each child\'s own pace']]);
  EX.push(['ped', R => {
    const x = R.pick([['ज्ञान|Knowledge', '"दासबोध हा ग्रंथ कोणी लिहिला?"|"Who wrote Dasbodh?"'], ['आकलन|Comprehension', '"प्रकाशसंश्लेषण तुमच्या शब्दांत स्पष्ट करा."|"Explain photosynthesis in your own words."'], ['उपयोजन|Application', '"सूत्र वापरून तुमच्या वर्गाचे क्षेत्रफळ काढा."|"Use the formula to find the area of your classroom."'], ['विश्लेषण|Analysis', '"पाऊस कमी पडण्याची कारणे शोधा."|"Find the reasons for poor rainfall."'], ['मूल्यमापन|Evaluation', '"प्लास्टिक बंदी योग्य की अयोग्य? मत द्या."|"Is the plastic ban right or wrong? Give your view."']]);
    const [m, e] = x[1].split('|');
    return { q: `शिक्षकांनी विचारले: ${m} — ब्लूम यांच्या वर्गीकरणानुसार हा प्रश्न कोणत्या उद्दिष्टाचा आहे?|The teacher asks: ${e} — in Bloom's taxonomy, which objective does this test?`, a: x[0], w: ['ज्ञान|Knowledge', 'आकलन|Comprehension', 'उपयोजन|Application', 'विश्लेषण|Analysis', 'मूल्यमापन|Evaluation'] };
  }]);
  PYQ.push(['ped', 'TET 2021 · प्र. 63', 'प्रभावी अध्यापनातून विद्यार्थ्यांमध्ये अध्ययनशील वृत्तीची निर्मिती व्हावी म्हणून खालीलपैकी कोणत्या क्षमता महत्त्वाच्या आहेत?\nअ) चिकित्सक वृत्ती निर्माण व्हावी.\nब) स्वतंत्र विचार करण्याची क्षमता निर्माण व्हावी.\nक) नीर विवेक बुद्धि निर्माण व्हावी.\nड) समस्येची उकल करण्याची कुवत निर्माण व्हावी.', ['अ, ब आणि क', 'अ, ब आणि ड', 'ब, क आणि ड', 'अ, ब, क, ड सर्व'], 3],
    ['ped', 'TET 2021 · प्र. 64', 'खालीलपैकी कोणत्या प्रतिमानाचे उद्दिष्ट हे ज्ञानात्मक, वैचारिक, बौद्धिक अंगांचा विकास घडवून आणणे आणि उद्गामी व अवगामी विचार प्रक्रियेची क्षमता विकसित करणे हे आहे?', ['ज्ञान प्रक्रियाकरण प्रतिमाने', 'व्यक्तिगत विकास प्रतिमाने', 'सामाजिक आंतरक्रिया प्रतिमाने', 'वर्तन परिवर्तन प्रतिमाने'], 0],
    ['ped', 'TET 2017 · प्र. 80', 'खालीलपैकी कोणती प्रतिमाने वर्तन-परिवर्तन प्रतिमाने या कुलात समाविष्ट होतील?\n(अ) आत्मविश्वास प्रशिक्षण\n(ब) मानसिक तणाव कपातीकरण\n(क) नि:संवेदनीकरण\n(ड) समूह अन्वेषण', ['अ, ब आणि क फक्त', 'ब, क आणि ड फक्त', 'अ, ब आणि ड फक्त', 'अ, ब, क, ड सर्व'], 0],
    ['ped', 'TET 2017 · प्र. 81', 'खाली दिलेल्या विधानांमध्ये व्याख्यान पध्दती बाबत योग्य विधान कोणते?', ['तर्कशक्तिचा वापर महत्त्वाचा असतो', 'चिकित्सक विचार प्रवृत्ती हवी', 'कार्यकारण भाव शोधण्यास उपयुक्त', 'कल्पनाविलासाचे नवे दालन उघडते'], 3],
    ['ped', 'TET 2013 · प्र. 61', '\'मानवी वर्तनाचे शास्त्र ते मानसशास्त्र\' अशी व्याख्या _______ यांनी केली.', ['वॉटसन', 'थॉर्नडाईक', 'विल्हेम वुंट', 'मॅकड्यूगल'], 0],
    ['ped', 'TET 2013 · प्र. 62', 'एखाद्या मोठ्या समूहाचे वर्तन काही प्रसंगात कसे घडेल, याच्या अंदाजासाठी _______ पद्धती अत्यंत उपयुक्त असते.', ['आत्मनिरीक्षण', 'सर्वेक्षण', 'प्रायोगिक', 'जीवनवृत्तांत'], 1],
    ['ped', 'TET 2013 · प्र. 82', 'इसवीसन 1921 साली दक्षिणामूर्ती येथे \'बालमंदिर\' नावाची शिशुशाळा _______ यांनी सुरु केली.', ['अनुताई वाघ', 'सावित्रीबाई फूले', 'रमाबाई रानडे', 'गिजूभाई बधेका'], 3],
    ['ped', 'TET 2013 · प्र. 83', 'अध्यापनाच्या प्रतिमानाचे जनक _______ हे आहेत.', ['हर्बर्ट थेलन व जॉन ड्युई', 'फॅनी शॅफेल व जार्ज शॅफेल', 'मार्शा वील व ब्रूस जॉईस', 'जार्ज ब्राऊन व विल्यम शू'], 2],
    ['ped', 'TET 2013 · प्र. 84', 'सजीवांची लक्षणे हा पाठ शिकविताना शिक्षकांनी सुरुवातीला विद्यार्थ्यांकडून सभोवताली असणाऱ्या सजीवांची माहिती काढून घेतली. येथे शिक्षकांनी अध्यापनाचे कोणते सूत्र वापरले?', ['मूर्ताकडून अमूर्ताकडे', 'ज्ञाताकडून अज्ञाताकडे', 'सुगमाकडून संकीर्णाकडे', 'विशिष्टाकडून सामान्याकडे'], 1],
    ['ped', 'TET 2013 · प्र. 85', 'यशस्वी अध्यापन म्हणजे काय?', ['100% निकाल', 'सर्व विद्यार्थ्यांनी प्राविण्यासह उत्तीर्ण होणे', 'परिणामकारक अध्ययन', 'विद्यार्थांचे यश'], 2]);

  // ── धडा 8: मूल्यमापन (eval) ──
  cat('tool', r => [`"${r}" — हे मूल्यमापनाच्या कोणत्या तंत्राचे साधन आहे?`, `"${r}" — this is a tool of which evaluation technique?`], l => [`"${l}" चे साधन कोणते?`, `Which is a tool of the "${l}"?`], l => [`खालीलपैकी कोणते "${l}" चे साधन नाही?`, `Which is NOT a tool of the "${l}"?`], ['तंत्र|Technique', 'साधन|Tool']);
  rel('eval', 'tool', 'निरीक्षण तंत्र|Observation technique', ['पडताळा सूची|checklist', 'पदनिश्चयन श्रेणी|rating scale', 'प्रासंगिक नोंदी|anecdotal records']);
  rel('eval', 'tool', 'स्वनोंद (आत्मनिवेदन) तंत्र|Self-report technique', ['प्रश्नावली|questionnaire', 'व्यक्तिमत्त्व प्रश्नावली|personality inventory', 'मुलाखत|interview']);
  rel('eval', 'tool', 'प्रक्षेपण तंत्र|Projective technique', ['बाहुलीनाट्य|puppet play', 'रॉरशाक शाईचे डाग|Rorschach ink blots', 'चित्रकथा कसोटी (TAT)|picture-story test (TAT)']);
  rel('eval', 'tool', 'लेखी परीक्षा तंत्र|Written test technique', ['बहुपर्यायी प्रश्न|multiple-choice questions', 'लघुत्तरी प्रश्न|short-answer questions', 'दीर्घोत्तरी प्रश्न|long-answer questions']);
  cat('dom', r => [`"${r}" — हा कोणत्या क्षेत्रातील वर्तनबदल आहे?`, `"${r}" — this is a change in which domain?`], l => [`"${l}" मधील वर्तनबदलाचे उदाहरण कोणते?`, `Which is an example of the "${l}"?`], null, ['क्षेत्र|Domain', 'उदाहरण|Example']);
  rel('eval', 'dom', 'बोधात्मक क्षेत्र|Cognitive domain', ['परिच्छेद वाचून त्यावरील प्रश्नांची उत्तरे सोडवणे|reading a passage and answering questions on it', 'गणिताचे सूत्र आठवून उदाहरण सोडवणे|recalling a formula and solving a sum']);
  rel('eval', 'dom', 'भावात्मक क्षेत्र|Affective domain', ['आपल्या कुत्र्यावर प्रेम असणे|loving one\'s dog', 'शंख-शिंपले जमवण्याचा छंद असणे|having a hobby of collecting shells']);
  rel('eval', 'dom', 'क्रियात्मक क्षेत्र|Psychomotor domain', ['सुंदर भरतकाम करणे|doing fine embroidery', 'सायकल दुरुस्त करणे|repairing a bicycle']);
  rel('eval', 'def', 'सातत्यपूर्ण सर्वंकष मूल्यमापन (CCE)|Continuous and comprehensive evaluation', ['वर्षभर सतत व सर्व अंगांचे (शैक्षणिक व सहशैक्षणिक) मूल्यमापन|evaluation all year round of every side, scholastic and co-scholastic']);
  rel('eval', 'def', 'संविधान तक्ता (नील पत्र)|Blueprint', ['उद्दिष्टे, आशय व प्रश्नप्रकार यांनुसार गुणांचे वाटप दाखवणारा तक्ता|a table that shares out marks by objectives, content and question types']);
  rel('eval', 'def', 'निश्चित प्रतिक्रियात्मक प्रश्न|Fixed-response question', ['ज्याचे एकच ठरलेले उत्तर असते असा प्रश्न ("महाराष्ट्राची राजधानी कोणती?")|a question with one set answer ("What is the capital of Maharashtra?")']);
  rel('eval', 'def', 'मुक्तोत्तरी प्रश्न|Open-ended question', ['विद्यार्थी स्वतःच्या शब्दांत, वेगवेगळी उत्तरे देऊ शकतो असा प्रश्न|a question the learner can answer in own words, in many ways']);
  TF.push(['eval', 'चांगल्या कसोटीबाबत|about a good test',
    ['जे मोजायचे तेच मोजणारी कसोटी सप्रमाण असते|a test that measures what it should is valid', 'पुन्हा घेतल्यावर सारखे गुण देणारी कसोटी विश्वसनीय असते|a test that gives the same marks again is reliable', 'तपासणारा बदलला तरी गुण न बदलणारी कसोटी वस्तुनिष्ठ असते|a test whose marks do not change with the examiner is objective', 'वेळ व खर्चाच्या दृष्टीने सोयीची कसोटी व्यवहार्य असते|a test convenient in time and cost is usable'],
    ['वार्षिक परीक्षेला जास्त महत्त्व दिल्याने लेखी परीक्षा सुधारते|giving more weight to the annual exam improves written exams', 'दीर्घोत्तरी प्रश्न सर्वाधिक वस्तुनिष्ठ असतात|long-answer questions are the most objective', 'विश्वसनीय कसोटी नेहमीच सप्रमाण असते|a reliable test is always valid']]);
  T.tc_mode = { name: 'मध्यमान, मध्यांक, बहुलक', gen: R => {
    const mean = R.ri(400, 700) / 10, med = Math.round((mean + R.pick([-1, 1]) * R.ri(5, 20) / 10) * 10) / 10, mode = Math.round((3 * med - 2 * mean) * 10) / 10;
    return q4(R, LNG(`एका वर्गातील गुणांचे मध्यमान ${mean} आणि मध्यांक ${med} आहे, तर बहुलक किती?`, `The mean of a class's marks is ${mean} and the median is ${med}. What is the mode?`), String(mode),
      [String(Math.round((3 * mean - 2 * med) * 10) / 10), String(Math.round((2 * med - mean) * 10) / 10), String(Math.round((med + mean) / 2 * 10) / 10), String(Math.round((3 * med + 2 * mean) / 5 * 10) / 10)],
      [LNG('बहुलक = 3 × मध्यांक − 2 × मध्यमान', 'Mode = 3 × median − 2 × mean'), `3 × ${med} − 2 × ${mean} = ${mode}`]);
  } };
  PYQ.push(['eval', 'TET 2017 · प्र. 84', 'खालीलपैकी कोणते प्रश्न निश्चित प्रतिक्रियात्मक प्रश्न आहेत?\n(अ) दासबोध हा ग्रंथ कोणी लिहिला?\n(ब) सूर्यास्ताचे वर्णन करा\n(क) काकाची गरज काय आहे ते स्पष्ट करा\n(ड) महाराष्ट्राची राजधानी कोणती?', ['अ आणि ब फक्त', 'अ आणि ड फक्त', 'अ आणि क फक्त', 'अ, ब आणि ड फक्त'], 1],
    ['eval', 'TET 2013 · प्र. 86', 'क्रियात्मक क्षेत्रातील विकासाच्या टप्प्यांचा योग्य क्रम कोणता ?', ['स्वाभाविकीकरण - अचूकता - संधीकरण - अनुकरण - क्रियाकौशल्य', 'अनुकरण - स्वाभाविकीकरण - क्रियाकौशल्य - अचूकता - संधीकरण', 'अनुकरण - क्रियाकौशल्य - संधीकरण - अचूकता - स्वाभाविकीकरण', 'अनुकरण - क्रियाकौशल्य - अचूकता - संधीकरण - स्वाभाविकीकरण'], 3],
    ['eval', 'TET 2013 · प्र. 87', 'खाली काही वर्तनबदल दिले आहेत. त्यापैकी बोधात्मक वर्तनबदल कोणता आहे तो ओळखा :', ['शारदा सुंदर भरतकाम करते.', 'राजूचे त्याच्या कुत्र्यावर प्रेम आहे.', 'विनित परिच्छेद वाचून त्यावरील प्रश्नांची उत्तरे सोडवितो.', 'सुनिताला शंख शिंपले जमविण्याचा छंद आहे.'], 2]);

  // ── धडा 9: समावेशक शिक्षण व धोरणे (incl) ──
  cat('need', r => [`"${r}" — हे साधन / उपाय कोणत्या विशेष गरजेच्या मुलांसाठी आहे?`, `"${r}" — this aid is for children with which special need?`], l => [`${l} असलेल्या मुलांसाठी उपयुक्त साधन / उपाय कोणता?`, `Which aid helps children with ${l}?`], l => [`खालीलपैकी कोणते साधन ${l} असलेल्या मुलांसाठी नाही?`, `Which aid is NOT for children with ${l}?`], ['विशेष गरज|Special need', 'साधन / उपाय|Aid']);
  rel('incl', 'need', 'दृष्टिदोष|visual impairment', ['ब्रेल पुस्तके|Braille books', 'पांढरी काठी|white cane', 'अबॅकस|abacus', 'हस्ताक्षर मार्गदर्शिका|writing guide']);
  rel('incl', 'need', 'श्रवणदोष|hearing impairment', ['श्रवणयंत्र|hearing aid', 'सांकेतिक (खुणांची) भाषा|sign language', 'ओठांच्या हालचाली वाचणे|lip reading']);
  rel('incl', 'need', 'अस्थिव्यंग (शारीरिक अपंगत्व)|physical disability', ['व्हीलचेअर|wheelchair', 'रॅम्प (उताराचा मार्ग)|ramp', 'कुबड्या|crutches']);
  rel('incl', 'need', 'प्रतिभावान (कुशाग्र) बुद्धी|giftedness', ['समृद्धी कार्यक्रम (अधिक आव्हानात्मक काम)|enrichment (more challenging work)', 'इयत्ता गाळून पुढे जाणे (त्वरण)|skipping a grade (acceleration)', 'स्वतंत्र प्रकल्प|independent projects']);
  rel('incl', 'def', 'मंदगती अध्ययनार्थी|Slow learner', ['बुद्धिमत्ता सामान्यच्या जवळ (साधारण 80–90) पण शिकण्याचा वेग कमी; हे मतिमंद नसतात|intelligence near average (about 80–90) but slow to learn; not intellectually disabled']);
  rel('incl', 'def', 'वैयक्तिक शिक्षण कार्यक्रम (IEP)|Individualised education programme', ['विशेष गरजेच्या मुलासाठी स्वतंत्रपणे आखलेली शिक्षण योजना|a learning plan made for one child with special needs']);
  rel('incl', 'def', 'समावेशक शिक्षण|Inclusive education', ['विशेष गरजेची मुले सामान्य मुलांसोबत एकाच वर्गात शिकणे|children with special needs learning in the same class as others']);
  rel('incl', 'policy', 'दिव्यांग व्यक्ती हक्क कायदा (RPWD) 2016|Rights of Persons with Disabilities Act 2016', ['21 प्रकारच्या अपंगत्वांचा समावेश|covers 21 kinds of disability', 'सरकारी नोकऱ्यांत 4% आरक्षण|4% reservation in government jobs', '6 ते 18 वयोगटातील दिव्यांग मुलांना मोफत शिक्षण|free education for disabled children aged 6 to 18']);
  SPLIT.push(['incl', ['मतिमंदत्वाची कारणे|causes of intellectual disability', 'अध्ययन अक्षमता (LD)|learning disability'], ['गुणसूत्रातील दोष (डाऊन सिंड्रोम)|chromosome defect (Down syndrome)', 'कंठग्रंथीच्या स्रावाची (हार्मोन्स) कमतरता|lack of thyroid hormone', 'जन्मावेळी मेंदूला ऑक्सिजन कमी पडणे|too little oxygen to the brain at birth', 'गर्भावस्थेत आईला संसर्ग|infection in the mother during pregnancy'], ['डिस्लेक्सिया (वाचन)|dyslexia (reading)', 'डिसग्राफिया (लेखन)|dysgraphia (writing)', 'डिस्कॅल्क्युलिया (गणित)|dyscalculia (maths)']]);
  TF.push(['incl', 'समावेशक शिक्षणाबाबत|about inclusive education',
    ['विद्यार्थी वैयक्तिकरित्या अध्ययन करतात|learners learn at their own level', 'विशेष उपकरणे व साधने उपलब्ध असतात|special aids and tools are available', 'गरजेनुसार अभ्यासक्रमात बदल होतो|the curriculum is adapted to needs', 'प्रशिक्षित शिक्षक उपलब्ध असतात|trained teachers are available'],
    ['यामध्ये प्रशिक्षित शिक्षक उपलब्ध नसतात|there are no trained teachers', 'विशेष गरजेच्या मुलांना वेगळ्या शाळेतच शिकवले जाते|children with special needs are taught only in separate schools', 'मंदगती अध्ययनार्थी हे मंदबुद्धी विद्यार्थी असतात|slow learners are intellectually disabled']]);
  TF.push(['incl', 'अध्ययन अक्षमतेबाबत|about learning disability',
    ['अध्ययन अक्षम मुलांची बुद्धिमत्ता सामान्य असू शकते|children with learning disability can have normal intelligence', 'अशी मुले नेमून दिलेले काम पूर्ण करण्याकडे लक्ष देत नाहीत|such children often leave the given work unfinished', 'वाचन, लेखन किंवा गणित यांपैकी विशिष्ट क्षेत्रात अडचण असते|the difficulty is in a particular area: reading, writing or maths'],
    ['अध्ययन अक्षमता म्हणजेच मतिमंदत्व|learning disability is the same as intellectual disability', 'दृष्टिदोषामुळे येणारी अडचण अध्ययन अक्षमता मानली जाते|a difficulty caused by poor eyesight counts as learning disability', 'अध्ययन अक्षम मुलांची अवधानकक्षा नेहमी सामान्य असते|children with learning disability always have a normal attention span']]);
  EX.push(['incl', R => {
    const x = R.pick([['दृष्टिदोष|Visual impairment', 'फळ्यावरचे दिसत नाही म्हणून डोळे बारीक करून पाहतो, पुस्तक अगदी डोळ्याजवळ धरतो|squints at the board and holds the book very close'], ['श्रवणदोष|Hearing impairment', 'मागून हाक मारली तर प्रतिसाद देत नाही, बोलताना ओठांकडे पाहतो|does not answer when called from behind, watches lips while others talk'], ['डिस्लेक्सिया|Dyslexia', 'बुद्धिमान आहे पण वाचताना अक्षरे उलटी-सुलटी करतो (ब/ड)|is bright but mixes up letters when reading (b/d)'], ['डिस्कॅल्क्युलिया|Dyscalculia', 'इतर विषयांत चांगला पण अंक व गणितात सतत गोंधळतो|good at other subjects but always confused by numbers']]);
    const [m, e] = x[1].split('|');
    return { q: `एक विद्यार्थी ${m}. शिक्षकांनी कोणत्या विशेष गरजेचा विचार करावा?|A pupil ${e}. Which special need should the teacher think of?`, a: x[0], w: ['दृष्टिदोष|Visual impairment', 'श्रवणदोष|Hearing impairment', 'डिस्लेक्सिया|Dyslexia', 'डिस्कॅल्क्युलिया|Dyscalculia', 'डिसग्राफिया|Dysgraphia'] };
  }]);
  PYQ.push(['incl', 'TET 2021 · प्र. 88', 'मंदगतीने अध्ययन करणाऱ्या विद्यार्थ्यांबाबत खालीलपैकी कोणती बाब अयोग्य आहे?', ['या विद्यार्थ्यांची बुद्धिमत्ता सामान्य असते.', 'हे मंदबुद्धी विद्यार्थी असतात.', 'सर्वसामान्यांच्या तुलनेने अभ्यासात मागे पडतात.', 'या विद्यार्थ्यांसाठी नैदानिक चाचणी आवश्यक असते.'], 1],
    ['incl', 'TET 2017 · प्र. 63', 'खाली दिलेल्या साधन व उपकरणांपैकी कोणती उपकरणे अंधांसाठी उपयुक्त आहेत?\n(अ) पांढरी काठी\n(ब) ब्रेल पुस्तके\n(क) हस्ताक्षर मार्गदर्शिका\n(ड) अबॅकस', ['अ, ब आणि क फक्त', 'अ, क आणि ड फक्त', 'ब, क आणि ड फक्त', 'अ, ब, क, ड सर्व'], 3],
    ['incl', 'TET 2017 · प्र. 64', 'सर्व समावेशक शिक्षणात पुढीलपैकी कोणती बाब लागू पडत नाही?', ['विद्यार्थी वैयक्तिकरित्या अध्ययन करतात', 'यात विशेष उपकरणे, साधने उपलब्ध असतात', 'यामध्ये प्रशिक्षित शिक्षक उपलब्ध नसतात', 'यामध्ये अभ्यासक्रमात बदल होतो'], 2],
    ['incl', 'TET 2013 · प्र. 88', 'खालीलपैकी कोणती मुले विशेष शिक्षणाची गरज असणारी नाहीत ते सांगा :', ['बौद्धिकदृष्ट्या मागासलेली', 'उच्च दर्जाची बुद्धिमत्ता असलेली', 'अध्ययन अक्षमता असलेली', 'अध्ययन क्षमता असलेली'], 3]);



  /* ── PYQ 2025 (23 नोव्हें 2025, संच A, अंतिम उत्तरसूची) — मराठी + English (पेपरमध्येच दोन्ही भाषा) ── */
  const PQ = (les, n, mr, mo, k, en, eo) => PYQ.push([les, `TET 2025 · प्र. ${n}`, mr, mo, k, en ? { q: en, o: eo } : null]);
  PQ('school', 61, 'खालीलपैकी कोणत्या आंतरक्रियांचा समावेश सांस्कृतिक आंतरक्रियांमध्ये होत नाही ?', ['भारताचे नागरिक म्हणून राष्ट्रीय सण साजरे करतो.', 'नाताळ, ईद अशा विविध धर्माच्या सणांमध्ये उत्साहाने भाग घेतो.', 'समाजात घडणाऱ्या घटनांचे विश्लेषण वैज्ञानिक दृष्टिकोनातून करतो.', 'आषाढी एकादशीला पंढरपूरला पायी चालत जातो.'], 2, 'Which of the following interactions are not included in cultural interaction ?', ['Celebrates national festivals being Indian citizen', 'Participate enthusiastically in festivals of different religions like X-mas, Id', 'Analyses social phenomenon with scientific attitude', 'Goes walking to Pandharpur on Ashadi Ekadashi']);
  PQ('motiv', 62, 'ताणतणावाच्या व्यवस्थापनासाठी आवश्यक वर्तनबदलामध्ये खालीलपैकी कोणते विधान अनुकूल नाही ?', ['समतोल आहार घेणे', 'कामाचा प्राधान्यक्रम ठरविणे', 'नकारात्मक दृष्टिकोन ठेवणे', 'कामाचे व वेळेचे नियोजन करणे'], 2, 'Which of the following statements is not suitable about necessary behavioural change for stress management ?', ['To take balance diet', 'To decide priorities of work', 'To keep negative attitude', 'To do planning of work and time']);
  PQ('cog', 63, 'समस्येचे विश्लेषण करून ती सोडविण्याची योजना तयार करणे म्हणजे ............ होय.', ['अवबोध', 'विचारप्रक्रिया', 'कल्पना', 'प्रतिमा'], 1, 'Analysis of problem and preparing plan to solve it means ................ .', ['Perception', 'Thinking', 'Imagination', 'Imagery']);
  PQ('motiv', 64, 'स्वत:मधील उणीवा झाकण्यासाठी अमित सिनेमातील हिरो हिरोईनचे स्वत:बरोबर काढलेले फोटो सर्वांना दाखवतो व ते मला नेहमी फोन करून त्यांच्या घरी बोलवितात असे सांगतो. हे कोणत्या संरक्षण यंत्रणेचे उदाहरण आहे ?', ['समर्थन', 'तादात्म्य', 'परागमन', 'प्रतिपूरण'], 1, 'To hide self limitations, Amit shows his photos with Hero heroins to everyone and tells everyone that they invite him to their house. This is an example of ................ .', ['Rationalization', 'Identification', 'Regression', 'Compensation']);
  PQ('ped', 65, 'आसुबेल यांनी आशय, अध्यापक, विद्यार्थी, अभ्यासक्रम यासंबंधी विचार करून मांडलेल्या सिद्धांतांमध्ये खालीलपैकी कोणत्या पायरीचा समावेश होत नाही ?', ['विद्यार्थ्यांची मानसिक पूर्वतयारी', 'अध्ययन उद्दिष्टे', 'माहितीचे सादरीकरण', 'नवीन संकल्पनांचे अध्ययन'], 0, 'Which of the following step is not included in Asubel theory which is developed after thinking content, student, teacher and curriculum ?', ['Mental readiness of student', 'Learning objectives', 'Information presentation', 'Learning new concepts']);
  PQ('devth', 66, 'लहान-मोठा, आखूड-लांब, जवळ-दूर, काल-आज इ. संबोध स्पष्ट होऊन वस्तु प्रत्यक्ष पाहून वर्गीकरण करणे, क्रम लावणे, मांडणी करणे, चित्र काढणे, रचना करणे इ. बाबी जीन पियाजे यांनी मांडलेल्या खालीलपैकी कोणत्या विकासामध्ये घडून येते ?', ['औपचारिक क्रियात्मक अवस्था', 'क्रियापूर्व अवस्था', 'मूर्त क्रियाकाल अवस्था', 'संवेदीकरण अवस्था'], 2, 'According to Jean Piaget, in which of the following development, things like small, big, short, long, near, far, time, today etc. become clear and categorising things sequencing by seeing concrete objects ?', ['Formal operational stage', 'Preoperational stage', 'Concrete operational stage', 'Sensorimotor stage']);
  PQ('ped', 67, 'एका वर्तुळाची त्रिज्या 7 सेंमी आहे. तर त्या वर्तुळाचे क्षेत्रफळ किती ? हा प्रश्न कोणत्या उद्दिष्टांशी निगडित आहे ?', ['आकलन', 'उपयोजन', 'ज्ञान', 'कौशल्य'], 1, 'If the radius of a circle is 7 cm, what is the area of that circle ? Which objective is related to question ?', ['Understanding', 'Application', 'Knowledge', 'Skill']);
  PQ('cog', 68, 'डोळ्यांनी ग्रहण केलेल्या दृक संवेदनाचे ग्रहण करून त्यावर प्रक्रिया करणे, प्रतिमांचा अर्थ लावण्याचे काम मेंदूतील कोणत्या भागातील केंद्रामार्फत केले जाते ?', ['पार्श्वमस्तिष्क भाग', 'शंखाकृती भाग', 'ललाटीय भाग', 'पार्श्वललाटीय भाग'], 0, 'Which part of the brain is responsible for receiving and processing the visual sensations received by the eyes and interpretation of images ?', ['Occipital lobes', 'Temporal lobes', 'Frontal lobes', 'Parietal lobes']);
  PQ('learn', 69, 'शिक्षकाने विद्यार्थ्यांना नवीन ज्ञान देण्यापूर्वी त्यांचे पूर्वज्ञान पक्के केलेले असले पाहिजे असे मत ................ यांनी मांडले.', ['वॅटसन', 'जीन पियाजे', 'ब्रुनर', 'कोहलर'], 2, 'Before imparting new knowledge to the students, the teacher should have established their prior knowledge. This is opinion of ................ .', ['Watson', 'Jean Piaget', 'Bruner', 'Kohler']);
  PQ('learn', 70, 'क्रमन्वित अध्ययन पद्धतीमध्ये एकेक विधान किंवा प्रश्न व त्याचे उत्तर याला तांत्रिक परिभाषेत चौकट म्हणतात. नवा भाग शिकवण्यासाठी विषय प्रतिपादनाची तयारी म्हणजे ................ चौकटी होय.', ['पूर्वज्ञान', 'ज्ञान संपादन', 'उजळणी', 'चाचणी'], 1, 'In programme learning method each statement or question and its answer is called a frame in technical terms. Preparation of topic statement for teaching a new unit is ................ frame.', ['Previous knowledge', 'Knowledge acquisition', 'Revision', 'Test']);
  PQ('cog', 71, 'संवेदनाला अर्थ लावला की त्याचे रूपांतर खालीलपैकी कोणत्या घटकात होते ?', ['अवबोध', 'संबोध', 'प्रतिमा', 'कल्पना'], 0, 'After interpreted sensation it is converted into which element ?', ['Perception', 'Concept', 'Imagery', 'Imagination']);
  PQ('intel', 72, 'डॅनिअल गोलमन यांनी भावनिक बुद्धिमत्तेचे प्रमुख दोन घटक मांडले आहेत. त्यातील व्यक्तिगत क्षमता या घटकामध्ये खालीलपैकी कोणत्या घटकाचा समावेश नाही ?', ['अभिप्रेरणा', 'तदनुभूती', 'आत्मपरिचय', 'आत्मनियंत्रण'], 1, 'Daniel Goleman proposed two main components of emotional intelligence. Which of the following components does not include in personal competence ?', ['Motivation', 'Empathy', 'Self-awareness', 'Self-regulation']);
  PQ('ped', 73, 'परिकल्पना निर्मिती, समस्येची उकल होण्यासाठी ................ या प्रतिमानांचा वापर केला जातो.', ['पृच्छा प्रशिक्षण प्रतिमान', 'बोधात्मक विकास प्रतिमान', 'स्मरणशक्ती प्रतिमान', 'संकल्पनात्मक प्रणाली प्रतिमान'], 0, '................ is used for hypothesis generation, problem solving.', ['Inquiry training model', 'Cognitive development model', 'Memory training model', 'Concept attainment model']);
  PQ('motiv', 74, '\'मानवी भावना ह्या सहजप्रवृत्तीमधून निर्माण होतात\' असे मत कोणत्या मानसशास्त्रज्ञाने व्यक्त केले आहे ?', ['मॅकडुगल', 'जेम्स व लँग', 'ड्रिव्हर व ब्राऊन', 'ब्रुनर'], 0, 'Which psychologist has expressed the view that human emotions arise from instincts ?', ['McDougall', 'James and Lange', 'Driver and Brown', 'Bruner']);
  PQ('eval', 75, 'एकच कसोटी एकाच परीक्षकाने वेगवेगळ्या वेळी तपासली तरी गुणांमध्ये फरक पडत नाही. किंवा एकच कसोटी अनेक परीक्षकाने तपासूनही गुणांत फरक पडत नाही. या विधानातून कसोटीचा कोणता निकष साध्य होतो ?', ['विश्वसनीयता', 'वस्तुनिष्ठता', 'उपयुक्तता', 'सप्रमाणता'], 1, 'The same test if tested by the same examiner at different times does not make a difference in the score or the same test if tested by several examiners does not make difference in the score. Which criterion of the test is met through this statement ?', ['Reliability', 'Objectivity', 'Usability', 'Validity']);
  PQ('learn', 76, 'सायकल चालविण्याचे कौशल्य हे मोटारसायकल चालविण्यासाठी उपयोगी पडत असेल तर त्यास अध्ययनाचे ................ म्हणता येईल ?', ['धन संक्रमण', 'ऋण संक्रमण', 'तटस्थ संक्रमण', 'शून्य संक्रमण'], 0, 'If the skill of riding a bicycle is useful for riding motorcycle, it can be called ................ of learning.', ['Positive transfer', 'Negative transfer', 'Neutral transfer', 'Zero transfer']);
  PQ('motiv', 77, 'शारीरिक प्रतिक्रियांचे व्यवस्थापन करण्यासाठी खालीलपैकी कोणत्या तंत्राचा वापर केला जात नाही ?', ['जैव प्रतिभरण', 'शिथिलीकरण प्रशिक्षण', 'व्यसनांच्या आहारी जाणे', 'व्यायाम'], 2, 'Which of the following techniques is not used to manage physiological reactions ?', ['Bio-replacement', 'Relaxation - training', 'Addictions', 'Exercises']);
  PQ('cog', 78, 'प्रत्येक व्यक्ती मेंदूच्या दोन अर्धगोलांपैकी कोणत्या तरी एका अर्धगोलाचा जास्त वेळा वापर करतो. ज्या व्यक्तींमध्ये मेंदूचा उजवा भाग अधिक कार्यप्रवण असतो. ती व्यक्ती खालीलपैकी कोणती गोष्ट अधिक सुलभपणे करते ?', ['तार्किक पद्धतीने विचार करणे', 'अनुमान काढणे', 'भावनात्मक कार्य करणे', 'घटनेची कारणमीमांसा शोधणे'], 2, 'Each person uses one of the two hemispheres of brain more often, individuals with a more active right hemisphere of the brain do which of the following activities more easily ?', ['Thinking logically', 'Drawing inference', 'Doing emotional work', 'Finding the cause of the incident']);
  PQ('learn', 79, 'कार्ल रॉजर्स या मानसशास्त्रज्ञाने विद्यार्थ्यांचे अध्ययन चांगले होण्यासाठी खालीलपैकी कोणत्या गोष्टींकडे लक्ष देणे आवश्यक आहे असे अनुभवजन्य अध्ययनविषयक उपपत्तीमध्ये मांडले आहे ?', ['अध्ययनार्थीच्या मनात अध्ययनसंबंधीची भीती वाटली पाहिजे.', 'अध्ययन स्रोत विद्यार्थ्यांच्या दृष्टीने प्रतिकूल असावे.', 'स्व-मूल्यमापन हीच मूल्यमापनाची प्रमुख पद्धत असली पाहिजे.', 'अध्ययनार्थीने विषयाचे महत्त्व लक्षात घेण्याची गरज नाही.'], 2, 'Carl Rogers, a psychologist, proposed in his experiential learning theory that effective student learning requires attention to which of the following ?', ['Students should feel fear related to learning', 'The learning source should be unfavourable to the student', 'Self-evaluation should be the main method of evaluation', 'The student need not consider the importance of the content']);
  PQ('intel', 80, 'गिलफोर्ड यांनी बहुआयामी बुद्धिमत्ता ही उपपत्ती मांडताना त्याची तीन घटकांत मांडणी केली. त्यापैकी \'क्रिया\' या घटकांत खालीलपैकी कोणत्या गोष्टीचा समावेश होत नाही ?', ['बोध – एखाद्या गोष्टीची जाणीव होणे', 'स्मरण – बोध झालेल्यांची धारणा होणे', 'सांकेतिक – संकेतचिन्हांचा बोध होतो', 'मूल्यमापन – निवडलेल्या पर्यायांची परिणामकारकता तपासणे'], 2, 'Guilford, while presenting multiple intelligences theory, divide it into three components, which of the following is not included in the \'process\' component ?', ['Cognition – To become aware of something', 'Memory – Retention of perceived', 'Symbolic – Understanding symbols', 'Evaluation – To check the effectiveness of the selected options']);
  PQ('ped', 81, 'प्राथमिक इयत्तेमध्ये कोणत्या अध्यापनसूत्रात \'आधी वस्तू व नंतर वर्णन\' हा क्रम योग्य ठरतो ?', ['ज्ञाताकडून अज्ञाताकडे', 'सोप्याकडून अवघडाकडे', 'मूर्ताकडून अमूर्ताकडे', 'विशेषाकडून सामान्याकडे'], 2, 'In which maxim of teaching \'objects first then description\' is appropriate at primary stage ?', ['From known to unknown', 'From simple to complex', 'From concrete to abstract', 'From specific to general']);
  PQ('ped', 82, 'अब्राहम कप्लान यांच्या मते व्यवहार आणि तथ्ये यांच्या तुलनेत सांकेतिक रचना म्हणजे ................ होय.', ['उपपत्ती', 'नियम', 'अंदाज', 'तत्त्व'], 0, 'According to Abraham Kaplan, symbolic structure compaired to practical knowledge and facts is ................ .', ['Theory', 'Law', 'Guess', 'Principle']);
  PQ('incl', 83, 'खालीलपैकी कोणते मतिमंदत्व शरीरातील हार्मोन्सच्या अनियमित स्रावामुळे येते ?', ['गॅलॅक्टोसिमिया', 'मंगोलिझम', 'मायक्रोसिफॅली', 'हैड्रोसिफलस'], 0, 'Which of the following mental retardation is caused by irregular secretion of hormones in the body ?', ['Galactosemia', 'Mongolism', 'Microcephaly', 'Hydrocephalus']);
  PQ('learn', 84, 'दोन परिस्थितीमध्ये जर समान घटक असतील तर अध्ययन संक्रमण होते असे मत ................ या मानसशास्त्रज्ञाने मांडले.', ['बॅग्ले', 'थॉर्नडाईक', 'स्किनर', 'जड्ड'], 1, '................ psychologist believed that transfer of learning occurs if there are common elements in two situations.', ['Bagley', 'Thorndike', 'Skinner', 'Judd']);
  PQ('cog', 85, 'कोणतीही गोष्ट जाणून घेण्यासाठी मनाने केलेली धडपड म्हणजे ................ होय.', ['अवधान', 'स्मरण', 'धारणा', 'संवेदना'], 0, 'The struggle of the mind to know anything is ................ .', ['Attention', 'Memory', 'Retention', 'Sensation']);
  PQ('eval', 86, 'ब्लूमच्या वर्गीकरण (टॅक्सोनॉमी) शास्त्राच्या मते, मूल्यमापनाच्या त्रिकोणाच्या शिरोबिंदूला ................ हा घटक आहे.', ['अध्ययन अनुभव', 'प्रत्याभरण', 'उद्दिष्टे', 'मूल्यमापन'], 2, 'According to Bloom\'s Taxonomy, the element at apex of the triangle of evaluation is ................ .', ['Learning experience', 'Feedback', 'Objectives', 'Evaluation']);
  PQ('cog', 87, 'स्मरणशक्तीच्या घटकांचा योग्य क्रम कोणता ?', ['ग्रहण – वहन – धारणा – प्रत्यावहन', 'ग्रहण – धारणा – प्रत्यावहन – प्रत्यभिज्ञान', 'वहन – धारणा – प्रत्यावहन – प्रत्यभिज्ञान', 'ग्रहण – स्मरण – प्रत्यावहन – प्रत्यभिज्ञान'], 1, 'What is the correct order of components of memory ?', ['Acquisition – Conduction – Retention – Recall', 'Acquisition – Retention – Recall – Recognition', 'Conduction – Retention – Recall – Recognition', 'Acquisition – Memory – Recall – Recognition']);
  PQ('motiv', 88, 'खालीलपैकी कोणते उदाहरण हे \'पलायन\' या सहजप्रवृत्तीच्या उदात्तीकरणाचे उदाहरण आहे ?', ['विद्यार्थ्यांना कराटे खेळण्याचे शिक्षण देणे', 'खेळांमधील संघ तयार करणे', 'वाघ दिसताच पळून जाणे', 'आपल्यापेक्षा श्रेष्ठ व्यक्तीच्या बरोबर राहणे'], 0, 'Which of the following is an example of sublimation of the \'escape\' instinct ?', ['To teach students how to play karate', 'Forming teams in sports', 'Running away at the sight of a tiger', 'Living with superiors']);
  PQ('constr', 89, 'मेरिल यांनी मांडलेल्या ज्ञानरचनावादाचे खालीलपैकी कोणते गृहीतक अयोग्य आहे ?', ['अनुभवातून ज्ञानरचना होते', 'अध्ययनातून लावलेल्या अर्थाबाबत चर्चाघडून दृष्टिकोनाची देवाणघेवाण होते. मात्र स्वत:ची आंतरिक भूमिका स्थिर राहते', 'अनुभवांना अर्थ देण्याच्या सक्रिय प्रक्रियेतून संकल्पना/संबोध यांची निर्मिती होते', 'अध्ययनात बाह्यजगताचे वैयक्तिक पातळीवर अर्थनिर्वचन केले जाते'], 1, 'Which of the following assumptions is incorrect for constructivism proposed by Merrill ?', ['Knowledge is created through experience', 'A discussion about the meaning of the learning leads to an exchange of perspectives, but one\'s own internal stance remains constant', 'Concepts are formed through the active processes of giving meaning to experiences', 'In learning, the external world is interpreted at the individual level']);
  PQ('ped', 90, 'खालीलपैकी कोणत्या विधानामध्ये अध्यापन पद्धती व अध्यापन कार्यनीती यांतील फरक दिसून येत नाही.', ['कार्यनीती ही संकल्पना मिलिटरीमधून आलेली आहे तर पद्धती ही संकल्पना अध्यापनशास्त्रातून आलेली आहे.', 'कार्यनीती अध्यापनाला शास्त्र मानते तर पद्धती अध्यापनाला कला मानते.', 'अपेक्षित वर्तनबदल व अध्ययन परिस्थिती यांचा संबंध कार्यनीतीशी येतो तर आशय व सादरीकरण यांचा संबंध अध्यापन पद्धतीशी येतो.', 'कार्यनीती ही स्थूल उपायांचा अंगीकार करते तर पद्धती ही सूक्ष्म उपागमांचा स्वीकार करते.'], 3, 'Which of the following statements does not show the difference between teaching methods and teaching strategies ?', ['The concept of strategies comes from military while the concept of methods comes from pedagogy', 'Strategy considers teaching as a science while methodology considers teaching as an art', 'Expected behavior and learning conditions relate to strategy while content and presentation relate to teaching method', 'Strategy adopts macro measures while methodology adopts micro-approaches']);

  /* ── PYQ 2024 (10 नोव्हें 2024, संच D, अंतिम उत्तरसूची; रद्द प्र. 69 व दोन उत्तरे असलेले 78 वगळले) ── */
  const P4 = (les, n, mr, mo, k) => PYQ.push([les, `TET 2024 · प्र. ${n}`, mr, mo, k]);
  P4('eval', 61, 'उद्दिष्टांच्या श्रेणीबद्ध वर्गीकरणामध्ये क्रियात्मक क्षेत्रातील स्तर निश्चित करण्याचा प्रयत्न ................ यांनी केला.', ['डॉ. ब्लुम', 'वा. ना. दांडेकर', 'डॉ. दवे', 'स्किनर'], 2);
  P4('ped', 62, 'अध्यापनासंबंधी असलेल्या विविध तत्वांमधील क्रियाशिलता या तत्वावर आधारित खालीलपैकी कोणती अध्यापन पद्धती नाही ?', ['प्रोजेक्ट पद्धती', 'डाल्टन पद्धती', 'बालोद्यान पद्धती', 'बुद्धिमंथन पद्धती'], 3);
  P4('learn', 63, 'श्रेणीबद्ध अध्ययन उपपत्तीचा जनक ................ यांना मानले जाते.', ['वॅटसन', 'लेवीन', 'टॉलमन', 'गॅग्ने'], 3);
  P4('intel', 64, 'व्यक्तिमत्त्व या संज्ञेचा अर्थ वेगवेगळ्या मानसशास्त्रज्ञांनी आपआपल्या दृष्टिकोनातून मांडला आहे, "व्यक्तिमत्त्व म्हणजे सामाजिक प्रसंगात घडणाऱ्या व्यक्तीच्या वर्तनाची गोळाबेरीज." ही व्याख्या खालीलपैकी कोणत्या मानसशास्त्रज्ञाने केली आहे ?', ['नॉर्मन एल. मन', 'ए. ई. टॅक्सलर', 'ऑलपोर्ट जी. डब्ल्यू.', 'जी. ए. किंबल'], 1);
  P4('incl', 65, '1969 मध्ये अमेरिकेतील अपंग शिक्षण विभागाच्या राष्ट्रीय सल्लागार समितीने अध्ययन अकार्यक्षमता संदर्भात व्याख्या तयार केली. त्यानुसार पुढीलपैकी कोणती त्रुटी अध्ययन अकार्यक्षम मुलांमध्ये आढळत नाही ?', ['या मुलांमध्ये मूलभूत मानसिक प्रक्रियेमध्ये काही त्रुटी असतात', 'या त्रुटी शारीरिक विकाराने निर्माण झालेल्या असतात', 'या त्रुटी गणित कौशल्यामध्ये दिसून येतात', 'दृष्टिदोष, कर्णदोष, मानसिक असंतुलन असणाऱ्या मुलांचा यात समावेश होत नाही'], 1);
  P4('learn', 66, 'अभिजात अभिसंधान उपपत्तीचा पुरस्कर्ता ................ हा आहे.', ['स्पिअरमन', 'थॉर्नडाईक', 'पाव्हलॉव', 'स्किनर'], 2);
  P4('ped', 67, 'अध्ययन या मूलभूत क्रियेला शिक्षणप्रक्रियेत महत्त्वाचे स्थान आहे. याला अनुसरून खालीलपैकी कोणते विधान अयोग्य आहे ?', ['अध्यापन हे खरे शिक्षण', 'अध्ययन हे खरे शिक्षण', 'अध्यापन ही सापेक्ष प्रक्रिया', 'अध्ययन क्रिया काही अंशी स्वयंप्रवृत्त'], 0);
  P4('learn', 68, 'अध्ययन हे सक्तीने कधीच होत नसते, अध्ययनासाठी सज्जते-बरोबर अभिरुची, गरज आणि अभिवृत्ती या शक्तींचीही मदत असणे जरूरीचे असते असे मत ................ या मानसशास्त्रज्ञाने मांडले.', ['स्पिअरमन', 'थॉर्नडाईक', 'जेम्स रॉस', 'जीन पियाजे'], 1);
  P4('ped', 70, '5वी च्या विद्यार्थ्यांना त्रिकोणाच्या तीन कोनांची बेरीज 180° असते हे शिकविण्यासाठी फळ्यावर विविध त्रिकोण काढून प्रत्येक त्रिकोणाचा कोन मोजून कोनांची बेरीज करणे व निष्कर्षाप्रत पोहचणे यासाठी खालीलपैकी कोणते अध्यापनसूत्र उपयोगी ठरते ?', ['मूर्ताकडून अमूर्ताकडे', 'अवघडाकडून सोप्याकडे', 'सामान्याकडून विशेषाकडे', 'विशेषाकडून सामान्याकडे'], 3);
  P4('motiv', 71, '\'ऑफिसमध्ये अमोलवर बॉस खूप रागावला, त्याचा अपमान केला, अमोलला बॉसचा खूप राग आला. त्याने घरी आल्यावर बायको व मुलांवर राग काढला\' हे उदाहरण ................ या संरक्षण यंत्रणेचे आहे.', ['विस्थापन', 'तादात्म्य', 'प्रतिपूरण', 'परागमन'], 0);
  P4('dev', 72, 'बालकाच्या वाढी संदर्भात पुढीलपैकी कोणते विधान अयोग्य आहे ?', ['वाढ ही शारीरिक बाबींशी संबंधित आहे', 'वाढ ही गुणात्मक बाब आहे', 'वाढ ही विशिष्ट वयानंतर थांबते', 'वाढीमध्ये समतोलपणाची अपेक्षा गृहीत धरली जात नाही'], 1);
  P4('intel', 73, 'हावर्ड गार्डनर यांच्या मते प्रत्येक व्यक्तीमध्ये आठ प्रकारच्या बौद्धिक क्षमतांचा संच कार्यरत असतो. प्रत्येकामध्ये या क्षमतांचे प्रमाण सारखेच नसते. खालीलपैकी कोणत्या बौद्धिक क्षमता संचाच्या साहाय्याने व्यक्ती दैनंदिन जीवनात अत्यंत आत्मविश्वासाने कोणत्याही परिस्थितीला तोंड देऊन आनंदाने, समाधानाने व यशस्वीपणे जीवन व्यतीत करतात.', ['व्यक्ती अंतर्गत बुद्धिमत्ता', 'शाब्दिक बुद्धिमत्ता', 'तार्किक-गणितीय बुद्धिमत्ता', 'आंतरव्यक्ती बुद्धिमत्ता'], 0);
  P4('eval', 74, 'हृदयाची आंतररचना व कार्य दाखवणारी आकृती पाहून विविध भागांची योग्य नावे देणे, विविध भागांची कार्ये सांगणे, प्रसंगी आकृतीतील चूक शोधणे, विद्यार्थ्यांना निरीक्षण करून काही अनुमान काढता येणे हे खालीलपैकी कोणत्या प्रश्नप्रकाराचे उद्दिष्ट आहे ?', ['पूर्तीप्रश्न', 'अर्थाविष्कार करणारे प्रश्न', 'निबंधवजा प्रश्न', 'वस्तुनिष्ठ प्रश्न'], 1);
  P4('devth', 75, 'पियाजेच्या मते कौमार्यावस्था म्हणजे बालकाचा प्रौढ समाजामध्ये समावेश होणे होय. खाली दिलेल्या विधानांमध्ये कोणते विधान कौमार्यावस्थेचे वैशिष्ट्य नाही ?', ['कौमार्यावस्था हा संक्रमणाचा कालखंड आहे', 'कौमार्यावस्था हा बदलाचा कालखंड आहे', 'कौमार्यावस्था हा वास्तवतेचा कालखंड आहे', 'कौमार्यावस्था हे समस्या वय आहे'], 2);
  P4('motiv', 76, 'मानवी वर्तनाची कारणमीमांसा सहजप्रवृत्तीद्वारे देण्याचा प्रयत्न मॅक्डुगल या मानसशास्त्रज्ञाने केला त्या अनुषंगाने प्रत्येक वेळी संघर्ष करून परिस्थितीवर मात करता येईलच असे नाही अशावेळी ................ ही प्रवृत्ती उपयोगी पडते.', ['हास्य', 'प्रार्थना', 'परगौरव', 'निर्मिती'], 1);
  P4('learn', 77, 'कोणतीही कृती सफाईदार व कमी वेळात करता येणे म्हणजे कौशल्य, खाली दिलेल्या घटकांमध्ये कोणता घटक कौशल्याचा मूलभूत घटक नाही ?', ['वेग', 'ऊर्जा', 'प्रेरणा', 'गुणवत्ता'], 2);
  P4('intel', 79, 'व्यक्तिमत्त्वाचे उपागम मांडताना गॅलनने मांडलेल्या कोणत्या प्रकारामधील व्यक्ती उत्साही व समतोल वृत्तीच्या असतात ?', ['कॉलेरिक', 'मॅलॅंकोलिक', 'फ्लेग्मॅटिक', 'सॅंग्विन'], 3);
  P4('cog', 80, 'पाणी असलेल्या काचेच्या भांड्यात ठेवलेली लाकडी काठी वाकडी आहे असे वाटते हे ................ चे उदाहरण आहे.', ['इंद्रियभ्रम', 'चित्तभ्रम', 'मनाचा कल', 'दृष्टिदोष'], 0);
  P4('ped', 81, 'अध्यापन म्हणजे काय ?', ['ज्ञान देणे', 'व्याख्यान देणे', 'अध्ययनाला प्रवृत्त करणे', 'शिक्षणाला उपकारक वातावरण तयार करणे'], 2);
  P4('learn', 82, 'विद्यार्थ्यांना मुळाक्षरे शिकवताना त्या मुळाक्षराने सुरुवात होणारे चित्र दाखवावे, काही कालानंतर ही मुले चित्र न दाखवता ही केवळ मुळाक्षरांच्या उच्चाराने भावार्थ समजू शकतात. शिकण्याच्या या पद्धतीस ................ म्हणतात.', ['अभिसंधान पद्धती', 'क्षेत्रीय अध्ययन पद्धती', 'मर्मदृष्टीमूलक अध्ययन पद्धती', 'ज्ञानात्मक अध्ययन पद्धती'], 0);
  P4('devth', 83, 'स्वायत्त नैतिकता अवस्थेमध्ये पियाजे या संशोधकाच्या मते कुमारावस्थेतील व्यक्तीमध्ये खालीलपैकी कोणते वर्तनबदल दिसत नाही ?', ['अमूर्त विचार करण्यास सुरुवात करतो', 'व्यक्तिनिष्ठपणे विचार करतो', 'स्वतःची भूमिका तयार करतो', 'भूतकाळाचा वर्तमानकाळाशी संबंध जोडतो'], 1);
  P4('intel', 84, 'खाली दिलेल्या मानसशास्त्रज्ञ व बुद्धिमत्तेचे घटक यांच्या जोड्यांचा योग्य क्रम ओळखा.\n\'अ\' गट: (A) स्पिअरमन (B) थॉर्नडाईक (C) थर्स्टन (D) गिलफर्ड\n\'ब\' गट: (i) 120 घटक (ii) द्विघटक (iii) बुद्धीचे तीन प्रकार (iv) अनेक घटक', ['(ii) (iii) (iv) (i)', '(i) (ii) (iii) (iv)', '(iii) (iv) (i) (ii)', '(iv) (i) (ii) (iii)'], 0);
  P4('motiv', 85, '\'सिल्व्हर मॅन\' या मानसशास्त्रज्ञाने भावनेची वैशिष्ट्ये सांगताना भावना या पसरविणाऱ्या असतात असे मत मांडले. या वैशिष्ट्यानुसार खालीलपैकी कोणते विधान अयोग्य आहे ?', ['भावनिक उद्दिपन पूर्ण शारीरिक क्रियेत जाते', 'भावनेमुळे संपूर्ण शरीरात ताण निर्माण होतो', 'प्रत्येक भावनेत उद्दिपनाचा प्रभाव आंतरिक अंगाच्या प्रक्रियेत व बाह्यांगाच्या प्रक्रियेत कमी-अधिक प्रमाणात दिसून येतो', 'वेगवेगळ्या भावनांची विकीर्णता सर्व व्यक्तींमध्ये सारखीच असते'], 3);
  P4('intel', 86, 'वैयक्तिक बुद्धिमत्ता या संकल्पनेचा विकास करून स्वत:शी व इतरांशी जुळवून घेण्याची क्षमता म्हणजे भावनिक बुद्धिमत्ता ही संकल्पना ................ यांनी मांडली.', ['वुंट', 'डॅनिअल गोलमन', 'अल्फ्रेड बीने', 'टर्मन'], 1);
  P4('constr', 87, 'ज्ञानरचनावादी प्रक्रिया ही \'पंच ई (E)\' द्वारे स्पष्ट केली जाते. त्याचा खालीलपैकी योग्य क्रम कोणता ?', ['Explore – Engage – Explain – Elaborate – Evaluate', 'Engage – Explore – Explain – Elaborate – Evaluate', 'Elaborate – Explore – Evaluate – Engage – Explain', 'Explore – Explain – Engage – Elaborate – Evaluate'], 1);
  P4('learn', 88, 'नवीन मानसशास्त्रीय सिद्धांतानुसार क्रमन्वित अध्यापन पद्धती तयार झाली. यासंबंधी खालीलपैकी कोणते विधान अयोग्य आहे ?', ['सुयोग्य चेतकांच्या द्वारे निश्चित दिशेने, विशिष्ट प्रकारचे प्रतिचार क्रमाक्रमाने घडवून आणणे', 'समाधानामुळे प्रतिचारांची पुनरावृत्ती थांबते', 'स्किनर या मानसशास्त्रज्ञाने शिकण्यासंबंधी प्रबलीकरण उपपत्ती मांडली', 'शिकणे म्हणजे वर्तनात अपेक्षित बदल'], 1);
  P4('constr', 89, 'खालीलपैकी कोणते विधान राष्ट्रीय अभ्यासक्रम आराखडा 2005 मध्ये नमूद केलेल्या मार्गदर्शक तत्त्वांपैकी एक आहे ?', ['शिक्षण पाठ्यपुस्तक केंद्रित असावे', 'परीक्षा या तटस्थ पद्धतीने घ्याव्यात', 'ज्ञान शाळेबाहेरील जगाशी जोडावे', 'शिक्षणात घोकमपट्टीवर भर द्यावा'], 2);
  P4('ped', 90, 'उद्गामी विचार प्रतिमान हे ................ यांच्या संशोधनावर आधारलेले आहे.', ['रिचर्ड सचमन', 'हिल्डा टाबा', 'कार्ल रॉजर्स', 'डेव्हिड हंट'], 1);


  /* ═════════════ 1c. धडे 10–13: अभ्यासक्रमातील उरलेले भाग (owner 2026-12-06) ═════════════ */
  // ── धडा 10: ज्ञानरचनावाद व NCF (constr) ──
  cat('cth', r => [`"${r}" — ही संकल्पना / मत कोणाचे?`, `"${r}" — whose idea is this?`], l => [`${l} यांचे ज्ञानरचनावादातील योगदान कोणते?`, `What did ${l} give to constructivism?`], null, ['विचारवंत|Thinker', 'संकल्पना|Idea']);
  [['जीन पियाजे|Jean Piaget', 'वैयक्तिक (बोधात्मक) ज्ञानरचनावाद — मूल स्वतः ज्ञानरचना करते|individual (cognitive) constructivism — the child builds knowledge itself'], ['वायगॉट्स्की|Vygotsky', 'सामाजिक ज्ञानरचनावाद — इतरांसोबतच्या आंतरक्रियेतून ज्ञान|social constructivism — knowledge through interaction with others'], ['मेरिल|Merrill', 'ज्ञानरचनावादाची गृहीतके (अनुभवातून ज्ञानरचना, वैयक्तिक अर्थनिर्वचन)|the assumptions of constructivism (knowledge from experience, personal meaning)'], ['जॉन ड्यूई|John Dewey', 'कृतीतून शिक्षण|learning by doing'], ['प्रा. यशपाल|Prof. Yash Pal', 'NCF 2005 समितीचे अध्यक्ष; "ओझ्याविना शिक्षण" अहवाल (1993)|chaired the NCF 2005 committee; "Learning without Burden" report (1993)']].forEach(([a, b]) => rel('constr', 'cth', a, [b]));
  rel('constr', 'def', 'ज्ञानरचनावाद|Constructivism', ['विद्यार्थी स्वतःच्या अनुभवातून व कृतीतून ज्ञानाची रचना करतो|the learner builds knowledge from own experience and activity']);
  rel('constr', 'def', 'शिक्षकाची सुलभक भूमिका|The teacher as facilitator', ['शिक्षक ज्ञान ओतत नाही; शिकण्यासाठी संधी, साहित्य व मार्गदर्शन देतो|the teacher does not pour in knowledge; gives chances, material and guidance']);
  rel('constr', 'def', 'Engage (5E)|Engage (5E)', ['पूर्वज्ञान जागे करून विषयात रस निर्माण करणे|waking up old knowledge and creating interest']);
  rel('constr', 'def', 'Explore (5E)|Explore (5E)', ['मुले स्वतः कृती, प्रयोग, निरीक्षण करतात|children do, try and observe for themselves']);
  rel('constr', 'def', 'Explain (5E)|Explain (5E)', ['मुले अनुभव मांडतात, शिक्षक संकल्पना स्पष्ट करतात|children tell what they found; the teacher makes the idea clear']);
  rel('constr', 'def', 'Elaborate (5E)|Elaborate (5E)', ['शिकलेले नव्या परिस्थितीत वापरून विस्तार करणे|using what was learnt in a new situation']);
  rel('constr', 'def', 'Evaluate (5E)|Evaluate (5E)', ['आपण काय व किती शिकलो ते तपासणे|checking what and how much was learnt']);
  SEQ.constr = [['ज्ञानरचनावादी 5E प्रक्रियेचा|the constructivist 5E process', ['Engage|Engage', 'Explore|Explore', 'Explain|Explain', 'Elaborate|Elaborate', 'Evaluate|Evaluate']]];
  SPLIT.push(['constr', ['ज्ञानरचनावादी वर्ग|a constructivist class', 'पारंपरिक वर्ग|a traditional class'], ['मुले गटात प्रयोग करून निष्कर्ष काढतात|children experiment in groups and draw conclusions', 'एका प्रश्नाची अनेक उत्तरे स्वीकारली जातात|many answers to one question are accepted', 'शिक्षक प्रश्न विचारून विचाराला चालना देतात|the teacher asks questions that make children think', 'अनेक स्रोतांतून शिकणे (परिसर, लोक, पुस्तके)|learning from many sources (surroundings, people, books)', 'विद्यार्थी स्वतःच्या शब्दांत अर्थ लावतात|learners make meaning in their own words'], ['शिक्षक व्याख्या सांगतात व मुले पाठ करतात|the teacher gives definitions and children learn them by heart', 'पाठ्यपुस्तक हाच एकमेव स्रोत|the textbook is the only source', 'एकच "बरोबर" उत्तर अपेक्षित|only one "right" answer is expected', 'मुले शांत बसून फक्त ऐकतात|children sit quietly and only listen', 'परीक्षेत पाठांतर तपासले जाते|the exam checks memorising']]);
  TF.push(['constr', 'ज्ञानरचनावादाबाबत|about constructivism',
    ['अनुभवातून ज्ञानरचना होते|knowledge is built from experience', 'अनुभवांना अर्थ देण्याच्या सक्रिय प्रक्रियेतून संकल्पना तयार होतात|concepts form through the active process of giving meaning to experience', 'अध्ययनात बाह्यजगाचे वैयक्तिक पातळीवर अर्थनिर्वचन होते|in learning, the outside world is interpreted personally', 'चर्चेतून दृष्टिकोनांची देवाणघेवाण होऊन समज बदलते|discussion exchanges views and changes understanding', 'शिक्षक सुलभकाची भूमिका बजावतो|the teacher acts as a facilitator'],
    ['चर्चेनंतरही स्वतःची आंतरिक भूमिका कधीच बदलत नाही|one\'s inner view never changes even after discussion', 'शिक्षक ज्ञान ओततो व विद्यार्थी ते निष्क्रियपणे स्वीकारतो|the teacher pours in knowledge and the learner just receives it', 'पाठांतर हेच अध्ययनाचे मुख्य साधन आहे|learning by heart is the main way of learning', 'सर्व मुले एकाच प्रकारे ज्ञानरचना करतात|all children build knowledge in the same way']]);
  TF.push(['constr', 'NCF 2005 च्या मार्गदर्शक तत्त्वांबाबत|about the guiding principles of NCF 2005',
    ['ज्ञान शाळेबाहेरील जगाशी जोडावे|connect knowledge to life outside school', 'शिक्षण घोकंपट्टीतून मुक्त करावे|free learning from rote methods', 'अभ्यासक्रम पाठ्यपुस्तकापलीकडे समृद्ध करावा|enrich the curriculum beyond textbooks', 'परीक्षा लवचिक व वर्गजीवनाशी जोडलेली असावी|exams should be flexible and part of classroom life'],
    ['शिक्षण पाठ्यपुस्तक केंद्रित असावे|education should be textbook-centred', 'शिक्षणात घोकंपट्टीवर भर द्यावा|education should stress rote learning', 'परीक्षा फक्त वर्षाच्या शेवटी घ्याव्यात|exams should be held only at the year end']]);

  // ── धडा 11: विषयानुसार अध्यापन (subped) ──
  cat('readm', r => [`"${r}" — ही वाचन शिकवण्याची कोणती पद्धत आहे?`, `"${r}" — which method of teaching reading is this?`], l => [`"${l}" चे वर्णन कोणते?`, `Which describes the "${l}"?`], null, ['वाचन पद्धत|Reading method', 'वर्णन|Description']);
  [['अक्षर पद्धत|Alphabet method', 'आधी मुळाक्षरे, मग शब्द व वाक्ये (संश्लेषणात्मक)|letters first, then words and sentences (synthetic)'], ['ध्वनी (उच्चार) पद्धत|Phonic method', 'अक्षरांच्या उच्चारांवरून शब्द जुळवणे|building words from the sounds of letters'], ['शब्द पद्धत|Word method', 'चित्रासह संपूर्ण शब्द ओळखायला शिकवणे|teaching whole words with pictures'], ['वाक्य पद्धत|Sentence method', 'आधी पूर्ण वाक्य, मग शब्द व अक्षरे (पृथक्करणात्मक)|whole sentence first, then words and letters (analytic)'], ['कथा पद्धत|Story method', 'गोष्ट सांगून त्यातील वाक्ये-शब्द वाचायला शिकवणे|telling a story and reading its sentences and words']].forEach(([a, b]) => rel('subped', 'readm', a, [b]));
  cat('mathm', r => [`"${r}" — गणित अध्यापनाची कोणती पद्धत?`, `"${r}" — which method of teaching maths?`], l => [`"${l}" चे वर्णन कोणते?`, `Which describes the "${l}"?`], null, ['पद्धत|Method', 'वर्णन|Description']);
  [['उद्गामी पद्धत|Inductive method', 'अनेक उदाहरणे सोडवून त्यावरून नियम/सूत्र शोधणे|solving many examples and finding the rule from them'], ['अवगामी पद्धत|Deductive method', 'आधी नियम/सूत्र देऊन मग उदाहरणांत वापरणे|giving the rule first and then using it in examples'], ['विश्लेषण पद्धत|Analytic method', 'अज्ञाताकडून ज्ञाताकडे — उत्तरापासून मागे जाणे|from the unknown to the known — working back from the answer'], ['संश्लेषण पद्धत|Synthetic method', 'ज्ञाताकडून अज्ञाताकडे — माहितीवरून पुढे जाणे|from the known to the unknown — working forward from the data'], ['प्रयोगशाळा पद्धत|Laboratory method', 'साहित्य हाताळून मोजमाप करून स्वतः निष्कर्ष काढणे|handling material, measuring and drawing conclusions']].forEach(([a, b]) => rel('subped', 'mathm', a, [b]));
  cat('evsm', r => [`"${r}" — परिसर अभ्यास शिकवण्याची कोणती पद्धत?`, `"${r}" — which method of teaching EVS?`], l => [`"${l}" चे उदाहरण कोणते?`, `Which is an example of the "${l}"?`], null, ['पद्धत|Method', 'उदाहरण|Example']);
  [['क्षेत्रभेट|Field visit', 'मुलांना बाजार, शेत किंवा टपाल कार्यालय दाखवायला नेणे|taking children to a market, farm or post office'], ['निरीक्षण पद्धत|Observation method', 'आठवडाभर रोज आकाशातील चंद्राचा आकार पाहून नोंदवणे|noting the shape of the moon every night for a week'], ['प्रकल्प पद्धत|Project method', 'शाळेत गटाने परसबाग तयार करणे|making a school garden in groups'], ['कथाकथन|Storytelling', 'शिवरायांच्या गोष्टीतून इतिहास शिकवणे|teaching history through stories of Shivaji'], ['नाट्यीकरण|Dramatisation', 'मुलांनी ग्रामसभेचे नाट्य करून दाखवणे|children act out a gram sabha meeting']].forEach(([a, b]) => rel('subped', 'evsm', a, [b]));
  SEQ.subped = [['भाषिक कौशल्यांचा|the language skills', ['श्रवण|Listening', 'भाषण|Speaking', 'वाचन|Reading', 'लेखन|Writing']]];
  SPLIT.push(['subped', ['प्रकट (मोठ्याने) वाचन|reading aloud', 'मूक वाचन|silent reading'], ['उच्चार, आरोह-अवरोह सुधारतो|improves pronunciation and tone', 'शिक्षकांना चुका लगेच कळतात|the teacher hears mistakes at once', 'कविता सादरीकरणासाठी उपयुक्त|good for reciting poems'], ['वेगाने वाचता येते|allows fast reading', 'आकलनावर भर असतो|stresses understanding', 'इतरांना त्रास होत नाही|does not disturb others', 'संदर्भ ग्रंथ वाचण्यासाठी उपयुक्त|useful for reference reading']]);
  TF.push(['subped', 'प्राथमिक स्तरावरील भाषा अध्यापनाबाबत|about language teaching at the primary level',
    ['भाषिक कौशल्यांचा क्रम श्रवण, भाषण, वाचन, लेखन असा आहे|the order of language skills is listening, speaking, reading, writing', 'मुलांच्या घरच्या भाषेचा आदर करून शिकवावे|respect the child\'s home language while teaching', 'गोष्टी, गाणी, खेळ यांतून भाषा शिकवावी|teach language through stories, songs and games', 'वाक्य पद्धत ही पृथक्करणात्मक पद्धत आहे|the sentence method is an analytic method'],
    ['लेखन कौशल्य श्रवणाआधी शिकवावे|writing should be taught before listening', 'चुकीच्या उच्चारासाठी मुलाला सर्वांसमोर हसावे|laugh at the child in front of all for a wrong sound', 'अक्षर पद्धत ही पृथक्करणात्मक पद्धत आहे|the alphabet method is an analytic method']]);
  TF.push(['subped', 'प्राथमिक स्तरावरील गणित अध्यापनाबाबत|about maths teaching at the primary level',
    ['मणी, काड्या, अबॅकस अशा मूर्त साहित्याने सुरुवात करावी|start with concrete material like beads, sticks and the abacus', 'उद्गामी पद्धतीत उदाहरणांवरून नियम शोधला जातो|in the inductive method the rule is found from examples', 'गणित दैनंदिन व्यवहाराशी जोडावे|connect maths to daily life', 'चुकांवरून मुलांची विचारपद्धत समजते|mistakes show how children think'],
    ['आधी सूत्रे पाठ करून घ्यावीत, मग समजावावे|make children memorise formulas first and explain later', 'उद्गामी पद्धतीत आधी नियम दिला जातो|in the inductive method the rule is given first', 'प्राथमिक स्तरावर मूर्त साहित्याची गरज नसते|concrete material is not needed at the primary level']]);

  // ── धडा 12: शिक्षक, वर्ग व शाळा (school) ──
  cat('inter', r => [`"${r}" — ही कोणत्या प्रकारची आंतरक्रिया आहे?`, `"${r}" — what kind of interaction is this?`], l => [`"${l}" चे उदाहरण कोणते?`, `Which is an example of "${l}"?`], l => [`खालीलपैकी कोणती बाब "${l}" मध्ये मोडत नाही?`, `Which of these is NOT "${l}"?`], ['आंतरक्रिया|Interaction', 'उदाहरण|Example']);
  rel('school', 'inter', 'सांस्कृतिक आंतरक्रिया|Cultural interaction', ['राष्ट्रीय सण साजरे करणे|celebrating national festivals', 'विविध धर्मांच्या सणांत उत्साहाने भाग घेणे|joining festivals of different religions', 'आषाढी एकादशीला पंढरपूरला पायी वारी|walking to Pandharpur on Ashadhi Ekadashi']);
  rel('school', 'inter', 'बौद्धिक (शैक्षणिक) आंतरक्रिया|Intellectual interaction', ['समाजातील घटनांचे वैज्ञानिक दृष्टिकोनातून विश्लेषण करणे|analysing events in society scientifically', 'वर्गात एखाद्या प्रश्नावर वादविवाद करणे|debating a question in class', 'प्रयोगाच्या निष्कर्षांवर चर्चा करणे|discussing the results of an experiment']);
  rel('school', 'inter', 'सामाजिक आंतरक्रिया|Social interaction', ['गटात मिळून प्रकल्प पूर्ण करणे|finishing a project together in a group', 'वर्गाच्या स्वच्छतेची जबाबदारी वाटून घेणे|sharing the duty of keeping the class clean', 'नवीन मुलाला मित्रगटात सामावून घेणे|bringing a new child into the friends\' group']);
  cat('agency', r => [`"${r}" — हे शिक्षणाचे कोणते माध्यम आहे?`, `"${r}" — which kind of education agency is this?`], l => [`"${l}" चे उदाहरण कोणते?`, `Which is an example of "${l}"?`], l => [`खालीलपैकी कोणते "${l}" चे उदाहरण नाही?`, `Which is NOT an example of "${l}"?`], ['शिक्षणाचा प्रकार|Kind of education', 'उदाहरण|Example']);
  rel('school', 'agency', 'औपचारिक शिक्षण|Formal education', ['शाळा|school', 'महाविद्यालय|college', 'विद्यापीठ|university']);
  rel('school', 'agency', 'अनौपचारिक शिक्षण|Informal education', ['कुटुंब (पहिली शाळा)|family (the first school)', 'मित्र (समवयस्क गट)|friends (peer group)', 'प्रसारमाध्यमे|mass media']);
  rel('school', 'agency', 'निरौपचारिक शिक्षण|Non-formal education', ['मुक्त विद्यापीठ|open university', 'प्रौढ शिक्षण वर्ग|adult education classes', 'पत्रद्वारा (दूरस्थ) शिक्षण|distance education']);
  cat('play', r => [`"${r}" — खेळाचा हा सिद्धांत कोणता?`, `"${r}" — which theory of play is this?`], l => [`"${l}" चा अर्थ कोणता?`, `What does the "${l}" say?`], null, ['सिद्धांत|Theory', 'अर्थ|Meaning']);
  [['अतिरिक्त ऊर्जेचा सिद्धांत (शिलर-स्पेन्सर)|Surplus energy theory (Schiller–Spencer)', 'शरीरातील जादा शक्ती बाहेर काढण्यासाठी मूल खेळते|children play to use up extra energy'], ['पूर्वतयारीचा सिद्धांत (ग्रूस)|Preparation theory (Groos)', 'खेळ म्हणजे प्रौढ जीवनाची पूर्वतयारी|play prepares for adult life'], ['पुनरावृत्तीचा सिद्धांत (स्टॅन्ले हॉल)|Recapitulation theory (Stanley Hall)', 'खेळातून मानवजातीचा जुना इतिहास पुन्हा जगला जातो|play re-lives the old history of mankind'], ['मनोरंजन (विश्रांती) सिद्धांत (लाझारस)|Relaxation theory (Lazarus)', 'थकवा घालवण्यासाठी व विश्रांतीसाठी खेळ|play to remove tiredness and relax']].forEach(([a, b]) => rel('school', 'play', a, [b]));
  rel('school', 'def', 'समाजमिती (मोरेनो)|Sociometry (Moreno)', ['वर्गातील मुलांचे परस्पर मैत्रीसंबंध (लोकप्रिय, एकाकी मुले) शोधण्याचे तंत्र|a way to find friendships in a class (popular and isolated children)']);
  rel('school', 'def', 'सामाजिकीकरण|Socialisation', ['समाजाचे नियम, मूल्ये व वर्तन शिकून समाजाचा सदस्य होणे|learning society\'s rules, values and ways and becoming its member']);
  rel('school', 'def', 'प्रभावात्मक शिस्त|Impressionistic discipline', ['शिक्षकाच्या आदर्श वर्तनाचा प्रभाव पडून मुले शिस्त पाळतात|children follow discipline because of the teacher\'s example']);
  rel('school', 'def', 'दमनात्मक शिस्त|Repressive discipline', ['शिक्षा व भीती यांच्या आधारे लादलेली शिस्त|discipline forced through punishment and fear']);
  TF.push(['school', 'उत्तम शिक्षकाबाबत|about a good teacher',
    ['विद्यार्थ्यांचे म्हणणे शांतपणे ऐकून घेतो|listens calmly to what children say', 'केलेल्या अध्यापनाचे त्रयस्थपणे मूल्यमापन करतो|judges own teaching without bias', 'विद्यार्थी व पालकांशी जिव्हाळ्याचे संबंध ठेवतो|keeps warm ties with children and parents', 'विषय कृतीद्वारे हाताळतो|teaches through activities', 'स्वतः सतत शिकत राहतो|keeps learning all the time'],
    ['शिक्षा हाच शिस्तीचा एकमेव मार्ग मानतो|thinks punishment is the only way to discipline', 'फक्त हुशार मुलांकडे लक्ष देतो|attends only to bright children', 'मुलांच्या प्रश्नांना अडथळा मानतो|sees children\'s questions as a nuisance', 'शारीरिक शिक्षा करतो (RTE नुसार बंदी)|gives physical punishment (banned under RTE)']]);
  TF.push(['school', 'मुलांच्या वर्तन समस्या हाताळताना|when handling children\'s behaviour problems',
    ['समस्येचे मूळ कारण शोधावे|find the root cause of the problem', 'पालकांशी संवाद साधावा|talk with the parents', 'मुलाशी व्यक्तिगत, प्रेमाने बोलावे|talk to the child privately and kindly', 'गरज असल्यास समुपदेशकाची मदत घ्यावी|take a counsellor\'s help if needed'],
    ['सर्व वर्गासमोर अपमान करावा|shame the child before the whole class', 'मुलाला कायमचे "वाईट मूल" म्हणून ओळखावे|label the child "bad" for good', 'समस्येकडे दुर्लक्ष केल्यास ती आपोआप सुटते|ignoring the problem will solve it by itself']]);
  TF.push(['school', 'नेतृत्व प्रशिक्षणासाठी शाळेने|for leadership training the school should',
    ['विद्यार्थ्यांना कार्यक्रमांचे संचालन करण्याची संधी द्यावी|let pupils run programmes', 'NCC, NSS, स्काउट-गाईड यांचा समावेश करावा|include NCC, NSS and Scouts and Guides', 'विद्यार्थी मंत्रिमंडळ स्थापन करावे|set up a pupils\' council', 'शिबिरे घेऊन चर्चा ठेवाव्यात|hold camps with discussions'],
    ['फक्त शिक्षकांनीच सर्व निर्णय घ्यावेत|only teachers should take all decisions', 'नेतृत्वाची संधी फक्त पहिल्या क्रमांकाच्या मुलाला द्यावी|give leadership only to the topper']]);

  // ── धडा 13: शैक्षणिक तंत्रज्ञान, संप्रेषण व कृती संशोधन (tech) ──
  cat('aid', r => [`"${r}" — हे कोणत्या प्रकारचे शैक्षणिक साधन आहे?`, `"${r}" — what kind of teaching aid is this?`], l => [`खालीलपैकी "${l}" कोणते?`, `Which of these is a "${l}"?`], l => [`खालीलपैकी कोणते "${l}" नाही?`, `Which of these is NOT a "${l}"?`], ['साधनाचा प्रकार|Kind of aid', 'साधन|Aid']);
  rel('tech', 'aid', 'दृक् साधन|Visual aid', ['तक्ता|chart', 'नकाशा|map', 'प्रतिकृती|model', 'फ्लॅशकार्ड|flash card']);
  rel('tech', 'aid', 'श्राव्य साधन|Audio aid', ['रेडिओ|radio', 'ध्वनिमुद्रण|sound recording', 'पॉडकास्ट|podcast']);
  rel('tech', 'aid', 'दृक्-श्राव्य साधन|Audio-visual aid', ['दूरदर्शन|television', 'शैक्षणिक चित्रपट|educational film', 'व्हिडिओ|video']);
  cat('portal', r => [`"${r}" — हे कोणते डिजिटल व्यासपीठ?`, `"${r}" — which digital platform is this?`], l => [`"${l}" कशासाठी आहे?`, `What is "${l}" for?`], null, ['व्यासपीठ|Platform', 'उपयोग|Use']);
  [['DIKSHA (दीक्षा)|DIKSHA', 'शिक्षक व विद्यार्थ्यांसाठी राष्ट्रीय डिजिटल व्यासपीठ (QR कोडची पाठ्यपुस्तके)|national digital platform for teachers and pupils (QR-coded textbooks)'], ['SWAYAM (स्वयम्)|SWAYAM', 'ऑनलाइन अभ्यासक्रम (MOOCs)|online courses (MOOCs)'], ['ई-पाठशाला|ePathshala', 'NCERT ची ई-पुस्तके व दृक्-श्राव्य साहित्य|NCERT e-books and audio-visual material'], ['NISHTHA (निष्ठा)|NISHTHA', 'शिक्षकांचे राष्ट्रीय एकात्मिक प्रशिक्षण|national integrated training of teachers']].forEach(([a, b]) => rel('tech', 'portal', a, [b]));
  rel('tech', 'th', 'एडगर डेल|Edgar Dale', ['अनुभव शंकू (Cone of Experience)|the Cone of Experience']);
  rel('tech', 'th', 'स्टीफन कोरे|Stephen Corey', ['शिक्षणात कृती संशोधन रुजवले|brought action research into education']);
  rel('tech', 'th', 'कुर्ट लेविन|Kurt Lewin', ['"कृती संशोधन" ही संज्ञा प्रथम वापरली|first used the term "action research"']);
  rel('tech', 'th', 'ड्वाईट ॲलन|Dwight Allen', ['सूक्ष्म अध्यापन (स्टॅनफर्ड, 1963)|micro-teaching (Stanford, 1963)']);
  rel('tech', 'def', 'सूक्ष्म अध्यापन|Micro-teaching', ['5–10 विद्यार्थ्यांसमोर 5–10 मिनिटांत एकाच कौशल्याचा सराव|practising one skill for 5–10 minutes with 5–10 pupils']);
  rel('tech', 'def', 'कृती संशोधन|Action research', ['शिक्षकाने स्वतःच्या वर्गातील समस्येवर उपाय शोधण्यासाठी केलेले संशोधन|research a teacher does to solve a problem in own class']);
  rel('tech', 'def', 'प्रत्याभरण|Feedback', ['संप्रेषणात ग्राहकाकडून प्रेषकाकडे परत येणारा प्रतिसाद|the response that comes back from receiver to sender']);
  SEQ.tech = [['एडगर डेलच्या अनुभव शंकूचा (मूर्ताकडून अमूर्ताकडे)|Dale\'s cone of experience (concrete to abstract)', ['प्रत्यक्ष अनुभव|Direct experience', 'कृत्रिम अनुभव (प्रतिकृती)|Contrived experience (models)', 'नाट्यीकरण|Dramatisation', 'प्रात्यक्षिक|Demonstration', 'क्षेत्रभेट|Field trip', 'चित्रपट / दूरदर्शन|Film / TV', 'दृश्य प्रतीके|Visual symbols', 'शाब्दिक प्रतीके|Verbal symbols']],
    ['संप्रेषण प्रक्रियेचा|the communication process', ['प्रेषक|Sender', 'संदेश|Message', 'माध्यम|Channel', 'ग्राहक|Receiver', 'प्रत्याभरण|Feedback']],
    ['कृती संशोधनाच्या पायऱ्यांचा|the steps of action research', ['समस्या निश्चिती|Fixing the problem', 'कारणांचा शोध|Finding causes', 'परिकल्पना|Hypothesis', 'उपाययोजना (कृती)|Action', 'मूल्यमापन व निष्कर्ष|Evaluation and conclusion']],
    ['सूक्ष्म अध्यापन चक्राचा|the micro-teaching cycle', ['नियोजन|Plan', 'अध्यापन|Teach', 'प्रत्याभरण|Feedback', 'पुनर्नियोजन|Re-plan', 'पुनर्अध्यापन|Re-teach', 'पुनःप्रत्याभरण|Re-feedback']]];
  TF.push(['tech', 'एडगर डेलच्या अनुभव शंकूबाबत|about Dale\'s cone of experience',
    ['शंकूच्या पायथ्याशी प्रत्यक्ष उद्देशपूर्ण अनुभव असतात|direct purposeful experience is at the base', 'शंकूच्या टोकाला शाब्दिक प्रतीके असतात|verbal symbols are at the top', 'खालून वर जाताना अनुभव अधिकाधिक अमूर्त होतात|experience becomes more abstract going up'],
    ['शंकूच्या टोकाला प्रत्यक्ष अनुभव असतात|direct experience is at the top', 'शाब्दिक प्रतीके सर्वात मूर्त असतात|verbal symbols are the most concrete', 'लहान मुलांसाठी फक्त शाब्दिक प्रतीके पुरेशी असतात|verbal symbols alone are enough for young children']]);
  TF.push(['tech', 'कृती संशोधनाबाबत|about action research',
    ['शिक्षक स्वतःच्या वर्गातील समस्येवर करतो|a teacher does it on a problem in own class', 'त्वरित उपाय शोधणे हा हेतू असतो|its aim is a quick solution', 'निष्कर्ष त्याच वर्गापुरते उपयोगी असतात|its findings suit that class'],
    ['निष्कर्ष सर्व शाळांना सार्वत्रिकपणे लागू होतात|its findings apply to all schools everywhere', 'फक्त विद्यापीठातील तज्ज्ञच करू शकतात|only university experts can do it', 'यासाठी अनेक वर्षे लागतात|it takes many years']]);


  // ── बालमानसशास्त्र: वाढवलेले तक्ते (owner 2026-12-06 "काहीही अर्धवट नको"; D.El.Ed पुस्तके आल्यावर पुन्हा तपासणी) ──
  rel('cog', 'th', 'वर्दायमर|Wertheimer', ['गेस्टाल्ट मानसशास्त्राचे जनक|founder of Gestalt psychology', 'फाय घटना (स्थिर दिवे हलताना दिसणे)|phi phenomenon']);
  rel('cog', 'th', 'एबिंगहॉस|Ebbinghaus', ['विस्मरण वक्र|forgetting curve', 'निरर्थक अक्षरांवरील स्मृतीचे प्रयोग|memory experiments with nonsense syllables']);
  rel('cog', 'th', 'विल्यम जेम्स|William James', ['कार्यवाद|functionalism', 'चेतनेचा प्रवाह|stream of consciousness']);
  rel('cog', 'def', 'स्मृती|Memory', ['अध्ययन, धारण, आठवण व ओळख या चार पायऱ्यांची प्रक्रिया|a process of learning, retention, recall and recognition']);
  rel('cog', 'def', 'संकल्पना|Concept', ['अनेक वस्तूंमधील समान गुणांवरून तयार झालेली सामान्य कल्पना|a general idea formed from common features of many things']);
  rel('cog', 'def', 'अपसारी विचार|Divergent thinking', ['एका प्रश्नाची अनेक नवी उत्तरे शोधणे — सर्जनशीलता|finding many new answers to one problem — creativity']);
  rel('cog', 'def', 'अभिसारी विचार|Convergent thinking', ['एकाच योग्य उत्तराकडे जाणारा विचार|thinking that moves to one correct answer']);
  rel('motiv', 'th', 'हल|Hull', ['प्रेरणा-न्यूनता सिद्धांत|drive-reduction theory']);
  rel('motiv', 'th', 'मॅक्लेलँड|McClelland', ['संपादन प्रेरणा|achievement motivation']);
  rel('motiv', 'th', 'हर्झबर्ग|Herzberg', ['द्वि-घटक (प्रेरक-स्वास्थ्य) सिद्धांत|two-factor (motivation–hygiene) theory']);
  rel('motiv', 'def', 'आंतरिक प्रेरणा|Intrinsic motivation', ['काम स्वतःच आनंददायी वाटल्याने ते करणे|doing a task because it is enjoyable in itself']);
  rel('motiv', 'def', 'बाह्य प्रेरणा|Extrinsic motivation', ['बक्षीस, गुण, शिक्षा यांमुळे काम करणे|working for rewards, marks or fear of punishment']);
  rel('motiv', 'def', 'वैफल्य|Frustration', ['ध्येयप्राप्तीत अडथळा आल्याने येणारी भावना|the feeling when a goal is blocked']);
  rel('motiv', 'def', 'ताण|Stress', ['मागणी व क्षमता यांतील तफावतीमुळे येणारा दबाव|pressure when demands exceed one\'s ability']);
  rel('eval', 'def', 'प्रमाणित कसोटी|Standardised test', ['तज्ज्ञांनी तयार केलेली, मानके (नॉर्म्स) असलेली कसोटी|an expert-made test with norms']);
  rel('eval', 'def', 'शिक्षकनिर्मित कसोटी|Teacher-made test', ['वर्गातील अध्यापनानुसार शिक्षकाने तयार केलेली कसोटी|a test the teacher makes for the class']);
  rel('eval', 'def', 'नैदानिक कसोटी|Diagnostic test', ['विद्यार्थ्याची अडचण नेमकी कोठे ते शोधणारी कसोटी|finds exactly where a pupil has difficulty']);
  rel('eval', 'tool', 'मुलाखत तंत्र|Interview technique', ['संरचित मुलाखत|structured interview', 'मुक्त मुलाखत|open interview']);
  rel('eval', 'tool', 'चाचणी तंत्र|Testing technique', ['तोंडी परीक्षा|oral test', 'प्रात्यक्षिक परीक्षा|practical test']);
  rel('school', 'def', 'नेतृत्व|Leadership', ['गटाला ध्येयाकडे नेण्याची क्षमता|the ability to lead a group to a goal']);
  rel('school', 'def', 'मुक्त शिस्त|Free discipline', ['स्वातंत्र्यातून येणारी स्वयंशिस्त|self-discipline that comes from freedom']);
  rel('school', 'def', 'गटकार्य|Group work', ['सहकार्याने ठरवलेले काम पूर्ण करणे|completing a task together']);
  rel('tech', 'def', 'स्मार्ट वर्ग|Smart classroom', ['डिजिटल फलक, प्रक्षेपक, इंटरनेट वापरून शिकवणे|teaching with digital boards, projectors and internet']);
  rel('tech', 'def', 'ई-अध्ययन|E-learning', ['संगणक / मोबाईलच्या साहाय्याने शिकणे|learning with computers or mobiles']);
  rel('tech', 'def', 'मिश्र अध्ययन|Blended learning', ['वर्गातील अध्यापन व ऑनलाइन अध्ययन यांची सांगड|mixing classroom and online learning']);
  rel('constr', 'def', 'सहकार्यात्मक अध्ययन|Cooperative learning', ['लहान गटात एकमेकांच्या मदतीने शिकणे|learning together in small groups']);
  rel('constr', 'def', 'कृतियुक्त अध्ययन|Activity-based learning', ['स्वतः कृती करून ज्ञान मिळवणे|learning by doing']);
  rel('constr', 'def', 'प्रकल्प पद्धती|Project method', ['खऱ्या जीवनातील प्रश्नावर मुले नियोजन करून काम करतात (किलपॅट्रिक)|children plan and work on a real-life problem (Kilpatrick)']);
  rel('incl', 'def', 'एकात्म शिक्षण|Integrated education', ['विशेष गरजांची मुले सामान्य शाळेत, स्वतंत्र मदतीसह|special-needs children in an ordinary school with separate help']);
  rel('incl', 'def', 'विशेष शिक्षण|Special education', ['विशेष गरजांच्या मुलांसाठी स्वतंत्र शाळा|separate schools for special-needs children']);
  rel('incl', 'def', 'वैयक्तिक शिक्षण कार्यक्रम (IEP)|Individualised Education Programme', ['प्रत्येक मुलाच्या गरजेनुसार आखलेला शिक्षण आराखडा|a learning plan made for one child\'s needs']);
  rel('incl', 'need', 'बौद्धिक अक्षमता|Intellectual disability', ['सोप्या, लहान पायऱ्यांचे अध्यापन व वारंवार सराव|simple small steps and frequent practice']);
  rel('dev', 'def', 'वैयक्तिक भिन्नता|Individual differences', ['प्रत्येक मूल शारीरिक, बौद्धिक, भावनिक बाबतीत वेगळे असते|every child differs in body, mind and emotions']);
  rel('dev', 'def', 'सामाजिक विकास|Social development', ['इतरांशी जुळवून घेण्याची, सहकार्याची क्षमता वाढणे|growing ability to get along and cooperate']);
  rel('dev', 'def', 'भावनिक विकास|Emotional development', ['भावना ओळखणे व त्यांचे नियंत्रण करणे शिकणे|learning to know and control emotions']);
  /* ═════════════ 3. मराठी (प्र. 1–30) — 10 धडे. 7वीच्या 36 मराठी जनरेटरचा पुनर्वापर + TET चे नवे प्रकार + मूळ PYQ (owner 2026-12-06) ═════════════ */
  // ── वर्णांचे उच्चारस्थान ──
  cat('sthan', r => [`"${r}" हा वर्ण कोणत्या उच्चारस्थानाचा आहे?`], l => [`खालीलपैकी ${l} वर्ण कोणता?`], l => [`खालीलपैकी कोणता वर्ण ${l} नाही?`], ['उच्चारस्थान', 'वर्ण']);
  rel('mr_varna', 'sthan', 'कंठ्य', ['क्', 'ख्', 'ग्', 'घ्', 'अ', 'आ', 'ह्']);
  rel('mr_varna', 'sthan', 'तालव्य', ['च्', 'छ्', 'ज्', 'झ्', 'इ', 'ई', 'य्', 'श्']);
  rel('mr_varna', 'sthan', 'मूर्धन्य', ['ट्', 'ठ्', 'ड्', 'ढ्', 'ण्', 'ष्', 'ळ्']);
  rel('mr_varna', 'sthan', 'दंत्य', ['त्', 'थ्', 'द्', 'ध्', 'न्', 'स्', 'ल्']);
  rel('mr_varna', 'sthan', 'ओष्ठ्य', ['प्', 'फ्', 'ब्', 'भ्', 'म्', 'उ', 'ऊ']);
  SPLIT.push(['mr_varna', ['कठोर व्यंजन', 'मृदू व्यंजन'], ['क्', 'ख्', 'च्', 'छ्', 'ट्', 'ठ्', 'त्', 'थ्', 'प्', 'फ्', 'श्', 'ष्', 'स्'], ['ग्', 'घ्', 'ज्', 'झ्', 'ड्', 'ढ्', 'द्', 'ध्', 'ब्', 'भ्', 'य्', 'र्', 'ल्', 'व्']]);
  // ── सर्वनाम व विशेषणाचे प्रकार ──
  cat('sarv', r => [`"${r}" हे कोणत्या प्रकारचे सर्वनाम आहे?`], l => [`खालीलपैकी ${l} सर्वनाम कोणते?`], null, ['सर्वनामाचा प्रकार', 'उदाहरण']);
  [['पुरुषवाचक', ['मी', 'आम्ही', 'तू', 'तुम्ही']], ['दर्शक', ['हा', 'ही', 'हे']], ['संबंधी', ['जो', 'जी', 'जे']], ['प्रश्नार्थक', ['कोण', 'काय']], ['सामान्य (अनिश्चित)', ['कोणी', 'काही']], ['आत्मवाचक', ['स्वतः', 'आपण स्वतः']]].forEach(([a, b]) => rel('mr_jati', 'sarv', a, b));
  cat('vish', r => [`"${r}" — यातील विशेषणाचा प्रकार कोणता?`], l => [`खालीलपैकी ${l}चे उदाहरण कोणते?`], null, ['विशेषणाचा प्रकार', 'उदाहरण']);
  [['गुणविशेषण', ['हुशार मुलगा', 'गोड आंबा', 'उंच झाड']], ['संख्याविशेषण', ['पाच पुस्तके', 'पहिला क्रमांक', 'दुप्पट पैसे']], ['सार्वनामिक विशेषण', ['माझी वही', 'हा रस्ता', 'तुमचे घर']], ['धातुसाधित विशेषण', ['वाहते पाणी', 'पिकलेला आंबा', 'बोलकी बाहुली']]].forEach(([a, b]) => rel('mr_jati', 'vish', a, b));
  // ── वृत्त ──
  cat('vrutta', r => [`"${r}" — हे कोणत्या वृत्ताचे लक्षण आहे?`], l => [`${l} वृत्ताचे लक्षण कोणते?`], null, ['वृत्त', 'गण / अक्षरे']);
  [['भुजंगप्रयात', ['य य य य गण, 12 अक्षरे']], ['इंद्रवज्रा', ['त त ज ग ग, 11 अक्षरे']], ['उपेंद्रवज्रा', ['ज त ज ग ग, 11 अक्षरे']], ['वसंततिलका', ['त भ ज ज ग ग, 14 अक्षरे']], ['मालिनी', ['न न म य य, 15 अक्षरे']], ['मंदाक्रांता', ['म भ न त त ग ग, 17 अक्षरे']], ['शिखरिणी', ['य म न स भ ल ग, 17 अक्षरे']], ['शार्दूलविक्रीडित', ['म स ज स त त ग, 19 अक्षरे']]].forEach(([a, b]) => rel('mr_alank', 'vrutta', a, b));
  // ── शब्दसंपत्ती ──
  cat('para', r => [`"${r}" हा शब्द कोणत्या भाषेतून मराठीत आला आहे?`], l => [`खालीलपैकी ${l} भाषेतून आलेला शब्द कोणता?`], l => [`खालीलपैकी कोणता शब्द ${l} भाषेतून आलेला नाही?`], ['भाषा', 'शब्द']);
  [['फारसी', ['अत्तर', 'कारखाना', 'गुलाब', 'जमीन', 'दुकान']], ['अरबी', ['अर्ज', 'इनाम', 'कायदा', 'मालक', 'जाहिरात']], ['पोर्तुगीज', ['बटाटा', 'पाव', 'चावी', 'तंबाखू', 'पगार']], ['इंग्रजी', ['टेबल', 'पेन', 'बस', 'स्टेशन']], ['कानडी', ['भाकरी', 'अण्णा', 'अक्का', 'आप्पा']]].forEach(([a, b]) => rel('mr_shabd', 'para', a, b));
  cat('dhvani', r => [`"${r}" हा कोणाचा आवाज आहे?`], l => [`${l} यांच्या आवाजाला काय म्हणतात?`], null, ['प्राणी / पक्षी', 'आवाज']);
  [['घुबड', 'घुत्कार'], ['हंस', 'कलरव'], ['मोर', 'केकारव'], ['सिंह', 'गर्जना'], ['हत्ती', 'चीत्कार'], ['घोडा', 'खिंकाळणे'], ['गाय', 'हंबरणे'], ['साप', 'फुत्कार'], ['भुंगा', 'गुंजारव'], ['बेडूक', 'डरांव डरांव']].forEach(([a, b]) => rel('mr_shabd', 'dhvani', a, [b]));
  cat('samuh', r => [`"${r}" — हा कोणाचा समूह आहे?`], l => [`${l} समूहाला काय म्हणतात?`], null, ['कोणाचा', 'समूहदर्शक शब्द']);
  [['पक्ष्यांचा', 'थवा'], ['उंटांचा', 'तांडा'], ['फुलांचा', 'गुच्छ'], ['केळ्यांचा', 'घड'], ['द्राक्षांचा', 'घोस'], ['मुलांचा', 'घोळका'], ['नोटांचे', 'पुडके'], ['भाकऱ्यांची', 'चवड'], ['नाण्यांची', 'चळत'], ['ताऱ्यांचा', 'पुंजका'], ['गवताचा', 'भारा'], ['प्रवाशांची', 'झुंबड'], ['मडक्यांची', 'उतरंड']].forEach(([a, b]) => rel('mr_shabd', 'samuh', a, [b]));
  SPLIT.push(['mr_shabd', ['तत्सम शब्द', 'तद्भव शब्द'], ['पुष्प', 'कमल', 'पृथ्वी', 'ग्राम', 'कर्ण', 'दुग्ध', 'कवी', 'भूगोल'], ['फूल', 'गाव', 'कान', 'घर', 'पान', 'दूध', 'झोप']]);
  // ── साहित्य ──
  cat('atma', r => [`"${r}" हे आत्मचरित्र कोणाचे आहे?`], l => [`${l} यांचे आत्मचरित्र कोणते?`], null, ['लेखक', 'आत्मचरित्र']);
  [['लक्ष्मीबाई टिळक', 'स्मृतिचित्रे'], ['सिंधुताई सपकाळ', 'मी वनवासी'], ['वि. दा. सावरकर', 'माझी जन्मठेप'], ['नरेंद्र जाधव', 'आमचा बाप आन् आम्ही'], ['लक्ष्मण माने', 'उपरा'], ['दया पवार', 'बलुतं'], ['आनंद यादव', 'झोंबी'], ['सुनीता देशपांडे', 'आहे मनोहर तरी'], ['यशवंतराव चव्हाण', 'कृष्णाकाठ'], ['किशोर शांताबाई काळे', 'कोल्हाट्याचं पोर']].forEach(([a, b]) => rel('mr_sahitya', 'atma', a, [b]));
  cat('sant', r => [`"${r}" — ही रचना कोणत्या संतांची?`], l => [`${l} यांची रचना कोणती?`], l => [`खालीलपैकी कोणती रचना ${l} यांची नाही?`], ['संत', 'रचना']);
  [['संत ज्ञानेश्वर', ['ज्ञानेश्वरी (भावार्थदीपिका)', 'अमृतानुभव', 'चांगदेव पासष्टी']], ['संत रामदास', ['दासबोध', 'मनाचे श्लोक', 'करुणाष्टके']], ['संत एकनाथ', ['एकनाथी भागवत', 'भावार्थ रामायण', 'भारुडे']], ['संत तुकाराम', ['तुकाराम गाथा (अभंग)']], ['संत नामदेव', ['अभंग (काही गुरुग्रंथसाहिबात)']]].forEach(([a, b]) => rel('mr_sahitya', 'sant', a, b));
  cat('aadya', r => [`"${r}" — हे कोणाबद्दल / कशाबद्दल सांगितले आहे?`], l => [`${l} — योग्य उत्तर कोणते?`], null, ['आद्य / पहिले', 'उत्तर']);
  [['आद्य मराठी कवी', 'मुकुंदराज (विवेकसिंधु)'], ['आद्य मराठी गद्य ग्रंथ', 'लीळाचरित्र (म्हाइंभट)'], ['पहिले मराठी वृत्तपत्र', 'दर्पण (बाळशास्त्री जांभेकर, 1832)'], ['पहिली मराठी कादंबरी', 'यमुनापर्यटन (बाबा पद्मनजी)'], ['पहिले मराठी साहित्य संमेलन', '1878, पुणे — अध्यक्ष न्या. म. गो. रानडे'], ['पहिले मराठी ज्ञानपीठ', 'वि. स. खांडेकर — ययाति (1974)']].forEach(([a, b]) => rel('mr_sahitya', 'aadya', a, [b]));
  cat('jnan', r => [`ज्ञानपीठ पुरस्कार: "${r}" — विजेते कोण?`], l => [`${l} यांना ज्ञानपीठ पुरस्कार कोणत्या वर्षी मिळाला?`], null, ['मराठी ज्ञानपीठ विजेते', 'वर्ष']);
  [['वि. स. खांडेकर', '1974'], ['वि. वा. शिरवाडकर (कुसुमाग्रज)', '1987'], ['विंदा करंदीकर', '2003'], ['भालचंद्र नेमाडे', '2014 (जाहीर 6 फेब्रु. 2015)']].forEach(([a, b]) => rel('mr_sahitya', 'jnan', a, [b]));
  cat('mayna', r => [`पत्रात "${r}" हा मायना कोणासाठी लिहितात?`], l => [`${l} यांना पत्र लिहिताना कोणता मायना?`], null, ['कोणाला', 'मायना']);
  [['वडिलधारी मंडळी (आई-वडील)', 'तीर्थस्वरूप'], ['लहान भाऊ-बहीण', 'चिरंजीव'], ['गुरुजन', 'गुरुवर्य'], ['मित्र', 'प्रिय मित्र']].forEach(([a, b]) => rel('mr_sahitya', 'mayna', a, [b]));
  // ── 2013–2021 च्या PYQ वरून नवे प्रकार: पत्रप्रकार, टोपणनावे, पुस्तक-लेखक, बोलीभाषा, सकर्मक/अकर्मक, विरामचिन्हे ──
  cat('patra', r => [`${r} कोणत्या प्रसंगी लिहितात?`], l => [`"${l}" — यासाठी कोणत्या प्रकारचे पत्र लिहाल?`], null, ['प्रसंग', 'पत्रप्रकार']);
  [['स्पर्धेत पहिले बक्षीस मिळालेल्या भावाला', 'अभिनंदन पत्र'], ['वाढदिवसाला / लग्नाला मित्राला बोलावणे', 'निमंत्रण पत्र'], ['आजारी आजोबांची विचारपूस', 'चौकशी पत्र'],
   ['परिसरातील कचऱ्याबद्दल नगरपालिकेला', 'तक्रार पत्र'], ['दुकानदाराकडून वह्या-पुस्तके मागवणे', 'मागणी पत्र'], ['नोकरीसाठी अर्ज', 'व्यावसायिक पत्र']].forEach(([a, b]) => rel('mr_sahitya', 'patra', a, [b]));
  cat('topan', r => [`"${r}" या टोपणनावाने कोण लिहीत?`], l => [`${l} यांचे टोपणनाव कोणते?`], null, ['खरे नाव', 'टोपणनाव']);
  [['केशवसुत', 'कृष्णाजी केशव दामले'], ['केशवकुमार', 'प्रल्हाद केशव अत्रे'], ['कुसुमाग्रज', 'विष्णू वामन शिरवाडकर'], ['बालकवी', 'त्र्यंबक बापूजी ठोमरे'],
   ['गोविंदाग्रज', 'राम गणेश गडकरी'], ['बी', 'नारायण मुरलीधर गुप्ते'], ['आरती प्रभू', 'चिंतामण त्र्यंबक खानोलकर'], ['अनिल', 'आत्माराम रावजी देशपांडे'],
   ['ग्रेस', 'माणिक सीताराम गोडघाटे'], ['साने गुरुजी', 'पांडुरंग सदाशिव साने']].forEach(([a, b]) => rel('mr_sahitya', 'topan', b, [a]));
  cat('kruti', r => [`"${r}" या पुस्तकाचे लेखक कोण?`], l => [`${l} यांचे पुस्तक कोणते?`], l => [`खालीलपैकी कोणते पुस्तक ${l} यांचे नाही?`], ['लेखक', 'पुस्तके']);
  [['व्यंकटेश माडगूळकर', ['बनगरवाडी', 'माणदेशी माणसं']], ['विश्वास पाटील', ['पानिपत', 'महानायक', 'संभाजी']], ['शिवाजी सावंत', ['मृत्युंजय', 'छावा']],
   ['रणजित देसाई', ['स्वामी', 'श्रीमान योगी']], ['वि. स. खांडेकर', ['ययाती', 'अमृतवेल']], ['साने गुरुजी', ['श्यामची आई']], ['भालचंद्र नेमाडे', ['कोसला', 'हिंदू']],
   ['पु. ल. देशपांडे', ['बटाट्याची चाळ', 'व्यक्ती आणि वल्ली']], ['शांता शेळके', ['गोंदण', 'जन्मजान्हवी']], ['आनंद यादव', ['झोंबी']]].forEach(([a, b]) => rel('mr_sahitya', 'kruti', a, b));
  cat('boli', r => [`${r} — या भागातील बोलीभाषा कोणती?`], l => [`"${l}" बोली प्रामुख्याने कोठे बोलली जाते?`], null, ['बोलीभाषा', 'प्रदेश']);
  [['वऱ्हाडी', 'विदर्भ (अमरावती, अकोला, बुलढाणा)'], ['अहिराणी', 'खानदेश (धुळे, जळगाव, नंदुरबार)'], ['झाडीबोली', 'भंडारा, गोंदिया, चंद्रपूर'],
   ['मालवणी', 'सिंधुदुर्ग (तळकोकण)'], ['आगरी', 'ठाणे-रायगडचा किनारा'], ['वारली', 'पालघर जिल्ह्यातील आदिवासी भाग']].forEach(([a, b]) => rel('mr_sahitya', 'boli', a, [b]));
  cat('viram', r => [`${r} साठी कोणते चिन्ह वापरतात?`], l => [`"${l}" या चिन्हाचे नाव काय?`], null, ['चिन्ह', 'नाव']);
  [['.', 'पूर्णविराम'], [',', 'स्वल्पविराम'], [';', 'अर्धविराम'], [':', 'अपूर्णविराम'], ['?', 'प्रश्नचिन्ह'], ['!', 'उद्गारचिन्ह'],
   ['" "', 'दुहेरी अवतरणचिन्ह'], ['\' \'', 'एकेरी अवतरणचिन्ह'], ['-', 'संयोगचिन्ह'], ['—', 'अपसारण चिन्ह']].forEach(([a, b]) => rel('mr_varna', 'viram', a, [b]));
  SPLIT.push(['mr_kal', ['सकर्मक क्रियापद (कर्म आहे)', 'अकर्मक क्रियापद (कर्म नाही)'],
    ['गवळी धार काढतो.', 'आरोही लाडू खाते.', 'अबोली निबंध लिहिते.', 'आईने भाकरी भाजली.', 'राजू पत्र वाचतो.', 'शेतकरी नांगर धरतो.'],
    ['मी रस्त्यात पडलो.', 'सुनील उद्या पुण्याला जाईल.', 'काल खूप पाऊस पडला.', 'बाळ झोपले.', 'पक्षी आकाशात उडतात.', 'मुले मैदानात धावली.']]);
  TF.push(['mr_kal', 'वाक्याचे होकारार्थी / नकारार्थी रूपांतर करताना',
    ['अर्थ बदलता कामा नये', '"भित्रा नाही" = "शूर आहे" असे विरुद्धार्थी शब्द वापरून रूपांतर होते', '"मोठी रक्कम आहे" = "लहान रक्कम नाही"'],
    ['फक्त "नाही" जोडले की नकारार्थी वाक्य तयार होते', 'रूपांतरात अर्थ उलटा झाला तरी चालतो', '"भित्रा नाही" = "भित्रा आहे"']]);
  TF.push(['mr_varna', 'जोडाक्षरांतील वर्णांबाबत',
    ['"ज्ञ" मध्ये द्, न् आणि य् असे वर्ण मानले जातात', '"क्ष" मध्ये क् आणि ष् हे वर्ण असतात', 'प्रत्येक व्यंजनात स्वर मिसळल्यावर अक्षर तयार होते', 'स्वरांचा उच्चार इतर वर्णांच्या मदतीशिवाय होतो'],
    ['"ज्ञ" हा एकच वर्ण आहे', '"क्ष" मध्ये क् आणि श् हे वर्ण असतात', 'व्यंजनांचा उच्चार स्वरांच्या मदतीशिवाय होतो']]);

  // ── मराठी: साहित्य तक्ते वाढवले (owner 2026-12-06) ──
  [['संत जनाबाई', ['जनाबाईंचे अभंग (दळण-कांडणाच्या ओव्या)']], ['संत सावता माळी', ['"कांदा मुळा भाजी, अवघी विठाई माझी"']], ['संत चोखामेळा', ['चोखामेळ्याचे अभंग']], ['संत गोरा कुंभार', ['गोरोबांचे अभंग']]].forEach(([a, b]) => rel('mr_sahitya', 'sant', a, b));
  [['ग. दि. माडगूळकर', ['गीतरामायण']], ['वि. वा. शिरवाडकर (कुसुमाग्रज)', ['नटसम्राट', 'विशाखा']], ['विंदा करंदीकर', ['अष्टदर्शने']], ['बहिणाबाई चौधरी', ['बहिणाबाईंची गाणी']], ['ना. धों. महानोर', ['रानातल्या कविता']], ['बाबा आमटे', ['ज्वाला आणि फुले']], ['राम गणेश गडकरी', ['एकच प्याला']], ['जयवंत दळवी', ['सारे प्रवासी घडीचे']]].forEach(([a, b]) => rel('mr_sahitya', 'kruti', a, b));
  [['प्र. के. अत्रे', 'कऱ्हेचे पाणी'], ['बाबुराव बागूल', 'जेव्हा मी जात चोरली होती (कथासंग्रह — आत्मचरित्र नाही)']].slice(0, 1).forEach(([a, b]) => rel('mr_sahitya', 'atma', a, [b]));
  // ── मूळ PYQ: 2025 (संच A) व 2024 (संच D), अंतिम उत्तरसूची ──
  const PM = (les, y, n, q, o, k) => PYQ.push([les, `TET ${y} · प्र. ${n}`, q, o, k]);
  const P25poem = 'कविता:\nसोनपिवळे झाड उभे गर्द मळ्यात / आकाशाचे स्वर फुलले पाखरांच्या गळ्यात / गर्द हिरव्या पालवीत रंग भरून आले / आकाशच उतरून सोने पेरून गेले / एका सोनसकाळी उन्ह कोवळे न्हाले / मातीच्या गर्भातले स्वप्न आभाळ कवळून गेले / पिकांच्या तालेवार आरशात रूप गात आभाळाचे / निळ्या गळ्यांनी पक्षी गातो संगीत माळ्याचे / निसर्गाचा बहर पेलेना पिकांना भार / सूरभरत्या गट्यांनी फुटे शेतांना स्वर\n\n';
  const P25pass = 'उतारा:\nउन्हाळा जसजसा जवळ येतो तसतशी पांढऱ्या चाफ्याची पानं गळून पडतात. वसंतपंचमीच्या आसपास ह्या झाडाची सगळी पानं गळून गेलेली असतात. झाड म्हणजे नुसता खराटा दिसतं. … सृष्टीत वसंत ऋतू पानाफुलांचं वैभव फुलवत असतो; पण पांढऱ्या चाफ्याचं झाड मात्र खंतावल्यासारखं दिसतं. वारा येतो आणि ह्याच्या अंगाशी खेळतो. पण एकही पान नसल्यानं पांढऱ्या चाफ्याचं झाड हाललं असं वाटतच नाही. …\n\n';
  PM('mr_jati', 2025, 1, '\'बेंदूर हा सण वेगवेगळ्या भागांत वेगवेगळ्या महिन्यांत येतो\'. या वाक्यात एकूण नामे किती ?', ['चार', 'पाच', 'सहा', 'तीन'], 0);
  PM('mr_ling', 2025, 2, 'पुढील वाक्यातील अधोरेखित शब्दाचे लिंग ओळखा.\n\'लक्ष्मीबाईंवर एकामागोमाग एक अनेक संकटे (अधोरेखित: संकटे) आली\'.', ['स्त्रीलिंग', 'पुल्लिंग', 'नपुंसकलिंग', 'स्त्रीलिंग व नपुंसकलिंग'], 2);
  PM('mr_ling', 2025, 3, 'वचनप्रकारानुसार विसंगत नाम कोणते ?', ['मडके', 'पंचके', 'पुस्तके', 'फटाके'], 0);
  PM('mr_sahitya', 2025, 4, '\'मी वनवासी\' हे आत्मचरित्र कोणाचे आहे ?', ['सिंधुताई सपकाळ', 'सावित्रीबाई फुले', 'ताराबाई शिंदे', 'प्रज्ञा पवार'], 0);
  PM('mr_sahitya', 2025, 5, 'पत्रलेखनात वडिलधाऱ्या मंडळींना पुढीलपैकी कोणता मायना येईल ?', ['तीर्थस्वरूप', 'तीर्थरूप', 'चिरंजीव', 'गुरुवर्य'], 0);
  PM('mr_shabd', 2025, 6, 'पुढीलपैकी कोणता शब्द तत्सम नाही ?', ['कवी', 'झोप', 'दुग्ध', 'भूगोल'], 1);
  PM('mr_akalan', 2025, 7, P25poem + 'कवितेतील वर्णनानुसार सोने पेरून कोण गेले ?', ['झाड', 'आकाश', 'पाखरे', 'सकाळ'], 1);
  PM('mr_akalan', 2025, 8, P25poem + 'कवितेतील वर्णनानुसार विशेषण व विशेष्य यांतील चुकीची जोडी कोणती ?', ['गर्द-मळा', 'तालेवार-आरसा', 'हिरवी-पालवी', 'कोवळी-सकाळ'], 3);
  PM('mr_akalan', 2025, 9, P25poem + 'वरील कवितेत कवीने कशाचे वर्णन केले आहे ?', ['बळीराजाचे', 'बहरलेल्या शेताचे', 'अवर्षणाचे', 'पेरणीच्या दिवसांचे'], 1);
  PM('mr_varna', 2025, 10, '\'ज्ञानचक्षू\' या शब्दामध्ये एकूण वर्ण किती ?', ['दहा', 'अकरा', 'बारा', 'तेरा'], 1);
  PM('mr_sandhi', 2025, 11, '\'क्षुत्पिपासा\' या शब्दाचा योग्य संधिविग्रह कोणता ?', ['क्षुध् + पिपासा', 'क्षुद् + पिपासा', 'क्षुत् + पिपासा', 'क्षुधः + पिपासा'], 0);
  PM('mr_kal', 2025, 12, '\'आकाशातून पावसाच्या धारा कोसळल्या\'. या वाक्याचा प्रयोग ओळखा :', ['सकर्मक कर्तरी', 'कर्मणी', 'अकर्मक कर्तरी', 'अकर्मक भावे'], 2);
  PM('mr_shabd', 2025, 13, 'आलंकारिक शब्द व त्याचा अर्थ यांतील अयोग्य जोडी कोणती ?', ['ओनामा-सुरुवात', 'बृहस्पती-बुद्धिमान', 'पर्वणी-दुर्मीळ योग', 'गंगा-यमुना-नद्यांचा उगम'], 3);
  PM('mr_shabd', 2025, 14, 'सहसंबंध ओळखा :\nघुबडांचा-घुत्कार, तर हंसांचा ............', ['केकारव', 'गुंजारव', 'कलरव', 'चीत्कार'], 2);
  PM('mr_sahitya', 2025, 15, 'पुढीलपैकी \'महाराष्ट्र कवी\' कोणास म्हणतात ?', ['विनायक जनार्दन करंदीकर', 'यशवंत दिनकर पेंढारकर', 'राम गणेश गडकरी', 'बाळ सीताराम मर्ढेकर'], 1);
  PM('mr_jati', 2025, 16, 'पुढीलपैकी उद्देशबोधक उभयान्वयी अव्यय असणारे वाक्य कोणते ?', ['आजच काम पूर्ण व्हावे, म्हणून त्याने कामाचा वेग वाढवला.', 'वेळीच उपचार मिळाले, म्हणून तो पूर्णतः बरा झाला.', 'आपण असे बोलावे, की ते सर्वांना पटावे.', 'तो उशिरा पोहोचला, म्हणून सारेजण त्याच्यावर भडकले.'], 0);
  PM('mr_kal', 2025, 17, '\'सुगरण झाडावर घरटे बांधते\'. या वाक्याचा काळ कोणता ?', ['अपूर्ण वर्तमानकाळ', 'अपूर्ण भूतकाळ', 'साधा भूतकाळ', 'साधा वर्तमानकाळ'], 3);
  PM('mr_sandhi', 2025, 18, 'पुढीलपैकी द्वंद्व समासाचे उदाहरण कोणते ?', ['राजवाडा', 'पंचवटी', 'आईवडील', 'यथाशक्ती'], 2);
  PM('mr_akalan', 2025, 19, P25pass + 'चाफा हलल्यासारखा का दिसत नाही ?', ['पानगळती झाल्यामुळे', 'वारा वाहत नसल्यामुळे', 'अरुणोदय झाल्यामुळे', 'बहरलेल्या फांद्या असल्यामुळे'], 0);
  PM('mr_akalan', 2025, 20, P25pass + 'चाफ्याची पाने कधी गळून पडतात ?', ['उन्हाळा संपल्यावर', 'पावसाळा सरता-सरता', 'हिवाळा सरता-सरता', 'उदासीनता आल्यावर'], 2);
  PM('mr_akalan', 2025, 21, P25pass + 'पानगळती कोणत्या ऋतूत होते ?', ['ग्रीष्म', 'शरद', 'वर्षा', 'शिशिर'], 3);
  PM('mr_mhani', 2025, 22, '\'गुन्हा करूनही कबूल न करणाऱ्या चोरांस पोलिसांनी .................\'. हे वाक्य पूर्ण करण्यासाठी योग्य वाक्प्रचार निवडा :', ['तमा न बाळगणे', 'लोटांगण घालणे', 'चौदावे रत्न दाखवणे', 'जिवाचे रान करणे'], 2);
  PM('mr_shabd', 2025, 23, '\'कद्रू\' या शब्दाचा योग्य विरुद्धार्थी शब्द कोणता ?', ['उदार', 'कृपण', 'भाग्यवान', 'दयाळू'], 0);
  PM('mr_mhani', 2025, 24, 'आकृतीत दिलेल्या अक्षरांपासून तयार होणाऱ्या अर्थपूर्ण म्हणीचा योग्य अर्थ कोणता ?\nअक्षरे: रा | चिं | घ | ये | ते | ई | ती | रा | प', ['एकापेक्षा दुसरा वरचढ असणे.', 'दुसऱ्याचे वाईट व्हावे अशी इच्छा बाळगणाऱ्याचे वाईट होते.', 'स्वतः गुन्हा करून दुसऱ्याच्या नावाने ओरड करणे.', 'मूर्खपणाने दुसऱ्याचे अनुकरण करणे.'], 1);
  PM('mr_kal', 2025, 25, '\'मलाही त्यांचा प्रेमळ स्वभाव खूप आवडतो.\' या वाक्यातील उद्देश्य भागात एकूण किती शब्द आले आहेत ?', ['चार', 'तीन', 'दोन', 'एक'], 1);
  PM('mr_shabd', 2025, 26, '\'त्वेष\' या शब्दाचा समानार्थी शब्द कोणता ?', ['द्वेष', 'रोष', 'मत्सर', 'आवेश'], 0);
  PM('mr_varna', 2025, 27, 'पुढीलपैकी शुद्ध शब्द कोणता ?', ['नि:ष्क्रिय', 'निष्क्रीय', 'निष्क्रिय', 'निश्क्रिय'], 2);
  PM('mr_alank', 2025, 28, '\'शरद ऋतूत अंगणात दुधासारखे पिठूर चांदणे पडले होते.\' या वाक्यातील उपमेय कोणते ?', ['ऋतू', 'दूध', 'चांदणे', 'पिठूर'], 2);
  PM('mr_ling', 2025, 29, '\'मनूने नवीन पुस्तके (अधोरेखित) खरेदी केली.\' या वाक्यातील अधोरेखित शब्दाची विभक्ती कोणती ?', ['प्रथमा', 'तृतीया', 'चतुर्थी', 'द्वितीया'], 0);
  PM('mr_kal', 2025, 30, 'पुढील वाक्यातील कर्म ओळखा :\nरेयांशने वर्गातील फळ्यावर सुंदर चित्र रेखाटले.', ['वर्ग', 'फळा', 'रेयांश', 'चित्र'], 3);
  const P24poem = 'कविता:\nरक्ताचे नच ओघळ सुकले अजुनि क्रूसावरचे / विरले ना ध्वनि तुझ्या प्रेषिता, अजुनी शब्दांचे / मंगल तव गीतांचा होतो मंदिरात घोष — / "प्रेम, शांति अन् क्षमा यांमध्ये वसतो परमेश!" / आणि आज हे तुझ्या पताका ज्यांच्या हातांत / निःशस्त्रांच्या रक्तामांसामधे नाहतात / मर्दांच्या बंदुका उडाल्या मुलांबायकांत / जगज्जेत्यांच्या पराक्रमाची स्फूर्तिप्रद रीत! / पाचोळ्यापरि पडली पाहुन प्रेतांची रास / नयन झाकले असशिल देवा, तू अपुले खास, / असेल ही वा सैतानाची प्रभूवरी मात / एक जखम अन् नवीन येशू, तुझ्या काळजात!\n\n';
  const P24pass = 'उतारा:\nआपल्यासारख्या सामान्यांना शब्दावाचूनचे संवाद भावणारही नाहीत, की परवडणारही नाहीत. … \'व्यक्ती तितक्या प्रकृती\' अशी म्हण आहे. … मित्रमंडळींशी गप्पा मारताना आपण खूप मुक्त, मोकळे असतो अशी आपली समजूत असते; पण ती खरी असते का ? आपणाला एकमेकांचे अनेक गुणदोष … ठाऊक असतात; … एकमेकांची मते, आग्रह, दुराग्रह ठाऊक असल्यामुळे मतभेदाचे अवघड विषय बहुधा आपण शिताफीने टाळतो. वृत्तीतल्या हळव्या जागा, स्वाभिमानाची ठिकाणे माहीत असल्यामुळे बोलताना त्यांना कुठे धक्का लागणार नाही, समोरच्या व्यक्तीचे मन दुखावले जाणार नाही, याची सतत काळजी घ्यावी लागते.\n\n';
  PM('mr_kal', 2024, 1, '\'माधुरी अतिशय हुशार आहे.\' या वाक्याचे अकरणरूपी वाक्य कोणते ?', ['माधुरी हुशार नाही', 'माधुरी खूप हुशार नाही', 'माधुरी अजिबात मठ्ठ नाही', 'माधुरी खूप मठ्ठ आहे'], 2);
  PM('mr_sandhi', 2024, 2, '\'यथान्याय\' या सामासिक शब्दाचा योग्य विग्रह कोणता ?', ['न्यायासाठी', 'न्यायाप्रमाणे', 'न्यायापर्यंत', 'न्यायाशिवाय'], 1);
  PM('mr_alank', 2024, 3, '\'कृष्णासम पाठीराखा माझा बंधुराया.\'\nवरील ओळीतील अलंकार कोणता ?', ['उपमा', 'अनुप्रास', 'उत्प्रेक्षा', 'यमक'], 0);
  PM('mr_varna', 2024, 4, '\'अलिकडे पाऊसाचे प्रमान खुप कमी झाल्याने वृक्षारोपण मोहिम राबवली पाहीजे.\'\nया वाक्यात अशुद्ध शब्द किती आहेत ?', ['सहा', 'पाच', 'सात', 'चार'], 0);
  PM('mr_varna', 2024, 5, 'मी विचारले तुम्ही देशावर प्रेम करता म्हणजे काय करता या वाक्यात किती विरामचिन्हे येतील ?', ['दोन', 'तीन', 'चार', 'पाच'], 1);
  PM('mr_shabd', 2024, 6, '\'भाकरी\' हा शब्द कोणत्या भाषेतून मराठी भाषेत आला आहे ?', ['तेलुगू', 'पोर्तुगीज', 'कानडी', 'फारसी'], 2);
  PM('mr_sahitya', 2024, 7, 'यशवंतराव चव्हाण यांचे आत्मचरित्र पुढीलपैकी कोणते ?', ['सह्याद्रीचे वारे', 'कऱ्हेचे पाणी', 'कृष्णाकाठ', 'कृष्णकमळ'], 2);
  PM('mr_sahitya', 2024, 8, 'प्रजासत्ताक दिनाच्या कार्यक्रमासाठी प्रमुख अतिथी म्हणून उपस्थित असलेल्या व्यक्तीस तुम्ही कोणते पत्र लिहिणार ?', ['अभिनंदन पत्र', 'निमंत्रण पत्र', 'आभार पत्र', 'तक्रार पत्र'], 2);
  PM('mr_sahitya', 2024, 9, 'अभंगांच्या ओळी व रचनाकार यांची विसंगत जोडी ओळखा.', ['निंबा कडूपण देत असे कोण। युक्षा गोडपण कवण करी॥ — संत बहिणाबाई', 'धरिला पंढरीचा चोर। गळां बांधोनिया दोर॥ — संत जनाबाई', 'ऐसे कैसे जाले भोंदू। कर्म करोनि म्हणती साधु॥ — संत तुकाराम', 'माझें माहेर पंढरी। सुखें नांदु भीमातीरीं॥ — संत निर्मळा'], 3);
  PM('mr_akalan', 2024, 10, P24poem + 'देवाने डोळे का मिटले असावेत ?', ['भक्तांचे स्मरण करण्यासाठी', 'झालेली जीवितहानी पाहून', 'मंदिरातील गीत-घोष श्रवणासाठी', 'जगज्जेत्यांचा विजय पाहून'], 1);
  PM('mr_akalan', 2024, 11, P24poem + 'कवितेतील \'प्रेषित\' या शब्दाचा अर्थ कोणता ?', ['सैतान', 'पराक्रम', 'स्फूर्ती', 'देवदूत'], 3);
  PM('mr_akalan', 2024, 12, P24poem + 'कवीच्या मते ईश्वराचा वास कोठे असतो ?', ['पराक्रमी, क्रूर व्यक्तींच्या ठायी', 'फक्त मंदिराच्या गाभाऱ्यात', 'प्रेमळ व क्षमाशील व्यक्तींच्या ठायी', 'दुर्जन व्यक्तींच्या ठायी'], 2);
  PM('mr_shabd', 2024, 13, 'खालील पर्यायांतून समानार्थी शब्दांची विसंगत जोडी ओळखा.', ['लतिका – कन्या', 'आदिम – मूळचा', 'आस्था – आपुलकी', 'फत्तर – दगड'], 0);
  PM('mr_mhani', 2024, 14, 'पुढीलपैकी भिन्न अर्थाचा वाक्प्रचार कोणता ?', ['धाबे दणाणणे', 'पोटात गोळा येणे', 'अंगाचा थरकाप उडणे', 'अंगाचा तिळपापड होणे'], 3);
  PM('mr_shabd', 2024, 15, 'विरुद्धार्थी शब्दांची अयोग्य जोडी कोणती ?', ['अनुरूप × विजोड', 'आवृत्त × परावृत्त', 'कोवळे × निबर', 'टवटवीत × मलूल'], 1);
  PM('mr_akalan', 2024, 16, P24pass + '\'व्यक्ती तितक्या प्रकृती\' या म्हणीचा अर्थ कोणता ?', ['सर्व व्यक्ती सारख्याच स्वभावाच्या असतात', 'व्यक्ती-व्यक्तींच्या आचारविचारात भिन्नता असते', 'सर्व व्यक्तींमध्ये साम्य असते', 'सर्व व्यक्तींची मनोवृत्ती भिन्न नसते'], 1);
  PM('mr_akalan', 2024, 17, P24pass + 'संवादात मतभेदाचे अवघड विषय टाळले जातात कारण :\n(अ) एकमेकांची मते ठाऊक असतात.\n(ब) हट्टी स्वभावाची जाणीव असते.\n(क) स्वाभिमानाची ठिकाणे माहीत असतात.', ['फक्त (अ) बरोबर', 'फक्त (ब) बरोबर', 'फक्त (अ), (क) बरोबर', '(अ), (ब), (क) बरोबर'], 3);
  PM('mr_akalan', 2024, 18, P24pass + 'उताऱ्यानुसार संवाद साधताना कोणती दक्षता घ्यावी ?', ['समोरच्या व्यक्तीचे मन दुखावले जाणार नाही याची', 'स्वतःचेच म्हणणे खरे करण्याची', 'नेहमी स्वहितास प्राधान्य देण्याची', 'समोरच्या व्यक्तींच्या दोषांकडे दुर्लक्ष करण्याची'], 0);
  PM('mr_jati', 2024, 19, '\'मामाने भाचीस बोलकी बाहुली आणली\'. या वाक्यातील विशेषणाचा प्रकार कोणता ?', ['गुणवाचक विशेषण', 'संख्यावाचक विशेषण', 'सार्वनामिक विशेषण', 'धातुसाधित विशेषण'], 3);
  PM('mr_jati', 2024, 20, '\'कर्नल संतोष महाडीक आपल्या तुकडीसह (अधोरेखित: सह) पुढे सरसावले\'. या वाक्यातील अधोरेखित शब्दाची जात ओळखा.', ['केवलप्रयोगी अव्यय', 'क्रियाविशेषण अव्यय', 'शब्दयोगी अव्यय', 'उभयान्वयी अव्यय'], 2);
  PM('mr_ling', 2024, 21, '\'आम्ही पूर्ण दिवस पाण्यात (अधोरेखित) डुंबलो.\' अधोरेखित शब्दाच्या विभक्तीचा कारकार्थ कोणता ?', ['कर्म', 'अधिकरण', 'करण', 'संप्रदान'], 1);
  PM('mr_ling', 2024, 22, 'पुढीलपैकी नपुंसकलिंगी नाम ओळखा :', ['फुगे', 'धागे', 'सोगे', 'वांगे'], 3);
  PM('mr_kal', 2024, 24, '\'शंकर सावकाराच्या कचाट्यात गवसू नये, म्हणून मी त्याला मदत केली.\'\nवरील वाक्याचा प्रकार ओळखा.', ['केवल', 'मिश्र', 'संयुक्त', 'आज्ञार्थी'], 1);
  PM('mr_varna', 2024, 25, 'पुढीलपैकी मूर्धन्य वर्ण कोणता ?', ['थ्', 'ळ्', 'ख्', 'स्'], 1);
  PM('mr_kal', 2024, 27, 'पुढीलपैकी अकर्मक कर्तरी प्रयोगाचे वाक्य कोणते ?', ['डोंगरावर हिरवेगार गवत उगवले होते.', 'पक्षी अंगणात दाणे टिपतात.', 'श्रावणीने नवीन पैठणी आणली.', 'ताईने अंगणात पानाफुलांची रांगोळी काढली.'], 0);
  PM('mr_shabd', 2024, 29, '\'गावावर आलेल्या भीतिदायक संकटाचा (अधोरेखित) गावकऱ्यांनी मिळून सामना केला.\'\nअधोरेखित शब्दसमूहास योग्य आलंकारिक शब्द कोणता ?', ['गंडांतर', 'इष्टापत्ती', 'हमरीतुमरी', 'पर्वणी'], 0);
  PM('mr_shabd', 2024, 30, 'पुढीलपैकी समूहदर्शक शब्दांची अयोग्य जोडी कोणती ?', ['मडक्यांची – उतरंड', 'प्रवाशांची – झुंबड', 'नाण्यांची – चवड', 'गवताचा – भारा'], 2);
  // ── 2021 (21 नोव्हें 2021, संच D, अंतरिम उत्तरसूची) ──
  const P21poem = 'कविता:\nकोपऱ्यासी गुणगुणत अन् अभंग / उभा केव्हाचा एक तो अपंग / भोवतीचा अंधार तो निमाला / हृदयी त्याच्या जणू जात आश्रयाला ॥ / जीभ झालेली ओरडून शोष / चार दिवसांचा त्यातही उपास / नयन थिजले थरथरती हातपाय / रूप दैन्याचे उभे मूर्त काय? ॥ / कीव यावी पण त्याची / जात उपहासुनि पसरला कराला / तोच येई कुणी परतुनी मजूर / बघुनि दीना त्या उधाणून ऊर ॥ / म्हणे राहिन दिन एक मी उपाशी / परी लाभू दे दोन घास यासी / खिसा ओतुनि तया ओंजळीत / चालू लागे तो दीनबंधू वाट\n\n';
  const P21pass = 'उतारा:\nमहात्मा जोतिबा फुले म्हणतात, ज्याचे मन सत्याने पवित्र झाले आहे, तो जगातील सर्वात पवित्र माणूस. ज्या मनुष्याला मनाच्या पावित्र्याचे महत्त्व कळत नाही, तो मनुष्य धरणीस भार ठरतो. निर्दोष आणि उद्योगी जीवन मनुष्याला आरोग्य नि संपत्ती देते. आळशी मनुष्य हा दुष्ट असतो. तो समाजाचा शत्रू बनतो. तो कधीही सुखी होत नाही. उद्योगी आणि शुद्ध चारित्र्याचा मनुष्य हा गरिबांचा वाली असतो. तो अनेकांना सुखी करतो. सत्यप्रेमी, निर्मळ मन आणि शांत हृदय यातून धैर्य निर्माण होते. धैर्यशील मनुष्य हालअपेष्टा सहन करतो, आणि संकटावर मात करतो.\n\n';
  PM('mr_akalan', 2021, 1, P21poem + 'या कवितेत कोणाचे वर्णन केले आहे ?', ['भाविकाचे', 'आजाऱ्याचे', 'अपंगाचे', 'मूर्तीचे'], 2);
  PM('mr_akalan', 2021, 2, P21poem + 'त्याचे हातपाय का थरथरत होते ?', ['आजारामुळे', 'उपासामुळे', 'दमल्यामुळे', 'भीक मागितल्याने'], 1);
  PM('mr_akalan', 2021, 3, P21poem + '\'दीनबंधू\' कोणास म्हटले आहे ?', ['भिकाऱ्यास', 'धनिकास', 'मजुरास', 'ईश्वरास'], 2);
  PM('mr_akalan', 2021, 4, P21poem + 'भिकाऱ्यास बघून मजुराने काय केले ?', ['त्याचा ऊर भरून आला.', 'भिकाऱ्याच्या ओंजळीत खिशातील सर्व पैसे टाकले.', 'आपले अन्न त्यास दिले.', 'त्याने त्यास शिव्या दिल्या.'], 1);
  PM('mr_sahitya', 2021, 5, '\'केशवसुत\' या टोपणनावाने लेखन करणाऱ्या साहित्यिकाचे नाव काय ?', ['प्र. के. अत्रे', 'कृ. के. दामले', 'रा. ग. गडकरी', 'वि. वा. शिरवाडकर'], 1);
  PM('mr_varna', 2021, 6, 'पुढील वाक्यात कोणते विरामचिन्ह असायला हवे ?\nताई म्हणाली, आज अजिंक्य किती छान बोलला!', ['?', '.', ';', '" "'], 3);
  PM('mr_sahitya', 2021, 7, 'धाकट्या भावाला राज्यस्तरीय निबंध स्पर्धेचे पहिले पारितोषिक मिळाले, त्याला लिहिलेले पत्र कोणत्या प्रकारचे असेल ?', ['चौकशी पत्र', 'अभिनंदन पत्र', 'तक्रार पत्र', 'मागणीपत्र'], 1);
  PM('mr_shabd', 2021, 8, '\'कोणत्याही प्रश्नाचे लगेच उत्तर देणारा\' या शब्दसमूहासाठी योग्य शब्द लिहा.', ['हजरजबाबी', 'वाचाळ', 'तोंडाळ', 'शब्दप्रभू'], 0);
  PM('mr_sahitya', 2021, 9, 'लेखक भालचंद्र नेमाडे यांना \'ज्ञानपीठ\' हा पुरस्कार केव्हा प्राप्त झाला ?', ['6 फेब्रुवारी 2015', '6 मार्च 2015', '6 जानेवारी 2015', '6 एप्रिल 2015'], 0);
  PM('mr_sahitya', 2021, 10, 'पंजाबातील घुमान येथे झालेल्या अखिल भारतीय मराठी साहित्य संमेलनाचे अध्यक्ष कोण ?', ['फ. मुं. शिंदे', 'नागनाथ कोत्तापल्ले', 'डॉ. सदानंद मोरे', 'मंगेश पाडगावकर'], 2);
  PM('mr_ling', 2021, 11, '\'सभा\' या शब्दाचे लिंग कोणते ?', ['स्त्रीलिंग', 'पुल्लिंग', 'नपुंसकलिंग', 'उभयलिंग'], 0);
  PM('mr_jati', 2021, 12, '\'तुम्ही स्वतःला काय समजता?\' यातील अधोरेखित सर्वनामाचा (तुम्ही, स्वतःला) प्रकार कोणता ?', ['पुरुषवाचक व आत्मवाचक', 'दर्शक व पुरुषवाचक', 'प्रश्नार्थक व आत्मवाचक', 'संबंधी व सामान्य सर्वनाम'], 0);
  PM('mr_akalan', 2021, 13, P21pass + 'जोतिबांच्या मते, जगातील सर्वात पवित्र माणूस कोणता ?', ['जो मनाने निर्मळ असतो.', 'ज्याचे मन सत्याने पवित्र झालेले असते.', 'जो सर्वांना आवडतो.', 'ज्याचे मन सत्यप्रेमी असते.'], 1);
  PM('mr_akalan', 2021, 14, P21pass + 'मनुष्याला आरोग्य व संपत्ती कशामुळे मिळते ?', ['निर्दोष व उद्योगी जीवनामुळे.', 'निर्दोष व समाधानी जीवनामुळे.', 'व्यायाम व व्यवसाय केल्याने.', 'दुसऱ्याला व्यवसायात मदत केल्याने.'], 0);
  PM('mr_akalan', 2021, 15, P21pass + 'आळशी मनुष्य कसा असतो ?', ['तो समाधानी असतो.', 'तो समाजाचा नायक असतो.', 'तो दुष्ट व समाजाचा शत्रू असतो.', 'तो आपला वेळ चैनीत घालवतो.'], 2);
  PM('mr_akalan', 2021, 16, P21pass + 'धैर्यशील माणूस कसा ओळखावा ?', ['जो दुसऱ्यांनाच फक्त धीर देतो.', 'तो धैर्यशील असल्याने लोकांना धैर्याचे महत्त्व पटवून देतो.', 'तो सत्यप्रेमी, निर्मळ व शांत मनाचा असतो.', 'जो सत्यप्रेमी असून स्वतःच्या धैर्यशीलतेचा समाजात प्रचार करतो.'], 2);
  PM('mr_shabd', 2021, 17, '\'टवटवीत\' शब्दाचा अचूक विरुद्धार्थी शब्द कोणता ?', ['सतेज', 'मलूल', 'निःसंदेह', 'कोरडे'], 1);
  PM('mr_varna', 2021, 18, 'आता थोड्याच वेळात कार्यक्रमाला सुरु करुया.\nया वाक्यातील चूक ओळखून दुरुस्ती सुचवा.', ['सुरु करुया - सुरु करु या.', 'कार्यक्रमाला - कार्यक्रम', 'वेळात - वेळेत', 'वाक्यात कोणतीही चूक नाही.'], 1);
  PM('mr_shabd', 2021, 19, '\'साखरवाडी\' या शब्दात खालीलपैकी कोणता शब्द नाही ?', ['साखर', 'सार', 'वडी', 'साडी'], 2);
  PM('mr_mhani', 2021, 20, '\'धूम ठोकणे\' या वाक्प्रचाराचा योग्य अर्थ कोणता ?', ['वेगाने धावणे', 'खूप मार देणे', 'कपडे धुणे', 'धो धो वाहणे'], 0);
  PM('mr_varna', 2021, 21, 'पुढीलपैकी कोणती रूपे \'र\' ची नाहीत ?', ['सर्व', 'सम्राट', 'राष्ट्र', 'यापैकी नाही'], 3);
  PM('mr_varna', 2021, 22, 'पुढीलपैकी अचूक शब्द कोणता ?', ['पुनर्वसन', 'पुर्नवसन', 'पुनवर्सन', 'पुनःवसन'], 0);
  PM('mr_jati', 2021, 23, 'पुढीलपैकी कोणत्या गटातील शब्द \'क्रियाविशेषण\' या शब्दजातीतील आहेत ?', ['अरेरे, शाब्बास', 'परंतु, म्हणून', 'आता, इकडे', 'करिता, साठी'], 2);
  PM('mr_jati', 2021, 24, 'पुढीलपैकी धातुसाधित विशेषणे कोणती ?', ['फळ-भाजी', 'वाहती नदी', 'थोडी पुस्तके', 'कोणता गाव'], 1);
  PM('mr_kal', 2021, 25, 'पुढीलपैकी कोणत्या वाक्यातील क्रियापद सकर्मक आहे ?', ['गवळी धार काढतो.', 'आंबा नासका निघाला.', 'मला घरी यावयास रात्र झाली.', 'सुनील उद्या पुण्याला जाईल.'], 0);
  PM('mr_sahitya', 2021, 26, 'मराठीतील आद्य गद्य ग्रंथ कोणता ?', ['विवेकसिंधु', 'लीळाचरित्र', 'ज्ञानेश्वरी', 'यापैकी नाही'], 1);
  PM('mr_kal', 2021, 27, 'पुढीलपैकी पूर्ण वर्तमानकाळाचे वाक्य कोणते ?', ['मधूने लाडू खाल्ला असेल.', 'मधूने लाडू खाल्ला होता.', 'मधू लाडू खातो.', 'मधूने लाडू खाल्ला आहे.'], 3);
  PM('mr_alank', 2021, 28, 'भुजंगप्रयात वृत्तातील गण कोणते ?', ['त, त, ज, ग, ग', 'य, य, य, य', 'त, भ, ज, ज, ग, ग', 'न, न, म, य, य'], 1);
  PM('mr_alank', 2021, 29, 'संत म्हणति \'सप्त पदे सहवासे सख्य साधुशी घडते\'. या ओळीतील अलंकार कोणता ?', ['यमक', 'अनुप्रास', 'उपमा', 'उत्प्रेक्षा'], 1);
  PM('mr_varna', 2021, 30, 'पुढीलपैकी ओष्ठ्य वर्ण कोणता ?', ['भ्', 'ल्', 'श्', 'ह'], 0);
  // ── 2017 (22 जुलै 2017, संच A, अंतिम उत्तरसूची; प्र. 32, 38 रद्द, 54 दोन उत्तरे, 46 चौकट-चित्र — वगळले) ──
  const P17pass = 'उतारा:\nकुठलाही ऋतू हा निसर्गाचा सोहळाच असतो, खेडयांमध्ये, लहान गावांत ऋतुपालट लगेच कळतो पाऊस संपला की त्यातला हुरहुरता ओलावा घेऊन शरदाचे चांदणे फुलायचे. दवात भिजलेली पहाट पांघरुनच दिवाळी सरायची त्या दवबिंदूंची शिरशिरी हवीहवीशी वाटत असतानाच थंडीचा काटा बोचायला लागला की. कळायचे हेमंती वारे वाहू लागल्याचे थंडीचा हा गारठून टाकणारा अनुभव माघापर्यंत पुरायचा आणि शिशिराने गिरकी घेतली की वसंताची कळी खुलायची. फाल्गुनी हवेत रंगांची उधळण व्हायची. खरंतर संक्रांतीपासूनच एक गंध भुरळ घालायचा. तो म्हणजे आम्रमोहोराचा गंध। मोहोरानं डवरलेली आंब्याची झाडं आणि त्यावर चाळणारं कोकिळकूजन ही देखील ऋतुबदलाची नांदीच!\nधगधगत्या ग्रीष्माआधीचा हा वसंत म्हणजे गंधवतीच्या सर्जनाचा बहर. गंधवती म्हणजे पृथ्वी, आपली काळी आई आणि सर्जन म्हणजे निर्मिती \'भरभरून देणे\' हा काळ्या आईचा गुणधर्मच आहे. सुगीचे दिवस आणि फाल्गुनातला उल्हास यांमुळे या दिवसांत मन वाऱ्यावर लहरत असतं ...... पतंगासारखं!\n(अधोरेखित शब्द: पहाट, हेमंती, शिशिराने, वसंताची, आम्रमोहोराचा)\n\n';
  const P17poem = 'कविता:\nवळणांवरूनी वळून वाहते / वेगाने ही पुढेही जाते / आढे सिंधूची तिला लागते / सरिता ही जल वाहून नेते। / तृषार्तांना करीत श्रांत / जोडत जाई स्वकीय आप्त / कोण हिला नच अपुले / अन् कुणीही नाही परके। / घमेंड नाही तिला अपुली / जरी सदैव ती जीवन देई / साऱ्यांचे नकोपण ती घेते / मलीन मात्र फक्त ती होते। / देणे हतुके ठावे तिजला / जगन्माता म्हणती तिला / जागा हो रे मानवा वेळीच / आर्त साद ती घालिते तुज।\n\n';
  PM('mr_akalan', 2017, 31, P17pass + 'वरील उताऱ्यासाठी योग्य शीर्षक पर्यायातून निवडा.', ['गंध मातीचा', 'पावसाळा', 'सणांचा महिमा', 'ऋतुबदल'], 3);
  PM('mr_akalan', 2017, 33, P17pass + 'पुढीलपैकी कोणता पर्याय हा वसंताची चाहूल देणारा नाही ?', ['आम्रमोहोराचा गंध', 'कोकिळकूजन', 'मोहोराने डवरलेली आंब्याची झाडं', 'गंधवतीच्या, सर्जनाचा बहर'], 3);
  PM('mr_akalan', 2017, 34, P17pass + 'पुढीलपैकी कोणत्या शब्दाचा पर्यायी शब्द उताऱ्यात आला आहे ?', ['प्रभात', 'वाट', 'सदन', 'सखा'], 0);
  PM('mr_ling', 2017, 35, 'पुढील वाक्यातील अधोरेखित शब्दाचे लिंग ओळखा.\nआकाशात विहरणारे पक्षी (अधोरेखित: पक्षी) पाहून मन आनंदून गेले.', ['उभयलिंग', 'नपुंसकलिंग', 'स्त्रीलिंग', 'पुल्लिंग'], 3);
  PM('mr_ling', 2017, 36, 'पुढीलपैकी एकवचन-अनेकवचन यांची अयोग्य जोडी निवडा.', ['धार - धारा', 'सतार - सतारी', 'गार - गारा', 'वार - वारा'], 3);
  PM('mr_shabd', 2017, 37, 'पुढील वाक्यातील अधोरेखित शब्दाचा समानार्थी असलेला शब्द पर्यायांतून निवडा.\nकठीण समय (अधोरेखित: समय) येता कोण कामास येतो।', ['अवघड', 'घडी', 'मदत', 'स्थळ'], 1);
  PM('mr_kal', 2017, 39, 'वाक्याचा प्रकार ओळखा.\n\'मुसळधार पाऊस झाला म्हणून दरड कोसळली\'', ['संयुक्त', 'मिश्र', 'केवल', 'प्रधान'], 0);
  PM('mr_varna', 2017, 40, 'पुढील वाक्यात आलेले चुकीचे विरामचिन्ह कोणते ?\nबाई म्हणाल्या, "पुढील पानांवरील उदाहरणे सोडवा- 5, 12, 19"', ['स्वल्पविराम', 'अवतरण चिन्ह', 'अपसारण चिन्ह', 'पूर्णविराम'], 2);
  PM('mr_jati', 2017, 41, 'अधोरेखित शब्दाची जात पर्यायांतून निवडा.\nकोण (अधोरेखित: कोण) आहे रे तिकडे?', ['विशेषण', 'सार्वनामिक विशेषण', 'सर्वनाम', 'क्रियापद'], 2);
  PM('mr_kal', 2017, 42, 'पुढील वाक्यातील क्रियापदाचा प्रकार कोणता ?\nरायबाने पोतेभर कैऱ्या आणल्या', ['शक्य', 'प्रयोजक', 'भावकर्तृक', 'सिद्ध'], 3);
  PM('mr_varna', 2017, 43, '\'नैर्ऋत्य\' या शब्दामधील वर्णांची संख्या किती ?', ['सात', 'सहा', 'चार', 'तीन'], 0);
  PM('mr_sahitya', 2017, 44, 'ज्यामध्ये भावना उत्स्फूर्तपणा यांना महत्त्व आहे असा पत्रप्रकार म्हणजे ........', ['निमंत्रणपत्र', 'चौकशीपत्र', 'नोकरीसाठी अर्ज', 'तक्रारअर्ज'], 0);
  PM('mr_shabd', 2017, 45, 'योग्य समूहदर्शक शब्द निवडा.\nघरभर पसरलेल्या मडक्यांची रखमाने ........ रचली.', ['ढीग', 'थप्पी', 'उतरंड', 'चळत'], 2);
  PM('mr_kal', 2017, 47, '\'सगळे एकाच वेळी कसे येतील?\' या वाक्यातील काळ ओळखा.', ['रीति भविष्यकाळ', 'साधा भविष्यकाळ', 'अपूर्ण भविष्यकाळ', 'रीति भूतकाळ'], 1);
  PM('mr_shabd', 2017, 48, '\'मोफत पाणी मिळण्याची सोय\' या शब्दसमूहासाठी योग्य शब्द पर्यायांतून निवडा.', ['पाणवण', 'धरण', 'जलवाहिनी', 'पाणपोई'], 3);
  PM('mr_jati', 2017, 49, 'पुढीलपैकी कोणता पर्याय \'शब्दयोगी अव्यय\' नाही ?', ['सबब', 'कडे', 'मागे', 'समोर'], 0);
  PM('mr_kal', 2017, 50, '\'ज्याला जे जे हवे; त्याला ते ते मिळे देवा\' या वाक्याचा प्रकार ओळखा.', ['विध्यर्थ', 'आज्ञार्थ', 'संकेतार्थ', 'नकारार्थ'], 1);
  PM('mr_sandhi', 2017, 51, 'पुढीलपैकी कोणता पर्याय उपसर्ग नाही ?', ['यथा', 'आ', 'प्रति', 'कार'], 3);
  PM('mr_sahitya', 2017, 52, 'पुढीलपैकी कोणत्या संतांची रचना \'भारूड\' म्हणून प्रसिद्ध आहे ?', ['संत एकनाथ', 'संत तुकाराम', 'संत ज्ञानेश्वर', 'संत नामदेव'], 0);
  PM('mr_mhani', 2017, 53, '\'सरकारी आदेशाची ........ तिला चांगलेच महागात पडले\'', ['हस्तक्षेप करणे', 'विडा उचलणे', 'पायमल्ली करणे', 'राम म्हणणे'], 2);
  PM('mr_sahitya', 2017, 55, '\'बनगरवाडी\' या पुस्तकाचे लेखक पुढीलपैकी कोण ?', ['प्र. के. अत्रे', 'पुरुषोत्तम देशपांडे', 'व्यंकटेश माडगूळकर', 'ग. दि. माडगूळकर'], 2);
  PM('mr_shabd', 2017, 56, 'पुढीलपैकी वेगळ्या अर्थाचा शब्द कोणता ?', ['दुहिता', 'सुता', 'कन्या', 'सरिता'], 3);
  PM('mr_akalan', 2017, 57, P17poem + 'कवितेमध्ये कोणाचे वर्णन केले आहे ?', ['समुद्र', 'नदी', 'पृथ्वी', 'मानव'], 1);
  PM('mr_akalan', 2017, 58, P17poem + 'सरिता मलीन का होते ?', ['ती रानावनांतून वाहत येते', 'ती वेगाने वाहते', 'ती सर्वांना जल देते', 'ती सर्वांचे \'नकोपण\' घेते'], 3);
  PM('mr_akalan', 2017, 59, P17poem + 'पुढीलपैकी कोणत्या शब्दाचा पर्यायी शब्द कवितेत आलेला नाही ?', ['नम्र', 'समुद्र', 'नीर', 'नातलग'], 0);
  PM('mr_akalan', 2017, 60, P17poem + 'पुढीलपैकी कोणता पर्याय कवितेतील वर्णनाशी जुळणारा नाही ?', ['नदी वेगाने वाहत पुढे जाते', 'नदी सर्वांशी सारखेपणाने वागते', 'नदीला स्वतःबद्दल घमेंड आहे', 'नदीला केवळ देणेच माहीत आहे'], 2);
  // ── 2013 (15 डिसें 2013, संभाव्य उत्तरसूची) ──
  const P13pass = 'उतारा:\nफ्रेंच माणूस आपल्या स्वतःच्या भाषेवर बेहद प्रेम करतो. भाषा ही त्याची प्राणसखीच ! तो जगतो किंवा झुरतो ते तिच्यासाठी ! \'हिचे पुत्र आम्ही, हिचे पांग फेडू\' असे तो केवळ कवितेत म्हणत नाही तर तिच्या संवर्धनासाठी आणि प्रसारासाठी तो मिशनरी वृत्तीने झटतो आणि प्रसंगी झगडतोही ! एखादा नवीन शब्द शब्दकोशात समाविष्ट करून घ्यायचा असेल, तर त्यासाठी सर्वोच्च फ्रेंच अकादमीची मान्यता मिळवावी लागते. सर्व प्रकारच्या अग्निपरीक्षांतून पार पडल्यानंतरच त्या शब्दाला शब्दकोशात मानाचं स्थान मिळतं.\nभाषा हे संपर्काचं एक साधन आहे, तेव्हा भाषेच्या अभिमानानं माणसानं माथेफिरू होऊ नये हे खरं आहे, परंतु त्याचबरोबर भाषा ही समाजपुरुषाच्या जीवनाला चेतना देणाऱ्या रक्तासारखी आहे. ती दूषित होणार नाही, याकडेही लक्ष पुरविणं आवश्यक आहे.\nफ्रेंचाप्रमाणे जर्मन लोकांनाही आपल्या भाषेविषयी प्रेम आहे. आपली भाषा इतरांनी शिकावी म्हणून त्यांनी जगभर केंद्रे काढली आहेत, परंतु त्याचबरोबर अन्य भाषांवरही त्यांचं प्रेम आहे. जर्मन पंडितांचं संस्कृत भाषेवरचं प्रेम सर्वज्ञात आहे. संस्कृतचा अभ्यास भारतापेक्षा जर्मनीत अधिक होत असावा.\n\n';
  const P13poem = 'कविता:\nपीक खुशीत डोलतंया भारी, / भरला आनंद समदया शिवारी. / बगून पाचूचं रान, / आमचं हरपलं देहभान. / आज रानाची शोभा न्यारी.... / आल्या सरसर भुईवर धारा, / ताप मातीचा सरला सारा. / समदं शिवार फुलून आलं, / बगून मन हे भुलून गेलं. / गेल्या भुलून दिशाही चारी..... / दाट पिकांनी सजली शेतं, / पीक मजेत गिरकी घेतं. / गार वारं हे झुळ्झुळ व्हातं, / पानापानांत गाणी गातं. / गाती पानात पाकरं ही सारी.... / काळ्या आईची कराया पूजा, / राबराबला शेतकरी राजा. / ऊनातानात घाम त्यानं शिपला, / मळा मोत्यांचा मातीत पिकला. / आली सोन्याची दौलत दारी.....\n\n';
  PM('mr_akalan', 2013, 31, P13pass + 'भाषेला लेखकाने कोणती उपमा दिली आहे ?', ['माथेफिरू माणसाची', 'समाजपुरुषाची', 'समाजपुरुषाला चेतना देणाऱ्या रक्ताची', 'दूषित रक्ताची'], 2);
  PM('mr_akalan', 2013, 32, P13pass + 'भाषेच्या संवर्धनासाठी आणि प्रसारासाठी झटणारा माणूस लेखकाला कोणत्या देशात भेटला ?', ['भारत', 'जर्मनी', 'इंग्लंड', 'फ्रान्स'], 3);
  PM('mr_akalan', 2013, 33, P13pass + 'जर्मन पंडितांचं अन्य कोणत्या भाषेवर प्रेम आहे ?', ['जर्मनी', 'संस्कृत', 'फ्रेंच', 'इंग्रजी'], 1);
  PM('mr_akalan', 2013, 34, P13pass + 'आपली भाषा इतरांनी शिकावी म्हणून जगभर प्रसार करणारा देश कोणता ?', ['जर्मनी', 'फ्रान्स', 'इंग्लंड', 'भारत'], 0);
  PM('mr_sahitya', 2013, 35, 'महानायक, संभाजी, पानिपत या कादंबऱ्यांचे लेखन कोणी केले आहे ?', ['रणजित देसाई', 'विश्वास पाटील', 'शंकर पाटील', 'शिवाजी सावंत'], 1);
  PM('mr_kal', 2013, 36, '"रोज कुठल्यातरी फॅक्टरीतला पाचचा भोंगा वाजत असे." या वाक्याचा काळ ओळखा.', ['रिती वर्तमानकाळ', 'रिती भविष्यकाळ', 'रिती भूतकाळ', 'अपूर्ण भूतकाळ'], 2);
  PM('mr_kal', 2013, 37, '"आपला आशीर्वाद असावा." या वाक्याचा प्रकार कोणता ?', ['संकेतार्थी', 'स्वार्थी', 'आज्ञार्थी', 'विध्यर्थी'], 3);
  PM('mr_shabd', 2013, 38, '\'विद्वान\' हा शब्द खालीलपैकी कोणत्या प्रकारचा आहे ?', ['देशी', 'परभाषीय', 'तत्सम', 'तद्भव'], 2);
  PM('mr_kal', 2013, 39, '"सहलीस जाताना कात्रजजवळ उजाडले." या वाक्यातील प्रयोग ओळखा.', ['भावकर्तरी', 'भावे', 'कर्मणी', 'कर्तरी'], 0);
  PM('mr_alank', 2013, 40, '\'म - स - ज - स - त - त - ग\' हे कोणत्या वृत्ताचे गण आहेत ?', ['नववधू', 'भुजंग प्रयात', 'शार्दूलविक्रीडित', 'इंद्रवज्रा'], 2);
  PM('mr_sandhi', 2013, 41, 'पुढीलपैकी संधी विग्रहाच्या नियमानुसार गटात न बसणारा शब्द कोणता ?', ['दुष्काळ', 'दुर्जन', 'निष्कारण', 'निष्फळ'], 1);
  PM('mr_sahitya', 2013, 42, 'नागनाथ कोत्तापल्ले यांच्या पुढीलपैकी कोणत्या साहित्यकृतीला राज्यशासनाचा पुरस्कार प्राप्त झाला आहे ?', ['मूड्स', 'राजधानी', 'गांधारीचे डोळे', 'जोतिपर्व'], 0);
  PM('mr_varna', 2013, 43, 'पुढीलपैकी अशुद्ध शब्द ओळखा.', ['नाविन्य', 'प्रतिक्षागृह', 'परीक्षा', 'आध्यात्मिक'], 0);
  PM('mr_varna', 2013, 44, 'जयंताने मध्येच विचारले, \'कोण होते ?\' या वाक्यात किती विरामचिन्हे आली आहेत ?', ['1', '2', '3', '4'], 2);
  PM('mr_shabd', 2013, 45, 'पुढील शब्दाचा समानार्थी नसलेला शब्द ओळखा.\n\'अश्व\'', ['वारू', 'हय', 'तुरंग', 'शाखामृग'], 3);
  PM('mr_akalan', 2013, 46, P13poem + 'शेतकरी काळ्या आईची पूजा करतो म्हणजे काय करतो ?', ['शेतात कष्ट करतो.', 'काळ्या आईची ओटी भरतो.', 'रानात पूजा करतो.', 'शेतीला आई मानतो.'], 0);
  PM('mr_akalan', 2013, 47, P13poem + 'शेतातील पिके पाहून कोणाचे देहभान हरपते ?', ['निसर्गाचे', 'पावसाचे', 'शेतकऱ्याचे', 'वाऱ्याचे'], 2);
  PM('mr_akalan', 2013, 48, P13poem + 'कवितेतील \'मोत्यांचा मळा\' या शब्दाचा समर्पक अर्थ काय ?', ['पाखरे', 'झरा', 'शेतातील पीक', 'संपत्ती'], 2);
  PM('mr_akalan', 2013, 49, P13poem + 'कवितेत कोणत्या अनमोल हरित रंगदर्शक रत्नाचे नाव आले आहे ?', ['पाचू', 'मोती', 'सोने', 'माणिक'], 0);
  PM('mr_shabd', 2013, 50, '\'जहाल\' या शब्दाचा योग्य विरुद्धार्थी शब्द शोधा.', ['उग्र', 'तिखट', 'मवाळ', 'जलाल'], 2);
  PM('mr_mhani', 2013, 51, 'पुढील म्हण पूर्ण करा - \'पदरी पडले झोंड, ........\'', ['हासून केले गोड', 'रडून केले खोंड', 'हसत झेलली धोंड', 'मारुन केले गोड'], 0);
  PM('mr_sandhi', 2013, 52, 'ज्या सामासिक शब्दात दोन्ही पदे महत्त्वाची नसून त्यातून तिसऱ्याच पदाचा बोध होतो, असा समास कोणता ?', ['अव्ययीभाव', 'बहुव्रीही', 'द्वंद्व', 'तत्पुरुष'], 1);
  PM('mr_jati', 2013, 53, 'पुढीलपैकी भाववाचक नसलेले नाम शोधा.', ['भव्यता', 'सौंदर्य', 'दातृत्व', 'स्वतंत्र'], 3);
  PM('mr_alank', 2013, 54, 'साधर्म्यावर आधारित आणि वैधर्म्यावर आधारित असे भेद कोणत्या अलंकारात पडतात ?', ['दृष्टान्त', 'स्वभावोक्ती', 'अनन्वय', 'चेतनागुणोक्ती'], 0);
  PM('mr_ling', 2013, 55, 'पुढीलपैकी निश्चितपणे पुरुषवाचक शब्द ओळखा.', ['क्लास', 'कंपनी', 'ट्रंक', 'पेन्सिल'], 0);
  PM('mr_ling', 2013, 56, 'पुढीलपैकी निश्चितपणे एकवचनी शब्द ओळखा.', ['घरे', 'लिंबे', 'फोटो', 'पिले'], 2);
  PM('mr_ling', 2013, 57, 'पुढील वाक्यातील नाम कोणत्या विभक्तीत आहे ?\n"मुलांनी आज्ञा पाळावी."', ['चतुर्थी अनेकवचनी', 'द्वितीया अनेकवचनी', 'षष्ठी अनेकवचनी', 'तृतीया अनेकवचनी'], 3);
  PM('mr_sahitya', 2013, 58, 'नोकरीसाठी केलेला अर्ज हा कोणत्या पत्रलेखनाचा प्रकार आहे ?', ['तक्रार अर्ज', 'मागणी अर्ज', 'कौटुंबिक पत्र', 'व्यावसायिक पत्र'], 3);
  PM('mr_varna', 2013, 59, 'पुढीलपैकी कठोर व्यंजन कोणते ?', ['च्', 'ग्', 'ड्', 'द्'], 0);
  PM('mr_ling', 2013, 60, 'पुढील वाक्यात किती नामांमध्ये सामान्यरूपामुळे बदल झाला आहे ?\nशिक्षकांनी मुलांना शाबासकी दिली.', ['एक', 'दोन', 'तीन', 'चार'], 1);
  // ── 2014 व 2016: अधिकृत उत्तरसूची PDF मध्ये नाही → उत्तर व्याकरण-नियम/उताऱ्यावरून; शंका असलेले (2014-43, 2014-55) वगळले ──
  const PN = (les, y, n, q, o, k) => PYQ.push([les, `TET ${y} · प्र. ${n} (उत्तर नियमानुसार)`, q, o, k]);
  const P14pass = 'उतारा:\nआजच्या काळात सामाजिक व आर्थिक विकासाचे साधन म्हणून शिक्षणाकडे पाहिले जाते. व्यक्ती व समाजात परिवर्तन घडवणारेही ते एक साधन मानले जाते. बर्ट्रान्ड रसेलनाही असेच वाटत होते, की शिक्षणाने व्यक्ती बदलेल आणि व्यक्ती बदलली की समाजही बदलेल. प्रारब्धवादी समाजव्यवस्थेला परिवर्तन कधीही मान्य नसते. स्थितिशीलता ही तिची आदिप्रेरणा असते. आधुनिक काळातील गतिमानता या स्थितिशीलतेला हादरा देते. गतिमानता हे आधुनिक काळाचे मानचिन्ह आहे. त्याचा परिणाम शिक्षणासारख्या एका महत्त्वाच्या घटकावरही झाला. डॉ. बाबासाहेब आंबेडकरांनी शिक्षण हे सामाजिक जाणिवा निर्माण करण्याचे साधन मानले.\nशिक्षण हे माणसाला विचार देते. त्याच्या बुद्धीची जोपासना करते. त्याच्या अस्तित्वाची त्याला जाणीव करून देते. अस्तित्वाची जाणीव ही मानवी जीवनातील मूलभूत जाणीव आहे. डॉ. बाबासाहेब, तिचे महत्त्व पटवून देताना म्हणतात की, उपासमारीने शरीराचे पोषण कमी झाल्यास माणूस बलहीन होऊन अल्पायुषी होतो, तसेच शिक्षणाच्या अभावी तो निर्बुद्ध राहिल्यास जीवंतपणी दुसऱ्याचा गुलाम होतो.\n\n';
  const P14poem = 'कविता:\nओढाळ वासरू रानी आले फिरू / कळपाचा घेरू सोडूनिया । / कानामध्ये वारे भरुनिया न्यारे / फेर धरी फिरे रानोमाळ । / मोकाट मोकाट अफाट अफाट / वाटेल ती वाट धावू लागे । / विसरुनी भान भूक नि तहान / पायाखाली रान घाली सारे । / थकूनिया खूप सरता हुरूप / आठवे कळप तयालागी । / फिरू जाता मागे दूर जाऊ लागे / आणखीच भागे भटकत । / पडता अंधार लागले हंबरू / माय ! तू लेकरू शोधू येई !\n\n';
  PN('mr_akalan', 2014, 31, P14pass + 'आधुनिक काळाचे मानचिन्ह कोणते ?', ['परिवर्तन', 'स्थितिशीलता', 'गतिमानता', 'प्रारब्ध'], 2);
  PN('mr_akalan', 2014, 32, P14pass + 'मानवी जीवनातील मूलभूत जाणीव कोणती ?', ['बुद्धीची जोपासना', 'अस्तित्वाची जाणीव', 'शिक्षणाची जाणीव', 'शरीराचे पोषण'], 1);
  PN('mr_akalan', 2014, 33, P14pass + 'शिक्षण हे खालीलपैकी कोणत्या प्रकारचे साधन नाही ?', ['स्थितिशीलतेचे', 'सामाजिक व आर्थिक विकासाचे', 'व्यक्ती व सामाजिक परिवर्तनाचे', 'सामाजिक जाणिवा निर्माण करण्याचे'], 0);
  PN('mr_akalan', 2014, 34, P14pass + 'शिक्षणाच्या अभावी माणूस काय होईल ?', ['प्रारब्धवादी', 'अल्पायुषी', 'परिवर्तनवादी', 'दुसऱ्याचा गुलाम'], 3);
  PN('mr_shabd', 2014, 35, '\'ग्राह्य\' शब्दाचा विरुद्धार्थी शब्द कोणता ?', ['त्याज्य', 'स्वीकारार्ह', 'गृहित', 'घेण्यास योग्य'], 0);
  PN('mr_kal', 2014, 36, '"माधव भित्रा नाही." या वाक्याचे अर्थ न बदलता होणारे होकारार्थी वाक्य कोणते ?', ['माधव भित्रा आहे.', 'माधव शूर आहे.', 'माधव शूर नाही, असे नाही.', 'माधव भ्याड आहे.'], 1);
  PN('mr_ling', 2014, 37, '\'पिसू\' या शब्दाचे योग्य अनेकवचन कोणते ?', ['पिसूवा', 'पिसे', 'पिसवा', 'पिसा'], 2);
  PN('mr_kal', 2014, 38, 'पुढीलपैकी कोणत्या वाक्यातील क्रियापद सकर्मक आहे ?', ['मी रस्त्यात पडलो.', 'आरोही लाडू खाते.', 'आज भाऊबीज आहे.', 'सुनील उदया जाईल.'], 1);
  PN('mr_mhani', 2014, 39, '\'डोंगराएवढी हाव, तिळाएवढी धाव\' या म्हणीचा योग्य अर्थ कोणता ?', ['खूप हाव असणे', 'महत्त्वाकांक्षा असणे', 'महत्त्वाकांक्षा मोठी पण ती पूर्ण करण्याची कुवत नसणे', 'डोंगर व तिळाची तुलना करणे'], 2);
  PN('mr_jati', 2014, 40, '"कोणी कोणास हसू नये." या वाक्यातील अधोरेखित (कोणी, कोणास) सर्वनामाचा प्रकार कोणता ?', ['प्रश्नार्थक', 'दर्शक', 'संबंधी', 'अनिश्चित'], 3);
  PN('mr_jati', 2014, 41, 'पुढीलपैकी गुणविशेषणाचे उदाहरण कोणते ?', ['सर्व मुली', 'खूप लोक', 'काळा कुत्रा', 'दोन्ही भाऊ'], 2);
  PN('mr_kal', 2014, 42, '"सारे बळ एकवटून त्याने आकाशात झेप घेतली." या वाक्याचा काळ ओळखा.', ['साधा भूतकाळ', 'साधा वर्तमानकाळ', 'पूर्ण भविष्यकाळ', 'पूर्ण वर्तमानकाळ'], 0);
  PN('mr_sandhi', 2014, 44, 'पुढीलपैकी प्रत्यय जोडून तयार झालेला शब्द ओळखा.', ['उपहार', 'अवजड', 'प्रतिकार', 'झुबकेदार'], 3);
  PN('mr_shabd', 2014, 45, '\'पती\' चा समानार्थी शब्द ओळखा.', ['कांता', 'भर्ता', 'दारा', 'जाया'], 1);
  PN('mr_akalan', 2014, 46, P14poem + 'वासरू केव्हा हंबरू लागले ?', ['मोकाट धावताना', 'भूक तहान लागल्यावर', 'अंधार पडू लागल्यावर', 'थकल्यानंतर'], 2);
  PN('mr_akalan', 2014, 47, P14poem + 'वासरू कळपातून कुठे गेले ?', ['रानात', 'भरकटत दूर', 'गायीकडे', 'गोठ्यात'], 1);
  PN('mr_akalan', 2014, 48, P14poem + 'कवितेतील \'ओढाळ\' शब्दाचा अर्थ काय ?', ['बंदिस्त', 'उनाड', 'मोकळा', 'उत्साही'], 1);
  PN('mr_akalan', 2014, 49, P14poem + 'खूप थकल्यानंतर वासराला कशाची आठवण झाली ?', ['भुकेची', 'तहानेची', 'गायीची', 'कळपाची'], 3);
  PN('mr_varna', 2014, 50, 'पुढीलपैकी शुद्ध शब्द ओळखा.', ['चालिरिति', 'चालीरीती', 'चालीरिती', 'चालीरिति'], 1);
  PN('mr_shabd', 2014, 51, 'पुढीलपैकी अर्थाच्या दृष्टीने गटात न बसणारा शब्द ओळखा.', ['घमेंड', 'गर्व', 'डौलदारपणा', 'अहंता'], 2);
  PN('mr_shabd', 2014, 52, '\'कोणालाही कळू न देता\' या शब्दसमूहासाठी योग्य शब्द कोणता ?', ['बिनतक्रार', 'बिनबोभाट', 'बिनधोक', 'बिनधास्त'], 1);
  PN('mr_mhani', 2014, 53, '"बँकेतील हिशोबात गडबड झाल्याचे मॅनेजरला कळल्याने तेथील कारकुनाने ........" योग्य वाक्प्रचार वापरून वाक्य पूर्ण करा.', ['तोंड घशी पाडणे', 'तोंडात शेण घालणे', 'तोंड काळे करणे', 'तोंडचे पाणी पळणे'], 3);
  PN('mr_jati', 2014, 54, '"तिने पतीला मोठ्या पानावर आंबोळ्या वाढल्या." या वाक्यातील अधोरेखित (पानावर — \'वर\') अव्यय कोणत्या प्रकारचे आहे ?', ['क्रियाविशेषण', 'उभयान्वयी', 'शब्दयोगी', 'केवलप्रयोगी'], 2);
  PN('mr_sahitya', 2014, 56, '1998 साली परळी वैजनाथ येथे भरलेल्या 71 व्या साहित्य संमेलनाचे अध्यक्ष कोण होते ?', ['द. मा. मिरासदार', 'वि. द. घाटे', 'मारुती चितमपल्ली', 'ना. सं. इनामदार'], 0);
  PN('mr_sahitya', 2014, 57, 'मराठी भाषेतील \'आद्य चरित्रकार\' म्हणून कोण ओळखले जाते ?', ['चक्रधर स्वामी', 'म्हाइंभट', 'नागदेवाचार्य', 'आऊसा'], 1);
  PN('mr_ling', 2014, 58, 'पुढीलपैकी पुल्लिंगी शब्द ओळखा.', ['ग्रंथ', 'पोथी', 'पुस्तक', 'वही'], 0);
  PN('mr_sahitya', 2014, 59, '\'केशवकुमार\' या टोपणनावाने लेखन करणाऱ्या लेखकांचे नाव काय ?', ['प्र. के. अत्रे', 'कृ. के. दामले', 'रा. ग. गडकरी', 'वि. वा. शिरवाडकर'], 0);
  PN('mr_varna', 2014, 60, 'पुढीलपैकी कोणता वर्ण कठोर वर्ण आहे ?', ['प्', 'ब्', 'भ्', 'ध्'], 0);

  const P16pass = 'उतारा:\nमहत्त्वाकांक्षा हा तर तरुणांचा स्थायिभाव ! मी मोठा होईन, परिस्थितीच्या डोक्यावर पाय ठेवून मी तिला वाकविन. ही तरुणाची उभारीची ऊर्मी असते. निर्भयता म्हणजे तरुणाच्या जीवनसंगीतातल्या सगळ्यात उंच स्वर. \'भय\' हा या स्वराचा फुटलेला चिरका आवाज ! चिरका आवाज कोणाला कधीतरी आवडेल का ? जग उंच स्वराची तान एकायला उत्सुक असतं, चिरका आवाज नाही.\nअभिमान असतो तारुण्याचा आत्मा ! ज्या माणसात श्रद्धा नाही तो माणूस नाही आणि ज्या तरुणात अभिमान नाही तो तरुण नाही. माणूस हा आपल्या श्रद्धांचा नेहमीच अभिमान बाळगतो. त्यांच्यासाठी प्रसंगी प्राण द्यायला तयार असावं लागतं आणि औदार्य म्हणजे तर तरुणाचा अलंकार ! आपल्या शक्तीचा इतर दुर्बलांच्या संरक्षणासाठी केलेला वापर आपण जगून इतरांना जगविण्याचं अमोल साधन !\n\n';
  const P16poem = 'कविता:\nउडूनी प्रभावीत ती मधमाशी / जाते की मध मिळवायासी ॥ / थेंबे थेंबे साठवि त्यासी / उद्योगी मोठी ॥१॥ / आळस तिजला ठाऊक नाही / सर्व दिवस ती खपते पाही ॥ / थंडी ऊन म्हणेना काही / उद्योगी मोठी ॥२॥ / गोड गोड मध निपटुनी घेते । / थोडा म्हणूनी मुळी न रुसते ॥ / साठवुनी ती जपुनि ठेवते / उद्योगी मोठी ॥३॥ / थोडाही गुण मिळता घ्यावा / साठा त्याचा नित्य करावा ॥ / कोणालाही तो शिकवावा / ठेवा हे चित्ती ॥४॥\n\n';
  PN('mr_akalan', 2016, 31, P16pass + 'तरुणांकडे कोणत्या गुणांचा ठेवा असावा ?', ['महत्त्वाकांक्षा', 'निर्भयता', 'श्रद्धा', 'महत्त्वाकांक्षा, निर्भयता, श्रद्धा'], 3);
  PN('mr_akalan', 2016, 32, P16pass + 'या उताऱ्यातील तरुणांना कोणती ऊर्मी असते ?', ['दुर्बलांच्या संरक्षणाची', 'निरर्थक अभिमानाची', 'परिस्थितीला वाकविण्याची', 'निसर्गावर मात करण्याची'], 2);
  PN('mr_akalan', 2016, 33, P16pass + 'जग काय एकायला उत्सुक असतं ?', ['उंच स्वराची तान', 'चिरका आवाज', 'ऊर्मी', 'अभिमान'], 0);
  PN('mr_akalan', 2016, 34, P16pass + 'तरुणांचा अलंकार कोणता सांगितला आहे ?', ['अभिमान', 'स्थायिभाव', 'औदार्य', 'आत्मा'], 2);
  PN('mr_shabd', 2016, 35, '\'गैरहजेरी\' शब्दाचा समानार्थी शब्द कोणता ?', ['बेरोजगार', 'अनुदिनी', 'अनुपस्थिती', 'बेपर्वा'], 2);
  PN('mr_kal', 2016, 36, '"एक हजार रुपये ही देखील मोठी रक्कम आहे" या वाक्याचे अर्थ न बदलता नकारार्थी वाक्य कोणते ?', ['एक हजार रुपये फार मोठी रक्कम नाही.', 'एक हजार रुपये ही काही लहान रक्कम नाही.', 'एक हजार रुपयाला आज कवडीची किंमत नाही.', 'एक हजार रुपयात आज किराणा देखील होत नाही.'], 1);
  PN('mr_ling', 2016, 37, '\'रोपटे\' या शब्दाचे अनेकवचन कोणते ?', ['रोपटे', 'रोपे', 'रोपटी', 'रोपटं'], 2);
  PN('mr_kal', 2016, 38, 'पुढीलपैकी कोणत्या वाक्यात सकर्मक क्रियापद आहे ?', ['आज भाऊबीज आहे.', 'अजिंक्य उदया नागपूरला जाईल.', 'काल खूप पाऊस पडला.', 'अबोली निबंध लिहिते.'], 3);
  PN('mr_mhani', 2016, 39, '\'अति शहाणा त्याचा बैल रिकामा\' या म्हणीचा योग्य अर्थ कोणता ?', ['खूप हुशारीने फायदा होतो.', 'आपल्या ऐपतीनुसार खर्च करावा.', 'वाजवीपेक्षा जास्त शहाणपण नुकसानकारक ठरते.', 'अति हुशार माणसाची कोणतीही गोष्ट विकल्या जाते.'], 2);
  PN('mr_jati', 2016, 40, '\'मी स्वतः त्याला पाहिले.\' या वाक्यातील अधोरेखित (स्वतः) सर्वनामाचा प्रकार कोणता ?', ['प्रश्नार्थक', 'संबंधी', 'आत्मवाचक', 'दर्शक'], 2);
  PN('mr_jati', 2016, 41, 'पुढीलपैकी गुणविशेषणाचे उदाहरण कोणते ?', ['गोड केळी', 'वीस आंबे', 'तिप्पट अंतर', 'चार चाकी'], 0);
  PN('mr_shabd', 2016, 42, '\'खग\'चा समानार्थी शब्द कोणता ?', ['भूगोल', 'खगोल', 'पक्षी', 'अंतराळ'], 2);
  PN('mr_kal', 2016, 43, '\'पृथ्वी सूर्याभोवती फिरते\' या वाक्याचा काळ कोणता ?', ['साधा वर्तमानकाळ', 'अपूर्ण वर्तमानकाळ', 'पूर्ण वर्तमानकाळ', 'भविष्यकाळ'], 0);
  PN('mr_varna', 2016, 44, '"हो ! जेवल्यानंतर मी सर्व गोष्टी वाचून टाकणार आहे." या वाक्यात किती विरामचिन्हे आली आहेत ?', ['4', '3', '2', '5'], 1);
  PN('mr_ling', 2016, 45, 'पुढीलपैकी योग्य सामान्यरूप ओळखा.', ['फडक्यांना', 'फडकेला', 'फडकीला', 'फडकेली'], 0);
  PN('mr_akalan', 2016, 46, P16poem + 'मधमाशी आपणास कोणत्या गोष्टींचा साठा करण्याची शिकवण देते ?', ['गुणांचा', 'कामाचा', 'धनाचा', 'मधाचा'], 0);
  PN('mr_akalan', 2016, 47, P16poem + 'मधमाशी दिवसभर काय करते ?', ['मध पिते', 'कष्ट करते', 'विश्रांती घेते', 'मध विकते'], 1);
  PN('mr_akalan', 2016, 48, P16poem + 'मधमाशीच्या अंगी कोणता गुण आहे ?', ['खादाडपणा', 'सुस्तपणा', 'उद्योगीपणा', 'आळशीपणा'], 2);
  PN('mr_akalan', 2016, 49, P16poem + '\'संचय करणे\' यासाठी कोणता समानार्थी शब्द कवितेत आला आहे ?', ['संचित करणे', 'जमवणे', 'निपटून घेणे', 'साठवणे'], 3);
  PN('mr_varna', 2016, 50, 'पुढीलपैकी शुद्ध शब्द कोणता ?', ['वाङ्मय', 'वांगमय', 'वाक्मय', 'वांडमय'], 0);
  PN('mr_shabd', 2016, 51, 'पुढीलपैकी अर्थाच्या दृष्टीने गटात न बसणारा शब्द ओळखा.', ['नेता', 'नायक', 'म्होरक्या', 'गुंडा'], 3);
  PN('mr_mhani', 2016, 52, 'भूकंपग्रस्त भागात नेमका सापडल्याने सुटकेसाठी कोणती गोष्ट करावी हे न सुचल्याने (अधोरेखित) मी दुर्दैवाच्या कचाटात सापडलो.\nअधोरेखित शब्दसमूहासाठी योग्य तो वाक्प्रचार कोणता ?', ['पोपट होणे', 'मती कुंठित होणे', 'इकडे आड तिकडे विहिर होणे', 'तंद्रीत असणे'], 1);
  PN('mr_sahitya', 2016, 53, 'फेब्रुवारी 2009 मध्ये सॅनहोजे (अमेरिका) येथे झालेल्या विश्व मराठी साहित्य संमेलनाचे अध्यक्ष कोण होते ?', ['आ. ह. साळुंखे', 'प्रा. राम शेवाळकर', 'ना. धो. महानोर', 'डॉ. गंगाधर पानतावणे'], 3);
  PN('mr_sahitya', 2016, 54, '\'गोंदण, जन्मजान्हवी\' या कवितासंग्रहाचे कवी कोण ?', ['ग. दि. माडगूळकर', 'मंगेश पाडगावकर', 'शांता शेळके', 'पद्मा गोळे'], 2);
  PN('mr_sahitya', 2016, 55, '\'आज्ञापत्रकार\' रामचंद्रपंत अमात्य यांचे पूर्ण नाव काय ?', ['रामचंद्र मोरोपंत पराडकर', 'रामचंद्र नीळकंठ बावडेकर', 'रामचंद्र नारायण पेशवे', 'रामचंद्र शहाजी भोसले'], 1);
  PN('mr_sahitya', 2016, 56, '\'मी वनवासी\' हे आत्मचरित्र कोणाचे आहे ?', ['साधना आमटे', 'सिंधुताई सपकाळ', 'शांता शेळके', 'राणी बंग'], 1);
  PN('mr_sahitya', 2016, 57, 'कथाकार, कादंबरीकार, नाटककार व शाहीर असलेले साहित्यिक कोण ?', ['होनाजी बाळा', 'पठ्ठे बापूराव', 'अण्णाभाऊ साठे', 'विठ्ठल उमप'], 2);
  PN('mr_sahitya', 2016, 58, '"कान फुटले तुहे का तोंडाले कुलूप लावल कोन ?" हे वाक्य कोणत्या बोलीभाषेतील आहे ?', ['अहिराणी', 'वऱ्हाडी', 'वारली', 'झाडीबोली'], 1);
  PN('mr_varna', 2016, 59, 'पुढीलपैकी कोणता वर्ण कठोर वर्ण आहे ?', ['फ्', 'ब्', 'ढ्', 'न्'], 0);
  PN('mr_varna', 2016, 60, '\'आ\' हा स्वर कोणत्या वर्णप्रकारात मोडतो ?', ['ओष्ठ्य', 'कंठ्य', 'दंत्य', 'मूर्धन्य'], 1);

  // ── धडे व नोंदणी (मराठी शब्दच; English माध्यमालाही मराठी हीच भाषा-2) ──
  const MR_LESSONS = [
    ['mr_varna', 'वर्णविचार, शुद्धलेखन व विरामचिन्हे', 'Letters, spelling and punctuation', ['m7mrVarna', 'm7mrVarnaCount', 'm7mrJodCount', 'm7mrSpell', 'm7mrViram', 'm7mrViram2']],
    ['mr_jati', 'शब्दांच्या जाती (नाम, सर्वनाम, विशेषण, अव्यये)', 'Parts of speech', ['m7mrJat', 'm7mrNaam', 'm7mrKeval', 'm7mrKriya']],
    ['mr_ling', 'लिंग, वचन व विभक्ती', 'Gender, number and case', ['m7mrLing', 'm7mrVachan', 'm7mrVibhakti']],
    ['mr_kal', 'काळ, प्रयोग व वाक्यरचना', 'Tense, voice and sentences', ['m7mrKal', 'm7mrPrayog', 'm7mrVakya']],
    ['mr_sandhi', 'संधी व समास', 'Sandhi and compounds', ['m7mrSandhi', 'm7mrSamas']],
    ['mr_alank', 'अलंकार व वृत्त', 'Figures of speech and metre', ['m7mrAlankar']],
    ['mr_shabd', 'शब्दसंपत्ती', 'Vocabulary', ['m7mrSyn', 'm7mrAnt', 'm7mrMean', 'm7mrAlank', 'm7mrAnekarthi', 'm7mrOneWord', 'm7mrJodShabd', 'm7mrPairWrong']],
    ['mr_mhani', 'वाक्प्रचार व म्हणी', 'Idioms and proverbs', ['m7mrIdiom', 'm7mrProverb', 'm7mrProverb2', 'm7mrLetterFig']],
    ['mr_sahitya', 'साहित्य, संत व पत्रलेखन', 'Literature, saints and letters', ['m7mrLekhak', 'm7mrSahitya']],
    ['mr_akalan', 'आकलन: कविता व उतारा', 'Comprehension: poem and passage', ['m7mrPoem', 'm7mrPassage', 'm7mrCloze']],
  ];

  /* ═════════════ 2. register: types, lessons, English ═════════════ */
  const LESSONS = [
    ['dev', 'बाल विकास: वाढ, विकास, अनुवंश व विकासाच्या अवस्था', 'Child development: growth, heredity and the stages of development'],
    ['devth', 'विकासाचे सिद्धांत: पियाजे, एरिक्सन, कोहलबर्ग, वायगॉट्स्की, फ्रॉईड', 'Theories of development: Piaget, Erikson, Kohlberg, Vygotsky, Freud'],
    ['learn', 'अध्ययन उपपत्ती, अध्ययन संक्रमण व पठारावस्था', 'Theories of learning, transfer of learning and plateaus'],
    ['intel', 'बुद्धिमत्ता, भावनिक बुद्धिमत्ता व व्यक्तिमत्त्व', 'Intelligence, emotional intelligence and personality'],
    ['cog', 'संवेदना, अवबोध, अवधान, कल्पना, विचार व स्मरण', 'Sensation, perception, attention, imagination, thinking and memory'],
    ['motiv', 'प्रेरणा, संघर्ष, संरक्षण यंत्रणा, ताण व समायोजन', 'Motivation, conflict, defence mechanisms, stress and adjustment'],
    ['ped', 'अध्यापनशास्त्र: सूत्रे, पद्धती, प्रतिमाने व शिक्षणतज्ज्ञ', 'Pedagogy: maxims, methods, models and educationists'],
    ['eval', 'मूल्यमापन: कसोटी, उद्दिष्टे, साधने व सांख्यिकी', 'Evaluation: tests, objectives, tools and statistics'],
    ['incl', 'समावेशक शिक्षण, विशेष गरजा व शैक्षणिक धोरणे', 'Inclusive education, special needs and education policies'],
    ['constr', 'ज्ञानरचनावाद, 5E व NCF 2005', 'Constructivism, 5E and NCF 2005'],
    ['subped', 'विषयानुसार अध्यापन: भाषा, गणित, परिसर अभ्यास', 'Teaching each subject: language, maths, EVS'],
    ['school', 'शिक्षक, वर्ग व शाळा: आंतरक्रिया, शिस्त, खेळ, नेतृत्व', 'Teacher, class and school: interaction, discipline, play, leadership'],
    ['tech', 'शैक्षणिक तंत्रज्ञान, संप्रेषण व कृती संशोधन', 'Educational technology, communication and action research'],
  ];
  const FORMS = { who: ['कोणी मांडले / कोणती संज्ञा', fWho], what: ['संकल्पना व अर्थ', fWhat], not: ['संबंधित नसलेले ओळखा (⟲)', fNot], match: ['जोड्या लावा', fMatch], stmt: ['योग्य विधाने (∑)', fStmt], order: ['योग्य क्रम', fOrder] };
  /* ═════════════ 4. English (प्र. 31–60) — 7 lessons. Reuses the Std-4 / Std-7 English generators + TET fact tables. Always in English for every medium. ═════════════ */
  const ER = (les, c, rows) => rows.forEach(([a, b]) => rel(les, c, a, Array.isArray(b) ? b : [b]));
  // ── 1. Spelling and vocabulary ──
  cat('eone', r => [`Choose the one word for: "${r}"`], l => [`"${l}" means:`], null, ['Word', 'Meaning']);
  ER('en_vocab', 'eone', [['autobiography', 'the life story of a person written by himself'], ['biography', 'the life story of a person written by someone else'], ['omnipresent', 'one who is present everywhere'], ['omniscient', 'one who knows everything'],
    ['omnipotent', 'one who is all-powerful'], ['bilingual', 'one who can speak two languages'], ['polyglot', 'one who knows many languages'], ['illiterate', 'one who cannot read or write'], ['orphan', 'a child whose parents are dead'], ['pedestrian', 'one who goes on foot'],
    ['carnivore', 'an animal that eats flesh'], ['herbivore', 'an animal that eats only plants'], ['optimist', 'one who always looks on the bright side'], ['pessimist', 'one who always looks on the dark side'], ['volunteer', 'one who offers to work without pay'],
    ['audience', 'people who listen to a speech or a concert'], ['spectators', 'people who watch a match or a show'], ['anonymous', 'a book or letter without the name of the writer'], ['amateur', 'one who does a thing for pleasure, not as a profession'],
    ['infallible', 'one who never makes a mistake'], ['inaudible', 'that cannot be heard'], ['invisible', 'that cannot be seen'], ['edible', 'fit to be eaten'], ['fatal', 'causing death'], ['annual', 'happening once a year'], ['fortnight', 'a period of two weeks'],
    ['centenary', 'the hundredth anniversary'], ['epidemic', 'a disease that spreads over a large area'], ['vegetarian', 'one who does not eat meat']]);
  cat('esyn', r => [`"${r}" is a synonym of:`], l => [`Choose the synonym of "${l}".`], l => [`Which word is NOT a synonym of "${l}"?`], ['Word', 'Synonyms']);
  ER('en_vocab', 'esyn', [['brave', ['courageous', 'bold', 'fearless']], ['big', ['large', 'huge', 'enormous']], ['happy', ['glad', 'joyful', 'cheerful']], ['begin', ['start', 'commence']], ['quick', ['fast', 'rapid', 'swift']],
    ['clever', ['smart', 'intelligent']], ['combat', ['fight']], ['difficult', ['hard', 'tough']], ['finish', ['end', 'conclude', 'complete']], ['help', ['assist', 'aid']], ['angry', ['furious', 'annoyed']], ['ancient', ['old', 'antique']],
    ['rich', ['wealthy', 'affluent']], ['silent', ['quiet', 'calm']], ['brief', ['short', 'concise']]]);
  cat('eant', r => [`"${r}" is the opposite of:`], l => [`Choose the antonym of "${l}".`], null, ['Word', 'Antonym']);
  ER('en_vocab', 'eant', [['ancient', 'modern'], ['brave', 'cowardly'], ['victory', 'defeat'], ['increase', 'decrease'], ['generous', 'mean'], ['permanent', 'temporary'], ['maximum', 'minimum'], ['accept', 'reject'], ['import', 'export'],
    ['superior', 'inferior'], ['natural', 'artificial'], ['rough', 'smooth'], ['arrival', 'departure'], ['visible', 'invisible'], ['major', 'minor'], ['friend', 'enemy'], ['praise', 'blame'], ['optimist', 'pessimist']]);
  cat('ephr', r => [`Which phrasal verb means "${r}"?`], l => [`"${l}" means:`], null, ['Phrasal verb', 'Meaning']);
  ER('en_vocab', 'ephr', [['look after', 'take care of'], ['give up', 'stop doing something'], ['put off', 'postpone'], ['carry on', 'continue'], ['look into', 'investigate'], ['call off', 'cancel'], ['bring up', 'raise a child'],
    ['run out of', 'have no more of'], ['set out', 'start a journey'], ['turn down', 'refuse an offer'], ['come across', 'meet or find by chance'], ['look up to', 'respect'], ['give in', 'surrender'], ['take after', 'resemble a parent']]);
  // ── 2. Word pairs and numbers ──
  cat('ecol', r => [`Choose the correct collective noun: "____ ${r}"`], l => [`"${l}" is used for:`], l => [`"${l}" is NOT used for:`], ['Collective noun', 'Used for']);
  ER('en_pairs', 'ecol', [['a flock', ['of sheep', 'of birds']], ['a herd', ['of cattle', 'of elephants']], ['a swarm', ['of bees', 'of locusts']], ['a pack', ['of wolves', 'of cards']], ['a school', 'of fish'], ['a bunch', ['of grapes', 'of keys']],
    ['a fleet', 'of ships'], ['a pride', 'of lions'], ['a panel', ['of judges', 'of experts']], ['a bench', 'of magistrates'], ['a gang', 'of thieves'], ['a crew', 'of sailors'], ['a troupe', 'of dancers'], ['a bouquet', 'of flowers'], ['a galaxy', 'of stars']]);
  cat('egen', r => [`"${r}" is the feminine of:`], l => [`The feminine gender of "${l}" is:`], null, ['Masculine', 'Feminine']);
  ER('en_pairs', 'egen', [['fox', 'vixen'], ['horse', 'mare'], ['bull', 'cow'], ['lion', 'lioness'], ['drake', 'duck'], ['cock', 'hen'], ['nephew', 'niece'], ['monk', 'nun'], ['bachelor', 'spinster'], ['wizard', 'witch'],
    ['hero', 'heroine'], ['host', 'hostess'], ['gander', 'goose'], ['stag', 'hind'], ['tiger', 'tigress'], ['peacock', 'peahen'], ['bridegroom', 'bride'], ['emperor', 'empress']]);
  cat('eyoung', r => [`"${r}" is the young one of:`], l => [`The young one of a ${l} is called:`], null, ['Animal', 'Young one']);
  ER('en_pairs', 'eyoung', [['cat', 'kitten'], ['dog', 'puppy'], ['cow', 'calf'], ['horse', 'foal'], ['sheep', 'lamb'], ['goat', 'kid'], ['lion', 'cub'], ['frog', 'tadpole'], ['hen', 'chick'], ['duck', 'duckling'], ['kangaroo', 'joey'], ['swan', 'cygnet'], ['deer', 'fawn'], ['eagle', 'eaglet']]);
  cat('ehome', r => [`A "${r}" is the home of:`], l => [`A ${l} lives in a:`], null, ['Animal', 'Home']);
  ER('en_pairs', 'ehome', [['bee', 'hive'], ['lion', 'den'], ['horse', 'stable'], ['dog', 'kennel'], ['bird', 'nest'], ['spider', 'web'], ['cow', 'shed'], ['rabbit', 'burrow'], ['pig', 'sty'], ['monk', 'monastery'], ['hen', 'coop']]);
  cat('esound', r => [`Which animal ${r}?`], l => [`A ${l} ____ .`], null, ['Animal', 'Sound']);
  ER('en_pairs', 'esound', [['lion', 'roars'], ['dog', 'barks'], ['cat', 'mews'], ['horse', 'neighs'], ['elephant', 'trumpets'], ['frog', 'croaks'], ['snake', 'hisses'], ['bee', 'hums'], ['owl', 'hoots'], ['donkey', 'brays'], ['duck', 'quacks'], ['crow', 'caws'], ['sheep', 'bleats']]);
  cat('enum', r => [`"${r}" is equal to:`], l => [`"${l}" is equal to:`], null, ['International', 'Indian']);
  ER('en_pairs', 'enum', [['one hundred thousand', 'one lakh'], ['one million', 'ten lakh'], ['ten million', 'one crore'], ['one hundred million', 'ten crore'], ['one billion', 'one hundred crore']]);
  // ── 3. Parts of speech, articles, prepositions ──
  cat('emodal', r => [`"${r}" — the modal shows:`], l => [`Which sentence shows ${l}?`], null, ['Use', 'Example']);
  ER('en_pos', 'emodal', [['ability', ['She can swim across the river.', 'I could read when I was four.']], ['permission', ['May I come in, sir?', 'You may go home now.']], ['obligation', ['You must wear a helmet.', 'We have to finish the work today.']],
    ['advice', ['You should eat more fruit.', 'You ought to respect your elders.']], ['possibility', ['It may rain this evening.', 'He might be at home.']], ['request', ['Could you please open the window?', 'Would you lend me your pen?']],
    ['prohibition', ['You must not park here.', 'Students must not use phones in the exam.']]]);
  SPLIT.push(['en_pos', ['Adjective', 'Adverb'], ['quick', 'careful', 'happy', 'beautiful', 'good', 'loud', 'slow', 'elder'], ['quickly', 'carefully', 'happily', 'beautifully', 'well', 'loudly', 'slowly', 'often']]);
  TF.push(['en_pos', 'about adjectives and adverbs', ['"elder" is used only for persons of the same family', '"older" can be used for persons and things', '"well" is the adverb of "good"', '"latest" means newest; "last" means final'],
    ['"elder" is followed by "than"', '"older" is used only for family members', '"goodly" is the adverb of "good"', '"latest" and "last" always mean the same']]);
  // ── 4. Tenses ──
  cat('etense', r => [`Identify the tense: "${r}"`], l => [`Which sentence is in the ${l} tense?`], null, ['Tense', 'Example']);
  ER('en_tense', 'etense', [['simple present', ['She sings every day.', 'The sun rises in the east.']], ['present continuous', ['She is singing now.', 'They are playing football.']], ['present perfect', ['She has sung this song.', 'I have finished my work.']],
    ['present perfect continuous', ['She has been singing for an hour.', 'It has been raining since morning.']], ['simple past', ['She sang yesterday.', 'We visited Pune last week.']], ['past continuous', ['She was singing when I came.', 'They were sleeping at ten.']],
    ['past perfect', ['The train had left before we reached.', 'She had sung before the guests came.']], ['simple future', ['She will sing tomorrow.', 'I shall help you.']], ['future continuous', ['She will be singing at the party.', 'We will be travelling at noon tomorrow.']],
    ['future perfect', ['She will have sung by then.', 'They will have finished the work by Monday.']]]);
  TF.push(['en_tense', 'about "since" and "for"', ['"since" is used with a point of time (since Monday)', '"for" is used with a period of time (for two hours)', 'both are used with the perfect continuous tense'],
    ['"since" is used with a period of time (since two hours)', '"for" is used with a point of time (for 1990)', '"since" can never be used with the present perfect']]);
  // ── 5. Voice and narration ──
  cat('eshift', r => [`In indirect speech, "${r}" comes from which word?`], l => [`In indirect speech, "${l}" changes to:`], null, ['Direct', 'Indirect']);
  ER('en_voice', 'eshift', [['now', 'then'], ['here', 'there'], ['today', 'that day'], ['tomorrow', 'the next day'], ['yesterday', 'the previous day'], ['this', 'that'], ['these', 'those'], ['ago', 'before'], ['will', 'would'], ['can', 'could'], ['shall', 'should'], ['may', 'might']]);
  TF.push(['en_voice', 'about the passive voice', ['the object of the active sentence becomes the subject', 'the main verb takes the past participle (V3)', 'the doer may be shown with "by"', 'present continuous passive uses "is / are being + V3"'],
    ['the subject stays the same in the passive voice', 'intransitive verbs (sleep, go) can be changed into the passive', 'simple past passive uses "has been + V3"', 'present continuous passive uses "is been + V3"']]);
  TF.push(['en_voice', 'about indirect speech', ['"said to" becomes "told"', 'a present tense moves back (is → was) after a past reporting verb', 'a question changes to statement order (why he had called)', 'inverted commas are removed'],
    ['inverted commas stay in indirect speech', '"tomorrow" stays "tomorrow"', 'a wh-question keeps the question mark', '"that" is used before a wh-question']]);
  // ── 6. Transformation and clauses ──
  cat('ewh', r => [`To ask about the underlined part "${r}", which question word is used?`], l => [`Which part answers a "${l}" question?`], null, ['Question word', 'Answer part']);
  ER('en_trans', 'ewh', [['When', ['yesterday', 'in 1947']], ['Where', ['in the garden', 'to Mumbai']], ['Why', ['because he was ill', 'to buy vegetables']], ['How', ['by bus', 'carefully']], ['Who', ['Ravi', 'my teacher']], ['Whose', ["Rani's", "my father's"]],
    ['How many', ['five books', 'twenty students']], ['How much', ['fifty rupees', 'two litres of milk']], ['How often', ['every day', 'twice a week']], ['How long', ['for two hours', 'for three weeks']]]);
  TF.push(['en_trans', 'about simple, compound and complex sentences', ['a simple sentence has one main verb', 'a compound sentence joins two main clauses with and / but / so / or', 'a complex sentence has a main clause and a subordinate clause (who, which, when, because, if)'],
    ['a complex sentence joins two main clauses with "and"', 'a simple sentence must have two finite verbs', '"because" makes a compound sentence']]);
  // ── 7. Reading: figures of speech + letters → word ──
  cat('efig', r => [`"${r}" — identify the figure of speech.`], l => [`Which line is an example of ${l}?`], null, ['Figure of speech', 'Example']);
  ER('en_read', 'efig', [['Simile', ['as brave as a lion', 'He runs like the wind.']], ['Metaphor', ['Life is a dream.', 'He is a lion in battle.']], ['Personification', ['The wind whispered through the trees.', 'The stars danced in the sky.']],
    ['Apostrophe', ['O Death, where is thy sting?', 'Twinkle, twinkle, little star!']], ['Hyperbole', ['I have told you a million times.', 'I am so hungry I could eat a horse.']], ['Alliteration', ['Peter Piper picked a peck of pickled peppers.', 'She sells sea shells by the sea shore.']],
    ['Onomatopoeia', ['The bees buzzed in the garden.', 'The clock went tick-tock.']], ['Oxymoron', ['a deafening silence', 'sweet sorrow']]]);
  function fLetters(R) {
    const w = R.pick(['WATER', 'PLANET', 'GARDEN', 'FRIEND', 'MARKET', 'FLOWER', 'BRIDGE', 'CANDLE', 'PENCIL', 'ORANGE', 'TIGER', 'MOTHER', 'STREAM', 'POCKET', 'SILVER', 'BASKET']);
    const pos = R.shuffle([...w].map((_, i) => i));               // pos[k] = which letter of the word sits at number k+1
    const shown = pos.map((p, k) => `${k + 1}-${w[p]}`).join('   ');
    const order = [...w].map((_, i) => pos.indexOf(i) + 1), a = order.join(' ');
    const sw = (arr, i, j) => { const b = [...arr]; [b[i], b[j]] = [b[j], b[i]]; return b.join(' '); };
    const n = order.length, wr = [sw(order, 0, 1), sw(order, n - 2, n - 1), sw(order, 1, n - 1), [...order].reverse().join(' '), sw(order, 0, n - 1)];
    return q4(R, `The letters below are numbered. Which number order makes a meaningful word?\n${shown}`, a, wr, [`${a} → ${w}`]);
  }
  // ── English: wider tables (owner 2026-12-06) ──
  cat('eprep', r => [`Which preposition follows "${r}"?`], l => [`Which word is usually followed by "${l}"?`], l => [`Which word is NOT followed by "${l}"?`], ['Preposition', 'Words']);
  ER('en_pos', 'eprep', [['of', ['afraid', 'fond', 'proud', 'capable', 'innocent']], ['to', ['married', 'senior', 'similar', 'contrary', 'superior']], ['with', ['angry (a person)', 'side', 'agree (a person)']], ['on', ['depend', 'congratulate', 'insist']],
    ['from', ['differ', 'suffer', 'refrain']], ['in', ['interested', 'believe', 'succeed']], ['at', ['good', 'surprised', 'aim']], ['for', ['look (search)', 'wait', 'apologise']]]);
  cat('eart', r => [`Which article is used before "${r}"?`], l => [`"${l}" is correctly used before:`], l => [`"${l}" is NOT used before:`], ['Article', 'Used before']);
  ER('en_pos', 'eart', [['an', ['hour', 'honest man', 'MLA', 'S.P.', 'umbrella']], ['a', ['university', 'European', 'one-rupee coin', 'useful metal', 'horse']], ['the', ['Ganga (names of rivers)', 'Himalayas (mountain ranges)', 'sun (unique things)', 'first person (ordinals)', 'best (superlatives)']]]);
  cat('edeg', r => [`"${r}" are the comparative and superlative of:`], l => [`The comparative and superlative of "${l}" are:`], null, ['Positive', 'Comparative – Superlative']);
  ER('en_pos', 'edeg', [['good', 'better – best'], ['bad', 'worse – worst'], ['little', 'less – least'], ['much / many', 'more – most'], ['far (distance)', 'farther – farthest'], ['old (family)', 'elder – eldest'], ['pretty', 'prettier – prettiest'], ['large', 'larger – largest']]);
  cat('everb', r => [`"${r}" — the past and past participle of:`], l => [`The past and past participle of "${l}" are:`], null, ['Verb', 'Past – Past participle']);
  ER('en_tense', 'everb', [['go', 'went – gone'], ['write', 'wrote – written'], ['break', 'broke – broken'], ['drive', 'drove – driven'], ['eat', 'ate – eaten'], ['sing', 'sang – sung'], ['begin', 'began – begun'], ['swim', 'swam – swum'], ['bring', 'brought – brought'], ['teach', 'taught – taught'], ['lie (rest)', 'lay – lain'], ['lay (put)', 'laid – laid']]);
  cat('eplur', r => [`"${r}" is the plural of:`], l => [`The plural of "${l}" is:`], null, ['Singular', 'Plural']);
  ER('en_pairs', 'eplur', [['child', 'children'], ['ox', 'oxen'], ['foot', 'feet'], ['mouse', 'mice'], ['tooth', 'teeth'], ['criterion', 'criteria'], ['phenomenon', 'phenomena'], ['cactus', 'cacti'], ['wife', 'wives'], ['potato', 'potatoes'], ['radio', 'radios'], ['sheep', 'sheep (no change)']]);
  ER('en_read', 'efig', [['Antithesis', ['Man proposes, God disposes.', 'Speech is silver, silence is golden.']], ['Pun', ['I used to be a banker, but I lost interest.', 'A bicycle can\'t stand on its own because it is two-tired.']]]);
  // ── English PYQ (verbatim, official keys). 2025: 23 Nov 2025, set A, final key ──
  const PE = (les, y, n, q, o, k) => PYQ.push([les, `TET ${y} · Q. ${n}`, q, o, k, { q, o }]);
  const E25pass = 'Passage:\nA pioneering scheme has been started recently in Southampton on England\'s South coast to educate motorist who have been convicted of drunken driving.\nThe penalty for drunken driving might be the loss of a driving license and a heavy fine. But under the new scheme, convicted drivers do not pay the fine. Instead they have to attend eight training sessions–once a week, organised by the local authority probation service.\nDesigned to demonstrate the damage alcohol can do, the scheme was devised by senior probation officer John Cook. He said about a quarter of the people who came to him had a drink problem, but had not realised how much they were drinking.\nOne way of getting the message across was to make the drivers pour out their usual ration of alcohol and then measure it. Almost everyone pours out not a single measure but a double at least, an example of how easy it is to have more than just one drink and to encourage other people to do the same.\nThe instructors on the course are giving clinical evidence of the effects of alcohol on the body and brain. The sober truth is that drinking badly affects driving skills, although the drinker might like to believe otherwise.\n\n';
  PE('en_pos', 2025, 31, 'Identify the mood that the underlined modal auxiliary shows in the given sentence.\nWe must (underlined: must) follow the traffic rules.', ['permission', 'possibility', 'ability', 'obligation'], 3);
  PE('en_vocab', 2025, 32, 'Choose the correct alternative to fill in the blank.\nPlease make it a point to ........ water taps before you go out.', ['turn down', 'turn off', 'turn about', 'turn over'], 1);
  PE('en_trans', 2025, 33, 'Name the underlined clause in the given sentence.\nYou may go home when you finish your work (underlined: when you finish your work).', ['adverb clause of time', 'adverb clause of purpose', 'adverb clause of condition', 'adverb clause of place'], 0);
  PE('en_trans', 2025, 34, 'Choose the correct wh-type question to get the underlined part as the answer.\nLet us go to the Italian (underlined: the Italian) restaurant.', ['What restaurant shall we go to ?', 'Which restaurant shall we go to ?', 'Where shall we go to ?', 'When shall we go to the restaurant ?'], 1);
  PE('en_pairs', 2025, 35, 'Select the correct cardinal number for the given.\nA million', ['10000', '100000', '10000000', '1000000'], 3);
  PE('en_vocab', 2025, 36, 'Choose the alternative which best expresses the meaning of the word underlined in the given sentence.\nThe team was greeted by deafening (underlined: deafening) applause from the audience.', ['dangerous', 'terrifying', 'mild', 'very loud'], 3);
  PE('en_read', 2025, 37, 'Rearrange the jumbled parts which are labelled P, Q, R and S to form a complete meaningful sentence.\nP : when warm summer\nQ : to the cold winter\nR : Autumn is the season\nS : temperatures gradually decrease', ['SRQP', 'RQPS', 'PQRS', 'RPSQ'], 3);
  PE('en_vocab', 2025, 38, 'Choose the alternative which is opposite in meaning to the word underlined in the given sentence.\nSuch comparisons in poetry are useful (underlined: useful).', ['permanent', 'ancient', 'renovated', 'useless'], 3);
  PE('en_read', 2025, 39, 'Identify which part of the sentence has an error.\nA : The Times of India\nB : has the larger circulation\nC : of all English dailies\nD : in India', ['A', 'B', 'C', 'D'], 1);
  PE('en_vocab', 2025, 40, 'Choose the correctly spelt word.', ['duration', 'damege', 'electrisity', 'economicel'], 0);
  PE('en_voice', 2025, 41, 'Choose the correct passive construction of the given sentence.\nChefs use these machines to mix the ingredients.', ['These machines have been used to mix the ingredients by chefs', 'These machines are used by chefs to mix the ingredients', 'These machines are being used by chefs to mix the ingredients', 'These machines were used by chefs to mix the ingredients'], 1);
  PE('en_vocab', 2025, 42, 'Choose the word opposite in meaning to the given word.\nFragile', ['weak', 'robust', 'gentle', 'subdued'], 1);
  PE('en_vocab', 2025, 43, 'Choose the mis-spelt word.', ['extract', 'eligible', 'explaination', 'extension'], 2);
  PE('en_vocab', 2025, 44, 'Choose the alternative which best expresses the meaning of the given word.\nOnus', ['inclination', 'prudence', 'antipathy', 'responsibility'], 3);
  PE('en_vocab', 2025, 45, 'Choose the most suitable \'one word\' for the given expression.\nOne who leaves his own country to settle in another.', ['foreigner', 'tourist', 'emigrant', 'native'], 2);
  PE('en_trans', 2025, 46, 'Choose the correct compound sentence for the given sentence.\nThough she loved him, she had to leave him.', ['She loved him and she had to leave him.', 'She loved him but she had to leave him.', 'She had to love him or she had to leave him.', 'In spite of her love she had to leave him.'], 1);
  PE('en_voice', 2025, 47, 'Choose the correct indirect speech for the given sentence.\n"You cannot bathe in this sea," he said to me, "it is very rough".', ['He said that you cannot bathe in this sea because it is rough.', 'He said that I could not bathe in that sea if it was very rough.', 'He said that I could not bathe in that sea as it was very rough.', 'He said that you cannot bathe in this sea since it was very rough.'], 2);
  PE('en_pos', 2025, 48, 'Choose the correct alternative to fill in the blank.\nPriyanka is ........ than Deepika.', ['more pretty', 'more prettier', 'prettier', 'the prettiest'], 2);
  PE('en_pairs', 2025, 49, 'Identify the mismatched pair.', ['bee–hive', 'bird–nest', 'spider–web', 'cat–kitten'], 3);
  PE('en_pos', 2025, 50, 'Choose the correct alternative to fill in the blanks.\nDon\'t side ........ those who act contrary ........ national interest.', ['with, of', 'by, of', 'with, with', 'with, to'], 3);
  PE('en_pos', 2025, 51, 'Choose the correct alternative to fill in the blanks.\n........ best, when corrupted, become ........ worst.', ['The, the', 'The, a', 'A, a', 'A, the'], 0);
  PE('en_tense', 2025, 52, 'Identify the tense of the given sentence.\nAn ancient Greek slave was worth his own weight in salt.', ['Past continuous tense', 'Simple past tense', 'Past perfect tense', 'Past perfect continuous tense'], 1);
  PE('en_pairs', 2025, 53, 'Choose the correct alternative to fill in the blank.\nDuring the earthquake, buildings collapsed like a ........ of cards.', ['band', 'pack', 'hoarde', 'herd'], 1);
  PE('en_pos', 2025, 54, 'Identify the part of speech of the underlined word in the given sentence.\nThey put up a fence between (underlined: between) their house and their neighbour\'s house.', ['preposition', 'conjunction', 'interjection', 'adverb'], 0);
  PE('en_read', 2025, 55, 'Select the combination of numbers so that the alphabets arranged accordingly will form a meaningful word.\nr e y a r p\n1 2 3 4 5 6', ['321654', '654213', '654321', '235614'], 2);
  PE('en_read', 2025, 56, E25pass + 'The Southampton scheme requires convicted drivers :', ['to pay a heavy fine', 'to attend eight driving sessions-once a week', 'to undergo a probation service', 'to surrender their driving license'], 1);
  PE('en_read', 2025, 57, E25pass + 'John Cook devised the scheme :', ['as a demonstration technique for driving', 'to demonstrate the harmful effects of alcohol', 'to show that Southampton was concerned about drivers', 'to prove that alcohol does influence driving'], 1);
  PE('en_read', 2025, 58, E25pass + 'The problem with a quarter of the people who went to John Cook was that they :', ['did not want to stop drinking', 'were unaware of the fact that they could get drunk', 'would not admit that they had a drinking problem', 'did not know how much they were drinking'], 3);
  PE('en_read', 2025, 59, E25pass + 'Most drivers start off with at least :', ['a double measure', 'a single measure', 'a little less than a single measure', 'two doubles'], 0);
  PE('en_read', 2025, 60, E25pass + 'The truth is that alcohol :', ['does not affect the body but only the brain', 'affects only the brain', 'affects the body and the brain', 'has no effect on the body or the brain'], 2);
  // 2024: 10 Nov 2024, set D, final key
  const E24pass = 'Passage:\nJohn had never thought much about the origin of wealth or inequalities in life. It was his firm belief that if this world was not good, the next would be good and this faith sustained him. He was not like some others whom he knew, who would sell their souls to the devil.\nHe always thought of God before doing anything. He lived the life of an honest man. He had not married, but did not desire another man\'s wife. He believed that women weakened men as was described in the story of Samson and Delilah.\n\n';
  PE('en_vocab', 2024, 31, 'Choose the correctly spelt word.', ['alliennate', 'allienate', 'alienate', 'alienatte'], 2);
  PE('en_read', 2024, 32, 'Identify which part of the sentence has an error.\nA : For heaven\'s sake,\nB : do me a favour and\nC : do not ask me\nD : why am I not coming ?', ['A', 'B', 'C', 'D'], 3);
  PE('en_vocab', 2024, 33, 'Choose the alternative which is opposite in meaning to the word underlined in the given sentence.\nHe will never turn down (underlined: turn down) your request.', ['turn upon', 'reject', 'turn over', 'accept'], 3);
  PE('en_read', 2024, 34, 'Rearrange the jumbled parts which are labelled P, Q, R and S to form a complete meaningful sentence.\nP : an audience\nQ : often in a theatre\nR : acted out before\nS : a drama is a type of story', ['QRPS', 'PSQR', 'SRPQ', 'RSPQ'], 2);
  PE('en_vocab', 2024, 35, 'Choose the alternative which best expresses the meaning of the word underlined in the given sentence.\nIf you lack in magnanimity (underlined: magnanimity), all your wealth is useless.', ['planning', 'management', 'generosity', 'purpose'], 2);
  PE('en_pairs', 2024, 36, 'Select the correct cardinal number for the given.\nTen million', ['10000000', '100000', '1000000', '1000000000'], 0);
  PE('en_trans', 2024, 37, 'Choose the correct wh-type question to get the underlined part as the answer.\nThe combination of hard work and dedication (underlined: The combination of hard work and dedication) is the key to success.', ['Who is the key to success ?', 'What is the key to success ?', 'Which is the key to success ?', 'Where is the key to success ?'], 1);
  PE('en_trans', 2024, 38, 'Name the underlined clause in the given sentence.\nI have put it where I can find it again (underlined: where I can find it again).', ['Adverb clause of time', 'Adverb clause of condition', 'Adverb clause of place', 'Adverb clause of purpose'], 2);
  PE('en_vocab', 2024, 39, 'Choose the correct alternative to fill in the blank.\nThe first ........ of Covid-19 is cold.', ['signs', 'symptom', 'features', 'evidences'], 1);
  PE('en_pos', 2024, 40, 'Identify the mood that the underlined modal auxiliary shows in the given sentence.\nAshwini can (underlined: can) speak several languages.', ['permission', 'compulsion', 'ability', 'certainty'], 2);
  PE('en_read', 2024, 41, E24pass + '"To sell one\'s soul to the devil" means :', ['supressing one\'s conscience', 'giving up goodness in exchange for evil', 'giving up one\'s honesty for the sake of monetary benefits', 'to sell oneself to earn livelihood'], 2);
  PE('en_read', 2024, 42, E24pass + 'John thought that women weakened men because :', ['he thought that women were evil', 'he believed that a woman was a fancy devil', 'he thought that a woman would spoil his life', 'he was convinced that what the story of Samson and Delilah illustrates is correct'], 3);
  PE('en_read', 2024, 43, E24pass + 'It was John\'s belief that :', ['one can be happy only by remaining a bachelor', 'the world is a happy place', 'there is no other world', 'one must lead an honest life'], 3);
  PE('en_read', 2024, 44, E24pass + 'By not desiring another man\'s wife, John showed that :', ['he wanted to get married', 'he was a man of principles', 'he felt sorry for other men', 'he had no desire for another\'s wealth'], 1);
  PE('en_read', 2024, 45, E24pass + 'From the above passage, we understand that John was :', ['not highly educated', 'a deeply pessimistic man', 'a man of simple faith', 'a scholar of scriptures'], 2);
  PE('en_pos', 2024, 46, 'Identify the part of speech of the underlined word in the given sentence.\nHurrah! (underlined: Hurrah) We have won the game.', ['Noun', 'Conjunction', 'Interjection', 'Adverb'], 2);
  PE('en_read', 2024, 47, 'Select the combination of numbers so that the alphabets arranged accordingly will form a meaningful word.\ne t s e e d m e\n1 2 3 4 5 6 7 8', ['56347821', '31278654', '13245786', '87651234'], 2);
  PE('en_pairs', 2024, 48, 'Choose the correct alternative to fill in the blank.\nThere is a ........ of lions roaming in the middle of the forest.', ['herd', 'flock', 'band', 'pride'], 3);
  PE('en_tense', 2024, 49, 'Identify the tense of the given sentence.\nHarsh has been a successful lawyer.', ['Simple present tense', 'Present perfect tense', 'Present continuous tense', 'Present perfect continuous tense'], 1);
  PE('en_pos', 2024, 50, 'Choose the correct alternative to fill in the blanks.\n........ word to ........ wise is sufficient.', ['A, a', 'A, an', 'A, the', 'The, a'], 2);
  PE('en_pos', 2024, 51, 'Choose the correct alternative to fill in the blanks.\nThe rich man travelled all ........ the world ........ air.', ['above, in', 'over, by', 'across, from', 'across, with'], 1);
  PE('en_pairs', 2024, 52, 'Identify the mismatched pair.', ['leopard – leopardess', 'lion – lioness', 'fox – vixen', 'chicken – cock'], 3);
  PE('en_trans', 2024, 53, 'Choose the correct comparative degree for the given sentence.\nNo other island in the world is as large as Australia.', ['Australia is one of the largest islands in the world.', 'Australia is larger than most other islands in the world.', 'Australia is larger than any other island in the world.', 'Australia is the largest island in the world.'], 2);
  PE('en_voice', 2024, 54, 'Choose the correct indirect speech for the given sentence.\nHe says, "I go to gym every morning."', ['He says that he will go to gym every morning.', 'He said that he went to gym every morning.', 'He says that he went to gym every morning.', 'He says that he goes to gym every morning.'], 3);
  PE('en_trans', 2024, 55, 'Choose the correct simple sentence for the given sentence.\nIf you are not an Indian, you cannot be admitted.', ['Only Indians are admitted.', 'Indians alone must be admitted.', 'None but Indians should be admitted.', 'Indians are admitted but other nationals are not.'], 0);
  PE('en_vocab', 2024, 56, 'Choose the most suitable \'one word\' for the given expression.\nAn old unmarried woman.', ['widow', 'bachelor', 'spinster', 'sniper'], 2);
  PE('en_vocab', 2024, 57, 'Choose the alternative which best expresses the meaning of the given word.\nFragrance', ['aroma', 'flavour', 'acrid', 'stink'], 0);
  PE('en_vocab', 2024, 58, 'Choose the mis-spelt word.', ['deficient', 'magnificient', 'efficient', 'reticent'], 1);
  PE('en_vocab', 2024, 59, 'Choose the word opposite in meaning to the given word.\nVulnerable', ['secure', 'sensitive', 'liable', 'weak'], 0);
  PE('en_voice', 2024, 60, 'Choose the correct passive construction of the given sentence.\nWomen like men to flatter them.', ['Women are liked by men who flatter.', 'Women like it if they are flattered.', 'Women like to be flattered by men.', 'Women like not to be flattered by men.'], 2);
  // 2021: 21 Nov 2021, set D, interim key. Q. 38–42 left out: the passage printed in the paper is incomplete, the questions cannot be answered from it.
  PE('en_pos', 2021, 31, 'Choose the correct alternative.\nI : This tree is older than that.\nII : He is my elder brother.', ['Only I is correct', 'Both I and II are correct', 'Only II is correct', 'Both I and II are incorrect'], 1);
  PE('en_vocab', 2021, 32, 'Choose the alternative which can correctly substitute the underlined part of the sentence.\nWe should get to the cinema early not to miss (underlined: not to miss) the beginning of the film.', ['for not missing', 'in case not to miss', 'in order not to miss', 'No improvement'], 2);
  PE('en_pos', 2021, 33, 'Fill in the blank with the alternative.\nThis is the ........ news.', ['latter', 'latest', 'last', 'let'], 1);
  PE('en_pos', 2021, 34, 'Choose the correct alternative.\nHe ran ........', ['quick', 'as quickly', 'so quick', 'quickly'], 3);
  PE('en_tense', 2021, 35, 'Fill in the blank with the proper alternative.\nAs the festival approaches the number of customers ........', ['increases', 'will be increased', 'is increasing', 'will have increased'], 0);
  PE('en_pairs', 2021, 36, 'Choose the correct alternative.\nQuestions will be answered by a ........ of experts.', ['staff', 'band', 'panel', 'bunch'], 2);
  PE('en_pairs', 2021, 37, 'Find out the correct feminine noun of \'Fox\'', ['Foxen', 'She fox', 'Vixen', 'Foxess'], 2);
  PE('en_trans', 2021, 43, 'Choose correct wh-type question to get underlined part.\nWater (underlined: Water) is needed to sustain life on the earth.', ['Who is needed to sustain life on the earth?', 'Which is needed to sustain life on the earth?', 'Whose is needed to sustain life on the earth?', 'What is needed to sustain life on the earth?'], 3);
  PE('en_pos', 2021, 44, 'Choose the proper alternative to fill in the blank.\nThe shopkeeper does not have the toys.\nI was looking ........', ['for', 'about', 'at', 'to'], 0);
  PE('en_read', 2021, 45, 'Rearrange the jumbled parts which are labelled P, Q, R, S to produce the correct sentence. Choose the correct sequence.\nThe person ........\nP : because he is poor\nQ : work hard and efficiently\nR : cannot\nS : who is poor', ['SRPQ', 'RPSQ', 'PQRS', 'SRQP'], 3);
  PE('en_vocab', 2021, 46, 'Choose the correctly spelt word', ['Micsllaneous', 'Miscellaneous', 'Micslleneous', 'Miscellenious'], 1);
  PE('en_pos', 2021, 47, 'Choose the proper article to fill in blank.\nIron is ........ useful metal.', ['the', 'an', 'a', 'no article'], 2);
  PE('en_vocab', 2021, 48, 'Choose the most suitable \'one word\' for the given expression:\nA person who leads a simple life devoting himself to contemplation and meditation:', ['Altruist', 'Ascetic', 'Aesthete', 'Conservative'], 1);
  PE('en_pairs', 2021, 49, 'Select the correct cardinal number for the given:\nA million -', ['100,000', '10,000,000', '10,000', '1,000,000'], 3);
  PE('en_read', 2021, 50, 'Identify which part of the sentence has an error.\nA. I was greatly astonished\nB. when I came to know\nC. that my friend is coming to see me\nD. after a gap of about twenty years', ['C', 'A', 'B', 'D'], 0);
  PE('en_voice', 2021, 51, 'Choose the correct passive voice form of the given sentence.\nWhy do you waste time?', ['Why is time being wasted by you?', 'Why has time been wasted by you?', 'Why is time been wasted by you?', 'Why is time wasted by you?'], 3);
  PE('en_vocab', 2021, 52, 'Choose the correct antonym of the given word.\nAcquisitive', ['Miserly', 'Austere', 'Frugal', 'Ardent'], 1);
  PE('en_pairs', 2021, 53, 'Fill in the blank with the correct alternative.\nDuck : Duckling : : Hare : ........', ['Cygnet', 'Todpole', 'Piglet', 'Leveret'], 3);
  PE('en_voice', 2021, 54, 'Choose the correct alternative for the given Direct speech :\n"Oh, what a lovely day!" she exclaimed.', ['She exclaimed with pleasure that it was a lovely day.', 'She exclaimed that what a lovely day it was', 'She exclaimed with pleasure that it is a lovely day.', 'All correct.'], 0);
  PE('en_vocab', 2021, 55, 'Choose the correct alternative.\nHe is ........ for his evil deeds.', ['Famous', 'Celebrated', 'Notorious', 'Noted'], 2);
  PE('en_pos', 2021, 56, 'Fill in the blank with the correct alternative.\nReading is easier ........ speaking.', ['to', 'for', 'be', 'than'], 3);
  PE('en_pairs', 2021, 57, 'Identify the mismatched pair from the given alternative.', ['Parrots - squeal', 'Frogs - croak', 'Owls - hoot', 'Horses - neigh'], 0);
  PE('en_read', 2021, 58, 'Choose the correct alternative.\nHe will not come, ........', ['I do not think', 'May think', 'I thought', 'I think'], 3);
  PE('en_vocab', 2021, 59, 'Find out the phrase which can correctly substitute the underlined part of the sentence.\nI saw him make a wry face (underlined: wry face)', ['Show disappointment', 'Feel sick', 'Abuse', 'Cry with pain'], 0);
  PE('en_vocab', 2021, 60, 'Fill in the blank with the correct alternative.\nThe doctor ........ the patient from taking certain medicines.', ['banned', 'prescribed', 'prohibited', 'proscribed'], 2);
  // 2017: 22 Jul 2017, set A, final key (Q. 10 cancelled, Q. 25 two answers — left out)
  const E17pass = 'Passage:\nGandhi recognised that while all men should have equal opportunity, all did not have the same capacity. Some had the ability to earn more than others. But he believed that those who had talent would be performing the work of society if they used their talent wisely and well. Gandhiji said that he would allow a man of intellect to earn more and not suppress his talent. But it was his view that the bulk of his larger earnings should go to the common fund. Those with talent and opportunity would find their fulfilment as trustees. Gandhiji extended this concept of trusteeship to cover all fields of life.\n\n';
  PE('en_pairs', 2017, 1, 'Fill in the blank with the correct alternative Lion : Cub :: Frog : ........', ['Colt', 'Leveret', 'Cygnet', 'Tadpole'], 3);
  PE('en_read', 2017, 2, 'Identify which part of the sentence has an error:\nAccording (A) / to me he is the ideal (B) / choice for performing (C) / this roll (D)', ['D', 'B', 'A', 'C'], 0);
  PE('en_voice', 2017, 3, 'Choose the correct passive voice form of the given sentence:\nSome kind of force was driving me.', ['I am being driven by some kind of force', 'I was being driven by some kind of force', 'I had driven by kind of some force', 'Some kind force of were been driven'], 1);
  PE('en_vocab', 2017, 4, 'Choose the correct \'Antonym\' of the given word Adore:', ['Neglect', 'Overpower', 'Disdain', 'Noble'], 2);
  PE('en_pos', 2017, 5, 'Choose the proper articles or \'x\' if no article is required. We have ........ hour and ........ half for play.', ['the an', 'an a', 'the x', 'x a'], 1);
  PE('en_voice', 2017, 6, 'Choose the correct alternative for the given direct speech:\nUsha said, "What a tall building it is!"\nI. Usha exclaimed with wonder that it was a very tall building\nII. Usha exclaimed with anger that it was building tall\nIII. Usha told that what was a tall building it\nIV. Usha asked if it was tall building', ['Only I', 'Only III', 'Both II and IV', 'Both I and II'], 0);
  PE('en_vocab', 2017, 7, 'Choose the most suitable \'one word\' for the given \'Animals that feed on insects\'', ['Carnivorous', 'Graminivorous', 'Herbivorous', 'Insectivorous'], 3);
  PE('en_read', 2017, 8, 'Select the combination of numbers so that alphabets arranged accordingly will form a meaning word\nT N D R A E\n1 2 3 4 5 6', ['546312', '543612', '543621', '541326'], 2);
  PE('en_read', 2017, 9, 'Rearrange the jumbled parts which are labelled PQRS to produce the correct sequence for given sentence.\nReading books ........\nP : is a habit\nQ : but also enlarges the mind\nR : because it not only increases knowledge\nS : which must be cultivated by everybody', ['PQSR', 'PSRQ', 'SRPQ', 'PQRS'], 1);
  PE('en_pos', 2017, 11, 'Fill in the blank with the correct alternative. It is a news ........ success.', ['of', 'off', 'through', 'above'], 0);
  PE('en_pairs', 2017, 12, 'Fill in the blank with the best alternative\nBulls : Bellow :: Mice : ........', ['Hiss', 'Yell', 'Low', 'Squeak'], 3);
  PE('en_read', 2017, 13, 'Select the correct option', ['What a beautiful house!', 'What ! a beautiful house', 'What a beautiful house?', 'What ? a beautiful house'], 0);
  PE('en_vocab', 2017, 14, 'Choose the correct word to make the sentence meaningful - My father is ........ to the poor people.', ['sad', 'bad', 'happy', 'kind'], 3);
  PE('en_vocab', 2017, 15, 'Pick out the most appropriate pair to fill in the blanks in the same order to make the sentence meaningfully complete. People were ........ of the two brothers because their behaviour seemed ........', ['Cautious, generous', 'Suspicious, unusual', 'anxious, notorious', 'aware, dispassionate'], 1);
  PE('en_trans', 2017, 16, 'Find odd sentence out.', ['Bring a glass of water for me', 'Ask your question', 'The goat eats grass', 'Be ready now'], 2);
  PE('en_vocab', 2017, 17, 'Fill in the blank with the correct alternative. Don\'t ........ time. It is very precious.', ['waist', 'waits', 'west', 'waste'], 3);
  PE('en_pairs', 2017, 18, 'Choose the mismatched pair from the following.', ['child - children', 'foot - feet', 'ox - oxes', 'deer - deer'], 2);
  PE('en_pos', 2017, 19, 'Choose the correct alternative. Let ........ have a nice picnic.', ['we', 'our', 'us', 'ours'], 2);
  PE('en_pairs', 2017, 20, 'Fill in the blank with the best alternative. Pig : Sty :: Rabbit : ?', ['Eyrie', 'Burrow', 'Hive', 'Cell'], 1);
  PE('en_pos', 2017, 21, 'Select the correct option for seeking permission.\nI want to make a call', ['Give me your phone', 'Can I use your phone', 'I use your phone', 'I used your phone'], 1);
  PE('en_read', 2017, 22, 'Choose the correct punctuation mark for the sentence:\nIts 4 Oclock', ['Question mark', 'Comma', 'Exclamatory mark', 'Apostrophe'], 3);
  PE('en_pairs', 2017, 23, 'If fish : shoal then stars :', ['Galaxy', 'Quiver', 'Pile', 'Sheaf'], 0);
  PE('en_vocab', 2017, 24, 'Fill in the blank.\nA tree grows in ........ direction.', ['right', 'left', 'upward', 'downward'], 2);
  PE('en_read', 2017, 26, E17pass + 'Gandhiji believed that a man of intellect should', ['Earn as much as he needs', 'Earn for others not himself', 'Earn more and not suppress his talent', 'Live on charity'], 2);
  PE('en_read', 2017, 27, E17pass + 'Gandhiji never believed in', ['Social equality', 'Equality of opportunities', 'Political equality', 'Complete equality in all respects'], 3);
  PE('en_read', 2017, 28, E17pass + 'Trusteeship Concept of Gandhiji is', ['Philosophy', 'Applicable to social life only', 'Applicable to all fields of life', 'Irrelevant today'], 2);
  PE('en_read', 2017, 29, E17pass + 'According to Gandhiji, one can serve the society', ['If one is talented', 'If one uses one\'s talent wisely', 'If one earns well', 'If one works honestly'], 1);
  PE('en_read', 2017, 30, E17pass + 'The title of the passage should be', ['Gandhiji\'s Character', 'Gandhiji\'s Views', 'Gandhiji\'s Services', 'Gandhiji\'s Philosophy'], 3);
  // 2013: 15 Dec 2013, probable (official) key
  const E13pass = 'Passage:\nNewspapers sell because of news and editorial coverage but it gets more revenue from advertisements. News costs money, while advertisements fetch money. The economics of modern newspapers is such that it can\'t run by just selling news, it has to depend on advertisements. The economics of newspaper publishing requires both subscribers who can afford to buy newspapers and businessmen who can afford to advertise in it. The growth of the press depends on both. Therefore, in newspaper management neither aspect can be neglected.\nCo-ordination among the various departments - editorial, circulation, advertising and production is very essential for effective and better management. The head of various departments must be part of the management of a newspaper. They must be aware of the goals set, policies and future plans of the management. They cannot afford to remain cut off from the main stream of management function. In addition, each department should keep the other department managers informed of those of its activities that will be useful to them. This is a vital aspect of newspapers management.\n\n';
  PE('en_tense', 2013, 1, 'Choose the correct alternative of verb :\n"When we reached the stadium, the players ........ already."', ['have gone', 'went', 'had gone', 'has gone'], 2);
  PE('en_trans', 2013, 2, 'Identify the underlined clause in the sentence :\n"The patient was sure that he would recover (underlined: that he would recover)."', ['Noun Clause', 'Adjective Clause', 'Adverbial Clause of Reason', 'Adverbial Clause of Concession'], 0);
  PE('en_vocab', 2013, 3, 'Choose the correct spelt word :', ['Sattellite', 'Sattelite', 'Satelite', 'Satellite'], 3);
  PE('en_read', 2013, 4, 'Choose the correct \'Figure of Speech\' in the given line :\n"Exult, O shores, and ring O bells !"', ['Simile', 'Metaphor', 'Climax', 'Apostrophe'], 3);
  PE('en_vocab', 2013, 5, 'Choose the correct \'Synonym\' of :\n\'combat\'', ['fight', 'quarrel', 'feud', 'conflict'], 0);
  PE('en_trans', 2013, 6, 'Choose the correct \'Assertive Sentence\' of the given sentence :\n"How can any burglar open the window ?"', ['No burglar couldn\'t open the window.', 'The burglar can\'t open the window.', 'The burglar can open the window.', 'The window can\'t be open by the burglar.'], 1);
  PE('en_voice', 2013, 7, 'Choose the correct \'Indirect Speech\' of the given sentence :\nHe said, "Why have you called here and disturbed me ?"', ['He asked why he has called there and disturbed him.', 'He asked why had he called there and disturbed him.', 'He asked why he had called there and disturbed him.', 'He asked that why he had called there and disturbed him.'], 2);
  PE('en_trans', 2013, 8, 'Select the correct \'neither ........ nor\' answer of the given sentence :\n"Vijayant didn\'t pay attention to parents. He didn\'t learn from teachers."', ['Vijayant neither paid attention to parents nor learnt from teachers.', 'Vijayant paid neither attention to parents nor learnt from teachers.', 'Vijayant neither pay attention to parents nor learn from teachers.', 'Vijayant neither pay attention to parents nor learnt from teachers.'], 0);
  PE('en_trans', 2013, 9, 'Choose the correct \'so ........ that\' sentence of the given sentence :\n"It was too difficult for Keshav to pay heed to the teacher."', ['It was so difficult that Keshav couldn\'t pay heed to the teacher.', 'It was so difficult for Keshav that he couldn\'t pay heed to the teacher.', 'It was so difficult for Keshav that he can\'t pay heed to the teacher.', 'It was so difficult that Keshav could pay heed to the teacher.'], 0);
  PE('en_trans', 2013, 10, 'Select the correct \'Question Tag\' for given sentence :\n"Show me the way to the park."', ['don\'t you ?', 'will me ?', 'will I ?', 'will you ?'], 3);
  PE('en_voice', 2013, 11, 'Choose the correct \'Passive Voice\' of the sentence :\n"Where are you attending the meeting ?"', ['Where are the meeting being attended by you ?', 'Where is the meeting being attended by you ?', 'Where you are being attending the meeting ?', 'Where the meeting is being attended by you ?'], 1);
  PE('en_pos', 2013, 12, 'Choose the correct preposition :\n"Quinine is an effective antidote ........ Malaria."', ['to', 'against', 'for', 'in'], 1);
  PE('en_trans', 2013, 13, 'Choose the correct \'Exclamatory Sentence\' of the given sentence :\n"Mr. Sen was a great educationist."', ['What a great educationist Mr. Sen was !', 'How a great educationist Mr. Sen was !', 'What an educationist Mr. Sen was !', 'What a great educationist was Mr. Sen !'], 0);
  PE('en_vocab', 2013, 14, 'Select the correct \'Opposite Word\' of the given :\n\'integral\'', ['minor', 'major', 'independent', 'essential'], 2);
  PE('en_pos', 2013, 15, 'Choose the correct alternative :\n"Mr. Kumar spoke in ........ low voice."', ['a', 'the', 'an', 'no article'], 0);
  PE('en_trans', 2013, 16, 'Choose the correct \'Comparative Degree\' of the given sentence :\n"The Shatabdi Express is the most comfortable train."', ['The Shatabdi Express is more comfortable than most other trains.', 'The Shatabdi Express is more comfortable than many other train.', 'The Shatabdi Express is much comfortable than any other trains.', 'The Shatabdi Express is more comfortable than any other train.'], 3);
  PE('en_trans', 2013, 17, 'Choose the correct \'used to\' sentence of the given sentence :\n"Rushikesh would find a better job."', ['Rushikesh would used to find a better job.', 'Rushikesh used to find a better job.', 'Rushikesh would used to found a better job.', 'Rushikesh will used to find a better job.'], 1);
  PE('en_trans', 2013, 18, 'Choose the correct \'No Sooner\' sentence of the given sentence :\n"As soon as Srinath put step into the class, the children became silent."', ['No sooner do Srinath put step into the class than the children become silent.', 'No sooner Srinath put step into the class than the children became silent.', 'No sooner do Srinath put step into the class than the children became silent.', 'No sooner did Srinath put step into the class than the children became silent.'], 3);
  PE('en_trans', 2013, 19, 'Choose the correct \'Unless\' sentence of the given sentence :\n"I shall not forgive him if he doesn\'t apologize to me."', ['I shall not forgive him unless he apologizes to me.', 'I shall not forgive him unless he apologized to me.', 'I shall forgive him unless he apologizes to me.', 'Unless he doesn\'t apologize to me, I shall not forgive him.'], 0);
  PE('en_trans', 2013, 20, 'Choose the correct \'Wh - Question\' to get underlined part as answer :\n"We have received your letters (underlined: your letters) this morning."', ['What have we received this morning ?', 'What we have received this morning ?', 'What have we receive this morning ?', 'What we have receive this morning ?'], 0);
  PE('en_trans', 2013, 21, 'Choose the correct \'Not only ........ but also\' answer of the given sentence :\n"I washed my hands and ate my dinner too."', ['Not only I washed my hands but also ate my dinner.', 'I not only washed my hands but also ate my dinner too.', 'I washed not only my hands but also ate my dinner.', 'I not only washed my hands but also ate my dinner.'], 3);
  PE('en_trans', 2013, 22, 'Choose the correct \'Verbal Question\' of the given sentence :\n"He gave witness at the sensational trial."', ['Did he gave witness at the sensational trial ?', 'Does he give witness at the sensational trial ?', 'Did he give witness at the sensational trial ?', 'Did give he witness at the sensational trial ?'], 2);
  PE('en_voice', 2013, 23, 'Choose the correct \'Passive Voice\' of the given sentence :\n"The thieves had broken the back door."', ['The back door had broken by the thieves.', 'The back door had been broken by the thieves.', 'The back door had been broken by them.', 'The back door has been broken by the thieves.'], 1);
  PE('en_pos', 2013, 24, 'Choose the correct alternative :\n"Mr. Kedar becomes ........ S.P. of Pune District."', ['the', 'an', 'a', 'no article'], 1);
  PE('en_trans', 2013, 25, 'Choose the correct \'Degree Sentence\' from the given sentences :', ['Dr. Ganesh is one of the most popular teachers on our class.', 'Dr. Ganesh is one of the most popular teacher on our class.', 'Dr. Ganesh is the most popular teachers on our class.', 'Dr. Ganesh is more popular teachers on our class.'], 0);
  PE('en_read', 2013, 26, E13pass + 'The growth of a newspaper depends on :', ['subscribers and advertisers', 'advertisers', 'large scale subscribers', 'the editorial and news coverage'], 0);
  PE('en_read', 2013, 27, E13pass + 'The word \'Vital\' as used in the context means :', ['healthy', 'primary', 'lively', 'important'], 3);
  PE('en_read', 2013, 28, E13pass + 'The main idea of the first paragraph of the passage is :', ['The economics of newspaper publishing.', 'The importance of advertisements.', 'News and editorial coverage.', 'The growth of the press.'], 0);
  PE('en_read', 2013, 29, E13pass + 'The heads of departments must know about :', ['goals and money', 'goals, policies and plans', 'better management', 'the growth of press'], 1);
  PE('en_read', 2013, 30, E13pass + 'The main idea of the second paragraph of the passage is :', ['The future of newspapers.', 'How to sell newspapers ?', 'Effective newspaper management', 'The role of the heads of departments.'], 3);
  // 2014 and 2016: no official key in the PDF → answered by grammar rule / the passage; doubtful ones (2014 Q. 12, 13) left out
  const PEN = (les, y, n, q, o, k) => PYQ.push([les, `TET ${y} · Q. ${n} (answer by rule)`, q, o, k, { q, o }]);
  const E14pass = 'Passage:\nThe villager has customarily been very conservative in his attitude and approach. He is reluctant to change his traditional way of thinking and doing things. His attitude, in many respects, is : \'home-made is best\'. For instance, most cattle-farmers in the villages, prefer to feed their cows and buffaloes with a home-mix comprising of local oil-cakes like mustard or cottonseed, pulses, jaggery, salt etc. It takes numerous visits, hard-convincing, daily trials and experiments to convince rural cattle farmer that compound feeds, scientifically formulated, improve yield of milk, without any incremental costs.\nThe old-age values and attitudes towards caste, creed, women, time and money take time to change. The villager has traditionally been a believer in the philosophy of Karma or Fate. He has found it more convenient to blame his economic destitution, poor living conditions, and straitened social status on \'Bhagya\', \'Karma\' or \'Fate\'. The security that the villagers find in the \'status quo\', acts as discentive to change and experiment, in the short run. Many of these antiquated attitudes, value system and outlooks are changing, due to improved levels of awareness and education. However, the rate of change is sluggish. Attitudes that have fossilised over the centuries, do take time to change.\n\n';
  const E16pass = 'Passage:\nThe capitalist system of society does not foster healthy relations among human beings. A few people own all the means of production and others - though nominally free have to sell their labour under conditions imposed upon them. The emphasis of capitalism being on the supreme importance of material wealth the intensity of its appeal is to the acquisitive intensity. It promotes worship of economic power with little regard to the means employed for its acquisition and the end that it serves. By its exploitation of human beings to the limits of endurance its concentration is on the largest profit rather than maximum production. Thus the division of human family is done on the basis of economic circumstance. All this is injurious to division of human dignity. And when the harrowed poor turn to the founders of religion for succour, they rather offer a subtle defence of the established order. They promise future happiness for their present suffering and conjure up visions of paradise to redress the balance to soothe the suffering and the revolt of the tortured men. The system imposes injustice, the religion justifies it.\n\n';
  PEN('en_pairs', 2014, 1, 'The place where \'tiger\' lives is called :', ['convent', 'kennel', 'lair', 'stable'], 2);
  PEN('en_vocab', 2014, 2, 'The \'Noun\' form of \'Describe\' is :', ['Description', 'Distribution', 'Describtion', 'Descripsion'], 0);
  PEN('en_pos', 2014, 3, 'Choose grammatically correct sentence from the given sentences :', ['Please explain me the problem.', 'Please explain for me the problem.', 'Please explain to me the problem.', 'Please explain with me the problem.'], 2);
  PEN('en_tense', 2014, 4, 'Complete the statement in the newspaper report under the following heading by choosing correct verb form from the alternatives :\nA cup of coffee cuts risk of diabetes by 7% :\n"An American study has shown that every extra cup of coffee ........ by 7%."', ['had cut the risk of diabetes', 'will soon cut the risk of diabetes', 'cut the risk of diabetes', 'cuts the risk of diabetes'], 3);
  PEN('en_pairs', 2014, 5, 'The young one of the \'horse\' is called :', ['fawn', 'colt', 'cub', 'porkling'], 1);
  PEN('en_read', 2014, 6, 'Rearrange given parts of the sentence so as to form the most complete meaningful sentence :\nAshoka was successful...\nP – by the cruelty and horrors of war that he renounced it\nQ – he was so disgusted\nR – in this military operations\nS – and alone among conquerors', ['PSQR', 'QPRS', 'RSQP', 'SQPR'], 2);
  PEN('en_pairs', 2014, 7, 'The cry of the \'owls\' is called :', ['hoot', 'croak', 'grunt', 'scream'], 0);
  PEN('en_vocab', 2014, 8, 'Choose correctly spelt word from those given below :', ['Hipocryen', 'Hypocrisy', 'Hippocrisy', 'Hypocrasy'], 1);
  PEN('en_pos', 2014, 9, 'Name \'Part of Speech\' in the given sentence which is underlined :\n"Generally beauty (underlined: beauty) dwells in form."', ['Common Noun', 'Proper Noun', 'Collective Noun', 'Abstract Noun'], 3);
  PEN('en_pos', 2014, 10, 'Choose correct alternative from those given below :\n"Sukumar was ........ first person to arrive."', ['a', 'an', 'no article', 'the'], 3);
  PEN('en_pos', 2014, 11, 'Choose correct preposition in the given sentence :\n"The robbers broke ........ his shop and looted it."', ['in', 'open', 'into', 'no preposition'], 2);
  PEN('en_trans', 2014, 14, 'Identify the underlined clause :\n"Tell me why you did this (underlined: why you did this)."', ['Adjective Clause', 'Noun Clause', 'Adverb Clause of Time', 'Adverb Clause of Interrogation'], 1);
  PEN('en_trans', 2014, 15, 'Choose correct \'No sooner ........ than\' sentence of the given sentence :\n"Kedar was frightened when the needle of the compass jumped."', ['No sooner was Kedar frightened than the needle of the compass jumped.', 'No sooner did Kedar frighten than the needle of the compass jumped.', 'No sooner did the needle of the compass jump than Kedar was frightened.', 'No sooner Kedar was frightened than the needle of the compass jumped.'], 2);
  PEN('en_voice', 2014, 16, 'Choose correct \'Passive Voice\' sentence of the given sentence :\n"Didn\'t the fire damage the house ?"', ['Didn\'t the house damaged by the fire ?', 'Was the house not damaged by the fire ?', 'Did the house not damaged by the fire ?', 'Were the house not damaged by the fire ?'], 1);
  PEN('en_read', 2014, 17, 'Find out the part which has an error :\n"He is very blind (a) / to read (b) / the smallest of prints. (c) / No error. (d)"', ['d', 'c', 'b', 'a'], 3);
  PEN('en_vocab', 2014, 18, 'Choose correct \'Synonym\' of \'Nasty\' :', ['unpleasant', 'natural', 'genuine', 'emotional'], 0);
  PEN('en_vocab', 2014, 19, 'Choose \'Opposite\' of \'Pertinent\' :', ['extraneous', 'paltry', 'appropriate', 'pleasant'], 0);
  PEN('en_vocab', 2014, 20, 'Choose one-word for the given :\n"A man who dances to the tunes of his wife."', ['slave', 'chun', 'effeminate', 'henpecked'], 3);
  PEN('en_trans', 2014, 21, 'Choose correct \'Wh-Question\' to get the underlined part as answer :\n"Mrs. Chaitrali grew black lady rose (underlined: black lady rose) in her garden."', ['What Mrs. Chaitrali grew in her garden ?', 'What were Mrs. Chaitrali grow in her garden ?', 'What did Mrs. Chaitrali grow in her garden ?', 'What was Mrs. Chaitrali grow in her garden ?'], 2);
  PEN('en_vocab', 2014, 22, 'Choose correct alternative for the given :\n"An insect which has many legs."', ['Verternate', 'Centipede', 'Mammal', 'Herbivores'], 1);
  PEN('en_tense', 2014, 23, 'Which of the following expresses the past perfect continuous tense ?', ['He is writing when there was a loud explosion.', 'He was writing when there was a loud explosion.', 'He had been writing when there was a loud explosion.', 'He had writing when there was a loud explosion.'], 2);
  PEN('en_trans', 2014, 24, 'Choose correct \'Yes/No type question\' of the given sentence :\n"Sanjay will have completed his journey."', ['Will Sanjay have completed his journey ?', 'Have Sanjay completed his journey ?', 'Have Sanjay will completed his journey ?', 'Will have Sanjay completed his journey ?'], 0);
  PEN('en_read', 2014, 25, 'Identify figure of speech in the given line :\n"O, my love\'s like the melodie."', ['Simile', 'Irony', 'Metaphor', 'Pun'], 0);
  PEN('en_read', 2014, 26, E14pass + 'What does the phrase \'home-made is best\' imply ?', ['People should go in for Swadeshi because it is home-made.', 'Change for the sake of change is not good.', 'The best should not be discarded.', 'Whatever is being practised is better than what is new.'], 3);
  PEN('en_read', 2014, 27, E14pass + 'When will you call a person conservative in his attitude and approach ?', ['When he would like to try out every new idea before accepting it.', 'When he sticks to old ways of thinking and doing.', 'When he solves his problems through tried out methods.', 'When he imputes motives to change-agents.'], 1);
  PEN('en_read', 2014, 28, E14pass + 'What is the best method to convince average Indian Villager about the superiority of a new cattle-feed ?', ['Home-visits', 'Discussion', 'Field Demonstration', 'Distribution of related literature'], 2);
  PEN('en_read', 2014, 29, E14pass + 'Which of the following is not the usual reason offered by an average Indian Villager for his poverty ?', ['It is a result of some of his bad deeds committed in this or the previous birth.', 'It is God\'s will.', 'It is because of his resistance to new ideas.', 'It is his destiny.'], 2);
  PEN('en_read', 2014, 30, E14pass + 'Why does a villager feel secure in maintaining \'status quo\' ?', ['Because change is seldom for the better.', 'Because whatever is known should be the best.', 'Because of the imagined risk involved in trying a new approach.', 'Because too many people go without advising him.'], 2);
  PEN('en_vocab', 2016, 1, 'Choose the \'mis-spelt\' word from the given words :', ['progression', 'profession', 'privelige', 'prerequisite'], 2);
  PEN('en_trans', 2016, 2, 'Select the correct name of the underlined clause :\nThat the train will be late (underlined: That the train will be late) is certain.', ['Noun Clause', 'Adverb Clause', 'Adjective Clause', 'Relative Clause'], 0);
  PEN('en_voice', 2016, 3, 'Choose the correct \'active voice\' sentence of the given sentence :\nLeopards are surrounded by human settlements.', ['Human settlements surrounded leopards.', 'Human settlements surrounds leopards.', 'Human settlement have surrounded leopards.', 'Human settlements surround leopards.'], 3);
  PEN('en_tense', 2016, 4, 'Choose the correct \'past perfect tense\' sentence from the given sentences :', ['Around 7pm., the power had gone off.', 'Around 7pm., the power has gone off.', 'Around 7pm., the power has went off.', 'Around 7pm., the power was gone off.'], 0);
  PEN('en_voice', 2016, 5, 'Select the correct \'indirect speech\' sentence of the given sentence :\nMr. Khan said, "How beautiful it is to get our cars cleaned !"', ['Mr. Khan exclaimed it was very beautiful to get their cars cleaned.', 'Mr. Khan exclaimed that it was very beautiful to get their cars cleaned.', 'Mr. Khan exclaimed that it was very beautiful to got their cars clean.', 'Mr. Khan exclaimed that it wasn\'t very beautiful to get their cars cleaned.'], 1);
  PEN('en_vocab', 2016, 6, 'The correct \'Synonym\' of \'Predict\' is :', ['observe', 'assert', 'foretell', 'explain'], 2);
  PEN('en_vocab', 2016, 7, 'Choose the correct opposite of \'endow\' :', ['divert', 'dispossess', 'rob', 'snatch'], 1);
  PEN('en_read', 2016, 8, 'Choose the correct part of the sentence that has an error :\nNeither did he (a) / accept the punishment (b) / or apologised (c) / for his mistake. (d)', ['a', 'b', 'c', 'd'], 2);
  PEN('en_trans', 2016, 9, 'Select the correct \'degree sentence\' of the given sentence :\nDogs are easier to catch than deer or boar.', ['Deer or boar are not as easy to catch as dogs.', 'Dogs are the easiest to catch.', 'Deer or boar are as easy to catch as dogs.', 'Dogs aren\'t as easy to catch as deer or boar.'], 0);
  PEN('en_pos', 2016, 10, 'Choose the correct preposition in the given sentence :\nKiran was innocent ........ the guilt.', ['of', 'after', 'with', 'on'], 0);
  PEN('en_vocab', 2016, 11, 'The phrase \'A dark horse\' means :', ['An unknown person', 'A nightmare', 'A black horse', 'An unforeseen competitor'], 3);
  PEN('en_read', 2016, 12, 'Choose the grammatically wrong sentence :', ['Neither he nor I was there.', 'Many a glorious deeds were done.', 'Our followers are but a handful.', 'Everyone of the boys loves the ride.'], 1);
  PEN('en_vocab', 2016, 13, '\'The study of birds\' is called :', ['petrology', 'ornithology', 'orthoepy', 'pedagogy'], 1);
  PEN('en_trans', 2016, 14, 'Choose the correct \'question tag\' for the given sentence :\nThere has been a lot of improvement.', ['has there ?', 'hasn\'t been there ?', 'hasn\'t it ?', 'hasn\'t there ?'], 3);
  PEN('en_vocab', 2016, 15, 'The phobia about \'travel\' is called :', ['hodophobia', 'nyctophobia', 'biblophobia', 'peniphobia'], 0);
  PEN('en_pairs', 2016, 16, 'The diminutive of \'statue\' is :', ['structural', 'statuete', 'statuette', 'statuetate'], 2);
  PEN('en_pairs', 2016, 17, 'The sound of \'hoofs\' is called :', ['clang', 'croak', 'clatter', 'hoot'], 2);
  PEN('en_vocab', 2016, 18, '\'A place for ammunition and weapons\' is called :', ['Arena', 'Arsenal', 'Asylum', 'Pantry'], 1);
  PEN('en_pairs', 2016, 19, '\'The young one of eagle\' is called :', ['Eaglet', 'Eagling', 'Cygnet', 'Eagle'], 0);
  PEN('en_voice', 2016, 20, 'Choose the correct answer of the given sentence :\nGive advice on this problem.', ['Let advice be given on that problem.', 'Let advice be gave on this problem.', 'Let be advice given on this problem.', 'Let advice be given on this problem.'], 3);
  PEN('en_trans', 2016, 21, 'Choose the correct \'Hardly ........ when\' sentence of the given sentence :\nAs soon as Keku came home, all were happy.', ['Hardly had Keku come home when all were happy.', 'Hardly had Keku came home when all were happy.', 'Hardly had Keku came home when all are happy.', 'Hardly Keku came home when all were happy.'], 0);
  PEN('en_tense', 2016, 22, 'Choose the appropriate alternative to fill in the blank :\nIf K. Nath had gone away, we ........ him.', ['missed', 'would have missed', 'would miss', 'will miss'], 1);
  PEN('en_trans', 2016, 23, 'Choose the correct \'not only ........ but also\' of the given sentence.\nThe boys let out a hurrah and started jumping about.', ['Not only the boys let out a hurrah but also started jumping about.', 'The boys let out not only hurrah but also started jumping about.', 'The boys not only let out a hurrah but also started jumping about.', 'The boys let out hurrah not only started but jumping about also.'], 2);
  PEN('en_trans', 2016, 24, 'Choose the correct \'Wh-Question\' to get underlined part as answer :\nThe ten-member team set up a cage (underlined: a cage) with a live bait.', ['What did the ten-member team set up with a live bait ?', 'What do the ten-member team set up with a live bait ?', 'What did the ten-member team sat up with a live bait ?', 'What the ten-member team did set up with a live bait ?'], 0);
  PEN('en_voice', 2016, 25, 'Choose the correct \'active voice\' sentence from the given sentences :', ['Some children were given money.', 'I\'ll miss out on a few people.', 'Cricket had been played for India.', 'Keku was sent to Latur for higher education.'], 1);
  PEN('en_read', 2016, 26, E16pass + 'The passage indicates that the capitalist system is :', ['prosperous', 'fair', 'ambitious', 'dehumanising'], 3);
  PEN('en_read', 2016, 27, E16pass + 'The established order is supported by religion to :', ['Perpetuate the injustice imposed by the capitalist system.', 'Alleviate the suffering of the poor in the capitalist system.', 'Balance the suffering of the poor with hopes of future rewards.', 'Help the tortured men to seek redress.'], 0);
  PEN('en_read', 2016, 28, E16pass + 'In a capitalist system :', ['the means justify the ends.', 'the means endorsed by religion are strictly followed.', 'means which lead to exploitation are strictly prohibited.', 'the ends justify the means.'], 3);
  PEN('en_read', 2016, 29, E16pass + 'Capitalism is injurious to human relations because it divides society into two groups, i.e. :', ['exploiters and exploited.', 'working and non-working.', 'religious and irreligious.', 'buyers and sellers.'], 0);
  PEN('en_read', 2016, 30, E16pass + 'In a capitalistic system of society each man wishes :', ['to produce maximum wealth.', 'to have visions of paradise.', 'to acquire maximum wealth.', 'to soothe the sufferings of others.'], 2);
  /* ═════════════ 5. परिसर अभ्यास (प्र. 121–150) — 12 धडे, मराठी + English (पेपरमध्ये दोन्ही भाषा). विज्ञानाची माहिती शालेय पुस्तके + Sources\Books\Science वरून तपासली (owner 2026-12-06) ═════════════ */
  const VR = (les, c, rows) => rows.forEach(([a, b]) => rel(les, c, a, Array.isArray(b) ? b : [b]));
  // ── 1. प्राचीन भारत ──
  cat('vharappa', r => [`"${r}" — हे वर्णन कोणत्या हडप्पा स्थळाचे?`, `"${r}" — which Harappan site is this?`], l => [`${l} हे स्थळ कोठे / कशासाठी प्रसिद्ध?`, `What is ${l} known for?`], null, ['स्थळ|Site', 'माहिती|About']);
  VR('ev_anc', 'vharappa', [['हडप्पा|Harappa', 'पंजाब (पाकिस्तान), रावी नदीकाठी — पहिले उत्खनन (1921)|Punjab (Pakistan), on the Ravi — first excavated (1921)'], ['मोहेंजोदडो|Mohenjo-daro', 'सिंध, सिंधू नदीकाठी — महास्नानगृह|Sindh, on the Indus — the Great Bath'],
    ['लोथल|Lothal', 'गुजरात — गोदी (बंदर)|Gujarat — dockyard'], ['धोलावीरा|Dholavira', 'गुजरात (कच्छ) — जलव्यवस्थापन|Gujarat (Kutch) — water management'], ['कालीबंगन|Kalibangan', 'राजस्थान — नांगरलेले शेत|Rajasthan — ploughed field'],
    ['राखीगढी|Rakhigarhi', 'हरियाणा — सर्वात मोठे स्थळ|Haryana — the largest site'], ['दायमाबाद|Daimabad', 'महाराष्ट्र (अहमदनगर), प्रवरा नदीकाठी|Maharashtra (Ahmednagar), on the Pravara']]);
  cat('vdharma', r => [`"${r}" — हे कोणत्या धर्माशी संबंधित?`, `"${r}" — which religion is this linked with?`], l => [`${l} धर्माशी संबंधित योग्य बाब कोणती?`, `Which is linked with ${l}?`], l => [`${l} धर्माशी संबंधित नसलेली बाब कोणती?`, `Which is NOT linked with ${l}?`], ['धर्म|Religion', 'संबंधित|Linked']);
  VR('ev_anc', 'vdharma', [['बौद्ध|Buddhism', ['गौतम बुद्ध|Gautama Buddha', 'अष्टांगिक मार्ग|the Eightfold Path', 'त्रिपिटक|Tripitaka', 'सारनाथ येथे पहिले प्रवचन|first sermon at Sarnath']],
    ['जैन|Jainism', ['वर्धमान महावीर|Vardhamana Mahavira', 'पंचमहाव्रते|five great vows', '24 तीर्थंकर|24 Tirthankaras', 'त्रिरत्ने|Triratna']]]);
  SEQ.ev_anc = [['मानवी इतिहासातील कालखंडांचा|the ages of human history', ['पुराश्मयुग|Palaeolithic', 'मध्याश्मयुग|Mesolithic', 'नवाश्मयुग|Neolithic', 'ताम्रपाषाण युग|Chalcolithic', 'लोहयुग|Iron Age']]];
  cat('vdyn', r => [`"${r}" यांनी कोणत्या राजवंशाची स्थापना केली?`, `${r} founded which dynasty?`], l => [`${l} राजवंशाचा संस्थापक कोण?`, `Who founded the ${l} dynasty?`], null, ['राजवंश|Dynasty', 'संस्थापक|Founder']);
  VR('ev_anc', 'vdyn', [['मौर्य|Maurya', 'चंद्रगुप्त मौर्य|Chandragupta Maurya'], ['सातवाहन|Satavahana', 'सिमुक|Simuka'], ['वाकाटक|Vakataka', 'विंध्यशक्ती|Vindhyashakti'], ['राष्ट्रकूट|Rashtrakuta', 'दंतिदुर्ग|Dantidurga'], ['देवगिरीचे यादव|Yadavas of Devagiri', 'भिल्लम पाचवा|Bhillama V']]);
  // ── 2. शिवकाल ──
  cat('vasht', r => [`अष्टप्रधान मंडळात "${r}" ही जबाबदारी कोणाची?`, `In the Ashtapradhan, whose duty was "${r}"?`], l => [`अष्टप्रधान मंडळात ${l} यांच्याकडे कोणती जबाबदारी होती?`, `What was the duty of the ${l}?`], null, ['पद|Post', 'जबाबदारी|Duty']);
  VR('ev_shiv', 'vasht', [['पेशवे (पंतप्रधान)|Peshwa', 'संपूर्ण राज्यकारभार|the whole administration'], ['अमात्य (मुजुमदार)|Amatya', 'जमाखर्च, हिशेब|accounts'], ['सचिव (सुरनीस)|Sachiv', 'सरकारी आज्ञापत्रे तयार करणे|drafting royal edicts'], ['मंत्री (वाकनीस)|Mantri', 'पत्रव्यवहार व राजाच्या दैनंदिन नोंदी|correspondence and the king\'s daily records'],
    ['सेनापती (सरनौबत)|Senapati', 'सैन्य|the army'], ['सुमंत (डबीर)|Sumant', 'परराष्ट्र व्यवहार|foreign affairs'], ['न्यायाधीश|Nyayadhish', 'न्यायनिवाडा|justice'], ['पंडितराव (दानाध्यक्ष)|Panditrao', 'धार्मिक कारभार, दानधर्म|religious affairs and charity']]);
  cat('vfort', r => [`"${r}" — हा किल्ला कोणता?`, `"${r}" — which fort is this?`], l => [`${l} किल्ला कशासाठी प्रसिद्ध?`, `What is ${l} fort known for?`], null, ['किल्ला|Fort', 'घटना|Event']);
  VR('ev_shiv', 'vfort', [['शिवनेरी|Shivneri', 'शिवाजी महाराजांचा जन्म (1630)|birth of Shivaji Maharaj (1630)'], ['तोरणा|Torna', 'स्वराज्याचे तोरण (1646)|first fort of Swarajya (1646)'], ['राजगड|Rajgad', 'स्वराज्याची पहिली राजधानी|the first capital'],
    ['प्रतापगड|Pratapgad', 'अफजलखानाचा वध (1659)|killing of Afzal Khan (1659)'], ['पन्हाळा|Panhala', 'सिद्दी जौहरचा वेढा (1660)|siege by Siddi Jauhar (1660)'], ['पुरंदर|Purandar', 'पुरंदरचा तह (1665)|Treaty of Purandar (1665)'],
    ['रायगड|Raigad', 'राज्याभिषेक (1674), राजधानी|coronation (1674), capital'], ['सिंधुदुर्ग|Sindhudurg', 'मालवणजवळील सागरी किल्ला|sea fort near Malvan']]);
  SEQ.ev_shiv = [['शिवकालीन घटनांचा|events of Shivaji\'s time', ['तोरणा जिंकला (1646)|Torna won (1646)', 'अफजलखान वध (1659)|Afzal Khan killed (1659)', 'शाहिस्तेखानावर छापा (1663)|raid on Shaista Khan (1663)', 'पुरंदरचा तह (1665)|Treaty of Purandar (1665)', 'आग्र्याहून सुटका (1666)|escape from Agra (1666)', 'राज्याभिषेक (1674)|coronation (1674)']]];
  // ── 3. आधुनिक भारत ──
  cat('vsudh', r => [`"${r}" — याची स्थापना कोणी केली?`, `Who founded "${r}"?`], l => [`${l} यांनी स्थापन केलेली संस्था कोणती?`, `Which body did ${l} found?`], null, ['समाजसुधारक|Reformer', 'संस्था|Body']);
  VR('ev_mod', 'vsudh', [['महात्मा जोतीराव फुले|Mahatma Jotirao Phule', 'सत्यशोधक समाज (1873)|Satyashodhak Samaj (1873)'], ['राजा राममोहन रॉय|Raja Rammohan Roy', 'ब्राह्मो समाज (1828)|Brahmo Samaj (1828)'], ['स्वामी दयानंद सरस्वती|Swami Dayanand Saraswati', 'आर्य समाज (1875)|Arya Samaj (1875)'],
    ['डॉ. आत्माराम पांडुरंग|Dr Atmaram Pandurang', 'प्रार्थना समाज (1867)|Prarthana Samaj (1867)'], ['स्वामी विवेकानंद|Swami Vivekananda', 'रामकृष्ण मिशन (1897)|Ramakrishna Mission (1897)'], ['डॉ. बाबासाहेब आंबेडकर|Dr B. R. Ambedkar', 'बहिष्कृत हितकारिणी सभा (1924)|Bahishkrit Hitakarini Sabha (1924)'],
    ['कर्मवीर भाऊराव पाटील|Karmaveer Bhaurao Patil', 'रयत शिक्षण संस्था (1919)|Rayat Shikshan Sanstha (1919)'], ['गोपाळ कृष्ण गोखले|Gopal Krishna Gokhale', 'भारत सेवक समाज (1905)|Servants of India Society (1905)'], ['पंडिता रमाबाई|Pandita Ramabai', 'शारदा सदन (1889)|Sharada Sadan (1889)']]);
  cat('vpaper', r => [`"${r}" हे वृत्तपत्र कोणी सुरू केले?`, `Who started the newspaper "${r}"?`], l => [`${l} यांनी सुरू केलेले वृत्तपत्र कोणते?`, `Which newspaper did ${l} start?`], l => [`खालीलपैकी कोणते वृत्तपत्र ${l} यांचे नाही?`, `Which newspaper was NOT started by ${l}?`], ['संपादक|Editor', 'वृत्तपत्र|Newspaper']);
  VR('ev_mod', 'vpaper', [['बाळशास्त्री जांभेकर|Balshastri Jambhekar', 'दर्पण (पहिले मराठी, 1832)|Darpan (first Marathi, 1832)'], ['लोकमान्य टिळक|Lokmanya Tilak', ['केसरी|Kesari', 'मराठा|Maratha']], ['गोपाळ गणेश आगरकर|Gopal Ganesh Agarkar', 'सुधारक|Sudharak'],
    ['डॉ. बाबासाहेब आंबेडकर|Dr B. R. Ambedkar', ['मूकनायक|Mooknayak', 'बहिष्कृत भारत|Bahishkrit Bharat']], ['कृष्णराव भालेकर|Krishnarao Bhalekar', 'दीनबंधू|Deenbandhu'], ['महात्मा गांधी|Mahatma Gandhi', ['यंग इंडिया|Young India', 'हरिजन|Harijan']], ['जेम्स ऑगस्टस हिकी|James Augustus Hicky', 'बंगाल गॅझेट (भारतातील पहिले, 1780)|Bengal Gazette (India\'s first, 1780)']]);
  cat('vevent', r => [`"${r}" — ही कोणती घटना?`, `"${r}" — which event is this?`], l => [`${l} — योग्य माहिती कोणती?`, `${l} — which is correct?`], null, ['घटना|Event', 'वर्ष व माहिती|Year and detail']);
  VR('ev_mod', 'vevent', [['बंगालची फाळणी|Partition of Bengal', '1905 — लॉर्ड कर्झन|1905 — Lord Curzon'], ['जालियनवाला बाग हत्याकांड|Jallianwala Bagh massacre', '1919 — अमृतसर|1919 — Amritsar'], ['चौरीचौरा घटना|Chauri Chaura incident', '1922 — असहकार चळवळ मागे|1922 — Non-cooperation withdrawn'],
    ['काकोरी कट|Kakori conspiracy', '1925 — रामप्रसाद बिस्मिल|1925 — Ram Prasad Bismil'], ['दांडी यात्रा|Dandi March', '1930 — मिठाचा सत्याग्रह|1930 — salt satyagraha'], ['चले जाव चळवळ|Quit India Movement', '1942 — गवालिया टँक, मुंबई|1942 — Gowalia Tank, Mumbai']]);
  SEQ.ev_mod = [['स्वातंत्र्यलढ्यातील घटनांचा|freedom-struggle events', ['1857 चा उठाव|Revolt of 1857', 'काँग्रेसची स्थापना (1885)|Congress founded (1885)', 'बंगाल फाळणी (1905)|Partition of Bengal (1905)', 'जालियनवाला बाग (1919)|Jallianwala Bagh (1919)', 'दांडी यात्रा (1930)|Dandi March (1930)', 'चले जाव (1942)|Quit India (1942)', 'स्वातंत्र्य (1947)|Independence (1947)']]];
  // ── 4. महाराष्ट्र ──
  cat('vcave', r => [`"${r}" जिल्ह्यातील लेणी कोणती?`, `Which caves are in ${r} district?`], l => [`${l} लेणी कोणत्या जिल्ह्यात आहेत?`, `In which district are the ${l} caves?`], l => [`खालीलपैकी कोणती लेणी ${l} जिल्ह्यात नाहीत?`, `Which caves are NOT in ${l} district?`], ['जिल्हा|District', 'लेणी|Caves']);
  VR('ev_mah', 'vcave', [['छत्रपती संभाजीनगर (औरंगाबाद)|Chhatrapati Sambhajinagar', ['अजिंठा|Ajanta', 'वेरूळ|Ellora', 'पितळखोरा|Pitalkhora']], ['पुणे|Pune', ['कार्ले|Karla', 'भाजे|Bhaja']], ['रायगड|Raigad', 'घारापुरी (एलिफंटा)|Elephanta'], ['नाशिक|Nashik', 'पांडवलेणी|Pandavleni'], ['मुंबई उपनगर|Mumbai Suburban', 'कान्हेरी|Kanheri']]);
  cat('vtribe', r => [`"${r}" — येथे प्रामुख्याने कोणती आदिवासी जमात राहते?`, `Which tribe mainly lives in ${r}?`], l => [`${l} जमात प्रामुख्याने कोठे राहते?`, `Where do the ${l} mainly live?`], null, ['जमात|Tribe', 'प्रदेश|Region']);
  VR('ev_mah', 'vtribe', [['वारली|Warli', 'पालघर, ठाणे|Palghar, Thane'], ['भिल्ल|Bhil', 'धुळे, नंदुरबार, जळगाव|Dhule, Nandurbar, Jalgaon'], ['पावरा|Pawara', 'नंदुरबार (सातपुडा)|Nandurbar (Satpura)'], ['गोंड|Gond', 'गडचिरोली, चंद्रपूर|Gadchiroli, Chandrapur'], ['माडिया|Madia', 'गडचिरोली (भामरागड)|Gadchiroli (Bhamragad)'], ['कोरकू|Korku', 'अमरावती (मेळघाट)|Amravati (Melghat)'], ['कातकरी|Katkari', 'रायगड|Raigad']]);
  cat('vfolk', r => [`"${r}" — ही कोणती लोककला?`, `"${r}" — which folk art is this?`], l => [`${l} — योग्य माहिती कोणती?`, `${l} — which is correct?`], null, ['लोककला|Folk art', 'माहिती|About']);
  VR('ev_mah', 'vfolk', [['दशावतार|Dashavatar', 'कोकणातील (सिंधुदुर्ग) लोकनाट्य|folk drama of Konkan (Sindhudurg)'], ['पोवाडा|Powada', 'शौर्याचे गीत (शाहीर)|ballad of bravery'], ['भारूड|Bharud', 'रूपकातून उपदेश — संत एकनाथ|teaching through metaphor — Sant Eknath'], ['तारपा नृत्य|Tarpa dance', 'वारली जमातीचे नृत्य|dance of the Warli'], ['कोळीनृत्य|Koli dance', 'समुद्रकिनाऱ्यावरील मच्छीमारांचे नृत्य|dance of the coastal fisherfolk'], ['वासुदेव|Vasudev', 'पहाटे गाणी म्हणत दान मागणारा|sings at dawn and asks for alms']]);
  TF.push(['ev_mah', 'महाराष्ट्राच्या निर्मितीबाबत|the formation of Maharashtra', ['महाराष्ट्र राज्याची स्थापना 1 मे 1960 रोजी झाली|Maharashtra was formed on 1 May 1960', 'संयुक्त महाराष्ट्र लढ्यात 106 हुतात्मे झाले|106 martyrs fell in the Samyukta Maharashtra movement', 'पहिले मुख्यमंत्री यशवंतराव चव्हाण|the first Chief Minister was Yashwantrao Chavan', 'मराठवाडा 17 सप्टेंबर 1948 रोजी निजामापासून मुक्त झाला|Marathwada was freed from the Nizam on 17 September 1948'],
    ['महाराष्ट्राची स्थापना 26 जानेवारी 1950 रोजी झाली|Maharashtra was formed on 26 January 1950', 'पहिले मुख्यमंत्री वसंतराव नाईक|the first Chief Minister was Vasantrao Naik', 'मराठवाडा 15 ऑगस्ट 1947 रोजीच मुक्त झाला|Marathwada was freed on 15 August 1947', 'संयुक्त महाराष्ट्रात गुजरातचाही समावेश राहिला|Gujarat stayed in the state']]);
  // ── 5. नागरिकशास्त्र ──
  cat('vpost', r => [`"${r}" — हे कोणत्या पदाबद्दल?`, `"${r}" — which post is this?`], l => [`${l} यांच्याबाबत योग्य विधान कोणते?`, `Which is true of the ${l}?`], l => [`${l} यांच्याबाबत अयोग्य विधान कोणते?`, `Which is NOT true of the ${l}?`], ['पद|Post', 'माहिती|About']);
  VR('ev_civ', 'vpost', [['राष्ट्रपती|President', ['संसद व विधानसभांचे निर्वाचित सदस्य निवडतात|elected by elected MPs and MLAs', 'तिन्ही सेनादलांचे सर्वोच्च सेनापती|supreme commander of the armed forces', 'राज्यपाल व पंतप्रधानांची नेमणूक करतात|appoints Governors and the Prime Minister']],
    ['उपराष्ट्रपती|Vice-President', 'राज्यसभेचे पदसिद्ध सभापती|ex-officio Chairman of the Rajya Sabha'], ['पंतप्रधान|Prime Minister', 'लोकसभेतील बहुमत पक्षाचे नेते|leader of the majority party in the Lok Sabha'],
    ['राज्यपाल|Governor', ['राष्ट्रपती नेमतात|appointed by the President', 'मुख्यमंत्र्यांची नेमणूक करतात|appoints the Chief Minister', 'विधान परिषदेवर काही सदस्य नामनिर्देशित करतात|nominates some members of the Legislative Council']],
    ['लोकसभा अध्यक्ष|Speaker of the Lok Sabha', 'लोकसभा सदस्य आपल्यातून निवडतात|elected by Lok Sabha members'], ['सरपंच|Sarpanch', 'ग्रामपंचायतीचे प्रमुख|head of the Gram Panchayat']]);
  TF.push(['ev_civ', 'किमान वयाबाबत|minimum age', ['मतदानासाठी किमान वय 18 वर्षे|voting age is 18', 'लोकसभा सदस्यासाठी 25 वर्षे|Lok Sabha member 25', 'राज्यसभा सदस्यासाठी 30 वर्षे|Rajya Sabha member 30', 'राष्ट्रपतीसाठी 35 वर्षे|President 35', 'ग्रामपंचायत सदस्यासाठी 21 वर्षे|Gram Panchayat member 21'],
    ['मतदानासाठी किमान वय 21 वर्षे|voting age is 21', 'लोकसभा सदस्यासाठी 30 वर्षे|Lok Sabha member 30', 'राज्यसभा सदस्यासाठी 25 वर्षे|Rajya Sabha member 25', 'राष्ट्रपतीसाठी 30 वर्षे|President 30']]);
  TF.push(['ev_civ', 'भारतीय संविधानाबाबत|the Indian Constitution', ['संविधान 26 नोव्हेंबर 1949 रोजी स्वीकारले|adopted on 26 November 1949', 'संविधान 26 जानेवारी 1950 पासून अमलात|in force from 26 January 1950', 'मसुदा समितीचे अध्यक्ष डॉ. आंबेडकर|Dr Ambedkar chaired the Drafting Committee', 'संविधान सभेचे अध्यक्ष डॉ. राजेंद्र प्रसाद|Dr Rajendra Prasad presided over the Constituent Assembly'],
    ['संविधान 15 ऑगस्ट 1947 रोजी अमलात आले|in force from 15 August 1947', 'मसुदा समितीचे अध्यक्ष पं. नेहरू|Nehru chaired the Drafting Committee', 'राज्यसभा दर 5 वर्षांनी पूर्ण विसर्जित होते|the Rajya Sabha is dissolved every 5 years', 'विधान परिषद हे विसर्जित होणारे सभागृह|the Legislative Council is dissolved']]);
  SPLIT.push(['ev_civ', ['राष्ट्रपती नेमणूक करतात|appointed by the President', 'निवडणुकीने निवडले जातात|chosen by election'], ['राज्यपाल|Governor', 'पंतप्रधान|Prime Minister', 'सर्वोच्च न्यायालयाचे मुख्य न्यायाधीश|Chief Justice of India', 'मुख्य निवडणूक आयुक्त|Chief Election Commissioner', 'महालेखापाल (CAG)|Comptroller and Auditor General'],
    ['खासदार (लोकसभा)|Lok Sabha MP', 'आमदार (विधानसभा)|MLA', 'उपराष्ट्रपती|Vice-President', 'लोकसभा अध्यक्ष|Speaker', 'ग्रामपंचायत सदस्य|Gram Panchayat member']]);
  // ── 6. भूगोल: पृथ्वी व हवामान ──
  cat('vmount', r => [`"${r}" — हे कोणत्या प्रकारचे पर्वत?`, `"${r}" — what type of mountain?`], l => [`"${l}" याचे उदाहरण कोणते?`, `Which is an example of a ${l}?`], l => [`खालीलपैकी कोणता ${l} नाही?`, `Which is NOT a ${l}?`], ['प्रकार|Type', 'उदाहरण|Example']);
  VR('ev_geo', 'vmount', [['वली (घडीचे) पर्वत|fold mountain', ['हिमालय|Himalaya', 'आल्प्स|Alps', 'रॉकी|Rockies']], ['गट (ठोकळ्या) पर्वत|block mountain', ['सातपुडा|Satpura', 'विंध्य|Vindhya', 'ब्लॅक फॉरेस्ट|Black Forest']], ['ज्वालामुखी पर्वत|volcanic mountain', ['किलिमांजारो|Kilimanjaro', 'फुजियामा|Fujiyama']], ['अवशिष्ट पर्वत|residual mountain', ['अरवली|Aravalli', 'निलगिरी|Nilgiri']]]);
  cat('vlat', r => [`"${r}" — याला काय म्हणतात?`, `"${r}" — what is it called?`], l => [`${l} कोणत्या अंशावर आहे?`, `At what degree is the ${l}?`], null, ['रेषा|Line', 'अंश|Degree']);
  VR('ev_geo', 'vlat', [['विषुववृत्त|Equator', '0° अक्षवृत्त|0° latitude'], ['कर्कवृत्त|Tropic of Cancer', '23½° उत्तर अक्षवृत्त|23½° N latitude'], ['मकरवृत्त|Tropic of Capricorn', '23½° दक्षिण अक्षवृत्त|23½° S latitude'], ['आर्क्टिक वृत्त|Arctic Circle', '66½° उत्तर अक्षवृत्त|66½° N latitude'],
    ['मूळ रेखावृत्त (ग्रीनिच)|Prime Meridian (Greenwich)', '0° रेखावृत्त|0° longitude'], ['आंतरराष्ट्रीय वाररेषा|International Date Line', 'सुमारे 180° रेखावृत्त|about 180° longitude'], ['भारतीय प्रमाणवेळ रेखावृत्त|Indian Standard Time meridian', '82½° पूर्व रेखावृत्त|82½° E longitude']]);
  cat('vwind', r => [`"${r}" — हे कोणते वारे?`, `"${r}" — which wind?`], l => [`${l} — योग्य माहिती कोणती?`, `${l} — which is correct?`], null, ['वारे|Wind', 'माहिती|About']);
  VR('ev_geo', 'vwind', [['व्यापारी वारे|Trade winds', 'उष्ण कटिबंधात वर्षभर पूर्वेकडून वाहणारे ग्रहीय वारे|planetary winds blowing from the east in the tropics'], ['पश्चिमी वारे|Westerlies', 'मध्य अक्षांशात पश्चिमेकडून वाहणारे ग्रहीय वारे|planetary winds from the west in middle latitudes'],
    ['मान्सून वारे|Monsoon winds', 'ऋतूनुसार दिशा बदलणारे हंगामी वारे|seasonal winds that change direction'], ['लू|Loo', 'उत्तर भारतातील उन्हाळ्यातील उष्ण स्थानिक वारे|hot local summer winds of north India'], ['चिनूक|Chinook', 'रॉकी पर्वतावरून उतरणारे, बर्फ वितळवणारे उबदार वारे|warm winds of the Rockies that melt snow']]);
  TF.push(['ev_geo', 'बाष्पीभवनाबाबत|evaporation', ['तापमान वाढले की बाष्पीभवन वाढते|more heat, more evaporation', 'वारा जोरात असेल तर बाष्पीभवन वाढते|more wind, more evaporation', 'हवेत आर्द्रता जास्त असेल तर बाष्पीभवन कमी होते|more humidity, less evaporation', 'पृष्ठभाग मोठा तर बाष्पीभवन जास्त|larger surface, more evaporation'],
    ['आर्द्रता वाढली की बाष्पीभवन वाढते|more humidity, more evaporation', 'बाष्पीभवन फक्त उत्कलनांकालाच होते|evaporation happens only at the boiling point', 'वाऱ्याचा बाष्पीभवनावर परिणाम होत नाही|wind has no effect']]);
  // ── 7. भूगोल: भारत व महाराष्ट्र ──
  cat('vriver', r => [`"${r}" — येथे कोणत्या नदीचा उगम होतो?`, `Which river rises at ${r}?`], l => [`${l} नदीचा उगम कोठे होतो?`, `Where does the ${l} rise?`], null, ['नदी|River', 'उगम|Source']);
  VR('ev_ind', 'vriver', [['गोदावरी|Godavari', 'त्र्यंबकेश्वर (नाशिक)|Trimbakeshwar (Nashik)'], ['कृष्णा|Krishna', 'महाबळेश्वर (सातारा)|Mahabaleshwar (Satara)'], ['भीमा|Bhima', 'भीमाशंकर (पुणे)|Bhimashankar (Pune)'], ['तापी|Tapi', 'मुलताई (मध्य प्रदेश)|Multai (Madhya Pradesh)'], ['नर्मदा|Narmada', 'अमरकंटक|Amarkantak'], ['गंगा|Ganga', 'गंगोत्री|Gangotri']]);
  cat('vtrib', r => [`"${r}" ही कोणत्या नदीची उपनदी?`, `"${r}" is a tributary of which river?`], l => [`${l} नदीची उपनदी कोणती?`, `Which is a tributary of the ${l}?`], l => [`खालीलपैकी ${l} नदीची उपनदी नाही?`, `Which is NOT a tributary of the ${l}?`], ['नदी|River', 'उपनद्या|Tributaries']);
  VR('ev_ind', 'vtrib', [['गोदावरी|Godavari', ['प्रवरा|Pravara', 'मांजरा|Manjara', 'प्राणहिता|Pranhita', 'सिंदफणा|Sindphana']], ['कृष्णा|Krishna', ['कोयना|Koyna', 'वारणा|Warna', 'पंचगंगा|Panchganga', 'भीमा|Bhima']], ['तापी|Tapi', ['गिरणा|Girna', 'पांझरा|Panzara']]]);
  SPLIT.push(['ev_ind', ['पश्चिमवाहिनी नदी (अरबी समुद्राला मिळते)|west-flowing (to the Arabian Sea)', 'पूर्ववाहिनी नदी (बंगालच्या उपसागराला मिळते)|east-flowing (to the Bay of Bengal)'], ['नर्मदा|Narmada', 'तापी|Tapi', 'साबरमती|Sabarmati', 'माही|Mahi'], ['गोदावरी|Godavari', 'कृष्णा|Krishna', 'महानदी|Mahanadi', 'कावेरी|Kaveri']]);
  cat('vsoil', r => [`"${r}" — ही कोणती मृदा?`, `"${r}" — which soil?`], l => [`${l} मृदेबाबत योग्य माहिती कोणती?`, `Which is true of ${l} soil?`], null, ['मृदा|Soil', 'माहिती|About']);
  VR('ev_ind', 'vsoil', [['काळी (रेगूर)|Black (regur)', 'दख्खन पठार; पाणी धरून ठेवते; कापसाला उत्तम|Deccan plateau; holds water; best for cotton'], ['जांभी|Laterite', 'कोकण; लोहामुळे तांबडी; जास्त पावसाचा प्रदेश|Konkan; red due to iron; heavy-rain areas'], ['गाळाची|Alluvial', 'नद्यांच्या खोऱ्यात; सर्वात सुपीक|river valleys; most fertile'], ['वाळवंटी|Desert', 'राजस्थान; वाळूमय, कमी सुपीक|Rajasthan; sandy, less fertile']]);
  cat('vpark', r => [`"${r}" — हे कोणते उद्यान / अभयारण्य?`, `"${r}" — which park or sanctuary?`], l => [`${l} — कोणत्या जिल्ह्यात व कशासाठी?`, `${l} — where and known for what?`], null, ['उद्यान / अभयारण्य|Park / sanctuary', 'जिल्हा व वैशिष्ट्य|District and feature']);
  VR('ev_ind', 'vpark', [['ताडोबा|Tadoba', 'चंद्रपूर — वाघ प्रकल्प|Chandrapur — tiger reserve'], ['मेळघाट|Melghat', 'अमरावती — व्याघ्र प्रकल्प|Amravati — tiger project'], ['राधानगरी|Radhanagari', 'कोल्हापूर — गवा (बायसन)|Kolhapur — Indian bison'], ['भीमाशंकर|Bhimashankar', 'पुणे — शेकरू (राज्यप्राणी)|Pune — giant squirrel (state animal)'],
    ['कर्नाळा|Karnala', 'रायगड — पक्षी अभयारण्य|Raigad — bird sanctuary'], ['नांदूर मध्यमेश्वर|Nandur Madhmeshwar', 'नाशिक — पाणपक्षी|Nashik — water birds'], ['संजय गांधी राष्ट्रीय उद्यान|Sanjay Gandhi National Park', 'मुंबई — शहरातील राष्ट्रीय उद्यान|Mumbai — a national park inside a city'], ['पेंच|Pench', 'नागपूर — व्याघ्र प्रकल्प|Nagpur — tiger reserve']]);
  cat('vpeak', r => [`"${r}" — हे कोणते शिखर?`, `"${r}" — which peak?`], l => [`${l} — योग्य माहिती कोणती?`, `${l} — which is correct?`], null, ['शिखर|Peak', 'माहिती|About']);
  VR('ev_ind', 'vpeak', [['कळसूबाई|Kalsubai', 'महाराष्ट्रातील सर्वोच्च शिखर (1646 मी)|highest in Maharashtra (1646 m)'], ['साल्हेर|Salher', 'महाराष्ट्रातील दुसरे उंच शिखर|second highest in Maharashtra'], ['के-2 (गॉडविन ऑस्टिन)|K2 (Godwin-Austen)', 'भारतातील सर्वोच्च शिखर|highest peak in India'], ['माउंट एव्हरेस्ट|Mount Everest', 'जगातील सर्वोच्च शिखर (नेपाळ)|highest in the world (Nepal)'], ['अनैमुडी|Anamudi', 'दक्षिण भारतातील सर्वोच्च शिखर|highest in south India']]);
  // ── 8. विज्ञान: पदार्थ व बदल ──
  cat('vstate', r => [`"${r}" — या क्रियेला काय म्हणतात?`, `"${r}" — what is this process called?`], l => [`${l} म्हणजे काय?`, `What is ${l}?`], null, ['क्रिया|Process', 'अर्थ|Meaning']);
  VR('ev_mat', 'vstate', [['वितळणे|Melting', 'स्थायू → द्रव|solid → liquid'], ['गोठणे|Freezing', 'द्रव → स्थायू|liquid → solid'], ['संघनन|Condensation', 'वायू (बाष्प) → द्रव|gas (vapour) → liquid'], ['बाष्पीभवन|Evaporation', 'द्रवाच्या पृष्ठभागावरून कोणत्याही तापमानाला वायू होणे|liquid turns to gas from the surface at any temperature'],
    ['उत्कलन|Boiling', 'उत्कलनांकाला संपूर्ण द्रवाचे वायूत रूपांतर|whole liquid turns to gas at the boiling point'], ['संप्लवन|Sublimation', 'स्थायू → थेट वायू (कापूर, नॅप्थॅलिन, शुष्क बर्फ)|solid → gas directly (camphor, naphthalene, dry ice)'], ['विलयन|Dissolving', 'पदार्थ द्रवात विरघळून एकजीव होणे|a substance mixing evenly into a liquid']]);
  SPLIT.push(['ev_mat', ['भौतिक बदल|Physical change', 'रासायनिक बदल|Chemical change'], ['बर्फ वितळणे|ice melting', 'पाण्याची वाफ होणे|water turning to steam', 'मीठ पाण्यात विरघळणे|salt dissolving in water', 'काच फुटणे|glass breaking', 'मेण वितळणे|wax melting'],
    ['लोखंड गंजणे|iron rusting', 'अन्न शिजणे|food cooking', 'दूध नासणे|milk turning sour', 'कागद जळणे|paper burning', 'फळ पिकणे|fruit ripening']]);
  cat('vsep', r => [`"${r}" — यासाठी कोणती पद्धत?`, `"${r}" — which method?`], l => [`${l} पद्धतीचे उदाहरण कोणते?`, `Which is an example of ${l}?`], null, ['पद्धत|Method', 'उदाहरण|Example']);
  VR('ev_mat', 'vsep', [['गाळणे|Filtration', 'चहातून चहापत्ती वेगळी करणे|separating tea leaves'], ['निवळणे|Decantation', 'गढूळ पाणी स्थिर ठेवून वरचे पाणी ओतणे|pouring clear water off muddy water'], ['उफणणे|Winnowing', 'धान्यातून भुसा वेगळा करणे|separating husk from grain'], ['चुंबकीय पृथक्करण|Magnetic separation', 'वाळूतून लोखंडाचा कीस वेगळा करणे|separating iron filings from sand'],
    ['ऊर्ध्वपातन|Distillation', 'अशुद्ध पाण्यातून शुद्ध पाणी मिळवणे|getting pure water from impure water'], ['बाष्पीभवन|Evaporation', 'समुद्राच्या पाण्यापासून मीठ मिळवणे|getting salt from sea water'], ['संप्लवन|Sublimation', 'मीठ व कापूर यांचे मिश्रण वेगळे करणे|separating salt and camphor'], ['अपकेंद्री पद्धत|Centrifugation', 'दुधातून लोणी (मलई) वेगळे करणे|separating cream from milk']]);
  cat('vsub', r => [`"${r}" — हा पदार्थ कोणता?`, `"${r}" — which substance?`], l => [`${l} — योग्य माहिती कोणती?`, `${l} — which is correct?`], null, ['पदार्थ|Substance', 'माहिती|About']);
  VR('ev_mat', 'vsub', [['शुष्क बर्फ|Dry ice', 'स्थायुरूप कार्बन डायऑक्साइड|solid carbon dioxide'], ['द्रव नायट्रोजन|Liquid nitrogen', '−196 °C; गोठवून साठवण्यासाठी|−196 °C; used for freezing and storing'], ['पारा|Mercury', 'सामान्य तापमानाला द्रवरूप असणारा धातू|the metal that is liquid at room temperature'], ['ब्रोमिन|Bromine', 'सामान्य तापमानाला द्रवरूप असणारा अधातू|the non-metal that is liquid at room temperature'],
    ['टंगस्टन|Tungsten', 'विजेच्या बल्बचा तंतू (उच्च द्रवणांक)|filament of an electric bulb (very high melting point)'], ['ग्रॅफाइट|Graphite', 'वीज वाहून नेणारा अधातू (पेन्सिल)|a non-metal that conducts electricity (pencil)'], ['हिरा|Diamond', 'सर्वात कठीण नैसर्गिक पदार्थ (कार्बन)|the hardest natural substance (carbon)'], ['सोडियम|Sodium', 'हवेत पेट घेतो म्हणून रॉकेलमध्ये ठेवतात|kept in kerosene because it catches fire in air']]);
  TF.push(['ev_mat', 'धातूंच्या गुणधर्मांबाबत|properties of metals', ['धातूंना ठोकून पत्रे करता येतात (वर्धनीयता)|metals can be beaten into sheets (malleability)', 'धातूंच्या तारा काढता येतात (तन्यता)|metals can be drawn into wires (ductility)', 'धातू उष्णता व वीज यांचे सुवाहक असतात|metals conduct heat and electricity', 'धातूवर आघात केल्यास नाद येतो|metals are sonorous'],
    ['सर्व धातू सामान्य तापमानाला स्थायू असतात|all metals are solid at room temperature', 'धातू विजेचे दुर्वाहक असतात|metals are poor conductors of electricity', 'चांदीपेक्षा लोखंड वीज चांगली वाहते|iron conducts better than silver']]);
  // ── 9. विज्ञान: बल, ऊर्जा, ध्वनी, प्रकाश ──
  cat('vunit', r => [`"${r}" हे कोणत्या राशीचे SI एकक?`, `"${r}" is the SI unit of what?`], l => [`${l} चे SI एकक कोणते?`, `What is the SI unit of ${l}?`], null, ['राशी|Quantity', 'SI एकक|SI unit']);
  VR('ev_phy', 'vunit', [['बल|force', 'न्यूटन|newton'], ['कार्य / ऊर्जा|work / energy', 'ज्यूल|joule'], ['शक्ती|power', 'वॉट|watt'], ['दाब|pressure', 'पास्कल|pascal'], ['वारंवारता|frequency', 'हर्ट्झ|hertz'], ['विद्युतधारा|electric current', 'ॲम्पिअर|ampere'], ['विद्युत रोध|resistance', 'ओहम|ohm'], ['विभवांतर|potential difference', 'व्होल्ट|volt'], ['तापमान|temperature', 'केल्विन|kelvin']]);
  cat('vinst', r => [`"${r}" — यासाठी कोणते उपकरण वापरतात?`, `"${r}" — which instrument is used?`], l => [`${l} कशासाठी वापरतात?`, `What is a ${l} used for?`], null, ['उपकरण|Instrument', 'उपयोग|Use']);
  VR('ev_phy', 'vinst', [['हायड्रोमीटर|Hydrometer', 'द्रवाची घनता (विशिष्ट गुरुत्व) मोजणे|measuring the density of a liquid'], ['लॅक्टोमीटर|Lactometer', 'दुधाची शुद्धता तपासणे|checking the purity of milk'], ['बॅरोमीटर|Barometer', 'वातावरणाचा दाब मोजणे|measuring air pressure'], ['ॲनिमोमीटर|Anemometer', 'वाऱ्याचा वेग मोजणे|measuring wind speed'],
    ['पर्जन्यमापक|Rain gauge', 'पडलेला पाऊस मोजणे|measuring rainfall'], ['सिस्मोग्राफ|Seismograph', 'भूकंपाच्या लहरी नोंदवणे|recording earthquake waves'], ['ॲमीटर|Ammeter', 'विद्युतधारा मोजणे|measuring current'], ['व्होल्टमीटर|Voltmeter', 'विभवांतर मोजणे|measuring potential difference'], ['स्फिग्मोमॅनोमीटर|Sphygmomanometer', 'रक्तदाब मोजणे|measuring blood pressure'], ['ओडोमीटर|Odometer', 'वाहनाने कापलेले अंतर मोजणे|measuring distance travelled'], ['हायग्रोमीटर|Hygrometer', 'हवेतील आर्द्रता मोजणे|measuring humidity']]);
  cat('venergy', r => [`"${r}" — हे रूपांतर कोणते उपकरण करते?`, `"${r}" — which device does this change?`], l => [`${l} मध्ये कोणत्या ऊर्जेचे रूपांतर होते?`, `What energy change happens in a ${l}?`], null, ['उपकरण|Device', 'ऊर्जा रूपांतर|Energy change']);
  VR('ev_phy', 'venergy', [['विजेचा बल्ब|electric bulb', 'विद्युत → प्रकाश|electrical → light'], ['विद्युत मोटर (पंखा)|electric motor (fan)', 'विद्युत → यांत्रिक|electrical → mechanical'], ['जनित्र (डायनामो)|generator (dynamo)', 'यांत्रिक → विद्युत|mechanical → electrical'], ['सौर घट|solar cell', 'प्रकाश → विद्युत|light → electrical'],
    ['विद्युत घट (बॅटरी)|electric cell', 'रासायनिक → विद्युत|chemical → electrical'], ['ध्वनिक्षेपक (लाउडस्पीकर)|loudspeaker', 'विद्युत → ध्वनी|electrical → sound'], ['मायक्रोफोन|microphone', 'ध्वनी → विद्युत|sound → electrical'], ['विद्युत इस्त्री|electric iron', 'विद्युत → उष्णता|electrical → heat']]);
  cat('vnewton', r => [`"${r}" — हे न्यूटनच्या कोणत्या नियमाचे उदाहरण?`, `"${r}" — which of Newton's laws?`], l => [`न्यूटनच्या "${l}" चे उदाहरण कोणते?`, `Which is an example of Newton's ${l}?`], l => [`खालीलपैकी कोणते न्यूटनच्या "${l}" चे उदाहरण नाही?`, `Which is NOT an example of Newton's ${l}?`], ['नियम|Law', 'उदाहरण|Example']);
  VR('ev_phy', 'vnewton', [['पहिला नियम (जडत्व)|first law (inertia)', ['बस अचानक थांबल्यावर प्रवासी पुढे झुकतात|passengers lean forward when a bus stops suddenly', 'कपडा झटकल्यावर धूळ निघते|dust leaves a carpet when it is beaten', 'झाड हलवल्यावर फळे खाली पडतात|fruits fall when a tree is shaken']],
    ['दुसरा नियम (बल = वस्तुमान × त्वरण)|second law (F = m × a)', ['झेल घेताना खेळाडू हात मागे घेतो|a fielder pulls hands back while catching', 'रिकामी गाडी भरलेल्या गाडीपेक्षा सहज ढकलता येते|an empty cart is easier to push than a loaded one']],
    ['तिसरा नियम (क्रिया-प्रतिक्रिया)|third law (action–reaction)', ['रॉकेटचे उड्डाण|a rocket lifting off', 'गोळी झाडताना बंदूक मागे ढकलते|a gun recoils when fired', 'होडीतून उडी मारली की होडी मागे जाते|a boat moves back when you jump off it']]]);
  TF.push(['ev_phy', 'ध्वनीबाबत|sound', ['माणसाला 20 Hz ते 20,000 Hz वारंवारतेचा ध्वनी ऐकू येतो|humans hear 20 Hz to 20,000 Hz', '20,000 Hz पेक्षा जास्त वारंवारतेचा ध्वनी म्हणजे श्राव्यातीत ध्वनी|above 20,000 Hz is ultrasound', 'ध्वनी निर्वात पोकळीतून प्रवास करू शकत नाही|sound cannot travel through a vacuum', 'वटवाघूळ श्राव्यातीत ध्वनीचा उपयोग करते|bats use ultrasound'],
    ['माणसाला 50,000 Hz चा ध्वनी सहज ऐकू येतो|humans easily hear 50,000 Hz', 'ध्वनी निर्वातातून प्रवास करतो|sound travels through a vacuum', 'ध्वनीचा वेग प्रकाशाच्या वेगापेक्षा जास्त|sound is faster than light', '20 Hz पेक्षा कमी वारंवारतेचा ध्वनी म्हणजे श्राव्यातीत|below 20 Hz is ultrasound']]);
  TF.push(['ev_phy', 'तडितरक्षकाबाबत|the lightning conductor', ['तडितरक्षकाचा शोध बेंजामिन फ्रँकलिन यांनी लावला|Benjamin Franklin invented it', 'तो इमारतीच्या सर्वात उंच टोकावर बसवतात|it is fixed at the highest point of a building', 'त्याची धातूची पट्टी जमिनीत खोल पुरलेली असते|its metal strip is buried deep in the ground', 'वीज सुरक्षितपणे जमिनीत पोहोचवतो|it carries the charge safely to the ground'],
    ['तडितरक्षक वीज इमारतीत साठवून ठेवतो|it stores the charge in the building', 'तो लाकडाचा बनवतात|it is made of wood', 'तो इमारतीच्या तळघरात बसवतात|it is fixed in the basement']]);
  // ── 10. विज्ञान: सजीव, शरीर व आरोग्य ──
  cat('vjoint', r => [`"${r}" — येथे कोणता सांधा आहे?`, `"${r}" — which joint is here?`], l => [`${l} कोठे आढळतो?`, `Where is a ${l} found?`], l => [`खालीलपैकी कोठे ${l} नाही?`, `Where is there NO ${l}?`], ['सांधा|Joint', 'कोठे|Where']);
  VR('ev_bio', 'vjoint', [['बिजागरीचा सांधा|hinge joint', ['कोपर|elbow', 'गुडघा|knee', 'बोटांची पेरे|finger joints']], ['उखळीचा सांधा|ball-and-socket joint', ['खांदा|shoulder', 'खुबा|hip']], ['खिळीचा सांधा|pivot joint', 'मान (कवटी व पहिला मणका)|neck (skull and first vertebra)'], ['सरकता सांधा|gliding joint', ['मनगट|wrist', 'घोटा|ankle']], ['अचल सांधा|fixed joint', 'कवटीची हाडे|bones of the skull']]);
  cat('vvit', r => [`"${r}" — हा रोग कशाच्या अभावाने होतो?`, `"${r}" — deficiency of what?`], l => [`${l} च्या अभावाने कोणता रोग होतो?`, `Lack of ${l} causes which disease?`], null, ['पोषक घटक|Nutrient', 'अभावजन्य रोग|Deficiency disease']);
  VR('ev_bio', 'vvit', [['जीवनसत्त्व A|vitamin A', 'रातांधळेपणा|night blindness'], ['जीवनसत्त्व B1|vitamin B1', 'बेरीबेरी|beriberi'], ['जीवनसत्त्व C|vitamin C', 'स्कर्व्ही (हिरड्यांतून रक्त)|scurvy (bleeding gums)'], ['जीवनसत्त्व D|vitamin D', 'मुडदूस|rickets'], ['जीवनसत्त्व K|vitamin K', 'रक्त न गोठणे|blood does not clot'], ['लोह|iron', 'ॲनिमिया (पंडुरोग)|anaemia'], ['आयोडिन|iodine', 'गलगंड|goitre']]);
  cat('vdis', r => [`"${r}" — हा रोग कोणता?`, `"${r}" — which disease?`], l => [`${l} — योग्य माहिती कोणती?`, `${l} — which is correct?`], null, ['रोग|Disease', 'कारण व प्रसार|Cause and spread']);
  VR('ev_bio', 'vdis', [['क्षयरोग (TB)|tuberculosis', 'जीवाणू; DOTS उपचार|bacteria; DOTS treatment'], ['मलेरिया|malaria', 'प्लाझमोडियम परजीवी; ॲनॉफिलिस डासाची मादी|Plasmodium; female Anopheles mosquito'], ['डेंग्यू|dengue', 'विषाणू; एडिस डास (स्वच्छ साठलेल्या पाण्यात)|virus; Aedes mosquito (clean stored water)'], ['स्वाइन फ्लू|swine flu', 'H1N1 विषाणू; श्वासातून|H1N1 virus; through breath'],
    ['कॉलरा|cholera', 'जीवाणू; दूषित पाणी व अन्न|bacteria; dirty water and food'], ['पोलिओ|polio', 'विषाणू; तोंडावाटे लस (पल्स पोलिओ)|virus; oral vaccine (pulse polio)'], ['कोविड-19|COVID-19', 'SARS-CoV-2 विषाणू|SARS-CoV-2 virus']]);
  SPLIT.push(['ev_bio', ['सपुष्प वनस्पती|flowering plants', 'अपुष्प वनस्पती|non-flowering plants'], ['आंबा|mango', 'गुलाब|rose', 'मका|maize', 'गहू|wheat', 'सूर्यफूल|sunflower'], ['नेचे (फर्न)|fern', 'शेवाळे|algae', 'मॉस|moss', 'पाइन|pine', 'सायकस|cycas']]);
  SEQ.ev_bio = [['एका अन्नसाखळीचा (उत्पादक → सर्वोच्च भक्षक)|a food chain (producer → top consumer)', ['गवत|grass', 'नाकतोडा|grasshopper', 'बेडूक|frog', 'साप|snake', 'गरुड|eagle']]];
  TF.push(['ev_bio', 'परिसंस्थेबाबत|the ecosystem', ['हिरव्या वनस्पती उत्पादक आहेत|green plants are producers', 'कवक व जीवाणू विघटक आहेत|fungi and bacteria are decomposers', 'शाकाहारी प्राणी प्राथमिक भक्षक आहेत|herbivores are primary consumers', 'विघटक मृत पदार्थांतील पोषकद्रव्ये मातीत परत आणतात|decomposers return nutrients to the soil'],
    ['प्राणी उत्पादक आहेत|animals are producers', 'विघटक फक्त जिवंत प्राण्यांवर जगतात|decomposers live only on living animals', 'सिंह प्राथमिक भक्षक आहे|the lion is a primary consumer']]);
  TF.push(['ev_bio', 'मानवी शरीराबाबत|the human body', ['प्रौढ माणसाच्या शरीरात 206 हाडे असतात|an adult has 206 bones', 'मांडीचे हाड (फीमर) सर्वात लांब हाड|the thigh bone (femur) is the longest', 'कानातील स्टेप्स (रिकिबी) सर्वात लहान हाड|the stapes in the ear is the smallest', 'चव ओळखणाऱ्या रुचिकलिका जिभेवर असतात|taste buds are on the tongue'],
    ['प्रौढ माणसात 300 हाडे असतात|an adult has 300 bones', 'कवटीचे हाड सर्वात लांब|the skull is the longest bone', 'रुचिकलिका नाकात असतात|taste buds are in the nose']]);
  // ── 11. सामान्य ज्ञान ──
  cat('vorg', r => [`"${r}" येथे कोणत्या संस्थेचे मुख्यालय आहे?`, `Which body has its headquarters in ${r}?`], l => [`${l} चे मुख्यालय कोठे आहे?`, `Where is the headquarters of ${l}?`], null, ['संस्था|Body', 'मुख्यालय|Headquarters']);
  VR('ev_gk', 'vorg', [['संयुक्त राष्ट्रे (UNO)|United Nations', 'न्यूयॉर्क|New York'], ['युनेस्को (UNESCO)|UNESCO', 'पॅरिस|Paris'], ['जागतिक आरोग्य संघटना (WHO)|WHO', 'जिनिव्हा|Geneva'], ['जागतिक बँक|World Bank', 'वॉशिंग्टन डी.सी.|Washington DC'], ['इस्रो (ISRO)|ISRO', 'बंगळुरू|Bengaluru'], ['रिझर्व्ह बँक (RBI)|Reserve Bank of India', 'मुंबई|Mumbai'], ['NCERT|NCERT', 'नवी दिल्ली|New Delhi'], ['बालभारती|Balbharati', 'पुणे|Pune']]);
  cat('vabbr', r => [`"${r}" — याचे संक्षिप्त रूप कोणते?`, `"${r}" — what is the short form?`], l => [`${l} चे पूर्ण रूप कोणते?`, `What is the full form of ${l}?`], null, ['संक्षिप्त रूप|Short form', 'पूर्ण रूप|Full form']);
  VR('ev_gk', 'vabbr', [['ISRO', 'Indian Space Research Organisation'], ['DRDO', 'Defence Research and Development Organisation'], ['NCERT', 'National Council of Educational Research and Training'], ['GPS', 'Global Positioning System'], ['PSLV', 'Polar Satellite Launch Vehicle'], ['RTE', 'Right to Education'], ['WHO', 'World Health Organization'], ['UNICEF', 'United Nations International Children\'s Emergency Fund']]);
  cat('vscheme', r => [`"${r}" — या वर्षी कोणती योजना / कायदा सुरू झाला?`, `Which scheme or act began in ${r}?`], l => [`${l} कोणत्या वर्षी सुरू झाले?`, `When did ${l} begin?`], null, ['योजना / कायदा|Scheme / act', 'वर्ष|Year']);
  VR('ev_gk', 'vscheme', [['ऑपरेशन ब्लॅकबोर्ड (खडू-फळा योजना)|Operation Blackboard', '1987'], ['मध्यान्ह भोजन योजना|Mid-day Meal Scheme', '1995'], ['सर्व शिक्षा अभियान|Sarva Shiksha Abhiyan', '2001'], ['शिक्षणाचा हक्क कायदा (RTE)|Right to Education Act', '2009'], ['राष्ट्रीय शैक्षणिक धोरण|National Education Policy', '2020']]);
  TF.push(['ev_gk', 'भारताच्या अवकाश मोहिमांबाबत|India\'s space missions', ['भारताचा पहिला उपग्रह आर्यभट (1975)|India\'s first satellite was Aryabhata (1975)', 'मंगळयान 5 नोव्हेंबर 2013 रोजी PSLV ने सोडले|Mangalyaan was launched by PSLV on 5 November 2013', 'मंगळयान पहिल्याच प्रयत्नात मंगळाच्या कक्षेत पोहोचले (2014)|Mangalyaan reached Mars orbit on the first attempt (2014)', 'चांद्रयान-3 चंद्राच्या दक्षिण ध्रुवाजवळ उतरले (23 ऑगस्ट 2023)|Chandrayaan-3 landed near the Moon\'s south pole (23 August 2023)'],
    ['भारताचा पहिला उपग्रह रोहिणी (1990)|India\'s first satellite was Rohini (1990)', 'मंगळयान GSLV ने 2015 मध्ये सोडले|Mangalyaan was launched by GSLV in 2015', 'चांद्रयान-3 चंद्राच्या उत्तर ध्रुवावर उतरले|Chandrayaan-3 landed at the north pole', 'इस्रोचे मुख्यालय मुंबईत आहे|ISRO is headquartered in Mumbai']]);
  // ── 12. परिसर अभ्यासाचे अध्यापन ──
  cat('vped', r => [`"${r}" — ही कोणती अध्यापन पद्धत?`, `"${r}" — which teaching method?`], l => [`${l} पद्धतीचे उदाहरण कोणते?`, `Which is an example of the ${l} method?`], null, ['पद्धत|Method', 'उदाहरण|Example']);
  VR('ev_ped', 'vped', [['क्षेत्रभेट|field trip', 'मुलांना टपाल कार्यालय दाखवायला नेणे|taking children to a post office'], ['प्रकल्प|project', 'मुलांनी शाळेची परसबाग तयार करणे|children making a school garden'], ['निरीक्षण|observation', 'आठवडाभर चंद्राच्या कला नोंदवणे|recording the phases of the moon for a week'], ['प्रयोग|experiment', 'झाकलेल्या रोपाची वाढ उघड्या रोपाशी तुलना करणे|comparing a covered plant with an open one'],
    ['कथाकथन|storytelling', 'शिवरायांच्या गोष्टीतून इतिहास शिकवणे|teaching history through Shivaji\'s stories'], ['नाट्यीकरण|dramatisation', 'वर्गात ग्रामसभेचे नाट्य करणे|acting out a Gram Sabha in class'], ['सर्वेक्षण|survey', 'गावातील पाण्याच्या स्रोतांची माहिती गोळा करणे|collecting data on the village\'s water sources']]);
  TF.push(['ev_ped', 'परिसर अभ्यासाच्या अध्यापनाबाबत|teaching EVS', ['परिचिताकडून अपरिचिताकडे जावे|go from the known to the unknown', 'मुलांच्या परिसरातील उदाहरणे घ्यावीत|use examples from the child\'s surroundings', 'प्रत्यक्ष अनुभवाला प्राधान्य द्यावे|give first place to direct experience', 'इतिहास-भूगोल-विज्ञान एकात्मिक पद्धतीने शिकवावे|teach history, geography and science together'],
    ['फक्त पाठ्यपुस्तक वाचून दाखवावे|only read out the textbook', 'नकाशा पाठ करून घ्यावा|make children memorise the map', 'परिसरातील उदाहरणे टाळावीत|avoid local examples']]);
  // ── परिसर अभ्यास PYQ. 2025 (23 नोव्हें 2025, संच A, अंतिम उत्तरसूची; प्र. 132 ला दोन उत्तरे — वगळला) ──
  PM('ev_shiv', 2025, 121, 'छत्रपती शिवाजी महाराजांचे विश्वासू सहकारी व त्यांची जबाबदारी यांची अयोग्य जोडी कोणती ?', ['पायदळातील अधिकारी – नूर बेग', 'आरमारदलातील अधिकारी – मुहम्मद कुलीखान', 'स्वराज्यातील सरदार – सिद्दी हिलाल', 'शिवरायांचा वकील – काझी हैदर'], 1);
  PM('ev_shiv', 2025, 122, 'रियासतकार गो. स. सरदेसाई यांनी \'स्थिरबुद्धी\' या विशेषणाचा वापर कोणाच्या संदर्भाने केला आहे ?', ['छत्रपती संभाजी महाराज', 'छत्रपती राजाराम महाराज', 'महाराणी ताराराणी', 'छत्रपती शिवाजी महाराज'], 1);
  PM('ev_gk', 2025, 123, 'रामायण : रामानंद सागर : : भारत एक खोज : ?', ['श्याम बेनेगल', 'बी. आर. चोप्रा', 'बासू चटर्जी', 'गोविंद निहलानी'], 0);
  PM('ev_mah', 2025, 124, 'भारतात \'हैद्राबाद संस्थान\'चे विलीनीकरणास विरोध करणारी संघटना कोणती ?', ['हैद्राबाद स्टेट काँग्रेस', 'कर्नाटक परिषद', 'रझाकार', 'आंध्र परिषद'], 2);
  PM('ev_gk', 2025, 125, '1991 या वर्षातील राष्ट्रीय व आंतरराष्ट्रीय पातळीवरील महत्त्वाच्या घडामोडी खालीलपैकी कोणत्या ?\n(अ) आर्थिक उदारीकरणास सुरुवात\n(ब) सोव्हिएट युनियनचे विघटन\n(क) जगातील शीतयुद्धास सुरुवात', ['फक्त (अ) आणि (ब)', 'फक्त (ब) आणि (क)', 'फक्त (अ) आणि (क)', 'तिन्ही (अ), (ब) आणि (क)'], 0);
  PM('ev_mod', 2025, 126, 'आधुनिक भारताच्या इतिहासाचा कालखंड हा प्रामुख्याने कोणाच्या कारभाराचा काळ मानला जातो ?', ['सरंजामदार व संस्थानिक', 'भांडवलदार व ब्रिटीश', 'सामंत व ब्रिटीश', 'संस्थानिक व ब्रिटीश'], 3);
  PM('ev_gk', 2025, 127, 'महाराष्ट्र राज्य पाठ्यपुस्तक निर्मिती व अभ्यासक्रम संशोधन मंडळ ही संस्था विद्यार्थ्यांसाठी कोणते मासिक प्रकाशित करते ?', ['किशोर', 'किलबिल', 'जीवन शिक्षण', 'शिक्षण संक्रमण'], 0);
  PM('ev_mod', 2025, 128, 'स्वातंत्र्य संग्रामातील \'काकोरी कट\' खालील पर्यायांपैकी कोणत्या घटनेशी संबंधित आहे ?', ['चितगाव शस्त्रागारावरील हल्ला', 'रेल्वेतून नेल्या जाणाऱ्या सरकारी खजिन्याची लूट', 'हावडा - सिबपूर प्रकरण', 'सेंट्रल असेंब्ली बॉम्ब केस'], 1);
  PM('ev_mah', 2025, 129, 'संयुक्त महाराष्ट्र आंदोलनात \'मावळा\' या टोपणनावाने वर्तमानपत्रात व्यंगचित्रे कोणी काढली ?', ['आर. के. लक्ष्मण', 'सुधीर तैलंग', 'प्रबोधनकार केशव ठाकरे', 'बाळासाहेब ठाकरे'], 3);
  PM('ev_civ', 2025, 130, 'राज्यसभा हे ........ सभागृह नाही.', ['वरिष्ठ', 'द्वितीय', 'कनिष्ठ', 'कायमस्वरूपी'], 2);
  PM('ev_civ', 2025, 131, 'खालील पर्यायांपैकी राष्ट्रपती कोणाची नेमणूक करत नाहीत ?', ['निवडणूक आयुक्त', 'पंतप्रधान', 'राज्यपाल', 'उपराष्ट्रपती'], 3);
  PM('ev_geo', 2025, 133, 'सूर्यास्तानंतर वाहणारे वारे कोणते ?', ['खारे वारे', 'हंगामी वारे', 'पर्वतीय वारे', 'ग्रहीय वारे'], 2);
  PM('ev_geo', 2025, 134, 'कोणत्या हवामानात बाष्पीभवनाची क्रिया मंदावते ?', ['कोरडे', 'उष्ण', 'दमट', 'थंड'], 2);
  PM('ev_ped', 2025, 135, 'इयत्ता 5वी च्या वर्गातील विद्यार्थी व शिक्षक अलिबाग येथे अभ्यासपूरक कामासाठी गेले तर त्यांनी कोणत्या अध्यापन पद्धतीचा वापर केला ?', ['सहल पद्धती', 'प्रवास पद्धती', 'निरीक्षण पद्धती', 'दिग्दर्शन पद्धती'], 0);
  PM('ev_mah', 2025, 136, 'अजिंठा लेणी कोणत्या जिल्ह्यात आहे ?', ['जालना', 'छत्रपती संभाजीनगर', 'बुलढाणा', 'जळगाव'], 1);
  PM('ev_civ', 2025, 137, 'खालीलपैकी अदृश्य व्यापार करणारी व्यक्ती कोण ?', ['शेतकरी', 'डॉक्टर', 'कुंभार', 'सराफ'], 1);
  PM('ev_geo', 2025, 138, 'ध्रुवाकडे बाष्पीभवनाचा वेग ........ असतो.', ['कमी – जास्त', 'सौम्य – कमी', 'मध्यम – कमी', 'कमी – कमी'], 3);
  PM('ev_geo', 2025, 139, 'थंड प्रदेशातील हिम हे ........ असते.', ['पारदर्शक', 'भरीव', 'एकसंध', 'अपारदर्शक'], 3);
  PM('ev_ind', 2025, 140, 'खालील पर्यायांपैकी पश्चिमवाहिनी नदी कोणती ?', ['लुनी', 'शोण', 'तुंगभद्रा', 'गोमती'], 0);
  PM('ev_gk', 2025, 141, 'ISRO हे कशाचे संक्षिप्त रूप आहे ?', ['Indian Space Research Organisation', 'Indian Space Reserve Orbit', 'Indian Sphere Research Organisation', 'Indian Sphere Research Orbit'], 0);
  PM('ev_ind', 2025, 142, 'खालील पर्यायांपैकी मृदेची सुपीकता कमी कशामुळे होते ?', ['सेंद्रिय पदार्थांचे प्रमाण जास्त असणे', 'वेगवेगळी पिके घेणे', 'मृदेचा सामू (pH) 8 पेक्षा जास्त असणे', 'मृदेचा सामू 6 ते 8 च्या दरम्यान असणे'], 2);
  PM('ev_phy', 2025, 143, 'अग्निबाणाचे प्रक्षेपण कार्य ........ च्या नियमाशी संबंधित आहे.', ['न्यूटनचा गतिविषयक पहिला नियम', 'न्यूटनचा गतिविषयक दुसरा नियम', 'न्यूटनचा गतिविषयक तिसरा नियम', 'न्यूटनचा वैश्विक गुरुत्वाकर्षण सिद्धांत'], 2);
  PM('ev_mat', 2025, 144, 'आइस्क्रीम तयार करताना व ते थंड ठेवण्यासाठी कशाचा उपयोग होतो ?', ['गोठवलेला कार्बन डायॉक्साइड', 'गोठवलेला कार्बन मोनॉक्साइड', 'द्रवरूप नायट्रोजन', 'हायड्रोजन'], 0);
  PM('ev_mat', 2025, 145, 'रक्तातील अविद्राव्य स्थायू वेगळे करण्यासाठी कोणत्या पद्धतीचा वापर केला जातो ?', ['हिमोलिसिस पद्धत', 'अपकेंद्री पद्धत', 'डायलिसिस पद्धत', 'ऊर्ध्वपातन पद्धत'], 1);
  PM('ev_mat', 2025, 146, 'हिमालयातील नद्यांना उन्हाळ्यात पूर येण्याची क्रिया कोणत्या बदलामुळे घडते ?', ['विलयन बदल', 'संघनन बदल', 'संप्लवन बदल', 'बाष्पीभवन बदल'], 0);
  PM('ev_bio', 2025, 147, 'खाली सांध्याचे प्रकार व हाड यांच्या जोड्या दिल्या आहेत. त्यातील अयोग्य जोडीचा पर्याय कोणता ?\n(i) उखळीचा सांधा   (अ) कोपर\n(ii) बिजागरीचा सांधा   (ब) मनगट\n(iii) सरकता सांधा   (क) कवटीची हाडे\n(iv) अचल सांधा   (ड) खांदा', ['(i)-(अ), (ii)-(ब), (iii)-(क), (iv)-(ड)', '(i)-(ब), (ii)-(क), (iii)-(अ), (iv)-(ड)', '(i)-(ब), (ii)-(ड), (iii)-(अ), (iv)-(क)', '(i)-(ड), (ii)-(अ), (iii)-(ब), (iv)-(क)'], 3);
  PM('ev_bio', 2025, 148, '\'DOT\' ही उपचारपद्धती कोणत्या आजारासाठी वापरली जाते ?', ['कावीळ', 'विषमज्वर', 'मलेरिया', 'क्षयरोग'], 3);
  PM('ev_mat', 2025, 149, 'खाली बांधकामसाहित्य व त्यांचे मूळस्रोत दिले आहेत. त्यातील विसंगत जोडी ओळखा.', ['वाळूपासून काच', 'मातीपासून विटा', 'कास्यापासून लोखंड', 'चुनखडीपासून सिमेंट'], 2);
  PM('ev_bio', 2025, 150, 'जिभेवरच्या छोट्या छोट्या उंचवट्यांना ........ म्हणतात.', ['रुचिनलिका', 'रुचिकलिका', 'रुचिकर्णिका', 'स्वादनलिका'], 1);
  // 2024 (10 नोव्हें 2024, संच D, अंतिम उत्तरसूची)
  PM('ev_phy', 2024, 121, 'सागर जलाची क्षारता मोजण्यासाठी खालीलपैकी कोणते उपकरण वापरतात ?', ['हायड्रोमीटर', 'बॅरोमीटर', 'थर्मोमीटर', 'अॅनिमोमीटर'], 0);
  PM('ev_civ', 2024, 122, 'उद्योगांचे सामाजिक दायित्व खालील पर्यायांपैकी कोणत्या बाबीतून दिसून येते ?', ['कामगारांसाठी प्राव्हिडंट फंडाची तरतूद करणे', 'कंपनी कराचा भरणा करणे', 'कंपनी नफ्याची 2% रक्कम सी.एस.आर. फंडात जमा करणे', 'कामगारांच्या मुलांसाठी पाळणाघरे सुरू करणे'], 2);
  PM('ev_gk', 2024, 123, 'आंतरराष्ट्रीय संघटनेचे नाव व मुख्यालय देश यांची योग्य जोडी ओळखा :', ['युरोपियन संघ – व्हिएन्ना', 'जागतिक व्यापार संघटना – जिनिव्हा', 'सार्क – जाकार्ता', 'आसियान – काठमांडू'], 1);
  PM('ev_gk', 2024, 124, 'विशेष गरजा असलेल्या मुलामुलींसाठी शिक्षणाची कमाल वय वर्षांची अट काय आहे ?', ['6 ते 14', '6 ते 10', '6 ते 18', '6 ते 15'], 2);
  PM('ev_ind', 2024, 125, 'नदी–उपनदी यांचा अयोग्य पर्याय कोणता ?', ['सिंधू – रावी', 'गंगा – कोसी', 'कृष्णा – ब्रह्मपुत्रा', 'तापी – गिरणा'], 2);
  PM('ev_gk', 2024, 126, '\'मंगळयान\' हा भारताचा महत्त्वाचा उपक्रम कोणत्या नावाने प्रसिद्ध आहे ?', ['मॉम (MOM)', 'मार्स (MARSE)', 'ऑर्बिट मिशन', 'मंगळ स्पेसयान'], 0);
  PM('ev_bio', 2024, 127, 'या गटातील वनस्पतींना वनस्पतीसृष्टीचे \'उभयचर\' म्हटले जाते ?', ['थॅलोफायटा', 'ब्रायोफायटा', 'टेरिडोफायटा', 'अँजिओस्पर्मी'], 1);
  PM('ev_phy', 2024, 128, 'तडितरक्षकाच्या रचनेतील वैशिष्ट्ये नसणारा पर्याय कोणता ?', ['तांब्याची लांब पट्टी', 'लोखंडी पत्र्याला जोडलेले पट्टीचे दुसरे टोक', 'कोळसा व मीठ घालून जमिनीच्या खड्ड्यातील उभा केलेला जाड पत्रा', 'तांब्याच्या पट्टीच्या वरच्या टोकाला भाल्याप्रमाणे अग्रे'], 1);
  PM('ev_mat', 2024, 129, 'फ्रीजमधून बाहेर काढलेल्या शीतपेयाच्या बाटलीवर बाहेरच्या बाजूला पाण्याचे थेंब जमा झालेले दिसतात. यामागचे कारण कोणते ?', ['बाष्पीभवन', 'संप्लवन', 'संघनन', 'विलयन'], 2);
  PM('ev_mat', 2024, 130, 'गरम केलेले तूप थंड झाल्यावर घट्ट होणे हा कोणत्या प्रकारचा बदल आहे ?', ['भौतिक बदल', 'रासायनिक बदल', 'आवर्ती बदल', 'अनावर्ती बदल'], 0);
  PM('ev_phy', 2024, 131, 'विविध ऊर्जेची रूपे व उदाहरणे यांच्या योग्य जोड्या जुळवा :\n(A) गोट्यांचा खेळ   (i) स्थितीज ऊर्जा\n(B) गलोल   (ii) प्रकाश ऊर्जा\n(C) प्रकाश संश्लेषण क्रिया   (iii) गतिज ऊर्जा\n(D) वणवा पेटणे   (iv) रासायनिक ऊर्जा', ['(i), (iii), (ii), (iv)', '(iii), (ii), (iv), (i)', '(i), (iii), (iv), (ii)', '(iii), (i), (ii), (iv)'], 3);
  PM('ev_phy', 2024, 132, 'मनुष्यास ऐकू येणाऱ्या ध्वनीची वारंवारता :', ['10 Hz ते 10,000 Hz या दरम्यान', '20 Hz ते 20,000 Hz या दरम्यान', '25 Hz ते 25,000 Hz या दरम्यान', '50 Hz ते 50,000 Hz या दरम्यान'], 1);
  PM('ev_mat', 2024, 133, 'रक्तपेशी व पशूंचे रेत टिकवून ठेवण्यासाठी खालील पर्यायांपैकी प्रामुख्याने कशाचा उपयोग होतो ?', ['ऑक्सिजन', 'हायड्रोजन', 'द्रवरूप नायट्रोजन', 'द्रवरूप कार्बनडायऑक्साइड'], 2);
  PM('ev_bio', 2024, 134, 'H1N1 ह्या विषाणूजन्य रोगाला कोणत्या नावाने ओळखले जाते ?', ['डेंग्यू', 'बर्ड फ्ल्यू', 'स्वाईन फ्ल्यू', 'कोविड'], 2);
  PM('ev_mat', 2024, 135, 'मादक पेये तयार करण्यासाठी खालीलपैकी कशाचा वापर केला जात नाही ?', ['ग्लुकोज', 'फ्रुक्टोज', 'सॅकरोमायसिस किण्व', 'लॅक्टोज'], 3);
  PM('ev_mod', 2024, 136, 'मराठी भाषेतील पहिले वर्तमानपत्र कोणते ?', ['प्रभाकर', 'ज्ञानोदय', 'दर्पण', 'इंदुप्रकाश'], 2);
  PM('ev_anc', 2024, 137, 'विविध धर्मांच्या संदर्भाने खालील पर्यायातील गटात न बसणारे पद कोणते ?', ['अग्यारी', 'अवेस्ता', 'सिनगॉग', 'विहार'], 1);
  PM('ev_mah', 2024, 138, 'खालील पर्यायांपैकी कोकणातील \'दशावतारी\' नाटकांचे वैशिष्ट्य कोणते ?', ['प्रायोगिक नाटकाचा प्रकार', 'नाटकातील बहुतेक भाग गद्यमय असतो', 'नाटकातील पात्रांचे अभिनय, रंगभूषा व वेशभूषा परंपरागत असते', 'नाटकातील पात्रांची रंगभूषा व वेशभूषा आधुनिक असते'], 2);
  PM('ev_shiv', 2024, 139, 'शिवरायांनी रायरीच्या किल्ल्यास ........ तर तोरणा किल्ल्यास ........ हे नाव दिले.', ['राजगड, प्रचंडगड', 'रायगड, तोरणाई', 'रायगड, प्रचंडगड', 'रायरेश्वर, पावनगड'], 2);
  PM('ev_shiv', 2024, 140, 'खालीलपैकी संत नामदेव यांच्याबाबत योग्य विधाने कोणती ?\n(A) महाराष्ट्राचे आद्य कीर्तनकार\n(B) आपल्या विचारांचा पंजाबात प्रसार केला\n(C) \'गुरुग्रंथसाहिब\' ग्रंथात काही पदांचे लेखन', ['फक्त (A) व (B) योग्य', 'फक्त (B) व (C) योग्य', 'फक्त (A) व (C) योग्य', 'तिन्ही (A), (B) व (C) योग्य'], 2);
  PM('ev_shiv', 2024, 141, 'शिवरायांच्या अष्टप्रधानमंडळातील \'मंत्री\' या पदावरील व्यक्ती कोणते काम पहात असे ?', ['सरकारी आज्ञापत्रे सांभाळणे', 'परराज्याशी संबंध ठेवणे', 'राज्याचा जमाखर्च पाहणे', 'पत्रव्यवहार सांभाळणे'], 3);
  PM('ev_gk', 2024, 142, 'केंद्रसरकारने सुरू केलेली \'खडू फळा\' योजना कोणत्या प्रकारच्या शिक्षणासाठी प्रसिद्ध आहे ?', ['मुक्त विद्यापीठ', 'माध्यमिक व उच्च माध्यमिक शिक्षण', 'प्राथमिक शिक्षण', 'पूर्व प्राथमिक शिक्षण'], 2);
  PM('ev_mod', 2024, 143, 'योग्य जोड्या जुळवा :\n(A) कोसबाड प्रकल्प   (i) पंडिता रमाबाई\n(B) शारदा सदन   (ii) प्रमिला दंडवते\n(C) सेवासदन   (iii) अनुताई वाघ\n(D) महिला दक्षता समिती   (iv) रमाबाई रानडे', ['(ii), (i), (iv), (iii)', '(iii), (iv), (i), (ii)', '(iii), (i), (iv), (ii)', '(ii), (i), (iii), (iv)'], 2);
  PM('ev_civ', 2024, 144, 'ग्रामपंचायत सदस्य म्हणून निवडून येण्यासाठी वयाची किती वर्षे पूर्ण असावी लागतात ?', ['18', '21', '25', '22'], 1);
  PM('ev_civ', 2024, 145, 'लोकसभा हे ........ सभागृह आहे.', ['वरिष्ठ', 'कनिष्ठ', 'द्वितीय', 'कायमस्वरूपी'], 1);
  PM('ev_gk', 2024, 146, 'भूदल : जनरल : : वायुदल : ........ ?', ['एअर चीफ कमांडर', 'एअर चीफ जनरल', 'एअर चीफ अॅडमिरल', 'एअर चीफ मार्शल'], 3);
  PM('ev_civ', 2024, 147, 'भारताच्या राष्ट्रपतींची निवड करताना प्रत्यक्ष मतदानात खालीलपैकी कोणत्या सभागृहाचे सदस्य सहभागी होतात ?\n(A) लोकसभा\n(B) राज्यसभा\n(C) विधानसभा', ['फक्त (A) व (B)', 'फक्त (A) व (C)', 'फक्त (B) व (C)', 'तिन्ही (A), (B) व (C)'], 1);
  PM('ev_geo', 2024, 148, 'गट पर्वतांबाबत विसंगत बाब कोणती ?', ['गट पर्वताचा माथा टोकदार असतो', 'गट पर्वताचे उतार तीव्र असतात', 'गट पर्वताचा उचललेला भाग ठोकळ्यासारखा दिसतो', 'गट पर्वतावर सुरुवातीच्या काळात शिखरे नसतात'], 0);
  PM('ev_geo', 2024, 149, 'जागतिक स्थाननिश्चिती प्रणाली (G.P.S.) या संगणकीय नकाशा प्रणालीमध्ये प्रामुख्याने कशाचा वापर करण्यात येतो ?', ['रेडीओ लहरी', 'संगणक कोडींग', 'अवकाशीय संकेत', 'अक्षवृत्त व रेखावृत्त'], 3);
  PM('ev_geo', 2024, 150, 'थंड प्रदेशातील बर्फ हे ........ नसते.', ['एकसंध', 'भरीव', 'भुसभुशीत', 'पारदर्शक'], 2);
  // 2021 (21 नोव्हें 2021, संच D, अंतरिम उत्तरसूची)
  PM('ev_ind', 2021, 121, '\'मैदान\' या नावाने ओळखला जाणारा प्रदेश कोणता ?', ['छत्तीसगड राज्याचा दक्षिण भाग आणि ओडिशा राज्याचा नैऋत्य भाग', 'छत्तीसगड राज्याचा मध्यभाग आणि ओडिशा राज्याचा पश्चिम भाग', 'पूर्वेचे पठार', 'कर्नाटकचे पठार'], 3);
  PM('ev_ind', 2021, 122, '\'सखोल शेती\' या शेती प्रकाराशी संबंधित बाबी खालीलपैकी कोणत्या ?\nअ) एकाच प्रकारचे मोठ्या प्रमाणावर विस्तीर्ण क्षेत्रात घेतले जाणारे पीक\nब) मनुष्य व पशुबळाचा जास्तीत जास्त वापर\nक) मर्यादित यांत्रिकीकरण', ['फक्त \'अ\' आणि \'ब\'', 'फक्त \'ब\' आणि \'क\'', 'फक्त \'अ\' आणि \'क\'', 'तिन्ही \'अ\' \'ब\' आणि \'क\''], 1);
  PM('ev_ind', 2021, 123, 'गुजरातच्या सीमेशी लागून (संलग्न) महाराष्ट्रातील जिल्ह्यांचा गट कोणता ?', ['नंदुरबार-धुळे', 'जळगाव-नाशिक', 'ठाणे-पालघर', 'ठाणे-मुंबई'], 0);
  PM('ev_bio', 2021, 124, 'सर्वसाधारणपणे \'मासे\' (मत्स्यवर्ग) यांच्याशी विसंगत बाब खालील पर्यायांपैकी कोणती ?', ['काही मासे दीर्घायू असतात.', 'काही मासे अल्पायुषी असतात.', 'हृदय तीन कप्प्यांनी बनलेले असते.', 'शरीराचे तापमान आजूबाजूच्या तापमानानुसार बदलते.'], 2);
  PM('ev_bio', 2021, 125, 'संपर्कजन्य रोगांचा गट खालील पर्यायांपैकी कोणता ?', ['ॲनिमिया, स्कर्व्ही, गजकर्ण', 'नायटा, इसब, युरेमिया', 'खरूज, नायटा, गलगंड', 'खरूज, इसब, गजकर्ण'], 3);
  PM('ev_mat', 2021, 126, 'मेलेल्या जनावरांच्या हाडांपासून \'बोनमील\' या नावाने प्रचलित काय आहे ?', ['खत', 'जिलेटीन', 'कीटकनाशके', 'औषध'], 0);
  PM('ev_bio', 2021, 127, 'प्रामुख्याने मानवी शरीराच्या बांधणीस आवश्यक असणारी पोषकद्रव्ये कोणत्या घटकापासून मिळतात ?', ['पिष्टमय पदार्थ', 'मेद', 'जीवनसत्त्वे', 'प्रथिने'], 3);
  PM('ev_bio', 2021, 128, 'शरीरावरील जखमेच्या जागी होणारा रक्तस्राव गोठविण्याचे कार्य कोण करते ?', ['रक्तकेशिका', 'रक्तबिंबिका', 'रक्तलसिका', 'रक्तग्रासिका'], 1);
  PM('ev_phy', 2021, 129, 'पृथ्वीवरून \'आकाश निळ्या रंगाचे दिसते\' याला कारणीभूत ठरणारा/ठरणारे घटक खालीलपैकी कोणता/कोणते ?\nअ) वातावरण\nब) प्रकाशाचे विकिरण', ['फक्त \'अ\'', 'फक्त \'ब\'', 'दोन्ही \'अ\' आणि \'ब\'', '\'अ\' आणि \'ब\' दोन्ही नाही.'], 2);
  PM('ev_mat', 2021, 130, 'सर्वसाधारणपणे धातू ........ नसतात.', ['तन्य', 'वर्धनीय', 'ठिसूळ', 'सुवाहक'], 2);
  PM('ev_mat', 2021, 131, 'खालील \'कारण\' व \'परिणाम\' यांचा अर्थ लक्षात घेऊन योग्य पर्याय निवडा.\nकारण: अ) पाणी हे संयुग आहे.\nपरिणाम: ब) पाण्याचे गुणधर्म हे हायड्रोजन व ऑक्सिजन यांच्या गुणधर्मांपेक्षा भिन्न आहेत.', ['फक्त \'अ\' योग्य', 'फक्त \'ब\' योग्य', 'दोन्ही \'अ\' आणि \'ब\' योग्य', '\'अ\' आणि \'ब\' दोन्ही अयोग्य'], 2);
  PM('ev_bio', 2021, 132, 'परिसंस्थेतील \'विघटक\' हा घटक अन्नसाखळीमध्ये कोणती क्रिया करण्याचे काम करतात ?', ['सात्मीकरण', 'संक्रमण', 'उत्सर्जन', 'रसाकर्षण'], 1);
  PM('ev_anc', 2021, 133, 'भारताच्या संदर्भाने प्राचीन इतिहासाचा कालखंड कोणता ?', ['इसवी सन पूर्व आठव्या शतकापासून इसवी सनाच्या दहाव्या शतकापर्यंत', 'अश्मयुगीन काळापासून इसवी सनाच्या आठव्या शतकापर्यंत', 'अश्मयुगीन काळापासून इसवी सनाच्या दहाव्या शतकापर्यंत', 'इसवी सन पूर्व आठव्या शतकापासून ते इसवी सनाच्या आठव्या शतकापर्यंत'], 1);
  PM('ev_anc', 2021, 134, 'खालीलपैकी योग्य विधाने कोणती ?\nअ) हडप्पा संस्कृतीला सिंधू संस्कृती असेही म्हणतात.\nब) हडप्पा व मोहेनजोदडो या दोन्ही ठिकाणांच्या अवशेषांमध्ये समान वैशिष्ट्ये दिसून आली.\nक) हडप्पा व मोहेनजोदडो ही दोन्ही शहरे आज पाकिस्तानात आहेत.', ['फक्त \'अ\' आणि \'ब\'', 'फक्त \'ब\' आणि \'क\'', 'फक्त \'क\' आणि \'अ\'', 'तिन्ही \'अ\', \'ब\' आणि \'क\''], 3);
  PM('ev_anc', 2021, 135, 'मानवी उत्क्रांतीच्या टप्प्यातील \'बुद्धिमान मानव\' कोणत्या नावाने ओळखला जातो ?', ['होमो हॅबिलिस', 'होमो इरेक्टस', 'निअँडरथल मॅन', 'क्रोमॅनॉन मॅन'], 3);
  PM('ev_shiv', 2021, 136, 'शिवकाळात हिंदवी स्वराज्याचा/साम्राज्याचा भाग नसलेला प्रदेश/ठिकाण दर्शविणारा पर्याय कोणता ?', ['कर्नाटकातील बेळगाव', 'कारवार व धारवाड', 'तामीळनाडूतील वेल्लोर', 'म्हैसूर व मदुराई'], 3);
  PM('ev_shiv', 2021, 137, '\'छत्रपती शिवाजी महाराज हे आपल्या सहकाऱ्यांना उद्देशून बोलत आहेत.\' असा प्रसंग कल्पून कोणी काव्यरचना केली आहे ?', ['महात्मा जोतिबा फुले', 'सुब्रमण्यम भारती', 'रविंद्रनाथ टागोर', 'सरोजिनी नायडू'], 1);
  PM('ev_shiv', 2021, 138, 'मध्ययुगीन भारताचे पहिले आरमारदल कोणत्या शतकात उभारले गेले ?', ['पंधरावे', 'सोळावे', 'सतरावे', 'अठरावे'], 2);
  PM('ev_shiv', 2021, 139, 'छत्रपती शिवाजी महाराज : शिवनेरी : : समर्थ रामदास : ?', ['सज्जनगड', 'जांब', 'चाफळ', 'शिवथरघळ'], 1);
  PM('ev_shiv', 2021, 140, '\'शिवराय आपल्या सेवकांची/सहकाऱ्यांची पित्यासारखी काळजी घेत\'. या वाक्याशी संबंधित स्पष्टीकरण देताना विद्यार्थ्यांना शिक्षक कोणाचा दाखला देणार नाहीत ?', ['मदारी मेहत्तर', 'कान्होजी जेधे', 'प्रतापराव गुजर', 'बाजी घोरपडे'], 3);
  PM('ev_shiv', 2021, 141, 'शिवरायांच्या काळात \'बारगीर\' हे संबोधन/पद कोणत्या सैन्यदलाशी संबंधित आहे ?', ['घोडदळ', 'पायदळ', 'आरमारदल', 'हेरखाते'], 0);
  PM('ev_civ', 2021, 142, 'भारतीय संविधानानुसार खालील पर्यायांपैकी कोणता मूलभूत अधिकार नाही ?', ['धर्मस्वातंत्र्याचा अधिकार', 'शैक्षणिक व सांस्कृतिक अधिकार', 'मतदानाचा अधिकार', 'घटनात्मक उपाययोजनांचा अधिकार'], 2);
  PM('ev_civ', 2021, 143, 'किमान 15 व कमाल 45 सदस्यसंख्या कोणत्या स्थानिक शासन संस्थेत असते ?', ['नगरपंचायत', 'पंचायत समिती', 'नगरपरिषद', 'ग्रामपंचायत'], 1);
  PM('ev_civ', 2021, 144, 'खालील पर्यायातील राज्यपालांशी संबंधित विसंगत बाब कोणती ?', ['राज्याचे घटनात्मक प्रमुख असतात.', 'राज्याचे कार्यकारी प्रमुख नसतात.', 'राज्याबाहेरील व्यक्ती असतात.', 'राज्यातील कार्यकारी मंडळात समावेश नसतो.'], 3);
  PM('ev_mat', 2021, 145, 'तंतुमय पदार्थ नसणारा पर्याय कोणता ?', ['बाजरी', 'पालेभाज्या', 'धान्याचा कोंडा', 'मार्गारिन'], 3);
  PM('ev_ind', 2021, 146, '\'पेंच नवेगाव व चांदोली\' हा गट प्रामुख्याने कशाशी संबंधित आहे ?', ['शरणवणे', 'अभयारण्ये', 'राष्ट्रीय उद्याने', 'जैवविविधता उद्याने'], 2);
  PM('ev_mah', 2021, 147, 'महाराष्ट्रातील सह्याद्री पर्वतीय प्रदेशात आढळणाऱ्या प्रमुख आदिवासी जमाती कोणत्या ?', ['कोरकु-वारली', 'वारली-कोकणा', 'कोकणा-भिल्ल', 'भिल्ल-कोरकु'], 1);
  PM('ev_ind', 2021, 148, '\'काळी मृदा\' या प्रकारच्या मृदेचे वैशिष्ट्य/गुणधर्म नसणारे विधान खालील पर्यायांपैकी कोणते ?', ['बेसॉल्ट खडकांचा अपक्षय होऊन या मृदेची निर्मिती होते.', 'टिटॅनिफेरस, मॅग्नेटाइट या घटकद्रव्यांमुळे काळा रंग प्राप्त होतो.', 'पाणी धरून ठेवण्याची क्षमता जास्त असते.', 'या मृदेला \'रेगूर\' किंवा \'गाळाची मृदा\' असेही म्हणतात.'], 3);
  PM('ev_ind', 2021, 149, 'महाराष्ट्रातील जलसिंचन क्षेत्राचा विचार करता सर्वसामान्यपणे जलसिंचन साधनांच्या वापरानुरूप सर्वात जास्त व सर्वात कमी अशी जोडी दर्शविणारा पर्याय कोणता ?', ['कालवा-उपसा', 'कालवा-तलाव', 'विहीर-उपसा', 'विहीर-तलाव'], 2);
  PM('ev_geo', 2021, 150, 'खालील पर्यायांपैकी रेखावृत्ताचे वैशिष्ट्य कोणते ?', ['परस्परांशी समांतर', 'लांबी समान', 'मूळ रेखावृत्त म्हणजे बृहतवृत्त', '0° रेखावृत्त म्हणजे विषुववृत्त'], 1);
  // 2017 (22 जुलै 2017, संच A, अंतिम उत्तरसूची)
  PM('ev_anc', 2017, 121, 'इतिहासाचा जनक कोणाला म्हटले जाते ?', ['हिरोडोटस', 'चार्ल्स डार्विन', 'थ्यूसिडिडिज', 'होमर'], 0);
  PM('ev_anc', 2017, 122, 'हडप्पा संस्कृतीची वैशिष्ट्ये खालीलपैकी कोणती ?\n(अ) नगररचना व स्थापत्य अत्यंत प्रगत होते\n(ब) ही एक प्राचीन संस्कृती आहे.\n(क) या संस्कृतीत मंदिरे आढळत नाहीत', ['फक्त \'अ\' आणि \'ब\'', 'फक्त \'ब\' आणि \'क\'', 'फक्त \'अ\' आणि \'क\'', 'तिन्ही \'अ\', \'ब\' आणि \'क\''], 3);
  PM('ev_anc', 2017, 123, 'मानवी उत्क्रांतीच्या टप्प्यातील \'निअँडरथल मॅन\' म्हणजे कोण ?', ['बुद्धिमान मानव', 'शक्तिमान मानव', 'ताठ कण्याचा मानव', 'हातांचा कुशलतेने वापर करणारा मानव'], 1);
  PM('ev_shiv', 2017, 124, 'शिवकालीन हिंदवी स्वराज्याचा/साम्राज्याचा भाग नसलेला प्रदेश/ठिकाण दर्शविणारा पर्याय कोणता ?', ['बऱ्हाणपूर व तुळजापूर', 'कारवार व धारवाड', 'तामिळनाडूतील वेल्लोर', 'कर्नाटकातील बेळगाव'], 0);
  PM('ev_shiv', 2017, 125, '"छत्रपती शिवाजी महाराज हे केवळ महाराष्ट्राचेच नव्हते, तर ते साऱ्या राष्ट्राचे होते, त्यांचे आपल्या देशावर फार प्रेम होते आणि मानवी सद्गुणांचे ते साक्षात प्रतिक होते" असे कोणी म्हटले आहे ?', ['महात्मा ज्योतीबा फुले', 'लाला लजपतराय', 'पं. जवाहरलाल नेहरू', 'रविंद्रनाथ टागोर'], 2);
  PM('ev_shiv', 2017, 126, 'भारतीय आरमाराचे जनक कोणाला मानतात ?', ['टिपू सुलतान', 'नवाब सिराजउद्दौला', 'सम्राट अकबर', 'राजा शिवछत्रपती'], 3);
  PM('ev_shiv', 2017, 127, 'पैठण : संत एकनाथ : : नरसी : ?', ['संत निळोबा', 'संत नरहरी', 'संत नामदेव', 'संत निर्मळाबाई'], 2);
  PM('ev_shiv', 2017, 128, '\'कर्तव्यापुढे शिवराय नातेगोते मानत नसत.\' या वाक्याशी संबंधित स्पष्टीकरण देताना विद्यार्थ्यांना शिक्षक कोणाचा दाखला देतील ?', ['धनाजी जाधव', 'राणोजी शिंदे', 'हंबीरराव मोहिते', 'बजाजी नाईक-निंबाळकर'], 3);
  PM('ev_shiv', 2017, 129, 'शिवरायांच्या काळात \'घोडदळ\' या सैन्यदलाशी संबंधित संबोधन/पद कोणते ?', ['बारगीर', 'नाईक', 'जुमलेदार', 'हवालदार'], 0);
  PM('ev_civ', 2017, 130, 'भारतीय संविधानानुसार खालील पर्यायांपैकी कोणता मूलभूत अधिकार नाही ?', ['शैक्षणिक व सांस्कृतिक अधिकार', 'मानव अधिकार', 'धर्मस्वातंत्र्याचा अधिकार', 'घटनात्मक उपाययोजनेचा अधिकार'], 1);
  PM('ev_civ', 2017, 131, 'किमान 17 व कमाल 38 ही सदस्यसंख्या कोणत्या स्थानिक स्वराज्य संस्थेत असते ?', ['नगरपंचायत', 'ग्रामपंचायत', 'पंचायत समिती', 'नगरपरिषद'], 3);
  PM('ev_civ', 2017, 132, 'खालील पर्यायातील राज्यपालांशी संबंधित विसंगत बाब कोणती ?', ['राज्याचे कार्यकारी प्रमुख असतात.', 'राज्याबाहेरील व्यक्ती असतात.', 'राज्याच्या कार्यकारी मंडळात समावेश असतो.', 'राज्याच्या मुख्यमंत्र्याची नेमणूक करतात.'], 0);
  PM('ev_mat', 2017, 133, 'तंतुमय पदार्थ नसणारा पर्याय कोणता ?', ['पालेभाज्यांचे सूप', 'धान्याचा कोंडा', 'गव्हाची पेज', 'लोणी'], 3);
  PM('ev_ind', 2017, 134, '\'राधानगरी नान्नज व कर्नाळा\' हा गट प्रामुख्याने कशाशी संबंधित आहे ?', ['जैवविविधता उद्याने', 'राष्ट्रीय उद्याने', 'अभयारण्ये', 'शरणवने'], 2);
  PM('ev_mah', 2017, 135, 'महाराष्ट्रातील सातपुडा पर्वतीय प्रदेशात आढळणाऱ्या प्रमुख आदिवासी जमाती खालील पर्यायांपैकी कोणत्या ?', ['वारली-भिल्ल', 'भिल्ल-कोरकू', 'कोरकू-कातकरी', 'कातकरी-वारली'], 1);
  PM('ev_ind', 2017, 136, '\'काळी मृदा\' या प्रकारच्या मृदेचे वैशिष्ट्य/गुणधर्म नसणारे विधान खालील पर्यायांपैकी कोणते ?', ['ग्रॅनाईट व नीस प्रकारच्या खडकांचा अपक्षय होऊन या मृदेची निर्मिती होते.', 'टिटॅनिफेरस आणि मॅग्नेटाइट या घटकद्रव्यांमुळे काळा रंग प्राप्त होतो.', 'पाणी धरून ठेवण्याची क्षमता जास्त असते.', 'या मृदेला \'रेगूर मृदा\' असेही म्हणतात.'], 0);
  PM('ev_ind', 2017, 137, 'महाराष्ट्रातील जलसिंचन क्षेत्राचा विचार करता सर्वसामान्यपणे जलसिंचन साधनांच्या वापरानुरूप योग्य चढता क्रम दर्शविणारा पर्याय कोणता ?', ['उपसा-तलाव-विहिर-कालवा', 'उपसा-तलाव-कालवा-विहीर', 'तलाव-उपसा-कालवा-विहीर', 'तलाव-उपसा-विहीर-कालवा'], 1);
  PM('ev_geo', 2017, 138, 'खालील पर्यायांपैकी अक्षवृत्ते व रेखावृत्ते यांचे वैशिष्ट्य कोणते ?', ['0° अक्षवृत्त म्हणजे उत्तरध्रुव', 'मूळ रेखावृत्त म्हणजे बृहतवृत्त', 'अक्षवृत्तांची लांबी समान व रेखावृत्तांची लांबी असमान असते.', 'अक्षवृत्तांची लांबी असमान व रेखावृत्तांची लांबी समान असते.'], 3);
  PM('ev_ind', 2017, 139, 'प्रामुख्याने \'दंडकारण्य\' या नावाने ओळखला जाणारा प्रदेश कोणता ?', ['छत्तीसगड राज्याचा दक्षिणभाग आणि ओडिशा राज्याचा नैऋत्य भाग', 'छत्तीसगड राज्याचा मध्य भाग आणि ओडिशा राज्याचा पश्चिम भाग', 'कर्नाटकचे पठार', 'गर्हजात डोंगर'], 0);
  PM('ev_ind', 2017, 140, '\'सखोल शेती\' या शेतीप्रकाराशी संबंधित बाबी खालीलपैकी कोणत्या ?\n(अ) शेताचा लहान आकार\n(ब) मर्यादित यांत्रिकीकरण\n(क) मनुष्य बळाचा किमान वापर', ['फक्त \'अ\' आणि \'ब\'', 'फक्त \'ब\' आणि \'क\'', 'फक्त \'अ\' आणि \'क\'', 'तिन्ही \'अ\', \'ब\' आणि \'क\''], 0);
  PM('ev_ind', 2017, 141, 'मध्यप्रदेशच्या सीमेशी लागून (संलग्न) महाराष्ट्रातील जिल्ह्यांचा गट कोणता ?', ['गडचिरोली-गोंदिया', 'अकोला-जळगाव', 'वर्धा-नाशिक', 'धुळे-बुलढाणा'], 1);
  PM('ev_bio', 2017, 142, 'खालील पर्यायांपैकी \'मत्स्यवर्ग\' या गटात न बसणारा सजीव कोण ?', ['डॉगफीश', 'तारामासा', 'इलेक्ट्रीक रे', 'फ्लाईंगफीश'], 1);
  PM('ev_bio', 2017, 143, 'खालील पर्यायांपैकी विषाणूंपासून होणाऱ्या रोगांची जोडी कोणती ?', ['हेपॅटिटिस-क्षय', 'क्षय-टायफॉईड', 'रेबीज-टायफॉईड', 'हेपॅटिटिस-रेबीज'], 3);
  PM('ev_mat', 2017, 144, 'मेलेल्या जनावराच्या आतड्यापासून बनविलेल्या तातेचा उपयोग कोणता ?', ['शस्त्रक्रियेनंतरच्या जखमा शिवणे.', 'साबण बनविणे.', 'ग्रीसची निर्मिती करणे', 'गोंद म्हणून उपयोग करणे.'], 0);
  PM('ev_bio', 2017, 145, 'प्रामुख्याने मानवी शरीरास संरक्षण देणारी आणि नियंत्रण ठेवणारी पोषद्रव्ये कोणती ?', ['जीवनसत्त्वे व प्रथिने', 'प्रथिने व खनिजे', 'जीवनसत्त्वे व खनिजे', 'मेद व खनिजे'], 2);
  PM('ev_bio', 2017, 146, 'लहान आतड्यास \'लहान आतडे\' असे संबोधले जाते कारण–', ['लहान आतड्याची लांबी मोठ्या आतड्यापेक्षा कमी असते.', 'लहान आतड्याचा व्यास मोठ्या आतड्याच्या तुलनेत कमी असतो.', 'लहान आतडे हा अन्ननलिकेचा सर्वात कमी लांबीचा भाग आहे.', 'लहान आतडे पोटात अतिशय कमी जागा व्यापते.'], 1);
  PM('ev_phy', 2017, 147, 'प्रकाशाच्या अपवर्तनाशी संबंधित नैसर्गिक घटना खालीलपैकी कोणत्या ?\n(अ) वाळवंटातील मृगजळ\n(ब) पावसाळ्यात दिसणारे आकाशातील इंद्रधनुष्य\n(क) ताऱ्यांचे लुकलुकणे', ['फक्त \'अ\' आणि \'ब\'', 'फक्त \'ब\' आणि \'क\'', 'फक्त \'अ\' आणि \'क\'', 'तिन्ही \'अ\', \'ब\' आणि \'क\''], 3);
  PM('ev_mat', 2017, 148, 'निसर्गात सापडणारे ग्रॅफाईट हे ........ नसते', ['अधातू', 'काळे', 'कठीण', 'सुवाहक'], 2);
  PM('ev_mat', 2017, 149, 'खालील कारण आणि परिणाम लक्षात घेऊन योग्य पर्याय निवडा\nकारण : (अ) पाणी हे मिश्रण आहे.\nपरिणाम: (ब) पाण्याचे गुणधर्म हायड्रोजन व ऑक्सीजन यांच्या गुणधर्मांपेक्षा भिन्न असतात.', ['फक्त \'अ\' योग्य', 'फक्त \'ब\' योग्य', 'दोन्ही \'अ\' आणि \'ब\' योग्य', 'दोन्ही \'अ\' आणि \'ब\' अयोग्य'], 1);
  PM('ev_bio', 2017, 150, 'परिसंस्थेतील अन्नसाखळीत पोषणद्रव्ये एका पातळीकडून दुसऱ्या पातळीकडे संक्रमित करण्याचे कार्य करणारा महत्त्वाचा घटक खालील पर्यायांपैकी कोणता ?', ['वाळवी', 'अळ्या', 'बुरशी', 'शेलफिश'], 2);
  // 2013 (15 डिसें 2013, संभाव्य उत्तरसूची)
  PM('ev_bio', 2013, 121, '\'जीभ लाल होणे, त्वचा खरखरीत होणे\' या सारख्या विकारांवर उपचार म्हणून रुग्णाच्या आहारात कशाचा समावेश करण्याचा सल्ला डॉक्टर देतील ?', ['आवळा, लिंबू, संत्रे, मोड आलेली कडधान्ये', 'दूध, शार्क लिव्हर ऑइल, कॉड लिव्हर ऑइल', 'डाळी, पालेभाज्या, दूध', 'पालेभाज्या, पिवळी पिकलेली फळे, गाजर, पपई, दूध'], 2);
  PM('ev_bio', 2013, 122, 'खालील पर्यायातील प्राण्यांचा सर्वसाधारण आयुर्मानाप्रमाणे उतरता क्रम लावल्यास सुरुवातीपासूनचा दुसरा प्राणी कोणता ?', ['शहामृग', 'घरमाशी', 'कुत्रा', 'हत्ती'], 0);
  PM('ev_bio', 2013, 123, 'सोनकीडे कशासाठी उपयोगी पडतात ?', ['रेशीम संवर्धन', 'कीटक संवर्धन', 'मधमाशांच्या पोळ्यांचे संवर्धन', 'कीटकनियंत्रण'], 3);
  PM('ev_bio', 2013, 124, 'मानवाचे किती दात पडून पुन्हा नव्याने दात येतात ?', ['14', '20', '28', '32'], 1);
  PM('ev_mat', 2013, 125, 'पितळेची भांडी कोणत्या धातूंच्या मिश्रणापासून तयार करतात ?', ['जस्त - तांबे', 'तांबे - लोखंड', 'निकेल - जस्त', 'लोखंड - निकेल'], 0);
  PM('ev_bio', 2013, 126, 'खालील पर्यायांपैकी योग्य विधान कोणते ?', ['सर्वच जीवाणू उपद्रवी असतात.', 'सर्वच जीवाणू उपकारक असतात.', 'काही जीवाणू उपद्रवी, तर काही उपकारक असतात.', 'जीवाणू व विषाणू समान आकाराचे असतात.'], 2);
  PM('ev_mat', 2013, 127, 'स्टेनलेस स्टीलला कोणत्या पदार्थामुळे चकाकी येते ?', ['निकेल', 'कथील', 'जस्त', 'ग्रॅफाइट'], 0);
  PM('ev_mat', 2013, 128, 'अणूमधील इलेक्ट्रॉनचे वस्तुमान प्रोटॉन्स व न्यूट्रॉन्सच्या वस्तुमानाच्या तुलनेत कसे असते ?', ['निमपट असते', 'फारच कमी असते', 'समान असते', 'जास्त असते'], 1);
  PM('ev_bio', 2013, 129, 'खालील पर्यायांपैकी \'निसर्गातील सफाई कामगार\' कोण आहे ?', ['साप', 'वटवाघूळ', 'वाळवी', 'घार'], 2);
  PM('ev_mat', 2013, 130, 'ॲल्युमिनिअमच्या अणूमध्ये 13 प्रोटॉन, 14 न्युट्रॉन व 13 इलेक्ट्रॉन असतील, तर ॲल्युमिनिअमचा अणुवस्तुमानांक किती असेल ?', ['26', '13', '27', '40'], 2);
  PM('ev_phy', 2013, 131, 'सौरघटाचा वापर करून खालीलपैकी कोणकोणत्या ठिकाणी वीजपुरवठा करता येईल ?\n(अ) अवकाशातील मानवनिर्मित उपग्रह\n(ब) औषध साठवण्याचे शीतकपाट\n(क) वीजतापक\n(ड) स्वयंपाक करणे\n(इ) दुर्गम प्रदेशातील पाणी उपसणारे पंप', ['फक्त अ, ब आणि क', 'फक्त अ, ब, क आणि ड', 'फक्त ब, क, ड आणि इ', 'सर्व अ, ब, क, ड आणि इ'], 3);
  PM('ev_gk', 2013, 132, '\'जागतिक आरोग्य दिन\' कोणत्या दिवशी साजरा केला जातो ?', ['22 एप्रिल', '28 फेब्रुवारी', '10 जून', '7 एप्रिल'], 3);
  PM('ev_gk', 2013, 133, '\'राज्य विज्ञान शिक्षण संस्था\' कोठे आहे ?', ['पुणे', 'नागपूर', 'मुंबई', 'औरंगाबाद'], 1);
  PM('ev_bio', 2013, 134, 'खालीलपैकी कोणते विधान बरोबर आहे ?', ['परिसंस्थेतील परपोषी सजीव हे उत्पादक असतात.', 'परिसंस्थेतील भक्षक हे द्वितीय पोषण पातळीवर आहेत.', 'मांसाहारी सजीव हे द्वितीय भक्षक आहेत.', 'शाकाहारी सजीव हे परिसंस्थेत सर्वोच्च पातळीवर असतात.'], 2);
  PM('ev_ped', 2013, 135, 'समकेंद्री पद्धतीने विज्ञान पाठ्यक्रमात खालील पर्यायांपैकी प्रथम कोणता घटक येईल ?', ['स्थायू पदार्थाचा अभ्यास', 'पदार्थाचे विशिष्ट गुणधर्म', 'पदार्थाचे गुणधर्म', 'पदार्थाच्या अवस्था - स्थायू, द्रव, वायू'], 2);
  PM('ev_mod', 2013, 136, 'खालील पर्यायांपैकी समाजसुधारक आणि त्यांनी स्थापन केलेल्या संस्था यांची अयोग्य जोडी कोणती ?', ['राजा राममोहन रॉय - ब्राम्हो समाज', 'पं. ईश्वरचंद्र विद्यासागर - आर्य समाज', 'पंडिता रमाबाई - शारदा सदन', 'आत्माराम पांडुरंग तर्खडकर - प्रार्थना समाज'], 1);
  PM('ev_mod', 2013, 137, '\'प्रतियोगी सहकारिता\' हे तत्त्व जाहीर करणारे खालील पर्यायांपैकी कोण ?', ['महात्मा गांधी', 'पंडित जवाहरलाल नेहरू', 'लोकमान्य टिळक', 'दादाभाई नौरोजी'], 2);
  PM('ev_shiv', 2013, 138, 'मुरुंबदेवचा किल्ला आणि खेळणा किल्ला यांची छत्रपती शिवरायांनी अनुक्रमे कोणती नावे नव्याने दिली ?', ['राजगड, विशाळगड', 'विशाळगड, राजगड', 'रायगड, प्रतापगड', 'प्रतापगड, रायगड'], 0);
  PM('ev_shiv', 2013, 139, 'खालील पर्यायातील शिवरायांच्या अष्टप्रधान मंडळातील मंत्रीपद आणि त्यांची कामे यांची योग्य जोडी कोणती ?', ['पंडितराव - पत्रव्यवहार सांभाळणे', 'सचिव - आज्ञापत्रे तयार करणे', 'अमात्य - परराज्यांशी संबंध ठेवणे', 'सुमंत - जमाखर्च पाहणे'], 1);
  PM('ev_anc', 2013, 140, 'मानवी उत्क्रांतीतील ताठ कण्याचा माणूस खालील पर्यायांपैकी कोणता ?', ['एप', 'होमो सेपियन', 'चिपांझी', 'होमो इरेक्टस'], 3);
  PM('ev_geo', 2013, 141, 'पृथ्वीवर सूर्य पूर्वेला उगवतो व पश्चिमेला मावळतो. कारण :', ['पृथ्वी स्वतःभोवती पूर्वेकडून पश्चिमेकडे फिरते.', 'पृथ्वी स्वतःभोवती पश्चिमेकडून पूर्वेकडे फिरते.', 'पृथ्वी स्वतःभोवती फिरतांना सूर्याभोवती फिरते.', 'सूर्याचे भासमान भ्रमण'], 1);
  PM('ev_ind', 2013, 142, 'खालील पर्यायांपैकी कोणते गोड्या पाण्याचे सरोवर नाही ?', ['कोलेरू', 'सांबर', 'क्यानत्सो', 'वुलर'], 1);
  PM('ev_mah', 2013, 143, 'खालील पदातील समान संबंध ओळखून प्रश्न सोडवा :\nरायगड : अलिबाग : : ? : वांद्रे (पू.)', ['ठाणे', 'मुंबई शहर', 'मुंबई उपनगर', 'ठाणे उपनगर'], 2);
  PM('ev_geo', 2013, 144, 'खालीलपैकी अयोग्य विधान कोणते ?', ['हिम व बर्फ यात फरक असतो.', 'हिम व बर्फ यांचे गुणधर्म समान असतात.', 'हिम अपारदर्शक तर बर्फ पारदर्शक असते.', 'अतिउंच ठिकाणी हिमवृष्टी होते.'], 1);
  PM('ev_ind', 2013, 145, 'आसाम या घटकराज्याची सीमा एकूण किती राज्यांना संलग्न आहे ?', ['सात', 'आठ', 'नऊ', 'सहा'], 0);
  PM('ev_civ', 2013, 146, 'राष्ट्रपती हे ........ नसतात.', ['केंद्रशासनाचे कार्यकारी प्रमुख', 'देशाचे प्रथम नागरिक', 'देशाचे वास्तव प्रमुख', 'देशाचे घटनात्मक प्रमुख'], 2);
  PM('ev_civ', 2013, 147, 'राज्यघटनेनुसार \'शिक्षण\' हा विषय कोणत्या सूचित समाविष्ट आहे ?', ['केंद्रसूची', 'राज्यसूची', 'समवर्ती सूची', 'विशेष सूची'], 2);
  PM('ev_gk', 2013, 148, 'खालील पर्यायातील गटात न बसणारा पर्याय कोणता ?', ['जागतिक आरोग्य परिषद (WHO)', 'जागतिक व्यापार संघटना (WTO)', 'अन्नधान्य व कृषी परिषद (FAO)', 'संयुक्त राष्ट्राची शैक्षणिक, वैज्ञानिक व सांस्कृतिक परिषद (UNESCO)'], 1);
  PM('ev_ped', 2013, 149, 'इतिहास विषयाच्या त्रिमितीय संरचनेबाबत खालीलपैकी कोणते विधान बरोबर आहे ?\n(अ) प्राचीन, अर्वाचीन व मध्ययुगीन भाग पाडल्यास त्यास स्थळानुसार संरचना म्हणतात.\n(ब) राजकीय, सामाजिक व आर्थिक भाग पाडल्यास त्यास विषयानुसार संरचना म्हणतात.', ['फक्त अ', 'फक्त ब', 'अ आणि ब', 'कोणतेच नाही'], 1);
  PM('ev_ped', 2013, 150, 'खालीलपैकी परिसरीय घटकांबद्दल कोणते विधान बरोबर आहे ?', ['पाऊस, वादळ, भूकंप हे भौतिक घटक आहेत.', 'पर्वत, नदी, समुद्र हे भौगोलिक घटक आहेत.', 'गाव, शहरे हे सामाजिक घटक आहेत.', 'निवडणूका या सांस्कृतिक घटक आहेत.'], 2);
  // 2014 — अधिकृत उत्तरसूची नाही: उत्तर विज्ञान/इतिहासाच्या नियमाने; शंका असलेले (122, 126, 128, 129, 135, 144, 149) वगळले
  PN('ev_bio', 2014, 121, '"कमळाचे फूल सकाळी उमलते; तर निशिगंधाचे फूल रात्री उमलते." ही वनस्पतीची कोणत्या प्रकारची हालचाल आहे ?', ['रसायन-अनुवर्तन', 'वृद्धी-असंलग्न', 'जलानुवर्ती', 'गुरुत्वानुवर्ती'], 1);
  PN('ev_mat', 2014, 123, 'खालीलपैकी योग्य विधान/विधाने कोणते/कोणती ?\n(अ) हिऱ्यावर आम्ल किंवा अल्कली यांचा परिणाम होत नाही.\n(ब) हिरा हे कार्बनचे अस्फटिक रूप आहे.', ['फक्त (अ)', 'फक्त (ब)', 'फक्त (अ) आणि (ब)', '(अ) आणि (ब) दोन्हीही नाही'], 0);
  PN('ev_mat', 2014, 124, 'शून्य अंश सेल्सिअस तापमानाच्या पाण्याचे तापमान वाढविल्यास खालील पर्यायांपैकी कोणता परिणाम दिसून येतो ?', ['सुरुवातीला त्याची घनता वाढते; परंतु नंतर ती कमी होत जाते.', 'सुरुवातीला त्याची घनता कमी होते; परंतु नंतर ती वाढत जाते.', 'सुरुवातीपासून शेवटपर्यंत घनता वाढत जाते.', 'सुरुवातीपासून शेवटपर्यंत घनता कमी होत जाते.'], 0);
  PN('ev_mat', 2014, 125, '"सामान्यतः अणू विद्युतप्रभारदृष्ट्या उदासीन असतो" याचे योग्य कारण स्पष्ट करणारा संख्यादर्शक पर्याय खालीलपैकी कोणता ?', ['प्रोटॉन < इलेक्ट्रॉन', 'न्यूट्रॉन > इलेक्ट्रॉन', 'न्यूट्रॉन = इलेक्ट्रॉन', 'प्रोटॉन = इलेक्ट्रॉन'], 3);
  PN('ev_bio', 2014, 127, 'जीवजन्माच्या \'जरायुज\' पद्धतीतील प्राण्यांमध्ये सर्वसामान्यपणे कोणते वैशिष्ट्य आढळत नाही ?', ['या प्राण्यांच्या अंगावर केस असतात.', 'आसपासच्या पर्यावरणाशी ते पूर्णपणे अनुकूलित असतात.', 'ते शीत रक्ताचे नसतात.', 'ते प्राणी शरीराच्या तापमानावर नियंत्रण ठेवू शकत नाहीत.'], 3);
  PN('ev_bio', 2014, 130, 'खालील पर्यायांपैकी अयोग्य विधान कोणते ?', ['संप्रेरकाचे रक्तात मिसळणे, खोकणे या अनैच्छिक क्रिया आहेत.', 'प्रतिक्षिप्त क्रिया या अनैच्छिक क्रिया नाहीत.', 'एखाद्या गरम वस्तूला हात लावला की, तो लगेच मागे घेतला जातो ही अनैच्छिक क्रिया आहे.', 'बोटाला सुई टोचली की, \'आई ऽ ग\' हा उद्गार तोंडातून निघतो ही प्रतिक्षिप्त क्रिया आहे.'], 1);
  PN('ev_phy', 2014, 131, 'विद्युत दिव्याचे वैशिष्ट्य खालील पर्यायांपैकी कोणते ?', ['विद्युत दिव्यात ऑक्सिजन असल्यामुळे तो जळत राहतो आणि प्रकाश पडतो.', 'नायट्रोजन व अरगॉन या वायूंमुळे विद्युत दिव्यातील कुंडलाची कार्यक्षमता वाढते.', 'विद्युत दिव्यात अत्यंत कमी द्रवणांक असणाऱ्या धातूचे कुंडल असते.', 'विद्युत दिव्यात अत्यंत कमी गोठणांक असणाऱ्या धातूचे कुंडल असते.'], 1);
  PN('ev_bio', 2014, 132, 'खालील \'कारण\' आणि \'परिणाम\' यांचा अर्थ लक्षात घेऊन योग्य पर्याय निवडा :\nकारण : (अ) सरडा शीत रक्ताचा प्राणी आहे.\nपरिणाम : (ब) सभोवतालच्या तापमानानुसार सरड्याला त्याच्या शरीराच्या तापमानावर नियंत्रण ठेवता येते.', ['फक्त (अ) योग्य', 'फक्त (ब) योग्य', 'दोन्ही (अ) आणि (ब) योग्य', '(अ) आणि (ब) दोन्ही अयोग्य'], 0);
  PN('ev_phy', 2014, 133, 'उष्णतेच्या अभिसरण प्रवाहाचे उदाहरण नसलेला पर्याय कोणता ?', ['समुद्राकडून जमिनीकडे खारे वारे वाहणे.', 'कंदिलाची वात तेवत राहणे.', 'सूर्याची उष्णता पृथ्वी पर्यंत पोहोचणे.', 'शेगडीवर ठेवलेल्या भांड्यातील पाणी तापणे.'], 2);
  PN('ev_mat', 2014, 134, 'खालीलपैकी योग्य विधाने कोणती ?\n(अ) आयोडीन हा अधातू आहे.\n(ब) अधातूंना सहसा चकाकी नसते.\n(क) आयोडीनला चकाकी असते.\n(ड) आयोडीन हा धातू आहे.', ['फक्त (अ) आणि (ब)', 'फक्त (क) आणि (ड)', 'फक्त (अ), (ब) आणि (क)', 'फक्त (ब), (क) आणि (ड)'], 2);
  PN('ev_gk', 2014, 136, 'युरोपातील ख्रिस्ती धर्मातील \'प्रतिधर्म-सुधारणा\' चळवळ म्हणजे काय ?', ['कॅथॉलिक पंथाच्या अनुयायांनी धर्मगुरूंविरुद्ध केलेले बंड', 'प्रॉटेस्टंट पंथांच्या अनुयायांनी पोपविरुद्ध केलेले बंड', 'पोपच्या प्रेरणेने कॅथॉलिक पंथाच्या अनुयायांनी केलेले सामाजिक कार्य', 'मार्टिन ल्युथरने प्रसिद्ध केलेला धर्मसुधारणा जाहिरनामा'], 2);
  PN('ev_mod', 2014, 137, 'गोपाळ हरी देशमुख यांच्याशी संबंधित नसलेली बाब खालील पर्यायांपैकी कोणती ?', ['\'दिग्दर्शन\' या साप्ताहिकातून शतपत्रांचे लेखन', 'वाचनालयाची चळवळ', 'विधवा विवाहाचा पुरस्कार', '\'लोकहितवादी\' या टोपणनावाने लेखन'], 0);
  PN('ev_mod', 2014, 138, 'संस्था/संघटना आणि त्यांचे संस्थापक यांची योग्य जोडी दर्शविणारा पर्याय कोणता ?\n(अ) हिंदुस्थान सोशॅलिस्ट रिपब्लिकन असोसिएशन   (i) रासबिहारी बोस\n(ब) आझाद हिंद सेना   (ii) सचिंद्रनाथ संन्याल\n(क) हिंदुस्थान रिपब्लिकन असोसिएशन   (iii) सुभाषचंद्र बोस\n(ड) इंडिया हाऊस   (iv) चंद्रशेखर आझाद   (v) श्यामजी कृष्ण वर्मा', ['(अ)-(iv), (ब)-(iii), (क)-(i), (ड)-(ii)', '(अ)-(ii), (ब)-(i), (क)-(iv), (ड)-(v)', '(अ)-(iv), (ब)-(i), (क)-(ii), (ड)-(v)', '(अ)-(v), (ब)-(iii), (क)-(ii), (ड)-(i)'], 2);
  PN('ev_mod', 2014, 139, 'आझाद हिंद सेनेचे कोणते बोधचिन्ह होते ?', ['पेटती मशाल', 'चरख्याचे चित्र', 'भरारी घेणारा फिनिक्स पक्षी', 'झेप घेणारा वाघ'], 3);
  PN('ev_shiv', 2014, 140, 'स्वराज्याचे शत्रू आणि त्यांच्या विरुद्ध संघर्ष केलेल्या शिवरायांच्या स्वामीनिष्ठ व्यक्ती यांची अयोग्य जोडी खालील पर्यायांपैकी कोणती ?', ['शायिस्ताखान - फिरंगोजी नरसाळा', 'दौलतखान - मुरारबाजी', 'बहलोलखान - प्रतापराव गुजर', 'सिद्दी मसऊद - बाजीप्रभू देशपांडे'], 1);
  PN('ev_shiv', 2014, 141, '"दिल्ली झाली दीनवाणी / दिल्लीशाचे गेले पाणी । ........ राणी । भद्रकाली कोपली ॥"\nअशा शब्दात समकालीन मराठी कवी देवदत्त याने कोणाचे वर्णन केले आहे ?', ['झाशीची राणी लक्ष्मीबाई', 'अहिल्याबाई होळकर', 'चांदबिबी', 'महाराणी ताराबाई'], 3);
  PN('ev_gk', 2014, 142, 'भारतीय राजमुद्रेवर खालीलपैकी कोणता/कोणते प्राणी आहे/आहेत ?\n(अ) सिंह\n(ब) घोडा\n(क) बैल', ['फक्त (अ)', 'फक्त (अ) आणि (ब)', 'फक्त (अ) आणि (क)', 'तिन्ही (अ), (ब) आणि (क)'], 3);
  PN('ev_civ', 2014, 143, '"परराज्यातील व्यक्तीची नेमणूक राज्याच्या राज्यपाल पदी केली जाते." याचे प्रमुख कारण खालील पर्यायांपैकी कोणते ?', ['ही भारतीय संविधानातील तरतूद आहे.', 'कोणत्याही व्यक्तीची तिच्याच राज्यात राज्यपाल म्हणून नेमणूक न करण्याचा प्रघात आहे.', 'राज्याचे कायदेमंडळ गठीत करण्यासंबंधीची नियमावलीत तशी तरतूद आहे.', 'राज्याचे कार्यकारी मंडळ गठीत करण्यासंबंधीच्या नियमावलीत तशी तरतूद आहे.'], 1);
  PN('ev_geo', 2014, 145, 'भारताच्या उत्तर भूभागावरून समुद्राकडे वाहणाऱ्या कोरड्या वाऱ्यांमुळे खालील पर्यायांपैकी कोणत्या ठिकाणी पाऊस पडतो ?', ['कारवार', 'कवरत्ती', 'मच्छलीपट्टण', 'मंगळूर'], 2);
  PN('ev_ind', 2014, 146, 'पर्वतरांगा व भारतातील सर्वात उंच शिखर यांची अयोग्य जोडी कोणती ?', ['सातपुडा - अस्तंभा', 'पश्चिम घाट - अनैमुडी', 'अरवली - गुरुशिखर', 'हिमालय - के-२'], 3);
  PN('ev_geo', 2014, 147, 'प्रमाणवेळेनुसार ग्रिनिच शहरात सोमवार रात्रीचे दहा वाजले असतील; तर त्याचवेळी भारतात किती वाजलेले असतील ?', ['सोमवार - संध्याकाळचे साडेचार', 'मंगळवार - पहाटेचे साडेतीन', 'सोमवार - पहाटेचे साडेतीन', 'मंगळवार - संध्याकाळचे साडेचार'], 1);
  PN('ev_mah', 2014, 148, 'सापुतारा : गुजरात : : पाल : ?', ['महाराष्ट्र', 'मध्य प्रदेश', 'आसाम', 'हिमाचल प्रदेश'], 0);
  PN('ev_ind', 2014, 150, 'राष्ट्रीय उद्याने असलेला महाराष्ट्रातील जिल्ह्यांचा गट कोणता ?', ['नागपूर - ठाणे - रायगड', 'गोंदिया - गडचिरोली - रायगड', 'चंद्रपूर - नागपूर - गोंदिया', 'गडचिरोली - ठाणे - चंद्रपूर'], 2);
  // 2016 — अधिकृत उत्तरसूची नाही: उत्तर नियमाने; शंका असलेले (121, 135, 136, 138, 139, 140, 147, 149, 150) वगळले
  PN('ev_anc', 2016, 122, 'इतिहासाच्या संदर्भाने \'पुरा\' या शब्दाचा नेमका अर्थ कोणता ?', ['वाडी किंवा वस्ती', 'दातेरी सुरी', 'जुने', 'परगण्यातील मोठे गाव'], 2);
  PN('ev_mod', 2016, 123, 'मुघलकाळातील राज्यकर्ते आणि त्यांचा कार्यकाळ लक्षात घेता योग्य कालानुक्रम दर्शविणारा पर्याय कोणता ?', ['हुमायून - अकबर - जहांगीर - शाहजहान', 'अकबर - हुमायून - जहांगीर - शाहजहान', 'हुमायून - अकबर - शाहजहान - जहांगीर', 'अकबर - हुमायून - शाहजहान - जहांगीर'], 0);
  PN('ev_anc', 2016, 124, 'मध्ययुगीन कालखंडात लिहिला गेलेला ग्रंथ खालील पर्यायांपैकी कोणता ?', ['नाट्यशास्त्र', 'रामचरितमानस', 'पंचतंत्र', 'अर्थशास्त्र'], 1);
  PN('ev_anc', 2016, 125, 'सातवाहन सत्तेची राजधानी असलेले \'प्रतिष्ठान\' हे ठिकाण सध्या कोणत्या राज्यात आहे ?', ['कर्नाटक', 'मध्यप्रदेश', 'आंध्रप्रदेश', 'महाराष्ट्र'], 3);
  PN('ev_shiv', 2016, 126, 'खालीलपैकी योग्य विधान/विधाने कोणते/कोणती ?\n(अ) आदिलशहाने शहाजीराजांना \'सरलष्कर\' हा किताब दिला होता.\n(ब) आदिलशहाने शहाजीराजांना बंगळूरची जहागिरी बक्षीस दिली होती.', ['फक्त \'अ\' योग्य', 'फक्त \'ब\' योग्य', 'दोन्ही \'अ\' आणि \'ब\' योग्य', 'दोन्ही \'अ\' आणि \'ब\' अयोग्य'], 2);
  PN('ev_shiv', 2016, 127, 'शिवरायांच्या हिंदवी स्वराज्याचे निष्ठावंत पाईक असलेल्या व्यक्तीचा पर्याय कोणता ?', ['दौलतखान', 'फाजलखान', 'सलाबतखान', 'दाऊदखान'], 0);
  PN('ev_shiv', 2016, 128, 'शिवरायांच्या अष्टप्रधानमंडळातील कोणाला युद्धप्रसंगी लढाई करावी लागत नसे ?', ['अमात्य व न्यायाधीश', 'अमात्य व सचिव', 'पंडितराव व न्यायाधीश', 'पंडितराव व सचिव'], 2);
  PN('ev_shiv', 2016, 129, 'संस्कृत पंडितांना मराठी भाषेचे महत्त्व सांगताना \'संस्कृत वाणी देवे केली / तरी प्राकृत काय चोरापासून झाली ?\' असे कोणी म्हटले ?', ['संत नामदेव', 'समर्थ रामदास', 'संत तुकाराम', 'संत एकनाथ'], 3);
  PN('ev_shiv', 2016, 130, 'शिवाजी महाराजांच्या राज्याभिषेक प्रसंगी \'श्री राजा शिवछत्रपती\' ही अक्षरे कोरलेले कोणते नाणे पाडण्यात आले ?', ['तांब्याची शिवराई', 'सोन्याची मोहोर', 'सोन्याची शिवराई', 'तांब्याची मोहोर'], 0);
  PN('ev_civ', 2016, 131, 'जिल्हा परिषद कामकाजा विषयी योग्य विधान दर्शविणारा पर्याय कोणता ?', ['जिल्हा परिषदेची सदस्य संख्या कमाल 100 असते.', 'जिल्हा परिषदेच्या निवडणुकीसाठी उमेदवाराचे वय किमान 25 वर्षे असले पाहिजे.', 'जिल्हा परिषद अध्यक्ष स्थायी समितीचा पदसिद्ध अध्यक्ष असतो.', 'जिल्ह्यातील सर्व पंचायत समित्यांचे सभापती जिल्हा परिषदेचे सभासद नसतात.'], 2);
  PN('ev_civ', 2016, 132, 'भारतीय राज्यघटनेतील सर्वात महत्त्वाचा मूलभूत अधिकार कोणता ?', ['माहितीचा अधिकार', 'समानतेचा अधिकार', 'धर्मस्वातंत्र्याचा अधिकार', 'घटनात्मक उपाययोजनेचा अधिकार'], 3);
  PN('ev_civ', 2016, 133, 'उच्च न्यायालय असणारे ठिकाण खालील पर्यायांपैकी कोणते ?', ['आगरतळा', 'दिसपूर', 'कोहिमा', 'ऐजॉल'], 0);
  PN('ev_gk', 2016, 134, 'संयुक्त राष्ट्रांशी (UNO) संलग्न असणाऱ्या कोणत्या संघटनेचे मुख्यालय पॅरिस येथे आहे ?', ['आंतरराष्ट्रीय अणुऊर्जा आयोग (IAEA)', 'अन्न व शेती संघटना (FAO)', 'शैक्षणिक, वैज्ञानिक आणि सांस्कृतिक संघटना (UNESCO)', 'जागतिक आरोग्य संघटना (WHO)'], 2);
  PN('ev_mah', 2016, 137, 'बैसाखी : पंजाब : : ओणम् : ?', ['आसाम', 'केरळ', 'अरुणाचल प्रदेश', 'कर्नाटक'], 1);
  PN('ev_geo', 2016, 141, 'नकाशाशी संबंधित \'समोच्चता दर्शक रेषांचे\' वैशिष्ट्य खालील पर्यायांपैकी कोणते ?', ['समोच्चता दर्शक रेषा या समुद्रसपाटीपासून समान उंचीवर असणारी ठिकाणे जोडणाऱ्या वास्तव रेषा आहेत.', 'समोच्चता दर्शक रेषांमधील अंतर जास्त असल्यास जमिनीचा उतार मंद असतो.', 'भूरचनेची लांबी व रुंदी दर्शविण्यासाठी प्रामुख्याने समोच्चता दर्शक रेषांचा वापर करतात.', 'समोच्चता दर्शक रेषां दरम्यानचा रंग हा त्या ठिकाणच्या खोलीनुसार ठरतो.'], 1);
  PN('ev_ind', 2016, 142, '\'खैर, कोरफड व निंब\' या वनस्पती प्रामुख्याने खालील पर्यायांपैकी कोणत्या प्रकारच्या वनात आढळतात ?', ['उष्ण प्रदेशीय शुष्क पानझडी वने', 'उष्ण प्रदेशीय काटेरी वने', 'उष्ण प्रदेशीय निमसदाहरित वने', 'उष्ण प्रदेशीय आर्द्र पानझडी वने'], 1);
  PN('ev_bio', 2016, 143, 'मानवी शरीरात \'रासायनिक संदेशवाहक\' म्हणून ओळखला जाणारा स्राव स्रवणाऱ्या ग्रंथी कोणत्या ?', ['यकृत व जठर', 'अवटू व पाईनी', 'यकृत व पाईनी', 'अवटू व जठर'], 1);
  PN('ev_bio', 2016, 144, '\'हेपॅटिटिस\' या रोगासंबंधी असलेले योग्य विधान खालील पर्यायांपैकी कोणते ?', ['जीवाणूंच्या समूहामुळे स्वादुपिंडाचा होणारा दाह.', 'विषाणूंच्या समूहामुळे स्वादुपिंडाचा होणारा दाह.', 'जीवाणूंच्या समूहामुळे यकृताचा होणारा दाह.', 'विषाणूंच्या समूहामुळे यकृताचा होणारा दाह.'], 3);
  PN('ev_bio', 2016, 145, '\'तंबाखू खाणे किंवा धुम्रपान करणे\' यामुळे खालीलपैकी कोणता परिणाम होतो ?\n(अ) निकोटिन मेंदू आणि हृदयाला घातक ठरते.\n(ब) फुफ्फुसात टार जमा झाल्यामुळे कर्करोग होतो.', ['फक्त \'अ\'', 'फक्त \'ब\'', 'दोन्ही \'अ\' आणि \'ब\'', '\'अ\' आणि \'ब\' दोन्हीही नाही.'], 2);
  PN('ev_bio', 2016, 146, 'खालील पर्यायांपैकी अयोग्य विधान कोणते ?', ['मानवी मादीमध्ये XX गुणसूत्र आढळते.', 'प्रामुख्याने पक्ष्यांतील नरांमध्ये XX गुणसूत्रे आढळतात.', 'प्रामुख्याने पक्ष्यांमध्ये नराकडून येणारे गुणसूत्र संततीचे लिंग ठरविते.', 'फुल पाखरांसारख्या कीटकांच्या मादीत XY गुणसूत्रे आढळतात.'], 2);
  PN('ev_geo', 2016, 148, 'खालील \'कारण\' आणि \'परिणाम\' यांचा अर्थ लक्षात घेऊन योग्य पर्याय निवडा.\nकारण : (अ) समुद्राच्या पाण्याची घनता कमी असते.\nपरिणाम : (ब) समुद्रात पोहणे सोपे होते.', ['फक्त \'अ\' योग्य', 'फक्त \'ब\' योग्य', 'दोन्ही \'अ\' आणि \'ब\' योग्य', '\'अ\' आणि \'ब\' दोन्ही अयोग्य'], 1);
  // ── परिसर अभ्यास: बालभारती 3री–8वी पाठांनुसार वाढवलेले तक्ते (विज्ञान व सूर्यमाला) — owner 2026-12-06 "काहीही अर्धवट नको" ──
  VR('ev_bio', 'vvit', [['प्रथिने|protein', 'क्वाशिओरकोर|kwashiorkor'], ['कॅल्शिअम|calcium', 'हाडे ठिसूळ होणे|weak, brittle bones']]);
  VR('ev_bio', 'vdis', [['रेबीज|rabies', 'विषाणू; पिसाळलेला कुत्रा चावल्याने|virus; bite of a rabid dog'], ['विषमज्वर (टायफॉइड)|typhoid', 'जीवाणू; दूषित अन्न-पाणी, दीर्घ ताप|bacteria; dirty food and water, long fever'], ['कावीळ (हेपॅटायटिस)|jaundice (hepatitis)', 'विषाणू; यकृताचा दाह, डोळे-त्वचा पिवळी|virus; liver swelling, yellow eyes and skin'],
    ['धनुर्वात|tetanus', 'जीवाणू; गंजलेल्या वस्तूच्या जखमेतून|bacteria; through a wound from a rusty object'], ['एड्स|AIDS', 'HIV विषाणू; प्रतिकारशक्ती कमी होते|HIV virus; weakens immunity'], ['गोवर|measles', 'विषाणू; अंगावर पुरळ|virus; red rash on the body']]);
  cat('vfood', r => [`"${r}" — हे कोणत्या अन्नघटकाचे काम?`, `"${r}" — which nutrient does this?`], l => [`${l} यांचे मुख्य काम कोणते?`, `What is the main work of ${l}?`], null, ['अन्नघटक|Nutrient', 'काम व स्रोत|Work and source']);
  VR('ev_bio', 'vfood', [['कर्बोदके|carbohydrates', 'ऊर्जा देणे — भात, गहू, बटाटा|give energy — rice, wheat, potato'], ['प्रथिने|proteins', 'शरीराची वाढ व झीज भरून काढणे — डाळी, दूध, अंडी|growth and repair — pulses, milk, eggs'], ['स्निग्ध पदार्थ|fats', 'सर्वाधिक ऊर्जा, साठवण — तेल, तूप|most energy, stored — oil, ghee'],
    ['जीवनसत्त्वे|vitamins', 'रोगांपासून संरक्षण — फळे, भाज्या|protect from diseases — fruits, vegetables'], ['खनिजे|minerals', 'हाडे, दात, रक्त — दूध, पालेभाज्या|bones, teeth, blood — milk, leafy vegetables'], ['तंतुमय पदार्थ|fibre', 'पचनास मदत, मलावरोध टाळतात — कोंडा, पालेभाज्या|help digestion, prevent constipation — bran, leafy vegetables'], ['पाणी|water', 'शरीराचे तापमान राखणे, टाकाऊ पदार्थ बाहेर टाकणे|keeps body temperature, removes waste']]);
  cat('vorgan', r => [`"${r}" — हे काम कोणता अवयव करतो?`, `"${r}" — which organ does this?`], l => [`${l} चे काम कोणते?`, `What does the ${l} do?`], null, ['अवयव|Organ', 'काम|Work']);
  VR('ev_bio', 'vorgan', [['हृदय|heart', 'रक्त शरीरभर पंप करणे|pumps blood through the body'], ['फुफ्फुसे|lungs', 'श्वसन — ऑक्सिजन घेणे, कार्बन डायऑक्साइड बाहेर|breathing — take in oxygen, give out CO₂'], ['मूत्रपिंड|kidneys', 'रक्त गाळून मूत्र तयार करणे|filter blood and make urine'], ['यकृत|liver', 'पित्तरस तयार करणे|makes bile'],
    ['जठर|stomach', 'अन्न घुसळणे, जठररस|churns food, gastric juice'], ['लहान आतडे|small intestine', 'पचलेल्या अन्नाचे शोषण|absorbs digested food'], ['मोठे आतडे|large intestine', 'पाण्याचे शोषण|absorbs water'], ['मेंदू|brain', 'संपूर्ण शरीराचे नियंत्रण|controls the whole body'], ['त्वचा|skin', 'स्पर्शज्ञान, घाम बाहेर टाकणे|sense of touch, gives out sweat']]);
  cat('vblood', r => [`"${r}" — हे रक्तातील कोणत्या घटकाचे काम?`, `"${r}" — which part of blood does this?`], l => [`${l} चे काम कोणते?`, `What do ${l} do?`], null, ['रक्तघटक|Blood part', 'काम|Work']);
  VR('ev_bio', 'vblood', [['तांबड्या पेशी|red blood cells', 'हिमोग्लोबिनमुळे ऑक्सिजन वाहून नेणे|carry oxygen (haemoglobin)'], ['पांढऱ्या पेशी|white blood cells', 'रोगजंतूंशी लढणे|fight germs'], ['रक्तबिंबिका|platelets', 'रक्त गोठवणे|clot blood'], ['रक्तद्रव (प्लाझ्मा)|plasma', 'अन्नघटक व टाकाऊ पदार्थ वाहून नेणे|carry food and waste']]);
  cat('vanimal', r => [`"${r}" — हा प्राणी कोणत्या वर्गातील?`, `"${r}" — which class?`], l => [`${l} वर्गातील प्राणी कोणता?`, `Which animal is a ${l}?`], l => [`खालीलपैकी कोणता प्राणी ${l} वर्गातील नाही?`, `Which is NOT a ${l}?`], ['वर्ग|Class', 'प्राणी|Animals']);
  VR('ev_bio', 'vanimal', [['सस्तन|mammal', ['वटवाघूळ|bat', 'देवमासा (व्हेल)|whale', 'डॉल्फिन|dolphin', 'कांगारू|kangaroo']], ['पक्षी|bird', ['पेंग्विन|penguin', 'शहामृग|ostrich', 'किवी|kiwi']], ['सरपटणारे|reptile', ['साप|snake', 'कासव|tortoise', 'मगर|crocodile', 'सरडा|lizard']], ['उभयचर|amphibian', ['बेडूक|frog', 'सॅलॅमँडर|salamander']],
    ['मत्स्य|fish', ['डॉगफिश|dogfish', 'फ्लाइंगफिश|flying fish', 'समुद्री घोडा|sea horse', 'शार्क|shark']], ['कीटक|insect', ['फुलपाखरू|butterfly', 'मधमाशी|honeybee', 'डास|mosquito', 'मुंगी|ant']]]);
  cat('vplant', r => [`"${r}" — हे वनस्पतीच्या कोणत्या भागाचे काम?`, `"${r}" — which part of a plant does this?`], l => [`वनस्पतीच्या ${l} चे काम कोणते?`, `What does the ${l} of a plant do?`], null, ['भाग|Part', 'काम|Work']);
  VR('ev_bio', 'vplant', [['मूळ|root', 'जमिनीतून पाणी व क्षार शोषणे|absorbs water and minerals'], ['खोड|stem', 'पाणी व अन्न वाहून नेणे, आधार|carries water and food, support'], ['पान|leaf', 'प्रकाशसंश्लेषणाने अन्न तयार करणे|makes food by photosynthesis'], ['फूल|flower', 'प्रजनन (बीज निर्मिती)|reproduction (seeds)'], ['पर्णरंध्रे|stomata', 'बाष्पोत्सर्जन, वायूंची देवाणघेवाण|transpiration, exchange of gases'], ['हरितद्रव्य|chlorophyll', 'सूर्यप्रकाश शोषणे|absorbs sunlight']]);
  cat('vvacc', r => [`"${r}" — ही लस कोणत्या रोगासाठी?`, `"${r}" — vaccine for which disease?`], l => [`${l} साठी कोणती लस?`, `Which vaccine is for ${l}?`], null, ['रोग|Disease', 'लस|Vaccine']);
  VR('ev_bio', 'vvacc', [['क्षयरोग|tuberculosis', 'बीसीजी (BCG)|BCG'], ['पोलिओ|polio', 'तोंडावाटे पोलिओ लस (OPV)|oral polio vaccine'], ['घटसर्प, डांग्या खोकला, धनुर्वात|diphtheria, whooping cough, tetanus', 'त्रिगुणी लस (DPT)|DPT'], ['गोवर, गालगुंड, रुबेला|measles, mumps, rubella', 'एमएमआर (MMR)|MMR']]);
  TF.push(['ev_bio', 'रक्त व हृदयाबाबत|blood and the heart', ['O रक्तगटाची व्यक्ती सर्वदाता असते|O group is the universal donor', 'AB रक्तगटाची व्यक्ती सर्वग्राही असते|AB group is the universal recipient', 'माणसाच्या हृदयाला चार कप्पे असतात|the human heart has four chambers', 'प्रौढ माणसाच्या शरीरात सुमारे 5 लिटर रक्त असते|an adult has about 5 litres of blood'],
    ['AB रक्तगटाची व्यक्ती सर्वदाता असते|AB is the universal donor', 'माणसाच्या हृदयाला दोन कप्पे असतात|the human heart has two chambers', 'रक्तबिंबिका ऑक्सिजन वाहून नेतात|platelets carry oxygen', 'पांढऱ्या पेशी रक्त गोठवतात|white cells clot blood']]);
  // ── पदार्थ ──
  cat('vacid', r => [`"${r}" — यात कोणते आम्ल असते?`, `"${r}" — which acid does it contain?`], l => [`${l} कशात आढळते?`, `Where is ${l} found?`], null, ['आम्ल|Acid', 'स्रोत|Source']);
  VR('ev_mat', 'vacid', [['सायट्रिक आम्ल|citric acid', 'लिंबू, संत्री|lemon, orange'], ['लॅक्टिक आम्ल|lactic acid', 'दही, ताक|curd, buttermilk'], ['ॲसेटिक आम्ल|acetic acid', 'व्हिनेगर|vinegar'], ['टार्टारिक आम्ल|tartaric acid', 'चिंच|tamarind'], ['ऑक्झॅलिक आम्ल|oxalic acid', 'टोमॅटो|tomato'], ['फॉर्मिक आम्ल|formic acid', 'मुंगीचा डंख|ant sting'], ['हायड्रोक्लोरिक आम्ल|hydrochloric acid', 'जठरातील पाचकरस|stomach juice']]);
  cat('vindic', r => [`"${r}" — हे कोणते दर्शक?`, `"${r}" — which indicator?`], l => [`${l} आम्लारीत कसा बदलतो?`, `How does ${l} change in a base?`], null, ['दर्शक|Indicator', 'बदल|Change']);
  VR('ev_mat', 'vindic', [['तांबडा लिटमस|red litmus', 'आम्लारीत निळा होतो|turns blue in a base'], ['निळा लिटमस|blue litmus', 'आम्लात तांबडा होतो|turns red in an acid'], ['हळद|turmeric', 'आम्लारीत (साबणपाण्यात) लालसर होते|turns reddish in a base (soap water)'], ['फिनॉल्फ्थॅलीन|phenolphthalein', 'आम्लारीत गुलाबी होते|turns pink in a base']]);
  cat('valloy', r => [`"${r}" — यांच्यापासून कोणता मिश्रधातू बनतो?`, `"${r}" — which alloy?`], l => [`${l} कोणत्या धातूंपासून बनतो?`, `What is ${l} made of?`], null, ['मिश्रधातू|Alloy', 'घटक|Made of']);
  VR('ev_mat', 'valloy', [['पितळ|brass', 'तांबे + जस्त|copper + zinc'], ['कांस्य (ब्राँझ)|bronze', 'तांबे + कथील|copper + tin'], ['स्टेनलेस स्टील|stainless steel', 'लोखंड + क्रोमियम + निकेल|iron + chromium + nickel'], ['सोल्डर|solder', 'कथील + शिसे|tin + lead'], ['जर्मन सिल्व्हर|German silver', 'तांबे + जस्त + निकेल|copper + zinc + nickel']]);
  TF.push(['ev_mat', 'हवा व पाण्याबाबत|air and water', ['हवेत सुमारे 78% नायट्रोजन असतो|air has about 78% nitrogen', 'हवेत सुमारे 21% ऑक्सिजन असतो|air has about 21% oxygen', 'शुद्ध पाणी 100 °C ला उकळते|pure water boils at 100 °C', 'पाण्याची घनता 4 °C ला सर्वाधिक असते|water is densest at 4 °C'],
    ['हवेत सर्वाधिक ऑक्सिजन असतो|air is mostly oxygen', 'पाणी 0 °C ला उकळते|water boils at 0 °C', 'पाणी हे मूलद्रव्य आहे|water is an element', 'बर्फ पाण्यात बुडतो|ice sinks in water']]);
  // ── बल, ऊर्जा, प्रकाश ──
  cat('vsci', r => [`"${r}" — हा शोध कोणाचा?`, `"${r}" — who discovered or invented it?`], l => [`${l} यांचा शोध कोणता?`, `What did ${l} discover or invent?`], null, ['शास्त्रज्ञ|Scientist', 'शोध|Discovery']);
  VR('ev_phy', 'vsci', [['आयझॅक न्यूटन|Isaac Newton', 'गुरुत्वाकर्षण, गतीचे नियम|gravitation, laws of motion'], ['थॉमस एडिसन|Thomas Edison', 'विजेचा दिवा|electric bulb'], ['ग्रॅहम बेल|Graham Bell', 'टेलिफोन|telephone'], ['मार्कोनी|Marconi', 'रेडिओ|radio'], ['राइट बंधू|Wright brothers', 'विमान|aeroplane'], ['जेम्स वॅट|James Watt', 'वाफेचे इंजिन|steam engine'],
    ['अलेक्झांडर फ्लेमिंग|Alexander Fleming', 'पेनिसिलीन|penicillin'], ['एडवर्ड जेन्नर|Edward Jenner', 'देवीची लस|smallpox vaccine'], ['लुई पाश्चर|Louis Pasteur', 'पाश्चरीकरण, रेबीजची लस|pasteurisation, rabies vaccine'], ['सी. व्ही. रामन|C. V. Raman', 'रामन परिणाम (नोबेल 1930)|Raman effect (Nobel 1930)'], ['बेंजामिन फ्रँकलिन|Benjamin Franklin', 'तडितरक्षक|lightning conductor']]);
  cat('vlens', r => [`"${r}" — यासाठी काय वापरतात?`, `"${r}" — what is used?`], l => [`${l} चा उपयोग कोणता?`, `What is a ${l} used for?`], l => [`खालीलपैकी कोणता ${l} चा उपयोग नाही?`, `Which is NOT a use of a ${l}?`], ['आरसा / भिंग|Mirror / lens', 'उपयोग|Use']);
  VR('ev_phy', 'vlens', [['अंतर्गोल आरसा|concave mirror', ['वाहनांचे दिवे (हेडलाइट)|vehicle headlights', 'दाढीचा आरसा|shaving mirror', 'दंतवैद्याचा आरसा|dentist\'s mirror']], ['बहिर्गोल आरसा|convex mirror', ['वाहनांचा मागचा आरसा|rear-view mirror of vehicles', 'वळणावरील रस्त्याचा आरसा|mirror at road bends']],
    ['बहिर्वक्र भिंग|convex lens', ['सूक्ष्म अक्षरे वाचण्याचे भिंग|magnifying glass', 'दूरदृष्टिदोषाचा चष्मा|spectacles for long sight', 'सूर्यप्रकाश एकत्र करून कागद जाळणे|burning paper with sunlight']], ['अंतर्वक्र भिंग|concave lens', 'निकटदृष्टिदोषाचा चष्मा|spectacles for short sight'], ['सपाट आरसा|plane mirror', 'परिदर्शक (पेरिस्कोप)|periscope']]);
  TF.push(['ev_phy', 'प्रकाशाबाबत|light', ['प्रकाशाचा वेग सुमारे 3 लाख किमी प्रति सेकंद|light travels about 3 lakh km per second', 'सूर्यप्रकाश पृथ्वीवर सुमारे 8 मिनिटांत पोहोचतो|sunlight reaches the Earth in about 8 minutes', 'पांढऱ्या प्रकाशात सात रंग असतात|white light has seven colours', 'अपारदर्शक वस्तूची सावली पडते|an opaque object casts a shadow'],
    ['ध्वनीचा वेग प्रकाशापेक्षा जास्त|sound is faster than light', 'सूर्यप्रकाश पृथ्वीवर 1 सेकंदात पोहोचतो|sunlight reaches us in 1 second', 'पारदर्शक काचेची गडद सावली पडते|clear glass casts a dark shadow', 'प्रकाश नेहमी वक्र रेषेत जातो|light always travels in a curve']]);
  // ── सूर्यमाला (भूगोल: पृथ्वी) ──
  cat('vplanet', r => [`"${r}" — हा ग्रह कोणता?`, `"${r}" — which planet?`], l => [`${l} ग्रहाचे वैशिष्ट्य कोणते?`, `What is special about ${l}?`], null, ['ग्रह|Planet', 'वैशिष्ट्य|Feature']);
  VR('ev_geo', 'vplanet', [['बुध|Mercury', 'सूर्याच्या सर्वात जवळ, सर्वात लहान|nearest the Sun, smallest'], ['शुक्र|Venus', 'सर्वात तेजस्वी व सर्वात उष्ण; पहाटतारा-सायंतारा|brightest and hottest; morning and evening star'], ['मंगळ|Mars', 'लाल ग्रह|the red planet'], ['गुरू|Jupiter', 'सर्वात मोठा ग्रह|the largest planet'], ['शनी|Saturn', 'ठळक कडी (वलये)|bright rings'], ['युरेनस|Uranus', 'आडवा कललेला फिरणारा ग्रह|rolls on its side'], ['नेपच्यून|Neptune', 'सूर्यापासून सर्वात दूरचा ग्रह|farthest from the Sun']]);
  SEQ.ev_geo = [['सूर्यापासूनच्या अंतरानुसार ग्रहांचा|the planets from the Sun', ['बुध|Mercury', 'शुक्र|Venus', 'पृथ्वी|Earth', 'मंगळ|Mars', 'गुरू|Jupiter', 'शनी|Saturn', 'युरेनस|Uranus', 'नेपच्यून|Neptune']]];
  TF.push(['ev_geo', 'पृथ्वीच्या गतीबाबत|the Earth\'s motions', ['पृथ्वी स्वतःभोवती 24 तासांत फिरते (परिवलन) — दिवस-रात्र|the Earth spins in 24 hours (rotation) — day and night', 'पृथ्वी सूर्याभोवती सुमारे 365¼ दिवसांत फिरते (परिभ्रमण)|it goes round the Sun in about 365¼ days (revolution)', 'आसाचा कल व परिभ्रमण यांमुळे ऋतू होतात|tilted axis and revolution cause seasons', 'पृथ्वी पश्चिमेकडून पूर्वेकडे फिरते|the Earth spins from west to east'],
    ['परिवलनामुळे ऋतू होतात|rotation causes seasons', 'पृथ्वी सूर्याभोवती 24 तासांत फिरते|the Earth goes round the Sun in 24 hours', 'पृथ्वी पूर्वेकडून पश्चिमेकडे फिरते|the Earth spins from east to west', 'चंद्र स्वयंप्रकाशी आहे|the Moon gives its own light']]);
  // ── परिसर अभ्यास: इतिहास, नागरिकशास्त्र, भूगोल, सामान्य ज्ञान — वाढवलेले तक्ते ──
  cat('vsahk', r => [`"${r}" — हा पराक्रम कोणाचा?`, `"${r}" — whose deed was this?`], l => [`${l} कशासाठी ओळखले जातात?`, `What is ${l} known for?`], null, ['सहकारी|Companion', 'पराक्रम|Deed']);
  VR('ev_shiv', 'vsahk', [['बाजीप्रभू देशपांडे|Bajiprabhu Deshpande', 'घोडखिंड (पावनखिंड) लढवली|held the Ghodkhind (Pavankhind) pass'], ['तानाजी मालुसरे|Tanaji Malusare', 'कोंढाणा (सिंहगड) जिंकला|won Kondhana (Sinhagad)'], ['मुरारबाजी देशपांडे|Murarbaji Deshpande', 'पुरंदरच्या लढाईत दिलेरखानाशी लढले|fought Diler Khan at Purandar'],
    ['हिरोजी फर्जंद|Hiroji Farzand', 'आग्र्याहून सुटकेवेळी महाराजांच्या जागी झोपले|lay in Maharaj\'s bed during the Agra escape'], ['जिवा महाला|Jiva Mahala', 'अफजलखान भेटीत सय्यद बंडाला रोखले|stopped Sayyed Banda at the Afzal Khan meeting'], ['प्रतापराव गुजर|Prataprao Gujar', 'बहलोलखानाशी लढताना नेसरी येथे धारातीर्थी|fell at Nesari fighting Bahlol Khan'], ['फिरंगोजी नरसाळा|Firangoji Narsala', 'चाकणचा किल्ला शाहिस्तेखानाविरुद्ध लढवला|held Chakan fort against Shaista Khan']]);
  cat('vtitle', r => [`"${r}" — ही उपाधी कोणाची?`, `"${r}" — whose title?`], l => [`${l} यांना कोणत्या उपाधीने ओळखतात?`, `By which title is ${l} known?`], null, ['व्यक्ती|Person', 'उपाधी|Title']);
  VR('ev_mod', 'vtitle', [['बाळ गंगाधर टिळक|Bal Gangadhar Tilak', 'लोकमान्य|Lokmanya'], ['सुभाषचंद्र बोस|Subhas Chandra Bose', 'नेताजी|Netaji'], ['वल्लभभाई पटेल|Vallabhbhai Patel', 'लोहपुरुष (सरदार)|Iron Man (Sardar)'], ['लाला लजपतराय|Lala Lajpat Rai', 'पंजाब केसरी|Punjab Kesari'], ['दादाभाई नौरोजी|Dadabhai Naoroji', 'भारताचे पितामह (Grand Old Man)|Grand Old Man of India'],
    ['खान अब्दुल गफारखान|Khan Abdul Ghaffar Khan', 'सरहद्द गांधी|Frontier Gandhi'], ['गोपाळ हरी देशमुख|Gopal Hari Deshmukh', 'लोकहितवादी|Lokhitwadi'], ['नाना पाटील|Nana Patil', 'क्रांतिसिंह|Krantisinh'], ['विनायक दामोदर सावरकर|V. D. Savarkar', 'स्वातंत्र्यवीर|Swatantryaveer']]);
  cat('vgandhi', r => [`"${r}" — हा कोणता लढा?`, `"${r}" — which movement?`], l => [`${l} — योग्य माहिती कोणती?`, `${l} — which is correct?`], null, ['लढा|Movement', 'वर्ष व माहिती|Year and detail']);
  VR('ev_mod', 'vgandhi', [['चंपारण्य सत्याग्रह|Champaran Satyagraha', '1917 — नीळ उत्पादक शेतकरी|1917 — indigo farmers'], ['खेडा सत्याग्रह|Kheda Satyagraha', '1918 — शेतसारा माफी|1918 — land revenue relief'], ['असहकार चळवळ|Non-cooperation Movement', '1920 — परदेशी मालावर बहिष्कार|1920 — boycott of foreign goods'], ['सविनय कायदेभंग|Civil Disobedience', '1930 — मिठाचा कायदा मोडला|1930 — broke the salt law'], ['चले जाव|Quit India', '1942 — "करा किंवा मरा"|1942 — "Do or die"']]);
  cat('vdist', r => [`"${r}" — हा कोणता जिल्हा?`, `"${r}" — which district?`], l => [`${l} जिल्हा कशासाठी प्रसिद्ध?`, `What is ${l} district known for?`], null, ['जिल्हा|District', 'ओळख|Known for']);
  VR('ev_mah', 'vdist', [['नाशिक|Nashik', 'द्राक्षे; गोदावरीचा उगम|grapes; source of the Godavari'], ['नागपूर|Nagpur', 'संत्री; राज्याची उपराजधानी|oranges; second capital of the state'], ['रत्नागिरी|Ratnagiri', 'हापूस आंबा|Alphonso mangoes'], ['जळगाव|Jalgaon', 'केळी|bananas'], ['सोलापूर|Solapur', 'चादरी (सोलापुरी चादर)|Solapuri bedsheets'],
    ['कोल्हापूर|Kolhapur', 'कोल्हापुरी चप्पल, गूळ|Kolhapuri sandals, jaggery'], ['सातारा|Satara', 'महाबळेश्वर — स्ट्रॉबेरी|Mahabaleshwar — strawberries'], ['छत्रपती संभाजीनगर|Chhatrapati Sambhajinagar', 'अजिंठा-वेरूळ; पैठणी (पैठण)|Ajanta-Ellora; Paithani (Paithan)']]);
  TF.push(['ev_mah', 'महाराष्ट्राच्या राज्य प्रतीकांबाबत|Maharashtra\'s state symbols', ['राज्यप्राणी शेकरू|state animal: giant squirrel', 'राज्यपक्षी हरियाल|state bird: green pigeon (hariyal)', 'राज्यफूल ताम्हण|state flower: tamhan (Pride of India)', 'राज्यवृक्ष आंबा|state tree: mango', 'राज्य फुलपाखरू ब्लू मॉरमॉन|state butterfly: Blue Mormon'],
    ['राज्यप्राणी वाघ|state animal: tiger', 'राज्यपक्षी मोर|state bird: peacock', 'राज्यफूल कमळ|state flower: lotus', 'राज्यवृक्ष वड|state tree: banyan']]);
  cat('vnat', r => [`"${r}" — हे भारताचे कोणते राष्ट्रीय प्रतीक?`, `"${r}" — which national symbol of India?`], l => [`भारताचे ${l} कोणते?`, `What is India's ${l}?`], null, ['प्रतीक|Symbol', 'काय|What']);
  VR('ev_civ', 'vnat', [['राष्ट्रीय प्राणी|national animal', 'वाघ|tiger'], ['राष्ट्रीय पक्षी|national bird', 'मोर|peacock'], ['राष्ट्रीय फूल|national flower', 'कमळ|lotus'], ['राष्ट्रीय वृक्ष|national tree', 'वड|banyan'], ['राष्ट्रीय फळ|national fruit', 'आंबा|mango'], ['राष्ट्रीय जलचर प्राणी|national aquatic animal', 'गंगेतील डॉल्फिन|Ganges dolphin'],
    ['राष्ट्रगीत|national anthem', 'जन गण मन — रवींद्रनाथ टागोर|Jana Gana Mana — Rabindranath Tagore'], ['राष्ट्रीय गीत|national song', 'वंदे मातरम् — बंकिमचंद्र चटर्जी|Vande Mataram — Bankim Chandra Chatterjee'], ['राष्ट्रीय दिनदर्शिका|national calendar', 'शक संवत|Saka calendar']]);
  cat('vlocal', r => [`"${r}" — हे कोणत्या संस्थेचे प्रमुख?`, `"${r}" — head of which body?`], l => [`${l} चे प्रमुख कोण?`, `Who heads the ${l}?`], null, ['संस्था|Body', 'प्रमुख|Head']);
  VR('ev_civ', 'vlocal', [['ग्रामपंचायत|Gram Panchayat', 'सरपंच; सचिव ग्रामसेवक|Sarpanch; secretary: Gramsevak'], ['पंचायत समिती|Panchayat Samiti', 'सभापती; अधिकारी गटविकास अधिकारी|Sabhapati; officer: BDO'], ['जिल्हा परिषद|Zilla Parishad', 'अध्यक्ष; अधिकारी मुख्य कार्यकारी अधिकारी|President; officer: CEO'], ['नगरपरिषद|Municipal Council', 'नगराध्यक्ष; अधिकारी मुख्याधिकारी|President; officer: Chief Officer'], ['महानगरपालिका|Municipal Corporation', 'महापौर; अधिकारी आयुक्त|Mayor; officer: Commissioner']]);
  cat('vdam', r => [`"${r}" नदीवर कोणते धरण आहे?`, `Which dam is on the ${r}?`], l => [`${l} धरण कोणत्या नदीवर?`, `On which river is the ${l} dam?`], null, ['धरण|Dam', 'नदी|River']);
  VR('ev_ind', 'vdam', [['कोयना (शिवसागर)|Koyna (Shivsagar)', 'कोयना|Koyna'], ['जायकवाडी (नाथसागर)|Jayakwadi (Nathsagar)', 'गोदावरी|Godavari'], ['उजनी|Ujani', 'भीमा|Bhima'], ['भंडारदरा|Bhandardara', 'प्रवरा|Pravara'], ['गोसीखुर्द|Gosikhurd', 'वैनगंगा|Wainganga'], ['खडकवासला|Khadakwasla', 'मुठा|Mutha'], ['राधानगरी|Radhanagari', 'भोगावती|Bhogawati']]);
  cat('vghat', r => [`"${r}" — यांना जोडणारा घाट कोणता?`, `Which ghat links ${r}?`], l => [`${l} कोणती ठिकाणे जोडतो?`, `What does ${l} link?`], null, ['घाट|Ghat', 'जोडणी|Links']);
  VR('ev_ind', 'vghat', [['बोरघाट|Bor Ghat', 'मुंबई – पुणे|Mumbai – Pune'], ['थळघाट (कसारा)|Thal Ghat (Kasara)', 'मुंबई – नाशिक|Mumbai – Nashik'], ['कुंभार्ली घाट|Kumbharli Ghat', 'कराड – चिपळूण|Karad – Chiplun'], ['आंबा घाट|Amba Ghat', 'कोल्हापूर – रत्नागिरी|Kolhapur – Ratnagiri'], ['आंबोली घाट|Amboli Ghat', 'सावंतवाडी – बेळगाव|Sawantwadi – Belagavi']]);
  cat('vday', r => [`"${r}" रोजी कोणता दिन साजरा होतो?`, `Which day is marked on ${r}?`], l => [`${l} कोणत्या दिवशी?`, `When is ${l}?`], null, ['दिन|Day', 'तारीख|Date']);
  VR('ev_gk', 'vday', [['राष्ट्रीय युवा दिन|National Youth Day', '12 जानेवारी|12 January'], ['मराठी भाषा दिन|Marathi Language Day', '27 फेब्रुवारी|27 February'], ['राष्ट्रीय विज्ञान दिन|National Science Day', '28 फेब्रुवारी|28 February'], ['जागतिक जल दिन|World Water Day', '22 मार्च|22 March'], ['जागतिक आरोग्य दिन|World Health Day', '7 एप्रिल|7 April'], ['जागतिक वसुंधरा दिन|Earth Day', '22 एप्रिल|22 April'],
    ['महाराष्ट्र दिन|Maharashtra Day', '1 मे|1 May'], ['जागतिक पर्यावरण दिन|World Environment Day', '5 जून|5 June'], ['शिक्षक दिन|Teachers\' Day', '5 सप्टेंबर|5 September'], ['बालदिन|Children\'s Day', '14 नोव्हेंबर|14 November'], ['संविधान दिन|Constitution Day', '26 नोव्हेंबर|26 November']]);
  cat('vaward', r => [`"${r}" — यासाठी कोणता पुरस्कार?`, `"${r}" — which award?`], l => [`${l} कोणत्या क्षेत्रासाठी दिला जातो?`, `${l} is given for what?`], null, ['पुरस्कार|Award', 'क्षेत्र|Field']);
  VR('ev_gk', 'vaward', [['भारतरत्न|Bharat Ratna', 'देशाचा सर्वोच्च नागरी सन्मान|India\'s highest civilian honour'], ['ज्ञानपीठ|Jnanpith', 'साहित्य|literature'], ['दादासाहेब फाळके पुरस्कार|Dadasaheb Phalke Award', 'चित्रपट|cinema'], ['अर्जुन पुरस्कार|Arjuna Award', 'उत्कृष्ट खेळाडू|outstanding sportspersons'], ['द्रोणाचार्य पुरस्कार|Dronacharya Award', 'क्रीडा प्रशिक्षक|sports coaches'],
    ['मेजर ध्यानचंद खेलरत्न|Major Dhyan Chand Khel Ratna', 'सर्वोच्च क्रीडा सन्मान|highest sports honour'], ['परमवीर चक्र|Param Vir Chakra', 'युद्धकाळातील सर्वोच्च शौर्य|highest gallantry in war'], ['अशोक चक्र|Ashoka Chakra', 'शांतताकाळातील सर्वोच्च शौर्य|highest gallantry in peace']]);
  const EV_LESSONS = [['ev_anc', 'प्राचीन भारत', 'Ancient India'], ['ev_shiv', 'शिवकाल व मराठे', 'Shivaji and the Marathas'], ['ev_mod', 'आधुनिक भारत व स्वातंत्र्यलढा', 'Modern India and the freedom struggle'], ['ev_mah', 'महाराष्ट्र: इतिहास व संस्कृती', 'Maharashtra: history and culture'],
    ['ev_civ', 'नागरिकशास्त्र', 'Civics'], ['ev_geo', 'भूगोल: पृथ्वी व हवामान', 'Geography: the Earth and climate'], ['ev_ind', 'भूगोल: भारत व महाराष्ट्र', 'Geography: India and Maharashtra'], ['ev_mat', 'विज्ञान: पदार्थ व बदल', 'Science: matter and changes'],
    ['ev_phy', 'विज्ञान: बल, ऊर्जा, ध्वनी, प्रकाश', 'Science: force, energy, sound, light'], ['ev_bio', 'विज्ञान: सजीव, शरीर व आरोग्य', 'Science: living things, body and health'], ['ev_gk', 'सामान्य ज्ञान व चालू घडामोडी', 'General knowledge and current affairs'], ['ev_ped', 'परिसर अभ्यासाचे अध्यापन', 'Teaching EVS']];
  const EN_LESSONS = [
    ['en_vocab', 'Spelling and vocabulary', ['e7Spell', 'enSpell', 'e7Opp', 'enOpp', 'e7Context', 'e7Phrase', 'e7Homo', 'enHomophone', 'enSuffix']],
    ['en_pairs', 'Word pairs and numbers', ['enCollective', 'enGender', 'enGroup', 'enAnalogy', 'enSound', 'enPluralPair', 'enOrdinal', 'enFamily']],
    ['en_pos', 'Parts of speech, articles, prepositions', ['e7POS', 'enPos', 'enArticle', 'enPrep', 'e7Adj', 'enAdverb', 'enPronoun', 'e7Modal']],
    ['en_tense', 'Tenses', ['e7Tense', 'enTense', 'enVerbFill']],
    ['en_voice', 'Voice and narration', ['e7Voice', 'e7Speech']],
    ['en_trans', 'Transformation and clauses', ['e7Degree', 'e7SentType', 'e7Clause', 'e7Wh', 'e7Tag']],
    ['en_read', 'Sentence order, errors and reading', ['e7Jumble', 'e7Passage', 'e7Figure', 'e7Punct', 'enAnagram', 'e7Simile']],
  ];
  /* ═════════════ 6. गणित (प्र. 91–120) — owner 2026-12-06 ═════════════
     अभ्यासक्रम: 1ली–5वी घटक, मूलभूत संबोध, तार्किकता, समस्या निराकरण, गणित अध्यापनशास्त्र; पातळी माध्यमिक.
     18 धडे (lessons_P1.md). तीन भाग: (1) नियम-सूत्रांचे तक्ते (REL/TF/SEQ) → build() चे प्रकार,
     (2) TET-विशिष्ट संगणकी प्रकार (ga_*) — प्रत्येक PYQ-साचा, आकडे दर वेळी नवे, उकल व ⚡ युक्ती सोबत,
     (3) 2013–2025 चे मूळ प्रश्न (PG = अधिकृत उत्तरसूची, PGN = सूची नाही, उत्तर गणिताने) सोडवण्याच्या पायऱ्यांसह.
     4थी/7वी चे जुने प्रकारही धड्यांत (schGen/sch7/schFig) — TET मध्ये ते 7वी पातळीवर (g7). */
  const PG = (les, y, n, q, o, k, steps, en) => PYQ.push([les, `TET ${y} · प्र. ${n}`, q, o, k, en || null, steps || []]);
  const PGN = (les, y, n, q, o, k, steps, en) => PYQ.push([les, `TET ${y} · प्र. ${n} (उत्तर गणिताने)`, q, o, k, en || null, steps || []]);
  const GR = (les, c, rows) => rows.forEach(([a, b]) => rel(les, c, a, Array.isArray(b) ? b : [b]));

  // ── नियम व सूत्रांचे तक्ते ──
  cat('gdef', r => [`"${r}" — अशा संख्येला काय म्हणतात?`, `"${r}" — what is such a number called?`], l => [`"${l}" म्हणजे काय?`, `What is a "${l}"?`], null, ['संख्या|Number', 'अर्थ|Meaning']);
  GR('ga_num', 'gdef', [['त्रिकोणी संख्या|Triangular number', 'n(n + 1) ÷ 2: 1, 3, 6, 10, 15, 21, 28 …|n(n + 1) ÷ 2: 1, 3, 6, 10, 15, 21, 28 …'], ['पूर्ण वर्ग संख्या|Perfect square', 'एखाद्या संख्येचा वर्ग: 1, 4, 9, 16, 25 …|the square of a number: 1, 4, 9, 16, 25 …'],
    ['सम संख्या|Even number', '2 ने निःशेष भाग जाणारी, एकक स्थानी 0, 2, 4, 6, 8|divisible by 2, ends in 0, 2, 4, 6, 8'], ['विषम संख्या|Odd number', '2 ने भागल्यास बाकी 1, एकक स्थानी 1, 3, 5, 7, 9|leaves 1 on division by 2, ends in 1, 3, 5, 7, 9'],
    ['पूर्ण संख्या|Whole number', '0, 1, 2, 3 … (शून्यासह)|0, 1, 2, 3 … (with zero)'], ['नैसर्गिक संख्या|Natural number', '1, 2, 3 … (मोजसंख्या)|1, 2, 3 … (counting numbers)'], ['पूर्णांक संख्या|Integer', '… −2, −1, 0, 1, 2 …|… −2, −1, 0, 1, 2 …']]);
  GR('ga_div', 'gdef', [['मूळ संख्या|Prime number', 'फक्त 1 व ती संख्या असे दोनच विभाजक (2, 3, 5, 7, 11 …)|exactly two factors, 1 and itself (2, 3, 5, 7, 11 …)'], ['संयुक्त संख्या|Composite number', 'दोनपेक्षा जास्त विभाजक (4, 6, 8, 9 …)|more than two factors (4, 6, 8, 9 …)'],
    ['सहमूळ संख्या|Co-prime numbers', '1 शिवाय सामाईक विभाजक नसलेली जोडी (8 व 15)|a pair with no common factor but 1 (8 and 15)'], ['जोडमूळ संख्या|Twin primes', '2 च्या फरकाच्या मूळ संख्यांची जोडी (11, 13 · 17, 19)|primes that differ by 2 (11, 13 · 17, 19)'],
    ['सम मूळ संख्या|Even prime', 'फक्त 2|only 2'], ['सर्वांत लहान विषम संयुक्त संख्या|Smallest odd composite', '9|9']]);
  cat('grule', r => [`"${r}" — ही कोणत्या संख्येने विभाज्यतेची कसोटी आहे?`, `"${r}" — this is the divisibility test for:`], l => [`"${l}" याची कसोटी कोणती?`, `What is the test for "${l}"?`], null, ['भाजक|Divisor', 'कसोटी|Test']);
  GR('ga_div', 'grule', [['2 ने विभाज्यता|Divisible by 2', 'एकक स्थानी 0, 2, 4, 6, 8|units digit 0, 2, 4, 6, 8'], ['3 ने विभाज्यता|Divisible by 3', 'अंकांच्या बेरजेला 3 ने भाग जातो|digit sum divisible by 3'], ['4 ने विभाज्यता|Divisible by 4', 'शेवटच्या दोन अंकांच्या संख्येला 4 ने भाग जातो|last two digits divisible by 4'],
    ['5 ने विभाज्यता|Divisible by 5', 'एकक स्थानी 0 किंवा 5|units digit 0 or 5'], ['6 ने विभाज्यता|Divisible by 6', '2 व 3 दोन्हींनी भाग जातो|divisible by both 2 and 3'], ['8 ने विभाज्यता|Divisible by 8', 'शेवटच्या तीन अंकांच्या संख्येला 8 ने भाग जातो|last three digits divisible by 8'],
    ['9 ने विभाज्यता|Divisible by 9', 'अंकांच्या बेरजेला 9 ने भाग जातो|digit sum divisible by 9'], ['10 ने विभाज्यता|Divisible by 10', 'एकक स्थानी 0|units digit 0'], ['11 ने विभाज्यता|Divisible by 11', 'एकाआड अंकांच्या बेरजांचा फरक 0 किंवा 11 ची पट|difference of alternate-digit sums is 0 or a multiple of 11'],
    ['12 ने विभाज्यता|Divisible by 12', '3 व 4 दोन्हींनी भाग जातो|divisible by both 3 and 4'], ['36 ने विभाज्यता|Divisible by 36', '4 व 9 दोन्हींनी भाग जातो|divisible by both 4 and 9']]);
  cat('groman', r => [`${r} साठी रोमन अंक कोणता?`, `Which Roman numeral stands for ${r}?`], l => [`रोमन अंक "${l}" = ?`, `Roman numeral "${l}" = ?`], null, ['रोमन|Roman', 'किंमत|Value']);
  GR('ga_num', 'groman', [['I', '1'], ['V', '5'], ['X', '10'], ['L', '50'], ['C', '100'], ['D', '500'], ['M', '1000'], ['IV', '4'], ['IX', '9'], ['XL', '40'], ['XC', '90'], ['CD', '400'], ['CM', '900'], ['XXV', '25'], ['LXX', '70']]);
  cat('gunit', r => [`"${r}" = ?`, `"${r}" = ?`], l => [`${l} = किती?`, `${l} = ?`], null, ['एकक|Unit', 'किंमत|Equal to']);
  GR('ga_meas', 'gunit', [['1 किलोमीटर|1 kilometre', '1000 मीटर = 10 हेक्टोमीटर|1000 metres = 10 hectometres'], ['1 हेक्टोमीटर|1 hectometre', '100 मीटर|100 metres'], ['1 डेकामीटर|1 decametre', '10 मीटर|10 metres'], ['1 डेसिमीटर|1 decimetre', '0.1 मीटर = 10 सेंटिमीटर|0.1 metre = 10 cm'],
    ['1 किलोग्रॅम|1 kilogram', '1000 ग्रॅम = 10 हेक्टोग्रॅम|1000 grams = 10 hectograms'], ['1 क्विंटल|1 quintal', '100 किलोग्रॅम|100 kilograms'], ['1 टन|1 tonne', '1000 किलोग्रॅम|1000 kilograms'], ['1 लीटर|1 litre', '1000 मिलिलीटर|1000 millilitres'],
    ['1 घनमीटर|1 cubic metre', '1000 लीटर|1000 litres'], ['1 हेक्टर|1 hectare', '10,000 चौ.मी.|10,000 sq.m'], ['1 डझन|1 dozen', '12 नग|12 items'], ['1 ग्रोस|1 gross', '12 डझन = 144 नग|12 dozen = 144 items'], ['1 रीम|1 ream', '500 कागद (20 दस्ते)|500 sheets (20 quires)'],
    ['सव्वा|sawa (and a quarter)', 'पूर्ण संख्या + 1/4 (सव्वा पाच = 5.25)|whole + 1/4 (5¼)'], ['साडे|sade (and a half)', 'पूर्ण संख्या + 1/2 (साडे नऊ = 9.5)|whole + 1/2'], ['पावणे|paawne (less a quarter)', 'पूर्ण संख्या − 1/4 (पावणे आठ = 7.75)|whole − 1/4 (7.75)'], ['दीड|deed', '1.5|1.5'], ['अडीच|adeech', '2.5|2.5']]);
  SEQ.ga_meas = [['लांबीच्या एककांचा (लहान → मोठे)|length units (small → big)', ['मिलिमीटर|millimetre', 'सेंटिमीटर|centimetre', 'डेसिमीटर|decimetre', 'मीटर|metre', 'डेकामीटर|decametre', 'हेक्टोमीटर|hectometre', 'किलोमीटर|kilometre']]];
  cat('gfor', r => [`"${r}" — हे सूत्र कशाचे?`, `"${r}" — this is the formula for:`], l => [`${l} = ?`, `${l} = ?`], null, ['राशी|Quantity', 'सूत्र|Formula']);
  GR('ga_area', 'gfor', [['आयताचे क्षेत्रफळ|Area of a rectangle', 'लांबी × रुंदी|length × breadth'], ['आयताची परिमिती|Perimeter of a rectangle', '2 × (लांबी + रुंदी)|2 × (length + breadth)'], ['चौरसाचे क्षेत्रफळ|Area of a square', 'बाजू × बाजू|side × side'], ['चौरसाची परिमिती|Perimeter of a square', '4 × बाजू|4 × side'],
    ['त्रिकोणाचे क्षेत्रफळ|Area of a triangle', '½ × पाया × उंची|½ × base × height'], ['समलंब चौकोनाचे क्षेत्रफळ|Area of a trapezium', '½ × (समांतर बाजूंची बेरीज) × उंची|½ × (sum of parallel sides) × height'], ['वर्तुळाचा परीघ|Circumference of a circle', '2πr = πd|2πr = πd'], ['वर्तुळाचे क्षेत्रफळ|Area of a circle', 'πr²|πr²'],
    ['चौरसाचा कर्ण|Diagonal of a square', 'बाजू × √2|side × √2'], ['आयताभोवतीचा (बाहेरचा) रस्ता|Path outside a rectangle', '2w(l + b + 2w)|2w(l + b + 2w)'], ['आयतातील (आतला) रस्ता|Path inside a rectangle', '2w(l + b − 2w)|2w(l + b − 2w)']]);
  GR('ga_vol', 'gfor', [['घनाचे घनफळ|Volume of a cube', 'बाजू³|side³'], ['घनाचे एकूण पृष्ठफळ|Total surface of a cube', '6 × बाजू²|6 × side²'], ['इष्टिकाचितीचे घनफळ|Volume of a cuboid', 'l × b × h|l × b × h'], ['इष्टिकाचितीचे एकूण पृष्ठफळ|Total surface of a cuboid', '2(lb + bh + lh)|2(lb + bh + lh)'],
    ['वृत्तचितीचे घनफळ|Volume of a cylinder', 'πr²h|πr²h'], ['ऑयलरचे सूत्र (बहुपृष्ठक)|Euler\'s formula', 'पृष्ठे + शिरोबिंदू − कडा = 2|faces + vertices − edges = 2'], ['n-कोनी चितीचे शिरोबिंदू|Vertices of an n-gonal prism', '2n|2n'], ['n-कोनी चितीची पृष्ठे|Faces of an n-gonal prism', 'n + 2|n + 2']]);
  GR('ga_si', 'gfor', [['सरळव्याज|Simple interest', 'P × R × N ÷ 100|P × R × N ÷ 100'], ['रास (एकूण रक्कम)|Amount', 'मुद्दल + व्याज|principal + interest'], ['मुदत (वर्षे)|Time (years)', 'व्याज × 100 ÷ (P × R)|interest × 100 ÷ (P × R)'], ['व्याजाचा दर|Rate', 'व्याज × 100 ÷ (P × N)|interest × 100 ÷ (P × N)']]);
  GR('ga_profit', 'gfor', [['नफा|Profit', 'विक्री − खरेदी|selling − cost'], ['तोटा|Loss', 'खरेदी − विक्री|cost − selling'], ['शेकडा नफा|Profit per cent', 'नफा × 100 ÷ खरेदी किंमत|profit × 100 ÷ cost'], ['सूट|Discount', 'छापील किंमत − विक्री किंमत|marked price − selling price'], ['समान विक्री किंमतीला x% नफा व x% तोटा|x% gain and x% loss at the same price', 'नेहमी तोटा = x² ÷ 100 %|always a loss of x² ÷ 100 %']]);
  GR('ga_work', 'gfor', [['वेग|Speed', 'अंतर ÷ वेळ|distance ÷ time'], ['किमी/तास → मी/सेकंद|km/h → m/s', '× 5/18|× 5/18'], ['आगगाडी पूल ओलांडते|A train crosses a bridge', 'अंतर = गाडीची लांबी + पुलाची लांबी|distance = train + bridge'], ['काम-वेळ|Work and time', 'मजूर × दिवस = स्थिर (व्यस्त प्रमाण)|workers × days = constant (inverse)']]);
  GR('ga_avg', 'gfor', [['सरासरी|Average', 'बेरीज ÷ संख्या|sum ÷ count'], ['बेरीज व फरक दिला: मोठी संख्या|Sum and difference: the bigger', '(बेरीज + फरक) ÷ 2|(sum + difference) ÷ 2'], ['बेरीज व फरक दिला: लहान संख्या|Sum and difference: the smaller', '(बेरीज − फरक) ÷ 2|(sum − difference) ÷ 2']]);
  GR('ga_num', 'gfor', [['1 ते n ची बेरीज|Sum of 1 to n', 'n(n + 1) ÷ 2|n(n + 1) ÷ 2'], ['पहिल्या n विषम संख्यांची बेरीज|Sum of the first n odd numbers', 'n²|n²'], ['पहिल्या n सम संख्यांची बेरीज|Sum of the first n even numbers', 'n(n + 1)|n(n + 1)'], ['समान फरकाच्या संख्यांची बेरीज|Sum of numbers with a common difference', 'संख्या × (पहिली + शेवटची) ÷ 2|count × (first + last) ÷ 2']]);
  GR('ga_geo', 'gfor', [['n बिंदूंना जोडणारे रेषाखंड|Segments joining n points', 'n(n − 1) ÷ 2|n(n − 1) ÷ 2'], ['घड्याळातील काट्यांचा कोन|Angle between clock hands', '30 × तास − 5.5 × मिनिटे (वजा चिन्ह सोडा)|30 × H − 5.5 × M (ignore the minus sign)'], ['n बाजूंच्या बहुभुजाकृतीच्या कोनांची बेरीज|Sum of angles of an n-sided polygon', '(n − 2) × 180°|(n − 2) × 180°'], ['पायथागोरसचे प्रमेय|Pythagoras theorem', 'कर्ण² = पाया² + उंची²|hypotenuse² = base² + height²']]);
  cat('gshape', r => [`"${r}" — हे कोणत्या चौकोनाचे ओळखचिन्ह आहे?`, `"${r}" — this identifies which quadrilateral?`], l => [`${l} ओळखण्याची खूण कोणती?`, `What identifies a ${l}?`], null, ['चौकोन|Quadrilateral', 'ओळख|How to tell']);
  GR('ga_geo', 'gshape', [['चौरस|square', 'सर्व बाजू समान व सर्व कोन काटकोन|all sides equal and all angles right'], ['आयत|rectangle', 'सर्व कोन काटकोन, पण लगतच्या बाजू असमान|all angles right, but adjacent sides unequal'], ['समभुज चौकोन|rhombus', 'सर्व बाजू समान, पण कोन काटकोन नाहीत|all sides equal, but angles not right'],
    ['समांतरभुज चौकोन|parallelogram', 'संमुख बाजू समांतर; कोन काटकोन नाहीत व लगतच्या बाजू असमान|opposite sides parallel; angles not right and adjacent sides unequal'], ['समलंब चौकोन|trapezium', 'फक्त एकच संमुख बाजूंची जोडी समांतर|only one pair of opposite sides parallel'], ['पतंगाकृती|kite', 'लगतच्या बाजूंच्या दोन जोड्या समान|two pairs of equal adjacent sides']]);
  cat('gangle', r => [`"${r}" — हा कोणता कोन/संबंध?`, `"${r}" — which angle or relation is this?`], l => [`"${l}" म्हणजे?`, `What is "${l}"?`], null, ['कोन|Angle', 'अर्थ|Meaning']);
  GR('ga_geo', 'gangle', [['लघुकोन|Acute angle', '0° पेक्षा मोठा व 90° पेक्षा लहान|between 0° and 90°'], ['काटकोन|Right angle', 'बरोबर 90°|exactly 90°'], ['विशालकोन|Obtuse angle', '90° पेक्षा मोठा व 180° पेक्षा लहान|between 90° and 180°'], ['सरळकोन|Straight angle', 'बरोबर 180°|exactly 180°'], ['प्रविशालकोन|Reflex angle', '180° पेक्षा मोठा व 360° पेक्षा लहान|between 180° and 360°'],
    ['कोटिकोन|Complementary angles', 'बेरीज 90°|sum 90°'], ['पूरककोन|Supplementary angles', 'बेरीज 180°|sum 180°'], ['संगतकोन (समांतर रेषा)|Corresponding angles', 'छेदिकेच्या एकाच बाजूस, समान; 4 जोड्या|same side of the transversal, equal; 4 pairs'], ['व्युत्क्रमकोन|Alternate angles', 'छेदिकेच्या विरुद्ध बाजूस, समान; 2 जोड्या|opposite sides of the transversal, equal; 2 pairs'],
    ['केंद्रीय कोन व लघुकंस|Central angle and minor arc', 'लघुकंसाचे माप = केंद्रीय कोन; विशालकंस = 360° − तो|minor arc = central angle; major arc = 360° − it'], ['अर्धवर्तुळातील कोन|Angle in a semicircle', '90°|90°'], ['स्पर्शिका व त्रिज्या|Tangent and radius', 'स्पर्शबिंदूशी परस्परांना लंब|perpendicular at the point of contact']]);
  cat('gsolid', r => [`"${r}" — कोणत्या आकृतीचे?`, `"${r}" — which solid?`], l => [`${l}: पृष्ठे, कडा, शिरोबिंदू किती?`, `${l}: how many faces, edges, vertices?`], null, ['आकृती|Solid', 'पृष्ठे-कडा-शिरोबिंदू|Faces-edges-vertices']);
  GR('ga_vol', 'gsolid', [['घन|Cube', '6 – 12 – 8'], ['त्रिकोणी चिती|Triangular prism', '5 – 9 – 6'], ['पंचकोनी चिती|Pentagonal prism', '7 – 15 – 10'], ['षट्कोनी चिती|Hexagonal prism', '8 – 18 – 12'], ['चौरसाधारित सूची (पिरॅमिड)|Square pyramid', '5 – 8 – 5'], ['त्रिकोणाधारित सूची|Triangular pyramid', '4 – 6 – 4'], ['पंचकोनी सूची|Pentagonal pyramid', '6 – 10 – 6']]);
  // गणित अध्यापनशास्त्र (धडा 17)
  GR('ga_ped', 'mathm', [['उद्गामी पद्धत|Inductive method', 'उदाहरणे → नियम (मूर्ताकडून अमूर्ताकडे, ज्ञाताकडून अज्ञाताकडे)|examples → rule (concrete to abstract, known to unknown)'], ['अवगामी पद्धत|Deductive method', 'नियम/सूत्र आधी → उदाहरणे (जलद, पण घोकंपट्टीचा धोका)|rule first → examples (quick, risk of rote)'],
    ['विश्लेषण पद्धत|Analytic method', 'अज्ञाताकडून ज्ञाताकडे: "काय काढायचे?" पासून मागे जाणे (शोधाची पद्धत)|unknown to known: work back from what is asked (method of discovery)'], ['संश्लेषण पद्धत|Synthetic method', 'ज्ञाताकडून अज्ञाताकडे: दिलेल्या माहितीपासून पुढे (मांडणीची पद्धत)|known to unknown: build forward from the data (method of presentation)'],
    ['प्रकल्प पद्धत|Project method', 'प्रत्यक्ष जीवनातील कार्य (उदा. शाळेची बाग मोजणे) — किलपॅट्रिक|a real-life task (e.g. measuring the school garden) — Kilpatrick'], ['प्रयोग (प्रयोगशाळा) पद्धत|Laboratory method', 'साहित्य हाताळून नियम पडताळणे (कागद कापून त्रिकोणाचे कोन 180°)|verify a rule with material (cut paper to show angles = 180°)'],
    ['खेळ पद्धत|Play-way method', 'खेळ, कोडी, गाणी यांतून संख्याज्ञान (फ्रोबेल)|number sense through games, puzzles, songs (Froebel)'], ['समस्या निराकरण पद्धत|Problem-solving method', 'समस्या ओळखणे → माहिती → मार्ग → उत्तर पडताळणे|identify → data → plan → check'], ['कृती पद्धत|Activity method', '"करून शिकणे" — मणी, काड्या, नाणी हाताळून|learning by doing with beads, sticks, coins']]);
  cat('gaid', r => [`"${r}" — हे शिकवण्यासाठी कोणते साधन योग्य?`, `"${r}" — which aid suits this?`], l => [`${l} चा उपयोग कशासाठी?`, `What is the ${l} used for?`], null, ['साधन|Aid', 'उपयोग|Use']);
  GR('ga_ped', 'gaid', [['अबॅकस (मणीचौकट)|Abacus', 'स्थानिक किंमत, बेरीज-वजाबाकी (हातचा)|place value, carrying and borrowing'], ['जिओबोर्ड (खिळेफळी)|Geoboard', 'आकार, परिमिती व क्षेत्रफळ|shapes, perimeter and area'], ['टॅनग्रॅम|Tangram', 'सात तुकड्यांतून आकार व क्षेत्रफळाचे संवर्धन|shapes from seven pieces, conservation of area'],
    ['अपूर्णांक पट्ट्या/चकत्या|Fraction strips/discs', 'अपूर्णांकांची तुलना व सममूल्य अपूर्णांक|comparing and equivalent fractions'], ['काड्यांचे गठ्ठे (10 चा गठ्ठा)|Bundles of sticks', 'दशक-एकक, स्थानिक किंमत|tens and ones, place value'], ['संख्यारेषा|Number line', 'बेरीज-वजाबाकी, ऋण संख्या, क्रम|addition, subtraction, negative numbers, order'],
    ['डीन्स ठोकळे|Dienes blocks', 'एकक-दशक-शतक-हजार ठोकळ्यांनी स्थानिक किंमत|place value with unit, ten, hundred, thousand blocks'], ['घड्याळाची प्रतिकृती|Model clock', 'वेळ वाचणे|reading time'], ['आलेख कागद|Graph paper', 'स्तंभालेख, क्षेत्रफळ मोजणे|bar graphs, counting area']]);
  cat('gobj', r => [`"${r}" — हे कोणते उद्दिष्ट/क्षमता दर्शवते?`, `"${r}" — which objective does this show?`], l => [`"${l}" चे उदाहरण कोणते?`, `Which is an example of "${l}"?`], null, ['उद्दिष्ट|Objective', 'वर्तनबदल|Behaviour']);
  GR('ga_ped', 'gobj', [['ज्ञान|Knowledge', ['सूत्र आठवून सांगतो|recalls a formula', 'त्रिकोणाची व्याख्या सांगतो|states the definition of a triangle']], ['आकलन|Understanding', ['दोन आकृत्यांमधील फरक स्पष्ट करतो|explains the difference between two figures', 'उदाहरणाचे स्वतःच्या शब्दांत स्पष्टीकरण देतो|explains a sum in own words']],
    ['उपयोजन|Application', ['दुकानातील बिलाचा हिशेब करतो|works out a shop bill', 'आलेखातील माहितीचा अर्थ लावतो|interprets data in a graph']], ['कौशल्य|Skill', ['दिलेल्या मापानुसार आकृती काढतो|draws a figure to given measures', 'कंपासने अचूक वर्तुळ काढतो|draws an accurate circle with compasses']]]);
  SEQ.ga_ped = [['गणित अध्ययनाच्या पायऱ्यांचा (ब्रूनर)|stages of learning maths (Bruner)', ['मूर्त — वस्तू हाताळणे|concrete — handling objects', 'अर्धमूर्त — चित्रे, आकृत्या|semi-concrete — pictures', 'अमूर्त — अंक, चिन्हे|abstract — numbers, symbols']],
    ['समस्या सोडवण्याच्या पायऱ्यांचा (पोल्या)|steps of problem solving (Polya)', ['समस्या समजून घेणे|understand the problem', 'योजना ठरवणे|make a plan', 'योजना अमलात आणणे|carry out the plan', 'उत्तर पडताळणे|look back and check']]];
  TF.push(['ga_ped', 'प्राथमिक गणित अध्यापनाबाबत|about teaching maths at the primary level',
    ['मूर्त वस्तूंपासून सुरुवात करून अमूर्त चिन्हांकडे जावे|go from concrete objects to abstract symbols', 'मुलांच्या चुका त्यांच्या विचारपद्धतीची माहिती देतात|children\'s mistakes show how they think', 'गणित दैनंदिन व्यवहाराशी जोडावे|link maths with daily life', 'आकृतिबंध (pattern) ओळखणे हा गणिताचा स्वतंत्र घटक आहे|recognising patterns is a separate strand of maths', 'एका उदाहरणाचे अनेक मार्ग स्वीकारावेत|accept many ways of solving one sum'],
    ['सूत्रे आधी पाठ करून घ्यावीत, समज नंतर|make children memorise formulas first, understanding later', 'चुकलेल्या मुलाला वर्गासमोर रागवावे|scold a child in front of the class for a mistake', 'गणितात एकच योग्य मार्ग असतो|maths has only one correct method', 'अबॅकसचा उपयोग फक्त भूमितीसाठी होतो|the abacus is used only for geometry', 'उद्गामी पद्धतीत आधी नियम दिला जातो|the inductive method gives the rule first']]);
  SPLIT.push(['ga_ped', ['उद्गामी पद्धत|Inductive method', 'अवगामी पद्धत|Deductive method'], ['उदाहरणांवरून नियम शोधतात|find the rule from examples', 'ज्ञाताकडून अज्ञाताकडे|from known to unknown', 'वेळ जास्त लागतो पण समज पक्की|slower but understanding is firm', 'प्राथमिक स्तराला योग्य|suits the primary level'], ['नियम आधी, उदाहरणे नंतर|rule first, examples later', 'सूत्राचा उपयोग शिकवतात|teach the use of a formula', 'जलद, सरावासाठी योग्य|quick, suits practice', 'घोकंपट्टीचा धोका|risk of rote learning']]);
  // गणितातील खरे-खोटे (धड्यानुसार)
  TF.push(['ga_div', 'संख्यांबाबत|about numbers', ['2 ही एकमेव सम मूळ संख्या आहे|2 is the only even prime', 'दोन क्रमवार संख्या नेहमी सहमूळ असतात|two consecutive numbers are always co-prime', 'सहमूळ संख्या स्वतः मूळ असाव्याच असे नाही (8, 15)|co-prime numbers need not be prime (8, 15)', 'सामाईक विभाजकांची संख्या = मसाविच्या विभाजकांची संख्या|the number of common factors = the number of factors of the HCF'],
    ['1 ही मूळ संख्या आहे|1 is a prime number', 'सर्व विषम संख्या मूळ असतात|all odd numbers are prime', 'दोन मूळ संख्यांची बेरीज नेहमी मूळ असते|the sum of two primes is always prime', '9 ही मूळ संख्या आहे|9 is a prime number']]);
  TF.push(['ga_geo', 'चौकोन व कोनांबाबत|about quadrilaterals and angles', ['प्रत्येक चौरस हा आयत आहे|every square is a rectangle', 'आयताचे कर्ण समान असतात|the diagonals of a rectangle are equal', 'समभुज चौकोनाचे कर्ण परस्परांना काटकोनात दुभागतात|the diagonals of a rhombus bisect at right angles', 'त्रिकोणाच्या दोन बाजूंची बेरीज तिसऱ्या बाजूपेक्षा मोठी असते|any two sides of a triangle add up to more than the third'],
    ['प्रत्येक आयत हा चौरस आहे|every rectangle is a square', 'समांतरभुज चौकोनाचे कर्ण समान असतात|the diagonals of a parallelogram are equal', 'दोन लघुकोनांची बेरीज नेहमी लघुकोन असते|two acute angles always add to an acute angle', 'समांतर रेषांना छेदिका छेदल्यास संगतकोनांच्या 2 जोड्या होतात|a transversal on parallel lines makes 2 pairs of corresponding angles']]);
  TF.push(['ga_frac', 'अपूर्णांक व दशांशांबाबत|about fractions and decimals', ['अंश सारखा असल्यास लहान छेदाचा अपूर्णांक मोठा|with the same numerator, the smaller denominator is bigger', '0.5 = 1/2 = 50%|0.5 = 1/2 = 50%', 'दोन अपूर्णांकांच्या दरम्यान अनंत अपूर्णांक असतात|there are endless fractions between any two'],
    ['छेद मोठा तितका अपूर्णांक मोठा|the bigger the denominator, the bigger the fraction', '0.25 > 0.3 कारण 25 > 3|0.25 > 0.3 because 25 > 3', 'अपूर्णांकांची बेरीज करताना छेदांचीही बेरीज करतात|add the denominators too when adding fractions']]);
  TF.push(['ga_meas', 'मापन व वेळेबाबत|about measures and time', ['2.15 तास = 2 तास 9 मिनिटे|2.15 hours = 2 h 9 min', 'लीप वर्षात फेब्रुवारीत 29 दिवस|February has 29 days in a leap year', 'सव्वा पाच किमी = 5250 मी|5¼ km = 5250 m', '1 हेक्टोमीटर = 100 मीटर|1 hectometre = 100 metres'],
    ['2.15 तास = 2 तास 15 मिनिटे|2.15 hours = 2 h 15 min', 'पावणे आठ = 8 वाजून 15 मिनिटे|paawne aath = 8:15', '1 डेकामीटर = 100 मीटर|1 decametre = 100 metres', 'साधारण वर्षात 53 आठवडे असतात|an ordinary year has 53 weeks']]);

  // ── TET चे संगणकी प्रकार ──
  const nf = n => Number(n).toLocaleString('en-IN');
  const G = (R, mr, en, a, wrong, steps) => q4(R, LNG(mr, en), String(a), wrong.map(String), steps.map(L2));
  const gcd2 = (a, b) => b ? gcd2(b, a % b) : a, lcm2 = (a, b) => a / gcd2(a, b) * b;
  const ndiv = n => { let c = 0; for (let i = 1; i <= n; i++) if (n % i === 0) c++; return c; };
  const isP = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const Tn = k => k * (k + 1) / 2;
  const MRN = ['', 'एक', 'दोन', 'तीन', 'चार', 'पाच', 'सहा', 'सात', 'आठ', 'नऊ', 'दहा', 'अकरा', 'बारा'];
  const ENN = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  const hWord = (q, dur) => {   // q = quarter-hours; dur: "पावणेसात तास" style, else clock time
    const h = Math.floor(q / 4), r = q % 4, H = dur ? h : ((h + 11) % 12) + 1, H1 = dur ? h + 1 : (h % 12) + 1;
    if (r === 0) return [dur ? `${MRN[H]} तास` : `${MRN[H]} वाजता`, dur ? `${ENN[H]} hrs.` : `${ENN[H]} o'clock`];
    if (r === 2 && H === 1) return [dur ? 'दीड तास' : 'दीड वाजता', dur ? 'one and a half hrs.' : 'half past one'];
    if (r === 2 && H === 2) return [dur ? 'अडीच तास' : 'अडीच वाजता', dur ? 'two and a half hrs.' : 'half past two'];
    if (r === 1) return [`सव्वा${MRN[H]}${dur ? ' तास' : ''}`, dur ? `quarter past ${ENN[H]} hrs.` : `quarter past ${ENN[H]}`];
    if (r === 2) return [`साडे${MRN[H]}${dur ? ' तास' : ''}`, dur ? `${ENN[H]} and a half hrs.` : `half past ${ENN[H]}`];
    return [`पावणे${MRN[H1]}${dur ? ' तास' : ''}`, dur ? `quarter to ${ENN[H1]} hrs.` : `quarter to ${ENN[H1]}`];
  };
  const DAYS = [['रविवार', 'Sunday'], ['सोमवार', 'Monday'], ['मंगळवार', 'Tuesday'], ['बुधवार', 'Wednesday'], ['गुरुवार', 'Thursday'], ['शुक्रवार', 'Friday'], ['शनिवार', 'Saturday']];
  const dW = i => LNG(...DAYS[((i % 7) + 7) % 7]);
  const GA = {};
  GA.ga_tri = ['त्रिकोणी संख्या|Triangular numbers', R => {
    const k0 = R.ri(1, 6), s = Tn(k0);
    if (R.r() < 0.5) { const n = R.ri(4, 7), t = Tn(k0 + n - 1);
      return G(R, `${s} ही पहिली त्रिकोणी संख्या मानली तर क्रमागत ${n} व्या क्रमांकावर येणाऱ्या त्रिकोणी संख्येचा वर्ग किती?`, `If ${s} is taken as the first triangular number, what is the square of the ${n}th consecutive triangular number?`, t * t, [Tn(k0 + n) ** 2, Tn(k0 + n - 2) ** 2, t * 2, (t + 1) ** 2],
        [`त्रिकोणी संख्या: 1, 3, 6, 10, 15, 21, 28, 36 … (फरक 2, 3, 4, …)|triangular numbers: 1, 3, 6, 10, 15, 21, 28, 36 … (gaps 2, 3, 4 …)`, `${s} पासून ${n} वी = ${t}|${n}th from ${s} = ${t}`, `${t}² = ${t * t}`]); }
    const n = R.ri(5, 9), b = k0 + n;
    return G(R, `${s} या त्रिकोणी संख्येनंतर क्रमाने येणाऱ्या ${n} व्या त्रिकोणी संख्येचा पाया किती?`, `What is the base of the ${n}th triangular number after ${s}?`, b, [b - 1, b + 1, n, Tn(b) % 100 || b + 2],
      [`${s} = ${k0} × ${k0 + 1} ÷ 2 → ${k0} वी त्रिकोणी (पाया ${k0})|${s} is the ${k0}th (base ${k0})`, `⚡ पाया = क्रमांक → ${k0} + ${n} = ${b}|⚡ base = position → ${b}`]); }];
  GA.ga_sum = ['बेरीज: 1 ते n, सम-विषम|Sums: 1 to n, even and odd', R => {
    const v = R.ri(0, 2);
    if (v === 0) { const n = R.pick([20, 25, 30, 40, 50, 60, 75, 80, 100]), a = Tn(n);
      return G(R, `1 ते ${n} पर्यंतच्या संख्यांची बेरीज किती?`, `What is the sum of the numbers from 1 to ${n}?`, a, [a - 10, a + n, n * n, a - n], [`⚡ n(n + 1) ÷ 2 = ${n} × ${n + 1} ÷ 2 = ${a}`]); }
    if (v === 1) { const ev = R.r() < 0.5, a = ev ? 2430 : 2475;
      return G(R, `दोन अंकी ${ev ? 'सम' : 'विषम'} संख्यांची बेरीज किती?`, `What is the sum of all two-digit ${ev ? 'even' : 'odd'} numbers?`, a, [ev ? 2475 : 2430, 2500, 4905, a + 45], [`${ev ? '10, 12 … 98' : '11, 13 … 99'} → 45 संख्या|45 numbers`, `⚡ संख्या × (पहिली + शेवटची) ÷ 2 = 45 × ${ev ? 108 : 110} ÷ 2 = ${a}|⚡ count × (first + last) ÷ 2`]); }
    const a = 2 * R.ri(5, 20) + 1, b = a + 2 * R.ri(15, 40) + 1, c = (b - a + 1) / 2;
    return G(R, `${a} ते ${b} या संख्यांमधील सम संख्या आणि विषम संख्या यांच्या बेरजेतील फरक किती?`, `What is the difference between the sum of even and the sum of odd numbers from ${a} to ${b}?`, c, [c + 1, c - 1, 2 * c, c + 2],
      [`विषम ${a} पासून, सम ${b} पर्यंत → दोन्ही ${c} संख्या|${c} of each`, `⚡ जोड्या (${a + 1} − ${a}), (${a + 3} − ${a + 2}) … प्रत्येकी 1 → ${c}|⚡ each pair differs by 1 → ${c}`]); }];
  GA.ga_digits = ['दिलेल्या अंकांपासून संख्या (पुनरावृत्ती, मोजणी)|Numbers from given digits', R => {
    const ds = R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).concat([0]);
    if (R.r() < 0.5) { const s = [...ds].sort((x, y) => y - x), big = +[s[0], ...s].join(''), nz = s.filter(d => d).sort((x, y) => x - y), small = +[nz[0], 0, 0, ...nz.slice(1)].join(''), a = big - small;
      const noRep = +s.join('') - +[nz[0], 0, ...nz.slice(1)].join('');
      return G(R, `${ds.join(', ')} हे सर्व अंक वापरून तयार होणाऱ्या मोठ्यात मोठ्या पाच अंकी व लहानात लहान पाच अंकी संख्येतील फरक किती?`, `What is the difference between the greatest and the smallest five-digit numbers formed by using all the digits ${ds.join(', ')}?`, a, [a - 300, a + 1000, noRep, a - 2000],
        [`चार अंकांतून पाच अंकी → एक अंक दोनदा|one digit repeats`, `मोठी: मोठा अंक दोनदा → ${big} · लहान: 0 दोनदा → ${small}|greatest ${big} · smallest ${small}`, `${big} − ${small} = ${a}`]); }
    let ev = 0; const perm = (arr, cur) => { if (!arr.length) { if (cur[0] !== 0 && cur[3] % 2 === 0) ev++; return; } arr.forEach((d, i) => perm(arr.filter((_, j) => j !== i), [...cur, d])); }; perm(ds, []);
    return G(R, `${ds.join(', ')} यातील प्रत्येक अंक एकेकदाच वापरून चार अंकी जास्तीत जास्त किती सम संख्या तयार होतील?`, `Using each of ${ds.join(', ')} once, how many four-digit even numbers can be made?`, ev, [24, 18, ev + 2, 12, ev - 2].filter(x => x > 0),
      [`शेवटी 0: 3 × 2 × 1 = 6|ending in 0: 6`, `शेवटी दुसरा सम अंक: पहिली जागा 0 नाही → 2 × 2 × 1 = 4 प्रत्येकी|ending in another even digit: 4 each`, `एकूण ${ev}|total ${ev}`]); }];
  GA.ga_place = ['दशांशात एकाच अंकाच्या स्थानिक किंमतींचे गुणोत्तर|Ratio of place values in a decimal', R => {
    const d = R.ri(2, 9), sup = ['⁰', '¹', '²', '³', '⁴', '⁵'], oth = () => { let x; do { x = R.ri(0, 9); } while (x === d); return x; };
    const lp = R.ri(0, 1), rp = R.ri(1, 3), gap = lp + rp; if (gap < 2) return null;
    const ip = lp ? `${d}${oth()}` : `${R.ri(1, 9) === d ? oth() || 1 : oth() || 1}${d}`, fp = [1, 2, 3].map(i => i === rp ? d : oth()).join(''), s2 = `${ip}.${fp}`;
    if (ip.split('').filter(c => c === String(d)).length !== 1) return null;
    const a = `10⁻${sup[gap]}`;
    return G(R, `${s2} या संख्येतील उजवीकडील '${d}' ची स्थानिक किंमत डावीकडील '${d}' च्या स्थानिक किंमतीच्या किती पट आहे?`, `In ${s2}, the place value of the right '${d}' is how many times that of the left '${d}'?`, a, [`10${sup[gap]}`, `10⁻${sup[gap - 1]}`, `10${sup[gap - 1]}`, `10⁻${sup[gap + 1]}`],
      [`डावा ${d} = ${d} × ${10 ** lp} · उजवा ${d} = ${d} × ${(10 ** -rp).toFixed(rp)}|left ${d} × ${10 ** lp} · right ${d} × ${(10 ** -rp).toFixed(rp)}`, `⚡ घात = −(${lp} + ${rp}) = −${gap} (उजवा लहान → ऋण घात)|⚡ power = −${gap} (right one is smaller)`]); }];
  GA.ga_roman = ['रोमन अंकांची क्रिया|Operations on Roman numerals', R => {
    const V = [['I', 1], ['V', 5], ['X', 10], ['XX', 20], ['XXV', 25], ['XL', 40], ['L', 50], ['LXX', 70], ['XC', 90], ['C', 100], ['CD', 400], ['D', 500], ['M', 1000]], T = { 5: 'V', 10: 'X', 50: 'L', 100: 'C', 500: 'D', 1000: 'M' };
    const ops = [['+', 'अधिक', 'plus', (a, b) => a + b], ['−', 'वजा', 'minus', (a, b) => a - b], ['×', 'गुणिले', 'times', (a, b) => a * b], ['÷', 'भागिले', 'divided by', (a, b) => a / b]];
    for (let t = 0; t < 60; t++) { const [x, xv] = R.pick(V), [y, yv] = R.pick(V), [z, zv] = R.pick(V), o1 = R.pick(ops), o2 = R.pick(ops), v1 = o1[3](xv, yv); if (v1 <= 0 || v1 !== Math.round(v1)) continue; const v = o2[3](v1, zv); if (!T[v]) continue;
      const a = T[v]; return G(R, `(${x} ${o1[1]} ${y}) ${o2[1]} ${z} = ? (रोमन अंक)`, `(${x} ${o1[2]} ${y}) ${o2[2]} ${z} = ? (Roman numerals)`, a, Object.values(T).filter(w => w !== a),
        [`${x} = ${xv}, ${y} = ${yv}, ${z} = ${zv}`, `(${xv} ${o1[0]} ${yv}) ${o2[0]} ${zv} = ${v} = ${a}`, '⚡ I 1 · V 5 · X 10 · L 50 · C 100 · D 500 · M 1000; लहान आधी आला तर वजा (IX = 9, CD = 400)|⚡ a smaller one before means subtract']); }
    return null; }];
  GA.ga_unit = ['घाताचा एकक अंक|Units digit of a power', R => {
    const b = R.pick([2, 3, 7, 8, 12, 13, 17, 92, 23, 37, 48]), n = R.ri(21, 99), u = b % 10, cyc = []; let x = u; do { cyc.push(x); x = x * u % 10; } while (x !== u && cyc.length < 5);
    const a = cyc[(n - 1) % cyc.length];
    return G(R, `${b} ही संख्या ${n} वेळा घेऊन गुणाकार केल्यास गुणाकाराच्या एकक स्थानी कोणता अंक असेल?`, `If ${b} is multiplied by itself ${n} times, what is the units digit of the product?`, a, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(d => d !== a && cyc.includes(d)).concat([5, 0, 1].filter(d => d !== a)),
      [`एकक अंकाचे चक्र: ${cyc.join(', ')} (दर ${cyc.length})|units cycle ${cyc.join(', ')}`, `${n} ÷ ${cyc.length} = बाकी ${n % cyc.length || cyc.length} → ${a}|remainder → ${a}`]); }];
  GA.ga_contrib = ['वर्गणी: जितकी मुले तितके रुपये|Each gives as many rupees as members', R => {
    const n = R.ri(21, 45), t = R.ri(100, 400), tot = n * n + t;
    return G(R, `वर्गातील मुलांच्या संख्येइतकी रक्कम प्रत्येकाने गोळा केली. त्यात वर्गशिक्षकांनी ₹ ${t} भर घालून ${tot} रुपयांची रक्कम मदतनिधीला दिली, तर वर्गातील एकूण मुले किती?`, `Each pupil gave as many rupees as there are pupils. The teacher added ₹ ${t} and ₹ ${tot} was given. How many pupils are there?`, n, [n + 2, n - 2, n + 4, n - 4],
      [`मुलांचे पैसे = ${tot} − ${t} = ${n * n}|pupils gave ${n * n}`, `n × n = ${n * n} → n = ${n}`, '⚡ एकक अंकावरून वर्गमूळ ओळखा|⚡ guess the root from the units digit']); }];
  GA.ga_cfac = ['सामाईक विभाजक / समान वाटपाचे प्रकार|Common factors, ways to share', R => {
    if (R.r() < 0.5) { const g = R.pick([12, 18, 24, 30, 36, 48, 60]), m = R.shuffle([2, 3, 4, 5, 7]).filter(k => true), p = m[0], q = m.find(k => gcd2(k, p) === 1 && k !== p), a = g * p, b = g * q, c = ndiv(g);
      return G(R, `${a} आणि ${b} यांचे सामाईक विभाजक किती आहेत?`, `How many common factors do ${a} and ${b} have?`, c, [g, c + 2, c - 2, ndiv(a)], [`⚡ सामाईक विभाजक = मसाविचे विभाजक|⚡ common factors = factors of the HCF`, `मसावि = ${g} → विभाजक ${c}|HCF ${g} → ${c} factors`]); }
    const N = R.pick([24, 36, 48, 56, 60, 72, 84, 90, 96, 100]), c = ndiv(N);
    return G(R, `${N} वस्तू समान वाटायच्या असतील, तर किती प्रकारे वाटता येतील?`, `In how many ways can ${N} objects be shared equally?`, c, [c - 2, c + 2, c - 1, c + 1], [`प्रकार = ${N} चे विभाजक|ways = factors of ${N}`, `⚡ अवयव पाडा: घातांना 1 मिळवून गुणाकार → ${c}|⚡ prime powers + 1, multiplied → ${c}`]); }];
  GA.ga_coprime = ['सहमूळ जोडी ओळखा|Co-prime pairs', R => {
    const mk = co => { for (let t = 0; t < 50; t++) { const a = R.ri(90, 400), b = R.ri(90, 400); if (a === b) continue; const g = gcd2(a, b); if (co ? g === 1 : (g > 2 && g < 20 && a % 2 && b % 2)) return `${a} व ${b}`; } return null; };
    if (R.r() < 0.6) { const bad = mk(false), good = [mk(true), mk(true), mk(true)]; if (!bad || good.some(x => !x)) return null;
      return G(R, 'खालीलपैकी सहमूळ संख्या नसलेली जोडी कोणती?', 'Which pair of numbers is NOT co-prime?', S.lang === 'en' ? bad.replace(' व ', ' and ') : bad, good.map(g => S.lang === 'en' ? g.replace(' व ', ' and ') : g),
        ['सहमूळ = 1 शिवाय सामाईक विभाजक नाही|co-prime = no common factor but 1', '⚡ विषम जोड्यांत 3 (अंकबेरीज), 5, 7, 11 तपासा|⚡ test 3, 5, 7, 11 on odd pairs']); }
    const n = R.ri(2, 4), pairs = R.shuffle([...Array(n)].map(() => mk(true)).concat([...Array(5 - n)].map(() => mk(false)))); if (pairs.some(x => !x)) return null;
    const W = ['', 'एक', 'दोन', 'तीन', 'चार', 'पाच'], WE = ['', 'one', 'two', 'three', 'four', 'five'];
    return G(R, `(${pairs.join('), (')}) यांपैकी सहमूळ संख्यांच्या जोड्या किती?`, `Of (${pairs.join('), (').replace(/ व /g, ' and ')}), how many pairs are co-prime?`, LNG(W[n], WE[n]), [1, 2, 3, 4, 5].filter(k => k !== n).map(k => LNG(W[k], WE[k])), ['प्रत्येक जोडीचा मसावि तपासा: 1 असेल तर सहमूळ|check each HCF: 1 means co-prime']); }];
  GA.ga_blank = ['रिकाम्या जागी समान अंक (विभाज्यता)|Missing equal digit (divisibility)', R => {
    const k = R.pick([3, 9, 12]);
    for (let t = 0; t < 40; t++) { const p = [R.ri(1, 9), R.ri(0, 9), R.ri(0, 9), R.ri(0, 9)], mkN = d => +`${p[0]}${p[1]}${d}${p[2]}${d}${p[3]}`, ok = [...Array(10).keys()].filter(d => mkN(d) % k === 0); if (!ok.length) continue;
      const a = R.pick(ok), wrong = [...Array(10).keys()].filter(d => !ok.includes(d)); if (wrong.length < 3) continue;
      return G(R, `${p[0]}${p[1]} □ ${p[2]} □ ${p[3]} या सहा अंकी संख्येला ${k} ने पूर्ण भाग जाण्यासाठी □ च्या जागी असलेला समान अंक कोणता?`, `For the six-digit number ${p[0]}${p[1]} □ ${p[2]} □ ${p[3]} to be divisible by ${k}, which equal digit goes in □?`, a, wrong,
        [k === 12 ? '12 = 3 × 4: शेवटचे दोन अंक 4 ने व अंकबेरीज 3 ने|12 = 3 × 4: last two digits by 4, digit sum by 3' : `अंकबेरीज ${k} ने भाज्य हवी|digit sum divisible by ${k}`, `□ = ${a} → ${mkN(a)} ✓`]); }
    return null; }];
  GA.ga_prime = ['समान वाटप न होणारी संख्या (मूळ संख्या)|The number that cannot be shared (prime)', R => {
    const ps = []; for (let n = 1001; n < 4000; n += 2) if (isP(n)) ps.push(n); const p = R.pick(ps); const cs = []; for (let t = 0; t < 80 && cs.length < 3; t++) { const c = p + 2 * R.ri(-60, 60); if (c > 1000 && !isP(c) && c % 5 && c % 3 && !cs.includes(c)) cs.push(c); }
    if (cs.length < 3) return null;
    return G(R, 'खालील पर्यायात दर्शविलेल्या संख्येइतक्या वस्तू काही मुलांना समान वाटायच्या असतील, तर कोणत्या वस्तूंचे समान वाटप होणार नाही?', 'Which number of objects can NOT be shared equally among some children?', p, cs,
      ['समान वाटप होत नाही = मूळ संख्या|cannot be shared = prime', `इतर: ${cs.map(c => { for (let i = 7; i * i <= c; i++) if (c % i === 0) return `${c} = ${i} × ${c / i}`; return c; }).join(' · ')}|the others factorise`, '⚡ 3, 7, 11, 13 ने तपासा|⚡ test 3, 7, 11, 13']); }];
  GA.ga_idSimp = ['सरलीकरण: (a + b)(a − b) व सामाईक अवयव|Simplify with a² − b² and common factors', R => {
    const a = R.ri(25, 90) / 10, b = R.ri(10, Math.floor(a * 10) - 3) / 10, f = x => +x.toFixed(2);
    if (R.r() < 0.5) return G(R, `[(${a} × ${a}) − (${b} × ${b})] ÷ [(${a} + ${b}) × (${a} − ${b})] = किती?`, `[(${a} × ${a}) − (${b} × ${b})] ÷ [(${a} + ${b}) × (${a} − ${b})] = ?`, 1, [0, f(a - b), f(a + b), 2], ['⚡ a² − b² = (a + b)(a − b) → अंश = छेद|⚡ top = bottom', 'उत्तर 1']);
    const s = R.ri(40, 99), d = R.ri(3, 15) * 2 - (s % 2 ? 1 : 0), x = (s + d) / 2, y = (s - d) / 2; if (x !== Math.round(x) || y <= 0) return null;
    return G(R, `दोन संख्यांच्या बेरजेचा वर्ग ${s * s} असून त्याच दोन संख्यांचा गुणाकार ${x * y} आहे, तर त्या संख्यांतील फरक किती?`, `The square of the sum of two numbers is ${s * s} and their product is ${x * y}. What is their difference?`, d, [d + 2, d * 2, s - d, d + 9],
      ['⚡ (a − b)² = (a + b)² − 4ab|⚡ (a − b)² = (a + b)² − 4ab', `${s * s} − ${4 * x * y} = ${d * d} → ${d}`]); }];
  GA.ga_sqrt = ['वर्गमूळ-दशांश सरलीकरण|Square roots with decimals', R => {
    const p = R.pick([[25, 625], [15, 225], [35, 1225], [45, 2025]]), q = R.pick([[0.8, 0.64], [0.9, 0.81], [0.7, 0.49], [1.2, 1.44]]), r = R.pick([[32, 1024], [24, 576], [36, 1296]]), s = R.pick([[10, 100], [20, 400]]), t = R.pick([[16, 256], [8, 64], [12, 144]]);
    const a1 = R.ri(p[1] + 50, p[1] + 400), q1 = +(q[1] - R.ri(1, Math.round(q[1] * 50)) / 100).toFixed(2), v = p[0] * q[0] * r[0] / (s[0] * t[0]); if (q1 <= 0 || Math.abs(v * 100 - Math.round(v * 100)) > 1e-9) return null;
    const val = +v.toFixed(2);
    return G(R, `[√(${a1} − ${a1 - p[1]}) × √(${q1} + ${+(q[1] - q1).toFixed(2)}) × √${r[1]}] ÷ [√${s[1]} × √${t[1]}] = किती?`, `[√(${a1} − ${a1 - p[1]}) × √(${q1} + ${+(q[1] - q1).toFixed(2)}) × √${r[1]}] ÷ [√${s[1]} × √${t[1]}] = ?`, val, [+(val * 10).toFixed(2), +(val / 10).toFixed(3), +(val * 100).toFixed(1), +(val + 1).toFixed(2)],
      [`आधी कंस: √${p[1]} = ${p[0]}, √${q[1]} = ${q[0]}, √${r[1]} = ${r[0]}|brackets first`, `अंश ${+(p[0] * q[0] * r[0]).toFixed(2)} ÷ छेद ${s[0] * t[0]} = ${val}|top ÷ bottom`, '⚡ दशांशाचे वर्गमूळ: दशांशानंतरचे अंक निम्मे (√0.64 = 0.8)|⚡ √0.64 = 0.8']); }];
  GA.ga_fracLeft = ['अपूर्णांक: वाचलेली/उरलेली पाने|Fraction read, pages left', R => {
    const b = R.pick([5, 7, 8, 9, 11, 12]), a = R.ri(1, b - 1), t = R.ri(6, 30); if (gcd2(a, b) !== 1) return null; const left = (b - a) * t, tot = b * t;
    return G(R, `एका पुस्तकाची ${a}/${b} पाने वाचली तेव्हा ${left} पाने वाचायची शिल्लक राहिली, तर त्या पुस्तकात एकूण किती पाने असतील?`, `${left} pages remain to read when ${a}/${b} of a book is read. How many pages are there?`, tot, [a * t, left + a * t + t, tot - t, left * 2],
      [`उरलेला भाग = 1 − ${a}/${b} = ${b - a}/${b}|part left = ${b - a}/${b}`, `${b - a}/${b} = ${left} → 1/${b} = ${t} → एकूण ${tot}|1/${b} = ${t} → ${tot}`]); }];
  GA.ga_fracShare = ['अपूर्णांक व दशांश: दोघांतील फरकावरून रक्कम|Shares as fraction/decimal, from the difference', R => {
    const [x, y, xs, ys] = R.pick([[0.6, 0.4, '0.6', '2/5'], [0.7, 0.3, '0.7', '3/10'], [0.75, 0.25, '3/4', '0.25'], [0.65, 0.35, '0.65', '7/20']]), T = 100 * R.ri(10, 60), dif = Math.round((x - y) * T), A = Math.round(x * T);
    return G(R, `एकूण रकमेपैकी 'A' कडे ${xs} पट आणि 'B' कडे ${ys} पट रक्कम आहे. 'B' पेक्षा 'A' कडे ${dif} रुपये जास्त आहेत, तर 'A' कडील रक्कम किती रुपये?`, `Of a total, A has ${xs} and B has ${ys}. A has ₹ ${dif} more than B. How much does A have?`, A, [T, Math.round(y * T), A + dif, dif * 2],
      [`फरक = ${+(x - y).toFixed(2)} भाग = ${dif} → एकूण ${T}|difference ${+(x - y).toFixed(2)} = ${dif} → total ${T}`, `A = ${x} × ${T} = ${A} (⚠ एकूण ${T} हा सापळा)|A = ${A}`]); }];
  GA.ga_fracBetween = ['दोन अपूर्णांकांदरम्यानची संख्या|Fraction lying between two fractions', R => {
    const lo = R.pick([[2, 7], [1, 4], [1, 3], [2, 9]]), hi = R.pick([[3, 5], [2, 3], [5, 8], [4, 7]]), L = lo[0] / lo[1], H = hi[0] / hi[1]; if (L >= H - 0.15) return null;
    const pool = [[5, 9], [4, 11], [3, 4], [2, 3], [5, 6], [1, 2], [3, 7], [4, 9], [1, 5], [7, 8], [3, 10], [6, 11]].filter(([a, b]) => a / b !== L && a / b !== H), inn = pool.filter(([a, b]) => a / b > L && a / b < H), out = pool.filter(([a, b]) => a / b < L || a / b > H);
    if (inn.length < 2 || out.length < 2) return null; const two = R.shuffle(inn).slice(0, 2), best = two[0][0] / two[0][1] > two[1][0] / two[1][1] ? two[0] : two[1], oth = R.shuffle(out).slice(0, 2), f = ([a, b]) => `${a}/${b}`;
    return G(R, `${f(lo)} व ${f(hi)} या दोन संख्यांच्या दरम्यानची सर्वात मोठी संख्या खालील पर्यायांपैकी कोणती?`, `Which is the greatest number between ${f(lo)} and ${f(hi)}?`, f(best), [f(two[0] === best ? two[1] : two[0]), ...oth.map(f)],
      [`दशांशात: ${L.toFixed(2)} ते ${H.toFixed(2)}|in decimals ${L.toFixed(2)} to ${H.toFixed(2)}`, '⚡ आधी बाहेरचे पर्याय काढून टाका, मग आतले तुलना करा|⚡ strike out those outside, then compare']); }];
  GA.ga_hcf = ['समान गठ्ठे: मसावि|Equal bundles: HCF', R => {
    const g = R.pick([12, 14, 15, 18, 21, 24, 27]), m = R.shuffle([5, 6, 7, 8, 9, 11, 12, 13]).slice(0, 3); let h = 0; m.forEach(x => h = gcd2(h, x)); if (h !== 1) return null; const n = m.map(x => x * g);
    return G(R, `तीन पेट्यांमध्ये अनुक्रमे ${n.join(', ')} वह्या आहेत. त्या वह्यांचे समान वह्या असलेले गठ्ठे करायचे असल्यास प्रत्येक गठ्ठ्यात जास्तीत जास्त किती वह्या घ्याव्यात?`, `Three boxes have ${n.join(', ')} notebooks. What is the largest equal bundle that can be made?`, g, [g / 3 === Math.round(g / 3) ? g / 3 : g + 3, g * 2, g - 1, 3, 6].filter(x => x !== g),
      ['"जास्तीत जास्त समान" → मसावि; "कमीत कमी, सर्वांना पुरेल" → लसावि|"largest equal" → HCF; "smallest common" → LCM', `मसावि = ${g}`]); }];
  GA.ga_lcmRem = ['लसावि: प्रत्येक वेळी तीच बाकी / तितकेच कमी|LCM with the same remainder or shortfall', R => {
    const set = R.pick([[15, 11, 12], [28, 12, 16], [6, 8, 10], [9, 12, 15], [10, 12, 18]]), L = set.reduce(lcm2), short = R.r() < 0.4, r = R.ri(2, Math.min(...set) - 1), k = R.ri(2, 5), a = short ? L * k - r : L * k + r;
    const w = [L * k, short ? L * k + r : L * k - r, L * (k + 1) + r + 1, a + 2 * r + 1].filter(x => x !== a && x > 0);
    return G(R, short ? `काही पेट्यांत समान संख्येत पुस्तके ठेवायची आहेत. प्रत्येक पेटीत ${set.join(' किंवा ')} पुस्तके ठेवली. प्रत्येक वेळी शेवटच्या पेटीत ${r} पुस्तके कमी पडतात, तर पुस्तकांची एकूण संख्या खालीलपैकी कोणती असू शकेल?` : `एका संख्येला ${set.join(', ')} यांनी भागले असता प्रत्येक वेळी बाकी ${r} उरते. तर ती संख्या खालीलपैकी कोणती असू शकेल?`,
      short ? `Books are put in boxes of ${set.join(' or ')}. Each time the last box is ${r} short. Which can be the number of books?` : `A number leaves remainder ${r} when divided by ${set.join(', ')}. Which can it be?`, a, w,
      [`लसावि = ${L}|LCM = ${L}`, short ? `"कमी पडतात" → लसावि × k − ${r}: ${a}|"short" → LCM × k − ${r}` : `संख्या = लसावि × k + ${r}: ${a}|number = LCM × k + ${r}`]); }];
  GA.ga_notes = ['समान संख्येतील नोटा / नोटांचे गुणोत्तर|Equal numbers of notes, notes in a ratio', R => {
    if (R.r() < 0.5) { const [x, y] = R.pick([[200, 500], [100, 500], [50, 200], [20, 100], [10, 50]]), n = R.ri(6, 30), T = (x + y) * n;
      return G(R, `₹ ${nf(T)} रकमेत ₹ ${x} व ₹ ${y} किंमतीच्या समान नोटा आहेत, तर त्या रकमेत एकूण किती नोटा आहेत?`, `An amount of ₹ ${nf(T)} has equal numbers of ₹ ${x} and ₹ ${y} notes. How many notes are there in all?`, 2 * n, [n, 2 * n + 2, 3 * n, 2 * n - 4],
        [`एक जोडी = ${x + y}|one pair = ${x + y}`, `${T} ÷ ${x + y} = ${n} जोड्या → नोटा ${2 * n} (⚠ ${n} सापळा)|${n} pairs → ${2 * n} notes`]); }
    const [p, q] = R.pick([[4, 3], [5, 2], [3, 2], [5, 4]]), [x, y] = R.pick([[50, 20], [100, 50], [500, 100]]), k = R.ri(3, 9), T = (p * x + q * y) * k;
    return G(R, `₹ ${nf(T)} रकमेत ₹ ${x} च्या नोटांच्या ${q}/${p} पट नोटा ₹ ${y} च्या आहेत, तर कोणत्या नोटा कितीने अधिक आहेत?`, `In ₹ ${nf(T)}, the ₹ ${y} notes are ${q}/${p} of the ₹ ${x} notes. Which notes are more, and by how many?`,
      LNG(`₹ ${x} च्या ${(p - q) * k} ने अधिक`, `₹ ${x} notes, by ${(p - q) * k}`), [LNG(`₹ ${y} च्या ${(p - q) * k} ने अधिक`, `₹ ${y} notes, by ${(p - q) * k}`), LNG(`₹ ${x} च्या ${(p - q) * k + 1} ने अधिक`, `₹ ${x} notes, by ${(p - q) * k + 1}`), LNG(`₹ ${y} च्या ${q * k} ने अधिक`, `₹ ${y} notes, by ${q * k}`)],
      [`एक गट: ${p} × ${x} + ${q} × ${y} = ${p * x + q * y}|a set = ${p * x + q * y}`, `${T} ÷ ${p * x + q * y} = ${k} गट → ${p * k} व ${q * k} नोटा|${k} sets → ${p * k} and ${q * k}`]); }];
  GA.ga_chain = ['पगार/रकमांची साखळी (सव्वापट, दुप्पट)|Chain of amounts (1¼ times, double)', R => {
    const v = R.pick([[1.25, 'सव्वापट', '1¼ times'], [1.5, 'दीडपट', '1½ times'], [0.75, 'पाऊणपट', '¾ of']]), m = R.ri(2, 4), MP = ['', '', 'दुप्पट', 'तिप्पट', 'चौपट'], C = R.ri(4, 12) * 1000, B = C / v[0], A = B / m; if (A !== Math.round(A) || B !== Math.round(B)) return null;
    const tot = R.r() < 0.5;
    return G(R, `सविताचे मासिक वेतन ₹ ${nf(C)} असून ते वेदिकाच्या वेतनाच्या ${v[1]} आहे. वेदिकाचे वेतन आसियाच्या वेतनाच्या ${MP[m]} आहे, तर ${tot ? 'तिघींचे एकूण वेतन' : 'सविता व आसिया यांच्या वेतनातील फरक'} किती?`, `Savita earns ₹ ${nf(C)}, which is ${v[2]} Vedika's pay. Vedika earns ${m} times Asiya's pay. What is ${tot ? 'the total pay of the three' : 'the difference between Savita and Asiya'}?`,
      nf(tot ? C + B + A : C - A), [tot ? C + C * v[0] + C * v[0] / m : Math.abs(C - C * v[0] / m), tot ? C + B : Math.abs(C - B) || C / 2, tot ? C + B + A + 1000 : C - A + 1000].map(nf),
      [`वेदिका = ${nf(C)} ÷ ${v[0]} = ${nf(B)} (⚠ गुणू नका, भागा)|Vedika = ${nf(B)} (divide, don't multiply)`, `आसिया = ${nf(B)} ÷ ${m} = ${nf(A)}|Asiya = ${nf(A)}`]); }];
  GA.ga_pctMax = ['कोणत्या विषयात शेकडा जास्त/कमी|Highest or lowest percentage', R => {
    const subs = [['मराठी', 'Marathi'], ['गणित', 'Maths'], ['विज्ञान', 'Science'], ['हिंदी', 'Hindi'], ['इंग्रजी', 'English']], outs = R.shuffle([25, 50, 75, 100, 150, 200]).slice(0, 4);
    const ps = R.shuffle([60, 64, 68, 72, 76, 80, 84, 88, 92]).slice(0, 4), rows = outs.map((o, i) => [o * ps[i] / 100, o]); if (rows.some(([m]) => m !== Math.round(m))) return null;
    const max = R.r() < 0.6, best = ps.indexOf(max ? Math.max(...ps) : Math.min(...ps)), S4 = R.shuffle(subs).slice(0, 4);
    return G(R, `एका परीक्षेत ${S4.map(([m], i) => `${m}${m.endsWith('ी') ? 'त' : 'ात'} ${rows[i][1]} पैकी ${rows[i][0]}`).join(', ')} गुण मिळाले, तर कोणत्या विषयात शेकडा ${max ? 'अधिक' : 'कमी'} गुण मिळाले?`, `Marks: ${S4.map(([, e], i) => `${e} ${rows[i][0]}/${rows[i][1]}`).join(', ')}. In which subject is the percentage ${max ? 'highest' : 'lowest'}?`,
      LNG(...S4[best]), S4.filter((_, i) => i !== best).map(s => LNG(...s)), [S4.map(([m, e], i) => `${LNG(m, e)} ${ps[i]}%`).join(' · '), '⚡ सर्वांना 100 पैकी करा; अंश सारखा असेल तर लहान छेद मोठा|⚡ turn all to out of 100']); }];
  GA.ga_pctBase = ['"…च्या शेकडा कितीने जास्त/कमी" (पायाचा सापळा)|Per cent more/less than (the base trap)', R => {
    const a = R.pick([60, 64, 72, 75, 80, 90]), b = R.pick([60, 64, 72, 75, 80, 90].filter(x => x !== a)), more = a > b, dif = Math.abs(a - b), p = dif / b * 100; if (Math.abs(p * 3 - Math.round(p * 3)) > 1e-9 && Math.abs(p * 2 - Math.round(p * 2)) > 1e-9) return null;
    const fmt = x => +x.toFixed(2);
    return G(R, `ऑक्टोबरची शेकडा उपस्थिती ${a} व ऑगस्टची ${b} आहे. ऑक्टोबरची उपस्थिती ऑगस्टच्या उपस्थितीच्या शेकडा कितीने ${more ? 'जास्त' : 'कमी'} आहे?`, `Attendance is ${a}% in October and ${b}% in August. By what per cent is October ${more ? 'more' : 'less'} than August?`, fmt(p), [dif, fmt(dif / a * 100), fmt(p + 5), fmt(100 - p)],
      [`फरक ${dif}; "ऑगस्टच्या" → ऑगस्ट हा पाया: ${dif} ÷ ${b} × 100 = ${fmt(p)}|base = August: ${fmt(p)}`, `⚠ ${dif} (नुसता फरक) व ${fmt(dif / a * 100)} (दुसरा पाया) हे सापळे|⚠ ${dif} and ${fmt(dif / a * 100)} are traps`]); }];
  GA.ga_dozen = ['डझनाने खरेदी, शेकड्याने विक्री|Buy by the dozen, sell by the hundred', R => {
    const D = R.pick([25, 50, 75, 100]), p = R.ri(40, 80), s = R.ri(300, 700), C = D * p, n = D * 12, S2 = n / 100 * s, d = S2 - C; if (!d) return null;
    const lab = x => LNG(`₹ ${Math.abs(x)} ${x > 0 ? 'नफा' : 'तोटा'}`, `₹ ${Math.abs(x)} ${x > 0 ? 'profit' : 'loss'}`);
    return G(R, `सोनालीने ${D} डझन केळी ₹ ${p} डझन दराने खरेदी केली व ₹ ${s} शेकडा दराने विकली, तर किती रुपये नफा किंवा तोटा झाला?`, `Sonali bought ${D} dozen bananas at ₹ ${p} a dozen and sold them at ₹ ${s} a hundred. What is her profit or loss?`, lab(d), [lab(-d), lab(d + 100), lab(-(d + 100))],
      [`खरेदी = ${D} × ${p} = ₹ ${C}; केळी ${n}|cost ₹ ${C}; ${n} bananas`, `विक्री = ${n} ÷ 100 × ${s} = ₹ ${S2}|selling ₹ ${S2}`, `⚡ आधी नग समान करा (डझन → नग)|⚡ bring both to single items first`]); }];
  GA.ga_kTimes = ['तोट्याच्या k पट नफा → खरेदी किंमत|Profit is k times the loss → cost', R => {
    const C = 10 * R.ri(30, 150), l = R.ri(2, 10) * 5, k = R.pick([2, 3, 1.5]), s1 = C - l, s2 = C + k * l; if (s2 !== Math.round(s2)) return null;
    const kw = LNG({ 2: 'दुप्पट', 3: 'तिप्पट', 1.5: 'दीडपट' }[k], { 2: 'twice', 3: 'three times', 1.5: '1½ times' }[k]);
    return G(R, `एक वस्तू ₹ ${s1} ला विकल्याने जितका तोटा होतो त्याच्या ${kw} नफा ती वस्तू ₹ ${s2} ला विकल्याने होतो, तर वस्तूची खरेदी किंमत किती?`, `Selling at ₹ ${s1} gives a loss; selling at ₹ ${s2} gives a profit ${kw} that loss. Find the cost price.`, C, [C + 10, C - 10, (s1 + s2) / 2 === C ? C + 20 : (s1 + s2) / 2, C + l],
      [`${s2} − C = ${k}(C − ${s1}) → C = (${s2} + ${k} × ${s1}) ÷ ${k + 1} = ${C}|C = ${C}`, `⚡ पर्याय तपासा: तोटा ${l}, नफा ${k * l}|⚡ check: loss ${l}, profit ${k * l}`]); }];
  GA.ga_nItems = ['m वस्तूंची विक्री = n वस्तूंची खरेदी|SP of m items = CP of n items', R => {
    const [m, n] = R.pick([[12, 15], [10, 12], [20, 25], [15, 12], [12, 10], [25, 20], [8, 10], [16, 20]]), g = (n - m) / m * 100, lab = x => LNG(`शे. ${+Math.abs(x).toFixed(2)} ${x > 0 ? 'नफा' : 'तोटा'}`, `${+Math.abs(x).toFixed(2)}% ${x > 0 ? 'profit' : 'loss'}`);
    return G(R, `${m} वस्तूंची विक्री किंमत ${n} वस्तूंच्या खरेदी किंमतीएवढी आहे, तर नफा किंवा तोटा किती?`, `The selling price of ${m} items equals the cost of ${n} items. Find the profit or loss per cent.`, lab(g), [lab(-g), lab((n - m) / n * 100 * Math.sign(g)), lab(-(n - m) / n * 100 * Math.sign(g))],
      [`⚡ (${n} − ${m}) ÷ ${m} × 100 — छेदात विकलेल्या वस्तू (${m})|⚡ (n − m) ÷ m × 100, the sold number below`, `${n > m ? 'कमी विकल्या, जास्तीचे पैसे → नफा|fewer sold for more → profit' : 'जास्त विकल्या, कमी पैसे → तोटा|more sold for less → loss'}`]); }];
  GA.ga_swing = ['x% तोटा → y% नफा: फरक रुपयांत|x% loss to y% gain: the rupee gap', R => {
    const x = R.ri(2, 8), y = R.ri(2, 10), C = 100 * R.ri(10, 80), d = C * (x + y) / 100;
    return G(R, `एक वस्तू विकल्याने ${x}% तोटा होतो. विक्री किंमत ₹ ${d} ने वाढविली असती तर ${y}% नफा झाला असता. तर वस्तूची मूळ किंमत किती?`, `A sale gives a ${x}% loss. Selling for ₹ ${d} more would give a ${y}% gain. Find the cost price.`, nf(C), [nf(C / 2), nf(C + d), nf(Math.round(d * 100 / y))],
      [`⚡ −${x}% ते +${y}% = एकूण ${x + y}% = ₹ ${d}|⚡ the swing ${x + y}% = ₹ ${d}`, `1% = ${d / (x + y)} → 100% = ${nf(C)}`]); }];
  GA.ga_siTot = ['सरळव्याज: एकूण रक्कम / मुदत|Simple interest: amount or years', R => {
    const P = 10000 * R.ri(2, 20), r = R.pick([5, 6, 7, 7.5, 8, 9, 10, 12]), n = R.ri(2, 8), I = P * r * n / 100; if (I !== Math.round(I)) return null; const A = P + I, rs = r === 7.5 ? '7½' : r;
    if (R.r() < 0.5) return G(R, `द.सा.द.शे. ${rs} दराने ₹ ${nf(P)} चे कर्ज ${n} वर्षांसाठी घेतले, तर मुदतीनंतर बँकेला एकूण किती रक्कम परत करावी?`, `A loan of ₹ ${nf(P)} is taken at ${rs}% p.a. for ${n} years. What total amount is repaid?`, `₹ ${nf(A)}`, [`₹ ${nf(I)}`, `₹ ${nf(A + P * r / 100)}`, `₹ ${nf(P + I / 10)}`],
      [`व्याज = ${nf(P)} × ${r} × ${n} ÷ 100 = ${nf(I)}|interest ${nf(I)}`, `"एकूण रक्कम" = मुद्दल + व्याज = ${nf(A)} (⚠ ${nf(I)} सापळा)|amount = ${nf(A)}`]);
    return G(R, `द.सा.द.शे. ${rs} दराने ₹ ${nf(P)} कर्जाऊ घेतले. मुदतीअखेर ₹ ${nf(A)} व्याजासह परत केले, तर ती रक्कम किती वर्षांत परत केली?`, `₹ ${nf(P)} was borrowed at ${rs}% p.a. and ₹ ${nf(A)} was repaid with interest. For how many years?`, n, [n + 1, n - 1 || n + 3, n + 2],
      [`व्याज = ${nf(A)} − ${nf(P)} = ${nf(I)}|interest ${nf(I)}`, `एका वर्षाचे = ${nf(P * r / 100)} → ${nf(I)} ÷ ${nf(P * r / 100)} = ${n}|one year ${nf(P * r / 100)} → ${n}`]); }];
  GA.ga_eq2 = ['दोन वस्तू, दोन किंमती (ताटे-वाट्या)|Two items, two bills', R => {
    const y = 10 * R.ri(2, 8), k = R.ri(2, 5), x = k * y, a1 = R.ri(2, 6), b1 = R.ri(2, 10), a2 = R.ri(1, 5), b2 = R.ri(2, 10); if (a1 * b2 === a2 * b1) return null;
    return G(R, `${a1} ताटे व ${b1} वाट्यांची किंमत ₹ ${a1 * x + b1 * y} आहे. ${a2} ताटे व ${b2} वाट्यांची किंमत ₹ ${a2 * x + b2 * y} आहे, तर एका ताटाच्या किंमतीत किती वाट्या मिळतील?`, `${a1} dishes and ${b1} bowls cost ₹ ${a1 * x + b1 * y}; ${a2} dishes and ${b2} bowls cost ₹ ${a2 * x + b2 * y}. How many bowls cost the same as one dish?`, k, [k + 1, k - 1 || k + 2, k + 2, 2 * k].filter(v => v !== k),
      [`⚡ एक वस्तू सारखी करून वजा करा (eliminate)|⚡ make one item equal and subtract`, `वाटी = ₹ ${y}, ताट = ₹ ${x} → ${x} ÷ ${y} = ${k}|bowl ₹ ${y}, dish ₹ ${x}`]); }];
  GA.ga_numEq = ['संख्येवरील शाब्दिक (पट, बेरीज, निमपट)|Number word problems', R => {
    const x = 2 * R.ri(4, 20), m = R.ri(2, 5), c = R.ri(2, 12), rhs = m * x + c, ps = []; for (let p = 2; p <= 9; p++) if (rhs % p === 0 && rhs / p > 5) ps.push(p); if (!ps.length) return null; const p = R.pick(ps), half = R.r() < 0.5;
    const MW = ['', '', 'दुप्पट', 'तिप्पट', 'चौपट', 'पाचपट'], EW = ['', '', 'twice', 'three times', 'four times', 'five times'];
    return G(R, `एका संख्येची ${MW[m]} आणि ${c} यांची बेरीज ${rhs / p} च्या ${p} पटीइतकी आहे, तर त्या संख्येची ${half ? 'निमपट' : 'दुप्पट'} किती?`, `${EW[m]} a number plus ${c} equals ${p} times ${rhs / p}. What is ${half ? 'half' : 'double'} the number?`, half ? x / 2 : 2 * x, [x, half ? 2 * x : x / 2, x + c, rhs],
      [`${m}x + ${c} = ${rhs} → x = ${x}`, `${half ? 'निमपट' : 'दुप्पट'} = ${half ? x / 2 : 2 * x} (⚠ ${x} हा सापळा)|${half ? 'half' : 'double'} (⚠ ${x} is the trap)`]); }];
  GA.ga_short = ['ठरलेल्यापेक्षा जास्त वाटले → कमी पडले|Gave more than planned → short', R => {
    const n = R.ri(15, 40), p = R.ri(10, 25), q = p + R.ri(3, 9), s = n * (q - p);
    return G(R, `काही मुलांना प्रत्येकी ${p} वह्या वाटायचे ठरले. परंतु प्रत्यक्षात प्रत्येकी ${q} वह्या वाटल्या, तेव्हा ${s} वह्या कमी पडल्या; तर मुलांची संख्या किती?`, `Each child was to get ${p} notebooks, but each got ${q}, and ${s} notebooks fell short. How many children?`, n, [n + 3, n - 3, s / p === Math.round(s / p) ? s / p : n + 6, q],
      [`प्रत्येकाला ${q - p} जास्त → एकूण ${s} जास्त|${q - p} more each → ${s} more`, `${s} ÷ ${q - p} = ${n}`]); }];
  GA.ga_sumDif = ['बेरीज व फरक: बाक-स्टूल, वयांची बेरीज|Sum and difference', R => {
    if (R.r() < 0.5) { const s = R.ri(200, 900), d = R.ri(20, s / 2 - 10) * 1; if ((s + d) % 2) return null; const big = (s + d) / 2;
      return G(R, `एक बाक आणि एक स्टूल यांची एकूण किंमत ₹ ${nf(s * 5)} आहे. बाकापेक्षा स्टूल ₹ ${d * 5} ने स्वस्त आहे, तर दोन बाकांची किंमत किती?`, `A bench and a stool cost ₹ ${nf(s * 5)}. The stool is ₹ ${d * 5} cheaper. What do two benches cost?`, `₹ ${nf(big * 10)}`, [`₹ ${nf(big * 5)}`, `₹ ${nf((s - d) * 5)}`, `₹ ${nf(d * 10)}`],
        [`⚡ मोठी = (बेरीज + फरक) ÷ 2 = ${nf(big * 5)}|⚡ bigger = (sum + difference) ÷ 2`, `दोन बाक = ${nf(big * 10)} (⚠ एकाची किंमत सापळा)|two benches = ${nf(big * 10)}`]); }
    const d = R.ri(2, 6), younger = R.ri(6, 15), older = younger + d, later = R.ri(3, 6), sum = older + younger + 2 * later;
    return G(R, `राजचे आजचे वय बहिणीपेक्षा ${d} वर्षांनी जास्त आहे. ${later} वर्षांनंतर दोघांचे एकूण वय ${sum} वर्षे होईल, तर 2 वर्षांपूर्वी राजचे वय किती होते?`, `Raj is ${d} years older than his sister. In ${later} years their ages will add to ${sum}. How old was Raj 2 years ago?`, older - 2, [older, older + 2, younger, older - 4],
      [`आजची बेरीज = ${sum} − 2 × ${later} = ${older + younger}|sum today ${older + younger}`, `राज = (${older + younger} + ${d}) ÷ 2 = ${older} → 2 वर्षांपूर्वी ${older - 2}|Raj ${older} → ${older - 2}`]); }];
  GA.ga_consec = ['क्रमवार सम/विषम संख्या|Consecutive even or odd numbers', R => {
    const n = R.pick([5, 6, 8, 10]), f = 2 * R.ri(10, 60), arr = [...Array(n)].map((_, i) => f + 2 * i), S2 = arr.reduce((a, b) => a + b), i = R.ri(n - 3, n - 1), a = arr[i - 1] + arr[i];
    return G(R, `क्रमवार ${n} सम संख्यांची बेरीज ${S2} आहे; तर त्यातील ${i} व्या व ${i + 1} व्या संख्येची बेरीज किती?`, `The sum of ${n} consecutive even numbers is ${S2}. What is the sum of the ${i}th and ${i + 1}th?`, a, [a - 4, a + 4, a - 2, S2 / n * 2],
      [`सरासरी = ${S2 / n} = मधली|average = middle`, `संख्या ${arr.join(', ')} → ${arr[i - 1]} + ${arr[i]} = ${a}`]); }];
  GA.ga_wage = ['मजुरी: मजूर कमी केले / स्त्रिया-पुरुष|Wages: fewer workers, women and men', R => {
    if (R.r() < 0.5) { const n = R.ri(6, 15), w = 10 * R.ri(15, 40), d1 = R.ri(5, 12), r = R.ri(2, 4), d2 = R.ri(3, 8);
      return G(R, `काही मजुरांची ${d1} दिवसांची मजुरी ₹ ${nf(n * w * d1)} मिळते. मजुरांची संख्या ${r} ने कमी केली तर ${d2} दिवसांची मजुरी ₹ ${nf((n - r) * w * d2)} होते, तर प्रत्येक मजुराची एका दिवसाची मजुरी किती?`, `Some workers earn ₹ ${nf(n * w * d1)} in ${d1} days. With ${r} fewer workers they earn ₹ ${nf((n - r) * w * d2)} in ${d2} days. What is one worker's daily wage?`, `₹ ${w}`, [`₹ ${w + 80}`, `₹ ${w - 60}`, `₹ ${w * 2}`, `₹ ${n * w}`],
        [`सर्वांची एका दिवसाची = ${nf(n * w)}; ${r} कमी असताना = ${nf((n - r) * w)}|daily: ${nf(n * w)} and ${nf((n - r) * w)}`, `${r} मजुरांची एका दिवसाची = ${nf(r * w)} → एकाची ₹ ${w}|${r} workers = ${nf(r * w)} → ₹ ${w}`]); }
    const wm = 100 * R.ri(2, 4), mm = wm + 100 * R.ri(1, 3), a = R.ri(3, 6), d1 = R.ri(3, 6), b = R.ri(4, 8), c = R.ri(2, 5), d2 = R.ri(2, 4), p = R.ri(1, 2), q = R.ri(1, 3);
    return G(R, `${a} स्त्रिया व ${a} पुरुष ${d1} दिवसांत ₹ ${nf(a * (wm + mm) * d1)} मजुरी मिळवतात. ${b} स्त्रिया व ${c} पुरुष यांची ${d2} दिवसांची मजुरी ₹ ${nf((b * wm + c * mm) * d2)} होते, तर ${p} पुरुष व ${q} स्त्रियांची एका दिवसाची मजुरी किती?`, `${a} women and ${a} men earn ₹ ${nf(a * (wm + mm) * d1)} in ${d1} days. ${b} women and ${c} men earn ₹ ${nf((b * wm + c * mm) * d2)} in ${d2} days. What do ${p} men and ${q} women earn in a day?`,
      `₹ ${p * mm + q * wm}`, [`₹ ${p * wm + q * mm}`, `₹ ${p * mm + q * wm + 200}`, `₹ ${(p + q) * (wm + mm) / 2}`], [`एका दिवसाची: स्त्री + पुरुष = ${wm + mm}|daily: woman + man = ${wm + mm}`, `दुसऱ्या माहितीतून पुरुष ₹ ${mm}, स्त्री ₹ ${wm}|from the second bill: man ₹ ${mm}, woman ₹ ${wm}`]); }];
  GA.ga_round = ['मैदानाच्या फेऱ्या → रुंदी|Rounds of a field → breadth', R => {
    const l = 10 * R.ri(6, 20), b = 10 * R.ri(3, l / 10 - 1), k = R.ri(4, 20), D = 2 * (l + b) * k;
    return G(R, `विहानने एका आयताकृती मैदानाच्या कडेने ${k} फेऱ्या मारल्या, तेव्हा एकूण ${D / 1000} किमी अंतर चालून झाले. मैदानाची लांबी ${l} मी असल्यास रुंदी किती?`, `Vihaan walked ${k} rounds of a rectangular field, ${D / 1000} km in all. If the length is ${l} m, what is the breadth?`, LNG(`${b} मी`, `${b} m`), [l + b, 2 * b, b + 10, (l + b) * 2].map(v => LNG(`${v} मी`, `${v} m`)),
      [`एक फेरी = ${D} ÷ ${k} = ${2 * (l + b)} = परिमिती|one round = perimeter ${2 * (l + b)}`, `l + b = ${l + b} → b = ${b}`]); }];
  GA.ga_days = ['मजूर k पट → दिवस 1/k पट|Workers × k → days ÷ k', R => {
    const [p, q] = R.pick([[5, 4], [4, 3], [3, 2], [2, 3], [3, 4], [5, 3]]), w = 4 * R.ri(2, 6), d = R.ri(3, 12); if ((w * p) % q || (w * d * q) % (w * p)) return null; const nw = w * p / q, nd = w * d / nw;
    if (R.r() < 0.5) { const MW = { '5/4': 'सव्वा', '4/3': '1⅓', '3/2': 'दीड', '2/3': '2/3', '3/4': 'पाऊण', '5/3': '1⅔' };
      return G(R, `एक काम काही मजूर काही दिवसांत पूर्ण करतात. मजुरांची संख्या ${p}/${q} पट केली, तर तेच काम पूर्ण करण्यास दिवसांची संख्या पूर्वीच्या किती पट होईल?`, `If the number of workers is made ${p}/${q} times, how many times the days are needed for the same work?`, `${q}/${p}`, [`${p}/${q}`, `${q + 1}/${p}`, `${p}/${q + 1}`, `${q}/${p + 1}`],
        ['⚡ मजूर × दिवस = स्थिर → व्यस्त प्रमाण: गुणोत्तर उलटे|⚡ inverse proportion: flip the ratio', `${p}/${q} → ${q}/${p}`]); }
    return G(R, `एक भिंत बांधण्यासाठी दररोज ${w} मजूर लावल्यास ${d} दिवस लागतात. मजुरांची संख्या ${p}/${q} पट केल्यास पूर्वीपेक्षा किती दिवस ${nd < d ? 'कमी' : 'जास्त'} लागतील?`, `${w} workers build a wall in ${d} days. If the workers are made ${p}/${q} times, how many days ${nd < d ? 'fewer' : 'more'} are needed?`, Math.abs(d - nd), [nd, Math.abs(d - nd) + 1, Math.abs(d - nd) + 2, d].filter(v => v !== Math.abs(d - nd)),
      [`काम = ${w} × ${d} = ${w * d} मजूर-दिवस|work = ${w * d} man-days`, `नवे मजूर ${nw} → ${nd} दिवस → फरक ${Math.abs(d - nd)}|${nw} workers → ${nd} days`]); }];
  GA.ga_train = ['आगगाडी पूल/बोगदा ओलांडते|A train crosses a bridge', R => {
    const v = R.pick([36, 54, 60, 72, 90]), ms = v * 5 / 18, t = R.ri(20, 80), tot = ms * t, tl = 50 * R.ri(2, Math.floor(tot / 100)), br = tot - tl; if (br <= 0 || tot !== Math.round(tot)) return null;
    return G(R, `${tl} मी लांबीची आगगाडी ताशी ${v} किमी वेगाने धावते, तर तिला ${br} मी लांबीचा पूल ओलांडण्यास किती वेळ लागेल?`, `A ${tl} m long train runs at ${v} km/h. How long does it take to cross a ${br} m bridge?`, LNG(`${t} सेकंद`, `${t} seconds`), [br / ms, tl / ms, t + 12, t * 2].map(x => +x.toFixed(1)).filter(x => x !== t).map(x => LNG(`${x} सेकंद`, `${x} seconds`)),
      [`अंतर = ${tl} + ${br} = ${tot} मी (⚠ गाडीची लांबीही)|distance = train + bridge = ${tot} m`, `${v} किमी/तास × 5/18 = ${ms} मी/से → ${tot} ÷ ${ms} = ${t}|${ms} m/s → ${t} s`]); }];
  GA.ga_kmhm = ['सव्वा/साडे/पावणे: किमी, हेक्टोमीटर, मीटर|Quarter words with km and hm', R => {
    const fr = [[0.25, 'सव्वा', 'and a quarter'], [0.5, 'साडे', 'and a half'], [-0.25, 'पावणे', 'less a quarter']], a = R.ri(3, 9), b = R.ri(2, 9), [fa, wa, ea] = R.pick(fr), [fb, wb, eb] = R.pick(fr), km = (a + fa) * 1000, hm = (b + fb) * 100, rest = km - hm; if (rest <= 0) return null;
    const nm = (n, f, w) => (f < 0 ? `${w}${MRN[n]}` : `${w}${MRN[n]}`);
    return G(R, `${nm(a, fa, wa)} किमी लांबीच्या रस्त्याचे काम करायचे आहे. त्यापैकी ${nm(b, fb, wb)} हेक्टोमीटर रस्त्याचे काम पूर्ण झाले, तर अजून किती मीटर काम बाकी आहे?`, `A road of ${a} km ${ea} is to be built; ${b} hm ${eb} is done. How many metres are left?`, LNG(`${rest} मी`, `${rest} m`), [rest + 50, rest - 50, km - hm * 10 > 0 ? km - hm * 10 : rest + 200, rest + 100].map(v => LNG(`${v} मी`, `${v} m`)),
      [`${nm(a, fa, wa)} किमी = ${km} मी · ${nm(b, fb, wb)} हेक्टोमीटर = ${hm} मी|${km} m and ${hm} m`, `${km} − ${hm} = ${rest}`, '⚡ सव्वा +¼, साडे +½, पावणे −¼; हेक्टो = 100|⚡ quarter words; hecto = 100']); }];
  GA.ga_duration = ['पावणे/सव्वा/साडे: कालावधी|Duration with quarter words', R => {
    const s = R.ri(26, 46), e = R.ri(48, 70), d = e - s; if (d < 8 || d > 52) return null; const [sm, se] = hWord(s), [em, ee] = hWord(e), dw = hWord(d, true);
    const W = [d - 1, d + 1, d + 2, d - 2].filter(x => x > 3).map(x => hWord(x, true));
    return G(R, `सकाळी ${sm} वाजता सुरू झालेला सामना त्याच दिवशी दुपारी ${em} वाजता संपला, तर सामना किती वेळ चालू होता?`.replace('वाजता वाजता', 'वाजता'), `A match started at ${se} in the morning and ended at ${ee} in the afternoon. How long did it last?`, LNG(dw[0], dw[1]), W.map(w => LNG(w[0], w[1])),
      [`${Math.floor(s / 4)}:${String(s % 4 * 15).padStart(2, '0')} ते ${Math.floor(e / 4)}:${String(e % 4 * 15).padStart(2, '0')}|${Math.floor(s / 4)}:${String(s % 4 * 15).padStart(2, '0')} to ${Math.floor(e / 4)}:${String(e % 4 * 15).padStart(2, '0')}`, `फरक = ${Math.floor(d / 4)} तास ${d % 4 * 15} मिनिटे = ${dw[0]}|${Math.floor(d / 4)} h ${d % 4 * 15} min`]); }];
  const MD = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], doy = (m, d, leap) => MD.slice(0, m - 1).reduce((a, b) => a + b, 0) + d + (leap && m > 2 ? 1 : 0);
  const FEST = [['प्रजासत्ताक दिन', 'Republic Day', 1, 26], ['महाराष्ट्र दिन', 'Maharashtra Day', 5, 1], ['लोकमान्य टिळक पुण्यतिथी', 'Tilak\'s death anniversary', 8, 1], ['स्वातंत्र्यदिन', 'Independence Day', 8, 15], ['शिक्षक दिन', 'Teachers\' Day', 9, 5], ['गांधी जयंती', 'Gandhi Jayanti', 10, 2], ['बालदिन', 'Children\'s Day', 11, 14]];
  GA.ga_day = ['एका दिनाच्या वारावरून दुसऱ्या दिनाचा वार|Weekday of one day from another', R => {
    const y = R.pick([2011, 2012, 2014, 2016, 2017, 2019, 2020, 2021, 2024, 2025]), leap = y % 4 === 0, [A, B] = R.shuffle(FEST).slice(0, 2), w = R.ri(0, 6), dd = doy(B[2], B[3], leap) - doy(A[2], A[3], leap), a = w + dd;
    return G(R, `${y} साली ${A[0]} ${dW(w)}${S.lang === 'en' ? '' : 'ी'} होता, तर त्याच वर्षातील ${B[0]} कोणत्या वारी?`, `In ${y}, ${A[1]} fell on a ${dW(w)}. On which day did ${B[1]} fall that year?`, dW(a), [dW(a + 1), dW(a - 1), dW(a + 2), dW(w)],
      [`${A[0]} (${A[3]}/${A[2]}) → ${B[0]} (${B[3]}/${B[2]}) = ${Math.abs(dd)} दिवस ${dd >= 0 ? 'पुढे' : 'मागे'}${leap ? ' (लीप वर्ष!)' : ''}|${Math.abs(dd)} days ${dd >= 0 ? 'ahead' : 'back'}${leap ? ' (leap year!)' : ''}`, `${Math.abs(dd)} ÷ 7 = बाकी ${Math.abs(dd) % 7} → ${dW(w)} ${dd >= 0 ? '+' : '−'} ${Math.abs(dd) % 7} = ${dW(a)}|remainder ${Math.abs(dd) % 7}`]); }];
  GA.ga_rope = ['दुपदरी (टोके जुळवलेली) दोरी कापणे|Cutting a doubled, joined rope', R => {
    const p = R.pick([1.5, 1.75, 2, 2.5, 3, 3.5]), n = 2 * R.ri(2, 6) + 1, L = p * n, c = (n - 1) / 2;
    if (R.r() < 0.5) return G(R, `प्रत्येकी ${p} मी समान मापाचे तुकडे करण्यासाठी ${L} मी लांबीच्या दोरीची दोन्ही टोके जुळविली; तर त्या दुपदरी दोरीला किती ठिकाणी कापावे लागेल?`, `To cut pieces of ${p} m, the ends of a ${L} m rope are joined. At how many places must the doubled rope be cut?`, c, [n, n - 1, c + 1, c - 1 || n + 1],
      [`तुकडे = ${L} ÷ ${p} = ${n}|pieces = ${n}`, `⚡ काप = (तुकडे − 1) ÷ 2 = ${c}|⚡ cuts = (pieces − 1) ÷ 2`]);
    return G(R, `समान तुकडे करण्यासाठी ${L} मी दोरीची दोन्ही टोके जुळविली व त्या दुपदरी दोरीला ${c} ठिकाणी कापले, तर प्रत्येक तुकड्याची लांबी किती?`, `The ends of a ${L} m rope are joined and the doubled rope is cut at ${c} places. How long is each piece?`, LNG(`${p} मी`, `${p} m`), [L / (2 * c), L / c, L / (c + 1), p * 2].map(x => +x.toFixed(2)).filter(x => x !== p).map(x => LNG(`${x} मी`, `${x} m`)),
      [`⚡ तुकडे = 2 × काप + 1 = ${n}|⚡ pieces = 2 × cuts + 1`, `${L} ÷ ${n} = ${p}`]); }];
  GA.ga_unitMax = ['वेगवेगळ्या एककांतील अंतरांची तुलना|Comparing lengths in mixed units', R => {
    const U = [['किमी', 'km', 1000], ['हेक्टो मी.', 'hm', 100], ['डेका मी.', 'dam', 10], ['मी.', 'm', 1], ['डेसि. मी.', 'dm', 0.1]], vals = R.shuffle([...Array(4)].map(() => R.ri(700, 12000))), us = R.shuffle(U).slice(0, 4), big = R.r() < 0.6;
    const opts = vals.map((v, i) => [`${+(v / us[i][2]).toFixed(2)} ${LNG(us[i][0], us[i][1])}`, v]), best = opts.reduce((a, b) => (big ? b[1] > a[1] : b[1] < a[1]) ? b : a);
    return G(R, `एका धावण्याच्या शर्यतीत चार स्पर्धकांनी पूर्ण केलेले अंतर पर्यायांत दिले आहे. त्यातील सर्वात ${big ? 'जास्त' : 'कमी'} अंतर कोणते?`, `Four runners covered the distances below. Which is the ${big ? 'longest' : 'shortest'}?`, best[0], opts.filter(o => o !== best).map(o => o[0]),
      [`सगळे मीटरमध्ये: ${opts.map(o => o[1]).join(' · ')}|all in metres`, '⚡ किलो 1000 · हेक्टो 100 · डेका 10 · डेसि 1/10|⚡ kilo 1000 · hecto 100 · deca 10 · deci 1/10']); }];
  GA.ga_decHr = ['दशांश तास → मिनिटे (2.15 तास ≠ 2 तास 15 मि)|Decimal hours to minutes', R => {
    const a = R.pick([1.15, 2.15, 1.45, 2.25, 1.35, 3.15, 2.45, 1.75]), b = R.pick([1.5, 1.2, 2.5, 0.75, 1.25]), n = R.pick([5, 7]), na = Math.ceil(n / 2), nb = Math.floor(n / 2), h = na * a + nb * b, m = Math.round(h * 60);
    return G(R, `सविताने सोमवारी ${a} तास व मंगळवारी ${b} तास असा एकाआड एक एकूण ${n} दिवस अभ्यास केला, तर एकूण किती मिनिटे अभ्यास झाला?`, `Savita studied ${a} hours on Monday and ${b} hours on Tuesday, alternately, for ${n} days. How many minutes in all?`, m, [Math.floor(h) * 60 + Math.round((h % 1) * 100), m + 18, m - 12, Math.round(h * 100)].filter(x => x !== m),
      [`${na} × ${a} + ${nb} × ${b} = ${+h.toFixed(2)} तास|= ${+h.toFixed(2)} hours`, `× 60 = ${m} मिनिटे|× 60 = ${m} min`, `⚠ ${a} तास = ${Math.round(a * 60)} मिनिटे, "${Math.floor(a)} तास ${Math.round((a % 1) * 100)} मि" नव्हे|⚠ decimal, not h:min`]); }];
  GA.ga_circ = ['वर्तुळ: स्पर्शिका-कोन, विशालकंस, जीवा-त्रिज्या|Circle: tangents, arcs, chords', R => {
    const v = R.ri(0, 2);
    if (v === 0) { const x = R.ri(30, 110), a = 180 - x; return GF(G(R, `O केंद्र असलेले वर्तुळ ∠ADB च्या बाजूंना A व B मध्ये स्पर्श करते. m∠ADB = ${x}° असेल, तर m∠AOB = किती?`, `A circle with centre O touches the arms of ∠ADB at A and B. If m∠ADB = ${x}°, find m∠AOB.`, `${a}°`, [`${x}°`, `${360 - a}°`, `${a + 10}°`, `${90 - x / 2}°`],
      ['स्पर्शिका ⟂ त्रिज्या → दोन कोन 90°|tangent ⟂ radius', `⚡ ∠AOB = 180° − ${x}° = ${a}°`]), FG.tangents(x, false), FG.tangents(x, true)); }
    if (v === 1) { const x = R.ri(40, 170), a = 360 - x; return GF(G(R, `एका वर्तुळाच्या केंद्रीय कोनाचे माप ${x}° आहे, तर त्या कोनाच्या संगत विशालकंसाचे माप किती?`, `A central angle is ${x}°. What is its major arc?`, `${a}°`, [`${180 - x > 0 ? 180 - x : x / 2}°`, `${x}°`, `${a - 10}°`, `${2 * x}°`], [`लघुकंस = ${x}°|minor arc ${x}°`, `विशालकंस = 360° − ${x}° = ${a}°`]), '', FG.majorArc(x)); }
    const [h, d, r] = R.pick([[8, 6, 10], [12, 5, 13], [15, 8, 17], [12, 9, 15], [16, 12, 20], [24, 7, 25]]);
    return GF(G(R, `O केंद्र असलेल्या वर्तुळातील ${2 * h} सेमी लांबीची जीवा केंद्रापासून ${d} सेमी अंतरावर आहे, तर त्रिज्या किती?`, `A chord of ${2 * h} cm is ${d} cm from the centre. Find the radius.`, LNG(`${r} सेमी`, `${r} cm`), [h, 2 * h, d + h, r + 2].map(x => LNG(`${x} सेमी`, `${x} cm`)), [`लंब जीवेला दुभागतो → अर्धी जीवा ${h}|half-chord ${h}`, `r² = ${h}² + ${d}² → r = ${r}`]), '', FG.chord(h, d, r)); }];
  GA.ga_comp = ['कोटिकोन-पूरककोन|Complementary and supplementary', R => {
    if (R.r() < 0.5) { const x = R.ri(15, 80), s = 270 - 2 * x; return G(R, `एका कोनाचा पूरककोन आणि कोटिकोन यांच्या मापांची बेरीज ${s}° आहे, तर त्या कोनाचे माप किती?`, `The supplement and the complement of an angle add to ${s}°. Find the angle.`, `${x}°`, [`${x + 5}°`, `${x - 5}°`, `${90 - x}°`, `${180 - x}°`], [`(180 − x) + (90 − x) = ${s} → 270 − 2x = ${s} → x = ${x}`]); }
    const c = R.ri(10, 80); return G(R, `एका कोनाचा कोटिकोन ${c}° मापाचा आहे, तर त्याच्या पूरककोनाचे माप किती?`, `The complement of an angle is ${c}°. What is its supplement?`, `${90 + c}°`, [`${90 - c}°`, `${180 - c}°`, `${c + 45}°`], [`कोन = ${90 - c}° → पूरककोन ${90 + c}°|angle ${90 - c}° → supplement ${90 + c}°`, '⚡ पूरककोन = कोटिकोन + 90°|⚡ supplement = complement + 90°']); }];
  GA.ga_points = ['वर्तुळावरील बिंदू जोडणे|Joining points on a circle', R => {
    const n = R.ri(5, 10), k = R.ri(0, 3), all = n * (n - 1) / 2, a = all - k, labs = 'ABCDEFGHIJ'.slice(0, n).split(''), pairs = []; while (pairs.length < k) { const i = R.ri(0, n - 1), j = R.ri(0, n - 1); if (i !== j && !pairs.some(([p, q]) => (p === i && q === j) || (p === j && q === i))) pairs.push([i, j]); }
    return GF(G(R, `आकृतीतील वर्तुळावरील ${n} बिंदू परस्परांशी एकेकदा जोडायचे आहेत. ${k ? `${k} रेषाखंड आधीच काढलेले आहेत, तर आणखी जास्तीत जास्त किती` : 'तर एकूण किती'} रेषाखंड काढावे लागतील?`, `The ${n} points on the circle in the figure are to be joined in pairs. ${k ? `${k} segments are already drawn. How many more` : 'How many segments'} are needed?`, a, [all + (k ? 0 : n), n * (n - 1) - k, a + n, a - 1].filter(x => x !== a && x > 0),
      [`⚡ n(n − 1) ÷ 2 = ${n} × ${n - 1} ÷ 2 = ${all}`, k ? `${all} − ${k} = ${a}` : `= ${a}`]), FG.pointsOnCircle(labs, pairs, false), FG.pointsOnCircle(labs, pairs, true)); }];
  GA.ga_clockW = ['घड्याळ: शब्दांतील वेळ → कोन|Clock angle from time in words', R => {
    const q = R.ri(4, 47); if (q % 4 === 0) return null; const H = Math.floor(q / 4) % 12, M = q % 4 * 15, raw = Math.abs(30 * H - 5.5 * M), a = Math.min(raw, 360 - raw), [w, we] = hWord(q + 4 * 12);
    return GF(G(R, `${w.replace(/ वाजता$/, "")} वाजता घड्याळातील तासकाटा व मिनिटकाटा यांमध्ये किती अंशाचा कोन होईल?`, `What is the angle between the hands at ${we}?`, `${a}°`, [`${360 - a}°`, `${a + 7.5}°`, `${Math.abs(30 * H - 6 * M)}°`, `${a - 15}°`].filter(x => x !== `${a}°`),
      [`${w} = ${H || 12}:${String(M).padStart(2, '0')}|${we} = ${H || 12}:${String(M).padStart(2, '0')}`, `⚡ 30 × ${H} − 5.5 × ${M} → ${raw}° → लहान कोन ${a}°|⚡ 30H − 5.5M → ${raw}° → ${a}°`]), '', FG.clock(H || 12, M, true)); }];
  GA.ga_rightCnt = ['काटकोन किती वेळा होतो|How many right angles in a time span', R => {
    const cnt = (h1, h2) => { let c = 0; for (let h = h1; h < h2; h++) for (const t of [90, -90, 270, -270]) { const M = (30 * (h % 12) - t) / 5.5; if (M >= 0 && M < 60) c++; } return c; };
    const a1 = R.ri(1, 7), a2 = a1 + R.ri(2, 4), b1 = R.ri(1, 9), b2 = b1 + R.ri(1, 3); if (a2 > 12 || b2 > 12) return null; const x = cnt(a1, a2), y = cnt(b1, b2), d = x - y; if (d <= 0) return null;
    return G(R, `घड्याळात ${a1} ते ${a2} वाजेपर्यंत होणाऱ्या काटकोनांची संख्या ${b1} ते ${b2} वाजेपर्यंतच्या काटकोनांच्या संख्येपेक्षा कितीने जास्त?`, `How many more right angles form between ${a1} and ${a2} o'clock than between ${b1} and ${b2} o'clock?`, d, [d + 1, d - 1 || d + 2, 2 * (a2 - a1) - 2 * (b2 - b1) === d ? d + 3 : 2 * (a2 - a1) - 2 * (b2 - b1), d + 2].filter(v => v !== d && v > 0),
      ['⚡ दर तासाला 2 काटकोन; पण 3 व 9 वाजता दोघांची एकच वेळ → 2–4 व 8–10 या तासांत 3, बाकी 2 मध्ये एक कमी|⚡ 2 per hour, but around 3 and 9 two of them meet at the hour', `${a1}–${a2}: ${x} · ${b1}–${b2}: ${y} → ${d}`]); }];
  GA.ga_mirror = ['समान कोन असलेल्या वेळा (विसंगत जोडी)|Times with equal angles (odd pair)', R => {
    const pair = () => { const h = R.ri(1, 10), m = 5 * R.ri(1, 11); return [h, m, 11 - h, 60 - m]; }, t = x => `${x[0]}:${String(x[1]).padStart(2, '0')} ${LNG('आणि', 'and')} ${x[2]}:${String(x[3]).padStart(2, '0')}`;
    const good = [pair(), pair(), pair()], b = pair(), bad = [b[0], b[1], b[2] === 11 ? 10 : b[2] + 1, b[3]];
    return G(R, 'खालील पर्यायांतील दोन्ही वेळांत घड्याळाच्या काट्यांमधील कोन एकरूप आहेत. त्यातील विसंगत पर्याय कोणता?', 'In each option the two times show equal angles between the hands. Which option does not fit?', t(bad), good.map(t),
      ['⚡ आरशातील जोडी: तास + तास = 11 आणि मिनिटे + मिनिटे = 60|⚡ hours add to 11, minutes add to 60', `${bad[0]}:${String(bad[1]).padStart(2, '0')} ची जोडी ${11 - bad[0]}:${String(60 - bad[1]).padStart(2, '0')}|its true pair is ${11 - bad[0]}:${String(60 - bad[1]).padStart(2, '0')}`]); }];
  GA.ga_tri3 = ['त्रिकोण होऊ शकतो का?|Can the sides form a triangle?', R => {
    const ok = () => { const a = R.ri(3, 30), b = R.ri(3, 30), c = R.ri(Math.abs(a - b) + 1, a + b - 1); return [a, b, c]; }, s = R.pick([1, 10, 0.1]), f = x => `(${x.map(v => +(v * s).toFixed(1)).join(', ')})`;
    const a = R.ri(3, 20), b = R.ri(3, 20), bad = [a, b, a + b + R.ri(1, 15)];
    return G(R, 'खालीलपैकी कोणत्या बाजूंच्या संचाने त्रिकोण रचना करता येणार नाही?', 'Which set of sides can NOT form a triangle?', f(R.shuffle(bad)), [ok(), ok(), ok()].map(f), ['⚡ दोन लहान बाजूंची बेरीज > सर्वांत मोठी बाजू|⚡ two smaller sides must add to more than the largest', `${+(a * s).toFixed(1)} + ${+(b * s).toFixed(1)} = ${+((a + b) * s).toFixed(1)} < ${+(bad[2] * s).toFixed(1)}`]); }];
  GA.ga_sqCircle = ['वर्तुळातील चौरस (परिघावरून बाजू)|Square in a circle (side from circumference)', R => {
    const r = 7 * R.ri(1, 6), C = 44 * r / 7, rounds = R.pick([1, 4]), wire = C * rounds;
    return GF(G(R, rounds === 1 ? `${C} सेमी परिघ असणाऱ्या वर्तुळावरील चार बिंदू जोडून तयार झालेल्या चौरसाची बाजू किती सेमी?` : `एका वर्तुळाकृती बागेला चारपदरी कुंपणासाठी ${wire} मी तार लागली. बागेच्या कडेने समान अंतरावर चार खांब आहेत, तर लगतच्या दोन खांबांतील अंतर किती?`,
      rounds === 1 ? `Four points on a circle of circumference ${C} cm form a square. Find its side.` : `${wire} m of wire makes 4 rounds of a circular garden. Four poles stand at equal gaps on the edge. How far apart are neighbouring poles?`, `${r}√2`, [`${r}`, `${2 * r}√2`, `${r / 7 * 11}√2`, `${2 * r}`],
      [`${rounds > 1 ? `परीघ = ${wire} ÷ 4 = ${C} → ` : ''}2πr = ${C} → r = ${r}|r = ${r}`, `चौरसाचा कर्ण = व्यास ${2 * r} → बाजू = ${2 * r} ÷ √2 = ${r}√2|side = ${r}√2`]), '', FG.rectInCircle(1, 1, true, { d: `कर्ण = व्यास = ${2 * r}`, solTxt: `बाजू = ${2 * r} ÷ √2 = ${r}√2` })); }];
  GA.ga_pits = ['जागेतून खड्डे वजा|Field area less pits', R => {
    const l = R.ri(8, 30), b = R.ri(5, l - 1), s = R.pick([1, 1.5, 2, 0.5]), k = R.ri(2, 6), a = +(l * b - k * s * s).toFixed(2);
    return G(R, `${l} मी लांब व ${b} मी रुंद आयताकृती जागेत ${s} मी बाजूचे ${k} घनाकृती खड्डे खणले, तर उरलेल्या जागेचे क्षेत्रफळ किती?`, `${k} cube-shaped pits of side ${s} m are dug in a ${l} m × ${b} m field. What is the area of the remaining field?`, LNG(`${a} चौ.मी.`, `${a} sq.m`), [l * b - k * s, l * b - k * s ** 3, k * s * s, l * b].map(x => +x.toFixed(2)).filter(x => x !== a).map(x => LNG(`${x} चौ.मी.`, `${x} sq.m`)),
      [`जागा ${l * b}; एका खड्ड्याचा वरचा चौरस ${s * s}|field ${l * b}; one pit top ${s * s}`, `${l * b} − ${k} × ${s * s} = ${a} (⚠ घनफळ नव्हे, फक्त वरचे क्षेत्रफळ)|area, not volume`]); }];
  GA.ga_trees = ['दुतर्फा झाडे/फलक|Trees or boards on both sides', R => {
    const g = R.pick([5, 6.4, 8, 10, 12.5, 20, 25, 50]), gaps = R.ri(40, 400), L = g * gaps; if (L !== Math.round(L)) return null; const per = gaps + 1;
    if (R.r() < 0.5) return G(R, `एका रस्त्याची लांबी ${Math.floor(L / 1000) ? `${Math.floor(L / 1000)} किमी ` : ''}${L % 1000} मी आहे. कडेने प्रत्येकी ${g} मी अंतरावर झाडे लावायची आहेत, तर दुतर्फा लावण्यासाठी जास्तीत जास्त किती झाडे?`, `A road is ${L} m long. Trees are planted every ${g} m. How many trees are needed on both sides?`, 2 * per, [2 * gaps, per, 2 * gaps - 2, 2 * per + 2],
      [`अंतरे = ${L} ÷ ${g} = ${gaps}|gaps ${gaps}`, `एका बाजूला ${per} (अंतरे + 1) → दुतर्फा ${2 * per}|one side ${per} → both ${2 * per}`]);
    return G(R, `${L / 1000} किमी लांबीच्या रस्त्यावर समान अंतरावर दुतर्फा फलक लावले. फलकांची एकूण संख्या ${2 * per} असेल, तर एकाच बाजूच्या दोन लगतच्या फलकांतील अंतर किती?`, `Boards stand at equal gaps on both sides of a ${L / 1000} km road, ${2 * per} in all. What is the gap between neighbouring boards on one side?`, LNG(`${g} मी.`, `${g} m`), [L / per, L / (2 * per), g / 2, g * 2].map(x => +x.toFixed(2)).filter(x => x !== g).map(x => LNG(`${x} मी.`, `${x} m`)),
      [`एका बाजूला ${per} फलक → ${gaps} अंतरे|${per} boards → ${gaps} gaps`, `${L} ÷ ${gaps} = ${g}`]); }];
  GA.ga_scale = ['आयताची बाजू बदलल्यास क्षेत्रफळ|Area when sides change', R => {
    const [fa, fs0, fb, fsb0] = R.pick([[3 / 4, '3/4', 3 / 2, '3/2'], [2, 'दुप्पट|double', 1.5, 'दीडपट|1½ times'], [1.5, 'दीडपट|1½ times', 0.5, 'निम्मी|half'], [5 / 4, 'सव्वापट|1¼ times', 4 / 5, '4/5']]), fs = L2(fs0), fsb = L2(fsb0), A = 8 * R.ri(10, 60), a = A * fa * fb; if (a !== Math.round(a)) return null;
    return G(R, `एका आयताचे क्षेत्रफळ ${A} चौसेमी आहे. त्याची रुंदी ${fs} व लांबी ${fsb} केली, तर नवे क्षेत्रफळ किती?`, `A rectangle has area ${A} sq.cm. Its breadth is made ${fs} and its length ${fsb}. What is the new area?`, a, [A, A * fa, A * fb, a + A / 8].filter(x => x !== a),
      [`⚡ नवे क्षेत्रफळ = जुने × ${fs} × ${fsb} = ${a}|⚡ new = old × both factors`, '(लांबी-रुंदी काढायची गरज नाही)|(no need to find the sides)']); }];
  GA.ga_flags = ['आयत कर्णांवर कापून पताका|Rectangle cut on its diagonals', R => {
    const [w, l, d] = R.pick([[9, 40, 41], [10, 24, 26], [16, 30, 34], [12, 16, 20], [6, 8, 10], [18, 24, 30]]), big = R.r() < 0.5, p = (big ? l : w) + d;
    return GF(G(R, `${w} सेमी × ${l} सेमी आयताकृती कागद दोन्ही कर्णांवर कापून चार पताका केल्या, तर दोन ${big ? 'मोठ्या' : 'लहान'} पताकांची एकूण परिमिती किती सेमी?`, `A ${w} cm × ${l} cm paper is cut along both diagonals into four flags. What is the total perimeter of the two ${big ? 'big' : 'small'} flags?`, 2 * p, [p, 2 * ((big ? w : l) + d), 2 * (w + l + d), 2 * p + d].filter(x => x !== 2 * p),
      [`कर्ण = √(${w}² + ${l}²) = ${d} → अर्धा ${d / 2}|diagonal ${d} → half ${d / 2}`, `${big ? 'मोठी' : 'लहान'} पताका = ${big ? l : w} + ${d / 2} + ${d / 2} = ${p} → दोन ${2 * p}|one flag ${p} → two ${2 * p}`]), '', FG.flags(w, l, big)); }];
  GA.ga_rectCirc = ['वर्तुळातील आयत|Rectangle inside a circle', R => {
    const k = R.pick([7, 14]), [p, q, h] = R.pick([[3, 4, 5], [6, 8, 10]]), l = q * k, b = p * k, D = h * k, r = D / 2; if ((r * 2) % 7) return null; const C = 22 / 7 * r * r, a = +(C - l * b).toFixed(2);
    const SF2 = FG.rectInCircle(l, b, true, { top: `${l} मी.`, d: `कर्ण = व्यास = ${D}` });
    if (R.r() < 0.5) return GF(G(R, `एका वर्तुळाकृती बागेत ${l} मी लांब व ${b} मी रुंद आयताकृती मैदान असून त्याचे चारही शिरोबिंदू परिघावर आहेत. मैदान वगळता उरलेल्या बागेचे क्षेत्रफळ किती चौ.मी.?`, `A ${l} m × ${b} m field lies in a circular garden with all four corners on the circle. What is the area of the garden outside the field?`, a, [+C.toFixed(2), l * b, +(C - l * b / 2).toFixed(2), +(a + 100).toFixed(2)],
      [`आयताचा कर्ण = व्यास = ${D} → r = ${r}|diagonal = diameter ${D}`, `वर्तुळ ${+C.toFixed(2)} − मैदान ${l * b} = ${a}`]), FG.rectInCircle(l, b, false, { top: `${l} मी.` }), SF2);
    return GF(G(R, `एका वर्तुळाकृती बागेचे क्षेत्रफळ ${+C.toFixed(2)} चौ.मी. असून तिच्यात ${l} मी लांबीचे आयताकृती मैदान आहे; मैदानाचे चारही शिरोबिंदू परिघावर आहेत. मैदानाची रुंदी किती?`, `A circular garden of area ${+C.toFixed(2)} sq.m has a field of length ${l} m with all corners on the circle. Find the breadth.`, LNG(`${b} मी.`, `${b} m`), [b + 6, b - 4, D - l, r].filter(x => x !== b).map(x => LNG(`${x} मी.`, `${x} m`)),
      [`πr² = ${+C.toFixed(2)} → r = ${r}, व्यास ${D}|r = ${r}`, `रुंदी = √(${D}² − ${l}²) = ${b}|breadth = ${b}`]), '', SF2); }];
  GA.ga_prism = ['चिती/सूची: पृष्ठे, कडा, शिरोबिंदू|Prisms and pyramids: faces, edges, vertices', R => {
    const n = R.ri(3, 8), pyr = R.r() < 0.35, NM = ['', '', '', 'त्रिकोणी', 'चौकोनी', 'पंचकोनी', 'षट्कोनी', 'सप्तकोनी', 'अष्टकोनी'], NE = ['', '', '', 'triangular', 'square', 'pentagonal', 'hexagonal', 'heptagonal', 'octagonal'];
    const F = pyr ? n + 1 : n + 2, E = pyr ? 2 * n : 3 * n, V = pyr ? n + 1 : 2 * n, ask = R.pick([['कडा − शिरोबिंदू', 'edges − vertices', E - V], ['शिरोबिंदू − पृष्ठे', 'vertices − faces', V - F], ['कडा', 'edges', E], ['पृष्ठे + शिरोबिंदू', 'faces + vertices', F + V]]);
    if (ask[2] <= 0) return null;
    return G(R, `${NM[n]} ${pyr ? 'सूचीच्या (पिरॅमिड)' : 'चितीच्या (प्रिझम)'} ${ask[0]} = किती?`, `For a ${NE[n]} ${pyr ? 'pyramid' : 'prism'}, ${ask[1]} = ?`, ask[2], [ask[2] + 1, ask[2] + 2, ask[2] - 1 || ask[2] + 3, n].filter(x => x !== ask[2]),
      [pyr ? `n-कोनी सूची: पृष्ठे n + 1, कडा 2n, शिरोबिंदू n + 1|n-gonal pyramid: n + 1, 2n, n + 1` : `n-कोनी चिती: पृष्ठे n + 2, कडा 3n, शिरोबिंदू 2n|n-gonal prism: n + 2, 3n, 2n`, `n = ${n}: पृष्ठे ${F}, कडा ${E}, शिरोबिंदू ${V}|faces ${F}, edges ${E}, vertices ${V}`, '⚡ तपासा: F + V − E = 2|⚡ check F + V − E = 2']); }];
  GA.ga_paint = ['पेटी रंगवण्याचा खर्च (सेमी → मी)|Painting a box (cm to m)', R => {
    const l = 30 * R.ri(2, 6), b = 30 * R.ri(2, 5), h = 30 * R.ri(1, 4), rate = R.pick([20, 25, 30, 40, 50]), noBot = R.r() < 0.4, A = (2 * (l * b + b * h + l * h) - (noBot ? l * b : 0)) / 10000, c = +(A * rate).toFixed(2);
    return G(R, `${l} सेमी × ${b} सेमी × ${h} सेमी मापाच्या इष्टिकाचिती पेटीला ${noBot ? 'खालचा पृष्ठभाग वगळून ' : ''}बाहेरून रंग देण्यासाठी ₹ ${rate} प्रति चौ.मी. दराने किती खर्च येईल?`, `A ${l} cm × ${b} cm × ${h} cm box is painted outside${noBot ? ' except the bottom' : ''} at ₹ ${rate} per sq.m. What is the cost?`, `₹ ${c}`, [+(c * 1.1).toFixed(2), +((2 * (l * b + b * h + l * h) / 10000) * rate).toFixed(2), +(l * b * h / 1e6 * rate).toFixed(2), +(c + rate).toFixed(2)].filter(x => x !== c).map(x => `₹ ${x}`),
      [`आधी मीटरमध्ये: ${l / 100}, ${b / 100}, ${h / 100}|to metres first`, `पृष्ठफळ = ${noBot ? '2(lb + bh + lh) − lb' : '2(lb + bh + lh)'} = ${+A.toFixed(4)} चौ.मी.|surface ${+A.toFixed(4)} sq.m`, `× ${rate} = ₹ ${c}`]); }];
  GA.ga_net = ['घडण: समोरासमोरची पृष्ठे|Net: opposite faces', R => {
    const L = R.shuffle(['A', 'B', 'C', 'D', 'E', 'F']), row = L.slice(0, 4), up = R.ri(0, 3), dn = R.ri(0, 3), top = L[4], bot = L[5], opp = { [row[0]]: row[2], [row[2]]: row[0], [row[1]]: row[3], [row[3]]: row[1], [top]: bot, [bot]: top }, x = R.pick(L);
    const NF = sol => FG.net({ row, up: top, upAt: up, down: bot, downAt: dn, sol, pairs: [[row[0], row[2]], [row[1], row[3]], [top, bot]] });
    return GF(G(R, `आकृतीतील घडणीत ${row.join(', ')} ही चार पृष्ठे एका ओळीत असून ${top} हे ${row[up]} च्या वर व ${bot} हे ${row[dn]} च्या खाली आहे. पेटी तयार केल्यास '${x}' च्या विरुद्ध पृष्ठावर कोणते अक्षर?`, `In a net, ${row.join(', ')} are in a row, ${top} is above ${row[up]} and ${bot} is below ${row[dn]}. Which letter is opposite '${x}'?`, opp[x], L.filter(y => y !== x && y !== opp[x]),
      ['⚡ ओळीत एक सोडून पुढचे समोरासमोर (1–3, 2–4); ओळीबाहेरचे दोन (वर-खाली) समोरासमोर|⚡ in a row, faces one apart are opposite; the two off the row face each other', `${x} ↔ ${opp[x]}`]), NF(false), NF(true)); }];
  GA.ga_tank = ['वृत्तचिती टाकी भरणे|Filling a cylindrical tank', R => {
    const r = R.pick([0.7, 1.4, 0.35]), h = R.pick([1, 2, 3]), V = Math.round(22 / 7 * r * r * h * 1000), b = R.pick([4, 5, 8, 10]), k = R.ri(1, b - 2), left = V * (b - k) / b; if (left !== Math.round(left)) return null;
    return G(R, `${h} मी उंच व ${r * 100} सेमी त्रिज्येची वृत्तचिती टाकी एका नळाने ठरावीक वेळात 1/${b} भाग भरते. असे ${k} वेळा भरल्यानंतर उरलेल्या भागात किती लिटर पाणी मावेल?`, `A cylindrical tank (height ${h} m, radius ${r * 100} cm) fills 1/${b} in each turn. After ${k} turns, how many litres more will it hold?`, left, [V * k / b, V, left + V / b, left - V / b].filter(x => x !== left && x > 0),
      [`घनफळ = πr²h = ${V / 1000} मी³ = ${V} लिटर|${V} L`, `भरले ${k}/${b} → उरले ${b - k}/${b} × ${V} = ${left}|left ${left} L`]); }];
  GA.ga_table = ['तक्त्यावरील प्रश्नसंच (IBPS शैली)|Data table set (IBPS style)', R => {
    const n = 4, st0 = R.ri(0, 1), D = [['सोमवार', 'Monday'], ['मंगळवार', 'Tuesday'], ['बुधवार', 'Wednesday'], ['गुरुवार', 'Thursday'], ['शुक्रवार', 'Friday']].slice(st0, st0 + n), mx = D.map(() => 5 * R.ri(5, 9)), mn = mx.map(x => x - 5 * R.ri(1, 4));
    const v = R.ri(0, 2), dif = mx.map((x, i) => x - mn[i]), tab = LNG('खालील स्तंभालेखात', 'The bar graph shows'); const BF = (sol, hl = []) => FG.bars({ cats: D.map(d => LNG(...d)), series: [{ name: LNG('कमाल', 'Max'), vals: mx, fill: '#d1d5db' }, { name: LNG('किमान', 'Min'), vals: mn, fill: 'url(#hh)' }], scale: LNG('प्रमाण: 1 सेमी = 5° से.', 'Scale: 1 cm = 5°C'), ylab: LNG('तापमान (° से.)', 'Temperature (°C)'), sol, hl });
    if (v === 0) { const best = dif.indexOf(Math.max(...dif)); if (dif.filter(x => x === dif[best]).length > 1) return null;
      return GF(G(R, `${tab} चार दिवसांचे कमाल व किमान तापमान दिले आहे. कमाल व किमान तापमानातील फरक कोणत्या दिवशी सर्वात जास्त?`, `${tab} the maximum and minimum temperatures of four days. On which day is the difference greatest?`, LNG(...D[best]), D.filter((_, i) => i !== best).map(d => LNG(...d)), [`फरक: ${dif.join(', ')}|differences ${dif.join(', ')}`]), BF(false), BF(true, [best])); }
    if (v === 1) { const a = dif.reduce((x, y) => x + y); return GF(G(R, `${tab} चार दिवसांचे कमाल व किमान तापमान दिले आहे. सर्व दिवसांच्या कमाल तापमानांची बेरीज व किमान तापमानांची बेरीज यांतील फरक किती?`, `${tab} the maximum and minimum temperatures of four days. What is the difference between the sum of maximums and the sum of minimums?`, `${a}°`, [`${mn.reduce((x, y) => x + y)}°`, `${mx.reduce((x, y) => x + y)}°`, `${a + 10}°`], ['⚡ बेरजांचा फरक = फरकांची बेरीज|⚡ difference of sums = sum of differences', `${dif.join(' + ')} = ${a}`]), BF(false), BF(true)); }
    const avg = mx.reduce((x, y) => x + y) / n, c = mx.filter(x => x > avg).length; if (mx.some(x => x === avg)) return null; const W = ['शून्य', 'एक', 'दोन', 'तीन', 'चार'], WE = ['none', 'one', 'two', 'three', 'four'];
    return GF(G(R, `${tab} चार दिवसांचे कमाल व किमान तापमान दिले आहे. किती दिवशी कमाल तापमान सरासरी कमाल तापमानापेक्षा जास्त आहे?`, `${tab} the maximum and minimum temperatures of four days. On how many days is the maximum above the average maximum?`, LNG(W[c], WE[c]), [0, 1, 2, 3, 4].filter(k => k !== c).map(k => LNG(W[k], WE[k])), [`सरासरी = ${avg}|average ${avg}`, `जास्त: ${mx.filter(x => x > avg).join(', ')}`]), BF(false), BF(true, mx.map((x, i) => (x > avg ? i : -1)).filter(i => i >= 0))); }];
  GA.ga_seriesSq = ['आकृतिबंध: वर्ग ± 1, क्रमवार गुणाकार|Patterns: squares ± 1, consecutive products', R => {
    if (R.r() < 0.5) { const s = R.ri(3, 5), arr = [...Array(7)].map((_, i) => (s + i) ** 2 + (i % 2 ? 1 : -1) * (s % 2 ? 1 : -1)), k = R.ri(2, 5), a = arr[k];
      return G(R, `आकृतिबंधात ? च्या जागी असणारी संख्या कोणती? ${arr.map((x, i) => i === k ? '?' : x).join(', ')}`, `Which number replaces ? : ${arr.map((x, i) => i === k ? '?' : x).join(', ')}`, a, [a + 1, a - 1, a + 2, (s + k) ** 2 === a ? a + 3 : (s + k) ** 2].filter(x => x !== a),
        [`वर्गसंख्यांच्या जवळ: ${arr.map((x, i) => `${(s + i) ** 2}${x > (s + i) ** 2 ? '+1' : '−1'}`).join(', ')}|near squares, ±1 in turn`]); }
    const P = [2, 3, 5, 7, 11, 13, 17], arr = P.slice(0, 6).map(p => p * (p - 1)), k = R.ri(2, 4), a = arr[k];
    return G(R, `खालील श्रेणीत ? च्या जागी असणारे पद कोणते? ${arr.map((x, i) => i === k ? '?' : x).join(', ')}`, `Find ? : ${arr.map((x, i) => i === k ? '?' : x).join(', ')}`, a, [a + 6, a - 6, a + 14, arr[k - 1] * 2].filter(x => x !== a), ['1 × 2, 2 × 3, 4 × 5, 6 × 7, 10 × 11, 12 × 13: मोठे अवयव मूळ संख्या|bigger factors are primes']); }];

  // ── आकृतीचे प्रश्न — पेपरसारखे प्रकार, पण आकृत्या आपल्या स्वतःच्या (owner 2026-12-07: "same fig nako").
  //    TET 2024 प्र. 103, 2013 प्र. 115 (त्रिकोण मोजा) · 2021 प्र. 112, 2017 प्र. 103, 2016 प्र. 114 (चौकोन मोजा) ·
  //    2013 प्र. 112 (समांतर रेषा-कोन) · 2014 प्र. 95, 107 (आयत-कर्ण, वर्तुळातील समभुज त्रिकोण). उत्तर code मोजतो (सूत्राने). ──
  const FK = (() => {
    const r2 = v => Math.round(v * 10) / 10, SF = 'font-family="Nirmala UI, Noto Sans Devanagari, Mangal, Arial, sans-serif"';
    const svg = (w, h, b) => `<svg class="qfig" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#fff"/>${b}</svg>`;
    const tx = (x, y, t, o = '') => `<text x="${r2(x)}" y="${r2(y)}" ${SF} text-anchor="middle" font-size="13" ${o}>${t}</text>`;
    const ln = (x1, y1, x2, y2, o = 'stroke="#222" stroke-width="2"') => `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" ${o}/>`;
    const note = (x, y, t, c = '#1f9d55') => tx(x, y, t, `fill="${c}" font-weight="700" paint-order="stroke" stroke="#fff" stroke-width="3"`);
    // त्रिकोण: शिरोबिंदूतून n रेषा पायाला, m आडव्या रेषा
    function fan(n, m, sol, hl) {
      const A = [150, 15], B = [25, 175], C = [275, 175], P = t => [B[0] + (C[0] - B[0]) * t, B[1]];
      let g = `<polygon points="${A.join(',')} ${B.join(',')} ${C.join(',')}" fill="none" stroke="#222" stroke-width="2"/>`;
      for (let i = 1; i <= n; i++) g += ln(...A, ...P(i / (n + 1)));
      for (let j = 1; j <= m; j++) { const t = j / (m + 1), y = A[1] + (B[1] - A[1]) * t, xl = A[0] + (B[0] - A[0]) * t, xr = A[0] + (C[0] - A[0]) * t; g += ln(xl, y, xr, y); }
      if (sol) g += hl ? `<polygon points="${A.join(',')} ${B.join(',')} ${P(1 / (n + 1)).join(',')}" fill="#fde68a" opacity="0.7" stroke="#b45309" stroke-width="2"/>` : '';
      return svg(300, sol ? 215 : 190, g + (sol ? note(150, 205, sol) : ''));
    }
    // चौकोन: a × b जाळी (आयत) किंवा समलंबाची पट्टी
    function grid(a, b, sol) {
      const x0 = 20, y0 = 15, W = 260, H = b > 1 ? 150 : 90; let g = `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="none" stroke="#222" stroke-width="2"/>`;
      for (let i = 1; i < a; i++) g += ln(x0 + W * i / a, y0, x0 + W * i / a, y0 + H);
      for (let j = 1; j < b; j++) g += ln(x0, y0 + H * j / b, x0 + W, y0 + H * j / b);
      return svg(300, y0 + H + (sol ? 40 : 15), g + (sol ? note(150, y0 + H + 28, sol) : ''));
    }
    function strip(k, sol) {
      const T0 = [70, 20], T1 = [230, 20], B0 = [20, 120], B1 = [280, 120];
      let g = `<polygon points="${T0.join(',')} ${T1.join(',')} ${B1.join(',')} ${B0.join(',')}" fill="none" stroke="#222" stroke-width="2"/>`;
      for (let i = 1; i <= k; i++) { const t = i / (k + 1); g += ln(T0[0] + (T1[0] - T0[0]) * t, 20, B0[0] + (B1[0] - B0[0]) * t, 120); }
      return svg(300, sol ? 160 : 135, g + (sol ? note(150, 150, sol) : ''));
    }
    // समांतर रेषा व छेदिका: 8 कोन; given कोनावर मूल्य, ask कोनावर a
    function parallel(x, gi, ai, sol) {
      const y1 = 55, y2 = 135, X1 = 175, X2 = 125, val = i => ([1, 2, 5, 6].includes(i) ? ([2, 6].includes(i) ? x : 180 - x) : ([3, 7].includes(i) ? x : 180 - x));
      const pos = { 1: [-20, -8], 2: [18, -8], 3: [-20, 18], 4: [18, 18] };
      let g = ln(20, y1, 290, y1) + ln(20, y2, 290, y2) + ln(205, 15, 95, 175) + tx(282, y1 - 6, 'm', 'font-size="12"') + tx(282, y2 - 6, 'n', 'font-size="12"') + tx(212, 22, 'l', 'font-size="12"');
      for (let i = 1; i <= 8; i++) { const [X, Y] = i <= 4 ? [X1, y1] : [X2, y2], [dx, dy] = pos[((i - 1) % 4) + 1];
        const t = sol ? `${val(i)}°` : i === gi ? `${x}°` : i === ai ? 'a' : '';
        if (t) g += tx(X + dx, Y + dy, t, `font-size="12" font-weight="700" fill="${sol ? (val(i) === x ? '#b45309' : '#2563eb') : '#222'}"`); }
      return svg(300, sol ? 205 : 185, g + (sol ? note(150, 198, `रेषा m ∥ n · पिवळे ${x}°, निळे ${180 - x}°`) : ''));
    }
    // आयत ABCD, कर्ण O मध्ये; ∠OAB = x
    function rectDiag(x, sol) {
      const t = Math.tan(x * Math.PI / 180), W = Math.min(240, 130 / t), H = W * t, A = [150 - W / 2, 160], B = [150 + W / 2, 160], C = [150 + W / 2, 160 - H], D = [150 - W / 2, 160 - H], O = [150, 160 - H / 2];
      let g = `<polygon points="${A.join(',')} ${B.join(',')} ${C.join(',')} ${D.join(',')}" fill="none" stroke="#222" stroke-width="2"/>` + ln(...A, ...C, 'stroke="#222" stroke-width="1.4"') + ln(...B, ...D, 'stroke="#222" stroke-width="1.4"')
        + tx(A[0] - 10, A[1] + 14, 'A') + tx(B[0] + 10, B[1] + 14, 'B') + tx(C[0] + 10, C[1] - 4, 'C') + tx(D[0] - 10, D[1] - 4, 'D') + tx(O[0], O[1] + 22, 'O') + tx(A[0] + W * 0.24, A[1] - 6, `${x}°`, 'font-size="12"');
      if (sol) g += note(B[0] - W * 0.24, B[1] - 6, `${x}°`, '#b45309') + note(O[0], O[1] + H * 0.32, `${180 - 2 * x}°`) + note(O[0] + W * 0.3, O[1] + 4, `${2 * x}°`, '#2563eb') + note(150, 190, `OA = OB → ∠OBA = ${x}°`) + note(150, 207, `∠AOB = 180° − 2 × ${x}° = ${180 - 2 * x}°`);
      return svg(300, sol ? 215 : 180, g);
    }
    // वर्तुळातील समभुज त्रिकोण ABC; E लघुकंस BC वर, D विशालकंसावर
    function eqTri(sol) {
      const O = [150, 105], r = 80, P = a => [O[0] + r * Math.cos(a * Math.PI / 180), O[1] + r * Math.sin(a * Math.PI / 180)], A = P(-90), B = P(150), C = P(30), E = P(90);
      let g = `<circle cx="${O[0]}" cy="${O[1]}" r="${r}" fill="none" stroke="#222" stroke-width="2"/><polygon points="${A.join(',')} ${B.join(',')} ${C.join(',')}" fill="none" stroke="#222" stroke-width="2"/>` + ln(...B, ...E, 'stroke="#222" stroke-width="1.4"') + ln(...C, ...E, 'stroke="#222" stroke-width="1.4"')
        + tx(A[0], A[1] - 6, 'A') + tx(B[0] - 10, B[1] + 4, 'B') + tx(C[0] + 10, C[1] + 4, 'C') + tx(E[0], E[1] + 15, 'E');
      if (sol) g += note(A[0], A[1] + 26, '60°', '#b45309') + note(E[0], E[1] - 12, '120°') + note(150, 222, '∠BAC + ∠BEC = 180° (चक्रीय चौकोन ABEC)');
      return svg(300, sol ? 232 : 210, g);
    }
    return { fan, grid, strip, parallel, rectDiag, eqTri };
  })();
  GA.ga_countTri = ['आकृतीतील त्रिकोण मोजा|Count the triangles', R => {
    const n = R.ri(1, 4), m = R.ri(0, 2), one = (n + 1) * (n + 2) / 2, a = (m + 1) * one;
    return GF(G(R, 'खालील आकृतीत एकूण किती त्रिकोण आहेत?', 'How many triangles are there in the figure?', a, [a - 1, a + 2, one, a + n + 1, 2 * a - 1].filter(v => v > 0 && v !== a),
      [`⚡ शिरोबिंदूतून पायाचे ${n + 1} भाग → ${n + 1} + ${n} + … + 1 = ${one} त्रिकोण|⚡ ${n + 1} parts of the base → 1 + 2 + … + ${n + 1} = ${one}`, m ? `${m} आडव्या रेषांमुळे ${m + 1} वेळा: ${one} × ${m + 1} = ${a}|${m} cross lines → ${m + 1} times: ${a}` : `उत्तर ${a}|answer ${a}`]), FK.fan(n, m, false), FK.fan(n, m, `${m + 1} × (1 + 2 + … + ${n + 1}) = ${a}`, true)); }];
  GA.ga_countQuad = ['आकृतीतील चौकोन मोजा|Count the quadrilaterals', R => {
    if (R.r() < 0.5) { const k = R.ri(2, 5), a = (k + 1) * (k + 2) / 2;
      return GF(G(R, 'खालील आकृतीत एकूण किती चौकोन आहेत?', 'How many quadrilaterals are there in the figure?', a, [a - 1, a + 1, k + 1, a + k].filter(v => v !== a),
        [`⚡ ओळीत ${k + 1} तुकडे → सलग तुकड्यांचे गट: ${k + 1} + ${k} + … + 1 = ${a}|⚡ ${k + 1} pieces in a row → 1 + 2 + … + ${k + 1} = ${a}`]), FK.strip(k, false), FK.strip(k, `1 + 2 + … + ${k + 1} = ${a}`)); }
    const c = R.ri(2, 4), rr = R.ri(1, 3), A = c * (c + 1) / 2, B = rr * (rr + 1) / 2, a = A * B;
    return GF(G(R, 'खालील आकृतीत एकूण किती चौकोन आहेत?', 'How many quadrilaterals are there in the figure?', a, [a - 2, a + 3, c * rr, A + B].filter(v => v > 0 && v !== a),
      [`⚡ आडवे गट ${A} (1 + … + ${c}) × उभे गट ${B} (1 + … + ${rr}) = ${a}|⚡ across ${A} × down ${B} = ${a}`]), FK.grid(c, rr, false), FK.grid(c, rr, `${A} × ${B} = ${a}`)); }];
  GA.ga_parAngle = ['समांतर रेषा व छेदिका: कोन|Parallel lines and a transversal: angles', R => {
    const x = 5 * R.ri(8, 16), gi = R.ri(1, 8); let ai; do { ai = R.ri(1, 8); } while (ai === gi);
    const val = i => ([2, 3, 6, 7].includes(i) ? x : 180 - x), a = val(ai), same = val(gi) === val(ai);
    return GF(G(R, 'आकृतीत रेषा m ∥ रेषा n आणि रेषा l ही छेदिका आहे. दिलेल्या माहितीवरून a = किती?', 'In the figure, line m ∥ line n and l is a transversal. Find a.', `${a}°`, [`${180 - a}°`, `${90 - x / 2}°`, `${a + 10}°`, `${x / 2}°`].filter(v => v !== `${a}°`),
      [same ? `दिलेला कोन व a हे संगत / व्युत्क्रम / विरुद्ध कोन → समान: a = ${a}°|equal angles: a = ${a}°` : `a हा दिलेल्या कोनाचा पूरक → a = 180° − ${val(gi)}° = ${a}°|supplementary: a = ${a}°`, '⚡ छेदिकेवरचे कोन फक्त दोनच प्रकारचे: लघु व विशाल (बेरीज 180°)|⚡ only two sizes of angle on a transversal: acute and obtuse (sum 180°)']), FK.parallel(val(gi), gi, ai, false), FK.parallel(x, gi, ai, true)); }];
  GA.ga_rectDiag = ['आयताचे कर्ण: कोन|Diagonals of a rectangle: angles', R => {
    const x = 5 * R.ri(5, 12), askB = R.r() < 0.5, a = askB ? 2 * x : 180 - 2 * x;
    return GF(G(R, `आयत ABCD चे कर्ण O मध्ये छेदतात. ∠OAB = ${x}° असेल, तर ∠${askB ? 'BOC' : 'AOB'} = किती?`, `The diagonals of rectangle ABCD meet at O. If ∠OAB = ${x}°, find ∠${askB ? 'BOC' : 'AOB'}.`, `${a}°`, [`${180 - a}°`, `${x}°`, `${90 - x}°`, `${2 * x + 10}°`].filter(v => v !== `${a}°`),
      ['आयताचे कर्ण समान व परस्परांना दुभागतात → OA = OB|diagonals are equal and bisect each other → OA = OB', `∠AOB = 180° − 2 × ${x}° = ${180 - 2 * x}°${askB ? ` → ∠BOC = 180° − ${180 - 2 * x}° = ${a}°` : ''}|∠AOB = ${180 - 2 * x}°${askB ? ` → ∠BOC = ${a}°` : ''}`]), FK.rectDiag(x, false), FK.rectDiag(x, true)); }];
  GA.ga_eqCircle = ['वर्तुळातील समभुज त्रिकोण: कोन|Equilateral triangle in a circle', R => {
    const askE = R.r() < 0.6, a = askE ? 120 : 60;
    return GF(G(R, `समभुज △ABC चे शिरोबिंदू वर्तुळावर आहेत. E हा कंस BC वरील (A नसलेल्या बाजूचा) बिंदू आहे. तर ${askE ? '∠BEC' : '∠BAC'} = किती?`, `The vertices of equilateral △ABC lie on a circle. E is a point on arc BC (away from A). Find ${askE ? '∠BEC' : '∠BAC'}.`, `${a}°`, [`${180 - a}°`, '90°', '30°', '150°'].filter(v => v !== `${a}°`),
      ['समभुज त्रिकोणाचा प्रत्येक कोन 60°|each angle of an equilateral triangle is 60°', askE ? 'ABEC चक्रीय चौकोन → ∠BEC = 180° − 60° = 120°|cyclic ABEC → ∠BEC = 120°' : '∠BAC = 60°']), FK.eqTri(false), FK.eqTri(true)); }];
  const GA_LESSONS = [
    ['ga_num', 'संख्याज्ञान', 'Numbers', ['ga_tri', 'ga_sum', 'ga_digits', 'ga_place', 'ga_roman', 'ga_unit', 'ga_contrib'], ['place', 'extremes', 'digits', 'roman', 'words', 'numErr', 'countDigit', 'orderDiff', 'm7oddSum', 'squareCount', 'expandMix', 'numWords', 'orderPick', 'digitCmp', 'oddEven2', 'whoRight', 'm7intDiff']],
    ['ga_div', 'विभाज्यता व मूळ संख्या', 'Divisibility and primes', ['ga_cfac', 'ga_coprime', 'ga_blank', 'ga_prime'], ['divisors', 'divisible', 'multNth', 'primePair', 'primeCount', 'm7divisible', 'm7cycStmt', 'm7stmt']],
    ['ga_simp', 'सरलीकरण', 'Simplification', ['ga_sqrt', 'ga_idSimp'], ['bodmas', 'missing', 'divRem', 'crypt', 'opErr', 'sqStory', 'm7index', 'm7nested', 'm7sqFrac', 'm7identity', 'm7factor', 'm7value', 'm7inverse']],
    ['ga_frac', 'अपूर्णांक व दशांश', 'Fractions and decimals', ['ga_fracLeft', 'ga_fracShare', 'ga_fracBetween'], ['fracAdd', 'fracOf', 'fracOrder', 'mixed', 'fracTimes', 'fracMissing', 'circleFrac', 'shadePct', 'decCompare', 'decOrder', 'decExpand', 'decAddSub', 'm7birds', 'm7recur', 'm7between', 'm7greatest', 'fracPair', 'fracStory']],
    ['ga_lcm', 'लसावि व मसावि', 'LCM and HCF', ['ga_hcf', 'ga_lcmRem'], ['lcm', 'm7lcmOdd']],
    ['ga_ratio', 'गुणोत्तर, प्रमाण व एकमान', 'Ratio, proportion and unitary method', ['ga_notes', 'ga_chain'], ['unitary', 'notes', 'rupee', 'serial', 'm7share', 'm7coins', 'notesQuire', 'wheels']],
    ['ga_pct', 'शेकडेवारी', 'Percentage', ['ga_pctMax', 'ga_pctBase'], ['percent', 'pct', 'cancel', 'm7pctEq', 'm7ratioPct', 'm7votes', 'm7mix', 'm7priceSale']],
    ['ga_profit', 'नफा-तोटा व सूट', 'Profit, loss and discount', ['ga_dozen', 'ga_kTimes', 'ga_nItems', 'ga_swing'], ['profit', 'profit2', 'm7profit', 'm7disc', 'm7comm', 'm7lossTimes']],
    ['ga_si', 'सरळव्याज', 'Simple interest', ['ga_siTot'], ['si', 'si2', 'm7si', 'm7ci', 'm7deprec']],
    ['ga_avg', 'सरासरी, वय, समीकरणे व शाब्दिक', 'Average, age, equations and word problems', ['ga_eq2', 'ga_numEq', 'ga_short', 'ga_sumDif', 'ga_consec'], ['avg', 'age', 'ageSum', 'm7avg', 'm7avgTable', 'm7linear', 'm7ageRatio', 'wordStory', 'expr', 'r7legs', 'r7score']],
    ['ga_work', 'काम-वेळ, मजुरी व वेग', 'Work, wages and speed', ['ga_wage', 'ga_round', 'ga_days', 'ga_train'], ['work', 'speed', 'm7workers', 'm7train', 'm7boat']],
    ['ga_meas', 'मापन, पैसे व वेळ', 'Measures, money and time', ['ga_kmhm', 'ga_duration', 'ga_day', 'ga_rope', 'ga_unitMax', 'ga_decHr'], ['measure', 'unitMul', 'prefix', 'thick', 'count', 'time', 'cal5', 'calendar', 'm7unit', 'm7timeAdd', 'dayTime', 'timeUnits', 'festDay', 'sawa']],
    ['ga_geo', 'घड्याळ व भूमिती', 'Clock and geometry', ['ga_circ', 'ga_comp', 'ga_points', 'ga_clockW', 'ga_rightCnt', 'ga_mirror', 'ga_tri3', 'ga_sqCircle', 'ga_parAngle', 'ga_rectDiag', 'ga_eqCircle'], ['m7angles', 'm7parallel', 'm7pyth', 'm7triAngle', 'm7cyclic', 'm7quad', 'm7lineStmt', 'm7polygon', 'm7inscribed', 'circle', 'clock', 'r7clock', 'anglePair', 'symPair', 'circlePair', 'clockPair']],
    ['ga_area', 'परिमिती व क्षेत्रफळ', 'Perimeter and area', ['ga_pits', 'ga_trees', 'ga_scale', 'ga_flags', 'ga_rectCirc'], ['rect', 'fence', 'gridPerim', 'tiling', 'trees', 'm7sqArea', 'm7road', 'm7circle', 'm7squareCircle', 'm7eqTri', 'm7perimCut', 'm7midSquare', 'figRect2']],
    ['ga_vol', 'घनफळ, पृष्ठफळ व घन', 'Volume, surface and cubes', ['ga_prism', 'ga_paint', 'ga_net', 'ga_tank'], ['solids', 'm7solid', 'm7soil', 'm7tank', 'm7euler', 'r7cubePaint', 'cubePair', 'solidPair']],
    ['ga_stat', 'सांख्यिकी, आलेख व आकृती मोजणी', 'Statistics, graphs and counting figures', ['ga_table', 'ga_countTri', 'ga_countQuad'], ['picto', 'm7graph', 'm7pie', 'pictoPair', 'pictoSet', 'countPair', 'r7triQuad', 'star']],
    ['ga_ped', 'गणिताचे अध्यापनशास्त्र', 'Teaching mathematics', [], []],
    ['ga_logic', 'आकृतिबंध, मालिका व तार्किक गणित', 'Patterns, series and reasoning', ['ga_seriesSq'], ['series', 'wrongTerm', 'next3', 'patternPair', 'seriesDown', 'wrongAlt', 'symSeries', 'analogy', 'odd', 'matrix', 'numCode', 'r7symCalc', 'symTable', 'digitCode', 'r7triNum']],
  ];

  // ── गणित PYQ 2025 (संच A, अधिकृत अंतिम उत्तरसूची जाने. 2026) — मराठी + English (पेपर द्विभाषिक) ──
  const G25 = '(आलेख: सोमवार कमाल 30°, किमान 20° · मंगळवार 25°, 20° · बुधवार 35°, 25° · गुरुवार 40°, 25°)';
  const G25e = '(Graph: Monday max 30°, min 20° · Tuesday 25°, 20° · Wednesday 35°, 25° · Thursday 40°, 25°)';
  PG('ga_num', 2025, 91, '3 ही पहिली त्रिकोणी असेल तर क्रमागत पाचव्या क्रमांकावर येणाऱ्या त्रिकोणी संख्येचा वर्ग किती ?', ['225', '784', '441', '900'], 2,
    ['त्रिकोणी संख्या: 1, 3, 6, 10, 15, 21 … (प्रत्येक वेळी 2, 3, 4, 5, 6 मिळवा)|Triangular numbers: 1, 3, 6, 10, 15, 21 … (add 2, 3, 4, 5, 6)', '3 पहिली → 3, 6, 10, 15, 21 → पाचवी = 21|3 is first → 3, 6, 10, 15, 21 → fifth = 21', '21² = 441'],
    { q: 'If 3 is a first triangular number, then what is the square of fifth consecutive triangular number ?', o: ['225', '784', '441', '900'] });
  PG('ga_num', 2025, 92, '8, 2, 0, 7 हे सर्व अंक वापरून तयार होणाऱ्या मोठ्यात मोठ्या पाच अंकी व लहानात लहान पाच अंकी संख्येतील फरक किती ?', ['66412', '68642', '66642', '68742'], 1,
    ['चार अंकांनी पाच अंकी संख्या → एक अंक दोनदा वापरावा लागतो|four digits for a five-digit number → one digit is used twice', 'मोठ्यात मोठी: सर्वांत मोठा अंक दोनदा → 88720|greatest: the biggest digit twice → 88720', 'लहानात लहान: 0 दोनदा, पण सुरुवातीला 2 → 20078|smallest: 0 twice, but begin with 2 → 20078', '88720 − 20078 = 68642'],
    { q: 'What is the difference between the greatest and the smallest five digit numbers which is formed by using all the digits 8, 2, 0, 7 ?', o: ['66412', '68642', '66642', '68742'] });
  PG('ga_si', 2025, 93, 'नमिताने गृहउद्योगासाठी दसादशे 7½ दराने बँकेकडून 1,50,000 रुपयांचे कर्ज 8 वर्षांसाठी घेतले, तर त्या मुदतीनंतर कर्जफेडीसाठी एकूण किती रक्कम तिने बँकेला परत करावी ?', ['₹ 2,40,000', '₹ 24,000', '₹ 90,000', '₹ 9,00,000'], 0,
    ['व्याज = P × R × N ÷ 100 = 150000 × 7.5 × 8 ÷ 100 = 90,000|Interest = P × R × N ÷ 100 = 150000 × 7.5 × 8 ÷ 100 = 90,000', '"एकूण रक्कम" = मुद्दल + व्याज = 2,40,000|"total amount" = principal + interest = 2,40,000', '⚠ सापळा: 90,000 (फक्त व्याज) हाही पर्याय दिला आहे|⚠ trap: 90,000 (interest only) is also an option'],
    { q: 'To start a cottage industry Namita took a loan of 1,50,000 rupees at 7½ p.c.p.a. for 8 years, from the bank. What is the total amount she returned to the bank at the end of that period ?', o: ['₹ 2,40,000', '₹ 24,000', '₹ 90,000', '₹ 9,00,000'] });
  PG('ga_pct', 2025, 94, 'एका परीक्षेत आराध्याला मराठीत 30 पैकी 24 गुण, गणितात 50 पैकी 38 गुण, विज्ञानात 75 पैकी 63 गुण व हिंदीत 90 पैकी 63 गुण मिळाले, तर तिला कोणत्या विषयात शेकडा अधिक गुण मिळाले ?', ['गणित', 'मराठी', 'हिंदी', 'विज्ञान'], 3,
    ['मराठी 24/30 = 80% · गणित 38/50 = 76% · विज्ञान 63/75 = 84% · हिंदी 63/90 = 70%|Marathi 80% · Maths 76% · Science 84% · Hindi 70%', '⚡ 63/75 > 63/90 (अंश सारखा → लहान छेद मोठा)|⚡ 63/75 > 63/90 (same top → smaller bottom is bigger)'],
    { q: 'Aaradhya got 24 marks out of 30 in Marathi, 38 marks out of 50 in Mathematics, 63 marks out of 75 in Science, 63 marks out of 90 in Hindi. In which subject did she get maximum percentage of marks ?', o: ['Mathematics', 'Marathi', 'Hindi', 'Science'] });
  PG('ga_profit', 2025, 95, 'सोनालीने 50 डझन केळी ₹ 60 डझन दराने खरेदी केली व ₹ 550 शेकडा या दराने विकल्यास किती रुपये नफा किंवा तोटा होईल ?', ['₹ 400 नफा', '₹ 300 नफा', '₹ 400 तोटा', '₹ 300 तोटा'], 1,
    ['खरेदी = 50 × 60 = ₹ 3000; केळी = 50 × 12 = 600|cost = 50 × 60 = ₹ 3000; bananas = 50 × 12 = 600', 'विक्री = 600 ÷ 100 × 550 = ₹ 3300|selling = 600 ÷ 100 × 550 = ₹ 3300', 'नफा = 3300 − 3000 = ₹ 300|profit = ₹ 300'],
    { q: 'Sonali bought 50 dozen bananas at the rate of ₹ 60 per dozen and sold them at the rate of ₹ 550 per hundred. What will be the percentage of her profit or loss ?', o: ['₹ 400 profit', '₹ 300 profit', '₹ 400 loss', '₹ 300 loss'] });
  PG('ga_geo', 2025, 96, 'दोन समांतर रेषांना एका छेदिकेने छेदल्यास संगतकोनांच्या किती जोड्या मिळतील ?', ['पाच', 'दोन', 'चार', 'सहा'], 2,
    ['छेदिकेमुळे 8 कोन तयार होतात|a transversal makes 8 angles', 'संगतकोन 4 जोड्या · व्युत्क्रम 2 · आंतरकोन 2|corresponding 4 pairs · alternate 2 · interior 2'],
    { q: 'When two parallel lines are intersected by a transversal, how many pairs of corresponding angles will form ?', o: ['five', 'two', 'four', 'six'] });
  PG('ga_geo', 2025, 97, 'O केंद्र असलेल्या वर्तुळातील 16 सेमी लांबीची जीवा PQ ही वर्तुळकेंद्रापासून 6 सेमी अंतरावर असल्यास त्या वर्तुळाची त्रिज्या किती ?', ['8 सेमी', '14 सेमी', '10 सेमी', '16 सेमी'], 2,
    ['केंद्रातून जीवेवर लंब जीवेला दुभागतो → अर्धी जीवा 8|the perpendicular from the centre halves the chord → half-chord 8', 'r² = 8² + 6² = 100 → r = 10 (6-8-10 त्रिकूट)|r² = 8² + 6² = 100 → r = 10 (6-8-10 triple)'],
    { q: 'O is the centre of a circle. Find the radius of that circle if the chord PQ of length 16 cm is at a distance of 6 cm from the centre of the circle.', o: ['8 cm', '14 cm', '10 cm', '16 cm'] });
  PG('ga_simp', 2025, 98, '[√(800 − 175) × √(0.58 + 0.06) × √1024] ÷ [√100 × √256] = किती ?', ['4', '0.4', '40', '0.04'], 0,
    ['√625 = 25 · √0.64 = 0.8 · √1024 = 32|√625 = 25 · √0.64 = 0.8 · √1024 = 32', 'अंश = 25 × 0.8 × 32 = 640; छेद = 10 × 16 = 160|top = 640; bottom = 160', '640 ÷ 160 = 4'],
    { q: '[√(800 − 175) × √(0.58 + 0.06) × √1024] ÷ [√100 × √256] = ?', o: ['4', '0.4', '40', '0.04'] });
  PG('ga_avg', 2025, 99, '5 ताटे व 10 वाट्यांची किंमत 1,000 रुपये आहे. 2 ताटे व 8 वाट्यांची किंमत ₹ 560 आहे, तर एका ताटाच्या किंमतीत किती वाट्या मिळतील ?', ['4', '5', '2', '3'], 3,
    ['5 ने भागा: ताट + 2 वाट्या = 200 · 2 ने भागा: ताट + 4 वाट्या = 280|÷5: dish + 2 bowls = 200 · ÷2: dish + 4 bowls = 280', 'वजा करा: 2 वाट्या = 80 → वाटी = 40, ताट = 120|subtract: 2 bowls = 80 → bowl = 40, dish = 120', '120 ÷ 40 = 3'],
    { q: '5 dishes and 10 bowls cost ₹ 1,000 and 2 dishes and 8 bowls cost ₹ 560. How many bowls will get in the cost of one dish ?', o: ['4', '5', '2', '3'] });
  PG('ga_div', 2025, 100, '72 आणि 96 यांचे सामाईक विभाजक किती आहेत ?', ['24', '8', '12', '6'], 1,
    ['⚡ सामाईक विभाजक = मसाविचे विभाजक|⚡ common factors = factors of the HCF', 'मसावि(72, 96) = 24 = 2³ × 3 → विभाजक (3+1)(1+1) = 8|HCF = 24 = 2³ × 3 → (3+1)(1+1) = 8 factors'],
    { q: 'How many common factors of 72 and 96 are there ?', o: ['24', '8', '12', '6'] });
  PG('ga_work', 2025, 101, 'एक भिंत बांधण्यासाठी दररोज 8 मजूर लावल्यास 5 दिवस लागतात. मजुरांची संख्या 5/4 पट केल्यास तीच भिंत बांधण्यासाठी पूर्वीपेक्षा किती कमी दिवस लागतील ?', ['1', '3', '4', '2'], 0,
    ['एकूण काम = 8 × 5 = 40 मजूर-दिवस|total work = 8 × 5 = 40 man-days', 'नवे मजूर = 8 × 5/4 = 10 → 40 ÷ 10 = 4 दिवस|new workers = 10 → 4 days', '5 − 4 = 1 दिवस कमी|1 day less'],
    { q: '8 workers take 5 days to build a wall, if they work everyday. If 5/4 times of number of workers work then how many less days will be required than previous days to build the same wall ?', o: ['1', '3', '4', '2'] });
  PG('ga_avg', 2025, 102, 'एका संख्येची तीनपट आणि 6 यांची बेरीज पंधराच्या चौपटीइतकी आहे, तर त्या संख्येची निमपट किती ?', ['30', '18', '9', '15'], 2,
    ['3x + 6 = 4 × 15 = 60 → 3x = 54 → x = 18|3x + 6 = 60 → x = 18', 'निमपट = 18 ÷ 2 = 9 (⚠ 18 हा सापळा)|half = 9 (⚠ 18 is the trap)'],
    { q: 'The sum of three times a number and 6 is equal to four times of fifteen. What is the half of that number ?', o: ['30', '18', '9', '15'] });
  PG('ga_meas', 2025, 103, 'सव्वापाच किमी लांबीच्या रस्त्याला डांबरीकरण करायचे आहे. त्यापैकी साडेनऊ हेक्टोमीटर लांबीच्या रस्त्याचे डांबरीकरण पूर्ण झाले, तर अजून किती मीटर लांबीच्या रस्त्याचे डांबरीकरण बाकी आहे ?', ['4250 मी.', '4200 मी.', '4300 मी.', '5155 मी.'], 2,
    ['सव्वापाच किमी = 5.25 किमी = 5250 मी|5¼ km = 5250 m', 'साडेनऊ हेक्टोमीटर = 9.5 × 100 = 950 मी|9½ hm = 950 m', '5250 − 950 = 4300 मी'],
    { q: 'Five and a quarter km road is to be tarred. Out of which nine and half hectometre long road is completed. How much metre long road will remain to be completed ?', o: ['4250 m', '4200 m', '4300 m', '5155 m'] });
  PG('ga_meas', 2025, 104, 'सकाळी पावणेआठ वाजता सुरू झालेला क्रिकेटचा सामना त्याच दिवशी दुपारी अडीच वाजता संपला, तर सामना किती वेळ चालू होता ?', ['पावणेसात तास', 'पावणेपाच तास', 'सव्वासहा तास', 'सव्वासात तास'], 0,
    ['पावणेआठ = 7:45 · अडीच (दुपारी) = 14:30|7:45 to 14:30', '7:45 → 14:45 = 7 तास, त्यातून 15 मिनिटे कमी → 6 तास 45 मि = पावणेसात तास|7:45 → 14:45 is 7 h, less 15 min → 6 h 45 min'],
    { q: 'A cricket match started at quarter to eight in the morning and was over on same day at half past two in the afternoon. How long was the match was on ?', o: ['quarter to seven hrs.', 'quarter to five hrs.', 'quarter past six hrs.', 'quarter past seven hrs.'] });
  PG('ga_simp', 2025, 105, '36060 मण्यांपासून प्रत्येकी 12 मण्यांची एक माळ याप्रमाणे माळा तयार केल्यास जास्तीत जास्त किती माळा तयार होतील ?', ['305', '350', '30005', '3005'], 3,
    ['36060 ÷ 12: 36 ÷ 12 = 3, 0 ÷ 12 = 0 (शून्य लिहा!), 60 ÷ 12 = 5 → 3005|36 ÷ 12 = 3, 0 → 0 (write the zero!), 60 ÷ 12 = 5 → 3005', '⚡ भागाकारात मधला 0 विसरू नका (305 हा सापळा)|⚡ do not drop the middle 0 (305 is the trap)'],
    { q: 'If each necklace have 12 beeds in it, then how many necklaces will be formed using 36060 beeds ?', o: ['305', '350', '30005', '3005'] });
  PG('ga_frac', 2025, 106, 'एका पुस्तकाची 5/7 पाने वाचली तेव्हा 56 पाने वाचायची शिल्लक राहिली, तर त्या पुस्तकात एकूण किती पाने असतील ?', ['196', '302', '130', '140'], 0,
    ['उरलेला भाग = 1 − 5/7 = 2/7|part left = 2/7', '2/7 = 56 → 1/7 = 28 → एकूण = 28 × 7 = 196|1/7 = 28 → total = 196'],
    { q: '56 pages remain to read if 5/7th of pages of a book are read. What is the total number of pages of a book ?', o: ['196', '302', '130', '140'] });
  PG('ga_ratio', 2025, 107, '4.5 मी कापडापासून दोन शर्ट शिवले जातात, तर 15 शर्ट शिवण्यासाठी किती कापड लागेल ?', ['67.5 मी', '30 मी', '33.75 मी', '60 मी'], 2,
    ['एका शर्टला 4.5 ÷ 2 = 2.25 मी|one shirt = 2.25 m', '15 × 2.25 = 33.75 मी'],
    { q: 'For stitching two shirts 4.5 m cloth is required. How much cloth in metre is required to stitch 15 such shirts ?', o: ['67.5 m', '30 m', '33.75 m', '60 m'] });
  PG('ga_geo', 2025, 108, '\'O\' केंद्र असलेले वर्तुळ ∠ADB च्या बाजूंना बिंदू A व बिंदू B मध्ये स्पर्श करते. जर m∠ADB = 68° असेल, तर m∠AOB = किती ?', ['180°', '112°', '248°', '122°'], 1,
    ['स्पर्शिका ⟂ त्रिज्या → ∠OAD = ∠OBD = 90°|tangent ⟂ radius → two angles of 90°', 'चौकोन OADB: 360 − 90 − 90 − 68 = 112°|quadrilateral: 360 − 180 − 68 = 112°', '⚡ केंद्रातील कोन = 180° − बाहेरचा कोन|⚡ angle at centre = 180° − outside angle'],
    { q: 'A circle having centre \'O\' touches the sides of ∠ADB at point A and point B. If m∠ADB = 68°, then m∠AOB = ?', o: ['180°', '112°', '248°', '122°'] });
  PG('ga_work', 2025, 109, 'काही मजुरांची 10 दिवसांची मजुरी ₹ 19,200 मिळते. मजुरांची संख्या 3 ने कमी केली तर 5 दिवसांची मजुरी ₹ 6,000 होत असल्यास, प्रत्येक मजुराची एका दिवसाची मजुरी किती असेल ?', ['₹ 320', '₹ 180', '₹ 160', '₹ 240'], 3,
    ['सर्व मजुरांची एका दिवसाची मजुरी = 19200 ÷ 10 = 1920|all workers, one day = 1920', '3 कमी मजुरांची एका दिवसाची = 6000 ÷ 5 = 1200|3 fewer workers, one day = 1200', '3 मजुरांची एका दिवसाची = 720 → एकाची = 240|3 workers = 720 → one = 240'],
    { q: 'Some workers get wages of ₹ 19,200 for 10 days. If number of workers is decreased by 3, then they get wages of ₹ 6,000 for 5 days. Find the wages of each worker for a day.', o: ['₹ 320', '₹ 180', '₹ 160', '₹ 240'] });
  PG('ga_avg', 2025, 110, 'पाच कुटुंबांनी अनुक्रमे 45 किग्रॅ, 60 किग्रॅ, 50 किग्रॅ, 24 किग्रॅ आणि 31 किग्रॅ याप्रमाणे तांदूळ जमवले. ते सर्व तांदूळ पाच समान पिशव्यात भरायचे असल्यास प्रत्येक पिशवीत किती तांदूळ भरावे ?', ['44 किग्रॅ', '42 किग्रॅ', '40 किग्रॅ', '39 किग्रॅ'], 1,
    ['समान वाटणी = सरासरी|equal share = average', '45 + 60 + 50 + 24 + 31 = 210 → 210 ÷ 5 = 42|total 210 → 42'],
    { q: 'Five families collected 45 kg, 60 kg, 50 kg, 24 kg and 31 kg rice respectively. If whole quantity of rice is to filled in 5 equal sized bags, then how much rice should be filled in each bag ?', o: ['44 kg', '42 kg', '40 kg', '39 kg'] });
  PG('ga_geo', 2025, 111, 'एका वर्तुळाच्या केंद्रीय कोनाचे माप 125° आहे, तर त्या कोनाच्या संगत विशालकंसाचे माप किती असेल ?', ['45°', '235°', '135°', '225°'], 1,
    ['लघुकंस = केंद्रीय कोन = 125°|minor arc = central angle = 125°', 'विशालकंस = 360° − 125° = 235°|major arc = 235°'],
    { q: 'The measure of a central angle is 125°. What is the measure of its corresponding major arc ?', o: ['45°', '235°', '135°', '225°'] });
  PG('ga_vol', 2025, 112, 'पंचकोनी चितीच्या (पंचकोनी प्रिझम) शिरोबिंदूंची संख्या ही पृष्ठांच्या संख्येपेक्षा कितीने जास्त आहे ?', ['3 ने', '5 ने', '7 ने', '4 ने'], 0,
    ['n-कोनी चिती: शिरोबिंदू 2n, पृष्ठे n + 2, कडा 3n|n-gonal prism: vertices 2n, faces n + 2, edges 3n', 'n = 5: शिरोबिंदू 10, पृष्ठे 7 → 10 − 7 = 3|vertices 10, faces 7 → 3'],
    { q: 'By how much number of vertices of the pentagonal prism exceeds the number of sides (faces) of the same ?', o: ['by 3', 'by 5', 'by 7', 'by 4'] });
  PG('ga_area', 2025, 113, 'एका आकृतीत लहान चौरस 1, 2, 3, 4 अशा ओळींत (मनोऱ्यासारखे) मांडले आहेत. प्रत्येक लहान चौरसाची परिमिती 9.6 सेमी आहे, तर संपूर्ण आकृतीची परिमिती किती ?', ['31.2 सेमी', '45.6 सेमी', '96 सेमी', '38.4 सेमी'], 3,
    ['बाजू = 9.6 ÷ 4 = 2.4 सेमी|side = 2.4 cm', '⚡ पायऱ्यांची आकृती: आडव्या बाजू = 2 × तळाची रुंदी (4) = 8, उभ्या = 2 × उंची (4) = 8 → 16 बाजू|⚡ staircase: horizontal = 2 × base (4) = 8, vertical = 2 × height (4) = 8 → 16 sides', '16 × 2.4 = 38.4 सेमी'],
    { q: 'Small squares are arranged in rows of 1, 2, 3 and 4 (like a tower). The perimeter of each small square is 9.6 cm. What is the perimeter of the whole figure ?', o: ['31.2 cm', '45.6 cm', '96 cm', '38.4 cm'] });
  PG('ga_ratio', 2025, 114, '₹ 8,400 रकमेत ₹ 200 व ₹ 500 किंमतीच्या समान नोटा आहेत, तर त्या रकमेत एकूण किती नोटा आहेत ?', ['24', '12', '16', '20'], 0,
    ['एक जोडी (200 + 500) = 700|one pair = 700', '8400 ÷ 700 = 12 जोड्या → नोटा = 12 × 2 = 24|12 pairs → 24 notes', '⚠ 12 (फक्त एका प्रकारच्या नोटा) हा सापळा|⚠ 12 is the trap'],
    { q: 'In an amount there are equal number of notes of ₹ 200 and ₹ 500. Total amount is ₹ 8,400. What is the total number of notes in the given amount ?', o: ['24', '12', '16', '20'] });
  PG('ga_area', 2025, 115, '12 मी लांब व 9 मी रुंद आयताकृती जागेत दीड मीटर बाजूचे घनाकृती चार खड्डे खणल्यास, उरलेल्या जागेचे क्षेत्रफळ किती ?', ['96 चौ.मी.', '99 चौ.मी.', '18 चौ.मी.', '105.75 चौ.मी.'], 1,
    ['जागा = 12 × 9 = 108 चौ.मी.|field = 108 sq.m', 'एक खड्डा (वरचा चौरस) = 1.5 × 1.5 = 2.25; चार = 9|one pit top = 2.25; four = 9', '108 − 9 = 99 चौ.मी.'],
    { q: 'In a rectangular field of length 12 m and breadth 9 m, 4 cube shaped pits each having side of one and half metre are dug. What is the area of the remaining field ?', o: ['96 sq.m', '99 sq.m', '18 sq.m', '105.75 sq.m'] });
  PG('ga_vol', 2025, 116, '150 सेमी लांब, 120 सेमी रुंद व 90 सेमी उंची असणाऱ्या इष्टिकाचिती आकाराच्या पेटीला बाहेरून रंग देण्यासाठी ₹ 50 चौ.मी. दराने किती रुपये खर्च येईल ?', ['₹ 446', '₹ 432', '₹ 423', '₹ 342'], 2,
    ['आधी मीटरमध्ये: 1.5, 1.2, 0.9|first to metres: 1.5, 1.2, 0.9', 'पृष्ठफळ = 2(lb + bh + lh) = 2(1.8 + 1.08 + 1.35) = 8.46 चौ.मी.|surface = 2(1.8 + 1.08 + 1.35) = 8.46 sq.m', '8.46 × 50 = ₹ 423'],
    { q: 'The cuboidal box having dimensions 150 cm × 120 cm × 90 cm is to be painted from outer side. If the painter charges ₹ 50 per sq.m, then how much will the painting cost ?', o: ['₹ 446', '₹ 432', '₹ 423', '₹ 342'] });
  PG('ga_div', 2025, 117, 'खालीलपैकी सहमूळ संख्या नसलेली जोडी कोणती ?', ['165 व 92', '140 व 177', '308 व 295', '207 व 195'], 3,
    ['सहमूळ = 1 शिवाय सामाईक विभाजक नाही|co-prime = no common factor but 1', '⚡ आधी 2, 3, 5 तपासा: 207 (2+0+7 = 9) व 195 (1+9+5 = 15) दोन्ही 3 ने भाज्य|⚡ test 2, 3, 5 first: 207 and 195 both divisible by 3'],
    { q: 'Find the pair of numbers which are not co-prime ?', o: ['165 and 92', '140 and 177', '308 and 295', '207 and 195'] });
  PG('ga_stat', 2025, 118, `एका गावाचे चार दिवसांचे कमाल व किमान तापमान स्तंभालेखात दिले आहे ${G25}. कमाल व किमान तापमानातील फरक कोणत्या दिवशी सर्वात जास्त आहे ?`, ['मंगळवार', 'गुरुवार', 'बुधवार', 'सोमवार'], 1,
    ['फरक: सोम 10, मंगळ 5, बुध 10, गुरु 15|differences: 10, 5, 10, 15', 'सर्वात जास्त → गुरुवार|largest → Thursday'],
    { q: `The bar graph shows the maximum and minimum temperatures of 4 days in a village ${G25e}. On which day, the difference between the lowest and the highest temperature is maximum ?`, o: ['Tuesday', 'Thursday', 'Wednesday', 'Monday'] });
  PG('ga_stat', 2025, 119, `एका गावाचे चार दिवसांचे कमाल व किमान तापमान स्तंभालेखात दिले आहे ${G25}. चार दिवसाच्या किमान तापमानाची बेरीज व कमाल तापमानांची बेरीज यांतील फरक किती ?`, ['40°', '90°', '130°', '50°'], 0,
    ['कमाल बेरीज = 30 + 25 + 35 + 40 = 130 · किमान = 20 + 20 + 25 + 25 = 90|max sum 130 · min sum 90', '⚡ बेरजांचा फरक = फरकांची बेरीज = 10 + 5 + 10 + 15 = 40|⚡ difference of sums = sum of differences = 40'],
    { q: `The bar graph shows the maximum and minimum temperatures of 4 days in a village ${G25e}. What is the difference between the sum of the lowest temperatures and sum of the highest temperatures of four days ?`, o: ['40°', '90°', '130°', '50°'] });
  PG('ga_geo', 2025, 120, 'सव्वाअकरा वाजता घड्याळातील तासकाटा व मिनिटकाटा यांमध्ये किती अंशाचा कोन होईल ?', ['120°', '127.5°', '112.5°', '130°'], 2,
    ['⚡ कोन = 30 × तास − 5.5 × मिनिटे (वजा चिन्ह सोडा)|⚡ angle = 30H − 5.5M (ignore the sign)', '30 × 11 − 5.5 × 15 = 330 − 82.5 = 247.5 → 360 − 247.5 = 112.5°|247.5 → 360 − 247.5 = 112.5°'],
    { q: 'What is the angle between the hour hand and minute hand at quarter past eleven ?', o: ['120°', '127.5°', '112.5°', '130°'] });

  // ── गणित PYQ 2024 (संच D, अधिकृत अंतिम उत्तरसूची 01-01-2025). प्र. 103 (आकृतीतील त्रिकोण मोजा) आकृतीशिवाय शक्य नाही → engine चा आकृती-मोजणी प्रकार ──
  const G24 = '(विभाजित स्तंभालेख, 1 सेमी = 5 विद्यार्थी: वर्ग A — मुलगे 20, मुली 20 · B — मुलगे 15, मुली 10 · C — मुलगे 30, मुली 15 · D — मुलगे 10, मुली 25)';
  PG('ga_num', 2024, 91, '(M वजा D) गुणिले X भागिले L = ? (रोमन अंक)', ['C', 'D', 'L', 'M'], 0,
    ['M = 1000, D = 500, X = 10, L = 50, C = 100', '(1000 − 500) × 10 ÷ 50 = 100 = C'], null);
  PG('ga_frac', 2024, 92, 'एका वर्तुळाचे 9 समान भाग केले असून त्यांपैकी 7 भाग रंगवलेले आहेत. न रंगवलेला भाग दर्शवणारा अपूर्णांक पर्यायातून निवडा :', ['3/7', '1/4', '3/4', '2/9'], 3,
    ['एकूण समान भाग = छेद (9)|total equal parts = denominator (9)', 'न रंगवलेले भाग = अंश (9 − 7 = 2) → 2/9|unshaded = numerator → 2/9'], null);
  PG('ga_area', 2024, 93, 'एका रस्त्याची लांबी 2 किमी 560 मी आहे. त्या रस्त्याच्या कडेने प्रत्येकी 6.4 मी अंतरावर झाडे लावायची आहेत, तर रस्त्याच्या दुतर्फा लावण्यासाठी जास्तीत जास्त किती झाडे लागतील ?', ['400', '802', '401', '800'], 1,
    ['2560 ÷ 6.4 = 400 अंतरे|400 gaps', 'एका बाजूला झाडे = अंतरे + 1 = 401|one side = gaps + 1 = 401', 'दुतर्फा = 2 × 401 = 802 (⚠ 800 सापळा)|both sides = 802 (⚠ 800 is the trap)'], null);
  PG('ga_geo', 2024, 94, 'खालीलपैकी सत्य विधानांसाठी योग्य पर्याय कोणता ? (A) समांतरभुज चौकोनाच्या संमुख भुजा एकरूप असतात (B) समांतरभुज चौकोनाचे संमुख कोन एकरूप असतात (C) समांतरभुज चौकोनाचे कर्ण परस्परांना दुभागतात', ['(A), (B), (C) सर्व', 'फक्त (B) आणि (C)', 'फक्त (A) आणि (C)', 'फक्त (C)'], 0,
    ['समांतरभुज चौकोनाचे तीनही गुणधर्म खरे: संमुख भुजा समान, संमुख कोन समान, कर्ण परस्परांना दुभागतात|all three are properties of a parallelogram', '⚠ कर्ण समान नसतात (ते आयत/चौरसात)|⚠ diagonals are not equal (that is rectangle/square)'], null);
  PG('ga_vol', 2024, 95, 'एका घडणीत A व H हे षटकोन असून B, F, C, G, E, D हे सहा आयत एका ओळीत क्रमाने आहेत. या घडणीपासून षटकोनी चिती तयार केल्यास त्यातील समोरासमोरील पृष्ठांवरील अक्षरांची चुकीची जोडी कोणती ?', ['A – H', 'B – G', 'C – E', 'C – D'], 2,
    ['दोन षटकोन (A, H) समोरासमोर|the two hexagons face each other', 'ओळीतील 6 आयतांत पहिला–चौथा, दुसरा–पाचवा, तिसरा–सहावा समोरासमोर: B–G, F–E, C–D|in the row of 6: 1st–4th, 2nd–5th, 3rd–6th face each other', 'C–E ही जोडी शेजारची → चुकीची|C–E are neighbours → wrong pair'], null);
  PG('ga_vol', 2024, 96, '60 सेमी बाजू असणाऱ्या घनाकृती लाकडी पेटीस बाहेरून खालचा पृष्ठभाग वगळून रंग देण्यासाठी ₹ 30 प्रति चौमी दराने किती रुपये खर्च होईल ?', ['₹ 54', '₹ 60', '₹ 90', '₹ 45'], 0,
    ['बाजू 0.6 मी → एक पृष्ठ 0.36 चौमी|side 0.6 m → one face 0.36 sq.m', 'खालचा वगळून 5 पृष्ठे = 1.8 चौमी|5 faces = 1.8 sq.m', '1.8 × 30 = ₹ 54'], null);
  PG('ga_area', 2024, 97, '50 मी लांबी व 30 मी रुंदी असणाऱ्या आयताकृती बागेच्या बाहेरील सर्व बाजूने 5 मी रुंदीचा रस्ता तयार केल्यास रस्त्याच्या जागेचे क्षेत्रफळ किती होईल ?', ['800 चौमी', '475 चौमी', '950 चौमी', '900 चौमी'], 3,
    ['बाहेरचा आयत: (50 + 10) × (30 + 10) = 2400|outer: 60 × 40 = 2400', 'रस्ता = 2400 − 50 × 30 = 900 चौमी|road = 2400 − 1500 = 900', '⚡ बाहेरील रस्ता = 2w(l + b + 2w) = 10 × 90 = 900|⚡ outside road = 2w(l + b + 2w)'], null);
  PG('ga_geo', 2024, 98, 'एका कोनाचा कोटिकोन 35° मापाचा आहे, तर त्याच्या पूरककोनाचे माप किती ?', ['55°', '135°', '120°', '125°'], 3,
    ['कोन = 90 − 35 = 55°|angle = 55°', 'पूरककोन = 180 − 55 = 125°|supplement = 125°', '⚡ पूरककोन = कोटिकोन + 90|⚡ supplement = complement + 90'], null);
  PG('ga_num', 2024, 99, '1 ते 50 पर्यंतच्या संख्यांची बेरीज किती येते ?', ['1275', '1265', '1175', '1375'], 0,
    ['⚡ 1 ते n बेरीज = n(n + 1) ÷ 2|⚡ sum 1 to n = n(n + 1) ÷ 2', '50 × 51 ÷ 2 = 1275'], null);
  PG('ga_si', 2024, 100, 'स्वराने शिक्षणासाठी द.सा.द.शे. 7 दराने बँकेकडून ₹ 80,000 काही वर्षांसाठी कर्जाऊ घेतले. मुदतीअखेर तिने बँकेला ₹ 96,800 व्याजासह परत केले, तर स्वराने ती रक्कम किती वर्षांमध्ये परत केली ?', ['5', '3', '4', '7'], 1,
    ['व्याज = 96800 − 80000 = 16800|interest = 16800', 'एका वर्षाचे व्याज = 80000 × 7 ÷ 100 = 5600|one year = 5600', '16800 ÷ 5600 = 3 वर्षे'], null);
  PG('ga_work', 2024, 101, 'विहानने एका आयताकृती मैदानाच्या कडेने 15 फेऱ्या मारल्या, तेव्हा एकूण 5.1 किमी अंतर चालून पूर्ण झाले. त्या मैदानाची लांबी 100 मी असल्यास रुंदी किती असेल ?', ['140 मी', '70 मी', '35 मी', '50 मी'], 1,
    ['एक फेरी = परिमिती = 5100 ÷ 15 = 340 मी|one round = 340 m', 'l + b = 170 → b = 170 − 100 = 70 मी'], null);
  PG('ga_ratio', 2024, 102, '₹ 1,300 रकमेत ₹ 50 च्या नोटांच्या 3/4 पट नोटा ₹ 20 च्या आहेत, तर कोणत्या नोटा कितीने अधिक आहेत ?', ['₹ 50 च्या 5 ने अधिक आहेत', '₹ 20 च्या 5 ने अधिक आहेत', '₹ 20 च्या 3 ने अधिक आहेत', '₹ 50 च्या 4 ने अधिक आहेत'], 0,
    ['₹ 50 च्या 4 नोटा व ₹ 20 च्या 3 नोटा = एक गट = 260|a set: 4 × 50 + 3 × 20 = 260', '1300 ÷ 260 = 5 गट → 20 व 15 नोटा|5 sets → 20 and 15 notes', '₹ 50 च्या 5 ने अधिक'], null);
  PG('ga_profit', 2024, 104, 'विकासने प्रत्येकी ₹ 120 किंमतीच्या 25 वह्या, प्रत्येकी ₹ 32 किंमतीचे 5 पेन व ₹ 140 किंमतीची कंपासपेटी खरेदी केली, तर त्याने एकूण किती किंमतीच्या वस्तू खरेदी केल्या ?', ['₹ 3,000', '₹ 3,600', '₹ 3,160', '₹ 3,300'], 3,
    ['3000 + 160 + 140 = ₹ 3300'], null);
  PG('ga_div', 2024, 105, '35 □ 2 □ 6 या सहा अंकी संख्येला 3 ने पूर्ण भाग जाण्यासाठी □ च्या जागी असलेल्या समान अंक कोणता ?', ['4', '5', '2', '9'], 0,
    ['अंकांची बेरीज = 3 + 5 + 2 + 6 + 2□ = 16 + 2□|digit sum = 16 + 2□', '□ = 4 → 24 (3 ने भाज्य) ✓; 5 → 26, 2 → 20, 9 → 34 ✗|□ = 4 → 24 ✓'], null);
  PG('ga_ratio', 2024, 106, 'अडीच लीटर पेट्रोलमध्ये एक मोटारसायकल 162.5 किमी अंतर जाते, तर 455 किमी अंतर जाण्यासाठी किती लीटर पेट्रोल लागेल ?', ['8 ली', '7.5 ली', '7 ली', '6.5 ली'], 2,
    ['1 ली → 162.5 ÷ 2.5 = 65 किमी|1 L → 65 km', '455 ÷ 65 = 7 ली'], null);
  PG('ga_meas', 2024, 107, '2020 सालातील प्रजासत्ताक दिन गुरुवारी असल्यास त्याच वर्षातील महाराष्ट्र दिनाचा वार कोणता ?', ['सोमवार', 'मंगळवार', 'बुधवार', 'शुक्रवार'], 1,
    ['26 जाने → 1 मे: 5 + 29 (लीप) + 31 + 30 + 1 = 96 दिवस|26 Jan → 1 May = 96 days', '96 ÷ 7 = बाकी 5 → गुरुवार + 5 = मंगळवार|remainder 5 → Thursday + 5 = Tuesday'], null);
  PG('ga_meas', 2024, 108, 'एका खोक्यात प्रत्येकी 150 ग्रॅम वजनाचे 15 बिस्किट पुडे, प्रत्येकी 100 ग्रॅम वजनाचे 28 बिस्किट पुडे व प्रत्येकी 50 ग्रॅम वजनाचे 8 बिस्किट पुडे ठेवले. खोक्यासह बिस्किट पुड्यांचे एकूण वजन सव्वासहा किग्रॅ भरले, तर फक्त खोक्याचे वजन किती ?', ['800 ग्रॅम', '1050 ग्रॅम', '80 ग्रॅम', '0.8 ग्रॅम'], 0,
    ['पुडे = 2250 + 2800 + 400 = 5450 ग्रॅम|packets = 5450 g', 'सव्वासहा किग्रॅ = 6250 ग्रॅम → खोके = 800 ग्रॅम|6¼ kg = 6250 g → box = 800 g'], null);
  PG('ga_avg', 2024, 109, 'राजचे आजचे वय त्याच्या लहान बहिणीपेक्षा चार वर्षांनी अधिक आहे. पाच वर्षांनंतर त्या दोघांचे एकूण वय 30 वर्षे होईल, तर दोन वर्षांपूर्वी राजचे वय किती होते ?', ['12 वर्षे', '13 वर्षे', '8 वर्षे', '10 वर्षे'], 3,
    ['आजची बेरीज = 30 − 5 − 5 = 20|sum today = 20', 'राज = (20 + 4) ÷ 2 = 12|Raj = 12', '2 वर्षांपूर्वी = 10 (⚠ 12 सापळा)|2 years ago = 10'], null);
  PG('ga_pct', 2024, 110, 'आज शाळेच्या पटावरील 400 विद्यार्थ्यांपैकी 340 विद्यार्थी हजर आहेत, तर शेकडा किती विद्यार्थी गैरहजर आहेत ?', ['85', '20', '15', '25'], 2,
    ['गैरहजर = 60 → 60 ÷ 400 × 100 = 15|absent 60 → 15%', '⚠ 85 = हजर टक्के (सापळा)|⚠ 85 is present % (trap)'], null);
  PG('ga_profit', 2024, 111, 'एक वस्तू ₹ 560 ला विकल्याने जितका तोटा होतो त्याच्या तिप्पट नफा ती वस्तू 640 रुपयांस विकल्याने होतो, तर वस्तूची मूळची खरेदी किंमत किती ?', ['₹ 590', '₹ 580', '₹ 600', '₹ 620'], 1,
    ['640 − x = 3(x − 560) → 4x = 2320 → x = 580|4x = 2320 → 580', '⚡ पर्याय तपासा: 580 → तोटा 20, नफा 60 = 3 × 20 ✓|⚡ check options: loss 20, profit 60 ✓'], null);
  PG('ga_num', 2024, 112, '5,67,438 या संख्येतील 6 ची स्थानिक किंमत 4 च्या स्थानिक किंमतीच्या किती पट आहे ?', ['59,600', '1,500', '150', '5,960'], 2,
    ['6 → 60,000 · 4 → 400|6 → 60,000 · 4 → 400', '60000 ÷ 400 = 150', '⚡ अंकांचे गुणोत्तर (6/4) × स्थानांतील शून्ये (10²) = 1.5 × 100|⚡ (6/4) × 10^(gap of places)'], null);
  PG('ga_area', 2024, 113, 'लांबीच्या निमपट रुंदी असणाऱ्या आयताचे क्षेत्रफळ 288 चौसेमी आहे. जर त्या आयताची रुंदी 3/4 व लांबी 3/2 केली, तर आयताचे क्षेत्रफळ किती होईल ?', ['196 चौसेमी', '441 चौसेमी', '324 चौसेमी', '162 चौसेमी'], 2,
    ['⚡ नवे क्षेत्रफळ = जुने × 3/4 × 3/2 = 288 × 9/8 = 324|⚡ new area = old × 3/4 × 3/2 = 324', '(लांबी-रुंदी काढायची गरजच नाही)|(no need to find the sides)'], null);
  PG('ga_avg', 2024, 114, 'आठ पोत्यात अनुक्रमे 40 किग्रॅ, 25 किग्रॅ, 72 किग्रॅ, 69 किग्रॅ, 63 किग्रॅ, 58 किग्रॅ, 45 किग्रॅ, 38 किग्रॅ याप्रमाणे गहू आहे. तो समान 10 पोत्यांत भरला, तर प्रत्येक पोत्यात किती गहू भरला जाईल ?', ['41 किग्रॅ', '38 किग्रॅ', '39 किग्रॅ', '40.5 किग्रॅ'], 0,
    ['एकूण = 410 किग्रॅ|total 410', '⚠ 10 पोत्यांत (8 नव्हे) → 410 ÷ 10 = 41|⚠ into 10 bags (not 8) → 41'], null);
  PG('ga_num', 2024, 115, 'वर्गातील मुलांच्या संख्येइतकी रक्कम प्रत्येकाने गोळा केली. त्यात वर्गशिक्षकांनी ₹ 272 भर घालून 1001 रुपयांची रक्कम पूरग्रस्तांना दिली, तर वर्गातील एकूण मुले किती ?', ['31', '27', '23', '29'], 1,
    ['मुलांचे पैसे = 1001 − 272 = 729|children gave 729', 'n × n = 729 → n = 27 (वर्गसंख्या)|n² = 729 → 27'], null);
  PG('ga_geo', 2024, 116, 'एका वर्तुळावर 8 बिंदू आहेत (A ते H) व त्यांपैकी 2 रेषाखंड आधीच काढलेले आहेत. सर्व बिंदू परस्परांना जोडण्यासाठी आणखी जास्तीत जास्त किती रेषाखंड काढावे लागतील ?', ['36', '34', '28', '26'], 3,
    ['⚡ n बिंदू → n(n − 1) ÷ 2 रेषाखंड|⚡ n points → n(n − 1) ÷ 2 segments', '8 × 7 ÷ 2 = 28; आधीचे 2 वजा → 26|28 − 2 = 26'], null);
  PG('ga_geo', 2024, 117, 'एका विद्युत खांबाची जमिनीपासूनची उंची 9 मी आहे. त्या खांबाच्या टोकापर्यंत 15 मी लांबीची शिडी उभी केली असता जमिनीवर खांब व शिडी यांमधील अंतर किती आहे ?', ['6 मी', '24 मी', '12 मी', '10 मी'], 2,
    ['√(15² − 9²) = √144 = 12 मी', '⚡ 9-12-15 = 3-4-5 × 3'], null);
  PG('ga_work', 2024, 118, '5 स्त्रिया व 5 पुरुष 5 दिवसांत ₹ 20,000 मजुरी मिळवतात. 7 स्त्रिया व 3 पुरुष यांची 2 दिवसांची मजुरी ₹ 7,200 होते, तर 1 पुरुष व 2 स्त्रियांसाठी एका दिवसाची मजुरी किती होईल ?', ['₹ 1100', '₹ 1300', '₹ 1500', '₹ 1000'], 0,
    ['एका दिवसाची: 5स्त्री + 5पुरुष = 4000 → स्त्री + पुरुष = 800|one day: w + m = 800', '7स्त्री + 3पुरुष = 3600 → 7(800 − पु) + 3पु = 3600 → पुरुष = 500, स्त्री = 300|man 500, woman 300', '500 + 2 × 300 = ₹ 1100'], null);
  PG('ga_stat', 2024, 119, `दिलेल्या विभाजित स्तंभालेखाचे निरीक्षण करा ${G24}. कोणत्या वर्गातील मुलींची संख्या मुलग्यांच्या संख्येच्या निमपट आहे ?`, ['D', 'C', 'A', 'B'], 1,
    ['विभाजित स्तंभ: वरचा भाग = एकूण − खालचा|divided bar: top part = total − bottom', 'C: मुलगे 30, मुली 15 → निमपट|C: boys 30, girls 15'], null);
  PG('ga_stat', 2024, 120, `दिलेल्या विभाजित स्तंभालेखाचे निरीक्षण करा ${G24}. B वर्गातील मुलींपेक्षा D वर्गातील मुली कितीने कमी अथवा अधिक आहेत ?`, ['5 ने कमी', '10 ने अधिक', '15 ने अधिक', '10 ने कमी'], 2,
    ['D मुली 25 − B मुली 10 = 15 ने अधिक|25 − 10 = 15 more'], null);

  // ── गणित PYQ 2021 (संच D, अंतरिम उत्तरसूची 02-12-2021). सोडले: 112 (आकृतीतील चौकोन मोजा — आकृतीशिवाय नाही) ──
  const G21 = '(स्तंभालेख, शे. उपस्थिती: जून 60, जुलै 75, ऑगस्ट 80, सप्टेंबर 65, ऑक्टोबर 90)';
  PG('ga_lcm', 2021, 91, 'तीन पेट्यांमध्ये अनुक्रमे 216, 126 व 162 वह्या आहेत. त्या पेट्यांतील वह्यांचे समान वह्या असलेले गठ्ठे करायचे असल्यास प्रत्येक गठ्ठ्यात जास्तीत जास्त किती वह्या घ्याव्यात ?', ['6', '9', '36', '18'], 3,
    ['"जास्तीत जास्त समान गठ्ठे" → मसावि|"greatest equal bundle" → HCF', 'मसावि(216, 126, 162) = 18'], null);
  PG('ga_num', 2021, 92, '49.247 या संख्येतील उजवीकडील चारची स्थानिक किंमत डावीकडील चारच्या स्थानिक किंमतीच्या किती पट आहे ?', ['10²', '10⁻²', '10³', '10⁻³'], 3,
    ['डावा 4 = 40 · उजवा 4 (शतांश) = 0.04|left 4 = 40 · right 4 = 0.04', '0.04 ÷ 40 = 0.001 = 10⁻³'], null);
  PG('ga_geo', 2021, 93, 'एका समभुज चौकोनात एका शिरोबिंदूशी बाजू व कर्ण यांच्यातील कोन 20° आहे. कर्णांच्या छेदनबिंदूशी तयार झालेल्या त्याच त्रिकोणातील तिसरा कोन n° असेल, तर n° = किती ?', ['70°', '80°', '60°', '90°'], 0,
    ['समभुज चौकोनाचे कर्ण परस्परांना काटकोनात दुभागतात → 90°|rhombus diagonals cut at 90°', 'त्रिकोण: 20 + 90 + n = 180 → n = 70°'], null);
  PG('ga_area', 2021, 94, '9 सेमी × 40 सेमी आयताकृती रंगीत कागदाच्या दोन्ही कर्णांवर कापून चार पताका तयार केल्यात; तर दोन मोठ्या पताकांची एकूण परिमिती किती सेमी असेल ?', ['262 सेमी', '180 सेमी', '162 सेमी', '81 सेमी'], 2,
    ['कर्ण = √(9² + 40²) = 41 (9-40-41 त्रिकूट) → अर्धा 20.5|diagonal 41 → half 20.5', 'मोठी पताका: 40 + 20.5 + 20.5 = 81 → दोन = 162|big flag 81 → two = 162'], null);
  PG('ga_simp', 2021, 95, '(x² − 9x + 20) ÷ (x − 5) = 0 असेल ; तर x = किती ?', ['4', '−4', '5', '−5'], 0,
    ['x² − 9x + 20 = (x − 4)(x − 5) → भागाकार = x − 4|= (x − 4)(x − 5) → quotient x − 4', 'x − 4 = 0 → x = 4 (x = 5 चालत नाही, छेद 0 होतो)|x = 4 (5 makes the bottom 0)'], null);
  PG('ga_ratio', 2021, 96, 'फक्त काही 500 रुपये किंमतीच्या व काही 2000 रुपये किंमतीच्या नोटा असलेल्या पिशवीत 30500 रुपये आहेत; तर त्या पिशवीत खालील पर्यायांपैकी 500 रुपये किंमतीच्या किती नोटा असू शकतील ?', ['23', '39', '43', '49'], 3,
    ['500a + 2000b = 30500 → a + 4b = 61|a + 4b = 61', 'a = 61 − 4b → a ला 4 ने भागल्यास बाकी 1: 49 ✓ (b = 3)|a leaves remainder 1 on ÷4: 49 ✓'], null);
  PG('ga_geo', 2021, 97, 'एका कोनाचा पूरककोन आणि कोटिकोन यांच्या मापांची बेरीज 200° आहे. तर त्या कोनाचे माप किती ?', ['35°', '45°', '55°', '65°'], 0,
    ['(180 − x) + (90 − x) = 200 → 270 − 2x = 200 → x = 35°'], null);
  PG('ga_stat', 2021, 98, `आलेखाचे निरीक्षण करा ${G21}. ऑक्टोबर महिन्याची विद्यार्थी उपस्थिती ऑगस्ट महिन्याच्या उपस्थितीच्या शे. कितीने जास्त आहे ?`, ['11 1/9', '10', '12 1/2', '88 8/9'], 2,
    ['वाढ = 90 − 80 = 10|increase 10', '"ऑगस्टच्या" → ऑगस्टवर टक्के: 10 ÷ 80 × 100 = 12.5|on August: 12.5%', '⚠ 10 (फरक) व 11 1/9 (ऑक्टोबरवर) हे सापळे|⚠ traps: 10 and 11 1/9'], null);
  PG('ga_stat', 2021, 99, `आलेखाचे निरीक्षण करा ${G21}. किती महिन्यात विद्यार्थ्यांची शे. उपस्थिती पाच महिन्यांतील शे. सरासरी उपस्थितीपेक्षा कमी आहे ?`, ['एक', 'दोन', 'तीन', 'चार'], 1,
    ['सरासरी = (60 + 75 + 80 + 65 + 90) ÷ 5 = 74|average 74', '74 पेक्षा कमी: जून, सप्टेंबर → दोन|below: June, September → two'], null);
  PG('ga_num', 2021, 100, '10 या त्रिकोणी संख्येनंतर क्रमाने येणाऱ्या आठव्या त्रिकोणी संख्येचा पाया किती ?', ['14', '13', '12', '11'], 2,
    ['त्रिकोणी संख्या n(n + 1) ÷ 2; "पाया" = n (तळाच्या ओळीतील ठिपके)|"base" = n (dots in the bottom row)', '10 = चौथी (पाया 4) → पुढची आठवी → पाया 4 + 8 = 12|10 is the 4th → 8 more → base 12'], null);
  PG('ga_work', 2021, 101, 'एक काम काही मजूर काही दिवसात पूर्ण करतात. जर मजुरांची संख्या 2/3 पट केली; तर तेच काम पूर्ण करण्यास दिवसांची संख्या पूर्वीच्या संख्येच्या किती पट होईल ?', ['सव्वा पट', '3/4 पट', 'दीडपट', '2/3 पट'], 2,
    ['⚡ मजूर × दिवस = स्थिर → व्यस्त प्रमाण|⚡ workers × days = constant → inverse', 'मजूर 2/3 पट → दिवस 3/2 = दीडपट|workers × 2/3 → days × 3/2'], null);
  PG('ga_num', 2021, 102, 'रोमन संख्यांच्या संदर्भाने विसंगत पर्याय कोणता ?', ['M भागिले C', 'XXV गुणिले IV', 'XC अधिक X', 'D वजा CD'], 0,
    ['M ÷ C = 1000 ÷ 100 = 10|= 10', 'XXV × IV = 100 · XC + X = 100 · D − CD = 500 − 400 = 100|the other three = 100 = C', 'विसंगत = M ÷ C'], null);
  PG('ga_geo', 2021, 103, 'मिनिट काटा बारावर असतांना वेळ पाहिली, तेव्हा तासकाटा व मिनिटकाटा यांच्यात काटकोन तयार झालेला दिसला. तर आणखी दीड तासांनी त्या दोन्ही काट्यात किती अंशाचा कोन होईल ?', ['40°', '45°', '150°', '165°'], 1,
    ['काटकोन व मिनिटकाटा 12 वर → 3 वाजले (किंवा 9)|right angle with minute hand at 12 → 3 o\'clock (or 9)', 'दीड तासांनी 4:30 → 30 × 4 − 5.5 × 30 = 120 − 165 → 45°|at 4:30 → 45°'], null);
  PG('ga_logic', 2021, 104, 'खालील आकृतिबंधात रिकाम्या जागी असणारी संख्या कोणती ? 15, 26, 35, 50, 63, ?, 99', ['80', '81', '82', '83'], 2,
    ['वर्गसंख्यांच्या जवळ: 16 − 1, 25 + 1, 36 − 1, 49 + 1, 64 − 1, 81 + 1, 100 − 1|near squares: −1, +1 in turn', '→ 82'], null);
  PG('ga_geo', 2021, 105, '88 सेमी परिघ असणाऱ्या वर्तुळावरील कोणतेही चार बिंदू परस्परांशी जोडून तयार झालेल्या चौरसाकृतीची बाजू किती सेमी असेल ?', ['14√2', '14', '7√2', '7'], 0,
    ['2πr = 88 → r = 14, व्यास 28|r = 14, diameter 28', 'वर्तुळातील चौरसाचा कर्ण = व्यास = 28 → बाजू = 28 ÷ √2 = 14√2|square\'s diagonal = diameter → side 14√2'], null);
  PG('ga_lcm', 2021, 107, 'एका संख्येस 15, 11 आणि 12 यांनी भागले असता, प्रत्येक वेळी बाकी 4 उरते. तर ती संख्या खालील पर्यायांपैकी कोणती असू शकेल ?', ['660', '1984', '1316', '2636'], 1,
    ['लसावि(15, 11, 12) = 660|LCM = 660', 'संख्या = 660k + 4: 1984 = 660 × 3 + 4 ✓|1984 = 660 × 3 + 4'], null);
  PG('ga_simp', 2021, 108, '[(6.5 − 3.3 − 2.5)(2.25 + 0.25 + 3.2)] ÷ [(1.8 + 1.4)(6.5 − 3.3) − (2.25 + 0.25)(4.25 − 1.75)] = किती ?', ['1', '0', '2.5', '3.2'], 0,
    ['अंश = 0.7 × 5.7 = 3.99|top = 3.99', 'छेद = 3.2 × 3.2 − 2.5 × 2.5 = 10.24 − 6.25 = 3.99|bottom = 3.99', '⚡ a² − b² = (a − b)(a + b): (3.2 − 2.5)(3.2 + 2.5) = 0.7 × 5.7 → उत्तर 1'], null);
  PG('ga_area', 2021, 109, 'एका वर्तुळाकृती बागेमध्ये असणाऱ्या आयताकृती मैदानाची लांबी 56 मी. व रुंदी 42 मी. आहे. जर मैदानाचे चारही शिरोबिंदू वर्तुळाकृती जागेच्या परिघावर असतील; तर मैदान वगळता उर्वरित बागेचे क्षेत्रफळ किती चौ. मी. असेल ?', ['2135', '3850', '2352', '1498'], 3,
    ['आयताचा कर्ण = व्यास = √(56² + 42²) = 70 (3-4-5 × 14) → r = 35|diagonal = diameter = 70 → r = 35', 'वर्तुळ = 22/7 × 35 × 35 = 3850; मैदान = 2352|circle 3850; field 2352', '3850 − 2352 = 1498'], null);
  PG('ga_ratio', 2021, 110, 'सविताचे मासिक वेतन रु. 10000 असून ते वेदिकाच्या मासिक वेतनाच्या सव्वापट आहे. वेदिकाच्या मासिक वेतनाची रक्कम आसियाच्या मासिक वेतनाच्या दुप्पट असेल; तर सविता व आसिया यांच्या मासिक वेतनातील फरक किती रुपये आहे ?', ['रु. 6000', 'रु. 4000', 'रु. 3750', 'रु. 2000'], 0,
    ['वेदिका = 10000 ÷ 1.25 = 8000|Vedika = 8000', 'आसिया = 8000 ÷ 2 = 4000|Asiya = 4000', 'फरक = 6000 (⚠ 3750 हा उलटा गुणाकार केल्याचा सापळा)|difference 6000'], null);
  PG('ga_avg', 2021, 111, 'काही मुलांना प्रत्येकी 18 वह्या वाटायचे ठरले. परंतु प्रत्यक्षात प्रत्येकी 24 वह्या वाटल्या; तेव्हा 150 वह्या कमी पडल्या; तर त्या मुलांची संख्या किती असेल ?', ['18', '28', '22', '25'], 3,
    ['प्रत्येकाला 6 जास्त → एकूण 150 जास्त|6 more each → 150 more', 'मुले = 150 ÷ 6 = 25'], null);
  PG('ga_div', 2021, 113, '56 वस्तू समान वाटायच्या असतील; तर किती प्रकारे वाटता येतील ?', ['10', '8', '6', '4'], 1,
    ['प्रकार = 56 चे विभाजक|ways = factors of 56', '56 = 2³ × 7 → (3 + 1)(1 + 1) = 8|8 factors'], null);
  PG('ga_num', 2021, 114, 'दोन अंकी सम संख्यांची बेरीज किती ?', ['2500', '2475', '2530', '2430'], 3,
    ['10, 12, …, 98 → संख्या = (98 − 10) ÷ 2 + 1 = 45|45 numbers', 'बेरीज = संख्या × (पहिली + शेवटची) ÷ 2 = 45 × 108 ÷ 2 = 2430|sum = 45 × 108 ÷ 2'], null);
  PG('ga_div', 2021, 115, '(9 व 49), (11 व 111), (19 व 247), (21 व 85) आणि (12 व 33) यांपैकी सहमूळ संख्यांच्या जोड्या किती ?', ['पाच', 'दोन', 'तीन', 'चार'], 2,
    ['(9, 49) ✓ · (11, 111 = 3 × 37) ✓ · (21, 85) ✓|three co-prime pairs', '(19, 247 = 13 × 19) ✗ · (12, 33 — दोन्हींना 3) ✗', 'उत्तर: तीन (अंतरिम उत्तरसूचीत "चार" छापले आहे; गणिताने तीनच येते)|answer three (the interim key printed four)'], null);
  PG('ga_meas', 2021, 116, 'एके वर्षी महाराष्ट्र दिन शुक्रवारी आहे. तर त्याच वर्षी शिक्षक दिन कोणत्या वारी असेल ?', ['बुधवार', 'शुक्रवार', 'गुरुवार', 'शनिवार'], 3,
    ['1 मे → 5 सप्टेंबर: 30 + 30 + 31 + 31 + 5 = 127 दिवस|127 days', '127 ÷ 7 = बाकी 1 → शुक्रवार + 1 = शनिवार|remainder 1 → Saturday'], null);
  PG('ga_frac', 2021, 117, 'विशिष्ट रकमेच्या 7/18 पट रक्कम वेदला किंवा 2/5 पट रक्कम आलोकला किंवा 3/8 पट रक्कम सानियाला किंवा 6/11 पट रक्कम वीणाला दिली असेल; तर सर्वात कमी रक्कम कोणाला मिळेल ?', ['वेद', 'आलोक', 'सानिया', 'वीणा'], 2,
    ['दशांश: 7/18 ≈ 0.389, 2/5 = 0.4, 3/8 = 0.375, 6/11 ≈ 0.545', 'सर्वांत लहान 3/8 → सानिया'], null);
  PG('ga_geo', 2021, 118, '\'आयत हा …… असतो.\' हे विधान पूर्ण करण्यासाठी योग्य असणाऱ्या बाबी खालीलपैकी कोणत्या ? (अ) समांतरभुज चौकोन (ब) काटकोन चौकोन (क) समभुज चौकोन', ['फक्त \'अ\' आणि \'ब\'', 'फक्त \'ब\' आणि \'क\'', 'फक्त \'अ\' आणि \'क\'', 'तिन्ही \'अ\', \'ब\' आणि \'क\''], 0,
    ['आयत = समांतरभुज ✓, सर्व कोन काटकोन ✓|rectangle is a parallelogram ✓ with right angles ✓', 'सर्व बाजू समान नसतात → समभुज ✗ (तो चौरस)|sides not all equal → not a rhombus'], null);
  PG('ga_simp', 2021, 119, '[1½ + (5/8 − 1/4) × 0.24] = किती ?', ['5 2/5', '1.59', '15 9/10', '0.54'], 1,
    ['आधी कंस: 5/8 − 1/4 = 3/8 = 0.375|bracket = 0.375', 'BODMAS: 0.375 × 0.24 = 0.09 → 1.5 + 0.09 = 1.59'], null);
  PG('ga_vol', 2021, 120, 'एका घडणीत A, B, C, D हे चार आयत एका ओळीत असून E हा C च्या वर व F हा B च्या खाली आहे. या घडणीवरून तयार होणाऱ्या इष्टिकाचिती आकाराच्या पेटीच्या \'A\' च्या विरुद्ध पृष्ठावर कोणते अक्षर असेल ?', ['E', 'F', 'C', 'D'], 2,
    ['⚡ ओळीतील पृष्ठे: एक सोडून पुढचे समोरासमोर (1–3, 2–4)|⚡ in a row, faces one apart are opposite (1–3, 2–4)', 'A–C, B–D, E–F → A च्या विरुद्ध C'], null);
  PG('ga_meas', 2021, 106, 'प्रत्येकी 1.75 मी. समान मापाचे तुकडे करण्यासाठी सव्वा एकोणवीस मी. लांबीच्या दोरीची दोन्ही टोके जुळविली; तर त्या दुपदरी दोरीला किती ठिकाणी कापावे लागेल ?', ['6', '5', '10', '11'], 1,
    ['तुकडे = 19.25 ÷ 1.75 = 11|pieces = 11', 'टोकांचा जोड हा एक तुकडा-सीमा आधीच आहे → आणखी 10 सीमा हव्यात|the joint is already one boundary → 10 more needed', 'दुपदरी दोरीत एक काप = 2 सीमा → 10 ÷ 2 = 5|one cut on the doubled rope makes 2 → 5 cuts', '⚡ दुपदरी (टोके जुळवलेली) दोरी: काप = (तुकडे − 1) ÷ 2|⚡ doubled joined rope: cuts = (pieces − 1) ÷ 2'], null);

  // ── गणित PYQ 2017 (संच A, अधिकृत अंतिम उत्तरसूची 22-08-2017). सोडले: 103 (आकृतीतील चौकोन मोजा) ──
  const G17 = '(स्तंभालेख, शे. उपस्थिती: जून 60, जुलै 75, ऑगस्ट 80, सप्टेंबर 65, ऑक्टोबर 90)';
  PG('ga_num', 2017, 91, '21 या त्रिकोणी संख्येनंतर क्रमाने येणाऱ्या सातव्या त्रिकोणी संख्येचा पाया किती ?', ['15', '14', '13', '12'], 2,
    ['21 = 6 × 7 ÷ 2 → सहावी त्रिकोणी (पाया 6)|21 is the 6th (base 6)', 'पुढची सातवी → पाया 6 + 7 = 13|7 more → base 13'], null);
  PG('ga_work', 2017, 92, 'एक काम काही मजूर काही दिवसात पूर्ण करतात. जर मजुरांची संख्या 1⅓ पट केली, तर तेच काम पूर्ण करण्यास दिवसांची संख्या पूर्वीच्या संख्येच्या किती पट होईल ?', ['1⅓ पट', 'सव्वा पट', '4/5 पट', 'पाऊण पट'], 3,
    ['मजूर 4/3 पट → दिवस 3/4 पट = पाऊण पट (व्यस्त प्रमाण)|workers × 4/3 → days × 3/4'], null);
  PG('ga_num', 2017, 93, 'रोमन संख्यांच्या संदर्भाने विसंगत पर्याय कोणता ?', ['M भागिले XX', 'XL अधिक X', 'LXX वजा XX', 'L गुणिले C'], 3,
    ['1000 ÷ 20 = 50 · 40 + 10 = 50 · 70 − 20 = 50 → तिन्ही L|three give 50 = L', 'L × C = 5000 → विसंगत|5000 → odd one'], null);
  PG('ga_geo', 2017, 94, 'मिनिटकाटा 12 वर असतांना वेळ पाहिली, तेव्हा तासकाटा व मिनिटकाटा यांच्यात काटकोन तयार झालेला दिसला. तर आणखी दीड तासांनी त्या दोन काट्यात खालील पर्यायांपैकी किती मापाचा कोन होईल ?', ['15°', '165°', '130°', '135°'], 3,
    ['काटकोन → 3 किंवा 9 वाजले|3 or 9 o\'clock', '4:30 → 45° (पर्यायात नाही) · 10:30 → 300 − 165 = 135° ✓|4:30 gives 45° (not given) · 10:30 gives 135°', '⚡ दोन्ही शक्यता तपासा|⚡ test both cases'], null);
  PG('ga_logic', 2017, 95, 'खालील आकृतिबंधात रिकाम्या जागी असणारी संख्या कोणती ? 10, 15, 26, 35, 50, ?, 82, 99', ['62', '63', '64', '65'], 1,
    ['9 + 1, 16 − 1, 25 + 1, 36 − 1, 49 + 1, 64 − 1, 81 + 1, 100 − 1', '→ 63'], null);
  PG('ga_geo', 2017, 96, '132 सेमी परिघ असणाऱ्या वर्तुळावरील कोणतेही चार बिंदू परस्परांशी जोडून तयार झालेल्या चौरसाकृतीची बाजू किती सेमी असेल ?', ['21√2', '21', '14√2', '14'], 0,
    ['2πr = 132 → r = 21, व्यास 42|r = 21, d = 42', 'चौरसाचा कर्ण = व्यास → बाजू = 42 ÷ √2 = 21√2|side = 21√2'], null);
  PG('ga_meas', 2017, 97, 'प्रत्येकी 2.5 मीटर समान मापाचे तुकडे करण्यासाठी साडेसतरा मीटर लांबीच्या दोरीची दोन्ही टोके जुळविली; तर त्या दुपदरी दोरीला किती ठिकाणी कापावे लागेल ?', ['तीन', 'चार', 'सहा', 'सात'], 0,
    ['तुकडे = 17.5 ÷ 2.5 = 7|7 pieces', '⚡ काप = (तुकडे − 1) ÷ 2 = 3 (जोड ही एक सीमा, दुपदरीत एक काप = 2 सीमा)|⚡ cuts = (pieces − 1) ÷ 2 = 3'], null);
  PG('ga_lcm', 2017, 98, 'एका संख्येला 15, 11 आणि 12 ने भागले असता, प्रत्येक वेळी बाकी 4 उरते. तर ती संख्या खालील पर्यायांपैकी कोणती ?', ['2636', '1324', '1976', '660'], 1,
    ['लसावि = 660 → संख्या = 660k + 4|number = 660k + 4', '1324 = 660 × 2 + 4 ✓'], null);
  PG('ga_simp', 2017, 99, '[(1.8 + 1.4)(6.5 − 3.3) − (2.25 + 0.25)(4.25 − 1.75)] ÷ [(6.5 − 3.3 − 2.5)(2.25 + 0.25 + 3.2)] = किती ?', ['1', '0', '2.5', '3.2'], 0,
    ['अंश = 3.2² − 2.5² = (3.2 − 2.5)(3.2 + 2.5) = 0.7 × 5.7|top = 0.7 × 5.7', 'छेद = 0.7 × 5.7 → उत्तर 1|bottom = 0.7 × 5.7 → 1'], null);
  PG('ga_area', 2017, 100, 'एका वर्तुळाकृती बागेच्या मध्ये असणाऱ्या आयताकृती मैदानाची लांबी 56 मीटर असून संपूर्ण बागेचे क्षेत्रफळ 3850 चौ.मी. आहे. जर मैदानाचे चारही शिरोबिंदू वर्तुळाकृती बागेच्या परिघावर असतील; तर मैदानाची रुंदी किती ?', ['42 मी.', '48 मी.', '50 मी.', '54 मी.'], 0,
    ['πr² = 3850 → r² = 1225 → r = 35, व्यास 70|r = 35, d = 70', 'कर्ण = व्यास: √(70² − 56²) = 42 (3-4-5 × 14)|width = 42'], null);
  PG('ga_ratio', 2017, 101, 'सविताचे मासिक वेतन 10,000 रू असून ते वेदिकाच्या मासिक वेतनाच्या सव्वापट आहे. वेदिकाच्या मासिक वेतनाची रक्कम असियाच्या मासिक वेतनाच्या दुप्पट असेल; तर तिघींचे एकूण मासिक वेतन किती रूपये ?', ['28750', '22000', '24750', '34000'], 1,
    ['वेदिका = 10000 ÷ 1.25 = 8000; असिया = 4000|Vedika 8000; Asiya 4000', '10000 + 8000 + 4000 = 22000'], null);
  PG('ga_avg', 2017, 102, 'काही मुलांना प्रत्येकी 25 वह्या वाटायचे ठरले. परंतु प्रत्यक्षात प्रत्येकी 32 वह्या वाटल्या. तेव्हा 196 वह्या कमी पडल्या; तर त्या मुलांची संख्या किती असेल ?', ['25', '28', '35', '32'], 1,
    ['प्रत्येकी 7 जास्त → 196 ÷ 7 = 28|7 more each → 28'], null);
  PG('ga_div', 2017, 104, '36 वस्तू समान वाटायच्या असतील तर किती प्रकारे वाटता येतील ?', ['10', '9', '8', '7'], 1,
    ['36 = 2² × 3² → विभाजक (2 + 1)(2 + 1) = 9|9 factors'], null);
  PG('ga_num', 2017, 105, 'दोन अंकी विषम संख्यांची बेरीज किती ?', ['2500', '2430', '2825', '2475'], 3,
    ['11 ते 99: 45 संख्या|45 numbers', '45 × (11 + 99) ÷ 2 = 2475'], null);
  PG('ga_div', 2017, 106, '(8 व 25), (25 व 26), (12 व 101), (9 व 39) आणि (17 व 187) यापैकी सहमूळ संख्यांच्या जोड्या किती ?', ['दोन', 'तीन', 'चार', 'पाच'], 1,
    ['(8, 25) ✓ (25, 26) ✓ (12, 101) ✓|three ✓', '(9, 39) — 3 सामाईक ✗ · (17, 187 = 11 × 17) ✗'], null);
  PG('ga_meas', 2017, 107, 'एके वर्षी महाराष्ट्र दिन बुधवारी आहे; तर त्याच वर्षी स्वातंत्र्यदिन कोणत्या वारी असेल ?', ['गुरुवार', 'बुधवार', 'शुक्रवार', 'शनिवार'], 0,
    ['1 मे → 15 ऑगस्ट: 30 + 30 + 31 + 15 = 106|106 days', '106 ÷ 7 = बाकी 1 → गुरुवार|remainder 1 → Thursday'], null);
  PG('ga_frac', 2017, 108, 'विशिष्ट रकमेच्या 7/18 पट रक्कम वेदला किंवा 2/5 पट रक्कम आलोकला किंवा 3/8 पट रक्कम सानियाला किंवा 6/11 पट रक्कम वीणाला दिली असेल; तर अनुक्रमे सर्वात कमी आणि सर्वात जास्त रक्कम कोणाला मिळेल ?', ['आलोक-वेद', 'वेद-आलोक', 'सानिया-वीणा', 'वीणा-सानिया'], 2,
    ['0.389, 0.4, 0.375, 0.545', 'कमी 3/8 (सानिया), जास्त 6/11 (वीणा)|least Saniya, most Veena'], null);
  PG('ga_geo', 2017, 109, '\'चौरस हा …… असतो\' हे विधान पूर्ण करण्यासाठी योग्य ठरणाऱ्या बाबी खालील पर्यायांपैकी कोणत्या ? (अ) समांतरभुज चौकोन (ब) समभुज चौकोन (क) काटकोन चौकोन', ['फक्त \'अ\' आणि \'ब\'', 'फक्त \'ब\' आणि \'क\'', 'फक्त \'क\' आणि \'अ\'', 'तिन्ही \'अ\', \'ब\' आणि \'क\''], 3,
    ['चौरस: संमुख बाजू समांतर ✓, सर्व बाजू समान ✓, सर्व कोन काटकोन ✓|square has all three'], null);
  PG('ga_simp', 2017, 110, '[1½ − (5/8 ÷ 1/4) × 0.24] = किती ?', ['(−0.24)', '(0.9)', '(−0.9)', '(0.24)'], 1,
    ['5/8 ÷ 1/4 = 5/8 × 4 = 2.5|= 2.5', '2.5 × 0.24 = 0.6 → 1.5 − 0.6 = 0.9'], null);
  PG('ga_vol', 2017, 111, 'एका घडणीत A, B, C, D हे चार आयत एका ओळीत असून E हा C च्या वर व F हा B च्या खाली आहे. या घडणीवरून तयार होणाऱ्या इष्टिकाचिती आकाराच्या पेटीच्या \'F\' च्या विरुद्ध पृष्ठावर कोणते अक्षर असेल ?', ['A', 'D', 'B', 'E'], 3,
    ['ओळीबाहेरील दोन पृष्ठे (E, F) नेहमी समोरासमोर|the two faces off the row face each other', 'F च्या विरुद्ध E'], null);
  PG('ga_lcm', 2017, 112, 'तीन पेट्यांमध्ये अनुक्रमे 231, 252 व 126 वह्या आहेत. त्या पेट्यांतील वह्यांचे समान वह्या असलेले गठ्ठे करायचे असल्यास; प्रत्येक गठ्ठ्यात जास्तीत जास्त किती वह्या घ्याव्यात ?', ['42', '21', '6', '7'], 1,
    ['मसावि(231, 252, 126) = 21|HCF = 21'], null);
  PG('ga_num', 2017, 113, '86.285 या संख्येतील उजवीकडील \'8\' ची स्थानिक किंमत डावीकडील \'8\' च्या स्थानिक किंमतीच्या किती पट आहे ?', ['10⁻³', '10²', '10³', '10⁻²'], 0,
    ['डावा 8 = 80 · उजवा 8 = 0.08|80 and 0.08', '0.08 ÷ 80 = 0.001 = 10⁻³', '⚡ एकाच अंकासाठी: 10^(स्थानांतील अंतर), उजवा लहान → ऋण घात|⚡ same digit: 10^(gap), right one smaller → negative power'], null);
  PG('ga_geo', 2017, 114, 'एका समभुज चौकोनात एका शिरोबिंदूशी बाजू व कर्ण यांच्यातील कोन 20° आहे. त्या शिरोबिंदूच्या शेजारच्या शिरोबिंदूवरील, बाजू पुढे वाढवून तयार झालेला बाह्यकोन b = किती ?', ['20°', '30°', '40°', '50°'], 2,
    ['कर्ण कोन दुभागतो → त्या शिरोबिंदूचा कोन 40°|diagonal halves the angle → 40°', 'शेजारचा कोन 140° → बाह्यकोन 180 − 140 = 40°|neighbour 140° → exterior 40°'], null);
  PG('ga_area', 2017, 115, '9 सेमी × 40 सेमी आयताकृती रंगीत कागदाच्या दोन्ही कर्णांवर कापून चार पताका तयार केल्या; तर त्यातील दोन लहान पताकांची एकूण परिमिती किती सेमी असेल ?', ['262', '180', '100', '50'], 2,
    ['कर्ण 41 → अर्धा 20.5|half diagonal 20.5', 'लहान पताका: 9 + 20.5 + 20.5 = 50 → दोन = 100|small flag 50 → two = 100'], null);
  PG('ga_simp', 2017, 116, '(x² + x − 20) ÷ (x + 5) = 0 असेल; तर \'x\' = किती ?', ['4', '−4', '5', '−5'], 0,
    ['x² + x − 20 = (x + 5)(x − 4) → x − 4 = 0 → x = 4'], null);
  PG('ga_ratio', 2017, 117, 'फक्त काही 500 रूपये किंमतीच्या व काही 2000 रूपये किंमतीच्या नोटा असलेल्या पिशवीत 30500 रूपये आहेत; तर त्या पिशवीत खालील पर्यायांपैकी 500 रूपये किंमतीच्या किती नोटा असू शकतील ?', ['31', '27', '51', '37'], 3,
    ['a + 4b = 61 → a ला 4 ने भागल्यास बाकी 1|a leaves remainder 1 on ÷4', '37 = 4 × 9 + 1 ✓ (b = 6)'], null);
  PG('ga_geo', 2017, 118, 'एका कोनाचा पूरककोन आणि कोटिकोन यांच्या मापांची बेरीज 150° आहे; तर त्या कोनाचे माप किती ?', ['40°', '50°', '60°', '70°'], 2,
    ['270 − 2x = 150 → x = 60°'], null);
  PG('ga_stat', 2017, 119, `आलेखाचे निरीक्षण करा ${G17}. जून महिन्याची विद्यार्थी उपस्थिती ऑगस्ट महिन्याच्या विद्यार्थी उपस्थितीच्या शे. कितीने कमी आहे ?`, ['25', '20', '33⅓', '75'], 0,
    ['फरक 20; "ऑगस्टच्या" → 20 ÷ 80 × 100 = 25|20 on 80 → 25%'], null);
  PG('ga_stat', 2017, 120, `आलेखाचे निरीक्षण करा ${G17}. किती महिन्यात विद्यार्थ्यांची शे. उपस्थिती पाच महिन्यांतील शे. सरासरी उपस्थितीपेक्षा जास्त आहे ?`, ['एक', 'दोन', 'तीन', 'चार'], 2,
    ['सरासरी 74 → जुलै, ऑगस्ट, ऑक्टोबर जास्त → तीन|average 74 → three months above'], null);

  // ── गणित PYQ 2016 (अधिकृत उत्तरसूची उपलब्ध नाही → उत्तर गणिताने, PGN). सोडले: 99 (छपाई अस्पष्ट, दोन पर्याय वेगळे येतात), 114 (आकृतीतील चौकोन मोजा) ──
  const G16 = '(स्तंभालेख, शेकडा साक्षर लोकसंख्या: गाव अ 85, ब 60, क 80, ड 75)';
  PGN('ga_num', 2016, 91, '6, 36, 66 आणि 136 या कोणत्या प्रकारच्या संख्या आहेत ?', ['चौरस संख्या', 'आयत संख्या', 'पंचकोनी संख्या', 'त्रिकोणी संख्या'], 3,
    ['⚡ त्रिकोणी संख्या: 8 × T + 1 हा पूर्ण वर्ग|⚡ triangular: 8T + 1 is a perfect square', '6 = 3 × 4 ÷ 2, 36 = 8 × 9 ÷ 2, 66 = 11 × 12 ÷ 2, 136 = 16 × 17 ÷ 2', '36 चौरसही आहे, पण 6, 66, 136 नाहीत → त्रिकोणी|36 is square too, but not the others'], null);
  PGN('ga_frac', 2016, 92, 'एकूण रक्कमेपैकी \'A\' कडे 0.6 पट आणि \'B\' कडे 2/5 पट रक्कम आहे. जर \'B\' पेक्षा \'A\' कडे 560 रुपये जास्त आहेत, तर \'A\' कडील रक्कम किती रुपये असेल ?', ['2800', '1680', '1120', '2250'], 1,
    ['फरक = 0.6 − 0.4 = 0.2 पट = 560 → एकूण 2800|0.2 = 560 → total 2800', 'A = 0.6 × 2800 = 1680 (⚠ 2800 = एकूण, सापळा)|A = 1680'], null);
  PGN('ga_vol', 2016, 93, 'प्रत्येक पृष्ठावर एक याप्रमाणे \'A\' ते \'F\' अशी सहा अक्षरे असलेल्या घनाकृतीच्या तीन मांडण्या दिल्या आहेत: (1) वर E, समोर A, उजवीकडे F · (2) वर F, समोर C, उजवीकडे E · (3) वर D, समोर F, उजवीकडे A. यावरून \'C\'च्या विरुद्ध पृष्ठावर कोणते अक्षर असेल ?', ['B', 'D', 'A', 'E'], 2,
    ['एका चित्रात एकत्र दिसणारी पृष्ठे शेजारची, समोरासमोरची कधीच नाहीत|faces seen together are neighbours', 'F च्या शेजारी E, A, C, D → F च्या विरुद्ध B|F touches E, A, C, D → opposite B', 'A च्या शेजारी E, F, D → A च्या विरुद्ध C|A touches E, F, D → opposite C'], null);
  PGN('ga_div', 2016, 94, 'खालील पर्यायात दर्शविलेल्या संख्येइतक्या वस्तू काही मुलांना समान वाटायच्या असतील, तर कोणत्या वस्तूंचे समान वाटप होणार नाही ?', ['3179', '3469', '3509', '3729'], 1,
    ['समान वाटप होत नाही = 1 व स्वतःशिवाय विभाजक नाही = मूळ संख्या|cannot be shared = prime', '3179 = 11 × 17 × 17 · 3509 = 11 × 11 × 29 · 3729 = 3 × 1243|others factorise', '⚡ 11 ची कसोटी: एकाआड अंकांच्या बेरजांचा फरक 0 / 11|⚡ test 11: alternate-digit sums differ by 0 or 11'], null);
  PGN('ga_simp', 2016, 95, 'योग्य नित्य समानता दर्शविणारा पर्याय कोणता ?', ['1/x² + 2x + x² = (x + 1/x)²', '1/x² − x² = (x − 1/x)(x + 1/x)', '(1/x + x)² = (1/x − x)² − 4', '1/(9x²) − 2 + (3x)² = (1/(3x) − 3x)²'], 3,
    ['(a − b)² = a² − 2ab + b²: a = 1/(3x), b = 3x → 2ab = 2|2ab = 2 ✓', '(1) मध्ये 2x नव्हे 2 हवे · (2) चिन्ह उलटे · (3) + 4 हवे|the others have a slip'], null);
  PGN('ga_geo', 2016, 96, 'एका वर्तुळाकृती बागेला चारपदरी कुंपण घालण्यासाठी 1760 मी. काटेरी तार लागली. त्या बागेच्या कडेने समान अंतरावर चार विजेचे खांब असतील, तर प्रत्येक दोन लगतच्या खांबातील अंतर किती मीटर असेल ?', ['70', '110√2', '70√2', '110'], 2,
    ['परीघ = 1760 ÷ 4 = 440 → r = 70|circumference 440 → r = 70', 'वर्तुळावर समान अंतरावरील 4 बिंदू = चौरस → बाजू = r√2 = 70√2|4 equal points form a square → side = r√2'], null);
  PGN('ga_simp', 2016, 97, 'खालील पर्यायातील पूर्ण वर्ग असणाऱ्या संख्यांची जोडी कोणती ?', ['52.90 आणि 0.625', '3.240 आणि 5.29', '6.25 आणि 84.10', '32.40 आणि 0.841'], 1,
    ['⚡ दशांशानंतरचे अंक सम संख्येत हवेत (शेवटचे 0 काढून)|⚡ even count of decimal digits (drop trailing 0s)', '3.24 = 1.8², 5.29 = 2.3²'], null);
  PGN('ga_ratio', 2016, 98, 'काही 100 रुपये आणि काही 50 रुपये किंमतीच्या नोटा असलेल्या पाकिटात पावणे सहासष्ट हजार रुपये आहेत. यावरून त्या पाकिटात फक्त 50 रुपये किमतीच्या नोटांची संख्या किती असू शकेल ?', ['1012', '1315', '658', '723'], 3,
    ['पावणे सहासष्ट हजार = 65,750 → 2a + b = 1315|65,750 → 2a + b = 1315', 'b विषम हवी (1315 विषम) व 1315 पेक्षा कमी (100 च्याही नोटा आहेत) → 723|b odd and below 1315 → 723'], null);
  PGN('ga_ratio', 2016, 100, '9 आंब्यांची किंमत 396 रुपये आहे; तर 4¾ डझन आंब्यांची किंमत किती रुपये ?', ['1870', '2090', '2508', '3036'], 2,
    ['एक आंबा = 44|one mango = 44', '4¾ डझन = 57 आंबे → 57 × 44 = 2508|57 mangoes → 2508'], null);
  PGN('ga_frac', 2016, 101, 'खालीलपैकी योग्य रूपांतर असणाऱ्या जोड्या कोणत्या ? (अ) पावणे आठ = 31/4 (ब) साडेबारा = 1250/100 (क) सव्वा अठ्ठावीस = 28.025 (ड) 10 3/5 = 103/5', ['फक्त \'अ\' आणि \'ब\'', 'फक्त \'क\' आणि \'ड\'', 'फक्त \'अ\' \'ब\' आणि \'क\'', 'फक्त \'ब\', \'क\' आणि \'ड\''], 0,
    ['पावणे आठ = 7.75 = 31/4 ✓ · साडेबारा = 12.5 ✓|✓ ✓', 'सव्वा अठ्ठावीस = 28.25 ✗ · 10 3/5 = 53/5 ✗'], null);
  PGN('ga_simp', 2016, 102, '[(3.6 × 3.6) + (1.8 × 1.8) + (3.6 × 3.6)] ÷ [(2 × 1.8) + (3.6 − 1.8)] = किती ?', ['1.8', '3.6', '5.4', '1'], 2,
    ['अंश = 12.96 + 3.24 + 12.96 = 29.16 · छेद = 3.6 + 1.8 = 5.4|29.16 ÷ 5.4', '= 5.4'], null);
  PGN('ga_area', 2016, 103, 'समद्विभुज समलंब चौकोन PQTU मध्ये रेख PU ∥ रेख QT, l(UT) = 15 सेमी, l(QR) = 9 सेमी आणि l(QT) = 38 सेमी. P व U मधून QT वर PR व US हे लंब आहेत. दोन टोकांचे त्रिकोण रेखांकित व मधला आयत PRSU रेखांकित न केलेला आहे, तर दोन्ही प्रकारच्या भागांच्या परिमितीतील फरक किती सेमी ?', ['8', '16', '24', '32'], 0,
    ['उंची = √(15² − 9²) = 12 (9-12-15)|height 12', 'त्रिकोण 9 + 12 + 15 = 36, दोन = 72 · आयत: RS = 38 − 18 = 20 → 2(20 + 12) = 64|72 and 64', 'फरक 8'], null);
  PGN('ga_frac', 2016, 104, '2/7 व 3/5 या दोन संख्यांच्या दरम्यानची सर्वात मोठी संख्या खालील पर्यायांपैकी कोणती ?', ['3/4', '5/9', '4/11', '2/3'], 1,
    ['मर्यादा 0.29 ते 0.6 → 3/4 (0.75) व 2/3 (0.67) बाहेर|0.75 and 0.67 are outside', 'आत 5/9 (0.56) व 4/11 (0.36) → मोठी 5/9'], null);
  PGN('ga_meas', 2016, 105, 'समान तुकडे करण्यासाठी 105मी. मापाच्या दोरीचे दोन्ही टोके जुळविली. त्यानंतर त्या दुपदरी दोरीला तीन ठिकाणी कापले, तर प्रत्येक तुकड्याची लांबी किती असेल ?', ['17.5 मी.', '1312 सेमी.', '21 मी.', '1500 सेमी.'], 3,
    ['⚡ दुपदरी जोडलेली दोरी: तुकडे = 2 × काप + 1 = 7|⚡ pieces = 2 × cuts + 1 = 7', '105 ÷ 7 = 15 मी = 1500 सेमी (उत्तर सेमीमध्ये!)|15 m = 1500 cm'], null);
  PGN('ga_avg', 2016, 106, 'चार वर्षांपूर्वी हमीदा व अक्षदा यांचे एकूण वय 41 वर्षे होते. जर हमीदा अक्षदापेक्षा 3 वर्षांनी लहान आहे; तर अक्षदाचे पाच वर्षानंतरचे वय किती वर्षे असेल ?', ['23', '26', '28', '31'], 3,
    ['आजची बेरीज = 41 + 8 = 49|sum today 49', 'अक्षदा = (49 + 3) ÷ 2 = 26 → 5 वर्षांनी 31|26 → 31'], null);
  PGN('ga_area', 2016, 107, '2.2 मी. × 1.5 मी. मापाच्या पॉलिथिनच्या कागदापासून 15 सेमी. × 10 सेमी. मापाच्या दुधाच्या किती पिशव्या तयार करता येतील ?', ['110', '220', '1100', '2200'], 1,
    ['220 ÷ 10 = 22 व 150 ÷ 15 = 10 → 22 × 10 = 220|22 × 10 = 220', '⚡ क्षेत्रफळांचा भागाकार: 33000 ÷ 150 = 220|⚡ area ÷ area'], null);
  PGN('ga_logic', 2016, 108, 'खालील पदांच्या श्रेणीत प्रश्नचिन्हाच्या जागी असणारे पद कोणते ? 2, 6, 20, ?, 110, 156', ['72', '90', '42', '56'], 2,
    ['1 × 2, 2 × 3, 4 × 5, ?, 10 × 11, 12 × 13|consecutive products', 'मोठे अवयव 2, 3, 5, ?, 11, 13 = मूळ संख्या → 7 → 6 × 7 = 42|bigger factors are primes → 7 → 42'], null);
  PGN('ga_div', 2016, 109, 'मूळ संख्यांचा गट दर्शविणारा पर्याय कोणता ?', ['[139, 179, 149, 199]', '[179, 119, 199, 149]', '[139, 119, 199, 179]', '[119, 139, 149, 199]'], 0,
    ['119 = 7 × 17 → ज्या गटात 119 तो बाद|119 = 7 × 17', 'उरलेला गट (1)'], null);
  PGN('ga_meas', 2016, 110, '2012 साली प्रजासत्ताक दिन गुरुवारी साजरा झाला; तर त्याच वर्षातील लोकमान्य टिळक पुण्यतिथीचा वार कोणता ?', ['मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार'], 1,
    ['टिळक पुण्यतिथी 1 ऑगस्ट|1 August', '26 जाने → 1 ऑग: 5 + 29 + 31 + 30 + 31 + 30 + 31 + 1 = 188 → बाकी 6|188 → remainder 6', 'गुरुवार + 6 = बुधवार|Thursday + 6 = Wednesday'], null);
  PGN('ga_simp', 2016, 111, 'जर (x² − 2x − 24) ÷ (x + 4) = 0 असेल; तर x = किती ?', ['6', '8', '12', '3'], 0,
    ['x² − 2x − 24 = (x − 6)(x + 4) → x − 6 = 0 → x = 6'], null);
  PGN('ga_avg', 2016, 112, 'क्रमवार दहा सम संख्यांची बेरीज 870 आहे; तर त्यातील फक्त सातव्या व आठव्या संख्येची बेरीज किती ?', ['482', '386', '282', '182'], 3,
    ['सरासरी 87 → पाचवी 86, सहावी 88|average 87 → 5th 86, 6th 88', 'सातवी 90, आठवी 92 → 182'], null);
  PGN('ga_geo', 2016, 113, 'खालील पर्यायांतील दोन्ही वेळांत घड्याळातील तासकाटा व मिनिटकाटा यांच्यात होणारे कोन एकरूप आहेत. त्यातील विसंगत पर्याय कोणता ?', ['2:20 आणि 10:40', '3:25 आणि 8:35', '6:10 आणि 5:50', '7:05 आणि 4:55'], 0,
    ['⚡ आरशातील जोडी: तास + तास = 11 व मिनिटे + मिनिटे = 60 (किंवा 12 व 0)|⚡ mirror pair: hours add to 11 and minutes to 60', '2:20 ची जोडी 9:40 हवी, 10:40 नव्हे → 50° ≠ 80°|2:20 pairs with 9:40, not 10:40'], null);
  PGN('ga_num', 2016, 115, '7 * 87 * 4 संख्येत \'*\'च्या जागी समान अंक असून त्याच्या स्थानिक किमतीतील फरक 59940 आहे, तर तो अंक कोणता ?', ['5', '6', '7', '8'], 1,
    ['स्थाने: दहा हजार व दहं → a × 10000 − a × 10 = 9990a|9990a', '59940 ÷ 9990 = 6'], null);
  PGN('ga_num', 2016, 116, '[I/C भागिले V गुणिले (L गुणिले M)] = किती ?', ['L', 'V', 'C', 'D'], 2,
    ['I/C = 1/100 → ÷ 5 = 1/500|1/500', '× (50 × 1000) = 50000 ÷ 500 = 100 = C'], null);
  PGN('ga_geo', 2016, 117, 'खालीलपैकी योग्य विधाने कोणती ? (अ) एकरूप बाजू असणाऱ्या समांतरभुज चौकोनाला \'समभुज चौकोन\' म्हणतात. (ब) एकरूप कोन असणाऱ्या समांतरभुज चौकोनाला \'आयत\' म्हणतात. (क) एकरूप बाजू असणाऱ्या आयताला \'चौरस\' म्हणतात.', ['फक्त \'अ\' आणि \'ब\'', 'फक्त \'ब\' आणि \'क\'', 'फक्त \'अ\' आणि \'क\'', 'तिन्ही \'अ\', \'ब\' आणि \'क\''], 3,
    ['समांतरभुज + सर्व बाजू समान = समभुज ✓ · + सर्व कोन समान = आयत ✓ · आयत + बाजू समान = चौरस ✓|all three ✓'], null);
  PGN('ga_stat', 2016, 118, `स्तंभालेखाचे निरीक्षण करा ${G16} (चारही गावांची लोकसंख्या समान मानून). जर चारही गावांतील एकूण निरक्षर लोकसंख्या 6325 असेल; तर त्या गावांतील एकूण लोकसंख्या किती ?`, ['25700', '25100', '25900', '25300'], 3,
    ['निरक्षर %: 15 + 40 + 20 + 25 = 100% = एका गावाची लोकसंख्या|illiterate % add to 100% = one village', 'एका गावात 6325 → चार गावे 25300|one village 6325 → four 25300'], null);
  PGN('ga_stat', 2016, 119, `स्तंभालेखाचे निरीक्षण करा ${G16}. 'ड' गावातील निरक्षर लोकसंख्या ही साक्षर लोकसंख्येच्या किती पट आहे ?`, ['3', '1/3', '2/3', '3/2'], 1,
    ['ड: साक्षर 75%, निरक्षर 25% → 25/75 = 1/3'], null);
  PGN('ga_ped', 2016, 120, '\'पुनर्रचित अभ्यासक्रम 2012\' नुसार इयत्ता चौथीच्या गणित विषयाच्या पाठ्यक्रम रचनेतील सात क्षेत्रात खालीलपैकी कोणत्या नव्या क्षेत्राचा/क्षेत्रांचा स्वतंत्रपणे समावेश केलेला आहे ? (अ) अपूर्णांक (ब) आकृतिबंध (क) मापन', ['फक्त \'अ\'', 'फक्त \'ब\'', 'फक्त \'अ\' आणि \'ब\'', 'फक्त \'ब\' आणि \'क\''], 1,
    ['अपूर्णांक व मापन ही जुनी क्षेत्रे; "आकृतिबंध" (pattern) हे 2012 चे नवे स्वतंत्र क्षेत्र|patterns was the new separate area in 2012'], null);

  // ── गणित PYQ 2014 (अधिकृत उत्तरसूची उपलब्ध नाही → उत्तर गणिताने काढलेले, PGN). सोडले: 93 (5⁻² अस्पष्ट), 95 व 107 (आकृती), 112 व 115 (दोन अर्थ), 118–119 (वृत्तालेखाचे कोन 360° होत नाहीत), 120 (उत्तर संदिग्ध) ──
  PGN('ga_div', 2014, 91, 'खालीलपैकी जोडमूळ संख्यांचा पर्याय कोणता ?', ['129, 131', '139, 141', '179, 181', '159, 161'], 2,
    ['जोडमूळ = 2 च्या फरकाच्या दोन्ही मूळ संख्या|twin primes = two primes differing by 2', '129 = 3 × 43, 141 = 3 × 47, 159 = 3 × 53, 161 = 7 × 23 → फक्त 179, 181|only 179, 181', '⚡ आधी अंकबेरीज 3 ने तपासा|⚡ test digit sum for 3 first'], null);
  PGN('ga_num', 2014, 92, '13 ते 88 या संख्यांमधील सम संख्या आणि विषम संख्या यांच्या बेरजेतील फरक किती ?', ['38', '39', '37', '40'], 0,
    ['सम 14…88 = 38, विषम 13…87 = 38|38 evens, 38 odds', '⚡ जोड्या (14 − 13), (16 − 15)… प्रत्येकी 1 → 38 × 1 = 38|⚡ pairs differ by 1 → 38'], null);
  PGN('ga_meas', 2014, 94, 'स्वराजचा सातवा वाढदिवस 13 डिसेंबर, 2014 ला शनिवारी आहे; तर त्याच्या जन्मदिवसाचा वार कोणता ?', ['गुरुवार', 'शुक्रवार', 'शनिवार', 'रविवार'], 0,
    ['जन्म 13 डिसेंबर 2007 → 7 वर्षे, त्यात लीप दिवस 2 (2008, 2012)|born 13 Dec 2007 → 7 years with 2 leap days', 'विषम दिवस = 7 + 2 = 9 → बाकी 2|odd days = 9 → 2', 'शनिवार − 2 = गुरुवार|Saturday − 2 = Thursday'], null);
  PGN('ga_vol', 2014, 96, 'दोन मीटर उंची व 70 सेमी. त्रिज्या असलेली वृत्तचिती आकाराची पाण्याची टाकी एका नळाने अर्ध्या तासात 1/8 भाग भरते. याप्रमाणे आणखी दोन तास टाकी भरल्यानंतर उर्वरित भागात किती लिटर पाणी मावेल ?', ['1925', '1155', '1540', '770'], 1,
    ['घनफळ = πr²h = 22/7 × 0.7 × 0.7 × 2 = 3.08 मी³ = 3080 लिटर|3.08 m³ = 3080 L', 'अर्धा तास + आणखी 2 तास = 5 अर्धे तास → 5/8 भरली|5 half-hours → 5/8 full', 'उरलेले 3/8 × 3080 = 1155 लिटर'], null);
  PGN('ga_lcm', 2014, 97, 'काही पेट्यांत समान संख्येत पुस्तके ठेवायची आहेत. प्रत्येक पेटीत 28 किंवा 12 किंवा 16 पुस्तके ठेवली. प्रत्येक वेळी शेवटच्या पेटीत 3 पुस्तके कमी पडतात, तर पुस्तकांची एकूण संख्या खालील पर्यायांपैकी किती असू शकेल ?', ['1011', '672', '1341', '361'], 2,
    ['लसावि(28, 12, 16) = 336|LCM = 336', '"3 कमी पडतात" → संख्या = 336k − 3: 1344 − 3 = 1341|3 short → 336k − 3 = 1341'], null);
  PGN('ga_profit', 2014, 98, '12 वस्तूंची विक्री किंमत 15 वस्तूंच्या खरेदी किंमतीएवढी आहे, तर या व्यवहारातील नफा किंवा तोटा किती ?', ['शे. 25 नफा', 'शे. 20 नफा', 'शे. 25 तोटा', 'शे. 20 तोटा'], 0,
    ['⚡ विक्री कमी वस्तूंची = खरेदी जास्त वस्तूंची → नफा|⚡ fewer sold = more bought → profit', 'नफा = (15 − 12) ÷ 12 × 100 = 25%|(15 − 12) ÷ 12 = 25%'], null);
  PGN('ga_meas', 2014, 99, 'एका धावण्याच्या शर्यतीत चार स्पर्धकांनी पूर्ण केलेले अंतर खालील पर्यायांत दर्शविलेले आहे. त्यातील सर्वाधिक अंतर कोणते ?', ['115.28 हेक्टो मी.', '90270 डेसि. मी.', '1272.1 मी.', '727.63 डेका मी.'], 0,
    ['सगळे मीटरमध्ये: 11528 · 9027 · 1272.1 · 7276.3|all in metres', 'सर्वाधिक 11528 मी = 115.28 हेक्टो मी'], null);
  PGN('ga_geo', 2014, 100, 'एका घड्याळातील मिनिटकाटा व तासकाटा यांच्यात सकाळी 8 ते दुपारी 12 वाजेपर्यंत होणाऱ्या काटकोनांची संख्या संध्याकाळी 4 ते 6 वाजेपर्यंत होणाऱ्या काटकोनांच्या संख्येपेक्षा कितीने जास्त असेल ?', ['तीन', 'एक', 'चार', 'दोन'], 0,
    ['⚡ साधारण दर तासाला 2 काटकोन, पण 3 व 9 वाजता एकच मोजला जातो|⚡ about 2 per hour, but at 3 and 9 o\'clock the two meet in one', '8 ते 12: 8:27, 9:00, 9:33, 10:05, 10:38, 11:11, 11:44 = 7|8 to 12 = 7', '4 ते 6: 4:05, 4:38, 5:11, 5:44 = 4 → फरक 3|4 to 6 = 4 → 3 more'], null);
  PGN('ga_geo', 2014, 101, 'वर्तुळाकृती हिरवळीच्या जागेवर □ABCD असे आयताकृती मैदान तयार केले (चारही शिरोबिंदू वर्तुळावर). त्यावेळी मैदानाची रुंदी जास्तीत जास्त 10.5 मी. झाली. m(कंस DXC) = 60° असेल, तर वर्तुळाकृती जागेला चार पदरी कुंपण घालण्यासाठी एकूण किती मीटर काटेरी तार लागेल ?', ['99', '264', '132', '63'], 1,
    ['60° च्या कंसाची जीवा = त्रिज्या (समभुज त्रिकोण) → r = 10.5|chord of a 60° arc = radius → r = 10.5', 'परीघ = 2 × 22/7 × 10.5 = 66 मी → चार पदरी = 264 मी|circumference 66 → 4 rounds = 264'], null);
  PGN('ga_num', 2014, 102, '6, 0, 7 आणि 3 यातील प्रत्येक अंक एकेकदाच वापरून चार अंकी जास्तीत जास्त किती सम संख्या तयार होतील ?', ['24', '10', '18', '12'], 1,
    ['शेवटी 0: बाकी 3 अंक → 3 × 2 × 1 = 6|ending 0: 6', 'शेवटी 6: पहिल्या जागी 0 नाही → 2 × 2 × 1 = 4|ending 6: 4', '6 + 4 = 10'], null);
  PGN('ga_simp', 2014, 103, 'दोन संख्यांच्या बेरजेचा वर्ग 3969 असून त्याच दोन संख्यांचा गुणाकार 972 आहे, तर त्या संख्यांतील फरक किती ?', ['9', '36', '69', '99'], 0,
    ['⚡ (a − b)² = (a + b)² − 4ab = 3969 − 3888 = 81|⚡ (a − b)² = (a + b)² − 4ab', 'a − b = 9'], null);
  PGN('ga_num', 2014, 104, '92 ही संख्या 83 वेळा घेऊन गुणाकार केल्यास गुणाकार संख्येच्या एकक स्थानी कोणता अंक असेल ?', ['2', '4', '8', '6'], 2,
    ['एकक अंक 2 चे चक्र: 2, 4, 8, 6 (दर 4)|units of 2ⁿ cycle 2, 4, 8, 6', '83 ÷ 4 = बाकी 3 → तिसरा = 8|remainder 3 → 8'], null);
  PGN('ga_geo', 2014, 105, 'एका वर्तुळावरील सात बिंदू परस्परांशी एकेकदा जोडण्यासाठी चार रेषाखंड काढलेले आहेत, तर जास्तीत जास्त आणखी किती रेषाखंड काढता येतील ?', ['7', '42', '21', '17'], 3,
    ['7 × 6 ÷ 2 = 21 रेषाखंड|21 segments', '21 − 4 = 17'], null);
  PGN('ga_area', 2014, 106, 'समलंब चौकोन PQRS मध्ये PQ ∥ SR, PQ = 29 मी, PS = 10 मी, QR = 17 मी. Q मधून SR वर लंब QM असून MR = 15 मी. तर भूखंडाचे क्षेत्रफळ काढा.', ['632 मी²', '316 मी²', '158 मी²', '79 मी²'], 1,
    ['उंची QM = √(17² − 15²) = 8 (8-15-17)|height = 8', 'P कडील उरलेला भाग = √(10² − 8²) = 6 → SR = 6 + 29 + 15 = 50|SR = 50', 'क्षेत्रफळ = (29 + 50) ÷ 2 × 8 = 316|area = 316'], null);
  PGN('ga_simp', 2014, 108, '(−0.25) + (−0.5) × 2⅖ ÷ 4/5 = किती ?', ['(−1.25)', '(−1.75)', '1¼', '1¾'], 1,
    ['BODMAS: आधी × ÷ डावीकडून: −0.5 × 12/5 = −1.2; −1.2 ÷ 4/5 = −1.5|× ÷ first: −1.5', '−0.25 − 1.5 = −1.75'], null);
  PGN('ga_work', 2014, 109, 'योगेश मोटार सायकलने ताशी 45 कि.मी. वेगाने काही वेळात 270 कि.मी. अंतर प्रवास करतो. मोटार सायकलचा ताशी वेग पूर्वीच्या 2/9 पटीने वाढविला, तर तो तेवढ्याच वेळात किती प्रवास करेल ?', ['60 कि.मी.', '330 कि.मी.', '180 कि.मी.', '390 कि.मी.'], 1,
    ['वेळ = 270 ÷ 45 = 6 तास|time 6 h', 'नवा वेग = 45 + 45 × 2/9 = 55 → 55 × 6 = 330|new speed 55 → 330', '⚡ वेळ तेवढाच → अंतरही 11/9 पट: 270 × 11/9 = 330|⚡ same time → distance × 11/9'], null);
  PGN('ga_div', 2014, 110, 'खालील पर्यायांपैकी कोणती संख्या 36 ने विभाज्य नाही ?', ['7704', '1116', '9756', '9944'], 3,
    ['36 = 4 × 9 → शेवटचे दोन अंक 4 ने व अंकबेरीज 9 ने|last two digits ÷ 4 and digit sum ÷ 9', '9944: अंकबेरीज 26 → 9 ने नाही|digit sum 26 → no'], null);
  PGN('ga_meas', 2014, 111, 'एका शेतातील विहिरीवरील पाण्याचा पंप पहिल्या दिवशी 3 तास 48 मिनिटे आणि दुसऱ्या दिवशी 6.2 तास सुरु होता; तर दोन्ही दिवसांतील पंप सुरु असण्याच्या कालावधीतील फरक खालीलपैकी किती ? (अ) 2.4 तास (ब) 2 तास 22 मिनिटे (क) 144 मिनिटे (ड) 142 मिनिटे', ['फक्त (अ)', 'फक्त (ब)', 'फक्त (अ) किंवा (क)', 'फक्त (ब) किंवा (ड)'], 2,
    ['6.2 तास = 6 तास 12 मिनिटे (0.2 × 60)|6.2 h = 6 h 12 min', 'फरक = 2 तास 24 मिनिटे = 144 मिनिटे = 2.4 तास|= 144 min = 2.4 h'], null);
  PGN('ga_avg', 2014, 113, 'पाच वर्षांपूर्वी सियाचे वय हिमांशूच्या वयाच्या सव्वापट होते. आणखी पाच वर्षांनंतर हिमांशूचे वय सियाच्या वयाच्या 6/7 पट असेल; तर दोघांच्या आजच्या वयांची बेरीज किती वर्षे असेल ?', ['45', '65', '55', '75'], 2,
    ['5 वर्षांपूर्वी: हिमांशू 4k, सिया 5k|5 years ago 4k and 5k', '5 वर्षांनी: (4k + 10) ÷ (5k + 10) = 6/7 → k = 5|k = 5', 'आज: 25 + 30 = 55|today 25 + 30'], null);
  PGN('ga_simp', 2014, 114, '[(8.3 × 1.5) − (2.7 × 1.5) − (8.3 × 2.7) + (8.3 × 8.3)] ÷ [(8.3 + 1.5)(8.3 − 2.7)] = किती ?', ['0', '9.8', '5.6', '1'], 3,
    ['अंश = 1.5(8.3 − 2.7) + 8.3(8.3 − 2.7) = (1.5 + 8.3)(8.3 − 2.7)|top factorises', 'अंश = छेद → 1'], null);
  PGN('ga_frac', 2014, 116, 'माधवरावांकडे असलेल्या रकमेतील काही रक्कम बचत खात्यात ठेवली. त्यांनी उर्वरित 3/4 रकमेपैकी 3/5 रक्कम घरखर्चासाठी आणि 1/3 रक्कम मुलांच्या शैक्षणिक फीसाठी दिली. तेव्हा त्यांच्याजवळ रु. 1,200 शिल्लक राहिले; तर त्यांनी बचत खात्यात किती रक्कम ठेवली ?', ['रु. 10,800', 'रु. 6,000', 'रु. 18,000', 'रु. 12,000'], 1,
    ['उर्वरित 3/4 मधून खर्च 3/5 + 1/3 = 14/15 → उरले 1/15 = 1200|left 1/15 = 1200', 'उर्वरित = 18000 = एकूणाच्या 3/4 → एकूण 24000|rest 18000 = 3/4 → total 24000', 'बचत = 1/4 = 6000'], null);
  PGN('ga_profit', 2014, 117, 'एक वस्तू 1,320 रुपयास विकून जितका नफा होतो, त्याच्या दीडपट तोटा 1,145 रुपयास विकल्याने होतो. यावरून त्या वस्तूची मूळ किंमत किती ?', ['रु. 1,250', 'रु. 1,285', 'रु. 1,215', 'रु. 1,180'], 0,
    ['C − 1145 = 1.5(1320 − C) → 2.5C = 3125 → C = 1250', '⚡ पर्याय तपासा: 1250 → नफा 70, तोटा 105 = 1.5 × 70 ✓|⚡ check: profit 70, loss 105 ✓'], null);

  // ── गणित PYQ 2013 (संभाव्य उत्तरसूची, परीक्षा 15-12-2013). सोडले: 97 (छपाई अस्पष्ट), 112 व 115 (आकृती), 119–120 (आलेखाचे आकडे वाचता येत नाहीत) ──
  PG('ga_frac', 2013, 91, '11/14, 13/18, 27/31, 19/24, 17/19 या संख्या चढत्या क्रमाने लावल्यास पहिली संख्या कोणती ?', ['11/14', '19/24', '13/18', '27/31'], 2,
    ['⚡ प्रत्येक अपूर्णांक 1 पेक्षा किती कमी: 3/14, 5/18, 4/31, 5/24, 2/19|⚡ how far below 1: 3/14, 5/18, 4/31, 5/24, 2/19', 'सर्वांत जास्त कमी = 5/18 (0.28) → सर्वांत लहान 13/18|largest gap 5/18 → smallest is 13/18'], null);
  PG('ga_num', 2013, 92, '4, 8, 9, 2 यातील प्रत्येक अंक एकेकदाच वापरून तयार होणाऱ्या चार अंकी जास्तीत जास्त संख्या किती ?', ['6', '12', '18', '24'], 3,
    ['"किती संख्या" → मांडण्यांची संख्या|"how many numbers" → arrangements', '0 नाही → 4 × 3 × 2 × 1 = 24|no 0 → 4! = 24'], null);
  PG('ga_div', 2013, 93, 'सर्वात लहान विषम संयुक्त संख्या आणि दोन अंकी सर्वात मोठी मूळ संख्या यांची बेरीज किती ?', ['100', '106', '99', '104'], 1,
    ['सर्वांत लहान विषम संयुक्त = 9 · दोन अंकी मोठी मूळ = 97|9 and 97', '9 + 97 = 106'], null);
  PG('ga_meas', 2013, 94, '(0.9 कि.ग्रॅम) − [(3.5 हेक्टोग्रॅम) + (22.5 डेकाग्रॅम)] + (9.25 हेक्टोग्रॅम) = किती ?', ['2.5 कि.ग्रॅम', '1250 ग्रॅम', '2500 ग्रॅम', '12.5 ग्रॅम'], 1,
    ['सगळे ग्रॅममध्ये: 900 − [350 + 225] + 925|all in grams', '= 900 − 575 + 925 = 1250 ग्रॅम', '⚡ किलो 1000 · हेक्टो 100 · डेका 10|⚡ kilo 1000 · hecto 100 · deca 10'], null);
  PG('ga_geo', 2013, 95, 'एका घड्याळात 8:20 आणि 9:08 या दोन्ही वेळी मिनिटकाटा आणि तासकाटा यात होणाऱ्या कोनांच्या मापांतील फरक किती ?', ['4°', '8°', '12°', '16°'], 0,
    ['8:20 → 240 − 110 = 130°|8:20 → 130°', '9:08 → 270 − 44 = 226° → लहान कोन 134°|9:08 → 134°', '134 − 130 = 4°'], null);
  PG('ga_area', 2013, 96, 'आकृती [A] व [B] मध्ये प्रत्येकी एक आयत असून, आयताची खालची बाजू व वरच्या बाजूवरील एक बिंदू जोडून तयार झालेला त्रिकोण रेखांकित आहे. [B] मधील आयताची \'लांबी-रुंदी\' अनुक्रमे [A] मधील आयताच्या \'लांबी-रुंदी\'च्या दुप्पट आणि दीडपट आहे. जर [A] मधील आयताची लांबी 20 सेमी. आणि रुंदी 10 सेमी. असेल, तर दोन्ही आयतांमधील रेखांकित भागांच्या क्षेत्रफळातील फरक किती ?', ['200 सेमी²', '400 सेमी²', '100 सेमी²', '300 सेमी²'], 0,
    ['⚡ असा त्रिकोण = आयताचे निम्मे|⚡ such a triangle = half the rectangle', 'A: 20 × 10 ÷ 2 = 100 · B: 40 × 15 ÷ 2 = 300', '300 − 100 = 200'], null);
  PG('ga_work', 2013, 98, '500 मी. लांबीची आगगाडी ताशी 60 किलोमीटर वेगाने धावते, तर तिला 700 मीटर लांबीचा पूल ओलांडण्यास किती वेळ लागेल ?', ['60 सेकंद', '36 सेकंद', '72 सेकंद', '30 सेकंद'], 2,
    ['अंतर = गाडी + पूल = 1200 मी|distance = train + bridge = 1200 m', '60 किमी/तास = 1000 मी/मिनिट → 1.2 मिनिट = 72 सेकंद|60 km/h = 1000 m/min → 72 s'], null);
  PG('ga_div', 2013, 99, '43 * * 6 या संख्येस 12 ने निःशेष भाग जातो. जर \'*\' च्या जागी समान अंक असेल, तर \'*\' = किती ?', ['5', '4', '7', '3'], 2,
    ['12 = 3 × 4 → दोन्ही कसोट्या|test 3 and 4', '4: शेवटचे दोन अंक *6 → * विषम|4: last two digits *6 → * odd', '3: 13 + 2* → * = 1, 4, 7; विषम व पर्यायात → 7'], null);
  PG('ga_meas', 2013, 100, '2011 साली गांधी जयंती रविवारी होती, तर त्याच वर्षातील प्रजासत्ताक दिनाचा वार कोणता ?', ['रविवार', 'गुरुवार', 'बुधवार', 'मंगळवार'], 2,
    ['26 जाने → 2 ऑक्टो: 5 + 28 + 31 + 30 + 31 + 30 + 31 + 31 + 30 + 2 = 249|249 days', '249 ÷ 7 = बाकी 4 → रविवारपासून 4 मागे = बुधवार|remainder 4 → 4 days back = Wednesday'], null);
  PG('ga_area', 2013, 101, 'एका आयताकृती बागेला 5 वेढे असलेले तारेचे कुंपण करण्यासाठी प्रति मी. 10 रु. याप्रमाणे 17,000 रुपये खर्च आला. जर बागेची रुंदी 50 मी. असेल, तर बागेच्या समोरासमोरील दोन टोकातील अंतर किती ?', ['100 मी.', '120 मी.', '130 मी.', '140 मी.'], 2,
    ['तार = 17000 ÷ 10 = 1700 मी → एक वेढा = 340 = परिमिती|one round = 340', 'l + b = 170 → l = 120|length 120', 'समोरासमोरील टोके = कर्ण = √(120² + 50²) = 130 (5-12-13)|opposite corners = diagonal = 130'], null);
  PG('ga_geo', 2013, 102, 'वर्तुळातील रेख EG ही वर्तुळाची सर्वात मोठी जीवा असून □ EFGH ची परिमिती 196 सेमी. आहे. तसेच रेख FG ≅ रेख GH, l(FG) = 56 सेमी. यावरून वर्तुळाचा परीघ किती ?', ['110 सेमी.', '220 सेमी.', '168 सेमी.', '235 सेमी.'], 1,
    ['सर्वांत मोठी जीवा = व्यास → ∠EFG = 90° (अर्धवर्तुळातील कोन)|longest chord = diameter → angle in a semicircle = 90°', 'EF + EH = 196 − 112 = 84 → EF = 42|EF = 42', 'व्यास = √(56² + 42²) = 70 → परीघ = 22/7 × 70 = 220|d = 70 → circumference 220'], null);
  PG('ga_num', 2013, 103, '[(L) × (M) ÷ C] ÷ V = किती ? (रोमन अंक; छापील चिन्ह अस्पष्ट — अधिकृत उत्तरावरून भागाकार)', ['M', 'L', 'C', 'D'], 2,
    ['L = 50, M = 1000, C = 100, V = 5', '50 × 1000 ÷ 100 = 500 → 500 ÷ 5 = 100 = C'], null);
  PG('ga_num', 2013, 104, 'x/15 ही एक विषम संख्या आहे. या संख्येनंतर क्रमाने येणारी तेरावी सम संख्या कोणती ?', ['(x + 375)/15', '(x + 400)/15', '(x + 390)/15', '(x + 360)/15'], 0,
    ['विषम n नंतर पहिली सम = n + 1, तेरावी = n + 1 + 24 = n + 25|13th even after odd n = n + 25', 'x/15 + 25 = (x + 375)/15'], null);
  PG('ga_num', 2013, 105, '27.487 या संख्येतील उजवीकडील \'7\'ची स्थानिक किंमत डावीकडील \'7\'च्या स्थानिक किमतीच्या किती पट नसेल ?', ['10⁻³', '0.001', '1/1000', '1/10⁻³'], 3,
    ['7 आणि 0.007 → 0.007 ÷ 7 = 0.001 = 10⁻³ = 1/1000|= 0.001', '1/10⁻³ = 1000 → "नसेल"|1/10⁻³ = 1000 → the odd one'], null);
  PG('ga_lcm', 2013, 106, '\'A\' किंवा \'B\' तुकडीतील विद्यार्थ्यांना स्वतंत्रपणे पुस्तके वाटली, तेव्हा 10 पुस्तके उरतात. जर पुस्तकांची एकूण संख्या 850 असेल आणि दोन्ही तुकड्यातील विद्यार्थ्यांची संख्या दोन क्रमवार समसंख्या असतील, तर विद्यार्थ्यांची एकूण संख्या किती ?', ['90', '82', '78', '86'], 1,
    ['850 − 10 = 840 ला दोन्ही संख्या भाग देतात|both counts divide 840', 'क्रमवार सम: 40 व 42 (840 ÷ 40 = 21, 840 ÷ 42 = 20)|consecutive evens 40 and 42', '40 + 42 = 82 (⚡ पर्याय ÷ 2 करून तपासा: 41 ± 1)|⚡ halve the option: 41 ± 1'], null);
  PG('ga_avg', 2013, 107, 'मुलाचे वय वडिलांच्या वयाच्या 3/7 पट आहे. जर दोघांच्या वयातील फरक 40 वर्षे असेल, तर आणखी दहा वर्षांनी मुलाचे वय वडिलांच्या वयाच्या किती पट असेल ?', ['3/7', '1/3', '1/2', '2/3'], 2,
    ['गुणोत्तर 3 : 7, फरक 4 भाग = 40 → भाग 10|4 parts = 40 → part 10', 'मुलगा 30, वडील 70 → 10 वर्षांनी 40 : 80 = 1/2|30, 70 → 40 : 80'], null);
  PG('ga_profit', 2013, 108, 'एक वस्तू विकल्याने विक्रेत्याला 4% तोटा होतो. जर त्या वस्तूची विक्री किंमत 550 रुपयांनी वाढविली असती, तर 6% नफा झाला असता, यावरून त्या वस्तूची मूळ किंमत किती ?', ['रु. 2,750', 'रु. 5,500', 'रु. 7,750', 'रु. 6,000'], 1,
    ['⚡ तोटा 4% → नफा 6%: एकूण बदल 10% = 550|⚡ −4% to +6% = 10% = 550', 'खरेदी किंमत = 5500|cost = 5500'], null);
  PG('ga_ratio', 2013, 109, 'शामजवळ रु. 500, रु. 20, रु. 50, रु. 1000 आणि रु. 100 किंमतीच्या समान संख्येत नोटा असून एकूण रक्कम 78,490 रुपये आहे. जर त्याने रु. 50 आणि रु. 500 किमतीच्या नोटा बँकेत भरल्या, तर त्याच्याजवळ किती रक्कम शिल्लक राहील ?', ['रु. 53,000', 'रु. 52,640', 'रु. 29,140', 'रु. 25,850'], 1,
    ['एक संच = 500 + 20 + 50 + 1000 + 100 = 1670|one set = 1670', '78490 ÷ 1670 = 47 संच|47 of each', 'उरलेले = 47 × (20 + 1000 + 100) = 47 × 1120 = 52,640|left = 52,640'], null);
  PG('ga_geo', 2013, 110, 'खाली त्रिकोणाच्या बाजूंच्या मापांचे संच दिले आहेत. त्यापैकी कोणत्या संचाने त्रिकोणरचना करता येणार नाही ?', ['(60, 80, 100)', '(0.7, 2.5, 2.4)', '(50, 90, 30)', '(1.7, 1.5, 0.8)'], 2,
    ['⚡ दोन लहान बाजूंची बेरीज > मोठी बाजू|⚡ sum of the two smaller sides > the largest', '50 + 30 = 80 < 90 → त्रिकोण नाही|80 < 90 → no triangle'], null);
  PG('ga_vol', 2013, 111, '27 मी³ घनफळ असणाऱ्या भरीव लाकडी घनापासून 1 मी. बाजू असलेले घन कापून वेगवेगळ्या जोडणीने नवीन तयार केलेल्या भरीव इष्टिकाचितींचे पृष्ठफळ खालीलपैकी किती असू शकेल ? (अ) 78 मी² (ब) 110 मी² (क) 54 मी²', ['फक्त \'अ\'', 'फक्त \'ब\'', 'फक्त \'अ\' आणि \'ब\'', 'तिन्ही \'अ\', \'ब\' आणि \'क\''], 3,
    ['27 लहान घनांच्या मांडण्या: 1 × 1 × 27, 1 × 3 × 9, 3 × 3 × 3|arrangements of 27 unit cubes', 'पृष्ठफळ 2(lb + bh + lh): 110, 78, 54 → तिन्ही|surfaces 110, 78, 54 → all three'], null);
  PG('ga_area', 2013, 113, '12.5 किमी लांबीच्या रस्त्यावर समान अंतरावर दुतर्फा फलक लावलेत. जर फलकांची एकूण संख्या 502 असेल, तर एकाच बाजूच्या दोन लगतच्या फलकातील अंतर किती ?', ['50 मी.', '25 मी.', '50.5 मी.', '25.25 मी.'], 0,
    ['एका बाजूला 251 फलक → 250 अंतरे|251 boards → 250 gaps', '12500 ÷ 250 = 50 मी'], null);
  PG('ga_meas', 2013, 114, 'सविताने सोमवारी 2.15 तास आणि मंगळवारी 1.50 तास असा एकाआड एक एकूण पाच दिवस अभ्यास केला, तर तिचा अभ्यासाचा एकूण कालावधी किती ?', ['9 तास 45 मिनिटे', '585 मिनिटे', '9 तास 20 मिनिटे', '567 मिनिटे'], 3,
    ['सोम, बुध, शुक्र = 3 × 2.15 = 6.45 · मंगळ, गुरु = 2 × 1.50 = 3|3 days × 2.15 + 2 days × 1.50', 'एकूण 9.45 तास (दशांश!) = 9 तास 27 मिनिटे = 567 मिनिटे|9.45 h (decimal) = 567 min', '⚠ 2.15 तास म्हणजे 2 तास 15 मिनिटे नव्हे (सापळा: 9 तास 45 मि)|⚠ 2.15 h is not 2 h 15 min'], null);
  PG('ga_simp', 2013, 116, '[1.6 × 1.6 − 0.8(1.6 − 0.8)] ÷ ([(0.8 − 1.6) + (2 − 0.4)] × [(1.6 − 0.8) + (2 − 0.4)]) = किती ?', ['0', '0.8', '1', '1.6'], 2,
    ['अंश = 2.56 − 0.64 = 1.92|top = 1.92', 'छेद = 0.8 × 2.4 = 1.92|bottom = 1.92', 'उत्तर 1'], null);
  PG('ga_profit', 2013, 117, 'एक बाक आणि एक स्टूल यांची एकूण किंमत रु. 1,525 आहे. बाकापेक्षा स्टूल 425 रुपयाने स्वस्त आहे, तर दोन बाकांची किंमत किती ?', ['रु. 975', 'रु. 850', 'रु. 425', 'रु. 1,950'], 3,
    ['⚡ मोठी = (बेरीज + फरक) ÷ 2 = (1525 + 425) ÷ 2 = 975|⚡ bigger = (sum + difference) ÷ 2', 'दोन बाक = 1950 (⚠ 975 सापळा)|two benches = 1950'], null);
  PG('ga_simp', 2013, 118, '(2 * * 4) × (1 * 8) या क्रियेचे उत्तर खालील पर्यायांपैकी काय असू शकेल ?', ['346536', '216432', '589436', '24942'], 1,
    ['एकक अंक: 4 × 8 = 32 → उत्तर 2 ने संपते|units: 4 × 8 → ends in 2', 'किमान 2004 × 108 = 2,16,432 व कमाल 2994 × 198 ≈ 5.9 लाख → 216432|range check → 216432'], null);

  /* ═════════════ 6b. गणिताच्या आकृत्या (owner 2026-12-07) — 4थी/7वी सारख्या: प्रश्नाची आकृती (fig) व उत्तर समजावणारी आकृती (sfig)
     सर्व आकृत्या स्वतः काढलेल्या (SVG), पेपरमधील चित्रे कापलेली नाहीत. ═════════════ */
  const FG = (() => {
    const r2 = v => Math.round(v * 10) / 10, SF = 'font-family="Nirmala UI, Noto Sans Devanagari, Mangal, Arial, sans-serif"';
    const svg = (w, h, body) => `<svg class="qfig" viewBox="0 0 ${r2(w)} ${r2(h)}" width="${r2(w)}" height="${r2(h)}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#fff"/>${body}</svg>`;
    const tx = (x, y, t, o = '') => `<text x="${r2(x)}" y="${r2(y)}" ${SF}${/font-size=/.test(o) ? '' : ' font-size="13"'}${/text-anchor=/.test(o) ? '' : ' text-anchor="middle"'} ${o}>${t}</text>`;
    const INK = 'stroke="#222" stroke-width="2"', THIN = 'stroke="#222" stroke-width="1"', AMB = '#b45309', GRN = '#1f9d55';
    const ln = (x1, y1, x2, y2, o = INK) => `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" ${o}/>`;
    const pg = (ps, o) => `<polygon points="${ps.map(p => p.map(r2).join(',')).join(' ')}" ${o}/>`;
    const dot = (x, y, c = '#222') => `<circle cx="${r2(x)}" cy="${r2(y)}" r="3.2" fill="${c}"/>`;
    const circ = (x, y, r, o = 'fill="none" ' + INK) => `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" ${o}/>`;
    const HATCH = '<defs><pattern id="hh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#444" stroke-width="1.4"/></pattern></defs>';
    const notes = (x, y, ls, c = GRN) => ls.map((t, i) => note(x, y + i * 16, t, c)).join('');
    const note = (x, y, t, c = AMB) => tx(x, y, t, `fill="${c}" font-weight="700" font-size="13" paint-order="stroke" stroke="#fff" stroke-width="3"`);
    const rightMark = (P, u, v, s = 9) => { const a = [P[0] + u[0] * s, P[1] + u[1] * s], b = [a[0] + v[0] * s, a[1] + v[1] * s], c = [P[0] + v[0] * s, P[1] + v[1] * s]; return `<polyline points="${[a, b, c].map(p => p.map(r2).join(',')).join(' ')}" fill="none" stroke="${AMB}" stroke-width="1.6"/>`; };
    const unit = (A, B) => { const d = Math.hypot(B[0] - A[0], B[1] - A[1]); return [(B[0] - A[0]) / d, (B[1] - A[1]) / d]; };
    const arcPath = (cx, cy, r, a0, a1, o) => { const large = ((a1 - a0) % 360 + 360) % 360 > 180 ? 1 : 0, p = a => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)], [x0, y0] = p(a0), [x1, y1] = p(a1); return `<path d="M${r2(x0)} ${r2(y0)} A${r2(r)} ${r2(r)} 0 ${large} 1 ${r2(x1)} ${r2(y1)}" fill="none" ${o}/>`; };

    // स्तंभालेख: cats, series [{name, vals, fill}], stacked (विभाजित), scale text; sol = values on bars + highlighted columns
    function bars({ cats, series, stacked = false, scale = '', ylab = '', sol = false, hl = [], extra = '' }) {
      const X0 = 60, Y0 = 230, W = 330, top = stacked ? Math.max(...cats.map((_, i) => series.reduce((s, x) => s + x.vals[i], 0))) : Math.max(...series.flatMap(s => s.vals));
      const step = top > 60 ? 10 : 5, max = Math.ceil((top + 1) / step) * step, k = 180 / max, gw = (W - X0 - 10) / cats.length, bw = stacked || series.length === 1 ? 30 : 24;
      let g = ln(X0, Y0, W, Y0) + ln(X0, Y0, X0, 35);
      for (let v = 0; v <= max; v += step) g += `<line x1="${X0}" y1="${r2(Y0 - v * k)}" x2="${W}" y2="${r2(Y0 - v * k)}" stroke="#ddd" stroke-width="1"/>` + tx(X0 - 6, Y0 - v * k + 4, v, 'text-anchor="end" font-size="11"');
      cats.forEach((c, i) => {
        const cx = X0 + gw * i + gw / 2, n = stacked ? 1 : series.length; let base = 0;
        series.forEach((s, j) => {
          const v = s.vals[i], x = stacked ? cx - bw / 2 : cx - (n * bw) / 2 + j * bw, y0 = stacked ? base : 0, h = v * k, yTop = Y0 - (y0 + v) * k;
          g += `<rect x="${r2(x)}" y="${r2(yTop)}" width="${bw}" height="${r2(h)}" fill="${s.fill || (j ? '#fff' : '#b8c0c8')}" stroke="${sol && hl.includes(i) ? AMB : '#222'}" stroke-width="${sol && hl.includes(i) ? 2.6 : 1.4}"/>`;
          if (sol) g += tx(x + bw / 2, stacked ? yTop + h / 2 + 4 : yTop - 4, v, `font-size="11" font-weight="700" fill="${AMB}"`);
          base += stacked ? v : 0;
        });
        if (sol && stacked) g += tx(cx, Y0 - base * k - 5, `= ${base}`, `font-size="11" font-weight="700" fill="${GRN}"`);
        g += tx(cx, Y0 + 16, c, 'font-size="12"');
      });
      const lx = W - 120; series.forEach((s, j) => { g += `<rect x="${lx}" y="${8 + j * 17}" width="12" height="12" fill="${s.fill || (j ? '#fff' : '#b8c0c8')}" stroke="#222"/>` + tx(lx + 17, 18 + j * 17, s.name, 'text-anchor="start" font-size="12"'); });
      if (scale) g += tx(X0 + 4, 22, scale, 'text-anchor="start" font-size="11"');
      if (ylab) g += tx(16, 130, ylab, 'font-size="11" transform="rotate(-90 16 130)"');
      return svg(W + 10, 255, (stacked || series.some(s => s.fill === 'url(#hh)') ? HATCH : '') + g + extra);
    }
    // बाहेरच्या बिंदू D मधून दोन स्पर्शिका (∠ADB = x); sol: त्रिज्या, काटकोन, केंद्रीय कोन
    function tangents(x, sol, lab = {}) {
      const r = 55, O = [85, 95], OD = r / Math.sin(x * Math.PI / 360), D = [O[0] + Math.min(OD, 230), O[1]], th = Math.acos(r / (D[0] - O[0]));
      const A = [O[0] + r * Math.cos(th), O[1] - r * Math.sin(th)], B = [O[0] + r * Math.cos(th), O[1] + r * Math.sin(th)], ext = P => [P[0] + (P[0] - D[0]) * 0.35, P[1] + (P[1] - D[1]) * 0.35];
      let g = circ(O[0], O[1], r) + ln(D[0], D[1], ...ext(A)) + ln(D[0], D[1], ...ext(B)) + dot(...O) + tx(O[0] - 10, O[1] + 4, 'O') + tx(A[0], A[1] - 8, 'A') + tx(B[0], B[1] + 18, 'B') + tx(D[0] + 12, D[1] + 4, 'D');
      if (sol) g += ln(...O, ...A, `stroke="${AMB}" stroke-width="2"`) + ln(...O, ...B, `stroke="${AMB}" stroke-width="2"`) + rightMark(A, unit(A, O), unit(A, D)) + rightMark(B, unit(B, O), unit(B, D)) + note(D[0] - 34, D[1] + 4, `${x}°`) + note(O[0] + 24, O[1] + 4, `${180 - x}°`, GRN) + tx(165, 190, lab.sum || `90° + 90° + ${x}° + ∠AOB = 360°`, `font-size="12" fill="${GRN}" font-weight="700"`);
      return svg(Math.max(330, D[0] + 30), sol ? 200 : 180, g);
    }
    // जीवा व केंद्रापासूनचे अंतर (sol only)
    function chord(h, d, r) {
      const s = 70 / r, O = [110, 90], P = [O[0] - h * s, O[1] + d * s], Q = [O[0] + h * s, O[1] + d * s], M = [O[0], O[1] + d * s];
      const g = circ(O[0], O[1], 70) + ln(...P, ...Q) + ln(...O, ...M, `stroke="${AMB}" stroke-width="2"`) + ln(...O, ...Q, `stroke="${GRN}" stroke-width="2"`) + rightMark(M, [0, -1], [1, 0]) + dot(...O) + tx(O[0] - 10, O[1] - 4, 'O') + tx(P[0] - 8, P[1] + 14, 'P') + tx(Q[0] + 8, Q[1] + 14, 'Q') + tx(M[0], M[1] + 15, 'M')
        + note(O[0] - 10, (O[1] + M[1]) / 2 + 4, d) + note((M[0] + Q[0]) / 2, M[1] + 15, h) + note((O[0] + Q[0]) / 2 + 12, (O[1] + Q[1]) / 2 - 4, `r = ${r}`, GRN);
      return svg(240, 180, g);
    }
    // केंद्रीय कोन व विशालकंस
    function majorArc(x) {
      const O = [110, 95], r = 70, a0 = -90, a1 = a0 + x, P = a => [O[0] + r * Math.cos(a * Math.PI / 180), O[1] + r * Math.sin(a * Math.PI / 180)];
      const g = arcPath(O[0], O[1], r, a0, a1, 'stroke="#222" stroke-width="2"') + arcPath(O[0], O[1], r, a1, a0 + 360, `stroke="${AMB}" stroke-width="4"`) + ln(...O, ...P(a0)) + ln(...O, ...P(a1)) + dot(...O) + tx(O[0] - 12, O[1] + 14, 'O')
        + arcPath(O[0], O[1], 18, a0, a1, `stroke="${GRN}" stroke-width="2"`) + note(...P((a0 + a1) / 2).map((v, i) => i ? v + 18 : v), `${x}°`, GRN) + note(O[0], O[1] + r + 18, `${360 - x}° = 360° − ${x}°`);
      return svg(240, 195, g);
    }
    // वर्तुळावरील बिंदू (लेबलसह) व काढलेले रेषाखंड; sol: सर्व रेषाखंड
    function pointsOnCircle(labels, drawn, sol, txt) {
      const O = [120, 110], r = 75, n = labels.length, P = i => [O[0] + r * Math.cos((-90 + 360 * i / n) * Math.PI / 180), O[1] + r * Math.sin((-90 + 360 * i / n) * Math.PI / 180)];
      let g = circ(O[0], O[1], r);
      if (sol) for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) g += ln(...P(i), ...P(j), `stroke="${AMB}" stroke-width="0.9" opacity="0.7"`);
      drawn.forEach(([i, j]) => { g += ln(...P(i), ...P(j), INK); });
      labels.forEach((l, i) => { const [x, y] = P(i), u = unit(O, [x, y]); g += dot(x, y) + tx(x + u[0] * 14, y + u[1] * 14 + 4, l); });
      if (sol) g += note(O[0], 218, txt || `${n} × ${n - 1} ÷ 2 = ${n * (n - 1) / 2}${drawn.length ? ` − ${drawn.length} = ${n * (n - 1) / 2 - drawn.length}` : ''}`, GRN);
      return svg(240, sol ? 228 : 205, g);
    }
    // समभुज चौकोन (कर्णांसह): 20° दिलेला; mark 'n' (त्रिकोणातील कोन) किंवा 'b' (बाह्यकोन)
    function rhombus(mark, sol) {
      const X = [160, 105], L = [40, 105], T = [160, 61], Rr = [280, 105], B = [160, 149];
      let g = pg([L, T, Rr, B], 'fill="none" ' + INK) + ln(...L, ...Rr, THIN) + ln(...T, ...B, THIN) + tx(Rr[0] - 32, Rr[1] - 5, '20°', 'font-size="12"');
      if (mark === 'n') g += tx(T[0] + 12, T[1] + 24, sol ? '' : 'n°', 'font-size="12"');
      else { const E = [T[0] + (T[0] - L[0]) * 0.45, T[1] + (T[1] - L[1]) * 0.45]; g += ln(...T, ...E, THIN) + tx(T[0] + 30, T[1] - 4, 'b', 'font-size="13"'); }
      if (sol) g += rightMark(X, [0, -1], [1, 0]) + note(X[0] + 24, X[1] + 16, '90°') + (mark === 'n' ? note(T[0] + 22, T[1] + 24, 'n = 70°', GRN) + note(160, 180, '20° + 90° + n = 180° → n = 70°', GRN) : note(Rr[0] - 10, Rr[1] + 22, '40°') + note(160, 180, '∠R = 2 × 20° = 40° · ∠T = 140° → b = 180° − 140° = 40°', GRN));
      return svg(320, sol ? 190 : 165, g);
    }
    // वर्तुळातील आयत (कर्ण = व्यास)
    function rectInCircle(l, b, sol, labels = {}) {
      const D = Math.hypot(l, b), s = 140 / D, O = [130, 105], w = l * s, h = b * s, A = [O[0] - w / 2, O[1] - h / 2], Bp = [O[0] + w / 2, O[1] - h / 2], C = [O[0] + w / 2, O[1] + h / 2], Dp = [O[0] - w / 2, O[1] + h / 2];
      let g = circ(O[0], O[1], 70) + pg([A, Bp, C, Dp], `fill="#eef3ff" ${INK}`) + (labels.top ? tx(O[0], A[1] + 16, labels.top, 'font-size="12"') : '') + (labels.pts ? tx(A[0] - 8, A[1] - 4, 'A') + tx(Bp[0] + 8, Bp[1] - 4, 'B') + tx(C[0] + 8, C[1] + 14, 'C') + tx(Dp[0] - 8, Dp[1] + 14, 'D') : '') + (labels.arc ? tx(O[0], O[1] + 70 + 14, 'X', 'font-size="12"') + dot(O[0], O[1] + 70) : '');
      if (sol) g += ln(...A, ...C, `stroke="${AMB}" stroke-width="2.4" stroke-dasharray="6 4"`) + note(O[0] + 14, O[1] - 6, labels.d || `व्यास = ${r2(D)}`) + (labels.solTxt ? note(O[0], 200, labels.solTxt, GRN) : '');
      return svg(260, sol ? 210 : 190, g);
    }
    // 60° कंस असलेला वर्तुळातील आयत (2014): DC = त्रिज्या
    function rect60(sol) {
      const O = [130, 105], r = 70, P = a => [O[0] + r * Math.cos(a * Math.PI / 180), O[1] + r * Math.sin(a * Math.PI / 180)], C = P(60), D = P(120), Bp = P(-60), A = P(-120);
      let g = circ(O[0], O[1], r) + pg([A, Bp, C, D], `fill="#eef3ff" ${INK}`) + tx(A[0] - 8, A[1] - 4, 'A') + tx(Bp[0] + 8, Bp[1] - 4, 'B') + tx(C[0] + 8, C[1] + 12, 'C') + tx(D[0] - 8, D[1] + 12, 'D') + tx(O[0], A[1] + 16, '10.5 मी.', 'font-size="12"') + dot(O[0], O[1] + r) + tx(O[0], O[1] + r + 15, 'X', 'font-size="12"');
      if (sol) g += dot(...O, AMB) + ln(...O, ...C, `stroke="${AMB}" stroke-width="2"`) + ln(...O, ...D, `stroke="${AMB}" stroke-width="2"`) + note(O[0], O[1] + 38, '60°') + note(O[0], 205, 'OD = OC = DC → त्रिज्या = 10.5 मी', GRN);
      return svg(260, sol ? 215 : 195, g);
    }
    // समलंब चौकोन PQRS (PQ ∥ SR), Q मधून लंब QM
    function trapPQRS(sol) {
      const s = 5.2, S = [20, 150], P = [S[0] + 6 * s, 150 - 8 * s * 1.6], Q = [P[0] + 29 * s, P[1]], M = [Q[0], 150], Rr = [M[0] + 15 * s, 150];
      let g = pg([P, Q, Rr, S], 'fill="none" ' + INK) + ln(...Q, ...M, 'stroke="#222" stroke-width="1.2" stroke-dasharray="4 3"') + rightMark(M, [0, -1], [-1, 0], 7) + tx(P[0] - 6, P[1] - 6, 'P') + tx(Q[0] + 6, Q[1] - 6, 'Q') + tx(S[0] - 8, S[1] + 14, 'S') + tx(Rr[0] + 8, Rr[1] + 14, 'R') + tx(M[0], M[1] + 15, 'M')
        + tx((P[0] + Q[0]) / 2, P[1] - 6, '29 मी.', 'font-size="12"') + tx((P[0] + S[0]) / 2 - 18, (P[1] + S[1]) / 2, '10 मी.', 'font-size="12"') + tx((Q[0] + Rr[0]) / 2 + 22, (Q[1] + Rr[1]) / 2, '17 मी.', 'font-size="12"') + tx((M[0] + Rr[0]) / 2, M[1] + 15, '15 मी.', 'font-size="12"');
      if (sol) { const N = [P[0], 150]; g += ln(...P, ...N, `stroke="${AMB}" stroke-width="1.6" stroke-dasharray="4 3"`) + note(Q[0] - 12, (Q[1] + 150) / 2, '8') + note((S[0] + N[0]) / 2, 166, '6') + note((N[0] + M[0]) / 2, 166, '29') + notes(130, 186, ['SR = 6 + 29 + 15 = 50', 'क्षेत्रफळ = (29 + 50) ÷ 2 × 8 = 316']); }
      return svg(260, sol ? 212 : 175, g);
    }
    // समद्विभुज समलंब PQTU, टोकांचे त्रिकोण रेखांकित
    function trapPQTU(sol) {
      const s = 5.5, Q = [15, 160], T = [Q[0] + 38 * s, 160], P = [Q[0] + 9 * s, 160 - 12 * s], U = [T[0] - 9 * s, 160 - 12 * s], Rr = [P[0], 160], Sx = [U[0], 160];
      let g = HATCH + pg([P, Q, Rr], 'fill="url(#hh)" stroke="#222" stroke-width="1.5"') + pg([U, Sx, T], 'fill="url(#hh)" stroke="#222" stroke-width="1.5"') + pg([P, U, T, Q], 'fill="none" ' + INK) + ln(...P, ...Rr, THIN) + ln(...U, ...Sx, THIN)
        + tx(P[0], P[1] - 6, 'P') + tx(U[0], U[1] - 6, 'U') + tx(Q[0] - 8, Q[1] + 14, 'Q') + tx(T[0] + 8, T[1] + 14, 'T') + tx(Rr[0], Rr[1] + 15, 'R') + tx(Sx[0], Sx[1] + 15, 'S');
      if (sol) g += note((Q[0] + Rr[0]) / 2, 176, '9') + note((Rr[0] + Sx[0]) / 2, 176, '20') + note(T[0] - 22, (U[1] + T[1]) / 2, '15') + note(P[0] + 12, (P[1] + 160) / 2, '12') + notes(120, 196, ['त्रिकोण 2 × 36 = 72', 'आयत 2(20 + 12) = 64 → फरक 8']);
      return svg(240, sol ? 222 : 185, g);
    }
    // मनोऱ्यासारखे चौरस (ओळी 1, 2, 3, 4)
    function tower(sol) {
      const a = 34, rows = [1, 2, 3, 4], X0 = 150; let g = '';
      rows.forEach((n, ri) => { const y = 20 + ri * a, x0 = X0 - n * a / 2; for (let i = 0; i < n; i++) g += `<rect x="${x0 + i * a}" y="${y}" width="${a}" height="${a}" fill="#fff" stroke="#222" stroke-width="1.6"/>`; });
      if (sol) { const pts = []; rows.forEach((n, ri) => { pts.push([X0 + n * a / 2, 20 + ri * a], [X0 + n * a / 2, 20 + (ri + 1) * a]); }); const left = pts.map(([x, y]) => [2 * X0 - x, y]).reverse(); const out = [[X0 - a / 2, 20], ...pts, ...left]; g += `<polygon points="${out.map(p => p.join(',')).join(' ')}" fill="none" stroke="${AMB}" stroke-width="3.5"/>` + note(X0, 175, 'आडव्या 8 + उभ्या 8 = 16 बाजू × 2.4 = 38.4 सेमी', GRN); }
      return svg(300, sol ? 185 : 160, g);
    }
    // आयत व त्रिकोण (A: पाया खाली, B: उलटा)
    function rectTri(sol) {
      let g = HATCH;
      g += `<rect x="10" y="30" width="100" height="50" fill="none" ${INK}/>` + pg([[10, 80], [110, 80], [75, 30]], 'fill="url(#hh)" stroke="#222" stroke-width="1.5"') + tx(60, 98, '[A]') + `<rect x="140" y="10" width="200" height="75" fill="none" ${INK}/>` + pg([[140, 10], [340, 10], [255, 85]], 'fill="url(#hh)" stroke="#222" stroke-width="1.5"') + tx(240, 103, '[B]');
      if (sol) g += note(60, 122, '20 × 10 ÷ 2 = 100') + note(240, 122, '40 × 15 ÷ 2 = 300') + note(175, 142, 'त्रिकोण = आयताचे निम्मे · फरक 200', GRN);
      return svg(350, sol ? 150 : 110, g);
    }
    // घडण: एका ओळीतील पृष्ठे + वर / खाली एक पृष्ठ; hex = षट्कोनी चितीची (वर-खाली षट्कोन)
    function net({ row, up, upAt, down, downAt, hex = false, sol = false, pairs = [] }) {
      const a = 38, X0 = 15, Y0 = hex ? 75 : 50, cols = ['#fde68a', '#bfdbfe', '#bbf7d0', '#fecaca'], colOf = {}; pairs.forEach((p, i) => p.forEach(l => { colOf[l] = cols[i % cols.length]; }));
      let g = '';
      row.forEach((l, i) => { g += `<rect x="${X0 + i * a}" y="${Y0}" width="${a}" height="${a}" fill="${sol && colOf[l] ? colOf[l] : '#fff'}" stroke="#222" stroke-width="1.6"/>` + tx(X0 + i * a + a / 2, Y0 + a / 2 + 5, l, 'font-size="14" font-weight="700"'); });
      const face = (l, i, dir) => {
        const cx = X0 + i * a + a / 2, y = dir < 0 ? Y0 : Y0 + a;
        if (!hex) { const yy = dir < 0 ? Y0 - a : Y0 + a; return `<rect x="${cx - a / 2}" y="${yy}" width="${a}" height="${a}" fill="${sol && colOf[l] ? colOf[l] : '#fff'}" stroke="#222" stroke-width="1.6"/>` + tx(cx, yy + a / 2 + 5, l, 'font-size="14" font-weight="700"'); }
        const R = a * 0.95, c = [cx, y + dir * R * 0.87], pts = [0, 60, 120, 180, 240, 300].map(t => [c[0] + R * Math.cos(t * Math.PI / 180), c[1] + R * Math.sin(t * Math.PI / 180)]);
        return pg(pts, `fill="${sol && colOf[l] ? colOf[l] : '#fff'}" stroke="#222" stroke-width="1.6"`) + tx(c[0], c[1] + 5, l, 'font-size="14" font-weight="700"');
      };
      g += face(up, upAt, -1) + face(down, downAt, 1);
      const W = X0 * 2 + row.length * a, H = Y0 + a + (hex ? 75 : 50);
      if (sol) g += note(W / 2, H + 6, pairs.map(p => p.join('–')).join(' · '), GRN);
      return svg(Math.max(W, 230), H + (sol ? 18 : 4), g);
    }
    // घनाच्या तीन मांडण्या (वर, समोर, उजवीकडे)
    function cubeViews(views) {
      let g = ''; const a = 42, d = 18;
      views.forEach(([top, front, right], i) => {
        const x = 20 + i * 100, y = 40;
        g += pg([[x, y], [x + a, y], [x + a, y + a], [x, y + a]], 'fill="#fff" stroke="#222" stroke-width="1.6"') + pg([[x, y], [x + d, y - d], [x + a + d, y - d], [x + a, y]], 'fill="#f3f4f6" stroke="#222" stroke-width="1.6"') + pg([[x + a, y], [x + a + d, y - d], [x + a + d, y + a - d], [x + a, y + a]], 'fill="#e5e7eb" stroke="#222" stroke-width="1.6"')
          + tx(x + a / 2, y + a / 2 + 5, front, 'font-size="14" font-weight="700"') + tx(x + a / 2 + d / 2, y - d / 2 + 4, top, 'font-size="12" font-weight="700"') + tx(x + a + d / 2, y + a / 2 - d / 2 + 4, right, 'font-size="12" font-weight="700"');
      });
      return svg(310, 100, g);
    }
    // वर्तुळाचे n समान भाग, k रेखांकित
    function sectors(n, k, sol) {
      const O = [100, 95], r = 75; let g = HATCH;
      for (let i = 0; i < n; i++) { const a0 = -90 + 360 * i / n, a1 = a0 + 360 / n, p = a => [O[0] + r * Math.cos(a * Math.PI / 180), O[1] + r * Math.sin(a * Math.PI / 180)], [x0, y0] = p(a0), [x1, y1] = p(a1); g += `<path d="M${O[0]} ${O[1]} L${r2(x0)} ${r2(y0)} A${r} ${r} 0 0 1 ${r2(x1)} ${r2(y1)} Z" fill="${i < k ? 'url(#hh)' : sol ? '#fde68a' : '#fff'}" stroke="#222" stroke-width="1.4"/>`; }
      if (sol) g += note(O[0], 190, `न रंगवलेले ${n - k} / एकूण ${n} = ${n - k}/${n}`, GRN);
      return svg(200, sol ? 200 : 180, g);
    }
    // घड्याळ (काटे) — sol: दोन काट्यांतील कोन
    function clock(H, M, sol, dx = 0) {
      const O = [90 + dx, 90], r = 72; let g = circ(O[0], O[1], r);
      for (let i = 1; i <= 12; i++) { const a = (i * 30 - 90) * Math.PI / 180; g += tx(O[0] + (r - 14) * Math.cos(a), O[1] + (r - 14) * Math.sin(a) + 4, i, 'font-size="11"'); }
      const ha = ((H % 12) * 30 + M * 0.5 - 90), ma = (M * 6 - 90), P = (a, L) => [O[0] + L * Math.cos(a * Math.PI / 180), O[1] + L * Math.sin(a * Math.PI / 180)];
      g += ln(...O, ...P(ha, 38), 'stroke="#222" stroke-width="4" stroke-linecap="round"') + ln(...O, ...P(ma, 58), 'stroke="#222" stroke-width="2.5" stroke-linecap="round"') + dot(...O);
      if (sol) { let a0 = ha, a1 = ma; let d = ((a1 - a0) % 360 + 360) % 360; if (d > 180) { [a0, a1] = [a1, a0]; d = 360 - d; } g += arcPath(O[0], O[1], 26, a0, a1, `stroke="${AMB}" stroke-width="3"`) + note(O[0], 182, `${r2(d)}°`, GRN); }
      return dx ? g : svg(180, sol ? 192 : 180, g);
    }
    const clocks = (list, txt) => svg(180 * list.length, 215, list.map(([h, m], i) => clock(h, m, true, i * 180) + tx(90 + i * 180, 205, `${h}:${String(m).padStart(2, '0')}`, 'font-size="12"')).join('') + (txt ? note(90 * list.length, 212, '') : ''));
    // समांतर रेषा व छेदिका: 8 कोन, संगत जोड्या रंगात
    function transversal() {
      const y1 = 50, y2 = 120, f = x => 40 + (x - 40), p1 = [150, y1], p2 = [110, y2];
      let g = ln(20, y1, 280, y1) + ln(20, y2, 280, y2) + ln(175, 15, 85, 155);
      const cols = ['#ef4444', '#2563eb', '#16a34a', '#d97706'], pos = [[-18, -8], [16, -8], [-18, 18], [16, 18]];
      [p1, p2].forEach((p, k) => pos.forEach(([dx, dy], i) => { g += tx(p[0] + dx, p[1] + dy, k * 4 + i + 1, `font-size="12" font-weight="700" fill="${cols[i]}"`); }));
      g += note(150, 170, '1–5 · 2–6 · 3–7 · 4–8 = संगतकोनांच्या 4 जोड्या', GRN); void f;
      return svg(300, 180, g);
    }
    // आयत कर्णांवर कापलेल्या पताका
    function flags(w, l, big) {
      const s = 260 / l, W = l * s, Hh = Math.min(190, Math.max(70, w * s)), A = [20, 20], B = [20 + W, 20], C = [20 + W, 20 + Hh], D = [20, 20 + Hh], X = [20 + W / 2, 20 + Hh / 2];
      let g = pg([A, B, C, D], 'fill="none" ' + INK) + ln(...A, ...C, THIN) + ln(...B, ...D, THIN);
      g += pg(big ? [A, B, X] : [A, D, X], `fill="#fde68a" stroke="${AMB}" stroke-width="2"`) + pg(big ? [D, C, X] : [B, C, X], `fill="#fde68a" stroke="${AMB}" stroke-width="2"`);
      const d = Math.hypot(w, l);
      g += tx(20 + W / 2, 14, `${l} सेमी`, 'font-size="11"') + tx(10, 20 + Hh / 2 + 4, `${w}`, 'font-size="11"') + notes(20 + W / 2, Hh + 40, [`कर्ण = √(${w}² + ${l}²) = ${r2(d)} → अर्धा ${r2(d / 2)}`, `${big ? 'मोठी' : 'लहान'} पताका = ${big ? l : w} + ${r2(d / 2)} + ${r2(d / 2)} = ${r2((big ? l : w) + d)}`]);
      return svg(W + 40, Hh + 76, g);
    }
    // वर्तुळ: EG व्यास, F व H परिघावर (EF = 42, FG = 56)
    function efgh(sol) {
      const O = [110, 100], k = 2, E = [O[0], O[1] - 35 * k], G = [O[0], O[1] + 35 * k], F = [O[0] + 33.6 * k, O[1] - 9.8 * k], H = [O[0] - 33.6 * k, O[1] - 9.8 * k];
      let g = circ(O[0], O[1], 70) + pg([E, F, G, H], 'fill="none" ' + INK) + ln(...E, ...G, THIN) + tx(E[0], E[1] - 6, 'E') + tx(F[0] + 9, F[1], 'F') + tx(G[0], G[1] + 15, 'G') + tx(H[0] - 9, H[1], 'H') + tx((F[0] + G[0]) / 2 + 6, (F[1] + G[1]) / 2, '⟋', 'font-size="11"') + tx((H[0] + G[0]) / 2 - 6, (H[1] + G[1]) / 2, '⟍', 'font-size="11"');
      if (sol) g += rightMark(F, unit(F, E), unit(F, G)) + note((E[0] + F[0]) / 2 + 12, (E[1] + F[1]) / 2 - 4, '42') + note((F[0] + G[0]) / 2 + 16, (F[1] + G[1]) / 2 + 6, '56') + note(O[0] - 18, O[1] + 4, '70', GRN) + notes(O[0], 196, ['∠EFG = 90° (अर्धवर्तुळातील कोन)', 'EG = √(42² + 56²) = 70 → परीघ 220']);
      return svg(220, sol ? 222 : 185, g);
    }
    return { clocks, efgh, bars, tangents, chord, majorArc, pointsOnCircle, rhombus, rectInCircle, rect60, trapPQRS, trapPQTU, tower, rectTri, net, cubeViews, sectors, clock, transversal, flags };
  })();
  const GF = (q, fig, sfig) => (q ? Object.assign(q, { fig: fig || q.fig || '', sfig: sfig || q.sfig || '' }) : q);

  // ── जुन्या प्रश्नांच्या आकृत्या (src → () => {fig, sfig}); प्रश्नातील "(आलेख: …)" ही आकडेवारी आकृती असताना लपते ──
  const PYQFIG = {};
  { const days = () => [LNG('सोमवार', 'Monday'), LNG('मंगळवार', 'Tuesday'), LNG('बुधवार', 'Wednesday'), LNG('गुरुवार', 'Thursday')];
    const t25 = sol => FG.bars({ cats: days(), series: [{ name: LNG('कमाल', 'Max'), vals: [30, 25, 35, 40], fill: '#d1d5db' }, { name: LNG('किमान', 'Min'), vals: [20, 20, 25, 25], fill: 'url(#hh)' }], scale: LNG('प्रमाण: 1 सेमी = 5° से.', 'Scale: 1 cm = 5°C'), ylab: LNG('तापमान (° से.)', 'Temperature (°C)'), sol, hl: [3] });
    PYQFIG['TET 2025 · प्र. 118'] = () => ({ fig: t25(false), sfig: t25(true) }); PYQFIG['TET 2025 · प्र. 119'] = PYQFIG['TET 2025 · प्र. 118'];
    const c24 = (sol, hl = [2]) => FG.bars({ cats: ['A', 'B', 'C', 'D'], series: [{ name: 'मुलगे', vals: [20, 15, 30, 10], fill: 'url(#hh)' }, { name: 'मुली', vals: [20, 10, 15, 25], fill: '#fff' }], stacked: true, scale: 'प्रमाण: 1 सेमी = 5 विद्यार्थी', ylab: 'विद्यार्थी संख्या', sol, hl });
    PYQFIG['TET 2024 · प्र. 119'] = () => ({ fig: c24(false), sfig: c24(true) }); PYQFIG['TET 2024 · प्र. 120'] = () => ({ fig: c24(false), sfig: c24(true, [1, 3]) });
    const at = (sol, hl = [], avg = false) => FG.bars({ cats: ['जून', 'जुलै', 'ऑगस्ट', 'सप्टें.', 'ऑक्टो.'], series: [{ name: 'शे. उपस्थिती', vals: [60, 75, 80, 65, 90], fill: '#9ca3af' }], scale: 'प्रमाण: 1 सेमी = शे. 5', ylab: 'शे. उपस्थिती', sol, hl, extra: sol && avg ? `<line x1="60" y1="${230 - 74 * 180 / 100}" x2="330" y2="${230 - 74 * 180 / 100}" stroke="#1f9d55" stroke-width="2" stroke-dasharray="6 4"/><text x="64" y="${226 - 74 * 180 / 100}" font-size="11" text-anchor="start" fill="#1f9d55" font-weight="700">सरासरी 74</text>` : '' });
    [['TET 2021 · प्र. 98', [2, 4], false], ['TET 2021 · प्र. 99', [0, 3], true], ['TET 2017 · प्र. 119', [0, 2], false], ['TET 2017 · प्र. 120', [1, 2, 4], true]].forEach(([k, hl, avg]) => { PYQFIG[k] = () => ({ fig: at(false), sfig: at(true, hl, avg) }); });
    const v16 = sol => FG.bars({ cats: ['अ', 'ब', 'क', 'ड'], series: [{ name: 'शे. साक्षर', vals: [85, 60, 80, 75], fill: '#374151' }], scale: 'प्रमाण: 1 सेमी = 5% साक्षर', ylab: 'शेकडा साक्षर लोकसंख्या', sol, hl: [3] });
    ['TET 2016 · प्र. 118', 'TET 2016 · प्र. 119'].forEach(k => { PYQFIG[k] = () => ({ fig: v16(false), sfig: v16(true) }); });
    PYQFIG['TET 2025 · प्र. 96'] = () => ({ sfig: FG.transversal() });
    PYQFIG['TET 2025 · प्र. 97'] = () => ({ sfig: FG.chord(8, 6, 10) });
    PYQFIG['TET 2025 · प्र. 108'] = () => ({ fig: FG.tangents(68, false), sfig: FG.tangents(68, true) });
    PYQFIG['TET 2025 · प्र. 111'] = () => ({ sfig: FG.majorArc(125) });
    PYQFIG['TET 2025 · प्र. 113'] = () => ({ fig: FG.tower(false), sfig: FG.tower(true) , q: 'खालील आकृतीत प्रत्येक लहान चौरसाची परिमिती 9.6 सेमी आहे, तर संपूर्ण आकृतीची परिमिती किती ?', qen: 'In the given figure, the perimeter of each small square is 9.6 cm. What is the perimeter of the whole figure ?' });
    PYQFIG['TET 2025 · प्र. 120'] = () => ({ sfig: FG.clock(11, 15, true) });
    PYQFIG['TET 2024 · प्र. 92'] = () => ({ fig: FG.sectors(9, 7, false), sfig: FG.sectors(9, 7, true) , q: 'खालील आकृतीत दाखविल्याप्रमाणे न रंगविलेला भाग दर्शवणारा अपूर्णांक पर्यायातून निवडा :' });
    PYQFIG['TET 2024 · प्र. 95'] = () => ({ fig: FG.net({ row: ['B', 'F', 'C', 'G', 'E', 'D'], up: 'A', upAt: 2, down: 'H', downAt: 2, hex: true }), sfig: FG.net({ row: ['B', 'F', 'C', 'G', 'E', 'D'], up: 'A', upAt: 2, down: 'H', downAt: 2, hex: true, sol: true, pairs: [['B', 'G'], ['F', 'E'], ['C', 'D'], ['A', 'H']] }) , q: 'खालील आकृतीतील घडणीपासून षटकोनी चिती तयार केल्यास त्यातील समोरासमोरील पृष्ठांवरील अक्षरांची चुकीची जोडी कोणती ?' });
    PYQFIG['TET 2024 · प्र. 116'] = () => ({ fig: FG.pointsOnCircle(['H', 'A', 'B', 'C', 'D', 'E', 'F', 'G'], [[1, 6], [4, 2]], false), sfig: FG.pointsOnCircle(['H', 'A', 'B', 'C', 'D', 'E', 'F', 'G'], [[1, 6], [4, 2]], true) , q: 'खालील वर्तुळावरील दिलेले सर्व बिंदू परस्परांना जोडण्यासाठी आणखी जास्तीत जास्त किती रेषाखंड काढावे लागतील ?' });
    PYQFIG['TET 2021 · प्र. 93'] = () => ({ fig: FG.rhombus('n', false), sfig: FG.rhombus('n', true) , q: 'शेजारील समभुज चौकोनातील n° = किती?' });
    PYQFIG['TET 2017 · प्र. 114'] = () => ({ fig: FG.rhombus('b', false), sfig: FG.rhombus('b', true) , q: 'शेजारील समभुज चौकोनातील बाह्यकोन b = किती?' });
    PYQFIG['TET 2021 · प्र. 103'] = () => ({ sfig: FG.clock(4, 30, true) });
    PYQFIG['TET 2017 · प्र. 94'] = () => ({ sfig: FG.clock(10, 30, true) });
    PYQFIG['TET 2013 · प्र. 95'] = () => ({ sfig: FG.clocks([[8, 20], [9, 8]]) });
    PYQFIG['TET 2021 · प्र. 105'] = () => ({ sfig: FG.rectInCircle(1, 1, true, { d: 'कर्ण = व्यास = 28', solTxt: 'बाजू = 28 ÷ √2 = 14√2' }) });
    PYQFIG['TET 2017 · प्र. 96'] = () => ({ sfig: FG.rectInCircle(1, 1, true, { d: 'कर्ण = व्यास = 42', solTxt: 'बाजू = 42 ÷ √2 = 21√2' }) });
    PYQFIG['TET 2016 · प्र. 96'] = () => ({ sfig: FG.rectInCircle(1, 1, true, { d: 'कर्ण = व्यास = 140', solTxt: 'बाजू = r√2 = 70√2' }) });
    PYQFIG['TET 2021 · प्र. 109'] = () => ({ sfig: FG.rectInCircle(56, 42, true, { top: '56 मी.', d: 'कर्ण = व्यास = 70', solTxt: 'वर्तुळ 3850 − मैदान 2352 = 1498' }) });
    PYQFIG['TET 2017 · प्र. 100'] = () => ({ sfig: FG.rectInCircle(56, 42, true, { top: '56 मी.', d: 'व्यास = 70', solTxt: 'रुंदी = √(70² − 56²) = 42' }) });
    PYQFIG['TET 2014 · प्र. 101 (उत्तर गणिताने)'] = () => ({ fig: FG.rect60(false), sfig: FG.rect60(true) , q: 'खालील आकृतीत दाखविल्या प्रमाणे वर्तुळाकृती हिरवळीच्या जागेवर □ABCD असे आयताकृती मैदान तयार केले. त्यावेळी मैदानाची रुंदी जास्तीत जास्त 10.5 मी. झाली. m(कंस DXC) = 60° असेल, तर वर्तुळाकृती जागेला चार पदरी कुंपण घालण्यासाठी एकूण किती मीटर काटेरी तार लागेल ?' });
    PYQFIG['TET 2014 · प्र. 106 (उत्तर गणिताने)'] = () => ({ fig: FG.trapPQRS(false), sfig: FG.trapPQRS(true) , q: 'खालील भूखंडाच्या आकृतीचे निरीक्षण करून क्षेत्रफळ काढा : (PQ ∥ SR)' });
    PYQFIG['TET 2014 · प्र. 105 (उत्तर गणिताने)'] = () => ({ sfig: FG.pointsOnCircle(['A', 'B', 'C', 'D', 'E', 'F', 'G'], [], true, '7 × 6 ÷ 2 = 21 → 21 − 4 = 17') });
    PYQFIG['TET 2016 · प्र. 103 (उत्तर गणिताने)'] = () => ({ fig: FG.trapPQTU(false), sfig: FG.trapPQTU(true) , q: 'शेजारील समद्विभुज चौकोन PQTU मध्ये रेख PU ∥ रेख QT, l(UT) = 15 सेमी. l(QR) = 9 सेमी. आणि l(QT) = 38 सेमी. असेल, तर रेखांकित केलेल्या आणि रेखांकित न केलेल्या भागांच्या आकृत्यांच्या परिमितीतील फरक किती सेमी. ?' });
    PYQFIG['TET 2016 · प्र. 93 (उत्तर गणिताने)'] = () => ({ fig: FG.cubeViews([['E', 'A', 'F'], ['F', 'C', 'E'], ['D', 'F', 'A']]) , q: 'प्रत्येक पृष्ठावर एक याप्रमाणे \'A\' ते \'F\' अशी सहा अक्षरे असलेल्या घनाकृतीची मांडणी खाली दर्शविलेली आहे. यावरून \'C\'च्या विरुद्ध पृष्ठावर कोणते अक्षर असेल ?' });
    PYQFIG['TET 2013 · प्र. 96'] = () => ({ fig: FG.rectTri(false), sfig: FG.rectTri(true) , q: 'वरील आकृती [B] मधील आयताची \'लांबी-रुंदी\' अनुक्रमे आकृती [A] मधील आयताच्या \'लांबी-रुंदी\'च्या दुप्पट आणि दीडपट आहे. जर [A] मधील आयताची लांबी 20 सेमी. आणि रुंदी 10 सेमी. असेल, तर दोन्ही आयतांमधील रेखांकित भागांच्या क्षेत्रफळातील फरक किती ?' });
    PYQFIG['TET 2013 · प्र. 102'] = () => ({ fig: FG.efgh(false), sfig: FG.efgh(true), q: 'शेजारील आकृतीतील रेख EG ही वर्तुळाची सर्वात मोठी जीवा असून □ EFGH ची परिमिती 196 सेमी. आहे. तसेच रेख (FG) ≅ रेख (GH), l(FG) = 56 सेमी. यावरून वर्तुळाचा परीघ किती ?' });
    PYQFIG['TET 2021 · प्र. 120'] = () => ({ fig: FG.net({ row: ['A', 'B', 'C', 'D'], up: 'E', upAt: 2, down: 'F', downAt: 1 }), sfig: FG.net({ row: ['A', 'B', 'C', 'D'], up: 'E', upAt: 2, down: 'F', downAt: 1, sol: true, pairs: [['A', 'C'], ['B', 'D'], ['E', 'F']] }), q: 'शेजारील घडणीवरून तयार होणाऱ्या इष्टिकाचिती आकाराच्या पेटीच्या \'A\' च्या विरुद्ध पृष्ठावर कोणते अक्षर असेल?' });
    PYQFIG['TET 2017 · प्र. 111'] = () => ({ ...PYQFIG['TET 2021 · प्र. 120'](), q: 'शेजारील घडणीवरून तयार होणाऱ्या इष्टिकाचिती आकाराच्या पेटीच्या \'F\' च्या विरुद्ध पृष्ठावर कोणते अक्षर असेल?' });
    PYQFIG['TET 2021 · प्र. 94'] = () => ({ sfig: FG.flags(9, 40, true) });
    PYQFIG['TET 2017 · प्र. 115'] = () => ({ sfig: FG.flags(9, 40, false) });
  }

  /* ═════════════ 7. बाहेरची माहिती: tetData.js (साठा, चालू घडामोडी, नोट्स) — owner 2026-12-06 ═════════════
     हा code बदलत नाही; बदलते ती फक्त tetData.js (tools/engine-pack/tet-compile.cjs ने E:\TET PAPERS मधून बनते, pack मधून येते).
     cats: नवे प्रश्न-साचे · rel/tf/pyq: नव्या ओळी · ca: चालू घडामोडी (फक्त मागील 18 महिने) · notes: नोट्सच्या recipe. */
  const TD = root.SCH_TET_DATA || {};
  const fill = (t, k, v) => String(t).split(`{${k}}`).join(v);
  Object.entries(TD.cats || {}).forEach(([key, c]) => { if (CAT[key]) return; cat(key, r => c.who.map(t => fill(t, 'r', r)), l => c.what.map(t => fill(t, 'l', l)), c.not ? l => c.not.map(t => fill(t, 'l', l)) : null, c.head); });
  (TD.rel || []).forEach(([les, c, l, r]) => { if (CAT[c] && !REL.some(x => x[0] === les && x[1] === c && x[2] === l && x[3] === r)) REL.push([les, c, l, r]); });
  (TD.tf || []).forEach(t => TF.push(t));
  (TD.pyq || []).forEach(p => { if (!PYQ.some(x => x[1] === p[1] && x[2] === p[2])) PYQ.push(p); });
  cat('vca', r => [`"${r}" — याच्याशी संबंधित घटना कोणती?`, `"${r}" — which event is linked to this?`], l => [`"${l}" — ही घटना कोणाशी / कोणत्या संस्थेशी संबंधित आहे?`, `"${l}" — this event is linked to whom?`], null, ['घटना|Event', 'व्यक्ती / संस्था|Person / body']);
  { const cut = new Date(Date.now() - 548 * 864e5).toISOString().slice(0, 10); (TD.ca || []).filter(([d]) => d >= cut).forEach(([, ev, who]) => REL.push(['ev_gk', 'vca', ev, who])); }
  let MRONLY = false;   // Marathi-subject kinds never speak English
  const def = (key, name, gen) => { T[key] = { name, gen: (R, L) => gen(R, L || 2) }; if (!MRONLY) S.EN_TYPES?.add(key); };
  S.EN_TYPES = S.EN_TYPES || new Set();
  function build(id) {
    const keys = [];
    for (const [f, [nm, fn]] of Object.entries(FORMS)) {
      if (f === 'order' && !SEQ[id]) continue;
      if (f !== 'order' && !catsOf(id).some(c => lefts(pool(id, c)).length >= 4)) continue;   // no fact table → no table forms
      if (f === 'not' && !catsOf(id).some(c => CAT[c].not && lefts(pool(id, c)).some(l => rightsOf(pool(id, c), l).length >= 3))) continue;
      const key = `tc_${id}_${f}`; def(key, nm, R => fn(R, id)); keys.push(key);
    }
    if (id === 'eval') { def('tc_mode', 'मध्यमान, मध्यांक, बहुलक', T.tc_mode.gen); keys.push('tc_mode'); }
    if (id === 'intel') { def('tc_iq', 'बुद्धिगुणांक (IQ) काढणे', R => fIQ(R)); keys.push('tc_iq'); }
    // the new forms, wherever the lesson has their data
    if (tfOf(id).length) { def(`tc_${id}_ok`, 'योग्य विधान ओळखा', R => fOk(R, id)); def(`tc_${id}_bad`, 'अयोग्य विधान ओळखा (⟲)', R => fBad(R, id)); def(`tc_${id}_tf`, 'अ-ब-क-ड पैकी योग्य विधाने (∑)', R => fTF(R, id)); keys.push(`tc_${id}_ok`, `tc_${id}_bad`, `tc_${id}_tf`);
      def(`tc_${id}_two`, 'दोन विधाने: फक्त अ / फक्त ब / दोन्ही / दोन्हीही नाही', R => fTwo(R, id)); keys.push(`tc_${id}_two`); }
    if (catsOf(id).some(c => CAT[c].what && lefts(pool(id, c)).some(l => rightsOf(pool(id, c), l).length >= 3))) { def(`tc_${id}_all`, '"वरील सर्व" पर्याय', R => fAll(R, id)); keys.push(`tc_${id}_all`); }
    if (SPLIT.some(s => s[0] === id)) { def(`tc_${id}_split`, 'अनुवंश की परिसर / गट ओळखा', R => fSplit(R, id)); keys.push(`tc_${id}_split`); }
    if (EX.some(e => e[0] === id)) { def(`tc_${id}_ex`, 'उदाहरणावरून ओळखा', R => fEx(R, id)); keys.push(`tc_${id}_ex`); }
    if (PYQ.some(p => p[0] === id)) { T[`tc_${id}_pyq`] = { name: '⭐ TET चा मूळ प्रश्न (PYQ)', gen: R => fPyq(R, id) }; keys.push(`tc_${id}_pyq`); if (PYQ.some(p => p[0] === id && p[5])) S.EN_TYPES.add(`tc_${id}_pyq`); }   // English only where the paper had English (2025)
    // weights = how often the paper uses each form (150 PYQ: ∑ 25%, कोणी 17%, अर्थ 16%, ⟲ 15%, उदाहरण 10%, योग्य 7%, जोड्या 6%)
    const W = { who: 3, what: 3, not: 2, match: 1, stmt: 1, order: 1, ok: 2, bad: 3, tf: 4, two: 2, all: 1, split: 2, ex: 3, pyq: 2 };
    for (const k of keys) { const f = k.split('_').pop(); if (W[f]) S.WEIGHT[k] = W[f]; }
    return keys;
  }
  const cdp = LESSONS.map(([id, mr, en]) => [mr, build(id), en]);
  MRONLY = true;
  const mrl = MR_LESSONS.map(([id, mr, en, reuse]) => [mr, [...build(id), ...reuse.filter(k => T[k])], en]);
  MRONLY = false;
  const enl = EN_LESSONS.map(([id, nm, reuse]) => { const ks = build(id); if (id === 'en_read') { def('tc_en_letters', 'Letters → word (number order)', R => fLetters(R)); ks.push('tc_en_letters'); S.WEIGHT.tc_en_letters = 2; } ks.forEach(k => S.EN_TYPES.add(k)); return [nm, [...ks, ...reuse.filter(k => T[k])], nm]; });
  S.GROUPS.tet1 = S.GROUPS.tet1 || {};
  S.GROUPS.tet1['English'] = enl.map(([nm, keys]) => [nm, keys]);
  const evl = EV_LESSONS.map(([id, mr, en]) => [mr, build(id), en]);
  S.GROUPS.tet1['परिसर अभ्यास'] = evl.map(([mr, keys]) => [mr, keys]);
  const gal = GA_LESSONS.map(([id, mr, en, gens, reuse]) => { const ks = build(id); gens.forEach(g => { def(g, GA[g][0].split('|')[0], R => GA[g][1](R)); S.WEIGHT[g] = 2; ks.push(g); }); return [mr, [...ks, ...reuse], en]; });
  S.GROUPS.tet1['गणित'] = gal.map(([mr, keys]) => [mr, keys]);   // 4थी/7वी चे प्रकार जे schFig.js नंतर येतात ते तिथेच गाळले जातात
  S.GROUPS.tet1 = S.GROUPS.tet1 || {};
  S.GROUPS.tet1['मराठी'] = mrl.map(([mr, keys]) => [mr, keys]);
  S.GROUPS.tet1['बालमानसशास्त्र'] = cdp.map(([mr, keys]) => [mr, keys]);
  { const g = S.GROUPS.tet1; S.GROUPS.tet1 = Object.fromEntries(['मराठी', 'English', 'बालमानसशास्त्र', 'गणित', 'परिसर अभ्यास'].filter(k => g[k]).map(k => [k, g[k]]).concat(Object.entries(g).filter(([k]) => !['मराठी', 'English', 'बालमानसशास्त्र', 'गणित', 'परिसर अभ्यास'].includes(k)))); }   // paper order
  S.TET_NAME_EN = Object.assign(S.TET_NAME_EN || {}, { 'बालमानसशास्त्र': 'Child Development and Pedagogy', 'मराठी': 'Marathi', 'English': 'English', 'परिसर अभ्यास': 'Environmental Studies', 'गणित': 'Mathematics' }, Object.fromEntries([...cdp, ...mrl, ...enl, ...evl, ...gal].map(([mr, , en]) => [mr, en])));
  const IDS = Object.fromEntries([...LESSONS.map(l => [l[1], l[0]]), ...MR_LESSONS.map(l => [l[1], l[0]]), ...EN_LESSONS.map(l => [l[1], l[0]]), ...EV_LESSONS.map(l => [l[1], l[0]]), ...GA_LESSONS.map(l => [l[1], l[0]])]);   // lesson name → note id
  S.TET = { REL, SEQ, CAT, TF, SPLIT, PYQ, LESSONS, NOTES: TD.notes || {}, NOTES_EN: TD.notes_en || {}, DATA_V: TD.v || '', IDS };   // for checks, the notes and the Admin's साठा later
})(this);
