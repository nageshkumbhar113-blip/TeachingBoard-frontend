/* ════════════════════════════════════════
   notesTeach.js — शिकवणारा teacher (owner 2026-12-07). Ships in the engine pack (fixes without a new AAB).
   The teacher reads the notes page itself: the line being read turns yellow, the word being said is underlined,
   the page scrolls along. At the end of each step: "आता तुम्ही करा" (one engine question) → right: शाब्बास →
   wrong: the reason (the question's own solution) + one easier question of the same kind.
   The voice, best first:
     1. the sound pack (SOUND_DATA: one file per sentence, made once on the PC, word times inside) — kept on the phone
     2. the phone's own voice (Capacitor TextToSpeech; Marathi, else Hindi) — numbers and signs said in Marathi words
     3. the browser's voice (Admin / website) · 4. no voice: the yellow line moves at reading speed
   API: ENGINE.teach.start(container, {lang, exam, subject, keys, bar, onStep, T}) → {stop, destroy}
        ENGINE.teach.lines(container, lang) → every sentence the teacher says on this page (the PC sound tool uses it)
        ENGINE.teach.key(lang, text) → the sentence's id in the sound pack
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const E = root.ENGINE; if (!E || typeof document === 'undefined') return;

  // ---------- what the teacher says for a written word ----------
  const MR = 'शून्य एक दोन तीन चार पाच सहा सात आठ नऊ दहा अकरा बारा तेरा चौदा पंधरा सोळा सतरा अठरा एकोणीस वीस एकवीस बावीस तेवीस चोवीस पंचवीस सव्वीस सत्तावीस अठ्ठावीस एकोणतीस तीस एकतीस बत्तीस तेहेतीस चौतीस पस्तीस छत्तीस सदतीस अडतीस एकोणचाळीस चाळीस एक्केचाळीस बेचाळीस त्रेचाळीस चव्वेचाळीस पंचेचाळीस सेहेचाळीस सत्तेचाळीस अठ्ठेचाळीस एकोणपन्नास पन्नास एक्कावन्न बावन्न त्रेपन्न चोपन्न पंचावन्न छप्पन्न सत्तावन्न अठ्ठावन्न एकोणसाठ साठ एकसष्ट बासष्ट त्रेसष्ट चौसष्ट पासष्ट सहासष्ट सदुसष्ट अडुसष्ट एकोणसत्तर सत्तर एकाहत्तर बाहत्तर त्र्याहत्तर चौऱ्याहत्तर पंचाहत्तर शहात्तर सत्याहत्तर अठ्ठ्याहत्तर एकोणऐंशी ऐंशी एक्याऐंशी ब्याऐंशी त्र्याऐंशी चौऱ्याऐंशी पंच्याऐंशी शहाऐंशी सत्त्याऐंशी अठ्ठ्याऐंशी एकोणनव्वद नव्वद एक्याण्णव ब्याण्णव त्र्याण्णव चौऱ्याण्णव पंचाण्णव शहाण्णव सत्त्याण्णव अठ्ठ्याण्णव नव्व्याण्णव'.split(' ');
  function mrInt(n) {
    if (n < 100) return MR[n];
    if (n === 100) return 'शंभर';
    if (n < 1000) { const h = Math.floor(n / 100), r = n % 100; return (h === 1 ? 'एकशे' : MR[h] + 'शे') + (r ? ' ' + MR[r] : ''); }
    if (n < 100000) { const t = Math.floor(n / 1000), r = n % 1000; return mrInt(t) + ' हजार' + (r ? ' ' + mrInt(r) : ''); }
    if (n < 10000000) { const l = Math.floor(n / 100000), r = n % 100000; return mrInt(l) + ' लाख' + (r ? ' ' + mrInt(r) : ''); }
    if (n < 1e12) { const c = Math.floor(n / 10000000), r = n % 10000000; return mrInt(c) + ' कोटी' + (r ? ' ' + mrInt(r) : ''); }   // 2026-12-24: crores were read digit by digit
    return String(n).split('').map(d => MR[+d]).join(' ');
  }
  const mrNum = s => { s = String(s).replace(/,/g, ''); const [a, b] = s.split('.'); return mrInt(+a) + (b ? ' पूर्णांक ' + b.split('').map(d => MR[+d]).join(' ') : ''); };
  const FRAC = { mr: { '½': 'अर्धा', '¼': 'एक चतुर्थांश', '¾': 'तीन चतुर्थांश', '⅓': 'एक तृतीयांश', '⅔': 'दोन तृतीयांश', '⅕': 'एक पंचमांश', '⅛': 'एक अष्टमांश' },
    en: { '½': 'one half', '¼': 'one quarter', '¾': 'three quarters', '⅓': 'one third', '⅔': 'two thirds', '⅕': 'one fifth', '⅛': 'one eighth' } };
  const SYM = { mr: { '%': ' टक्के', '÷': ' भागिले ', '×': ' गुणिले ', '−': ' वजा ', '+': ' अधिक ', '=': ' म्हणजे ', '₹': ' रुपये ', '°': ' अंश ', '√': ' वर्गमूळ ', 'π': ' पाय ' },
    en: { '%': ' percent', '÷': ' divided by ', '×': ' times ', '−': ' minus ', '+': ' plus ', '=': ' is ', '₹': ' rupees ', '°': ' degrees ', '√': ' root ', 'π': ' pi ' } };
  // ── units (owner 2026-12-24 "teacher is always perfect"): "20 m/s" → "20 metres per second" / "वीस मीटर प्रति सेकंद",
  // "5 से.मी." → "पाच सेंटीमीटर". A unit is read as a unit only right after a number: in the same word ("5cm", "20m/s"),
  // in a whole line ("… 5 cm …"), or when the word before is a number (the notes are read word by word).
  // key → [English plural, English singular, Marathi, kind] (kind: t = time, l = length — for "per second squared" / "per square metre")
  const UNIT = {
    m: ['metres', 'metre', 'मीटर', 'l'], cm: ['centimetres', 'centimetre', 'सेंटीमीटर', 'l'], mm: ['millimetres', 'millimetre', 'मिलिमीटर', 'l'], km: ['kilometres', 'kilometre', 'किलोमीटर', 'l'],
    nm: ['nanometres', 'nanometre', 'नॅनोमीटर', 'l'], 'μm': ['micrometres', 'micrometre', 'मायक्रोमीटर', 'l'], 'µm': ['micrometres', 'micrometre', 'मायक्रोमीटर', 'l'], 'Å': ['angstrom', 'angstrom', 'अँगस्ट्रॉम', 'l'],
    s: ['seconds', 'second', 'सेकंद', 't'], sec: ['seconds', 'second', 'सेकंद', 't'], min: ['minutes', 'minute', 'मिनिट', 't'], h: ['hours', 'hour', 'तास', 't'], hr: ['hours', 'hour', 'तास', 't'],
    g: ['grams', 'gram', 'ग्रॅम'], kg: ['kilograms', 'kilogram', 'किलोग्रॅम'], mg: ['milligrams', 'milligram', 'मिलिग्रॅम'], L: ['litres', 'litre', 'लीटर'], l: ['litres', 'litre', 'लीटर'],
    ml: ['millilitres', 'millilitre', 'मिलिलीटर'], mL: ['millilitres', 'millilitre', 'मिलिलीटर'], mol: ['moles', 'mole', 'मोल'], N: ['newtons', 'newton', 'न्यूटन'], J: ['joules', 'joule', 'ज्यूल'],
    kJ: ['kilojoules', 'kilojoule', 'किलोज्यूल'], K: ['kelvin', 'kelvin', 'केल्व्हिन'], Hz: ['hertz', 'hertz', 'हर्ट्झ'], V: ['volts', 'volt', 'व्होल्ट'], W: ['watts', 'watt', 'वॅट'], Pa: ['pascals', 'pascal', 'पास्कल'],
    rad: ['radians', 'radian', 'रेडियन'], rev: ['revolutions', 'revolution', 'फेरे'], atm: ['atmospheres', 'atmosphere', 'ॲटमॉस्फिअर'], eV: ['electron volts', 'electron volt', 'इलेक्ट्रॉन व्होल्ट'], 'Ω': ['ohms', 'ohm', 'ओम'],
    // Marathi abbreviations in the Marathi notes
    'चौ.से.मी.': ['square centimetres', 'square centimetre', 'चौरस सेंटीमीटर'], 'चौ.मी.': ['square metres', 'square metre', 'चौरस मीटर'], 'घ.से.मी.': ['cubic centimetres', 'cubic centimetre', 'घन सेंटीमीटर'], 'घ.मी.': ['cubic metres', 'cubic metre', 'घन मीटर'],
    'से.मी.': ['centimetres', 'centimetre', 'सेंटीमीटर', 'l'], 'सें.मी.': ['centimetres', 'centimetre', 'सेंटीमीटर', 'l'], 'सेमी': ['centimetres', 'centimetre', 'सेंटीमीटर', 'l'], 'कि.मी.': ['kilometres', 'kilometre', 'किलोमीटर', 'l'], 'किमी': ['kilometres', 'kilometre', 'किलोमीटर', 'l'],
    'मि.मी.': ['millimetres', 'millimetre', 'मिलिमीटर', 'l'], 'मिमी': ['millimetres', 'millimetre', 'मिलिमीटर', 'l'], 'मी.': ['metres', 'metre', 'मीटर', 'l'], 'मी': ['metres', 'metre', 'मीटर', 'l'],
    'कि.ग्रॅ.': ['kilograms', 'kilogram', 'किलोग्रॅम'], 'किग्रॅ': ['kilograms', 'kilogram', 'किलोग्रॅम'], 'ग्रॅ.': ['grams', 'gram', 'ग्रॅम'], 'मि.ली.': ['millilitres', 'millilitre', 'मिलिलीटर'], 'मिली': ['millilitres', 'millilitre', 'मिलिलीटर'],
    'ली.': ['litres', 'litre', 'लीटर'], 'लि.': ['litres', 'litre', 'लीटर'], 'से.': ['seconds', 'second', 'सेकंद', 't'], 'से': ['seconds', 'second', 'सेकंद', 't'], 'मि.': ['minutes', 'minute', 'मिनिटे', 't'], 'ता.': ['hours', 'hour', 'तास', 't'], 'रु.': ['rupees', 'rupee', 'रुपये'],
  };
  const reEsc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const U_ALT = Object.keys(UNIT).sort((a, b) => b.length - a.length).map(reEsc).join('|');
  const U_POW = '(²|³|\\^2|\\^3)?';
  const U_EXPR = `(${U_ALT})${U_POW}(?:\\s*\\/\\s*(${U_ALT})${U_POW})?`;
  const U_END = '(?=$|[\\s,;:!?)\\]]|\\.(?:\\s|$))';
  const U_IN = new RegExp(`([\\d⁰¹²³⁴⁵⁶⁷⁸⁹])(\\s*)${U_EXPR}${U_END}`, 'g'), U_START = new RegExp(`^${U_EXPR}${U_END}`);
  const MR_ANYW = { 'चौ.से.मी.': 'चौरस सेंटीमीटर', 'चौ.सेमी.': 'चौरस सेंटीमीटर', 'चौ.सेमी': 'चौरस सेंटीमीटर', 'चौ.मी.': 'चौरस मीटर', 'चौ.कि.मी.': 'चौरस किलोमीटर', 'चौ.किमी': 'चौरस किलोमीटर',
    'घ.से.मी.': 'घन सेंटीमीटर', 'घ.सेमी.': 'घन सेंटीमीटर', 'घ.सेमी': 'घन सेंटीमीटर', 'घ.मी.': 'घन मीटर', 'से.मी.': 'सेंटीमीटर', 'सें.मी.': 'सेंटीमीटर', 'कि.मी.': 'किलोमीटर', 'मि.मी.': 'मिलिमीटर',
    'कि.ग्रॅ.': 'किलोग्रॅम', 'मि.ली.': 'मिलिलीटर' };
  const MR_ANY = new RegExp(`(?<![\\u0900-\\u097F])(?:${Object.keys(MR_ANYW).sort((a, b) => b.length - a.length).map(k => k.split('.').map(reEsc).join('\\.\\s*')).join('|')})(?![\\u0900-\\u097F])`, 'g');
  // a real word on both sides of "/" means "or" (have/had, Max/min, DNA/RNA, मराठी/English); maths names and
  // symbols (sin, Ip, IC, 3x) mean "over"
  const MATHW = new Set(['sin', 'cos', 'tan', 'cot', 'sec', 'cosec', 'log', 'ln', 'exp', 'lim']);
  const isWord = s => s === 'a' || s === 'an' || (/^[a-z]{2,}$/.test(s) && /[aeiouy]/.test(s) && !MATHW.has(s)) || /^[A-Z][a-z]{2,}$/.test(s) || /^[A-Z]{3,}$/.test(s) || /^I{1,3}$/.test(s) || /^[ऀ-ॿ]{2,}$/.test(s);
  const PAIR1 = new Set(['m/s', 'N/m', 'J/s']);   // one-letter pairs that are surely units (L/g, h/g are formulas)
  const U_ALONE = new RegExp(`^(${U_ALT})${U_POW}\\/(${U_ALT})${U_POW}$`);   // a joined unit with no number: m/s, N/m², km/h
  function unitWords(a, pa, b, pb, lang, one) {
    const M = lang === 'mr', A = UNIT[a], B = b && UNIT[b], p2 = x => x === '²' || x === '^2', p3 = x => x === '³' || x === '^3';
    let s = M ? A[2] : (one && !B ? A[1] : A[0]);
    if (p2(pa)) s = (M ? 'चौरस ' : 'square ') + s; else if (p3(pa)) s = (M ? 'घन ' : 'cubic ') + s;
    if (B) {
      let d = M ? B[2] : B[1];
      if (pb && B[3] === 't') d += M ? ' वर्ग' : ' squared';
      else if (p2(pb)) d = (M ? 'चौरस ' : 'square ') + d; else if (p3(pb)) d = (M ? 'घन ' : 'cubic ') + d;
      s += (M ? ' प्रति ' : ' per ') + d;
    }
    return s;
  }
  function sayUnits(t, lang, prev) {
    // in the word / line: a number then its unit (a glued one-letter unit like "1990s" stays as it is)
    // a glued one-letter unit only in a sure pair ("20m/s"): "1990s", "2L/g", "16m²" (algebra), "4s²" (chemistry) stay as they are
    // a power before a unit only as a power of ten ("10⁻⁵ m"); "πr² h", "n² J" are formulas
    t = t.replace(U_IN, (m, d, sp, a, pa, b, pb, off, str) => ((!sp && a.length === 1 && !(b && PAIR1.has(a + '/' + b))) || (/[⁰-⁹¹²³]/.test(d) && !/10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]*$/.test(str.slice(0, off + 1))) ? m : `${d} ${unitWords(a, pa, b, pb, lang, false)}`));
    // the word before was a number: this word is its unit ("5 cm" read word by word); "5 sq cm" → "square centimetres"
    const pv = String(prev || '').replace(/[,;:)]+$/, '');
    if (/^sq\.?$/i.test(t) && /\d$/.test(pv)) return '';
    const sq = /^sq\.?$/i.test(pv);
    // a number before: plain digits, ½, or a power of ten ("10⁻⁵ m")
    if (lang === 'mr' && /^चौ\.$/.test(t.trim())) return 'चौरस';   // "चौ. सेमी" read word by word
    if (lang === 'mr' && /^घ\.$/.test(t.trim())) return 'घन';
    // a one-letter unit (m, s, h, L, J …) only after a real number or a power of ten: "½ m v²", "πr² h", "½ L I²" are formulas
    const numPrev = /^[\d.,]+$/.test(pv) || /\d\s*[×x]?\s*10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+$/.test(pv) || /^10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+$/.test(pv);
    if (/[\d½¼¾⁰¹²³⁴⁵⁶⁷⁸⁹]$/.test(pv) || sq || /^(चौ|घ)\.$/.test(pv)) t = t.replace(U_START, (m, a, pa, b, pb) => (a.length === 1 && !b && !pa && !sq && !numPrev ? m : (sq ? (lang === 'mr' ? 'चौरस ' : 'square ') : '') + unitWords(a, pa, b, pb, lang, pv === '1')));
    // Marathi dotted units are units anywhere ("एकक चौ.मी.", "चौ. सेमी") — the one-part ones (मी. से. ता. ली.) only after a number, they end sentences too
    if (lang === 'mr') t = t.replace(MR_ANY, m => MR_ANYW[m.replace(/\s+/g, '')] || m);
    // temperature and angles: °C / °F, 8°4′ (degrees, minutes)
    const M = lang === 'mr';
    t = t.replace(/°\s*C(?![A-Za-z])/g, M ? ' अंश सेल्सिअस ' : ' degrees Celsius ').replace(/°\s*F(?![A-Za-z])/g, M ? ' अंश फॅरनहाइट ' : ' degrees Fahrenheit ')
      .replace(/°\s*(\d+)\s*′/g, M ? ' अंश $1 मिनिटे ' : ' degrees $1 minutes ');
    return t;
  }
  function sayWord(w, lang, prev, next) {
    // a "/" touching a bracket divides: (y₂ − y₁)/(x₂ − x₁), (dy/dt)/(dx/dt) → over / छेद (kept as "∕" until the end, the brackets go first)
    let t = String(w).replace(/([σπ])\*/g, lang === 'mr' ? '$1 स्टार ' : '$1 star ').replace(/\)\s*\/|\/\s*\(/g, m => m.replace('/', ' ∕ ')).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}⭐✅✓✗⚡⚠]/gu, '').replace(/[()"“”‘’…\[\]{}|*]/g, ' ').replace(/(^|\s)'|'(\s|$)/g, '$1 $2');
    if (!t.trim()) return '';
    if (t.trim() === '/') {
      const p = String(prev || '').replace(/[,;:]+$/, ''), n = String(next || '').replace(/[,.;:!?]+$/, ''), wd = x => x !== 'a' && isWord(x);
      return wd(p) || wd(n) || (p === 'a' && /^an/.test(n)) ? (lang === 'mr' ? 'किंवा' : 'or') : lang === 'mr' ? 'छेद' : 'over';
    }   // "मराठी / English" or; "(a + b) / (c + d)", "3x / x" divide
    t = sayUnits(t, lang, prev);
    // maths "/": dy/dx, R/100, p/q, 2T/r → "by" / "over" (छेद); two real words (have/had, आणि/किंवा) stay "or" below
    t = t.replace(/\bd([a-z])\/d([a-z])\b/g, ' d $1 by d $2 ').replace(/\bd\/d([a-z])\b/g, ' d by d $1 ')
      .replace(/([A-Za-z0-9²³)ऀ-ॿ]+)\/([A-Za-z0-9²³(√πऀ-ॿ]+)/g, (m, x, y) => {
        const u = m.match(U_ALONE); if (u && (u[1].length > 1 || u[3].length > 1 || PAIR1.has(u[1] + '/' + u[3]))) return unitWords(u[1], u[2], u[3], u[4], lang, false);   // "the unit is m/s" (no number before)
        return (isWord(x) && isWord(y)) || (x === 'a' && y === 'an') || (/^\d+$/.test(x) && /^\d+$/.test(y)) ? m : `${x} ${lang === 'mr' ? 'छेद' : 'over'} ${y}`;
      })
      // a "/" left beside a space or a bracket: "(S + D)/2", "v²/ rg", "1/√a" → over / छेद (a "/" between two spaces stays "or" below)
      .replace(/(?<=\S)\/(?=\s)|(?<=\s)\/(?=\S)/g, lang === 'mr' ? ' छेद ' : ' over ');
    // maths (MHT-CET, 2026-12-23): ∫ with its limits, ⁿCᵣ / ⁿPᵣ, primes after a letter (f′, y″) — before the generic powers
    const SUBC = '₀₁₂₃₄₅₆₇₈₉', SUPC = '⁰¹²³⁴⁵⁶⁷⁸⁹', LETC = { 'ₐ': 'a', 'ₑ': 'e', 'ₒ': 'o', 'ₓ': 'x', '₋': ' minus ', '₊': ' plus ', 'ᵃ': 'a', 'ᵇ': 'b', 'ᶜ': 'c', 'ᵉ': 'e', 'ˣ': 'x', 'ⁿ': 'n', 'ᵗ': 't', '⁻': ' minus ', 'ᵣ': 'r' };
    const limW = s => [...s].map(c => (SUBC.includes(c) ? SUBC.indexOf(c) : SUPC.includes(c) ? SUPC.indexOf(c) : LETC[c] || c)).join('');
    t = t.replace(/∫([₀₁₂₃₄₅₆₇₈₉₋ₐₑₒₓ]+)([⁰¹²³⁴⁵⁶⁷⁸⁹⁻ᵃᵇᶜᵉˣⁿᵗ]+)/g, (m, a, b) => (lang === 'mr' ? ` ${limW(a)} ते ${limW(b)} इंटिग्रल ` : ` integral from ${limW(a)} to ${limW(b)} of `))
      .replace(/∫([₀₁₂₃₄₅₆₇₈₉₋ₐₑₒₓ]+)\^/g, (m, a) => (lang === 'mr' ? ` ${limW(a)} ते ` : ` integral from ${limW(a)} to `))
      .replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ⁺⁻]+)([CP])([ᵣₙ₋₊₀₁₂₃₄₅₆₇₈₉]+)/g, (m, a, c, b) => ` ${limW(a.replace(/⁺/g, ' plus '))} ${c} ${limW(b.replace(/ₙ/g, 'n').replace(/₊/g, ' plus '))} `)
      .replace(/(?<=(?:^|[\s(])[a-z0-9]{1,2}|\))!/g, lang === 'mr' ? ' फॅक्टोरियल ' : ' factorial ').replace(/(?<=[a-z0-9])\s+!(?=[\s,.]|$)/g, lang === 'mr' ? ' फॅक्टोरियल ' : ' factorial ').replace(/∘/g, M0 => (lang === 'mr' ? ' चे ' : ' of ')).replace(/̄/g, ' bar ').replace(/ⱼ/g, ' j ').replace(/₋/g, ' minus ').replace(/ᵢ(?=\s|$)/g, ' i ')
      .replace(/(?<=[A-Za-z)]\s?)‴/g, ' triple dash ').replace(/(?<=[A-Za-z)]\s?)″/g, ' double dash ').replace(/(?<=[A-Za-z)]\s?)′/g, ' dash ');
    t = t.replace(/(\d+)\s*\/\s*(\d+)/g, (m, a, b) => (SCORE ? (lang === 'mr' ? ` ${mrNum(b)} पैकी ${mrNum(a)} ` : ` ${a} out of ${b} `) : lang === 'mr' ? ` ${mrNum(a)} छेद ${mrNum(b)} ` : ` ${a} over ${b} `));
    t = t.replace(/(\d)([½¼¾⅓⅔⅕⅛])/g, (m, d, f) => d + (lang === 'mr' ? ' पूर्णांक ' : ' and ') + f).replace(/[½¼¾⅓⅔⅕⅛]/g, f => ' ' + FRAC[lang][f] + ' ');
    // what Google's Marathi voice stumbles on (study of all 2,264 note lines, 2026-12-07): ranges, "/", powers,
    // comparison signs, blanks, subscripts, a digit glued to a letter ("5E")
    const M = lang === 'mr', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
    t = t.replace(/(?<![⁰¹²³⁴⁵⁶⁷⁸⁹ᵐⁿᵀˣᵃᵇᶜᵈᵉᶠᵍʰʲᵏˡᵒᵖʳˢᵗᵘᵛʷʸᶻ])⁻([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m, d) => (M ? ' घात वजा ' : ' to the power minus ') + [...d].map(c => SUP.indexOf(c)).join('') + ' ').replace(/⟲/g, ' ');
    // powers in algebra: aᵐ⁺ⁿ, 5⁴, (1 + R/100)ᵀ → "घात …" / "to the power …" (² and ³ alone stay "वर्ग" / "घन" below)
    t = t.replace(/I([ᴬᴮᵒ])/g, (m, c) => ' I ' + ({ 'ᴬ': 'A', 'ᴮ': 'B', 'ᵒ': 'O' }[c]) + ' ');   // blood-group alleles Iᴬ Iᴮ Iᵒ
    {   // gene symbols with superscript letters: Xᴴ Xʰ Xᶜ Hbᴬ Hbˢ vg⁺ vgⁿⁱ → read the letters
      const GL = { 'ᴬ': 'A', 'ᴮ': 'B', 'ᴴ': 'H', 'ᶜ': 'c', 'ʰ': 'h', 'ˢ': 's', 'ⁿ': 'n', 'ⁱ': 'i', 'ᵒ': 'o', 'ᵗ': 't', '⁺': ' plus' };
      t = t.replace(/(X|Hb|vg)([ᴬᴮᴴᶜʰˢⁿⁱᵒᵗ⁺]+)/g, (m, b, s) => ' ' + b + ' ' + [...s].map(c => GL[c]).join('') + ' ');
    }
    const SUPL = { 'ᵐ': 'm', 'ⁿ': 'n', 'ᵀ': 'T', 'ˣ': 'x', '⁺': M ? ' अधिक ' : ' plus ', '⁻': M ? ' वजा ' : ' minus ', 'ᵃ': 'a', 'ᵇ': 'b', 'ᶜ': 'c', 'ᵈ': 'd', 'ᵉ': 'e', 'ᶠ': 'f', 'ᵍ': 'g', 'ʰ': 'h', 'ʲ': 'j', 'ᵏ': 'k', 'ˡ': 'l', 'ᵒ': 'o', 'ᵖ': 'p', 'ʳ': 'r', 'ˢ': 's', 'ᵗ': 't', 'ᵘ': 'u', 'ᵛ': 'v', 'ʷ': 'w', 'ʸ': 'y', 'ᶻ': 'z' };
    t = t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ᵐⁿᵀˣ⁺⁻ᵃᵇᶜᵈᵉᶠᵍʰʲᵏˡᵒᵖʳˢᵗᵘᵛʷʸᶻ]+/g, s => (s === '²' || s === '³' ? s : (M ? ' घात ' : ' to the power ') + [...s].map(c => (SUP.includes(c) ? SUP.indexOf(c) : SUPL[c])).join('') + ' '));
    t = t.replace(/(\d)\s*–\s*(\d)/g, M ? '$1 ते $2' : '$1 to $2').replace(/[₀-₉]/g, d => ' ' + '₀₁₂₃₄₅₆₇₈₉'.indexOf(d) + ' ').replace(/(\d)([A-Za-z])/g, '$1 $2');
    t = t.replace(/²/g, M ? ' चा वर्ग' : ' squared').replace(/³/g, M ? ' चा घन' : ' cubed').replace(/≠/g, M ? ' बरोबर नाही ' : ' is not ').replace(/±/g, M ? ' अधिक वजा ' : ' plus minus ')
      .replace(/</g, M ? ' पेक्षा लहान ' : ' less than ').replace(/>/g, M ? ' पेक्षा मोठा ' : ' greater than ').replace(/□|_{2,}/g, M ? ' रिकामी जागा ' : ' blank ').replace(/∠/g, M ? ' कोन ' : ' angle ').replace(/⊥/g, M ? ' लंब ' : ' perpendicular to ').replace(/∥/g, M ? ' समांतर ' : ' parallel to ').replace(/△/g, M ? ' त्रिकोण ' : ' triangle ').replace(/★/g, M ? ' चांदणी ' : ' star ').replace(/✓/g, ' ').replace(/∑/g, M ? ' बेरीज ' : ' sum ')
      // 8वी NMMS maths / MAT signs (2026-12-22)
      .replace(/Σ/g, M ? ' बेरीज ' : ' sum ').replace(/∛/g, M ? ' घनमूळ ' : ' cube root of ').replace(/≅/g, M ? ' एकरूप ' : ' congruent to ').replace(/∝/g, M ? ' च्या प्रमाणात ' : ' varies as ').replace(/≈/g, M ? ' सुमारे ' : ' about ').replace(/Δ(?=\s?[A-Z]{3}\b)/g, M ? ' त्रिकोण ' : ' triangle ').replace(/Δ/g, M ? ' डेल्टा ' : ' delta ').replace(/[ᵢⁱ]/g, '').replace(/′/g, M ? ' मिनिटे ' : ' minutes ').replace(/″/g, M ? ' सेकंद ' : ' seconds ')
      .replace(/α/g, M ? ' अल्फा ' : ' alpha ').replace(/β/g, M ? ' बीटा ' : ' beta ').replace(/γ/g, M ? ' गॅमा ' : ' gamma ').replace(/δ/g, M ? ' डेल्टा ' : ' delta ').replace(/λ/g, M ? ' लॅम्बडा ' : ' lambda ').replace(/σ/g, M ? ' सिग्मा ' : ' sigma ').replace(/[µμ](?=(m|F|A|C|g|V|T|J|W|s|Ω)\b)/g, M ? ' मायक्रो ' : ' micro ').replace(/[µμ]/g, M ? ' म्यू ' : ' mu ')
      // MHT-CET science signs (2026-12-23)
      .replace(/θ/g, M ? ' थीटा ' : ' theta ').replace(/ω/g, M ? ' ओमेगा ' : ' omega ').replace(/ρ/g, M ? ' ऱ्हो ' : ' rho ').replace(/[εϵ]/g, M ? ' एप्सिलॉन ' : ' epsilon ').replace(/η/g, M ? ' ईटा ' : ' eta ').replace(/ν/g, M ? ' न्यू ' : ' nu ').replace(/τ/g, M ? ' टाउ ' : ' tau ').replace(/[φϕ]/g, M ? ' फाय ' : ' phi ').replace(/ψ/g, M ? ' साई ' : ' psi ').replace(/χ/g, M ? ' काय ' : ' chi ').replace(/κ/g, M ? ' कापा ' : ' kappa ').replace(/Λ/g, M ? ' लॅम्बडा ' : ' lambda ').replace(/Φ/g, M ? ' फाय ' : ' phi ')
      .replace(/Ω/g, M ? ' ओम ' : ' ohm ').replace(/∫/g, M ? ' इंटिग्रल ' : ' integral of ').replace(/∞/g, M ? ' अनंत ' : ' infinity ').replace(/[⇒∴]/g, M ? ' म्हणून ' : ' so ').replace(/∵/g, M ? ' कारण ' : ' because ').replace(/∈/g, M ? ' चा घटक ' : ' belongs to ').replace(/∉/g, M ? ' चा घटक नाही ' : ' does not belong to ').replace(/∪/g, M ? ' युनियन ' : ' union ').replace(/∩/g, M ? ' इंटरसेक्शन ' : ' intersection ').replace(/⊂/g, M ? ' उपसंच ' : ' subset of ').replace(/∂/g, M ? ' डेल ' : ' partial ').replace(/∧/g, M ? ' आणि ' : ' and ').replace(/∨/g, M ? ' किंवा ' : ' or ').replace(/(?<=\b[pqr]\)?\s?)→(?=\s?[~(]?[pqr]\b)/g, M ? ' तर ' : ' implies ').replace(/~/g, M ? ' नाही ' : ' not ').replace(/∀/g, M ? ' प्रत्येक ' : ' for all ').replace(/∃/g, M ? ' असा आहे ' : ' there exists ').replace(/∓/g, M ? ' वजा अधिक ' : ' minus plus ').replace(/(?<=[A-Za-z0-9])_(?=[A-Za-z0-9])/g, ' ').replace(/ᵠ/g, M ? ' घात q ' : ' to the power q ').replace(/[↔⇔]/g, M ? ' जर आणि फक्त जर ' : ' if and only if ').replace(/≡/g, M ? ' समतुल्य ' : ' is equivalent to ').replace(/(?<=\b[pqr]\)?\s?)→(?=\s?[~(]?[pqr]\b)/g, M ? ' तर ' : ' implies ')
      .replace(/î/g, ' i cap ').replace(/ĵ/g, ' j cap ').replace(/̂/g, ' cap ').replace(/ₓ/g, ' x ').replace(/ₐ/g, ' a ').replace(/ₑ/g, ' e ').replace(/ₒ/g, ' o ').replace(/ₘ/g, ' m ').replace(/ₙ/g, ' n ').replace(/ₚ/g, ' p ').replace(/ₜ/g, ' t ').replace(/ₖ/g, ' k ').replace(/ₗ/g, ' l ').replace(/ₛ/g, ' s ').replace(/ₕ/g, ' h ').replace(/ᵣ/g, ' r ').replace(/ᵥ/g, ' v ').replace(/⁄/g, ' over ').replace(/ħ/g, ' h bar ').replace(/Å/g, ' angstrom ').replace(/[⇌⇄]/g, M ? ' समतोल ' : ' in equilibrium with ').replace(/[↑]/g, M ? ' वायू ' : ' gas ').replace(/[↓]/g, M ? ' अवक्षेप ' : ' precipitate ').replace(/≤/g, M ? ' पेक्षा कमी किंवा बरोबर ' : ' at most ').replace(/≥/g, M ? ' पेक्षा जास्त किंवा बरोबर ' : ' at least ').replace(/Ψ/g, M ? ' साई ' : ' psi ')
      .replace(/●/g, M ? ' काळे वर्तुळ ' : ' black circle ').replace(/○/g, M ? ' पांढरे वर्तुळ ' : ' white circle ').replace(/[◇◆]/g, M ? ' चौकोन ' : ' diamond ').replace(/■/g, M ? ' काळा चौरस ' : ' black square ').replace(/▲/g, M ? ' त्रिकोण ' : ' triangle ')
      // "x / y" between two real words is "or" (मराठी / English); beside a symbol it divides (k q₁ q₂ / r²)
      .replace(/(\S*)\s\/\s(\S*)/g, (m, x, y) => { return `${x} ${isWord(x) && isWord(y) ? (M ? 'किंवा' : 'or') : M ? 'छेद' : 'over'} ${y}`; })
      .replace(/(?<=[^\d\s])\/(?=[^\d\s])/g, M ? ' किंवा ' : ' or ').replace(/[–—⇄⟂^]/g, ', ');
    t = t.replace(/[%÷×−+=₹°√π]/g, c => SYM[lang][c]).replace(/[·;]/g, '. ').replace(/[→←↔:]/g, ', ').replace(/(\d)-(?=\d)/g, M ? '$1 ते ' : '$1 to ').replace(/-(?=\d)/g, lang === 'mr' ? ' वजा ' : ' minus ');
    if (lang === 'mr') t = t.replace(/\d+(?:,\d+)*(\.\d+)?/g, mrNum);   // "100," keeps its comma (the pause)
    // any "/" still left is maths ("λ/2", "v²/ rg"): over / छेद — never read as "slash"
    t = t.replace(/[\/∕]/g, lang === 'mr' ? ' छेद ' : ' over ');
    return t.replace(/\s+/g, ' ').trim();
  }
  // a line → its words (spans .w on the page) and the text said, with where each word starts in that text
  function wrap(el) {
    if (el.dataset.ntw) return;
    el.dataset.ntw = '1';
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
    while (tw.nextNode()) nodes.push(tw.currentNode);
    nodes.forEach((t, ni) => {
      if (!t.textContent.trim() || t.parentElement.closest('button,.nt-opts')) return;
      // "**सं**वेदन": a word split by bold is one word — its second piece is glued (data-g), not said apart
      const glue = ni > 0 && /\S$/.test(nodes[ni - 1].textContent) && /^\S/.test(t.textContent);
      const f = document.createDocumentFragment(); let firstPiece = true;
      t.textContent.split(/(\s+)/).forEach(s => { if (!s) return; if (/^\s+$/.test(s)) { f.appendChild(document.createTextNode(s)); firstPiece = false; } else { const sp = document.createElement('span'); sp.className = 'w'; sp.textContent = s; if (firstPiece && glue) sp.dataset.g = '1'; firstPiece = false; f.appendChild(sp); } });
      t.replaceWith(f);
    });
  }
  let SCORE = false;   // the line is about marks → "24/30" is "तीस पैकी चोवीस", not a fraction
  function plan(el, lang) {
    wrap(el);
    SCORE = /गुण|पैकी|\bmarks?\b|\bscore/i.test(el.textContent);
    const words = [...el.querySelectorAll('.w')];
    if (el.dataset.say) return { words, text: sayWord(el.dataset.say, lang).replace(/\s+/g, ' ').replace(/\s+([.,?!])/g, '$1'), starts: null };
    let text = '', starts = [], cell = null;
    const heads = el.tagName === 'TR' ? [...(el.closest('table')?.querySelectorAll('thead th') || [])].map(th => th.textContent.trim()) : [];
    const stop = () => { text = text.replace(/[\s,]+$/, ''); if (text && !/[.?!।:]$/.test(text)) text += '.'; };
    words.forEach((w, wi) => {
      const td = w.closest('td,th');
      if (el.tagName === 'TR' && td !== cell) {   // a new cell: close the last one, say the column's name before it
        if (cell) { stop(); const h = String(heads[[...el.children].indexOf(td)] || '').split('/')[0].replace(/\s*·\s*/g, lang === 'mr' ? ' व ' : ' and ').trim(); if (h) text += (text ? ' ' : '') + sayWord(h, lang) + ':'; }
        cell = td;
      }
      const s = w.closest('.nv-yr') ? '' : sayWord(w.textContent, lang, wi ? words[wi - 1].textContent : '', words[wi + 1] ? words[wi + 1].textContent : ''), glue = /^[,.]/.test(s) || !text || (w.dataset.g && !/[.,:]$/.test(text)) ? '' : ' '; starts.push(s ? text.length + glue.length : -1); if (s) text += glue + s;
    });
    stop();
    return { words, text, starts };
  }
  // a Marathi line with English in it ("Passive voice म्हणजे …") → pieces; English pieces (3+ letters) go to the English voice
  function parts(text, lang) {
    if (lang !== 'mr' || !/[A-Za-z]{3}/.test(text)) return [{ t: text, en: false, off: 0 }];
    const out = [], rx = /[A-Za-z][A-Za-z0-9'’]*(?:[ ,?!-]+[A-Za-z0-9][A-Za-z0-9'’]*)*\.?/g; let last = 0, m;
    while ((m = rx.exec(text))) {
      if (m[0].replace(/[^A-Za-z]/g, '').length < 3) continue;
      if (m.index > last && text.slice(last, m.index).trim()) out.push({ t: text.slice(last, m.index), en: false, off: last });
      out.push({ t: m[0], en: true, off: m.index }); last = m.index + m[0].length;
    }
    if (text.slice(last).trim()) out.push({ t: text.slice(last), en: false, off: last });
    return out.length ? out : [{ t: text, en: false, off: 0 }];
  }
  const key = (lang, text) => { let h = 0x811c9dc5; const s = lang + '|' + text; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0') + s.length.toString(36); };

  // ---------- the sound pack (files made once on the PC; the phone keeps what it has used) ----------
  const SITE = (root.ENGINE_SITE || 'https://nkseduorbit.in').replace(/\/$/, '');
  const SD = () => root.SOUND_DATA || null;
  const CACHE = 'nks-sound-v1';
  function soundOf(lang, text) { const d = SD(); const r = d && d.lines && d.lines[key(lang, text)]; return r ? { file: r[0], times: r[1] || [] } : null; }
  async function fileUrl(file) {
    const url = `${SITE}/engine/sound/${file}`;
    try { const c = await caches.open(CACHE); let res = await c.match(url); if (!res) { res = await fetch(url); if (!res.ok) return null; await c.put(url, res.clone()); } return URL.createObjectURL(await res.blob()); }
    catch { return navigator.onLine === false ? null : url; }
  }
  // keep the last 12 lessons' sounds on the phone ("recipe"); older ones are removed
  async function remember(lessonId, files) {
    try {
      const c = await caches.open(CACHE), idxUrl = `${SITE}/engine/sound/_index`;
      const idx = (await (await c.match(idxUrl))?.json().catch(() => null)) || {};
      idx[lessonId] = { at: Date.now(), files }; const keep = Object.entries(idx).sort((a, b) => b[1].at - a[1].at).slice(0, 12);
      const kept = new Set(keep.flatMap(([, v]) => v.files)), now = Object.fromEntries(keep);
      for (const [id, v] of Object.entries(idx)) if (!now[id]) for (const f of v.files) if (!kept.has(f)) await c.delete(`${SITE}/engine/sound/${f}`);
      await c.put(idxUrl, new Response(JSON.stringify(now)));
    } catch { /* no storage: files just stream */ }
  }

  // ---------- the phone's voice ----------
  const NT = () => (root.Capacitor?.isNativePlatform?.() ? root.Capacitor?.Plugins?.TextToSpeech : null);
  const langPick = {};
  async function nativeLang(lang) {
    if (langPick[lang]) return langPick[lang];
    for (const l of lang === 'en' ? ['en-IN', 'en-US'] : ['mr-IN', 'hi-IN']) { try { if ((await NT().isLanguageSupported({ lang: l }))?.supported) return (langPick[lang] = l); } catch { /* next */ } }
    return (langPick[lang] = lang === 'en' ? 'en-US' : 'hi-IN');
  }
  // Marathi not downloaded but the phone is online → Google's internet Marathi voice (no download needed).
  // Returns { lang, voice } for TextToSpeech.speak; voice = index in getSupportedVoices() (that list's own order).
  let netPick = null;
  async function voiceFor(lang) {
    const base = await nativeLang(lang);
    if (lang === 'en' || /^mr/.test(base)) return { lang: base };
    if (navigator.onLine === false) return { lang: base };
    if (netPick === null) {
      netPick = -1;
      try {
        const vs = (await NT().getSupportedVoices())?.voices || [];
        const i = vs.findIndex(v => /^mr/i.test(v.lang || '') && v.localService === false);
        if (i >= 0) netPick = i;
      } catch { /* old phone */ }
    }
    return netPick >= 0 ? { lang: 'mr-IN', voice: netPick } : { lang: base };
  }
  let rangeCb = null, rangeHooked = false;
  function hookRange() { if (rangeHooked || !NT()?.addListener) return; rangeHooked = true; try { NT().addListener('onRangeStart', i => rangeCb && rangeCb(i.start)); } catch { /* old plugin */ } }
  // the phone has no Marathi (English) voice downloaded → a small card with one button to the phone's "Install voice data"
  // (shown when teaching starts; "नंतर" hides it for 3 days; after the download the teacher uses the new voice at once)
  // 🔊 the voice set-up, done by the family from the app (owner 2026-12-07: no phone calls for this).
  // With the app's VoiceCheck (11.0.0+): three checks, one button each — Google voice app · chosen engine · voice
  // downloaded; each turns ✅ when the family comes back. Older apps: only "is the language there?".
  const G = 'com.google.android.tts';
  const VC = () => root.Capacitor?.Plugins?.VoiceCheck || null;
  async function voiceState(lang) {
    const tag = lang === 'en' ? 'en-IN' : 'mr-IN';
    // online with Google's internet Marathi voice → no card now (it asks for the download only when that is not there)
    const net = async () => lang !== 'en' && navigator.onLine !== false && (await voiceFor(lang)).voice >= 0;
    if (VC()) { try { const st = await VC().status({ lang: tag }); const eng = !!st.google && !!st.engine && st.engine !== G; return { store: !st.google, engine: eng, data: !st.installed && (eng || !(await net())) }; } catch { /* below */ } }
    const tts = NT(); if (!tts) return { store: false, engine: false, data: false };
    for (const l of lang === 'en' ? ['en-IN'] : ['mr-IN']) { try { if ((await tts.isLanguageSupported({ lang: l }))?.supported) return { store: false, engine: false, data: false }; } catch { /* next */ } }
    return { store: false, engine: false, data: true };
  }
  let vReady = true;
  // returns 'ready' (voice is fine) · 'skip' (not fine, but the family said "नंतर" lately) · 'card' (card shown; onDone('ready'|'later') follows)
  async function voiceCard(box, lang, T, force, onDone) {
    if (!NT()) return 'ready';
    let st = await voiceState(lang); vReady = !(st.store || st.engine || st.data);
    if (vReady) return 'ready';
    if (!force) { let later = 0; try { later = +localStorage.getItem('nt_voice_later') || 0; } catch { /* none */ } if (Date.now() - later < 3 * 864e5) return 'skip'; }
    box.querySelector('.nt-vcard')?.remove();
    const c = document.createElement('div'); c.className = 'nt-vcard';
    const step = (n, ok, title, how, btn, cls) => '<div class="nt-vs' + (ok ? ' ok' : '') + '"><b>' + (ok ? '✅' : n) + ' ' + title + '</b>' + (ok ? '' : '<p>' + how + '</p><button type="button" class="' + cls + '">' + btn + '</button>') + '</div>';
    const paint = () => {
      c.innerHTML = '<b>' + T('🔊 शिक्षकाचा मराठी आवाज सुरू करूया (एकदाच, 2 मिनिटे)', '🔊 Set up the teacher\'s English (India) voice (once, 2 minutes)') + '</b>' +
        step('①', !st.store, T('Google चा आवाज app', 'Google voice app'), T('Play Store उघडेल — "Install" किंवा "Update" दाबा, मग इथे परत या.', 'Play Store opens — tap "Install" or "Update", then come back.'), T('📲 Play Store उघडा', '📲 Open Play Store'), 'nt-vstore') +
        step('②', !st.engine, T('फोनचा आवाज: Google निवडा', 'Choose Google as the phone\'s voice'), T('उघडलेल्या पानावर "Preferred engine" दाबा → "Speech Recognition and Synthesis from Google" निवडा, मग परत या.', 'On the page that opens tap "Preferred engine" → choose "Speech Recognition and Synthesis from Google", then come back.'), T('⚙️ आवाजाची settings उघडा', '⚙️ Open voice settings'), 'nt-veng') +
        step('③', !st.data, T('मराठी आवाज download करा (सुमारे 21 MB)', 'Download the English (India) voice'), T('उघडलेल्या यादीत "Marathi (India)" समोरचे ⬇️ दाबा. download झाल्यावर परत या — मग internet शिवायही मराठीत शिकवेन.', 'In the list tap ⬇️ next to "English (India)". Come back when it is done.'), T('⬇️ मराठी आवाज download करा', '⬇️ Download the voice'), 'nt-vget') +
        '<div class="nt-vrow"><button type="button" class="nt-vtry">' + T('🔊 ऐकून पाहा', '🔊 Try the voice') + '</button><button type="button" class="nt-vlater">' + T('नंतर', 'Later') + '</button></div>';
    };
    paint();
    const recheck = async () => { delete langPick[lang]; netPick = null; st = await voiceState(lang); vReady = !(st.store || st.engine || st.data); paint(); if (vReady) { document.removeEventListener('visibilitychange', back); c.innerHTML = '<b>' + T('✅ तयार! आता मराठी आवाजात पहिल्यापासून शिकवतो.', '✅ Ready! Now I teach in English from the start.') + '</b>'; setTimeout(() => { c.remove(); onDone && onDone('ready'); }, 1800); } };
    const back = () => { if (document.visibilityState === 'visible') setTimeout(recheck, 600); };
    document.addEventListener('visibilitychange', back);
    c.onclick = async e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('nt-vlater')) { try { localStorage.setItem('nt_voice_later', String(Date.now())); } catch { /* none */ } document.removeEventListener('visibilitychange', back); c.remove(); onDone && onDone('later'); return; }
      if (b.classList.contains('nt-vtry')) { try { NT().speak({ text: T('नमस्कार! मी तुमचा शिक्षक. चला, शेकडेवारी शिकूया.', 'Hello! I am your teacher. Let us learn.'), lang: await nativeLang(lang), rate: 0.85 }); } catch { /* no voice */ } return; }
      try {
        if (b.classList.contains('nt-vstore')) return VC() ? VC().openStore() : null;
        if (b.classList.contains('nt-veng')) return VC() ? VC().openSettings() : null;
        if (b.classList.contains('nt-vget')) return VC() ? VC().openInstall() : NT().openInstall();
      } catch { /* the phone could not open it */ }
    };
    box.insertBefore(c, box.firstChild);
    try { c.scrollIntoView({ block: 'start' }); } catch { /* old */ }
    return 'card';
  }
  const webVoice = lang => { try { const v = speechSynthesis.getVoices() || []; for (const rx of lang === 'en' ? [/^en-IN/i, /^en/i] : [/^mr/i, /^hi/i]) { const x = v.find(y => rx.test(y.lang)); if (x) return x; } } catch { /* none */ } return null; };

  // ---------- the teacher ----------
  function start(box, o) {
    if (box?.dataset) { box.dataset.ntExam = o.exam || ''; box.dataset.ntSub = o.subject || ''; box.dataset.ntLang = o.lang === 'en' ? 'en' : (o.lang || 'mr'); }   // for 👩‍🏫 सोडवून दाखवा (teachBoard.js)
    const lang = o.lang === 'en' ? 'en' : 'mr', T = o.T || ((mr, en) => (lang === 'en' ? en : mr));
    // the teacher's speaking speed at 1× (owner 2026-12-17: was 1.08, too fast → a little slower)
    const SPEED = 0.85;   // 2026-12-17 again: 0.92 still fast
    let lastSaid = '', cur = null, run = 0, playing = false, waiting = null, stopNow = null, rate = 1, voice = true;
    const units = () => [...box.querySelectorAll('[data-l]')].filter(el => { if (el.closest('[hidden]')) return false; const d = el.closest('details.nv-step'); return !(d && d.hasAttribute('data-nt') && !el.closest('summary')) && !el.closest('details.nv-pyq') && el.textContent.trim(); });
    const nextOf = el => { const l = units(); return l[l.indexOf(el) + 1] || null; };
    const prevOf = el => { const l = units(); return l[Math.max(0, l.indexOf(el) - 1)] || null; };
    // "आता तुम्ही करा" places: the end of every step the teacher reads
    box.querySelectorAll('details.nv-step:not([data-nt]) .nv-sb').forEach(sb => { if (sb.querySelector(':scope > .nt-ask')) return; const a = document.createElement('div'); a.className = 'nt-ask'; a.hidden = true; const done = sb.querySelector(':scope > .nv-done'); sb.insertBefore(a, done); });

    function focus(el) {
      box.querySelectorAll('.nt-hl').forEach(x => x.classList.remove('nt-hl'));
      if (!el) return; const d = el.closest('details'); if (d && !d.open) d.open = true;
      el.hidden = false; const ak = el.closest('.nt-ask'); if (ak) ak.hidden = false; el.classList.add('nt-hl');
      try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch { el.scrollIntoView(); }
    }
    function say(el) {
      return new Promise(res => {
        const p = plan(el, lang), words = p.words, text = p.text;
        let done = false, raf = 0, guard = 0, ranged = false; const t0 = performance.now(), dur = Math.max(800, text.length * (lang === 'mr' ? 75 : 60) / (rate * SPEED));
        const mark = i => words.forEach((w, j) => w.classList.toggle('on', j === i));
        const byChar = c => { if (!p.starts) return mark(Math.min(words.length - 1, Math.floor(c / Math.max(1, text.length) * words.length))); let i = 0; p.starts.forEach((s, j) => { if (s >= 0 && s <= c) i = j; }); mark(i); };
        const finish = () => { if (done) return; done = true; cancelAnimationFrame(raf); clearTimeout(guard); rangeCb = null; mark(-1); stopNow = null; res(); };
        const tick = timed => { const f = (performance.now() - t0) / dur; if (!ranged) byChar(f * text.length); if (timed && f >= 1) return finish(); raf = requestAnimationFrame(() => tick(timed)); };
        stopNow = () => { try { NT()?.stop(); } catch {} try { root.speechSynthesis?.cancel(); } catch {} if (aud) { aud.pause(); } finish(); };
        let aud = null;
        if (!text) return finish();
        const snd = voice && soundOf(lang, text);
        (async () => {
          if (snd) {   // 1. the sound pack
            const url = await fileUrl(snd.file);
            if (url && !done) {
              aud = new Audio(url); aud.playbackRate = rate; aud.onended = aud.onerror = finish;
              const follow = () => { if (done) return; const ms = aud.currentTime * 1000; let i = -1; snd.times.forEach((t, j) => { if (t <= ms) i = j; }); if (snd.times.length) { const ws = p.starts ? p.starts.map((s, j) => [s, j]).filter(x => x[0] >= 0).map(x => x[1]) : null; mark(ws ? ws[Math.min(ws.length - 1, Math.max(0, i))] : Math.min(words.length - 1, Math.max(0, i))); } else byChar(aud.duration ? ms / (aud.duration * 1000) * text.length : 0); raf = requestAnimationFrame(follow); };
              try { await aud.play(); follow(); guard = setTimeout(finish, dur * 3 + 5000); return; } catch { aud = null; }
            }
          }
          if (voice && NT()) {   // 2. the phone's voice — English words inside Marathi notes are said by the English (India) voice
            // the underline moves only with the voice (onRangeStart): Google may take a moment to start (internet voice),
            // and a timer racing ahead in silence looked like "reads once quietly, then again aloud" (owner 2026-12-07)
            hookRange(); let off = 0; rangeCb = c => { ranged = true; byChar(off + c); };
            mark(0); guard = setTimeout(finish, dur * 3 + 8000);
            const main = await voiceFor(lang);
            for (const sg of parts(text, lang)) {
              if (done) break; off = sg.off;
              const v = sg.en ? { lang: await nativeLang('en') } : main;
              try { await NT().speak({ text: sg.t, ...v, rate: SPEED * rate, pitch: 1.0, volume: 1, queueStrategy: 0 }); } catch { break; }
            }
            return finish();
          }
          const wv = voice && root.speechSynthesis && webVoice(lang);
          if (wv) {   // 3. the browser's voice
            try {
              speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.voice = wv; u.lang = wv.lang; u.rate = SPEED * rate;
              u.onboundary = e => { if (e.name && e.name !== 'word') return; ranged = true; byChar(e.charIndex); }; u.onend = u.onerror = finish;
              speechSynthesis.speak(u); tick(false); guard = setTimeout(finish, dur * 3 + 5000); return;
            } catch { /* fall through */ }
          }
          tick(true);   // 4. no voice: reading speed
        })();
      });
    }

    // ---------- "आता तुम्ही करा" ----------
    const line = (cls, html) => { const p = document.createElement('p'); p.className = cls; p.dataset.l = ''; p.innerHTML = html; return p; };
    const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    async function oneQ(keyList, avoid, first) {
      for (let i = 0; i < 8; i++) {
        const k = first && i < 3 ? first : keyList[Math.floor(Math.random() * keyList.length)];
        const got = await E.kindPractice({ exam: o.exam, subject: o.subject, key: k, level: 0, lang, count: 1 }).catch(() => []);
        const q = got && got[0]; if (q && q.question !== avoid && Object.values(q.options || {}).every(Boolean)) return { q, k };
      }
      return null;
    }
    async function ask(slot, easy, keyList, avoid, first) {
      const got = await oneQ(keyList, avoid, first); if (!got) return null;
      const { q } = got, wrapEl = document.createElement('div');
      if (!easy) wrapEl.appendChild(line('nv-say', T('आता तुम्ही करा.', 'Now you try.')));
      wrapEl.appendChild(line('nt-q', (easy ? T('सोप्या प्रश्नाने पुन्हा करू: ', 'An easier one first: ') : '') + esc(q.question)));
      const opts = document.createElement('div'); opts.className = 'nt-opts';
      opts.innerHTML = ['A', 'B', 'C', 'D'].map(k => `<button type="button" data-k="${k}">${k}) ${esc(q.options[k])}</button>`).join('');
      const fb = document.createElement('div');
      wrapEl.appendChild(opts); wrapEl.appendChild(fb); slot.appendChild(wrapEl);
      const qEl = wrapEl.querySelector('.nt-q'); qEl.dataset.wait = '1'; if (/^⭐/.test(q.question)) qEl.dataset.say = (easy ? T('सोप्या प्रश्नाने पुन्हा करू: ', 'An easier one first: ') : '') + q.question.split(String.fromCharCode(10)).slice(1).join(' ');
      opts.onclick = async e => {
        const b = e.target.closest('button'); if (!b || qEl.dataset.done) return; qEl.dataset.done = '1';
        const ok = b.dataset.k === q.answer; opts.querySelectorAll('button').forEach(x => { x.disabled = true; if (x.dataset.k === q.answer) x.classList.add('ok'); }); if (!ok) b.classList.add('no');
        if (ok) fb.appendChild(line('nv-say', T('शाब्बास! बरोबर उत्तर.', 'Well done! That is right.')));
        else {
          fb.appendChild(line('nv-say', T(`चुकले, काही हरकत नाही. बरोबर उत्तर ${q.answer}: `, `Wrong, no problem. The right answer is ${q.answer}: `) + esc(q.options[q.answer])));
          String(q.explanation || '').split('\n').map(x => x.trim()).filter(x => x && !/^(उत्तर|Answer)\s*:/.test(x)).slice(0, 8)
            .forEach(x => fb.appendChild(line('', esc(x).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'))));
          if (!easy) { const s2 = document.createElement('div'); fb.appendChild(s2); await ask(s2, true, keyList, q.question, got.k); }
        }
        answered(qEl);
      };
      return wrapEl.firstChild;
    }

    async function play(from) {
      const my = ++run; playing = true; ui();
      let el = from || cur || units()[0];
      while (el && my === run) {
        cur = el; focus(el);
        const said = plan(el, lang).text;
        if (said && said === lastSaid && !el.dataset.wait) { el = nextOf(el); continue; }
        lastSaid = said;
        await say(el);
        if (my !== run) return;
        await new Promise(r => setTimeout(r, (/^H[1-4]$/.test(el.tagName) || el.closest('summary') ? 320 : 150) / rate));
        if (my !== run) return;
        if (el.dataset.wait && !el.dataset.done) {
          // "समजलं का?" waits for हो / नाही; no answer in 40 s → the teacher goes on (owner 2026-12-17)
          await new Promise(r => { waiting = r; if (el.classList.contains('nv-chk')) setTimeout(() => { if (waiting === r && cur === el) { el.dataset.done = '1'; el.classList.add('nv-ok'); r(); } }, 40000); });
          waiting = null; if (my !== run) return;
        }
        let n = nextOf(el);
        const step = el.closest('details.nv-step');
        if (step && (!n || n.closest('details.nv-step') !== step)) {   // leaving a step: "आता तुम्ही करा", then the step counts as read
          const slot = step.querySelector('.nt-ask');
          const sk = step.dataset.keys ? step.dataset.keys.split(',') : o.keys || [];   // a step that teaches one topic asks its own kinds
          if (slot && !slot.dataset.asked && sk.length) { slot.dataset.asked = '1'; const first = await ask(slot, false, sk); if (my !== run) return; if (first) { el = first; continue; } }
          o.onStep && o.onStep(step);
        }
        el = n;
      }
      if (my === run) { playing = false; cur = null; lastSaid = ''; focus(null); ui(); o.onEnd && o.onEnd(); }   // ▶ again = from the start
    }
    // ⟲ from the start: the page is read again, with new "आता तुम्ही करा" questions
    function restart() {
      stop(); cur = null; lastSaid = '';
      box.querySelectorAll('.nt-ask').forEach(a => { a.innerHTML = ''; a.hidden = true; delete a.dataset.asked; });
      try { box.scrollTo ? box.scrollTo({ top: 0 }) : (box.scrollTop = 0); } catch { box.scrollTop = 0; }
      play(units()[0]);
    }
    function stop() { run++; playing = false; if (stopNow) stopNow(); if (waiting) { const w = waiting; waiting = null; w(); } ui(); }
    function answered(qEl) { if (waiting && cur === qEl) waiting(); else { stop(); play(nextOf(qEl)); } }

    // ---------- the bar ----------
    const bar = document.createElement('div'); bar.className = 'nt-bar'; bar.setAttribute('role', 'toolbar');
    bar.innerHTML = `<button type="button" class="nt-again" aria-label="${T('पहिल्यापासून पुन्हा', 'Again from the start')}">⟲</button><button type="button" class="nt-prev" aria-label="${T('मागचे वाक्य', 'Previous line')}">⏮</button><button type="button" class="nt-pp" aria-label="${T('चालू / थांबवा', 'Play / pause')}">▶</button><button type="button" class="nt-next" aria-label="${T('पुढचे वाक्य', 'Next line')}">⏭</button><button type="button" class="nt-slow" aria-label="${T('हळू', 'Slower')}">🐢</button><span class="nt-rate">1×</span><button type="button" class="nt-fast" aria-label="${T('जलद', 'Faster')}">🐇</button><button type="button" class="nt-voice" aria-label="${T('आवाज', 'Voice')}">🔊</button>`;
    function ui() { bar.querySelector('.nt-pp').textContent = playing ? '⏸' : '▶'; bar.querySelector('.nt-rate').textContent = rate + '×'; bar.querySelector('.nt-voice').textContent = voice ? '🔊' : '🔇'; }
    bar.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('nt-again')) return restart();
      if (b.classList.contains('nt-pp')) return playing ? stop() : play(cur);
      if (b.classList.contains('nt-next')) { const n = nextOf(cur || units()[0]); stop(); return n && play(n); }
      if (b.classList.contains('nt-prev')) { const p = prevOf(cur || units()[0]); stop(); return play(p); }
      if (b.classList.contains('nt-slow')) { rate = Math.max(0.6, Math.round((rate - 0.2) * 10) / 10); return ui(); }
      if (b.classList.contains('nt-fast')) { rate = Math.min(1.6, Math.round((rate + 0.2) * 10) / 10); return ui(); }
      if (b.classList.contains('nt-voice') && !vReady) { stop(); voiceCard(box, lang, T, true, r => (r === 'ready' ? restart() : play(cur))); return; }
      if (b.classList.contains('nt-voice')) { voice = !voice; if (!voice && stopNow) { stop(); play(cur); } return ui(); }
    };
    if (o.bar) o.bar.appendChild(bar);
    // tap a line → read from there
    const onTap = e => { if (e.target.closest('button,summary .nv-sn,.nt-opts')) return; const el = e.target.closest('[data-l]'); if (!el || !box.contains(el) || !units().includes(el)) return; stop(); play(el); };
    box.addEventListener('click', onTap);
    // "समजलं का?" (demo blocks): हो → next; नाही → the step told another way (or the step again), then asked again
    box.addEventListener('click', e => {
      const b = e.target.closest('.nv-yes,.nv-no'); if (!b || !box.contains(b)) return;
      const c = b.closest('.nv-chk'); c.dataset.done = '1'; c.classList.add('nv-ok');
      if (b.classList.contains('nv-yes')) { if (waiting && cur === c) waiting(); else if (!playing) { stop(); play(nextOf(c)); } return; }
      const ag = c.nextElementSibling?.classList.contains('nv-again') ? c.nextElementSibling : c.closest('.nv-again');
      let from;
      if (ag) { ag.hidden = false; ag.querySelectorAll('.nv-chk').forEach(x => { delete x.dataset.done; x.classList.remove('nv-ok'); }); from = ag.querySelector('[data-l]'); }
      else { const st = c.closest('.nv-dstep'); delete c.dataset.done; c.classList.remove('nv-ok'); from = st?.querySelector('[data-l]'); }
      if (from) { stop(); lastSaid = ''; play(from); }
    });
    // the lesson's sounds come down in the background and stay on the phone
    if (SD() && o.lesson) { const files = []; units().forEach(el => { const s = soundOf(lang, plan(el, lang).text); if (s) files.push(s.file); }); remember(o.lesson, files).then(async () => { for (const f of files) { if (!playing) await fileUrl(f).then(u => u && u.startsWith('blob:') && URL.revokeObjectURL(u)); } }); }
    // the family leaves the app (voice settings, a call…) → the teacher stops where it was, never reads on alone
    const onHide = () => { if (document.visibilityState === 'hidden' && playing) stop(); };
    document.addEventListener('visibilitychange', onHide);
    // voice first: while the set-up card is open the teacher waits; ready → from the start; "नंतर" → the phone's other voice
    ui();
    voiceCard(box, lang, T, false, r => (r === 'ready' ? restart() : play(units()[0]))).then(r => { if (r !== 'card') play(units()[0]); });
    return { stop, restart, destroy() { stop(); document.removeEventListener('visibilitychange', onHide); box.removeEventListener('click', onTap); bar.remove(); box.querySelectorAll('.nt-hl').forEach(x => x.classList.remove('nt-hl')); }, playing: () => playing };
  }

  // every sentence the teacher says on a page (for the PC sound tool; the "तुम्ही करा" questions change, so not these)
  function lines(box, lang) { lang = lang === 'en' ? 'en' : 'mr'; return [...box.querySelectorAll('[data-l]')].filter(el => { const d = el.closest('details.nv-step'); return !(d && d.hasAttribute('data-nt') && !el.closest('summary')) && !el.closest('details.nv-pyq'); }).map(el => plan(el, lang).text).filter(Boolean); }

  // the same, with where each said word starts (the sound tool turns the voice's word times into these)
  function lineInfo(box, lang) { lang = lang === 'en' ? 'en' : 'mr'; return [...box.querySelectorAll('[data-l]')].filter(el => { const d = el.closest('details.nv-step'); return !(d && d.hasAttribute('data-nt') && !el.closest('summary')) && !el.closest('details.nv-pyq'); }).map(el => { const p = plan(el, lang); const offs = p.starts ? p.starts.filter(x => x >= 0) : p.text.split(' ').reduce((a, w, i, arr) => (a.push(i ? a[i - 1] + arr[i - 1].length + 1 : 0), a), []); return { text: p.text, offs }; }).filter(x => x.text); }
  // sentences the teacher says on every page (said once, kept for all lessons)
  const COMMON = { mr: ['आता तुम्ही करा.', 'शाब्बास! बरोबर उत्तर.'], en: ['Now you try.', 'Well done! That is right.'] };
  E.teach = { start, lines, lineInfo, key, sayWord, COMMON };
})(typeof window !== 'undefined' ? window : globalThis);
