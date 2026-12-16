/* ════════════════════════════════════════
   teach7b.js — the experienced teacher for class 7 बुद्धिमत्ता (owner 2026-12-16). One teacher per 7th-only kind
   (r7*: the first 7th kinds + the 33 guide-book kinds of 2026-12-15), lesson by lesson (मालिका, सांकेतिक भाषा, दिशा व
   बैठक, दिनदर्शिका व वय, अक्षर-अंक, सहसंबंध, वर्गीकरण, वेन, प्रतिमा, अपूर्ण/लपलेली आकृती, आकृती मोजणी, घडी, घड्याळ व
   कोडी, घन व अक्षरमाला, विधाने). The kinds shared with 4th (series, code, rank …) keep their teach4 / teach4b teacher;
   m7ageRatio / m7boat: teach7m.js.
     idea  — समजून घ्या: the rule / pattern in plain words
     steps — the generator's own worked steps (kindTeach.js genSteps; they always end at the answer)
     easy  — पद्धत 2: a quicker way / check backwards, with THIS question's data
     trap  — नेहमीची चूक: the tempting wrong option of THIS question and exactly why it is wrong (recomputed from the
             question's data — the mistake that gives that option); when no option matches, the usual mistake
     tip   — परीक्षेत
   Marathi for mr / mrd / semi (सेमीचा बुद्धिमत्ता = मराठी), English for en (English medium never sees Marathi);
   mrd gets Devanagari digits. Every teacher has a plain fallback (the kind's idea / usual mistake / tip). Own words.
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const E = root.ENGINE; if (!E || !E.teachAdd) return;
  const { OPT, genSteps } = E.teachKit;
  const tx = (en, m, e) => (en ? e : m);
  const DV = '०१२३४५६७८९';
  const dg = s => String(s ?? '').replace(/[०-९]/g, d => DV.indexOf(d));
  const toDv = s => String(s).replace(/[0-9]/g, d => DV[+d]);
  const Qt = q => dg(q.question);
  const OT = (q, k) => dg(q.options?.[k]).trim();
  const SN = s => (dg(s).replace(/(\d),(?=\d\d\d)/g, '$1').match(/[−-]?\d+(?:\.\d+)?/g) || []).map(x => +x.replace('−', '-'));
  const r2 = v => Math.round(v * 100) / 100;
  const F = v => String(r2(v)).replace(/^-/, '−');
  const wr = q => OPT.filter(k => k !== q.answer && q.options?.[k] != null && String(q.options[k]).trim() !== '');
  const optVal = (q, k) => { const n = SN(OT(q, k)); return n.length ? n[0] : NaN; };
  const ansT = q => OT(q, q.answer), ansVal = q => optVal(q, q.answer);
  const near = (a, b) => isFinite(a) && isFinite(b) && Math.abs(a - b) < 0.011;
  const norm = s => dg(s).replace(/\s+/g, '').replace(/−/g, '-').toLowerCase();
  const hit = (q, v) => {
    for (const k of wr(q)) {
      const ok = typeof v === 'function' ? v(OT(q, k), optVal(q, k), k) : typeof v === 'number' ? near(optVal(q, k), v) : norm(OT(q, k)) === norm(v);
      if (ok) return [k, String(q.options[k]).trim()];
    }
    return null;
  };
  // trap: the first [value, why मराठी, why English] whose value is a wrong option of this question
  const trapOf = (q, en, list) => {
    const pref = E.teachKit.prefer; if (pref) list = [...list.filter(c => { try { return c && c[0] != null && c[0] !== '' && !(typeof c[0] === 'number' && !isFinite(c[0])) && (hit(q, c[0]) || [])[0] === pref; } catch { return false; } }), ...list];   // the student's own wrong option first
    for (const c of list) {
      if (!c) continue; const [v, m, e] = c;
      if (v === undefined || v === null || v === '' || (typeof v === 'number' && !isFinite(v))) continue;
      const o = hit(q, v); if (o) return tx(en, `पर्याय ${o[0]} (${o[1]}) मोहात पाडतो: ${m}.`, `Option ${o[0]} (${o[1]}) is the trap: ${e}.`);
    }
    return '';
  };
  // the trap for a wrong option already chosen: [letter, why मराठी, why English]
  const trapAt = (q, en, k, m, e) => { if (!k) return ''; const o = String(q.options[k] ?? '').trim(), b = o ? ` (${o})` : ''; return tx(en, `पर्याय ${k}${b} मोहात पाडतो: ${m}.`, `Option ${k}${b} is the trap: ${e}.`); };
  const wrP = q => OPT.filter(k => k !== q.answer && q.option_images?.[k]);   // picture options (no text)
  const K7 = {};
  const def = (key, base, fn) => {
    K7[key] = (q, en) => {
      const pick = a => (Array.isArray(a) ? tx(en, a[0], a[1]) : a);
      const t = { idea: pick(base.idea), easy: pick(base.easy), trap: pick(base.trap), tip: pick(base.tip) };
      let r = null;
      try { r = fn ? fn(q, en, Qt(q)) : null; } catch (e) { if (root.__T7DBG) (root.__T7ERR = root.__T7ERR || []).push(`${key}: ${e.message}`); }
      if (r) for (const k of ['idea', 'easy', 'trap', 'tip', 'steps']) if (r[k] && (k !== 'steps' || r[k].length)) t[k] = r[k];
      if (q.lang === 'mrd') for (const k of Object.keys(t)) t[k] = Array.isArray(t[k]) ? t[k].map(toDv) : toDv(t[k]);
      return t;
    };
  };
  const ST = q => genSteps(q).map(dg);
  const stepHas = (q, re) => { for (const s of ST(q)) { const m = s.match(re); if (m) return m; } return null; };

  // ── shared data ──
  const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', pl = c => AB.indexOf(c) + 1, lp = n => AB[(((n - 1) % 26) + 26) % 26];
  const DAYS = [['रविवार', 'Sunday'], ['सोमवार', 'Monday'], ['मंगळवार', 'Tuesday'], ['बुधवार', 'Wednesday'], ['गुरुवार', 'Thursday'], ['शुक्रवार', 'Friday'], ['शनिवार', 'Saturday']];
  const dn = (en, i) => DAYS[((i % 7) + 7) % 7][en ? 1 : 0];
  const dayIn = s => { let best = -1, at = 1e9; DAYS.forEach((d, i) => { for (const n of d) { const j = s.indexOf(n); if (j >= 0 && j < at) { at = j; best = i; } } }); return best; };
  const daysAll = s => { const out = []; const re = new RegExp(DAYS.flat().join('|'), 'g'); let m; while ((m = re.exec(s))) out.push(DAYS.findIndex(d => d.includes(m[0]))); return out; };
  const MON = [['जानेवारी', 'January'], ['फेब्रुवारी', 'February'], ['मार्च', 'March'], ['एप्रिल', 'April'], ['मे', 'May'], ['जून', 'June'], ['जुलै', 'July'], ['ऑगस्ट', 'August'], ['सप्टेंबर', 'September'], ['ऑक्टोबर', 'October'], ['नोव्हेंबर', 'November'], ['डिसेंबर', 'December']];
  const monIn = s => MON.findIndex(m => new RegExp(`(^|[\\s(])(${m[0]}|${m[1]})(?=[\\s,.)]|$)`).test(s));
  const wdB = (y, m, d) => new Date(Date.UTC(y, m, d)).getUTCDay();
  const leapB = y => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  const DIR8 = [['उत्तर', 'North'], ['ईशान्य (उत्तर-पूर्व)', 'North-East'], ['पूर्व', 'East'], ['आग्नेय (दक्षिण-पूर्व)', 'South-East'], ['दक्षिण', 'South'], ['नैर्ऋत्य (दक्षिण-पश्चिम)', 'South-West'], ['पश्चिम', 'West'], ['वायव्य (उत्तर-पश्चिम)', 'North-West']];
  const d8 = (en, i) => DIR8[((i % 8) + 8) % 8][en ? 1 : 0];
  const d8Of = s => DIR8.findIndex(d => d.includes(String(s).trim()));
  const D4 = [['उत्तर', 'North'], ['पूर्व', 'East'], ['दक्षिण', 'South'], ['पश्चिम', 'West']], SIDE4 = [['समोर', 'in front'], ['उजवीकडे', 'to the right'], ['मागे', 'behind'], ['डावीकडे', 'to the left']];
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const C2 = n => n * (n - 1) / 2, C3 = n => n * (n - 1) * (n - 2) / 6;
  const isPr = n => { if (n < 2 || !Number.isInteger(n)) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  const nextPr = n => { let m = Math.floor(n) + 1; while (!isPr(m)) m++; return m; };
  const ds = n => String(n).split('').reduce((s, d) => s + +d, 0);
  const ordM = n => `${n}${({ 1: 'ला', 2: 'रा', 3: 'रा', 4: 'था' }[n] || 'वा')}`;
  const ordE = n => `${n}${(n % 100 >= 11 && n % 100 <= 13) ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'}`;
  const uniq = a => [...new Set(a)];
  const chars = s => Array.from(dg(s).replace(/\s+/g, ''));
  const wordsB = s => String(s).replace(/[.,!?"“”]/g, '').split(/\s+/).filter(Boolean);
  const quoted = Q => { const m = Q.match(/"([^"]+)"\s*$/) || Q.match(/"([^"]{12,})"/); return m ? m[1] : ''; };
  // compare a token string with the answer: same tokens in another order / reversed / one place different
  const tokCmp = (a, o) => {
    if (a.length !== o.length) return null;
    const diff = a.map((x, i) => (x !== o[i] ? i : -1)).filter(i => i >= 0);
    return { perm: a.slice().sort().join('') === o.slice().sort().join(''), rev: a.slice().reverse().join('') === o.join(''), diff };
  };
  // the SVG of a picture → its texts / lines
  const svgOf = u => {
    try {
      u = String(u || ''); if (u.startsWith('<svg')) return u; const i = u.indexOf('base64,'); if (i < 0) return '';
      const b = u.slice(i + 7), bin = typeof root.atob === 'function' ? root.atob(b) : (typeof Buffer !== 'undefined' ? Buffer.from(b, 'base64').toString('binary') : '');
      return decodeURIComponent(escape(bin));
    } catch { return ''; }
  };
  const svgTexts = u => { const s = svgOf(u), out = [], re = /<text x="([-\d.]+)" y="([-\d.]+)"[^>]*>([^<]*)<\/text>/g; let m; while ((m = re.exec(s))) out.push({ x: +m[1], y: +m[2], s: dg(m[3]) }); return out; };
  const svgLines = u => { const s = svgOf(u), out = [], re = /<line x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"([^>]*)\/>/g; let m; while ((m = re.exec(s))) out.push({ p: [+m[1], +m[2], +m[3], +m[4]], a: m[5] }); return out; };

  /* ═════════════ मालिका ═════════════ */
  const seqTrap = (q, en, aT, toks, hint) => {
    for (const k of wr(q)) {
      const o = toks(OT(q, k)), c = tokCmp(aT, o); if (!c) continue;
      if (c.diff.length === 1) { const i = c.diff[0]; return trapAt(q, en, k, `${i + 1} व्या जागी ${o[i]} नव्हे, ${aT[i]} येते${hint ? ` — ${hint[0]}` : ''}`, `place ${i + 1} needs ${aT[i]}, not ${o[i]}${hint ? ` — ${hint[1]}` : ''}`); }
    }
    for (const k of wr(q)) {
      const o = toks(OT(q, k)), c = tokCmp(aT, o); if (!c) continue;
      if (c.rev) return trapAt(q, en, k, 'पदे बरोबर पण उलट्या क्रमाने वाचली', 'the right terms, but read in reverse order');
      if (c.perm) return trapAt(q, en, k, `तीच पदे (${o.join(' ')}) पण क्रम चुकला — प्रत्येक रिकामी जागा तिच्याच जागेच्या पदाने भरायची, डावीकडून क्रमाने`, `the same terms (${o.join(' ')}) in the wrong order — each blank takes the term of its own place, from left to right`);
    }
    return '';
  };
  def('r7rhythm', {
    idea: ['लयीच्या मालिकेत काही पदांचा एक गट पुन्हा पुन्हा येतो — जसे गाण्याचे ध्रुपद. गट सापडला की प्रत्येक ? च्या जागी गटातले त्याच जागेचे पद येते.', 'In a rhythm series a group of terms comes again and again — like the chorus of a song. Once the group is found, each ? gets the term at the same place of the group.'],
    easy: ['पहिले पद पुन्हा कुठे येते ते पाहा — तेवढी गटाची लांबी. मग मालिका गटांत तोडून एका गटाखाली दुसरा लिहा.', 'See where the first term comes again — that is the length of the group. Then cut the series into groups and write one under the other.'],
    trap: ['पर्यायात तीच पदे वेगळ्या क्रमाने दिलेली असतात — ? डावीकडून क्रमाने भरा.', 'The options give the same terms in another order — fill the ? marks from left to right.'],
    tip: ['उत्तर निवडल्यावर पूर्ण मालिका एकदा मनात वाचा — गट तुटत नाही ना ते पाहा.', 'After choosing, read the whole series once — check that no group breaks.'],
  }, (q, en, Q) => {
    const g = stepHas(q, /\((\d+) (?:पदे|terms)\): (.+)$/); if (!g) return null;
    const p = +g[1], blk = g[2].trim().split(/\s+/), aT = chars(ansT(q));
    const next = /पुढील दोन पदे|next two terms/.test(Q);
    return {
      easy: next ? tx(en, `गट (${p} पदे): ${blk.join(' ')}. मालिका गटाच्या शेवटी थांबली आहे, म्हणून पुढे पुन्हा गटाची सुरुवात: ${blk[0]} ${blk[1]}.`, `The group (${p} terms): ${blk.join(' ')}. The series stops at the end of a group, so the group starts again: ${blk[0]} ${blk[1]}.`)
        : tx(en, `गट (${p} पदे): ${blk.join(' ')}. प्रत्येक ? पासून ${p} पदे मागे किंवा पुढे जे पद आहे तेच ? च्या जागी — कारण गट दर ${p} पदांनी पुन्हा सुरू होतो.`, `The group (${p} terms): ${blk.join(' ')}. Each ? equals the term ${p} places before or after it — because the group starts again every ${p} terms.`),
      trap: seqTrap(q, en, aT, chars, [`गटातील त्या जागेचे पद पाहा`, 'look at that place in the group']),
    };
  });
  def('r7rhythm2', {
    idea: ['इथे गट नुसता पुन्हा येत नाही, तर बदलत येतो: फिरतो (abc → bca), आरशासारखा उलटतो (abc → cba) किंवा वाढतो (a, bb, ccc). आधी बदलाचा नियम शोधा.', 'Here the block does not just repeat, it changes: it turns (abc → bca), flips like a mirror (abc → cba) or grows (a, bb, ccc). First find the rule of the change.'],
    easy: ['मालिका 3–4 चिन्हांच्या गटांत तोडा; पहिला पूर्ण गट आणि दुसरा गट यांची तुलना केली की नियम दिसतो.', 'Cut the series into blocks of 3–4; comparing the first full block with the second shows the rule.'],
    trap: ['रिकाम्या जागांतील चिन्हे बरोबर पण क्रम चुकलेला पर्याय असतो.', 'One option has the right signs in the wrong order.'],
    tip: ['निवडलेले उत्तर मालिकेत भरून पूर्ण मालिका एकदा वाचा.', 'Put your answer into the blanks and read the whole series once.'],
  }, (q, en) => {
    const f = stepHas(q, /^(?:पूर्ण मालिका|Full series): (.+)$/); if (!f) return null;
    const seq = f[1].trim().split(/\s+/), aT = chars(ansT(q));
    const how = stepHas(q, /^(.*?(?:फिरतो|आरशातील|1, 2, 3|turns|mirror|1, 2, 3).*)$/);
    return {
      easy: tx(en, `पूर्ण मालिका लिहा: ${seq.join(' ')}. ${how ? how[1] : ''} — आता फक्त रिकाम्या जागांचे पद डावीकडून वाचा: ${aT.join(', ')}.`, `Write the full series: ${seq.join(' ')}. ${how ? how[1] : ''} — now read only the blanks from the left: ${aT.join(', ')}.`),
      trap: seqTrap(q, en, aT, chars, ['बदललेल्या गटात त्या जागी काय येते ते पाहा', 'see what the changed block has at that place']),
    };
  });
  def('r7series2', {
    idea: ['संख्यामालिकेत नियम फरकात (मूळ संख्या, विषम संख्या), गुणाकारात (× 2 − 1, × 1, × 2, × 3 …) किंवा वर्ग/घनात लपलेला असतो. आधी लगतच्या पदांतील फरक लिहा.', 'A number series hides its rule in the differences (primes, odd numbers), in multiplying (× 2 − 1, × 1, × 2, × 3 …) or in squares and cubes. First write the differences.'],
    easy: ['फरक नियमित नसेल तर भागाकार पाहा; तेही नसेल तर पदांजवळ वर्ग/घन (1, 4, 9 … / 1, 8, 27 …) आहेत का ते पाहा.', 'If the differences are not regular, try dividing; if not, see whether squares or cubes (1, 4, 9 … / 1, 8, 27 …) are close to the terms.'],
    trap: ['शेजारच्या पदांची सरासरी किंवा मागचा फरक तसाच घेणे — फरक बदलत असताना ते चूक.', 'Taking the average of the neighbours, or repeating the last difference — wrong when the differences change.'],
    tip: ['नियम सापडला की तो सर्व पदांवर तपासा; एकाच जोडीवर थांबू नका.', 'Once you have a rule, test it on every term, not only on one pair.'],
  }, (q, en, Q) => {
    const f = stepHas(q, /^(?:पूर्ण मालिका|Full series): (.+)$/); if (!f) return null;
    const t = f[1].split(',').map(x => +x.trim()), line = Q.split('\n').pop(), sh = line.split(',').map(x => x.trim()), h = sh.indexOf('?');
    if (h < 0 || t.length !== sh.length) return null;
    const d = t.slice(1).map((x, i) => r2(x - t[i])), a = t[h];
    const rat = t.every(x => x) ? t.slice(1).map((x, i) => r2(x / t[i])) : [];
    const mult = rat.length && rat.every(r => Number.isInteger(r)) && !d.every(x => x === d[0]);
    return {
      easy: tx(en, `फरक लिहा: ${d.map(F).join(', ')}${mult ? `; किंवा भागाकार: ${rat.map(F).join(', ')}` : ''}. यावरून ? = ${F(a)}.`, `Write the differences: ${d.map(F).join(', ')}${mult ? `; or the ratios: ${rat.map(F).join(', ')}` : ''}. So ? = ${F(a)}.`),
      trap: trapOf(q, en, [h > 0 && h < t.length - 1 ? [r2((t[h - 1] + t[h + 1]) / 2), `${F(t[h - 1])} व ${F(t[h + 1])} यांची सरासरी घेतली — पण फरक समान नाहीत (${d.map(F).join(', ')})`, `the average of ${F(t[h - 1])} and ${F(t[h + 1])} — but the differences are not equal (${d.map(F).join(', ')})`] : null,
        h > 1 ? [r2(2 * t[h - 1] - t[h - 2]), `मागचा फरक ${F(t[h - 1] - t[h - 2])} तसाच पुढे घेतला — पण इथे फरक बदलतो`, `the last difference ${F(t[h - 1] - t[h - 2])} was used again — but here the difference changes`] : null,
        [a + 1, 'हिशोबात 1 जास्त झाला — नियम पुन्हा लावून पाहा', 'the sum came out one too many — apply the rule again'], [a - 1, 'हिशोबात 1 कमी झाला — नियम पुन्हा लावून पाहा', 'the sum came out one short — apply the rule again'],
        [r2(a + 0.25), 'दशांश जोडताना चूक झाली', 'a slip while adding the decimals'], [r2(a - 0.25), 'दशांश जोडताना चूक झाली', 'a slip while adding the decimals']]),
    };
  });
  def('r7wordSeries', {
    idea: ['अक्षरगट मालिकेत एकाच वेळी दोन गोष्टी बदलतात — कोणते अक्षर आणि किती वेळा / कोणत्या क्रमाने / सोबतची संख्या. दोन्ही वेगवेगळ्या तपासा.', 'In a letter-group series two things change at once — which letter and how many times / in which order / the number with it. Check both separately.'],
    easy: ['पहिल्या दोन पदांत काय बदलले ते बाणाने दाखवा; तोच बदल शेवटच्या पदावर करा.', 'Mark with an arrow what changed between the first two terms; do the same change on the last term.'],
    trap: ['एकच भाग बरोबर (अक्षर बरोबर पण संख्या चुकली) असलेला पर्याय निवडणे.', 'Picking an option where only one part is right (the letter right but the count wrong).'],
    tip: ['A = 1 … Z = 26 आणि विरुद्ध अक्षरे (बेरीज 27) तोंडपाठ ठेवा.', 'Know A = 1 … Z = 26 and the opposite letters (places add up to 27) by heart.'],
  }, (q, en, Q) => {
    const terms = Q.split('\n').pop().split(',').map(x => x.trim()).filter(x => x && x !== '?'), a = ansT(q); if (terms.length < 3) return null;
    if (/^([A-Z])\1{4}$/.test(a)) {
      const L = terms.map(x => x[0]), k = pl(L[1]) - pl(L[0]);
      return { easy: tx(en, `अक्षरे: ${L.join(', ')} → दर वेळी ${k} ने पुढे → ${a[0]}; वेळा: 1, 2, 3, 4 → 5. म्हणून ${a}.`, `Letters: ${L.join(', ')} → ${k} on each time → ${a[0]}; times: 1, 2, 3, 4 → 5. So ${a}.`),
        trap: trapOf(q, en, [[a[0].repeat(4), `अक्षर बरोबर पण 4 वेळाच — पाचव्या पदात अक्षर 5 वेळा येते`, `the right letter but only 4 times — the fifth term has it 5 times`], [L[3].repeat(5), `अक्षर ${L[3]} पुढे सरकवले नाही — ${L[3]} नंतर ${k} ने पुढे ${a[0]}`, `the letter ${L[3]} was not moved on — ${k} after ${L[3]} is ${a[0]}`], [t => /^([A-Z])\1{4}$/.test(t), `संख्या बरोबर पण अक्षर चुकले — ${L.join(', ')} नंतर ${a[0]}`, `the count is right but the letter is wrong — after ${L.join(', ')} comes ${a[0]}`]]) };
    }
    if (/^[A-Z]\d+$/.test(a)) {
      const L = a[0], n = +a.slice(1);
      return { easy: tx(en, `प्रत्येक पदातील संख्या = त्या अक्षराचे स्थान (${terms.slice(0, 2).join(', ')}). पुढचे अक्षर ${L} = ${pl(L)} → ${a}.`, `In each term the number is the place of its letter (${terms.slice(0, 2).join(', ')}). The next letter ${L} = ${pl(L)} → ${a}.`),
        trap: trapOf(q, en, [[t => /^[A-Z]\d+$/.test(t) && t[0] === L, `अक्षर बरोबर पण संख्या चुकली — ${L} चे स्थान ${n}`, `the letter is right but the number is wrong — ${L} is at place ${n}`], [t => /^[A-Z]\d+$/.test(t) && +t.slice(1) === n, `संख्या ${n} बरोबर, पण ${n} व्या स्थानी ${L} आहे, दुसरे अक्षर नाही`, `the number ${n} is right, but the letter at place ${n} is ${L}`], [t => /^[A-Z]\d+$/.test(t), `अक्षर व संख्या जुळत नाहीत — संख्या म्हणजे अक्षराचे स्थान`, `the letter and number do not match — the number is the letter's place`]]) };
    }
    if (/^[A-Z]{2}$/.test(a)) {
      return { easy: tx(en, `पहिले अक्षर: ${terms.map(x => x[0]).join(', ')} → ${a[0]}; दुसरे त्याचे विरुद्ध: ${pl(a[0])} + ${pl(a[1])} = 27 → ${a}.`, `First letters: ${terms.map(x => x[0]).join(', ')} → ${a[0]}; the second is its opposite: ${pl(a[0])} + ${pl(a[1])} = 27 → ${a}.`),
        trap: trapOf(q, en, [[t => /^[A-Z]{2}$/.test(t) && t[0] === a[0], `पहिले अक्षर बरोबर, पण दुसरे अक्षर विरुद्ध नाही — स्थानांची बेरीज 27 हवी (${a[0]} ↔ ${a[1]})`, `the first letter is right, but the second is not its opposite — the places must add up to 27 (${a[0]} ↔ ${a[1]})`], [t => /^[A-Z]{2}$/.test(t) && pl(t[0]) + pl(t[1]) === 27, `ही विरुद्ध जोडी आहे पण पहिले अक्षर मालिकेत पुढचे नाही — पुढचे ${a[0]}`, `this is an opposite pair, but its first letter is not the next one — the next is ${a[0]}`], [t => /^[A-Z]{2}$/.test(t), 'दोन्ही अक्षरे तपासली नाहीत', 'both letters were not checked']]) };
    }
    if (/^[A-Z]{5}$/.test(a) && terms.length >= 4) {
      const W = terms[0];
      return { easy: tx(en, `प्रत्येक वेळी पहिले अक्षर उचलून शेवटी: ${terms[terms.length - 1]} → ${terms[terms.length - 1].slice(1)} + ${terms[terms.length - 1][0]} = ${a}.`, `Each time the first letter goes to the end: ${terms[terms.length - 1]} → ${terms[terms.length - 1].slice(1)} + ${terms[terms.length - 1][0]} = ${a}.`),
        trap: trapOf(q, en, [[W, `हे पहिलेच पद — ${W.length} वेळा फिरवल्यावर ते परत येते, इथे ${terms.length} वेळा फिरवले`, `this is the first term — it comes back after ${W.length} moves; here it has moved ${terms.length} times`], [a.split('').reverse().join(''), 'बरोबर पदाचे अक्षर उलट्या क्रमाने वाचले', 'the right term read backwards'], [t => t.length === 5, `एकच अक्षर हलवायचे: शेवटच्या पदाचे पहिले अक्षर (${terms[terms.length - 1][0]}) शेवटी`, `move just one letter: the first letter of the last term (${terms[terms.length - 1][0]}) to the end`]]) };
    }
    return null;
  });

  /* ═════════════ सांकेतिक भाषा ═════════════ */
  // the letter (word) ↔ code deduction from shuffled codes: a letter's code = in every code of a word with it, in no code of a word without it
  const deduce = pairs => {
    const map = {}, items = uniq(pairs.flatMap(p => p[0]));
    for (const L of items) { let c = null; for (const [w, cs] of pairs) { if (w.includes(L)) c = c === null ? cs.slice() : c.filter(x => cs.includes(x)); } for (const [w, cs] of pairs) if (!w.includes(L)) c = c.filter(x => !cs.includes(x)); if (c && c.length === 1) map[L] = c[0]; }
    return map;
  };
  def('r7setCode', {
    idea: ['इथे संकेत (अंक/चिन्हे) क्रमाने दिलेले नसतात. म्हणून क्रम नाही, तर "कोणते अक्षर कोणत्या शब्दांत" हे पाहायचे: जे अक्षर तिन्ही शब्दांत, त्याचा संकेत तिन्ही संकेतांत.', 'Here the codes are not in order. So do not use positions — use "which letter is in which words": a letter in all three words has its code in all three codes.'],
    easy: ['तिन्ही संकेतांत असलेला संकेत → तिन्ही शब्दांतले अक्षर; दोनच संकेतांत असलेला → त्या दोन शब्दांतले अक्षर; उरलेले आपोआप.', 'The code in all three → the letter in all three words; a code in only two → the letter in those two words; the rest follow.'],
    trap: ['एकाच शब्दातील दोन अक्षरांचे संकेत अदलाबदल करणे.', 'Swapping the codes of two letters of the same word.'],
    tip: ['आधी सर्व अक्षरांची संकेत-यादी लिहा, मग विचारलेला शब्द लिहा.', 'First write the code of every letter, then write the asked word.'],
  }, (q, en, Q) => {
    const sym = !/'/.test(Q.split(/तर|Then|In the same code/)[0]);
    const re = en ? /([A-Za-z]+) is written as ('?)([^,']+?)\2(?=, |\.)/g : /([A-Za-z]+) हे ('?)([^,']+?)\2(?=, | असे)/g;
    const pairs = []; let m; while ((m = re.exec(Q))) pairs.push([m[1].split(''), sym ? m[3].trim().split(/\s+/) : m[3].trim().split('')]);
    if (pairs.length !== 3) return null;
    const map = deduce(pairs), inv = {}; for (const [L, c] of Object.entries(map)) inv[c] = L;
    const list = Object.entries(map).map(([L, c]) => `${L} = ${c}`).join(', ');
    const J = sym ? ' ' : '', toks = s => (sym ? s.trim().split(/\s+/) : s.replace(/'/g, '').trim().split(''));
    const where = L => pairs.filter(p => p[0].includes(L)).map(p => p[0].join('')).join(', ');
    let trap = '';
    if (/कसे लिहाल|how will/.test(Q)) {
      const ask = (Q.match(/भाषेत ([A-Za-z]+) कसे लिहाल/) || Q.match(/how will ([A-Za-z]+) be written/) || [])[1]; if (!ask) return null;
      const right = ask.split('').map(L => map[L]); if (right.join(J) !== toks(ansT(q)).join(J) && right.slice().sort().join() !== toks(ansT(q)).slice().sort().join()) return null;
      for (const k of wr(q)) {
        const o = toks(OT(q, k)), bad = o.find(c => !right.includes(c));
        if (bad && inv[bad]) { trap = trapAt(q, en, k, `"${bad}" हा ${inv[bad]} चा संकेत (${inv[bad]} आहे ${where(inv[bad])} मध्ये) — ${ask} मध्ये ${inv[bad]} नाही`, `"${bad}" is the code of ${inv[bad]} (found in ${where(inv[bad])}) — ${ask} has no ${inv[bad]}`); break; }
        if (bad) { trap = trapAt(q, en, k, `"${bad}" हा संकेत दिलेल्या कोणत्याच शब्दात नाही`, `the code "${bad}" is not in any given word`); break; }
        if (o.join(J) !== right.join(J) && o.slice().sort().join() === right.slice().sort().join()) { trap = trapAt(q, en, k, 'संकेत बरोबर पण त्यांचा क्रम शब्दातील अक्षरांच्या क्रमाप्रमाणे नाही', 'the right codes, but not in the order of the letters of the word'); break; }
      }
      return { easy: tx(en, `संकेत-यादी: ${list}. ${ask} → ${right.join(J)}.`, `The code list: ${list}. ${ask} → ${right.join(J)}.`), trap };
    }
    if (/कोणत्या अक्षरासाठी|which letter/.test(Q)) {
      const c = (Q.match(/तर '?(.+?)'? हा संकेत कोणत्या/) || Q.match(/which letter is coded as '?(.+?)'?\?/) || [])[1]; if (!c || inv[c.trim()] !== ansT(q)) return null;
      for (const k of wr(q)) { const L = OT(q, k); if (map[L]) { trap = trapAt(q, en, k, `${L} चा संकेत ${map[L]} (${L} आहे ${where(L)} मध्ये), ${c} नाही`, `the code of ${L} is ${map[L]} (it is in ${where(L)}), not ${c}`); break; } }
      return { easy: tx(en, `संकेत-यादी: ${list}. ${c.trim()} → ${ansT(q)}.`, `The code list: ${list}. ${c.trim()} → ${ansT(q)}.`), trap };
    }
    const code = (Q.match(/तर (.+?) हा संकेत कोणत्या शब्दाचा/) || Q.match(/Then which word is written as (.+?)\?/) || [])[1]; if (!code) return null;
    const ct = toks(code), word = ct.map(c => inv[c]).join(''); if (!word || word.length !== ct.length) return null;
    for (const k of wr(q)) { const o = OT(q, k).split(''), bad = o.find(L => !word.includes(L)); if (bad) { trap = trapAt(q, en, k, `${bad} चा संकेत ${map[bad] || '?'} — तो "${code.trim()}" मध्ये नाही`, `the code of ${bad} is ${map[bad] || '?'} — it is not in "${code.trim()}"`); break; } }
    return { easy: tx(en, `संकेत-यादी: ${list}. ${code.trim()} → ${word}.`, `The code list: ${list}. ${code.trim()} → ${word}.`), trap };
  });
  def('r7symCalc', {
    idea: ['चिन्हांची क्रिया म्हणजे साधा हिशोब वेशात: प्रत्येक चिन्हाऐवजी तक्त्यातील संख्या ठेवा आणि BODMAS प्रमाणे — आधी × व ÷ (डावीकडून), मग + व −.', 'A sum of symbols is an ordinary sum in disguise: put the number of each symbol from the table and follow BODMAS — × and ÷ first (from the left), then + and −.'],
    easy: ['उत्तराची संख्या मिळाली की ती तक्त्यात शोधा आणि तिचे चिन्ह निवडा.', 'Once you have the number, find it in the table and pick its symbol.'],
    trap: ['डावीकडून सरळ क्रमाने सोडवणे (आधी +, मग ×).', 'Working straight from the left (+ before ×).'],
    tip: ['चिन्हांखाली संख्या पेन्सिलने लिहा — गोंधळ होत नाही.', 'Write each symbol\'s number under it in pencil — no mix-ups.'],
  }, (q, en, Q) => {
    const s1 = stepHas(q, /^(?:चिन्हांच्या जागी संख्या|Numbers in place of the symbols): (.+)$/); if (!s1) return null;
    const tk = s1[1].trim().split(/\s+/).map((x, i) => (i % 2 ? x : +x));
    const OPS = { '×': (a, b) => a * b, '÷': (a, b) => a / b, '+': (a, b) => a + b, '−': (a, b) => a - b };
    const t = tk.slice(); for (let i = 1; i < t.length;) { if (t[i] === '×' || t[i] === '÷') t.splice(i - 1, 3, OPS[t[i]](t[i - 1], t[i + 1])); else i += 2; }
    let v = t[0]; for (let i = 1; i < t.length; i += 2) v = OPS[t[i]](v, t[i + 1]);
    let lr = tk[0]; for (let i = 1; i < tk.length; i += 2) lr = OPS[tk[i]](lr, tk[i + 1]);
    const toNum = /उत्तर संख्येत|answer as a number/.test(Q);
    const T = svgTexts(q.image), top = T.filter(x => Math.abs(x.y - 23) < 2 && /^\d+$/.test(x.s)), bot = T.filter(x => Math.abs(x.y - 55) < 2);
    const sym = n => { const a = top.find(x => +x.s === n); if (!a) return null; const b = bot.find(x => Math.abs(x.x - a.x) < 2); return b ? b.s : null; };
    if (toNum ? v !== ansVal(q) : sym(v) !== ansT(q)) return null;
    const show = n => (toNum ? n : sym(n));
    return {
      easy: tx(en, `${s1[1]} → आधी × व ÷, मग + व −: ${tk.join(' ')} = ${v}${toNum ? '' : `; तक्त्यात ${v} चे चिन्ह ${sym(v)}`}. उलट तपासणी: ${v} चे चिन्ह/संख्या पर्यायात एकदाच आहे.`, `${s1[1]} → × and ÷ first: ${tk.join(' ')} = ${v}${toNum ? '' : `; in the table ${v} is ${sym(v)}`}.`),
      trap: trapOf(q, en, [Number.isInteger(lr) && lr !== v ? [show(lr), `डावीकडून सरळ क्रमाने सोडवले तर ${lr} येते — पण BODMAS: आधी × व ÷`, `working straight from the left gives ${lr} — but BODMAS: × and ÷ come first`] : null,
        [show(v + 1), `हे ${v + 1} चे ${toNum ? 'उत्तर' : 'चिन्ह'} — हिशोबात 1 जास्त`, `this is ${v + 1} — one too many`], [show(v - 1), `हे ${v - 1} चे ${toNum ? 'उत्तर' : 'चिन्ह'} — हिशोबात 1 कमी`, `this is ${v - 1} — one short`], [show(tk[0]), 'हे पहिल्याच चिन्हाची संख्या — क्रिया केलीच नाही', 'this is just the first symbol\'s number — no sum done']]),
    };
  });
  def('r7sentCode', {
    idea: ['वाक्यांच्या संकेतात शब्दांचा व अंकांचा क्रम सारखा नसतो. पण जो शब्द दोन वाक्यांत आहे, त्याचा अंकही त्या दोन संकेतांत असतो — सामाईक शब्द ↔ सामाईक अंक.', 'In a sentence code the words and digits are not in the same order. But a word that is in two sentences has its digit in both codes — common word ↔ common digit.'],
    easy: ['शब्द ज्या वाक्यांत आहे त्यांच्या संकेतांतील सामाईक अंक घ्या, आणि शब्द नसलेल्या वाक्याचे अंक काढून टाका.', 'Take the digit common to the codes of the sentences with the word, and strike out the digits of a sentence without it.'],
    trap: ['पहिल्या वाक्यातील अंक त्याच क्रमाने शब्दांना लावणे.', 'Giving the digits to the words in the order they are written.'],
    tip: ['तीन वाक्ये, पाच शब्द — प्रत्येक शब्दाचा अंक ठरवून ठेवा; पुढचा प्रश्नही लगेच सुटतो.', 'Three sentences, five words — fix every word\'s digit; the next question is then quick too.'],
  }, (q, en, Q) => {
    const L = [...Q.matchAll(/'([^']+)' = ([\d ]+)/g)].map(m => [m[1].trim().split(/\s+/), m[2].trim().split(/\s+/)]); if (L.length !== 3) return null;
    const w = (Q.match(/तर '([^']+)' साठी|stands for '([^']+)'/) || []).slice(1).find(Boolean); if (!w) return null;
    const inS = L.map((s, i) => (s[0].includes(w) ? i : -1)).filter(i => i >= 0), outS = L.map((s, i) => (s[0].includes(w) ? -1 : i)).filter(i => i >= 0);
    let c = null; inS.forEach(i => { c = c === null ? L[i][1].slice() : c.filter(x => L[i][1].includes(x)); }); outS.forEach(i => { c = c.filter(x => !L[i][1].includes(x)); });
    if (!c || c.length !== 1 || c[0] !== ansT(q)) return null;
    const common = inS.reduce((a, i) => (a === null ? L[i][1].slice() : a.filter(x => L[i][1].includes(x))), null);
    let trap = '';
    for (const k of wr(q)) { const d = OT(q, k); const j = outS.find(i => L[i][1].includes(d)); if (common.includes(d) && j !== undefined) { trap = trapAt(q, en, k, `${d} हा '${w}' च्या वाक्यांत आहे, पण वाक्य ${j + 1} मध्येही आहे — तिथे '${w}' नाही, म्हणून ${d} दुसऱ्या शब्दाचा`, `${d} is in the sentences with '${w}', but also in sentence ${j + 1}, which has no '${w}' — so ${d} belongs to another word`); break; } }
    if (!trap) for (const k of wr(q)) { const d = OT(q, k), j = inS.find(i => !L[i][1].includes(d)); if (j !== undefined) { trap = trapAt(q, en, k, `वाक्य ${j + 1} मध्ये '${w}' आहे पण त्याच्या संकेतात ${d} नाही`, `sentence ${j + 1} has '${w}' but its code has no ${d}`); break; } }
    return {
      easy: tx(en, `'${w}' वाक्य ${inS.map(i => i + 1).join(', ')} मध्ये → सामाईक अंक ${common.join(', ')}${outS.length ? `; वाक्य ${outS.map(i => i + 1).join(', ')} मध्ये '${w}' नाही → त्यांचे अंक बाद` : ''} → ${c[0]}.`, `'${w}' is in sentence ${inS.map(i => i + 1).join(', ')} → common digits ${common.join(', ')}${outS.length ? `; sentence ${outS.map(i => i + 1).join(', ')} has no '${w}' → strike out its digits` : ''} → ${c[0]}.`),
      trap,
    };
  });

  /* ═════════════ दिशा, बैठक, सावली, कोडे ═════════════ */
  def('r7headstand', {
    idea: ['वळणे मोजताना एक दिशा-चक्र डोळ्यासमोर ठेवा: उजवीकडे काटकोन = घड्याळाच्या दिशेने 90°, डावीकडे = उलट. तोंडाची दिशा कळली की उजवा हात तोंडाच्या उजवीकडे 90°, डावा 90° डावीकडे. शीर्षासनात माणूस पुढे वाकून डोके टेकवतो — हात जागा बदलत नाहीत.', 'For turns keep a direction wheel in mind: a right turn = 90° clockwise, a left turn = 90° the other way. Once the facing is known, the right hand points 90° to its right and the left hand 90° to its left. In Shirshasana a person bends forward and puts the head down — the hands do not change sides.'],
    easy: ['उजवीकडे दोनदा काटकोन = मागे वळणे (तोंड उलट दिशेला). प्रत्येक वळणानंतर तोंडाची दिशा लिहा.', 'Two right angles to one side = turning back (facing the other way). Write the facing after every turn.'],
    trap: ['शीर्षासन (डोके खाली) म्हणून उजवा-डावा उलटे करणे.', 'Swapping right and left because of the headstand.'],
    tip: ['कागदावर + काढून उ, पू, द, प लिहा आणि बोटाने वळणे करा.', 'Draw a + with N, E, S, W and make the turns with your finger.'],
  }, (q, en, Q) => {
    const p = stepHas(q, /^(?:तोंड|Facing): (.+)$/); if (!p) return null;
    const path = p[1].split('→').map(x => d8Of(x)); if (path.some(i => i < 0)) return null;
    const right = /उजवा हात|right hand/.test(Q), head = /शीर्षासन|Shirshasana/.test(Q), f0 = path[0], f = path[path.length - 1], h = (f + (right ? 2 : 6)) % 8;
    if (d8(en, h) !== ansT(q)) return null;
    const hm = tx(en, right ? 'उजवा' : 'डावा', right ? 'right' : 'left');
    return {
      easy: tx(en, `तोंड: ${path.map(i => d8(en, i)).join(' → ')}. ${d8(en, f)} कडे तोंड असताना ${hm} हात ${right ? 'उजवीकडे' : 'डावीकडे'} 90° → ${d8(en, h)}.${head ? ' शीर्षासनात हात तिथेच राहतो.' : ''}`, `Facing: ${path.map(i => d8(en, i)).join(' → ')}. Facing ${d8(en, f)}, the ${hm} hand is 90° to the ${hm} → ${d8(en, h)}.${head ? ' In Shirshasana the hand stays there.' : ''}`),
      trap: trapOf(q, en, [head ? [d8(en, h + 4), 'डोके खाली गेले म्हणून हात उलटले असे धरले — पण पुढे वाकून डोके टेकवल्याने हात जिथे होते तिथेच राहतात', 'the hands were taken as swapped because the head went down — but bending forward keeps the hands where they were'] : [d8(en, h + 4), `उजवा-डावा उलटा घेतला — ${hm} हात तोंडाच्या ${right ? 'उजवीकडे' : 'डावीकडे'}`, `right and left got swapped — the ${hm} hand is to the ${hm} of the face`],
        [d8(en, f), 'ही तोंडाची दिशा — हाताची दिशा विचारली', 'this is where the face points — the hand is asked'], [d8(en, f + 4), 'ही पाठीची दिशा', 'this is where the back points'],
        [d8(en, f0 + (right ? 2 : 6)), 'वळण्याआधीची हाताची दिशा — वळणे विसरली', 'the hand before the turns — the turns were forgotten']]),
    };
  });
  def('r7rankPlus', {
    idea: ['रांगेचे प्रश्न आकृतीने सुटतात: एक रेषा काढा, मुलांना खुणा करा आणि दोन्ही टोकांपासून मोजा. नियम: डावीकडून क्रमांक + उजवीकडून क्रमांक = एकूण + 1 (कारण ते मूल दोनदा मोजले जाते).', 'Row questions are solved with a sketch: draw a line, mark the children and count from both ends. Rule: place from the left + place from the right = total + 1 (that child is counted twice).'],
    easy: ['प्रत्येक आकडा आकृतीत कुठे येतो ते आधी ठरवा, मगच बेरीज/वजाबाकी.', 'First place every number on the sketch, only then add or subtract.'],
    trap: ['प्रत्येक वेळी 1 वजा करणे — दोन वेगवेगळी मुले असतील तर 1 वजा होत नाही.', 'Taking 1 away every time — with two different children nothing is subtracted.'],
    tip: ['आकृती 10 सेकंदांत काढा — उत्तर चुकत नाही.', 'A 10-second sketch saves the answer.'],
  }, (q, en, Q) => {
    const n = SN(Q), a = ansVal(q);
    if (/एकूण किती मुले आहेत|How many children are there in the row/.test(Q)) {
      const [p, qq, m] = n; if (p + qq + m !== a) return null;
      return { easy: tx(en, `डावे टोक ते पहिले मूल ${p}, मध्ये ${m}, दुसरे मूल ते उजवे टोक ${qq}: ${p} + ${m} + ${qq} = ${a}.`, `Left end to the first child: ${p}, between: ${m}, second child to the right end: ${qq}: ${p} + ${m} + ${qq} = ${a}.`),
        trap: trapOf(q, en, [[a - 1, `"डावीकडून + उजवीकडून − 1" हा नियम एकाच मुलासाठी; इथे दोन वेगळी मुले आणि त्यांच्या मध्ये ${m} मुले, म्हणून 1 वजा नाही`, `"left + right − 1" is for one child; here there are two different children with ${m} between them, so nothing is taken away`], [p + qq + m - 2, 'दोघांना मधल्या मुलांतही धरून 2 वजा केले', 'the two were also counted among the middle ones and 2 was taken away'], [a + 1, 'एक मूल दोनदा मोजले', 'one child counted twice'], [p + qq - m - 1, 'मधली मुले वजा केली — ती मिळवायची', 'the middle children were subtracted — they must be added']]) };
    }
    if (/वर्तुळात|in a circle/.test(Q)) {
      const N = n[0], k = n[n.length - 1], h = N / 2; if (((k - 1 + h) % N) + 1 !== a) return null;
      return { easy: tx(en, `समोरचे मूल अर्धे वर्तुळ दूर: ${N} ÷ 2 = ${h}. ${k} ${k + h > N ? `+ ${h} − ${N}` : `+ ${h}`} = ${a}. तपासा: ${a} ${a > h ? `− ${h}` : `+ ${h}`} = ${k} ✔.`, `The opposite child is half the circle away: ${N} ÷ 2 = ${h}. ${k} ${k + h > N ? `+ ${h} − ${N}` : `+ ${h}`} = ${a}. Check: ${a} ${a > h ? `− ${h}` : `+ ${h}`} = ${k} ✔.`),
        trap: trapOf(q, en, [[N - k, `${N} − ${k} केले — समोरचा क्रमांक = क्रमांक ± ${h}`, `${N} − ${k} was done — the opposite number = number ± ${h}`], [(a % N) + 1, 'अर्ध्या वर्तुळापेक्षा एक जागा पुढे गेले', 'went one place beyond half the circle'], [((a + N - 2) % N) + 1, 'अर्ध्या वर्तुळापेक्षा एक जागा कमी', 'stopped one place before half the circle']]) };
    }
    if (/माळेत|Beads/.test(Q)) {
      const body = Q.split(/आहेत: |order: /)[1] || '', all = body.split(/, …|, \.\.\./)[0].split(',').map(x => x.trim()); let c = 0;
      for (let L = 1; L <= all.length; L++) if (all.every((x, i) => x === all[i % L])) { c = L; break; }
      const pat = all.slice(0, c), N = n[n.length - 1], r = (N - 1) % c; if (!c || pat[r] !== ansT(q)) return null;
      return { easy: tx(en, `एका गटात ${c} मणी (${pat.join(', ')}). ${N} ÷ ${c} → बाकी ${N % c}${N % c ? '' : ' (बाकी 0 = गटातील शेवटचा)'} → गटातील ${r + 1} वा = ${pat[r]}.`, `One group has ${c} beads (${pat.join(', ')}). ${N} ÷ ${c} → remainder ${N % c}${N % c ? '' : ' (remainder 0 = the last of the group)'} → bead ${r + 1} of the group = ${pat[r]}.`),
        trap: trapOf(q, en, [[pat[(r + 1) % c], `बाकी ${N % c} म्हणजे गटातील ${r + 1} वा मणी — एक मणी पुढे गेले`, `remainder ${N % c} means bead ${r + 1} of the group — you went one bead too far`], [pat[(r + c - 1) % c], `एक मणी मागे राहिले — बाकी ${N % c} = गटातील ${r + 1} वा`, `one bead short — remainder ${N % c} = bead ${r + 1} of the group`], [t => !pat.includes(t), 'हा रंग माळेत नाहीच', 'this colour is not on the string at all']]) };
    }
    if (/चौरस रचनेत|square formation/.test(Q)) {
      const p = n[0], s = 2 * p - 1; if (s * s !== a) return null;
      return { easy: tx(en, `एका ओळीत: पुढून ${p} + मागून ${p} − 1 (तो स्वतः दोनदा) = ${s}. चौरस म्हणून ${s} × ${s} = ${a}.`, `One row: ${p} from one end + ${p} from the other − 1 (that child twice) = ${s}. A square, so ${s} × ${s} = ${a}.`),
        trap: trapOf(q, en, [[(2 * p) ** 2, `ओळीत ${p} + ${p} = ${2 * p} घेतले — तो स्वतः दोनदा मोजला, 1 वजा करा`, `${p} + ${p} = ${2 * p} in a row — that child was counted twice, take 1 away`], [4 * p, 'चारही बाजूंचे क्रमांक मिळवले — चौरसात ओळ × ओळ', 'the four places were added — a square needs row × row'], [s * 4, 'ओळीतील मुलांना 4 ने गुणले — चौरसात ओळीतील मुले × तितक्याच ओळी', 'the row was multiplied by 4 — a square is row × the same number of rows'], [(2 * p + 1) ** 2, '1 वजा करण्याऐवजी मिळवला', '1 was added instead of taken away']]) };
    }
    if (/नवी मुले|new children/.test(Q)) {
      const [p, qq, k] = n, toL = /डावीकडे येऊन|to the left of/.test(Q), askR = /आता .*उजवीकडून कितवा|from the right now/.test(Q), v = askR ? (toL ? qq : qq + k) : (toL ? p + k : p);
      if (v !== a) return null;
      const other = askR ? (toL ? qq + k : qq) : (toL ? p : p + k);
      return { easy: tx(en, `नवी मुले ${toL ? 'डावीकडे' : 'उजवीकडे'} आली → ${toL ? 'डावीकडून' : 'उजवीकडून'} क्रमांक ${k} ने वाढतो, दुसऱ्या बाजूचा तोच. ${askR ? 'उजवीकडून' : 'डावीकडून'}: ${a}.`, `The new children joined on the ${toL ? 'left' : 'right'} → the place from the ${toL ? 'left' : 'right'} grows by ${k}, the other stays. From the ${askR ? 'right' : 'left'}: ${a}.`),
        trap: trapOf(q, en, [[other, `नवी मुले ${toL ? 'डावीकडे' : 'उजवीकडे'} आली — फक्त त्या बाजूचा क्रमांक बदलतो; विचारलेल्या बाजूचा ${a === (askR ? qq : p) ? 'तसाच राहतो' : `${k} ने वाढतो`}`, `the new children are on the ${toL ? 'left' : 'right'} — only that side's place changes; the asked side ${a === (askR ? qq : p) ? 'stays the same' : `grows by ${k}`}`], [p + qq + k - a, 'हा दुसऱ्या बाजूचा क्रमांक', 'this is the place from the other end'], [a + 1, 'एक जास्त मोजले', 'counted one too many']]) };
    }
    return null;
  });
  def('r7sunDir', {
    idea: ['सावली नेहमी सूर्याच्या उलट बाजूला पडते. सकाळी सूर्य पूर्वेला → सावली पश्चिमेला; संध्याकाळी सूर्य पश्चिमेला → सावली पूर्वेला.', 'A shadow always falls away from the sun. In the morning the sun is in the east → the shadow points west; in the evening the sun is in the west → the shadow points east.'],
    easy: ['आधी सावलीची दिशा लिहा, मग माणूस कुठे तोंड करून आहे त्यावरून ती समोर/मागे/उजवीकडे/डावीकडे ठरवा.', 'First write the shadow\'s direction, then from the way the person faces decide front / back / right / left.'],
    trap: ['सावली सूर्याच्याच बाजूला धरणे.', 'Putting the shadow on the sun\'s side.'],
    tip: ['सकाळ = सावली पश्चिम, संध्याकाळ = सावली पूर्व — एवढे लक्षात ठेवा.', 'Morning = shadow west, evening = shadow east — remember just that.'],
  }, (q, en, Q) => {
    const morn = /सकाळी|morning/.test(Q), sh = morn ? 3 : 1, a = ansT(q), sunM = tx(en, `${morn ? 'सकाळी सूर्य पूर्वेला → सावली पश्चिमेला' : 'संध्याकाळी सूर्य पश्चिमेला → सावली पूर्वेला'}`, `${morn ? 'morning sun in the east → shadow to the west' : 'evening sun in the west → shadow to the east'}`);
    const si = SIDE4.findIndex(s => s.includes(a)), di = D4.findIndex(s => s.includes(a));
    if (si >= 0 && /कोणत्या बाजूला पडेल|On which side/.test(Q)) {
      const face = D4.findIndex(d => new RegExp(en ? `facing ${d[1]}` : `${d[0]}ेकडे तोंड`).test(Q)); if (face < 0 || (sh - face + 4) % 4 !== si) return null;
      return { easy: tx(en, `${sunM}. तो ${D4[face][0]}ेकडे पाहतो, म्हणून ${D4[sh][0]} त्याच्या ${SIDE4[si][0]}.`, `${sunM}. Facing ${D4[face][1]}, ${D4[sh][1]} is ${SIDE4[si][1]} of the person.`),
        trap: trapOf(q, en, [[SIDE4[(si + 2) % 4][en ? 1 : 0], 'सावली सूर्याच्या बाजूला धरली — ती नेहमी सूर्याच्या उलट बाजूला', 'the shadow was put on the sun\'s side — it always falls away from the sun'], [SIDE4[(si + 1) % 4][en ? 1 : 0], 'उजवी-डावी बाजू तोंडाच्या दिशेप्रमाणे ठरवायची — इथे एक काटकोन चुकला', 'right and left go by the facing — one right angle went wrong']]) };
    }
    if (di >= 0) {
      return { easy: tx(en, `${sunM}. मग सावलीची बाजू (समोर/मागे/उजवीकडे/डावीकडे) वापरून तोंडाची दिशा उलट शोधा → ${a}.`, `${sunM}. Then use the side of the shadow (front / behind / right / left) to work back to the facing → ${a}.`),
        trap: trapOf(q, en, [[D4[(di + 2) % 4][en ? 1 : 0], /पाठ करून|back to back/.test(Q) ? 'ही पहिल्या मुलाची दिशा — पाठीला पाठ म्हणजे दुसऱ्याचे तोंड उलट दिशेला' : 'सकाळ-संध्याकाळ उलटी घेतली (सावली सूर्याकडे धरली)', /पाठ करून|back to back/.test(Q) ? 'this is the first child\'s facing — back to back means the other one faces the opposite way' : 'morning and evening got mixed up (the shadow was put towards the sun)'], [D4[(di + 1) % 4][en ? 1 : 0], 'उजवी-डावी बाजू उलटी घेतली', 'right and left were swapped']]) };
    }
    return null;
  });
  def('r7gridPuzzle', {
    idea: ['चार मुले × चार गोष्टी, प्रत्येकाला एकच आणि प्रत्येक गोष्ट एकाचीच. "नाही" असलेल्या जागी × करा; एखाद्या ओळीत किंवा स्तंभात एकच जागा उरली की ती नक्की.', 'Four children × four things, one each and each thing to one child only. Put × for every "not"; when a row or a column has one place left, that is certain.'],
    easy: ['ज्याला तीन "नाही" आहेत त्याची चौथी गोष्ट लगेच त्याची; ती गोष्ट बाकीच्यांच्या स्तंभातून काढा.', 'A child with three "not"s gets the fourth thing; strike that thing off for the others.'],
    trap: ['एखाद्याबद्दल "नाही" लिहिले नाही म्हणून ती गोष्ट त्याचीच मानणे.', 'Taking a thing as someone\'s just because no clue says "not".'],
    tip: ['4 × 4 तक्ता काढल्याशिवाय उत्तर देऊ नका.', 'Do not answer without the 4 × 4 table.'],
  }, (q, en, Q) => {
    const t = stepHas(q, /^(?:पूर्ण तक्ता|Full table): (.+)$/); if (!t) return null;
    const tab = t[1].split(', ').map(x => x.split(' – ').map(y => y.trim())).filter(x => x.length === 2);
    const owner = it => (tab.find(x => x[1] === it) || [])[0], thing = p => (tab.find(x => x[0] === p) || [])[1];
    const lines = Q.split('\n'), noOf = p => { const l = lines.find(x => x.startsWith(p + ' ') || x.startsWith(p + "'")); return l || ''; };
    let trap = '';
    for (const k of wr(q)) {
      const o = OT(q, k);
      if (owner(o)) { const asked = tab.find(x => Q.includes(`${x[0]} ची आवड कोणती`) || Q.includes(`What is ${x[0]}'s`)); const free = asked && !noOf(asked[0]).includes(o);
        if (!trap || free) trap = trapAt(q, en, k, `${o} ही ${owner(o)} ची आवड निघते — एक गोष्ट एकाचीच${free ? '; संकेतात थेट "नाही" लिहिलेले नसले तरी तक्त्याने ती बाद होते' : ''}`, `${o} turns out to be ${owner(o)}'s — each thing belongs to one child${free ? '; no clue says "not" directly, but the table rules it out' : ''}`); if (free) break; }
      else if (thing(o)) { trap = trapAt(q, en, k, `${o} ची आवड ${thing(o)} निघते, विचारलेली नाही`, `${o}'s turns out to be ${thing(o)}, not the asked one`); break; }
    }
    return { easy: tx(en, `तक्ता पूर्ण केल्यावर: ${t[1]}. त्यातून उत्तर ${ansT(q)}.`, `The finished table: ${t[1]}. So the answer is ${ansT(q)}.`), trap };
  });

  /* ═════════════ दिनदर्शिका व वय ═════════════ */
  const DAYT = ['रोज एक वार पुढे: 7 दिवसांनी तोच वार. म्हणून दिवसांच्या संख्येला 7 ने भागून फक्त बाकी (विषम दिवस) पाहायची. साधे वर्ष = 52 आठवडे + 1 दिवस, लीप वर्ष = 52 आठवडे + 2 दिवस.', 'Each day the weekday moves one on; after 7 days it is the same. So divide the number of days by 7 and keep only the remainder (odd days). An ordinary year = 52 weeks + 1 day, a leap year = 52 weeks + 2 days.'];
  def('r7calYears', {
    idea: DAYT,
    easy: ['दर वर्षी तोच दिनांक 1 वार पुढे; मधे 29 फेब्रुवारी आला तर आणखी 1.', 'Every year the same date moves 1 day on; one more if a 29 February comes in between.'],
    trap: ['मधला 29 फेब्रुवारी (लीप दिवस) विसरणे.', 'Forgetting a 29 February (leap day) in between.'],
    tip: ['लीप वर्ष: 4 ने भाग जाते (शतक असेल तर 400 ने).', 'Leap year: divisible by 4 (a century by 400).'],
  }, (q, en, Q) => {
    const ys = (Q.match(/\b(19|20)\d\d\b/g) || []).map(Number), w0 = dayIn(Q.replace(/\b(19|20)\d\d\b/g, '')), m = monIn(Q);
    if (ys.length >= 2 && ys[0] !== ys[1] && m >= 0) {
      const Y = Math.min(...ys), Y2 = Math.max(...ys), d = SN(Q.replace(/\b(19|20)\d\d\b/g, ''))[0], k = Y2 - Y, w1 = wdB(Y2, m, d); if (dn(en, w1) !== ansT(q)) return null;
      const feb = []; for (let y = Y; y < Y2; y++) { const yy = m >= 2 ? y + 1 : y; if (leapB(yy)) feb.push(yy); }
      return { easy: tx(en, `${k} वर्षे → ${k} वार पुढे${feb.length ? `, आणि मधे 29 फेब्रुवारी (${feb.join(', ')}) → आणखी ${feb.length}` : ''}: ${dn(en, w1 - k - feb.length)} + ${k + feb.length} = ${dn(en, w1)}.`, `${k} year${k > 1 ? 's' : ''} → ${k} day${k > 1 ? 's' : ''} on${feb.length ? `, and 29 February in between (${feb.join(', ')}) → ${feb.length} more` : ''}: ${dn(en, w1 - k - feb.length)} + ${k + feb.length} = ${dn(en, w1)}.`),
        trap: trapOf(q, en, [feb.length ? [dn(en, w1 - feb.length), `मधला 29 फेब्रुवारी (${feb.join(', ')}) विसरला — लीप दिवस वार आणखी एक पुढे नेतो`, `the 29 February in between (${feb.join(', ')}) was forgotten — the leap day moves the weekday one more`] : null, [dn(en, w1 - k - feb.length), 'वर्ष बदलले तरी वार तोच धरला — दर वर्षी किमान 1 वार पुढे', 'the same weekday was kept — it moves at least 1 day every year'], [dn(en, w1 + 1), m < 2 ? `${Y2} च्या फेब्रुवारीचा 29 वा दिवस मोजला — तो ${MON[m][en ? 1 : 0]} नंतर येतो, म्हणून इथे धरायचा नाही` : 'एक विषम दिवस जास्त मोजला', m < 2 ? `the 29 February of ${Y2} was counted — it comes after ${MON[m][1]}, so it does not count here` : 'one odd day too many'], [dn(en, w1 - 1), 'एक विषम दिवस कमी मोजला', 'one odd day too few']]) };
    }
    if (/जशीच्या तशी|exactly the same/.test(Q)) {
      const Y = ys[0], a = ansVal(q); let s = 0; const parts = []; for (let y = Y; y < a; y++) { s += leapB(y) ? 2 : 1; parts.push(leapB(y) ? 2 : 1); }
      let trap = '';
      for (const k of wr(q)) { const y = optVal(q, k); if (wdB(y, 0, 1) === wdB(Y, 0, 1) && leapB(y) !== leapB(Y)) { trap = trapAt(q, en, k, `${y} मध्येही 1 जानेवारीला ${dn(en, wdB(Y, 0, 1))}, पण ${y} ${leapB(y) ? 'लीप' : 'साधे'} वर्ष आणि ${Y} ${leapB(Y) ? 'लीप' : 'साधे'} — फेब्रुवारीनंतर वार जुळत नाहीत`, `1 January ${y} is also a ${dn(en, wdB(Y, 0, 1))}, but ${y} is ${leapB(y) ? 'a leap' : 'an ordinary'} year and ${Y} ${leapB(Y) ? 'a leap' : 'an ordinary'} one — after February the days differ`); break; } }
      if (!trap) for (const k of wr(q)) { const y = optVal(q, k); if (y > Y) { trap = trapAt(q, en, k, `${y} मध्ये 1 जानेवारी ${dn(en, wdB(y, 0, 1))} — ${Y} प्रमाणे ${dn(en, wdB(Y, 0, 1))} नाही`, `1 January ${y} is a ${dn(en, wdB(y, 0, 1))}, not a ${dn(en, wdB(Y, 0, 1))} as in ${Y}`); break; } }
      return { easy: tx(en, `${Y} पासून प्रत्येक वर्षाचे विषम दिवस: ${parts.join(' + ')} = ${s} (7 ची पट) आणि ${a} ही ${leapB(a) ? 'लीप' : 'साधे'} वर्ष — ${Y} सारखे.`, `Odd days of each year from ${Y}: ${parts.join(' + ')} = ${s} (a multiple of 7), and ${a} is ${leapB(a) ? 'a leap' : 'an ordinary'} year like ${Y}.`), trap };
    }
    if (/5 वेळा|5 times/.test(Q) && w0 >= 0) {
      const tri = s => [0, 1, 2].map(i => dn(en, s + i)).join(', ');
      return { easy: tx(en, `31 दिवस = 28 (4 आठवडे) + 3. उरलेले 29, 30, 31 हे दिवस 1, 2, 3 तारखांचेच वार → ${tri(w0)}.`, `31 days = 28 (4 weeks) + 3. The extra 29th, 30th and 31st have the weekdays of the 1st, 2nd and 3rd → ${tri(w0)}.`),
        trap: trapOf(q, en, [[tri(w0 + 1), '1 तारखेऐवजी 2 तारखेपासून तीन वार घेतले', 'the three days were taken from the 2nd instead of the 1st'], [tri(w0 - 1), '1 तारखेच्या आधीचा वार धरला', 'the day before the 1st was included'], [tri(w0 + 3), 'हे वार या महिन्यात 4 वेळाच येतात', 'these days come only 4 times this month'], [tri(w0 - 2), 'हे वार या महिन्यात 4 वेळाच येतात', 'these days come only 4 times this month']]) };
    }
    if (ys.length >= 1 && w0 >= 0) {
      const Y = ys[0], ds2 = [...Q.matchAll(new RegExp(`(\\d+) (${MON.flat().join('|')})`, 'g'))]; if (ds2.length < 2) return null;
      const mi = x => MON.findIndex(m2 => m2.includes(x)), d1 = +ds2[0][1], m1 = mi(ds2[0][2]), d2 = +ds2[1][1], m2 = mi(ds2[1][2]);
      const days = Math.round((Date.UTC(Y, m2, d2) - Date.UTC(Y, m1, d1)) / 864e5), w1 = (w0 + days) % 7; if (dn(en, w1) !== ansT(q)) return null;
      const feb = m1 <= 1 && m2 >= 2;
      return { easy: tx(en, `${days} दिवस = ${Math.floor(days / 7)} आठवडे + ${days % 7} → ${dn(en, w0)} + ${days % 7} = ${dn(en, w1)}.`, `${days} days = ${Math.floor(days / 7)} weeks + ${days % 7} → ${dn(en, w0)} + ${days % 7} = ${dn(en, w1)}.`),
        trap: trapOf(q, en, [feb ? [dn(en, w1 + (leapB(Y) ? -1 : 1)), leapB(Y) ? `${Y} लीप वर्ष — फेब्रुवारी 29 दिवसांचा, 28 धरले` : `${Y} साधे वर्ष — फेब्रुवारी 28 दिवसांचा, 29 धरले`, leapB(Y) ? `${Y} is a leap year — February has 29 days, 28 were used` : `${Y} is an ordinary year — February has 28 days, 29 were used`] : null, [dn(en, w1 + 1), 'पहिल्या दिनांकाचा दिवसही मोजला — तो दिवस 0', 'the first date was counted too — it is day 0'], [dn(en, w1 - 1), 'एक दिवस कमी मोजला', 'one day too few']]) };
    }
    return null;
  });
  def('r7dayLogic', {
    idea: ['आजचा वार 0 धरा: काल −1, परवा (मागचा) −2, उद्या +1. सगळे अंतर मिळवून 7 ने भागा; बाकीइतके वार पुढे/मागे.', 'Take today as 0: yesterday −1, the day before yesterday −2, tomorrow +1. Add all the gaps, divide by 7 and move by the remainder.'],
    easy: ['आधी "आज" कोणता ते काढा, मग पुढे/मागे जा.', 'First find "today", then go forward or back.'],
    trap: ['आजचा वार न काढता थेट दिलेल्या वारापासून मोजणे.', 'Counting from the given day without first finding today.'],
    tip: ['वारांचे चक्र (र सो मं बु गु शु श) बोटांवर फिरवा.', 'Turn the week wheel (Sun Mon Tue …) on your fingers.'],
  }, (q, en, Q) => {
    const w = dayIn(Q), n = SN(Q), a = DAYS.findIndex(d => d.includes(ansT(q))); if (w < 0 || a < 0) return null;
    if (/होता\. तर|was a .*What day will it be/.test(Q)) {
      const back = /तीन दिवसांपूर्वी|Three days ago/.test(Q) ? 3 : /परवा \(कालच्या|day before yesterday/.test(Q) ? 2 : 1, fwd = /तीन दिवसांनंतर|three days later/.test(Q) ? 3 : /परवा \(उद्याच्या|day after tomorrow/.test(Q) ? 2 : 1;
      if ((w + back + fwd) % 7 !== a) return null;
      return { easy: tx(en, `आज = ${dn(en, w)} + ${back} = ${dn(en, w + back)}; मग + ${fwd} = ${dn(en, a)}. एकदम: ${back} + ${fwd} = ${back + fwd} वार पुढे.`, `Today = ${dn(en, w)} + ${back} = ${dn(en, w + back)}; then + ${fwd} = ${dn(en, a)}. In one go: ${back} + ${fwd} = ${back + fwd} days on.`),
        trap: trapOf(q, en, [[dn(en, w + fwd), `आजचा वार न काढता थेट ${dn(en, w)} पासून ${fwd} पुढे गेले — आधी ${back} पुढे जाऊन आज काढा`, `went ${fwd} on straight from ${dn(en, w)} without finding today — first move ${back} to reach today`], [dn(en, a + 1), 'एक वार जास्त पुढे गेले', 'went one day too far'], [dn(en, a - 1), 'एक वार कमी', 'one day short']]) };
    }
    if (/परत येणार|come back/.test(Q)) {
      const [d1, d2] = n; if ((w - d1 - d2 + 14) % 7 !== a) return null;
      return { easy: tx(en, `परत येण्याचा दिवस ${dn(en, w)} − ${d2} = आज ${dn(en, w - d2)}; आज − ${d1} = ${dn(en, a)}. एकदम: ${d1} + ${d2} = ${d1 + d2} वार मागे.`, `The return day ${dn(en, w)} − ${d2} = today ${dn(en, w - d2)}; today − ${d1} = ${dn(en, a)}. In one go: ${d1} + ${d2} = ${d1 + d2} days back.`),
        trap: trapOf(q, en, [[dn(en, w - d2), `हा आजचा वार — ती आणखी ${d1} दिवस आधी गेली`, `this is today — she left ${d1} days before that`], [dn(en, w - d1), `परत येण्याच्या दिवसापासून फक्त ${d1} मागे गेले — आधी ${d2} मागे जाऊन आज काढा`, `went only ${d1} back from the return day — first go ${d2} back to today`]]) };
    }
    if (/तपासणी|check/.test(Q)) {
      const [k, N] = n; if ((w + (N - 1) * k) % 7 !== a) return null;
      return { easy: tx(en, `पहिली तपासणी दिवस 0; ${ordM(N)} पर्यंत ${N - 1} अंतरे × ${k} = ${(N - 1) * k} दिवस; ${(N - 1) * k} ÷ 7 → बाकी ${((N - 1) * k) % 7} → ${dn(en, a)}.`, `The 1st check is day 0; up to the ${ordE(N)} there are ${N - 1} gaps × ${k} = ${(N - 1) * k} days; ${(N - 1) * k} ÷ 7 → remainder ${((N - 1) * k) % 7} → ${dn(en, a)}.`),
        trap: trapOf(q, en, [[dn(en, w + N * k), `${N} × ${k} दिवस मोजले — पण ${N} तपासण्यांमध्ये ${N - 1} अंतरे (झाडांच्या रांगेसारखे)`, `${N} × ${k} days were counted — but ${N} checks have only ${N - 1} gaps (like trees in a row)`], [dn(en, w + N), `${N} वार पुढे गेले — प्रत्येक अंतर ${k} दिवसांचे`, `moved ${N} days — each gap is ${k} days`], [dn(en, a + 1), 'बाकी 1 ने चुकली', 'the remainder is off by 1']]) };
    }
    if (/दोन्ही|both/.test(Q)) {
      const [p, qq] = n, L = p * qq / gcd(p, qq); if ((w + L) % 7 !== a) return null;
      return { easy: tx(en, `दोन्ही एकत्र = ${p} व ${qq} चा लसावि = ${L} दिवसांनी; ${L} ÷ 7 → बाकी ${L % 7} → ${dn(en, a)}.`, `Both together = after the LCM of ${p} and ${qq} = ${L} days; ${L} ÷ 7 → remainder ${L % 7} → ${dn(en, a)}.`),
        trap: trapOf(q, en, [[dn(en, w + p * qq), `${p} × ${qq} = ${p * qq} दिवस घेतले — पुन्हा एकत्र येणे म्हणजे लसावि (${L})`, `${p} × ${qq} = ${p * qq} days were used — meeting again means the LCM (${L})`], [dn(en, w + p + qq), `${p} + ${qq} मिळवले — दोघांना भाग जाणारी लहान संख्या (लसावि ${L}) हवी`, `${p} + ${qq} were added — the smallest number both divide (LCM ${L}) is needed`]]) };
    }
    return null;
  });
  def('r7age2', {
    idea: ['सरासरी = एकूण ÷ संख्या. नवीन व्यक्ती आल्यावर किंवा वर्षे गेल्यावर आधी एकूण वय काढा; अपूर्णांकांची साखळी असेल तर ज्याचे वय माहीत आहे तिथून सुरू करा.', 'Average = total ÷ number. When someone joins or years pass, work with the total age first; for a chain of fractions start from the person whose age is known.'],
    easy: ['सर्वांचे वय सारखेच वाढले तर सरासरी तेवढीच वाढते.', 'If everyone gets older by the same years, the average rises by those years.'],
    trap: ['सरासरी व एकूण यांत गोंधळ.', 'Mixing up the average and the total.'],
    tip: ['उत्तर मिळाल्यावर उलट तपासा: नवी एकूण ÷ नवी संख्या = नवी सरासरी?', 'Check back: new total ÷ new number = new average?'],
  }, (q, en, Q) => {
    const n = SN(Q), a = ansVal(q);
    if (/शिक्षक|teacher/.test(Q)) {
      const [N, av, r] = n; if ((N + 1) * (av + r) - N * av !== a) return null;
      return { easy: tx(en, `शिक्षक नव्या सरासरीइतके (${av + r}) आणि वर प्रत्येक मुलाची वाढ भरून देतात: ${N} × ${r} = ${N * r}. ${av + r} + ${N * r} = ${a}.`, `The teacher has the new average (${av + r}) plus enough to lift every child by ${r}: ${N} × ${r} = ${N * r}. ${av + r} + ${N * r} = ${a}.`),
        trap: trapOf(q, en, [[av + r, 'ही नवी सरासरी — शिक्षकांचे वय नव्हे', 'this is the new average — not the teacher\'s age'], [N * r + av, `मुलांची वाढ (${N} × ${r}) जुन्या सरासरीत मिळवली — शिक्षकांचे स्वतःचे वयही नव्या सरासरीइतके (${av + r}) हवे`, `the children's rise (${N} × ${r}) was added to the old average — the teacher's own share is the new average (${av + r})`], [a - r, 'नवी सरासरी न घेता जुनी घेतली', 'the old average was used instead of the new one'], [a + 1, 'एक जास्त — हिशोब तपासा', 'one too many — check the sum']]) };
    }
    const f = [...Q.matchAll(/(\d+)\/(\d+)/g)].map(m => [+m[1], +m[2]]);
    if (f.length >= 2) {
      const C = n[n.length - 1], [p, qq] = f, Bv = C * qq[0] / qq[1]; if (Bv * p[0] / p[1] !== a) return null;
      return { easy: tx(en, `शेवटून: आजोबा ${C} → मीरा = ${C} × ${qq[0]}/${qq[1]} = ${Bv} → अनू = ${Bv} × ${p[0]}/${p[1]} = ${a}.`, `From the end: Grandpa ${C} → Meera = ${C} × ${qq[0]}/${qq[1]} = ${Bv} → Anu = ${Bv} × ${p[0]}/${p[1]} = ${a}.`),
        trap: trapOf(q, en, [[Bv, 'हे मीराचे वय — अनूसाठी आणखी एक पायरी', 'this is Meera\'s age — one more step for Anu'], [C * p[0] / p[1], `मीराला वगळून ${p[0]}/${p[1]} थेट आजोबांच्या वयाला लावला`, `Meera was skipped and ${p[0]}/${p[1]} was used on Grandpa's age`], [a * 2, 'अपूर्णांक उलटा वापरला', 'a fraction was used upside down']]) };
    }
    if (/पूर्वी|ago/.test(Q)) {
      const [y, N, av] = n; if (av + y !== a) return null;
      return { easy: tx(en, `प्रत्येकजण ${y} वर्षांनी मोठा → सरासरीही ${y} ने वाढते: ${av} + ${y} = ${a}. (${N} लोक आहेत ते लागत नाही.)`, `Everyone is ${y} years older → the average also rises by ${y}: ${av} + ${y} = ${a}. (The number ${N} is not needed.)`),
        trap: trapOf(q, en, [[av + N * y, `${N} × ${y} मिळवले — एकूण वय ${N} × ${y} ने वाढते, पण सरासरी फक्त ${y} ने`, `${N} × ${y} was added — the total grows by ${N} × ${y}, but the average only by ${y}`], [av, 'वर्षे गेली तरी सरासरी तीच धरली', 'the average was kept the same though years passed'], [av - y, 'वजा केले — काळ पुढे गेला, वय वाढते', 'subtracted — time went on, ages grow'], [av + 2 * y, `${y} दोनदा मिळवले`, `${y} added twice`]]) };
    }
    return null;
  });

  /* ═════════════ अक्षर-अंक मोजणी ═════════════ */
  const posTrap = (q, en, W, j, i) => trapOf(q, en, [
    i !== undefined ? [W[i], `हा मोजलेला शब्दच — त्याच्यापासून पुढे सरकायचे राहिले`, 'this is the counted word itself — you still had to move from it'] : null,
    i !== undefined ? [W[2 * i - j], 'उलट्या बाजूला सरकले (डावे-उजवे)', 'moved to the wrong side (left / right)'] : null,
    [W[W.length - 1 - j], 'दुसऱ्या टोकापासून मोजले', 'counted from the other end'],
    i !== undefined ? [W[W.length - 1 - i], 'दुसऱ्या टोकापासून मोजले', 'counted from the other end'] : null,
    [W[j - 1], 'एक जागा कमी सरकले', 'moved one place too few'], [W[j + 1], 'एक जागा जास्त सरकले', 'moved one place too many']]);
  def('r7sentPos', {
    idea: ['वाक्यातील शब्दांना 1, 2, 3 … असे क्रमांक द्या. उजवीकडून (शेवटून) n वा = डावीकडून (एकूण − n + 1) वा. डावीकडे जाणे = क्रमांक कमी, उजवीकडे = जास्त.', 'Number the words 1, 2, 3 … The n-th from the right (end) = the (total − n + 1)-th from the left. Going left = smaller number, right = bigger.'],
    easy: ['डावीकडून क्रमांक + उजवीकडून क्रमांक = एकूण शब्द + 1.', 'Place from the left + place from the right = number of words + 1.'],
    trap: ['मोजलेल्या शब्दावरच थांबणे, किंवा चुकीच्या टोकापासून मोजणे.', 'Stopping at the counted word, or counting from the wrong end.'],
    tip: ['शब्दांवर पेन्सिलने लहान क्रमांक लिहा.', 'Write small numbers over the words in pencil.'],
  }, (q, en, Q) => {
    const W = wordsB(quoted(Q)), n = W.length, a = ansT(q); if (n < 5) return null;
    const ks = SN(Q.split('"')[0]);
    if (/कितवा|what is the position/.test(Q)) {
      const w = (Q.match(/"([^"]+)" हा शब्द|position of the word "([^"]+)"/) || []).slice(1).find(Boolean), i = W.indexOf(w), fromR = /उजवीकडून \(शेवटून\) कितवा|from the right \(end\)\?/.test(Q) || /हा शब्द उजवीकडून|word "[^"]+" from the right/.test(Q);
      const v = fromR ? n - i : i + 1; if (i < 0 || v !== +a) return null;
      return { easy: tx(en, `"${w}" डावीकडून ${i + 1} वा, एकूण ${n} शब्द. ${fromR ? `उजवीकडून = ${n} − ${i + 1} + 1 = ${v}` : `डावीकडून = ${v}`}.`, `"${w}" is ${ordE(i + 1)} from the left, ${n} words in all. ${fromR ? `From the right = ${n} − ${i + 1} + 1 = ${v}` : `From the left = ${v}`}.`),
        trap: trapOf(q, en, [[fromR ? i + 1 : n - i, `हा ${fromR ? 'डावीकडून' : 'उजवीकडून'} क्रमांक — विचारले ${fromR ? 'उजवीकडून' : 'डावीकडून'}`, `this is the place from the ${fromR ? 'left' : 'right'} — the ${fromR ? 'right' : 'left'} is asked`], [v + 1, 'शब्द मोजताना +1 विसरायचे नव्हते, पण एक जास्त झाला — सूत्र: एकूण − क्रमांक + 1', 'one too many — the rule is total − place + 1'], [v - 1, 'सूत्रातील + 1 विसरले: एकूण − क्रमांक + 1', 'the + 1 of the rule was forgotten: total − place + 1'], [n, 'ही एकूण शब्दसंख्या', 'this is the number of words']]) };
    }
    if (/मध्ये किती शब्द|how many words are there between/.test(Q)) {
      const ws = [...Q.matchAll(/"([^"]+)"/g)].map(m => m[1]).filter(x => W.includes(x)), x = W.indexOf(ws[0]), y = W.indexOf(ws[1]), b = Math.abs(y - x) - 1; if (b !== +a) return null;
      return { easy: tx(en, `"${ws[0]}" = ${x + 1}, "${ws[1]}" = ${y + 1}. मधले = ${Math.max(x, y) + 1} − ${Math.min(x, y) + 1} − 1 = ${b}.`, `"${ws[0]}" = ${x + 1}, "${ws[1]}" = ${y + 1}. Between = ${Math.max(x, y) + 1} − ${Math.min(x, y) + 1} − 1 = ${b}.`),
        trap: trapOf(q, en, [[b + 1, 'फक्त क्रमांकांची वजाबाकी केली — दोन्ही टोकाचे शब्द मधले नाहीत, 1 वजा करा', 'only the places were subtracted — the two end words are not "between", take 1 away'], [b + 2, 'दोन्ही टोकाचे शब्दही मोजले', 'both end words were counted too'], [n - b - 2, 'हे दोघांच्या बाहेरचे शब्द', 'these are the words outside the two']]) };
    }
    const fromR = /उजवीकडून|from the right/.test(Q), toL = /शब्दाच्या डावीकडे|to the left of/.test(Q), k = /दुसरा|second/.test(Q) ? 2 : 1, k0 = ks[0];
    const i = fromR ? n - k0 : k0 - 1, j = toL ? i - k : i + k; if (W[j] !== a) return null;
    return { easy: tx(en, `एकूण ${n} शब्द. ${fromR ? `उजवीकडून ${k0} वा = डावीकडून ${n} − ${k0} + 1 = ${i + 1} वा` : `डावीकडून ${k0} वा`} = "${W[i]}". ${toL ? 'डावीकडे' : 'उजवीकडे'} ${k} → ${j + 1} वा = "${W[j]}".`, `${n} words. ${fromR ? `${ordE(k0)} from the right = ${n} − ${k0} + 1 = ${ordE(i + 1)} from the left` : `${ordE(k0)} from the left`} = "${W[i]}". ${k} to the ${toL ? 'left' : 'right'} → word ${j + 1} = "${W[j]}".`),
      trap: posTrap(q, en, W, j, i) };
  });
  const AKS = /(?:[क-हक़-य़]़?(?:्‍?[क-हक़-य़]़?)*[ा-ौ]?|[अ-औ])[ँ-ः]?/g;
  const akB = w => w.replace(/[^ऀ-ॿ‍]/g, '').match(AKS) || [];
  def('r7sentCount', {
    idea: ['प्रत्येक शब्द एकदाच, डावीकडून उजवीकडे, अट लावून तपासा आणि जुळणाऱ्यावर खूण करा. मराठीत अक्षर मोजताना जोडाक्षर (उदा. क्ष, त्र) एकच अक्षर; अनुस्वार (ं) मात्रेसारखा, वेगळे अक्षर नाही.', 'Check every word once, from left to right, against the rule and tick the ones that fit. Count only the ticks.'],
    easy: ['जुळणारे शब्द लिहून काढा आणि मोजा — मनात मोजू नका.', 'Write down the fitting words and count them — do not count in your head.'],
    trap: ['अट जवळजवळ पाळणारा शब्द चुकून मोजणे.', 'Counting a word that almost fits the rule.'],
    tip: ['वाक्य दोनदा वाचा: एकदा खुणा, एकदा तपासणी.', 'Read the sentence twice: once to tick, once to check.'],
  }, (q, en, Q) => {
    const W = wordsB(quoted(Q)), a = ansVal(q); if (!W.length) return null;
    const T = en ? [[/4-letter/, w => w.length === 4], [/vowel-first/, w => /^[aeiou]/i.test(w)], [/double-letter/, w => /(.)\1/i.test(w)], [/long \(more than 5/, w => w.length > 5]]
      : [[/दोन अक्षरी/, w => akB(w).length === 2], [/तीन अक्षरी/, w => akB(w).length === 3], [/जोडाक्षर/, w => /[क-ह]्[क-ह]/.test(w)], [/अनुस्वार/, w => w.includes('ं')]];
    const ti = T.findIndex(t => t[0].test(Q)); if (ti < 0) return null;
    const fit = W.filter(T[ti][1]); if (fit.length !== a) return null;
    const sp = w => (en ? `${w} (${w.length})` : `${w} (${akB(w).join(' + ')})`);
    let miss = null, hard = null;   // a word that almost fits / a fitting word easy to miss
    if (en) {
      miss = [W.find(w => w.length === 3 || w.length === 5), W.find(w => /^y/i.test(w) || /^[^aeiou][aeiou]/i.test(w)), W.find(w => !/(.)\1/i.test(w) && /(.).*\1/i.test(w)), W.find(w => w.length === 5)][ti];
      hard = [fit.find(w => /^[A-Z]/.test(w)), fit.find(w => /^[A-Z]/.test(w)), fit[0], fit.find(w => w.length === 6)][ti];
    } else {
      miss = [W.find(w => akB(w).length === 3), W.find(w => akB(w).length === 2 || akB(w).length === 4), W.find(w => !/[क-ह]्[क-ह]/.test(w) && /[ंँ]/.test(w)), W.find(w => !w.includes('ं') && /[ञणनम]्|ँ/.test(w))][ti];
      hard = [fit.find(w => /[ंः]/.test(w)), fit.find(w => /्/.test(w)), fit.find(w => /र्/.test(w) || /्र/.test(w)), fit[0]][ti];
    }
    const whyMiss = w => (en ? [`"${w}" has ${w.length} letters, not 4`, `"${w}" starts with "${w[0]}", which is not a vowel`, `"${w}" has a letter twice, but not side by side`, `"${w}" has exactly 5 letters — not more than 5`][ti]
      : [`"${w}" = ${akB(w).join(' + ')} — ${akB(w).length} अक्षरे`, `"${w}" = ${akB(w).join(' + ')} — ${akB(w).length} अक्षरे`, `"${w}" मध्ये अनुस्वार/चंद्रबिंदू आहे, जोडाक्षर नाही`, `"${w}" मध्ये नाकातला उच्चार आहे पण अनुस्वार (ं) लिहिलेला नाही`][ti]);
    const whyHard = w => (en ? [`"${w}" starts with a capital but still has 4 letters`, `"${w}" starts with a capital vowel — it counts`, `"${w}" has a double letter`, `"${w}" has 6 letters`][ti]
      : [`"${w}" = ${akB(w).join(' + ')} — अनुस्वार वेगळे अक्षर नाही, म्हणून 2 अक्षरे`, `"${w}" = ${akB(w).join(' + ')} — जोडाक्षर एकच अक्षर, म्हणून 3`, `"${w}" मध्ये जोडाक्षर आहे (${(w.match(/[क-ह]्[क-ह]/) || [''])[0]})`, `"${w}" मध्ये अनुस्वार आहे`][ti]);
    return {
      easy: tx(en, `जुळणारे शब्द: ${fit.map(sp).join(', ')} → ${a}.`, `Fitting words: ${fit.map(sp).join(', ')} → ${a}.`),
      trap: trapOf(q, en, [miss ? [a + 1, `${whyMiss(miss)} — तो मोजायचा नाही`, `${whyMiss(miss)} — it does not count`] : null, hard ? [a - 1, `${whyHard(hard)} — तो सुटतो`, `${whyHard(hard)} — it is easy to miss`] : null, [W.length, 'हे सर्व शब्द — फक्त अट पाळणारे मोजायचे', 'these are all the words — only the fitting ones count']]),
    };
  });
  def('r7jumble', {
    idea: ['गोंधळलेली अक्षरे जुळवताना आधी असे अक्षर शोधा जे शब्दाच्या सुरुवातीला येऊ शकते, मग उरलेली अक्षरे जोडून ओळखीचा शब्द बनवा. विचारलेले अक्षर शब्द पूर्ण झाल्यावरच पाहा.', 'To unjumble, first find a letter that can start the word, then join the rest into a word you know. Look at the asked letter only after the word is complete.'],
    easy: ['प्रश्नात गट दिला असेल (फळ, पक्षी …) तर त्या गटातील नावे आठवा आणि अक्षरे जुळतात का पाहा.', 'If a group is given (fruit, bird …), think of names in that group and see whose letters match.'],
    trap: ['गोंधळलेल्या यादीतील पहिले/शेवटचे अक्षर उत्तर मानणे.', 'Taking the first or last letter of the jumbled list as the answer.'],
    tip: ['सर्व अक्षरे वापरली का हे शेवटी मोजून पाहा.', 'At the end check that every letter was used.'],
  }, (q, en, Q) => {
    const wm = stepHas(q, /^(?:योग्य क्रम|Right order): (?:.* = )?(.+)$/); if (!wm) return null;
    const word = wm[1].trim(), mix = ((Q.match(/'([^']+)'/) || [])[1] || '').split(',').map(x => x.trim()).filter(Boolean);
    if (/शेवटचे|last letter|पहिले|first letter/.test(Q) && mix.length) {
      const last = /शेवटचे|last letter/.test(Q);
      return { easy: tx(en, `शब्द: ${word} → ${last ? 'शेवटचे' : 'पहिले'} अक्षर ${ansT(q)}.`, `The word: ${word} → its ${last ? 'last' : 'first'} letter is ${ansT(q)}.`),
        trap: trapOf(q, en, [[last ? mix[mix.length - 1] : mix[0], `हे गोंधळलेल्या यादीतील ${last ? 'शेवटचे' : 'पहिले'} अक्षर — शब्द ${word} चे नव्हे`, `this is the ${last ? 'last' : 'first'} letter of the jumbled list — not of the word ${word}`], [t => word.includes(t), `हे ${word} मधील मधले अक्षर`, `this letter is inside ${word}`]]) };
    }
    const k = wr(q)[0];
    return { easy: tx(en, `अक्षरे ${mix.join(', ')} → ${word}.`, `The letters ${mix.join(', ')} → ${word}.`), trap: trapAt(q, en, k, `${word} ${OT(q, k)} नाही — शब्द नीट जुळवून मगच गट ठरवा`, `${word} is not a ${OT(q, k)} — complete the word first, then decide the group`) };
  });
  def('r7alphaRearr', {
    idea: ['बदललेली अक्षरमाला आधी कागदावर लिहा आणि खाली 1 ते 26 क्रमांक द्या. मग सर्व मोजणी नव्या मालिकेतच — मूळ A–Z मधील स्थाने वापरायची नाहीत.', 'Write the changed alphabet on paper first with 1–26 under it. Then count only in the new order — never with the places of the plain A–Z.'],
    easy: ['उजवीकडून n वे = डावीकडून (27 − n) वे.', 'n-th from the right = (27 − n)-th from the left.'],
    trap: ['मूळ अक्षरमालेतील त्या स्थानाचे अक्षर घेणे.', 'Taking the letter at that place in the plain A–Z.'],
    tip: ['नवी मालिका लिहायला 20 सेकंद लागतात — पण उत्तर चुकत नाही.', 'Writing the new order takes 20 seconds — but the answer will be right.'],
  }, (q, en, Q) => {
    const s0 = stepHas(q, /^(?:नवी मालिका|New order): (.+)$/); if (!s0) return null;
    const s = s0[1].trim().split(/\s+/), at = n => s[n - 1], a = ansT(q), j = s.indexOf(a) + 1; if (s.length !== 26 || !j) return null;
    if (/मध्यभागी|midway/.test(Q)) {
      const L = (Q.match(/मालिकेत ([A-Z]) आणि ([A-Z])|between ([A-Z]) and ([A-Z])/) || []).slice(1).filter(Boolean); if (L.length < 2) return null;
      const x = s.indexOf(L[0]) + 1, y = s.indexOf(L[1]) + 1; if ((x + y) / 2 !== j) return null;
      return { easy: tx(en, `नव्या मालिकेत ${L[0]} = ${x} वे, ${L[1]} = ${y} वे; मध्य = (${x} + ${y}) ÷ 2 = ${j} वे = ${a}.`, `In the new order ${L[0]} is ${ordE(x)}, ${L[1]} is ${ordE(y)}; middle = (${x} + ${y}) ÷ 2 = ${ordE(j)} = ${a}.`),
        trap: trapOf(q, en, [[lp((pl(L[0]) + pl(L[1])) / 2), `मूळ A–Z मधील स्थाने (${pl(L[0])}, ${pl(L[1])}) घेतली — नव्या मालिकेतील घ्यायची`, `the places in the plain A–Z (${pl(L[0])}, ${pl(L[1])}) were used — use the new order`], [AB[j - 1], `${j} वे अक्षर मूळ A–Z मधून घेतले`, `the ${ordE(j)} letter was taken from the plain A–Z`], [at(j + 1), 'मधल्यापेक्षा एक पुढे', 'one past the middle'], [at(j - 1), 'मधल्यापेक्षा एक मागे', 'one before the middle']]) };
    }
    const tail = Q.split(/या नव्या मालिकेत|Look at the/)[1] || '', nn = SN(tail), n = nn[0], fromR = /उजवीकडून|from the right/.test(tail.split(/\.|अक्षर पाहा/)[0]), i = fromR ? 27 - n : n;
    return { easy: tx(en, `${fromR ? `उजवीकडून ${n} वे = डावीकडून 27 − ${n} = ${i} वे` : `डावीकडून ${n} वे`} = ${at(i)}${i !== j ? `; तिथून ${Math.abs(j - i)} जागा ${j < i ? 'डावीकडे' : 'उजवीकडे'} → ${j} वे = ${a}` : ''}.`, `${fromR ? `${ordE(n)} from the right = ${ordE(27 - n)} from the left` : `${ordE(n)} from the left`} = ${at(i)}${i !== j ? `; then ${Math.abs(j - i)} places to the ${j < i ? 'left' : 'right'} → ${ordE(j)} = ${a}` : ''}.`),
      trap: trapOf(q, en, [i !== j ? [at(i), `${at(i)} पर्यंत आले पण पुढे ${Math.abs(j - i)} जागा सरकायचे राहिले`, `you reached ${at(i)} but still had to move ${Math.abs(j - i)} places`] : null, [AB[j - 1], `हे मूळ A–Z मधील ${j} वे अक्षर — नव्या मालिकेत पाहायचे`, `this is the ${ordE(j)} letter of the plain A–Z — look in the new order`], [at(27 - j), 'दुसऱ्या टोकापासून मोजले', 'counted from the other end'], [AB[n - 1], `हे मूळ A–Z मधील ${n} वे अक्षर`, `this is the ${ordE(n)} letter of the plain A–Z`], [at(j + 1), 'एक जागा जास्त', 'one place too far'], [at(j - 1), 'एक जागा कमी', 'one place short']]) };
  });
  def('r7dictOrder', {
    idea: ['शब्दकोशाचा क्रम: आधी पहिले अक्षर पाहा; ते सारखे असेल तर दुसरे. मराठीत अ आ इ ई उ ऊ ए ऐ ओ औ मग क ख ग … ह ळ.', 'Dictionary order: compare the first letters; if they are the same, the second letters, and so on.'],
    easy: ['फक्त पहिली अक्षरे लिहा आणि त्यांचा क्रम लावा; तेवढ्याने बहुधा पूर्ण क्रम मिळतो.', 'Write only the first letters and put them in order; that usually gives the whole order.'],
    trap: ['दिलेल्या यादीतलाच n वा शब्द घेणे (क्रम न लावता).', 'Taking the n-th word of the given list without sorting.'],
    tip: ['"शेवटून" विचारले असेल तर क्रम लावून उलटे मोजा.', 'For "from the end", sort first, then count backwards.'],
  }, (q, en, Q) => {
    const so = stepHas(q, /^(?:क्रम|Order): (.+)$/); if (!so) return null;
    const sorted = so[1].split(',').map(x => x.trim()), list = Q.split('\n').pop().split(',').map(x => x.trim()), a = ansT(q), idx = sorted.indexOf(a); if (idx < 0) return null;
    return { easy: tx(en, `पहिली अक्षरे: ${sorted.map(w => w[0]).join(', ')} → क्रम: ${sorted.join(', ')} → ${a}.`, `First letters: ${sorted.map(w => w[0]).join(', ')} → order: ${sorted.join(', ')} → ${a}.`),
      trap: trapOf(q, en, [[list[idx], `हा दिलेल्या यादीतच त्या जागी असलेला शब्द — आधी क्रम लावायचा`, `this word just sits at that place in the given list — sort first`], [sorted[4 - idx], 'दुसऱ्या टोकापासून मोजले', 'counted from the other end'], [sorted[idx + 1], 'क्रमात एक जागा पुढचा', 'one place later in the order'], [sorted[idx - 1], 'क्रमात एक जागा मागचा', 'one place earlier in the order']]) };
  });
  def('r7groupLetters', {
    idea: ['प्रत्येक गटातून ठरावीक अक्षरे घेऊन नवी मालिका बनते. आधी नवी मालिका लिहा आणि तिला 1 ते 10 क्रमांक द्या — सर्व प्रश्न त्याच मालिकेवर.', 'Taking fixed letters from every group makes a new series. Write it first and number it 1 to 10 — every question is about that series.'],
    easy: ['5 गट × 2 अक्षरे = 10 अक्षरे; गट k ची अक्षरे नव्या मालिकेत 2k − 1 व 2k व्या स्थानी.', '5 groups × 2 letters = 10 letters; group k gives places 2k − 1 and 2k.'],
    trap: ['नव्या मालिकेऐवजी मूळ अक्षरमालेत मोजणे.', 'Counting in the plain alphabet instead of the new series.'],
    tip: ['1 मूळ संख्या नाही; 10 पर्यंत मूळ संख्या 2, 3, 5, 7.', '1 is not a prime; the primes up to 10 are 2, 3, 5, 7.'],
  }, (q, en, Q) => {
    const s0 = stepHas(q, /^(?:नवी मालिका|New series): (.+)$/); if (!s0) return null;
    const s = s0[1].trim().split(/\s+/), a = ansT(q), tail = Q.split(/तयार केली\.|is formed by/)[1] || '';
    if (/मूळ संख्येच्या|prime-number places/.test(tail)) {
      let trap = '';
      for (const k of wr(q)) { const o = OT(q, k).split(''), ps = o.map(c => s.indexOf(c) + 1), bad = ps.find(p => !isPr(p)); if (bad) { trap = trapAt(q, en, k, `${o[ps.indexOf(bad)]} नव्या मालिकेत ${bad} व्या स्थानी — ${bad === 1 ? '1 मूळ संख्या नाही' : `${bad} मूळ संख्या नाही`}`, `${o[ps.indexOf(bad)]} is at place ${bad} — ${bad === 1 ? '1 is not a prime' : `${bad} is not a prime`}`); if (bad === 1 || bad === 9) break; } }
      return { easy: tx(en, `मूळ स्थाने 2, 3, 5, 7 → ${[2, 3, 5, 7].map(p => s[p - 1]).join(', ')}; दोन्ही अक्षरे यांत असलेला पर्याय ${a}.`, `Prime places 2, 3, 5, 7 → ${[2, 3, 5, 7].map(p => s[p - 1]).join(', ')}; the option with both letters among them is ${a}.`), trap };
    }
    if (/स्वर|vowels/.test(tail)) {
      const v = s.filter(c => 'AEIOU'.includes(c)), n = v.length;
      return { easy: tx(en, `नव्या मालिकेतील स्वर: ${v.join(', ') || 'एकही नाही'} → ${n}.`, `Vowels in the new series: ${v.join(', ') || 'none'} → ${n}.`), trap: trapOf(q, en, [[5, 'मूळ अक्षरमालेतील सर्व स्वर (5) मोजले', 'all 5 vowels of the plain alphabet were counted'], s.includes('Y') ? [n + 1, 'Y स्वर नाही — फक्त A E I O U', 'Y is not a vowel — only A E I O U'] : [n + 1, 'एक व्यंजन स्वर म्हणून मोजले', 'a consonant was counted as a vowel'], [n - 1, 'एक स्वर सुटला', 'one vowel was missed']]) };
    }
    if (/मध्ये किती|How many letters are there between/.test(tail)) {
      const L = (tail.match(/([A-Z]) व ([A-Z])|between ([A-Z]) and ([A-Z])/) || []).slice(1).filter(Boolean), x = s.indexOf(L[0]) + 1, y = s.indexOf(L[1]) + 1, b = y - x - 1; if (b !== +a) return null;
      return { easy: tx(en, `${L[0]} = ${x}, ${L[1]} = ${y} → ${y} − ${x} − 1 = ${b}.`, `${L[0]} = ${x}, ${L[1]} = ${y} → ${y} − ${x} − 1 = ${b}.`), trap: trapOf(q, en, [[pl(L[1]) - pl(L[0]) - 1, 'मूळ अक्षरमालेत मधली अक्षरे मोजली — नव्या मालिकेत मोजायची', 'the letters between were counted in the plain alphabet — count in the new series'], [b + 1, 'एक टोकाचे अक्षरही मोजले', 'one end letter was counted too'], [b + 2, 'दोन्ही टोकांची अक्षरे मोजली', 'both end letters were counted']]) };
    }
    const n = SN(tail)[0], fromR = /उजवीकडून|from the right/.test(tail), i = fromR ? 10 - n : n - 1; if (s[i] !== a) return null;
    return { easy: tx(en, `नवी मालिका: ${s.join(' ')}; ${fromR ? `उजवीकडून ${n} वे = डावीकडून 11 − ${n} = ${i + 1} वे` : `डावीकडून ${n} वे`} = ${a}.`, `New series: ${s.join(' ')}; ${fromR ? `${ordE(n)} from the right = ${ordE(i + 1)} from the left` : `${ordE(n)} from the left`} = ${a}.`),
      trap: trapOf(q, en, [[AB[n - 1], `हे मूळ अक्षरमालेतील ${n} वे अक्षर — नव्या मालिकेत मोजायचे`, `this is the ${ordE(n)} letter of the plain alphabet — count in the new series`], [s[9 - i], 'दुसऱ्या टोकापासून मोजले', 'counted from the other end'], [s[i + 1], 'एक जागा पुढे', 'one place too far'], [s[i - 1], 'एक जागा मागे', 'one place short'], [AB[25 - n], 'मूळ अक्षरमालेत उलटे मोजले', 'counted backwards in the plain alphabet']]) };
  });
  def('r7wordMake', {
    idea: ['आधी सर्व अक्षरे वापरून ओळखीचा शब्द बनवा; मग त्या शब्दाला 1, 2, 3 … क्रमांक देऊन विचारलेले स्थान पाहा.', 'First make a known word using all the letters; then number that word 1, 2, 3 … and look at the asked place.'],
    easy: ['ओळखीचा शेवट शोधा (ER, LE, ET, OR, EN) — शब्द पटकन सापडतो.', 'Look for a known ending (ER, LE, ET, OR, EN) — the word comes quickly.'],
    trap: ['दिलेल्या गोंधळलेल्या यादीत त्या जागी असलेले अक्षर घेणे.', 'Taking the letter at that place in the jumbled list.'],
    tip: ['उजवीकडून n वे = डावीकडून (अक्षरे − n + 1) वे.', 'n-th from the right = (letters − n + 1)-th from the left.'],
  }, (q, en, Q) => {
    const wm = stepHas(q, /^(?:शब्द|Word): ([A-Z]+)$/); if (!wm) return null;
    const w = wm[1], L = ((Q.match(/((?:[A-Z], )+[A-Z])/) || [])[1] || '').split(', '), k = SN(Q.replace(/((?:[A-Z], )+[A-Z])/, ''))[0], fromR = /उजवीकडून|from the right/.test(Q), i = fromR ? w.length - k : k - 1;
    if (w[i] !== ansT(q)) return null;
    return { easy: tx(en, `शब्द ${w}: ${w.split('').map((c, j) => `${j + 1}-${c}`).join(' ')}. ${fromR ? `उजवीकडून ${k} वे = डावीकडून ${w.length} − ${k} + 1 = ${i + 1} वे` : `डावीकडून ${k} वे`} = ${w[i]}.`, `The word ${w}: ${w.split('').map((c, j) => `${j + 1}-${c}`).join(' ')}. ${fromR ? `${ordE(k)} from the right = ${ordE(i + 1)} from the left` : `${ordE(k)} from the left`} = ${w[i]}.`),
      trap: trapOf(q, en, [[L[i], 'हे गोंधळलेल्या यादीत त्या जागी असलेले अक्षर — बनवलेल्या शब्दात पाहायचे', 'this is the letter at that place in the jumbled list — look in the made word'], [w[w.length - 1 - i], 'दुसऱ्या टोकापासून मोजले', 'counted from the other end'], [w[i + 1], 'एक जागा पुढे', 'one place too far'], [w[i - 1], 'एक जागा मागे', 'one place short']]) };
  });

  /* ═════════════ सहसंबंध ═════════════ */
  const NAR = [[a => a * (a - 1), 'संख्या × (संख्या − 1)', 'number × (number − 1)', a => `${a} × ${a - 1}`], [a => a * (a + 1), 'संख्या × (संख्या + 1)', 'number × (number + 1)', a => `${a} × ${a + 1}`], [a => a * a + 1, 'वर्ग + 1', 'square + 1', a => `${a}² + 1`],
    [a => a ** 3, 'घन', 'cube', a => `${a}³`], [a => nextPr(a), 'पुढची मूळ संख्या', 'the next prime', a => `${a} → ${nextPr(a)}`], [a => ds(a) ** 3, '(अंकांची बेरीज)³', '(sum of digits)³', a => `(${String(a).split('').join(' + ')})³`], [a => Math.sqrt(a), 'वर्गमूळ', 'square root', a => `√${a}`], [a => a * a, 'वर्ग', 'square', a => `${a}²`], [a => a * a - 1, 'वर्ग − 1', 'square − 1', a => `${a}² − 1`]];
  def('r7numAnalogy2', {
    idea: ['पहिल्या दोन जोड्यांना एकच नियम लागू पडतो — बेरीज/गुणाकार नव्हे तर n(n − 1), वर्ग + 1, घन, पुढची मूळ संख्या, अंकबेरजेचा घन, वर्गमूळ यांसारखा. तोच नियम तिसऱ्या संख्येला लावा.', 'The first two pairs follow one rule — not plain adding or multiplying but n(n − 1), square + 1, cube, the next prime, the cube of the digit sum or the square root. Use the same rule on the third number.'],
    easy: ['उलट तपासा: प्रत्येक पर्यायाचा नियम पहिल्या जोडीवर लावून पाहा; जो दोन्ही जोड्यांना बसतो तोच.', 'Check backwards: try each option\'s rule on the first pair; only the one that fits both pairs is right.'],
    trap: ['एकाच जोडीला बसणारा नियम घेणे.', 'Taking a rule that fits only one pair.'],
    tip: ['वर्ग (1–25) व घन (1–12) तोंडपाठ असले की हे प्रश्न 20 सेकंदांचे.', 'With squares (1–25) and cubes (1–12) by heart these take 20 seconds.'],
  }, (q, en, Q) => {
    const m = Q.split('\n').pop().match(/(\d+) : (\d+) :: (\d+) : (\d+) :: (\d+) : \?/); if (!m) return null;
    const [a1, b1, a2, b2, c] = m.slice(1).map(Number), a = ansVal(q), R = NAR.find(r => r[0](a1) === b1 && r[0](a2) === b2 && r[0](c) === a); if (!R) return null;
    const list = NAR.filter(r => r !== R).map(r => [r[0](c), `"${r[1]}" हा नियम (${r[3](c)}) — पण पहिल्या जोडीत ${r[3](a1)} = ${F(r[0](a1))}, ${b1} नव्हे`, `the rule "${r[2]}" (${r[3](c)}) — but in the first pair ${r[3](a1)} = ${F(r[0](a1))}, not ${b1}`]);
    return { easy: tx(en, `नियम "${R[1]}": ${R[3](a1)} = ${b1}, ${R[3](a2)} = ${b2} ✔ → ${R[3](c)} = ${a}.`, `Rule "${R[2]}": ${R[3](a1)} = ${b1}, ${R[3](a2)} = ${b2} ✔ → ${R[3](c)} = ${a}.`),
      trap: trapOf(q, en, list.concat([[a + 1, 'नियम बरोबर पण हिशोबात 1 जास्त', 'the right rule but one too many'], [a - 1, 'नियम बरोबर पण हिशोबात 1 कमी', 'the right rule but one short'], [a + c, `उत्तरात ${c} पुन्हा मिळवले`, `${c} was added on again`]])) };
  });
  const oppW = w => w.split('').map(c => lp(27 - pl(c))).join(''), revW = w => w.split('').reverse().join('');
  const vecOf = (x, y) => x.split('').map((c, i) => ((pl(y[i]) - pl(c)) % 26 + 26) % 26), shW = (w, v) => w.split('').map((c, i) => lp(pl(c) + v[i % v.length])).join('');
  const sumW = w => w.split('').reduce((s, c) => s + pl(c), 0), sgn = v => (v > 13 ? `−${26 - v}` : `+${v}`);
  def('r7letterAnalogy2', {
    idea: ['अक्षरांना A = 1 … Z = 26 क्रमांक द्या आणि पहिल्या जोडीत प्रत्येक जागी किती उडी आहे ते पाहा. नियम विरुद्ध अक्षर (बेरीज 27), प्रत्येक जागी वेगळी उडी, आधी उलटा क्रम मग उडी, किंवा स्थानांची बेरीज असू शकतो.', 'Number the letters A = 1 … Z = 26 and see the jump at every place of the first pair. The rule can be opposite letters (sum 27), a different jump at each place, reverse first and then jump, or the sum of the places.'],
    easy: ['नियम दुसऱ्या जोडीवर तपासा — दोन्हींना बसला तरच तिसऱ्यावर लावा.', 'Test the rule on the second pair — use it on the third only if both fit.'],
    trap: ['एकाच जागेची उडी सगळ्या अक्षरांना लावणे.', 'Using one place\'s jump for all the letters.'],
    tip: ['विरुद्ध जोड्या: A–Z, B–Y, C–X, D–W, E–V … (बेरीज 27).', 'Opposite pairs: A–Z, B–Y, C–X, D–W, E–V … (sum 27).'],
  }, (q, en, Q) => {
    const m = Q.split('\n').pop().match(/([A-Z]+) : ([A-Z\d]+) :: ([A-Z]+) : ([A-Z\d]+) :: ([A-Z]+) : \?/); if (!m) return null;
    const [, x1, y1, , , c] = m, a = ansT(q);
    if (/^\d+$/.test(y1)) {
      if (sumW(c) !== +a) return null;
      return { easy: tx(en, `${x1}: ${x1.split('').map(pl).join(' + ')} = ${y1} → ${c}: ${c.split('').map(pl).join(' + ')} = ${a}.`, `${x1}: ${x1.split('').map(pl).join(' + ')} = ${y1} → ${c}: ${c.split('').map(pl).join(' + ')} = ${a}.`),
        trap: trapOf(q, en, [[sumW(oppW(c)), 'विरुद्ध अक्षरांच्या स्थानांची बेरीज घेतली (27 − स्थान)', 'the places of the opposite letters (27 − place) were added'], [+a + 1, 'बेरजेत 1 जास्त', 'the sum is one too many'], [+a - 1, 'बेरजेत 1 कमी', 'the sum is one short'], [+a + 2, 'एका अक्षराचे स्थान चुकले', 'one letter\'s place was wrong']]) };
    }
    const v = vecOf(x1, y1), isOpp = oppW(x1) === y1, isRev = !isOpp && (() => { const d = vecOf(revW(x1), y1); return d.every(e => e === d[0]); })();
    let trap = trapOf(q, en, [!isOpp ? [oppW(c), `प्रत्येक अक्षराचे विरुद्ध अक्षर घेतले — पण पहिल्या जोडीत ${x1} चे विरुद्ध ${oppW(x1)}, ${y1} नव्हे`, `every letter was turned into its opposite — but the opposite of ${x1} is ${oppW(x1)}, not ${y1}`] : null,
      isRev ? [shW(c, v), `पहिल्या जोडीच्या जागा-जागेच्या उड्या (${v.map(sgn).join(', ')}) सरळ लावल्या — पण नियम आधी क्रम उलटा करण्याचा (${x1} → ${revW(x1)} → ${y1})`, `the place-by-place jumps of the first pair (${v.map(sgn).join(', ')}) were used as they are — but the rule reverses first (${x1} → ${revW(x1)} → ${y1})`] : null,
      [revW(a), 'अक्षरे बरोबर पण उलट्या क्रमाने', 'the right letters in reverse order'], !isOpp && !isRev && new Set(v).size > 1 ? [shW(c, [1]), `सगळ्या अक्षरांना +1 केले — पण प्रत्येक जागेची उडी वेगळी (${v.map(sgn).join(', ')})`, `every letter got +1 — but each place has its own jump (${v.map(sgn).join(', ')})`] : null]);
    if (!trap) for (const k of wr(q)) { const o = OT(q, k); if (o.length === a.length) { const d = o.split('').map((ch, i) => (ch !== a[i] ? i : -1)).filter(i => i >= 0); if (d.length === 1) { trap = trapAt(q, en, k, `${d[0] + 1} वे अक्षर ${o[d[0]]} नव्हे ${a[d[0]]} — त्या जागेची उडी पुन्हा मोजा`, `letter ${d[0] + 1} should be ${a[d[0]]}, not ${o[d[0]]} — count that place's jump again`); break; } } }
    const how = isOpp ? tx(en, `स्थाने: ${x1.split('').map(pl).join(', ')} → ${y1.split('').map(pl).join(', ')}: प्रत्येक जोडीची बेरीज 27 → विरुद्ध अक्षरे. ${c} → ${a}.`, `Places: ${x1.split('').map(pl).join(', ')} → ${y1.split('').map(pl).join(', ')}: each pair adds up to 27 → opposite letters. ${c} → ${a}.`)
      : isRev ? tx(en, `${x1} उलटे = ${revW(x1)} → ${y1} (प्रत्येक अक्षर ${sgn(vecOf(revW(x1), y1)[0])}). ${c} → ${revW(c)} → ${a}.`, `${x1} reversed = ${revW(x1)} → ${y1} (each letter ${sgn(vecOf(revW(x1), y1)[0])}). ${c} → ${revW(c)} → ${a}.`)
        : tx(en, `उड्या: ${x1} → ${y1} = ${v.map(sgn).join(', ')} (दुसऱ्या जोडीतही त्याच). ${c} ला त्याच उड्या → ${a}.`, `Jumps: ${x1} → ${y1} = ${v.map(sgn).join(', ')} (the same in the second pair). The same jumps on ${c} → ${a}.`);
    return { easy: how, trap };
  });
  const WREL = [['रत्न व त्याचा रंग', 'a gem and its colour', [['पाचू', 'हिरवा', 'Emerald', 'green'], ['माणिक', 'लाल', 'Ruby', 'red'], ['नीलम', 'निळा', 'Sapphire', 'blue'], ['पुष्कराज', 'पिवळा', 'Topaz', 'yellow'], ['मोती', 'पांढरा', 'Pearl', 'white']]],
    ['महोत्सव व वर्षे', 'a jubilee and its years', [['रौप्य महोत्सव', '25 वर्षे', 'Silver jubilee', '25 years'], ['सुवर्ण महोत्सव', '50 वर्षे', 'Golden jubilee', '50 years'], ['हीरक महोत्सव', '60 वर्षे', 'Diamond jubilee', '60 years'], ['शताब्दी', '100 वर्षे', 'Centenary', '100 years']]],
    ['दिन व दिनांक', 'a special day and its date', [['शिक्षक दिन', '5 सप्टेंबर', "Teachers' Day", '5 September'], ['बालदिन', '14 नोव्हेंबर', "Children's Day", '14 November'], ['स्वातंत्र्य दिन', '15 ऑगस्ट', 'Independence Day', '15 August'], ['प्रजासत्ताक दिन', '26 जानेवारी', 'Republic Day', '26 January'], ['महाराष्ट्र दिन', '1 मे', 'Maharashtra Day', '1 May'], ['गांधी जयंती', '2 ऑक्टोबर', 'Gandhi Jayanti', '2 October'], ['जागतिक पर्यावरण दिन', '5 जून', 'World Environment Day', '5 June'], ['राष्ट्रीय विज्ञान दिन', '28 फेब्रुवारी', 'National Science Day', '28 February']]],
    ['प्रमुख व संस्था', 'a head and the body they lead', [['मुख्याध्यापक', 'शाळा', 'Headmaster', 'school'], ['सरपंच', 'ग्रामपंचायत', 'Sarpanch', 'gram panchayat'], ['महापौर', 'महानगरपालिका', 'Mayor', 'municipal corporation'], ['कुलगुरू', 'विद्यापीठ', 'Vice-chancellor', 'university'], ['कर्णधार', 'संघ', 'Captain', 'team'], ['मुख्यमंत्री', 'राज्य', 'Chief Minister', 'state']]],
    ['व्यक्ती व तिचे साधन', 'a worker and their tool', [['शेतकरी', 'नांगर', 'Farmer', 'plough'], ['सुतार', 'करवत', 'Carpenter', 'saw'], ['शिंपी', 'सुई', 'Tailor', 'needle'], ['लोहार', 'ऐरण', 'Blacksmith', 'anvil'], ['चित्रकार', 'कुंचला', 'Painter', 'brush'], ['डॉक्टर', 'स्टेथोस्कोप', 'Doctor', 'stethoscope'], ['लेखक', 'लेखणी', 'Writer', 'pen']]],
    ['प्राणी व त्याचा आवाज', 'an animal and its sound', [['गाय', 'हंबरणे', 'Cow', 'moo'], ['कुत्रा', 'भुंकणे', 'Dog', 'bark'], ['सिंह', 'गर्जना', 'Lion', 'roar'], ['घोडा', 'खिंकाळणे', 'Horse', 'neigh'], ['हत्ती', 'चीत्कार', 'Elephant', 'trumpet'], ['बेडूक', 'डरांव डरांव', 'Frog', 'croak'], ['साप', 'फुत्कार', 'Snake', 'hiss']]],
    ['वस्तू व त्यांचा समूह', 'things and the word for their group', [['पक्षी', 'थवा', 'Birds', 'flock'], ['गुरे', 'कळप', 'Cattle', 'herd'], ['फुले', 'गुच्छ', 'Flowers', 'bouquet'], ['केळी', 'घड', 'Bananas', 'bunch'], ['मधमाश्या', 'मोहोळ', 'Bees', 'swarm'], ['जहाजे', 'ताफा', 'Ships', 'fleet'], ['उंट', 'तांडा', 'Camels', 'caravan']]],
    ['समानार्थी शब्द', 'words with the same meaning', [['सूर्य', 'रवी', 'Big', 'large'], ['पाणी', 'नीर', 'Quick', 'fast'], ['ढग', 'मेघ', 'Begin', 'start'], ['कमळ', 'पंकज', 'Gift', 'present'], ['डोंगर', 'पर्वत', 'Close', 'shut'], ['आकाश', 'गगन', 'Reply', 'answer'], ['वारा', 'पवन', 'Glad', 'happy'], ['रात्र', 'निशा', 'Little', 'small']]]];
  const relOf = (x, en) => { for (const r of WREL) for (const p of r[2]) { const [A, B] = en ? [p[2], p[3]] : [p[0], p[1]]; if (x === A || x === B) return [r, A, B]; } return null; };
  def('r7wordAnalogy2', {
    idea: ['पहिल्या जोडीचे नाते एका वाक्यात सांगा ("पाचूचा रंग हिरवा असतो"), आणि तेच वाक्य दुसऱ्या जोडीला लावा. नाते आणि क्रम दोन्ही सारखे हवेत.', 'Say the first pair in one sentence ("the colour of an emerald is green") and use the same sentence for the second pair. Both the relation and the order must match.'],
    easy: ['पर्याय वाक्यात घालून पाहा — फक्त एकच अर्थपूर्ण वाक्य बनते.', 'Put each option into the sentence — only one makes sense.'],
    trap: ['त्याच प्रकारचा पण दुसऱ्या शब्दाचा जोडीदार निवडणे, किंवा क्रम उलटा.', 'Picking a partner of the same kind but of another word, or the reversed order.'],
    tip: ['नाते: रंग, वर्षे, दिनांक, प्रमुख, साधन, आवाज, समूह, समानार्थी — यादी लक्षात ठेवा.', 'Relations: colour, years, date, head, tool, sound, group, same meaning — keep the list in mind.'],
  }, (q, en, Q) => {
    const a = ansT(q);
    const pm = Q.match(/^'(.+?) : (.+?)'|as '(.+?) : (.+?)'/);
    if (pm) {
      const A = pm[1] || pm[3], B = pm[2] || pm[4], R = relOf(A, en); if (!R) return null; const [C, D] = a.split(' : ');
      let trap = trapOf(q, en, [[`${D} : ${C}`, `नाते बरोबर पण क्रम उलटा — पहिल्या जोडीत आधी "${A}" (मग "${B}")`, `the right relation in the reversed order — the first pair starts with "${A}" (then "${B}")`]]);
      if (!trap) for (const k of wr(q)) { const o = OT(q, k).split(' : '), r2_ = relOf(o[0], en); if (r2_ && r2_[0] !== R[0]) { trap = trapAt(q, en, k, `इथे नाते "${r2_[0][0]}" — पहिल्या जोडीचे "${R[0][0]}"`, `its relation is "${r2_[0][1]}" — the first pair's is "${R[0][1]}"`); break; } }
      return { easy: tx(en, `${A} : ${B} — ${R[0][0]}. ${a} — हेच नाते, त्याच क्रमाने.`, `${A} : ${B} — ${R[0][1]}. ${a} — the same relation, in the same order.`), trap };
    }
    const m = Q.match(/^(.+?) : (.+?) :: (.+?) : \?/); if (!m) return null;
    const [, A, B, C] = m, R = relOf(A, en); if (!R) return null;
    let trap = trapOf(q, en, [[A, `"${A}" हा पहिल्या जोडीतील पहिला शब्द — "${C}" चा जोडीदार नव्हे`, `"${A}" is the first word of the first pair — not the partner of "${C}"`]]);
    if (!trap) for (const k of wr(q)) { const o = OT(q, k), r = relOf(o, en); if (r) { trap = trapAt(q, en, k, `"${o}" चे नाते "${r[1]}" शी (${r[1]} : ${r[2]}), "${C}" शी नाही`, `"${o}" goes with "${r[1]}" (${r[1]} : ${r[2]}), not with "${C}"`); break; } }
    return { easy: tx(en, `${A} : ${B} — ${R[0][0]}. म्हणून ${C} : ${a}.`, `${A} : ${B} — ${R[0][1]}. So ${C} : ${a}.`), trap };
  });
  const UNITS = [['कार्य', 'ज्यूल', 'Work', 'Joule'], ['बल', 'न्यूटन', 'Force', 'Newton'], ['शक्ती', 'वॅट', 'Power', 'Watt'], ['दाब', 'पास्कल', 'Pressure', 'Pascal'], ['विद्युतधारा', 'अँपिअर', 'Electric current', 'Ampere'], ['रोध', 'ओहम', 'Resistance', 'Ohm'], ['विभवांतर', 'व्होल्ट', 'Potential difference', 'Volt'], ['वारंवारता', 'हर्ट्झ', 'Frequency', 'Hertz'], ['लांबी', 'मीटर', 'Length', 'Metre'], ['वस्तुमान', 'किलोग्रॅम', 'Mass', 'Kilogram'], ['काल', 'सेकंद', 'Time', 'Second'], ['तापमान', 'केल्विन', 'Temperature', 'Kelvin']];
  def('r7unitAnalogy', {
    idea: ['प्रत्येक राशीचे एक SI एकक असते: कार्य — ज्यूल, बल — न्यूटन, शक्ती — वॅट, दाब — पास्कल. पहिली जोडी "राशी : तिचे एकक" आहे; दुसरीही तशीच.', 'Every quantity has one SI unit: work — joule, force — newton, power — watt, pressure — pascal. The first pair is "quantity : its unit"; the second is the same.'],
    easy: ['अनेक SI एकके शास्त्रज्ञांच्या नावावर: न्यूटन, ज्यूल, वॅट, पास्कल, अँपिअर, ओहम, व्होल्ट, हर्ट्झ, केल्विन.', 'Many SI units are named after scientists: newton, joule, watt, pascal, ampere, ohm, volt, hertz, kelvin.'],
    trap: ['दुसऱ्या राशीचे एकक, किंवा डाईन/अर्ग सारखे जुने (CGS) एकक.', 'The unit of another quantity, or an old (CGS) unit like dyne or erg.'],
    tip: ['राशी — एकक यांची एक तक्ता-यादी पाठ करा.', 'Learn one table of quantity — unit.'],
  }, (q, en, Q) => {
    const a = ansT(q), u = UNITS.find(x => x.includes(a)); if (!u) return null;
    let trap = trapOf(q, en, [[tx(en, 'डाईन', 'Dyne'), 'डाईन हे बलाचे जुने CGS एकक — SI एकक न्यूटन', 'dyne is the old CGS unit of force — the SI unit is the newton'], [tx(en, 'अर्ग', 'Erg'), 'अर्ग हे कार्याचे जुने CGS एकक — SI एकक ज्यूल', 'erg is the old CGS unit of work — the SI unit is the joule']]);
    if (!trap) for (const k of wr(q)) { const o = OT(q, k), x = UNITS.find(v => v.includes(o)); if (x) { trap = /\? : /.test(Q) ? trapAt(q, en, k, `${x[0]} चे एकक ${x[1]}, ${u[1]} नव्हे`, `the unit of ${x[2].toLowerCase()} is the ${x[3].toLowerCase()}, not the ${u[3].toLowerCase()}`) : trapAt(q, en, k, `${o} हे ${x[0]} चे एकक, ${u[0]} चे नव्हे`, `${o} is the unit of ${x[2].toLowerCase()}, not of ${u[2].toLowerCase()}`); break; } }
    return { easy: tx(en, `${u[0]} — ${u[1]}.`, `${u[2]} — ${u[3]}.`), trap };
  });
  const CAPS = [['महाराष्ट्र', 'मुंबई', 'Maharashtra', 'Mumbai'], ['उत्तर प्रदेश', 'लखनौ', 'Uttar Pradesh', 'Lucknow'], ['राजस्थान', 'जयपूर', 'Rajasthan', 'Jaipur'], ['झारखंड', 'रांची', 'Jharkhand', 'Ranchi'], ['गुजरात', 'गांधीनगर', 'Gujarat', 'Gandhinagar'], ['कर्नाटक', 'बंगळुरू', 'Karnataka', 'Bengaluru'], ['तमिळनाडू', 'चेन्नई', 'Tamil Nadu', 'Chennai'], ['केरळ', 'तिरुवनंतपुरम', 'Kerala', 'Thiruvananthapuram'], ['पश्चिम बंगाल', 'कोलकाता', 'West Bengal', 'Kolkata'], ['बिहार', 'पाटणा', 'Bihar', 'Patna'], ['मध्य प्रदेश', 'भोपाळ', 'Madhya Pradesh', 'Bhopal'], ['ओडिशा', 'भुवनेश्वर', 'Odisha', 'Bhubaneswar'], ['आसाम', 'दिसपूर', 'Assam', 'Dispur'], ['गोवा', 'पणजी', 'Goa', 'Panaji'], ['हिमाचल प्रदेश', 'शिमला', 'Himachal Pradesh', 'Shimla'], ['उत्तराखंड', 'डेहराडून', 'Uttarakhand', 'Dehradun'], ['छत्तीसगड', 'रायपूर', 'Chhattisgarh', 'Raipur'], ['पंजाब', 'चंदीगड', 'Punjab', 'Chandigarh']];
  const NOTCAP = [['अमृतसर', 'Amritsar', 17], ['नागपूर', 'Nagpur', 0], ['पुणे', 'Pune', 0], ['इंदूर', 'Indore', 10], ['सुरत', 'Surat', 4], ['आग्रा', 'Agra', 1], ['वाराणसी', 'Varanasi', 1], ['कानपूर', 'Kanpur', 1], ['म्हैसूर', 'Mysuru', 5], ['उदयपूर', 'Udaipur', 2], ['नाशिक', 'Nashik', 0]];
  const capOf = x => CAPS.find(c => c[1] === x || c[3] === x), ncOf = x => NOTCAP.find(c => c[0] === x || c[1] === x);
  const ncWhy = (n, en) => { const s = CAPS[n[2]]; return tx(en, `${n[0]} हे ${s[0]} मधील मोठे शहर, पण ${s[0]} ची राजधानी ${s[1]}`, `${n[1]} is a big city of ${s[2]}, but the capital of ${s[2]} is ${s[3]}`); };
  def('r7capital', {
    idea: ['प्रत्येक राज्याची एक राजधानी असते. मोठे, प्रसिद्ध शहर म्हणजे राजधानीच असे नाही — पुणे, नागपूर, सुरत, इंदूर मोठी शहरे आहेत पण राजधानी नाहीत.', 'Every state has one capital. A big, famous city is not always the capital — Pune, Nagpur, Surat, Indore are big cities but not capitals.'],
    easy: ['प्रत्येक शहरापुढे मनात राज्याचे नाव लिहा: "… ची राजधानी" म्हणता येते का?', 'Say the state next to each city: can you say "the capital of …"?'],
    trap: ['मोठ्या शहराला राजधानी समजणे.', 'Taking a big city for the capital.'],
    tip: ['राज्य — राजधानी यादी नकाशावर पाहून लक्षात ठेवा.', 'Learn the state — capital list with a map.'],
  }, (q, en, Q) => {
    const a = ansT(q);
    if (/गटात न बसणारे|odd term/.test(Q)) {
      const n = ncOf(a); if (!n) return null;
      const g = wr(q).map(k => [k, capOf(OT(q, k))]).filter(x => x[1]).sort((x, y) => (x[1][1].length > y[1][1].length ? -1 : 1))[0];
      return { easy: tx(en, `${wr(q).map(k => { const c = capOf(OT(q, k)); return c ? `${c[1]} — ${c[0]}` : ''; }).filter(Boolean).join('; ')} या राजधान्या. ${ncWhy(n, en)}.`, `${wr(q).map(k => { const c = capOf(OT(q, k)); return c ? `${c[3]} — ${c[2]}` : ''; }).filter(Boolean).join('; ')} are capitals. ${ncWhy(n, en)}.`),
        trap: g ? trapAt(q, en, g[0], `${g[1][1]} कमी ऐकलेले नाव वाटते, पण ती ${g[1][0]} ची राजधानी आहे — ती गटात बसते`, `${g[1][3]} may sound less known, but it is the capital of ${g[1][2]} — it belongs to the group`) : '' };
    }
    const m = Q.match(/^(.+?) : (.+?) :: (.+?) : \?/); if (!m) return null; const st = CAPS.find(c => c[0] === m[3] || c[2] === m[3]); if (!st) return null;
    let trap = '';
    for (const k of wr(q)) { const o = OT(q, k), c = capOf(o), n = ncOf(o); if (n && n[2] === CAPS.indexOf(st)) { trap = trapAt(q, en, k, ncWhy(n, en), ncWhy(n, en)); break; } if (!trap && c) trap = trapAt(q, en, k, `${o} ही ${c[0]} ची राजधानी, ${st[0]} ची नाही`, `${o} is the capital of ${c[2]}, not of ${st[2]}`); if (!trap && n) trap = trapAt(q, en, k, ncWhy(n, en), ncWhy(n, en)); }
    return { easy: tx(en, `${m[1]} : ${m[2]} — राज्य : राजधानी. ${st[0]} ची राजधानी ${st[1]}.`, `${m[1]} : ${m[2]} — state : capital. The capital of ${st[2]} is ${st[3]}.`), trap };
  });
  def('r7pyramid', {
    idea: ['मनोऱ्यात प्रत्येक पदाचे स्थान (ओळ व जागा) महत्त्वाचे. पहिल्या जोडीत प्रत्येक पद कुठून कुठे गेले — मधल्या उभ्या रेषेचा आरसा, उजवीकडचा शेजारी, की खालच्या ओळीत तिरपे — ते शोधा आणि तोच नियम दुसऱ्या जोडीला लावा.', 'In the pyramid each term\'s place (row and position) matters. Find where each term of the first pair moved — mirror about the middle line, the neighbour on the right, or diagonally below — and use that rule on the second pair.'],
    easy: ['पहिल्या जोडीतील दोन पदे मनोऱ्यात बोटाने शोधा — नियम लगेच दिसतो; मग प्रत्येक पदाला तो एकेक लावा.', 'Find two terms of the first pair in the pyramid with a finger — the rule shows at once; then apply it term by term.'],
    trap: ['बरोबर पदे पण उलट्या क्रमाने, किंवा एक पद न बदलता ठेवणे.', 'The right terms in reverse order, or one term left unchanged.'],
    tip: ['उत्तराचे प्रत्येक पद मनोऱ्यात तपासा — एक चूक म्हणजे पूर्ण पर्याय चूक.', 'Check every term of the answer in the pyramid — one slip makes the whole option wrong.'],
  }, (q, en, Q) => {
    const m = Q.split('\n').pop().match(/:: (.+?) : (.+)$/); if (!m) return null;
    const known = (m[1].trim() === '?' ? m[2] : m[1]).trim().split(/\s+/), aT = ansT(q).split(/\s+/), rule = stepHas(q, /^(?:नियम|Rule): (.+)$/);
    let trap = '';
    for (const k of wr(q)) { const o = OT(q, k).split(/\s+/); if (o.join(' ') === known.join(' ')) { trap = trapAt(q, en, k, 'प्रश्नातील पदेच परत घेतली — नियम लावलाच नाही', 'the question\'s own terms — the rule was not applied'); break; } }
    if (!trap) trap = seqTrap(q, en, aT, s => s.trim().split(/\s+/), [`मनोऱ्यात ${known.join(' ')} मधील त्या पदाचे स्थान पुन्हा पाहा`, `look again at where that term of ${known.join(' ')} sits in the pyramid`]);
    return { easy: rule ? tx(en, `नियम: ${rule[1]}. ${known.join(' ')} च्या प्रत्येक पदाला तो लावा → ${aT.join(' ')}.`, `Rule: ${rule[1]}. Apply it to each term of ${known.join(' ')} → ${aT.join(' ')}.`) : '', trap };
  });

  /* ═════════════ वर्गीकरण ═════════════ */
  // the good item that looks most like the odd one (closest number / most shared letters), with its own "why" line
  const lookAlike = (q, en, okLine) => {
    const a = ansT(q), av = SN(a), sc = o => { const ov = SN(o); return av.length && ov.length ? -Math.abs(ov[ov.length - 1] - av[av.length - 1]) : o.split('').filter(c => a.includes(c)).length; };
    const k = wr(q).sort((x, y) => sc(OT(q, y)) - sc(OT(q, x)))[0]; if (!k) return '';
    const o = OT(q, k), line = okLine(o);
    return line ? trapAt(q, en, k, `${o} दिसायला ${a} सारखे वाटते, पण ${line} — ते नियम पाळते`, `${o} looks like ${a}, but ${line} — it follows the rule`) : '';
  };
  const stepLine = (q, item) => { const s = ST(q).find(x => x.startsWith(item + ':')); return s ? s.slice(item.length + 1).trim() : ''; };
  def('r7numOdd2', {
    idea: ['तीन संख्या/जोड्या एका नियमाने बांधलेल्या असतात (मधला अंक = कडेच्या अंकांची बेरीज, अंकबेरीज सारखी, 7 ची पट, दुसरी = पहिलीचा वर्ग, दुप्पट + 1). जी नियम मोडते ती गटात बसत नाही.', 'Three numbers or pairs share one rule (middle digit = sum of the end digits, the same digit sum, multiples of 7, second = square of the first, twice + 1). The one that breaks the rule is the odd one.'],
    easy: ['पहिल्या दोन पदांत सारखे काय आहे ते शोधा आणि तो नियम चौघांवर तपासा.', 'Find what the first two items share and test that rule on all four.'],
    trap: ['सम/विषम किंवा मोठे/लहान पाहून ठरवणे — इथे नियम अंकांच्या आत आहे.', 'Deciding by even/odd or big/small — here the rule is inside the digits.'],
    tip: ['प्रत्येक पदासमोर ✓ / ✗ लिहा.', 'Write ✓ / ✗ next to each item.'],
  }, (q, en) => {
    const rule = stepHas(q, /^(?:नियम|Rule): (.+)$/); if (!rule) return null; const a = ansT(q), why = stepLine(q, a);
    return { easy: tx(en, `नियम: ${rule[1]}. ${a}: ${why} → नियम मोडते.`, `Rule: ${rule[1]}. ${a}: ${why} → breaks the rule.`), trap: lookAlike(q, en, o => stepLine(q, o)) };
  });
  def('r7letterOdd2', {
    idea: ['अक्षरांखाली त्यांचे क्रमांक (A = 1 … Z = 26) लिहा. तीन गटांत एकच नाते असते — विरुद्ध अक्षरे (बेरीज 27), स्वर + पुढचे अक्षर, ठरावीक उडी मागे, किंवा सरळ क्रम.', 'Write the place numbers (A = 1 … Z = 26) under the letters. Three groups share one relation — opposite letters (sum 27), a vowel and the next letter, a fixed jump back, or straight order.'],
    easy: ['प्रत्येक गटाची बेरीज किंवा उडी लिहा — वेगळा आकडा लगेच दिसतो.', 'Write each group\'s sum or jump — the odd number shows at once.'],
    trap: ['अक्षरांचा आकार पाहून ठरवणे.', 'Deciding by how the letters look.'],
    tip: ['विरुद्ध अक्षरे व EJOTY (5, 10, 15, 20, 25) तोंडपाठ ठेवा.', 'Know the opposite letters and EJOTY (5, 10, 15, 20, 25).'],
  }, (q, en) => {
    const rule = stepHas(q, /^(?:नियम|Rule): (.+)$/); if (!rule) return null; const a = ansT(q);
    return { easy: tx(en, `नियम: ${rule[1]}. ${a}: ${stepLine(q, a)} → नियम मोडतो.`, `Rule: ${rule[1]}. ${a}: ${stepLine(q, a)} → breaks the rule.`), trap: lookAlike(q, en, o => stepLine(q, o)) };
  });
  const WODD = [[['रवी', 'भानू', 'दिनकर', 'भास्कर', 'आदित्य'], 'सूर्याचे समानार्थी शब्द', { शशी: 'शशी म्हणजे चंद्र', इंदू: 'इंदू म्हणजे चंद्र', सुधाकर: 'सुधाकर म्हणजे चंद्र' }], [['large', 'huge', 'giant', 'enormous', 'vast'], 'words that mean big', { tiny: 'tiny means very small', narrow: 'narrow means not wide', little: 'little means small' }],
    [['जानेवारी', 'मार्च', 'मे', 'जुलै', 'ऑगस्ट'], '31 दिवसांचे महिने', { एप्रिल: 'एप्रिल 30 दिवसांचा', जून: 'जून 30 दिवसांचा', सप्टेंबर: 'सप्टेंबर 30 दिवसांचा' }], [['January', 'March', 'May', 'July', 'August'], 'months with 31 days', { April: 'April has 30 days', June: 'June has 30 days', September: 'September has 30 days' }],
    [['मुंबई', 'चेन्नई', 'कोलकाता', 'भोपाळ', 'जयपूर'], 'राज्यांच्या राजधान्या (शहरे)', { गुजरात: 'गुजरात हे राज्य, शहर नाही', केरळ: 'केरळ हे राज्य, शहर नाही', ओडिशा: 'ओडिशा हे राज्य, शहर नाही' }], [['Mumbai', 'Chennai', 'Kolkata', 'Bhopal', 'Jaipur'], 'capital cities of states', { Gujarat: 'Gujarat is a state, not a city', Kerala: 'Kerala is a state, not a city', Odisha: 'Odisha is a state, not a city' }],
    [['कापूस', 'ताग', 'काथ्या', 'अंबाडी'], 'वनस्पतींपासून मिळणारे धागे', { रेशीम: 'रेशीम रेशमाच्या किड्यापासून (प्राणिज)', लोकर: 'लोकर मेंढीपासून (प्राणिज)' }], [['cotton', 'jute', 'coir', 'flax'], 'fibres we get from plants', { silk: 'silk comes from the silkworm (an animal)', wool: 'wool comes from sheep (an animal)' }],
    [['नाम', 'सर्वनाम', 'विशेषण', 'क्रियापद', 'क्रियाविशेषण'], 'शब्दांच्या जाती', { स्वर: 'स्वर हा वर्णाचा प्रकार, शब्दाची जात नाही', व्यंजन: 'व्यंजन हा वर्णाचा प्रकार, शब्दाची जात नाही', विरामचिन्ह: 'विरामचिन्ह हे लेखनाचे चिन्ह, शब्दाची जात नाही' }], [['noun', 'pronoun', 'adjective', 'verb', 'adverb'], 'parts of speech', { vowel: 'a vowel is a kind of letter, not a part of speech', consonant: 'a consonant is a kind of letter, not a part of speech', comma: 'a comma is a punctuation mark' }],
    [['बुध', 'शुक्र', 'मंगळ', 'गुरू', 'शनी'], 'ग्रह', { चंद्र: 'चंद्र हा पृथ्वीचा उपग्रह', सूर्य: 'सूर्य हा तारा', ध्रुवतारा: 'ध्रुवतारा हा तारा' }], [['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'], 'planets', { Moon: 'the Moon is the Earth\'s satellite', Sun: 'the Sun is a star', 'Pole Star': 'the Pole Star is a star' }]];
  def('r7wordOdd2', {
    idea: ['तिघांना एकाच नावाखाली आणता येते का ते पाहा (ग्रह, 31 दिवसांचे महिने, राजधानी-शहरे …). जो त्या नावाखाली येत नाही तो वेगळा — आणि तो का येत नाही ते सांगता आले पाहिजे.', 'See whether three of them fit under one name (planets, 31-day months, capital cities …). The one that does not fit is odd — and you should be able to say why.'],
    easy: ['गटाचे नाव मोठ्याने म्हणा: "बुध, शुक्र, मंगळ — ग्रह"; चौथा त्यात बसतो का?', 'Say the group name aloud: "Mercury, Venus, Mars — planets"; does the fourth fit?'],
    trap: ['जवळचा संबंध असलेला शब्द (चंद्र — आकाशात दिसतो) गटात धरणे.', 'Keeping a closely linked word (the Moon — also in the sky) in the group.'],
    tip: ['उत्तर दिल्यावर "का?" हे एका वाक्यात सांगा.', 'After answering, say "why" in one sentence.'],
  }, (q, en) => {
    const a = ansT(q), c = WODD.find(x => x[2][a]); if (!c) return null; const k = wr(q).find(kk => c[0].includes(OT(q, kk)));
    return { easy: tx(en, `${wr(q).map(kk => OT(q, kk)).join(', ')} — ${c[1]}. ${c[2][a]}.`, `${wr(q).map(kk => OT(q, kk)).join(', ')} — ${c[1]}. ${c[2][a][0].toUpperCase() + c[2][a].slice(1)}.`),
      trap: k ? trapAt(q, en, k, `${OT(q, k)} हाही ${c[1]} मध्ये येतो — गटात बसतो; वेगळा ${a}: ${c[2][a]}`, `${OT(q, k)} is also one of the ${c[1]} — it belongs; the odd one is ${a}: ${c[2][a]}`) : '' };
  });
  def('r7figGroup', {
    idea: ['प्रत्येक आकृतीच्या बाजू आणि आतले ठिपके मोजा. गटातील आकृत्यांत बाजू व ठिपके यांत एकच नाते असते (ठिपके = बाजू + k, बाजूंच्या दुप्पट, बाजू − 1).', 'Count each figure\'s sides and the dots inside. The group\'s figures share one link between sides and dots (dots = sides + k, twice the sides, sides − 1).'],
    easy: ['प्रश्नातील प्रत्येक आकृतीसमोर "बाजू → ठिपके" लिहा; नियम दिसला की पर्यायांत तोच शोधा.', 'Write "sides → dots" for each question figure; once the rule shows, look for it in the options.'],
    trap: ['फक्त बाजू किंवा फक्त ठिपके पाहणे.', 'Looking only at the sides or only at the dots.'],
    tip: ['ठिपके मोजताना एकेकावर बोट ठेवा.', 'Touch each dot while counting.'],
  }, (q, en) => {
    const r = stepHas(q, /^(?:नियम|Rule): (.+)$/); if (!r) return null;
    const t = r[1], kAdd = (t.match(/\+ (\d+)/) || [])[1], f = /दुप्पट|twice/.test(t) ? n => 2 * n : kAdd ? n => n + +kAdd : n => n - 1;
    const parse = k => { const sv = svgOf(q.option_images?.[k]), pts = (sv.match(/<polygon points="([^"]+)"/) || [])[1]; if (!pts) return null; return [pts.trim().split(/\s+/).length, (sv.match(/r="3\.2"/g) || []).length]; };
    let best = null;
    for (const k of wrP(q)) { const p = parse(k); if (p) { const d = Math.abs(f(p[0]) - p[1]); if (!best || d < best[1]) best = [k, d, p]; } }
    const ap = parse(q.answer); if (!ap || f(ap[0]) !== ap[1]) return null;
    return { easy: tx(en, `नियम: ${t}. ${ap[0]} बाजू → ${f(ap[0])} ठिपके → पर्याय ${q.answer} ✔.`, `Rule: ${t}. ${ap[0]} sides → ${f(ap[0])} dots → option ${q.answer} ✔.`),
      trap: best ? trapAt(q, en, best[0], `${best[2][0]} बाजूंना ${f(best[2][0])} ठिपके हवेत, यात ${best[2][1]} — ${best[1] === 1 ? 'फक्त एका ठिपक्याचा फरक, म्हणून नीट मोजल्याशिवाय बरोबर वाटतो' : 'नियम मोडतो'}`, `${best[2][0]} sides need ${f(best[2][0])} dots, this has ${best[2][1]} — ${best[1] === 1 ? 'just one dot off, so it looks right unless you count carefully' : 'it breaks the rule'}`) : '' };
  });

  /* ═════════════ वेन, प्रतिमा, आकृती ═════════════ */
  const VSH = [p => (p[0] - 95) ** 2 + (p[1] - 85) ** 2 < 62 ** 2,
    p => { const [x, y] = p, A = [25, 200], B = [235, 200], C = [132, 70]; const sd = (P, Q) => (Q[0] - P[0]) * (y - P[1]) - (Q[1] - P[1]) * (x - P[0]); const d1 = sd(A, B), d2 = sd(B, C), d3 = sd(C, A); return (d1 < 0 && d2 < 0 && d3 < 0) || (d1 > 0 && d2 > 0 && d3 > 0); },
    p => p[0] > 110 && p[0] < 225 && p[1] > 30 && p[1] < 145];
  const SHN = [['वर्तुळ', 'circle'], ['त्रिकोण', 'triangle'], ['चौरस', 'square']];
  def('r7shapeVenn', {
    idea: ['प्रत्येक संख्या कोणकोणत्या आकृत्यांच्या आत आहे ते पाहा. "दोन्हींत पण तिसऱ्यात नाही" म्हणजे दोन आकृत्यांच्या सामाईक भागात, तिसरीच्या रेषेबाहेर.', 'See which figures each number is inside. "In both but not in the third" means in the shared part of two figures, outside the third one\'s line.'],
    easy: ['प्रत्येक संख्येसमोर (व, त्रि, चौ) अशा खुणा लिहा; मग प्रश्नाची अट लावा.', 'Write (C, T, S) marks next to each number; then apply the question\'s condition.'],
    trap: ['तिन्ही आकृत्यांत असलेली संख्या "दोन्हींत" म्हणून घेणे.', 'Taking the number that is in all three as "in both".'],
    tip: ['बोट संख्येवर ठेवून प्रत्येक रेषा ओलांडते का ते पाहा.', 'Put a finger on the number and see which lines it is inside.'],
  }, (q, en) => {
    const T = svgTexts(q.image).filter(t => /^\d+$/.test(t.s)); if (T.length < 7) return null;
    const reg = T.map(t => [+t.s, [0, 1, 2].filter(i => VSH[i]([t.x, t.y - 5]))]);
    const nm = r => r.map(i => SHN[i][en ? 1 : 0]).join(en ? ' + ' : ' + ');
    const inside = v => { const r = reg.find(x => x[0] === v); return r ? r[1] : null; };
    const a = ansVal(q), single = inside(a);
    const lst = reg.map(([v, r]) => `${v} (${nm(r)})`).join(', ');
    let trap = '';
    const all3 = reg.find(x => x[1].length === 3);
    if (single && /पण|but not/.test(Qt(q))) {
      trap = trapOf(q, en, [all3 ? [all3[0], `${all3[0]} त्या दोन्हींत आहे, पण तिसऱ्या आकृतीतही आहे (तिन्हींत)`, `${all3[0]} is in both, but also inside the third figure (all three)`] : null, [(t, v) => inside(v), `ही संख्या ${''}वेगळ्या भागात`, 'this number is in another part']]);
      for (const k of wr(q)) { const r = inside(optVal(q, k)); if (r && trap.includes(`(${OT(q, k)})`) && !trap.includes('तिन्हींत') && !trap.includes('all three')) trap = trapAt(q, en, k, `${OT(q, k)} फक्त ${nm(r)} मध्ये आहे`, `${OT(q, k)} is only in ${nm(r)}`); }
    } else if (single) {
      for (const k of wr(q)) { const r = inside(optVal(q, k)); if (r) { trap = trapAt(q, en, k, `${OT(q, k)} फक्त ${nm(r)} मध्ये — तिन्हींत नाही`, `${OT(q, k)} is only in ${nm(r)} — not in all three`); if (r.length === 2) break; } }
    } else {
      const v7 = all3 ? all3[0] : 0, s1 = reg.filter(x => x[1].length === 1).reduce((s, x) => s + x[0], 0), s2 = reg.filter(x => x[1].length === 2).reduce((s, x) => s + x[0], 0), tot = reg.reduce((s, x) => s + x[0], 0);
      trap = trapOf(q, en, [[a + v7, `तिन्हींत असलेली ${v7} ही मिळवली — ती अटीत बसत नाही`, `${v7}, which is in all three, was added — it does not fit the condition`], [a - v7, `तिन्हींत असलेली ${v7} राहिली — तीही या आकृतीच्या आत आहे`, `${v7}, in all three, was left out — it is also inside this figure`], [s1, 'ही फक्त एकाच आकृतीतील संख्यांची बेरीज', 'this is the sum of the numbers in one figure only'], [s2, 'ही बरोबर दोन आकृत्यांतील संख्यांची बेरीज', 'this is the sum of the numbers in exactly two figures'], [tot - a, 'ही उरलेल्या सर्व संख्यांची बेरीज', 'this is the sum of all the other numbers']]);
    }
    return { easy: tx(en, `प्रत्येक संख्या कुठे: ${lst}.`, `Where each number is: ${lst}.`), trap };
  });
  const VS = 'AHIMOTUVWXY', HS = 'BCDEHIKOX';
  def('r7symLetters', {
    idea: ['उभ्या आरशात अक्षरांचा क्रम उलटतो आणि प्रत्येक अक्षर डावे-उजवे उलटते — म्हणून A H I M O T U V W X Y सारखी (उभ्या रेषेने सम) अक्षरे आणि उलट वाचला तरी तोच शब्द लागतो. पाण्यात वर-खाली उलटते, क्रम तसाच — म्हणून B C D E H I K O X सारखी (आडव्या रेषेने सम) अक्षरे पुरतात.', 'An upright mirror turns the order of the letters round and flips each letter left-right — so the word needs letters balanced left-right (A H I M O T U V W X Y) and must read the same backwards. Water flips top and bottom and keeps the order — letters balanced top-bottom (B C D E H I K O X) are enough.'],
    easy: ['आरसा: दोन अटी (अक्षरे सम + उलटा शब्द तोच). पाणी: एकच अट (प्रत्येक अक्षर आडव्या रेषेने सम).', 'Mirror: two checks (balanced letters + reads the same backwards). Water: one check (each letter balanced top-bottom).'],
    trap: ['उलट वाचला तरी तोच शब्द (DAD) पण अक्षरे सम नाहीत, असा शब्द निवडणे.', 'Picking a word that reads the same backwards (DAD) but whose letters are not balanced.'],
    tip: ['दोन्ही याद्या लक्षात ठेवा: आरसा AHIMOTUVWXY, पाणी BCDEHIKOX.', 'Remember both lists: mirror AHIMOTUVWXY, water BCDEHIKOX.'],
  }, (q, en, Q) => {
    const water = /पाण्या|water/.test(Q), set = water ? HS : VS, a = ansT(q);
    if (/किती अक्षरे|How many of these/.test(Q)) {
      const L = Q.split('\n').pop().trim().split(/\s+/), ok = L.filter(c => set.includes(c)), other = water ? VS : HS, nm = L.find(c => !set.includes(c) && other.includes(c));
      return { easy: tx(en, `${L.join(' ')} → ${water ? 'पाण्यात' : 'आरशात'} तशीच: ${ok.join(', ')} → ${ok.length}.`, `${L.join(' ')} → unchanged ${water ? 'in water' : 'in a mirror'}: ${ok.join(', ')} → ${ok.length}.`),
        trap: trapOf(q, en, [nm ? [ok.length + 1, `${nm} ${water ? 'उभ्या रेषेने सम (आरशात तसेच)' : 'आडव्या रेषेने सम (पाण्यात तसेच)'} आहे, पण ${water ? 'पाण्यात' : 'आरशात'} उलटते — ते मोजायचे नाही`, `${nm} is balanced ${water ? 'left-right (same in a mirror)' : 'top-bottom (same in water)'}, but it flips ${water ? 'in water' : 'in a mirror'} — it does not count`] : null, [L.length - ok.length, 'बदलणारी अक्षरे मोजली', 'the letters that change were counted'], [ok.length - 1, 'एक सम अक्षर सुटले', 'one balanced letter was missed']]) };
    }
    let trap = '';
    for (const k of wr(q)) {
      const w = OT(q, k), bad = w.split('').find(c => !set.includes(c));
      if (!water && bad && w === w.split('').reverse().join('')) { trap = trapAt(q, en, k, `${w} उलट वाचला तरी तोच, पण ${bad} आरशात उलटे दिसते`, `${w} reads the same backwards, but ${bad} looks flipped in a mirror`); break; }
      if (!water && !bad) { trap = trapAt(q, en, k, `${w} ची सर्व अक्षरे सम, पण आरशात क्रम उलटतो: ${w.split('').reverse().join('')} — वेगळा शब्द`, `every letter of ${w} is balanced, but the mirror turns the order round: ${w.split('').reverse().join('')} — another word`); break; }
      if (water && bad) { trap = trapAt(q, en, k, `${w} मधील ${bad} पाण्यात उलटे (वरचे खाली) दिसते`, `the ${bad} of ${w} turns upside down in water`); if (HS.includes(w[0])) break; }
    }
    return { easy: tx(en, `${a}: प्रत्येक अक्षर ${a.split('').join(', ')} ${water ? 'आडव्या रेषेने सम' : `उभ्या रेषेने सम आणि उलटा क्रमही ${a.split('').reverse().join('')} = ${a}`}.`, `${a}: every letter ${a.split('').join(', ')} is balanced ${water ? 'top-bottom' : `left-right, and backwards ${a.split('').reverse().join('')} = ${a}`}.`), trap };
  });
  const picWrong = q => wrP(q)[0];
  def('r7piece', {
    idea: ['रिकाम्या जागेचा आकार नीट पाहा: किती छोटे चौरस, सर्वांत लांब ओळ कुठे, कोपरा कुठे. योग्य तुकडा फिरवला की तंतोतंत बसतो — बाकीच्यांत एक चौरस वेगळ्या जागी असतो.', 'Look closely at the shape of the gap: how many small squares, where the longest row is, where the corner is. The right piece fits exactly when turned — the others have one square in a different place.'],
    easy: ['तुकडा मनात 90° ने फिरवा (घड्याळासारखा) आणि लांब ओळ रिकाम्या जागेच्या लांब ओळीशी जुळवा.', 'Turn the piece 90° in your mind (like a clock hand) and match its long row with the gap\'s long row.'],
    trap: ['फक्त चौरस मोजून ठरवणे — चुकीच्या तुकड्यांतही तितकेच चौरस असतात.', 'Deciding by counting squares only — the wrong pieces have the same number.'],
    tip: ['सर्वांत वेगळा भाग (एकटा बाहेर आलेला चौरस) आधी जुळवा.', 'Match the most unusual bit (a square sticking out) first.'],
  }, (q, en) => {
    const s = stepHas(q, /(\d+) (?:छोटे चौरस|small squares)/), k = picWrong(q); if (!s || !k || (svgOf(q.option_images[k]).match(/<rect /g) || []).length !== +s[1]) return null;
    return { trap: trapAt(q, en, k, `त्यातही ${s[1]} छोटे चौरस आहेत, म्हणून बरोबर वाटतो — पण त्याचा एक चौरस वेगळ्या जागी; कसाही फिरवला तरी रिकाम्या जागेत बसत नाही`, `it also has ${s[1]} small squares, so it looks right — but one of its squares is in another place; no turn makes it fit`) };
  });
  def('r7hidden2', {
    idea: ['लहान आकृती मोठ्या आकृतीत जशीच्या तशी शोधायची — तोच आकार, तीच लांबी, तीच दिशा (फिरवायची नाही). लहान आकृतीची प्रत्येक रेषा मोठ्या आकृतीत सापडली पाहिजे.', 'Find the small figure inside the big one exactly as it is — same shape, same length, same direction (no turning). Every line of the small figure must be found in the big one.'],
    easy: ['लहान आकृतीतील सर्वांत वेगळी रेषा (उदा. तिरपी) आधी मोठ्या आकृतीत शोधा; तिथून बाकीच्या रेषा जुळवा.', 'First find the most unusual line of the small figure (say a slanting one) in the big figure; match the rest from there.'],
    trap: ['आकार जवळजवळ सारखा म्हणून निवडणे — एक रेषा जरी नसली तरी चूक.', 'Choosing a nearly matching shape — one missing line makes it wrong.'],
    tip: ['रेषा-रेषा तपासा; अंदाजाने उत्तर देऊ नका.', 'Check line by line; do not guess.'],
  }, (q, en) => {
    const k = picWrong(q); if (!k) return null; const n = svgLines(q.option_images?.[k]).length;
    return { trap: trapAt(q, en, k, `त्यातही ${n} रेषा आहेत आणि आकार ओळखीचा वाटतो — पण त्यातली किमान एक रेषा मोठ्या आकृतीत त्या जागी, त्या दिशेने नाही`, `it also has ${n} lines and looks familiar — but at least one of its lines is not in the big figure at that place and in that direction`) };
  });
  def('r7foldOver', {
    idea: ['पारदर्शक कागद घडीच्या रेषेवर दुमडला की डाव्या भागाच्या रेषा आरशासारख्या उलटून उजव्या भागावर येतात (घडीजवळची जवळ, लांबची लांब; वर-खाली बदलत नाही). उजव्या भागाच्या रेषा तशाच राहतात — दोन्ही दिसतात.', 'When a transparent sheet is folded on the line, the left half\'s lines flip like a mirror onto the right half (near the fold stays near, far stays far; up and down do not change). The right half\'s lines stay — both are seen.'],
    easy: ['डाव्या भागातील प्रत्येक रेषेचे घडीपासूनचे अंतर मोजा; घडीनंतर ती उजवीकडे तेवढ्याच अंतरावर येते.', 'Measure each left-half line from the fold; after folding it lies the same distance to the right.'],
    trap: ['डावा भाग न उलटता नुसता सरकवणे, किंवा उजव्या भागाच्या रेषा विसरणे.', 'Sliding the left half across without flipping it, or forgetting the right half\'s own lines.'],
    tip: ['तिरप्या रेषा घडीनंतर उलट्या दिशेने तिरप्या होतात — ते आधी तपासा.', 'Slanting lines slant the other way after folding — check those first.'],
  }, (q, en) => {
    const key = es => uniq(es.map(e => { const p = [[e[0], e[1]], [e[2], e[3]]].map(x => x.map(v => Math.round(v * 2) / 2).join(',')).sort(); return p.join('|'); })).sort().join(';');
    const QL = svgLines(q.image).filter(l => !/dc2626/.test(l.a)).map(l => [(l.p[0] - 10) / 30, (l.p[1] - 10) / 30, (l.p[2] - 10) / 30, (l.p[3] - 10) / 30]);
    if (!QL.length) return null;
    const L = QL.filter(e => e[0] <= 2 && e[2] <= 2), Rt = QL.filter(e => e[0] >= 2 && e[2] >= 2 && !(e[0] <= 2 && e[2] <= 2));
    const mir = e => [4 - e[0], e[1], 4 - e[2], e[3]], sh = e => [e[0] + 2, e[1], e[2] + 2, e[3]], vf = e => [4 - e[0], 3 - e[1], 4 - e[2], 3 - e[3]];
    const C = [[[...Rt, ...L.map(sh)], 'डावा भाग उलटला नाही, नुसता उजवीकडे सरकवला — घडीत तो आरशासारखा उलटतो', 'the left half was only slid across, not flipped — a fold flips it like a mirror'], [[...Rt, ...L.map(vf)], 'डावा भाग वर-खालीही उलटवला — घडीत फक्त डावे-उजवे उलटते', 'the left half was also turned upside down — a fold flips only left-right'], [L.map(mir), 'फक्त डाव्या भागाच्या रेषा घेतल्या — उजव्या भागाच्या रेषा (कागद पारदर्शक) राहिल्या', 'only the left half\'s lines — the right half\'s own lines (the sheet is transparent) were forgotten'], [[...Rt, ...L.slice(1).map(mir)], 'डाव्या भागाची एक रेषा सुटली', 'one line of the left half was missed']].map(c => [key(c[0]), c[1], c[2]]);
    const right = key([...Rt, ...L.map(mir)]);
    const OK = k => key(svgLines(q.option_images?.[k]).map(l => [(l.p[0] - 10) / 30 + 2, (l.p[1] - 4) / 30, (l.p[2] - 10) / 30 + 2, (l.p[3] - 4) / 30]));
    if (OK(q.answer) !== right) return null;
    for (const k of wrP(q)) { const c = C.find(x => x[0] === OK(k)); if (c) return { trap: trapAt(q, en, k, c[1], c[2]) }; }
    return null;
  });
  def('r7triQuad', {
    idea: ['आकृती मोजताना क्रमाने मोजा: आधी एका भागाचे आकार, मग दोन भाग मिळून, मग तीन … प्रत्येक बिंदूला अक्षर द्या आणि आकाराचे नाव (ABC, ABCD) लिहा — दोनदा मोजणे टळते.', 'Count in order: first one-part shapes, then two parts together, then three … Give every point a letter and write each shape\'s name (ABC, ABCD) — nothing is counted twice.'],
    easy: ['मोठी बाहेरची आकृतीही एक आकार म्हणून मोजायला विसरू नका.', 'Do not forget the big outer shape itself.'],
    trap: ['लहान भाग मिळून बनणारे मोठे आकार सोडणे, किंवा तीन बिंदू एका रेषेत असलेला "त्रिकोण" मोजणे.', 'Missing big shapes made of small parts, or counting a "triangle" whose three points are on one line.'],
    tip: ['यादी लिहून मोजा — परीक्षेतही 1 मिनिट पुरे.', 'Count with a written list — 1 minute is enough even in the paper.'],
  }, (q, en, Q) => {
    const t = stepHas(q, /\((\d+)\): (.+)$/), all = ST(q).map(s => s.match(/^(?:त्रिकोण|Triangles) \((\d+)\)|^(?:चौकोन|Quadrilaterals) \((\d+)\)/)).filter(Boolean);
    if (!t || all.length < 2) return null; const T = +all[0][1], Qd = +all[1][2];
    const triQ = /त्रिकोण आहेत|How many triangles/.test(Q), quQ = /चौकोन आहेत|How many quadrilaterals/.test(Q), a = ansVal(q);
    return { easy: tx(en, `त्रिकोण ${T}, चौकोन ${Qd} (नावांची यादी वर पद्धत 1 मध्ये).${!triQ && !quQ ? ` फरक: ${Math.max(T, Qd)} − ${Math.min(T, Qd)} = ${Math.abs(T - Qd)}.` : ''}`, `Triangles ${T}, quadrilaterals ${Qd} (the named list is in the steps).${!triQ && !quQ ? ` Difference: ${Math.max(T, Qd)} − ${Math.min(T, Qd)} = ${Math.abs(T - Qd)}.` : ''}`),
      trap: trapOf(q, en, [triQ ? [Qd, 'ही चौकोनांची संख्या — त्रिकोण विचारले', 'this is the number of quadrilaterals — triangles are asked'] : quQ ? [T, 'ही त्रिकोणांची संख्या — चौकोन विचारले', 'this is the number of triangles — quadrilaterals are asked'] : null,
        [a - 1, 'लहान भाग जोडून बनणारा एक मोठा आकार सुटला', 'one big shape made of small parts was missed'], [a + 1, 'एक आकार दोनदा मोजला (नावे लिहिली की दिसते)', 'one shape was counted twice (writing the names shows it)'], [a + 2, 'दोन आकार दोनदा मोजले', 'two shapes were counted twice']]) };
  });
  def('r7segPoints', {
    idea: ['दोन बिंदू = एक रेषा, तीन बिंदू (एका रेषेत नसलेले) = एक त्रिकोण. n बिंदूंतून रेषा n(n − 1)/2 आणि त्रिकोण n(n − 1)(n − 2)/6. पण k बिंदू एका रेषेत असतील तर त्यांच्या सर्व जोड्या एकच रेषा देतात आणि त्यांच्यातून त्रिकोण बनत नाही.', 'Two points make a line, three points not in a line make a triangle. From n points: lines n(n − 1)/2, triangles n(n − 1)(n − 2)/6. But if k points are on one line, all their pairs give just one line and they make no triangle.'],
    easy: ['आधी सगळे बिंदू वेगळे मानून मोजा, मग एका रेषेतील बिंदूंसाठी दुरुस्ती करा.', 'Count first as if no three were in a line, then correct for the points on one line.'],
    trap: ['एका रेषेतील बिंदूंची दुरुस्ती विसरणे.', 'Forgetting the correction for the points on one line.'],
    tip: ['सूत्रे: रेषा = nC2, त्रिकोण = nC3.', 'Formulas: lines = nC2, triangles = nC3.'],
  }, (q, en, Q) => {
    const n = SN(Q), N = n[0], k = /एकाच सरळ रेषेत आहेत|lie on one straight line/.test(Q) ? n[1] : 0, tri = /त्रिकोण|triangles/.test(Q), a = ansVal(q);
    const v = tri ? C3(N) - C3(k) : C2(N) - C2(k) + (k ? 1 : 0); if (v !== a) return null;
    return { easy: tri ? tx(en, `${N} बिंदूंतून ${N} × ${N - 1} × ${N - 2} ÷ 6 = ${C3(N)}${k ? `; एका रेषेतील ${k} बिंदूंचे ${C3(k)} "त्रिकोण" खरे नाहीत → ${C3(N)} − ${C3(k)} = ${v}` : ''}.`, `From ${N} points: ${N} × ${N - 1} × ${N - 2} ÷ 6 = ${C3(N)}${k ? `; the ${C3(k)} "triangles" of the ${k} points in a line are not real → ${C3(N)} − ${C3(k)} = ${v}` : ''}.`)
      : tx(en, `${N} बिंदूंच्या जोड्या ${N} × ${N - 1} ÷ 2 = ${C2(N)}${k ? `; एका रेषेतील ${k} बिंदूंच्या ${C2(k)} जोड्या म्हणजे एकच रेषा → ${C2(N)} − ${C2(k)} + 1 = ${v}` : ''}.`, `Pairs of ${N} points: ${N} × ${N - 1} ÷ 2 = ${C2(N)}${k ? `; the ${C2(k)} pairs of the ${k} points in a line are one line → ${C2(N)} − ${C2(k)} + 1 = ${v}` : ''}.`),
      trap: trapOf(q, en, tri ? [[C3(N), `एका रेषेतील ${k} बिंदूंची दुरुस्ती विसरली — त्यांच्यातून त्रिकोण बनत नाही`, `the ${k} points in a line were not corrected for — they make no triangle`], [C3(N) - k, `फक्त ${k} वजा केले — वजा करायचे ${C3(k)} (त्या ${k} बिंदूंतून बनणारे सर्व त्रिक)`, `only ${k} was taken away — take away ${C3(k)} (all the threes from those ${k} points)`], [C2(N), 'ही रेषांची संख्या — त्रिकोण विचारले', 'this is the number of lines — triangles are asked'], [a + 1, 'एक जास्त', 'one too many']]
        : [[C2(N), `एका रेषेतील ${k} बिंदू वेगवेगळ्या रेषा देतात असे धरले — त्या सर्व मिळून एकच रेषा`, `the ${k} points in a line were taken as giving separate lines — together they give one line`], [C2(N) - C2(k), `त्या ${k} बिंदूंच्या जोड्या वजा केल्या पण त्यांची एक रेषा (+1) मिळवायची राहिली`, `the pairs of those ${k} points were taken away but their one line (+1) was not added back`], [N * (N - 1), '2 ने भागायचे राहिले — AB व BA एकच रेषा', 'the ÷ 2 was forgotten — AB and BA are the same line'], [a + 1, 'एक जास्त', 'one too many']]) };
  });

  /* ═════════════ घड्याळ, गुण, डोकी-पाय, कोडी ═════════════ */
  const mixV = s => { const m = dg(s).match(/(?:(\d+)\s+)?(\d+)\/(\d+)|(\d+)/); if (!m) return NaN; return m[4] ? +m[4] : (+(m[1] || 0)) + m[2] / m[3]; };
  def('r7clock', {
    idea: ['घड्याळाचे 12 भाग = 360°, म्हणून एक आकडा = 30°. मिनिट काटा मिनिटाला 6°, आणि तास काटाही मिनिटाला ½° पुढे सरकतो. म्हणून कोन = |30 × तास − 5.5 × मिनिटे|; 180° पेक्षा जास्त आला तर 360 मधून वजा करा.', 'A clock\'s 12 parts = 360°, so one number = 30°. The minute hand turns 6° a minute, and the hour hand also moves ½° a minute. So the angle = |30 × hours − 5.5 × minutes|; if it is over 180°, take it from 360.'],
    easy: ['काट्यांमध्ये किती आकडे ते मोजा (× 30°), मग तास काटा मिनिटांच्या अर्ध्या अंशाने पुढे गेला ते वजा/मिळवा.', 'Count the numbers between the hands (× 30°), then correct for the hour hand moving half a degree per minute.'],
    trap: ['तास काटा मिनिटांबरोबर पुढे सरकतो हे विसरणे.', 'Forgetting that the hour hand moves on with the minutes.'],
    tip: ['सूत्र: |30H − 5.5M| — 20 सेकंदांत उत्तर.', 'Formula: |30H − 5.5M| — an answer in 20 seconds.'],
  }, (q, en, Q) => {
    const m1 = Q.match(/(\d+) वाजून (\d+) मिनिटे/) || Q.match(/shows (\d+):(\d+)/) || Q.match(/time is (\d+):(\d+)/), m0 = Q.match(/(\d+) वाजले आहेत/);
    if (m1 || m0) {
      const h = +(m1 || m0)[1], m = m1 ? +m1[2] : 0, ang = Math.abs(30 * h - 5.5 * m), A = ang > 180 ? 360 - ang : ang; if (A !== ansVal(q)) return null;
      const w6 = Math.abs(30 * h - 6 * m), W6 = w6 > 180 ? 360 - w6 : w6;
      return { easy: tx(en, `${h} वर तास काटा = ${30 * h}°, मिनिट काटा ${m} × 6 = ${6 * m}°, आणि तास काटा आणखी ${m} ÷ 2 = ${m / 2}° पुढे. फरक |${30 * h} + ${m / 2} − ${6 * m}| = ${ang}°${ang > 180 ? ` → 360 − ${ang} = ${A}°` : ''}.`, `The hour hand at ${h} = ${30 * h}°, the minute hand ${m} × 6 = ${6 * m}°, and the hour hand has moved ${m} ÷ 2 = ${m / 2}° more. Gap |${30 * h} + ${m / 2} − ${6 * m}| = ${ang}°${ang > 180 ? ` → 360 − ${ang} = ${A}°` : ''}.`),
        trap: trapOf(q, en, [m ? [W6, `तास काटा ${h} वरच धरला — ${m} मिनिटांत तो ${m / 2}° पुढे गेला आहे`, `the hour hand was kept on ${h} — in ${m} minutes it has moved ${m / 2}°`] : null, [360 - A, 'हा मोठा (बाहेरचा) कोन — लहान कोन विचारला', 'this is the big (outer) angle — the smaller one is asked'], [A + 15, '15° (अर्धे घर) जास्त मोजले', '15° (half a number) too many'], [Math.abs(A - 30), 'एक घर (30°) कमी मोजले', 'one number (30°) too few']]) };
    }
    const meet = stepHas(q, /: ([\d:, ]+)$/), n = ansVal(q);
    const tt = [...Q.matchAll(/(सकाळी|दुपारी|सायंकाळी|रात्री)? ?(\d+):(\d+) ?(a\.m\.|p\.m\.)?/g)].map(m => { let h = +m[2]; const p = m[1] || m[4]; if (/दुपारी|सायंकाळी|रात्री|p\.m\./.test(p || '') && h !== 12) h += 12; return h * 60 + +m[3]; });
    const span = tt.length === 2 ? Math.round((tt[1] - tt[0]) / 60) : null;
    return { easy: tx(en, `काटे 12 तासांत 11 वेळा भेटतात (दर 65 5/11 मिनिटांनी). या वेळेतील भेटी: ${meet ? meet[1] : ''} → ${n}.`, `The hands meet 11 times in 12 hours (every 65 5/11 minutes). Meetings in this time: ${meet ? meet[1] : ''} → ${n}.`),
      trap: trapOf(q, en, [span ? [span, `दर तासाला एक भेट धरली (${span} तास = ${span} भेटी) — पण 11 ते 1 दरम्यान भेट फक्त 12:00 ला एकदाच`, `one meeting every hour was assumed (${span} hours = ${span}) — but between 11 and 1 they meet only once, at 12:00`] : null, [n + 1, 'सुरुवातीच्या/शेवटच्या वेळेजवळची भेट दिलेल्या वेळेबाहेर आहे, तरी मोजली', 'a meeting just outside the given time was counted'], [n - 1, 'एक भेट सुटली', 'one meeting was missed']]) };
  });
  def('r7score', {
    idea: ['सगळी उत्तरे बरोबर असती तर किती गुण, ते आधी काढा. प्रत्येक चुकीमुळे दोन नुकसान: बरोबरचे गुण मिळत नाहीत आणि वर कापले जातात. म्हणून एक चूक = (बरोबरचे + कापलेले) गुण कमी.', 'First find the marks if everything were right. Each mistake costs twice: the marks for a right answer are lost and more are cut. So one mistake = (right marks + cut marks) fewer.'],
    easy: ['कमी पडलेले गुण ÷ (बरोबरचे + कापलेले) = चुका; बरोबर = एकूण − चुका.', 'Marks short ÷ (right + cut) = mistakes; right = total − mistakes.'],
    trap: ['प्रत्येक चुकीचे फक्त कापलेले गुण धरणे.', 'Counting only the cut marks for each mistake.'],
    tip: ['उत्तर मिळाल्यावर उलट तपासा: बरोबर × गुण − चुका × कापलेले = मिळालेले.', 'Check back: right × marks − wrong × cut = the score.'],
  }, (q, en, Q) => {
    const [n, p, m, S] = SN(Q), c = (S + m * n) / (p + m), wrongQ = /चुकली|were wrong/.test(Q), a = ansVal(q);
    if (!Number.isInteger(c) || (wrongQ ? n - c : c) !== a) return null;
    return { easy: tx(en, `सगळे बरोबर: ${p} × ${n} = ${p * n}. मिळाले ${S}, म्हणजे ${p * n - S} कमी. एक चूक = ${p} + ${m} = ${p + m} गुण कमी → चुका ${p * n - S} ÷ ${p + m} = ${n - c}; बरोबर ${n} − ${n - c} = ${c}. तपासा: ${p} × ${c} − ${m} × ${n - c} = ${S} ✔.`, `All right: ${p} × ${n} = ${p * n}. Got ${S}, so ${p * n - S} short. One mistake = ${p} + ${m} = ${p + m} marks → mistakes ${p * n - S} ÷ ${p + m} = ${n - c}; right ${n} − ${n - c} = ${c}. Check: ${p} × ${c} − ${m} × ${n - c} = ${S} ✔.`),
      trap: trapOf(q, en, wrongQ ? [[c, 'ही बरोबर उत्तरांची संख्या — चुकलेली विचारली', 'this is the number of right answers — the wrong ones are asked'], [Math.round((p * n - S) / p), `प्रत्येक चुकीमुळे फक्त ${p} गुण गेले असे धरले — कापलेला ${m} गुणही धरायचा (${p} + ${m})`, `each mistake was taken to cost only ${p} — the cut ${m} counts too (${p} + ${m})`], [n - c + 1, 'एक जास्त — उलट तपासा', 'one too many — check back'], [n - c - 1, 'एक कमी — उलट तपासा', 'one too few — check back']]
        : [[n - c, 'हे चुकलेले नेम — अचूक विचारले', 'these are the misses — the correct shots are asked'], [Math.round(S / p), `गुण ÷ ${p} केले — कापलेले गुण विसरले`, `the score ÷ ${p} — the cut marks were forgotten`], [c + 1, `तपासा: ${p} × ${c + 1} − ${m} × ${n - c - 1} = ${p * (c + 1) - m * (n - c - 1)}, ${S} नव्हे`, `check: ${p} × ${c + 1} − ${m} × ${n - c - 1} = ${p * (c + 1) - m * (n - c - 1)}, not ${S}`], [c - 1, `तपासा: ${p} × ${c - 1} − ${m} × ${n - c + 1} = ${p * (c - 1) - m * (n - c + 1)}, ${S} नव्हे`, `check: ${p} × ${c - 1} − ${m} × ${n - c + 1} = ${p * (c - 1) - m * (n - c + 1)}, not ${S}`]]) };
  });
  def('r7legs', {
    idea: ['सगळे प्राणी दोन पायांचे आहेत असे मानून पाय मोजा. उरलेले (जादा) पाय फक्त चार पायांच्या प्राण्यांचे — प्रत्येकी 2 जादा.', 'Pretend every animal has two legs and count. The extra legs belong only to the four-legged ones — 2 extra each.'],
    easy: ['जादा पाय ÷ 2 = चार पायांचे प्राणी; डोकी − ते = दोन पायांचे.', 'Extra legs ÷ 2 = four-legged animals; heads − those = two-legged ones.'],
    trap: ['जादा पायांनाच प्राण्यांची संख्या मानणे, किंवा विचारलेला प्राणी बदलणे.', 'Taking the extra legs as the number of animals, or answering for the other animal.'],
    tip: ['उलट तपासा: डोकी व पाय दोन्ही जुळतात का?', 'Check back: do both the heads and the legs match?'],
  }, (q, en, Q) => {
    const n = SN(Q), a = ansVal(q);
    if (/दुपटीपेक्षा|twice the number/.test(Q)) {
      const E2 = n[0]; if (E2 / 2 !== a) return null;
      return { easy: tx(en, `प्रत्येक डोक्याचे 2 पाय धरले की उरलेले ${E2} पाय फक्त गायींचे — प्रत्येक गायीला 2 जादा: ${E2} ÷ 2 = ${a}.`, `Count 2 legs for every head; the ${E2} extra legs are only the cows' — 2 extra per cow: ${E2} ÷ 2 = ${a}.`),
        trap: trapOf(q, en, [[E2, 'हे जादा पाय — प्रत्येक गायीला 2 जादा, म्हणून ÷ 2', 'these are the extra legs — each cow has 2 extra, so ÷ 2'], [E2 / 4 | 0, 'जादा पाय ÷ 4 केले — गायीचे सगळे 4 नव्हे, फक्त 2 पाय जादा', 'the extra legs were divided by 4 — a cow has only 2 extra legs, not 4'], [a + 2, 'हिशोबात 2 जास्त', '2 too many'], [a - 2, 'हिशोबात 2 कमी', '2 too few']]) };
    }
    const [H, Lg] = n, deer = (Lg - 2 * H) / 2, ducks = H - deer; if (ducks !== a) return null;
    return { easy: tx(en, `सगळे बदक मानले: ${H} × 2 = ${2 * H} पाय. जादा ${Lg} − ${2 * H} = ${Lg - 2 * H} → हरिणे ${Lg - 2 * H} ÷ 2 = ${deer}; बदके ${H} − ${deer} = ${ducks}. तपासा: 4 × ${deer} + 2 × ${ducks} = ${Lg} ✔.`, `All ducks: ${H} × 2 = ${2 * H} legs. Extra ${Lg} − ${2 * H} = ${Lg - 2 * H} → deer ${Lg - 2 * H} ÷ 2 = ${deer}; ducks ${H} − ${deer} = ${ducks}. Check: 4 × ${deer} + 2 × ${ducks} = ${Lg} ✔.`),
      trap: trapOf(q, en, [[deer, 'ही हरणांची संख्या (जादा पाय ÷ 2) — बदके = डोकी − हरिणे', 'this is the number of deer (extra legs ÷ 2) — ducks = heads − deer'], [Lg / 4 | 0, 'सगळे पाय ÷ 4 — सगळे प्राणी चार पायांचे नाहीत', 'all legs ÷ 4 — not every animal has four legs'], [ducks + 2, 'तपासा: पाय जुळत नाहीत', 'check: the legs do not match'], [H - ducks + 2, 'हरिणांच्या संख्येत 2 मिळवले', '2 added to the deer']]) };
  });
  def('r7clock2', {
    idea: ['आरशातील वेळ + खरी वेळ = 12:00 (11:60). पुढे जाणारे घड्याळ दर तासाला ठरावीक मिनिटे पुढे जाते. काट्यांचा कोन: मिनिट काटा तास काट्यापेक्षा मिनिटाला 5.5° जास्त फिरतो.', 'Mirror time + real time = 12:00 (11:60). A fast clock gains fixed minutes every hour. For the angle: the minute hand gains 5.5° a minute on the hour hand.'],
    easy: ['आरसा: 11:60 मधून वजा करा (तास व मिनिटे वेगळी).', 'Mirror: subtract from 11:60 (hours and minutes separately).'],
    trap: ['चुकीच्या वेळेतून (13:00, 11:00) वजा करणे, किंवा पुढे जाणाऱ्या घड्याळात वजा करणे.', 'Subtracting from the wrong time (13:00, 11:00), or subtracting for a fast clock.'],
    tip: ['12 तासांत काटे 11 वेळा एकत्र, 22 वेळा काटकोनात, 11 वेळा सरळ रेषेत (उलट).', 'In 12 hours the hands meet 11 times, are at right angles 22 times and opposite 11 times.'],
  }, (q, en, Q) => {
    const hm = t => { t = ((t % 720) + 720) % 720; const h = Math.floor(t / 60), m = t % 60; return `${h || 12}:${String(m).padStart(2, '0')}`; };
    const tm = s => { const m = s.match(/(\d+):(\d+)/); return m ? (+m[1] % 12) * 60 + +m[2] : NaN; };
    if (/आरशात|mirror/.test(Q)) {
      const t = tm(Q), a = hm(720 - t); if (a !== ansT(q)) return null;
      return { easy: tx(en, `11:60 − ${hm(t)} = ${a}. तपासा: ${hm(t)} + ${a} = 12:00 ✔.`, `11:60 − ${hm(t)} = ${a}. Check: ${hm(t)} + ${a} = 12:00 ✔.`),
        trap: trapOf(q, en, [[hm(780 - t), '13:00 मधून वजा केले — 12:00 मधून', 'subtracted from 13:00 — use 12:00'], [hm(660 - t), '11:00 मधून वजा केले — 12:00 (11:60) मधून', 'subtracted from 11:00 — use 12:00 (11:60)'], [hm(690 - t), '11:30 मधून वजा केले', 'subtracted from 11:30'], [hm(t + 360), '6 तास मिळवले — आरशात 12 मधून वजा', '6 hours were added — a mirror means taking it from 12'], [hm(t), 'हीच आरशातली वेळ — खरी विचारली', 'this is the mirror reading — the real time is asked']]) };
    }
    if (/पुढे जाते|gains/.test(Q)) {
      const n = SN(Q), k = n[0], N = n[3], real = tm(Q.split(/खरी वेळ|real time is/)[1] || ''), a = hm(real + N * k); if (a !== ansT(q)) return null;
      return { easy: tx(en, `${N} तासांत ${N} × ${k} = ${N * k} मिनिटे पुढे: ${hm(real)} + ${N * k} मिनिटे = ${a}.`, `In ${N} hours it gains ${N} × ${k} = ${N * k} minutes: ${hm(real)} + ${N * k} min = ${a}.`),
        trap: trapOf(q, en, [[hm(real - N * k), 'घड्याळ पुढे जाते — वेळ वजा नव्हे, मिळवायची', 'the clock is fast — add the minutes, do not subtract'], [hm(real + k), `फक्त एका तासाचा फरक (${k} मिनिटे) धरला — ${N} तासांचा हवा`, `only one hour's gain (${k} min) — ${N} hours are needed`], [hm(real + (N + 1) * k), `${N + 1} तास धरले`, `${N + 1} hours were used`], [hm(real + (N - 1) * k), `${N - 1} तास धरले`, `${N - 1} hours were used`]]) };
    }
    if (/केव्हा असतील|when will the hands/.test(Q)) {
      const h = SN(Q)[0], th = /0°/.test(Q) && !/180°|90°|60°|120°/.test(Q) ? 0 : (SN(Q.match(/(\d+)°/)?.[0] || '')[0] ?? 0), first = /पहिल्यांदा|first time/.test(Q), a = mixV(ansT(q));
      const sols = uniq([1, -1].flatMap(s => [-1, 0, 1].map(j => 2 * (30 * h + s * th + 360 * j)))).filter(x => x > 0 && x < 660).sort((x, y) => x - y);
      const num = sols.find(x => near(x / 11, a)); if (num === undefined) return null;
      return { easy: tx(en, `m मिनिटांनी कोन = |${30 * h} − 5.5m| = ${th} → 5.5m = ${num / 2} → m = ${num / 2} × 2/11 = ${num}/11 = ${ansT(q).replace(/\s*मिनिटे|\s*minutes/, '')} मिनिटे.`, `After m minutes the angle = |${30 * h} − 5.5m| = ${th} → 5.5m = ${num / 2} → m = ${num / 2} × 2/11 = ${num}/11 = ${ansT(q).replace(/\s*minutes/, '')} minutes.`),
        trap: trapOf(q, en, [[t => near(mixV(t), num / 12), '5.5 ऐवजी 6 ने भागले — तास काटाही मिनिटाला ½° पुढे जातो, म्हणून फरक 5.5°', 'divided by 6 instead of 5.5 — the hour hand also moves ½° a minute, so the gain is 5.5°'], ...sols.filter(x => x !== num).map(x => [t => near(mixV(t), x / 11), `ही ${first ? 'दुसरी' : 'पहिली'} वेळ — प्रश्नात ${first ? 'पहिल्यांदा' : 'दुसऱ्यांदा'} विचारले`, `this is the ${first ? 'second' : 'first'} time — the ${first ? 'first' : 'second'} is asked`]), [t => near(mixV(t), num / 11 + 1), 'एक मिनिट जास्त', 'one minute too many'], [t => near(mixV(t), num / 11 - 1), 'एक मिनिट कमी', 'one minute too few']]) };
    }
    if (/काटकोन|right angles/.test(Q)) {
      const [s, e] = SN(Q), span = e - s, a = ansVal(q);
      return { easy: tx(en, `${s} ते ${e} = ${span} तास → साधारण ${2 * span} काटकोन; ${s} ते ${e} मध्ये 3:00 किंवा 9:00 चा भाग असेल तर तिथे दोन काटकोन एकत्र (एकच) → ${a}.`, `${s} to ${e} = ${span} hours → about ${2 * span}; if 3:00 or 9:00 falls inside, two right angles become one there → ${a}.`),
        trap: trapOf(q, en, [[2 * span, `दर तासाला 2 काटकोन धरले (${span} × 2) — पण 3:00 व 9:00 च्या आसपास दोनऐवजी एकच`, `2 right angles every hour (${span} × 2) — but near 3:00 and 9:00 there is one instead of two`], [a + 1, 'एक जास्त', 'one too many'], [a - 1, 'एक कमी', 'one too few']]) };
    }
    return null;
  });
  def('r7arrive', {
    idea: ['वेळ = अंतर ÷ वेग. दशांश तास मिनिटांत: 0.25 = 15, 0.5 = 30, 0.75 = 45 मिनिटे. खांब ओलांडताना आगगाडी फक्त स्वतःची लांबी जाते; किमी/तास × 5/18 = मी/से.', 'Time = distance ÷ speed. Decimal hours in minutes: 0.25 = 15, 0.5 = 30, 0.75 = 45. To pass a pole a train covers only its own length; km/h × 5/18 = m/s.'],
    easy: ['आधी लागणारा वेळ तास-मिनिटांत लिहा, मग निघण्याच्या वेळेत मिळवा.', 'First write the time taken in hours and minutes, then add it to the starting time.'],
    trap: ['एकके न बदलता भागणे (किमी/तास व मीटर).', 'Dividing without changing the units (km/h and metres).'],
    tip: ['सकाळ/दुपार बदलते का ते शेवटी पाहा (12 ओलांडले का?).', 'At the end see whether a.m. turns into p.m. (did it pass 12?).'],
  }, (q, en, Q) => {
    const a = ansT(q);
    if (/खांब|pole/.test(Q)) {
      const [L, v] = SN(Q), ms = v * 5 / 18, t = L / ms; if (t !== ansVal(q)) return null;
      return { easy: tx(en, `${v} × 5/18 = ${F(ms)} मी/से; ${L} ÷ ${F(ms)} = ${t} सेकंद.`, `${v} × 5/18 = ${F(ms)} m/s; ${L} ÷ ${F(ms)} = ${t} seconds.`),
        trap: trapOf(q, en, [[Math.round(L / v), `${L} ÷ ${v} केले — आधी किमी/तास चे मी/से (× 5/18) करायचे`, `${L} ÷ ${v} — first change km/h to m/s (× 5/18)`], [2 * t, 'दुप्पट — फक्त गाडीची लांबी, खांबाची लांबी नाही', 'doubled — only the train\'s length counts, a pole has none'], [t + 2, 'हिशोबात 2 जास्त', '2 too many'], [t - 2, 'हिशोबात 2 कमी', '2 too few']]) };
    }
    const n = SN(Q), clk = t => { const h = Math.floor(t / 60) % 24, m = t % 60, hh = `${h % 12 || 12}:${String(m).padStart(2, '0')}`; return en ? `${hh} ${h < 12 ? 'a.m.' : 'p.m.'}` : `${h < 12 ? 'सकाळी' : h < 16 ? 'दुपारी' : h < 20 ? 'सायंकाळी' : 'रात्री'} ${hh}`; };
    const pm = /(दुपारी|सायंकाळी|रात्री) \d|\d p\.m\./.test(Q.split(/निघाली|covered/)[0]);
    let h0 = n[0] % 12 + (pm ? 12 : 0); const t0 = h0 * 60 + n[1], [D, v] = en ? [n[2], n[3]] : [n[3], n[2]], mins = D * 60 / v;
    if (clk(t0 + mins) !== dg(a)) return null;
    return { easy: tx(en, `${D} ÷ ${v} = ${F(D / v)} तास = ${Math.floor(mins / 60)} तास ${mins % 60} मिनिटे; ${clk(t0)} + ${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')} = ${clk(t0 + mins)}.`, `${D} ÷ ${v} = ${F(D / v)} hours = ${Math.floor(mins / 60)} h ${mins % 60} min; ${clk(t0)} + ${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')} = ${clk(t0 + mins)}.`),
      trap: trapOf(q, en, [[clk(t0 + D), `${D} किमी हे ${D} मिनिटे म्हणून मिळवले — आधी वेळ = अंतर ÷ वेग`, `the ${D} km were added as ${D} minutes — first time = distance ÷ speed`], [clk(t0 + Math.round(D / v) * 60), `${F(D / v)} तास पूर्ण तासात गोल केले — ${F(D / v - Math.floor(D / v))} तास = ${mins % 60} मिनिटे`, `${F(D / v)} hours were rounded to whole hours — ${F(D / v - Math.floor(D / v))} hour = ${mins % 60} minutes`], [clk(t0 + mins + 30), '30 मिनिटे जास्त — दशांश तास मिनिटांत बदलताना चूक', '30 minutes too many — a slip turning decimal hours into minutes'], [clk(t0 + mins - 15), '15 मिनिटे कमी', '15 minutes too few'], [clk(t0 + mins + 60), 'एक तास जास्त', 'one hour too many']]) };
  });
  def('r7mathPuzzle', {
    idea: ['कोडी सूत्राने नव्हे तर प्रश्न नीट वाचून सुटतात: हस्तांदोलनात एक हस्तांदोलन दोघांचे, गोगलगाय शेवटच्या दिवशी घसरत नाही, "N सोडून सर्व" म्हणजे N उरले, दोन्हींत नापास झालेले दोनदा मोजले जातात.', 'Puzzles are solved by reading carefully: one handshake belongs to two people, the snail does not slip on the last day, "all but N" means N are left, those failing both are counted twice.'],
    easy: ['लहान संख्यांवर (3 लोक, 5 मीटर विहीर) करून नियम तपासा.', 'Try the rule on small numbers (3 people, a 5 m well).'],
    trap: ['प्रश्नातील शब्दाचा अर्थ न पाहता थेट गुणाकार/वजाबाकी.', 'Multiplying or subtracting straight away without the meaning of the words.'],
    tip: ['उत्तर मिळाल्यावर ते प्रश्नातल्या गोष्टीत बसवून पाहा.', 'Put your answer back into the story and see if it fits.'],
  }, (q, en, Q) => {
    const n = SN(Q), a = ansVal(q);
    if (/हस्तांदोलन|handshake/i.test(Q)) {
      if (/किती लोक होते|How many people were there/.test(Q)) { const H = n[0], p = (1 + Math.sqrt(1 + 8 * H)) / 2; if (p !== a) return null;
        return { easy: tx(en, `n(n − 1) = 2 × ${H} = ${2 * H}; लगतच्या दोन संख्यांचा गुणाकार ${2 * H}: ${p} × ${p - 1} → ${p} लोक.`, `n(n − 1) = 2 × ${H} = ${2 * H}; two numbers next to each other with product ${2 * H}: ${p} × ${p - 1} → ${p} people.`),
          trap: trapOf(q, en, [[p - 1, `${p - 1} × ${p - 2} ÷ 2 = ${C2(p - 1)}, ${H} नव्हे`, `${p - 1} × ${p - 2} ÷ 2 = ${C2(p - 1)}, not ${H}`], [p + 1, `${p + 1} × ${p} ÷ 2 = ${C2(p + 1)}, ${H} नव्हे`, `${p + 1} × ${p} ÷ 2 = ${C2(p + 1)}, not ${H}`], [Math.round(H / 2), 'हस्तांदोलने ÷ 2 केले — सूत्र n(n − 1)/2 उलट सोडवायचे', 'handshakes ÷ 2 — the rule n(n − 1)/2 must be worked backwards']]) }; }
      const N = n[0], H = C2(N); if (H !== a) return null;
      return { easy: tx(en, `प्रत्येकजण ${N - 1} जणांशी: ${N} × ${N - 1} = ${N * (N - 1)}; पण एक हस्तांदोलन दोघांचे → ÷ 2 = ${H}.`, `Each shakes hands with ${N - 1}: ${N} × ${N - 1} = ${N * (N - 1)}; but one handshake belongs to two → ÷ 2 = ${H}.`),
        trap: trapOf(q, en, [[N * (N - 1), 'प्रत्येक हस्तांदोलन दोनदा मोजले (A–B आणि B–A) — 2 ने भागायचे', 'each handshake was counted twice (A–B and B–A) — divide by 2'], [N * N, `${N} × ${N} — माणूस स्वतःशी हस्तांदोलन करत नाही आणि ÷ 2 हवे`, `${N} × ${N} — nobody shakes their own hand, and ÷ 2 is needed`], [C2(N + 1), `${N + 1} लोक धरले`, `${N + 1} people were used`], [C2(N - 1), `${N - 1} लोक धरले`, `${N - 1} people were used`]]) };
    }
    if (/गोगलगाय|snail/.test(Q)) {
      const [h, u, d] = n, net = u - d, days = Math.ceil((h - u) / net) + 1; if (days !== a) return null;
      return { easy: tx(en, `शेवटच्या दिवशी ${u} मी चढून बाहेर; आधी ${h} − ${u} = ${h - u} मी. रोज निव्वळ ${net} मी → ${Math.ceil((h - u) / net)} दिवस, + शेवटचा 1 = ${days}.`, `On the last day it climbs ${u} m and is out; before that ${h} − ${u} = ${h - u} m. Net ${net} m a day → ${Math.ceil((h - u) / net)} days, + the last 1 = ${days}.`),
        trap: trapOf(q, en, [[Math.ceil(h / net), `${h} ÷ ${net} केले — शेवटच्या दिवशी ती घसरत नाही, बाहेरच येते`, `${h} ÷ ${net} — on the last day it does not slip, it gets out`], [days + 1, 'शेवटच्या दिवसानंतरची रात्रही धरली', 'the night after the last day was counted too'], [days - 1, 'शेवटचा दिवस मोजायचा राहिला', 'the last day was not counted'], [Math.floor(h / u), `${h} ÷ ${u} — रात्रीचे घसरणे विसरले`, `${h} ÷ ${u} — the slipping at night was forgotten`]]) };
    }
    if (/सोडून बाकी|All but/.test(Q)) {
      const [S0, N] = n; if (N !== a) return null;
      return { easy: tx(en, `"${N} सोडून सर्व पळाल्या" म्हणजे ${N} राहिल्या — हिशोबाची गरजच नाही.`, `"All but ${N} ran away" means ${N} stayed — no sum is needed.`),
        trap: trapOf(q, en, [[S0 - N, `${S0} − ${N} केले — हे पळून गेलेल्या; राहिल्या त्या ${N}`, `${S0} − ${N} — these ran away; ${N} stayed`], [S0, 'सुरुवातीच्या सर्व', 'all the sheep at the start'], [S0 + N, 'मिळवले', 'added']]) };
    }
    if (/साठवते|saves 1 rupee/.test(Q)) {
      const N = n[n.length - 1], s = N * (N + 1) / 2; if (s !== a) return null;
      return { easy: tx(en, `1 + 2 + … + ${N} = ${N} × ${N + 1} ÷ 2 = ${s} (पहिला + शेवटचा = ${N + 1}, अशा ${N / 2} जोड्या).`, `1 + 2 + … + ${N} = ${N} × ${N + 1} ÷ 2 = ${s} (first + last = ${N + 1}, ${N / 2} such pairs).`),
        trap: trapOf(q, en, [[N * (N + 1), '2 ने भागायचे राहिले', 'the ÷ 2 was forgotten'], [N * N, `${N} × ${N} — प्रत्येक दिवशी ${N} रुपये नाहीत`, `${N} × ${N} — it is not ${N} rupees every day`], [N * (N - 1) / 2, 'एक दिवस कमी मोजला (1 ते n − 1)', 'one day short (1 to n − 1)'], [s + N, `${N} दोनदा मिळवले`, `${N} was added twice`]]) };
    }
    if (/सम संख्यांचा|consecutive even/.test(Q)) {
      const P = n[0], x = Math.round((-2 + Math.sqrt(4 + 4 * P)) / 2); if (x + 2 !== a) return null;
      return { easy: tx(en, `√${P} ≈ ${F(Math.sqrt(P))}; जवळच्या सम संख्या ${x} व ${x + 2}: ${x} × ${x + 2} = ${P} ✔ → मोठी ${x + 2}.`, `√${P} ≈ ${F(Math.sqrt(P))}; the even numbers around it: ${x} and ${x + 2}: ${x} × ${x + 2} = ${P} ✔ → the bigger is ${x + 2}.`),
        trap: trapOf(q, en, [[x, 'ही लहान संख्या — मोठी विचारली', 'this is the smaller one — the bigger is asked'], [x + 1, 'ही सम नाही (गुणाकाराचे वर्गमूळ)', 'this is not even (it is the square root)'], [x + 4, `${x + 2} × ${x + 4} = ${(x + 2) * (x + 4)}, ${P} नव्हे`, `${x + 2} × ${x + 4} = ${(x + 2) * (x + 4)}, not ${P}`]]) };
    }
    if (/उत्तीर्ण|passed/.test(Q)) {
      const [T0, m, e, b] = n; if (T0 - (m + e - b) !== a) return null;
      return { easy: tx(en, `किमान एकात नापास = ${m} + ${e} − ${b} = ${m + e - b} (दोन्हींतले ${b} दोनदा मोजले जातात). उत्तीर्ण = ${T0} − ${m + e - b} = ${a}.`, `Failed in at least one = ${m} + ${e} − ${b} = ${m + e - b} (the ${b} who failed both are counted twice). Passed = ${T0} − ${m + e - b} = ${a}.`),
        trap: trapOf(q, en, [[T0 - m - e, `${m} + ${e} वजा केले — पण दोन्हींत नापास झालेले ${b} दोनदा वजा झाले; ते एकदा परत मिळवा`, `${m} + ${e} were taken away — but the ${b} who failed both went twice; add them back once`], [T0 - (m + e + b), `${b} मिळवले — ते वजा करायचे (दोनदा मोजलेले)`, `${b} was added — it must be taken away (counted twice)`], [T0 - b, 'फक्त दोन्हींत नापास वजा केले', 'only those failing both were taken away'], [a + b, `${b} दोनदा परत मिळवले`, `${b} was added back twice`]]) };
    }
    return null;
  });

  /* ═════════════ घन व अक्षरमाला ═════════════ */
  def('r7cubePaint', {
    idea: ['रंगवलेला घन n × n × n तुकड्यांत कापला की: कोपऱ्यातील 8 घनांना 3 बाजू रंग, कडांवरील (कोपरे सोडून) 12(n − 2) घनांना 2, पृष्ठांच्या मधोमध 6(n − 2)² घनांना 1, आणि आतल्या (n − 2)³ घनांना एकही नाही.', 'Cut a painted cube into n × n × n: the 8 corner cubes have 3 painted faces, the 12(n − 2) edge cubes (not corners) have 2, the 6(n − 2)² face-middle cubes have 1 and the (n − 2)³ inside cubes have none.'],
    easy: ['तपासा: 8 + 12(n − 2) + 6(n − 2)² + (n − 2)³ = n³.', 'Check: 8 + 12(n − 2) + 6(n − 2)² + (n − 2)³ = n³.'],
    trap: ['विचारलेल्या गटाऐवजी दुसऱ्या गटाची संख्या घेणे.', 'Taking the count of another group.'],
    tip: ['काप k असतील तर n = k + 1.', 'With k cuts each way, n = k + 1.'],
  }, (q, en, Q) => {
    const cuts = SN(Q)[0], n = cuts + 1, m = n - 2, vals = [8, 12 * m, 6 * m * m, m ** 3];
    const nm = [['तीन बाजू रंगलेल्या (कोपरे)', 'three painted faces (corners)'], ['दोन बाजू (कडा)', 'two faces (edges)'], ['एक बाजू (पृष्ठांचे मधले)', 'one face (face middles)'], ['एकही नाही (आतले)', 'no face (inside)']];
    const i = /तीन बाजूंना|three faces/.test(Q) ? 0 : /दोन बाजूंना|two faces/.test(Q) ? 1 : /एका बाजूला|one face/.test(Q) ? 2 : 3; if (vals[i] !== ansVal(q)) return null;
    return { easy: tx(en, `n = ${cuts} + 1 = ${n}: कोपरे 8, कडा 12 × ${m} = ${vals[1]}, पृष्ठमध्य 6 × ${m}² = ${vals[2]}, आतले ${m}³ = ${vals[3]}; बेरीज ${vals.reduce((a, b) => a + b)} = ${n}³ ✔.`, `n = ${cuts} + 1 = ${n}: corners 8, edges 12 × ${m} = ${vals[1]}, face middles 6 × ${m}² = ${vals[2]}, inside ${m}³ = ${vals[3]}; total ${vals.reduce((a, b) => a + b)} = ${n}³ ✔.`),
      trap: trapOf(q, en, vals.map((v, j) => (j === i ? null : [v, `ही "${nm[j][0]}" घनांची संख्या — विचारले "${nm[i][0]}"`, `this is the count with ${nm[j][1]} — the question asks ${nm[i][1]}`])).concat([[vals[i] + 4, 'हिशोबात 4 जास्त', '4 too many']])) };
  });
  def('r7cubePaint2', {
    idea: ['समोरासमोरची पृष्ठे एकाच रंगाची असली की एका रंगाची दोन पृष्ठे कधीच एकमेकांना भेटत नाहीत. म्हणून दोन ठरावीक रंग = त्या रंगांच्या 4 कडा (कोपरे सोडून प्रत्येकी n − 2), तीन रंग = 8 कोपरे, फक्त एक रंग = त्या रंगाच्या 2 पृष्ठांचे मधले भाग.', 'When opposite faces share a colour, the two faces of one colour never meet. So two given colours = their 4 shared edges (n − 2 each, without corners), three colours = the 8 corners, one colour only = the middles of that colour\'s 2 faces.'],
    easy: ['एक घन डोळ्यासमोर आणा: वर-खाली एक रंग, पुढे-मागे दुसरा, डावी-उजवी तिसरा.', 'Picture a cube: top-bottom one colour, front-back another, left-right the third.'],
    trap: ['सर्व 12 कडा किंवा सर्व 6 पृष्ठे मोजणे.', 'Counting all 12 edges or all 6 faces.'],
    tip: ['n − 2 हा आकडा आधी लिहा — सगळी उत्तरे त्यावरच.', 'Write n − 2 first — every answer is built on it.'],
  }, (q, en, Q) => {
    const n = SN((Q.match(/\(प्रत्येक बाजूला (\d+)\)|\((\d+) along each edge\)/) || [''])[0])[0]; if (!n) return null;
    const m = n - 2, a = ansVal(q), why = [[12 * m, `ही सर्व 12 कडांवरील (कोणतेही दोन रंग) घनांची संख्या (12 × ${m})`, `this is the count on all 12 edges (any two colours) (12 × ${m})`], [4 * m, `ही दोन ठरावीक रंगांच्या 4 कडांची संख्या (4 × ${m})`, `this is the count on the 4 edges of two given colours (4 × ${m})`], [4 * n, `कडांवरचे कोपरेही धरले (4 × ${n}) — कोपऱ्यात तीन रंग असतात`, `the corners were counted on the edges too (4 × ${n}) — corners have three colours`], [6 * m * m, `ही सहाही पृष्ठांच्या मधल्या घनांची संख्या (6 × ${m}²)`, `this is the middles of all six faces (6 × ${m}²)`], [2 * m * m, `ही एका रंगाच्या 2 पृष्ठांच्या मधल्या घनांची संख्या (2 × ${m}²)`, `this is the middles of one colour's 2 faces (2 × ${m}²)`], [n * n, `ही एकाच पृष्ठावरील घनांची संख्या (${n} × ${n}) — त्या रंगाची दोन पृष्ठे आहेत`, `this is the cubes of one face only (${n} × ${n}) — that colour has two faces`], [2 * n * n, `ही त्या रंगाच्या दोन्ही पृष्ठांवरील सर्व घनांची संख्या (2 × ${n}²)`, `this is all the cubes on both faces of that colour (2 × ${n}²)`], [8 * m, `8 × ${m} — कडा 4 च आहेत`, `8 × ${m} — there are only 4 such edges`], [m * m, `एकाच पृष्ठाचा मधला भाग (${m}²) — त्या रंगाची दोन पृष्ठे`, `the middle of one face only (${m}²) — that colour has two faces`], [(m + 1) ** 3, `(${n} − 1)³ — आतले घन (${n} − 2)³`, `(${n} − 1)³ — the inside cubes are (${n} − 2)³`], [m ** 3, `ही आतल्या (एकही रंग नसलेल्या) घनांची संख्या (${m}³)`, `this is the inside (unpainted) cubes (${m}³)`], [8, 'हे 8 कोपरे — तिथे तीनही रंग', 'these are the 8 corners — they have all three colours']];
    const mine = why.find(w => w[0] === a);
    return { easy: tx(en, `n = ${n}, n − 2 = ${m}. ${mine ? mine[1].replace(/^ही |^हे /, '') : ''} = ${a}.`, `n = ${n}, n − 2 = ${m}. ${mine ? mine[2].replace(/^this is (the )?/, '') : ''} = ${a}.`), trap: trapOf(q, en, why.filter(w => w[0] !== a)) };
  });
  def('r7alphaPos', {
    idea: ['A ते Z ला 1 ते 26 क्रमांक. एखाद्या अक्षराच्या डावीकडे k वे = क्रमांक − k, उजवीकडे k वे = क्रमांक + k. सुरुवातीचे अक्षर मोजायचे नाही.', 'A to Z are 1 to 26. The k-th letter to the left of a letter = its number − k, to the right = its number + k. The starting letter is not counted.'],
    easy: ['EJOTY (5, 10, 15, 20, 25) लक्षात ठेवा — कोणतेही स्थान पटकन सापडते.', 'Remember EJOTY (5, 10, 15, 20, 25) — any place is quick to find.'],
    trap: ['सुरुवातीचे अक्षरही 1 म्हणून मोजणे.', 'Counting the starting letter as 1.'],
    tip: ['उजवीकडून n वे = डावीकडून (27 − n) वे.', 'n-th from the right = (27 − n)-th from the left.'],
  }, (q, en, Q) => {
    const n = SN(Q), left = /डावीकडील|to the left of/.test(Q), [a0, b] = en ? [n[1], n[0]] : [n[0], n[1]], pos = a0 + (left ? -b : b);
    if (lp(pos) !== ansT(q)) return null; const e5 = Math.round(pos / 5) * 5;
    return { easy: tx(en, `${a0} ${left ? '−' : '+'} ${b} = ${pos} → ${lp(pos)}${e5 >= 5 && e5 <= 25 ? ` (${lp(e5)} = ${e5} पासून ${pos - e5 >= 0 ? `+${pos - e5}` : pos - e5})` : ''}.`, `${a0} ${left ? '−' : '+'} ${b} = ${pos} → ${lp(pos)}${e5 >= 5 && e5 <= 25 ? ` (from ${lp(e5)} = ${e5}: ${pos - e5 >= 0 ? `+${pos - e5}` : pos - e5})` : ''}.`),
      trap: trapOf(q, en, [[lp(a0), `हे सुरुवातीचे (${a0} वे) अक्षरच — तिथून ${b} घरे सरकायचे`, `this is the starting (${ordE(a0)}) letter itself — you still had to move ${b}`], [lp(pos + (left ? 1 : -1)), 'सुरुवातीचे अक्षरही 1 म्हणून मोजले — मोजणी त्याच्या पुढच्या अक्षरापासून', 'the starting letter was counted as 1 — start counting from the next letter'], [lp(27 - pos), 'हे उत्तराचे विरुद्ध अक्षर (उलट बाजूने मोजले)', 'this is the opposite letter of the answer (counted from the other end)'], [lp(pos + 2), 'दोन घरे जास्त', 'two places too far']]) };
  });
  def('r7triNum', {
    idea: ['त्रिकोणी संख्या: 1, 3, 6, 10, 15 … म्हणजे n वी = 1 + 2 + … + n = n(n + 1)/2. आधी अक्षराचा क्रमांक (डावीकडून A = 1, किंवा उजवीकडून Z = 1), मग त्याची त्रिकोणी संख्या.', 'Triangular numbers: 1, 3, 6, 10, 15 … the n-th = 1 + 2 + … + n = n(n + 1)/2. First the letter\'s number (from the left A = 1, or from the right Z = 1), then its triangular number.'],
    easy: ['उजवीकडून क्रमांक = 27 − डावीकडून क्रमांक.', 'Place from the right = 27 − place from the left.'],
    trap: ['त्रिकोणी संख्या न घेता नुसत्या क्रमांकांची वजाबाकी.', 'Subtracting the plain places instead of the triangular numbers.'],
    tip: ['n(n + 1)/2 मनात: 20 → 210, 25 → 325.', 'n(n + 1)/2 in your head: 20 → 210, 25 → 325.'],
  }, (q, en, Q) => {
    const m = Q.match(/([A-Z]) − ([A-Z])/); if (!m) return null;
    const fromR = /उजवीकडून|from the right/.test(Q), k = c => (fromR ? 27 - pl(c) : pl(c)), t = c => k(c) * (k(c) + 1) / 2, v = t(m[1]) - t(m[2]); if (!near(v, ansVal(q))) return null;
    return { easy: tx(en, `${m[1]} = ${k(m[1])} वे → ${k(m[1])} × ${k(m[1]) + 1} ÷ 2 = ${t(m[1])}; ${m[2]} = ${k(m[2])} वे → ${t(m[2])}. ${t(m[1])} − ${t(m[2])} = ${F(v)}.`, `${m[1]} is ${ordE(k(m[1]))} → ${k(m[1])} × ${k(m[1]) + 1} ÷ 2 = ${t(m[1])}; ${m[2]} is ${ordE(k(m[2]))} → ${t(m[2])}. ${t(m[1])} − ${t(m[2])} = ${F(v)}.`),
      trap: trapOf(q, en, [[-v, `वजाबाकी उलटी केली (${m[2]} − ${m[1]})`, `subtracted the other way (${m[2]} − ${m[1]})`], [k(m[1]) - k(m[2]), 'त्रिकोणी संख्या न घेता फक्त क्रमांकांची वजाबाकी केली', 'only the places were subtracted, not the triangular numbers'], [v + k(m[1]), 'एका अक्षराची त्रिकोणी संख्या एक पायरी पुढची घेतली', 'one letter\'s triangular number was taken one step too far'], [v + 3, 'हिशोबात 3 जास्त', '3 too many']]) };
  });
  def('r7alphaCalc', {
    idea: ['अक्षरमाला गणितात प्रत्येक अक्षर म्हणजे त्याचा क्रमांक (A = 1 … Z = 26). पट, मधले अक्षर, बेरीज, मूळ संख्या — सर्व हिशोब क्रमांकांवर करून शेवटी परत अक्षरात.', 'In alphabet sums each letter is its number (A = 1 … Z = 26). Times, the middle letter, sums, primes — do every sum on the numbers and turn back into a letter at the end.'],
    easy: ['EJOTY = 5, 10, 15, 20, 25 — यावरून क्रमांक पटकन.', 'EJOTY = 5, 10, 15, 20, 25 — numbers come quickly from these.'],
    trap: ['गुणण्याऐवजी मिळवणे, किंवा मधल्यासाठी फरक घेणे.', 'Adding instead of multiplying, or taking the gap for the middle.'],
    tip: ['1 ते 26 मधील मूळ संख्या: 2 3 5 7 11 13 17 19 23 = B C E G K M Q S W.', 'Primes up to 26: 2 3 5 7 11 13 17 19 23 = B C E G K M Q S W.'],
  }, (q, en, Q) => {
    const a = ansT(q);
    if (/पट आहे|times the place/.test(Q)) {
      const k = SN(Q)[0], X = (Q.match(/स्थान ([A-Z]) च्या|place of ([A-Z])/) || []).slice(1).find(Boolean); if (!X || lp(k * pl(X)) !== a) return null; const x = pl(X);
      return { easy: tx(en, `${X} = ${x}; ${x} × ${k} = ${k * x} → ${a}.`, `${X} = ${x}; ${x} × ${k} = ${k * x} → ${a}.`), trap: trapOf(q, en, [[lp(x + k), `${x} + ${k} केले — "पट" म्हणजे गुणाकार`, `${x} + ${k} — "times" means multiply`], [lp(27 - k * x), 'उजवीकडून मोजले', 'counted from the right'], [lp(k * x + 1), 'एक घर पुढे', 'one place too far'], [lp(k * x - 1), 'एक घर मागे', 'one place short']]) };
    }
    if (/मध्यभागी|midway/.test(Q)) {
      const L = (Q.match(/([A-Z]) आणि ([A-Z])|between ([A-Z]) and ([A-Z])/) || []).slice(1).filter(Boolean), x = pl(L[0]), y = pl(L[1]); if (lp((x + y) / 2) !== a) return null;
      return { easy: tx(en, `${L[0]} = ${x}, ${L[1]} = ${y}; (${x} + ${y}) ÷ 2 = ${(x + y) / 2} → ${a}.`, `${L[0]} = ${x}, ${L[1]} = ${y}; (${x} + ${y}) ÷ 2 = ${(x + y) / 2} → ${a}.`), trap: trapOf(q, en, [[lp(y - x), `${y} − ${x} = ${y - x} हा फरक — मधले स्थान (${x} + ${y}) ÷ 2`, `${y} − ${x} = ${y - x} is the gap — the middle is (${x} + ${y}) ÷ 2`], [lp(27 - (x + y) / 2), 'उलट बाजूने मोजले', 'counted from the other end'], [lp((x + y) / 2 + 1), 'मधल्यापेक्षा एक पुढे', 'one past the middle'], [lp((x + y) / 2 - 1), 'मधल्यापेक्षा एक मागे', 'one before the middle']]) };
    }
    if (/सांकेतिक|In a code/.test(Q)) {
      const W = [...Q.matchAll(/\b([A-Z]{3})\b/g)].map(m => m[1]), w3 = W[W.length - 1]; if (sumW(w3) !== +a) return null; const sum = w => w.split('').map(pl).join(' + ');
      return { easy: tx(en, `${W[0]}: ${sum(W[0])} = ${sumW(W[0])} ✔ → नियम: स्थानांची बेरीज. ${w3}: ${sum(w3)} = ${a}.`, `${W[0]}: ${sum(W[0])} = ${sumW(W[0])} ✔ → rule: sum of the places. ${w3}: ${sum(w3)} = ${a}.`), trap: trapOf(q, en, [[sumW(oppW(w3)), 'उलट्या स्थानांची (27 − स्थान) बेरीज घेतली', 'the opposite places (27 − place) were added'], [+a + 1, 'बेरजेत 1 जास्त', 'the sum is one too many'], [+a - 1, 'बेरजेत 1 कमी', 'the sum is one short'], [+a + 2, 'एका अक्षराचे स्थान चुकले', 'one letter\'s place was wrong']]) };
    }
    const L = (Q.match(/([A-Z]) पासून ([A-Z])|From ([A-Z]) to ([A-Z])/) || []).slice(1).filter(Boolean); if (L.length < 2) return null;
    const x = pl(L[0]), y = pl(L[1]), pr = []; for (let i = x; i <= y; i++) if (isPr(i)) pr.push(i); if (pr.length !== +a) return null;
    return { easy: tx(en, `${L[0]} (${x}) ते ${L[1]} (${y}) मधील मूळ संख्या: ${pr.join(', ')} → ${pr.length}.`, `Primes from ${L[0]} (${x}) to ${L[1]} (${y}): ${pr.join(', ')} → ${pr.length}.`), trap: trapOf(q, en, [[y - x + 1 - pr.length, 'ही मूळ नसलेल्या स्थानांची संख्या', 'this is the count of places that are not prime'], x === 1 ? [pr.length + 1, '1 मूळ संख्या धरली — 1 मूळ नाही', '1 was taken as a prime — it is not'] : [pr.length + 1, 'एक संयुक्त संख्या (उदा. 9, 15, 21) मूळ धरली', 'a composite number (say 9, 15, 21) was taken as prime'], [pr.length - 1, 'एक मूळ संख्या सुटली', 'one prime was missed']]) };
  });

  /* ═════════════ विधाने व शब्द मोजणी ═════════════ */
  def('r7syllog', {
    idea: ['अनुमान "नक्की निघते" तेव्हाच, जेव्हा विधाने खरी मानली की ते प्रत्येक वेळी खरे राहते. रोजच्या अनुभवात खरे वाटते म्हणून नव्हे — फक्त दिलेल्या विधानांवरून.', 'An inference "follows" only if it stays true whenever the statements are true. Not because it sounds true in daily life — only from the given statements.'],
    easy: ['वेन आकृती काढा: "सर्व" = एक वर्तुळ दुसऱ्याच्या आत, "काही" = थोडी एकमेकांवर, "एकही नाही" = वेगळी. मग प्रत्येक अनुमान आकृतीत तपासा.', 'Draw the Venn diagram: "all" = one circle inside the other, "some" = overlapping, "no" = apart. Then test each inference on it.'],
    trap: ['रोजच्या अनुभवाने खरे वाटणारे अनुमान अचूक मानणे.', 'Accepting an inference because it sounds true in daily life.'],
    tip: ['"सर्व A हे B" वरून "सर्व B हे A" निघत नाही — फक्त "काही B हे A".', '"All A are B" does not give "all B are A" — only "some B are A".'],
  }, (q, en, Q) => {
    const sA = stepHas(q, /^A: (.+)$/), sB = stepHas(q, /^B: (.+)$/); if (!sA || !sB) return null;
    const ok = s => !/निघत नाही|does not/.test(s[1]), tA = ok(sA), tB = ok(sB);
    const inf = (Q.match(/\(A\) (.+?) \(B\) (.+?)\n/) || []).slice(1);
    const say = (x, t) => tx(en, `(${x}) ${t ? 'नक्की निघते' : 'नक्की निघत नाही'}`, `(${x}) ${t ? 'follows' : 'does not follow'}`);
    const optTV = s => (/दोन्ही अचूक|Both A and B are true/.test(s) ? [1, 1] : /फक्त A|Only A/.test(s) ? [1, 0] : /फक्त B|Only B/.test(s) ? [0, 1] : [0, 0]);
    let trap = '';
    for (const k of wr(q)) { const [a, b] = optTV(OT(q, k)); if ((a && !tA) || (b && !tB)) { const x = a && !tA ? 'A' : 'B', t = x === 'A' ? inf[0] : inf[1]; trap = trapAt(q, en, k, `(${x}) "${t || ''}" खरे वाटू शकते, पण दिलेल्या विधानांवरून ते नक्की ठरत नाही — असे न होणारी आकृतीही काढता येते`, `(${x}) "${t || ''}" may sound true, but the statements do not make it certain — a diagram where it fails can be drawn`); break; } }
    return { easy: tx(en, `${say('A', tA)}; ${say('B', tB)} → ${ansT(q)}.`, `${say('A', tA)}; ${say('B', tB)} → ${ansT(q)}.`), trap };
  });
  def('r7syllog2', {
    idea: ['तीन गटांची वेन आकृती विधाने खरी ठेवून अनेक प्रकारे काढता येते. निष्कर्ष तेव्हाच नक्की, जेव्हा तो सर्व शक्य आकृत्यांत खरा राहतो; एकाही आकृतीत खोटा ठरला तर तो निघत नाही.', 'A Venn diagram of three groups can be drawn in many ways that keep the statements true. A conclusion is certain only if it is true in every such diagram; if even one diagram makes it false, it does not follow.'],
    easy: ['"सर्व" = आत, "काही" = थोडे एकमेकांवर, "एकही नाही" = वेगळे. प्रत्येक पर्यायासाठी तो खोटा ठरेल अशी आकृती काढायचा प्रयत्न करा.', '"All" = inside, "some" = overlapping, "no" = apart. For each option try to draw a diagram that makes it false.'],
    trap: ['काही आकृत्यांत खरे ठरणारा निष्कर्ष "नक्की" मानणे.', 'Taking a conclusion that is true in some diagrams as certain.'],
    tip: ['"सर्व A B आहेत" वरून "काही B A आहेत" नक्की निघते, पण "सर्व B A आहेत" नाही.', '"All A are B" gives "some B are A" for sure, but not "all B are A".'],
  }, (q, en) => {
    const lines = ST(q).map(s => s.match(/^(.+?) — (.+)$/)).filter(Boolean);
    let trap = '';
    for (const k of wr(q)) { const o = OT(q, k), l = lines.find(x => x[1].trim() === o); if (l) { trap = trapAt(q, en, k, `"${o}" — ${l[2]}`, `"${o}" — ${l[2]}`); if (/काहींत|some/.test(l[2])) break; } }
    return { easy: tx(en, `"${ansT(q)}" हा निष्कर्ष विधाने खरी ठेवणाऱ्या प्रत्येक आकृतीत खरा राहतो — म्हणून नक्की.`, `"${ansT(q)}" stays true in every diagram that keeps the statements true — so it is certain.`), trap };
  });
  def('r7words', {
    idea: ['वाक्यातील प्रत्येक शब्द एकेक घेऊन अट तपासा आणि जुळणारे शब्द लिहून ठेवा — मनात मोजू नका.', 'Take the words one by one, test the condition and write down the ones that fit — do not count in your head.'],
    easy: ['जुळणाऱ्या शब्दांची यादी हीच तपासणी.', 'The list of fitting words is the check.'],
    trap: ['जवळजवळ अट पाळणारा शब्द मोजणे.', 'Counting a word that almost fits.'],
    tip: ['वाक्य दोनदा वाचा.', 'Read the sentence twice.'],
  }, (q, en, Q) => {
    const W = wordsB(quoted(Q)), a = ansT(q); if (!W.length) return null;
    if (/पुन्हा आलेले|letter repeated/.test(Q)) {
      const fit = W.filter(x => new Set(x.toLowerCase()).size < x.length); if (fit.length !== +a) return null;
      const far = fit.find(x => !/(.)\1/i.test(x)), near2 = W.find(x => new Set(x.toLowerCase()).size === x.length && x.length >= 7);
      return { easy: tx(en, `अक्षर पुन्हा आलेले शब्द: ${fit.join(', ')} → ${fit.length}.`, `Words with a repeated letter: ${fit.join(', ')} → ${fit.length}.`),
        trap: trapOf(q, en, [far ? [fit.length - 1, `"${far}" मध्ये अक्षर पुन्हा आले आहे पण शेजारी नाही — ते सुटते`, `"${far}" repeats a letter, but not side by side — it is easy to miss`] : null, near2 ? [fit.length + 1, `"${near2}" लांब आहे पण त्यात एकही अक्षर पुन्हा नाही`, `"${near2}" is long but repeats no letter`] : null, [fit.length + 2, 'काही शब्द दोनदा मोजले', 'some words were counted twice']]) };
    }
    if (/दोन वेगवेगळे स्वर|two different vowels/.test(Q)) {
      const vs = x => new Set(x.toLowerCase().replace(/[^aeiou]/g, '')), fit = W.filter(x => vs(x).size === 2); if (fit.length !== +a) return null;
      const one = W.find(x => vs(x).size === 1 && x.toLowerCase().replace(/[^aeiou]/g, '').length >= 2), many = fit.find(x => x.toLowerCase().replace(/[^aeiou]/g, '').length > 2);
      return { easy: tx(en, `नेमके दोन वेगवेगळे स्वर: ${fit.map(x => `${x} (${[...vs(x)].join(', ')})`).join(', ')} → ${fit.length}.`, `Exactly two different vowels: ${fit.map(x => `${x} (${[...vs(x)].join(', ')})`).join(', ')} → ${fit.length}.`),
        trap: trapOf(q, en, [one ? [fit.length + 1, `"${one}" मध्ये स्वर दोनदा दिसतो, पण दोन्ही "${[...vs(one)][0]}" — वेगवेगळा स्वर एकच`, `"${one}" shows a vowel twice, but both are "${[...vs(one)][0]}" — only one different vowel`] : null, many ? [fit.length - 1, `"${many}" मध्ये स्वर-अक्षरे जास्त, पण वेगवेगळे स्वर दोनच (${[...vs(many)].join(', ')}) — तो मोजायचा`, `"${many}" has more vowel letters, but only two different vowels (${[...vs(many)].join(', ')}) — it counts`] : null]) };
    }
    const k3 = W.filter(x => x.length === 3), k4 = W.filter(x => x.length === 4), d = k4.length - k3.length;
    const f = v => (v === 0 ? tx(en, 'समान', 'equal') : en ? `${v > 0 ? 'more' : 'less'} by ${Math.abs(v)}` : `${Math.abs(v)} ने ${v > 0 ? 'जास्त' : 'कमी'}`);
    if (norm(f(d)) !== norm(a)) return null;
    return { easy: tx(en, `तीन अक्षरी: ${k3.join(', ') || '—'} (${k3.length}); चार अक्षरी: ${k4.join(', ') || '—'} (${k4.length}) → ${k4.length} − ${k3.length} = ${d}.`, `Three-letter: ${k3.join(', ') || '—'} (${k3.length}); four-letter: ${k4.join(', ') || '—'} (${k4.length}) → ${k4.length} − ${k3.length} = ${d}.`),
      trap: trapOf(q, en, [d ? [f(-d), `तुलना उलटी केली — प्रश्न चार अक्षरी शब्दांविषयी: ${k4.length} विरुद्ध ${k3.length}`, `the comparison was turned round — the question is about four-letter words: ${k4.length} against ${k3.length}`] : null, [f(d + 1), 'एक शब्द चुकीच्या गटात मोजला (अक्षरे पुन्हा मोजा)', 'one word went into the wrong group (count its letters again)'], [f(d - 1), 'एक शब्द चुकीच्या गटात मोजला (अक्षरे पुन्हा मोजा)', 'one word went into the wrong group (count its letters again)']]) };
  });

  E.teachAdd(K7);
})(typeof window !== 'undefined' ? window : globalThis);
