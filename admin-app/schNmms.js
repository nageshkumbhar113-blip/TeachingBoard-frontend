/* ════════════════════════════════════════
   schNmms.js — 8वी NMMS (राष्ट्रीय आर्थिक दुर्बल घटक शिष्यवृत्ती परीक्षा), Maharashtra. Exam key 'nmms8' (owner 2026-12-17).
   Plan: E:\NMMS PAPERS\ENGINE_PLAN_N8.md · PYQ study: E:\NMMS PAPERS\INDEX.md, PYQ\*.tsv (2020-21 … 2025-26).
   No AI. Loads after schAissee.js (every reused kind exists then) and before schStock.js.

   Paper (MSCE, OMR, no negative, 1 mark each): MAT बौद्धिक क्षमता चाचणी 90 Q / 90 min and SAT शालेय क्षमता चाचणी
   90 Q / 90 min (विज्ञान 35 · इतिहास 15 + नागरिकशास्त्र 5 · भूगोल 15 · गणित 20), syllabus 7th + 8th (~88 % 8th).
   Marathi medium first (owner); semi / English after the English papers are downloaded.

   Job J1 (skeleton): every lesson of LESSONS below goes into SCH.GROUPS.nmms8 with
   (1) its own checked bank kind n8b_<id> (the owner's 8th question sets, audited 2026-12-17 → nmmsData.js), and
   (2) reused 7th / MAHATET maths, reasoning and fact-table kinds of the same topic.
   Later jobs (J2–J8) add own n8*_* fact-table kinds (Balbharati page per row), own maths / MAT kinds and PYQ kinds,
   and drop the broad reuse once a lesson has its own tables. A lesson with no kind stays "लवकरच" (ENGINE.soon).
   Adds: SCH.GROUPS.nmms8, SCH.PROFILE.nmms8, SCH.N8, SCH.LESSON_INFO.nmms8.
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const S = root.SCH; if (!S || !S.T || !S.GROUPS) return;
  const ND = root.SCH_N8_DATA || {};
  const F = root.FIGGEN;
  const has = k => (k.startsWith('f:') ? !!(F && (F.TYPES || []).some(t => t.id === k.slice(2) && t.fn)) : !!S.T[k]);
  const OPT = ['A', 'B', 'C', 'D'];
  // options that must keep their place ("वरील सर्व", "यापैकी नाही", "(अ) व (ब)") — the paper's own order
  const FIXED = /वरील|यापैकी|सर्व|दोन्ही|एकही नाही|\([अबकड]\)|^[अबकड] व /;

  /* ── 1. the checked bank: one kind per 8th lesson (n8b_<id>) ── */
  const BANK = ND.bank || {};
  function fBank(R, id) {
    const list = BANK[id]; if (!list || !list.length) return null;
    const [q, o, a] = R.pick(list), keep = o.some(x => FIXED.test(x));
    const ord = keep ? [0, 1, 2, 3] : R.shuffle([0, 1, 2, 3]), opts = ord.map(i => o[i]);
    return { q, fig: '', sfig: '', keepOrder: keep, options: { A: opts[0], B: opts[1], C: opts[2], D: opts[3] }, answer: OPT[ord.indexOf(a)],
      steps: [`उत्तर: ${o[a]}`] };
  }
  for (const id of Object.keys(BANK)) { const k = `n8b_${id.slice(3)}`; S.T[k] = { name: 'पाठावरील प्रश्न (तपासलेला संच)', gen: R => fBank(R, id) }; S.WEIGHT[k] = 3; }
  const bk = id => (BANK[id] ? `n8b_${id.slice(3)}` : '');

  /* ── 2. reused fact-table kinds (MAHATET Paper 2, Balbharati 6th–8th) — only the plain forms, never TET PYQ / pedagogy ── */
  const TC_FORMS = ['who', 'what', 'not', 'match', 'stmt', 'order', 'ok', 'bad', 'tf', 'two', 'all', 'split'];
  const tc = (...topics) => topics.flatMap(t => TC_FORMS.map(f => `tc_${t}_${f}`)).join(' ');

  // [id, मराठी name, English name, paper share %, reuse kinds]   (bank kind added from nmmsData.js)
  const SCI = [
    ['n8s_class', 'सजीव सृष्टी व सूक्ष्मजीवांचे वर्गीकरण', 'Living world and classification of microbes', 2.2, tc('sc_life')],
    ['n8s_health', 'आरोग्य व रोग', 'Health and diseases', 2.2, tc('sc_body')],
    ['n8s_force', 'बल व दाब', 'Force and pressure', 2.2, `${tc('sc_force')} g2_press`],
    ['n8s_elec', 'धाराविद्युत आणि चुंबकत्व', 'Current electricity and magnetism', 2.2, `${tc('sc_elec')} g2_ohm`],
    ['n8s_atom', 'अणूचे अंतरंग', 'Inside the atom', 2.2, `${tc('sc_matter')} g2_atom`],
    ['n8s_comp', 'द्रव्याचे संघटन', 'Composition of matter', 2.0, `${tc('sc_matter')} g2_mole`],
    ['n8s_metal', 'धातू-अधातू', 'Metals and non-metals', 2.2, tc('sc_matter', 'sc_chem')],
    ['n8s_poll', 'प्रदूषण', 'Pollution', 2.2, tc('sc_eco')],
    ['n8s_disaster', 'आपत्ती व्यवस्थापन', 'Disaster management', 1.6, tc('sc_eco')],
    ['n8s_cell', 'पेशी व पेशीअंगके', 'Cell and cell organelles', 2.2, tc('sc_cell')],
    ['n8s_body', 'मानवी शरीर व इंद्रिय संस्था', 'Human body and organ systems', 2.2, tc('sc_body')],
    ['n8s_acid', 'आम्ल, आम्लारी ओळख', 'Introduction to acids and bases', 2.0, tc('sc_chem')],
    ['n8s_chem', 'रासायनिक बदल व रासायनिक बंध', 'Chemical change and chemical bond', 2.0, tc('sc_chem', 'sc_matter')],
    ['n8s_heat', 'उष्णतेचे मापन व परिणाम', 'Measurement and effects of heat', 2.2, `${tc('sc_heat')} g2_temp`],
    ['n8s_sound', 'ध्वनी', 'Sound', 2.2, tc('sc_heat')],
    ['n8s_reflect', 'प्रकाशाचे परावर्तन', 'Reflection of light', 2.2, `${tc('sc_heat')} g2_reflect`],
    ['n8s_manmade', 'मानवनिर्मित पदार्थ', 'Man-made materials', 2.0, tc('sc_chem')],
    ['n8s_eco', 'परिसंस्था', 'Ecosystems', 2.0, tc('sc_eco')],
    ['n8s_stars', 'ताऱ्यांची जीवनयात्रा', 'Life of stars', 1.8, tc('sc_eco')],
    ['n8s7_life', '7वी: सजीव, वनस्पती, पोषण व पेशी', '7th: living things, plants, nutrition and cells', 1.4, tc('sc_life', 'sc_cell')],
    ['n8s7_phy', '7वी: मापन, गती, विद्युत, उष्णता, प्रकाश व ध्वनी', '7th: measurement, motion, electricity, heat, light and sound', 1.4, tc('sc_force', 'sc_heat', 'sc_elec')],
    ['n8s7_chem', '7वी: पदार्थ, बदल, मिश्रणे व संसाधने', '7th: materials, changes, mixtures and resources', 1.2, tc('sc_chem', 'sc_matter')],
    ['n8s7_space', '7वी: आपत्ती व तारकांची दुनिया', '7th: disasters and the world of stars', 0.6, tc('sc_eco')],
  ];
  const HIS = [
    ['n8h_sources', 'इतिहासाची साधने', 'Sources of history', 0.8, tc('hi_mod')],
    ['n8h_europe', 'युरोप आणि भारत', 'Europe and India', 1.0, tc('hi_world', 'hi_mod')],
    ['n8h_british', 'ब्रिटिश सत्तेचे परिणाम', 'Effects of British rule', 1.0, tc('hi_mod')],
    ['n8h_1857', '१८५७ चा स्वातंत्र्यलढा', 'The freedom struggle of 1857', 1.0, tc('hi_mod')],
    ['n8h_reform', 'सामाजिक व धार्मिक प्रबोधन', 'Social and religious reforms', 1.2, tc('hi_mod', 'hi_mah')],
    ['n8h_start', 'स्वातंत्र्य चळवळीच्या युगास प्रारंभ', 'Beginning of the freedom movement', 1.2, tc('hi_mod')],
    ['n8h_noncoop', 'असहकार चळवळ', 'Non-co-operation movement', 1.0, tc('hi_mod')],
    ['n8h_civdis', 'सविनय कायदेभंग चळवळ', 'Civil disobedience movement', 1.0, tc('hi_mod')],
    ['n8h_final', 'स्वातंत्र्यलढ्याचे अंतिम पर्व', 'Last phase of the freedom struggle', 1.0, tc('hi_mod')],
    ['n8h_armed', 'सशस्त्र क्रांतिकारी चळवळ', 'Armed revolutionary movement', 1.0, tc('hi_mod')],
    ['n8h_equal', 'समतेचा लढा', 'Struggle for equality', 1.0, tc('hi_mod', 'hi_mah')],
    ['n8h_indep', 'स्वातंत्र्यप्राप्ती', 'Gaining independence', 0.8, tc('hi_mod')],
    ['n8h_fulfil', 'स्वातंत्र्यलढ्याची परिपूर्ती', 'Completion of the freedom struggle', 0.8, tc('hi_mod')],
    ['n8h_mah', 'महाराष्ट्र राज्याची निर्मिती', 'Formation of Maharashtra state', 1.0, tc('hi_mah', 'hi_mod')],
    ['n8c_system', 'संसदीय शासन पद्धतीची ओळख', 'Parliamentary system of government', 0.8, tc('na_const', 'na_gov')],
    ['n8c_parl', 'भारताची संसद', 'The Parliament of India', 0.9, tc('na_gov', 'na_const')],
    ['n8c_exec', 'केंद्रीय कार्यकारी मंडळ', 'Union executive', 0.8, tc('na_gov')],
    ['n8c_court', 'भारतीय न्यायव्यवस्था', 'The Indian judiciary', 0.9, tc('na_gov')],
    ['n8c_state', 'राज्यशासन', 'State government', 0.8, tc('na_gov', 'na_local')],
    ['n8c_bureau', 'नोकरशाही', 'Bureaucracy', 0.8, tc('na_gov')],
    ['n8h7_a', '7वी: इतिहासाची साधने ते शिवपूर्वकालीन महाराष्ट्र', '7th: sources to pre-Shivaji Maharashtra', 0.6, tc('hi_med')],
    ['n8h7_b', '7वी: स्वराज्यस्थापना ते आदर्श राज्यकर्ता', '7th: founding of Swarajya to the ideal ruler', 0.8, tc('hi_mar')],
    ['n8h7_c', '7वी: मराठ्यांचा स्वातंत्र्यसंग्राम ते समाजजीवन', '7th: Maratha war of independence to social life', 0.6, tc('hi_mar')],
  ];
  const GEO = [
    ['n8g_time', 'स्थानिक वेळ व प्रमाण वेळ', 'Local time and standard time', 1.6, `${tc('bh_earth')} g2_lonTime g2_lonDay g2_lonFind g2_ist`],
    ['n8g_interior', 'पृथ्वीचे अंतरंग', 'Interior of the earth', 1.2, tc('bh_land')],
    ['n8g_humid', 'आर्द्रता व ढग', 'Humidity and clouds', 1.4, tc('bh_atm')],
    ['n8g_seabed', 'सागरतळरचना', 'Ocean floor', 1.2, tc('bh_ocean')],
    ['n8g_current', 'सागरी प्रवाह', 'Ocean currents', 1.2, tc('bh_ocean')],
    ['n8g_landuse', 'भूमी उपयोजन', 'Land use', 1.2, tc('bh_econ')],
    ['n8g_pop', 'लोकसंख्या', 'Population', 1.4, tc('bh_econ')],
    ['n8g_industry', 'उद्योग', 'Industries', 1.2, tc('bh_econ')],
    ['n8g_scale', 'नकाशाप्रमाण', 'Map scale', 0.8, tc('bh_map')],
    ['n8g_field', 'क्षेत्रभेट', 'Field visit', 0.6, tc('bh_map')],
    ['n8g7_a', '7वी: ऋतुनिर्मिती, सूर्य-चंद्र-पृथ्वी व भरती-ओहोटी', '7th: seasons, sun-moon-earth and tides', 0.8, tc('bh_earth', 'bh_ocean')],
    ['n8g7_b', '7वी: हवेचा दाब, वारे, नैसर्गिक प्रदेश व मृदा', '7th: air pressure, winds, natural regions and soil', 1.0, tc('bh_atm', 'bh_world')],
    ['n8g7_c', '7वी: कृषी, मानवी वसती व समोच्च रेषा', '7th: agriculture, settlements and contour maps', 0.6, tc('bh_econ', 'bh_map')],
  ];
  const MATH = [
    ['n8m_rat', 'परिमेय व अपरिमेय संख्या', 'Rational and irrational numbers', 1.4, 'm7intDiff m7recur m7between m7numLine m7greatest m7inverse g2_surd g2_fracMid ga_fracBetween'],
    ['n8m_par', 'समांतर रेषा व छेदिका', 'Parallel lines and transversals', 1.0, 'm7parallel ga_parAngle m7angles m7lineStmt'],
    ['n8m_ind', 'घातांक व घनमूळ', 'Indices and cube root', 1.4, 'm7index m7nested g2_expo g2_cubeFrac g2_powRem ga_sqrt'],
    ['n8m_alt', 'त्रिकोणाचे शिरोलंब व मध्यगा', 'Altitudes and medians of a triangle', 0.8, 'm7triAngle g2_midTri tc_m2_tri_who tc_m2_tri_what tc_m2_tri_stmt'],
    ['n8m_exp', 'विस्तार सूत्रे', 'Expansion formulae', 1.2, 'm7identity ga_idSimp g2_xinv g2_sqCut'],
    ['n8m_fac', 'बैजिक राशींचे अवयव', 'Factors of algebraic expressions', 1.2, 'm7factor g2_factorK m7perfect'],
    ['n8m_var', 'चलन', 'Variation', 1.0, 'g2_inv m7workers unitary ga_days'],
    ['n8m_quad', 'चौकोन रचना व चौकोनाचे प्रकार', 'Quadrilaterals: construction and types', 1.2, 'm7quad g2_quadRatio g2_polyAng m7polygon ga_rectDiag tc_m2_quad_who tc_m2_quad_what tc_m2_quad_stmt tc_m2_quad_tf'],
    ['n8m_disc', 'सूट व कमिशन', 'Discount and commission', 1.2, 'm7disc m7comm g2_disc g2_chainSale m7priceSale'],
    ['n8m_poly', 'बहुपदींचा भागाकार', 'Division of polynomials', 1.0, 'g2_remThm m7polyDeg m7polyAdd m7value'],
    ['n8m_stat', 'सांख्यिकी', 'Statistics', 1.2, 'm7avg m7avgTable g2_avgRep g2_median g2_avgMix m7graph m7pie'],
    ['n8m_eq', 'एकचल समीकरणे', 'Equations in one variable', 1.4, 'm7linear ga_eq2 ga_numEq ga_sumDif ga_consec g2_consec3 g2_ageRatio'],
    ['n8m_cong', 'त्रिकोणांची एकरूपता', 'Congruence of triangles', 1.0, 'm7eqTri ga_tri3 m7pyth g2_triSides tc_m2_tri_match tc_m2_tri_all'],
    ['n8m_ci', 'चक्रवाढ व्याज', 'Compound interest', 1.2, 'm7ci g2_ci m7deprec m7si ga_siTot'],
    ['n8m_area', 'क्षेत्रफळ', 'Area', 1.4, 'm7sqArea figRect2 m7road g2_trap g2_heronMed m7circle tc_m2_mens_who'],
    ['n8m_vol', 'पृष्ठफळ व घनफळ', 'Surface area and volume', 1.4, 'm7solid m7tank g2_cyl ga_prism ga_paint m7euler cubePair'],
    ['n8m_circ', 'वर्तुळ - जीवा व कंस', 'Circle: chord and arc', 1.0, 'm7cyclic m7inscribed ga_circ g2_cycAng tc_m2_circ_who tc_m2_circ_what tc_m2_circ_stmt'],
  ];
  const MAT = [
    ['n8i_an', 'सहसंबंध (अक्षर, अंक, शब्द)', 'Analogy (letters, numbers, words)', 7, 'wordAnalogy analogy letterAnalogy r7unitAnalogy r7numAnalogy2 r7letterAnalogy2 r7wordAnalogy2'],
    ['n8i_odd', 'वर्गीकरण — विसंगत पद', 'Classification — the odd one', 8, 'wordOdd odd letterOdd r7numOdd2 r7letterOdd2 r7wordOdd2'],
    ['n8i_ser', 'संख्या व अक्षर मालिका, चुकीचे पद', 'Number and letter series, wrong term', 9, 'wrongAlt seriesDown series wrongTerm letters r7series2 symSeries'],
    ['n8i_code', 'सांकेतिक भाषा', 'Coding and decoding', 7, 'partCode digitCode symTable code numCode naming r7setCode r7symCalc r7sentCode'],
    ['n8i_rhythm', 'अक्षर लय (रिकाम्या जागा)', 'Letter rhythm (fill the gaps)', 4, 'r7rhythm r7rhythm2 r7wordSeries'],
    ['n8i_group', 'गटाशी जुळणारे पद', 'The term that fits the group', 4, 'r7groupLetters groupMatch nestMatch'],
    ['n8i_num', 'संख्यांची कोडी (चौकट, आकृती)', 'Number puzzles (boxes, figures)', 7, 'matrix f:numfig r7mathPuzzle r7triNum'],
    ['n8i_dir', 'दिशा, घड्याळ व सावली', 'Directions, clock and shadow', 5, 'direction distance r7sunDir r7headstand poles clockPair r7clock r7clock2'],
    ['n8i_rank', 'रांगेतील क्रमांक व बैठक व्यवस्था', 'Ranking and seating', 4, 'rank compare compare2 seating r7rankPlus r7gridPuzzle'],
    ['n8i_cal', 'दिनदर्शिका व वय', 'Calendar and age', 3, 'festDay calendar age ageSum r7calYears r7dayLogic r7age2'],
    ['n8i_logic', 'तर्क कोडी, नाती व विधाने', 'Logic puzzles, relations and statements', 4, 'r7syllog r7syllog2 r7score r7legs r7arrive relation'],
    ['n8i_venn', 'वेन आकृती', 'Venn diagrams', 3, 'venn f:vennrel r7shapeVenn'],
    ['n8i_alpha', 'अक्षरमाला व अक्षर मनोरा', 'Alphabet and letter pyramids', 4, 'r7alphaPos r7alphaCalc alphaWord alpha wordPos letterFreq r7dictOrder r7alphaRearr'],
    ['n8i_cube', 'घन, फासा व रंगवलेला घन', 'Cube, dice and painted cube', 6, 'r7cubePaint r7cubePaint2 cubePair f:cube'],
    ['n8i_mirror', 'आरसा, पाणी, घडी व कापणी', 'Mirror, water, folding and cutting', 7, 'f:mirror f:water f:textmirror f:fold f:cut r7foldOver r7symLetters'],
    ['n8i_fig', 'आकृती मालिका, सहसंबंध, विसंगत व मोजणी', 'Figure series, analogy, odd one and counting', 8, 'f:series f:analogy f:odd f:complete f:embed f:count countPair r7triQuad r7figGroup sameFig'],
  ];

  // the paper's order: MAT, then SAT (विज्ञान, इतिहास व नागरिकशास्त्र, भूगोल, गणित)
  const SUBJECTS = [['बुद्धिमत्ता', MAT], ['विज्ञान', SCI], ['इतिहास व नागरिकशास्त्र', HIS], ['भूगोल', GEO], ['गणित', MATH]];
  const LESSONS = [], GROUP = {}, NAME_EN = { 'बुद्धिमत्ता': 'Mental Ability', 'विज्ञान': 'Science', 'इतिहास व नागरिकशास्त्र': 'History and Civics', 'भूगोल': 'Geography', 'गणित': 'Mathematics' };
  for (const [sub, rows] of SUBJECTS) {
    GROUP[sub] = [];
    for (const [id, mr, en, share, reuse] of rows) {
      const want = [...new Set(`${bk(id)} ${reuse}`.split(/\s+/).filter(Boolean))];
      const keys = want.filter(has), missing = want.filter(k => !keys.includes(k) && !/^tc_/.test(k));   // a table form a topic lacks is no gap
      LESSONS.push({ id, subject: sub, medium: 'both', name: mr, name_en: en, share, keys, missing, bank: (BANK[id] || []).length, ready: keys.length > 0 });
      NAME_EN[mr] = en;
      if (keys.length) GROUP[sub].push([mr, keys]);
    }
  }
  S.GROUPS.nmms8 = Object.fromEntries(Object.entries(GROUP).filter(([, ls]) => ls.length));
  S.N8_NAME_EN = NAME_EN;
  S.LESSON_INFO = S.LESSON_INFO || {}; S.LESSON_INFO.nmms8 = LESSONS;

  // ── the exam's pattern (ENGINE.profile). One exam day = MAT 90 + SAT 90; the two daily practice papers are MAT and SAT ──
  S.PROFILE = S.PROFILE || {};
  S.PROFILE.nmms8 = {
    exam: 'nmms8', name: { mr: '8वी NMMS परीक्षा', en: 'NMMS Class 8' }, time: 180, neg: 0,
    subjects: { mr: SUBJECTS.map(s => s[0]), en: SUBJECTS.map(s => s[0]) },
    lang: { mr: 'मराठी', en: 'English' },
    marks: { '*': 1 },
    full: [{ subject: 'बुद्धिमत्ता', count: 90 }, { subject: 'विज्ञान', count: 35 }, { subject: 'इतिहास व नागरिकशास्त्र', count: 20 }, { subject: 'भूगोल', count: 15 }, { subject: 'गणित', count: 20 }],
    halves: [[90, 0, 0, 0, 0], [0, 35, 20, 15, 20]],
    qualify: { each: 0, total: 0.40 }, g7: true, figLevel: 7, lateOk: true,   // MSCE: 40 % of each paper (MAT, SAT); a practice paper is one paper
    secPer: { '*': 60 },
  };
  S.N8 = { LESSONS, IDS: Object.fromEntries(LESSONS.map(l => [l.name, l.id])), BANK_N: Object.fromEntries(Object.entries(BANK).map(([k, v]) => [k, v.length])), DATA_V: ND.v || '' };
})(this);
