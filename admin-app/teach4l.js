/* ════════════════════════════════════════
   teach4l.js — the experienced teacher for class 4 मराठी and English (owner 2026-12-16). One teacher per kind of
   question, lesson by lesson (उतारा/कविता/संवाद/जाहिरात, शब्दसंपत्ती, शुद्धलेखन व वर्णमाला, व्याकरण, वाक्प्रचार-म्हणी,
   प्राणी-दिनविशेष, 2026 पेपर; Passage/poem/conversation/notice, Words, Spelling, Grammar, Everyday English, 2026 paper,
   English-medium grammar and words), including the newer guide-book kinds.
   It says WHY: idea (समजून घ्या — the rule with an everyday picture), steps (पद्धत 1 — the generator's own steps, or
   our own from THIS question when the generator's are one line; built from q.answer, so they always end on it),
   easy (पद्धत 2 — quick way / elimination), trap (नेहमीची चूक — names a wrong option of THIS question and says what
   that word really means, which spelling rule it breaks, which line of the passage it comes from …), tip (परीक्षेत).
   Meanings come from the generator's own word banks (SCH.LANG_B: SYN, ANT, IDIOM, PROV_MEAN, ALANK, OPP, GEN_EN …).
   Language: मराठी questions → Marathi (they never reach English medium); English questions → English in every medium.
   Own words; no AI.
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const E = root.ENGINE; if (!E || !E.teachAdd) return;
  const { OPT, genSteps } = E.teachKit;
  const LB = () => (root.SCH && root.SCH.LANG_B) || {};
  const LG = () => (root.SCH && root.SCH.LANG) || {};
  const A = q => String(q.options?.[q.answer] ?? '').trim();
  const W = q => OPT.filter(k => k !== q.answer).map(k => [k, String(q.options?.[k] ?? '').trim()]).filter(x => x[1] !== '');
  const Q = q => String(q.question || '');
  const qw = q => (Q(q).match(/['‘"“]([^'’"”]+)['’"”]/) || [])[1] || '';           // the first quoted word of the question
  const ln = (q, i) => (Q(q).split('\n')[i] || '').trim();
  const lastLine = q => { const l = Q(q).split('\n').map(x => x.trim()).filter(Boolean); return l[l.length - 1] || ''; };
  const MRN = ['शून्य', 'एक', 'दोन', 'तीन', 'चार', 'पाच', 'सहा', 'सात', 'आठ', 'नऊ', 'दहा', 'अकरा', 'बारा'];
  const AKN = ['पहिले', 'दुसरे', 'तिसरे', 'चौथे', 'पाचवे', 'सहावे', 'सातवे', 'आठवे', 'नववे', 'दहावे'];
  const T = (idea, steps, easy, trap, tip) => ({ idea, steps: Array.isArray(steps) && steps.length ? steps : undefined, easy, trap, tip });
  const M = f => (q, en) => (en ? null : f(q));               // मराठी kinds: never in English medium
  const G = f => q => f(q);                                    // English kinds: English for every medium
  const low = s => String(s || '').toLowerCase();
  const capW = s => String(s || '').charAt(0).toUpperCase() + String(s || '').slice(1);

  // ───────── word meanings from the generator's own banks ─────────
  function mrMean(w) {
    const B = LB(); w = String(w || '').trim(); if (!w) return null;
    for (const [h, ss] of B.SYN || []) if (ss.includes(w)) return h;
    for (const [h, ss] of B.SYN || []) if (h === w) return ss.slice(0, 2).join(', ');
    for (const [m, e] of B.LOAN || []) if (m === w) return `इंग्रजीतला ‘${e}’`;
    for (const [x, m] of [...(B.ALANK || []), ...(B.IDIOM || []), ...(B.PROV_MEAN || [])]) if (x === w) return m;
    for (const [g, a] of B.ONEWORD || []) if (a === w) return g;
    for (const [x, a1, a2] of B.MULTI || []) if (x === w) return `${a1} / ${a2}`;
    return null;
  }
  const synGroup = w => { for (const [h, ss] of LB().SYN || []) if (h === w || ss.includes(w)) return [h, ...ss]; return null; };
  const isSyn = (x, y) => { const g = synGroup(x); return !!(g && g.includes(y)); };
  const antOf = w => { const p = (LB().ANT || []).find(x => x[0] === w || x[1] === w); return p ? (p[0] === w ? p[1] : p[0]) : null; };
  const isAnt = (x, y) => antOf(x) === y;
  const meanSay = (k, w) => { const m = mrMean(w); return m ? `पर्याय ${k} ‘${w}’ म्हणजे ${m}` : null; };
  // a wrong option whose meaning we know: [letter, word, meaning]
  const knownWrong = (q, f = mrMean) => { for (const [k, v] of W(q)) { const m = f(v); if (m) return [k, v, m]; } return null; };

  // ───────── spelling: which rule the wrong spelling breaks ─────────
  const MS = { 'ि': 'ऱ्हस्व वेलांटी (ि)', 'ी': 'दीर्घ वेलांटी (ी)', 'ु': 'ऱ्हस्व उकार (ु)', 'ू': 'दीर्घ उकार (ू)', 'न': '‘न’', 'ण': '‘ण’', 'श': '‘श’', 'ष': '‘ष’', 'स': '‘स’',
    'ृ': '‘ृ’ (ऋ ची मात्रा)', '्रु': '‘्रु’', '्र': 'खालचा र (्र)', 'र': 'पूर्ण ‘र’', 'र्': 'रफार (र्)', 'ं': 'अनुस्वार (ं)', 'ल': '‘ल’', 'ळ': '‘ळ’', 'त': '‘त’', 'थ': '‘थ’',
    'द': '‘द’', 'ध': '‘ध’', 'ो': '‘ो’', 'ौ': '‘ौ’', 'े': 'एक मात्रा (े)', 'ै': 'दोन मात्रा (ै)', 'ज्ज्': 'जोडाक्षर ‘ज्ज्’', 'ज्': 'एकच ‘ज्’', 'च्छ': 'जोडाक्षर ‘च्छ’', 'छ': 'नुसता ‘छ’',
    'ख': '‘ख’', 'क': '‘क’', 'ा': 'काना (ा)' };
  const RULE = (a, b) => {
    const s = a + b;
    if (/^[िी]+$/.test(s) || /^[ुू]+$/.test(s)) return 'ऱ्हस्व-दीर्घाची चूक';
    if (/^[नण]+$/.test(s)) return 'न-ण ची चूक';
    if (/^[शषस]+$/.test(s)) return 'श-ष-स ची चूक';
    if (/^[लळ]+$/.test(s)) return 'ल-ळ ची चूक';
    if (/^[तथ]+$/.test(s) || /^[दध]+$/.test(s) || /^[कख]+$/.test(s)) return 'हलका-जोरदार उच्चार (अल्पप्राण-महाप्राण) यांची चूक';
    if (/^[ोौ]+$/.test(s) || /^[ेै]+$/.test(s)) return 'मात्रेची चूक';
    if (a === 'ं') return 'अनुस्वार गाळला';
    if (a === 'ा') return 'काना गाळला';
    if (/ज्ज्|च्छ/.test(a)) return 'जोडाक्षर तोडले';
    return 'र च्या रूपाची चूक';
  };
  function mrSwaps(r, w) {
    const SW = LG().SWAP_MR || [];
    const one = x => { const out = []; for (const [a, b] of SW) { let p = x.indexOf(a); while (p >= 0) { out.push([x.slice(0, p) + b + x.slice(p + a.length), a, b]); p = x.indexOf(a, p + 1); } } return out; };
    const o1 = one(r);
    for (const [y, a, b] of o1) if (y === w) return [[a, b]];
    for (const [y, a, b] of o1) for (const [z, c, d] of one(y)) if (z === w) return [[a, b], [c, d]];
    return null;
  }
  const swapSay = (r, w, pr) => `‘${w}’ मध्ये ${pr.map(([a, b]) => (b ? `${MS[a] || a} ऐवजी ${MS[b] || b} (${RULE(a, b)})` : `${MS[a] || a} नाही (${RULE(a, b)})`)).join(' आणि ')} — शुद्ध रूप ‘${r}’`;
  // the right spelling of a wrong word, from the spelling bank
  const rightOf = w => { for (const r of LG().SPELL_MR || LB().SPELL_MR || []) { const p = mrSwaps(r, w); if (p) return [r, p]; } return null; };
  function enSpellSay(r, w) {
    const a = low(r), b = low(w); let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
    let j = 0; while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
    const rm = a.slice(i, a.length - j), wm = b.slice(i, b.length - j);
    if (!wm && rm) return `‘${w}’ leaves out the letter${rm.length > 1 ? 's' : ''} ‘${rm}’ (${r})`;
    if (!rm && wm) return wm.length === 1 && (a[i - 1] === wm || a[i] === wm) ? `‘${w}’ doubles the ‘${wm}’ — ${r} has only one` : `‘${w}’ has an extra ‘${wm}’ (${r})`;
    return `‘${w}’ writes ‘${wm}’ where ${r} has ‘${rm}’`;
  }

  // ───────── passages, poems, conversations, notices ─────────
  function passParts(q) {
    const s = Q(q); let i = s.lastIndexOf('प्रश्न:'), mk = 'प्रश्न:'; if (i < 0) { i = s.lastIndexOf('Q.'); mk = 'Q.'; }
    if (i < 0) return { body: s, ask: '' };
    const st = s.indexOf('\n'); return { body: s.slice(st < 0 ? 0 : st + 1, i), ask: s.slice(i + mk.length).trim() };
  }
  const sents = b => String(b).split(/\n+|(?<=[.!?।])\s+/).map(x => x.trim()).filter(x => x.length > 1);
  const wordsOf = s => low(s).split(/[^\p{L}\p{M}\p{N}]+/u).filter(x => x.length > 2);
  function lineOf(body, opt) {
    const ss = sents(body), o = String(opt).replace(/[.!?]$/, '').trim(); if (!o) return null;
    const esc = o.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), re = new RegExp(`(^|[^\\p{L}\\p{M}])${esc}($|[^\\p{L}\\p{M}])`, 'iu');
    const hit = ss.find(x => re.test(x)); if (hit) return hit;
    const ow = wordsOf(o).filter(x => !/^(the|and|for|with|from|this|that|आणि|होते|आहे)$/.test(x)); if (!ow.length) return null;
    let best = null, sc = 0; for (const x of ss) { const xw = new Set(wordsOf(x)); const n = ow.filter(y => xw.has(y)).length; if (n > sc) { sc = n; best = x; } }
    return sc >= Math.max(1, Math.ceil(ow.length * 0.6)) ? best : null;
  }
  const askTypeMr = a => (/किती/.test(a) ? 'किती — उत्तर एक संख्या/प्रमाण असेल' : /केव्हा|कधी/.test(a) ? 'केव्हा — उत्तर वेळ किंवा दिवस असेल' : /कोठे|कुठे/.test(a) ? 'कोठे — उत्तर एक जागा असेल'
    : /का\?|का /.test(a) ? 'का — उत्तर एक कारण असेल (…म्हणून)' : /कोणी|कोण/.test(a) ? 'कोण — उत्तर एक व्यक्ती/प्राणी असेल' : /कशाने/.test(a) ? 'कशाने — उत्तर एक साधन असेल' : 'काय/कोणते — उत्तर एक वस्तू/गोष्ट असेल');
  const askTypeEn = a => (/how many|how much/i.test(a) ? 'how many — the answer is a number' : /when|what time|which day/i.test(a) ? 'when — the answer is a time or a day' : /where/i.test(a) ? 'where — the answer is a place'
    : /why/i.test(a) ? 'why — the answer is a reason' : /who|whom/i.test(a) ? 'who — the answer is a person or an animal' : 'what / which — the answer is a thing');
  const LOCM = { उतारा: 'उताऱ्यात', कविता: 'कवितेत', संवाद: 'संवादात', जाहिरात: 'जाहिरातीत' };
  function passMr(q, label) {
    const { body, ask } = passParts(q), a = A(q), loc = LOCM[label], gs = (genSteps(q)[0] || '').replace(/^(उताऱ्यात|कवितेत|संवादात|जाहिरातीत)\s*:\s*/, ''), aLine = lineOf(body, a);
    const neg = /नाही\?|नाही$/.test(ask), title = /शीर्षक/.test(ask), rhyme = /यमक/.test(ask), mean = /अर्थ|समानार्थी|विरुद्धार्थी/.test(ask);
    let idea = `${label} म्हणजे उत्तरांची पेटी: प्रत्येक उत्तर ${loc} कुठल्या तरी ओळीत ठेवलेले असते. आपल्या मनाचे नाही, ${loc} लिहिलेले उत्तर शोधायचे — जसे पेटीतून नेमकी वस्तू काढतो.`;
    if (title) idea = 'शीर्षक म्हणजे पूर्ण उताऱ्याचे एका ओळीतले नाव — जसे गोष्टीच्या पुस्तकावरचे नाव. ते एका वाक्याबद्दल नाही, सगळ्या उताऱ्याच्या मुख्य विचाराबद्दल असते.';
    if (rhyme) idea = 'यमक म्हणजे ओळींच्या शेवटी येणारा सारखा आवाज — पाणी/गाणी, गोड/जोड. शेवटचे अक्षर आणि त्याचा आवाज जुळला पाहिजे, पहिले नाही.';
    if (neg) idea = `‘कोणती माहिती दिलेली नाही?’ म्हणजे उलटा शोध: ${loc} जे दिले आहे ते एकेक करून खोडा — उरलेला पर्याय उत्तर.`;
    const steps = [];
    if (!title && !rhyme && !neg && !mean) steps.push(`प्रश्नातला प्रश्नशब्द पाहा: ${askTypeMr(ask)}.`);
    if (gs) steps.push(rhyme ? `यमक: ${gs} — दोन्ही शब्दांचा शेवटचा आवाज सारखा` : /^["“«]/.test(gs) ? `${loc} ती ओळ: ${gs}` : `${({ उतारा: 'उताऱ्यावरून', कविता: 'कवितेवरून', संवाद: 'संवादावरून', जाहिरात: 'जाहिरातीवरून' })[label]}: ${gs}`);
    if (steps.length) steps.push(`म्हणून उत्तर: ${a}`);
    let trap;
    const ws = W(q).map(([k, v]) => [k, v, lineOf(body, v)]);
    if (rhyme) {
      const o = ws.find(x => x[2]) || ws[0], end = s => Array.from(s).slice(-2).join('');
      trap = `पर्याय ${o[0]} ‘${o[1]}’ ${o[2] ? `${loc} आहे, ` : ''}पण त्याचा शेवट ‘${end(o[1])}’ — ‘${qw(q) || ask}’ च्या शेवटाशी आवाज जुळत नाही. नुसता शब्द कवितेत आहे म्हणून तो यमक होत नाही.`;
    } else if (neg) {
      const g = ws.find(x => x[2]);
      trap = g ? `पर्याय ${g[0]} (${g[1]}) ${loc} दिलेला आहे: «${g[2]}» — म्हणून तो उत्तर नाही. प्रश्नातला ‘नाही’ शब्द विसरलात तर हाच निवडला जातो.` : 'प्रश्नातला ‘नाही’ शब्द विसरू नका — दिलेली माहिती निवडणे ही सर्वात नेहमीची चूक.';
    } else if (mean) {
      const k = knownWrong(q); trap = k ? `${meanSay(k[0], k[1])} — तो या शब्दाचा अर्थ नाही. ${loc}ल्या वाक्यात तो ठेवून वाचा, अर्थ बिघडतो.` : `शब्दाचा अर्थ ${loc}ल्या वाक्यावरून ठरवा; प्रत्येक पर्याय त्या वाक्यात ठेवून वाचा.`;
    } else {
      const inP = ws.find(x => x[2]);
      if (inP && inP[2] === aLine) trap = `पर्याय ${inP[0]} (${inP[1]}) मधला शब्द त्याच ओळीत दिसतो, पण ओळ नेमके ‘${a}’ सांगते: «${aLine}». एखादा शब्द सारखा दिसला म्हणून पर्याय निवडू नका — पूर्ण उत्तर ओळीशी जुळवा.`;
      else if (inP) trap = `पर्याय ${inP[0]} (${inP[1]}) ${loc} आहे, पण दुसऱ्या ओळीत: «${inP[2]}» — ती ओळ वेगळ्या गोष्टीबद्दल आहे. ${loc} दिसला म्हणून तो उत्तर होत नाही.`;
      else if (ws.length) trap = `पर्याय ${ws[0][0]} (${ws[0][1]}) ${loc} कुठेच नाही — तो फक्त खरा वाटतो. आपल्या अंदाजाने नाही, ${loc}ल्या ओळीवरूनच उत्तर द्या.`;
    }
    if (title) trap = 'एका ओळीत आलेल्या गोष्टीवरून शीर्षक निवडू नका; जे शीर्षक सगळ्या उताऱ्याला लागू पडते तेच योग्य.';
    const nOf = v => (MRN.indexOf(v) >= 0 ? MRN.indexOf(v) : /^\d+$/.test(v) ? +v : -1);
    if (/किती/.test(ask) && nOf(a) >= 0 && /,/.test(gs) && W(q)[0] && nOf(W(q)[0][1]) >= 0) { const v = W(q)[0]; trap = `पर्याय ${v[0]} (${v[1]}): मोजताना ${nOf(v[1]) < nOf(a) ? 'एखादे नाव सुटले' : 'एखादे नाव दोनदा मोजले'} की हाच येतो. ${loc}ल्या प्रत्येक नावाखाली खूण करून एकदाच मोजा: ${gs}.`; }
    return T(idea, steps,
      title ? 'प्रत्येक शीर्षक विचारा: हे सगळ्या उताऱ्याबद्दल आहे की एका छोट्या भागाबद्दल? जे फक्त एका भागाचे किंवा उताऱ्यात नसलेले, ते खोडा.'
        : `आधी प्रश्न वाचा, मग ${label}. प्रश्नातला मुख्य शब्द ${loc} शोधा — उत्तर त्या ओळीत किंवा तिच्या लगेच पुढे-मागे असते.`,
      trap, `${label} एकदा नीट वाचा; प्रत्येक प्रश्नाला ओळ परत शोधा — आठवणीवर उत्तर देऊ नका.`);
  }
  const LOCE = { passage: 'passage', poem: 'poem', conversation: 'conversation', notice: 'notice' };
  function passEn(q, label) {
    const { body, ask } = passParts(q), a = A(q), gs = (genSteps(q)[0] || '').replace(/^(In the (passage|poem|conversation|notice))\s*:\s*/i, ''), aLine = lineOf(body, a), L = LOCE[label];
    const neg = /\bnot\b/i.test(ask), title = /title/i.test(ask), rhyme = /rhym/i.test(ask), mean = /meaning|opposite|similar/i.test(ask);
    let idea = `A ${L} is a box of answers: every answer is kept in some line of it. We do not answer from our own mind — we take out exactly what the ${L} says.`;
    if (title) idea = 'A title is the name of the whole text in a few words — like the name on a story book. It tells the main idea, not one small line.';
    if (rhyme) idea = 'Rhyming words end with the same sound: deep – sleep, bright – night. Listen to the end of the word, not the beginning.';
    if (neg) idea = `A NOT question works backwards: strike out every option the ${L} does give — the one left is the answer.`;
    const steps = [];
    if (!title && !rhyme && !neg && !mean) steps.push(`Look at the question word: ${askTypeEn(ask)}.`);
    if (gs) steps.push(rhyme ? `Rhyme: ${gs} — the two words end with the same sound` : /^["“]/.test(gs) ? `The line in the ${L}: ${gs}` : `From the ${L}: ${gs}`);
    if (steps.length) steps.push(`So the answer is: ${a}`);
    let trap;
    const ws = W(q).map(([k, v]) => [k, v, lineOf(body, v)]);
    if (rhyme) {
      const o = ws.find(x => x[2]) || ws[0];
      trap = `Option ${o[0]} (${o[1]}) ${o[2] ? `is in the ${L}, but it ` : ''}does not end with the same sound. Being in the poem does not make a word rhyme.`;
    } else if (neg) {
      const g = ws.find(x => x[2]);
      trap = g ? `Option ${g[0]} (${g[1]}) is given in the ${L}: "${g[2]}" — so it is not the answer. Forget the word NOT and you pick exactly this one.` : 'Do not miss the word NOT in the question — choosing given information is the most common slip.';
    } else if (mean) {
      trap = 'Put each option in place of the word in its line of the text — only the right meaning keeps the sentence sensible.';
    } else {
      const inP = ws.find(x => x[2]);
      if (inP && inP[2] === aLine) trap = `A word of option ${inP[0]} (${inP[1]}) is in the same line, but the line says exactly "${a}": "${aLine}". Match the whole answer with the line, not one word.`;
      else if (inP) trap = `Option ${inP[0]} (${inP[1]}) is in the ${L}, but in another line: "${inP[2]}" — that line is about something else. Being in the text does not make it the answer.`;
      else if (ws.length) trap = `Option ${ws[0][0]} (${ws[0][1]}) is not in the ${L} at all — it only sounds possible. Answer from the line, never from a guess.`;
    }
    if (title) trap = 'Do not choose a title from one small line, or one about something not in the story; the right title fits the whole text.';
    if (/how many/i.test(ask) && /^\d+$/.test(a) && W(q)[0] && /^\d+$/.test(W(q)[0][1])) { const v = W(q)[0]; trap = `Option ${v[0]} (${v[1]}): you get this when you ${+v[1] < +a ? 'miss one' : 'count one twice'}. Tick each one in the ${L} and count once: ${gs}.`; }
    return T(idea, steps,
      title ? 'Ask of each title: is it about the whole text or only one part? Strike out titles about one part or about things not in the text.'
        : `Read the question first, then the ${L}. Find the key word of the question in the ${L} — the answer is in that line or just next to it.`,
      trap, `Read the ${L} once carefully; for every question go back to the line — do not answer from memory.`);
  }

  // ───────── small own word lists (for naming what a wrong option really is) ─────────
  const SOUNDM = { 'टपटप': 'थेंब एकामागून एक पडण्याचा आवाज', 'सरसर': 'भरभर वर चढण्याची / सरकण्याची रीत', 'सळसळ': 'पाने हलण्याचा किंवा साप सरकण्याचा आवाज', 'घटाघटा': 'एका दमात पाणी पिण्याची रीत',
    'खळखळ': 'पाणी वाहण्याचा आवाज', 'झुळझुळ': 'हलके पाणी वाहण्याचा आवाज', 'किणकिण': 'बांगड्यांचा आवाज', 'छुमछुम': 'पैंजणांचा आवाज', 'खणखण': 'नाण्यांचा आवाज', 'घणघण': 'घंटेचा आवाज', 'रिमझिम': 'हलक्या पावसाचा आवाज',
    'गडगडाट': 'ढगांचा आवाज', 'कडकडाट': 'विजेचा आवाज', 'टिकटिक': 'घड्याळाचा आवाज', 'धडधड': 'छातीचे ठोके / आगगाडीचा आवाज', 'थरथर': 'थंडी-भीतीने अंग कापणे', 'लुकलुक': 'ताऱ्यांचे चमकणे', 'चिवचिव': 'चिमणीचा आवाज',
    'फडफड': 'पंख / कागद हलण्याचा आवाज', 'कुहू कुहू': 'कोकिळेचा आवाज', 'गुणगुण': 'हळू गाणे / भुंग्याचा आवाज', 'चमचम': 'चमकणे', 'खुसखुस': 'दबके हसू', 'ठणठण': 'रिकाम्या भांड्याचा आवाज' };
  const GRPM = { 'थवा': 'पक्ष्यांचा', 'कळप': 'गुरांचा', 'घड': 'केळ्यांचा / द्राक्षांचा', 'मोळी': 'लाकडांची', 'जुडी': 'भाज्यांची', 'जुडगा': 'किल्ल्यांचा', 'गुच्छ': 'फुलांचा', 'तांडा': 'उंटांचा',
    'तुकडी': 'सैनिकांची', 'घोळका': 'मुलांचा', 'वर्ग': 'विद्यार्थ्यांचा', 'रास': 'धान्याची', 'पेंढी': 'गवताची', 'बंडल': 'नोटांचे', 'गठ्ठा': 'कागदांचा', 'चवड': 'भाकऱ्यांची', 'चळत': 'नाण्यांची',
    'उतरंड': 'मडक्यांची', 'पुंजका': 'ताऱ्यांचा', 'जमाव': 'माणसांचा', 'रांग': 'मुंग्यांची', 'बेट': 'बांबूंचे', 'कुंज': 'वेलींचा' };
  const COLLE = { fleet: 'ships', army: 'soldiers', flock: 'sheep or birds', herd: 'cows', pride: 'lions', troop: 'monkeys', swarm: 'bees', bunch: 'keys, grapes or flowers', bouquet: 'flowers', shoal: 'fish', pack: 'wolves or cards',
    litter: 'puppies or kittens', class: 'students', crowd: 'people', team: 'players', choir: 'singers', gang: 'thieves', library: 'books', band: 'musicians', crew: 'sailors', galaxy: 'stars', colony: 'ants', school: 'fish', bundle: 'sticks', heap: 'stones', stack: 'hay', set: 'tools', pair: 'shoes', staff: 'workers' };
  const HOMOE = { sole: 'the bottom of the foot or shoe', soul: 'the inner self of a person', sail: 'to travel on water in a boat', sale: 'selling things at a lower price', seal: 'a sea animal, or a stamp', cell: 'a very small room, or a battery', sell: 'to give something for money',
    hear: 'to take in sound with the ears', here: 'in this place', hair: 'what grows on the head', heir: 'a person who gets the property of the family', hare: 'an animal like a big rabbit', sun: 'the star that gives us daylight', son: 'a boy child of the parents',
    soon: 'in a short time', sin: 'a bad deed', piece: 'a part of something', peace: 'calm, no fighting', peas: 'small round green seeds', pies: 'baked dishes', pace: 'the speed of walking', week: 'seven days', weak: 'not strong',
    wick: 'the thread of a candle', wake: 'to stop sleeping', blew: 'the past of blow', blue: 'a colour', blow: 'to push air out' };
  const PREPE = { in: 'inside something', on: 'touching the top of something', into: 'moving to the inside', at: 'a point or an exact time', by: 'the way of travel (by bus) or next to', between: 'in the middle of two', among: 'in the middle of many',
    under: 'below', over: 'above, without touching', upon: 'on top of', from: 'the starting point', to: 'the end point', with: 'together with', for: 'meant for / for a time', of: 'belonging to', behind: 'at the back of', near: 'close to', across: 'from one side to the other',
    through: 'from one end to the other inside', off: 'away from a surface', out: 'away from inside', after: 'later than', before: 'earlier than', since: 'from a past time till now', till: 'up to a time', during: 'all through a time', around: 'on every side', along: 'by the side of a long thing', up: 'to a higher place', down: 'to a lower place', against: 'touching / opposite' };
  const TOS = { 'पुल्लिंग': 'तो', 'स्त्रीलिंग': 'ती', 'नपुंसकलिंग': 'ते' };
  // the तो / ती / ते of common nouns (grammar facts)
  const LINGW = {};
  'दिवा पंखा रस्ता डोंगर आंबा ढग चेंडू खडू कागद पेला दगड वारा पाऊस समुद्र तारा रुमाल कंगवा पलंग दरवाजा मोती भात गहू घोडा वाघ बैल मोर हत्ती'.split(' ').forEach(w => { LINGW[w] = 'तो'; });
  'खुर्ची भिंत वही नदी बाग गाडी पेटी चिंच शाळा सायकल छत्री काठी भाकरी खिडकी पाटी टोपी बादली विहीर चटई पणती पिशवी वाट गाय घोडी शेळी'.split(' ').forEach(w => { LINGW[w] = 'ती'; });
  'पुस्तक घर झाड फूल पान शेत दार नाणे गाणे तळे केळे पाणी आकाश मैदान विमान शहर औषध लिंबू कपाट धान्य पीठ नाक वासरू पाखरू मूल'.split(' ').forEach(w => { LINGW[w] = 'ते'; });
  const LNAME = { 'तो': 'पुल्लिंगी', 'ती': 'स्त्रीलिंगी', 'ते': 'नपुंसकलिंगी' };
  const PRON_MR = new Set(['मी', 'तू', 'तो', 'ती', 'ते', 'त्या', 'आम्ही', 'तुम्ही', 'आपण', 'मला', 'तुला', 'त्याला', 'तिला', 'त्यांना', 'आम्हाला', 'तुम्हाला', 'त्याने', 'तिने', 'त्यांनी', 'स्वतः', 'कोण', 'काय', 'हा', 'ही', 'हे', 'आपल्याला']);

  E.teachAdd({
    // ═════════════ मराठी — उतारा, कविता, संवाद, जाहिरात ═════════════
    mrPassage: M(q => passMr(q, 'उतारा')),
    mrPoem: M(q => passMr(q, 'कविता')),
    mrDialog: M(q => passMr(q, 'संवाद')),
    mrAd: M(q => passMr(q, 'जाहिरात')),

    // ═════════════ मराठी — शब्दसंपत्ती ═════════════
    mrGrid: M(q => {
      const dir = /उभ्या/.test(Q(q)) ? 'उभ्या (वरून खाली)' : /तिरप्या/.test(Q(q)) ? 'तिरप्या' : 'आडव्या (डावीकडून उजवीकडे)';
      const g = genSteps(q).find(x => /नाही/.test(x));
      return T('अक्षरजाळे म्हणजे लपलेल्या शब्दांचे शेत: प्रत्येक शब्द एका ठरलेल्या रेषेत लावलेला असतो. प्रश्न जी दिशा सांगतो, त्याच दिशेने अक्षरे जोडायची — रस्ता चुकला तर गाव चुकते.', null,
        `प्रत्येक ${dir} ओळ बोट ठेवून वाचा आणि ती अक्षरे पर्यायांशी जुळवा; चार ओळी पुरतात.`,
        g ? `${g} — म्हणजे ते शब्द जाळ्यात आहेत, पण विचारलेल्या दिशेने नाहीत. ‘जाळ्यात दिसला’ एवढ्यावर उत्तर देऊ नका.` : 'दुसऱ्या दिशेने दिसणारा शब्द निवडणे ही नेहमीची चूक — दिशा आधी नक्की करा.',
        'प्रश्नातली दिशा (उभी / आडवी) अधोरेखित करा, मग त्याच ओळी वाचा.');
    }),
    mrSyn: M(q => {
      const w = qw(q), a = A(q), g = synGroup(w), ms = W(q).map(([k, v]) => [k, v, mrMean(v)]).filter(x => x[2]);
      const steps = g && g.includes(a) ? [`‘${w}’ चे समानार्थी शब्द: ${g.filter(x => x !== w).join(', ')}`, ms.length ? `बाकीचे पर्याय: ${ms.map(x => `${x[1]} = ${x[2]}`).join('; ')}` : null, `म्हणून ‘${w}’ = ‘${a}’`].filter(Boolean) : null;
      return T('समानार्थी शब्द म्हणजे एकाच वस्तूची वेगवेगळी नावे — घरी ‘आई’, कवितेत ‘माता’, पुस्तकात ‘जननी’; माणूस एकच. नाव बदलले तरी अर्थ तोच.', steps,
        `प्रत्येक पर्याय एका छोट्या वाक्यात ‘${w}’ च्या जागी ठेवा — अर्थ तसाच राहिला तर तोच समानार्थी.`,
        ms[0] ? `${meanSay(ms[0][0], ms[0][1])} — ‘${w}’ नाही. अवघड शब्द दिसला म्हणून तो उत्तर असे नाही; प्रत्येक पर्यायाचा अर्थ तपासा.` : 'अवघड, पुस्तकी शब्द दिसला म्हणून तो उत्तर असे नाही; प्रत्येक पर्यायाचा अर्थ तपासा.',
        'समानार्थी शब्द गटाने पाठ करा: पाणी — जल, नीर, उदक; सूर्य — रवी, भास्कर, दिनकर.');
    }),
    mrNotSyn: M(q => {
      const w = qw(q), a = A(q), g = synGroup(w), m = mrMean(a);
      const steps = g && !g.includes(a) ? [`‘${w}’ चे समानार्थी: ${g.filter(x => x !== w).join(', ')}`, `पर्यायांपैकी ${W(q).map(x => x[1]).join(', ')} या गटात आहेत`, `‘${a}’ गटात नाही${m ? ` — ‘${a}’ म्हणजे ${m}` : ''}`] : null;
      return T('एका कुटुंबाचे फोटो पाहा: तिघे एकाच घरचे, एक पाहुणा. इथेही तीन शब्द ‘' + w + '’ च्याच अर्थाचे आहेत आणि एक शब्द दुसऱ्या अर्थाचा — तो शोधायचा.', steps,
        'जे तीन शब्द एकाच अर्थाचे आहेत ते आधी ओळखा; उरलेला चौथा उत्तर.',
        `${W(q)[0] ? `पर्याय ${W(q)[0][0]} ‘${W(q)[0][1]}’ अनोळखी वाटला तरी तो ‘${w}’ चाच अर्थ आहे.` : ''} अनोळखी शब्द म्हणजे ‘समानार्थी नसलेला’ असे समजू नका${m ? `; उत्तर ‘${a}’ चा अर्थ ${m}` : ''}.`,
        'प्रश्नातला ‘नसलेला’ शब्द अधोरेखित करा — नाहीतर समानार्थी शब्द निवडला जातो.');
    }),
    mrAnt: M(q => {
      const a = A(q);
      if (/चुकीची जोडी/.test(Q(q))) {
        const [x, y] = a.split(/\s*×\s*/), ok = W(q)[0];
        return T('विरुद्धार्थी जोडी म्हणजे तराजूची दोन टोके: एक वर तर दुसरे खाली — दिवस × रात्र. दोन्ही शब्दांचा अर्थ एकच असेल तर ती जोडी समानार्थी, विरुद्धार्थी नाही.',
          [`प्रत्येक जोडीला विचारा: दुसरा शब्द पहिल्याच्या उलट आहे का?`, `‘${x} × ${y}’: ${x} आणि ${y} यांचा अर्थ एकच (समानार्थी)`, `म्हणून चुकीची जोडी: ${a}`],
          '× चिन्ह दिसले म्हणून जोडी बरोबर असे नाही; दोन्ही शब्द उलट अर्थाचे आहेत का ते मनात म्हणा.',
          ok ? `पर्याय ${ok[0]} (${ok[1]}) ही खरी विरुद्धार्थी जोडी — ती ‘चुकीची’ नाही. प्रश्न चुकीची जोडी विचारतो, बरोबर नाही.` : 'प्रश्न ‘चुकीची जोडी’ विचारतो — बरोबर जोडी निवडू नका.',
          'प्रश्नातला ‘चुकीची’ शब्द आधी पाहा, मग जोड्या तपासा.');
      }
      const w = qw(q), o = W(q).map(([k, v]) => [k, v, antOf(v)]).find(x => x[2]);
      return T('विरुद्धार्थी शब्द म्हणजे उलट टोक: जय × पराजय, आशा × निराशा. एक शब्द जिथे असतो, दुसरा त्याच्या बरोबर उलट जागी असतो.',
        [`‘${w}’ चा अर्थ मनात आणा`, `त्याच्या उलट अर्थाचा शब्द: ‘${a}’`, `तपासा: ${w} × ${a} — एक असेल तर दुसरा असू शकत नाही ✔`],
        'प्रत्येक पर्याय ‘' + w + '’ सोबत ठेवून म्हणा: “एक ' + w + ', दुसरे ___” — उलट अर्थ येतो तोच.',
        o ? `पर्याय ${o[0]} ‘${o[1]}’ हाही विरुद्धार्थी शब्द आहे, पण ‘${o[2]}’ चा (${o[2]} × ${o[1]}) — ‘${w}’ चा नाही.` : 'कोणताही ‘उलट’ वाटणारा शब्द चालत नाही — त्याच शब्दाचा उलट अर्थ हवा.',
        'विरुद्धार्थी शब्द जोडीनेच पाठ करा: सुख × दुःख, स्तुती × निंदा.');
    }),
    mrOneWord: M(q => {
      const a = A(q), B = LB().ONEWORD || [], rev = /हा शब्द कोणत्या शब्दसमूहाबद्दल/.test(Q(q));
      const o = W(q).map(([k, v]) => [k, v, rev ? (B.find(p => p[0] === v) || [])[1] : (B.find(p => p[1] === v) || [])[0]]).find(x => x[2]);
      return T('एक शब्द म्हणजे मोठ्या वर्णनाचे छोटे नाव: “कपडे शिवणारा” असे लांब बोलण्याऐवजी आपण “शिंपी” म्हणतो. शब्द कामावरून, गुणावरून किंवा जागेवरून बनतो.', null,
        rev ? 'शब्द एका वाक्यात वापरा आणि पर्यायातले वर्णन त्याच्या जागी ठेवा — अर्थ तोच राहिला तर उत्तर.' : 'वर्णनातला मुख्य शब्द (काम / गुण / जागा) पकडा आणि त्याच्याशी नाते असलेला एक शब्द शोधा.',
        o ? (rev ? `पर्याय ${o[0]} (${o[1]}) हे ‘${o[2]}’ चे वर्णन आहे, ‘${qw(q)}’ चे नाही.` : `पर्याय ${o[0]} ‘${o[1]}’ म्हणजे ${o[2]} — दिलेल्या वर्णनाशी जुळत नाही.`) : 'सारख्या दिसणाऱ्या वर्णनांत गोंधळू नका (तीन रस्ते = तिठा, चार रस्ते = चौक) — शब्दन्‌शब्द जुळवा.',
        'शब्दसमूह आणि शब्द जोडीने पाठ करा; वर्णनातले आकडे, “न” असे शब्द नीट पाहा.');
    }),
    mrMulti: M(q => {
      const B = LB().MULTI || [], a = A(q), neg = /जात नाही/.test(Q(q));
      if (neg) {
        const [w] = a.split(/\s*–\s*/), row = B.find(r => r[0] === w);
        return T('अनेकार्थी शब्द म्हणजे एकच चावी दोन कुलपांना: ‘पक्ष’ = पंख आणि बाजू. इथे प्रत्येक पर्यायात शब्दापुढे दोन अर्थ दिलेत — दोन्ही खरे आहेत का ते तपासायचे.',
          row ? [`‘${w}’ चे खरे दोन अर्थ: ${row[1]} आणि ${row[2]}`, `पर्यायात दिलेला दुसरा अर्थ त्यात नाही`, `म्हणून उत्तर: ${a}`] : null,
          'प्रत्येक अर्थ घेऊन एक छोटे वाक्य मनात बनवा — एखाद्या अर्थाने वाक्यच बनत नसेल तर तो पर्याय उत्तर.',
          `${W(q)[0] ? `पर्याय ${W(q)[0][0]} (${W(q)[0][1]}) मधले दोन्ही अर्थ खरे आहेत — म्हणून तो उत्तर नाही.` : ''} एक अर्थ बरोबर दिसला म्हणून पर्याय बरोबर समजू नका; दोन्ही तपासा.`,
          'अनेकार्थी शब्द दोन्ही अर्थांसह पाठ करा: वर्ण = रंग, अक्षर; तीर = बाण, काठ.');
      }
      const w = qw(q), row = B.find(r => r[0] === w), half = row && W(q).find(([, v]) => v.split(/,\s*/).some(x => x === row[1] || x === row[2]));
      const other = half && half[1].split(/,\s*/).find(x => x !== row[1] && x !== row[2]), ow = other && B.find(r => r[1] === other || r[2] === other);
      return T('अनेकार्थी शब्द म्हणजे एकच नाव, दोन कामे — जसे ‘कर’ म्हणजे हात आणि सरकारला भरायचा सारा. इथे दोन्ही अर्थ एकाच पर्यायात हवेत.',
        row ? [`‘${w}’ चे दोन अर्थ: ${row[1]} आणि ${row[2]}`, `दोन्ही अर्थ असलेला पर्याय: ${a}`] : null,
        'प्रत्येक पर्यायातले दोन्ही अर्थ ‘' + w + '’ शी जोडून पाहा — दोन्ही जुळले तरच तो पर्याय.',
        half ? `पर्याय ${half[0]} (${half[1]}) मध्ये एक अर्थ बरोबर आहे, पण ‘${other}’${ow ? ` हा ‘${ow[0]}’ चा अर्थ आहे` : ' हा या शब्दाचा अर्थ नाही'}. अर्धा बरोबर पर्याय म्हणजे चूकच.` : 'एक अर्थ जुळला म्हणून पर्याय निवडू नका — दुसराही तपासा.',
        'दोन्ही अर्थ जुळल्याशिवाय खूण करू नका.');
    }),
    mrLoan: M(q => {
      const B = LB().LOAN || [], toMr = /इंग्रजी शब्दाला मराठी/.test(Q(q));
      const o = W(q).map(([k, v]) => [k, v, toMr ? (B.find(p => p[0] === v) || [])[1] : (B.find(p => p[1] === v) || [])[0]]).find(x => x[2]);
      return T('आपण रोज अनेक इंग्रजी शब्द वापरतो (पेन, मोबाइल). प्रत्येकासाठी मराठीत स्वतःचा शब्द आहे — तो बहुधा कामावरून बनलेला: लिहिण्याचे साधन = लेखणी, रुग्णांचे घर = रुग्णालय.', null,
        'मराठी शब्दाचे भाग तोडा: दूर + ध्वनी (दूरचा आवाज) = टेलिफोन, भ्रमण + ध्वनी (फिरता फोन) = मोबाइल. अर्थावरून जोडी लगेच कळते.',
        o ? `पर्याय ${o[0]} ‘${o[1]}’ हाही खरा शब्द आहे, पण तो ‘${o[2]}’ साठी — ‘${qw(q)}’ साठी नाही.` : 'सगळे पर्याय खरे शब्द आहेत; जोडी अर्थाने जुळवा, आवाजाने नाही.',
        'मराठी शब्दाचे भाग करून अर्थ ओळखा — पाठांतर कमी, उत्तर अचूक.');
    }),
    mrJod: M(q => {
      const JOD = new Set(LB().JOD || []), a = A(q), odd = /न बसणारा/.test(Q(q));
      const suf = w => (w.match(/(मध्ये|साठी|कडे|तून|वर|ने|काठी|त)$/) || [])[1];
      const nj = odd ? null : W(q).find(([, v]) => !JOD.has(v)), s = nj && suf(nj[1]);
      return T('जोडशब्द म्हणजे दोन जोडीदार शब्द हातात हात घालून एक झालेले: भांडी + कुंडी = भांडीकुंडी (भांडी आणि तशाच वस्तू). दोन्ही भाग स्वतंत्र शब्द असतात आणि मिळून “आणि वगैरे” असा अर्थ देतात.',
        odd ? null : [`‘${a}’ चे दोन भाग करा: दोन्ही स्वतंत्र, जोडीचे शब्द आहेत`, `बाकीचे पर्याय एका शब्दाला प्रत्यय लावून बनले आहेत (शेत + ात, बाग + ेमध्ये)`, `म्हणून जोडशब्द: ${a}`],
        'शब्दाचे दोन भाग करा: दोन्ही भाग खरे शब्द आणि एकमेकांचे जोडीदार असतील तर जोडशब्द; दुसरा भाग फक्त ‘त, वर, ने, साठी’ असेल तर तो नुसता प्रत्यय.',
        odd ? `‘${a}’ हे एका शब्दाला ${suf(a) ? `‘${suf(a)}’ ` : ''}प्रत्यय लावून झालेले रूप आहे (कोठे? / कशाने? सांगते) — दोन भाग दिसले तरी ते दोन जोडीदार शब्द नाहीत. बाकीचे तिघे खरे जोडशब्द.` : (nj ? `पर्याय ${nj[0]} ‘${nj[1]}’ लांब दिसतो, पण तो एकच शब्द + ${s ? `‘${s}’` : 'प्रत्यय'} आहे — दोन जोडीदार शब्द नाहीत.` : 'लांब शब्द म्हणजे जोडशब्द नव्हे.'),
        'झाडेझुडपे, केरकचरा, भांडीकुंडी, गाईगुरे — अशा जोड्या मोठ्याने म्हणून लक्षात ठेवा.');
    }),
    mrSynCtx: M(q => {
      const w = qw(q), mode = /विरुद्धार्थी/.test(Q(q)) ? 'ant' : /नसलेला/.test(Q(q)) ? 'not' : 'syn', a = A(q);
      let trap;
      if (mode === 'ant') { const o = W(q).map(([k, v]) => [k, v, antOf(v)]).find(x => x[2]); trap = o ? `पर्याय ${o[0]} ‘${o[1]}’ हा ‘${o[2]}’ चा विरुद्धार्थी आहे, ‘${w}’ चा नाही — वाक्यात ठेवला तर वाक्याचा अर्थ उलटा होत नाही, बिघडतो.` : 'वाक्यात ठेवल्यावर अर्थ नेमका उलटा व्हायला हवा, नुसता बदलायला नको.'; }
      else if (mode === 'not') { const o = W(q)[0]; trap = `पर्याय ${o ? `${o[0]} ‘${o[1]}’` : ''} अनोळखी वाटला तरी तो ‘${w}’ चाच अर्थ आहे. ‘नसलेला’ विचारले आहे — समानार्थी निवडू नका.`; }
      else { const k = knownWrong(q); trap = k ? `${meanSay(k[0], k[1])} — वाक्यात ‘${w}’ च्या जागी ठेवला तर अर्थ बदलतो.` : 'कठीण पुस्तकी शब्द दिसला म्हणून निवडू नका; वाक्यात ठेवून अर्थ तपासा.'; }
      return T(mode === 'ant' ? 'वाक्य ही एक छोटी गोष्ट आहे. ‘ ’ मधल्या शब्दाच्या जागी विरुद्धार्थी शब्द ठेवला की गोष्ट नेमकी उलटी होते — स्वस्त टोमॅटो महाग होतात.'
        : 'वाक्य हा कसोटीचा दगड आहे: ‘ ’ मधल्या शब्दाच्या जागी पर्याय ठेवा. समानार्थी शब्द असेल तर वाक्याचा अर्थ जसाच्या तसा राहतो.', null,
        'चारही पर्याय एकेक करून ‘ ’ च्या जागी ठेवून वाक्य मनात वाचा — ' + (mode === 'ant' ? 'अर्थ नेमका उलटा होतो तोच.' : mode === 'not' ? 'ज्याने अर्थ बदलतो तोच उत्तर.' : 'अर्थ न बदलणारा तोच.'),
        trap, 'आधी ‘ ’ मधला शब्द नीट पाहा, मग प्रश्नात समानार्थी / विरुद्धार्थी / नसलेला — काय विचारले ते पाहा.');
    }),
    mrSynPair: M(q => {
      const a = A(q), pair = /जोडी/.test(Q(q));
      if (pair) {
        const [x, y] = a.split(/\s*=\s*/), my = mrMean(y), ok = W(q)[0];
        return T('समानार्थी जोडी म्हणजे एकाच वस्तूची दोन नावे: समुद्र = सागर. ‘=’ चिन्ह तेव्हाच खरे, जेव्हा दोन्ही शब्दांचा अर्थ एकच असतो.',
          [`प्रत्येक जोडीत ‘=’ खरे आहे का ते तपासा`, `‘${x} = ${y}’: ${y}${my ? ` म्हणजे ${my}` : ' हा वेगळ्या अर्थाचा शब्द'} — ${x} नाही`, `म्हणून चुकीची जोडी: ${a}`],
          'अवघड शब्द असलेल्या जोड्या शेवटी पाहा; आधी ओळखीच्या शब्दांची चूक शोधा — ती लगेच दिसते.',
          ok ? `पर्याय ${ok[0]} (${ok[1]}) मधला शब्द अवघड वाटला तरी जोडी बरोबर आहे. अवघड म्हणजे चूक असे नाही.` : 'अवघड शब्द म्हणजे चूक असे नाही.',
          'प्रश्न ‘चुकीची’ जोडी विचारतो — बरोबर जोडी निवडू नका.');
      }
      const g = W(q).map(x => synGroup(x[1])).find(Boolean), head = g && g[0], ma = mrMean(a);
      return T('चार शब्दांचा गट म्हणजे एक कुटुंब: तीन शब्द एकाच अर्थाचे (एकाच घरचे), एक शब्द पाहुणा. तो पाहुणा शोधायचा.',
        head ? [`तीन शब्दांचा अर्थ एकच: ${W(q).map(x => x[1]).join(', ')} = ${head}`, `‘${a}’${ma ? ` म्हणजे ${ma}` : ' चा अर्थ वेगळा'}`, `म्हणून गटात न बसणारा: ${a}`] : null,
        'ज्या शब्दाचा अर्थ तुम्हाला पक्का माहीत आहे त्यावरून गटाचा अर्थ ठरवा; मग बाकीचे त्या अर्थात बसतात का पाहा.',
        `${W(q)[0] ? `पर्याय ${W(q)[0][0]} ‘${W(q)[0][1]}’ अनोळखी वाटला तरी तो ${head ? `‘${head}’ च्याच` : 'गटाच्याच'} अर्थाचा आहे.` : ''} अनोळखी शब्द म्हणजे पाहुणा असे नाही.`,
        'आधी तिघांचा एक अर्थ शोधा; अर्थ न जुळणारा एकच शब्द उरतो.');
    }),
    mrAntPair: M(q => {
      const a = A(q), both = /दोन्ही/.test(Q(q)), pairs = s => s.split(/,\s*/).map(p => p.split(/\s*×\s*/));
      const bad = W(q).map(([k, v]) => [k, v, pairs(v).find(([x, y]) => y && !isAnt(x, y))]).find(x => x[2]);
      return T('विरुद्धार्थी जोडी म्हणजे सी-सॉ: एक बाजू वर तर दुसरी खाली. दोन्ही बाजू सारख्याच (फूल = सुमन) असतील तर ती समानार्थी जोडी — सी-सॉ हलत नाही.',
        [both ? `प्रत्येक पर्यायातल्या दोन्ही जोड्या तपासा` : `प्रत्येक जोडीत दुसरा शब्द पहिल्याच्या उलट आहे का ते पाहा`, `‘${a}’ — ${both ? 'दोन्ही' : 'ही'} जोडी उलट अर्थाची ✔`],
        both ? 'एका पर्यायात एक जरी जोडी चुकली तरी तो पूर्ण पर्याय बाद — आधी चुकीची जोडी असलेले पर्याय खोडा.' : 'समानार्थी जोड्या (अर्थ एकच) आधी खोडा; उरलेली जोडी तपासा.',
        bad ? `पर्याय ${bad[0]} मधली ‘${bad[2].join(' × ')}’ ही जोडी उलट अर्थाची नाही${isSyn(bad[2][0], bad[2][1]) ? ' — दोन्ही शब्दांचा अर्थ एकच आहे' : ''}${both ? '; दुसरी जोडी बरोबर असली तरी पूर्ण पर्याय चूक' : ''}.` : '× चिन्ह असले म्हणून जोडी विरुद्धार्थी होत नाही.',
        'प्रत्येक जोडी मनात म्हणा: “एक ___, दुसरे ___ ” — उलट अर्थ आला तरच ✔.');
    }),
    mrMultiCtx: M(q => {
      const two = /\(अ\)/.test(Q(q)), a = A(q), gs = genSteps(q);
      if (two) {
        const parts = a.split(/,\s*/), rev = W(q).find(([, v]) => v.split(/,\s*/).slice().reverse().join(', ') === a || (parts.length === 2 && v === `${parts[1]}, ${parts[0]}`));
        return T('एकच शब्द दोन वाक्यांत दोन वेगळी कामे करतो — जसे एकच माणूस घरी बाबा आणि शाळेत शिक्षक. प्रत्येक वाक्याचा प्रसंग अर्थ ठरवतो.', null,
          'आधी (अ) वाक्याचा अर्थ ठरवा आणि तो पहिल्या जागी नसलेले पर्याय खोडा; मग (ब) तपासा.',
          rev ? `पर्याय ${rev[0]} (${rev[1]}) मध्ये अर्थ बरोबर आहेत पण क्रम उलटा. ‘अनुक्रमे’ म्हणजे आधी (अ) चा अर्थ, मग (ब) चा.` : '‘अनुक्रमे’ म्हणजे क्रमाने — (अ) चा अर्थ आधी, (ब) चा नंतर. क्रम उलटा झाला तरी उत्तर चूक.',
          'प्रत्येक वाक्यातला प्रसंग (खेळ, शरीर, आदर…) शोधा — अर्थ प्रसंगातून येतो.');
      }
      const w = qw(q), row = (LB().MULTI || []).find(r => r[0] === w), g0 = gs.find(x => /दोन अर्थ/.test(x)) || '', other = W(q).find(([, v]) => (row && (v === row[1] || v === row[2])) || (g0 && g0.includes(v)));
      return T('अनेकार्थी शब्दाचा अर्थ वाक्यातला प्रसंग ठरवतो — ‘हार’ देवाला घातला तर माळ, सामन्यात झाली तर पराभव.', gs.length > 1 ? null : [`वाक्यातला प्रसंग पाहा`, `या प्रसंगात ‘${w}’ = ${a}`],
        'प्रत्येक अर्थ ‘' + w + '’ च्या जागी ठेवून वाक्य वाचा — वाक्य अर्थपूर्ण राहते तोच अर्थ.',
        other ? `पर्याय ${other[0]} ‘${other[1]}’ हाही ‘${w}’ चा खरा अर्थ आहे, पण या वाक्यात नाही. शब्दाचा अर्थ माहीत आहे म्हणून निवडू नका — वाक्याशी जुळवा.` : `शब्दाचा जो अर्थ आधी आठवतो तो निवडू नका; या वाक्यातला अर्थ पाहा.`,
        'वाक्य नेहमी पूर्ण वाचा; एका शब्दावरून अर्थ ठरवू नका.');
    }),
    mrJodHalf: M(q => {
      const JOD = LB().JOD || [], a = A(q), half = /जोडशब्द पूर्ण करा/.test(Q(q)), first = half ? (Q(q).match(/:\s*(\S+)\s*_/) || [])[1] : null;
      if (half) {
        const o = W(q).map(([k, v]) => [k, v, JOD.find(j => j.endsWith(v) && j !== `${first}${v}`)]).find(x => x[2]);
        return T('जोडशब्दाचे दोन भाग नेहमी एकत्र फिरणारे मित्र असतात: ऊन-पाऊस, भूक-तहान, आई-वडील. पहिला भाग ऐकला की दुसरा आपोआप आठवतो.',
          first ? [`पहिला भाग: ‘${first}’`, `त्याचा नेहमीचा जोडीदार: ‘${a}’`, `जोडशब्द: ${first}${a}`] : null,
          'प्रत्येक पर्याय पहिल्या भागाला जोडून मोठ्याने म्हणा — रोजच्या बोलण्यात ऐकलेला शब्द तोच.',
          o ? `पर्याय ${o[0]} ‘${o[1]}’ हा ‘${o[2]}’ या जोडशब्दाचा भाग आहे — ‘${first || ''}’ चा जोडीदार नाही.` : 'कोणताही ओळखीचा शब्द जोडून चालत नाही; जोडी ठरलेली असते.',
          'जोडशब्द जोड्यांनी पाठ करा: दगडधोंडे, मुलेबाळे, सगेसोयरे.');
      }
      const o = W(q)[0];
      return T('रिकाम्या जागेत बसणारा शब्द वाक्याच्या प्रसंगाशी जुळायला हवा — स्वयंपाकघरात भांडीकुंडी, रानात गाईगुरे. सगळे पर्याय खरे जोडशब्द असले तरी वाक्यात एकच बसतो.', null,
        'रिकाम्या जागेच्या आधी-नंतरचे शब्द पाहा (कुठे? काय केले?) — त्या प्रसंगात कोणत्या वस्तू/प्राणी असतात ते आठवा.',
        o ? `पर्याय ${o[0]} ‘${o[1]}’ हाही खरा जोडशब्द आहे, पण वाक्यात ठेवा: “${lastLine(q).replace(/_+/, o[1])}” — अर्थ बसत नाही. जोडशब्द आहे एवढे पाहून निवडू नका.` : 'जोडशब्द आहे एवढे पाहून निवडू नका; वाक्यात ठेवून वाचा.',
        'उत्तर ठेवून पूर्ण वाक्य एकदा वाचा — कानाला खरे वाटले तरच खूण करा.');
    }),
    mrWordPuzzle: M(q => {
      const a = A(q), s0 = genSteps(q)[0] || '', words = (s0.split(':')[1] || '').split(',').map(x => x.trim()).filter(Boolean), front = !/शेवटी/.test(Q(q));
      const frags = words.map(w => (front ? (w.startsWith(a) ? w.slice(a.length) : null) : (w.endsWith(a) ? w.slice(0, -a.length) : null)));
      const o = W(q)[0], ok = o && frags.length && frags.every(f => f !== null);
      return T('हे शब्दांचे कुलूप आहे: एकच चावी (एक अक्षर) सगळ्या कुलपांना लागली पाहिजे. एका शब्दाला लागणारे अक्षर पुरेसे नाही — प्रत्येक शब्द अर्थपूर्ण झाला तरच ते अक्षर उत्तर.', null,
        'सर्वांत लहान तुकड्यापासून सुरू करा — त्याला अर्थ देणारी अक्षरे थोडीच असतात; मग ते अक्षर बाकीच्या तुकड्यांवर तपासा.',
        ok ? `पर्याय ${o[0]} ‘${o[1]}’ लावून पाहा: ${frags.map(f => (front ? o[1] + f : f + o[1])).join(', ')} — यातले सगळे अर्थपूर्ण शब्द होत नाहीत. एका-दोन शब्दांना बसले म्हणून अक्षर निवडू नका.` : 'एका शब्दाला अक्षर बसले की थांबू नका — सगळे शब्द तपासा.',
        'उत्तर ठरवण्याआधी ते अक्षर प्रत्येक शब्दाला लावून मनात वाचा.');
    }),

    // ═════════════ मराठी — शुद्धलेखन व वर्णमाला ═════════════
    mrAkWord: M(q => {
      const gs = genSteps(q), word = ((gs[0] || '').match(/:\s*(\S+)/) || [])[1], ak = word && LG().aksharas ? LG().aksharas(word) : null;
      const o = ak && W(q).map(([k, v]) => [k, v, v.split(/,\s*/).map(n => AKN.indexOf(n))]).find(x => x[2].every(i => i >= 0 && i < ak.length));
      return T('अक्षर म्हणजे एका झटक्यात उच्चारला जाणारा तुकडा: व्यंजन + त्याची मात्रा (वि, र्य, क्ष) मिळून एक अक्षर. आधी पूर्ण शब्द बनवायचा, मग त्याची अक्षरे मोजायची — जसे रांगेतली मुले मोजतो.', null,
        'पूर्ण शब्द बनल्यावर अक्षरांवर 1, 2, 3 असे क्रमांक लिहा; पर्यायातले क्रमांक घेऊन शब्द बनवून पाहा.',
        o ? `पर्याय ${o[0]} (${o[1]}) घेतला तर ${o[2].map(i => `‘${ak[i]}’`).join(' + ')} = ‘${o[2].map(i => ak[i]).join('')}’ — हा मागितलेला अर्थ देत नाही. जोडाक्षर (र्य, ष्ट) एकच अक्षर मोजा, नाहीतर क्रमांक चुकतात.` : 'जोडाक्षर (र्य, ष्ट, क्ष) दोन अक्षरे मोजणे ही नेहमीची चूक — ते एकच अक्षर.',
        'पूर्ण शब्द आधी; मग क्रमांक; मग अर्थ — या क्रमानेच.');
    }),
    mrSpell: M(q => {
      const r = A(q), why = W(q).map(([k, v]) => [k, v, mrSwaps(r, v)]).filter(x => x[2]);
      return T('शुद्धलेखन म्हणजे शब्दाचा ठरलेला ड्रेस: वेलांटी ऱ्हस्व की दीर्घ, अनुस्वार, न-ण, श-ष-स. एकही खूण बदलली तर शब्द चुकीचा — जसे गणवेशाचे एक बटण चुकले तरी गणवेश चुकतो.',
        why.length ? [...why.slice(0, 3).map(x => `पर्याय ${x[0]} — ${swapSay(r, x[1], x[2])}`), `सगळ्या खुणा बरोबर असलेला शब्द: ${r}`] : null,
        'चारही पर्याय एकाखाली एक ठेवा आणि जिथे फरक आहे तिथेच पाहा — बाकी अक्षरे सारखीच आहेत. वाचताना पाहिलेले रूप आठवा.',
        why[0] ? `पर्याय ${why[0][0]} ‘${why[0][1]}’ अगदी खरा दिसतो — ${swapSay(r, why[0][1], why[0][2])}. एक खूण पुरते शब्द चुकायला.` : 'दोन पर्याय अगदी सारखे दिसतात; एकेक मात्रा तपासा.',
        'शंका असेल तर शब्द मोठ्याने हळू उच्चारा — लांब उच्चार = दीर्घ, नाकातून आवाज = अनुस्वार.');
    }),
    mrOrder: M(q => {
      const order = ((genSteps(q)[0] || '').split(':')[1] || '').split(',').map(x => x.trim()).filter(Boolean), a = A(q), ak = LG().aksharas || (s => Array.from(s));
      const o = W(q).map(([k, v]) => [k, v, order.indexOf(v)]).find(x => x[2] >= 0);
      let why = '';
      let sameC = false;
      if (o) { const x = ak(o[1]), y = ak(a); let i = 0; while (i < x.length && i < y.length && x[i] === y[i]) i++; if (x[i] && y[i]) { const [e1, e2] = order.indexOf(a) < o[2] ? [y[i], x[i]] : [x[i], y[i]]; sameC = e1[0] === e2[0]; why = `: पहिला फरक ‘${x[i]}’ आणि ‘${y[i]}’ — ${sameC ? 'अक्षर तेच, मात्रा वेगळी; मात्रांच्या क्रमात' : 'वर्णमालेत'} ‘${e1}’ आधी, ‘${e2}’ नंतर`; } }
      return T('वर्णानुक्रम म्हणजे शब्दकोशाची रांग: आधी स्वर (अ आ इ ई उ ऊ ए ऐ ओ औ), मग व्यंजने (क ख ग … ळ). पहिले अक्षर सारखे असेल तर त्याची मात्रा पाहा: अ, ा, ि, ी, ु, ू, े, ै, ो, ौ — जशी वर्गाची रांग उंचीने लागते.', null,
        'सगळ्या शब्दांचे पहिले अक्षर एकच असेल तर फक्त मात्रा पाहा; मात्राही सारखी असेल तर दुसरे अक्षर.',
        o ? `पर्याय ${o[0]} ‘${o[1]}’ खरे तर क्रमात ${AKN[o[2]] || o[2] + 1 + 'वे'} स्थान घेतो${why}. ${sameC ? 'मात्रांचा क्रम उलटा घेतला की हीच चूक होते.' : 'फक्त पहिले अक्षर नाही, पहिला फरक जिथे आहे ते अक्षर पाहा.'}` : 'मात्रांचा क्रम उलटा घेणे ही नेहमीची चूक: े, ै आधी, मग ो, ौ.',
        'मात्रांचा क्रम एकदा म्हणून घ्या — का, कि, की, कु, कू, के, कै, को, कौ.');
    }),
    mrJumble: M(q => {
      const a = A(q), gs = genSteps(q), meanQ = /अर्थ ओळखा/.test(Q(q));
      if (meanQ) {
        const J = LB().JUMBLE3 || [], o = W(q).map(([k, v]) => [k, v, J.find(r => r[3] === v)]).find(x => x[2]);
        return T('हे दोन पायऱ्यांचे कोडे आहे: आधी अक्षरांची रांग लावून शब्द बनवायचा, मग त्याच्या सुरुवातीच्या अक्षरांनी बनलेल्या छोट्या शब्दाचा अर्थ सांगायचा.', null,
          'आधी ओळखीचा पूर्ण शब्द शोधा; मग पहिली अक्षरे वेगळी करून त्यांचा समानार्थी शब्द आठवा.',
          o ? `पर्याय ${o[0]} ‘${o[1]}’ हा ‘${o[2][2]}’ चा अर्थ आहे (${o[2][0]} मधून) — इथे शब्द वेगळा आहे.` : 'पूर्ण शब्दाचा अर्थ नाही, त्याच्या पहिल्या अक्षरांनी बनलेल्या शब्दाचा अर्थ विचारला आहे.',
          'दोन पायऱ्या लिहून काढा: शब्द → पहिली अक्षरे → अर्थ.');
      }
      const o = W(q)[0];
      return T('अक्षरे जुळवणे म्हणजे फाटलेले चित्र जोडणे: तुकडे तेच, फक्त योग्य जागी लावायचे. सगळ्या पर्यायांत अक्षरे सारखीच — फरक फक्त क्रमात.', null,
        'प्रत्येक पर्याय मोठ्याने वाचा — जो खरा, ओळखीचा शब्द वाटतो तोच. सुरुवातीला येऊ शकणारे अक्षर (जोडाक्षर नाही, मात्रा नसलेले) आधी शोधा.',
        o ? `पर्याय ${o[0]} ‘${o[1]}’ मध्ये अक्षरे तीच आहेत, पण असा शब्द मराठीत नाही. अक्षरे जुळली एवढे पुरेसे नाही — शब्दाला अर्थ हवा.` : 'अक्षरे जुळली एवढे पुरेसे नाही — शब्दाला अर्थ हवा.',
        'पर्याय वाचा, अर्थ असलेला शब्द निवडा; अक्षरे मोजून खात्री करा.');
    }),
    mrJumblePos: M(q => {
      const a = A(q), gs = genSteps(q);
      if (/बनत नाही/.test(Q(q))) {
        return T('प्रत्येक अक्षरगट हा एका शब्दाचा फाटलेला कागद आहे. तीन गटांपासून पूर्ण शब्द बनतो; एका गटात एक तुकडा वेगळा (चुकीची मात्रा) आहे म्हणून तो जुळत नाही.', null,
          'प्रत्येक गटातून शब्द बनवून पाहा — जो लगेच बनतो तो खोडा. अडलेल्या गटात एखादी मात्रा बदलली की शब्द बनतो का ते पाहा.',
          gs[1] ? `${gs[1]} एका मात्रेचा फरक पुरतो — म्हणून प्रत्येक अक्षर नीट पाहा.` : 'एका मात्रेचा फरक पुरतो — प्रत्येक अक्षर नीट पाहा.',
          'जे गट जुळतात त्यांचे शब्द बाजूला लिहा; उरलेला गट उत्तर.');
      }
      const word = ((gs[0] || '').match(/:\s*(\S+)/) || [])[1], ak = word && LG().aksharas ? LG().aksharas(word) : null;
      const o = ak && W(q).map(([k, v]) => [k, v, ak.indexOf(v)]).find(x => x[2] >= 0), back = /शेवटून/.test(Q(q));
      return T('आधी अक्षरांची रांग लावून पूर्ण शब्द बनवायचा, मग रांगेतले मूल मोजतो तसे अक्षर मोजायचे. “शेवटून” असेल तर मोजणी शेवटच्या अक्षरापासून — शेवटचे अक्षर म्हणजे “पहिले”.', null,
        'शब्दाची अक्षरे वेगळी लिहा (हा – त – रु – मा – ल) आणि खाली 1, 2, 3 क्रमांक घाला; ' + (back ? 'शेवटून मोजत असाल तर क्रमांक उजवीकडून लावा.' : 'मग विचारलेला क्रमांक वाचा.'),
        o ? `पर्याय ${o[0]} ‘${o[1]}’ हे शब्दातले ${AKN[back ? ak.length - 1 - o[2] : o[2]] || ''} अक्षर आहे${back ? ' (शेवटून)' : ''} — विचारलेले नाही. ${back ? 'सुरुवातीपासून मोजले की हीच चूक होते.' : 'मोजताना एक अक्षर सुटले की हीच चूक होते.'}` : 'जोडाक्षर एकच अक्षर मोजा; मोजणी कुठून (सुरुवात / शेवट) ते आधी ठरवा.',
        'बोटावर मोजा; “शेवटून” शब्दाकडे लक्ष ठेवा.');
    }),
    mrOrderFill: M(q => {
      const order = ((genSteps(q)[0] || '').split(':')[1] || '').split(',').map(x => x.trim()).filter(Boolean), o = W(q)[0];
      const lab = {}; for (const m of Q(q).matchAll(/\(([अबकडइई])\)\s*(\S+)/g)) lab[m[1]] = m[2];
      const seq = o && o[1].split(/,\s*/).map(x => lab[x]).filter(Boolean), fillQ = /‘\?’ च्या जागी/.test(Q(q)), first = order[0] && order[0][0], far = fillQ && W(q).find(([, v]) => v[0] !== first);
      return T('वर्णानुक्रम म्हणजे शब्दकोशाची रांग: पहिले अक्षर सारखे असेल तर मात्रा ठरवते — अ, ा, ि, ी, ु, ू, े, ै, ो, ौ. ही रांग बदलत नाही, जसे आठवड्याचे वार.', null,
        'आधी सर्वांत पहिला शब्द ठरवा आणि तो पहिल्या जागी नसलेले पर्याय खोडा — बहुधा एक-दोन पर्यायच उरतात.',
        far ? `पर्याय ${far[0]} ‘${far[1]}’ चे पहिले अक्षर ‘${far[1][0]}’ — रांगेतले सगळे शब्द ‘${first}’ ने सुरू होतात, म्हणून तो मधल्या जागी येऊच शकत नाही. मग फक्त मात्रा पाहा.` : seq && seq.length === order.length ? `पर्याय ${o[0]} (${o[1]}) प्रमाणे रांग ‘${seq.join(', ')}’ होते — पण मात्रांच्या क्रमाने ती ‘${order.join(', ')}’ हवी.` : 'मात्रांचा क्रम उलटा घेणे ही नेहमीची चूक — े, ै आधी, मग ो, ौ.',
        'मात्रांचा क्रम ओठांवर ठेवा: का, कि, की, कु, कू, के, कै, को, कौ.');
    }),

    // ═════════════ मराठी — व्याकरण ═════════════
    mrGender: M(q => {
      const GEN = LB().GEN || [], a = A(q), s = Q(q);
      if (/नपुंसकलिंगी/.test(s)) {
        const o = W(q).map(([k, v]) => [k, v, GEN.some(p => p[0] === v) ? 'तो' : GEN.some(p => p[1] === v) ? 'ती' : null]).find(x => x[2]);
        return T('लिंग ओळखायची सोपी कसोटी: शब्दापुढे तो / ती / ते लावून पाहा. तो = पुल्लिंगी, ती = स्त्रीलिंगी, ते = नपुंसकलिंगी — जसे “ते पुस्तक”.', [`‘ते ${a}’ असे म्हणतो`, `म्हणून ‘${a}’ नपुंसकलिंगी`],
          'प्रत्येक पर्यायापुढे “तो / ती / ते” म्हणून पाहा — “ते” बसतो तोच.',
          o ? `पर्याय ${o[0]} ‘${o[1]}’ — आपण ‘${o[2]} ${o[1]}’ म्हणतो, म्हणून तो ${o[2] === 'तो' ? 'पुल्लिंगी' : 'स्त्रीलिंगी'}.` : 'प्राण्याचे नाव असले की ते नपुंसकलिंगी असे नाही — “तो घोडा”, “ती गाय”.',
          'तो / ती / ते कसोटी 2 सेकंदात लागते — प्रत्येक पर्यायावर लावा.');
      }
      if (/चुकीची जोडी/.test(s)) {
        const [m, f] = a.split(/\s*–\s*/), right = (GEN.find(p => p[0] === m) || [])[1], fo = (GEN.find(p => p[1] === f) || [])[0];
        return T('पुल्लिंगी-स्त्रीलिंगी जोडी म्हणजे एकाच प्रकारचा नर आणि मादी: राजा – राणी, बैल – गाय. जोडीतले दोघे एकाच जातीचे हवेत.',
          right ? [`‘${m}’ चे स्त्रीलिंगी रूप: ‘${right}’`, `पर्यायात ‘${f}’ दिले आहे${fo ? ` — ते ‘${fo}’ चे स्त्रीलिंग` : ''}`, `म्हणून चुकीची जोडी: ${a}`] : null,
          'प्रत्येक जोडीत पहिल्या शब्दाचे स्त्रीलिंग मनात म्हणा आणि दुसऱ्याशी जुळवा.',
          'बैल – गाय, उंट – सांडणी, बोकड – शेळी अशा वेगळ्या दिसणाऱ्या जोड्या बरोबर आहेत; शेवट बदलत नाही म्हणून त्या चूक नाहीत.',
          'प्रश्न “चुकीची जोडी” विचारतो — बरोबर जोडी निवडू नका.');
      }
      const m = qw(q), o = W(q).map(([k, v]) => [k, v, (GEN.find(p => p[1] === v) || [])[0]]).find(x => x[2]);
      return T('स्त्रीलिंगी रूप म्हणजे त्याच प्रकारची मादी / स्त्री: घोडा – घोडी, लेखक – लेखिका. कधी शेवट बदलतो (ा → ी, क → िका, ण जोडणे), कधी पूर्ण वेगळा शब्द येतो (बैल – गाय).',
        [`‘${m}’ (पुल्लिंगी) — याच प्रकारची स्त्री/मादी कोण?`, `‘${a}’ ✔`],
        'शेवटाचे नमुने: ा → ी (घोडा – घोडी), अक → इका (लेखक – लेखिका), ई → ईण (माळी – माळीण).',
        o ? `पर्याय ${o[0]} ‘${o[1]}’ स्त्रीलिंगी आहे, पण तो ‘${o[2]}’ चा — ‘${m}’ चा नाही. नुसता स्त्रीलिंगी शब्द चालत नाही, जोडी हवी.` : 'नुसता स्त्रीलिंगी शब्द चालत नाही, त्याच शब्दाची जोडी हवी.',
        'जोड्या जोडीनेच पाठ करा: मोर – लांडोर, उंट – सांडणी.');
    }),
    mrNumber: M(q => {
      const NUM = LB().NUM || [], a = A(q), toSing = /एकवचन कोणते/.test(Q(q)), w = qw(q);
      const [s, p] = toSing ? [a, w] : [w, a], known = NUM.some(x => x[0] === s && x[1] === p);
      const fake = W(q).find(([, v]) => !NUM.some(x => x[0] === v || x[1] === v));
      return T('वचन म्हणजे किती: एक वस्तू = एकवचन, अनेक = अनेकवचन. “एक ___, दोन ___” असे म्हणून पाहिले की कानच खरे रूप सांगतो — रोज बोलण्यात आपण तेच वापरतो.',
        known ? [`म्हणून पाहा: “एक ${s}, दोन ${p}”`, `${s} (एकवचन) – ${p} (अनेकवचन)`] : null,
        `“एक ___ / अनेक ___” असे प्रत्येक पर्यायासोबत म्हणा — मराठीत ऐकलेले रूप तेच. ई ने संपणारे स्त्रीलिंगी शब्द ‘या’ घेतात (नदी – नद्या), आ ने संपणारे पुल्लिंगी ‘े’ घेतात (घोडा – घोडे).`,
        fake ? `पर्याय ${fake[0]} ‘${fake[1]}’ असे रूप मराठीत बोललेच जात नाही — नुसती शेवटची मात्रा बदलून अनेकवचन बनत नाही.` : 'प्रश्न एकवचन मागतो की अनेकवचन ते आधी पाहा — उलटे रूप निवडणे ही नेहमीची चूक.',
        'मनात “एक / अनेक” म्हणा — दोन सेकंदात उत्तर.');
    }),
    mrTense: M(q => {
      const TS = LB().TENSE || {}, a = A(q), tOf = s => Object.keys(TS).find(k => TS[k].includes(s)), HINT = { 'भूतकाळ': 'क्रिया होऊन गेली (काल / आधी)', 'वर्तमानकाळ': 'क्रिया आता किंवा नेहमी घडते', 'भविष्यकाळ': 'क्रिया पुढे घडणार (उद्या / नंतर)' };
      const verb = s => (String(s).replace(/[.!?"]/g, '').trim().split(/\s+/).pop() || '');
      if (/या वाक्याचा काळ/.test(Q(q))) {
        const s = qw(q), k = tOf(s);
        return T('काळ म्हणजे क्रिया केव्हा घडली: झाली (भूतकाळ), घडते (वर्तमानकाळ), घडेल (भविष्यकाळ). हे वाक्याच्या शेवटचे क्रियापद सांगते — जसे घड्याळाचे काटे वेळ सांगतात.',
          k === a ? [`वाक्याच्या शेवटचे क्रियापद: ‘${verb(s)}’`, `‘${verb(s)}’ — ${HINT[k]}`, `म्हणून ${k}`] : null,
          'वाक्याच्या सुरुवातीला “काल”, “आज/रोज”, “उद्या” लावून पाहा — जो शब्द बसतो तो काळ.',
          '“काळ नाही” हा पर्याय फसवा आहे: प्रत्येक पूर्ण वाक्यात क्रियापद असते आणि त्याचा काळ असतोच. “रोज”, “नेहमी” असे शब्द नसले तरी क्रियापदाचा शेवटच काळ सांगतो.',
          'फक्त शेवटचे क्रियापद पाहा: ला/ली/ले = झाले, तो/ते/तात = घडते, ईल/तील/ऊ = घडेल.');
      }
      const k = (Q(q).match(/खालीलपैकी (\S+?)ी वाक्य/) || [])[1], o = W(q).map(([kk, v]) => [kk, v, tOf(v)]).find(x => x[2] && x[2] !== k);
      return T('काळ म्हणजे क्रिया केव्हा घडली: झाली (भूतकाळ), घडते (वर्तमानकाळ), घडेल (भविष्यकाळ). वाक्याच्या शेवटचे क्रियापद हा घड्याळाचा काटा — तो वेळ सांगतो.',
        k && tOf(a) === k ? [`विचारले आहे: ${k}`, `‘${a}’ — क्रियापद ‘${verb(a)}’: ${HINT[k]}`, `म्हणून हे ${k}ी वाक्य`] : null,
        'प्रत्येक वाक्यापुढे “काल / रोज / उद्या” लावून पाहा — विचारलेल्या काळाचा शब्द बसतो तेच वाक्य.',
        o ? `पर्याय ${o[0]} ‘${o[1]}’ — क्रियापद ‘${verb(o[1])}’: ${HINT[o[2]]}, म्हणून ते ${o[2]}ी वाक्य आहे, ${k || ''}ी नाही.` : 'वाक्यातल्या इतर शब्दांवरून नाही, शेवटच्या क्रियापदावरून काळ ठरवा.',
        'चार वाक्यांचे फक्त शेवटचे शब्द वाचा — काळ लगेच दिसतो.');
    }),
    mrPron: M(q => {
      const s = lastLine(q), list = ((genSteps(q)[0] || '').split(':')[1] || '').split(',').map(x => x.trim()).filter(Boolean);
      const n = list.length, other = s.replace(/[".,!?“”]/g, ' ').split(/\s+/).filter(t => t && !PRON_MR.has(t))[0];
      return T('सर्वनाम म्हणजे नामाचा बदली खेळाडू: “राजू शाळेत गेला; तो लवकर आला” — इथे “तो” राजूच्या जागी आला. मी, तू, तो, ती, आम्ही, तुम्ही, आपण, मला, त्याला, स्वतः … ही सर्वनामे.', null,
        'वाक्यातला प्रत्येक शब्द विचारा: हा कोणाच्या नावाऐवजी आला आहे का? मला, त्याला, तिने अशी रूपेही सर्वनामेच — तीही मोजा.',
        `${other ? `‘${other}’ सारखे इतर शब्द (नाम, क्रियापद, जोडणारे शब्द) सर्वनाम नाहीत. ` : ''}मला, तुला, त्याने अशी बदललेली रूपे सोडून देणे ही नेहमीची चूक — त्यांनाही मोजा${n ? `; इथे एकूण ${MRN[n] || n}` : ''}.`,
        'वाक्यातली सर्वनामे पेन्सिलने गोल करा, मग मोजा — दोनदा आलेले दोनदा मोजा.');
    }),
    mrAdj: M(q => {
      const s = qw(q), row = (LB().ADJ_S || []).find(r => r[0] === s), a = A(q), wantN = /विशेष्य/.test(Q(q));
      const steps = row && a === (wantN ? row[2] : row[1]) ? [`‘${row[1]}’ हा शब्द कसा/कोणता? हे सांगतो — म्हणून विशेषण`, `तो ‘${row[2]}’ बद्दल सांगतो — म्हणून ‘${row[2]}’ विशेष्य`, `विचारले: ${wantN ? 'विशेष्य' : 'विशेषण'} → ${a}`] : null;
      return T('विशेषण म्हणजे नामाचा दागिना: “थंड वारा” — ‘थंड’ वाऱ्याचे वर्णन करते. ज्याचे वर्णन केले ते नाम म्हणजे विशेष्य. दागिना = विशेषण, दागिना घातलेला = विशेष्य.', steps,
        'नामाला “कसा? कोणता? किती?” विचारा — उत्तर देणारा शब्द विशेषण, आणि ज्याला प्रश्न विचारला ते विशेष्य.',
        row ? `पर्याय ‘${wantN ? row[1] : row[2]}’ हा ${wantN ? 'विशेषण (वर्णन करणारा)' : 'विशेष्य (ज्याचे वर्णन केले)'} आहे — विचारलेला उलटा भाग. विशेषण आणि विशेष्य यांची अदलाबदल ही नेहमीची चूक.` : 'विशेषण आणि विशेष्य यांची अदलाबदल ही नेहमीची चूक.',
        'आधी वर्णन करणारा शब्द आणि ज्याचे वर्णन केले ती जोडी शोधा, मग प्रश्न पाहा.');
    }),
    mrPunct: M(q => {
      const a = A(q), CONF = { 'स्वल्पविराम': 'पूर्णविराम', 'पूर्णविराम': 'स्वल्पविराम', 'अर्धविराम': 'अपूर्णविराम', 'अपूर्णविराम': 'अर्धविराम', 'एकेरी अवतरणचिन्ह': 'दुहेरी अवतरणचिन्ह', 'दुहेरी अवतरणचिन्ह': 'एकेरी अवतरणचिन्ह', 'प्रश्नचिन्ह': 'उद्गारचिन्ह', 'उद्गारचिन्ह': 'प्रश्नचिन्ह' };
      const SIGN = { 'स्वल्पविराम': ',', 'पूर्णविराम': '.', 'अर्धविराम': ';', 'अपूर्णविराम': ':', 'एकेरी अवतरणचिन्ह': "' '", 'दुहेरी अवतरणचिन्ह': '" "', 'प्रश्नचिन्ह': '?', 'उद्गारचिन्ह': '!', 'संयोगचिन्ह': '-' };
      if (/नाव काय/.test(Q(q))) {
        const c = CONF[a], o = c && W(q).find(([, v]) => v === c);
        return T('विरामचिन्हे म्हणजे वाक्याचे वाहतूक-दिवे: स्वल्पविराम (,) थोडे थांबा, पूर्णविराम (.) पूर्ण थांबा, प्रश्नचिन्ह (?) विचारा, उद्गारचिन्ह (!) भावना दाखवा.', null,
          'नावातच अर्थ आहे: स्वल्प = थोडा, अर्ध = अर्धा, पूर्ण = पूर्ण थांबणे.',
          o ? `पर्याय ${o[0]} ‘${o[1]}’ चे चिन्ह ‘${SIGN[o[1]] || ''}’ आहे — दिसायला जवळचे, पण नाव वेगळे. ${/अर्ध|अपूर्ण/.test(a) ? 'अर्धविराम ; (वर बिंदू, खाली स्वल्पविराम), अपूर्णविराम : (दोन बिंदू).' : ''}` : 'दिसायला सारखी चिन्हे (; आणि :, \' आणि ") नीट पाहा.',
          'चिन्ह आणि नाव जोडीने लिहून पाठ करा.');
      }
      const s = qw(q), ask = /\?/.test(a), exc = /!/.test(a), qwd = (s.match(/(काय|कुठे|कोठे|केव्हा|कधी|का|कोण|किती|कसा|कशी|कसे)(?![\p{L}\p{M}])/u) || [])[1], ew = (s.match(/^(\S+?)[!,]?\s/) || [])[1];
      return T('वाक्याच्या शेवटचे चिन्ह वाक्याचा प्रकार सांगते: माहिती देणारे वाक्य → पूर्णविराम (.), प्रश्न विचारणारे → प्रश्नचिन्ह (?), आनंद/दुःख/आश्चर्य → उद्गारचिन्ह (!).',
        [ask ? `वाक्य प्रश्न विचारते${qwd ? ` (‘${qwd}’ हा प्रश्नशब्द)` : ''}` : exc ? `वाक्य भावना दाखवते${ew ? ` (‘${ew}’ — आनंद / आश्चर्य / दुःख)` : ''}` : 'वाक्य फक्त माहिती देते, प्रश्न किंवा भावना नाही', `म्हणून शेवटी: ${a}`],
        'वाक्य मोठ्याने म्हणा: आवाज वर जातो (प्रश्न), जोरात येतो (भावना) की शांत संपतो (माहिती)?',
        ask ? 'वाक्य लांब असले तरी स्वल्पविराम शेवटी येत नाही; प्रश्नशब्द असेल तर प्रश्नचिन्हच.' : exc ? 'आनंद, आश्चर्य, कौतुक दाखवणाऱ्या वाक्याला पूर्णविराम देणे ही चूक — भावना असली की उद्गारचिन्ह (!).' : 'प्रत्येक वाक्याला प्रश्नचिन्ह किंवा उद्गारचिन्ह लावू नका — माहिती देणारे साधे वाक्य पूर्णविरामाने संपते.',
        'प्रश्नशब्द आहे का, भावना आहे का — दोन प्रश्न विचारा, उत्तर मिळते.');
    }),
    mrClassFind: M(q => {
      const a = A(q), s = lastLine(q), cls = (Q(q).match(/वाक्यातील (\S+) कोणते/) || [])[1] || (/विशेषणे/.test(Q(q)) ? 'विशेषण' : '');
      const toks = s.replace(/[".,!?]/g, '').split(/\s+/), lastTok = toks[toks.length - 1];
      const o = W(q).find(([, v]) => PRON_MR.has(v) || v === lastTok), oc = o && (PRON_MR.has(o[1]) ? 'सर्वनाम (नावाऐवजी आलेला शब्द)' : 'क्रियापद (वाक्य पूर्ण करणारा शब्द)');
      return T('वाक्यातला प्रत्येक शब्द एक काम करतो: नाम = नाव (व्यक्ती, वस्तू, जागा), सर्वनाम = नावाऐवजी (मी, तो, आपण), विशेषण = नामाचे वर्णन (लाल, दोन, गोड), क्रियापद = क्रिया सांगून वाक्य पूर्ण करणारे (खातो, गेलो).', null,
        cls === 'विशेषण' ? 'प्रत्येक नामाला “कसा? कोणता? किती?” विचारा — उत्तर देणारा शब्द विशेषण (संख्या सुद्धा: दोन, पाच).' : cls === 'क्रियापद' ? 'वाक्य पूर्ण करणारा, क्रिया सांगणारा शब्द शोधा — तो बहुधा शेवटी असतो.' : cls === 'सर्वनाम' ? 'मी, तू, तो, ती, आम्ही, आपण, त्याला … अशा यादीतला शब्द शोधा.' : '“कोण? काय?” विचारा — उत्तरात येणारे नाव म्हणजे नाम.',
        o && !(cls && oc.startsWith(cls)) ? `पर्याय ${o[0]} ‘${o[1]}’ हा ${oc} आहे — ${cls || 'विचारलेली जात'} नाही.${/विशेषणे/.test(Q(q)) ? '' : ''}` : (cls === 'विशेषण' ? 'संख्या (दोन, पाच) सुद्धा विशेषणे आहेत — त्यांना सोडणे ही नेहमीची चूक.' : 'प्रत्यय लागला (राजूने, शाळेत) तरी नाम नामच राहते.'),
        'प्रत्येक शब्दाखाली त्याची जात छोट्या अक्षरात लिहा (ना / स / वि / क्रि) — उत्तर लगेच दिसते.');
    }),
    mrJati: M(q => {
      const o = W(q).find(([, v]) => /(नी|ने|ला|ना|त|वर|चा|ची|चे|तून|साठी)$/.test(v) && v.length > 3), qx = /‘ ’ मधील शब्दाची जात/.test(Q(q)) ? ((lastLine(q).match(/‘([^’]+)’/) || [])[1] || '') : '', a = A(q);
      const JT = { 'विशेषण': `‘${qx}’ नामासोबत येतो म्हणून नामच वाटतो — पण तो नामाचे वर्णन करतो (कसा? कोणता? किती?), म्हणून विशेषण.`, 'नाम': /(ने|नी|ला|ना|त|वर|चा|ची|चे|तून|साठी)$/.test(qx) ? `‘${qx}’ ला प्रत्यय लागला म्हणून तो वेगळा वाटतो — पण प्रत्यय काढला तरी ते एखाद्याचे नावच आहे, म्हणून नाम.` : `‘${qx}’ “कोण? / काय?” याचे उत्तर देतो — व्यक्ती, वस्तू, प्राणी किंवा जागेचे नाव, म्हणून नाम. शेजारचा वर्णन करणारा शब्द विशेषण असतो, नाम नाही.`, 'सर्वनाम': `‘${qx}’ कोणाच्या तरी नावाऐवजी आला आहे — नाव नाही, म्हणून सर्वनाम.`, 'क्रियापद': `‘${qx}’ क्रिया सांगून वाक्य पूर्ण करतो, म्हणून क्रियापद — तो नाम नाही.` };
      return T('शब्दाची जात त्याच्या कामावरून ठरते, दिसण्यावरून नाही: नाम = नाव, सर्वनाम = नावाऐवजी, विशेषण = वर्णन, क्रियापद = क्रिया. जसे वर्गात प्रत्येकाचे काम ठरलेले.', null,
        'प्रत्येक शब्द छोट्या वाक्यात वापरा: “हे ___ आहे” (नाम), “___ आंबा” (विशेषण), “तो ___” (क्रियापद).',
        qx && JT[a] ? JT[a] : o ? `पर्याय ${o[0]} ‘${o[1]}’ ला प्रत्यय लागला आहे म्हणून तो वेगळा वाटतो — पण प्रत्यय लागला तरी जात बदलत नाही (ढगांनी = ढग + नी → नामच).` : 'प्रत्यय लागलेला शब्द वेगळा वाटतो, पण जात बदलत नाही.',
        'प्रत्यय काढून मूळ शब्द पाहा, मग जात ठरवा.');
    }),
    mrGender2: M(q => {
      const a = A(q), s = Q(q);
      if (/लिंग ओळखा/.test(s)) {
        const w = qw(q), o = W(q).find(([, v]) => v === 'उभयलिंग');
        return T('लिंग ओळखायची कसोटी: नामापुढे तो / ती / ते लावा. तो = पुल्लिंग, ती = स्त्रीलिंग, ते = नपुंसकलिंग. कानाला जे खरे वाटते तेच — जसे “ती सायकल”, “ते विमान”.', null,
          `“तो ${w} / ती ${w} / ते ${w}” — तिन्ही म्हणून पाहा; रोज बोलण्यात ऐकलेले एकच असते.`,
          o ? `पर्याय ${o[0]} ‘उभयलिंग’ फसवा आहे — तो दोन्ही लिंगांत चालणाऱ्या थोड्या शब्दांसाठीच; इथे ‘${TOS[a] || ''} ${w}’ असे एकच रूप बसते.` : 'वस्तू निर्जीव आहे म्हणून ती नपुंसकलिंगी असे नाही — “तो दिवा”, “ती खुर्ची”.',
          'तो / ती / ते कसोटी दोन सेकंदांत लागते.');
      }
      const want = (s.match(/(पुल्लिंगी|स्त्रीलिंगी|नपुंसकलिंगी) शब्द/) || [])[1];
      return T('लिंग ओळखायची कसोटी: शब्दापुढे तो / ती / ते लावा. तो = पुल्लिंग, ती = स्त्रीलिंग, ते = नपुंसकलिंग. वस्तू निर्जीव असली तरी तिचे लिंग ठरलेले असते (तो दिवा, ती खुर्ची, ते पुस्तक).', null,
        'प्रत्येक पर्यायापुढे तो / ती / ते म्हणून पाहा' + (want ? ` — “${want === 'पुल्लिंगी' ? 'तो' : want === 'स्त्रीलिंगी' ? 'ती' : 'ते'}” बसतो तोच.` : '; वेगळा बसणारा एकच असतो.'),
        `${(() => { const g = W(q).find(([, v]) => LINGW[v]); return g ? `पर्याय ${g[0]} — आपण ‘${LINGW[g[1]]} ${g[1]}’ म्हणतो, म्हणून हा शब्द ${LNAME[LINGW[g[1]]]}. ` : ''; })()}शब्दाचा शेवट (ा, ी) पाहून लिंग ठरवू नका — “पाणी” नपुंसकलिंगी, “मोती” पुल्लिंगी.`,
        'शेवटावरून नाही, तो / ती / ते कसोटीवरून ठरवा.');
    }),
    mrTenseForm: M(q => {
      const a = A(q), want = (Q(q).match(/\((भूतकाळ|वर्तमानकाळ|भविष्यकाळ)\)/) || [])[1];
      const tOf = v => (/(ला|ली|ले)$/.test(v) ? 'भूतकाळ' : /(तो|ते|तात)$/.test(v) ? 'वर्तमानकाळ' : /(ेल|तील|ईल)$/.test(v) ? 'भविष्यकाळ' : null);
      const same = W(q).find(([, v]) => tOf(v) && tOf(v) === tOf(a)), diff = W(q).find(([, v]) => tOf(v) && tOf(v) !== want), KE = { 'भूतकाळ': 'भूतकाळाचे', 'वर्तमानकाळ': 'वर्तमानकाळाचे', 'भविष्यकाळ': 'भविष्यकाळाचे' };
      const sent = lastLine(q), subj = [['माझा भाऊ', 'एक मुलगा'], ['माझी बहीण', 'एक मुलगी'], ['आमचे मित्र', 'अनेक जण'], ['सगळे खेळाडू', 'अनेक जण'], ['राजू', 'एक मुलगा'], ['सोहम', 'एक मुलगा'], ['मीना', 'एक मुलगी'], ['सई', 'एक मुलगी']].find(x => sent.startsWith(x[0]));
      const who = v => (/(तील|तात|ले)$/.test(v) ? 'अनेकांसाठी (ते / ती सगळे)' : /(ला|तो)$/.test(v) ? 'एका मुलासाठी (तो)' : /(ली|ते)$/.test(v) ? 'एका मुलीसाठी (ती)' : 'एकासाठी (तो / ती)');
      return T('क्रियापदाचे रूप दोन गोष्टींवर ठरते: काळ (केव्हा) आणि कर्ता (कोण — एक मुलगा, एक मुलगी, की अनेक). काळ आणि कर्ता दोन्ही जुळले तरच रूप बरोबर — जसे बूट योग्य मापाचा आणि योग्य पायाचा हवा.', null,
        'आधी कंसातल्या काळाची रूपे वेगळी करा; मग कर्ता एक की अनेक, मुलगा की मुलगी ते पाहून एक निवडा.',
        same ? `पर्याय ${same[0]} ‘${same[1]}’ हेही ${KE[tOf(a)]} रूप आहे, पण ते ${who(same[1])}. ${subj ? `वाक्यातला कर्ता ‘${subj[0]}’ — ${subj[1]}` : 'वाक्यातला कर्ता पाहा'}, म्हणून ‘${a}’.` : diff ? `पर्याय ${diff[0]} ‘${diff[1]}’ हे ${KE[tOf(diff[1])]} रूप — कंसात ${want || ''} मागितला आहे.` : 'काळ जुळला म्हणून थांबू नका; कर्त्याशीही जुळवा.',
        'उत्तर ठेवून वाक्य पूर्ण वाचा — कानाला खरे वाटले तरच खूण.');
    }),

    // ═════════════ मराठी — वाक्प्रचार, म्हणी, अलंकारिक शब्द ═════════════
    mrIdiom: M(q => {
      const B = LB(), a = A(q), fill = /योग्य वाक्प्रचार निवडा/.test(Q(q)), IM = B.IDIOM || [];
      const o = W(q).map(([k, v]) => [k, v, fill ? (IM.find(x => x[0] === v) || [])[1] : (IM.find(x => x[1] === v) || [])[0]]).find(x => x[2]);
      return T('वाक्प्रचार म्हणजे शब्दांचा ठरलेला, लपलेला अर्थ: “पोटात कावळे ओरडणे” म्हणजे खरे कावळे नव्हेत, तर खूप भूक लागणे. शब्दशः अर्थ घेतला की चुकते.', null,
        fill ? 'वाक्यातला प्रसंग (भूक, भीती, आनंद …) ओळखा; मग ज्या वाक्प्रचाराचा अर्थ त्या भावनेचा आहे तो निवडा.' : 'वाक्प्रचार एका छोट्या प्रसंगात वापरून पाहा — कोणता अर्थ बसतो ते लगेच कळते.',
        o ? (fill ? `पर्याय ${o[0]} ‘${o[1]}’ म्हणजे ${o[2]} — वाक्यातल्या प्रसंगाशी जुळत नाही.` : `पर्याय ${o[0]} (${o[1]}) हा ‘${o[2]}’ चा अर्थ आहे — दुसऱ्या वाक्प्रचाराचा.`) : 'शब्दशः अर्थ घेऊ नका; ठरलेला अर्थ आठवा.',
        'वाक्प्रचार अर्थासह आणि एका वाक्यासह पाठ करा.');
    }),
    mrProverb: M(q => {
      const B = LB(), a = A(q), comp = /म्हण पूर्ण करा/.test(Q(q));
      if (comp) {
        const o = W(q).map(([k, v]) => [k, v, (B.PROV || []).find(p => p[1] === v)]).find(x => x[2]);
        return T('म्हण म्हणजे अनुभवाने तयार झालेले छोटे शहाणे वाक्य. तिचे दोन्ही भाग ठरलेले असतात — जसे गाण्याच्या दोन ओळी. पहिला भाग ऐकला की दुसरा आठवायला हवा.', null,
          'प्रत्येक पर्याय पहिल्या भागापुढे जोडून मोठ्याने म्हणा — ऐकलेली, अर्थपूर्ण म्हण तीच.',
          o ? `पर्याय ${o[0]} ‘${o[1]}’ हा ‘${o[2][0]} ${o[2][1]}’ या दुसऱ्या म्हणीचा भाग आहे.` : 'दुसऱ्या म्हणीचा उत्तरार्ध जोडणे ही नेहमीची चूक.',
          'म्हणी पूर्ण आणि अर्थासह पाठ करा.');
      }
      const o = W(q).map(([k, v]) => [k, v, (B.PROV_MEAN || []).find(p => p[1] === v)]).find(x => x[2]);
      return T('म्हणीचा अर्थ शब्दांत लपलेला धडा असतो: “गर्वाचे घर खाली” — खरे घर नव्हे, गर्विष्ठ माणूस शेवटी हरतो. म्हणीमागची छोटी गोष्ट डोळ्यांसमोर आणा.', null,
        'म्हणीतला मुख्य शब्द (गर्व, थेंब, अति …) पकडा आणि तोच विचार असलेला अर्थ निवडा.',
        o ? `पर्याय ${o[0]} (${o[1]}) हा ‘${o[2][0]}’ या म्हणीचा अर्थ आहे — दुसऱ्या म्हणीचा.` : 'शब्दशः अर्थ घेऊ नका; म्हणीमागचा धडा पाहा.',
        'म्हण → तिच्यातला मुख्य शब्द → धडा, असे लक्षात ठेवा.');
    }),
    mrAlank: M(q => {
      const B = LB(), a = A(q), pick = /अलंकारिक शब्द ओळखा/.test(Q(q));
      if (pick) {
        const o = W(q)[0];
        return T('अलंकारिक शब्द म्हणजे सजवलेला शब्द: त्यात एखादे चित्र किंवा गोष्ट लपलेली असते — कुंभकर्ण (खूप झोपणारा), मृगजळ (खोटा आभास). साधा शब्द जसा दिसतो तसाच अर्थ देतो.',
          [`‘${a}’ — शब्दशः अर्थ वेगळा, खरा अर्थ: ${mrMean(a) || 'लपलेला'}`, `म्हणून ‘${a}’ अलंकारिक शब्द`],
          'प्रत्येक शब्दाला विचारा: याचा अर्थ शब्दांतच स्पष्ट आहे का? स्पष्ट असेल तर साधा शब्द.',
          o ? `पर्याय ${o[0]} ‘${o[1]}’ हा साधा शब्द आहे — त्याचा अर्थ शब्दांतच दिसतो, काही लपलेले नाही.` : 'जोडशब्द दिसला म्हणून तो अलंकारिक नसतो.',
          'अलंकारिक शब्द अर्थासह पाठ करा.');
      }
      const o = W(q).map(([k, v]) => [k, v, (B.ALANK || []).find(p => p[1] === v)]).find(x => x[2]);
      return T('अलंकारिक शब्दात एक चित्र लपलेले असते: “उंबराचे फूल” क्वचितच दिसते, म्हणून क्वचित भेटणारी व्यक्ती. चित्र समजले की अर्थ आपोआप कळतो.', null,
        'शब्दातले चित्र डोळ्यांसमोर आणा (कुंभकर्ण झोपला, लंकेची पार्वती दागिन्यांशिवाय) आणि त्याचा गुण असलेला अर्थ निवडा.',
        o ? `पर्याय ${o[0]} (${o[1]}) हा ‘${o[2][0]}’ चा अर्थ आहे.` : 'शब्दशः अर्थ घेऊ नका.',
        'अलंकारिक शब्द + चित्र + अर्थ अशी त्रिकूट जोडी लक्षात ठेवा.');
    }),
    mrIdiomRev: M(q => {
      const k = knownWrong(q), prov = /म्हण कोणती/.test(Q(q));
      return T(`इथे उलटा प्रवास आहे: अर्थ दिला आहे, त्याचा ${prov ? 'म्हण' : 'वाक्प्रचार'} शोधायचा. प्रत्येक पर्यायाचा अर्थ मनात म्हणून तो दिलेल्या अर्थाशी जुळवा — जसे कुलपाला चावी लावून पाहतो.`, null,
        'प्रत्येक पर्यायाचा अर्थ एका ओळीत मनात म्हणा; दिलेला अर्थ जसाच्या तसा येतो तोच.',
        k ? `पर्याय ${k[0]} ‘${k[1]}’ म्हणजे ${k[2]} — दिलेल्या अर्थाशी जुळत नाही.` : 'जवळचा वाटणारा अर्थ निवडू नका; नेमका अर्थ जुळवा.',
        'अर्थ आणि वाक्प्रचार / म्हण दोन्ही बाजूंनी पाठ करा.');
    }),
    mrMeanPair: M(q => {
      const a = A(q), [x, m] = a.split(/\s*–\s*/), right = mrMean(x), mo = m && (LB().ALANK || []).concat(LB().IDIOM || [], LB().PROV_MEAN || []).find(p => p[1] === m);
      return T('प्रत्येक जोडीत डावीकडे शब्द/वाक्प्रचार/म्हण आणि उजवीकडे त्याचा अर्थ. चुकीची जोडी म्हणजे अर्थ दुसऱ्याचा चिकटवलेला — जसे दुसऱ्याचे नाव असलेली वही.',
        right ? [`‘${x}’ चा खरा अर्थ: ${right}`, `जोडीत दिलेला अर्थ: ${m}${mo ? ` — तो ‘${mo[0]}’ चा` : ''}`, `म्हणून चुकीची जोडी: ${a}`] : null,
        'प्रत्येक जोडीत डावा भाग झाकून उजवा अर्थ वाचा आणि तो कोणाचा ते आठवा.',
        `${W(q)[0] ? `पर्याय ${W(q)[0][0]} (${W(q)[0][1]}) ही बरोबर जोडी आहे. ` : ''}प्रश्न “चुकीची जोडी” विचारतो — बरोबर जोडी निवडू नका.`,
        'जोडीतला अर्थ दुसऱ्या कोणाचा आहे का — एवढेच तपासा.');
    }),
    mrProvUse: M(q => {
      const o = W(q).map(([k, v]) => [k, v, (LB().PROV_MEAN || []).find(p => p[0] === v)]).find(x => x[2]);
      return T('म्हण हा प्रसंगाचा आरसा आहे: प्रसंगात जे घडते, तेच म्हणीचा अर्थ सांगतो. आधी प्रसंगाचा धडा एका ओळीत सांगा, मग तीच ओळ असलेली म्हण शोधा.', null,
        'प्रसंगाचा सारांश एका वाक्यात मनात म्हणा (उदा. संकटात थोडी मदत मिळाली) आणि प्रत्येक म्हणीचा अर्थ त्याच्याशी जुळवा.',
        o ? `पर्याय ${o[0]} ‘${o[1]}’ म्हणजे ${o[2][1]} — प्रसंगात हे घडलेले नाही.` : 'प्रसंगातला एखादा शब्द म्हणीत दिसला म्हणून ती निवडू नका; अर्थ जुळवा.',
        'प्रसंग → धडा → म्हण, असा क्रम ठेवा.');
    }),
    mrAlankCtx: M(q => {
      const o = W(q).map(([k, v]) => [k, v, (LB().ALANK || []).find(p => p[0] === v)]).find(x => x[2]);
      return T('‘ ’ मधला साधा शब्दसमूह आणि एक अलंकारिक शब्द यांचा अर्थ एकच असतो — एक साध्या कपड्यात, दुसरा सजलेला. अर्थ जुळवायचा.', null,
        'अलंकारिक शब्द ‘ ’ च्या जागी ठेवून वाक्य वाचा — अर्थ तसाच राहिला तर उत्तर.',
        o ? `पर्याय ${o[0]} ‘${o[1]}’ म्हणजे ${o[2][1]} — ‘ ’ मधल्या अर्थाशी जुळत नाही.` : 'शब्दशः अर्थ घेऊ नका.',
        'अलंकारिक शब्द अर्थासह पाठ करा.');
    }),

    // ═════════════ मराठी — प्राणी, दिनविशेष ═════════════
    mrAnimal: M(q => {
      const B = LB(), all = [...(B.PILU || []), ...(B.VOICE || []), ...(B.HOME || [])], a = A(q);
      const o = W(q).map(([k, v]) => [k, v, all.find(p => v === p[1] || v === `${p[0]} – ${p[1]}`)]).find(x => x[2]);
      const pair = /चुकीची जोडी/.test(Q(q)), [x, y] = pair ? a.split(/\s*–\s*/) : [];
      const right = pair && (all.find(p => p[0] === x) || [])[1], yo = pair && all.find(p => p[1] === y);
      return T('प्रत्येक प्राण्याचे स्वतःचे पिलू, स्वतःचा आवाज आणि स्वतःचे घर असते: गाय – वासरू – हंबरते – गोठा. प्राणी डोळ्यांसमोर आणा, जोडी आपोआप आठवते.',
        pair && right ? [`‘${x}’ ची खरी जोडी: ${right}`, `दिलेले ‘${y}’${yo ? ` हे ‘${yo[0]}’ चे` : ' जुळत नाही'}`, `म्हणून चुकीची जोडी: ${a}`] : null,
        'प्राण्याचे चित्र मनात आणा — तो कुठे राहतो, कसा ओरडतो, त्याचे पिलू कसे दिसते.',
        o && !pair ? `पर्याय ${o[0]} ‘${o[1]}’ हे ‘${o[2][0]}’ चे आहे — दुसऱ्या प्राण्याचे.` : 'दुसऱ्या प्राण्याचे पिलू / आवाज / घर जोडणे ही नेहमीची चूक.',
        'पिलू, आवाज, घर — तिन्ही यादी प्राण्यांच्या नावासह पाठ करा.');
    }),
    mrDay: M(q => {
      const D = LB().DINA || [], a = A(q), byDate = d => D.find(p => p[1] === d), byName = n => D.find(p => p[0] === n);
      let o = W(q).map(([k, v]) => [k, v, byDate(v)]).find(x => x[2]), trap;
      if (o) trap = `पर्याय ${o[0]} ‘${o[1]}’ हा ‘${o[2][0]}’ चा दिवस आहे — विचारलेल्या दिनाचा नाही.`;
      else { o = W(q).map(([k, v]) => { const [n, d] = v.split(/\s*–\s*/); const r = byName(n); return [k, v, r && r[1] !== d ? r : null]; }).find(x => x[2]); trap = o ? `पर्याय ${o[0]} मधला ${o[2][0]} खरे तर ${o[2][1]} ला असतो.` : 'सारख्या नावांच्या दिनांत (राष्ट्रीय / जागतिक) गोंधळू नका.'; }
      return T('प्रत्येक दिनविशेषामागे एक व्यक्ती किंवा घटना असते: 5 सप्टेंबर — डॉ. राधाकृष्णन यांचा जन्मदिवस म्हणून शिक्षक दिन, 14 नोव्हेंबर — पं. नेहरूंचा जन्मदिवस म्हणून बालदिन. कारण आठवले की तारीख आठवते.', null,
        'दिनविशेष महिन्यानुसार यादी करून पाठ करा (जानेवारी: 12 युवा दिन, 26 प्रजासत्ताक दिन …).', trap,
        'तारीख आणि त्यामागचे कारण दोन्ही लक्षात ठेवा.');
    }),
    mrSound: M(q => {
      const o = W(q).find(([, v]) => SOUNDM[v]);
      return T('नादानुकारी शब्द म्हणजे आवाजाची नक्कल: पाऊस रिमझिम, घड्याळ टिकटिक, पैंजण छुमछुम. डोळे मिटून तो आवाज ऐका — शब्द आवाजासारखाच वाटतो.', null,
        'वाक्यातली वस्तू किंवा क्रिया डोळ्यांसमोर आणा आणि तिचा आवाज/रीत मोठ्याने म्हणा.',
        o ? `पर्याय ${o[0]} ‘${o[1]}’ म्हणजे ${SOUNDM[o[1]]} — या वाक्यातल्या प्रसंगाचा आवाज नाही.` : 'सारखे वाटणारे आवाज (सळसळ / सरसर, खळखळ / झुळझुळ) नीट वेगळे करा.',
        'वस्तू आणि तिचा आवाज जोडीने पाठ करा.');
    }),
    mrAnimal2: M(q => {
      const B = LB(), all = [...(B.PILU || []), ...(B.HOME || [])], w = qw(q), a = A(q);
      const o = W(q).map(([k, v]) => [k, v, all.find(p => p[0] === v)]).find(x => x[2]);
      return T('पिलू आणि घर प्राण्याशी जोडलेले असतात: गाय – वासरू – गोठा, मधमाशी – पोळे. प्राण्याचे चित्र मनात आणा, त्याच्या शेजारी त्याचे पिलू आणि घर दिसते.', [`‘${w}’ — ${a} चे`],
        'प्रत्येक पर्याय-प्राण्याचे पिलू/घर मनात म्हणा; ‘' + w + '’ येते तोच.',
        o ? `पर्याय ${o[0]} ‘${o[1]}’ चे ${/पिलू/.test(Q(q)) ? 'पिलू' : 'घर'} ‘${o[2][1]}’ — ‘${w}’ नाही.` : 'जवळच्या प्राण्यांत (वाघीण / सिंहीण, गाय / म्हैस) गोंधळू नका.',
        'प्राणी — पिलू — घर अशी तिहेरी यादी पाठ करा.');
    }),

    // ═════════════ मराठी — व्याकरण (2026 पेपर) ═════════════
    mrNounCount: M(q => {
      const s = qw(q), list = ((genSteps(q)[0] || '').split(':')[1] || '').split(',').map(x => x.trim()).filter(Boolean);
      const suf = s.split(/\s+/).find(t => list.some(n => t !== n && t.startsWith(n.slice(0, 2)) && t.length > n.length));
      return T('नाम म्हणजे नाव: व्यक्ती (बाबा, राजू), वस्तू (पणती), जागा (शेत), प्राणी (बैल), सण (दिवाळी). “कोण? काय? कुठे?” याचे उत्तर देणारा शब्द नाम.', null,
        'वाक्यातला प्रत्येक शब्द घ्या आणि “हे कशाचे नाव आहे का?” विचारा; नाम असेल तर बोट वाकवा.',
        `${suf ? `‘${suf.replace(/[".,]/g, '')}’ सारख्या शब्दाला प्रत्यय लागला आहे, म्हणून तो नाम वाटत नाही — पण मूळ शब्द नामच, तो मोजा. ` : ''}क्रियापद (आणले, गेला), ‘आणि’ आणि विशेषणे नामे नाहीत — त्यांना मोजू नका.`,
        'नामे पेन्सिलने गोल करा, मग मोजा — प्रत्यय लागलेलीही मोजा.');
    }),
    mrVerb: M(q => {
      const a = A(q);
      return T('क्रियापद वाक्य पूर्ण करते: “तो हसतो.” — इथे वाक्य थांबते. “हसणे” हे क्रियेचे नाव आहे (मला हसणे आवडते) — ते वाक्य पूर्ण करत नाही, म्हणून ते क्रियापद नाही.', [`प्रत्येक पर्याय “तो ___.” मध्ये ठेवा`, `‘${a}’ ने वाक्य पूर्ण होत नाही — ते क्रियेचे नाव`, `म्हणून क्रियापद नसणारा: ${a}`],
        '“तो ___.” कसोटी लावा — वाक्य पूर्ण होते ते क्रियापद, अडते ते नाही.',
        `सगळे पर्याय एकाच धातूचे (एकाच क्रियेचे) आहेत म्हणून सगळे क्रियापदे वाटतात. ‘${a}’ — ‘णे’ ने संपणारे रूप नावासारखे वापरले जाते.`,
        '“णे” ने संपणारे रूप दिसले की ते क्रियापद आहे का ते पुन्हा तपासा.');
    }),
    mrVerbFind: M(q => {
      const a = A(q), half = W(q).find(([, v]) => /(ता|ताना|ताच|ून)$/.test(v));
      return T('क्रियापद म्हणजे वाक्याचा शेवटचा दरवाजा: क्रिया सांगून वाक्य पूर्ण करते. तो बहुधा वाक्याच्या शेवटी असतो — जसे गाडी शेवटच्या स्थानकावर थांबते.', [`वाक्याचा शेवट पाहा`, `क्रिया सांगून वाक्य पूर्ण करणारा शब्द: ‘${a}’`],
        'वाक्य “… ' + a + '.” असे संपते का पाहा; बाकीचे शब्द काढले तरी वाक्याचा गाभा राहतो का?',
        half ? `पर्याय ${half[0]} ‘${half[1]}’ क्रिया दाखवतो, पण वाक्य पूर्ण करत नाही (अपूर्ण क्रिया — “खेळता-खेळता” असे). वाक्य संपवणारा शब्दच क्रियापद.` : 'क्रिया दाखवणारा प्रत्येक शब्द क्रियापद नसतो — वाक्य पूर्ण करणारा तोच.',
        'आधी वाक्याचा शेवटचा शब्द तपासा.');
    }),
    mrSubject: M(q => {
      const a = A(q), wantU = /उद्देश्य/.test(Q(q)), sen = qw(q).replace(/[.!?]$/, ''), rest = sen.replace(a, '').trim(), part = W(q).slice().sort((x, y) => y[1].length - x[1].length)[0];
      return T('वाक्याचे दोन भाग: उद्देश्य = ज्याच्याबद्दल सांगितले (कोण?), विधेय = त्याच्याबद्दल काय सांगितले. जसे फोटोखाली नाव (उद्देश्य) आणि माहिती (विधेय).',
        rest && rest !== sen ? [`“कोणाबद्दल सांगितले?” → ${wantU ? a : rest} (उद्देश्य)`, `“त्याच्याबद्दल काय सांगितले?” → ${wantU ? rest : a} (विधेय)`, `विचारले: ${wantU ? 'उद्देश्य' : 'विधेय'} → ${a}`] : null,
        'वाक्य दोन तुकड्यांत तोडा: सुरुवातीचा “कोण” आणि बाकी “काय करतो / कसा आहे”.',
        part ? (part[1] === rest ? `पर्याय ${part[0]} (${part[1]}) हा ${wantU ? 'विधेय' : 'उद्देश्य'} भाग आहे — विचारलेला उलटा भाग.` : `पर्याय ${part[0]} (${part[1]}) हा ${wantU ? 'उद्देश्याचा' : 'विधेयाचा'} अर्धाच तुकडा आहे. उद्देश्य/विधेय नेहमी पूर्ण भाग असतो — एक शब्द तोडून घेतला तर अर्धा भाग राहतो.`) : 'अर्धा भाग निवडू नका; पूर्ण भाग हवा.',
        'उद्देश्य + विधेय = पूर्ण वाक्य, हे तपासा.');
    }),
    mrSuffix: M(q => {
      const s0 = genSteps(q)[0] || '', suf = (s0.match(/^(\S+)\s*=/) || [])[1], a = A(q);
      const o = suf && W(q).find(([, v]) => v.endsWith(suf) && v.length > suf.length + 1);
      return T('प्रत्यय म्हणजे शब्दाच्या शेवटी लावलेले शेपूट: सुंदर + ता = सुंदरता (सुंदर असण्याचा गुण), चित्र + कार = चित्रकार. शेपूट काढले तरी मूळ शब्द अर्थपूर्ण राहिला तरच तो प्रत्ययघटित.', null,
        'शेवटचा भाग झाकून पाहा: उरलेला भाग खरा शब्द आहे का? असेल तर प्रत्ययघटित; नसेल तर तो मूळ शब्दच.',
        o ? `पर्याय ${o[0]} ‘${o[1]}’ = ${o[1].slice(0, -suf.length)} + ${suf} — हा प्रत्ययघटितच आहे. ‘${a}’ मध्ये ‘${suf}’ दिसतो, पण तो काढला की उरलेल्या भागाला अर्थ नाही (तो मूळ शब्द).` : 'शेवटी तेच अक्षर दिसले म्हणून प्रत्यय लागला असे नाही.',
        'शेवट झाका — उरलेला भाग खरा शब्द आहे का, एवढेच पाहा.');
    }),
    mrPunctCount: M(q => {
      return T('विरामचिन्हे म्हणजे वाक्यातले थांबे: , . ? ! ; : - आणि " ". मोजताना प्रत्येक खूण एक — पण अवतरणचिन्हाची जोडी (“…”) एकच चिन्ह, जसे जोड्याचे दोन बूट = एक जोडी.', null,
        'वाक्य डावीकडून उजवीकडे बोटाने वाचा आणि प्रत्येक खुणेवर एक मोजा; अवतरणचिन्हाची जोडी एकदाच.',
        'संयोगचिन्ह (-) आणि उद्गारचिन्ह (!) लहान दिसतात म्हणून सुटतात; अवतरणचिन्ह दोनदा मोजले जाते — या दोन्ही चुका टाळा.',
        'दोनदा मोजा: एकदा डावीकडून, एकदा उजवीकडून — दोन्ही वेळा सारखी संख्या आली तरच उत्तर.');
    }),
    mrPrefix: M(q => {
      const a = A(q), s = Q(q);
      if (/उपसर्गघटित नसलेला/.test(s)) {
        const o = W(q)[0];
        return T('उपसर्ग म्हणजे शब्दाच्या सुरुवातीला लावलेले छोटे टोपण: अ + स्वच्छ, ना + पसंत, निर् + मळ. टोपण काढले तरी मूळ शब्द अर्थपूर्ण राहिला तरच तो उपसर्गघटित.',
          [`प्रत्येक शब्दाचा पहिला भाग काढून पाहा`, `‘${a}’ मधून पहिले अक्षर काढले तर उरलेला भाग खरा शब्द नाही`, `म्हणून उपसर्गघटित नसलेला: ${a}`],
          'सुरुवात झाकून उरलेला भाग वाचा — खरा शब्द असेल तर उपसर्गघटित.',
          o ? `पर्याय ${o[0]} ‘${o[1]}’ मध्ये सुरुवातीचा भाग काढला तरी मूळ शब्द अर्थपूर्ण राहतो — तो उपसर्गघटितच. ‘${a}’ फक्त तशाच अक्षराने सुरू होतो.` : 'सुरुवातीचे अक्षर उपसर्गासारखे दिसले म्हणून शब्द उपसर्गघटित नसतो.',
          'सुरुवात झाका, उरलेला शब्द तपासा.');
      }
      if (/हा उपसर्ग लावून/.test(s)) {
        const p = qw(q);
        const no = /बनत नाही/.test(s);
        return T(`उपसर्ग प्रत्येक शब्दाला लागत नाही: ‘${p}’ काही ठरलेल्या शब्दांनाच लागतो. रोजच्या बोलण्यात ऐकलेला शब्दच खरा.`,
          no ? [`प्रत्येक पर्यायाला ‘${p}’ लावा: ${W(q).map(x => p + x[1]).join(', ')} — हे खरे शब्द`, `‘${p}’ + ‘${a}’ = ${p}${a} — असा शब्द भाषेत नाही`, `म्हणून उत्तर: ${a}`] : [`‘${p}’ + ‘${a}’ = ${p}${a}`, 'हा शब्द बोलण्यात वापरला जातो'],
          `प्रत्येक पर्यायाला ‘${p}’ लावून मोठ्याने म्हणा — ऐकलेला, अर्थपूर्ण शब्द तोच.`,
          no && W(q)[0] ? `पर्याय ${W(q)[0][0]} ‘${W(q)[0][1]}’ ला ‘${p}’ लावले की ‘${p}${W(q)[0][1]}’ हा खरा शब्द होतो — म्हणून तो उत्तर नाही. प्रश्न “बनत नाही” विचारतो.` : 'उपसर्ग लावून कोणताही शब्द बनवता येत नाही; बनलेला शब्द भाषेत वापरला जातो का ते पाहा.',
          'उपसर्गाने बनणारे शब्द वाचनात दिसतील तसे वहीत लिहा.');
      }
      const w = qw(q), pre = a.endsWith(w) ? a.slice(0, a.length - w.length) : '', o = W(q).find(([, v]) => v.endsWith(w));
      return T('अ, ना, बे, गैर, निर् हे उपसर्ग “नाही” असा अर्थ देतात आणि शब्दाचा उलट अर्थ बनवतात. पण प्रत्येक शब्दाचा स्वतःचा ठरलेला उपसर्ग असतो — जसे प्रत्येक कुलपाची स्वतःची चावी.',
        pre ? [`${pre} + ${w} = ${a}`, `${w} × ${a}`] : null,
        `प्रत्येक पर्याय मोठ्याने म्हणा: ${W(q).map(x => x[1]).concat(a).join(', ')} — रोज ऐकलेला शब्द एकच.`,
        o ? `पर्याय ${o[0]} ‘${o[1]}’ मध्येही “नाही” चा उपसर्ग आहे, पण ‘${w}’ ला तो लागत नाही — असा शब्द भाषेत वापरला जात नाही. उलट अर्थाचा उपसर्ग दिसला म्हणून शब्द खरा होत नाही.` : 'नकाराचा कोणताही उपसर्ग चालत नाही — ठरलेलाच.',
        'उपसर्गासह शब्द जोडीने पाठ करा: गैरहजर, नापसंत, बेचव, अस्वच्छ, निर्मळ.');
    }),

    // ═════════════ मराठी — शब्द, साहित्य व परिच्छेद (2026 पेपर) ═════════════
    mrSpellCount: M(q => {
      const bad = ((genSteps(q).find(x => /^अशुद्ध/.test(x)) || '').split(':')[1] || '').split(',').map(x => x.trim()).filter(Boolean);
      const r = bad.map(w => [w, rightOf(w)]).find(x => x[1]);
      return T('प्रत्येक शब्दाची परीक्षा स्वतंत्र घ्या: वेलांटी, उकार, अनुस्वार, न-ण, श-ष-स. एक जरी खूण चुकली तरी तो शब्द अशुद्ध — जसे एक चुकीचा अंक पूर्ण बेरीज चुकवतो.', null,
        'प्रत्येक शब्दापुढे ✔ किंवा ✘ लिहा, मग फक्त ✔ मोजा — मनात मोजू नका.',
        r ? `${swapSay(r[1][0], r[0], r[1][1])}. असे जवळचे रूप शुद्ध समजून मोजले की संख्या एकाने वाढते.` : 'अगदी खरे दिसणारे अशुद्ध शब्द (एक मात्रा बदललेले) शुद्ध समजून मोजणे ही नेहमीची चूक.',
        '✔ / ✘ लिहून मोजा; दोनदा मोजा.');
    }),
    mrTitle: M(q => {
      const s0 = genSteps(q)[0] || '';
      return T('किताब म्हणजे लोकांनी कामावरून दिलेला मानाचा शब्द: शिक्षणासाठी झटणारे — कर्मवीर, लोककलेचे — लोकशाहीर, स्वातंत्र्यलढ्याचे — स्वातंत्र्यवीर. किताब आणि व्यक्ती एकाच कामाने जोडलेले असतात.', null,
        'प्रत्येक जोडीत व्यक्तीचे काम आठवा आणि किताब त्या कामाशी जुळतो का पाहा.',
        `आडनाव ओळखीचे असले तरी किताब दुसऱ्याचा असू शकतो. ${s0.replace(/^बरोबर:/, 'खरे किताब:')}`,
        'किताब + व्यक्ती + काम अशी जोडी पाठ करा.');
    }),
    mrLit: M(q => {
      const o = W(q)[0];
      return T('साहित्यकार आणि त्यांची रचना ही ओळखीची जोडी असते: “श्यामची आई” — साने गुरुजी, “कणा” — कुसुमाग्रज. रचनेचा विषय आणि लेखकाचे जीवन आठवले की जोडी पक्की होते.', null,
        'जे नाव त्या प्रकारचे (कवी / लेखक) नाही ते आधी खोडा; मग उरलेल्यांत जोडी आठवा.',
        o ? `पर्याय ${o[0]} ‘${o[1]}’ हेही एका मोठ्या साहित्यिकाशी जोडलेले नाव आहे, पण विचारलेली जोडी त्यांची नाही. नाव ओळखीचे वाटते म्हणून निवडू नका.` : 'ओळखीचे नाव म्हणजे उत्तर नव्हे.',
        'रचना – लेखक जोड्यांची छोटी यादी करून रोज एकदा वाचा.');
    }),
    mrGroupWord: M(q => {
      const o = W(q).find(([, v]) => GRPM[v]);
      return T('समूहदर्शक शब्द म्हणजे गटाचे ठरलेले नाव: पक्ष्यांचा थवा, गुरांचा कळप, लाकडांची मोळी. प्रत्येक गटाचे नाव त्याच्या वस्तूंशी जोडलेले असते — दुसऱ्याला लागत नाही.', null,
        'प्रत्येक पर्याय “___ चा/ची” जोडून मोठ्याने म्हणा — रोज ऐकलेली जोडी तीच.',
        o ? `पर्याय ${o[0]} ‘${o[1]}’ ची ठरलेली जोडी: ‘${GRPM[o[1]]} ${o[1]}’ — विचारलेल्या वस्तूंसाठी तो शब्द नाही.` : 'दुसऱ्या वस्तूंचा समूहदर्शक शब्द जोडणे ही नेहमीची चूक.',
        'जोड्या पाठ करा: केळ्यांचा घड, किल्ल्यांचा जुडगा, उंटांचा तांडा, सैनिकांची तुकडी.');
    }),
    mrNotAnt: M(q => {
      const a = A(q), [x, y] = a.split(/\s*×\s*/), ok = W(q)[0];
      return T('विरुद्धार्थी जोडी म्हणजे उलट टोके (सोपे × कठीण). जोडीतले दोन्ही शब्द एकाच अर्थाचे असतील तर ती समानार्थी — × चिन्ह असले तरी.',
        y ? [`प्रत्येक जोडी तपासा: उलट अर्थ आहे का?`, `‘${x}’ आणि ‘${y}’ — ${isSyn(x, y) ? 'अर्थ एकच (समानार्थी)' : 'उलट अर्थ नाही'}`, `म्हणून विरुद्धार्थी नसलेली जोडी: ${a}`] : null,
        '“एक ___, दुसरे ___” असे प्रत्येक जोडीला म्हणा — उलट अर्थ न येणारी जोडी उत्तर.',
        ok ? `पर्याय ${ok[0]} (${ok[1]}) ही खरी विरुद्धार्थी जोडी — प्रश्न “नाही” विचारतो.` : 'प्रश्नातला “नाही” शब्द विसरू नका.',
        'प्रश्नातला “नाही” आधी अधोरेखित करा.');
    }),
    mrCloze: M(q => {
      const o = W(q)[0];
      return T('परिच्छेद म्हणजे साखळी: प्रत्येक वाक्य आधीच्या आणि पुढच्या वाक्याशी जोडलेले असते. रिकाम्या जागेचा शब्द फक्त त्या वाक्यात नाही, पूर्ण परिच्छेदात बसायला हवा.', null,
        'आधी पूर्ण परिच्छेद एकदा वाचा; मग रिकाम्या जागेच्या आधी-नंतरचे शब्द (विषय, ऋतू, रंग…) पाहून पर्याय निवडा.',
        o ? `पर्याय ${o[0]} ‘${o[1]}’ ठेवून वाचा: “${lastLine(q).replace(/_+/, o[1])}” — हे खरे ठरत नाही किंवा पुढच्या वाक्यांशी जुळत नाही. शब्द ओळखीचा आहे म्हणून नाही, वाक्याचा अर्थ खरा ठरतो म्हणून निवडा.` : 'एका वाक्यापुरते पाहू नका; पूर्ण परिच्छेदाचा विषय पाहा.',
        'उत्तर ठेवून पूर्ण परिच्छेद पुन्हा वाचा — गोष्ट सरळ चालली तरच बरोबर.');
    }),
    mrGroupWord2: M(q => {
      const o = W(q).find(([, v]) => GRPM[v]), whose = /हा कोणाचा समूह/.test(Q(q)) && W(q).map(([k, v]) => [k, v, Object.keys(GRPM).find(g => GRPM[g].split(' / ').includes(v))]).find(x => x[2]);
      if (whose) return T('समूहदर्शक शब्द म्हणजे गटाचे ठरलेले नाव: पक्ष्यांचा थवा, धान्याची रास. नाव दिले आहे, त्या गटात कोण असते ते ओळखायचे.', null,
        'प्रत्येक पर्यायाचा समूहदर्शक शब्द मनात म्हणा (पक्ष्यांचा → थवा) — दिलेला शब्द येतो तोच.',
        `पर्याय ${whose[0]} ‘${whose[1]}’ — त्याची जोडी ‘${whose[1]} ${whose[2].trim()}’ अशी होते, ‘${qw(q)}’ नाही.`, 'समूहदर्शक शब्द “कशाचा?” या प्रश्नासह पाठ करा.');
      return T('समूहदर्शक शब्द म्हणजे गटाचे नाव (थवा, कळप, घड). एका वस्तूचे नाव किंवा तिचा भाग (फांदी, पाकळी) हा समूह नाही — समूह म्हणजे अनेक सारख्या वस्तू एकत्र.', null,
        'प्रत्येक पर्याय “कशाचा ___?” असे विचारा — अनेक वस्तूंचे उत्तर मिळाले तर तो समूहदर्शक.',
        o ? `पर्याय ${o[0]} ‘${o[1]}’ ची ठरलेली जोडी: ‘${GRPM[o[1]]} ${o[1]}’ — विचारलेल्या वस्तूंसाठी तो शब्द नाही.` : `${W(q)[0] ? `पर्याय ${W(q)[0][0]} ‘${W(q)[0][1]}’ — तोही समूहाचा शब्द आहे, पण दुसऱ्या वस्तूंचा. ` : ''}जोडी नेमकी हवी.`,
        'समूहदर्शक शब्द “कशाचा?” या प्रश्नासह पाठ करा.');
    }),
    mrGK: M(q => {
      const STATE = { 'हरियाल': 'महाराष्ट्राचा राज्यपक्षी', 'शेकरू': 'महाराष्ट्राचा राज्यप्राणी', 'ताम्हण': 'महाराष्ट्राचे राज्यफूल', 'सिंह': 'राष्ट्रचिन्हातला प्राणी (राष्ट्रीय प्राणी वाघ आहे)', 'गुलाब': 'बागेतले फूल, राष्ट्रीय फूल नाही' };
      const o = W(q).find(([, v]) => STATE[v]), s = Q(q);
      if (!/राष्ट्रीय|राज्य/.test(s)) {
        const w = W(q)[0], MON = ['चैत्र', 'वैशाख', 'ज्येष्ठ', 'आषाढ', 'श्रावण', 'भाद्रपद', 'आश्विन', 'कार्तिक', 'मार्गशीर्ष', 'पौष', 'माघ', 'फाल्गुन'], mw = W(q).find(([, v]) => MON.includes(v)), qm = MON.find(m => s.includes(`‘${m}’`));
        const trapG = mw && qm ? `पर्याय ${mw[0]} ‘${mw[1]}’ हा क्रमात ${MON.indexOf(mw[1]) + 1}वा महिना; ‘${qm}’ ${MON.indexOf(qm) + 1}वा. महिन्यांची नावे मोठ्याने क्रमाने म्हणा — लगेच आधी / नंतरचा महिना बोटावर मिळतो.`
          : /^\d+$/.test(A(q)) ? 'आकडे जवळचे दिसतात — अंदाजाने खूण करू नका; नेमका आकडा एखाद्या ओळखीच्या गोष्टीशी जोडून लक्षात ठेवा.'
          : w ? `पर्याय ${w[0]} ‘${w[1]}’ ओळखीचे वाटते म्हणून निवडू नका — ${/घोषवाक्य/.test(s) ? 'हे घोषवाक्य त्यांचे नाही. घोषवाक्य आणि नेता जोडीने पाठ करा.' : 'ते या प्रश्नाशी जोडलेले नाही. जोडी नेमकी आठवा.'}` : 'ओळखीचे नाव म्हणजे उत्तर नव्हे.';
        return T(/घोषवाक्य/.test(s) ? 'घोषवाक्य म्हणजे एखाद्या नेत्याने लोकांना जागे करण्यासाठी दिलेली छोटी, जोरदार ओळ. ती त्या नेत्याच्या कामाशी जोडलेली असते — काम आठवले की नेता आठवतो.'
          : /महिना|सण/.test(s) ? 'मराठी महिने ठरलेल्या क्रमाने येतात (चैत्र, वैशाख, ज्येष्ठ, आषाढ, श्रावण, भाद्रपद, आश्विन, कार्तिक, मार्गशीर्ष, पौष, माघ, फाल्गुन) आणि प्रत्येक सण त्याच्या महिन्यात येतो.'
          : 'भाषेचे सामान्यज्ञान म्हणजे आपल्या देशाच्या, राज्याच्या ओळखीच्या गोष्टी: प्रतीके, घोषवाक्ये, महिने-सण. प्रत्येक गोष्ट तिच्या कारणासह लक्षात ठेवली की विसरत नाही.', null,
          'उत्तर माहीत नसेल तर जे पर्याय नक्की चुकीचे आहेत ते आधी खोडा.',
          trapG,
          'अशा जोड्यांची छोटी यादी करून रोज एकदा वाचा.');
      }
      return T('राष्ट्रीय प्रतीके संपूर्ण भारताची (मोर, वाघ, कमळ, आंबा) आणि राज्य प्रतीके महाराष्ट्राची (हरियाल, शेकरू, ताम्हण). दोन वेगळ्या याद्या — जसे देशाचा आणि आपल्या गावाचा झेंडा वेगळा.', null,
        'प्रश्नात “भारताचा / राष्ट्रीय” की “महाराष्ट्राचा / राज्य” आहे ते आधी पाहा.',
        o ? `पर्याय ${o[0]} ‘${o[1]}’ — ${STATE[o[1]]}. राष्ट्रीय आणि राज्य प्रतीकांची अदलाबदल ही नेहमीची चूक.` : 'राष्ट्रीय आणि राज्य प्रतीकांची अदलाबदल ही नेहमीची चूक.',
        'दोन याद्या शेजारी लिहून पाठ करा.');
    }),

    // ═════════════ English — passage, poem, conversation, notice ═════════════
    enPassage: G(q => passEn(q, 'passage')),
    enPoem: G(q => passEn(q, 'poem')),
    enDialog: G(q => passEn(q, 'conversation')),
    enAd: G(q => passEn(q, 'notice')),

    // ═════════════ English — Words ═════════════
    enOpp: G(q => {
      const OPP = LB().OPP || [], oppOf = w => { const p = OPP.find(x => low(x[0]) === low(w) || low(x[1]) === low(w)); return p ? (low(p[0]) === low(w) ? p[1] : p[0]) : null; };
      const a = A(q);
      if (/NOT a pair/i.test(Q(q))) {
        const [x, y] = a.split(/\s*–\s*/), r = oppOf(x);
        return T('Opposite words sit at two ends of a see-saw: hot – cold, buy – sell. In a real pair, the second word is exactly the other end of the first.',
          r ? [`Check each pair: is the second word the other end of the first?`, `‘${x}’ – ‘${y}’: the opposite of ${x} is ${r}, not ${y}`, `So the pair that is NOT opposite: ${a}`] : null,
          'Say each pair: "not ___ but ___". If it sounds wrong, that pair is the answer.',
          `${W(q)[0] ? `Option ${W(q)[0][0]} (${W(q)[0][1]}) is a true pair of opposites. ` : ''}The question asks for the pair that is NOT opposite — do not pick a correct pair.`,
          'Underline NOT in the question first.');
      }
      const w = qw(q), o = W(q).map(([k, v]) => [k, v, oppOf(v)]).find(x => x[2]);
      return T('An opposite word is the other end of the same line: if something is not cheap, it is expensive. Both words talk about the same thing — price, size, heat — from two ends.',
        [`Think what ‘${w}’ is about`, `Its other end: ‘${a}’`, `Check: ${w} × ${a} ✔`],
        `Put each option in "not ${low(w)} but ___" — only the true opposite sounds right.`,
        o ? `Option ${o[0]} (${o[1]}) is an opposite word too, but of ‘${o[2]}’ (${low(o[2])} × ${low(o[1])}), not of ‘${w}’.` : 'Any "opposite-looking" word will not do; it must be the opposite of this word.',
        'Learn opposites in pairs: early × late, enter × exit.');
    }),
    enRhyme: G(q => {
      const w = qw(q), a = A(q), end = s => (low(s).match(/[aeiouy]+[^aeiouy]*$/) || [low(s)])[0];
      const o = W(q).find(([, v]) => low(v)[0] === low(w)[0]) || W(q)[0];
      return T('Rhyming words end with the same sound, like the last notes of a song: cat – hat – mat. Only the ending matters, not the first letter.',
        [`The ending sound of ‘${w}’: -${end(w)}`, `‘${a}’ also ends with -${end(a)}`, `So ${low(w)} – ${low(a)} rhyme`],
        'Say the word and each option aloud, one after the other — your ear hears the match at once.',
        o ? `Option ${o[0]} (${o[1]}) ends with -${end(o[1])}, a different sound.${low(o[1])[0] === low(w)[0] ? ' It starts like the word, but rhyme is about the end.' : ''}` : 'Rhyme is about the end sound, not the beginning.',
        'Cover the first letter and read only the ending.');
    }),
    enHidden: G(q => {
      const word = (Q(q).match(/word\s*[–-]\s*(\S+?)\.?$/) || [])[1] || '', a = A(q), clue = (Q(q).match(/means '([^']+)'/) || [])[1] || '';
      const inside = W(q).find(([, v]) => low(word).includes(low(v))), outside = W(q).find(([, v]) => !low(word).includes(low(v)));
      return T('A big word can hide small words inside it, like toys inside a box: Butterfly hides butter and fly. Here we need the hidden word that matches the clue — both things must be true.',
        word ? [`Look inside ‘${word}’ for small words`, `‘${a}’ is inside it and means: ${clue}`, `So the answer is ${a}`] : null,
        'First strike out options that are not inside the big word; then match the clue.',
        inside ? `Option ${inside[0]} (${inside[1]}) is also hidden in ‘${word}’, but it does not mean "${clue}". Being inside is not enough — the meaning must match.` : outside ? `Option ${outside[0]} (${outside[1]}) is not even inside ‘${word}’.` : 'Check both: inside the word AND matching the clue.',
        'Two checks every time: is it inside? does it match the clue?');
    }),
    enGroup: G(q => {
      const C = LB().CAT_EN || [], catOf = v => (C.find(([, ws]) => ws.some(x => low(x) === low(v))) || [])[0];
      const a = A(q), odd = /odd/i.test(Q(q)), o = W(q).map(([k, v]) => [k, v, catOf(v.split(/,\s*/)[0])]).find(x => x[2]);
      const ga = catOf(a.split(/,\s*/)[0]);
      return T(odd ? 'An odd one out is like one banana in a basket of apples: three words belong to one family, one does not. Name the family first.' : 'Complete the group: first name the family the given words belong to (games, birds, vegetables …); the answer must belong to the same family.',
        null, odd ? 'Say the family name aloud ("these are all games") and test each word against it.' : 'Name the family, then strike out options that belong to another family.',
        odd ? `${W(q)[0] ? `Options like ${W(q).map(x => x[1]).join(', ')} all belong to one family${catOf(W(q)[0][1]) ? ` (${low(catOf(W(q)[0][1]))})` : ''}. ` : ''}‘${a}’ is the one outside it${ga ? ` — it belongs to ${low(ga)}` : ''}.`
          : (o ? `Option ${o[0]} (${o[1]}) belongs to another family: ${low(o[2])}.` : 'Choose the option whose words are from the same family as the given ones.'),
        'Name the family in one word before you choose.');
    }),
    enAnalogy: G(q => {
      const R = LB().REL_EN || [], m = Q(q).match(/(\S+)\s*:\s*(\S+)\s*::\s*(\S+)\s*:/) || [], a = A(q);
      const rel = R.find(([, ps]) => ps.some(p => low(p[0]) === low(m[1]) && low(p[1]) === low(m[2])) || ps.some(p => low(p[1]) === low(m[1]) && low(p[0]) === low(m[2])));
      const o = rel && W(q).map(([k, v]) => [k, v, rel[1].find(p => low(p[1]) === low(v) || low(p[0]) === low(v))]).find(x => x[2]);
      return T('An analogy is a pair copied: find how the first two words are linked, then give the third word the same link. Like: a bird lives in a nest, so a horse lives in a … stable.',
        m[1] ? [`Link of the first pair: ${m[1]} → ${m[2]}${rel ? ` (${rel[0]})` : ''}`, `Same link for ${m[3]} → ${a}`] : null,
        rel && m[1] ? `Say the link as a sentence: "${m[1]} – ${m[2]}: the ${rel[0]}". Now say the same for ${m[3]} and fill the blank.` : 'Say the link as a sentence and say the same sentence for the third word.',
        o ? `Option ${o[0]} (${o[1]}) has the same kind of link, but with ${low(o[2][0]) === low(o[1]) ? o[2][1] : o[2][0]} — not with ${m[3]}.` : `Do not pick a word just because it goes with ${m[1] || 'the first word'}; it must go with ${m[3] || 'the third word'}.`,
        'Make a sentence of the link — it never fails.');
    }),
    enRiddle: G(q => {
      const R = LB().RIDDLE || [], o = W(q).map(([k, v]) => [k, v, R.find(r => r[1] === v)]).find(x => x[2]);
      return T('A riddle gives clues, like a detective case. Every clue must fit the answer — one clue fitting is not enough.', null,
        'Pick the strongest clue (what it does or has) and test each option against ALL the clues.',
        o ? `Option ${o[0]} (${o[1]}) answers another riddle: "${o[2][0]}" — it does not fit these clues.` : 'Check every clue, not just one.',
        'Read the riddle twice; underline the clue words.');
    }),
    enJumble: G(q => {
      const a = A(q), nums = /numbers/i.test(Q(q)), o = W(q)[0];
      if (nums) {
        const map = {}; for (const m of Q(q).matchAll(/([A-Z])(\d)/g)) map[m[2]] = m[1];
        const spell = s => s.split(/\s+/).map(n => map[n] || '?').join('');
        return T('Every letter has a number tag. Make the word first, then read the numbers under its letters in order — like reading roll numbers of children standing in a line.',
          [`Letters: ${Object.keys(map).sort().map(k => `${map[k]}${k}`).join(' ')}`, `The word is ${spell(a)}`, `Its numbers in order: ${a}`],
          'Find the word first; then only check which option gives that word.',
          o ? `Option ${o[0]} (${o[1]}) spells ${spell(o[1])} — not a word.` : 'Turn the numbers into letters before choosing.',
          'Write the letters above the numbers of your option — the word must appear.');
      }
      return T('The same letters, mixed up — like a broken toy with all its pieces. Put them in the right order to make a real word.', null,
        'Read each option aloud — only one is a word you know.',
        o ? `Option ${o[0]} (${o[1]}) uses the same letters, but it is not a word.` : 'Same letters are not enough; it must be a real word.',
        'Look for a common start (TH, CH, PL) or ending (ER, ING) to guess fast.');
    }),

    // ═════════════ English — Spelling and punctuation ═════════════
    enSpell: G(q => {
      const r = A(q), w = W(q);
      return T('Spelling is the fixed dress of a word: every letter in its place. Most mistakes are a doubled letter, a missing letter or a wrong vowel — check those first.',
        w.length ? [...w.map(([k, v]) => `Option ${k}: ${enSpellSay(r, v)}`), `Every letter in place: ${r}`] : null,
        'Put the options one under another and look only where they differ — the rest is the same.',
        w[0] ? `Option ${w[0][0]} (${w[0][1]}) looks almost right: ${enSpellSay(r, w[0][1])}.` : 'One letter is enough to make a spelling wrong.',
        'Picture the word as you saw it in your book; say it slowly, part by part.');
    }),
    enPunct: G(q => {
      const s = Q(q), a = A(q);
      if (/capital letters/i.test(s)) {
        return T('Capital letters are like name boards: the first word of a sentence, the word "I", and names of people, places, rivers, days and months get one. A name of two words (Shivaji Park) gets two.', null,
          'Count in two rounds: first word of the sentence, then every name word.',
          'Do not forget the first word of the sentence, and give every word of a long name a capital (Shivaji Park = 2). Common words like school, river, city do not get one.',
          'Write the sentence with capitals in the margin, then count.');
      }
      if (/name of the punctuation mark/i.test(s)) {
        const CONF = { Colon: 'Full stop', 'Full stop': 'Comma', Comma: 'Full stop', Hyphen: 'Comma', 'Quotation marks': 'Apostrophe', Apostrophe: 'Quotation marks', 'Question mark': 'Exclamation mark', 'Exclamation mark': 'Question mark' };
        const o = W(q).find(([, v]) => v === CONF[a]) || W(q)[0];
        return T('Punctuation marks are the traffic signs of writing: full stop (.) stop, comma (,) short pause, question mark (?) ask, exclamation mark (!) strong feeling, colon (:) a list follows.', null,
          'Match the shape with the job: two dots = colon, a dot with a tail = comma, a small dash inside words = hyphen.',
          o ? `Option ${o[0]} (${o[1]}) is a different mark that looks or works a little alike — look at the exact shape.` : 'Look at the exact shape of the mark.',
          'Learn each mark with its shape and its job.');
      }
      const sent = lastLine(q), ask = /\?/.test(a), exc = /!/.test(a), ew = (sent.match(/^(\w+)!/) || [])[1];
      return T('The end mark tells what kind of sentence it is: telling → full stop (.), asking → question mark (?), strong feeling → exclamation mark (!).',
        [ask ? `The sentence asks something${/^(what|where|when|why|who|how|can|do|does|is|are|will|did|may)\b/i.test(sent) ? ` (it begins with ‘${sent.split(' ')[0]}’)` : ''}` : exc ? `The sentence shows a strong feeling${ew ? ` (‘${ew}!’)` : ''}` : 'The sentence tells something; it does not ask and shows no strong feeling', `So the end mark is: ${a}`],
        'Read it aloud: does your voice go up (question), rise with feeling (!), or end calmly (.)?',
        ask ? 'A long sentence still ends with a question mark if it asks.' : exc ? 'A feeling sentence (joy, surprise, pain) does not end with a calm full stop — it takes an exclamation mark.' : 'Do not put a question mark just because the sentence has "you" or a name — it must ask something.',
        'Look at the first word of the sentence — it usually tells you.');
    }),

    // ═════════════ English — Grammar ═════════════
    enPrep: G(q => {
      const a = low(A(q)), o = W(q).find(([, v]) => PREPE[low(v)]);
      return T('A preposition tells where or how one thing is from another: in a box, on a table, into the pond (moving inside), between two trees, by bus. Picture the scene to choose.',
        PREPE[a] ? [`Picture the sentence`, `‘${a}’ means ${PREPE[a]}`, `${lastLine(q).replace(/_+/, a.toUpperCase())}`] : null,
        'Read the sentence with each option and picture it — only one picture makes sense.',
        o ? `Option ${o[0]} (${o[1]}) means ${PREPE[low(o[1])]} — that is not what happens in this sentence.` : 'Picture the scene before choosing.',
        'Moving inside = into; already inside = in; two things = between; many = among.');
    }),
    enArticle: G(q => {
      const an = /'an'/.test(Q(q)), a = A(q), SPECIAL = { hour: 'h is silent, it starts with the sound "our" → an hour', 'honest boy': 'h is silent → an honest boy', university: 'it starts with the sound "you" → a university', uniform: 'it starts with the sound "you" → a uniform', European: 'it starts with the sound "you" → a European', 'one-rupee coin': 'it starts with the sound "w" (won) → a one-rupee coin', 'useful thing': 'it starts with the sound "you" → a useful thing' };
      const o = W(q).find(([, v]) => SPECIAL[v]) || W(q)[0];
      return T('a or an depends on the first SOUND, not the first letter: an before a vowel sound (an apple, an hour), a before a consonant sound (a ball, a uniform). Say it aloud — your mouth decides.',
        [`Say ‘${a}’ aloud: it starts with ${an ? 'a vowel sound' : 'a consonant sound'}${SPECIAL[a] ? ` (${SPECIAL[a]})` : ''}`, `So: ${an ? 'an' : 'a'} ${a}`],
        'Say "a ___" and "an ___" with each option — one of them sounds smooth.',
        o ? `Option ${o[0]} (${o[1]}): ${SPECIAL[o[1]] || `it starts with a ${an ? 'consonant' : 'vowel'} sound, so it takes ‘${an ? 'a' : 'an'}’ (${an ? 'a' : 'an'} ${o[1]})`}.` : 'Go by the sound, not the letter.',
        'Watch the tricky ones: an hour, an honest boy, a uniform, a university.');
    }),
    enTense: G(q => {
      const a = A(q), o = W(q).find(([, v]) => /ed$/i.test(v) && !/ed$/i.test(a)) || W(q).find(([, v]) => /will\s+\w+ed|will\s+(came|went|ate|wrote|saw|ran|sang|drank|took)|eing|eed$|^was/i.test(v)) || W(q)[0];
      const why = v => (/ed$/i.test(v) && !/ed$/i.test(a) && !/^will/i.test(a) ? `this verb is irregular — its past is ‘${a}’; adding -ed works only for regular verbs` : /^will/i.test(v) && /^will/i.test(a) ? 'after "will" we always use the base word, never the past form' : /^will/i.test(v) ? 'that is the future, but the empty box is the past'
        : /eing|eed$/i.test(v) ? 'this spelling is made up' : /ing$/i.test(v) ? 'the -ing form is for "going on now", not the past or future box' : /s$/i.test(v) ? 'that is the present for he / she, not the empty box' : 'it is not the form of the empty box');
      return T('A timeline has three boxes: Present (today), Past (yesterday), Future (tomorrow). Past forms often change the word (come → came); future is always "will + the base word" (will come).',
        null, 'For Future write "will" + the Present word exactly; for Past say "Yesterday I ___".',
        o ? `Option ${o[0]} (${o[1]}) is wrong — ${why(o[1])}.` : 'After "will" always the base word.',
        'Check which box is empty — past or future — before choosing.');
    }),
    enPlural: G(q => {
      const s = qw(q), p = A(q), PLU = LB().PLU || [], irr = PLU.some(x => x[0] === s && x[1] === p && !/^(.*)(s|es|ies|ves)$/.test(p.replace(s, '')));
      const rule = /ies$/.test(p) && /y$/.test(s) ? 'consonant + y → ies' : /ves$/.test(p) && /fe?$/.test(s) ? 'f / fe → ves' : /es$/.test(p) && p === s + 'es' ? 's, x, ch, sh, o → add es' : p === s + 's' ? 'most words → add s' : 'irregular word — the word itself changes';
      const o = W(q).find(([, v]) => v === s + 's' || v === s + 'es') || W(q)[0];
      return T('Most words add -s for many (pen → pens). Some follow small rules (box → boxes, baby → babies, leaf → leaves) and some change completely (mouse → mice, child → children). Those must be learnt by heart.',
        [`one ${s} → many ?`, `Rule: ${rule}`, `So: ${p}`],
        'Say "one ___, two ___" — your ear knows many of them.',
        o ? `Option ${o[0]} (${o[1]}) ${rule.startsWith('irregular') ? 'adds the usual ending, but this word does not follow the usual rule' : 'breaks the rule for this ending'}.` : 'Do not add -s to every word.',
        'Learn the irregular ones as a list: man–men, foot–feet, tooth–teeth, mouse–mice, goose–geese.');
    }),
    enGender: G(q => {
      const GE = LB().GEN_EN || [], a = A(q), mis = /mismatch/i.test(Q(q));
      if (mis) {
        const [m, f] = a.split(/\s*–\s*/), r = (GE.find(p => low(p[0]) === low(m)) || [])[1];
        return T('A gender pair is the male and female of the same kind: king – queen, lion – lioness. Both words must be the same kind of person or animal.',
          r ? [`The feminine of ‘${m}’ is ‘${r}’`, `The pair gives ‘${f}’`, `So the mismatch is: ${a}`] : null,
          'Say the feminine of the first word of each pair and compare.',
          `${W(q)[0] ? `Option ${W(q)[0][0]} (${W(q)[0][1]}) is a correct pair. ` : ''}The question asks for the WRONG pair.`,
          'Underline "mismatch" before you choose.');
      }
      const m = qw(q), o = W(q).map(([k, v]) => [k, v, (GE.find(p => low(p[1]) === low(v)) || [])[0]]).find(x => x[2]);
      return T('The feminine form is the female of the same kind: horse – mare, uncle – aunt. Sometimes we add -ess (host – hostess), sometimes it is a new word (brother – sister).',
        [`‘${m}’ is male`, `The female of the same kind: ‘${a}’`],
        'Picture the family or the animal — who is the female of the same kind?',
        o ? `Option ${o[0]} (${o[1]}) is feminine, but of ‘${o[2]}’ — not of ‘${m}’.` : 'Any female word will not do; it must be the pair of this word.',
        'Learn the new-word pairs: horse – mare, nephew – niece, uncle – aunt.');
    }),

    // ═════════════ English — Everyday English ═════════════
    enPic: G(q => {
      const s = Q(q);
      const idea = /shape/i.test(s) ? 'A shape is named by its number of sides: 3 triangle, 4 square/rectangle, 5 pentagon, 6 hexagon. Count the corners — they are equal to the sides.'
        : /sign/i.test(s) ? 'Road signs talk in pictures: a red circle says "do not", an arrow says "turn this way", a red cross says "hospital". Look at the picture, not the colour only.'
        : /map|direction/i.test(s) ? 'On a map the top is North, the bottom South, right East, left West. Start at the first place and see which way you go.'
        : 'A face tells the feeling: a smile is happy, tears or a down-turned mouth sad, open mouth and wide eyes surprised, frowning eyebrows angry.';
      return T(idea, null, /shape/i.test(s) ? 'Put a finger on one corner and count around.' : /map/i.test(s) ? 'Put your finger on the first place and move it to the second — which edge of the map did you move towards?' : 'Look at the one most important part of the picture and name it.',
        /shape/i.test(s) ? 'Shapes with 5 and 6 sides look alike — count, do not guess.' : /map/i.test(s) ? `Start from the place after "from" (${(s.match(/from the ([^?]+)\?/i) || [])[1] || 'the second place'}) — starting from the other place gives the opposite direction.`
          : /sign/i.test(s) ? 'Do not guess from the colour alone — read the drawing inside the sign: an arrow shows a turn, a cross or H a hospital, a bar across a circle says "not allowed".' : 'Look at the eyebrows and the mouth together — one detail alone can mislead (an open mouth can be surprise or shouting).',
        'Look first, read the options after.');
    }),
    enOrdinal: G(q => {
      const s = Q(q), a = A(q);
      if (/ordinal/i.test(s)) {
        const w = qw(q), card = W(q).find(([, v]) => !/(st|nd|rd|th)$/i.test(v)), same = W(q).find(([, v]) => low(v).startsWith(low(w).slice(0, 3)) && /(th|st|nd|rd)$/i.test(v));
        return T('Ordinal numbers tell the place in a line: first, second, third, fourth … Cardinal numbers tell how many: one, two, three. "After nine" means the NEXT place.',
          [`After ${low(w)} comes the next number`, `Its place word: ${a}`],
          'Count one more, then add the place ending (-th, or first/second/third).',
          same ? `Option ${same[0]} (${same[1]}) is the place of ${low(w)} itself, not the one after it.${card ? ` And ‘${card[1]}’ is a counting number, not a place.` : ''}` : card ? `Option ${card[0]} (${card[1]}) is a counting number, not a place word.` : 'Take the NEXT number, not the same one.',
          'Next number first, then the place ending.');
      }
      return T('Days and months always come in the same circle, like the hours on a clock: after the last one, we start again. Say the list from the start to find the place.', null,
        'Say the days (or months) in order from the beginning and stop at the given one.',
        /month of the year|day of the week/i.test(s) ? (() => { const v = W(q).find(([, x]) => /^(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)$/i.test(x)) || W(q).find(([, x]) => /^(oneth|twoth|threeth)$/i.test(x)); return v ? `Option ${v[0]} (${v[1]}) ${/th$/i.test(v[1]) ? 'is not a word — one, two, three have their own place words: first, second, third' : 'is a counting number; the sentence needs a place word (first, second …)'}.` : 'Count from the start of the list: the first one is "first", not "one".'; })()
          : `Before and after are easy to mix up — "before" is the one you say just earlier.${W(q)[0] ? ` Option ${W(q)[0][0]} (${W(q)[0][1]}) is not next to it in the list.` : ''}`,
        'Write the list once in the margin and point.');
    }),
    enClock: G(q => {
      const a = A(q), m = a.match(/(quarter past|quarter to|half past)\s+(\w+)/), o = m && W(q).find(([, v]) => v.includes(m[2]) && !v.startsWith(m[1]));
      return T('A clock has two hands: the short hand tells the hour, the long hand the minutes. Long hand on 3 = quarter past, on 6 = half past, on 9 = quarter to (15 minutes are left till the next hour).',
        null, 'Look at the long hand first (3, 6, 9 or 12), then the short hand.',
        o ? `Option ${o[0]} (${o[1]}) uses the right hour word with the wrong part. ${m[1] === 'quarter to' ? 'Long hand on 9 means 15 minutes are LEFT before the hour, so it is "quarter to".' : m[1] === 'quarter past' ? 'Long hand on 3 means 15 minutes have PASSED, so it is "quarter past".' : 'Long hand on 6 means half an hour has passed.'}` : 'With "quarter to", the short hand is just before the next number — name that next hour.',
        'Long hand → part of the hour; short hand → which hour.');
    }),
    enExpr: G(q => {
      const s = Q(q), a = A(q), TYPE = v => (/^may i|^can i|^could i/i.test(v) ? 'asking for permission' : /please|could you|would you/i.test(v) ? 'a request' : /\?$/.test(v) ? 'a question' : /!$/.test(v) ? 'a greeting or a wish' : /^[A-Z][a-z]+ (down|up|the|your|it)?/.test(v) && v.split(' ').length <= 3 ? 'an order' : 'a statement');
      const say = /What will you say/i.test(s), GR = LB().GREET || [], gw = say && W(q).map(([k, v]) => [k, v, GR.find(g => g[1] === v)]).find(x => x[2]);
      const o = W(q).find(([, v]) => TYPE(v) !== TYPE(a)) || W(q)[0];
      return T('We speak differently for each job: a request is polite ("Please …", "Could you …?"), permission asks if WE may do something ("May I …?"), an order is short and direct ("Sit down."), wishes fit the event ("Congratulations!").',
        null, /What will you say/i.test(s) ? 'Picture the moment and say the line aloud — which one would a kind person say?' : 'Look at the first words of each option: Please / May I / a short command.',
        gw ? `Option ${gw[0]} (${gw[1]}) belongs to another moment — ${capW(gw[2][0])} — not this one.` : o ? `Option ${o[0]} (${o[1]}) is ${TYPE(o[1])}${say ? ' — it does not fit this moment' : ''}.` : 'Match the words to the job.',
        'Request = please; permission = may I; order = short command.');
    }),

    // ═════════════ English — More words and grammar (2026 paper) ═════════════
    enCapital: G(q => {
      const a = A(q), o = W(q)[0];
      const miss = o && (() => { const x = o[1].split(' '), y = a.split(' '); const i = y.findIndex((t, j) => t !== x[j]); return i >= 0 ? `‘${y[i].replace(/[.,!?]$/, '')}’` : null; })();
      return T('Capital letters go at the start of every sentence, for the word "I", and for names of people, places, days and months. Everything else stays small.',
        [`Check the first word: capital?`, `Check "I" and every name`, `Only one option has all of them right: ${a}`],
        'Check the names first — that usually removes three options.',
        miss ? `Option ${o[0]} (${o[1]}) misses the capital in ${miss}.` : 'One small letter in a name makes the sentence wrong.',
        'Underline every name before you look at the options.');
    }),
    enVerbFill: G(q => {
      const s = lastLine(q), a = A(q);
      const clue = /^please/i.test(s) ? '"Please" gives an order or request → the base word' : /will|shall|can|must|should/i.test(s) ? '"will / can / must" → the base word' : /yesterday|last|ago/i.test(s) ? 'a past time word → the past form' : /\b(is|are|am)\b|now/i.test(s) ? '"is / are / am" or "now" → the -ing form' : /every|always|daily/i.test(s) ? '"every day / always" with he / she → the -s form' : 'the time words of the sentence decide the form';
      const o = W(q)[0];
      return T('A verb changes its form with time: close (base), closes (he/she every day), closed (past), closing (going on now). The other words of the sentence tell which form fits.',
        [`Clue in the sentence: ${clue}`, `So: ${s.replace(/_+/, a)}`],
        'Find the clue word first (please, will, yesterday, is, every day).',
        o ? `Option ${o[0]} (${o[1]}) is a real form of the verb, but it does not match the clue of this sentence.` : 'All options are forms of one verb — only the clue decides.',
        'Clue word → form; read the whole sentence back.');
    }),
    enFamily: G(q => {
      const gs = genSteps(q), bad = gs.find(x => /not a word/i.test(x));
      return T('A word family shares one ending: -all gives ball, call, tall, wall. Put each letter in front of the ending and say it — all four words must be real.', null,
        'Say each letter with the ending aloud; drop any group with even one word that has no meaning.',
        bad ? `${bad} One wrong word spoils the whole group.` : 'One wrong word spoils the whole group.',
        'Test every letter of the group, not just the first two.');
    }),
    enSmallWords: G(q => {
      const a = A(q).split(/,\s*/).map(low), o = W(q).map(([k, v]) => [k, v, v.split(/,\s*/).find(x => !a.includes(low(x)))]).find(x => x[2]);
      return T('Small words can be made from the letters of a big word, like small toys made from one set of blocks. Every word in the group must be real AND use only letters of the big word.', null,
        'In each group look for the one odd word — a group with even one non-word is wrong.',
        o ? `Option ${o[0]} has ‘${o[2]}’ — that is not a real word, so the whole group is wrong.` : 'One non-word spoils the whole group.',
        'Check every word in the group, not only the first.');
    }),
    enSound: G(q => {
      const L = (Q(q).match(/'([A-Z])'/) || [])[1] || '', a = A(q);
      return T(`A letter can have two sounds. ${L === 'C' ? '‘c’ before e, i, y usually sounds like s (city, cycle); before a, o, u it sounds like k (cat, cup).' : L === 'G' ? '‘g’ before e, i often sounds like j (giraffe, gem); before a, o, u it sounds hard (game, gold).' : 'Say each word and listen only to that letter.'}`,
        [`Say all four words aloud`, `‘${a}’ — the ${L} sounds different`],
        'Read each word aloud and listen only to the first sound.',
        `Do not go by the letter you see — ${W(q).map(x => x[1]).join(', ')} all share one sound; only ‘${a}’ is different.`,
        'Your ear decides, not your eye.');
    }),
    enMonths: G(q => {
      return T('Months have 30 or 31 days, and February 28 (29 in a leap year). The knuckle trick: on your fist, a knuckle = 31 days, a gap = 30 (except February).', null,
        'Use the knuckle trick or the rhyme "Thirty days have September, April, June and November".',
        'Seven months have 31 days and only four have 30 — February has neither, so do not count it in either group.',
        'Count on your knuckles; do not guess.');
    }),
    enOppPair: G(q => {
      return T('A word can have more than one opposite: old × new (for things) and old × young (for people). So check each pair on its own — both can be right, or only one.', null,
        'Check (A) alone, then (B) alone, then pick the option that says exactly that.',
        'Do not think only one pair can be right — sometimes both are; and a pair like Big × Large has the SAME meaning, so it is not opposite.',
        'Mark each pair ✔ or ✘ first, then read the options.');
    }),
    enNotRhyme: G(q => {
      const a = A(q);
      return T('Rhyme is about sound, not spelling. cut – put look alike but sound different; boy – toy sound alike. Say the pair aloud.',
        [`Say each pair aloud`, `‘${a}’ — the ending sounds are different`],
        'Close your eyes and listen: do the two endings sound the same?',
        `‘${a}’ has the same letters at the end, so the eye says "rhyme" — but the ear says no.`,
        'Trust your ear, not the spelling.');
    }),

    // ═════════════ English medium — grammar ═════════════
    enPronoun: G(q => {
      const a = A(q), PR = { he: 'one boy or man', she: 'one girl or woman', it: 'a thing or an animal', they: 'many people or things', we: '"I" together with others', i: 'the speaker', you: 'the person spoken to',
        him: 'one boy (after the action word)', her: 'one girl (after the action word) / belonging to her', them: 'many (after the action word)', us: '"me and others" (after the action word)', me: 'the speaker (after the action word)',
        herself: 'the same girl did it', himself: 'the same boy did it', themselves: 'the same people did it', myself: 'I did it myself', hers: 'belonging to her (alone at the end)', his: 'belonging to him', their: 'belonging to them', our: 'belonging to us' };
      const o = W(q).find(([, v]) => PR[low(v)]);
      return T('A pronoun stands in place of a noun, like a substitute player. First find who it stands for — one or many, boy or girl, a thing — then pick the pronoun for that.', null,
        'Ask: who or what does the blank stand for? Then choose the pronoun that fits.',
        o ? `Option ${o[0]} (${o[1]}) is used for ${PR[low(o[1])]} — that is not who the blank stands for.` : 'Check one or many, boy or girl.',
        'Point to the noun the blank replaces before choosing.');
    }),
    enPos: G(q => {
      const s = Q(q), a = A(q);
      if (/Fill in the blank/i.test(s)) {
        const o = W(q).find(([, v]) => /^more\s/.test(v)) || W(q).find(([, v]) => /est$/.test(v)) || W(q)[0];
        return T('Comparing words: big → bigger (two things, with "than") → biggest (more than two, with "the … of all"). Short words add -er / -est; long words use more / most.',
          null, '"than" in the sentence → -er form; "the … of all" → -est form.',
          o ? `Option ${o[0]} (${o[1]}) ${/^more/.test(o[1]) ? 'uses "more" with a short word — short words take -er' : /est$/.test(o[1]) ? 'is for comparing more than two; "than" compares only two' : 'does not fit the comparing clue of the sentence'}.` : 'Look for "than".',
          'Find "than" or "of all" first.');
      }
      return T('Every word has a job: a noun names (table), a verb is an action (swim), an adjective describes (brave), an adverb tells how (bravely). Three words share one job; find the one with a different job.', null,
        'Ask of each word: is it a name, an action, a describing word, or a "how" word?',
        'Do not decide by the ending only: "early" and "fast" are adverbs without -ly, and "friendly" ends in -ly but describes a noun.',
        'Put each word in a small sentence to see its job.');
    }),
    enAdverb: G(q => {
      const a = A(q), sen = lastLine(q), than = /\bthan\b/i.test(sen), all = /\bof all\b|\bthe _/i.test(sen), o = W(q).find(([, v]) => /^more\s/.test(v)) || W(q).find(([, v]) => /est$/.test(v)) || W(q).find(([, v]) => /ly$/.test(v)) || W(q)[0];
      const sup = all || /\bever\b|\bthe _+/i.test(sen), IRR = { goodest: 'good is irregular: good → better → best, so there is no "goodest"', gooder: 'good is irregular: good → better → best', badder: 'bad is irregular: bad → worse → worst', baddest: 'bad is irregular: bad → worse → worst', fastly: 'there is no "fastly" — "fast" itself already tells how', hardly: '"hardly" means "almost not" — the opposite of what the sentence means', lately: '"lately" means "recently" — not the word needed here' };
      const why = v => (IRR[low(v)] && low(v) !== low(a) ? IRR[low(v)] : /^more\s/.test(v) ? 'uses "more" with a short word — short words add -er' : /^most\s/.test(v) ? 'uses "most" with a short word — short words add -est' : /est$/.test(v) ? (than ? 'is the "of all" form; "than" compares only two' : 'compares many things, but this sentence does not compare at all') : /er$/.test(v) && !than ? (sup ? 'compares only two; "the … ever / of all" needs the -est form' : 'compares two things, but there is no "than" here')
        : /ly$/.test(v) ? (v === 'lately' ? 'means "recently" — not the word needed here' : `adds -ly, but ‘${a}’ itself already tells how`) : /(ness|ful|en)$/.test(v) ? 'is a different kind of word (a naming word or an action), it cannot fill this blank' : sup ? `does not compare; "the … ever / of all" needs ‘${a}’` : `describes a thing (a ${v} …); to tell how or when, we need ‘${a}’`);
      return T('"than" compares two → -er (heavier); "the … of all" → -est; "how something is done" → -ly (slowly). Some words stay the same: fast, hard, late, early.',
        null, 'Find the clue word in the sentence (than / of all / how) and match the form.',
        o ? `Option ${o[0]} (${o[1]}): ${why(o[1])}.` : 'Look for the clue word.',
        'Clue word first, then the form.');
    }),
    enCollective: G(q => {
      const o = W(q).find(([, v]) => COLLE[low(v)]);
      return T('A collective noun is the name of a group: a flock of sheep, a herd of cows, a bunch of keys. Each group name belongs to its own things — like each team has its own players.', null,
        'Say "a ___ of …" with each option aloud — the pair you have heard is right.',
        o ? `Option ${o[0]} (${o[1]}) is the group name for ${COLLE[low(o[1])]} — not for the things in this sentence.` : 'Each group name fits only its own things.',
        'Learn them in pairs.');
    }),
    enContraction: G(q => {
      const a = A(q), full = qw(q), o = W(q).find(([, v]) => /'/.test(v)) || W(q)[0];
      return T("A short form joins two words and puts an apostrophe (') exactly where letters are left out: do not → don't (the o of not goes). will not → won't is a special one.",
        [`${full} → which letters drop out?`, `The apostrophe sits there: ${a}`],
        'Write the two words, cross out the missing letters, and put the apostrophe in that gap.',
        o ? `Option ${o[0]} (${o[1]}) ${/'/.test(o[1]) ? 'has the apostrophe in the wrong place — it must sit where the letters were removed' : 'has no apostrophe, so it is a different word or no word'}.` : "No apostrophe = no short form.",
        "Apostrophe = missing letters.");
    }),
    enPluralPair: G(q => {
      const a = A(q), [s, p] = a.split(/\s*-\s*/), o = W(q)[0], w = low(s);
      const [right, why] = /[^aeiou]y$/.test(w) ? [s.slice(0, -1) + 'ies', 'consonant + y → ies'] : /(s|x|ch|sh)$/.test(w) || /^(mango|potato|tomato|hero)$/.test(w) ? [s + 'es', 'this ending takes -es'] : /^(photo|piano|radio|zoo|roof)$/.test(w) ? [s + 's', 'this word just adds -s'] : /fe$/.test(w) ? [s.slice(0, -2) + 'ves', 'fe → ves'] : /f$/.test(w) ? [s.slice(0, -1) + 'ves', 'f → ves'] : [null, ''];
      return T('Plural rules: most words + s; s, x, ch, sh and some -o words + es (mango → mangoes, potato → potatoes); consonant + y → ies; f / fe → ves (but roof → roofs); photo, piano, radio, zoo just + s.',
        right && right !== p ? [`${s}: ${why}`, `So ${s} → ${right}, not ${p}`, `The wrong pair: ${a}`] : null,
        'Check each pair against the rule for its ending.',
        o ? `Option ${o[0]} (${o[1]}) looks odd but is correct (it is one of the exceptions). The question asks for the WRONG pair.` : 'The question asks for the wrong pair.',
        'Learn the -o lists: mangoes, potatoes, tomatoes, heroes — but photos, pianos, radios, zoos.');
    }),

    // ═════════════ English medium — words and spelling ═════════════
    enAnagram: G(q => {
      const clue = (Q(q).match(/name of (?:a |an )?(.+?)\.?$/) || [])[1] || '', a = A(q), o = W(q)[0];
      return T('An anagram uses exactly the same letters in a new order: LOOP → POOL. Every letter is used once — no more, no less — and the new word must match the clue.', null,
        'Read each option aloud — only one is a real word that matches the clue.',
        o ? `Option ${o[0]} (${o[1]}) uses the same letters, but it is not a real word${clue ? ` for "${clue}"` : ''}. The clue decides.` : 'The clue decides between options.',
        'Letters the same? Real word? Matches the clue? — three checks.');
    }),
    enAlpha: G(q => {
      const order = ((genSteps(q)[0] || '').split(':')[1] || '').split(',').map(x => x.trim()).filter(Boolean), a = A(q), o = W(q).map(([k, v]) => [k, v, order.indexOf(v)]).find(x => x[2] >= 0);
      let why = ''; if (o) { let i = 0; while (i < o[1].length && i < a.length && o[1][i] === a[i]) i++; if (o[1][i] && a[i]) why = ` (first difference: ‘${o[1][i]}’ and ‘${a[i]}’)`; }
      return T('Alphabetical order is dictionary order: compare the first letters; if they are the same, compare the second; then the third — like sorting by surname, then by first name.', null,
        'Line the words up, skip the letters they share, and compare the first letter that differs.',
        o ? `Option ${o[0]} (${o[1]}) is actually number ${o[2] + 1} in the order${why}.` : 'Compare letter by letter.',
        'Write the order in the margin before choosing.');
    }),
    enMissing: G(q => {
      const pat = lastLine(q), a = A(q), fill = v => { const L = v.split(/,\s*/); let i = 0; return pat.replace(/_/g, () => L[i++] || '_').replace(/\s+/g, ''); }, o = W(q)[0];
      return T('Read the letters you can see and guess the word first — like guessing a friend from half a photo. Then the missing letters are easy.',
        [`Visible: ${pat}`, `The word is ${fill(a)}`, `Missing letters: ${a}`],
        'Say the visible letters aloud and fill the gaps with each option.',
        o ? `Option ${o[0]} (${o[1]}) makes ${fill(o[1])} — not a word.` : 'Fill in and read the whole word.',
        'Fill the gaps and read the full word before choosing.');
    }),
    enHomophone: G(q => {
      const a = A(q), o = W(q).find(([, v]) => HOMOE[low(v)]) || W(q)[0];
      return T('Homophones sound the same but mean different things: peace (no fighting) and piece (a part). Only the meaning in the sentence tells which one to write.',
        HOMOE[low(a)] ? [`‘${a}’ means ${HOMOE[low(a)]}`, `${lastLine(q).replace(/_+/, a)}`] : null,
        'Ask what the sentence needs — then pick the spelling with that meaning.',
        o ? `Option ${o[0]} (${o[1]}) ${HOMOE[low(o[1])] ? `means ${HOMOE[low(o[1])]}` : 'is not a correct word'} — it sounds alike but does not fit this sentence.` : 'Sound alike, meaning different.',
        'Read the whole sentence before choosing.');
    }),
    enAssoc: G(q => {
      const place = (Q(q).match(/word '([^']+)'/) || [])[1] || '', items = {}; for (const m of Q(q).matchAll(/\(([a-d])\)\s*([^(]+?)(?=\s{2,}\(|\s*$|\n)/g)) items[m[1]] = m[2].trim();
      const ans = A(q).split(/,\s*/), o = W(q).find(([, v]) => v.split(/,\s*/).some(x => !ans.includes(x)));
      const bad = o && o[1].split(/,\s*/).find(x => !ans.includes(x));
      return T('Picture the place and walk through it in your mind: what would you see there? Words that belong to the place go together.',
        place ? [`Picture: ${place}`, `You see there: ${ans.map(x => items[x] || x).join(', ')}`, `So: ${A(q)}`] : null,
        'Ask of each word: would I see this at the place? Strike out the ones you would not.',
        o && bad ? `Option ${o[0]} (${o[1]}) includes (${bad}) ${items[bad] || ''} — you would not find it at a ${low(place)}.` : 'One wrong item spoils the option.',
        'Picture the place first.');
    }),
    enSuffix: G(q => {
      const a = A(q), o = W(q).find(([, v]) => /less$|ful$/.test(v)) || W(q)[0];
      return T('Word endings change the meaning: -ful = full of (careful), -less = without (careless), un- = not (unhappy). Match the words in quotes with the ending.',
        [`Words in quotes: "${(Q(q).match(/"([^"]+)"/) || [])[1] || ''}"`, `${/without/.test(Q(q)) ? 'without → -less' : /full of/.test(Q(q)) ? 'full of → -ful' : /not/.test(Q(q)) ? 'not → un-' : 'match the ending'}`, `So: ${a}`],
        'Find the key word in quotes: "full of", "without" or "not".',
        o ? `Option ${o[0]} (${o[1]}) ${/less$/.test(o[1]) ? 'means "without", the opposite' : /ful$/.test(o[1]) ? 'means "full of", the opposite' : 'is not a real word'}.` : '-ful and -less are opposites.',
        '-ful full, -less without, un- not.');
    }),
    enOrdSpell: G(q => {
      const a = A(q), card = W(q).find(([, v]) => !/(st|nd|rd|th)$/i.test(v)), bad = W(q).find(([, v]) => /fifthy|fortie|fiftie|thirthy|eightth|seveneth|foureth|oneth/i.test(v));
      return T('For a big ordinal, only the LAST word changes: 53 → fifty-third (fifty stays). one → first, two → second, three → third; the rest add -th (fifth, ninth, eighth drop or change a letter).',
        [`Keep the tens word: ${a.split(/\s*-\s*/)[0]}`, `Change the last word to its place form: ${a.split(/\s*-\s*/)[1] || ''}`],
        'Spell the tens word as you write the number, then change only the end.',
        bad ? `Option ${bad[0]} (${bad[1]}) misspells a part — the tens are fifty, forty, thirty (no h, no ie), and eighth, seventh, fourth, first are fixed spellings.` : card ? `Option ${card[0]} (${card[1]}) is the counting number, not the place.` : 'Only the last word changes.',
        'Tens stay; last word changes.');
    }),
    enStory: G(q => {
      const s = Q(q), title = /title/i.test(s), body = s.split('\n')[1] || '', o = W(q).map(([k, v]) => [k, v, wordsOf(v).filter(x => !/^(the|and|day|one|his|her|was)$/.test(x)).some(x => low(body).includes(x))]).find(x => !x[2]) || W(q)[0];
      return T(title ? 'A good title tells the main idea in a few words — who did what. It fits the whole story, not one small part.' : 'What comes next must follow from the story — the same characters, the same mood. A happy ending does not suddenly turn angry.',
        null, title ? 'Ask: who is the main person and what did they do? Find the title that says that.' : 'Read the last line again and ask: what would happen just after this?',
        o ? `Option ${o[0]} (${o[1]}) ${o[2] === false ? 'talks about something that is not in the story' : 'does not match the main idea or the mood of the story'}.` : 'Stay with the story.',
        title ? 'Main person + main action = title.' : 'Same characters, same mood.');
    }),
  });
})(typeof window !== 'undefined' ? window : globalThis);
