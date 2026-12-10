/* ════════════════════════════════════════
   schAissee.js — सैनिक स्कूल प्रवेश परीक्षा AISSEE, इ. 6वी प्रवेश. Exam key 'aissee6' (owner 2026-12-10).
   Plan: E:\AISSEE PAPERS\ENGINE_PLAN_C6.md · lessons: LESSONS_C6.md · pattern: PATTERN.md.
   No AI. Loads after schFig.js (its figure-pair kinds exist then) and before schStock.js.

   Paper (NTA, OMR, 150 min, no negative): Language 25 × 2 · Mathematics 50 × 3 · Intelligence 25 × 2 · GK 25 × 2
   = 125 questions, 300 marks. The Marathi-medium course has मराठी (no English), the English-medium course has
   English (no मराठी); गणित, बुद्धिमत्ता, सामान्य ज्ञान are the same lessons for both, so their kinds must speak
   English too (SCH.EN_TYPES).

   Job J1 (skeleton): all 55 lessons per medium are listed in S.AIS.LESSONS. A lesson goes into SCH.GROUPS.aissee6
   (= the catalog, Test 1–4, the server's chapters) only when it has working kinds: now the reused 4th / 7th / MAHATET
   maths, reasoning, language and figure kinds. A lesson with no kind yet (GK tables, own passages, new a6_* kinds:
   jobs J2–J9) stays out of the catalog and is listed by ENGINE.soon('aissee6') as "लवकरच" — never an empty test.
   Each later job adds its a6_* / a6e_* / a6l_* / tc_a6g_* kinds to the lesson's row below, and the lesson appears.
   Adds: SCH.GROUPS.aissee6, SCH.PROFILE.aissee6, SCH.AIS, SCH.AIS_NAME_EN, SCH.WEIGHT (lesson shares).
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const S = root.SCH; if (!S || !S.T || !S.GROUPS) return;
  const AD = root.SCH_AIS_DATA || {};
  const F = root.FIGGEN;
  // a kind works if the engine has it (figure kinds: FIGGEN with a maker); shared subjects need its English too
  const has = k => (k.startsWith('f:') ? !!(F && (F.TYPES || []).some(t => t.id === k.slice(2) && t.fn)) : !!S.T[k]);
  const speaksEn = k => k.startsWith('f:') || !!(S.EN_TYPES && S.EN_TYPES.has(k));

  // [id, मराठी name (the key the app sends back), English name, PYQ share % (paper weight), reuse kinds, new kinds (later jobs)]
  // Reuse = exact existing keys (LESSONS_C6.md), run at the 7th level (g7) as MAHATET does. Left out on purpose:
  // ga_circ (tangents / arcs), ga_tank / m7tank (cylinders), enAnalogy (an English-language kind in a shared subject).
  const MATHS = [
    ['a6m_num', 'संख्याज्ञान व स्थानिक किंमत', 'Numbers and place value', 8.4, 'words numWords place expandMix numErr digits extremes countDigit orderDiff orderPick digitCmp whoRight oddEven2 ga_place ga_digits ga_sum ga_contrib m7numLine m7between'],
    ['a6m_ops', 'संख्यांवरील क्रिया व सरलीकरण', 'Operations on numbers and simplification', 6.0, 'bodmas missing divRem crypt colPuzzle divLayout opErr stmt sqStory ga_idSimp'],
    ['a6m_div', 'विभाज्यता, मूळ व संयुक्त संख्या', 'Divisibility, prime and composite numbers', 3.0, 'divisors divisible multNth primePair primeCount squareCount ga_prime ga_coprime ga_cfac ga_blank m7divisible m7stmt'],
    ['a6m_lcm', 'लसावि व मसावि', 'LCM and HCF', 4.4, 'lcm ga_hcf ga_lcmRem m7lcmOdd'],
    ['a6m_frac', 'अपूर्णांक', 'Fractions', 5.2, 'fracAdd fracMissing fracOf fracTimes fracStory mixed fracPair circleFrac shadePct ga_fracLeft ga_fracShare ga_fracBetween'],
    ['a6m_fracord', 'अपूर्णांकांचा क्रम', 'Arranging fractions', 4.4, 'fracOrder m7greatest'],
    ['a6m_dec', 'दशांश अपूर्णांक', 'Decimal numbers', 4.8, 'decCompare decOrder decExpand decAddSub rupee ga_decHr'],
    ['a6m_ratio', 'गुणोत्तर व प्रमाण', 'Ratio and proportion', 4.0, 'm7share m7ratioPct m7coins ga_chain'],
    ['a6m_unit', 'एकमान पद्धत', 'Unitary method', 4.0, 'unitary notes wordStory notesQuire ga_notes ga_days ga_wage m7unit m7workers'],
    ['a6m_pct', 'शेकडेवारी', 'Percentage', 4.0, 'pct cancel ga_pctMax ga_pctBase m7pctEq m7votes'],
    ['a6m_pl', 'नफा-तोटा', 'Profit and loss', 3.6, 'profit2 ga_dozen ga_kTimes ga_nItems ga_swing m7profit m7lossTimes'],
    ['a6m_si', 'सरळव्याज', 'Simple interest', 2.8, 'si si2 m7si ga_siTot'],
    ['a6m_avg', 'सरासरी', 'Average', 4.4, 'm7avg m7avgTable'],
    ['a6m_speed', 'वेग, वेळ व अंतर', 'Speed, time and distance', 4.0, 'time ga_duration ga_kmhm m7train m7timeAdd'],
    ['a6m_meas', 'मापन, एकक रूपांतर व तापमान', 'Units, conversion and temperature', 6.8, 'measure unitMul prefix count thick timeUnits ga_unitMax ga_rope'],
    ['a6m_roman', 'रोमन अंक', 'Roman numerals', 3.6, 'roman ga_roman'],
    ['a6m_angle', 'रेषा, कोन व कोनांचे प्रकार', 'Lines, angles and types of angles', 8.8, 'anglePair angleCount ga_comp ga_clockW ga_parAngle ga_rightCnt m7angles m7lineStmt m7parallel'],
    ['a6m_plane', 'सपाट आकृत्या व वर्तुळ', 'Plane figures and circle', 6.0, 'circle circlePair symPair solidPair star ga_tri3 m7triAngle m7polygon m7quad'],
    ['a6m_area', 'क्षेत्रफळ व परिमिती', 'Area and perimeter', 5.2, 'figRect2 gridPerim fence tiling ga_flags ga_rectCirc m7sqArea m7road m7perimCut'],
    ['a6m_vol', 'घन व इष्टिकाचितीचे घनफळ', 'Volume of cube and cuboid', 4.0, 'solids cubePair ga_prism ga_paint r7cubePaint'],
    ['a6m_data', 'माहितीचे वाचन व आकृतिबंध', 'Data reading and patterns', 3.2, 'picto pictoPair pictoSet patternPair next3 ga_table m7graph'],
  ];
  const INTEL = [
    ['a6i_anV', 'शाब्दिक सहसंबंध', 'Verbal analogy', 11.2, 'wordAnalogy r7unitAnalogy r7capital'],
    ['a6i_anNL', 'संख्या व अक्षर सहसंबंध', 'Number and letter analogy', 8.8, 'analogy letterAnalogy r7pyramid'],
    ['a6i_odd', 'वर्गीकरण (गटात न बसणारे)', 'Classification (odd one out)', 12.0, 'wordOdd odd letterOdd groupMatch nestMatch r7figGroup'],
    ['a6i_ser', 'मालिका (संख्या व अक्षरे)', 'Series (numbers and letters)', 15.2, 'series wrongTerm letters seriesDown symSeries wrongAlt r7rhythm ga_seriesSq'],
    ['a6i_code', 'सांकेतिक भाषा', 'Coding-decoding', 4.8, 'code numCode naming partCode digitCode symTable r7setCode'],
    ['a6i_math', 'गणितीय तर्क: चिन्हे व अंक-कोडी', 'Mathematical reasoning: symbols and number puzzles', 9.6, 'r7symCalc matrix f:numfig r7triNum'],
    ['a6i_order', 'तार्किक व शब्दकोश क्रम', 'Logical and dictionary order', 6.4, 'wordPos alpha'],
    ['a6i_rel', 'नातेसंबंध, दिशा व क्रमांक', 'Relations, directions and rank', 6.4, 'relation direction distance rank compare poles compare2 seating r7headstand'],
    ['a6i_logic', 'तर्क व समस्या निराकरण', 'Critical thinking and problem solving', 6.4, 'r7syllog r7words calendar festDay r7clock alphaWord r7wordMake letterFreq'],
    ['a6i_figAn', 'आकृती सहसंबंध, मालिका व पूर्ण आकृती', 'Figure analogy, series and completion', 8.8, 'f:analogy f:series f:complete patternPair'],
    ['a6i_figVis', 'आरसा, लपलेली व विजोड आकृती', 'Mirror, embedded and odd figure', 7.2, 'f:mirror f:water f:textmirror f:embed f:odd sameFig'],
    ['a6i_figCount', 'आकृती मोजणी, फासा, घडी व वेन', 'Counting figures, dice, folding and Venn', 3.2, 'f:count countPair r7triQuad ga_countTri ga_countQuad f:cube cubePair f:fold f:cut venn f:vennrel'],
  ];
  // English medium only (the paper's Section A in English); names are English
  const ENGL = [
    ['a6e_comp', 'Reading comprehension', 'Reading comprehension', 15, 'e7Passage enPassage enDialog enAd'],
    ['a6e_words', 'Synonyms, antonyms and vocabulary', 'Synonyms, antonyms and vocabulary', 15, 'enOpp e7Opp e7Context enSuffix enOppPair'],
    ['a6e_verb', 'Verbs, tenses and agreement', 'Verbs, tenses and agreement', 13, 'e7Tense enTense enVerbFill'],
    ['a6e_noun', 'Nouns, pronouns, number and gender', 'Nouns, pronouns, number and gender', 12, 'enPronoun enCollective enPlural enPluralPair enGender e7OddNoun'],
    ['a6e_adj', 'Adjectives, adverbs and interjections', 'Adjectives, adverbs and interjections', 9, 'e7Adj e7Degree enAdverb e7POS enPos'],
    ['a6e_art', 'Articles, prepositions and conjunctions', 'Articles, prepositions and conjunctions', 10, 'enArticle enPrep'],
    ['a6e_sent', 'Sentence types, question tags and word order', 'Sentence types, question tags and word order', 11, 'e7Tag e7SentType e7Jumble enJumble'],
    ['a6e_spell', 'Spelling, confusing words and rhyming words', 'Spelling, confusing words and rhyming words', 11, 'enSpell e7Spell enHomophone e7Homo enRhyme enNotRhyme'],
    ['a6e_idiom', 'Idioms, phrases and figures of speech', 'Idioms, phrases and figures of speech', 4, 'e7Phrase e7Simile e7Proverb'],
  ];
  // Marathi medium only (Section A in मराठी; both paper styles come with the a6l_* kinds of job J7)
  const MARATHI = [
    ['a6l_utara', 'उतारा आकलन', 'Passage comprehension', 18, 'mrPassage mrPoem mrDialog mrAd m7mrPassage m7mrCloze'],
    ['a6l_jati', 'शब्दांच्या जाती (नाम, सर्वनाम, विशेषण, क्रियापद, अव्यये)', 'Parts of speech', 20, 'mrPron mrAdj mrVerb mrVerbFind mrNounCount m7mrJat m7mrNaam m7mrKeval m7mrKriya'],
    ['a6l_ling', 'लिंग व वचन', 'Gender and number', 12, 'mrGender mrNumber m7mrLing m7mrVachan'],
    ['a6l_kal', 'काळ', 'Tenses', 12, 'mrTense m7mrKal'],
    ['a6l_shabd', 'समानार्थी, विरुद्धार्थी व एक शब्द', 'Synonyms, antonyms and one word', 20, 'mrSyn mrNotSyn mrAnt mrNotAnt mrOneWord m7mrSyn m7mrAnt m7mrOneWord'],
    ['a6l_shuddha', 'शुद्धलेखन, वर्णमाला व शब्दक्रम', 'Spelling, alphabet and word order', 4, 'mrSpell mrOrder mrJumble mrAkWord m7mrSpell'],
    ['a6l_vakprachar', 'वाक्प्रचार व म्हणी', 'Idioms and proverbs', 2, 'mrIdiom mrProverb mrAlank m7mrIdiom m7mrProverb'],
    ['a6l_vakya', 'वाक्यप्रकार, विरामचिन्हे व वाक्य सुधारणा', 'Kinds of sentences, punctuation and correction', 8, 'mrPunct m7mrVakya m7mrViram'],
    ['a6l_dnyan', 'शब्दज्ञान: महिने, समूहदर्शक शब्द, पिल्ले व आवाज', 'Word knowledge: months, group words, young ones and sounds', 4, 'mrAnimal mrDay mrGroupWord mrGrid'],
  ];
  // सामान्य ज्ञान: own fact tables (jobs J8–J9: ~2,100 rows, schTet's table forms) — no reuse fits a class-5 child, so
  // these lessons are "लवकरच" until their rows come
  const GK = [
    ['a6g_india', 'राष्ट्रीय प्रतीके व भारत एका दृष्टिक्षेपात', 'National symbols and India at a glance', 8.8, ''],
    ['a6g_culture', 'कला व संस्कृती: नृत्य, संगीत, सण, आहार-पोशाख', 'Art and culture: dance, music, festivals, food and dress', 6.4, ''],
    ['a6g_heritage', 'स्मारके, धर्म व महाकाव्ये', 'Monuments, religions and epics', 8.0, ''],
    ['a6g_persons', 'व्यक्ती, पुस्तके व पुरस्कार', 'Personalities, books and awards', 12.0, ''],
    ['a6g_sports', 'खेळ', 'Sports', 4.8, ''],
    ['a6g_defence', 'संरक्षण दले, संघटना व जग', 'Defence, organisations and the world', 6.4, ''],
    ['a6g_earth', 'सूर्यमाला, पृथ्वी, पर्वत व आपत्ती', 'Solar system, earth, mountains and calamities', 8.0, ''],
    ['a6g_water', 'पाणी, जलचक्र व जलसंवर्धन', 'Water, water cycle and conservation', 9.6, ''],
    ['a6g_health', 'शरीर, अन्न, पचन, अन्न टिकवणे व रोग', 'Body, food, digestion, food preservation and diseases', 12.8, ''],
    ['a6g_plants', 'वनस्पती, शेती, बिया व अंकुरण', 'Plants, farming, seeds and germination', 8.0, ''],
    ['a6g_animals', 'प्राणी: संवेदना, पिल्ले, मानव-प्राणी संबंध', 'Animals: senses, young ones, humans and animals', 8.0, ''],
    ['a6g_energy', 'ऊर्जा, उपकरणे, आदिवासी व वन', 'Energy, devices, tribes and forest', 7.2, ''],
    ['a6g_ca', 'चालू घडामोडी', 'Current affairs', 2.0, ''],
  ];
  // the paper's order: Section A language, then Maths, Intelligence, GK. Shared subjects need English kinds.
  const SUBJECTS = [['मराठी', MARATHI, 'mr'], ['English', ENGL, 'en'], ['गणित', MATHS, ''], ['बुद्धिमत्ता', INTEL, ''], ['सामान्य ज्ञान', GK, '']];
  const LESSONS = [], GROUP = {}, NAME_EN = { 'सामान्य ज्ञान': 'General Knowledge', 'मराठी': 'Marathi', 'English': 'English', 'गणित': 'Mathematics', 'बुद्धिमत्ता': 'Intelligence' };
  for (const [sub, rows, only] of SUBJECTS) {
    GROUP[sub] = [];
    for (const [id, mr, en, share, reuse, extra] of rows) {
      const want = [...new Set(`${reuse} ${extra || ''}`.split(/\s+/).filter(Boolean))];
      const keys = want.filter(k => has(k) && (only || speaksEn(k)));
      const missing = want.filter(k => !keys.includes(k));
      LESSONS.push({ id, subject: sub, medium: only || 'both', name: mr, name_en: en, share, keys, missing, ready: keys.length > 0 });
      NAME_EN[mr] = en;
      if (keys.length) GROUP[sub].push([mr, keys]);
    }
  }
  S.GROUPS.aissee6 = Object.fromEntries(Object.entries(GROUP).filter(([, ls]) => ls.length));
  S.AIS_NAME_EN = NAME_EN;

  // ── the exam's pattern (ENGINE.profile): the app reads marks, papers and subjects from here, never from code ──
  // full = the whole paper (125 Q / 300 marks / 150 min); halves = the two daily practice papers (= one full paper).
  // '$lang' = the medium's language subject (mr → मराठी, en → English).
  S.PROFILE = S.PROFILE || {};
  S.PROFILE.aissee6 = {
    exam: 'aissee6', name: { mr: 'AISSEE सैनिक स्कूल प्रवेश परीक्षा (6वी प्रवेश)', en: 'AISSEE Sainik School Entrance Exam (Class 6 entry)' }, time: 150, neg: 0,
    subjects: { mr: ['मराठी', 'गणित', 'बुद्धिमत्ता', 'सामान्य ज्ञान'], en: ['English', 'गणित', 'बुद्धिमत्ता', 'सामान्य ज्ञान'] },
    lang: { mr: 'मराठी', en: 'English' },
    marks: { 'गणित': 3, '*': 2 },
    full: [{ subject: '$lang', count: 25 }, { subject: 'गणित', count: 50 }, { subject: 'बुद्धिमत्ता', count: 25 }, { subject: 'सामान्य ज्ञान', count: 25 }],
    halves: [[12, 25, 13, 12], [13, 25, 12, 13]],
    qualify: { each: 0.25, total: 0.40 }, g7: true, figLevel: 4,
    secPer: { 'गणित': 90, '*': 48 },   // the paper's 150 min: Maths ≈ 1.5 min, the rest ≈ 0.8 min a question
  };
  const IDS = Object.fromEntries(LESSONS.map(l => [l.name, l.id]));
  S.AIS = { LESSONS, IDS, NOTES: AD.notes || {}, NOTES_EN: AD.notes_en || {}, REL: (AD.rel || []).map(r => r.slice(0, 4)), PYQ: AD.pyq || [], CAT: {}, DATA_V: AD.v || '' };
})(this);
