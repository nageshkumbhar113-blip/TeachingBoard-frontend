/* ════════════════════════════════════════
   kindTeach.js — the experienced teacher's explanation (owner 2026-12-15: "Digital Teacher फक्त वाचून दाखवतो —
   अनुभवी शिक्षक हवा, जो शिकवून समजावून सांगेल").
   For a kind of question, from THIS question's own numbers:
     idea  — समजून घ्या: why it works, with an everyday picture
     steps — पद्धत 1: the rule, step by step, with the question's numbers
     easy  — पद्धत 2: the quick / mental way (तोंडी, तर्क, check the options backwards)
     trap  — नेहमीची चूक: the mistake children make here (often one of the wrong options)
     tip   — परीक्षेत: which way to use in the paper
   Loaded after engineApi.js: it wraps ENGINE.make / kindPractice / paper / fixedTest / similar, adds q.teach and the
   same text at the end of q.explanation (so the app shows it without a new AAB). Test 1–4 stay the same (the
   fingerprint uses only question, options and answer). Own words; no AI.
   Format approved by the owner 2026-12-07 (rule → steps → trick → trap, two methods: सूत्र + तोंडी).
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const E = root.ENGINE; if (!E) return;
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a)), lcm = (a, b) => a / gcd(a, b) * b;
  const frac = s => { const m = String(s ?? '').trim().match(/^(\d+)\/(\d+)$/); return m ? [+m[1], +m[2]] : null; };
  const mixedOf = s => { const m = String(s ?? '').trim().match(/^(\d+)\s+(\d+)\/(\d+)$/); return m ? [+m[1], +m[2], +m[3]] : null; };
  const fs = f => `${f[0]}/${f[1]}`;
  const red = f => { const g = gcd(f[0], f[1]); return [f[0] / g, f[1] / g]; };
  const OPT = ['A', 'B', 'C', 'D'];

  // ── the teachers of each kind: (q, en) → { idea, steps, easy, trap, tip } or null ──
  const K = {};

  // अपूर्णांकांची तुलना — the greatest / smallest of four fractions
  K.fracOrder = (q, en) => {
    const fr = OPT.map(k => frac(q.options[k])); if (fr.some(x => !x)) return null;
    const big = /मोठा|greatest/i.test(q.question), best = frac(q.options[q.answer]);
    const W = big ? (en ? 'greatest' : 'मोठा') : (en ? 'smallest' : 'लहान');
    const sameD = fr.every(f => f[1] === fr[0][1]), sameN = fr.every(f => f[0] === fr[0][0]);
    const steps = [];
    if (sameD) {
      steps.push(en ? `All four have the same denominator ${fr[0][1]}: every part is the same size.` : `चारही अपूर्णांकांचा छेद ${fr[0][1]} — म्हणजे प्रत्येक भाग सारख्याच आकाराचा.`);
      steps.push(en ? `So just compare the numerators: ${fr.map(f => f[0]).join(', ')}.` : `मग फक्त अंश पाहा: ${fr.map(f => f[0]).join(', ')}.`);
      steps.push(en ? `The ${big ? 'biggest' : 'smallest'} numerator is ${best[0]} → ${fs(best)} is the ${W}.` : `सर्वांत ${big ? 'मोठा' : 'लहान'} अंश ${best[0]} → ${fs(best)} सर्वांत ${W}.`);
    } else if (sameN) {
      steps.push(en ? `All four have the same numerator ${fr[0][0]}: the same number of parts is taken.` : `चारही अंश ${fr[0][0]} — म्हणजे प्रत्येकात तितकेच भाग घेतले.`);
      steps.push(en ? `A smaller denominator means bigger parts. Denominators: ${fr.map(f => f[1]).join(', ')}.` : `छेद लहान = एक भाग मोठा. छेद: ${fr.map(f => f[1]).join(', ')}.`);
      steps.push(en ? `The ${big ? 'smallest' : 'biggest'} denominator is ${best[1]} → ${fs(best)} is the ${W}.` : `सर्वांत ${big ? 'लहान' : 'मोठा'} छेद ${best[1]} → ${fs(best)} सर्वांत ${W}.`);
    } else {
      const L = fr.reduce((a, f) => lcm(a, f[1]), 1);
      if (L <= 240) {
        steps.push(en ? `Make the denominators the same: the LCM of ${fr.map(f => f[1]).join(', ')} is ${L}.` : `छेद सारखे करा: ${fr.map(f => f[1]).join(', ')} यांचा ल.सा.वि. = ${L}.`);
        steps.push(fr.map(f => `${fs(f)} = ${f[0] * L / f[1]}/${L}`).join(',  '));
        steps.push(en ? `Now the numerators: ${fr.map(f => f[0] * L / f[1]).join(', ')} → the ${big ? 'biggest' : 'smallest'} is ${best[0] * L / best[1]}, so ${fs(best)}.` : `आता अंश पाहा: ${fr.map(f => f[0] * L / f[1]).join(', ')} → सर्वांत ${big ? 'मोठा' : 'लहान'} ${best[0] * L / best[1]}, म्हणून ${fs(best)}.`);
      } else {
        steps.push(en ? 'Compare two at a time by cross-multiplying (a/b vs c/d: a×d vs c×b).' : 'दोन-दोन घेऊन तिरकस गुणाकार करा (a/b व c/d: a×d आणि c×b).');
        for (const f of fr.filter(x => x !== fr.find(y => fs(y) === fs(best)))) steps.push(`${fs(best)} : ${fs(f)} → ${best[0]}×${f[1]} = ${best[0] * f[1]},  ${f[0]}×${best[1]} = ${f[0] * best[1]}`);
        steps.push(en ? `${fs(best)} wins every time → the ${W}.` : `प्रत्येक वेळी ${fs(best)} जिंकतो → सर्वांत ${W}.`);
      }
    }
    const half = fr.filter(f => 2 * f[0] > f[1]).map(fs), less = fr.filter(f => 2 * f[0] < f[1]).map(fs);
    const easy = half.length && less.length
      ? (en ? `Compare with ½ (double the numerator; if it is more than the denominator, the fraction is more than ½): more than ½ → ${half.join(', ')}; less than ½ → ${less.join(', ')}. Now look only inside the right group.`
        : `½ शी तुलना करा (अंश दुप्पट केला आणि तो छेदापेक्षा मोठा झाला तर अपूर्णांक ½ पेक्षा मोठा): ½ पेक्षा मोठे → ${half.join(', ')}; लहान → ${less.join(', ')}. आता फक्त योग्य गटात पाहा.`)
      : (en ? 'Think of a bread: the bigger the denominator, the more friends share it, so the smaller each piece.' : 'भाकरी आठवा: छेद जितका मोठा, तितके जास्त मित्र वाटून घेतात — म्हणून प्रत्येकाचा तुकडा लहान.');
    return {
      idea: en ? 'A fraction is equal parts of one thing. The denominator tells into how many parts it is cut, the numerator how many we take. Cut into more parts, each part gets smaller.'
        : 'अपूर्णांक म्हणजे एका वस्तूचे समान भाग. छेद सांगतो किती भाग केले, अंश सांगतो किती घेतले. जितके जास्त भाग कराल, तितका प्रत्येक भाग लहान.',
      steps, easy,
      trap: en ? 'Do not pick the fraction with the biggest numbers: 1/8 looks big but is smaller than 1/3.' : 'मोठे आकडे दिसले म्हणून मोठा अपूर्णांक समजू नका: 1/8 हा 1/3 पेक्षा लहान आहे.',
      tip: en ? 'same denominators or same numerators → 5 seconds. Otherwise cross-multiply only the two closest ones.': 'छेद किंवा अंश सारखे असतील तर 5 सेकंदात उत्तर. नाहीतर जवळच्या दोघांचाच तिरकस गुणाकार करा.',
    };
  };

  // पूर्णांकयुक्त अपूर्णांक — improper ↔ mixed
  K.mixed = (q, en) => {
    const toMixed = /पूर्णांकयुक्त अपूर्णांकात|into a mixed number/i.test(q.question);
    if (toMixed) {
      const f = (q.question.match(/(\d+)\/(\d+)/) || []).slice(1).map(Number), a = mixedOf(q.options[q.answer]); if (f.length < 2 || !a) return null;
      const [p, d] = f, [w, r] = a;
      return {
        idea: en ? `${p}/${d} means ${p} pieces, each 1/${d} of a whole. ${d} pieces make one whole. So how many wholes are there in ${p} pieces?` : `${p}/${d} म्हणजे ${p} तुकडे, प्रत्येक तुकडा एका पूर्णाचा 1/${d}. ${d} तुकडे = 1 पूर्ण. मग ${p} तुकड्यांत किती पूर्ण?`,
        steps: [
          en ? `Divide: ${p} ÷ ${d}. Table of ${d}: ${d} × ${w} = ${d * w}, ${d} × ${w + 1} = ${d * (w + 1)} (too big).` : `भागा: ${p} ÷ ${d}. ${d} चा पाढा: ${d} × ${w} = ${d * w}, ${d} × ${w + 1} = ${d * (w + 1)} (जास्त होतात).`,
          en ? `Quotient ${w} = whole ones. Remainder ${p} − ${d * w} = ${r} = pieces left.` : `भागाकार ${w} = पूर्ण भाग. बाकी ${p} − ${d * w} = ${r} = उरलेले तुकडे.`,
          en ? `The denominator stays ${d}: ${p}/${d} = ${w} ${r}/${d}.` : `छेद तोच ${d} राहतो: ${p}/${d} = ${w} ${r}/${d}.`,
        ],
        easy: en ? `Check backwards: ${w} × ${d} + ${r} = ${p} ✔ — if you get the numerator back, the answer is right.` : `उलट तपासा: ${w} × ${d} + ${r} = ${p} ✔ — परत अंश आला म्हणजे उत्तर बरोबर.`,
        trap: en ? `The remainder must be smaller than the denominator, and the denominator does not change. An option like ${w} ${r + d}/${d} or ${w} ${d}/${r} is wrong.` : `बाकी नेहमी छेदापेक्षा लहान, आणि छेद बदलत नाही. ${w} ${r + d}/${d} किंवा ${w} ${d}/${r} असे पर्याय चुकीचे.`,
        tip: en ? 'one division, then check the remainder < denominator.': 'एक भागाकार, मग बाकी < छेद आहे का एवढं पाहा.',
      };
    }
    const m = (q.question.match(/(\d+)\s+(\d+)\/(\d+)/) || []).slice(1).map(Number), ans = frac(q.options[q.answer]); if (m.length < 3 || !ans) return null;
    const [w, r, d] = m;
    return {
      idea: en ? `${w} ${r}/${d} means ${w} wholes and ${r} more pieces of size 1/${d}. Cut every whole into ${d} pieces and count all the pieces.` : `${w} ${r}/${d} म्हणजे ${w} पूर्ण आणि वर 1/${d} आकाराचे ${r} तुकडे. प्रत्येक पूर्णाचे ${d} तुकडे करा आणि सगळे तुकडे मोजा.`,
      steps: [
        en ? `${w} wholes = ${w} × ${d} = ${w * d} pieces.` : `${w} पूर्ण = ${w} × ${d} = ${w * d} तुकडे.`,
        en ? `Add the ${r} extra pieces: ${w * d} + ${r} = ${w * d + r}.` : `वरचे ${r} तुकडे मिळवा: ${w * d} + ${r} = ${w * d + r}.`,
        en ? `The denominator stays ${d}: ${w} ${r}/${d} = ${fs(ans)}.` : `छेद तोच ${d}: ${w} ${r}/${d} = ${fs(ans)}.`,
      ],
      easy: en ? `Short rule: (whole × denominator + numerator) / denominator = (${w} × ${d} + ${r})/${d}.` : `छोटा नियम: (पूर्णांक × छेद + अंश) / छेद = (${w} × ${d} + ${r})/${d}.`,
      trap: en ? `Do not just add the numbers (${w} + ${r} = ${w + r}) — first multiply the whole by the denominator.` : `आकडे फक्त मिळवू नका (${w} + ${r} = ${w + r}) — आधी पूर्णांकाला छेदाने गुणा.`,
      tip: en ? 'multiply, add, keep the denominator — 10 seconds.': 'गुणा, मिळवा, छेद तोच ठेवा — 10 सेकंद.',
    };
  };

  // आकृती: रेखांकित भागाचा सममूल्य अपूर्णांक
  K.circleFrac = (q, en) => {
    const ex = String(q.explanation || ''), m = ex.match(/(\d+)\s*समान भाग, रेखांकित (\d+)/) || ex.match(/(\d+) equal parts in all, (\d+) shaded/);
    const ans = frac(q.options[q.answer]); if (!m || !ans) return null;
    const n = +m[1], k = +m[2], mult = ans[1] / n, base = red([k, n]);
    const looks = OPT.filter(o => o !== q.answer).map(o => frac(q.options[o])).filter(Boolean).map(f => `${fs(f)} = ${fs(red(f))}`).join(',  ');
    return {
      idea: en ? 'Equivalent means the same amount, cut smaller. If a pizza quarter is cut into 2, it is 2/8 — you eat the same pizza.' : 'सममूल्य म्हणजे तेवढाच भाग, फक्त तुकडे लहान. पिझ्झाचा 1/4 भाग कापून 2 तुकडे केले तर 2/8 — खाल्लेला पिझ्झा तेवढाच.',
      steps: [
        en ? `Count all the equal parts: ${n} → this is the denominator.` : `एकूण समान भाग मोजा: ${n} → हा छेद.`,
        en ? `Count the shaded parts: ${k} → this is the numerator. Shaded = ${k}/${n}${fs(base) !== `${k}/${n}` ? ` = ${fs(base)}` : ''}.` : `रेखांकित भाग मोजा: ${k} → हा अंश. रेखांकित = ${k}/${n}${fs(base) !== `${k}/${n}` ? ` = ${fs(base)}` : ''}.`,
        en ? `Multiply the numerator AND the denominator by ${mult}: ${k}×${mult} / ${n}×${mult} = ${fs(ans)}.` : `अंश आणि छेद दोघांनाही ${mult} ने गुणा: ${k}×${mult} / ${n}×${mult} = ${fs(ans)}.`,
      ],
      easy: en ? `Or go backwards: make every option simple and look for ${fs(base)}. ${looks}  → only ${fs(ans)} = ${fs(base)}.` : `किंवा उलट जा: प्रत्येक पर्याय संक्षिप्त करा आणि ${fs(base)} शोधा. ${looks}  → फक्त ${fs(ans)} = ${fs(base)}.`,
      trap: en ? `Do not count the white parts (${n - k}/${n}), and never multiply only the top or only the bottom.` : `पांढरे (न रंगवलेले) भाग मोजू नका (${n - k}/${n}), आणि फक्त अंश किंवा फक्त छेद कधीच गुणू नका.`,
      tip: en ? 'write shaded/total, simplify, then match the options.': 'रेखांकित/एकूण लिहा, संक्षिप्त करा, मग पर्याय जुळवा.',
    };
  };

  // आकृती: रेखांकित भागाची शेकडेवारी
  K.shadePct = (q, en) => {
    const ex = String(q.explanation || ''), m = ex.match(/एकूण भाग = (\d+), रेखांकित = (\d+)/) || ex.match(/Total parts = (\d+), shaded = (\d+)/);
    if (!m) return null;
    const N = +m[1], k = +m[2], one = 100 / N, pct = k * one;
    return {
      idea: en ? 'Percent means "out of 100". If this figure had 100 small parts, how many would be shaded?' : 'टक्के म्हणजे "100 पैकी किती". या आकृतीचे 100 छोटे भाग असते, तर त्यातले किती रंगवलेले दिसले असते?',
      steps: [
        en ? `Count: total ${N} parts, shaded ${k} → ${k}/${N}.` : `मोजा: एकूण ${N} भाग, रंगवलेले ${k} → ${k}/${N}.`,
        en ? `To make ${N} into 100: 100 ÷ ${N} = ${one}. So one part = ${one}%.` : `${N} चे 100 करायला: 100 ÷ ${N} = ${one}. म्हणजे एक भाग = ${one}%.`,
        en ? `${k} parts × ${one}% = ${pct}%.` : `${k} भाग × ${one}% = ${pct}%.`,
      ],
      easy: en ? `Remember one part's percent: 10 parts → 10%, 20 → 5%, 25 → 4%, 50 → 2%. Here ${N} parts → ${one}% each.` : `एका भागाचे टक्के लक्षात ठेवा: 10 भाग → 10%, 20 → 5%, 25 → 4%, 50 → 2%. इथे ${N} भाग → प्रत्येकी ${one}%.`,
      trap: en ? `${k}% is wrong (that is just the count), and ${100 - pct}% is the white part — read whether the question asks shaded or not shaded.` : `${k}% चूक (ती फक्त मोजणी), आणि ${100 - pct}% हा पांढरा भाग — प्रश्न रंगवलेला विचारतो की न रंगवलेला ते नीट वाचा.`,
      tip: en ? 'one part = 100 ÷ total, then multiply.': 'एक भाग = 100 ÷ एकूण, मग गुणा.',
    };
  };

  // 8वी NMMS (schNmms.js): the teacher of its own fact / bank kinds (reason → समजून घ्या, ⚡ trick → पद्धत 2, trap, how to attack the form)
  if (root.SCH?.N8?.TEACH) Object.assign(K, root.SCH.N8.TEACH);
  if (root.SCH?.CET?.TEACH) Object.assign(K, root.SCH.CET.TEACH);   // MHT-CET (schCet.js)

  // the generator's own worked steps (the "1. … 2. …" lines of the explanation, without its trick line)
  const genSteps = q => String(q.explanation || '').split(/\n\s*\*\*👩‍🏫/)[0].split('\n').map(x => x.trim())
    .filter(x => /^[\d०-९]+[.)]\s/.test(x)).map(x => x.replace(/^[\d०-९]+[.)]\s*/, '')).filter(x => !/^(युक्ती|Trick|Tip)\s*[:：]/i.test(x));
  const genTrick = q => (String(q.explanation || '').match(/(?:युक्ती|Trick)\s*[:：]\s*(.+)/) || [])[1] || '';
  const nums = s => (String(s ?? '').replace(/,/g, '').match(/\d+(?:\.\d+)?/g) || []).map(Number);

  // ── add the teacher to every question the engine makes ──
  const HEAD = { mr: '**👩‍🏫 शिक्षक समजावतात**', en: '**👩‍🏫 The teacher explains**' };
  // a kind with no teacher of its own still gets one: the generator's worked steps and trick, plus the lesson's notes
  // (the notes step that best matches this kind → "समजून घ्या", the notes trap → "नेहमीची चूक"). So a new course
  // teaches from day one; a teacher written for the kind later makes it richer.
  const words = s => new Set(String(s || '').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(w => w.length > 2));
  function fromNotes(q, en) {
    const N = root.NOTES_DATA; if (!N || !q.lesson) return null;
    for (const ex of Object.keys(N)) {
      const id = N[ex].ids?.[q.lesson]; if (!id) continue;
      const nt = N[ex][en ? 'en' : 'mr']?.notes?.[id] || N[ex].mr?.notes?.[id]; if (!nt) continue;
      const kn = words((E.catalog(ex)[0]?.subjects || []).flatMap(s => s.lessons).flatMap(l => l.kinds || []).find(k => k.key === q.key)?.name + ' ' + q.question);
      let best = null, score = 0;
      for (const b of nt.blocks || []) {
        if (b.t !== 'step' || !Array.isArray(b.say) || !b.say.length) continue;
        const w = words(`${b.title} ${b.goal} ${b.say.join(' ')}`); let s = 0; for (const x of kn) if (w.has(x)) s++;
        if (s > score) { score = s; best = b; }
      }
      const trap = (nt.blocks || []).find(b => b.t === 'trap')?.items || [];
      return { idea: best ? best.say.join(' ') : '', trap: trap.slice(0, 2).join(' ') };
    }
    return null;
  }
  function generic(q, en) { const n = fromNotes(q, en) || {}; return { idea: n.idea || '', trap: n.trap || '' }; }
  function enrich(q) {
    try {
      if (!q || q.teach) return q;
      const en = q.lang === 'en', t = (K[q.key] ? K[q.key](q, en) : null) || generic(q, en); if (!t) return q;
      const own = Array.isArray(t.steps) && t.steps.length;
      if (!own) t.steps = genSteps(q);               // the rule's steps = the generator's own worked steps
      const ownEasy = !!t.easy; if (!t.easy) t.easy = genTrick(q);
      if (!t.steps.length) { const tr = genTrick(q); if (!tr) return q; t.steps = [tr]; if (!ownEasy) t.easy = ''; }   // a kind whose solution is one trick line
      q.teach = t;
      const L = en ? { idea: 'Understand', m1: 'Way 1 (the rule)', easy: 'Way 2 (quick)', trap: 'Common mistake', tip: 'In the paper' }
        : { idea: 'समजून घ्या', m1: 'पद्धत 1 (नियम)', easy: 'पद्धत 2 (तोंडी / तर्क)', trap: 'नेहमीची चूक', tip: 'परीक्षेत' };
      const out = [HEAD[en ? 'en' : 'mr']];
      if (t.idea) out.push(`${L.idea}: ${t.idea}`);
      if (own) out.push(`${L.m1}:`, ...t.steps.map((x, i) => `${i + 1}. ${x}`));   // the generator's own steps are already above
      if (t.easy && ownEasy) out.push(`${L.easy}: ${t.easy}`);
      if (t.trap) out.push(`${L.trap}: ${t.trap}`);
      if (t.tip) out.push(`${L.tip}: ${t.tip}`);
      q.explanation = `${q.explanation || ''}\n\n${out.join('\n')}`;
    } catch { /* never break a question */ }
    return q;
  }
  const all = r => (Array.isArray(r) ? r.map(enrich) : r);
  for (const fn of ['make', 'kindPractice', 'paper', 'fixedTest', 'similar']) {
    const f = E[fn]; if (typeof f !== 'function') continue;
    E[fn] = function (...a) { const r = f.apply(this, a); return r && typeof r.then === 'function' ? r.then(all) : all(r); };
  }
  E.teachOf = q => enrich(q).teach || null;
  E.teachKinds = () => Object.keys(K);
  // the "नेहमीची चूक" for the wrong option THIS student chose (owner 2026-12-16): the kind's teacher is run again with
  // that letter first (the teachers walk E.teachKit.OPT in order; trapOf files read E.teachKit.prefer). Only a trap that
  // really names that letter is returned — otherwise null and the question keeps its own trap.
  E.teachTrapFor = (q, key) => {
    if (!q || !key || key === q.answer || !K[q.key] || !OPT.includes(key)) return null;
    const kit = E.teachKit, save = OPT.slice();
    try {
      OPT.splice(0, OPT.length, key, ...save.filter(k => k !== key)); kit.prefer = key;
      const t = K[q.key](q, q.lang === 'en'), tr = t && t.trap;
      return typeof tr === 'string' && new RegExp(`^(पर्याय|Option) ${key}\\b`).test(tr) ? tr : null;
    } catch { return null; } finally { OPT.splice(0, OPT.length, ...save); kit.prefer = null; }
  };
  // the teacher files of each class add their kinds here (teach4.js …)
  E.teachAdd = obj => Object.assign(K, obj);
  E.teachKit = { gcd, lcm, frac, mixedOf, red, fs, nums, genSteps, genTrick, OPT };
})(typeof window !== 'undefined' ? window : globalThis);
