/* ════════════════════════════════════════
   teach4b.js — the experienced teacher for class 4 बुद्धिमत्ता (owner 2026-12-15). One teacher per kind of question,
   lesson by lesson (मालिका, सांकेतिक भाषा, दिशा व क्रम, नातेसंबंध, वय, अक्षर-अंक मोजणी, सहसंबंध, वर्गीकरण, वेन,
   प्रतिमा, आकृती मोजणी, घडी व घन, वर्तन), including the newer guide-book kinds:
   idea (समजून घ्या: why, with an everyday picture), easy (पद्धत 2: quick / elimination / check backwards),
   trap (नेहमीची चूक — where it helps, the tempting wrong option of THIS question and why it is wrong),
   tip (परीक्षेत). The rule's steps come from the generator's own worked steps (kindTeach.js genSteps) unless a
   teacher gives its own (when the generator's are thin: digitCode, digitCount, direction, venn, matrix, analogy).
   Figure kinds read the generator's own "why the other options are wrong" lines, so the trap names the option of
   this picture. Own words; mr + en (en: English medium never sees Marathi). festDay / calendar / countPair: teach4.js.
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const E = root.ENGINE; if (!E || !E.teachAdd) return;
  const { nums, OPT, genSteps } = E.teachKit;
  const tx = (en, m, e) => (en ? e : m);
  const dg = s => String(s ?? '').replace(/[०-९]/g, d => '०१२३४५६७८९'.indexOf(d));      // मराठी अंक (१२३) → 123 for reading
  const N = s => nums(dg(s));
  // mrd (अंक १२३): the teacher's own text gets Devanagari digits too, as in teach7m.js
  const toDv = v => String(v).replace(/[0-9]/g, d => '०१२३४५६७८९'[+d]);
  const dvT = f => (q, en) => { const t = f(q, en); if (t && q.lang === 'mrd') for (const k of Object.keys(t)) t[k] = Array.isArray(t[k]) ? t[k].map(toDv) : toDv(t[k]); return t; };
  const ansT = q => dg(q.options?.[q.answer]).trim();
  const wr = q => OPT.filter(k => k !== q.answer).map(k => [k, dg(q.options?.[k]).trim()]).filter(x => x[1] !== '');
  const findOpt = (q, v) => (v === undefined || v === null || v === '' ? null : wr(q).find(x => x[1] === String(v)) || null);
  const steps = q => genSteps(q).map(dg);
  const tail = q => { const s = dg(q.question); let i = s.indexOf('?  '); if (i < 0) i = s.indexOf('?'); return i < 0 ? s : s.slice(i + 1); };   // the series after "…कोणती?"
  const sg = d => (d >= 0 ? `+${d}` : `−${Math.abs(d)}`);
  const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', P = c => AB.indexOf(c) + 1, LT = i => AB[(((i - 1) % 26) + 26) % 26];
  const ordE = n => `${n}${(n % 100 >= 11 && n % 100 <= 13) ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'}`;
  const uniq = a => [...new Set(a)];
  // the generator's "why the other options are wrong" lines (figure kinds): [[letter, reason], …]
  const why = q => {
    const ex = dg(q.explanation).split(/\*\*👩‍🏫/)[0], m = ex.split(/\*\*(?:बाकी पर्याय का चुकीचे|Why the other options are wrong)\*\*/)[1];
    if (!m) return [];
    return m.split('\n').map(x => x.trim().match(/^([A-D])\s*[–-]\s*(.+)$/)).filter(Boolean).map(x => [x[1], x[2].trim()]);
  };
  // trap = the usual mistake + the tempting option of this picture (prefer the reason matching `re`)
  const whyTrap = (q, en, re, base) => {
    const w = why(q), p = (re && w.find(x => re.test(x[1]))) || w[0];
    return p ? tx(en, `${base} या प्रश्नात पर्याय ${p[0]} असाच फसवतो: ${p[1]}`, `${base} In this question option ${p[0]} is the trap: ${p[1]}`) : base;
  };
  // the picture's numbers (the SVG of the question): [{x, y, s}]
  const svgTexts = q => {
    try {
      const u = String(q.image || ''), i = u.indexOf('base64,'); if (i < 0) return [];
      const b = u.slice(i + 7), bin = typeof root.atob === 'function' ? root.atob(b) : (typeof Buffer !== 'undefined' ? Buffer.from(b, 'base64').toString('binary') : '');
      const s = decodeURIComponent(escape(bin)), out = [], re = /<text x="([\d.]+)" y="([\d.]+)"[^>]*>([^<]*)<\/text>/g; let m;
      while ((m = re.exec(s))) out.push({ x: +m[1], y: +m[2], s: m[3] });
      return out;
    } catch { return []; }
  };

  // ── number series: what the tempting wrong option comes from ──
  function seriesTrap(q, en, t, a, show = String) {
    if (t.length < 3 || !isFinite(a)) return null;
    const d = t.slice(1).map((x, i) => x - t[i]), last = t[t.length - 1], dl = d[d.length - 1];
    const same = d.every(x => x === d[0]), d2 = d.slice(1).map((x, i) => x - d[i]), arith2 = d2.length > 1 && d2.every(x => x === d2[0]) && d2[0] !== 0;
    const r = t.every(x => x !== 0) && t.slice(1).every((x, i) => x % t[i] === 0) ? t[1] / t[0] : 0, geo = r > 1 && t.slice(1).every((x, i) => x === t[i] * r);
    if (same) {
      const o = findOpt(q, show(a + d[0]));
      if (o) return tx(en, `पर्याय ${o[0]} (${o[1]}): एक पायरी जास्त गेले — ${show(last)} ${sg(d[0])} = ${show(a)}, आणि त्याच्या पुढचे पद ${o[1]}.`, `Option ${o[0]} (${o[1]}): one step too far — ${show(last)} ${sg(d[0])} = ${show(a)}, and the term after it is ${o[1]}.`);
    }
    if (arith2) {
      const o = findOpt(q, show(last + dl));
      if (o) return tx(en, `पर्याय ${o[0]} (${o[1]}): शेवटचा फरक ${sg(dl)} तसाच पुन्हा घेतला. पण इथे फरकही बदलतो (${d.map(sg).join(', ')}), म्हणून पुढचा फरक ${sg(dl + d2[0])} → ${show(a)}.`, `Option ${o[0]} (${o[1]}): the last difference ${sg(dl)} was used again. But here the difference itself changes (${d.map(sg).join(', ')}), so the next one is ${sg(dl + d2[0])} → ${show(a)}.`);
    }
    if (geo) {
      const o = findOpt(q, show(last + r));
      if (o) return tx(en, `पर्याय ${o[0]} (${o[1]}): × ${r} ऐवजी + ${r} केले. ही मालिका गुणाकाराची आहे: ${show(last)} × ${r} = ${show(a)}.`, `Option ${o[0]} (${o[1]}): added ${r} instead of multiplying by ${r}. This series multiplies: ${show(last)} × ${r} = ${show(a)}.`);
    }
    const near = wr(q).map(x => [x[0], x[1], +x[1]]).filter(x => isFinite(x[2])).sort((x, y) => Math.abs(x[2] - a) - Math.abs(y[2] - a))[0];
    return near ? tx(en, `पर्याय ${near[0]} (${near[1]}) उत्तराच्या अगदी जवळ आहे — एका बेरजेत/वजाबाकीत चूक झाली की तोच निवडला जातो. उत्तर मालिकेत ठेवून फरक पुन्हा तपासा.`, `Option ${near[0]} (${near[1]}) is very close to the answer — one slip in adding or subtracting and you pick it. Put your answer into the series and check the differences again.`) : null;
  }
  // wrong term: the neighbour of the wrong term looks wrong too
  function wrongTermTrap(q, en, t) {
    const bad = +ansT(q), i = t.indexOf(bad), m = steps(q).join(' ').match(/(\d+) च्या जागी (\d+) हवे|(\d+) should be in place of (\d+)/);
    const good = m ? +(m[2] || m[3]) : NaN;
    const nb = [t[i - 1], t[i + 1]].filter(v => v !== undefined && findOpt(q, v))[0];
    if (i < 0 || !isFinite(good) || nb === undefined) return null;
    return tx(en, `पर्याय ${findOpt(q, nb)[0]} (${nb}) चुकीचा वाटतो, कारण तो ${bad} च्या शेजारी आहे म्हणून त्याचा फरकही बिघडलेला दिसतो. पण ${bad} च्या जागी ${good} ठेवा — ${nb} चे फरक लगेच नियमात बसतात. म्हणून चूक ${bad} चीच.`,
      `Option ${findOpt(q, nb)[0]} (${nb}) looks wrong because it stands next to ${bad}, so its difference also looks broken. Put ${good} in place of ${bad} — the differences around ${nb} fit the rule at once. So the wrong one is ${bad}.`);
  }
  const rot = (s, k) => { const a = Array.from(s), n = a.length; k = ((k % n) + n) % n; return a.slice(k).concat(a.slice(0, k)).join(''); };

  // digitCode / matrix / analogy rules: the shown name → the working with this question's numbers
  const DR = {
    'पहिला × शेवटचा + मधला': [(a, b, c) => a * c + b, (a, b, c) => `${a} × ${c} + ${b}`], 'first × last + middle': [(a, b, c) => a * c + b, (a, b, c) => `${a} × ${c} + ${b}`],
    'तिन्ही अंकांची बेरीज': [(a, b, c) => a + b + c, (a, b, c) => `${a} + ${b} + ${c}`], 'sum of the three digits': [(a, b, c) => a + b + c, (a, b, c) => `${a} + ${b} + ${c}`],
    'पहिला × मधला + शेवटचा': [(a, b, c) => a * b + c, (a, b, c) => `${a} × ${b} + ${c}`], 'first × middle + last': [(a, b, c) => a * b + c, (a, b, c) => `${a} × ${b} + ${c}`],
    'पहिला + मधला × शेवटचा': [(a, b, c) => a + b * c, (a, b, c) => `${a} + ${b} × ${c}`], 'first + middle × last': [(a, b, c) => a + b * c, (a, b, c) => `${a} + ${b} × ${c}`],
    '(पहिला + शेवटचा) × मधला': [(a, b, c) => (a + c) * b, (a, b, c) => `(${a} + ${c}) × ${b}`], '(first + last) × middle': [(a, b, c) => (a + c) * b, (a, b, c) => `(${a} + ${c}) × ${b}`],
    'तिन्ही अंकांची बेरीज × 2': [(a, b, c) => 2 * (a + b + c), (a, b, c) => `(${a} + ${b} + ${c}) × 2`], 'sum of the three digits × 2': [(a, b, c) => 2 * (a + b + c), (a, b, c) => `(${a} + ${b} + ${c}) × 2`],
    'पहिला × मधला − शेवटचा': [(a, b, c) => a * b - c, (a, b, c) => `${a} × ${b} − ${c}`], 'first × middle − last': [(a, b, c) => a * b - c, (a, b, c) => `${a} × ${b} − ${c}`],
    'मधला × शेवटचा − पहिला': [(a, b, c) => b * c - a, (a, b, c) => `${b} × ${c} − ${a}`], 'middle × last − first': [(a, b, c) => b * c - a, (a, b, c) => `${b} × ${c} − ${a}`],
  };
  const MR = { 'a × b': [(a, b) => a * b, (a, b) => `${a} × ${b}`], 'a + b': [(a, b) => a + b, (a, b) => `${a} + ${b}`], 'a² + b': [(a, b) => a * a + b, (a, b) => `${a}² + ${b} = ${a * a} + ${b}`],
    '(a + b) × 2': [(a, b) => (a + b) * 2, (a, b) => `(${a} + ${b}) × 2`], 'a × b − a': [(a, b) => a * b - a, (a, b) => `${a} × ${b} − ${a}`], 'a² + b²': [(a, b) => a * a + b * b, (a, b) => `${a}² + ${b}² = ${a * a} + ${b * b}`] };
  const FX = { 'x²': [x => x * x, x => `${x} × ${x}`], 'x³': [x => x ** 3, x => `${x} × ${x} × ${x}`], 'x² + 1': [x => x * x + 1, x => `${x} × ${x} + 1`], 'x² − 1': [x => x * x - 1, x => `${x} × ${x} − 1`],
    '2x + 1': [x => 2 * x + 1, x => `2 × ${x} + 1`], 'x × (x + 1)': [x => x * (x + 1), x => `${x} × ${x + 1}`] };

  // directions (direction kind)
  const DIRM = ['उत्तर', 'ईशान्य', 'पूर्व', 'आग्नेय', 'दक्षिण', 'नैर्ऋत्य', 'पश्चिम', 'वायव्य'], DIRE = ['North', 'North-East', 'East', 'South-East', 'South', 'South-West', 'West', 'North-West'];

  // relation words: what each one means (trap: the tempting relation word and what it really means)
  const RELM = { 'चुलतबहीण': 'काकांची मुलगी', 'चुलतभाऊ': 'काकांचा मुलगा', 'मामेबहीण': 'मामाची (आईच्या भावाची) मुलगी', 'मामेभाऊ': 'मामाचा मुलगा', 'आतेबहीण': 'आत्याची (वडिलांच्या बहिणीची) मुलगी', 'आतेभाऊ': 'आत्याचा मुलगा',
    'मावसबहीण': 'मावशीची (आईच्या बहिणीची) मुलगी', 'मावसभाऊ': 'मावशीचा मुलगा', 'काका': 'वडिलांचा भाऊ', 'मामा': 'आईचा भाऊ', 'आत्या': 'वडिलांची बहीण', 'मावशी': 'आईची बहीण', 'काकू': 'काकांची पत्नी', 'मामी': 'मामाची पत्नी',
    'आजी': 'आईची किंवा वडिलांची आई', 'आजोबा': 'आईचे किंवा वडिलांचे वडील', 'पुतण्या': 'भावाचा मुलगा', 'पुतणी': 'भावाची मुलगी', 'भाचा': 'बहिणीचा मुलगा', 'भाची': 'बहिणीची मुलगी', 'भाऊ': 'आई-वडिलांचा दुसरा मुलगा', 'बहीण': 'आई-वडिलांची दुसरी मुलगी',
    'वडील': 'स्वतःचे बाबा', 'आई': 'स्वतःची आई', 'मुलगा': 'स्वतःचा मुलगा', 'नातू': 'मुलाचा किंवा मुलीचा मुलगा', 'पणजोबा': 'आजोबांचे वडील' };
  const RELE = { grandfather: "a father's or mother's father", grandmother: "a father's or mother's mother", uncle: "a father's or mother's brother", aunt: "a father's or mother's sister", nephew: "a brother's or sister's son", niece: "a brother's or sister's daughter",
    cousin: "an uncle's or aunt's child", brother: 'a son of the same parents', sister: 'a daughter of the same parents', father: 'your own dad', mother: 'your own mum', son: 'your own boy', daughter: 'your own girl', grandson: "a son's or daughter's son", 'great-grandfather': "a grandfather's father" };

  E.teachAdd({
    // ───────── मालिका (संख्या, अक्षर, आकृती) ─────────
    symSeries: (q, en) => {
      const t = tail(q).split(',').map(x => x.replace(/\s+/g, '')).filter(x => x && x !== '?'), a = ansT(q).replace(/\s+/g, '');
      const out = {
        idea: tx(en, 'ही मालिका म्हणजे बाकावर बसलेली मुलं: दर तासाला एक मूल उठून रांगेच्या दुसऱ्या टोकाला बसतं. मुलं तीच, फक्त जागा सरकतात.', 'This series is like children on a bench: every period one child gets up and sits at the other end. Same children, only the places move.'),
        easy: tx(en, 'सगळी चिन्हं एकदम पाहू नका — फक्त एक चिन्ह निवडा आणि त्याची जागा 1, 2, 3 अशी मोजत पुढे न्या.', 'Do not look at all the signs together — pick just one sign and follow its place 1, 2, 3 forward.'),
        trap: tx(en, 'दिशा उलटी घेणे: पहिलं चिन्ह शेवटी जातंय की शेवटचं पुढे येतंय ते पहिल्या दोन पदांवरून नक्की करा.', 'Taking the wrong direction: decide from the first two terms whether the first sign goes to the end or the last sign comes to the front.'),
        tip: tx(en, 'नियम पहिल्या दोन पदांवर शोधा, तिसऱ्यावर तपासा, मग चौथे लिहा.', 'Find the rule on the first two terms, check it on the third, then write the fourth.'),
      };
      if (t.length >= 3 && a) {
        const s = Array.from(t[0])[0], pos = t.map(x => Array.from(x).indexOf(s) + 1), n = Array.from(t[0]).length;
        if (pos.every(p => p > 0)) {
          const step = (((pos[1] - pos[0]) % n) + n) % n, nx = (((pos[pos.length - 1] - 1 + step) % n) + n) % n + 1;
          if (Array.from(a).indexOf(s) + 1 === nx) out.easy = tx(en, `फक्त ${s} चा प्रवास पाहा: जागा ${pos.join(' → ')} → पुढे ${nx}. ज्या पर्यायांत ${s} ${nx} व्या जागी नाही ते लगेच बाद; उरलेल्यांत दुसरं एक चिन्ह असंच तपासा.`, `Follow only ${s}: place ${pos.join(' → ')} → next ${nx}. Any option without ${s} in place ${nx} is out; check one more sign the same way in the rest.`);
        }
        const last = t[t.length - 1], fwd = rot(last, 1), back = rot(last, -1), other = a === fwd ? back : a === back ? fwd : null, o = other && wr(q).find(x => x[1].replace(/\s+/g, '') === other);
        if (o) out.trap = tx(en, `पर्याय ${o[0]} (${o[1]}) चिन्हं उलट्या दिशेने सरकवून येतो. पहिल्या दोन पदांत ${t[0]} → ${t[1]} असं सरकलं आहे; तीच दिशा ${last} ला लावा → ${ansT(q)}.`, `Option ${o[0]} (${o[1]}) comes from moving the signs the other way. In the first two terms ${t[0]} → ${t[1]}; use the same direction on ${last} → ${ansT(q)}.`);
      }
      return out;
    },
    wrongAlt: (q, en) => {
      const t = N(q.question), odd = t.filter((_, i) => i % 2 === 0), ev = t.filter((_, i) => i % 2 === 1);
      return {
        idea: tx(en, 'ही मालिका दोन पावलांची चाल आहे: एक पाऊल मागे, एक पुढे — पुन्हा पुन्हा तेच. जे पद या चालीत बसत नाही ते चुकीचं.', 'This series walks in two kinds of steps: one back, one forward — again and again. The term that breaks this walk is the wrong one.'),
        easy: t.length >= 6 ? tx(en, `एकाआड पदे वेगळी लिहा: ${odd.join(', ')} आणि ${ev.join(', ')}. आता दोन्ही सोप्या मालिका आहेत — ज्या मालिकेत फरक एकदाच तुटतो, तिथे चुकीचे पद (${ansT(q)}).`, `Write every other term separately: ${odd.join(', ')} and ${ev.join(', ')}. Now both are easy series — where the difference breaks once, that is the wrong term (${ansT(q)}).`) : '',
        trap: wrongTermTrap(q, en, t) || tx(en, 'चुकीच्या पदाच्या शेजारचं पदही चुकीचं वाटतं — कारण त्याचे फरकही बिघडतात.', 'The term next to the wrong one also looks wrong — its differences get spoiled too.'),
        tip: tx(en, 'एकाआड पदे घ्या, दोन छोट्या मालिका बनवा — 20 सेकंद.', 'Take every other term, make two small series — 20 seconds.'),
      };
    },
    seriesDown: (q, en) => {
      const t = N(tail(q)), a = +ansT(q), d = t.slice(1).map((x, i) => x - t[i]);
      return {
        idea: tx(en, 'जिना उतरताना पायऱ्या लहान-लहान होत गेल्या तर? इथे संख्या कमी होते, पण प्रत्येक वेळी कमी होणारा भाग (फरक) सुद्धा एका नियमाने बदलतो.', 'Going down stairs whose steps get smaller and smaller: the number goes down, but the amount it goes down by (the difference) also changes by a rule.'),
        easy: d.length >= 3 ? tx(en, `फरकांची रांग लिहा: ${d.map(sg).join(', ')}. आता पुढचा फरक ओळखणं सोपं, आणि ${t[t.length - 1]} ला तो लावला की ${a}.`, `Write the row of differences: ${d.map(sg).join(', ')}. The next difference is now easy, and putting it on ${t[t.length - 1]} gives ${a}.`) : '',
        trap: seriesTrap(q, en, t, a) || tx(en, 'शेवटचा फरक पुन्हा तसाच घेणे — फरकही बदलतो हे विसरणे.', 'Repeating the last difference — forgetting that the difference also changes.'),
        tip: tx(en, 'मालिकेखाली फरक लिहा; दोन ओळींत नियम दिसतो.', 'Write the differences under the series; the rule shows in two lines.'),
      };
    },
    series: (q, en) => {
      const t = N(tail(q)), a = +ansT(q), d = t.slice(1).map((x, i) => x - t[i]);
      return {
        idea: tx(en, 'संख्या मालिका म्हणजे लपलेला नियम: कधी सारखे पाऊल (+5), कधी वाढतं पाऊल (+3, +5, +7), कधी गुणाकार (×2), कधी वर्ग-घन (4, 9, 16 / 1, 8, 27). नियम सापडला की पुढचं पद आपोआप येतं.', 'A number series hides a rule: equal steps (+5), growing steps (+3, +5, +7), multiplying (×2), or squares and cubes (4, 9, 16 / 1, 8, 27). Once you find the rule, the next term comes by itself.'),
        easy: d.length >= 3 ? tx(en, `आधी फरक लिहा: ${d.map(sg).join(', ')}. फरक सारखा नसेल तर गुणाकार किंवा वर्ग (${t.slice(0, 3).join(', ')} …) तपासा. शेवटी उत्तर मालिकेत ठेवून पाहा — नियम बसला तरच बरोबर.`, `First write the differences: ${d.map(sg).join(', ')}. If they are not equal, try multiplying or squares (${t.slice(0, 3).join(', ')} …). Last, put the answer into the series — right only if the rule fits.`) : '',
        trap: seriesTrap(q, en, t, a) || tx(en, 'फक्त शेवटच्या दोन पदांवरून नियम ठरवणे.', 'Deciding the rule from the last two terms only.'),
        tip: tx(en, 'फरक → गुणाकार → वर्ग/घन, या क्रमाने तपासा.', 'Check in this order: differences → multiplying → squares/cubes.'),
      };
    },
    wrongTerm: (q, en) => {
      const t = N(tail(q).length > 5 ? q.question : q.question), d = t.slice(1).map((x, i) => x - t[i]);
      return {
        idea: tx(en, 'रांगेत सगळे सारख्या अंतरावर उभे आहेत, पण एक जण जागा चुकला. प्रत्येकातलं अंतर मोजलं की चुकलेला लगेच दिसतो.', 'Everyone in a line stands at the same distance, but one child is in the wrong place. Measure each gap and the wrong one shows at once.'),
        easy: d.length >= 4 ? tx(en, `फरकांची रांग: ${d.map(sg).join(', ')}. नियम मोडणारे फरक ज्या पदाला लागून आहेत, ते पद चुकीचे (${ansT(q)}).`, `The row of differences: ${d.map(sg).join(', ')}. The term touching the broken differences is the wrong one (${ansT(q)}).`) : '',
        trap: wrongTermTrap(q, en, t) || tx(en, 'चुकीच्या पदामुळे शेजारच्या पदाचा फरकही बिघडतो — म्हणून शेजारचं पद चुकीचं वाटतं.', 'The wrong term spoils its neighbour\'s difference too — so the neighbour looks wrong.'),
        tip: tx(en, 'उत्तर निवडल्यावर त्याच्या जागी योग्य संख्या ठेवून सगळे फरक तपासा.', 'After choosing, put the right number in its place and check all the differences.'),
      };
    },
    letters: (q, en) => {
      const t = tail(q).split(',').map(x => x.trim()).filter(x => /^[A-Z]+$/.test(x)), a = ansT(q);
      const out = {
        idea: tx(en, 'अक्षरं म्हणजे क्रमांक असलेली घरं: A = 1, B = 2 … Z = 26. अक्षरांना क्रमांक दिले की अक्षर-मालिका म्हणजे साधी संख्या-मालिका.', 'Letters are numbered houses: A = 1, B = 2 … Z = 26. Give the letters their numbers and a letter series is a plain number series.'),
        easy: tx(en, 'EJOTY लक्षात ठेवा: E = 5, J = 10, O = 15, T = 20, Y = 25. कोणत्याही अक्षराचा क्रमांक यांतून 2 सेकंदात.', 'Remember EJOTY: E = 5, J = 10, O = 15, T = 20, Y = 25. Any letter\'s number in 2 seconds from these.'),
        trap: tx(en, 'पुढे मोजताना सुरुवातीचं अक्षरच "1" म्हणून मोजणे — मग उत्तर एक अक्षर मागे येतं.', 'Counting the starting letter itself as "1" — then the answer comes one letter short.'),
        tip: tx(en, 'अक्षरांखाली क्रमांक लिहा, मग फरक.', 'Write numbers under the letters, then the differences.'),
      };
      if (t.length >= 3 && t.every(x => x.length === 1) && a.length === 1) {
        const p = t.map(P);
        out.easy = tx(en, `अक्षरांचे क्रमांक: ${t.map((x, i) => `${x} = ${p[i]}`).join(', ')}, म्हणजे ${p.slice(1).map((x, i) => sg(x - p[i])).join(', ')}. पुढचा क्रमांक ${P(a)} = ${a}. (EJOTY: E = 5, J = 10, O = 15, T = 20, Y = 25.)`, `Letter numbers: ${t.map((x, i) => `${x} = ${p[i]}`).join(', ')}, that is ${p.slice(1).map((x, i) => sg(x - p[i])).join(', ')}. The next number ${P(a)} = ${a}. (EJOTY: E = 5, J = 10, O = 15, T = 20, Y = 25.)`);
        const tr = seriesTrap(q, en, p, P(a), LT);
        const lastO = findOpt(q, t[t.length - 1]);
        const short = p[p.length - 1] + (P(a) - p[p.length - 1]) - 1, oS = P(a) - p[p.length - 1] >= 2 && p.slice(1).every((x, i) => x - p[i] === P(a) - p[p.length - 1]) && findOpt(q, LT(short));
        if (oS && !lastO) out.trap = tx(en, `पर्याय ${oS[0]} (${oS[1]}): ${t[t.length - 1]} पासून पुढे मोजताना ${t[t.length - 1]} लाच "1" मोजलं, म्हणून एक अक्षर मागे राहिलं. ${t[t.length - 1]} = ${p[p.length - 1]}, ${sg(P(a) - p[p.length - 1])} → ${P(a)} = ${a}.`, `Option ${oS[0]} (${oS[1]}): while counting on from ${t[t.length - 1]}, ${t[t.length - 1]} itself was counted as "1", so you stopped one letter short. ${t[t.length - 1]} = ${p[p.length - 1]}, ${sg(P(a) - p[p.length - 1])} → ${P(a)} = ${a}.`);
        else if (lastO) out.trap = tx(en, `पर्याय ${lastO[0]} (${lastO[1]}) हे शेवटचं दिलेलं पदच आहे — मालिका पुढे सरकते, थांबत नाही.`, `Option ${lastO[0]} (${lastO[1]}) is just the last given term — the series moves on, it does not stop.`);
        else if (tr) out.trap = tr;
      } else if (a.length === 2) {
        const o = wr(q).find(x => x[1][0] === a[0]);
        if (o) out.trap = tx(en, `पर्याय ${o[0]} (${o[1]}) मध्ये पहिलं अक्षर बरोबर (${a[0]}) आहे, पण दुसरं नाही. दोन्ही अक्षरांचा वेगळा प्रवास तपासा: पहिलं पुढे, दुसरं मागे.`, `Option ${o[0]} (${o[1]}) has the first letter right (${a[0]}) but not the second. Check both letters' journeys separately: the first goes forward, the second backward.`);
      }
      return out;
    },
    'f:series': (q, en) => ({
      idea: tx(en, 'आकृती-मालिका म्हणजे घड्याळाचे काटे: प्रत्येक चिन्ह ठरावीक जागा किंवा अंश दर वेळी सरकतं, किंवा चिन्हांची संख्या ठरावीक वाढते.', 'A figure series is like the hands of a clock: each sign moves a fixed number of places or degrees every time, or the number of signs grows by a fixed amount.'),
      easy: tx(en, 'एकाच चिन्हाचा प्रवास पाहा आणि त्याची पुढची जागा ठरवा; ज्या पर्यायांत ते तिथे नाही ते बाद. मग दुसरं चिन्ह.', 'Follow one sign, decide its next place; options where it is not there are out. Then the next sign.'),
      trap: whyTrap(q, en, /दुसरी आकृती|तिसरी आकृती|third figure|second figure|उलट्या दिशेने|other way|opposite/i, tx(en, 'शेवटच्या प्रश्नआकृतीसारखी दिसणारी आकृती निवडणे, किंवा चिन्ह उलट्या दिशेने फिरवणे.', 'Choosing a figure that looks like the last problem figure, or moving a sign the opposite way.')),
      tip: tx(en, 'चिन्ह एकेक, दिशा व किती जागा — दोन्ही मोजा.', 'One sign at a time: count both the direction and how many places.'),
    }),

    // ───────── सांकेतिक भाषा ─────────
    partCode: (q, en) => {
      const s = steps(q), common = N((s[0] || '').split(/→/).pop())[0], a = ansT(q), rev = a.split('').reverse().join('');
      const oRev = rev !== a && findOpt(q, rev), oCom = common !== undefined && wr(q).find(x => x[1].includes(String(common)));
      return {
        idea: tx(en, 'जोडशब्द तुकड्यांचा बनलेला असतो (चंद्र + पूर), आणि संकेत अंकांचा. जो तुकडा सगळ्या शब्दांत आहे, तोच अंक सगळ्या संकेतांत असतो — हे कुलूप उघडण्याची किल्ली.', 'The words are made of pieces, and the codes of digits. The piece in every word matches the digit in every code — that is the key to the lock.'),
        easy: tx(en, `सामाईक तुकड्याचा अंक (${common ?? '?'}) सापडला की प्रत्येक शब्दातला दुसरा अंक दुसऱ्या तुकड्याचा. विचारलेल्या शब्दाचे दोन अंक त्याच क्रमाने जोडा.`, `Once the common piece's digit (${common ?? '?'}) is found, the other digit of each code belongs to the other piece. Join the two digits of the asked word in the same order.`),
        trap: oRev ? tx(en, `पर्याय ${oRev[0]} (${oRev[1]}): अंक बरोबर, पण क्रम उलटा. शब्दात तुकडा जसा पुढे-मागे आहे तसाच अंकही (${a}).`, `Option ${oRev[0]} (${oRev[1]}): the right digits but in the wrong order. The digits follow the order of the pieces in the word (${a}).`)
          : oCom ? tx(en, `पर्याय ${oCom[0]} (${oCom[1]}) मध्ये ${common} आहे — तो सामाईक तुकड्याचा अंक, पण विचारलेल्या शब्दात तो तुकडा नाहीच.`, `Option ${oCom[0]} (${oCom[1]}) has ${common} — the common piece's digit, but the asked word does not have that piece at all.`)
            : tx(en, 'तुकडा आणि अंक जुळवताना क्रम विसरणे.', 'Forgetting the order while matching pieces and digits.'),
        tip: tx(en, 'आधी सामाईक तुकडा ↔ सामाईक अंक, मग बाकीचे.', 'First common piece ↔ common digit, then the rest.'),
      };
    },
    digitCode: (q, en) => {
      const s = steps(q), rn = (s[0] || '').replace(/^(नियम|Rule)\s*:\s*/, '').trim(), R = DR[rn];
      const ex = [...dg(q.question).matchAll(/(\d)(\d)(\d)\s*=\s*(\d+)/g)].map(m => [+m[1], +m[2], +m[3], +m[4]]);
      const ask = (dg(q.question).match(/(\d)(\d)(\d)\s*=\s*\?/) || []).slice(1).map(Number), a = +ansT(q);
      let own = null;
      if (R && ex.length && ask.length === 3 && ex.every(([x, y, z, v]) => R[0](x, y, z) === v) && R[0](...ask) === a)
        own = [tx(en, `नियम: ${rn}`, `Rule: ${rn}`), ...ex.map(([x, y, z, v]) => `${x}${y}${z}: ${R[1](x, y, z)} = ${v} ✔`), `${ask.join('')}: ${R[1](...ask)} = ${a}`];
      const w = ask.length === 3 ? wr(q).map(([k, v]) => [k, +v, Object.keys(DR).filter(x => /[a-z]/.test(x) === !!en).find(x => DR[x][0](...ask) === +v)]).find(x => x[2]) : null;
      const failEx = w && ex.find(([x, y, z, v]) => DR[w[2]][0](x, y, z) !== v);
      return {
        idea: tx(en, 'प्रत्येक तीन अंकी संख्या एका यंत्रात जाते आणि बाहेर एक संख्या येते. यंत्राचा नियम शोधायचा — आणि तो तिन्ही उदाहरणांना लागू पडायला हवा, एकालाच नाही.', 'Each 3-digit number goes into a machine and one number comes out. Find the machine\'s rule — it must work for all three examples, not just one.'),
        steps: own || undefined,
        easy: tx(en, 'नियम ओळखण्याची घाई करू नका: बेरीज, बेरीज × 2, पहिला × मधला + शेवटचा, पहिला × शेवटचा + मधला … एकेक पहिल्या उदाहरणावर लावा; बसला की दुसऱ्यावर तपासा.', 'Do not guess in a hurry: try the sum, the sum × 2, first × middle + last, first × last + middle … on the first example; when one fits, check it on the second.'),
        trap: w && failEx ? tx(en, `पर्याय ${w[0]} (${w[1]}) "${w[2]}" या नियमाने येतो. पण तो नियम ${failEx.slice(0, 3).join('')} ला लावला तर ${DR[w[2]][0](...failEx.slice(0, 3))} येतो, ${failEx[3]} नाही — म्हणून तो नियम चुकीचा.`, `Option ${w[0]} (${w[1]}) comes from the rule "${w[2]}". But that rule on ${failEx.slice(0, 3).join('')} gives ${DR[w[2]][0](...failEx.slice(0, 3))}, not ${failEx[3]} — so that rule is wrong.`)
          : tx(en, 'एकाच उदाहरणाला बसणारा नियम घेणे — दुसऱ्या उदाहरणावर तो मोडतो.', 'Taking a rule that fits only one example — it breaks on the next one.'),
        tip: tx(en, 'जो नियम तिन्ही उदाहरणांना बसतो तोच; मग विचारलेल्या संख्येला लावा.', 'Only the rule that fits all three; then apply it to the asked number.'),
      };
    },
    symTable: (q, en) => {
      const a = ansT(q), toMark = /चिन्हांत|in signs|symbols/i.test(q.question), rev = a.split(' ').reverse().join(' '), oRev = toMark && rev !== a && findOpt(q, rev);
      return {
        idea: tx(en, 'तक्ता म्हणजे गुप्त लिपीचा शब्दकोश: वरच्या ओळीत अक्षर, खाली त्याचं चिन्ह. शब्द लिहिताना अक्षरं क्रमाने एकेक चिन्हात बदलायची.', 'The table is the dictionary of a secret script: a letter on top, its sign below. To write a word, change its letters into signs one by one, in order.'),
        easy: toMark ? tx(en, 'सगळी चिन्हं जुळवायची गरज नाही: पहिलं आणि शेवटचं चिन्ह तपासलं की बहुतेक पर्याय बाद होतात.', 'No need to match every sign: checking the first and the last sign rules out most options.')
          : tx(en, 'चिन्हांवरून अक्षरं लिहा आणि तयार झालेला शब्द ओळखीचा आहे का ते पाहा — अर्थ असलेला शब्दच उत्तर.', 'Write the letters from the signs and see whether the word makes sense — the meaningful word is the answer.'),
        trap: oRev ? tx(en, `पर्याय ${oRev[0]} (${oRev[1]}): चिन्हं बरोबर, पण क्रम उलटा. शब्दातील अक्षरांचा क्रम चिन्हांतही तसाच राहतो.`, `Option ${oRev[0]} (${oRev[1]}): the right signs in the reversed order. The signs keep the letters' order.`)
          : tx(en, 'काना-मात्रेचं चिन्ह विसरणे किंवा दोन सारखी दिसणारी चिन्हं (● ○) गोंधळणे.', 'Forgetting the sign of a vowel mark, or mixing up two similar signs (● ○).'),
        tip: tx(en, 'कोड्याचा शब्द आधी ओळखा, मग चिन्हं — 2 प्रश्न एकाच तक्त्यावर, म्हणून तक्ता नीट वाचा.', 'Find the riddle word first, then the signs — two questions use one table, so read it carefully.'),
      };
    },
    code: (q, en) => {
      const W = (q.question.match(/\b[A-Z]{3,}\b/g) || []), a = ansT(q), isRev = /उलटा|reversed/i.test(steps(q).join(' '));
      const out = {
        idea: tx(en, 'अक्षरं सरकवणे म्हणजे वर्णमालेच्या शिडीवर प्रत्येक अक्षराने तेवढीच पावलं चढणे किंवा उतरणे. एक अक्षर किती सरकलं ते कळलं की सगळ्यांचा नियम कळला.', 'Shifting letters means every letter climbs or goes down the same number of steps on the alphabet ladder. Find how far one letter moved and you know the rule for all.'),
        easy: tx(en, 'पूर्ण शब्द बदलू नका: फक्त उत्तराचं पहिलं अक्षर काढा आणि त्या अक्षराने सुरू होणारा पर्याय शोधा.', 'Do not change the whole word: work out only the first letter of the answer and find the option starting with it.'),
        trap: tx(en, 'सरकण्याची दिशा उलटी घेणे (+2 ऐवजी −2), किंवा शब्द उलटा करायचा विसरणे.', 'Moving the wrong way (−2 instead of +2), or forgetting to reverse the word.'),
        tip: tx(en, 'पहिल्या जोडीत एकाच अक्षराचा बदल मोजा, तोच सगळ्यांना.', 'Measure one letter\'s change in the first pair, use it for all.'),
      };
      if (W.length >= 3) {
        const [w1, c1, w2] = W, k = isRev ? P(c1[0]) - P(w1[w1.length - 1]) : P(c1[0]) - P(w1[0]), kk = ((k % 26) + 26) % 26, kS = kk > 13 ? kk - 26 : kk;
        const first = LT(P(isRev ? w2[w2.length - 1] : w2[0]) + kS);
        if (first === a[0]) out.easy = tx(en, isRev ? `${w1} चे शेवटचे अक्षर ${w1[w1.length - 1]} → संकेताचे पहिले ${c1[0]} (${sg(kS)}), कारण शब्द उलटा होतो. म्हणून ${w2} चे शेवटचे ${w2[w2.length - 1]} ${sg(kS)} = ${first} — उत्तर ${first} ने सुरू होते.` : `${w1[0]} → ${c1[0]} म्हणजे ${sg(kS)}. म्हणून ${w2[0]} ${sg(kS)} = ${first} — फक्त ${first} ने सुरू होणारे पर्याय पाहा.`,
          isRev ? `The last letter of ${w1}, ${w1[w1.length - 1]}, became the first letter of the code, ${c1[0]} (${sg(kS)}), because the word is reversed. So the last letter of ${w2}, ${w2[w2.length - 1]} ${sg(kS)} = ${first} — the answer starts with ${first}.` : `${w1[0]} → ${c1[0]} means ${sg(kS)}. So ${w2[0]} ${sg(kS)} = ${first} — look only at options starting with ${first}.`);
        const sh = (w, d) => w.split('').map(c => LT(P(c) + d)).join(''), cand = isRev ? [[sh(w2, kS), tx(en, 'अक्षरं बरोबर सरकवली, पण शब्द उलटा करायचा राहिला', 'the letters are shifted right, but the word was not reversed')]] : [[sh(w2, -kS), tx(en, `उलट्या दिशेने सरकवले (${sg(-kS)})`, `shifted the other way (${sg(-kS)})`)], [sh(w2, kS).split('').reverse().join(''), tx(en, 'शब्द विनाकारण उलटा केला', 'the word was reversed for no reason')], [sh(w2, kS + (kS > 0 ? 1 : -1)), tx(en, 'एक पाऊल जास्त सरकवले', 'shifted one step too many')], [sh(w2, kS - (kS > 0 ? 1 : -1)), tx(en, 'एक पाऊल कमी सरकवले', 'shifted one step too few')]];
        const hit = cand.map(([v, why]) => [findOpt(q, v), why]).find(x => x[0]);
        if (hit) out.trap = tx(en, `पर्याय ${hit[0][0]} (${hit[0][1]}): ${hit[1]}. ${w1} → ${c1} पुन्हा पाहा.`, `Option ${hit[0][0]} (${hit[0][1]}): ${hit[1]}. Look at ${w1} → ${c1} again.`);
      }
      return out;
    },
    numCode: (q, en) => {
      const W = (q.question.match(/\b[A-Z]{2,}\b/g) || []), w2 = W[1], rev = /उलट क्रमांक|reverse number/i.test(steps(q).join(' '));
      const out = {
        idea: tx(en, 'इथे प्रत्येक अक्षराला त्याचा वर्णमालेतला क्रमांक मिळतो — जसा वर्गात प्रत्येकाला हजेरी क्रमांक. शब्दाचा संकेत म्हणजे क्रमांक शेजारी-शेजारी लिहिणे.', 'Here every letter gets its number in the alphabet — like each child\'s roll number in class. A word\'s code is the numbers written side by side.'),
        easy: tx(en, 'EJOTY (5, 10, 15, 20, 25) वरून क्रमांक लगेच: उदा. H = J − 2 = 8. उलट क्रमांक हवा असेल तर 27 − क्रमांक.', 'Use EJOTY (5, 10, 15, 20, 25) for quick numbers: e.g. H = J − 2 = 8. For the reverse number, 27 − number.'),
        trap: tx(en, 'एक क्रमांक पुढे-मागे घेणे (H = 9) किंवा उलट क्रमांकाचा नियम विसरणे.', 'Taking a number one off (H = 9) or forgetting the reverse-number rule.'),
        tip: tx(en, 'पहिल्या उदाहरणावर A=1 किंवा Z=1 कोणता नियम ते ठरवा, मग लिहा.', 'Decide from the first example whether A=1 or Z=1, then write.'),
      };
      if (w2 && /^[A-Z]+$/.test(w2)) {
        const enc = (w, k = 0, r = rev) => w.split('').map(c => (r ? 27 - P(c) : P(c)) + k).join('');
        const cand = [[enc(w2, 0, !rev), rev ? tx(en, 'साधे क्रमांक (A=1) घेतले, पण इथे उलट क्रमांक (Z=1) आहेत', 'used plain numbers (A=1), but here the numbers are reversed (Z=1)') : tx(en, 'उलट क्रमांक (27 − n) घेतले, पण इथे साधे क्रमांक आहेत', 'used reverse numbers (27 − n), but here they are plain')],
          [enc(w2.split('').reverse().join('')), tx(en, 'अक्षरांचा क्रम उलटा केला', 'the letters were taken in reverse order')], [enc(w2, 1), tx(en, 'प्रत्येक क्रमांक 1 ने जास्त', 'every number is 1 too big')], [enc(w2, -1), tx(en, 'प्रत्येक क्रमांक 1 ने कमी', 'every number is 1 too small')]];
        const hit = cand.map(([v, w]) => [findOpt(q, v), w]).find(x => x[0]);
        if (hit) out.trap = tx(en, `पर्याय ${hit[0][0]} (${hit[0][1]}): ${hit[1]}. ${w2} → ${w2.split('').map(c => `${c}=${rev ? 27 - P(c) : P(c)}`).join(', ')}.`, `Option ${hit[0][0]} (${hit[0][1]}): ${hit[1]}. ${w2} → ${w2.split('').map(c => `${c}=${rev ? 27 - P(c) : P(c)}`).join(', ')}.`);
      }
      return out;
    },
    naming: (q, en) => {
      const s = steps(q), real = ((s[0] || '').split('=').pop() || '').trim(), oReal = findOpt(q, real);
      return {
        idea: tx(en, 'हा नावांचा खेळ आहे: प्राणी तेच, फक्त त्यांना हाक मारायचं नाव बदललं. गाय हंबरतच राहते — फक्त आपण तिला दुसऱ्या नावाने बोलवतो.', 'This is a game of names: the animals stay the same, only what we call them changes. A cow still moos — we just call it by another name.'),
        easy: tx(en, 'दोन पायऱ्या: (1) खरा प्राणी कोणता? (2) त्या प्राण्याला काय म्हटले? — दुसऱ्या पायरीचं नावच उत्तर.', 'Two steps: (1) which is the real animal? (2) what is that animal called? — the name from step 2 is the answer.'),
        trap: oReal ? tx(en, `पर्याय ${oReal[0]} (${oReal[1]}) हा खरा प्राणी आहे — पण प्रश्न विचारतो "त्याला कोणत्या नावाने म्हणावे". "${oReal[1]}" या प्राण्याला दिलेलं नाव शोधा → ${ansT(q)}.`, `Option ${oReal[0]} (${oReal[1]}) is the real animal — but the question asks what it is CALLED. Find the name given to ${oReal[1]} → ${ansT(q)}.`)
          : tx(en, 'खरा प्राणीच उत्तर म्हणून निवडणे.', 'Choosing the real animal as the answer.'),
        tip: tx(en, 'साखळीत खऱ्या प्राण्याच्या नावावर बोट ठेवा, त्याच्या लगेच पुढचं नाव उत्तर.', 'Put your finger on the real animal in the chain; the name right after it is the answer.'),
      };
    },

    // ───────── दिशा, क्रम व बैठक व्यवस्था ─────────
    compare2: (q, en) => {
      const o = ((steps(q)[0] || '').split(':').pop() || '').split('>').map(x => x.trim()).filter(Boolean), tall = /उंच कोण|tallest/i.test(q.question);
      const wrongPick = o.length === 4 ? (tall ? o[1] : o[2]) : null, wo = wrongPick && findOpt(q, wrongPick);
      return {
        idea: tx(en, 'सगळ्यांना उंचीच्या जिन्यावर उभं करा: उंच वर, ठेंगणा खाली. "पण … पेक्षा उंच नाही" म्हणजे ती त्या व्यक्तीच्या खालच्या पायरीवर.', 'Stand everyone on a staircase of height: tallest on top, shortest below. "But not taller than …" means she stands on a step below that person.'),
        easy: tx(en, 'सर्वांत उंच = जी कधीच "…पेक्षा ठेंगणी" ठरत नाही; सर्वांत ठेंगणी = जिच्यापेक्षा कोणीच ठेंगणं नाही. फक्त तेवढं शोधा.', 'Tallest = the one who is never shorter than anyone; shortest = the one nobody is shorter than. Look only for that.'),
        trap: wo ? tx(en, `पर्याय ${wo[0]} (${wo[1]}): वाक्यात ती "…पेक्षा उंच" आहे, म्हणून मोहात पाडते. पण क्रम ${o.join(' > ')} — ${tall ? `${o[0]} तिच्याहून उंच` : `${o[3]} तिच्याहून ठेंगणी`}.`, `Option ${wo[0]} (${wo[1]}): a sentence says she is "taller than …", so she tempts you. But the order is ${o.join(' > ')} — ${tall ? `${o[0]} is taller than her` : `${o[3]} is shorter than her`}.`)
          : tx(en, '"पण … पेक्षा उंच नाही" हा भाग सोडून देणे.', 'Skipping the part "but not taller than …".'),
        tip: tx(en, 'नावं उभ्या रेघेवर लिहा आणि प्रत्येक वाक्याने जागा ठरवा.', 'Write the names on an up-down line and place them sentence by sentence.'),
      };
    },
    poles: (q, en) => {
      const n = N(q.question), d = n[1], a = N(ansT(q))[0], o = d && isFinite(a) ? wr(q).find(x => N(x[1])[0] === a + d) : null;
      return {
        idea: tx(en, 'हाताची 5 बोटं पाहा: बोटं 5, पण त्यांच्यामधल्या फटी 4. खांब म्हणजे बोटं, अंतर म्हणजे फटी — म्हणून खांब n असतील तर अंतरे n − 1.', 'Look at your 5 fingers: 5 fingers but 4 gaps between them. Poles are the fingers, distances are the gaps — so n poles have n − 1 gaps.'),
        easy: tx(en, 'छोटं चित्र काढा: 3 खांब | — | — | म्हणजे 2 अंतरे. मग फक्त गुणाकार.', 'Draw a tiny picture: 3 poles | — | — | means 2 gaps. Then just multiply.'),
        trap: o ? tx(en, `पर्याय ${o[0]} (${o[1]}): खांब मोजले, अंतरे नाही — एक अंतर (${d}) जास्त धरले.`, `Option ${o[0]} (${o[1]}): the poles were counted, not the gaps — one gap (${d}) too many.`)
          : tx(en, 'खांबांची संख्या × अंतर करणे — एक अंतर जास्त येतं.', 'Doing number of poles × distance — one gap too many.'),
        tip: tx(en, 'नेहमी आधी "किती फटी?" विचारा.', 'Always ask first: "how many gaps?"'),
      };
    },
    direction: (q, en) => {
      const Q = dg(q.question), D = en ? DIRE : DIRM, s = D.findIndex(d => Q.includes(en ? `facing ${d}.` : `${d} दिशेकडे`));
      const turns = [];
      if (en) { for (const m of Q.matchAll(/through (a right angle|135°) to the (right|left)/g)) turns.push({ r: m[2] === 'right', d: m[1] === '135°' ? 3 : 2 }); const k = /twice/.test(Q) ? 2 : /three times/.test(Q) ? 3 : 1; if (turns.length === 1 && k > 1) for (let i = 1; i < k; i++) turns.push({ ...turns[0] }); }
      else { for (const m of Q.matchAll(/(उजवीकडे|डावीकडे) (काटकोनात|135 अंशात)/g)) turns.push({ r: m[1] === 'उजवीकडे', d: m[2] === 'काटकोनात' ? 2 : 3 }); const k = /दोन वेळा/.test(Q) ? 2 : /तीन वेळा/.test(Q) ? 3 : 1; if (turns.length === 1 && k > 1) for (let i = 1; i < k; i++) turns.push({ ...turns[0] }); }
      const hand = /उजव्या हाताकडे|right hand/i.test(Q), a = ansT(q);
      let own, f = s, mir = s;
      if (s >= 0 && turns.length) {
        own = [tx(en, `सुरुवात: तोंड ${D[s]} कडे. उजवीकडे वळणे = घड्याळाच्या दिशेने, डावीकडे = उलट; 90° = 2 घरं, 135° = 3 घरं (8 दिशांच्या चक्रात).`, `Start: facing ${D[s]}. Turning right = clockwise, left = anticlockwise; 90° = 2 places, 135° = 3 places (on the 8-direction wheel).`)];
        for (const tn of turns) { const g = ((f + (tn.r ? 1 : -1) * tn.d) % 8 + 8) % 8; own.push(tx(en, `${D[f]} → ${tn.r ? 'उजवीकडे' : 'डावीकडे'} ${tn.d === 2 ? '90°' : '135°'} → ${D[g]}`, `${D[f]} → ${tn.d === 2 ? '90°' : '135°'} ${tn.r ? 'right' : 'left'} → ${D[g]}`)); f = g; mir = ((mir + (tn.r ? -1 : 1) * tn.d) % 8 + 8) % 8; }
        const fin = hand ? (f + 2) % 8 : f;
        if (hand) own.push(tx(en, `आता तोंड ${D[f]} कडे; उजवा हात तोंडाच्या 90° उजवीकडे → ${D[fin]}.`, `Now he faces ${D[f]}; the right hand is 90° to the right of the face → ${D[fin]}.`));
        if (D[fin] !== a) own = undefined;
      }
      const oFace = hand && own && findOpt(q, D[f]), mirF = hand ? (mir + 2) % 8 : mir, oMir = own && mirF !== D.indexOf(a) && findOpt(q, D[mirF]);
      return {
        idea: tx(en, 'वर्गात उभे राहून करून पाहा: फळ्याकडे तोंड = उत्तर मानलं तर उजवा हात पूर्व, डावा पश्चिम, पाठ दक्षिण. उजवीकडे वळणं म्हणजे घड्याळाचे काटे फिरतात त्याच दिशेने.', 'Try it standing in class: if you face the board = North, your right hand is East, left is West, back is South. Turning right is the way a clock\'s hands move.'),
        steps: own,
        easy: tx(en, 'कागदावर + काढा, वर उ (N). प्रत्येक वळणाला पेन्सिलचं टोक फिरवा — डोक्यात फिरवण्यापेक्षा कागदावर चूक होत नाही.', 'Draw a + on paper, N on top. Turn your pencil tip for each turn — on paper there are no slips, unlike in the head.'),
        trap: oFace ? tx(en, `पर्याय ${oFace[0]} (${oFace[1]}) ही त्याच्या तोंडाची दिशा आहे — पण प्रश्न उजव्या हाताची दिशा विचारतो: तोंडापासून आणखी 90° उजवीकडे.`, `Option ${oFace[0]} (${oFace[1]}) is the direction he faces — but the question asks his right hand: 90° more to the right of the face.`)
          : oMir ? tx(en, `पर्याय ${oMir[0]} (${oMir[1]}) डावे-उजवे उलट केल्यावर येतो. डावीकडे वळणे = घड्याळाच्या उलट दिशेने, हे पक्कं ठेवा.`, `Option ${oMir[0]} (${oMir[1]}) comes from mixing up left and right. Turning left = anticlockwise — keep that firm.`)
            : tx(en, 'डावे-उजवे उलट घेणे, किंवा तोंडाची दिशा आणि हाताची दिशा गोंधळणे.', 'Mixing up left and right, or the direction of the face with that of the hand.'),
        tip: tx(en, 'प्रत्येक वळणानंतर नवी दिशा लिहा — शेवटी प्रश्न पुन्हा वाचा (तोंड की हात?).', 'Write the new direction after each turn — at the end read the question again (face or hand?).'),
      };
    },
    distance: (q, en) => {
      const n = N(q.question), sum = n.reduce((x, y) => x + y, 0), o = wr(q).find(x => N(x[1])[0] === sum);
      return {
        idea: tx(en, 'चार पावलं पुढे आणि चार पावलं मागे गेलात तर जागेवरच! उलट दिशांची अंतरं एकमेकांना रद्द करतात; उरलेलं अंतरच मूळ जागेपासूनचं अंतर.', 'Four steps forward and four back — you are where you started! Distances in opposite directions cancel; what is left is the distance from the start.'),
        easy: tx(en, 'दोन हिशेब वेगळे: उत्तर-दक्षिण एक, पूर्व-पश्चिम दुसरा. प्रत्येकात मोठ्यातून लहान वजा करा.', 'Two separate sums: North-South one, East-West the other. In each, take the smaller from the bigger.'),
        trap: o ? tx(en, `पर्याय ${o[0]} (${o[1]}): सगळी अंतरं मिळवली — ते एकूण चाललेलं अंतर आहे, मूळ ठिकाणापासूनचं नाही.`, `Option ${o[0]} (${o[1]}): all distances added — that is how far he walked, not how far he is from the start.`)
          : tx(en, 'सगळी अंतरं मिळवणे — चाललेलं अंतर आणि मूळ जागेपासूनचं अंतर वेगळं.', 'Adding all the distances — distance walked and distance from the start are different.'),
        tip: tx(en, 'छोटा नकाशा काढा: बाणाने प्रत्येक प्रवास.', 'Draw a small map: one arrow for each walk.'),
      };
    },
    rank: (q, en) => {
      const a = +ansT(q), tot = /एकूण किती|How many children/i.test(q.question) && !/मागून कितवा|from the back\?/i.test(q.question);
      const o1 = findOpt(q, a + 1), o0 = findOpt(q, a - 1);
      return {
        idea: tx(en, 'रांगेत तुम्ही स्वतः पुढून मोजताना एकदा आणि मागून मोजताना पुन्हा एकदा मोजले जाता. म्हणून एकूण = पुढून + मागून − 1.', 'In a line you are counted once from the front and once again from the back. So total = from front + from back − 1.'),
        easy: tx(en, 'छोट्या उदाहरणाने तपासा: 3 मुलांच्या रांगेत मधला पुढून 2 रा, मागून 2 रा → 2 + 2 − 1 = 3 ✔.', 'Check with a tiny line: in 3 children the middle one is 2nd from front and 2nd from back → 2 + 2 − 1 = 3 ✔.'),
        trap: tot && o1 ? tx(en, `पर्याय ${o1[0]} (${o1[1]}): ${q.question.match(/\d+/g)?.slice(0, 2).join(' + ') || ''} एवढंच केलं — तो मुलगा दोनदा मोजला गेला; 1 वजा करा.`, `Option ${o1[0]} (${o1[1]}): only added the two places — that child was counted twice; take away 1.`)
          : !tot && o0 ? tx(en, `पर्याय ${o0[0]} (${o0[1]}): एकूणमधून पुढचा क्रमांक वजा केला पण + 1 विसरले. मागून क्रमांक = एकूण − पुढून + 1.`, `Option ${o0[0]} (${o0[1]}): took the front place from the total but forgot + 1. From the back = total − from front + 1.`)
            : tx(en, '− 1 किंवा + 1 विसरणे — हीच या प्रश्नातली एकमेव चूक.', 'Forgetting the − 1 or the + 1 — the one mistake in this question.'),
        tip: tx(en, 'सूत्र लिहा आणि छोट्या उदाहरणाने तपासा — 10 सेकंद.', 'Write the formula and test it on a tiny line — 10 seconds.'),
      };
    },
    compare: (q, en) => {
      const o = ((steps(q)[0] || '').split(':').pop() || '').split('>').map(x => x.trim()).filter(Boolean), tall = /उंच कोण|tallest/i.test(q.question);
      const near = o.length === 4 ? (tall ? o[1] : o[2]) : null, wo = near && findOpt(q, near);
      return {
        idea: tx(en, 'प्रत्येक वाक्य दोघांची तुलना करतं. सगळी वाक्यं जोडली की एक रांग तयार होते — उंच ते ठेंगणा.', 'Each sentence compares two people. Join all the sentences and one line forms — tall to short.'),
        easy: tx(en, 'सर्वांत उंच शोधायचा असेल तर: जो कोणत्याही वाक्यात "…पेक्षा ठेंगणा" येत नाही तोच.', 'For the tallest: the one who never appears as shorter in any sentence.'),
        trap: wo ? tx(en, `पर्याय ${wo[0]} (${wo[1]}): एका वाक्यात तो ${tall ? 'उंच' : 'ठेंगणा'} दिसतो, पण पूर्ण क्रम ${o.join(' > ')} — ${tall ? `${o[0]} त्याच्याहून उंच` : `${o[3]} त्याच्याहून ठेंगणा`}.`, `Option ${wo[0]} (${wo[1]}): one sentence makes him look ${tall ? 'tall' : 'short'}, but the full order is ${o.join(' > ')} — ${tall ? `${o[0]} is taller than him` : `${o[3]} is shorter than him`}.`)
          : tx(en, 'एकाच वाक्यावरून उत्तर ठरवणे.', 'Deciding from a single sentence.'),
        tip: tx(en, 'नावांची एक रेघ: प्रत्येक वाक्याने जागा पक्की करा.', 'One line of names: fix each place sentence by sentence.'),
      };
    },
    seating: (q, en) => {
      const row = ((steps(q).find(x => /रांग:|Row:/.test(x)) || '').split(':').pop() || '').split(/\s+[–-]\s+/).map(x => x.trim()).filter(Boolean), a = ansT(q);
      const rightEnd = /उजव्या टोकाला|right end/i.test(q.question), other = row.length && rightEnd ? row[0] : null, oo = other && other !== a && findOpt(q, other);
      return {
        idea: tx(en, 'सगळे उत्तरेकडे तोंड करून बसले म्हणजे त्यांचा डावा-उजवा आणि तुमचा डावा-उजवा सारखाच (तुम्हीही त्यांच्या मागे उभे राहून पाहताय असं समजा). आधी पक्की माहिती, मग बाकीचे.', 'All face North, so their left and right are the same as yours (imagine standing behind them). First the sure clues, then the rest.'),
        easy: tx(en, `रिकाम्या जागा काढा (${row.length ? row.map(() => '_').join(' ') : '_ _ _ _'}) आणि "टोकाला", "लगेच डावीकडे" अशी पक्की माहिती आधी भरा; "कुठेतरी" वाली माहिती शेवटी.`, `Draw the blanks (${row.length ? row.map(() => '_').join(' ') : '_ _ _ _'}) and fill the sure clues ("at an end", "just left of") first; the "somewhere" clues last.`),
        trap: oo ? tx(en, `पर्याय ${oo[0]} (${oo[1]}) डाव्या टोकाला आहे — डावं-उजवं उलट घेतलं तर तो उत्तर वाटतो. रांग: ${row.join(' – ')}.`, `Option ${oo[0]} (${oo[1]}) is at the left end — swap left and right and he looks like the answer. Row: ${row.join(' – ')}.`)
          : tx(en, '"लगेच डावीकडे" आणि "डावीकडे (कुठेतरी)" यांना एकच समजणे.', 'Treating "just to the left" and "somewhere to the left" as the same.'),
        tip: tx(en, 'रांग पूर्ण लिहूनच उत्तर द्या, आणि प्रत्येक अट एकदा तपासा.', 'Answer only after writing the full row, and check each clue once.'),
      };
    },

    // ───────── नातेसंबंध ─────────
    relation: (q, en) => {
      const a = ansT(q), D = en ? RELE : RELM, key = x => (en ? x.toLowerCase() : x);
      const G = [['पुतण्या', 'भाचा'], ['पुतणी', 'भाची'], ['काका', 'मामा', 'वडील'], ['आत्या', 'मावशी'], ['काकू', 'मामी', 'मावशी', 'आत्या'], ['चुलतबहीण', 'मामेबहीण', 'आतेबहीण', 'मावसबहीण'], ['चुलतभाऊ', 'मामेभाऊ', 'आतेभाऊ', 'मावसभाऊ'], ['आजी', 'आजोबा'], ['आजोबा', 'पणजोबा', 'वडील'],
        ['nephew', 'niece', 'cousin', 'son'], ['uncle', 'father', 'grandfather'], ['aunt', 'mother', 'grandmother'], ['grandfather', 'great-grandfather', 'father'], ['cousin', 'brother', 'sister']].filter(g => g.includes(key(a)));
      const cands = wr(q).filter(x => D[key(x[1])]), same = cands.find(x => G.some(g => g.includes(key(x[1])))) || cands.find(x => !en && a.length > 3 && x[1].slice(-3) === a.slice(-3)) || cands[0];
      return {
        idea: tx(en, 'नातं म्हणजे घराचं झाड: वर आजी-आजोबा, मध्ये आई-वडील व काका-मामा, खाली आपण व भावंडं. वडिलांच्या बाजूची नाती (काका, आत्या) आणि आईच्या बाजूची (मामा, मावशी) वेगळी.', 'Relations are a family tree: grandparents on top, parents and uncles/aunts in the middle, you and your cousins below. Father\'s side and mother\'s side are different branches.'),
        easy: tx(en, 'नातं शेवटून मागे मोठ्याने म्हणा: "वडिलांची बहीण = आत्या, आत्याची मुलगी = आतेबहीण". प्रत्येक पायरीत एकच नातं.', 'Say the relation aloud step by step: "father\'s sister = aunt, aunt\'s daughter = cousin". One relation per step.'),
        trap: same ? tx(en, `पर्याय ${same[0]} (${same[1]}) म्हणजे ${D[key(same[1])]} — प्रश्नातलं नातं तसं नाही. ${a} हेच बसतं.`, `Option ${same[0]} (${same[1]}) means ${D[key(same[1])]} — the relation in the question is not that. ${a} is the one that fits.`)
          : tx(en, 'आईच्या बाजूचं आणि वडिलांच्या बाजूचं नातं गोंधळणे (मामा ↔ काका, मावशी ↔ आत्या).', 'Mixing up the mother\'s and father\'s side (mama ↔ kaka, mavshi ↔ atya).'),
        tip: tx(en, 'छोटं झाड काढा: पुरुष □, स्त्री ○ — 15 सेकंदात उत्तर.', 'Draw a small tree: male □, female ○ — answer in 15 seconds.'),
      };
    },

    // ───────── दिनदर्शिका व वय (festDay, calendar → teach4.js) ─────────
    age: (q, en) => {
      const s = steps(q).join(' '), inner = uniq(N(s)), A0 = N(ansT(q))[0], o = wr(q).find(x => inner.includes(N(x[1])[0]) && N(x[1])[0] !== A0);
      const rt = dg(q.question).match(/(\d+):(\d+)/), tot = rt && N(dg(q.question).slice(rt.index + rt[0].length))[0], u = rt && tot / (+rt[1] + +rt[2]);
      const oth = rt && Number.isInteger(u) ? (A0 === +rt[2] * u ? +rt[1] * u : A0 === +rt[1] * u ? +rt[2] * u : null) : null, oO = oth !== null && wr(q).find(x => N(x[1])[0] === oth);
      return {
        idea: tx(en, 'वाढदिवस सगळ्यांचा एकाच वेळी येतो: आई आणि मुलगा दोघंही दरवर्षी 1 वर्षाने मोठे होतात, म्हणून दोघांच्या वयांतला फरक कधीच बदलत नाही.', 'Birthdays come for everyone together: mother and son both grow 1 year older every year, so the difference of their ages never changes.'),
        easy: tx(en, 'पर्याय उलट तपासा: एक पर्याय उत्तर मानून प्रश्नातल्या सगळ्या अटी पडताळा — जो सगळ्या अटी पाळतो तोच.', 'Check the options backwards: take one as the answer and test every condition of the question — the one that passes all is right.'),
        trap: oO ? tx(en, `पर्याय ${oO[0]} (${oO[1]}) हे दुसऱ्या व्यक्तीचे वय आहे (${oth / u} भाग × ${u}). प्रश्न कोणाचे वय विचारतो ते पुन्हा वाचा — त्याचे ${A0 / u} भाग.`, `Option ${oO[0]} (${oO[1]}) is the other person's age (${oth / u} parts × ${u}). Read again whose age is asked — his ${A0 / u} parts.`)
          : o ? tx(en, `पर्याय ${o[0]} (${o[1]}) हा मधल्या पायरीचा आकडा आहे — तिथेच थांबलात तर तो येतो. प्रश्न कोणत्या वेळचं (आज / पूर्वी / नंतर) वय विचारतो ते पुन्हा वाचा.`, `Option ${o[0]} (${o[1]}) is a number from a middle step — stop there and you get it. Read again which time (today / before / after) the question asks about.`)
          : tx(en, 'आजचं वय आणि काही वर्षांपूर्वीचं / नंतरचं वय गोंधळणे.', 'Mixing up today\'s age with the age some years before or after.'),
        tip: tx(en, 'वेळेची रेघ काढा: पूर्वी — आज — नंतर, आणि प्रत्येक वय त्यावर लिहा.', 'Draw a time line: before — today — after, and write each age on it.'),
      };
    },
    ageSum: (q, en) => {
      const n = N(q.question), [y, S, z] = n, k = N((steps(q)[1] || ''))[0], a = N(ansT(q))[0];
      const o1 = isFinite(y + S + z) ? wr(q).find(x => N(x[1])[0] === S + y + z) : null, o2 = k ? wr(q).find(x => N(x[1])[0] === S + k * z) : null;
      return {
        idea: tx(en, 'प्रत्येक वर्षी प्रत्येकाचं वय 1 ने वाढतं. म्हणून 4 जणांच्या वयांची बेरीज दरवर्षी 4 ने वाढते — माणसं जितकी, तितकी वाढ.', 'Every year each person gets 1 year older. So the sum of 4 people\'s ages grows by 4 every year — as many people, so much growth.'),
        easy: k ? tx(en, `एकूण वर्षे ${y} + ${z} = ${y + z}; ${k} जण → ${k} × ${y + z} = ${k * (y + z)} वाढ. ${S} + ${k * (y + z)} = ${a}.`, `Total years ${y} + ${z} = ${y + z}; ${k} people → ${k} × ${y + z} = ${k * (y + z)} more. ${S} + ${k * (y + z)} = ${a}.`) : '',
        trap: o1 ? tx(en, `पर्याय ${o1[0]} (${o1[1]}): वर्षे एकदाच मिळवली (${S} + ${y + z}) — पण प्रत्येक जणाचं वय वाढतं, म्हणून ${k || 'जण'} पट.`, `Option ${o1[0]} (${o1[1]}): the years were added only once (${S} + ${y + z}) — but every person grows older, so ${k || 'that many'} times.`)
          : o2 ? tx(en, `पर्याय ${o2[0]} (${o2[1]}): फक्त पुढची ${z} वर्षे धरली; बेरीज ${y} वर्षांपूर्वीची होती, ती वर्षेही मिळवायची.`, `Option ${o2[0]} (${o2[1]}): only the next ${z} years were counted; the sum was from ${y} years ago, add those years too.`)
            : tx(en, 'वाढ एकदाच मिळवणे — प्रत्येक माणसासाठी मिळवायची असते.', 'Adding the growth once — it must be added for each person.'),
        tip: tx(en, 'माणसं × एकूण वर्षे — एकाच ओळीत.', 'People × total years — in one line.'),
      };
    },

    // ───────── अक्षर-अंक मोजणी ─────────
    poemCount: (q, en) => {
      const kind = /अक्षरी|letter words/i.test(q.question) ? 'len' : /किती वेळा|how many times/i.test(q.question) ? 'times' : 'start';
      return {
        idea: kind === 'len' ? tx(en, 'अक्षर म्हणजे एका दमात उच्चारलेला भाग: "पा-णी" = 2 अक्षरे. काना, मात्रा, अनुस्वार वेगळं अक्षर नाही, आणि जोडाक्षर (क्ष, च्छ) एकच अक्षर.', 'A syllable is one beat of the voice: "wa-ter" = 2. Count beats, not letters.')
          : tx(en, 'कविता ओळीने ओळ, शब्दाने शब्द वाचायची — जसं रांगेतली मुलं एकेक मोजतो. नजर उड्या मारू लागली की शब्द सुटतात.', 'Read the poem line by line, word by word — like counting children in a line one by one. When the eyes jump, words get missed.'),
        easy: tx(en, 'पेन्सिलने प्रत्येक बसणाऱ्या शब्दावर हलकी खूण करा, मग खुणा मोजा — पुन्हा मोजायची वेळ आली तरी खुणा तयार.', 'Put a light pencil tick on every word that fits, then count the ticks — if you recount, the ticks are ready.'),
        trap: kind === 'len' ? tx(en, 'जोडाक्षर दोन अक्षरं मोजणे (स्वच्छ = 2 अक्षरे, 3 नाही), किंवा पुन्हा आलेला शब्द दुसऱ्यांदा न मोजणे.', 'Counting a joined letter as two, or not counting a repeated word again.')
          : kind === 'times' ? tx(en, 'एकाच ओळीत दोनदा आलेला शब्द एकदाच मोजणे, किंवा त्या शब्दाचा भाग असलेला मोठा शब्द (उदा. "हसत" मध्ये "हस") मोजणे.', 'Counting a word that comes twice in one line only once, or counting a longer word that merely contains it.')
            : tx(en, 'शब्दाच्या मधलं अक्षर पाहणे — फक्त पहिलं अक्षर पाहायचं.', 'Looking at a letter inside the word — only the first letter counts.'),
        tip: tx(en, 'खुणा करत मोजा आणि मग एकदा पुन्हा तपासा — पर्याय फक्त 1 ने वेगळे असतात.', 'Count with ticks and check once more — the options differ by just 1.'),
      };
    },
    alphaWord: (q, en) => {
      const Q = dg(q.question), cl = en ? [...Q.matchAll(/(\d+)(?:st|nd|rd|th) from the (left|right)/g)].map(m => [+m[1], m[2] === 'right'])
        : [...Q.matchAll(/(डावीकडून|उजवीकडून) (\d+) वे/g)].map(m => [+m[2], m[1] === 'उजवीकडून']);
      const lines = cl.map(([n, r]) => r ? tx(en, `उजवीकडून ${n} वे = डावीकडून ${27 - n} वे = ${AB[26 - n]}`, `${ordE(n)} from the right = ${ordE(27 - n)} from the left = ${AB[26 - n]}`) : tx(en, `डावीकडून ${n} वे = ${AB[n - 1]}`, `${ordE(n)} from the left = ${AB[n - 1]}`));
      const bad = cl.find(([, r]) => r), o = bad && findOpt(q, AB[bad[0] - 1]);
      return {
        idea: tx(en, 'वर्णमाला दोन्ही बाजूंनी मोजता येते, जशी जिना वरून किंवा खालून. उजवीकडून n वे अक्षर = डावीकडून (27 − n) वे — कारण दोन्ही मोजण्या मिळून 27 होतात.', 'The alphabet can be counted from both ends, like a staircase from the top or the bottom. n-th from the right = (27 − n)-th from the left — the two counts always add up to 27.'),
        easy: lines.length ? `${lines.join('; ')}. ${tx(en, 'अक्षरं जोडून ओळखीचा प्राणी शोधा.', 'Join them and find the familiar animal.')}` : '',
        trap: o ? tx(en, `पर्याय ${o[0]} (${o[1]}): उजवीकडून ${bad[0]} वे अक्षर डावीकडून ${bad[0]} वे म्हणून घेतलं. उजवीकडून मोजताना 27 − ${bad[0]} = ${27 - bad[0]} वापरा.`, `Option ${o[0]} (${o[1]}): the ${ordE(bad[0])} from the right was taken as the ${ordE(bad[0])} from the left. From the right, use 27 − ${bad[0]} = ${27 - bad[0]}.`)
          : tx(en, 'उजवीकडून मोजायचं असताना डावीकडून मोजणे.', 'Counting from the left when the clue says from the right.'),
        tip: tx(en, 'चारही अक्षरं आधी लिहा; शब्द अर्थपूर्ण झाला तरच उत्तर पक्कं.', 'Write all four letters first; the answer is sure only when the word makes sense.'),
      };
    },
    letterFreq: (q, en) => {
      const cnt = {}; for (const m of (steps(q)[0] || '').matchAll(/([^\s:,]+):\s*(\d+)/g)) cnt[m[1]] = +m[2];
      const close = wr(q).map(([k, v]) => [k, v, v.split(/\s*-\s*/)]).filter(x => x[2].length === 2 && x[2].every(c => cnt[c] !== undefined)).sort((x, y) => Math.abs(cnt[x[2][0]] - cnt[x[2][1]]) - Math.abs(cnt[y[2][0]] - cnt[y[2][1]]))[0];
      return {
        idea: tx(en, 'वर्गात कोणाकडे किती पेन्सिली आहेत ते मोजायचं — तसं प्रत्येक अक्षर किती वेळा आलं ते वेगवेगळं मोजायचं आणि सारखी संख्या असलेली जोडी शोधायची.', 'Like counting how many pencils each child has — count how many times each letter comes, separately, and find the pair with equal counts.'),
        easy: tx(en, 'प्रत्येक अक्षरासाठी खाली खुणांची ओळ (|||) काढा; एकदा वाचून सगळ्या खुणा होतात.', 'Make a row of tally marks (|||) under each letter; one reading fills all the marks.'),
        trap: close ? tx(en, `पर्याय ${close[0]} (${close[1]}): ${close[2][0]} ${cnt[close[2][0]]} वेळा आणि ${close[2][1]} ${cnt[close[2][1]]} वेळा — जवळ, पण सारखे नाहीत. घाईत एक अक्षर सुटलं की हाच पर्याय बरोबर वाटतो.`, `Option ${close[0]} (${close[1]}): ${close[2][0]} comes ${cnt[close[2][0]]} times and ${close[2][1]} ${cnt[close[2][1]]} times — close, but not equal. Miss one letter in a hurry and this option looks right.`)
          : tx(en, 'मोजताना एखादं अक्षर सुटणे किंवा दोनदा मोजणे.', 'Missing a letter or counting one twice.'),
        tip: tx(en, 'सगळ्या अक्षरांच्या संख्या लिहा, मग पर्याय पाहा.', 'Write all the counts first, then look at the options.'),
      };
    },
    pairCond: (q, en) => {
      const a = +ansT(q), o = findOpt(q, a - 1), Q = dg(q.question), seq = (Q.match(/^\s*((?:\d\s+){5,}\d)/) || [])[1]?.split(/\s+/) || [];
      const pl = ((steps(q)[0] || '').split(':').slice(1).join(':')).split(',').map(x => x.trim()).filter(Boolean), ps = new Set(pl);
      const ov = seq.findIndex((_, i) => i + 2 < seq.length && ps.has(`${seq[i]} ${seq[i + 1]}`) && ps.has(`${seq[i + 1]} ${seq[i + 2]}`));
      const rv = pl.find(x => { const [m, n] = x.split(' '); return m !== n && ps.has(`${n} ${m}`); });
      const hint = [ov >= 0 ? tx(en, `"${seq.slice(ov, ov + 3).join(' ')}" मध्ये मधली ${seq[ov + 1]} दोन जोड्यांत येते`, `in "${seq.slice(ov, ov + 3).join(' ')}" the middle ${seq[ov + 1]} is in two pairs`) : '', rv ? tx(en, `"${rv}" आणि "${rv.split(' ').reverse().join(' ')}" या दोन वेगळ्या जोड्या`, `"${rv}" and "${rv.split(' ').reverse().join(' ')}" are two different pairs`) : ''].filter(Boolean).join(tx(en, ', आणि ', ', and '));
      return {
        idea: tx(en, 'लगतच्या दोन संख्या म्हणजे शेजारी बसलेले दोन मित्र. दोन बोटं ठेवून एक-एक घर पुढे सरकवा — प्रत्येक शेजारी जोडी एकदा तपासली जाते.', 'Two neighbouring numbers are two friends sitting side by side. Put two fingers down and slide one place at a time — every neighbour pair is checked once.'),
        easy: tx(en, 'आधी अटीत बसणाऱ्या जोड्या मनात तयार ठेवा (उदा. गुणाकार 36 → 4 9, 9 4, 6 6), मग फक्त त्या शोधा.', 'First keep the fitting pairs ready in your head (e.g. product 36 → 4 9, 9 4, 6 6), then look only for them.'),
        trap: o ? tx(en, `पर्याय ${o[0]} (${o[1]}): एक जोडी सुटली.${hint ? ` लक्ष द्या: ${hint}.` : ' प्रत्येक संख्या पुढच्या जोडीतही येते — बोट एकेक घर सरकवा.'}`, `Option ${o[0]} (${o[1]}): one pair missed.${hint ? ` Note: ${hint}.` : ' Each number is also in the next pair — slide one place at a time.'}`)
          : tx(en, 'एकाच संख्येला दोन जोड्यांत न घेणे, किंवा उलटी जोडी (1 9) न मोजणे.', 'Not letting one number be in two pairs, or not counting the reversed pair (1 9).'),
        tip: tx(en, 'जोडी सापडली की तिच्याखाली खूण, शेवटी खुणा मोजा.', 'Mark under each pair you find, count the marks at the end.'),
      };
    },
    alpha: (q, en) => {
      const a = ansT(q), p = P(a), base = Math.floor(p / 5) * 5, anchor = base ? AB[base - 1] : 'A', off = base ? p - base : p - 1;
      const mir = a.length === 1 && p ? findOpt(q, AB[26 - p]) : null, nb = a.length === 1 && p ? wr(q).find(x => Math.abs(P(x[1]) - p) === 1) : null;
      return {
        idea: tx(en, 'वर्णमाला म्हणजे 26 घरांची रांग. डावीकडून मोजलं की A = 1; उजवीकडून मोजलं की Z = 1. दोन्ही मोजण्या मिळून नेहमी 27.', 'The alphabet is a row of 26 houses. From the left A = 1; from the right Z = 1. The two counts always add up to 27.'),
        easy: p ? tx(en, `EJOTY (5, 10, 15, 20, 25) पासून मोजा: ${a} = ${p} = ${base ? `${anchor} (${base}) + ${off}` : `A + ${off}`}. A पासून बोटं मोजण्यापेक्षा खूप जलद.`, `Count from EJOTY (5, 10, 15, 20, 25): ${a} = ${p} = ${base ? `${anchor} (${base}) + ${off}` : `A + ${off}`}. Much faster than counting from A.`) : '',
        trap: mir ? tx(en, `पर्याय ${mir[0]} (${mir[1]}): डावी-उजवी बाजू उलट घेतली — ${mir[1]} हे उजवीकडून ${p} वे आहे.`, `Option ${mir[0]} (${mir[1]}): left and right swapped — ${mir[1]} is the ${ordE(p)} from the right.`)
          : nb ? tx(en, `पर्याय ${nb[0]} (${nb[1]}) उत्तराच्या अगदी शेजारचं अक्षर — मोजताना सुरुवातीचं अक्षरच 1 धरलं किंवा एक घर सुटलं तर तो येतो.`, `Option ${nb[0]} (${nb[1]}) is the letter right next to the answer — you get it by counting the starting letter as 1 or skipping a house.`)
            : tx(en, 'डावी-उजवी गोंधळ, किंवा एक घर कमी-जास्त मोजणे.', 'Mixing left and right, or counting one house too few or too many.'),
        tip: tx(en, '"उजवीकडून" दिसलं की लगेच 27 − n करा.', 'On seeing "from the right", do 27 − n at once.'),
      };
    },
    wordPos: (q, en) => {
      const Q = dg(q.question), w = (Q.match(/'([A-Z]{4,})'/) || [])[1], c = (Q.match(/'([A-Z])'/) || [])[1], k = N(Q.replace(/'[^']*'/g, ''))[0];
      const right = /उजवीकडील|to the right/i.test(Q), i = w && c ? w.indexOf(c) : -1;
      const short = i >= 0 && k ? w[i + (right ? 1 : -1) * (k - 1)] : null, wrongDir = i >= 0 && k ? w[i + (right ? -1 : 1) * k] : null;
      const o1 = short && findOpt(q, short), o2 = wrongDir && findOpt(q, wrongDir);
      return {
        idea: tx(en, 'शब्द म्हणजे अक्षरांची रांग. "उजवीकडील 3 रे" म्हणजे त्या अक्षराला सोडून पुढे तिसरं — जसं "माझ्या पुढचा तिसरा मित्र" म्हणताना मी स्वतःला मोजत नाही.', 'A word is a line of letters. "3rd to the right" means the third one after that letter — like "the third friend after me": I do not count myself.'),
        easy: w ? tx(en, `अक्षरांखाली क्रमांक लिहा: ${w.split('').map((x, j) => `${x}${j + 1}`).join(' ')}. ${c} = ${i + 1}, ${right ? '+' : '−'}${k} → ${i + 1 + (right ? k : -k)} = ${ansT(q)}.`, `Number the letters: ${w.split('').map((x, j) => `${x}${j + 1}`).join(' ')}. ${c} = ${i + 1}, ${right ? '+' : '−'}${k} → ${i + 1 + (right ? k : -k)} = ${ansT(q)}.`) : '',
        trap: o1 ? tx(en, `पर्याय ${o1[0]} (${o1[1]}): ${c} लाच "1" मोजलं — म्हणून एक अक्षर कमी गेले.`, `Option ${o1[0]} (${o1[1]}): ${c} itself was counted as "1" — so you stopped one letter short.`)
          : o2 ? tx(en, `पर्याय ${o2[0]} (${o2[1]}): उलट्या बाजूला मोजलं. प्रश्न ${right ? 'उजवीकडे' : 'डावीकडे'} सांगतो.`, `Option ${o2[0]} (${o2[1]}): counted on the other side. The question says to the ${right ? 'right' : 'left'}.`)
            : tx(en, 'दिलेलं अक्षरच 1 म्हणून मोजणे.', 'Counting the given letter itself as 1.'),
        tip: tx(en, 'क्रमांक लिहा आणि बेरीज/वजाबाकी करा — बोटांनी मोजू नका.', 'Write the numbers and add/subtract — do not count on fingers.'),
      };
    },
    digitCount: (q, en) => {
      const Q = dg(q.question), qs = [...Q.matchAll(/'(\d)'/g)].map(m => +m[1]), [b, a, c] = en ? [qs[0], qs[1], qs[2]] : [qs[0], qs[1], qs[3]];
      const seq = (Q.match(/((?:\d\s+){10,}\d)\s*$/) || [])[1]?.split(/\s+/).map(Number) || [], hits = [];
      for (let i = 1; i < seq.length; i++) if (seq[i] === b && seq[i - 1] === a) hits.push([i, seq[i + 1]]);
      const good = hits.filter(h => h[1] !== c).length, ans = N(ansT(q))[0];
      const own = seq.length && good === ans && hits.length ? [
        tx(en, `'${a} ${b}' ह्या जोड्या शोधा: ${hits.length} सापडल्या.`, `Find the pairs '${a} ${b}': ${hits.length} found.`),
        ...hits.map(([i, nx], j) => tx(en, `${j + 1}) ${a} ${b} → पुढे ${nx === undefined ? 'काहीच नाही' : nx} ${nx === c ? `✗ (${c} आहे, वगळा)` : '✔'}`, `${j + 1}) ${a} ${b} → next ${nx === undefined ? 'nothing' : nx} ${nx === c ? `✗ (it is ${c}, leave out)` : '✔'}`)),
        tx(en, `✔ असलेल्या जोड्या = ${good}.`, `Pairs with ✔ = ${good}.`),
      ] : undefined;
      const o = findOpt(q, ansT(q).replace(String(ans), String(hits.length))), cut = hits.length - good;
      return {
        idea: tx(en, 'ही रेल्वेगाडी आहे: डबा \'' + (a ?? 'a') + '\' नंतर डबा \'' + (b ?? 'b') + '\' असेल तर ते शोधायचं, पण त्यामागे \'' + (c ?? 'c') + '\' असेल तर ती गाडी मोजायची नाही. तीन अटी, एक-एक तपासायच्या.', `This is a train: find carriage '${a ?? 'a'}' followed by '${b ?? 'b'}', but if '${c ?? 'c'}' comes right after, do not count it. Three conditions, checked one by one.`),
        steps: own,
        easy: tx(en, `फक्त '${b}' वर बोट ठेवत पुढे जा: त्याच्या आधी '${a}' आहे का? असल्यास नंतर '${c}' नाही ना? — एकाच फेरीत उत्तर.`, `Move your finger only over each '${b}': is '${a}' just before it? If yes, is '${c}' not right after it? — the answer in one pass.`),
        trap: o && cut > 0 ? tx(en, `पर्याय ${o[0]} (${o[1]}): सगळ्या '${a} ${b}' जोड्या मोजल्या, पण नंतर '${c}' असलेल्या ${cut} वगळायच्या राहिल्या.`, `Option ${o[0]} (${o[1]}): all the '${a} ${b}' pairs were counted, but the ${cut} followed by '${c}' were not left out.`)
          : tx(en, '"लगेच आधी" आणि "लगेच नंतर" उलट वाचणे, किंवा शेवटची अट विसरणे.', 'Reading "just before" and "just after" the wrong way round, or forgetting the last condition.'),
        tip: tx(en, 'प्रत्येक जोडीखाली ✔ / ✗ लिहा, शेवटी ✔ मोजा.', 'Write ✔ / ✗ under each pair, count the ✔ at the end.'),
      };
    },

    // ───────── सहसंबंध ─────────
    wordAnalogy: (q, en) => {
      const s = steps(q), rel = ((s[0] || '').match(/(?:संबंध|Relation)\s*:\s*([^(]+)/) || [])[1]?.trim(), C = dg(q.question).split('::')[1]?.split(':')[0]?.trim(), w = wr(q)[0];
      return {
        idea: tx(en, 'सहसंबंध म्हणजे दोन जोड्यांत एकच नातं: "गाय गोठ्यात राहते" तसं "सिंह गुहेत राहतो". पहिल्या जोडीचं नातं एका वाक्यात सांगा आणि तेच वाक्य दुसऱ्या जोडीला लावा.', 'An analogy means the same link in both pairs: "a cow lives in a shed" as "a lion lives in a den". Say the first pair\'s link in one sentence, then use the same sentence for the second pair.'),
        easy: tx(en, 'प्रत्येक पर्याय वाक्यात घालून पाहा: "' + (C || 'तिसरा शब्द') + ' … पर्याय" — ज्या पर्यायाने वाक्य पहिल्या जोडीसारखं होतं तोच.', `Put each option into the sentence: "${C || 'the third word'} … option" — the one that makes it like the first pair is right.`),
        trap: rel && C && w ? tx(en, `पर्याय ${w[0]} (${w[1]}) ओळखीचा शब्द आहे, पण "${C} → ${w[1]}" हे नातं "${rel}" नाही. दोन्ही जोड्यांत नातं एकच हवं.`, `Option ${w[0]} (${w[1]}) is a familiar word, but "${C} → ${w[1]}" is not "${rel}". The link must be the same in both pairs.`)
          : tx(en, 'तिसऱ्या शब्दाशी कसलाही संबंध असलेला पर्याय निवडणे — नातं तेच हवं.', 'Choosing any option linked to the third word — the link must be the same.'),
        tip: tx(en, 'नात्याचं एक छोटं वाक्य बनवा — मग 5 सेकंदांत निवड.', 'Make one short sentence for the link — then choose in 5 seconds.'),
      };
    },
    analogy: (q, en) => {
      const s = steps(q), rn = (s[0] || '').replace(/^(नियम|Rule)\s*:\s*/, '').trim(), F = FX[rn], [x1, y1, x2] = N(q.question), a = +ansT(q);
      const own = F && F[0](x1) === y1 && F[0](x2) === a ? [tx(en, `पहिल्या जोडीत नियम तपासा: ${x1} → ${F[1](x1)} = ${y1} ✔ (नियम ${rn})`, `Check the rule on the first pair: ${x1} → ${F[1](x1)} = ${y1} ✔ (rule ${rn})`), tx(en, `तोच नियम ${x2} ला: ${F[1](x2)} = ${a}`, `The same rule on ${x2}: ${F[1](x2)} = ${a}`)] : undefined;
      const w = isFinite(x2) ? wr(q).map(([k, v]) => [k, +v, Object.keys(FX).find(n => n !== rn && FX[n][0](x2) === +v)]).find(z => z[2]) : null;
      return {
        idea: tx(en, 'संख्या सहसंबंध म्हणजे एक यंत्र: पहिली संख्या आत गेली की दुसरी बाहेर येते. तेच यंत्र तिसऱ्या संख्येला लावायचं.', 'A number analogy is a machine: the first number goes in, the second comes out. Use the same machine on the third number.'),
        steps: own,
        easy: tx(en, 'वर्ग (4, 9, 16, 25 …) आणि घन (8, 27, 64, 125 …) तोंडपाठ असतील तर बहुतेक नियम पाहताच ओळखता येतात.', 'If you know squares (4, 9, 16, 25 …) and cubes (8, 27, 64, 125 …) by heart, most rules are seen at a glance.'),
        trap: w ? tx(en, `पर्याय ${w[0]} (${w[1]}) "${w[2]}" या नियमाने येतो. पण तो नियम ${x1} ला लावला तर ${FX[w[2]][0](x1)} येतं, ${y1} नाही — म्हणून तो चुकीचा.`, `Option ${w[0]} (${w[1]}) comes from the rule "${w[2]}". But on ${x1} that rule gives ${FX[w[2]][0](x1)}, not ${y1} — so it is wrong.`)
          : tx(en, 'नियम पहिल्या जोडीवर न तपासता लावणे.', 'Using a rule without checking it on the first pair.'),
        tip: tx(en, 'नियम पहिल्या जोडीवर तपासा, मग लावा.', 'Check the rule on the first pair, then apply it.'),
      };
    },
    letterAnalogy: (q, en) => {
      const a = ansT(q), rev = a.split('').reverse().join(''), oR = rev !== a && findOpt(q, rev), g = (dg(q.question).match(/([A-Z]+)\s*:\s*([A-Z]+)/) || []);
      const k = g[1] && g[2] ? P(g[2][0]) - P(g[1][0]) : null, C = (dg(q.question).split('::')[1] || '').split(':')[0]?.trim();
      const o1 = k !== null && C ? wr(q).find(x => x[1].length === C.length && x[1].split('').every((ch, i) => P(ch) - P(C[i]) === k + 1 || P(ch) - P(C[i]) === k - 1)) : null;
      return {
        idea: tx(en, 'प्रत्येक अक्षर वर्णमालेच्या शिडीवर तेवढीच पावलं पुढे जातं. पहिल्या जोडीत किती पावलं ते मोजा आणि तिसऱ्या गटाच्या प्रत्येक अक्षराला तेवढीच.', 'Each letter climbs the same number of steps on the alphabet ladder. Count the steps in the first pair and give the third group\'s every letter the same.'),
        easy: k !== null && C ? tx(en, `${g[1][0]} → ${g[2][0]} = ${sg(k)}. म्हणून ${C[0]} ${sg(k)} = ${LT(P(C[0]) + k)} — फक्त या अक्षराने सुरू होणारे पर्याय पाहा.`, `${g[1][0]} → ${g[2][0]} = ${sg(k)}. So ${C[0]} ${sg(k)} = ${LT(P(C[0]) + k)} — look only at options starting with it.`) : '',
        trap: oR ? tx(en, `पर्याय ${oR[0]} (${oR[1]}): अक्षरं बरोबर, क्रम उलटा. पहिल्या जोडीत क्रम उलटत नाही.`, `Option ${oR[0]} (${oR[1]}): the right letters, reversed. In the first pair the order does not flip.`)
          : o1 ? tx(en, `पर्याय ${o1[0]} (${o1[1]}): एक पाऊल कमी/जास्त सरकवलं. नेमके ${sg(k)}.`, `Option ${o1[0]} (${o1[1]}): moved one step too few/many. Exactly ${sg(k)}.`)
            : tx(en, 'सरकणं एकने चुकणे किंवा क्रम उलटा करणे.', 'Moving one step off, or reversing the order.'),
        tip: tx(en, 'फक्त पहिलं अक्षर काढा आणि पर्याय गाळा; मग दुसरं तपासा.', 'Work out only the first letter and filter the options; then check the second.'),
      };
    },
    'f:analogy': (q, en) => ({
      idea: tx(en, 'आकृती सहसंबंध म्हणजे पहिल्या आकृतीला काय केलं की दुसरी झाली — फिरवली? उलटली? संख्या वाढली? भरली? — तोच एक बदल तिसऱ्या आकृतीला करायचा.', 'A figure analogy asks what was done to the first figure to get the second — turned? flipped? more signs? filled? — and to do that same one change to the third.'),
      easy: tx(en, 'बदल एका शब्दात सांगा. मग "तिसरी आकृतीच" असलेला आणि "दुसरा बदल केलेला" पर्याय आधी बाद करा.', 'Name the change in one word. Then strike out first the option that is "the third figure itself" and the one with "a different change".'),
      trap: whyTrap(q, en, /तिसरी आकृतीच|third figure itself|फिरवली|turned|उलटी|flipped/i, tx(en, 'पहिल्या जोडीतला बदल न करता, किंवा दुसराच बदल (फिरवणे ↔ उलटणे) करून आलेला पर्याय निवडणे.', 'Choosing an option with no change, or with a different change (turning ↔ flipping) from the first pair.')),
      tip: tx(en, 'एका चिन्हाची जागा पहिल्या → दुसऱ्या आकृतीत कुठे गेली ते पाहा; तेच तिसऱ्यात.', 'See where one sign went from the first to the second figure; do the same in the third.'),
    }),

    // ───────── वर्गीकरण (गटात न बसणारे) ─────────
    nestMatch: (q, en) => ({
      idea: tx(en, 'या आकृत्या म्हणजे एकात एक ठेवलेले डबे. सगळ्या प्रश्नआकृत्यांत डब्यांचा एकच नियम आहे (उदा. सर्वांत बाहेरचा आणि सर्वांत आतला आकार सारखा) — आकार बदलले तरी नियम तोच.', 'These figures are boxes kept one inside another. All the problem figures follow one rule for the boxes (e.g. the outermost and innermost shapes are the same) — the shapes change, the rule stays.'),
      easy: tx(en, 'प्रत्येक आकृतीचे आकार बाहेरून आत असे लिहा (षटकोन → वर्तुळ → षटकोन). नियम दिसला की तोच नियम पाळणारा एकच पर्याय उरतो.', 'Write each figure\'s shapes from outside in (hexagon → circle → hexagon). Once the rule shows, only one option follows it.'),
      trap: tx(en, 'प्रश्नआकृतीतलेच आकार असलेला पर्याय निवडणे — आकार सारखे असणं महत्त्वाचं नाही, नियम सारखा असणं महत्त्वाचं.', 'Choosing an option that has the same shapes as a problem figure — what matters is the same rule, not the same shapes.'),
      tip: tx(en, 'बाहेरचा, मधला, आतला — तिन्ही थर क्रमाने तपासा.', 'Check the outer, middle and inner layers in order.'),
    }),
    groupMatch: (q, en) => {
      const s0 = steps(q)[0] || '', rel = (s0.includes(' — ') ? s0.split(' — ').slice(1).join(' — ') : s0.split(':')[0]).trim(), w = wr(q)[0];
      return {
        idea: tx(en, 'गटातल्या तिघांत एक गुप्त साम्य आहे — जसं तिघेही एकाच शाळेचे. ते साम्य शोधा आणि ज्याच्याकडे तेच साम्य आहे तो पर्याय निवडा.', 'The three in the group share one hidden likeness — like three children of the same school. Find it and pick the option that has the same likeness.'),
        easy: tx(en, 'साम्य एका शब्दात सांगा (ग्रह / 5 च्या पटीत / +2 अंतर). मग प्रत्येक पर्यायाला "हा पण तसाच आहे का?" एवढंच विचारा.', 'Say the likeness in one word (planets / multiples of 5 / +2 gap). Then ask each option only: "is this one the same?"'),
        trap: w && rel ? tx(en, `पर्याय ${w[0]} (${w[1]}) मध्ये गटाचा समान संबंध नाही. गटाचा संबंध: ${rel}. पर्याय निवडताना हाच एक संबंध तपासा.`, `Option ${w[0]} (${w[1]}) does not share the group's link. The link: ${rel}. Check only this one link in each option.`)
          : tx(en, 'वरवरचं साम्य (एकसारखी अक्षरं, मोठी संख्या) पाहून निवडणे.', 'Choosing by a surface likeness (same letters, a big number).'),
        tip: tx(en, 'नियम तिन्ही पदांना लागू पडतो का ते आधी पक्कं करा.', 'Make sure the rule fits all three terms first.'),
      };
    },
    wordOdd: (q, en) => {
      const s = steps(q), grp = ((s[0] || '').match(/(?:सर्व|are)\s+(.+?)(?:\s+आहेत)?$/) || [])[1];
      return {
        idea: tx(en, 'गटात न बसणारा म्हणजे फळांच्या टोपलीत ठेवलेला कांदा. आधी बाकीच्या तिघांचा गट ओळखा; जो त्या गटाचा नाही तो उत्तर.', 'The odd one out is like an onion in a basket of fruit. First name the group of the other three; the one not in it is the answer.'),
        easy: tx(en, `तिघांचं गटनाव एका शब्दात सांगा${grp ? ` (इथे: ${grp})` : ''} आणि प्रत्येक शब्दाला विचारा "हा ${grp || 'त्या गटात'} आहे का?"`, `Say the group's name in one word${grp ? ` (here: ${grp})` : ''} and ask each word "is it one of the ${grp || 'group'}?"`),
        trap: tx(en, 'रंग, आकार, पहिलं अक्षर अशा वरवरच्या गोष्टींवरून ठरवणे — गट अर्थावरून ठरतो.', 'Deciding by colour, size or first letter — the group is decided by meaning.'),
        tip: tx(en, 'दोन गट दिसले तर ज्या गटात तीन शब्द येतात तोच खरा.', 'If two groups seem possible, the true one is the group that holds three words.'),
      };
    },
    odd: (q, en) => {
      const v = OPT.map(k => N(q.options[k])[0]).filter(x => isFinite(x)), allEven = v.every(x => x % 2 === 0), allOdd = v.every(x => x % 2 === 1);
      const s = steps(q), rule = ((s[0] || '').match(/(?:सर्व|are)\s+(.+?)(?:\s+आहेत)?$/) || [])[1];
      return {
        idea: tx(en, 'चार संख्यांपैकी तीन एका नियमाने बांधलेल्या आहेत (वर्ग, मूळ, 7 च्या पटीत, अंकांची बेरीज …). चौथी तो नियम मोडते.', 'Three of the four numbers are tied by one rule (squares, primes, multiples of 7, digit sum …). The fourth breaks the rule.'),
        easy: tx(en, `नियम एकेक तपासा: वर्ग? मूळ? 3/7/9 च्या पटीत? अंकांची बेरीज?${rule ? ` इथे तिघे ${rule}.` : ''}`, `Test rules one at a time: square? prime? multiple of 3/7/9? digit sum?${rule ? ` Here the three are ${rule}.` : ''}`),
        trap: allEven || allOdd ? tx(en, `चारही संख्या ${allEven ? 'सम' : 'विषम'} आहेत — म्हणून सम-विषम हा नियम इथे काहीच वेगळं करत नाही; दुसरा नियम शोधा.`, `All four numbers are ${allEven ? 'even' : 'odd'} — so even/odd separates nothing here; look for another rule.`)
          : tx(en, 'फक्त सम-विषम पाहून उत्तर ठरवणे.', 'Deciding by even/odd alone.'),
        tip: tx(en, 'ज्या नियमात तिघे बसतात आणि एकच बाहेर राहतो, तोच नियम.', 'The right rule fits three and leaves exactly one out.'),
      };
    },
    letterOdd: (q, en) => {
      const gap = s => s.split('').slice(1).map((c, i) => sg(P(c) - P(s[i]))).join(', ');
      const ok = OPT.every(k => /^[A-Z]{2,}$/.test(String(q.options[k] || '')));
      return {
        idea: tx(en, 'प्रत्येक अक्षरगट म्हणजे शिडीवरची पावलं. तीन गटांत पावलं सारखी आहेत; एका गटात पाऊल वेगळं — तोच गटात न बसणारा.', 'Each letter group is steps on a ladder. Three groups have the same steps; one has a different step — that is the odd one.'),
        easy: ok ? tx(en, `अंतरं लिहा: ${OPT.map(k => `${q.options[k]} (${gap(q.options[k])})`).join('; ')}. वेगळं अंतर = ${ansT(q)}.`, `Write the gaps: ${OPT.map(k => `${q.options[k]} (${gap(q.options[k])})`).join('; ')}. The different gap = ${ansT(q)}.`) : tx(en, 'प्रत्येक गटातलं अंतर मोजा.', 'Count the gaps in each group.'),
        trap: tx(en, 'फक्त पहिल्या दोन अक्षरांचं अंतर पाहणे — बदल बहुधा शेवटच्या अक्षरात लपलेला असतो.', 'Looking only at the first two letters — the change usually hides in the last letter.'),
        tip: tx(en, 'प्रत्येक गटाखाली अंतरं लिहा — 15 सेकंद.', 'Write the gaps under each group — 15 seconds.'),
      };
    },
    'f:odd': (q, en) => ({
      idea: tx(en, 'तीन आकृत्या म्हणजे एकच आकृती वेगवेगळ्या कोनातून फिरवलेली. चौथी फिरवून मिळत नाही — ती उलटलेली (आरशासारखी) किंवा एक चिन्ह बदललेली असते.', 'Three figures are one figure turned to different angles. The fourth cannot be got by turning — it is flipped (like a mirror) or has one sign changed.'),
      easy: tx(en, 'एका ठरलेल्या चिन्हापासून सुरू करून चिन्हं घड्याळाच्या दिशेने वाचा. फिरवल्याने हा क्रम बदलत नाही; ज्या आकृतीचा क्रम वेगळा ती विसंगत.', 'Start from one fixed sign and read the signs clockwise. Turning never changes this order; the figure with a different order is the odd one.'),
      trap: whyTrap(q, en, /फिरवलेली|turned/i, tx(en, 'फिरवलेली आकृती "वेगळी दिसते" म्हणून विसंगत समजणे.', 'Taking a turned figure as odd because it "looks different".')),
      tip: tx(en, 'फिरवलेली = तीच आकृती; उलटलेली किंवा चिन्ह बदललेली = विसंगत.', 'Turned = the same figure; flipped or with a sign changed = the odd one.'),
    }),

    // ───────── वेन आकृती ─────────
    venn: (q, en) => {
      const T = svgTexts(q), at = (x, y) => (T.find(t => t.x === x && t.y === y) || {}).s, v = {};
      for (const [k, x, y] of [['a', 70, 70], ['b', 190, 70], ['c', 130, 185], ['ab', 130, 62], ['ac', 92, 135], ['bc', 168, 135], ['abc', 130, 108]]) v[k] = +at(x, y);
      const lab = [at(40, 22), at(255, 22), at(255, 205)], a = +ansT(q), ok = Object.values(v).every(isFinite) && lab.every(Boolean);
      const Q = q.question, kind = /किमान दोन|at least two/i.test(Q) ? 2 : /फक्त एकाच|only one/i.test(Q) ? 1 : /तिन्ही|all three/i.test(Q) ? 3 : 4;
      let own, val;
      if (ok) {
        const parts = kind === 2 ? [['ab', `${lab[0]}–${lab[1]}`], ['ac', `${lab[0]}–${lab[2]}`], ['bc', `${lab[1]}–${lab[2]}`], ['abc', tx(en, 'तिन्ही', 'all three')]]
          : kind === 1 ? [['a', tx(en, `फक्त ${lab[0]}`, `only ${lab[0]}`)], ['b', tx(en, `फक्त ${lab[1]}`, `only ${lab[1]}`)], ['c', tx(en, `फक्त ${lab[2]}`, `only ${lab[2]}`)]]
            : kind === 3 ? [['abc', tx(en, 'मधला भाग', 'the middle part')]] : [['a', tx(en, `फक्त ${lab[0]}`, `only ${lab[0]}`)], ['ab', `${lab[0]}–${lab[1]}`], ['ac', `${lab[0]}–${lab[2]}`], ['abc', tx(en, 'तिन्ही', 'all three')]];
        val = parts.reduce((s, [k]) => s + v[k], 0);
        if (val === a) own = [tx(en, `आकृतीतले आकडे: फक्त ${lab[0]} ${v.a}, फक्त ${lab[1]} ${v.b}, फक्त ${lab[2]} ${v.c}; दोघांत ${v.ab}, ${v.ac}, ${v.bc}; तिन्हीत (मधला) ${v.abc}.`, `Numbers in the picture: only ${lab[0]} ${v.a}, only ${lab[1]} ${v.b}, only ${lab[2]} ${v.c}; in two ${v.ab}, ${v.ac}, ${v.bc}; in all three (middle) ${v.abc}.`),
          tx(en, `हवे भाग: ${parts.map(([k, n]) => `${n} (${v[k]})`).join(' + ')}`, `Parts needed: ${parts.map(([k, n]) => `${n} (${v[k]})`).join(' + ')}`), `${parts.map(([k]) => v[k]).join(' + ')} = ${a}`];
      }
      const two = v.ab + v.ac + v.bc, one = v.a + v.b + v.c, M = {
        1: [[two, tx(en, 'दोन प्रकारांत असलेले (सामाईक) भाग घेतले — ते "फक्त एका" प्रकारात नाहीत', 'the parts shared by two groups were taken — they are not in "only one" group')], [one + v.abc, tx(en, 'मधला भाग मिळवला — तो तिन्ही प्रकारांत आहे, एकात नाही', 'the middle part was added — it is in all three groups, not in one')]],
        2: [[two, tx(en, 'मधला (तिन्हीतला) भाग विसरला — तिन्हीत असणारे "किमान दोन" मध्येही येतात', 'the middle (all three) part was forgotten — those in all three are also "at least two"')], [one + v.abc, tx(en, '"फक्त एका" प्रकारातले भाग घेतले', 'the "only one" parts were taken')]],
        3: [[v.abc + v.ab, tx(en, 'दोघांतला एक भागही मिळवला — "तिन्ही" म्हणजे फक्त मधला भाग', 'a two-group part was added too — "all three" is only the middle part')], [two, tx(en, 'दोघांत असलेले भाग घेतले, मधला नाही', 'the two-group parts were taken, not the middle')]],
        4: [[v.a + v.ab + v.ac, tx(en, 'मधला भाग विसरला — तोही या वर्तुळात आहे', 'the middle part was forgotten — it is inside this circle too')], [v.a, tx(en, 'फक्त कोपऱ्याचा भाग घेतला — सामाईक भागही याच वर्तुळात आहेत', 'only the corner part was taken — the shared parts are inside this circle too')]] }[kind].concat([[a + v.abc, tx(en, 'मधला भाग दोनदा मोजला', 'the middle part was counted twice')]]);
      const tr = own && M.map(([n, w]) => [findOpt(q, n), w, n]).find(x => x[0] && x[2] !== a);
      return {
        idea: tx(en, 'वेन आकृती म्हणजे तीन रिंगणं: प्रत्येक मूल त्याच्या आवडीच्या रिंगणात उभं; दोन खेळ आवडणारा दोन रिंगणांच्या सामाईक भागात, तिन्ही आवडणारा अगदी मधे. प्रत्येक मूल एकाच भागात — म्हणून कोणी दोनदा मोजायचं नाही.', 'A Venn diagram is three rings: each child stands in the ring of the game they like; one who likes two stands where two rings meet, one who likes all three in the very middle. Each child is in one part only — so nobody is counted twice.'),
        steps: own,
        easy: tx(en, '"फक्त" = एकाच वर्तुळाचा कोपरा; "किमान दोन" = सामाईक भाग + मधला; "एका वर्तुळात एकूण" = त्या वर्तुळातले चारही भाग.', '"Only" = the part of one circle alone; "at least two" = the shared parts + the middle; "in all in one circle" = all four parts of that circle.'),
        trap: tr ? tx(en, `पर्याय ${tr[0][0]} (${tr[0][1]}): ${tr[1]}.`, `Option ${tr[0][0]} (${tr[0][1]}): ${tr[1]}.`) : tx(en, 'मधला (तिन्हीतला) भाग विसरणे किंवा दोनदा मोजणे.', 'Forgetting the middle (all three) part or counting it twice.'),
        tip: tx(en, 'कोणते भाग हवेत त्यांवर पेन्सिलने खूण करा, मग बेरीज.', 'Tick the parts you need with a pencil, then add.'),
      };
    },
    'f:vennrel': (q, en) => ({
      idea: tx(en, 'वर्तुळ म्हणजे एक गट. "सगळे गुलाब फुलं आहेत" → गुलाबाचं वर्तुळ फुलांच्या वर्तुळाच्या आत; "काही विद्यार्थी खेळाडू" → दोन वर्तुळं एकमेकांत शिरतात; "एकही नाही" → वर्तुळं वेगळी.', 'A circle is a group. "All roses are flowers" → the rose circle inside the flower circle; "some students are players" → two circles overlap; "none" → separate circles.'),
      easy: tx(en, 'दोन-दोन शब्दांच्या तीन जोड्या घ्या आणि प्रत्येक जोडीला विचारा: सगळे? काही? एकही नाही? तिन्ही उत्तरं जुळणारी आकृतीच.', 'Take the three pairs of words and ask each: all? some? none? Only the figure matching all three answers.'),
      trap: whyTrap(q, en, null, tx(en, 'दोन शब्दांचा संबंध बरोबर, पण तिसऱ्याचा विसरणे.', 'Getting two words right but forgetting the third.')),
      tip: tx(en, 'तीन जोड्या, तीन उत्तरं — मगच आकृती.', 'Three pairs, three answers — only then the figure.'),
    }),

    // ───────── आरशातील व पाण्यातील प्रतिमा ─────────
    'f:mirror': (q, en) => ({
      idea: tx(en, 'आरशासमोर उजवा हात वर केला तर प्रतिमेत तो डावा दिसतो, पण डोकं वरच राहतं. उभ्या आरशात फक्त डावं-उजवं बदलतं; वर-खाली कधीच नाही.', 'Raise your right hand before a mirror and the image raises its left, but your head stays on top. A standing mirror swaps only left and right; never top and bottom.'),
      easy: tx(en, 'आधी एवढंच तपासा: वरचं चिन्ह पर्यायातही वरच आहे का? नसेल तर बाद. मग डावं-उजवं उलटलं का ते पाहा.', 'First check only this: is the top sign still on top in the option? If not, out. Then see whether left and right are swapped.'),
      trap: whyTrap(q, en, /पाण्यातील|water|फिरवली|turned/i, tx(en, 'आरशातील प्रतिमा आणि फिरवलेली आकृती गोंधळणे.', 'Mixing up a mirror image with a turned figure.')),
      tip: tx(en, 'वर-खाली तेच? मग डावं-उजवं उलटं? — दोन तपासण्या.', 'Top-bottom the same? Then left-right swapped? — two checks.'),
    }),
    'f:water': (q, en) => ({
      idea: tx(en, 'तळ्याकाठचं झाड पाण्यात उलटं दिसतं: शेंडा खाली, बुंधा वर — पण डावी फांदी डावीकडेच. पाण्यातील प्रतिमेत फक्त वर-खाली बदलतं.', 'A tree by a pond looks upside down in the water: top below, trunk above — but the left branch stays on the left. In a water image only top and bottom swap.'),
      easy: tx(en, 'डावीकडचं चिन्ह पर्यायातही डावीकडेच आहे का? नसेल तर बाद. मग वर-खाली उलटलं का ते तपासा.', 'Is the left sign still on the left in the option? If not, out. Then check that top and bottom are swapped.'),
      trap: whyTrap(q, en, /आरशातील|mirror|फिरवली|turned/i, tx(en, 'पाण्यातील आणि आरशातील प्रतिमा गोंधळणे.', 'Mixing up the water image with the mirror image.')),
      tip: tx(en, 'डावं-उजवं तेच? मग वर-खाली उलटं? — दोन तपासण्या.', 'Left-right the same? Then top-bottom swapped? — two checks.'),
    }),
    'f:textmirror': (q, en) => ({
      idea: tx(en, 'अक्षरांच्या गटात दोन गोष्टी बदलू शकतात: अक्षरांचा क्रम, आणि प्रत्येक अक्षराचं रूप. आरशात क्रम उलटतो आणि अक्षर डावी-उजवी उलटतं; पाण्यात क्रम तोच राहतो, अक्षर वर-खाली उलटतं.', 'In a group of letters two things can change: the order and each letter\'s shape. In a mirror the order reverses and each letter flips left-right; in water the order stays, each letter flips upside down.'),
      easy: tx(en, 'फक्त पहिलं अक्षर पाहा: ते कुठे आलं (पहिलं की शेवटचं) आणि कसं उलटलं — यावरच अर्धे पर्याय बाद.', 'Look only at the first letter: where did it go (first or last) and how is it flipped — that alone rules out half the options.'),
      trap: whyTrap(q, en, /आरशातील|mirror|क्रमही|order/i, tx(en, 'क्रम उलटायचा की नाही हे विसरणे.', 'Forgetting whether the order reverses.')),
      tip: tx(en, 'आधी क्रम, मग अक्षराचं रूप.', 'First the order, then the letter\'s shape.'),
    }),

    // ───────── अपूर्ण व लपलेली आकृती ─────────
    sameFig: (q, en) => ({
      idea: tx(en, '"शोधा फरक" खेळासारखं: पर्याय जवळजवळ सारखे असतात, पण एकात खूण गायब, एकात आकार बदललेला, एकात रेषा जास्त. फक्त एकच हुबेहूब.', 'Like a "spot the difference" game: the options look almost the same, but one misses a mark, one has a changed shape, one has an extra line. Only one is exactly the same.'),
      easy: tx(en, 'संपूर्ण आकृती एकदम न पाहता एका भागापासून सुरू करा (उदा. वरचा डावा कोपरा) आणि चारही पर्यायांत तोच भाग तपासा; न जुळणारे बाद. मग पुढचा भाग.', 'Do not look at the whole figure at once: start with one part (e.g. the top-left corner) and check that part in all four options; strike out the misfits. Then the next part.'),
      trap: tx(en, 'पहिल्या नजरेत "सारखी दिसते" म्हणून निवडणे — फरक एका छोट्या खुणेत किंवा तिच्या जागेत लपलेला असतो.', 'Choosing because it "looks the same" at first glance — the difference hides in one small mark or its place.'),
      tip: tx(en, 'भागाभागाने तपासा, आणि शेवटी उरलेला पर्याय पूर्ण एकदा पडताळा.', 'Check part by part, and check the last option left once completely.'),
    }),
    'f:complete': (q, en) => ({
      idea: tx(en, 'ही आकृती म्हणजे चार तुकड्यांचं कोडं: एक तुकडा दुसऱ्याचा आरसा आहे. गायब तुकडा शेजारच्या तुकड्याची प्रतिमा असतो — रेषा मधल्या रेषेवर जिथे भेटतात तिथेच पुढे जुळायला हव्यात.', 'This figure is a four-piece puzzle: one piece is the mirror of another. The missing piece is the image of its neighbour — lines must meet the middle lines at exactly the same points.'),
      easy: tx(en, 'मधल्या रेषेवर रेषा कुठे भेटतात त्या खुणा पाहा; त्या खुणा न जुळणारे पर्याय आधी बाद.', 'Look at where lines touch the middle lines; strike out options whose touch points do not match.'),
      trap: whyTrap(q, en, /फिरवला|turned|rotated/i, tx(en, 'तुकडा आरशासारखा उलटायच्या ऐवजी नुसता फिरवलेला निवडणे.', 'Choosing a piece that is only turned instead of mirrored.')),
      tip: tx(en, 'कडेच्या भेटबिंदूंवरून 10 सेकंदात निवड.', 'Choose from the edge touch points in 10 seconds.'),
    }),
    'f:embed': (q, en) => ({
      idea: tx(en, 'लपलेली आकृती म्हणजे गर्दीत ओळखीचा चेहरा शोधणे: आकार आणि दिशा दोन्ही तसेच हवेत — तिरपा केलेला किंवा उलटा चेहरा "तोच" नाही.', 'A hidden figure is like finding a known face in a crowd: both the shape and its direction must be the same — a tilted or flipped face is not "the same".'),
      easy: tx(en, 'प्रश्नआकृतीची सर्वांत वेगळी खूण (तिरपी रेषा, टोकदार कोपरा) निवडा आणि ती पर्यायांत त्याच दिशेने शोधा; तिथून बाकी रेषा तपासा.', 'Pick the most special mark of the figure (a slanting line, a sharp corner) and look for it in the options in the same direction; check the other lines from there.'),
      trap: whyTrap(q, en, /फिरवलेली|turned|उलटी|flipped|आरशा/i, tx(en, 'फिरवलेली किंवा उलटी आकृती "सापडली" असं समजणे.', 'Taking a turned or flipped figure as "found".')),
      tip: tx(en, 'आकार + दिशा + लांबी — तिन्ही जुळले तरच.', 'Shape + direction + length — only if all three match.'),
    }),

    // ───────── आकृती मोजणी व अंकांचे कोडे (countPair → teach4.js) ─────────
    angleCount: (q, en) => {
      const add = /आणखी|another|one more/i.test(q.question);
      return {
        idea: tx(en, 'एका बिंदूतून निघणाऱ्या कोणत्याही दोन रेषा (किरण) एक कोन करतात. म्हणून कोन = रेषांच्या जोड्या. 3 रेषा → 3 जोड्या, 4 रेषा → 6 जोड्या (1 + 2 + 3).', 'Any two rays from one point make an angle. So angles = pairs of rays. 3 rays → 3 pairs, 4 rays → 6 pairs (1 + 2 + 3).'),
        easy: add ? tx(en, 'नवी रेषा जुन्या प्रत्येक रेषेबरोबर एक नवा कोन करते — म्हणून जुन्या कोनांत जुन्या रेषांची संख्या मिळवा.', 'A new ray makes one new angle with each old ray — so add the number of old rays to the old angles.')
          : tx(en, 'n रेषा असतील तर कोन = 1 + 2 + … + (n − 1). सरळ रेषा (180°) सोडायची असेल तर ती 1 वजा करा.', 'With n rays, angles = 1 + 2 + … + (n − 1). If the straight angle (180°) is not to be counted, take 1 away.'),
        trap: tx(en, 'फक्त लहान कोन मोजणे — दोन-तीन लहान कोन मिळून झालेले मोठे कोनही मोजायचे. आणि प्रश्न सरळकोन मोजायला सांगतो की सोडायला, ते वाचा.', 'Counting only the small angles — the bigger angles made of two or three small ones count too. And read whether the straight angle is to be counted or left out.'),
        tip: tx(en, 'रेषा मोजा → 1 + 2 + … सूत्र — मोजणीपेक्षा जलद आणि अचूक.', 'Count the rays → the 1 + 2 + … formula — faster and surer than counting by eye.'),
      };
    },
    'f:count': (q, en) => ({
      idea: tx(en, 'आकृती मोजणी म्हणजे लहान आकार आणि ते जोडून बनणारे मोठे आकारही मोजणे — जसं एका खोलीत लहान फरशा आणि चार फरशा मिळून झालेला मोठा चौरस.', 'Counting figures means the small shapes and also the bigger shapes made by joining them — like small tiles and the big square made of four tiles.'),
      easy: tx(en, 'आकारानुसार मोजा: आधी सर्वांत लहान, मग दोन मिळून, मग तीन … प्रत्येक आकाराची संख्या वेगळी लिहा आणि शेवटी बेरीज. चौरसांच्या n × n जाळीसाठी 1² + 2² + … + n².', 'Count by size: first the smallest, then two together, then three … write each count separately and add at the end. For an n × n grid of squares: 1² + 2² + … + n².'),
      trap: whyTrap(q, en, /दोनदा|twice|लहान|smallest/i, tx(en, 'फक्त लहान आकार मोजणे किंवा एकच आकार दोनदा मोजणे.', 'Counting only the small shapes or counting one shape twice.')),
      tip: tx(en, 'सूत्र असेल तर सूत्र, नसेल तर आकारानुसार यादी.', 'Use the formula when there is one; otherwise list by size.'),
    }),
    matrix: (q, en) => {
      const T = svgTexts(q).sort((x, y) => x.y - y.y || x.x - y.x).map(t => t.s), rn = (steps(q)[0] || '').split('=').slice(1).join('=').trim(), R = MR[rn], a = +ansT(q);
      const rows = T.length === 9 ? [T.slice(0, 3), T.slice(3, 6), T.slice(6, 9)].map(r => r.map(Number)) : [];
      const ok = R && rows.length && R[0](rows[0][0], rows[0][1]) === rows[0][2] && R[0](rows[1][0], rows[1][1]) === rows[1][2] && R[0](rows[2][0], rows[2][1]) === a;
      const own = ok ? [tx(en, `नियम: तिसरी संख्या = ${rn}`, `Rule: third number = ${rn}`), ...rows.slice(0, 2).map((r, i) => tx(en, `ओळ ${i + 1}: ${R[1](r[0], r[1])} = ${r[2]} ✔`, `Row ${i + 1}: ${R[1](r[0], r[1])} = ${r[2]} ✔`)), tx(en, `ओळ 3: ${R[1](rows[2][0], rows[2][1])} = ${a}`, `Row 3: ${R[1](rows[2][0], rows[2][1])} = ${a}`)] : undefined;
      const w = ok ? wr(q).map(([k, v]) => [k, +v, Object.keys(MR).find(n => n !== rn && MR[n][0](rows[2][0], rows[2][1]) === +v)]).find(z => z[2]) : null;
      return {
        idea: tx(en, 'तक्त्याची प्रत्येक ओळ एकाच नियमाने बांधलेली आहे: पहिल्या दोन संख्यांचं काहीतरी केलं की तिसरी. नियम पहिल्या दोन ओळींत शोधा, तिसऱ्या ओळीत वापरा.', 'Every row of the table is tied by one rule: do something to the first two numbers to get the third. Find the rule in the first two rows, use it in the third.'),
        steps: own,
        easy: tx(en, 'क्रमाने करून पाहा: बेरीज → गुणाकार → वर्ग + … ; जो नियम दोन्ही ओळींना बसतो तोच.', 'Try in order: sum → product → square + … ; the rule that fits both rows is the one.'),
        trap: w ? tx(en, `पर्याय ${w[0]} (${w[1]}) "${w[2]}" या नियमाने येतो, पण पहिल्या ओळीत तो नियम ${MR[w[2]][0](rows[0][0], rows[0][1])} देतो, ${rows[0][2]} नाही.`, `Option ${w[0]} (${w[1]}) comes from the rule "${w[2]}", but in the first row that rule gives ${MR[w[2]][0](rows[0][0], rows[0][1])}, not ${rows[0][2]}.`)
          : tx(en, 'एकाच ओळीला बसणारा नियम घेणे.', 'Taking a rule that fits only one row.'),
        tip: tx(en, 'नियम दोन ओळींवर तपासल्याशिवाय तिसऱ्या ओळीला लावू नका.', 'Never use a rule on the third row before checking it on two.'),
      };
    },
    'f:numfig': (q, en) => ({
      idea: tx(en, 'प्रत्येक आकृतीत आजूबाजूच्या संख्यांपासून मधली (किंवा गायब) संख्या एकाच नियमाने बनते — तिन्ही आकृत्यांत नियम तोच.', 'In each figure the middle (or missing) number is made from the numbers around it by one rule — the same rule in all three figures.'),
      easy: tx(en, 'नियम शोधण्याचा क्रम: चारही संख्यांची बेरीज → फरक → गुणाकार → कर्णावरच्या जोड्या. पहिल्या दोन आकृत्यांना बसला की तिसऱ्याला लावा.', 'Order to find the rule: sum of all four → difference → product → the pairs on the diagonals. When it fits the first two figures, use it on the third.'),
      trap: whyTrap(q, en, null, tx(en, 'एकाच आकृतीला बसणारा नियम घेणे.', 'Taking a rule that fits only one figure.')),
      tip: tx(en, 'नियम दोन आकृत्यांवर ✔ झाल्यावरच तिसरी.', 'The third figure only after the rule gets ✔ on two.'),
    }),

    // ───────── कागदाची घडी, कापणी व घन ─────────
    cubePair: dvT((q, en) => {
      const Q = dg(q.question), painted = /रंगवल्या|painted/i.test(Q), net = /घडी|net/i.test(Q), tot = N(Q).find(x => [8, 27, 64, 125, 216].includes(x)), n = tot ? Math.round(Math.cbrt(tot)) : 0;
      let trap = null, own;
      if (painted && n >= 3) {
        const m = n - 2, ask = /कमीत कमी एक|at least one/i.test(Q) ? [n ** 3 - m ** 3, `${n}³ − ${m}³ = ${n ** 3} − ${m ** 3}`, tx(en, 'कमीत कमी एक बाजू रंगलेले = सगळे − आतले न रंगलेले', 'at least one face painted = all − the unpainted ones inside')]
          : /एकही|no face/i.test(Q) ? [m ** 3, `(${n} − 2)³ = ${m}³`, tx(en, 'एकही बाजू न रंगलेले = आतले घन', 'no face painted = the cubes inside')]
            : /तीन बाजू|three faces/i.test(Q) ? [8, '8', tx(en, 'तीन बाजू रंगलेले = कोपरे; घनाला 8 कोपरे', 'three faces painted = the corners; a cube has 8 corners')]
              : /दोन बाजू|two faces/i.test(Q) ? [12 * m, `12 × (${n} − 2) = 12 × ${m}`, tx(en, 'दोन बाजू रंगलेले = कडांवरचे, कोपरे सोडून; घनाला 12 कडा', 'two faces painted = on the edges, leaving the corners; a cube has 12 edges')]
                : /एक बाजू|one face/i.test(Q) ? [6 * m * m, `6 × (${n} − 2)² = 6 × ${m * m}`, tx(en, 'एक बाजू रंगलेले = प्रत्येक पृष्ठाच्या मधले; घनाला 6 पृष्ठे', 'one face painted = the middle of each face; a cube has 6 faces')] : null;
        if (ask && String(ask[0]) === ansT(q)) own = [tx(en, `${tot} = ${n} × ${n} × ${n}, म्हणजे प्रत्येक कडेवर n = ${n} लहान घन.`, `${tot} = ${n} × ${n} × ${n}, so n = ${n} small cubes on each edge.`), ask[2], `${ask[1]} = ${ask[0]}`];
        const C = [[8, tx(en, 'तीन बाजू रंगलेले (कोपरे)', 'three faces painted (corners)')], [12 * (n - 2), tx(en, 'दोन बाजू रंगलेले (कडांवरचे)', 'two faces painted (on the edges)')], [6 * (n - 2) ** 2, tx(en, 'एक बाजू रंगलेले (पृष्ठांच्या मधले)', 'one face painted (middle of the faces)')], [(n - 2) ** 3, tx(en, 'एकही बाजू न रंगलेले (आतले)', 'no face painted (inside)')]];
        const h = wr(q).map(([k, v]) => [k, v, C.find(c => String(c[0]) === v)]).find(z => z[2]);
        if (h) trap = tx(en, `पर्याय ${h[0]} (${h[1]}) ही "${h[2][1]}" घनांची संख्या आहे. ${n} × ${n} × ${n} घनात: 8, 12 × ${n - 2} = ${12 * (n - 2)}, 6 × ${n - 2}² = ${6 * (n - 2) ** 2}, ${n - 2}³ = ${(n - 2) ** 3}; बेरीज ${tot} ✔.`, `Option ${h[0]} (${h[1]}) is the number of "${h[2][1]}" cubes. In an ${n} × ${n} × ${n} cube: 8, 12 × ${n - 2} = ${12 * (n - 2)}, 6 × ${n - 2}² = ${6 * (n - 2) ** 2}, ${n - 2}³ = ${(n - 2) ** 3}; total ${tot} ✔.`);
      }
      return {
        idea: net ? tx(en, 'घडी (net) म्हणजे उघडलेलं खोकं. दुमडल्यावर एकाच ओळीत एकाआड असलेल्या बाजू समोरासमोर (विरुद्ध) येतात; एकमेकांना चिकटलेल्या बाजू शेजारी. प्रत्येक बाजूला 4 शेजारी आणि 1 विरुद्ध.', 'A net is an opened box. When folded, faces with one face between them in a line come opposite; faces that touch are neighbours. Every face has 4 neighbours and 1 opposite.')
          : painted ? tx(en, 'बाहेरून रंगवलेला मोठा घन कापला की रंग फक्त बाहेरच्या लहान घनांवर: कोपऱ्यावर 3 बाजू, कडेवर 2, पृष्ठाच्या मधे 1, आणि आत एकही नाही.', 'Cut a big cube painted outside and the paint is only on the outer small cubes: 3 faces at a corner, 2 on an edge, 1 in the middle of a face, and none inside.')
            : tx(en, 'घनांची रास म्हणजे इमारत: वरचा प्रत्येक घन खालच्या घनावर बसलेला असतो. दिसणाऱ्या घनांखाली लपलेले घनही मोजायचे.', 'A pile of cubes is like a building: every upper cube rests on a cube below. Count the hidden cubes under the ones you see too.'),
        easy: net ? tx(en, 'एका ओळीत तीन बाजू असतील तर पहिली व तिसरी विरुद्ध. विरुद्ध जोडी सापडली की बाकीचे चौघे आपोआप शेजारी.', 'With three faces in a line, the first and the third are opposite. Once the opposite pair is found, the other four are neighbours.')
          : painted ? tx(en, `n = प्रत्येक कडेवरचे लहान घन${n ? ` (इथे ${n})` : ''}: 3 बाजू = 8, 2 बाजू = 12(n − 2), 1 बाजू = 6(n − 2)², 0 बाजू = (n − 2)³; चौघांची बेरीज = n³ — हीच तपासणी.`, `n = small cubes on each edge${n ? ` (here ${n})` : ''}: 3 faces = 8, 2 faces = 12(n − 2), 1 face = 6(n − 2)², 0 faces = (n − 2)³; the four add up to n³ — that is the check.`)
            : tx(en, 'स्तंभवार मोजा: प्रत्येक स्तंभात किती घन उंच ते लिहा आणि मिळवा.', 'Count column by column: write how many cubes tall each column is, then add.'),
        steps: own,
        trap: trap || (net ? tx(en, 'घडीत एकमेकांच्या शेजारी दिसणाऱ्या बाजू विरुद्ध समजणे — चिकटलेल्या बाजू कधीच विरुद्ध नसतात.', 'Taking faces that touch in the net as opposite — touching faces are never opposite.')
          : painted ? tx(en, '"फक्त एक बाजू" आणि "दोन बाजू" यांची सूत्रं गोंधळणे.', 'Mixing up the formulas for "only one face" and "two faces".') : tx(en, 'फक्त दिसणारे घन मोजणे — खालचे लपलेले घन विसरणे.', 'Counting only the visible cubes — forgetting the hidden ones below.')),
        tip: tx(en, 'एकाच आकृतीवर 2 प्रश्न — पहिल्यासाठी केलेली मांडणी दुसऱ्यासाठीही वापरा.', 'Two questions on one figure — reuse the working of the first for the second.'),
      };
    }),
    'f:fold': (q, en) => ({
      idea: tx(en, 'घडी घातलेल्या कागदाला एक छिद्र पाडलं तर ते सगळ्या थरांतून जातं. घडी उघडली की प्रत्येक थरात एक छिद्र — आणि ते घडीच्या रेषेपासून सारख्या अंतरावर आरशासारखं.', 'One hole punched through folded paper goes through every layer. Unfold it and each layer has a hole — mirrored about the fold line at the same distance.'),
      easy: tx(en, 'आधी छिद्रांची संख्या: छिद्रं × थर (1 घडी = 2 थर, 2 घड्या = 4 थर). संख्या न जुळणारे पर्याय लगेच बाद; मग जागा तपासा.', 'First the number of holes: holes × layers (1 fold = 2 layers, 2 folds = 4 layers). Options with the wrong count are out at once; then check the places.'),
      trap: whyTrap(q, en, /चुकीच्या रेषेवर|wrong line|उघडल्याच नाहीत|not unfolded/i, tx(en, 'घडी उभी होती की आडवी हे विसरून चुकीच्या रेषेवर आरसा घेणे.', 'Forgetting whether the fold was standing or lying and mirroring on the wrong line.')),
      tip: tx(en, 'घड्या उलट्या क्रमाने एक-एक उघडा.', 'Unfold the folds one by one in reverse order.'),
    }),
    'f:cut': (q, en) => ({
      idea: tx(en, 'दुमडलेल्या कागदावरचा एक काप सगळ्या थरांत होतो. घडी उघडली की प्रत्येक कापाची घडीच्या रेषेवर आरशासारखी प्रत दिसते — रांगोळीसारखी सममित.', 'One cut on folded paper goes through every layer. Unfold and every cut has a mirror copy across the fold line — symmetric like a rangoli.'),
      easy: tx(en, 'कापांची संख्या आधी: 1 घडी → प्रत्येक कापाच्या 2 प्रती. मग प्रत घडीच्या रेषेवर उलटलेली आहे का ते पाहा.', 'First the number of cuts: 1 fold → 2 copies of each cut. Then see that the copy is flipped across the fold line.'),
      trap: whyTrap(q, en, /सरकवला|shifted|moved|चुकीच्या रेषेवर|wrong line/i, tx(en, 'काप आरशासारखा उलटायच्या ऐवजी फक्त सरकवणे.', 'Just sliding the cut instead of mirroring it.')),
      tip: tx(en, 'घडीची रेषा = आरसा; काप त्या रेषेपासून तेवढ्याच अंतरावर.', 'The fold line = the mirror; the cut at the same distance from it.'),
    }),
    'f:cube': (q, en) => ({
      idea: tx(en, 'घनाचे प्रश्न दोन प्रकारचे: फासा (समोरासमोरच्या बाजू कधीच एकत्र दिसत नाहीत) आणि रंगवलेला घन (कोपरे, कडा, पृष्ठं, आत). दोन्हींत चित्र डोळ्यासमोर आणणं महत्त्वाचं.', 'Cube questions are of two kinds: dice (opposite faces are never seen together) and painted cubes (corners, edges, faces, inside). In both, picture it in your mind.'),
      easy: /रंगव|painted/i.test(q.question) ? tx(en, 'रंगवलेला n × n × n घन: 3 बाजू = 8, 2 बाजू = 12(n − 2), 1 बाजू = 6(n − 2)², 0 बाजू = (n − 2)³ — चौघांची बेरीज n³.', 'Painted n × n × n cube: 3 faces = 8, 2 faces = 12(n − 2), 1 face = 6(n − 2)², 0 faces = (n − 2)³ — the four add up to n³.')
        : tx(en, 'फासा: विचारलेली बाजू ज्या चित्रांत दिसते, तिथले तिचे सगळे शेजारी लिहा. 4 शेजारी सापडले की उरलेली सहावी बाजू विरुद्ध.', 'Dice: in every picture where the asked face is seen, write all its neighbours. Once 4 neighbours are found, the sixth face left over is opposite.'),
      trap: whyTrap(q, en, null, /रंगव|painted/i.test(q.question) ? tx(en, '"दोन बाजू" आणि "एक बाजू" ही सूत्रं गोंधळणे.', 'Mixing up the "two faces" and "one face" formulas.') : tx(en, 'एकाच चित्रात एकत्र दिसणाऱ्या बाजू विरुद्ध समजणे — एकत्र दिसल्या म्हणजे त्या शेजारी.', 'Taking two faces seen together in one picture as opposite — seen together means neighbours.')),
      tip: tx(en, 'उत्तर निवडल्यावर n³ ची बेरीज तपासा — 10 सेकंद.', 'After choosing, check that the four add up to n³ — 10 seconds.'),
    }),

    // ───────── वर्तनविषयक प्रश्न ─────────
    behaviour: (q, en) => {
      const w = wr(q).sort((x, y) => y[1].length - x[1].length)[0];
      return {
        idea: tx(en, 'इथे "चांगला माणूस काय करेल?" असं विचारलंय. योग्य कृती चार कसोट्यांवर उतरते: प्रामाणिक, मदत करणारी, सुरक्षित आणि जबाबदार — आणि ती प्रश्न खरंच सोडवते.', 'This asks "what would a good person do?" The right action passes four tests: honest, helpful, safe and responsible — and it really solves the problem.'),
        easy: tx(en, 'त्रास देणारे, दुर्लक्ष करणारे आणि स्वार्थी पर्याय आधी बाद करा; उरलेल्यांत जो मोठ्यांची मदत घेऊन प्रश्न सोडवतो तो.', 'First strike out the options that hurt, ignore or are selfish; of the rest, choose the one that solves the problem, taking an elder\'s help if needed.'),
        trap: w ? tx(en, `पर्याय ${w[0]} ("${w[1]}") चार कसोट्यांवर तपासा: त्याने कोणाला त्रास होतो, जबाबदारी टळते किंवा प्रश्न खरंच सुटत नाही — म्हणून तो बाद. योग्य उत्तरात मदत आणि जबाबदारी दोन्ही आहेत.`, `Test option ${w[0]} ("${w[1]}") on the four checks: it hurts someone, dodges the duty or does not really solve the problem — so it is out. The right answer has both help and responsibility.`)
          : tx(en, 'वरवर चांगला दिसणारा पण प्रश्न न सोडवणारा पर्याय निवडणे.', 'Choosing an option that looks nice but does not solve the problem.'),
        tip: tx(en, 'स्वतःला विचारा: "हे मी आई-बाबांना/शिक्षकांना अभिमानाने सांगू शकेन का?"', 'Ask yourself: "Could I tell my parents or teacher about this with pride?"'),
      };
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
