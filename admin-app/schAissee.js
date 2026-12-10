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

  // register: speaks English, weight = the paper's share of that form
  for (const [k, [name, gen, w]] of Object.entries(K)) { S.T[k] = { name: String(name).split('|')[0], gen: (R, L) => gen(R, L || 2) }; S.EN_TYPES && S.EN_TYPES.add(k); S.WEIGHT[k] = w; }
  const A6_FIG = ['a6_fracLine', 'a6_fracShade'];


  // [id, मराठी name (the key the app sends back), English name, PYQ share % (paper weight), reuse kinds, new kinds (later jobs)]
  // Reuse = exact existing keys (LESSONS_C6.md), run at the 7th level (g7) as MAHATET does. Left out on purpose:
  // ga_circ (tangents / arcs), ga_tank / m7tank (cylinders), enAnalogy (an English-language kind in a shared subject).
  const MATHS = [
    ['a6m_num', 'संख्याज्ञान व स्थानिक किंमत', 'Numbers and place value', 8.4, 'words numWords place expandMix numErr digits extremes countDigit orderDiff orderPick digitCmp whoRight oddEven2 ga_digits ga_sum ga_contrib', 'a6_succ a6_intl a6_round a6_countN a6_digitClue a6_pvRatio a6_numStmt a6_numMatch'],
    ['a6m_ops', 'संख्यांवरील क्रिया व सरलीकरण', 'Operations on numbers and simplification', 6.0, 'bodmas missing divRem crypt colPuzzle divLayout opErr stmt sqStory', 'a6_bodmasStmt a6_ofBracket a6_distrib a6_subst a6_shapeEq a6_intSmall a6_roundUp a6_bigOps'],
    ['a6m_div', 'विभाज्यता, मूळ व संयुक्त संख्या', 'Divisibility, prime and composite numbers', 3.0, 'divisors divisible multNth primePair primeCount squareCount ga_prime ga_coprime ga_cfac ga_blank m7divisible', 'a6_primeStmt a6_compRun a6_primeSum a6_divAR a6_one a6_divRule a6_divMatch'],
    ['a6m_lcm', 'लसावि व मसावि', 'LCM and HCF', 4.4, 'lcm ga_hcf ga_lcmRem m7lcmOdd', 'a6_hcfLcm a6_lcm3 a6_hcfMax a6_hcfRem a6_lcmRem a6_sameRem a6_hcfDiff a6_bells a6_lcmStmt'],
    ['a6m_frac', 'अपूर्णांक', 'Fractions', 5.2, 'fracAdd fracMissing fracOf fracTimes fracStory mixed fracPair circleFrac shadePct ga_fracLeft ga_fracShare ga_fracBetween', 'a6_fracLine a6_between a6_recip a6_notEquiv a6_fracMulDiv a6_fracShade a6_fracWord a6_fracSub'],
    ['a6m_fracord', 'अपूर्णांकांचा क्रम', 'Arranging fractions', 4.4, 'fracOrder', 'a6_fracArr a6_fracKth a6_fracMax a6_fracCmp a6_fracOrdNot'],
    ['a6m_dec', 'दशांश अपूर्णांक', 'Decimal numbers', 4.8, 'decCompare decOrder decExpand decAddSub rupee ga_decHr', 'a6_decMulDiv a6_fracDec a6_decNot a6_decAdd a6_decWord a6_decPlace'],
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
  S.AIS = { FIG: A6_FIG, LESSONS, IDS, NOTES: AD.notes || {}, NOTES_EN: AD.notes_en || {}, REL: (AD.rel || []).map(r => r.slice(0, 4)), PYQ: AD.pyq || [], CAT: {}, DATA_V: AD.v || '' };
})(this);
