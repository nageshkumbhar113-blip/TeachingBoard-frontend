/* ════════════════════════════════════════
   engineApi.js — the ONE door between the Student app (Digital Teacher) and the question engine.
   Part of the engine pack (tools/engine-pack/build.cjs): the app never calls SCH / SCHGEN / FIGGEN directly,
   so new classes, types, tricks or fixes reach the app by a new pack, without a new AAB.
   apiVersion changes only when this door changes; the app refuses a pack whose apiVersion it does not know.
   Global: ENGINE
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const S = root.SCH, G = root.SCHGEN, F = root.FIGGEN;
  if (!S || !G) return;
  const API_VERSION = 1, OPTL = ['A', 'B', 'C', 'D'];
  const LEVELS = ['सोपी', 'मध्यम', 'कठीण', 'मिक्स'], LEVELS_EN = ['Easy', 'Medium', 'Hard', 'Mix'];
  // base64: no quotes / spaces inside, so it also fits a '🖼 <url>' line of the उकल
  const b64 = t => (typeof btoa === 'function' ? btoa(unescape(encodeURIComponent(t))) : Buffer.from(t, 'utf8').toString('base64'));
  const svgUrl = s => (s ? 'data:image/svg+xml;base64,' + b64(String(s).replace(' class="qfig"', '').replace('<svg ', '<svg style="background:#fff" ')) : null);
  const trickOf = steps => (steps || []).find(x => /युक्ती|Trick/.test(String(x))) || '';
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };

  // English names of the subjects and lessons (the Marathi name stays the key the app sends back)
  const NAME_EN = {
    'गणित': 'Mathematics', 'बुद्धिमत्ता': 'Intelligence', 'मराठी': 'Marathi', 'English': 'English',
    'संख्याज्ञान': 'Numbers', 'मूलभूत क्रिया': 'Basic operations', 'अपूर्णांक': 'Fractions', 'दशांश अपूर्णांक': 'Decimal fractions', 'मापन': 'Measurement',
    'विभाज्यता, मूळ संख्या': 'Divisibility and prime numbers', 'नफा-तोटा, शेकडेवारी, व्याज': 'Profit-loss, percentage and interest', 'व्यवहारी उदाहरणे': 'Word problems',
    'वेळ व दिनदर्शिका': 'Time and calendar', 'भूमिती, परिमिती, क्षेत्रफळ': 'Geometry, perimeter and area', 'माहितीचे वाचन': 'Reading data', 'आकृतिबंध': 'Patterns',
    'मालिका (संख्या, अक्षर, आकृती)': 'Series (numbers, letters, figures)', 'सांकेतिक भाषा': 'Coding-decoding', 'दिशा, क्रम व बैठक व्यवस्था': 'Directions, ranking and seating',
    'नातेसंबंध': 'Relations', 'दिनदर्शिका व वय': 'Calendar and age', 'अक्षर-अंक मोजणी': 'Letter and number counting', 'सहसंबंध': 'Analogy',
    'वर्गीकरण (गटात न बसणारे)': 'Classification (odd one out)', 'वेन आकृती': 'Venn diagrams', 'आरशातील व पाण्यातील प्रतिमा': 'Mirror and water images',
    'अपूर्ण व लपलेली आकृती': 'Incomplete and hidden figures', 'आकृती मोजणी व अंकांचे कोडे': 'Counting figures and number puzzles', 'कागदाची घडी, कापणी व घन': 'Paper folding, cutting and cubes',
    'वर्तनविषयक प्रश्न': 'Behaviour questions',
    'उतारा, कविता, संवाद, जाहिरात': 'Passage, poem, dialogue, advertisement', 'शब्दसंपत्ती': 'Vocabulary', 'शुद्धलेखन व वर्णमाला': 'Spelling and alphabet', 'व्याकरण': 'Grammar',
    'वाक्प्रचार, म्हणी, अलंकारिक शब्द': 'Idioms, proverbs and figurative words', 'प्राणी, दिनविशेष': 'Animals and special days', 'नामे, क्रियापद, साहित्य, परिच्छेद (2026 पेपर)': 'Nouns, verbs, literature, paragraph (2026 paper)',
    'कविता, उतारा, परिच्छेद': 'Poem, passage, paragraph', 'वर्णविचार, संधी, समास': 'Letters, sandhi and samas', 'शब्दांच्या जाती, लिंग, वचन, विभक्ती': 'Parts of speech, gender, number, case',
    'क्रियापद, काळ, प्रयोग, वाक्यप्रकार': 'Verbs, tense, voice, kinds of sentences', 'अलंकार, लेखक व टोपणनावे': 'Figures of speech, writers and pen names', 'शब्दसंपत्ती, वाक्प्रचार, म्हणी': 'Vocabulary, idioms and proverbs',
    'वर्ण, अक्षरे व जोडाक्षरे मोजणी': 'Counting letters and conjuncts', 'नामाचे प्रकार, केवलप्रयोगी अव्यये, विरामचिन्हे (वाक्यात)': 'Kinds of nouns, interjections, punctuation',
    'अनेकार्थी, एक शब्द, जोडशब्द, योग्य-अयोग्य जोड्या': 'Many meanings, one word, compound words, right and wrong pairs', 'म्हणींचा अर्थ, संतवचने व साहित्यिक': 'Proverb meanings, saints and writers',
    'संख्याज्ञान व विभाज्यता': 'Numbers and divisibility', 'घातांक व वर्गमूळ': 'Indices and square roots', 'बैजिक राशी': 'Algebraic expressions', 'समीकरणे व गुणोत्तर': 'Equations and ratio',
    'शेकडेवारी, नफा-तोटा, सूट': 'Percentage, profit-loss and discount', 'सरळव्याज, चक्रवाढव्याज, घसारा': 'Simple interest, compound interest, depreciation', 'सरासरी, काम-वेळ, वेग': 'Average, work-time and speed',
    'भूमिती: कोन, त्रिकोण, चौकोन': 'Geometry: angles, triangles, quadrilaterals', 'क्षेत्रफळ, परिमिती, वर्तुळ': 'Area, perimeter and circles', 'घनफळ व पृष्ठफळ': 'Volume and surface area',
    'सांख्यिकी: स्तंभालेख, वृत्तालेख': 'Statistics: bar graphs and pie charts', 'घड्याळ, गुण, डोकी-पाय': 'Clocks, marks, heads and legs', 'घन रंगवणे व अक्षरमाला': 'Painted cubes and the alphabet',
    'विधाने व शब्द मोजणी': 'Statements and word counting',
  };
  const nameEn = n => NAME_EN[n] || n;   // English lesson names are already English
  // what the engine can make: exams → subjects → lessons (name = the key the app sends back; name_en for English medium)
  function catalog(exam) {
    const ex = exam ? [String(exam)] : Object.keys(G.GROUPS);
    return ex.filter(e => G.GROUPS[e]).map(e => ({
      exam: e,
      subjects: Object.entries(G.GROUPS[e]).map(([subject, ls]) => ({ subject, subject_en: nameEn(subject), lessons: ls.map(([name, keys]) => ({ name, name_en: nameEn(name), types: keys.length })) })),
    }));
  }

  // lang: 'mr' | 'mrd' (अंक १२३) | 'en' | 'semi'; level: 0 सोपी, 1 मध्यम, 2 कठीण, 3 Mix
  // seed: the same seed → the same test for every student (lesson Test 1–4, so videos can be made for them).
  // The engine draws with Math.random, so for the length of one generate it is replaced by a seeded generator.
  const seeded = (seed, fn) => {
    let a = (typeof seed === 'number' ? seed : parseInt(hash(String(seed)), 36)) >>> 0;
    const rnd = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const orig = Math.random; Math.random = rnd; try { return fn(); } finally { Math.random = orig; }
  };
  const ST = () => root.SCHSTOCK;
  const keysOf = (exam, subject, lessons) => {
    const groups = (G.GROUPS[String(exam)] || {})[subject];
    if (!groups) throw new Error('unknown exam / subject: ' + subject);
    const keys = groups.filter(([name]) => !lessons || !lessons.length || lessons.includes(name)).flatMap(([, ks]) => ks);
    if (!keys.length) throw new Error('no lesson matched');
    return keys;
  };
  // base: true → only the banks the pack was built with (added साठा left out)
  function build({ exam, subject, lessons, count = 20, level = 0, lang = 'mr', seed, base } = {}) {
    const keys = keysOf(exam, subject, lessons);
    const lv = Math.max(0, Math.min(3, level)), has = seed !== undefined && seed !== null;
    const gen = (n, L, ks = keys) => G.generate(String(exam), subject, ks, n, L, true, lang);
    // no lesson test asks one way only (owner: many forms in every lesson): at most CAP questions of one kind
    // when the lesson has 3+ kinds (questions on one figure stay together); a small lesson may not have `count`
    // different questions at one level → top up from the other kinds / levels (still no repeats)
    const CAP = keys.length >= 3 ? Math.max(6, Math.ceil(count * 0.4)) : count;
    const run = () => {
      const out = [], seen = new Set(), per = {}, grps = new Set(); let relax = false;
      const take = list => { for (const it of list) { if (out.length >= count) break; const q = it.src === 'fig' ? figItem(it) : schItem(it); const k2 = q.id.startsWith('f') ? q.id : q.question;   // figure questions share one sentence → their picture decides
          if (seen.has(q.id) || seen.has(k2)) continue;
          if (!relax && (per[q.key] || 0) >= CAP && !(q.grp && grps.has(q.grp))) continue;
          seen.add(q.id); seen.add(k2); out.push(q); per[q.key] = (per[q.key] || 0) + 1; if (q.grp) grps.add(q.grp); } };
      const open = () => keys.filter(k => (per[k] || 0) < CAP);
      take(has ? seeded(seed, () => gen(count, lv)) : gen(count, lv));
      for (let k = 0; out.length < count && k < 8; k++) {
        const L = [lv, lv, 3, 0, 1, 2, 3, 3][k], ks = k < 6 ? open() : keys;
        if (!ks.length) continue;
        take(has ? seeded(`${seed}|+${k}`, () => gen(count, L, ks)) : gen(count, L, ks));
      }
      // the lesson really has too few kinds: fill up (20 questions = 20 marks wins over the kinds rule)
      relax = true;
      for (let k = 0; out.length < count && k < 4; k++) take(has ? seeded(`${seed}|r${k}`, () => gen(count, [lv, 3, 0, 2][k])) : gen(count, [lv, 3, 0, 2][k]));
      return out;
    };
    return base && ST() ? ST().withBase(run) : run();
  }
  async function make(o = {}) { return build(o); }

  // lesson Test 1–4 (1 सोपी, 2 मध्यम, 3 कठीण, 4 मिक्स): the same 20 questions for every student of that medium
  const fixedSeed = (exam, subject, lesson, no) => `${exam}|${subject}|${lesson}|T${no}`;
  async function fixedTest({ exam, subject, lesson, no = 1, lang = 'mr' } = {}) {
    if (!(no >= 1 && no <= 4)) throw new Error('fixed tests are 1–4');
    return build({ exam, subject, lessons: [lesson], count: 20, level: no - 1, lang, seed: fixedSeed(exam, subject, lesson, no), base: true });
  }
  // fingerprint of a question list (pack build: Test 1–4 must not change from one pack to the next)
  const fingerprint = qs => hash(qs.map(q => [q.question, OPTL.map(k => q.options[k]).join('|'), q.answer].join('#')).join('~'));

  // practice paper / weekly test: several subjects and lessons in one paper, in this order
  // parts: [{ subject, lessons?, count }]; seed optional (the same seed → the same paper)
  async function paper({ exam, parts = [], level = 3, lang = 'mr', seed } = {}) {
    const out = [];
    parts.forEach((pt, i) => {
      const qs = build({ exam, subject: pt.subject, lessons: pt.lessons, count: pt.count || 10, level: pt.level ?? level, lang, seed: seed !== undefined && seed !== null ? `${seed}|${i}` : undefined });
      qs.forEach(q => { q.subject = pt.subject; out.push(q); });
    });
    return out;
  }

  // साठा (stock) that reached the phone through the app's sync: { '4': {batches, items}, '7': {...} }
  function applyStock(stock) { if (!ST() || !stock) return false; for (const ex of Object.keys(stock)) ST().useStock(ex, stock[ex]); return true; }

  function schItem(it) {
    const q = it.q, dev = q.lang === 'mrd', D = dev && G.devAny ? G.devAny : x => x;
    const all = q.ofig && OPTL.every(k => q.ofig[k]);
    return {
      id: 'e' + hash(it.key + '|' + q.q + '|' + OPTL.map(k => q.options[k]).join('|')),
      type: 'mcq', key: it.key, lesson: it.lesson, level: it.L, lang: q.lang || 'mr', grp: it.grp || null, part: it.part || null,
      question: q.q, image: svgUrl(q.fig),
      options: all ? { A: '', B: '', C: '', D: '' } : { ...q.options },
      option_images: all ? Object.fromEntries(OPTL.map(k => [k, svgUrl(q.ofig[k])])) : { A: null, B: null, C: null, D: null },
      answer: q.answer,
      explanation: D(G.explText(q)), sol_image: svgUrl(q.sfig),
      steps: (q.steps || []).map(String), trick: trickOf(q.steps),
    };
  }

  function figItem(it) {
    const q = it.q, dev = q.lang === 'mrd', D = dev && G.devAny ? G.devAny : x => x, textOpts = q.lay === 'text';
    const L = S.withLang ? fn => S.withLang(q.lang === 'en' ? 'en' : 'mr', fn) : fn => fn();
    // figures as SVG (made on the phone, no PNG, no upload)
    const toImg = h => { const r = h && F.htmlToSvg ? F.htmlToSvg(h) : null; return r ? svgUrl(r.svg) : null; };
    const img = q.q ? toImg(q.q) : null;
    const oimg = textOpts ? [null, null, null, null] : q.opts.map(toImg);
    const expl = L(() => F.explText(q));
    return {
      id: 'f' + hash(it.key + '|' + JSON.stringify(q.raw || q.opts || '').slice(0, 400) + '|' + (q.q || '').length),
      type: 'mcq', key: it.key, lesson: it.lesson, level: it.L, lang: q.lang || 'mr', grp: null, part: null,
      question: D(L(() => F.questionText(q))), image: img,
      options: textOpts ? Object.fromEntries(OPTL.map((k, i) => [k, D(String(q.raw[i]))])) : { A: '', B: '', C: '', D: '' },
      option_images: textOpts ? { A: null, B: null, C: null, D: null } : Object.fromEntries(OPTL.map((k, i) => [k, oimg[i]])),
      answer: OPTL[q.ans],
      explanation: D(expl), sol_image: null,
      steps: [], trick: (String(expl).split('\n').find(x => /युक्ती|Trick/.test(x)) || ''),
    };
  }

  // one more question of the same kind (Digital Teacher: "असाच नवा प्रश्न"), never the same text as `notId`
  async function similar({ exam, subject, key, level = 1, lang = 'mr', notId } = {}) {
    for (let i = 0; i < 8; i++) {
      // ask for 3: a figure type makes its 2–3 questions together (a request for 1 would never fit)
      const items = G.generate(String(exam), subject, [key], 3, Math.max(0, Math.min(2, level)), false, lang);
      for (const it of items) { const q = it.src === 'fig' ? figItem(it) : schItem(it); if (q.id !== notId) return q; }
    }
    return null;
  }

  // test title shown to the student and kept in Tests: "चलन टेस्ट 1 सोपी" / "Money Test 1 Easy"; no = 0 → a new (random) test
  function testName(lesson, no, level, lang) {
    const en = lang === 'en', L = (en ? LEVELS_EN : LEVELS)[level] || '';
    return en ? `${nameEn(lesson)} ${no ? `Test ${no}` : 'New test'} ${L}` : `${lesson} ${no ? `टेस्ट ${no}` : 'नवी टेस्ट'} ${L}`;
  }

  root.ENGINE = { apiVersion: API_VERSION, version: root.ENGINE_PACK_VERSION || 'dev', levels: { mr: LEVELS, en: LEVELS_EN }, catalog, make, fixedTest, paper, similar, applyStock, fingerprint, nameEn, testName };
})(typeof window !== 'undefined' ? window : globalThis);
