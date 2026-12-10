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

  /* ═════════════ गणित A (job J2, 2026-12-10): lessons 1–7 — own a6_* kinds, Class 5 / AISSEE level ═════════════
     Each kind speaks मराठी + English (the same draws → the same question). Steps carry पद्धत 1 (नियम / सूत्र) and
     पद्धत 2 (तोंडी / तर्क) where the sum allows, and one ⚡ line. Forms of the paper: direct, reverse, "which is NOT",
     Statement I / II, (अ)–(ड) "which are correct", Assertion–Reason, match List-I / List-II, word problems, own figures.
     Every option set is built so that exactly one option is right (wrong options are checked against the rule). */
  const LNG = (mr, en) => (S.lang === 'en' && en !== undefined ? en : mr);
  const L2 = s => { const p = String(s).split('|'); return LNG(p[0], p[1] === undefined ? p[0] : p[1]); };
  const OPT = ['A', 'B', 'C', 'D'];
  function q4(R, q, a, wrong, steps, x = {}) {
    // J4: Class 5 level — no option or answer with more than 3 decimal places (a long decimal answer → another draw)
    const LONG = /\d\.\d{4,}/; if (LONG.test(a) || (x.keep && x.keep.some(o => LONG.test(o)))) return null; wrong = wrong.filter(w => !LONG.test(w));
    if (x.keep) { const i = x.keep.indexOf(a); if (i < 0 || new Set(x.keep).size !== 4) return null;
      return { q, fig: x.fig || '', sfig: '', keepOrder: true, options: { A: x.keep[0], B: x.keep[1], C: x.keep[2], D: x.keep[3] }, answer: OPT[i], steps }; }
    const ws = [...new Set(wrong.filter(w => w !== '' && w != null && w !== a && !/NaN|undefined|Infinity/.test(w)))];
    if (ws.length < 3 || /NaN|undefined|Infinity/.test(a)) return null;
    const opts = R.shuffle([a, ...R.shuffle(ws).slice(0, 3)]);
    return { q, fig: x.fig || '', sfig: '', options: { A: opts[0], B: opts[1], C: opts[2], D: opts[3] }, answer: OPT[opts.indexOf(a)], steps };
  }
  const G = (R, mr, en, a, wrong, steps, x) => q4(R, LNG(mr, en), String(a), wrong.map(String), steps.map(L2), x);
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a)), lcm = (a, b) => a / gcd(a, b) * b;
  const IN = n => Number(n).toLocaleString('en-IN'), US = n => Number(n).toLocaleString('en-US');
  const D = x => String(+(+x).toFixed(6));                       // a decimal without float noise or trailing zeros
  const isP = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const PR = []; for (let i = 2; i < 200; i++) if (isP(i)) PR.push(i);
  // fractions [n, d]
  const fr = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
  const fs = ([n, d]) => (d === 1 ? `${n}` : `${n}/${d}`);
  const mx = ([n, d]) => (d === 1 ? `${n}` : n > d ? `${Math.floor(n / d)} ${n % d}/${d}` : `${n}/${d}`);
  const fv = ([n, d]) => n / d;
  const pf = (R, maxD = 9) => { for (let t = 0; t < 50; t++) { const d = R.ri(2, maxD), n = R.ri(1, d - 1); if (gcd(n, d) === 1) return [n, d]; } return [1, 2]; };   // a proper fraction in lowest terms
  const fWrong = (a, cands, show = fs) => { const seen = new Set([fv(a).toFixed(9)]), out = []; for (const c of cands) { if (!c || c[0] <= 0 || c[1] <= 0) continue; const k = fv(c).toFixed(9); if (seen.has(k)) continue; seen.add(k); out.push(show(fr(c[0], c[1]))); } return out; };
  const W = (mr, en) => LNG(mr, en);
  const NAMES = [['अमन', 'Aman'], ['रिया', 'Riya'], ['सोहम', 'Soham'], ['तन्वी', 'Tanvi'], ['कबीर', 'Kabir'], ['सारा', 'Sara'], ['यश', 'Yash'], ['मीरा', 'Meera'], ['ओम', 'Om'], ['इशा', 'Isha']];
  const nm = p => LNG(p[0], p[1]);
  // ── shared paper forms ──
  const AB4 = () => LNG(['अ', 'ब', 'क', 'ड'], ['A', 'B', 'C', 'D']);
  // Statement I / II (options in the paper's fixed order). s = [text 'mr|en', truth, reason 'mr|en']
  function stmt2(R, head, s1, s2) {
    const k = s1[1] && s2[1] ? 2 : s1[1] ? 0 : s2[1] ? 1 : 3;
    const opts = LNG(['फक्त विधान I बरोबर आहे', 'फक्त विधान II बरोबर आहे', 'विधान I व II दोन्ही बरोबर आहेत', 'विधान I व II दोन्ही चूक आहेत'],
      ['Only Statement I is correct', 'Only Statement II is correct', 'Both Statements I and II are correct', 'Neither Statement I nor Statement II is correct']);
    return q4(R, LNG(`${L2(head)} खालील दोन विधाने वाचा:\nविधान I: ${L2(s1[0])}\nविधान II: ${L2(s2[0])}\nयोग्य पर्याय निवडा.`, `${L2(head)} Read the two statements:\nStatement I: ${L2(s1[0])}\nStatement II: ${L2(s2[0])}\nWhich option is right?`),
      opts[k], [], [s1, s2].map((s, i) => `${i ? 'II' : 'I'}: ${s[1] ? LNG('बरोबर', 'correct') : LNG('चूक', 'wrong')} — ${L2(s[2])}`).concat([LNG('⚡ प्रत्येक विधान वेगळे तपासा; एक जरी चुकले तरी "दोन्ही बरोबर" बाद', '⚡ check each statement on its own; one wrong rules out "both correct"')]), { keep: opts });
  }
  // (अ)–(ड): which of the four statements are correct. items: 4 × [text, truth, reason]
  function stmt4(R, head, items) {
    const AB = AB4(), set = items.map((x, i) => (x[1] ? i : -1)).filter(i => i >= 0); if (!set.length) return null;
    const say = s => (s.length === 4 ? LNG('(अ), (ब), (क) व (ड) सर्व', 'All of (A), (B), (C) and (D)') : s.length === 1 ? LNG(`फक्त (${AB[s[0]]})`, `Only (${AB[s[0]]})`) : LNG(`फक्त ${s.map(i => `(${AB[i]})`).join(', ').replace(/, ([^,]*)$/, ' व $1')}`, `Only ${s.map(i => `(${AB[i]})`).join(', ').replace(/, ([^,]*)$/, ' and $1')}`));
    const cand = [[0, 1, 2, 3], [0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3], [0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3], [0], [1], [2], [3]];
    const a = say(set), near = cand.filter(c => say(c) !== a).sort((x, y) => Math.abs(x.length - set.length) - Math.abs(y.length - set.length) + (R.r() - 0.5));
    return q4(R, LNG(`${L2(head)} खालीलपैकी कोणती विधाने बरोबर आहेत?\n${items.map((x, i) => `(${AB[i]}) ${L2(x[0])}`).join('\n')}`, `${L2(head)} Which of the following statements are correct?\n${items.map((x, i) => `(${AB[i]}) ${L2(x[0])}`).join('\n')}`),
      a, near.slice(0, 5).map(say), items.map((x, i) => `(${AB[i]}) ${x[1] ? LNG('बरोबर', 'correct') : LNG('चूक', 'wrong')} — ${L2(x[2])}`));
  }
  // one of four: "which is correct" (1 true + 3 false) or "which is NOT correct" (1 false + 3 true)
  function pick4(R, head, trues, falses, not) {
    const a = not ? R.pick(falses) : R.pick(trues), oth = R.shuffle(not ? trues : falses).slice(0, 3); if (oth.length < 3) return null;
    return q4(R, not ? LNG(`${L2(head)} खालीलपैकी कोणते विधान बरोबर नाही?`, `${L2(head)} Which of the following is NOT correct?`) : LNG(`${L2(head)} खालीलपैकी कोणते विधान बरोबर आहे?`, `${L2(head)} Which of the following is correct?`),
      L2(a[0]), oth.map(x => L2(x[0])), [`${L2(a[0])} — ${not ? LNG('चूक', 'wrong') : LNG('बरोबर', 'correct')}: ${L2(a[2])}`, ...oth.map(x => `${L2(x[0])} — ${not ? LNG('बरोबर', 'correct') : LNG('चूक', 'wrong')}`)]);
  }
  // Assertion (A) – Reason (R); k: 0 R explains A · 1 both true, R not the reason · 2 A true, R false · 3 A false, R true
  function arQ(R, a, r, k, why) {
    const opts = LNG(['विधान (A) व कारण (R) दोन्ही बरोबर असून (R) हे (A) चे योग्य स्पष्टीकरण आहे', '(A) व (R) दोन्ही बरोबर आहेत, पण (R) हे (A) चे योग्य स्पष्टीकरण नाही', '(A) बरोबर आहे, पण (R) चूक आहे', '(A) चूक आहे, पण (R) बरोबर आहे'],
      ['Both (A) and (R) are true and (R) is the correct explanation of (A)', 'Both (A) and (R) are true but (R) is not the correct explanation of (A)', '(A) is true but (R) is false', '(A) is false but (R) is true']);
    return q4(R, LNG(`विधान (A) व कारण (R) वाचा:\nविधान (A): ${L2(a)}\nकारण (R): ${L2(r)}\nयोग्य पर्याय कोणता?`, `Read the assertion (A) and the reason (R):\nAssertion (A): ${L2(a)}\nReason (R): ${L2(r)}\nWhich option is right?`),
      opts[k], [], [L2(why), LNG('⚡ आधी A व R स्वतंत्र तपासा; दोन्ही बरोबर असतील तरच "R मुळे A" विचारा', '⚡ test A and R on their own first; only when both are true ask "is A true because of R?"')], { keep: opts });
  }
  // match List-I with List-II: pairs 4 × [left, right] (all rights different and each fits only its left)
  function match4(R, h1, h2, pairs) {
    if (new Set(pairs.map(p => L2(p[1]))).size !== 4 || new Set(pairs.map(p => L2(p[0]))).size !== 4) return null;
    const ro = R.shuffle([0, 1, 2, 3]), NUM = ['i', 'ii', 'iii', 'iv'], AB = AB4();
    const key = pairs.map((_, i) => NUM[ro.indexOf(i)]), s = k => k.map((n, i) => `${AB[i]}-${n}`).join(', ');
    const wrong = new Set(); for (let t = 0; wrong.size < 3 && t < 60; t++) { const p = R.shuffle(key.slice()); if (p.join() !== key.join()) wrong.add(s(p)); }
    const lines = pairs.map((p, i) => `(${AB[i]}) ${L2(p[0])}`).join('\n'), rlines = ro.map((j, i) => `(${NUM[i]}) ${L2(pairs[j][1])}`).join('\n');
    return q4(R, LNG(`यादी I व यादी II यांच्या योग्य जोड्या लावा:\nयादी I (${L2(h1)}):\n${lines}\nयादी II (${L2(h2)}):\n${rlines}`, `Match List-I with List-II:\nList-I (${L2(h1)}):\n${lines}\nList-II (${L2(h2)}):\n${rlines}`),
      s(key), [...wrong], pairs.map((p, i) => `(${AB[i]}) ${L2(p[0])} → ${L2(p[1])}`).concat([LNG('⚡ खात्रीची एक जोडी आधी लावा आणि ती नसलेले पर्याय काढा', '⚡ fix the one pair you are sure of and strike out the options without it')]));
  }
  // ── own figures (SVG drawn from the same numbers as the answer; phone width ≤ 340) ──
  const SVG = (w, h, body, data = '') => `<svg class="qfig" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"${data}><rect width="100%" height="100%" fill="#fff"/>${body}</svg>`;
  const TX = (x, y, t, o = '') => `<text x="${x}" y="${y}" font-family="Nirmala UI, Noto Sans Devanagari, Arial, sans-serif" font-size="14" text-anchor="middle" ${o}>${t}</text>`;
  // number line 0 … u units, d parts in each unit, point(s) at tick m (data-x0 / data-x1 = where 0 and 1 are)
  function figLine(u, d, pts) {
    const x0 = 20, w = 300, step = w / (u * d), y = 50; let b = `<line x1="${x0 - 8}" y1="${y}" x2="${x0 + w + 8}" y2="${y}" stroke="#222" stroke-width="2"/>`;
    for (let i = 0; i <= u * d; i++) { const x = +(x0 + i * step).toFixed(1), big = i % d === 0; b += `<line x1="${x}" y1="${y - (big ? 10 : 6)}" x2="${x}" y2="${y + (big ? 10 : 6)}" stroke="#222" stroke-width="${big ? 2 : 1.2}"/>`; if (big) b += TX(x, y + 28, i / d, 'font-weight="700"'); }
    pts.forEach(([lab, m]) => { const x = +(x0 + m * step).toFixed(1); b += `<circle class="pt" data-l="${lab}" cx="${x}" cy="${y}" r="5" fill="#b45309"/>` + TX(x, y - 16, lab, 'fill="#b45309" font-weight="700"'); });
    return SVG(340, 90, b, ` data-x0="${x0}" data-x1="${+(x0 + d * step).toFixed(1)}"`);
  }
  // bars of cells: each bar [n cells, k shaded]; shaded cells carry class "sh"
  function figBars(bars) {
    const h = 34, gap = 22; let b = '';
    bars.forEach(([n, k, lab], j) => { const w = Math.min(36, Math.floor(280 / n)), x0 = 30, y = 14 + j * (h + gap);
      if (lab) b += TX(14, y + h / 2 + 5, lab, 'font-weight="700"');
      for (let i = 0; i < n; i++) b += `<rect class="c${i < k ? ' sh' : ''}" x="${x0 + i * w}" y="${y}" width="${w}" height="${h}" fill="${i < k ? '#f59e0b' : '#fff'}" stroke="#222" stroke-width="1.5"/>`; });
    return SVG(340, 14 + bars.length * (h + gap), b);
  }
  // grid r × c with k cells shaded (scattered, so it is counted, not read off)
  function figGrid(r, c, k, R) {
    const s = Math.min(32, Math.floor(300 / c)), on = new Set(R.shuffle([...Array(r * c).keys()]).slice(0, k)); let b = '';
    for (let i = 0; i < r * c; i++) { const x = 20 + (i % c) * s, y = 10 + Math.floor(i / c) * s; b += `<rect class="c${on.has(i) ? ' sh' : ''}" x="${x}" y="${y}" width="${s}" height="${s}" fill="${on.has(i) ? '#f59e0b' : '#fff'}" stroke="#222" stroke-width="1.5"/>`; }
    return SVG(340, 20 + r * s, b);
  }

  const K = {};   // key → [name 'मराठी|English', gen(R, L), weight]
  /* ── 1. a6m_num संख्याज्ञान ── */
  const PLACE = [['एकक', 'units'], ['दशक', 'tens'], ['शतक', 'hundreds'], ['हजार', 'thousands'], ['दशहजार', 'ten thousands'], ['लाख', 'lakhs'], ['दशलाख', 'ten lakhs'], ['कोटी', 'crores']];
  const pl = i => LNG(PLACE[i][0], PLACE[i][1]);
  K.a6_succ = ['सुगामी, पूर्वगामी व पूर्ण संख्यांचे गुणधर्म|Successor, predecessor and whole numbers', (R, L) => {
    const v = R.ri(0, 3);
    if (v === 0) { const n = R.pick([10 ** R.ri(3, 7), 10 ** R.ri(3, 7) - 1, R.ri(10, 99) * 10 ** R.ri(3, 5), R.ri(100, 999) * 1000 - 1]), suc = R.r() < 0.5, a = suc ? n + 1 : n - 1;
      return G(R, `${IN(n)} या संख्येची ${suc ? 'सुगामी (लगेच पुढची)' : 'पूर्वगामी (लगेच मागची)'} संख्या कोणती?`, `What is the ${suc ? 'successor' : 'predecessor'} of ${IN(n)}?`, IN(a), [IN(suc ? n - 1 : n + 1), IN(a + (suc ? 9 : -9)), IN(suc ? n + 10 : n - 10), IN(n * 10 + (suc ? 1 : -1))],
        [suc ? 'सुगामी = संख्या + 1|successor = number + 1' : 'पूर्वगामी = संख्या − 1|predecessor = number − 1', `${IN(n)} ${suc ? '+' : '−'} 1 = ${IN(a)}`, '⚡ 9 नंतर +1 केले की हातचा जातो: 9,99,999 + 1 = 10,00,000|⚡ +1 after a row of 9s carries over: 9,99,999 + 1 = 10,00,000']); }
    if (v === 1) { const m = R.ri(2, 5), n = R.ri(2, 6), A = 10 ** m, B = 10 ** (n - 1) - 1, a = A + B;
      return G(R, `सर्वांत मोठ्या ${m} अंकी संख्येची सुगामी संख्या व सर्वांत लहान ${n} अंकी संख्येची पूर्वगामी संख्या यांची बेरीज किती?`, `What is the sum of the successor of the greatest ${m}-digit number and the predecessor of the smallest ${n}-digit number?`, IN(a), [IN(a + 2), IN(a - 2), IN(10 ** m - 1 + 10 ** (n - 1)), IN(A + B + 10)],
        [`सर्वांत मोठी ${m} अंकी = ${IN(A - 1)} → सुगामी ${IN(A)}|greatest ${m}-digit = ${IN(A - 1)} → successor ${IN(A)}`, `सर्वांत लहान ${n} अंकी = ${IN(B + 1)} → पूर्वगामी ${IN(B)}|smallest ${n}-digit = ${IN(B + 1)} → predecessor ${IN(B)}`, `${IN(A)} + ${IN(B)} = ${IN(a)}`]); }
    const ALW = [['a + b', 'a + b'], ['a × b', 'a × b'], ['a × b + a', 'a × b + a'], ['(a + b) × b', '(a + b) × b'], ['a × a + b', 'a × a + b']], NOT = [['a − b', 'a − b'], ['a ÷ b', 'a ÷ b'], ['b − a', 'b − a'], ['a ÷ (b + 1)', 'a ÷ (b + 1)']];
    if (v === 2) { const not = R.r() < 0.6, a = not ? R.pick(NOT) : R.pick(ALW), o = R.shuffle(not ? ALW : NOT).slice(0, 3);
      return G(R, `a व b या कोणत्याही पूर्ण संख्या असतील तर खालीलपैकी कोणत्या क्रियेचे उत्तर ${not ? 'प्रत्येक वेळी पूर्ण संख्या असेलच असे नाही' : 'नेहमी पूर्ण संख्याच असते'}?`, `If a and b are any whole numbers, which of these is ${not ? 'NOT always' : 'always'} a whole number?`, a[0], o.map(x => x[0]),
        ['बेरीज व गुणाकार: उत्तर नेहमी पूर्ण संख्या (संवृत)|sum and product of whole numbers are always whole numbers (closed)', 'वजाबाकी (3 − 5) व भागाकार (3 ÷ 5) मध्ये उत्तर पूर्ण संख्या नसू शकते|subtraction (3 − 5) and division (3 ÷ 5) can leave the whole numbers', '⚡ एक लहान उदाहरण घाला: a = 2, b = 3|⚡ try one small example: a = 2, b = 3']); }
    const Q = [['सर्वांत लहान पूर्ण संख्या|the smallest whole number', 0], ['सर्वांत लहान नैसर्गिक संख्या|the smallest natural number', 1], ['सर्वांत लहान दोन अंकी संख्येची पूर्वगामी|the predecessor of the smallest 2-digit number', 9], ['सर्वांत मोठ्या एक अंकी संख्येची सुगामी|the successor of the greatest 1-digit number', 10], ['पूर्ण संख्यांमध्ये ज्या संख्येला पूर्वगामी नाही ती|the whole number that has no predecessor among whole numbers', 0], ['ज्या संख्येने गुणल्यास संख्या बदलत नाही ती|the number that leaves a number unchanged when multiplied', 1], ['ज्या संख्येत मिळवल्याने संख्या बदलत नाही ती|the number that leaves a number unchanged when added', 0], ['सर्वांत मोठी तीन अंकी व सर्वांत लहान तीन अंकी संख्यांतील फरक|the difference of the greatest and smallest 3-digit numbers', 899]];
    const [t, a] = R.pick(Q);
    return G(R, `${L2(t).split('|')[0]} कोणती?`, `What is ${L2(t)}?`, a, [0, 1, 9, 10, 99, 100, 899, 900, 999].filter(x => x !== a).slice(0, 6).sort(() => R.r() - 0.5),
      ['पूर्ण संख्या: 0, 1, 2, 3 … · नैसर्गिक संख्या: 1, 2, 3 …|whole numbers 0, 1, 2 … · natural numbers 1, 2, 3 …', `${L2(t)} = ${a}`, '⚡ 0 + a = a, 1 × a = a|⚡ 0 + a = a, 1 × a = a']); }, 3];
  K.a6_intl = ['भारतीय व आंतरराष्ट्रीय संख्यालेखन|Indian and international numeration', (R, L) => {
    const v = R.ri(0, 3);
    if (v === 0) { const n = R.ri(10, 99) * 10 ** R.ri(4, 6) + R.ri(0, 999) * (R.r() < 0.5 ? 1 : 1000), toUS = R.r() < 0.6, s = n.toString(), a = toUS ? US(n) : IN(n);
      const bad = [toUS ? IN(n) : US(n), s.replace(/(\d)(?=(\d{3})+$)/g, '$1,').replace(/^(\d)(\d)/, '$1,$2'), s.replace(/(\d)(?=(\d{2})+$)/g, '$1,'), s.replace(/(\d)(?=(\d{4})+$)/g, '$1,')];
      return G(R, `${toUS ? IN(n) + ' ही भारतीय पद्धतीने लिहिलेली संख्या आंतरराष्ट्रीय पद्धतीने' : US(n) + ' ही आंतरराष्ट्रीय पद्धतीने लिहिलेली संख्या भारतीय पद्धतीने'} कशी लिहाल?`, `How is ${toUS ? IN(n) + ' (Indian system) written in the international system' : US(n) + ' (international system) written in the Indian system'}?`, a, bad,
        [toUS ? 'आंतरराष्ट्रीय: उजवीकडून दर 3 अंकांनी स्वल्पविराम (हजार, मिलियन)|international: a comma after every 3 digits from the right (thousand, million)' : 'भारतीय: आधी 3 अंक (हजार), मग दर 2 अंक (लाख, कोटी)|Indian: first 3 digits (thousands), then every 2 (lakhs, crores)', `${s} → ${a}`, '⚡ 10 लाख = 1 मिलियन, 1 कोटी = 10 मिलियन|⚡ 10 lakh = 1 million, 1 crore = 10 million']); }
    if (v === 1) { const P = [['1 मिलियन', '1 million', 'लाख', 'lakh', 10], ['1 कोटी', '1 crore', 'मिलियन', 'million', 10], ['10 मिलियन', '10 million', 'कोटी', 'crore', 1], ['1 लाख', '1 lakh', 'हजार', 'thousand', 100], ['1 बिलियन', '1 billion', 'कोटी', 'crore', 100], ['100 मिलियन', '100 million', 'कोटी', 'crore', 10], ['1 मिलियन', '1 million', 'हजार', 'thousand', 1000], ['1 कोटी', '1 crore', 'लाख', 'lakh', 100]], [x, xe, u, ue, a] = R.pick(P);
      return G(R, `${x} = किती ${u}?`, `${xe} = how many ${ue}?`, a, [1, 10, 100, 1000, 10000].filter(k => k !== a),
        ['1 लाख = 1,00,000 · 1 मिलियन = 10,00,000 · 1 कोटी = 1,00,00,000|1 lakh = 1,00,000 · 1 million = 10,00,000 · 1 crore = 1,00,00,000', `${xe} = ${a} ${ue}`, '⚡ शून्ये मोजा: लाख 5, मिलियन 6, कोटी 7, बिलियन 9|⚡ count zeros: lakh 5, million 6, crore 7, billion 9']); }
    if (v === 2) { const n = R.ri(11, 99) * 10 ** R.ri(4, 5), mil = n / 1e6, a = D(mil);
      return G(R, `${IN(n)} = किती मिलियन?`, `${IN(n)} = how many million?`, a, [D(mil * 10), D(mil / 10), D(n / 1e5), D(mil * 100)],
        ['1 मिलियन = 10 लाख = 10,00,000|1 million = 10 lakh = 10,00,000', `${IN(n)} ÷ 10,00,000 = ${a}`, `⚡ लाखांत लिहा व 10 ने भागा: ${D(n / 1e5)} लाख = ${a} मिलियन|⚡ write it in lakhs and divide by 10: ${D(n / 1e5)} lakh = ${a} million`]); }
    const n = R.ri(1, 9) * 1e6 + R.ri(1, 9) * 1e5 + R.ri(0, 9) * 1e4 + R.ri(1, 9) * 1000, ten = Math.floor(n / 1e6), hund = Math.floor(n % 1e6 / 1e3);
    const a = LNG(`${ten} मिलियन ${hund} हजार`, `${ten} million ${hund} thousand`);
    return G(R, `${US(n)} ही संख्या आंतरराष्ट्रीय पद्धतीने कशी वाचतात?`, `How is ${US(n)} read in the international system?`, a, [LNG(`${ten} लाख ${hund} हजार`, `${ten} lakh ${hund} thousand`), LNG(`${ten * 10} मिलियन ${hund} हजार`, `${ten * 10} million ${hund} thousand`), LNG(`${ten} कोटी ${hund} हजार`, `${ten} billion ${hund} thousand`), LNG(`${hund} मिलियन ${ten} हजार`, `${hund} million ${ten} thousand`)],
      ['आंतरराष्ट्रीय गट: मिलियन · हजार · एकक|international periods: millions · thousands · ones', `${US(n)} → ${ten} · ${hund} · 000`, '⚡ भारतीय पद्धतीत तीच संख्या ' + IN(n) + ' = ' + Math.floor(n / 1e5) + ' लाख|⚡ in the Indian system it is ' + IN(n) + ' = ' + Math.floor(n / 1e5) + ' lakh']); }, 3];
  K.a6_round = ['जवळच्या दशक, शतक, हजारापर्यंत पूर्णांकन|Rounding to the nearest 10, 100, 1000', (R, L) => {
    const v = R.ri(0, 3), p = R.pick([1, 2, 3].slice(0, L + 1)), u = 10 ** p, nm2 = [['', ''], ['दशक', 'ten'], ['शतक', 'hundred'], ['हजार', 'thousand']][p];
    const rd = n => Math.round(n / u) * u, dn = n => Math.floor(n / u) * u;
    if (v === 0) { const n = R.ri(u * 3, u * 99) + (R.r() < 0.2 ? 0 : 0), a = rd(n);
      if (n % u === 0) return null;
      return G(R, `${IN(n)} ही संख्या जवळच्या ${nm2[0]}ापर्यंत पूर्णांकित केल्यास कोणती संख्या मिळेल?`, `What is ${IN(n)} rounded to the nearest ${nm2[1]}?`, IN(a), [IN(a === dn(n) ? a + u : a - u), IN(Math.round(n / (u * 10)) * u * 10), IN(p > 1 ? Math.round(n / (u / 10)) * (u / 10) : n), IN(a + u * 10), IN(a - 2 * u)],
        [`${nm2[0]} स्थानाच्या उजवीकडचा अंक पाहा: ${String(n).slice(-p, -p + 1 || undefined)}|look at the digit right of the ${nm2[1]}s place: ${String(n).slice(-p, -p + 1 || undefined)}`, '5 किंवा जास्त → वर; 4 किंवा कमी → खाली|5 or more → up; 4 or less → down', `${IN(n)} → ${IN(a)}`]); }
    if (v === 1) { const T = R.ri(5, 99) * u, lo = T - u / 2, hi = T + u / 2 - 1, a = R.ri(lo, hi);
      return G(R, `जवळच्या ${nm2[0]}ापर्यंत पूर्णांकित केल्यावर ${IN(T)} मिळेल अशी संख्या कोणती?`, `Which number becomes ${IN(T)} when rounded to the nearest ${nm2[1]}?`, IN(a), [IN(lo - R.ri(1, u / 2)), IN(hi + 1), IN(hi + R.ri(2, u)), IN(T + u)].filter(x => x !== IN(a)),
        [`${IN(T)} कडे जाणाऱ्या संख्या: ${IN(lo)} ते ${IN(hi)}|numbers that round to ${IN(T)}: ${IN(lo)} to ${IN(hi)}`, `${IN(a)} या पट्ट्यात आहे|${IN(a)} is in this range`, `⚡ ${IN(hi + 1)} वर जाते (5 पुढे नेतो)|⚡ ${IN(hi + 1)} goes up (5 rounds up)`]); }
    if (v === 2) { const T = R.ri(5, 99) * u, small = R.r() < 0.5, a = small ? T - u / 2 : T + u / 2 - 1;
      return G(R, `जवळच्या ${nm2[0]}ापर्यंत पूर्णांकित केल्यास ${IN(T)} होणारी ${small ? 'सर्वांत लहान' : 'सर्वांत मोठी'} पूर्ण संख्या कोणती?`, `What is the ${small ? 'smallest' : 'greatest'} whole number that rounds to ${IN(T)} at the nearest ${nm2[1]}?`, IN(a), [IN(small ? a - 1 : a + 1), IN(small ? T - u + 1 : T + u - 1), IN(small ? T - u / 2 + 1 : T + u / 2), IN(T)],
        [`पट्टा: ${IN(T - u / 2)} ते ${IN(T + u / 2 - 1)}|range: ${IN(T - u / 2)} to ${IN(T + u / 2 - 1)}`, small ? `सर्वांत लहान = ${IN(T)} − ${u / 2}|smallest = ${IN(T)} − ${u / 2}` : `सर्वांत मोठी = ${IN(T)} + ${u / 2} − 1|greatest = ${IN(T)} + ${u / 2} − 1`, '⚡ अर्धा एकक (5, 50, 500) खाली गेले तरी चालते; वर अर्ध्यापेक्षा 1 कमी|⚡ half a unit below is allowed; above, one less than half']); }
    const x = R.ri(u * 2, u * 60), y = R.ri(u * 2, u * 60); if (x % u === 0 || y % u === 0) return null; const a = rd(x) + rd(y);
    return G(R, `${IN(x)} व ${IN(y)} या संख्या जवळच्या ${nm2[0]}ापर्यंत पूर्णांकित करून त्यांची अंदाजे बेरीज काढा.`, `Round ${IN(x)} and ${IN(y)} to the nearest ${nm2[1]} and estimate their sum.`, IN(a), [IN(x + y), IN(rd(x + y) === a ? a + u : rd(x + y)), IN(dn(x) + dn(y) === a ? a - u : dn(x) + dn(y)), IN(a + 2 * u)],
      [`${IN(x)} → ${IN(rd(x))}, ${IN(y)} → ${IN(rd(y))}`, `${IN(rd(x))} + ${IN(rd(y))} = ${IN(a)}`, '⚡ आधी प्रत्येक संख्या पूर्णांकित करा, मग बेरीज (अचूक बेरीज हा सापळा)|⚡ round each number first, then add (the exact sum is the trap)']); }, 3];
  K.a6_countN = ['n अंकी संख्या किती, पानांसाठी अंक किती|How many n-digit numbers, digits to number pages', (R, L) => {
    const v = R.ri(0, 3);
    if (v === 0) { const n = R.ri(2, 6), a = 9 * 10 ** (n - 1);
      return G(R, `एकूण ${n} अंकी संख्या किती आहेत?`, `How many ${n}-digit numbers are there in all?`, IN(a), [IN(10 ** n - 1), IN(10 ** n), IN(a - 1), IN(9 * 10 ** (n - 2)), IN(a + 1)],
        [`सर्वांत लहान ${IN(10 ** (n - 1))}, सर्वांत मोठी ${IN(10 ** n - 1)}|smallest ${IN(10 ** (n - 1))}, greatest ${IN(10 ** n - 1)}`, `पद्धत 1: ${IN(10 ** n - 1)} − ${IN(10 ** (n - 1))} + 1 = ${IN(a)}|Method 1: ${IN(10 ** n - 1)} − ${IN(10 ** (n - 1))} + 1 = ${IN(a)}`, `पद्धत 2 (तोंडी): पहिल्या जागी 9 अंक (0 नाही), बाकी प्रत्येकी 10 → 9 × ${IN(10 ** (n - 1))}|Method 2 (mental): 9 choices first (no 0), 10 for each other place → 9 × ${IN(10 ** (n - 1))}`, '⚡ n अंकी संख्या = 9 नंतर (n − 1) शून्ये|⚡ n-digit numbers = 9 followed by (n − 1) zeros']); }
    if (v === 1) { const a0 = R.ri(10, 500), b0 = a0 + R.ri(20, 400), inc = R.r() < 0.6, a = inc ? b0 - a0 + 1 : b0 - a0 - 1;
      return G(R, `${inc ? `${a0} ते ${b0} (दोन्ही धरून)` : `${a0} व ${b0} यांच्या दरम्यान (दोन्ही सोडून)`} एकूण किती पूर्ण संख्या आहेत?`, `How many whole numbers are there ${inc ? `from ${a0} to ${b0} (both included)` : `between ${a0} and ${b0} (both left out)`}?`, a, [b0 - a0, b0 - a0 + (inc ? 2 : 1), a + 2, b0 + a0],
        [inc ? 'दोन्ही धरून: मोठी − लहान + 1|both included: big − small + 1' : 'दोन्ही सोडून: मोठी − लहान − 1|both left out: big − small − 1', `${b0} − ${a0} ${inc ? '+' : '−'} 1 = ${a}`, '⚡ छोटे उदाहरण: 1 ते 3 मध्ये 3 संख्या (3 − 1 + 1)|⚡ small check: 1 to 3 has 3 numbers (3 − 1 + 1)']); }
    if (v === 2) { const m = R.ri(1, 3), n = m + R.ri(2, 3), A = 10 ** m - 1, B = 10 ** (n - 1), a = B - A - 1;
      return G(R, `सर्वांत मोठी ${m} अंकी संख्या व सर्वांत लहान ${n} अंकी संख्या यांच्या दरम्यान (दोन्ही सोडून) किती संख्या आहेत?`, `How many numbers lie between the greatest ${m}-digit number and the smallest ${n}-digit number (both left out)?`, IN(a), [IN(a + 1), IN(a + 2), IN(a - 1), IN(B - A + 10)],
        [`${IN(A)} व ${IN(B)}|${IN(A)} and ${IN(B)}`, `${IN(B)} − ${IN(A)} − 1 = ${IN(a)}`, `⚡ यात फक्त ${n - 1 > m ? `${m + 1} ते ${n - 1}` : m + 1} अंकी संख्या येतात|⚡ only the ${n - 1 > m ? `${m + 1}- to ${n - 1}` : m + 1}-digit numbers lie there`]); }
    const N = R.ri(100, 450), a = 9 + 180 + 3 * (N - 99);
    return G(R, `एका पुस्तकाला 1 ते ${N} पृष्ठ क्रमांक छापायचे आहेत. त्यासाठी एकूण किती अंक लागतील?`, `The pages of a book are numbered 1 to ${N}. How many digits are printed in all?`, a, [a - 9, a + 3, 3 * N, a - 3, 2 * N + 9],
      ['1 ते 9: 9 पाने × 1 = 9|1 to 9: 9 pages × 1 = 9', '10 ते 99: 90 पाने × 2 = 180|10 to 99: 90 pages × 2 = 180', `100 ते ${N}: ${N - 99} पाने × 3 = ${3 * (N - 99)}|100 to ${N}: ${N - 99} pages × 3 = ${3 * (N - 99)}`, `9 + 180 + ${3 * (N - 99)} = ${a}`, `⚡ तोंडी: 3 × ${N} − 108 = ${a}|⚡ mental: 3 × ${N} − 108 = ${a}`]); }, 2];
  K.a6_digitClue = ['संकेतांवरून पाच अंकी संख्या ओळखा|Find the 5-digit number from clues', (R, L) => {
    const PN = [4, 3, 2, 1, 0];   // index in digits [a b c d e] → place (TTh … U)
    const dg = [R.ri(1, 9), R.ri(0, 9), R.ri(0, 9), R.ri(0, 9), R.ri(0, 9)], num = ds => +ds.join('');
    const C = [];
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if (i !== j) {
      if (dg[i] === 2 * dg[j] && dg[j]) C.push([`${pl(PN[i])} स्थानचा अंक ${pl(PN[j])} स्थानच्या अंकाच्या दुप्पट आहे|the ${pl(PN[i])} digit is twice the ${pl(PN[j])} digit`, x => x[i] === 2 * x[j]]);
      if (dg[i] - dg[j] >= 2 && dg[i] - dg[j] <= 5) C.push([`${pl(PN[i])} स्थानचा अंक ${pl(PN[j])} स्थानच्या अंकापेक्षा ${dg[i] - dg[j]} ने मोठा आहे|the ${pl(PN[i])} digit is ${dg[i] - dg[j]} more than the ${pl(PN[j])} digit`, x => x[i] - x[j] === dg[i] - dg[j]]);
    }
    const s = dg.reduce((p, c) => p + c, 0), z = dg.indexOf(0), mx2 = Math.max(...dg);
    C.push([`अंकांची बेरीज ${s} आहे|the sum of the digits is ${s}`, x => x.reduce((p, c) => p + c, 0) === s]);
    C.push([dg[4] % 2 ? 'संख्या विषम आहे|the number is odd' : 'संख्या सम आहे|the number is even', x => x[4] % 2 === dg[4] % 2]);
    const k = R.ri(0, 4); C.push([`${pl(PN[k])} स्थानी ${dg[k]} आहे|the ${pl(PN[k])} digit is ${dg[k]}`, x => x[k] === dg[k]]);
    if (z >= 0 && dg.filter(d => d === 0).length === 1) C.push([`फक्त ${pl(PN[z])} स्थानी शून्य आहे|only the ${pl(PN[z])} digit is zero`, x => x[z] === 0 && x.filter(d => d === 0).length === 1]);
    if (dg.filter(d => d === mx2).length === 1) { const im = dg.indexOf(mx2); C.push([`सर्वांत मोठा अंक ${pl(PN[im])} स्थानी आहे|the largest digit is in the ${pl(PN[im])} place`, x => x.indexOf(Math.max(...x)) === im && x.filter(d => d === Math.max(...x)).length === 1]); }
    const rel = C.filter(c => /दुप्पट|ने मोठा/.test(c[0])); if (!rel.length) return null;
    const clues = [R.pick(rel), ...R.shuffle(C.filter(c => !rel.includes(c) || R.r() < 0.3)).slice(0, 3)].filter((c, i, a) => a.indexOf(c) === i).slice(0, 4); if (clues.length < 3) return null;
    const ok = x => clues.every(c => c[1](x));
    const wr = new Set(); for (let t = 0; wr.size < 6 && t < 200; t++) { const x = dg.slice(), op = R.ri(0, 2), i = R.ri(0, 4), j = R.ri(0, 4); if (op === 0) [x[i], x[j]] = [x[j], x[i]]; else if (op === 1) x[i] = (x[i] + R.ri(1, 3)) % 10; else { x[i] = (x[i] + 1) % 10; x[j] = (x[j] + 9) % 10; } if (!x[0] || ok(x)) continue; wr.add(num(x)); }
    if (wr.size < 3 || !ok(dg)) return null;
    return G(R, `खालील सर्व संकेत पाळणारी पाच अंकी संख्या कोणती?\n${clues.map((c, i) => `${i + 1}) ${L2(c[0])}`).join('\n')}`, `Which 5-digit number fits all the clues?\n${clues.map((c, i) => `${i + 1}) ${L2(c[0])}`).join('\n')}`, num(dg), [...wr],
      [`${num(dg)} → ${LNG('अंक', 'digits')} ${dg.join(', ')}`, ...clues.map((c, i) => `${i + 1}) ✓`), '⚡ सर्वांत सोपा संकेत (एक अंक, सम/विषम) आधी लावून पर्याय कमी करा|⚡ use the easiest clue first (one digit, odd/even) to strike out options']); }, 2];
  K.a6_pvRatio = ['स्थानिक किंमत व दर्शनी किंमत: पट, फरक, गुणाकार|Place value and face value: times, difference, product', (R, L) => {
    const v = R.ri(0, 4);
    const mkN = (d, cnt) => { for (let t = 0; t < 50; t++) { const len = R.ri(5, 7), ds = [...Array(len)].map((_, i) => (i ? R.ri(0, 9) : R.ri(1, 9))); const pos = R.shuffle([...Array(len).keys()]).slice(0, cnt).sort((a, b) => a - b); ds.forEach((x, i) => { if (x === d && !pos.includes(i)) ds[i] = (d + 1) % 10 || 1; }); pos.forEach(p => { ds[p] = d; }); if (!ds[0]) continue; if (ds.filter(x => x === d).length !== cnt) continue; return { ds, pos: pos.map(p => len - 1 - p) }; } return null; };
    const d = R.ri(2, 9);
    if (v === 0 || v === 3 || v === 4) { const m = mkN(d, 1); if (!m) return null; const p = m.pos[0], pv = d * 10 ** p, n = +m.ds.join('');
      if (v === 0) return G(R, `${IN(n)} या संख्येतील ${d} च्या स्थानिक किमतीला दर्शनी किमतीने भागल्यास भागाकार किती?`, `In ${IN(n)}, the place value of ${d} divided by its face value gives what?`, IN(10 ** p), [IN(10 ** (p + 1)), IN(10 ** Math.max(0, p - 1) === 10 ** p ? 10 ** (p + 2) : 10 ** Math.max(0, p - 1)), IN(pv), IN(d * d)],
        [`${d} ${pl(p)} स्थानी → स्थानिक किंमत ${IN(pv)}|${d} is in the ${pl(p)} place → place value ${IN(pv)}`, `दर्शनी किंमत ${d} → ${IN(pv)} ÷ ${d} = ${IN(10 ** p)}|face value ${d} → ${IN(pv)} ÷ ${d} = ${IN(10 ** p)}`, '⚡ उत्तर = 1 नंतर त्या अंकाच्या उजवीकडे जितके अंक तितकी शून्ये|⚡ answer = 1 followed by as many zeros as digits to its right']);
      if (v === 3) return G(R, `${IN(n)} या संख्येतील ${d} ची स्थानिक किंमत व दर्शनी किंमत यांतील फरक किती?`, `In ${IN(n)}, what is the difference between the place value and the face value of ${d}?`, IN(pv - d), [IN(pv), IN(pv + d), IN(pv / 10 - d), IN(10 ** p - d)],
        [`स्थानिक किंमत ${IN(pv)}, दर्शनी ${d}|place value ${IN(pv)}, face value ${d}`, `${IN(pv)} − ${d} = ${IN(pv - d)}`, '⚡ दर्शनी किंमत = अंक स्वतः (कोठेही असो)|⚡ face value = the digit itself, wherever it stands']);
      return G(R, `${IN(n)} या संख्येतील ${d} ची स्थानिक किंमत व दर्शनी किंमत यांचा गुणाकार किती?`, `In ${IN(n)}, what is the product of the place value and the face value of ${d}?`, IN(pv * d), [IN(pv), IN(pv * d * 10), IN(pv * d / 10), IN(pv + d)],
        [`${IN(pv)} × ${d} = ${IN(pv * d)}`, `⚡ ${d} × ${d} = ${d * d}, मग ${p} शून्ये|⚡ ${d} × ${d} = ${d * d}, then ${p} zeros`]); }
    if (v === 1) { const m = mkN(d, 2); if (!m) return null; const [p1, p2] = [Math.max(...m.pos), Math.min(...m.pos)], n = +m.ds.join(''), g = p1 - p2;
      return G(R, `${IN(n)} या संख्येत डावीकडील ${d} ची स्थानिक किंमत उजवीकडील ${d} च्या स्थानिक किमतीच्या किती पट आहे?`, `In ${IN(n)}, the place value of the left ${d} is how many times that of the right ${d}?`, IN(10 ** g), [IN(10 ** (g + 1)), IN(10 ** (g - 1) || 1000000), IN(g * 10), IN(d * 10 ** g)].filter(x => x !== IN(10 ** g)),
        [`डावा ${d}: ${IN(d * 10 ** p1)}, उजवा ${d}: ${IN(d * 10 ** p2)}|left ${d}: ${IN(d * 10 ** p1)}, right ${d}: ${IN(d * 10 ** p2)}`, `पद्धत 1: ${IN(d * 10 ** p1)} ÷ ${IN(d * 10 ** p2)} = ${IN(10 ** g)}|Method 1: ${IN(d * 10 ** p1)} ÷ ${IN(d * 10 ** p2)} = ${IN(10 ** g)}`, `पद्धत 2 (तोंडी): दोन्हींमधील जागा ${g} → 1 नंतर ${g} शून्ये|Method 2 (mental): they are ${g} places apart → 1 with ${g} zeros`]); }
    const m = mkN(d, R.ri(2, 3)); if (!m) return null; const n = +m.ds.join(''), a = m.pos.reduce((s, p) => s + d * 10 ** p, 0);
    return G(R, `${IN(n)} या संख्येतील सर्व ${d} च्या स्थानिक किमतींची बेरीज किती?`, `What is the sum of the place values of all the ${d}s in ${IN(n)}?`, IN(a), [IN(d * m.pos.length), IN(a - d * 10 ** Math.min(...m.pos)), IN(a + d * 10 ** (Math.max(...m.pos) + 1)), IN(a * 10)],
      [m.pos.map(p => IN(d * 10 ** p)).join(' + ') + ` = ${IN(a)}`, '⚡ बाकी अंकांच्या जागी 0 ठेवून संख्या वाचा|⚡ read the number with 0 in place of the other digits']); }, 3];
  const numFacts = R => { const n = R.ri(2, 6), N = R.ri(1000, 99999), u = R.pick([10, 100, 1000]), r = Math.round(N / u) * u, uN = { 10: ['दशक', 'ten'], 100: ['शतक', 'hundred'], 1000: ['हजार', 'thousand'] }[u];
    const d = R.ri(1, 9), P = R.ri(1, 4), M = R.ri(1, 9) * 10 ** (P + 1) + d * 10 ** P + R.ri(0, 10 ** P - 1);
    return [
      [`सर्वांत लहान ${n} अंकी संख्या ${IN(10 ** (n - 1))} आहे|the smallest ${n}-digit number is ${IN(10 ** (n - 1))}`, true, `${'1'.padEnd(n, '0')}`],
      [`सर्वांत लहान ${n} अंकी संख्या ${IN(10 ** (n - 1) - 1)} आहे|the smallest ${n}-digit number is ${IN(10 ** (n - 1) - 1)}`, false, `${IN(10 ** (n - 1) - 1)} ${LNG(`ही ${n - 1} अंकी आहे`, `has ${n - 1} digits`)}`],
      ['1 मिलियन = 10 लाख|1 million = 10 lakh', true, '10,00,000'], ['1 मिलियन = 1 कोटी|1 million = 1 crore', false, LNG('1 कोटी = 10 मिलियन', '1 crore = 10 million')],
      ['1 कोटी = 100 लाख|1 crore = 100 lakh', true, '1,00,00,000'], ['1 लाख = 10 हजार|1 lakh = 10 thousand', false, LNG('1 लाख = 100 हजार', '1 lakh = 100 thousand')],
      [`${IN(N)} जवळच्या ${uN[0]}ापर्यंत ${IN(r)} होते|${IN(N)} rounded to the nearest ${uN[1]} is ${IN(r)}`, true, `${IN(N)} → ${IN(r)}`],
      [`${IN(N)} जवळच्या ${uN[0]}ापर्यंत ${IN(Math.floor(N / u) * u === r ? r + u : Math.floor(N / u) * u)} होते|${IN(N)} rounded to the nearest ${uN[1]} is ${IN(Math.floor(N / u) * u === r ? r + u : Math.floor(N / u) * u)}`, false, `${LNG('बरोबर', 'right')}: ${IN(r)}`],
      ['दोन पूर्ण संख्यांचा गुणाकार नेहमी पूर्ण संख्या असतो|the product of two whole numbers is always a whole number', true, '2 × 3 = 6'],
      ['दोन पूर्ण संख्यांची वजाबाकी नेहमी पूर्ण संख्या असते|the difference of two whole numbers is always a whole number', false, '3 − 5'],
      ['0 ला पूर्ण संख्यांमध्ये पूर्वगामी नाही|0 has no predecessor among whole numbers', true, LNG('पूर्ण संख्या 0 पासून सुरू होतात', 'whole numbers start at 0')],
      ['1 ही सर्वांत लहान पूर्ण संख्या आहे|1 is the smallest whole number', false, LNG('सर्वांत लहान पूर्ण संख्या 0', 'the smallest whole number is 0')],
      [`एकूण ${n} अंकी संख्या ${IN(9 * 10 ** (n - 1))} आहेत|there are ${IN(9 * 10 ** (n - 1))} numbers of ${n} digits`, true, `9 × ${IN(10 ** (n - 1))}`],
      [`एकूण ${n} अंकी संख्या ${IN(10 ** n - 1)} आहेत|there are ${IN(10 ** n - 1)} numbers of ${n} digits`, false, `${LNG('बरोबर', 'right')}: ${IN(9 * 10 ** (n - 1))}`],
      [`${IN(M)} मध्ये ${d} ची स्थानिक किंमत ${IN(d * 10 ** P)} आहे|the place value of ${d} in ${IN(M)} is ${IN(d * 10 ** P)}`, true, `${d} × ${IN(10 ** P)}`],
      [`${IN(M)} मध्ये ${d} ची स्थानिक किंमत ${d} आहे|the place value of ${d} in ${IN(M)} is ${d}`, false, LNG(`${d} ही दर्शनी किंमत; स्थानिक ${IN(d * 10 ** P)}`, `${d} is the face value; place value ${IN(d * 10 ** P)}`)],
    ].filter((x, i, a) => a.findIndex(y => L2(y[0]) === L2(x[0])) === i); };
  const fourOf = (R, F) => { const t = R.shuffle(F.filter(x => x[1])), f = R.shuffle(F.filter(x => !x[1])), nT = R.ri(1, 3); const items = R.shuffle([...t.slice(0, nT), ...f.slice(0, 4 - nT)]); return items.length === 4 ? items : null; };
  const twoOf = (R, F) => { const it = R.shuffle(F).slice(0, 2); return it.length === 2 ? it : null; };
  K.a6_numStmt = ['संख्याज्ञान: विधान I/II, (अ)–(ड), चूक विधान|Numbers: Statement I/II, (A)–(D), wrong statement', (R, L) => {
    const F = numFacts(R), v = R.ri(0, 2), head = 'संख्यांबाबत|About numbers:';
    if (v === 0) { const t = twoOf(R, F); return t && stmt2(R, head, t[0], t[1]); }
    if (v === 1) { const it = fourOf(R, F); return it && stmt4(R, head, it); }
    return pick4(R, head, F.filter(x => x[1]), F.filter(x => !x[1]), R.r() < 0.6); }, 2];
  K.a6_numMatch = ['संख्याज्ञान: यादी I व यादी II जुळवा|Numbers: match List-I with List-II', (R, L) => {
    const n = R.ri(3, 5), N = R.ri(11, 99) * 100 + R.ri(1, 99), P = [
      ['1 मिलियन|1 million', '10 लाख|10 lakh'], ['1 कोटी|1 crore', '10 मिलियन|10 million'], ['1 लाख|1 lakh', '100 हजार|100 thousand'],
      [`सर्वांत लहान ${n} अंकी संख्या|smallest ${n}-digit number`, IN(10 ** (n - 1))], [`सर्वांत मोठी ${n - 1} अंकी संख्या|greatest ${n - 1}-digit number`, IN(10 ** (n - 1) - 1)],
      ['दोन अंकी संख्या एकूण|count of 2-digit numbers', '90'], ['तीन अंकी संख्या एकूण|count of 3-digit numbers', '900'],
      [`${IN(N)} जवळच्या शतकापर्यंत|${IN(N)} to the nearest hundred`, IN(Math.round(N / 100) * 100)], [`${IN(N)} जवळच्या हजारापर्यंत|${IN(N)} to the nearest thousand`, IN(Math.round(N / 1000) * 1000)],
      ['सर्वांत लहान पूर्ण संख्या|smallest whole number', '0'], ['सर्वांत लहान नैसर्गिक संख्या|smallest natural number', '1'],
    ];
    return match4(R, 'संख्या|Number', 'किंमत|Value', R.shuffle(P).slice(0, 4)); }, 1];

  /* ── 2. a6m_ops क्रिया व सरलीकरण ── */
  const ev3 = (a, o1, b, o2, c) => { const f = (x, o, y) => (o === '+' ? x + y : o === '−' ? x - y : o === '×' ? x * y : x / y); const hi = o => o === '×' || o === '÷'; return hi(o2) && !hi(o1) ? f(a, o1, f(b, o2, c)) : f(f(a, o1, b), o2, c); };
  const ltr3 = (a, o1, b, o2, c) => { const f = (x, o, y) => (o === '+' ? x + y : o === '−' ? x - y : o === '×' ? x * y : x / y); return f(f(a, o1, b), o2, c); };
  const mkExpr = R => { for (let t = 0; t < 40; t++) { const o1 = R.pick(['+', '−']), o2 = R.pick(['×', '÷']), c = R.ri(2, 9), b = o2 === '÷' ? c * R.ri(2, 9) : R.ri(2, 12), a = R.ri(10, 60), v = ev3(a, o1, b, o2, c), w = ltr3(a, o1, b, o2, c); if (v > 0 && v === Math.round(v) && w === Math.round(w) && v !== w) return { s: `${a} ${o1} ${b} ${o2} ${c}`, v, w }; } return null; };
  K.a6_bodmasStmt = ['BODMAS: कोणते समीकरण बरोबर / चूक|BODMAS: which equation is right or wrong', (R, L) => {
    const ex = [...Array(4)].map(() => mkExpr(R)); if (ex.some(x => !x) || new Set(ex.map(x => x.s)).size < 4) return null;
    const not = R.r() < 0.4, k = R.ri(0, 3), line = (x, ok) => `${x.s} = ${ok ? x.v : x.w}`;
    const shown = ex.map((x, i) => line(x, not ? i !== k : i === k));
    return G(R, `खालीलपैकी कोणते समीकरण ${not ? 'चूक' : 'बरोबर'} आहे?`, `Which of the following equations is ${not ? 'NOT correct' : 'correct'}?`, shown[k], shown.filter((_, i) => i !== k),
      [`${ex[k].s}: ${LNG('आधी × ÷, मग + −', 'first × ÷, then + −')} = ${ex[k].v}`, LNG(`डावीकडून उजवीकडे सोडवले तर ${ex[k].w} (हाच सापळा)`, `working left to right gives ${ex[k].w} (the trap)`), '⚡ BODMAS: कंस → of → ÷ × → + −|⚡ BODMAS: brackets → of → ÷ × → + −']); }, 3];
  K.a6_ofBracket = ['कंस व "चा/of" असलेले सरलीकरण|Simplify with brackets and "of"', (R, L) => {
    const v = R.ri(0, 1);
    if (v === 0) { const E2 = R.ri(1, 6), D2 = E2 + R.ri(2, 9), C = (D2 - E2) + R.ri(2, 20), B = R.ri(2, 30), A = B + (C - (D2 - E2)) + R.ri(5, 60), a = A - (B + (C - (D2 - E2)));
      const s = `${A} − [${B} + {${C} − (${D2} − ${E2})}]`;
      return G(R, `सरळरूप द्या: ${s}`, `Simplify: ${s}`, a, [A - (B + (C - D2 - E2)), A - B + C - (D2 - E2), a + 2 * E2, a + 2 * B, a - 2],
        [`( ): ${D2} − ${E2} = ${D2 - E2}`, `{ }: ${C} − ${D2 - E2} = ${C - (D2 - E2)}`, `[ ]: ${B} + ${C - (D2 - E2)} = ${B + C - (D2 - E2)}`, `${A} − ${B + C - (D2 - E2)} = ${a}`, '⚡ आतून बाहेर: ( ) → { } → [ ]|⚡ inside out: ( ) → { } → [ ]']); }
    const fx = R.pick([[1, 2], [1, 4], [3, 4], [2, 5], [1, 3], [2, 3]]), base = fx[1] * R.ri(4, 20), of = base * fx[0] / fx[1], m = R.ri(2, 9), dv = R.pick([2, 3, 4, 5]), n2 = dv * R.ri(2, 9), a = of + m * (n2 / dv);
    const s = `${fs(fx)} ${LNG('चे', 'of')} ${base} + ${m} × ${n2} ÷ ${dv}`;
    return G(R, `किंमत काढा: ${s}`, `Find the value: ${s}`, a, [D((of + m) * n2 / dv), D(base + m * (n2 / dv)), D(base * fx[0] + m * (n2 / dv)), a + dv],
      [`${fs(fx)} ${LNG('चे', 'of')} ${base} = ${of} (${LNG('"चे" म्हणजे गुणाकार, आधी करायचा', '"of" means multiply, done first')})`, `${m} × ${n2} ÷ ${dv} = ${m * n2 / dv}`, `${of} + ${m * n2 / dv} = ${a}`, '⚡ of हा ÷ × पेक्षाही आधी|⚡ "of" comes even before ÷ ×']); }, 2];
  K.a6_distrib = ['वितरणाचा गुणधर्म: सोपा गुणाकार|Distributive property: easy products', (R, L) => {
    const v = R.ri(0, 2), m = R.ri(11, 49);
    if (v === 0) { const h = R.pick([100, 200, 1000]), p = R.ri(2, h === 1000 ? 99 : 60), n = h + p;
      return G(R, `${n} × ${m} = ${h} × ${m} + □ × ${m}. तर □ = ?`, `${n} × ${m} = ${h} × ${m} + □ × ${m}. What is □?`, p, [n, h, p + 1, m, p * m],
        [`${n} = ${h} + ${p}|${n} = ${h} + ${p}`, `a × (b + c) = a × b + a × c → □ = ${p}`, '⚡ याला वितरणाचा गुणधर्म म्हणतात|⚡ this is the distributive property']); }
    if (v === 1) { const k = R.ri(1, 4), x = R.pick([100, 1000]) - k, y = R.pick([5, 12, 15, 25, 36, 45]), a = x * y;
      return G(R, `तोंडी गुणाकार करा: ${x} × ${y} = ?`, `Multiply mentally: ${x} × ${y} = ?`, IN(a), [IN(a + y), IN(a - y), IN((x + k) * y), IN(a + 10 * y)],
        [`पद्धत 1 (सूत्र): (${x + k} − ${k}) × ${y} = ${x + k} × ${y} − ${k} × ${y}|Method 1 (rule): (${x + k} − ${k}) × ${y} = ${x + k} × ${y} − ${k} × ${y}`, `= ${IN((x + k) * y)} − ${k * y} = ${IN(a)}`, `पद्धत 2 (तपासणी): एकक अंक ${x % 10} × ${y % 10} → ${(x % 10) * (y % 10) % 10}|Method 2 (check): units digit ${x % 10} × ${y % 10} → ${(x % 10) * (y % 10) % 10}`]); }
    const P = [['a × (b + c) = a × b + a × c', 'वितरणाचा गुणधर्म|distributive property'], ['a × b = b × a', 'क्रमनिरपेक्ष (गुणाकार)|commutative property (multiplication)'], ['(a × b) × c = a × (b × c)', 'साहचर्य (गुणाकार)|associative property (multiplication)'], ['a × 1 = a', 'गुणाकाराचा अविकारक (1)|multiplicative identity (1)'], ['a + 0 = a', 'बेरजेचा अविकारक (0)|additive identity (0)'], ['a + b = b + a', 'क्रमनिरपेक्ष (बेरीज)|commutative property (addition)']];
    const [f, nm3] = R.pick(P);
    return G(R, `${f} हा कोणता गुणधर्म आहे?`, `Which property is ${f}?`, L2(nm3), P.filter(p => p[1] !== nm3).map(p => L2(p[1])),
      [`${f} → ${L2(nm3)}`, '⚡ कंस उघडून दोन गुणाकार = वितरण; जागा बदल = क्रमनिरपेक्ष; कंस हलवला = साहचर्य|⚡ open brackets into two products = distributive; swap places = commutative; move brackets = associative']); }, 2];
  K.a6_subst = ['चलांच्या किमती ठेवून राशीची किंमत|Value of an expression for given numbers', (R, L) => {
    const x = R.ri(1, 6), y = R.ri(1, 6), T = [
      [`2x + 3y`, 2 * x + 3 * y, 3 * x + 2 * y], [`x² + y²`, x * x + y * y, 2 * x + 2 * y], [`(x + y)² − 2xy`, x * x + y * y, (x + y) ** 2], [`3x² − xy`, 3 * x * x - x * y, 3 * x * x + x * y],
      [`x² − y² + 2xy`, x * x - y * y + 2 * x * y, x * x - y * y], [`4xy − x − y`, 4 * x * y - x - y, 4 * x * y + x + y], [`(2x − y) × 3`, (2 * x - y) * 3, 2 * x - 3 * y]];
    const [e, a, slip] = R.pick(T); if (a < 0) return null; const e2 = e;
    return G(R, `x = ${x} व y = ${y} असल्यास ${e2} ची किंमत किती?`, `If x = ${x} and y = ${y}, what is the value of ${e2}?`, a, [slip, a + 2, a - 2, a + x, a + y * 2].filter(w => w !== a),
      [`x च्या जागी ${x}, y च्या जागी ${y} ठेवा|put ${x} for x and ${y} for y`, `${e} = ${a}`, '⚡ x² = x × x (2x नव्हे) · xy = x × y|⚡ x² = x × x (not 2x) · xy = x × y']); }, 2];
  K.a6_shapeEq = ['आकारांच्या किमती: दोन समीकरणे|Values of shapes from two equations', (R, L) => {
    const t = R.ri(2, 12), s = R.ri(1, 10); if (t === s) return null; const k = R.ri(2, 3), v = R.ri(0, 2);
    const e1 = `${Array(k).fill('△').join(' + ')} + □ = ${k * t + s}`, e2 = v === 0 ? `△ − □ = ${t - s}` : v === 1 ? `△ × □ = ${t * s}` : `△ + □ = ${t + s}`;
    if (v === 0 && t < s) return null;
    // the answer must be the only whole-number solution
    let sols = 0; for (let a = 0; a <= 60; a++) for (let b = 0; b <= 60; b++) if (k * a + b === k * t + s && (v === 0 ? a - b === t - s : v === 1 ? a * b === t * s : a + b === t + s)) sols++; if (sols !== 1) return null;
    const ask = R.pick(['△', '□', 'sum']), a = ask === '△' ? t : ask === '□' ? s : t + s;
    return G(R, `${e1}\n${e2}\nतर ${ask === 'sum' ? '△ + □' : ask} = ?`, `${e1}\n${e2}\nWhat is ${ask === 'sum' ? '△ + □' : ask}?`, a, [t, s, t + s, t * s, Math.abs(t - s), a + 1].filter(w => w !== a),
      [v === 1 ? `${LNG('पर्याय तपासा', 'test the options')}: △ = ${t}, □ = ${s} → ${k} × ${t} + ${s} = ${k * t + s} ✓` : `${LNG('दुसरे समीकरण पहिल्यातून वजा/मिळवा', 'subtract / add the second equation from the first')} → △ = ${t}`, `□ = ${s}`, `${ask === 'sum' ? '△ + □' : ask} = ${a}`, '⚡ पर्यायातील किंमती दोन्ही समीकरणांत ठेवून पाहा|⚡ put the option values into both equations']); }, 2];
  K.a6_intSmall = ['लहान पूर्णांक: बेरीज-वजाबाकी|Small integers: add and subtract', (R, L) => {
    const a = R.ri(-15, 15), b = R.ri(2, 15), c = R.ri(-12, 12); if (!a || !c) return null;
    const p = n => (n < 0 ? `(−${-n})` : `${n}`), r = a + b - c;
    const fmt = n => (n < 0 ? `−${-n}` : `${n}`);
    return G(R, `${p(a)} + ${b} − ${p(c)} = ?`, `${p(a)} + ${b} − ${p(c)} = ?`, fmt(r), [fmt(a + b + c), fmt(-r), fmt(r + 2), fmt(-a + b - c)],
      [`${p(a)} + ${b} = ${fmt(a + b)}`, `${LNG('ऋण संख्या वजा करणे = धन मिळवणे', 'subtracting a negative = adding')}: ${fmt(a + b)} − ${p(c)} = ${fmt(r)}`, '⚡ − (−5) = + 5|⚡ − (−5) = + 5']); }, 1];
  K.a6_roundUp = ['भागाकार: किमान किती लागतील / किती पूर्ण होतील|Division: how many needed, how many full', (R, L) => {
    const cap = R.pick([12, 15, 24, 36, 40, 45, 48, 50, 52]), n = cap * R.ri(4, 20) + R.ri(1, cap - 1), q = Math.floor(n / cap), rm = n % cap, v = R.ri(0, 2);
    const it = R.pick([['विद्यार्थी', 'बस', 'students', 'buses', 'बसमध्ये'], ['अंडी', 'ट्रे', 'eggs', 'trays', 'ट्रेमध्ये'], ['पुस्तके', 'पेट्या', 'books', 'boxes', 'पेटीत']]);
    if (v === 0) return G(R, `${n} ${it[0]} न्यायचे आहेत. एका ${it[4]} ${cap} ${it[0]} बसतात. तर कमीत कमी किती ${it[1]} लागतील?`, `${n} ${it[2]} are to be carried. One holds ${cap}. At least how many ${it[3]} are needed?`, q + 1, [q, q + 2, q - 1, rm],
      [`${n} ÷ ${cap} = ${q}, ${LNG('बाकी', 'remainder')} ${rm}`, LNG(`उरलेल्या ${rm} साठी आणखी एक → ${q + 1}`, `one more for the ${rm} left → ${q + 1}`), '⚡ "कमीत कमी किती लागतील" → बाकी असेल तर भागाकार + 1|⚡ "how many needed" → quotient + 1 when there is a remainder']);
    if (v === 1) return G(R, `${n} ${it[0]} ${cap}-${cap} च्या गटांत भरले. पूर्ण भरलेले गट किती होतील?`, `${n} ${it[2]} are packed ${cap} to a pack. How many packs are full?`, q, [q + 1, q - 1, rm, q + 2],
      [`${n} ÷ ${cap} = ${q}, ${LNG('बाकी', 'remainder')} ${rm}`, LNG('"पूर्ण" गट → फक्त भागाकार', '"full" packs → the quotient only')]);
    return G(R, `${n} ${it[0]} ${cap}-${cap} च्या गटांत भरले, तर किती ${it[0]} उरतील?`, `${n} ${it[2]} are packed ${cap} to a pack. How many are left over?`, rm, [q, cap - rm, rm + 1, q + 1].filter(w => w !== rm),
      [`${n} = ${cap} × ${q} + ${rm}`, LNG(`उरतात ${rm}`, `${rm} are left`)]); }, 2];
  K.a6_bigOps = ['मोठ्या संख्यांची बेरीज-वजाबाकी (लाख, मिलियन)|Adding and subtracting big numbers', (R, L) => {
    const a = R.ri(20, 99) * 1e5 + R.ri(0, 99999), b = R.ri(10, Math.floor(a / 1e5) - 5) * 1e5 + R.ri(0, 99999), v = R.ri(0, 2);
    if (v === 0) { const r = a - b; return G(R, `एका शहराची लोकसंख्या ${IN(a)} होती. त्यातील ${IN(b)} लोक गावी गेले. शहरात किती लोक उरले?`, `A city had ${IN(a)} people. ${IN(b)} of them went to their villages. How many are left?`, IN(r), [IN(r + 1e4), IN(r - 1000), IN(a + b), IN(r + 100)],
      [`${IN(a)} − ${IN(b)} = ${IN(r)}`, `⚡ अंदाज: ${Math.round(a / 1e5)} लाख − ${Math.round(b / 1e5)} लाख ≈ ${Math.round(a / 1e5) - Math.round(b / 1e5)} लाख|⚡ estimate: ${Math.round(a / 1e5)} lakh − ${Math.round(b / 1e5)} lakh ≈ ${Math.round(a / 1e5) - Math.round(b / 1e5)} lakh`]); }
    if (v === 1) { const r = a + b; return G(R, `दोन दिवसांत एका जत्रेला ${IN(a)} व ${IN(b)} लोकांनी भेट दिली. एकूण किती लोक आले?`, `${IN(a)} and ${IN(b)} people visited a fair on two days. How many in all?`, IN(r), [IN(r - 1e4), IN(r + 1000), IN(a - b), IN(r + 1e5)],
      [`${IN(a)} + ${IN(b)} = ${IN(r)}`]); }
    const m = R.ri(2, 9), b2 = R.ri(1, m * 10 - 1) * 1e5 + R.ri(1, 99999), r = m * 1e6 - b2; return G(R, `${m} मिलियनमधून ${IN(b2)} वजा केल्यास किती उरतील?`, `What is left when ${IN(b2)} is taken from ${m} million?`, IN(r), [IN(r + 1e4), IN(r + 1e5), IN(r - 1e4), IN(r + 1)],
      [`${m} मिलियन = ${IN(m * 1e6)}|${m} million = ${IN(m * 1e6)}`, `${IN(m * 1e6)} − ${IN(b2)} = ${IN(r)}`, '⚡ 1 मिलियन = 10 लाख (1 नंतर 6 शून्ये)|⚡ 1 million = 10 lakh (1 with 6 zeros)']); }, 2];

  /* ── 3. a6m_div विभाज्यता, मूळ व संयुक्त ── */
  const PFACT = R => { const c1 = R.pick([51, 57, 87, 91, 93, 111, 119, 133]), p1 = R.pick([53, 59, 61, 67, 71, 73, 79, 83, 89, 97]), f = n => { for (let i = 2; i * i <= n; i++) if (n % i === 0) return `${i} × ${n / i}`; return ''; };
    return [
      ['2 ही एकमेव सम मूळ संख्या आहे|2 is the only even prime number', true, LNG('इतर सम संख्यांना 2 ने भाग जातो', 'every other even number has the factor 2')],
      ['1 ही मूळही नाही व संयुक्तही नाही|1 is neither prime nor composite', true, LNG('1 ला एकच विभाजक', '1 has only one factor')],
      ['सर्वांत लहान संयुक्त संख्या 4 आहे|the smallest composite number is 4', true, '4 = 2 × 2'],
      ['प्रत्येक संयुक्त संख्येला किमान तीन विभाजक असतात|every composite number has at least three factors', true, LNG('उदा. 4: 1, 2, 4', 'e.g. 4: 1, 2, 4')],
      ['दोन क्रमागत संख्या नेहमी सहमूळ असतात|two consecutive numbers are always co-prime', true, LNG('सामाईक विभाजक फक्त 1', 'their only common factor is 1')],
      ['1 ते 100 मध्ये 25 मूळ संख्या आहेत|there are 25 prime numbers from 1 to 100', true, '2, 3, 5 … 97'],
      [`${c1} ही संयुक्त संख्या आहे|${c1} is a composite number`, true, `${c1} = ${f(c1)}`],
      [`${p1} ही मूळ संख्या आहे|${p1} is a prime number`, true, LNG('2, 3, 5, 7 पैकी कोणीही भाग जात नाही', 'none of 2, 3, 5, 7 divides it')],
      ['सर्व संयुक्त संख्या सम असतात|all composite numbers are even', false, LNG('9, 15, 21 विषम संयुक्त', '9, 15, 21 are odd composites')],
      ['1 ही सर्वांत लहान मूळ संख्या आहे|1 is the smallest prime number', false, LNG('सर्वांत लहान मूळ संख्या 2', 'the smallest prime is 2')],
      ['प्रत्येक विषम संख्या मूळ असते|every odd number is prime', false, '9 = 3 × 3'],
      ['दोन मूळ संख्यांची बेरीज नेहमी मूळ असते|the sum of two primes is always prime', false, '3 + 5 = 8'],
      [`${c1} ही मूळ संख्या आहे|${c1} is a prime number`, false, `${c1} = ${f(c1)}`],
      ['सर्वांत लहान विषम संयुक्त संख्या 15 आहे|the smallest odd composite number is 15', false, LNG('ती 9 आहे', 'it is 9')],
      ['मूळ संख्येला फक्त एकच विभाजक असतो|a prime number has only one factor', false, LNG('दोन विभाजक: 1 व ती संख्या', 'two factors: 1 and itself')],
      ['दोन मूळ संख्या नेहमी सहमूळ असतात|two different primes are always co-prime', true, LNG('सामाईक विभाजक 1', 'common factor only 1')],
    ]; };
  K.a6_primeStmt = ['मूळ व संयुक्त संख्या: विधाने|Prime and composite numbers: statements', (R, L) => {
    const F = PFACT(R), v = R.ri(0, 2), head = 'मूळ व संयुक्त संख्यांबाबत|About prime and composite numbers:';
    if (v === 0) { const t = twoOf(R, F); return t && stmt2(R, head, t[0], t[1]); }
    if (v === 1) { const it = fourOf(R, F); return it && stmt4(R, head, it); }
    return pick4(R, head, F.filter(x => x[1]), F.filter(x => !x[1]), R.r() < 0.5); }, 3];
  K.a6_compRun = ['क्रमागत संयुक्त संख्या, दरम्यानच्या मूळ संख्या|Consecutive composites, primes between', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 0) { const n = R.pick([3, 4]), starts = []; for (let s = 8; s < 130; s++) { let ok = true; for (let i = 0; i < n; i++) if (isP(s + i)) ok = false; if (ok) starts.push(s); }
      const s = R.pick(starts), run = k => [...Array(n)].map((_, i) => k + i).join(', '), bad = []; for (let k = s - 8; k <= s + 8; k++) { if (k < 2) continue; let has = false; for (let i = 0; i < n; i++) if (isP(k + i)) has = true; if (has) bad.push(run(k)); }
      return G(R, `खालीलपैकी ${n} क्रमागत संयुक्त संख्यांचा गट कोणता?`, `Which of these is a group of ${n} consecutive composite numbers?`, run(s), R.shuffle(bad),
        [`${run(s)}: ${[...Array(n)].map((_, i) => s + i).map(x => { for (let d = 2; d * d <= x; d++) if (x % d === 0) return `${x} = ${d} × ${x / d}`; return x; }).join(' · ')}`, LNG('इतर गटांत मूळ संख्या आहे', 'each other group has a prime in it'), '⚡ प्रत्येक गटात मूळ संख्या शोधा: 2, 3, 5, 7 ने भाग जातो का?|⚡ look for a prime in each group: does 2, 3, 5 or 7 divide it?']); }
    const a = R.ri(10, 80), b = a + R.ri(10, 25), ps = PR.filter(p => p > a && p < b);
    if (v === 1) return G(R, `${a} व ${b} यांच्या दरम्यान किती मूळ संख्या आहेत?`, `How many prime numbers lie between ${a} and ${b}?`, ps.length, [ps.length + 1, ps.length - 1, ps.length + 2, ps.length + 3].filter(x => x >= 0),
      [`${ps.join(', ') || LNG('एकही नाही', 'none')}`, '⚡ सम संख्या, 5 ने संपणाऱ्या व अंकबेरीज 3 ने भाग जाणाऱ्या आधी काढा|⚡ strike out even numbers, numbers ending in 5 and digit sums divisible by 3 first']);
    if (ps.length < 2) return null; const big = R.r() < 0.5, ans = big ? ps[ps.length - 1] : ps[0], near = [];
    for (let x = a + 1; x < b; x++) if (!isP(x) && x % 2 && x % 5) near.push(x);
    return G(R, `${a} व ${b} यांच्या दरम्यानची ${big ? 'सर्वांत मोठी' : 'सर्वांत लहान'} मूळ संख्या कोणती?`, `What is the ${big ? 'greatest' : 'smallest'} prime number between ${a} and ${b}?`, ans, [...ps.filter(p => p !== ans), ...near].slice(0, 6),
      [`${LNG('दरम्यानच्या मूळ संख्या', 'primes between')}: ${ps.join(', ')}`, `${LNG('उत्तर', 'answer')} ${ans}`]); }, 2];
  K.a6_primeSum = ['मूळ संख्यांची बेरीज व मोजणी|Sum and count of prime numbers', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 0) { const n = R.ri(10, 45), ps = PR.filter(p => p < n), a = ps.reduce((s, p) => s + p, 0);
      return G(R, `${n} पेक्षा लहान सर्व मूळ संख्यांची बेरीज किती?`, `What is the sum of all prime numbers less than ${n}?`, a, [a + 1, a - 2, a + 9, a - ps[ps.length - 1]],
        [`${ps.join(' + ')} = ${a}`, LNG('⚠ 1 मूळ नाही; 2 विसरू नका', '⚠ 1 is not prime; do not forget 2')]); }
    if (v === 1) { const end = R.pick([1, 3, 7, 9]), N = R.ri(40, 120), ps = PR.filter(p => p < N && p % 10 === end);
      return G(R, `1 ते ${N} मध्ये ${end} ने संपणाऱ्या मूळ संख्या किती आहेत?`, `How many prime numbers from 1 to ${N} end in ${end}?`, ps.length, [ps.length + 1, ps.length - 1, ps.length + 2, Math.floor(N / 10)].filter(x => x >= 0),
        [`${ps.join(', ')}`, `${LNG('एकूण', 'total')} ${ps.length}`, '⚡ ' + end + ' ने संपणाऱ्या सर्व संख्या लिहा, 3 व 7 च्या पटी काढा|⚡ list all numbers ending in ' + end + ', strike out multiples of 3 and 7']); }
    const a = R.ri(1, 6) * 10, b = a + 10, ps = PR.filter(p => p > a && p < b), s = ps.reduce((x, y) => x + y, 0);
    if (ps.length < 2) return null;
    return G(R, `${a} ते ${b} मधील मूळ संख्यांची बेरीज किती?`, `What is the sum of the prime numbers between ${a} and ${b}?`, s, [s + 2, s - 2, s + (a + 9), s - ps[0]],
      [`${ps.join(' + ')} = ${s}`]); }, 2];
  const DIVR = [
    [4, 'शेवटच्या दोन अंकांच्या संख्येला 4 ने भाग जातो|the number formed by the last two digits is divisible by 4'], [8, 'शेवटच्या तीन अंकांच्या संख्येला 8 ने भाग जातो|the number formed by the last three digits is divisible by 8'],
    [3, 'अंकांच्या बेरजेला 3 ने भाग जातो|the sum of the digits is divisible by 3'], [9, 'अंकांच्या बेरजेला 9 ने भाग जातो|the sum of the digits is divisible by 9'],
    [5, 'एकक स्थानी 0 किंवा 5 आहे|the units digit is 0 or 5'], [11, 'एकाआड अंकांच्या बेरजांतील फरक 0 किंवा 11 ची पट आहे|the difference of the sums of alternate digits is 0 or a multiple of 11']];
  K.a6_divAR = ['विभाज्यता व मूळ संख्या: विधान–कारण|Divisibility and primes: assertion–reason', (R, L) => {
    const v = R.ri(0, 3);
    if (v === 0) { const [d, rule] = R.pick(DIVR); let n; for (let t = 0; t < 60; t++) { n = R.ri(1000, 99999); if (n % d === 0) break; } if (n % d) return null;
      return arQ(R, `${IN(n)} ला ${d} ने पूर्ण भाग जातो|${IN(n)} is divisible by ${d}`, `${IN(n)} मध्ये ${L2(rule).split('|')[0]}|in ${IN(n)}, ${L2(rule)}`, 0, LNG(`दोन्ही बरोबर; ${d} च्या कसोटीनेच भाग जातो हे ठरते → R हे स्पष्टीकरण`, `both true; the test of ${d} is exactly why → R explains A`)); }
    if (v === 1) { let n; for (let t = 0; t < 80; t++) { n = 4 * R.ri(250, 2400); if (n % 8) break; } if (n % 8 === 0) return null;
      return arQ(R, `${IN(n)} ला 8 ने पूर्ण भाग जातो|${IN(n)} is divisible by 8`, `${IN(n)} ला 2 ने व 4 ने भाग जातो|${IN(n)} is divisible by 2 and by 4`, 3, LNG(`(R) बरोबर; पण 2 व 4 सहमूळ नाहीत, म्हणून 8 ची खात्री नाही: ${IN(n)} ÷ 8 ला बाकी उरते → (A) चूक`, `(R) is true; but 2 and 4 are not co-prime, so 8 is not sure: ${IN(n)} ÷ 8 leaves a remainder → (A) is false`)); }
    const ROWS = [
      ['2 ही मूळ संख्या आहे|2 is a prime number', '2 ला फक्त 1 व 2 हे दोनच विभाजक आहेत|2 has exactly two factors, 1 and 2', 0, 'मूळ संख्येची व्याख्याच हीच|this is exactly what "prime" means'],
      ['1 ही मूळ संख्या नाही|1 is not a prime number', '1 ला फक्त एकच विभाजक आहे|1 has only one factor', 0, 'मूळ संख्येला नेमके दोन विभाजक हवेत|a prime needs exactly two factors'],
      ['4 ही संयुक्त संख्या आहे|4 is a composite number', '4 ही सम संख्या आहे|4 is an even number', 1, 'दोन्ही बरोबर, पण "सम" हे संयुक्त असण्याचे कारण नाही (2 सम आहे पण मूळ)|both true, but being even is not the reason (2 is even but prime)'],
      ['9 ही संयुक्त संख्या आहे|9 is a composite number', '9 ही विषम संख्या आहे|9 is an odd number', 1, 'विषम असणे हे कारण नाही; 9 = 3 × 3 हे कारण|being odd is not the reason; 9 = 3 × 3 is'],
      ['15 ही मूळ संख्या आहे|15 is a prime number', '15 ही विषम संख्या आहे|15 is an odd number', 3, '15 = 3 × 5 → (A) चूक; (R) बरोबर|15 = 3 × 5 → (A) false; (R) true'],
      ['सर्व मूळ संख्या विषम असतात|all prime numbers are odd', '2 ही मूळ संख्या आहे|2 is a prime number', 3, '2 सम व मूळ → (A) चूक; (R) बरोबर|2 is even and prime → (A) false; (R) true'],
      ['7 ही मूळ संख्या आहे|7 is a prime number', 'सर्व विषम संख्या मूळ असतात|all odd numbers are prime', 2, '(A) बरोबर; पण 9 विषम असून मूळ नाही → (R) चूक|(A) true; but 9 is odd and not prime → (R) false'],
      ['8 व 15 सहमूळ आहेत|8 and 15 are co-prime', '8 व 15 यांचा मसावि 1 आहे|the HCF of 8 and 15 is 1', 0, 'सहमूळ = मसावि 1|co-prime means HCF 1'],
      ['12 ला 6 ने भाग जातो|12 is divisible by 6', '12 ला 2 ने व 3 ने भाग जातो|12 is divisible by 2 and by 3', 0, '2 व 3 सहमूळ → 6 ने भाग जातो|2 and 3 are co-prime → divisible by 6'],
      ['21 ही संयुक्त संख्या आहे|21 is a composite number', '21 ला 3 ने भाग जातो|21 is divisible by 3', 0, '1 व 21 शिवाय 3 हा विभाजक → संयुक्त|3 is a factor besides 1 and 21 → composite'],
      ['0 ही मूळ संख्या आहे|0 is a prime number', '0 ला प्रत्येक संख्येने भाग जातो|0 is divisible by every number', 3, '0 मूळ नाही → (A) चूक; (R) बरोबर|0 is not prime → (A) false; (R) true'],
    ];
    const [a, r, k, why] = R.pick(ROWS); return arQ(R, a, r, k, why); }, 2];
  K.a6_one = ['0, 1, 2 आणि खास मूळ संख्या|0, 1, 2 and special primes', (R, L) => {
    const Q = [['मूळही नाही व संयुक्तही नाही अशी नैसर्गिक संख्या|the natural number that is neither prime nor composite', 1], ['सर्वांत लहान मूळ संख्या|the smallest prime number', 2], ['सर्वांत लहान संयुक्त संख्या|the smallest composite number', 4],
      ['सर्वांत लहान विषम मूळ संख्या|the smallest odd prime number', 3], ['सर्वांत लहान विषम संयुक्त संख्या|the smallest odd composite number', 9], ['सर्वांत लहान दोन अंकी मूळ संख्या|the smallest 2-digit prime', 11], ['सर्वांत मोठी दोन अंकी मूळ संख्या|the greatest 2-digit prime', 97],
      ['सर्वांत लहान तीन अंकी मूळ संख्या|the smallest 3-digit prime', 101], ['सर्वांत मोठी एक अंकी संयुक्त संख्या|the greatest 1-digit composite number', 9], ['सर्वांत मोठी एक अंकी मूळ संख्या|the greatest 1-digit prime', 7], ['50 पेक्षा लहान सर्वांत मोठी मूळ संख्या|the greatest prime less than 50', 47], ['सर्वांत लहान दोन अंकी संयुक्त संख्या|the smallest 2-digit composite number', 10]];
    const [t, a] = R.pick(Q), pool = [0, 1, 2, 3, 4, 5, 7, 9, 10, 11, 13, 15, 21, 47, 49, 91, 97, 99, 101, 103, 111].filter(x => x !== a);
    const near = pool.sort((x, y) => Math.abs(x - a) - Math.abs(y - a)).slice(0, 5);
    return G(R, `${L2(t)} कोणती?`, `What is ${L2(t)}?`, a, near,
      [`${L2(t)} = ${a}`, '⚡ 1: फक्त एक विभाजक · 2: एकमेव सम मूळ · 4: पहिली संयुक्त · 9: पहिली विषम संयुक्त|⚡ 1: one factor only · 2: the only even prime · 4: first composite · 9: first odd composite']); }, 2];
  K.a6_divRule = ['विभाज्यतेच्या कसोट्या: रिकाम्या जागी अंक, कोणती संख्या|Divisibility tests: missing digit, which number', (R, L) => {
    const v = R.ri(0, 1), CK = [[3, [3]], [9, [9]], [4, [4]], [8, [8]], [11, [11]], [6, [2, 3]], [12, [3, 4]], [24, [3, 8]]], [k, parts] = R.pick(CK);
    const say = parts.length > 1 ? LNG(`${parts.join(' व ')} दोन्हींनी`, `both ${parts.join(' and ')}`) : LNG(`${k} ने`, `${k}`);
    if (v === 0) { for (let t = 0; t < 60; t++) { const len = R.ri(4, 5), ds = [...Array(len)].map((_, i) => (i ? R.ri(0, 9) : R.ri(1, 9))), pos = R.ri(1, len - 1), mk = d => +ds.map((x, i) => (i === pos ? d : x)).join('');
        const okD = [...Array(10).keys()].filter(d => mk(d) % k === 0), bad = [...Array(10).keys()].filter(d => !okD.includes(d)); if (!okD.length || bad.length < 3) continue;
        const a = R.pick(okD), shown = ds.map((x, i) => (i === pos ? '★' : x)).join('');
        return G(R, `${shown} या संख्येला ${say} पूर्ण भाग जावा म्हणून ★ च्या जागी कोणता अंक ठेवता येईल?`, `Which digit can replace ★ so that ${shown} is divisible by ${say}?`, a, R.shuffle(bad),
          [...parts.map(p => `${p}: ` + L2((DIVR.find(r => r[0] === p) || [0, 'एकक अंक सम|the units digit is even'])[1])), `★ = ${a} → ${mk(a)} ÷ ${k} = ${mk(a) / k}`, LNG('⚡ पर्यायातले अंक ठेवून कसोटी लावा — मोठा भागाकार करू नका', '⚡ put each option in and apply the test — no long division')]); } return null; }
    const ok = []; let t = 0; while (ok.length < 1 && t++ < 80) { const n = R.ri(100, 9999) * k; if (n < 1e5) ok.push(n); }
    const bad = []; for (t = 0; bad.length < 5 && t < 200; t++) { const n = R.ri(1000, 99999); if (n % k && (parts.length < 2 || parts.some(p => n % p === 0)) && !bad.includes(n)) bad.push(n); }
    if (!ok.length || bad.length < 3) return null;
    return G(R, `खालीलपैकी कोणत्या संख्येला ${say} पूर्ण भाग जातो?`, `Which of these numbers is divisible by ${say}?`, ok[0], bad,
      [`${ok[0]} ÷ ${k} = ${ok[0] / k}`, LNG(`इतर संख्यांना ${parts.length > 1 ? 'दोनपैकी एकानेच' : k + ' ने'} भाग जात नाही`, `the others fail ${parts.length > 1 ? 'one of the two tests' : 'the test'}`), '⚡ एकत्र कसोटी फक्त सहमूळ जोडीने: 6 = 2 × 3, 12 = 3 × 4, 24 = 3 × 8|⚡ join tests only for co-prime pairs: 6 = 2 × 3, 12 = 3 × 4, 24 = 3 × 8']); }, 3];
  K.a6_divMatch = ['विभाज्यतेच्या कसोट्या: जोड्या लावा|Divisibility tests: match the pairs', (R, L) => {
    const P = [['2 ने भाग|divisible by 2', 'एकक अंक सम|units digit even'], ['3 ने भाग|divisible by 3', 'अंकबेरीज 3 ची पट|digit sum a multiple of 3'], ['4 ने भाग|divisible by 4', 'शेवटचे दोन अंक 4 ची पट|last two digits a multiple of 4'],
      ['5 ने भाग|divisible by 5', 'एकक अंक 0 किंवा 5|units digit 0 or 5'], ['8 ने भाग|divisible by 8', 'शेवटचे तीन अंक 8 ची पट|last three digits a multiple of 8'], ['9 ने भाग|divisible by 9', 'अंकबेरीज 9 ची पट|digit sum a multiple of 9'],
      ['10 ने भाग|divisible by 10', 'एकक अंक 0|units digit 0'], ['11 ने भाग|divisible by 11', 'एकाआड अंकबेरजांचा फरक 0 / 11 ची पट|alternate digit sums differ by 0 or 11k'], ['6 ने भाग|divisible by 6', '2 व 3 दोन्हींनी भाग|divisible by both 2 and 3']];
    return match4(R, 'भाजक|Divisor', 'कसोटी|Test', R.shuffle(P).slice(0, 4)); }, 1];

  /* ── 4. a6m_lcm लसावि व मसावि ── */
  const cop = R => { for (let t = 0; t < 40; t++) { const p = R.ri(2, 9), q = R.ri(2, 11); if (p !== q && gcd(p, q) === 1) return [p, q]; } return [2, 3]; };
  K.a6_hcfLcm = ['मसावि × लसावि = दोन संख्यांचा गुणाकार|HCF × LCM = product of the two numbers', (R, L) => {
    const H = R.pick([2, 3, 4, 5, 6, 7, 8, 9, 12, 14, 15]), [p, q] = cop(R), a = H * p, b = H * q, Lc = H * p * q, v = R.ri(0, 3);
    if (v === 0) return G(R, `दोन संख्यांचा मसावि ${H} व लसावि ${Lc} आहे. त्यांपैकी एक संख्या ${a} असल्यास दुसरी संख्या कोणती?`, `The HCF of two numbers is ${H} and their LCM is ${Lc}. If one number is ${a}, what is the other?`, b, [Lc / H, a * H, b + H, Lc - a, q].filter(x => x !== b),
      ['पद्धत 1 (सूत्र): दुसरी = मसावि × लसावि ÷ पहिली|Method 1 (rule): other = HCF × LCM ÷ first', `${H} × ${Lc} ÷ ${a} = ${b}`, `पद्धत 2 (तर्क): दुसरी ही ${H} ची पट व ${Lc} ची विभाजक असली पाहिजे|Method 2 (logic): it must be a multiple of ${H} and a factor of ${Lc}`]);
    if (v === 1) return G(R, `${a} व ${b} यांचा मसावि व लसावि यांचा गुणाकार किती?`, `What is the product of the HCF and the LCM of ${a} and ${b}?`, a * b, [Lc, H, a + b, a * b + H, Lc * 2],
      [`⚡ गुणाकार = ${a} × ${b} = ${a * b} (मसावि-लसावि काढायची गरज नाही)|⚡ the product is ${a} × ${b} = ${a * b} (no need to find them)`, `${LNG('तपासणी', 'check')}: ${H} × ${Lc} = ${a * b}`]);
    if (v === 2) return G(R, `दोन संख्यांचा गुणाकार ${a * b} असून त्यांचा लसावि ${Lc} आहे. तर त्यांचा मसावि किती?`, `The product of two numbers is ${a * b} and their LCM is ${Lc}. What is their HCF?`, H, [H * 2, p * q, Lc / p, H + 1].filter(x => x !== H),
      [`${LNG('मसावि', 'HCF')} = ${a * b} ÷ ${Lc} = ${H}`]);
    let bx = 0; for (let x = H + 1; x < H + 25; x++) if (Lc % x && x < Lc) { bx = x; break; } if (!bx) return null; const ok = [[H, Lc], [H * 2, Lc * 2], [H, Lc * 3]], bad = [bx, Lc];
    const sh = x => `${LNG('मसावि', 'HCF')} ${x[0]}, ${LNG('लसावि', 'LCM')} ${x[1]}`;
    return G(R, 'दोन संख्यांसाठी खालीलपैकी कोणती जोडी शक्य नाही?', 'Which of these pairs can NOT be the HCF and LCM of two numbers?', sh(bad), ok.map(sh),
      [LNG(`मसाविने लसाविला भाग गेलाच पाहिजे: ${bad[1]} ÷ ${bad[0]} पूर्ण नाही`, `the HCF must divide the LCM: ${bad[1]} ÷ ${bad[0]} is not whole`), '⚡ लसावि ÷ मसावि = पूर्ण संख्या हवी|⚡ LCM ÷ HCF must be a whole number']); }, 4];
  K.a6_lcm3 = ['तीन संख्यांचा लसावि / मसावि|LCM and HCF of three numbers', (R, L) => {
    const S3 = R.pick([[12, 18, 24], [8, 12, 20], [6, 10, 15], [9, 12, 15], [10, 15, 25], [14, 21, 28], [16, 24, 40], [18, 27, 36], [15, 20, 30], [12, 16, 18], [20, 30, 45]]), lm = S3.reduce(lcm), hf = S3.reduce(gcd), lc = R.r() < 0.65;
    return G(R, `${S3.join(', ')} यांचा ${lc ? 'लसावि' : 'मसावि'} किती?`, `What is the ${lc ? 'LCM' : 'HCF'} of ${S3.join(', ')}?`, lc ? lm : hf, lc ? [lm * 2, lcm(S3[0], S3[1]) === lm ? lm / 2 : lcm(S3[0], S3[1]), S3[0] * S3[1] * S3[2], hf, lm + S3[0]] : [hf * 2, hf === 1 ? 3 : 1, lm, S3[0] - S3[1] < 0 ? S3[1] - S3[0] : 7],
      [lc ? `पद्धत 1: अवयव पाडून प्रत्येक अवयवाचा सर्वांत मोठा घात → ${lm}|Method 1: prime factors, the highest power of each → ${lm}` : `पद्धत 1: सर्वांत सामाईक अवयव → ${hf}|Method 1: the common prime factors → ${hf}`,
        lc ? `पद्धत 2 (तोंडी): सर्वांत मोठ्या ${S3[2]} च्या पटी तपासा: ${S3[2]}, ${2 * S3[2]}, … → ${lm}|Method 2 (mental): test multiples of the biggest, ${S3[2]}: ${S3[2]}, ${2 * S3[2]}, … → ${lm}` : `पद्धत 2: सर्वांत लहान ${S3[0]} चे विभाजक मोठ्याकडून तपासा → ${hf}|Method 2: test factors of the smallest, ${S3[0]}, from the top → ${hf}`]); }, 3];
  K.a6_hcfMax = ['मसावि: सर्वांत लांब तुकडा, सर्वांत मोठा गठ्ठा|HCF: longest piece, biggest equal pack', (R, L) => {
    const g = R.pick([6, 8, 9, 12, 14, 15, 16, 18, 20, 24, 25]), m = R.shuffle([2, 3, 4, 5, 7, 9]).slice(0, R.ri(2, 3)); let h = 0; m.forEach(x => { h = gcd(h, x); }); if (h !== 1) return null;
    const n = m.map(x => x * g), v = R.ri(0, 2), list = n.join(', ');
    if (v === 0) return G(R, `${list} सेमी लांबीच्या फिती समान लांबीच्या तुकड्यांत कापायच्या आहेत, काहीही वाया न जाता. प्रत्येक तुकड्याची जास्तीत जास्त लांबी किती?`, `Ribbons of ${list} cm are cut into equal pieces with nothing wasted. What is the greatest length of each piece?`, `${g} ${LNG('सेमी', 'cm')}`, [g * 2, g / 2 === Math.round(g / 2) ? g / 2 : g + 1, n.reduce(lcm), g - 1].map(x => `${x} ${LNG('सेमी', 'cm')}`),
      ['"सर्वांत लांब समान तुकडा" → मसावि|"longest equal piece" → HCF', `${LNG('मसावि', 'HCF')} (${list}) = ${g}`, '⚡ पर्यायातील मोठ्यात मोठ्या संख्येने सर्वांना भाग जातो का पाहा|⚡ take the biggest option that divides all of them']);
    if (v === 1) { const tot = n.reduce((s, x) => s + x / g, 0);
      return G(R, `${list} मीटर लांबीचे कापड समान लांबीच्या सर्वांत मोठ्या तुकड्यांत कापले. एकूण किती तुकडे होतील?`, `Cloth pieces of ${list} m are cut into the longest equal pieces. How many pieces are made in all?`, tot, [tot + 1, tot - 1, g, n.length * g, tot * 2],
        [`${LNG('सर्वांत मोठा तुकडा', 'longest piece')} = ${LNG('मसावि', 'HCF')} = ${g} ${LNG('मी', 'm')}`, `${n.map(x => `${x} ÷ ${g} = ${x / g}`).join(' · ')}`, `${LNG('एकूण', 'total')} ${tot}`]); }
    const it = R.pick([['लाडू', 'laddoos'], ['बिस्किटे', 'biscuits'], ['पेन', 'pens']]), it2 = R.pick([['बर्फी', 'barfis'], ['चॉकलेट', 'chocolates'], ['पेन्सिली', 'pencils']]);
    if (n.length < 2) return null;
    return G(R, `${n[0]} ${it[0]} व ${n[1]} ${it2[0]} सारख्या संख्येच्या पाकिटांत भरायचे आहेत (एका पाकिटात एकाच प्रकारचे). प्रत्येक पाकिटात जास्तीत जास्त किती वस्तू ठेवता येतील?`, `${n[0]} ${it[1]} and ${n[1]} ${it2[1]} are packed with the same number in each packet (one kind per packet). What is the most each packet can hold?`, gcd(n[0], n[1]), [gcd(n[0], n[1]) * 2, lcm(n[0], n[1]), n[1] - n[0], gcd(n[0], n[1]) / 2 === Math.round(gcd(n[0], n[1]) / 2) ? gcd(n[0], n[1]) / 2 : 1],
      [`${LNG('मसावि', 'HCF')} (${n[0]}, ${n[1]}) = ${gcd(n[0], n[1])}`]); }, 3];
  K.a6_hcfRem = ['ठरावीक बाकी उरवणारा सर्वांत मोठा भाजक|Greatest divisor leaving given remainders', (R, L) => {
    const g = R.ri(7, 40), cnt = R.ri(2, 3), rs = [...Array(cnt)].map(() => R.ri(1, Math.min(9, g - 1))), ms = R.shuffle([3, 4, 5, 6, 7, 8, 9, 10, 11, 13]).slice(0, cnt);
    let h = 0; ms.forEach(x => { h = gcd(h, x); }); if (h !== 1) return null; const n = ms.map((m, i) => g * m + rs[i]);
    const ex = n.map((x, i) => x - rs[i]).reduce(gcd); if (ex !== g) return null;
    return G(R, `${n.join(', ')} यांना भागले असता अनुक्रमे ${rs.join(', ')} बाकी उरते अशी सर्वांत मोठी संख्या कोणती?`, `What is the greatest number that divides ${n.join(', ')} leaving remainders ${rs.join(', ')} respectively?`, g, [n.reduce(gcd) === g ? g + 1 : n.reduce(gcd), g * 2, g - 1, rs[0] + g].filter(x => x !== g),
      [`${LNG('आधी बाकी वजा करा', 'take away the remainders first')}: ${n.map((x, i) => `${x} − ${rs[i]} = ${x - rs[i]}`).join(' · ')}`, `${LNG('मसावि', 'HCF')} = ${g}`, `⚡ ${LNG('भाजक प्रत्येक बाकीपेक्षा मोठा हवा', 'the divisor must be bigger than every remainder')} (${g} > ${Math.max(...rs)})`]); }, 3];
  K.a6_lcmRem = ['लसावि: प्रत्येक वेळी तीच बाकी, सर्वांत लहान/मोठी संख्या|LCM: same remainder, smallest or greatest number', (R, L) => {
    const S3 = R.pick([[4, 6, 8], [6, 8, 12], [5, 6, 8], [6, 9, 12], [8, 12, 15], [10, 12, 15], [12, 15, 20], [9, 12, 18], [6, 10, 15]]), Lc = S3.reduce(lcm), v = R.ri(0, 3);
    if (v === 0) { const r = R.ri(1, S3[0] - 1), a = Lc + r;
      return G(R, `${S3.join(', ')} यांपैकी प्रत्येकाने भागल्यावर बाकी ${r} उरते अशी सर्वांत लहान संख्या कोणती?`, `What is the smallest number that leaves remainder ${r} when divided by each of ${S3.join(', ')}?`, a, [Lc, Lc - r, a + Lc, S3.reduce((x, y) => x * y) + r],
        [`${LNG('लसावि', 'LCM')} (${S3.join(', ')}) = ${Lc}`, `${Lc} + ${r} = ${a}`, '⚡ तपासणी: उत्तर − बाकी याला सर्वांनी भाग जायला हवा|⚡ check: answer − remainder must be divisible by all']); }
    if (v === 1) { const k = R.ri(1, S3[0] - 1), a = Lc - k;
      return G(R, `कोणत्या सर्वांत लहान संख्येत ${k} मिळवल्यास तिला ${S3.join(', ')} यांनी पूर्ण भाग जातो?`, `What is the smallest number which, when increased by ${k}, is divisible by ${S3.join(', ')}?`, a, [Lc + k, Lc, a - Lc > 0 ? a - Lc : Lc * 2 - k, Lc * 2 - k],
        [`${LNG('लसावि', 'LCM')} = ${Lc}`, `${LNG('संख्या', 'number')} + ${k} = ${Lc} → ${a}`]); }
    const big = v === 3, d = big ? 9999 : 1000, a = big ? Math.floor(d / Lc) * Lc : Math.ceil(d / Lc) * Lc;
    return G(R, `${S3.join(', ')} यांनी पूर्ण भाग जाणारी ${big ? 'सर्वांत मोठी' : 'सर्वांत लहान'} चार अंकी संख्या कोणती?`, `What is the ${big ? 'greatest' : 'smallest'} 4-digit number divisible by ${S3.join(', ')}?`, a, [big ? a - Lc : a + Lc, big ? 9999 - Lc : 1000 + Lc, big ? a + 6 : a - 6, d].filter(x => x !== a),
      [`${LNG('लसावि', 'LCM')} = ${Lc}`, big ? `9999 ÷ ${Lc} → ${LNG('बाकी', 'remainder')} ${9999 % Lc} → 9999 − ${9999 % Lc} = ${a}` : `1000 ÷ ${Lc} → ${LNG('बाकी', 'remainder')} ${1000 % Lc} → 1000 + ${(Lc - 1000 % Lc) % Lc} = ${a}`]); }, 3];
  K.a6_sameRem = ['सर्व संख्यांना भागल्यावर सारखीच बाकी|Greatest divisor leaving the same remainder', (R, L) => {
    const g = R.ri(5, 30), r = R.ri(1, g - 1), ms = R.shuffle([2, 3, 4, 5, 7, 9, 11]).slice(0, 3).sort((a, b) => a - b); const n = ms.map(m => g * m + r);
    const dif = [n[1] - n[0], n[2] - n[1], n[2] - n[0]], h = dif.reduce(gcd); if (h !== g) return null;
    return G(R, `${n.join(', ')} या संख्यांना भागले असता प्रत्येक वेळी सारखीच बाकी उरते अशी सर्वांत मोठी संख्या कोणती?`, `What is the greatest number that divides ${n.join(', ')} leaving the same remainder each time?`, g, [n.reduce(gcd) === g ? g * 2 : n.reduce(gcd), g * 2, r, g + r].filter(x => x !== g),
      [`${LNG('फरक घ्या', 'take the differences')}: ${n[1]} − ${n[0]} = ${dif[0]}, ${n[2]} − ${n[1]} = ${dif[1]}`, `${LNG('मसावि', 'HCF')} (${dif[0]}, ${dif[1]}) = ${g}`, `⚡ ${LNG('बाकी', 'remainder')} = ${n[0]} ÷ ${g} → ${r}`]); }, 1];
  K.a6_hcfDiff = ['मसावि व फरक दिला आहे → संख्यांची जोडी|Given the HCF and the difference → the pair', (R, L) => {
    const H = R.pick([6, 8, 9, 12, 14, 15, 18]), [p, q] = cop(R), [x, y] = [H * Math.min(p, q), H * Math.max(p, q)], d = y - x;
    const fit = (a, b) => b - a === d && gcd(a, b) === H, cands = [];
    for (let t = 0; t < 200 && cands.length < 6; t++) { let a, b; if (R.r() < 0.6) { const k = R.ri(1, 40); a = x + k; b = y + k; } else { const p2 = R.ri(1, 9), q2 = p2 + R.ri(1, 6); a = H * p2; b = H * q2; } if (a <= 0 || b <= a || fit(a, b) || cands.some(c => c[0] === a && c[1] === b)) continue; cands.push([a, b]); }
    if (cands.length < 3) return null; const sh = ([a, b]) => `${a}, ${b}`;
    return G(R, `दोन संख्यांचा मसावि ${H} असून त्यांतील फरक ${d} आहे. तर त्या संख्या खालीलपैकी कोणत्या असू शकतात?`, `The HCF of two numbers is ${H} and their difference is ${d}. Which can the two numbers be?`, sh([x, y]), cands.map(sh),
      [`${x} = ${H} × ${x / H}, ${y} = ${H} × ${y / H} (${LNG('सहमूळ', 'co-prime')}) → ${LNG('मसावि', 'HCF')} ${H}`, `${y} − ${x} = ${d} ✓`, LNG('⚡ आधी फरक तपासा, मग दोन्हींना मसाविने भाग जातो का व भागाकार सहमूळ आहेत का', '⚡ check the difference first, then that the HCF divides both and the quotients are co-prime')]); }, 2];
  K.a6_bells = ['घंटा / दिवे पुन्हा एकत्र: लसावि|Bells or lights together again: LCM', (R, L) => {
    const S3 = R.pick([[6, 8, 12], [10, 15, 20], [4, 6, 9], [12, 18, 24], [5, 10, 15], [8, 12, 18], [9, 12, 15], [15, 20, 25]]), Lc = S3.reduce(lcm), h = R.ri(7, 10), mins = R.r() < 0.5;
    const it = R.pick([['घंटा', 'bells', 'वाजतात', 'ring', 'वाज'], ['दिवे', 'lights', 'चमकतात', 'flash', 'चमक'], ['बस', 'buses', 'सुटतात', 'leave', 'सुट']]);
    if (mins && Lc < 600) { const t = h * 60 + Lc, hh = Math.floor(t / 60), mm = t % 60, f = (H, M) => `${H}:${String(M).padStart(2, '0')}`;
      return G(R, `तीन ${it[0]} अनुक्रमे दर ${S3.join(', ')} मिनिटांनी ${it[2]}. सकाळी ${h}:00 वाजता त्या एकत्र ${it[2]}. पुन्हा एकत्र केव्हा?`, `Three ${it[1]} ${it[3]} every ${S3.join(', ')} minutes. They ${it[3]} together at ${h}:00 a.m. When will they ${it[3]} together again?`, f(hh, mm), [f(Math.floor((h * 60 + Lc * 2) / 60), (h * 60 + Lc * 2) % 60), f(Math.floor((h * 60 + S3[2]) / 60), (h * 60 + S3[2]) % 60), f(Math.floor((h * 60 + S3.reduce((a, b) => a + b)) / 60), (h * 60 + S3.reduce((a, b) => a + b)) % 60), f(hh + 1, mm)],
        [`${LNG('लसावि', 'LCM')} (${S3.join(', ')}) = ${Lc} ${LNG('मिनिटे', 'min')}`, `${h}:00 + ${Lc} ${LNG('मिनिटे', 'min')} = ${f(hh, mm)}`, '⚡ "पुन्हा एकत्र" → लसावि|⚡ "together again" → LCM']); }
    return G(R, `तीन ${it[0]} अनुक्रमे दर ${S3.join(', ')} सेकंदांनी ${it[2]}. एकत्र ${it[4]}ल्यानंतर किती सेकंदांनी पुन्हा एकत्र ${it[2]}?`, `Three ${it[1]} ${it[3]} every ${S3.join(', ')} seconds. After how many seconds will they ${it[3]} together again?`, Lc, [Lc * 2, S3.reduce((a, b) => a * b), S3.reduce(gcd), S3.reduce((a, b) => a + b)].filter(x => x !== Lc),
      [`${LNG('लसावि', 'LCM')} (${S3.join(', ')}) = ${Lc}`, '⚡ गुणाकार नेहमी लसावि नसतो|⚡ the product is not always the LCM']); }, 2];
  K.a6_lcmStmt = ['लसावि-मसावि: विधाने|LCM and HCF: statements', (R, L) => {
    const [p, q] = cop(R), H = R.ri(2, 6), a = H * p, b = H * q, ok = [
      ['दोन संख्यांच्या मसाविने त्यांच्या लसाविला नेहमी भाग जातो|the HCF of two numbers always divides their LCM', true, LNG('लसावि ही मसाविची पट', 'the LCM is a multiple of the HCF')],
      ['दोन सहमूळ संख्यांचा मसावि 1 असतो|the HCF of two co-prime numbers is 1', true, LNG('व्याख्या', 'definition')],
      ['दोन सहमूळ संख्यांचा लसावि म्हणजे त्यांचा गुणाकार|the LCM of two co-prime numbers is their product', true, '4, 9 → 36'],
      ['लसावि कधीही दोन संख्यांपैकी कोणत्याही संख्येपेक्षा लहान नसतो|the LCM is never smaller than either number', true, LNG('लसावि ही दोन्हींची पट', 'it is a multiple of both')],
      [`${a} व ${b} यांचा मसावि ${H} आहे|the HCF of ${a} and ${b} is ${H}`, true, `${a} = ${H} × ${p}, ${b} = ${H} × ${q}`],
      [`${a} व ${b} यांचा लसावि ${H * p * q} आहे|the LCM of ${a} and ${b} is ${H * p * q}`, true, `${H} × ${p} × ${q}`]], bad = [
      ['दोन संख्यांचा लसावि नेहमी त्यांचा गुणाकार असतो|the LCM of two numbers is always their product', false, LNG('4, 6 → लसावि 12, गुणाकार 24', '4, 6 → LCM 12, product 24')],
      ['दोन सम संख्यांचा मसावि 1 असू शकतो|two even numbers can have HCF 1', false, LNG('दोन्हींना 2 ने भाग जातो', 'both have the factor 2')],
      ['मसावि हा लसाविपेक्षा मोठा असू शकतो|the HCF can be bigger than the LCM', false, LNG('मसावि ≤ लसावि', 'HCF ≤ LCM')],
      ['मसावि × लसावि = दोन संख्यांची बेरीज|HCF × LCM = the sum of the two numbers', false, LNG('गुणाकार, बेरीज नव्हे', 'the product, not the sum')],
      [`${a} व ${b} यांचा लसावि ${a * b} आहे|the LCM of ${a} and ${b} is ${a * b}`, false, `${LNG('लसावि', 'LCM')} = ${H * p * q}`],
      [`${a} व ${b} यांचा मसावि 1 आहे|the HCF of ${a} and ${b} is 1`, false, `${LNG('मसावि', 'HCF')} = ${H}`]];
    const F = [...ok, ...bad], v = R.ri(0, 2), head = 'लसावि व मसावि बाबत|About LCM and HCF:';
    if (v === 0) { const t = twoOf(R, F); return t && stmt2(R, head, t[0], t[1]); }
    if (v === 1) { const it = fourOf(R, F); return it && stmt4(R, head, it); }
    return pick4(R, head, ok, bad, R.r() < 0.5); }, 2];

  /* ── 5. a6m_frac अपूर्णांक ── */
  K.a6_fracLine = ['संख्यारेषेवरील अपूर्णांक (आकृती)|Fraction on a number line (figure)', (R, L) => {
    const u = R.ri(1, 3), d = R.pick([3, 4, 5, 6, 8]), v = R.ri(0, 1);
    if (v === 0) { let m; do { m = R.ri(1, u * d - 1); } while (m % d === 0); const a = fr(m, d), show = u > 1 && m > d && R.r() < 0.5 ? mx : fs;
      return G(R, 'आकृतीतील संख्यारेषेवर P हा बिंदू कोणता अपूर्णांक दाखवतो?', 'Which fraction does the point P show on the number line?', show(a), fWrong(a, [[m + 1, d], [m - 1, d], [m, d + 1], [d, m], [m + d, d], [m, d - 1]], show),
        [`${LNG('0 ते 1 मध्ये', 'between 0 and 1 there are')} ${d} ${LNG('समान भाग → एक भाग', 'equal parts → one part')} = 1/${d}`, `${LNG('0 पासून P पर्यंत', 'from 0 to P')} ${m} ${LNG('भाग', 'parts')} → ${m}/${d}${fs(a) !== `${m}/${d}` ? ` = ${fs(a)}` : ''}`, '⚡ आधी एका एककात किती भाग ते मोजा — रेषांची संख्या नव्हे, मधल्या जागा|⚡ count the gaps in one unit, not the tick marks'], { fig: figLine(u, d, [['P', m]]) }); }
    let p, q; do { p = R.ri(1, u * d - 2); q = R.ri(p + 1, u * d); } while (q === p); const a = fr(q - p, d);
    return G(R, 'आकृतीत P व Q यांच्यातील अंतर किती?', 'How far apart are P and Q on the number line?', fs(a), fWrong(a, [[q - p + 1, d], [q - p - 1, d], [q + p, d], [q - p, d + 1], [q, d]]),
      [`P = ${fs(fr(p, d))}, Q = ${fs(fr(q, d))}`, `Q − P = ${q - p}/${d}${fs(a) !== `${q - p}/${d}` ? ` = ${fs(a)}` : ''}`, `⚡ ${LNG('मधले भाग मोजा', 'count the parts between')}: ${q - p}`], { fig: figLine(u, d, [['P', p], ['Q', q]]) }); }, 2];
  K.a6_between = ['अपूर्णांक कोणत्या दोन क्रमागत पूर्ण संख्यांदरम्यान|Between which two whole numbers', (R, L) => {
    const d = R.ri(3, 12), n = d * R.ri(1, 12) + R.ri(1, d - 1); if (gcd(n, d) !== 1) return null; const k = Math.floor(n / d), p = (x, y) => LNG(`${x} व ${y}`, `${x} and ${y}`);
    return G(R, `${n}/${d} हा अपूर्णांक कोणत्या दोन क्रमागत पूर्ण संख्यांच्या दरम्यान आहे?`, `Between which two consecutive whole numbers does ${n}/${d} lie?`, p(k, k + 1), [p(k - 1 < 0 ? k + 2 : k - 1, k - 1 < 0 ? k + 3 : k), p(k + 1, k + 2), p(n % d, n % d + 1) === p(k, k + 1) ? p(d, d + 1) : p(n % d, n % d + 1), p(n, n + 1)],
      [`${n} ÷ ${d} = ${k}, ${LNG('बाकी', 'remainder')} ${n % d} → ${n}/${d} = ${k} ${n % d}/${d}`, `→ ${p(k, k + 1)}`, '⚡ भागाकार = लहान पूर्ण संख्या|⚡ the quotient is the smaller whole number']); }, 2];
  K.a6_recip = ['गुणाकाराचा / मिश्र संख्येचा व्यस्तांक|Reciprocal of a product or a mixed number', (R, L) => {
    const v = R.ri(0, 1);
    if (v === 0) { const a = pf(R), b = pf(R), pr = fr(a[0] * b[0], a[1] * b[1]), rc = [pr[1], pr[0]];
      return G(R, `${fs(a)} × ${fs(b)} या गुणाकाराचा व्यस्तांक कोणता?`, `What is the reciprocal of ${fs(a)} × ${fs(b)}?`, fs(rc), fWrong(rc, [pr, [a[1] * b[0], a[0] * b[1]], [a[1] + b[1], a[0] + b[0]], [rc[0] + 1, rc[1]], [rc[0], rc[1] + 1]]),
        [`${fs(a)} × ${fs(b)} = ${fs(pr)}`, `${LNG('व्यस्तांक = अंश-छेद उलटा', 'reciprocal = turn it upside down')} → ${fs(rc)}`, '⚡ तपासणी: संख्या × व्यस्तांक = 1|⚡ check: number × reciprocal = 1']); }
    const w = R.ri(1, 6), d = R.ri(2, 9), n = R.ri(1, d - 1); if (gcd(n, d) !== 1) return null; const im = [w * d + n, d], rc = [d, w * d + n];
    return G(R, `${w} ${n}/${d} चा व्यस्तांक कोणता?`, `What is the reciprocal of ${w} ${n}/${d}?`, fs(rc), fWrong(rc, [[d, n], [w * d, n], [n, d], im, [d, w + n]]),
      [`${w} ${n}/${d} = ${fs(im)}`, `${LNG('व्यस्तांक', 'reciprocal')} ${fs(rc)}`, `⚠ ${LNG('फक्त अपूर्णांकाचा भाग उलटू नका', 'do not turn only the fraction part')} (${d}/${n} ✗)`]); }, 2];
  K.a6_notEquiv = ['सममूल्य अपूर्णांक: कोणता नाही / कोणता आहे|Equivalent fractions: which is not, which is', (R, L) => {
    const b = fr(R.ri(1, 7), R.ri(2, 9)); if (b[1] === 1 || b[0] >= b[1]) return null; const ks = R.shuffle([2, 3, 4, 5, 6, 7]).slice(0, 4), not = R.r() < 0.6;
    const eq = ks.map(k => `${b[0] * k}/${b[1] * k}`), badOf = k => R.pick([`${b[0] * k + 1}/${b[1] * k}`, `${b[0] * k}/${b[1] * k + 1}`, `${b[0] + k}/${b[1] + k}`, `${b[1] * k}/${b[0] * k}`]);
    if (not) { const bad = badOf(ks[3]); return G(R, `खालीलपैकी कोणता अपूर्णांक ${fs(b)} शी सममूल्य नाही?`, `Which fraction is NOT equivalent to ${fs(b)}?`, bad, eq.slice(0, 3),
      [`${eq.slice(0, 3).join(', ')} → ${LNG('अंश व छेद यांना एकाच संख्येने गुणले', 'top and bottom times the same number')}`, `${bad}: ${LNG('सारख्या संख्येने गुणलेले नाही', 'not the same number on top and bottom')}`, `⚡ ${LNG('तिरकस गुणाकार', 'cross-multiply')}: ${b[0]} × ${bad.split('/')[1]} ≠ ${b[1]} × ${bad.split('/')[0]}`]); }
    const wr = [...new Set(ks.map(badOf))].filter(x => { const [n, d] = x.split('/').map(Number); return n * b[1] !== d * b[0]; });
    return G(R, `खालीलपैकी कोणता अपूर्णांक ${fs(b)} शी सममूल्य आहे?`, `Which fraction is equivalent to ${fs(b)}?`, eq[0], wr,
      [`${eq[0]} = (${b[0]} × ${ks[0]}) / (${b[1]} × ${ks[0]}) = ${fs(b)}`, '⚡ अंश + सारखी संख्या, छेद + सारखी संख्या ⇒ सममूल्य नाही|⚡ adding the same number to top and bottom does NOT give an equivalent fraction']); }, 2];
  K.a6_fracMulDiv = ['अपूर्णांकांचा गुणाकार व भागाकार|Multiplying and dividing fractions', (R, L) => {
    const a = pf(R), b = pf(R), c = pf(R), v = R.ri(0, 1); if (fs(a) === fs(b)) return null;
    if (v === 0) { const r = fr(a[0] * b[1], a[1] * b[0]); return G(R, `${fs(a)} ÷ ${fs(b)} = ?`, `${fs(a)} ÷ ${fs(b)} = ?`, fs(r), fWrong(r, [[a[0] * b[0], a[1] * b[1]], [a[1] * b[0], a[0] * b[1]], [a[0] + b[0], a[1] + b[1]], [r[0] + 1, r[1]]]),
      [`${LNG('भागाकार = दुसऱ्याचा व्यस्तांक घेऊन गुणाकार', 'divide = multiply by the reciprocal')}: ${fs(a)} × ${b[1]}/${b[0]}`, `= ${a[0] * b[1]}/${a[1] * b[0]} = ${fs(r)}`]); }
    const r = fr(a[0] * b[0] * c[1], a[1] * b[1] * c[0]);
    return G(R, `${fs(a)} × ${fs(b)} ÷ ${fs(c)} = ?`, `${fs(a)} × ${fs(b)} ÷ ${fs(c)} = ?`, fs(r), fWrong(r, [[a[0] * b[0] * c[0], a[1] * b[1] * c[1]], [a[0] * b[1] * c[1], a[1] * b[0] * c[0]], [r[1], r[0]], [r[0] + 1, r[1]], [r[0], r[1] + 1]]),
      [`${fs(a)} × ${fs(b)} = ${fs(fr(a[0] * b[0], a[1] * b[1]))}`, `÷ ${fs(c)} = × ${c[1]}/${c[0]} → ${fs(r)}`, '⚡ आधी तिरके काटून (छेदन) मग गुणा|⚡ cancel across first, then multiply']); }, 2];
  K.a6_fracShade = ['रंगवलेला भाग: अपूर्णांक, आणखी किती रंगवायचे (आकृती)|Shaded part: fraction, how many more (figure)', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 0) { const r = R.ri(2, 4), c = R.ri(3, 8), n = r * c, k = R.ri(1, n - 1), un = R.r() < 0.4, a = fr(un ? n - k : k, n);
      return G(R, `आकृतीतील ${un ? 'न रंगवलेला' : 'रंगवलेला'} भाग पूर्ण आकृतीचा कोणता अपूर्णांक आहे?`, `What fraction of the whole figure is ${un ? 'NOT shaded' : 'shaded'}?`, fs(a), fWrong(a, [[un ? k : n - k, n], [k, n - k], [n, k], [(un ? n - k : k) + 1, n], [(un ? n - k : k), n + 1]]),
        [`${LNG('एकूण चौकोन', 'cells in all')} ${r} × ${c} = ${n}`, `${un ? LNG('न रंगवलेले', 'not shaded') : LNG('रंगवलेले', 'shaded')} ${un ? n - k : k} → ${un ? n - k : k}/${n}${fs(a) !== `${un ? n - k : k}/${n}` ? ` = ${fs(a)}` : ''}`, '⚡ छेद = एकूण समान भाग, अंश = मोजलेले भाग|⚡ denominator = all equal parts, numerator = the parts counted'], { fig: figGrid(r, c, k, R) }); }
    if (v === 1) { const n = R.pick([6, 8, 9, 10, 12]), tgt = fr(R.ri(1, n - 1), n), want = tgt[0] * n / tgt[1], k = R.ri(0, want - 1); if (want === k) return null;
      return G(R, `आकृतीतील पट्टीचा ${fs(tgt)} भाग रंगवायचा आहे. आणखी किती भाग रंगवावे लागतील?`, `${fs(tgt)} of the strip is to be shaded. How many more parts must be shaded?`, want - k, [want, k, n - want, want - k + 1, n - k].filter(x => x !== want - k && x >= 0),
        [`${fs(tgt)} × ${n} = ${want} ${LNG('भाग हवेत', 'parts needed')}`, `${LNG('आधीच', 'already')} ${k} → ${want} − ${k} = ${want - k}`], { fig: figBars([[n, k, '']]) }); }
    const b1 = [R.pick([3, 4, 5, 6]), 0], b2 = [R.pick([4, 6, 8, 10]), 0]; b1[1] = R.ri(1, b1[0] - 1); b2[1] = R.ri(1, b2[0] - 1); const s = fr(b1[1] * b2[0] + b2[1] * b1[0], b1[0] * b2[0]);
    return G(R, 'आकृतीतील A व B या दोन पट्ट्यांच्या रंगवलेल्या भागांची बेरीज किती?', 'What is the sum of the shaded parts of the strips A and B?', fs(s), fWrong(s, [[b1[1] + b2[1], b1[0] + b2[0]], [b1[1] + b2[1], b1[0] * b2[0]], [s[0] + 1, s[1]], [s[0], s[1] + 1], [b1[0] - b1[1] + b2[0] - b2[1], b1[0] + b2[0]]]),
      [`A = ${b1[1]}/${b1[0]}, B = ${b2[1]}/${b2[0]}`, `${b1[1]}/${b1[0]} + ${b2[1]}/${b2[0]} = ${b1[1] * b2[0] + b2[1] * b1[0]}/${b1[0] * b2[0]}${fs(s) !== `${b1[1] * b2[0] + b2[1] * b1[0]}/${b1[0] * b2[0]}` ? ` = ${fs(s)}` : ''}`, '⚠ अंश-अंश व छेद-छेद मिळवू नका|⚠ do not add top to top and bottom to bottom'], { fig: figBars([[b1[0], b1[1], 'A'], [b2[0], b2[1], 'B']]) }); }, 3];
  K.a6_fracWord = ['अपूर्णांकांवरील शाब्दिक उदाहरणे|Word problems on fractions', (R, L) => {
    const v = R.ri(0, 3), p = R.pick(NAMES);
    if (v === 0) { const w = R.ri(6, 15), d = R.pick([2, 4]), n = d === 2 ? 1 : R.pick([1, 3]), cw = R.ri(1, w - 2), cd = 4, cn = R.pick([1, 3]), tot = [w * d + n, d], cut = [cw * cd + cn, cd], left = fr(tot[0] * cut[1] - cut[0] * tot[1], tot[1] * cut[1]); if (left[0] <= 0) return null;
      return G(R, `${nm(p)}कडे ${w} ${n}/${d} मीटर दोरी होती. त्यातून ${cw} ${cn}/${cd} मीटर दोरी कापली. किती मीटर दोरी उरली?`, `${nm(p)} had ${w} ${n}/${d} m of rope and cut off ${cw} ${cn}/${cd} m. How much rope is left?`, `${mx(left)} ${LNG('मी', 'm')}`, fWrong(left, [[left[0] + left[1], left[1]], [left[0] - Math.floor(left[1] / 2) > 0 ? left[0] - Math.floor(left[1] / 2) : left[0] + 3, left[1]], [tot[0] * cut[1] + cut[0] * tot[1], tot[1] * cut[1]], [left[0] + 1, left[1]]], mx).map(x => `${x} ${LNG('मी', 'm')}`),
        [`${w} ${n}/${d} = ${fs(tot)}, ${cw} ${cn}/${cd} = ${fs(cut)}`, `${fs(tot)} − ${fs(cut)} = ${fs(left)} = ${mx(left)}`, `⚡ ${LNG('पूर्णांक वेगळे, अपूर्णांक वेगळे वजा करा; कमी पडले तर 1 उसना घ्या', 'subtract wholes and fractions apart; borrow 1 if the fraction is short')}`]); }
    if (v === 1) { const a = fr(R.ri(1, 4), R.pick([5, 6, 8, 9])), b = fr(R.ri(1, 3), R.pick([3, 4, 6])), s = fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); if (s[0] >= s[1]) return null; const left = fr(s[1] - s[0], s[1]), ask = R.r() < 0.5;
      return G(R, `${nm(p)}ने एका पुस्तकाचा ${fs(a)} भाग पहिल्या तासात व ${fs(b)} भाग दुसऱ्या तासात वाचला. ${ask ? 'दोन तासांत किती भाग वाचला?' : 'पुस्तकाचा किती भाग वाचायचा राहिला?'}`, `${nm(p)} read ${fs(a)} of a book in the first hour and ${fs(b)} in the second. ${ask ? 'What part was read in two hours?' : 'What part is still left to read?'}`, fs(ask ? s : left), fWrong(ask ? s : left, [[a[0] + b[0], a[1] + b[1]], ask ? left : s, [(ask ? s : left)[0] + 1, (ask ? s : left)[1]], [a[0] * b[0], a[1] * b[1]]]),
        [`${fs(a)} + ${fs(b)} = ${fs(s)}`, ask ? `${LNG('वाचलेला भाग', 'part read')} ${fs(s)}` : `1 − ${fs(s)} = ${fs(left)}`]); }
    if (v === 2) { const a = R.pick([[1, 4], [1, 3], [1, 2], [2, 3], [3, 4], [1, 6], [1, 5], [5, 6], [2, 5]]), b = R.pick([[1, 4], [1, 3], [1, 2], [2, 3], [1, 6], [1, 5], [3, 10]]), m = 60 * a[0] / a[1] + 60 * b[0] / b[1];
      return G(R, `${fs(a)} तास + ${fs(b)} तास = किती मिनिटे?`, `${fs(a)} hour + ${fs(b)} hour = how many minutes?`, m, [m + 5, m - 5, a[0] + b[0], m + 10, 60 * (a[0] + b[0]) / (a[1] + b[1])].filter(x => x !== m && x === Math.round(x)),
        [`${fs(a)} × 60 = ${60 * a[0] / a[1]}, ${fs(b)} × 60 = ${60 * b[0] / b[1]}`, `${60 * a[0] / a[1]} + ${60 * b[0] / b[1]} = ${m}`, '⚡ तासाचा अपूर्णांक × 60 = मिनिटे|⚡ fraction of an hour × 60 = minutes']); }
    const tot = R.pick([60, 72, 84, 90, 96, 120, 144, 180]), a = R.pick([[1, 2], [1, 3], [1, 4], [2, 3], [3, 4]]), b = R.pick([[1, 2], [1, 3], [2, 3], [1, 4]]); if ((tot * a[0]) % a[1]) return null; const r1 = tot - tot * a[0] / a[1]; if ((r1 * b[0]) % b[1]) return null; const r2 = r1 - r1 * b[0] / b[1];
    return G(R, `${nm(p)}कडे ₹ ${tot} होते. त्यातील ${fs(a)} भाग पुस्तकांवर व उरलेल्या रकमेचा ${fs(b)} भाग खाऊवर खर्च केला. किती रुपये उरले?`, `${nm(p)} had ₹ ${tot}. ${fs(a)} was spent on books and ${fs(b)} of the rest on snacks. How much is left?`, `₹ ${r2}`, [tot - tot * a[0] / a[1] - tot * b[0] / b[1], r1, r1 * b[0] / b[1], r2 + 6].filter(x => x !== r2 && x > 0 && x === Math.round(x)).map(x => `₹ ${x}`),
      [`${LNG('पुस्तके', 'books')}: ${fs(a)} × ${tot} = ${tot * a[0] / a[1]} → ${LNG('उरले', 'left')} ${r1}`, `${LNG('खाऊ', 'snacks')}: ${fs(b)} × ${r1} = ${r1 * b[0] / b[1]} → ${LNG('उरले', 'left')} ${r2}`, '⚠ "उरलेल्याचा" भाग नव्या रकमेवर घ्या|⚠ "of the rest" is taken on the new amount']); }, 3];
  K.a6_fracSub = ['अपूर्णांकांची वजाबाकी व रिकामी जागा|Subtracting fractions, the missing fraction', (R, L) => {
    const a = R.r() < 0.3 ? [R.pick([5, 7, 9, 11]), R.pick([2, 4])] : pf(R, 12), b = pf(R, 6), df = fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); if (df[0] <= 0) return null;
    if (R.r() < 0.5) return G(R, `${fs(a)} − ${fs(b)} = ?`, `${fs(a)} − ${fs(b)} = ?`, fs(df), fWrong(df, [[a[0] - b[0], a[1] - b[1] || 1], [a[0] - b[0], a[1] * b[1]], [df[0] + 1, df[1]], [a[0] * b[1] + b[0] * a[1], a[1] * b[1]]]),
      [`${LNG('छेद समान करा', 'make the denominators equal')}: ${a[1] * b[1] / gcd(a[1], b[1])}`, `${fs(a)} − ${fs(b)} = ${fs(df)}`]);
    return G(R, `□ + ${fs(b)} = ${fs(a)}. तर □ = ?`, `□ + ${fs(b)} = ${fs(a)}. What is □?`, fs(df), fWrong(df, [[a[0] * b[1] + b[0] * a[1], a[1] * b[1]], [a[0] - b[0], a[1] + b[1]], [df[0] + 1, df[1]], [df[0], df[1] + 1]]),
      [`□ = ${fs(a)} − ${fs(b)} = ${fs(df)}`, `⚡ ${LNG('तपासणी', 'check')}: ${fs(df)} + ${fs(b)} = ${fs(a)}`]); }, 2];

  /* ── 6. a6m_fracord अपूर्णांकांचा क्रम ── */
  const fset = (R, kind) => { for (let t = 0; t < 60; t++) { let s;
      if (kind === 0) { const n = R.ri(1, 9); s = R.shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].filter(d => d > n)).slice(0, 4).map(d => [n, d]); }
      else if (kind === 1) { const d = R.ri(7, 15); s = R.shuffle([...Array(d - 1).keys()].map(i => i + 1)).slice(0, 4).map(n => [n, d]); }
      else s = [...Array(4)].map(() => { const d = R.ri(3, 15); return [R.ri(1, d - 1), d]; });
      if (s.length < 4) continue; const vs = s.map(fv); if (new Set(vs.map(x => x.toFixed(6))).size < 4) continue; if (s.some(f => gcd(f[0], f[1]) !== 1) && kind === 2) continue; return s; } return null; };
  K.a6_fracArr = ['अपूर्णांकांचा चढता / उतरता क्रम (चार क्रम)|Ascending or descending order of fractions', (R, L) => {
    const kind = R.ri(0, 2), s = fset(R, kind); if (!s) return null; const up = R.r() < 0.5, sorted = s.slice().sort((x, y) => (up ? fv(x) - fv(y) : fv(y) - fv(x))), str = l => l.map(fs).join(up ? ' < ' : ' > ');
    const a = str(sorted), w = new Set(); w.add(str(sorted.slice().reverse())); for (let t = 0; w.size < 5 && t < 60; t++) { const p = R.shuffle(sorted); if (str(p) !== a) w.add(str(p)); }
    return G(R, `${s.map(fs).join(', ')} हे अपूर्णांक ${up ? 'चढत्या' : 'उतरत्या'} क्रमाने कसे लिहाल?`, `How are ${s.map(fs).join(', ')} written in ${up ? 'ascending' : 'descending'} order?`, a, [...w],
      [kind === 0 ? 'अंश समान → छेद लहान तो अपूर्णांक मोठा|same numerator → the smaller denominator is the bigger fraction' : kind === 1 ? 'छेद समान → अंश मोठा तो अपूर्णांक मोठा|same denominator → the bigger numerator is the bigger fraction' : `पद्धत 1: दशांश करा → ${s.map(f => `${fs(f)} ≈ ${fv(f).toFixed(2)}`).join(', ')}|Method 1: change to decimals → ${s.map(f => `${fs(f)} ≈ ${fv(f).toFixed(2)}`).join(', ')}`,
        kind === 2 ? 'पद्धत 2: छेद समान (लसावि) करून अंश तुलना करा|Method 2: make the denominators equal (LCM) and compare the tops' : '⚡ नियम सरळ लावा — गणित करायची गरज नाही|⚡ apply the rule directly — no working needed', a]); }, 4];
  K.a6_fracKth = ['क्रमाने मांडल्यावर k वा / शेवटून दुसरा अपूर्णांक|The k-th or second-last fraction in order', (R, L) => {
    const kind = R.ri(0, 2), s = fset(R, kind); if (!s) return null; const up = R.r() < 0.5, sorted = s.slice().sort((x, y) => (up ? fv(x) - fv(y) : fv(y) - fv(x)));
    const k = R.ri(1, 2), fromEnd = R.r() < 0.4, idx = fromEnd ? 4 - k - 1 : k, ord = ['पहिला', 'दुसरा', 'तिसरा'][fromEnd ? k : idx], ordE = ['first', 'second', 'third'][fromEnd ? k : idx];
    const a = sorted[idx];
    return G(R, `${s.map(fs).join(', ')} हे अपूर्णांक ${up ? 'चढत्या' : 'उतरत्या'} क्रमाने मांडल्यास ${fromEnd ? 'शेवटून ' + ['', 'दुसरा', 'तिसरा'][k] : 'डावीकडून ' + ord} अपूर्णांक कोणता?`, `If ${s.map(fs).join(', ')} are arranged in ${up ? 'ascending' : 'descending'} order, which fraction is ${fromEnd ? ['', 'second', 'third'][k] + ' from the end' : ordE + ' from the left'}?`, fs(a), sorted.filter(x => x !== a).map(fs),
      [`${LNG('क्रम', 'order')}: ${sorted.map(fs).join(up ? ' < ' : ' > ')}`, `${LNG('उत्तर', 'answer')} ${fs(a)}`, '⚡ आधी पूर्ण क्रम लिहा, मग मोजा|⚡ write the full order first, then count']); }, 3];
  K.a6_fracMax = ['कोणी सर्वांत जास्त / कमी वेळ घेतला (शाब्दिक)|Who took the longest or shortest time', (R, L) => {
    const s = fset(R, 2); if (!s) return null; const ppl = R.shuffle(NAMES).slice(0, 4), big = R.r() < 0.5, vals = s.map(fv), i = vals.indexOf(big ? Math.max(...vals) : Math.min(...vals)), act = R.pick([['एक चित्र पूर्ण करायला', 'to finish a drawing', 'तास', 'hour'], ['एक काम संपवायला', 'to finish a task', 'तास', 'hour'], ['एक फेरी पळायला', 'to run a round', 'तास', 'hour']]);
    return G(R, `${ppl.map((p, j) => `${nm(p)}ने ${fs(s[j])}`).join(', ')} ${act[2]} ${act[0]} घेतले. ${big ? 'सर्वांत जास्त' : 'सर्वांत कमी'} वेळ कोणी घेतला?`, `${ppl.map((p, j) => `${nm(p)} took ${fs(s[j])}`).join(', ')} ${act[3]} ${act[1]}. Who took the ${big ? 'longest' : 'shortest'} time?`, nm(ppl[i]), ppl.filter((_, j) => j !== i).map(nm),
      [s.map((f, j) => `${nm(ppl[j])}: ${fs(f)} ≈ ${fv(f).toFixed(2)}`).join(' · '), `${big ? LNG('सर्वांत मोठा', 'biggest') : LNG('सर्वांत लहान', 'smallest')} → ${nm(ppl[i])}`, '⚡ "1 पासून किती दूर" किंवा दशांश करून तुलना|⚡ compare by "how far from 1" or as decimals']); }, 2];
  K.a6_fracOrdNot = ['क्रम: कोणता क्रम चूक / विधान I-II|Order: which order is wrong, Statement I / II', (R, L) => {
    const v = R.ri(0, 1), rows = [...Array(4)].map(() => fset(R, R.ri(0, 2))); if (rows.some(x => !x)) return null;
    const up = R.r() < 0.5, sgn = up ? ' < ' : ' > ', ord = l => l.slice().sort((x, y) => (up ? fv(x) - fv(y) : fv(y) - fv(x))), str = l => l.map(fs).join(sgn);
    const spoil = l => { const o = ord(l); for (let t = 0; t < 20; t++) { const p = R.shuffle(o); if (str(p) !== str(o)) return p; } return null; };
    if (v === 0) { const k = R.ri(0, 3), shown = rows.map((l, i) => (i === k ? spoil(l) : ord(l))); if (shown.some(x => !x)) return null;
      return G(R, `खालीलपैकी कोणता क्रम ${up ? 'चढता' : 'उतरता'} नाही (चुकीचा आहे)?`, `Which of these is NOT in ${up ? 'ascending' : 'descending'} order?`, str(shown[k]), shown.filter((_, i) => i !== k).map(str),
        [`${str(shown[k])} — ${LNG('बरोबर क्रम', 'right order')}: ${str(ord(rows[k]))}`, '⚡ प्रत्येक शेजारी जोडी तिरकस गुणाकाराने तपासा|⚡ test each neighbouring pair by cross-multiplying']); }
    const t1 = R.r() < 0.5, t2 = R.r() < 0.5, s1 = t1 ? ord(rows[0]) : spoil(rows[0]), s2 = t2 ? ord(rows[1]) : spoil(rows[1]); if (!s1 || !s2) return null;
    return stmt2(R, up ? 'चढत्या क्रमाबाबत|About ascending order:' : 'उतरत्या क्रमाबाबत|About descending order:', [str(s1), t1, t1 ? LNG('क्रम बरोबर', 'the order is right') : `${LNG('बरोबर', 'right')}: ${str(ord(rows[0]))}`], [str(s2), t2, t2 ? LNG('क्रम बरोबर', 'the order is right') : `${LNG('बरोबर', 'right')}: ${str(ord(rows[1]))}`]); }, 2];
  K.a6_fracCmp = ['दोन अपूर्णांकांची तुलना (>, <, =)|Compare two fractions', (R, L) => {
    const v = R.ri(0, 2); let a, b;
    if (v === 0) { const d = R.ri(5, 20); a = [d - 1, d]; b = [d, d + 1]; if (R.r() < 0.5) [a, b] = [b, a]; }
    else if (v === 1) { const k = R.ri(2, 5), f = fr(R.ri(1, 6), R.ri(7, 11)); a = f; b = [f[0] * k, f[1] * k]; if (R.r() < 0.5) [a, b] = [b, a]; }
    else { a = [R.ri(1, 8), R.ri(3, 12)]; b = [R.ri(1, 8), R.ri(3, 12)]; if (a[0] >= a[1] || b[0] >= b[1] || a[0] * b[1] === b[0] * a[1]) return null; }
    const c = a[0] * b[1] - b[0] * a[1], sgn = c > 0 ? '>' : c < 0 ? '<' : '=', o = s2 => `${fs(a)} ${s2} ${fs(b)}`;
    return G(R, `${fs(a)} व ${fs(b)} यांची तुलना करा.`, `Compare ${fs(a)} and ${fs(b)}.`, o(sgn), [...['>', '<', '='].filter(x => x !== sgn).map(o), LNG('तुलना करता येत नाही', 'cannot be compared')],
      [`${LNG('तिरकस गुणाकार', 'cross-multiply')}: ${a[0]} × ${b[1]} = ${a[0] * b[1]}, ${b[0]} × ${a[1]} = ${b[0] * a[1]}`, o(sgn), v === 0 ? `⚡ ${LNG('1 पेक्षा कमी असलेला भाग', 'gap from 1')}: 1/${a[1]} ${LNG('व', 'and')} 1/${b[1]} → ${LNG('लहान अंतर तो मोठा', 'smaller gap is bigger')}` : '⚡ तिरकस गुणाकाराने लगेच ठरते|⚡ cross-multiplying settles it at once']); }, 2];

  /* ── 7. a6m_dec दशांश अपूर्णांक ── */
  K.a6_decMulDiv = ['दशांशांचा गुणाकार व भागाकार|Multiplying and dividing decimals', (R, L) => {
    const v = R.ri(0, 3);
    if (v === 0) { const a = (10 * R.ri(1, 9) + R.ri(1, 9)) / 10, b = R.r() < 0.5 ? (10 * R.ri(0, 1) + R.ri(1, 9)) / 10 : R.ri(2, 15), r = +(a * b).toFixed(4);
      return G(R, `${D(a)} × ${D(b)} = ?`, `${D(a)} × ${D(b)} = ?`, D(r), [D(r * 10), D(r / 10), D(a + b), D(r + 1)],
        [`${LNG('दशांश सोडून गुणा', 'multiply without the points')}: ${Math.round(a * 10)} × ${Math.round(b * (b % 1 ? 10 : 1))} = ${Math.round(r * (b % 1 ? 100 : 10))}`, `${LNG('दशांशानंतरचे अंक मोजा', 'count the digits after the points')}: ${b % 1 ? 2 : 1} → ${D(r)}`, '⚡ अंदाज लावा: उत्तर साधारण किती? मग बिंदू ठेवा|⚡ estimate the size first, then place the point']); }
    if (v === 1) { const b = R.pick([0.2, 0.4, 0.5, 0.25, 0.08, 0.05, 0.3, 0.6]), q = R.ri(3, 60), a = +(b * q).toFixed(4);
      return G(R, `${D(a)} ÷ ${D(b)} = ?`, `${D(a)} ÷ ${D(b)} = ?`, q, [q * 10, D(q / 10), D(a * b), q + 1],
        [`${LNG('दोन्हींना', 'multiply both by')} ${String(b).length > 3 ? 100 : 10}${LNG(' ने गुणा', '')}: ${D(a * (String(b).length > 3 ? 100 : 10))} ÷ ${D(b * (String(b).length > 3 ? 100 : 10))} = ${q}`, '⚡ भाजक पूर्ण संख्या करा: बिंदू दोन्हीकडे सारखा सरकवा|⚡ make the divisor whole: move the point the same in both']); }
    if (v === 2) { const a = R.ri(101, 9999) / 100, p = R.pick([10, 100, 1000]), mul = R.r() < 0.5, r = mul ? +(a * p).toFixed(4) : +(a / p).toFixed(6);
      return G(R, `${D(a)} ${mul ? '×' : '÷'} ${p} = ?`, `${D(a)} ${mul ? '×' : '÷'} ${p} = ?`, D(r), [D(mul ? r * 10 : r / 10), D(mul ? r / 10 : r * 10), D(mul ? a / p : a * p), D(a)],
        [`${mul ? LNG('×', '×') : '÷'} ${p}: ${LNG('बिंदू', 'the point moves')} ${String(p).length - 1} ${LNG(mul ? 'जागा उजवीकडे' : 'जागा डावीकडे', mul ? 'places right' : 'places left')}`, `→ ${D(r)}`]); }
    const a = R.ri(12, 99) / 10, k = R.ri(3, 9), r = +(a * k).toFixed(4);
    return G(R, `एक किलो साखरेची किंमत ₹ ${D(a * 10)} आहे, तर ${k}.5 किलो साखरेची किंमत किती?`, `Sugar costs ₹ ${D(a * 10)} a kg. What do ${k}.5 kg cost?`, `₹ ${D(a * 10 * (k + 0.5))}`, [`₹ ${D(a * 10 * k)}`, `₹ ${D(a * 10 * (k + 0.05))}`, `₹ ${D(a * 10 * (k + 1))}`, `₹ ${D(a * (k + 0.5))}`],
      [`${D(a * 10)} × ${k}.5`, `${LNG('पद्धत 1', 'Method 1')}: ${D(a * 10)} × ${k} = ${D(a * 10 * k)}, ${LNG('अर्धा किलो', 'half kg')} ${D(a * 5)}`, `${D(a * 10 * k)} + ${D(a * 5)} = ${D(a * 10 * (k + 0.5))}`]); }, 3];
  K.a6_fracDec = ['अपूर्णांक / मिश्र संख्या → दशांश, दोघांची बेरीज|Fractions and mixed numbers as decimals', (R, L) => {
    const FD = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 8], [3, 8], [5, 8], [7, 8], [1, 20], [3, 20], [7, 20], [1, 25], [3, 25], [1, 40], [3, 40], [1, 50], [7, 50], [3, 125]], v = R.ri(0, 2);
    if (v === 0) { const f = R.pick(FD), a = D(fv(f));
      return G(R, `${fs(f)} = ? (दशांशात)`, `${fs(f)} = ? (as a decimal)`, a, [`${f[0]}.${f[1]}`, D(fv(f) * 10), D(fv(f) / 10), D(f[1] / f[0] / 10)].filter(x => x !== a),
        [`${LNG('छेद 10, 100, 1000 करा', 'make the denominator 10, 100 or 1000')}: ${f[0]}/${f[1]} = ${D(fv(f) * 1000)}/1000`, `= ${a}`, `⚠ ${f[0]}/${f[1]} ≠ ${f[0]}.${f[1]}`]); }
    if (v === 1) { const w = R.ri(1, 12), f = R.pick(FD), a = D(w + fv(f));
      return G(R, `${w} ${fs(f)} ही मिश्र संख्या दशांशात लिहा.`, `Write ${w} ${fs(f)} as a decimal.`, a, [`${w}.${f[0]}${f[1]}`, D(w + fv(f) / 10), D(w * fv(f)), D(w + fv(f) + 1)].filter(x => x !== a),
        [`${fs(f)} = ${D(fv(f))}`, `${w} + ${D(fv(f))} = ${a}`]); }
    const f = R.pick(FD), g = R.pick(FD), a = D(fv(f) + fv(g)); if (f === g) return null;
    return G(R, `${fs(f)} + ${fs(g)} = ? (दशांशात)`, `${fs(f)} + ${fs(g)} = ? (as a decimal)`, a, [D(fv(f) + fv(g) + 0.1), D(fv(f) * fv(g)), D((f[0] + g[0]) / (f[1] + g[1])), D(fv(f) + fv(g) - 0.05)].filter(x => x !== a),
      [`${fs(f)} = ${D(fv(f))}, ${fs(g)} = ${D(fv(g))}`, `${D(fv(f))} + ${D(fv(g))} = ${a}`, '⚡ 1/8 = 0.125, 1/4 = 0.25, 1/20 = 0.05 पाठ करा|⚡ learn 1/8 = 0.125, 1/4 = 0.25, 1/20 = 0.05']); }, 3];
  K.a6_decNot = ['दशांश तुलना: कोणते चूक / बरोबर|Decimal comparisons: which is wrong or right', (R, L) => {
    const mk = ok => { for (let t = 0; t < 40; t++) { const a = R.ri(1, 99) / R.pick([10, 100]), b = R.ri(1, 999) / R.pick([100, 1000]); if (a === b) continue; const s2 = a > b ? '>' : '<', sh = ok ? s2 : s2 === '>' ? '<' : '>';
        return `${D(a)}${R.r() < 0.25 && D(a).includes('.') ? '0' : ''} ${sh} ${D(b)}`; } return null; };
    const not = R.r() < 0.6, a = mk(!not), eq = D(R.ri(1, 9) / 10), oth = [mk(not), mk(not), mk(not), not ? `${eq}0 = ${eq}` : `${eq}0 > ${eq}`];
    return G(R, `खालीलपैकी कोणती तुलना ${not ? 'चूक' : 'बरोबर'} आहे?`, `Which comparison is ${not ? 'NOT correct' : 'correct'}?`, a, oth.filter(Boolean),
      [`${a} — ${not ? LNG('चूक', 'wrong') : LNG('बरोबर', 'correct')}`, LNG('दशांशानंतर सारखे अंक करा (शेवटी 0 जोडा) व मग तुलना करा', 'make the decimal places equal (add zeros at the end), then compare'), '⚡ 0.5 = 0.50 > 0.45 (अंकांची संख्या पाहू नका)|⚡ 0.5 = 0.50 > 0.45 (do not count digits)']); }, 2];
  K.a6_decAdd = ['दशांशांची बेरीज-वजाबाकी, किती मिळवावे|Adding and subtracting decimals, what to add', (R, L) => {
    const v = R.ri(0, 2), a = R.ri(101, 999) / 100, b = R.ri(11, 999) / 100;
    if (v === 0) { const T = R.pick([10, 20, 50, 100]), r = +(T - a).toFixed(2);
      return G(R, `${D(a)} मध्ये किती मिळवल्यास ${T} मिळतील?`, `What must be added to ${D(a)} to get ${T}?`, D(r), [D(r + 1), D(r - 0.1 > 0 ? r - 0.1 : r + 0.2), D(T + a), D(+(T - a + 0.01).toFixed(2))],
        [`${T} − ${D(a)} = ${D(r)}`, `⚡ ${LNG('तपासणी', 'check')}: ${D(a)} + ${D(r)} = ${T}`]); }
    if (v === 1) { const c = R.ri(1, 99) / 10, s = +(a + b + c).toFixed(2);
      return G(R, `${D(a)} + ${D(b)} + ${D(c)} = ?`, `${D(a)} + ${D(b)} + ${D(c)} = ?`, D(s), [D(s + 0.1), D(s + 1), D(+(s - 0.01).toFixed(2)), D(+(a + b).toFixed(2))],
        [LNG('बिंदूखाली बिंदू ठेवून लिहा', 'write the points one under another'), `${D(a)} + ${D(b)} + ${D(c)} = ${D(s)}`]); }
    const big = Math.max(a, b) + R.ri(1, 9), sm = Math.min(a, b), r = +(big - sm).toFixed(2);
    return G(R, `${D(big)} − ${D(sm)} = ?`, `${D(big)} − ${D(sm)} = ?`, D(r), [D(r + 1), D(+(r - 0.1).toFixed(2)), D(+(big + sm).toFixed(2)), D(+(r + 0.01).toFixed(2))],
      [`${D(big)} − ${D(sm)} = ${D(r)}`, '⚡ रिकाम्या जागी 0 लिहा: 7.5 = 7.50|⚡ fill empty places with 0: 7.5 = 7.50']); }, 2];
  K.a6_decWord = ['दशांशांवरील शाब्दिक उदाहरणे (किलो, रुपये, मीटर)|Word problems on decimals', (R, L) => {
    const v = R.ri(0, 3), p = R.pick(NAMES);
    if (v === 0) { const t = R.ri(10, 30), u1 = R.ri(105, 895) / 100, u2 = R.ri(15, 95) / 10, r = +(t - u1 - u2).toFixed(2); if (r <= 0) return null;
      return G(R, `एका पोत्यात ${t} किलो तांदूळ होते. त्यातील ${D(u1)} किलो व ${D(u2)} किलो वापरले. किती किलो उरले?`, `A sack had ${t} kg of rice. ${D(u1)} kg and ${D(u2)} kg were used. How much is left?`, `${D(r)} ${LNG('किलो', 'kg')}`, [D(r + 1), D(+(r - 0.1).toFixed(2)), D(+(u1 + u2).toFixed(2)), D(+(t - u1 + u2).toFixed(2))].map(x => `${x} ${LNG('किलो', 'kg')}`),
        [`${D(u1)} + ${D(u2)} = ${D(+(u1 + u2).toFixed(2))}`, `${t} − ${D(+(u1 + u2).toFixed(2))} = ${D(r)}`]); }
    if (v === 1) { const m = R.pick([100, 200, 500]), x = R.ri(1005, 9995) / 100, y = R.ri(505, 4995) / 100, r = +(m - x - y).toFixed(2); if (r <= 0) return null;
      return G(R, `${nm(p)}कडे ₹ ${m} होते. त्याने ₹ ${x.toFixed(2)} चे पुस्तक व ₹ ${y.toFixed(2)} ची वही घेतली. किती रुपये उरले?`, `${nm(p)} had ₹ ${m}, bought a book for ₹ ${x.toFixed(2)} and a notebook for ₹ ${y.toFixed(2)}. How much is left?`, `₹ ${r.toFixed(2)}`, [r + 1, r - 0.5, x + y, r + 10].map(z => `₹ ${(+z).toFixed(2)}`),
        [`₹ ${x.toFixed(2)} + ₹ ${y.toFixed(2)} = ₹ ${(x + y).toFixed(2)}`, `₹ ${m} − ₹ ${(x + y).toFixed(2)} = ₹ ${r.toFixed(2)}`, '⚡ पैसे दोन दशांश स्थळांपर्यंत लिहा|⚡ write rupees with two decimal places']); }
    if (v === 2) { const n = R.ri(3, 9), c = R.ri(1250, 9875) / 100, tot = +(n * c).toFixed(2);
      return G(R, `${n} जणांनी ₹ ${tot.toFixed(2)} सारखे वाटून घेतले. प्रत्येकाला किती मिळाले?`, `₹ ${tot.toFixed(2)} is shared equally by ${n} people. How much does each get?`, `₹ ${c.toFixed(2)}`, [c + 1, c / 10, c * 10, c - 0.25].map(z => `₹ ${(+z).toFixed(2)}`),
        [`${tot.toFixed(2)} ÷ ${n} = ${c.toFixed(2)}`, `⚡ ${LNG('तपासणी', 'check')}: ${c.toFixed(2)} × ${n} = ${tot.toFixed(2)}`]); }
    const l = R.ri(15, 95) / 10, pr = R.ri(40, 150), r = +(l * pr).toFixed(2);
    return G(R, `एका मीटर कापडाची किंमत ₹ ${pr} आहे. ${D(l)} मीटर कापडाची किंमत किती?`, `One metre of cloth costs ₹ ${pr}. What do ${D(l)} m cost?`, `₹ ${D(r)}`, [`₹ ${D(r * 10)}`, `₹ ${D(r / 10)}`, `₹ ${D(r + pr)}`, `₹ ${D(+(pr + l).toFixed(2))}`],
      [`${pr} × ${D(l)} = ${D(r)}`, `${LNG('पद्धत 2 (तोंडी)', 'Method 2 (mental)')}: ${pr} × ${Math.floor(l)} = ${pr * Math.floor(l)}, ${pr} × ${D(+(l % 1).toFixed(1))} = ${D(+(pr * (l % 1)).toFixed(2))}`]); }, 3];
  K.a6_decPlace = ['दशांशातील स्थान व स्थानिक किंमत|Places and place value in decimals', (R, L) => {
    const ds = [R.ri(1, 9), R.ri(0, 9), R.ri(1, 9), R.ri(0, 9), R.ri(1, 9)], s = `${ds[0]}${ds[1]}.${ds[2]}${ds[3]}${ds[4]}`, i = R.ri(2, 4), d = ds[i]; if (ds.filter(x => x === d).length > 1) return null;
    const PLD = [['दशांश|tenths', 0.1], ['शतांश|hundredths', 0.01], ['सहस्रांश|thousandths', 0.001]], [pn, pv] = PLD[i - 2], v = R.ri(0, 1);
    if (v === 0) return G(R, `${s} या संख्येत ${d} हा अंक कोणत्या स्थानी आहे?`, `In ${s}, in which place is the digit ${d}?`, L2(pn), [...PLD.filter(x => x[0] !== pn).map(x => L2(x[0])), LNG('दशक', 'tens'), LNG('एकक', 'units')],
      [`${LNG('बिंदूनंतर', 'after the point')}: 1 → ${L2(PLD[0][0])}, 2 → ${L2(PLD[1][0])}, 3 → ${L2(PLD[2][0])}`, `${d} → ${L2(pn)}`]);
    return G(R, `${s} मधील ${d} ची स्थानिक किंमत किती?`, `What is the place value of ${d} in ${s}?`, D(d * pv), [D(d * pv * 10), D(d * pv / 10), `${d}`, D(d * pv * 100)].filter(x => x !== D(d * pv)),
      [`${d} ${L2(pn)} ${LNG('स्थानी', 'place')} → ${d} × ${D(pv)} = ${D(d * pv)}`, '⚡ बिंदूनंतरची जागा = छेदातील शून्ये (0.01 = 1/100)|⚡ places after the point = zeros below (0.01 = 1/100)']); }, 1];

  /* ═════════════ गणित B (job J3, 2026-12-10): lessons 8–14 — ratio, unitary, percentage, profit-loss, SI, average,
     speed. Same method as गणित A: every kind speaks मराठी + English from the same draws, steps carry पद्धत 1 / पद्धत 2
     and a ⚡ line, every option set has exactly one right option. No PYQ of these lessons uses a figure (Data/pyq_map:
     fig 0 everywhere), so the table forms of the paper (price table, runs table) are given as text rows. ═════════════ */
  const RS = n => `₹ ${IN(n)}`;
  const isN = x => Number.isInteger(x) && x > 0, cl = x => x > 0 && Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;   // cl: a clean value (at most 2 decimals)
  const rt = (a, b) => { const g = gcd(a, b); return `${a / g} : ${b / g}`; };
  // wrong ratios: in lowest terms, none equal in value to the answer or to each other
  const rWrong = (ans, cands) => { const seen = new Set([(ans[0] / ans[1]).toFixed(9)]), out = [];
    for (const [a, b] of cands) { if (!isN(a) || !isN(b)) continue; const k = (a / b).toFixed(9); if (seen.has(k)) continue; seen.add(k); out.push(rt(a, b)); } return out; };
  const KM = n => LNG(`${D(n)} किमी`, `${D(n)} km`), KMH = n => LNG(`${D(n)} किमी/तास`, `${D(n)} km/h`);
  const HRS = n => LNG(`${D(n)} तास`, `${D(n)} ${n === 1 ? 'hour' : 'hours'}`), MINS = n => LNG(`${n} मिनिटे`, `${n} minutes`);
  const PLP = x => (Math.abs(x) < 1e-9 ? LNG('ना नफा ना तोटा', 'no profit, no loss') : x > 0 ? LNG(`${D(x)}% नफा`, `${D(x)}% profit`) : LNG(`${D(-x)}% तोटा`, `${D(-x)}% loss`));
  const PLA = x => (x === 0 ? LNG('ना नफा ना तोटा', 'no profit, no loss') : x > 0 ? LNG(`₹ ${IN(x)} नफा`, `₹ ${IN(x)} profit`) : LNG(`₹ ${IN(-x)} तोटा`, `₹ ${IN(-x)} loss`));
  const PA = r => LNG(`दरसाल दरशेकडा ${D(r)} दराने`, `at ${D(r)}% per annum`);
  const YR = n => LNG(`${D(n)} वर्षे`, `${D(n)} ${n === 1 ? 'year' : 'years'}`);
  // clock time from minutes after midnight (kept between 5 a.m. and 10 p.m. by the kinds)
  const CLK = t => { t = ((t % 1440) + 1440) % 1440; const h = Math.floor(t / 60), m = t % 60, h12 = h % 12 || 12, mm = String(m).padStart(2, '0');
    return LNG(`${h < 12 ? 'सकाळी' : h < 16 ? 'दुपारी' : h < 20 ? 'संध्याकाळी' : 'रात्री'} ${h12}:${mm}`, `${h12}:${mm} ${h < 12 ? 'a.m.' : 'p.m.'}`); };
  const twoNames = R => R.shuffle(NAMES.slice()).slice(0, 2);
  const andN = ps => LNG(ps.map(nm).join(' व '), ps.map(nm).join(' and '));
  const listN = ps => LNG(ps.map(nm).join(', ').replace(/, ([^,]*)$/, ' व $1'), ps.map(nm).join(', ').replace(/, ([^,]*)$/, ' and $1'));

  /* ── 8. a6m_ratio गुणोत्तर व प्रमाण ── */
  const RP = [[2, 3], [3, 4], [4, 5], [3, 5], [5, 7], [2, 5], [4, 7], [5, 6], [3, 7], [5, 8]];
  const UNR = [['पैसे', 'paise', 'रुपये', 'rupees', 100, [5, 10, 25]], ['मिनिटे', 'minutes', 'तास', 'hours', 60, [5, 10, 15, 20]], ['ग्रॅम', 'g', 'किलो', 'kg', 1000, [50, 100, 125, 250]], ['सेमी', 'cm', 'मीटर', 'm', 100, [5, 10, 25]], ['मिली', 'mL', 'लीटर', 'litres', 1000, [50, 100, 125, 250]]];
  K.a6_ratioSimp = ['गुणोत्तर: सोपे रूप, समान गुणोत्तरे व तुलना|Ratio: simplest form, equivalent ratios and comparing', (R, L) => {
    const v = R.ri(0, 3);
    if (v === 0) { const u = R.pick(UNR), b = R.ri(2, 4), f = u[4], st = R.pick(u[5]), a = st * R.ri(1, Math.floor(f * b / st) - 1); if (a <= 0 || a >= f * b) return null;
      const A = rt(a, f * b);
      return G(R, `${a} ${u[0]} : ${b} ${u[2]} हे गुणोत्तर सोप्या रूपात लिहा.`, `Write the ratio ${a} ${u[1]} : ${b} ${u[3]} in its simplest form.`, A, rWrong([a, f * b], [[a, b], [f * b, a], [a, f * b * 10], [a * 10, f * b], [a + st, f * b]]),
        [`पद्धत 1: आधी एकच एकक — ${b} ${u[2]} = ${f * b} ${u[0]}|Method 1: one unit first — ${b} ${u[3]} = ${f * b} ${u[1]}`, LNG(`${a} : ${f * b} → दोन्हींना ${gcd(a, f * b)} ने भागा → ${A}`, `${a} : ${f * b} → divide both by ${gcd(a, f * b)} → ${A}`), '⚡ गुणोत्तराला एकक नसते, पण तुलना एकाच एककात करायची|⚡ a ratio has no unit, but both parts must be in one unit']); }
    if (v === 1) { const [a, b] = R.pick(RP), ks = R.shuffle([2, 3, 4, 5, 6, 7, 8]).slice(0, 4), bad = ks[3], off = R.pick([1, -1, 2]), w = `${a * bad} : ${b * bad + off}`, ok = ks.slice(0, 3).map(k => `${a * k} : ${b * k}`);
      return G(R, `खालीलपैकी कोणते गुणोत्तर ${a} : ${b} शी समान नाही?`, `Which of these ratios is NOT equal to ${a} : ${b}?`, w, ok,
        [`पद्धत 1: प्रत्येक पर्यायातील दोन्ही पदांना एकाच संख्येने भागून ${a} : ${b} मिळते का पाहा|Method 1: divide both terms of each option by one number and see if you get ${a} : ${b}`, ...ks.slice(0, 3).map(k => `${a * k} : ${b * k} = (${a} × ${k}) : (${b} × ${k}) ✓`), `${w}: ${a * bad} ÷ ${a} = ${bad}, ${LNG('पण', 'but')} ${b * bad + off} ÷ ${b} ${LNG('पूर्ण भाग जात नाही', 'does not divide exactly')} ✗`, `पद्धत 2: तिरकस गुणाकार — ${a} × ${b * bad + off} ≠ ${b} × ${a * bad}|Method 2: cross-multiply — ${a} × ${b * bad + off} ≠ ${b} × ${a * bad}`]); }
    if (v === 2) { const [a, b] = R.pick(RP), k = R.ri(3, 12), x = a * k, y = b * k;
      return G(R, `${a} : ${b} = ${x} : ? — रिकाम्या जागी कोणती संख्या येईल?`, `${a} : ${b} = ${x} : ? What is the missing number?`, y, [y + 1, b + x - a, x * b, y - b, y + b],
        [`पद्धत 1: ${x} ÷ ${a} = ${k} → ${b} × ${k} = ${y}|Method 1: ${x} ÷ ${a} = ${k} → ${b} × ${k} = ${y}`, `पद्धत 2: तिरकस गुणाकार — ${b} × ${x} ÷ ${a} = ${y}|Method 2: cross-multiply — ${b} × ${x} ÷ ${a} = ${y}`, '⚡ गुणोत्तरात पदे गुणाकाराने वाढतात, बेरजेने नाही|⚡ in a ratio the terms grow by multiplying, not by adding']); }
    const S4 = []; for (let t = 0; t < 80 && S4.length < 4; t++) { const p = R.ri(1, 9), q = R.ri(p + 1, 13); if (gcd(p, q) !== 1 || S4.some(([x, y]) => Math.abs(x / y - p / q) < 0.02)) continue; S4.push([p, q]); }
    if (S4.length < 4) return null; const big = R.r() < 0.5, srt = S4.slice().sort((x, y) => x[0] / x[1] - y[0] / y[1]), a = big ? srt[3] : srt[0];
    return G(R, `खालीलपैकी ${big ? 'सर्वांत मोठे' : 'सर्वांत लहान'} गुणोत्तर कोणते?`, `Which of these ratios is the ${big ? 'greatest' : 'smallest'}?`, `${a[0]} : ${a[1]}`, S4.filter(x => x !== a).map(x => `${x[0]} : ${x[1]}`),
      [`पद्धत 1: अपूर्णांक करा — ${S4.map(x => `${x[0]}/${x[1]} ≈ ${(x[0] / x[1]).toFixed(3)}`).join(', ')}|Method 1: make fractions — ${S4.map(x => `${x[0]}/${x[1]} ≈ ${(x[0] / x[1]).toFixed(3)}`).join(', ')}`, `पद्धत 2: दोन-दोन पर्यायांचा तिरकस गुणाकार करून तुलना करा|Method 2: compare two at a time by cross-multiplying`, `→ ${a[0]} : ${a[1]}`]); }, 2];
  K.a6_ratioExpr = ['x : y दिले → राशींचे गुणोत्तर|Given x : y → the ratio of two expressions', (R, L) => {
    const [x, y] = R.pick([[2, 3], [3, 4], [3, 5], [4, 5], [5, 7], [2, 5], [5, 3], [4, 3], [7, 4], [3, 2]]), p = R.ri(1, 5), q = R.ri(1, 5), r = R.ri(1, 5), s = R.ri(0, 4);
    if (p * s === q * r) return null;   // the two expressions must not be multiples of each other (no 1 : 1 give-away)
    const n = p * x + q * y, d = r * x + s * y, A = rt(n, d), say = (a, b) => `${a === 1 ? '' : a}x${b ? ` + ${b === 1 ? '' : b}y` : ''}`;
    return G(R, `जर x : y = ${x} : ${y} असेल, तर (${say(p, q)}) : (${say(r, s)}) = ?`, `If x : y = ${x} : ${y}, then (${say(p, q)}) : (${say(r, s)}) = ?`, A, rWrong([n, d], [[p + q, r + s], [d, n], [p * y + q * x, r * y + s * x], [n + 1, d], [p * x, d], [n, d + x]]),
      [`पद्धत 1: x = ${x}k, y = ${y}k घ्या|Method 1: take x = ${x}k, y = ${y}k`, `${say(p, q)} = ${p} × ${x} + ${q} × ${y} = ${n}k; ${say(r, s)} = ${r} × ${x}${s ? ` + ${s} × ${y}` : ''} = ${d}k`, `${n} : ${d} = ${A}`, `पद्धत 2: x = ${x}, y = ${y} ठेवून सरळ मोजा (k कापला जातो)|Method 2: put x = ${x}, y = ${y} straight in (k cancels)`]); }, 1];
  K.a6_fourth = ['चौथे प्रमाणपद, प्रमाणात आहेत का|Fourth proportional and "are they in proportion?"', (R, L) => {
    const [p, q] = R.pick(RP), [u, w] = R.shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2), a = p * u, b = q * u, c = p * w, d = q * w, v = R.ri(0, 2);
    if (v === 0) return G(R, `${a}, ${b}, ${c} यांचे चौथे प्रमाणपद कोणते?`, `What is the fourth proportional to ${a}, ${b} and ${c}?`, d, [isN(a * c / b) ? a * c / b : d + q, b + c - a, d + 1, d - 1, b * c],
      [`a : b = c : d → d = (b × c) ÷ a|a : b = c : d → d = (b × c) ÷ a`, `d = ${b} × ${c} ÷ ${a} = ${d}`, `पद्धत 2: ${a} : ${b} = ${p} : ${q}, म्हणून ${c} : ? मध्ये ${c} ÷ ${p} = ${w} → ${q} × ${w} = ${d}|Method 2: ${a} : ${b} = ${p} : ${q}, so in ${c} : ? take ${c} ÷ ${p} = ${w} → ${q} × ${w} = ${d}`, '⚡ बाह्य पदांचा गुणाकार = मधल्या पदांचा गुणाकार|⚡ product of the extremes = product of the means']);
    if (v === 1) return G(R, `${a} : x = ${c} : ${d} असेल, तर x = ?`, `If ${a} : x = ${c} : ${d}, then x = ?`, b, [b + 1, b - 1, isN(c * d / a) ? c * d / a : b + q, a + d - c, b * 2],
      [`मधली पदे x व ${c}, बाह्य पदे ${a} व ${d}|the means are x and ${c}, the extremes ${a} and ${d}`, `x × ${c} = ${a} × ${d} = ${a * d} → x = ${b}`]);
    const sets = [[a, b, c, d, true]]; for (let t = 0; t < 40 && sets.length < 4; t++) { const o = R.pick([1, -1, 2, -2]), j = R.ri(0, 3), s = [a, b, c, d]; s[j] += o; if (s.some(z => z <= 0) || s[0] * s[3] === s[1] * s[2] || sets.some(x => x.slice(0, 4).join() === s.join())) continue; sets.push([...s, false]); }
    if (sets.length < 4) return null; const sh = s => s.slice(0, 4).join(', ');
    return G(R, 'खालीलपैकी कोणत्या चार संख्या (दिलेल्या क्रमाने) प्रमाणात आहेत?', 'Which four numbers (in the given order) are in proportion?', sh(sets[0]), sets.slice(1).map(sh),
      [`a, b, c, d प्रमाणात ⇔ a × d = b × c|a, b, c, d are in proportion ⇔ a × d = b × c`, ...sets.map(s => `${sh(s)}: ${s[0]} × ${s[3]} = ${s[0] * s[3]}, ${s[1]} × ${s[2]} = ${s[1] * s[2]} ${s[4] ? '✓' : '✗'}`)]); }, 1];
  K.a6_ratioAdd = ['दोन्ही संख्यांत तीच संख्या मिळवून / वजा करून नवे गुणोत्तर|Add or take away the same number from both → a new ratio', (R, L) => {
    for (let t = 0; t < 40; t++) { const [p, q] = R.pick([[2, 3], [3, 4], [4, 5], [5, 6], [3, 5], [5, 7], [1, 2], [2, 5], [3, 7], [6, 7], [1, 3]]), m = R.ri(2, 9), x = R.ri(1, 15), add = R.r() < 0.65;
      const a = add ? p * m - x : p * m + x, b = add ? q * m - x : q * m + x; if (a <= 0 || b <= 0 || a * q === b * p) continue;
      return G(R, `${a} व ${b} या प्रत्येक संख्येत${add ? '' : 'ून'} कोणती संख्या ${add ? 'मिळवली' : 'वजा केली'} असता त्यांचे गुणोत्तर ${p} : ${q} होईल?`, `What number must be ${add ? 'added to' : 'taken away from'} each of ${a} and ${b} so that their ratio becomes ${p} : ${q}?`, x, [x + 1, x - 1, x + 2, x + 3, m, x * 2],
        [`पद्धत 1: ${q} × (${a} ${add ? '+' : '−'} x) = ${p} × (${b} ${add ? '+' : '−'} x) → x = ${x}|Method 1: ${q} × (${a} ${add ? '+' : '−'} x) = ${p} × (${b} ${add ? '+' : '−'} x) → x = ${x}`, `पद्धत 2: पर्याय तपासा — ${a} ${add ? '+' : '−'} ${x} = ${a + (add ? x : -x)}, ${b} ${add ? '+' : '−'} ${x} = ${b + (add ? x : -x)} → ${rt(a + (add ? x : -x), b + (add ? x : -x))} ✓|Method 2: test the options — ${a} ${add ? '+' : '−'} ${x} = ${a + (add ? x : -x)}, ${b} ${add ? '+' : '−'} ${x} = ${b + (add ? x : -x)} → ${rt(a + (add ? x : -x), b + (add ? x : -x))} ✓`, '⚡ दोन्ही पदांत तीच संख्या मिळवली की गुणोत्तर बदलते; गुणल्यावर बदलत नाही|⚡ adding the same number to both terms changes a ratio; multiplying does not']); }
    return null; }, 1];
  const CTX_SEL = [['उमेदवार परीक्षेला बसले', 'निवडले गेले', 'निवड झालेले व निवड न झालेले', 'candidates sat a test', 'were selected', 'those selected to those not selected'], ['विद्यार्थी परीक्षेला बसले', 'उत्तीर्ण झाले', 'उत्तीर्ण व अनुत्तीर्ण विद्यार्थी', 'pupils sat an exam', 'passed', 'those who passed to those who failed'], ['बिया पेरल्या', 'उगवल्या', 'उगवलेल्या व न उगवलेल्या बिया', 'seeds were sown', 'came up', 'seeds that came up to seeds that did not']];
  K.a6_ratioShare = ['दिलेल्या गुणोत्तरात वाटणी, भाग : उरलेला भाग|Sharing in a ratio, part : rest', (R, L) => {
    const v = R.ri(0, 4);
    if (v === 0) { const three = R.r() < 0.4, rs = three ? R.pick([[2, 3, 5], [1, 2, 3], [3, 4, 5], [2, 3, 4], [1, 3, 4]]) : R.pick([[2, 3], [3, 5], [4, 5], [5, 7], [3, 4], [2, 7]]), k = R.pick([25, 40, 50, 60, 75, 100, 120, 150]), sum = rs.reduce((x, y) => x + y), N = k * sum, i = R.ri(0, rs.length - 1), a = k * rs[i], ps = R.shuffle(NAMES.slice()).slice(0, rs.length);
      return G(R, `₹ ${IN(N)} ही रक्कम ${listN(ps)} यांच्यात ${rs.join(' : ')} या प्रमाणात वाटली. ${nm(ps[i])}ला किती रुपये मिळाले?`, `₹ ${IN(N)} is shared among ${listN(ps)} in the ratio ${rs.join(' : ')}. How much does ${nm(ps[i])} get?`, RS(a), [...rs.filter((_, j) => j !== i).map(r => k * r), Math.round(N / rs.length), N - a, a * 2].map(RS),
        [`पद्धत 1: एकूण भाग ${rs.join(' + ')} = ${sum}; एक भाग = ${IN(N)} ÷ ${sum} = ${k}|Method 1: parts in all ${rs.join(' + ')} = ${sum}; one part = ${IN(N)} ÷ ${sum} = ${k}`, `${nm(ps[i])}: ${rs[i]} × ${k} = ${IN(a)}`, `पद्धत 2: ${IN(N)} × ${rs[i]}/${sum} = ${IN(a)}|Method 2: ${IN(N)} × ${rs[i]}/${sum} = ${IN(a)}`, '⚡ तपासणी: सर्व वाटे मिळून एकूण रक्कम आली पाहिजे|⚡ check: all the shares must add up to the total']); }
    if (v === 1) { const c = R.pick(CTX_SEL), N = R.pick([40, 48, 50, 60, 72, 80, 90, 100, 120, 150]); let s = 0; for (let t = 0; t < 30; t++) { const z = R.ri(Math.ceil(N * 0.15), Math.floor(N * 0.85)); if (gcd(z, N) > 2 && z * 2 !== N) { s = z; break; } } if (!s) return null;
      return G(R, `${N} ${c[0]}. त्यांपैकी ${s} ${c[1]}. ${c[2]} यांचे गुणोत्तर किती?`, `${N} ${c[3]} and ${s} ${c[4]}. What is the ratio of ${c[5]}?`, rt(s, N - s), rWrong([s, N - s], [[s, N], [N - s, s], [N - s, N], [s, N + s]]),
        [`${LNG('उरलेले', 'the rest')} = ${N} − ${s} = ${N - s}`, `${s} : ${N - s} = ${rt(s, N - s)}`, '⚡ "भाग : उरलेला भाग" विचारले आहे, "भाग : एकूण" नव्हे|⚡ it asks part : rest, not part : total']); }
    if (v === 2) { const [a, b] = R.pick(RP), k = R.ri(3, 15), D2 = (b - a) * k, big = R.r() < 0.5;
      return G(R, `दोन संख्यांचे गुणोत्तर ${a} : ${b} असून त्यांतील फरक ${D2} आहे. तर ${big ? 'मोठी' : 'लहान'} संख्या कोणती?`, `Two numbers are in the ratio ${a} : ${b} and their difference is ${D2}. What is the ${big ? 'larger' : 'smaller'} number?`, big ? b * k : a * k, [big ? a * k : b * k, D2 * b, (a + b) * k, big ? b * k + k : a * k - k],
        [`${LNG('संख्या', 'numbers')} ${a}k, ${b}k → ${LNG('फरक', 'difference')} ${b - a}k = ${D2} → k = ${k}`, `${big ? `${b} × ${k} = ${b * k}` : `${a} × ${k} = ${a * k}`}`]); }
    if (v === 3) { const n = R.pick([9, 19, 24, 49, 39, 29]), per = (n + 1) * R.pick([10, 20, 25, 40]), d = R.ri(2, 7), it = R.pick([['बल्ब', 'bulbs', 'बल्बांचे'], ['खेळणी', 'toys', 'खेळण्यांचे'], ['पेन', 'pens', 'पेनांचे']]), ans = per / (n + 1) * d;
      return G(R, `एका कारखान्यात रोज ${IN(per)} ${it[0]} बनतात. सदोष व चांगल्या ${it[2]} गुणोत्तर 1 : ${n} आहे. ${d} दिवसांत किती सदोष ${it[0]} बनतील?`, `A factory makes ${IN(per)} ${it[1]} a day. The ratio of faulty to good ${it[1]} is 1 : ${n}. How many faulty ${it[1]} are made in ${d} days?`, IN(ans), [IN(ans + d), IN(per / (n + 1)), IN(ans * n), IN(ans + per / (n + 1))],
        [`${LNG('एकूण भाग', 'parts in all')} 1 + ${n} = ${n + 1}`, `${LNG('रोज सदोष', 'faulty a day')} = ${IN(per)} ÷ ${n + 1} = ${per / (n + 1)}`, `× ${d} = ${IN(ans)}`, '⚡ 1 : n मध्ये एकूण (n + 1) भाग|⚡ in 1 : n there are (n + 1) parts in all']); }
    const [a, b] = R.pick(RP), k = R.ri(4, 15), girls = R.r() < 0.5;
    return G(R, `एका वर्गात मुले व मुली यांचे गुणोत्तर ${a} : ${b} आहे. ${girls ? `मुली ${b * k}` : `मुले ${a * k}`} असतील, तर वर्गात एकूण विद्यार्थी किती?`, `In a class the ratio of boys to girls is ${a} : ${b}. If there are ${girls ? `${b * k} girls` : `${a * k} boys`}, how many pupils are there in all?`, (a + b) * k, [girls ? a * k : b * k, (a + b) * k + k, (a + b) * k - k, girls ? b * k + a : a * k + b],
      [`${girls ? `${b}k = ${b * k}` : `${a}k = ${a * k}`} → k = ${k}`, `${LNG('एकूण', 'total')} (${a} + ${b}) × ${k} = ${(a + b) * k}`]); }, 3];
  K.a6_partner = ['भागीदारी: नफ्याची वाटणी|Partnership: sharing the profit', (R, L) => {
    const [p, q] = R.pick([[2, 3], [3, 4], [3, 5], [4, 5], [1, 2], [2, 5], [5, 7], [1, 3]]), u = R.pick([5000, 10000, 4000, 6000, 8000, 15000]), k = R.pick([500, 600, 800, 1000, 1200, 1500, 2000, 2500]), ps = twoNames(R), v = R.ri(0, 2);
    const A = p * u, B = q * u, P = (p + q) * k, i = R.ri(0, 1), mine = i ? q * k : p * k;
    if (v === 0) return G(R, `${andN(ps)} यांनी अनुक्रमे ${RS(A)} व ${RS(B)} गुंतवून एकाच वेळी व्यवसाय सुरू केला. वर्षअखेरीस ${RS(P)} नफा झाला. ${nm(ps[i])}चा वाटा किती?`, `${andN(ps)} started a business with ${RS(A)} and ${RS(B)} at the same time. At the end of the year the profit was ${RS(P)}. What is ${nm(ps[i])}'s share?`, RS(mine), [i ? p * k : q * k, P / 2, P - mine + k, mine + k].map(RS),
      [`${LNG('गुंतवणुकीचे गुणोत्तर', 'ratio of money put in')} ${IN(A)} : ${IN(B)} = ${p} : ${q}`, `${LNG('एक भाग', 'one part')} = ${IN(P)} ÷ ${p + q} = ${IN(k)}`, `${nm(ps[i])}: ${i ? q : p} × ${IN(k)} = ${IN(mine)}`, '⚡ वेळ सारखा असेल तर नफा गुंतवणुकीच्याच प्रमाणात|⚡ for the same time, profit is shared in the ratio of the money']);
    if (v === 1) return G(R, `${andN(ps)} यांनी ${p} : ${q} या प्रमाणात भांडवल गुंतवले. ${nm(ps[i])}ला नफ्यातील ${RS(mine)} मिळाले. एकूण नफा किती?`, `${andN(ps)} put money into a business in the ratio ${p} : ${q}. ${nm(ps[i])} got ${RS(mine)} of the profit. What was the total profit?`, RS(P), [mine * 2, mine + (i ? p : q) * k + k, (i ? p : q) * k, P + k].map(RS),
      [`${nm(ps[i])} = ${i ? q : p} ${LNG('भाग', 'parts')} = ${IN(mine)} → ${LNG('एक भाग', 'one part')} ${IN(k)}`, `${LNG('एकूण', 'total')} ${p + q} × ${IN(k)} = ${IN(P)}`]);
    return G(R, `${andN(ps)} यांनी ${RS(A)} व ${RS(B)} गुंतवले. ${RS(P)} नफ्याच्या वाटणीत दोघांच्या वाट्यांतील फरक किती?`, `${andN(ps)} put in ${RS(A)} and ${RS(B)}. When the profit of ${RS(P)} is shared, what is the difference between their shares?`, RS((q - p) * k), [P - (q - p) * k, q * k, p * k, (q - p) * k * 2].map(RS),
      [`${p} : ${q} → ${LNG('एक भाग', 'one part')} ${IN(P)} ÷ ${p + q} = ${IN(k)}`, `${LNG('फरक', 'difference')} (${q} − ${p}) × ${IN(k)} = ${IN((q - p) * k)}`]); }, 2];
  K.a6_mixRatio = ['मिश्रण: दूध-पाणी, सरबत, गुणोत्तर बदलणे|Mixtures: milk and water, juice, changing the ratio', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 0) { const [a, b] = R.pick([[2, 1], [3, 1], [3, 2], [4, 1], [5, 3], [7, 3], [4, 3]]), k = R.ri(3, 12), Lt = (a + b) * k, w = R.r() < 0.5;
      return G(R, `${Lt} लीटर मिश्रणात दूध व पाणी यांचे गुणोत्तर ${a} : ${b} आहे. मिश्रणात ${w ? 'पाणी' : 'दूध'} किती लीटर आहे?`, `In ${Lt} litres of a mixture, milk and water are in the ratio ${a} : ${b}. How many litres of ${w ? 'water' : 'milk'} are there?`, LNG(`${w ? b * k : a * k} लीटर`, `${w ? b * k : a * k} litres`), [w ? a * k : b * k, Lt / 2 === Math.round(Lt / 2) ? Lt / 2 : k, k, Lt - k].map(z => LNG(`${z} लीटर`, `${z} litres`)),
        [`${LNG('एकूण भाग', 'parts in all')} ${a} + ${b} = ${a + b} → ${LNG('एक भाग', 'one part')} ${Lt} ÷ ${a + b} = ${k}`, `${w ? LNG('पाणी', 'water') : LNG('दूध', 'milk')} ${w ? b : a} × ${k} = ${w ? b * k : a * k}`]); }
    if (v === 1) { const [a, b] = R.pick([[3, 1], [4, 1], [5, 2], [3, 2], [5, 1], [7, 2]]), c = b + R.ri(1, 3), k = R.ri(2, 8), Lt = (a + b) * k, add = (c - b) * k;
      return G(R, `${Lt} लीटर मिश्रणात दूध व पाणी ${a} : ${b} या प्रमाणात आहेत. हे गुणोत्तर ${rt(a, c)} करण्यासाठी त्यात आणखी किती लीटर पाणी घालावे?`, `${Lt} litres of a mixture has milk and water in the ratio ${a} : ${b}. How many more litres of water must be added to make the ratio ${rt(a, c)}?`, LNG(`${add} लीटर`, `${add} litres`), [add + k, c * k, add - 1 > 0 ? add - 1 : add + 2, (c - b), add * 2].map(z => LNG(`${z} लीटर`, `${z} litres`)),
        [`${LNG('दूध', 'milk')} = ${a} × ${k} = ${a * k}, ${LNG('पाणी', 'water')} = ${b} × ${k} = ${b * k}`, `${LNG('दूध बदलत नाही', 'the milk stays')}: ${a * k} : ${LNG('पाणी', 'water')} = ${a} : ${c} → ${LNG('पाणी', 'water')} ${c * k}`, `${c * k} − ${b * k} = ${add}`, '⚡ पाणी घातल्यावर दुधाचे प्रमाण तेच राहते — त्यावरून मोजा|⚡ adding water leaves the milk the same — work from the milk']); }
    const n = R.pick([3, 4, 5, 6, 7]), tot = R.pick([500, 1000, 1500, 2000, 2500, 3000]); if (tot % (n + 1)) return null; const c = tot / (n + 1);
    return G(R, `सरबत करताना रस व पाणी 1 : ${n} या प्रमाणात घेतात. ${D(tot / 1000)} लीटर सरबतासाठी किती मिली रस लागेल?`, `Juice is made with syrup and water in the ratio 1 : ${n}. How many mL of syrup are needed for ${D(tot / 1000)} litres of juice?`, LNG(`${D(c)} मिली`, `${D(c)} mL`), [tot / n, tot - c, c * 2, c + 50].filter(isN).map(z => LNG(`${D(z)} मिली`, `${D(z)} mL`)),
      [`${D(tot / 1000)} ${LNG('लीटर', 'litres')} = ${tot} ${LNG('मिली', 'mL')}`, `${LNG('एकूण भाग', 'parts in all')} 1 + ${n} = ${n + 1} → ${tot} ÷ ${n + 1} = ${D(c)}`, '⚡ 1 : n म्हणजे n भागांत नव्हे, (n + 1) भागांत वाटा|⚡ 1 : n means (n + 1) parts, not n']); }, 1];
  K.a6_priceRatio = ['वेगवेगळ्या एककांतील किमतींचे गुणोत्तर (100 ग्रॅम ↔ किलो)|Ratio of prices in different units (100 g ↔ kg)', (R, L) => {
    const it = R.pick([['चहा', 'tea'], ['सुका मेवा', 'dry fruit'], ['मसाला', 'spice'], ['कॉफी', 'coffee']]), v = R.ri(0, 2);
    const [sz, f, szE] = v === 0 ? [100, 10, '100 g'] : v === 1 ? [250, 4, '250 g'] : [500, 2, '500 g'];
    for (let t = 0; t < 40; t++) { const p = R.ri(4, 60) * 5, q = R.ri(8, 120) * 10, A = p * f; if (A === q) continue;
      return G(R, `दुकान A मध्ये ${it[0]} ₹ ${p} ला ${sz} ग्रॅम आणि दुकान B मध्ये ₹ ${q} ला 1 किलो मिळतो. सारख्या वजनासाठी A व B मधील किमतींचे गुणोत्तर किती?`, `Shop A sells ${it[1]} at ₹ ${p} for ${szE}; shop B sells it at ₹ ${q} a kg. For the same weight, what is the ratio of the price at A to the price at B?`, rt(A, q), rWrong([A, q], [[p, q], [q, A], [p, q * f], [p * 100, q], [A + p, q]]),
        [`पद्धत 1: दोन्ही किंमती 1 किलोसाठी — A: ${p} × ${f} = ₹ ${A}; B: ₹ ${q}|Method 1: both prices for 1 kg — A: ${p} × ${f} = ₹ ${A}; B: ₹ ${q}`, `${A} : ${q} = ${rt(A, q)}`, `पद्धत 2: B ची ${sz} ग्रॅमची किंमत ${q} ÷ ${f} = ${D(q / f)} → ${p} : ${D(q / f)}|Method 2: B for ${szE} costs ${q} ÷ ${f} = ${D(q / f)} → ${p} : ${D(q / f)}`, '⚡ आधी एकच एकक, मग गुणोत्तर|⚡ one unit first, then the ratio']); }
    return null; }, 1];
  const ITR = [['पेन', 'pen', 'pens', [5, 8, 10, 12, 15, 20]], ['पेन्सिल', 'pencil', 'pencils', [2, 3, 4, 5, 6]], ['खोडरबर', 'eraser', 'erasers', [2, 3, 4, 5]], ['वही', 'notebook', 'notebooks', [15, 20, 25, 30, 40]], ['फुटपट्टी', 'ruler', 'rulers', [6, 8, 10, 12, 15]], ['कंपास', 'compass box', 'compass boxes', [45, 50, 60, 75, 80]]];
  K.a6_ratioTable = ['तक्त्यावरून गुणोत्तर (किंमत तक्ता)|Ratio from a table (price table)', (R, L) => {
    const rows = R.shuffle(ITR.slice()).slice(0, 3).map(it => { const u = R.pick(it[3]), n = R.ri(2, 9); return [it, n, u * n, u]; });
    if (new Set(rows.map(r => r[3])).size < 3) return null;
    const [i, j] = R.shuffle([0, 1, 2]).slice(0, 2), X = rows[i], Y = rows[j], v = R.ri(0, 1);
    const tbl = rows.map(r => `${LNG(r[0][0], r[0][2])} — ${r[1]} ${LNG('नग', 'pieces')} — ₹ ${r[2]}`).join('\n');
    const head = LNG(`एका मुलाने घेतलेल्या वस्तूंचा तक्ता (वस्तू — संख्या — एकूण किंमत):\n${tbl}\n`, `A child's shopping list (item — number — total price):\n${tbl}\n`);
    if (v === 0) return G(R, `${head}एका ${X[0][0]}ची किंमत व एका ${Y[0][0]}ची किंमत यांचे गुणोत्तर किती?`, `${head}What is the ratio of the price of one ${X[0][1]} to the price of one ${Y[0][1]}?`, rt(X[3], Y[3]), rWrong([X[3], Y[3]], [[X[1], Y[1]], [X[2], Y[2]], [Y[3], X[3]], [X[3] + 1, Y[3]]]),
      [`${LNG('एकाची किंमत', 'price of one')}: ${X[2]} ÷ ${X[1]} = ${X[3]}, ${Y[2]} ÷ ${Y[1]} = ${Y[3]}`, `${X[3]} : ${Y[3]} = ${rt(X[3], Y[3])}`, '⚡ "एकाची किंमत" विचारली असेल तर आधी भागाकार — एकूण किमतींचे गुणोत्तर नव्हे|⚡ for "price of one" divide first — not the ratio of the totals']);
    return G(R, `${head}${X[0][0]} व ${Y[0][0]} यांवर झालेल्या एकूण खर्चाचे गुणोत्तर किती?`, `${head}What is the ratio of the money spent on ${X[0][2]} to the money spent on ${Y[0][2]}?`, rt(X[2], Y[2]), rWrong([X[2], Y[2]], [[X[3], Y[3]], [X[1], Y[1]], [Y[2], X[2]], [X[2], Y[2] + X[2]]]),
      [`${LNG('एकूण खर्च', 'money spent')}: ₹ ${X[2]} : ₹ ${Y[2]}`, `= ${rt(X[2], Y[2])}`]); }, 1];
  const RATIO_F = [
    ['गुणोत्तराला एकक नसते|a ratio has no unit', true, 'ते दोन संख्यांची तुलना आहे|it compares two numbers'],
    ['गुणोत्तराची तुलना करताना दोन्ही राशी एकाच एककात हव्यात|both quantities must be in the same unit before taking a ratio', true, '1 मी : 50 सेमी = 100 : 50 = 2 : 1|1 m : 50 cm = 100 : 50 = 2 : 1'],
    ['दोन्ही पदांना एकाच संख्येने गुणल्यास गुणोत्तर बदलत नाही|multiplying both terms by the same number does not change a ratio', true, '2 : 3 = 4 : 6|2 : 3 = 4 : 6'],
    ['a : b = c : d असेल तर a × d = b × c|if a : b = c : d then a × d = b × c', true, 'बाह्य पदे × = मधली पदे ×|extremes × = means ×'],
    ['12 : 18 चे सोपे रूप 2 : 3 आहे|the simplest form of 12 : 18 is 2 : 3', true, '÷ 6'],
    ['₹ 1 : 50 पैसे = 2 : 1|₹ 1 : 50 paise = 2 : 1', true, '100 : 50'],
    ['2 : 3 व 3 : 2 ही गुणोत्तरे सारखीच आहेत|the ratios 2 : 3 and 3 : 2 are the same', false, 'क्रम बदलला की गुणोत्तर बदलते|changing the order changes the ratio'],
    ['दोन्ही पदांत तीच संख्या मिळवल्यास गुणोत्तर बदलत नाही|adding the same number to both terms keeps the ratio', false, '1 : 2 → (1 + 1) : (2 + 1) = 2 : 3|1 : 2 → (1 + 1) : (2 + 1) = 2 : 3'],
    ['₹ 1 : 50 पैसे = 1 : 50|₹ 1 : 50 paise = 1 : 50', false, '₹ 1 = 100 पैसे → 2 : 1|₹ 1 = 100 paise → 2 : 1'],
    ['3, 4, 6, 9 या संख्या प्रमाणात आहेत|3, 4, 6, 9 are in proportion', false, '3 × 9 = 27, 4 × 6 = 24|3 × 9 = 27, 4 × 6 = 24'],
    ['1 तास : 30 मिनिटे = 1 : 30|1 hour : 30 minutes = 1 : 30', false, '60 : 30 = 2 : 1|60 : 30 = 2 : 1'],
    ['15 : 25 चे सोपे रूप 5 : 3 आहे|the simplest form of 15 : 25 is 5 : 3', false, '15 : 25 = 3 : 5|15 : 25 = 3 : 5'],
  ];
  K.a6_ratioStmt = ['गुणोत्तर व प्रमाण: विधाने|Ratio and proportion: statements', (R, L) => {
    const v = R.ri(0, 2), T = RATIO_F.filter(x => x[1]), F2 = RATIO_F.filter(x => !x[1]), head = 'गुणोत्तर व प्रमाण यांबाबत|About ratio and proportion:';
    if (v === 0) { const a = R.pick(RATIO_F), b = R.pick(RATIO_F.filter(x => x !== a)); return stmt2(R, head, a, b); }
    return pick4(R, head, T, F2, v === 2); }, 1];

  /* ── 9. a6m_unit एकमान पद्धत ── */
  const BOYS = [NAMES[0], NAMES[2], NAMES[4], NAMES[6], NAMES[8]];   // sentences with "तो / त्याला / he"
  K.a6_unitDirect = ['एकमान: एकाची किंमत, कमाई, बिल, वाटणी|Unitary: cost of one, earnings, bill, sharing', (R, L) => {
    const v = R.ri(0, 3), p = R.pick(BOYS);
    if (v === 0) { const u = R.pick([45, 60, 75, 80, 120, 150, 180, 250]), n = R.ri(3, 9), m = R.ri(10, 25), X = u * n, job = R.pick([['गाड्या धुतो', 'गाड्या धुण्याचे', 'washes', 'cars'], ['सायकली दुरुस्त करतो', 'सायकली दुरुस्त करण्याचे', 'mends', 'bicycles'], ['खुर्च्या रंगवतो', 'खुर्च्या रंगवण्याचे', 'paints', 'chairs']]);
      return G(R, `${nm(p)} ${n} ${job[0]} तेव्हा त्याला ${RS(X)} मिळतात. ${m} ${job[1]} त्याला किती रुपये मिळतील?`, `${nm(p)} earns ${RS(X)} when he ${job[2]} ${n} ${job[3]}. How much will he earn for ${m} ${job[3]}?`, RS(u * m), [u * m + u, X + (m - n), u * (m - 1), X * m].map(RS),
        [`पद्धत 1: एकाचे ${IN(X)} ÷ ${n} = ${u}|Method 1: for one, ${IN(X)} ÷ ${n} = ${u}`, `${m} × ${u} = ${IN(u * m)}`, '⚡ आधी एक, मग अनेक — हीच एकमान पद्धत|⚡ first one, then many — that is the unitary method']); }
    if (v === 1) { const it = R.shuffle([['तांदूळ', 'rice', 'किलो', 'kg', [42, 48, 55, 60, 65]], ['तेल', 'oil', 'लीटर', 'litres', [120, 140, 150, 165, 180]], ['साबण', 'soap', 'नग', 'bars', [25, 30, 35, 40, 45]], ['साखर', 'sugar', 'किलो', 'kg', [40, 44, 46, 48]], ['डाळ', 'dal', 'किलो', 'kg', [90, 110, 120, 130]]]).slice(0, 3).map(x => [x, R.ri(2, 6), R.pick(x[4])]);
      const tot = it.reduce((s, [, q, r]) => s + q * r, 0), lines = it.map(([x, q, r]) => LNG(`${x[0]} ${q} ${x[2]}, दर ₹ ${r}`, `${x[1]}: ${q} ${x[3]} at ₹ ${r}`));
      return G(R, `${nm(p)}ने दुकानातून घेतलेले सामान:\n${lines.join('\n')}\nएकूण बिल किती झाले?`, `${nm(p)} bought:\n${lines.join('\n')}\nWhat is the total bill?`, RS(tot), [tot + 10, tot - 10, it.reduce((s, [, q, r]) => s + r, 0) * 2, tot - it[2][1] * it[2][2]].map(RS),
        [...it.map(([x, q, r]) => `${LNG(x[0], x[1])}: ${q} × ${r} = ${q * r}`), `${LNG('एकूण', 'total')} ${it.map(([, q, r]) => q * r).join(' + ')} = ${IN(tot)}`]); }
    if (v === 2) { const k = R.ri(4, 12), e = R.ri(5, 15), left = R.ri(0, k - 1), N = k * e + left, askLeft = left > 0 && R.r() < 0.5, it = R.pick([['लाडू', 'laddoos'], ['चॉकलेट', 'chocolates'], ['पेन्सिली', 'pencils'], ['वह्या', 'notebooks']]);
      if (askLeft) return G(R, `${N} ${it[0]} ${k} मुलांना सारखे वाटले. प्रत्येकाला जास्तीत जास्त सारखे दिल्यावर किती ${it[0]} उरतील?`, `${N} ${it[1]} are shared equally among ${k} children, as many as possible to each. How many are left over?`, left, [e, left + 1, k - left, e + 1].filter(z => z !== left),
        [`${N} ÷ ${k} = ${e}, ${LNG('बाकी', 'remainder')} ${left}`, `${LNG('तपासणी', 'check')}: ${k} × ${e} + ${left} = ${N}`]);
      return G(R, `${k * e} ${it[0]} ${k} मुलांना सारखे वाटले. प्रत्येकाला किती ${it[0]} मिळाले?`, `${k * e} ${it[1]} are shared equally among ${k} children. How many does each get?`, e, [e + 1, e - 1, k, k * e - k],
        [`${k * e} ÷ ${k} = ${e}`]); }
    const u = R.pick([35, 40, 45, 60, 75, 90, 120, 150, 250, 350]), a = R.ri(3, 9), b = R.ri(10, 30), X = u * a, Y = u * b, it = R.pick([['पिशव्या', 'bags'], ['पुस्तके', 'books'], ['डबे', 'boxes']]);
    return G(R, `${a} ${it[0]} ${RS(X)} ला मिळतात. ${RS(Y)} मध्ये अशा किती ${it[0]} मिळतील?`, `${a} ${it[1]} cost ${RS(X)}. How many such ${it[1]} can be bought for ${RS(Y)}?`, b, [b + 1, b - 1, Math.round(Y / a), a + b].filter(z => z !== b),
      [`${LNG('एकाची किंमत', 'cost of one')} ${IN(X)} ÷ ${a} = ${u}`, `${IN(Y)} ÷ ${u} = ${b}`]); }, 3];
  K.a6_invUnit = ['व्यस्त प्रमाण: माणसे-दिवस, बादल्या, अन्नसाठा|Inverse proportion: men and days, buckets, food store', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 0) { for (let t = 0; t < 40; t++) { const m = R.ri(4, 30), d = R.ri(4, 30), W = m * d, m2 = R.ri(3, 40); if (m2 === m || W % m2) continue; const d2 = W / m2;
        return G(R, `${m} कामगार एक भिंत ${d} दिवसांत बांधतात. तीच भिंत ${m2} कामगार किती दिवसांत बांधतील?`, `${m} workers build a wall in ${d} days. In how many days will ${m2} workers build the same wall?`, LNG(`${d2} दिवस`, `${d2} days`), [isN(d * m2 / m) ? d * m2 / m : d2 + 2, d + m - m2 > 0 ? d + m - m2 : d2 + 3, d2 + 1, d2 - 1].filter(z => z > 0 && z !== d2).map(z => LNG(`${z} दिवस`, `${z} days`)),
          [`पद्धत 1: एकूण काम = ${m} × ${d} = ${W} ${LNG('कामगार-दिवस', 'worker-days')}|Method 1: whole job = ${m} × ${d} = ${W} worker-days`, `${W} ÷ ${m2} = ${d2}`, `पद्धत 2: कामगार ${m2 > m ? 'वाढले → दिवस कमी' : 'कमी झाले → दिवस जास्त'}; ${d} × ${m}/${m2} = ${d2}|Method 2: ${m2 > m ? 'more workers → fewer days' : 'fewer workers → more days'}; ${d} × ${m}/${m2} = ${d2}`, '⚡ व्यस्त प्रमाण: एक वाढले की दुसरे कमी होते, गुणाकार तसाच राहतो|⚡ inverse proportion: one goes up, the other goes down, the product stays']); }
      return null; }
    if (v === 1) { const c = R.pick([5, 6, 8, 10, 12, 15]), k = R.pick([2, 3, 4]), n = k * R.ri(4, 20), more = R.r() < 0.6, n2 = more ? n / k : n * k, c2 = more ? c * k : c / k; if (!isN(c2) && more === false) return null;
      const kw = LNG(k === 2 ? 'दुप्पट' : k === 3 ? 'तिप्पट' : 'चौपट', k === 2 ? 'twice' : k === 3 ? 'three times' : 'four times'), kf = LNG(k === 2 ? 'निम्मी' : `1/${k}`, k === 2 ? 'half' : `1/${k}`);
      return G(R, `एक टाकी ${c} लीटरच्या ${n} बादल्यांनी भरते. बादलीची क्षमता ${more ? kw : kf} केली, तर टाकी भरायला किती बादल्या लागतील?`, `A tank is filled by ${n} buckets of ${c} litres each. If the bucket holds ${more ? kw : kf} as much, how many buckets will fill the tank?`, n2, [more ? n * k : n / k, n + k, n2 + 1, n - k].filter(z => isN(z) && z !== n2),
        [`${LNG('टाकी', 'tank')} = ${n} × ${c} = ${n * c} ${LNG('लीटर', 'litres')}`, `${LNG('नवी बादली', 'new bucket')} ${D(c2)} ${LNG('लीटर', 'litres')} → ${n * c} ÷ ${D(c2)} = ${n2}`, '⚡ बादली मोठी → बादल्या कमी (व्यस्त प्रमाण)|⚡ bigger bucket → fewer buckets (inverse)']); }
    for (let t = 0; t < 40; t++) { const m = R.ri(10, 60), d = R.ri(10, 40), p = R.ri(2, 40), F = m * d; if (F % (m + p)) continue; const d2 = F / (m + p);
      return G(R, `एका वसतिगृहात ${m} मुलांना ${d} दिवस पुरेल एवढे अन्न आहे. आणखी ${p} मुले आली, तर ते अन्न किती दिवस पुरेल?`, `A hostel has food for ${m} children for ${d} days. If ${p} more children come, how many days will the food last?`, LNG(`${d2} दिवस`, `${d2} days`), [d - p > 0 ? d - p : d + p, d2 + 2, d2 - 1, isN(d * (m + p) / m) ? d * (m + p) / m : d2 + 4].filter(z => z > 0 && z !== d2).map(z => LNG(`${z} दिवस`, `${z} days`)),
        [`${LNG('अन्न', 'food')} = ${m} × ${d} = ${F} ${LNG('मूल-दिवस', 'child-days')}`, `${LNG('आता मुले', 'children now')} ${m} + ${p} = ${m + p} → ${F} ÷ ${m + p} = ${d2}`]); }
    return null; }, 2];
  K.a6_equiv = ['समतुल्य किंमत: इतक्या शेळ्या = इतक्या गायी|Equal value: so many goats cost as much as so many cows', (R, L) => {
    // [first: gen. plural, nom. plural, "one … costs"], [second: gen. plural, nom. plural, "one … costs"], English
    const EQV = [['शेळ्यांची', 'शेळ्या', 'एका शेळीची', 'गायींच्या', 'गायी', 'एका गायीची', 'goats', 'goat', 'cows', 'cow'], ['खुर्च्यांची', 'खुर्च्या', 'एका खुर्चीची', 'टेबलांच्या', 'टेबले', 'एका टेबलाची', 'chairs', 'chair', 'tables', 'table'],
      ['पेन्सिलींची', 'पेन्सिली', 'एका पेन्सिलीची', 'पेनांच्या', 'पेन', 'एका पेनाची', 'pencils', 'pencil', 'pens', 'pen'], ['मेंढ्यांची', 'मेंढ्या', 'एका मेंढीची', 'म्हशींच्या', 'म्हशी', 'एका म्हशीची', 'sheep', 'sheep', 'buffaloes', 'buffalo']];
    for (let t = 0; t < 40; t++) { const e = R.pick(EQV), a = R.ri(5, 24), b = R.ri(3, a - 1); if (gcd(a, b) === 1 && R.r() < 0.5) continue; const g = gcd(a, b), tt = R.pick([100, 200, 250, 300, 400, 500, 750, 1000]), X = (a / g) * tt, Y = (b / g) * tt;   // one of the second costs X, one of the first Y
      const head = LNG(`${a} ${e[0]} किंमत ${b} ${e[3]} किमतीएवढी आहे. ${e[5]} किंमत ${RS(X)} आहे.`, `${a} ${e[6]} cost as much as ${b} ${e[8]}. One ${e[9]} costs ${RS(X)}.`);
      if (R.r() < 0.6) return G(R, `${head} तर ${e[2]} किंमत किती?`, `${head} What does one ${e[7]} cost?`, RS(Y), [X * a / b, X - Y, Y + tt, X * b].filter(isN).map(RS),
        [`पद्धत 1: ${b} ${e[4]} = ${b} × ${IN(X)} = ${IN(b * X)} = ${a} ${e[1]}|Method 1: ${b} ${e[8]} = ${b} × ${IN(X)} = ${IN(b * X)} = ${a} ${e[6]}`, `${IN(b * X)} ÷ ${a} = ${IN(Y)}`, `पद्धत 2: संख्या ${a} : ${b} = ${a / g} : ${b / g}, म्हणून एकाची किंमत उलट ${b / g} : ${a / g} → ${IN(X)} × ${b / g}/${a / g} = ${IN(Y)}|Method 2: numbers ${a} : ${b} = ${a / g} : ${b / g}, so the price of one goes the other way, ${b / g} : ${a / g} → ${IN(X)} × ${b / g}/${a / g} = ${IN(Y)}`]);
      const n1 = R.ri(2, 9), n2 = R.ri(2, 9), T2 = n1 * Y + n2 * X;
      return G(R, `${head} तर ${n1} ${e[1]} व ${n2} ${e[4]} यांची एकूण किंमत किती?`, `${head} What do ${n1} ${e[6]} and ${n2} ${e[8]} cost together?`, RS(T2), [(n1 + n2) * X, (n1 + n2) * Y, n1 * X + n2 * Y, T2 + tt].map(RS),
        [`${e[2]} किंमत = ${b} × ${IN(X)} ÷ ${a} = ${IN(Y)}|one ${e[7]} = ${b} × ${IN(X)} ÷ ${a} = ${IN(Y)}`, `${n1} × ${IN(Y)} + ${n2} × ${IN(X)} = ${IN(T2)}`]); }
    return null; }, 1];
  K.a6_ceil = ['किती खोकी / बस लागतील (वर पूर्णांक), किती घेता येतील (खाली)|How many boxes or buses are needed (round up), how many can be bought (round down)', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 0) { for (let t = 0; t < 30; t++) { const c = R.pick([12, 15, 18, 20, 24, 25, 30, 36]), N = R.ri(100, 900); if (N % c === 0) continue; const a = Math.ceil(N / c), it = R.pick([['दुधाची पाकिटे', 'milk packets'], ['रसाचे टेट्रा पॅक', 'juice tetra packs'], ['अंडी', 'eggs']]);
        return G(R, `एका खोक्यात ${c} ${it[0]} बसतात. ${N} ${it[0]} भरण्यासाठी कमीत कमी किती खोकी लागतील?`, `A carton holds ${c} ${it[1]}. At least how many cartons are needed to pack ${N} ${it[1]}?`, a, [a - 1, a + 1, N % c, c].filter(z => z > 0 && z !== a),
          [`${N} ÷ ${c} = ${a - 1}, ${LNG('बाकी', 'remainder')} ${N % c}`, `${LNG('उरलेल्या', 'the')} ${N % c} ${LNG('साठी आणखी एक खोके', 'left over need one more carton')} → ${a}`, '⚡ "लागतील" → बाकी उरली तर एक जास्त|⚡ "needed" → any remainder means one more']); }
      return null; }
    if (v === 1) { for (let t = 0; t < 30; t++) { const c = R.pick([30, 35, 40, 45, 48, 50, 52, 60]), N = R.ri(150, 600); if (N % c === 0) continue; const a = Math.ceil(N / c);
        return G(R, `सहलीला ${N} विद्यार्थी जाणार आहेत. एका बसमध्ये ${c} विद्यार्थी बसतात. कमीत कमी किती बस लागतील?`, `${N} pupils are going on a trip. A bus seats ${c}. At least how many buses are needed?`, a, [a - 1, a + 1, N % c, a + 2].filter(z => z > 0 && z !== a),
          [`${N} ÷ ${c} = ${a - 1}, ${LNG('बाकी', 'remainder')} ${N % c}`, LNG(`उरलेल्या ${N % c} विद्यार्थ्यांसाठी आणखी एक बस → ${a}`, `the ${N % c} left over need one more bus → ${a}`)]); }
      return null; }
    for (let t = 0; t < 30; t++) { const p = R.pick([3, 4, 6, 7, 8, 9, 12, 15]), M = R.pick([50, 100, 150, 200, 250, 500]); if (M % p === 0) continue; const a = Math.floor(M / p), askLeft = R.r() < 0.4, it = R.pick([['लिफाफे', 'एका लिफाफ्याची', 'envelopes'], ['पोस्टकार्ड', 'एका पोस्टकार्डाची', 'postcards'], ['पेन्सिली', 'एका पेन्सिलीची', 'pencils']]);
      if (askLeft) return G(R, `${it[1]} किंमत ₹ ${p} आहे. ₹ ${M} मध्ये जास्तीत जास्त ${it[0]} घेतल्यावर किती रुपये उरतील?`, `One of the ${it[2]} costs ₹ ${p}. After buying as many as possible with ₹ ${M}, how much money is left?`, `₹ ${M % p}`, [`₹ ${p - M % p}`, `₹ ${a}`, `₹ ${(M % p) + 1}`, `₹ ${p}`],
        [`${M} ÷ ${p} = ${a}, ${LNG('बाकी', 'remainder')} ${M % p}`, LNG(`उरलेले ₹ ${M % p}`, `₹ ${M % p} is left`)]);
      return G(R, `${it[1]} किंमत ₹ ${p} आहे. ₹ ${M} मध्ये जास्तीत जास्त किती ${it[0]} घेता येतील?`, `One of the ${it[2]} costs ₹ ${p}. At most how many can be bought with ₹ ${M}?`, a, [a + 1, a - 1, M % p, Math.round(M / p) === a ? a + 2 : Math.round(M / p)].filter(z => z > 0 && z !== a),
        [`${M} ÷ ${p} = ${a}, ${LNG('बाकी', 'remainder')} ${M % p}`, '⚡ "जास्तीत जास्त किती घेता येतील" → बाकी सोडून द्या (खाली)|⚡ "at most how many can be bought" → drop the remainder (round down)']); }
    return null; }, 2];
  K.a6_dozen = ['डझन व नग: डझनाच्या दरावरून नगांची किंमत|Dozens and pieces: cost of pieces from the dozen rate', (R, L) => {
    const v = R.ri(0, 2), it = R.pick([['संत्री', 'संत्र्यांची', 'oranges'], ['केळी', 'केळ्यांची', 'bananas'], ['अंडी', 'अंड्यांची', 'eggs'], ['पेन्सिली', 'पेन्सिलींची', 'pencils']]), Cap = x => x.replace(/^./, c => c.toUpperCase());
    if (v === 0) { const u = R.pick([3, 4, 5, 6, 7, 8, 9, 10, 12, 15]), X = 12 * u, n = R.pick([5, 7, 8, 9, 15, 18, 20, 30]);
      return G(R, `${it[0]} ₹ ${X} ला एक डझन मिळतात. ${n} ${it[1]} किंमत किती?`, `${Cap(it[2])} cost ₹ ${X} a dozen. What do ${n} ${it[2]} cost?`, RS(u * n), [X * n, u * n + u, Math.round(X / 10 * n), X - n].filter(isN).map(RS),
        [`1 ${LNG('डझन', 'dozen')} = 12 → ${LNG('एकाची किंमत', 'one costs')} ${X} ÷ 12 = ${u}`, `${n} × ${u} = ${u * n}`, `पद्धत 2: ${n} = ${n >= 12 ? `12 + ${n - 12}` : `${n}/12 डझन`} → ${X} × ${n}/12 = ${u * n}|Method 2: ${n} = ${n >= 12 ? `12 + ${n - 12}` : `${n}/12 dozen`} → ${X} × ${n}/12 = ${u * n}`]); }
    if (v === 1) { const u = R.pick([2, 3, 4, 5, 6, 8, 10, 12]), k = R.ri(2, 6);
      return G(R, `एका नगाची किंमत ₹ ${u} आहे. ${k} डझन ${it[1]} किंमत किती?`, `One of the ${it[2]} costs ₹ ${u}. What do ${k} dozen ${it[2]} cost?`, RS(12 * k * u), [10 * k * u, k * u, 12 * k * u + 12, 12 * u + k].map(RS),
        [`${k} ${LNG('डझन', 'dozen')} = ${k} × 12 = ${12 * k} ${LNG('नग', 'pieces')}`, `${12 * k} × ${u} = ${12 * k * u}`]); }
    const k = R.ri(3, 10), br = R.ri(3, 11), left = 12 * k - br, who = R.pick(NAMES);
    return G(R, `${who[0]}ने ${k} डझन अंडी आणली. वाटेत ${br} अंडी फुटली. किती अंडी शिल्लक राहिली?`, `${who[1]} bought ${k} dozen eggs. ${br} broke on the way. How many eggs are left?`, left, [10 * k - br, 12 * k + br, left + 12, k * 12 - br - 1].filter(z => z > 0 && z !== left),
      [`${k} × 12 = ${12 * k}`, `${12 * k} − ${br} = ${left}`]); }, 2];
  K.a6_unitTwo = ['दोन वस्तूंची एकत्र किंमत → दुसरीची किंमत|Total for two kinds → the price of the other', (R, L) => {
    for (let t = 0; t < 40; t++) { const a = R.ri(8, 40), b = R.ri(3, 30), p = R.ri(2, 8), q = R.ri(2, 8); if (a === b) continue; const T2 = p * a + q * b, it = R.pick([['पेन', 'पेन्सिली', 'एका पेन्सिलीची', 'pens', 'pencils', 'pencil', 'एक पेन'], ['वह्या', 'खोडरबर', 'एका खोडरबरची', 'notebooks', 'erasers', 'eraser', 'एक वही'], ['आंबे', 'चिकू', 'एका चिकूची', 'mangoes', 'sapotas', 'sapota', 'एक आंबा']]);
      return G(R, `${p} ${it[0]} व ${q} ${it[1]} यांची एकूण किंमत ₹ ${T2} आहे. ${it[6]} ₹ ${a} ला असेल, तर ${it[2]} किंमत किती?`, `${p} ${it[3]} and ${q} ${it[4]} cost ₹ ${T2} in all. If one of the ${it[3]} costs ₹ ${a}, what does one ${it[5]} cost?`, `₹ ${b}`, [b + 1, b - 1, b + 2, isN((T2 - a) / q) ? (T2 - a) / q : b + 3, Math.round(T2 / (p + q))].filter(z => z > 0 && z !== b).map(z => `₹ ${z}`),
        [`${p} × ${a} = ${p * a}`, `${T2} − ${p * a} = ${T2 - p * a}`, `${T2 - p * a} ÷ ${q} = ${b}`, LNG(`⚡ तपासणी: ${p} × ${a} + ${q} × ${b} = ${T2}`, `⚡ check: ${p} × ${a} + ${q} × ${b} = ${T2}`)]); }
    return null; }, 1];
  K.a6_unitDouble = ['दोन टप्प्यांचे एकमान: माणसे व दिवस दोन्ही बदलतात|Two-step unitary: both people and days change', (R, L) => {
    const u = R.pick([150, 200, 250, 300, 350, 400, 450, 500]), m = R.ri(3, 12), d = R.ri(3, 9), m2 = R.ri(2, 15), d2 = R.ri(2, 10); if (m2 === m && d2 === d) return null;
    const X = u * m * d, A = u * m2 * d2;
    return G(R, `${m} मजूर ${d} दिवसांत मिळून ${RS(X)} कमावतात. त्याच दराने ${m2} मजूर ${d2} दिवसांत किती कमावतील?`, `${m} labourers together earn ${RS(X)} in ${d} days. At the same rate, how much will ${m2} labourers earn in ${d2} days?`, RS(A), [u * m2 * d, u * m * d2, A + u, isN(X / m * m2) && X / m * m2 !== A ? X / m * m2 : A * 2].map(RS),
      [`पद्धत 1: एका मजुराची एका दिवसाची कमाई ${IN(X)} ÷ (${m} × ${d}) = ${u}|Method 1: one labourer for one day earns ${IN(X)} ÷ (${m} × ${d}) = ${u}`, `${m2} × ${d2} × ${u} = ${IN(A)}`, `पद्धत 2: ${IN(X)} × ${m2}/${m} × ${d2}/${d} = ${IN(A)}|Method 2: ${IN(X)} × ${m2}/${m} × ${d2}/${d} = ${IN(A)}`]); }, 1];
  const UNIT_F = [
    ['वस्तू जास्त घेतल्या की एकूण किंमत वाढते (सम प्रमाण)|buying more items costs more (direct proportion)', true, 'उदा. 2 पेन ₹ 20, 4 पेन ₹ 40|e.g. 2 pens ₹ 20, 4 pens ₹ 40'],
    ['कामगार वाढवले की तेच काम कमी दिवसांत होते (व्यस्त प्रमाण)|more workers finish the same job in fewer days (inverse proportion)', true, 'कामगार × दिवस तसाच राहतो|workers × days stays the same'],
    ['वेग वाढवला की तेच अंतर कमी वेळेत कापले जाते|a higher speed covers the same distance in less time', true, 'वेग × वेळ = अंतर|speed × time = distance'],
    ['एकमान पद्धतीत आधी एका वस्तूची किंमत काढतात|in the unitary method we first find the value of one', true, 'म्हणूनच "एक-मान"|that is why it is "unitary"'],
    ['1 डझन = 12 नग|1 dozen = 12 pieces', true, '12'],
    ['कामगार दुप्पट केले की काम करायला दुप्पट दिवस लागतात|doubling the workers doubles the days', false, 'दिवस निम्मे होतात|the days become half'],
    ['बादलीची क्षमता वाढवली की टाकी भरायला जास्त बादल्या लागतात|a bigger bucket needs more buckets to fill a tank', false, 'कमी बादल्या लागतात|fewer buckets are needed'],
    ['1 डझन = 10 नग|1 dozen = 10 pieces', false, '1 डझन = 12|1 dozen = 12'],
    ['वेग निम्मा केला तर तेच अंतर निम्म्या वेळेत कापले जाते|halving the speed halves the time', false, 'वेळ दुप्पट होते|the time doubles'],
    ['माणसे व दिवस हे सम प्रमाणात असतात|men and days for one job are in direct proportion', false, 'व्यस्त प्रमाण|inverse proportion'],
  ];
  K.a6_unitStmt = ['सम व व्यस्त प्रमाण: विधाने|Direct and inverse proportion: statements', (R, L) => {
    const v = R.ri(0, 2), head = 'एकमान पद्धतीबाबत|About the unitary method:';
    if (v === 0) { const a = R.pick(UNIT_F), b = R.pick(UNIT_F.filter(x => x !== a)); return stmt2(R, head, a, b); }
    return pick4(R, head, UNIT_F.filter(x => x[1]), UNIT_F.filter(x => !x[1]), v === 2); }, 1];

  /* ── 10. a6m_pct शेकडेवारी ── */
  const pctBase = p => 100 / gcd(p, 100);
  K.a6_pctOf = ['शेकडेवारी: x% म्हणजे n → संख्या / y%|Percentage: x% is n → the number or y%', (R, L) => {
    const v = R.ri(0, 3);
    if (v === 0) { const p = R.pick([5, 10, 15, 20, 25, 30, 40, 45, 60, 75, 80]), N = pctBase(p) * R.ri(2, 30), n = N * p / 100; if (N > 2000) return null;
      return G(R, `एका संख्येचे ${p}% म्हणजे ${n}. तर ती संख्या कोणती?`, `${p}% of a number is ${n}. What is the number?`, N, [n * p / 100, n + p, N * 2, N / 2, n * 100 / (100 - p)].filter(z => isN(z) && z !== N),
        [`पद्धत 1: ${p}% = ${n} → 1% = ${D(n / p)} → 100% = ${N}|Method 1: ${p}% = ${n} → 1% = ${D(n / p)} → 100% = ${N}`, `पद्धत 2: ${n} × 100 ÷ ${p} = ${N}|Method 2: ${n} × 100 ÷ ${p} = ${N}`, `⚡ तपासणी: उत्तराचे ${p}% = ${n}|⚡ check: ${p}% of the answer must be ${n}`]); }
    if (v === 1) { for (let t = 0; t < 40; t++) { const p = R.pick([12, 15, 18, 24, 36, 46, 48, 64, 72, 35]), q = R.pick([125, 150, 170, 180, 200, 250, 120, 75]), base = lcm(pctBase(p), pctBase(q)), N = base * R.ri(1, Math.max(1, Math.floor(1500 / base))); if (N > 1500 || N < 20) continue; const n = N * p / 100, a = N * q / 100;
        return G(R, `एका संख्येचे ${p}% म्हणजे ${D(n)} असेल, तर त्या संख्येचे ${q}% किती?`, `If ${p}% of a number is ${D(n)}, what is ${q}% of the number?`, D(a), [N, D(n * q / 100), D(a + n), D(N * (q - p) / 100)].filter(z => String(z) !== D(a)),
          [`${LNG('संख्या', 'number')} = ${D(n)} × 100 ÷ ${p} = ${N}`, `${q}% ${LNG('चे', 'of')} ${N} = ${N} × ${q} ÷ 100 = ${D(a)}`, `पद्धत 2: ${D(n)} × ${q}/${p} = ${D(a)}|Method 2: ${D(n)} × ${q}/${p} = ${D(a)}`]); }
      return null; }
    if (v === 2) { const p = R.pick([5, 8, 12, 15, 25, 35, 40, 64, 75, 120, 150]), N = pctBase(p) * R.ri(2, 40), a = N * p / 100; if (N > 3000) return null;
      return G(R, `${IN(N)} चे ${p}% किती?`, `What is ${p}% of ${IN(N)}?`, IN(a), [IN(a * 10), IN(N - a), IN(a + p), IN(Math.round(N / p))].filter(z => z !== IN(a)),
        [`${IN(N)} × ${p} ÷ 100 = ${IN(a)}`, `पद्धत 2: 1% = ${D(N / 100)} → × ${p} = ${IN(a)}|Method 2: 1% = ${D(N / 100)} → × ${p} = ${IN(a)}`]); }
    const p = R.pick([5, 10, 12, 15, 20, 25, 30, 40, 45, 60, 75, 80]), b = pctBase(p) * R.ri(2, 20), a = b * p / 100;
    return G(R, `${a} ही संख्या ${b} च्या किती टक्के आहे?`, `${a} is what per cent of ${b}?`, `${p}%`, [...(cl(b / a * 100) ? [`${D(b / a * 100)}%`] : []), `${100 - p}%`, `${p + 5}%`, `${D(a / 10)}%`, `${p * 2}%`].filter(z => z !== `${p}%`),
      [`(${a} ÷ ${b}) × 100 = ${p}%`, '⚡ "कशाच्या किती टक्के" — "च्या" नंतरची संख्या खाली (छेदात)|⚡ "what per cent of X" — X goes below (in the denominator)']); }, 3];
  K.a6_pctRel = ['शेकडेवारी: x% of y = y% of x, समान टक्के|Percentage: x% of y = y% of x, equal percentages', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 0) { for (let t = 0; t < 40; t++) { const p = R.pick([10, 15, 20, 25, 30, 40, 50, 60, 75]), a = R.pick([20, 40, 60, 80, 120, 150, 200]), q = R.pick([5, 10, 12, 15, 20, 25, 30, 40, 60, 75]); if (p === q) continue; const x = p * a / q, v1 = D(p * a / 100); if (!isN(x) || x > 1000) continue;
        return G(R, `${a} चे ${p}% = ? चे ${q}% — रिकाम्या जागी कोणती संख्या?`, `${p}% of ${a} = ${q}% of ? What is the missing number?`, x, [q * a / p, p * a / 100, x + q, a, x * 2].filter(z => isN(z) && z !== x),
          [`${a} चे ${p}% = ${v1}|${p}% of ${a} = ${v1}`, `? चे ${q}% = ${v1} → ? = ${v1} × 100 ÷ ${q} = ${x}|${q}% of ? = ${v1} → ? = ${v1} × 100 ÷ ${q} = ${x}`, `पद्धत 2: ${p} × ${a} = ${q} × ? → ? = ${p * a} ÷ ${q} = ${x}|Method 2: ${p} × ${a} = ${q} × ? → ? = ${p * a} ÷ ${q} = ${x}`]); }
      return null; }
    if (v === 1) { const x = R.pick([4, 8, 12, 16, 20, 24, 25, 30, 40, 50, 60, 75]), y = R.pick([25, 50, 75, 20, 40, 60, 80]); if (x === y) return null; const n = D(x * y / 100);
      return G(R, `${y} चे ${x}% = ${n}. तर ${x} चे ${y}% किती?`, `${x}% of ${y} is ${n}. What is ${y}% of ${x}?`, n, [D(x * y / 10), D(+n * 2), D(Math.abs(y - x)), D(+n + 1)].filter(z => z !== n),
        [`${y} × ${x} ÷ 100 = ${x} × ${y} ÷ 100 = ${n}`, '⚡ x चे y% = y चे x% — नेहमी|⚡ y% of x = x% of y — always', 'उदा. 50 चे 8% = 8 चे 50% = 4|e.g. 8% of 50 = 50% of 8 = 4']); }
    const opts = ['x = z', 'x = y', 'y = z', 'x = 2z'];
    return q4(R, LNG('जर y चे x% = z चे y% असेल (x, y, z शून्य नाहीत), तर खालीलपैकी काय नक्की खरे?', 'If x% of y = y% of z (x, y, z not zero), which must be true?'), opts[0], opts.slice(1),
      ['x × y ÷ 100 = y × z ÷ 100', LNG('दोन्ही बाजूंना y ने भागा → x = z', 'divide both sides by y → x = z')]); }, 1];
  K.a6_pctChange = ['टक्केवारी वाढ व घट|Percentage increase and decrease', (R, L) => {
    // [मराठी subject, "झाली/झाले", "आहे/आहेत", "ती/ते", the new …, English]
    const v = R.ri(0, 2), it = R.pick([['सायकलची किंमत (₹)', 'झाली', 'आहे', 'ती', 'नवी किंमत', 'the price of a bicycle (₹)', 2000], ['एका पुस्तकाची किंमत (₹)', 'झाली', 'आहे', 'ती', 'नवी किंमत', 'the price of a book (₹)', 80], ['गावाची लोकसंख्या', 'झाली', 'आहे', 'ती', 'नवी लोकसंख्या', 'the population of a village', 1000], ['शाळेतील विद्यार्थी', 'झाले', 'आहेत', 'ते', 'नवी संख्या', 'the number of pupils in a school', 200]]);
    const Cap = x => x.replace(/^./, c => c.toUpperCase());
    for (let t = 0; t < 40; t++) { const r = R.pick([5, 10, 12, 15, 20, 25, 30, 40, 50]), a = pctBase(r) * R.ri(2, 400); if (a > 9000 || a < it[6] || a > it[6] * 6) continue; const up = v !== 1, b = up ? a * (100 + r) / 100 : a * (100 - r) / 100;
      if (v <= 1) return G(R, `${it[0]} ${IN(a)} वरून ${IN(b)} ${it[1]}. ही ${up ? 'वाढ' : 'घट'} किती टक्के?`, `${Cap(it[5])} went ${up ? 'up' : 'down'} from ${IN(a)} to ${IN(b)}. What is the per cent ${up ? 'increase' : 'decrease'}?`, `${r}%`, [`${D(+(Math.abs(b - a) / b * 100).toFixed(2))}%`, `${D(Math.abs(b - a))}%`, `${r + 5}%`, `${r * 2}%`].filter(z => z !== `${r}%`),
        [up ? `वाढ = ${IN(b)} − ${IN(a)} = ${IN(b - a)}|increase = ${IN(b)} − ${IN(a)} = ${IN(b - a)}` : `घट = ${IN(a)} − ${IN(b)} = ${IN(a - b)}|decrease = ${IN(a)} − ${IN(b)} = ${IN(a - b)}`, `(${IN(Math.abs(b - a))} ÷ ${IN(a)}) × 100 = ${r}%`, '⚡ टक्के नेहमी जुन्या (आधीच्या) संख्येवर|⚡ the per cent is always on the old (first) value']);
      const down = R.r() < 0.4, c = down ? a * (100 - r) / 100 : b, ch = a * r / 100;
      return G(R, `${it[0]} ${IN(a)} ${it[2]}. ${it[3]} ${r}% ${down ? 'कमी' : 'जास्त'} ${it[1]}, तर ${it[4]} किती?`, `${Cap(it[5])} is ${IN(a)}. If it goes ${down ? 'down' : 'up'} by ${r}%, what is the new value?`, IN(c), [IN(down ? b : a * (100 - r) / 100), IN(ch), IN(down ? c - ch : c + ch), IN(a + (down ? -r : r))].filter(z => z !== IN(c)),
        [`${IN(a)} चे ${r}% = ${IN(ch)}|${r}% of ${IN(a)} = ${IN(ch)}`, `${IN(a)} ${down ? '−' : '+'} ${IN(ch)} = ${IN(c)}`, `पद्धत 2: ${IN(a)} × ${down ? 100 - r : 100 + r}/100 = ${IN(c)}|Method 2: ${IN(a)} × ${down ? 100 - r : 100 + r}/100 = ${IN(c)}`]); }
    return null; }, 2];
  // [small unit mr, en], [big unit mr, en, oblique mr (…च्या), oblique mr for 1], factor
  const TU = [[['तास', 'hours'], ['दिवस', 'days', 'दिवसांच्या', 'दिवसाच्या', 'day'], 24], [['मिनिटे', 'minutes'], ['तास', 'hours', 'तासांच्या', 'तासाच्या', 'hour'], 60], [['पैसे', 'paise'], ['रुपये', 'rupees', 'रुपयांच्या', 'रुपयाच्या', 'rupee'], 100],
    [['ग्रॅम', 'g'], ['किलो', 'kg', 'किलोच्या', 'किलोच्या', 'kg'], 1000], [['सेमी', 'cm'], ['मीटर', 'm', 'मीटरच्या', 'मीटरच्या', 'm'], 100], [['मिली', 'mL'], ['लीटर', 'litres', 'लीटरच्या', 'लीटरच्या', 'litre'], 1000]];
  K.a6_pctTime = ['वेगवेगळ्या एककांत टक्के (6 तास म्हणजे 4 दिवसांचे किती %)|Per cent across units (6 hours as a % of 4 days)', (R, L) => {
    for (let t = 0; t < 60; t++) { const [s, b, f] = R.pick(TU), B = R.ri(1, 5), A = R.ri(1, f * B - 1), p = A * 100 / (f * B); if (Math.round(p * 100) !== p * 100 || (f === 1000 && A % 25) || (f !== 24 && A % 5)) continue;
      const big = LNG(`${B} ${B === 1 ? b[3] : b[2]}`, `${B} ${B === 1 ? b[4] : b[1]}`), bigN = LNG(`${B} ${b[0]}`, `${B} ${B === 1 ? b[4] : b[1]}`);
      return G(R, `${A} ${s[0]} हे ${big} किती टक्के आहे?`, `${A} ${s[1]} is what per cent of ${big}?`, `${D(p)}%`, [`${D(A * 100 / B)}%`, `${D(p * 10)}%`, `${D(p / 10)}%`, `${D(p + 5)}%`, `${D(A / B)}%`].filter(z => z !== `${D(p)}%`),
        [`पद्धत 1: एकच एकक — ${bigN} = ${f * B} ${s[0]}|Method 1: one unit — ${bigN} = ${f * B} ${s[1]}`, `(${A} ÷ ${f * B}) × 100 = ${D(p)}%`, `पद्धत 2: अपूर्णांक ${fs(fr(A, f * B))} → × 100|Method 2: the fraction ${fs(fr(A, f * B))} → × 100`, '⚡ आधी एकक सारखे — मग टक्के|⚡ same unit first — then the per cent']); }
    return null; }, 1];
  K.a6_fracPct = ['अपूर्णांक ↔ टक्के, अपूर्णांकाचा अपूर्णांक → टक्के|Fraction ↔ per cent, fraction of a fraction → per cent', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 0) { for (let t = 0; t < 60; t++) { const fsx = [pf(R, 5), pf(R, 5), pf(R, 6)], prod = fr(fsx.reduce((s2, f) => s2 * f[0], 1), fsx.reduce((s2, f) => s2 * f[1], 1)), N = prod[1] * R.ri(2, 8) * (R.r() < 0.5 ? 5 : 10), val = N * prod[0] / prod[1], q = R.pick([10, 20, 25, 40, 50, 60, 75]), a = N * q / 100; if (!isN(val) || !isN(a) || N > 3000) continue;
        return G(R, `एका संख्येच्या ${fs(fsx[2])} च्या ${fs(fsx[1])} चा ${fs(fsx[0])} भाग ${val} आहे. तर त्या संख्येचे ${q}% किती?`, `${fs(fsx[0])} of ${fs(fsx[1])} of ${fs(fsx[2])} of a number is ${val}. What is ${q}% of the number?`, IN(a), [IN(N), IN(a * 2), IN(a + val), IN(a + q)].filter(z => z !== IN(a)),
          [`${fs(fsx[0])} × ${fs(fsx[1])} × ${fs(fsx[2])} = ${fs(prod)}`, `${fs(prod)} × ${LNG('संख्या', 'number')} = ${val} → ${LNG('संख्या', 'number')} = ${val} × ${prod[1]}/${prod[0]} = ${IN(N)}`, `${IN(N)} चे ${q}% = ${IN(a)}|${q}% of ${IN(N)} = ${IN(a)}`, '⚡ "चा / च्या / चे" म्हणजे गुणाकार|⚡ "of" means multiply']); }
      return null; }
    const FP = [[[1, 2], 50], [[1, 4], 25], [[3, 4], 75], [[1, 5], 20], [[2, 5], 40], [[3, 5], 60], [[4, 5], 80], [[1, 8], 12.5], [[3, 8], 37.5], [[5, 8], 62.5], [[1, 10], 10], [[3, 10], 30], [[7, 10], 70], [[1, 20], 5], [[3, 20], 15], [[7, 20], 35], [[1, 25], 4], [[6, 25], 24], [[9, 25], 36], [[1, 3], '33 1/3'], [[2, 3], '66 2/3'], [[1, 6], '16 2/3']];
    const [f0, p0] = R.pick(FP), oth = R.shuffle(FP.filter(x => x[1] !== p0)).slice(0, 3), hd = typeof p0 === 'number' ? p0 : +p0.split(' ')[0];
    if (v === 1) return G(R, `${fs(f0)} हा अपूर्णांक टक्केवारीत लिहा.`, `Write ${fs(f0)} as a per cent.`, `${p0}%`, [...oth.map(x => `${x[1]}%`), `${f0[0]}${f0[1]}%`, `${D(+(f0[0] / f0[1]).toFixed(2))}%`],
      [`${fs(f0)} × 100 = ${p0}%`, '⚡ छेद 100 करा: छेदाला कितीने गुणले की 100 होतात ते पाहा|⚡ make the denominator 100: see what times the denominator gives 100']);
    return G(R, `${p0}% हे अपूर्णांकात (सोप्या रूपात) लिहा.`, `Write ${p0}% as a fraction in its simplest form.`, fs(f0), [...oth.map(x => fs(x[0])), `${hd}/10`, `1/${hd}`].filter(z => z !== fs(f0)),
      [`${p0}% = ${p0}/100`, `= ${fs(f0)}`]); }, 2];
  K.a6_pctMarks = ['गुणांची टक्केवारी, उत्तीर्ण गुण, धावा पळून काढल्या|Marks per cent, pass marks, runs made by running', (R, L) => {
    const v = R.ri(0, 2), p = R.pick(NAMES);
    if (v === 0) { const M = R.pick([25, 40, 50, 60, 75, 80, 120, 150, 200, 250, 300, 400, 500, 600]), r = R.ri(30, 98), g = M * r / 100; if (!isN(g)) return null;
      return G(R, `${nm(p)}ला ${M} पैकी ${g} गुण मिळाले. त्याला किती टक्के गुण मिळाले?`, `${nm(p)} scored ${g} out of ${M}. What per cent is that?`, `${r}%`, [`${100 - r}%`, `${D(+(g / M * 10).toFixed(1))}%`, `${r + 2}%`, `${r - 4}%`].filter(z => z !== `${r}%`),
        [`(${g} ÷ ${M}) × 100 = ${r}%`]); }
    if (v === 1) { const M = R.pick([200, 250, 300, 400, 500, 600, 800]), r = R.pick([33, 35, 40, 45, 50]), pass = M * r / 100, got = pass - R.ri(5, 40); if (!isN(pass) || got <= 0) return null;
      return G(R, `उत्तीर्ण होण्यासाठी ${r}% गुण लागतात. ${nm(p)}ला ${M} पैकी ${got} गुण मिळाले. तो किती गुणांनी अनुत्तीर्ण झाला?`, `${r}% is needed to pass. ${nm(p)} got ${got} out of ${M}. By how many marks did he fail?`, pass - got, [pass, r, M - got, pass - got + 10].filter(z => z > 0 && z !== pass - got),
        [`${LNG('उत्तीर्ण गुण', 'pass mark')} = ${M} × ${r} ÷ 100 = ${pass}`, `${pass} − ${got} = ${pass - got}`]); }
    for (let t = 0; t < 80; t++) { const T2 = R.pick([60, 80, 100, 120, 125, 150, 160, 200, 250]), f = R.ri(2, 12), s = R.ri(0, 6), run = T2 - 4 * f - 6 * s, pc = run / T2 * 100; if (run <= 0 || Math.round(pc * 100) !== pc * 100) continue;
      return G(R, `एका फलंदाजाने ${T2} धावा केल्या. त्यात ${f} चौकार व ${s} षटकार होते. बाकीच्या धावा त्याने पळून काढल्या. एकूण धावांपैकी किती टक्के धावा पळून काढल्या?`, `A batsman scored ${T2} runs, with ${f} fours and ${s} sixes. The rest he made by running. What per cent of his runs did he make by running?`, `${D(pc)}%`, [`${D(100 - pc)}%`, `${run}%`, `${D(+((T2 - f - s) / T2 * 100).toFixed(1))}%`, `${D(pc + 5)}%`].filter(z => z !== `${D(pc)}%`),
        [`${LNG('चौकार', 'fours')} ${f} × 4 = ${4 * f}, ${LNG('षटकार', 'sixes')} ${s} × 6 = ${6 * s}`, `${LNG('पळून', 'by running')} ${T2} − ${4 * f} − ${6 * s} = ${run}`, `(${run} ÷ ${T2}) × 100 = ${D(pc)}%`, '⚡ चौकार = 4 धावा, षटकार = 6 — संख्या नव्हे, धावा वजा करा|⚡ a four = 4 runs, a six = 6 — take away runs, not the count']); }
    return null; }, 2];
  K.a6_pctLeft = ['खर्च टक्क्यांत, बचत दिली → उत्पन्न; एका गटाचे टक्के → एकूण|Spending in per cent, savings given → income; one group in per cent → total', (R, L) => {
    const v = R.ri(0, 1), p = R.pick(NAMES);
    if (v === 0) { const a = R.pick([30, 35, 40, 45, 50]), b = R.pick([10, 15, 20, 25]), c = R.pick([5, 10, 15]), s2 = 100 - a - b - c; if (s2 <= 0) return null;
      const inc = R.pick([8000, 10000, 12000, 15000, 16000, 18000, 20000, 24000, 25000, 30000]), S2 = inc * s2 / 100;
      return G(R, `${nm(p)}च्या आईच्या महिन्याच्या पगारातून ${a}% अन्नावर, ${b}% घरभाड्यावर व ${c}% शिक्षणावर खर्च होतात. उरलेले ${RS(S2)} ती बचत करते. तिचा पगार किती?`, `${nm(p)}'s mother spends ${a}% of her monthly pay on food, ${b}% on rent and ${c}% on education. She saves the rest, ${RS(S2)}. What is her pay?`, RS(inc), [S2 * 100 / (100 - s2), S2 * 10, inc + S2, inc - S2].filter(z => isN(z) && z !== inc).map(RS),
        [`${LNG('खर्च', 'spent')} ${a} + ${b} + ${c} = ${a + b + c}% → ${LNG('बचत', 'saved')} 100 − ${a + b + c} = ${s2}%`, `${s2}% = ${IN(S2)} → 100% = ${IN(S2)} × 100 ÷ ${s2} = ${IN(inc)}`, '⚡ आधी बचतीचे टक्के काढा|⚡ find the per cent saved first']); }
    const g = R.pick([40, 45, 55, 60, 35, 65]), N = pctBase(g) * R.ri(3, 40), girls = N * g / 100, boys = N - girls; if (N > 1200) return null;
    return G(R, `एका शाळेत ${g}% विद्यार्थी मुली आहेत. मुले ${boys} आहेत. तर शाळेत एकूण विद्यार्थी किती?`, `In a school ${g}% of the pupils are girls. There are ${boys} boys. How many pupils are there in all?`, N, [boys * 100 / g, boys + girls * 2, girls, boys + g].filter(z => isN(z) && z !== N),
      [`${LNG('मुले', 'boys')} = 100 − ${g} = ${100 - g}%`, `${100 - g}% = ${boys} → 100% = ${boys} × 100 ÷ ${100 - g} = ${N}`, '⚡ दिलेली संख्या कोणत्या गटाची ते पाहा — मुले की मुली|⚡ see which group the number belongs to — boys or girls']); }, 1];
  const PCT_F = [
    ['50% म्हणजे अर्धा भाग|50% means one half', true, '50/100 = 1/2'], ['100% म्हणजे पूर्ण संख्या|100% of a number is the number itself', true, '100/100 = 1'],
    ['x चे y% = y चे x%|x% of y = y% of x', true, 'x × y ÷ 100'], ['30 चे 200% = 60|200% of 30 = 60', true, '30 × 2'], ['0.25 = 25%|0.25 = 25%', true, '× 100'], ['1/8 = 12.5%|1/8 = 12.5%', true, '100 ÷ 8'],
    ['25% = 1/5|25% = 1/5', false, '25% = 1/4'], ['किंमत 10% वाढून मग 10% कमी झाली तर ती पूर्वीएवढीच होते|a price up 10% and then down 10% is back where it started', false, '100 → 110 → 99'],
    ['80 ही 100 पेक्षा 20% कमी, म्हणून 100 ही 80 पेक्षा 20% जास्त|80 is 20% less than 100, so 100 is 20% more than 80', false, '20 ÷ 80 = 25%'], ['0.5% = 1/2|0.5% = 1/2', false, '0.5% = 1/200'], ['3/4 = 34%|3/4 = 34%', false, '3/4 = 75%'],
  ];
  K.a6_pctStmt = ['शेकडेवारी: विधाने|Percentage: statements', (R, L) => {
    const v = R.ri(0, 2), head = 'शेकडेवारीबाबत|About percentages:';
    if (v === 0) { const a = R.pick(PCT_F), b = R.pick(PCT_F.filter(x => x !== a)); return stmt2(R, head, a, b); }
    return pick4(R, head, PCT_F.filter(x => x[1]), PCT_F.filter(x => !x[1]), v === 2); }, 1];

  /* ── 11. a6m_pl नफा-तोटा ── */
  const PLR = [5, 10, 15, 20, 25, 30, 40, 50];
  K.a6_plBasic = ['नफा-तोटा: विक्री किंमत, नफा / तोटा टक्के, खरेदी किंमत|Profit and loss: selling price, profit or loss per cent, cost price', (R, L) => {
    const v = R.ri(0, 3), it = R.pick([['एक सायकल', 'घेतली', 'विकली', 'a bicycle'], ['एक घड्याळ', 'घेतले', 'विकले', 'a watch'], ['एक पंखा', 'घेतला', 'विकला', 'a fan'], ['एक खुर्ची', 'घेतली', 'विकली', 'a chair'], ['एक रेडिओ', 'घेतला', 'विकला', 'a radio']]);
    for (let t = 0; t < 40; t++) { const r = R.pick(PLR), C = pctBase(r) * R.ri(2, 80); if (C < 100 || C > 9000) continue; const gain = v !== 2, S2 = gain ? C * (100 + r) / 100 : C * (100 - r) / 100;
      if (v === 0 || v === 2) return G(R, `एका दुकानदाराने ${it[0]} ${RS(C)} ला विकत ${it[1]} आणि ${r}% ${gain ? 'नफ्याने' : 'तोट्याने'} ${it[2]}. विक्री किंमत किती?`, `A shopkeeper bought ${it[3]} for ${RS(C)} and sold it at a ${r}% ${gain ? 'profit' : 'loss'}. What was the selling price?`, RS(S2), [gain ? C * (100 - r) / 100 : C * (100 + r) / 100, C * r / 100, S2 + C * r / 100 * (gain ? 1 : -1), C + (gain ? r : -r)].filter(isN).map(RS),
        [`${IN(C)} चे ${r}% = ${IN(C * r / 100)}|${r}% of ${IN(C)} = ${IN(C * r / 100)}`, `${IN(C)} ${gain ? '+' : '−'} ${IN(C * r / 100)} = ${IN(S2)}`, `पद्धत 2: ${IN(C)} × ${gain ? 100 + r : 100 - r}/100 = ${IN(S2)}|Method 2: ${IN(C)} × ${gain ? 100 + r : 100 - r}/100 = ${IN(S2)}`]);
      if (v === 1) { const g2 = R.r() < 0.55, S3 = g2 ? C * (100 + r) / 100 : C * (100 - r) / 100, d = Math.abs(S3 - C);
        return G(R, `खरेदी किंमत ${RS(C)} व विक्री किंमत ${RS(S3)} असेल, तर शेकडा नफा किंवा तोटा किती?`, `The cost price is ${RS(C)} and the selling price is ${RS(S3)}. What is the profit or loss per cent?`, PLP(g2 ? r : -r), [PLP(g2 ? -r : r), PLP((g2 ? 1 : -1) * +(d / S3 * 100).toFixed(2)), PLP((g2 ? 1 : -1) * (r + 5)), PLP((g2 ? 1 : -1) * d)],
          [`${g2 ? LNG('विक्री > खरेदी → नफा', 'SP > CP → profit') : LNG('विक्री < खरेदी → तोटा', 'SP < CP → loss')} ${IN(d)}`, `(${IN(d)} ÷ ${IN(C)}) × 100 = ${r}%`, '⚡ नफा / तोटा टक्के नेहमी खरेदी किमतीवर|⚡ profit or loss per cent is always on the cost price']); }
      const P = C * r / 100;
      return G(R, `एक वस्तू विकून ${RS(P)} नफा झाला. हा नफा ${r}% आहे. तर त्या वस्तूची खरेदी किंमत किती?`, `Selling an article gave a profit of ${RS(P)}, which is ${r}%. What was the cost price?`, RS(C), [C + P, P * r, C - P, P * 10].filter(z => isN(z) && z !== C).map(RS),
        [`${r}% = ${IN(P)} → 100% = ${IN(P)} × 100 ÷ ${r} = ${IN(C)}`]); }
    return null; }, 2];
  K.a6_plTwo = ['दोन वस्तू: एकूण नफा / तोटा व टक्के|Two articles: overall profit or loss and per cent', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 0) { for (let t = 0; t < 40; t++) { const c1 = R.ri(4, 40) * 50, c2 = R.ri(4, 40) * 50, s1 = c1 + R.ri(1, 12) * 25, s2 = c2 - R.ri(1, 12) * 25; if (s2 <= 0 || c1 === c2) continue; const net = s1 + s2 - c1 - c2; if (net === 0) continue;
        return G(R, `एका व्यापाऱ्याने दोन वस्तू ${RS(c1)} व ${RS(c2)} ला घेतल्या आणि अनुक्रमे ${RS(s1)} व ${RS(s2)} ला विकल्या. त्याला एकूण नफा झाला की तोटा, आणि किती?`, `A trader bought two articles for ${RS(c1)} and ${RS(c2)} and sold them for ${RS(s1)} and ${RS(s2)}. What was his overall profit or loss?`, PLA(net), [PLA(-net), PLA(net + (net > 0 ? 50 : -50)), PLA((s1 - c1) + (c2 - s2)), PLA(-((s1 - c1) + (c2 - s2)))],
          [`${LNG('एकूण खरेदी', 'total CP')} ${IN(c1)} + ${IN(c2)} = ${IN(c1 + c2)}`, `${LNG('एकूण विक्री', 'total SP')} ${IN(s1)} + ${IN(s2)} = ${IN(s1 + s2)}`, `${IN(s1 + s2)} − ${IN(c1 + c2)} → ${PLA(net)}`, '⚡ एकूण विक्री − एकूण खरेदी: वेगवेगळे नफे-तोटे लक्षात ठेवायची गरज नाही|⚡ total SP − total CP: no need to keep each profit and loss']); }
      return null; }
    if (v === 1) { for (let t = 0; t < 60; t++) { const c1 = R.ri(2, 30) * 100, c2 = R.ri(2, 30) * 100, r1 = R.pick(PLR), r2 = R.pick(PLR), net = c1 * r1 / 100 - c2 * r2 / 100, pc = net / (c1 + c2) * 100; if (net === 0 || c1 === c2 || Math.round(pc * 100) !== pc * 100 || Math.round(pc * 10) !== pc * 10) continue;
        return G(R, `एक वस्तू ${RS(c1)} ला घेऊन ${r1}% नफ्याने व दुसरी ${RS(c2)} ला घेऊन ${r2}% तोट्याने विकली. दोन्ही व्यवहार मिळून शेकडा नफा किंवा तोटा किती?`, `One article bought for ${RS(c1)} is sold at a ${r1}% profit and another bought for ${RS(c2)} at a ${r2}% loss. What is the overall profit or loss per cent?`, PLP(pc), [PLP(r1 - r2), PLP(-pc), PLP(pc + (pc > 0 ? 1 : -1)), PLP((r1 + r2) / 2 * (pc > 0 ? 1 : -1))],
          [`${LNG('नफा', 'profit')} ${IN(c1)} × ${r1}/100 = ${IN(c1 * r1 / 100)}, ${LNG('तोटा', 'loss')} ${IN(c2)} × ${r2}/100 = ${IN(c2 * r2 / 100)}`, `${LNG('निव्वळ', 'net')} ${PLA(net)}`, `(${IN(Math.abs(net))} ÷ ${IN(c1 + c2)}) × 100 = ${D(Math.abs(pc))}%`, '⚡ टक्क्यांची सरळ वजाबाकी (r1 − r2) चूक — रुपयांत मोजा|⚡ do not just subtract the per cents — work in rupees']); }
      return null; }
    const r = R.pick([5, 10, 20]), S2 = R.pick([1200, 1500, 2400, 3600, 4800]), x = r * r / 100;
    return G(R, `दोन वस्तू प्रत्येकी ${RS(S2)} ला विकल्या. एकीवर ${r}% नफा व दुसरीवर ${r}% तोटा झाला. एकूण व्यवहारात काय झाले?`, `Two articles were sold for ${RS(S2)} each, one at a ${r}% profit and the other at a ${r}% loss. What is the overall result?`, PLP(-x), [PLP(0), PLP(x), PLP(-2 * x), PLP(-r / 10 === x ? r : r / 10)].filter(z => z !== PLP(-x)),
      [LNG('विक्री किंमत सारखी, टक्के सारखे → नेहमी तोटा', 'same selling price, same per cent → always a loss'), `${LNG('तोटा', 'loss')} % = (${r} × ${r}) ÷ 100 = ${D(x)}%`, LNG(`कारण: तोट्याच्या वस्तूची खरेदी किंमत जास्त होती, म्हणून ${r}% तोटा रुपयांत मोठा`, `why: the loss-making article cost more, so its ${r}% loss is more rupees`)]); }, 2];
  K.a6_plTarget = ['तोट्याने विकली → इतका नफा हवा तर किंमत किती|Sold at a loss → price for a wanted profit', (R, L) => {
    for (let t = 0; t < 60; t++) { const x = R.pick([5, 10, 15, 20, 25, 30]), y = R.pick([5, 10, 15, 20, 25, 30, 40]), C = R.ri(2, 60) * 100, first = R.r() < 0.7 ? -x : x, S1 = C * (100 + first) / 100, S2 = C * (100 + y) / 100; if (!isN(S1) || !isN(S2) || first === y) continue;
      const it = R.pick([['एक टेबल', 'ते', 'विकावे', 'a table'], ['एक कपाट', 'ते', 'विकावे', 'a cupboard'], ['एक सायकल', 'ती', 'विकावी', 'a bicycle']]);
      return G(R, `${it[0]} ${RS(S1)} ला विकल्याने ${Math.abs(first)}% ${first < 0 ? 'तोटा' : 'नफा'} होतो. ${y}% नफा मिळवण्यासाठी ${it[1]} किती रुपयांना ${it[2]}?`, `Selling ${it[3]} for ${RS(S1)} gives a ${Math.abs(first)}% ${first < 0 ? 'loss' : 'profit'}. For what should it be sold to make a ${y}% profit?`, RS(S2), [S1 * (100 + y) / 100, S1 + C * (y - first) / 100 + 100, C, C * (100 + y - first) / 100].filter(z => isN(z) && z !== S2).map(RS),
        [`पद्धत 1: खरेदी किंमत = ${IN(S1)} × 100 ÷ ${100 + first} = ${IN(C)}|Method 1: CP = ${IN(S1)} × 100 ÷ ${100 + first} = ${IN(C)}`, `${IN(C)} × ${100 + y}/100 = ${IN(S2)}`, `पद्धत 2: ${100 + first} ${LNG('भाग', 'parts')} = ${IN(S1)} → ${100 + y} ${LNG('भाग', 'parts')} = ${IN(S1)} × ${100 + y}/${100 + first} = ${IN(S2)}|Method 2: ${100 + first} parts = ${IN(S1)} → ${100 + y} parts = ${IN(S1)} × ${100 + y}/${100 + first} = ${IN(S2)}`, '⚡ आधी खरेदी किंमत — टक्के विक्री किमतीवर लावू नका|⚡ find the cost price first — never put the per cent on the selling price']); }
    return null; }, 2];
  K.a6_plCP = ['विक्री किंमत व नफा / तोटा टक्के → खरेदी किंमत|Selling price and profit or loss per cent → cost price', (R, L) => {
    for (let t = 0; t < 40; t++) { const r = R.pick([4, 5, 8, 10, 12, 15, 20, 25]), C = R.ri(2, 80) * 50, gain = R.r() < 0.45, S2 = C * (gain ? 100 + r : 100 - r) / 100; if (!isN(S2)) continue;
      return G(R, `एक वस्तू ${RS(S2)} ला विकल्याने ${r}% ${gain ? 'नफा' : 'तोटा'} झाला. तिची खरेदी किंमत किती?`, `An article sold for ${RS(S2)} gives a ${r}% ${gain ? 'profit' : 'loss'}. What was its cost price?`, RS(C), [S2 * (gain ? 100 - r : 100 + r) / 100, S2 + (gain ? -1 : 1) * S2 * r / 100, C + 50, S2].filter(z => isN(z) && z !== C).map(RS),
        [`${gain ? 'विक्री = खरेदीचे ' + (100 + r) + '%' : 'विक्री = खरेदीचे ' + (100 - r) + '%'}|${gain ? 'SP = ' + (100 + r) + '% of CP' : 'SP = ' + (100 - r) + '% of CP'}`, `${LNG('खरेदी', 'CP')} = ${IN(S2)} × 100 ÷ ${gain ? 100 + r : 100 - r} = ${IN(C)}`, '⚡ विक्री किमतीवर टक्के लावून वजा / बेरीज करणे ही नेहमीची चूक|⚡ taking the per cent of the selling price is the usual slip']); }
    return null; }, 1];
  K.a6_plExtra = ['दुरुस्ती / वाहतूक खर्चासह नफा टक्के|Profit per cent with repair or transport cost', (R, L) => {
    for (let t = 0; t < 50; t++) { const r = R.pick([5, 10, 12, 15, 20, 25, 30, 40]), T2 = R.ri(4, 120) * 100, E = R.ri(1, 9) * (T2 >= 2000 ? 100 : 50), C = T2 - E, S2 = T2 * (100 + r) / 100; if (C <= E || !isN(S2)) continue;
      const it = R.pick([['जुनी स्कूटर', 'दुरुस्तीवर', 'an old scooter', 'repairs', 'घेतली', 'ती', 'विकली'], ['एक म्हैस', 'वाहतुकीवर', 'a buffalo', 'transport', 'घेतली', 'ती', 'विकली'], ['जुने कपाट', 'रंगकामावर', 'an old cupboard', 'painting', 'घेतले', 'ते', 'विकले']]);
      const bad = +((S2 - C) / C * 100).toFixed(2);
      return G(R, `रमेशने ${it[0]} ${RS(C)} ला ${it[4]} आणि ${it[1]} ${RS(E)} खर्च केले. नंतर ${it[5]} ${RS(S2)} ला ${it[6]}. त्याला शेकडा किती नफा झाला?`, `Ramesh bought ${it[2]} for ${RS(C)} and spent ${RS(E)} on ${it[3]}. He then sold it for ${RS(S2)}. What was his profit per cent?`, PLP(r), [PLP(bad), PLP(r + 5), PLP(+((S2 - T2) / S2 * 100).toFixed(2)), PLP(r * 2)].filter(z => z !== PLP(r)),
        [`${LNG('एकूण खरेदी किंमत', 'total cost')} = ${IN(C)} + ${IN(E)} = ${IN(T2)}`, `${LNG('नफा', 'profit')} ${IN(S2)} − ${IN(T2)} = ${IN(S2 - T2)}`, `(${IN(S2 - T2)} ÷ ${IN(T2)}) × 100 = ${r}%`, '⚡ दुरुस्ती / वाहतूक हा खर्च खरेदी किमतीत मिळवा|⚡ repairs and transport are added to the cost price']); }
    return null; }, 1];
  K.a6_plStmt = ['नफा-तोटा: खराब माल, विधाने|Profit and loss: damaged goods, statements', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 0) { for (let t = 0; t < 60; t++) { const n = R.pick([50, 60, 80, 100, 120, 150, 200]), c = R.pick([5, 6, 8, 10, 12, 15, 20]), d = R.ri(2, Math.floor(n / 5)), s2 = c + R.ri(-2, 6); if (s2 <= 0) continue; const P = (n - d) * s2 - n * c, pc = P / (n * c) * 100; if (P === 0 || Math.round(pc * 100) !== pc * 100) continue;
        const it = R.pick([['आंबे', 'mangoes'], ['अंडी', 'eggs'], ['कप', 'cups'], ['बाटल्या', 'bottles']]), t1 = R.r() < 0.5, t2 = R.r() < 0.5;
        const say1 = t1 ? PLA(P) : PLA(-P), pcx = t2 ? Math.abs(pc) : Math.abs(pc) + R.pick([1, 2, 5]), say2 = `${D(pcx)}%`;
        return stmt2(R, LNG(`एका दुकानदाराने ${n} ${it[0]} प्रत्येकी ₹ ${c} ला घेतले. त्यांपैकी ${d} खराब झाले. उरलेले प्रत्येकी ₹ ${s2} ला विकले.`, `A shopkeeper bought ${n} ${it[1]} at ₹ ${c} each. ${d} of them were damaged. He sold the rest at ₹ ${s2} each.`),
          [`त्याला ${say1} झाला.|He made ${say1}.`.replace('He made no profit, no loss.', 'He made no profit and no loss.'), t1, `${LNG('खरेदी', 'CP')} ${n} × ${c} = ${IN(n * c)}, ${LNG('विक्री', 'SP')} ${n - d} × ${s2} = ${IN((n - d) * s2)} → ${PLA(P)}`],
          [`हा ${P > 0 ? 'नफा' : 'तोटा'} ${say2} आहे.|This ${P > 0 ? 'profit' : 'loss'} is ${say2}.`, t2, `(${IN(Math.abs(P))} ÷ ${IN(n * c)}) × 100 = ${D(Math.abs(pc))}%`]); }
      return null; }
    const T = [['नफा व तोटा नेहमी खरेदी किमतीवर मोजतात|profit and loss per cent are worked on the cost price', true, 'नियम|the rule'], ['विक्री किंमत > खरेदी किंमत असेल तर नफा होतो|if SP is more than CP there is a profit', true, 'SP − CP'], ['खरेदी किंमत = विक्री किंमत असेल तर ना नफा ना तोटा|if CP = SP there is no profit and no loss', true, '0'], ['दुरुस्तीचा खर्च खरेदी किमतीत मिळवतात|repair costs are added to the cost price', true, 'एकूण खर्च|total cost'], ['₹ 200 च्या वस्तूवर 10% नफा म्हणजे ₹ 20 नफा|a 10% profit on a ₹ 200 article is ₹ 20', true, '200 × 10/100']];
    const F2 = [['विक्री किंमत कमी असेल तर नफा होतो|a lower selling price gives a profit', false, 'तोटा होतो|it gives a loss'], ['नफ्याचे टक्के विक्री किमतीवर मोजतात|profit per cent is worked on the selling price', false, 'खरेदी किमतीवर|on the cost price'], ['10% नफा व नंतर 10% तोटा = ना नफा ना तोटा|a 10% profit and then a 10% loss = no profit, no loss', false, '1% तोटा|a 1% loss'], ['₹ 500 ची वस्तू ₹ 400 ला विकली तर 25% तोटा|an article of ₹ 500 sold for ₹ 400 is a 25% loss', false, '100 ÷ 500 = 20%']];
    return pick4(R, 'नफा-तोट्याबाबत|About profit and loss:', T, F2, v === 2); }, 1];
  K.a6_plDozen = ['डझनाने घेतले, नगाने विकले → नफा टक्के|Bought by the dozen, sold by the piece → profit per cent', (R, L) => {
    const v = R.ri(0, 1), it = R.pick([['संत्री', 'oranges', 'एका फळवाल्याने', 'घेतली', 'विकली'], ['केळी', 'bananas', 'एका फळवाल्याने', 'घेतली', 'विकली'], ['पेन्सिली', 'pencils', 'एका दुकानदाराने', 'घेतल्या', 'विकल्या'], ['अंडी', 'eggs', 'एका दुकानदाराने', 'घेतली', 'विकली']]);
    if (v === 0) { for (let t = 0; t < 40; t++) { const u = R.pick([2, 3, 4, 5, 6, 8, 10]), X = 12 * u, s2 = u + R.ri(-2, 4), pc = (s2 - u) / u * 100; if (s2 <= 0 || s2 === u || Math.round(pc * 100) !== pc * 100) continue;
        return G(R, `${it[2]} ${it[0]} ₹ ${X} डझन दराने ${it[3]} आणि ₹ ${s2} ला एक या दराने ${it[4]}. त्याला शेकडा नफा किंवा तोटा किती झाला?`, `A seller bought ${it[1]} at ₹ ${X} a dozen and sold them at ₹ ${s2} each. What was his profit or loss per cent?`, PLP(pc), [PLP(-pc), PLP(+((12 * s2 - X) / (12 * s2) * 100).toFixed(2)), PLP(pc + 10), PLP(pc - 5)].filter(z => z !== PLP(pc)),
          [`${LNG('एकाची खरेदी', 'CP of one')} ${X} ÷ 12 = ${u}`, `${s2 > u ? LNG('नफा', 'profit') : LNG('तोटा', 'loss')} ${Math.abs(s2 - u)} ${LNG('प्रत्येकी', 'on each')}`, `(${Math.abs(s2 - u)} ÷ ${u}) × 100 = ${D(Math.abs(pc))}%`, `पद्धत 2: डझनाची विक्री 12 × ${s2} = ${12 * s2}, खरेदी ${X} → (${Math.abs(12 * s2 - X)} ÷ ${X}) × 100|Method 2: a dozen sells for 12 × ${s2} = ${12 * s2}, cost ${X} → (${Math.abs(12 * s2 - X)} ÷ ${X}) × 100`]); }
      return null; }
    for (let t = 0; t < 60; t++) { const a = R.ri(2, 6), p = R.ri(5, 30), b = R.ri(2, 6), q = R.ri(5, 30); if (a === b) continue; const cp1 = p / a, sp1 = q / b, pc = (sp1 - cp1) / cp1 * 100; if (Math.abs(pc) < 1 || Math.abs(pc) > 100 || Math.abs(pc * 100 - Math.round(pc * 100)) > 1e-6) continue;
      return G(R, `${a} ${it[0]} ₹ ${p} ला ${it[3]} आणि ${b} ${it[0]} ₹ ${q} ला ${it[4]}. शेकडा नफा किंवा तोटा किती?`, `${a} ${it[1]} were bought for ₹ ${p} and sold at ${b} for ₹ ${q}. What is the profit or loss per cent?`, PLP(pc), [PLP(-pc), PLP(pc + 5), PLP(+((q - p) / p * 100).toFixed(1)), PLP(pc / 2)].filter(z => z !== PLP(pc)),
        [`पद्धत 1: लसावि ${lcm(a, b)} नग घ्या — खरेदी ${p} × ${lcm(a, b) / a} = ${p * lcm(a, b) / a}, विक्री ${q} × ${lcm(a, b) / b} = ${q * lcm(a, b) / b}|Method 1: take the LCM, ${lcm(a, b)} pieces — CP ${p} × ${lcm(a, b) / a} = ${p * lcm(a, b) / a}, SP ${q} × ${lcm(a, b) / b} = ${q * lcm(a, b) / b}`, `(${Math.abs(q * lcm(a, b) / b - p * lcm(a, b) / a)} ÷ ${p * lcm(a, b) / a}) × 100 = ${D(Math.abs(pc))}%`, '⚡ नगांची संख्या सारखी करा, मग किंमतींची तुलना|⚡ make the number of pieces equal, then compare the prices']); }
    return null; }, 1];

  /* ── 12. a6m_si सरळव्याज ── */
  const yg = n => (n === 1 ? '1 वर्षाचे' : `${D(n)} वर्षांचे`), ygc = n => (n === 1 ? '1 वर्षाच्या' : `${D(n)} वर्षांच्या`), ys = n => (n === 1 ? '1 वर्षासाठी' : `${D(n)} वर्षांसाठी`), yn = n => (n === 1 ? '1 वर्षाने' : `${D(n)} वर्षांनी`);
  const SIR = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15];
  const siDraw = R => { for (let t = 0; t < 60; t++) { const P = R.pick([500, 800, 1000, 1200, 1500, 2000, 2500, 3000, 4000, 5000, 6000, 7500, 8000, 10000, 12000, 15000, 20000, 25000]), r = R.pick(SIR), T = R.ri(1, 8), I = P * r * T / 100; if (isN(I)) return [P, r, T, I]; } return [1000, 5, 2, 100]; };
  K.a6_siBasic = ['सरळव्याज: व्याज, रास, मुदत, दर, मुद्दल|Simple interest: interest, amount, time, rate, principal', (R, L) => {
    const [P, r, T, I] = siDraw(R), A = P + I, v = R.ri(0, 4), f = `I = P × R × T ÷ 100|I = P × R × T ÷ 100`;
    if (v === 0) return G(R, `${RS(P)} चे ${PA(r)} ${yg(T)} सरळव्याज किती?`, `What is the simple interest on ${RS(P)} ${PA(r)} for ${YR(T)}?`, RS(I), [A, P * r / 100, I + P * r / 100, P * r * T].filter(z => z !== I).map(RS),
      [f, `${IN(P)} × ${r} × ${T} ÷ 100 = ${IN(I)}`, `पद्धत 2: एका वर्षाचे ${IN(P * r / 100)} → ${yg(T)} ${IN(I)}|Method 2: one year gives ${IN(P * r / 100)} → ${T} years give ${IN(I)}`]);
    if (v === 1) return G(R, `${RS(P)} ${PA(r)} ${ys(T)} ठेवले. मुदतीनंतर एकूण रास किती मिळेल?`, `${RS(P)} is deposited ${PA(r)} for ${YR(T)}. What is the amount at the end?`, RS(A), [I, A + P * r / 100, P + P * r / 100, A - P * r / 100].filter(z => z !== A).map(RS),
      [`${LNG('व्याज', 'interest')} = ${IN(P)} × ${r} × ${T} ÷ 100 = ${IN(I)}`, `${LNG('रास = मुद्दल + व्याज', 'amount = principal + interest')} = ${IN(P)} + ${IN(I)} = ${IN(A)}`, '⚡ "रास" विचारली तर मुद्दल मिळवायला विसरू नका|⚡ for the "amount" do not forget to add the principal']);
    if (v === 2) return G(R, `${RS(P)} ${PA(r)} किती वर्षांनी ${RS(A)} होतील?`, `In how many years will ${RS(P)} become ${RS(A)} ${PA(r)}?`, YR(T), [T + 1, T + 2, T > 1 ? T - 1 : T + 3, r].filter(z => z !== T).map(YR),
      [`${LNG('व्याज', 'interest')} = ${IN(A)} − ${IN(P)} = ${IN(I)}`, `T = I × 100 ÷ (P × R) = ${IN(I)} × 100 ÷ (${IN(P)} × ${r}) = ${T}`]);
    if (v === 3) return G(R, `${RS(P)} वर ${yg(T)} सरळव्याज ${RS(I)} मिळाले. व्याजाचा दर दरसाल दरशेकडा किती?`, `The simple interest on ${RS(P)} for ${YR(T)} is ${RS(I)}. What is the rate per annum?`, `${r}%`, [`${r + 1}%`, `${r * T}%`, `${r + 2}%`, `${r > 2 ? r - 1 : r + 3}%`].filter(z => z !== `${r}%`),
      [`R = I × 100 ÷ (P × T)|R = I × 100 ÷ (P × T)`, `${IN(I)} × 100 ÷ (${IN(P)} × ${T}) = ${r}%`]);
    return G(R, `कोणत्या मुद्दलावर ${PA(r)} ${yg(T)} सरळव्याज ${RS(I)} होईल?`, `On what principal will the simple interest be ${RS(I)} ${PA(r)} for ${YR(T)}?`, RS(P), [I * r * T / 100, P + I, P * 2, P - I].filter(z => isN(z) && z !== P).map(RS),
      [`P = I × 100 ÷ (R × T)|P = I × 100 ÷ (R × T)`, `${IN(I)} × 100 ÷ (${r} × ${T}) = ${IN(P)}`]); }, 3];
  K.a6_siRT = ['सरळव्याज: दर = मुदत, व्याज मुद्दलाचा अमुक भाग|Simple interest: rate = time, interest a part of the principal', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 2) { for (let t = 0; t < 40; t++) { const T = R.ri(2, 10), r = R.pick([2, 2.5, 3, 4, 5, 6, 7.5, 8, 10, 12, 12.5, 15]), f = fr(Math.round(r * T * 10), 1000); if (r * T >= 100 || !cl(r * T)) continue;
      return G(R, `${T} वर्षांत एका मुद्दलावरील सरळव्याज मुद्दलाच्या ${fs(f)} पट होते. व्याजाचा दर दरसाल दरशेकडा किती?`, `In ${T} years the simple interest on a sum is ${fs(f)} of the sum. What is the rate per annum?`, `${D(r)}%`, [`${D(r * T)}%`, `${D(r + 1)}%`, `${D(r * 2)}%`, `${D(+(100 * f[0] / f[1]).toFixed(2))}%`].filter(z => z !== `${D(r)}%`),
        [`${fs(f)} × P = P × R × ${T} ÷ 100`, `R = ${fs(f)} × 100 ÷ ${T} = ${D(r)}%`, '⚡ व्याज मुद्दलाचा भाग → (भाग × 100) ÷ मुदत|⚡ interest as a part of the sum → (part × 100) ÷ time']); }
      return null; }
    if (v === 0) { const r = R.ri(2, 12), f = fr(r * r, 100), asPct = r === 10 || R.r() < 0.4;
      return G(R, `एका मुद्दलावरील सरळव्याज हे ${asPct ? `मुद्दलाच्या ${r * r}%` : `मुद्दलाच्या ${fs(f)} पट`} आहे. व्याजाचा दर (टक्के) व मुदत (वर्षे) यांची संख्या सारखीच असेल, तर दर किती?`, `The simple interest on a sum is ${asPct ? `${r * r}% of the sum` : `${fs(f)} of the sum`}. The rate (per cent) and the time (years) are the same number. What is the rate?`, `${r}%`, [`${r * r}%`, `${r + 1}%`, `${r > 2 ? r - 1 : r + 2}%`, `${Math.max(1, Math.round(r / 2))}%`, `${r * 2}%`].filter(z => z !== `${r}%`),
        [`I = P × R × T ÷ 100, ${LNG('आणि', 'and')} R = T`, `${asPct ? `${r * r}/100` : fs(f)} × P = P × R × R ÷ 100 → R × R = ${r * r}`, `R = ${r}%`, '⚡ R × R = (व्याज ÷ मुद्दल) × 100 — मग वर्गमूळ|⚡ R × R = (interest ÷ principal) × 100 — then the square root']); }
    const C = [[4, 5], [5, 4], [2, 10], [10, 2], [5, 5], [4, 10], [10, 5], [5, 10], [2, 5], [4, 2.5]].map(([k, r]) => [k, r, 100 / (k * r)]).filter(x => isN(x[2])), [k, r, T] = R.pick(C);
    return G(R, `कोणतेही मुद्दल ${PA(r)} किती वर्षांनी व्याजाच्या रूपात आपल्या 1/${k} एवढे व्याज देईल?`, `In how many years will a sum earn interest equal to 1/${k} of itself ${PA(r)}?`, YR(T), [T * 2, T + 1, k * r, Math.max(1, T - 1) === T ? T + 3 : Math.max(1, T - 1)].filter(z => z !== T).map(YR),
      [`I = P/${k} → P/${k} = P × ${D(r)} × T ÷ 100`, `T = 100 ÷ (${k} × ${D(r)}) = ${T}`]); }, 1];
  K.a6_siStmt = ['सरळव्याज: तीन कर्जदार, विधाने|Simple interest: three borrowers, statements', (R, L) => {
    for (let t = 0; t < 40; t++) { const ps = R.shuffle(NAMES.slice()).slice(0, 3), D3 = ps.map(() => siDraw(R)), I = D3.map(d => d[3]); if (new Set(I).size < 3) continue;
      const top = I.indexOf(Math.max(...I)), j = R.ri(0, 2), k = (j + 1) % 3, sumOK = R.r() < 0.5, lines = ps.map((p, i) => LNG(`${nm(p)}: ${RS(D3[i][0])}, ${D3[i][1]}% दराने, ${YR(D3[i][2])}`, `${nm(p)}: ${RS(D3[i][0])} at ${D3[i][1]}% for ${YR(D3[i][2])}`)).join('\n');
      // build both languages from the same draws
      const who = R.r() < 0.6 ? top : (top + 1) % 3, Ij = R.r() < 0.5 ? I[j] : I[j] + 50, Ak = R.r() < 0.5 ? D3[k][0] + I[k] : I[k], S01 = sumOK ? I[0] + I[1] : I[0] + I[1] + 100;
      const items = [
        [`सर्वांत जास्त व्याज ${nm(ps[who])}चे आहे|${nm(ps[who])} pays the most interest`, who === top, `${ps.map((p, i) => `${nm(p)} ${IN(I[i])}`).join(', ')}`],
        [`${nm(ps[j])}चे व्याज ${RS(Ij)} आहे|${nm(ps[j])}'s interest is ${RS(Ij)}`, Ij === I[j], `${IN(D3[j][0])} × ${D3[j][1]} × ${D3[j][2]} ÷ 100 = ${IN(I[j])}`],
        [`${nm(ps[k])}ला एकूण ${RS(Ak)} परत करावे लागतील|${nm(ps[k])} must pay back ${RS(Ak)} in all`, Ak === D3[k][0] + I[k], `${IN(D3[k][0])} + ${IN(I[k])} = ${IN(D3[k][0] + I[k])}`],
        [`${nm(ps[0])} व ${nm(ps[1])} यांचे मिळून व्याज ${RS(S01)} आहे|${nm(ps[0])} and ${nm(ps[1])} pay ${RS(S01)} interest together`, sumOK, `${IN(I[0])} + ${IN(I[1])} = ${IN(I[0] + I[1])}`]];
      return stmt4(R, LNG(`तिघांनी सरळव्याजाने कर्ज घेतले:\n${lines}\n`, `Three people borrowed at simple interest:\n${lines}\n`), items); }
    return null; }, 1];
  K.a6_siDiff = ['सरळव्याज: दोन रकमांच्या व्याजातील फरक|Simple interest: the difference of two interests', (R, L) => {
    const v = R.ri(0, 1), r = R.pick(SIR), T = R.ri(2, 6);
    if (v === 0) { for (let t = 0; t < 40; t++) { const dP = R.pick([500, 1000, 1500, 2000, 2500, 4000, 5000]), Dn = dP * r * T / 100; if (!isN(Dn)) continue; const ps = twoNames(R);
        return G(R, `${andN(ps)} यांनी वेगवेगळ्या रकमा ${PA(r)} ${ys(T)} ठेवल्या. त्यांना मिळालेल्या व्याजातील फरक ${RS(Dn)} आहे. तर त्यांच्या रकमांतील फरक किती?`, `${andN(ps)} put different sums in a bank ${PA(r)} for ${YR(T)}. The difference between their interests is ${RS(Dn)}. What is the difference between their sums?`, RS(dP), [Dn * 100 / r, Dn * 100 / T, dP + Dn, dP * 2].filter(z => isN(z) && z !== dP).map(RS),
          [`${LNG('व्याजातील फरक = रकमांतील फरक', 'difference of interests = difference of sums')} × ${r} × ${T} ÷ 100`, `${IN(Dn)} × 100 ÷ (${r} × ${T}) = ${IN(dP)}`, '⚡ दर व मुदत सारखी असेल तर फरकावरच सूत्र लावा|⚡ same rate and time → use the formula on the difference itself']); }
      return null; }
    const [P] = siDraw(R), T2 = T + R.ri(1, 4), Dn = P * r * (T2 - T) / 100; if (!isN(Dn)) return null;
    return G(R, `एका रकमेचे ${PA(r)} ${yg(T2)} व्याज ${ygc(T)} व्याजापेक्षा ${RS(Dn)} ने जास्त आहे. ती रक्कम किती?`, `${PA(r).replace(/^./, c => c.toUpperCase())}, the interest on a sum for ${YR(T2)} is ${RS(Dn)} more than for ${YR(T)}. What is the sum?`, RS(P), [Dn * 100 / (r * T2), Dn * 100 / r, P + Dn, Dn * 100 / (T2 - T)].filter(z => isN(z) && z !== P).map(RS),
      [`${LNG('फरक', 'difference')} = ${T2} − ${T} = ${T2 - T} ${LNG('वर्षांचे व्याज', 'years of interest')}`, `P = ${IN(Dn)} × 100 ÷ (${r} × ${T2 - T}) = ${IN(P)}`]); }, 1];
  K.a6_siLeft = ['सरळव्याज: काही रक्कम परत केली → किती बाकी|Simple interest: part paid back → how much is left', (R, L) => {
    const [P, r, T, I] = siDraw(R), A = P + I, v = R.ri(0, 1), p = R.pick(BOYS);
    if (v === 0) { const X = Math.round(A * R.ri(30, 80) / 100 / 100) * 100; if (X <= 0 || X >= A) return null;
      return G(R, `${nm(p)}ने ${RS(P)} कर्ज ${PA(r)} घेतले. ${yn(T)} त्याने ${RS(X)} परत केले. आणखी किती रुपये भरावे लागतील?`, `${nm(p)} borrowed ${RS(P)} ${PA(r)}. After ${YR(T)} he paid back ${RS(X)}. How much more must he pay?`, RS(A - X), [P - X, I, A, A - X + P * r / 100].filter(z => isN(z) && z !== A - X).map(RS),
        [`${LNG('व्याज', 'interest')} ${IN(P)} × ${r} × ${T} ÷ 100 = ${IN(I)}`, `${LNG('एकूण देणे', 'total due')} ${IN(P)} + ${IN(I)} = ${IN(A)}`, `${IN(A)} − ${IN(X)} = ${IN(A - X)}`]); }
    return G(R, `${nm(p)}ने ${RS(P)} कर्ज घेतले आणि ${yn(T)} ${RS(A)} भरून ते फेडले. व्याजाचा दर दरसाल दरशेकडा किती होता?`, `${nm(p)} borrowed ${RS(P)} and cleared it after ${YR(T)} by paying ${RS(A)}. What was the rate per annum?`, `${r}%`, [`${D(+(A * 100 / (P * T)).toFixed(1))}%`, `${r + 1}%`, `${r * T}%`, `${r > 2 ? r - 1 : r + 2}%`].filter(z => z !== `${r}%`),
      [`${LNG('व्याज', 'interest')} = ${IN(A)} − ${IN(P)} = ${IN(I)}`, `R = ${IN(I)} × 100 ÷ (${IN(P)} × ${T}) = ${r}%`]); }, 1];
  K.a6_siMonths = ['सरळव्याज: मुदत महिन्यांत|Simple interest: time in months', (R, L) => {
    for (let t = 0; t < 60; t++) { const P = R.pick([1200, 2400, 3000, 4800, 6000, 8000, 9600, 12000, 15000, 18000, 24000]), r = R.pick(SIR), m = R.pick([3, 4, 6, 8, 9, 15, 18, 30]), I = P * r * m / 1200; if (!isN(I)) continue;
      const T = D(m / 12), say = LNG(m < 12 ? `${m} महिन्यांचे` : `${m} महिन्यांचे (${T} वर्षे)`, m < 12 ? `${m} months` : `${m} months (${T} years)`);
      return G(R, `${RS(P)} चे ${PA(r)} ${say} सरळव्याज किती?`, `What is the simple interest on ${RS(P)} ${PA(r)} for ${say}?`, RS(I), [P * r * m / 100, P * r / 100, I + P * r / 100, I * 2].filter(z => isN(z) && z !== I).map(RS),
        [`${m} ${LNG('महिने', 'months')} = ${m}/12 = ${T} ${LNG('वर्षे', 'years')}`, `${IN(P)} × ${r} × ${T} ÷ 100 = ${IN(I)}`, '⚡ दर दरसाल असतो, म्हणून महिने आधी वर्षांत बदला|⚡ the rate is per year, so change months to years first']); }
    return null; }, 1];

  /* ── 13. a6m_avg सरासरी ── */
  const sum = a => a.reduce((x, y) => x + y, 0);
  K.a6_avgBasic = ['सरासरी काढा: संख्या, वजन, गुण|Find the average: numbers, weights, marks', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 0) { for (let t = 0; t < 40; t++) { const n = R.ri(4, 7), xs = [...Array(n)].map(() => R.ri(12, 98)), s2 = sum(xs); if (s2 % n) continue; const A = s2 / n;
        return G(R, `${xs.join(', ')} या संख्यांची सरासरी किती?`, `What is the average of ${xs.join(', ')}?`, A, [A + 1, A - 1, s2, Math.round(s2 / (n - 1)), Math.round((Math.max(...xs) + Math.min(...xs)) / 2)].filter(z => z !== A),
          [`${LNG('बेरीज', 'sum')} = ${xs.join(' + ')} = ${s2}`, `${LNG('सरासरी', 'average')} = ${s2} ÷ ${n} = ${A}`, `पद्धत 2: एक संख्या (उदा. ${xs[0]}) गृहीत धरून फरकांची सरासरी मिळवा|Method 2: take one number (say ${xs[0]}) as a guess and add the average of the differences`]); }
      return null; }
    if (v === 1) { for (let t = 0; t < 40; t++) { const n = R.ri(4, 6), ws = [...Array(n)].map(() => R.ri(24, 42)), s2 = sum(ws); if (s2 % n) continue; const A = s2 / n, ps = R.shuffle(NAMES.slice()).slice(0, n);
        return G(R, `${ps.map((p, i) => `${nm(p)} ${ws[i]} किलो`).join(', ')}. या मुलांचे सरासरी वजन किती?`, `${ps.map((p, i) => `${nm(p)} ${ws[i]} kg`).join(', ')}. What is the average weight of these children?`, LNG(`${A} किलो`, `${A} kg`), [A + 1, A - 2, s2, Math.max(...ws)].filter(z => z !== A).map(z => LNG(`${z} किलो`, `${z} kg`)),
          [`${ws.join(' + ')} = ${s2}`, `${s2} ÷ ${n} = ${A}`, '⚡ सरासरी नेहमी सर्वांत लहान व सर्वांत मोठ्या संख्येच्या मध्ये असते|⚡ the average always lies between the smallest and the largest']); }
      return null; }
    const n = R.ri(4, 12), A = R.ri(25, 80);
    return G(R, `${n} संख्यांची सरासरी ${A} आहे. तर त्या संख्यांची बेरीज किती?`, `The average of ${n} numbers is ${A}. What is their sum?`, n * A, [n * A + A, n * A - n, A + n, (n - 1) * A].filter(z => z !== n * A),
      [`${LNG('बेरीज = सरासरी × संख्या', 'sum = average × how many')}`, `${A} × ${n} = ${n * A}`]); }, 2];
  K.a6_avgK = ['सरासरी दिली → हरवलेली संख्या / k|Average given → the missing number or k', (R, L) => {
    const v = R.ri(0, 3);
    if (v === 0) { const n = R.ri(4, 7), A = R.ri(15, 90), xs = [...Array(n - 1)].map(() => A + R.ri(-12, 12)), x = n * A - sum(xs); if (x <= 0) return null;
      return G(R, `${xs.join(', ')} व x या ${n} संख्यांची सरासरी ${A} आहे. तर x = ?`, `The average of the ${n} numbers ${xs.join(', ')} and x is ${A}. Then x = ?`, x, [x + 1, x - 1, x + n, A, x + A].filter(z => z > 0 && z !== x),
        [`${LNG('एकूण बेरीज', 'total')} = ${A} × ${n} = ${n * A}`, `${LNG('दिलेल्या संख्या', 'given numbers')} = ${sum(xs)}`, `x = ${n * A} − ${sum(xs)} = ${x}`, `पद्धत 2: प्रत्येकाचा ${A} पासून फरक — ${xs.map(z => z - A).map(z => (z >= 0 ? `+${z}` : `${z}`)).join(', ')}; बेरीज ${sum(xs) - (n - 1) * A} → x = ${A} − (${sum(xs) - (n - 1) * A}) = ${x}|Method 2: gaps from ${A} — ${xs.map(z => z - A).map(z => (z >= 0 ? `+${z}` : `${z}`)).join(', ')}; total ${sum(xs) - (n - 1) * A} → x = ${A} − (${sum(xs) - (n - 1) * A}) = ${x}`]); }
    if (v === 1) { const n = R.pick([3, 4, 5, 6]), d = R.pick([1, 2, 3, 4, 5]), k = R.ri(3, 40), terms = [...Array(n)].map((_, i) => i * d), A2 = n * k + sum(terms); if (A2 % n) return null; const A = A2 / n;
      const say = terms.map(c => (c ? `k + ${c}` : 'k')).join(', ');
      return G(R, `${say} यांची सरासरी ${A} असेल, तर k = ?`, `If the average of ${say} is ${A}, then k = ?`, k, [A, k + d, k - d > 0 ? k - d : k + 2 * d, A - d].filter(z => z > 0 && z !== k),
        [`${LNG('बेरीज', 'sum')} = ${n}k + ${sum(terms)} = ${A} × ${n} = ${A2}`, `${n}k = ${A2 - sum(terms)} → k = ${k}`, `पद्धत 2: समान अंतराच्या संख्यांची सरासरी = मधली संख्या (पहिली + शेवटची)/2 = k + ${D(terms[n - 1] / 2)} = ${A} → k = ${k}|Method 2: for numbers with equal gaps the average is the middle one, (first + last)/2 = k + ${D(terms[n - 1] / 2)} = ${A} → k = ${k}`]); }
    if (v === 2) { const cs = R.pick([[2, 3, 5], [1, 3, 5, 7], [3, 5, 7, 9], [2, 4, 6], [1, 2, 3, 4], [4, 5, 6]]), k = R.ri(2, 12), A2 = sum(cs) * k; if (A2 % cs.length) return null; const A = A2 / cs.length;
      return G(R, `${cs.map(c => `${c}k`).join(', ')} यांची सरासरी ${A} आहे. तर k = ?`, `The average of ${cs.map(c => `${c}k`).join(', ')} is ${A}. Find k.`, k, [k + 1, k * 2, A, Math.max(1, k - 1) === k ? k + 3 : k - 1].filter(z => z > 0 && z !== k),
        [`(${cs.map(c => `${c}k`).join(' + ')}) ÷ ${cs.length} = ${A}`, `${sum(cs)}k = ${A2} → k = ${k}`]); }
    const n = R.ri(5, 9), A = R.ri(20, 60), B = A + R.ri(-5, 5); if (B === A) return null; const x = n * A - (n - 1) * B; if (x <= 0) return null;
    return G(R, `${n} संख्यांची सरासरी ${A} आहे. त्यांतील एक संख्या काढून टाकल्यावर उरलेल्यांची सरासरी ${B} होते. काढलेली संख्या कोणती?`, `The average of ${n} numbers is ${A}. When one number is taken out, the average of the rest is ${B}. Which number was taken out?`, x, [A - B, Math.abs(x - (A - B)) === 0 ? x + 2 : x + Math.abs(A - B), n * (A - B), x + n].filter(z => z > 0 && z !== x),
      [`${LNG('आधीची बेरीज', 'sum before')} ${n} × ${A} = ${n * A}`, `${LNG('नंतरची बेरीज', 'sum after')} ${n - 1} × ${B} = ${(n - 1) * B}`, `${n * A} − ${(n - 1) * B} = ${x}`]); }, 4];
  K.a6_avgMix = ['दोन गटांची एकत्र सरासरी|Combined average of two groups', (R, L) => {
    const v = R.ri(0, 1);
    for (let t = 0; t < 60; t++) { const n1 = R.ri(10, 40), n2 = R.ri(10, 40), a1 = R.ri(30, 80), a2 = R.ri(30, 80); if (a1 === a2 || n1 === n2) continue; const T2 = n1 * a1 + n2 * a2, A = T2 / (n1 + n2); if (Math.abs(A * 100 - Math.round(A * 100)) > 1e-6) continue; if (!isN(A) && v === 1) continue;
      const g = R.pick([['अ', 'ब', 'A', 'B', 'तुकड्यांतील', 'sections'], ['मुलांची', 'मुलींची', 'boys', 'girls', 'वर्गातील', 'class']]);
      if (v === 0) { const isAB = g[0] === 'अ';
        return G(R, isAB ? `${n1} विद्यार्थ्यांच्या तुकडी अ ची सरासरी ${a1} गुण आणि ${n2} विद्यार्थ्यांच्या तुकडी ब ची सरासरी ${a2} गुण आहे. दोन्ही तुकड्या मिळून सरासरी किती?` : `एका वर्गात ${n1} मुलांची सरासरी ${a1} गुण आणि ${n2} मुलींची सरासरी ${a2} गुण आहे. संपूर्ण वर्गाची सरासरी किती?`,
          isAB ? `Section A has ${n1} pupils with an average of ${a1} marks and section B has ${n2} pupils averaging ${a2}. What is the average of both sections together?` : `In a class, ${n1} boys average ${a1} marks and ${n2} girls average ${a2}. What is the average of the whole class?`, D(A), [D((a1 + a2) / 2), D(+(A + 1).toFixed(2)), D(T2), D(+(A - 1).toFixed(2))].filter(z => z !== D(A)),
          [`${LNG('एकूण गुण', 'total marks')} ${n1} × ${a1} + ${n2} × ${a2} = ${n1 * a1} + ${n2 * a2} = ${T2}`, `${LNG('एकूण विद्यार्थी', 'pupils')} ${n1 + n2} → ${T2} ÷ ${n1 + n2} = ${D(A)}`, '⚡ दोन सरासरींची सरळ सरासरी नाही — संख्या वेगळी असेल तर गुणाकार करून बेरीज|⚡ not the plain average of the two averages — multiply by the counts first']); }
      return G(R, `${n1 + n2} विद्यार्थ्यांच्या वर्गाची सरासरी ${A} गुण आहे. त्यांतील ${n1} मुलांची सरासरी ${a1} आहे. तर उरलेल्या ${n2} मुलींची सरासरी किती?`, `A class of ${n1 + n2} pupils averages ${A} marks. Its ${n1} boys average ${a1}. What is the average of the other ${n2} girls?`, a2, [2 * A - a1, a2 + 1, a2 - 2, A].filter(z => z > 0 && z !== a2),
        [`${LNG('एकूण', 'total')} ${n1 + n2} × ${A} = ${T2}`, `${LNG('मुलांचे', 'boys')} ${n1} × ${a1} = ${n1 * a1}`, `(${T2} − ${n1 * a1}) ÷ ${n2} = ${a2}`]); }
    return null; }, 2];
  K.a6_avgMonth = ['महिन्याची सुरुवात रविवारने: दर दिवसाची सरासरी|A month starting on a Sunday: average per day', (R, L) => {
    const DAYS = [['रविवार', 'Sunday'], ['सोमवार', 'Monday'], ['मंगळवार', 'Tuesday'], ['बुधवार', 'Wednesday'], ['गुरुवार', 'Thursday'], ['शुक्रवार', 'Friday'], ['शनिवार', 'Saturday']];
    for (let t = 0; t < 80; t++) { const N = R.pick([28, 30, 31]), st = R.pick([0, 0, 0, 1, 5, 6]), su = [...Array(N)].filter((_, i) => (st + i) % 7 === 0).length, a = R.ri(30, 120) * 10, b = R.ri(5, 40) * 10; if (a <= b) continue; const T2 = su * a + (N - su) * b; if (T2 % N) continue; const A = T2 / N, wrongSu = su === 5 ? 4 : 5, W = (wrongSu * a + (N - wrongSu) * b) / N;
      const place = R.pick([['एका ग्रंथालयात', 'वाचक', 'A library', 'readers'], ['एका बागेत', 'लोक', 'A park', 'visitors'], ['एका संग्रहालयात', 'पाहुणे', 'A museum', 'visitors']]);
      return G(R, `${place[0]} रविवारी सरासरी ${a} ${place[1]} आणि इतर दिवशी सरासरी ${b} ${place[1]} येतात. ${N} दिवसांच्या ज्या महिन्याची सुरुवात ${DAYS[st][0]}ने होते, त्या महिन्यात दर दिवशी सरासरी किती ${place[1]} आले?`, `${place[2]} has on average ${a} ${place[3]} on Sundays and ${b} on other days. In a month of ${N} days that begins on a ${DAYS[st][1]}, what is the average number of ${place[3]} per day?`, D(A), [D((a + b) / 2), isN(W) || Math.abs(W * 100 - Math.round(W * 100)) < 1e-6 ? D(W) : D(A + 5), D(A + 10), D(T2)].filter(z => z !== D(A)),
        [`${LNG('रविवार', 'Sundays')}: ${[...Array(N)].map((_, i) => i + 1).filter(d => (st + d - 1) % 7 === 0).join(', ')} → ${su}`, `${LNG('एकूण', 'total')} ${su} × ${a} + ${N - su} × ${b} = ${T2}`, `${T2} ÷ ${N} = ${D(A)}`, '⚡ आधी रविवार मोजा: 30 किंवा 31 दिवस आणि पहिला दिवस रविवार → 5 रविवार|⚡ count the Sundays first: 30 or 31 days starting on a Sunday → 5 Sundays']); }
    return null; }, 1];
  K.a6_avgInc = ['फलंदाजाची सरासरी n-व्या डावानंतर वाढली|A batsman\'s average goes up after the n-th innings', (R, L) => {
    const n = R.ri(9, 24), d = R.ri(1, 5), X = R.ri(25, 60), S2 = X + n * d, v = R.ri(0, 1);   // n innings before, average X − d; new average X after scoring S2
    const ord = LNG(`${n + 1} व्या`, `${n + 1}${(n + 1) % 10 === 1 && n + 1 !== 11 ? 'st' : (n + 1) % 10 === 2 && n + 1 !== 12 ? 'nd' : (n + 1) % 10 === 3 && n + 1 !== 13 ? 'rd' : 'th'}`);
    return G(R, `एका फलंदाजाने ${ord} डावात ${S2} धावा केल्या, त्यामुळे त्याची सरासरी ${d} ने वाढली. ${v ? 'आधीची' : 'नवी'} सरासरी किती?`, `A batsman scored ${S2} runs in his ${ord} innings, and his average went up by ${d}. What is his ${v ? 'old' : 'new'} average?`, v ? X - d : X, [v ? X : X - d, S2 - (n + 1) * d, X + d, S2 / 2 === Math.round(S2 / 2) ? S2 / 2 : X + 2 * d].filter(z => z > 0 && z !== (v ? X - d : X)),
      [`${LNG('नवी सरासरी', 'new average')} = x → ${LNG('आधीची', 'old')} x − ${d}`, `${n} × (x − ${d}) + ${S2} = ${n + 1} × x → x = ${S2} − ${n} × ${d} = ${X}`, v ? `${LNG('आधीची', 'old')} = ${X} − ${d} = ${X - d}` : `${LNG('नवी सरासरी', 'new average')} ${X}`, LNG(`⚡ थेट: नवी सरासरी = धावा − (आधीचे डाव × वाढ) = ${S2} − ${n} × ${d}`, `⚡ straight: new average = runs − (innings before × rise) = ${S2} − ${n} × ${d}`)]); }, 1];
  K.a6_avgSeq = ['क्रमागत, विषम, सम संख्यांची सरासरी|Average of consecutive, odd and even numbers', (R, L) => {
    const v = R.ri(0, 4), n = R.ri(5, 60);
    if (v === 0) { const A = (n + 1) / 2; return G(R, `पहिल्या ${n} नैसर्गिक संख्यांची सरासरी किती?`, `What is the average of the first ${n} natural numbers?`, D(A), [D(n / 2), D(n), D(A + 1), D(n * (n + 1) / 2)].filter(z => z !== D(A)),
      [`${LNG('बेरीज', 'sum')} = ${n} × ${n + 1} ÷ 2 = ${n * (n + 1) / 2}`, `÷ ${n} = ${D(A)}`, '⚡ समान अंतराच्या संख्या: सरासरी = (पहिली + शेवटची) ÷ 2|⚡ equal gaps: average = (first + last) ÷ 2']); }
    if (v === 1) return G(R, `पहिल्या ${n} विषम संख्यांची सरासरी किती?`, `What is the average of the first ${n} odd numbers?`, n, [n + 1, 2 * n - 1, n * n, Math.round(n / 2)].filter(z => z !== n),
      [`${LNG('शेवटची विषम संख्या', 'last odd number')} = 2 × ${n} − 1 = ${2 * n - 1}`, `(1 + ${2 * n - 1}) ÷ 2 = ${n}`, '⚡ पहिल्या n विषम संख्यांची सरासरी = n|⚡ the average of the first n odd numbers is n']);
    if (v === 2) return G(R, `पहिल्या ${n} सम संख्यांची सरासरी किती?`, `What is the average of the first ${n} even numbers?`, n + 1, [n, 2 * n, n + 2, n * (n + 1)].filter(z => z !== n + 1),
      [`(2 + ${2 * n}) ÷ 2 = ${n + 1}`, '⚡ पहिल्या n सम संख्यांची सरासरी = n + 1|⚡ the average of the first n even numbers is n + 1']);
    if (v === 3) { const k = R.pick([3, 5, 7]), A = R.ri(15, 80), big = R.r() < 0.5, gap = R.pick([1, 2]), ans = big ? A + gap * (k - 1) / 2 : A - gap * (k - 1) / 2, kind = gap === 1 ? LNG('क्रमागत', 'consecutive') : LNG('क्रमागत विषम / सम', 'consecutive odd or even');
      return G(R, `${k} ${kind} संख्यांची सरासरी ${A} आहे. त्यांतील ${big ? 'सर्वांत मोठी' : 'सर्वांत लहान'} संख्या कोणती?`, `The average of ${k} ${kind} numbers is ${A}. What is the ${big ? 'largest' : 'smallest'} of them?`, ans, [big ? A + gap * (k - 1) : A - gap * (k - 1), big ? ans + gap : ans - gap, A, big ? A - gap * (k - 1) / 2 : A + gap * (k - 1) / 2].filter(z => z > 0 && z !== ans),
        [`${LNG('सरासरी = मधली संख्या', 'the average is the middle number')} = ${A}`, `${LNG('संख्या', 'numbers')}: ${[...Array(k)].map((_, i) => A + gap * (i - (k - 1) / 2)).join(', ')}`]); }
    const m = R.pick([3, 4, 5, 6, 7, 8, 9, 11, 12]), c = R.ri(5, 15), A = m * (c + 1) / 2;
    return G(R, `${m} चे पहिले ${c} गुणक (${m}, ${2 * m}, … , ${c * m}) यांची सरासरी किती?`, `What is the average of the first ${c} multiples of ${m} (${m}, ${2 * m}, … , ${c * m})?`, D(A), [D(m * c / 2), D(m * c), D(A + m), D(m * (c + 1))].filter(z => z !== D(A)),
      [`(${m} + ${c * m}) ÷ 2 = ${D(A)}`]); }, 1];
  K.a6_avgTable = ['तक्त्यावरून सरासरी (धावा, गुण)|Average from a table (runs, marks)', (R, L) => {
    const v = R.ri(0, 1), n = R.ri(4, 6);
    for (let t = 0; t < 50; t++) { const xs = [...Array(n)].map(() => R.ri(8, 95)), s2 = sum(xs); if (s2 % n) continue; const A = s2 / n, hide = R.ri(0, n - 1);
      const lines = xs.map((x, i) => (v === 1 && i === hide ? `${LNG('सामना', 'Match')} ${i + 1} — ?` : `${LNG('सामना', 'Match')} ${i + 1} — ${x}`)).join('\n');
      if (v === 0) return G(R, `एका फलंदाजाच्या धावा (सामना — धावा):\n${lines}\nत्याची दर सामन्याची सरासरी धावसंख्या किती?`, `A batsman's runs (match — runs):\n${lines}\nWhat is his average score per match?`, A, [A + 2, A - 3, s2, Math.round(s2 / (n + 1))].filter(z => z !== A),
        [`${LNG('एकूण धावा', 'total runs')} ${xs.join(' + ')} = ${s2}`, `${s2} ÷ ${n} = ${A}`]);
      const x = xs[hide];
      return G(R, `एका फलंदाजाच्या धावा (सामना — धावा):\n${lines}\n${n} सामन्यांची सरासरी ${A} धावा असेल, तर सामना ${hide + 1} मध्ये किती धावा झाल्या?`, `A batsman's runs (match — runs):\n${lines}\nIf his average over the ${n} matches is ${A}, how many runs did he score in match ${hide + 1}?`, x, [x + 5, x - 4, A, s2 - x].filter(z => z > 0 && z !== x),
        [`${LNG('एकूण', 'total')} ${n} × ${A} = ${s2}`, `${LNG('बाकीच्या', 'the others')} = ${s2 - x}`, `${s2} − ${s2 - x} = ${x}`]); }
    return null; }, 1];
  K.a6_avgChange = ['कोणी आले, गेले किंवा बदलले → नवी सरासरी|Someone joins, leaves or is replaced → the new average', (R, L) => {
    const v = R.ri(0, 2), n = R.ri(10, 40), A = R.ri(25, 45), d = R.pick([0.5, 1, 1.5, 2]);
    if (v === 0) { const w = A + (n + 1) * d; if (!isN(w) || (n + 1) * d < 15 || (n + 1) * d > 40) return null;
      return G(R, `${n} विद्यार्थ्यांचे सरासरी वजन ${A} किलो आहे. त्यांत शिक्षकांचे वजन मिळवले तर सरासरी ${D(d)} किलोने वाढते. शिक्षकांचे वजन किती?`, `The average weight of ${n} pupils is ${A} kg. When the teacher's weight is included, the average goes up by ${D(d)} kg. What is the teacher's weight?`, LNG(`${w} किलो`, `${w} kg`), [A + n * d, A + d, w + d * 2, A + (n - 1) * d].filter(z => isN(z) && z !== w).map(z => LNG(`${z} किलो`, `${z} kg`)),
        [`${LNG('नवी सरासरी', 'new average')} ${D(A + d)}, ${LNG('आता', 'now')} ${n + 1} ${LNG('जण', 'people')}`, `${n + 1} × ${D(A + d)} − ${n} × ${A} = ${w}`, `पद्धत 2: शिक्षक = जुनी सरासरी + (नवी संख्या × वाढ) = ${A} + ${n + 1} × ${D(d)} = ${w}|Method 2: teacher = old average + (new count × rise) = ${A} + ${n + 1} × ${D(d)} = ${w}`]); }
    if (v === 1) { const n1 = R.ri(6, 12), A1 = R.ri(20, 28), B = A1 - 1, x = n1 * A1 - (n1 - 1) * B;
      return G(R, `${n1} खेळाडूंचे सरासरी वय ${A1} वर्षे आहे. एक खेळाडू संघ सोडून गेला आणि उरलेल्यांचे सरासरी वय ${B} वर्षे झाले. गेलेल्या खेळाडूचे वय किती?`, `The average age of ${n1} players is ${A1} years. One player leaves and the average age of the rest becomes ${B} years. How old is the player who left?`, LNG(`${x} वर्षे`, `${x} years`), [A1 + B, x - 2, x + 1, A1 + n1].filter(z => z > 0 && z !== x).map(z => LNG(`${z} वर्षे`, `${z} years`)),
        [`${n1} × ${A1} = ${n1 * A1}`, `${n1 - 1} × ${B} = ${(n1 - 1) * B}`, `${n1 * A1} − ${(n1 - 1) * B} = ${x}`, LNG(`⚡ थेट: ${A1} + (${n1 - 1} × 1) = ${x}`, `⚡ straight: ${A1} + (${n1 - 1} × 1) = ${x}`)]); }
    const old = R.ri(30, 60), nw = old + n * d; if (!isN(nw) || n * d > 30) return null;
    return G(R, `${n} जणांच्या गटात ${old} किलो वजनाच्या एकाऐवजी नवीन व्यक्ती आल्याने सरासरी वजन ${D(d)} किलोने वाढले. नवीन व्यक्तीचे वजन किती?`, `In a group of ${n}, one person of ${old} kg is replaced by a new person, and the average weight goes up by ${D(d)} kg. What does the new person weigh?`, LNG(`${nw} किलो`, `${nw} kg`), [old + d, old + (n + 1) * d, old + (n - 1) * d, nw + n].filter(z => isN(z) && z !== nw).map(z => LNG(`${z} किलो`, `${z} kg`)),
      [`${LNG('एकूण वाढ', 'total rise')} = ${n} × ${D(d)} = ${D(n * d)}`, `${old} + ${D(n * d)} = ${nw}`, '⚡ बदलीत संख्या तीच राहते: नवा = जुना + (संख्या × वाढ)|⚡ in a swap the count stays: new = old + (count × rise)']); }, 1];
  const AVG_F = [
    ['सरासरी नेहमी सर्वांत लहान व सर्वांत मोठ्या संख्येदरम्यान असते|the average always lies between the smallest and the largest number', true, 'उदा. 2, 4, 9 → 5|e.g. 2, 4, 9 → 5'],
    ['प्रत्येक संख्येत 5 मिळवले तर सरासरीही 5 ने वाढते|adding 5 to every number adds 5 to the average', true, 'बेरीज 5n ने वाढते|the sum grows by 5n'],
    ['प्रत्येक संख्येला 3 ने गुणले तर सरासरीही 3 पट होते|multiplying every number by 3 makes the average 3 times', true, 'बेरीज 3 पट|the sum is 3 times'],
    ['सरासरी × संख्यांची संख्या = बेरीज|average × how many = sum', true, 'व्याख्या|definition'],
    ['पहिल्या 10 नैसर्गिक संख्यांची सरासरी 5.5 आहे|the average of the first 10 natural numbers is 5.5', true, '55 ÷ 10'],
    ['पहिल्या 10 नैसर्गिक संख्यांची सरासरी 5 आहे|the average of the first 10 natural numbers is 5', false, '55 ÷ 10 = 5.5'],
    ['सरासरी ही सर्वांत मोठ्या संख्येपेक्षा मोठी असू शकते|the average can be bigger than the largest number', false, 'कधीच नाही|never'],
    ['दोन गटांची एकत्र सरासरी नेहमी दोन सरासरींची सरळ सरासरी असते|the combined average of two groups is always the plain average of the two averages', false, 'गटांतील संख्या सारखी असेल तरच|only when the groups are the same size'],
    ['पहिल्या 5 विषम संख्यांची सरासरी 6 आहे|the average of the first 5 odd numbers is 6', false, '25 ÷ 5 = 5'],
  ];
  K.a6_avgStmt = ['सरासरी: विधाने|Average: statements', (R, L) => {
    const v = R.ri(0, 2), head = 'सरासरीबाबत|About averages:';
    if (v === 0) { const a = R.pick(AVG_F), b = R.pick(AVG_F.filter(x => x !== a)); return stmt2(R, head, a, b); }
    return pick4(R, head, AVG_F.filter(x => x[1]), AVG_F.filter(x => !x[1]), v === 2); }, 1];

  /* ── 14. a6m_speed वेग, वेळ व अंतर ── */
  const VEH = [['एक बस', 'a bus', 'तिने', 'तिचा', 'जाते', 'निघाली', 'गेली', 'ती', 'पोहोचली', 'कापते', 'it'], ['एक कार', 'a car', 'तिने', 'तिचा', 'जाते', 'निघाली', 'गेली', 'ती', 'पोहोचली', 'कापते', 'it'],
    ['एक सायकलस्वार', 'a cyclist', 'त्याने', 'त्याचा', 'जातो', 'निघाला', 'गेला', 'तो', 'पोहोचला', 'कापतो', 'he'], ['एक रेल्वेगाडी', 'a train', 'तिने', 'तिचा', 'जाते', 'निघाली', 'गेली', 'ती', 'पोहोचली', 'कापते', 'it']];
  const Cap = x => x.replace(/^./, c => c.toUpperCase()), its = ve => (ve[10] === 'he' ? 'his' : 'its'), okV = (ve, sp) => ve[10] !== 'he' || sp <= 24;   // a cyclist rides at most 24 km/h
  K.a6_dst = ['अंतर = वेग × वेळ: अंतर, वेळ, वेग काढा|Distance = speed × time: find distance, time or speed', (R, L) => {
    const v = R.ri(0, 2), ve = R.pick(VEH), s2 = R.pick([12, 15, 20, 24, 30, 36, 40, 45, 48, 50, 60, 72, 75, 80]), t2 = R.pick([1.5, 2, 2.5, 3, 4, 5, 6]), d = s2 * t2; if (!isN(d) || !okV(ve, s2)) return null;
    if (v === 0) return G(R, `${ve[0]} ${KMH(s2)} वेगाने ${HRS(t2)} ${ve[4]}. ${ve[2]} किती अंतर कापले?`, `${Cap(ve[1])} goes at ${KMH(s2)} for ${HRS(t2)}. How far does ${ve[10]} go?`, KM(d), [s2 / t2, s2 + t2, d + s2, d / 2, d * 2].filter(z => cl(z) && D(z) !== D(d)).map(KM),
      ['अंतर = वेग × वेळ|distance = speed × time', `${s2} × ${D(t2)} = ${D(d)}`, '⚡ एकके तपासा: किमी/तास × तास = किमी|⚡ check the units: km/h × h = km']);
    if (v === 1) return G(R, `${ve[0]} ${KMH(s2)} वेगाने ${KM(d)} अंतर कापायला किती वेळ घेईल?`, `How long will ${ve[1]} take to cover ${KM(d)} at ${KMH(s2)}?`, HRS(t2), [t2 + 1, t2 * 2, t2 + 0.5, t2 > 1 ? t2 - 0.5 : t2 + 2].filter(z => z > 0 && D(z) !== D(t2)).map(HRS),
      ['वेळ = अंतर ÷ वेग|time = distance ÷ speed', `${D(d)} ÷ ${s2} = ${D(t2)} ${LNG('तास', 'h')}`, ...(t2 % 1 ? [`${D(t2)} ${LNG('तास', 'h')} = ${Math.floor(t2)} ${LNG('तास', 'h')} 30 ${LNG('मिनिटे', 'min')}`] : [])]);
    return G(R, `${ve[0]} ${HRS(t2)} मध्ये ${KM(d)} ${ve[4]}. ${ve[3]} वेग किती?`, `${Cap(ve[1])} covers ${KM(d)} in ${HRS(t2)}. What is ${its(ve)} speed?`, KMH(s2), [d * t2, s2 + 5, s2 * 2, s2 - 4].filter(z => z > 0 && z !== s2).map(KMH),
      ['वेग = अंतर ÷ वेळ|speed = distance ÷ time', `${D(d)} ÷ ${D(t2)} = ${s2}`]); }, 3];
  K.a6_speedNew = ['वेग बदलला → नवी वेळ, वाचलेला वेळ|Speed changed → new time, time saved', (R, L) => {
    const v = R.ri(0, 2), ve = R.pick(VEH);
    if (v === 0) { const t2 = R.pick([2, 3, 4, 5, 6, 8]), half = R.r() < 0.5, nt = half ? t2 * 2 : t2 / 2;
      return G(R, `${ve[0]} एक ठरावीक अंतर ${HRS(t2)} मध्ये ${ve[9]}. वेग ${half ? 'निम्मा' : 'दुप्पट'} केला तर तेच अंतर कापायला किती वेळ लागेल?`, `${Cap(ve[1])} covers a distance in ${HRS(t2)}. If the speed is ${half ? 'halved' : 'doubled'}, how long will the same distance take?`, HRS(nt), [half ? t2 / 2 : t2 * 2, t2, t2 + 2, t2 * 4].filter(z => z !== nt).map(HRS),
        [LNG(`अंतर तेच → वेग व वेळ व्यस्त प्रमाणात`, `same distance → speed and time are in inverse proportion`), LNG(`वेग ${half ? 'निम्मा → वेळ दुप्पट' : 'दुप्पट → वेळ निम्मी'}: ${D(nt)} तास`, `speed ${half ? 'halved → time doubled' : 'doubled → time halved'}: ${D(nt)} hours`)]); }
    if (v === 1) { for (let t = 0; t < 40; t++) { const s2 = R.pick([20, 24, 30, 36, 40, 45, 48, 50, 60]), t2 = R.ri(2, 8), d = s2 * t2, x = R.pick([5, 6, 10, 12, 15, 20, 24, 30]), nt = d / (s2 + x); if (!isN(nt) || nt === t2 || !okV(ve, s2 + x)) continue;
        return G(R, `${ve[0]} ${KMH(s2)} वेगाने एक अंतर ${HRS(t2)} मध्ये ${ve[9]}. वेग ताशी ${x} किमीने वाढवला तर तेच अंतर किती वेळात कापले जाईल?`, `${Cap(ve[1])} covers a distance in ${HRS(t2)} at ${KMH(s2)}. If the speed goes up by ${x} km/h, how long will the same distance take?`, HRS(nt), [t2 - 1 === nt ? t2 + 1 : t2 - 1, nt + 1, d / x, nt * 2].filter(z => isN(z) && z !== nt).map(HRS),
          [`${LNG('अंतर', 'distance')} ${s2} × ${t2} = ${d} ${LNG('किमी', 'km')}`, `${LNG('नवा वेग', 'new speed')} ${s2} + ${x} = ${s2 + x}`, `${d} ÷ ${s2 + x} = ${nt} ${LNG('तास', 'h')}`]); }
      return null; }
    for (let t = 0; t < 40; t++) { const s1 = R.pick([30, 40, 45, 48, 50, 60]), s2 = R.pick([40, 48, 50, 60, 72, 75, 80, 90, 100, 120]), d = R.pick([60, 120, 180, 240, 300, 360]); if (s2 <= s1) continue; const m = d / s1 * 60 - d / s2 * 60; if (!isN(m)) continue;
      return G(R, `${KM(d)} अंतर ${KMH(s1)} ऐवजी ${KMH(s2)} वेगाने गेले तर किती मिनिटे वाचतील?`, `How many minutes are saved by covering ${KM(d)} at ${KMH(s2)} instead of ${KMH(s1)}?`, MINS(m), [m + 30, m / 2, s2 - s1, d / (s2 - s1) * 60].filter(z => isN(z) && z !== m).map(MINS),
        [`${D(d)} ÷ ${s1} = ${D(d / s1)} ${LNG('तास', 'h')} = ${d / s1 * 60} ${LNG('मिनिटे', 'min')}`, `${D(d)} ÷ ${s2} = ${D(d / s2)} ${LNG('तास', 'h')} = ${d / s2 * 60} ${LNG('मिनिटे', 'min')}`, `${d / s1 * 60} − ${d / s2 * 60} = ${m}`, '⚡ वेगांची वजाबाकी करून भागू नका — दोन्ही वेळा वेगवेगळ्या काढा|⚡ do not divide by the difference of speeds — find both times']); }
    return null; }, 2];
  K.a6_avgSpeed = ['सरासरी वेग: जाताना एक, येताना दुसरा वेग|Average speed: one speed going, another coming back', (R, L) => {
    const P = [[20, 30, 24], [40, 60, 48], [30, 60, 40], [10, 15, 12], [12, 24, 16], [60, 90, 72], [45, 90, 60], [36, 45, 40], [30, 45, 36], [24, 40, 30], [15, 10, 12], [50, 75, 60], [40, 10, 16]], [a, b, A] = R.pick(P), v = R.ri(0, 1);
    if (v === 0) return G(R, `एक माणूस गावाला ${KMH(a)} वेगाने गेला व त्याच रस्त्याने ${KMH(b)} वेगाने परत आला. संपूर्ण प्रवासाचा सरासरी वेग किती?`, `A man went to a village at ${KMH(a)} and came back by the same road at ${KMH(b)}. What was his average speed for the whole journey?`, KMH(A), [(a + b) / 2, A + 2, Math.abs(b - a), a + b].filter(z => z > 0 && z !== A).map(KMH),
      ['सरासरी वेग = एकूण अंतर ÷ एकूण वेळ|average speed = total distance ÷ total time', `पद्धत 1: अंतर ${lcm(a, b)} किमी धरा → वेळ ${lcm(a, b) / a} + ${lcm(a, b) / b} = ${lcm(a, b) / a + lcm(a, b) / b} तास → ${2 * lcm(a, b)} ÷ ${lcm(a, b) / a + lcm(a, b) / b} = ${A}|Method 1: take the distance as ${lcm(a, b)} km → time ${lcm(a, b) / a} + ${lcm(a, b) / b} = ${lcm(a, b) / a + lcm(a, b) / b} h → ${2 * lcm(a, b)} ÷ ${lcm(a, b) / a + lcm(a, b) / b} = ${A}`, `पद्धत 2: 2 × ${a} × ${b} ÷ (${a} + ${b}) = ${A}|Method 2: 2 × ${a} × ${b} ÷ (${a} + ${b}) = ${A}`, '⚡ दोन वेगांची साधी सरासरी (a + b)/2 नाही!|⚡ it is not the plain average (a + b)/2!']);
    const d = lcm(a, b) * R.ri(1, 3), T2 = d / a + d / b;
    return G(R, `${nm(R.pick(BOYS))} ${KM(d)} दूरच्या गावी ${KMH(a)} वेगाने गेला आणि ${KMH(b)} वेगाने परत आला. जाण्या-येण्यास एकूण किती वेळ लागला?`, `${nm(R.pick(BOYS))} went to a village ${KM(d)} away at ${KMH(a)} and came back at ${KMH(b)}. How long did the whole journey take?`, HRS(T2), [2 * d / ((a + b) / 2), d / a, T2 + 1, d / b, T2 * 2].filter(z => cl(z) && D(z) !== D(T2)).map(HRS),
      [`${LNG('जाताना', 'going')} ${d} ÷ ${a} = ${D(d / a)}, ${LNG('येताना', 'coming back')} ${d} ÷ ${b} = ${D(d / b)}`, `${LNG('एकूण', 'total')} ${D(T2)} ${LNG('तास', 'h')}`]); }, 1];
  K.a6_kmhMs = ['किमी/तास ↔ मी/सेकंद, ठरावीक सेकंदांत किती मीटर|km/h ↔ m/s, metres covered in so many seconds', (R, L) => {
    const v = R.ri(0, 2), k = R.ri(1, 10), kmh = 18 * k, ms = 5 * k;
    if (v === 0) return G(R, `${kmh} किमी/तास = किती मीटर/सेकंद?`, `${kmh} km/h = how many m/s?`, LNG(`${ms} मी/से`, `${ms} m/s`), [kmh * 18 / 5, ms * 2, kmh / 10, ms + 5].filter(z => cl(z) && z !== ms).map(z => LNG(`${D(z)} मी/से`, `${D(z)} m/s`)),
      [`1 ${LNG('किमी/तास', 'km/h')} = 1000 ${LNG('मी', 'm')} ÷ 3600 ${LNG('से', 's')} = 5/18 ${LNG('मी/से', 'm/s')}`, `${kmh} × 5/18 = ${ms}`, '⚡ किमी/तास → मी/से: × 5/18 · मी/से → किमी/तास: × 18/5|⚡ km/h → m/s: × 5/18 · m/s → km/h: × 18/5']);
    if (v === 1) return G(R, `${ms} मीटर/सेकंद = किती किमी/तास?`, `${ms} m/s = how many km/h?`, KMH(kmh), [ms * 5 / 18, ms * 60, kmh / 2, kmh + 18].filter(z => cl(z) && z !== kmh).map(KMH),
      [`${ms} × 18/5 = ${kmh}`]);
    const sec = R.pick([10, 15, 20, 30, 36, 45, 60, 90]), m = ms * sec, ve = R.pick([['एक धावपटू', 'a runner'], ['एक मोटारसायकल', 'a motorbike'], ['एक रेल्वेगाडी', 'a train']]);
    return G(R, `${ve[0]} ${KMH(kmh)} वेगाने ${sec} सेकंदांत किती मीटर अंतर कापेल?`, `How many metres will ${ve[1]} at ${KMH(kmh)} cover in ${sec} seconds?`, LNG(`${IN(m)} मी`, `${IN(m)} m`), [kmh * sec, m * 2, m + ms * 5, Math.round(kmh * sec / 60)].filter(z => isN(z) && z !== m).map(z => LNG(`${IN(z)} मी`, `${IN(z)} m`)),
      [`${kmh} ${LNG('किमी/तास', 'km/h')} × 5/18 = ${ms} ${LNG('मी/से', 'm/s')}`, `${ms} × ${sec} = ${IN(m)} ${LNG('मी', 'm')}`]); }, 1];
  K.a6_timeMin = ['वेळ मिनिटांत: अंतर व वेगावरून, 1 किमीची वेळ दिली|Time in minutes: from distance and speed, or from the time for 1 km', (R, L) => {
    const v = R.ri(0, 2), p = R.pick(BOYS);
    if (v === 0) { for (let t = 0; t < 40; t++) { const s2 = R.pick([12, 15, 18, 20, 24, 30, 36, 40, 45, 48, 60]), d = R.ri(2, 30), m = d / s2 * 60; if (!isN(m) || m >= 120) continue;
        return G(R, `${nm(p)} ${KMH(s2)} वेगाने ${KM(d)} अंतर किती मिनिटांत कापेल?`, `In how many minutes will ${nm(p)} cover ${KM(d)} at ${KMH(s2)}?`, MINS(m), [d * s2, m + 10, Math.round(s2 / d * 60) === m ? m + 5 : Math.round(s2 / d * 60), m / 2].filter(z => isN(z) && z !== m).map(MINS),
          [`${LNG('वेळ', 'time')} = ${d} ÷ ${s2} ${LNG('तास', 'h')}`, `× 60 = ${m} ${LNG('मिनिटे', 'min')}`, `पद्धत 2: 1 मिनिटात ${s2} ÷ 60 = ${D(s2 / 60)} किमी → ${d} ÷ ${D(s2 / 60)} = ${m}|Method 2: in 1 minute ${s2} ÷ 60 = ${D(s2 / 60)} km → ${d} ÷ ${D(s2 / 60)} = ${m}`]); }
      return null; }
    if (v === 1) { const m1 = R.pick([6, 8, 10, 12, 15, 20]), n = R.ri(3, 9), tot = m1 * n, hh = Math.floor(tot / 60), mm = tot % 60, hm2 = z => (z < 60 ? MINS(z) : z % 60 ? LNG(`${Math.floor(z / 60)} तास ${z % 60} मिनिटे`, `${Math.floor(z / 60)} h ${z % 60} min`) : HRS(z / 60)), say = hm2(tot);
      return G(R, `${nm(p)} 1 किमी चालायला ${m1} मिनिटे घेतो. त्याच वेगाने ${n} किमी चालायला त्याला किती वेळ लागेल?`, `${nm(p)} takes ${m1} minutes to walk 1 km. At the same speed, how long will he take to walk ${n} km?`, say, [tot + m1, tot - m1, m1 + n, tot + 10].map(hm2),
        [`${m1} × ${n} = ${tot} ${LNG('मिनिटे', 'min')}`, ...(tot >= 60 ? [`${tot} = ${hh} × 60 + ${mm}`] : [])]); }
    for (let t = 0; t < 40; t++) { const m = R.pick([10, 12, 15, 20, 30, 40, 45, 50]), d = R.ri(3, 60), s2 = d / m * 60, ve = R.pick(VEH); if (!isN(s2) || s2 > 120 || !okV(ve, s2)) continue;
      return G(R, `${ve[0]} ${m} मिनिटांत ${KM(d)} ${ve[4]}. ${ve[3]} वेग किमी/तास मध्ये किती?`, `${Cap(ve[1])} covers ${KM(d)} in ${m} minutes. What is ${its(ve)} speed in km/h?`, KMH(s2), [d * m, d / m === s2 ? s2 + 5 : +(d / m).toFixed(2), s2 / 2, s2 + 10].filter(z => z > 0 && z !== s2).map(KMH),
        [`${m} ${LNG('मिनिटे', 'min')} = ${m}/60 ${LNG('तास', 'h')}`, `${d} ÷ (${m}/60) = ${d} × 60 ÷ ${m} = ${s2}`]); }
    return null; }, 2];
  K.a6_startTime = ['प्रवास सुरू / पोहोचण्याची वेळ|Start time and arrival time', (R, L) => {
    const v = R.ri(0, 1), ve = R.pick(VEH.filter(x => x[10] !== 'he'));
    for (let t = 0; t < 40; t++) { const s2 = R.pick([30, 40, 45, 48, 50, 60]), m = R.pick([90, 120, 150, 180, 210, 240, 270, 300, 75, 105]), d = s2 * m / 60; if (!isN(d)) continue; const st = R.ri(5 * 4, 14 * 4) * 15, ar = st + m, hm = LNG(`${Math.floor(m / 60)} तास ${m % 60} मिनिटे`, `${Math.floor(m / 60)} h ${m % 60} min`);
      if (v === 0) return G(R, `${ve[0]} ${CLK(st)} वाजता ${ve[5]} आणि ${KMH(s2)} वेगाने ${KM(d)} ${ve[6]}. ${ve[7]} किती वाजता ${ve[8]}?`, `${Cap(ve[1])} left at ${CLK(st)} and went ${KM(d)} at ${KMH(s2)}. At what time did ${ve[10]} arrive?`, CLK(ar), [CLK(ar + 60), CLK(ar - 30), CLK(st + d), CLK(ar + 30)],
        [`${LNG('वेळ', 'time')} = ${D(d)} ÷ ${s2} = ${D(m / 60)} ${LNG('तास', 'h')} = ${hm}`, `${CLK(st)} + ${hm} = ${CLK(ar)}`, '⚡ 60 मिनिटे झाली की 1 तास पुढे न्या|⚡ every 60 minutes carry 1 hour']);
      return G(R, `${ve[0]} ${KMH(s2)} वेगाने ${KM(d)} जाऊन ${CLK(ar)} वाजता ${ve[8]}. ${ve[7]} किती वाजता ${ve[5]} होती?`.replace(/निघाला होती/, 'निघाला होता'), `${Cap(ve[1])} went ${KM(d)} at ${KMH(s2)} and arrived at ${CLK(ar)}. At what time did ${ve[10]} start?`, CLK(st), [CLK(st + 60), CLK(st - 60), CLK(st + 30), CLK(ar - d)],
        [`${LNG('प्रवासाची वेळ', 'journey time')} ${D(d)} ÷ ${s2} = ${hm}`, `${CLK(ar)} − ${hm} = ${CLK(st)}`]); }
    return null; }, 1];
  K.a6_speedCmp = ['कोण जास्त वेगाने: तुलना व विधाने|Who is fastest: comparing speeds and statements', (R, L) => {
    const v = R.ri(0, 1);
    for (let t = 0; t < 60; t++) { const ps = R.shuffle(NAMES.slice()).slice(0, 4), sp = R.shuffle([12, 15, 16, 18, 20, 24, 25, 30, 36, 40]).slice(0, 4), tm = sp.map(() => R.pick([2, 3, 4, 5, 6])), ds = sp.map((s2, i) => s2 * tm[i]);
      if (v === 0) { const big = R.r() < 0.6, k = sp.indexOf(big ? Math.max(...sp) : Math.min(...sp)), lines = ps.map((p, i) => LNG(`${nm(p)}: ${ds[i]} किमी, ${tm[i]} तासांत`, `${nm(p)}: ${ds[i]} km in ${tm[i]} h`)).join('\n');
        const maxD = ds.indexOf(Math.max(...ds)); if (big && maxD === k && R.r() < 0.7) continue;   // keep "most km" ≠ "fastest" most of the time
        return G(R, `सायकल फेरीतील चार जणांनी कापलेले अंतर व वेळ:\n${lines}\nसर्वांत ${big ? 'जास्त' : 'कमी'} वेग कोणाचा?`, `Distance and time of four riders in a cycle rally:\n${lines}\nWho rode the ${big ? 'fastest' : 'slowest'}?`, nm(ps[k]), ps.filter((_, i) => i !== k).map(nm),
          [...ps.map((p, i) => `${nm(p)}: ${ds[i]} ÷ ${tm[i]} = ${sp[i]} ${LNG('किमी/तास', 'km/h')}`), '⚡ जास्त किमी म्हणजे जास्त वेग नव्हे — भागाकार करा|⚡ more km is not more speed — divide']); }
      const i = R.ri(0, 3), j = (i + 1) % 4, s1ok = R.r() < 0.5, s2ok = R.r() < 0.5, said = s1ok ? sp[i] : sp[i] + R.pick([2, 4, 5]), faster = sp[i] > sp[j];
      return stmt2(R, LNG(`${nm(ps[i])} ${tm[i]} तासांत ${ds[i]} किमी आणि ${nm(ps[j])} ${tm[j]} तासांत ${ds[j]} किमी सायकल चालवतात.`, `${nm(ps[i])} cycles ${ds[i]} km in ${tm[i]} hours and ${nm(ps[j])} cycles ${ds[j]} km in ${tm[j]} hours.`),
        [`${nm(ps[i])}चा वेग ${said} किमी/तास आहे.|${nm(ps[i])}'s speed is ${said} km/h.`, s1ok, `${ds[i]} ÷ ${tm[i]} = ${sp[i]}`],
        [`${nm(ps[s2ok === faster ? i : j])}चा वेग ${nm(ps[s2ok === faster ? j : i])}च्या वेगापेक्षा जास्त आहे.|${nm(ps[s2ok === faster ? i : j])} is faster than ${nm(ps[s2ok === faster ? j : i])}.`, s2ok, `${sp[i]} ${sp[i] > sp[j] ? '>' : '<'} ${sp[j]}`]); }
    return null; }, 1];

  /* ═════════════ गणित C (job J4, 2026-12-10): lessons 15–21 — units and temperature, Roman numerals, lines and angles,
     plane figures and circle, area and perimeter, volume, data. Class 5 level (no π, no Pythagoras, no transversals).
     Own figures are drawn from the same numbers as the answer, to true angle / to scale, and carry their drawing data
     (data-ask, data-scale, rays and arcs, polygons, cells, bars) so that the gate recomputes the answer from the picture. ═════════════ */
  const TXF = (x, y, t, o = '') => { const m = o.match(/font-size="([0-9]+)"/); return TX(x, y, t, o.replace(/font-size="[0-9]+" ?/, '')).replace('font-size="14"', `font-size="${m ? m[1] : 14}"`); };
  const DEG = n => `${D(n)}°`;
  const NEG = n => (n < 0 ? `−${D(-n)}` : D(n));
  const TC = n => `${NEG(n)} °C`, TF = n => `${NEG(n)} °F`;
  const U = { cm: ['सेमी', 'cm'], m: ['मी', 'm'], mm: ['मिमी', 'mm'], km: ['किमी', 'km'], g: ['ग्रॅम', 'g'], kg: ['किग्रॅ', 'kg'], L: ['लीटर', 'L'], mL: ['मिलि', 'mL'] };
  const UN = (n, u) => LNG(`${IN(n)} ${U[u][0]}`, `${IN(n)} ${U[u][1]}`);
  const SQ = (n, u) => LNG(`${IN(n)} चौ. ${U[u][0]}`, `${IN(n)} sq. ${U[u][1]}`);
  const CU = (n, u) => LNG(`${IN(n)} घन ${U[u][0]}`, `${IN(n)} cu. ${U[u][1]}`);
  const ok3 = x => Number.isFinite(x) && Math.abs(x * 1000 - Math.round(x * 1000)) < 1e-6;   // at most 3 decimals
  const KG = g => (g % 1000 ? (g >= 1000 ? LNG(`${Math.floor(g / 1000)} किग्रॅ ${g % 1000} ग्रॅम`, `${Math.floor(g / 1000)} kg ${g % 1000} g`) : LNG(`${g} ग्रॅम`, `${g} g`)) : LNG(`${g / 1000} किग्रॅ`, `${g / 1000} kg`));
  const MCM = c => (c % 100 ? (c >= 100 ? LNG(`${Math.floor(c / 100)} मी ${c % 100} सेमी`, `${Math.floor(c / 100)} m ${c % 100} cm`) : LNG(`${c} सेमी`, `${c} cm`)) : LNG(`${c / 100} मी`, `${c / 100} m`));
  const LML = c => (c % 1000 ? (c >= 1000 ? LNG(`${Math.floor(c / 1000)} लीटर ${c % 1000} मिलि`, `${Math.floor(c / 1000)} L ${c % 1000} mL`) : LNG(`${c} मिलि`, `${c} mL`)) : LNG(`${c / 1000} लीटर`, `${c / 1000} L`));

  /* ── 15. a6m_meas मापन, एकक रूपांतर व तापमान ── */
  K.a6_tempCF = ['तापमान: °C ↔ °F, फरक, खास तापमाने|Temperature: °C ↔ °F, differences, key temperatures', (R, L) => {
    const v = R.r() < 0.12 ? 3 : R.ri(0, 2);
    if (v === 0) { const C = R.pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, -5, -10, -20]), F = C * 9 / 5 + 32;
      return G(R, `${TC(C)} तापमान फॅरनहाइटमध्ये किती?`, `What is ${TC(C)} in degrees Fahrenheit?`, TF(F), [C * 9 / 5, C + 32, F + 18, F - 32, 2 * C + 32].filter(z => Number.isInteger(z) && z !== F).map(TF),
        ['F = C × 9/5 + 32|F = C × 9/5 + 32', `${NEG(C)} × 9/5 = ${NEG(C * 9 / 5)} → ${NEG(C * 9 / 5)} + 32 = ${NEG(F)}`, `पद्धत 2: C × 2 = ${NEG(2 * C)}, त्यातून त्याचे 10% (${NEG(C / 5)}) वजा → ${NEG(C * 9 / 5)}, + 32 = ${NEG(F)}|Method 2: C × 2 = ${NEG(2 * C)}, take off its 10% (${NEG(C / 5)}) → ${NEG(C * 9 / 5)}, + 32 = ${NEG(F)}`, '⚡ आधी × 9/5, मग + 32 (क्रम उलटू नका)|⚡ first × 9/5, then + 32 (never the other way)']); }
    if (v === 1) { const C = R.pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 75, 100, -5, -10, -15]), F = C * 9 / 5 + 32;
      return G(R, `${TF(F)} तापमान सेल्सिअसमध्ये किती?`, `What is ${TF(F)} in degrees Celsius?`, TC(C), [F - 32, (F - 32) * 9 / 5, F * 5 / 9, C + 10, C - 5, (F + 32) * 5 / 9].filter(z => Number.isInteger(z) && z !== C).map(TC),
        ['C = (F − 32) × 5/9|C = (F − 32) × 5/9', `${NEG(F)} − 32 = ${NEG(F - 32)}`, `${NEG(F - 32)} × 5/9 = ${NEG(C)}`, '⚡ आधी 32 वजा करा, मग × 5/9|⚡ subtract 32 first, then × 5/9']); }
    if (v === 2) { const k = R.ri(1, 8), dF = 9 * k, dC = 5 * k, up = R.r() < 0.5, toC = R.r() < 0.6;
      if (toC) return G(R, `एका दिवशी तापमान ${dF} °F ने ${up ? 'वाढले' : 'कमी झाले'}. ही ${up ? 'वाढ' : 'घट'} सेल्सिअसमध्ये किती अंश?`, `One day the temperature ${up ? 'rose' : 'fell'} by ${dF} °F. How many degrees Celsius is this ${up ? 'rise' : 'fall'}?`, TC(dC), [dF, dF * 9 / 5, dC + 5, dF - 32 > 0 ? dF - 32 : dC * 2].filter(z => ok3(z) && z !== dC).map(z => TC(+z.toFixed(1))),
        ['फरकात 32 येत नाही: 1 °C फरक = 1.8 °F फरक|a difference has no 32 in it: 1 °C of change = 1.8 °F of change', `${dF} × 5/9 = ${dC}`, '⚡ फरक बदलताना फक्त × 5/9 किंवा × 9/5|⚡ for a change use only × 5/9 or × 9/5']);
      return G(R, `दुपारपर्यंत तापमान ${dC} °C ने वाढले. ही वाढ फॅरनहाइटमध्ये किती अंश?`, `By noon the temperature rose by ${dC} °C. How many degrees Fahrenheit is this rise?`, TF(dF), [dF + 32, dC, dC + 32, dF + 9].filter(z => z !== dF).map(TF),
        [`${dC} × 9/5 = ${dF}`, '⚡ वाढ/घट बदलताना + 32 नको|⚡ no + 32 for a rise or a fall']); }
    const f = R.pick([['-40', 'cf'], ['37', 'body'], ['100', 'boil'], ['0', 'ice']])[1];
    if (f === 'cf') return G(R, 'कोणत्या तापमानाला सेल्सिअस व फॅरनहाइट तापमापक एकच आकडा दाखवतात?', 'At what temperature do the Celsius and Fahrenheit scales show the same number?', '−40°', ['0°', '32°', '40°', '−32°'], ['C = F असेल तर C = C × 9/5 + 32 → −4C/5 = 32 → C = −40|if C = F then C = C × 9/5 + 32 → −4C/5 = 32 → C = −40', 'तपासा: −40 × 9/5 + 32 = −72 + 32 = −40|check: −40 × 9/5 + 32 = −72 + 32 = −40']);
    if (f === 'body') return G(R, 'निरोगी माणसाच्या शरीराचे सामान्य तापमान 98.6 °F असते. ते सेल्सिअसमध्ये किती?', 'The normal temperature of a healthy human body is 98.6 °F. What is it in Celsius?', '37 °C', ['36 °C', '38.6 °C', '66.6 °C', '35 °C'], ['98.6 − 32 = 66.6', '66.6 × 5/9 = 37']);
    if (f === 'boil') return G(R, 'शुद्ध पाणी (समुद्रसपाटीवर) 100 °C ला उकळते. फॅरनहाइटमध्ये हे तापमान किती?', 'Pure water boils at 100 °C (at sea level). What is this in Fahrenheit?', '212 °F', ['180 °F', '132 °F', '100 °F', '232 °F'], ['100 × 9/5 = 180', '180 + 32 = 212']);
    return G(R, 'बर्फ 0 °C ला वितळतो. फॅरनहाइटमध्ये हे तापमान किती?', 'Ice melts at 0 °C. What is this in Fahrenheit?', '32 °F', ['0 °F', '−32 °F', '212 °F', '18 °F'], ['0 × 9/5 + 32 = 32']); }, 3];
  const PLACES = [['लेह', 'Leh'], ['श्रीनगर', 'Srinagar'], ['सिमला', 'Shimla'], ['द्रास', 'Dras'], ['गुलमर्ग', 'Gulmarg'], ['मनाली', 'Manali']];
  K.a6_tempMove = ['तापमान वाढले-घटले, शून्याखालील तापमान|Temperature rising and falling, below zero', (R, L) => {
    const v = R.ri(0, 3), pl = R.pick(PLACES), p = LNG(pl[0], pl[1]);
    if (v === 0) { const t1 = R.ri(-8, 12), d = R.ri(3, 15), up = R.r() < 0.5, t2 = up ? t1 + d : t1 - d;
      return G(R, `सकाळी ${p} येथे तापमान ${TC(t1)} होते. रात्रीपर्यंत ते ${d} °C ने ${up ? 'वाढले' : 'कमी झाले'}. रात्रीचे तापमान किती?`, `In the morning the temperature at ${p} was ${TC(t1)}. By night it had ${up ? 'risen' : 'fallen'} by ${d} °C. What was the night temperature?`, TC(t2), [up ? t1 - d : t1 + d, -t2, t2 + (up ? 1 : -1) * 2, d - t1].filter(z => z !== t2).map(TC),
        [`${NEG(t1)} ${up ? '+' : '−'} ${d} = ${NEG(t2)}`, '⚡ संख्यारेषा: वाढ = उजवीकडे, घट = डावीकडे; 0 ओलांडली की चिन्ह बदलते|⚡ number line: a rise goes right, a fall goes left; crossing 0 changes the sign']); }
    if (v === 1) { const lo = R.ri(-12, -1), hi = R.ri(1, 20), d = hi - lo;
      return G(R, `एका दिवशी ${p} येथे कमाल तापमान ${TC(hi)} व किमान तापमान ${TC(lo)} होते. दोघांत किती अंशांचा फरक आहे?`, `One day at ${p} the highest temperature was ${TC(hi)} and the lowest was ${TC(lo)}. What is the difference between them?`, LNG(`${d} °C`, `${d} °C`), [hi + lo, -lo, hi, d + 2].filter(z => z !== d && z > 0).map(z => `${z} °C`),
        [`${hi} − (${NEG(lo)}) = ${hi} + ${-lo} = ${d}`, `पद्धत 2: ${NEG(lo)} पासून 0 पर्यंत ${-lo} अंश, 0 पासून ${hi} पर्यंत ${hi} अंश → ${d}|Method 2: from ${NEG(lo)} up to 0 is ${-lo} degrees, from 0 to ${hi} is ${hi} → ${d}`, '⚡ शून्याच्या दोन बाजूंना असतील तर अंतरे मिळवा|⚡ on the two sides of zero: add the distances']); }
    if (v === 2) { const t0 = R.ri(-9, -2), r = R.ri(1, 3), h0 = R.ri(4, 7), n = R.ri(3, 6), t = t0 + r * n;
      return G(R, `${p} येथे सकाळी ${h0} वाजता तापमान ${TC(t0)} होते. ते दर तासाला ${r} °C ने वाढत गेले. ${h0 + n} वाजता तापमान किती झाले?`, `At ${p} the temperature at ${h0} a.m. was ${TC(t0)}. It rose by ${r} °C every hour. What was it at ${h0 + n} a.m.?`, TC(t), [t0 - r * n, t + r, t - r, -t0 + r * n].filter(z => z !== t).map(TC),
        [`${LNG('तास', 'hours')} = ${h0 + n} − ${h0} = ${n}`, `${LNG('वाढ', 'rise')} = ${n} × ${r} = ${n * r}`, `${NEG(t0)} + ${n * r} = ${NEG(t)}`]); }
    const a = R.ri(-6, 10), b = R.ri(-12, 8); if (a === b) return null; const up = b > a, d = Math.abs(b - a);
    return G(R, `${p} येथील तापमान ${TC(a)} वरून ${TC(b)} झाले. तापमान किती अंशांनी ${up ? 'वाढले' : 'घटले'}?`, `The temperature at ${p} changed from ${TC(a)} to ${TC(b)}. By how many degrees did it ${up ? 'rise' : 'fall'}?`, `${d} °C`, [Math.abs(a + b), Math.abs(a) + 1, d + 2, Math.abs(Math.abs(a) - Math.abs(b))].filter(z => z !== d && z > 0).map(z => `${z} °C`),
      [`${NEG(Math.max(a, b))} − (${NEG(Math.min(a, b))}) = ${d}`]); }, 2];
  const DAYS = [['सोमवार', 'Monday'], ['मंगळवार', 'Tuesday'], ['बुधवार', 'Wednesday'], ['गुरुवार', 'Thursday'], ['शुक्रवार', 'Friday'], ['शनिवार', 'Saturday'], ['रविवार', 'Sunday']];
  K.a6_tempTable = ['तापमानाचा तक्ता: सरासरी, सर्वांत जास्त फरक|Temperature table: average, the biggest change', (R, L) => {
    for (let t = 0; t < 40; t++) { const n = R.ri(4, 6), hill = R.r() < 0.4, A = hill ? R.ri(-3, 6) : R.ri(18, 34), xs = Array.from({ length: n - 1 }, () => A + R.ri(-5, 5)), last = A * n - sum(xs); if (Math.abs(last - A) > 7 || xs.concat(last).every(z => z === A)) continue; xs.push(last);
      const pl = R.pick(PLACES), city = hill ? LNG(pl[0], pl[1]) : LNG('नागपूर', 'Nagpur'), lines = xs.map((z, i) => `${LNG(DAYS[i][0], DAYS[i][1])}: ${TC(z)}`).join('\n'), v = R.ri(0, 1);
      if (v === 0) return G(R, `एका आठवड्यात ${city} येथील दुपारचे तापमान:\n${lines}\nया ${n} दिवसांचे सरासरी तापमान किती?`, `Noon temperatures at ${city} in one week:\n${lines}\nWhat is the average temperature of these ${n} days?`, TC(A), [A + 1, A - 1, Math.round(sum(xs) / (n + 1)), (Math.max(...xs) + Math.min(...xs)) / 2 === A ? A + 2 : (Math.max(...xs) + Math.min(...xs)) / 2].filter(z => ok3(z) && z !== A).map(TC),
        [`${LNG('बेरीज', 'sum')} = ${xs.map(NEG).join(' + ')} = ${NEG(sum(xs))}`, `${NEG(sum(xs))} ÷ ${n} = ${NEG(A)}`, '⚡ ऋण तापमान बेरजेत वजा करा|⚡ a below-zero temperature is subtracted in the sum']);
      const ch = xs.slice(1).map((z, i) => Math.abs(z - xs[i])), mx = Math.max(...ch); if (ch.filter(z => z === mx).length > 1) continue; const k = ch.indexOf(mx);
      return G(R, `एका आठवड्यात ${city} येथील दुपारचे तापमान:\n${lines}\nलागोपाठच्या कोणत्या दोन दिवसांत तापमानात सर्वांत जास्त बदल झाला?`, `Noon temperatures at ${city} in one week:\n${lines}\nBetween which two days in a row did the temperature change the most?`, LNG(`${DAYS[k][0]} ते ${DAYS[k + 1][0]}`, `${DAYS[k][1]} to ${DAYS[k + 1][1]}`), ch.map((_, i) => i).filter(i => i !== k).map(i => LNG(`${DAYS[i][0]} ते ${DAYS[i + 1][0]}`, `${DAYS[i][1]} to ${DAYS[i + 1][1]}`)),
        ch.map((z, i) => `${LNG(DAYS[i][0], DAYS[i][1])} → ${LNG(DAYS[i + 1][0], DAYS[i + 1][1])}: ${z} °C`)); }
    return null; }, 1];
  const ZU = [['km', 'mm', 1e6], ['km', 'cm', 1e5], ['km', 'm', 1e3], ['m', 'mm', 1e3], ['kg', 'g', 1e3], ['L', 'mL', 1e3], ['m', 'cm', 100]];
  K.a6_zeros = ['मोठ्या एककातून लहान एकक: किती शून्ये|Big unit to small unit: how many zeros', (R, L) => {
    const z = R.pick(ZU), n = R.pick([1, 2, 3, 4, 5, 7, 8, 12, 25]), a = n * z[2], v = R.ri(0, 2);
    if (v === 0) return G(R, `${UN(n, z[0])} = किती ${U[z[1]][0]}?`, `${UN(n, z[0])} = how many ${U[z[1]][1]}?`, IN(a), [a / 10, a * 10, a / 100, a * 100].filter(isN).map(IN),
      [`1 ${LNG(U[z[0]][0], U[z[0]][1])} = ${IN(z[2])} ${LNG(U[z[1]][0], U[z[1]][1])}`, `${n} × ${IN(z[2])} = ${IN(a)}`, ...(z[0] === 'km' && z[1] === 'mm' ? ['1 किमी = 1000 मी, 1 मी = 100 सेमी, 1 सेमी = 10 मिमी → 1000 × 100 × 10|1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm → 1000 × 100 × 10'] : [])]);
    if (v === 1) { const zs = Math.round(Math.log10(z[2]));
      return G(R, `1 ${U[z[0]][0]} चे ${U[z[1]][0]} मध्ये रूपांतर केल्यावर 1 पुढे किती शून्ये येतात?`, `When 1 ${U[z[0]][1]} is written in ${U[z[1]][1]}, how many zeros come after the 1?`, zs, [zs - 1, zs + 1, zs + 2, zs - 2].filter(x => x > 0), [`1 ${U[z[0]][1]} = ${IN(z[2])} ${U[z[1]][1]} → ${zs}`]); }
    return G(R, `${IN(a)} ${U[z[1]][0]} = किती ${U[z[0]][0]}?`, `${IN(a)} ${U[z[1]][1]} = how many ${U[z[0]][1]}?`, UN(n, z[0]), [n * 10, n / 10, n * 100, n / 100].filter(ok3).map(x => UN(x, z[0])), [`${IN(a)} ÷ ${IN(z[2])} = ${n}`]); }, 1];
  const PREF = [['किलो', 'kilo', 1000], ['हेक्टो', 'hecto', 100], ['डेका', 'deca', 10], ['', '', 1], ['डेसी', 'deci', 0.1], ['सेंटी', 'centi', 0.01], ['मिली', 'milli', 0.001]];
  const PU = [['मीटर', 'metre', 'metres'], ['ग्रॅम', 'gram', 'grams'], ['लीटर', 'litre', 'litres']];
  K.a6_dm = ['एककांची शिडी: डेसी, डेका, हेक्टो (10 च्या पटीत)|The ladder of units: deci, deca, hecto (steps of 10)', (R, L) => {
    for (let t = 0; t < 30; t++) { const u = R.pick(PU), i = R.ri(0, 6), j = R.ri(0, 6); if (i === j) continue; const n = R.pick([1, 2, 3, 4, 5, 7, 8, 12, 25, 35, 48]), a = +(n * PREF[i][2] / PREF[j][2]).toFixed(6); if (!ok3(a) || a > 1e6) continue;
      const nm1 = LNG(`${PREF[i][0]}${u[0]}`, `${PREF[i][1]}${u[1]}`), nm2 = LNG(`${PREF[j][0]}${u[0]}`, `${PREF[j][1]}${u[2]}`), wr = [a * 10, a / 10, a * 100, a / 100].map(x => +x.toFixed(6)).filter(x => ok3(x) && x !== a && x <= 1e6);
      return G(R, `${n} ${nm1} = किती ${nm2}?`, `${n} ${nm1}${n === 1 ? '' : 's'} = how many ${nm2}?`, D(a), wr.map(D),
        [`${LNG('शिडी', 'ladder')}: ${LNG('किलो → हेक्टो → डेका → (मूळ) → डेसी → सेंटी → मिली', 'kilo → hecto → deca → (base) → deci → centi → milli')}`, `${Math.abs(i - j)} ${LNG('पायऱ्या', 'steps')} ${i < j ? LNG('खाली: × ', 'down: × ') + IN(10 ** (j - i)) : LNG('वर: ÷ ', 'up: ÷ ') + IN(10 ** (i - j))} → ${D(a)}`, '⚡ प्रत्येक पायरी 10 पट: खाली जाताना गुणा, वर जाताना भागा|⚡ each step is 10 times: multiply going down, divide going up']); }
    return null; }, 1];
  K.a6_kgSum = ['किग्रॅ-ग्रॅम, मी-सेमी: बेरीज, वजाबाकी, किग्रॅ मध्ये, समान भाग|kg–g and m–cm: add, subtract, write in kg, equal parts', (R, L) => {
    const v = R.ri(0, 4);
    if (v === 0 || v === 1) { const a = R.ri(2, 30) * 1000 + R.ri(1, 19) * 50, b = R.ri(1, 15) * 1000 + R.ri(1, 19) * 50, add = v === 0; if (!add && a <= b) return null; const s = add ? a + b : a - b;
      return G(R, `${KG(a)} ${add ? '+' : '−'} ${KG(b)} = ?`, `${KG(a)} ${add ? '+' : '−'} ${KG(b)} = ?`, KG(s), [s + 1000, s - 1000, add ? s - 1000 + 100 : s + 1000 - 100, add ? a + b + 1000 : s + 50].filter(z => z > 0 && z !== s).map(KG),
        [`${LNG('ग्रॅम', 'grams')}: ${a % 1000} ${add ? '+' : '−'} ${b % 1000}${add && a % 1000 + b % 1000 >= 1000 ? LNG(' → 1000 ग्रॅम = 1 किग्रॅ हातचा', ' → 1000 g = carry 1 kg') : !add && a % 1000 < b % 1000 ? LNG(' → 1 किग्रॅ = 1000 ग्रॅम उसने', ' → borrow 1 kg = 1000 g') : ''}`, `= ${KG(s)}`, `पद्धत 2: सर्व ग्रॅममध्ये: ${IN(a)} ${add ? '+' : '−'} ${IN(b)} = ${IN(s)} ग्रॅम|Method 2: all in grams: ${IN(a)} ${add ? '+' : '−'} ${IN(b)} = ${IN(s)} g`]); }
    if (v === 2) { const k = R.ri(1, 20), g = R.pick([5, 25, 50, 75, 125, 250, 300, 450, 600, 805, 60, 7]), a = k + g / 1000;
      return G(R, `${k} किग्रॅ ${g} ग्रॅम = किती किग्रॅ?`, `${k} kg ${g} g = how many kg?`, LNG(`${D(a)} किग्रॅ`, `${D(a)} kg`), [k + g / 100, k + g / 10, k * 10 + g / 100, k + g / 100 + 1].filter(z => ok3(z) && D(z) !== D(a)).map(z => LNG(`${D(z)} किग्रॅ`, `${D(z)} kg`)),
        [`1 ${LNG('ग्रॅम', 'g')} = 0.001 ${LNG('किग्रॅ', 'kg')}`, `${g} ${LNG('ग्रॅम', 'g')} = ${D(g / 1000)} ${LNG('किग्रॅ', 'kg')}`, `${k} + ${D(g / 1000)} = ${D(a)}`, '⚡ ग्रॅम नेहमी 3 अंकी लिहा: 5 ग्रॅम = 0.005 किग्रॅ|⚡ always write grams with 3 digits: 5 g = 0.005 kg']); }
    if (v === 3) { const n = R.ri(3, 9), each = R.ri(1, 6) * 100 + R.ri(1, 19) * 5, tot = n * each;
      return G(R, `${MCM(tot)} लांबीच्या दोरीचे ${n} समान तुकडे केले. प्रत्येक तुकडा किती लांबीचा?`, `A rope ${MCM(tot)} long is cut into ${n} equal pieces. How long is each piece?`, MCM(each), [each + 10, each - 5, each + 100, Math.round(tot / (n + 1))].filter(z => z > 0 && z !== each).map(MCM),
        [`${MCM(tot)} = ${IN(tot)} ${LNG('सेमी', 'cm')}`, `${IN(tot)} ÷ ${n} = ${each} ${LNG('सेमी', 'cm')} = ${MCM(each)}`]); }
    const it = R.pick([['एका अंड्याचे', 'egg', [50, 55, 60, 65]], ['एका संत्र्याचे', 'orange', [150, 175, 200, 225]], ['एका साबणवडीचे', 'soap bar', [75, 100, 125, 150]]]), w = R.pick(it[2]), dz = R.ri(1, 6), g = w * 12 * dz;
    return G(R, `${it[0]} वजन ${w} ग्रॅम आहे. ${dz} डझनांचे वजन किती?`, `One ${it[1]} weighs ${w} g. What do ${dz} dozen weigh?`, KG(g), [w * dz, w * 10 * dz, g + w * 12, g - w].filter(z => z > 0 && z !== g).map(KG),
      [`${dz} ${LNG('डझन', 'dozen')} = ${12 * dz}`, `${w} × ${12 * dz} = ${IN(g)} ${LNG('ग्रॅम', 'g')} = ${KG(g)}`]); }, 2];
  K.a6_unitWord = ['वेळ व धारकतेची एकके: सेकंद, मिनिटे, बाटल्या (वर पूर्ण करा)|Units of time and capacity: seconds, minutes, bottles (round up)', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 0) { const m = R.ri(2, 12), s = R.ri(5, 55), a = m * 60 + s, p = R.pick(BOYS);
      return G(R, `${nm(p)}ने एक शर्यत ${m} मिनिटे ${s} सेकंदांत पूर्ण केली. ही वेळ फक्त सेकंदांत किती?`, `${nm(p)} finished a race in ${m} minutes ${s} seconds. What is this time in seconds only?`, LNG(`${a} सेकंद`, `${a} seconds`), [m * 100 + s, m * 60, a + 60, m + s * 60 > 2000 ? a - 60 : m + s * 60].filter(z => z !== a).map(z => LNG(`${z} सेकंद`, `${z} seconds`)),
        [`1 ${LNG('मिनिट', 'minute')} = 60 ${LNG('सेकंद', 'seconds')}`, `${m} × 60 + ${s} = ${a}`, '⚡ 1 मिनिट = 100 सेकंद नव्हे|⚡ 1 minute is not 100 seconds']); }
    if (v === 1) { for (let t = 0; t < 30; t++) { const b = R.pick([250, 300, 400, 500, 600, 750, 800, 1500]), Lt = R.ri(2, 15), need = Math.ceil(Lt * 1000 / b); if (Lt * 1000 % b === 0) continue;
        return G(R, `${Lt} लीटर दूध भरण्यासाठी ${LML(b)} च्या किमान किती बाटल्या लागतील?`, `At least how many bottles of ${LML(b)} are needed to fill ${Lt} litres of milk?`, need, [need - 1, need + 1, Math.floor(Lt * 1000 / b * 10), Lt].filter(z => z > 0 && z !== need),
          [`${Lt} ${LNG('लीटर', 'L')} = ${IN(Lt * 1000)} ${LNG('मिलि', 'mL')}`, `${IN(Lt * 1000)} ÷ ${b} = ${D(+(Lt * 1000 / b).toFixed(2))}…`, LNG(`उरलेले दूध भरायला आणखी 1 बाटली → ${need}`, `the milk left over needs one more bottle → ${need}`), '⚡ "किमान किती लागतील" → नेहमी वर पूर्ण संख्या|⚡ "at least how many needed" → always round up']); }
      return null; }
    const c = R.pick([150, 200, 250, 300]), n = R.ri(12, 45), d = R.ri(2, 6), tot = c * n * d;
    return G(R, `एका वसतिगृहात ${n} मुलांना रोज ${c} मिलि दूध दिले जाते. ${d} दिवसांत किती दूध लागेल?`, `In a hostel, each of ${n} children gets ${c} mL of milk a day. How much milk is needed in ${d} days?`, LML(tot), [tot / d, tot + c * n, tot / 10, tot - c * d].filter(z => isN(z) && z !== tot).map(LML),
      [`${c} × ${n} × ${d} = ${IN(tot)} ${LNG('मिलि', 'mL')}`, `= ${LML(tot)}`]); }, 2];
  const MEAS_F = [
    ['1 किमी = 1000 मी|1 km = 1000 m', 1, '1 किलो = 1000|kilo = 1000'], ['1 किमी = 100 मी|1 km = 100 m', 0, '1 किमी = 1000 मी|1 km = 1000 m'],
    ['1 डेसिमीटर = 10 सेमी|1 decimetre = 10 cm', 1, '1 मी = 10 डेसिमी = 100 सेमी|1 m = 10 dm = 100 cm'], ['1 डेसिमीटर = 100 सेमी|1 decimetre = 100 cm', 0, '1 डेसिमी = 10 सेमी|1 dm = 10 cm'],
    ['1 हेक्टोमीटर = 100 मी|1 hectometre = 100 m', 1, 'हेक्टो = 100|hecto = 100'], ['1 हेक्टोमीटर = 10 मी|1 hectometre = 10 m', 0, '1 हेक्टोमी = 100 मी; 1 डेकामी = 10 मी|1 hm = 100 m; 1 dam = 10 m'],
    ['1 लीटर = 1000 मिलि|1 litre = 1000 mL', 1, 'मिली = 1/1000|milli = 1/1000'], ['1 लीटर = 100 मिलि|1 litre = 100 mL', 0, '1 लीटर = 1000 मिलि|1 L = 1000 mL'],
    ['1 क्विंटल = 100 किग्रॅ|1 quintal = 100 kg', 1, '1 टन = 10 क्विंटल = 1000 किग्रॅ|1 tonne = 10 quintals = 1000 kg'], ['1 क्विंटल = 1000 किग्रॅ|1 quintal = 1000 kg', 0, '1 क्विंटल = 100 किग्रॅ; 1000 किग्रॅ = 1 टन|1 quintal = 100 kg; 1000 kg = 1 tonne'],
    ['1 तास = 3600 सेकंद|1 hour = 3600 seconds', 1, '60 × 60 = 3600'], ['1 तास = 360 सेकंद|1 hour = 360 seconds', 0, '60 × 60 = 3600'],
    ['0 °C = 32 °F|0 °C = 32 °F', 1, '0 × 9/5 + 32 = 32'], ['0 °C = 0 °F|0 °C = 0 °F', 0, '0 °C = 32 °F'], ['100 °C = 212 °F|100 °C = 212 °F', 1, '180 + 32 = 212'],
    ['1 मी = 1000 सेमी|1 m = 1000 cm', 0, '1 मी = 100 सेमी|1 m = 100 cm'], ['1 सेमी = 10 मिमी|1 cm = 10 mm', 1, 'मिली = 1/1000, सेंटी = 1/100|milli = 1/1000, centi = 1/100'],
    ['1 किग्रॅ = 1000 ग्रॅम|1 kg = 1000 g', 1, 'किलो = 1000|kilo = 1000'], ['1 ग्रॅम = 100 मिलिग्रॅम|1 g = 100 mg', 0, '1 ग्रॅम = 1000 मिलिग्रॅम|1 g = 1000 mg'],
  ];
  K.a6_measStmt = ['एककांची विधाने: बरोबर / चूक, विधान I व II|Statements on units: true or false, Statement I and II', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 0) { const t = twoOf(R, MEAS_F); return t && stmt2(R, 'एककांविषयी|About units:', t[0], t[1]); }
    return pick4(R, 'एककांविषयी|About units:', MEAS_F.filter(x => x[1]), MEAS_F.filter(x => !x[1]), v === 1); }, 1];

  /* ── 16. a6m_roman रोमन अंक ── */
  const RV = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  const ROM = n => { let s = ''; for (const [v, c] of [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { s += c; n -= v; } return s; };
  const ROK = s => s !== '' && /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(s);
  const RVAL = s => s.match(/CM|CD|XC|XL|IX|IV|[MDCLXVI]/g).reduce((a, p) => a + (p.length === 2 ? RV[p[1]] - RV[p[0]] : RV[p]), 0);
  const RADD = s => [...s].reduce((a, c) => a + RV[c], 0);   // the slip: every symbol added
  const RBAD = n => { const r = ROM(n), out = [r.replace('CM', 'DCCCC').replace('CD', 'CCCC').replace('XC', 'LXXXX').replace('XL', 'XXXX').replace('IX', 'VIIII').replace('IV', 'IIII')];
    if (n % 100 === 99) out.push(ROM(n - 99) + 'IC'); if (n % 100 === 49) out.push(ROM(n - 49) + 'IL'); if (n % 100 === 45) out.push(ROM(n - 45) + 'VL'); if (n % 100 === 95) out.push(ROM(n - 95) + 'VC');
    if (n % 1000 >= 990) out.push(ROM(n - n % 1000) + 'XM' + ROM(n % 10)); if (n % 1000 >= 490 && n % 1000 < 500) out.push(ROM(n - n % 1000) + 'XD' + ROM(n % 10));
    out.push(r.replace('IX', 'XI').replace('XL', 'LX').replace('XC', 'CX').replace('CD', 'DC')); return [...new Set(out)].filter(s => s !== r); };
  const RNUM = R => { for (let t = 0; t < 40; t++) { const n = R.ri(4, 1999); if (/[49]/.test(String(n)) || R.r() < 0.25) return n; } return 99; };
  K.a6_romanWrite = ['रोमन अंक लिहा व वाचा: 4 व 9 असलेल्या संख्या|Write and read Roman numerals: numbers with 4 and 9', (R, L) => {
    const n = R.r() < 0.25 ? R.pick([99, 199, 499, 999, 49, 449, 949, 1999, 494, 446, 1494]) : RNUM(R), r = ROM(n);
    if (R.r() < 0.6) { const w = [...RBAD(n), ROM(n + 1), ROM(n - 1), ROM(n + 10), ROM(Math.max(1, n - 10))].filter(s => s !== r);
      return G(R, `${n} ही संख्या रोमन अंकांत कशी लिहाल?`, `How is ${n} written in Roman numerals?`, r, w,
        [`${String(n).split('').map((d, i, a) => +d * 10 ** (a.length - 1 - i)).filter(Boolean).map(p => `${p} = ${ROM(p)}`).join(', ')}`, `→ ${r}`, '⚡ स्थानानुसार तुकडे करा: 900 = CM, 400 = CD, 90 = XC, 40 = XL, 9 = IX, 4 = IV; 99 = XCIX (IC नाही)|⚡ split by place: 900 = CM, 400 = CD, 90 = XC, 40 = XL, 9 = IX, 4 = IV; 99 = XCIX (not IC)']); }
    return G(R, `${r} या रोमन अंकाची किंमत किती?`, `What is the value of the Roman numeral ${r}?`, n, [RADD(r), n + 10, n - 10, n + 2, n - 2].filter(z => z > 0 && z !== n),
      [`${r.match(/CM|CD|XC|XL|IX|IV|[MDCLXVI]/g).map(p => `${p} = ${p.length === 2 ? RV[p[1]] - RV[p[0]] : RV[p]}`).join(', ')}`, `→ ${n}`, '⚡ लहान चिन्ह मोठ्याच्या आधी असेल तर ते वजा होते|⚡ a smaller symbol before a bigger one is subtracted']); }, 2];
  K.a6_romanOps = ['रोमन अंकांवर क्रिया: बेरीज, वजाबाकी, गुणाकार|Operations on Roman numerals: add, subtract, multiply', (R, L) => {
    const v = R.ri(0, 3);
    for (let t = 0; t < 40; t++) { let a = RNUM(R) % 600 + 1, b = RNUM(R) % 400 + 1, c = 0, op, res;
      if (v === 0) { op = '+'; res = a + b; } else if (v === 1) { if (a < b) [a, b] = [b, a]; if (a === b) continue; op = '−'; res = a - b; } else if (v === 2) { a = R.pick([5, 10, 50, 100, 4, 9, 12, 20, 40]); b = R.pick([2, 3, 4, 5, 6, 10]); op = '×'; res = a * b; }
      else { a = R.ri(20, 300); b = R.ri(5, 150); c = R.ri(1, 60); op = '+−'; res = a - b + c; if (res <= 0) continue; }
      if (res > 3999 || res <= 0) continue;
      const qr = op === '+−' ? `${ROM(a)} − ${ROM(b)} + ${ROM(c)}` : `${ROM(a)} ${op} ${ROM(b)}`, inNum = R.r() < 0.35, rr = ROM(res);
      const steps = [op === '+−' ? `${a} − ${b} + ${c} = ${res}` : `${ROM(a)} = ${a}, ${ROM(b)} = ${b} → ${a} ${op} ${b} = ${res}`, `${res} = ${rr}`, '⚡ आधी संख्येत बदला, क्रिया करा, मग पुन्हा रोमनमध्ये लिहा|⚡ change to numbers, work it out, then write it back in Roman'];
      if (inNum) return G(R, `${qr} = ? (उत्तर संख्येत)`, `${qr} = ? (answer as a number)`, res, [res + 10, res - 10, op === '+' ? RADD(ROM(a)) + RADD(ROM(b)) : res + 2, res + 100 > 3999 ? res - 1 : res + 100].filter(z => z > 0 && z !== res), steps);
      return G(R, `${qr} = ? (रोमन अंकांत)`, `${qr} = ? (in Roman numerals)`, rr, [...RBAD(res), ROM(res + 10), ROM(res > 10 ? res - 10 : res + 5), ROM(res + 1)].filter(s => s !== rr), steps); }
    return null; }, 3];
  const RBADS = R => { for (let t = 0; t < 40; t++) { const n = RNUM(R), b = R.pick(RBAD(n)); if (b && !ROK(b)) return [b, n]; } return ['IC', 99]; };
  K.a6_romanBad = ['चुकीचा रोमन अंक ओळखा|Spot the wrongly written Roman numeral', (R, L) => {
    const v = R.ri(0, 1);
    if (v === 0) { const extra = R.pick(['VV', 'LL', 'DD', 'IIII', 'XXXX', 'VX', 'LC', 'DM', 'IIX', 'XVV', 'IL', 'IC', 'XM']), [b] = R.r() < 0.5 ? [extra] : RBADS(R), ok = new Set(); while (ok.size < 3) ok.add(ROM(RNUM(R)));
      return G(R, 'खालीलपैकी कोणता रोमन अंक योग्य प्रकारे लिहिलेला नाही?', 'Which of these Roman numerals is NOT written correctly?', b, [...ok], [...[...ok].map(s => `${s} = ${RVAL(s)} ✓`), `${b} ✗ — ${LNG('V, L, D पुन्हा लिहीत नाहीत व वजा करत नाहीत; I फक्त V, X च्या आधी; X फक्त L, C च्या आधी; C फक्त D, M च्या आधी; एक चिन्ह 3 पेक्षा जास्त वेळा नाही', 'V, L, D are never repeated or subtracted; I only before V and X; X only before L and C; C only before D and M; no symbol more than 3 times')}`]); }
    const n = RNUM(R), r = ROM(n), bad = RBAD(n).filter(s => !ROK(s)); if (bad.length < 1) return null; const w = bad.concat(RBAD(n + 1).filter(s => !ROK(s)), [ROM(n).replace(/I$/, 'IIII'), 'X' + r].filter(s => !ROK(s)));
    return G(R, `${n} साठी योग्य रोमन अंक कोणता?`, `Which is the correct Roman numeral for ${n}?`, r, w.concat([ROM(n + 1), ROM(n + 10)]).filter(s => s !== r).slice(0, 6), [`${n} = ${r}`]); }, 2];
  const ROM_F = [
    ['V, L व D ही चिन्हे पुन्हा पुन्हा लिहिली जात नाहीत.|V, L and D are never repeated.', 1, 'VV = X असे लिहीत नाही|VV is written X'],
    ['I, X, C व M ही चिन्हे जास्तीत जास्त तीन वेळा लागोपाठ लिहितात.|I, X, C and M are repeated at most three times in a row.', 1, '4 = IV, IIII नाही|4 = IV, not IIII'],
    ['I हे फक्त V व X च्या आधी लिहून वजा करतात.|I is subtracted only when written before V and X.', 1, '99 = XCIX, IC नाही|99 = XCIX, not IC'],
    ['X हे फक्त L व C च्या आधी वजा करतात.|X is subtracted only before L and C.', 1, '40 = XL, 90 = XC'],
    ['C हे फक्त D व M च्या आधी वजा करतात.|C is subtracted only before D and M.', 1, '400 = CD, 900 = CM'],
    ['V, L व D कधीही वजा करत नाहीत.|V, L and D are never subtracted.', 1, '45 = XLV, VL नाही|45 = XLV, not VL'],
    ['रोमन अंकांत शून्यासाठी चिन्ह नाही.|There is no symbol for zero in Roman numerals.', 1, 'I, V, X, L, C, D, M — शून्य नाही|I, V, X, L, C, D, M — no zero'],
    ['मोठ्या चिन्हानंतर लहान चिन्ह आले तर ते मिळवतात.|A smaller symbol after a bigger one is added.', 1, 'VI = 5 + 1 = 6'],
    ['V हे चिन्ह दोनदा लिहिता येते: VV = 10.|V can be written twice: VV = 10.', 0, '10 = X'],
    ['IL म्हणजे 49.|IL means 49.', 0, '49 = XLIX'], ['X चिन्ह चार वेळा लागोपाठ लिहिता येते.|X can be written four times in a row.', 0, '40 = XL'],
    ['रोमन अंकांत शून्यासाठी O हे चिन्ह वापरतात.|O is the Roman symbol for zero.', 0, 'शून्यासाठी चिन्ह नाही|there is no zero'],
    ['L हे C च्या आधी लिहून 50 मिळतात: LC = 50.|L written before C gives 50: LC = 50.', 0, '50 = L; L कधीही वजा होत नाही|50 = L; L is never subtracted'],
    ['मोठ्या चिन्हाआधी लहान चिन्ह आले तर ते मिळवतात.|A smaller symbol before a bigger one is added.', 0, 'IV = 5 − 1: ते वजा होते|IV = 5 − 1: it is subtracted'],
  ];
  K.a6_romanRule = ['रोमन अंकांचे नियम: विधाने|Rules of Roman numerals: statements', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 0) { const t = twoOf(R, ROM_F); return t && stmt2(R, 'रोमन अंकांविषयी|About Roman numerals:', t[0], t[1]); }
    if (v === 1) { const f4 = fourOf(R, ROM_F); return f4 && stmt4(R, 'रोमन अंकांविषयी|About Roman numerals:', f4); }
    return pick4(R, 'रोमन अंकांविषयी|About Roman numerals:', ROM_F.filter(x => x[1]), ROM_F.filter(x => !x[1]), R.r() < 0.5); }, 1];
  K.a6_romanCmp = ['रोमन अंकांची तुलना: सर्वांत मोठा / लहान, चढता क्रम|Comparing Roman numerals: greatest, smallest, ascending order', (R, L) => {
    const ns = new Set(); while (ns.size < 4) ns.add(RNUM(R) % 500 + 1); const a = [...ns], big = R.r() < 0.5, v = R.ri(0, 2);
    if (v < 2) { const k = big ? Math.max(...a) : Math.min(...a);
      return G(R, `खालीलपैकी सर्वांत ${big ? 'मोठा' : 'लहान'} रोमन अंक कोणता?`, `Which of these Roman numerals is the ${big ? 'greatest' : 'smallest'}?`, ROM(k), a.filter(z => z !== k).map(ROM), [...a.map(z => `${ROM(z)} = ${z}`), '⚡ अक्षरांची संख्या नव्हे, किंमत पाहा: LXXXVIII (88) < XC (90)|⚡ look at the value, not the length: LXXXVIII (88) < XC (90)']); }
    const asc = a.slice().sort((x, y) => x - y), s = asc.map(ROM).join(', '), w = new Set(); for (let t = 0; w.size < 3 && t < 50; t++) { const p = R.shuffle(asc.slice()).map(ROM).join(', '); if (p !== s) w.add(p); }
    return G(R, `${R.shuffle(a.slice()).map(ROM).join(', ')} हे रोमन अंक चढत्या क्रमाने लावा.`, `Arrange in ascending order: ${R.shuffle(a.slice()).map(ROM).join(', ')}`, s, [...w], asc.map(z => `${ROM(z)} = ${z}`)); }, 1];

  /* ── 17. a6m_angle रेषा, कोन व कोनांचे प्रकार ── */
  // own angle figures: rays from one point at TRUE angles (degrees counter-clockwise from east). Each ray is
  // <line class="ray" data-r=i>, each marked angle <path class="arc" data-r1 data-r2 (counter-clockwise from r1 to r2) data-v data-k>.
  const PT = (cx, cy, r, a) => [+(cx + r * Math.cos(a * Math.PI / 180)).toFixed(2), +(cy - r * Math.sin(a * Math.PI / 180)).toFixed(2)];
  function raysBody(cx, cy, angs, marks, len, names) {
    let b = '';
    angs.forEach((a, i) => { const [x2, y2] = PT(cx, cy, len, a); b += `<line class="ray" data-r="${i}" x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="#222" stroke-width="2"/>`;
      if (names && names[i]) { const [tx, ty] = PT(cx, cy, len + 12, a); b += TXF(tx, ty + 5, names[i], 'font-weight="700"'); } });
    marks.forEach(([i, j, v, k, lab], n) => { const a1 = angs[i], a2 = angs[j], d = ((a2 - a1) % 360 + 360) % 360, r = (marks.length > 3 ? 20 : 24) + (n % 2) * 7, [x1, y1] = PT(cx, cy, r, a1), [x2, y2] = PT(cx, cy, r, a2), [tx, ty] = PT(cx, cy, r + (d < 40 ? 30 : 20), a1 + d / 2);
      b += `<path class="arc" data-r1="${i}" data-r2="${j}"${v ? ` data-v="${v}" data-k="${k}"` : ''} d="M${x1} ${y1} A${r} ${r} 0 ${d > 180 ? 1 : 0} 0 ${x2} ${y2}" fill="none" stroke="#b45309" stroke-width="1.6"/>`;
      if (lab) b += TXF(tx, ty + 5, lab, 'fill="#b45309" font-weight="700" font-size="13"'); });
    return b + `<circle cx="${cx}" cy="${cy}" r="3" fill="#222"/>`;
  }
  const figRays = (w, h, cx, cy, angs, marks, ask, names, len = 110) => SVG(w, h, raysBody(cx, cy, angs, marks, len, names), ` data-ask="${ask}" data-cx="${cx}" data-cy="${cy}"`);
  const ATYPES = [['लघुकोन', 'acute angle'], ['काटकोन', 'right angle'], ['विशालकोन', 'obtuse angle'], ['सरळकोन', 'straight angle'], ['प्रविशाल कोन', 'reflex angle'], ['पूर्ण कोन', 'complete angle']];
  const atype = d => (d < 90 ? 0 : d === 90 ? 1 : d < 180 ? 2 : d === 180 ? 3 : d < 360 ? 4 : 5);
  const AT = i => LNG(ATYPES[i][0], ATYPES[i][1]);
  K.a6_compSupp = ['कोटिकोन व पूरककोन: कोटिकोनाचा पूरककोन, फरक दिला, k पट|Complement and supplement: supplement of the complement, given the difference, k times', (R, L) => {
    const v = R.ri(0, 3);
    if (v === 0) { const a = R.ri(5, 85), sup = R.r() < 0.5, x = sup ? 180 - a : 90 - a;
      return G(R, `${DEG(a)} च्या कोनाचा ${sup ? 'पूरककोन' : 'कोटिकोन'} किती?`, `What is the ${sup ? 'supplement' : 'complement'} of ${DEG(a)}?`, DEG(x), [sup ? 90 - a : 180 - a, 360 - a, x + 10, a].filter(z => z > 0 && z !== x).map(DEG),
        [sup ? 'पूरककोन = 180° − कोन|supplement = 180° − angle' : 'कोटिकोन = 90° − कोन|complement = 90° − angle', `${sup ? 180 : 90} − ${a} = ${x}`, '⚡ को-टि = 90 (काटकोन), पू-रक = 180 (सरळकोन)|⚡ Complement → Corner (90°), Supplement → Straight (180°)']); }
    if (v === 1) { const base = R.pick([[90, 'काटकोनाचा', 'a right angle'], [180, 'सरळकोनाचा', 'a straight angle'], [360, 'पूर्ण कोनाचा', 'a complete angle']]), fr2 = R.pick([[1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [1, 9], [1, 10], [2, 9], [1, 12], [1, 18]]), a = base[0] * fr2[0] / fr2[1];
      if (!Number.isInteger(a) || a >= 90 || a <= 0) return null; const c = 90 - a, sc = 180 - c, kind = R.ri(0, 2);
      const say = LNG(`${base[1]} ${fs(fr2)} भाग`, `${fs(fr2)} of ${base[2]}`);
      if (kind === 0) return G(R, `${say} असलेल्या कोनाच्या कोटिकोनाचा पूरककोन किती?`, `What is the supplement of the complement of ${say}?`, DEG(sc), [c, 180 - a, 90 + c, sc - 10, 270 - a + 10].filter(z => z > 0 && z !== sc).map(DEG),
        [`${LNG('कोन', 'angle')} = ${base[0]} × ${fs(fr2)} = ${a}°`, `${LNG('कोटिकोन', 'complement')} = 90 − ${a} = ${c}°`, `${LNG('त्याचा पूरककोन', 'its supplement')} = 180 − ${c} = ${sc}°`, `पद्धत 2: कोटिकोनाचा पूरककोन = 90° + कोन = 90 + ${a} = ${sc}°|Method 2: supplement of the complement = 90° + angle = 90 + ${a} = ${sc}°`]);
      if (kind === 1) return G(R, `${say} असलेल्या कोनाचा कोटिकोन किती?`, `What is the complement of ${say}?`, DEG(c), [180 - a, a, 90 + a, c + 10].filter(z => z > 0 && z !== c).map(DEG), [`${base[0]} × ${fs(fr2)} = ${a}°`, `90 − ${a} = ${c}°`]);
      return G(R, `${say} असलेल्या कोनाचा पूरककोन किती?`, `What is the supplement of ${say}?`, DEG(180 - a), [90 - a, a, 180 + a, 170 - a].filter(z => z > 0 && z !== 180 - a).map(DEG), [`${base[0]} × ${fs(fr2)} = ${a}°`, `180 − ${a} = ${180 - a}°`]); }
    if (v === 2) { const T = R.pick([90, 180]), dd = R.ri(1, T === 90 ? 30 : 60) * 2, big = (T + dd) / 2, sm = (T - dd) / 2, askBig = R.r() < 0.5, x = askBig ? big : sm;
      return G(R, `दोन ${T === 90 ? 'कोटिकोनांमधील' : 'पूरककोनांमधील'} फरक ${DEG(dd)} आहे. त्यांपैकी ${askBig ? 'मोठा' : 'लहान'} कोन किती?`, `Two ${T === 90 ? 'complementary' : 'supplementary'} angles differ by ${DEG(dd)}. What is the ${askBig ? 'larger' : 'smaller'} angle?`, DEG(x), [askBig ? sm : big, T - dd, dd, (T + dd) / 2 + dd].filter(z => z > 0 && z !== x).map(DEG),
        [`${LNG('बेरीज', 'sum')} ${T}°, ${LNG('फरक', 'difference')} ${dd}°`, `${LNG('मोठा', 'larger')} = (${T} + ${dd}) ÷ 2 = ${big}°, ${LNG('लहान', 'smaller')} = (${T} − ${dd}) ÷ 2 = ${sm}°`, `तपासा: ${big} + ${sm} = ${T}|check: ${big} + ${sm} = ${T}`]); }
    const f = R.pick([['eqc', 45], ['k', 0], ['ks', 0]]);
    if (f[0] === 'eqc') return G(R, 'एक कोन त्याच्या कोटिकोनाएवढा आहे. तो कोन किती अंशांचा?', 'An angle is equal to its complement. What is the angle?', DEG(45), [90, 30, 60, 180].map(DEG), ['x + x = 90 → x = 45°']);
    if (f[0] === 'k') { const k = R.pick([2, 4, 5, 8, 9, 14, 17]), x = 90 / (k + 1);
      return G(R, `एका कोनाचा कोटिकोन त्या कोनाच्या ${k} पट आहे. तो कोन किती?`, `The complement of an angle is ${k} times the angle. What is the angle?`, DEG(x), [90 - x, 90 / k, 180 / (k + 1), x + 5].filter(z => ok3(z) && z !== x).map(z => DEG(+z.toFixed(1))), [`x + ${k}x = 90 → ${k + 1}x = 90 → x = ${D(x)}°`]); }
    const k = R.pick([2, 3, 4, 5, 8, 9]), x = 180 * k / (k + 1);
    return G(R, `एक कोन त्याच्या पूरककोनाच्या ${k} पट आहे. तो कोन किती?`, `An angle is ${k} times its supplement. What is the angle?`, DEG(x), [180 - x, 90 * k / (k + 1), x - 10, 180 / k].filter(z => ok3(z) && z !== x).map(z => DEG(+z.toFixed(1))), [`${LNG('पूरककोन', 'supplement')} = y, ${LNG('कोन', 'angle')} = ${k}y → ${k + 1}y = 180 → y = ${D(180 / (k + 1))}`, `${LNG('कोन', 'angle')} = ${k} × ${D(180 / (k + 1))} = ${D(x)}°`]); }, 3];
  K.a6_angleType = ['कोनाचा प्रकार: मापावरून, "काटकोनापेक्षा जास्त", भागावरून|Type of angle: from the measure, "more than a right angle", from a part', (R, L) => {
    const v = R.ri(0, 2), keep = [0, 1, 2, 3, 4, 5].map(AT);
    let d, q, st;
    if (v === 0) { d = R.pick([R.ri(1, 89), 90, R.ri(91, 179), 180, R.ri(181, 359), 360]); q = [`${DEG(d)} मापाचा कोन कोणत्या प्रकारचा आहे?`, `What type of angle measures ${DEG(d)}?`]; st = `${DEG(d)}`; }
    else if (v === 1) { const base = R.pick([[90, 'काटकोनापेक्षा', 'a right angle'], [180, 'सरळकोनापेक्षा', 'a straight angle'], [360, 'पूर्ण कोनापेक्षा', 'a complete angle']]), more = base[0] === 360 ? false : R.r() < 0.5, x = R.ri(1, 8) * 10 + (R.r() < 0.5 ? 5 : 0);
      d = more ? base[0] + x : base[0] - x; if (d <= 0) return null;
      q = [`एक कोन ${base[1]} ${x}° ने ${more ? 'मोठा' : 'लहान'} आहे. तो कोणत्या प्रकारचा कोन आहे?`, `An angle is ${x}° ${more ? 'more' : 'less'} than ${base[2]}. What type of angle is it?`]; st = `${base[0]} ${more ? '+' : '−'} ${x} = ${d}°`; }
    else { const base = R.pick([[90, 'काटकोनाचा', 'a right angle'], [180, 'सरळकोनाचा', 'a straight angle'], [360, 'पूर्ण कोनाचा', 'a complete angle']]), f2 = R.pick([[1, 2], [2, 3], [3, 4], [1, 3], [4, 3], [3, 2], [5, 4], [1, 4], [2, 1]]); d = base[0] * f2[0] / f2[1]; if (!Number.isInteger(d) || d > 360) return null;
      q = [`${base[1]} ${fs(f2)} पट असलेला कोन कोणत्या प्रकारचा?`, `What type of angle is ${fs(f2)} of ${base[2]}?`]; st = `${base[0]} × ${fs(f2)} = ${d}°`; }
    const i = atype(d), pick = R.shuffle([0, 1, 2, 3, 4, 5].filter(j => j !== i)).slice(0, 3).concat(i).sort((a, b) => a - b).map(AT);
    return G(R, q[0], q[1], AT(i), [], [st, `${LNG('लघुकोन < 90° = काटकोन < विशालकोन < 180° = सरळकोन < प्रविशाल कोन < 360° = पूर्ण कोन', 'acute < 90° = right < obtuse < 180° = straight < reflex < 360° = complete')}`, `→ ${AT(i)}`], { keep: pick }); }, 2];
  K.a6_clockType = ['घड्याळातील काट्यांमधील कोनाचा प्रकार|Type of angle between the clock hands', (R, L) => {
    for (let t = 0; t < 40; t++) { const h = R.ri(1, 12), m = R.pick([0, 0, 15, 30, 45, 10, 20, 40, 50]), raw = Math.abs(30 * (h % 12) - 5.5 * m), d = Math.min(raw, 360 - raw); if (d === 0) continue;
      const i = atype(d), opts = [0, 1, 2, 3].map(AT), tm = `${h}:${String(m).padStart(2, '0')}`;
      if (i > 3) continue;
      return G(R, `घड्याळात ${tm} वाजले असताना तास काटा व मिनिट काटा यांच्यामधील (लहान) कोन कोणत्या प्रकारचा असतो?`, `At ${tm}, what type of angle do the hour hand and the minute hand make (the smaller angle)?`, AT(i), [],
        [`${LNG('मिनिट काटा', 'minute hand')}: ${m} × 6 = ${6 * m}° · ${LNG('तास काटा', 'hour hand')}: ${h % 12} × 30 + ${m} × ½ = ${D(30 * (h % 12) + m / 2)}°`, `${LNG('फरक', 'difference')} = ${D(raw)}°${raw > 180 ? ` → 360 − ${D(raw)} = ${D(d)}°` : ''}`, `${D(d)}° → ${AT(i)}`, '⚡ तास काटाही पुढे सरकतो: दर मिनिटाला ½°|⚡ the hour hand moves too: ½° every minute'], { keep: opts }); }
    return null; }, 2];
  // figure: angles on a straight line, around a point, or at crossing lines — drawn to true angle
  const coef = k => (k === 1 ? 'x' : `${k}x`);
  K.a6_angleFig = ['आकृतीतील कोन: सरळ रेषेवर, बिंदूभोवती, छेदणाऱ्या रेषा (आकृती)|Angles in a figure: on a straight line, round a point, crossing lines (figure)', (R, L) => {
    const v = R.ri(0, 3);
    if (v === 0) { for (let t = 0; t < 40; t++) { const a = R.ri(5, 14) * 5, b = R.ri(5, 14) * 5, x = 180 - a - b; if (x < 30) continue;
        const angs = [0, a, a + x, 180], fig = figRays(340, 180, 170, 150, angs, [[0, 1, '', 1, DEG(a)], [1, 2, 'x', 1, 'x'], [2, 3, '', 1, DEG(b)]], 'x', ['B', 'C', 'D', 'A'], 120);
        return G(R, `आकृतीमध्ये AOB ही सरळ रेषा आहे, ∠BOC = ${a}° व ∠DOA = ${b}°. x ची किंमत किती?`, `In the figure, AOB is a straight line, ∠BOC = ${a}° and ∠DOA = ${b}°. What is the value of x?`, DEG(x), [360 - a - b, 90 - (a + b) / 2 > 0 ? 90 - (a + b) / 2 : x + 20, x + 10, x - 10, a + b].filter(z => z > 0 && ok3(z) && z !== x).map(DEG),
          [`${LNG('सरळ रेषेवरील कोनांची बेरीज', 'angles on a straight line add to')} 180°`, `x = 180 − ${a} − ${b} = ${x}°`], { fig }); }
      return null; }
    if (v === 1) { const K3 = R.pick([[1, 2, 3], [2, 3, 4], [1, 1, 2], [1, 3, 5], [1, 2, 2], [3, 4, 5], [2, 3, 5], [1, 2, 6], [2, 2, 5]]), s = sum(K3), x = 180 / s; if (!Number.isInteger(x) || Math.min(...K3) * x < 20) return null;
      const ks = R.shuffle(K3.slice()), angs = [0, ks[0] * x, (ks[0] + ks[1]) * x, 180], ask = R.r() < 0.6 ? 'x' : `${Math.max(...K3)}x`, val = ask === 'x' ? x : Math.max(...K3) * x;
      const fig = figRays(340, 180, 170, 150, angs, [[0, 1, 'x', ks[0], coef(ks[0])], [1, 2, 'x', ks[1], coef(ks[1])], [2, 3, 'x', ks[2], coef(ks[2])]], ask, ['B', '', '', 'A'], 120);
      return G(R, `आकृतीमध्ये AOB ही सरळ रेषा आहे व तिच्यावर ${ks.map(coef).join(', ')} हे कोन आहेत. ${ask === 'x' ? 'x ची किंमत किती' : 'सर्वांत मोठा कोन किती'}?`, `In the figure, AOB is a straight line with the angles ${ks.map(coef).join(', ')} on it. ${ask === 'x' ? 'What is the value of x' : 'What is the largest angle'}?`, DEG(val), [ask === 'x' ? 360 / s : x, val + 10, 180 / (s + 1) > 0 && ok3(180 / (s + 1)) ? 180 / (s + 1) : val + 20, ask === 'x' ? 2 * x : Math.min(...K3) * x, val - 5].filter(z => z > 0 && ok3(z) && z !== val).map(DEG),
        [`${K3.map(coef).join(' + ')} = 180°`, `${s}x = 180 → x = ${x}°`, ...(ask === 'x' ? [] : [`${LNG('सर्वांत मोठा', 'largest')} = ${Math.max(...K3)} × ${x} = ${val}°`])], { fig }); }
    if (v === 2) { for (let t = 0; t < 60; t++) { const n = R.ri(4, 5), gs = Array.from({ length: n - 1 }, () => R.ri(6, 22) * 5), x = 360 - sum(gs); if (x < 35 || x > 160) continue;
        const two = R.r() < 0.5 && n === 5, seq = R.shuffle([...gs.map((g, i) => [g, i]), [x, -1]]); let acc = R.ri(0, 17) * 5; const angs = [], marks = [];
        seq.forEach(() => { angs.push(acc % 360); }); for (let i = 0; i < n; i++) { angs[i] = acc % 360; acc += seq[i][0]; }
        let xy = -1; if (two) xy = seq.findIndex(s => s[1] === 0);
        seq.forEach((s, i) => { const j = (i + 1) % n; if (s[1] === -1) marks.push([i, j, 'x', 1, 'x']); else if (i === xy) marks.push([i, j, 'y', 1, 'y']); else marks.push([i, j, '', 1, DEG(s[0])]); });
        if (two) { const y = gs[0], xs = x + y, fig = figRays(340, 260, 170, 130, angs, marks, 'x+y', null);
          return G(R, `आकृतीमध्ये O बिंदूभोवती x, y व ${gs.slice(1).map(DEG).join(', ')} हे कोन आहेत. x + y = ?`, `In the figure, the angles x, y and ${gs.slice(1).map(DEG).join(', ')} are round the point O. What is x + y?`, DEG(xs), [180 - (360 - xs), xs + 10, xs - 10, 360 - xs].filter(z => z > 0 && z !== xs).map(DEG),
            [`${LNG('एका बिंदूभोवतीच्या कोनांची बेरीज', 'angles round a point add to')} 360°`, `x + y = 360 − (${gs.slice(1).join(' + ')}) = ${xs}°`, '⚡ x व y वेगवेगळे काढायची गरज नाही|⚡ no need to find x and y separately'], { fig }); }
        const fig = figRays(340, 260, 170, 130, angs, marks, 'x', null);
        return G(R, `आकृतीमध्ये O बिंदूभोवती x व ${gs.map(DEG).join(', ')} हे कोन आहेत. x ची किंमत किती?`, `In the figure, the angles x and ${gs.map(DEG).join(', ')} are round the point O. What is the value of x?`, DEG(x), [180 - sum(gs) > 0 ? 180 - sum(gs) : x + 20, x + 10, x - 10, 360 - x].filter(z => z > 0 && z !== x).map(DEG),
          [`${LNG('एका बिंदूभोवतीच्या कोनांची बेरीज', 'angles round a point add to')} 360°`, `x = 360 − (${gs.join(' + ')}) = 360 − ${sum(gs)} = ${x}°`], { fig }); }
      return null; }
    const a = R.ri(6, 15) * 5, th = R.ri(0, 5) * 10, angs = [th, th + a, th + 180, th + 180 + a], ask = R.pick(['x', 'y', 'x+y']), val = ask === 'x' ? a : ask === 'y' ? 180 - a : 180;
    const fig = figRays(340, 260, 170, 130, angs, [[0, 1, '', 1, DEG(a)], [2, 3, 'x', 1, 'x'], [1, 2, 'y', 1, 'y']], ask, null);
    return G(R, `आकृतीमध्ये दोन रेषा O बिंदूत छेदतात व एक कोन ${DEG(a)} आहे. ${ask} = ?`, `In the figure, two lines cross at O and one angle is ${DEG(a)}. What is ${ask}?`, DEG(val), [ask === 'x' ? 180 - a : a, 90 - a > 0 ? 90 - a : 360 - a, val + 10, ask === 'x+y' ? 2 * a : 360 - val].filter(z => z > 0 && z !== val).map(DEG),
      [`x ${LNG('हा', 'is the')} ${DEG(a)} ${LNG('चा विरुद्ध कोन → x =', 'vertically opposite angle → x =')} ${a}°`, `y ${LNG('व', 'and')} ${DEG(a)} ${LNG('सरळ रेषेवर → y = 180 −', 'lie on a straight line → y = 180 −')} ${a} = ${180 - a}°`, ...(ask === 'x+y' ? [`x + y = ${a} + ${180 - a} = 180°`] : []), '⚡ विरुद्ध कोन समान; शेजारचे कोन मिळून 180°|⚡ opposite angles are equal; neighbouring angles add to 180°'], { fig }); }, 3];
  // figure: four small angles, one marked angle each — which one is reflex / three right angles / acute
  K.a6_reflexFig = ['कोणत्या आकृतीतील दर्शवलेला कोन दोन काटकोनांपेक्षा मोठा? (आकृती)|Which marked angle is more than two right angles? (figure)', (R, L) => {
    const v = R.ri(0, 2), LT = R.shuffle('ABCDEFGHJKLMNPQRSTUVWXYZ'.split('')), AB = [0, 1, 2, 3].map(i => `∠${LT[3 * i]}${LT[3 * i + 1]}${LT[3 * i + 2]}`);
    const want = v === 0 ? R.ri(19, 33) * 10 : v === 1 ? 270 : R.ri(3, 8) * 10, others = v === 2 ? [R.pick([90, 100, 120, 135, 150]), 180, R.pick([200, 240, 300])] : [R.pick([40, 60, 75, 90]), R.pick([110, 135, 150, 180]), v === 1 ? R.pick([180, 225, 300]) : R.pick([90, 120, 160])];
    const ds = R.shuffle([want, ...others]), k = ds.indexOf(want); let b = '';
    ds.forEach((d, i) => { const ox = (i % 2) * 170, oy = Math.floor(i / 2) * 125, cx = ox + 85, cy = oy + 68, a1 = R.ri(0, 7) * 15;
      b += `<g class="sub" data-name="${AB[i]}" data-cx="${cx}" data-cy="${cy}">${raysBody(cx, cy, [a1, a1 + d], [[0, 1, '', 1, '']], 40, [LT[3 * i], LT[3 * i + 2]])}</g>`;
      const [vx, vy] = PT(cx, cy, 15, a1 + d / 2 + 180); b += TXF(vx, vy + 5, LT[3 * i + 1], 'font-weight="700" font-size="13"'); });
    const rule = v === 0 ? 'gt180' : v === 1 ? 'eq270' : 'lt90', fig = SVG(340, 250, b + '<line x1="170" y1="0" x2="170" y2="250" stroke="#ccc"/><line x1="0" y1="125" x2="340" y2="125" stroke="#ccc"/>', ` data-ask="sub:${rule}"`);
    const nl = AB.join(', '), q = v === 0 ? [`आकृतीत कंसाने ${nl} हे कोन दाखवले आहेत. यांपैकी कोणता कोन दोन काटकोनांपेक्षा मोठा (प्रविशाल कोन) आहे?`, `The arcs in the figure mark the angles ${nl}. Which of them is more than two right angles (a reflex angle)?`]
      : v === 1 ? [`आकृतीत कंसाने ${nl} हे कोन दाखवले आहेत. यांपैकी कोणता कोन तीन काटकोनांएवढा आहे?`, `The arcs in the figure mark the angles ${nl}. Which of them is equal to three right angles?`] : [`आकृतीत कंसाने ${nl} हे कोन दाखवले आहेत. यांपैकी कोणता कोन लघुकोन आहे?`, `The arcs in the figure mark the angles ${nl}. Which of them is an acute angle?`];
    return G(R, q[0], q[1], AB[k], [], [...ds.map((d, i) => `${AB[i]} = ${d}° — ${AT(atype(d))}`), v === 1 ? LNG('3 काटकोन = 3 × 90° = 270°', '3 right angles = 3 × 90° = 270°') : LNG('2 काटकोन = 180°; कंस कोणत्या बाजूला आहे ते पाहा', '2 right angles = 180°; look at which side the arc is on')], { keep: AB, fig }); }, 1];
  // figure: rays from O on one side of line AB — how many acute / obtuse / right angles
  K.a6_angleCount = ['आकृतीतील लघुकोन / विशालकोन मोजा (आकृती)|Count the acute or obtuse angles in a figure (figure)', (R, L) => {
    for (let t = 0; t < 60; t++) { const n = R.ri(2, 3), inner = []; while (inner.length < n) { const a = R.ri(3, 33) * 5; if (inner.every(b => Math.abs(a - b) >= 25)) inner.push(a); } inner.sort((a, b) => a - b);
      const angs = [0, ...inner, 180]; if (angs.slice(1).some((a, i) => a - angs[i] < 25)) continue;
      const pairs = []; for (let i = 0; i < angs.length; i++) for (let j = i + 1; j < angs.length; j++) if (!(i === 0 && j === angs.length - 1)) pairs.push(angs[j] - angs[i]);
      const kind = R.pick(['acute', 'obtuse', 'acute', 'right']), cnt = pairs.filter(d => (kind === 'acute' ? d < 90 : kind === 'obtuse' ? d > 90 && d < 180 : d === 90)).length; if (kind === 'right' && !cnt) continue;
      const names = ['B', ...'CDE'.slice(0, n).split(''), 'A'], fig = figRays(340, 180, 170, 150, angs, [], `cnt:${kind}`, names, 120);
      const kn = kind === 'acute' ? ['लघुकोन', 'acute angles'] : kind === 'obtuse' ? ['विशालकोन', 'obtuse angles'] : ['काटकोन', 'right angles'];
      const said = inner.map((a, i) => `∠BO${names[i + 1]} = ${a}°`).join(', ');
      return G(R, `आकृतीत AOB ही सरळ रेषा आहे आणि O मधून किरण काढले आहेत: ${said}. आकृतीत एकूण किती ${kn[0]} आहेत?`, `In the figure, AOB is a straight line and rays are drawn from O: ${said}. How many ${kn[1]} are there in the figure?`, cnt, [cnt + 1, cnt - 1, pairs.length, cnt + 2].filter(z => z >= 0 && z !== cnt),
        [`${LNG('किरण', 'rays')}: ${names.map(z => `O${z}`).join(', ')} → ${LNG('जोड्या', 'pairs')} ${pairs.length} (${LNG('सरळकोन AOB सोडून', 'leaving out the straight angle AOB')})`, `${LNG('कोन', 'angles')}: ${pairs.map(DEG).join(', ')}`, `${kn[1].replace(/^./, c => c.toUpperCase())}: ${cnt}`, '⚡ प्रत्येक किरणापासून पुढचे सर्व किरण क्रमाने घ्या, एकही जोडी सुटू देऊ नका|⚡ pair each ray with every ray after it, in order, so no pair is missed'], { fig }); }
    return null; }, 1];
  K.a6_angleMatch = ['कोनाचे माप ↔ प्रकार: जोड्या लावा|Measure of an angle ↔ its type: match the lists', (R, L) => {
    const ts = R.shuffle([0, 1, 2, 3, 4, 5]).slice(0, 4), ms = { 0: R.ri(10, 85), 1: 90, 2: R.ri(95, 175), 3: 180, 4: R.ri(19, 35) * 10, 5: 360 };
    const pairs = ts.map(i => [R.r() < 0.3 && i === 1 ? LNG('सरळकोनाचा अर्धा', 'half a straight angle') : R.r() < 0.3 && i === 3 ? LNG('दोन काटकोन', 'two right angles') : DEG(ms[i]), AT(i)]);
    return match4(R, 'माप|Measure', 'प्रकार|Type', pairs); }, 1];
  const LINE_F = [
    ['एका बिंदूतून असंख्य रेषा काढता येतात.|Countless lines can be drawn through one point.', 1, 'रेषा कोणत्याही दिशेने जाऊ शकते|a line can go in any direction'],
    ['दोन भिन्न बिंदूंतून एकच रेषा जाते.|Exactly one line passes through two different points.', 1, 'दोन बिंदू रेषा ठरवतात|two points fix a line'],
    ['रेषाखंडाला दोन अंत्यबिंदू असतात.|A line segment has two end points.', 1, 'रेषाखंड AB: A व B|segment AB: A and B'],
    ['किरणाला एकच आरंभबिंदू असतो.|A ray has only one end point (its start).', 1, 'किरण एका बाजूने अमर्याद|a ray goes on without end on one side'],
    ['रेषेला अंत्यबिंदू नसतो.|A line has no end point.', 1, 'रेषा दोन्ही बाजूंनी अमर्याद|a line goes on both ways'],
    ['रेषाखंडाला एकच मध्यबिंदू असतो.|A line segment has exactly one midpoint.', 1, 'ठरावीक लांबी → एक मध्य|fixed length → one middle'],
    ['दोन भिन्न रेषा जास्तीत जास्त एका बिंदूत छेदतात.|Two different lines meet in at most one point.', 1, 'दोन बिंदूंत भेटल्या तर त्या एकच रेषा|meeting at two points would make them the same line'],
    ['समांतर रेषा कितीही वाढवल्या तरी एकमेकींना छेदत नाहीत.|Parallel lines never meet, however far they are drawn.', 1, 'समांतर रेषांतील अंतर सारखे|the gap between parallel lines stays the same'],
    ['एकाच बिंदूतून जाणाऱ्या तीन किंवा जास्त रेषांना एकसंपाती रेषा म्हणतात.|Three or more lines through one point are called concurrent lines.', 1, 'एक-संपात = एक सामाईक बिंदू|concurrent = one common point'],
    ['एकाच रेषेवरील बिंदूंना एकरेषीय बिंदू म्हणतात.|Points on the same line are called collinear points.', 1, 'एक-रेषीय|co-linear'],
    ['टेबलाचा वरचा सपाट पृष्ठभाग हे प्रतलाच्या भागाचे उदाहरण आहे.|The flat top of a table is an example of a part of a plane.', 1, 'प्रतल = सर्व दिशांना पसरलेला सपाट पृष्ठभाग|a plane is a flat surface spreading in every direction'],
    ['किरणाला दोन अंत्यबिंदू असतात.|A ray has two end points.', 0, 'किरणाला एकच आरंभबिंदू|a ray has one end point'],
    ['रेषेची लांबी मोजपट्टीने मोजता येते.|The length of a line can be measured with a ruler.', 0, 'रेषा अमर्याद; रेषाखंड मोजता येतो|a line has no end; a segment can be measured'],
    ['दोन बिंदूंतून अनेक रेषा जातात.|Many lines pass through two points.', 0, 'दोन बिंदूंतून एकच रेषा|only one line'],
    ['रेषाखंडाला अंत्यबिंदू नसतो.|A line segment has no end points.', 0, 'रेषाखंडाला दोन अंत्यबिंदू|a segment has two end points'],
    ['दोन भिन्न रेषा दोन बिंदूंत छेदू शकतात.|Two different lines can meet in two points.', 0, 'जास्तीत जास्त एक बिंदू|at most one point'],
    ['समांतर रेषा एका बिंदूत छेदतात.|Parallel lines meet at one point.', 0, 'समांतर रेषा छेदत नाहीत|parallel lines never meet'],
    ['रेषेला एक मध्यबिंदू असतो.|A line has a midpoint.', 0, 'रेषा अमर्याद, मध्य नाही|a line has no ends, so no middle'],
    ['किरण दोन्ही बाजूंनी अमर्याद असतो.|A ray goes on without end on both sides.', 0, 'फक्त एका बाजूने|only on one side'],
  ];
  K.a6_lineStmt = ['बिंदू, रेषा, रेषाखंड, किरण व प्रतल: विधाने|Points, lines, segments, rays and planes: statements', (R, L) => {
    const v = R.ri(0, 2), H = 'बिंदू व रेषांविषयी|About points and lines:';
    if (v === 0) { const t = twoOf(R, LINE_F); return t && stmt2(R, H, t[0], t[1]); }
    if (v === 1) { const f4 = fourOf(R, LINE_F); return f4 && stmt4(R, H, f4); }
    return pick4(R, H, LINE_F.filter(x => x[1]), LINE_F.filter(x => !x[1]), R.r() < 0.6); }, 2];
  const ANG_F = [
    ['दोन कोटिकोनांची बेरीज 90° असते.|Two complementary angles add up to 90°.', 1, 'व्याख्या|definition'],
    ['दोन पूरककोनांची बेरीज 180° असते.|Two supplementary angles add up to 180°.', 1, 'व्याख्या|definition'],
    ['लघुकोनाचा पूरककोन विशालकोन असतो.|The supplement of an acute angle is an obtuse angle.', 1, '180 − (90 पेक्षा लहान) > 90|180 − (less than 90) > 90'],
    ['लघुकोनाचा कोटिकोन लघुकोन असतो.|The complement of an acute angle is an acute angle.', 1, '90 − x < 90'],
    ['छेदणाऱ्या दोन रेषांमुळे होणारे विरुद्ध कोन समान असतात.|Vertically opposite angles formed by two crossing lines are equal.', 1, 'दोघांचाही पूरक तोच कोन|both are supplements of the same angle'],
    ['दोन काटकोन मिळून सरळकोन होतो.|Two right angles make a straight angle.', 1, '90 + 90 = 180'],
    ['चार काटकोन मिळून पूर्ण कोन होतो.|Four right angles make a complete angle.', 1, '4 × 90 = 360'],
    ['विशालकोनाला कोटिकोन नसतो.|An obtuse angle has no complement.', 1, 'तो आधीच 90° पेक्षा मोठा|it is already more than 90°'],
    ['प्रविशाल कोन 180° पेक्षा मोठा व 360° पेक्षा लहान असतो.|A reflex angle is more than 180° and less than 360°.', 1, 'व्याख्या|definition'],
    ['काटकोनाचा पूरककोन काटकोनच असतो.|The supplement of a right angle is a right angle.', 1, '180 − 90 = 90'],
    ['दोन लघुकोन एकमेकांचे पूरककोन असू शकतात.|Two acute angles can be supplementary.', 0, 'दोघांची बेरीज 180° पेक्षा कमी|their sum is less than 180°'],
    ['दोन विशालकोन एकमेकांचे कोटिकोन असू शकतात.|Two obtuse angles can be complementary.', 0, 'एकच विशालकोन 90° पेक्षा मोठा|one obtuse angle is already more than 90°'],
    ['विशालकोनाचा पूरककोन विशालकोन असतो.|The supplement of an obtuse angle is obtuse.', 0, 'तो लघुकोन असतो|it is acute'],
    ['सरळकोनाचे माप 90° असते.|A straight angle measures 90°.', 0, 'सरळकोन = 180°|straight angle = 180°'],
    ['प्रत्येक कोनाला कोटिकोन असतो.|Every angle has a complement.', 0, 'फक्त लघुकोनांना|only acute angles'],
    ['180° चा कोन प्रविशाल कोन असतो.|An angle of 180° is a reflex angle.', 0, '180° = सरळकोन|180° is a straight angle'],
    ['30° चा कोटिकोन 150° असतो.|The complement of 30° is 150°.', 0, '90 − 30 = 60°; 150° हा पूरककोन|90 − 30 = 60°; 150° is the supplement'],
    ['काटकोनापेक्षा लहान कोनाला विशालकोन म्हणतात.|An angle smaller than a right angle is called obtuse.', 0, 'तो लघुकोन|it is acute'],
  ];
  K.a6_angleStmt = ['कोटिकोन, पूरककोन व कोनांचे प्रकार: विधाने|Complements, supplements and types of angles: statements', (R, L) => {
    const v = R.ri(0, 2), H = 'कोनांविषयी|About angles:';
    if (v === 0) { const t = twoOf(R, ANG_F); return t && stmt2(R, H, t[0], t[1]); }
    if (v === 1) { const f4 = fourOf(R, ANG_F); return f4 && stmt4(R, H, f4); }
    return pick4(R, H, ANG_F.filter(x => x[1]), ANG_F.filter(x => !x[1]), R.r() < 0.6); }, 2];

  /* ── 18. a6m_plane सपाट आकृत्या व वर्तुळ ── */
  const TSIDE = [['समभुज', 'equilateral'], ['समद्विभुज', 'isosceles'], ['विषमभुज', 'scalene']], TANG = [['लघुकोन', 'acute-angled'], ['काटकोन', 'right-angled'], ['विशालकोन', 'obtuse-angled']];
  const TRI = (s, a) => LNG(`${TSIDE[s][0]} व ${TANG[a][0]} त्रिकोण`, `${TSIDE[s][1]} and ${TANG[a][1]} triangle`);
  const TRI_OK = [[0, 0], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]];
  const triOf = (A, B, C) => { const s = new Set([A, B, C]).size, si = s === 1 ? 0 : s === 2 ? 1 : 2, m = Math.max(A, B, C); return [si, m < 90 ? 0 : m === 90 ? 1 : 2]; };
  // a triangle drawn to its true angles: base angles a, b at the left and right, the third angle at the top
  function figTri(a, b, labels) {
    const ta = Math.tan(a * Math.PI / 180), tb = Math.tan(b * Math.PI / 180); let base = 260, h = base * ta * tb / (ta + tb); if (h > 150) { base *= 150 / h; h = 150; }
    const x0 = (340 - base) / 2, y0 = 175, P = [[x0, y0], [x0 + base, y0], [x0 + h / ta, y0 - h]].map(p => p.map(z => +z.toFixed(2))), c = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
    let bd = `<polygon class="tri" points="${P.map(p => p.join(',')).join(' ')}" fill="#fef3c7" stroke="#222" stroke-width="2"/>`;
    P.forEach((p, i) => { const dx = c[0] - p[0], dy = c[1] - p[1], L = Math.hypot(dx, dy) || 1, k = i === 2 ? 26 : 34; bd += TXF(+(p[0] + dx / L * k).toFixed(1), +(p[1] + dy / L * k + 5).toFixed(1), labels[i], 'font-size="13" font-weight="700" fill="#b45309"'); });
    ['P', 'Q', 'R'].forEach((n, i) => { bd += TXF(P[i][0] + (i === 0 ? -10 : i === 1 ? 10 : 0), P[i][1] + (i === 2 ? -8 : 16), n, 'font-weight="700"'); });
    return SVG(340, 200, bd, ' data-ask="tri"');
  }
  K.a6_triType = ['त्रिकोणाचे प्रकार: बाजू व कोनांवरून (आकृतीही)|Types of triangles: by sides and by angles (with figures)', (R, L) => {
    const v = R.ri(0, 2), opts = k => { const a = TRI(...k); return [a, R.shuffle(TRI_OK.filter(z => TRI(...z) !== a)).slice(0, 3).map(z => TRI(...z))]; };
    if (v === 0) { const pick = R.pick([() => [60, 60], () => { const x = R.pick([50, 55, 65, 70, 75, 80]); return [x, x]; }, () => [45, 45], () => { const x = R.pick([20, 25, 30, 35]); return [x, x]; },
        () => { const x = R.pick([30, 35, 40, 50, 55, 25]); return R.r() < 0.5 ? [x, 90 - x] : [90 - x, x]; }, () => { const a = R.pick([40, 45, 50, 55]), b = R.pick([60, 65, 70, 75]); return a + b < 160 && 180 - a - b !== a && 180 - a - b !== b ? [a, b] : [50, 70]; },
        () => { const a = R.pick([20, 25, 30]), b = R.pick([35, 40, 45]); return [a, b]; }])();
      const [a, b] = pick, c = 180 - a - b, k = triOf(a, b, c), [ans, w] = opts(k), fig = figTri(a, b, [DEG(a), DEG(b), DEG(c)]);
      return G(R, `आकृतीतील त्रिकोण PQR मध्ये ∠P = ${a}° व ∠Q = ${b}°. बाजू व कोन यांनुसार हा त्रिकोण कोणत्या प्रकारचा आहे?`, `In the triangle PQR in the figure, ∠P = ${a}° and ∠Q = ${b}°. What type of triangle is it by its sides and by its angles?`, ans, w,
        [`${LNG('कोन', 'angles')}: ${a}°, ${b}°, ${c}° (${LNG('बेरीज', 'sum')} 180°)`, `${k[0] === 0 ? LNG('तिन्ही कोन समान → तिन्ही बाजू समान', 'all three angles equal → all three sides equal') : k[0] === 1 ? LNG('दोन कोन समान → त्यांच्या समोरच्या दोन बाजू समान', 'two equal angles → the two sides opposite them are equal') : LNG('तिन्ही कोन वेगळे → तिन्ही बाजू वेगळ्या', 'three different angles → three different sides')}`, `${LNG('सर्वांत मोठा कोन', 'largest angle')} ${Math.max(a, b, c)}° → ${LNG(TANG[k[1]][0], TANG[k[1]][1])}`, '⚡ समान कोनांच्या समोरच्या बाजू समान|⚡ equal angles face equal sides'], { fig }); }
    if (v === 1) { const tw = R.pick([[60, 60], [45, 45], [30, 60], [40, 50], [35, 35], [25, 40], [70, 70], [50, 60], [20, 30], [40, 70], [55, 55]]), c = 180 - tw[0] - tw[1], k = triOf(tw[0], tw[1], c), [ans, w] = opts(k);
      return G(R, `एका त्रिकोणाचे दोन कोन ${DEG(tw[0])} व ${DEG(tw[1])} आहेत. तो त्रिकोण कोणत्या प्रकारचा?`, `Two angles of a triangle are ${DEG(tw[0])} and ${DEG(tw[1])}. What type of triangle is it?`, ans, w,
        [`${LNG('तिसरा कोन', 'third angle')} = 180 − ${tw[0]} − ${tw[1]} = ${c}°`, `${tw[0]}°, ${tw[1]}°, ${c}° → ${ans}`]); }
    const sd = R.pick([[5, 5, 5], [6, 6, 4], [7, 7, 10], [5, 12, 13], [3, 4, 5], [6, 8, 10], [4, 6, 7], [8, 8, 8], [9, 9, 4], [5, 7, 9]]), s = new Set(sd).size, si = s === 1 ? 0 : s === 2 ? 1 : 2, keep = TSIDE.map(x => LNG(`${x[0]} त्रिकोण`, `${x[1]} triangle`)).concat(LNG('असा त्रिकोण होत नाही', 'no such triangle'));
    return G(R, `एका त्रिकोणाच्या बाजू ${sd.join(' सेमी, ')} सेमी आहेत. बाजूंनुसार तो कोणता त्रिकोण?`.replace(/ सेमी, /g, ' सेमी, '), `The sides of a triangle are ${sd.join(' cm, ')} cm. What type of triangle is it by its sides?`, keep[si], [],
      [`${LNG('समान बाजू', 'equal sides')}: ${3 - s + 1 === 1 ? LNG('नाहीत', 'none') : 4 - s}`, `→ ${keep[si]}`, LNG('तीनही समान = समभुज, दोन समान = समद्विभुज, सर्व वेगळ्या = विषमभुज', 'three equal = equilateral, two equal = isosceles, all different = scalene')], { keep }); }, 3];
  const CIRC = [['केंद्र', 'centre', 'वर्तुळाच्या मध्यभागी असलेला, परिघावरील सर्व बिंदूंपासून सारख्या अंतरावरचा बिंदू', 'the point in the middle, at the same distance from every point on the circle'],
    ['त्रिज्या', 'radius', 'केंद्र व वर्तुळावरील बिंदू जोडणारा रेषाखंड', 'a segment joining the centre to a point on the circle'],
    ['व्यास', 'diameter', 'केंद्रातून जाणारी जीवा', 'a chord through the centre'], ['जीवा', 'chord', 'वर्तुळावरील कोणतेही दोन बिंदू जोडणारा रेषाखंड', 'a segment joining any two points on the circle'],
    ['कंस', 'arc', 'वर्तुळाचा एक भाग (वक्र)', 'a part of the circle itself (a curve)'], ['परीघ', 'circumference', 'वर्तुळाची संपूर्ण लांबी', 'the whole length round the circle'],
    ['अर्धवर्तुळ', 'semicircle', 'व्यासाने वर्तुळाचे झालेले अर्धे भाग', 'half of a circle cut off by a diameter'], ['छेदिका', 'secant', 'वर्तुळाला दोन बिंदूंत छेदणारी रेषा', 'a line that cuts the circle at two points']];
  K.a6_circleMatch = ['वर्तुळाचे भाग: जोड्या लावा|Parts of a circle: match the lists', (R, L) => {
    const four = R.shuffle(CIRC.slice()).slice(0, 4), byName = R.r() < 0.5;
    return match4(R, byName ? 'संज्ञा|Term' : 'वर्णन|Description', byName ? 'वर्णन|Description' : 'संज्ञा|Term', four.map(c => byName ? [`${c[0]}|${c[1]}`, `${c[2]}|${c[3]}`] : [`${c[2]}|${c[3]}`, `${c[0]}|${c[1]}`])); }, 2];
  const CIRC_F = [
    ['व्यास ही वर्तुळाची सर्वांत मोठी जीवा आहे.|The diameter is the longest chord of a circle.', 1, 'व्यास केंद्रातून जातो|it passes through the centre'],
    ['व्यास = 2 × त्रिज्या.|Diameter = 2 × radius.', 1, 'दोन त्रिज्या मिळून व्यास|two radii make a diameter'],
    ['प्रत्येक व्यास ही जीवा असते.|Every diameter is a chord.', 1, 'वर्तुळावरील दोन बिंदू जोडतो|it joins two points on the circle'],
    ['एका वर्तुळाच्या सर्व त्रिज्या समान असतात.|All radii of a circle are equal.', 1, 'व्याख्येनुसार|by definition'],
    ['छेदिका वर्तुळाला दोन बिंदूंत छेदते.|A secant cuts a circle at two points.', 1, 'व्याख्या|definition'],
    ['एका वर्तुळाला असंख्य व्यास असतात.|A circle has countless diameters.', 1, 'केंद्रातून कोणत्याही दिशेने|through the centre in any direction'],
    ['व्यास वर्तुळाचे दोन अर्धवर्तुळांत विभाजन करतो.|A diameter divides a circle into two semicircles.', 1, 'दोन समान भाग|two equal halves'],
    ['पूर्ण वर्तुळ केंद्राशी 360° चा कोन करते.|A whole circle makes 360° at its centre.', 1, 'पूर्ण कोन|a complete angle'],
    ['अर्धवर्तुळाचा कंस केंद्राशी 180° चा कोन करतो.|The arc of a semicircle makes 180° at the centre.', 1, 'व्यास = सरळ रेषा|the diameter is a straight line'],
    ['प्रत्येक जीवा ही व्यास असते.|Every chord is a diameter.', 0, 'फक्त केंद्रातून जाणारी जीवा व्यास|only a chord through the centre'],
    ['त्रिज्या ही वर्तुळाची जीवा आहे.|A radius is a chord of the circle.', 0, 'तिचे एक टोक केंद्रावर, वर्तुळावर नाही|one end is at the centre, not on the circle'],
    ['त्रिज्या = 2 × व्यास.|Radius = 2 × diameter.', 0, 'त्रिज्या = व्यास ÷ 2|radius = diameter ÷ 2'],
    ['प्रत्येक जीवा केंद्रातून जाते.|Every chord passes through the centre.', 0, 'फक्त व्यास|only a diameter does'],
    ['छेदिका वर्तुळाला एकाच बिंदूत स्पर्श करते.|A secant touches a circle at only one point.', 0, 'ती दोन बिंदूंत छेदते|it cuts at two points'],
    ['वर्तुळाला एकच व्यास असतो.|A circle has only one diameter.', 0, 'असंख्य व्यास|countless diameters'],
    ['वर्तुळाचे केंद्र वर्तुळावर असते.|The centre of a circle lies on the circle.', 0, 'केंद्र वर्तुळाच्या आत|the centre is inside'],
  ];
  K.a6_circleStmt = ['वर्तुळ: जीवा, व्यास, त्रिज्या, छेदिका — विधाने|Circle: chord, diameter, radius, secant — statements', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 0) { const t = twoOf(R, CIRC_F); return t && stmt2(R, 'वर्तुळाविषयी|About a circle:', t[0], t[1]); }
    if (v === 1) { const f4 = fourOf(R, CIRC_F); return f4 && stmt4(R, 'वर्तुळाविषयी|About a circle:', f4); }
    return pick4(R, 'वर्तुळाविषयी|About a circle:', CIRC_F.filter(x => x[1]), CIRC_F.filter(x => !x[1]), R.r() < 0.6); }, 2];
  K.a6_sector = ['वर्तुळाचे समान भाग: केंद्राशी होणारा कोन|Equal parts of a circle: the angle at the centre', (R, L) => {
    const v = R.ri(0, 2), n = R.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 36]), a = 360 / n;
    if (v === 0) return G(R, `एक गोल पोळी केंद्रातून ${n} समान भागांत (वर्तुळपाकळ्या) कापली. प्रत्येक भागाचा केंद्राशी होणारा कोन किती?`, `A round roti is cut from the centre into ${n} equal pieces (sectors). What angle does each piece make at the centre?`, DEG(a), [180 / n, a * 2, 90 / n > 1 ? 90 / n : a + 10, a + 5].filter(z => ok3(z) && z !== a).map(z => DEG(+z.toFixed(2))),
      [`${LNG('केंद्राभोवती', 'round the centre')} 360°`, `360 ÷ ${n} = ${D(a)}°`]);
    if (v === 1) { const k = R.ri(2, n - 1);
      return G(R, `एक वर्तुळ ${n} समान वर्तुळपाकळ्यांत विभागले. त्यांपैकी ${k} पाकळ्या रंगवल्या. रंगवलेल्या भागाचा केंद्राशी होणारा कोन किती?`, `A circle is divided into ${n} equal sectors and ${k} of them are coloured. What angle does the coloured part make at the centre?`, DEG(k * a), [a, (n - k) * a, k * a + a, k * 180 / n].filter(z => ok3(z) && z !== k * a).map(z => DEG(+z.toFixed(2))), [`${LNG('एक पाकळी', 'one sector')} = 360 ÷ ${n} = ${D(a)}°`, `${k} × ${D(a)} = ${D(k * a)}°`]); }
    return G(R, `एका वर्तुळाच्या समान वर्तुळपाकळ्यांपैकी प्रत्येकीचा केंद्राशी कोन ${DEG(a)} आहे. अशा किती पाकळ्या आहेत?`, `Each of the equal sectors of a circle makes ${DEG(a)} at the centre. How many sectors are there?`, n, [180 / a, n * 2, n + 2, n - 1].filter(z => isN(z) && z !== n), [`360 ÷ ${D(a)} = ${n}`]); }, 1];
  // figure: circle drawn to scale (data-scale = px per cm); ask r, d or the radius of the small circles
  K.a6_circleFig = ['आकृतीतील वर्तुळ: त्रिज्या ↔ व्यास (आकृती)|Circle in a figure: radius ↔ diameter (figure)', (R, L) => {
    const v = R.ri(0, 2), r = R.ri(3, 45), sc = Math.floor(8000 / r) / 100, cx = 170, cy = 100, pr = +(r * sc).toFixed(2);
    let b = `<circle class="circ" cx="${cx}" cy="${cy}" r="${pr}" fill="none" stroke="#222" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="3" fill="#222"/>` + TXF(cx + 2, cy + 18, 'O', 'font-weight="700"');
    if (v === 0) { b += `<line x1="${cx - pr}" y1="${cy}" x2="${cx + pr}" y2="${cy}" stroke="#b45309" stroke-width="2"/>` + TXF(cx - pr - 10, cy + 5, 'A', 'font-weight="700"') + TXF(cx + pr + 10, cy + 5, 'B', 'font-weight="700"') + TXF(cx + 40, cy - 8, LNG(`${2 * r} सेमी`, `${2 * r} cm`), 'fill="#b45309" font-weight="700"');
      return G(R, `O केंद्र असलेल्या वर्तुळात AB हा व्यास ${2 * r} सेमी आहे. वर्तुळाची त्रिज्या किती?`, `In the circle with centre O, the diameter AB is ${2 * r} cm. What is the radius?`, UN(r, 'cm'), [4 * r, 2 * r, r + 2, r * 3].map(z => UN(z, 'cm')), ['त्रिज्या = व्यास ÷ 2|radius = diameter ÷ 2', `${2 * r} ÷ 2 = ${r}`], { fig: SVG(340, 200, b, ` data-ask="r" data-scale="${sc}"`) }); }
    if (v === 1) { const [ex, ey] = PT(cx, cy, pr, 50); b += `<line x1="${cx}" y1="${cy}" x2="${ex}" y2="${ey}" stroke="#b45309" stroke-width="2"/>` + TXF(ex + 10, ey - 4, 'C', 'font-weight="700"') + TXF(cx + 10, cy - 30, LNG(`${r} सेमी`, `${r} cm`), 'fill="#b45309" font-weight="700"');
      return G(R, `O केंद्र असलेल्या वर्तुळात OC = ${r} सेमी आहे. वर्तुळाचा व्यास किती?`, `In the circle with centre O, OC = ${r} cm. What is the diameter of the circle?`, UN(2 * r, 'cm'), [r, r / 2, 3 * r, 2 * r + 2].filter(ok3).map(z => UN(z, 'cm')), ['OC = त्रिज्या|OC is a radius', `${LNG('व्यास', 'diameter')} = 2 × ${r} = ${2 * r}`], { fig: SVG(340, 200, b, ` data-ask="d" data-scale="${sc}"`) }); }
    const pr2 = +(pr / 2).toFixed(2);
    b += `<circle class="small" cx="${+(cx - pr2).toFixed(2)}" cy="${cy}" r="${pr2}" fill="none" stroke="#b45309" stroke-width="1.6"/><circle class="small" cx="${+(cx + pr2).toFixed(2)}" cy="${cy}" r="${pr2}" fill="none" stroke="#b45309" stroke-width="1.6"/>`
      + `<line x1="${cx - pr}" y1="${cy + pr + 14}" x2="${cx + pr}" y2="${cy + pr + 14}" stroke="#222"/>` + TXF(cx, cy + pr + 32, LNG(`मोठ्या वर्तुळाचा व्यास ${4 * r} सेमी`, `diameter of the big circle ${4 * r} cm`), 'font-size="12"');
    const sc2 = +(pr / (2 * r)).toFixed(4);
    return G(R, `मोठ्या वर्तुळाच्या व्यासावर दोन समान लहान वर्तुळे एकमेकांना व मोठ्या वर्तुळाला स्पर्श करतात. मोठ्या वर्तुळाचा व्यास ${4 * r} सेमी असेल, तर लहान वर्तुळाची त्रिज्या किती?`, `Two equal small circles sit on the diameter of a big circle, touching each other and the big circle. If the big diameter is ${4 * r} cm, what is the radius of a small circle?`, UN(r, 'cm'), [2 * r, 4 * r, r / 2, 3 * r].filter(ok3).map(z => UN(z, 'cm')),
      [`${LNG('मोठी त्रिज्या', 'big radius')} = ${4 * r} ÷ 2 = ${2 * r}`, `${LNG('लहान वर्तुळाचा व्यास = मोठी त्रिज्या', 'small diameter = big radius')} = ${2 * r} → ${LNG('लहान त्रिज्या', 'small radius')} ${r}`], { fig: SVG(340, 220, b, ` data-ask="r2" data-scale="${sc2}"`) }); }, 1];
  const DIAG_F = [
    ['आयताचे कर्ण समान लांबीचे असतात.|The diagonals of a rectangle are equal.', 1, 'आयताचा गुणधर्म|a property of a rectangle'],
    ['आयताचे कर्ण एकमेकांना दुभागतात.|The diagonals of a rectangle bisect each other.', 1, 'छेदनबिंदू दोन्हींचा मध्य|the crossing point is the middle of both'],
    ['चौरसाचे कर्ण समान असून एकमेकांना काटकोनात छेदतात.|The diagonals of a square are equal and cross at right angles.', 1, 'चौरसाचा गुणधर्म|a property of a square'],
    ['प्रत्येक चौकोनाला दोन कर्ण असतात.|Every quadrilateral has two diagonals.', 1, '4 × 1 ÷ 2 = 2'],
    ['आयताचा एक कर्ण त्याचे दोन सारखे त्रिकोण करतो.|A diagonal cuts a rectangle into two identical triangles.', 1, 'दोन्ही त्रिकोणांच्या बाजू l, b, कर्ण|both have sides l, b and the diagonal'],
    ['पंचकोनाला 5 कर्ण असतात.|A pentagon has 5 diagonals.', 1, '5 × 2 ÷ 2 = 5'],
    ['आयताचे कर्ण नेहमी एकमेकांना काटकोनात छेदतात.|The diagonals of a rectangle always cross at right angles.', 0, 'हे फक्त चौरसात|only in a square'],
    ['आयताच्या कर्णाची लांबी त्याच्या लांबीएवढी असते.|The diagonal of a rectangle is as long as its length.', 0, 'कर्ण लांबीपेक्षा मोठा|the diagonal is longer'],
    ['चौरसाचे कर्ण असमान असतात.|The diagonals of a square are unequal.', 0, 'ते समान|they are equal'],
    ['त्रिकोणाला एक कर्ण असतो.|A triangle has one diagonal.', 0, 'त्रिकोणाला कर्ण नाही|a triangle has none'],
    ['आयताला चार कर्ण असतात.|A rectangle has four diagonals.', 0, 'दोनच|only two'],
    ['षटकोनाला 6 कर्ण असतात.|A hexagon has 6 diagonals.', 0, '6 × 3 ÷ 2 = 9'],
  ];
  K.a6_diagStmt = ['आयत, चौरस व बहुभुजाकृतींचे कर्ण: विधाने|Diagonals of rectangles, squares and polygons: statements', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 0) { const t = twoOf(R, DIAG_F); return t && stmt2(R, 'कर्णांविषयी|About diagonals:', t[0], t[1]); }
    if (v === 1) return pick4(R, 'कर्णांविषयी|About diagonals:', DIAG_F.filter(x => x[1]), DIAG_F.filter(x => !x[1]), R.r() < 0.6);
    const P = R.pick([[4, 'चौकोनाला', 'a quadrilateral'], [5, 'पंचकोनाला', 'a pentagon'], [6, 'षटकोनाला', 'a hexagon'], [7, 'सप्तकोनाला', 'a heptagon'], [8, 'अष्टकोनाला', 'an octagon']]), n = P[0], a = n * (n - 3) / 2;
    return G(R, `${P[1]} एकूण किती कर्ण असतात?`, `How many diagonals does ${P[2]} have?`, a, [n, n * (n - 3), a + 1, n - 3].filter(z => z > 0 && z !== a), [`${LNG('प्रत्येक शिरोबिंदूतून', 'from each vertex')} ${n} − 3 = ${n - 3}`, `${n} × ${n - 3} ÷ 2 = ${a} (${LNG('प्रत्येक कर्ण दोनदा मोजला', 'each diagonal was counted twice')})`]); }, 1];
  const POLY_AR = [
    ['वर्तुळ ही बहुभुजाकृती नाही.|A circle is not a polygon.', 'बहुभुजाकृती फक्त रेषाखंडांनी बनलेली बंद आकृती असते.|A polygon is a closed figure made only of line segments.', 0, 'वर्तुळ वक्र आहे म्हणून ते बहुभुजाकृती नाही|the circle is a curve, so it is not a polygon'],
    ['त्रिकोण ही सर्वांत कमी बाजू असलेली बहुभुजाकृती आहे.|A triangle is the polygon with the fewest sides.', 'दोन रेषाखंडांनी बंद आकृती होत नाही.|Two line segments cannot close a figure.', 0, 'किमान 3 रेषाखंड लागतात|at least 3 segments are needed'],
    ['चौरस हा आयतही असतो.|A square is also a rectangle.', 'चौरसाच्या चारही बाजू समान असतात.|All four sides of a square are equal.', 1, 'चौरस आयत आहे कारण त्याचे चारही कोन काटकोन व समोरच्या बाजू समान; समान बाजू हे कारण नव्हे|a square is a rectangle because of its four right angles and equal opposite sides, not because all sides are equal'],
    ['प्रत्येक आयत चौरस असतो.|Every rectangle is a square.', 'आयताचे चारही कोन काटकोन असतात.|All four angles of a rectangle are right angles.', 3, 'आयताच्या सर्व बाजू समान नसतात|a rectangle need not have equal sides'],
    ['पंचकोनाला 5 बाजू असतात.|A pentagon has 5 sides.', 'पंचकोनाला 6 शिरोबिंदू असतात.|A pentagon has 6 vertices.', 2, 'पंचकोनाला 5 शिरोबिंदू|a pentagon has 5 vertices'],
    ['त्रिकोणाच्या कोनांची बेरीज 180° असते.|The angles of a triangle add up to 180°.', 'त्रिकोणाचे तीन कोन जोडून सरळकोन होतो.|The three angles of a triangle put together make a straight angle.', 0, 'तिन्ही कोन एका रेषेवर ठेवले की सरळकोन|placed side by side on a line they make a straight angle'],
    ['समभुज त्रिकोणाचा प्रत्येक कोन 60° असतो.|Each angle of an equilateral triangle is 60°.', 'समभुज त्रिकोणाचे तिन्ही कोन समान असतात.|The three angles of an equilateral triangle are equal.', 0, 'तिन्ही समान व बेरीज 180 → 60|three equal angles adding to 180 → 60'],
    ['एका त्रिकोणात दोन काटकोन असू शकतात.|A triangle can have two right angles.', 'त्रिकोणाच्या कोनांची बेरीज 180° असते.|The angles of a triangle add up to 180°.', 3, 'दोन काटकोन = 180°, तिसऱ्याला जागा नाही|two right angles already make 180°'],
    ['षटकोनाला 6 बाजू असतात.|A hexagon has 6 sides.', 'नियमित षटकोनाच्या सर्व बाजू समान असतात.|All the sides of a regular hexagon are equal.', 1, 'दोन्ही खरे, पण R हे A चे कारण नाही|both true, but R does not explain A'],
    ['चौरसाला 4 सममिती अक्ष असतात.|A square has 4 lines of symmetry.', 'चौरसाच्या बाजू असमान असतात.|The sides of a square are unequal.', 2, 'चौरसाच्या बाजू समान|a square has equal sides'],
  ];
  K.a6_polyAR = ['बहुभुजाकृती व त्रिकोण: विधान (A) व कारण (R)|Polygons and triangles: assertion (A) and reason (R)', (R, L) => { const x = R.pick(POLY_AR); return arQ(R, x[0], x[1], x[2], x[3]); }, 1];
  const SHAPES = [['चौरस', 'square', 'चारही बाजू समान व चारही कोन काटकोन असलेला चौकोन', 'a quadrilateral with all four sides equal and all four angles right angles'],
    ['आयत', 'rectangle', 'समोरासमोरच्या बाजू समान व चारही कोन काटकोन असलेला चौकोन', 'a quadrilateral with opposite sides equal and all four angles right angles'],
    ['पंचकोन', 'pentagon', 'पाच बाजू असलेली बंद आकृती', 'a closed figure with five sides'], ['षटकोन', 'hexagon', 'सहा बाजू असलेली बंद आकृती', 'a closed figure with six sides'],
    ['अष्टकोन', 'octagon', 'आठ बाजू असलेली बंद आकृती', 'a closed figure with eight sides'], ['विषमभुज त्रिकोण', 'scalene triangle', 'तिन्ही बाजू वेगवेगळ्या लांबीच्या असलेला त्रिकोण', 'a triangle with three sides of different lengths'],
    ['समभुज त्रिकोण', 'equilateral triangle', 'तिन्ही बाजू समान असलेला त्रिकोण', 'a triangle with all three sides equal'], ['प्रतल', 'plane', 'सर्व दिशांना अमर्याद पसरलेला सपाट पृष्ठभाग', 'a flat surface that spreads without end in every direction'],
    ['किरण', 'ray', 'एक आरंभबिंदू असलेली व एका दिशेने अमर्याद जाणारी रेषा', 'a part of a line with one end point that goes on without end in one direction'], ['रेषाखंड', 'line segment', 'दोन अंत्यबिंदू असलेला रेषेचा भाग', 'a part of a line with two end points']];
  K.a6_shapeId = ['वर्णनावरून आकृती ओळखा|Name the figure from its description', (R, L) => {
    const four = R.shuffle(SHAPES.slice()).slice(0, 4), x = four[0];
    return G(R, `"${x[2]}" — या वर्णनाची आकृती कोणती?`, `"${x[3].replace(/^./, c => c.toUpperCase())}" — which figure is this?`, LNG(x[0], x[1]), four.slice(1).map(s => LNG(s[0], s[1])), [`${LNG(x[0], x[1])}: ${LNG(x[2], x[3])}`]); }, 1];
  // figure: a shape drawn exactly; lines of symmetry recomputed by the gate from the vertices
  const regPoly = (n, r, cx, cy, rot) => Array.from({ length: n }, (_, i) => PT(cx, cy, r, rot + i * 360 / n));
  K.a6_sym = ['आकृतीचे सममिती अक्ष मोजा (आकृती)|Count the lines of symmetry of a figure (figure)', (R, L) => {
    const cx = 170, cy = 95, f = R.pick(['reg', 'reg', 'rect', 'iso', 'scal', 'para', 'kite', 'trap', 'rhom']), LT = R.shuffle('ABCDEFGHJKLMNPQRSTUVWXYZ'.split('')); let P, n, nm2;
    if (f === 'reg') { const k = R.ri(3, 8); P = regPoly(k, 75, cx, cy, 90); n = k; nm2 = LNG(['', '', '', 'समभुज त्रिकोण', 'चौरस', 'नियमित पंचकोन', 'नियमित षटकोन', 'नियमित सप्तकोन', 'नियमित अष्टकोन'][k], ['', '', '', 'equilateral triangle', 'square', 'regular pentagon', 'regular hexagon', 'regular heptagon', 'regular octagon'][k]); if (k === 4) P = regPoly(4, 75, cx, cy, 45); }
    else if (f === 'rect') { const w = R.ri(150, 220), h = R.ri(70, 120); P = [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]]; n = 2; nm2 = LNG('आयत', 'rectangle'); }
    else if (f === 'iso') { const w = R.ri(80, 120), h = R.ri(130, 160); P = [[cx, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]]; n = 1; nm2 = LNG('समद्विभुज त्रिकोण', 'isosceles triangle'); }
    else if (f === 'scal') { P = [[cx - 110, cy + 70], [cx + 100, cy + 70], [cx - 40 + R.ri(0, 30), cy - 75]]; n = 0; nm2 = LNG('विषमभुज त्रिकोण', 'scalene triangle'); }
    else if (f === 'para') { const s = R.ri(30, 60); P = [[cx - 90 + s, cy - 55], [cx + 90 + s, cy - 55], [cx + 90 - s, cy + 55], [cx - 90 - s, cy + 55]]; n = 0; nm2 = LNG('समांतरभुज चौकोन', 'parallelogram'); }
    else if (f === 'kite') { const t = R.ri(40, 60), bt = R.ri(90, 110), w = R.ri(55, 75); P = [[cx, cy - t], [cx + w, cy], [cx, cy + bt - 20], [cx - w, cy]]; n = 1; nm2 = LNG('पतंगाकृती', 'kite'); }
    else if (f === 'trap') { const a = R.ri(50, 80), b = R.ri(110, 140); P = [[cx - a, cy - 55], [cx + a, cy - 55], [cx + b, cy + 55], [cx - b, cy + 55]]; n = 1; nm2 = LNG('समद्विभुज समलंब चौकोन', 'isosceles trapezium'); }
    else { const a = R.ri(110, 140), b = R.ri(50, 75); P = [[cx, cy - b], [cx + a, cy], [cx, cy + b], [cx - a, cy]]; n = 2; nm2 = LNG('समभुज चौकोन', 'rhombus'); }
    P = P.map(p => p.map(z => +(+z).toFixed(2)));
    const vn = LT.slice(0, P.length).join(''), mc = [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length];
    const fig = SVG(340, 200, `<polygon class="sym" points="${P.map(p => p.join(',')).join(' ')}" fill="#e0f2fe" stroke="#222" stroke-width="2"/>` + P.map((p, i) => { const dx = p[0] - mc[0], dy = p[1] - mc[1], L = Math.hypot(dx, dy) || 1; return TXF(+(p[0] + dx / L * 14).toFixed(1), +(p[1] + dy / L * 14 + 5).toFixed(1), vn[i], 'font-weight="700" font-size="13"'); }).join(''), ' data-ask="sym"');
    return G(R, `आकृतीत दाखवलेल्या ${vn} या आकाराला किती सममिती अक्ष आहेत?`, `How many lines of symmetry does the shape ${vn} in the figure have?`, n, [0, 1, 2, 3, 4, 5, 6, 8].filter(z => z !== n).slice(0, 6),
      [`${LNG('आकार', 'shape')}: ${nm2}`, `${LNG('सममिती अक्ष', 'lines of symmetry')} = ${n}`, '⚡ नियमित बहुभुजाकृतीला जितक्या बाजू तितके अक्ष; आयत 2, समद्विभुज त्रिकोण 1, समांतरभुज 0|⚡ a regular polygon has as many lines as sides; rectangle 2, isosceles triangle 1, parallelogram 0'], { fig }); }, 1];

  /* ── 19. a6m_area क्षेत्रफळ व परिमिती ── */
  // composite figure of equal squares (rect.cell; data-scale = px per cm): perimeter and area recomputed from the cells
  const CELLS = { plus: [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], L: [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]], T: [[0, 0], [1, 0], [2, 0], [1, 1], [1, 2]], stair: [[0, 0], [0, 1], [1, 1], [0, 2], [1, 2], [2, 2]],
    U: [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1]], Z: [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2]], bigPlus: [[1, 0], [1, 1], [0, 1], [2, 1], [1, 2], [3, 1], [1, 3]], step4: [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3]] };
  const CELL_N = { plus: ['अधिक चिन्हाच्या आकाराची', 'plus-shaped'], L: ['L आकाराची', 'L-shaped'], T: ['T आकाराची', 'T-shaped'], stair: ['पायऱ्यांच्या आकाराची', 'staircase-shaped'], U: ['U आकाराची', 'U-shaped'], Z: ['Z आकाराची', 'Z-shaped'], bigPlus: ['मोठ्या अधिक चिन्हाच्या आकाराची', 'big plus-shaped'], step4: ['नागमोडी', 'zig-zag'] };
  const cellPerim = cs => { const k = new Set(cs.map(c => c.join(','))); let e = 0; for (const [x, y] of cs) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!k.has(`${x + dx},${y + dy}`)) e++; return e; };
  function figCells(cs, a) {
    const mx = Math.max(...cs.map(c => c[0])) + 1, my = Math.max(...cs.map(c => c[1])) + 1, s = Math.min(46, Math.floor(260 / mx), Math.floor(170 / my)), x0 = (340 - s * mx) / 2, y0 = 12; let b = '';
    for (const [x, y] of cs) b += `<rect class="cell" x="${x0 + x * s}" y="${y0 + y * s}" width="${s}" height="${s}" fill="#fde68a" stroke="#222" stroke-width="1.5"/>`;
    const [fx, fy] = cs[0]; b += TXF(x0 + fx * s + s / 2, y0 + fy * s - 3 < 12 ? y0 + fy * s + s / 2 + 5 : y0 + fy * s - 3, LNG(`${a} सेमी`, `${a} cm`), 'font-size="12" fill="#b45309" font-weight="700"');
    return [b, s, y0 + s * my + 12];
  }
  K.a6_crossFig = ['समान चौरसांची आकृती, तारा: परिमिती व क्षेत्रफळ (आकृती)|Figure of equal squares, star: perimeter and area (figure)', (R, L) => {
    const v = R.ri(0, 3);
    if (v < 3) { const nm3 = R.pick(Object.keys(CELLS)), cs = CELLS[nm3], a = R.ri(2, 15), sn = CELL_N[nm3], per = v !== 2, ans = per ? cellPerim(cs) * a : cs.length * a * a, [b, s, h] = figCells(cs, a);
      const fig = SVG(340, Math.max(h, 120), b, ` data-ask="${per ? 'perim' : 'area'}" data-scale="${s / a}"`);
      return G(R, `${sn[0]} आकृती ${cs.length} समान चौरसांनी बनली आहे. प्रत्येक चौरसाची बाजू ${a} सेमी आहे. आकृतीची ${per ? 'परिमिती' : 'क्षेत्रफळ'} किती?`.replace('आकृतीची क्षेत्रफळ', 'आकृतीचे क्षेत्रफळ'), `The ${sn[1]} figure is made of ${cs.length} equal squares, each of side ${a} cm. What is the ${per ? 'perimeter' : 'area'} of the figure?`, per ? UN(ans, 'cm') : SQ(ans, 'cm'),
        per ? [cs.length * 4 * a, (cellPerim(cs) - 2) * a, (cellPerim(cs) + 2) * a, cs.length * a * a].map(z => UN(z, 'cm')) : [cs.length * a, cs.length * a * a * 2, (cs.length - 1) * a * a, cellPerim(cs) * a].map(z => SQ(z, 'cm')),
        per ? [`${LNG('बाहेरच्या कडा मोजा', 'count the outside edges')}: ${cellPerim(cs)}`, `${cellPerim(cs)} × ${a} = ${ans} ${LNG('सेमी', 'cm')}`, '⚡ आतल्या (दोन चौरसांमधील) कडा परिमितीत येत नाहीत|⚡ the edges between two squares are not part of the perimeter']
          : [`${LNG('एका चौरसाचे क्षेत्रफळ', 'one square')} = ${a} × ${a} = ${a * a}`, `${cs.length} × ${a * a} = ${ans} ${LNG('चौ. सेमी', 'sq. cm')}`], { fig }); }
    // a star: a square with an equilateral triangle on every side (8 equal edges)
    const a = R.pick([3, 4, 5, 6, 7, 8, 9, 12]), s = 70, sc = s / a, c = 170, cy = 125, h = s * Math.sqrt(3) / 2, q = [[c - s / 2, cy - s / 2], [c + s / 2, cy - s / 2], [c + s / 2, cy + s / 2], [c - s / 2, cy + s / 2]];
    const P = [q[0], [c, cy - s / 2 - h], q[1], [c + s / 2 + h, cy], q[2], [c, cy + s / 2 + h], q[3], [c - s / 2 - h, cy]].map(p => p.map(z => +z.toFixed(2)));
    const fig = SVG(340, 250, `<polygon class="shape" points="${P.map(p => p.join(',')).join(' ')}" fill="#fde68a" stroke="#222" stroke-width="2"/><rect x="${c - s / 2}" y="${cy - s / 2}" width="${s}" height="${s}" fill="none" stroke="#999" stroke-dasharray="4 3"/>` + TXF(c, cy + 5, LNG(`${a} सेमी`, `${a} cm`), 'font-size="12" fill="#b45309" font-weight="700"'), ` data-ask="perim" data-scale="${sc}"`);
    return G(R, `चौरसाच्या प्रत्येक बाजूवर समभुज त्रिकोण जोडून तारा बनवला. चौरसाची बाजू ${a} सेमी असेल, तर ताऱ्याची परिमिती किती?`, `A star is made by joining an equilateral triangle to each side of a square of side ${a} cm. What is the perimeter of the star?`, UN(8 * a, 'cm'), [4 * a, 12 * a, 16 * a, 6 * a].map(z => UN(z, 'cm')),
      [LNG('ताऱ्याच्या बाहेरच्या कडा = 4 त्रिकोण × 2 बाजू = 8', 'outer edges of the star = 4 triangles × 2 sides = 8'), `${LNG('प्रत्येक', 'each')} = ${a} → 8 × ${a} = ${8 * a}`, '⚡ चौरसाच्या बाजू आता आत आहेत — त्या मोजू नका|⚡ the sides of the square are now inside — do not count them'], { fig }); }, 3];
  const polyA = P => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
  const PTS = P => P.map(p => p.map(z => +(+z).toFixed(2)).join(',')).join(' ');
  K.a6_cutCorner = ['कोपरे कापलेला आयत: उरलेले क्षेत्रफळ व परिमिती (आकृती)|Rectangle with corners cut: area and perimeter left (figure)', (R, L) => {
    const Lc = R.ri(8, 20), B = R.ri(6, Math.min(14, Lc - 1)), c = R.ri(1, Math.floor(Math.min(Lc, B) / 3)), sc = Math.floor(Math.min(260 / Lc, 160 / B) * 100) / 100, x0 = Math.round((290 - Lc * sc) / 2) + 6, y0 = 15, X = u => +(x0 + u * sc).toFixed(2), Y = u => +(y0 + u * sc).toFixed(2), k = R.pick([4, 4, 2, 1]);
    const cut = [1, 1, k >= 2 ? 1 : 0, k === 4 || (k === 2 && false) ? 1 : 0]; if (k === 4) cut[2] = cut[3] = 1; else if (k === 2) { cut[1] = 0; cut[2] = 1; cut[3] = 0; } else { cut[1] = cut[2] = cut[3] = 0; }
    // corners: 0 top-left, 1 top-right, 2 bottom-right, 3 bottom-left
    const P = []; const add = (x, y) => P.push([X(x), Y(y)]);
    if (cut[0]) { add(0, c); add(c, c); add(c, 0); } else add(0, 0);
    if (cut[1]) { add(Lc - c, 0); add(Lc - c, c); add(Lc, c); } else add(Lc, 0);
    if (cut[2]) { add(Lc, B - c); add(Lc - c, B - c); add(Lc - c, B); } else add(Lc, B);
    if (cut[3]) { add(c, B); add(c, B - c); add(0, B - c); } else add(0, B);
    const n = sum(cut), ar = Lc * B - n * c * c, per = 2 * (Lc + B), askA = R.r() < 0.55;
    const fig = SVG(340, Math.round(B * sc + 50), `<rect x="${X(0)}" y="${Y(0)}" width="${+(Lc * sc).toFixed(2)}" height="${+(B * sc).toFixed(2)}" fill="none" stroke="#bbb" stroke-dasharray="4 3"/><polygon class="shape" points="${PTS(P)}" fill="#fde68a" stroke="#222" stroke-width="2"/>`
      + TXF(X(Lc / 2), Y(B) + 18, LNG(`${Lc} सेमी`, `${Lc} cm`), 'font-size="12"') + TXF(X(Lc) + 0, Y(B / 2), '', '') + `<text x="${X(Lc) + 4}" y="${Y(B / 2)}" font-size="12" font-family="Arial">${B} ${LNG('सेमी', 'cm')}</text>`, ` data-ask="${askA ? 'area' : 'perim'}" data-scale="${+sc.toFixed(4)}"`);
    const cn = LNG(n === 4 ? 'चारही कोपऱ्यांतून' : n === 2 ? 'दोन कोपऱ्यांतून' : 'एका कोपऱ्यातून', n === 4 ? 'from all four corners' : n === 2 ? 'from two corners' : 'from one corner');
    return G(R, `${Lc} सेमी × ${B} सेमी आयताकृती कागदातून ${cn} ${c} सेमी बाजूचे चौरस कापले (आकृती). उरलेल्या कागदाची ${askA ? 'क्षेत्रफळ' : 'परिमिती'} किती?`.replace('ची क्षेत्रफळ', 'चे क्षेत्रफळ').replace(n === 1 ? 'बाजूचे चौरस कापले' : '#', 'बाजूचा चौरस कापला'), `${n === 1 ? 'A square' : 'Squares'} of side ${c} cm ${n === 1 ? 'is' : 'are'} cut ${cn} of a ${Lc} cm × ${B} cm sheet of paper (see the figure). What is the ${askA ? 'area' : 'perimeter'} of the paper left?`,
      askA ? SQ(ar, 'cm') : UN(per, 'cm'), askA ? [Lc * B, Lc * B - n * c, ar - c * c, Lc * B - 4 * c * c === ar ? ar + 2 * c * c : Lc * B - 4 * c * c].filter(z => z > 0 && z !== ar).map(z => SQ(z, 'cm')) : [per - n * 2 * c, per + n * 2 * c, per - n * c, Lc * B].filter(z => z > 0 && z !== per).map(z => UN(z, 'cm')),
      askA ? [`${Lc} × ${B} = ${Lc * B}`, `${LNG('कापले', 'cut')}: ${n} × ${c} × ${c} = ${n * c * c}`, `${Lc * B} − ${n * c * c} = ${ar} ${LNG('चौ. सेमी', 'sq. cm')}`]
        : [LNG('कोपऱ्यातील चौरस कापला तर दोन कडा जातात व तेवढ्याच लांबीच्या दोन कडा आत येतात', 'cutting a corner square removes two edges and adds two edges of the same length'), `${LNG('परिमिती तशीच', 'perimeter unchanged')} = 2 × (${Lc} + ${B}) = ${per}`, '⚡ कोपरा कापला → परिमिती तीच; बाजूच्या मधून कापला → परिमिती वाढते|⚡ corner cut → same perimeter; cut from the middle of a side → perimeter grows'], { fig }); }, 2];
  // shaded / unshaded area: polygon.shape (whole), polygon.sh (shaded), polygon.hole (taken out of the shaded part)
  K.a6_shaded = ['रंगवलेला / न रंगवलेला भाग: रस्ते, कडा, त्रिकोण (आकृती)|Shaded and unshaded area: roads, borders, triangles (figure)', (R, L) => {
    const v = R.ri(0, 2), Lc = R.pick([20, 24, 25, 30, 36, 40, 45, 50, 60]), B = R.pick([12, 15, 16, 18, 20, 24, 30].filter(b => b < Lc)), sc = Math.floor(Math.min(260 / Lc, 150 / B) * 100) / 100, x0 = Math.round((290 - Lc * sc) / 2) + 6, y0 = 12, X = u => +(x0 + u * sc).toFixed(2), Y = u => +(y0 + u * sc).toFixed(2), M = (x, y) => [X(x), Y(y)];
    const outer = [M(0, 0), M(Lc, 0), M(Lc, B), M(0, B)], lab = TXF(X(Lc / 2), Y(B) + 18, LNG(`${Lc} मी`, `${Lc} m`), 'font-size="12"') + `<text x="${X(Lc) + 4}" y="${Y(B / 2)}" font-size="12" font-family="Arial">${B} ${LNG('मी', 'm')}</text>`, H = Math.round(B * sc + 40);
    const ask = R.r() < 0.5 ? 'shaded' : 'unshaded';
    if (v === 0) { const w = R.pick([1, 2, 3, 4].filter(z => z * 4 < B)), a = Math.floor((Lc - w) / 2), bb = Math.floor((B - w) / 2), cost = R.r() < 0.4 ? R.pick([5, 8, 10, 12, 15, 20]) : 0;
      const cr = [M(a, 0), M(a + w, 0), M(a + w, bb), M(Lc, bb), M(Lc, bb + w), M(a + w, bb + w), M(a + w, B), M(a, B), M(a, bb + w), M(0, bb + w), M(0, bb), M(a, bb)], sh = (Lc + B - w) * w, un = Lc * B - sh, val = ask === 'shaded' ? sh : un;
      const fig = SVG(340, H, `<polygon class="shape" points="${PTS(outer)}" fill="#bbf7d0" stroke="#222" stroke-width="2"/><polygon class="sh" points="${PTS(cr)}" fill="#a8a29e" stroke="#222"/>` + lab + TXF(X(a + w / 2), Y(bb / 2), `${w}`, 'font-size="11"'), ` data-ask="${ask}" data-scale="${+sc.toFixed(4)}"${cost ? ` data-mul="${cost}"` : ''}`);
      const what = ask === 'shaded' ? LNG('रस्त्यांचे (रंगवलेला भाग)', 'the roads (shaded part)') : LNG('रस्ते सोडून उरलेल्या हिरवळीचे', 'the lawn left without the roads');
      if (cost) return G(R, `${Lc} मी × ${B} मी बागेच्या मधोमध एकमेकांना छेदणारे ${w} मी रुंदीचे दोन रस्ते आहेत (आकृती). ${what} क्षेत्रफळ ₹ ${cost} प्रति चौ. मी दराने तयार करण्याचा खर्च किती?`, `A ${Lc} m × ${B} m garden has two crossing roads ${w} m wide through its middle (see the figure). What does it cost to lay ${what} at ₹ ${cost} per sq. m?`,
        RS(val * cost), [(ask === 'shaded' ? un : sh) * cost, (Lc + B) * w * cost, val * cost + w * w * cost, (ask === 'shaded' ? (Lc + B) * w : Lc * B) * cost].filter(z => z > 0 && z !== val * cost).map(RS),
        [`${LNG('रस्ते', 'roads')} = ${Lc} × ${w} + ${B} × ${w} − ${w} × ${w} = ${sh} ${LNG('चौ. मी', 'sq. m')}`, ...(ask === 'unshaded' ? [`${LNG('हिरवळ', 'lawn')} = ${Lc * B} − ${sh} = ${un}`] : []), `${val} × ${cost} = ${RS(val * cost)}`, '⚡ मधला चौरस दोनदा मोजला जातो, एकदा वजा करा|⚡ the middle square is counted twice: take it off once'], { fig });
      return G(R, `${Lc} मी × ${B} मी बागेच्या मधोमध एकमेकांना छेदणारे ${w} मी रुंदीचे दोन रस्ते आहेत (आकृती). ${what} क्षेत्रफळ किती?`, `A ${Lc} m × ${B} m garden has two crossing roads ${w} m wide through its middle (see the figure). What is the area of ${what}?`, SQ(val, 'm'),
        [ask === 'shaded' ? un : sh, (Lc + B) * w, val + w * w, Lc * B].filter(z => z > 0 && z !== val).map(z => SQ(z, 'm')),
        [`${LNG('रस्ते', 'roads')} = ${Lc} × ${w} + ${B} × ${w} − ${w} × ${w} = ${sh}`, ...(ask === 'unshaded' ? [`${LNG('हिरवळ', 'lawn')} = (${Lc} − ${w}) × (${B} − ${w}) = ${un}`] : []), '⚡ पद्धत 2: रस्ते बाजूला सरकवले की हिरवळ = (L − w) × (B − w)|⚡ Method 2: slide the roads to the edge → lawn = (L − w) × (B − w)'], { fig }); }
    if (v === 1) { const w = R.pick([1, 2, 3].filter(z => z * 4 < B)), inner = [M(w, w), M(Lc - w, w), M(Lc - w, B - w), M(w, B - w)], sh = Lc * B - (Lc - 2 * w) * (B - 2 * w), un = Lc * B - sh, val = ask === 'shaded' ? sh : un;
      const fig = SVG(340, H, `<polygon class="shape sh" points="${PTS(outer)}" fill="#a8a29e" stroke="#222" stroke-width="2"/><polygon class="hole" points="${PTS(inner)}" fill="#bbf7d0" stroke="#222"/>` + lab, ` data-ask="${ask}" data-scale="${+sc.toFixed(4)}"`);
      return G(R, `${Lc} मी × ${B} मी मैदानाच्या आतल्या बाजूने कडेला ${w} मी रुंदीचा रस्ता (रंगवलेला) आहे. ${ask === 'shaded' ? 'रस्त्याचे' : 'आतल्या मैदानाचे'} क्षेत्रफळ किती?`, `A ${Lc} m × ${B} m ground has a path ${w} m wide (shaded) along its inside edge. What is the area of ${ask === 'shaded' ? 'the path' : 'the ground inside the path'}?`, SQ(val, 'm'),
        [ask === 'shaded' ? un : sh, 2 * (Lc + B) * w, (Lc - w) * (B - w), val + 4 * w * w].filter(z => z > 0 && z !== val).map(z => SQ(z, 'm')),
        [`${LNG('आतला आयत', 'inner rectangle')} = (${Lc} − ${2 * w}) × (${B} − ${2 * w}) = ${un}`, ...(ask === 'shaded' ? [`${LNG('रस्ता', 'path')} = ${Lc * B} − ${un} = ${sh}`] : []), '⚡ आतल्या बाजूचा रस्ता: दोन्ही बाजूंनी कमी होते → 2w वजा|⚡ a path inside: it comes off both sides → subtract 2w']); }
    const t = R.ri(0, Lc), tri = [M(0, B), M(Lc, B), M(t, 0)], sh = Lc * B / 2, val = sh;
    const fig = SVG(340, H, `<polygon class="shape" points="${PTS(outer)}" fill="#fff" stroke="#222" stroke-width="2"/><polygon class="sh" points="${PTS(tri)}" fill="#fcd34d" stroke="#222"/>` + lab, ` data-ask="${ask}" data-scale="${+sc.toFixed(4)}"`);
    if (!Number.isInteger(sh)) return null;
    return G(R, `${Lc} मी × ${B} मी आयतात एक त्रिकोण रंगवला आहे: त्याचा पाया आयताची खालची बाजू व शिरोबिंदू वरच्या बाजूवर आहे. ${ask === 'shaded' ? 'रंगवलेल्या' : 'न रंगवलेल्या'} भागाचे क्षेत्रफळ किती?`, `In a ${Lc} m × ${B} m rectangle a triangle is shaded: its base is the bottom side and its top vertex is on the top side. What is the area of the ${ask === 'shaded' ? 'shaded' : 'unshaded'} part?`, SQ(val, 'm'),
      [Lc * B, Lc * B / 4, Lc + B, Lc * B / 3].filter(z => isN(z) && z !== val).map(z => SQ(z, 'm')), [`${LNG('त्रिकोण', 'triangle')} = ½ × ${Lc} × ${B} = ${sh}`, `${LNG('न रंगवलेला', 'unshaded')} = ${Lc * B} − ${sh} = ${Lc * B - sh}`, '⚡ शिरोबिंदू वरच्या बाजूवर कुठेही असो — त्रिकोण नेहमी आयताचा अर्धा|⚡ wherever the top vertex is, the triangle is always half the rectangle'], { fig }); }, 2];
  K.a6_areaWord = ['क्षेत्रफळ व परिमिती: शाब्दिक (एकके, कुंपण, समान क्षेत्रफळ, खर्च)|Area and perimeter: word problems (units, fencing, equal areas, cost)', (R, L) => {
    const v = R.ri(0, 4);
    if (v === 0) { for (let t = 0; t < 40; t++) { const lc = R.pick([200, 250, 300, 400, 500, 600, 800]), bc = R.pick([50, 75, 100, 120, 150, 200, 250]), A = lc * bc / 10000; if (!ok3(A) || lc <= bc) continue;
        return G(R, `एका आयताकृती चटईचे क्षेत्रफळ ${D(A)} चौ. मी व रुंदी ${bc} सेमी आहे. चटईची लांबी किती सेमी?`, `A rectangular mat has an area of ${D(A)} sq. m and a breadth of ${bc} cm. What is its length in cm?`, UN(lc, 'cm'), [lc / 10, lc * 10, lc / 100, lc + 100].filter(z => ok3(z) && z !== lc).map(z => UN(z, 'cm')),
          [`${D(A)} ${LNG('चौ. मी', 'sq. m')} = ${D(A)} × 10,000 = ${IN(A * 10000)} ${LNG('चौ. सेमी', 'sq. cm')}`, `${IN(A * 10000)} ÷ ${bc} = ${lc} ${LNG('सेमी', 'cm')}`, '⚡ 1 चौ. मी = 100 × 100 = 10,000 चौ. सेमी (100 नव्हे)|⚡ 1 sq. m = 100 × 100 = 10,000 sq. cm (not 100)']); }
      return null; }
    if (v === 1) { const Lc = R.ri(12, 60), B = R.ri(8, Lc - 1), r = R.pick([1, 2, 3, 4]), c = R.pick([5, 8, 10, 12, 15, 20, 25]), P = 2 * (Lc + B), tot = P * r * c;
      return G(R, `${Lc} मी × ${B} मी आयताकृती शेताभोवती तारेचे ${r} ${r === 1 ? 'वेढा' : 'वेढे'} घालायचे आहेत. तार ₹ ${c} प्रति मीटर असेल, तर खर्च किती?`, `${r} round${r === 1 ? '' : 's'} of wire ${r === 1 ? 'is' : 'are'} to go round a ${Lc} m × ${B} m field. If the wire costs ₹ ${c} a metre, what is the cost?`, RS(tot), [(Lc + B) * r * c, P * c, Lc * B * c, P * r * c + c * r].filter(z => z !== tot).map(RS),
        [`${LNG('परिमिती', 'perimeter')} = 2 × (${Lc} + ${B}) = ${P} ${LNG('मी', 'm')}`, `${LNG('तार', 'wire')} = ${P} × ${r} = ${P * r} ${LNG('मी', 'm')}`, `${P * r} × ${c} = ${RS(tot)}`]); }
    if (v === 2) { for (let t = 0; t < 40; t++) { const s = R.ri(6, 24), l = R.ri(s + 1, 48), b = s * s / l; if (!isN(b)) continue;
        return G(R, `${s} सेमी बाजूच्या चौरसाचे क्षेत्रफळ ${l} सेमी लांबीच्या आयताच्या क्षेत्रफळाएवढे आहे. आयताची रुंदी किती?`, `A square of side ${s} cm has the same area as a rectangle ${l} cm long. What is the breadth of the rectangle?`, UN(b, 'cm'), [4 * s - l > 0 ? (4 * s - 2 * l) / 2 > 0 ? (4 * s - 2 * l) / 2 : b + 2 : b + 3, l - s, b * 2, s].filter(z => ok3(z) && z > 0 && z !== b).map(z => UN(z, 'cm')),
          [`${LNG('चौरस', 'square')} = ${s} × ${s} = ${s * s}`, `${s * s} ÷ ${l} = ${b}`]); }
      return null; }
    if (v === 3) { const s = R.ri(8, 30), d = R.ri(1, s - 2), l = s + d, b = s - d, diff = d * d;
      return G(R, `एका चौरसाची व एका आयताची परिमिती सारखीच, ${4 * s} सेमी आहे. आयताची लांबी ${l} सेमी आहे. दोघांच्या क्षेत्रफळांत किती फरक आहे?`, `A square and a rectangle have the same perimeter, ${4 * s} cm. The rectangle is ${l} cm long. What is the difference between their areas?`, SQ(diff, 'cm'), [2 * d, d, s * s - l * l > 0 ? s * s - l * l : diff + d, diff * 2].filter(z => z > 0 && z !== diff).map(z => SQ(z, 'cm')),
        [`${LNG('चौरसाची बाजू', 'side of the square')} = ${4 * s} ÷ 4 = ${s} → ${s * s}`, `${LNG('आयत', 'rectangle')}: ${LNG('लांबी + रुंदी', 'length + breadth')} = ${2 * s} → ${LNG('रुंदी', 'breadth')} ${b} → ${l} × ${b} = ${l * b}`, `${s * s} − ${l * b} = ${diff}`, '⚡ परिमिती सारखी असेल तर चौरसाचे क्षेत्रफळ सर्वांत जास्त|⚡ for the same perimeter, the square has the greatest area']); }
    const t2 = R.ri(0, 1), b = R.ri(4, 30), h = R.ri(3, 24) * 2, A = b * h / 2;
    if (t2) return G(R, `एका त्रिकोणाचा पाया ${b} सेमी व उंची ${h} सेमी आहे. त्याचे क्षेत्रफळ किती?`, `A triangle has a base of ${b} cm and a height of ${h} cm. What is its area?`, SQ(A, 'cm'), [b * h, b + h, A + b, 2 * (b + h)].filter(z => z !== A).map(z => SQ(z, 'cm')), ['त्रिकोणाचे क्षेत्रफळ = ½ × पाया × उंची|area of a triangle = ½ × base × height', `½ × ${b} × ${h} = ${A}`]);
    return G(R, `एका त्रिकोणाचे क्षेत्रफळ ${A} चौ. सेमी व पाया ${b} सेमी आहे. त्याची उंची किती?`, `A triangle has an area of ${A} sq. cm and a base of ${b} cm. What is its height?`, UN(h, 'cm'), [h / 2, A / b > 0 && ok3(A / b) && A / b !== h ? A / b : h + 1, 2 * h, h + 4].filter(z => ok3(z) && z !== h).map(z => UN(z, 'cm')), [`${LNG('उंची', 'height')} = 2 × ${LNG('क्षेत्रफळ', 'area')} ÷ ${LNG('पाया', 'base')} = 2 × ${A} ÷ ${b} = ${h}`]); }, 3];
  K.a6_rectNot = ['दिलेल्या क्षेत्रफळासाठी चुकीची लांबी-रुंदी ओळखा|Which length and breadth do NOT give the area', (R, L) => {
    const A = R.pick([24, 30, 36, 40, 42, 48, 54, 56, 60, 64, 72, 80, 84, 90, 96, 100, 108, 120, 144]), th = R.pick([['एका आयताचे', 'A rectangle'], ['एका आयताकृती कागदाचे', 'A rectangular sheet of paper'], ['एका आयताकृती फरशीचे', 'A rectangular tile']]), fac = []; for (let i = 1; i * i <= A; i++) if (A % i === 0 && i > 1) fac.push([A / i, i]); if (fac.length < 3) return null;
    const ok = R.shuffle(fac).slice(0, 3).map(([l, b]) => R.r() < 0.3 && l % 10 === 0 ? LNG(`${l / 10} डेसिमी, ${b} सेमी`, `${l / 10} dm, ${b} cm`) : LNG(`${l} सेमी, ${b} सेमी`, `${l} cm, ${b} cm`));
    let w; for (let t = 0; t < 20; t++) { const b = R.ri(2, 12), l = Math.round(A / b) + R.pick([1, 2, -1]); if (l * b !== A && l > 0) { w = LNG(`${l} सेमी, ${b} सेमी`, `${l} cm, ${b} cm`); break; } } if (!w) return null;
    return G(R, `${th[0]} क्षेत्रफळ ${A} चौ. सेमी आहे. खालीलपैकी कोणती लांबी व रुंदी त्याची असू शकत नाही?`, `${th[1]} has an area of ${A} sq. cm. Which of these can NOT be its length and breadth?`, w, ok, [`${LNG('प्रत्येक जोडीचा गुणाकार', 'multiply each pair')}: ${LNG('जो', 'the one that is not')} ${A} ${LNG('नाही तो चूक', 'is wrong')}`, '⚡ 1 डेसिमी = 10 सेमी: आधी एकक एकच करा|⚡ 1 dm = 10 cm: make the units the same first']); }, 1];
  K.a6_triArea = ['त्रिकोणाचे क्षेत्रफळ: पाया व उंची (आकृती)|Area of a triangle: base and height (figure)', (R, L) => {
    const b = R.ri(4, 20), h = R.ri(2, 12) * 2, sc = Math.floor(Math.min(260 / b, 140 / h) * 100) / 100, x0 = (340 - b * sc) / 2, y0 = 160, ax = R.r() < 0.4 ? 0 : R.ri(1, b - 1), right = ax === 0, A = b * h / 2;
    const P = [[x0, y0], [x0 + b * sc, y0], [x0 + ax * sc, y0 - h * sc]].map(p => p.map(z => +z.toFixed(2)));
    let bd = `<polygon class="shape" points="${PTS(P)}" fill="#fde68a" stroke="#222" stroke-width="2"/>` + TXF(x0 + b * sc / 2, y0 + 18, LNG(`${b} सेमी`, `${b} cm`), 'font-size="12"');
    bd += `<line x1="${P[2][0]}" y1="${P[2][1]}" x2="${P[2][0]}" y2="${y0}" stroke="#b45309" stroke-dasharray="5 3" stroke-width="1.5"/><rect x="${P[2][0]}" y="${y0 - 10}" width="10" height="10" fill="none" stroke="#b45309"/>` + `<text x="${P[2][0] + 6}" y="${(y0 + P[2][1]) / 2}" font-size="12" font-family="Arial" fill="#b45309">${h} ${LNG('सेमी', 'cm')}</text>`;
    const fig = SVG(340, 190, bd, ` data-ask="area" data-scale="${+sc.toFixed(4)}"`);
    return G(R, `आकृतीतील ${right ? 'काटकोन ' : ''}त्रिकोणाचा पाया ${b} सेमी व उंची ${h} सेमी आहे. त्रिकोणाचे क्षेत्रफळ किती?`, `The ${right ? 'right ' : ''}triangle in the figure has a base of ${b} cm and a height of ${h} cm. What is its area?`, SQ(A, 'cm'), [b * h, A / 2 === Math.floor(A / 2) ? A / 2 : A + 1, b + h, A + b].filter(z => z !== A).map(z => SQ(z, 'cm')),
      ['½ × पाया × उंची|½ × base × height', `½ × ${b} × ${h} = ${A}`, '⚡ त्रिकोण = त्याच पाया-उंचीच्या आयताचा अर्धा|⚡ a triangle is half the rectangle on the same base and height'], { fig }); }, 1];

  /* ── 20. a6m_vol घन व इष्टिकाचिती ── */
  K.a6_cubesJoin = ['घन जोडून इष्टिकाचिती: घनफळ, लांबी, लपलेली पृष्ठे|Cubes joined into a cuboid: volume, length, hidden faces', (R, L) => {
    const n = R.ri(2, 6), a = R.ri(2, 10), v = R.ri(0, 2);
    if (v === 0) return G(R, `${a} सेमी कडेचे ${n} घन एका ओळीत जोडून इष्टिकाचिती बनवली. तिचे घनफळ किती?`, `${n} cubes of edge ${a} cm are joined in a row to make a cuboid. What is its volume?`, CU(n * a ** 3, 'cm'), [a ** 3, n * a * a, n ** 3 * a ** 3, n * a ** 3 + a * a].filter(z => z !== n * a ** 3).map(z => CU(z, 'cm')),
      [`${LNG('एका घनाचे घनफळ', 'one cube')} = ${a} × ${a} × ${a} = ${a ** 3}`, `${n} × ${a ** 3} = ${n * a ** 3}`, `पद्धत 2: ${n * a} × ${a} × ${a} = ${n * a ** 3}|Method 2: ${n * a} × ${a} × ${a} = ${n * a ** 3}`]);
    if (v === 1) return G(R, `${a} सेमी कडेचे ${n} घन एका ओळीत जोडले. तयार इष्टिकाचितीची लांबी, रुंदी व उंची किती?`, `${n} cubes of edge ${a} cm are joined in a row. What are the length, breadth and height of the cuboid?`, `${n * a} × ${a} × ${a}`, [`${n * a} × ${n * a} × ${a}`, `${a} × ${a} × ${a}`, `${n * a} × ${2 * a} × ${a}`, `${(n + 1) * a} × ${a} × ${a}`],
      [`${LNG('लांबी', 'length')} = ${n} × ${a} = ${n * a}; ${LNG('रुंदी व उंची घनाएवढीच', 'breadth and height stay')} ${a}`]);
    const hid = 2 * (n - 1);
    return G(R, `${n} सारखे घन एका ओळीत एकमेकांना चिकटवले. एकूण किती पृष्ठे (चौरस) झाकली गेली — बाहेरून दिसत नाहीत?`, `${n} equal cubes are glued in a row. How many square faces in all are hidden (not seen from outside)?`, hid, [n - 1, 6 * n - hid, n, 2 * n].filter(z => z !== hid && z >= 0), [`${LNG('जोड', 'joins')} = ${n} − 1 = ${n - 1}`, `${LNG('प्रत्येक जोडात 2 पृष्ठे लपतात', 'each join hides 2 faces')} → 2 × ${n - 1} = ${hid}`]); }, 2];
  const CUBES = [1, 8, 27, 64, 125, 216, 343, 512, 729, 1000, 1331, 1728, 2197, 2744, 3375, 4096, 4913, 5832, 6859, 8000];
  K.a6_melt = ['वितळवून नवा आकार: घनफळ तेच|Melted into a new shape: the volume stays the same', (R, L) => {
    const v = R.ri(0, 1);
    if (v === 0) { for (let t = 0; t < 60; t++) { const s = R.ri(4, 20), V = s ** 3, l = R.pick([2, 4, 8, 16, 3, 9, 6, 12, 18, 27].filter(x => V % x === 0)), rest = V / l, b = R.pick([2, 3, 4, 6, 8, 9, 12, 16].filter(x => rest % x === 0)), h = b ? rest / b : 0; if (!b || h < 2 || new Set([l, b, h]).size < 2 || l === s) continue;
        return G(R, `${l} सेमी × ${b} सेमी × ${h} सेमी मापाचा धातूचा ठोकळा वितळवून एक घन बनवला. घनाची कड किती?`, `A metal block ${l} cm × ${b} cm × ${h} cm is melted and made into a cube. What is the edge of the cube?`, UN(s, 'cm'), [s + 1, s - 1, Math.round((l + b + h) / 3) === s ? s + 2 : Math.round((l + b + h) / 3), s * 2].map(z => UN(z, 'cm')),
          [`${LNG('घनफळ', 'volume')} = ${l} × ${b} × ${h} = ${IN(V)}`, `${LNG('कड', 'edge')} × ${LNG('कड', 'edge')} × ${LNG('कड', 'edge')} = ${IN(V)} → ${s}`, '⚡ वितळवले तरी घनफळ बदलत नाही|⚡ melting does not change the volume']); }
      return null; }
    for (let t = 0; t < 60; t++) { const s = R.ri(4, 16), V = s ** 3, l = R.pick([s * 2, s * 4, 2 * s, 16, 32, 8].filter(x => V % x === 0)), b = R.pick([s, s / 2, 4, 8, 2].filter(x => Number.isInteger(x) && (V / l) % x === 0)), h = V / l / b; if (!isN(h) || h < 1 || l === b) continue;
      return G(R, `${s} सेमी कडेचा घन वितळवून ${l} सेमी लांब व ${b} सेमी रुंद इष्टिकाचिती बनवली. तिची उंची किती?`, `A cube of edge ${s} cm is melted into a cuboid ${l} cm long and ${b} cm wide. What is its height?`, UN(h, 'cm'), [h * 2, h + 2, s, l / 2 !== h ? l / 2 : h + 4].filter(z => ok3(z) && z !== h).map(z => UN(z, 'cm')),
        [`${LNG('घनफळ', 'volume')} = ${s}³ = ${IN(V)}`, `${LNG('उंची', 'height')} = ${IN(V)} ÷ (${l} × ${b}) = ${h}`]); }
    return null; }, 2];
  K.a6_smallCubes = ['मोठ्या घनात किती लहान घन, लहान घनांपासून मोठा घन|How many small cubes in a big one, a big cube from small ones', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 0) { const a = R.ri(1, 5), k = R.ri(2, 6), A = a * k, n = k ** 3;
      return G(R, `${A} सेमी कडेच्या घनाचे ${a} सेमी कडेचे किती लहान घन कापता येतील?`, `How many small cubes of edge ${a} cm can be cut from a cube of edge ${A} cm?`, n, [k * k, 3 * k, k, 6 * k * k].filter(z => z !== n),
        [`${LNG('प्रत्येक दिशेला', 'along each edge')} ${A} ÷ ${a} = ${k}`, `${k} × ${k} × ${k} = ${n}`, '⚡ फक्त कडेने भागून थांबू नका — तीन दिशांचा गुणाकार|⚡ do not stop at edge ÷ edge — multiply for all three directions']); }
    if (v === 1) { const a = R.ri(1, 4), x = R.ri(2, 6), y = R.ri(2, 5), z = R.ri(1, 4), n = x * y * z;
      return G(R, `${x * a} सेमी × ${y * a} सेमी × ${z * a} सेमी इष्टिकाचितीत ${a} सेमी कडेचे किती घन मावतील?`, `How many cubes of edge ${a} cm fit into a cuboid of ${x * a} cm × ${y * a} cm × ${z * a} cm?`, n, [x + y + z, n * a, x * y, n * 2].filter(q => q !== n),
        [`${x * a} ÷ ${a} = ${x}, ${y * a} ÷ ${a} = ${y}, ${z * a} ÷ ${a} = ${z}`, `${x} × ${y} × ${z} = ${n}`]); }
    const k = R.pick([2, 3, 4]), a = R.ri(2, 8), n = k ** 3;
    return G(R, `${a} सेमी कडेचे ${n} सारखे घन जोडून एक मोठा घन बनवला. मोठ्या घनाची कड किती?`, `${n} equal cubes of edge ${a} cm are put together to make one big cube. What is the edge of the big cube?`, UN(k * a, 'cm'), [n * a, a * n / 2, (k + 1) * a, a * k * k].filter(z => z !== k * a).map(z => UN(z, 'cm')),
      [`${n} = ${k} × ${k} × ${k} → ${LNG('प्रत्येक कडेवर', 'along each edge')} ${k}`, `${k} × ${a} = ${k * a}`]); }, 2];
  K.a6_volLitre = ['टाकीचे घनफळ लीटरमध्ये, पाण्याची उंची|Volume of a tank in litres, height of the water', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 0) { const l = R.ri(1, 4), b = R.ri(1, 3), h = R.ri(1, 3), V = l * b * h;
      return G(R, `${l} मी × ${b} मी × ${h} मी मापाच्या पाण्याच्या टाकीत किती लीटर पाणी मावेल?`, `How many litres of water will a tank of ${l} m × ${b} m × ${h} m hold?`, UN(V * 1000, 'L'), [V * 100, V, V * 10000, (V + 1) * 1000].map(z => UN(z, 'L')),
        [`${LNG('घनफळ', 'volume')} = ${l} × ${b} × ${h} = ${V} ${LNG('घन मी', 'cu. m')}`, `1 ${LNG('घन मी', 'cu. m')} = 1000 ${LNG('लीटर', 'L')} → ${IN(V * 1000)}`]); }
    if (v === 1) { const l = R.pick([20, 25, 30, 40, 50]), b = R.pick([10, 20, 25, 30]), h = R.pick([10, 12, 15, 20, 30, 40]), V = l * b * h;
      return G(R, `${l} सेमी × ${b} सेमी × ${h} सेमी मापाच्या मत्स्यपेटीत किती लीटर पाणी मावेल?`, `How many litres does a fish tank ${l} cm × ${b} cm × ${h} cm hold?`, UN(V / 1000, 'L'), [V / 100, V / 10000, V / 1000 * 10, V / 1000 + 5].filter(ok3).map(z => UN(z, 'L')),
        [`${l} × ${b} × ${h} = ${IN(V)} ${LNG('घन सेमी', 'cu. cm')}`, `1000 ${LNG('घन सेमी', 'cu. cm')} = 1 ${LNG('लीटर', 'L')} → ${IN(V)} ÷ 1000 = ${D(V / 1000)}`]); }
    for (let t = 0; t < 40; t++) { const l = R.pick([2, 3, 4, 5]), b = R.pick([1, 2, 3]), Lt = R.pick([1500, 2000, 3000, 4500, 6000, 7500, 9000, 12000]), h = Lt / 1000 / (l * b); if (!ok3(h) || h > 3) continue;
      return G(R, `${l} मी लांब व ${b} मी रुंद टाकीत ${IN(Lt)} लीटर पाणी ओतले. पाण्याची उंची किती?`, `${IN(Lt)} litres of water are poured into a tank ${l} m long and ${b} m wide. How high does the water stand?`, LNG(`${D(h * 100)} सेमी`, `${D(h * 100)} cm`), [h * 10, h * 1000, h * 100 + 10, h * 50].filter(z => ok3(z) && D(z) !== D(h * 100)).map(z => LNG(`${D(z)} सेमी`, `${D(z)} cm`)),
        [`${IN(Lt)} ${LNG('लीटर', 'L')} = ${D(Lt / 1000)} ${LNG('घन मी', 'cu. m')}`, `${D(Lt / 1000)} ÷ (${l} × ${b}) = ${D(h)} ${LNG('मी', 'm')} = ${D(h * 100)} ${LNG('सेमी', 'cm')}`]); }
    return null; }, 2];
  K.a6_cubeSide = ['घनाची कड घनफळावरून; कड दुप्पट → घनफळ किती पट|Edge of a cube from its volume; edge doubled → how many times the volume', (R, L) => {
    const v = R.ri(0, 1);
    if (v === 0) { const s = R.ri(2, 20), V = s ** 3;
      return G(R, `एका घनाचे घनफळ ${IN(V)} घन सेमी आहे. त्याची कड किती?`, `A cube has a volume of ${IN(V)} cu. cm. What is its edge?`, UN(s, 'cm'), [V / 3 === Math.floor(V / 3) && V / 3 < 999 ? V / 3 : s + 3, s * s, s + 1, s - 1].filter(z => z > 0 && z !== s).map(z => UN(z, 'cm')),
        [`${s} × ${s} × ${s} = ${IN(V)}`, '⚡ शेवटचा अंक पाहा: 8 → 2, 7 → 3, 4 → 4, 5 → 5, 6 → 6, 3 → 7, 2 → 8, 9 → 9|⚡ look at the last digit: 8 → 2, 7 → 3, 4 → 4, 5 → 5, 6 → 6, 3 → 7, 2 → 8, 9 → 9']); }
    const k = R.pick([2, 3, 4]), up = R.r() < 0.7, f = k ** 3, w = LNG(k === 2 ? 'दुप्पट' : k === 3 ? 'तिप्पट' : 'चौपट', k === 2 ? 'doubled' : k === 3 ? 'made three times' : 'made four times');
    return G(R, `घनाची कड ${up ? w : LNG(`${k} ने भागली`, `divided by ${k}`)} केली तर त्याचे घनफळ ${up ? 'किती पट होईल' : 'मूळ घनफळाचा कितवा भाग होईल'}?`.replace('भागली केली', 'भागली'), `If the edge of a cube is ${up ? w : `divided by ${k}`}, ${up ? 'how many times the volume becomes' : 'what part of the old volume is the new volume'}?`, up ? `${f}` : `1/${f}`, up ? [k, k * k, 3 * k].map(String) : [`1/${k}`, `1/${k * k}`, `1/${3 * k}`],
      [`(${k})³ = ${f}`, '⚡ कड k पट → क्षेत्रफळ k² पट, घनफळ k³ पट|⚡ edge × k → area × k², volume × k³']); }, 1];
  const FACE_F = [
    ['इष्टिकाचितीला 6 पृष्ठे, 12 कडा व 8 शिरोबिंदू असतात.|A cuboid has 6 faces, 12 edges and 8 vertices.', 1, 'मोजा|count them'],
    ['घनाचे प्रत्येक पृष्ठ चौरस असते.|Every face of a cube is a square.', 1, 'सर्व कडा समान|all edges are equal'],
    ['इष्टिकाचितीची समोरासमोरची पृष्ठे सारखी असतात.|Opposite faces of a cuboid are identical.', 1, 'वर-खाली, पुढे-मागे, डावे-उजवे|top-bottom, front-back, left-right'],
    ['घनाच्या एका शिरोबिंदूत 3 कडा मिळतात.|Three edges meet at each vertex of a cube.', 1, 'लांबी, रुंदी, उंची|length, breadth, height'],
    ['घनासाठी: पृष्ठे + शिरोबिंदू − कडा = 2.|For a cube: faces + vertices − edges = 2.', 1, '6 + 8 − 12 = 2'],
    ['घनाच्या सर्व कडा समान लांबीच्या असतात.|All the edges of a cube are equal.', 1, 'व्याख्या|definition'],
    ['इष्टिकाचितीला 8 पृष्ठे असतात.|A cuboid has 8 faces.', 0, '6 पृष्ठे; 8 शिरोबिंदू|6 faces; 8 vertices'],
    ['घनाला 6 कडा असतात.|A cube has 6 edges.', 0, '12 कडा|12 edges'],
    ['इष्टिकाचितीचे प्रत्येक पृष्ठ चौरसच असते.|Every face of a cuboid is a square.', 0, 'साधारणपणे आयत|usually rectangles'],
    ['घनाच्या एका शिरोबिंदूत 4 पृष्ठे मिळतात.|Four faces meet at a vertex of a cube.', 0, '3 पृष्ठे|3 faces'],
    ['घनाला 12 शिरोबिंदू असतात.|A cube has 12 vertices.', 0, '8 शिरोबिंदू, 12 कडा|8 vertices, 12 edges'],
  ];
  K.a6_faces = ['घन व इष्टिकाचिती: पृष्ठे, कडा, शिरोबिंदू|Cube and cuboid: faces, edges, vertices', (R, L) => {
    const v = R.ri(0, 2);
    if (v === 0) { const t = twoOf(R, FACE_F); return t && stmt2(R, 'घन व इष्टिकाचितीविषयी|About cubes and cuboids:', t[0], t[1]); }
    if (v === 1) return pick4(R, 'घन व इष्टिकाचितीविषयी|About cubes and cuboids:', FACE_F.filter(x => x[1]), FACE_F.filter(x => !x[1]), R.r() < 0.6);
    const q = R.pick([['पृष्ठे + कडा', 'faces + edges', 18], ['कडा − शिरोबिंदू', 'edges − vertices', 4], ['पृष्ठे + शिरोबिंदू', 'faces + vertices', 14], ['कडा + शिरोबिंदू', 'edges + vertices', 20], ['पृष्ठे × शिरोबिंदू', 'faces × vertices', 48]]);
    return G(R, `इष्टिकाचितीसाठी ${q[0]} = ?`, `For a cuboid, ${q[1]} = ?`, q[2], [q[2] + 2, q[2] - 2, q[2] + 6, 26].filter(z => z !== q[2]), [LNG('पृष्ठे 6, कडा 12, शिरोबिंदू 8', 'faces 6, edges 12, vertices 8'), `→ ${q[2]}`]); }, 1];
  K.a6_cuboidFace = ['इष्टिकाचिती: पृष्ठाची परिमिती / क्षेत्रफळ दिले → घनफळ|Cuboid: perimeter or area of a face given → volume', (R, L) => {
    const s = R.ri(3, 12), h = R.ri(2, 20), V = s * s * h, v = R.ri(0, 1);
    if (v === 0) return G(R, `एका इष्टिकाचितीचा तळ चौरस आहे व त्याची परिमिती ${4 * s} सेमी आहे. इष्टिकाचितीची उंची ${h} सेमी असेल, तर घनफळ किती?`, `A cuboid has a square base with a perimeter of ${4 * s} cm. If its height is ${h} cm, what is its volume?`, CU(V, 'cm'), [4 * s * h, 16 * s * s * h, s * h, V + s * s].filter(z => z !== V).map(z => CU(z, 'cm')),
      [`${LNG('तळाची बाजू', 'side of the base')} = ${4 * s} ÷ 4 = ${s}`, `${s} × ${s} × ${h} = ${V}`, '⚡ परिमिती थेट गुणू नका — आधी बाजू काढा|⚡ do not multiply the perimeter — find the side first']);
    const b = R.ri(2, 15), A = s * b;
    return G(R, `एका पेटीच्या तळाचे क्षेत्रफळ ${A} चौ. सेमी व उंची ${h} सेमी आहे. पेटीचे घनफळ किती?`, `The base of a box has an area of ${A} sq. cm and the box is ${h} cm high. What is its volume?`, CU(A * h, 'cm'), [A + h, 2 * A * h, A * h / 2 === Math.floor(A * h / 2) ? A * h / 2 : A * h + h, A * h + A].filter(z => z !== A * h).map(z => CU(z, 'cm')), [`${LNG('घनफळ = तळाचे क्षेत्रफळ × उंची', 'volume = base area × height')} = ${A} × ${h} = ${A * h}`]); }, 1];

  /* ── 21. a6m_data माहितीचे वाचन (owner: a small lesson) ── */
  const CATS = [[['सफरचंद', 'Apple'], ['आंबा', 'Mango'], ['केळे', 'Banana'], ['पेरू', 'Guava'], ['चिकू', 'Chikoo'], ['द्राक्षे', 'Grapes']], [['क्रिकेट', 'Cricket'], ['खो-खो', 'Kho-kho'], ['कबड्डी', 'Kabaddi'], ['फुटबॉल', 'Football'], ['हॉकी', 'Hockey'], ['बुद्धिबळ', 'Chess']],
    [['सोम', 'Mon'], ['मंगळ', 'Tue'], ['बुध', 'Wed'], ['गुरु', 'Thu'], ['शुक्र', 'Fri'], ['शनि', 'Sat']]];
  const CTXB = [['आवडते फळ सांगणारी मुले', 'children who like each fruit'], ['प्रत्येक खेळ खेळणारी मुले', 'children who play each game'], ['प्रत्येक दिवशी विकलेली पुस्तके', 'books sold on each day']];
  // own bar graph: rect.bar (data-i), data-scale = px per unit; the gate reads the values back from the bar heights
  K.a6_barSet = ['स्तंभालेख वाचा: सर्वांत जास्त, फरक, बेरीज, सरासरी (आकृती)|Read a bar graph: the most, difference, total, average (figure)', (R, L) => {
    const ci = R.ri(0, 2), n = R.ri(4, 6), cats = CATS[ci].slice(0, n), step = R.pick([5, 10, 20, 25]), top = step * 8;
    for (let t = 0; t < 40; t++) { const vals = cats.map(() => step * R.ri(1, 8)); if (new Set(vals).size < n) continue;
      const sc = Math.floor(15000 / top) / 100, x0 = 44, y0 = 170, slot = Math.floor(286 / n); let b = `<line x1="${x0}" y1="${y0}" x2="${x0 + slot * n}" y2="${y0}" stroke="#222" stroke-width="1.5"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - 160}" stroke="#222" stroke-width="1.5"/>`;
      for (let g = 1; g <= 8; g++) { const y = +(y0 - g * step * sc).toFixed(2); b += `<line x1="${x0}" y1="${y}" x2="${x0 + slot * n}" y2="${y}" stroke="#e5e7eb"/><text x="${x0 - 4}" y="${y + 4}" font-size="11" text-anchor="end" font-family="Arial">${g * step}</text>`; }
      vals.forEach((v, i) => { const h = +(v * sc).toFixed(2); b += `<rect class="bar" data-i="${i}" data-lab="${LNG(cats[i][0], cats[i][1])}" x="${x0 + i * slot + slot * 0.2}" y="${+(y0 - h).toFixed(2)}" width="${+(slot * 0.6).toFixed(2)}" height="${h}" fill="#60a5fa" stroke="#1e3a8a"/>` + TXF(x0 + i * slot + slot / 2, y0 + 16, LNG(cats[i][0], cats[i][1]), 'font-size="12"'); });
      const v = R.ri(0, 4), N = i => LNG(cats[i][0], cats[i][1]), mx = vals.indexOf(Math.max(...vals)), mn = vals.indexOf(Math.min(...vals));
      let ask, q, a, w, st;
      if (v === 0) { const big = R.r() < 0.6, k = big ? mx : mn; ask = `${big ? 'max' : 'min'}`; q = [`स्तंभालेखानुसार सर्वांत ${big ? 'जास्त' : 'कमी'} कोणाचे?`, `According to the bar graph, which has the ${big ? 'most' : 'fewest'}?`]; a = N(k); w = cats.map((_, i) => i).filter(i => i !== k).map(N); st = [`${N(k)}: ${vals[k]}`]; }
      else if (v === 1) { const i = R.ri(0, n - 1), j = (i + R.ri(1, n - 1)) % n, d = Math.abs(vals[i] - vals[j]); ask = `diff:${i}:${j}`; q = [`${N(i)} व ${N(j)} यांच्या संख्येत किती फरक आहे?`, `What is the difference between ${N(i)} and ${N(j)}?`]; a = d; w = [vals[i] + vals[j], d + step, Math.abs(d - step) || d + 2 * step, vals[i]]; st = [`${vals[i]} − ${vals[j]}`.replace(/^(\d+) − (\d+)$/, (m0, p, r) => (+p >= +r ? `${p} − ${r}` : `${r} − ${p}`)) + ` = ${d}`]; }
      else if (v === 2) { const T = sum(vals); ask = 'sum'; q = ['स्तंभालेखातील सर्व संख्यांची बेरीज किती?', 'What is the total of all the bars in the graph?']; a = T; w = [T + step, T - step, T + 2 * step, Math.max(...vals) * n]; st = [`${vals.join(' + ')} = ${T}`]; }
      else if (v === 3) { const T = sum(vals); if (T % n) continue; ask = 'avg'; q = ['स्तंभालेखातील संख्यांची सरासरी किती?', 'What is the average of the values in the bar graph?']; a = T / n; w = [T, T / n + step, T / n - step > 0 ? T / n - step : T / n + 2 * step, (Math.max(...vals) + Math.min(...vals)) / 2]; st = [`(${vals.join(' + ')}) ÷ ${n} = ${T} ÷ ${n} = ${T / n}`]; }
      else { const i = R.ri(0, n - 1); ask = `val:${i}`; q = [`स्तंभालेखानुसार ${N(i)} या स्तंभाची संख्या किती?`, `According to the bar graph, what is the value for ${N(i)}?`]; a = vals[i]; w = [vals[i] + step, vals[i] - step, vals[i] + step / 2, vals[i] * 2].filter(z => z > 0); st = [`${N(i)}: ${vals[i]}`, LNG(`दर रेषा = ${step}`, `each line = ${step}`)]; }
      const ttl = LNG(CTXB[ci][0], CTXB[ci][1]), fig = SVG(340, 195, b, ` data-ask="${ask}" data-scale="${+sc.toFixed(5)}"`);
      return G(R, `खालील स्तंभालेख ${ttl} दाखवतो. ${q[0]}`, `The bar graph shows ${ttl}. ${q[1]}`, a, w.filter(z => z !== a), [...st, '⚡ आधी एक रेषा = किती ते पाहा|⚡ first see what one line stands for'], { fig }); }
    return null; }, 2];
  K.a6_tableSet = ['तक्ता वाचा: बेरीज, फरक, किती पट|Read a table: total, difference, how many times', (R, L) => {
    const ci = R.ri(0, 2), n = R.ri(4, 5), cats = CATS[ci].slice(0, n), vals = cats.map(() => R.ri(2, 30) * R.pick([2, 5, 10])), N = i => LNG(cats[i][0], cats[i][1]), lines = cats.map((_, i) => `${N(i)}: ${vals[i]}`).join('\n'), ttl = LNG(CTXB[ci][0], CTXB[ci][1]), v = R.ri(0, 2);
    if (v === 0) { const T = sum(vals); return G(R, `खालील तक्ता ${ttl} दाखवतो:\n${lines}\nएकूण संख्या किती?`, `The table shows ${ttl}:\n${lines}\nWhat is the total?`, T, [T + 10, T - 10, T + vals[0], T - vals[n - 1]].filter(z => z > 0 && z !== T), [`${vals.join(' + ')} = ${T}`]); }
    if (v === 1) { const i = vals.indexOf(Math.max(...vals)), j = vals.indexOf(Math.min(...vals)); if (i === j) return null; const d = vals[i] - vals[j];
      return G(R, `खालील तक्ता ${ttl} दाखवतो:\n${lines}\nसर्वांत जास्त व सर्वांत कमी यांच्यात किती फरक आहे?`, `The table shows ${ttl}:\n${lines}\nWhat is the difference between the greatest and the smallest?`, d, [vals[i] + vals[j], d + 5, d - 5, vals[i]].filter(z => z > 0 && z !== d), [`${vals[i]} − ${vals[j]} = ${d}`]); }
    for (let t = 0; t < 30; t++) { const i = R.ri(0, n - 1), j = R.ri(0, n - 1); if (i === j || vals[i] % vals[j] || vals[i] === vals[j]) continue; const k = vals[i] / vals[j];
      return G(R, `खालील तक्ता ${ttl} दाखवतो:\n${lines}\nतक्त्यात ${N(i)} समोरील संख्या ${N(j)} समोरील संख्येच्या किती पट आहे?`, `The table shows ${ttl}:\n${lines}\nHow many times the value for ${N(j)} is the value for ${N(i)}?`, k, [k + 1, k - 1 || k + 2, vals[i] - vals[j], k * 2].filter(z => z > 0 && z !== k), [`${vals[i]} ÷ ${vals[j]} = ${k}`]); }
    return null; }, 1];

  // register: speaks English, weight = the paper's share of that form
  for (const [k, [name, gen, w]] of Object.entries(K)) { S.T[k] = { name: String(name).split('|')[0], gen: (R, L) => gen(R, L || 2) }; S.EN_TYPES && S.EN_TYPES.add(k); S.WEIGHT[k] = w; }
  const A6_FIG = ['a6_fracLine', 'a6_fracShade', 'a6_angleFig', 'a6_reflexFig', 'a6_angleCount', 'a6_triType', 'a6_circleFig', 'a6_sym', 'a6_crossFig', 'a6_cutCorner', 'a6_shaded', 'a6_triArea', 'a6_barSet'];


  // [id, मराठी name (the key the app sends back), English name, PYQ share % (paper weight), reuse kinds, new kinds (later jobs)]
  // Reuse = exact existing keys (LESSONS_C6.md), run at the 7th level (g7) as MAHATET does. Left out on purpose:
  // ga_circ (tangents / arcs), ga_tank / m7tank (cylinders), enAnalogy (an English-language kind in a shared subject);
  // J3: m7unit (dam / dm sums, a units kind) and wordStory (plain addition) are not unitary; m7train (trains crossing) is above class 5.
  // J4 (above class 5, dropped): m7parallel / ga_parAngle (transversals), m7triAngle (bisectors, exterior angles), m7polygon (angle sums),
  // m7quad (kite / rhombus properties), ga_rectCirc (π), m7sqArea (√2), ga_flags (diagonal lengths need Pythagoras), ga_paint (surface area in sq. m).
  const MATHS = [
    ['a6m_num', 'संख्याज्ञान व स्थानिक किंमत', 'Numbers and place value', 8.4, 'words numWords place expandMix numErr digits extremes countDigit orderDiff orderPick digitCmp whoRight oddEven2 ga_digits ga_sum ga_contrib', 'a6_succ a6_intl a6_round a6_countN a6_digitClue a6_pvRatio a6_numStmt a6_numMatch'],
    ['a6m_ops', 'संख्यांवरील क्रिया व सरलीकरण', 'Operations on numbers and simplification', 6.0, 'bodmas missing divRem crypt colPuzzle divLayout opErr stmt sqStory', 'a6_bodmasStmt a6_ofBracket a6_distrib a6_subst a6_shapeEq a6_intSmall a6_roundUp a6_bigOps'],
    ['a6m_div', 'विभाज्यता, मूळ व संयुक्त संख्या', 'Divisibility, prime and composite numbers', 3.0, 'divisors divisible multNth primePair primeCount squareCount ga_prime ga_coprime ga_cfac ga_blank m7divisible', 'a6_primeStmt a6_compRun a6_primeSum a6_divAR a6_one a6_divRule a6_divMatch'],
    ['a6m_lcm', 'लसावि व मसावि', 'LCM and HCF', 4.4, 'lcm ga_hcf ga_lcmRem m7lcmOdd', 'a6_hcfLcm a6_lcm3 a6_hcfMax a6_hcfRem a6_lcmRem a6_sameRem a6_hcfDiff a6_bells a6_lcmStmt'],
    ['a6m_frac', 'अपूर्णांक', 'Fractions', 5.2, 'fracAdd fracMissing fracOf fracTimes fracStory mixed fracPair circleFrac shadePct ga_fracLeft ga_fracShare ga_fracBetween', 'a6_fracLine a6_between a6_recip a6_notEquiv a6_fracMulDiv a6_fracShade a6_fracWord a6_fracSub'],
    ['a6m_fracord', 'अपूर्णांकांचा क्रम', 'Arranging fractions', 4.4, 'fracOrder', 'a6_fracArr a6_fracKth a6_fracMax a6_fracCmp a6_fracOrdNot'],
    ['a6m_dec', 'दशांश अपूर्णांक', 'Decimal numbers', 4.8, 'decCompare decOrder decExpand decAddSub rupee ga_decHr', 'a6_decMulDiv a6_fracDec a6_decNot a6_decAdd a6_decWord a6_decPlace'],
    ['a6m_ratio', 'गुणोत्तर व प्रमाण', 'Ratio and proportion', 4.0, 'm7share m7ratioPct m7coins ga_chain', 'a6_ratioSimp a6_ratioExpr a6_fourth a6_ratioAdd a6_ratioShare a6_partner a6_mixRatio a6_priceRatio a6_ratioTable a6_ratioStmt'],
    ['a6m_unit', 'एकमान पद्धत', 'Unitary method', 4.0, 'unitary notes notesQuire ga_notes ga_days ga_wage m7workers', 'a6_unitDirect a6_invUnit a6_equiv a6_ceil a6_dozen a6_unitTwo a6_unitDouble a6_unitStmt'],
    ['a6m_pct', 'शेकडेवारी', 'Percentage', 4.0, 'pct cancel ga_pctMax ga_pctBase m7pctEq m7votes', 'a6_pctOf a6_pctRel a6_pctChange a6_pctTime a6_fracPct a6_pctMarks a6_pctLeft a6_pctStmt'],
    ['a6m_pl', 'नफा-तोटा', 'Profit and loss', 3.6, 'profit2 ga_dozen ga_kTimes ga_nItems ga_swing m7profit m7lossTimes', 'a6_plBasic a6_plTwo a6_plTarget a6_plCP a6_plExtra a6_plStmt a6_plDozen'],
    ['a6m_si', 'सरळव्याज', 'Simple interest', 2.8, 'si si2 m7si ga_siTot', 'a6_siBasic a6_siRT a6_siStmt a6_siDiff a6_siLeft a6_siMonths'],
    ['a6m_avg', 'सरासरी', 'Average', 4.4, 'm7avg m7avgTable', 'a6_avgBasic a6_avgK a6_avgMix a6_avgMonth a6_avgInc a6_avgSeq a6_avgTable a6_avgChange a6_avgStmt'],
    ['a6m_speed', 'वेग, वेळ व अंतर', 'Speed, time and distance', 4.0, 'time ga_duration ga_kmhm m7timeAdd', 'a6_dst a6_speedNew a6_avgSpeed a6_kmhMs a6_timeMin a6_startTime a6_speedCmp'],
    ['a6m_meas', 'मापन, एकक रूपांतर व तापमान', 'Units, conversion and temperature', 6.8, 'measure unitMul prefix count thick timeUnits ga_unitMax ga_rope', 'a6_tempCF a6_tempMove a6_tempTable a6_zeros a6_dm a6_kgSum a6_unitWord a6_measStmt'],
    ['a6m_roman', 'रोमन अंक', 'Roman numerals', 3.6, 'roman ga_roman', 'a6_romanWrite a6_romanOps a6_romanBad a6_romanRule a6_romanCmp'],
    ['a6m_angle', 'रेषा, कोन व कोनांचे प्रकार', 'Lines, angles and types of angles', 8.8, 'anglePair angleCount ga_comp ga_clockW ga_rightCnt m7angles m7lineStmt', 'a6_compSupp a6_angleType a6_clockType a6_angleFig a6_reflexFig a6_angleCount a6_angleMatch a6_lineStmt a6_angleStmt'],
    ['a6m_plane', 'सपाट आकृत्या व वर्तुळ', 'Plane figures and circle', 6.0, 'circle circlePair symPair solidPair star ga_tri3', 'a6_triType a6_circleMatch a6_circleStmt a6_sector a6_circleFig a6_diagStmt a6_polyAR a6_shapeId a6_sym'],
    ['a6m_area', 'क्षेत्रफळ व परिमिती', 'Area and perimeter', 5.2, 'figRect2 gridPerim fence tiling m7road m7perimCut', 'a6_crossFig a6_cutCorner a6_shaded a6_areaWord a6_rectNot a6_triArea'],
    ['a6m_vol', 'घन व इष्टिकाचितीचे घनफळ', 'Volume of cube and cuboid', 4.0, 'solids cubePair ga_prism r7cubePaint', 'a6_cubesJoin a6_melt a6_smallCubes a6_volLitre a6_cubeSide a6_faces a6_cuboidFace'],
    ['a6m_data', 'माहितीचे वाचन व आकृतिबंध', 'Data reading and patterns', 3.2, 'picto pictoPair pictoSet patternPair next3 ga_table m7graph', 'a6_barSet a6_tableSet'],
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
  S.AIS = { FIG: A6_FIG, LESSONS, IDS, NOTES: AD.notes || {}, NOTES_EN: AD.notes_en || {}, REL: (AD.rel || []).map(r => r.slice(0, 4)), PYQ: AD.pyq || [], CAT: {}, DATA_V: AD.v || '' };
})(this);
