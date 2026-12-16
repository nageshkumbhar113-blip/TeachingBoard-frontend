/* ════════════════════════════════════════
   teach7m.js — the experienced teacher for class 7 गणित (owner 2026-12-16). One teacher per kind of question (m7*),
   lesson by lesson (संख्याज्ञान, विभाज्यता, घातांक, बैजिक राशी, समीकरणे, शेकडेवारी, व्याज, सरासरी-काम-वेग, भूमिती,
   क्षेत्रफळ, वर्तुळ, घनफळ, सांख्यिकी):
     idea  — समजून घ्या: the concept, with an everyday picture
     steps — the generator's own worked steps (kindTeach.js genSteps); own steps only where the generator's are thin
             (true/false statements, quadrilateral properties, Euler, cut paper) — computed from this question and
             checked against its answer, else the generator's steps stay
     easy  — पद्धत 2: mental / shortcut / check backwards / elimination, with this question's numbers
     trap  — नेहमीची चूक: the tempting wrong option of THIS question and the exact mistake that gives it (recomputed
             from the question's numbers; when no option matches, the usual mistake)
     tip   — परीक्षेत
   Marathi for mr / mrd / semi, English for en (English medium never sees Marathi); mrd gets Devanagari digits.
   Every teacher has a plain fallback: if reading this question fails, the kind's idea / usual mistake / tip still show.
   Own words. figRect2 / circlePair / cubePair / pictoPair: teach4.js.
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const E = root.ENGINE; if (!E || !E.teachAdd) return;
  const { gcd, lcm, OPT, genSteps } = E.teachKit;
  const tx = (en, m, e) => (en ? e : m);
  const DV = '०१२३४५६७८९';
  const dg = s => String(s ?? '').replace(/[०-९]/g, d => DV.indexOf(d));
  const toDv = s => String(s).replace(/[0-9]/g, d => DV[+d]);
  // the question text (digits 0-9; for सेमी the English half, which comes first)
  const QT = q => { const s = dg(q.question); if (q.lang !== 'semi') return s; const L = s.split('\n'), i = L.findIndex(x => /[ऀ-ॿ]/.test(x)); return i > 0 ? L.slice(0, i).join('\n') : s; };
  const OT = (q, k) => { const s = dg(q.options?.[k]).trim(); return q.lang === 'semi' && s.includes(' / ') ? s.split(' / ')[0].trim() : s; };
  const SN = s => (dg(s).replace(/(\d),(?=\d\d)/g, '$1').match(/[−-]?\d+(?:\.\d+)?/g) || []).map(x => +x.replace('−', '-'));
  const isEnQ = Q => !/[ऀ-ॿ]/.test(Q);
  const r2 = v => Math.round(v * 100) / 100;
  const F = v => { const r = r2(v); return (Math.abs(r) >= 10000 ? r.toLocaleString('en-IN') : String(r)).replace(/^-/, '−'); };
  const fr = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; p /= g; q /= g; return (q === 1 ? String(p) : `${p}/${q}`).replace(/^-/, '−'); };
  const wr = q => OPT.filter(k => k !== q.answer && q.options?.[k] != null && String(q.options[k]).trim() !== '');
  const optVal = (q, k) => { const s = OT(q, k), m = s.match(/^\s*([−-]?\d+)\s*\/\s*(\d+)(?![\d.])/); if (m) return +m[1].replace('−', '-') / +m[2]; const n = SN(s); return n.length ? n[0] : NaN; };
  const ansVal = q => optVal(q, q.answer);
  const near = (a, b) => isFinite(a) && isFinite(b) && Math.abs(a - b) < 0.011;
  const norm = s => dg(s).replace(/\s+/g, '').replace(/−/g, '-').toLowerCase();
  // the wrong option that equals v (a number, a string, or a test (text, value) → true)
  const hit = (q, v) => {
    for (const k of wr(q)) {
      const ok = typeof v === 'function' ? v(OT(q, k), optVal(q, k)) : typeof v === 'number' ? near(optVal(q, k), v) : norm(OT(q, k)) === norm(v);
      if (ok) return [k, String(q.options[k]).trim()];
    }
    return null;
  };
  // trap: the first [value, why मराठी, why English] whose value is a wrong option of this question
  const trapOf = (q, en, list) => {
    const pref = E.teachKit.prefer; if (pref) list = [...list.filter(c => { try { return c && c[0] != null && c[0] !== '' && !(typeof c[0] === 'number' && !isFinite(c[0])) && (hit(q, c[0]) || [])[0] === pref; } catch { return false; } }), ...list];   // the student's own wrong option first
    for (const c of list) {
      if (!c) continue; const [v, m, e] = c;
      if (v === undefined || v === null || (typeof v === 'number' && !isFinite(v))) continue;
      const o = hit(q, v); if (o) return tx(en, `पर्याय ${o[0]} (${o[1]}) मोहात पाडतो: ${m}.`, `Option ${o[0]} (${o[1]}) is the trap: ${e}.`);
    }
    return '';
  };
  const K7 = {};
  // def(key, { idea, easy, trap, tip } as [मराठी, English], fn(q, en, Q) → the parts read from THIS question)
  const def = (key, base, fn) => {
    K7[key] = (q, en) => {
      const pick = a => (Array.isArray(a) ? tx(en, a[0], a[1]) : a);
      const t = { idea: pick(base.idea), easy: pick(base.easy), trap: pick(base.trap), tip: pick(base.tip) };
      let r = null;
      try { r = fn ? fn(q, en, QT(q)) : null; } catch (e) { if (root.__T7DBG) (root.__T7ERR = root.__T7ERR || []).push(`${key}: ${e.message}`); }
      if (r) for (const k of ['idea', 'easy', 'trap', 'tip', 'steps']) if (r[k] && (k !== 'steps' || r[k].length)) t[k] = r[k];
      if (q.lang === 'mrd') for (const k of Object.keys(t)) t[k] = Array.isArray(t[k]) ? t[k].map(toDv) : toDv(t[k]);
      return t;
    };
  };
  const fracs = s => [...dg(s).matchAll(/([−-]?\d+)\/(\d+)/g)].map(m => [+m[1].replace('−', '-'), +m[2]]);

  // ───────── संख्याज्ञान — संख्यांचे प्रकार व परिमेय संख्या ─────────
  const FAM = [   // [मराठी, English, value, the mistaken value, why मराठी, why English] — longer names first
    ['सर्वात लहान दोन अंकी नैसर्गिक संख्या', 'smallest two-digit natural number', 10],
    ['सर्वात मोठी दोन अंकी ऋण पूर्णांक संख्या', 'greatest two-digit negative integer', -10, -99, 'ऋण संख्यांत आकडा जितका मोठा तितकी संख्या लहान: −99 सर्वांत लहान, −10 सर्वांत मोठी', 'among negatives, the bigger the digits the smaller the number: −99 is the smallest, −10 the greatest'],
    ['सर्वात लहान नैसर्गिक संख्या', 'smallest natural number', 1, 0, 'नैसर्गिक संख्या 1 पासून सुरू होतात; 0 ही पूर्ण संख्या आहे, नैसर्गिक नाही', 'natural numbers start at 1; 0 is a whole number, not a natural one'],
    ['सर्वात लहान पूर्ण संख्या', 'smallest whole number', 0, 1, 'पूर्ण संख्या 0 पासून सुरू होतात, 1 पासून नव्हे', 'whole numbers start at 0, not at 1'],
    ['सर्वात मोठी ऋण पूर्णांक संख्या', 'greatest negative integer', -1, 1, '−1 चे ऋण चिन्ह विसरले — 1 धन आहे; ऋण संख्यांत शून्याजवळची −1 सर्वांत मोठी', 'the minus sign of −1 was dropped — 1 is positive; among negatives, −1 (nearest zero) is the greatest'],
    ['सर्वात लहान धन पूर्णांक संख्या', 'smallest positive integer', 1, 0, '0 धनही नाही, ऋणही नाही — सर्वांत लहान धन पूर्णांक 1', '0 is neither positive nor negative — the smallest positive integer is 1'],
  ];
  def('m7intDiff', {
    idea: ['इमारतीचे मजले आठवा: तळमजला 0, वर 1, 2, 3 … आणि खाली तळघर −1, −2 … नैसर्गिक संख्या 1 पासून, पूर्ण संख्या 0 पासून, आणि पूर्णांक म्हणजे दोन्ही बाजू (ऋण, 0, धन).', 'Think of a building: ground floor 0, floors 1, 2, 3 … above and basements −1, −2 … below. Natural numbers start at 1, whole numbers at 0, and integers go both ways (negative, 0, positive).'],
    easy: ['दोन्ही संख्या आधी आकड्यांत लिहा, मग चिन्हांसह क्रिया करा.', 'First write both numbers as figures, then work with their signs.'],
    trap: ['0 ला नैसर्गिक संख्या मानणे, किंवा −1 चे ऋण चिन्ह विसरणे.', 'Taking 0 as a natural number, or dropping the minus of −1.'],
    tip: ['प्रश्नातील प्रत्येक वर्णनाखाली त्याची संख्या लिहा — मगच बेरीज/फरक/गुणाकार.', 'Write the number under each description in the question — only then add, subtract or multiply.'],
  }, (q, en, Q) => {
    const m = Q.match(/^(.*?) व (.*?) यांच्यातील (फरक|बेरीज|गुणाकार)/) || Q.match(/(difference|sum|product) of the (.*?) and the (.*?)\?/);
    if (!m) return null;
    const [A, B, op] = /यांच्यातील/.test(Q) ? [m[1], m[2], { फरक: 'd', बेरीज: 's', गुणाकार: 'p' }[m[3]]] : [m[2], m[3], { difference: 'd', sum: 's', product: 'p' }[m[1]]];
    const a = FAM.find(f => f[0] === A.trim() || f[1] === A.trim()), b = FAM.find(f => f[0] === B.trim() || f[1] === B.trim()); if (!a || !b) return null;
    const f = (x, y) => (op === 'd' ? Math.abs(x - y) : op === 's' ? x + y : x * y), v = f(a[2], b[2]);
    const list = [];
    if (a.length > 3) list.push([f(a[3], b[2]), a[4], a[5]]);
    if (b.length > 3) list.push([f(a[2], b[3]), b[4], b[5]]);
    const opM = { d: 'फरक', s: 'बेरीज', p: 'गुणाकार' }[op], opE = { d: 'difference', s: 'sum', p: 'product' }[op];
    const calc = op === 'd' ? `|${F(a[2])} − (${F(b[2])})| = ${F(v)}` : op === 's' ? `${F(a[2])} + (${F(b[2])}) = ${F(v)}` : `${F(a[2])} × (${F(b[2])}) = ${F(v)}`;
    return {
      easy: tx(en, `${a[0]} = ${F(a[2])}, ${b[0]} = ${F(b[2])}. ${opM}: ${calc}.${op === 'd' ? ' संख्यारेषेवर दोन्ही बिंदू दाखवा — फरक म्हणजे त्यांच्यातले अंतर.' : op === 'p' ? ' लक्षात ठेवा: 0 ने गुणले की 0; ऋण × धन = ऋण.' : ''}`,
        `The ${a[1]} = ${F(a[2])}, the ${b[1]} = ${F(b[2])}. ${opE[0].toUpperCase() + opE.slice(1)}: ${calc}.${op === 'd' ? ' Mark both on the number line — the difference is the gap between them.' : op === 'p' ? ' Remember: anything × 0 = 0; negative × positive = negative.' : ''}`),
      trap: trapOf(q, en, list.concat([[-v, 'चिन्ह चुकले — ऋण व धन संख्यांचे नियम पुन्हा पाहा', 'the sign went wrong — check the rules for negative and positive numbers']])),
    };
  });

  def('m7oddSum', {
    idea: ['विषम संख्यांची बेरीज चौरस बनवते: 1 = 1², 1 + 3 = 4 = 2², 1 + 3 + 5 = 9 = 3² — प्रत्येक नवी विषम संख्या चौरसाभोवती L आकाराचा थर जोडते. तसेच घनांची बेरीज = साध्या बेरजेचा वर्ग: 1³ + 2³ = 9 = (1 + 2)².', 'Odd numbers add up to squares: 1 = 1², 1 + 3 = 4 = 2², 1 + 3 + 5 = 9 = 3² — each new odd number adds an L-shaped layer round the square. Likewise the sum of cubes = the square of the plain sum: 1³ + 2³ = 9 = (1 + 2)².'],
    easy: ['लहान उदाहरणावर सूत्र तपासा, मग मोठ्या संख्येला लावा.', 'Check the rule on a small case, then use it on the big one.'],
    trap: ['सर्व संख्यांची बेरीज आणि फक्त विषम संख्यांची बेरीज यांत गोंधळ.', 'Mixing up the sum of all numbers with the sum of only the odd ones.'],
    tip: ['सूत्र पाठ: पहिल्या n विषम संख्या → n²; 1³ + … + n³ चे वर्गमूळ → n(n+1)/2.', 'Learn by heart: first n odd numbers → n²; √(1³ + … + n³) → n(n+1)/2.'],
  }, (q, en, Q) => {
    const c = Q.match(/(\d+)³\)/);
    if (c) {
      const n = +c[1], s = n * (n + 1) / 2;
      return {
        easy: tx(en, `1 + 2 + … + ${n} = ${n} × ${n + 1} ÷ 2 = ${s}. लहान तपासणी: √(1³ + 2³) = √9 = 3 = 1 + 2 ✔.`, `1 + 2 + … + ${n} = ${n} × ${n + 1} ÷ 2 = ${s}. Small check: √(1³ + 2³) = √9 = 3 = 1 + 2 ✔.`),
        trap: trapOf(q, en, [[n * n, `हे ${n}² आहे — घनांच्या बेरजेचे वर्गमूळ 1 + 2 + … + ${n} असते, ${n}² नाही`, `this is ${n}² — the square root of the sum of cubes is 1 + 2 + … + ${n}, not ${n}²`], [s - 1, 'एक पद कमी मोजले', 'one term was missed'], [s + n, `${n} दोनदा मिळवला`, `${n} was added twice`]]),
      };
    }
    const top = SN(Q).filter(x => x > 1)[0]; if (!top) return null;
    const n = top / 2;
    return {
      easy: tx(en, `1 ते ${top} मध्ये विषम संख्या ${top} ÷ 2 = ${n}. म्हणून बेरीज = ${n}² = ${F(n * n)}. तपासा: 1 ते 6 → 1 + 3 + 5 = 9 = 3² ✔.`, `From 1 to ${top} there are ${top} ÷ 2 = ${n} odd numbers. So the sum = ${n}² = ${F(n * n)}. Check: 1 to 6 → 1 + 3 + 5 = 9 = 3² ✔.`),
      trap: trapOf(q, en, [[top * (top + 1) / 2, `ही 1 ते ${top} सर्व संख्यांची बेरीज — फक्त विषम हव्या होत्या`, `this is the sum of ALL numbers 1 to ${top} — only the odd ones were wanted`], [n * (n + 1), `ही 2 ते ${top} सम संख्यांची बेरीज (n(n+1)) — विषमांची बेरीज n²`, `this is the sum of the even numbers 2 to ${top} (n(n+1)) — the odd ones give n²`], [(n - 1) * (n - 1), 'विषम संख्या एकने कमी मोजल्या', 'the odd numbers were counted one short']]),
    };
  });

  def('m7recur', {
    idea: ['भाजक 9, 99 असला की अंक पुन्हा पुन्हा येतात — जसे गाणे "रिपीट"वर: 1/9 = 0.111…, 7/99 = 0.0707…. एक अंक फिरतो → 9, दोन अंक फिरतात → 99.', 'A denominator of 9 or 99 makes digits repeat — like a song on repeat: 1/9 = 0.111…, 7/99 = 0.0707…. One digit repeating → 9, two digits → 99.'],
    easy: ['उलट तपासा: x = 0.ababab… तर 100x = ab.abab…; वजा केल्यावर 99x = ab.', 'Check backwards: if x = 0.ababab… then 100x = ab.abab…; subtracting, 99x = ab.'],
    trap: ['आवर्ती दशांशाला साधा दशांश समजणे (0.62… = 62/100 असे).', 'Treating a recurring decimal as an ordinary one (0.62… = 62/100).'],
    tip: ['किती अंक फिरतात ते मोजा — तितके 9 छेदात.', 'Count how many digits repeat — that many 9s in the denominator.'],
  }, (q, en, Q) => {
    const m = Q.match(/(\d+)\/99\s*=/);
    if (m) {
      const ab = String(+m[1]).padStart(2, '0');
      return {
        easy: tx(en, `${+m[1]} ÷ 99: 99 × 0.${ab} = ${(99 * +m[1] / 100).toFixed(2)}, उरतात ${(+m[1] / 100).toFixed(2)} → पुन्हा ${ab} … म्हणून 0.${ab}${ab}${ab}… म्हणजे ${ab} वर बार.`, `${+m[1]} ÷ 99: 99 × 0.${ab} = ${(99 * +m[1] / 100).toFixed(2)}, leaving ${(+m[1] / 100).toFixed(2)} → again ${ab} … so 0.${ab}${ab}${ab}…, a bar on ${ab}.`),
        trap: trapOf(q, en, [[`0.${ab}`, `बार नसलेले 0.${ab} म्हणजे ${ab}/100 — ते संपणारे दशांश; इथे अंक पुन्हा पुन्हा येतात`, `0.${ab} without a bar is ${ab}/100 — a decimal that ends; here the digits go on repeating`], [`0.${ab[1]}${ab[0]}`, 'अंक उलटे झाले', 'the digits got reversed'], [t => t.startsWith(`0.${ab[1]}${ab[0]}`), 'अंक उलटे झाले — अंशातले अंक त्याच क्रमाने फिरतात', 'the digits got reversed — the numerator\'s digits repeat in the same order']]),
      };
    }
    const r = Q.match(/\((\d+) (?:आवर्ती|recurring)\)/); if (!r) return null;
    const s = r[1], d = s.length === 2 ? 99 : 9, n = +s;
    return {
      easy: tx(en, `x = 0.${s}${s}…; ${s.length === 2 ? '100' : '10'}x = ${s}.${s}${s}…; वजा: ${d}x = ${n} → x = ${n}/${d}${fr(n, d) !== `${n}/${d}` ? ` = ${fr(n, d)}` : ''}.`, `x = 0.${s}${s}…; ${s.length === 2 ? '100' : '10'}x = ${s}.${s}${s}…; subtract: ${d}x = ${n} → x = ${n}/${d}${fr(n, d) !== `${n}/${d}` ? ` = ${fr(n, d)}` : ''}.`),
      trap: trapOf(q, en, [[n / (s.length === 2 ? 100 : 10), `${n}/${s.length === 2 ? 100 : 10} हा फक्त 0.${s} (संपणारा) — आवर्तीसाठी छेदात ${d}`, `${n}/${s.length === 2 ? 100 : 10} is just 0.${s} (ending) — a recurring one needs ${d} below`], [n / (s.length === 2 ? 9 : 99), `${s.length} अंक फिरतात, म्हणून छेदात ${s.length} नऊ (${d})`, `${s.length} digit(s) repeat, so ${s.length} nine(s) below (${d})`]]),
    };
  });

  def('m7between', {
    idea: ['ऋण अपूर्णांक संख्यारेषेवर शून्याच्या डावीकडे असतो: −9.45 हे −9 च्या पलीकडे, −10 कडे (−9.45° तापमान −9° पेक्षा जास्त थंड). पूर्णांक म्हणजे रेषेवरचे दगड — त्यांच्या मधोमध अपूर्णांक.', 'A negative fraction lies left of zero on the number line: −9.45 is beyond −9, towards −10 (−9.45° is colder than −9°). Integers are stepping stones on the line, fractions lie between them.'],
    easy: ['अंशाला छेदाने भागा: भागाकार हा पूर्णांक भाग; ऋण असेल तर लगेच पलीकडचा (शून्यापासून दूरचा) पूर्णांकही घ्या.', 'Divide the numerator by the denominator: the quotient is the whole part; if negative, the next integer away from zero is the other one.'],
    trap: ['ऋण संख्येत शून्याच्या दिशेने चुकीच्या बाजूला जाणे.', 'Going the wrong way (towards zero) with a negative number.'],
    tip: ['ऋण × ऋण = धन — उत्तर धन येणार हे आधी ओळखा, ऋण पर्याय बाद.', 'Negative × negative = positive — know the answer is positive and strike out negative options.'],
  }, (q, en, Q) => {
    const f = fracs(Q);
    if (/किती पूर्णांक|How many integers/.test(Q) && f.length >= 2) {
      const lo = Math.ceil(f[0][0] / f[0][1]), hi = Math.floor(f[1][0] / f[1][1]), n = hi - lo + 1;
      const list = n <= 14 ? Array.from({ length: n }, (_, i) => lo + i).map(F).join(', ') : `${F(lo)} … ${F(hi)}`;
      return {
        idea: tx(en, 'दोन संख्यांमधले पूर्णांक म्हणजे नदीतले दगड: एका काठापासून दुसऱ्या काठापर्यंत प्रत्येक दगड मोजा — शून्याचा दगडही.', 'The integers between two numbers are stepping stones across a river: count every stone from bank to bank — the zero stone too.'),
        easy: tx(en, `${f[0][0]}/${f[0][1]} ≈ ${F(r2(f[0][0] / f[0][1]))}, ${f[1][0]}/${f[1][1]} ≈ ${F(r2(f[1][0] / f[1][1]))}. मधले पूर्णांक: ${list} → ${n} (मोठा − लहान + 1 = ${F(hi)} − (${F(lo)}) + 1).`, `${f[0][0]}/${f[0][1]} ≈ ${F(r2(f[0][0] / f[0][1]))}, ${f[1][0]}/${f[1][1]} ≈ ${F(r2(f[1][0] / f[1][1]))}. The integers between: ${list} → ${n} (biggest − smallest + 1 = ${F(hi)} − (${F(lo)}) + 1).`),
        trap: trapOf(q, en, [[hi - lo, `मोठा − लहान केले पण + 1 विसरले — दोन्ही टोकांचे पूर्णांक (आणि 0) मोजायचे`, 'biggest − smallest but the + 1 was forgotten — both end integers (and 0) count'], [n + 1, 'टोकावरचा अपूर्णांक पूर्णांक म्हणून मोजला', 'a fraction at an end was counted as an integer']]),
        tip: tx(en, 'शून्य हा पूर्णांक आहे — ऋणाकडून धनाकडे जाताना तो मोजायला विसरू नका.', 'Zero is an integer — do not forget it when going from negative to positive.'),
      };
    }
    if (!f.length) return null;
    const [p, d] = f[0], v = p / d, lo = Math.floor(v), hi = lo + 1;
    return {
      easy: tx(en, `${Math.abs(p)} ÷ ${d} = ${Math.floor(Math.abs(p) / d)} बाकी ${Math.abs(p) % d} → ${F(r2(v))}. ती ${F(lo)} व ${F(hi)} च्या मध्ये; (${F(lo)}) × (${F(hi)}) = ${F(lo * hi)}.`, `${Math.abs(p)} ÷ ${d} = ${Math.floor(Math.abs(p) / d)} remainder ${Math.abs(p) % d} → ${F(r2(v))}. It lies between ${F(lo)} and ${F(hi)}; (${F(lo)}) × (${F(hi)}) = ${F(lo * hi)}.`),
      trap: trapOf(q, en, [[hi * (hi + 1), `${F(r2(v))} ला ${F(hi)} व ${F(hi + 1)} मध्ये ठेवले — ऋण संख्येत शून्याकडे चुकीच्या बाजूला गेलात; ती ${F(lo)} व ${F(hi)} मध्ये आहे`, `${F(r2(v))} was put between ${F(hi)} and ${F(hi + 1)} — that goes the wrong way towards zero; it lies between ${F(lo)} and ${F(hi)}`], [-lo * hi, 'चिन्ह चुकले: ऋण × ऋण = धन', 'sign error: negative × negative = positive'], [(lo - 1) * lo, 'एक पूर्णांक जास्त दूर गेलात', 'one integer too far away']]),
    };
  });

  def('m7numLine', {
    idea: ['संख्यारेषा म्हणजे फूटपट्टी: दोन पूर्णांकांमधले अंतर काही समान भागांत कापलेले असते. भाग किती ते मोजले की प्रत्येक भाग 1/भाग इतका.', 'A number line is a ruler: the gap between two whole numbers is cut into equal parts. Count the parts — each part is 1/(number of parts).'],
    easy: ['रेषा (खुणा) नव्हे, मधले भाग (अंतरे) मोजा; जवळच्या डावीकडच्या पूर्णांकापासून पुढे मोजा.', 'Count the gaps, not the tick marks; count on from the nearest whole number on the left.'],
    trap: ['भागांऐवजी खुणा मोजणे — मग छेद एकने जास्त येतो.', 'Counting tick marks instead of gaps — the denominator comes out one too big.'],
    tip: ['ऋण बाजूला पूर्णांक भाग डावीकडे वाढतो: −1 च्या डावीकडे −2.', 'On the negative side the whole numbers grow to the left: −2 is left of −1.'],
  }, (q, en, Q) => {
    const st = genSteps(q).map(dg).join(' | '), dm = st.match(/1\/(\d+)/); if (!dm) return null;
    const d = +dm[1];
    if (/अंतर|apart/.test(Q)) {
      const pq = st.match(/P = ([−-]?\d+(?:\/\d+)?), Q = ([−-]?\d+(?:\/\d+)?)/); if (!pq) return null;
      const val = s => { const m = s.replace('−', '-').match(/^(-?\d+)(?:\/(\d+))?$/); return m ? +m[1] / (m[2] ? +m[2] : 1) : NaN; };
      const P = val(pq[1]), Qv = val(pq[2]), D = Math.round((Qv - P) * d);
      return {
        easy: tx(en, `P पासून Q पर्यंत भाग मोजा: ${D} भाग, प्रत्येक 1/${d} → ${D}/${d}${fr(D, d) !== `${D}/${d}` ? ` = ${fr(D, d)}` : ''}.`, `Count the parts from P to Q: ${D} parts of 1/${d} each → ${D}/${d}${fr(D, d) !== `${D}/${d}` ? ` = ${fr(D, d)}` : ''}.`),
        trap: trapOf(q, en, [[Math.abs(P + Qv), 'दोन्ही संख्यांची बेरीज घेतली — अंतर = उजवीकडची − डावीकडची', 'the two numbers were added — distance = right one − left one'], [D, `भाग मोजले पण 1/${d} ने लिहायला विसरले — ${D} भाग म्हणजे ${D} एकक नव्हे`, `the parts were counted but not written as 1/${d}s — ${D} parts are not ${D} units`], [(D + 1) / d, 'एक भाग जास्त मोजला (खुणा मोजल्या)', 'one part too many (the marks were counted)'], [(D - 1) / d, 'एक भाग कमी मोजला', 'one part too few']]),
      };
    }
    if (/कोणत्या बिंदूने|Which point/.test(Q)) return null;
    const S = Math.round(ansVal(q) * d), w0 = Math.floor(S / d), rr = S - w0 * d;
    return {
      easy: tx(en, `एका एककात ${d} भाग → प्रत्येक 1/${d}. बिंदूच्या डावीकडचा पूर्णांक ${F(w0)}; तिथून पुढे ${rr} भाग → ${F(w0)} + ${rr}/${d} = ${fr(S, d)}.`, `${d} parts in one unit → each 1/${d}. The whole number just left of the point is ${F(w0)}; ${rr} parts on from it → ${F(w0)} + ${rr}/${d} = ${fr(S, d)}.`),
      trap: trapOf(q, en, [[S / (d + 1), `छेद ${d + 1} घेतला — एककात ${d + 1} खुणा आहेत पण भाग ${d}`, `the denominator ${d + 1} was used — a unit has ${d + 1} marks but only ${d} parts`], [-S / d, 'चिन्ह चुकले — शून्याच्या डावीकडे ऋण, उजवीकडे धन', 'sign error — left of zero is negative, right is positive'], [(S + 1) / d, 'एक भाग जास्त मोजला', 'one part too many'], [(S - 1) / d, 'एक भाग कमी मोजला', 'one part too few']]),
    };
  });

  def('m7greatest', {
    idea: ['अपूर्णांकाची किंमत आकड्यांच्या आकारावर नसते, भागावर असते: 125/243 मोठे आकडे पण अर्ध्या भाकरीपेक्षा थोडेच जास्त; 7/10 लहान आकडे पण जवळजवळ पूर्ण भाकरी.', 'A fraction\'s value is not the size of its digits but the share: 125/243 has big digits yet is just over half a bread; 7/10 has small digits yet is almost the whole.'],
    easy: ['सर्वांची ½ शी तुलना करा, मग उरलेल्या जवळच्या दोघांचा तिरकस गुणाकार.', 'Compare each with ½, then cross-multiply the two closest.'],
    trap: ['मोठे आकडे असलेला अपूर्णांक मोठा समजणे.', 'Taking the fraction with the biggest digits as the biggest.'],
    tip: ['दशांश 2 अंकांपर्यंत पुरे; दोन जवळचे दिसले तर तिरकस गुणाकाराने खात्री.', 'Two decimal places are enough; if two are close, cross-multiply to be sure.'],
  }, (q, en, Q) => {
    const f = fracs(Q).slice(0, 4); if (f.length < 4) return null;
    const big = /मोठी|greatest/.test(Q), v = f.map(x => x[0] / x[1]), A = fracs(OT(q, q.answer))[0]; if (!A) return null;
    const ai = f.findIndex(x => x[0] === A[0] && x[1] === A[1]); if (ai < 0) return null;
    const others = f.map((x, i) => i).filter(i => i !== ai), ru = others.reduce((b, i) => (big ? (v[i] > v[b] ? i : b) : (v[i] < v[b] ? i : b)), others[0]);
    const [a, b] = f[ai], [c, d] = f[ru];
    const tempt = others.reduce((x, i) => (big ? (f[i][0] > f[x][0] ? i : x) : (f[i][0] + f[i][1] < f[x][0] + f[x][1] ? i : x)), others[0]);
    return {
      easy: tx(en, `सर्वांत जवळचा स्पर्धक ${c}/${d}. तिरकस गुणाकार: ${a}/${b} व ${c}/${d} → ${a} × ${d} = ${a * d}, ${c} × ${b} = ${c * b} → ${a * d > c * b ? `${a}/${b} मोठा` : `${a}/${b} लहान`} ✔.`, `The closest rival is ${c}/${d}. Cross-multiply ${a}/${b} and ${c}/${d}: ${a} × ${d} = ${a * d}, ${c} × ${b} = ${c * b} → ${a}/${b} is ${a * d > c * b ? 'bigger' : 'smaller'} ✔.`),
      trap: trapOf(q, en, [[`${f[tempt][0]}/${f[tempt][1]}`, big ? `आकडे सर्वांत मोठे म्हणून निवडला, पण किंमत फक्त ≈ ${r2(v[tempt])}` : `आकडे लहान म्हणून निवडला, पण किंमत ≈ ${r2(v[tempt])} — ती सर्वांत लहान नाही`, big ? `picked for having the biggest digits, but it is only ≈ ${r2(v[tempt])}` : `picked for its small digits, but it is ≈ ${r2(v[tempt])} — not the smallest`]]),
    };
  });

  def('m7inverse', {
    idea: ['बेरीज व्यस्त म्हणजे शून्यावर परत आणणारी संख्या (3 पावले पुढे, 3 पावले मागे): चिन्ह बदला. गुणाकार व्यस्त म्हणजे 1 वर परत आणणारी संख्या: अपूर्णांक उलटा करा, चिन्ह तेच ठेवा.', 'The additive inverse brings you back to 0 (3 steps forward, 3 back): change the sign. The multiplicative inverse brings you back to 1: turn the fraction upside down, keep the sign.'],
    easy: ['उलट तपासा: संख्या + बेरीज व्यस्त = 0; संख्या × गुणाकार व्यस्त = 1.', 'Check backwards: number + additive inverse = 0; number × multiplicative inverse = 1.'],
    trap: ['दोन व्यस्तांची अदलाबदल: गुणाकार व्यस्तात चिन्ह बदलणे किंवा बेरीज व्यस्तात अपूर्णांक उलटा करणे.', 'Swapping the two inverses: changing the sign for the multiplicative one, or flipping the fraction for the additive one.'],
    tip: ['"बेरीज" → चिन्ह, "गुणाकार" → उलटा. प्रश्नातील प्रत्येक पायरी वेगळी लिहा.', '"Additive" → sign, "multiplicative" → flip. Write each step of the question separately.'],
  }, (q, en, Q) => {
    const f = fracs(Q);
    if (/या संख्येचा|inverse of −/.test(Q) && f.length) {
      const [p0, d] = f[0], p = Math.abs(p0), mul = /गुणाकार व्यस्त कोणता|multiplicative inverse of/.test(Q);
      return {
        easy: mul ? tx(en, `तपासा: (−${p}/${d}) × (−${d}/${p}) = +1 ✔ — ऋण × ऋण = धन, म्हणून चिन्ह तेच राहते.`, `Check: (−${p}/${d}) × (−${d}/${p}) = +1 ✔ — negative × negative = positive, so the sign stays.`) : tx(en, `तपासा: (−${p}/${d}) + ${p}/${d} = 0 ✔.`, `Check: (−${p}/${d}) + ${p}/${d} = 0 ✔.`),
        trap: mul ? trapOf(q, en, [[`${d}/${p}`, `चिन्ह बदलले — पण (−${p}/${d}) × ${d}/${p} = −1, 1 नाही`, `the sign was changed — but (−${p}/${d}) × ${d}/${p} = −1, not 1`], [`${p}/${d}`, 'हा बेरीज व्यस्त आहे', 'that is the additive inverse']])
          : trapOf(q, en, [[`−${d}/${p}`, 'अपूर्णांक उलटा केला — तो गुणाकार व्यस्त', 'the fraction was flipped — that is the multiplicative inverse'], [`${d}/${p}`, 'उलटा व चिन्ह दोन्ही बदलले — बेरीज व्यस्तात फक्त चिन्ह', 'both flipped and sign-changed — the additive inverse only changes the sign']]),
      };
    }
    if (f.length < 2) return null;
    const [[p, qq], [r, s]] = f, P = fr(qq * s, p * r);
    return {
      easy: tx(en, `${qq}/${p} × ${s}/${r} = ${qq * s}/${p * r}${P !== `${qq * s}/${p * r}` ? ` = ${P}` : ''}; बेरीज व्यस्त = −${P}. तपासा: ${P} + (−${P}) = 0 ✔.`, `${qq}/${p} × ${s}/${r} = ${qq * s}/${p * r}${P !== `${qq * s}/${p * r}` ? ` = ${P}` : ''}; additive inverse = −${P}. Check: ${P} + (−${P}) = 0 ✔.`),
      trap: trapOf(q, en, [[qq * s / (p * r), 'गुणाकार बरोबर, पण शेवटी बेरीज व्यस्त (चिन्ह बदलणे) राहिले', 'the product is right, but the last step — the additive inverse (change the sign) — was skipped'], [-(p * r) / (qq * s), 'मूळ अपूर्णांकच गुणले — आधी दोघांचे गुणाकार व्यस्त (उलटे) करायचे', 'the original fractions were multiplied — first flip both (multiplicative inverses)'], [-(p * s) / (qq * r), 'फक्त एकच अपूर्णांक उलटा केला', 'only one fraction was flipped'], [(p * r) / (qq * s), 'उलटे केले नाहीत आणि चिन्हही बदलले नाही', 'neither flipped nor sign-changed']]),
    };
  });

  // ───────── विभाज्यता ─────────
  def('m7divisible', {
    idea: ['सामाईक विभाजक म्हणजे असे माप, ज्याने प्रत्येक डबा उरले-सुरले न ठेवता पूर्ण रिकामा होतो. एकाही संख्येला भाग गेला नाही तर ते माप बाद.', 'A common divisor is a measuring cup that empties every jar exactly, nothing left over. If it fails for even one number, it is out.'],
    easy: ['सर्वांत लहान संख्येचे अवयव पाडा — उत्तर त्यांपैकीच; मग ते इतरांना तपासा.', 'Factorise the smallest number — the answer is among its factors; then test the others.'],
    trap: ['एक-दोन संख्यांना भाग जातो म्हणून ते उत्तर समजणे — सगळ्यांना जायला हवा.', 'Choosing a divisor because it works for one or two numbers — it must work for all.'],
    tip: ['11 ची कसोटी: एकाआड अंकांच्या बेरजांचा फरक 0 किंवा 11 ची पट. 7 × 11 × 13 = 1001 हेही लक्षात ठेवा.', 'Test for 11: the difference of alternate-digit sums is 0 or a multiple of 11. Remember 7 × 11 × 13 = 1001.'],
  }, (q, en, Q) => {
    const ns = SN(Q).filter(x => x > 20); if (ns.length < 3) return null;
    const base = ansVal(q), sm = Math.min(...ns), opts = wr(q).map(k => [k, optVal(q, k)]);
    const fac = []; let x = sm; for (let p = 2; p * p <= x; p++) while (x % p === 0) { fac.push(p); x /= p; } if (x > 1) fac.push(x);
    const cand = [base, ...opts.map(o => o[1])].filter(d => sm % d === 0);
    let tr = '';
    for (const [k, d] of opts) {
      const ok = ns.filter(n => n % d === 0), bad = ns.find(n => n % d);
      if (ok.length && bad !== undefined) { tr = tx(en, `पर्याय ${k} (${d}) मोहात पाडतो: ${ok[0]} ला ${d} ने भाग जातो, पण ${bad} ला नाही; सर्व संख्यांना भाग जायला हवा.`, `Option ${k} (${d}) is the trap: ${ok[0]} is divisible by ${d}, but ${bad} is not; it must divide every number.`); break; }
    }
    return {
      easy: tx(en, `सर्वांत लहान ${sm} = ${fac.join(' × ')} → पर्यायांपैकी फक्त ${cand.join(', ')} शक्य. ${ns.filter(n => n !== sm).slice(0, 2).map(n => `${n} = ${base} × ${n / base}`).join(', ')} ✔.`, `The smallest, ${sm} = ${fac.join(' × ')} → of the options only ${cand.join(', ')} can work. ${ns.filter(n => n !== sm).slice(0, 2).map(n => `${n} = ${base} × ${n / base}`).join(', ')} ✔.`),
      trap: tr,
    };
  });

  def('m7cycStmt', {
    idea: ['3 सेकंदांनी आणि 4 सेकंदांनी लुकलुकणारे दिवे दर 12 सेकंदांनी एकत्र लुकलुकतात (3 × 4). पण 4 व 6 सेकंदांचे दिवे दर 12 सेकंदांनी एकत्र येतात, 24 नाही — कारण 4 व 6 मध्ये 2 सामाईक आहे.', 'Lights blinking every 3 s and every 4 s blink together every 12 s (3 × 4). But lights of 4 s and 6 s meet every 12 s, not 24 — because 4 and 6 share a 2.'],
    easy: ['प्रत्येक विधानाला एक लहान संख्या लावून पाहा — एका उदाहरणाने विधान खोटे ठरते.', 'Test each statement with one small number — one example is enough to break a statement.'],
    trap: ['सहमूळ नसलेल्या संख्यांचाही गुणाकार घेणे (4 व 6 → 24).', 'Multiplying numbers that are not co-prime (4 and 6 → 24).'],
    tip: ['"a व b ने विभाज्य ⇒ a × b ने विभाज्य" फक्त a, b सहमूळ असतील तेव्हाच.', '"Divisible by a and b ⇒ divisible by a × b" only when a and b are co-prime.'],
  }, (q, en, Q) => {
    const ce = [];
    for (const k of wr(q)) {
      const n = SN(OT(q, k)); let c = null;
      if (n.length >= 3 && n[0] * n[1] === n[2] && gcd(n[0], n[1]) > 1) { const L = lcm(n[0], n[1]); c = [k, tx(en, `${L} ला ${n[0]} व ${n[1]} दोघांनी भाग जातो, पण ${n[2]} ने नाही (${n[0]} व ${n[1]} सहमूळ नाहीत)`, `${L} is divisible by both ${n[0]} and ${n[1]}, but not by ${n[2]} (${n[0]} and ${n[1]} are not co-prime)`), 1]; }
      else if (n.length === 2 && n[1] === 2 * n[0]) c = [k, tx(en, `${n[0]} ला ${n[0]} ने भाग जातो, पण ${n[1]} ने नाही`, `${n[0]} is divisible by ${n[0]}, but not by ${n[1]}`), 0];
      else if (n.length === 2 && n[1] % n[0] === 0) c = [k, tx(en, `${n[0]} ला ${n[0]} ने भाग जातो, पण ${n[1]} ने नाही`, `${n[0]} is divisible by ${n[0]}, but not by ${n[1]}`), 0];
      if (c) ce.push(c);
    }
    if (!ce.length) return null;
    const t = ce.find(c => c[2]) || ce[0];
    return {
      easy: tx(en, `खोटी विधाने उदाहरणाने तोडा: ${ce.map(c => `${c[0]}) ${c[1]}`).join('; ')}.`, `Break the false ones with an example: ${ce.map(c => `${c[0]}) ${c[1]}`).join('; ')}.`),
      trap: tx(en, `पर्याय ${t[0]} मोहात पाडतो: ${t[1]}.`, `Option ${t[0]} is the trap: ${t[1]}.`),
    };
  });

  def('m7lcmOdd', {
    idea: ['89 व 91 सारख्या क्रमवार विषम संख्यांत फरक 2, आणि दोन्ही विषम — त्यामुळे त्यांना 1 शिवाय सामाईक विभाजक नसतो (सहमूळ). म्हणून त्यांचा ल.सा.वि. = त्यांचा गुणाकार.', 'Consecutive odd numbers like 89 and 91 differ by 2 and are both odd — so they share no factor except 1 (co-prime). Their LCM is just their product.'],
    easy: ['ल.सा.वि. चे वर्गमूळ घ्या: ते दोघांच्या मधली सम संख्या; तिच्या एक खाली व एक वर — त्या दोन संख्या.', 'Take the square root of the LCM: it is the even number between the two; one below and one above are the numbers.'],
    trap: ['मोठी विचारली असताना लहान (किंवा उलट) निवडणे.', 'Giving the smaller when the greater is asked (or the other way).'],
    tip: ['एकक-अंक तपासा: 89 × 91 चा एकक-अंक 9 × 1 = 9.', 'Check the units digit: 89 × 91 ends in 9 × 1 = 9.'],
  }, (q, en, Q) => {
    const L = SN(Q).find(x => x > 100); if (!L) return null;
    const s = Math.round(Math.sqrt(L)), n = s - 1; if (n * (n + 2) !== L) return null;
    const big = /मोठी|greater/.test(Q);
    return {
      easy: tx(en, `√${F(L)} ≈ ${s}; ${s}² = ${F(s * s)} आणि ${F(s * s)} − 1 = ${F(L)} ✔ → संख्या ${n} व ${n + 2}. ${big ? 'मोठी' : 'लहान'} = ${big ? n + 2 : n}.`, `√${F(L)} ≈ ${s}; ${s}² = ${F(s * s)} and ${F(s * s)} − 1 = ${F(L)} ✔ → the numbers are ${n} and ${n + 2}. The ${big ? 'greater' : 'smaller'} = ${big ? n + 2 : n}.`),
      trap: trapOf(q, en, [[big ? n : n + 2, `ही ${big ? 'लहान' : 'मोठी'} संख्या — प्रश्न ${big ? 'मोठी' : 'लहान'} विचारतो`, `this is the ${big ? 'smaller' : 'greater'} one — the question asks for the ${big ? 'greater' : 'smaller'}`], [s, `${s} ही मधली सम संख्या — विषम संख्या ${n} व ${n + 2}`, `${s} is the even number in the middle — the odd numbers are ${n} and ${n + 2}`]]),
    };
  });

  // true/false statements about numbers: [test, why मराठी, why English]
  const STMT = [
    [/मूळ संख्या ही नैसर्गिक|prime number is a natural/, 'मूळ संख्या 2, 3, 5, 7 … या सगळ्या 1, 2, 3 … मध्ये येतात — म्हणून खरे.', 'the primes 2, 3, 5, 7 … all lie among 1, 2, 3 … — so it is true.'],
    [/परिमेय संख्या ही वास्तव|rational number is a real/, 'प्रत्येक परिमेय संख्या संख्यारेषेवर दाखवता येते, म्हणून ती वास्तव — खरे.', 'every rational number can be marked on the number line, so it is real — true.'],
    [/जोडमूळ|twin primes/, 'जोडमूळ (उदा. 11 व 13) दोन्ही मूळ, त्यांना 1 शिवाय सामाईक विभाजक नाही — खरे.', 'twin primes (e.g. 11 and 13) are both prime and share no factor but 1 — true.'],
    [/पूर्ण संख्या ही परिमेय|whole number is a rational/, '5 = 5/1 — प्रत्येक पूर्ण संख्या p/q रूपात लिहिता येते — खरे.', '5 = 5/1 — every whole number can be written as p/q — true.'],
    [/सर्वांत लहान मूळ संख्या 2|smallest prime number is 2/, '1 मूळ नाही; 2 ला बरोबर दोन विभाजक (1 व 2) — खरे.', '1 is not prime; 2 has exactly two factors (1 and 2) — true.'],
    [/शून्य ही सम|Zero is an even/, '0 ÷ 2 = 0, बाकी 0 — म्हणून 0 सम — खरे.', '0 ÷ 2 = 0, remainder 0 — so 0 is even — true.'],
    [/एकमेव सम मूळ|only even prime/, 'इतर प्रत्येक सम संख्येला 1, 2 व ती स्वतः असे किमान तीन विभाजक — म्हणून 2 एकटीच सम मूळ — खरे.', 'every other even number has at least three factors (1, 2 and itself) — so 2 is the only even prime — true.'],
    [/क्रमवार नैसर्गिक|consecutive natural/, 'लगतच्या संख्यांचा फरक 1; दोघांना भाग जाणाऱ्या संख्येने 1 लाही भाग जायला हवा — म्हणून फक्त 1 (उदा. 8 व 9) — खरे.', 'consecutive numbers differ by 1; a common factor would have to divide 1 — so only 1 (e.g. 8 and 9) — true.'],
    [/धन, ऋण पूर्णांक व शून्य|positive integers, negative integers and zero/, 'पूर्णांक = … −2, −1, 0, 1, 2 … — धन, ऋण आणि शून्य — खरे.', 'integers = … −2, −1, 0, 1, 2 … — positive, negative and zero — true.'],
    [/दोन मूळ संख्यांची बेरीज|sum of any two prime/, '2 + 3 = 5 विषम — एका उदाहरणाने विधान खोटे.', '2 + 3 = 5 is odd — one example makes it false.'],
    [/वर्गमुळे परिमेय|not perfect squares are rational/, '√2 = 1.41421… संपत नाही आणि आवर्तही होत नाही — ती अपरिमेय; विधान खोटे.', '√2 = 1.41421… never ends and never repeats — it is irrational; false.'],
    [/^"?1 ही मूळ|1 is a prime/, 'मूळ संख्येला बरोबर दोन विभाजक हवेत; 1 ला एकच (1) — खोटे.', 'a prime needs exactly two factors; 1 has only one — false.'],
    [/परिमेय संख्या ही पूर्णांक|rational number is an integer/, '1/2 परिमेय आहे पण पूर्णांक नाही — खोटे.', '1/2 is rational but not an integer — false.'],
    [/विषम संख्यांचा गुणाकार सम|two odd numbers is even/, '3 × 5 = 15 विषम — विषम × विषम = विषम; खोटे.', '3 × 5 = 15 is odd — odd × odd = odd; false.'],
    [/सम संख्या ही संयुक्त|even number is a composite/, '2 सम आहे पण मूळ — खोटे.', '2 is even but prime — false.'],
    [/शून्य ही नैसर्गिक|Zero is a natural/, 'नैसर्गिक संख्या 1 पासून; 0 पूर्ण संख्या आहे — खोटे.', 'natural numbers start at 1; 0 is a whole number — false.'],
    [/3 व 4 ने विभाज्य.*8|divisible by 3 and 4 are divisible by 8/, '12 ला 3 व 4 ने भाग जातो पण 8 ने नाही — खोटे (3 × 4 = 12 ने विभाज्य असते).', '12 is divisible by 3 and 4 but not by 8 — false (it is divisible by 3 × 4 = 12).'],
    // रेषा, त्रिकोण
    [/रेषाखंडाला एकच मध्यबिंदू|segment has only one midpoint/, 'रेषाखंडाला दोन टोके, म्हणून लांबी ठरलेली आणि नेमका एकच मध्य — खरे.', 'a segment has two ends, so a fixed length and exactly one middle — true.'],
    [/जीवेला एक मध्यबिंदू|chord of a circle has one midpoint/, 'जीवा हा रेषाखंडच — दोन टोके, एक मध्य — खरे.', 'a chord is a segment — two ends, one middle — true.'],
    [/लंबदुभाजक त्याच्या मध्यबिंदूतून|bisector of a line segment passes through its midpoint/, 'दुभाजक म्हणजे दोन समान भाग करणारी रेषा — ती मध्यातूनच जाते — खरे.', 'a bisector cuts into two equal parts — so it passes through the middle — true.'],
    [/लंबदुभाजकांचा एकसंपाती|perpendicular bisectors of a triangle are concurrent/, 'तिन्ही लंबदुभाजक एकाच बिंदूत (परिकेंद्र) मिळतात — खरे.', 'the three perpendicular bisectors meet at one point (the circumcentre) — true.'],
    [/कोनांच्या मापांची बेरीज 180|angles of a triangle is 180/, 'त्रिकोणाचे तिन्ही कोपरे फाडून एका रेषेवर ठेवले तर सरळ कोन (180°) होतो — खरे.', 'tear off the three corners and put them on a line — they make a straight angle (180°) — true.'],
    [/कोणत्याही दोन बाजूंची बेरीज|sum of any two sides/, 'सरळ रस्ता सर्वांत छोटा; दोन बाजूंनी वळसा घातला तर अंतर जास्तच — खरे.', 'the straight road is shortest; going round by two sides is always longer — true.'],
    [/एकच प्रतल|Only one plane/, 'रेषा व तिच्याबाहेरचा बिंदू मिळून एकच सपाट पृष्ठ (प्रतल) ठरते — खरे.', 'a line and a point outside it fix exactly one flat surface (plane) — true.'],
    [/एकाच बिंदूत छेदतात|intersect each other in only one point/, 'दोन बिंदूंत छेदल्या तर दोन्ही एकच रेषा होतील — म्हणून एकच बिंदू — खरे.', 'if they met at two points they would be the same line — so only one point — true.'],
    [/किरणाला एक मध्यबिंदू|ray has a midpoint/, 'किरणाला एकच टोक, दुसरी बाजू अमर्याद — मध्य ठरत नाही; खोटे.', 'a ray has one end and goes on for ever — no middle; false.'],
    [/रेषेला एक मध्यबिंदू|line has a midpoint/, 'रेषेला दोन्ही बाजूंनी अंत नाही — मध्य नाही; खोटे.', 'a line has no end on either side — no middle; false.'],
    [/कोनदुभाजक एकसंपाती नसतात|angle bisectors of a triangle are not concurrent/, 'तिन्ही कोनदुभाजक अंतर्केंद्रात मिळतात, म्हणजे एकसंपाती असतात — विधान खोटे.', 'the three angle bisectors meet at the incentre, so they are concurrent — the statement is false.'],
    [/दोन लहान बाजूंची बेरीज मोठ्या बाजूपेक्षा लहान|two smaller sides is less than/, 'उलट: कोणत्याही दोन बाजूंची बेरीज तिसरीपेक्षा मोठीच — खोटे.', 'the opposite is true: any two sides together are longer than the third — false.'],
    [/एका बिंदूतून एकच रेषा|Only one line can be drawn through a point/, 'एका बिंदूतून अगणित रेषा काढता येतात; दोन बिंदूंतून मात्र एकच — खोटे.', 'countless lines pass through one point; only through two points is there just one — false.'],
    [/आयताचे कर्ण परस्परांना लंब|diagonals of a rectangle are perpendicular/, 'आयताचे कर्ण समान व एकमेकांना दुभागणारे, पण लंब फक्त चौरसात — खोटे.', 'a rectangle\'s diagonals are equal and bisect each other, but are perpendicular only in a square — false.'],
  ];
  const whyOf = (q, k, en) => { const s = OT(q, k), r = STMT.find(x => x[0].test(s)); return r ? tx(en, r[1], r[2]) : ''; };
  const stmtTeach = (q, en, Q) => {
    const wantFalse = /चुकीचे|false/.test(Q), wa = whyOf(q, q.answer, en); if (!wa) return null;
    const steps = [tx(en, `पर्याय ${q.answer}: ${wa}`, `Option ${q.answer}: ${wa}`)];
    for (const k of wr(q)) { const w = whyOf(q, k, en); if (w) steps.push(tx(en, `पर्याय ${k}: ${w}`, `Option ${k}: ${w}`)); }
    const t = wr(q).find(k => whyOf(q, k, en));
    return {
      steps,
      trap: t ? tx(en, `पर्याय ${t} ("${String(q.options[t]).trim()}") ${wantFalse ? 'खरा आहे, म्हणून चुकीचे विधान म्हणून चालत नाही' : 'खोटा आहे'}: ${whyOf(q, t, en)}`, `Option ${t} ("${String(q.options[t]).trim()}") ${wantFalse ? 'is true, so it cannot be the false statement' : 'is false'}: ${whyOf(q, t, en)}`) : '',
    };
  };
  def('m7stmt', {
    idea: ['विधान "नेहमी" खरे असावे लागते. खोटे ठरवायला एकच उलटे उदाहरण पुरे — उदा. "प्रत्येक सम संख्या संयुक्त" हे 2 मुळे खोटे.', 'A statement must be true ALWAYS. One counter-example is enough to make it false — e.g. "every even number is composite" fails because of 2.'],
    easy: ['प्रत्येक विधानाला 0, 1, 2 सारख्या लहान संख्या लावून पाहा — बहुतेक खोटी विधाने इथेच तुटतात.', 'Try small numbers like 0, 1, 2 on each statement — most false statements break right there.'],
    trap: ['"अचूक" की "चुकीचे" विचारले ते नीट न वाचणे.', 'Not reading whether the TRUE or the FALSE statement is asked.'],
    tip: ['1 मूळ नाही, 0 नैसर्गिक नाही, 2 एकमेव सम मूळ — हे तीन नियम बहुतेक प्रश्न सोडवतात.', '1 is not prime, 0 is not natural, 2 is the only even prime — these three solve most such questions.'],
  }, stmtTeach);
  def('m7lineStmt', {
    idea: ['रेषाखंडाला दोन टोके (मोजता येतो), किरणाला एक टोक, रेषेला एकही नाही. मध्यबिंदू फक्त मोजता येणाऱ्या रेषाखंडालाच.', 'A segment has two ends (it can be measured), a ray one end, a line none. Only something that can be measured — a segment — has a midpoint.'],
    easy: ['प्रत्येक विधानाचे मनात चित्र काढा: किरण/रेषा अमर्याद, त्रिकोणाच्या दोन बाजू तिसरीपेक्षा मोठ्या.', 'Draw each statement in your mind: rays and lines go on for ever; two sides of a triangle beat the third.'],
    trap: ['"अचूक" की "चुकीचे" विचारले ते नीट न वाचणे.', 'Not reading whether the TRUE or the FALSE statement is asked.'],
    tip: ['एकसंपाती: त्रिकोणाचे लंबदुभाजक (परिकेंद्र), कोनदुभाजक (अंतर्केंद्र), मध्यगा, शिरोलंब — सगळे एकसंपाती.', 'Concurrent: a triangle\'s perpendicular bisectors (circumcentre), angle bisectors (incentre), medians, altitudes — all are concurrent.'],
  }, stmtTeach);

  // ───────── घातांक व वर्गमूळ ─────────
  def('m7index', {
    idea: ['घातांक म्हणजे पुन्हा पुन्हा गुणाकार: 2⁵ = 2 × 2 × 2 × 2 × 2. पाया सारखा असेल तर गुणाकारात घात मिळवा, भागाकारात वजा करा — जणू 2 चे ठोकळे मोजणे. घात 1/2 म्हणजे वर्गमूळ, 1/3 म्हणजे घनमूळ.', 'A power is repeated multiplication: 2⁵ = 2 × 2 × 2 × 2 × 2. With the same base, add the powers when multiplying and subtract when dividing — like counting 2-blocks. Power 1/2 means square root, 1/3 cube root.'],
    easy: ['सगळ्या संख्या एकाच पायात लिहा (4 = 2², 8 = 2³), मग फक्त घात मोजा.', 'Write every number with the same base (4 = 2², 8 = 2³), then just count powers.'],
    trap: ['(aᵐ)ⁿ मध्ये घात मिळवणे — तिथे गुणायचे असतात.', 'Adding the powers in (aᵐ)ⁿ — there they multiply.'],
    tip: ['पर्याय ठेवून उलट तपासा — घातांकाच्या प्रश्नात हे सर्वांत सुरक्षित.', 'Put an option back and check — the safest way with powers.'],
  }, (q, en, Q) => {
    let m = Q.match(/\(2\^(\d+)\)\^(\d+) ÷ \(2\^(\d+) × 4\^(\d+)\)/);
    if (m) {
      const [a, b, p, c] = m.slice(1).map(Number), e = a * b - p - 2 * c;
      return {
        easy: tx(en, `सगळे 2 चे घात: 2^${a * b} ÷ (2^${p} × 2^${2 * c}) = 2^(${a * b} − ${p} − ${2 * c}) = 2^${e} = ${2 ** e}.`, `All powers of 2: 2^${a * b} ÷ (2^${p} × 2^${2 * c}) = 2^(${a * b} − ${p} − ${2 * c}) = 2^${e} = ${2 ** e}.`),
        trap: trapOf(q, en, [[2 ** (a * b - p - c), `4^${c} ला 2^${c} समजले — 4 = 2², म्हणून 4^${c} = 2^${2 * c}`, `4^${c} was taken as 2^${c} — 4 = 2², so 4^${c} = 2^${2 * c}`], [2 ** (a + b - p - 2 * c), `(2^${a})^${b} चे घात मिळवले — ते गुणायचे: 2^${a * b}`, `the powers of (2^${a})^${b} were added — they multiply: 2^${a * b}`]]),
      };
    }
    m = Q.match(/(\d)\^x \+ \1\^\(x\+1\) = ([\d,]+)/);
    if (m) {
      const b = +m[1], s = +m[2].replace(/,/g, ''), bx = s / (1 + b), x = Math.round(Math.log(bx) / Math.log(b));
      if (b ** x !== bx) return null;
      return {
        easy: tx(en, `${b}^x + ${b}^(x+1) = ${b}^x × (1 + ${b}) → ${b}^x = ${F(s)} ÷ ${1 + b} = ${bx} = ${b}^${x}. तपासा: ${b ** x} + ${b ** (x + 1)} = ${F(s)} ✔.`, `${b}^x + ${b}^(x+1) = ${b}^x × (1 + ${b}) → ${b}^x = ${F(s)} ÷ ${1 + b} = ${bx} = ${b}^${x}. Check: ${b ** x} + ${b ** (x + 1)} = ${F(s)} ✔.`),
        trap: trapOf(q, en, [[x + 1, `x = ${x + 1} ठेवले तर ${b ** (x + 1)} + ${b ** (x + 2)} = ${F(b ** (x + 1) * (1 + b))} ≠ ${F(s)} — ${F(s)} च्या जवळचा ${b} चा घात पाहून अंदाज केला`, `x = ${x + 1} gives ${b ** (x + 1)} + ${b ** (x + 2)} = ${F(b ** (x + 1) * (1 + b))} ≠ ${F(s)} — a guess from the power of ${b} near ${F(s)}`], [2 * x, `x = ${2 * x} खूप मोठे — ${b}^x व ${b}^(x+1) यांचे घात मिळवू नका`, `x = ${2 * x} is far too big — do not add the powers of ${b}^x and ${b}^(x+1)`]]),
      };
    }
    m = Q.match(/(\d+)\^\(1\/3\) × (\d+)\^\(1\/2\)/); if (!m) return null;
    const A = +m[1], B = +m[2], ca = Math.round(Math.cbrt(A)), sb = Math.round(Math.sqrt(B));
    return {
      easy: tx(en, `${A}^(1/3) = ∛${A} = ${ca} (${ca} × ${ca} × ${ca} = ${A}); ${B}^(1/2) = √${B} = ${sb}; ${ca} × ${sb} = ${ca * sb}.`, `${A}^(1/3) = ∛${A} = ${ca} (${ca} × ${ca} × ${ca} = ${A}); ${B}^(1/2) = √${B} = ${sb}; ${ca} × ${sb} = ${ca * sb}.`),
      trap: trapOf(q, en, [[ca + sb, 'मुळे मिळवली — चिन्ह × आहे', 'the roots were added — the sign is ×'], [A + B, 'घात 1/3, 1/2 विसरून संख्याच मिळवल्या', 'the powers 1/3 and 1/2 were ignored and the numbers added'], [ca * B, `${B} चे वर्गमूळ घ्यायचे राहिले`, `the square root of ${B} was not taken`]]),
    };
  });

  def('m7nested', {
    idea: ['1 × 2 × 3 × 4 + 1 = 25 = 5², 2 × 3 × 4 × 5 + 1 = 121 = 11² — चार क्रमवार संख्यांचा गुणाकार + 1 नेहमी पूर्ण वर्ग. त्याचे मूळ n(n+3) आणि (n+1)(n+2) यांच्या बरोबर मधली संख्या.', '1 × 2 × 3 × 4 + 1 = 25 = 5², 2 × 3 × 4 × 5 + 1 = 121 = 11² — four consecutive numbers multiplied, plus 1, is always a perfect square. Its root is the number exactly between n(n+3) and (n+1)(n+2).'],
    easy: ['बाहेरच्या जोडीचा गुणाकार n(n+3) काढा आणि त्यात 1 मिळवा.', 'Multiply the outer pair n(n+3) and add 1.'],
    trap: ['शेवटचा + 1 विसरणे.', 'Forgetting the final + 1.'],
    tip: ['गुणाकार करत बसू नका — n² + 3n + 1 थेट.', 'Do not multiply it all out — n² + 3n + 1 directly.'],
  }, (q, en, Q) => {
    const n = SN(Q)[0]; if (!n) return null;
    const X = n * (n + 3);
    return {
      easy: tx(en, `बाहेरची जोडी ${n} × ${n + 3} = ${X}, आतली जोडी ${n + 1} × ${n + 2} = ${X + 2}. उत्तर त्यांच्या बरोबर मधे: ${X + 1}.`, `Outer pair ${n} × ${n + 3} = ${X}, inner pair ${n + 1} × ${n + 2} = ${X + 2}. The answer sits exactly between: ${X + 1}.`),
      trap: trapOf(q, en, [[X, `हा ${n} × ${n + 3} — शेवटचा + 1 विसरला`, `this is ${n} × ${n + 3} — the final + 1 was forgotten`], [X + 2, `हा आतल्या जोडीचा गुणाकार ${n + 1} × ${n + 2} — उत्तर एकने कमी`, `this is the inner pair ${n + 1} × ${n + 2} — the answer is one less`]]),
    };
  });

  def('m7sqFrac', {
    idea: ['a² − b² = (a + b)(a − b): 10 × 10 च्या चौरसातून 3 × 3 कापला तर उरलेला भाग 13 × 7 च्या आयतात बसतो. म्हणून 103 × 97 = 100² − 3², आणि A² − 1 = (A − 1)(A + 1).', 'a² − b² = (a + b)(a − b): cut a 3 × 3 square from a 10 × 10 square and the rest fits a 13 × 7 rectangle. So 103 × 97 = 100² − 3², and A² − 1 = (A − 1)(A + 1).'],
    easy: ['मोठी संख्या ओळखीच्या वर्गात लिहा (उदा. 144 = 12²) — मग कंस रद्द होतात.', 'Write the big number as a known square (e.g. 144 = 12²) — then brackets cancel.'],
    trap: ['(a + b)(a − b) = a² + b² असे चिन्ह चुकवणे.', 'Writing (a + b)(a − b) = a² + b² — the sign goes wrong.'],
    tip: ['भागाकारात जो कंस खाली आहे तो रद्द होतो; उरलेला कंस म्हणजे उत्तर.', 'In the division, the bracket below cancels; the other bracket is the answer.'],
  }, (q, en, Q) => {
    let m = Q.match(/\((\d+)² − 1\) ÷ \((\d+)² ([−+]) 1\)/);
    if (m) {
      const A = +m[1], b = +m[2], minus = m[3] === '−', ans = minus ? b * b + 1 : b * b - 1;
      return {
        easy: tx(en, `${A} = ${b}², म्हणून ${A}² − 1 = (${b}² − 1)(${b}² + 1) = ${b * b - 1} × ${b * b + 1}. ${minus ? `${b * b - 1}` : `${b * b + 1}`} ने भागले → ${ans}.`, `${A} = ${b}², so ${A}² − 1 = (${b}² − 1)(${b}² + 1) = ${b * b - 1} × ${b * b + 1}. Divide by ${minus ? b * b - 1 : b * b + 1} → ${ans}.`),
        trap: trapOf(q, en, [[minus ? b * b - 1 : b * b + 1, 'भागलेला कंसच उत्तर म्हणून घेतला — तो रद्द होतो, दुसरा कंस उरतो', 'the bracket you divide by was taken as the answer — it cancels; the other one remains'], [b * b, '± 1 विसरले', 'the ± 1 was forgotten']]),
      };
    }
    m = Q.match(/^(\d+) × (\d+) = \?/); if (!m) return null;
    const x = +m[1], y = +m[2], a = (x + y) / 2, b = (x - y) / 2;
    return {
      easy: tx(en, `मधली गोल संख्या ${a}: ${x} × ${y} = (${a} + ${b})(${a} − ${b}) = ${a * a} − ${b * b} = ${F(x * y)}.`, `The round number in the middle is ${a}: ${x} × ${y} = (${a} + ${b})(${a} − ${b}) = ${a * a} − ${b * b} = ${F(x * y)}.`),
      trap: trapOf(q, en, [[a * a + b * b, `${a}² + ${b}² केले — (a + b)(a − b) = a² − b², मधे वजा`, `${a}² + ${b}² was used — (a + b)(a − b) = a² − b², a minus in the middle`]]),
    };
  });

  // ───────── बैजिक राशी ─────────
  def('m7identity', {
    idea: ['(a + b)² म्हणजे a + b बाजूचा चौरस: त्यात a² चा चौरस, b² चा चौरस आणि ab चे दोन आयत — म्हणून 2ab. (a − b)² मध्ये ते दोन आयत वजा होतात.', '(a + b)² is a square of side a + b: inside it an a² square, a b² square and two ab rectangles — hence 2ab. In (a − b)² those two rectangles are taken away.'],
    easy: ['x = 1, y = 1 ठेवून तपासा: प्रश्नाची किंमत आणि पर्यायाची किंमत सारखी आली पाहिजे.', 'Check with x = 1, y = 1: the question and the right option must give the same value.'],
    trap: ['मधल्या पदातील 2 विसरणे किंवा (a − b)² = a² − b² लिहिणे.', 'Forgetting the 2 in the middle term, or writing (a − b)² = a² − b².'],
    tip: ['(a + b)² + (a − b)² = 2(a² + b²); (a + b)² − (a − b)² = 4ab — विस्तार न करता उत्तर.', '(a + b)² + (a − b)² = 2(a² + b²); (a + b)² − (a − b)² = 4ab — answer without expanding.'],
  }, (q, en, Q) => {
    const m = Q.match(/\((\d+)([a-z]) ([−+]) (\d+)([a-z])\)²/); if (!m) return null;
    const a = +m[1], x = m[2], b = +m[4], y = m[5];
    if (/\)² \+ \(/.test(Q)) {
      return {
        easy: tx(en, `x = y = 1: (${a + b})² + (${a - b})² = ${(a + b) ** 2} + ${(a - b) ** 2} = ${(a + b) ** 2 + (a - b) ** 2}; उत्तर ${2 * a * a} + ${2 * b * b} = ${2 * a * a + 2 * b * b} ✔.`, `x = y = 1: (${a + b})² + (${a - b})² = ${(a + b) ** 2} + ${(a - b) ** 2} = ${(a + b) ** 2 + (a - b) ** 2}; the answer ${2 * a * a} + ${2 * b * b} = ${2 * a * a + 2 * b * b} ✔.`),
        trap: trapOf(q, en, [[`${4 * a * b}${x}${y}`, 'हे वजाबाकीचे उत्तर (4ab) — इथे बेरीज: ± 2ab रद्द होतात, a² व b² दोनदा येतात', 'this is the answer for the difference (4ab) — here it is a sum: the ± 2ab cancel and a², b² come twice'], [`${a * a}${x}² + ${b * b}${y}²`, '2 ने गुणायचे विसरले — दोन्ही कंसांत a² व b² आहेत', 'the 2 was forgotten — a² and b² come from both brackets']]),
      };
    }
    if (/\)² − \(/.test(Q)) {
      return {
        easy: tx(en, `x = y = 1: (${a + b})² − (${a - b})² = ${(a + b) ** 2} − ${(a - b) ** 2} = ${(a + b) ** 2 - (a - b) ** 2} = 4 × ${a} × ${b} ✔.`, `x = y = 1: (${a + b})² − (${a - b})² = ${(a + b) ** 2} − ${(a - b) ** 2} = ${(a + b) ** 2 - (a - b) ** 2} = 4 × ${a} × ${b} ✔.`),
        trap: trapOf(q, en, [[`${2 * a * b}${x}${y}`, '+2ab − (−2ab) = 4ab; एकच 2ab घेतला', '+2ab − (−2ab) = 4ab; only one 2ab was taken'], [`${2 * a * a}${x}² + ${2 * b * b}${y}²`, 'हे बेरजेचे उत्तर — इथे वजाबाकीत a² व b² रद्द होतात', 'this is the answer for the sum — in the difference a² and b² cancel'], ['0', 'दोन्ही वर्ग सारखेच वाटले — पण मधल्या पदांची चिन्हे वेगळी', 'the two squares looked the same — but their middle terms have opposite signs']]),
      };
    }
    const val = a * a - 2 * a * b + b * b;
    return {
      easy: tx(en, `x = y = 1 ठेवा: (${a} − ${b})² = ${(a - b) ** 2}. उत्तर: ${a * a} − ${2 * a * b} + ${b * b} = ${val} ✔. चिन्ह + केले तर ${a * a + 2 * a * b + b * b} येते — चूक.`, `Put x = y = 1: (${a} − ${b})² = ${(a - b) ** 2}. The answer: ${a * a} − ${2 * a * b} + ${b * b} = ${val} ✔. With + it would be ${a * a + 2 * a * b + b * b} — wrong.`),
      trap: trapOf(q, en, [[`${a * a}${x}² + ${2 * a * b}${x}${y} + ${b * b}${y}²`, '(a − b)² मध्ये मधले पद ऋण: −2ab', 'in (a − b)² the middle term is negative: −2ab'], [`${a * a}${x}² − ${a * b}${x}${y} + ${b * b}${y}²`, `मधल्या पदातील 2 विसरले: 2 × ${a}${x} × ${b}${y} = ${2 * a * b}${x}${y}`, `the 2 of the middle term was forgotten: 2 × ${a}${x} × ${b}${y} = ${2 * a * b}${x}${y}`], [`${a * a}${x}² − ${b * b}${y}²`, '(a − b)² ≠ a² − b² — मधले पद हरवले', '(a − b)² ≠ a² − b² — the middle term is missing']]),
    };
  });

  def('m7factor', {
    idea: ['अवयव पाडणे म्हणजे गुणाकार उलटा करणे: क्षेत्रफळ दिले आहे, त्या आयताची लांबी व रुंदी शोधा. ओळखीचे नमुने: a² − b² = (a + b)(a − b), a³ − b³ = (a − b)(a² + ab + b²).', 'Factorising is multiplication backwards: the area is given, find the length and breadth of the rectangle. Known patterns: a² − b² = (a + b)(a − b), a³ − b³ = (a − b)(a² + ab + b²).'],
    easy: ['पर्याय उलट गुणून पाहा — प्रश्नातली राशी परत आली तर तेच उत्तर.', 'Multiply an option back — if the question\'s expression returns, that is the answer.'],
    trap: ['चिन्हांची अदलाबदल — मधल्या पदाचे चिन्ह तपासा.', 'Swapping signs — check the sign of the middle term.'],
    tip: ['त्रिपदीत: गुणाकार = शेवटचे पद, बेरीज = मधल्या पदाचा सहगुणक.', 'For a trinomial: product = last term, sum = coefficient of the middle term.'],
  }, (q, en, Q) => {
    let m = Q.match(/\(([a-z]) \+ (\d+)\)\(\1 − \2\)/);
    if (m) {
      const x = m[1], k = +m[2];
      return {
        easy: tx(en, `${x} = 10 ठेवा: (10 + ${k})(10 − ${k}) = ${(10 + k) * (10 - k)} = 100 − ${k * k} ✔ → ${x}² − ${k * k}.`, `Put ${x} = 10: (10 + ${k})(10 − ${k}) = ${(10 + k) * (10 - k)} = 100 − ${k * k} ✔ → ${x}² − ${k * k}.`),
        trap: trapOf(q, en, [[`${x}² + ${k * k}`, `+${k}${x} व −${k}${x} रद्द होतात, पण शेवटचे पद +${k} × −${k} = −${k * k}`, `+${k}${x} and −${k}${x} cancel, but the last term is +${k} × −${k} = −${k * k}`], [`${x}² − ${k}`, `${k} चा वर्ग घ्यायचा राहिला: ${k}² = ${k * k}`, `${k} was not squared: ${k}² = ${k * k}`]]),
      };
    }
    m = Q.match(/(\d+)([a-z])² − \(1\/(\d+)\)([a-z])²/);
    if (m) {
      const aa = +m[1], x = m[2], dd = +m[3], y = m[4], a = Math.round(Math.sqrt(aa)), d = Math.round(Math.sqrt(dd));
      return {
        easy: tx(en, `दोन्ही पदे वर्ग: ${aa}${x}² = (${a}${x})², (1/${dd})${y}² = (${y}/${d})² → (${a}${x} + ${y}/${d})(${a}${x} − ${y}/${d}).`, `Both terms are squares: ${aa}${x}² = (${a}${x})², (1/${dd})${y}² = (${y}/${d})² → (${a}${x} + ${y}/${d})(${a}${x} − ${y}/${d}).`),
        trap: trapOf(q, en, [[`(${aa}${x} + ${y}/${d})(${aa}${x} − ${y}/${d})`, `${aa} चे वर्गमूळ घ्यायचे राहिले — ${a}`, `the square root of ${aa} was not taken — ${a}`], [`(${a}${x} + ${y}/${dd})(${a}${x} − ${y}/${dd})`, `1/${dd} चे वर्गमूळ 1/${d}`, `the square root of 1/${dd} is 1/${d}`], [`(${a}${x} + ${d}${y})(${a}${x} − ${d}${y})`, `1/${d} चा ${d} झाला — अपूर्णांक उलटा केला`, `1/${d} became ${d} — the fraction was flipped`], [`(${a}${x} − ${y}/${d})(${a}${x} − ${y}/${d})`, 'दोन्ही कंसांत − ठेवले — हे (p − q)² आहे', 'both brackets got − — that is (p − q)²']]),
      };
    }
    if (/³/.test(Q)) {
      const A = String(q.options[q.answer]).trim(), first = dg(A).match(/^\([^)]*\)/)?.[0];
      return {
        easy: tx(en, 'नमुना: a³ − b³ = (a − b)(a² + ab + b²) — पहिल्या कंसात तेच चिन्ह (−), दुसऱ्यात मधले पद + आणि शेवट नेहमी +.', 'Pattern: a³ − b³ = (a − b)(a² + ab + b²) — the first bracket keeps the sign (−), the second has + in the middle and + at the end.'),
        trap: trapOf(q, en, [[t => !!first && t.startsWith(first) && /\(.*\)\(.*−/.test(t), 'पहिला कंस बरोबर, पण दुसऱ्या कंसात मधले पद − लिहिले — a³ − b³ मध्ये ते +ab', 'the first bracket is right, but the middle term of the second bracket got − — for a³ − b³ it is +ab'], [t => !!first && !t.startsWith(first) && /^\([a-z] \+/.test(t), 'हा a³ + b³ चा नमुना — इथे वजाबाकी आहे', 'that is the pattern of a³ + b³ — here it is a difference'], [t => !!first && t.startsWith(first), 'मधल्या पदात 2 आले — a³ − b³ च्या दुसऱ्या कंसात फक्त ab, 2ab नाही', 'a 2 crept into the middle term — the second bracket of a³ − b³ has just ab, not 2ab']]),
      };
    }
    const am = dg(q.options[q.answer]).match(/^\((.+?) \+ (\d+)\)\(\1 − (\d+)\)$/); if (!am) return null;
    const z = am[1], p = +am[2], r = +am[3];
    return {
      easy: tx(en, `गुणाकार ${p} × (−${r}) = −${p * r} आणि बेरीज ${p} + (−${r}) = ${p - r} — प्रश्नाशी जुळतात ✔.`, `Product ${p} × (−${r}) = −${p * r} and sum ${p} + (−${r}) = ${p - r} — they match the question ✔.`),
      trap: trapOf(q, en, [[`(${z} − ${p})(${z} + ${r})`, `चिन्हे उलटी: (−${p}) + ${r} = ${r - p}, पण मधल्या पदाचा सहगुणक ${p - r} हवा`, `the signs are reversed: (−${p}) + ${r} = ${r - p}, but the middle coefficient must be ${p - r}`], [`(${z} − ${p})(${z} − ${r})`, `दोन्ही ऋण घेतले — मग गुणाकार +${p * r} होतो, पण शेवटचे पद −${p * r}`, `both taken negative — the product becomes +${p * r}, but the last term is −${p * r}`], [`(${z} + ${p})(${z} + ${r})`, 'दोन्ही धन घेतले — शेवटचे पद ऋण असताना हे शक्य नाही', 'both taken positive — impossible when the last term is negative']]),
    };
  });

  def('m7perfect', {
    idea: ['पूर्ण वर्ग म्हणजे फरशा मांडून पूर्ण चौरस: a² चा चौरस आणि b² चा चौरस ठेवले की कोपऱ्यात ab चे दोन आयत रिकामे राहतात — ते 2ab भरले की चौरस पूर्ण.', 'A perfect square is tiles laid out as a full square: put an a² square and a b² square, and two ab rectangles stay empty in the corners — fill those 2ab and the square is complete.'],
    easy: ['मधले पद = 2 × √पहिले × √दुसरे.', 'Middle term = 2 × √first × √second.'],
    trap: ['मधल्या पदातील 2 विसरणे.', 'Forgetting the 2 of the middle term.'],
    tip: ['पहिल्या व शेवटच्या पदाचे वर्गमूळ आधी लिहा.', 'Write the square roots of the first and last terms first.'],
  }, (q, en, Q) => {
    let m = Q.match(/(\d+)x² \+ (\d+)y²/);
    if (m) {
      const a = Math.round(Math.sqrt(+m[1])), b = Math.round(Math.sqrt(+m[2]));
      return {
        easy: tx(en, `√${m[1]}x² = ${a}x, √${m[2]}y² = ${b}y → 2 × ${a}x × ${b}y = ${2 * a * b}xy. तपासा: (${a}x + ${b}y)² = ${m[1]}x² + ${2 * a * b}xy + ${m[2]}y² ✔.`, `√${m[1]}x² = ${a}x, √${m[2]}y² = ${b}y → 2 × ${a}x × ${b}y = ${2 * a * b}xy. Check: (${a}x + ${b}y)² = ${m[1]}x² + ${2 * a * b}xy + ${m[2]}y² ✔.`),
        trap: trapOf(q, en, [[`${a * b}xy`, `${a} × ${b} = ${a * b} — 2 ने गुणायचे राहिले`, `${a} × ${b} = ${a * b} — the × 2 was forgotten`], [`${4 * a * b}xy`, '2 ऐवजी 4 ने गुणले', 'multiplied by 4 instead of 2'], [`${a * a + b * b}xy`, 'वर्गांची बेरीज घेतली — मधले पद 2ab', 'the squares were added — the middle term is 2ab']]),
      };
    }
    m = Q.match(/x² − (\d+)xy \+ (\d+)y²/); if (!m) return null;
    const a = +m[1] / 2;
    return {
      easy: tx(en, `${m[2]}y² = (${a}y)² आणि मधले पद −2 × x × ${a}y = −${m[1]}xy ✔ → (x − ${a}y)².`, `${m[2]}y² = (${a}y)² and the middle term −2 × x × ${a}y = −${m[1]}xy ✔ → (x − ${a}y)².`),
      trap: trapOf(q, en, [[`(x + ${a}y)(x − ${a}y)`, `हे x² − ${a * a}y² देते — मधले पद नाहीसे होते`, `that gives x² − ${a * a}y² — the middle term vanishes`], [`(x + ${a}y)(x + ${a}y)`, 'मधले पद ऋण आहे, म्हणून दोन्ही कंसांत −', 'the middle term is negative, so both brackets have −']]),
    };
  });

  def('m7polyDeg', {
    idea: ['बहुपदीची कोटी म्हणजे सर्वांत मोठा घात. सहगुणक रूप म्हणजे हजेरीपट: सर्वोच्च घातापासून x⁰ पर्यंत प्रत्येक घाताला एक जागा — जे पद नाही त्याच्या जागी 0.', 'The degree is the highest power. The coefficient form is a register: one seat for every power from the highest down to x⁰ — a missing term gets 0.'],
    easy: ['गुणाकाराच्या कोटीसाठी फक्त दोन्ही कंसांतली सर्वांत मोठी पदे गुणा.', 'For the degree of a product, multiply only the highest terms of the two brackets.'],
    trap: ['कोटी गुणणे (xᵐ × xⁿ = xᵐⁿ नव्हे, xᵐ⁺ⁿ), किंवा सहगुणक रूपात 0 सोडणे.', 'Multiplying degrees (xᵐ × xⁿ is xᵐ⁺ⁿ, not xᵐⁿ), or leaving out the 0s in coefficient form.'],
    tip: ['सहगुणक रूपात संख्या = कोटी + 1 — मोजून खात्री करा.', 'In coefficient form there are degree + 1 numbers — count to be sure.'],
  }, (q, en, Q) => {
    let m = Q.match(/\(x\^(\d+) − \d+\)\(x\^(\d+) \+/);
    if (m) {
      const a = +m[1], b = +m[2];
      return {
        easy: tx(en, `सर्वांत मोठी पदे: x^${a} × x^${b} = x^${a + b} → कोटी ${a + b}.`, `Highest terms: x^${a} × x^${b} = x^${a + b} → degree ${a + b}.`),
        trap: trapOf(q, en, [[a * b, `घात गुणले (${a} × ${b}) — गुणाकारात घात मिळवतात`, `the powers were multiplied (${a} × ${b}) — in a product the powers add`], [Math.max(a, b), 'फक्त एका कंसाची कोटी घेतली', 'only one bracket\'s degree was taken']]),
      };
    }
    m = Q.match(/x\^(\d+) − (\d+)x(?:\^(\d+))?\)/); if (!m) return null;
    const n = +m[1], c = +m[2];
    return {
      easy: tx(en, `कोटी ${n} → ${n + 1} जागा (x^${n} ते x⁰). फक्त x^${n} (1) आणि त्या दुसऱ्या पदाचा (−${c}) सहगुणक; बाकी जागी 0.`, `Degree ${n} → ${n + 1} seats (x^${n} to x⁰). Only x^${n} (1) and the other term (−${c}) have coefficients; the rest are 0.`),
      trap: trapOf(q, en, [[`(1, −${c})`, 'नसलेल्या घातांसाठी 0 लिहायचे राहिले', 'the 0s for the missing powers were left out'], [t => t.replace(/[()\s]/g, '').split(',').length === n, `शेवटचे x⁰ चे 0 राहिले — ${n + 1} संख्या हव्यात`, `the last 0 (for x⁰) is missing — ${n + 1} numbers are needed`], [t => !/[−-]/.test(t) && t.includes(String(c)), `−${c} चे ऋण चिन्ह सोडले`, `the minus of −${c} was dropped`]]),
    };
  });

  def('m7polyAdd', {
    idea: ['पैशांसारखे: आधी P रुपये होते, एकूण Q हवे — मग लागणारे = Q − P. बहुपदीतही प्रत्येक घात वेगळा वजा करा, जसे रुपये-पैसे वेगळ्या स्तंभात.', 'Like money: you had P and need Q in all — so you need Q − P. In polynomials subtract each power separately, like rupees and paise in separate columns.'],
    easy: ['दोन्ही राशींत x³ चा सहगुणक सारखाच आहे — म्हणून उत्तरात x³ नसतो; x³ असलेले पर्याय लगेच बाद.', 'Both expressions have the same x³ coefficient — so the answer has no x³; strike out options with x³ at once.'],
    trap: ['बेरीज − दिलेली ऐवजी दोन्ही मिळवणे, किंवा उलटी वजाबाकी (दिलेली − बेरीज).', 'Adding the two instead of sum − given, or subtracting the wrong way (given − sum).'],
    tip: ['उत्तर दिलेल्या राशीत मिळवून बेरीज येते का ते एका पदावर तपासा.', 'Add your answer to the given expression for one term and see if the sum comes out.'],
  }, (q, en) => ({
    trap: trapOf(q, en, [[t => /x³/.test(t), 'दोन्ही राशी मिळवल्या — हवी असलेली राशी = बेरीज − दिलेली राशी', 'the two were added — the required expression = sum − given expression']]),
  }));

  def('m7value', {
    idea: ['राशीची किंमत म्हणजे पाककृतीत साहित्य घालणे: x, y, z च्या जागी किमती ठेवा. ऋण किंमत कंसात ठेवा, म्हणजे चिन्ह हरवत नाही.', 'Finding a value is like a recipe: put the given values in place of x, y, z. Keep a negative value in brackets so its sign is not lost.'],
    easy: ['प्रत्येक पद वेगळे काढा, मग चिन्हांसह बेरीज.', 'Work out each term separately, then add with signs.'],
    trap: ['ऋण संख्येचे चिन्ह किंवा पदापुढचे − विसरणे.', 'Losing the sign of a negative number or the − before a term.'],
    tip: ['ऋण × ऋण = धन, ऋण × धन = ऋण — प्रत्येक पदाला चिन्ह आधी लिहा.', 'Negative × negative = positive, negative × positive = negative — write each term\'s sign first.'],
  }, (q, en, Q) => {
    const v = Q.match(/x = ([−-]?\d+), y = (\d+), z = (\d+)\/(\d+)/), c = Q.match(/(\d+)x − (\d+)y \+ (\d+)z/); if (!v || !c) return null;
    const x = +v[1].replace('−', '-'), y = +v[2], z = +v[3] / +v[4], [a, b, cc] = c.slice(1).map(Number);
    const t1 = a * x, t2 = b * y, t3 = cc * z, val = t1 - t2 + t3;
    return {
      easy: tx(en, `${a}x = ${a} × (${x}) = ${F(t1)}; ${b}y = ${b} × ${y} = ${t2}; ${cc}z = ${cc} × ${v[3]}/${v[4]} = ${F(t3)}. मग ${F(t1)} − ${t2} + ${F(t3)} = ${F(val)}.`, `${a}x = ${a} × (${x}) = ${F(t1)}; ${b}y = ${b} × ${y} = ${t2}; ${cc}z = ${cc} × ${v[3]}/${v[4]} = ${F(t3)}. Then ${F(t1)} − ${t2} + ${F(t3)} = ${F(val)}.`),
      trap: trapOf(q, en, [[t1 + t2 + t3, `${b}y पुढचे − चिन्ह विसरले (${t2} मिळवले)`, `the − before ${b}y was forgotten (${t2} was added)`], [-t1 - t2 + t3, `x = ${x} ऋण आहे — ${a} × (${x}) = ${F(t1)}`, `x = ${x} is negative — ${a} × (${x}) = ${F(t1)}`], [-val, 'शेवटी चिन्ह उलटे झाले', 'the sign flipped at the end'], [val - 2 * t3, `${cc}z मिळवायचे होते, वजा केले`, `${cc}z should be added, it was subtracted`]]),
    };
  });

  // the first group a pattern finds, as a number ("12,000" → 12000)
  const g = (Q, re) => { const m = Q.match(re); if (!m) return NaN; const v = m.slice(1).find(x => x !== undefined); return v === undefined ? NaN : +String(v).replace(/,/g, '').replace(/\.$/, ''); };

  // ───────── समीकरणे व गुणोत्तर ─────────
  def('m7linear', {
    idea: ['समीकरण म्हणजे तराजू: दोन्ही पारडी समतोल. एका बाजूला जे कराल (मिळवा, वजा करा, गुणा, भागा) तेच दुसऱ्या बाजूलाही करा — x एकटा उरेपर्यंत.', 'An equation is a balance: both pans level. Whatever you do to one side (add, subtract, multiply, divide) do to the other too — until x stands alone.'],
    easy: ['पर्यायातील संख्या x च्या जागी ठेवून दोन्ही बाजू तपासा.', 'Put an option in place of x and check both sides.'],
    trap: ['क्रिया एकाच बाजूला करणे, किंवा भाग जाणारा आकडा विसरणे.', 'Doing a step on one side only, or forgetting the number we divide by.'],
    tip: ['उत्तर निवडल्यावर एकदा मूळ समीकरणात ठेवून पाहा — 10 सेकंद.', 'After choosing, put it back into the equation once — 10 seconds.'],
  }, (q, en, Q) => {
    let m = Q.match(/\((\d+)x \+ (\d+)\) \/ (\d+) = (\d+)/);
    if (m) {
      const [a, b, c, r] = m.slice(1).map(Number), x = (r * c - b) / a;
      return {
        easy: tx(en, `उलट तपासा: x = ${x} → (${a} × ${x} + ${b}) ÷ ${c} = ${a * x + b} ÷ ${c} = ${r} ✔.`, `Check backwards: x = ${x} → (${a} × ${x} + ${b}) ÷ ${c} = ${a * x + b} ÷ ${c} = ${r} ✔.`),
        trap: trapOf(q, en, [[r - b, `${r} मधून ${b} वजा केले — आधी दोन्ही बाजूंना ${c} ने गुणायचे (${r} × ${c} = ${r * c}), मग ${b} वजा करून ${a} ने भागायचे`, `${b} was taken from ${r} — first multiply both sides by ${c} (${r} × ${c} = ${r * c}), then subtract ${b} and divide by ${a}`], [2 * x, `${a}x = ${a * x} नंतर ${a} ने भागले नाही`, `after ${a}x = ${a * x}, the division by ${a} was skipped`]]),
      };
    }
    m = Q.match(/\(x − (\d+)\)\/\d+ \+ \(x \+ (\d+)\)\/\d+ = (\d+)/);
    if (m) {
      const [A, B, c] = m.slice(1).map(Number), x = ansVal(q);
      return {
        easy: tx(en, `x = ${x} ठेवून पाहा: (${x} − ${A})/${A} + (${x} + ${B})/${B} = ${r2((x - A) / A)} + ${r2((x + B) / B)} = ${c} ✔.`, `Try x = ${x}: (${x} − ${A})/${A} + (${x} + ${B})/${B} = ${r2((x - A) / A)} + ${r2((x + B) / B)} = ${c} ✔.`),
        trap: trapOf(q, en, [[c, `${c} ही समीकरणाची उजवी बाजू आहे, x नव्हे`, `${c} is the right-hand side of the equation, not x`]]),
      };
    }
    const n = SN(Q); if (n.length < 3) return null;
    const [p, qq, s] = n, x = s / (p + qq);
    return {
      easy: tx(en, `${p} पट + ${qq} पट = ${p + qq} पट = ${s} → संख्या = ${s} ÷ ${p + qq} = ${x}. तपासा: ${p} × ${x} + ${qq} × ${x} = ${p * x} + ${qq * x} = ${s} ✔.`, `${p} times + ${qq} times = ${p + qq} times = ${s} → number = ${s} ÷ ${p + qq} = ${x}. Check: ${p} × ${x} + ${qq} × ${x} = ${p * x} + ${qq * x} = ${s} ✔.`),
      trap: trapOf(q, en, [[Math.round(s / p), `फक्त ${p} पट धरली — ${qq} पटही मिळवायची: एकूण ${p + qq} पट`, `only the ${p} times was used — add the ${qq} times too: ${p + qq} times in all`]]),
    };
  });

  def('m7ageRatio', {
    idea: ['सगळ्यांचे वय सारख्याच वेगाने वाढते: t वर्षांनी दोघांच्याही वयात t मिळतात. गुणोत्तर p : q म्हणजे वये pk व qk — k एक "भाग" आहे.', 'Everyone ages at the same speed: after t years both ages grow by t. A ratio p : q means the ages are pk and qk — k is one "part".'],
    easy: ['पर्याय उलट तपासा: ब चे वय घेऊन अ चे वय काढा, दोघांत t मिळवा आणि गुणोत्तर जुळते का पाहा.', 'Check an option backwards: from B\'s age find A\'s, add t to both and see if the ratio matches.'],
    trap: ['आजचे वय विचारले असताना भावी वय देणे (किंवा उलट), किंवा अ ऐवजी ब चे वय.', 'Giving the future age when the present is asked (or the other way), or A\'s age instead of B\'s.'],
    tip: ['प्रश्नाच्या शेवटी "आजचे" की "… वर्षांनंतर" आणि "अ" की "ब" — हे अधोरेखित करा.', 'Underline at the end: "present" or "after … years", and "A" or "B".'],
  }, (q, en, Q) => {
    const rs = [...Q.matchAll(/(\d+):(\d+)/g)].map(m => [+m[1], +m[2]]); if (!rs.length) return null;
    const [p, qq] = rs[0];
    if (/बेरीज|sum of the present/.test(Q)) {
      const S = g(Q, /बेरीज (\d+) वर्षे|is (\d+) years and/), t = g(Q, /(\d+) वर्षांनंतर|after (\d+) years/i), k = S / (p + qq);
      return {
        easy: tx(en, `${p} + ${qq} = ${p + qq} भाग = ${S} → 1 भाग = ${k}. ब आज ${qq} × ${k} = ${qq * k}; ${t} वर्षांनी ${qq * k + t}.`, `${p} + ${qq} = ${p + qq} parts = ${S} → 1 part = ${k}. B now ${qq} × ${k} = ${qq * k}; after ${t} years ${qq * k + t}.`),
        trap: trapOf(q, en, [[qq * k, `हे ब चे आजचे वय — ${t} वर्षे मिळवायची राहिली`, `this is B's present age — the ${t} years were not added`], [p * k + t, 'हे अ चे वय — प्रश्न ब चे विचारतो', 'this is A\'s age — the question asks for B'], [qq * k + 2 * t, `${t} वर्षे दोनदा मिळवली`, `the ${t} years were added twice`]]),
      };
    }
    if (/अ चे वय|A will be/.test(Q)) {
      const t = g(Q, /(\d+) वर्षांनंतर|After (\d+) years/), X = g(Q, /अ चे वय (\d+)|will be (\d+) years old/), k = (X - t) / p;
      return {
        easy: tx(en, `अ आज ${X} − ${t} = ${X - t} = ${p} भाग → 1 भाग = ${k}; ब = ${qq} × ${k} = ${qq * k}.`, `A now ${X} − ${t} = ${X - t} = ${p} parts → 1 part = ${k}; B = ${qq} × ${k} = ${qq * k}.`),
        trap: trapOf(q, en, [[Math.round(X * qq / p), `${X} हे भावी वय थेट गुणोत्तरात घेतले — आधी ${t} वजा करून अ चे आजचे वय काढा`, `the future age ${X} was put straight into the ratio — first take away ${t} to get A's present age`], [qq * k + t, `हे ब चे ${t} वर्षांनंतरचे वय — आजचे विचारले`, `this is B's age after ${t} years — the present age is asked`], [p * k, 'हे अ चे आजचे वय — प्रश्न ब चे विचारतो', 'this is A\'s present age — the question asks for B']]),
      };
    }
    if (rs.length < 2) return null;
    const [r1, r_2] = rs[1], t = g(Q, /(\d+) वर्षांनंतर|After (\d+) years/), k = t * (r1 - r_2) / (r_2 * p - r1 * qq);
    if (!(k > 0) || !near(qq * k, ansVal(q))) return null;
    return {
      easy: tx(en, `उलट तपासा: ब = ${qq * k}, अ = ${p * k} (${p}:${qq}); ${t} वर्षांनी ${p * k + t} : ${qq * k + t}${(p * k + t) !== r1 ? ` = ${r1} : ${r_2}` : ''} ✔.`, `Check backwards: B = ${qq * k}, A = ${p * k} (${p}:${qq}); after ${t} years ${p * k + t} : ${qq * k + t}${(p * k + t) !== r1 ? ` = ${r1} : ${r_2}` : ''} ✔.`),
      trap: trapOf(q, en, [[p * k, 'हे अ चे आजचे वय — प्रश्न ब चे विचारतो', 'this is A\'s present age — the question asks for B'], [qq * k + t, `हे ब चे ${t} वर्षांनंतरचे वय — आजचे विचारले`, `this is B's age after ${t} years — the present age is asked`], [qq * k - t, `${t} वर्षे वजा केली — आजचे वय काढताना काहीच वजा करायचे नाही`, `${t} years were subtracted — nothing is taken away for the present age`]]),
    };
  });

  def('m7ratioPct', {
    idea: ['टक्के म्हणजे "100 पैकी". "x हा y च्या किती टक्के" म्हणजे y ला 100 मानून x किती. आणि x चे p% = y चे q% असेल तर ज्याचे टक्के कमी घेतले ती संख्या मोठी असते.', 'Percent means "out of 100". "x is what % of y" means: take y as 100 — how much is x? And if p% of x = q% of y, the number whose smaller percent is taken must be the bigger one.'],
    easy: ['उत्तर उलट तपासा: लहान संख्या ठेवून दोन्ही बाजू काढा.', 'Check backwards with small numbers on both sides.'],
    trap: ['गुणोत्तर उलटे लिहिणे.', 'Writing the ratio the wrong way round.'],
    tip: ['"च्या" (of) नंतरची संख्या = पूर्ण (100%).', 'The number after "of" is the whole (100%).'],
  }, (q, en, Q) => {
    let m = Q.match(/x : y = (\d+) : (\d+)/);
    if (m) {
      const a = +m[1], b = +m[2], p = a * 100 / b;
      return {
        easy: tx(en, `y = ${b} भाग = 100% मानले तर x = ${a} भाग → ${a}/${b} × 100 = ${F(p)}%.`, `Take y = ${b} parts = 100%; then x = ${a} parts → ${a}/${b} × 100 = ${F(p)}%.`),
        trap: trapOf(q, en, [[b * 100 / a, 'उलटे भागले (y ÷ x) — x हा y च्या किती टक्के, म्हणून x ÷ y', 'divided the wrong way (y ÷ x) — x as a percent of y is x ÷ y'], [a * 100 / (a + b), `${a + b} एकूण मानले — इथे तुलना y शी आहे, बेरजेशी नाही`, `${a + b} was taken as the whole — here the comparison is with y, not with the total`], [a + b, 'गुणोत्तराचे आकडे मिळवले', 'the ratio numbers were just added']]),
      };
    }
    const n = SN(Q); if (n.length < 2) return null;
    const [p, qq] = n, gg = gcd(p, qq);
    return {
      easy: tx(en, `तपासा: x = ${qq / gg}, y = ${p / gg} घेतले तर x चे ${p}% = ${r2(qq / gg * p / 100)} आणि y चे ${qq}% = ${r2(p / gg * qq / 100)} — सारखे ✔.`, `Check: with x = ${qq / gg}, y = ${p / gg}: ${p}% of x = ${r2(qq / gg * p / 100)} and ${qq}% of y = ${r2(p / gg * qq / 100)} — equal ✔.`),
      trap: trapOf(q, en, [[`${p / gg} : ${qq / gg}`, `उलटे गुणोत्तर — x चे फक्त ${p}% घेतले, म्हणून x ${p < qq ? 'मोठी' : 'लहान'}`, `the ratio is reversed — only ${p}% of x is taken, so x is the ${p < qq ? 'bigger' : 'smaller'} one`]]),
    };
  });

  def('m7share', {
    idea: ['भागीदारीत नफा गुंतवणुकीच्या (आणि वेळेच्या) प्रमाणात वाटतात — जास्त पैसे जास्त काळ ठेवले त्याला जास्त वाटा. जणू दोघांनी मिळून लावलेल्या झाडाचे आंबे, ज्याने जास्त पाणी घातले त्याला जास्त.', 'In a partnership the profit is shared in the ratio of money (× time) put in — more money for longer, bigger share. Like mangoes from a tree two people watered: more water, more mangoes.'],
    easy: ['गुणोत्तर सोपे करा, एकूण भाग मोजा, 1 भाग = नफा ÷ एकूण भाग.', 'Simplify the ratio, count the total parts, 1 part = profit ÷ total parts.'],
    trap: ['दुसऱ्या भागीदाराचा वाटा देणे, किंवा नफा निम्मा-निम्मा वाटणे.', 'Giving the other partner\'s share, or splitting the profit half and half.'],
    tip: ['महिने वेगळे असतील तर रक्कम × महिने यांचे गुणोत्तर.', 'If the months differ, use the ratio of money × months.'],
  }, (q, en, Q) => {
    const n = SN(Q);
    if (/महिन्यांसाठी|months/.test(Q)) {
      const [a, , b, m2, P] = n, x = a * 12, y = b * m2, gg = gcd(x, y), pa = x / gg, pb = y / gg, k = P / (pa + pb);
      return {
        easy: tx(en, `${F(a)} × 12 : ${F(b)} × ${m2} = ${F(x)} : ${F(y)} = ${pa} : ${pb}. 1 भाग = ${F(P)} ÷ ${pa + pb} = ${F(k)} → अनिल ${pb} × ${F(k)} = ${F(pb * k)}.`, `${F(a)} × 12 : ${F(b)} × ${m2} = ${F(x)} : ${F(y)} = ${pa} : ${pb}. 1 part = ${F(P)} ÷ ${pa + pb} = ${F(k)} → Anil ${pb} × ${F(k)} = ${F(pb * k)}.`),
        trap: trapOf(q, en, [[Math.round(P * b / (a + b)), 'महिने विसरून फक्त रकमांच्या प्रमाणात वाटले', 'the months were ignored — shared only by the money'], [pa * k, 'हा सुनीलचा वाटा — प्रश्न अनिलचा विचारतो', 'this is Sunil\'s share — the question asks for Anil\'s']]),
      };
    }
    if (/एकूण नफा किती|total profit/.test(Q)) {
      const [A, B, X] = n, gg = gcd(A, B), pa = A / gg, pb = B / gg, k = X / pa;
      return {
        easy: tx(en, `गुणोत्तर ${pa} : ${pb}. सुनीलचे ${pa} भाग = ${F(X)} → 1 भाग = ${F(k)} → एकूण ${pa + pb} भाग = ${F((pa + pb) * k)}.`, `Ratio ${pa} : ${pb}. Sunil's ${pa} parts = ${F(X)} → 1 part = ${F(k)} → total ${pa + pb} parts = ${F((pa + pb) * k)}.`),
        trap: trapOf(q, en, [[pb * k, 'हा अनिलचा वाटा — एकूण नफा = दोघांचे वाटे मिळून', 'this is Anil\'s share — the total profit is both shares together'], [2 * X, 'दोघांचे वाटे सारखे मानले — गुंतवणूक वेगळी आहे', 'both shares were taken as equal — the investments differ']]),
      };
    }
    const [a, b, P] = n, gg = gcd(a, b), pa = a / gg, pb = b / gg, k = P / (pa + pb);
    return {
      easy: tx(en, `${F(a)} : ${F(b)} = ${pa} : ${pb} (${F(gg)} ने भागले). 1 भाग = ${F(P)} ÷ ${pa + pb} = ${F(k)} → सुनील ${pa} × ${F(k)} = ${F(pa * k)}.`, `${F(a)} : ${F(b)} = ${pa} : ${pb} (divide by ${F(gg)}). 1 part = ${F(P)} ÷ ${pa + pb} = ${F(k)} → Sunil ${pa} × ${F(k)} = ${F(pa * k)}.`),
      trap: trapOf(q, en, [[pb * k, 'हा अनिलचा वाटा — प्रश्न सुनीलचा विचारतो', 'this is Anil\'s share — the question asks for Sunil\'s'], [P / 2, 'नफा निम्मा-निम्मा वाटला — गुंतवणूक सारखी नाही', 'the profit was split half and half — the investments are not equal']]),
    };
  });

  def('m7coins', {
    idea: ['गुणोत्तराप्रमाणे नाण्यांचा एक "संच" बनवा (उदा. 2 : 3 : 1 → दोन 1-रुपये, तीन 2-रुपये, एक 5-रुपयाचे). एकूण रक्कम ÷ एका संचाची किंमत = संच किती.', 'Make one "set" of coins by the ratio (e.g. 2 : 3 : 1 → two 1-rupee, three 2-rupee, one 5-rupee). Total value ÷ value of one set = number of sets.'],
    easy: ['एका संचाची किंमत काढा, मग संच × हव्या नाण्यांची संख्या.', 'Find one set\'s value, then sets × the coins wanted per set.'],
    trap: ['गुणोत्तर नाण्यांच्या संख्येचे आहे, रुपयांचे नाही — नाण्यांची किंमत विसरणे.', 'The ratio is of the NUMBER of coins, not of rupees — forgetting the coin values.'],
    tip: ['उत्तर तपासा: सर्व नाण्यांची किंमत मिळवून एकूण रक्कम येते का.', 'Check: do all the coins\' values add up to the total?'],
  }, (q, en, Q) => {
    const rt = Q.match(/(\d+):(\d+):(\d+)/);
    if (rt) {
      const [a, b, c] = rt.slice(1).map(Number), V = g(Q, /किंमत (\d+) रुपये|value is Rs\. (\d+)/), unit = a + 2 * b + 5 * c, k = V / unit;
      const ask = g(Q, /तर (\d) रुपय|How many (\d)-rupee/), coef = { 1: a, 2: b, 5: c }[ask];
      return {
        easy: tx(en, `एक संच = ${a} × 1 + ${b} × 2 + ${c} × 5 = ${unit} रुपये. संच = ${V} ÷ ${unit} = ${k}. ${ask} रुपयांची नाणी = ${coef} × ${k} = ${coef * k}.`, `One set = ${a} × 1 + ${b} × 2 + ${c} × 5 = Rs. ${unit}. Sets = ${V} ÷ ${unit} = ${k}. ${ask}-rupee coins = ${coef} × ${k} = ${coef * k}.`),
        trap: trapOf(q, en, [[Math.round(V / (a + b + c)), `रक्कम ${a + b + c} भागांत वाटली — नाण्यांची किंमत (1, 2, 5 रुपये) विसरली`, `the money was split into ${a + b + c} parts — the coin values (1, 2, 5 rupees) were forgotten`], [k, `${k} हे संच आहेत — प्रत्येक संचात ${coef} नाणी`, `${k} is the number of sets — each set has ${coef} such coins`], [coef * k * 2, 'दुप्पट मोजले', 'counted twice']]),
      };
    }
    const n = SN(Q), T = n[3], c1 = n[4], c2 = n[5], k = T / 35;
    if (!k || !c1) return null;
    return {
      easy: tx(en, `प्रत्येक प्रकाराचे एक-एक नाणे = 5 + 10 + 20 = 35 रुपये → ${T} ÷ 35 = ${k} नाणी प्रत्येकी. ${c1} + ${c2} = ${c1 + c2} → ${k} × ${c1 + c2} = ${k * (c1 + c2)} रुपये.`, `One coin of each kind = 5 + 10 + 20 = Rs. 35 → ${T} ÷ 35 = ${k} coins of each. ${c1} + ${c2} = ${c1 + c2} → ${k} × ${c1 + c2} = Rs. ${k * (c1 + c2)}.`),
      trap: trapOf(q, en, [[T / 2, 'एकूण रकमेचा अर्धा घेतला — नाणी समान संख्येने आहेत, रक्कम समान नाही', 'half the total was taken — the coins are equal in number, not in value']]) || tx(en, `समान संख्या म्हणजे समान रक्कम नव्हे: ${k} नाणी प्रत्येकी असली तरी रक्कम ${5 * k}, ${10 * k}, ${20 * k} रुपये — वेगवेगळी.`, `Equal numbers do not mean equal money: ${k} coins of each still make Rs. ${5 * k}, ${10 * k} and ${20 * k} — all different.`),
    };
  });

  def('m7birds', {
    idea: ['संपूर्ण म्हणजे एक भाकरी (1). दिलेले अपूर्णांक हे तुकडे; उरलेला तुकडा = 1 − त्यांची बेरीज. त्या उरलेल्या तुकड्याची संख्या माहीत असली की पूर्ण भाकरी काढता येते.', 'The whole is one bread (1). The given fractions are pieces; the piece left = 1 − their sum. If we know how many are in that left piece, we can find the whole.'],
    easy: ['ल.सा.वि. इतके भाग माना — मग अपूर्णांक पूर्ण संख्यांत बदलतात.', 'Take as many parts as the LCM — then the fractions become whole numbers.'],
    trap: ['उरलेली संख्या दिलेल्या अपूर्णांकाची आहे असे समजणे.', 'Taking the remaining number as belonging to one of the given fractions.'],
    tip: ['उत्तर तपासा: एकूणचे दिलेले भाग काढून उरलेले मोजा.', 'Check: take the given parts of your total and count what is left.'],
  }, (q, en, Q) => {
    const f = fracs(Q);
    if (/मुली|girls/.test(Q) && f.length) {
      const [p, qq] = f[0], boys = SN(Q.replace(/\d+\/\d+/g, ''))[0], k = boys / (qq - p);
      return {
        easy: tx(en, `मुले = 1 − ${p}/${qq} = ${qq - p}/${qq} = ${boys} → 1/${qq} भाग = ${boys} ÷ ${qq - p} = ${k}. मुली = ${p} × ${k} = ${p * k}.`, `Boys = 1 − ${p}/${qq} = ${qq - p}/${qq} = ${boys} → 1/${qq} part = ${boys} ÷ ${qq - p} = ${k}. Girls = ${p} × ${k} = ${p * k}.`),
        trap: trapOf(q, en, [[qq * k, `हे एकूण विद्यार्थी (${qq} × ${k}) — मुली विचारल्या`, `this is all the students (${qq} × ${k}) — the girls are asked`], [Math.round(boys * p / qq), `मुलांच्या संख्येवर ${p}/${qq} लावला — ${p}/${qq} हा एकूण विद्यार्थ्यांचा भाग आहे`, `${p}/${qq} was applied to the boys — it is a part of ALL the students`]]),
      };
    }
    if (f.length < 3) return null;
    const ds = f.slice(0, 3).map(x => x[1]), L = ds.reduce((a, b) => lcm(a, b)), used = ds.reduce((s, d) => s + L / d, 0), rem = L - used;
    const left = SN(Q.replace(/\d+\/\d+/g, ''))[0], one = left / rem;
    if (!isFinite(one)) return null;
    return {
      easy: tx(en, `पक्षी ${L} भाग माना: ${ds.map(d => `1/${d} → ${L / d}`).join(', ')}; मिळून ${used}, उरले ${rem} भाग = ${left} → 1 भाग = ${F(one)} → एकूण ${L} × ${F(one)} = ${F(L * one)}.`, `Take the birds as ${L} parts: ${ds.map(d => `1/${d} → ${L / d}`).join(', ')}; together ${used}, left ${rem} parts = ${left} → 1 part = ${F(one)} → total ${L} × ${F(one)} = ${F(L * one)}.`),
      trap: trapOf(q, en, [[left * ds[2], `उरलेले ${left} पक्षी म्हणजे 1/${ds[2]} भाग समजले — ते सगळ्यांनंतर उरलेले ${rem}/${L} आहेत`, `the ${left} birds left were taken as 1/${ds[2]} — they are what remains, ${rem}/${L}`], [L * one * 2, 'दुप्पट मोजले', 'counted twice']]),
    };
  });

  // ───────── शेकडेवारी, नफा-तोटा, सूट ─────────
  const KW = { 'दुप्पट': 2, 'तिप्पट': 3, 'चौपट': 4, 'पाचपट': 5, twice: 2, 'three times': 3, 'four times': 4, 'five times': 5 };
  const lossTimes = (q, en, Q) => {
    const ps = [...Q.matchAll(/(\d+) रुपयांना|Rs\. (\d+)/g)].map(m => +(m[1] || m[2])); if (ps.length < 2) return null;
    let k = g(Q, /(\d+) (?:पट|times)/); if (!isFinite(k)) { const w = Object.keys(KW).find(x => Q.includes(x)); k = w ? KW[w] : NaN; }
    const [S1, S2] = ps, C = (S1 + k * S2) / (k + 1); if (!near(C, ansVal(q))) return null;
    return {
      easy: tx(en, `खरेदी किंमत दोन्ही विक्री किमतींच्या मध्ये. पर्याय ${C} तपासा: तोटा = ${C} − ${S1} = ${C - S1}, नफा = ${S2} − ${C} = ${S2 - C}; ${C - S1} = ${k} × ${S2 - C} ✔.`, `The cost price lies between the two selling prices. Test ${C}: loss = ${C} − ${S1} = ${C - S1}, profit = ${S2} − ${C} = ${S2 - C}; ${C - S1} = ${k} × ${S2 - C} ✔.`),
      trap: trapOf(q, en, [[Math.round((S1 + S2) / 2), `दोन किमतींची सरळ सरासरी घेतली — तोटा नफ्याच्या ${k} पट असल्याने खरेदी किंमत ${S2} च्या जवळ असते`, `the plain average of the two prices — since the loss is ${k} times the profit, the cost price sits nearer ${S2}`], [S2, `${S2} ला विकल्यावर नफा होतो, म्हणून खरेदी त्यापेक्षा कमी`, `selling at ${S2} gives a profit, so the cost is below it`]]),
    };
  };
  const LT = {
    idea: ['खरेदी किंमत रस्त्यावरचे घर समजा: एका बाजूला कमी विक्री किंमत (तोटा = खाली अंतर), दुसऱ्या बाजूला जास्त विक्री किंमत (नफा = वर अंतर). तोटा नफ्याच्या k पट, म्हणजे घर कमी किमतीपासून k पट दूर.', 'Picture the cost price as a house on a road: the lower selling price on one side (loss = distance down), the higher on the other (profit = distance up). Loss is k times the profit, so the house is k times farther from the lower price.'],
    easy: ['पर्याय तपासा: तोटा = C − कमी किंमत, नफा = जास्त किंमत − C; तोटा = k × नफा होतो का?', 'Test an option: loss = C − lower price, profit = higher price − C; is loss = k × profit?'],
    trap: ['दोन किमतींची साधी सरासरी घेणे.', 'Taking the plain average of the two prices.'],
    tip: ['सूत्र: C = (k × जास्त किंमत + कमी किंमत) ÷ (k + 1).', 'Formula: C = (k × higher price + lower price) ÷ (k + 1).'],
  };
  def('m7lossTimes', LT, lossTimes);

  def('m7pctEq', {
    idea: ['टक्के म्हणजे शेकडा — "x चे p%" म्हणजे x × p/100. वाढ-घट नेहमी मूळ संख्येवर मोजतात: मूळ = 100%, 20% वाढ = 120%.', 'Percent means per hundred — "p% of x" is x × p/100. An increase or decrease is always counted on the original: original = 100%, a 20% rise = 120%.'],
    easy: ['उत्तर उलट तपासा: निवडलेल्या संख्येवर टक्के लावून प्रश्नातली संख्या येते का.', 'Check backwards: apply the percent to your answer — does the question\'s number come out?'],
    trap: ['नव्या संख्येवर टक्के लावणे, किंवा भागाकार उलटा करणे.', 'Taking the percent of the new number, or dividing the wrong way.'],
    tip: ['मूळ संख्या = 100% हे आधी लिहा.', 'Write "original = 100%" first.'],
  }, (q, en, Q) => {
    let m = Q.match(/(\d+)% (वाढ|घट) केल्यावर ती ([\d,]+)/) || Q.match(/(increased|decreased) by (\d+)%, it becomes ([\d,]+)/);
    if (m) {
      const up = /वाढ|increased/.test(m[0]), p = +(m[1].match(/\d/) ? m[1] : m[2]), M = +m[3].replace(/,/g, ''), P = up ? 100 + p : 100 - p, x = M * 100 / P;
      return {
        easy: tx(en, `मूळ = 100% → ${up ? 'वाढीनंतर' : 'घटीनंतर'} ${P}% = ${M}. 1% = ${F(M / P)} → 100% = ${F(x)}. तपासा: ${F(x)} ${up ? '+' : '−'} ${p}% = ${F(x)} ${up ? '+' : '−'} ${F(x * p / 100)} = ${M} ✔.`, `Original = 100% → after the ${up ? 'rise' : 'fall'} ${P}% = ${M}. 1% = ${F(M / P)} → 100% = ${F(x)}. Check: ${F(x)} ${up ? '+' : '−'} ${p}% = ${F(x)} ${up ? '+' : '−'} ${F(x * p / 100)} = ${M} ✔.`),
        trap: trapOf(q, en, [[Math.round(up ? M - M * p / 100 : M + M * p / 100), `${M} चेच ${p}% ${up ? 'वजा' : 'मिळवले'} — टक्के मूळ संख्येवर असतात, नव्यावर नाही`, `${p}% of ${M} itself was ${up ? 'taken away' : 'added'} — the percent is of the original, not of the new number`], [M, `${M} ही बदलानंतरची संख्या — मूळ विचारली`, `${M} is the number after the change — the original is asked`]]),
      };
    }
    m = Q.match(/([\d,]+) चे किती टक्के म्हणजे ([\d,]+)/) || Q.match(/([\d,]+) is what percent of ([\d,]+)/);
    if (m) {
      const mr = /टक्के/.test(m[0]), A = +(mr ? m[1] : m[2]).replace(/,/g, ''), B = +(mr ? m[2] : m[1]).replace(/,/g, ''), p = B / A * 100;
      return {
        easy: tx(en, `${A} = 100% → 1% = ${F(A / 100)}; ${B} ÷ ${F(A / 100)} = ${F(p)}%.`, `${A} = 100% → 1% = ${F(A / 100)}; ${B} ÷ ${F(A / 100)} = ${F(p)}%.`),
        trap: trapOf(q, en, [[A / B * 100, `उलटे भागले (${A} ÷ ${B}) — "${A} चे" म्हणजे ${A} पूर्ण`, `divided the wrong way (${A} ÷ ${B}) — "of ${A}" makes ${A} the whole`], [100 - p, 'उरलेले टक्के काढले', 'the remaining percent was found instead'], [2 * p, 'दुप्पट झाले', 'doubled by mistake']]),
      };
    }
    m = Q.match(/x चे (\d+)% = ([\d,]+) चे (\d+)%/) || Q.match(/(\d+)% of x = (\d+)% of ([\d,]+)/); if (!m) return null;
    const mr = /चे/.test(m[0]), a = +m[1], N = +(mr ? m[2] : m[3]).replace(/,/g, ''), b = +(mr ? m[3] : m[2]), x = b * N / a;
    return {
      easy: tx(en, `${F(N)} चे ${b}% = ${F(N * b / 100)}. x चे ${a}% = ${F(N * b / 100)} → x = ${F(N * b / 100)} × 100 ÷ ${a} = ${F(x)}. (थेट: x = ${F(N)} × ${b}/${a}.)`, `${b}% of ${F(N)} = ${F(N * b / 100)}. ${a}% of x = ${F(N * b / 100)} → x = ${F(N * b / 100)} × 100 ÷ ${a} = ${F(x)}. (Directly: x = ${F(N)} × ${b}/${a}.)`),
      trap: trapOf(q, en, [[N * b / 100, `हे ${F(N)} चे ${b}% — इथे थांबायचे नाही, ते x चे ${a}% आहे`, `this is ${b}% of ${F(N)} — do not stop here; it equals ${a}% of x`], [Math.round(a * N / b), `${a}/${b} ने गुणले — उलटे; x = N × ${b}/${a}`, `multiplied by ${a}/${b} — upside down; x = N × ${b}/${a}`]]),
    };
  });

  def('m7priceSale', {
    idea: ['उत्पन्न = किंमत × विकलेल्या वस्तू. दोन्ही बदल गुणाकारात येतात, म्हणून टक्के सरळ वजा होत नाहीत: (1 + a/100)(1 − b/100).', 'Income = price × number sold. Both changes multiply, so the percents do not just subtract: (1 + a/100)(1 − b/100).'],
    easy: ['किंमत 100 रुपये, खप 100 वस्तू मानून उत्पन्न 10,000 घ्या आणि नवे उत्पन्न काढा.', 'Take price 100 rupees and sale 100 items, income 10,000, and work out the new income.'],
    trap: ['टक्के सरळ वजा करणे (25% वाढ, 10% घट → 15% वाढ असे).', 'Just subtracting the percents (25% up, 10% down → 15% up).'],
    tip: ['सूत्र: बदल = x + y + xy/100 (वाढ +, घट −).', 'Formula: change = x + y + xy/100 (rise +, fall −).'],
  }, (q, en, Q) => {
    const [a, b] = SN(Q), up = /वाढल्यामुळे|was increased/.test(Q); if (!isFinite(b)) return null;
    const P = up ? 100 + a : 100 - a, S = up ? 100 - b : 100 + b, I = P * S, ch = r2((I - 10000) / 100);
    return {
      easy: tx(en, `किंमत 100, खप 100 → उत्पन्न 10,000. नवी किंमत ${P}, नवा खप ${S} → ${P} × ${S} = ${F(I)} → ${ch === 0 ? 'बदल नाही' : `${Math.abs(ch)}% ${ch > 0 ? 'वाढ' : 'घट'}`}.`, `Price 100, sale 100 → income 10,000. New price ${P}, new sale ${S} → ${P} × ${S} = ${F(I)} → ${ch === 0 ? 'no change' : `${Math.abs(ch)}% ${ch > 0 ? 'increase' : 'decrease'}`}.`),
      trap: trapOf(q, en, [[Math.abs(a - b), `${a}% व ${b}% सरळ वजा केले — बदल गुणाकारात येतात: ${up ? `+${a} − ${b}` : `−${a} + ${b}`} − ${a}×${b}/100 = ${F(ch)}%`, `${a}% and ${b}% were just subtracted — the changes multiply: ${up ? `+${a} − ${b}` : `−${a} + ${b}`} − ${a}×${b}/100 = ${F(ch)}%`], [(t, v) => near(v, Math.abs(ch)) && !/[−-]/.test(t) && ((ch > 0) !== /वाढ|increase/.test(t)), 'आकडा बरोबर पण दिशा उलटी — वाढ की घट ते 10,000 शी तुलना करून ठरवा', 'the figure is right but the direction is wrong — compare with 10,000 to decide rise or fall']]),
    };
  });

  def('m7votes', {
    idea: ['सर्व मते = 100%. कोणाचे टक्के माहीत नसतील तर 100 मधून बाकीचे वजा करा. दिलेली मते ज्या टक्क्यांची आहेत तेच टक्के वापरा.', 'All votes = 100%. If someone\'s percent is missing, take the others from 100. Use exactly the percent that the given number of votes belongs to.'],
    easy: ['1% = दिलेली मते ÷ त्यांचे टक्के; मग × 100.', '1% = given votes ÷ their percent; then × 100.'],
    trap: ['दिलेली मते चुकीच्या टक्क्यांशी जोडणे.', 'Matching the given votes with the wrong percent.'],
    tip: ['अवैध मते असतील तर आधी वैध मते काढा.', 'If there are invalid votes, find the valid votes first.'],
  }, (q, en, Q) => {
    const n = SN(Q);
    if (/अवैध|invalid/.test(Q)) {
      const [N, i, p] = n, V = N * (100 - i) / 100, W = V * p / 100;
      return {
        easy: tx(en, `वैध = ${100 - i}% of ${F(N)} = ${F(V)}; विजयी = ${p}% of ${F(V)} = ${F(W)}.`.replace(/% of /g, '% × '), `Valid = ${100 - i}% of ${F(N)} = ${F(V)}; winner = ${p}% of ${F(V)} = ${F(W)}.`),
        trap: trapOf(q, en, [[N * p / 100, `एकूण मतांचे ${p}% घेतले — अवैध मते आधी वगळायची`, `${p}% of ALL votes was taken — the invalid votes must be removed first`], [V, `ही सगळी वैध मते — त्यांचे ${p}% विजयी उमेदवाराचे`, `these are all the valid votes — the winner has ${p}% of them`], [V - W, 'हे हरलेल्याचे', 'these are the loser\'s']]),
      };
    }
    if (/दोन उमेदवार|between two candidates/.test(Q)) {
      const [p, M] = n, d = 2 * p - 100, N = M * 100 / d;
      return {
        easy: tx(en, `हरलेल्याला ${100 - p}%; फरक ${p} − ${100 - p} = ${d}% = ${F(M)} → 1% = ${F(M / d)} → 100% = ${F(N)}.`, `The loser got ${100 - p}%; gap ${p} − ${100 - p} = ${d}% = ${F(M)} → 1% = ${F(M / d)} → 100% = ${F(N)}.`),
        trap: trapOf(q, en, [[Math.round(M * 100 / p), `${F(M)} मते ${p}% मानली — ती विजयाचा फरक, म्हणजे ${d}%`, `${F(M)} votes were taken as ${p}% — they are the winning margin, i.e. ${d}%`], [Math.round(M * 100 / (100 - p)), `${F(M)} मते हरलेल्याची मानली — ती फरक आहेत`, `${F(M)} was taken as the loser's votes — it is the margin`]]),
      };
    }
    const [p1, p2, v3] = n, p3 = 100 - p1 - p2, N = v3 * 100 / p3;
    return {
      easy: tx(en, `तिसऱ्याचे टक्के = 100 − ${p1} − ${p2} = ${p3}% = ${F(v3)} → 1% = ${F(v3 / p3)} → 100% = ${F(N)}.`, `Third's percent = 100 − ${p1} − ${p2} = ${p3}% = ${F(v3)} → 1% = ${F(v3 / p3)} → 100% = ${F(N)}.`),
      trap: trapOf(q, en, [[v3 * 100 / p1, `${F(v3)} मते पहिल्याच्या ${p1}% शी जोडली — ती तिसऱ्याची (${p3}%)`, `${F(v3)} was matched with the first one's ${p1}% — it is the third one's (${p3}%)`], [v3 * 100 / p2, `${F(v3)} मते दुसऱ्याच्या ${p2}% शी जोडली — ती तिसऱ्याची (${p3}%)`, `${F(v3)} was matched with the second one's ${p2}% — it is the third one's (${p3}%)`], [v3 * 2, 'मते दुप्पट केली — टक्के न पाहता अंदाज', 'the votes were simply doubled — a guess without the percent']]),
    };
  });

  def('m7mix', {
    idea: ['मिश्रणात दूध (किंवा मलई) हरवत नाही: एकूण मलई = पहिल्यातील + दुसऱ्यातील. प्रमाण = एकूण मलई ÷ एकूण दूध. पाणी मिसळले तर दूध तेवढेच राहते, फक्त पाणी वाढते.', 'Nothing is lost in a mixture: total cream = cream of the first + cream of the second. Percent = total cream ÷ total milk. Adding water keeps the milk the same; only the water grows.'],
    easy: ['आधी लीटरमध्ये काढा (मलई किंवा दूध), टक्के शेवटी.', 'Work in litres first (cream or milk), percent at the end.'],
    trap: ['दोन टक्क्यांची साधी सरासरी घेणे — दूध कमी-जास्त असताना ती चूक.', 'Taking the plain average of the two percents — wrong when the amounts differ.'],
    tip: ['उत्तर दोन्ही टक्क्यांच्या मध्ये आणि जास्त दुधाच्या टक्क्याच्या जवळ असते.', 'The answer lies between the two percents, nearer the one with more milk.'],
  }, (q, en, Q) => {
    if (/मिसळावे|must be added/.test(Q)) {
      const T = g(Q, /([\d,]+) लीटर मिश्रणात|([\d,]+) litres of a mixture/), rs = [...Q.matchAll(/(\d+):(\d+)/g)].map(m => [+m[1], +m[2]]); if (rs.length < 2) return null;
      const [a, b] = rs[0], d = rs[1][1], M = T * a / (a + b), W = T * b / (a + b), W2 = M * d / a;
      return {
        easy: tx(en, `दूध ${F(M)}, पाणी ${F(W)} लीटर. दूध तेच → ${a}:${d} साठी पाणी = ${F(M)} × ${d}/${a} = ${F(W2)}; मिसळायचे = ${F(W2)} − ${F(W)} = ${F(W2 - W)}.`, `Milk ${F(M)}, water ${F(W)} litres. Milk stays → for ${a}:${d}, water = ${F(M)} × ${d}/${a} = ${F(W2)}; to add = ${F(W2)} − ${F(W)} = ${F(W2 - W)}.`),
        trap: trapOf(q, en, [[W2, `हे नव्या मिश्रणातले एकूण पाणी — आधीचे ${F(W)} लीटर वजा करायचे`, `this is ALL the water in the new mixture — the ${F(W)} litres already there must be taken off`]]),
      };
    }
    const [a, p, b, qq] = SN(Q); if (!isFinite(qq)) return null;
    const C = a * p / 100 + b * qq / 100, v = r2(C / (a + b) * 100);
    return {
      easy: tx(en, `मलई: ${a} × ${p}/100 = ${F(a * p / 100)}, ${b} × ${qq}/100 = ${F(b * qq / 100)} → ${F(C)} लीटर. एकूण दूध ${a + b} → ${F(C)} ÷ ${a + b} × 100 = ${v}%.`, `Cream: ${a} × ${p}/100 = ${F(a * p / 100)}, ${b} × ${qq}/100 = ${F(b * qq / 100)} → ${F(C)} litres. Total milk ${a + b} → ${F(C)} ÷ ${a + b} × 100 = ${v}%.`),
      trap: trapOf(q, en, [[r2((p + qq) / 2), `${p}% व ${qq}% ची साधी सरासरी — दूध ${a} व ${b} लीटर असे वेगवेगळे आहे`, `the plain average of ${p}% and ${qq}% — the milk amounts ${a} and ${b} litres differ`], [p + qq, 'टक्के मिळवले — प्रमाण कधीच दोघांपेक्षा जास्त होत नाही', 'the percents were added — the mixture can never be stronger than both']]),
    };
  });

  def('m7profit', {
    idea: ['नफा-तोटा नेहमी खरेदी किमतीवर मोजतात: नफा% = नफा ÷ खरेदी × 100. एका वस्तूची खरेदी व विक्री आधी एकाच मापात आणा (एक नग, एक डझन).', 'Profit and loss are always counted on the cost price: profit% = profit ÷ cost × 100. First bring cost and sale to the same unit (one piece, one dozen).'],
    easy: ['एका नगाचा हिशोब करा, किंवा पर्याय उलट तपासा.', 'Work with one piece, or check an option backwards.'],
    trap: ['विक्री किमतीवर टक्के काढणे किंवा वेगवेगळी मापे (शेकडा/डझन) थेट तुलना करणे.', 'Taking the percent on the selling price, or comparing different units (per hundred / per dozen) directly.'],
    tip: ['विक्री समान आणि नफा% = तोटा% असेल तर नेहमी तोटा: (r²/100)%.', 'Same selling price with profit% = loss% always means a loss: (r²/100)%.'],
  }, (q, en, Q) => {
    if (/पट|times/.test(Q)) return Object.assign({ idea: tx(en, LT.idea[0], LT.idea[1]) }, lossTimes(q, en, Q) || {});
    if (/केळी|bananas/.test(Q)) {
      const mr = !isEnQ(Q), c = g(Q, mr ? /(\d+) रुपये डझन दराने \d+ डझन/ : /dozen bananas at Rs\. (\d+)/), n = g(Q, mr ? /दराने (\d+) डझन केळी/ : /bought (\d+) dozen/), k = g(Q, /(\d+) डझन नासली|(\d+) dozen of them/), s = g(Q, /(\d+) रुपये डझन दराने विकली|rest at Rs\. (\d+)/);
      const C = n * c, S = (n - k) * s, d = S - C;
      return {
        easy: tx(en, `खरेदी ${n} × ${c} = ${C}; विकली फक्त ${n - k} डझन × ${s} = ${S}; ${S} − ${C} = ${F(d)} → ${d > 0 ? 'नफा' : 'तोटा'} ${Math.abs(d)}.`, `Cost ${n} × ${c} = ${C}; only ${n - k} dozen sold × ${s} = ${S}; ${S} − ${C} = ${F(d)} → ${d > 0 ? 'profit' : 'loss'} ${Math.abs(d)}.`),
        trap: trapOf(q, en, [[Math.abs(n * (s - c)), `नासलेली ${k} डझन विसरली — विकली फक्त ${n - k} डझन`, `the ${k} spoilt dozen were forgotten — only ${n - k} dozen were sold`], [(t, v) => near(v, Math.abs(d)) && (d > 0) === /तोटा|loss/i.test(t), 'आकडा बरोबर, पण नफा/तोटा उलटा — विक्री > खरेदी तरच नफा', 'the figure is right but profit/loss is reversed — profit only if sale > cost']]),
      };
    }
    if (/मोसंबी|Sweet limes/.test(Q)) {
      const c = g(Q, /([\d,]+) रुपये शेकडा|Rs\. ([\d,]+) per hundred/), s12 = g(Q, /(\d+) रुपये डझन|Rs\. (\d+) a dozen/), c1 = c / 100, s1 = s12 / 12, p = r2((s1 - c1) / c1 * 100);
      if (p === 0) return { easy: tx(en, `एक मोसंबी: खरेदी ${c} ÷ 100 = ${F(c1)}, विक्री ${s12} ÷ 12 = ${F(s1)} — दोन्ही सारख्याच, म्हणून ना नफा ना तोटा.`, `One sweet lime: cost ${c} ÷ 100 = ${F(c1)}, sale ${s12} ÷ 12 = ${F(s1)} — the same, so neither profit nor loss.`),
        trap: tx(en, `शेकडा (100) व डझन (12) थेट तुलना करू नका — ${c} व ${s12} वेगवेगळ्या संख्येच्या किमती आहेत.`, `Do not compare per hundred (100) with per dozen (12) directly — ${c} and ${s12} are prices of different numbers of fruit.`) };
      return {
        easy: tx(en, `एक मोसंबी: खरेदी ${c} ÷ 100 = ${F(c1)}, विक्री ${s12} ÷ 12 = ${F(s1)}. ${p >= 0 ? 'नफा' : 'तोटा'} ${F(Math.abs(s1 - c1))}; ${F(Math.abs(s1 - c1))} ÷ ${F(c1)} × 100 = ${Math.abs(p)}%.`, `One sweet lime: cost ${c} ÷ 100 = ${F(c1)}, sale ${s12} ÷ 12 = ${F(s1)}. ${p >= 0 ? 'Profit' : 'Loss'} ${F(Math.abs(s1 - c1))} on ${F(c1)} → ${Math.abs(p)}%.`),
        trap: trapOf(q, en, [[(t, v) => near(v, Math.abs(p)) && (p >= 0) === /तोटा|loss/i.test(t), 'टक्के बरोबर, पण नफा/तोटा उलटा', 'the percent is right but profit/loss is reversed']]) || tx(en, `शेकडा (100) व डझन (12) थेट तुलना करू नका — ${c} व ${s12} वेगवेगळ्या संख्येच्या किमती आहेत.`, `Do not compare per hundred (100) with per dozen (12) directly — ${c} and ${s12} are prices of different numbers of fruit.`),
      };
    }
    const r = g(Q, /(\d+)% (?:नफा|profit)/), S = SN(Q)[0]; if (!isFinite(r)) return null;
    const c1 = S * 100 / (100 + r), c2 = S * 100 / (100 - r), L = r2(r * r / 100);
    return {
      easy: tx(en, `खरेदी: पहिली ${F(c1)}, दुसरी ${F(c2)} → एकूण ${F(c1 + c2)}; विक्री ${F(2 * S)} → तोटा; थेट (${r})²/100 = ${L}%.`, `Cost: first ${F(c1)}, second ${F(c2)} → total ${F(c1 + c2)}; sale ${F(2 * S)} → a loss; directly (${r})²/100 = ${L}%.`),
      trap: trapOf(q, en, [[t => /ना नफा|neither/i.test(t), `${r}% नफा व ${r}% तोटा एकमेकांना रद्द करत नाहीत — दोन्ही वस्तूंच्या खरेदी किमती वेगळ्या (${F(c1)} व ${F(c2)})`, `${r}% profit and ${r}% loss do not cancel — the two cost prices differ (${F(c1)} and ${F(c2)})`], [(t, v) => near(v, L) && /नफा|profit/i.test(t), 'आकडा बरोबर, पण इथे नेहमी तोटा होतो', 'the figure is right, but here it is always a loss']]),
    };
  });

  def('m7disc', {
    idea: ['छापील किंमत म्हणजे वस्तूवरचा टॅग; सूट त्या टॅगवरूनच कमी करतात. 15% सूट → ग्राहक टॅगच्या 85% देतो.', 'The marked price is the tag on the item; the discount is taken off that tag. 15% off → the customer pays 85% of the tag.'],
    easy: ['उलट तपासा: छापील किंमत × (100 − सूट)/100 = विक्री किंमत येते का.', 'Check backwards: marked price × (100 − discount)/100 — does it give the selling price?'],
    trap: ['सूट विक्री किमतीवर मोजणे.', 'Counting the discount on the selling price.'],
    tip: ['(100 − सूट)% = विक्री किंमत — एवढे लिहिले की उत्तर एका भागाकारात.', '(100 − discount)% = selling price — write that and one division gives the answer.'],
  }, (q, en, Q) => {
    if (/छापील किंमत किती|marked price\?/.test(Q)) {
      const d = g(Q, /शेकडा (\d+) सूट|discount of (\d+)%/), S = g(Q, /([\d,]+) रुपयांना मिळाला|for Rs\. ([\d,]+) after/), M = S * 100 / (100 - d);
      return {
        easy: tx(en, `${100 - d}% = ${F(S)} → 1% = ${F(S / (100 - d))} → 100% = ${F(M)}. तपासा: ${F(M)} − ${d}% = ${F(M - M * d / 100)} ✔.`, `${100 - d}% = ${F(S)} → 1% = ${F(S / (100 - d))} → 100% = ${F(M)}. Check: ${F(M)} − ${d}% = ${F(M - M * d / 100)} ✔.`),
        trap: trapOf(q, en, [[Math.round(S * (100 + d) / 100), `${F(S)} मध्ये ${d}% मिळवले — सूट छापील किमतीवर होती, विक्रीवर नाही`, `${d}% was added to ${F(S)} — the discount was on the marked price, not on the selling price`]]),
      };
    }
    const [M, S] = SN(Q); if (!isFinite(S)) return null;
    const d = r2((M - S) / M * 100);
    return {
      easy: tx(en, `सूट = ${F(M)} − ${F(S)} = ${F(M - S)}; टॅगवर: ${F(M - S)} ÷ ${F(M)} × 100 = ${d}%. तपासा: ${F(M)} चे ${d}% = ${F(M - S)} ✔.`, `Discount = ${F(M)} − ${F(S)} = ${F(M - S)}; on the tag: ${F(M - S)} ÷ ${F(M)} × 100 = ${d}%. Check: ${d}% of ${F(M)} = ${F(M - S)} ✔.`),
      trap: trapOf(q, en, [[r2((M - S) / S * 100), `सूट ${F(S)} (विक्री किंमत) वर मोजली — छापील ${F(M)} वर मोजायची`, `the discount was counted on ${F(S)} (selling price) — count it on the marked ${F(M)}`]]) || tx(en, `सूट विक्री किमतीवर मोजली तर ${F(M - S)} ÷ ${F(S)} × 100 ≈ ${r2((M - S) / S * 100)}% येते — चूक; सूट नेहमी छापील किमतीवर (${F(M)}).`, `Counting on the selling price gives ${F(M - S)} ÷ ${F(S)} × 100 ≈ ${r2((M - S) / S * 100)}% — wrong; a discount is always on the marked price (${F(M)}).`),
    };
  });

  def('m7comm', {
    idea: ['दलाल व्यवहार घडवून देतो आणि किमतीवर काही टक्के घेतो. घेणाऱ्याचा खर्च = किंमत + दलाली; विकणाऱ्याला मिळतात = किंमत − दलाली.', 'An agent arranges the deal and takes a percent of the price. The buyer pays price + commission; the seller receives price − commission.'],
    easy: ['1% = किंमत ÷ 100; मग × दर.', '1% = price ÷ 100; then × rate.'],
    trap: ['दलाली कोण देतो ते न पाहता मिळवणे/वजा करणे.', 'Adding or subtracting the commission without seeing who pays it.'],
    tip: ['"घेतली" → मिळवा, "विकली" → वजा करा.', '"Bought" → add, "sold" → subtract.'],
  }, (q, en, Q) => {
    if (/दलाली मिळाली|got a commission/.test(Q)) {
      const c = g(Q, /([\d,]+) रुपये दलाली|commission of Rs\. ([\d,]+)/), r = g(Q, /([\d.]+)% दराने|at ([\d.]+)%/), P = c * 100 / r;
      return {
        easy: tx(en, `${r}% = ${F(c)} → 1% = ${F(c / r)} → 100% = ${F(P)}.`, `${r}% = ${F(c)} → 1% = ${F(c / r)} → 100% = ${F(P)}.`),
        trap: trapOf(q, en, [[Math.round(c * r * 100), `${r} ने गुणले — ${r}% = ${F(c)}, म्हणून ${r} ने भागायचे`, `multiplied by ${r} — ${r}% = ${F(c)}, so divide by ${r}`], [P + c, 'किमतीत दलाली मिळवली — किंमतच विचारली आहे', 'the commission was added to the price — only the price is asked']]),
      };
    }
    if (/संजय|Sanjay/.test(Q)) {
      const P = g(Q, /([\d,]+) रुपयांना विकली|for Rs\. ([\d,]+)/), r = g(Q, /([\d.]+)% दलाली|paid ([\d.]+)% commission/), c = P * r / 100;
      return {
        easy: tx(en, `दलाली = ${F(P)} × ${r}/100 = ${F(c)}; संजयला ${F(P)} − ${F(c)} = ${F(P - c)}.`, `Commission = ${F(P)} × ${r}/100 = ${F(c)}; Sanjay gets ${F(P)} − ${F(c)} = ${F(P - c)}.`),
        trap: trapOf(q, en, [[P + c, 'दलाली मिळवली — विकणारा दलाली देतो, त्याला मिळत नाही', 'the commission was added — the seller pays it, he does not receive it'], [P, 'दलाली वजा करायची राहिली', 'the commission was not taken off'], [c, 'ही फक्त दलाली', 'this is only the commission']]),
      };
    }
    const P = g(Q, /दलालामार्फत ([\d,]+) रुपयांना|for Rs\. ([\d,]+) through/), r = g(Q, /दलाली ([\d.]+)%|paid ([\d.]+)% commission/), x = g(Q, /([\d,]+) रुपये भाडे|Rs\. ([\d,]+) as fare/), extra = isFinite(x) ? x : 0, c = P * r / 100;
    return {
      easy: tx(en, `दलाली = ${F(P)} × ${r}/100 = ${F(c)}; एकूण = ${F(P)} + ${F(c)}${extra ? ` + ${F(extra)}` : ''} = ${F(P + c + extra)}.`, `Commission = ${F(P)} × ${r}/100 = ${F(c)}; total = ${F(P)} + ${F(c)}${extra ? ` + ${F(extra)}` : ''} = ${F(P + c + extra)}.`),
      trap: trapOf(q, en, [[P + extra, 'दलाली विसरली', 'the commission was forgotten'], [P - c + extra, 'दलाली वजा केली — घेणारा दलाली देतो, म्हणजे खर्च वाढतो', 'the commission was subtracted — the buyer pays it, so his cost goes up'], [P + c + extra + c, 'दलाली दोनदा मिळवली', 'the commission was added twice']]),
    };
  });

  // ───────── सरळव्याज, चक्रवाढव्याज, घसारा ─────────
  def('m7si', {
    idea: ['सरळव्याज म्हणजे पैसे वापरण्याचे भाडे: दर वर्षी तेवढेच, मुद्दलावरच. रास = मुद्दल + व्याज.', 'Simple interest is rent for using money: the same every year, always on the principal. Amount = principal + interest.'],
    easy: ['1 वर्षाचे व्याज आधी काढा, मग वर्षांनी गुणा.', 'Find one year\'s interest first, then multiply by the years.'],
    trap: ['रास विचारली असताना फक्त व्याज देणे.', 'Giving only the interest when the amount is asked.'],
    tip: ['दोन राशींचा फरक = त्या वर्षांच्या फरकाचे व्याज.', 'The difference of two amounts = interest for the difference in years.'],
  }, (q, en, Q) => {
    const n = SN(Q);
    if (/रास|amount of a principal/.test(Q)) {
      const n2 = n[0], a5 = n[1], n1 = n[2], a3 = n[3], I1 = (a5 - a3) / (n2 - n1), P = a3 - n1 * I1;
      return {
        easy: tx(en, `${n2 - n1} वर्षांचे व्याज = ${F(a5)} − ${F(a3)} = ${F(a5 - a3)} → 1 वर्ष ${F(I1)}. मुद्दल = ${F(a3)} − ${n1} × ${F(I1)} = ${F(P)}.`, `Interest for ${n2 - n1} years = ${F(a5)} − ${F(a3)} = ${F(a5 - a3)} → 1 year ${F(I1)}. Principal = ${F(a3)} − ${n1} × ${F(I1)} = ${F(P)}.`),
        trap: trapOf(q, en, [[a3 - (a5 - a3), `${n1} वर्षांच्या राशीतून ${n2 - n1} वर्षांचेच व्याज वजा केले — ${n1} वर्षांचे (${n1} × ${F(I1)}) वजा करायचे`, `only ${n2 - n1} years' interest was taken from the ${n1}-year amount — take ${n1} years' (${n1} × ${F(I1)})`]]),
      };
    }
    const [P1, r1, P2, r_2, yrs] = n, I1 = P1 * r1 * yrs / 100, I2 = P2 * r_2 * yrs / 100, A = P1 + P2 + I1 + I2;
    return {
      easy: tx(en, `1 वर्षाचे व्याज: ${F(P1)} चे ${r1}% = ${F(P1 * r1 / 100)}, ${F(P2)} चे ${r_2}% = ${F(P2 * r_2 / 100)} → ${F((I1 + I2) / yrs)}; ${yrs} वर्षे → ${F(I1 + I2)}. रास = ${F(P1 + P2)} + ${F(I1 + I2)} = ${F(A)}.`, `One year's interest: ${r1}% of ${F(P1)} = ${F(P1 * r1 / 100)}, ${r_2}% of ${F(P2)} = ${F(P2 * r_2 / 100)} → ${F((I1 + I2) / yrs)}; ${yrs} years → ${F(I1 + I2)}. Amount = ${F(P1 + P2)} + ${F(I1 + I2)} = ${F(A)}.`),
      trap: trapOf(q, en, [[I1 + I2, 'हे फक्त व्याज — कर्जाची मूळ रक्कमही परत द्यायची', 'this is only the interest — the loan itself must also be paid back'], [P1 + P2 + (I1 + I2) / yrs, `फक्त 1 वर्षाचे व्याज मिळवले — ${yrs} वर्षांचे हवे`, `only one year's interest was added — ${yrs} years are needed`]]),
    };
  });

  def('m7ci', {
    idea: ['चक्रवाढ व्याज म्हणजे बर्फाचा गोळा: दर वर्षीचे व्याज मुद्दलात मिसळते आणि पुढच्या वर्षी त्या व्याजावरही व्याज मिळते. म्हणून ते सरळव्याजापेक्षा जास्त.', 'Compound interest is a snowball: each year\'s interest joins the principal, and next year the interest earns interest too. So it beats simple interest.'],
    easy: ['वर्षानुवर्षे रास काढा: दर वर्षी आधीच्या राशीचे r% मिळवा.', 'Go year by year: each year add r% of the previous amount.'],
    trap: ['सरळव्याज काढणे, किंवा व्याजाऐवजी रास देणे.', 'Working out simple interest, or giving the amount instead of the interest.'],
    tip: ['2 वर्षांत चक्रवाढ − सरळव्याज = P × (r/100)².', 'For 2 years, CI − SI = P × (r/100)².'],
  }, (q, en, Q) => {
    const P = g(Q, /([\d,]+) रुपयांचे|on Rs\. ([\d,]+)/), r = g(Q, /([\d.]+)%? दराने|at ([\d.]+)%? p\.c\.p\.a/); if (!isFinite(P) || !isFinite(r)) return null;
    const y1 = P * r / 100;
    if (/फरक|difference/.test(Q)) {
      const d = P * r * r / 10000;
      return {
        easy: tx(en, `पहिल्या वर्षाचे व्याज ${F(y1)} दोन्हीत सारखे. दुसऱ्या वर्षी चक्रवाढीत त्या ${F(y1)} वरही ${r}% → ${F(y1)} × ${r}/100 = ${F(d)} — हाच फरक.`, `The first year's interest ${F(y1)} is the same in both. In year 2 compound interest also earns ${r}% on that ${F(y1)} → ${F(y1)} × ${r}/100 = ${F(d)} — that is the difference.`),
        trap: trapOf(q, en, [[y1, `हे एका वर्षाचे सरळव्याज — फरक म्हणजे व्याजावरचे व्याज`, `this is one year's simple interest — the difference is the interest on interest`], [2 * d, 'दुप्पट केले — 2 वर्षांत व्याजावरचे व्याज एकदाच', 'doubled by mistake — in 2 years the interest on interest comes once']]),
      };
    }
    if (/1½/.test(Q)) {
      const A1 = P + y1, A = A1 * (1 + r / 200), I = A - P;
      return {
        easy: tx(en, `1 ले वर्ष: ${F(P)} + ${F(y1)} = ${F(A1)}. पुढचे ½ वर्ष: ${r / 2}% of ${F(A1)} = ${F(A - A1)}. व्याज = ${F(A)} − ${F(P)} = ${F(I)}.`.replace('% of ', '% × '), `Year 1: ${F(P)} + ${F(y1)} = ${F(A1)}. Next ½ year: ${r / 2}% of ${F(A1)} = ${F(A - A1)}. Interest = ${F(A)} − ${F(P)} = ${F(I)}.`),
        trap: trapOf(q, en, [[Math.round(P * (1 + r / 100) ** 2) - P, '½ वर्ष पूर्ण वर्ष मानले — शेवटच्या ½ वर्षाचा दर r/2', 'the ½ year was taken as a full year — the last ½ year uses r/2'], [P * r * 1.5 / 100, 'हे सरळव्याज — दुसऱ्या टप्प्यात व्याजावरही व्याज', 'this is simple interest — in the second step interest earns interest']]),
      };
    }
    const yrs = g(Q, /(\d) वर्षांचे|for (\d) years/), A = Math.round(P * (1 + r / 100) ** yrs), I = A - P;
    const seq = []; for (let i = 1; i <= yrs; i++) seq.push(F(i === yrs ? A : P * (1 + r / 100) ** i));
    return {
      easy: tx(en, `दर वर्षी ${r}% वाढ: ${F(P)} → ${seq.join(' → ')}. व्याज = ${F(A)} − ${F(P)} = ${F(I)}.`, `${r}% growth each year: ${F(P)} → ${seq.join(' → ')}. Interest = ${F(A)} − ${F(P)} = ${F(I)}.`),
      trap: trapOf(q, en, [[P * r * yrs / 100, 'हे सरळव्याज — चक्रवाढीत प्रत्येक वर्षी नव्या राशीवर व्याज', 'this is simple interest — compound interest is on the new amount each year'], [A, 'ही रास — व्याज = रास − मुद्दल', 'this is the amount — interest = amount − principal']]),
    };
  });

  def('m7deprec', {
    idea: ['घसारा म्हणजे किंमत वितळणे: दर वर्षी त्या वेळच्या किमतीचा ठरावीक भाग कमी होतो (बर्फाच्या खड्याप्रमाणे — जे उरले त्याचेच वितळते). म्हणून ते चक्रवाढीसारखे, फक्त उलटे.', 'Depreciation is value melting: each year a fixed share of the value AT THAT TIME goes (like an ice cube — only what is left can melt). So it works like compound interest, backwards.'],
    easy: ['वर्षानुवर्षे काढा: दर वर्षी (100 − r)% उरते.', 'Go year by year: each year (100 − r)% remains.'],
    trap: ['दर वर्षी मूळ किमतीवरच घट मोजणे (सरळ घट).', 'Taking the fall on the original price every year (a straight fall).'],
    tip: ['10% घसारा → दर वर्षी × 9/10; मूळ किंमत काढताना × 10/9.', '10% depreciation → × 9/10 each year; going back to the original, × 10/9.'],
  }, (q, en, Q) => {
    if (/मूळ|originally/.test(Q)) {
      const yrs = g(Q, /(\d+) वर्षे वापरलेले|used for (\d+) years/), V = g(Q, /([\d,]+) रुपयांना घेतले|for Rs\. ([\d,]+)\./), r = g(Q, /([\d.]+)% असेल|is ([\d.]+)% p\.c\.p\.a/), P = Math.round(V / (1 - r / 100) ** yrs);
      return {
        easy: tx(en, `उलट तपासा: ${F(P)} × (${(100 - r) / 100})^${yrs} = ${F(Math.round(P * (1 - r / 100) ** yrs))} ✔.`, `Check backwards: ${F(P)} × (${(100 - r) / 100})^${yrs} = ${F(Math.round(P * (1 - r / 100) ** yrs))} ✔.`),
        trap: trapOf(q, en, [[Math.round(V / (1 - r / 100)), `फक्त एका वर्षाचा घसारा उलट केला — ${yrs} वर्षांचा करायचा`, `only one year of depreciation was undone — ${yrs} years are needed`]]),
      };
    }
    const yrs = g(Q, /(\d+) वर्षांपूर्वी|(\d+) years ago/), P = g(Q, /यंत्र ([\d,]+) रुपयांना|machine for Rs\. ([\d,]+)/), r = g(Q, /([\d.]+)% ने कमी|by ([\d.]+)% every/);
    const seq = []; for (let i = 1; i <= yrs; i++) seq.push(F(Math.round(P * (1 - r / 100) ** i)));
    return {
      easy: tx(en, `दर वर्षी ${100 - r}% उरते: ${F(P)} → ${seq.join(' → ')}.`, `${100 - r}% remains each year: ${F(P)} → ${seq.join(' → ')}.`),
      trap: trapOf(q, en, [[P - P * r * yrs / 100, `दर वर्षी मूळ ${F(P)} वरच ${r}% घट मोजली — घसारा त्या वर्षीच्या किमतीवर`, `${r}% of the original ${F(P)} was taken every year — depreciation is on that year's value`], [Math.round(P * (1 - r / 100) ** (yrs + 1)), 'एक वर्ष जास्त मोजले', 'one year too many'], [Math.round(P * (1 - r / 100) ** (yrs - 1)), 'एक वर्ष कमी मोजले', 'one year too few']]),
    };
  });

  // ───────── सरासरी, काम-वेळ, वेग ─────────
  const sg = v => (v > 0 ? `+${F(v)}` : v < 0 ? F(v) : '0');
  def('m7avg', {
    idea: ['सरासरी म्हणजे सगळ्यांना सारखे वाटल्यावर प्रत्येकाला मिळणारे: ग्लासांमधले पाणी एकमेकांत ओतून सगळ्यांची पातळी सारखी केली तर ती पातळी. एकूण बेरीज = सरासरी × संख्या.', 'The average is what each gets when everything is shared equally: pour water between glasses until all are level — that level. Total = average × how many.'],
    easy: ['विचलन पद्धत: प्रत्येक संख्या सरासरीपेक्षा किती जास्त/कमी ते लिहा; सगळ्या विचलनांची बेरीज 0 हवी.', 'Deviation way: write how much each number is above or below the average; all deviations must add up to 0.'],
    trap: ['गाळलेली संख्या सरासरीइतकीच मानणे.', 'Taking the missing number to be the average itself.'],
    tip: ['मोठ्या संख्या असतील तर विचलन पद्धत सर्वांत जलद.', 'With big numbers the deviation way is the fastest.'],
  }, (q, en, Q) => {
    const m = Q.match(/^(.*), x या (\d+) संख्यांची सरासरी ([\d,]+)/) || Q.match(/average of the (\d+) numbers (.*), x is ([\d,]+)/);
    if (!m) return null;
    const mr = /सरासरी/.test(m[0]), xs = SN(mr ? m[1] : m[2]), avg = +m[3].replace(/,/g, ''), dv = xs.map(x => x - avg), D = dv.reduce((a, b) => a + b, 0), x = avg - D;
    return {
      easy: tx(en, `सरासरी ${F(avg)} पासून विचलने: ${dv.map(v => `(${sg(v)})`).join(' + ')} = ${sg(D)}. एकूण 0 होण्यासाठी x चे विचलन ${sg(-D)} → x = ${F(avg)} ${D > 0 ? '−' : '+'} ${F(Math.abs(D))} = ${F(x)}.`, `Deviations from ${F(avg)}: ${dv.map(v => `(${sg(v)})`).join(' + ')} = ${sg(D)}. To make the total 0, x must be ${sg(-D)} → x = ${F(avg)} ${D > 0 ? '−' : '+'} ${F(Math.abs(D))} = ${F(x)}.`),
      trap: trapOf(q, en, [[avg, `x सरासरीइतकाच (${F(avg)}) मानला — ते तेव्हाच जेव्हा बाकीच्यांची विचलने मिळून 0; इथे ती ${sg(D)}`, `x was taken equal to the average (${F(avg)}) — that works only if the other deviations add to 0; here they are ${sg(D)}`]]),
    };
  });

  def('m7avgTable', {
    idea: ['वारंवारता म्हणजे ती किंमत किती वेळा आली. 40 किलोचे 5 खेळाडू म्हणजे 40 पाच वेळा मोजायचे. मध्यमान = Σfx ÷ Σf.', 'Frequency is how many times a value occurs. 5 players of 40 kg means 40 is counted five times. Mean = Σfx ÷ Σf.'],
    easy: ['सर्वांत लहान किंमत पाया मानून फक्त फरकांचा हिशोब करा — आकडे लहान राहतात.', 'Take the smallest value as a base and work only with the differences — the numbers stay small.'],
    trap: ['वारंवारता न पाहता किमतींची साधी सरासरी घेणे.', 'Taking the plain average of the values, ignoring the frequencies.'],
    tip: ['मध्यमान नेहमी सर्वांत लहान व सर्वांत मोठ्या किमतीच्या मध्येच — बाहेरचे पर्याय बाद.', 'The mean always lies between the smallest and the largest value — options outside are out.'],
  }, (q, en, Q) => {
    const pr = [...Q.matchAll(/(\d+) → (\d+|f)/g)].map(m => [+m[1], m[2] === 'f' ? 'f' : +m[2]]); if (pr.length < 3) return null;
    if (pr.some(p => p[1] === 'f')) {
      const m = g(Q, /मध्यमान ([\d.]+)|data is ([\d.]+)/), j = pr.findIndex(p => p[1] === 'f'), known = pr.filter(p => p[1] !== 'f');
      const S0 = known.reduce((s, [x, f]) => s + f * (x - m), 0), dj = pr[j][0] - m, f = -S0 / dj; if (!near(f, ansVal(q))) return null;
      return {
        easy: tx(en, `विचलन पद्धत: मध्यमान ${m} पासून Σf(x − ${m}) = 0. माहीत असलेले: ${known.map(([x, ff]) => `${ff}×(${sg(x - m)})`).join(' + ')} = ${sg(S0)}. म्हणून f × (${sg(dj)}) = ${sg(-S0)} → f = ${F(f)}.`, `Deviation way: about the mean ${m}, Σf(x − ${m}) = 0. Known: ${known.map(([x, ff]) => `${ff}×(${sg(x - m)})`).join(' + ')} = ${sg(S0)}. So f × (${sg(dj)}) = ${sg(-S0)} → f = ${F(f)}.`),
        trap: trapOf(q, en, [[known.reduce((s, p) => s + p[1], 0), 'ही इतर वारंवारतांची बेरीज — f ते नाही', 'this is the sum of the other frequencies — not f']]) || tx(en, `Σf मध्ये f स्वतःही मोजायचा: (${known.reduce((s, p) => s + p[1], 0)} + f), फक्त ${known.reduce((s, p) => s + p[1], 0)} नाही — आणि x × f मध्ये f ला ${pr[j][0]} ने गुणायचे.`, `f itself is part of Σf: (${known.reduce((s, p) => s + p[1], 0)} + f), not just ${known.reduce((s, p) => s + p[1], 0)} — and f is multiplied by ${pr[j][0]} in Σfx.`),
      };
    }
    const N = pr.reduce((s, p) => s + p[1], 0), S = pr.reduce((s, [x, f]) => s + x * f, 0), mean = S / N, b = pr[0][0], Sd = pr.reduce((s, [x, f]) => s + f * (x - b), 0);
    return {
      easy: tx(en, `पाया ${b}: फरक × वारंवारता = ${pr.map(([x, f]) => `${f}×${x - b}`).join(' + ')} = ${Sd}; ${Sd} ÷ ${N} = ${F(Sd / N)} → मध्यमान = ${b} + ${F(Sd / N)} = ${F(mean)}.`, `Base ${b}: difference × frequency = ${pr.map(([x, f]) => `${f}×${x - b}`).join(' + ')} = ${Sd}; ${Sd} ÷ ${N} = ${F(Sd / N)} → mean = ${b} + ${F(Sd / N)} = ${F(mean)}.`),
      trap: trapOf(q, en, [[r2(pr.reduce((s, p) => s + p[0], 0) / pr.length), `${pr.map(p => p[0]).join(', ')} यांची साधी सरासरी — कोणते वजन किती खेळाडूंचे ते (वारंवारता) विसरले`, `the plain average of ${pr.map(p => p[0]).join(', ')} — how many players have each weight (the frequency) was ignored`]]),
    };
  });

  def('m7workers', {
    idea: ['काम = मजूर × दिवस (जणू एकूण "मजूर-दिवस"). काम तेच राहिले तर दिवस कमी करायला मजूर वाढवावे लागतात. दोघे मिळून केल्यास एका दिवसाची कामे मिळवायची.', 'Work = workers × days (total "worker-days"). For the same work, fewer days need more workers. Two working together: add their work per day.'],
    easy: ['काम ल.सा.वि. इतक्या भागांचे माना — रोजचे काम पूर्ण संख्यांत येते.', 'Take the work as LCM-many units — each day\'s work becomes a whole number.'],
    trap: ['"आणखी किती" विचारले असताना एकूण संख्या देणे, किंवा दोघांच्या दिवसांची सरासरी घेणे.', 'Giving the total when "how many more" is asked, or averaging the two people\'s days.'],
    tip: ['दोघे मिळून = (a × b) ÷ (a + b); ते दोघांपैकी कमी दिवसांपेक्षाही कमी असते.', 'Together = (a × b) ÷ (a + b); it is less than even the faster one\'s days.'],
  }, (q, en, Q) => {
    const n = SN(Q);
    if (/दोघांनी|together/.test(Q)) {
      const [a, b] = n, L = lcm(a, b), t = a * b / (a + b);
      return {
        easy: tx(en, `काम ${L} भाग माना: प्रकाश रोज ${L / a}, प्रसाद रोज ${L / b} → मिळून ${L / a + L / b} भाग रोज → ${L} ÷ ${L / a + L / b} = ${F(t)} दिवस.`, `Take the work as ${L} units: Prakash does ${L / a} a day, Prasad ${L / b} → together ${L / a + L / b} a day → ${L} ÷ ${L / a + L / b} = ${F(t)} days.`),
        trap: trapOf(q, en, [[(a + b) / 2, `${a} व ${b} ची सरासरी — दोघे मिळून काम दोघांपैकी वेगवान व्यक्तीपेक्षाही (${Math.min(a, b)} दिवस) लवकर होते`, `the average of ${a} and ${b} — together they finish even sooner than the faster one alone (${Math.min(a, b)} days)`], [Math.abs(a - b), 'दिवसांचा फरक घेतला — त्याला अर्थ नाही', 'the difference of the days — it means nothing here']]),
      };
    }
    const [m, d, d2] = n, W = m * d, m2 = W / d2;
    return {
      easy: tx(en, `एकूण काम ${m} × ${d} = ${W} मजूर-दिवस. ${d2} दिवसांत → ${W} ÷ ${d2} = ${m2} मजूर; आणखी ${m2} − ${m} = ${m2 - m}.`, `Total work ${m} × ${d} = ${W} worker-days. In ${d2} days → ${W} ÷ ${d2} = ${m2} workers; more = ${m2} − ${m} = ${m2 - m}.`),
      trap: trapOf(q, en, [[m2, `${m2} हे एकूण मजूर — "आणखी किती" विचारले, म्हणून ${m} वजा करा`, `${m2} is the total — "how many more" is asked, so take away ${m}`], [d - d2, 'दिवसांचा फरक — मजूर नव्हे', 'the difference in days — not workers']]),
    };
  });

  def('m7train', {
    idea: ['आगगाडी बोगदा/फलाट ओलांडते तेव्हा तिचे शेपूटही बाहेर यायला हवे — म्हणून अंतर = गाडीची लांबी + बोगदा/फलाट. खांब म्हणजे लांबी नसलेली वस्तू: अंतर = फक्त गाडीची लांबी. किमी/तास × 5/18 = मी/से (1 किमी = 1000 मी, 1 तास = 3600 से).', 'A train has crossed a tunnel or platform only when its tail is out — so distance = train + tunnel/platform. A pole has no length: distance = the train alone. km/h × 5/18 = m/s (1 km = 1000 m, 1 h = 3600 s).'],
    easy: ['ओळखीचे वेग लक्षात ठेवा: 36 → 10, 54 → 15, 72 → 20, 90 → 25 मी/से.', 'Remember: 36 → 10, 54 → 15, 72 → 20, 90 → 25 m/s.'],
    trap: ['गाडीची लांबी विसरणे किंवा किमी/तास चे मी/से न करणे.', 'Forgetting the train\'s length, or not turning km/h into m/s.'],
    tip: ['विरुद्ध दिशा → वेग मिळवा; एकाच दिशा → वजा करा.', 'Opposite directions → add the speeds; same direction → subtract.'],
  }, (q, en, Q) => {
    const n = SN(Q), ms = v => v * 5 / 18;
    if (/दोन आगगाड्या|Two trains/.test(Q)) {
      const [L1, L2, v1, v2] = n, s = ms(v1 + v2), t = (L1 + L2) / s;
      return {
        easy: tx(en, `समोरासमोर: ${v1} + ${v2} = ${v1 + v2} किमी/तास = ${F(s)} मी/से; अंतर ${L1} + ${L2} = ${L1 + L2} मी → ${F(t)} सेकंद.`, `Head-on: ${v1} + ${v2} = ${v1 + v2} km/h = ${F(s)} m/s; distance ${L1} + ${L2} = ${L1 + L2} m → ${F(t)} seconds.`),
        trap: trapOf(q, en, [[Math.round((L1 + L2) / (ms(Math.abs(v1 - v2)) || 1)), 'वेग वजा केले — विरुद्ध दिशेने जाताना ते मिळवायचे', 'the speeds were subtracted — in opposite directions they add'], [Math.round(L1 / s), 'फक्त एका गाडीची लांबी घेतली', 'only one train\'s length was used']]),
      };
    }
    if (/खांब|pole/.test(Q)) {
      const [v, t] = n;
      return {
        easy: tx(en, `${v} किमी/तास = ${F(ms(v))} मी/से; खांब ओलांडणे = फक्त गाडीची लांबी → ${F(ms(v))} × ${t} = ${F(ms(v) * t)} मी.`, `${v} km/h = ${F(ms(v))} m/s; crossing a pole = the train's own length → ${F(ms(v))} × ${t} = ${F(ms(v) * t)} m.`),
        trap: trapOf(q, en, [[v * t, `${v} × ${t} — किमी/तास चे मी/से (× 5/18) केले नाही`, `${v} × ${t} — km/h was not turned into m/s (× 5/18)`], [ms(v) * t * 2, 'दुप्पट मोजले', 'counted twice']]),
      };
    }
    if (/फलाट|platform/.test(Q)) {
      const [v, P, t] = n, D = ms(v) * t;
      return {
        easy: tx(en, `${v} किमी/तास = ${F(ms(v))} मी/से; ${t} सेकंदांत ${F(D)} मी = गाडी + फलाट → गाडी = ${F(D)} − ${P} = ${F(D - P)} मी.`, `${v} km/h = ${F(ms(v))} m/s; in ${t} s it goes ${F(D)} m = train + platform → train = ${F(D)} − ${P} = ${F(D - P)} m.`),
        trap: trapOf(q, en, [[D, `हे एकूण अंतर — त्यात फलाटाचे ${P} मी आहेत, ते वजा करा`, `this is the whole distance — it includes the ${P} m platform; take it away`], [D + P, 'फलाट वजा करायच्या ऐवजी मिळवला', 'the platform was added instead of taken away']]),
      };
    }
    const [L, v, B] = n, s = ms(v), t = (L + B) / s;
    return {
      easy: tx(en, `${v} किमी/तास = ${F(s)} मी/से; अंतर ${L} + ${B} = ${L + B} मी → ${L + B} ÷ ${F(s)} = ${F(t)} सेकंद.`, `${v} km/h = ${F(s)} m/s; distance ${L} + ${B} = ${L + B} m → ${L + B} ÷ ${F(s)} = ${F(t)} seconds.`),
      trap: trapOf(q, en, [[B / s, 'फक्त बोगद्याची लांबी घेतली — गाडीचे शेपूट बाहेर येईपर्यंत गाडीची लांबीही', 'only the tunnel was used — until the tail is out, the train\'s length counts too'], [L / s, 'फक्त गाडीची लांबी घेतली — बोगद्याचीही मिळवायची', 'only the train\'s length was used — add the tunnel'], [r2((L + B) / v), 'किमी/तास चे मी/से (× 5/18) केले नाही', 'km/h was not turned into m/s (× 5/18)']]),
    };
  });

  def('m7boat', {
    idea: ['प्रवाहाच्या दिशेने नाव म्हणजे हलत्या सरकत्या जिन्यावर चालणे — वेग मिळतात (नाव + प्रवाह). विरुद्ध दिशेने — वजा होतात (नाव − प्रवाह).', 'Going with the stream is like walking on a moving walkway — the speeds add (boat + stream). Against it they subtract (boat − stream).'],
    easy: ['नाव = (खाली + वर) ÷ 2, प्रवाह = (खाली − वर) ÷ 2.', 'Boat = (down + up) ÷ 2, stream = (down − up) ÷ 2.'],
    trap: ['÷ 2 विसरणे, किंवा प्रवाहाचा वेग न धरणे.', 'Forgetting the ÷ 2, or leaving out the stream.'],
    tip: ['अंतर तेच असेल तर जास्त वेग → कमी वेळ.', 'Same distance, more speed → less time.'],
  }, (q, en, Q) => {
    const n = SN(Q);
    if (/प्रवाहाच्या दिशेने ताशी|goes downstream at/.test(Q)) {
      const [d, u] = n, s = (d - u) / 2, b = (d + u) / 2, askS = /तर प्रवाहाचा|speed of the stream\?/.test(Q);
      return {
        easy: tx(en, `खाली ${d} = नाव + प्रवाह, वर ${u} = नाव − प्रवाह. मिळवून ÷ 2: नाव = ${F(b)}; वजा करून ÷ 2: प्रवाह = ${F(s)}.`, `Down ${d} = boat + stream, up ${u} = boat − stream. Add and ÷ 2: boat = ${F(b)}; subtract and ÷ 2: stream = ${F(s)}.`),
        trap: trapOf(q, en, [[askS ? d - u : d + u, `${askS ? `${d} − ${u}` : `${d} + ${u}`} नंतर ÷ 2 विसरले`, `the ÷ 2 after ${askS ? `${d} − ${u}` : `${d} + ${u}`} was forgotten`], [askS ? b : s, askS ? 'हा नावेचा वेग — प्रवाहाचा विचारला' : 'हा प्रवाहाचा वेग — नावेचा विचारला', askS ? 'this is the boat\'s speed — the stream\'s is asked' : 'this is the stream\'s speed — the boat\'s is asked']]),
      };
    }
    const [s, b, t] = n, D = (b - s) * t, t2 = D / (b + s);
    return {
      easy: tx(en, `वर: ${b} − ${s} = ${b - s} किमी/तास × ${t} = ${D} किमी. खाली: ${b} + ${s} = ${b + s} → ${D} ÷ ${b + s} = ${F(t2)} तास.`, `Up: ${b} − ${s} = ${b - s} km/h × ${t} = ${D} km. Down: ${b} + ${s} = ${b + s} → ${D} ÷ ${b + s} = ${F(t2)} hours.`),
      trap: trapOf(q, en, [[t, 'अंतर तेच म्हणून वेळही तीच मानली — पण आता वेग जास्त', 'same distance so the same time — but the speed is now higher'], [r2(D / b), 'प्रवाहाचा वेग विसरला — प्रवाहाच्या दिशेने वेग = नाव + प्रवाह', 'the stream was forgotten — with the stream, speed = boat + stream']]),
    };
  });

  def('m7timeAdd', {
    idea: ['वेळ 60 च्या गटांत चालते: 60 मिनिटे = 1 तास (जसे 100 पैसे = 1 रुपया, पण इथे 60). म्हणून 0.25 तास = 15 मिनिटे, ½ तास = 30 मिनिटे. दुपारी 12 नंतर p.m.: 3 p.m. = 15:00.', 'Time runs in 60s: 60 minutes = 1 hour (like 100 paise = 1 rupee, but 60 here). So 0.25 hour = 15 minutes, ½ hour = 30 minutes. After noon it is p.m.: 3 p.m. = 15:00.'],
    easy: ['तास व मिनिटे वेगळी मिळवा; मिनिटे 60 पेक्षा जास्त झाली की 1 तास पुढे न्या.', 'Add hours and minutes separately; if minutes pass 60, carry 1 hour.'],
    trap: ['तासाचा दशांश भाग मिनिटे म्हणून वाचणे (3.25 तास = 3 तास 25 मिनिटे नव्हे).', 'Reading the decimal part of an hour as minutes (3.25 hours is not 3 hr 25 min).'],
    tip: ['p.m. ची वेळ आधी 24 तासांत लिहा, मगच वजाबाकी.', 'Write p.m. times on the 24-hour clock first, then subtract.'],
  }, (q, en, Q) => {
    let m = Q.match(/(\d+)½ (?:तास|hours) \+ (\d+) (?:ता\.|hr) (\d+) (?:मि\.|min) \+ ([\d.]+) (?:तास|hours)/);
    if (m) {
      const a = +m[1], h2 = +m[2], m2 = +m[3], c = +m[4], ch = Math.floor(c), cm = Math.round((c - ch) * 60);
      const tot = (a + h2 + ch) * 60 + 30 + m2 + cm, H = Math.floor(tot / 60), M = tot % 60;
      const bad = tot - cm + Math.round((c - ch) * 100), bH = Math.floor(bad / 60), bM = bad % 60;
      return {
        easy: tx(en, `${a}½ = ${a} ता. 30 मि.; ${c} तास = ${ch} ता. ${cm} मि. तास: ${a} + ${h2} + ${ch} = ${a + h2 + ch}; मिनिटे: 30 + ${m2} + ${cm} = ${30 + m2 + cm} = ${Math.floor((30 + m2 + cm) / 60)} ता. ${(30 + m2 + cm) % 60} मि. → ${H} तास ${M} मि.`, `${a}½ = ${a} hr 30 min; ${c} hours = ${ch} hr ${cm} min. Hours: ${a} + ${h2} + ${ch} = ${a + h2 + ch}; minutes: 30 + ${m2} + ${cm} = ${30 + m2 + cm} = ${Math.floor((30 + m2 + cm) / 60)} hr ${(30 + m2 + cm) % 60} min → ${H} hr ${M} min.`),
        trap: trapOf(q, en, [[t => { const x = SN(t); return x[0] === bH && x[1] === bM; }, `${c} तास = ${ch} तास ${Math.round((c - ch) * 100)} मिनिटे असे वाचले — ${c - ch} तास = ${cm} मिनिटे`, `${c} hours was read as ${ch} hr ${Math.round((c - ch) * 100)} min — ${c - ch} hour = ${cm} minutes`]]),
      };
    }
    const tm = [...Q.matchAll(/(\d+):(\d+) ([ap])\.m\./g)].map(x => ((+x[1] % 12) + (x[3] === 'p' ? 12 : 0)) * 60 + +x[2]);
    if (tm.length >= 2) {
      const d = tm[1] - tm[0], H = Math.floor(d / 60), M = d % 60, h1 = Math.floor(tm[0] / 60), h2 = Math.floor(tm[1] / 60), H12 = ((h2 % 12) - (h1 % 12) + 12) % 12;
      const toFull = 60 - (tm[0] % 60);
      return {
        easy: tx(en, `24 तासांत: ${h1}:${String(tm[0] % 60).padStart(2, '0')} ते ${h2}:${String(tm[1] % 60).padStart(2, '0')}. ${tm[0] % 60 ? `पुढच्या पूर्ण तासापर्यंत ${toFull} मि., ` : ''}मग पूर्ण तास, शेवटी उरलेली मिनिटे → ${H} तास ${M} मिनिटे.`, `On the 24-hour clock: ${h1}:${String(tm[0] % 60).padStart(2, '0')} to ${h2}:${String(tm[1] % 60).padStart(2, '0')}. ${tm[0] % 60 ? `${toFull} min up to the next full hour, ` : ''}then full hours, then the minutes left → ${H} hr ${M} min.`),
        trap: trapOf(q, en, [[t => H12 !== H && SN(t)[0] === H12, 'p.m. ची वेळ 12 तासांच्या आकड्यांनीच वजा केली — आधी 24 तासांत लिहा', 'the p.m. time was subtracted as a 12-hour number — write it on the 24-hour clock first'], [t => SN(t)[0] === H + 1 && SN(t)[1] === M, 'एक तास जास्त मोजला', 'one hour too many'], [t => SN(t)[0] === H - 1 && SN(t)[1] === M, 'एक तास कमी मोजला', 'one hour too few']]),
      };
    }
    if (tm.length === 1) {
      const dh = g(Q, /(\d+) तास \d+ मिनिटांनी|takes (\d+) hr/), dm = g(Q, /तास (\d+) मिनिटांनी|hr (\d+) min to/), e = tm[0] + dh * 60 + dm, A = String(q.options[q.answer]).trim();
      const hm = v => `${(Math.floor(v / 60) % 12) || 12}:${String(v % 60).padStart(2, '0')} ${Math.floor(v / 60) < 12 ? 'a.m.' : 'p.m.'}`;
      return {
        easy: tx(en, `${hm(tm[0])} + ${dh} तास = ${hm(tm[0] + dh * 60)}; + ${dm} मि. = ${hm(e)}`, `${hm(tm[0])} + ${dh} hr = ${hm(tm[0] + dh * 60)}; + ${dm} min = ${hm(e)}`),
        trap: trapOf(q, en, [[t => t.replace(/[ap]\.m\./, '') === A.replace(/[ap]\.m\./, '') && t !== A, 'वेळ बरोबर, पण a.m./p.m. चुकले — दुपारी 12 ओलांडली की p.m.', 'the clock time is right but a.m./p.m. is wrong — after 12 noon it is p.m.'], [hm(e - 60), 'एक तास कमी मिळवला', 'one hour too few was added'], [hm(e + 60), 'एक तास जास्त मिळवला', 'one hour too many was added']]),
      };
    }
    return null;
  });

  def('m7unit', {
    idea: ['मेट्रिक मापे म्हणजे स्थानिक किंमतीसारखी: किमी → हेमी → डेकामी → मी → डेसिमी → सेमी → मिमी, प्रत्येक पायरी 10 पट. 1 किमी = 1000 मी, 1 मी = 10 डेसिमी.', 'Metric units work like place value: km → hm → dam → m → dm → cm → mm, each step ×10. 1 km = 1000 m, 1 m = 10 dm.'],
    easy: ['सगळे सर्वांत लहान एककात बदला, मग बेरीज/भागाकार, शेवटी हवे ते एकक.', 'Change everything into the smallest unit, then add or divide, and change back at the end.'],
    trap: ['चुकीच्या पटीने (10 ऐवजी 100 किंवा 1000) बदलणे.', 'Converting with the wrong factor (100 or 1000 instead of 10).'],
    tip: ['उत्तर कोणत्या एककात विचारले ते आधी अधोरेखित करा.', 'Underline the unit the answer must be in first.'],
  }, (q, en, Q) => {
    let m = Q.match(/(\d+) (\d+)\/(\d+) (?:किमी|km)/);
    if (m) {
      const [k, p, d] = m.slice(1).map(Number), M = k * 1000 + 1000 * p / d;
      return {
        easy: tx(en, `1/${d} किमी = 1000 ÷ ${d} = ${F(1000 / d)} मी${p > 1 ? ` → ${p}/${d} किमी = ${F(1000 * p / d)} मी` : ''}; ${k} किमी = ${k * 1000} मी → एकूण ${F(M)} मी.`, `1/${d} km = 1000 ÷ ${d} = ${F(1000 / d)} m${p > 1 ? ` → ${p}/${d} km = ${F(1000 * p / d)} m` : ''}; ${k} km = ${k * 1000} m → in all ${F(M)} m.`),
        trap: trapOf(q, en, [[k * 1000 + p * 100, `${p}/${d} ला 0.${p} समजले — ${p}/${d} किमी = ${F(1000 * p / d)} मी`, `${p}/${d} was read as 0.${p} — ${p}/${d} km = ${F(1000 * p / d)} m`], [k * 100 + 100 * p / d, '1 किमी = 100 मी असे घेतले — 1000 हवे', '1 km was taken as 100 m — it is 1000'], [M * 10, '10 ने जास्त गुणले', 'multiplied by 10 too many'], [M / 10, '10 ने कमी गुणले', 'one × 10 short']]),
      };
    }
    m = [...Q.matchAll(/(\d+) (?:डेकामी|dam) (\d+) (?:मी|m) (\d+) (?:डेसिमी|dm)/g)];
    if (m.length >= 2) {
      const t = m.map(x => x.slice(1).map(Number)), dm = t.reduce((s, x) => s + x[0] * 100 + x[1] * 10 + x[2], 0);
      return {
        easy: tx(en, `स्तंभाने मिळवा: डेकामी ${t.map(x => x[0]).join(' + ')} = ${t.reduce((s, x) => s + x[0], 0)}, मी ${t.map(x => x[1]).join(' + ')} = ${t.reduce((s, x) => s + x[1], 0)}, डेसिमी ${t.map(x => x[2]).join(' + ')} = ${t.reduce((s, x) => s + x[2], 0)} → सगळे डेसिमीटरमध्ये ${dm} = ${F(dm / 10)} मी.`, `Add by columns: dam ${t.map(x => x[0]).join(' + ')} = ${t.reduce((s, x) => s + x[0], 0)}, m ${t.map(x => x[1]).join(' + ')} = ${t.reduce((s, x) => s + x[1], 0)}, dm ${t.map(x => x[2]).join(' + ')} = ${t.reduce((s, x) => s + x[2], 0)} → all in dm ${dm} = ${F(dm / 10)} m.`),
        trap: trapOf(q, en, [[dm, `${dm} हे डेसिमीटर — मीटरसाठी ÷ 10`, `${dm} is in decimetres — ÷ 10 for metres`], [dm / 10000, 'किमीत बदलले — उत्तर मीटरमध्ये', 'changed into km — the answer is in metres']]),
      };
    }
    const [L, cuts] = SN(Q); if (!isFinite(cuts)) return null;
    const piece = L / (cuts + 1);
    return {
      easy: tx(en, `दोरीवर ${cuts} काप → ${cuts + 1} तुकडे (1 काप → 2 तुकडे हे आठवा). ${L} ÷ ${cuts + 1} = ${F(piece)} मी = ${F(piece * 10)} डेसिमी.`, `${cuts} cuts on a rope → ${cuts + 1} pieces (1 cut → 2 pieces). ${L} ÷ ${cuts + 1} = ${F(piece)} m = ${F(piece * 10)} dm.`),
      trap: trapOf(q, en, [[r2(L / cuts * 10), `${cuts} कापांचे ${cuts} तुकडे मानले — तुकडे ${cuts + 1}`, `${cuts} cuts were taken as ${cuts} pieces — there are ${cuts + 1}`], [piece, 'उत्तर मीटरमध्येच ठेवले — डेसिमीटरसाठी × 10', 'left in metres — × 10 for decimetres'], [piece * 100, '× 100 केले — 1 मी = 10 डेसिमी', '× 100 was used — 1 m = 10 dm']]),
    };
  });

  // ───────── भूमिती — कोन व रेषा ─────────
  def('m7angles', {
    idea: ['कोटिकोन म्हणजे मिळून काटकोन (90°) — गुण्याचा कोपरा; पूरककोन म्हणजे मिळून सरळ रेषा (180°). रेषेवरच्या एका बिंदूपाशी सगळे कोन मिळून 180°.', 'Complementary angles make a right angle together (90°) — a set-square corner; supplementary angles make a straight line (180°). All angles at a point on a line add up to 180°.'],
    easy: ['कोटिकोनाचा पूरककोन = 90 + मूळ कोन — एका पायरीत.', 'The supplement of the complement = 90 + the angle — in one step.'],
    trap: ['कोटि (90°) व पूरक (180°) यांत गोंधळ, किंवा x ची किंमत म्हणजे कोन समजणे.', 'Mixing up complementary (90°) and supplementary (180°), or taking the value of x as the angle.'],
    tip: ['उत्तर निवडल्यावर बेरीज 90 किंवा 180 येते का ते तपासा.', 'After choosing, check that the sum comes to 90 or 180.'],
  }, (q, en, Q) => {
    let p = g(Q, /m∠P = (\d+)°/);
    if (isFinite(p)) return {
      easy: tx(en, `कोटिकोन ${90 - p}°, त्याचा पूरककोन 180 − ${90 - p} = ${90 + p}° — थेट 90 + ${p} = ${90 + p}°.`, `Complement ${90 - p}°, its supplement 180 − ${90 - p} = ${90 + p}° — directly 90 + ${p} = ${90 + p}°.`),
      trap: trapOf(q, en, [[180 - p, `हा ∠P चाच पूरककोन — आधी कोटिकोन (${90 - p}°) काढायचा`, `this is the supplement of ∠P itself — first take the complement (${90 - p}°)`], [90 - p, `हा कोटिकोन — त्याचा पूरककोन अजून काढायचा`, `this is the complement — its supplement is still to come`]]),
    };
    const s = g(Q, /पूरककोन (\d+)° आहे|complementary angle of an angle is (\d+)°/);
    if (isFinite(s)) {
      p = s - 90;
      return {
        easy: tx(en, `पूरककोन ${s}° → कोटिकोन ${180 - s}° → कोन ${90 - (180 - s)}°; थेट ${s} − 90 = ${p}°.`, `Supplement ${s}° → complement ${180 - s}° → angle ${90 - (180 - s)}°; directly ${s} − 90 = ${p}°.`),
        trap: trapOf(q, en, [[180 - s, `हा कोटिकोन — त्या कोटिकोनाचा मूळ कोन विचारला (90 − ${180 - s})`, `this is the complement — the angle itself is asked (90 − ${180 - s})`], [180 - p, 'उलटी पायरी चुकली', 'a step went the wrong way']]),
      };
    }
    const st = genSteps(q).map(dg).join(' | ');
    if (/A-O-B|रेषा आहे/.test(Q)) {
      const x = g(st, /x = (\d+)/), sm = st.match(/(\d+)x ([+−]) (\d+) = 180 →/); if (!isFinite(x)) return null;
      const sum = sm ? +sm[1] : NaN;
      if (/x ची किंमत|value of x/.test(Q)) return {
        easy: tx(en, `तिन्ही राशी मिळून 180: ${sm ? `${sm[0]} ` : ''}x = ${x}. तपासा: तिन्ही कोन मिळवून 180° येतात का.`, `The three expressions add to 180: ${sm ? `${sm[0]} ` : ''}x = ${x}. Check: do the three angles add to 180°?`),
        trap: trapOf(q, en, [[r2(180 / sum), `स्थिर पदे (+/− आकडे) विसरून 180 ÷ ${sum} केले`, `the constant terms were dropped and 180 ÷ ${sum} was done`]]),
      };
      return {
        easy: tx(en, `आधी x = ${x}; मग विचारलेल्या कोनाच्या राशीत x ठेवा.`, `First x = ${x}; then put x into the asked angle's expression.`),
        trap: trapOf(q, en, [[x, `${x} ही x ची किंमत — कोन मिळवण्यासाठी ती राशीत ठेवायची`, `${x} is the value of x — put it into the expression to get the angle`], [180 - ansVal(q), 'हा उरलेल्या दोन कोनांचा मिळून कोन', 'this is the other two angles together']]),
      };
    }
    const tot = /पूरक कोनांच्या|supplementary/.test(Q) ? 180 : 90;
    return {
      easy: tx(en, `प्रत्येक कोनासाठी त्याचा जोडीदार (${tot} − कोन) आकृतीत आहे का पाहा; प्रत्येक जोडी एकदाच मोजा.`, `For each angle, look for its partner (${tot} − angle) in the figure; count each pair once.`),
      trap: tx(en, `${tot === 180 ? 'पूरक' : 'कोटि'}कोन म्हणजे बेरीज ${tot}°; ${tot === 180 ? 90 : 180}° च्या जोड्या मोजू नका, आणि ∠A–∠D व ∠D–∠A ही एकच जोडी.`, `${tot === 180 ? 'Supplementary' : 'Complementary'} means a sum of ${tot}°; do not count pairs making ${tot === 180 ? 90 : 180}°, and ∠A–∠D and ∠D–∠A are one pair.`),
    };
  });

  def('m7parallel', {
    idea: ['दोन समांतर रुळांना एक रस्ता (छेदिका) ओलांडतो तेव्हा दोन्ही छेदबिंदूंवर कोनांचा सारखाच नमुना तयार होतो: संगत कोन समान, व्युत्क्रम कोन समान, आणि छेदिकेच्या एकाच बाजूचे आंतरकोन मिळून 180°.', 'When a road (transversal) crosses two parallel rails, the same pattern of angles appears at both crossings: corresponding angles are equal, alternate angles are equal, and interior angles on the same side add up to 180°.'],
    easy: ['x काढल्यावर दोन्ही कोनांची किंमत काढून नियम (समान / बेरीज 180) तपासा.', 'After finding x, work out both angles and check the rule (equal / sum 180).'],
    trap: ['व्युत्क्रम/संगत (समान) आणि आंतरकोन (पूरक) यांत गोंधळ.', 'Mixing up alternate/corresponding (equal) with co-interior (supplementary).'],
    tip: ['आकृतीत Z आकार → व्युत्क्रम, F आकार → संगत, C/U आकार → आंतरकोन.', 'In the figure, a Z shape → alternate, an F shape → corresponding, a C/U shape → co-interior.'],
  }, (q, en, Q) => {
    const m = Q.match(/\((\d+)x \+ (\d+)\)° (?:व|and) \((\d+)x \+ (\d+)\)°/);
    if (m) {
      const [p, c1, qq, c2] = m.slice(1).map(Number), co = /आंतरकोन|interior/.test(Q), x = ansVal(q), A = p * x + c1, B = qq * x + c2;
      return {
        easy: tx(en, `x = ${x}: ${p}x + ${c1} = ${A}°, ${qq}x + ${c2} = ${B}° → ${co ? `${A} + ${B} = ${A + B}°` : `दोन्ही ${A}° — समान`} ✔.`, `x = ${x}: ${p}x + ${c1} = ${A}°, ${qq}x + ${c2} = ${B}° → ${co ? `${A} + ${B} = ${A + B}°` : `both ${A}° — equal`} ✔.`),
        trap: trapOf(q, en, [co ? [r2((c1 - c2) / (qq - p)), 'आंतरकोन समान मानले — ते पूरक (बेरीज 180°) असतात', 'the co-interior angles were taken as equal — they are supplementary (sum 180°)'] : [r2((180 - c1 - c2) / (p + qq)), 'हे कोन पूरक मानले — व्युत्क्रम/संगत कोन समान असतात', 'these angles were taken as supplementary — alternate/corresponding angles are equal']]),
      };
    }
    const st = genSteps(q).map(dg).join(' | '), am = st.match(/(\d+)° (?:व|and) (\d+)°/), x = g(st, /x = (\d+)/); if (!am) return null;
    const A1 = +am[1], A2 = +am[2], a = ansVal(q), other = a === A1 ? A2 : A1;
    return {
      easy: tx(en, `रेषीय जोडी → x = ${x}; कोन ${A1}° व ${A2}° (बेरीज 180° ✔). ∠a ज्या कोनाशी संगत / विरुद्ध आहे तो कोन = ${a}°.`, `Linear pair → x = ${x}; angles ${A1}° and ${A2}° (sum 180° ✔). ∠a equals the angle it is corresponding / vertically opposite to = ${a}°.`),
      trap: trapOf(q, en, [[x, `${x} ही x ची किंमत — कोन मिळवायला ती राशीत ठेवा`, `${x} is the value of x — put it into the expression to get the angle`], [other, `${other}° हा ∠a चा रेषीय जोडीतला शेजारी — ∠a त्याच्याशी समान नाही, पूरक आहे`, `${other}° is ∠a's linear-pair neighbour — ∠a is not equal to it but supplementary`]]),
    };
  });

  def('m7triAngle', {
    idea: ['त्रिकोणाचे तिन्ही कोपरे फाडून एका रेषेवर ठेवले की सरळ कोन होतो — बेरीज 180°. बाजू वाढवली की बाहेरचा कोन व आतला कोन मिळून 180° (रेषीय जोडी).', 'Tear off a triangle\'s three corners and lay them on a line — a straight angle, 180°. Extend a side and the outside angle plus the inside angle make 180° (linear pair).'],
    easy: ['उत्तर उलट तपासा: तिन्ही कोन मिळवून 180° येतात का.', 'Check backwards: do the three angles add to 180°?'],
    trap: ['बाहेरचा कोन आतला समजणे, किंवा दुभाजकात अर्धा/दुप्पट विसरणे.', 'Taking an outside angle as an inside one, or forgetting the half/double with bisectors.'],
    tip: ['कोनदुभाजक O मध्ये मिळाले तर ∠QOR = 90° + ∠P/2 — थेट.', 'If the bisectors meet at O, ∠QOR = 90° + ∠P/2 — directly.'],
  }, (q, en, Q) => {
    const O = g(Q, /m∠QOR = (\d+)°/);
    if (isFinite(O)) {
      const P = 2 * (O - 90);
      return {
        easy: tx(en, `∠QOR = 90 + ∠P/2 → ${O} − 90 = ${O - 90} = ∠P/2 → ∠P = ${P}°. तपासा: 90 + ${P}/2 = ${O} ✔.`, `∠QOR = 90 + ∠P/2 → ${O} − 90 = ${O - 90} = ∠P/2 → ∠P = ${P}°. Check: 90 + ${P}/2 = ${O} ✔.`),
        trap: trapOf(q, en, [[O - 90, `${O} − 90 = ${O - 90} हा ∠P चा अर्धा — × 2 विसरले`, `${O} − 90 = ${O - 90} is half of ∠P — the × 2 was forgotten`], [180 - O, `हे x + y (△QOR मधील दोन कोन) — ∠P नाही`, `this is x + y (the two angles in △QOR) — not ∠P`]]),
      };
    }
    const m = Q.match(/m∠AQP = (\d+)°.*m∠BRP = (\d+)°/); if (!m) return null;
    const a = +m[1], b = +m[2], P = a + b - 180;
    return {
      easy: tx(en, `आतले कोन: ∠Q = 180 − ${a} = ${180 - a}°, ∠R = 180 − ${b} = ${180 - b}° → ∠P = 180 − ${180 - a} − ${180 - b} = ${P}°. थेट: ${a} + ${b} − 180 = ${P}°.`, `Inside angles: ∠Q = 180 − ${a} = ${180 - a}°, ∠R = 180 − ${b} = ${180 - b}° → ∠P = 180 − ${180 - a} − ${180 - b} = ${P}°. Directly: ${a} + ${b} − 180 = ${P}°.`),
      trap: trapOf(q, en, [[360 - a - b, `हे ∠Q + ∠R (पायाचे दोन आतले कोन) — ∠P = 180 − त्यांची बेरीज`, `this is ∠Q + ∠R (the two base angles) — ∠P = 180 − their sum`], [180 - P, 'हा ∠P चा बाह्यकोन', 'this is the exterior angle at P'], [Math.abs(a - b), 'दोन बाह्यकोनांचा फरक — त्याला अर्थ नाही', 'the difference of the two outside angles — it means nothing here']]),
    };
  });

  const POLY = [['द्वादशकोन', 'dodecagon', 12], ['दशकोन', 'decagon', 10], ['नवकोन', 'nonagon', 9], ['अष्टकोन', 'octagon', 8], ['षट्कोन', 'hexagon', 6], ['पंचकोन', 'pentagon', 5]];
  def('m7polygon', {
    idea: ['बहुभुजाकृतीभोवती एक फेरी चालून आलात तर तुम्ही पूर्ण 360° वळता — म्हणून बाह्यकोनांची बेरीज नेहमी 360°. एका शिरोबिंदूपासून कर्ण काढले की n − 2 त्रिकोण होतात — आंतरकोनांची बेरीज (n − 2) × 180°.', 'Walk once round a polygon and you turn a full 360° — so the exterior angles always add up to 360°. Diagonals from one vertex make n − 2 triangles — interior angles add up to (n − 2) × 180°.'],
    easy: ['एक बाह्यकोन = 360 ÷ n; आंतरकोन = 180 − बाह्यकोन.', 'One exterior angle = 360 ÷ n; interior = 180 − exterior.'],
    trap: ['(n − 2) मधला − 2 विसरणे, किंवा आंतर व बाह्य कोनांत गोंधळ.', 'Forgetting the − 2 in (n − 2), or mixing interior and exterior angles.'],
    tip: ['नियमित बहुभुजात सर्व कोन समान — बेरीज ÷ n.', 'In a regular polygon all angles are equal — sum ÷ n.'],
  }, (q, en, Q) => {
    const e = g(Q, /प्रत्येक बाह्यकोन ([\d.]+)°|exterior angle of a regular polygon is ([\d.]+)°/);
    if (isFinite(e)) {
      const n = 360 / e;
      return {
        easy: tx(en, `बाह्यकोनांची बेरीज 360° → बाजू = 360 ÷ ${e} = ${F(n)}. तपासा: ${F(n)} × ${e} = 360 ✔.`, `Exterior angles add to 360° → sides = 360 ÷ ${e} = ${F(n)}. Check: ${F(n)} × ${e} = 360 ✔.`),
        trap: trapOf(q, en, [[Math.floor(e / 2), `${Math.floor(e / 2)} हा बाह्यकोनाचा अर्धा — बाजू = 360 ÷ बाह्यकोन`, `${Math.floor(e / 2)} is half the exterior angle — sides = 360 ÷ exterior angle`], [360 / (180 - e), `${e}° ला आंतरकोन मानले — इथे तो बाह्यकोन आहे`, `${e}° was taken as the interior angle — here it is the exterior angle`], [n + 2, '(n − 2) चे − 2 इथे लागू नाही — बाह्यकोनांची बेरीज फक्त 360°', 'the − 2 of (n − 2) does not belong here — exterior angles simply add to 360°']]),
      };
    }
    const pp = POLY.find(x => Q.includes(x[0]) || Q.includes(x[1])); if (!pp) return null;
    const n = pp[2], S = (n - 2) * 180;
    if (/प्रत्येक आंतरकोनाचे|each interior/.test(Q)) return {
      easy: tx(en, `बाह्यकोन = 360 ÷ ${n} = ${F(360 / n)}° → आंतरकोन = 180 − ${F(360 / n)} = ${F(180 - 360 / n)}°.`, `Exterior = 360 ÷ ${n} = ${F(360 / n)}° → interior = 180 − ${F(360 / n)} = ${F(180 - 360 / n)}°.`),
      trap: trapOf(q, en, [[r2(360 / n), 'हा बाह्यकोन — आतला कोन = 180 − बाह्यकोन', 'this is the exterior angle — interior = 180 − exterior']]),
    };
    return {
      easy: tx(en, `एका शिरोबिंदूपासून कर्ण काढा: ${n} − 2 = ${n - 2} त्रिकोण × 180° = ${S}°.`, `Draw diagonals from one vertex: ${n} − 2 = ${n - 2} triangles × 180° = ${S}°.`),
      trap: trapOf(q, en, [[n * 180, `${n} × 180 — (n − 2) मधला − 2 विसरला`, `${n} × 180 — the − 2 of (n − 2) was forgotten`], [360, '360° ही बाह्यकोनांची बेरीज — आंतरकोनांची नाही', '360° is the sum of the EXTERIOR angles'], [S - 180, 'एक त्रिकोण कमी मोजला (n − 3)', 'one triangle short (n − 3)']]),
    };
  });

  def('m7inscribed', {
    idea: ['वर्तुळावरच्या बिंदूपासून एकाच जीवेची (त्याच दोन टोकांची) टोके पाहिली तर कोन सारखाच — जसे स्टेडियमच्या कडेवरून गोलपोस्टचे दोन खांब पाहताना जागा बदलली तरी कोन तोच.', 'From any point on the circle, the angle looking at the same chord (the same two ends) is equal — like watching the same two goal posts from different seats on a round stand.'],
    easy: ['प्रत्येक कोनाच्या दोन्ही भुजा वर्तुळावर कोणत्या दोन बिंदूंवर टेकतात ते लिहा; ज्याचा एक बिंदू वेगळा तो कोन वेगळा.', 'For each angle, write the two points where its arms meet the circle; the one with a different point is the odd one.'],
    trap: ['आकृतीत कोन मोठा-लहान दिसतो म्हणून ठरवणे — आकृती मापात नसते.', 'Judging by how big an angle looks — the figure is not to scale.'],
    tip: ['एकाच कंसातील परिघी कोन समान — फक्त टोके पाहा.', 'Inscribed angles on the same arc are equal — just look at the end points.'],
  }, (q, en) => {
    const w = wr(q).map(k => String(q.options[k]).trim());
    return w.length ? { trap: tx(en, `${w.join(', ')} आकृतीत वेगवेगळ्या आकाराचे दिसू शकतात, पण ते एकाच जीवेच्या टोकांवर टेकतात — म्हणून समान; दिसण्यावरून वेगळा निवडू नका.`, `${w.join(', ')} may look different in size, but they all stand on the same chord — so they are equal; do not pick by looks.`) } : null;
  });

  // ───────── भूमिती — त्रिकोण, चौकोन व वर्तुळ ─────────
  const TRIP = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]];
  def('m7pyth', {
    idea: ['काटकोन त्रिकोणात दोन लहान बाजूंवरच्या चौरसांचे क्षेत्रफळ मिळून कर्णावरच्या चौरसाएवढे: 3² + 4² = 5². जुन्या काळी 3-4-5 गाठींच्या दोरीने काटकोन आखत.', 'In a right triangle the squares on the two short sides together equal the square on the hypotenuse: 3² + 4² = 5². Long ago builders used a 3-4-5 knotted rope to mark right angles.'],
    easy: ['ओळखीची त्रिकुटे पाठ ठेवा (3,4,5), (5,12,13), (8,15,17), (7,24,25) — आणि त्यांच्या पटी (6,8,10 = 2 × 3,4,5).', 'Know the triplets (3,4,5), (5,12,13), (8,15,17), (7,24,25) — and their multiples (6,8,10 = 2 × 3,4,5).'],
    trap: ['कर्ण कोणता ते न ओळखणे — कर्ण नेहमी काटकोनासमोरची, सर्वांत मोठी बाजू.', 'Not spotting the hypotenuse — it is always the longest side, opposite the right angle.'],
    tip: ['कर्ण विचारला → वर्ग मिळवा; दुसरी बाजू विचारली → वर्ग वजा करा.', 'Hypotenuse asked → add the squares; another side asked → subtract.'],
  }, (q, en, Q) => {
    const tripOf = (a, b) => { const gg = gcd(a, b), t = TRIP.find(x => x[0] === a / gg && x[1] === b / gg); return t ? [gg, t] : null; };
    if (/त्रिकूट नाही|not a Pythagorean triplet/.test(Q)) {
      const A = SN(OT(q, q.answer)); if (A.length < 3) return null;
      const mult = wr(q).map(k => [k, SN(OT(q, k))]).find(([, t]) => t.length >= 3 && gcd(gcd(t[0], t[1]), t[2]) > 1);
      return {
        easy: tx(en, `${OT(q, q.answer)}: ${A[0]}² + ${A[1]}² = ${A[0] ** 2} + ${A[1] ** 2} = ${A[0] ** 2 + A[1] ** 2}, पण ${A[2]}² = ${A[2] ** 2} — जुळत नाही.`, `${OT(q, q.answer)}: ${A[0]}² + ${A[1]}² = ${A[0] ** 2} + ${A[1] ** 2} = ${A[0] ** 2 + A[1] ** 2}, but ${A[2]}² = ${A[2] ** 2} — no match.`),
        trap: mult ? (() => { const t = mult[1], k = gcd(gcd(t[0], t[1]), t[2]); return tx(en, `पर्याय ${mult[0]} (${String(q.options[mult[0]]).trim()}) अनोळखी वाटतो, पण तो ${k} × (${t[0] / k}, ${t[1] / k}, ${t[2] / k}) — त्रिकुटाची पट हेही त्रिकूटच.`, `Option ${mult[0]} (${String(q.options[mult[0]]).trim()}) looks new, but it is ${k} × (${t[0] / k}, ${t[1] / k}, ${t[2] / k}) — a multiple of a triplet is a triplet too.`); })() : '',
      };
    }
    if (/शिडी|ladder/.test(Q)) {
      const [c, a] = SN(Q), b = Math.sqrt(c * c - a * a);
      return {
        easy: tx(en, `शिडी = कर्ण ${c}: उंची² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${F(b * b)} → उंची ${F(b)} मी.`, `Ladder = hypotenuse ${c}: height² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${F(b * b)} → height ${F(b)} m.`),
        trap: trapOf(q, en, [[r2(Math.sqrt(c * c + a * a)), 'वर्ग मिळवले — शिडी कर्ण आहे, म्हणून उंची काढताना वर्ग वजा करायचे', 'the squares were added — the ladder is the hypotenuse, so subtract the squares for the height'], [c - a, 'लांबी सरळ वजा केली — वर्गांची वजाबाकी करायची', 'the lengths were just subtracted — subtract the squares'], [c + a, 'लांबी मिळवल्या', 'the lengths were added']]),
      };
    }
    const m = Q.match(/PQ = (\d+) (?:सेमी|cm),? (?:व )?(?:and )?QR = (\d+)/); if (!m) return null;
    const A = +m[1], B = +m[2], C = Math.round(Math.sqrt(A * A + B * B)), tr = tripOf(A, B);
    const rec = tr ? tx(en, `${A}, ${B} = ${tr[0]} × (${tr[1][0]}, ${tr[1][1]}) → कर्ण ${tr[0]} × ${tr[1][2]} = ${C}.`, `${A}, ${B} = ${tr[0]} × (${tr[1][0]}, ${tr[1][1]}) → hypotenuse ${tr[0]} × ${tr[1][2]} = ${C}.`) : tx(en, `कर्ण = √(${A * A} + ${B * B}) = ${C}.`, `Hypotenuse = √(${A * A} + ${B * B}) = ${C}.`);
    if (/QM/.test(Q)) {
      const h = A * B / C;
      return {
        easy: tx(en, `${rec} क्षेत्रफळ दोन प्रकारे: ½ × ${A} × ${B} = ½ × ${C} × QM → QM = ${A * B} ÷ ${C} = ${F(h)}.`, `${rec} Area two ways: ½ × ${A} × ${B} = ½ × ${C} × QM → QM = ${A * B} ÷ ${C} = ${F(h)}.`),
        trap: trapOf(q, en, [[C, 'हा कर्ण PR — QM हा कर्णावरचा लंब', 'this is the hypotenuse PR — QM is the perpendicular onto it'], [r2(2 * h), '½ फक्त एका बाजूला घेतला', 'the ½ was used on one side only'], [r2(h / 2), '½ दोनदा घेतला', 'the ½ was used twice']]),
      };
    }
    return {
      easy: tx(en, `${rec} परिमिती = ${A} + ${B} + ${C} = ${A + B + C}.`, `${rec} Perimeter = ${A} + ${B} + ${C} = ${A + B + C}.`),
      trap: trapOf(q, en, [[C, `हा फक्त कर्ण — परिमिती = तिन्ही बाजू`, 'this is only the hypotenuse — perimeter = all three sides'], [A + B, 'कर्ण मिळवायचा राहिला', 'the hypotenuse was left out']]),
    };
  });

  // quadrilateral: [names मराठी | English, how to tell it from its closest relative]
  const QUAD = [
    [/^(पतंग|kite)$/i, 'पतंग: फक्त एक संमुख कोनांची जोडी एकरूप आणि कर्ण लंब, पण एकच कर्ण दुसऱ्याला दुभागतो.', 'Kite: only ONE pair of opposite angles congruent and the diagonals perpendicular, but only one diagonal bisects the other.', 'समभुज चौकोनात संमुख कोनांच्या दोन्ही जोड्या एकरूप असतात — इथे "एक जोडी" म्हटले आहे, म्हणून पतंग.', 'a rhombus has BOTH pairs of opposite angles congruent — here it says "one pair", so it is a kite.'],
    [/^(समभुज चौकोन|rhombus)$/i, 'समभुज चौकोन: कर्ण एकमेकांना काटकोनात दुभागतात (पण एकरूप नसतात).', 'Rhombus: the diagonals bisect each other at right angles (but are not equal).', 'पतंगाचे कर्ण लंब असतात, पण एकमेकांना दुभागत नाहीत; आयताचे दुभागतात पण लंब नसतात.', 'a kite\'s diagonals are perpendicular but do not bisect each other; a rectangle\'s bisect but are not perpendicular.'],
    [/^(आयत|rectangle)$/i, 'आयत: कर्ण एकरूप आणि एकमेकांना दुभागतात — लंबपणाचा उल्लेख नाही.', 'Rectangle: the diagonals are equal and bisect each other — nothing about being perpendicular.', 'चौरसातही कर्ण एकरूप व दुभागणारे, पण चौरसाचे कर्ण लंबही असतात; इथे फक्त एकरूप व दुभागणे सांगितले — म्हणून सर्वांत योग्य आयत.', 'a square\'s diagonals are also equal and bisecting, but they are perpendicular too; only "equal and bisecting" is given — so the best answer is the rectangle.'],
    [/^(समांतरभुज चौकोन|parallelogram)$/i, 'समांतरभुज चौकोन: संमुख बाजू समांतर व एकरूप — हे सगळ्या "समांतर" कुटुंबाचे मूळ लक्षण.', 'Parallelogram: opposite sides parallel and equal — the basic mark of the whole "parallel" family.', 'आयत, समभुज चौकोन, चौरस यांतही हे खरे, पण ते समांतरभुज चौकोनाचे खास प्रकार; फक्त हेच लक्षण दिले म्हणून मूळ कुटुंब — समांतरभुज चौकोन.', 'it is also true for rectangles, rhombuses and squares, but they are special parallelograms; with only this property, the answer is the family itself — the parallelogram.'],
    [/^(समलंब चौकोन|trapezium)$/i, 'समलंब चौकोन: संमुख बाजूंची फक्त एकच जोडी समांतर.', 'Trapezium: only ONE pair of opposite sides parallel.', 'समांतरभुज चौकोनात दोन्ही जोड्या समांतर — "एकच" हा शब्द पाहा.', 'a parallelogram has BOTH pairs parallel — watch the word "only one".'],
    [/^(चौरस|square)$/i, 'चौरस: कर्ण एकरूप, एकमेकांना दुभागतात आणि काटकोनात — तिन्ही गुण एकत्र.', 'Square: the diagonals are equal, bisect each other AND at right angles — all three together.', 'आयताचे कर्ण एकरूप व दुभागणारे, पण काटकोनात नाहीत; समभुज चौकोनाचे काटकोनात, पण एकरूप नाहीत.', 'a rectangle\'s diagonals are equal and bisecting but not at right angles; a rhombus\'s are at right angles but not equal.'],
  ];
  def('m7quad', {
    idea: ['चौकोनांचे कुटुंब: समांतरभुज चौकोन → (काटकोन) आयत, (सर्व बाजू समान) समभुज चौकोन → दोन्ही मिळून चौरस. कर्ण कसे वागतात यावरून कोण कोण ते ओळखता येते.', 'The quadrilateral family: parallelogram → (right angles) rectangle, (all sides equal) rhombus → both together: square. How the diagonals behave tells who is who.'],
    easy: ['गुणधर्मातील प्रत्येक शब्द (एकरूप, दुभागतात, काटकोनात, "एकच") स्वतंत्र तपासा आणि न बसणारे पर्याय बाद करा.', 'Test each word of the property (equal, bisect, at right angles, "only one") separately and strike out options that fail.'],
    trap: ['जास्त खास चौकोन (उदा. चौरस) निवडणे, जेव्हा दिलेला गुणधर्म त्याच्या मोठ्या कुटुंबाचा आहे.', 'Choosing a more special shape (e.g. square) when the given property belongs to its bigger family.'],
    tip: ['"सर्वांत योग्य" म्हणजे दिलेले सर्व गुण असलेला, आणि त्यापेक्षा जास्त गुण न सांगणारा.', '"Most correct" means it has all the given properties, and the property says nothing more.'],
  }, (q, en) => {
    const a = OT(q, q.answer), r = QUAD.find(x => x[0].test(a)); if (!r) return null;
    return { steps: [tx(en, r[1], r[2])], trap: tx(en, `जवळचा पर्याय फसवतो: ${r[3]}`, `The close option is the trap: ${r[4]}`) };
  });

  def('m7cyclic', {
    idea: ['चक्रीय चौकोनाचे चारही कोपरे वर्तुळावर असतात. संमुख कोन मिळून संपूर्ण वर्तुळाचा "अर्धा" पाहतात — म्हणून त्यांची बेरीज 180°. आणि बाहेरचा कोन संमुख आतल्या कोनाएवढा.', 'A cyclic quadrilateral has all four corners on a circle. Opposite angles together look at the whole circle — so they add up to 180°. And an exterior angle equals the opposite interior angle.'],
    easy: ['उत्तर तपासा: संमुख कोनांची बेरीज 180°, लघुकंस + विशाल कंस = 360°.', 'Check: opposite angles add to 180°, minor arc + major arc = 360°.'],
    trap: ['शेजारचे कोन पूरक समजणे किंवा "अनुक्रमे" म्हणजे दिलेला क्रम हे विसरणे.', 'Treating neighbouring angles as supplementary, or forgetting that "respectively" means the given order.'],
    tip: ['x ची किंमत काढल्यावर राशीत ठेवा — x म्हणजे कोन नाही.', 'After finding x, put it in the expression — x is not the angle.'],
  }, (q, en, Q) => {
    const m = Q.match(/\((\d+)x \+ (\d+)\)° (?:व|and) \((\d+)x \+ (\d+)\)°/);
    if (m) {
      const [a, b, c, d] = m.slice(1).map(Number), x = (180 - b - d) / (a + c), A1 = a * x + b, A2 = c * x + d;
      return {
        easy: tx(en, `${a + c}x + ${b + d} = 180 → x = ${F(x)}; ${a}x + ${b} = ${F(A1)}°, ${c}x + ${d} = ${F(A2)}°; ${F(A1)} + ${F(A2)} = 180 ✔.`, `${a + c}x + ${b + d} = 180 → x = ${F(x)}; ${a}x + ${b} = ${F(A1)}°, ${c}x + ${d} = ${F(A2)}°; ${F(A1)} + ${F(A2)} = 180 ✔.`),
        trap: trapOf(q, en, [[`${A2}°, ${A1}°`, `क्रम उलटा — "अनुक्रमे" म्हणजे आधी (${a}x + ${b}), मग (${c}x + ${d})`, `the order is reversed — "respectively" means (${a}x + ${b}) first, then (${c}x + ${d})`], [`${x}°, ${180 - x}°`, `${x} ही x ची किंमत — ती राशीत ठेवायची`, `${x} is the value of x — put it into the expressions`]]),
      };
    }
    const e = g(Q, /m∠DCE = (\d+)°/);
    if (isFinite(e)) return {
      easy: tx(en, `∠DCB = 180 − ${e} = ${180 - e}° (रेषीय जोडी); ∠DAB = 180 − ${180 - e} = ${e}° (संमुख कोन पूरक) — म्हणजे बाह्यकोनाएवढा.`, `∠DCB = 180 − ${e} = ${180 - e}° (linear pair); ∠DAB = 180 − ${180 - e} = ${e}° (opposite angles supplementary) — equal to the exterior angle.`),
      trap: trapOf(q, en, [[180 - e, `${180 - e}° हा ∠DCB (C जवळचा आतला कोन) — ∠DAB त्याच्या संमुख, म्हणून 180 − ${180 - e}`, `${180 - e}° is ∠DCB (the inside angle at C) — ∠DAB is opposite to it, so 180 − ${180 - e}`]]),
    };
    const k = g(Q, /(\d+)° ने जास्त|(\d+)° more than/); if (!isFinite(k)) return null;
    const mi = (360 - k) / 3, ma = 2 * mi + k;
    return {
      easy: tx(en, `लघुकंस x, विशाल 2x + ${k}: 3x + ${k} = 360 → x = ${F(mi)} → विशाल = ${F(ma)}°. तपासा: ${F(mi)} + ${F(ma)} = 360 ✔.`, `Minor arc x, major 2x + ${k}: 3x + ${k} = 360 → x = ${F(mi)} → major = ${F(ma)}°. Check: ${F(mi)} + ${F(ma)} = 360 ✔.`),
      trap: trapOf(q, en, [[mi, 'हा लघुकंस — विशाल कंस विचारला', 'this is the minor arc — the major arc is asked'], [ma - k, `+ ${k} मिळवायचे राहिले`, `the + ${k} was left out`]]),
    };
  });

  // ───────── क्षेत्रफळ व परिमिती ─────────
  def('m7sqArea', {
    idea: ['परिमिती म्हणजे कडेने कुंपण (लांबी), क्षेत्रफळ म्हणजे आतली जमीन (चौरस एकक). चौरसाची बाजू = √क्षेत्रफळ, कर्ण = बाजू × √2.', 'Perimeter is the fence round the edge (a length), area is the land inside (square units). Side of a square = √area, diagonal = side × √2.'],
    easy: ['आधी बाजू काढा — मग परिमिती 4 × बाजू, क्षेत्रफळ बाजू².', 'Find the side first — then perimeter = 4 × side, area = side².'],
    trap: ['परिमिती व क्षेत्रफळ यांत गोंधळ, किंवा बाजू काढून थांबणे.', 'Mixing perimeter and area, or stopping at the side.'],
    tip: ['उत्तराचे एकक पाहा: सेमी (परिमिती) की चौसेमी (क्षेत्रफळ).', 'Look at the unit: cm (perimeter) or sq.cm (area).'],
  }, (q, en, Q) => {
    let v = g(Q, /क्षेत्रफळ (\d+) चौसेमी आहे\. तर त्याची परिमिती|area of a square is (\d+)/);
    if (isFinite(v)) { const s = Math.sqrt(v); return {
      easy: tx(en, `बाजू = √${v} = ${F(s)} (${F(s)} × ${F(s)} = ${v}); परिमिती = 4 × ${F(s)} = ${F(4 * s)} सेमी.`, `Side = √${v} = ${F(s)} (${F(s)} × ${F(s)} = ${v}); perimeter = 4 × ${F(s)} = ${F(4 * s)} cm.`),
      trap: trapOf(q, en, [[s, 'बाजू काढून थांबले — परिमिती = 4 × बाजू', 'stopped at the side — perimeter = 4 × side'], [2 * s, '2 × बाजू घेतली — चौरसाला 4 बाजू', '2 × side was used — a square has 4 sides']]) }; }
    const lb = Q.match(/लांबी (\d+) सेमी व रुंदी (\d+)|length of a rectangle is (\d+) cm and its breadth is (\d+)/);
    if (lb) { const l = +(lb[1] || lb[3]), b = +(lb[2] || lb[4]), s = (l + b) / 2; return {
      easy: tx(en, `आयताची परिमिती 2(${l} + ${b}) = ${2 * (l + b)} → चौरसाची बाजू ${2 * (l + b)} ÷ 4 = ${F(s)} → क्षेत्रफळ ${F(s)}² = ${F(s * s)}.`, `Rectangle perimeter 2(${l} + ${b}) = ${2 * (l + b)} → square side ${2 * (l + b)} ÷ 4 = ${F(s)} → area ${F(s)}² = ${F(s * s)}.`),
      trap: trapOf(q, en, [[l * b, `हे आयताचे क्षेत्रफळ — समान परिमिती असली तरी चौरसाचे क्षेत्रफळ वेगळे (जास्त)`, `this is the rectangle's area — with the same perimeter the square's area is different (bigger)`], [4 * s, 'ही चौरसाची परिमिती — क्षेत्रफळ विचारले', 'this is the square\'s perimeter — the area is asked']]) }; }
    const d = g(Q, /कर्ण (\d+) सेमी|diagonal of the square in the figure is (\d+)/);
    if (isFinite(d)) return {
      easy: tx(en, `कर्ण = बाजू × √2 → बाजू = ${d} ÷ √2 = ${d}√2 ÷ 2 = ${d / 2}√2 सेमी.`, `Diagonal = side × √2 → side = ${d} ÷ √2 = ${d}√2 ÷ 2 = ${d / 2}√2 cm.`),
      trap: trapOf(q, en, [[t => /^[\d.]+√2\s/.test(t) && SN(t)[0] === d, '√2 ने गुणले — बाजू काढताना √2 ने भागायचे', 'multiplied by √2 — to get the side, divide by √2'], [t => !/√2/.test(t) && SN(t)[0] === d / 2, '√2 विसरले — बाजू = कर्ण ÷ √2, कर्ण ÷ 2 नाही', 'the √2 was forgotten — side = diagonal ÷ √2, not ÷ 2']]),
    };
    const A = g(Q, /PQRS चे क्षेत्रफळ (\d+)|area of square PQRS is (\d+)/); if (!isFinite(A)) return null;
    return midSq(q, en, A, 'inner');
  });
  // the square formed by joining the midpoints: half the area
  const midSq = (q, en, A, ask) => ({
    idea: tx(en, 'मोठ्या चौरसाचे चारही कोपरे (त्रिकोण) आत दुमडले तर ते आतला मध्यबिंदू-चौरस बरोबर झाकतात — म्हणून आतला चौरस = मोठ्याचा अर्धा.', 'Fold the four corner triangles of the big square inwards and they exactly cover the midpoint square — so the inner square is half the big one.'),
    easy: ask === 'outer' ? tx(en, `आतला = अर्धा → मोठा = ${F(A / 2)} × 2 = ${F(A)}.`, `Inner = half → big = ${F(A / 2)} × 2 = ${F(A)}.`) : tx(en, `मोठा ${F(A)} → आतला = ${F(A)} ÷ 2 = ${F(A / 2)}. (कर्ण काढले की 8 एकरूप त्रिकोण, आतल्यात 4.)`, `Big ${F(A)} → inner = ${F(A)} ÷ 2 = ${F(A / 2)}. (With the diagonals: 8 equal triangles, 4 inside.)`),
    trap: ask === 'outer' ? trapOf(q, en, [[A / 4, 'उलटे — मोठा चौरस आतल्याच्या दुप्पट, अर्धा नाही', 'the wrong way — the big square is twice the inner one, not half'], [2 * A, 'दोनदा दुप्पट केले', 'doubled twice']])
      : trapOf(q, en, [[A / 4, 'चौथा भाग घेतला — आतला चौरस 4 कोपरे वगळून उरलेला, म्हणजे अर्धा', 'a quarter was taken — the inner square is what is left after the 4 corners, i.e. half'], [A, 'मोठ्या चौरसाचेच क्षेत्रफळ', 'the big square\'s own area']]),
  });
  def('m7midSquare', {
    idea: ['मोठ्या चौरसाचे चारही कोपरे (त्रिकोण) आत दुमडले तर ते आतला मध्यबिंदू-चौरस बरोबर झाकतात — म्हणून आतला चौरस = मोठ्याचा अर्धा.', 'Fold the four corner triangles of the big square inwards and they exactly cover the midpoint square — so the inner square is half the big one.'],
    easy: ['आतला = मोठा ÷ 2; मोठा = आतला × 2.', 'Inner = big ÷ 2; big = inner × 2.'],
    trap: ['आतला चौरस चौथा भाग समजणे.', 'Taking the inner square as a quarter.'],
    tip: ['बाजू दिली तर आधी मोठ्याचे क्षेत्रफळ (बाजू²), मग ÷ 2.', 'If a side is given, first the big area (side²), then ÷ 2.'],
  }, (q, en, Q) => {
    const s = g(Q, /PQRS ची बाजू (\d+)|side of square PQRS is (\d+)/);
    if (isFinite(s)) return midSq(q, en, s * s, 'inner');
    if (/तर चौरस PQRS चे क्षेत्रफळ|area of square PQRS\?/.test(Q)) { const G = g(Q, /ABCD चे क्षेत्रफळ (\d+)|midpoints is (\d+)/); return isFinite(G) ? midSq(q, en, 2 * G, 'outer') : null; }
    const A = g(Q, /PQRS चे क्षेत्रफळ (\d+)|area of square PQRS is (\d+)/); return isFinite(A) ? midSq(q, en, A, 'inner') : null;
  });

  def('m7road', {
    idea: ['बागेभोवतीचा रस्ता म्हणजे फोटोभोवतीची फ्रेम: (बाहेरचा आयत) − (आतला आयत). फ्रेमच्या चार कोपऱ्यांत w × w चे चार छोटे चौरस असतात — ते विसरू नका.', 'A road round a garden is like a photo frame: (outer rectangle) − (inner rectangle). The frame has four small w × w squares at the corners — do not forget them.'],
    easy: ['रस्ता = दोन लांब पट्टे + दोन आखूड पट्टे (+ बाहेरच्या रस्त्यात चार कोपरे).', 'Road = two long strips + two short strips (+ four corners for an outside road).'],
    trap: ['कोपऱ्यांचे चौरस विसरणे किंवा दोनदा मोजणे.', 'Forgetting the corner squares or counting them twice.'],
    tip: ['बाहेरचा रस्ता: लांबी-रुंदीत 2w मिळवा; आतला: 2w वजा करा.', 'Outside road: add 2w to length and breadth; inside road: subtract 2w.'],
  }, (q, en, Q) => {
    const l = g(Q, /(\d+) मी लांब|plot (\d+) m long|garden (\d+) m long/), b = g(Q, /(\d+) मी रुंद आयताकृती|m long and (\d+) m wide/), w = g(Q, /([\d.]+) मी रुंदीचा|road ([\d.]+) m wide/);
    if (![l, b, w].every(isFinite)) return null;
    const out = /बाहेरील|outer side/.test(Q), A = out ? (l + 2 * w) * (b + 2 * w) - l * b : l * b - (l - 2 * w) * (b - 2 * w), other = out ? l * b - (l - 2 * w) * (b - 2 * w) : (l + 2 * w) * (b + 2 * w) - l * b;
    return {
      easy: out ? tx(en, `पट्टे: 2 × ${l} × ${w} = ${F(2 * l * w)}, 2 × ${b} × ${w} = ${F(2 * b * w)}, कोपरे 4 × ${w}² = ${F(4 * w * w)} → ${F(A)} चौ.मी.`, `Strips: 2 × ${l} × ${w} = ${F(2 * l * w)}, 2 × ${b} × ${w} = ${F(2 * b * w)}, corners 4 × ${w}² = ${F(4 * w * w)} → ${F(A)} sq.m.`)
        : tx(en, `पट्टे: 2 × ${l} × ${w} = ${F(2 * l * w)}, आणि आखूड बाजूंचे 2 × ${F(b - 2 * w)} × ${w} = ${F(2 * (b - 2 * w) * w)} → ${F(A)} चौ.मी.`, `Strips: 2 × ${l} × ${w} = ${F(2 * l * w)}, and the short sides 2 × ${F(b - 2 * w)} × ${w} = ${F(2 * (b - 2 * w) * w)} → ${F(A)} sq.m.`),
      trap: trapOf(q, en, [[r2(2 * w * (l + b)), out ? `2w(l + b) — कोपऱ्यातले 4 चौरस (${w} × ${w}) राहिले` : `2w(l + b) — आतल्या रस्त्यात कोपरे दोनदा मोजले गेले; 4 × ${w}² वजा करायचे`, out ? `2w(l + b) — the 4 corner squares (${w} × ${w}) are missing` : `2w(l + b) — for an inside road the corners get counted twice; take off 4 × ${w}²`], [r2(other), out ? 'हा आतल्या बाजूच्या रस्त्याचा हिशोब — इथे रस्ता बाहेर आहे' : 'हा बाहेरच्या रस्त्याचा हिशोब — इथे रस्ता आत आहे', out ? 'this is the sum for a road on the inside — here it runs outside' : 'this is the sum for an outside road — here it runs inside'], [r2(w * (l + b)), 'प्रत्येक बाजूचा पट्टा एकदाच घेतला — रस्ता चारही बाजूंनी', 'each strip was taken once — the road runs on all four sides']]),
    };
  });

  def('m7perimCut', {
    idea: ['परिमिती म्हणजे कडेने चालण्याचे अंतर. कोपऱ्यातून तुकडा कापला तर कडा आत वळते, पण आत वळलेल्या कडा कापून गेलेल्या कडांएवढ्याच — अंतर तेच. मधून कापले तर आत जाऊन परत यावे लागते — अंतर वाढते.', 'Perimeter is the distance walking round the edge. Cutting a corner bends the edge inwards, but the new inner edges equal the edges cut away — same distance. Cutting from the middle makes you walk in and back out — the distance grows.'],
    easy: ['कापण्याआधी व नंतरच्या कडा एका ओळीत लिहून मिळवा.', 'Write the edges before and after the cut in one line and add.'],
    trap: ['क्षेत्रफळ कमी झाले म्हणून परिमितीही कमी झाली असे समजणे.', 'Thinking the perimeter drops because the area drops.'],
    tip: ['कोपरा → परिमिती तेवढीच; मधून → 2 × खोली ने वाढते.', 'Corner → same perimeter; middle → grows by 2 × depth.'],
  }, (q, en, Q) => {
    const d = [...Q.matchAll(/(\d+) (?:सेमी|cm) × (\d+) (?:सेमी|cm)/g)].map(m => [+m[1], +m[2]]); if (d.length < 2) return null;
    const [[l, b], [x, y]] = d, P = 2 * (l + b), corner = /कोपऱ्यातून|from a corner/.test(Q), A = OT(q, q.answer);
    if (corner ? !/तेवढीच|same/.test(A) : !SN(A).includes(2 * y)) return null;
    const steps = corner ? [tx(en, `आधीची परिमिती = 2(${l} + ${b}) = ${P} सेमी.`, `Perimeter before = 2(${l} + ${b}) = ${P} cm.`), tx(en, `कोपरा कापल्यावर: वरची कड ${l} − ${x}, उजवी कड ${b} − ${y}, पण आत दोन नव्या कडा ${x} व ${y}.`, `After cutting the corner: top edge ${l} − ${x}, right edge ${b} − ${y}, but two new inner edges ${x} and ${y}.`), tx(en, `नवी = ${P} − ${x} − ${y} + ${x} + ${y} = ${P} — तेवढीच.`, `New = ${P} − ${x} − ${y} + ${x} + ${y} = ${P} — the same.`)]
      : [tx(en, `आधीची परिमिती = 2(${l} + ${b}) = ${P} सेमी.`, `Perimeter before = 2(${l} + ${b}) = ${P} cm.`), tx(en, `वरची कड: ${l} − ${x} उरते, पण खाचेचा तळ ${x} — मिळून ${l}, तेवढीच.`, `Top edge: ${l} − ${x} is left, but the notch floor adds ${x} — together ${l}, unchanged.`), tx(en, `खाचेच्या दोन उभ्या कडा ${y} + ${y} = ${2 * y} नव्या → नवी परिमिती ${P} + ${2 * y} = ${P + 2 * y}.`, `The notch's two side edges ${y} + ${y} = ${2 * y} are new → new perimeter ${P} + ${2 * y} = ${P + 2 * y}.`)];
    return {
      steps,
      trap: trapOf(q, en, [[t => /कमी होईल|decrease/.test(t), 'क्षेत्रफळ कमी झाले, पण परिमिती म्हणजे कडेची लांबी — ती कमी होत नाही', 'the area went down, but the perimeter is the length of the edge — it does not go down'], [t => /तेवढीच|same/.test(t), `मधून कापले की ${y} सेमीच्या दोन नव्या कडा येतात`, `cutting from the middle adds two new ${y} cm edges`]]),
    };
  });

  def('m7eqTri', {
    idea: ['समभुज त्रिकोणाच्या तिन्ही बाजू समान; क्षेत्रफळ = (√3/4) × बाजू². समभुज चौकोनाचे कर्ण एकमेकांना काटकोनात दुभागतात — अर्धे कर्ण आणि एक बाजू मिळून काटकोन त्रिकोण.', 'An equilateral triangle has three equal sides; area = (√3/4) × side². A rhombus\'s diagonals bisect each other at right angles — two half-diagonals and a side make a right triangle.'],
    easy: ['समभुज चौकोनात अर्धे कर्ण ओळखीचे त्रिकूट बनवतात का ते पाहा (6, 8 → 10).', 'In a rhombus see whether the half-diagonals form a known triplet (6, 8 → 10).'],
    trap: ['√3/4 विसरणे, किंवा कर्णांची बेरीज/गुणाकार परिमिती समजणे.', 'Forgetting √3/4, or taking the sum/product of the diagonals as the perimeter.'],
    tip: ['परिमिती: त्रिकोण 3a, चौकोन 4a.', 'Perimeter: triangle 3a, rhombus 4a.'],
  }, (q, en, Q) => {
    const rh = Q.match(/PR = (\d+) (?:सेमी|cm),? (?:व|and) QS = (\d+)/);
    if (rh) {
      const d2 = +rh[1], d1 = +rh[2], h2 = d2 / 2, h1 = d1 / 2, s = Math.sqrt(h1 * h1 + h2 * h2);
      return {
        easy: tx(en, `अर्धे कर्ण ${h2} व ${h1} → बाजू = √(${h2 * h2} + ${h1 * h1}) = ${F(s)} → परिमिती 4 × ${F(s)} = ${F(4 * s)} सेमी.`, `Half-diagonals ${h2} and ${h1} → side = √(${h2 * h2} + ${h1 * h1}) = ${F(s)} → perimeter 4 × ${F(s)} = ${F(4 * s)} cm.`),
        trap: trapOf(q, en, [[d1 + d2, 'कर्णांची बेरीज — कर्ण परिमितीचा भाग नाहीत', 'the sum of the diagonals — diagonals are not part of the perimeter'], [d1 * d2 / 2, 'हे क्षेत्रफळ (d₁ × d₂ ÷ 2), परिमिती नाही', 'this is the area (d₁ × d₂ ÷ 2), not the perimeter'], [2 * s, 'फक्त 2 बाजू घेतल्या', 'only 2 sides were taken']]),
      };
    }
    const Ar = g(Q, /क्षेत्रफळ (\d+)√3|area of an equilateral triangle is (\d+)√3/);
    if (isFinite(Ar)) { const a = Math.sqrt(4 * Ar); return {
      easy: tx(en, `(√3/4)a² = ${Ar}√3 → a² = 4 × ${Ar} = ${4 * Ar} → a = ${F(a)} → परिमिती 3 × ${F(a)} = ${F(3 * a)}.`, `(√3/4)a² = ${Ar}√3 → a² = 4 × ${Ar} = ${4 * Ar} → a = ${F(a)} → perimeter 3 × ${F(a)} = ${F(3 * a)}.`),
      trap: trapOf(q, en, [[a, 'ही एक बाजू — परिमिती = 3 बाजू', 'this is one side — perimeter = 3 sides'], [4 * a, 'चौरसासारख्या 4 बाजू घेतल्या — त्रिकोणाला 3', '4 sides like a square — a triangle has 3']]) }; }
    const a = g(Q, /बाजू (\d+) सेमी|side of an equilateral triangle is (\d+)/); if (!isFinite(a)) return null;
    return {
      easy: tx(en, `(√3/4) × ${a}² = ${a * a}/4 × √3 = ${F(a * a / 4)}√3.`, `(√3/4) × ${a}² = ${a * a}/4 × √3 = ${F(a * a / 4)}√3.`),
      trap: trapOf(q, en, [[a * a, `${a}² — √3/4 ने गुणायचे राहिले`, `${a}² — the × √3/4 is missing`], [t => SN(t)[0] === a && /√3/.test(t), '√3 × बाजू घेतली — बाजूचा वर्ग हवा', '√3 × side was used — the side must be squared'], [t => near(SN(t)[0], a * a / 2) && /√3/.test(t), '4 ऐवजी 2 ने भागले', 'divided by 2 instead of 4']]),
    };
  });

  // ───────── वर्तुळ ─────────
  def('m7circle', {
    idea: ['परिघ = 22/7 × व्यास — चाक एकदा फिरले की व्यासाच्या जवळजवळ 3 पट अंतर जाते. क्षेत्रफळ = 22/7 × त्रिज्या² (त्रिज्या, व्यास नव्हे).', 'Circumference = 22/7 × diameter — a wheel turning once goes a bit over 3 diameters. Area = 22/7 × radius² (radius, not diameter).'],
    easy: ['व्यास/त्रिज्या 7 च्या पटीत असते — आधी 7 ने भागा, मग 22 ने गुणा.', 'The diameter/radius is a multiple of 7 — divide by 7 first, then multiply by 22.'],
    trap: ['व्यास व त्रिज्या यांत गोंधळ.', 'Mixing up diameter and radius.'],
    tip: ['प्रश्नात "व्यास" की "त्रिज्या" ते आधी गोल करा.', 'Circle the word "diameter" or "radius" in the question first.'],
  }, (q, en, Q) => {
    if (/कुंपण|fenced/.test(Q)) {
      const [d, k, rate] = SN(Q), P = 22 / 7 * d;
      return {
        easy: tx(en, `${d} ÷ 7 = ${d / 7}; × 22 = ${F(P)} मी (एक फेरी). ${k} फेऱ्या → ${F(P * k)} मी × ${rate} = ${F(P * k * rate)} रुपये.`, `${d} ÷ 7 = ${d / 7}; × 22 = ${F(P)} m (one round). ${k} rounds → ${F(P * k)} m × ${rate} = Rs. ${F(P * k * rate)}.`),
        trap: trapOf(q, en, [[P * rate, `एकाच फेरीचा खर्च — ${k} फेऱ्या आहेत`, `the cost of one round — there are ${k} rounds`], [P * k * rate / 2, 'व्यासाऐवजी त्रिज्या वापरल्यासारखे अर्धे', 'half — as if the radius was used in place of the diameter'], [P * k * rate * 2, 'दुप्पट — त्रिज्येऐवजी व्यास दोनदा', 'double — the diameter was doubled']]),
      };
    }
    const P = g(Q, /(\d+) सेमी लांबीच्या तारेपासून|from a wire (\d+) cm/);
    if (isFinite(P)) {
      const s = P / 4, r = P * 7 / 44, Ac = 22 / 7 * r * r;
      return {
        easy: tx(en, `चौरस: बाजू ${P} ÷ 4 = ${F(s)}, क्षेत्रफळ ${F(s * s)}. वर्तुळ: 2 × 22/7 × r = ${P} → r = ${F(r)}, क्षेत्रफळ ${F(Ac)}. फरक ${F(Ac - s * s)}. (समान तारेत वर्तुळ नेहमी जास्त जागा घेरते.)`, `Square: side ${P} ÷ 4 = ${F(s)}, area ${F(s * s)}. Circle: 2 × 22/7 × r = ${P} → r = ${F(r)}, area ${F(Ac)}. Difference ${F(Ac - s * s)}. (With the same wire a circle always encloses more.)`),
        trap: trapOf(q, en, [[r2(Ac), 'हे फक्त वर्तुळाचे क्षेत्रफळ — फरक विचारला', 'this is only the circle\'s area — the difference is asked'], [s * s, 'हे फक्त चौरसाचे क्षेत्रफळ — फरक विचारला', 'this is only the square\'s area — the difference is asked']]),
      };
    }
    const dd = g(Q, /फरक ([\d.]+) सेमी|diameter of a circle is ([\d.]+) cm/); if (!isFinite(dd)) return null;
    const r = Math.round(dd * 7 / 8), A = 22 / 7 * r * r;
    return {
      easy: tx(en, `अर्धपरिघ − व्यास = 22/7 r − 2r = 8r/7 = ${dd} → r = ${dd} × 7/8 = ${r}; क्षेत्रफळ = 22/7 × ${r}² = ${F(A)}.`, `Semicircumference − diameter = 22/7 r − 2r = 8r/7 = ${dd} → r = ${dd} × 7/8 = ${r}; area = 22/7 × ${r}² = ${F(A)}.`),
      trap: trapOf(q, en, [[r2(22 / 7 * (2 * r) ** 2), `व्यास (${2 * r}) त्रिज्या म्हणून वापरला — 4 पट क्षेत्रफळ`, `the diameter (${2 * r}) was used as the radius — 4 times the area`], [r2(A / 2), 'अर्धवर्तुळाचे क्षेत्रफळ — पूर्ण वर्तुळ विचारले', 'the area of a semicircle — the full circle is asked']]),
    };
  });

  def('m7squareCircle', {
    idea: ['रेखांकित भाग = मोठा आकार − लहान आकार. वर्तुळात बसलेल्या चौरसाचा कर्ण = व्यास; चौरसात बसलेल्या वर्तुळांचे चार पाव भाग मिळून एक पूर्ण वर्तुळ.', 'Shaded part = big shape − small shape. A square inside a circle has its diagonal = the diameter; four quarter circles inside a square make one whole circle.'],
    easy: ['आधी दोन्ही आकारांची क्षेत्रफळे वेगळी काढा, मग वजा करा.', 'Find both areas separately first, then subtract.'],
    trap: ['फक्त एकाच आकाराचे क्षेत्रफळ उत्तर म्हणून देणे.', 'Giving the area of just one shape as the answer.'],
    tip: ['22/7 − 2 = 8/7, 4 − 22/7 = 6/7 — r² ला गुणा.', '22/7 − 2 = 8/7, 4 − 22/7 = 6/7 — multiply by r².'],
  }, (q, en, Q) => {
    const r = g(Q, /त्रिज्या ([\d.]+) सेमी|radius ([\d.]+) cm|circle in the figure is ([\d.]+) cm/); if (!isFinite(r)) return null;
    const C = 22 / 7 * r * r;
    if (/शिरोबिंदू वर्तुळावर|vertices of a square lie on a circle/.test(Q)) return {
      easy: tx(en, `वर्तुळ ${F(C)}; चौरसाचा कर्ण = व्यास ${2 * r} → क्षेत्रफळ ${2 * r}² ÷ 2 = ${F(2 * r * r)}; रेखांकित = ${F(C)} − ${F(2 * r * r)} = ${F(C - 2 * r * r)} (थेट 8/7 × ${F(r * r)}).`, `Circle ${F(C)}; square's diagonal = diameter ${2 * r} → area ${2 * r}² ÷ 2 = ${F(2 * r * r)}; shaded = ${F(C)} − ${F(2 * r * r)} = ${F(C - 2 * r * r)} (directly 8/7 × ${F(r * r)}).`),
      trap: trapOf(q, en, [[2 * r * r, 'हे चौरसाचे क्षेत्रफळ — रेखांकित = वर्तुळ − चौरस', 'this is the square\'s area — shaded = circle − square'], [r2(C), 'हे वर्तुळाचे क्षेत्रफळ — चौरस वजा करायचा', 'this is the circle\'s area — subtract the square']]),
    };
    const S = (2 * r) ** 2;
    return {
      easy: tx(en, `केंद्रे जोडून चौरस: बाजू ${F(2 * r)}, क्षेत्रफळ ${F(S)}; आतले चार पाव भाग = एक वर्तुळ ${F(C)}; रेखांकित = ${F(S)} − ${F(C)} = ${F(S - C)} (थेट 6/7 × ${F(r * r)}).`, `Join the centres: square of side ${F(2 * r)}, area ${F(S)}; the four quarters inside = one circle ${F(C)}; shaded = ${F(S)} − ${F(C)} = ${F(S - C)} (directly 6/7 × ${F(r * r)}).`),
      trap: trapOf(q, en, [[r2(C), 'हे एका वर्तुळाचे क्षेत्रफळ — रेखांकित = चौरस − वर्तुळ', 'this is one circle\'s area — shaded = square − circle'], [r2(4 * r * r), 'हे चौरसाचे क्षेत्रफळ — वर्तुळाचे भाग वजा करायचे', 'this is the square\'s area — the circle parts must be taken off']]),
    };
  });

  // ───────── घनफळ व पृष्ठफळ ─────────
  def('m7solid', {
    idea: ['घनफळ म्हणजे आत किती मावते (घन एकक), पृष्ठफळ म्हणजे बाहेरून किती कागद लागेल (चौरस एकक). शंकू = त्याच तळ-उंचीच्या वृत्तचितीचा 1/3; गोल = 4/3 πr³.', 'Volume is how much fits inside (cubic units), surface area is how much paper covers it (square units). A cone = 1/3 of the cylinder with the same base and height; a sphere = 4/3 πr³.'],
    easy: ['त्रिज्या 7 च्या पटीत असते — 22/7 आधी सोपे करा.', 'The radius is a multiple of 7 — cancel the 22/7 first.'],
    trap: ['घनफळ व पृष्ठफळ यांची सूत्रे अदलाबदल करणे.', 'Swapping the volume and surface-area formulas.'],
    tip: ['1 घनमीटर = 1000 लीटर; 1 लीटर = 1000 घसेमी.', '1 cubic metre = 1000 litres; 1 litre = 1000 c.c.'],
  }, (q, en, Q) => {
    const n = SN(Q), pi = 22 / 7;
    const S = g(Q, /एकूण पृष्ठफळ (\d+)|surface area of a cube is (\d+)/);
    if (isFinite(S)) { const a = Math.sqrt(S / 6); return {
      easy: tx(en, `6a² = ${S} → a² = ${S / 6} → a = ${F(a)} → घनफळ ${F(a)}³ = ${F(a ** 3)}.`, `6a² = ${S} → a² = ${S / 6} → a = ${F(a)} → volume ${F(a)}³ = ${F(a ** 3)}.`),
      trap: trapOf(q, en, [[S, 'पृष्ठफळच परत दिले — घनफळ = a³', 'the surface area was given back — volume = a³'], [(a + 1) ** 3, 'बाजू एकने जास्त घेतली', 'the side was taken one too big'], [(a - 1) ** 3, 'बाजू एकने कमी घेतली', 'the side was taken one too small']]) }; }
    const lb = Q.match(/lb = (\d+), bh = (\d+),? (?:व |and )?hl = (\d+)/);
    if (lb) { const [x, y, z] = lb.slice(1).map(Number), V = Math.sqrt(x * y * z); return {
      easy: tx(en, `lb × bh × hl = (lbh)² → ${x} × ${y} × ${z} = ${x * y * z} → √ = ${F(V)}.`, `lb × bh × hl = (lbh)² → ${x} × ${y} × ${z} = ${x * y * z} → √ = ${F(V)}.`),
      trap: trapOf(q, en, [[x + y + z, 'तीन क्षेत्रफळे मिळवली — ती गुणून वर्गमूळ घ्यायचे', 'the three areas were added — multiply them and take the square root'], [2 * V, 'दुप्पट', 'doubled']]) }; }
    if (/गोलाकार|spherical/.test(Q)) { const r = n[0], V = 4 / 3 * pi * r ** 3; return {
      easy: tx(en, `4/3 × 22/7 × ${r}³ = 4/3 × 22/7 × ${r ** 3} = ${F(V)}.`, `4/3 × 22/7 × ${r}³ = 4/3 × 22/7 × ${r ** 3} = ${F(V)}.`),
      trap: trapOf(q, en, [[r2(4 * pi * r * r), 'हे गोलाचे पृष्ठफळ (4πr²) — घनफळ 4/3 πr³', 'this is the sphere\'s surface area (4πr²) — volume is 4/3 πr³'], [r2(V * 3 / 4), '4/3 विसरले (फक्त πr³)', 'the 4/3 was forgotten (just πr³)'], [r2(V / 2), 'अर्धगोल', 'a hemisphere']]) }; }
    if (/शंकू|cone/.test(Q)) { const [r, h] = n, V = pi * r * r * h / 3; return {
      easy: tx(en, `वृत्तचिती 22/7 × ${r}² × ${h} = ${F(3 * V)}; शंकू त्याचा 1/3 = ${F(V)}.`, `Cylinder 22/7 × ${r}² × ${h} = ${F(3 * V)}; the cone is 1/3 of it = ${F(V)}.`),
      trap: trapOf(q, en, [[r2(3 * V), 'हे वृत्तचितीचे घनफळ — शंकू त्याचा 1/3', 'this is the cylinder\'s volume — a cone is 1/3 of it'], [r2(V / 2), 'अर्धे केले', 'halved by mistake']]) }; }
    if (/चकत्या|discs/.test(Q)) { const [R0, H0, r, th] = n, k = R0 * R0 * H0 / (r * r * th); return {
      easy: tx(en, `π दोन्हीकडे रद्द: (${R0}² × ${H0}) ÷ (${r}² × ${th}) = ${F(R0 * R0 * H0)} ÷ ${F(r * r * th)} = ${F(k)}.`, `π cancels on both sides: (${R0}² × ${H0}) ÷ (${r}² × ${th}) = ${F(R0 * R0 * H0)} ÷ ${F(r * r * th)} = ${F(k)}.`),
      trap: trapOf(q, en, [[k / 4, 'त्रिज्येऐवजी व्यास वापरला — 4 पट फरक', 'the diameter was used instead of the radius — a 4-times error'], [k / 2, 'वर्ग घेण्याऐवजी 2 ने गुणले', 'multiplied by 2 instead of squaring'], [2 * k, 'उंची/जाडी चुकीची घेतली', 'the height/thickness was taken wrongly']]) }; }
    if (/टाकी|tank/.test(Q)) { const [d, h] = n, V = pi * (d / 2) ** 2 * h; return {
      easy: tx(en, `त्रिज्या ${d / 2}: 22/7 × ${d / 2}² × ${h} = ${F(V)} घमी × 1000 = ${F(V * 1000)} लीटर.`, `Radius ${d / 2}: 22/7 × ${d / 2}² × ${h} = ${F(V)} cu.m. × 1000 = ${F(V * 1000)} litres.`),
      trap: trapOf(q, en, [[r2(V), 'घनमीटरच लीटर म्हणून — 1 घमी = 1000 लीटर', 'cubic metres given as litres — 1 cu.m. = 1000 litres'], [r2(V * 4 * 1000), `व्यास ${d} त्रिज्या म्हणून वापरला — 4 पट`, `the diameter ${d} was used as the radius — 4 times too much`], [r2(V * 100), '× 100 केले — × 1000 हवे', '× 100 was used — it is × 1000']]) }; }
    return null;
  });

  def('m7soil', {
    idea: ['खड्ड्यातली माती रस्त्यावर पसरली तरी तिचे घनफळ तेच राहते — फक्त आकार बदलतो: खोल खड्डा → पातळ थर. घनफळ = लांबी × रुंदी × जाडी.', 'Soil from the pit spread on the road keeps the same volume — only the shape changes: a deep pit → a thin layer. Volume = length × breadth × thickness.'],
    easy: ['सगळी मापे आधी मीटरमध्ये (किमी × 1000, सेमी ÷ 100), मग घनफळ ÷ क्षेत्रफळ.', 'Put every measure in metres first (km × 1000, cm ÷ 100), then volume ÷ area.'],
    trap: ['किमी किंवा सेमी मीटरमध्ये न बदलणे.', 'Not changing km or cm into metres.'],
    tip: ['उत्तर विचार करून तपासा: रस्त्यावरचा थर काही सेमी इतकाच असतो.', 'Sense-check: a layer on a road is only a few cm thick.'],
  }, (q, en, Q) => {
    const n = SN(Q);
    if (/किती मीटर लांबीचा|How many metres of road/.test(Q)) {
      const [l, b, d, W, tc] = n, V = l * b * d, L = V / (W * tc / 100);
      return {
        easy: tx(en, `माती ${l} × ${b} × ${d} = ${F(V)} घमी. ${tc} सेमी = ${tc / 100} मी. लांबी = ${F(V)} ÷ (${W} × ${tc / 100}) = ${F(L)} मी.`, `Soil ${l} × ${b} × ${d} = ${F(V)} cu.m. ${tc} cm = ${tc / 100} m. Length = ${F(V)} ÷ (${W} × ${tc / 100}) = ${F(L)} m.`),
        trap: trapOf(q, en, [[Math.round(V / (W * tc)), `${tc} सेमी चे मीटर केले नाहीत (÷ 100)`, `${tc} cm was not changed into metres (÷ 100)`], [Math.round(V / W), 'जाडीने भागायचे राहिले', 'the division by the thickness was left out']]),
      };
    }
    const [l, b, d, Lk, W] = n, V = l * b * d, t = V / (Lk * 1000 * W);
    return {
      easy: tx(en, `माती ${l} × ${b} × ${d} = ${F(V)} घमी; रस्ता ${Lk} किमी = ${F(Lk * 1000)} मी × ${W} = ${F(Lk * 1000 * W)} चौमी; जाडी = ${F(V)} ÷ ${F(Lk * 1000 * W)} = ${F(t)} मी.`, `Soil ${l} × ${b} × ${d} = ${F(V)} cu.m.; road ${Lk} km = ${F(Lk * 1000)} m × ${W} = ${F(Lk * 1000 * W)} sq.m.; thickness = ${F(V)} ÷ ${F(Lk * 1000 * W)} = ${F(t)} m.`),
      trap: tx(en, `${Lk} किमी तसेच ठेवले तर जाडी ${F(V / (Lk * W))} मी — अशक्य मोठी; आधी किमी × 1000. तसेच 2 ने गुणणे/भागणे (${F(2 * t)}, ${F(t / 2)}) ही अंदाजी चूक.`, `Keeping ${Lk} km as it is gives ${F(V / (Lk * W))} m — impossibly thick; first km × 1000. Doubling or halving (${F(2 * t)}, ${F(t / 2)}) is a guessing mistake.`),
    };
  });

  def('m7tank', {
    idea: ['टाकीचे घनफळ = लांबी × रुंदी × उंची (घनमीटर), आणि 1 घनमीटर = 1000 लीटर. भरलेला भाग वजा केला की उरलेली जागा.', 'Tank volume = length × breadth × height (cubic metres), and 1 cubic metre = 1000 litres. Take away the filled part to get the empty space.'],
    easy: ['आधी लीटरमध्ये बदला, मग बादल्या/मिनिटे.', 'Change into litres first, then buckets or minutes.'],
    trap: ['आधीच भरलेला भाग विसरणे, किंवा अर्धी टाकी विचारली असताना पूर्ण टाकी मोजणे.', 'Forgetting the part already full, or counting the whole tank when half is asked.'],
    tip: ['मिनिटांचे तास: ÷ 60.', 'Minutes to hours: ÷ 60.'],
  }, (q, en, Q) => {
    const f = fracs(Q)[0];
    if (f) {
      const d = Q.match(/लांबी (\d+) मी, रुंदी (\d+) मी व उंची (\d+)|(\d+) m long, (\d+) m wide and (\d+) m high/); if (!d) return null;
      const [l, b, h] = (d[1] ? d.slice(1, 4) : d.slice(4, 7)).map(Number), cap = g(Q, /(\d+) लीटरच्या|buckets of (\d+) litres/), T = l * b * h * 1000, left = T * (f[1] - f[0]) / f[1];
      return {
        easy: tx(en, `टाकी ${l} × ${b} × ${h} = ${l * b * h} घमी = ${F(T)} लीटर; रिकामा भाग 1 − ${f[0]}/${f[1]} = ${f[1] - f[0]}/${f[1]} → ${F(left)} लीटर ÷ ${cap} = ${F(left / cap)} बादल्या.`, `Tank ${l} × ${b} × ${h} = ${l * b * h} cu.m. = ${F(T)} litres; empty part 1 − ${f[0]}/${f[1]} = ${f[1] - f[0]}/${f[1]} → ${F(left)} litres ÷ ${cap} = ${F(left / cap)} buckets.`),
        trap: trapOf(q, en, [[T / cap, `पूर्ण टाकीच्या बादल्या — ${f[0]}/${f[1]} भाग आधीच भरलेला आहे`, `buckets for the whole tank — ${f[0]}/${f[1]} is already full`], [left / cap / 10, 'लीटरचे रूपांतर चुकले', 'the litre conversion went wrong']]),
      };
    }
    const V = g(Q, /(\d+) घनमीटर|capacity (\d+) cubic/), rate = g(Q, /(\d+) लीटर पाणी|at (\d+) litres per minute/); if (!isFinite(V) || !isFinite(rate)) return null;
    const mins = V * 500 / rate;
    return {
      easy: tx(en, `अर्धी टाकी = ${V} × 1000 ÷ 2 = ${F(V * 500)} लीटर; ÷ ${rate} = ${F(mins)} मिनिटे = ${F(mins / 60)} तास.`, `Half the tank = ${V} × 1000 ÷ 2 = ${F(V * 500)} litres; ÷ ${rate} = ${F(mins)} minutes = ${F(mins / 60)} hours.`),
      trap: trapOf(q, en, [[2 * mins / 60, 'पूर्ण टाकीचा वेळ — अर्धी विचारली', 'the time for the whole tank — half is asked'], [mins / 120, 'दोनदा अर्धे केले', 'halved twice']]),
    };
  });

  const SOLID = /^(घन|इष्टिकाचिती|प्रिझम|शंकू|वृत्तचिती|गोल|पिरॅमिड|Cube|Cuboid|Prism|Cone|Cylinder|Sphere|Pyramid)$/;
  def('m7euler', {
    idea: ['घनाकृती जागा व्यापते (लांबी, रुंदी, उंची) — डबा, चेंडू; सपाट आकृती कागदावरच (लांबी, रुंदी) — चौरस, वर्तुळ. कोणत्याही बहुपृष्ठी घनाकृतीसाठी ऑयलरचे सूत्र: पृष्ठे + शिरोबिंदू − कडा = 2 (डब्यात 6 + 8 − 12 = 2).', 'A solid takes up space (length, breadth, height) — a box, a ball; a flat figure lives on paper (length, breadth) — a square, a circle. For any polyhedron, Euler\'s formula: faces + vertices − edges = 2 (a box: 6 + 8 − 12 = 2).'],
    easy: ['माहीत असलेले दोन आकडे सूत्रात ठेवून तिसरा काढा.', 'Put the two known numbers into the formula to get the third.'],
    trap: ['सूत्रातले − 2 / + 2 विसरणे, किंवा घन व चौरस (गोल व वर्तुळ) यांत गोंधळ.', 'Forgetting the ± 2 of the formula, or mixing cube with square (sphere with circle).'],
    tip: ['F + V = E + 2 असे लक्षात ठेवा.', 'Remember it as F + V = E + 2.'],
  }, (q, en, Q) => {
    const o = OPT.map(k => [k, OT(q, k)]);
    if (/गटात न बसणारे|odd term/.test(Q)) {
      const sol = o.filter(x => SOLID.test(x[1])), flat = o.filter(x => !SOLID.test(x[1])), odd = OT(q, q.answer), oddSolid = SOLID.test(odd);
      const grp = (oddSolid ? flat : sol).map(x => x[1]);
      if (grp.length !== 3) return null;
      return {
        steps: [oddSolid ? tx(en, `${grp.join(', ')} या सपाट आकृत्या (फक्त लांबी-रुंदी).`, `${grp.join(', ')} are flat figures (only length and breadth).`) : tx(en, `${grp.join(', ')} या घनाकृती (लांबी, रुंदी, उंची — जागा व्यापतात).`, `${grp.join(', ')} are solids (length, breadth, height — they take up space).`), oddSolid ? tx(en, `${odd} ही घनाकृती — म्हणून गटात बसत नाही.`, `${odd} is a solid — so it is the odd one.`) : tx(en, `${odd} ही सपाट आकृती — म्हणून गटात बसत नाही.`, `${odd} is a flat figure — so it is the odd one.`)],
        easy: tx(en, `घनाकृती जाडीसह उचलता येते (${(oddSolid ? [odd] : grp).join(', ')}); सपाट आकृती फक्त कागदावर काढता येते (${(oddSolid ? grp : [odd]).join(', ')}). तिघे एका गटात, एक वेगळा.`, `A solid can be picked up, it has thickness (${(oddSolid ? [odd] : grp).join(', ')}); a flat figure can only be drawn on paper (${(oddSolid ? grp : [odd]).join(', ')}). Three go together, one is odd.`),
        trap: tx(en, 'नावे जवळची पण प्रकार वेगळा: चौरस (सपाट) — घन (घनाकृती), वर्तुळ (सपाट) — गोल (घनाकृती). "हात लावून उचलता येईल का?" असा प्रश्न विचारा.', 'Close names, different kinds: square (flat) — cube (solid), circle (flat) — sphere (solid). Ask: "could I pick it up?"'),
      };
    }
    const Fc = g(Q, /(\d+) (?:पृष्ठे|faces)/), Vc = g(Q, /(\d+) (?:शिरोबिंदू|vertices)/), Ec = g(Q, /(\d+) (?:कडा|edges)/), a = ansVal(q);
    const mF = !isFinite(Fc), mV = !isFinite(Vc), mE = !isFinite(Ec); if ([mF, mV, mE].filter(Boolean).length !== 1) return null;
    const v = mE ? Fc + Vc - 2 : mV ? Ec + 2 - Fc : Ec + 2 - Vc; if (v !== a) return null;
    const nm = mE ? tx(en, 'कडा', 'edges') : mV ? tx(en, 'शिरोबिंदू', 'vertices') : tx(en, 'पृष्ठे', 'faces');
    return {
      steps: [tx(en, 'ऑयलरचे सूत्र: पृष्ठे + शिरोबिंदू − कडा = 2.', 'Euler\'s formula: faces + vertices − edges = 2.'), mE ? `${Fc} + ${Vc} − E = 2 → E = ${Fc + Vc} − 2 = ${v}` : mV ? `${Fc} + V − ${Ec} = 2 → V = 2 + ${Ec} − ${Fc} = ${v}` : `F + ${Vc} − ${Ec} = 2 → F = 2 + ${Ec} − ${Vc} = ${v}`, tx(en, `${nm} = ${v}.`, `${nm[0].toUpperCase() + nm.slice(1)} = ${v}.`)],
      easy: tx(en, `तपासा: ${mF ? v : Fc} + ${mV ? v : Vc} − ${mE ? v : Ec} = 2 ✔. (घनाकृती डोळ्यासमोर आणून मोजूनही पाहता येते.)`, `Check: ${mF ? v : Fc} + ${mV ? v : Vc} − ${mE ? v : Ec} = 2 ✔. (You can also picture the solid and count.)`),
      trap: trapOf(q, en, [[mE ? Fc + Vc : mV ? Ec - Fc : Ec - Vc, mE ? 'पृष्ठे + शिरोबिंदू एवढ्याच कडा मानल्या — 2 वजा करायचे' : '2 मिळवायचे राहिले', mE ? 'edges taken as faces + vertices — 2 must be taken off' : 'the + 2 was forgotten'], [mE ? Fc + Vc - 4 : v - 2, 'सूत्रात 2 उलट्या बाजूला गेले', 'the 2 went to the wrong side']]),
    };
  });

  // ───────── सांख्यिकी: स्तंभालेख, वृत्तालेख ─────────
  def('m7graph', {
    idea: ['जोड स्तंभालेखात प्रत्येक वर्गासाठी दोन स्तंभ — रंगावरून (सूची पाहून) कोणता कशाचा ते ओळखा. स्तंभाची उंची Y अक्षावरच्या प्रमाणाने वाचा.', 'A joint bar graph has two bars for each class — tell them apart by colour (see the legend). Read each bar\'s height on the Y-axis scale.'],
    easy: ['सगळ्या स्तंभांचे आकडे आधी एका ओळीत लिहा, मग बेरीज/गुणोत्तर.', 'Write all the bar values in one line first, then add or form the ratio.'],
    trap: ['सूची न पाहता चुकीच्या रंगाचे स्तंभ मोजणे.', 'Counting the wrong colour of bars without checking the legend.'],
    tip: ['गुणोत्तर विचारले तर क्रम प्रश्नातल्या शब्दांप्रमाणेच (फुलझाडे : फळझाडे).', 'For a ratio keep the order of the question\'s words (flowering : fruit).'],
  }, (q, en, Q) => {
    const st = genSteps(q).map(dg).join(' | ');
    if (/गुणोत्तर|ratio/.test(Q)) {
      const m = st.match(/(\d+):(\d+) = (\d+):(\d+)/); if (!m) return null;
      return {
        easy: tx(en, `एकूण ${m[1]} : ${m[2]} → दोघांना ${+m[1] / +m[3]} ने भागा → ${m[3]} : ${m[4]}.`, `Totals ${m[1]} : ${m[2]} → divide both by ${+m[1] / +m[3]} → ${m[3]} : ${m[4]}.`),
        trap: trapOf(q, en, [[`${m[4]} : ${m[3]}`, 'क्रम उलटा — प्रश्नात आधी फुलझाडे, मग फळझाडे', 'the order is reversed — the question says flowering first, then fruit']]),
      };
    }
    const c = st.match(/(?:फुलझाडे|flowering) (\d+) \+ (?:फळझाडे|fruit) (\d+) = (\d+)/);
    if (c) return {
      easy: tx(en, `त्या वर्गाचे दोन्ही स्तंभ: ${c[1]} + ${c[2]} = ${c[3]}.`, `Both bars of that class: ${c[1]} + ${c[2]} = ${c[3]}.`),
      trap: trapOf(q, en, [[+c[1], 'फक्त फुलझाडांचा स्तंभ — दोन्ही मिळवायचे', 'only the flowering bar — add both'], [+c[2], 'फक्त फळझाडांचा स्तंभ — दोन्ही मिळवायचे', 'only the fruit bar — add both'], [Math.abs(c[1] - c[2]), 'वजाबाकी केली — एकूण विचारले', 'subtracted — the total is asked']]),
    };
    const t = st.match(/= ((?:\d+ \+ )+\d+) = (\d+)/); if (!t) return null;
    return {
      easy: tx(en, `फक्त पांढरे (फळझाडे) स्तंभ: ${t[1]} = ${t[2]}.`, `Only the white (fruit) bars: ${t[1]} = ${t[2]}.`),
      trap: tx(en, 'राखाडी स्तंभ फुलझाडांचे — त्यांची बेरीज किंवा दोन्ही रंगांची बेरीज पर्यायात मुद्दाम दिलेली असते; सूची पाहून फक्त पांढरे स्तंभ मोजा.', 'The grey bars are flowering plants — their total, or the total of both colours, is put in the options on purpose; check the legend and count only the white bars.'),
    };
  });

  def('m7pie', {
    idea: ['वृत्तालेखात संपूर्ण वर्तुळ = 100% = सर्व झाडे. ज्याची संख्या दिली आहे त्याचे टक्के आधी काढा (100 − बाकीचे) — त्यावरून 1% किती, मग 100%.', 'In a pie diagram the whole circle = 100% = all the trees. First find the percent of the one whose number is given (100 − the rest) — from it 1%, then 100%.'],
    easy: ['1% = दिलेली संख्या ÷ तिचे टक्के; मग हवे ते टक्के × 1%.', '1% = the given number ÷ its percent; then the wanted percent × 1%.'],
    trap: ['टक्के म्हणजेच झाडांची संख्या समजणे.', 'Taking the percent itself as the number of trees.'],
    tip: ['सगळे टक्के मिळून 100 होतात का ते आधी तपासा.', 'First check that all the percents add up to 100.'],
  }, (q, en, Q) => {
    const st = genSteps(q).map(dg).join(' | '), m = st.match(/(\d+)% = (\d+) → (?:100% = |एकूण = |total = )([\d,]+)/) || st.match(/(\d+)% = (\d+) → .*?([\d,]+)$/); if (!m) return null;
    const rest = +m[1], n = +m[2], N = +m[3].replace(/,/g, ''), one = n / rest;
    const pm = st.match(/= (\d+)% × [\d,]+ = (\d+)/);
    if (pm) { const p = +pm[1], v = +pm[2]; return {
      easy: tx(en, `${rest}% = ${n} → 1% = ${F(one)} → ${p}% = ${p} × ${F(one)} = ${F(p * one)}.`, `${rest}% = ${n} → 1% = ${F(one)} → ${p}% = ${p} × ${F(one)} = ${F(p * one)}.`),
      trap: trapOf(q, en, [[p, `${p} हे टक्के — झाडांची संख्या नव्हे`, `${p} is the percent — not the number of trees`], [N - v, 'बाकी सर्व झाडे — फक्त एका प्रकारची विचारली', 'all the other trees — only one kind is asked']]) }; }
    return {
      easy: tx(en, `${rest}% = ${n} → 1% = ${F(one)} → 100% = ${F(one * 100)}.`, `${rest}% = ${n} → 1% = ${F(one)} → 100% = ${F(one * 100)}.`),
      trap: trapOf(q, en, [[4 * n, `नारळ चौथा भाग मानला — ते ${rest}% आहेत`, `the coconuts were taken as a quarter — they are ${rest}%`]]) || tx(en, `${n} झाडे म्हणजे ${n}% नाही — ती ${rest}% आहेत; आधी 100 − इतर टक्के.`, `${n} trees are not ${n}% — they are ${rest}%; first 100 − the other percents.`),
    };
  });

  E.teachAdd(K7);
})(typeof window !== 'undefined' ? window : globalThis);
