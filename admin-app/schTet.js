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
  rel('devth', 'th', 'व्हायगोत्स्की|Vygotsky', ['सामाजिक-सांस्कृतिक विकास सिद्धांत|Socio-cultural theory', 'निकटतम विकास क्षेत्र (ZPD)|Zone of Proximal Development (ZPD)', 'आधार देणे (Scaffolding)|Scaffolding']);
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

  // ── बाल विकास: वाढ, विकास व आनुवंशिकता ──
  rel('dev', 'def', 'वाढ|Growth', ['संख्यात्मक बदल, जो ठरावीक वयानंतर थांबतो|a quantitative change that stops at a certain age']);
  rel('dev', 'def', 'विकास|Development', ['गुणात्मक बदल, जो आयुष्यभर चालतो|a qualitative change that goes on all through life']);
  rel('dev', 'def', 'परिपक्वता|Maturation', ['प्रशिक्षणाशिवाय वयानुसार आपोआप होणारा आंतरिक विकास|inner development that comes with age, without training']);
  rel('dev', 'def', 'मस्तकाधोमुखी विकास|Cephalocaudal development', ['डोक्याकडून पायाकडे होणारा विकास|development from the head down to the feet']);
  rel('dev', 'def', 'केंद्राकडून बाह्याकडे विकास|Proximodistal development', ['शरीराच्या मध्यापासून बाहेरच्या अवयवांकडे होणारा विकास|development from the centre of the body outwards']);
  rel('dev', 'def', 'साधर्म्याचा नियम|Law of similarity', ['मुले आई-वडिलांसारखी असतात|children resemble their parents']);
  rel('dev', 'def', 'विविधतेचा नियम|Law of variation', ['एकाच आई-वडिलांची मुलेही एकमेकांहून वेगळी असतात|even children of the same parents differ from each other']);
  rel('dev', 'def', 'परागमनाचा नियम|Law of regression', ['अतिबुद्धिमान आई-वडिलांची मुले सरासरीकडे झुकतात|children of very gifted parents tend towards the average']);
  rel('dev', 'def', 'सामान्याकडून विशिष्टाकडे विकास|General to specific development', ['आधी संपूर्ण शरीराची हालचाल, मग विशिष्ट अवयवांची|whole-body movement first, then movement of particular parts']);
  rel('dev', 'def', 'वैयक्तिक भिन्नता|Individual differences', ['प्रत्येक मुलाचा विकासाचा वेग वेगळा असतो|every child develops at his or her own pace']);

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
  rel('mind', 'def', 'अवधान|Attention', ['मनाचे एखाद्या गोष्टीवर केंद्रीकरण|focusing the mind on one thing']);
  rel('mind', 'def', 'संवेदना|Sensation', ['ज्ञानेंद्रियांनी उद्दीपक जाणणे (प्राथमिक मानसिक प्रक्रिया)|receiving a stimulus through a sense organ']);
  rel('mind', 'def', 'अवबोध|Perception', ['संवेदनाला अर्थ लावणे|giving meaning to a sensation']);
  rel('mind', 'def', 'प्रतिमा|Image', ['उद्दीपक नसताना पूर्वानुभव मनात पुन्हा उभा राहणे|a past experience coming back to mind without the stimulus']);
  rel('mind', 'def', 'कल्पना|Imagination', ['पूर्वानुभवांतून नवी मानसिक रचना करणे|making something new in the mind from past experiences']);
  rel('mind', 'def', 'विचार|Thinking', ['समस्येचे विश्लेषण करून उकल शोधण्याची मानसिक प्रक्रिया|the mental process of analysing a problem and finding a solution']);
  rel('mind', 'def', 'इंद्रियभ्रम|Illusion', ['उद्दीपक असताना चुकीचा अवबोध (पाण्यातील काठी वाकडी दिसणे)|a wrong perception of a real stimulus (a stick looks bent in water)']);
  rel('mind', 'def', 'चित्तभ्रम|Hallucination', ['उद्दीपक नसतानाही अवबोध होणे|a perception without any stimulus']);
  rel('mind', 'mech', 'विस्थापन|Displacement', ['बॉसचा राग घरी मुलांवर काढणे|taking the anger at the boss out on the children at home']);
  rel('mind', 'mech', 'युक्तिकरण|Rationalisation', ['न मिळालेल्या गोष्टीला "कोल्ह्याला द्राक्षे आंबट" म्हणणे|calling what one could not get "sour grapes"']);
  rel('mind', 'mech', 'प्रक्षेपण|Projection', ['स्वतःचे दोष दुसऱ्यावर ढकलणे|putting one\'s own faults on others']);
  rel('mind', 'mech', 'प्रतिगमन|Regression', ['लहान भावंड आल्यावर मोठे मूल पुन्हा अंगठा चोखू लागते|an older child starts thumb-sucking again when a baby is born']);
  rel('mind', 'mech', 'उदात्तीकरण|Sublimation', ['आक्रमकता खेळाच्या मैदानात व्यक्त करणे|letting out aggression on the sports field']);
  rel('mind', 'mech', 'प्रतिपूरण|Compensation', ['अभ्यासातील उणीव खेळात प्रावीण्य मिळवून भरून काढणे|making up for weak studies by excelling in sport']);
  rel('mind', 'mech', 'तादात्म्य|Identification', ['मोठ्या व्यक्तींसोबतचे फोटो दाखवून स्वतःला मोठे भासवणे|showing photos with famous people to feel important']);
  rel('mind', 'mech', 'दमन|Repression', ['दुःखद आठवणी नेणिवेत दडपणे|pushing painful memories into the unconscious']);
  rel('mind', 'inst', 'पलायन|Escape', ['भीती|Fear']);
  rel('mind', 'inst', 'युयुत्सा (लढणे)|Combat', ['क्रोध|Anger']);
  rel('mind', 'inst', 'जिज्ञासा|Curiosity', ['आश्चर्य|Wonder']);
  rel('mind', 'inst', 'पालकत्व|Parental instinct', ['वात्सल्य|Tender emotion']);
  rel('mind', 'inst', 'तिरस्कार|Repulsion', ['घृणा|Disgust']);
  rel('mind', 'inst', 'संचय|Acquisition', ['स्वामित्वभाव|Feeling of ownership']);
  rel('mind', 'inst', 'निर्मिती|Construction', ['सृजनाचा आनंद|Feeling of creativeness']);
  rel('mind', 'inst', 'हास्य|Laughter', ['मनोरंजन|Amusement']);
  rel('mind', 'brain', 'ललाटीय खंड|Frontal lobe', ['विचार, नियोजन व निर्णय|thinking, planning and decisions']);
  rel('mind', 'brain', 'पार्श्वललाटीय खंड|Parietal lobe', ['स्पर्श, वेदना व तापमानाची संवेदना|touch, pain and temperature']);
  rel('mind', 'brain', 'शंखाकृती खंड|Temporal lobe', ['ऐकणे (श्रवण)|hearing']);
  rel('mind', 'brain', 'पश्चकपाल खंड|Occipital lobe', ['पाहणे (दृष्टी)|seeing (vision)']);
  rel('mind', 'brain', 'डावा मेंदू|Left brain', ['तर्क, भाषा व गणित|logic, language and mathematics']);
  rel('mind', 'brain', 'उजवा मेंदू|Right brain', ['भावना, सर्जनशीलता व कला|emotions, creativity and art']);
  rel('mind', 'th', 'मॅकडूगल|McDougall', ['सहजप्रवृत्तींची उपपत्ती (14 सहजप्रवृत्ती)|Theory of instincts (14 instincts)']);
  rel('mind', 'th', 'मॅस्लो|Maslow', ['गरजांचा श्रेणीक्रम|Hierarchy of needs']);
  rel('mind', 'th', 'वुंट|Wundt', ['मानसशास्त्राची पहिली प्रयोगशाळा (1879, लाइपझिग)|The first psychology laboratory (1879, Leipzig)']);
  rel('mind', 'th', 'फ्रॉईड|Freud', ['संरक्षण यंत्रणा (मनोविश्लेषण)|Defence mechanisms (psychoanalysis)']);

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
  rel('eval', 'ld', 'डिस्लेक्सिया|Dyslexia', ['वाचनातील अक्षमता|difficulty in reading']);
  rel('eval', 'ld', 'डिसग्राफिया|Dysgraphia', ['लेखनातील अक्षमता|difficulty in writing']);
  rel('eval', 'ld', 'डिस्कॅल्क्युलिया|Dyscalculia', ['गणितातील अक्षमता|difficulty with numbers and mathematics']);
  rel('eval', 'ld', 'डिसप्रॅक्सिया|Dyspraxia', ['हालचालींच्या समन्वयातील अक्षमता|difficulty in coordinating movements']);
  rel('eval', 'ld', 'अफेसिया|Aphasia', ['भाषा समजणे व बोलणे यांतील अक्षमता|difficulty in understanding and speaking language']);
  rel('eval', 'policy', 'शिक्षण हक्क कायदा (RTE) 2009|Right to Education Act (RTE) 2009', ['6 ते 14 वयोगटासाठी मोफत व सक्तीचे शिक्षण|free and compulsory education for children aged 6 to 14', 'खाजगी शाळांत दुर्बल घटकांसाठी 25% जागा|25% seats in private schools for weaker sections', '1 एप्रिल 2010 पासून लागू|in force from 1 April 2010']);
  rel('eval', 'policy', 'राष्ट्रीय अभ्यासक्रम आराखडा (NCF) 2005|National Curriculum Framework (NCF) 2005', ['ज्ञान शाळेबाहेरील जीवनाशी जोडणे|connecting knowledge to life outside school', 'घोकंपट्टीऐवजी समजून शिकणे|learning with understanding instead of rote learning', 'पाठ्यपुस्तकापलीकडे अभ्यासक्रम समृद्ध करणे|enriching the curriculum beyond the textbook']);
  rel('eval', 'policy', 'राष्ट्रीय शैक्षणिक धोरण (NEP) 2020|National Education Policy (NEP) 2020', ['5+3+3+4 शालेय रचना|the 5+3+3+4 school structure', 'मातृभाषेतून (किमान 5वीपर्यंत) शिक्षणावर भर|teaching in the mother tongue (at least up to class 5)']);

  // ── योग्य क्रम (SEQ) ──
  const SEQ = {
    ped: [
      ['ब्लूमच्या बोधात्मक उद्दिष्टांचा|Bloom\'s cognitive objectives', ['ज्ञान|Knowledge', 'आकलन|Comprehension', 'उपयोजन|Application', 'विश्लेषण|Analysis', 'संश्लेषण|Synthesis', 'मूल्यमापन|Evaluation']],
      ['5E प्रतिमानाच्या टप्प्यांचा|The 5E model\'s phases', ['Engage|Engage', 'Explore|Explore', 'Explain|Explain', 'Elaborate|Elaborate', 'Evaluate|Evaluate']],
      ['डेव्ह यांच्या क्रियात्मक क्षेत्राचा|Dave\'s psychomotor domain', ['अनुकरण|Imitation', 'हाताळणी|Manipulation', 'अचूकता|Precision', 'सुसूत्रता|Articulation', 'नैसर्गिकता|Naturalisation']],
      ['क्रॅथवोल यांच्या भावात्मक क्षेत्राचा|Krathwohl\'s affective domain', ['ग्रहण|Receiving', 'प्रतिसाद|Responding', 'मूल्य देणे|Valuing', 'संघटन|Organisation', 'स्वभाववैशिष्ट्यीकरण|Characterisation']],
    ],
    mind: [
      ['मॅस्लोच्या गरजांच्या श्रेणीक्रमाचा (खालून वर)|Maslow\'s hierarchy of needs (bottom to top)', ['शारीरिक गरजा|Physiological needs', 'सुरक्षितता|Safety', 'प्रेम व आपलेपणा|Love and belonging', 'आत्मसन्मान|Esteem', 'आत्मसाक्षात्कार|Self-actualisation']],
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
      what: l => LNG(`पियाजे यांच्या ${l} चे वैशिष्ट्य कोणते?`, `Which is a feature of Piaget's ${l}?`),
      not: l => LNG(`पियाजे यांच्या ${l} चे वैशिष्ट्य नसलेले विधान कोणते?`, `Which is NOT a feature of Piaget's ${l}?`),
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
  };

  // ── the forms ──
  const pool = (lesson, cat) => REL.filter(r => r[0] === lesson && r[1] === cat);
  const lefts = rows => [...new Set(rows.map(r => r[2]))];
  const rightsOf = (rows, l) => rows.filter(r => r[2] === l).map(r => r[3]);
  const catsOf = lesson => [...new Set(REL.filter(r => r[0] === lesson).map(r => r[1]))];
  const pickCat = (R, lesson, need) => { const cs = catsOf(lesson).filter(need); return cs.length ? R.pick(cs) : null; };

  // right → left ("कोणी मांडले?" / "ही कोणती संज्ञा?")
  function fWho(R, lesson) {
    const cat = pickCat(R, lesson, c => lefts(pool(lesson, c)).length >= 4); if (!cat) return null;
    const rows = pool(lesson, cat), row = R.pick(rows), ls = lefts(rows);
    const a = L2(row[2]), w = ls.filter(l => l !== row[2]).map(L2);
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
    const own = R.shuffle(rightsOf(rows, l)).slice(0, 3).map(L2), other = R.pick(rows.filter(r => r[2] !== l));
    const a = L2(other[3]), opts = R.shuffle([a, ...own]);
    return { q: CAT[cat].not(L2(l)), fig: '', sfig: '', options: { A: opts[0], B: opts[1], C: opts[2], D: opts[3] }, answer: OPT[opts.indexOf(a)],
      steps: [LNG(`"${a}" — हे ${L2(other[2])} यांच्याशी संबंधित आहे, ${L2(l)} यांच्याशी नाही.`, `"${a}" belongs to ${L2(other[2])}, not to ${L2(l)}.`)] };
  }
  // ⇄ match the pairs (4 × 4); options are the matchings
  function fMatch(R, lesson) {
    const cat = pickCat(R, lesson, c => lefts(pool(lesson, c)).length >= 4); if (!cat) return null;
    const rows = pool(lesson, cat), ls = R.shuffle(lefts(rows)).slice(0, 4);
    const rs = ls.map(l => R.pick(rightsOf(rows, l)));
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
    const AB = LNG(['अ', 'ब', 'क'], ['A', 'B', 'C']), truth = [], lines = [], steps = [];
    ls.forEach((l, i) => {
      const right = R.pick(rightsOf(rows, l)), ok = R.r() < 0.55;
      const shown = ok ? right : R.pick(rows.filter(r => r[2] !== l && !rightsOf(rows, l).includes(r[3])))[3];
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

  /* ═════════════ 2. register: types, lessons, English ═════════════ */
  const LESSONS = [
    ['dev', 'बाल विकास: वाढ, विकास व आनुवंशिकता', 'Child development: growth, development and heredity'],
    ['devth', 'विकासाचे सिद्धांत: पियाजे, व्हायगोत्स्की, कोहलबर्ग, एरिक्सन, फ्रॉईड', 'Theories of development: Piaget, Vygotsky, Kohlberg, Erikson, Freud'],
    ['learn', 'अध्ययन उपपत्ती व अध्ययन संक्रमण', 'Theories of learning and transfer of learning'],
    ['intel', 'बुद्धिमत्ता व व्यक्तिमत्त्व', 'Intelligence and personality'],
    ['mind', 'मानसिक प्रक्रिया, प्रेरणा व संरक्षण यंत्रणा', 'Mental processes, motivation and defence mechanisms'],
    ['ped', 'अध्यापनशास्त्र: सूत्रे, पद्धती, प्रतिमाने व उद्दिष्टे', 'Pedagogy: maxims, methods, models and objectives'],
    ['eval', 'मूल्यमापन, समावेशक शिक्षण व शैक्षणिक धोरणे', 'Evaluation, inclusive education and education policies'],
  ];
  const FORMS = { who: ['कोणी मांडले / कोणती संज्ञा', fWho], what: ['संकल्पना व अर्थ', fWhat], not: ['संबंधित नसलेले ओळखा (⟲)', fNot], match: ['जोड्या लावा', fMatch], stmt: ['योग्य विधाने (∑)', fStmt], order: ['योग्य क्रम', fOrder] };
  const def = (key, name, gen) => { T[key] = { name, gen: (R, L) => gen(R, L || 2) }; S.EN_TYPES?.add(key); };
  S.EN_TYPES = S.EN_TYPES || new Set();
  const cdp = [];
  for (const [id, mr, en] of LESSONS) {
    const keys = [];
    for (const [f, [nm, fn]] of Object.entries(FORMS)) {
      if (f === 'order' && !SEQ[id]) continue;
      if (f === 'not' && !catsOf(id).some(c => CAT[c].not && lefts(pool(id, c)).some(l => rightsOf(pool(id, c), l).length >= 3))) continue;
      const key = `tc_${id}_${f}`; def(key, nm, R => fn(R, id)); keys.push(key);
    }
    if (id === 'intel') { def('tc_iq', 'बुद्धिगुणांक (IQ) काढणे', R => fIQ(R)); keys.push('tc_iq'); }
    cdp.push([mr, keys, en]);
  }
  S.GROUPS.tet1 = S.GROUPS.tet1 || {};
  S.GROUPS.tet1['बालमानसशास्त्र'] = cdp.map(([mr, keys]) => [mr, keys]);
  S.TET_NAME_EN = Object.assign(S.TET_NAME_EN || {}, { 'बालमानसशास्त्र': 'Child Development and Pedagogy' }, Object.fromEntries(cdp.map(([mr, , en]) => [mr, en])));
  S.TET = { REL, SEQ, CAT };   // for checks and the Admin's साठा later
})(this);
