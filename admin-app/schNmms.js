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

  /* ── 0. English (owner 2026-12-25: semi + English medium). The engine always draws from the Marathi rows, so both languages
     make the same question with the same answer letter; the texts are then looked up in nmmsEnData.js (SCH_N8_EN[lesson][key],
     key = hash of the Marathi text, made by tools/engine-pack/nmms-en.cjs). Only finished lessons are in that file, and only
     their kinds speak English. The own calculation kinds (n8x_, n8m_, n8q_) get their English in schNmmsEn1…9.js (S.N8K.en). ── */
  const ED = root.SCH_N8_EN || {}, DEVA = /[\u0900-\u097F]/, isEn = () => S.lang === 'en', LN = (mr, en) => (isEn() ? en : mr);
  // the same function is in tools/engine-pack/nmms-en.cjs (key) — change both or none
  const enKey = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h.toString(36); };
  const enT = (id, s) => (typeof s !== 'string' || !DEVA.test(s) ? s : (ED[id] || {})[enKey(s)]);
  const enFig = (id, h) => String(h || '').replace(/>([^<]*[\u0900-\u097F][^<]*)</g, (m, x) => `>${enT(id, x)}<`);

  /* ── 1. the checked bank: one kind per 8th lesson (n8b_<id>) ── */
  const BANK = ND.bank || {};
  function fBank(R, id) {
    const list = BANK[id]; if (!list || !list.length) return null;
    const row = R.pick(list), a = row[2], keep = row[1].some(x => FIXED.test(x));
    const ord = keep ? [0, 1, 2, 3] : R.shuffle([0, 1, 2, 3]), q = isEn() ? enT(id, row[0]) : row[0], o = isEn() ? row[1].map(x => enT(id, x)) : row[1], opts = ord.map(i => o[i]);
    if (isEn() && [q, ...o].some(x => !x || x === '-')) return null;
    const WHY = whyOf(isEn());
    return { rid: enKey(row[0] + row[1].join()), q, fig: '', sfig: '', keepOrder: keep, options: { A: opts[0], B: opts[1], C: opts[2], D: opts[3] }, answer: OPT[ord.indexOf(a)],
      steps: [`✔ ${LN('उत्तर', 'Answer')}: ${o[a]}`, ...(WHY.get(o[a]) ? [`${LN('कारण', 'Reason')}: ${WHY.get(o[a])}`] : []), ...tail(id)] };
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
  // the lesson's rows in the language being made (English rows keep the order of the Marathi ones; the book page is left out)
  const enRows = {}, rowsOf = (part, id, tr) => { const mr = () => (FX[part] || []).filter(r => r[0] === id); if (!isEn()) return mr(); const k = part + id; return enRows[k] || (enRows[k] = ED[id] ? mr().map(r => tr(r, s => enT(id, s))) : []); };
  const relOf = id => rowsOf('rel', id, (r, t) => [r[0], r[1], t(r[2]), t(r[3]), t(r[4]), '']), stOf = id => rowsOf('st', id, (r, t) => [r[0], t(r[1]), t(r[2]), t(r[3]), '']);
  const seqOf = id => rowsOf('seq', id, (r, t) => [r[0], t(r[1]), r[2].map(t), t(r[3])]), arOf = id => rowsOf('ar', id, (r, t) => [r[0], t(r[1]), t(r[2]), r[3], t(r[4])]);
  const catOf = (id, c) => { const C = CATS[c]; if (!isEn() || !C) return C; const t = x => (Array.isArray(x) ? x.map(t) : enT(id, x)); return { head: t(C.head), who: t(C.who), what: t(C.what), not: C.not ? t(C.not) : null }; };
  const ABL = () => (isEn() ? ['a', 'b', 'c', 'd'] : ['अ', 'ब', 'क', 'ड']);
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
  const fWhat = (R, id) => { const cat = R.pick(tabsOf(id)); if (!cat) return null; const T = table(id, cat), C = catOf(id, cat);
    const l = R.pick([...T.L2R.keys()]), rs = T.L2R.get(l), r = R.pick(rs), [w, p] = T.why(l, r);
    const wrong = R.shuffle([...T.R2L.keys()].filter(x => !rs.includes(x))); if (wrong.length < 3) return null;
    const o = opt4(R, fill(R.pick([].concat(C.what)), 'l', l), r, wrong, []); if (!o) return null;
    o.steps = [`✔ ${l} → ${r}${w ? ` — ${LN('कारण', 'reason')}: ${w}` : ''}${pg(p)}`, ...Object.values(o.options).filter(x => x !== r).map(x => LN(`✘ ${x} — हे ${T.R2L.get(x).slice(0, 2).join(' / ')} याच्याशी जुळते`, `✘ ${x} — this goes with ${T.R2L.get(x).slice(0, 2).join(' / ')}`)), ...tail(id)];
    return o; };
  const fWho = (R, id) => { const cat = R.pick(tabsOf(id)); if (!cat) return null; const T = table(id, cat), C = catOf(id, cat);
    const r = R.pick([...T.R2L.keys()]), ls = T.R2L.get(r); if (ls.length > 1 && R.r() < 0.5) return null;
    const l = R.pick(ls), [w, p] = T.why(l, r), wrong = R.shuffle([...T.L2R.keys()].filter(x => !ls.includes(x))); if (wrong.length < 3) return null;
    const o = opt4(R, fill(R.pick([].concat(C.who)), 'r', r), l, wrong, []); if (!o) return null;
    o.steps = [`✔ ${l} → ${r}${w ? ` — ${LN('कारण', 'reason')}: ${w}` : ''}${pg(p)}`, ...Object.values(o.options).filter(x => x !== l).map(x => `✘ ${x} → ${T.L2R.get(x).slice(0, 2).join(' / ')}`), ...tail(id)];
    return o; };
  // "which is NOT …": a template with {l} → three rights of one left + one other right; with {r} → three lefts of one
  // right (a class: रासायनिक बदल) + one left of another class
  const fNotR = (R, id, cat) => { const T = table(id, cat), C = catOf(id, cat), tpl = [].concat(C.not).find(t => t.includes('{r}'));
    const r = R.pick([...T.R2L.keys()].filter(x => T.R2L.get(x).length >= 3)); if (!r || !tpl) return null;
    const pure = [...T.L2R.values()].every(v => v.length === 1), cls = x => T.L2R.get(x).find(y => y !== r && (pure || T.R2L.get(y).length >= 2)); // the odd one must belong to another class (never a row whose class the book does not give)
    const ls = T.R2L.get(r), odd = R.pick([...T.L2R.keys()].filter(x => !T.L2R.get(x).includes(r) && cls(x))); if (!odd) return null;
    const o = opt4(R, fill(tpl, 'r', r), odd, R.shuffle(ls), []); if (!o) return null;
    o.steps = [`✔ ${odd} → ${cls(odd)}${(() => { const [w] = T.why(odd, cls(odd)); return w ? ` (${LN('कारण', 'reason')}: ${w})` : ''; })()}`, ...Object.values(o.options).filter(x => x !== odd).map(x => { const [w] = T.why(x, r); return `• ${x} — ${r}${w ? ` (${w})` : ''}`; })];
    return o; };
  const notMode = (id, c) => { const t = [].concat(catOf(id, c).not || []); if (!t.length) return ''; const T = table(id, c);
    if (t.some(x => x.includes('{r}'))) return [...T.R2L.values()].some(v => v.length >= 3) ? 'r' : '';
    return [...T.L2R.values()].some(v => v.length >= 3) ? 'l' : ''; };
  const fNot = (R, id) => { const cs = tabsOf(id).filter(c => notMode(id, c)); const c0 = R.pick(cs); if (!c0) return null; if (notMode(id, c0) === 'r') return fNotR(R, id, c0); const cat = c0; if (!cat) return null; const T = table(id, cat), C = catOf(id, cat);
    const l = R.pick([...T.L2R.keys()].filter(x => T.L2R.get(x).length >= 3)); if (!l) return null;
    const rs = T.L2R.get(l), odd = R.pick([...T.R2L.keys()].filter(x => !rs.includes(x))); if (!odd) return null;
    const o = opt4(R, fill(R.pick([].concat(C.not).filter(t => t.includes('{l}'))), 'l', l), odd, R.shuffle(rs), []); if (!o) return null;
    o.steps = [LN(`✔ ${odd} — हे ${l} याचे नाही; ते ${T.R2L.get(odd).slice(0, 2).join(' / ')} याचे आहे`, `✔ ${odd} — this does not go with ${l}; it goes with ${T.R2L.get(odd).slice(0, 2).join(' / ')}`), ...Object.values(o.options).filter(x => x !== odd).map(x => { const [w] = T.why(l, x); return `• ${x} — ${l}${LN(' याचेच', '')}${w ? ` (${w})` : ''}`; }), ...tail(id)];
    return o; };
  const fMatch = (R, id) => { const cat = R.pick(tabsOf(id)); if (!cat) return null; const T = table(id, cat), C = catOf(id, cat);
    const ls = R.shuffle([...T.L2R.keys()]), pick = [];
    for (const l of ls) { const r = R.pick(T.L2R.get(l)); if (pick.some(([pl, pr]) => pr === r || T.L2R.get(l).includes(pr) || T.L2R.get(pl).includes(r))) continue; pick.push([l, r]); if (pick.length === 4) break; }
    if (pick.length < 4) return null;
    let ro = R.shuffle([0, 1, 2, 3]); if (ro.join() === '0,1,2,3') ro = [1, 3, 0, 2]; const NUM = ['i', 'ii', 'iii', 'iv'], AB = ABL(), key = pick.map((_, i) => NUM[ro.indexOf(i)]), s = k => k.map((n, i) => `${AB[i]}-${n}`).join(', ');
    const wrong = new Set(); for (let t = 0; wrong.size < 3 && t < 60; t++) { const p = R.shuffle(key.slice()); if (p.join() !== key.join()) wrong.add(s(p)); }
    const q = `${LN('जोड्या लावा:\nस्तंभ', 'Match the pairs:\nColumn')} I (${C.head[0]}):\n${pick.map((p, i) => `(${AB[i]}) ${p[0]}`).join('\n')}\n${LN('स्तंभ', 'Column')} II (${C.head[1]}):\n${ro.map((j, i) => `(${NUM[i]}) ${pick[j][1]}`).join('\n')}`;
    const o = opt4(R, q, s(key), [...wrong], []); if (!o) return null;
    o.steps = [...pick.map(([l, r], i) => { const [w] = T.why(l, r); return `(${AB[i]}) ${l} → ${r}${w ? ` — ${w}` : ''}`; })];
    return o; };
  // statements: ok = the one true of four, bad = the one false of four (a false one = a true fact with one word changed)
  const fOkBad = (R, id, bad) => { const S4 = stOf(id); if (S4.length < 4) return null;
    const pick = R.shuffle(S4).slice(0, 4), odd = pick[0];
    const show = pick.map((s, i) => (i === 0 ? (bad ? s[2] : s[1]) : (bad ? s[1] : s[2])));
    const q = bad ? LN('खालीलपैकी चुकीचे विधान कोणते?', 'Which of the following statements is wrong?') : LN('खालीलपैकी योग्य विधान कोणते?', 'Which of the following statements is correct?');
    const o = opt4(R, q, show[0], show.slice(1), []); if (!o) return null;
    o.steps = isEn() ? [bad ? `✔ Wrong: "${odd[2]}" — correct statement: ${odd[1]}${odd[3] ? ` (reason: ${odd[3]})` : ''}` : `✔ Correct: "${odd[1]}"${odd[3] ? ` — reason: ${odd[3]}` : ''}`,
      ...pick.slice(1).map(s => (bad ? `• "${s[1]}" — correct` : `✘ "${s[2]}" — wrong; the truth: ${s[1]}`))] : [bad ? `✔ चुकीचे: "${odd[2]}" — बरोबर विधान: ${odd[1]}${odd[3] ? ` (कारण: ${odd[3]})` : ''}${pg(odd[4])}` : `✔ योग्य: "${odd[1]}"${odd[3] ? ` — कारण: ${odd[3]}` : ''}${pg(odd[4])}`,
      ...pick.slice(1).map(s => (bad ? `• "${s[1]}" — बरोबर` : `✘ "${s[2]}" — चूक; खरे: ${s[1]}`)), ...tail(id)];
    return o; };
  const fTwo = (R, id) => { const S4 = stOf(id); if (S4.length < 2) return null;
    const [a, b] = R.shuffle(S4).slice(0, 2), ta = R.r() < 0.5, tb = R.r() < 0.5, k = ta && tb ? 2 : ta ? 0 : tb ? 1 : 3;
    const keep = isEn() ? ['Only statement I is correct', 'Only statement II is correct', 'Both statements I and II are correct', 'Both statements are wrong'] : ['फक्त विधान I बरोबर', 'फक्त विधान II बरोबर', 'विधान I व II दोन्ही बरोबर', 'दोन्ही विधाने चूक'];
    const o = opt4(R, `${LN('विधान', 'Statement')} I: ${ta ? a[1] : a[2]}\n${LN('विधान', 'Statement')} II: ${tb ? b[1] : b[2]}\n${LN('योग्य पर्याय निवडा.', 'Choose the correct option.')}`, keep[k], keep.filter((_, i) => i !== k), [], keep); if (!o) return null;
    o.steps = [[a, ta, 'I'], [b, tb, 'II']].map(([s, t, n]) => (t ? `${LN(`विधान ${n} बरोबर`, `Statement ${n} is correct`)}${s[3] ? ` — ${s[3]}` : ''}` : `${LN(`विधान ${n} चूक — खरे`, `Statement ${n} is wrong — the truth`)}: ${s[1]}`)).concat(tail(id).filter(x => !/^युक्ती/.test(x)));
    return o; };
  const fAll = (R, id) => { const S4 = stOf(id); if (S4.length < 4) return null;
    const pick = R.shuffle(S4).slice(0, 4), tr = pick.map(() => R.r() < 0.6); if (!tr.some(Boolean)) tr[0] = true;
    const AB = ABL(), set = tr.map((t, i) => (t ? i : -1)).filter(i => i >= 0);
    const say = s => (s.length === 4 ? LN('सर्व (अ), (ब), (क), (ड)', 'All (a), (b), (c), (d)') : `${LN('फक्त', 'Only')} ${s.map(i => `(${AB[i]})`).join(', ')}`);
    const cand = [[0, 1, 2, 3], [0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3], [0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3], [0], [1], [2], [3]].filter(c => say(c) !== say(set));
    const q = `${LN('खालीलपैकी योग्य विधाने कोणती?', 'Which of the following statements are correct?')}\n${pick.map((s, i) => `(${AB[i]}) ${tr[i] ? s[1] : s[2]}`).join('\n')}`;
    const o = opt4(R, q, say(set), R.shuffle(cand).slice(0, 6).map(say), []); if (!o) return null;
    o.steps = [...pick.map((s, i) => (tr[i] ? `(${AB[i]}) ${LN('बरोबर', 'correct')}${s[3] ? ` — ${s[3]}` : ''}` : `(${AB[i]}) ${LN('चूक — खरे', 'wrong — the truth')}: ${s[1]}`)), ...tail(id)];
    return o; };
  const fOrder = (R, id) => { const sq = R.pick(seqOf(id)); if (!sq) return null; const [, name, items, why] = sq, n = Math.min(4, items.length);
    const st = R.ri(0, items.length - n), part = items.slice(st, st + n), AB = ABL(), shown = R.shuffle(part.map((x, i) => i));
    const lab = shown.map((j, i) => [AB[i], part[j]]), right = part.map(x => AB[lab.findIndex(z => z[1] === x)]).join(', ');
    const wrong = new Set(); for (let t = 0; wrong.size < 3 && t < 60; t++) { const p = R.shuffle(right.split(', ')); if (p.join(', ') !== right) wrong.add(p.join(', ')); }
    const o = opt4(R, `${name} — ${LN('योग्य क्रम लावा', 'put in the correct order')}:\n${lab.map(([a, x]) => `(${a}) ${x}`).join('\n')}`, right, [...wrong], []); if (!o) return null;
    o.steps = [`${LN('योग्य क्रम', 'Correct order')}: ${part.join(' → ')}`, why ? `${LN('कारण', 'Reason')}: ${why}` : '', ...tail(id).filter(x => !/^युक्ती/.test(x))].filter(Boolean);
    return o; };
  const fAr = (R, id) => { const a = R.pick(arOf(id)); if (!a) return null; const [, A, Rr, k, why] = a;
    const keep = isEn() ? ['Both (A) and (R) are correct and (R) is the correct explanation of (A)', 'Both (A) and (R) are correct, but (R) is not the explanation of (A)', '(A) is correct, (R) is wrong', '(A) is wrong, (R) is correct'] : ['(A) व (R) दोन्ही बरोबर आणि (R) हे (A) चे योग्य स्पष्टीकरण', '(A) व (R) दोन्ही बरोबर, पण (R) हे (A) चे स्पष्टीकरण नाही', '(A) बरोबर, (R) चूक', '(A) चूक, (R) बरोबर'];
    const o = opt4(R, `${LN('विधान', 'Assertion')} (A): ${A}\n${LN('कारण', 'Reason')} (R): ${Rr}\n${LN('योग्य पर्याय निवडा.', 'Choose the correct option.')}`, keep[k], keep.filter((_, i) => i !== k), [], keep); if (!o) return null;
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
        : f === 'not' ? tabsOf(id).some(c => notMode(id, c)) : f === 'match' || f === 'what' ? tabsOf(id).some(c => { const T = table(id, c); return T.R2L.size >= 4 && (f === 'what' || T.L2R.size >= 4); }) : tabsOf(id).length;   // a table with 2–3 classes has no four options: no empty kind in the practice list
      if (!ok) continue;
      const k = `n8f_${id.slice(2)}_${f}`; S.T[k] = { name: nm, gen: R => fn(R, id) }; S.WEIGHT[k] = w; ks.push(k);
    }
    FACT_KEYS[id] = ks;
  }
  const fk = id => (FACT_KEYS[id] || []).join(' ');
  // the checked bank's explanation: the fact row whose right / left is the bank's answer gives the reason
  const WHYS = {}, whyOf = en => WHYS[en ? 'en' : 'mr'] || (WHYS[en ? 'en' : 'mr'] = makeWhy([...new Set([...(FX.rel || []), ...(FX.st || [])].map(r => r[0]))].filter(id => !en || ED[id])));
  const makeWhy = ids => { const WHY = new Map(), rel = isEn() ? ids.flatMap(relOf) : FX.rel || [], st = isEn() ? ids.flatMap(stOf) : FX.st || [];
  for (const [, , l, r, w, p] of rel) if (w) { WHY.set(r, `${l} → ${r} — ${w}${pg(p)}`); if (!WHY.has(l)) WHY.set(l, `${l} → ${r} — ${w}${pg(p)}`); }
  for (const [, t, , w, p] of st) if (w) WHY.set(t, `${t} — ${w}${pg(p)}`);
  return WHY; };

  /* ── 2. reused fact-table kinds (MAHATET Paper 2, Balbharati 6th–8th) — only the plain forms, never TET PYQ / pedagogy ── */
  const TC_FORMS = ['who', 'what', 'not', 'match', 'stmt', 'order', 'ok', 'bad', 'tf', 'two', 'all', 'split'];
  /* ── 1c. science calculations (J3): every sum solved step by step with the reason of each step; wrong options are the
     mistakes children really make (forgot +32, used the mirror angle, took A as neutrons…). The teacher block (XT) gives
     the idea, a second quick way, the usual trap and the exam tip. Keys n8x_<topic>. ── */
  // English of an own kind: schNmmsEn<group>.js calls S.N8K.en(key, { teach, gen }) — same draws from R in the same order as here
  const XT = {}, XEN = {}, X = (k, name, w, teach, gen) => { S.T[k] = { name, gen: (R, L, g7) => (isEn() && XEN[k] ? XEN[k].gen(R, L, g7) : gen(R, L, g7)) }; S.WEIGHT[k] = w; XT[k] = teach; };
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

  /* ── 1e. गणित 8वी (J6): own n8m_* kinds, one exam form per kind (PYQ 2020–2026 forms). Every step says WHY, the way a
     teacher writes it on the board; wrong options = the slips children really make. Where the paper gives a figure the
     question carries one (fig) and the answer shows the solved figure (sfig). ── */
  const SFNT = 'font-family="Nirmala UI, Noto Sans Devanagari, Mangal, Arial, sans-serif"';
  const r1 = v => Math.round(v * 10) / 10;
  const svg = (w, h, b) => `<svg class="qfig" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
  const tx = (x, y, t, o = '') => `<text x="${r1(x)}" y="${r1(y)}" ${SFNT} ${/font-size=/.test(o) ? '' : 'font-size="14" '}${/text-anchor=/.test(o) ? '' : 'text-anchor="middle" '}${o}>${t}</text>`;
  const INK = 'stroke="#222" stroke-width="2"', DASH = 'stroke="#b45309" stroke-width="1.5" stroke-dasharray="5 4"', HL = 'fill="#b45309" font-weight="700"';
  const ln = (a, b, o = INK) => `<line x1="${r1(a[0])}" y1="${r1(a[1])}" x2="${r1(b[0])}" y2="${r1(b[1])}" ${o}/>`;
  const dot = p => `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="3" fill="#222"/>`;
  const withFig = (o, fig, sfig) => (o ? Object.assign(o, { fig, sfig }) : o);
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const fr = (p, q) => { const g = gcd(p, q) || 1, s = q < 0 ? -1 : 1; p = p / g * s; q = q / g * s; return q === 1 ? `${p}`.replace('-', '−') : `${p < 0 ? '−' : ''}${Math.abs(p)}/${q}`; };
  const sg = (n, first) => (first ? (n < 0 ? `−${-n}` : `${n}`) : (n < 0 ? ` − ${-n}` : ` + ${n}`));   // signed term
  const lin = (p, c, v = 'x') => `${p === 1 ? '' : p}${v}${c ? sg(c) : ''}`;                               // px + c
  // ── answer figures (owner 2026-12-18: "जिथे प्रश्नात आकृती व उत्तरात आकृती पाहिजे तिथे ती असावी") ──
  const FG = (() => {
    const THIN = 'stroke="#222" stroke-width="1.5"', DSH = 'stroke="#b45309" stroke-width="1.5" stroke-dasharray="5 4"', ORG = '#b45309';
    const poly = (ps, o = `fill="#fff7ef" ${INK}`) => `<polygon points="${ps.map(p => p.map(r1).join(',')).join(' ')}" ${o}/>`;
    const foot = (P, A, B) => { const dx = B[0] - A[0], dy = B[1] - A[1], t = ((P[0] - A[0]) * dx + (P[1] - A[1]) * dy) / (dx * dx + dy * dy); return [A[0] + t * dx, A[1] + t * dy, t]; };
    const meet = (P1, P2, P3, P4) => { const d = (P1[0] - P2[0]) * (P3[1] - P4[1]) - (P1[1] - P2[1]) * (P3[0] - P4[0]), a = P1[0] * P2[1] - P1[1] * P2[0], b = P3[0] * P4[1] - P3[1] * P4[0];
      return [(a * (P3[0] - P4[0]) - (P1[0] - P2[0]) * b) / d, (a * (P3[1] - P4[1]) - (P1[1] - P2[1]) * b) / d]; };
    const mid = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
    const fit = (pts, body, w = 300) => { const ys = pts.map(p => p[1]), y0 = Math.min(...ys) - 22, y1 = Math.max(...ys) + 24; return `<svg class="qfig" viewBox="0 ${r1(y0)} ${w} ${r1(y1 - y0)}" width="${w}" height="${r1(y1 - y0)}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`; };
    // त्रिकोणाचे शिरोलंब (लघु / काटकोन / विशाल) किंवा मध्यगा
    const tri = t => {
      const T = { acu: [[150, 25], [45, 190], [265, 190]], right: [[70, 30], [70, 190], [270, 190]], obt: [[105, 115], [30, 190], [285, 190]], cent: [[130, 25], [40, 190], [270, 190]] }[t], [A, B, C] = T, V = { A, B, C };
      let b = poly(T) + tx(A[0], A[1] - 8, 'A') + tx(B[0] - 10, B[1] + 14, 'B') + tx(C[0] + 10, C[1] + 14, 'C'), pts = [...T];
      if (t === 'cent') { const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
        for (const [v, p, q] of [['A', B, C], ['B', A, C], ['C', A, B]]) b += ln(V[v], mid(p, q), THIN) + dot(mid(p, q));
        return fit(pts, b + `<circle cx="${r1(G[0])}" cy="${r1(G[1])}" r="5" fill="${ORG}"/>` + tx(G[0] + 14, G[1] - 6, 'G', HL) + tx(150, Math.max(...pts.map(p => p[1])) + 20, 'तीनही मध्यगा आत — G नेहमी आत', `font-size="12" ${HL}`)); }
      const H = meet(A, foot(A, B, C), B, foot(B, A, C)); pts.push(H);
      for (const [v, p, q] of [['A', B, C], ['B', A, C], ['C', A, B]]) { const P = V[v], F = foot(P, p, q); if (Math.hypot(F[0] - P[0], F[1] - P[1]) < 1) continue;
        b += ln(P, F, THIN); if (F[2] < 0) b += ln(p, F, DSH); if (F[2] > 1) b += ln(q, F, DSH);
        const s = ((H[0] - P[0]) * (F[0] - P[0]) + (H[1] - P[1]) * (F[1] - P[1])) / ((F[0] - P[0]) ** 2 + (F[1] - P[1]) ** 2); if (s > 1.01) b += ln(F, H, DSH); if (s < -0.01) b += ln(P, H, DSH); }
      const where = { acu: 'O त्रिकोणाच्या आत', right: 'O काटकोनाच्या शिरोबिंदूवर (B)', obt: 'O त्रिकोणाच्या बाहेर' }[t];
      return fit(pts, b + `<circle cx="${r1(H[0])}" cy="${r1(H[1])}" r="5" fill="${ORG}"/>` + tx(H[0] + 14, H[1] - 6, 'O', HL) + tx(150, Math.max(...pts.map(p => p[1])) + 20, where, `font-size="12" ${HL}`));
    };
    // समांतरभुज चौकोन ABCD: ∠A व ∠B (लगत) किंवा ∠A व ∠C (संमुख)
    const para = (lA, lX, adj, hi) => { const A = [40, 170], B = [220, 170], C = [270, 50], D = [90, 50];
      return svg(310, 200, poly([A, B, C, D]) + tx(30, 186, 'A') + tx(230, 186, 'B') + tx(280, 44, 'C') + tx(80, 44, 'D') +
        tx(62, 160, `${lA}°`, `text-anchor="start" font-size="13" ${hi ? HL : ''}`) + (adj ? tx(212, 160, `${lX}°`, `text-anchor="end" font-size="13" ${hi ? HL : ''}`) : tx(248, 68, `${lX}°`, `text-anchor="end" font-size="13" ${hi ? HL : ''}`)) +
        (hi ? tx(155, 198, adj ? `लगतचे कोन: ${lA} + ${lX} = 180` : `संमुख कोन समान: ${lA} = ${lX}`, `font-size="12" ${HL}`) : '')); };
    // समलंब चौकोन: खाली a, वर b, उंची h
    const trap = (a, b, hl, hi, area) => { const k = 220 / Math.max(a, b), wa = a * k, wb = b * k, P = [[150 - wa / 2, 160], [150 + wa / 2, 160], [165 + wb / 2, 50], [165 - wb / 2, 50]], hx = Math.max(P[0][0], P[3][0]) + 14, top = [hx, 50], ft = [hx, 160];
      return svg(300, 200, poly(P) + ln(top, ft, DSH) + `<polyline points="${r1(ft[0])},152 ${r1(ft[0] + 8)},152 ${r1(ft[0] + 8)},160" fill="none" stroke="#222" stroke-width="1"/>` +
        tx(150, 178, `${a}`, hi ? HL : '') + tx(165, 42, `${b}`, hi ? HL : '') + tx(ft[0] + 12, 110, `h = ${hl}`, `text-anchor="start" font-size="13" ${hi ? HL : ''}`) +
        (hi ? tx(150, 196, `½ × (${a} + ${b}) × ${hl} = ${area}`, `font-size="12" ${HL}`) : '')); };
    // इष्टिकाचिती / घन
    const box = (l, b, h, hi, note = '') => { const X0 = 40, Y0 = 70, W = 150, Hh = 90, d = 45;
      const f = [[X0, Y0], [X0 + W, Y0], [X0 + W, Y0 + Hh], [X0, Y0 + Hh]], tp = [[X0, Y0], [X0 + d, Y0 - d * 0.6], [X0 + W + d, Y0 - d * 0.6], [X0 + W, Y0]], sd = [[X0 + W, Y0], [X0 + W + d, Y0 - d * 0.6], [X0 + W + d, Y0 + Hh - d * 0.6], [X0 + W, Y0 + Hh]];
      return svg(300, 200, poly(f) + poly(tp, `fill="#fde7cf" ${INK}`) + poly(sd, `fill="#fbd9b5" ${INK}`) + tx(X0 + W / 2, Y0 + Hh + 18, `लांबी ${l}`, hi ? HL : '') +
        tx(X0 + W + d / 2 + 14, Y0 + Hh - d * 0.3 + 14, `रुंदी ${b}`, `text-anchor="start" font-size="12" ${hi ? HL : ''}`) + tx(X0 - 6, Y0 + Hh / 2 + 4, `उंची ${h}`, `text-anchor="end" font-size="12" ${hi ? HL : ''}`) + (note ? tx(150, 194, note, `font-size="12" ${HL}`) : '')); };
    const cyl = (r, h, hi, note = '') => svg(300, 210, `<rect x="90" y="40" width="120" height="130" fill="#fff7ef" stroke="none"/>` + `<ellipse cx="150" cy="170" rx="60" ry="16" fill="#fde7cf" ${INK}/>` + ln([90, 40], [90, 170]) + ln([210, 40], [210, 170]) +
      `<ellipse cx="150" cy="40" rx="60" ry="16" fill="#fde7cf" ${INK}/>` + ln([150, 40], [210, 40], THIN) + dot([150, 40]) + tx(180, 34, `r = ${r}`, `font-size="12" ${hi ? HL : ''}`) + tx(220, 110, `h = ${h}`, `text-anchor="start" font-size="12" ${hi ? HL : ''}`) + (note ? tx(150, 204, note, `font-size="12" ${HL}`) : ''));
    const cubes = n => { const s = Math.min(36, 140 / n), X0 = 40, Y0 = 50 + n * s * 0.5; let b = '';
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = X0 + j * s + i * s * 0.5, y = Y0 - i * s * 0.5; b += poly([[x, y], [x + s, y], [x + s * 1.5, y - s * 0.5], [x + s * 0.5, y - s * 0.5]], 'fill="#fde7cf" stroke="#222" stroke-width="1"'); }
      for (let k = 0; k < n * n; k++) b += `<rect x="${r1(X0 + (k % n) * s)}" y="${r1(Y0 + Math.floor(k / n) * s)}" width="${r1(s)}" height="${r1(s)}" fill="#fff7ef" stroke="#222" stroke-width="1"/>`;
      for (let k = 0; k < n * n; k++) { const i = k % n, j = Math.floor(k / n), x = X0 + n * s + i * s * 0.5, y = Y0 + j * s - i * s * 0.5; b += poly([[x, y], [x + s * 0.5, y - s * 0.5], [x + s * 0.5, y + s * 0.5], [x, y + s]], 'fill="#fbd9b5" stroke="#222" stroke-width="1"'); }
      return svg(300, Y0 + n * s + 30, b + tx(X0 + n * s * 1.5 + 20, Y0 + n * s / 2, `${n} × ${n} × ${n} = ${n ** 3}`, `text-anchor="start" font-size="13" ${HL}`)); };
    // चाक: एका फेऱ्यात परीघाएवढे अंतर
    const wheel = (r, c) => svg(300, 190, `<circle cx="70" cy="80" r="50" fill="#fff7ef" ${INK}/>` + dot([70, 80]) + ln([70, 80], [120, 80], THIN) + tx(95, 74, `r = ${r}`, 'font-size="12"') + ln([20, 130], [290, 130]) +
      (c ? ln([70, 140], [70 + 210, 140], `stroke="${ORG}" stroke-width="3"`) + tx(175, 160, `1 फेरा = 2 × 22/7 × ${r} = ${c} सेमी`, `font-size="12" ${HL}`) + `<circle cx="245" cy="80" r="50" fill="none" stroke="#999" stroke-dasharray="4 4"/>` : tx(175, 160, 'एका फेऱ्यात किती अंतर?', 'font-size="12"')));
    // कंस: लघुकंस AB (खाली, रंगात), विशालकंस AXB (वर)
    const arc = (a, la, lb, hi) => { const O = [150, 105], R0 = 78, rad = d => d * Math.PI / 180, A = [O[0] + R0 * Math.cos(rad(90 + a / 2)), O[1] + R0 * Math.sin(rad(90 + a / 2))], B = [O[0] + R0 * Math.cos(rad(90 - a / 2)), O[1] + R0 * Math.sin(rad(90 - a / 2))];
      const minor = `<path d="M ${r1(A[0])} ${r1(A[1])} A ${R0} ${R0} 0 0 0 ${r1(B[0])} ${r1(B[1])}" fill="none" stroke="${ORG}" stroke-width="4"/>`;
      return svg(300, 215, `<circle cx="150" cy="105" r="${R0}" fill="#fff7ef" ${INK}/>` + minor + ln(O, A, THIN) + ln(O, B, THIN) + dot(O) + tx(138, 100, 'O') + tx(A[0] - 10, A[1] + 12, 'A') + tx(B[0] + 10, B[1] + 12, 'B') + tx(150, 18, 'X') + dot([150, 27]) +
        tx(150, 132, `${la}`, `font-size="12" ${hi ? HL : ''}`) + tx(150, 70, `विशालकंस AXB = ${lb}`, `font-size="11" ${hi ? HL : ''}`) + (hi ? tx(150, 208, `${a} + ${360 - a} = 360°`, `font-size="12" ${HL}`) : '')); };
    // एकरूपता: दोन त्रिकोण, दिलेले संगत भाग सारख्या खुणांनी
    const T1 = [[80, 30], [30, 160], [140, 160]], T2 = T1.map(([x, y]) => [x + 150, y]);
    const tick = (P, Q, n) => { const M = mid(P, Q), dx = Q[0] - P[0], dy = Q[1] - P[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L; let s = '';
      for (let i = 0; i < n; i++) { const c = [M[0] + ux * (i - (n - 1) / 2) * 5, M[1] + uy * (i - (n - 1) / 2) * 5]; s += ln([c[0] - uy * 6, c[1] + ux * 6], [c[0] + uy * 6, c[1] - ux * 6], `stroke="${ORG}" stroke-width="2"`); } return s; };
    const angM = (V, P, Q, n, right) => { if (right) { const u = (X) => { const d = Math.hypot(X[0] - V[0], X[1] - V[1]); return [(X[0] - V[0]) / d * 12, (X[1] - V[1]) / d * 12]; }, a = u(P), b = u(Q);
        return `<polyline points="${r1(V[0] + a[0])},${r1(V[1] + a[1])} ${r1(V[0] + a[0] + b[0])},${r1(V[1] + a[1] + b[1])} ${r1(V[0] + b[0])},${r1(V[1] + b[1])}" fill="none" stroke="${ORG}" stroke-width="2"/>`; }
      let s = ''; for (let i = 0; i < n; i++) { const r = 14 + 5 * i, a1 = Math.atan2(P[1] - V[1], P[0] - V[0]), a2 = Math.atan2(Q[1] - V[1], Q[0] - V[0]);
        s += `<path d="M ${r1(V[0] + r * Math.cos(a1))} ${r1(V[1] + r * Math.sin(a1))} A ${r} ${r} 0 0 ${((a2 - a1 + 2 * Math.PI) % (2 * Math.PI)) < Math.PI ? 1 : 0} ${r1(V[0] + r * Math.cos(a2))} ${r1(V[1] + r * Math.sin(a2))}" fill="none" stroke="${ORG}" stroke-width="2"/>`; } return s; };
    const PARTS = { 'बाबाबा': [['s', 0, 1, 1], ['s', 1, 2, 2], ['s', 2, 0, 3]], 'बाकोबा': [['s', 0, 1, 1], ['a', 1, 1], ['s', 1, 2, 2]], 'कोबाको': [['a', 1, 1], ['s', 1, 2, 1], ['a', 2, 2]],
      'कोकोबा': [['a', 0, 1], ['a', 1, 2], ['s', 1, 2, 1]], 'कर्णभुजा': [['r', 1], ['s', 0, 2, 2], ['s', 0, 1, 1]] };
    const cong = (test, hi) => { const RT = [[30, 30], [30, 160], [140, 160]], RT2 = RT.map(([x, y]) => [x + 150, y]), [P1, P2] = test === 'कर्णभुजा' ? [RT, RT2] : [T1, T2];
      const mark = Tv => (PARTS[test] || []).map(p => p[0] === 's' ? tick(Tv[p[1]], Tv[p[2]], p[3]) : p[0] === 'a' ? angM(Tv[p[1]], Tv[(p[1] + 1) % 3], Tv[(p[1] + 2) % 3], p[2]) : angM(Tv[1], Tv[0], Tv[2], 1, true)).join('');
      const lab = (Tv, ns) => tx(Tv[0][0], Tv[0][1] - 8, ns[0]) + tx(Tv[1][0] - 10, Tv[1][1] + 14, ns[1]) + tx(Tv[2][0] + 10, Tv[2][1] + 14, ns[2]);
      return svg(320, 205, poly(P1) + poly(P2) + mark(P1) + mark(P2) + lab(P1, 'ABC') + lab(P2, 'PQR') + (hi ? tx(150, 198, `सारख्या खुणा = एकरूप भाग → ${test}`, `font-size="12" ${HL}`) : '')); };
    const corr = (N1, N2) => { const COL = ['#dc2626', '#2563eb', '#16a34a'], lab = (Tv, ns) => Tv.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${COL[i]}"/>` + tx(p[0] + [0, -12, 12][i], p[1] + [-10, 16, 16][i], ns[i], `fill="${COL[i]}" font-weight="700"`)).join('');
      return svg(320, 205, poly(T1) + poly(T2) + lab(T1, N1) + lab(T2, N2) + tx(150, 198, `${N1.map((c, i) => `${c} ↔ ${N2[i]}`).join(', ')} (सारखा रंग = संगत)`, `font-size="12" ${HL}`)); };
    // तीन रंगांचा घन: पुढे लाल, वर पिवळा, उजवीकडे निळा (समोरासमोर तोच रंग); मोजलेले लहान घन रंगवून
    const cube3 = (n, pick, note) => { const s = 22, X0 = 20, Y0 = 30 + n * s * 0.5, FC = { F: 'लाल', T: 'पिवळा', S: 'निळा' };
      const cols = (f, a, b) => { const c = new Set([FC[f]]), e = n - 1;
        if (f === 'F') { if (b === 0 || b === e) c.add('पिवळा'); if (a === 0 || a === e) c.add('निळा'); }
        if (f === 'T') { if (a === 0 || a === e) c.add('लाल'); if (b === 0 || b === e) c.add('निळा'); }
        if (f === 'S') { if (a === 0 || a === e) c.add('लाल'); if (b === 0 || b === e) c.add('पिवळा'); } return c; };
      const cell = (f, a, b) => f === 'F' ? [[X0 + a * s, Y0 + b * s], [X0 + (a + 1) * s, Y0 + b * s], [X0 + (a + 1) * s, Y0 + (b + 1) * s], [X0 + a * s, Y0 + (b + 1) * s]]
        : f === 'T' ? (() => { const x = X0 + b * s + a * s * 0.5, y = Y0 - a * s * 0.5; return [[x, y], [x + s, y], [x + s * 1.5, y - s * 0.5], [x + s * 0.5, y - s * 0.5]]; })()
        : (() => { const x = X0 + n * s + a * s * 0.5, y = Y0 + b * s - a * s * 0.5; return [[x, y], [x + s * 0.5, y - s * 0.5], [x + s * 0.5, y + s * 0.5], [x, y + s]]; })();
      const FILL = { F: '#fca5a5', T: '#fde68a', S: '#93c5fd' }; let b = '';
      for (const f of ['T', 'F', 'S']) for (let a = 0; a < n; a++) for (let c = 0; c < n; c++) { const on = pick(cols(f, a, c));
        b += poly(cell(f, a, c), `fill="${FILL[f]}" stroke="#222" stroke-width="1"`) + (on ? poly(cell(f, a, c), `fill="${ORG}" fill-opacity="0.75" stroke="#222" stroke-width="1"`) : ''); }
      const W = X0 * 2 + n * s * 1.5 + 70;
      return svg(W, Y0 + n * s + 34, b + tx(X0 + n * s * 1.5 + 34, 26, 'पिवळा', 'font-size="11"') + tx(X0 + n * s / 2, Y0 + n * s + 13, 'लाल', 'font-size="11"') + tx(X0 + n * s * 1.5 + 36, Y0 + n * s / 2, 'निळा', 'font-size="11"') + tx(W / 2, Y0 + n * s + 30, note, `font-size="11" ${HL}`)); };
    return { cube3, tri, para, trap, box, cyl, cubes, wheel, arc, cong, corr };
  })();

  /* परिमेय व अपरिमेय संख्या (पाठ 1) */
  X('n8m_irr', 'परिमेय की अपरिमेय ओळखा', 2, {
    idea: 'p/q (q ≠ 0) रूपात लिहिता येणारी संख्या परिमेय. पूर्ण वर्ग नसलेल्या संख्येचे वर्गमूळ (√2, √3, √5 …) अपरिमेय — तिचे दशांश रूप अखंड व अनावर्ती असते.',
    easy: 'आधी मुळाखालचा आकडा पूर्ण वर्ग / पूर्ण घन आहे का पाहा: √49 = 7, ∛8 = 2 — मग ती परिमेयच.',
    trap: '√ चिन्ह दिसले म्हणून लगेच अपरिमेय म्हणू नका; आणि 0.2323… सारखी आवर्ती दशांश संख्या परिमेयच असते.',
    tip: 'पर्यायातील प्रत्येक संख्या सोडवून (√49 = 7, 2∛8 = 4) पाहा — जी सुटत नाही तीच अपरिमेय.' }, R => {
    const nsq = R.pick([2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 15, 18]), sq = R.pick([4, 9, 16, 25, 36, 49, 64, 81, 100]), cb = R.pick([8, 27, 64, 125]), k = R.pick([2, 3]);
    const d = R.pick([[23, 99], [7, 9], [45, 99], [5, 9]]), dd = `0.${String(d[0]).repeat(d[0] < 10 ? 4 : 2)}…`;
    const rat = [[`√${sq}`, `√${sq} = ${Math.sqrt(sq)}, पूर्णांक — म्हणून परिमेय`], [`${k}∛${cb}`, `∛${cb} = ${Math.cbrt(cb)}, म्हणून ${k}∛${cb} = ${k * Math.round(Math.cbrt(cb))} — परिमेय`],
      [dd, `${dd} आवर्ती दशांश = ${fr(d[0], d[1])} — परिमेय`], [`${R.pick([3, 5, 7])}/${R.pick([4, 8, 11])}`, 'p/q रूपातच दिलेली — परिमेय']];
    const irr = [[`√${nsq}`, `${nsq} पूर्ण वर्ग नाही (${Math.floor(Math.sqrt(nsq)) ** 2} < ${nsq} < ${Math.ceil(Math.sqrt(nsq)) ** 2}), म्हणून √${nsq} अपरिमेय`],
      [`${k} + √${nsq}`, `√${nsq} अपरिमेय; परिमेय + अपरिमेय = अपरिमेय`], ['π', 'π चे दशांश रूप अखंड व अनावर्ती — अपरिमेय']];
    if (R.pick([1, 1, 0])) { const a = R.pick(irr.slice(0, 2)), w = R.shuffle(rat).slice(0, 3);
      return opt4(R, 'खालीलपैकी अपरिमेय संख्या कोणती?', a[0], w.map(x => x[0]), ['प्रत्येक पर्याय सोडवून पाहू:', ...w.map(x => x[1]), a[1]]); }
    const a = R.pick(rat), w = R.shuffle(irr).slice(0, 3);
    return opt4(R, 'खालीलपैकी परिमेय संख्या कोणती?', a[0], w.map(x => x[0]), ['प्रत्येक पर्याय तपासू:', a[1], ...w.map(x => x[1])]);
  });

  X('n8m_rec', 'आवर्ती दशांश → p/q', 2, {
    idea: 'आवर्ती दशांश संख्येला x म्हणा. जितके अंक आवर्ती, तितक्या शून्यांच्या 10 च्या घाताने गुणा (1 अंक → 10, 2 अंक → 100) आणि मूळ संख्या वजा करा — आवर्ती भाग नाहीसा होतो.',
    easy: 'झटपट: 0.ab ab … = ab/99, 0.aaa … = a/9 — मग संक्षिप्त रूप करा.',
    trap: '0.4545… = 45/100 नाही (ते 0.45 झाले); आवर्ती असेल तर भाजक 99 / 9.',
    tip: 'उत्तर पुन्हा भागाकार करून तपासा: 5 ÷ 11 = 0.4545… .' }, R => {
    const t = R.pick(['one', 'two', 'two', 'whole']);
    if (t === 'one') { const a = R.pick([1, 2, 4, 5, 7, 8, 3, 6]), s = `0.${String(a).repeat(4)}…`, ans = fr(a, 9);
      return opt4(R, `${s} ही संख्या p/q रूपात लिहा.`, ans, [fr(a, 10), `${a}/99`, fr(a * 11, 100), fr(a, 90)],
        [`x = ${s} मानू`, `एकच अंक आवर्ती, म्हणून 10 ने गुणू: 10x = ${a}.${String(a).repeat(3)}…`, `10x − x = ${a} (आवर्ती भाग वजा होऊन जातो)`, `9x = ${a}, म्हणून x = ${a}/9${ans !== `${a}/9` ? ` = ${ans}` : ''}`]); }
    if (t === 'two') { const ab = R.pick([12, 15, 18, 23, 27, 36, 45, 54, 63, 72, 81, 14, 21, 35]), s = `0.${String(ab).repeat(3)}…`, ans = fr(ab, 99);
      return opt4(R, `${s} = ? (p/q रूपात)`, ans, [fr(ab, 100), fr(ab, 90), fr(ab, 9), fr(ab + 1, 99)],
        [`x = ${s} मानू`, `दोन अंक (${ab}) आवर्ती, म्हणून 100 ने गुणू: 100x = ${ab}.${String(ab).repeat(2)}…`, `100x − x = ${ab}, म्हणजे 99x = ${ab}`, `x = ${ab}/99${ans !== `${ab}/99` ? ` = ${ans} (मसावि ${gcd(ab, 99)} ने भागले)` : ''}`]); }
    const w = R.pick([1, 2, 3]), a = R.pick([1, 2, 4, 5, 7]), s = `${w}.${String(a).repeat(4)}…`, ans = fr(9 * w + a, 9);
    return opt4(R, `${s} ही संख्या p/q रूपात लिहा.`, ans, [fr(10 * w + a, 10), fr(w * 10 + a, 9), fr(9 * w + a, 99), fr(w * 9 - a, 9)],
      [`${s} = ${w} + 0.${String(a).repeat(4)}…`, `0.${String(a).repeat(4)}… = ${a}/9 (एक अंक आवर्ती → भाजक 9)`, `${w} + ${a}/9 = ${9 * w}/9 + ${a}/9 = ${9 * w + a}/9${ans !== `${9 * w + a}/9` ? ` = ${ans}` : ''}`]);
  });

  X('n8m_cmp', 'ऋण परिमेय संख्यांची तुलना', 1, {
    idea: 'संख्यारेषेवर उजवीकडची संख्या मोठी. ऋण संख्यांमध्ये 0 च्या जवळची (अंकाने लहान दिसणारी) संख्या मोठी: −2 > −7.',
    easy: 'सर्व संख्यांचे दशांश रूप (किंवा समान छेद) करा; मग "−" विसरून तुलना करा आणि क्रम उलटा करा.',
    trap: '−7/2 मधील 7 मोठा दिसतो म्हणून −7/2 मोठी नव्हे — ती 0 पासून जास्त दूर, म्हणून लहान.',
    tip: 'सर्वांत मोठी विचारली असेल तर 0 च्या सर्वांत जवळची निवडा.' }, R => {
    const pool = [[-1, 2], [-3, 4], [-2, 3], [-5, 6], [-7, 2], [-5, 4], [-7, 8], [-4, 5], [-9, 4], [-3, 2], [-11, 6], [-2, 5], [-7, 3], [-5, 3]];
    const xs = R.shuffle(pool).slice(0, 4), v = xs.map(([p, q]) => p / q);
    if (new Set(v).size < 4) return null;
    const big = R.pick([1, 0]), iA = v.indexOf(big ? Math.max(...v) : Math.min(...v)), A = fr(...xs[iA]);
    return opt4(R, `खालीलपैकी ${big ? 'सर्वांत मोठी' : 'सर्वांत लहान'} परिमेय संख्या कोणती?`, A, xs.filter((_, i) => i !== iA).map(x => fr(...x)),
      ['दशांश रूपात लिहू: ' + xs.map((x, i) => `${fr(...x)} ${Math.abs(v[i] * 100 - Math.round(v[i] * 100)) < 1e-9 ? '=' : '≈'} ${String(nf(v[i])).replace('-', '−')}`).join(', '),
        'ऋण संख्यांमध्ये 0 च्या जवळची संख्या मोठी (संख्यारेषेवर उजवीकडे)', `म्हणून ${big ? 'सर्वांत मोठी' : 'सर्वांत लहान'} = ${A}`]);
  });

  X('n8m_term', 'खंडित की अखंड आवर्ती दशांश', 1, {
    idea: 'संक्षिप्त रूपातील p/q च्या छेदाचे मूळ अवयव फक्त 2 आणि / किंवा 5 असतील तर दशांश रूप खंडित; इतर अवयव (3, 7, 11 …) असेल तर अखंड आवर्ती.',
    easy: 'छेद 10, 100, 1000 चा अवयव आहे का पाहा: 3/8 = 375/1000 — खंडित.',
    trap: 'आधी अपूर्णांक संक्षिप्त करा: 6/15 = 2/5 — छेदातील 3 नाहीसा झाला, म्हणून खंडित.',
    tip: 'छेदाचे अवयव पाडा — हाच एक नियम पुरतो.' }, R => {
    const T = [[3, 8], [7, 20], [9, 25], [11, 40], [13, 16], [17, 50], [6, 15], [21, 28]], N = [[2, 3], [5, 6], [4, 7], [7, 12], [5, 11], [8, 9], [7, 15], [10, 21]];
    const one = R.pick([1, 0]), [a, b] = one ? R.pick(T) : R.pick(N), others = R.shuffle(one ? N : T).slice(0, 3);
    const fac = q => { const f = []; let n = q; for (const p of [2, 3, 5, 7, 11, 13]) while (n % p === 0) { f.push(p); n /= p; } return f.join(' × '); };
    const g = gcd(a, b), q = b / g;
    return opt4(R, `खालीलपैकी कोणत्या परिमेय संख्येचे दशांश रूप ${one ? 'खंडित' : 'अखंड आवर्ती'} आहे?`, `${a}/${b}`, others.map(([p, r]) => `${p}/${r}`),
      [g > 1 ? `${a}/${b} = ${fr(a, b)} (आधी संक्षिप्त रूप)` : `${a}/${b} संक्षिप्त रूपातच आहे`, `छेद ${q} = ${fac(q)}`,
        one ? 'छेदात फक्त 2 / 5 — म्हणून दशांश रूप खंडित' : 'छेदात 2, 5 शिवाय दुसरा अवयव — म्हणून दशांश रूप अखंड आवर्ती',
        `बाकीच्या पर्यायांच्या छेदांत ${one ? '3, 7, 11 सारखे अवयव' : 'फक्त 2 / 5'} — ते ${one ? 'अखंड आवर्ती' : 'खंडित'}`]);
  });

  /* समांतर रेषा व छेदिका (पाठ 2) — l ∥ m (आडव्या), छेदिका t वरून खाली उजवीकडे; P = l वरचा, Q = m वरचा छेदनबिंदू */
  const PAR = (() => {
    const P = [120, 60], Q = [190, 150], top = [85, 15], bot = [225, 195];
    const off = { TL: [-20, -8, 'end'], TR: [12, -8, 'start'], BL: [-12, 20, 'end'], BR: [20, 20, 'start'] };   // inside each angle's wedge
    const at = (pt, pos, t, o = '') => tx(pt[0] + off[pos][0], pt[1] + off[pos][1], t, `text-anchor="${off[pos][2]}" ${o}`);
    const base = () => ln([20, 60], [300, 60]) + ln([20, 150], [300, 150]) + ln(top, bot) + tx(310, 64, 'l', 'font-style="italic"') + tx(310, 154, 'm', 'font-style="italic"') + tx(232, 205, 't', 'font-style="italic"') + dot(P) + dot(Q);
    return { P, Q, at, fig: body => svg(330, 215, base() + body) };
  })();
  const ACUTE = { TL: 1, BR: 1, TR: 0, BL: 0 };   // t खाली-उजवीकडे जाते: TL व BR लघुकोन, TR व BL विशालकोन
  X('n8m_parAng', 'समांतर रेषा: संगत, व्युत्क्रम, आंतरकोन (आकृती)', 3, {
    idea: 'दोन समांतर रेषांना छेदिकेने छेदले की: संगत कोन समान, व्युत्क्रम कोन समान, आणि छेदिकेच्या एकाच बाजूचे आंतरकोन पूरक (बेरीज 180°).',
    easy: 'आकृतीत दोनच मापे असतात — लघुकोन व विशालकोन. दोन्ही कोन लघु (किंवा दोन्ही विशाल) असतील तर समान, एक लघु व एक विशाल असेल तर बेरीज 180°.',
    trap: 'आंतरकोन समान धरू नका — ते पूरक असतात. समीकरण सोडवल्यावर x हेच उत्तर का कोनाचे माप, ते प्रश्नात पुन्हा पाहा.',
    tip: 'x मिळाल्यावर दोन्ही कोनांत ठेवून तपासा: समान / बेरीज 180° येते का.' }, R => {
    const rel = R.pick(['cor', 'alt', 'int']);
    const pairs = { cor: [['TL', 'TL'], ['TR', 'TR'], ['BL', 'BL'], ['BR', 'BR']], alt: [['BR', 'TL'], ['BL', 'TR']], int: [['BR', 'TR'], ['BL', 'TL']] }[rel];
    const [p1, p2] = R.pick(pairs), A = ACUTE[p1] ? R.pick([40, 45, 50, 55, 60, 65, 70, 75]) : R.pick([105, 110, 115, 120, 125, 130, 135, 140]);
    const B = rel === 'int' ? 180 - A : A, x = R.pick([5, 10, 15, 20, 25]), c1 = R.pick([1, 2, 3, 4]), c2 = R.pick([1, 2, 3, 4, 5].filter(c => c !== c1 || rel === 'int'));
    const k1 = A - c1 * x, k2 = B - c2 * x, e1 = lin(c1, k1), e2 = lin(c2, k2);
    const name = { cor: 'संगत कोन', alt: 'व्युत्क्रम कोन', int: 'आंतरकोन (छेदिकेच्या एकाच बाजूचे)' }[rel];
    const fig = PAR.fig(PAR.at(PAR.P, p1, `(${e1})°`) + PAR.at(PAR.Q, p2, `(${e2})°`));
    const sfig = PAR.fig(PAR.at(PAR.P, p1, `${A}°`, HL) + PAR.at(PAR.Q, p2, `${B}°`, HL));
    const eq = rel === 'int' ? `(${e1}) + (${e2}) = 180` : `${e1} = ${e2}`;
    const solve = rel === 'int' ? `${c1 + c2}x${sg(k1 + k2)} = 180 → ${c1 + c2}x = ${180 - k1 - k2} → x = ${x}` : `${c1 - c2 === 1 ? '' : c1 - c2 === -1 ? '−' : c1 - c2}x = ${k2 - k1} → x = ${x}`;
    const wrongX = [];
    if (rel === 'int') { if (c1 !== c2 && (k2 - k1) % (c1 - c2) === 0) wrongX.push((k2 - k1) / (c1 - c2)); } else { const s = 180 - k1 - k2; if (s % (c1 + c2) === 0) wrongX.push(s / (c1 + c2)); }
    const askAng = R.pick([0, 1]);
    const o = askAng
      ? opt4(R, `आकृतीत रेषा l ∥ रेषा m आणि t ही छेदिका आहे. आकृतीत दाखवलेल्या मापांवरून वरच्या कोनाचे (रेषा l वरील) माप किती?`, `${A}°`, [`${180 - A}°`, `${x}°`, `${A + 10}°`, `${Math.abs(A - 10)}°`, ...wrongX.map(w => `${c1 * w + k1}°`)],
        [`हे दोन कोन ${name} आहेत — ${rel === 'int' ? 'ते पूरक असतात' : 'ते समान असतात'}`, eq, solve, `वरचा कोन = ${e1} = ${c1 === 1 ? '' : c1 + ' × '}${x}${sg(k1)} = ${A}°`, `तपासणी: खालचा कोन ${B}° — ${rel === 'int' ? `${A} + ${B} = 180 ✓` : `${A} = ${B} ✓`}`])
      : opt4(R, 'आकृतीत रेषा l ∥ रेषा m आणि t ही छेदिका आहे. तर x ची किंमत किती?', `${x}`, [...wrongX.filter(w => w > 0).map(String), `${A}`, `${x + 5}`, `${x * 2}`, `${Math.max(1, x - 5)}`],
        [`हे दोन कोन ${name} आहेत — ${rel === 'int' ? 'समांतर रेषांचे आंतरकोन पूरक, म्हणजे बेरीज 180°' : 'समांतर रेषांचे असे कोन समान'}`, eq, solve, `तपासणी: ${e1} = ${A}°, ${e2} = ${B}° — ${rel === 'int' ? `${A} + ${B} = 180 ✓` : `दोन्ही ${A}° ✓`}`]);
    return withFig(o, fig, sfig);
  });

  X('n8m_parZig', 'दोन समांतर रेषांमधील बिंदूचा कोन (Z आकृती)', 2, {
    idea: 'दोन समांतर रेषांच्या मधोमध असलेल्या बिंदूतून त्यांना समांतर रेषा काढा; तिच्या दोन्ही बाजूंना व्युत्क्रम कोन तयार होतात, म्हणून मधला कोन = दोन्ही बाहेरच्या कोनांची बेरीज.',
    easy: 'थेट नियम: ∠AEC = ∠BAE + ∠DCE (दोन्ही कोन एकाच दिशेने, उजवीकडे उघडणारे).',
    trap: '180 मधून वजा करू नका — मधला कोन बेरीज असतो (उदा. 50° + 70° = 120°).',
    tip: 'शंका आली तर E मधून तुटक समांतर रेषा काढा आणि दोन व्युत्क्रम कोन जोडा.' }, R => {
    const p = R.pick([30, 35, 40, 45, 50, 55, 60]), q = R.pick([25, 30, 40, 50, 65, 70].filter(v => v !== p)), A = [80, 50], C = [80, 170], E = [210, 110];
    const base = b => svg(320, 210, ln([20, 50], [300, 50]) + ln([20, 170], [300, 170]) + ln(A, E) + ln(C, E) + dot(A) + dot(C) + dot(E) +
      tx(72, 40, 'A') + tx(290, 40, 'B') + tx(72, 192, 'C') + tx(290, 192, 'D') + tx(222, 100, 'E') + tx(310, 54, 'l', 'font-style="italic"') + tx(310, 174, 'm', 'font-style="italic"') + b);
    const r = R.pick([0, 1]);
    const fig = base(tx(122, 66, r ? `${p}°` : `${p}°`) + tx(122, 162, r ? '?' : `${q}°`) + tx(188, 114, r ? `${p + q}°` : '?'));
    const sfig = base(ln([110, 110], [300, 110], DASH) + tx(122, 66, `${p}°`) + tx(122, 162, `${q}°`, r ? HL : '') + tx(160, 104, `${p}°`, `font-size="12" ${HL}`) + tx(160, 126, `${q}°`, `font-size="12" ${HL}`) + tx(298, 104, '∥ l', 'font-size="12" text-anchor="end" fill="#b45309"'));
    const o = r
      ? opt4(R, `आकृतीत रेषा l ∥ रेषा m. ∠BAE = ${p}° आणि ∠AEC = ${p + q}° असल्यास ∠DCE = ?`, `${q}°`, [`${180 - p - q}°`, `${p}°`, `${180 - q}°`, `${p + q}°`, `${q + 10}°`],
        ['E मधून l ला समांतर तुटक रेषा काढू; ती m लाही समांतर', `वरचा भाग: ∠BAE = ${p}° चा व्युत्क्रम कोन, म्हणून ${p}°`, `म्हणून खालचा भाग = ${p + q} − ${p} = ${q}°`, `खालचा भाग हा ∠DCE चा व्युत्क्रम कोन, म्हणून ∠DCE = ${q}°`])
      : opt4(R, `आकृतीत रेषा l ∥ रेषा m. ∠BAE = ${p}° आणि ∠DCE = ${q}° असल्यास ∠AEC = ?`, `${p + q}°`, [`${180 - p - q}°`, `${Math.abs(p - q)}°`, `${360 - p - q}°`, `${180 - Math.abs(p - q)}°`],
        ['E मधून l ला समांतर तुटक रेषा काढू; ती m लाही समांतर', `∠BAE व वरचा भाग व्युत्क्रम कोन — म्हणून वरचा भाग ${p}°`, `∠DCE व खालचा भाग व्युत्क्रम कोन — म्हणून खालचा भाग ${q}°`, `∠AEC = ${p} + ${q} = ${p + q}°`]);
    return withFig(o, fig, sfig);
  });

  /* घातांक व घनमूळ (पाठ 3) */
  X('n8m_fracIdx', 'परिमेय घातांक: a^(m/n) ची किंमत', 2, {
    idea: 'a^(m/n) = (a चे n-वे मूळ)^m. छेद n मूळ सांगतो, अंश m घात सांगतो. ऋण घातांक म्हणजे गुणाकार व्यस्त: a^(−k) = 1 / a^k.',
    easy: 'आधी मूळ काढा, मग घात करा — आकडे लहान राहतात: 27^(2/3) = (∛27)² = 3² = 9.',
    trap: '27^(2/3) = 27 × 2 ÷ 3 = 18 असे गुणून-भागू नका; ऋण घातांकाने उत्तर ऋण होत नाही, अपूर्णांक होते.',
    tip: 'पायाचे अवयव पाडून पाहा: 81 = 3⁴, 32 = 2⁵ — घातांकांचा गुणाकार करा.' }, R => {
    const B = [[8, 3, 2], [27, 3, 3], [64, 3, 4], [125, 3, 5], [16, 4, 2], [81, 4, 3], [32, 5, 2], [243, 5, 3], [25, 2, 5], [36, 2, 6], [49, 2, 7], [64, 6, 2], [16, 2, 4]];
    const [a, n, r] = R.pick(B), m = R.pick([1, 2, 3, 4].filter(v => v % n && r ** v <= 1100)), neg = R.pick([0, 0, 1]), val = r ** m;
    const ans = neg ? `1/${val}` : `${val}`, rootName = n === 2 ? 'वर्गमूळ' : n === 3 ? 'घनमूळ' : `${n}-वे मूळ`;
    const W = neg ? [`${val}`, `−${val}`, `1/${r * m}`, `−1/${val}`, `1/${r ** (m + 1)}`] : [`${nf(a * m / n)}`, `${r * m}`, `${r ** (m + 1)}`, `1/${val}`, `${r ** n}`];
    return opt4(R, `${a}^(${neg ? '−' : ''}${m}/${n}) = ?`, ans, W,
      [`${a}^(${m}/${n}) म्हणजे ${a} चे ${rootName} काढून त्याचा घात ${m}`, `${a} = ${r}^${n}, म्हणून ${a} चे ${rootName} = ${r}`, `${r}^${m} = ${val}`, ...(neg ? [`घातांक ऋण आहे, म्हणून गुणाकार व्यस्त: 1/${val}`] : [])]);
  });

  X('n8m_cbrtDec', 'दशांश संख्येचे घनमूळ', 2, {
    idea: 'घनात दशांश स्थळे तिप्पट होतात (0.7³ = 0.343: 1 स्थळ → 3 स्थळे). म्हणून घनमूळ काढताना दशांश स्थळांच्या संख्येला 3 ने भागा.',
    easy: 'दशांश चिन्ह विसरून अंकांचे घनमूळ काढा (343 → 7), मग दशांश स्थळे ÷ 3 एवढी स्थळे ठेवा.',
    trap: '0.000343 चे घनमूळ 0.7 नाही — 6 स्थळे ÷ 3 = 2 स्थळे, म्हणून 0.07. वर्गमूळाचा नियम (÷ 2) वापरू नका.',
    tip: 'उत्तराचा घन करून तपासा.' }, R => {
    const k = R.pick([2, 3, 4, 5, 6, 7, 8, 9, 11, 12]), d = R.pick([1, 1, 2]), cube = k ** 3, s = (cube / 10 ** (3 * d)).toFixed(3 * d), ans = (k / 10 ** d).toFixed(d);
    const W = [(k / 10 ** (d + 1)).toFixed(d + 1), d > 1 ? (k / 10 ** (d - 1)).toFixed(d - 1) : `${k}`, (k * k / 10 ** (2 * d)).toFixed(2 * d), (k * 3 / 10 ** d).toFixed(d), (k / 10 ** (3 * d)).toFixed(3 * d)];
    return opt4(R, `∛${s} = ?`, ans, W.map(w => String(Number(w))),
      [`${s} = ${cube} / ${'1' + '0'.repeat(3 * d)} (दशांश स्थळे ${3 * d})`, `∛${cube} = ${k} (कारण ${k} × ${k} × ${k} = ${cube})`, `∛${'1' + '0'.repeat(3 * d)} = ${'1' + '0'.repeat(d)}`, `म्हणून उत्तर ${k}/${'1' + '0'.repeat(d)} = ${ans} — ${3 * d} स्थळे ÷ 3 = ${d} स्थळ${d > 1 ? 'े' : ''}`, `तपासणी: ${ans}³ = ${s} ✓`]);
  });

  /* त्रिकोणाचे शिरोलंब व मध्यगा (पाठ 4) — G मध्यगा संपातबिंदू प्रत्येक मध्यगेला 2:1 मध्ये विभागतो (पुस्तक पृ. 21) */
  X('n8m_cent', 'मध्यगा संपातबिंदू: 2 : 1 (आकृती)', 2, {
    idea: 'त्रिकोणाच्या तीनही मध्यगा एका बिंदूत (G) मिळतात. G प्रत्येक मध्यगेचे 2 : 1 गुणोत्तरात विभाजन करतो — शिरोबिंदूकडचा भाग दुप्पट.',
    easy: 'मध्यगा = 3 भाग. शिरोबिंदू ते G = 2 भाग, G ते बाजूचा मध्यबिंदू = 1 भाग.',
    trap: 'AG व GD उलटे लावू नका — शिरोबिंदूकडचा (AG) भाग मोठा. AD = AG + GD, फक्त AG नव्हे.',
    tip: 'एक भाग किती ते आधी काढा; मग जो भाग विचारला तो लगेच मिळतो.' }, R => {
    const A = [150, 20], B = [40, 190], C = [270, 190], D = [155, 190], G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    const u = R.pick([2, 2.5, 3, 4, 5, 6, 7, 1.5, 8]), AG = 2 * u, GD = u, AD = 3 * u, t = R.pick(['AD', 'AG', 'GD']);
    const base = b => svg(310, 215, `<polygon points="${[A, B, C].map(p => p.join(',')).join(' ')}" fill="#fff7ef" ${INK}/>` + ln(A, D) + dot(G) + dot(D) +
      tx(150, 14, 'A') + tx(30, 204, 'B') + tx(282, 204, 'C') + tx(155, 208, 'D') + tx(170, 136, 'G') + b);
    const lab = (who, v, o = '') => tx(who === 'AG' ? 146 : 148, who === 'AG' ? 84 : 172, v, `text-anchor="end" ${o}`);
    const give = { AD: [`l(AD) = ${nf(AD)}`], AG: [`l(AG) = ${nf(AG)}`], GD: [`l(GD) = ${nf(GD)}`] }[t][0];
    const ask = t === 'AD' ? R.pick(['AG', 'GD']) : t === 'AG' ? R.pick(['GD', 'AD']) : R.pick(['AG', 'AD']);
    const val = { AG, GD, AD }[ask];
    const fig = base((t === 'AG' ? lab('AG', nf(AG)) : t === 'GD' ? lab('GD', nf(GD)) : tx(146, 120, `AD = ${nf(AD)}`, 'text-anchor="end"')) + (ask === 'AD' ? '' : lab(ask, '?')));
    const sfig = base(lab('AG', nf(AG), HL) + lab('GD', nf(GD), HL) + tx(162, 104, '2 भाग', `font-size="11" text-anchor="start" ${HL}`) + tx(164, 172, '1 भाग', `font-size="11" text-anchor="start" ${HL}`));
    const W = [nf(val * 2), nf(val / 2), nf(val + u), nf(Math.abs(val - u)), nf(val * 1.5), nf(val / 3)].filter(w => w !== '0');
    return withFig(opt4(R, `ΔABC मध्ये AD ही मध्यगा असून G हा मध्यगा संपातबिंदू आहे. ${give} असल्यास l(${ask}) = ?`, nf(val), W,
      ['G मध्यगेचे 2 : 1 मध्ये विभाजन करतो: AG = 2 भाग, GD = 1 भाग, AD = 3 भाग',
        t === 'AD' ? `3 भाग = ${nf(AD)}, म्हणून 1 भाग = ${nf(AD)} ÷ 3 = ${nf(u)}` : t === 'AG' ? `2 भाग = ${nf(AG)}, म्हणून 1 भाग = ${nf(u)}` : `1 भाग = GD = ${nf(u)}`,
        `${ask} = ${ask === 'AG' ? 2 : ask === 'GD' ? 1 : 3} भाग = ${nf(val)}`]), fig, sfig);
  });

  X('n8m_orth', 'शिरोलंबसंपात व मध्यगासंपात कोठे असतात', 1, {
    idea: 'शिरोलंबसंपात (O): लघुकोन त्रिकोणात आत, काटकोन त्रिकोणात काटकोन करणाऱ्या शिरोबिंदूवर, विशालकोन त्रिकोणात बाहेर. मध्यगासंपात (G) नेहमी त्रिकोणाच्या आतच.',
    easy: 'काटकोन त्रिकोणात काटकोनाच्या दोन बाजू एकमेकींवर आधीच लंब — म्हणजे त्या स्वतःच दोन शिरोलंब; ते काटकोनाच्या शिरोबिंदूत मिळतात.',
    trap: 'मध्यगासंपात कधीच बाहेर जात नाही — "बाहेर" हे फक्त विशालकोन त्रिकोणाच्या शिरोलंबसंपाताबद्दल.',
    tip: 'प्रश्नात "काटकोन" दिसले की उत्तर "काटकोन करणारा शिरोबिंदू".' }, R => {
    const t = R.pick(['right', 'right', 'obt', 'acu', 'cent']);
    const S = { right: ['काटकोन', 'काटकोन करणाऱ्या शिरोबिंदूवर'], obt: ['विशालकोन', 'त्रिकोणाच्या बाहेर'], acu: ['लघुकोन', 'त्रिकोणाच्या आत'] };
    const all = ['त्रिकोणाच्या आत', 'त्रिकोणाच्या बाहेर', 'काटकोन करणाऱ्या शिरोबिंदूवर', 'कर्णाच्या मध्यबिंदूवर'];
    if (t === 'cent') return withFig(opt4(R, 'कोणत्याही त्रिकोणाचा मध्यगा संपातबिंदू कोठे असतो?', 'नेहमी त्रिकोणाच्या आत', ['नेहमी त्रिकोणाच्या बाहेर', 'त्रिकोणाच्या एका शिरोबिंदूवर', 'त्रिकोणाच्या प्रकारानुसार आत किंवा बाहेर'],
      ['मध्यगा शिरोबिंदूला समोरच्या बाजूच्या मध्यबिंदूशी जोडते — ती नेहमी त्रिकोणाच्या आतून जाते', 'तीनही मध्यगा आत, म्हणून त्यांचा संपातबिंदूही नेहमी आत']), '', FG.tri('cent'));
    const [nm, a] = S[t];
    return withFig(opt4(R, `${nm} त्रिकोणाचा शिरोलंबसंपात कोठे असतो?`, a, all.filter(x => x !== a),
      [t === 'right' ? 'काटकोनाच्या दोन बाजू एकमेकींना लंब — म्हणजे त्या दोन बाजू हेच दोन शिरोलंब' : t === 'obt' ? 'विशालकोनाच्या दोन बाजूंवरचे शिरोलंब त्या बाजू वाढवून काढावे लागतात' : 'लघुकोन त्रिकोणात प्रत्येक शिरोलंब समोरच्या बाजूवर आतच पडतो',
        t === 'right' ? 'ते काटकोन करणाऱ्या शिरोबिंदूत मिळतात — तोच शिरोलंबसंपात' : t === 'obt' ? 'म्हणून शिरोलंब त्रिकोणाबाहेर मिळतात' : 'म्हणून तीनही शिरोलंब आत मिळतात']), '', FG.tri(t));
  });

  /* विस्तार सूत्रे (पाठ 5) */
  X('n8m_cubeNum', '(a ± b)³ ने संख्येचा घन', 2, {
    idea: '(a + b)³ = a³ + 3a²b + 3ab² + b³ आणि (a − b)³ = a³ − 3a²b + 3ab² − b³. 101 = 100 + 1, 98 = 100 − 2 असे तोडले की घन तोंडी येतो.',
    easy: '(100 + b)³ = 10,00,000 + 30,000b + 300b² + b³ — फक्त b वर हिशोब.',
    trap: '(a + b)³ = a³ + b³ नाही — मधली दोन पदे (3a²b, 3ab²) विसरू नका; (a − b)³ मध्ये चिन्हे +, −, +, − अशी बदलतात.',
    tip: 'शेवटचा अंक तपासा: 102³ चा एकक अंक = 2³ = 8 चा एकक अंक 8.' }, R => {
    const a = 100, b = R.pick([1, 2, 3, -1, -2, -3]), n = a + b, v = n ** 3, I = x => x.toLocaleString('en-IN');
    const t1 = a ** 3, t2 = 3 * a * a * Math.abs(b), t3 = 3 * a * b * b, t4 = Math.abs(b) ** 3;
    return opt4(R, `विस्तार सूत्र वापरून ${n}³ ची किंमत काढा.`, I(v), [I(a ** 3 + b ** 3), I(v + 2 * t2 * (b < 0 ? 1 : -1)), I(v + 2 * (b < 0 ? -t4 : t4)), I(v + (b < 0 ? 2 * t3 : -2 * t3)), I(a ** 3 + 3 * a * b + b ** 3)],
      [`${n} = 100 ${b < 0 ? '−' : '+'} ${Math.abs(b)} — म्हणून (a ${b < 0 ? '−' : '+'} b)³ वापरू, a = 100, b = ${Math.abs(b)}`,
        `a³ = ${I(t1)}, 3a²b = 3 × 10000 × ${Math.abs(b)} = ${I(t2)}, 3ab² = 3 × 100 × ${b * b} = ${I(t3)}, b³ = ${t4}`,
        b < 0 ? `${I(t1)} − ${I(t2)} + ${I(t3)} − ${t4} = ${I(v)}` : `${I(t1)} + ${I(t2)} + ${I(t3)} + ${t4} = ${I(v)}`]);
  });

  X('n8m_idVal', 'a + b व ab वरून a² + b², a³ + b³', 2, {
    idea: 'a² + b² = (a + b)² − 2ab; a³ + b³ = (a + b)³ − 3ab(a + b). वजाबाकीसाठी: a² + b² = (a − b)² + 2ab; a³ − b³ = (a − b)³ + 3ab(a − b).',
    easy: 'a, b स्वतंत्र शोधू नका — दिलेल्या बेरीज व गुणाकारातूनच सूत्र लावा.',
    trap: '(a + b)² = a² + b² नाही; 2ab वजा करायचे. a³ + b³ मध्ये 3ab(a + b) वजा, a³ − b³ मध्ये मिळवायचे.',
    tip: 'छोटे आकडे घेऊन तपासा: a = 2, b = 1 → a + b = 3, ab = 2 → a² + b² = 9 − 4 = 5 ✓.' }, R => {
    const pr = R.pick([[5, 2], [4, 3], [6, 1], [5, 3], [7, 2], [6, 4], [4, 1], [8, 3], [7, 5]]), [a, b] = R.shuffle([0, 1]).map(i => pr[i]).sort((x, y) => y - x);
    const s = a + b, d = a - b, p = a * b, t = R.pick(['sq+', 'cu+', 'sq-', 'cu-']);
    if (t === 'sq+') return opt4(R, `a + b = ${s} आणि ab = ${p} असल्यास a² + b² = ?`, `${a * a + b * b}`, [`${s * s + 2 * p}`, `${s * s}`, `${s * s - p}`, `${s * s - 4 * p}`],
      ['(a + b)² = a² + 2ab + b², म्हणून a² + b² = (a + b)² − 2ab', `= ${s}² − 2 × ${p} = ${s * s} − ${2 * p} = ${a * a + b * b}`]);
    if (t === 'cu+') return opt4(R, `a + b = ${s} आणि ab = ${p} असल्यास a³ + b³ = ?`, `${a ** 3 + b ** 3}`, [`${s ** 3 + 3 * p * s}`, `${s ** 3 - p * s}`, `${s ** 3}`, `${s ** 3 - 3 * p}`],
      ['(a + b)³ = a³ + b³ + 3ab(a + b), म्हणून a³ + b³ = (a + b)³ − 3ab(a + b)', `= ${s}³ − 3 × ${p} × ${s} = ${s ** 3} − ${3 * p * s} = ${a ** 3 + b ** 3}`]);
    if (t === 'sq-') return opt4(R, `a − b = ${d} आणि ab = ${p} असल्यास a² + b² = ?`, `${a * a + b * b}`, [`${d * d - 2 * p}`, `${d * d}`, `${d * d + p}`, `${d * d + 4 * p}`].filter(w => w !== `${a * a + b * b}`),
      ['(a − b)² = a² − 2ab + b², म्हणून a² + b² = (a − b)² + 2ab', `= ${d}² + 2 × ${p} = ${d * d} + ${2 * p} = ${a * a + b * b}`]);
    return opt4(R, `a − b = ${d} आणि ab = ${p} असल्यास a³ − b³ = ?`, `${a ** 3 - b ** 3}`, [`${d ** 3 - 3 * p * d}`, `${d ** 3 + p * d}`, `${d ** 3}`, `${d ** 3 + 3 * p}`].filter(w => w !== `${a ** 3 - b ** 3}`),
      ['(a − b)³ = a³ − b³ − 3ab(a − b), म्हणून a³ − b³ = (a − b)³ + 3ab(a − b)', `= ${d}³ + 3 × ${p} × ${d} = ${d ** 3} + ${3 * p * d} = ${a ** 3 - b ** 3}`]);
  });

  X('n8m_cubeDiff', '(a + b)³ ± (a − b)³ सरळरूप', 1, {
    idea: '(a + b)³ व (a − b)³ यांत a³, 3ab² ही पदे सारखी; 3a²b, b³ ही चिन्हाने उलटी. म्हणून वजाबाकीत 6a²b + 2b³ उरते, बेरजेत 2a³ + 6ab² उरते.',
    easy: 'दोन्ही विस्तार एकाखाली एक लिहा आणि फक्त चिन्ह बदलणारी पदे पाहा.',
    trap: 'वजाबाकीत a³ रद्द होतो, b³ नाही — b³ चे पद दुप्पट (2b³) होते.',
    tip: 'a = 1, b = 1 ठेवून तपासा: (2)³ − 0³ = 8 आणि 6 + 2 = 8 ✓.' }, R => {
    const [a, b] = R.pick([['a', 'b'], ['m', 'n'], ['x', 'y'], ['p', 'q']]), minus = R.pick([1, 1, 0]);
    if (minus) return opt4(R, `(${a} + ${b})³ − (${a} − ${b})³ = ?`, `6${a}²${b} + 2${b}³`, [`2${a}³ + 6${a}${b}²`, `6${a}${b}² + 2${b}³`, `2${b}³`, `6${a}²${b} − 2${b}³`],
      [`(${a} + ${b})³ = ${a}³ + 3${a}²${b} + 3${a}${b}² + ${b}³`, `(${a} − ${b})³ = ${a}³ − 3${a}²${b} + 3${a}${b}² − ${b}³`, `वजा केल्यावर ${a}³ व 3${a}${b}² रद्द; 3${a}²${b} − (−3${a}²${b}) = 6${a}²${b}, ${b}³ − (−${b}³) = 2${b}³`, `उत्तर: 6${a}²${b} + 2${b}³`]);
    return opt4(R, `(${a} + ${b})³ + (${a} − ${b})³ = ?`, `2${a}³ + 6${a}${b}²`, [`6${a}²${b} + 2${b}³`, `2${a}³ + 6${a}²${b}`, `2${a}³`, `2${a}³ + 2${b}³`],
      [`(${a} + ${b})³ = ${a}³ + 3${a}²${b} + 3${a}${b}² + ${b}³`, `(${a} − ${b})³ = ${a}³ − 3${a}²${b} + 3${a}${b}² − ${b}³`, `बेरीज केल्यावर 3${a}²${b} व ${b}³ रद्द; उरते 2${a}³ + 6${a}${b}²`]);
  });

  /* बैजिक राशींचे अवयव (पाठ 6) */
  X('n8m_facQuad', 'x² + px + q चे अवयव', 2, {
    idea: 'x² + px + q = (x + r)(x + s) तेव्हा r + s = p आणि r × s = q. म्हणून q चे असे दोन अवयव शोधा ज्यांची बेरीज p.',
    easy: 'q धन असेल तर दोन्ही अवयव p च्या चिन्हाचे; q ऋण असेल तर एक धन एक ऋण आणि मोठ्याला p चे चिन्ह.',
    trap: 'चिन्हे उलटी लावू नका: x² − 5x + 6 = (x − 2)(x − 3), (x + 2)(x + 3) नव्हे.',
    tip: 'उत्तर गुणून पाहा — मधले पद p x येते का.' }, R => {
    let r = R.pick([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7]), s = R.pick([-7, -5, -3, -2, 1, 2, 3, 4, 6, 8, 9]);
    if (r === s || r + s === 0) return null;
    const p = r + s, q = r * s, F = (u, v) => `(x${sg(u)})(x${sg(v)})`, ex = `x²${p === 1 ? ' + x' : p === -1 ? ' − x' : `${sg(p)}x`}${sg(q)}`;
    return opt4(R, `${ex} चे अवयव कोणते?`, F(r, s), [F(-r, -s), F(r, -s), F(-r, s), F(r + 1, s - 1)].filter(w => w !== F(r, s) && w !== F(s, r) && !/[+−] 0\)/.test(w)),
      [`दोन संख्या अशा हव्यात: गुणाकार ${sg(q, 1)} आणि बेरीज ${sg(p, 1)}`, `${sg(r, 1)} × ${s < 0 ? `(−${-s})` : s} = ${sg(q, 1)} आणि ${sg(r, 1)} + ${s < 0 ? `(−${-s})` : s} = ${sg(p, 1)} ✓`, `म्हणून ${ex} = ${F(r, s)}`, `तपासणी: (x${sg(r)})(x${sg(s)}) गुणल्यावर पुन्हा ${ex} येते ✓`]);
  });

  X('n8m_facCube', 'a³ − b³ व a³ + b³ चे अवयव', 2, {
    idea: 'a³ − b³ = (a − b)(a² + ab + b²) आणि a³ + b³ = (a + b)(a² − ab + b²). 8x³ = (2x)³, 27y³ = (3y)³ असे आधी घन ओळखा.',
    easy: 'पहिल्या कंसाचे चिन्ह राशीचे चिन्ह; दुसऱ्या कंसातील मधले चिन्ह उलटे; शेवटचे नेहमी +.',
    trap: 'दुसऱ्या कंसातील मधले पद ab आहे, 2ab नाही (तो (a ± b)² नव्हे).',
    tip: 'a³ − b³ ÷ (a − b) = a² + ab + b² — बहुपदी भागाकाराचे प्रश्नही याच सूत्राने सुटतात.' }, R => {
    const [c1, c2] = R.pick([[1, 2], [2, 3], [1, 3], [2, 1], [3, 1], [1, 4], [4, 1], [2, 5]]), minus = R.pick([1, 0]), sgn = minus ? '−' : '+', mid = minus ? '+' : '−';
    const T = (c, v) => (c === 1 ? v : `${c}${v}`), cube = (c, v) => (c === 1 ? `${v}³` : `${c ** 3}${v}³`);
    const ex = `${cube(c1, 'x')} ${sgn} ${cube(c2, 'y')}`, a = T(c1, 'x'), b = T(c2, 'y'), sq = (c, v) => (c === 1 ? `${v}²` : `${c * c}${v}²`), ab = `${c1 * c2 === 1 ? '' : c1 * c2}xy`;
    const ans = `(${a} ${sgn} ${b})(${sq(c1, 'x')} ${mid} ${ab} + ${sq(c2, 'y')})`;
    return opt4(R, `${ex} चे अवयव कोणते?`, ans, [`(${a} ${sgn} ${b})(${sq(c1, 'x')} ${sgn} ${ab} + ${sq(c2, 'y')})`, `(${a} ${sgn} ${b})(${sq(c1, 'x')} ${mid} ${2 * c1 * c2}xy + ${sq(c2, 'y')})`, `(${a} ${mid} ${b})(${sq(c1, 'x')} ${sgn} ${ab} + ${sq(c2, 'y')})`, `(${a} ${sgn} ${b})³`],
      [`${cube(c1, 'x')} = (${a})³ आणि ${cube(c2, 'y')} = (${b})³ — म्हणून हे a³ ${sgn} b³ रूप, a = ${a}, b = ${b}`, `a³ ${sgn} b³ = (a ${sgn} b)(a² ${mid} ab + b²)`, `a² = ${sq(c1, 'x')}, ab = ${ab}, b² = ${sq(c2, 'y')}`, `उत्तर: ${ans}`]);
  });

  X('n8m_algFrac', 'बैजिक अपूर्णांक संक्षिप्त करा', 2, {
    idea: 'अंश व छेद यांचे आधी अवयव पाडा; दोन्हींत सामाईक असलेला अवयवच खोडता येतो — पदे नव्हे.',
    easy: 'a² − b² = (a + b)(a − b), a² + 2ab + b² = (a + b)² — ही दोन रूपे दिसली की लगेच अवयव लिहा.',
    trap: '(x² − 9)/(x² + 5x + 6) मध्ये x² खोडू नका; अवयव पाडल्यावरच (x + 3) खोडता येतो.',
    tip: 'x ला एखादी किंमत (उदा. x = 1) देऊन मूळ अपूर्णांक व उत्तर यांची किंमत सारखी येते का पाहा.' }, R => {
    if (R.pick([1, 0])) { const [m, n] = R.pick([['m', 'n'], ['a', 'b'], ['x', 'y'], ['p', 'q']]);
      return opt4(R, `(${m}² − ${n}²) / (${m} + ${n})² = ?`, `(${m} − ${n})/(${m} + ${n})`, [`(${m} + ${n})/(${m} − ${n})`, `${m} − ${n}`, `1/(${m} + ${n})`, `(${m} − ${n})²`],
        [`अंश: ${m}² − ${n}² = (${m} + ${n})(${m} − ${n})`, `छेद: (${m} + ${n})² = (${m} + ${n})(${m} + ${n})`, `सामाईक अवयव (${m} + ${n}) खोडला`, `उत्तर: (${m} − ${n})/(${m} + ${n})`]); }
    const r = R.pick([1, 2, 3, 4, 5]), s = R.pick([1, 2, 3, 4, 5, 6].filter(v => v !== r));
    const den = `x²${sg(r + s)}x${sg(r * s)}`;
    return opt4(R, `(x² − ${r * r}) / (${den}) = ?`, `(x − ${r})/(x + ${s})`, [`(x + ${r})/(x + ${s})`, `(x − ${r})/(x − ${s})`, `−${r * r}/(${r + s}x${sg(r * s)})`, `(x + ${s})/(x − ${r})`],
      [`अंश: x² − ${r * r} = x² − ${r}² = (x + ${r})(x − ${r})`, `छेद: ${r} × ${s} = ${r * s} व ${r} + ${s} = ${r + s}, म्हणून ${den} = (x + ${r})(x + ${s})`, `सामाईक अवयव (x + ${r}) खोडला`, `उत्तर: (x − ${r})/(x + ${s})`]);
  });

  /* चलन (पाठ 7) */
  X('n8m_varK', 'समचलन व व्यस्त चलन: k काढून किंमत', 3, {
    idea: 'समचलन: x ∝ y म्हणजे x = ky (x/y स्थिर). व्यस्त चलन: x ∝ 1/y म्हणजे xy = k (गुणाकार स्थिर). आधी दिलेल्या जोडीवरून k काढा, मग नवी किंमत.',
    easy: 'समचलनात y जितक्या पट, x तितक्याच पट; व्यस्त चलनात y दुप्पट झाला की x निम्मा.',
    trap: 'व्यस्त चलनात भागाकार (x/y) स्थिर धरू नका — गुणाकार (xy) स्थिर असतो. वर्ग / घन दिला असेल तर k काढतानाही वर्ग / घन घ्या.',
    tip: 'उत्तर मिळाल्यावर k पुन्हा तपासा: नवी जोडी ठेवून तोच k येतो का.' }, R => {
    const t = R.pick(['dir', 'inv', 'inv', 'invSq', 'dirSq']);
    if (t === 'dir') { const k = R.pick([2, 3, 4, 5, 6, 1.5, 2.5]), y1 = R.pick([4, 6, 8, 10, 12]), y2 = R.pick([5, 7, 9, 14, 15, 18].filter(v => v !== y1)), x1 = k * y1, x2 = k * y2;
      return opt4(R, `x ∝ y असून y = ${y1} असताना x = ${nf(x1)} आहे. तर y = ${y2} असताना x = ?`, nf(x2), [nf(x1 * y1 / y2), nf(x1 + y2 - y1), nf(y2 / k), nf(x2 * 2)],
        ['x ∝ y, म्हणून x = ky (k = चलनाचा स्थिरांक)', `${nf(x1)} = k × ${y1}, म्हणून k = ${nf(x1)} ÷ ${y1} = ${nf(k)}`, `x = ${nf(k)} × ${y2} = ${nf(x2)}`]); }
    if (t === 'inv') { const k = R.pick([24, 36, 48, 60, 72, 90, 120, 144]), ds = [2, 3, 4, 5, 6, 8, 9, 10, 12].filter(d => k % d === 0), y1 = R.pick(ds), y2 = R.pick(ds.filter(d => d !== y1)), x1 = k / y1, x2 = k / y2;
      return opt4(R, `x ∝ 1/y असून y = ${y1} असताना x = ${x1} आहे. तर y = ${y2} असताना x = ?`, `${x2}`, [nf(x1 * y2 / y1), `${k}`, nf(x1 + Math.abs(y1 - y2)), nf(y2 / x1 * k / y1)].filter(w => w !== `${x2}`).concat([nf(x2 * 2), nf(x2 + 1)]),
        ['x ∝ 1/y, म्हणजे x × y = k (गुणाकार स्थिर)', `k = ${x1} × ${y1} = ${k}`, `x × ${y2} = ${k}, म्हणून x = ${k} ÷ ${y2} = ${x2}`, `तपासणी: y ${y2 > y1 ? 'वाढला म्हणून x घटला' : 'घटला म्हणून x वाढला'} ✓`]); }
    if (t === 'invSq') { const b1 = R.pick([2, 3, 4, 6]), m = R.pick([2, 3]), b2 = b1 * m, a2 = R.pick([1, 2, 3, 4, 5]), a1 = a2 * m * m, k = a1 * b1 * b1;
      return opt4(R, `a हे b² शी व्यस्त चलनात आहे. b = ${b1} असताना a = ${a1}. तर b = ${b2} असताना a = ?`, `${a2}`, [nf(a1 / m), `${a1 * m * m}`, nf(a1 * m), nf(a1 / (m * m * m))].filter(w => w !== `${a2}`),
        ['a ∝ 1/b², म्हणजे a × b² = k', `k = ${a1} × ${b1}² = ${a1} × ${b1 * b1} = ${k}`, `a × ${b2}² = ${k} → a × ${b2 * b2} = ${k} → a = ${a2}`, `b ${m} पट झाला, म्हणून a हा ${m}² = ${m * m} ने भागला गेला`]); }
    const r1 = R.pick([2, 3, 4, 5]), m = R.pick([2, 3]), A1 = R.pick([12, 20, 28, 36, 44]), A2 = A1 * m * m;
    return opt4(R, `वर्तुळाचे क्षेत्रफळ त्रिज्येच्या वर्गाशी समचलनात असते. त्रिज्या ${r1} सेमी असताना क्षेत्रफळ ${A1} चौसेमी असल्यास, त्रिज्या ${r1 * m} सेमी असताना क्षेत्रफळ किती?`, `${A2} चौसेमी`, [`${A1 * m} चौसेमी`, `${A1 + m * m} चौसेमी`, `${A1 * m * m * m} चौसेमी`, `${nf(A1 / m)} चौसेमी`],
      ['A ∝ r², म्हणजे A = k r²', `त्रिज्या ${m} पट झाली, म्हणून क्षेत्रफळ ${m}² = ${m * m} पट`, `${A1} × ${m * m} = ${A2} चौसेमी`]);
  });

  X('n8m_varType', 'चलनाचा प्रकार ओळखा', 1, {
    idea: 'एक राशी वाढली की दुसरी त्याच प्रमाणात वाढते → समचलन (x/y स्थिर). एक वाढली की दुसरी त्याच प्रमाणात घटते → व्यस्त चलन (xy स्थिर).',
    easy: 'प्रश्न विचारा: "दुप्पट केले तर?" — दुसरीही दुप्पट तर समचलन, निम्मी तर व्यस्त.',
    trap: '"वाढली की घटते" एवढेच पुरेसे नाही — गुणाकार स्थिर राहिला तरच व्यस्त चलन (वय वाढते तसे उंची… हे चलन नव्हे).',
    tip: 'y = k/x, xy = k, x ∝ 1/y ही तीनही व्यस्त चलनाचीच रूपे.' }, R => {
    const D = ['ठरावीक दराने घेतलेल्या वह्यांची संख्या व त्यांची एकूण किंमत', 'वाहनाचा स्थिर वेग असताना कापलेले अंतर व लागलेला वेळ', 'वर्तुळाची त्रिज्या व परीघ', 'एका दिवसाची मजुरी स्थिर असताना कामाचे दिवस व एकूण मजुरी'];
    const I = ['ठरावीक अंतर कापताना वाहनाचा वेग व लागलेला वेळ', 'ठरावीक काम पूर्ण करणारे कामगार व लागणारे दिवस', 'ठरावीक धान्यसाठा व तो पुरणारे दिवस, खाणाऱ्या जनावरांच्या संख्येनुसार', 'आयताचे क्षेत्रफळ स्थिर असताना त्याची लांबी व रुंदी'];
    if (R.pick([1, 0])) { const inv = R.pick([1, 0]), a = R.pick(inv ? I : D), w = R.shuffle(inv ? D : I).slice(0, 3);
      return opt4(R, `खालीलपैकी कोणती जोडी ${inv ? 'व्यस्त चलनात' : 'समचलनात'} आहे?`, a, w,
        [inv ? `${a} — एक राशी दुप्पट केली तर दुसरी निम्मी होते; गुणाकार स्थिर` : `${a} — एक राशी दुप्पट केली तर दुसरीही दुप्पट; गुणोत्तर स्थिर`, `बाकीच्या जोड्या ${inv ? 'समचलनाच्या (दोन्ही एकत्र वाढतात)' : 'व्यस्त चलनाच्या (एक वाढली की दुसरी घटते)'}`]); }
    const k = R.pick([12, 24, 36, 60]);
    return opt4(R, `x ∝ 1/z असेल तर खालीलपैकी कोणते समीकरण बरोबर? (k हा स्थिरांक)`, 'x × z = k', ['x = k × z', 'x + z = k', 'x ÷ z = k'],
      ['x ∝ 1/z म्हणजे x = k × (1/z) = k/z', 'दोन्ही बाजूंना z ने गुणले: x × z = k', `उदा. k = ${k}: z = 2 तर x = ${k / 2}, z = 4 तर x = ${k / 4} — z दुप्पट, x निम्मा ✓`]);
  });

  /* चौकोन रचना व चौकोनाचे प्रकार (पाठ 8) */
  X('n8m_rhomb', 'समभुज चौकोन: कर्णांवरून बाजू, परिमिती, क्षेत्रफळ (आकृती)', 2, {
    idea: 'समभुज चौकोनाचे कर्ण परस्परांचे लंबदुभाजक असतात. म्हणून अर्धे कर्ण व बाजू यांचा काटकोन त्रिकोण होतो: बाजू² = (d₁/2)² + (d₂/2)². क्षेत्रफळ = ½ × d₁ × d₂.',
    easy: 'अर्धे कर्ण 3 व 4 असतील तर बाजू 5 (3-4-5 त्रिकूट); 5-12-13, 8-15-17, 7-24-25 ही त्रिकुटे लक्षात ठेवा.',
    trap: 'पूर्ण कर्ण घेऊन पायथागोरस लावू नका — अर्धे कर्ण घ्या. क्षेत्रफळात ½ विसरू नका.',
    tip: 'परिमिती = 4 × बाजू; दिलेल्या क्षेत्रफळावरून दुसरा कर्ण = 2 × क्षेत्रफळ ÷ पहिला कर्ण.' }, R => {
    const [h1, h2, s] = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [8, 6, 10]]), d1 = 2 * h1, d2 = 2 * h2, area = d1 * d2 / 2, t = R.pick(['side', 'per', 'area', 'd2']);
    const O = [150, 105], P = { A: [150, 20], B: [270, 105], C: [150, 190], D: [30, 105] };
    const base = b => svg(310, 215, `<polygon points="${['A', 'B', 'C', 'D'].map(k => P[k].join(',')).join(' ')}" fill="#fff7ef" ${INK}/>` + ln(P.A, P.C, 'stroke="#222" stroke-width="1.5"') + ln(P.B, P.D, 'stroke="#222" stroke-width="1.5"') +
      `<polyline points="150,95 160,95 160,105" fill="none" stroke="#222" stroke-width="1.2"/>` + tx(150, 14, 'P') + tx(282, 110, 'Q') + tx(150, 207, 'R') + tx(18, 110, 'S') + tx(140, 122, 'O') + b);
    const fig = base(''), sfig = base(tx(160, 62, `${h1}`, `text-anchor="start" ${HL}`) + tx(210, 100, `${h2}`, HL) + tx(222, 56, `${s}`, HL));
    const pre = `समभुज चौकोन PQRS चे कर्ण PR = ${d1} सेमी व QS = ${d2} सेमी आहेत.`;
    const why = ['समभुज चौकोनाचे कर्ण परस्परांचे लंबदुभाजक — म्हणून ΔPOQ काटकोन त्रिकोण', `PO = ${d1} ÷ 2 = ${h1}, OQ = ${d2} ÷ 2 = ${h2}`, `PQ² = ${h1}² + ${h2}² = ${h1 * h1} + ${h2 * h2} = ${s * s}, म्हणून PQ = ${s} सेमी`];
    let o;
    if (t === 'side') o = opt4(R, `${pre} तर त्याची बाजू किती?`, `${s} सेमी`, [`${2 * s} सेमी`, `${h1 + h2} सेमी`, `${d1 + d2} सेमी`, `${nf(Math.sqrt(d1 * d1 + d2 * d2))} सेमी`], why);
    else if (t === 'per') o = opt4(R, `${pre} तर त्याची परिमिती किती?`, `${4 * s} सेमी`, [`${s} सेमी`, `${2 * (d1 + d2)} सेमी`, `${8 * s} सेमी`, `${4 * (h1 + h2)} सेमी`], [...why, `परिमिती = 4 × ${s} = ${4 * s} सेमी`]);
    else if (t === 'area') o = opt4(R, `${pre} तर त्याचे क्षेत्रफळ किती?`, `${area} चौसेमी`, [`${d1 * d2} चौसेमी`, `${s * s} चौसेमी`, `${area / 2} चौसेमी`, `${4 * s} चौसेमी`],
      ['समभुज चौकोनाचे क्षेत्रफळ = ½ × कर्णांचा गुणाकार (कर्ण परस्परांना लंब म्हणून)', `½ × ${d1} × ${d2} = ${area} चौसेमी`]);
    else o = opt4(R, `समभुज चौकोनाचे क्षेत्रफळ ${area} चौसेमी असून एक कर्ण ${d1} सेमी आहे. तर दुसरा कर्ण किती?`, `${d2} सेमी`, [`${area / d1} सेमी`, `${area - d1} सेमी`, `${2 * d2} सेमी`, `${h2} सेमी`],
      ['क्षेत्रफळ = ½ × d₁ × d₂', `${area} = ½ × ${d1} × d₂ → ${area} = ${h1} × d₂`, `d₂ = ${area} ÷ ${h1} = ${d2} सेमी`]);
    return withFig(o, fig, sfig);
  });

  X('n8m_quadAng', 'समांतरभुज चौकोनाचे कोन (x काढा)', 2, {
    idea: 'समांतरभुज चौकोनाचे संमुख कोन समान असतात आणि लगतचे कोन पूरक (बेरीज 180°) असतात. चौकोनाच्या चारही कोनांची बेरीज 360°.',
    easy: 'लगतचे कोन = एकाच बाजूवरचे दोन कोन (∠A व ∠B); संमुख = समोरासमोरचे (∠A व ∠C).',
    trap: 'लगतचे कोन समान धरू नका; ते फक्त आयत / चौरसात समान (90°) असतात.',
    tip: 'x मिळाल्यावर कोन काढा: लगतच्या दोन कोनांची बेरीज 180° येते का ते तपासा.' }, R => {
    const A = R.pick([60, 65, 70, 75, 80, 100, 105, 110, 115, 120]), x = R.pick([5, 10, 15, 20, 25]), adj = R.pick([1, 1, 0]);
    const c1 = R.pick([2, 3, 4]), c2 = R.pick([1, 2, 3, 5].filter(c => c !== c1)), B = adj ? 180 - A : A, k1 = A - c1 * x, k2 = B - c2 * x;
    const e1 = lin(c1, k1), e2 = lin(c2, k2), name = adj ? '∠B' : '∠C';
    const eq = adj ? `(${e1}) + (${e2}) = 180` : `${e1} = ${e2}`;
    const sol = adj ? `${c1 + c2}x${sg(k1 + k2)} = 180 → x = ${x}` : `${c1 - c2 === 1 ? '' : c1 - c2 === -1 ? '−' : c1 - c2}x = ${k2 - k1} → x = ${x}`;
    const wx = []; if (adj && c1 !== c2 && (k2 - k1) % (c1 - c2) === 0) wx.push((k2 - k1) / (c1 - c2)); if (!adj && (180 - k1 - k2) % (c1 + c2) === 0) wx.push((180 - k1 - k2) / (c1 + c2));
    return withFig(opt4(R, `समांतरभुज चौकोन ABCD मध्ये ∠A = (${e1})° आणि ${name} = (${e2})° आहेत. तर x = ?`, `${x}`, [...wx.filter(w => w > 0).map(String), `${A}`, `${x + 5}`, `${2 * x}`, `${x + 10}`],
      [adj ? '∠A व ∠B लगतचे कोन — समांतरभुज चौकोनात लगतचे कोन पूरक' : '∠A व ∠C संमुख कोन — समांतरभुज चौकोनात संमुख कोन समान', eq, sol, `तपासणी: ∠A = ${A}°, ${name} = ${B}° ${adj ? `(${A} + ${B} = 180 ✓)` : '(समान ✓)'}`]), FG.para(`(${e1})`, `(${e2})`, adj), FG.para(A, B, adj, 1));
  });

  X('n8m_quadType', 'कर्णांच्या गुणधर्मांवरून चौकोनाचा प्रकार', 2, {
    idea: 'कर्ण परस्परांना दुभागतात → समांतरभुज; त्यासोबत एकरूप → आयत; त्यासोबत परस्परांना लंब → समभुज चौकोन; एकरूप + लंबदुभाजक → चौरस. समोरासमोरच्या बाजूंची फक्त एक जोडी समांतर → समलंब चौकोन.',
    easy: 'चौरस = आयत + समभुज चौकोन — दोघांचेही गुणधर्म त्याला असतात.',
    trap: 'समभुज चौकोनाचे कर्ण लंबदुभाजक असतात पण एकरूप नसतात; आयताचे एकरूप असतात पण लंब नसतात.',
    tip: 'प्रश्नातील प्रत्येक गुणधर्मावर खूण करा आणि सर्व गुणधर्म जुळणारा सर्वांत नेमका प्रकार निवडा.' }, R => {
    const T = [['कर्ण एकरूप असून परस्परांचे लंबदुभाजक आहेत', 'चौरस'], ['कर्ण एकरूप असून परस्परांना दुभागतात, पण परस्परांना लंब नाहीत', 'आयत'],
      ['कर्ण परस्परांचे लंबदुभाजक आहेत, पण एकरूप नाहीत', 'समभुज चौकोन'], ['कर्ण परस्परांना दुभागतात, पण एकरूप नाहीत व लंबही नाहीत', 'समांतरभुज चौकोन'], ['समोरासमोरच्या बाजूंची फक्त एकच जोडी समांतर आहे', 'समलंब चौकोन']];
    const [d, a] = R.pick(T), w = T.map(x => x[1]).filter(x => x !== a);
    return opt4(R, `एका चौकोनाचे ${d}. तो चौकोन कोणता?`, a, w, [`${d} — हा गुणधर्म नेमका ${{ 'चौरस': 'चौरसाचा', 'आयत': 'आयताचा', 'समभुज चौकोन': 'समभुज चौकोनाचा', 'समांतरभुज चौकोन': 'समांतरभुज चौकोनाचा', 'समलंब चौकोन': 'समलंब चौकोनाचा' }[a]}`, a === 'चौरस' ? 'कर्ण एकरूप (आयताचा गुण) + लंबदुभाजक (समभुज चौकोनाचा गुण) = चौरस' : a === 'आयत' ? 'कर्ण लंब असते तर चौरस झाला असता; लंब नाहीत म्हणून आयत' : a === 'समभुज चौकोन' ? 'कर्ण एकरूप असते तर चौरस; एकरूप नाहीत म्हणून समभुज चौकोन' : a === 'समांतरभुज चौकोन' ? 'फक्त दुभागणे — आयत, समभुज यांचे खास गुणधर्म नाहीत' : 'समांतरभुज चौकोनात दोन्ही जोड्या समांतर; इथे एकच जोडी']);
  });

  /* सूट व कमिशन (पाठ 9) */
  X('n8m_disc', 'सूट: छापील किंमत, विक्री किंमत, सूट %', 3, {
    idea: 'सूट नेहमी छापील किंमतीवर असते. विक्री किंमत = छापील किंमत × (100 − सूट %) / 100. उलटे: छापील किंमत = विक्री किंमत × 100 / (100 − सूट %).',
    easy: '7 % सूट म्हणजे 100 रुपयांची वस्तू 93 रुपयांना — म्हणून छापील किंमत = विक्री किंमत ÷ 0.93.',
    trap: 'विक्री किंमतीवर सूट % लावून ती मिळवू नका — सूट छापील किंमतीची असते (3,813 + 7 % ≠ 4,100).',
    tip: 'उत्तर तपासा: छापील किंमतीतून सूट वजा केली की दिलेली विक्री किंमत येते का.' }, R => {
    const p = R.pick([5, 8, 10, 12, 15, 20, 25, 7, 4]), mp = R.pick([400, 500, 800, 1200, 1500, 2000, 2500, 4000, 4100, 1700, 3600]), d = mp * p / 100, sp = mp - d, t = R.pick(['mp', 'mp', 'sp', 'pc']);
    if (!Number.isInteger(d)) return null;
    const I = x => `₹ ${Number(x).toLocaleString('en-IN')}`;
    if (t === 'mp') return opt4(R, `एका वस्तूवर ${p} % सूट दिल्यावर ती ${I(sp)} ला मिळाली. तर तिची छापील किंमत किती?`, I(mp), [I(Math.round(sp * (100 + p) / 100)), I(sp + p * 10), I(Math.round(sp * (100 - p) / 100)), I(mp + d)].filter(w => w !== I(mp)),
      [`${p} % सूट म्हणजे ₹ 100 छापील किंमतीची वस्तू ₹ ${100 - p} ला`, `म्हणून छापील किंमत = विक्री किंमत × 100 ÷ ${100 - p}`, `${sp} × 100 ÷ ${100 - p} = ${mp}`, `तपासणी: ${mp} चे ${p} % = ${d}; ${mp} − ${d} = ${sp} ✓`]);
    if (t === 'sp') return opt4(R, `एका वस्तूची छापील किंमत ${I(mp)} असून दुकानदार ${p} % सूट देतो. तर ग्राहकाला ती किती रुपयांना मिळेल?`, I(sp), [I(mp + d), I(d), I(mp - p), I(mp - 2 * d)],
      [`सूट = ${mp} × ${p} ÷ 100 = ${d}`, `विक्री किंमत = छापील किंमत − सूट = ${mp} − ${d} = ${sp}`]);
    return opt4(R, `छापील किंमत ${I(mp)} असलेली वस्तू ${I(sp)} ला विकली. तर सूट किती टक्के दिली?`, `${p} %`, [`${nf(d / sp * 100)} %`, `${nf(d / 10)} %`, `${100 - p} %`, `${p + 5} %`],
      [`सूट = ${mp} − ${sp} = ${d}`, 'सूट % नेहमी छापील किंमतीवर: सूट ÷ छापील किंमत × 100', `${d} ÷ ${mp} × 100 = ${p} %`]);
  });

  X('n8m_comm', 'कमिशन (दलाली) व रिबेट', 2, {
    idea: 'कमिशन: एजंटने केलेल्या विक्रीच्या (किंवा खरेदीच्या) किंमतीवर ठरलेल्या टक्क्यांनी मिळणारा मोबदला. रिबेट: विशेष योजनेत छापील किंमतीवर मिळणारी सूट.',
    easy: 'कमिशन = व्यवहाराची रक्कम × दर ÷ 100. मालकाला मिळणारी रक्कम = व्यवहाराची रक्कम − कमिशन.',
    trap: 'कमिशन एजंटला मिळते, ते मालकाच्या रकमेत मिळवायचे नाही; दर विक्री किंमतीवर लावा.',
    tip: 'कमिशन व दर दिलेला असेल तर विक्री = कमिशन × 100 ÷ दर.' }, R => {
    const r = R.pick([2, 2.5, 3, 4, 5, 6, 8, 10]), v = R.pick([20000, 40000, 50000, 80000, 120000, 250000, 300000, 600000]), c = v * r / 100, t = R.pick(['c', 'own', 'v', 'reb']);
    const I = x => `₹ ${Number(x).toLocaleString('en-IN')}`;
    if (t === 'c') return opt4(R, `एका एजंटने ${I(v)} किंमतीचा माल विकला. त्याला ${r} % दराने कमिशन मिळते. तर त्याचे कमिशन किती?`, I(c), [I(c * 10), I(c / 10), I(v - c), I(r * 100)],
      ['कमिशन = विक्रीची रक्कम × दर ÷ 100', `${v} × ${r} ÷ 100 = ${c}`]);
    if (t === 'own') return opt4(R, `एका शेतकऱ्याने दलालामार्फत ${I(v)} चा शेतमाल विकला. दलालीचा दर ${r} % असल्यास शेतकऱ्याला किती रक्कम मिळाली?`, I(v - c), [I(v + c), I(c), I(v - r * 100), I(v - 2 * c)],
      [`दलाली = ${v} × ${r} ÷ 100 = ${c}`, `दलाली दलालाला जाते, म्हणून शेतकऱ्याला = ${v} − ${c} = ${v - c}`]);
    if (t === 'v') return opt4(R, `एका एजंटला ${r} % दराने ${I(c)} कमिशन मिळाले. तर त्याने किती रुपयांची विक्री केली?`, I(v), [I(c * r), I(c * 10), I(v / 10), I(v + c)],
      [`कमिशन = विक्री × ${r} ÷ 100, म्हणून विक्री = कमिशन × 100 ÷ ${r}`, `${c} × 100 ÷ ${r} = ${v}`]);
    const mp = R.pick([400, 600, 800, 1200, 1500, 2000]), rb = R.pick([5, 10, 15, 20]), rbA = mp * rb / 100, n = R.pick([2, 3, 4]);
    return opt4(R, `खादी भांडाराच्या विशेष योजनेत छापील किंमतीवर ${rb} % रिबेट आहे. ${I(mp)} छापील किंमतीचे ${n} कुडते घेतल्यास किती रुपये द्यावे लागतील?`, I((mp - rbA) * n), [I(mp * n - rbA), I((mp + rbA) * n), I(rbA * n), I(mp * n)],
      [`एका कुडत्यावर रिबेट = ${mp} × ${rb} ÷ 100 = ${rbA}`, `एका कुडत्याची किंमत = ${mp} − ${rbA} = ${mp - rbA}`, `${n} कुडते = ${mp - rbA} × ${n} = ${(mp - rbA) * n}`]);
  });

  /* बहुपदींचा भागाकार (पाठ 10) */
  X('n8m_polyDiv', 'बहुपदीचा भागाकार: भागाकार व बाकी', 2, {
    idea: 'भाज्य = भाजक × भागाकार + बाकी. (x² + bx + c) ÷ (x − a) करताना पहिले पद x² ÷ x = x, मग गुणून वजा करत पुढे जा. a³ − b³ ÷ (a − b) = a² + ab + b².',
    easy: '(x − a) ने भागल्यावर बाकी = बहुपदीत x = a ठेवून मिळणारी किंमत — भागाकार न करता बाकी तपासता येते.',
    trap: 'वजा करताना प्रत्येक पदाचे चिन्ह बदला; x³ − 27 मध्ये x², x ची पदे 0 आहेत ती विसरू नका.',
    tip: 'उत्तर तपासा: भाजक × भागाकार + बाकी = भाज्य.' }, R => {
    const t = R.pick(['cube', 'quad', 'rem']);
    if (t === 'cube') { const a = R.pick([2, 3, 4, 5]), c = a ** 3, minus = R.pick([1, 0]);
      const ans = minus ? `x² + ${a}x + ${a * a}` : `x² − ${a}x + ${a * a}`;
      return opt4(R, `(x³ ${minus ? '−' : '+'} ${c}) ÷ (x ${minus ? '−' : '+'} ${a}) = ?`, ans, [minus ? `x² − ${a}x + ${a * a}` : `x² + ${a}x + ${a * a}`, `x² ${minus ? '+' : '−'} ${2 * a}x + ${a * a}`, `x² + ${a * a}`, `x² ${minus ? '+' : '−'} ${a}x − ${a * a}`],
        [`x³ ${minus ? '−' : '+'} ${c} = x³ ${minus ? '−' : '+'} ${a}³ — हे a³ ${minus ? '−' : '+'} b³ रूप`, minus ? 'a³ − b³ = (a − b)(a² + ab + b²)' : 'a³ + b³ = (a + b)(a² − ab + b²)', `म्हणून भागाकार = ${ans}, बाकी 0`]); }
    const a = R.pick([1, 2, 3, 4, -1, -2, -3]), b = R.pick([-3, -2, -1, 1, 2, 3, 4, 5]), q0 = b + a, rem = R.pick([0, 1, 2, 3, 5, -2]), c = rem - a * q0;
    const div = `x${sg(-a)}`, dvd = `x²${b === 1 ? ' + x' : b === -1 ? ' − x' : `${sg(b)}x`}${c ? sg(c) : ''}`, quo = `x${q0 ? sg(q0) : ''}`;
    if (!b || !q0) return null;
    if (t === 'quad') return opt4(R, `(${dvd}) ÷ (${div}) केल्यास भागाकार किती?`, quo, [`x${sg(b - a) === ' + 0' ? '' : sg(b - a)}`, `x${sg(-q0) === ' + 0' ? '' : sg(-q0)}`, `x${sg(b) }`, `x${sg(q0 + 1)}`].filter(w => !/[+−] 0$/.test(w)),
      [`पहिले पद: x² ÷ x = x; x × (${div}) = x²${Math.abs(a) === 1 ? (a > 0 ? ' − ' : ' + ') : sg(-a)}x; वजा केल्यावर ${q0 === 1 ? '' : q0 === -1 ? '−' : q0}x${c ? sg(c) : ''} उरते`, `पुढचे पद: ${q0}x ÷ x = ${q0}; ${q0} × (${div}) = ${q0}x${sg(-a * q0)}; वजा केल्यावर बाकी ${rem}`, `भागाकार = ${quo}, बाकी = ${rem}`]);
    const pv = a * a + b * a + c;
    return opt4(R, `(${dvd}) ला (${div}) ने भागल्यास बाकी किती?`, `${sg(pv, 1)}`, [`${sg(a * a - b * a + c, 1)}`, `${sg(c, 1)}`, `${sg(pv + 2 * a, 1)}`, `${sg(-pv, 1)}`, `${sg(pv + 1, 1)}`],
      [`(x − a) ने भागल्यावर बाकी = बहुपदीत x = a ठेवून येणारी किंमत; इथे x${sg(-a)} = 0 म्हणजे x = ${sg(a, 1)}`, `(${sg(a, 1)})²${b === 1 ? ' + ' : b === -1 ? ' − ' : sg(b) + ' × '}(${sg(a, 1)})${c ? sg(c) : ''} = ${a * a}${sg(b * a)}${c ? sg(c) : ''} = ${sg(pv, 1)}`, `बाकी = ${sg(pv, 1)}`]);
  });

  /* सांख्यिकी (पाठ 11) */
  X('n8m_mean', 'सारणीवरून सरासरी (Σfx ÷ Σf)', 2, {
    idea: 'वारंवारता सारणीत सरासरी = (प्रत्येक प्राप्तांक × त्याची वारंवारता यांची बेरीज) ÷ (एकूण वारंवारता) = Σfᵢxᵢ ÷ Σfᵢ.',
    easy: 'fx चा स्तंभ आधी करा; मग दोन बेरजा — Σfx व Σf — एक भागाकार.',
    trap: 'प्राप्तांकांची बेरीज ÷ ओळींची संख्या असे करू नका — प्रत्येक प्राप्तांक त्याच्या वारंवारतेने गुणायचा.',
    tip: 'सरासरी नेहमी सर्वांत लहान व सर्वांत मोठ्या प्राप्तांकाच्या मध्ये येते — पर्याय लगेच तपासा.' }, R => {
    for (let k = 0; k < 20; k++) {
      const xs = R.shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 4).sort((a, b) => a - b), fs = xs.map(() => R.pick([1, 2, 3, 4, 5, 6])), N = fs.reduce((a, b) => a + b, 0), S2 = xs.reduce((a, x, i) => a + x * fs[i], 0);
      if (S2 % N && (S2 * 10) % N) continue; const m = S2 / N, plain = xs.reduce((a, b) => a + b, 0) / 4;
      const tbl = xs.map((x, i) => `${x} गुण — ${fs[i]} विद्यार्थी`).join('; ');
      return opt4(R, `एका चाचणीत मिळालेले गुण: ${tbl}. तर गुणांची सरासरी किती?`, nf(m), [nf(plain), nf(S2 / 4), nf(N / 4), nf(m + 1), nf(S2)].filter(w => w !== nf(m)),
        ['सरासरी = Σfx ÷ Σf', `fx: ${xs.map((x, i) => `${x} × ${fs[i]} = ${x * fs[i]}`).join(', ')}`, `Σfx = ${S2}, Σf = ${N}`, `सरासरी = ${S2} ÷ ${N} = ${nf(m)}`]);
    }
    return null;
  });

  X('n8m_pctBar', 'शतमान स्तंभालेख: भागाची टक्केवारी', 1, {
    idea: 'शतमान स्तंभालेखात प्रत्येक स्तंभ 100 % मानतात; प्रत्येक भाग = (त्या भागाची संख्या ÷ एकूण) × 100.',
    easy: 'एकूण 50 असेल तर × 2, एकूण 25 असेल तर × 4, एकूण 20 असेल तर × 5 — थेट टक्के.',
    trap: 'एका भागाला दुसऱ्या भागाने भागू नका — नेहमी एकूण संख्येने भागा.',
    tip: 'दोन्ही भागांच्या टक्क्यांची बेरीज 100 % आलीच पाहिजे.' }, R => {
    const tot = R.pick([20, 25, 40, 50, 80, 200, 400, 500]), pc = R.pick([20, 25, 30, 35, 40, 45, 55, 60, 65, 75, 80]), a = tot * pc / 100;
    if (!Number.isInteger(a)) return null;
    const cls = tot > 80 ? 'एका शाळेत' : `${R.pick(['आठवी अ', 'आठवी ब'])} मध्ये`;
    return opt4(R, `${cls} मुले ${a} व मुली ${tot - a} आहेत. ही माहिती शतमान स्तंभालेखाने दाखवताना मुलांचा भाग किती टक्के दाखवावा?`, `${pc} %`, [`${100 - pc} %`, `${nf(a / (tot - a) * 100)} %`, `${a} %`, `${nf(pc / 2)} %`].filter(w => w !== `${pc} %`),
      [`एकूण = ${a} + ${tot - a} = ${tot}`, `मुलांचे टक्के = ${a} ÷ ${tot} × 100 = ${pc} %`, `मुलींचे = 100 − ${pc} = ${100 - pc} % — दोन्ही मिळून 100 % ✓`]);
  });

  /* एकचल समीकरणे (पाठ 12) */
  X('n8m_consec', 'क्रमागत सम / विषम संख्यांची बेरीज', 2, {
    idea: 'क्रमागत सम (किंवा विषम) संख्या: x, x + 2, x + 4, x + 6 … — दोन-दोनच्या अंतराने. बेरीज देऊन समीकरण मांडा आणि x काढा.',
    easy: 'झटपट: बेरीज ÷ संख्यांची संख्या = मधली किंमत (सरासरी). 4 संख्या असतील तर मधल्या दोघांची सरासरी; मग ±1, ±3.',
    trap: 'क्रमागत सम संख्यांत x + 1 घेऊ नका — अंतर 2. कोणती संख्या (लहान / मोठी) विचारली ते पाहा.',
    tip: 'उत्तरातील संख्या सम आहेत का आणि बेरीज बरोबर येते का, दोन्ही तपासा.' }, R => {
    const n = R.pick([3, 4, 5]), even = R.pick([1, 0]), x = R.pick(even ? [12, 24, 36, 48, 62, 84, 112, 128] : [11, 17, 23, 35, 41, 57, 73, 99]), ns = Array.from({ length: n }, (_, i) => x + 2 * i), S2 = ns.reduce((a, b) => a + b, 0), big = R.pick([1, 0]), a = big ? ns[n - 1] : x;
    const terms = ns.map((_, i) => (i ? `x + ${2 * i}` : 'x')).join(', ');
    return opt4(R, `${n} क्रमागत ${even ? 'सम' : 'विषम'} संख्यांची बेरीज ${S2} आहे. तर त्यांपैकी ${big ? 'सर्वांत मोठी' : 'सर्वांत लहान'} संख्या कोणती?`, `${a}`, [`${big ? x : ns[n - 1]}`, `${big ? a - 1 : x + 1}`, `${nf(S2 / n)}`, `${big ? a + 2 : x - 2}`, `${ns[1]}`].filter(w => w !== `${a}`),
      [`संख्या: ${terms}`, `बेरीज: ${n}x + ${ns.reduce((s, v) => s + v - x, 0)} = ${S2}`, `${n}x = ${S2 - ns.reduce((s, v) => s + v - x, 0)} → x = ${x}`, `संख्या ${ns.join(', ')}; ${big ? 'सर्वांत मोठी' : 'सर्वांत लहान'} = ${a}`]);
  });

  X('n8m_eqFrac', 'अपूर्णांक असलेले एकचल समीकरण', 2, {
    idea: 'समीकरणात अपूर्णांक असतील तर दोन्ही बाजूंना छेदांच्या लसाविने गुणा — अपूर्णांक जातात. मग चल एका बाजूला, संख्या दुसऱ्या बाजूला.',
    easy: 'x/2 + 5 = 12 → आधी 5 वजा: x/2 = 7 → मग × 2: x = 14 (उलट्या क्रमाने सोडवा).',
    trap: 'बाजू बदलताना चिन्ह बदला (+5 → −5); आणि दोन्ही बाजूंना सारख्या संख्येने गुणा — एकाच पदाला नव्हे.',
    tip: 'x ची किंमत मूळ समीकरणात ठेवून डावी बाजू = उजवी बाजू येते का तपासा.' }, R => {
    const t = R.pick(['half', 'two']);
    if (t === 'half') { const d = R.pick([2, 3, 4, 5]), x = d * R.pick([2, 3, 4, 5, 6, 7, 8, 9]), b = R.pick([3, 4, 5, 6, 7, 9]), c = x / d + b;
      return opt4(R, `x/${d} + ${b} = ${c} तर x = ?`, `${x}`, [`${(c - b) / d === Math.round((c - b) / d) ? nf((c - b) / d) : c * d}`, `${(c + b) * d}`, `${c * d - b}`, `${x + d}`].filter(w => w !== `${x}`),
        [`${b} दुसऱ्या बाजूला नेले (+ → −): x/${d} = ${c} − ${b} = ${c - b}`, `दोन्ही बाजूंना ${d} ने गुणले: x = ${c - b} × ${d} = ${x}`, `तपासणी: ${x} ÷ ${d} + ${b} = ${c} ✓`]); }
    const p = R.pick([2, 3]), q = R.pick([3, 4, 5, 6].filter(v => v !== p && gcd(v, p) === 1)), L = p * q, x = L * R.pick([1, 2, 3]), c = x / p + x / q;
    return opt4(R, `x/${p} + x/${q} = ${c} तर x = ?`, `${x}`, [`${nf(c * (p + q) / 2)}`, `${c * L}`, `${nf(c / (p + q) * L)}`, `${x + L}`].filter(w => w !== `${x}`),
      [`छेद ${p} व ${q} यांचा लसावि ${L}; दोन्ही बाजूंना ${L} ने गुणले`, `${L / p}x + ${L / q}x = ${c * L}`, `${L / p + L / q}x = ${c * L} → x = ${x}`, `तपासणी: ${x}/${p} + ${x}/${q} = ${x / p} + ${x / q} = ${c} ✓`]);
  });

  /* त्रिकोणांची एकरूपता (पाठ 13) — पुस्तकातील नावे: बाबाबा, बाकोबा, कोबाको, कोकोबा (बाकोको), कर्णभुजा */
  X('n8m_congTest', 'एकरूपतेची कसोटी ओळखा', 2, {
    idea: 'दोन त्रिकोणांच्या कोणत्या तीन संगत भागांची जोडी एकरूप दिली आहे ते क्रमाने वाचा: बाजू-बाजू-बाजू = बाबाबा; बाजू-समाविष्ट कोन-बाजू = बाकोबा; कोन-समाविष्ट बाजू-कोन = कोबाको; कोन-कोन-(समाविष्ट नसलेली) बाजू = कोकोबा; काटकोन त्रिकोणात कर्ण व एक बाजू = कर्णभुजा.',
    easy: 'कोन दोन बाजूंच्या "मध्ये" आहे का पाहा — मध्ये असेल तर बाकोबा; बाजू दोन कोनांच्या "मध्ये" असेल तर कोबाको.',
    trap: 'कोकोको (तीन कोन) व बाबाको (समाविष्ट नसलेला कोन) या कसोट्या नाहीत — त्यांनी एकरूपता सिद्ध होत नाही.',
    tip: 'सामाईक बाजू (दोन्ही त्रिकोणांत असलेली) ही एक "बाजू" म्हणून मोजा.' }, R => {
    const T = [['AB = PQ, BC = QR, CA = RP', 'बाबाबा', 'तीनही संगत बाजू एकरूप'], ['AB = PQ, ∠B = ∠Q, BC = QR', 'बाकोबा', '∠B हा AB व BC या दोन बाजूंच्या मध्ये (समाविष्ट कोन)'],
      ['∠B = ∠Q, BC = QR, ∠C = ∠R', 'कोबाको', 'बाजू BC ही ∠B व ∠C यांच्या मध्ये (समाविष्ट बाजू)'], ['∠A = ∠P, ∠B = ∠Q, BC = QR', 'कोकोबा', 'BC ही ∠A व ∠B यांच्या मध्ये नाही — दोन कोन व समाविष्ट नसलेली बाजू'],
      ['∠B = ∠Q = 90°, कर्ण AC = कर्ण PR, AB = PQ', 'कर्णभुजा', 'काटकोन त्रिकोण, कर्ण व एक बाजू एकरूप']];
    const [g, a, w] = R.pick(T);
    return withFig(opt4(R, `ΔABC व ΔPQR मध्ये ${g} असल्यास ते कोणत्या कसोटीने एकरूप आहेत?`, a, ['बाबाबा', 'बाकोबा', 'कोबाको', 'कोकोबा', 'कर्णभुजा', 'कोकोको'].filter(x => x !== a),
      [`दिलेले भाग: ${g}`, w, `म्हणून ${a} कसोटी`]), FG.cong(a), FG.cong(a, 1));
  });

  X('n8m_congCorr', 'एकरूप त्रिकोणांचे संगत भाग', 2, {
    idea: 'ΔPQR ≅ ΔUST असे लिहिले की अक्षरांचा क्रमच जुळणी सांगतो: P ↔ U, Q ↔ S, R ↔ T. म्हणून बाजू PQ ↔ US, QR ↔ ST, PR ↔ UT आणि ∠Q ↔ ∠S.',
    easy: 'दोन्ही नावे एकाखाली एक लिहा (P Q R / U S T) आणि त्याच जागेची अक्षरे जोडा.',
    trap: 'आकृतीत अक्षरे कोठेही असली तरी जुळणी एकरूपतेच्या विधानातील क्रमानेच ठरते — वर्णमालेच्या क्रमाने नव्हे.',
    tip: 'बाजूसाठी दोन अक्षरे, कोनासाठी मधले अक्षर — एकाच क्रमाने बदला.' }, R => {
    const N1 = R.pick([['P', 'Q', 'R'], ['A', 'B', 'C'], ['L', 'M', 'N'], ['X', 'Y', 'Z']]), N2 = R.pick([['U', 'S', 'T'], ['D', 'E', 'F'], ['K', 'J', 'H'], ['G', 'H', 'I']].filter(n => !n.some(c => N1.includes(c))));
    const side = R.pick([1, 1, 0]);
    if (side) { const [i, j] = R.pick([[0, 1], [1, 2], [0, 2]]), a = N2[i] + N2[j], w = [[0, 1], [1, 2], [0, 2]].filter(p => p.join() !== [i, j].join()).map(([x, y]) => N2[x] + N2[y]).concat([N2[j] + N2[i] === a ? '' : N2[i] + N2[(j + 1) % 3]]);
      return withFig(opt4(R, `Δ${N1.join('')} ≅ Δ${N2.join('')} असल्यास बाजू ${N1[i]}${N1[j]} ची संगत बाजू कोणती?`, a, [...new Set(w.filter(x => x && x !== a && x.split('').reverse().join('') !== a))].concat([`${N1[j]}${N1[i]}`]),
        [`जुळणी क्रमाने: ${N1.map((c, k) => `${c} ↔ ${N2[k]}`).join(', ')}`, `${N1[i]} ↔ ${N2[i]} व ${N1[j]} ↔ ${N2[j]}`, `म्हणून ${N1[i]}${N1[j]} ↔ ${a}`]), '', FG.corr(N1, N2)); }
    const k = R.pick([0, 1, 2]), a = `∠${N2[k]}`;
    return withFig(opt4(R, `Δ${N1.join('')} ≅ Δ${N2.join('')} असल्यास ∠${N1[k]} चा संगत कोन कोणता?`, a, N2.filter((_, x) => x !== k).map(c => `∠${c}`).concat([`∠${N1[(k + 1) % 3]}`]),
      [`जुळणी क्रमाने: ${N1.map((c, x) => `${c} ↔ ${N2[x]}`).join(', ')}`, `${N1[k]} हे ${k + 1} ल्या जागी, म्हणून त्याचा संगत ${N2[k]}`, `∠${N1[k]} ≅ ${a}`]), '', FG.corr(N1, N2));
  });

  /* चक्रवाढ व्याज (पाठ 14) */
  X('n8m_ciCalc', 'चक्रवाढ व्याज: रास, व्याज, वर्षे', 3, {
    idea: 'रास A = P × (1 + R/100)ⁿ; चक्रवाढ व्याज = A − P. दर वर्षी व्याज मागील वर्षाच्या रकमेवर लागते — म्हणूनच ते सरळव्याजापेक्षा जास्त.',
    easy: '10 % दराने गुणक 1.1: 2 वर्षे → 1.21, 3 वर्षे → 1.331. 5 % → 1.05, 1.1025.',
    trap: 'रास विचारली की व्याज, ते पाहा. सरळव्याजासारखे P × R × N / 100 करू नका.',
    tip: 'A ÷ P = 1.21 असेल तर 10 % ने 2 वर्षे; 1.331 असेल तर 3 वर्षे — गुणकावरून वर्षे ओळखा.' }, R => {
    const t = R.pick(['A', 'CI', 'n', 'next']), I = x => `₹ ${Number(x).toLocaleString('en-IN')}`;
    if (t === 'n') { const P = R.pick([1000, 2000, 5000, 10000, 8000]), [n, A] = R.pick([[2, P * 1.21], [3, P * 1.331]]);
      return opt4(R, `₹ ${P.toLocaleString('en-IN')} रकमेची द.सा.द.शे. 10 दराने चक्रवाढ व्याजाने रास ${I(Math.round(A))} होते. तर किती वर्षे?`, `${n} वर्षे`, [`${n + 1} वर्षे`, `${n - 1} वर्ष`, `${n * 10} वर्षे`, `${n + 2} वर्षे`].filter(w => w !== `${n} वर्षे`),
        [`A ÷ P = ${Math.round(A)} ÷ ${P} = ${n === 2 ? '1.21' : '1.331'}`, `10 % दराचा गुणक 1.1: 1.1² = 1.21, 1.1³ = 1.331`, `म्हणून n = ${n} वर्षे`]); }
    const [R0, n, f] = R.pick([[10, 2, 1.21], [10, 3, 1.331], [5, 2, 1.1025], [20, 2, 1.44], [4, 2, 1.0816]]), P = R.pick(R0 === 4 || R0 === 5 ? [4000, 8000, 10000, 20000] : [1000, 2000, 5000, 10000, 12000, 15000]), A = Math.round(P * f * 100) / 100, CI = Math.round((A - P) * 100) / 100, SI = P * R0 * n / 100;
    if (t === 'A') return opt4(R, `${I(P)} रकमेची द.सा.द.शे. ${R0} दराने ${n} वर्षांची चक्रवाढ व्याजाने रास किती?`, I(A), [I(P + SI), I(CI), I(Math.round(P * (1 + R0 * n / 100) * (1 + R0 / 100))), I(Math.round(P * f * (1 + R0 / 100)))],
      [`A = P (1 + R/100)ⁿ = ${P} × (1 + ${R0}/100)^${n}`, `(${1 + R0 / 100})^${n} = ${f}`, `${P} × ${f} = ${A}`]);
    if (t === 'CI') return opt4(R, `${I(P)} रकमेवर द.सा.द.शे. ${R0} दराने ${n} वर्षांचे चक्रवाढ व्याज किती?`, I(CI), [I(SI), I(A), I(CI * 2), I(Math.round(CI - P * R0 / 100))],
      [`रास A = ${P} × ${f} = ${A}`, `चक्रवाढ व्याज = A − P = ${A} − ${P} = ${CI}`, `(सरळव्याज फक्त ${SI} — चक्रवाढ व्याज जास्त, कारण दुसऱ्या वर्षी व्याजावरही व्याज)`]);
    const A1 = P * (1 + R0 / 100);
    return opt4(R, `एका रकमेची द.सा.द.शे. ${R0} दराने एका वर्षानंतर चक्रवाढ व्याजाने रास ${I(A1)} झाली. तर पुढच्या वर्षानंतर रास किती होईल?`, I(Math.round(A1 * (1 + R0 / 100) * 100) / 100), [I(A1 + P * R0 / 100), I(A1 * 2), I(A1 + R0 * 10), I(Math.round(A1 * (1 + 2 * R0 / 100)))],
      ['चक्रवाढ व्याजात दुसऱ्या वर्षीचे व्याज पहिल्या वर्षाच्या राशीवर लागते', `${A1} × ${R0} ÷ 100 = ${nf(A1 * R0 / 100)}`, `${A1} + ${nf(A1 * R0 / 100)} = ${nf(A1 * (1 + R0 / 100))}`]);
  });

  X('n8m_ciPop', 'चक्रवाढ दराने वाढ / घट (लोकसंख्या, घसारा)', 2, {
    idea: 'लोकसंख्या, झाडे यांची वाढ चक्रवाढ व्याजासारखी: नवी किंमत = मूळ × (1 + R/100)ⁿ. घसारा (किंमत घटणे): नवी किंमत = मूळ × (1 − R/100)ⁿ.',
    easy: 'घसाऱ्यात गुणक 1 पेक्षा लहान: 10 % → 0.9, 20 % → 0.8.',
    trap: 'घसाऱ्यात दोन वर्षांचे 2 × 10 % = 20 % एकदम वजा करू नका — दर वर्षी उरलेल्या किंमतीवर घट.',
    tip: 'उत्तर तर्काने तपासा: वाढ असेल तर मूळपेक्षा मोठे, घसारा असेल तर लहान.' }, R => {
    const up = R.pick([1, 0]), I = x => Number(x).toLocaleString('en-IN');
    if (up) { const P = R.pick([10000, 20000, 25000, 40000, 50000]), r = R.pick([5, 10, 20]), f = (1 + r / 100) ** 2, A = Math.round(P * f);
      return opt4(R, `एका गावाची लोकसंख्या ${I(P)} आहे. ती दर वर्षी ${r} % ने वाढते. तर 2 वर्षांनी लोकसंख्या किती होईल?`, I(A), [I(P + P * 2 * r / 100), I(Math.round(P * (1 - r / 100) ** 2)), I(P + P * r / 100), I(A - P)],
        [`वाढ चक्रवाढ दराने: P × (1 + ${r}/100)²`, `${I(P)} × ${1 + r / 100} = ${I(P * (1 + r / 100))} (1 ल्या वर्षानंतर)`, `${I(P * (1 + r / 100))} × ${1 + r / 100} = ${I(A)} (2 ऱ्या वर्षानंतर)`]); }
    const P = R.pick([20000, 40000, 50000, 80000, 100000, 150000]), r = R.pick([10, 20]), A = Math.round(P * (1 - r / 100) ** 2);
    return opt4(R, `एका यंत्राची किंमत ₹ ${I(P)} आहे. दर वर्षी ${r} % घसारा होतो. तर 2 वर्षांनी यंत्राची किंमत किती?`, `₹ ${I(A)}`, [`₹ ${I(P - P * 2 * r / 100)}`, `₹ ${I(Math.round(P * (1 + r / 100) ** 2))}`, `₹ ${I(P - A)}`, `₹ ${I(P * (1 - r / 100))}`],
      [`घसारा म्हणजे दर वर्षी उरलेल्या किंमतीवर घट: P × (1 − ${r}/100)²`, `${I(P)} × ${1 - r / 100} = ${I(P * (1 - r / 100))} (1 ल्या वर्षानंतर)`, `${I(P * (1 - r / 100))} × ${1 - r / 100} = ${I(A)} (2 ऱ्या वर्षानंतर)`]);
  });

  /* क्षेत्रफळ (पाठ 15) */
  X('n8m_ring', 'वर्तुळाकार पट्टी / वर्तुळ वजा चौरस (आकृती)', 2, {
    idea: 'वर्तुळाचे क्षेत्रफळ = πr². दोन एककेंद्री वर्तुळांमधील पट्टी = मोठ्या वर्तुळाचे क्षेत्रफळ − लहान वर्तुळाचे = π(R² − r²). चौरसात बसवलेल्या वर्तुळाचा व्यास = चौरसाची बाजू.',
    easy: 'π = 22/7 असेल तर 7 च्या पटीतील त्रिज्या घ्या: r = 7 → πr² = 154, r = 14 → 616.',
    trap: 'त्रिज्यांची वजाबाकी करून मग वर्ग करू नका — (R − r)² ≠ R² − r².',
    tip: 'R² − r² = (R + r)(R − r) — मोठे आकडे लहान होतात.' }, R => {
    const t = R.pick(['ring', 'sq']), I = x => Number(x).toLocaleString('en-IN');
    if (t === 'ring') { const [Rr, r] = R.pick([[14, 7], [21, 14], [35, 28], [28, 21], [21, 7], [7, 3.5]]), A = 22 / 7 * (Rr * Rr - r * r);
      const C = [150, 105], base = b => svg(300, 215, `<circle cx="150" cy="105" r="90" fill="#fde7cf" ${INK}/><circle cx="150" cy="105" r="${90 * r / Rr}" fill="#fff" ${INK}/>` + `<circle cx="150" cy="105" r="3" fill="#222"/>` + ln(C, [240, 105], 'stroke="#222" stroke-width="1.5"') + ln(C, [150 - 90 * r / Rr * 0.7071, 105 - 90 * r / Rr * 0.7071], 'stroke="#222" stroke-width="1.5"') + b);
      const fig = base(tx(195, 96, `${Rr} सेमी`, 'font-size="12"') + tx(118, 88, `${r}`)), sfig = base(tx(200, 98, `${Rr}`, HL) + tx(118, 88, `${r}`, HL) + tx(150, 205, `${I(22 / 7 * Rr * Rr)} − ${I(22 / 7 * r * r)} = ${I(A)}`, `font-size="12" ${HL}`));
      return withFig(opt4(R, `आकृतीत दोन एककेंद्री वर्तुळांच्या त्रिज्या ${Rr} सेमी व ${r} सेमी आहेत. रंगवलेल्या पट्टीचे क्षेत्रफळ किती? (π = 22/7)`, `${I(A)} चौसेमी`,
        [`${I(22 / 7 * (Rr - r) ** 2)} चौसेमी`, `${I(22 / 7 * Rr * Rr)} चौसेमी`, `${I(2 * 22 / 7 * (Rr - r))} चौसेमी`, `${I(22 / 7 * (Rr * Rr + r * r))} चौसेमी`],
        ['पट्टी = मोठे वर्तुळ − लहान वर्तुळ = π(R² − r²)', `R² − r² = ${Rr * Rr} − ${r * r} = ${Rr * Rr - r * r}`, `22/7 × ${Rr * Rr - r * r} = ${I(A)} चौसेमी`]), fig, sfig); }
    const s = R.pick([14, 28, 42, 21]), r = s / 2, sq = s * s, ci = 22 / 7 * r * r, A = sq - ci;
    const base = b => svg(260, 230, `<rect x="30" y="20" width="190" height="190" fill="#fde7cf" ${INK}/><circle cx="125" cy="115" r="95" fill="#fff" ${INK}/>` + b);
    const fig = base(tx(125, 16, `${s} सेमी`)), sfig = base(tx(125, 16, `${s}`, HL) + tx(125, 120, `r = ${nf(r)}`, HL) + tx(125, 226, `${I(sq)} − ${I(ci)} = ${I(A)}`, `font-size="12" ${HL}`));
    return withFig(opt4(R, `${s} सेमी बाजूच्या चौरसात शक्य तितके मोठे वर्तुळ काढले आहे. चौरसाचा वर्तुळाबाहेरचा (रंगवलेला) भाग किती? (π = 22/7)`, `${I(A)} चौसेमी`,
      [`${I(ci)} चौसेमी`, `${I(sq - 22 / 7 * s * s / 2)} चौसेमी`, `${I(sq - 2 * 22 / 7 * r)} चौसेमी`, `${I(A * 2)} चौसेमी`].filter(w => !w.startsWith('-')),
      ['चौरसात बसणाऱ्या सर्वांत मोठ्या वर्तुळाचा व्यास = चौरसाची बाजू', `r = ${s} ÷ 2 = ${nf(r)}`, `चौरस = ${s}² = ${I(sq)}; वर्तुळ = 22/7 × ${nf(r)}² = ${I(ci)}`, `रंगवलेला भाग = ${I(sq)} − ${I(ci)} = ${I(A)} चौसेमी`]), fig, sfig);
  });

  X('n8m_trap', 'समलंब चौकोनाचे क्षेत्रफळ', 2, {
    idea: 'समलंब चौकोनाचे क्षेत्रफळ = ½ × (समांतर बाजूंची बेरीज) × त्यांच्यातील लंबअंतर (उंची).',
    easy: 'समांतर बाजूंची सरासरी × उंची — म्हणजे तेवढ्या लांबीचा आयत.',
    trap: 'तिरप्या बाजूची लांबी उंची म्हणून घेऊ नका; ½ विसरू नका.',
    tip: 'क्षेत्रफळ दिले असेल तर उंची = 2 × क्षेत्रफळ ÷ (समांतर बाजूंची बेरीज).' }, R => {
    const a = R.pick([8, 10, 12, 14, 15, 18, 20]), b = R.pick([6, 9, 10, 16, 22, 24, 30].filter(v => v !== a)), h = R.pick([4, 5, 6, 8, 10, 12]), A = (a + b) * h / 2;
    if (!Number.isInteger(A)) return null;
    if (R.pick([1, 0])) return withFig(opt4(R, `समलंब चौकोनाच्या समांतर बाजू ${a} सेमी व ${b} सेमी असून त्यांच्यातील अंतर ${h} सेमी आहे. तर क्षेत्रफळ किती?`, `${A} चौसेमी`, [`${(a + b) * h} चौसेमी`, `${a * b * h / 2} चौसेमी`, `${(a + b + h)} चौसेमी`, `${Math.abs(a - b) * h / 2} चौसेमी`],
      ['क्षेत्रफळ = ½ × (समांतर बाजूंची बेरीज) × उंची', `= ½ × (${a} + ${b}) × ${h} = ½ × ${a + b} × ${h} = ${A} चौसेमी`]), FG.trap(a, b, h), FG.trap(a, b, h, 1, A));
    return withFig(opt4(R, `समलंब चौकोनाचे क्षेत्रफळ ${A} चौसेमी असून समांतर बाजू ${a} सेमी व ${b} सेमी आहेत. तर त्यांच्यातील अंतर किती?`, `${h} सेमी`, [`${nf(A / (a + b))} सेमी`, `${2 * h} सेमी`, `${nf(A * 2 / a)} सेमी`, `${h + 2} सेमी`],
      ['क्षेत्रफळ = ½ × (a + b) × h, म्हणून h = 2 × क्षेत्रफळ ÷ (a + b)', `h = 2 × ${A} ÷ ${a + b} = ${h} सेमी`]), FG.trap(a, b, '?'), FG.trap(a, b, h, 1, A));
  });

  /* पृष्ठफळ व घनफळ (पाठ 16) */
  X('n8m_euler', 'ऑयलरचे सूत्र F + V = E + 2', 2, {
    idea: 'कोणत्याही बहुपृष्ठी घनाकृतीसाठी पृष्ठे (F) + शिरोबिंदू (V) = कडा (E) + 2.',
    easy: 'घनाची तपासणी लक्षात ठेवा: F = 6, V = 8, E = 12 → 6 + 8 = 12 + 2 ✓.',
    trap: 'सूत्र उलटताना चिन्हे जपा: V = E − F + 2, F = E − V + 2, पण E = F + V − 2.',
    tip: 'उत्तर मिळाल्यावर तिन्ही आकडे सूत्रात ठेवून तपासा.' }, R => {
    const S = [['घन', 6, 8, 12], ['त्रिकोणी प्रिझम', 5, 6, 9], ['चौरसाकार पायाचा पिरॅमिड', 5, 5, 8], ['पंचकोनी प्रिझम', 7, 10, 15], ['षट्कोनी प्रिझम', 8, 12, 18], ['त्रिकोणी पिरॅमिड', 4, 4, 6], ['षट्कोनी पिरॅमिड', 7, 7, 12]];
    const [nm, F, V, E] = R.pick(S), ask = R.pick(['V', 'E', 'F']);
    const give = { V: `पृष्ठे ${F} व कडा ${E}`, E: `पृष्ठे ${F} व शिरोबिंदू ${V}`, F: `शिरोबिंदू ${V} व कडा ${E}` }[ask], val = { F, V, E }[ask], nmA = { V: 'शिरोबिंदू', E: 'कडा', F: 'पृष्ठे' }[ask];
    const W = { V: [E + F + 2, E - F - 2, E - F], E: [F + V + 2, F + V, F + V - 4], F: [E + V + 2, E - V, E - V - 2] }[ask];
    return opt4(R, `एका बहुपृष्ठी घनाकृतीला (${nm}) ${give} आहेत. तर तिचे ${nmA} किती?`, `${val}`, W.filter(w => w > 0 && w !== val).map(String).concat([`${val + 1}`, `${val + 2}`]),
      ['ऑयलरचे सूत्र: F + V = E + 2', ask === 'V' ? `${F} + V = ${E} + 2 → V = ${E + 2} − ${F} = ${V}` : ask === 'E' ? `${F} + ${V} = E + 2 → E = ${F + V} − 2 = ${E}` : `F + ${V} = ${E} + 2 → F = ${E + 2} − ${V} = ${F}`, `तपासणी: ${F} + ${V} = ${F + V} = ${E} + 2 ✓`]);
  });

  X('n8m_vol', 'घनफळ: इष्टिकाचिती, वृत्तचिती व लीटर', 3, {
    idea: 'इष्टिकाचितीचे घनफळ = लांबी × रुंदी × उंची; वृत्तचितीचे = πr²h. 1 लीटर = 1000 घसेमी, 1 घनमीटर = 1000 लीटर.',
    easy: 'टाकीत किती लीटर? आधी घनफळ घसेमीमध्ये काढा, मग ÷ 1000.',
    trap: 'एकके एकसारखी करा: मीटर व सेमी एकत्र गुणू नका. व्यास दिला असेल तर त्रिज्या = व्यास ÷ 2.',
    tip: 'घनफळ ठरलेले असेल तर एका मापाची किंमत = घनफळ ÷ उरलेल्या दोन मापांचा गुणाकार.' }, R => {
    const t = R.pick(['box', 'cyl', 'h', 'cubes']), I = x => Number(x).toLocaleString('en-IN');
    if (t === 'box') { const l = R.pick([50, 60, 80, 100, 120, 150]), b = R.pick([30, 40, 50, 60]), h = R.pick([20, 25, 40, 50, 100]), V = l * b * h;
      return withFig(opt4(R, `${l} सेमी × ${b} सेमी × ${h} सेमी मापाच्या टाकीत किती लीटर पाणी मावेल?`, `${I(V / 1000)} लीटर`, [`${I(V)} लीटर`, `${I(V / 100)} लीटर`, `${I(2 * (l * b + b * h + l * h) / 1000)} लीटर`, `${I(V / 10000)} लीटर`],
        [`घनफळ = ${l} × ${b} × ${h} = ${I(V)} घसेमी`, '1 लीटर = 1000 घसेमी', `${I(V)} ÷ 1000 = ${I(V / 1000)} लीटर`]), FG.box(l, b, h), FG.box(l, b, h, 1, `${I(V)} घसेमी = ${I(V / 1000)} लीटर`)); }
    if (t === 'cyl') { const r = R.pick([7, 14, 3.5, 21]), h = R.pick([10, 20, 30, 50]), V = 22 / 7 * r * r * h;
      return withFig(opt4(R, `त्रिज्या ${r} सेमी व उंची ${h} सेमी असलेल्या वृत्तचितीचे घनफळ किती? (π = 22/7)`, `${I(V)} घसेमी`, [`${I(2 * 22 / 7 * r * h)} घसेमी`, `${I(22 / 7 * 4 * r * r * h)} घसेमी`, `${I(22 / 7 * r * h)} घसेमी`, `${I(2 * 22 / 7 * r * (r + h))} घसेमी`],
        ['वृत्तचितीचे घनफळ = πr²h (तळाचे क्षेत्रफळ × उंची)', `πr² = 22/7 × ${r} × ${r} = ${I(22 / 7 * r * r)}`, `× ${h} = ${I(V)} घसेमी`]), FG.cyl(r, h), FG.cyl(r, h, 1, `22/7 × ${r} × ${r} × ${h} = ${I(V)}`)); }
    if (t === 'h') { const l = R.pick([10, 12, 15, 20]), b = R.pick([5, 8, 10]), h = R.pick([4, 6, 10, 12]), V = l * b * h;
      return withFig(opt4(R, `एका इष्टिकाचितीचे घनफळ ${V} घसेमी असून लांबी ${l} सेमी व रुंदी ${b} सेमी आहे. तर उंची किती?`, `${h} सेमी`, [`${nf(V / l)} सेमी`, `${nf(V / (l + b))} सेमी`, `${V - l - b} सेमी`, `${2 * h} सेमी`],
        ['घनफळ = l × b × h, म्हणून h = घनफळ ÷ (l × b)', `l × b = ${l} × ${b} = ${l * b}`, `h = ${V} ÷ ${l * b} = ${h} सेमी`]), FG.box(l, b, '?'), FG.box(l, b, h, 1, `${V} ÷ (${l} × ${b}) = ${h}`)); }
    const a = R.pick([2, 3, 4, 5]), n = R.pick([2, 3, 4]), big = a * n;
    return withFig(opt4(R, `${big} सेमी बाजूच्या घनातून ${a} सेमी बाजूचे किती लहान घन तयार होतील?`, `${n ** 3}`, [`${n}`, `${n * n}`, `${3 * n}`, `${big ** 3 / a}`],
      [`मोठ्या घनाचे घनफळ = ${big}³ = ${big ** 3}`, `एका लहान घनाचे घनफळ = ${a}³ = ${a ** 3}`, `${big ** 3} ÷ ${a ** 3} = ${n ** 3} (प्रत्येक दिशेने ${n} घन: ${n} × ${n} × ${n})`]), '', FG.cubes(n).replace('viewBox="0 0 300 ', 'viewBox="0 0 370 ').replace('width="300"', 'width="370"'));
  });

  /* वर्तुळ - जीवा व कंस (पाठ 17) */
  X('n8m_chord', 'जीवेची लांबी व केंद्रापासून अंतर (आकृती)', 3, {
    idea: 'वर्तुळकेंद्रातून जीवेवर टाकलेला लंब जीवेला दुभागतो. त्रिज्या, केंद्रापासूनचे अंतर व अर्धी जीवा यांचा काटकोन त्रिकोण होतो: (अर्धी जीवा)² = r² − d².',
    easy: 'पायथागोरसची त्रिकुटे: 6-8-10, 5-12-13, 9-12-15, 8-15-17 — अर्धी जीवा मिळाली की दुप्पट करा.',
    trap: 'अर्धी जीवाच उत्तर म्हणून लिहू नका — पूर्ण जीवा = 2 × अर्धी जीवा.',
    tip: 'केंद्रापासून अंतर विचारले असेल तर d = √(r² − (अर्धी जीवा)²).' }, R => {
    const [d, h, r] = R.pick([[6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [7, 24, 25]]), ask = R.pick(['c', 'c', 'd']);
    const O = [150, 110], R0 = 85, dy = R0 * d / r, hx = R0 * h / r, A = [150 - hx, 110 + dy], B = [150 + hx, 110 + dy], M = [150, 110 + dy];
    const base = b => svg(300, 225, `<circle cx="150" cy="110" r="${R0}" fill="none" ${INK}/>` + ln(A, B) + ln(O, M, 'stroke="#222" stroke-width="1.5"') + ln(O, B, 'stroke="#222" stroke-width="1.5"') + dot(O) +
      `<polyline points="150,${r1(M[1] - 8)} 158,${r1(M[1] - 8)} 158,${r1(M[1])}" fill="none" stroke="#222" stroke-width="1.2"/>` + tx(138, 106, 'O') + tx(A[0] - 10, A[1] + 6, 'A') + tx(B[0] + 10, B[1] + 6, 'B') + tx(150, M[1] + 16, 'M') + b);
    const fig = base(tx((O[0] + B[0]) / 2 + 12, (O[1] + B[1]) / 2 - 4, `${r}`) + (ask === 'c' ? tx(140, (O[1] + M[1]) / 2 + 4, `${d}`, 'text-anchor="end"') : tx(150, M[1] + 32, `AB = ${2 * h}`)));
    const sfig = base(tx((O[0] + B[0]) / 2 + 12, (O[1] + B[1]) / 2 - 4, `${r}`, HL) + tx(140, (O[1] + M[1]) / 2 + 4, `${d}`, `text-anchor="end" ${HL}`) + tx((M[0] + B[0]) / 2, M[1] + 16, `${h}`, HL));
    const o = ask === 'c'
      ? opt4(R, `${r} सेमी त्रिज्येच्या वर्तुळात एक जीवा AB केंद्रापासून ${d} सेमी अंतरावर आहे. तर जीवेची लांबी किती?`, `${2 * h} सेमी`, [`${h} सेमी`, `${r + d} सेमी`, `${2 * (r - d)} सेमी`, `${nf(2 * Math.sqrt(r * r + d * d))} सेमी`],
        ['केंद्र O मधून जीवेवर लंब OM — तो जीवेला दुभागतो (AM = MB)', `ΔOMB काटकोन: MB² = OB² − OM² = ${r}² − ${d}² = ${r * r} − ${d * d} = ${h * h}`, `MB = ${h}, म्हणून AB = 2 × ${h} = ${2 * h} सेमी`])
      : opt4(R, `${r} सेमी त्रिज्येच्या वर्तुळातील जीवा AB ची लांबी ${2 * h} सेमी आहे. तर ती केंद्रापासून किती अंतरावर आहे?`, `${d} सेमी`, [`${r - h} सेमी`, `${h} सेमी`, `${nf(Math.sqrt(r * r - 4 * h * h) || r + 1)} सेमी`, `${d + 2} सेमी`].filter(w => !/NaN/.test(w)),
        ['केंद्रातून जीवेवरचा लंब जीवेला दुभागतो: MB = ' + `${2 * h} ÷ 2 = ${h}`, `OM² = OB² − MB² = ${r * r} − ${h * h} = ${d * d}`, `OM = ${d} सेमी`]);
    return withFig(o, fig, sfig);
  });

  X('n8m_wheel', 'चाकाचे फेरे (परीघ)', 2, {
    idea: 'चाकाच्या एका फेऱ्यात ते आपल्या परिघाएवढे अंतर पुढे जाते. परीघ = 2πr = πd. फेरे = एकूण अंतर ÷ परीघ.',
    easy: 'π = 22/7 व त्रिज्या 7 च्या पटीत: r = 35 सेमी → परीघ 220 सेमी = 2.2 मी.',
    trap: 'अंतर किमी / मीटरमध्ये आणि परीघ सेमीमध्ये असेल तर आधी एकक एकसारखे करा.',
    tip: 'फेरे पूर्णांक येतात — अपूर्णांक आला तर एकक तपासा.' }, R => {
    const r = R.pick([35, 70, 21, 28, 42, 14]), c = 2 * 22 / 7 * r, n = R.pick([100, 250, 500, 1000, 200]), dist = c * n / 100;
    return withFig(opt4(R, `${r} सेमी त्रिज्येचे चाक ${nf(dist)} मीटर अंतर जाताना किती फेरे घेईल? (π = 22/7)`, `${n}`, [`${n * 2}`, `${n / 2}`, `${Math.round(dist * 100 / (22 / 7 * r * r))}`, `${n * 10}`],
      [`एका फेऱ्यात अंतर = परीघ = 2 × 22/7 × ${r} = ${nf(c)} सेमी = ${nf(c / 100)} मी`, `फेरे = ${nf(dist)} ÷ ${nf(c / 100)} = ${n}`]), FG.wheel(r), FG.wheel(r, nf(c)));
  });

  X('n8m_arc', 'कंसाचे माप: लघुकंस व विशालकंस', 1, {
    idea: 'लघुकंसाचे माप = त्याच्या केंद्रीय कोनाचे माप. विशालकंसाचे माप = 360° − संगत लघुकंसाचे माप. अर्धवर्तुळाचे माप 180°.',
    easy: 'लघुकंस 180° पेक्षा कमी, विशालकंस 180° पेक्षा जास्त — उत्तर लगेच तपासा.',
    trap: 'विशालकंसासाठी 180 मधून वजा करू नका — पूर्ण वर्तुळ 360°.',
    tip: 'एकाच वर्तुळातील एकरूप जीवांचे संगत कंसही एकरूप असतात.' }, R => {
    const a = R.pick([40, 50, 60, 70, 80, 100, 110, 120, 140, 150]), big = R.pick([1, 0]);
    if (big) return withFig(opt4(R, `वर्तुळकेंद्र O असून ∠AOB = ${a}°. तर विशालकंस AXB चे माप किती?`, `${360 - a}°`, [`${180 - a}°`, `${a}°`, `${2 * a}°`, `${360 - 2 * a}°`].filter(w => w !== `${360 - a}°`).concat([`${a + 180}°`]),
      [`लघुकंस AB चे माप = केंद्रीय कोन = ${a}°`, `विशालकंस = 360° − लघुकंस = 360 − ${a} = ${360 - a}°`]), FG.arc(a, `${a}°`, '?'), FG.arc(a, `${a}°`, `${360 - a}°`, 1));
    return withFig(opt4(R, `वर्तुळकेंद्र O असून विशालकंस AXB चे माप ${360 - a}° आहे. तर ∠AOB = ?`, `${a}°`, [`${180 - a}°`, `${360 - a}°`, `${nf((360 - a) / 2)}°`, `${a + 10}°`].filter(w => w !== `${a}°`),
      [`लघुकंस = 360° − विशालकंस = 360 − ${360 - a} = ${a}°`, `लघुकंसाचे माप = केंद्रीय कोन, म्हणून ∠AOB = ${a}°`]), FG.arc(a, '∠AOB = ?', `${360 - a}°`), FG.arc(a, `${a}°`, `${360 - a}°`, 1));
  });

  /* ── 1f. बुद्धिमत्ता (J7): the MAT forms the 2020–26 papers repeat most that the reused 7th kinds do not cover —
     एकाच शब्दाच्या चार सांकेतिक भाषा (23 प्रश्न), स्तंभ I–II सांकेतिक अंक (15), कंसातील संख्या (10), अक्षर-अंक गुणाकार (4),
     अक्षर / अंक मनोरा (26). Keys n8q_*. ── */
  const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', sh = (c, k) => AZ[((AZ.indexOf(c) + k) % 26 + 26) % 26], opp = c => AZ[25 - AZ.indexOf(c)];
  const CODE4 = [
    ['प्रत्येक अक्षर पुढचे 1', w => [...w].map(c => sh(c, 1)).join('')], ['प्रत्येक अक्षर पुढचे 2', w => [...w].map(c => sh(c, 2)).join('')],
    ['प्रत्येक अक्षर मागचे 1', w => [...w].map(c => sh(c, -1)).join('')], ['प्रत्येक अक्षर मागचे 3', w => [...w].map(c => sh(c, -3)).join('')],
    ['प्रत्येक अक्षराचे विरुद्ध अक्षर (A ↔ Z, B ↔ Y …)', w => [...w].map(opp).join('')], ['शब्द उलटा लिहून प्रत्येकाचे विरुद्ध अक्षर', w => [...w].reverse().map(opp).join('')],
    ['आळीपाळीने +2 व −1', w => [...w].map((c, i) => sh(c, i % 2 ? -1 : 2)).join('')], ['जोड्यांनी +1, +2, +3, +4 …', w => [...w].map((c, i) => sh(c, Math.floor(i / 2) + 1)).join('')],
    ['आधी विषम स्थानांची अक्षरे, मग सम स्थानांची', w => [...w].filter((_, i) => !(i % 2)).join('') + [...w].filter((_, i) => i % 2).join('')], ['शब्द उलटा व प्रत्येक अक्षर पुढचे 1', w => [...w].reverse().map(c => sh(c, 1)).join('')]];
  X('n8q_code4', 'एकाच शब्दाच्या चार सांकेतिक भाषा', 4, {
    idea: 'दिलेल्या शब्दाच्या चारही सांकेतिक रूपांचे नियम आधी शोधा (पहिली दोन-तीन अक्षरे पुरतात): पुढचे / मागचे अक्षर, विरुद्ध अक्षर, उलटा शब्द, आळीपाळीने बदल. मग प्रश्नातील शब्दाला एकेक नियम लावून पाहा.',
    easy: 'विरुद्ध अक्षरांच्या जोड्या: A-Z, B-Y, C-X, D-W, E-V, F-U, G-T, H-S, I-R, J-Q, K-P, L-O, M-N (बेरीज 27).',
    trap: 'फक्त पहिले अक्षर जुळले म्हणून उत्तर ठरवू नका — किमान तीन अक्षरे तपासा; दोन नियम पहिल्या अक्षरावर सारखे असू शकतात.',
    tip: 'प्रश्नातील शब्दाची लांबी व अक्षरांचा क्रम पाहा: अक्षरे जागा बदलून आली असतील तर तो "स्थान बदल" नियम.' }, R => {
    const W = ['MULTIPLE', 'TRIANGLE', 'NOTEBOOK', 'COMPUTER', 'HOSPITAL', 'ELEPHANT', 'MOUNTAIN', 'TEACHING', 'BRIGHTEN', 'SCHOLAR', 'PLANETS', 'FARMING'];
    const Q = ['PREMIUM', 'GRAPHIC', 'DRYING', 'LASERJET', 'SUNDAY', 'WINDOW', 'MARKET', 'GARDEN', 'FRIEND', 'CANDLE', 'PENCIL', 'RIVER', 'TABLE', 'SCHOOL'];
    const base = R.pick(W), q = R.pick(Q.filter(x => x !== base)), rules = R.shuffle(CODE4).slice(0, 4), k = R.ri(0, 3), code = rules[k][1](q);
    if (new Set(rules.map(r => r[1](q))).size < 4 || new Set(rules.map(r => r[1](base))).size < 4) return null;
    const show = rules.map((r, i) => `(${i + 1}) ${r[1](base)}`).join('  ');
    return opt4(R, `एका सांकेतिक भाषेत ${base} हा शब्द चार प्रकारे लिहिला आहे: ${show}. तर ${q} = ${code} हा शब्द यांपैकी कोणत्या प्रकारात लिहिला आहे?`, `प्रकार (${k + 1})`, [0, 1, 2, 3].filter(i => i !== k).map(i => `प्रकार (${i + 1})`), [
      ...rules.map((r, i) => `(${i + 1}) ${base} → ${r[1](base)}: ${r[0]}`), `${q} ला प्रकार (${k + 1}) चा नियम लावला: ${q} → ${code} ✓`], ['प्रकार (1)', 'प्रकार (2)', 'प्रकार (3)', 'प्रकार (4)']);
  });

  X('n8q_codeTab', 'स्तंभ I शब्द, स्तंभ II अंक (क्रम बदललेला)', 3, {
    idea: 'शब्दांची अक्षरे व त्यांचे अंक एकाच क्रमाने नसतात. दोन शब्दांत सामाईक असलेले अक्षर आणि त्यांच्या अंकांत सामाईक असलेला अंक जोडा — त्यातून एकेक अक्षराचा अंक ठरतो.',
    easy: 'प्रत्येक अक्षर किती शब्दांत येते ते मोजा; तितक्याच संकेतांत येणारा अंक बहुधा त्याचाच.',
    trap: 'शब्दाच्या पहिल्या अक्षराला संकेताचा पहिला अंक लावू नका — संकेतातील अंकांचा क्रम बदललेला आहे.',
    tip: 'सर्व अक्षरे ठरल्यावर उत्तराचे अंक प्रश्नातील शब्दाच्या अक्षरांच्या क्रमाने लिहा.' }, R => {
    const L = R.shuffle('AEIMOPRSTWY'.split('')).slice(0, 7), D = R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 7), M = Object.fromEntries(L.map((l, i) => [l, D[i]]));
    const words = []; for (let k = 0; k < 40 && words.length < 4; k++) { const w = R.shuffle(L).slice(0, 3); if (!words.some(x => x.join() === w.join())) words.push(w); }
    const enc = w => R.shuffle(w.map(c => M[c])).join('');
    const rows = words.map(w => [w.join(''), enc(w)]);
    // every assignment that fits the table
    const sets = rows.map(([w, c]) => [w.split(''), c.split('').map(Number)]), letters = [...new Set(words.flat())], sols = [];
    const fit = (i, A, used) => { if (sols.length > 2) return; if (i === letters.length) { sols.push({ ...A }); return; }
      for (const d of D) { if (used.has(d)) continue; A[letters[i]] = d; if (sets.every(([w, c]) => { const ds = w.filter(x => x in A).map(x => A[x]); return ds.every(x => c.includes(x)) && new Set(ds).size === ds.length; })) { used.add(d); fit(i + 1, A, used); used.delete(d); } delete A[letters[i]]; } };
    fit(0, {}, new Set());
    const ask = R.shuffle(letters).slice(0, 3); if (sols.length < 1) return null;
    const codeOf = s => ask.map(c => s[c]).join(''); if (new Set(sols.map(codeOf)).size !== 1) return null;
    const a = codeOf(M), w = [ask.map(c => M[c]).reverse().join(''), [M[ask[1]], M[ask[0]], M[ask[2]]].join(''), [M[ask[0]], M[ask[2]], M[ask[1]]].join(''), ask.map(c => (M[c] % 9) + 1).join('')];
    const steps = letters.filter(c => ask.includes(c)).map(c => { const inW = rows.filter(([x]) => x.includes(c)); return `${c}: ${inW.map(([x, y]) => `${x} (${y})`).join(' व ')} — सामाईक अंक ${M[c]}`; });
    return opt4(R, `स्तंभ I मधील शब्दांचे संकेत स्तंभ II मध्ये आहेत, पण अंक अक्षरांच्या क्रमाने नाहीत: ${rows.map(([x, y]) => `${x} – ${y}`).join(', ')}. तर ${ask.join('')} = ?`, a, w, [...steps, `म्हणून ${ask.join('')} = ${a}`]);
  });

  X('n8q_bracket', 'कंसातील संख्या', 3, {
    idea: 'a (b) c अशा तीन गटांत पहिल्या दोन गटांवरून कंसातील संख्येचा नियम शोधा — बेरीज, फरक, सरासरी, अर्धा फरक, अंकबेरीज, घनमूळांची बेरीज किंवा बेरीज उलटी लिहिणे — आणि तोच तिसऱ्या गटाला लावा.',
    easy: 'आधी बेरीज व फरक काढून पाहा; ते जुळत नसेल तर अंकांवर (अंकबेरीज, उलटे अंक) व घन-वर्गांवर नियम शोधा.',
    trap: 'एकाच गटावर जुळणारा नियम पुरेसा नाही — तो दोन्ही उदाहरणांत बरोबर यायला हवा.',
    tip: 'संख्या 8, 27, 64, 125 … असतील तर घनमूळांचा विचार करा.' }, R => {
    const ds = n => String(n).split('').reduce((a, b) => a + +b, 0), rev = n => +String(n).split('').reverse().join('');
    const RU = [
      ['दोन्ही संख्यांची बेरीज', (a, c) => a + c, () => [R.ri(11, 60), R.ri(11, 60)]],
      ['मोठ्या संख्येतून लहान वजा', (a, c) => Math.abs(a - c), () => [R.ri(40, 99), R.ri(10, 39)]],
      ['दोन्हींची सरासरी', (a, c) => (a + c) / 2, () => { const a = R.ri(10, 80); return [a, a + 2 * R.ri(2, 15)]; }],
      ['फरकाचा अर्धा', (a, c) => Math.abs(a - c) / 2, () => { const c = R.ri(10, 40); return [c + 2 * R.ri(3, 25), c]; }],
      ['दोन्ही संख्यांच्या अंकांची बेरीज', (a, c) => ds(a) + ds(c), () => [R.ri(12, 98), R.ri(12, 98)]],
      ['घनमूळांची बेरीज', (a, c) => Math.round(Math.cbrt(a) + Math.cbrt(c)), () => R.shuffle([8, 27, 64, 125, 216, 343, 512, 729]).slice(0, 2)],
      ['बेरीज करून तिचे अंक उलटे लिहा', (a, c) => rev(a + c), () => { for (;;) { const a = R.ri(12, 60), c = R.ri(12, 38), s = a + c; if (s < 100 && s % 10 && s % 11 && Math.floor(s / 10) !== s % 10) return [a, c]; } }]];
    const k = R.ri(0, RU.length - 1), [nm, f, g] = RU[k], G = [g(), g(), g()].map(([a, c]) => [a, f(a, c), c]);
    if (G.some(x => !Number.isInteger(x[1]) || x[1] < 0) || new Set(G.map(x => x[1])).size < 3) return null;
    const ans = G[2][1], others = RU.filter((_, i) => i !== k).map(([, h]) => h(G[2][0], G[2][2])).filter(v => Number.isInteger(v) && v >= 0 && v !== ans);
    if (RU.some((r, i) => i !== k && G.slice(0, 2).every(([a, b, c]) => r[1](a, c) === b))) return null;   // only one rule may fit both examples
    return opt4(R, `${G.map(([a, b, c], i) => `${a} (${i === 2 ? '?' : b}) ${c}`).join('  ')}`, `${ans}`, [...others, ans + 1, ans + 10].map(String),
      [`नियम: ${nm}`, ...G.slice(0, 2).map(([a, b, c]) => `${a}, ${c} → ${b} ✓`), `तिसरा गट: ${G[2][0]}, ${G[2][2]} → ${ans}`]);
  });

  X('n8q_letArith', 'अक्षर-अंक गुणाकार (AP × DP = BBB)', 2, {
    idea: 'BBB = B × 111 = B × 3 × 37. म्हणून दोन दोन-अंकी संख्यांपैकी एक 37 किंवा 74 (37 × 2) असते; दुसरी उरलेल्या गुणकांतून मिळते. दोन्ही संख्यांचे एकक अंक सारखे (P) हे तपासा.',
    easy: 'एकक अंकाची युक्ती: P × P चा एकक अंक = B. 37 घेतली की P = 7, 7 × 7 = 49 → B = 9, आणि 999 ÷ 37 = 27. लक्षात ठेवा: 27 × 37 = 999.',
    trap: 'वेगवेगळ्या अक्षरांना वेगवेगळे अंक — दोन अक्षरांना एकच अंक देऊ नका.',
    tip: 'उत्तर मिळाल्यावर पूर्ण गुणाकार करून BBB येतो का तपासा.' }, R => {
    const S = []; for (let b = 1; b <= 9; b++) for (let x = 10; x <= 99; x++) { const n = 111 * b; if (n % x) continue; const y = n / x; if (y < 10 || y > 99 || x % 10 !== y % 10 || x >= y) continue;
      const A = Math.floor(x / 10), D = Math.floor(y / 10), P = x % 10; if (new Set([A, D, P, b]).size === 4) S.push([A, D, P, b]); }
    // AP व DP ही 27 व 37 — कोणती कोणती हे कोडे ठरवत नाही; म्हणून A / D विचारताना दुसरा अंक (2 किंवा 3) पर्यायांत कधीच नसतो — पेपरसारखे (2021-22: A चे पर्याय 3, 4, 5, 6)
    let [A, D, P, B] = R.pick(S); if (R.pick([0, 1])) [A, D] = [D, A];
    const ask = R.pick(['P', 'A', 'D', 'B', 'sum']), val = { P, A, D, B, sum: 10 * A + P + 10 * D + P }[ask], nm = { P: 'P', A: 'A', D: 'D', B: 'B', sum: 'AP + DP' }[ask], other = ask === 'A' ? D : ask === 'D' ? A : -1;
    const W = ask === 'sum' ? [val + 10, val - 10, val + 1, 10 * A + 10 * D + P, 111 * B / 37] : [val + 1, val + 2, val + 3, val - 1, val - 2, P === val ? 4 : P, B === val ? 6 : B];
    const how = { P: 'पर्यायांवरून: एक संख्या 37 असलीच पाहिजे, म्हणून P = 7 — पर्यायांत 7 शोधा', B: 'पर्यायांवरून: P = 7 → 7 × 7 = 49 चा एकक अंक 9, म्हणून B = 9', sum: 'पर्यायांवरून: 27 + 37 = 64 — पर्यायांत 64 शोधा',
      A: `पर्यायांवरून: AP व DP म्हणजे 27 व 37, म्हणून A हा 2 किंवा 3; पर्यायांत ${val} च आहे (${other} नाही), म्हणून A = ${val}`, D: `पर्यायांवरून: AP व DP म्हणजे 27 व 37, म्हणून D हा 2 किंवा 3; पर्यायांत ${val} च आहे (${other} नाही), म्हणून D = ${val}` }[ask];
    return opt4(R, `प्रत्येक अक्षर 0 ते 9 पैकी वेगळा अंक दाखवते. जर AP × DP = BBB असेल, तर ${nm} ची किंमत किती?`, `${val}`, W.filter(v => v >= 0 && v !== val && v !== other && (ask === 'sum' || v <= 9)).map(String),
      ['BBB = B × 111 आणि 111 = 3 × 37, म्हणून BBB = B × 3 × 37', '37 मूळ संख्या — म्हणून दोनपैकी एक संख्या 37 किंवा 74 (37 × 2) असलीच पाहिजे (37 × 3 = 111 तीन-अंकी होते)',
        '74 घेतली तर P = 4; दुसरी संख्या = 3B ÷ 2 ही 3, 6, 9, 12 यांपैकी — दोन-अंकी व 4 ने संपणारी नाही ✗', 'म्हणून एक संख्या 37, P = 7; दुसरी संख्या = 3 × B आणि ती 7 ने संपली पाहिजे → 3 × 9 = 27, म्हणून B = 9',
        `तपासणी: P × P = 7 × 7 = 49 — एकक अंक 9 = B ✓; ${10 * A + P} × ${10 * D + P} = ${111 * B} ✓`, `म्हणून A = ${A}, D = ${D}, P = ${P}, B = ${B}`, ask === 'sum' ? `AP + DP = ${10 * A + P} + ${10 * D + P} = ${val}` : `${nm} = ${val}`, how]);
  });

  /* अक्षर / अंक मनोरा: ओळ n मध्ये n अक्षरे, ओळी आळीपाळीने डावीकडून व उजवीकडून लिहिलेल्या (पेपरसारखा); एका आकाराची अक्षरे → तोच आकार दुसरीकडे */
  X('n8q_pyr', 'अक्षर / अंक मनोरा (आकृती)', 4, {
    idea: 'मनोऱ्यात एका ठिकाणची अक्षरे ज्या आकारात (आडवी ओळ, खाली उतरती रेषा, त्रिकोण) घेतली, तोच आकार व तोच वाचण्याचा क्रम दुसऱ्या दिलेल्या अक्षरापासून लावा.',
    easy: 'पहिल्या जोडीतील पहिले अक्षर कुठे आहे व दुसरे कोणत्या दिशेला — ओळीत पुढे, खालच्या ओळीत की वरच्या — एवढे बोटाने दाखवा.',
    trap: 'ओळी आळीपाळीने उलट्या लिहिलेल्या असतात; अक्षरमालेचा क्रम नव्हे, मनोऱ्यातील जागा महत्त्वाची.',
    tip: 'उत्तर निवडल्यावर त्याच आकारात ते मनोऱ्यात खरेच आहे का, एकदा बोट फिरवून तपासा.' }, R => {
    const N = 7, dig = R.pick([0, 0, 1]), start = R.ri(0, 25), rows = []; let t = start;
    for (let r = 1; r <= N; r++) { const row = []; for (let c = 0; c < r; c++) row.push(dig ? String((t++) % 10) : AZ[(t++) % 26].toLowerCase()); rows.push(r % 2 ? row : row.reverse()); }
    const SH = [['ओळीत डावीकडून उजवीकडे 3 अक्षरे', [[0, 0], [0, 1], [0, 2]]], ['खाली-डावीकडे तिरप्या 3 जागा', [[0, 0], [1, 0], [2, 0]]], ['खाली-उजवीकडे तिरप्या 3 जागा', [[0, 0], [1, 1], [2, 2]]], ['त्रिकोण: एक वर, दोन खाली', [[0, 0], [1, 0], [1, 1]]]];
    const [snm, sh0] = R.pick(SH), ok = (r, c) => sh0.every(([dr, dc]) => r + dr < N && c + dc >= 0 && c + dc <= r + dr), at = (r, c) => sh0.map(([dr, dc]) => rows[r + dr][c + dc]).join('');
    const spots = []; for (let r = 0; r < N; r++) for (let c = 0; c <= r; c++) if (ok(r, c)) spots.push([r, c]);
    if (spots.length < 4) return null; const [p1, p2] = R.shuffle(spots).slice(0, 2); if (at(...p1) === at(...p2)) return null;
    const ans = at(...p2), wr = [ans.split('').reverse().join(''), ...R.shuffle(spots).filter(s => at(...s) !== ans).slice(0, 2).map(s => at(...s)), rows[p2[0]].slice(0, 3).join('')].filter(w => w !== ans);
    const W2 = 26, base = (hl, col) => svg(N * W2 + 20, N * 24 + 12, rows.map((row, r) => row.map((ch, c) => { const x = 10 + (N - 1 - r) * W2 / 2 + c * W2 + W2 / 2, y = 22 + r * 24, on = hl && hl.some(([rr, cc]) => rr === r && cc === c);
      return (on ? `<circle cx="${x}" cy="${y - 5}" r="11" fill="${col}"/>` : '') + tx(x, y, ch, on ? 'font-weight="700"' : ''); }).join('')).join(''));
    const cells = p => sh0.map(([dr, dc]) => [p[0] + dr, p[1] + dc]);
    const fig = base(cells(p1), '#e5e7eb'), sfig = base([...cells(p1), ...cells(p2)], '#fde7cf');
    return withFig(opt4(R, `आकृतीतील ${dig ? 'अंकांच्या' : 'अक्षरांच्या'} मनोऱ्याचे निरीक्षण करा. ${at(...p1)} : ? — ${at(...p1)} ज्या आकारात आहे त्याच आकारात ${rows[p2[0]][p2[1]]} पासून सुरू होणारा गट कोणता?`, ans, wr,
      [`${at(...p1)}: ${snm} (आकृतीत राखाडी)`, `${rows[p2[0]][p2[1]]} पासून तोच आकार व तोच क्रम: ${ans}`]), fig, sfig);
  });

  X('n8q_oddNum', 'विसंगत संख्या (भाग जाणे, मूळ, वर्ग, घन, a व a³)', 4, {
    idea: 'तीन संख्यांत एकच गुणधर्म असतो: एकाच संख्येने भाग जाणे (7, 9, 17 …), मूळ संख्या, पूर्ण वर्ग / घन, किंवा n व n³ (2 | 8, 4 | 64) सारखी जोड. तो गुणधर्म नसलेली संख्या विसंगत.',
    easy: '9 ने भाग: अंकांची बेरीज 9 ने भाग जाते का पाहा. मूळ संख्या तपासताना √ पर्यंतच्या मूळ संख्यांनी भागून पाहा (133 = 7 × 19).',
    trap: 'विषम / सम एवढ्यावर थांबू नका — पेपरमध्ये बहुधा भाजक, वर्ग-घन किंवा अंकांतील नाते असते.',
    tip: 'चारही संख्यांचे अवयव पाडले की नियम बहुधा लगेच दिसतो.' }, R => {
    const isP = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
    const sm = n => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return d; return n; };
    const t = R.pick(['div', 'div', 'prime', 'sq', 'cube', 'acube']);
    if (t === 'div') { const k = R.pick([7, 9, 11, 13, 17]), good = R.shuffle([...Array(60)].map((_, i) => k * (i + 8)).filter(v => v < 1000)).slice(0, 3);
      let bad; do bad = R.ri(100, 999); while (bad % k === 0 || good.includes(bad));
      return opt4(R, 'खालीलपैकी विसंगत संख्या कोणती?', `${bad}`, good.map(String), [`${good.join(', ')} — प्रत्येकीला ${k} ने पूर्ण भाग जातो (${good.map(g => `${g} = ${k} × ${g / k}`).join(', ')})`, `${bad} ÷ ${k} → बाकी ${bad % k}, म्हणून ${bad} विसंगत`]); }
    if (t === 'prime') { const P = R.shuffle([101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199]), B = R.pick([119, 133, 143, 161, 187, 169, 121, 209, 221, 247]);
      const three = P.slice(0, 3), odd = R.pick([1, 0]);   // odd = एकच मूळ संख्या (बाकी संयुक्त) की एकच संयुक्त
      if (odd) return opt4(R, 'खालीलपैकी विसंगत संख्या कोणती?', `${B}`, three.map(String), [`${three.join(', ')} — मूळ संख्या (1 व स्वतः शिवाय भाजक नाही)`, `${B} = ${sm(B)} × ${B / sm(B)}, म्हणून संयुक्त — विसंगत`]);
      const C = R.shuffle([119, 133, 143, 161, 187, 169, 121, 209, 221, 247]).slice(0, 3), p = P[3];
      return opt4(R, 'खालीलपैकी विसंगत संख्या कोणती?', `${p}`, C.map(String), [`${C.map(c => `${c} = ${sm(c)} × ${c / sm(c)}`).join(', ')} — संयुक्त संख्या`, `${p} ला 1 व ${p} शिवाय भाजक नाही — मूळ संख्या, म्हणून विसंगत`]); }
    if (t === 'sq' || t === 'cube') { const e = t === 'sq' ? 2 : 3, base = R.shuffle(e === 2 ? [13, 14, 15, 16, 17, 18, 19, 21, 23, 24, 25, 27] : [4, 5, 6, 7, 8, 9, 11, 12]).slice(0, 3), good = base.map(b => b ** e), n = R.pick(base) ** e + R.pick([1, -1, 2]);
      return opt4(R, 'खालीलपैकी विसंगत संख्या कोणती?', `${n}`, good.map(String), [`${good.map((g, i) => `${g} = ${base[i]}${e === 2 ? '²' : '³'}`).join(', ')} — पूर्ण ${e === 2 ? 'वर्ग' : 'घन'}`, `${n} पूर्ण ${e === 2 ? 'वर्ग' : 'घन'} नाही, म्हणून विसंगत`]); }
    const ns = R.shuffle([2, 3, 4, 5, 6, 7, 9]).slice(0, 4), good = ns.slice(0, 3).map(a => `${a}${a ** 3}`), m = ns[3], bad = `${m}${m * m}`;
    return opt4(R, 'खालीलपैकी विसंगत संख्या कोणती?', bad, good, [`${good.map((g, i) => `${g} = ${ns[i]} | ${ns[i] ** 3} (${ns[i]} व त्याचा घन)`).join(', ')}`, `${bad} = ${m} | ${m * m} — इथे ${m} चा वर्ग आहे, घन नाही, म्हणून विसंगत`]);
  });

  X('n8q_cube3', 'तीन रंगांनी रंगवलेला घन (समोरासमोरची पृष्ठे एकाच रंगाची)', 3, {
    idea: 'n × n × n घनाची समोरासमोरची पृष्ठे एकाच रंगाची म्हणजे प्रत्येक रंग दोन समोरासमोरच्या पृष्ठांवर. कोपरे (8) — तीन रंग, कडांवरचे मधले (12 कडा × (n − 2)) — दोन रंग, पृष्ठांच्या मधले (6 × (n − 2)²) — एक रंग, आतले (n − 2)³ — रंग नाही.',
    easy: 'एका कडेवर दोन वेगळे रंग मिळतात; रंगांची प्रत्येक जोडी 4 कडांवर येते — म्हणून "फक्त हे दोन रंग" = 4 × (n − 2).',
    trap: 'एकाच रंगाची दोन पृष्ठे समोरासमोर असल्याने ती कधीच शेजारी नसतात — "दोन पृष्ठांवर लाल" असा घन 0. "दोन्ही रंग असलेले" विचारले तर कोपरेही (8) मोजा.',
    tip: 'तपासणी: 8 + 12(n − 2) + 6(n − 2)² + (n − 2)³ = n³.' }, R => {
    const n = R.pick([3, 4, 4, 5]), m = n - 2, C = R.shuffle(['लाल', 'निळा', 'पिवळा']), t = R.pick(['none', 'only2', 'both2', 'two', 'one1', 'any', 'max3', 'atleast2']);
    const Q = {
      none: [`एकही पृष्ठ रंगीत नाही असे घन किती?`, m ** 3, [`आतले घन = (n − 2)³ = ${m}³ = ${m ** 3}`]],
      only2: [`फक्त ${C[0]} व ${C[1]} हे दोनच रंग असलेले घन किती?`, 4 * m, [`${C[0]} व ${C[1]} पृष्ठे 4 कडांवर मिळतात`, `प्रत्येक कडेवर कोपरे सोडून ${m} घन`, `4 × ${m} = ${4 * m}`]],
      both2: [`${C[0]} व ${C[1]} हे दोन्ही रंग असलेले घन किती? (तिसरा रंग असला तरी चालेल)`, 4 * m + 8, [`कडांवरचे मधले: 4 × ${m} = ${4 * m}`, 'आठही कोपऱ्यांवर तीनही रंग — त्यांतही दोन्ही रंग आहेत: 8', `${4 * m} + 8 = ${4 * m + 8}`]],
      two: [`दोन पृष्ठांवर ${C[0]} रंग असलेले घन किती?`, 0, [`${C[0]} रंगाची दोन पृष्ठे समोरासमोर — ती कधीच एकमेकांना लागून नसतात`, 'म्हणून एकाच घनाला दोन लाल / निळी / पिवळी पृष्ठे शक्य नाहीत: 0']],
      one1: [`फक्त ${C[0]} रंगाचे एकच पृष्ठ (बाकी पृष्ठे रंगहीन) असलेले घन किती?`, 2 * m * m, [`${C[0]} रंगाची 2 पृष्ठे; प्रत्येकाच्या मधल्या भागात ${m} × ${m} = ${m * m} घन`, `2 × ${m * m} = ${2 * m * m}`]],
      any: [`${C[0]} रंग (निदान एका पृष्ठावर) असलेले घन किती?`, 2 * n * n, [`${C[0]} रंगाची 2 समोरासमोरची पृष्ठे, प्रत्येकावर ${n} × ${n} = ${n * n} घन`, `दोन्ही पृष्ठे वेगळी (एकही घन दोन्हींत नाही): 2 × ${n * n} = ${2 * n * n}`]],
      max3: [`जास्तीत जास्त 3 पृष्ठे रंगीत असलेले घन किती?`, n ** 3, ['कोणत्याही घनाला 3 पेक्षा जास्त पृष्ठे रंगीत होत नाहीत (कोपऱ्यालाही 3)', `म्हणून सर्वच घन: ${n}³ = ${n ** 3}`]],
      atleast2: [`निदान दोन पृष्ठे रंगीत असलेले घन किती?`, 12 * m + 8, [`दोन पृष्ठे रंगीत: 12 कडा × ${m} = ${12 * m}`, 'तीन पृष्ठे रंगीत: 8 कोपरे', `${12 * m} + 8 = ${12 * m + 8}`]] }[t];
    const [q, a, steps] = Q, W = [m ** 3, 4 * m, 4 * m + 8, 8, 6 * m * m, 12 * m, 2 * m * m, 2 * n * n, n * n, n ** 3, 12 * m + 8, 24].filter(v => v !== a);
    const PICK = { none: () => false, two: () => false, max3: () => true, atleast2: c => c.size >= 2, only2: c => c.size === 2 && c.has(C[0]) && c.has(C[1]), both2: c => c.has(C[0]) && c.has(C[1]), one1: c => c.size === 1 && c.has(C[0]), any: c => c.has(C[0]) }[t];
    const NOTE = { none: `आतले घन दिसत नाहीत: (n − 2)³ = ${m ** 3}`, two: 'एकाच रंगाची पृष्ठे समोरासमोर — शेजारी कधीच नाहीत', max3: 'सर्व घन मोजायचे', atleast2: 'रंगवलेले = कडा व कोपरे (दिसणारी बाजू)', only2: `रंगवलेले = फक्त ${C[0]} + ${C[1]} (दिसणारी बाजू)`, both2: `रंगवलेले = ${C[0]} व ${C[1]} दोन्ही (कोपऱ्यांसह)`, one1: `रंगवलेले = फक्त ${C[0]} (मधले)`, any: `रंगवलेले = ${C[0]} असलेले सर्व` }[t];
    const s = 22, f = (k, col) => col, top = (x0, y0) => { let b = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = x0 + j * s + i * s * 0.5, y = y0 - i * s * 0.5;
      b += `<polygon points="${x},${y} ${x + s},${y} ${x + s * 1.5},${y - s * 0.5} ${x + s * 0.5},${y - s * 0.5}" fill="#fde68a" stroke="#222" stroke-width="1"/>`; } return b; };
    const X0 = 20, Y0 = 30 + n * s * 0.5, front = Array.from({ length: n * n }, (_, k) => `<rect x="${X0 + (k % n) * s}" y="${Y0 + Math.floor(k / n) * s}" width="${s}" height="${s}" fill="#fca5a5" stroke="#222" stroke-width="1"/>`).join('');
    const side = Array.from({ length: n * n }, (_, k) => { const i = k % n, j = Math.floor(k / n), x = X0 + n * s + i * s * 0.5, y = Y0 + j * s - i * s * 0.5;
      return `<polygon points="${x},${y} ${x + s * 0.5},${y - s * 0.5} ${x + s * 0.5},${y + s * 0.5} ${x},${y + s}" fill="#93c5fd" stroke="#222" stroke-width="1"/>`; }).join('');
    const fig = svg(X0 * 2 + n * s * 1.5 + 70, Y0 + n * s + 14, top(X0, Y0) + front + side + tx(X0 + n * s * 1.5 + 40, 30, 'पिवळा', 'font-size="11"') + tx(X0 + n * s / 2, Y0 + n * s + 12, 'लाल', 'font-size="11"') + tx(X0 + n * s * 1.5 + 40, Y0 + n * s / 2, 'निळा', 'font-size="11"'));
    return withFig(opt4(R, `${n} × ${n} × ${n} मापाच्या लाकडी घनाची समोरासमोरची पृष्ठे एकाच रंगाची होतील अशा प्रकारे लाल, निळा व पिवळा रंग दिला. मग त्याचे 1 × 1 × 1 मापाचे ${n ** 3} घन केले. ${q}`, `${a}`, W.map(String), [`लहान घन: n = ${n}, म्हणून n − 2 = ${m}`, ...steps]), fig, FG.cube3(n, PICK, NOTE));
  });

  X('n8q_hex', 'षट्कोनी / गोल टेबलाभोवती बैठक (आकृती)', 3, {
    idea: 'सर्वजण टेबलाच्या केंद्राकडे तोंड करून बसले आहेत. आधी खात्रीची माहिती (विरुद्ध बसलेले, शेजारी) आकृतीत लिहा; केंद्राकडे तोंड असताना एखाद्याचा डावा हात घड्याळाच्या काट्यांच्या दिशेने (वरून पाहता) असतो.',
    easy: 'सहा जागा असतील तर विरुद्ध जागा = तीन जागा पुढे. एकाला वरती बसवा आणि बाकीचे त्याच्याभोवती लावा.',
    trap: 'केंद्राकडे तोंड करून बसलेल्याची डावी बाजू आणि तुमची (कागद पाहणाऱ्याची) डावी बाजू सारखी नसते.',
    tip: 'प्रत्येक माहिती आकृतीत भरल्यावर उरलेली नावे शेवटच्या रिकाम्या जागी जातात — शेवटी सर्व माहिती पुन्हा तपासा.' }, R => {
    const NM = R.shuffle(['फरिदा', 'इशा', 'दीपिका', 'समीरा', 'बबिता', 'अंतरा', 'नेहा', 'पूजा']).slice(0, 6), pos = R.shuffle([0, 1, 2, 3, 4, 5]), at = {}; NM.forEach((x, i) => { at[x] = pos[i]; });
    const who = p => NM.find(x => at[x] === ((p % 6) + 6) % 6);
    const all = []; for (const x of NM) { all.push(['opp', x, who(at[x] + 3)]); all.push(['left', x, who(at[x] + 1)]); all.push(['both', x, who(at[x] + 1), who(at[x] - 1)]); }
    const holds = (c, A) => c[0] === 'opp' ? (A[c[1]] + 3) % 6 === A[c[2]] : c[0] === 'left' ? (A[c[1]] + 1) % 6 === A[c[2]] : new Set([(A[c[1]] + 1) % 6, (A[c[1]] + 5) % 6]).size && [A[c[2]], A[c[3]]].sort().join() === [(A[c[1]] + 1) % 6, (A[c[1]] + 5) % 6].sort().join();
    const perms = []; const rest = NM.slice(1); const pm = (arr, p) => { if (!arr.length) { perms.push(p); return; } arr.forEach((v, i) => pm([...arr.slice(0, i), ...arr.slice(i + 1)], [...p, v])); }; pm(rest, []);
    const sols = cl => perms.map(p => { const A = { [NM[0]]: 0 }; p.forEach((x, i) => { A[x] = i + 1; }); return A; }).filter(A => cl.every(c => holds(c, A)));
    let clues = []; for (const c of R.shuffle(all)) { if (sols(clues).length === 1) break; if (sols([...clues, c]).length < sols(clues).length) clues.push(c); }
    if (sols(clues).length !== 1 || clues.length > 5) return null;
    const txt = c => c[0] === 'opp' ? `${c[1]} व ${c[2]} समोरासमोर (विरुद्ध) बसल्या आहेत` : c[0] === 'left' ? `${c[1]}च्या डाव्या हाताला ${c[2]} आहे` : `${c[1]}च्या एका बाजूला ${c[2]} व दुसऱ्या बाजूला ${c[3]} आहे`;
    const t = R.pick(['opp', 'swapOpp', 'swap2']), x = R.pick(NM);
    let q, a, st, fin = at;   // fin = the seating the answer figure shows (after the swap, if any)
    if (t === 'opp') { a = who(at[x] + 3); q = `${x}च्या विरुद्ध बाजूस कोण बसली आहे?`; st = [`विरुद्ध जागा = तीन जागा पुढे: ${x}च्या विरुद्ध ${a}`]; }
    else if (t === 'swapOpp') {   // everyone moves three places: the ring turns half-way, neighbours stay neighbours
      const B = {}; NM.forEach(z => { B[z] = (at[z] + 3) % 6; }); const y2 = NM.find(z => B[z] === (B[x] + 2) % 6), mid = NM.find(z => B[z] === (B[x] + 1) % 6); a = mid; fin = B;
      q = `प्रत्येकीने आपल्या विरुद्ध बसलेल्या व्यक्तीशी जागा बदलली, तर ${x} व ${y2} यांच्या मध्ये कोण असेल?`; st = ['प्रत्येकजण तीन जागा पुढे सरकते — म्हणजे संपूर्ण वर्तुळ अर्धे फिरते; शेजारी तेच राहतात', `मूळ बैठकीत ${x} व ${y2} यांच्या मध्ये ${a} होती, म्हणून आताही ${a}`]; }
    else { const [p1, p2] = R.shuffle(NM).slice(0, 2), B = { ...at }; [B[p1], B[p2]] = [at[p2], at[p1]]; fin = B; const s0 = R.pick([0, 1, 2, 3, 4, 5]), L = NM.find(z => B[z] === s0), Rr = NM.find(z => B[z] === (s0 + 2) % 6); a = NM.find(z => B[z] === (s0 + 1) % 6);
      q = `मूळ बैठकीत फक्त ${p1} व ${p2} यांनी परस्परांच्या जागा बदलल्या, तर ${L} व ${Rr} यांच्या मध्ये कोण असेल?`; st = [`${p1} ही ${p2}च्या जागी व ${p2} ही ${p1}च्या जागी गेली; बाकी सगळे तसेच`, `${L} व ${Rr} यांच्या मधल्या जागी आता ${a}`]; }
    const W = NM.filter(z => z !== a);
    const ang = k => -Math.PI / 2 + k * Math.PI / 3, P6 = [0, 1, 2, 3, 4, 5].map(k => [150 + 70 * Math.cos(ang(k)), 110 + 70 * Math.sin(ang(k))]);
    const sfig = svg(300, 220, `<polygon points="${P6.map(p => p.map(r1).join(',')).join(' ')}" fill="#fff7ef" ${INK}/>` + NM.map(z => { const k = fin[z], x0 = 150 + 98 * Math.cos(ang(k)), y0 = 114 + 96 * Math.sin(ang(k)); return tx(x0, y0, z, `font-size="12" ${z === a ? HL : ''}`); }).join('') + tx(150, 114, 'केंद्राकडे तोंड', 'font-size="10" fill="#666"'));
    return withFig(opt4(R, `${NM.join(', ')} या सहाजणी षट्कोनी टेबलाभोवती प्रत्येक कोपऱ्यावर केंद्राकडे तोंड करून बसल्या आहेत. ${clues.map(txt).join('. ')}. ${q}`, a, W,
      ['सर्व माहितीवरून बैठक (उत्तराच्या आकृतीत, वरून पाहता घड्याळाच्या दिशेने डावी बाजू):', ...clues.map(c => `${txt(c)} ✓`), ...st]), '', sfig);
  });

  X('n8q_table', 'माहिती-तक्त्याचे कोडे (कोणाला कोणत्या विषयात)', 3, {
    idea: 'नावे ओळीत व विषय स्तंभात असा तक्ता काढा; प्रत्येक माहितीनुसार ✓ किंवा ✗ भरा. "बाकी सर्वांना", "फक्त दोघांना" अशी माहिती शेवटी भरा.',
    easy: 'प्रश्न वाचताना तक्त्यातील फक्त ती ओळ किंवा तो स्तंभ पाहा — पूर्ण कोडे पुन्हा वाचण्याची गरज नाही.',
    trap: '"मिळाली नाही" विचारले असेल तर ✗ असलेले नाव निवडा; दोन विषय विचारले असतील तर दोन्ही स्तंभांत ✓ हवे.',
    tip: 'तक्ता भरल्यावर प्रत्येक विषयातील ✓ ची संख्या माहितीशी जुळते का तपासा.' }, R => {
    const P = R.shuffle(['राज', 'संगीता', 'अलका', 'वैभव', 'प्रसाद', 'निशा', 'विजय']).slice(0, 5), S2 = R.shuffle(['गणित', 'इतिहास', 'विज्ञान', 'इंग्रजी', 'भूगोल']).slice(0, 4);
    const T = S2.map(() => { let r; do r = P.map(() => R.pick([0, 1])); while (r.every(Boolean) || !r.some(Boolean)); return r; });
    const has = (si, pi) => T[si][pi], list = si => P.filter((_, pi) => has(si, pi)), not = si => P.filter((_, pi) => !has(si, pi));
    const info = S2.map((s, si) => (not(si).length === 1 ? `${not(si)[0]} सोडून सर्वांना ${s} विषयात प्रथम श्रेणी मिळाली` : `${list(si).length === 1 ? list(si)[0] + 'ला' : list(si).join(', ') + ' यांना'} ${s} विषयात प्रथम श्रेणी मिळाली`));
    const t = R.pick(['no', 'count', 'both']); let q, a, W, st;
    if (t === 'no') { const si = R.ri(0, 3); if (not(si).length !== 1) return null; a = not(si)[0]; q = `${S2[si]} विषयात प्रथम श्रेणी कोणाला मिळाली नाही?`; W = list(si); st = [`${S2[si]} स्तंभात ✗ फक्त ${a} समोर`]; }
    else if (t === 'count') { const pi = R.ri(0, 4), c = S2.filter((_, si) => has(si, pi)).length; a = `${c}`; q = `${P[pi]}ला किती विषयांत प्रथम श्रेणी मिळाली?`; W = [c + 1, c - 1, c + 2, 4 - c].filter(v => v >= 0 && v !== c && v <= 4).map(String);
      st = [`${P[pi]}ची ओळ: ${S2.map((s, si) => `${s} ${has(si, pi) ? '✓' : '✗'}`).join(', ')}`, `✓ = ${c}`]; }
    else { const [s1, s2] = R.shuffle([0, 1, 2, 3]).slice(0, 2), bothP = P.filter((_, pi) => has(s1, pi) && has(s2, pi)); if (bothP.length !== 2) return null; a = bothP.join(' व ');
      const pairs = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) pairs.push(`${P[i]} व ${P[j]}`); W = R.shuffle(pairs.filter(x => x !== a && x !== bothP.slice().reverse().join(' व ')));
      q = `${S2[s1]} व ${S2[s2]} या दोन्ही विषयांत प्रथम श्रेणी कोणाला मिळाली?`; st = [`${S2[s1]}: ${list(s1).join(', ')}`, `${S2[s2]}: ${list(s2).join(', ')}`, `दोन्ही यादींत असलेले: ${a}`]; }
    return opt4(R, `${P.join(', ')} यांचा निकाल: ${info.join('. ')}. ${q}`, a, W, ['तक्ता: ' + P.map((p, pi) => `${p} — ${S2.filter((_, si) => has(si, pi)).join(', ') || 'एकही नाही'}`).join('; '), ...st]);
  });

  const tc = (...topics) => topics.flatMap(t => TC_FORMS.map(f => `tc_${t}_${f}`)).join(' ');

  // [id, मराठी name, English name, paper share %, reuse kinds]   (bank kind added from nmmsData.js)
  const SCI = [
    ['n8s_class', 'सजीव सृष्टी व सूक्ष्मजीवांचे वर्गीकरण', 'Living World and Classification of Microbes', 2.2, tc('sc_life')],
    ['n8s_health', 'आरोग्य व रोग', 'Health and Diseases', 2.2, tc('sc_body')],
    ['n8s_force', 'बल व दाब', 'Force and Pressure', 2.2, `${tc('sc_force')} g2_press n8x_press`],
    ['n8s_elec', 'धाराविद्युत आणि चुंबकत्व', 'Current Electricity and Magnetism', 2.2, `${tc('sc_elec')} g2_ohm n8x_elec`],
    ['n8s_atom', 'अणूचे अंतरंग', 'Inside the Atom', 2.2, `${tc('sc_matter')} g2_atom n8x_atom`],
    ['n8s_comp', 'द्रव्याचे संघटन', 'Composition of Matter', 2.0, `${tc('sc_matter')} g2_mole`],
    ['n8s_metal', 'धातू-अधातू', 'Metals and Nonmetals', 2.2, `${tc('sc_matter', 'sc_chem')} n8x_gold`],
    ['n8s_poll', 'प्रदूषण', 'Pollution', 2.2, tc('sc_eco')],
    ['n8s_disaster', 'आपत्ती व्यवस्थापन', 'Disaster Management', 1.6, tc('sc_eco')],
    ['n8s_cell', 'पेशी व पेशीअंगके', 'Cell and Cell Organelles', 2.2, tc('sc_cell')],
    ['n8s_body', 'मानवी शरीर व इंद्रिय संस्था', 'Human Body and Organ System', 2.2, tc('sc_body')],
    ['n8s_acid', 'आम्ल, आम्लारी ओळख', 'Introduction to Acid and Base', 2.0, tc('sc_chem')],
    ['n8s_chem', 'रासायनिक बदल व रासायनिक बंध', 'Chemical Change and Chemical Bond', 2.0, tc('sc_chem', 'sc_matter')],
    ['n8s_heat', 'उष्णतेचे मापन व परिणाम', 'Measurement and Effects of Heat', 2.2, `${tc('sc_heat')} g2_temp n8x_temp n8x_heat n8x_expand`],
    ['n8s_sound', 'ध्वनी', 'Sound', 2.2, `${tc('sc_heat')} n8x_sound`],
    ['n8s_reflect', 'प्रकाशाचे परावर्तन', 'Reflection of Light', 2.2, `${tc('sc_heat')} g2_reflect n8x_reflect`],
    ['n8s_manmade', 'मानवनिर्मित पदार्थ', 'Man-made Materials', 2.0, tc('sc_chem')],
    ['n8s_eco', 'परिसंस्था', 'Ecosystems', 2.0, tc('sc_eco')],
    ['n8s_stars', 'ताऱ्यांची जीवनयात्रा', 'Life Cycle of Stars', 1.8, tc('sc_eco')],
    ['n8s7_life', '7वी: सजीव, वनस्पती, पोषण व पेशी', 'Living World, Nutrition, Cell and Digestion (Std 7)', 1.4, tc('sc_life', 'sc_cell')],
    ['n8s7_phy', '7वी: मापन, गती, विद्युत, उष्णता, प्रकाश व ध्वनी', 'Measurement, Motion, Heat, Light, Sound and Magnets (Std 7)', 1.4, `${tc('sc_force', 'sc_heat', 'sc_elec')} n8x_temp n8x_elec n8x_reflect`],
    ['n8s7_chem', '7वी: पदार्थ, बदल, मिश्रणे व संसाधने', 'Changes, Elements, Mixtures and Natural Resources (Std 7)', 1.2, tc('sc_chem', 'sc_matter')],
    ['n8s7_space', '7वी: आपत्ती व तारकांची दुनिया', 'Disaster Management and the World of Stars (Std 7)', 0.6, tc('sc_eco')],
  ];
  const HIS = [
    ['n8h_sources', 'इतिहासाची साधने', 'Sources of History', 0.8, tc('hi_mod')],
    ['n8h_europe', 'युरोप आणि भारत', 'Europe and India', 1.0, tc('hi_world', 'hi_mod')],
    ['n8h_british', 'ब्रिटिश सत्तेचे परिणाम', 'Effects of British Rule', 1.0, tc('hi_mod')],
    ['n8h_1857', '१८५७ चा स्वातंत्र्यलढा', 'The Freedom Struggle of 1857', 1.0, tc('hi_mod')],
    ['n8h_reform', 'सामाजिक व धार्मिक प्रबोधन', 'Social and Religious Reforms', 1.2, tc('hi_mod', 'hi_mah')],
    ['n8h_start', 'स्वातंत्र्य चळवळीच्या युगास प्रारंभ', 'Beginning of Freedom Movement', 1.2, tc('hi_mod')],
    ['n8h_noncoop', 'असहकार चळवळ', 'Non-co-operation Movement', 1.0, tc('hi_mod')],
    ['n8h_civdis', 'सविनय कायदेभंग चळवळ', 'Civil Disobedience Movement', 1.0, tc('hi_mod')],
    ['n8h_final', 'स्वातंत्र्यलढ्याचे अंतिम पर्व', 'Last Phase of Struggle for Independence', 1.0, tc('hi_mod')],
    ['n8h_armed', 'सशस्त्र क्रांतिकारी चळवळ', 'Armed Revolutionary Movement', 1.0, tc('hi_mod')],
    ['n8h_equal', 'समतेचा लढा', 'Struggle for Equality', 1.0, tc('hi_mod', 'hi_mah')],
    ['n8h_indep', 'स्वातंत्र्यप्राप्ती', 'India gains Independence', 0.8, tc('hi_mod')],
    ['n8h_fulfil', 'स्वातंत्र्यलढ्याची परिपूर्ती', 'Fulfilment of the Struggle for Independence', 0.8, tc('hi_mod')],
    ['n8h_mah', 'महाराष्ट्र राज्याची निर्मिती', 'Formation of the State of Maharashtra', 1.0, tc('hi_mah', 'hi_mod')],
    ['n8c_system', 'संसदीय शासन पद्धतीची ओळख', 'Introduction to the Parliamentary System', 0.8, tc('na_const', 'na_gov')],
    ['n8c_parl', 'भारताची संसद', 'The Indian Parliament', 0.9, tc('na_gov', 'na_const')],
    ['n8c_exec', 'केंद्रीय कार्यकारी मंडळ', 'The Union Executive', 0.8, tc('na_gov')],
    ['n8c_court', 'भारतीय न्यायव्यवस्था', 'The Indian Judicial System', 0.9, tc('na_gov')],
    ['n8c_state', 'राज्यशासन', 'The State Government', 0.8, tc('na_gov', 'na_local')],
    ['n8c_bureau', 'नोकरशाही', 'Bureaucracy', 0.8, tc('na_gov')],
    ['n8h7_a', '7वी: इतिहासाची साधने ते शिवपूर्वकालीन महाराष्ट्र', 'Std 7: Sources, India and Maharashtra before Shivaji Maharaj', 0.6, tc('hi_med')],
    ['n8h7_b', '7वी: स्वराज्यस्थापना ते आदर्श राज्यकर्ता', 'Std 7: Shivaji Maharaj and the Swaraj', 0.8, tc('hi_mar')],
    ['n8h7_c', '7वी: मराठ्यांचा स्वातंत्र्यसंग्राम ते समाजजीवन', 'Std 7: War of Independence, the Peshwas and life of the people', 0.6, tc('hi_mar')],
  ];
  const GEO = [
    ['n8g_time', 'स्थानिक वेळ व प्रमाण वेळ', 'Local Time and Standard Time', 1.6, `${tc('bh_earth')} g2_lonTime g2_lonDay g2_lonFind g2_ist`],
    ['n8g_interior', 'पृथ्वीचे अंतरंग', 'Interior of the Earth', 1.2, tc('bh_land')],
    ['n8g_humid', 'आर्द्रता व ढग', 'Humidity and Clouds', 1.4, `${tc('bh_atm')} n8x_humid`],
    ['n8g_seabed', 'सागरतळरचना', 'Structure of Ocean Floor', 1.2, tc('bh_ocean')],
    ['n8g_current', 'सागरी प्रवाह', 'Ocean Currents', 1.2, tc('bh_ocean')],
    ['n8g_landuse', 'भूमी उपयोजन', 'Land Use', 1.2, `${tc('bh_econ')} n8x_pie`],
    ['n8g_pop', 'लोकसंख्या', 'Population', 1.4, `${tc('bh_econ')} n8x_density n8x_sexratio`],
    ['n8g_industry', 'उद्योग', 'Industries', 1.2, tc('bh_econ')],
    ['n8g_scale', 'नकाशाप्रमाण', 'Map Scale', 0.8, `${tc('bh_map')} n8x_scale`],
    ['n8g_field', 'क्षेत्रभेट', 'Field Trip', 0.6, tc('bh_map')],
    ['n8g7_a', '7वी: ऋतुनिर्मिती, सूर्य-चंद्र-पृथ्वी व भरती-ओहोटी', 'Std 7: Seasons, the Sun-Moon-Earth and Tides', 0.8, `${tc('bh_earth', 'bh_ocean')} n8x_tide`],
    ['n8g7_b', '7वी: हवेचा दाब, वारे, नैसर्गिक प्रदेश व मृदा', 'Std 7: Air Pressure, Winds, Natural Regions and Soils', 1.0, tc('bh_atm', 'bh_world')],
    ['n8g7_c', '7वी: कृषी, मानवी वसती व समोच्च रेषा', 'Std 7: Agriculture, Human Settlements and Contour Maps', 0.6, tc('bh_econ', 'bh_map')],
  ];
  const MATH = [
    ['n8m_rat', 'परिमेय व अपरिमेय संख्या', 'Rational and Irrational Numbers', 1.4, 'm7intDiff m7recur m7between m7numLine m7greatest m7inverse g2_surd g2_fracMid ga_fracBetween n8m_irr n8m_rec n8m_cmp n8m_term'],
    ['n8m_par', 'समांतर रेषा व छेदिका', 'Parallel Lines and Transversals', 1.0, 'm7parallel ga_parAngle m7angles m7lineStmt n8m_parAng n8m_parZig'],
    ['n8m_ind', 'घातांक व घनमूळ', 'Indices and Cube Root', 1.4, 'm7index m7nested g2_expo g2_cubeFrac g2_powRem ga_sqrt n8m_fracIdx n8m_cbrtDec'],
    ['n8m_alt', 'त्रिकोणाचे शिरोलंब व मध्यगा', 'Altitudes and Medians of a Triangle', 0.8, 'm7triAngle g2_midTri tc_m2_tri_who tc_m2_tri_what tc_m2_tri_stmt n8m_cent n8m_orth'],
    ['n8m_exp', 'विस्तार सूत्रे', 'Expansion Formulae', 1.2, 'm7identity ga_idSimp g2_xinv g2_sqCut n8m_cubeNum n8m_idVal n8m_cubeDiff'],
    ['n8m_fac', 'बैजिक राशींचे अवयव', 'Factorisation of Algebraic Expressions', 1.2, 'm7factor g2_factorK m7perfect n8m_facQuad n8m_facCube n8m_algFrac'],
    ['n8m_var', 'चलन', 'Variation', 1.0, 'g2_inv m7workers unitary ga_days n8m_varK n8m_varType'],
    ['n8m_quad', 'चौकोन रचना व चौकोनाचे प्रकार', 'Quadrilateral: Constructions and Types', 1.2, 'm7quad g2_quadRatio g2_polyAng m7polygon ga_rectDiag tc_m2_quad_who tc_m2_quad_what tc_m2_quad_stmt tc_m2_quad_tf n8m_rhomb n8m_quadAng n8m_quadType'],
    ['n8m_disc', 'सूट व कमिशन', 'Discount and Commission', 1.2, 'm7disc m7comm g2_disc g2_chainSale m7priceSale n8m_disc n8m_comm'],
    ['n8m_poly', 'बहुपदींचा भागाकार', 'Division of Polynomials', 1.0, 'g2_remThm m7polyDeg m7polyAdd m7value n8m_polyDiv'],
    ['n8m_stat', 'सांख्यिकी', 'Statistics', 1.2, 'm7avg m7avgTable g2_avgRep g2_median g2_avgMix m7graph m7pie n8m_mean n8m_pctBar'],
    ['n8m_eq', 'एकचल समीकरणे', 'Equations in one variable', 1.4, 'm7linear ga_eq2 ga_numEq ga_sumDif ga_consec g2_consec3 g2_ageRatio n8m_consec n8m_eqFrac'],
    ['n8m_cong', 'त्रिकोणांची एकरूपता', 'Congruence of triangles', 1.0, 'm7eqTri ga_tri3 m7pyth g2_triSides tc_m2_tri_match tc_m2_tri_all n8m_congTest n8m_congCorr'],
    ['n8m_ci', 'चक्रवाढ व्याज', 'Compound interest', 1.2, 'm7ci g2_ci m7deprec m7si ga_siTot n8m_ciCalc n8m_ciPop'],
    ['n8m_area', 'क्षेत्रफळ', 'Area', 1.4, 'm7sqArea figRect2 m7road g2_trap g2_heronMed m7circle tc_m2_mens_who n8m_ring n8m_trap'],
    ['n8m_vol', 'पृष्ठफळ व घनफळ', 'Surface area and Volume', 1.4, 'm7solid m7tank g2_cyl ga_prism ga_paint m7euler cubePair n8m_euler n8m_vol'],
    ['n8m_circ', 'वर्तुळ - जीवा व कंस', 'Circle: Chord and Arc', 1.0, 'm7cyclic m7inscribed ga_circ g2_cycAng tc_m2_circ_who tc_m2_circ_what tc_m2_circ_stmt n8m_chord n8m_wheel n8m_arc'],
  ];
  const MAT = [
    ['n8i_an', 'सहसंबंध (अक्षर, अंक, शब्द)', 'Analogy (letters, numbers, words)', 7, 'wordAnalogy analogy letterAnalogy r7unitAnalogy r7numAnalogy2 r7letterAnalogy2 r7wordAnalogy2'],
    ['n8i_odd', 'वर्गीकरण — विसंगत पद', 'Classification: the odd one', 8, 'wordOdd odd letterOdd r7numOdd2 r7letterOdd2 r7wordOdd2 n8q_oddNum'],
    ['n8i_ser', 'संख्या व अक्षर मालिका, चुकीचे पद', 'Number and letter series, wrong term', 9, 'wrongAlt seriesDown series wrongTerm letters r7series2 symSeries'],
    ['n8i_code', 'सांकेतिक भाषा', 'Coding and decoding', 7, 'partCode digitCode symTable code numCode naming r7setCode r7symCalc r7sentCode n8q_code4 n8q_codeTab'],
    ['n8i_rhythm', 'अक्षर लय (रिकाम्या जागा)', 'Letter rhythm (fill the gaps)', 4, 'r7rhythm r7rhythm2 r7wordSeries'],
    ['n8i_group', 'गटाशी जुळणारे पद', 'The term that fits the group', 4, 'r7groupLetters groupMatch nestMatch'],
    ['n8i_num', 'संख्यांची कोडी (चौकट, आकृती)', 'Number puzzles (boxes, figures)', 7, 'matrix f:numfig r7mathPuzzle r7triNum n8q_bracket n8q_letArith'],
    ['n8i_dir', 'दिशा, घड्याळ व सावली', 'Directions, shadow and clock', 5, 'direction distance r7sunDir r7headstand poles clockPair r7clock r7clock2'],
    ['n8i_rank', 'रांगेतील क्रमांक व बैठक व्यवस्था', 'Ranking and seating arrangement', 4, 'rank compare compare2 seating r7rankPlus r7gridPuzzle n8q_hex'],
    ['n8i_cal', 'दिनदर्शिका व वय', 'Calendar and age', 3, 'festDay calendar age ageSum r7calYears r7dayLogic r7age2'],
    ['n8i_logic', 'तर्क कोडी, नाती व विधाने', 'Logic, relations, statements and puzzles', 4, 'r7syllog r7syllog2 r7score r7legs r7arrive relation n8q_table'],
    ['n8i_venn', 'वेन आकृती', 'Venn diagrams', 3, 'venn f:vennrel r7shapeVenn'],
    ['n8i_alpha', 'अक्षरमाला व अक्षर मनोरा', 'Alphabet and letter pyramids', 4, 'r7alphaPos r7alphaCalc alphaWord alpha wordPos letterFreq r7dictOrder r7alphaRearr n8q_pyr'],
    ['n8i_cube', 'घन, फासा व रंगवलेला घन', 'Cube, dice and painted cube', 6, 'r7cubePaint r7cubePaint2 cubePair f:cube n8q_cube3'],
    ['n8i_mirror', 'आरसा, पाणी, घडी व कापणी', 'Mirror, water image and paper folding', 7, 'f:mirror f:water f:textmirror f:fold f:cut r7foldOver r7symLetters'],
    ['n8i_fig', 'आकृती मालिका, सहसंबंध, विसंगत व मोजणी', 'Figures: series, relation, odd one, hidden figure and counting', 8, 'f:series f:analogy f:odd f:complete f:embed f:count countPair r7triQuad r7figGroup sameFig'],
  ];

  /* ── J8: the papers' own questions (PYQ), word for word, one kind per lesson `<lesson>_pyq`. Rows (nmmsData pyq, made by
     E:\NMMS PAPERS\Data\pyq\build.cjs): [lesson, src, question (Marathi), options[4] in the paper's order, key 0–3, steps, meta].
     MSCE gives no answer key — the answer is ours (solved and checked), and the explanation says so. Figure questions come in
     only with our own drawn figure (meta.fig / meta.sfig from Data\pyq\figs.cjs) — never as words. ── */
  const PYQ = ND.pyq || [];
  // the same past-paper row in English (null = lives only in Marathi letters)
  const pyqEn = p => { const id = p[0], t = s => enT(id, s), q = t(p[2]), o = p[3].map(t), m = p[6] || {}; if (!ED[id] || [q, ...o].some(x => !x || x === '-')) return null;
    return [id, p[1].replace('प्र.', 'Q.'), q, o, p[4], [`Answer: (${p[4] + 1}) ${o[p[4]]}`, ...p[5].filter(x => !/^उत्तर: \(\d\)/.test(x)).map(t)], { ...m, fig: enFig(id, m.fig), sfig: enFig(id, m.sfig) }]; };
  for (const rows of [MAT, SCI, HIS, GEO, MATH]) for (const row of rows) {
    const id = row[0], list = PYQ.filter(p => p[0] === id); if (!list.length) continue;
    const key = `${id}_pyq`;
    S.T[key] = { name: '⭐ NMMS चा मूळ प्रश्न (PYQ)', gen: R => { const p0 = R.pick(list), p = isEn() ? pyqEn(p0) : p0; if (!p) return null; const o = p[3], k = p[4];
      return { rid: p0[1], q: `⭐ ${p[1]}\n${p[2]}`, fig: (p[6] && p[6].fig) || '', sfig: (p[6] && p[6].sfig) || '', keepOrder: true, options: { A: o[0], B: o[1], C: o[2], D: o[3] }, answer: OPT[k],
        steps: [`${p[1]} — ${LN('उत्तर', 'Answer')}: (${k + 1}) ${o[k]}`, LN('परीक्षा परिषदेची अधिकृत उत्तरसूची उपलब्ध नाही; हे उत्तर आम्ही सोडवून तपासले आहे.', 'The exam council gives no official answer key; we solved and checked this answer ourselves.'), ...p[5].slice(1)] }; } };
    if (ED[id] && S.EN_TYPES) S.EN_TYPES.add(key);
    S.WEIGHT[key] = 2; row[4] = `${row[4]} ${key}`;
  }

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
    qualify: { each: 0, total: 0.40 }, g7: true, figLevel: 7, lateOk: true, semiSubs: ['गणित', 'विज्ञान'],   // MSCE: 40 % of each paper (MAT, SAT); a practice paper is one paper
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
  const FTIP_EN = { what: 'Catch the key word of the question and recall its work or special point; then test every other option by asking "whose is this?".',
    who: 'Decide whom the description fits; recall the real work of each option and three of them drop out by themselves.',
    not: 'Three options belong to one group; the fourth is from another group, and that is the answer.', match: 'Fix the one pair you are sure of first and strike out the options that do not have it.',
    ok: 'One word is changed in each wrong statement (is / is not, more / less); look for that word.', bad: 'The wrong statement has just one word turned round: check "not", "more / less" and the names.',
    two: 'Test each statement on its own; never decide one from the other.', all: 'Find one statement that is surely wrong; every option that has it goes out at once.',
    order: 'Fix the first and the last step; that alone removes two or three options.', ar: 'First test A and R separately; only if both are true ask "does R make A happen?".' };
  const LES_OF = {}; for (const [id, ks] of Object.entries(FACT_KEYS)) for (const k of ks) LES_OF[k] = id; for (const id of Object.keys(BANK)) LES_OF[`n8b_${id.slice(2)}`] = id;
  const TEACH = {};
  // a lesson may give a trick / trap per table (tip(les, trick, trap, cat)) or per form ('st' / 'seq' / 'ar'); the table is found from the right option
  const CAT_MR = {}, CAT_EN = {}, catMap = (les, en) => { const M = en ? CAT_EN : CAT_MR; if (!M[les]) { M[les] = {}; for (const [, cat, l, r] of en ? S.withLang('en', () => relOf(les)) : relOf(les)) for (const x of [l].concat(r)) M[les][x] = cat; } return M[les]; };
  const tipFor = (id, f, q) => { const CAT_OF = { [id]: catMap(id, q.lang === 'en') }, t = TIPS[id] || {}, by = t.by || {}, key = f === 'ok' || f === 'bad' || f === 'two' || f === 'all' ? 'st' : f === 'order' ? 'seq' : f === 'ar' ? 'ar' : null;
    const opt = String((q.options || {})[q.answer] || ''), cat = (CAT_OF[id] || {})[opt] || Object.entries(CAT_OF[id] || {}).find(([x]) => opt.includes(x) || String(q.question || '').includes(x))?.[1];
    return key ? by[key] || t : by[cat] || t; };
  for (const k of Object.keys(LES_OF)) TEACH[k] = q => { const en = q.lang === 'en', id = LES_OF[k], f = k.startsWith('n8b_') ? 'what' : k.split('_').pop(), t = tipFor(id, f, q);
    const r = (String(q.explanation || '').match(/(?:कारण|[Rr]eason):\s*([^\n]+)/) || [])[1] || '';
    return { idea: r ? r.replace(/\s*\(पुस्तक[^)]*\)\s*$/, '').replace(/^([^(]*)\)$/, '$1') : '', steps: undefined, easy: (en ? enT(id, t.trick) : t.trick) || '', trap: (en ? enT(id, t.trap) : t.trap) || '', tip: (en ? FTIP_EN : FTIP)[f] || '' }; };
  for (const [k, t] of Object.entries(XT)) TEACH[k] = (q, en) => { const x = en && XEN[k] ? XEN[k].teach : t; return { idea: x.idea, steps: undefined, easy: x.easy, trap: x.trap, tip: x.tip }; };
  S.N8 = { TEACH, LESSONS, IDS: Object.fromEntries(LESSONS.map(l => [l.name, l.id])), BANK_N: Object.fromEntries(Object.entries(BANK).map(([k, v]) => [k, v.length])), DATA_V: ND.v || '', PYQ_EN: () => PYQ.map(p => pyqEn(p)).filter(Boolean) };
  if (S.EN_TYPES) for (const [k, id] of Object.entries(LES_OF)) if (ED[id]) S.EN_TYPES.add(k);
  // English names of the own kinds (kindNamesEn.js adds them to KIND_NAMES_EN)
  S.N8_KN = {"पाठावरील प्रश्न (तपासलेला संच)":"Questions on the lesson (checked set)",
    "⭐ NMMS चा मूळ प्रश्न (PYQ)":"⭐ Past NMMS question (PYQ)",
    "माहिती ओळखा (थेट)":"Recall the fact (direct)",
    "माहिती ओळखा (उलट)":"Recall the fact (reverse)",
    "न जुळणारे ओळखा":"Find the one that does not fit",
    "विधान I / II":"Statements I / II",
    "योग्य विधाने (अ)–(ड)":"Correct statements (a)–(d)",
    "तापमान: °C, °F व K रूपांतर":"Temperature: °C, °F and K conversion",
    "उष्णता = वस्तुमान × तापमानवाढ (पाणी)":"Heat = mass × rise in temperature (water)",
    "परावर्तन: कोन काढणे":"Reflection: finding angles",
    "दाब, घनता व प्लावक बल":"Pressure, density and buoyant force",
    "अणू: प्रोटॉन, न्यूट्रॉन, संरूपण, संयुजा":"Atom: protons, neutrons, configuration, valency",
    "सोन्याचे कॅरेट व शुद्धता":"Carat and purity of gold",
    "विद्युतघटांची एकसर जोडणी व विद्युतप्रवाह":"Cells in series and electric current",
    "ध्वनीची वारंवारिता":"Frequency of sound",
    "प्रसरण: लांबीतील वाढ":"Expansion: increase in length",
    "लोकसंख्येची घनता":"Density of population",
    "लिंग गुणोत्तर":"Sex ratio",
    "सापेक्ष आर्द्रता":"Relative humidity",
    "नकाशाप्रमाण: शब्द ↔ अंक व अंतर":"Map scale: words ↔ numbers and distance",
    "भूमी उपयोजन: वृत्तालेखाचा कोन":"Land use: angle in a pie chart",
    "भरती-ओहोटीची वेळ (तिथीची युक्ती)":"Time of tides",
    "परिमेय की अपरिमेय ओळखा":"Rational or irrational?",
    "आवर्ती दशांश → p/q":"Recurring decimal → p/q",
    "ऋण परिमेय संख्यांची तुलना":"Comparing negative rational numbers",
    "खंडित की अखंड आवर्ती दशांश":"Terminating or recurring decimal",
    "समांतर रेषा: संगत, व्युत्क्रम, आंतरकोन (आकृती)":"Parallel lines: corresponding, alternate, interior angles (figure)",
    "दोन समांतर रेषांमधील बिंदूचा कोन (Z आकृती)":"Angle at a point between two parallel lines (Z figure)",
    "परिमेय घातांक: a^(m/n) ची किंमत":"Rational index: value of a^(m/n)",
    "दशांश संख्येचे घनमूळ":"Cube root of a decimal",
    "मध्यगा संपातबिंदू: 2 : 1 (आकृती)":"Centroid divides a median 2 : 1 (figure)",
    "शिरोलंबसंपात व मध्यगासंपात कोठे असतात":"Where the orthocentre and centroid lie",
    "(a ± b)³ ने संख्येचा घन":"Cube of a number by (a ± b)³",
    "a + b व ab वरून a² + b², a³ + b³":"a² + b², a³ + b³ from a + b and ab",
    "(a + b)³ ± (a − b)³ सरळरूप":"Simplify (a + b)³ ± (a − b)³",
    "x² + px + q चे अवयव":"Factors of x² + px + q",
    "a³ − b³ व a³ + b³ चे अवयव":"Factors of a³ − b³ and a³ + b³",
    "बैजिक अपूर्णांक संक्षिप्त करा":"Simplify an algebraic fraction",
    "समचलन व व्यस्त चलन: k काढून किंमत":"Direct and inverse variation: find k, then the value",
    "चलनाचा प्रकार ओळखा":"Name the type of variation",
    "समभुज चौकोन: कर्णांवरून बाजू, परिमिती, क्षेत्रफळ (आकृती)":"Rhombus: side, perimeter, area from diagonals (figure)",
    "समांतरभुज चौकोनाचे कोन (x काढा)":"Angles of a parallelogram (find x)",
    "कर्णांच्या गुणधर्मांवरून चौकोनाचा प्रकार":"Name the quadrilateral from its diagonals",
    "सूट: छापील किंमत, विक्री किंमत, सूट %":"Discount: marked price, selling price, discount %",
    "कमिशन (दलाली) व रिबेट":"Commission and rebate",
    "बहुपदीचा भागाकार: भागाकार व बाकी":"Dividing a polynomial: quotient and remainder",
    "सारणीवरून सरासरी (Σfx ÷ Σf)":"Mean from a table (Σfx ÷ Σf)",
    "शतमान स्तंभालेख: भागाची टक्केवारी":"Percentage bar diagram: per cent of a part",
    "क्रमागत सम / विषम संख्यांची बेरीज":"Sum of consecutive even / odd numbers",
    "अपूर्णांक असलेले एकचल समीकरण":"Equation in one variable with fractions",
    "एकरूपतेची कसोटी ओळखा":"Name the test of congruence",
    "एकरूप त्रिकोणांचे संगत भाग":"Corresponding parts of congruent triangles",
    "चक्रवाढ व्याज: रास, व्याज, वर्षे":"Compound interest: amount, interest, years",
    "चक्रवाढ दराने वाढ / घट (लोकसंख्या, घसारा)":"Growth / fall at a compound rate (population, depreciation)",
    "वर्तुळाकार पट्टी / वर्तुळ वजा चौरस (आकृती)":"Circular ring / circle minus square (figure)",
    "समलंब चौकोनाचे क्षेत्रफळ":"Area of a trapezium",
    "ऑयलरचे सूत्र F + V = E + 2":"Euler's formula F + V = E + 2",
    "घनफळ: इष्टिकाचिती, वृत्तचिती व लीटर":"Volume: cuboid, cylinder and litres",
    "जीवेची लांबी व केंद्रापासून अंतर (आकृती)":"Length of a chord and its distance from the centre (figure)",
    "चाकाचे फेरे (परीघ)":"Turns of a wheel (circumference)",
    "कंसाचे माप: लघुकंस व विशालकंस":"Measure of an arc: minor and major arc",
    "एकाच शब्दाच्या चार सांकेतिक भाषा":"Four codes of one word",
    "स्तंभ I शब्द, स्तंभ II अंक (क्रम बदललेला)":"Column I words, Column II numbers (order changed)",
    "कंसातील संख्या":"Number in the bracket",
    "अक्षर-अंक गुणाकार (AP × DP = BBB)":"Letter arithmetic (AP × DP = BBB)",
    "अक्षर / अंक मनोरा (आकृती)":"Letter / number pyramid (figure)",
    "विसंगत संख्या (भाग जाणे, मूळ, वर्ग, घन, a व a³)":"Odd number out (divisibility, primes, squares, cubes, a and a³)",
    "तीन रंगांनी रंगवलेला घन (समोरासमोरची पृष्ठे एकाच रंगाची)":"Cube painted in three colours (opposite faces alike)",
    "षट्कोनी / गोल टेबलाभोवती बैठक (आकृती)":"Seating round a hexagonal / round table (figure)",
    "माहिती-तक्त्याचे कोडे (कोणाला कोणत्या विषयात)":"Information-table puzzle (who has which subject)"};
  // the kit of schNmmsEn1…9.js: the same helpers the Marathi kinds use
  S.N8K = { opt4, nf, pickW, EL, conf, valOf, ig, hm, SFNT, r1, svg, tx, INK, ln, dot, withFig, gcd, fr, sg, lin, FG, PAR, ACUTE, AZ, CODE4, OPT,
    en(key, { teach, gen }) { if (!S.T[key] || !XT[key]) throw new Error('no such own kind: ' + key); for (const f of ['idea', 'easy', 'trap', 'tip']) if (!teach[f]) throw new Error(key + ': teach.' + f + ' missing'); XEN[key] = { teach, gen }; S.EN_TYPES.add(key); } };
})(this);
