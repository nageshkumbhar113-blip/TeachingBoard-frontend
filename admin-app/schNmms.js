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
      steps: [`✔ उत्तर: ${o[a]}`, ...(WHY.get(o[a]) ? [`कारण: ${WHY.get(o[a])}`] : []), ...tail(id)] };
  }
  for (const id of Object.keys(BANK)) { const k = `n8b_${id.slice(2)}`; S.T[k] = { name: 'पाठावरील प्रश्न (तपासलेला संच)', gen: R => fBank(R, id) }; S.WEIGHT[k] = 3; }
  const bk = id => (BANK[id] ? `n8b_${id.slice(2)}` : '');

  /* ── 1b. own fact tables (jobs J2–J5): E:\NMMS PAPERS\Data\facts\*.cjs → nmmsData.js `facts`. Every row carries its
     reason ("का?") and the book page, so the teacher explains every option: why the right one is right, and whose
     each wrong one is. A lesson's ⚡ trick and its trap come at the end of every explanation (owner 2026-12-17:
     "अनुभवी शिक्षक — कारण सांगणे, step by step, short tricks").
     rel: [lesson, cat, left, right, why, page] · st: [lesson, true, false, why, page] · seq: [lesson, name, items[], why]
     ar: [lesson, A, R, k (0 R explains A · 1 both true, not the reason · 2 A true R false · 3 A false R true), why]
     cats: { key: { head:[l, r], who, what, not } } (who: {r}, what / not: {l}) · tips: { lesson: { trick, trap } } */
  const FX = ND.facts || {}, CATS = FX.cats || {}, TIPS = FX.tips || {};
  const relOf = id => (FX.rel || []).filter(r => r[0] === id), stOf = id => (FX.st || []).filter(r => r[0] === id);
  const seqOf = id => (FX.seq || []).filter(r => r[0] === id), arOf = id => (FX.ar || []).filter(r => r[0] === id);
  const fill = (t, k, v) => String(t).split(`{${k}}`).join(v);
  const pg = p => (p ? ` (पुस्तक ${p})` : '');
  const tail = () => [];   // the lesson's ⚡ trick and trap come in the teacher's block (S.N8.TEACH), not twice
  function opt4(R, q, a, wrong, steps, keep) {
    const ws = [...new Set(wrong.filter(w => w && w !== a))]; if (ws.length < 3) return null;
    const o = keep ? [a, ...ws.slice(0, 3)] : R.shuffle([a, ...R.shuffle(ws).slice(0, 3)]);
    if (keep) { const i = keep.indexOf(a); if (i < 0) return null; return { q, fig: '', sfig: '', keepOrder: true, options: { A: keep[0], B: keep[1], C: keep[2], D: keep[3] }, answer: OPT[i], steps }; }
    return { q, fig: '', sfig: '', options: { A: o[0], B: o[1], C: o[2], D: o[3] }, answer: OPT[o.indexOf(a)], steps };
  }
  // one table of a lesson: left → [rights], right → [lefts]
  function table(id, cat) {
    const rows = relOf(id).filter(r => r[1] === cat), L2R = new Map(), R2L = new Map(), why = new Map();
    for (const [, , l, r, w, p] of rows) { (L2R.get(l) || L2R.set(l, []).get(l)).push(r); (R2L.get(r) || R2L.set(r, []).get(r)).push(l); why.set(l + '\u0001' + r, [w, p]); }
    return { rows, L2R, R2L, why: (l, r) => why.get(l + '\u0001' + r) || ['', ''] };
  }
  const tabsOf = id => [...new Set(relOf(id).map(r => r[1]))].filter(c => CATS[c]);
  const fWhat = (R, id) => { const cat = R.pick(tabsOf(id)); if (!cat) return null; const T = table(id, cat), C = CATS[cat];
    const l = R.pick([...T.L2R.keys()]), rs = T.L2R.get(l), r = R.pick(rs), [w, p] = T.why(l, r);
    const wrong = R.shuffle([...T.R2L.keys()].filter(x => !rs.includes(x))); if (wrong.length < 3) return null;
    const o = opt4(R, fill(R.pick([].concat(C.what)), 'l', l), r, wrong, []); if (!o) return null;
    o.steps = [`✔ ${l} → ${r}${w ? ` — कारण: ${w}` : ''}${pg(p)}`, ...Object.values(o.options).filter(x => x !== r).map(x => `✘ ${x} — हे ${T.R2L.get(x).slice(0, 2).join(' / ')} याच्याशी जुळते`), ...tail(id)];
    return o; };
  const fWho = (R, id) => { const cat = R.pick(tabsOf(id)); if (!cat) return null; const T = table(id, cat), C = CATS[cat];
    const r = R.pick([...T.R2L.keys()]), ls = T.R2L.get(r); if (ls.length > 1 && R.r() < 0.5) return null;
    const l = R.pick(ls), [w, p] = T.why(l, r), wrong = R.shuffle([...T.L2R.keys()].filter(x => !ls.includes(x))); if (wrong.length < 3) return null;
    const o = opt4(R, fill(R.pick([].concat(C.who)), 'r', r), l, wrong, []); if (!o) return null;
    o.steps = [`✔ ${l} → ${r}${w ? ` — कारण: ${w}` : ''}${pg(p)}`, ...Object.values(o.options).filter(x => x !== l).map(x => `✘ ${x} → ${T.L2R.get(x).slice(0, 2).join(' / ')}`), ...tail(id)];
    return o; };
  // "which is NOT …": a template with {l} → three rights of one left + one other right; with {r} → three lefts of one
  // right (a class: रासायनिक बदल) + one left of another class
  const fNotR = (R, id, cat) => { const T = table(id, cat), C = CATS[cat], tpl = [].concat(C.not).find(t => t.includes('{r}'));
    const r = R.pick([...T.R2L.keys()].filter(x => T.R2L.get(x).length >= 3)); if (!r || !tpl) return null;
    const pure = [...T.L2R.values()].every(v => v.length === 1), cls = x => T.L2R.get(x).find(y => y !== r && (pure || T.R2L.get(y).length >= 2)); // the odd one must belong to another class (never a row whose class the book does not give)
    const ls = T.R2L.get(r), odd = R.pick([...T.L2R.keys()].filter(x => !T.L2R.get(x).includes(r) && cls(x))); if (!odd) return null;
    const o = opt4(R, fill(tpl, 'r', r), odd, R.shuffle(ls), []); if (!o) return null;
    o.steps = [`✔ ${odd} → ${cls(odd)}${(() => { const [w] = T.why(odd, cls(odd)); return w ? ` (कारण: ${w})` : ''; })()}`, ...Object.values(o.options).filter(x => x !== odd).map(x => { const [w] = T.why(x, r); return `• ${x} — ${r}${w ? ` (${w})` : ''}`; })];
    return o; };
  const notMode = (id, c) => { const t = [].concat(CATS[c].not || []); if (!t.length) return ''; const T = table(id, c);
    if (t.some(x => x.includes('{r}'))) return [...T.R2L.values()].some(v => v.length >= 3) ? 'r' : '';
    return [...T.L2R.values()].some(v => v.length >= 3) ? 'l' : ''; };
  const fNot = (R, id) => { const cs = tabsOf(id).filter(c => notMode(id, c)); const c0 = R.pick(cs); if (!c0) return null; if (notMode(id, c0) === 'r') return fNotR(R, id, c0); const cat = c0; if (!cat) return null; const T = table(id, cat), C = CATS[cat];
    const l = R.pick([...T.L2R.keys()].filter(x => T.L2R.get(x).length >= 3)); if (!l) return null;
    const rs = T.L2R.get(l), odd = R.pick([...T.R2L.keys()].filter(x => !rs.includes(x))); if (!odd) return null;
    const o = opt4(R, fill(R.pick([].concat(C.not).filter(t => t.includes('{l}'))), 'l', l), odd, R.shuffle(rs), []); if (!o) return null;
    o.steps = [`✔ ${odd} — हे ${l} याचे नाही; ते ${T.R2L.get(odd).slice(0, 2).join(' / ')} याचे आहे`, ...Object.values(o.options).filter(x => x !== odd).map(x => { const [w] = T.why(l, x); return `• ${x} — ${l} याचेच${w ? ` (${w})` : ''}`; }), ...tail(id)];
    return o; };
  const fMatch = (R, id) => { const cat = R.pick(tabsOf(id)); if (!cat) return null; const T = table(id, cat), C = CATS[cat];
    const ls = R.shuffle([...T.L2R.keys()]), pick = [];
    for (const l of ls) { const r = R.pick(T.L2R.get(l)); if (pick.some(([pl, pr]) => pr === r || T.L2R.get(l).includes(pr) || T.L2R.get(pl).includes(r))) continue; pick.push([l, r]); if (pick.length === 4) break; }
    if (pick.length < 4) return null;
    let ro = R.shuffle([0, 1, 2, 3]); if (ro.join() === '0,1,2,3') ro = [1, 3, 0, 2]; const NUM = ['i', 'ii', 'iii', 'iv'], AB = ['अ', 'ब', 'क', 'ड'], key = pick.map((_, i) => NUM[ro.indexOf(i)]), s = k => k.map((n, i) => `${AB[i]}-${n}`).join(', ');
    const wrong = new Set(); for (let t = 0; wrong.size < 3 && t < 60; t++) { const p = R.shuffle(key.slice()); if (p.join() !== key.join()) wrong.add(s(p)); }
    const q = `जोड्या लावा:\nस्तंभ I (${C.head[0]}):\n${pick.map((p, i) => `(${AB[i]}) ${p[0]}`).join('\n')}\nस्तंभ II (${C.head[1]}):\n${ro.map((j, i) => `(${NUM[i]}) ${pick[j][1]}`).join('\n')}`;
    const o = opt4(R, q, s(key), [...wrong], []); if (!o) return null;
    o.steps = [...pick.map(([l, r], i) => { const [w] = T.why(l, r); return `(${AB[i]}) ${l} → ${r}${w ? ` — ${w}` : ''}`; })];
    return o; };
  // statements: ok = the one true of four, bad = the one false of four (a false one = a true fact with one word changed)
  const fOkBad = (R, id, bad) => { const S4 = stOf(id); if (S4.length < 4) return null;
    const pick = R.shuffle(S4).slice(0, 4), odd = pick[0];
    const show = pick.map((s, i) => (i === 0 ? (bad ? s[2] : s[1]) : (bad ? s[1] : s[2])));
    const q = bad ? 'खालीलपैकी चुकीचे विधान कोणते?' : 'खालीलपैकी योग्य विधान कोणते?';
    const o = opt4(R, q, show[0], show.slice(1), []); if (!o) return null;
    o.steps = [bad ? `✔ चुकीचे: "${odd[2]}" — बरोबर विधान: ${odd[1]}${odd[3] ? ` (कारण: ${odd[3]})` : ''}${pg(odd[4])}` : `✔ योग्य: "${odd[1]}"${odd[3] ? ` — कारण: ${odd[3]}` : ''}${pg(odd[4])}`,
      ...pick.slice(1).map(s => (bad ? `• "${s[1]}" — बरोबर` : `✘ "${s[2]}" — चूक; खरे: ${s[1]}`)), ...tail(id)];
    return o; };
  const fTwo = (R, id) => { const S4 = stOf(id); if (S4.length < 2) return null;
    const [a, b] = R.shuffle(S4).slice(0, 2), ta = R.r() < 0.5, tb = R.r() < 0.5, k = ta && tb ? 2 : ta ? 0 : tb ? 1 : 3;
    const keep = ['फक्त विधान I बरोबर', 'फक्त विधान II बरोबर', 'विधान I व II दोन्ही बरोबर', 'दोन्ही विधाने चूक'];
    const o = opt4(R, `विधान I: ${ta ? a[1] : a[2]}\nविधान II: ${tb ? b[1] : b[2]}\nयोग्य पर्याय निवडा.`, keep[k], keep.filter((_, i) => i !== k), [], keep); if (!o) return null;
    o.steps = [[a, ta, 'I'], [b, tb, 'II']].map(([s, t, n]) => (t ? `विधान ${n} बरोबर${s[3] ? ` — ${s[3]}` : ''}` : `विधान ${n} चूक — खरे: ${s[1]}`)).concat(tail(id).filter(x => !/^युक्ती/.test(x)));
    return o; };
  const fAll = (R, id) => { const S4 = stOf(id); if (S4.length < 4) return null;
    const pick = R.shuffle(S4).slice(0, 4), tr = pick.map(() => R.r() < 0.6); if (!tr.some(Boolean)) tr[0] = true;
    const AB = ['अ', 'ब', 'क', 'ड'], set = tr.map((t, i) => (t ? i : -1)).filter(i => i >= 0);
    const say = s => (s.length === 4 ? 'सर्व (अ), (ब), (क), (ड)' : `फक्त ${s.map(i => `(${AB[i]})`).join(', ')}`);
    const cand = [[0, 1, 2, 3], [0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3], [0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3], [0], [1], [2], [3]].filter(c => say(c) !== say(set));
    const q = `खालीलपैकी योग्य विधाने कोणती?\n${pick.map((s, i) => `(${AB[i]}) ${tr[i] ? s[1] : s[2]}`).join('\n')}`;
    const o = opt4(R, q, say(set), R.shuffle(cand).slice(0, 6).map(say), []); if (!o) return null;
    o.steps = [...pick.map((s, i) => (tr[i] ? `(${AB[i]}) बरोबर${s[3] ? ` — ${s[3]}` : ''}` : `(${AB[i]}) चूक — खरे: ${s[1]}`)), ...tail(id)];
    return o; };
  const fOrder = (R, id) => { const sq = R.pick(seqOf(id)); if (!sq) return null; const [, name, items, why] = sq, n = Math.min(4, items.length);
    const st = R.ri(0, items.length - n), part = items.slice(st, st + n), AB = ['अ', 'ब', 'क', 'ड'], shown = R.shuffle(part.map((x, i) => i));
    const lab = shown.map((j, i) => [AB[i], part[j]]), right = part.map(x => AB[lab.findIndex(z => z[1] === x)]).join(', ');
    const wrong = new Set(); for (let t = 0; wrong.size < 3 && t < 60; t++) { const p = R.shuffle(right.split(', ')); if (p.join(', ') !== right) wrong.add(p.join(', ')); }
    const o = opt4(R, `${name} — योग्य क्रम लावा:\n${lab.map(([a, x]) => `(${a}) ${x}`).join('\n')}`, right, [...wrong], []); if (!o) return null;
    o.steps = [`योग्य क्रम: ${part.join(' → ')}`, why ? `कारण: ${why}` : '', ...tail(id).filter(x => !/^युक्ती/.test(x))].filter(Boolean);
    return o; };
  const fAr = (R, id) => { const a = R.pick(arOf(id)); if (!a) return null; const [, A, Rr, k, why] = a;
    const keep = ['(A) व (R) दोन्ही बरोबर आणि (R) हे (A) चे योग्य स्पष्टीकरण', '(A) व (R) दोन्ही बरोबर, पण (R) हे (A) चे स्पष्टीकरण नाही', '(A) बरोबर, (R) चूक', '(A) चूक, (R) बरोबर'];
    const o = opt4(R, `विधान (A): ${A}\nकारण (R): ${Rr}\nयोग्य पर्याय निवडा.`, keep[k], keep.filter((_, i) => i !== k), [], keep); if (!o) return null;
    o.steps = [why, ...tail(id).filter(x => !/^युक्ती/.test(x))].filter(Boolean);
    return o; };
  const FFORMS = { what: ['माहिती ओळखा (थेट)', fWhat, 4], who: ['माहिती ओळखा (उलट)', fWho, 3], not: ['न जुळणारे ओळखा', fNot, 2], match: ['जोड्या लावा', fMatch, 2],
    ok: ['योग्य विधान ओळखा', (R, id) => fOkBad(R, id, false), 2], bad: ['चुकीचे विधान ओळखा', (R, id) => fOkBad(R, id, true), 3], two: ['विधान I / II', fTwo, 2],
    all: ['योग्य विधाने (अ)–(ड)', fAll, 1], order: ['योग्य क्रम', fOrder, 2], ar: ['विधान–कारण (A–R)', fAr, 1] };
  const FACT_KEYS = {};
  for (const id of new Set([...(FX.rel || []), ...(FX.st || []), ...(FX.seq || []), ...(FX.ar || [])].map(r => r[0]))) {
    const ks = [];
    for (const [f, [nm, fn, w]] of Object.entries(FFORMS)) {
      const ok = f === 'order' ? seqOf(id).length : f === 'ar' ? arOf(id).length : ['ok', 'bad', 'two', 'all'].includes(f) ? stOf(id).length >= (f === 'two' ? 2 : 4)
        : f === 'not' ? tabsOf(id).some(c => notMode(id, c)) : f === 'match' ? tabsOf(id).some(c => table(id, c).L2R.size >= 4) : tabsOf(id).length;
      if (!ok) continue;
      const k = `n8f_${id.slice(2)}_${f}`; S.T[k] = { name: nm, gen: R => fn(R, id) }; S.WEIGHT[k] = w; ks.push(k);
    }
    FACT_KEYS[id] = ks;
  }
  const fk = id => (FACT_KEYS[id] || []).join(' ');
  // the checked bank's explanation: the fact row whose right / left is the bank's answer gives the reason
  const WHY = new Map(); for (const [, , l, r, w, p] of FX.rel || []) if (w) { WHY.set(r, `${l} → ${r} — ${w}${pg(p)}`); if (!WHY.has(l)) WHY.set(l, `${l} → ${r} — ${w}${pg(p)}`); }
  for (const [, t, , w, p] of FX.st || []) if (w) WHY.set(t, `${t} — ${w}${pg(p)}`);

  /* ── 2. reused fact-table kinds (MAHATET Paper 2, Balbharati 6th–8th) — only the plain forms, never TET PYQ / pedagogy ── */
  const TC_FORMS = ['who', 'what', 'not', 'match', 'stmt', 'order', 'ok', 'bad', 'tf', 'two', 'all', 'split'];
  /* ── 1c. science calculations (J3): every sum solved step by step with the reason of each step; wrong options are the
     mistakes children really make (forgot +32, used the mirror angle, took A as neutrons…). The teacher block (XT) gives
     the idea, a second quick way, the usual trap and the exam tip. Keys n8x_<topic>. ── */
  const XT = {}, X = (k, name, w, teach, gen) => { S.T[k] = { name, gen }; S.WEIGHT[k] = w; XT[k] = teach; };
  const nf = v => String(Math.round(v * 100) / 100).replace(/\.0+$/, '');
  const pickW = (R, a, list) => R.shuffle([...new Set(list.map(String).filter(x => x !== String(a)))]);

  X('n8x_temp', 'तापमान: °C, °F व K रूपांतर', 3, {
    idea: '°C व °F यांचा संबंध (F − 32) ÷ 9 = C ÷ 5; केल्व्हिनसाठी फक्त 273 मिळवा.',
    easy: 'झटपट: °C → °F = दुप्पट करा, 10% वजा करा, 32 मिळवा (40 → 80 − 8 + 32 = 104). °F → °C = आधी 32 वजा, मग × 5 ÷ 9.',
    trap: '°F → °C करताना आधी 32 वजा करायचे — नंतर नाही. K = °C + 273 (वजा नाही).',
    tip: 'पर्यायांत "+32 विसरलेले" व "273 वजा केलेले" आकडे मुद्दाम असतात; उत्तर पुन्हा उलटे तपासा.' }, R => {
    const t = R.pick(['c2f', 'f2c', 'c2k', 'k2c', 'same']);
    if (t === 'c2f') { const c = R.pick([-40, -10, -5, 0, 5, 10, 15, 20, 25, 30, 35, 37, 40, 45, 50, 60, 100]), f = c * 9 / 5 + 32;
      return opt4(R, `${c} °C म्हणजे किती °F?`, `${nf(f)} °F`, pickW(R, `${nf(f)} °F`, [`${nf(c * 9 / 5)} °F`, `${nf(c * 5 / 9 + 32)} °F`, `${nf((c + 32) * 9 / 5)} °F`, `${nf(f + 10)} °F`]),
        [`सूत्र: F = C × 9 ÷ 5 + 32 (कारण: 1 °C वाढ = 1.8 °F वाढ, आणि °F ची सुरुवात 32 पासून)`, `C × 9 ÷ 5 = ${c} × 9 ÷ 5 = ${nf(c * 9 / 5)}`, `त्यात 32 मिळवा: ${nf(c * 9 / 5)} + 32 = ${nf(f)} °F`]); }
    if (t === 'f2c') { const c = R.pick([-40, -10, 0, 5, 10, 20, 25, 30, 35, 40, 45, 50, 100]), f = c * 9 / 5 + 32;
      return opt4(R, `${nf(f)} °F म्हणजे किती °C?`, `${c} °C`, pickW(R, `${c} °C`, [`${nf(f * 5 / 9)} °C`, `${nf((f + 32) * 5 / 9)} °C`, `${nf((f - 32) * 9 / 5)} °C`, `${c + 5} °C`]),
        [`सूत्र: C = (F − 32) × 5 ÷ 9`, `आधी 32 वजा करा (°F ची सुरुवात 32 पासून): ${nf(f)} − 32 = ${nf(f - 32)}`, `मग × 5 ÷ 9: ${nf(f - 32)} × 5 ÷ 9 = ${c} °C`]); }
    if (t === 'c2k') { const c = R.pick([-73, -23, 0, 7, 17, 23, 27, 37, 50, 77, 100, 127]), k = c + 273;
      return opt4(R, `${c} °C म्हणजे किती केल्व्हिन (K)? (K = °C + 273 घ्या)`, `${k} K`, pickW(R, `${k} K`, [`${c - 273} K`, `${273 - c} K`, `${k + 100} K`, `${c} K`]),
        [`केल्व्हिन मोजपट्टी −273 °C पासून सुरू होते, म्हणून °C मध्ये 273 मिळवतात`, `K = ${c} + 273 = ${k} K`]); }
    if (t === 'k2c') { const c = R.pick([-73, -23, 0, 27, 37, 50, 77, 100, 127, 227]), k = c + 273;
      return opt4(R, `${k} K म्हणजे किती °C? (K = °C + 273 घ्या)`, `${c} °C`, pickW(R, `${c} °C`, [`${k + 273} °C`, `${273 - k} °C`, `${c + 10} °C`, `${k} °C`]),
        [`°C = K − 273 (K मधून 273 काढले की °C)`, `${k} − 273 = ${c} °C`]); }
    return opt4(R, 'कोणत्या तापमानाला सेल्सिअस व फॅरेनहाईट मोजपट्टीवरील आकडा सारखाच असतो?', '−40°', ['0°', '32°', '−32°', '100°', '273°'],
      ['F = C असे मानू: (C − 32) ÷ 9 = C ÷ 5', '5C − 160 = 9C, म्हणून 4C = −160', 'C = −40, म्हणून −40 °C = −40 °F']);
  });

  X('n8x_heat', 'उष्णता = वस्तुमान × तापमानवाढ (पाणी)', 2, {
    idea: '1 ग्रॅम पाणी 1 °C ने तापवायला 1 कॅलरी लागते, म्हणून पाण्यासाठी उष्णता (cal) = वस्तुमान (g) × तापमानवाढ (°C).',
    easy: 'आधी kg चे g करा (× 1000), तापमानवाढ = मोठे − लहान; मग सरळ गुणाकार. ज्यूल हवे असतील तर × 4.18.',
    trap: 'तापमानवाढ म्हणजे शेवटचे तापमान नव्हे — फरक घ्या. kg तसेच ठेवल्यास उत्तर 1000 पट लहान येते.',
    tip: 'प्रश्नात काय विचारले — उष्णता, वस्तुमान की तापमानवाढ — ते ठरवून सूत्र उलटे फिरवा.' }, R => {
    const t = R.pick(['q', 'q', 'm', 'dt']);
    if (t === 'q') { const kg = R.pick([0.5, 1, 1.5, 2, 2.5]), t1 = R.pick([10, 15, 20, 25, 30]), t2 = t1 + R.pick([10, 20, 30, 40, 50]), g = kg * 1000, q = g * (t2 - t1);
      return opt4(R, `${kg} kg पाण्याचे तापमान ${t1} °C पासून ${t2} °C पर्यंत वाढवायला किती उष्णता (कॅलरीत) लागेल?`, `${q} cal`, pickW(R, `${q} cal`, [`${kg * (t2 - t1)} cal`, `${g * t2} cal`, `${g * (t2 + t1)} cal`, `${q * 2} cal`]),
        [`वस्तुमान ग्रॅममध्ये: ${kg} kg = ${g} g (कॅलरीची व्याख्या ग्रॅमवर आहे)`, `तापमानवाढ = ${t2} − ${t1} = ${t2 - t1} °C`, `उष्णता = ${g} × ${t2 - t1} = ${q} cal`]); }
    if (t === 'm') { const m = R.pick([20, 30, 40, 50, 60, 80, 100]), d = R.pick([5, 10, 15, 20]), q = m * d;
      return opt4(R, `${q} cal उष्णता दिल्यावर पाण्याचे तापमान ${d} °C ने वाढले. पाण्याचे वस्तुमान किती?`, `${m} g`, pickW(R, `${m} g`, [`${q * d} g`, `${q + d} g`, `${q - d} g`, `${m * 2} g`]),
        ['उष्णता = वस्तुमान × तापमानवाढ, म्हणून वस्तुमान = उष्णता ÷ तापमानवाढ', `${q} ÷ ${d} = ${m} g`]); }
    const m = R.pick([50, 100, 200, 250, 500]), d = R.pick([4, 5, 8, 10, 20]), q = m * d;
    return opt4(R, `${m} g पाण्याला ${q} cal उष्णता दिली. पाण्याचे तापमान किती अंशांनी वाढेल?`, `${d} °C`, pickW(R, `${d} °C`, [`${q * m} °C`, `${q - m} °C`, `${d * 10} °C`, `${d + 5} °C`]),
      ['तापमानवाढ = उष्णता ÷ वस्तुमान', `${q} ÷ ${m} = ${d} °C`]);
  });

  X('n8x_reflect', 'परावर्तन: कोन काढणे', 3, {
    idea: 'सर्व कोन स्तंभिकेपासून (आरशाला लंब) मोजतात आणि आपतन कोन = परावर्तन कोन.',
    easy: 'आरशाशी कोन दिला → 90 मधून वजा करा. दोन किरणांतील कोन दिला → अर्धा करा. आपतन कोन दिला → दोन किरणांतील कोन = दुप्पट.',
    trap: 'आरसा व किरण यांतील कोन हाच आपतन कोन नाही — तो 90 मधून वजा करावा लागतो.',
    tip: 'आधी आकृती मनात काढा: आरसा आडवा, स्तंभिका उभी; मग कोणता कोन दिला ते ठरवा.' }, R => {
    const t = R.pick(['mirror', 'between', 'i2r', 'r2mirror']), a = R.pick([20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70]);
    if (t === 'mirror') return opt4(R, `सपाट आरसा व आपाती किरण यांतील कोन ${a}° आहे. परावर्तन कोन किती?`, `${90 - a}°`, pickW(R, `${90 - a}°`, [`${a}°`, `${2 * a}°`, `${180 - a}°`, `${90 + a}°`]),
      ['स्तंभिका आरशाला 90° करते', `आपतन कोन = 90° − ${a}° = ${90 - a}°`, `परावर्तनाच्या नियमाने परावर्तन कोन = आपतन कोन = ${90 - a}°`]);
    if (t === 'between') { const b = 2 * a > 170 ? 80 : 2 * a;
      return opt4(R, `आपाती किरण व परावर्तित किरण यांतील कोन ${b}° आहे. आपतन कोन किती?`, `${b / 2}°`, pickW(R, `${b / 2}°`, [`${b}°`, `${90 - b / 2}°`, `${2 * b}°`, `${180 - b}°`]),
        ['दोन किरणांतील कोन = आपतन कोन + परावर्तन कोन', 'हे दोन्ही समान, म्हणून 2 × आपतन कोन = दिलेला कोन', `आपतन कोन = ${b} ÷ 2 = ${b / 2}°`]); }
    if (t === 'i2r') return opt4(R, `आपतन कोन ${a}° असल्यास आपाती किरण व परावर्तित किरण यांतील कोन किती?`, `${2 * a}°`, pickW(R, `${2 * a}°`, [`${a}°`, `${90 - a}°`, `${180 - 2 * a}°`, `${90 + a}°`]),
      [`परावर्तन कोन = आपतन कोन = ${a}°`, `दोन किरणांतील कोन = ${a}° + ${a}° = ${2 * a}°`]);
    return opt4(R, `${a}° आपतन कोनाचा प्रकाशकिरण परावर्तित झाल्यावर आरशाशी किती अंशाचा कोन करेल?`, `${90 - a}°`, pickW(R, `${90 - a}°`, [`${a}°`, `${2 * a}°`, `${180 - a}°`, `${90 + a}°`]),
      [`परावर्तन कोन = ${a}° (स्तंभिकेपासून)`, `आरसा स्तंभिकेशी 90° करतो, म्हणून आरशाशी कोन = 90° − ${a}° = ${90 - a}°`]);
  });

  X('n8x_press', 'दाब, घनता व प्लावक बल', 3, {
    idea: 'दाब = बल ÷ क्षेत्रफळ; घनता = वस्तुमान ÷ आकारमान; सापेक्ष घनता = पदार्थाची घनता ÷ पाण्याची घनता.',
    easy: 'तरंगेल की बुडेल? फक्त घनता पाहा: 1 g/cm³ पेक्षा जास्त = बुडते, कमी = तरंगते. पाण्यात वजन = हवेतील वजन − बाजूला सारलेल्या पाण्याचे वजन.',
    trap: 'cm² चे m² करताना 10⁻⁴ ने गुणा; क्षेत्रफळ जितके लहान तितका दाब जास्त — मोठा नाही.',
    tip: 'एकके आधी एकसारखी करा (N, m²); मग भागाकार.' }, R => {
    const t = R.pick(['p', 'block', 'rd', 'float', 'water']);
    if (t === 'p') { const A = R.pick([0.25, 0.5, 2, 4, 5]), p = R.pick([20, 40, 50, 100, 200]), F = A * p;
      return opt4(R, `${nf(F)} N वजनाची पेटी ${A} m² तळावर ठेवली आहे. तिचा फळीवर दाब किती?`, `${p} N/m²`, pickW(R, `${p} N/m²`, [`${nf(F * A)} N/m²`, `${nf(A / F)} N/m²`, `${nf(F + A)} N/m²`, `${p * 10} N/m²`]),
        ['दाब = बल ÷ क्षेत्रफळ', `${nf(F)} ÷ ${A} = ${p} N/m² (Pa)`]); }
    if (t === 'block') { const [l, b, h] = R.pick([[50, 20, 10], [40, 20, 10], [30, 20, 10], [60, 30, 10]]);
      const faces = [[`${l} cm × ${b} cm`, l * b], [`${l} cm × ${h} cm`, l * h], [`${b} cm × ${h} cm`, b * h]];
      return opt4(R, `${l} cm × ${b} cm × ${h} cm आकाराचा ठोकळा टेबलावर कोणत्या पृष्ठभागावर ठेवल्यास दाब सर्वांत जास्त असेल?`, `${b} cm × ${h} cm पृष्ठभागावर`,
        [`${l} cm × ${b} cm पृष्ठभागावर`, `${l} cm × ${h} cm पृष्ठभागावर`, 'तिन्हींवर सारखाच'],
        [...faces.map(([n, a]) => `${n} = ${a} cm²`), 'वजन तेच; क्षेत्रफळ जितके कमी तितका दाब जास्त', `सर्वांत लहान पृष्ठभाग ${b} × ${h} = ${b * h} cm², म्हणून तिथे दाब सर्वांत जास्त`]); }
    if (t === 'rd') { const r = R.pick([2.5, 2.7, 7.8, 7.85, 8.5, 10.8, 11.3, 13.6]);
      return opt4(R, `एका धातूची घनता ${nf(r * 1000)} kg/m³ आहे. पाण्याची घनता 1000 kg/m³ असल्यास धातूची सापेक्ष घनता किती?`, nf(r), pickW(R, nf(r), [`${nf(r * 1000)} kg/m³`, nf(r * 10), nf(r / 10), `${nf(r)} kg/m³`]),
        ['सापेक्ष घनता = पदार्थाची घनता ÷ पाण्याची घनता', `${nf(r * 1000)} ÷ 1000 = ${nf(r)}`, 'दोन घनतांचे गुणोत्तर, म्हणून याला एकक नाही']); }
    if (t === 'float') { const v = R.pick([20, 25, 40, 50, 100, 350]), m = R.pick([v / 2, v * 0.8, v * 1.4, v * 2.5, v + 150]), d = m / v;
      const a = d > 1 ? 'बुडेल' : 'तरंगेल';
      return opt4(R, `एका वस्तूचे वस्तुमान ${nf(m)} g व आकारमान ${v} cm³ आहे. पाण्याची घनता 1 g/cm³ असल्यास ती पाण्यात तरंगेल की बुडेल?`, a,
        [d > 1 ? 'तरंगेल' : 'बुडेल', 'अर्धी बुडेल, अर्धी तरंगेल', 'सांगता येणार नाही'],
        [`घनता = वस्तुमान ÷ आकारमान = ${nf(m)} ÷ ${v} = ${nf(d)} g/cm³`, d > 1 ? `${nf(d)} > 1 — पाण्यापेक्षा घन, म्हणून वजन प्लावक बलापेक्षा जास्त → बुडेल` : `${nf(d)} < 1 — पाण्यापेक्षा हलकी, म्हणून प्लावक बल पुरेसे → तरंगेल`], ['तरंगेल', 'बुडेल', 'अर्धी बुडेल, अर्धी तरंगेल', 'सांगता येणार नाही']); }
    const w = R.pick([100, 150, 200, 250, 300]), d = R.pick([2, 2.5, 4, 5]), v = w / d;
    return opt4(R, `एका दगडाचे हवेतील वजन ${w} g आहे व त्याची घनता ${d} g/cm³ आहे. पूर्ण पाण्यात बुडवल्यावर त्याचे वजन किती भरेल?`, `${nf(w - v)} g`, pickW(R, `${nf(w - v)} g`, [`${nf(v)} g`, `${w} g`, `${nf(w + v)} g`, `${nf(w / 2)} g`]),
      [`आकारमान = वजन ÷ घनता = ${w} ÷ ${d} = ${nf(v)} cm³`, `आर्किमिडीज: तो ${nf(v)} cm³ पाणी बाजूला सारतो, म्हणजे ${nf(v)} g चे प्लावक बल`, `पाण्यातील वजन = ${w} − ${nf(v)} = ${nf(w - v)} g`]);
  });

  const EL = [['H', 'हायड्रोजन', 1, 1], ['He', 'हेलियम', 2, 4], ['Li', 'लिथियम', 3, 7], ['C', 'कार्बन', 6, 12], ['N', 'नायट्रोजन', 7, 14], ['O', 'ऑक्सिजन', 8, 16], ['F', 'फ्लुओरीन', 9, 19], ['Ne', 'निऑन', 10, 20],
    ['Na', 'सोडिअम', 11, 23], ['Mg', 'मॅग्नेशिअम', 12, 24], ['Al', 'अॅल्युमिनिअम', 13, 27], ['S', 'सल्फर', 16, 32], ['Cl', 'क्लोरीन', 17, 35], ['Ar', 'अरगॉन', 18, 40], ['K', 'पोटॅशिअम', 19, 39], ['Ca', 'कॅल्शिअम', 20, 40]];
  const conf = z => { const o = []; for (const c of [2, 8, 8, 2]) { if (z <= 0) break; o.push(Math.min(c, z)); z -= c; } return o; };
  const valOf = z => { const v = conf(z).slice(-1)[0], full = [2, 10, 18].includes(z); return full ? 0 : v <= 4 ? v : 8 - v; };
  X('n8x_atom', 'अणू: प्रोटॉन, न्यूट्रॉन, संरूपण, संयुजा', 3, {
    idea: 'Z = प्रोटॉन = इलेक्ट्रॉन (उदासीन अणू); A = प्रोटॉन + न्यूट्रॉन; न्यूट्रॉन = A − Z. कवचे K 2, L 8, M 8 अशी भरतात.',
    easy: 'संयुजा: शेवटच्या कवचात x इलेक्ट्रॉन; x ≤ 4 तर संयुजा x, x > 4 तर 8 − x; पूर्ण कवच = 0.',
    trap: 'A हाच न्यूट्रॉनांचा आकडा नाही; आणि Cl (2, 8, 7) ची संयुजा 7 नव्हे — 8 − 7 = 1.',
    tip: 'संरूपणातील आकड्यांची बेरीज = अणुअंक — पर्याय पडताळायला हे पुरे.' }, R => {
    const [sy, nm, z, a] = R.pick(EL.filter(e => e[2] > 1)), t = R.pick(['n', 'e', 'conf', 'val', 'z']), c = conf(z).join(', ');
    if (t === 'n') return opt4(R, `${nm} (${sy}) चा अणुअंक ${z} व अणुवस्तुमानांक ${a} आहे. त्याच्या केंद्रकात न्यूट्रॉन किती?`, String(a - z), pickW(R, String(a - z), [a, z, a + z, a - z + 1, a - z - 1]),
      ['अणुवस्तुमानांक A = प्रोटॉन + न्यूट्रॉन; अणुअंक Z = प्रोटॉन', `न्यूट्रॉन = A − Z = ${a} − ${z} = ${a - z}`]);
    if (t === 'e') return opt4(R, `${nm} (${sy}) चा अणुअंक ${z} आहे. उदासीन अणूत इलेक्ट्रॉन किती?`, String(z), pickW(R, String(z), [a, a - z, z + 1, z - 1, 2 * z]),
      ['अणू उदासीन — म्हणून इलेक्ट्रॉन = प्रोटॉन', `प्रोटॉन = अणुअंक = ${z}, म्हणून इलेक्ट्रॉन = ${z}`]);
    if (t === 'conf') { const wr = [conf(z + 1).join(', '), conf(z - 1).join(', '), z > 10 ? `2, ${z - 2}` : `${z}`, z > 2 ? `${Math.min(z, 8)}, ${Math.max(z - 8, 0)}`.replace(/, 0$/, '') : '1, 1'];
      return opt4(R, `${nm} (अणुअंक ${z}) चे इलेक्ट्रॉन संरूपण कोणते?`, c, pickW(R, c, wr),
        [`${z} इलेक्ट्रॉन भरायचे: K कवचात जास्तीत जास्त 2, L मध्ये 8, मग M मध्ये`, `म्हणून ${c} (बेरीज ${z} — बरोबर)`]); }
    if (t === 'val') { const v = valOf(z), last = conf(z).slice(-1)[0];
      return opt4(R, `${nm} (अणुअंक ${z}) ची संयुजा किती?`, String(v), pickW(R, String(v), [last, 8 - last, v + 1, 0, 4].filter(x => x >= 0)),
        [`संरूपण ${c}; बाह्यतम कवचात ${last} इलेक्ट्रॉन`, [2, 10, 18].includes(z) ? 'कवच पूर्ण (द्विक/अष्टक) — म्हणून संयुजा 0' : last <= 4 ? `${last} ≤ 4, म्हणून संयुजा = ${last}` : `${last} > 4, म्हणून संयुजा = 8 − ${last} = ${8 - last}`]); }
    return opt4(R, `एका अणूचे इलेक्ट्रॉन संरूपण ${c} आहे. त्याचा अणुअंक किती?`, String(z), pickW(R, String(z), [z + 1, z - 1, a, conf(z).length, z + 2]),
      [`उदासीन अणूत इलेक्ट्रॉन = प्रोटॉन = अणुअंक`, `${c.split(', ').join(' + ')} = ${z}`]);
  });

  X('n8x_gold', 'सोन्याचे कॅरेट व शुद्धता', 1, {
    idea: '24 कॅरेट = 100% शुद्ध; म्हणून शुद्धता % = कॅरेट ÷ 24 × 100.',
    easy: '24 चे भाग लक्षात ठेवा: 12 = अर्धे (50%), 18 = तीन चतुर्थांश (75%), 6 = एक चतुर्थांश (25%).',
    trap: 'कॅरेटला 100 ने भागू नका — भाजक 24 आहे.',
    tip: 'दागिन्यातील सोने = दागिन्याचे वजन × कॅरेट ÷ 24.' }, R => {
    const t = R.pick(['pct', 'mass']), k = R.pick([6, 12, 18, 22, 24]), p = { 6: '25%', 12: '50%', 18: '75%', 22: '91.66%', 24: '100%' }[k];
    if (t === 'pct') return opt4(R, `${k} कॅरेट सोन्याची शुद्धता किती टक्के?`, p, pickW(R, p, ['25%', '50%', '75%', '91.66%', '100%', `${k}%`]),
      ['24 कॅरेट = 100% शुद्ध', `${k} ÷ 24 × 100 = ${p}`]);
    const w = R.pick([12, 24, 36, 48]), kk = R.pick([12, 18, 22]), g = w * kk / 24;
    return opt4(R, `${w} ग्रॅमच्या ${kk} कॅरेट दागिन्यात शुद्ध सोने किती ग्रॅम?`, `${g} ग्रॅम`, pickW(R, `${g} ग्रॅम`, [`${w} ग्रॅम`, `${w - g} ग्रॅम`, `${nf(w * kk / 100)} ग्रॅम`, `${kk} ग्रॅम`]),
      [`${kk} कॅरेट म्हणजे 24 भागांपैकी ${kk} भाग सोने`, `${w} × ${kk} ÷ 24 = ${g} ग्रॅम`, `उरलेले ${w - g} ग्रॅम तांबे/चांदी`]);
  });

  X('n8x_elec', 'विद्युतघटांची एकसर जोडणी व विद्युतप्रवाह', 1, {
    idea: 'एकसर जोडणीत घटांचे विभवांतर बेरीज होते; विद्युतप्रवाह (A) = प्रभार (C) ÷ वेळ (s).',
    easy: 'सारखे घट असतील तर एकूण = घटांची संख्या × एका घटाचे व्होल्ट.',
    trap: 'एकसर जोडणीत सरासरी नाही, बेरीज.',
    tip: 'कोरडा घट 1.5 V, लेड-आम्ल सुमारे 2 V, Ni-Cd 1.2 V हे आकडे लक्षात ठेवा.' }, R => {
    if (R.pick([0, 1])) { const n = R.pick([2, 3, 4, 6]), v = R.pick([1.5, 2, 1.2]);
      return opt4(R, `प्रत्येकी ${v} V चे ${n} विद्युतघट एकसर जोडून बॅटरी केली. बॅटरीचे एकूण विभवांतर किती?`, `${nf(n * v)} V`, pickW(R, `${nf(n * v)} V`, [`${v} V`, `${nf(v / n)} V`, `${nf(n + v)} V`, `${nf(n * v * 2)} V`]),
        ['एकसर जोडणीत एकाचे धन टोक दुसऱ्याच्या ऋण टोकाला — विभवांतरे बेरीज होतात', `${n} × ${v} = ${nf(n * v)} V`]); }
    const q = R.pick([10, 20, 30, 60, 120]), s = R.pick([2, 5, 10]), i = q / s;
    return opt4(R, `एका तारेतून ${s} सेकंदांत ${q} कूलोम प्रभार वाहिला. विद्युतप्रवाह किती?`, `${nf(i)} A`, pickW(R, `${nf(i)} A`, [`${q * s} A`, `${nf(s / q)} A`, `${q + s} A`, `${q} A`]),
      ['विद्युतप्रवाह = दर सेकंदाला वाहणारा प्रभार (1 A = 1 C/s)', `${q} ÷ ${s} = ${nf(i)} A`]);
  });

  X('n8x_sound', 'ध्वनीची वारंवारिता', 1, {
    idea: 'वारंवारिता = एका सेकंदातील कंपने (आवर्तने); एकक हर्ट्झ (Hz).',
    easy: 'एकूण कंपने ÷ लागलेले सेकंद. मिनिट दिले असेल तर आधी 60 ने भागा.',
    trap: 'एक संपीडन + एक विरलन = एकच आवर्तन; त्यांना वेगळे मोजू नका.',
    tip: 'मध्य सप्तक: सा 256 Hz ते नि 480 Hz.' }, R => {
    const f = R.pick([128, 256, 320, 384, 480, 512, 600, 1000]), s = R.pick([2, 3, 4, 5, 60]), n = f * s;
    const tq = s === 60 ? `एक नादकाटा एका मिनिटात ${n} वेळा कंप पावतो. त्याची वारंवारिता किती?` : `एक नादकाटा ${s} सेकंदांत ${n} वेळा कंप पावतो. त्याची वारंवारिता किती?`;
    return opt4(R, tq, `${f} Hz`, pickW(R, `${f} Hz`, [`${n} Hz`, `${n * s} Hz`, `${f * 2} Hz`, `${nf(f / 2)} Hz`]),
      [s === 60 ? 'एक मिनिट = 60 सेकंद' : `वेळ = ${s} सेकंद`, 'वारंवारिता = कंपने ÷ सेकंद', `${n} ÷ ${s} = ${f} Hz`]);
  });

  X('n8x_expand', 'प्रसरण: लांबीतील वाढ', 1, {
    idea: 'लांबीतील वाढ = प्रसरणांक × मूळ लांबी × तापमानवाढ (Δl = λ l₁ ΔT).',
    easy: 'आधी λ × ΔT करा (लहान दशांश), मग लांबीने गुणा; उत्तर cm हवे तर × 100.',
    trap: 'नवी लांबी विचारली असेल तर वाढ मूळ लांबीत मिळवायची.',
    tip: 'प्रसरणांकाचे एकक 1/°C.' }, R => {
    const l = R.pick([0.5, 1, 2, 5]), dt = R.pick([20, 50, 60, 100]), lam = R.pick([0.00001, 0.000012, 0.000013, 0.00002]), d = lam * l * dt;
    const cm = Math.round(d * 100 * 10000) / 10000;
    return opt4(R, `${l} m लांबीच्या सळईचे तापमान ${dt} °C ने वाढवले. प्रसरणांक ${lam} /°C असल्यास लांबी किती सेंटिमीटरने वाढेल?`, `${cm} cm`, pickW(R, `${cm} cm`, [`${nf(cm * 10)} cm`, `${Math.round(cm / 10 * 100000) / 100000} cm`, `${Math.round(lam * dt * 100 * 10000) / 10000} cm`, `${nf(cm * 2)} cm`]),
      ['Δl = λ × l₁ × ΔT', `${lam} × ${l} × ${dt} = ${Math.round(d * 1e7) / 1e7} m`, `सेंटिमीटरसाठी × 100 = ${cm} cm`]);
  });

  /* ── 1d. geography calculations (J5): density, sex ratio, relative humidity, map scale, land-use pie, tide time.
     Same rule as 1c — every step with its reason; wrong options = the real slips (inverted ratio, forgot × 1000 / × 100…). ── */
  const ig = n => Number(n).toLocaleString('en-IN');
  const hm = h => { const H = Math.floor(h), M = Math.round((h - H) * 60); return M ? `${H}:${String(M).padStart(2, '0')}` : `${H}`; };

  X('n8x_density', 'लोकसंख्येची घनता', 2, {
    idea: 'लोकसंख्येची घनता = प्रदेशातील लोकसंख्या ÷ प्रदेशाचे क्षेत्रफळ — म्हणजे दर चौरस किलोमीटरमध्ये किती लोक राहतात.',
    easy: 'आधी दोन्ही आकड्यांतील सारखी शून्ये खोडा, मग भागाकार करा (8,00,000 ÷ 2,000 = 800 ÷ 2 = 400).',
    trap: 'क्षेत्रफळ ÷ लोकसंख्या असा उलटा भागाकार करू नका; उत्तराचे एकक "व्यक्ती प्रति चौ. किमी" असते.',
    tip: 'घनता दिली व क्षेत्रफळ दिले तर लोकसंख्या = घनता × क्षेत्रफळ — सूत्र उलटे फिरवा.' }, R => {
    const t = R.pick(['d', 'd', 'p', 'a', 'cmp']);
    const a = R.pick([500, 1000, 2000, 2500, 4000, 5000, 8000, 10000]), d = R.pick([25, 40, 50, 80, 120, 150, 200, 250, 300, 400, 500, 800, 1000]), p = a * d;
    if (t === 'd') return opt4(R, `एका जिल्ह्याची लोकसंख्या ${ig(p)} असून क्षेत्रफळ ${ig(a)} चौ. किमी आहे. त्या जिल्ह्याची लोकसंख्येची घनता किती?`, `${ig(d)} व्यक्ती प्रति चौ. किमी`,
      pickW(R, `${ig(d)} व्यक्ती प्रति चौ. किमी`, [d * 10, d / 10, d * 2, d + a / 100, Math.round(a / d)].filter(x => Number.isInteger(x) && x > 0).map(x => `${ig(x)} व्यक्ती प्रति चौ. किमी`)),
      ['घनता = लोकसंख्या ÷ क्षेत्रफळ (दर चौ. किमीमध्ये किती लोक हे काढायचे आहे)', `${ig(p)} ÷ ${ig(a)} = ${ig(d)}`, `म्हणून घनता ${ig(d)} व्यक्ती प्रति चौ. किमी`]);
    if (t === 'p') return opt4(R, `एका प्रदेशाची लोकसंख्येची घनता ${ig(d)} व्यक्ती प्रति चौ. किमी आणि क्षेत्रफळ ${ig(a)} चौ. किमी आहे. त्या प्रदेशाची लोकसंख्या किती?`, ig(p),
      pickW(R, ig(p), [p * 10, p / 10, d + a, a * d * 2].filter(Number.isInteger).map(ig)),
      ['घनता = लोकसंख्या ÷ क्षेत्रफळ, म्हणून लोकसंख्या = घनता × क्षेत्रफळ', `${ig(d)} × ${ig(a)} = ${ig(p)}`]);
    if (t === 'a') return opt4(R, `एका प्रदेशाची लोकसंख्या ${ig(p)} व लोकसंख्येची घनता ${ig(d)} व्यक्ती प्रति चौ. किमी आहे. त्या प्रदेशाचे क्षेत्रफळ किती?`, `${ig(a)} चौ. किमी`,
      pickW(R, `${ig(a)} चौ. किमी`, [a * 10, a / 10, a * 2, a / 2, a + d].filter(Number.isInteger).map(x => `${ig(x)} चौ. किमी`)),
      ['क्षेत्रफळ = लोकसंख्या ÷ घनता (एका चौ. किमीत किती लोक, ते माहीत आहे)', `${ig(p)} ÷ ${ig(d)} = ${ig(a)} चौ. किमी`]);
    const a2 = R.pick([1000, 2000, 4000, 5000].filter(x => x !== a)), d2 = R.pick([60, 90, 150, 350, 600].filter(x => x !== d)), p2 = a2 * d2, hi = d > d2;
    return opt4(R, `प्रदेश अ: लोकसंख्या ${ig(p)}, क्षेत्रफळ ${ig(a)} चौ. किमी. प्रदेश ब: लोकसंख्या ${ig(p2)}, क्षेत्रफळ ${ig(a2)} चौ. किमी. कोणत्या प्रदेशात लोकसंख्येची घनता जास्त आहे?`,
      hi ? 'प्रदेश अ' : 'प्रदेश ब', ['दोन्हींची घनता सारखीच', hi ? 'प्रदेश ब' : 'प्रदेश अ', 'लोकसंख्या जास्त असलेला प्रदेश, क्षेत्रफळ पाहायची गरज नाही'],
      [`प्रदेश अ: ${ig(p)} ÷ ${ig(a)} = ${ig(d)}`, `प्रदेश ब: ${ig(p2)} ÷ ${ig(a2)} = ${ig(d2)}`, `${ig(Math.max(d, d2))} मोठी, म्हणून ${hi ? 'प्रदेश अ' : 'प्रदेश ब'} — फक्त लोकसंख्या पाहून घनता ठरत नाही`]);
  });

  X('n8x_sexratio', 'लिंग गुणोत्तर', 1, {
    idea: 'लिंग गुणोत्तर = स्त्रियांची संख्या ÷ पुरुषांची संख्या × 1000 — म्हणजे दरहजारी पुरुषांमागे स्त्रिया किती.',
    easy: 'पुरुष हजारांत असतील तर स्त्रियांना "पुरुष ÷ 1000" ने भागा (स्त्रिया 9,300, पुरुष 10,000 → 9,300 ÷ 10 = 930).',
    trap: 'पुरुष ÷ स्त्रिया असा उलटा भागाकार नको; आणि × 1000 करायचे, × 100 नाही (हे टक्केवारी नव्हे).',
    tip: 'गुणोत्तर 1000 पेक्षा कमी = स्त्रिया कमी; 1000 पेक्षा जास्त = स्त्रिया जास्त.' }, R => {
    const m = R.pick([1000, 2000, 4000, 5000, 10000, 20000, 25000, 50000]), sr = R.pick([850, 900, 920, 925, 940, 950, 960, 980, 1020, 1050]), f = sr * m / 1000;
    if (R.pick([1, 1, 0])) return opt4(R, `एका गावात पुरुष ${ig(m)} व स्त्रिया ${ig(f)} आहेत. त्या गावाचे लिंग गुणोत्तर किती?`, `${sr}`,
      pickW(R, `${sr}`, [Math.round(m / f * 1000), sr / 10, f - m + 1000, sr + 50, sr - 50].map(String)),
      ['लिंग गुणोत्तर = स्त्रिया ÷ पुरुष × 1000 (दरहजारी पुरुषांमागे स्त्रिया)', `${ig(f)} ÷ ${ig(m)} × 1000 = ${sr}`, sr < 1000 ? 'हजारापेक्षा कमी — म्हणजे स्त्रियांचे प्रमाण कमी' : 'हजारापेक्षा जास्त — म्हणजे स्त्रियांचे प्रमाण जास्त']);
    return opt4(R, `एका तालुक्याचे लिंग गुणोत्तर ${sr} आहे आणि तेथे पुरुष ${ig(m)} आहेत. स्त्रिया किती?`, ig(f),
      pickW(R, ig(f), [f * 10, f / 10, m - f + m, Math.round(m * 1000 / sr), m].filter(Number.isInteger).map(ig)),
      [`${sr} म्हणजे दर 1000 पुरुषांमागे ${sr} स्त्रिया`, `पुरुष ${ig(m)} = ${m / 1000} × 1000`, `स्त्रिया = ${sr} × ${m / 1000} = ${ig(f)}`]);
  });

  X('n8x_humid', 'सापेक्ष आर्द्रता', 2, {
    idea: 'सापेक्ष आर्द्रता = निरपेक्ष आर्द्रता ÷ त्या तापमानाची बाष्पधारण क्षमता × 100 — उत्तर टक्क्यांत.',
    easy: 'भाजक 100 चा अवयव असेल तर लगेच टक्के: 15 ÷ 20 = 75 ÷ 100 = 75 %.',
    trap: 'क्षमता ÷ निरपेक्ष असा उलटा भागाकार केल्यास उत्तर 100 % पेक्षा जास्त येते — सापेक्ष आर्द्रता कधीच 100 % पेक्षा जास्त नसते.',
    tip: 'निरपेक्ष आर्द्रता = क्षमता असेल तर 100 % — हवा बाष्पसंपृक्त; तेव्हाच सांद्रीभवन सुरू होते.' }, R => {
    const pairs = [[10, 50], [12, 25], [12, 50], [15, 20], [15, 40], [15, 60], [20, 25], [20, 40], [20, 75], [25, 40], [25, 80], [30, 20], [30, 50], [30, 60], [40, 25], [40, 75], [50, 30], [50, 60]];
    const [cap, rh] = R.pick(pairs), ab = cap * rh / 100, t = R.pick(['rh', 'rh', 'ab', 'sat']);
    if (t === 'rh') return opt4(R, `एका घनमीटर हवेची निरपेक्ष आर्द्रता ${nf(ab)} ग्रॅम/मी³ असून त्याच तापमानाला बाष्पधारण क्षमता ${cap} ग्रॅम/मी³ आहे. हवेची सापेक्ष आर्द्रता किती?`, `${rh} %`,
      pickW(R, `${rh} %`, [nf(cap / ab * 100), nf(cap - ab), nf(ab), nf(100 - rh)].map(x => `${x} %`)),
      ['सापेक्ष आर्द्रता = निरपेक्ष आर्द्रता ÷ बाष्पधारण क्षमता × 100 (क्षमतेपैकी किती भरले ते टक्क्यांत)', `${nf(ab)} ÷ ${cap} = ${nf(rh / 100)}`, `× 100 = ${rh} %`]);
    if (t === 'ab') return opt4(R, `हवेची बाष्पधारण क्षमता ${cap} ग्रॅम/मी³ असून सापेक्ष आर्द्रता ${rh} % आहे. हवेत प्रत्यक्ष किती बाष्प (निरपेक्ष आर्द्रता) आहे?`, `${nf(ab)} ग्रॅम/मी³`,
      pickW(R, `${nf(ab)} ग्रॅम/मी³`, [nf(cap - ab), nf(cap * 100 / rh), nf(rh / cap), nf(ab * 2)].map(x => `${x} ग्रॅम/मी³`)),
      ['निरपेक्ष आर्द्रता = क्षमता × सापेक्ष आर्द्रता ÷ 100', `${cap} × ${rh} ÷ 100 = ${nf(ab)} ग्रॅम/मी³`]);
    const c2 = R.pick([12, 15, 20, 25, 30]);
    return opt4(R, `हवेची निरपेक्ष आर्द्रता ${c2} ग्रॅम/मी³ व बाष्पधारण क्षमताही ${c2} ग्रॅम/मी³ आहे. ही हवा कशी आहे?`, 'बाष्पसंपृक्त — सापेक्ष आर्द्रता 100 %',
      ['कोरडी — सापेक्ष आर्द्रता 0 %', 'अर्धवट भरलेली — सापेक्ष आर्द्रता 50 %', `सापेक्ष आर्द्रता ${c2 * 2} %`],
      [`${c2} ÷ ${c2} × 100 = 100 %`, 'क्षमता पूर्ण भरली = बाष्पसंपृक्त हवा; आता तापमान थोडे घटले तरी सांद्रीभवन सुरू होते']);
  });

  X('n8x_scale', 'नकाशाप्रमाण: शब्द ↔ अंक व अंतर', 2, {
    idea: 'शब्दप्रमाण "1 सेमी = k किमी" चे अंकप्रमाण 1 : (k × 1,00,000), कारण 1 किमी = 1,00,000 सेमी. नकाशावरील अंतर × प्रमाण = जमिनीवरील अंतर.',
    easy: 'किमीपासून सेमीकडे जाताना पाच शून्ये जोडा (1 किमी = 1000 मी = 1,00,000 सेमी).',
    trap: '1 किमी = 1,000 सेमी असे धरल्यास दोन शून्ये कमी पडतात. अंकप्रमाणात एकक लिहीत नाहीत.',
    tip: 'अंकप्रमाणाचा उजवा आकडा जितका लहान, तितके प्रमाण मोठे (बृहत्प्रमाण) व तपशील जास्त.' }, R => {
    const k = R.pick([1, 2, 5, 10, 20, 25, 50, 60, 100]), rf = k * 100000, t = R.pick(['w2n', 'n2w', 'dist', 'map', 'big']);
    if (t === 'w2n') return opt4(R, `शब्दप्रमाण "1 सेमी = ${k} किमी" याचे अंकप्रमाण कोणते?`, `1 : ${ig(rf)}`,
      pickW(R, `1 : ${ig(rf)}`, [k * 1000, k * 10000, k * 1000000, k * 100].map(x => `1 : ${ig(x)}`)),
      ['अंकप्रमाणात दोन्ही बाजू एकाच एककात हव्यात — म्हणून किमीचे सेमी करा', `1 किमी = 1000 मी = 1,00,000 सेमी`, `${k} किमी = ${k} × 1,00,000 = ${ig(rf)} सेमी, म्हणून 1 : ${ig(rf)}`]);
    if (t === 'n2w') return opt4(R, `अंकप्रमाण 1 : ${ig(rf)} चे मेट्रिक शब्दप्रमाण कोणते?`, `1 सेमी = ${k} किमी`,
      pickW(R, `1 सेमी = ${k} किमी`, [`1 सेमी = ${ig(k * 100)} किमी`, `1 सेमी = ${ig(k * 10)} किमी`, `1 सेमी = ${ig(k * 1000)} मी`, `1 मी = ${k} किमी`]),
      [`नकाशावरील 1 सेमी = जमिनीवरील ${ig(rf)} सेमी`, `सेमीचे किमी करायला 1,00,000 ने भागा: ${ig(rf)} ÷ 1,00,000 = ${k}`, `म्हणून 1 सेमी = ${k} किमी`]);
    const c = R.pick([2, 3, 4, 5, 6, 7, 8, 2.5, 3.5]), g = nf(c * k);
    if (t === 'dist') return opt4(R, `नकाशाचे प्रमाण 1 सेमी = ${k} किमी आहे. नकाशावर दोन शहरांतील अंतर ${c} सेमी आहे. जमिनीवरील प्रत्यक्ष अंतर किती?`, `${g} किमी`,
      pickW(R, `${g} किमी`, [nf(c * k * 10), nf(c + k), nf(k / c), nf(c * k / 10)].map(x => `${x} किमी`)),
      [`प्रत्येक 1 सेमी = ${k} किमी, म्हणून ${c} सेमी = ${c} × ${k}`, `= ${g} किमी`]);
    if (t === 'map') return opt4(R, `प्रमाण 1 सेमी = ${k} किमी असलेल्या नकाशावर ${g} किमी अंतर किती सेमी लांबीने दाखवावे लागेल?`, `${c} सेमी`,
      pickW(R, `${c} सेमी`, [nf(c * k), nf(c * 10), nf(k / c * 10) , nf(c / 10)].map(x => `${x} सेमी`)),
      [`नकाशावरील अंतर = जमिनीवरील अंतर ÷ प्रमाण`, `${g} ÷ ${k} = ${c} सेमी`]);
    const s = R.shuffle([10000, 50000, 250000, 1000000, 5000]).slice(0, 4), b = Math.min(...s);
    return opt4(R, 'खालीलपैकी कोणते अंकप्रमाण बृहत्प्रमाण (सर्वांत जास्त तपशील दाखवणारे) आहे?', `1 : ${ig(b)}`, s.filter(x => x !== b).map(x => `1 : ${ig(x)}`),
      ['अंकप्रमाणाचा उजवा आकडा लहान = जमिनीचा लहान भाग नकाशावर मोठा दिसतो', `सर्वांत लहान उजवा आकडा ${ig(b)}, म्हणून 1 : ${ig(b)} बृहत्प्रमाण`]);
  });

  X('n8x_pie', 'भूमी उपयोजन: वृत्तालेखाचा कोन', 1, {
    idea: 'वृत्तालेखात पूर्ण वर्तुळ = 360° = 100 %, म्हणून 1 % = 3.6°; कोन = टक्केवारी × 3.6.',
    easy: '25 % = पाव वर्तुळ = 90°, 50 % = अर्धे = 180°, 10 % = 36° — यावरून बाकीचे जोडून काढा.',
    trap: '× 3.6 च्या ऐवजी × 3 किंवा × 36 करू नका; उलटे (कोन → टक्के) करताना ÷ 3.6.',
    tip: 'सर्व कोनांची बेरीज 360° व सर्व टक्क्यांची बेरीज 100 % असलीच पाहिजे — शेवटी तपासा.' }, R => {
    const pc = R.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60]), use = pc > 30 ? 'शेती' : R.pick(['शेती', 'वनक्षेत्र', 'निवासी क्षेत्र', 'पडीक जमीन', 'गायरान', 'मनोरंजन क्षेत्र']), ang = nf(pc * 3.6), t = R.pick(['a', 'a', 'p', 'area']);
    if (t === 'a') return opt4(R, `एका गावाच्या भूमी उपयोजनात ${use} ${pc} % आहे. वृत्तालेखात हा भाग किती अंशांचा कोन दाखवेल?`, `${ang}°`,
      pickW(R, `${ang}°`, [pc * 3, pc * 36, nf(360 / pc), pc * 4, nf(pc * 1.8)].map(x => `${x}°`)),
      ['पूर्ण वर्तुळ 360° = 100 %, म्हणून 1 % = 360 ÷ 100 = 3.6°', `${pc} × 3.6 = ${ang}°`]);
    if (t === 'p') return opt4(R, `भूमी उपयोजनाच्या वृत्तालेखात ${use} दाखवणारा कोन ${ang}° आहे. हे क्षेत्र एकूण क्षेत्राच्या किती टक्के?`, `${pc} %`,
      pickW(R, `${pc} %`, [nf(pc * 3.6 / 3), nf(pc * 2), nf(100 - pc), nf(pc / 2), nf(pc + 10)].map(x => `${x} %`)),
      ['टक्के = कोन ÷ 3.6 (कारण 1 % = 3.6°)', `${ang} ÷ 3.6 = ${pc} %`]);
    const tot = R.pick([200, 400, 500, 800, 1000, 1200]), part = tot * pc / 100;
    return opt4(R, `एका गावाचे एकूण क्षेत्र ${ig(tot)} हेक्टर आहे. त्यापैकी ${pc} % ${use} आहे. ${use} किती हेक्टर?`, `${nf(part)} हेक्टर`,
      pickW(R, `${nf(part)} हेक्टर`, [nf(tot - part), nf(part * 10), nf(tot / pc), nf(pc * 3.6)].map(x => `${x} हेक्टर`)),
      [`${pc} % म्हणजे 100 पैकी ${pc}`, `${ig(tot)} × ${pc} ÷ 100 = ${nf(part)} हेक्टर`]);
  });

  X('n8x_tide', 'भरती-ओहोटीची वेळ (तिथीची युक्ती)', 1, {
    idea: 'तिथीच्या पाऊणपट (× 3/4) केले की पूर्ण भरतीची वेळ मिळते (दुपारी व पहाटे); त्यानंतर साधारण 6 तासांनी पूर्ण ओहोटी. दोन भरतींमध्ये सुमारे 12 तास 25 मिनिटे.',
    easy: 'चतुर्थी → 4 × 3/4 = 3 वाजता भरती, 9 वाजता ओहोटी. अष्टमी → 6 वाजता भरती.',
    trap: 'पाऊणपट म्हणजे × 3/4 (= × 0.75), अर्धे नव्हे; ओहोटी भरतीनंतर सुमारे 6 तासांनी, 12 तासांनी नव्हे.',
    tip: 'ही वेळ अंदाजे — ठिकाण व किनाऱ्याच्या रचनेनुसार थोडा फरक पडतो.' }, R => {
    const T = [[2, 'द्वितीया'], [4, 'चतुर्थी'], [6, 'षष्ठी'], [8, 'अष्टमी'], [10, 'दशमी'], [12, 'द्वादशी']], [n, nm] = R.pick(T), h = n * 0.75, t = R.pick(['hi', 'hi', 'lo', 'next']);
    const h12 = x => hm(x > 12 ? x - 12 : x), lo = h + 6;
    if (t === 'hi') return opt4(R, `तिथीच्या युक्तीने सांगा: ${nm} (${n} वा दिवस) या दिवशी पूर्ण भरती साधारण किती वाजता असेल?`, `${hm(h)} वाजता`,
      pickW(R, `${hm(h)} वाजता`, [h12(n / 2), h12(n), h12(lo), h12(n * 1.5)].map(x => `${x} वाजता`)),
      ['पूर्ण भरतीची वेळ = तिथी × 3/4 (पाऊणपट)', `${n} × 3/4 = ${nf(h)} तास = ${hm(h)}`, `म्हणून दुपारी व पहाटे ${hm(h)} वाजता पूर्ण भरती`]);
    if (t === 'lo') return opt4(R, `${nm} या दिवशी पूर्ण ओहोटी साधारण किती वाजता असेल?`, `${h12(lo)} वाजता`,
      pickW(R, `${h12(lo)} वाजता`, [hm(h), h12(h + 3), h12(n / 2 + 6), h12(h + 4)].map(x => `${x} वाजता`)),
      [`आधी भरती: ${n} × 3/4 = ${hm(h)} वाजता`, 'भरतीनंतर साधारण 6 तासांनी ओहोटी', `${hm(h)} + 6 = ${h12(lo)} वाजता`]);
    const s = R.pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]), sm = R.pick([0, 10, 20, 30]);
    const clk = mm => { const x = s * 60 + sm + mm; return `${Math.floor(x / 60) % 12 || 12}:${String(x % 60).padStart(2, '0')}`; };
    return opt4(R, `एका किनाऱ्यावर सकाळी ${clk(0)} वाजता भरती आली. पुढची भरती साधारण किती वाजता येईल? (12 तासांचे घड्याळ)`, `${clk(745)} वाजता`,
      pickW(R, `${clk(745)} वाजता`, [clk(720), clk(372), clk(770), clk(755)].map(x => `${x} वाजता`)),
      ['दोन भरतींमधील अंतर सुमारे 12 तास 25 मिनिटे', `${clk(0)} + 12 तास = ${clk(720)}; + 25 मिनिटे = ${clk(745)} वाजता`]);
  });

  const tc = (...topics) => topics.flatMap(t => TC_FORMS.map(f => `tc_${t}_${f}`)).join(' ');

  // [id, मराठी name, English name, paper share %, reuse kinds]   (bank kind added from nmmsData.js)
  const SCI = [
    ['n8s_class', 'सजीव सृष्टी व सूक्ष्मजीवांचे वर्गीकरण', 'Living world and classification of microbes', 2.2, tc('sc_life')],
    ['n8s_health', 'आरोग्य व रोग', 'Health and diseases', 2.2, tc('sc_body')],
    ['n8s_force', 'बल व दाब', 'Force and pressure', 2.2, `${tc('sc_force')} g2_press n8x_press`],
    ['n8s_elec', 'धाराविद्युत आणि चुंबकत्व', 'Current electricity and magnetism', 2.2, `${tc('sc_elec')} g2_ohm n8x_elec`],
    ['n8s_atom', 'अणूचे अंतरंग', 'Inside the atom', 2.2, `${tc('sc_matter')} g2_atom n8x_atom`],
    ['n8s_comp', 'द्रव्याचे संघटन', 'Composition of matter', 2.0, `${tc('sc_matter')} g2_mole`],
    ['n8s_metal', 'धातू-अधातू', 'Metals and non-metals', 2.2, `${tc('sc_matter', 'sc_chem')} n8x_gold`],
    ['n8s_poll', 'प्रदूषण', 'Pollution', 2.2, tc('sc_eco')],
    ['n8s_disaster', 'आपत्ती व्यवस्थापन', 'Disaster management', 1.6, tc('sc_eco')],
    ['n8s_cell', 'पेशी व पेशीअंगके', 'Cell and cell organelles', 2.2, tc('sc_cell')],
    ['n8s_body', 'मानवी शरीर व इंद्रिय संस्था', 'Human body and organ systems', 2.2, tc('sc_body')],
    ['n8s_acid', 'आम्ल, आम्लारी ओळख', 'Introduction to acids and bases', 2.0, tc('sc_chem')],
    ['n8s_chem', 'रासायनिक बदल व रासायनिक बंध', 'Chemical change and chemical bond', 2.0, tc('sc_chem', 'sc_matter')],
    ['n8s_heat', 'उष्णतेचे मापन व परिणाम', 'Measurement and effects of heat', 2.2, `${tc('sc_heat')} g2_temp n8x_temp n8x_heat n8x_expand`],
    ['n8s_sound', 'ध्वनी', 'Sound', 2.2, `${tc('sc_heat')} n8x_sound`],
    ['n8s_reflect', 'प्रकाशाचे परावर्तन', 'Reflection of light', 2.2, `${tc('sc_heat')} g2_reflect n8x_reflect`],
    ['n8s_manmade', 'मानवनिर्मित पदार्थ', 'Man-made materials', 2.0, tc('sc_chem')],
    ['n8s_eco', 'परिसंस्था', 'Ecosystems', 2.0, tc('sc_eco')],
    ['n8s_stars', 'ताऱ्यांची जीवनयात्रा', 'Life of stars', 1.8, tc('sc_eco')],
    ['n8s7_life', '7वी: सजीव, वनस्पती, पोषण व पेशी', '7th: living things, plants, nutrition and cells', 1.4, tc('sc_life', 'sc_cell')],
    ['n8s7_phy', '7वी: मापन, गती, विद्युत, उष्णता, प्रकाश व ध्वनी', '7th: measurement, motion, electricity, heat, light and sound', 1.4, `${tc('sc_force', 'sc_heat', 'sc_elec')} n8x_temp n8x_elec n8x_reflect`],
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
    ['n8g_humid', 'आर्द्रता व ढग', 'Humidity and clouds', 1.4, `${tc('bh_atm')} n8x_humid`],
    ['n8g_seabed', 'सागरतळरचना', 'Ocean floor', 1.2, tc('bh_ocean')],
    ['n8g_current', 'सागरी प्रवाह', 'Ocean currents', 1.2, tc('bh_ocean')],
    ['n8g_landuse', 'भूमी उपयोजन', 'Land use', 1.2, `${tc('bh_econ')} n8x_pie`],
    ['n8g_pop', 'लोकसंख्या', 'Population', 1.4, `${tc('bh_econ')} n8x_density n8x_sexratio`],
    ['n8g_industry', 'उद्योग', 'Industries', 1.2, tc('bh_econ')],
    ['n8g_scale', 'नकाशाप्रमाण', 'Map scale', 0.8, `${tc('bh_map')} n8x_scale`],
    ['n8g_field', 'क्षेत्रभेट', 'Field visit', 0.6, tc('bh_map')],
    ['n8g7_a', '7वी: ऋतुनिर्मिती, सूर्य-चंद्र-पृथ्वी व भरती-ओहोटी', '7th: seasons, sun-moon-earth and tides', 0.8, `${tc('bh_earth', 'bh_ocean')} n8x_tide`],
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
      const want = [...new Set(`${fk(id)} ${bk(id)} ${reuse}`.split(/\s+/).filter(Boolean))];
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
  // 👩‍🏫 the teacher of every own kind (kindTeach.js picks S.N8.TEACH up): समजून घ्या = the reason of the right answer,
  // पद्धत 2 = the lesson's ⚡ trick, नेहमीची चूक = the lesson's trap, परीक्षेत = how to attack this form
  const FTIP = { what: 'प्रश्नातील मुख्य शब्द पकडा आणि त्याचे काम / वैशिष्ट्य आठवा; मग उरलेले पर्याय "हे कोणाचे?" विचारून खोडा.',
    who: 'दिलेले वर्णन कोणाचे ते आठवा; प्रत्येक पर्यायाचे खरे काम मनात आणले की तीन पर्याय आपोआप बाद होतात.',
    not: 'तीन पर्याय एकाच गटातील असतात; चौथा दुसऱ्या गटाचा — तोच उत्तर.', match: 'खात्रीची एक जोडी आधी लावा आणि ती न जुळणारे पर्याय खोडा.',
    ok: 'प्रत्येक विधानातील एक शब्द बदललेला असतो (नसते ↔ असते, जास्त ↔ कमी); तो शब्द शोधा.', bad: 'चुकीच्या विधानात एकच शब्द उलटा केलेला असतो — "नाही/असते", "जास्त/कमी", नावे तपासा.',
    two: 'प्रत्येक विधान स्वतंत्र तपासा; एकाचे उत्तर दुसऱ्यावर ठरवू नका.', all: 'आधी एक नक्की चूक विधान शोधा — ते असलेले सगळे पर्याय एकदम बाद.',
    order: 'पहिली व शेवटची पायरी आधी ठरवा; त्यानेच दोन-तीन पर्याय बाद होतात.', ar: 'आधी A व R वेगवेगळे खरे-खोटे तपासा; दोन्ही खरे असतील तरच "R मुळे A घडते का?" हे विचारा.' };
  const LES_OF = {}; for (const [id, ks] of Object.entries(FACT_KEYS)) for (const k of ks) LES_OF[k] = id; for (const id of Object.keys(BANK)) LES_OF[`n8b_${id.slice(2)}`] = id;
  const TEACH = {};
  // a lesson may give a trick / trap per table (tip(les, trick, trap, cat)) or per form ('st' / 'seq' / 'ar'); the table is found from the right option
  const CAT_OF = {}; for (const [les, cat, l, r] of FX.rel || []) for (const x of [l].concat(r)) (CAT_OF[les] = CAT_OF[les] || {})[x] = cat;
  const tipFor = (id, f, q) => { const t = TIPS[id] || {}, by = t.by || {}, key = f === 'ok' || f === 'bad' || f === 'two' || f === 'all' ? 'st' : f === 'order' ? 'seq' : f === 'ar' ? 'ar' : null;
    const opt = String((q.options || {})[q.answer] || ''), cat = (CAT_OF[id] || {})[opt] || Object.entries(CAT_OF[id] || {}).find(([x]) => opt.includes(x) || String(q.question || '').includes(x))?.[1];
    return key ? by[key] || t : by[cat] || t; };
  for (const k of Object.keys(LES_OF)) TEACH[k] = q => { const id = LES_OF[k], f = k.startsWith('n8b_') ? 'what' : k.split('_').pop(), t = tipFor(id, f, q);
    const r = (String(q.explanation || '').match(/कारण:\s*([^\n]+)/) || [])[1] || '';
    return { idea: r ? r.replace(/\s*\(पुस्तक[^)]*\)\s*$/, '').replace(/^([^(]*)\)$/, '$1') : '', steps: undefined, easy: t.trick || '', trap: t.trap || '', tip: FTIP[f] || '' }; };
  for (const [k, t] of Object.entries(XT)) TEACH[k] = () => ({ idea: t.idea, steps: undefined, easy: t.easy, trap: t.trap, tip: t.tip });
  S.N8 = { TEACH, LESSONS, IDS: Object.fromEntries(LESSONS.map(l => [l.name, l.id])), BANK_N: Object.fromEntries(Object.entries(BANK).map(([k, v]) => [k, v.length])), DATA_V: ND.v || '' };
})(this);
