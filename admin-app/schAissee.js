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
      [LNG('का × 18/5? 1 मी/से = 3600 मी प्रति तास = 3.6 किमी/तास = 18/5 किमी/तास', 'Why × 18/5? 1 m/s = 3600 m per hour = 3.6 km/h = 18/5 km/h'), `${ms} × 18/5 = ${kmh}`]);
    const sec = R.pick([10, 15, 20, 30, 36, 45, 60, 90]), m = ms * sec, ve = R.pick([['एक धावपटू', 'a runner'], ['एक मोटारसायकल', 'a motorbike'], ['एक रेल्वेगाडी', 'a train']]);
    return G(R, `${ve[0]} ${KMH(kmh)} वेगाने ${sec} सेकंदांत किती मीटर अंतर कापेल?`, `How many metres will ${ve[1]} at ${KMH(kmh)} cover in ${sec} seconds?`, LNG(`${IN(m)} मी`, `${IN(m)} m`), [kmh * sec, m * 2, m + ms * 5, Math.round(kmh * sec / 60)].filter(z => isN(z) && z !== m).map(z => LNG(`${IN(z)} मी`, `${IN(z)} m`)),
      [LNG('का × 5/18? 1 किमी = 1000 मी, 1 तास = 3600 सेकंद → 1000 ÷ 3600 = 5/18', 'Why × 5/18? 1 km = 1000 m, 1 hour = 3600 s → 1000 ÷ 3600 = 5/18'), `${kmh} ${LNG('किमी/तास', 'km/h')} × 5/18 = ${ms} ${LNG('मी/से', 'm/s')}`, `${ms} × ${sec} = ${IN(m)} ${LNG('मी', 'm')}`]); }, 1];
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

  /* ═════════════ बुद्धिमत्ता (job J5, 2026-12-10): 12 lessons — own a6_* kinds, own word bank, own figures ═════════════
     Word bank (owner 2026-12-10: a bigger stock): relations of word pairs in मराठी + English, written in our own words
     for a class-5 child. One line = one pair: "मराठी a=b/also | English a=b/also" ("/also" = other right answers, never
     used as a wrong option). A pair that works in one language only has the other side empty. "#dom" = a small group
     inside the relation: a wrong option of the same relation always comes from another group, so it can never also be
     right (carpenter → chisel is right too, so a chisel never stands as a wrong option for a carpenter).
     loose = the relation is not one-to-one (cause–effect): its wrong options come from other relations only. */
  const AN_SRC = [
    ['tool', 'work', 'कामगार — त्याचे साधन|worker — the tool he or she uses', 0, `
#wood
सुतार=करवत/रंधा/हातोडी/छिन्नी/पटाशी | carpenter=saw/plane/hammer/chisel
लाकूडतोड्या=कुऱ्हाड/करवत | woodcutter=axe/saw
शिल्पकार=छिन्नी/हातोडी | sculptor=chisel/hammer
#metal
लोहार=ऐरण/हातोडा/भाता | blacksmith=anvil/hammer/bellows
#cloth
शिंपी=सुई/कात्री/शिलाई यंत्र/मेजपट्टी | tailor=needle/scissors/sewing machine/measuring tape
विणकर=माग | weaver=loom
धोबी=इस्त्री | washerman=iron
#field
शेतकरी=नांगर/विळा/कुदळ/खुरपे | farmer=plough/sickle/spade/hoe
माळी=झारी/खुरपे/कात्री | gardener=watering can/hoe/shears
#health
डॉक्टर=स्टेथोस्कोप/थर्मामीटर | doctor=stethoscope/thermometer
न्हावी=वस्तरा/कात्री/कंगवा | barber=razor/scissors/comb
#art
चित्रकार=कुंचला/रंग | painter=brush/paint
कुंभार=चाक/माती | potter=wheel/clay
लेखक=लेखणी/पेन | writer=pen
छायाचित्रकार=कॅमेरा | photographer=camera
तबलजी=तबला | tabla player=tabla
बासरीवादक=बासरी | flautist=flute
जादूगार=जादूची कांडी | magician=magic wand
#build
गवंडी=थापी/ओळंबा | mason=trowel/plumb line
#water
मच्छीमार=जाळे/गळ | fisherman=net/fishing rod
#sky
खगोलशास्त्रज्ञ=दुर्बीण | astronomer=telescope
#lab
जीवशास्त्रज्ञ=सूक्ष्मदर्शक | biologist=microscope
#guard
सैनिक=बंदूक | soldier=gun
वाहतूक पोलीस=शिट्टी | traffic policeman=whistle
#school
शिक्षक=खडू/फळा | teacher=chalk/blackboard
#leather
चर्मकार=आरी | cobbler=awl
`],
    ['place', 'place', 'व्यक्ती — तिची कामाची जागा|person — the place of work', 0, `
डॉक्टर=रुग्णालय/दवाखाना | doctor=hospital/clinic
परिचारिका=रुग्णालय/दवाखाना | nurse=hospital/clinic
शिक्षक=शाळा/वर्ग | teacher=school/classroom
शेतकरी=शेत | farmer=field/farm
न्यायाधीश=न्यायालय | judge=court
वकील=न्यायालय | lawyer=court
आचारी=स्वयंपाकघर | cook=kitchen
खाणकामगार=खाण | miner=mine
शास्त्रज्ञ=प्रयोगशाळा | scientist=laboratory
अभिनेता=रंगमंच | actor=stage
ग्रंथपाल=ग्रंथालय | librarian=library
खलाशी=जहाज | sailor=ship
पुजारी=मंदिर | priest=temple
दुकानदार=दुकान | shopkeeper=shop
कारकून=कार्यालय | clerk=office
मेकॅनिक=गॅरेज | mechanic=garage
खेळाडू=मैदान | player=ground/field
सैनिक=छावणी/सीमा | soldier=camp/border
वैमानिक=विमानतळ | pilot=airport
`],
    ['make', 'make', 'बनवणारा — त्याने बनवलेली वस्तू|maker — what he or she makes', 0, `
#clay
कुंभार=मडके/माठ/पणती | potter=pot/pitcher/lamp
#cloth
विणकर=कापड | weaver=cloth
चर्मकार=चपला/बूट | cobbler=shoes/sandals
#word
लेखक=पुस्तक/कथा | author=book/story
कवी=कविता | poet=poem
#art
शिल्पकार=मूर्ती/पुतळा | sculptor=statue/idol
चित्रकार=चित्र | painter=painting/picture
संगीतकार=संगीत/गाणे | composer=music/song
#food
हलवाई=मिठाई | confectioner=sweets
बेकरीवाला=पाव/केक | baker=bread/cake
आचारी=जेवण/अन्न | cook=food/meal
शेतकरी=धान्य/पीक | farmer=crops/grain
#metal
सोनार=दागिने | goldsmith=jewellery/ornaments
#build
गवंडी=भिंत/घर | mason=wall/house
सुतार=टेबल/खुर्ची/दार | carpenter=table/chair/door
`],
    ['young', 'young', 'प्राणी — त्याचे पिल्लू|animal — its young one', 0, `
गाय=वासरू | cow=calf
म्हैस=रेडकू | buffalo=calf
शेळी=करडू | goat=kid
मेंढी=कोकरू | sheep=lamb
घोडी=शिंगरू | horse=foal
कुत्रा=पिल्लू | dog=puppy
मांजर=पिल्लू | cat=kitten
सिंह=छावा | lion=cub
वाघ=बछडा | tiger=cub
अस्वल=पिल्लू | bear=cub
कोंबडी=पिल्लू | hen=chick
बेडूक=बेडूकमासा | frog=tadpole
फुलपाखरू=अळी | butterfly=caterpillar
बदक=पिल्लू | duck=duckling
हरीण=पाडस | deer=fawn
गाढव=शिंगरू | donkey=foal
माणूस=बाळ/मूल | human=baby/child
 | elephant=calf
 | kangaroo=joey
 | pig=piglet
`],
    ['home', 'home', 'प्राणी — तो राहतो ते घर|animal — the home it lives in', 0, `
सिंह=गुहा | lion=den
वाघ=गुहा | tiger=den
पक्षी=घरटे | bird=nest
घोडा=तबेला/पागा | horse=stable
गाय=गोठा | cow=cowshed/shed
कोळी=जाळे | spider=web
मधमाशी=पोळे | bee=hive
उंदीर=बीळ | rat=hole
ससा=बीळ | rabbit=burrow
मुंगी=वारूळ | ant=anthill
माकड=झाड | monkey=tree
अस्वल=गुहा | bear=den/cave
कोंबडी=खुराडे | hen=coop
माणूस=घर | man=house
राजा=राजवाडा | king=palace
कैदी=तुरुंग | prisoner=prison
भिक्षू=मठ | monk=monastery
 | dog=kennel
 | pig=sty
`],
    ['sound', 'sound', 'प्राणी — त्याचा आवाज|animal — the sound it makes', 0, `
कुत्रा=भुंकणे | dog=bark
गाय=हंबरणे | cow=moo
सिंह=गर्जना | lion=roar
घोडा=खिंकाळणे | horse=neigh
हत्ती=चीत्कार | elephant=trumpet
कोंबडा=आरवणे | cock=crow
साप=फुसफुसणे | snake=hiss
मधमाशी=गुंजारव | bee=buzz
बेडूक=डरांव डरांव | frog=croak
कावळा=कावकाव | crow=caw
चिमणी=चिवचिव | sparrow=chirp
घुबड=घूत्कार | owl=hoot
कबूतर=घुमणे | pigeon=coo
मोर=केकारव |
 | donkey=bray
 | sheep=bleat
 | mouse=squeak
 | pig=grunt
`],
    ['opp', 'opp', 'विरुद्धार्थी शब्द|words of opposite meaning', 0, `
गरम=थंड | hot=cold
दिवस=रात्र | day=night
उंच=ठेंगणा/बुटका | tall=short
जड=हलका | heavy=light
आत=बाहेर | inside=outside
वर=खाली | up=down
सुरुवात=शेवट | beginning=end
प्रकाश=अंधार | light=darkness/dark
नवा=जुना | new=old
तरुण=म्हातारा | young=old
श्रीमंत=गरीब | rich=poor
सुख=दुःख | joy=sorrow
खरे=खोटे | true=false
जिंकणे=हरणे | win=lose
देणे=घेणे | give=take
हसणे=रडणे | laugh=cry
जवळ=दूर | near=far
लवकर=उशिरा | early=late
स्वच्छ=घाण/अस्वच्छ | clean=dirty
ओला=कोरडा | wet=dry
मऊ=कडक/टणक | soft=hard
सोपे=अवघड/कठीण | easy=difficult/hard
मित्र=शत्रू | friend=enemy
प्रश्न=उत्तर | question=answer
आनंदी=दुःखी | happy=sad
रुंद=अरुंद | wide=narrow
भरलेला=रिकामा | full=empty
जास्त=कमी | more=less
पहिला=शेवटचा | first=last
उजवा=डावा | right=left
धीट=भित्रा | brave=cowardly
स्वस्त=महाग | cheap=costly/expensive
आठवणे=विसरणे | remember=forget
उगवणे=मावळणे | rise=set
उघडे=बंद | open=closed
लहान=मोठा | small=big/large
गोड=कडू | sweet=bitter
जिवंत=मृत | alive=dead
आयात=निर्यात | import=export
हुशार=मंद | clever=dull
स्तुती=निंदा | praise=blame
वाढ=घट | increase=decrease
जय=पराजय | victory=defeat
जन्म=मृत्यू | birth=death
हजर=गैरहजर | present=absent
खरबरीत=गुळगुळीत | rough=smooth
धारदार=बोथट | sharp=blunt
मजबूत=कमकुवत | strong=weak
उपयोगी=निरुपयोगी | useful=useless
सजीव=निर्जीव | living=non-living
नैसर्गिक=कृत्रिम | natural=artificial
प्राचीन=आधुनिक | ancient=modern
ग्रामीण=शहरी | rural=urban
उत्तर दिशा=दक्षिण दिशा | north=south
पूर्व दिशा=पश्चिम दिशा | east=west
ओळखीचा=अनोळखी | known=unknown
शक्य=अशक्य | possible=impossible
ज्ञान=अज्ञान | knowledge=ignorance
आशा=निराशा | hope=despair
न्याय=अन्याय | justice=injustice
प्रामाणिक=अप्रामाणिक | honest=dishonest
उभी रेषा=आडवी रेषा | vertical=horizontal
स्वार्थी=निःस्वार्थी | selfish=selfless
सुंदर=कुरूप | beautiful=ugly
चपळ=आळशी | active=lazy
शहाणा=मूर्ख | wise=foolish
खोल=उथळ | deep=shallow
ताजे=शिळे | fresh=stale
आवश्यक=अनावश्यक | necessary=unnecessary
सकाळ=संध्याकाळ | morning=evening
उन्हाळा=हिवाळा | summer=winter
मालक=नोकर | master=servant
`],
    ['part', 'part', 'भाग — ज्याचा तो भाग आहे ती पूर्ण वस्तू|part — the whole it belongs to', 0, `
#plant
पाकळी=फूल | petal=flower
पान=झाड/रोप | leaf=tree/plant
फांदी=झाड | branch=tree
बी=फळ | seed=fruit
#book
पान=पुस्तक/वही | page=book/notebook
मुखपृष्ठ=पुस्तक | cover=book
धडा=पुस्तक | chapter=book
#lang
अक्षर=शब्द | letter=word
शब्द=वाक्य | word=sentence
वाक्य=परिच्छेद | sentence=paragraph
#body
बोट=हात | finger=hand
 | toe=foot
पापणी=डोळा | eyelid=eye
नख=बोट | nail=finger
#house
खोली=घर | room=house
वीट=भिंत | brick=wall
छत=घर | roof=house
दार=खोली | door=room
#vehicle
इंजिन=रेल्वे/आगगाडी | engine=train
पेडल=सायकल | pedal=bicycle
चाक=गाडी/बस/सायकल | wheel=car/bus/bicycle
#time
मिनिट=तास | minute=hour
दिवस=आठवडा | day=week
महिना=वर्ष | month=year
सेकंद=मिनिट | second=minute
आठवडा=महिना | week=month
वर्ष=शतक | year=century
#group
खेळाडू=संघ | player=team
सैनिक=सैन्य | soldier=army
विद्यार्थी=वर्ग | student=class
झाड=जंगल/वन | tree=forest
राज्य=देश | state=country
गाव=जिल्हा/तालुका | village=district
तारा=आकाशगंगा | star=galaxy
#animal
पंख=पक्षी | wing=bird
खूर=घोडा/गाय | hoof=horse/cow
`],
    ['capital', 'capital', 'देश — त्याची राजधानी|country — its capital', 0, `
भारत=नवी दिल्ली | India=New Delhi
जपान=टोकियो | Japan=Tokyo
चीन=बीजिंग | China=Beijing
नेपाळ=काठमांडू | Nepal=Kathmandu
बांगलादेश=ढाका | Bangladesh=Dhaka
पाकिस्तान=इस्लामाबाद | Pakistan=Islamabad
भूतान=थिंफू | Bhutan=Thimphu
अफगाणिस्तान=काबूल | Afghanistan=Kabul
फ्रान्स=पॅरिस | France=Paris
युनायटेड किंगडम=लंडन | United Kingdom=London
रशिया=मॉस्को | Russia=Moscow
अमेरिका=वॉशिंग्टन डी.सी. | USA=Washington, D.C.
जर्मनी=बर्लिन | Germany=Berlin
इटली=रोम | Italy=Rome
इजिप्त=कैरो | Egypt=Cairo
ऑस्ट्रेलिया=कॅनबेरा | Australia=Canberra
कॅनडा=ओटावा | Canada=Ottawa
संयुक्त अरब अमिराती=अबू धाबी | UAE=Abu Dhabi
सौदी अरेबिया=रियाध | Saudi Arabia=Riyadh
स्पेन=माद्रिद | Spain=Madrid
थायलंड=बँकॉक | Thailand=Bangkok
दक्षिण कोरिया=सोल | South Korea=Seoul
ब्राझील=ब्राझिलिया | Brazil=Brasilia
केनिया=नैरोबी | Kenya=Nairobi
इराण=तेहरान | Iran=Tehran
मालदीव=माले | Maldives=Male
मलेशिया=क्वालालंपूर | Malaysia=Kuala Lumpur
अर्जेंटिना=ब्युनोस आयर्स | Argentina=Buenos Aires
न्यूझीलंड=वेलिंग्टन | New Zealand=Wellington
नॉर्वे=ओस्लो | Norway=Oslo
इराक=बगदाद | Iraq=Baghdad
`],
    ['scap', 'capital', 'राज्य — त्याची राजधानी|state — its capital', 0, `
महाराष्ट्र=मुंबई | Maharashtra=Mumbai
गुजरात=गांधीनगर | Gujarat=Gandhinagar
कर्नाटक=बंगळुरू | Karnataka=Bengaluru
तमिळनाडू=चेन्नई | Tamil Nadu=Chennai
केरळ=तिरुवनंतपुरम | Kerala=Thiruvananthapuram
पश्चिम बंगाल=कोलकाता | West Bengal=Kolkata
बिहार=पाटणा | Bihar=Patna
उत्तर प्रदेश=लखनौ | Uttar Pradesh=Lucknow
राजस्थान=जयपूर | Rajasthan=Jaipur
मध्य प्रदेश=भोपाळ | Madhya Pradesh=Bhopal
ओडिशा=भुवनेश्वर | Odisha=Bhubaneswar
पंजाब=चंदीगड | Punjab=Chandigarh
हरियाणा=चंदीगड | Haryana=Chandigarh
तेलंगणा=हैदराबाद | Telangana=Hyderabad
आसाम=दिसपूर | Assam=Dispur
गोवा=पणजी | Goa=Panaji
हिमाचल प्रदेश=शिमला | Himachal Pradesh=Shimla
झारखंड=रांची | Jharkhand=Ranchi
छत्तीसगड=रायपूर | Chhattisgarh=Raipur
उत्तराखंड=डेहराडून | Uttarakhand=Dehradun
त्रिपुरा=आगरतळा | Tripura=Agartala
मेघालय=शिलाँग | Meghalaya=Shillong
मणिपूर=इंफाळ | Manipur=Imphal
सिक्कीम=गंगटोक | Sikkim=Gangtok
नागालँड=कोहिमा | Nagaland=Kohima
मिझोराम=ऐझॉल | Mizoram=Aizawl
अरुणाचल प्रदेश=इटानगर | Arunachal Pradesh=Itanagar
`],
    ['currency', 'currency', 'देश — त्याचे चलन|country — its currency', 0, `
भारत=रुपया | India=Rupee
नेपाळ=रुपया | Nepal=Rupee
पाकिस्तान=रुपया | Pakistan=Rupee
जपान=येन | Japan=Yen
चीन=युआन | China=Yuan
अमेरिका=डॉलर | USA=Dollar
कॅनडा=डॉलर | Canada=Dollar
ऑस्ट्रेलिया=डॉलर | Australia=Dollar
युनायटेड किंगडम=पाउंड | United Kingdom=Pound
रशिया=रुबल | Russia=Rouble
बांगलादेश=टका | Bangladesh=Taka
फ्रान्स=युरो | France=Euro
जर्मनी=युरो | Germany=Euro
इटली=युरो | Italy=Euro
सौदी अरेबिया=रियाल | Saudi Arabia=Riyal
संयुक्त अरब अमिराती=दिरहम | UAE=Dirham
भूतान=न्गुलट्रम | Bhutan=Ngultrum
दक्षिण कोरिया=वॉन | South Korea=Won
थायलंड=बाट | Thailand=Baht
ब्राझील=रिअल | Brazil=Real
मलेशिया=रिंगिट | Malaysia=Ringgit
दक्षिण आफ्रिका=रँड | South Africa=Rand
इंडोनेशिया=रुपिया | Indonesia=Rupiah
मेक्सिको=पेसो | Mexico=Peso
स्वित्झर्लंड=फ्रँक | Switzerland=Franc
`],
    ['measure', 'measure', 'उपकरण — ते काय मोजते|instrument — what it measures', 0, `
थर्मामीटर=तापमान | thermometer=temperature
बॅरोमीटर=हवेचा दाब | barometer=air pressure
स्पीडोमीटर=वेग | speedometer=speed
पर्जन्यमापक=पाऊस | rain gauge=rainfall
तराजू=वजन | weighing balance=weight
घड्याळ=वेळ | clock=time
मीटरपट्टी=लांबी | metre scale=length
ओडोमीटर=अंतर | odometer=distance
होकायंत्र=दिशा | compass=direction
अ‍ॅमीटर=विद्युतधारा | ammeter=electric current
भूकंपमापक=भूकंप | seismograph=earthquake
आर्द्रतामापक=आर्द्रता | hygrometer=humidity
वातवेगमापक=वाऱ्याचा वेग | anemometer=wind speed
कोनमापक=कोन | protractor=angle
दुग्धमापक=दुधाची शुद्धता | lactometer=purity of milk
`],
    ['organ', 'organ', 'अवयव — त्याचे काम|organ — its work', 0, `
#sense
डोळा=पाहणे | eye=seeing
कान=ऐकणे | ear=hearing
नाक=वास घेणे | nose=smelling
जीभ=चव घेणे | tongue=tasting
त्वचा=स्पर्श | skin=touch
#inside
हृदय=रक्त पंप करणे | heart=pumping blood
फुफ्फुसे=श्वसन | lungs=breathing
जठर=पचन | stomach=digestion
मूत्रपिंड=रक्त गाळणे | kidneys=cleaning blood
मेंदू=विचार करणे | brain=thinking
#move
पाय=चालणे | legs=walking
दात=चावणे | teeth=chewing
हात=पकडणे | hands=holding
`],
    ['game', 'game', 'खेळ — त्याचे साहित्य|game — what it is played with', 0, `
क्रिकेट=बॅट/चेंडू/यष्टी | cricket=bat/ball/stumps
टेनिस=रॅकेट/चेंडू | tennis=racket/ball
बॅडमिंटन=फूल/रॅकेट | badminton=shuttlecock/racket
हॉकी=हॉकी स्टिक/चेंडू | hockey=hockey stick/ball
गोल्फ=गोल्फ स्टिक/चेंडू | golf=golf club/ball
बुद्धिबळ=पट/मोहरे | chess=chessboard/chessmen
कॅरम=स्ट्रायकर/सोंगट्या | carrom=striker/coins
फुटबॉल=चेंडू | football=ball
बॉक्सिंग=हातमोजे | boxing=gloves
तिरंदाजी=धनुष्यबाण | archery=bow and arrow
नेमबाजी=बंदूक | shooting=rifle/gun
`],
    ['cause', 'cause', 'कारण — त्याचा परिणाम|cause — its effect', 1, `
आग=धूर | fire=smoke
विनोद=हसू | joke=laughter
थंडी=कुडकुडणे | cold=shivering
पेरणी=पीक | sowing=harvest
अभ्यास=ज्ञान | study=knowledge
पाऊस=चिखल | rain=mud
व्यायाम=तंदुरुस्ती | exercise=fitness
धावणे=दम लागणे | running=breathlessness
`],
    ['drive', 'drive', 'चालवणारा — तो चालवतो ते वाहन|operator — what he or she runs', 0, `
वैमानिक=विमान | pilot=aeroplane
कप्तान=जहाज | captain=ship
बसचालक=बस | bus driver=bus
सायकलस्वार=सायकल | cyclist=bicycle
घोडेस्वार=घोडा | rider=horse
अंतराळवीर=अंतराळयान | astronaut=spacecraft
नावाडी=होडी | boatman=boat
रिक्षाचालक=रिक्षा | rickshaw driver=rickshaw
ट्रकचालक=ट्रक | truck driver=truck
मोटरमन=लोकल रेल्वे | motorman=local train
`],
    ['store', 'home', 'वस्तू — ती ठेवण्याची जागा|thing — where it is kept', 0, `
पैसे=बँक/तिजोरी | money=bank/safe
धान्य=कोठार | grain=granary
पुस्तके=ग्रंथालय/कपाट | books=library/bookshelf
कपडे=कपाट | clothes=wardrobe/cupboard
पत्र=लिफाफा | letter=envelope
तलवार=म्यान | sword=sheath
शाई=दौत | ink=inkpot
पाणी=धरण/टाकी | water=dam/tank
प्राणी=प्राणिसंग्रहालय | animals=zoo
 | arrows=quiver
`],
    ['gender', 'gender', 'नर — मादी (पुल्लिंगी — स्त्रीलिंगी)|male — female', 0, `
राजा=राणी | king=queen
सिंह=सिंहीण | lion=lioness
वाघ=वाघीण | tiger=tigress
घोडा=घोडी | horse=mare
बैल=गाय | ox=cow
कोंबडा=कोंबडी | cock=hen
मोर=लांडोर | peacock=peahen
मुलगा=मुलगी | boy=girl
वडील=आई | father=mother
भाऊ=बहीण | brother=sister
काका=काकू | uncle=aunt
आजोबा=आजी | grandfather=grandmother
नवरा=बायको | husband=wife
नायक=नायिका | hero=heroine
शिक्षक=शिक्षिका |
लेखक=लेखिका |
मामा=मामी |
रेडा=म्हैस |
 | actor=actress
 | waiter=waitress
`],
    ['class', 'class', 'वस्तू — ती कोणत्या गटात येते|item — the group it belongs to', 0, `
गुलाब=फूल | rose=flower
आंबा=फळ | mango=fruit
गाजर=भाजी | carrot=vegetable
चिमणी=पक्षी | sparrow=bird
चंद्र=उपग्रह | Moon=satellite
पृथ्वी=ग्रह | Earth=planet
सूर्य=तारा | Sun=star
गंगा=नदी | Ganga=river
लोखंड=धातू | iron=metal
गहू=धान्य/तृणधान्य | wheat=cereal/grain
तूर=डाळ/कडधान्य | pigeon pea=pulse
तबला=वाद्य | tabla=musical instrument
बुद्धिबळ=खेळ | chess=game
सोमवार=वार | Monday=day
जानेवारी=महिना | January=month
त्रिकोण=आकृती/आकार | triangle=shape
मराठी=भाषा | Marathi=language
हिरवा=रंग | green=colour
मधमाशी=कीटक | bee=insect
व्हेल=सस्तन प्राणी | whale=mammal
बेडूक=उभयचर | frog=amphibian
साप=सरपटणारा प्राणी | snake=reptile
उन्हाळा=ऋतू | summer=season
कावळा=पक्षी | crow=bird
तांबे=धातू | copper=metal
कोबी=भाजी | cabbage=vegetable
सफरचंद=फळ | apple=fruit
मोगरा=फूल | jasmine=flower
हिंदी=भाषा | Hindi=language
बासरी=वाद्य | flute=musical instrument
कबड्डी=खेळ | kabaddi=game
मंगळ=ग्रह | Mars=planet
मार्च=महिना | March=month
हत्ती=सस्तन प्राणी | elephant=mammal
सरडा=सरपटणारा प्राणी | lizard=reptile
लाल=रंग | red=colour
गुरुवार=वार | Thursday=day
वर्तुळ=आकृती/आकार | circle=shape
मैना=पक्षी | myna=bird
पेरू=फळ | guava=fruit
`],
    ['give', 'give', 'स्रोत — त्यापासून मिळणारी वस्तू|source — what we get from it', 0, `
#animal
गाय=दूध/शेण | cow=milk
मधमाशी=मध/मेण | bee=honey/wax
रेशीम किडा=रेशीम | silkworm=silk
मेंढी=लोकर | sheep=wool
कोंबडी=अंडे | hen=egg
शेळी=दूध | goat=milk
शिंपला=मोती | oyster=pearl
#plant
ऊस=साखर/गूळ | sugarcane=sugar/jaggery
गहू=पीठ | wheat=flour
लाकूड=कागद | wood=paper
रबराचे झाड=रबर | rubber tree=rubber
कापूस=धागा/कापड | cotton=thread/cloth
नारळ=खोबरे/नारळाचे तेल | coconut=copra/coconut oil
शेंगदाणा=तेल | groundnut=oil
#milk
दूध=दही/लोणी/तूप/पनीर | milk=curd/butter/cheese/ghee
लोणी=तूप | butter=ghee
#earth
समुद्राचे पाणी=मीठ | sea water=salt
वाळू=काच | sand=glass
`],
    ['use', 'use', 'वस्तू — तिचा उपयोग|object — what it is used for', 0, `
पेन=लिहिणे | pen=writing
चाकू=कापणे | knife=cutting
झाडू=झाडणे | broom=sweeping
कंगवा=केस विंचरणे | comb=combing hair
सुई=शिवणे | needle=sewing
खोडरबर=खोडणे | eraser=rubbing out
फावडे=खणणे | spade=digging
पट्टी=रेषा काढणे | ruler=drawing lines
साबण=धुणे | soap=washing
चावी=कुलूप उघडणे | key=opening a lock
छत्री=पावसापासून बचाव | umbrella=keeping off rain
पंप=हवा भरणे | pump=filling air
चष्मा=नीट दिसणे | spectacles=seeing clearly
शिडी=चढणे | ladder=climbing
कुलूप=बंद करणे | lock=locking
पलंग=झोपणे | bed=sleeping
खुर्ची=बसणे | chair=sitting
कढई=तळणे | wok=frying
इस्त्री=कपड्यांच्या घड्या बसवणे | iron=pressing clothes
चाळणी=चाळणे | sieve=sifting
`],
    ['unit', 'unit', 'एकक — ते काय मोजते|unit — what it measures', 0, `
किलोग्रॅम=वस्तुमान/वजन | kilogram=mass/weight
ग्रॅम=वस्तुमान/वजन | gram=mass/weight
मीटर=लांबी/अंतर | metre=length/distance
किलोमीटर=अंतर/लांबी | kilometre=distance/length
लीटर=धारकता/घनफळ | litre=capacity/volume
सेकंद=वेळ | second=time
तास=वेळ | hour=time
अंश सेल्सिअस=तापमान | degree Celsius=temperature
चौरस मीटर=क्षेत्रफळ | square metre=area
`],
    ['veg', 'veg', 'वनस्पती — आपण खातो तो भाग|plant — the part we eat', 0, `
गाजर=मूळ | carrot=root
मुळा=मूळ | radish=root
रताळे=मूळ | sweet potato=root
बटाटा=खोड | potato=stem
ऊस=खोड | sugarcane=stem
आले=खोड | ginger=stem
पालक=पान | spinach=leaf
कोबी=पान | cabbage=leaf
मेथी=पान | fenugreek=leaf
फुलकोबी=फूल | cauliflower=flower
वाटाणा=बी | pea=seed
हरभरा=बी | chickpea=seed
`],
    ['client', 'client', 'व्यक्ती — ज्याच्यासाठी ती काम करते|worker — the person he or she serves', 0, `
डॉक्टर=रुग्ण | doctor=patient
शिक्षक=विद्यार्थी | teacher=student
वकील=अशील | lawyer=client
दुकानदार=ग्राहक | shopkeeper=customer
चालक=प्रवासी | driver=passenger
लेखक=वाचक | author=reader
प्रशिक्षक=खेळाडू | coach=player
पुजारी=भक्त | priest=devotee
`],
    ['group', 'group', 'वस्तू — त्यांच्या समूहाचे नाव|thing — the word for a group of them', 0, `
गुरे=कळप | cattle=herd
हत्ती=कळप | elephants=herd
मेंढ्या=कळप | sheep=flock/herd
पक्षी=थवा | birds=flock
फुले=गुच्छ | flowers=bunch/bouquet
द्राक्षे=घड | grapes=bunch
केळी=घड | bananas=bunch
किल्ल्या=जुडगा | keys=bunch
लाकडे=मोळी | sticks=bundle
सैनिक=तुकडी/पलटण | soldiers=army/troop
जहाजे=ताफा | ships=fleet
माणसे=गर्दी | people=crowd
उंट=तांडा | camels=caravan
मुंग्या=रांग | ants=colony
 | bees=swarm
 | wolves=pack
 | fish=shoal/school
`],
    ['invent', 'invent', 'संशोधक — त्याचा शोध|inventor — the invention', 0, `
ग्रॅहम बेल=टेलिफोन | Graham Bell=telephone
एडिसन=विजेचा दिवा | Edison=electric bulb
राईट बंधू=विमान | Wright brothers=aeroplane
मार्कोनी=रेडिओ | Marconi=radio
जेम्स वॅट=वाफेचे इंजिन | James Watt=steam engine
लुई ब्रेल=ब्रेल लिपी | Louis Braille=Braille script
जॉन लोगी बेअर्ड=दूरदर्शन | John Logie Baird=television
जॉर्ज स्टीफन्सन=रेल्वे इंजिन | George Stephenson=railway engine
गुटेनबर्ग=छापखाना | Gutenberg=printing press
चार्ल्स बॅबेज=संगणक | Charles Babbage=computer
`],
    ['fest', 'state', 'सण — तो मोठ्या प्रमाणात साजरा होतो ते राज्य|festival — the state it is best known in', 0, `
पोंगल=तमिळनाडू | Pongal=Tamil Nadu
ओणम=केरळ | Onam=Kerala
बिहू=आसाम | Bihu=Assam
गुढीपाडवा=महाराष्ट्र | Gudi Padwa=Maharashtra
लोहडी=पंजाब | Lohri=Punjab
छठ पूजा=बिहार | Chhath Puja=Bihar
दुर्गापूजा=पश्चिम बंगाल | Durga Puja=West Bengal
गणेशोत्सव=महाराष्ट्र | Ganeshotsav=Maharashtra
हॉर्नबिल महोत्सव=नागालँड | Hornbill Festival=Nagaland
`],
    ['dance', 'state', 'नृत्य — ते ज्या राज्याचे आहे|dance — the state it comes from', 0, `
कथकली=केरळ | Kathakali=Kerala
भरतनाट्यम=तमिळनाडू | Bharatanatyam=Tamil Nadu
ओडिसी=ओडिशा | Odissi=Odisha
मणिपुरी=मणिपूर | Manipuri=Manipur
लावणी=महाराष्ट्र | Lavani=Maharashtra
गरबा=गुजरात | Garba=Gujarat
भांगडा=पंजाब | Bhangra=Punjab
घूमर=राजस्थान | Ghoomar=Rajasthan
कुचिपुडी=आंध्र प्रदेश | Kuchipudi=Andhra Pradesh
सत्रिया=आसाम | Sattriya=Assam
`],
    ['monu', 'city', 'स्मारक — ते ज्या शहरात आहे|monument — the city it is in', 0, `
ताजमहाल=आग्रा | Taj Mahal=Agra
गेटवे ऑफ इंडिया=मुंबई | Gateway of India=Mumbai
चारमिनार=हैदराबाद | Charminar=Hyderabad
कुतुबमिनार=दिल्ली | Qutub Minar=Delhi
इंडिया गेट=दिल्ली | India Gate=Delhi
हवा महल=जयपूर | Hawa Mahal=Jaipur
गोलघुमट=विजापूर | Gol Gumbaz=Vijayapura
व्हिक्टोरिया मेमोरियल=कोलकाता | Victoria Memorial=Kolkata
लाल किल्ला=दिल्ली | Red Fort=Delhi
मीनाक्षी मंदिर=मदुराई | Meenakshi Temple=Madurai
सुवर्ण मंदिर=अमृतसर | Golden Temple=Amritsar
`],
    ['syn', 'syn', 'समानार्थी शब्द|words of the same meaning', 0, `
सूर्य=रवी/भास्कर/दिनकर |
चंद्र=शशी/सोम |
पाणी=जल/नीर |
घर=सदन/गृह |
आकाश=गगन/आभाळ |
डोंगर=पर्वत/गिरी |
नदी=सरिता |
कमळ=पंकज |
डोळा=नयन/नेत्र |
वारा=पवन/वायू |
आई=माता/जननी |
जंगल=वन/रान |
मित्र=सखा/दोस्त |
हात=कर/हस्त | 
पृथ्वी=धरा/वसुंधरा | 
आग=अग्नी/अनल | 
फूल=पुष्प/सुमन | 
राजा=नृप/भूपती | 
पक्षी=खग/विहग | 
झाड=वृक्ष/तरू | 
रात्र=निशा/रजनी | 
घोडा=अश्व/वारू |
 | big=large/huge
 | begin=start
 | quick=fast
 | glad=happy
 | shut=close
 | gift=present
 | buy=purchase
 | end=finish
 | rich=wealthy
 | little=small/tiny
 | look=see/watch
 | silent=quiet
| answer=reply
 | smart=clever
 | enemy=foe
 | speak=talk
 | brave=bold
 | tired=weary
`],
  ];
  const AN = [], ANBY = {};
  for (const [rel, fam, name, loose, txt] of AN_SRC) {
    let dom = ''; ANBY[rel] = { rel, fam, name, loose: !!loose, pairs: [] };
    for (const line of txt.split('\n').map(s => s.trim()).filter(Boolean)) {
      if (line[0] === '#') { dom = line.slice(1); continue; }
      const side = s => { s = (s || '').trim(); if (!s) return null; const [a, b] = s.split('='); const bs = b.split('/').map(x => x.trim()); return { a: a.trim(), b: bs[0], all: bs }; };
      const [m, e] = line.split('|'); const p = { rel, fam, dom, w: [side(m), side(e)] }; AN.push(p); ANBY[rel].pairs.push(p);
    }
  }
  const LI = () => (S.lang === 'en' ? 1 : 0);
  const anPairs = rel => ANBY[rel].pairs.filter(p => p.w[LI()]);
  const anRels = () => Object.values(ANBY).filter(r => anPairs(r.rel).length >= 6);
  const validB = (rel, a) => new Set(anPairs(rel).filter(p => p.w[LI()].a === a).flatMap(p => p.w[LI()].all));
  const validA = (rel, b) => new Set(anPairs(rel).filter(p => p.w[LI()].all.includes(b)).map(p => p.w[LI()].a));
  const otherB = a => AN.filter(p => p.w[LI()] && p.w[LI()].a === a).map(p => p.w[LI()].b);   // a's partners in every relation
  const relName = r => L2(ANBY[r].name);

  /* CAT: groups of words for "odd one out" and "which belongs to the group". super = a family of groups: an odd word is
     taken from another family, or from a partner group of the same family (sp: string vs wind instruments, fruits vs
     vegetables) where the line between the groups is sharp. A word that is in two groups is never used as the odd one
     against either. cls = the group's own name (for "the class name among its members"). */
  const CAT_SRC = [
    ['fruit', 'food', 'फळ|fruit', 'आंबा, केळे, पेरू, सफरचंद, संत्रे, द्राक्षे, चिकू, पपई, डाळिंब, अननस|mango, banana, guava, apple, orange, grapes, chikoo, papaya, pomegranate, pineapple', 'veg'],
    ['veg', 'food', 'भाजी|vegetable', 'वांगे, भेंडी, कोबी, बटाटा, कांदा, गाजर, मुळा, पालक, दोडका, कारले|brinjal, ladyfinger, cabbage, potato, onion, carrot, radish, spinach, ridge gourd, bitter gourd', 'fruit'],
    ['grain', 'food', 'तृणधान्य|cereal', 'गहू, तांदूळ, ज्वारी, बाजरी, नाचणी, मका|wheat, rice, jowar, bajra, ragi, maize', 'pulse'],
    ['pulse', 'food', 'कडधान्य|pulse', 'तूर, मूग, उडीद, हरभरा, मसूर, मटकी|pigeon pea, green gram, black gram, chickpea, lentil, moth bean', 'grain'],
    ['flower', 'plant', 'फूल|flower', 'गुलाब, मोगरा, कमळ, झेंडू, जास्वंद, सूर्यफूल, शेवंती, चमेली|rose, jasmine, lotus, marigold, hibiscus, sunflower, chrysanthemum, lily', ''],
    ['tree', 'plant', 'झाड|tree', 'वड, पिंपळ, कडुनिंब, चिंच, साग, बाभूळ|banyan, peepal, neem, tamarind, teak, babool', ''],
    ['bird', 'animal', 'पक्षी|bird', 'चिमणी, कावळा, पोपट, मोर, कबूतर, घुबड, गरुड, बगळा, कोकिळा, मैना|sparrow, crow, parrot, peacock, pigeon, owl, eagle, heron, cuckoo, myna', 'insect'],
    ['insect', 'animal', 'कीटक|insect', 'मुंगी, माशी, डास, फुलपाखरू, मधमाशी, झुरळ, नाकतोडा|ant, housefly, mosquito, butterfly, honeybee, cockroach, grasshopper', 'bird'],
    ['wild', 'animal', 'वन्य प्राणी|wild animal', 'सिंह, वाघ, अस्वल, लांडगा, कोल्हा, जिराफ, गेंडा, झेब्रा|lion, tiger, bear, wolf, fox, giraffe, rhinoceros, zebra', 'pet'],
    ['pet', 'animal', 'पाळीव प्राणी|domestic animal', 'गाय, म्हैस, शेळी, मेंढी, घोडा, गाढव, कुत्रा, मांजर|cow, buffalo, goat, sheep, horse, donkey, dog, cat', 'wild'],
    ['reptile', 'animal', 'सरपटणारा प्राणी|reptile', 'साप, सरडा, मगर, पाल, घोरपड|snake, lizard, crocodile, gecko, monitor lizard', ''],
    ['string', 'music', 'तंतुवाद्य|string instrument', 'सतार, वीणा, व्हायोलिन, गिटार, सारंगी, संतूर|sitar, veena, violin, guitar, sarangi, santoor', 'wind'],
    ['wind', 'music', 'सुषिरवाद्य (फुंकून वाजवायचे)|wind instrument', 'बासरी, सनई, शंख, तुतारी, पावा|flute, shehnai, conch, trumpet, bugle', 'string'],
    ['drum', 'music', 'तालवाद्य|percussion instrument', 'तबला, ढोल, मृदंग, डमरू, नगारा|tabla, dhol, mridangam, damru, nagara', ''],
    ['city', 'place', 'शहर|city', 'मुंबई, पुणे, नागपूर, चेन्नई, कोलकाता, जयपूर, लखनौ, भोपाळ|Mumbai, Pune, Nagpur, Chennai, Kolkata, Jaipur, Lucknow, Bhopal', 'river'],
    ['river', 'place', 'नदी|river', 'गंगा, गोदावरी, कृष्णा, नर्मदा, यमुना, कावेरी, तापी, ब्रह्मपुत्रा|Ganga, Godavari, Krishna, Narmada, Yamuna, Kaveri, Tapi, Brahmaputra', 'city'],
    ['mount', 'place', 'पर्वतरांग|mountain range', 'हिमालय, सह्याद्री, सातपुडा, अरवली, विंध्य|Himalaya, Sahyadri, Satpura, Aravalli, Vindhya', ''],
    ['country', 'place', 'देश|country', 'भारत, नेपाळ, जपान, चीन, फ्रान्स, इजिप्त, कॅनडा, ब्राझील|India, Nepal, Japan, China, France, Egypt, Canada, Brazil', ''],
    ['planet', 'sky', 'ग्रह|planet', 'बुध, शुक्र, पृथ्वी, मंगळ, गुरू, शनी, युरेनस, नेपच्यून|Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune', ''],
    ['colour', 'colour', 'रंग|colour', 'लाल, पिवळा, निळा, हिरवा, काळा, पांढरा, जांभळा, नारिंगी|red, yellow, blue, green, black, white, purple, orange', ''],
    ['sense', 'body', 'ज्ञानेंद्रिय|sense organ', 'डोळा, कान, नाक, जीभ, त्वचा|eye, ear, nose, tongue, skin', 'inner'],
    ['inner', 'body', 'शरीरातील अवयव|inner organ', 'हृदय, फुफ्फुसे, मूत्रपिंड, यकृत, मेंदू, जठर|heart, lungs, kidneys, liver, brain, stomach', 'sense'],
    ['study', 'thing', 'शालेय साहित्य|school item', 'पेन, पेन्सिल, खोडरबर, पट्टी, वही, कंपासपेटी|pen, pencil, eraser, ruler, notebook, geometry box', 'kitchen'],
    ['kitchen', 'thing', 'स्वयंपाकघरातील भांडे|kitchen utensil', 'तवा, कढई, लाटणे, चमचा, ताट, पातेले, कुकर|griddle, wok, rolling pin, spoon, plate, saucepan, pressure cooker', 'study'],
    ['land', 'vehicle', 'जमिनीवरचे वाहन|land vehicle', 'बस, ट्रक, सायकल, मोटार, रिक्षा, स्कूटर|bus, truck, bicycle, car, rickshaw, scooter', 'water,air'],
    ['water', 'vehicle', 'पाण्यातील वाहन|water vehicle', 'जहाज, होडी, पाणबुडी, नाव, तराफा|ship, boat, submarine, canoe, raft', 'land,air'],
    ['air', 'vehicle', 'हवेतील वाहन|air vehicle', 'विमान, हेलिकॉप्टर, रॉकेट, गरम हवेचा फुगा|aeroplane, helicopter, rocket, hot-air balloon', 'land,water'],
    ['indoor', 'game', 'बैठा खेळ|indoor game', 'बुद्धिबळ, कॅरम, सापशिडी, लुडो|chess, carrom, snakes and ladders, ludo', 'outdoor'],
    ['outdoor', 'game', 'मैदानी खेळ|outdoor game', 'क्रिकेट, फुटबॉल, हॉकी, कबड्डी, खो-खो, धावणे|cricket, football, hockey, kabaddi, kho-kho, running', 'indoor'],
    ['shape2', 'shape', 'सपाट आकृती|flat shape', 'त्रिकोण, चौरस, आयत, वर्तुळ, पंचकोन|triangle, square, rectangle, circle, pentagon', 'solid'],
    ['solid', 'shape', 'घनाकृती|solid shape', 'घन, गोल, शंकू, वृत्तचिती, इष्टिकाचिती|cube, sphere, cone, cylinder, cuboid', 'shape2'],
    ['metal', 'matter', 'धातू|metal', 'लोखंड, तांबे, सोने, चांदी, ॲल्युमिनियम, जस्त|iron, copper, gold, silver, aluminium, zinc', 'nonmetal'],
    ['nonmetal', 'matter', 'धातू नसलेले पदार्थ|material that is not a metal', 'लाकूड, प्लास्टिक, काच, कागद, रबर|wood, plastic, glass, paper, rubber', 'metal'],
    ['day', 'time', 'वार|day of the week', 'सोमवार, मंगळवार, बुधवार, गुरुवार, शुक्रवार, शनिवार, रविवार|Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday', 'month'],
    ['month', 'time', 'महिना|month', 'जानेवारी, फेब्रुवारी, मार्च, एप्रिल, जून, जुलै, ऑगस्ट, ऑक्टोबर, डिसेंबर|January, February, March, April, June, July, August, October, December', 'day'],
    ['season', 'time', 'ऋतू|season', 'उन्हाळा, पावसाळा, हिवाळा|summer, monsoon, winter', ''],
    ['job', 'person', 'व्यवसाय करणारी व्यक्ती|person at work', 'डॉक्टर, शिक्षक, शेतकरी, सुतार, शिंपी, वकील, कुंभार|doctor, teacher, farmer, carpenter, tailor, lawyer, potter', ''],
    ['relative', 'person', 'नातेवाईक|relative', 'काका, मावशी, आजोबा, आत्या, मामा|uncle, aunt, grandfather, cousin, nephew', ''],
    ['currency', 'money', 'चलन|currency', 'रुपया, डॉलर, येन, युरो, रुबल, टका|rupee, dollar, yen, euro, rouble, taka', ''],
    ['unitL', 'unit', 'लांबीचे एकक|unit of length', 'मीटर, सेंटिमीटर, किलोमीटर, मिलिमीटर|metre, centimetre, kilometre, millimetre', 'unitM'],
    ['unitM', 'unit', 'वस्तुमानाचे एकक|unit of mass', 'ग्रॅम, किलोग्रॅम, क्विंटल, टन, मिलिग्रॅम|gram, kilogram, quintal, tonne, milligram', 'unitL'],
  ].map(([id, sup, cls, words, sp]) => { const [m, e] = words.split('|'); return { id, sup, cls, sp: sp ? sp.split(',') : [], w: [m.split(',').map(s => s.trim()), e.split(',').map(s => s.trim())] }; });
  const catOf = w => CAT_SRC.filter(c => c.w[LI()].includes(w)).map(c => c.id);

  // essential part ("which one must X always have?") — [X, the essential part, three things often with X but not needed]
  const ESS = [
    ['गिटार|guitar', 'तारा|strings', 'गायक, पेटी, गाणे|singer, case, song'],
    ['पुस्तक|book', 'पाने|pages', 'चित्रे, खूणपट्टी, रंग|pictures, bookmark, colours'],
    ['सायकल|bicycle', 'चाके|wheels', 'घंटी, टोपली, दिवा|bell, basket, lamp'],
    ['झाड|tree', 'मुळे|roots', 'फळे, फुले, घरटे|fruits, flowers, nest'],
    ['नदी|river', 'पाणी|water', 'होडी, पूल, मंदिर|boat, bridge, temple'],
    ['खेळ|game', 'नियम|rules', 'पंच, चेंडू, प्रेक्षक|umpire, ball, audience'],
    ['भाषा|language', 'शब्द|words', 'पुस्तक, पेन, शिक्षक|book, pen, teacher'],
    ['शर्यत|race', 'स्पर्धक|competitors', 'पदक, प्रेक्षक, शिट्टी|medal, spectators, whistle'],
    ['बाग|garden', 'झाडे-रोपे|plants', 'कुंपण, बाक, कारंजे|fence, bench, fountain'],
    ['पत्र|letter', 'मजकूर|message', 'टपाल तिकीट, पाकीट, पोस्टमन|stamp, envelope, postman'],
    ['वर्तमानपत्र|newspaper', 'बातम्या|news', 'जाहिराती, शब्दकोडे, चित्रे|advertisements, crossword, pictures'],
    ['संगीत|music', 'स्वर|sound', 'मंच, प्रेक्षक, ध्वनिक्षेपक|stage, audience, loudspeaker'],
    ['बँक|bank', 'पैसे|money', 'तिजोरी, रखवालदार, एटीएम|locker, guard, ATM'],
    ['ग्रंथालय|library', 'पुस्तके|books', 'संगणक, खुर्च्या, पंखा|computer, chairs, fan'],
    ['घर|house', 'भिंती|walls', 'बाग, गॅरेज, गालिचा|garden, garage, carpet'],
    ['शाळा|school', 'विद्यार्थी|students', 'बस, बाग, उपाहारगृह|bus, garden, canteen'],
    ['चित्रपट|film', 'कथा|story', 'गाणी, जाहिरात, तिकीटघर|songs, advertisement, ticket window'],
    ['दवाखाना|clinic', 'डॉक्टर|doctor', 'बाग, लिफ्ट, उपाहारगृह|garden, lift, canteen'],
  ];

  /* SEQ: things that come in a fixed order (logical order) — [what the order is 'mr|en', the items first → last 'mr, …|en, …'] */
  const SEQ = [
    ['बी पेरल्यापासून क्रम|from sowing a seed', 'बी, अंकुर, रोप, झाड, फूल, फळ|seed, sprout, sapling, tree, flower, fruit'],
    ['फुलपाखराचे जीवनचक्र|life cycle of a butterfly', 'अंडे, अळी, कोष, फुलपाखरू|egg, caterpillar, pupa, butterfly'],
    ['बेडकाचे जीवनचक्र|life cycle of a frog', 'अंडी, बेडूकमासा, लहान बेडूक, बेडूक|eggs, tadpole, froglet, frog'],
    ['माणसाच्या आयुष्याचे टप्पे|stages of human life', 'बाळ, मूल, किशोर, तरुण, म्हातारा|baby, child, teenager, adult, old person'],
    ['वेळेची एकके, लहानापासून मोठ्याकडे|units of time, smallest to biggest', 'सेकंद, मिनिट, तास, दिवस, आठवडा, महिना, वर्ष|second, minute, hour, day, week, month, year'],
    ['शरीराचे भाग, वरून खाली|parts of the body, top to bottom', 'केस, कपाळ, डोळे, नाक, ओठ, हनुवटी, मान|hair, forehead, eyes, nose, lips, chin, neck'],
    ['पायाचे भाग, वरून खाली|parts of the leg, top to bottom', 'मांडी, गुडघा, पोटरी, घोटा, टाच|thigh, knee, calf, ankle, heel'],
    ['जलचक्र|the water cycle', 'समुद्रातील पाणी, बाष्पीभवन, ढग, पाऊस, नदी|sea water, evaporation, clouds, rain, river'],
    ['प्राणी, लहानापासून मोठ्याकडे|animals, smallest to biggest', 'मुंगी, उंदीर, मांजर, कुत्रा, घोडा, हत्ती|ant, rat, cat, dog, horse, elephant'],
    ['पक्षी, लहानापासून मोठ्याकडे|birds, smallest to biggest', 'चिमणी, कबूतर, कोंबडी, मोर, शहामृग|sparrow, pigeon, hen, peacock, ostrich'],
    ['भाषेचे घटक, लहानापासून मोठ्याकडे|parts of language, smallest to biggest', 'अक्षर, शब्द, वाक्य, परिच्छेद, धडा, पुस्तक|letter, word, sentence, paragraph, chapter, book'],
    ['ठिकाणे, लहानापासून मोठ्याकडे|places, smallest to biggest', 'घर, गाव, तालुका, जिल्हा, राज्य, देश|house, village, taluka, district, state, country'],
    ['दिवसाचे भाग|parts of the day', 'पहाट, सकाळ, दुपार, संध्याकाळ, रात्र|dawn, morning, afternoon, evening, night'],
    ['कपडा तयार होण्याचा क्रम|how a shirt is made', 'कापूस, धागा, कापड, शर्ट|cotton, thread, cloth, shirt'],
    ['पोळी तयार होण्याचा क्रम|how a chapati is made', 'गहू, पीठ, कणीक, पोळी|wheat, flour, dough, chapati'],
    ['दुधापासून पदार्थ|what we get from milk, in order', 'दूध, दही, लोणी, तूप|milk, curd, butter, ghee'],
    ['मीठ तयार होण्याचा क्रम|how salt is made', 'समुद्राचे पाणी, आगरात साठवणे, पाण्याची वाफ होणे, मीठ|sea water, storing in salt pans, water evaporates, salt'],
    ['पत्र पाठवण्याचा क्रम|sending a letter', 'पत्र लिहिणे, पाकिटात घालणे, टपाल पेटीत टाकणे, पोस्टमन पोहोचवतो|write the letter, put it in an envelope, drop it in the post box, the postman delivers it'],
    ['परीक्षेचा क्रम|an exam, in order', 'अभ्यास, परीक्षा, निकाल, पुढचा वर्ग|study, exam, result, next class'],
    ['रोगावर उपचार|getting well', 'आजार, डॉक्टरकडे जाणे, तपासणी, औषध, बरे होणे|illness, going to the doctor, check-up, medicine, getting well'],
    ['घर बांधण्याचा क्रम|building a house', 'नकाशा, पाया, भिंती, छत, रंगकाम|plan, foundation, walls, roof, painting'],
    ['सकाळची कामे|a morning, in order', 'उठणे, दात घासणे, आंघोळ, न्याहारी, शाळेत जाणे|wake up, brush teeth, bath, breakfast, go to school'],
    ['चंद्राच्या कला (वाढणाऱ्या)|the growing Moon', 'अमावस्या, चंद्रकोर, अर्धचंद्र, पौर्णिमा|new moon, crescent, half moon, full moon'],
    ['सूर्यापासून ग्रह|planets from the Sun', 'बुध, शुक्र, पृथ्वी, मंगळ, गुरू, शनी|Mercury, Venus, Earth, Mars, Jupiter, Saturn'],
    ['संख्या, लहानापासून मोठ्याकडे|numbers in words, smallest to biggest', 'एकक, दशक, शतक, हजार, लाख, कोटी|one, ten, hundred, thousand, lakh, crore'],
    ['लांबीची एकके, लहानापासून मोठ्याकडे|units of length, smallest to biggest', 'मिलिमीटर, सेंटिमीटर, मीटर, किलोमीटर|millimetre, centimetre, metre, kilometre'],
    ['शिक्षणाचे टप्पे|stages of education', 'बालवाडी, प्राथमिक शाळा, माध्यमिक शाळा, महाविद्यालय|kindergarten, primary school, secondary school, college'],
    ['झाडापासून कागद|from tree to paper', 'झाड, लाकूड, लगदा, कागद, वही|tree, wood, pulp, paper, notebook'],
    ['भाजी शिजवण्याचा क्रम|cooking a vegetable', 'बाजारातून आणणे, धुणे, चिरणे, शिजवणे, वाढणे|buy, wash, cut, cook, serve'],
    ['पाऊस येण्यापूर्वी|before the rain', 'ऊन, बाष्प, ढग, विजा, पाऊस|sunshine, vapour, clouds, lightning, rain'],
    ['ऋतूंचा क्रम (महाराष्ट्र, एप्रिलपासून)|seasons in Maharashtra, from April', 'उन्हाळा, पावसाळा, हिवाळा|summer, monsoon, winter'],
    ['अन्नाचा प्रवास|the path of food', 'तोंड, अन्ननलिका, जठर, लहान आतडे, मोठे आतडे|mouth, food pipe, stomach, small intestine, large intestine'],
    ['खेळाचा क्रम|a match, in order', 'नाणेफेक, खेळ, निकाल, बक्षीस|toss, play, result, prize'],
    ['वस्तू बनण्याचा क्रम (लोखंड)|from ore to a tool', 'खनिज, खाण, कारखाना, लोखंड, अवजार|ore, mine, factory, iron, tool'],
    ['वृक्षाचे भाग, खालून वर|parts of a tree, bottom to top', 'मूळ, खोड, फांदी, पान|root, trunk, branch, leaf'],
    ['पत्ता, लहानापासून मोठ्याकडे|an address, smallest to biggest', 'घर क्रमांक, गल्ली, शहर, जिल्हा, राज्य|house number, lane, city, district, state'],
  ].map(([how, items]) => { const [hm, he] = how.split('|'), [m, e] = items.split('|'); return { how: [hm, he], w: [m.split(',').map(s => s.trim()), e.split(',').map(s => s.trim())] }; });

  /* dictionary words. English: plain lower-case words. मराठी: words whose first two letters have no joint letter
     (जोडाक्षर) and no अनुस्वार, so the वर्णमाला order (अ … ह, then क का कि की कु कू के कै को कौ) is beyond doubt. */
  const DICT_EN = ('apple ant arrow basket bread bridge butter camel candle carrot chair cloud cotton dance desk diamond eagle earth engine '
    + 'fable farmer feather garden giant glass honey horse house island ink jelly jungle kettle kite ladder lemon letter mango market '
    + 'mirror needle nest night ocean orange paper parrot pencil queen quiet rabbit river rocket saddle school silver table tiger tomato '
    + 'umbrella uncle valley violin water window winter yellow zebra zero banana bottle cabbage dinner doctor eleven pillow pocket teacher '
    + 'temple ticket picture planet plant cart cash cat card care cap cape carpet bat bag ball band bank bench bell belt').split(/\s+/);
  const DICT_MR = ('अननस आई इमारत उंदीर एकता ओढा कमळ कागद किल्ला कुंडी केळे कोकिळा खडू खारीक गवत गाजर गुलाब घडा घोडा चमचा चाक चिमणी '
    + 'चेंडू छत्री जमीन जादू जिराफ झाड झेंडा टपाल टोपी डबा डोळा तबला ताट तीर तुळस दगड दार दिवा दूध धनुष्य नदी नाक निसर्ग नूतन पतंग '
    + 'पाणी पिसे पुस्तक पेरू पोपट फणस फूल बदक बाग बिया बुरूज बेडूक भाकरी भिंत मका माती मिरची मुलगा मेथी मोर रवा राजा रिमझिम रुमाल '
    + 'लाकूड लिंबू लोणी वडा वाघ विमान वेल शहर शाळा शिडी सरडा साखर सिंह सुई सूर्य सोने हरीण हात हिरवा होडी').split(/\s+/);
  // मराठी वर्णमाला order key: vowels, consonants (ळ after ह as in Marathi books), then the vowel sign of each letter
  const MR_V = 'अआइईउऊऋएऐओऔ', MR_C = 'कखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसहळ', MR_M = 'ािीुूृेैोौ';
  const mrKey = w => { const k = []; for (let i = 0; i < w.length; i++) { const ch = w[i], v = MR_V.indexOf(ch), c = MR_C.indexOf(ch);
      if (v >= 0) { k.push(1 + v, 0); continue; } if (c >= 0) { const m = MR_M.indexOf(w[i + 1]); k.push(20 + c, m >= 0 ? 2 + m : 1); if (m >= 0) i++; continue; }
      if (ch === 'ं') { k.push(0.5); continue; } k.push(99); }
    return k; };
  const cmpKey = (a, b) => { for (let i = 0; i < Math.max(a.length, b.length); i++) { const x = a[i] ?? -1, y = b[i] ?? -1; if (x !== y) return x - y; } return 0; };
  const dictSort = ws => ws.slice().sort((a, b) => (LI() ? (a < b ? -1 : a > b ? 1 : 0) : cmpKey(mrKey(a), mrKey(b))));


  // ── small tools of the Intelligence block ──
  const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', pos = c => AZ.indexOf(c) + 1, chr = n => AZ[n - 1];
  const okL = n => n >= 1 && n <= 26;
  const ORD = n => (LI() ? `${n}${n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'}` : `${n} वे`);
  const QQ = (mr, en) => LNG(mr, en);
  const MALE = NAMES.filter((_, i) => i % 2 === 0), FEM = NAMES.filter((_, i) => i % 2 === 1);
  const take3 = (a, list) => [...new Set(list.filter(x => x != null && x !== '' && String(x) !== String(a)).map(String))];
  const WORDS_EN = DICT_EN.concat(('arm art bat bee bed big box boy bus cab cap car cat cow cup cut day den dog dot ear egg end eye fan fig fin fox gap gas '
    + 'gum hat hen hit hot ice jam jar jet key kid lab leg lid lip map mat men mud net nut oak oil owl pan pen pet pig pin pot rat red rod rug '
    + 'sea sit sky sun tan tea ten tin toe top toy van wax web wet yak zoo acre aunt bake band bird boat bone cake card care cart chin coat '
    + 'code coin cold corn dark date deer dish door duck dust east face farm fire fish flag four game gate gift goat gold hair hand hero hide '
    + 'hill home horn idea iron joke kind king lake lamp land lane leaf lion lips list moon name nose note page pain park pear pond race rain '
    + 'rice ring road rose sail salt sand seat seed ship shoe song star tail tank team tent tide time town tree vase wind wing wolf year '
    + 'heart earth tiger grape plate trade crane train price print stone heat neat tear tire hire rich chair china crate react cater').split(/\s+/));

  /* ── 1. a6i_anV शाब्दिक सहसंबंध ── */
  const anStem = (R, rels) => {
    for (let t = 0; t < 40; t++) {
      const r = R.pick(rels), P = anPairs(r.rel); if (P.length < 4) continue;
      const s = R.pick(P), c = R.pick(P), sw = s.w[LI()], cw = c.w[LI()];
      if (sw.a === cw.a || sw.b === cw.b || validB(r.rel, cw.a).has(sw.b) || validB(r.rel, sw.a).has(cw.b)) continue;
      return { r, s: sw, c: cw, cp: c };
    }
    return null;
  };
  // wrong options for c in relation r: c's partners in other relations, then same-relation answers from another group
  const anWrong = (R, r, cp, also = []) => {
    const cw = cp.w[LI()], V = validB(r.rel, cw.a), out = [];
    for (const b of R.shuffle(otherB(cw.a))) if (!V.has(b)) out.push(b);
    if (!r.loose) for (const p of R.shuffle(anPairs(r.rel))) { const w = p.w[LI()]; if (w.a === cw.a || (cp.dom && p.dom === cp.dom)) continue; if (!w.all.some(x => V.has(x))) out.push(w.b); }
    for (const b of also) if (!V.has(b)) out.push(b);
    for (const p of R.shuffle(AN)) { const w = p.w[LI()]; if (w && p.fam !== r.fam && !V.has(w.b)) out.push(w.b); if (out.length > 30) break; }
    return out.filter(b => b !== cw.a && !V.has(b));
  };
  const anSteps = (r, s, c, ans) => [`${LNG('संबंध', 'Relation')}: ${relName(r.rel)}`, `${s.a} → ${s.b}`, `${c.a} → ${ans}`,
    '⚡ पहिल्या जोडीचे एक छोटे वाक्य करा आणि तेच वाक्य दुसऱ्या जोडीला लावा|⚡ make a short sentence for the first pair and use the same sentence for the second pair'];
  const GK_REL = ['capital', 'scap', 'currency', 'measure', 'invent', 'dance', 'monu', 'fest', 'organ', 'unit', 'veg', 'give'];
  K.a6_anWord = ['शाब्दिक सहसंबंध: a : b :: c : ?|Word analogy: a : b :: c : ?', (R) => {
    const st = anStem(R, anRels().filter(r => !GK_REL.includes(r.rel))); if (!st) return null; const { r, s, c, cp } = st;
    const W3 = anWrong(R, r, cp, [s.b]);
    return q4(R, QQ(`खालील सहसंबंध पूर्ण करा:\n${s.a} : ${s.b} :: ${c.a} : ?`, `Complete the analogy:\n${s.a} : ${s.b} :: ${c.a} : ?`), c.b, take3(c.b, W3).slice(0, 6), anSteps(r, s, c, c.b).map(L2)); }, 5];
  K.a6_anGK = ['सामान्य ज्ञानावरील सहसंबंध (राजधानी, चलन, उपकरण, शोध …)|Analogy on GK pairs (capital, currency, instrument, invention …)', (R) => {
    const st = anStem(R, anRels().filter(r => GK_REL.includes(r.rel))); if (!st) return null; const { r, s, c, cp } = st;
    return q4(R, QQ(`जसे ${s.a} : ${s.b}, तसे ${c.a} : ?`, `${s.a} is related to ${s.b} in the same way as ${c.a} is related to ?`), c.b, take3(c.b, anWrong(R, r, cp, [s.b])).slice(0, 6), anSteps(r, s, c, c.b).map(L2)); }, 3];
  K.a6_anFirst = ['सहसंबंधातील पहिले पद शोधा: ? : b :: c : d|Find the first term: ? : b :: c : d', (R) => {
    const st = anStem(R, anRels()); if (!st) return null; const { r, s, c } = st; const VA = validA(r.rel, s.b);
    const W3 = [c.a, ...R.shuffle(anPairs(r.rel)).map(p => p.w[LI()].a), ...R.shuffle(AN).filter(p => p.w[LI()] && p.fam !== r.fam).map(p => p.w[LI()].a)].filter(x => !VA.has(x));
    return q4(R, QQ(`प्रश्नचिन्हाच्या जागी योग्य शब्द कोणता?\n? : ${s.b} :: ${c.a} : ${c.b}`, `Which word comes in place of the question mark?\n? : ${s.b} :: ${c.a} : ${c.b}`), s.a, take3(s.a, W3).slice(0, 6),
      [`${LNG('संबंध', 'Relation')}: ${relName(r.rel)}`, `${c.a} → ${c.b}`, `? → ${s.b} ⇒ ${s.a}`, L2('⚡ उजवीकडील जोडी आधी वाचा, तिचा संबंध डावीकडे उलटा लावा|⚡ read the complete pair first, then use its relation backwards on the other pair')]); }, 2];
  K.a6_anPair = ['समान संबंध असलेली जोडी निवडा|Choose the pair with the same relation', (R) => {
    const rs = anRels(), r = R.pick(rs), P = R.shuffle(anPairs(r.rel)); if (P.length < 4) return null;
    const s = P[0].w[LI()], g = P.find(p => p.w[LI()].a !== s.a && p.w[LI()].b !== s.b); if (!g) return null; const gw = g.w[LI()];
    const rev = P.find(p => p !== P[0] && p !== g && p.w[LI()].a !== s.a)?.w[LI()]; if (!rev) return null;
    const others = R.shuffle(rs.filter(x => x.fam !== r.fam)).slice(0, 4).map(x => R.pick(anPairs(x.rel)).w[LI()]);
    const inR = (a, b) => anPairs(r.rel).some(p => p.w[LI()].a === a && p.w[LI()].all.includes(b));
    const wr = [`${rev.b} : ${rev.a}`, ...others.filter(o => !inR(o.a, o.b)).map(o => `${o.a} : ${o.b}`)].filter(x => !inR(...x.split(' : ')));
    return q4(R, QQ(`"${s.a} : ${s.b}" या जोडीसारखा संबंध खालीलपैकी कोणत्या जोडीत आहे?`, `Which pair has the same relation as "${s.a} : ${s.b}"?`), `${gw.a} : ${gw.b}`, wr.slice(0, 4),
      [`${LNG('संबंध', 'Relation')}: ${relName(r.rel)}`, `${gw.a} → ${gw.b} ✓`, `${rev.b} : ${rev.a} — ${LNG('क्रम उलटा', 'the order is reversed')}`, L2('⚡ जोडीचा क्रमही पाहा: "गाय : वासरू" बरोबर, "वासरू : गाय" उलटे|⚡ the order matters too: "cow : calf" fits, "calf : cow" is reversed')]); }, 3];
  K.a6_anTwo = ['दोन रिकाम्या जागा: a : ? :: ? : d|Two blanks: a : ? :: ? : d', (R) => {
    const st = anStem(R, anRels()); if (!st) return null; const { r, s, c, cp } = st, VB = validB(r.rel, s.a), sp = anPairs(r.rel).find(p => p.w[LI()].a === s.a);
    const wb = R.shuffle(anPairs(r.rel)).filter(p => p.w[LI()].a !== s.a && !(sp && sp.dom && p.dom === sp.dom) && !p.w[LI()].all.some(x => VB.has(x))).map(p => p.w[LI()].b).filter(b => b !== s.b).slice(0, 2);
    const wa = R.shuffle(anPairs(r.rel)).map(p => p.w[LI()].a).filter(a => a !== c.a && !validB(r.rel, a).has(c.b)).slice(0, 2);
    if (wb.length < 2 || wa.length < 2) return null; void cp;
    const a = `${s.b}; ${c.a}`, wrong = [`${wb[0]}; ${c.a}`, `${s.b}; ${wa[0]}`, `${wb[1]}; ${wa[1]}`, `${c.a}; ${s.b}`];
    return q4(R, QQ(`दोन्ही प्रश्नचिन्हांच्या जागी क्रमाने येणारे शब्द निवडा:\n${s.a} : ? :: ? : ${c.b}`, `Choose the words for the two question marks, in order:\n${s.a} : ? :: ? : ${c.b}`), a, wrong,
      [`${LNG('संबंध', 'Relation')}: ${relName(r.rel)}`, `${s.a} → ${s.b}`, `${c.a} → ${c.b}`, L2('⚡ एक-एक पर्याय भरून दोन्ही जोड्या एकाच वाक्याने वाचून पाहा|⚡ put each option in and read both pairs with one sentence')]); }, 1];
  K.a6_anRel = ['जोडीतील संबंध ओळखा|Name the relation in a pair', (R) => {
    const rs = anRels().filter(r => r.rel !== 'syn' || true), r = R.pick(rs), p = R.pick(anPairs(r.rel)).w[LI()];
    const fits = x => anPairs(x.rel).some(q => q.w[LI()].a === p.a && q.w[LI()].all.includes(p.b));
    const wr = R.shuffle(Object.values(ANBY).filter(x => x.fam !== r.fam && !fits(x))).map(x => relName(x.rel));
    return q4(R, QQ(`"${p.a} : ${p.b}" या जोडीतील संबंध कोणता?`, `What is the relation in the pair "${p.a} : ${p.b}"?`), relName(r.rel), wr.slice(0, 5),
      [`${p.a} → ${p.b}: ${relName(r.rel)}`, L2('⚡ "पहिला शब्द दुसऱ्याचा कोण?" असा प्रश्न स्वतःला विचारा|⚡ ask yourself: what is the first word to the second?')]); }, 2];
  K.a6_anPart = ['आवश्यक भाग ओळखा (… शिवाय ते असूच शकत नाही)|Find the essential part (it cannot be without it)', (R) => {
    const [w, e, n] = R.pick(ESS).map(L2), non = n.split(',').map(x => x.trim());
    const fill = R.shuffle(ESS.filter(x => L2(x[0]) !== w)).flatMap(x => L2(x[2]).split(',').map(y => y.trim())).filter(x => x !== e && !non.includes(x));   // other things' extras: never needed by this one
    return q4(R, QQ(`"${w}" यात खालीलपैकी कोणती गोष्ट नेहमी असलीच पाहिजे?`, `Which one of these must a ${w} always have?`), e, [...non, ...fill].slice(0, 5),
      [LNG(`${e} नसेल तर ${w} होऊच शकत नाही`, `without ${e} there is no ${w}`), `${non.join(', ')}: ${LNG('असू शकतात, पण नसले तरी चालते', 'may be there, but are not needed')}`, L2('⚡ प्रत्येक पर्याय काढून पाहा: तो काढला तरी वस्तू उरते का?|⚡ take each option away: is the thing still there?')]); }, 1];

  /* ── 2. a6i_anNL संख्या व अक्षर सहसंबंध ── */
  const LNR = [['pos', n => n, 'क्रमांक|position'], ['sq', n => n * n, 'क्रमांकाचा वर्ग|square of the position'], ['rev', n => 27 - n, 'उलट क्रमांक (Z = 1)|reverse position (Z = 1)'], ['dbl', n => 2 * n, 'क्रमांकाची दुप्पट|double the position'], ['p1', n => n + 1, 'क्रमांक + 1|position + 1']];
  K.a6_letNum = ['अक्षर ↔ संख्या सहसंबंध (क्रमांक, वर्ग, उलट क्रमांक, बेरीज)|Letter ↔ number analogy (position, square, reverse, sum)', (R) => {
    const v = R.ri(0, 2);
    if (v < 2) { for (let t = 0; t < 30; t++) { const x = R.ri(2, 13), y = R.ri(2, 13); if (x === y) continue; const ru = R.pick(v ? LNR : LNR.slice(0, 3)), b = ru[1](x);
        if (LNR.filter(z => z[1](x) === b).length !== 1) continue; const a = ru[1](y);
        return q4(R, QQ(`${chr(x)} : ${b} :: ${chr(y)} : ?`, `${chr(x)} : ${b} :: ${chr(y)} : ?`), String(a), take3(a, [...LNR.map(z => z[1](y)), a + 1, a - 1, y]).slice(0, 5),
          [`${chr(x)} = ${x} → ${b}: ${L2(ru[2])}`, `${chr(y)} = ${y} → ${a}`, L2('⚡ EJOTY: E 5, J 10, O 15, T 20, Y 25 — क्रमांक पटकन मिळतो|⚡ EJOTY: E 5, J 10, O 15, T 20, Y 25 — positions in a flash')]); } return null; }
    for (let t = 0; t < 30; t++) { const W1 = R.pick(WORDS_EN.filter(w => w.length === 3)).toUpperCase(), W2 = R.pick(WORDS_EN.filter(w => w.length >= 3 && w.length <= 4)).toUpperCase(); if (W1 === W2) continue;
      const rev = R.r() < 0.3, f = s => [...s].reduce((a, ch) => a + (rev ? 27 - pos(ch) : pos(ch)), 0), g = s => [...s].reduce((a, ch) => a + (rev ? pos(ch) : 27 - pos(ch)), 0), b = f(W1), a = f(W2);
      if (g(W1) === b) continue;
      return q4(R, QQ(`एका नियमाने ${W1} = ${b} असे लिहितात. त्याच नियमाने ${W2} = ?`, `By a rule, ${W1} = ${b}. By the same rule, ${W2} = ?`), String(a), take3(a, [g(W2), a + 1, a - 2, a + W2.length, a + 10]).slice(0, 5),
        [`${[...W1].map(ch => `${ch} ${rev ? 27 - pos(ch) : pos(ch)}`).join(' + ')} = ${b}`, `${[...W2].map(ch => `${ch} ${rev ? 27 - pos(ch) : pos(ch)}`).join(' + ')} = ${a}`, L2(rev ? '⚡ उलट क्रमांक = 27 − क्रमांक|⚡ reverse position = 27 − position' : '⚡ अक्षरांच्या क्रमांकांची बेरीज|⚡ add the letter positions')]); }
    return null; }, 3];
  K.a6_letGroup = ['अक्षरगट सहसंबंध (प्रत्येक अक्षर पुढे / मागे)|Letter-group analogy (each letter moved on / back)', (R) => {
    for (let t = 0; t < 40; t++) { const n = R.ri(2, 4), sh = R.r() < 0.5 ? Array(n).fill(R.pick([1, 2, 3, 4, -1, -2, 3])) : Array.from({ length: n }, () => R.pick([-2, -1, 1, 2, 3]));
      const A = Array.from({ length: n }, () => R.ri(1, 26)), C = Array.from({ length: n }, () => R.ri(1, 26));
      const B = A.map((x, i) => x + sh[i]), D = C.map((x, i) => x + sh[i]); if (![...B, ...D].every(okL) || A.join() === C.join()) continue;
      const s = a => (a.every(okL) ? a.map(chr).join('') : ''), ans = s(D), wrong = [s(C.map((x, i) => x - sh[i])), s(D.slice().reverse()), s(D.map((x, i) => x + (i === n - 1 ? 1 : 0))), s(D.map((x, i) => x + (i === 0 ? -1 : 0))), s(C)].filter(w => w.length === n && !/undefined/.test(w));
      return q4(R, QQ(`${s(A)} : ${s(B)} :: ${s(C)} : ?`, `${s(A)} : ${s(B)} :: ${s(C)} : ?`), ans, take3(ans, wrong).slice(0, 5),
        [`${s(A)} → ${s(B)}: ${sh.map(x => (x > 0 ? '+' : '') + x).join(', ')}`, `${s(C)} → ${ans}`, L2('⚡ प्रत्येक अक्षर किती पुढे गेले ते त्याच्या खाली लिहा|⚡ write under each letter how far it moved')]); }
    return null; }, 3];
  const PERM = [['rev', w => [...w].reverse().join(''), 'अक्षरे उलट्या क्रमाने|letters written backwards'], ['fl', w => w.slice(-1) + w.slice(1, -1) + w[0], 'पहिले व शेवटचे अक्षर अदलाबदल|first and last letters swapped'],
    ['rot', w => w.slice(1) + w[0], 'पहिले अक्षर शेवटी|first letter moved to the end'], ['pair', w => w.replace(/(.)(.)/g, '$2$1'), 'शेजारची अक्षरे जोडीने अदलाबदल|neighbouring letters swapped in pairs'], ['half', w => w.slice(Math.ceil(w.length / 2)) + w.slice(0, Math.ceil(w.length / 2)), 'दोन भागांची अदलाबदल|the two halves swapped']];
  const distinct = w => new Set(w).size === w.length;
  K.a6_letRearr = ['अक्षरांची जागा बदलणारा सहसंबंध (STAR : RATS)|Analogy by rearranging letters (STAR : RATS)', (R) => {
    for (let t = 0; t < 40; t++) { const n = R.pick([4, 4, 5, 6]), ws = WORDS_EN.filter(w => w.length === n && distinct(w)); const W1 = R.pick(ws).toUpperCase(), W2 = R.pick(ws).toUpperCase(); if (W1 === W2) continue;
      const p = R.pick(PERM), b = p[1](W1); if (PERM.filter(z => z[1](W1) === b).length !== 1 || b === W1) continue;
      const a = p[1](W2), wrong = PERM.filter(z => z !== p).map(z => z[1](W2)).concat([W2]);
      return q4(R, QQ(`${W1} : ${b} :: ${W2} : ?`, `${W1} : ${b} :: ${W2} : ?`), a, take3(a, wrong).slice(0, 5), [`${W1} → ${b}: ${L2(p[2])}`, `${W2} → ${a}`, L2('⚡ अक्षरांना 1 2 3 4 … क्रमांक द्या आणि नवा क्रम लिहा|⚡ number the letters 1 2 3 4 … and write the new order')]); }
    return null; }, 2];
  K.a6_alnum = ['अक्षर-अंक गट सहसंबंध (C6X : E8V)|Letter-number group analogy (C6X : E8V)', (R) => {
    for (let t = 0; t < 40; t++) { const k1 = R.pick([1, 2, 3, -1, -2]), k3 = R.pick([1, 2, -1, -2, -3]), op = R.pick(['+', '+', '×']), k2 = op === '×' ? 2 : R.ri(1, 6);
      const x1 = R.ri(1, 26), n1 = R.ri(2, 9), z1 = R.ri(1, 26), x2 = R.ri(1, 26), n2 = R.ri(2, 9), z2 = R.ri(1, 26), f = n => (op === '×' ? n * 2 : n + k2);
      if (![x1 + k1, z1 + k3, x2 + k1, z2 + k3].every(okL) || x1 === x2) continue;
      const s = (x, n, z) => `${chr(x)}${n}${chr(z)}`, ans = s(x2 + k1, f(n2), z2 + k3);
      return q4(R, QQ(`${s(x1, n1, z1)} : ${s(x1 + k1, f(n1), z1 + k3)} :: ${s(x2, n2, z2)} : ?`, `${s(x1, n1, z1)} : ${s(x1 + k1, f(n1), z1 + k3)} :: ${s(x2, n2, z2)} : ?`), ans,
        take3(ans, [s(x2 + k1, f(n2) + 1, z2 + k3), s(x2 - k1, f(n2), z2 + k3), s(x2 + k1, f(n2), z2 - k3), s(x2 + k1, n2 + 1, z2 + k3), s(x2, f(n2), z2)].filter(w => !/undefined/.test(w))).slice(0, 5),
        [`${LNG('पहिले अक्षर', 'first letter')} ${k1 > 0 ? '+' : ''}${k1}, ${LNG('अंक', 'number')} ${op === '×' ? '× 2' : '+ ' + k2}, ${LNG('शेवटचे अक्षर', 'last letter')} ${k3 > 0 ? '+' : ''}${k3}`, ans, L2('⚡ अक्षरे व अंक वेगवेगळे तपासा|⚡ check the letters and the number separately')]); }
    return null; }, 2];
  const NR = [['n²', n => n * n], ['n² + 1', n => n * n + 1], ['n² − 1', n => n * n - 1], ['n³', n => n ** 3], ['2n + 1', n => 2 * n + 1], ['3n', n => 3 * n], ['n × (n + 1)', n => n * (n + 1)], ['n³ + 1', n => n ** 3 + 1], ['n² + n + 1', n => n * n + n + 1], ['4n − 1', n => 4 * n - 1], ['n² − n', n => n * n - n], ['n² + 2', n => n * n + 2]];
  K.a6_numPair = ['संख्यांचा सहसंबंध (5 : 26 :: 8 : ?)|Number analogy (5 : 26 :: 8 : ?)', (R) => {
    for (let t = 0; t < 40; t++) { const r = R.pick(NR), x = R.ri(3, 11), y = R.ri(2, 12); if (x === y || (r[0].includes('³') && (x > 7 || y > 7))) continue;
      const b = r[1](x); if (NR.filter(z => z[1](x) === b).length !== 1) continue; const a = r[1](y);
      return q4(R, QQ(`${x} : ${b} :: ${y} : ?`, `${x} : ${b} :: ${y} : ?`), String(a), take3(a, [...NR.filter(z => z !== r).map(z => z[1](y)), a + 1, a - 1]).slice(0, 6),
        [`${x} → ${b}: ${r[0].replace(/n/g, x)}`, `${y} → ${r[0].replace(/n/g, y)} = ${a}`, L2('⚡ आधी वर्ग / घन जवळ आहे का ते पाहा (25 → 26, 64 → 63)|⚡ first look for a square or cube nearby (25 → 26, 64 → 63)')]); }
    return null; }, 3];

  /* ── 3. a6i_odd वर्गीकरण ── */
  const pickCatOdd = (R) => {
    for (let t = 0; t < 60; t++) { const X = R.pick(CAT_SRC), xw = X.w[LI()]; if (xw.length < 4) continue;
      const Ys = CAT_SRC.filter(Y => Y !== X && (Y.sup !== X.sup || X.sp.includes(Y.id))), Y = R.pick(Ys); if (!Y) continue;
      const three = R.shuffle(xw).slice(0, 3), odd = R.pick(Y.w[LI()]);
      if (catOf(odd).includes(X.id) || three.some(w => catOf(w).includes(Y.id) || catOf(w).length > 1) || catOf(odd).length > 1) continue;
      return { X, Y, three, odd };
    } return null; };
  const clsOf = C => L2(C.cls);
  K.a6_oddWord = ['गटात न बसणारा शब्द (फळे, पक्षी, वाद्ये, नद्या …)|Odd word out (fruits, birds, instruments, rivers …)', (R) => {
    const g = pickCatOdd(R); if (!g) return null; const { X, Y, three, odd } = g;
    return q4(R, QQ('खालीलपैकी गटात न बसणारा शब्द कोणता?', 'Which word does not belong to the group?') + ` (${R.shuffle([...three, odd]).join(', ')})`, odd, three,
      [`${three.join(', ')}: ${clsOf(X)}`, `${odd}: ${clsOf(Y)}`, L2('⚡ तीन शब्दांना एकच नाव देता येते का ते पाहा; उरलेला शब्द विजोड|⚡ find one name for three of the words; the one left out is odd')]); }, 4];
  K.a6_oddClass = ['गटाचे नाव व त्याचे सदस्य (ऋतू: उन्हाळा, हिवाळा …)|The class name among its members (season: summer, winter …)', (R) => {
    const C = R.pick(CAT_SRC.filter(c => !/[(]/.test(L2(c.cls)) && L2(c.cls).split(' ').length <= 2 && c.w[LI()].length >= 3)), three = R.shuffle(C.w[LI()]).slice(0, 3), cls = clsOf(C);
    if (three.includes(cls)) return null;
    return q4(R, QQ('खालील शब्दांपैकी वेगळा शब्द कोणता?', 'Which word is different from the others?') + ` (${R.shuffle([...three, cls]).join(', ')})`, cls, three,
      [`${three.join(', ')} ${LNG('हे सर्व', 'are all kinds of')} ${cls}${LNG(' आहेत', '')}`, `${cls}: ${LNG('गटाचे नाव, सदस्य नाही', 'the name of the group, not a member')}`, L2('⚡ एक शब्द बाकीच्यांचा "गट" असेल तर तोच वेगळा|⚡ if one word is the group name of the others, it is the odd one')]); }, 2];
  K.a6_classify = ['दिलेल्या गटात बसणारा शब्द निवडा|Choose the word that belongs to the given group', (R) => {
    for (let t = 0; t < 30; t++) { const X = R.pick(CAT_SRC.filter(c => c.w[LI()].length >= 4)), xs = R.shuffle(X.w[LI()]), three = xs.slice(0, 3), a = xs[3];
      if (catOf(a).length > 1) continue;
      const wr = R.shuffle(CAT_SRC.filter(Y => Y.sup !== X.sup)).map(Y => R.pick(Y.w[LI()])).filter(w => !catOf(w).includes(X.id));
      return q4(R, QQ(`${three.join(', ')} — हे एका गटात आहेत. याच गटात बसणारा शब्द कोणता?`, `${three.join(', ')} — these are in one group. Which word fits in the same group?`), a, wr.slice(0, 5),
        [`${three.join(', ')}: ${clsOf(X)}`, `${a}: ${clsOf(X)} ✓`, L2('⚡ आधी गटाला नाव द्या, मग पर्याय तपासा|⚡ name the group first, then test the options')]); }
    return null; }, 2];
  K.a6_oddPair = ['विजोड जोडी ओळखा|Find the odd pair', (R) => {
    const rs = anRels(), r = R.pick(rs), P = R.shuffle(anPairs(r.rel)).filter((p, i, a) => a.findIndex(q => q.w[LI()].a === p.w[LI()].a) === i); if (P.length < 4) return null;
    const three = P.slice(0, 3).map(p => p.w[LI()]), inR = (rel, a, b) => anPairs(rel).some(p => p.w[LI()].a === a && p.w[LI()].all.includes(b));
    let odd, why;
    if (R.r() < 0.35) { const w = P[3].w[LI()]; odd = [w.b, w.a]; why = LNG('क्रम उलटा', 'the order is reversed'); }
    else { const Y = R.pick(rs.filter(x => x.fam !== r.fam)), w = R.pick(anPairs(Y.rel)).w[LI()]; odd = [w.a, w.b]; why = relName(Y.rel); }
    if (inR(r.rel, odd[0], odd[1]) || three.some(w => rs.some(x => x.fam !== r.fam && inR(x.rel, w.a, w.b)))) return null;
    const S2 = x => `${x[0]} : ${x[1]}`;
    return q4(R, QQ('खालीलपैकी विजोड जोडी कोणती?', 'Which pair is the odd one out?') + ` (${R.shuffle([S2(odd), ...three.map(w => S2([w.a, w.b]))]).join('; ')})`, S2(odd), three.map(w => S2([w.a, w.b])),
      [`${three.map(w => S2([w.a, w.b])).join(', ')}: ${relName(r.rel)}`, `${S2(odd)}: ${why}`, L2('⚡ प्रत्येक जोडीचे एकच वाक्य करा; जिला ते वाक्य लागत नाही ती विजोड|⚡ say one sentence for every pair; the pair it does not fit is odd')]); }, 3];
  K.a6_oddMatch = ['चुकीची जुळलेली जोडी ओळखा (देश–राजधानी, उपकरण–मापन …)|Find the wrongly matched pair (country–capital, instrument–measure …)', (R) => {
    const r = ANBY[R.pick(GK_REL)], P = R.shuffle(anPairs(r.rel)).filter((p, i, a) => a.findIndex(q => q.w[LI()].a === p.w[LI()].a) === i); if (P.length < 5) return null;
    const three = P.slice(0, 3).map(p => p.w[LI()]), x = P[3].w[LI()], wb = P.slice(4).map(p => p.w[LI()].b).find(b => !validB(r.rel, x.a).has(b)); if (!wb) return null;
    const S2 = (a, b) => `${a} — ${b}`;
    return q4(R, QQ(`खालीलपैकी कोणती जोडी चुकीची जुळली आहे? (${relName(r.rel)})`, `Which pair is NOT correctly matched? (${relName(r.rel)})`) + `
${R.shuffle([S2(x.a, wb), ...three.map(w => S2(w.a, w.b))]).join('; ')}`, S2(x.a, wb), three.map(w => S2(w.a, w.b)),
      [...three.map(w => `${S2(w.a, w.b)} ✓`), `${x.a} — ${x.b} ${LNG('हवे', 'is right')}; ${wb} ✗`, L2('⚡ खात्रीच्या जोड्या आधी खोडा|⚡ strike out the pairs you are sure of first')]); }, 2];
  const NPROP = [['prime', isP, 'मूळ संख्या|prime'], ['sq', n => Number.isInteger(Math.sqrt(n)), 'पूर्ण वर्ग|perfect square'], ['cube', n => Number.isInteger(Math.round(Math.cbrt(n))) && Math.round(Math.cbrt(n)) ** 3 === n, 'पूर्ण घन|perfect cube'],
    ['even', n => n % 2 === 0, 'सम संख्या|even'], ['m3', n => n % 3 === 0, '3 ची पट|multiple of 3'], ['m4', n => n % 4 === 0, '4 ची पट|multiple of 4'], ['m5', n => n % 5 === 0, '5 ची पट|multiple of 5'], ['m7', n => n % 7 === 0, '7 ची पट|multiple of 7'],
    ['m11', n => n % 11 === 0, '11 ची पट|multiple of 11'], ['m9', n => n % 9 === 0, '9 ची पट|multiple of 9'], ['d3', n => n >= 100, 'तीन अंकी|three-digit']];
  K.a6_oddNum = ['विजोड संख्या (मूळ, वर्ग, घन, पट)|Odd number out (prime, square, cube, multiple)', (R) => {
    for (let t = 0; t < 80; t++) { const p = R.pick(NPROP.filter(z => z[0] !== 'd3' && z[0] !== 'even')), pool = []; for (let n = 10; n < 200; n++) pool.push(n);
      const yes = R.shuffle(pool.filter(p[1])).slice(0, 3), no = R.pick(pool.filter(n => !p[1](n))); if (yes.length < 3) continue; const all = [...yes, no];
      const singles = NPROP.map(q => { const h = all.filter(q[1]); return h.length === 1 ? h[0] : h.length === 3 ? all.find(n => !q[1](n)) : null; }).filter(x => x != null);
      if (singles.some(x => x !== no)) continue;
      return q4(R, QQ('खालीलपैकी विजोड संख्या कोणती?', 'Which number is the odd one out?') + ` ${R.shuffle(all).join(', ')}`, String(no), yes.map(String),
        [`${yes.join(', ')}: ${L2(p[2])}`, `${no}: ${LNG('हा गुणधर्म नाही', 'does not have it')}`, L2('⚡ वर्ग (11² = 121 …), मूळ संख्या व 11 च्या पटी (121, 132, 143 …) पाठ ठेवा|⚡ keep squares (11² = 121 …), primes and multiples of 11 (121, 132, 143 …) by heart')]); }
    return null; }, 3];
  const LPAT = [[1, 1], [2, 2], [1, 2], [2, 1], [3, 3], [2, 3], [1, 3], [3, 1]];
  K.a6_oddLetter = ['विजोड अक्षरगट|Odd letter group out', (R) => {
    for (let t = 0; t < 40; t++) { const [p, q] = R.shuffle(LPAT).slice(0, 2), mk = d => { const s = R.ri(1, 26 - d[0] - d[1]); return chr(s) + chr(s + d[0]) + chr(s + d[0] + d[1]); };
      const three = [mk(p), mk(p), mk(p)], odd = mk(q); if (new Set([...three, odd]).size !== 4) continue;
      return q4(R, QQ('खालीलपैकी विजोड अक्षरगट कोणता?', 'Which letter group is the odd one out?') + ` ${R.shuffle([...three, odd]).join(', ')}`, odd, three,
        [`${three.join(', ')}: +${p[0]}, +${p[1]}`, `${odd}: +${q[0]}, +${q[1]}`, L2('⚡ प्रत्येक गटात अक्षरांमधील अंतर मोजा (किती अक्षरे सोडली)|⚡ count the gaps between the letters in each group')]); }
    return null; }, 2];

  /* ── 4. a6i_ser मालिका ── */
  const NSER = [
    ['+d', R => { const a = R.ri(2, 30), d = R.ri(3, 15); return { t: k => a + k * d, how: `+${d}` }; }],
    ['−d', R => { const a = R.ri(80, 150), d = R.ri(4, 13); return { t: k => a - k * d, how: `−${d}` }; }],
    ['×2', R => { const a = R.ri(2, 7); return { t: k => a * 2 ** k, how: '× 2' }; }],
    ['×3', R => { const a = R.ri(1, 4); return { t: k => a * 3 ** k, how: '× 3' }; }],
    ['÷2', R => { const a = R.ri(3, 9) * 64; return { t: k => a / 2 ** k, how: '÷ 2' }; }],
    ['×2+c', R => { const a = R.ri(1, 6), c = R.pick([1, 2, -1, 3]); const f = k => (k ? 2 * f(k - 1) + c : a); return { t: f, how: `× 2 ${c > 0 ? '+' : '−'} ${Math.abs(c)}` }; }],
    ['×3+1', R => { const a = R.ri(1, 3); const f = k => (k ? 3 * f(k - 1) + 1 : a); return { t: f, how: '× 3 + 1' }; }],
    ['+1,+2,+3', R => { const a = R.ri(1, 20), s = R.ri(1, 3), st = R.pick([1, 2]); const f = k => (k ? f(k - 1) + s + (k - 1) * st : a); return { t: f, how: `+${s}, +${s + st}, +${s + 2 * st} …` }; }],
    ['n²', R => { const s = R.ri(1, 6), c = R.pick([0, 1, -1, 2]); return { t: k => (s + k) ** 2 + c, how: c ? `n² ${c > 0 ? '+' : '−'} ${Math.abs(c)}` : 'n²' }; }],
    ['n³', R => { const s = R.ri(1, 3); return { t: k => (s + k) ** 3, how: 'n³' }; }],
    ['alt', R => { const a = R.ri(5, 30), d1 = R.ri(3, 9), d2 = R.ri(1, 5); return { t: k => a + Math.ceil(k / 2) * d1 - Math.floor(k / 2) * d2, how: `+${d1}, −${d2}` }; }],
    ['×+', R => { const a = R.ri(1, 5), m = 2, d = R.ri(1, 4); const f = k => (k ? (k % 2 ? f(k - 1) * m : f(k - 1) + d) : a); return { t: f, how: `× ${m}, + ${d}` }; }],
    ['prime', R => { const s = R.ri(0, 6); return { t: k => PR[s + k], how: LNG('क्रमाने मूळ संख्या', 'prime numbers in order') }; }],
  ];
  const serQ = (R, miss) => {
    for (let t = 0; t < 40; t++) { const [id, mk] = R.pick(NSER), s = mk(R), n = 6, T = Array.from({ length: n }, (_, k) => s.t(k)); if (T.some(x => !Number.isInteger(x) || x < 0 || x > 999)) continue;
      const at = miss ? R.ri(1, n - 2) : n - 1, a = T[at], show = T.map((x, i) => (i === at ? '?' : x)).slice(0, miss ? n : n - 1).concat(miss ? [] : ['?']);
      const d = T[n - 2] - T[n - 3], wrong = [a + 1, a - 1, a + 2, T[at - 1] + d, a + (T[1] - T[0]), a * 2 - T[at - 1]].filter(x => x > 0);
      return q4(R, miss ? QQ(`मालिकेतील प्रश्नचिन्हाच्या जागी येणारी संख्या कोणती? ${show.join(', ')}`, `Which number comes in place of the question mark? ${show.join(', ')}`) : QQ(`मालिकेतील पुढील संख्या कोणती? ${show.join(', ')}`, `Which number comes next in the series? ${show.join(', ')}`),
        String(a), take3(a, wrong).slice(0, 5), [`${LNG('नियम', 'Rule')}: ${s.how}`, T.join(', '), L2('⚡ आधी फरक काढा; फरक वाढत असेल तर फरकांचा फरक, नाही तर गुणाकार (× 2, × 3) तपासा|⚡ first find the gaps; if the gaps grow, look at the gaps of the gaps, else try × 2, × 3')]); }
    return null; };
  K.a6_numSer = ['संख्यामालिका: पुढील पद (+, ×, × 2 + 1, वर्ग, आलटून-पालटून)|Number series: next term (+, ×, × 2 + 1, squares, alternate)', R => serQ(R, false), 5];
  K.a6_numMiss = ['संख्यामालिका: मधले गाळलेले पद|Number series: the missing middle term', R => serQ(R, true), 2];
  K.a6_letSer = ['अक्षरमालिका: पुढील अक्षर|Letter series: the next letter', (R) => {
    for (let t = 0; t < 40; t++) { const v = R.ri(0, 3), a = R.ri(1, 26); let P;
      if (v === 0) { const d = R.pick([2, 3, 4, 5, -2, -3]); P = Array.from({ length: 6 }, (_, k) => a + k * d); }
      else if (v === 1) { const s = R.ri(1, 2); P = [a]; for (let k = 1; k < 6; k++) P.push(P[k - 1] + s + k - 1); }
      else if (v === 2) { const d1 = R.ri(2, 4), d2 = R.ri(1, d1 - 1); P = [a]; for (let k = 1; k < 7; k++) P.push(P[k - 1] + (k % 2 ? d1 : -d2)); }
      else { const d = R.pick([-1, -2]), s = R.ri(1, 2); P = [a]; for (let k = 1; k < 6; k++) P.push(P[k - 1] + d * (s + k - 1)); }
      if (!P.every(okL)) continue; const T = P.map(chr), ans = T[T.length - 1], last = P[P.length - 1];
      return q4(R, QQ(`अक्षरमालिकेतील पुढील अक्षर कोणते? ${T.slice(0, -1).join(', ')}, ?`, `Which letter comes next in the series? ${T.slice(0, -1).join(', ')}, ?`), ans, take3(ans, [last + 1, last - 1, last + 2, last - 2].filter(okL).map(chr)).slice(0, 5),
        [P.slice(0, -1).map((x, i) => `${T[i]} ${x}`).join(', '), `${LNG('फरक', 'gaps')}: ${P.slice(1).map((x, i) => (x - P[i] > 0 ? '+' : '') + (x - P[i])).join(', ')}`, `→ ${ans} (${last})`, L2('⚡ अक्षरांना क्रमांक द्या, मग ती संख्यामालिकाच होते|⚡ turn the letters into numbers; then it is a number series')]); }
    return null; }, 3];
  K.a6_grpSer = ['अक्षरगट मालिका (ADG, BEH, CFI …)|Letter-group series (ADG, BEH, CFI …)', (R) => {
    for (let t = 0; t < 40; t++) { const n = R.ri(2, 4), inner = Array.from({ length: n - 1 }, () => R.pick([0, 1, 2, 3])), step = R.pick([1, 2, 3, 4, -1]), a = R.ri(1, 20);
      const grp = s => { const g = [s]; inner.forEach(d => g.push(g[g.length - 1] + d)); return g; }, G5 = Array.from({ length: 5 }, (_, k) => grp(a + k * step));
      if (!G5.flat().every(okL)) continue; const s = g => g.map(chr).join(''), ans = s(G5[4]), x = G5[4];
      const wrong = [s(x.map((v, i) => v + (i === n - 1 ? 1 : 0))), s(x.map((v, i) => v + (i === 0 ? 1 : 0))), s(x.slice().reverse()), s(grp(a + 5 * step)), s(x.map(v => v + 1))].filter(w => w.length === n);
      return q4(R, QQ(`मालिकेतील पुढील अक्षरगट कोणता? ${G5.slice(0, 4).map(s).join(', ')}, ?`, `Which letter group comes next? ${G5.slice(0, 4).map(s).join(', ')}, ?`), ans, take3(ans, wrong).slice(0, 5),
        [`${LNG('प्रत्येक गटाचे पहिले अक्षर', 'first letter of each group')}: ${step > 0 ? '+' : ''}${step}`, `${LNG('गटातील अंतर', 'gaps inside a group')}: ${inner.join(', ')}`, `→ ${ans}`, L2('⚡ सर्व गटांची पहिली अक्षरे एका ओळीत, दुसरी दुसऱ्या ओळीत लिहा|⚡ write all first letters in one line and all second letters in another')]); }
    return null; }, 3];
  // gap series: the completion must be the only one for every repeating length 2–6
  const gapFills = (s) => { const out = new Set();
    for (let l = 2; l <= 6; l++) { const u = Array(l).fill(null); let ok = true;
      for (let i = 0; i < s.length && ok; i++) if (s[i] !== '_') { const r = i % l; if (u[r] && u[r] !== s[i]) ok = false; else u[r] = s[i]; }
      if (!ok) continue; if (u.some(x => !x)) { out.add('*'); continue; } out.add([...s].map((c, i) => (c === '_' ? u[i % l] : '')).join('')); }
    return out; };
  K.a6_gapSer = ['रिकाम्या जागांची अक्षरमालिका (a_bb_ab_ …)|Letter series with gaps (a_bb_ab_ …)', (R) => {
    for (let t = 0; t < 60; t++) { const l = R.ri(3, 5), al = R.pick(['abc', 'abc', 'mnp', 'xyz', 'pqr']), u = Array.from({ length: l }, () => al[R.ri(0, 2)]).join(''); if (new Set(u).size < 2) continue;
      const full = u.repeat(Math.ceil(14 / l)).slice(0, l * Math.ceil(13 / l)), k = R.ri(4, 5), holes = R.shuffle([...Array(full.length).keys()]).slice(0, k).sort((x, y) => x - y), s = [...full].map((c, i) => (holes.includes(i) ? '_' : c)).join('');
      const f = gapFills(s); if (f.size !== 1 || f.has('*')) continue; const ans = holes.map(i => full[i]).join(''), sh = x => x.split('').join(' ');
      const wrong = [...new Set(Array.from({ length: 12 }, () => R.shuffle([...ans]).join('')).concat([[...ans].reverse().join(''), ans.replace(/./, c => (c === al[0] ? al[1] : al[0]))]))].map(sh);
      return q4(R, QQ(`मालिकेतील रिकाम्या जागी क्रमाने येणारी अक्षरे कोणती?\n${s.replace(/_/g, ' _ ')}`, `Which letters fill the blanks in order?\n${s.replace(/_/g, ' _ ')}`), sh(ans), take3(sh(ans), wrong).slice(0, 5),
        [`${LNG('पुन्हा पुन्हा येणारा भाग', 'the repeating part')}: ${u}`, `${full.match(new RegExp(`.{1,${l}}`, 'g')).join(' / ')}`, `→ ${sh(ans)}`, L2('⚡ मालिकेला समान लांबीच्या तुकड्यांत तोडा (3, 4, 5 अक्षरे)|⚡ cut the series into pieces of equal length (3, 4 or 5 letters)')]); }
    return null; }, 3];
  K.a6_repSer = ['पुन्हा येणारा आकृतिबंध: n वे पद (A B C A B C …, 1 2 2 3 3 3 …)|Repeating pattern: the nth term (A B C A B C …, 1 2 2 3 3 3 …)', (R) => {
    if (R.r() < 0.5) { const u = R.pick(['ABC', 'ABCD', 'PQRS', 'XYZ', 'ABCDE', 'MNO']), n = R.ri(20, 99), a = u[(n - 1) % u.length];
      return q4(R, QQ(`${u.split('').join(' ')} ${u.split('').join(' ')} … अशी मालिका पुढे चालू आहे. तिचे ${n} वे अक्षर कोणते?`, `The series ${u.split('').join(' ')} ${u.split('').join(' ')} … goes on. Which is its ${ORD(n)} letter?`), a, u.split('').concat(['Z', 'A']).filter(x => x !== a).slice(0, 5),
        [`${LNG('एका फेरीत', 'one round has')} ${u.length} ${LNG('अक्षरे', 'letters')}`, `${n} ÷ ${u.length} → ${LNG('बाकी', 'remainder')} ${n % u.length || u.length}`, `→ ${a}`, L2('⚡ n ला फेरीच्या लांबीने भागा; बाकी = फेरीतील जागा (बाकी 0 = शेवटचे)|⚡ divide n by the length of a round; the remainder is the place in the round (0 = the last)')]); }
    const n = R.ri(15, 60); let s = 0, k = 0; while (s < n) { k++; s += k; }
    return q4(R, QQ(`1, 2, 2, 3, 3, 3, 4, 4, 4, 4, … या मालिकेत ${n} वे पद कोणते?`, `In the series 1, 2, 2, 3, 3, 3, 4, 4, 4, 4, …, which is the ${ORD(n)} term?`), String(k), [k - 1, k + 1, k + 2, k - 2].filter(x => x > 0).map(String),
      [`1 ${LNG('ते', 'to')} k ${LNG('पर्यंत पदे', 'take')} = 1 + 2 + … + k`, `1 + … + ${k - 1} = ${s - k} < ${n} ≤ ${s} = 1 + … + ${k}`, `→ ${k}`, L2('⚡ 1+2+…+k = k(k+1)/2|⚡ 1+2+…+k = k(k+1)/2')]); }, 2];
  K.a6_alnumSer = ['अक्षर-अंक मालिका (A1, C3, E5 …)|Letter-number series (A1, C3, E5 …)', (R) => {
    for (let t = 0; t < 40; t++) { const a = R.ri(1, 10), d = R.pick([1, 2, 3]), n0 = R.ri(1, 9), m = R.pick(['+', '+', '×']), dn = m === '×' ? 2 : R.ri(1, 5), first = R.r() < 0.5;
      const N = k => (m === '×' ? n0 * 2 ** k : n0 + k * dn), L = k => a + k * d, s = k => (first ? `${chr(L(k))}${N(k)}` : `${N(k)}${chr(L(k))}`); if (!okL(L(4)) || N(4) > 200) continue;
      const ans = s(4), wr = [first ? `${chr(L(4) + 1)}${N(4)}` : `${N(4)}${chr(L(4) + 1)}`, first ? `${chr(L(4))}${N(4) + 1}` : `${N(4) + 1}${chr(L(4))}`, first ? `${chr(L(3))}${N(4)}` : `${N(4)}${chr(L(3))}`, first ? `${chr(L(4))}${N(3)}` : `${N(3)}${chr(L(4))}`];
      return q4(R, QQ(`मालिकेतील पुढील पद कोणते? ${[0, 1, 2, 3].map(s).join(', ')}, ?`, `Which term comes next? ${[0, 1, 2, 3].map(s).join(', ')}, ?`), ans, take3(ans, wr),
        [`${LNG('अक्षरे', 'letters')}: +${d}`, `${LNG('अंक', 'numbers')}: ${m === '×' ? '× 2' : '+' + dn}`, `→ ${ans}`, L2('⚡ अक्षरांची एक व अंकांची एक, अशा दोन मालिका वेगळ्या सोडवा|⚡ solve the letters and the numbers as two separate series')]); }
    return null; }, 2];

  /* ── 5. a6i_code सांकेतिक भाषा ── */
  const sh = (w, f) => { if (!w) return null; const o = [...w].map((c, i) => chr(pos(c) + f(i))); return o.includes(undefined) ? null : o.join(''); };
  const codeWords = (R, n) => R.shuffle(WORDS_EN.filter(w => (!n || w.length === n) && w.length >= 3 && w.length <= 6)).map(w => w.toUpperCase());
  K.a6_shiftCode = ['अक्षरे पुढे-मागे सरकवून सांकेतिक लिपी|Coding by moving letters on or back', (R) => {
    for (let t = 0; t < 40; t++) { const v = R.ri(0, 2), k = R.pick([1, 2, 3, -1, -2]), f = v === 0 ? () => k : v === 1 ? i => (i % 2 ? -1 : 1) : i => i + 1;
      const n = R.ri(4, 5), [W1, W2] = codeWords(R, v ? n : 0); if (!W1 || !W2 || W1 === W2) continue; const C1 = sh(W1, f), C2 = sh(W2, f); if (!C1 || !C2) continue;
      const dec = R.r() < 0.3, how = v === 0 ? `${k > 0 ? '+' : ''}${k}` : v === 1 ? '+1, −1, +1, −1 …' : '+1, +2, +3 …';
      const wr = dec ? [sh(W2, () => 1), sh(W2, () => -1), [...W2].reverse().join(''), C2] : [sh(W2, i => -f(i)), sh(W2, i => f(i) + 1), [...C2].reverse().join(''), sh(W2, () => (v === 0 ? k + 1 : 1))];
      return q4(R, dec ? QQ(`एका सांकेतिक भाषेत ${W1} हा शब्द ${C1} असा लिहितात. तर ${C2} हा कोणत्या शब्दाचा सांकेतिक शब्द आहे?`, `In a code language ${W1} is written as ${C1}. Which word is written as ${C2}?`) : QQ(`एका सांकेतिक भाषेत ${W1} हा शब्द ${C1} असा लिहितात. तर ${W2} कसा लिहाल?`, `In a code language ${W1} is written as ${C1}. How will ${W2} be written?`),
        dec ? W2 : C2, take3(dec ? W2 : C2, wr.filter(Boolean)).slice(0, 5), [`${W1} → ${C1}: ${how}`, dec ? `${C2} → ${LNG('उलटे', 'backwards')} → ${W2}` : `${W2} → ${C2}`, L2('⚡ अक्षरे एकाखाली एक लिहा आणि प्रत्येक अक्षराचा बदल वर लिहा|⚡ write the letters one under another and mark each change above')]); }
    return null; }, 3];
  K.a6_revCode = ['उलट्या क्रमाची सांकेतिक लिपी (उलटे + पुढे)|Coding by reversing (backwards, and moved on)', (R) => {
    for (let t = 0; t < 40; t++) { const k = R.pick([0, 1, 1, 2, -1]), [W1, W2] = codeWords(R); if (!W1 || W1 === W2) continue; const f = w => sh([...w].reverse().join(''), () => k), C1 = f(W1), C2 = f(W2); if (!C1 || !C2) continue;
      const d = [...W1].map((c, i) => pos(C1[i]) - pos(c)); if (new Set(d).size < 3) continue;
      const wr = [[...W2].reverse().join(''), sh(W2, () => k || 1), sh([...W2].reverse().join(''), () => k + 1), sh(W2, () => k + 1)];
      return q4(R, QQ(`एका सांकेतिक भाषेत ${W1} = ${C1}. तर त्याच भाषेत ${W2} = ?`, `In a code language ${W1} = ${C1}. In the same code, ${W2} = ?`), C2, take3(C2, wr.filter(Boolean)).slice(0, 5),
        [`${W1} → ${LNG('उलटा', 'backwards')} ${[...W1].reverse().join('')}${k ? ` → ${k > 0 ? '+' : ''}${k} → ${C1}` : ''}`, `${W2} → ${[...W2].reverse().join('')}${k ? ` → ${C2}` : ''}`, L2('⚡ सांकेतिक शब्द उलटा वाचून पाहा — मूळ शब्दाची अक्षरे दिसतात का?|⚡ read the code backwards — can you see the word in it?')]); }
    return null; }, 2];
  const PERMC = [['swapEnds', w => w.slice(-1) + w.slice(1, -1) + w[0]], ['pairs', w => w.replace(/(.)(.)/g, '$2$1')], ['rotL', w => w.slice(1) + w[0]], ['rotR', w => w.slice(-1) + w.slice(0, -1)], ['halves', w => w.slice(Math.floor(w.length / 2)) + w.slice(0, Math.floor(w.length / 2))]];
  K.a6_swapCode = ['अक्षरांची जागा बदलणारी सांकेतिक लिपी|Coding by changing the places of letters', (R) => {
    for (let t = 0; t < 40; t++) { const n = R.pick([4, 5, 6]), ws = codeWords(R, n).filter(w => distinct(w)), [W1, W2] = ws; if (!W2) continue; const p = R.pick(PERMC), C1 = p[1](W1);
      if (PERMC.filter(z => z[1](W1) === C1).length !== 1 || C1 === W1) continue; const C2 = p[1](W2);
      return q4(R, QQ(`एका सांकेतिक भाषेत ${W1} हा शब्द ${C1} असा लिहितात. त्याच नियमाने ${W2} कसा लिहाल?`, `In a code ${W1} is written as ${C1}. By the same rule, how is ${W2} written?`), C2, take3(C2, PERMC.filter(z => z !== p).map(z => z[1](W2)).concat([[...W2].reverse().join('')])).slice(0, 5),
        [`${W1}: ${[...W1].map((c, i) => `${i + 1}${c}`).join(' ')}`, `${C1}: ${[...C1].map(c => W1.indexOf(c) + 1).join(' ')}`, `${W2} → ${C2}`, L2('⚡ अक्षरे तीच, जागा बदलल्या — जागांचा क्रम (1 2 3 4 → 4 2 3 1) नव्या शब्दाला लावा|⚡ same letters, new places — use the order of places (1 2 3 4 → 4 2 3 1) on the new word')]); }
    return null; }, 2];
  K.a6_numLetCode = ['अक्षरांना अंक देणारी सांकेतिक लिपी (CAT = 3-1-20)|Letter-to-number code (CAT = 3-1-20)', (R) => {
    const rev = R.r() < 0.35, f = c => (rev ? 27 - pos(c) : pos(c)), cd = w => [...w].map(f).join('-'), [W1, W2] = codeWords(R); if (!W2 || W1 === W2) return null;
    const dec = R.r() < 0.4, C2 = cd(W2), alt = w => [...w].map(c => (rev ? pos(c) : 27 - pos(c))).join('-');
    const wr = dec ? codeWords(R, W2.length).filter(w => w !== W2).slice(0, 4) : [alt(W2), [...W2].map(c => f(c) + 1).join('-'), cd([...W2].reverse().join('')), [...W2].map((c, i) => f(c) + (i === 0 ? 1 : 0)).join('-')];
    return q4(R, dec ? QQ(`एका सांकेतिक भाषेत ${W1} = ${cd(W1)}. तर ${C2} हा कोणता शब्द?`, `In a code ${W1} = ${cd(W1)}. Which word is ${C2}?`) : QQ(`एका सांकेतिक भाषेत ${W1} = ${cd(W1)}. तर ${W2} = ?`, `In a code ${W1} = ${cd(W1)}. Then ${W2} = ?`), dec ? W2 : C2, take3(dec ? W2 : C2, wr).slice(0, 5),
      [`${[...W1].map(c => `${c} = ${f(c)}`).join(', ')}: ${rev ? LNG('उलट क्रमांक (Z = 1)', 'reverse positions (Z = 1)') : LNG('वर्णमालेतील क्रमांक', 'positions in the alphabet')}`, `${W2} = ${C2}`, L2('⚡ EJOTY (5, 10, 15, 20, 25) वापरून क्रमांक पटकन मिळवा|⚡ use EJOTY (5, 10, 15, 20, 25) to get positions fast')]); }, 3];
  K.a6_wordNum = ['अक्षरांना ठरावीक अंक (WAY = 679 → YAW = ?)|Fixed digit for each letter (WAY = 679 → YAW = ?)', (R) => {
    for (let t = 0; t < 40; t++) { const W1 = codeWords(R).find(w => distinct(w) && w.length >= 3 && w.length <= 5); if (!W1) continue; const dg = R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, W1.length), mp = Object.fromEntries([...W1].map((c, i) => [c, dg[i]]));
      const W2 = R.shuffle(WORDS_EN.map(w => w.toUpperCase()).filter(w => w !== W1 && w.length >= 3 && [...w].every(c => mp[c]))).find(Boolean) || R.shuffle([...W1]).join(''); if (W2 === W1) continue;
      const cd = w => [...w].map(c => mp[c]).join(''), a = cd(W2), wr = [[...a].reverse().join(''), cd(W1), a.replace(/^(.)(.)/, '$2$1'), a.replace(/(.)(.)$/, '$2$1')];
      return q4(R, QQ(`एका सांकेतिक भाषेत ${W1} = ${cd(W1)} असे लिहितात. तर ${W2} = ?`, `In a code ${W1} = ${cd(W1)}. Then ${W2} = ?`), a, take3(a, wr).slice(0, 5),
        [[...W1].map(c => `${c} = ${mp[c]}`).join(', '), `${W2} = ${a}`, L2('⚡ प्रत्येक अक्षराचा अंक खाली लिहा; नव्या शब्दाची अक्षरे त्याच अंकांनी बदला|⚡ write each letter\'s digit under it; replace the letters of the new word')]); }
    return null; }, 2];
  const SC_EN = 'sun moon star rain tree bird fish book milk ship road wind'.split(' '), SC_MR = 'सूर्य चंद्र तारा पाऊस झाड पक्षी मासा पुस्तक दूध जहाज रस्ता वारा'.split(' ');
  const SY_EN = 'ka lo mi pu re ta zo ne', SY_MR = 'का लो मी पु रे ता झो ने';
  K.a6_sentCode = ['वाक्यातील शब्दांचे सांकेतिक शब्द ओळखा|Find the code of a word from coded sentences', (R) => {
    const W = R.shuffle(LNG(SC_MR, SC_EN)).slice(0, 6), Y = R.shuffle(LNG(SY_MR, SY_EN).split(' ')).slice(0, 6), [tw, x, y, u, v, w] = W, cd = Object.fromEntries(W.map((z, i) => [z, Y[i]]));
    const S1 = [tw, x, y], S2 = [tw, u, v], S3 = [x, u, w], line = s => `"${s.join(' ')}" = "${R.shuffle(s.map(z => cd[z])).join(' ')}"`;
    return q4(R, QQ(`एका सांकेतिक भाषेत:\n${line(S1)}\n${line(S2)}\n${line(S3)}\nतर "${tw}" या शब्दाचा सांकेतिक शब्द कोणता?`, `In a code language:\n${line(S1)}\n${line(S2)}\n${line(S3)}\nWhat is the code for "${tw}"?`), cd[tw], [cd[x], cd[u], cd[y], cd[v]],
      [`"${tw}" ${LNG('पहिल्या व दुसऱ्या वाक्यात आहे', 'is in the first and the second sentences')}`, `${LNG('त्या दोन्हींत सामाईक सांकेतिक शब्द', 'the code common to both')}: ${cd[tw]}`, L2('⚡ शब्द ज्या दोन वाक्यांत आहे, त्या दोन्हींत सामाईक असलेला सांकेतिक शब्दच त्याचा|⚡ the code that is common to the two sentences with the word is its code')]); }, 2];

  /* ── 6. a6i_math चिन्हे व अंक-कोडी (text forms; the figures are below) ── */
  const OPS = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b };
  const evalE = (ns, os) => { const n = ns.slice(), o = os.slice(); for (let i = 0; i < o.length;) if (o[i] === '×' || o[i] === '÷') { n.splice(i, 2, OPS[o[i]](n[i], n[i + 1])); o.splice(i, 1); } else i++; let v = n[0]; o.forEach((p, i) => { v = OPS[p](v, n[i + 1]); }); return v; };
  const exprS = (ns, os) => ns.map((n, i) => (i ? ` ${os[i - 1]} ${n}` : `${n}`)).join('');
  K.a6_symSub = ['चिन्हांची अदलाबदल करून उत्तर (+ म्हणजे × …)|Value after changing the signs (+ means × …)', (R) => {
    for (let t = 0; t < 60; t++) { const ks = ['+', '−', '×', '÷'], perm = R.shuffle(ks); if (perm.some((p, i) => p === ks[i])) continue; const mp = Object.fromEntries(ks.map((k, i) => [k, perm[i]]));
      const os = R.shuffle(ks), real = os.map(o => mp[o]), ns = Array.from({ length: 5 }, () => R.ri(2, 12));
      const di = real.indexOf('÷'); ns[di] = ns[di + 1] * R.ri(1, 6);
      const v = evalE(ns, real); if (!Number.isInteger(v) || v < 0 || v > 400) continue;
      const lr = (() => { let x = ns[0]; real.forEach((p, i) => { x = OPS[p](x, ns[i + 1]); }); return x; })(), raw = evalE(ns, os);
      return q4(R, QQ(`जर ${ks.map(k => `'${k}' म्हणजे '${mp[k]}'`).join(', ')} असेल, तर ${exprS(ns, os)} = ?`, `If ${ks.map(k => `'${k}' means '${mp[k]}'`).join(', ')}, then ${exprS(ns, os)} = ?`), String(v), take3(v, [lr, raw, v + 2, v - 3, v + 10].filter(x => Number.isInteger(x) && x >= 0)).slice(0, 5),
        [`${LNG('चिन्हे बदलून', 'with the signs changed')}: ${exprS(ns, real)}`, `${LNG('आधी ÷ व ×, मग + व −', 'first ÷ and ×, then + and −')} = ${v}`, L2('⚡ आधी नवे वाक्य लिहा, मग कंस-भागाकार-गुणाकार-बेरीज-वजाबाकी (BODMAS)|⚡ rewrite the sum first, then BODMAS')]); }
    return null; }, 3];
  K.a6_symBal = ['कोणती दोन चिन्हे बदलली की समीकरण बरोबर होते?|Which two signs must be interchanged to make it right?', (R) => {
    for (let t = 0; t < 80; t++) { const os = R.shuffle(['+', '−', '×', '÷']), ns = Array.from({ length: 5 }, () => R.ri(2, 12)), sw = R.shuffle([0, 1, 2, 3]).slice(0, 2);
      const tr = os.slice(); [tr[sw[0]], tr[sw[1]]] = [tr[sw[1]], tr[sw[0]]]; const di = tr.indexOf('÷'); ns[di] = ns[di + 1] * R.ri(1, 5);
      const rhs = evalE(ns, tr); if (!Number.isInteger(rhs) || rhs < 0 || Math.abs(evalE(ns, os) - rhs) < 1e-9) continue;
      const pairs = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], good = pairs.filter(([i, j]) => { const x = os.slice(); [x[i], x[j]] = [x[j], x[i]]; return Math.abs(evalE(ns, x) - rhs) < 1e-9; });
      if (good.length !== 1) continue; const nm = ([i, j]) => `${os[i]} ${LNG('व', 'and')} ${os[j]}`, a = nm(good[0]);
      return q4(R, QQ(`खालील समीकरण बरोबर होण्यासाठी कोणत्या दोन चिन्हांची अदलाबदल करावी?\n${exprS(ns, os)} = ${rhs}`, `Which two signs must be interchanged to make the equation right?\n${exprS(ns, os)} = ${rhs}`), a, pairs.filter(p => nm(p) !== a).map(nm),
        [`${a}: ${exprS(ns, tr)} = ${rhs} ✓`, L2('⚡ प्रत्येक पर्याय लावून फक्त डावी बाजू सोडवा (BODMAS)|⚡ try each option and work out the left side only (BODMAS)')]); }
    return null; }, 2];
  const SYM = ['●', '▲', '■', '★', '◆'];
  K.a6_emoji = ['चिन्हांच्या किमती शोधा (● + ● = 10 …)|Find the values of the symbols (● + ● = 10 …)', (R) => {
    const [x, y, z] = R.shuffle(SYM).slice(0, 3), a = R.ri(2, 9), b = R.ri(2, 9), c = R.ri(1, 9); if (new Set([a, b, c]).size < 3) return null;
    const ask = R.pick([[`${z} × ${x}`, c * a], [`${x} + ${y} + ${z}`, a + b + c], [`${y} × ${y} − ${z}`, b * b - c], [`${x} × ${y} + ${z}`, a * b + c]]); if (ask[1] < 0) return null;
    return q4(R, QQ(`${x} + ${x} = ${2 * a},  ${x} + ${y} = ${a + b},  ${y} + ${z} = ${b + c}. तर ${ask[0]} = ?`, `${x} + ${x} = ${2 * a},  ${x} + ${y} = ${a + b},  ${y} + ${z} = ${b + c}. Then ${ask[0]} = ?`), String(ask[1]), take3(ask[1], [ask[1] + 1, ask[1] - 2, ask[1] + a, a + b + c + 1, c * b]).slice(0, 5),
      [`${x} = ${2 * a} ÷ 2 = ${a}`, `${y} = ${a + b} − ${a} = ${b}`, `${z} = ${b + c} − ${b} = ${c}`, `${ask[0]} = ${ask[1]}`, L2('⚡ ज्या ओळीत एकच नवे चिन्ह आहे तिथून सुरू करा|⚡ start with the line that has only one new symbol')]); }, 2];
  K.a6_opFind = ['प्रश्नचिन्हांच्या जागी योग्य चिन्हे (8 ? 4 ? 2 = 30)|The right signs for the question marks (8 ? 4 ? 2 = 30)', (R) => {
    for (let t = 0; t < 60; t++) { const ns = [R.ri(2, 15), R.ri(2, 9), R.ri(2, 9)], all = []; for (const p of ['+', '−', '×', '÷']) for (const q of ['+', '−', '×', '÷']) all.push([p, q]);
      const tr = R.pick(all), v = evalE(ns, tr); if (!Number.isInteger(v) || v < 0) continue; const fit = all.filter(o => Math.abs(evalE(ns, o) - v) < 1e-9); if (fit.length !== 1) continue;
      const nm = o => o.join(', '), a = nm(tr);
      return q4(R, QQ(`समीकरण बरोबर होण्यासाठी प्रश्नचिन्हांच्या जागी क्रमाने कोणती चिन्हे येतील?\n${ns[0]} ? ${ns[1]} ? ${ns[2]} = ${v}`, `Which signs, in order, make the equation right?\n${ns[0]} ? ${ns[1]} ? ${ns[2]} = ${v}`), a, R.shuffle(all.filter(o => nm(o) !== a)).map(nm).slice(0, 5),
        [`${exprS(ns, tr)} = ${v} ✓`, L2('⚡ उत्तर मोठे असेल तर × तपासा; लहान असेल तर ÷ किंवा −|⚡ a big answer hints at ×; a small one at ÷ or −')]); }
    return null; }, 2];

  /* ── 7. a6i_order तार्किक व शब्दकोश क्रम ── */
  const NUMS = ['1', '2', '3', '4', '5', '6'];
  const ordQ = (R, items, head, steps) => {
    const n = items.length, lab = R.shuffle([...Array(n).keys()]);   // lab[i] = which item is shown as number i+1
    const shown = lab.map(j => items[j]), ans = items.map(it => shown.indexOf(it) + 1).join(', '), rev = ans.split(', ').reverse().join(', ');
    const wr = new Set([rev]); for (let t = 0; wr.size < 6 && t < 40; t++) { const p = ans.split(', '), i = R.ri(0, n - 2); [p[i], p[i + 1]] = [p[i + 1], p[i]]; wr.add(p.join(', ')); }
    return q4(R, `${head}\n${shown.map((w, i) => `${NUMS[i]}. ${w}`).join('\n')}`, ans, [...wr].filter(x => x !== ans).slice(0, 5), steps(ans));
  };
  K.a6_seqOrder = ['अर्थपूर्ण क्रम लावा (जीवनचक्र, वेळ, आकार, प्रक्रिया)|Arrange in a meaningful order (life cycles, time, size, processes)', (R) => {
    const s = R.pick(SEQ.filter(x => x.w[LI()].length >= 4)), it = s.w[LI()], n = Math.min(it.length, R.pick([4, 5, 5])), st = R.ri(0, it.length - n), items = it.slice(st, st + n);
    return ordQ(R, items, QQ(`खालील शब्दांचा अर्थपूर्ण क्रम लावा (${s.how[0]}):`, `Arrange the words in a meaningful order (${s.how[1]}):`),
      ans => [`${items.join(' → ')}`, `${LNG('क्रमांक', 'numbers')}: ${ans}`, L2('⚡ आधी पहिला व शेवटचा शब्द ठरवा; मग फक्त ते जुळणारे पर्याय तपासा|⚡ fix the first and the last word first; then check only the options that fit')]); }, 4];
  K.a6_seqPos = ['योग्य क्रमात कितवे पद? (मधले, तिसरे, शेवटचे)|Which comes where in the right order? (middle, third, last)', (R) => {
    const s = R.pick(SEQ.filter(x => x.w[LI()].length >= 5)), it = s.w[LI()].slice(0, 5), k = R.pick([0, 2, 4, 1, 3]), nm = [LNG('पहिले', 'first'), LNG('दुसरे', 'second'), LNG('मधले (तिसरे)', 'in the middle (third)'), LNG('चौथे', 'fourth'), LNG('शेवटचे', 'last')][k];
    return q4(R, QQ(`${R.shuffle(it).join(', ')} — हे योग्य क्रमाने (${s.how[0]}) लावले तर ${nm} पद कोणते?`, `${R.shuffle(it).join(', ')} — in the right order (${s.how[1]}), which one comes ${nm}?`), it[k], it.filter((_, i) => i !== k),
      [it.join(' → '), `${nm}: ${it[k]}`, L2('⚡ पूर्ण क्रम एकदा मनात लावा, मग मोजा|⚡ arrange the whole order once in your head, then count')]); }, 2];
  const dictSet = (R, n) => { const base = LI() ? DICT_EN : DICT_MR.filter(w => !/[ं्ँ]/.test(w.slice(0, 3)));
    for (let t = 0; t < 50; t++) { let ws;
      if (LI() && R.r() < 0.4) { const f = R.pick(['ca', 'ba', 'be', 'pl', 'p', 't', 's', 'c']); ws = R.shuffle(base.filter(w => w.startsWith(f))).slice(0, n); }
      else if (!LI() && R.r() < 0.4) { const f = R.pick([...'कपमसतबचदघशवहनरगल']); ws = R.shuffle(base.filter(w => w[0] === f)).slice(0, n); }
      else ws = R.shuffle(base).slice(0, n);
      if (ws.length < n || new Set(ws).size < n) continue;
      if (!LI()) { const ks = ws.map(mrKey), srt = ks.slice().sort(cmpKey); let ok = true;
        for (let i = 1; i < srt.length && ok; i++) { const a = srt[i - 1], b = srt[i]; let j = 0; while (j < 4 && a[j] === b[j]) j++; if (j >= 4 || a.slice(0, j + 1).some(x => x === 0.5 || x === 99) || b.slice(0, j + 1).some(x => x === 0.5 || x === 99)) ok = false; }
        if (!ok) continue; }
      return ws; } return null; };
  K.a6_dict = ['शब्दकोशातील क्रम लावा|Arrange in dictionary order', (R) => {
    const ws = dictSet(R, R.pick([4, 5])); if (!ws) return null; const items = dictSort(ws);
    return ordQ(R, items, QQ('खालील शब्द शब्दकोशातील क्रमाने (वर्णमालेनुसार) लावा:', 'Arrange the words in the order of the dictionary:'),
      ans => [items.join(' → '), `${LNG('क्रमांक', 'numbers')}: ${ans}`, L2(LI() ? '⚡ पहिले अक्षर सारखे असेल तर दुसरे अक्षर पाहा, तेही सारखे असेल तर तिसरे|⚡ if the first letters are the same, look at the second, then the third' : '⚡ आधी पहिले अक्षर (अ … ह); ते सारखे असेल तर बाराखडी: क का कि की कु कू के कै को कौ|⚡ first letter, then the vowel sign')]); }, 3];
  K.a6_dictPos = ['शब्दकोशात कितवा शब्द? (पहिला, तिसरा, शेवटचा)|Which word comes where in the dictionary?', (R) => {
    const ws = dictSet(R, 5); if (!ws) return null; const items = dictSort(ws), k = R.pick([0, 2, 4, 1, 3]), nm = [LNG('पहिला', 'first'), LNG('दुसरा', 'second'), LNG('तिसरा', 'third'), LNG('चौथा', 'fourth'), LNG('शेवटचा', 'last')][k];
    return q4(R, QQ(`${ws.join(', ')} — हे शब्द शब्दकोशातील क्रमाने लावले तर ${nm} शब्द कोणता?`, `${ws.join(', ')} — in dictionary order, which word comes ${nm}?`), items[k], items.filter((_, i) => i !== k),
      [items.join(' → '), `${nm}: ${items[k]}`, L2('⚡ फक्त पहिली दोन-तीन अक्षरे पाहा|⚡ look only at the first two or three letters')]); }, 2];
  K.a6_alphaPos = ['वर्णमाला: मधले अक्षर, मधील अक्षरे, उलटी वर्णमाला|Alphabet: the letter midway, letters between, the alphabet backwards', (R) => {
    const v = R.ri(0, 2);
    if (v === 0) { const a = R.ri(1, 14), b = Math.min(26 - ((26 - a) % 2), a + 2 * R.ri(2, 6)); const m = (a + b) / 2; if (b - a < 4) return null;
      return q4(R, QQ(`इंग्रजी वर्णमालेत ${chr(a)} व ${chr(b)} यांच्या बरोबर मध्ये कोणते अक्षर आहे?`, `In the English alphabet, which letter is exactly midway between ${chr(a)} and ${chr(b)}?`), chr(m), [m - 1, m + 1, m + 2, m - 2].filter(okL).map(chr), [`${chr(a)} = ${a}, ${chr(b)} = ${b}`, `(${a} + ${b}) ÷ 2 = ${m} → ${chr(m)}`, L2('⚡ मधले अक्षर = दोन क्रमांकांची सरासरी|⚡ the middle letter = the average of the two positions')]); }
    if (v === 1) { const a = R.ri(1, 15), b = a + R.ri(4, 11), n = b - a - 1;
      return q4(R, QQ(`इंग्रजी वर्णमालेत ${chr(a)} व ${chr(b)} यांच्या मध्ये किती अक्षरे आहेत?`, `How many letters are there between ${chr(a)} and ${chr(b)} in the English alphabet?`), String(n), [n + 1, n + 2, n - 1].map(String), [`${b} − ${a} − 1 = ${n}`, L2('⚡ मधील अक्षरे = फरक − 1|⚡ letters between = difference − 1')]); }
    const k = R.ri(3, 12), a = 27 - k;
    return q4(R, QQ(`इंग्रजी वर्णमाला उलट्या क्रमाने (Z पासून A पर्यंत) लिहिली, तर ${k} वे अक्षर कोणते?`, `If the English alphabet is written backwards (Z to A), which is the ${ORD(k)} letter?`), chr(a), [a + 1, a - 1, k].filter(okL).map(chr),
      [`${LNG('उलट', 'backwards')} ${k} = ${LNG('सरळ', 'forward')} 27 − ${k} = ${a}`, `→ ${chr(a)}`, L2('⚡ उलट क्रमांक + सरळ क्रमांक = 27|⚡ backward place + forward place = 27')]); }, 2];

  /* ── 8. a6i_rel नातेसंबंध, दिशा व क्रमांक ── */
  const KIN = [['वडिलांचे वडील', "father's father", 'आजोबा', 'grandfather'], ['आईची आई', "mother's mother", 'आजी', 'grandmother'], ['वडिलांचा भाऊ', "father's brother", 'काका', 'uncle'],
    ['वडिलांची बहीण', "father's sister", 'आत्या', 'aunt'], ['आईचा भाऊ', "mother's brother", 'मामा', 'uncle'], ['आईची बहीण', "mother's sister", 'मावशी', 'aunt'], ['भावाचा मुलगा', "brother's son", 'पुतण्या', 'nephew'],
    ['बहिणीचा मुलगा', "sister's son", 'भाचा', 'nephew'], ['भावाची मुलगी', "brother's daughter", 'पुतणी', 'niece'], ['बहिणीची मुलगी', "sister's daughter", 'भाची', 'niece'], ['मुलाचा मुलगा', "son's son", 'नातू', 'grandson'],
    ['मुलीची मुलगी', "daughter's daughter", 'नात', 'granddaughter'], ['आईचा नवरा', "mother's husband", 'वडील', 'father'], ['वडिलांची पत्नी', "father's wife", 'आई', 'mother'], ['वडिलांच्या वडिलांचा मुलगा (वडील सोडून)', "father's father's other son", 'काका', 'uncle'],
    ['आईच्या भावाची पत्नी', "mother's brother's wife", 'मामी', 'aunt'], ['वडिलांच्या भावाची पत्नी', "father's brother's wife", 'काकू', 'aunt'], ['भावाची पत्नी', "brother's wife", 'वहिनी', 'sister-in-law'], ['आईच्या आईचा नवरा', "mother's mother's husband", 'आजोबा', 'grandfather']];
  const KIN_W = [['आजोबा', 'grandfather'], ['आजी', 'grandmother'], ['काका', 'uncle'], ['आत्या', 'aunt'], ['मामा', 'brother'], ['मावशी', 'sister'], ['पुतण्या', 'nephew'], ['भाचा', 'cousin'], ['पुतणी', 'niece'], ['भाची', 'son'], ['नातू', 'grandson'], ['नात', 'granddaughter'], ['वडील', 'father'], ['आई', 'mother'], ['मामी', 'daughter'], ['काकू', 'great-grandfather'], ['वहिनी', 'sister-in-law']];
  K.a6_relChain = ['नात्यांची साखळी (आईचा भाऊ = मामा …)|A chain of relations (mother\'s brother = uncle …)', (R) => {
    const k = R.pick(KIN), [p, en] = R.pick(NAMES), a = LNG(k[2], k[3]);
    return q4(R, QQ(`"${k[0]}" ही व्यक्ती ${p}ची कोण?`, `How is ${en}'s ${k[1]} related to ${en}?`), a, R.shuffle(KIN_W.map(w => LNG(w[0], w[1]))).filter(w => w !== a),
      [`${LNG(k[0], k[1])} = ${a}`, L2('⚡ साखळी उजवीकडून डावीकडे नाही, डावीकडून एक-एक पायरी उलगडा|⚡ open the chain one step at a time, from the left')]); }, 3];
  const POINT = [
    ["तो माझ्या वडिलांच्या एकुलत्या एक मुलाचा मुलगा आहे", "He is the son of my father's only son", 'm', 'मुलगा', 'son', 'वडिलांचा एकुलता एक मुलगा = बोलणारा स्वतः|my father\'s only son = the speaker himself'],
    ["ती माझ्या आईच्या एकुलत्या एक मुलीची मुलगी आहे", "She is the daughter of my mother's only daughter", 'f', 'मुलगी', 'daughter', 'आईची एकुलती एक मुलगी = बोलणारी स्वतः|my mother\'s only daughter = the speaker herself'],
    ["तो माझ्या आत्याचा मुलगा आहे", "He is the son of my father's sister", 'x', 'आतेभाऊ', 'cousin', 'वडिलांची बहीण = आत्या; तिचा मुलगा = आतेभाऊ|father\'s sister = aunt; her son = cousin'],
    ["ती माझ्या वडिलांच्या एकुलत्या एक मुलाची पत्नी आहे", "She is the wife of my father's only son", 'm', 'पत्नी', 'wife', 'वडिलांचा एकुलता एक मुलगा = बोलणारा स्वतः|my father\'s only son = the speaker himself'],
    ["ती माझ्या भावाच्या मुलाची आई आहे", "She is the mother of my brother's son", 'x', 'वहिनी', 'sister-in-law', 'भावाच्या मुलाची आई = भावाची पत्नी|my brother\'s son\'s mother = my brother\'s wife'],
    ["तो माझ्या मामाचा मुलगा आहे", "He is the son of my mother's brother", 'x', 'मामेभाऊ', 'cousin', 'आईचा भाऊ = मामा; त्याचा मुलगा = मामेभाऊ|mother\'s brother = uncle; his son = cousin'],
    ["ती माझ्या वडिलांच्या वडिलांची मुलगी आहे", "She is the daughter of my father's father", 'x', 'आत्या', 'aunt', 'वडिलांच्या वडिलांची मुलगी = वडिलांची बहीण|father\'s father\'s daughter = father\'s sister'],
    ["तो माझ्या आईच्या आईच्या एकुलत्या एक मुलाचा मुलगा आहे", "He is the son of my mother's mother's only son", 'x', 'मामेभाऊ', 'cousin', 'आईच्या आईचा एकुलता एक मुलगा = मामा|my mother\'s mother\'s only son = my mother\'s brother'],
  ];
  K.a6_pointRel = ['फोटो दाखवून सांगितलेले नाते|Relation told while pointing to a photo', (R) => {
    const p = R.pick(POINT), sp = p[2] === 'f' ? R.pick(FEM) : p[2] === 'm' ? R.pick(MALE) : R.pick(NAMES), a = LNG(p[3], p[4]), said = FEM.includes(sp) ? 'म्हणाली' : 'म्हणाला';
    const pool = LNG(['मुलगा', 'मुलगी', 'आतेभाऊ', 'पत्नी', 'वहिनी', 'मामेभाऊ', 'आत्या', 'भाऊ', 'बहीण', 'वडील', 'आई', 'काका'], ['son', 'daughter', 'cousin', 'wife', 'sister-in-law', 'aunt', 'brother', 'sister', 'father', 'mother', 'nephew', 'uncle']);
    return q4(R, QQ(`एका फोटोकडे बोट दाखवून ${nm(sp)} ${said}, "${p[0]}." तर फोटोतील व्यक्ती ${nm(sp)}ची कोण?`, `Pointing to a photo, ${nm(sp)} said, "${p[1]}." How is the person in the photo related to ${nm(sp)}?`), a, R.shuffle(pool).filter(w => w !== a),
      [L2(p[5]), `→ ${a}`, L2('⚡ "माझ्या …" पासून सुरू करून एक-एक नाते बदलत जा|⚡ start from "my …" and replace one relation at a time')]); }, 2];
  K.a6_sons = ['कुटुंबात किती मुले? (प्रत्येक मुलीला एक भाऊ …)|How many children? (each daughter has one brother …)', (R) => {
    const v = R.ri(0, 2), d = R.ri(2, 6), s = R.ri(2, 5), k = R.ri(1, 4);
    if (v === 0) return q4(R, QQ(`एका जोडप्याला ${d} मुली आहेत. प्रत्येक मुलीला एकच भाऊ आहे. तर त्या जोडप्याला एकूण किती मुले (मुले + मुली) आहेत?`, `A couple has ${d} daughters. Each daughter has only one brother. How many children does the couple have in all?`), String(d + 1), [2 * d, d, d + 2, 2 * d + 1].map(String),
      [LNG('सर्व मुलींचा भाऊ एकच आहे', 'all the daughters share the same one brother'), `${d} + 1 = ${d + 1}`, L2('⚡ "प्रत्येकाला एक भाऊ" = सर्वांचा मिळून एकच भाऊ|⚡ "each has one brother" = one brother for all')]);
    if (v === 1) return q4(R, QQ(`एका जोडप्याला ${s} मुलगे आहेत. प्रत्येक मुलाला ${k} बहिणी आहेत. तर एकूण मुले किती?`, `A couple has ${s} sons. Each son has ${k} sisters. How many children are there in all?`), String(s + k), [s * k, s * k + s, s + k + 1, s + 2 * k].filter((x, i, a) => x !== s + k && a.indexOf(x) === i).map(String),
      [LNG(`सर्व मुलग्यांच्या बहिणी त्याच ${k}`, `all the sons have the same ${k} sisters`), `${s} + ${k} = ${s + k}`, L2('⚡ बहिणी सर्व भावांसाठी सामाईक असतात|⚡ the sisters are common to all the brothers')]);
    const c = R.ri(2, 4);
    return q4(R, QQ(`आजोबांना ${s} मुलगे आहेत. प्रत्येक मुलाला ${c} मुले आहेत. तर आजोबांना एकूण किती नातवंडे आहेत?`, `A grandfather has ${s} sons. Each son has ${c} children. How many grandchildren does the grandfather have?`), String(s * c), [s + c, s * c + s, s * c - 1, s * c + 1].map(String),
      [`${s} × ${c} = ${s * c}`, L2('⚡ इथे मुले वेगवेगळी आहेत, म्हणून गुणाकार|⚡ here the children are different for each son, so multiply')]); }, 2];
  const DIR8 = [['उत्तर', 'North'], ['ईशान्य', 'North-East'], ['पूर्व', 'East'], ['आग्नेय', 'South-East'], ['दक्षिण', 'South'], ['नैर्ऋत्य', 'South-West'], ['पश्चिम', 'West'], ['वायव्य', 'North-West']];
  const dN = i => LNG(DIR8[((i % 8) + 8) % 8][0], DIR8[((i % 8) + 8) % 8][1]);
  const DAT = ['उत्तरेला', 'ईशान्येला', 'पूर्वेला', 'आग्नेयेला', 'दक्षिणेला', 'नैर्ऋत्येला', 'पश्चिमेला', 'वायव्येला'], dD = i => DAT[((i % 8) + 8) % 8];
  K.a6_dirTurn = ['वळणांनंतरची दिशा (उजवीकडे 90°, डावीकडे 45° …)|Direction after turns (right 90°, left 45° …)', (R) => {
    const st = R.ri(0, 7), n = R.ri(2, 3), turns = Array.from({ length: n }, () => [R.pick([1, -1]), R.pick([2, 2, 4, 1, 3])]); let d = st; turns.forEach(([s, k]) => { d += s * k; });
    const say = ([s, k]) => k === 4 ? LNG('मागे (180°)', 'back (180°)') : `${s > 0 ? LNG('उजवीकडे', 'right') : LNG('डावीकडे', 'left')} ${k * 45}°`;
    const [p, e] = R.pick(MALE);
    return q4(R, QQ(`${p} ${dN(st)} दिशेकडे तोंड करून उभा आहे. तो क्रमाने ${turns.map(say).join(', ')} वळला. आता त्याचे तोंड कोणत्या दिशेला आहे?`, `${e} is facing ${dN(st)}. He turns ${turns.map(say).join(', then ')}. Which direction is he facing now?`), dN(d), [d + 2, d - 2, d + 4, d + 1, d - 1].map(dN),
      [`${LNG('उजवीकडे = घड्याळाच्या दिशेने (+), डावीकडे (−)', 'right = clockwise (+), left = anticlockwise (−)')}`, `${LNG('एकूण', 'in all')} ${turns.reduce((a, [s, k]) => a + s * k * 45, 0)}° → ${dN(d)}`, L2('⚡ सर्व वळणे बेरीज करा: उजवे +, डावे −; 360° = पूर्ण फेरी|⚡ add all the turns: right +, left −; 360° is a full turn')]); }, 3];
  K.a6_dirFrom = ['चालल्यानंतर सुरुवातीपासून दिशा व अंतर|Direction and distance from the start after a walk', (R) => {
    for (let t = 0; t < 40; t++) { const n = R.ri(2, 4), legs = []; let x = 0, y = 0, h = R.pick([0, 2, 4, 6]); const nmz = R.pick(MALE);
      for (let i = 0; i < n; i++) { if (i) h += R.pick([2, -2]); const L = R.ri(2, 9); legs.push([h, L]); const a = (h % 8 + 8) % 8; x += a === 2 ? L : a === 6 ? -L : 0; y += a === 0 ? L : a === 4 ? -L : 0; }
      if (x === 0 && y === 0) continue; const ask = (x === 0 || y === 0) && R.r() < 0.5 ? 'dist' : 'dir';
      const dirOf = (x, y) => (x === 0 ? (y > 0 ? 0 : 4) : y === 0 ? (x > 0 ? 2 : 6) : x > 0 ? (y > 0 ? 1 : 3) : (y > 0 ? 7 : 5));
      const walk = legs.map(([h, L], i) => (i ? `${LNG('मग', 'then')} ` : '') + LNG(`${dN(h)} दिशेला ${L} किमी`, `${L} km towards the ${dN(h)}`)).join(', ');
      const a = ask === 'dist' ? LNG(`${Math.abs(x + y)} किमी`, `${Math.abs(x + y)} km`) : dN(dirOf(x, y));
      const wr = ask === 'dist' ? [legs.reduce((s, l) => s + l[1], 0), Math.abs(x + y) + 2, Math.abs(Math.abs(x + y) - 2) || 1, legs[0][1]].map(v => LNG(`${v} किमी`, `${v} km`)) : [dirOf(-x, -y), dirOf(x, y) + 2, dirOf(x, y) - 2, dirOf(y, x)].map(dN);
      return q4(R, QQ(`${nmz[0]} ${walk} चालला. तर तो सुरुवातीच्या जागेपासून ${ask === 'dist' ? 'किती अंतरावर आहे' : 'कोणत्या दिशेला आहे'}?`, `${nmz[1]} walks ${walk}. ${ask === 'dist' ? 'How far is he from the starting point' : 'In which direction is he from the starting point'}?`), a, take3(a, wr),
        [`${LNG('पूर्व-पश्चिम', 'east–west')}: ${x}, ${LNG('उत्तर-दक्षिण', 'north–south')}: ${y}`, `→ ${a}`, L2('⚡ कागदावर रेषा काढा: वर उत्तर, उजवीकडे पूर्व|⚡ draw it on paper: north up, east to the right')]); }
    return null; }, 2];
  K.a6_dirRename = ['दिशांची नावे बदलली तर (उत्तरला आग्नेय म्हटले …)|Renamed directions (north is called south-east …)', (R) => {
    const k = R.pick([1, 2, 3, 4, 5, 6, 7]), a0 = R.ri(0, 7), x = R.pick([...Array(8).keys()].filter(i => i !== a0 && (i - a0 + 8) % 8 !== 4));
    return q4(R, QQ(`जर ${dD(a0)} ${dN(a0 + k)}, ${dD(a0 + 4)} ${dN(a0 + 4 + k)} असे म्हटले आणि बाकी दिशांची नावेही त्याच प्रकारे बदलली, तर ${dD(x)} काय म्हणतील?`, `If ${dN(a0)} is called ${dN(a0 + k)}, ${dN(a0 + 4)} is called ${dN(a0 + 4 + k)}, and all other directions are renamed in the same way, what will ${dN(x)} be called?`), dN(x + k), [x - k, x + k + 4, x + k + 2, x].map(dN),
      [`${dN(a0)} → ${dN(a0 + k)}: ${LNG('घड्याळाच्या दिशेने', 'clockwise')} ${k * 45}°`, `${dN(x)} + ${k * 45}° = ${dN(x + k)}`, L2('⚡ कंपासचे चित्र काढा आणि सर्व दिशा तितक्याच फिरवा|⚡ draw a compass and turn every direction by the same amount')]); }, 2];
  K.a6_rankRow = ['रांगेतील क्रमांक (डावीकडून-उजवीकडून, जागा बदलली …)|Rank in a row (from the left and the right, after moving …)', (R) => {
    const v = R.ri(0, 3), [p, e] = R.pick(MALE), k = R.ri(5, 20), m = R.ri(5, 20);
    if (v === 0) return q4(R, QQ(`एका रांगेत ${p} डावीकडून ${k} वा आणि उजवीकडून ${m} वा आहे. रांगेत एकूण किती मुले आहेत?`, `In a row ${e} is ${ORD(k)} from the left and ${ORD(m)} from the right. How many children are there in the row?`), String(k + m - 1), [k + m, k + m + 1, k + m - 2].map(String), [`${k} + ${m} − 1 = ${k + m - 1}`, L2('⚡ दोन्ही टोकांकडून मोजताना तो स्वतः दोनदा मोजला जातो, म्हणून − 1|⚡ counted from both ends he is counted twice, so − 1')]);
    if (v === 1) { const n = k + m + R.ri(0, 8); return q4(R, QQ(`${n} मुलांच्या वर्गात गुणांनुसार ${p}चा क्रमांक वरून ${k} वा आहे. तर खालून त्याचा क्रमांक कितवा?`, `In a class of ${n}, ${e} is ${ORD(k)} from the top. What is the rank from the bottom?`), String(n - k + 1), [n - k, n - k + 2, n - k - 1].map(String), [`${n} − ${k} + 1 = ${n - k + 1}`, L2('⚡ दुसऱ्या टोकाकडून = एकूण − क्रमांक + 1|⚡ from the other end = total − rank + 1')]); }
    if (v === 2) { const dd = R.ri(2, 6); return q4(R, QQ(`एका रांगेत ${p} डावीकडून ${k} वा आहे. तो ${dd} जागा उजवीकडे सरकला, आणि आता उजवीकडून ${m} वा आहे. रांगेत एकूण किती मुले?`, `${e} is ${ORD(k)} from the left in a row. He moves ${dd} places to the right and is now ${ORD(m)} from the right. How many children are in the row?`), String(k + dd + m - 1), [k + m - 1, k + dd + m, k - dd + m - 1].map(String), [`${LNG('नवीन जागा डावीकडून', 'new place from the left')}: ${k} + ${dd} = ${k + dd}`, `${k + dd} + ${m} − 1 = ${k + dd + m - 1}`, L2('⚡ आधी नवीन जागा, मग दोन टोकांचा नियम|⚡ first the new place, then the two-ends rule')]); }
    const [q, f] = R.pick(FEM), nk = k + R.ri(3, 9);
    return q4(R, QQ(`एका रांगेत ${p} डावीकडून ${k} वा व ${q} उजवीकडून ${m} वी आहे. त्यांनी आपल्या जागांची अदलाबदल केली, आता ${p} डावीकडून ${nk} वा आहे. रांगेत किती मुले?`, `In a row ${e} is ${ORD(k)} from the left and ${f} is ${ORD(m)} from the right. They swap places and now ${e} is ${ORD(nk)} from the left. How many are in the row?`), String(nk + m - 1), [k + m - 1, nk + m, nk + k - 1].map(String),
      [`${LNG(`${p} ला ${q} ची जागा मिळाली: डावीकडून ${nk}, उजवीकडून ${m}`, `${e} now stands at ${f}'s place: ${nk} from the left, ${m} from the right`)}`, `${nk} + ${m} − 1 = ${nk + m - 1}`, L2('⚡ अदलाबदल झाल्यावर एकाच जागेचे दोन्ही टोकांचे क्रमांक मिळतात|⚡ after the swap one place has both its numbers')]); }, 3];
  K.a6_order5 = ['तुलना करून क्रम (उंच, मोठा, जास्त गुण)|Order from comparisons (taller, older, more marks)', (R) => {
    const P5 = R.shuffle(MALE).slice(0, R.pick([4, 5])), n = P5.length, adj = R.pick([['उंच', 'ठेंगणा', 'taller', 'shorter', 'सर्वांत उंच', 'the tallest', 'सर्वांत ठेंगणा', 'the shortest'], ['मोठा', 'लहान', 'older', 'younger', 'सर्वांत मोठा', 'the oldest', 'सर्वांत लहान', 'the youngest']]);
    const st = R.shuffle(P5.slice(1).map((z, i) => (R.r() < 0.5 ? LNG(`${P5[i][0]} ${z[0]}पेक्षा ${adj[0]} आहे`, `${P5[i][1]} is ${adj[2]} than ${z[1]}`) : LNG(`${z[0]} ${P5[i][0]}पेक्षा ${adj[1]} आहे`, `${z[1]} is ${adj[3]} than ${P5[i][1]}`))));
    const k = R.pick([0, n - 1, 1, Math.floor(n / 2)]), what = k === 0 ? LNG(adj[4], adj[5]) : k === n - 1 ? LNG(adj[6], adj[7]) : k === 1 ? LNG(`${adj[4]} नंतरचा (दुसरा)`, `second ${adj[2].replace('er', 'est')}`) : LNG('मधला', 'in the middle'); if (k === Math.floor(n / 2) && n % 2 === 0 && k !== 1) return null;
    return q4(R, QQ(`${st.join('. ')}. तर ${what} कोण?`, `${st.join('. ')}. Who is ${what}?`), nm(P5[k]), P5.filter((_, i) => i !== k).map(nm),
      [P5.map(nm).join(' > '), `→ ${nm(P5[k])}`, L2('⚡ प्रत्येक वाक्य "मोठा > लहान" अशा खुणेने लिहा आणि साखळी जोडा|⚡ write each sentence as "bigger > smaller" and join the chain')]); }, 2];

  /* ── 9. a6i_logic तर्क व समस्या निराकरण ── */
  const hm = m => { const h = Math.floor(m / 60), mm = m % 60, h12 = ((h + 11) % 12) + 1; return `${h12}:${String(mm).padStart(2, '0')}`; };
  const ampm = m => LNG(m < 12 * 60 ? 'सकाळी' : m < 17 * 60 ? 'दुपारी' : 'संध्याकाळी', '') ;
  const tm = m => (LI() ? `${hm(m)} ${m < 12 * 60 ? 'a.m.' : 'p.m.'}` : `${ampm(m)} ${hm(m)}`);
  K.a6_interval = ['ठरावीक वेळाने बस / घंटा (आता किती वाजले?)|A bus or bell every few minutes (what time is it now?)', (R) => { const q = interval0(R); if (q) q.q = q.q.replace(/([ap]).m../g, '$1.m.'); return q; }, 2];
  const interval0 = (R) => {
    const v = R.ri(0, 2), g = R.pick([15, 20, 25, 30, 40, 45]);
    if (v === 0) { const ago = R.ri(1, g / 5 - 1) * 5, next = R.ri(8 * 12, 11 * 12) * 5, now = next - g + ago;
      return q4(R, QQ(`एका थांब्यावरून दर ${g} मिनिटांनी एक बस सुटते. एक बस ${ago} मिनिटांपूर्वी सुटली आणि पुढची बस ${tm(next)} वाजता सुटेल. आता किती वाजले आहेत?`, `A bus leaves a stop every ${g} minutes. One bus left ${ago} minutes ago and the next one leaves at ${tm(next)}. What is the time now?`), tm(now), [now - ago, now + ago, next - ago, now + 5].filter(x => x !== now).map(tm),
        [`${LNG('मागची बस', 'last bus')} = ${tm(next)} − ${g} ${LNG('मि.', 'min')} = ${tm(next - g)}`, `${LNG('आता', 'now')} = ${tm(next - g)} + ${ago} = ${tm(now)}`, L2('⚡ आधी मागची बस कधी सुटली ते काढा|⚡ first find when the last bus left')]); }
    if (v === 1) { const first = R.ri(7 * 12, 9 * 12) * 5, k = R.ri(3, 7), a = first + (k - 1) * g;
      return q4(R, QQ(`शाळेची घंटा दर ${g} मिनिटांनी वाजते. पहिली घंटा ${tm(first)} वाजता वाजली. ${k} वी घंटा किती वाजता वाजेल?`, `A school bell rings every ${g} minutes. The first bell rang at ${tm(first)}; at what time will the ${ORD(k)} bell ring?`), tm(a), [first + k * g, a - g, a + 5, first + (k - 2) * g].filter(x => x !== a).map(tm),
        [`${k} ${LNG('व्या घंटेपर्यंत', 'bells mean')} ${k - 1} ${LNG('अंतरे', 'gaps')}`, `${tm(first)} + ${k - 1} × ${g} = ${tm(a)}`, L2('⚡ n घंटा = (n − 1) अंतरे|⚡ n bells = (n − 1) gaps')]); }
    const a = R.pick([12, 15, 18, 20]), b = R.pick([8, 10, 24, 30].filter(x => x !== a)), l = lcm(a, b), st = R.ri(7 * 12, 9 * 12) * 5;
    return q4(R, QQ(`दोन घंटा अनुक्रमे दर ${a} व ${b} मिनिटांनी वाजतात. त्या ${tm(st)} वाजता एकदम वाजल्या. पुन्हा एकदम किती वाजता वाजतील?`, `Two bells ring every ${a} and ${b} minutes. At ${tm(st)} they rang together. When will they ring together again?`), tm(st + l), [st + a * b, st + a + b, st + Math.max(a, b), st + l + 10].filter(x => x !== st + l).map(tm),
      [`${LNG('लसावि', 'LCM')} (${a}, ${b}) = ${l} ${LNG('मिनिटे', 'minutes')}`, `${tm(st)} + ${l} = ${tm(st + l)}`, L2('⚡ "पुन्हा एकदम" = लसावि|⚡ "together again" = LCM')]); };
  const ARS = [
    ['आपल्याला वीज आधी दिसते आणि गडगडाट नंतर ऐकू येतो.|We see lightning before we hear thunder.', 'प्रकाशाचा वेग ध्वनीच्या वेगापेक्षा खूप जास्त आहे.|Light travels much faster than sound.', 0],
    ['वनस्पतींना सूर्यप्रकाश लागतो.|Plants need sunlight.', 'वनस्पती सूर्यप्रकाशाच्या मदतीने आपले अन्न तयार करतात.|Plants make their food with the help of sunlight.', 0],
    ['हिवाळ्यात आपण लोकरीचे कपडे घालतो.|We wear woollen clothes in winter.', 'लोकर शरीराची उष्णता बाहेर जाऊ देत नाही.|Wool does not let the body heat escape.', 0],
    ['सूर्य पूर्वेला उगवतो.|The Sun rises in the east.', 'पृथ्वी सूर्याभोवती फिरते.|The Earth goes round the Sun.', 1],
    ['चंद्र रात्री चमकतो.|The Moon shines at night.', 'चंद्राला स्वतःचा प्रकाश असतो.|The Moon has its own light.', 2],
    ['निवडुंग वाळवंटात वाढतो.|Cactus grows in deserts.', 'निवडुंगाला खूप पाणी लागते.|Cactus needs a lot of water.', 2],
    ['दूध हा द्रव पदार्थ आहे.|Milk is a liquid.', 'दुधापासून दही बनते.|Curd is made from milk.', 1],
    ['आपण उकळलेले पाणी प्यावे.|We should drink boiled water.', 'उकळल्याने पाण्यातील जंतू मरतात.|Boiling kills the germs in water.', 0],
    ['सूर्य उत्तरेला मावळतो.|The Sun sets in the north.', 'पृथ्वी स्वतःभोवती फिरते.|The Earth spins on its axis.', 3],
    ['वटवाघूळ हा पक्षी आहे.|A bat is a bird.', 'वटवाघूळ उडू शकते.|A bat can fly.', 3],
    ['मुंबई ही भारताची राजधानी आहे.|Mumbai is the capital of India.', 'मुंबई हे मोठे शहर आहे.|Mumbai is a big city.', 3],
    ['आंबा हे फळ आहे.|Mango is a fruit.', 'भारतात आंब्याची झाडे वाढतात.|Mango trees grow in India.', 1],
    ['ऊन असलेल्या दिवशी ओले कपडे लवकर वाळतात.|Wet clothes dry faster on a sunny day.', 'उष्णतेमुळे पाण्याचे बाष्पीभवन लवकर होते.|Heat makes water evaporate faster.', 0],
    ['गांडुळाला शेतकऱ्याचा मित्र म्हणतात.|The earthworm is called the farmer\'s friend.', 'गांडूळ माती भुसभुशीत करते.|The earthworm makes the soil soft and loose.', 0],
    ['पेंग्विन उडू शकतात.|Penguins can fly.', 'पेंग्विन खूप थंड प्रदेशात राहतात.|Penguins live in very cold places.', 3],
    ['मध मधमाश्या तयार करतात.|Honey is made by bees.', 'मधमाश्या पोळ्यात राहतात.|Bees live in hives.', 1],
    ['वर फेकलेला चेंडू खाली येतो.|A ball thrown up comes down.', 'पृथ्वी प्रत्येक वस्तूला आपल्याकडे खेचते.|The Earth pulls everything towards itself.', 0],
    ['बर्फ पाण्यावर तरंगतो.|Ice floats on water.', 'बर्फ हा पाण्याचाच घन प्रकार आहे.|Ice is water in solid form.', 1],
    ['मासे पाण्यात राहतात.|Fish live in water.', 'मासे फुफ्फुसांनी श्वास घेतात.|Fish breathe with lungs.', 2],
    ['उन्हाळ्यात दिवस मोठा असतो.|Days are long in summer.', 'हिवाळ्यात रात्री लहान असतात.|Nights are short in winter.', 2],
  ];
  const AR_WHY = ['R मुळेच A घडते|A happens because of R', 'दोन्ही खरे, पण A चे कारण R नाही|both are true, but R is not why A happens', 'A खरे, R चूक|A is true, R is false', 'A चूक, R खरे|A is false, R is true'];
  K.a6_logicAR = ['रोजच्या जीवनातील विधान व कारण (A–R)|Everyday assertion and reason (A–R)', (R) => { const [a, r, k] = R.pick(ARS); return arQ(R, a, r, k, AR_WHY[k]); }, 2];
  K.a6_wordFrom = ['दिलेल्या शब्दातील अक्षरांपासून बनणारा / न बनणारा शब्द|Word that can / cannot be made from the letters of a word', (R) => {
    const BASES = 'EDUCATION TRIANGLE PAINTER CHAMPION STRANGER DAUGHTER BIRTHDAY HOSPITAL MOUNTAIN CARPENTER ELEPHANT BREAKFAST CHILDREN PLAYGROUND SANDWICH FRIENDSHIP TEACHER PRINCIPAL CREATURE GRANDSON'.split(' ');
    const cnt = w => { const m = {}; for (const c of w) m[c] = (m[c] || 0) + 1; return m; }, can = (b, w) => { const B = cnt(b), W = cnt(w); return Object.keys(W).every(c => (B[c] || 0) >= W[c]); };
    for (let t = 0; t < 30; t++) { const b = R.pick(BASES), all = [...new Set(WORDS_EN.map(w => w.toUpperCase()))].filter(w => w.length >= 3 && w !== b), yes = R.shuffle(all.filter(w => can(b, w))), no = R.shuffle(all.filter(w => !can(b, w) && [...w].filter(c => !b.includes(c)).length <= 1 && w.length >= 4));
      if (yes.length < 3 || no.length < 3) continue; const notQ = R.r() < 0.6, a = notQ ? no[0] : yes[0], wr = notQ ? yes.slice(0, 3) : no.slice(0, 3), miss = [...(notQ ? a : wr[0])].find(c => (cnt(notQ ? a : wr[0])[c] || 0) > (cnt(b)[c] || 0));
      return q4(R, notQ ? QQ(`${b} या शब्दातील अक्षरे वापरून (प्रत्येक अक्षर जितक्या वेळा आहे तितकेच) खालीलपैकी कोणता शब्द बनत नाही?`, `Which word can NOT be made from the letters of ${b} (each letter used only as many times as it is there)?`) : QQ(`${b} या शब्दातील अक्षरे वापरून खालीलपैकी कोणता शब्द बनतो?`, `Which word can be made from the letters of ${b}?`), a, wr,
        [notQ ? `${a}: ${LNG('यात', 'needs')} ${miss} ${LNG(`हवे, ते ${b} मध्ये पुरेसे नाही`, `which ${b} does not have enough of`)}` : `${a} ✓`, L2('⚡ पर्यायातील प्रत्येक अक्षर मूळ शब्दात खोडत जा|⚡ strike each letter of the option off the given word')]); }
    return null; }, 2];
  K.a6_threeStmt = ['पहिली दोन विधाने खरी असतील तर तिसरे: खरे / खोटे / सांगता येत नाही|If the first two statements are true, the third is: true / false / uncertain', (R) => {
    const [A, B, C] = R.shuffle(MALE).slice(0, 3), adj = R.pick([['मोठा', 'older'], ['उंच', 'taller'], ['वेगवान', 'faster']]), v = R.ri(0, 2), S = (x, y) => LNG(`${x[0]} ${y[0]}पेक्षा ${adj[0]} आहे`, `${x[1]} is ${adj[1]} than ${y[1]}`);
    const opts = LNG(['खरे', 'खोटे', 'सांगता येत नाही', 'अर्धवट खरे'], ['True', 'False', 'Uncertain', 'Partly true']);
    let s1, s2, s3, k;
    if (v === 0) { s1 = S(A, B); s2 = S(B, C); s3 = R.r() < 0.5 ? S(A, C) : S(C, A); k = s3 === S(A, C) ? 0 : 1; }
    else { s1 = S(B, A); s2 = S(B, C); s3 = R.r() < 0.5 ? S(A, C) : S(C, A); k = 2; }
    return q4(R, QQ(`विधान 1: ${s1}.\nविधान 2: ${s2}.\nपहिली दोन विधाने खरी असतील तर विधान 3: "${s3}" हे —`, `Statement 1: ${s1}.\nStatement 2: ${s2}.\nIf the first two are true, statement 3: "${s3}" is —`), opts[k], [], [k === 2 ? LNG(`${B[0]} दोघांपेक्षा ${adj[0]}; पण ${A[0]} व ${C[0]} यांची तुलना दिलेली नाही`, `${B[1]} is ${adj[1]} than both, but ${A[1]} and ${C[1]} are not compared`) : `${nm(A)} > ${nm(B)} > ${nm(C)}`, L2('⚡ विधाने "> " खुणेने साखळीत लिहा; साखळी तुटली तर "सांगता येत नाही"|⚡ write the statements as a chain with ">"; a broken chain means "uncertain"')], { keep: opts }); }, 2];
  const WD = [['रविवार', 'Sunday'], ['सोमवार', 'Monday'], ['मंगळवार', 'Tuesday'], ['बुधवार', 'Wednesday'], ['गुरुवार', 'Thursday'], ['शुक्रवार', 'Friday'], ['शनिवार', 'Saturday']], wd = i => LNG(WD[((i % 7) + 7) % 7][0], WD[((i % 7) + 7) % 7][1]);
  K.a6_calDay = ['आठवड्याचे वार (आजपासून 45 दिवसांनी …)|Days of the week (45 days from today …)', (R) => {
    const v = R.ri(0, 2), d = R.ri(0, 6);
    if (v === 0) { const n = R.ri(10, 100), a = d + n;
      return q4(R, QQ(`आज ${wd(d)} आहे. आजपासून ${n} दिवसांनी कोणता वार असेल?`, `Today is ${wd(d)}. What day will it be ${n} days from today?`), wd(a), [a + 1, a - 1, a + 2, d + n % 7 + 3].map(wd),
        [`${n} ÷ 7 → ${LNG('बाकी', 'remainder')} ${n % 7}`, `${wd(d)} + ${n % 7} = ${wd(a)}`, L2('⚡ 7 दिवसांनी तोच वार येतो — फक्त 7 ने भागून उरलेली बाकी मोजा|⚡ every 7 days the same day comes back — count only the remainder after dividing by 7')]); }
    if (v === 1) { const n = R.ri(8, 60), a = d - n;
      return q4(R, QQ(`आज ${wd(d)} आहे. ${n} दिवसांपूर्वी कोणता वार होता?`, `Today is ${wd(d)}. What day was it ${n} days ago?`), wd(a), [a + 1, a - 1, d + n, a + 2].map(wd), [`${n} ÷ 7 → ${LNG('बाकी', 'remainder')} ${n % 7}`, `${wd(d)} − ${n % 7} = ${wd(a)}`, L2('⚡ मागे जाताना बाकी वजा करा|⚡ going back, subtract the remainder')]); }
    const DW = [[2, 'उद्यानंतरचा दिवस', 'the day after tomorrow'], [1, 'उद्या', 'tomorrow'], [-1, 'काल', 'yesterday'], [-2, 'कालच्या आधीचा दिवस', 'the day before yesterday']];
    const T = R.pick(DW.slice(0, 3)), U = R.pick(DW.filter(u => u[0] !== T[0])), a = d - T[0] + U[0], be = (x, past) => LNG(past ? 'होता' : 'असेल', past ? 'was' : 'is');
    return q4(R, QQ(`${T[1]} ${wd(d)} ${be(0, T[0] < 0)}, तर ${U[1]} कोणता वार ${U[0] < 0 ? 'होता' : 'असेल'}?`, `If ${T[2]} ${be(0, T[0] < 0)} ${wd(d)}, what day ${U[0] < 0 ? 'was' : 'will'} ${U[2]}${U[0] < 0 ? '' : ' be'}?`), wd(a), [a + 1, a - 1, d, a + 2].map(wd),
      [`${LNG('आज', 'today')} = ${wd(d - T[0])}`, `${LNG(U[1], U[2])} = ${wd(a)}`, L2('⚡ आधी "आज" कोणता वार ते काढा|⚡ first find what day today is')]); }, 2];
  K.a6_alphaCount = ['शब्दातील अक्षरे वर्णमालेनुसार लावा (कितवे अक्षर / किती आधी)|Letters of a word in alphabetical order (which place / how many before)', (R) => {
    const w = R.pick(WORDS_EN.filter(x => x.length >= 5 && distinct(x))).toUpperCase(), s = [...w].sort(), k = R.ri(1, s.length - 2);
    if (R.r() < 0.5) return q4(R, QQ(`${w} या शब्दातील अक्षरे वर्णमालेच्या क्रमाने लावली तर ${k + 1} वे अक्षर कोणते?`, `If the letters of ${w} are arranged in alphabetical order, which letter comes ${ORD(k + 1)}?`), s[k], s.filter((_, i) => i !== k),
      [s.join(' '), `${k + 1} → ${s[k]}`, L2('⚡ A पासून पुढे शब्दात असलेली अक्षरे क्रमाने खोडा|⚡ go from A onwards and tick the letters that are in the word')]);
    return q4(R, QQ(`${w} या शब्दातील अक्षरे वर्णमालेच्या क्रमाने लावली तर ${s[k]} च्या आधी किती अक्षरे येतील?`, `If the letters of ${w} are arranged in alphabetical order, how many letters come before ${s[k]}?`), String(k), [k + 1, k - 1, k + 2, s.length - k - 1].filter(x => x >= 0 && x !== k).map(String),
      [s.join(' '), `${s[k]} ${LNG('च्या आधी', 'has before it')} ${k}`, L2('⚡ क्रमाने लिहून मोजा|⚡ write them in order and count')]); }, 1];


  /* ── own figures of the Intelligence lessons (J5). Every picture carries its drawing data, and aissee-gate measures the
     answer back from it: angles of the turning arrow / sector, counts of sides, dots and sticks, the 3 × 3 grid's shapes,
     the numbers in the number figures (rule found from the full figures, then the "?"), cells of the mirrored figure, the
     hidden figure's segments, all the triangles / squares of a line figure, the faces of the dice, the Venn circles, the
     shaded parts, the holes of the folded paper. No figure is copied from a paper. ── */
  const FLAB = 'ABCDEFGHJKLMNPQRSTUVWXYZ'.split('');
  const labs = (R, n) => R.shuffle(FLAB).slice(0, n);
  const ofq = (q, map) => { if (!q) return q; q.ofig = {}; for (const k of OPT) { const s = map[q.options[k]]; if (!s) return null; q.ofig[k] = s; } return q; };
  const OSVG = (body, data = '') => SVG(84, 84, `<rect x="2" y="2" width="80" height="80" fill="none" stroke="#999" stroke-width="1"/>${body}`, data);
  const P2 = n => +(+n).toFixed(2);
  const rad = d => d * Math.PI / 180;
  const at = (cx, cy, r, deg) => [P2(cx + r * Math.cos(rad(deg))), P2(cy - r * Math.sin(rad(deg)))];
  // a motif turned by `deg` (0 = pointing right, counter-clockwise): arrow | sector | flag (all carry .arw or .sec)
  const motif = (kind, cx, cy, deg, r = 28) => {
    if (kind === 'arrow') { const [x, y] = at(cx, cy, r, deg), [a1, b1] = at(x, y, 9, deg + 150), [a2, b2] = at(x, y, 9, deg - 150);
      return `<circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="none" stroke="#bbb"/><line class="arw" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#111" stroke-width="3"/><polygon points="${x},${y} ${a1},${b1} ${a2},${b2}" fill="#111"/>`; }
    if (kind === 'sector') { const [x1, y1] = at(cx, cy, r, deg - 22.5), [x2, y2] = at(cx, cy, r, deg + 22.5);
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="2"/><path class="sec" d="M${cx},${cy} L${x1},${y1} A${r},${r} 0 0 0 ${x2},${y2} Z" fill="#f59e0b" stroke="#111"/>`; }
    const [x, y] = at(cx, cy, r, deg), [fx, fy] = at(cx + (x - cx) * 0.55, cy + (y - cy) * 0.55, 13, deg + 90), [gx, gy] = at(x, y, 0.1, deg);
    return `<rect x="${cx - r - 2}" y="${cy - r - 2}" width="${2 * r + 4}" height="${2 * r + 4}" fill="none" stroke="#bbb"/><line class="arw" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#111" stroke-width="3"/><polygon points="${P2(cx + (x - cx) * 0.55)},${P2(cy + (y - cy) * 0.55)} ${fx},${fy} ${gx},${gy}" fill="#2563eb" stroke="#111"/><circle cx="${cx}" cy="${cy}" r="3" fill="#111"/>`;
  };
  const MOT_N = { arrow: ['बाण', 'arrow'], sector: ['रंगवलेला भाग', 'shaded part'], flag: ['झेंडा', 'flag'] };
  const norm = d => ((d % 360) + 360) % 360;
  const pan = (i, x, body, lab) => `<g class="pan" data-i="${i}" data-cx="${x}" data-cy="48">${body}</g>` + (lab ? TXF(x, 104, lab, 'font-size="13" font-weight="700"') : '');
  const angWord = d => { d = norm(d); return d === 0 ? LNG('न फिरता', 'not turned') : d === 180 ? LNG('180° फिरले', 'turned 180°') : d <= 180 ? LNG(`घड्याळाच्या उलट दिशेने ${d}°`, `${d}° anticlockwise`) : LNG(`घड्याळाच्या दिशेने ${360 - d}°`, `${360 - d}° clockwise`); };

  /* ── 10. a6i_figAn आकृती सहसंबंध, मालिका व जाळी ── */
  K.a6_rotAn = ['आकृती सहसंबंध: फिरणारा बाण / झेंडा / भाग (आकृती)|Figure analogy: a turning arrow, flag or shaded part (figure)', (R) => {
    const kind = R.pick(['arrow', 'sector', 'flag']), dl = R.pick([45, 90, 135, 180, -45, -90, -135]), t1 = R.ri(0, 7) * 45, t3 = R.pick([...Array(8).keys()].map(i => i * 45).filter(t => t !== t1 && norm(t - t1) !== 180)), ans = norm(t3 + dl);
    const cand = [...new Set([ans, norm(t3 - dl), norm(ans + 90), norm(ans + 180), norm(t3), norm(ans - 45)])].filter((x, i) => i === 0 || x !== ans).slice(0, 4); if (cand.length < 4) return null;
    const [l1, l2, l3] = labs(R, 3), fig = SVG(340, 112, pan(0, 46, motif(kind, 46, 48, t1), l1) + pan(1, 126, motif(kind, 126, 48, t1 + dl), l2) + TXF(170, 54, '::', 'font-size="22" font-weight="700"') + pan(2, 214, motif(kind, 214, 48, t3), l3) + TXF(294, 58, '?', 'font-size="34" font-weight="700"') + TXF(86, 54, ':', 'font-size="22" font-weight="700"') + TXF(254, 54, ':', 'font-size="22" font-weight="700"'), ' data-ask="rotAn"');
    const map = {}, txt = cand.map(d => { const t = `${L2(MOT_N[kind].join('|'))} ${norm(d)}°`; map[t] = OSVG(`<g class="pan" data-cx="42" data-cy="42">${motif(kind, 42, 42, d, 26)}</g>`, ' data-ask="rotAn"'); return t; });
    return ofq(q4(R, QQ(`आकृती ${l1} : आकृती ${l2} :: आकृती ${l3} : ? — ${l1} पासून ${l2} जसा ${MOT_N[kind][0]} फिरला, तसाच ${l3} फिरवा. उत्तर-आकृती निवडा.`, `Figure ${l1} : figure ${l2} :: figure ${l3} : ? — turn ${l3} the way the ${MOT_N[kind][1]} turned from ${l1} to ${l2}. Choose the answer figure.`), txt[0], txt.slice(1),
      [`${l1} → ${l2}: ${angWord(dl)}`, `${l3} ${LNG('ला तितकेच फिरवा', 'turned the same way')} → ${norm(ans)}°`, L2('⚡ एका टोकावर लक्ष ठेवा: ते घड्याळाच्या दिशेने की उलट, किती पायऱ्या (45° = एक पायरी) फिरले?|⚡ watch one tip: clockwise or anticlockwise, and how many 45° steps?')], { fig }), map); }, 3];
  const POLY = (n, cx, cy, r) => (n === 1 ? `<circle class="sd" data-n="0" cx="${cx}" cy="${cy}" r="${r * 0.8}" fill="#fff" stroke="#111" stroke-width="2"/>` : `<polygon class="sd" points="${Array.from({ length: n }, (_, i) => at(cx, cy, r, 90 + i * 360 / n).join(',')).join(' ')}" fill="#fff" stroke="#111" stroke-width="2"/>`);
  const DOTS = (k, cx, cy) => Array.from({ length: k }, (_, i) => { const c = Math.min(k, 3), x = cx - (c - 1) * 6 + (i % 3) * 12, y = cy - (Math.ceil(k / 3) - 1) * 6 + Math.floor(i / 3) * 12; return `<circle class="dt" cx="${x}" cy="${y}" r="3.5" fill="#111"/>`; }).join('');
  K.a6_sideAn = ['आकृती सहसंबंध: बाजू / ठिपके वाढतात (आकृती)|Figure analogy: sides or dots go up (figure)', (R) => {
    const by = R.pick(['sides', 'dots']), k = R.pick([1, 2, -1, 1]), n1 = R.ri(3, 6), n3 = R.pick([3, 4, 5, 6].filter(x => x !== n1)), a = n3 + k; if (a < 3 || a > 8 || n1 + k < 3 || n1 + k > 8) return null;
    const shp = R.ri(3, 6), draw = (n, cx, cy) => (by === 'sides' ? POLY(n, cx, cy, 30) : POLY(shp, cx, cy, 33) + DOTS(n, cx, cy + 2));
    const cand = [...new Set([a, a + 1, a - 1, n3, a + 2])].filter(x => x >= 3 && x <= 8).slice(0, 4); if (cand.length < 4) return null;
    const [l1, l2, l3] = labs(R, 3), fig = SVG(340, 112, pan(0, 46, draw(n1, 46, 48), l1) + TXF(86, 54, ':', 'font-size="22" font-weight="700"') + pan(1, 126, draw(n1 + k, 126, 48), l2) + TXF(170, 54, '::', 'font-size="22" font-weight="700"') + pan(2, 214, draw(n3, 214, 48), l3) + TXF(254, 54, ':', 'font-size="22" font-weight="700"') + TXF(294, 58, '?', 'font-size="34" font-weight="700"'), ` data-ask="cntAn" data-by="${by}"`);
    const map = {}, txt = cand.map(n => { const t = by === 'sides' ? LNG(`${n} बाजूंची आकृती`, `a shape with ${n} sides`) : LNG(`${n} ठिपके`, `${n} dots`); map[t] = OSVG(`<g class="pan">${by === 'sides' ? POLY(n, 42, 42, 30) : POLY(shp, 42, 42, 33) + DOTS(n, 42, 44)}</g>`, ` data-ask="cntAn" data-by="${by}"`); return t; });
    return ofq(q4(R, QQ(`आकृती ${l1} : आकृती ${l2} :: आकृती ${l3} : ? — योग्य उत्तर-आकृती निवडा.`, `Figure ${l1} : figure ${l2} :: figure ${l3} : ? — choose the right answer figure.`), txt[0], txt.slice(1),
      [`${l1} → ${l2}: ${by === 'sides' ? LNG('बाजू', 'sides') : LNG('ठिपके', 'dots')} ${k > 0 ? '+' : ''}${k}`, `${l3}: ${n3} → ${a}`, L2('⚡ आकृतीतील एकच गोष्ट बदलते: बाजू, ठिपके, रंग की दिशा — ती आधी शोधा|⚡ only one thing changes: sides, dots, shading or direction — find it first')], { fig }), map); }, 2];
  K.a6_figSer = ['आकृती मालिका: पुढची आकृती (फिरणारा बाण, सरकणारा ठिपका, वाढणाऱ्या रेषा)|Figure series: the next figure (turning arrow, moving dot, growing lines)', (R) => {
    const v = R.pick(['rot', 'rot', 'dot', 'cnt']), L4 = labs(R, 4), map = {}; let fig, txt, steps;
    if (v === 'cnt') { const s0 = R.ri(1, 3), d = R.pick([1, 1, 2]), a = s0 + 4 * d, shp = R.ri(3, 6);
      const lines = n => Array.from({ length: n }, (_, i) => { const y1 = -20 + Math.floor(i / 5) * 22; return `<line class="ln" x1="${-22 + (i % 5) * 11}" y1="${y1}" x2="${-22 + (i % 5) * 11}" y2="${y1 + 18}" stroke="#111" stroke-width="2.4"/>`; }).join('');
      const one = (n, cx) => `<g transform="translate(${cx},40)">${lines(n)}</g>`;
      fig = SVG(340, 112, [0, 1, 2, 3].map(i => pan(i, 38 + i * 76, one(s0 + i * d, 38 + i * 76), L4[i])).join('') + TXF(322, 58, '?', 'font-size="30" font-weight="700"'), ' data-ask="serCnt"');
      if (a > 10) return null; const cand = [...new Set([a, a + 1, a - 1, a + d + 1, a - d])].filter(x => x > 0 && x <= 12).slice(0, 4); if (cand.length < 4) return null;
      txt = cand.map(n => { const t = LNG(`${n} रेषा`, `${n} lines`); map[t] = OSVG(`<g class="pan"><g transform="translate(42,30)">${lines(n)}</g></g>`, ' data-ask="serCnt"'); return t; });
      steps = [`${LNG('रेषा', 'lines')}: ${[0, 1, 2, 3].map(i => s0 + i * d).join(', ')} → ${a}`, L2('⚡ प्रत्येक आकृतीत काय वाढते ते मोजा|⚡ count what grows in each figure')]; void shp;
    } else { const kind = v === 'dot' ? 'dot' : R.pick(['arrow', 'flag']), dl = R.pick([45, 90, -45, -90, 135]), t0 = R.ri(0, 7) * 45, a = norm(t0 + 4 * dl);
      const draw = (deg, cx, cy, r) => (kind === 'dot' ? `<rect x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" fill="#fff" stroke="#111" stroke-width="2"/>` + (() => { const p = Math.round(norm(deg) / 45), sq = [[1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1], [0, 1], [1, 1]][p]; return `<circle class="mk" cx="${P2(cx + sq[0] * (r - 6))}" cy="${P2(cy + sq[1] * (r - 6))}" r="6" fill="#dc2626"/>`; })() : motif(kind, cx, cy, deg, r));
      fig = SVG(340, 112, [0, 1, 2, 3].map(i => pan(i, 38 + i * 76, draw(t0 + i * dl, 38 + i * 76, 48, 26), L4[i])).join('') + TXF(322, 58, '?', 'font-size="30" font-weight="700"'), ' data-ask="serRot"');
      const cand = [...new Set([a, norm(a + dl), norm(a - dl), norm(a + 180), norm(t0 + 3 * dl)])].filter((x, i) => i === 0 || x !== a).slice(0, 4); if (cand.length < 4) return null;
      txt = cand.map(d => { const t = `${kind === 'dot' ? LNG('ठिपका', 'dot') : L2(MOT_N[kind].join('|'))} ${d}°`; map[t] = OSVG(`<g class="pan" data-cx="42" data-cy="42">${draw(d, 42, 42, 26)}</g>`, ' data-ask="serRot"'); return t; });
      steps = [`${LNG('प्रत्येक पायरी', 'each step')}: ${angWord(dl)}`, `${L4[3]} → ? : ${angWord(dl)}`, L2('⚡ पहिल्या दोन आकृत्यांतील बदल शोधा आणि तो पुढच्या आकृत्यांत तपासा|⚡ find the change from the first figure to the second and test it on the rest')]; }
    return ofq(q4(R, QQ(`आकृत्या ${L4.join(', ')} एका क्रमाने बदलतात. त्याच क्रमाने पुढची (?) आकृती कोणती?`, `Figures ${L4.join(', ')} change in an order. Which figure comes next (?) in the same order?`), txt[0], txt.slice(1), steps, { fig }), map); }, 3];
  const G3 = { ci: (x, y) => `<circle class="f" cx="${x}" cy="${y}" r="6" fill="#111"/>`, sq: (x, y) => `<rect class="f" x="${x - 6}" y="${y - 6}" width="12" height="12" fill="#111"/>`, tr: (x, y) => `<polygon class="f" points="${x},${y - 7} ${x + 7},${y + 6} ${x - 7},${y + 6}" fill="#111"/>` };
  const G3N = { ci: ['वर्तुळ', 'circle'], sq: ['चौरस', 'square'], tr: ['त्रिकोण', 'triangle'] };
  const g3cell = (s, n, cx, cy) => Array.from({ length: n }, (_, i) => G3[s](cx - (n - 1) * 9 + i * 18, cy)).join('');
  K.a6_grid3 = ['3 × 3 आकृती जाळी: रिकामी जागा भरा (आकृती)|3 × 3 figure grid: fill the empty box (figure)', (R) => {
    const SH = R.shuffle(['ci', 'sq', 'tr']), CN = R.shuffle([1, 2, 3]), mr = R.ri(0, 2), mc = R.ri(0, 2), cell = (r, c) => [SH[(r + c) % 3], CN[(r + 2 * c) % 3]];
    let b = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const x = 95 + c * 60, y = 8 + r * 50; b += `<rect x="${x}" y="${y}" width="60" height="50" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
      b += r === mr && c === mc ? `<g class="cell" data-r="${r}" data-c="${c}" data-miss="1">${TXF(x + 30, y + 34, '?', 'font-size="26" font-weight="700"')}</g>` : `<g class="cell" data-r="${r}" data-c="${c}">${g3cell(...cell(r, c), x + 30, y + 25)}</g>`; }
    const [s, n] = cell(mr, mc), so = SH.find(z => z !== s), no = CN.find(z => z !== n), cand = [[s, n], [s, no], [so, n], [so, no]];
    const tag = R.pick(FLAB), fig = SVG(340, 160, b + TXF(50, 86, `${LNG('जाळी', 'grid')} ${tag}`, 'font-size="13" font-weight="700"'), ' data-ask="grid3"');
    const map = {}, txt = cand.map(([z, k]) => { const t = LNG(`${k} ${G3N[z][0]}`, `${k} ${G3N[z][1]}${k > 1 ? 's' : ''}`); map[t] = OSVG(`<g class="cell" data-ans="1">${g3cell(z, k, 42, 42)}</g>`, ' data-ask="grid3"'); return t; });
    return ofq(q4(R, QQ(`(ओळ ${mr + 1}, स्तंभ ${mc + 1} रिकामा) जाळी ${tag} मधील प्रत्येक ओळीत व स्तंभात प्रत्येक आकार एकदाच आणि प्रत्येक संख्या (1, 2, 3) एकदाच आहे. "?" च्या जागी कोणती आकृती येईल?`, `(row ${mr + 1}, column ${mc + 1} is empty) In grid ${tag}, every row and every column has each shape once and each number (1, 2, 3) once. Which figure goes in place of "?"?`), txt[0], txt.slice(1),
      [`${LNG('ओळ', 'row')} ${mr + 1}: ${LNG('उरलेला आकार', 'missing shape')} = ${LNG(G3N[s][0], G3N[s][1])}`, `${LNG('उरलेली संख्या', 'missing number')} = ${n}`, L2('⚡ ओळीत कोणता आकार व कोणती संख्या नाही ते पाहा; स्तंभाने खात्री करा|⚡ see which shape and which number the row lacks; check with the column')], { fig }), map); }, 2];
  // growing patterns: stage n has f(n) dots (drawn), the answer for stage k is measured by fitting the drawn stages
  const GROW = [['line', n => 2 * n + 1, (n, ox, oy) => { const p = []; for (let i = 0; i < 2 * n + 1; i++) p.push([ox + (i % 7) * 9, oy + Math.floor(i / 7) * 9]); return p; }, 'रांग|row'],
    ['tri', n => n * (n + 1) / 2, (n, ox, oy) => { const p = []; for (let r = 0; r < n; r++) for (let c = 0; c <= r; c++) p.push([ox + (n - r) * 4.5 + c * 9, oy + r * 9]); return p; }, 'त्रिकोण|triangle'],
    ['sq', n => n * n, (n, ox, oy) => { const p = []; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) p.push([ox + c * 9, oy + r * 9]); return p; }, 'चौरस|square'],
    ['L', n => 2 * n - 1, (n, ox, oy) => { const p = []; for (let i = 0; i < n; i++) p.push([ox, oy + i * 8]); for (let i = 1; i < n; i++) p.push([ox + i * 8, oy + (n - 1) * 8]); return p; }, 'L आकार|L shape'],
    ['rect', n => n * (n + 1), (n, ox, oy) => { const p = []; for (let r = 0; r < n; r++) for (let c = 0; c <= n; c++) p.push([ox + c * 8, oy + r * 8]); return p; }, 'आयत|rectangle'],
    ['plus', n => 4 * n + 1, (n, ox, oy) => { const p = [[ox, oy]]; for (let i = 1; i <= n; i++) p.push([ox + i * 7, oy], [ox - i * 7, oy], [ox, oy + i * 7], [ox, oy - i * 7]); return p; }, 'अधिक चिन्ह|plus']];
  K.a6_starCount = ['वाढणारा आकृतिबंध: n व्या आकृतीत किती ठिपके? (आकृती)|Growing pattern: how many dots in figure n? (figure)', (R) => {
    const g = R.pick(GROW), k = R.ri(5, g[0] === 'sq' || g[0] === 'rect' ? 9 : 12), a = g[1](k), cen = { line: [10, 30], tri: [12, 14], sq: [14, 14], L: [16, 12], rect: [12, 16], plus: [44, 52] }[g[0]];
    const stages = [1, 2, 3].map(n => `<g class="stage" data-n="${n}">${g[2](n, 20 + (n - 1) * 110 + cen[0], cen[1]).map(([x, y]) => `<circle class="dt" cx="${P2(x)}" cy="${P2(y)}" r="3" fill="#111"/>`).join('')}</g>` + TXF(55 + (n - 1) * 110, 112, LNG(`आकृती ${n}`, `figure ${n}`), 'font-size="12" font-weight="700"')).join('');
    const fig = SVG(340, 120, stages, ` data-ask="grow" data-k="${k}"`), d = g[1](3) - g[1](2);
    return q4(R, QQ(`आकृती 1, 2, 3 मध्ये ठिपक्यांचा ${g[3].split('|')[0]} वाढत जातो. याच नियमाने आकृती ${k} मध्ये किती ठिपके असतील?`, `In figures 1, 2, 3 a ${g[3].split('|')[1]} of dots grows. By the same rule, how many dots will figure ${k} have?`), String(a), take3(a, [g[1](3) + (k - 3) * d, a + 1, a - k, g[1](k - 1), g[1](k + 1), 3 * k]).slice(0, 5),
      [`${LNG('ठिपके', 'dots')}: ${[1, 2, 3].map(g[1]).join(', ')}`, `${LNG('आकृती', 'figure')} ${k} → ${a}`, L2('⚡ फरक मोजा: फरक सारखा तर बेरीज-मालिका; फरक वाढत असेल तर वर्ग / त्रिकोणी संख्या|⚡ count the gaps: the same gap means add each time; growing gaps mean squares or triangle numbers')], { fig }); }, 2];

  /* ── 6. a6i_math: number figures (triangles, quarters, trees, wheel, 3 × 3 table) ── */
  // rules of three inputs (a top, b left, c right) and of two (l, r); aissee-gate holds its own copy and checks that only one rule fits
  const NR3 = [['a+b+c', (a, b, c) => a + b + c], ['a*b+c', (a, b, c) => a * b + c], ['a*b-c', (a, b, c) => a * b - c], ['(a+b)*c', (a, b, c) => (a + b) * c], ['a*b*c', (a, b, c) => a * b * c], ['(b+c)*a', (a, b, c) => (b + c) * a], ['b*c-a', (a, b, c) => b * c - a], ['a+b*c', (a, b, c) => a + b * c]];
  const NR2 = [['l+r', (l, r) => l + r], ['l*r', (l, r) => l * r], ['l*r+1', (l, r) => l * r + 1], ['(l+r)*2', (l, r) => (l + r) * 2], ['l*l+r', (l, r) => l * l + r], ['l*r-l', (l, r) => l * r - l], ['l*l+r*r', (l, r) => l * l + r * r]];
  const NRS = { a: ['वरची संख्या', 'the top number'], b: ['डावी संख्या', 'the left number'], c: ['उजवी संख्या', 'the right number'], l: ['डावी', 'left'], r: ['उजवी', 'right'] };
  const NT = (x, y, v, p) => `<text class="n" data-p="${p}" x="${x}" y="${y}" font-family="Arial, sans-serif" font-size="15" font-weight="700" text-anchor="middle">${v}</text>`;
  K.a6_numTree = ['आकृतीतील अंक-कोडे: त्रिकोण, वर्तुळाचे भाग, झाड, चाक (आकृती)|Number puzzle in a figure: triangles, circle quarters, trees, a wheel (figure)', (R) => {
    const type = R.pick(['tri', 'quad', 'tree', 'wheel', 'tri']);
    if (type === 'wheel') { const op = R.pick(['sum', 'prod']), C = op === 'sum' ? R.ri(15, 40) : R.pick([24, 36, 48, 60, 72]), ps = [];
      const divs = []; for (let i = 2; i < C; i++) if (C % i === 0 && i * i <= C) divs.push(i); if (op === 'prod' && divs.length < 4) return null;
      const used = new Set(); for (let t = 0; ps.length < 4 && t < 50; t++) { const x = op === 'sum' ? R.ri(1, C - 1) : R.pick(divs), y = op === 'sum' ? C - x : C / x; if (used.has(x) || used.has(y)) continue; used.add(x); used.add(y); ps.push([x, y]); }
      if (ps.length < 4) return null; const miss = R.ri(0, 7), vals = Array(8); ps.forEach(([x, y], i) => { vals[i] = x; vals[i + 4] = y; });
      let b = `<circle cx="170" cy="100" r="88" fill="#fff" stroke="#111" stroke-width="2"/><circle cx="170" cy="100" r="26" fill="#fef3c7" stroke="#111" stroke-width="2"/>`;
      for (let i = 0; i < 8; i++) { const [x1, y1] = at(170, 100, 26, 22.5 + i * 45), [x2, y2] = at(170, 100, 88, 22.5 + i * 45); b += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#111" stroke-width="1.5"/>`; const [tx, ty] = at(170, 100, 58, 90 - i * 45); b += NT(tx, ty + 5, i === miss ? '?' : vals[i], `s${i}`); }
      b += NT(170, 106, C, 'x'); const a = vals[miss], fig = SVG(340, 200, `<g class="fg">${b}</g>`, ` data-ask="numfig" data-type="wheel"`);
      return q4(R, QQ(`चाकातील संख्या एका नियमाने लावल्या आहेत (मधली संख्या ${C}; ? च्या समोर ${vals[(miss + 4) % 8]}). प्रश्नचिन्हाच्या जागी कोणती संख्या येईल?`, `The numbers in the wheel follow one rule (centre ${C}; opposite ? is ${vals[(miss + 4) % 8]}). Which number comes in place of the question mark?`), String(a), take3(a, [op === 'sum' ? Math.floor(C / 2) : C - vals[(miss + 4) % 8], a + 1, a - 2, a * 2, vals[(miss + 4) % 8] + 1]).slice(0, 5),
        [`${LNG('समोरासमोरच्या दोन संख्यांचा', 'two opposite numbers')} ${op === 'sum' ? LNG('बेरीज', 'add up to') : LNG('गुणाकार', 'multiply to')} = ${C}`, `${op === 'sum' ? `${C} − ${vals[(miss + 4) % 8]}` : `${C} ÷ ${vals[(miss + 4) % 8]}`} = ${a}`, L2('⚡ चाकात आधी समोरासमोरच्या जोड्या तपासा|⚡ in a wheel, test the opposite pairs first')], { fig }); }
    const two = type === 'tree', rules = two ? NR2 : NR3;
    for (let t = 0; t < 60; t++) { const [rn, f] = R.pick(rules), F = Array.from({ length: 3 }, () => (two ? [R.ri(2, 9), R.ri(2, 9)] : [R.ri(1, 9), R.ri(1, 9), R.ri(1, 9)]));
      const out = F.map(x => f(...x)); if (out.some(v => v < 0 || v > 400)) continue;
      const fits = rules.filter(([, g]) => F.slice(0, 2).every((x, i) => g(...x) === out[i])); if (new Set(fits.map(([, g]) => g(...F[2]))).size !== 1) continue;
      const a = out[2]; let b = '';
      F.forEach((x, i) => { const cx = type === 'tri' ? 58 + i * 112 : 60 + i * 110, last = i === 2, o = last ? '?' : out[i];
        if (type === 'tri') b += `<g class="fg"><polygon points="${cx},20 ${cx + 42},104 ${cx - 42},104" fill="#fff" stroke="#111" stroke-width="2"/>${NT(cx, 15, x[0], 'a')}${NT(cx - 36, 122, x[1], 'b')}${NT(cx + 36, 122, x[2], 'c')}${NT(cx, 86, o, 'x')}</g>`;
        else if (type === 'quad') b += `<g class="fg"><circle cx="${cx}" cy="64" r="46" fill="#fff" stroke="#111" stroke-width="2"/><line x1="${cx - 46}" y1="64" x2="${cx + 46}" y2="64" stroke="#111"/><line x1="${cx}" y1="18" x2="${cx}" y2="110" stroke="#111"/>${NT(cx - 21, 50, x[0], 'a')}${NT(cx + 21, 50, x[1], 'b')}${NT(cx - 21, 90, x[2], 'c')}${NT(cx + 21, 90, o, 'x')}</g>`;
        else b += `<g class="fg"><line x1="${cx}" y1="30" x2="${cx - 30}" y2="92" stroke="#111" stroke-width="2"/><line x1="${cx}" y1="30" x2="${cx + 30}" y2="92" stroke="#111" stroke-width="2"/><circle cx="${cx}" cy="30" r="17" fill="#fef3c7" stroke="#111" stroke-width="2"/><circle cx="${cx - 30}" cy="96" r="17" fill="#fff" stroke="#111" stroke-width="2"/><circle cx="${cx + 30}" cy="96" r="17" fill="#fff" stroke="#111" stroke-width="2"/>${NT(cx, 35, o, 'x')}${NT(cx - 30, 101, x[0], 'l')}${NT(cx + 30, 101, x[1], 'r')}</g>`; });
      const fig = SVG(340, 130, b, ` data-ask="numfig" data-type="${type}"`), say = rn.replace(/\*/g, ' × ').replace(/\+/g, ' + ').replace(/-/g, ' − ');
      const how = type === 'quad' ? LNG('वरच्या डाव्या (a), वरच्या उजव्या (b), खालच्या डाव्या (c) संख्यांवरून खालची उजवी', 'top-left (a), top-right (b), bottom-left (c) give bottom-right') : type === 'tri' ? LNG('कोपऱ्यांतील संख्यांवरून (a वर, b डावीकडे, c उजवीकडे) आतली संख्या', 'the corner numbers (a top, b left, c right) give the number inside') : LNG('खालच्या दोन संख्यांवरून (l, r) वरची संख्या', 'the two lower numbers (l, r) give the top number');
      const nearby = rules.map(([, g]) => g(...F[2])).filter(v => v >= 0);
      return q4(R, QQ(`तिन्ही आकृत्यांत संख्या एकाच नियमाने आहेत (${how}; पहिली आकृती: ${F[0].join(', ')} → ${out[0]}). प्रश्नचिन्हाच्या जागी कोणती संख्या?`, `All three figures follow one rule (${how}; first figure: ${F[0].join(', ')} → ${out[0]}). Which number comes in place of the question mark?`), String(a), take3(a, [...nearby, a + 1, a - 1, a + 10]).slice(0, 6),
        [`${LNG('नियम', 'Rule')}: ${say}`, ...F.slice(0, 2).map((x, i) => `${x.join(', ')} → ${out[i]}`), `${F[2].join(', ')} → ${a}`, L2('⚡ पहिल्या आकृतीत बेरीज, गुणाकार, गुणाकार ± एक संख्या असे क्रमाने तपासा, आणि नियम दुसऱ्या आकृतीत पडताळा|⚡ in the first figure try sum, product, product ± a number in turn, then check the rule on the second figure')], { fig }); }
    return null; }, 3];
  K.a6_numGrid = ['संख्यांची 3 × 3 जाळी: गाळलेली संख्या (आकृती)|3 × 3 number grid: the missing number (figure)', (R) => {
    for (let t = 0; t < 60; t++) { const [rn, f] = R.pick(NR2.slice(0, 6)), M = Array.from({ length: 3 }, () => { const l = R.ri(2, 9), r = R.ri(2, 9); return [l, r, f(l, r)]; });
      if (M.some(r => r[2] > 200) || new Set(M.map(r => r.join())).size < 3) continue; const fitR = NR2.filter(([, g]) => M.slice(0, 2).every(r => g(r[0], r[1]) === r[2])), predR = new Set(fitR.map(([, g]) => g(M[2][0], M[2][1])));
      const C = [0, 1, 2].map(j => M.map(r => r[j])), fitC = NR2.filter(([, g]) => [0, 1].every(j => g(C[j][0], C[j][1]) === C[j][2])), predC = new Set(fitC.map(([, g]) => g(C[2][0], C[2][1])));
      if (predR.size !== 1 || (predC.size && [...predC][0] !== M[2][2]) || predC.size > 1) continue;
      const a = M[2][2]; let b = ''; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const x = 95 + j * 50, y = 10 + i * 40; b += `<rect x="${x}" y="${y}" width="50" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>` + NT(x + 25, y + 26, i === 2 && j === 2 ? '?' : M[i][j], `r${i}c${j}`); }
      const fig = SVG(340, 132, `<g class="fg">${b}</g>`, ' data-ask="numfig" data-type="grid"'), say = rn.replace(/\*/g, ' × ').replace(/\+/g, ' + ').replace(/-/g, ' − ').replace(/l/g, LNG('पहिली', 'first')).replace(/r/g, LNG('दुसरी', 'second'));
      return q4(R, QQ(`जाळीतील प्रत्येक ओळीत संख्या एकाच नियमाने आहेत (${M[0].join(', ')} …). प्रश्नचिन्हाच्या जागी कोणती संख्या?`, `Each row of the grid follows one rule (${M[0].join(', ')} …). Which number comes in place of the question mark?`), String(a), take3(a, [...NR2.map(([, g]) => g(M[2][0], M[2][1])), a + 1, a - 1]).slice(0, 6),
        [`${LNG('नियम', 'Rule')}: ${LNG('तिसरी', 'third')} = ${say}`, ...M.slice(0, 2).map(r => `${r[0]}, ${r[1]} → ${r[2]}`), `${M[2][0]}, ${M[2][1]} → ${a}`, L2('⚡ आधी पहिली ओळ सोडवा, दुसरीने खात्री करा|⚡ crack the first row, confirm with the second')], { fig }); }
    return null; }, 2];

  /* ── 11. a6i_figVis आरसा, लपलेली व विजोड आकृती ── */
  // a polyomino of 5–6 cells with one marked cell; all 8 turns / flips are different (so every image is told apart)
  const T8 = [([x, y]) => [x, y], ([x, y]) => [-y, x], ([x, y]) => [-x, -y], ([x, y]) => [y, -x], ([x, y]) => [-x, y], ([x, y]) => [x, -y], ([x, y]) => [y, x], ([x, y]) => [-y, -x]];
  const normC = cs => { const mx = Math.min(...cs.map(c => c[0])), my = Math.min(...cs.map(c => c[1])); return cs.map(([x, y]) => [x - mx, y - my]); };
  const keyC = (cs, d) => { const all = normC([...cs, d]), dd = all.pop(); return all.map(c => c.join(',')).sort().join(' ') + '|' + dd.join(','); };
  const tf = (cs, d, f) => [cs.map(f), f(d)];
  const polyo = R => { for (let t = 0; t < 80; t++) { const n = R.ri(5, 6), s = new Set(['0,0']); while (s.size < n) { const [x, y] = R.pick([...s]).split(',').map(Number), [dx, dy] = R.pick([[1, 0], [-1, 0], [0, 1], [0, -1]]); if (Math.abs(x + dx) <= 2 && Math.abs(y + dy) <= 2) s.add(`${x + dx},${y + dy}`); }
      const cs = [...s].map(z => z.split(',').map(Number)), d = R.pick(cs), ks = T8.map(f => keyC(...tf(cs, d, f))); if (new Set(ks).size === 8) return [cs, d]; } return null; };
  const drawC = (cs, d, x0, y0, s, cls = 'cell') => { const n = normC([...cs, d]), nc = n.slice(0, -1), nd = n[n.length - 1];
    return nc.map(([x, y]) => `<rect class="${cls}" x="${x0 + x * s}" y="${y0 + y * s}" width="${s}" height="${s}" fill="#93c5fd" stroke="#111" stroke-width="1.5"/>`).join('') + `<circle class="dot" cx="${x0 + nd[0] * s + s / 2}" cy="${y0 + nd[1] * s + s / 2}" r="${s / 4}" fill="#b91c1c"/>`; };
  K.a6_mirrorFig = ['आरशातील व पाण्यातील प्रतिमा (आकृती)|Mirror image and water image (figure)', (R) => {
    const p = polyo(R); if (!p) return null; const [cs, d] = p, water = R.r() < 0.4, L1 = R.pick(FLAB);
    const im = water ? T8[5] : T8[4], other = water ? T8[4] : T8[5], cand = [im, other, T8[2], T8[R.pick([1, 3])]];
    const fig = SVG(340, 150, `<g class="prob" data-s="22">${drawC(cs, d, 110, 14, 22)}</g>` + (water ? `<line x1="80" y1="138" x2="260" y2="138" stroke="#0369a1" stroke-width="3" stroke-dasharray="8 5"/>` : `<line x1="250" y1="6" x2="250" y2="146" stroke="#0369a1" stroke-width="3" stroke-dasharray="8 5"/>`) + TXF(60, 80, `${LNG('आकृती', 'figure')} ${L1}`, 'font-size="13" font-weight="700"'), ` data-ask="${water ? 'water' : 'mirror'}"`);
    const NMS = [water ? LNG('पाण्यातील प्रतिमा', 'water image') : LNG('आरशातील प्रतिमा', 'mirror image'), water ? LNG('आरशातील प्रतिमा', 'mirror image') : LNG('पाण्यातील प्रतिमा', 'water image'), LNG('अर्धी फेरी फिरवलेली', 'turned half way round'), LNG('पाव फेरी फिरवलेली', 'turned a quarter turn')];
    const map = {}; NMS.forEach((t, i) => { const [c2, d2] = tf(cs, d, cand[i]); map[t] = OSVG(`<g class="prob" data-s="12">${drawC(c2, d2, 12, 12, 12)}</g>`); });
    return ofq(q4(R, water ? QQ(`${cs.length} चौरसांच्या आकृती ${L1} च्या खाली (निळ्या रेषेवर) पाणी आहे. तिची पाण्यातील प्रतिमा कोणती?`, `There is water below figure ${L1} of ${cs.length} squares (on the blue line). Which is its water image?`) : QQ(`${cs.length} चौरसांच्या आकृती ${L1} च्या उजवीकडे (निळ्या रेषेवर) आरसा उभा धरला आहे. तिची आरशातील प्रतिमा कोणती?`, `A mirror is held upright on the right of figure ${L1} of ${cs.length} squares (on the blue line). Which is its mirror image?`), NMS[0], NMS.slice(1),
      [water ? LNG('पाण्यात वरचे खाली व खालचे वर जाते; डावे-उजवे तसेच राहते', 'in water, top and bottom change places; left and right stay') : LNG('आरशात डावे-उजवे अदलाबदल होते; वर-खाली तसेच राहते', 'in a mirror, left and right change places; top and bottom stay'), L2('⚡ लाल ठिपका व सर्वांत लांब ओळ — या दोन खुणा कुठे जातात ते पाहा|⚡ follow two marks: the red dot and the longest row')], { fig }), map); }, 3];
  const MT = '0123456789ABCDEFGHJKLMNPRSTUVWYZ';
  K.a6_mirrorText = ['अंक / अक्षरांची आरशातील व पाण्यातील प्रतिमा (आकृती)|Mirror and water image of numbers and letters (figure)', (R) => {
    for (let t = 0; t < 20; t++) { const n = R.ri(4, 5), s = Array.from({ length: n }, () => R.pick(R.r() < 0.5 ? [...'23456789'] : [...'BCDEFGJKLNPRSZ'])).join(''); if ([...s].reverse().join('') === s) continue; void MT;
      const water = R.r() < 0.35, TT = (tr, txt) => `<text class="mt" data-t="${txt}" x="0" y="0" transform="translate(42,${tr === 'v' || tr === 'r' ? 34 : 50}) ${{ m: 'scale(-1,1)', v: 'scale(1,-1)', n: '', r: 'scale(-1,-1)' }[tr]}" font-family="Arial, sans-serif" font-size="${n > 4 ? 19 : 22}" font-weight="700" text-anchor="middle">${txt}</text>`;
      const want = water ? 'v' : 'm', rv = [...s].reverse().join(''), cand = [[want, s], [water ? 'm' : 'v', s], ['n', rv], ['r', s]];
      const fig = SVG(340, 90, `<text class="mt" data-t="${s}" x="150" y="56" font-family="Arial, sans-serif" font-size="30" font-weight="700" text-anchor="middle">${s}</text>` + (water ? `<line x1="60" y1="70" x2="240" y2="70" stroke="#0369a1" stroke-width="3" stroke-dasharray="8 5"/>` : `<line x1="262" y1="10" x2="262" y2="80" stroke="#0369a1" stroke-width="3" stroke-dasharray="8 5"/>`), ` data-ask="${water ? 'tWater' : 'tMirror'}"`);
      const NMS = [water ? LNG('पाण्यातील प्रतिमा', 'water image') : LNG('आरशातील प्रतिमा', 'mirror image'), water ? LNG('आरशातील प्रतिमा', 'mirror image') : LNG('पाण्यातील प्रतिमा', 'water image'), LNG('फक्त उलट्या क्रमाने लिहिलेले', 'only written backwards'), LNG('अर्धी फेरी फिरवलेले', 'turned half way round')];
      const map = {}; NMS.forEach((x, i) => { map[x] = OSVG(TT(...cand[i])); });
      return ofq(q4(R, water ? QQ(`"${s}" याच्या खाली पाणी आहे. त्याची पाण्यातील प्रतिमा कोणती?`, `There is water below "${s}". Which is its water image?`) : QQ(`"${s}" याच्या उजवीकडे आरसा उभा धरला आहे. त्याची आरशातील प्रतिमा कोणती?`, `A mirror is held upright on the right of "${s}". Which is its mirror image?`), NMS[0], NMS.slice(1),
        [water ? LNG('पाण्यात अक्षरांचा क्रम तोच, पण प्रत्येक अक्षर उलटे (वरचे खाली)', 'in water the order stays, each letter turns upside down') : LNG('आरशात क्रम उलटा होतो आणि प्रत्येक अक्षराचे डावे-उजवे बदलते', 'in a mirror the order is reversed and each letter is flipped left to right'), L2('⚡ पहिले अक्षर आरशात शेवटी जाते; पाण्यात ते पहिलेच राहते|⚡ the first letter goes last in a mirror; in water it stays first')], { fig }), map); }
    return null; }, 2];
  // hidden figure: unit segments on a lattice; the problem motif (3–4 joined segments) is inside exactly one answer figure
  const segK = (a, b) => { const p = [a, b].map(z => z.join(',')).sort(); return p.join('|'); };
  const motifW = R => { for (let t = 0; t < 60; t++) { const pts = [[0, 0]], seg = new Set(); const n = R.ri(3, 4); for (let i = 0; i < n; i++) { const [x, y] = pts[pts.length - 1], [dx, dy] = R.pick([[1, 0], [0, 1], [1, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]]); const q = [x + dx, y + dy]; if (pts.some(p => p[0] === q[0] && p[1] === q[1])) continue; seg.add(segK([x, y], q)); pts.push(q); }
      if (seg.size < 3) continue; const S = [...seg].map(k => k.split('|').map(z => z.split(',').map(Number)));
      const keys = T8.map(f => normS(S.map(([a, b]) => [f(a), f(b)]))); if (new Set(keys).size === 8) return S; } return null; };
  const normS = S => { const xs = S.flat().map(p => p[0]), ys = S.flat().map(p => p[1]), mx = Math.min(...xs), my = Math.min(...ys); return S.map(([a, b]) => segK([a[0] - mx, a[1] - my], [b[0] - mx, b[1] - my])).sort().join(' '); };
  const hasMotif = (all, S, W) => { const N = normS(S).split(' ').map(k => k.split('|').map(z => z.split(',').map(Number))); for (let ox = 0; ox <= W; ox++) for (let oy = 0; oy <= W; oy++) if (N.every(([a, b]) => all.has(segK([a[0] + ox, a[1] + oy], [b[0] + ox, b[1] + oy])))) return true; return false; };
  K.a6_embed = ['लपलेली आकृती शोधा (आकृती)|Find the hidden figure (figure)', (R) => {
    const S = motifW(R); if (!S) return null; const W = 3, L1 = R.pick(FLAB);
    const frame = () => { const s = new Set(); for (let i = 0; i < W; i++) { s.add(segK([i, 0], [i + 1, 0])); s.add(segK([i, W], [i + 1, W])); s.add(segK([0, i], [0, i + 1])); s.add(segK([W, i], [W, i + 1])); } return s; };
    const place = (set, T) => { const N = normS(T).split(' ').map(k => k.split('|').map(z => z.split(',').map(Number))), mx = Math.max(...N.flat().map(p => p[0])), my = Math.max(...N.flat().map(p => p[1])); if (mx > W || my > W) return false; const ox = R.ri(0, W - mx), oy = R.ri(0, W - my); N.forEach(([a, b]) => set.add(segK([a[0] + ox, a[1] + oy], [b[0] + ox, b[1] + oy]))); return true; };
    const extra = set => { for (let i = 0; i < R.ri(2, 4); i++) { const x = R.ri(0, W - 1), y = R.ri(0, W - 1), d = R.pick([[[x, y], [x + 1, y + 1]], [[x + 1, y], [x, y + 1]], [[x, y], [x + 1, y]], [[x, y], [x, y + 1]]]); set.add(segK(...d)); } };
    const opts = []; for (let t = 0; opts.length < 4 && t < 80; t++) { const want = opts.length === 0, set = frame(), f = T8[opts.length === 1 ? R.ri(1, 3) : opts.length === 2 ? R.ri(4, 7) : R.ri(1, 7)], T = want ? S : S.map(([a, b]) => [f(a), f(b)]);
      if (!want && normS(T) === normS(S)) continue; if (!place(set, T)) continue; extra(set); if (hasMotif(set, S, W) !== want) continue; opts.push(set); }
    if (opts.length < 4) return null;
    const dr = (set, x0, y0, s) => [...set].map(k => { const [a, b] = k.split('|').map(z => z.split(',').map(Number)); return `<line class="sg" x1="${x0 + a[0] * s}" y1="${y0 + a[1] * s}" x2="${x0 + b[0] * s}" y2="${y0 + b[1] * s}" stroke="#111" stroke-width="2.4" stroke-linecap="round"/>`; }).join('');
    const fig = SVG(340, 110, `<g class="prob" data-s="26" data-ox="140" data-oy="14">${dr(new Set(normS(S).split(' ')), 140, 14, 26)}</g>` + TXF(70, 64, `${LNG('आकृती', 'figure')} ${L1}`, 'font-size="13" font-weight="700"'), ' data-ask="embed"');
    const NMS = [LNG('ही आकृती तशीच आत आहे', 'the figure is inside, as it is'), LNG('आत फिरवलेली आकृती', 'a turned figure inside'), LNG('आत उलटलेली आकृती', 'a flipped figure inside'), LNG('आत वेगळ्या दिशेची आकृती', 'a figure in another direction inside')], map = {};
    opts.forEach((set, i) => { map[NMS[i]] = OSVG(`<g class="prob" data-s="20" data-ox="12" data-oy="12">${dr(set, 12, 12, 20)}</g>`, ' data-ask="embed"'); });
    return ofq(q4(R, QQ(`${S.length} रेषांची आकृती ${L1} (तेवढ्याच आकाराची व त्याच दिशेची) कोणत्या उत्तर-आकृतीत लपलेली आहे?`, `In which answer figure is figure ${L1} of ${S.length} lines hidden (same size, same direction)?`), NMS[0], NMS.slice(1),
      [LNG('आकृतीची एक खास रेषा (तिरकी किंवा सर्वांत लांब) निवडा आणि ती प्रत्येक उत्तर-आकृतीत शोधा', 'pick one special line of the figure (a slanting or the longest one) and look for it in each answer figure'), L2('⚡ दिशा तीच हवी: फिरवलेली किंवा उलटलेली आकृती चालत नाही|⚡ the direction must be the same: a turned or flipped copy does not count')], { fig }), map); }, 2];
  K.a6_oddFig = ['विजोड आकृती: तीन फिरवलेल्या, एक उलटलेली (आकृती)|Odd figure: three are turned, one is flipped (figure)', (R) => {
    const p = polyo(R); if (!p) return null; const [cs, d] = p, Ls = labs(R, 4), odd = R.ri(0, 3), rots = R.shuffle([0, 1, 2, 3]).slice(0, 3); let b = '', ri = 0;
    for (let i = 0; i < 4; i++) { const ro = T8[R.ri(0, 3)], f = i === odd ? (z => ro(T8[4](z))) : T8[rots[ri++]], [c2, d2] = tf(cs, d, f); b += `<g class="sub" data-name="${Ls[i]}" data-s="14">${drawC(c2, d2, 8 + i * 84, 10, 14)}</g>` + TXF(42 + i * 84, 104, Ls[i], 'font-size="14" font-weight="700"'); }
    const fig = SVG(340, 112, b, ' data-ask="oddFig"');
    return q4(R, QQ(`${Ls.join(', ')} पैकी तीन आकृत्या एकच आकृती फिरवून काढल्या आहेत. वेगळी (उलटलेली) आकृती कोणती?`, `Three of the figures ${Ls.join(', ')} are one shape turned round. Which figure is different (flipped)?`), Ls[odd], Ls.filter((_, i) => i !== odd),
      [`${Ls[odd]}: ${LNG('आरशात पाहिल्यासारखी उलटलेली; फिरवून ती बाकीच्यांसारखी होत नाही', 'flipped as in a mirror; turning it never makes it like the others')}`, L2('⚡ लाल ठिपका व लांब ओळ यांची जागा पाहा: फिरवल्याने ती बाजू बदलत नाही, उलटल्याने बदलते|⚡ see where the red dot sits next to the long row: turning keeps that side, flipping changes it')], { fig }); }, 2];

  /* ── 12. a6i_figCount आकृती मोजणी, फासा, घडी व वेन ── */
  // count every triangle / square of a line figure (nodes = ends and crossings; a side must lie on a drawn line)
  function lineFig(segs) {
    const nodes = [], add = p => { const k = nodes.findIndex(q => Math.abs(q[0] - p[0]) < 1e-6 && Math.abs(q[1] - p[1]) < 1e-6); if (k >= 0) return k; nodes.push(p); return nodes.length - 1; };
    segs.forEach(([a, b]) => { add(a); add(b); });
    for (let i = 0; i < segs.length; i++) for (let j = i + 1; j < segs.length; j++) { const [[x1, y1], [x2, y2]] = segs[i], [[x3, y3], [x4, y4]] = segs[j], dd = (x2 - x1) * (y4 - y3) - (y2 - y1) * (x4 - x3); if (Math.abs(dd) < 1e-9) continue;
      const t = ((x3 - x1) * (y4 - y3) - (y3 - y1) * (x4 - x3)) / dd, u = ((x3 - x1) * (y2 - y1) - (y3 - y1) * (x2 - x1)) / dd; if (t > -1e-9 && t < 1 + 1e-9 && u > -1e-9 && u < 1 + 1e-9) add([x1 + t * (x2 - x1), y1 + t * (y2 - y1)]); }
    const on = (p, [a, b]) => Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) < 1e-6 && p[0] >= Math.min(a[0], b[0]) - 1e-6 && p[0] <= Math.max(a[0], b[0]) + 1e-6 && p[1] >= Math.min(a[1], b[1]) - 1e-6 && p[1] <= Math.max(a[1], b[1]) + 1e-6;
    const n = nodes.length, C = Array.from({ length: n }, () => Array(n).fill(false)); for (const s of segs) { const ids = nodes.map((p, i) => (on(p, s) ? i : -1)).filter(i => i >= 0); for (const i of ids) for (const j of ids) if (i !== j) C[i][j] = true; }
    const col = (a, b, c) => Math.abs((nodes[b][0] - nodes[a][0]) * (nodes[c][1] - nodes[a][1]) - (nodes[b][1] - nodes[a][1]) * (nodes[c][0] - nodes[a][0])) < 1e-6;
    let tri = 0; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (C[a][b]) for (let c = b + 1; c < n; c++) if (C[a][c] && C[b][c] && !col(a, b, c)) tri++;
    let sq = 0; const id = p => nodes.findIndex(q => Math.abs(q[0] - p[0]) < 1e-6 && Math.abs(q[1] - p[1]) < 1e-6);
    for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { if (a === b) continue; const dx = nodes[b][0] - nodes[a][0], dy = nodes[b][1] - nodes[a][1]; if (dx <= 0 || dy !== 0) continue;
      const c = id([nodes[b][0], nodes[b][1] + dx]), d = id([nodes[a][0], nodes[a][1] + dx]); if (c >= 0 && d >= 0 && C[a][b] && C[b][c] && C[c][d] && C[d][a]) sq++; }
    return { tri, sq };
  }
  const drawSegs = (segs, x0, y0, s) => segs.map(([a, b]) => `<line class="sg" x1="${P2(x0 + a[0] * s)}" y1="${P2(y0 + a[1] * s)}" x2="${P2(x0 + b[0] * s)}" y2="${P2(y0 + b[1] * s)}" stroke="#111" stroke-width="2"/>`).join('');
  K.a6_triCount = ['आकृतीतील त्रिकोण मोजा (आकृती)|Count the triangles in a figure (figure)', (R) => {
    const v = R.pick(['fan', 'fan', 'sqx', 'house', 'fanh']); let segs;
    if (v === 'fan' || v === 'fanh') { const m = R.ri(1, 4), A = [3, 0], segs0 = [[A, [0, 4]], [A, [6, 4]], [[0, 4], [6, 4]]]; for (let i = 1; i <= m; i++) segs0.push([A, [6 * i / (m + 1), 4]]);
      if (v === 'fanh') { const h = R.ri(1, 2); for (let j = 1; j <= h; j++) { const y = 4 * j / (h + 1); segs0.push([[3 - 3 * y / 4, y], [3 + 3 * y / 4, y]]); } } segs = segs0; }
    else if (v === 'sqx') { segs = [[[0, 0], [4, 0]], [[4, 0], [4, 4]], [[4, 4], [0, 4]], [[0, 4], [0, 0]], [[0, 0], [4, 4]], [[4, 0], [0, 4]]]; if (R.r() < 0.5) segs.push([[2, 0], [2, 4]]); if (R.r() < 0.5) segs.push([[0, 2], [4, 2]]); }
    else { segs = [[[0, 2], [4, 2]], [[4, 2], [4, 5]], [[4, 5], [0, 5]], [[0, 5], [0, 2]], [[0, 2], [2, 0]], [[2, 0], [4, 2]]]; if (R.r() < 0.6) segs.push([[0, 2], [4, 5]]); if (R.r() < 0.5) segs.push([[2, 0], [2, 2]]); }
    const a = lineFig(segs).tri, L1 = R.pick(FLAB), sc = v === 'house' ? 22 : 30, w = Math.max(...segs.flat().map(p => p[0])) * sc, x0 = (340 - w) / 2;
    const fig = SVG(340, 150, `<g class="lf" data-s="${sc}" data-ox="${x0}" data-oy="10">${drawSegs(segs, x0, 10, sc)}</g>` + TXF(30, 80, L1, 'font-size="14" font-weight="700"'), ' data-ask="tri"');
    return q4(R, QQ(`आकृती ${L1} मध्ये एकूण किती त्रिकोण आहेत? (रेषांच्या ${segs.length} तुकड्यांची आकृती)`, `How many triangles are there in figure ${L1}? (a figure of ${segs.length} lines)`), String(a), take3(a, [a - 1, a + 1, a + 2, a - 2, a + 4]).filter(x => +x > 0).slice(0, 5),
      [v.startsWith('fan') ? LNG('शिरोबिंदूतून n रेषा पायावर गेल्या तर एका पट्टीत n(n+1)/2 त्रिकोण; प्रत्येक आडव्या पट्टीसाठी तेवढेच पुन्हा', 'n lines from the top to the base give n(n+1)/2 triangles in one band; each band across adds as many again') : LNG('आधी सर्वांत लहान त्रिकोण, मग दोन-दोन जोडून, मग मोठे', 'first the smallest triangles, then two joined, then the big ones'), `${LNG('एकूण', 'in all')} = ${a}`, L2('⚡ गटाने मोजा: 1 भागाचे, 2 भागांचे, 3 भागांचे … त्रिकोण|⚡ count in groups: triangles of 1 part, of 2 parts, of 3 parts …')], { fig }); }, 3];
  K.a6_sqCount = ['जाळीतील चौरस मोजा (आकृती)|Count the squares in a grid (figure)', (R) => {
    const n = R.ri(2, 4), m = R.ri(n, 4), segs = []; for (let i = 0; i <= n; i++) segs.push([[0, i], [m, i]]); for (let j = 0; j <= m; j++) segs.push([[j, 0], [j, n]]);
    const a = lineFig(segs).sq, sc = Math.min(50, Math.floor(260 / m)), x0 = (340 - m * sc) / 2, L1 = R.pick(FLAB);
    const fig = SVG(340, n * sc + 20, `<g class="lf" data-s="${sc}" data-ox="${x0}" data-oy="10">${drawSegs(segs, x0, 10, sc)}</g>` + TXF(24, (n * sc) / 2 + 14, L1, 'font-size="14" font-weight="700"'), ' data-ask="sq"');
    return q4(R, QQ(`आकृती ${L1} (${n} × ${m} जाळी) मध्ये एकूण किती चौरस आहेत?`, `How many squares are there in figure ${L1} (a ${n} × ${m} grid)?`), String(a), take3(a, [n * m, a + 1, a - 1, a + 2, (n + 1) * (m + 1)]).slice(0, 5),
      [Array.from({ length: n }, (_, k) => `${k + 1} × ${k + 1}: ${(n - k) * (m - k)}`).join(', '), `${LNG('एकूण', 'in all')} = ${a}`, L2('⚡ 1 × 1, 2 × 2, 3 × 3 असे आकाराने मोजून बेरीज करा|⚡ count by size, 1 × 1, 2 × 2, 3 × 3, and add')], { fig }); }, 2];
  // a die (numbers 1–6, opposite pairs at random) seen twice; the asked face's opposite is the one never seen with it
  const cubeV = (ox, oy, s, [t, f, r]) => { const h = s * 0.5, P = (pts, cls, v, tx, ty) => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="#fff" stroke="#111" stroke-width="2"/><text class="fc" data-f="${cls}" x="${P2(tx)}" y="${P2(ty)}" font-family="Arial, sans-serif" font-size="18" font-weight="700" text-anchor="middle">${v}</text>`;
    return P([[ox, oy + h], [ox + s, oy + h], [ox + s + h, oy], [ox + h, oy]], 'top', t, ox + (s + h) / 2, oy + h / 2 + 6) + P([[ox, oy + h], [ox + s, oy + h], [ox + s, oy + h + s], [ox, oy + h + s]], 'front', f, ox + s / 2, oy + h + s / 2 + 6) + P([[ox + s, oy + h], [ox + s + h, oy], [ox + s + h, oy + s], [ox + s, oy + h + s]], 'right', r, ox + s + h / 2, oy + h / 2 + s / 2 + 6); };
  K.a6_dice2 = ['फाशाच्या दोन स्थितींवरून समोरची बाजू (आकृती)|Opposite face from two positions of a die (figure)', (R) => {
    for (let t = 0; t < 60; t++) { const nums = R.shuffle([1, 2, 3, 4, 5, 6]), opp = {}; for (let i = 0; i < 6; i += 2) { opp[nums[i]] = nums[i + 1]; opp[nums[i + 1]] = nums[i]; }
      const view = () => { const a = R.pick(nums), b = R.pick(nums.filter(x => x !== a && x !== opp[a])), c = R.pick(nums.filter(x => ![a, opp[a], b, opp[b]].includes(x))); return [a, b, c]; };
      const v1 = view(), v2 = view(); if (v1.filter(x => v2.includes(x)).length !== 1) continue;
      const X = R.pick([...v1, ...v2]), adj = new Set([...[v1, v2].filter(v => v.includes(X)).flat()]), cand = nums.filter(x => !adj.has(x)); if (cand.length !== 1) continue;
      const a = cand[0]; if (a !== opp[X]) continue; const L = labs(R, 2);
      const fig = SVG(340, 120, `<g class="view">${cubeV(40, 8, 64, v1)}</g><g class="view">${cubeV(200, 8, 64, v2)}</g>` + TXF(80, 116, `(${L[0]})`, 'font-size="13" font-weight="700"') + TXF(240, 116, `(${L[1]})`, 'font-size="13" font-weight="700"'), ` data-ask="dice" data-x="${X}"`);
      return q4(R, QQ(`एकाच फाशाच्या दोन स्थिती (${L[0]}) व (${L[1]}) दाखवल्या आहेत. ${X} च्या समोरच्या बाजूवर कोणती संख्या आहे?`, `Two positions (${L[0]}) and (${L[1]}) of the same die are shown. Which number is on the face opposite ${X}?`), String(a), [...adj].filter(x => x !== X).map(String),
        [`${X} ${LNG('सोबत दिसणाऱ्या (शेजारच्या) बाजू', 'is seen next to')}: ${[...adj].filter(x => x !== X).join(', ')}`, `${LNG('कधीच सोबत न दिसणारी', 'never seen with it')}: ${a}`, L2('⚡ शेजारी दिसणाऱ्या बाजू कधीच समोरासमोर नसतात|⚡ faces seen side by side are never opposite')], { fig }); }
    return null; }, 2];
  // Venn: the words' true relation (pattern) and four diagrams; the circles' geometry shows each pattern
  const VENN = [
    ['two', 'फर्निचर, टेबल, खुर्ची|furniture, tables, chairs'], ['two', 'वाहने, बस, सायकली|vehicles, buses, bicycles'], ['two', 'फळे, आंबे, केळी|fruits, mangoes, bananas'], ['two', 'पक्षी, पोपट, कावळे|birds, parrots, crows'], ['two', 'धातू, लोखंड, सोने|metals, iron, gold'], ['two', 'वाद्ये, तबला, बासरी|musical instruments, tablas, flutes'],
    ['chain', 'भारत, महाराष्ट्र, पुणे|India, Maharashtra, Pune'], ['chain', 'प्राणी, सस्तन प्राणी, गायी|animals, mammals, cows'], ['chain', 'वनस्पती, झाडे, आंब्याची झाडे|plants, trees, mango trees'], ['chain', 'आशिया, भारत, दिल्ली|Asia, India, Delhi'], ['chain', 'अन्न, भाज्या, बटाटे|food, vegetables, potatoes'],
    ['sep', 'पेन, कप, बूट|pens, cups, shoes'], ['sep', 'कुत्रे, खुर्च्या, नद्या|dogs, chairs, rivers'], ['sep', 'आंबे, बस, डोंगर|mangoes, buses, mountains'], ['sep', 'मासे, पुस्तके, ढग|fish, books, clouds'],
    ['inSep', 'फुले, गुलाब, गाड्या|flowers, roses, cars'], ['inSep', 'प्राणी, कुत्रे, टेबल|animals, dogs, tables'], ['inSep', 'पक्षी, मोर, दगड|birds, peacocks, stones'], ['inSep', 'खेळ, क्रिकेट, चमचे|games, cricket, spoons'],
    ['mother', 'स्त्रिया, माता, शिक्षक|women, mothers, teachers'], ['mother', 'पुरुष, वडील, शेतकरी|men, fathers, farmers'], ['mother', 'स्त्रिया, माता, डॉक्टर|women, mothers, doctors'], ['mother', 'मुले, मुलगे, खेळाडू|children, boys, players'], ['mother', 'पक्षी, पोपट, पाळीव प्राणी|birds, parrots, pets'],
    ['two', 'ग्रह, पृथ्वी, मंगळ|planets, Earth, Mars'], ['two', 'प्राणी, गायी, कुत्रे|animals, cows, dogs'], ['two', 'भाज्या, बटाटे, कांदे|vegetables, potatoes, onions'], ['chain', 'पृथ्वी, आशिया, भारत|Earth, Asia, India'], ['chain', 'महाराष्ट्र, पुणे जिल्हा, पुणे शहर|Maharashtra, Pune district, Pune city'],
    ['sep', 'सूर्य, पेन्सिल, मांजर|the Sun, pencils, cats'], ['inSep', 'फळे, आंबे, बूट|fruits, mangoes, shoes'], ['inSep', 'वाहने, बस, फुले|vehicles, buses, flowers'],
  ];
  const VPAT = { two: ['मोठ्या वर्तुळात दोन वेगळी वर्तुळे', 'two separate circles inside a big one'], chain: ['एकात एक तीन वर्तुळे', 'three circles one inside another'], sep: ['तीन वेगळी वर्तुळे', 'three separate circles'], inSep: ['एकात एक दोन, तिसरे वेगळे', 'two one inside the other, the third apart'], mother: ['एकात एक दोन, तिसरे दोघांना छेदणारे', 'two one inside the other, the third cutting both'] };
  const VDRAW = { two: [[42, 42, 34], [30, 42, 10], [55, 42, 10]], chain: [[42, 42, 34], [42, 46, 22], [42, 50, 10]], sep: [[18, 22, 12], [64, 24, 12], [42, 64, 12]], inSep: [[28, 42, 24], [28, 46, 10], [68, 42, 11]], mother: [[34, 42, 28], [30, 46, 12], [56, 42, 18]] };
  K.a6_vennPick = ['तीन शब्दांचा संबंध दाखवणारी वेन आकृती (आकृती)|The Venn diagram for three words (figure)', (R) => {
    const [pt, w] = R.pick(VENN), words = L2(w), others = R.shuffle(Object.keys(VPAT).filter(p => p !== pt)).slice(0, 3), map = {};
    const txt = [pt, ...others].map(p => { const t = LNG(VPAT[p][0], VPAT[p][1]); map[t] = OSVG(VDRAW[p].map(([x, y, r]) => `<circle class="vc" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#111" stroke-width="2"/>`).join(''), ` data-ask="venn" data-rel="${pt}"`); return t; });
    return ofq(q4(R, QQ(`"${words}" या तीन गटांचा संबंध कोणती वेन आकृती योग्य दाखवते?`, `Which Venn diagram best shows the relation among "${words}"?`), txt[0], txt.slice(1),
      [`${words}: ${LNG(VPAT[pt][0], VPAT[pt][1])}`, L2('⚡ आधी विचारा: एक गट दुसऱ्यात पूर्ण येतो का? दोन गटांत काही सामाईक आहे का?|⚡ ask first: is one group fully inside another? do two groups share some members?')]), map); }, 2];
  K.a6_halfPie = ['दिलेला भाग रंगवलेली आकृती ओळखा (35 पैकी 70 …)|Pick the figure with the given part shaded (35 out of 70 …)', (R) => {
    const fr0 = R.pick([[1, 2], [1, 4], [3, 4], [1, 3], [2, 3], [3, 8], [5, 8], [1, 6], [5, 6]]), k = R.ri(3, 12), say = R.r() < 0.5 ? `${fr0[0] * k * 5} / ${fr0[1] * k * 5}` : `${fr0[0]}/${fr0[1]}`;
    const shapes = [], seen = new Set([fr0[0] / fr0[1]]); shapes.push(fr0);
    for (const c of R.shuffle([[1, 2], [1, 4], [3, 4], [1, 3], [2, 3], [3, 8], [5, 8], [1, 6], [5, 6], [2, 5], [3, 5]])) { if (shapes.length >= 4) break; if (!seen.has(c[0] / c[1])) { seen.add(c[0] / c[1]); shapes.push(c); } }
    const pie = ([a, b], cx, cy, r) => Array.from({ length: b }, (_, i) => { const [x1, y1] = at(cx, cy, r, 90 - i * 360 / b), [x2, y2] = at(cx, cy, r, 90 - (i + 1) * 360 / b); return `<path class="sec${i < a ? ' sh' : ''}" d="M${cx},${cy} L${x1},${y1} A${r},${r} 0 0 1 ${x2},${y2} Z" fill="${i < a ? '#f59e0b' : '#fff'}" stroke="#111" stroke-width="1.5"/>`; }).join('');
    const map = {}, txt = shapes.map(f => { const t = `${f[0]}/${f[1]} ${LNG('रंगवलेले', 'shaded')}`; map[t] = OSVG(pie(f, 42, 42, 34), ` data-ask="frac" data-want="${fr0[0]}/${fr0[1]}"`); return t; });
    return ofq(q4(R, QQ(`कोणत्या आकृतीत ${say} एवढा भाग रंगवलेला आहे?`, `In which figure is ${say} of the whole shaded?`), txt[0], txt.slice(1),
      [`${say} = ${fr0[0]}/${fr0[1]}`, L2('⚡ मोठा अपूर्णांक आधी संक्षिप्त करा (35/70 = 1/2), मग भाग मोजा|⚡ reduce the big fraction first (35/70 = 1/2), then count the parts')]), map); }, 1];
  // paper folding: the sheet is folded, holes are punched; the unfolded sheet has every hole reflected in each fold
  K.a6_fold = ['कागदाची घडी व छिद्रे: उघडल्यावर कसा दिसेल? (आकृती)|Paper folding and punching: how does it look when opened? (figure)', (R) => {
    const fd = R.pick(['v', 'h', 'vh', 'd']), n = R.ri(1, 2), H = []; const region = fd === 'v' ? [[2, 4], [0, 4]] : fd === 'h' ? [[0, 4], [2, 4]] : fd === 'vh' ? [[2, 4], [2, 4]] : null;
    for (let t = 0; H.length < n && t < 30; t++) { const x = R.ri(0, 3) + 0.5, y = R.ri(0, 3) + 0.5; if (region ? !(x > region[0][0] && x < region[0][1] && y > region[1][0] && y < region[1][1]) : !(y > x + 0.6)) continue; if (H.some(h => h[0] === x && h[1] === y)) continue; H.push([x, y]); }
    if (H.length < n) return null; const refl = (h, f) => (f === 'v' ? [4 - h[0], h[1]] : f === 'h' ? [h[0], 4 - h[1]] : [h[1], h[0]]);
    const open = f => { let s = H.slice(); for (const c of (f === 'vh' ? ['h', 'v'] : [f])) s = s.concat(s.map(h => refl(h, c))); return s; }, K2 = s => [...new Set(s.map(h => h.join(',')))].sort().join(' ');
    const right = open(fd), cand = [right, H, open(fd === 'v' ? 'h' : fd === 'h' ? 'v' : fd === 'd' ? 'v' : 'v'), open(fd === 'vh' ? 'd' : fd === 'd' ? 'h' : 'vh')];
    const seen = new Set(), C = cand.filter(s => { const k = K2(s); if (seen.has(k)) return false; seen.add(k); return true; }); if (C.length < 4) return null;
    const sq = (s, x0, y0, u) => `<rect x="${x0}" y="${y0}" width="${4 * u}" height="${4 * u}" fill="#fff" stroke="#111" stroke-width="2"/>` + [...new Set(s.map(h => h.join(',')))].map(k => { const [x, y] = k.split(',').map(Number); return `<circle class="hole" cx="${x0 + x * u}" cy="${y0 + y * u}" r="${u * 0.28}" fill="#111"/>`; }).join('');
    const u = 22, L4 = labs(R, 4), corner = (x0, y0) => TXF(x0 - 7, y0 - 2, L4[0], 'font-size="11"') + TXF(x0 + 4 * u + 7, y0 - 2, L4[1], 'font-size="11"') + TXF(x0 + 4 * u + 7, y0 + 4 * u + 10, L4[2], 'font-size="11"') + TXF(x0 - 7, y0 + 4 * u + 10, L4[3], 'font-size="11"');
    const fl = { v: `<line x1="${20 + 2 * u}" y1="14" x2="${20 + 2 * u}" y2="${14 + 4 * u}" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 4"/>`, h: `<line x1="20" y1="${14 + 2 * u}" x2="${20 + 4 * u}" y2="${14 + 2 * u}" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 4"/>`, d: `<line x1="20" y1="14" x2="${20 + 4 * u}" y2="${14 + 4 * u}" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 4"/>` };
    const step1 = `<rect x="20" y="14" width="${4 * u}" height="${4 * u}" fill="#fff" stroke="#111" stroke-width="2"/>` + (fd === 'vh' ? fl.v + fl.h : fl[fd]) + corner(20, 14);
    const last = fd === 'v' ? `<rect x="${200 + 2 * u}" y="14" width="${2 * u}" height="${4 * u}" fill="#fde68a" stroke="#111" stroke-width="2"/>` : fd === 'h' ? `<rect x="200" y="${14 + 2 * u}" width="${4 * u}" height="${2 * u}" fill="#fde68a" stroke="#111" stroke-width="2"/>` : fd === 'vh' ? `<rect x="${200 + 2 * u}" y="${14 + 2 * u}" width="${2 * u}" height="${2 * u}" fill="#fde68a" stroke="#111" stroke-width="2"/>` : `<polygon points="200,14 200,${14 + 4 * u} ${200 + 4 * u},${14 + 4 * u}" fill="#fde68a" stroke="#111" stroke-width="2"/>`;
    const fig = SVG(340, 120, step1 + TXF(150, 62, '→', 'font-size="26"') + `<g class="last" data-u="${u}" data-x0="200" data-y0="14">${last}${H.map(([x, y]) => `<circle class="hole" cx="${200 + x * u}" cy="${14 + y * u}" r="${u * 0.28}" fill="#111"/>`).join('')}</g>`, ` data-ask="fold" data-fold="${fd}"`);
    const FN = { v: ['डावा अर्धा भाग उजव्यावर दुमडला', 'the left half is folded over the right half'], h: ['वरचा अर्धा भाग खालच्यावर दुमडला', 'the top half is folded over the bottom half'], vh: ['आधी डावा भाग उजव्यावर, मग वरचा भाग खालच्यावर दुमडला', 'folded left over right, then top over bottom'], d: ['कोपरा ते कोपरा तिरकी घडी (वरचा त्रिकोण खालच्यावर)', 'folded corner to corner (the upper triangle over the lower one)'] };
    const NMS = [LNG('प्रत्येक घडीत छिद्रांची प्रतिमा', 'holes reflected in every fold'), LNG('फक्त पंच केलेली छिद्रे', 'only the punched holes'), LNG('चुकीच्या घडीतील प्रतिमा', 'reflected in the wrong fold'), LNG('दुसऱ्या घडीतील प्रतिमा', 'reflected in another fold')], map = {};
    C.forEach((s, i) => { map[NMS[i]] = OSVG(sq(s, 20, 20, 11), ` data-ask="fold" data-u="11" data-x0="20" data-y0="20"`); });
    return ofq(q4(R, QQ(`${L4.join('')} हा चौरस कागद: ${FN[fd][0]} आणि ${H.length} ${H.length > 1 ? 'छिद्रे' : 'छिद्र'} पाडले. कागद पूर्ण उघडल्यावर कसा दिसेल?`, `The square sheet ${L4.join('')}: ${FN[fd][1]}, and ${H.length} hole${H.length > 1 ? 's are' : ' is'} punched. How does it look when opened fully?`), NMS[0], NMS.slice(1),
      [LNG('प्रत्येक घडी उघडताना छिद्राची घडीच्या रेषेपलीकडे आरशासारखी प्रतिमा येते', 'each fold, when opened, makes a mirror copy of every hole across the fold line'), `${LNG('एकूण छिद्रे', 'holes in all')} = ${K2(right).split(' ').length}`, L2('⚡ घडी जितक्या थरांची तितकी छिद्रे: एक घडी × 2, दोन घड्या × 4|⚡ as many holes as layers: one fold × 2, two folds × 4')], { fig }), map); }, 2];

  for (const [k, [name, gen, w]] of Object.entries(K)) { S.T[k] = { name: String(name).split('|')[0], gen: (R, L) => gen(R, L || 2) }; S.EN_TYPES && S.EN_TYPES.add(k); S.WEIGHT[k] = w; }
  const A6_FIG = ['a6_fracLine', 'a6_fracShade', 'a6_angleFig', 'a6_reflexFig', 'a6_angleCount', 'a6_triType', 'a6_circleFig', 'a6_sym', 'a6_crossFig', 'a6_cutCorner', 'a6_shaded', 'a6_triArea', 'a6_barSet',
    // J5 Intelligence
    'a6_rotAn', 'a6_sideAn', 'a6_figSer', 'a6_grid3', 'a6_starCount', 'a6_numTree', 'a6_numGrid', 'a6_mirrorFig', 'a6_mirrorText', 'a6_embed', 'a6_oddFig', 'a6_triCount', 'a6_sqCount', 'a6_dice2', 'a6_vennPick', 'a6_halfPie', 'a6_fold'];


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
  // J5: own a6_* kinds in every lesson. Reuse dropped (not class 5 / off topic): r7unitAnalogy (hertz, watt), r7pyramid (symbol
  // pyramid), r7triNum (triangular-number letters); r7capital (an odd-one-out kind) moved from analogy to classification.
  const INTEL = [
    ['a6i_anV', 'शाब्दिक सहसंबंध', 'Verbal analogy', 11.2, 'wordAnalogy', 'a6_anWord a6_anGK a6_anFirst a6_anPair a6_anTwo a6_anRel a6_anPart'],
    ['a6i_anNL', 'संख्या व अक्षर सहसंबंध', 'Number and letter analogy', 8.8, 'analogy letterAnalogy', 'a6_letNum a6_letGroup a6_letRearr a6_alnum a6_numPair'],
    ['a6i_odd', 'वर्गीकरण (गटात न बसणारे)', 'Classification (odd one out)', 12.0, 'wordOdd odd letterOdd groupMatch nestMatch r7figGroup r7capital', 'a6_oddWord a6_oddClass a6_classify a6_oddPair a6_oddMatch a6_oddNum a6_oddLetter'],
    ['a6i_ser', 'मालिका (संख्या व अक्षरे)', 'Series (numbers and letters)', 15.2, 'series wrongTerm letters seriesDown symSeries wrongAlt r7rhythm ga_seriesSq', 'a6_numSer a6_numMiss a6_letSer a6_grpSer a6_gapSer a6_repSer a6_alnumSer'],
    ['a6i_code', 'सांकेतिक भाषा', 'Coding-decoding', 4.8, 'code numCode naming partCode digitCode symTable r7setCode', 'a6_shiftCode a6_revCode a6_swapCode a6_numLetCode a6_wordNum a6_sentCode'],
    ['a6i_math', 'गणितीय तर्क: चिन्हे व अंक-कोडी', 'Mathematical reasoning: symbols and number puzzles', 9.6, 'r7symCalc matrix f:numfig', 'a6_symSub a6_symBal a6_emoji a6_opFind a6_numTree a6_numGrid'],
    ['a6i_order', 'तार्किक व शब्दकोश क्रम', 'Logical and dictionary order', 6.4, 'wordPos alpha', 'a6_seqOrder a6_seqPos a6_dict a6_dictPos a6_alphaPos'],
    ['a6i_rel', 'नातेसंबंध, दिशा व क्रमांक', 'Relations, directions and rank', 6.4, 'relation direction distance rank compare poles compare2 seating r7headstand', 'a6_relChain a6_pointRel a6_sons a6_dirTurn a6_dirFrom a6_dirRename a6_rankRow a6_order5'],
    ['a6i_logic', 'तर्क व समस्या निराकरण', 'Critical thinking and problem solving', 6.4, 'r7syllog r7words calendar festDay r7clock alphaWord r7wordMake letterFreq', 'a6_interval a6_logicAR a6_wordFrom a6_threeStmt a6_calDay a6_alphaCount'],
    ['a6i_figAn', 'आकृती सहसंबंध, मालिका व पूर्ण आकृती', 'Figure analogy, series and completion', 8.8, 'f:analogy f:series f:complete patternPair', 'a6_rotAn a6_sideAn a6_figSer a6_grid3 a6_starCount'],
    ['a6i_figVis', 'आरसा, लपलेली व विजोड आकृती', 'Mirror, embedded and odd figure', 7.2, 'f:mirror f:water f:textmirror f:embed f:odd sameFig', 'a6_mirrorFig a6_mirrorText a6_embed a6_oddFig'],
    ['a6i_figCount', 'आकृती मोजणी, फासा, घडी व वेन', 'Counting figures, dice, folding and Venn', 3.2, 'f:count countPair r7triQuad ga_countTri ga_countQuad f:cube cubePair f:fold f:cut venn f:vennrel', 'a6_triCount a6_sqCount a6_dice2 a6_vennPick a6_halfPie a6_fold'],
  ];

  // English medium only (the paper's Section A in English); names are English. J6 (2026-12-11): own a6e_* kinds from schAisseeEn.js
  // (66 own passages, word bank, grammar banks) next to the reused 4th / 7th English kinds
  const ENGL = [
    ['a6e_comp', 'Reading comprehension', 'Reading comprehension', 15, 'e7Passage enPassage enDialog enAd', 'a6e_pass a6e_note a6e_poem a6e_passStmt'],
    ['a6e_words', 'Synonyms, antonyms and vocabulary', 'Synonyms, antonyms and vocabulary', 15, 'enOpp e7Opp e7Context enSuffix enOppPair', 'a6e_syn a6e_ant a6e_synPair a6e_prefixAnt a6e_oneWord'],
    ['a6e_verb', 'Verbs, tenses and agreement', 'Verbs, tenses and agreement', 13, 'e7Tense enTense enVerbFill', 'a6e_tenseName a6e_vform a6e_tenseFix a6e_v23 a6e_trans a6e_sva a6e_were'],
    ['a6e_noun', 'Nouns, pronouns, number and gender', 'Nouns, pronouns, number and gender', 12, 'enPronoun enCollective enPlural enPluralPair enGender e7OddNoun', 'a6e_nounKind a6e_relPron a6e_pron a6e_collect a6e_plural a6e_gender'],
    ['a6e_adj', 'Adjectives, adverbs and interjections', 'Adjectives, adverbs and interjections', 9, 'e7Adj e7Degree enAdverb e7POS enPos', 'a6e_degree a6e_posFind a6e_advKind a6e_quant a6e_interj'],
    ['a6e_art', 'Articles, prepositions and conjunctions', 'Articles, prepositions and conjunctions', 10, 'enArticle enPrep', 'a6e_anA a6e_art a6e_prep a6e_conj a6e_conjPair'],
    ['a6e_sent', 'Sentence types, question tags and word order', 'Sentence types, question tags and word order', 11, 'e7Tag e7SentType e7Jumble enJumble', 'a6e_tag a6e_stype a6e_jumble a6e_punct'],
    ['a6e_spell', 'Spelling, confusing words and rhyming words', 'Spelling, confusing words and rhyming words', 11, 'enSpell e7Spell enHomophone e7Homo enRhyme enNotRhyme', 'a6e_spell a6e_confuse a6e_silent a6e_rhyme'],
    ['a6e_idiom', 'Idioms, phrases and figures of speech', 'Idioms, phrases and figures of speech', 4, 'e7Phrase e7Simile e7Proverb', 'a6e_idiom a6e_proverb a6e_simile a6e_figure'],
  ];
  // Marathi medium only (Section A in मराठी). J7 (2026-12-11): own a6l_* kinds from schAisseeMr.js (69 own उतारे, word and grammar
  // banks, both paper styles: 2023 real grammar and 2024 translated English forms) next to the reused 4th / 7th मराठी kinds
  const MARATHI = [
    ['a6l_utara', 'उतारा आकलन', 'Passage comprehension', 18, 'mrPassage mrPoem mrDialog mrAd m7mrPassage m7mrCloze', 'a6l_pass a6l_note a6l_poem a6l_passStmt a6l_passNot'],
    ['a6l_jati', 'शब्दांच्या जाती (नाम, सर्वनाम, विशेषण, क्रियापद, अव्यये)', 'Parts of speech', 20, 'mrPron mrAdj mrVerb mrVerbFind mrNounCount m7mrJat m7mrNaam m7mrKeval m7mrKriya', 'a6l_jatFind a6l_jatName a6l_wordJat a6l_namPrakar a6l_sarvFill a6l_vishFill a6l_akarmak a6l_avyayFill a6l_keval'],
    ['a6l_ling', 'लिंग व वचन', 'Gender and number', 12, 'mrGender mrNumber m7mrLing m7mrVachan', 'a6l_lingOlakh a6l_lingBadal a6l_vachan a6l_vachanSame a6l_vachanJod a6l_lingVakya'],
    ['a6l_kal', 'काळ', 'Tenses', 12, 'mrTense m7mrKal', 'a6l_kalOlakh a6l_kalPrakar a6l_kalRoop a6l_kalBadal a6l_kalFix a6l_kalNot'],
    ['a6l_shabd', 'समानार्थी, विरुद्धार्थी व एक शब्द', 'Synonyms, antonyms and one word', 20, 'mrSyn mrNotSyn mrAnt mrNotAnt mrOneWord m7mrSyn m7mrAnt m7mrOneWord', 'a6l_syn a6l_synNot a6l_ant a6l_antPrefix a6l_synPair a6l_oneWord a6l_jod a6l_samas'],
    ['a6l_shuddha', 'शुद्धलेखन, वर्णमाला व शब्दक्रम', 'Spelling, alphabet and word order', 4, 'mrSpell mrOrder mrJumble mrAkWord m7mrSpell', 'a6l_spell a6l_spellWrong a6l_varna a6l_joda a6l_sandhi'],
    ['a6l_vakprachar', 'वाक्प्रचार व म्हणी', 'Idioms and proverbs', 2, 'mrIdiom mrProverb mrAlank m7mrIdiom m7mrProverb', 'a6l_vakArth a6l_vakSent a6l_vakRev a6l_mhanArth a6l_mhanPurna a6l_mhanRev a6l_alank'],
    ['a6l_vakya', 'वाक्यप्रकार, विरामचिन्हे व वाक्य सुधारणा', 'Kinds of sentences, punctuation and correction', 8, 'mrPunct m7mrVakya m7mrViram', 'a6l_vakyaPrakar a6l_viram a6l_tag a6l_upapad a6l_sudhar a6l_tulana'],
    ['a6l_dnyan', 'शब्दज्ञान: महिने, समूहदर्शक शब्द, पिल्ले व आवाज', 'Word knowledge: months, group words, young ones and sounds', 4, 'mrAnimal mrDay mrGroupWord mrGrid', 'a6l_mahine a6l_samuh a6l_pille a6l_awaj a6l_yamak a6l_sankhya a6l_dnyanVakya'],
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
  // J8 (2026-12-11): the GK fact tables come from aisseeData.js (rows: Data\approved\a6g_*.tsv with a source column;
  // question sentences, TF, SPLIT, SEQ, A–R: Data\gk\*.json, both made by E:\AISSEE PAPERS\Data\gk\src\gk_a.cjs). schTet's
  // kit (S.TET.kit) makes every table form (who / what / not / match / stmt / order / ok / bad / tf / two / all / split / ar)
  // for an a6g_* lesson; the a6g_ prefix keeps these rows apart from MAHATET's. A GK lesson with no rows stays "लवकरच".
  const GK_CAT = {}, GK_KEYS = {}, CA_SRC = [];
  {
    const KIT = S.TET && S.TET.kit, GKD = AD.gk || {}, fill = (t, k, v) => String(t).split(`{${k}}`).join(v);
    if (KIT) {
      for (const [key, c] of Object.entries(GKD.cats || {})) {
        if (!KIT.CAT[key]) KIT.cat(key, r => c.who.map(t => fill(t, 'r', r)), l => c.what.map(t => fill(t, 'l', l)), c.not ? l => c.not.map(t => fill(t, 'l', l)) : null, c.head);
        GK_CAT[key] = KIT.CAT[key];
      }
      (AD.rel || []).forEach(r => { if (/^a6g_/.test(r[0]) && GK_CAT[r[1]]) KIT.REL.push(r.slice(0, 4)); });
      // J9: approved current-affairs rows (E:TET PAPERSDataapprovedCA-*.tsv, level AISSEE / दोन्ही, both languages) → a6g_ca,
      // only the last 18 months (548 days) of the phone's date, as MAHATET's vca
      if (GK_CAT.g6ca) { const cut = new Date(Date.now() - 548 * 864e5).toISOString().slice(0, 10); (AD.ca || []).filter(c => c[0] >= cut).forEach(([d, ev, who, src]) => { KIT.REL.push(['a6g_ca', 'g6ca', ev, who]); CA_SRC.push(['a6g_ca', 'g6ca', ev, who, src + ' · ' + d]); }); }
      (GKD.tf || []).forEach(t => KIT.TF.push(t)); (GKD.split || []).forEach(t => KIT.SPLIT.push(t)); (GKD.ar || []).forEach(t => KIT.AR.push(t));
      for (const [k, v] of Object.entries(GKD.seq || {})) KIT.SEQ[k] = v;
      // how often each form comes (GK PYQ 2021–2026: identify ≈ 85 %, match List-I/II and Statement I/II ≈ 10 % and rising in 2026, NOT / order ≈ 5 %)
      const W = { who: 4, what: 4, not: 2, match: 2, stmt: 1, order: 1, ok: 2, bad: 2, tf: 1, two: 2, all: 1, split: 2, ar: 1, ex: 2 };
      const NM = { who: 'ओळखा (उलट प्रश्न)', what: 'ओळखा (थेट प्रश्न)', not: 'संबंधित नसलेले ओळखा', match: 'जोड्या लावा (यादी I / II)', stmt: 'योग्य विधाने (अ, ब, क)', order: 'योग्य क्रम', ok: 'योग्य विधान ओळखा', bad: 'चुकीचे विधान ओळखा', tf: '(अ)–(ड) पैकी योग्य विधाने', two: 'विधान I / विधान II', all: '"वरील सर्व" पर्याय', split: 'गटात न बसणारे / गट ओळखा', ar: 'विधान–कारण (A–R)', ex: 'उदाहरणावरून ओळखा' };
      for (const g of GK) {
        if (!(AD.rel || []).some(r => r[0] === g[0])) continue;
        KIT.AR_LES.add(g[0]);
        const ks = KIT.build(g[0]);
        for (const k of ks) { const f = k.split('_').pop(); if (W[f]) S.WEIGHT[k] = W[f]; if (NM[f] && S.T[k]) S.T[k].name = NM[f]; }
        GK_KEYS[g[0]] = ks; g[4] = ks.join(' ');
      }
    }
  }
  // ── J10 (2026-12-14): the paper's own questions (PYQ), verbatim, with the NTA FINAL key — one kind per lesson, `<lesson>_pyq`.
  // Rows (aisseeData pyq, made by E:\AISSEE PAPERS\Data\pyq\src\pyq-build.cjs): [lesson, src (मराठी), question mr | null,
  // options mr | null, key 0–3, { q, o, src } English | null, steps ('मराठी|English', own words), meta { y, set, n, sec, med, tr }].
  // Marathi medium: rows with Marathi text (the paper's, or our translation marked "भाषांतर" with the English under it);
  // English medium: rows with English text. The paper's options stay in the paper's order (keepOrder). No figure of a paper.
  const PYQ_ROWS = AD.pyq || [];
  const pyqOf = (id, en) => PYQ_ROWS.filter(p => p[0] === id && (en ? p[5] : p[2]));
  function fPyqA(R, id) {
    const en = S.lang === 'en', list = pyqOf(id, en); if (!list.length) return null;
    const p = R.pick(list), E = p[5] || {}, q = en ? E.q : p[2], o = en ? E.o : p[3], src = en ? E.src : p[1], k = p[4];
    const head = en ? `${src} — official answer (NTA final key): (${k + 1}) ${o[k]}` : `${src} — अधिकृत उत्तर (NTA अंतिम उत्तरसूची): (${k + 1}) ${o[k]}`;
    return { q: `⭐ ${src}
${q}`, fig: '', sfig: '', keepOrder: true, options: { A: o[0], B: o[1], C: o[2], D: o[3] }, answer: OPT[k], steps: [head, ...(p[6] || []).map(L2)] };
  }
  for (const rows of [MARATHI, ENGL, MATHS, INTEL, GK]) for (const row of rows) {
    const id = row[0]; if (!PYQ_ROWS.some(p => p[0] === id)) continue;
    const key = `${id}_pyq`; S.T[key] = { name: '⭐ AISSEE चा मूळ प्रश्न (PYQ)', gen: R => fPyqA(R, id) }; S.WEIGHT[key] = 2;
    if (PYQ_ROWS.some(p => p[0] === id && p[5])) S.EN_TYPES && S.EN_TYPES.add(key);
    row[5] = `${row[5] || ''} ${key}`;
  }
  // the paper's order: Section A language, then Maths, Intelligence, GK. Shared subjects need English kinds.
  const SUBJECTS =[['मराठी', MARATHI, 'mr'], ['English', ENGL, 'en'], ['गणित', MATHS, ''], ['बुद्धिमत्ता', INTEL, ''], ['सामान्य ज्ञान', GK, '']];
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
  S.AIS = { AN: ANBY, WCAT: CAT_SRC, SEQ, ESS, DICT: { en: DICT_EN, mr: DICT_MR }, mrKey, FIG: A6_FIG, LESSONS, IDS, NOTES: AD.notes || {}, NOTES_EN: AD.notes_en || {}, REL: (AD.rel || []).map(r => r.slice(0, 4)), PYQ: AD.pyq || [], CAT: GK_CAT, GK_KEYS, GK: AD.gk || {}, SRC: (AD.rel || []).filter(r => /^a6g_/.test(r[0])).concat(CA_SRC), DATA_V: AD.v || '' };
})(this);
