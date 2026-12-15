/* ════════════════════════════════════════
   sch7En.js — 7वी शिष्यवृत्ती (UPS, पूर्वीची 8वी): English (पेपर 2, प्रश्न 1–25)
   for Admin › Create Quiz › 🎓 शिष्यवृत्ती. Built from the 8th papers 2021–2026 and the first 7th UPS paper (April 2026):
   clock time, tenses, parts of speech, notice / advertisement, opposites, phrases, similes, passage with web diagram,
   punctuation, word grid, riddles, jumbled sentences, comparison, dialogue, modals, direct–indirect speech, adjectives,
   voice, homophones, spelling.
   No AI: tense / voice / speech / comparison forms are built by rules; passages, notices and dialogues are our own.
   Banks are in S.LANG7_B so 📚 साठा can grow them.
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const S = root.SCH; if (!S || !S.LANG_B) return;
  const T = S.T, B4 = S.LANG_B, LG = S.LANG;

  function mk(R, o) {
    const A = String(o.a), ws = [];
    o.w.forEach(v => { if (v == null) return; const s = String(v); if (s && s !== A && !ws.includes(s)) ws.push(s); });
    if (ws.length < 3) return null;
    const opts = R.shuffle([A, ...R.shuffle(ws).slice(0, 3)]);
    return { q: o.q, fig: o.fig || '', sfig: '', options: { A: opts[0], B: opts[1], C: opts[2], D: opts[3] }, answer: 'ABCD'[opts.indexOf(A)], steps: o.steps || [] };
  }
  const def = (key, name, gen) => { T[key] = { name, gen: (R, L) => gen(R, L || 2) }; };
  const vt = (R, Lv, order) => { const n = order.length, a = Lv === 1 ? 0 : Lv === 2 ? Math.floor(n / 3) : Math.floor(n / 2), b = Lv === 1 ? Math.max(0, Math.ceil(n / 2) - 1) : n - 1; return order[R.ri(a, b)]; };
  const pickN = (R, arr, n) => R.shuffle(arr.slice()).slice(0, n);
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const B7 = () => S.LANG7_B;
  // fill-in bank entry: [sentence with ____, answer, [wrong, wrong, wrong]]
  const fillQ = (R, bank, head) => { const [s, a, w] = R.pick(B7()[bank]); return mk(R, { q: `${head}\n${s}`, a, w: R.shuffle(w), steps: [s.replace(/_{3,}/, a)] }); };

  /* ───────────── Clock time ───────────── */
  const NW = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'], MW = { 5: 'five', 10: 'ten', 20: 'twenty', 25: 'twenty-five' };
  const hr = h => ((h - 1 + 12) % 12) + 1;
  const phrase = (h, m) => m === 0 ? `${NW[h]} o'clock` : m === 15 ? `quarter past ${NW[h]}` : m === 30 ? `half past ${NW[h]}` : m === 45 ? `quarter to ${NW[hr(h + 1)]}` : m < 30 ? `${MW[m]} past ${NW[h]}` : `${MW[60 - m]} to ${NW[hr(h + 1)]}`;
  const tm = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
  const CTX = [['Rahul', 'What time does the train leave?', 'Station master', 'It leaves at'], ['Mother', 'When does your school start?', 'Minu', 'It starts at'], ['Ajay', 'What time does the film begin?', 'Ticket clerk', 'It begins at'], ['Grandpa', 'When does the shop open?', 'Shopkeeper', 'It opens at']];
  def('e7Clock', 'Clock time', (R, Lv) => {
    const h = R.ri(1, 12), m = R.pick(Lv === 1 ? [15, 30, 45, 0] : [15, 30, 45, 5, 10, 20, 25, 35, 40, 50, 55]), p = phrase(h, m);
    const wr = [tm(hr(h + 1), m), tm(h, (60 - m) % 60), tm(hr(h + 1), (60 - m) % 60), tm(hr(h - 1), m)].filter(x => x !== tm(h, m));
    if (vt(R, Lv, [1, 2]) === 1) { const [a, q, b, s] = R.pick(CTX);
      return mk(R, { q: `Read the dialogue and choose the correct clock time for the words in quotes.\n${a}: ${q}\n${b}: ${s} “${p}”.`, a: tm(h, m), w: wr, steps: [m > 30 ? `"${MW[60 - m] || 'quarter'} to ${NW[hr(h + 1)]}" = ${60 - m} minutes before ${hr(h + 1)}` : `"${p}"`, `= ${tm(h, m)}`] }); }
    return mk(R, { q: `How do we say the time ${tm(h, m)} in words?`, a: p, w: [phrase(hr(h + 1), m), phrase(h, (60 - m) % 60 || 30), phrase(hr(h - 1), m), m === 0 ? `half past ${NW[h]}` : `${NW[h]} o'clock`].filter(x => x !== p), steps: [`${tm(h, m)} = ${p}`] });
  });

  /* ───────────── Tenses (12) ───────────── */
  const VB = [['play', 'plays', 'played', 'played', 'playing', 'cricket'], ['write', 'writes', 'wrote', 'written', 'writing', 'a letter'], ['eat', 'eats', 'ate', 'eaten', 'eating', 'a mango'], ['sing', 'sings', 'sang', 'sung', 'singing', 'a song'],
    ['draw', 'draws', 'drew', 'drawn', 'drawing', 'a picture'], ['make', 'makes', 'made', 'made', 'making', 'a kite'], ['clean', 'cleans', 'cleaned', 'cleaned', 'cleaning', 'the room'], ['watch', 'watches', 'watched', 'watched', 'watching', 'a cartoon'],
    ['finish', 'finishes', 'finished', 'finished', 'finishing', 'the homework'], ['build', 'builds', 'built', 'built', 'building', 'a sandcastle'], ['plant', 'plants', 'planted', 'planted', 'planting', 'trees'], ['cook', 'cooks', 'cooked', 'cooked', 'cooking', 'dinner']];
  const SB = [['Ravi', 's'], ['My sister', 's'], ['She', 's'], ['He', 's'], ['They', 'p'], ['We', 'p'], ['The children', 'p'], ['I', 'i']];
  const TN = ['Simple present', 'Present continuous', 'Present perfect', 'Present perfect continuous', 'Simple past', 'Past continuous', 'Past perfect', 'Past perfect continuous', 'Simple future', 'Future continuous', 'Future perfect', 'Future perfect continuous'];
  function vform([b, s, pa, pp, ing], st, i) {
    const be = { s: 'is', p: 'are', i: 'am' }[st], was = st === 'p' ? 'were' : 'was', hv = st === 's' ? 'has' : 'have';
    return [st === 's' ? s : b, `${be} ${ing}`, `${hv} ${pp}`, `${hv} been ${ing}`, pa, `${was} ${ing}`, `had ${pp}`, `had been ${ing}`, `will ${b}`, `will be ${ing}`, `will have ${pp}`, `will have been ${ing}`][i];
  }
  const tnear = i => { const t = Math.floor(i / 4), a = i % 4; return [...[0, 1, 2, 3].filter(x => x !== a).map(x => t * 4 + x), ...[0, 1, 2].filter(x => x !== t).map(x => x * 4 + a)]; };
  def('e7Tense', 'Tenses', (R, Lv) => {
    const v = R.pick(VB), [sj, st] = R.pick(SB), i = Lv === 1 ? R.pick([0, 1, 4, 5, 8]) : Lv === 2 ? R.pick([0, 1, 2, 4, 5, 6, 8, 9]) : R.ri(0, 11), f = vform(v, st, i);
    if (vt(R, Lv, [1, 2]) === 1) return mk(R, { q: `Find the tense of the verb in quotes.\n${sj} “${f}” ${v[5]}.`, a: `${TN[i]} tense`, w: R.shuffle(tnear(i)).map(k => `${TN[k]} tense`), steps: [`“${f}” → ${TN[i]} tense`] });
    return mk(R, { q: `Complete the sentence using the correct form of the verb in the ${TN[i].toLowerCase()} tense.\n${sj} ________ ${v[5]}.`, a: f, w: R.shuffle(tnear(i)).map(k => vform(v, st, k)), steps: [`${TN[i]}: ${sj} ${f} ${v[5]}.`] });
  });

  /* ───────────── Voice ───────────── */
  const AS = [['Ravi', 's', 'Ravi'], ['The teacher', 's', 'the teacher'], ['My mother', 's', 'my mother'], ['The children', 'p', 'the children'], ['She', 's', 'her'], ['They', 'p', 'them'], ['I', 'i', 'me'], ['We', 'p', 'us'], ['He', 's', 'him']];
  const OV = [['write', 'writes', 'wrote', 'written', 'writing', 'a letter', 's'], ['draw', 'draws', 'drew', 'drawn', 'drawing', 'a picture', 's'], ['sing', 'sings', 'sang', 'sung', 'singing', 'a song', 's'], ['clean', 'cleans', 'cleaned', 'cleaned', 'cleaning', 'the room', 's'],
    ['plant', 'plants', 'planted', 'planted', 'planting', 'trees', 'p'], ['catch', 'catches', 'caught', 'caught', 'catching', 'the ball', 's'], ['build', 'builds', 'built', 'built', 'building', 'a house', 's'], ['break', 'breaks', 'broke', 'broken', 'breaking', 'the glass', 's'],
    ['make', 'makes', 'made', 'made', 'making', 'kites', 'p'], ['wash', 'washes', 'washed', 'washed', 'washing', 'the clothes', 'p'], ['eat', 'eats', 'ate', 'eaten', 'eating', 'mangoes', 'p'], ['win', 'wins', 'won', 'won', 'winning', 'the prize', 's'], ['open', 'opens', 'opened', 'opened', 'opening', 'the door', 's']];
  const VT = [[0, 'is', 'are'], [4, 'was', 'were'], [8, 'will be', 'will be'], [1, 'is being', 'are being'], [2, 'has been', 'have been'], [5, 'was being', 'were being']];
  def('e7Voice', 'Active and passive voice', (R, Lv) => {
    const [sj, st, ag] = R.pick(AS), v = R.pick(OV), k = R.ri(0, Lv === 1 ? 2 : 5), [ti, a1, a2] = VT[k], n = v[6] === 'p' ? 1 : 0, aux = n ? a2 : a1;
    const act = `${sj} ${vform(v, st, ti)} ${v[5]}.`, pas = (x, p) => `${cap(v[5])} ${x} ${p} by ${ag}.`, ans = pas(aux, v[3]);
    const w = [...VT.filter((_, j) => j !== k).map(t => pas(t[1 + n], v[3])), pas(aux, v[2] !== v[3] ? v[2] : v[4]), pas(n ? a1 : a2, v[3])];
    if (Lv > 1 && R.r() < 0.4) {   // 2026 paper: passive voice of a question
      const qk = R.ri(0, 4), lsj = /^(The|My|She|They|We|He)\b/.test(sj) ? sj[0].toLowerCase() + sj.slice(1) : sj, beQ = { s: 'Is', p: 'Are', i: 'Am' }[st];
      const aq = [`${st === 's' ? 'Does' : 'Do'} ${lsj} ${v[0]} ${v[5]}?`, `Did ${lsj} ${v[0]} ${v[5]}?`, `Will ${lsj} ${v[0]} ${v[5]}?`, `${beQ} ${lsj} ${v[4]} ${v[5]}?`, `${st === 's' ? 'Has' : 'Have'} ${lsj} ${v[3]} ${v[5]}?`][qk];
      const pq = k => [`${n ? 'Are' : 'Is'} ${v[5]} ${v[3]} by ${ag}?`, `${n ? 'Were' : 'Was'} ${v[5]} ${v[3]} by ${ag}?`, `Will ${v[5]} be ${v[3]} by ${ag}?`, `${n ? 'Are' : 'Is'} ${v[5]} being ${v[3]} by ${ag}?`, `${n ? 'Have' : 'Has'} ${v[5]} been ${v[3]} by ${ag}?`][k];
      return mk(R, { q: `Choose the correct passive voice of the question.\n${aq}`, a: pq(qk), w: R.shuffle([0, 1, 2, 3, 4].filter(k => k !== qk).map(pq)).concat([`${n ? 'Is' : 'Are'} ${v[5]} ${v[3]} by ${ag}?`]),
        steps: [`The question stays a question; the object “${v[5]}” comes first.`, ['Do / Does → is / are + past participle', 'Did → was / were + past participle', 'Will → will … be + past participle', 'Is / are + -ing → is / are being + past participle', 'Has / have → has / have been + past participle'][qk], pq(qk)] });
    }
    return mk(R, { q: `Choose the correct passive voice of the sentence.\n${act}`, a: ans, w: R.shuffle(w), steps: [`${TN[ti]} tense → passive: ${aux} + past participle (${v[3]})`, `Object "${v[5]}" becomes the subject; "${sj}" → by ${ag}`, ans] });
  });

  /* ───────────── Direct and indirect speech ───────────── */
  const PPL = [['Ram', 'm'], ['Renu', 'f'], ['Amit', 'm'], ['Neha', 'f'], ['Rohan', 'm'], ['Sita', 'f'], ['Sameer', 'm'], ['Priya', 'f']];
  function speech(R, g, lg) {
    const he = g === 'm' ? 'he' : 'she', his = g === 'm' ? 'his' : 'her', lo = lg === 'm' ? 'him' : 'her', t = R.ri(0, 5);
    const adj = R.pick(['happy', 'tired', 'hungry', 'busy', 'ready']), ob = R.pick(['mangoes', 'cricket', 'music']);
    return [
      [`I am ${adj}.`, `was ${adj}`, [`is ${adj}`, `had ${adj}`, `am ${adj}`, `have ${adj}`]],
      [`I like ${ob}.`, `liked ${ob}`, [`likes ${ob}`, `like ${ob}`, `had like ${ob}`, `is liking ${ob}`]],
      ['I am reading a book.', 'was reading a book', ['is reading a book', 'am reading a book', 'read a book', 'has reading a book']],
      ['I will help you.', `would help ${lo}`, [`will help ${lo}`, 'would help you', `will helped ${lo}`, `would helping ${lo}`]],
      ['I can swim.', 'could swim', ['can swim', 'could swam', 'can swam', 'could swimming']],
      ['I have finished my work.', `had finished ${his} work`, [`has finished ${his} work`, 'had finished my work', `have finished ${his} work`, `had finish ${his} work`]],
    ][t].concat([he]);
  }
  def('e7Speech', 'Direct and indirect speech', (R, Lv) => {
    const [a, b] = pickN(R, PPL, 2), [dir, ok, bad, he] = speech(R, a[1], b[1]);
    const why = ['Reporting verb in the past → am / is → was, like → liked, will → would, can → could, have → had', `"I" → ${he}, "my" → ${he === 'he' ? 'his' : 'her'}, "you" → ${b[1] === 'm' ? 'him' : 'her'}`];
    if (vt(R, Lv, [1, 2]) === 1) return mk(R, { q: `Complete the sentence using the correct alternative.\nDirect speech: ${a[0]} said to ${b[0]}, “${dir}”\nIndirect speech: ${a[0]} told ${b[0]} that ${he} ________.`, a: ok, w: R.shuffle(bad), steps: [...why, `${a[0]} told ${b[0]} that ${he} ${ok}.`] });
    const full = x => `${a[0]} told ${b[0]} that ${x}.`;
    return mk(R, { q: `Choose the correct indirect speech.\n${a[0]} said to ${b[0]}, “${dir}”`, a: full(`${he} ${ok}`), w: [full(`${he} ${bad[0]}`), full(`I ${ok}`), full(`${he} ${bad[1]}`), `${a[0]} told ${b[0]} that “${dir}”`], steps: [...why, full(`${he} ${ok}`)] });
  });

  /* ───────────── Degrees of comparison ───────────── */
  const FACTS = [['Mount Everest', 'high', 'higher', 'highest', 'mountain in the world'], ['The Nile', 'long', 'longer', 'longest', 'river in the world'], ['The cheetah', 'fast', 'faster', 'fastest', 'land animal'],
    ['Jupiter', 'big', 'bigger', 'biggest', 'planet in the solar system'], ['The blue whale', 'large', 'larger', 'largest', 'animal on the earth'], ['Ravi', 'tall', 'taller', 'tallest', 'boy in our class'], ['This book', 'interesting', 'more interesting', 'most interesting', 'book in the library']];
  const OBJ = [['Tree', 'tall', 'taller', 'short', 'shorter'], ['Pencil', 'long', 'longer', 'short', 'shorter'], ['Balloon', 'big', 'bigger', 'small', 'smaller']];
  function cmpFig(kind, a, b) {
    const SF = 'font-family="Nirmala UI, Arial, sans-serif" font-size="14" font-weight="700" text-anchor="middle"';
    let s = '';
    if (kind === 'Tree') [[80, a, 'A'], [190, b, 'B']].forEach(([x, h, l]) => { s += `<rect x="${x - 6}" y="${150 - h * 0.35}" width="12" height="${h * 0.35}" fill="#8b5a2b"/><polygon points="${x - 32},${150 - h * 0.3} ${x + 32},${150 - h * 0.3} ${x},${150 - h}" fill="#4caf50" stroke="#2e7d32"/><text x="${x}" y="168" ${SF}>${l}</text>`; });
    if (kind === 'Pencil') [[40, a, 'A'], [100, b, 'B']].forEach(([y, L, l]) => { s += `<text x="16" y="${y + 6}" ${SF}>${l}</text><rect x="30" y="${y - 9}" width="${L}" height="18" fill="#facc15" stroke="#a16207"/><polygon points="${30 + L},${y - 9} ${30 + L + 22},${y} ${30 + L},${y + 9}" fill="#fde68a" stroke="#a16207"/>`; });
    if (kind === 'Balloon') [[80, a, 'A'], [190, b, 'B']].forEach(([x, r, l]) => { s += `<line x1="${x}" y1="${80 + r / 2}" x2="${x}" y2="150" stroke="#555"/><ellipse cx="${x}" cy="${80 - r / 2 + r / 2}" rx="${r / 2}" ry="${r / 1.7}" fill="#f87171" stroke="#b91c1c"/><text x="${x}" y="168" ${SF}>${l}</text>`; });
    return `<svg class="qfig" viewBox="0 0 270 175" width="270" height="175" xmlns="http://www.w3.org/2000/svg">${kind === 'Tree' ? '<line x1="10" y1="150" x2="260" y2="150" stroke="#222" stroke-width="2"/>' : ''}${s}</svg>`;
  }
  def('e7Degree', 'Degrees of comparison', (R, Lv) => {
    if (vt(R, Lv, [1, 2]) === 1) {
      const [K, p, c, op, oc] = R.pick(OBJ), eq = R.r() < 0.2, big = K === 'Pencil' ? [190, 110] : K === 'Tree' ? [130, 80] : [70, 42], sw = R.r() < 0.5, [ha, hb] = eq ? [big[0], big[0]] : sw ? [big[1], big[0]] : big;
      const A = `${K} A`, Bn = `${K} B`, aSmall = ha < hb;
      const T_ = eq ? [`${A} is as ${p} as ${Bn}.`] : aSmall ? [`${A} is not as ${p} as ${Bn}.`, `${Bn} is ${c} than ${A}.`, `${A} is ${oc} than ${Bn}.`] : [`${A} is ${c} than ${Bn}.`, `${Bn} is not as ${p} as ${A}.`, `${Bn} is ${oc} than ${A}.`];
      const F_ = eq ? [`${A} is ${c} than ${Bn}.`, `${Bn} is ${c} than ${A}.`, `${A} is not as ${p} as ${Bn}.`, `${A} is ${oc} than ${Bn}.`] : aSmall ? [`${A} is as ${p} as ${Bn}.`, `${A} is ${c} than ${Bn}.`, `${Bn} is not as ${p} as ${A}.`, `${Bn} is ${oc} than ${A}.`] : [`${A} is as ${p} as ${Bn}.`, `${Bn} is ${c} than ${A}.`, `${A} is not as ${p} as ${Bn}.`, `${A} is ${oc} than ${Bn}.`];
      const a = R.pick(T_);
      return mk(R, { fig: cmpFig(K, ha, hb), q: 'Look at the picture and choose the correct comparison.', a, w: R.shuffle(F_), steps: [eq ? `Both are of the same size → "as ${p} as"` : `${aSmall ? A : Bn} is smaller in size`, a] });
    }
    const [s, p, c, sp, cl] = R.pick(FACTS), ch = cl.split(' ')[0];
    if (R.r() < 0.5) {
      const ans = `${s} is the ${sp} ${cl}.`, bad = sp.startsWith('most') ? `the ${p}est` : `the most ${p}`;
      return mk(R, { q: `Choose the superlative degree of the sentence.\nNo other ${cl.replace(ch, ch)} is as ${p} as ${s.replace(/^The /, 'the ')}.`, a: ans, w: [`${s} is the ${c} ${cl}.`, `${s} is ${bad} ${cl}.`, `${s} is ${sp} than any other ${cl}.`, `${s} is as ${p} as the ${cl}.`], steps: [`Positive → superlative: "the ${sp}"`, ans] });
    }
    const ans = `${s} is ${c} than any other ${cl}.`;
    return mk(R, { q: `Choose the comparative degree of the sentence.\n${s} is the ${sp} ${cl}.`, a: ans, w: [`${s} is ${sp} than any other ${cl}.`, `${s} is ${c} than other ${cl}.`, `${s} is as ${p} as any other ${cl}.`, `${s} is the ${c} of all.`], steps: [`Superlative → comparative: "${c} than any other …"`, ans] });
  });

  /* ───────────── Word grid ───────────── */
  const GRIDW = { days: ['SUNDAY', 'MONDAY', 'FRIDAY', 'TUESDAY'], months: ['MAY', 'JUNE', 'JULY', 'MARCH', 'APRIL', 'AUGUST'], colours: ['RED', 'BLUE', 'GREEN', 'PINK', 'BLACK', 'WHITE', 'ORANGE'], animals: ['LION', 'TIGER', 'HORSE', 'ZEBRA', 'CAMEL', 'MONKEY'] };
  const CN = { days: 'days', months: 'months', colours: 'colours', animals: 'animals' };
  function gridFig(g) {
    const n = g.length, c = 30; let s = '';
    g.forEach((row, i) => row.forEach((ch, j) => { s += `<rect x="${j * c + 1}" y="${i * c + 1}" width="${c}" height="${c}" fill="#fff" stroke="#333"/><text x="${j * c + 16}" y="${i * c + 22}" font-family="Arial, sans-serif" font-size="16" text-anchor="middle">${ch}</text>`; }));
    return `<svg class="qfig" viewBox="0 0 ${n * c + 2} ${n * c + 2}" width="${n * c + 2}" height="${n * c + 2}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  }
  def('e7Grid', 'Find words in the grid', (R, Lv) => {
    const cat = R.pick(Object.keys(GRIDW)), list = GRIDW[cat], n = 7, [w1, w2] = pickN(R, list, 2), AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const g = Array.from({ length: n }, () => Array.from({ length: n }, () => AZ[R.ri(0, 25)]));
    const r1 = R.ri(0, n - 1), c1 = R.ri(0, n - w1.length); [...w1].forEach((ch, k) => { g[r1][c1 + k] = ch; });
    let placed = false;
    for (let t = 0; t < 40 && !placed; t++) {
      const down = Lv > 1 && R.r() < 0.5, r = down ? R.ri(0, n - w2.length) : R.ri(0, n - 1), c = down ? R.ri(0, n - 1) : R.ri(0, n - w2.length);
      const cells = [...w2].map((ch, k) => [down ? r + k : r, down ? c : c + k, ch]);
      if (cells.some(([y, x, ch]) => y === r1 && x >= c1 && x < c1 + w1.length && g[y][x] !== ch)) continue;
      cells.forEach(([y, x, ch]) => { g[y][x] = ch; }); placed = true;
    }
    if (!placed) return null;
    const lines = [...g.map(r => r.join('')), ...g[0].map((_, j) => g.map(r => r[j]).join(''))], has = w => lines.some(l => l.includes(w));
    if (list.some(w => w !== w1 && w !== w2 && has(w))) return null;
    const tc = w => cap(w.toLowerCase()), ans = `${tc(w1)} – ${tc(w2)}`, others = list.filter(w => w !== w1 && w !== w2);
    const wr = [...others.map(o => `${tc(w1)} – ${tc(o)}`), ...others.map(o => `${tc(o)} – ${tc(w2)}`)];
    return mk(R, { fig: gridFig(g), q: `Find out the names of 2 ${CN[cat]} from the grid and choose the correct option.`, a: ans, w: R.shuffle(wr), steps: [`${w1}: row ${r1 + 1}`, `${w2} is also in the grid`, ans] });
  });

  /* ───────────── Banks ───────────── */
  const POS = [['The bank is next to the post office.', 'next', 'preposition'], ['We will meet next week.', 'next', 'adjective'], ['What did you do next?', 'next', 'adverb'], ['He runs fast.', 'fast', 'adverb'], ['This is a fast train.', 'fast', 'adjective'],
    ['She sings well.', 'well', 'adverb'], ['They dug a deep well.', 'well', 'noun'], ['Please light the lamp.', 'light', 'verb'], ['This box is very light.', 'light', 'adjective'], ['Switch on the light.', 'light', 'noun'],
    ['Wow! What a lovely garden!', 'Wow', 'interjection'], ['I was tired, but I finished the work.', 'but', 'conjunction'], ['He came after the bell rang.', 'after', 'conjunction'], ['We played after lunch.', 'after', 'preposition'],
    ['They are my best friends.', 'They', 'pronoun'], ['Honesty is the best policy.', 'Honesty', 'noun'], ['The old man walked slowly.', 'slowly', 'adverb'], ['The old man walked slowly.', 'old', 'adjective'], ['Birds fly in the sky.', 'fly', 'verb'],
    ['A fly sat on the cake.', 'fly', 'noun'], ['Alas! He failed again.', 'Alas', 'interjection'], ['She works hard.', 'hard', 'adverb'], ['This stone is hard.', 'hard', 'adjective'], ['The cat jumped over the wall.', 'over', 'preposition'],
    ['Either Ravi or Sita will sing.', 'or', 'conjunction'], ['She herself cooked the food.', 'herself', 'pronoun'], ['Rahul practises the flute daily.', 'daily', 'adverb'], ['I read a daily newspaper.', 'daily', 'adjective'],
    ['We water the plants every morning.', 'water', 'verb'], ['Please give me some water.', 'water', 'noun']];
  const POSN = ['noun', 'pronoun', 'adjective', 'verb', 'adverb', 'preposition', 'conjunction', 'interjection'];
  const POSWHY = { noun: 'names a person, place, thing or quality', pronoun: 'is used in place of a noun', adjective: 'tells more about a noun', verb: 'shows an action', adverb: 'tells how / when / where an action happens', preposition: 'shows the relation of a noun with another word', conjunction: 'joins words or sentences', interjection: 'shows a sudden feeling' };
  const PHRASE = [['The firemen soon ____ the fire.', 'put out', ['put on', 'put up', 'put off']], ['Please ____ the fan before you leave the room.', 'switch off', ['switch on', 'take after', 'look after']],
    ['I am ____ my lost pen. Have you seen it?', 'looking for', ['looking after', 'looking up', 'looking into']], ['Our school bus ____ on the way, so we were late.', 'broke down', ['broke up', 'broke into', 'broke out']],
    ['The match was ____ because of heavy rain.', 'called off', ['called on', 'called for', 'called in']], ['My grandfather ____ smoking ten years ago.', 'gave up', ['gave in', 'gave away', 'gave out']],
    ['Nurses ____ the patients in the hospital.', 'look after', ['look for', 'look into', 'look up']], ['He went to Pune in ____ a good job.', 'search of', ['spite of', 'front of', 'place of']],
    ['The team won the match ____ the bad weather.', 'in spite of', ['in place of', 'in front of', 'in case of']], ['Rohit was absent ____ fever.', 'because of', ['in spite of', 'in front of', 'instead of']],
    ['Our country has ____ natural resources.', 'plenty of', ['afraid of', 'welfare of', 'proud of']], ['Many people work for the ____ the poor.', 'welfare of', ['plenty of', 'afraid of', 'fond of']],
    ['The thief ran away when he ____ the police.', 'caught sight of', ['took care of', 'made fun of', 'got rid of']], ['Please ____ your little brother while I am out.', 'take care of', ['make fun of', 'get rid of', 'run out of']],
    ['We have ____ sugar. Please buy some.', 'run out of', ['taken care of', 'made fun of', 'caught sight of']], ['Wash your hands to ____ germs.', 'get rid of', ['take care of', 'run out of', 'look forward to']],
    ['I am ____ meeting my cousins in the holidays.', 'looking forward to', ['getting rid of', 'running out of', 'making fun of']], ['The aeroplane ____ at 7 a.m.', 'took off', ['took after', 'took in', 'took up']],
    ['Riya ____ her mother; she has the same smile.', 'takes after', ['takes off', 'takes in', 'takes over']], ['Can you ____ the meaning of this word in the dictionary?', 'look up', ['look after', 'look out', 'look down']]];
  const SIMILE = [['as slow as a snail', 'My little brother takes an hour to finish his breakfast. He is ____.'], ['as busy as a bee', 'Mother works from morning till night without rest. She is ____.'],
    ['as brave as a lion', 'The soldier fought the enemy without any fear. He was ____.'], ['as proud as a peacock', 'After winning the prize, Rohan showed it to everyone again and again. He was ____.'],
    ['as cunning as a fox', 'The trickster fooled the whole village with clever lies. He was ____.'], ['as light as a feather', 'This new school bag weighs almost nothing. It is ____.'],
    ['as white as snow', 'The new uniform was very clean and bright. It was ____.'], ['as black as coal', 'The night sky had no moon and no stars. It was ____.'],
    ['as cool as a cucumber', 'Even when the exam paper was very difficult, Anu stayed calm. She was ____.'], ['as quiet as a mouse', 'The baby was sleeping, so Raju moved about without making any noise. He was ____.'],
    ['as sweet as honey', 'Grandmother always speaks very lovingly. Her words are ____.'], ['as hungry as a wolf', 'After playing football for three hours, Sameer ate six chapatis. He was ____.'],
    ['as wise as an owl', 'Our old neighbour gives the best advice to everyone. He is ____.'], ['as strong as an ox', 'The farmer lifts a heavy sack of grain easily. He is ____.'],
    ['as cold as ice', 'In winter the water in the earthen pot is ____.'], ['as fresh as a daisy', 'After a good night’s sleep, Neha woke up full of energy. She felt ____.'], ['as gentle as a lamb', 'Our big dog never hurts anyone; children play with it happily. It is ____.']];
  const HOMO = [['The ____ rises in the east.', 'sun', ['son', 'sum', 'soon']], ['We ____ the match by two goals.', 'won', ['one', 'own', 'wan']], ['I can ____ the birds singing.', 'hear', ['here', 'hair', 'heir']],
    ['Please come ____ and sit with me.', 'here', ['hear', 'hare', 'heir']], ['The children forgot ____ books at home.', 'their', ['there', 'they’re', 'thier']], ['A ____ has seven days.', 'week', ['weak', 'wick', 'wake']],
    ['May I have a ____ of cake?', 'piece', ['peace', 'peas', 'pace']], ['The strong wind ____ the papers away.', 'blew', ['blue', 'blow', 'bloo']], ['The ship sailed on the ____.', 'sea', ['see', 'sae', 'say']],
    ['The bus ____ from Pune to Mumbai is ₹ 300.', 'fare', ['fair', 'fire', 'far']], ['She ____ the ball to her friend.', 'threw', ['through', 'thrown', 'throw']], ['Please ____ for me at the gate.', 'wait', ['weight', 'white', 'wade']],
    ['Do you ____ the answer to this question?', 'know', ['no', 'now', 'knew']], ['I ____ a letter to my uncle yesterday.', 'wrote', ['rote', 'rot', 'write']], ['There is a ____ in my sock.', 'hole', ['whole', 'hall', 'howl']],
    ['He ate the ____ pizza by himself.', 'whole', ['hole', 'hall', 'wall']], ['The king’s ____ lasted for forty years.', 'reign', ['rain', 'rein', 'ran']], ['Sita has long black ____.', 'hair', ['hare', 'here', 'hear']],
    ['The ____ ran fast but lost the race to the tortoise.', 'hare', ['hair', 'here', 'hear']], ['We must not ____ water.', 'waste', ['waist', 'west', 'wiste']], ['She wore a belt round her ____.', 'waist', ['waste', 'west', 'wait']]];
  const MODAL = [['You ____ not touch the electric wire. It is dangerous.', 'must', ['would', 'could', 'need']], ['____ I come in, sir?', 'May', ['Must', 'Should', 'Would']],
    ['My grandmother is eighty, but she ____ still read without glasses.', 'can', ['must', 'should', 'shall']], ['When I was five years old, I ____ ride a bicycle.', 'could', ['can', 'must', 'shall']],
    ['We ____ respect our elders.', 'should', ['might', 'could', 'may']], ['Look at the dark clouds! It ____ rain soon.', 'may', ['must not', 'need not', 'should not']],
    ['You ____ wear a helmet while riding a bike. It is the law.', 'must', ['might', 'need not', 'could']], ['____ you please pass me the salt?', 'Could', ['Must', 'Should', 'Need']],
    ['You look tired. You ____ take some rest.', 'should', ['must not', 'cannot', 'need not']], ['I ____ finish this work by tomorrow; I promise.', 'will', ['may', 'might', 'would']]];
  const DLG = [['“Where did you get this shell?” asked Mohan.\n“I ____ it on the beach,” said Ravi.\n“Wow! It is beautiful,” replied Mohan.', 'found', ['lost', 'threw', 'sold']],
    ['“Why are you late?” asked the teacher.\n“Sorry, ma’am. I ____ the bus,” said Neha.', 'missed', ['caught', 'drove', 'bought']], ['“Shall we go for a picnic on Sunday?” asked Asha.\n“That’s a ____ idea!” said Meena.', 'great', ['sad', 'late', 'lazy']],
    ['“Can I borrow your pencil?” asked Sunil.\n“____. Here it is,” said Raju.', 'Sure', ['Sorry', 'Goodbye', 'Never']], ['“Thank you for your help,” said the old lady.\n“You are ____,” replied Amit.', 'welcome', ['sorry', 'late', 'angry']],
    ['“What is the matter with you?” asked the doctor.\n“I have a bad ____, doctor,” said Sachin.', 'cold', ['shirt', 'kite', 'book']], ['“How was the match?” asked Father.\n“We ____ it by five runs!” shouted Raj happily.', 'won', ['lost', 'left', 'sold']]];
  const SLOGAN = [['Save water, save ____.', 'life', ['money', 'time', 'shoes']], ['Trees are our friends; let us ____ them.', 'protect', ['cut', 'burn', 'sell']], ['Health is ____.', 'wealth', ['weakness', 'waste', 'worry']],
    ['Say no to ____ bags.', 'plastic', ['cloth', 'jute', 'paper']], ['Each one, ____ one.', 'teach', ['beat', 'eat', 'cheat']], ['Don’t be a fool, ____ fuel.', 'save', ['waste', 'buy', 'burn']],
    ['Cleanliness is next to ____.', 'godliness', ['laziness', 'sadness', 'business']], ['Speed thrills but ____.', 'kills', ['fills', 'pays', 'plays']], ['Water is precious; don’t ____ it.', 'waste', ['save', 'store', 'drink']],
    ['Walk to school and keep the air ____.', 'clean', ['dirty', 'smoky', 'hot']]];
  const RIDDLE7 = [['I have keys but open no locks. I help you type letters. What am I?', 'a keyboard', ['a door', 'a box', 'a piano']], ['The more you take, the more you leave behind. What are they?', 'footsteps', ['coins', 'books', 'apples']],
    ['I am full of holes, but I can still hold water. What am I?', 'a sponge', ['a bucket', 'a net', 'a stone']], ['I have a neck but no head. What am I?', 'a bottle', ['a giraffe', 'a pencil', 'a pen']],
    ['I fly without wings and cry without eyes. What am I?', 'a cloud', ['a bird', 'a kite', 'a baby']], ['I am tall when I am young and short when I am old. What am I?', 'a candle', ['a tree', 'a boy', 'a bottle']],
    ['What has a thumb and four fingers but is not alive?', 'a glove', ['a hand', 'a clock', 'a comb']], ['I have many pages but I am not a tree. I tell stories. What am I?', 'a book', ['a leaf', 'a box', 'a bag']]];
  const JUMBLE7 = ['We were playing in the garden.', 'My father reads the newspaper every morning.', 'The children are flying kites on the terrace.', 'She has finished her homework.', 'They went to the zoo last Sunday.',
    'Our teacher told us an interesting story.', 'The farmer is working in his field.', 'I will visit my grandparents tomorrow.', 'Birds build their nests in trees.', 'Please close the door quietly.'];
  const ADJ7 = ['Ravi bought a {red}, {shiny} bicycle.', 'The {little} girl wore a {lovely} {pink} frock.', 'We saw {tall} trees and {green} fields.', 'The {old} farmer has {two} {strong} bullocks.',
    'A {wise} king ruled the {small} kingdom.', 'She gave me a {sweet}, {juicy} mango.', 'The {brave} soldier saved the {frightened} children.', 'He lives in a {big} {white} house near the river.',
    'My {younger} brother has a {black} puppy with {soft} fur.', 'Grandpa told us an {interesting} story.', 'The {four} {happy} children played {merry} games.', 'The {hot} tea was served in {small} {blue} cups.'];
  const PUNCT7 = ['Ravi’s bag is on the table.', 'Where are you going?', 'We bought apples, bananas, grapes and oranges.', 'Wow! What a lovely painting!', '“I am happy,” said Renu.',
    'Mumbai is the capital of Maharashtra.', 'Mr. Joshi teaches us English.', 'The children’s park is closed today.', 'Can you help me, please?', 'It’s raining heavily.', 'Sunita and I live in Nashik.'];
  const OPP7 = [['alike', 'different'], ['ancient', 'modern'], ['accept', 'refuse'], ['victory', 'defeat'], ['arrival', 'departure'], ['generous', 'mean'], ['borrow', 'lend'], ['punish', 'reward'], ['increase', 'decrease'],
    ['maximum', 'minimum'], ['rough', 'smooth'], ['success', 'failure'], ['guilty', 'innocent'], ['permanent', 'temporary'], ['import', 'export'], ['superior', 'inferior'], ['natural', 'artificial'], ['polite', 'rude'],
    ['careful', 'careless'], ['include', 'exclude'], ['entrance', 'exit'], ['praise', 'blame'], ['ascend', 'descend'], ['cruel', 'kind'], ['fresh', 'stale'], ['deep', 'shallow'], ['tame', 'wild'], ['freedom', 'slavery']];
  const PREFIX = [['possible', 'im'], ['polite', 'im'], ['patient', 'im'], ['perfect', 'im'], ['honest', 'dis'], ['agree', 'dis'], ['obey', 'dis'], ['like', 'dis'], ['appear', 'dis'], ['happy', 'un'], ['kind', 'un'], ['able', 'un'],
    ['tidy', 'un'], ['fair', 'un'], ['known', 'un'], ['correct', 'in'], ['complete', 'in'], ['visible', 'in'], ['active', 'in'], ['regular', 'ir'], ['responsible', 'ir'], ['legal', 'il'], ['literate', 'il'], ['logical', 'il']];
  const SPELL7_EN = ['necessary', 'separate', 'government', 'environment', 'knowledge', 'experience', 'restaurant', 'neighbour', 'committee', 'pronunciation', 'definitely', 'occasion', 'guarantee', 'independence',
    'temperature', 'tomorrow', 'address', 'beginning', 'believe', 'receive', 'achieve', 'science', 'scissors', 'island', 'calendar', 'grammar', 'February', 'Wednesday', 'vegetable', 'beautiful'];

  def('e7POS', 'Parts of speech', (R, Lv) => {
    const P = B7().POS, [s, w, p] = R.pick(P), same = P.filter(x => x[1] === w && x[2] !== p).map(x => x[2]);
    return mk(R, { q: `Which part of speech is the word ‘${w}’ in the given sentence?\n${s}`, a: p, w: [...new Set([...same, ...R.shuffle(POSN)])].filter(x => x !== p).slice(0, 3), steps: [`Here ‘${w}’ ${POSWHY[p]}`, `So it is ${/^[aeiou]/.test(p) ? 'an' : 'a'} ${p}.`] });
  });
  def('e7Phrase', 'Phrases and phrasal verbs', (R) => fillQ(R, 'PHRASE', 'Choose the correct phrase and complete the sentence.'));
  def('e7Simile', 'Similes (as … as)', (R, Lv) => {
    const SM = B7().SIMILE, i = R.ri(0, SM.length - 1), [sm, ctx] = SM[i];
    if (Lv === 3 && R.r() < 0.4) { const ad = sm.split(' ')[1], noun = sm.split(' as ')[1]; return mk(R, { q: `Complete the simile.\nas ________ as ${noun}`, a: ad, w: R.shuffle(SM.filter((_, j) => j !== i).map(x => x[0].split(' ')[1])), steps: [sm] }); }
    return mk(R, { q: `Choose the correct option and complete the sentence.\n${ctx}`, a: sm, w: R.shuffle(SM.filter((_, j) => j !== i).map(x => x[0])), steps: [ctx.replace('____', sm)] });
  });
  def('e7Homo', 'Homophones', (R) => fillQ(R, 'HOMO', 'Choose the correct word to fill in the blank.'));
  def('e7Modal', 'Modal auxiliaries', (R) => fillQ(R, 'MODAL', 'Choose the correct modal auxiliary for the sentence.'));
  def('e7Dialog', 'Complete the dialogue', (R) => fillQ(R, 'DLG', 'Choose the correct option and complete the dialogue.'));
  def('e7Slogan', 'Complete the slogan', (R) => fillQ(R, 'SLOGAN', 'Complete the following slogan.'));
  def('e7Riddle', 'Riddles', (R, Lv) => {
    if (Lv === 1 && R.r() < 0.5) { const RD = B4.RIDDLE, i = R.ri(0, RD.length - 1); return mk(R, { q: `Choose the correct answer for the riddle.\n${RD[i][0]}`, a: RD[i][1], w: R.shuffle(RD.filter((_, j) => j !== i).map(x => x[1])), steps: [`${RD[i][1]}`] }); }
    const [q, a, w] = R.pick(B7().RIDDLE7); return mk(R, { q: `Choose the correct answer for the riddle.\n${q}`, a, w: R.shuffle(w), steps: [`Answer: ${a}`] });
  });
  def('e7Jumble', 'Make a meaningful sentence', (R) => {
    const s = R.pick(B7().JUMBLE7), words = s.replace(/[.?!]$/, '').split(' '), low = words.map((w, i) => i === 0 && w !== 'I' ? w.toLowerCase() : w);
    const shown = R.shuffle(low.slice()).join(' / '), aux = ['were', 'are', 'has', 'is', 'will', 'was'].find(x => low.includes(x)), w = [];
    if (aux) { const rest = low.filter(x => x !== aux); w.push(`${cap(aux)} ${rest.join(' ')}?`); }
    w.push(cap(low.slice(1).join(' ')) + '.'); w.push(cap(low.slice(0, -1).join(' ')) + '.');
    const mix = low.slice(); for (let k = 0; k < 3; k++) { const a = R.ri(0, mix.length - 1), b = R.ri(0, mix.length - 1); [mix[a], mix[b]] = [mix[b], mix[a]]; } w.push(cap(mix.join(' ')) + '.');
    return mk(R, { q: `Choose the correct alternative to frame a meaningful statement.\n${shown}`, a: s, w, steps: ['Subject + verb + object + place / time', s] });
  });
  def('e7Adj', 'Count the adjectives', (R) => {
    const s = R.pick(B7().ADJ7), adj = [...s.matchAll(/\{(.+?)\}/g)].map(m => m[1]), n = adj.length, plain = s.replace(/[{}]/g, '');
    return mk(R, { q: `How many adjectives are there in the following sentence?\n${plain}`, a: String(n), w: [n + 1, n - 1, n + 2, n - 2].filter(x => x >= 0).map(String), steps: [`Adjectives: ${adj.join(', ')}`, `Total = ${n}`] });
  });
  // wrong copies of a correctly punctuated sentence
  function unpunct(s, R) {
    const out = new Set();
    if (/’/.test(s)) { out.add(s.replace(/’/, '')); out.add(s.replace(/’s/, 's’')); }
    if (/,/.test(s)) { out.add(s.replace(/,/g, '')); out.add(s.replace(/, /, ' ').replace(/ and/, ', and,')); }
    if (/\?$/.test(s)) { out.add(s.replace(/\?$/, '.')); out.add(s.replace(/\?$/, '!')); }
    if (/!/.test(s)) { out.add(s.replace(/!/g, '.')); out.add(s.replace(/!/, '?')); }
    if (/“/.test(s)) { out.add(s.replace(/[“”]/g, '')); out.add(s.replace('“', '').replace(',”', '”,')); }
    const caps = s.split(' ').map((w, i) => i > 0 && /^[A-Z][a-z]/.test(w) ? w.toLowerCase() : w).join(' '); out.add(caps);
    out.add(s[0].toLowerCase() + s.slice(1)); if (/\.$/.test(s)) out.add(s.replace(/\.$/, '?'));
    out.delete(s); return R.shuffle([...out]);
  }
  def('e7Punct', 'Punctuation', (R, Lv) => {
    if (vt(R, Lv, [1, 2]) === 1) { const E = B4.ENDS, i = R.ri(0, E.length - 1), [s, m] = E[i], sym = (m.match(/\((.)\)/) || [])[1];
      if (sym) return mk(R, { q: `Complete the sentence with the correct punctuation mark.\n${s}`, a: sym, w: ['?', '!', '.', ',', '“ ”'].filter(x => x !== sym), steps: [`${s}${sym} — ${m}`] }); }
    const s = R.pick(B7().PUNCT7);
    return mk(R, { q: 'Which sentence is correctly punctuated?', a: s, w: unpunct(s, R), steps: [`Correct: ${s}`] });
  });
  def('e7Opp', 'Opposites (words and prefixes)', (R, Lv) => {
    if (vt(R, Lv, [1, 2]) === 2) { const [w, p] = R.pick(B7().PREFIX), PF = ['un', 'dis', 'im', 'in', 'ir', 'il'];
      return mk(R, { q: `Choose the correct opposite of ‘${w}’ formed by adding a prefix.`, a: p + w, w: R.shuffle(PF.filter(x => x !== p)).map(x => x + w), steps: [`${w} → ${p}${w}`] }); }
    const O = [...B7().OPP7, ...(Lv === 1 ? B4.OPP : [])], i = R.ri(0, O.length - 1), rev = R.r() < 0.4, [w, a] = rev ? [O[i][1], O[i][0]] : O[i];
    return mk(R, { q: `Choose the correct opposite of the word ‘${w}’.`, a, w: R.shuffle(O.filter((_, j) => j !== i).map(p => rev ? p[0] : p[1])), steps: [`${w} × ${a}`] });
  });
  def('e7Spell', 'Spelling', (R) => {
    const P = [...B7().SPELL7_EN, ...B4.SPELL_EN], [a, ...rest] = pickN(R, P.filter(w => LG.misEn(w, R).length), 4), w = rest.map(x => LG.misEn(x, R)[0]);
    return mk(R, { q: 'Choose the word with the correct spelling.', a, w, steps: [`Correct: ${a}`, ...rest.map((x, k) => `${w[k]} ✘ → ${x} ✔`)] });
  });

  /* ───────────── Passages, notices, conversations (our own) ───────────── */
  const EN7_PASS = [
    [`Children’s Day Celebrated in K.V.M. High School\nNashik, 15 November: Our school celebrated Children’s Day with great enthusiasm on 14 November. The day began with a special assembly where teachers shared stories about Jawaharlal Nehru. Games and fun activities were arranged so that children could enjoy the day to the fullest. The celebration showed the importance of children’s rights and the need for a caring place for their growth. Overall, it was a joyful day.`, [
      ['The day began with ________.', 'a special assembly', ['a mass drill', 'various games', 'a prize distribution'], '“The day began with a special assembly…”'],
      ['What did the celebration show the importance of?', 'Children’s rights', ['Children’s behaviour', 'Children’s discipline', 'Children’s sports skills'], '“…showed the importance of children’s rights…”'],
      ['Whose stories did the teachers share?', 'Jawaharlal Nehru’s', ['Mahatma Gandhi’s', 'Abdul Kalam’s', 'Shivaji Maharaj’s'], '“…teachers shared stories about Jawaharlal Nehru.”'],
      ['This piece of writing is a ________.', 'report', ['letter', 'poem', 'notice'], 'It gives a heading, place and date and tells what happened — a report.']]],
    [`TWELVE FISHERMEN MISSING\nSagarole, Monday (24th): Twelve fishermen are said to be missing off the coast of Pankot since Monday. Heavy rains and storms were predicted for the whole of last week. Repeated warnings were given on TV and radio, but some boats still went out to sea. The Coast Guard has started a search with two ships and a helicopter.`, [
      ['What was predicted for the whole of last week?', 'Heavy rains and storms', ['Hot and dry weather', 'Chilling cold and biting winds', 'Snowstorms'], '“Heavy rains and storms were predicted…”'],
      ['Through which media were the warnings given?', 'TV and radio', ['Internet', 'Facebook', 'Newspaper only'], '“Repeated warnings were given on TV and radio…”'],
      ['How many fishermen are missing?', 'Twelve', ['Two', 'Twenty', 'Ten'], '“Twelve fishermen are said to be missing…”'],
      ['Who has started the search?', 'The Coast Guard', ['The fishermen’s families', 'The police', 'The school'], '“The Coast Guard has started a search…”']]],
    [`A. P. J. Abdul Kalam was born in Rameswaram, a small town in Tamil Nadu. His family was not rich, so as a young boy he sold newspapers to help his father. He loved to watch birds flying over the sea and dreamt of flying one day. He studied hard and became a great scientist. He worked on India’s rockets and missiles, so people called him the ‘Missile Man of India’. Later, he became the eleventh President of India. Even as President, he loved to meet children. He always told them, “Dream big and work hard to make your dreams come true.”`, [
      ['Where was Abdul Kalam born?', 'In Rameswaram', ['In Chennai', 'In Delhi', 'In Mumbai'], '“…born in Rameswaram, a small town in Tamil Nadu.”'],
      ['Why did young Kalam sell newspapers?', 'To help his father', ['To buy toys', 'To become famous', 'To meet children'], '“…he sold newspapers to help his father.”'],
      ['What did people call him?', 'The Missile Man of India', ['The Father of the Nation', 'The Iron Man of India', 'The Nightingale of India'], '“…people called him the ‘Missile Man of India’.”'],
      ['Which word in the passage means ‘a person who studies science’?', 'scientist', ['President', 'newspaper', 'missile'], 'scientist'],
      ['What advice did Kalam give to children?', 'Dream big and work hard', ['Sell newspapers', 'Watch birds every day', 'Become President'], '“Dream big and work hard…”']]],
    [`Our body is like a machine. To keep it working well, we need a balanced diet, regular exercise and enough sleep. A balanced diet has cereals, pulses, fruits, vegetables and milk. We should drink plenty of water every day. Junk food like chips and cold drinks tastes good, but it harms our body. Playing outdoor games such as kabaddi, kho-kho and football keeps us fit and active. Above all, we must sleep for at least eight hours every night.`, [
      ['Our body is compared to ________.', 'a machine', ['a tree', 'a house', 'a river'], '“Our body is like a machine.”'],
      ['Complete the web diagram: Outdoor games → kabaddi, kho-kho, ?', 'football', ['chess', 'carrom', 'ludo'], '“…kabaddi, kho-kho and football…”'],
      ['What harms our body?', 'Junk food', ['Fruits', 'Milk', 'Water'], '“Junk food like chips and cold drinks… harms our body.”'],
      ['How long should we sleep every night?', 'At least eight hours', ['Four hours', 'Six hours', 'Twelve hours'], '“…sleep for at least eight hours every night.”'],
      ['Which word in the passage means ‘healthy and strong’?', 'fit', ['plenty', 'junk', 'machine'], '“…keeps us fit and active.”']]],
    [`Meera was walking home from school when she saw a brown wallet lying near the bus stop. Inside, there was some money, a photograph and a card with an address. Meera did not keep the money. With her mother, she went to the address written on the card. An old man opened the door. When he saw his wallet, his eyes filled with tears of joy. “This wallet has my pension money for the whole month,” he said. He thanked Meera and blessed her. Meera felt proud and happy.`, [
      ['Where did Meera find the wallet?', 'Near the bus stop', ['In her school', 'In the market', 'In her house'], '“…lying near the bus stop.”'],
      ['Which of these was NOT in the wallet?', 'A key', ['Some money', 'A photograph', 'A card'], 'money, a photograph and a card — no key'],
      ['Who went with Meera to the old man’s house?', 'Her mother', ['Her teacher', 'Her friend', 'Her brother'], '“With her mother, she went…”'],
      ['‘His eyes filled with tears of joy’ means the old man was ________.', 'very happy', ['very sad', 'very angry', 'very sleepy'], 'tears of joy = great happiness'],
      ['Which quality of Meera does the passage show?', 'Honesty', ['Laziness', 'Anger', 'Greed'], 'She returned the money — honesty']]],
  ];
  const EN7_AD = [
    [`NOTICE
SUNRISE HIGH SCHOOL, NASHIK                    12 August
TREE PLANTATION DRIVE
Our Eco Club will plant trees on the school ground on Saturday, 16 August, from 8 a.m. to 11 a.m.
• Every student should bring one sapling.
• Wear your sports uniform.
• Bring a water bottle and a cap.
Secretary, Eco Club`, [
      ['What is the notice about?', 'A tree plantation drive', ['A sports day', 'A school trip', 'A drawing competition'], 'TREE PLANTATION DRIVE'],
      ['What should every student bring?', 'One sapling', ['A football', 'A notebook', 'An umbrella'], '“Every student should bring one sapling.”'],
      ['What should the students wear?', 'Sports uniform', ['Raincoat', 'Party dress', 'Night dress'], '“Wear your sports uniform.”'],
      ['Who has written the notice?', 'The Secretary, Eco Club', ['The Principal', 'The Sports Teacher', 'A parent'], 'Secretary, Eco Club'],
      ['On which day will the programme be held?', 'Saturday', ['Monday', 'Friday', 'Sunday'], 'Saturday, 16 August']]],
    [`★ LEARN TO SWIM ★
Aqua Star Swimming Club, Kolhapur
For children from 8 to 14 years
1 May to 31 May  •  6 a.m. to 8 a.m.
Trained coaches  •  Clean pool  •  Certificate at the end
Fees: ₹ 1500 only
Hurry! Only 40 seats. Register at the club office.`, [
      ['For which age group is the swimming class?', '8 to 14 years', ['5 to 8 years', '14 to 18 years', 'All ages'], '“For children from 8 to 14 years”'],
      ['How long will the class go on?', 'One month', ['One week', 'Two months', 'One year'], '1 May to 31 May'],
      ['How much are the fees?', '₹ 1500', ['₹ 150', '₹ 1000', '₹ 5000'], 'Fees: ₹ 1500 only'],
      ['Which of these is NOT mentioned in the advertisement?', 'Free transport', ['Trained coaches', 'Clean pool', 'Certificate'], 'Free transport is not mentioned'],
      ['How many seats are there?', '40', ['14', '15', '100'], '“Only 40 seats.”']]],
  ];
  const EN7_DIALOG = [
    [`Rohan : Good morning, sir. May I come in?
Teacher : Yes, come in. Why are you late today?
Rohan : Sorry, sir. My bicycle had a flat tyre, so I had to walk to school.
Teacher : That’s all right. Next time, start a little early.
Rohan : Yes, sir. Thank you.`, [
      ['Why was Rohan late?', 'His bicycle had a flat tyre', ['He woke up late', 'He missed the bus', 'He was ill'], '“My bicycle had a flat tyre…”'],
      ['How did Rohan come to school?', 'On foot', ['By bus', 'By bicycle', 'By car'], '“…I had to walk to school.”'],
      ['What did the teacher advise Rohan?', 'To start a little early', ['To buy a new bicycle', 'To come by bus', 'To stay at home'], '“Next time, start a little early.”'],
      ['‘May I come in?’ is a sentence asking for ________.', 'permission', ['an order', 'a reason', 'an apology'], '“May I…” asks for permission']]],
  ];
  const HEADE = { e7Passage: 'Read the passage and choose the correct option.', e7Ad: 'Read the notice / advertisement carefully and choose the correct option.', e7Conv: 'Read the conversation and choose the correct option.' };
  const passType = (key, name, bank) => def(key, name, (R) => {
    const [text, qs] = R.pick(B7()[bank]), [q, a, w, why] = R.pick(qs);
    return mk(R, { q: `${HEADE[key]}\n\n${text}\n\nQuestion: ${q}`, a, w: R.shuffle(w), steps: [why] });
  });
  passType('e7Passage', 'Passage', 'EN7_PASS');
  passType('e7Ad', 'Notice / advertisement', 'EN7_AD');
  passType('e7Conv', 'Conversation', 'EN7_DIALOG');

  /* ═════════════ 7-5: English medium, first language (2026 paper 1 Q1–25): every kind of question, each with several forms ═════════════ */
  const qt = s => `‘${s}’`;
  const others = (R, arr, x, n = 3) => R.shuffle(arr.filter(y => y !== x)).slice(0, n);

  // Q11: SMS language
  const SMS = [['B4', 'before', 'Vaibhav reached home B4 the party.', ['Be four', 'Befor', 'Be 4']], ['GR8', 'great', 'We had a GR8 time at the picnic.', ['grate', 'grade', 'greet']], ['2DAY', 'today', 'Is the test 2DAY or on Monday?', ['two days', 'to day', 'Tuesday']],
    ['2MORO', 'tomorrow', 'I will return your book 2MORO.', ['two more', 'tomorrows', 'to morning']], ['THX', 'thanks', 'THX for the lovely gift!', ['thinks', 'thanks you', 'then']], ['PLS', 'please', 'PLS call me after school.', ['plus', 'place', 'pulse']],
    ['MSG', 'message', 'I got your MSG late at night.', ['massage', 'messy', 'mess']], ['BDAY', 'birthday', 'Happy BDAY, dear Riya!', ['bad day', 'body', 'birth date']], ['ASAP', 'as soon as possible', 'Send me the photos ASAP.', ['as small as possible', 'always say a please', 'after some appointment']],
    ['BCOZ', 'because', 'I was absent BCOZ I had fever.', ['become', 'because of', 'by cause']], ['BTW', 'by the way', 'BTW, did you finish the project?', ['between', 'back to work', 'by twelve']], ['L8R', 'later', 'Talk to you L8R.', ['letter', 'lighter', 'litre']],
    ['W8', 'wait', 'W8 for me at the bus stop.', ['weight', 'white', 'write']], ['4EVER', 'forever', 'Friends 4EVER!', ['for every', 'four ever', 'fever']], ['CU', 'see you', 'CU at the match.', ['cut', 'cute', 'come up']],
    ['TC', 'take care', 'Have a safe journey. TC.', ['take cover', 'teacher', 'ticket']], ['FYI', 'for your information', 'FYI, the school will be closed on Friday.', ['for your interest', 'find your item', 'for young India']],
    ['2NITE', 'tonight', 'The show starts at 8 2NITE.', ['two nights', 'to night', 'tonite']], ['GUD', 'good', 'You did a GUD job.', ['god', 'gold', 'guide']], ['HW', 'homework', 'Did you finish the maths HW?', ['housework', 'how', 'highway']],
    ['TTYL', 'talk to you later', 'I am busy now. TTYL.', ['tell them yesterday', 'take the young lady', 'try to you later']], ['PPL', 'people', 'Many PPL came to the fair.', ['purple', 'pupil', 'pupils']]];
  def('e7Sms', 'SMS language (short forms)', (R, Lv) => {
    const f = Lv === 1 ? R.pick([1, 2]) : R.ri(1, 3), it = R.pick(SMS);
    if (f === 1) return mk(R, { q: `Find out the correct full form of the SMS word in quotes.\n${it[2].replace(it[0], qt(it[0]))}`, a: it[1], w: it[3], steps: [`${it[0]} = ${it[1]}`, it[2].replace(it[0], it[1])] });
    if (f === 2) return mk(R, { q: `Which is the SMS short form of the word ${qt(it[1])}?`, a: it[0], w: others(R, SMS, it).map(x => x[0]), steps: [`${it[1]} → ${it[0]}`] });
    const two = R.shuffle(SMS).slice(0, 2), msg = `${two[0][2].replace(/[.!?]$/, '')}. ${two[1][2]}`, full = msg.replace(two[0][0], two[0][1]).replace(two[1][0], two[1][1]);
    return mk(R, { q: `Read the SMS and choose its correct meaning in full words.\n“${msg}”`, a: full, w: [msg.replace(two[0][0], two[0][3][0]).replace(two[1][0], two[1][1]), msg.replace(two[0][0], two[0][1]).replace(two[1][0], two[1][3][0]), msg.replace(two[0][0], two[0][3][1]).replace(two[1][0], two[1][3][1])], steps: [`${two[0][0]} = ${two[0][1]}, ${two[1][0]} = ${two[1][1]}`] });
  });

  // Q14: figures of speech
  const FIGDEF = { Simile: 'compares two things using “like” or “as”', Metaphor: 'says one thing IS another thing, without “like” or “as”', Personification: 'a non-living thing acts or feels like a person', Hyperbole: 'a very big exaggeration, not meant literally', Alliteration: 'the same first sound is repeated in nearby words', Onomatopoeia: 'a word that sounds like the noise it names' };
  const FIGS = [['Her smile is as bright as the sun.', 'Simile'], ['He runs like the wind.', 'Simile'], ['The baby slept like a log.', 'Simile'], ['My brother is as busy as a bee.', 'Simile'], ['The snow was as white as milk.', 'Simile'],
    ['The classroom was a zoo.', 'Metaphor'], ['Time is money.', 'Metaphor'], ['My mother is the sunshine of our home.', 'Metaphor'], ['The world is a stage.', 'Metaphor'], ['Books are our best friends.', 'Metaphor'],
    ['The wind whispered through the trees.', 'Personification'], ['The flowers danced in the breeze.', 'Personification'], ['The old door groaned when I pushed it.', 'Personification'], ['The sun smiled at the children.', 'Personification'], ['The stars winked at us from the sky.', 'Personification'],
    ['I have told you a million times to close the door.', 'Hyperbole'], ['My bag weighs a ton.', 'Hyperbole'], ['I am so hungry I could eat a horse.', 'Hyperbole'], ['We waited for ages at the bus stop.', 'Hyperbole'], ['His voice was louder than thunder.', 'Hyperbole'],
    ['Peter Piper picked a peck of pickled peppers.', 'Alliteration'], ['Sunil sells seashells by the seashore.', 'Alliteration'], ['Big brown bears bounce balls.', 'Alliteration'], ['Five fat frogs fell flat.', 'Alliteration'],
    ['The bees buzzed around the flowers.', 'Onomatopoeia'], ['The door closed with a bang.', 'Onomatopoeia'], ['The leaves rustled in the wind.', 'Onomatopoeia'], ['The clock went tick-tock all night.', 'Onomatopoeia'], ['Splash! The boy jumped into the pool.', 'Onomatopoeia']];
  def('e7Figure', 'Figures of speech', (R, Lv) => {
    const [s, k] = R.pick(FIGS), names = Object.keys(FIGDEF);
    if (Lv === 1 || R.r() < 0.6) return mk(R, { q: `Identify the figure of speech in the sentence.\n${s}`, a: k, w: others(R, names, k), steps: [`${k}: ${FIGDEF[k]}.`] });
    const ws = others(R, names, k).map(o => R.pick(FIGS.filter(x => x[1] === o))[0]);
    return mk(R, { q: `Which sentence is an example of ${k.toLowerCase()}?`, a: s, w: ws, steps: [`${k}: ${FIGDEF[k]}.`, s] });
  });

  // Q3, Q9, Q20: meaning in context (also words from Indian languages) and words with many meanings
  const CTXW = [['The King with the hermit’s help carried the wounded man into the hut.', 'wounded', 'severely injured', ['weak', 'strong', 'healthy']], ['The soldiers fought bravely to defend their country.', 'defend', 'protect', ['attack', 'leave', 'sell']],
    ['The old man was too feeble to walk without a stick.', 'feeble', 'weak', ['angry', 'tall', 'rich']], ['The farmer was delighted to see the rain.', 'delighted', 'very happy', ['very sad', 'afraid', 'tired']], ['The thief vanished into the crowd.', 'vanished', 'disappeared', ['appeared', 'shouted', 'slept']],
    ['The sudden noise startled the baby.', 'startled', 'frightened suddenly', ['fed', 'pleased', 'cleaned']], ['We reached the summit of the hill at noon.', 'summit', 'top', ['bottom', 'side', 'road']], ['The teacher praised Asha for her neat work.', 'praised', 'spoke well of', ['punished', 'scolded', 'ignored']],
    ['The river was so wide that we could not see the other bank.', 'wide', 'broad', ['narrow', 'deep', 'dirty']], ['Ravi was anxious about his exam result.', 'anxious', 'worried', ['careless', 'proud', 'lazy']], ['The hungry fox devoured the grapes.', 'devoured', 'ate quickly and greedily', ['threw away', 'planted', 'counted']],
    ['The guard was alert all night.', 'alert', 'watchful', ['asleep', 'ill', 'lost']], ['The hermit lived a simple life in the forest.', 'hermit', 'a person who lives alone, away from people', ['a king', 'a soldier', 'a trader']]];
  const LOAN = [['Yesterday I went to the bazaar with my family.', 'bazaar', 'a market', ['a bus stand', 'a historical place', 'a metro station']], ['We enjoyed the rides at the village mela.', 'mela', 'a fair', ['a farm', 'a school', 'a river']],
    ['My grandfather is my guru in music.', 'guru', 'a teacher', ['a cousin', 'a singer', 'a doctor']], ['The tiger lives deep in the jungle.', 'jungle', 'a forest', ['a desert', 'a city', 'a lake']], ['We stopped at a dhaba for lunch on the highway.', 'dhaba', 'a roadside eating place', ['a petrol pump', 'a hospital', 'a toll booth']],
    ['Would you like a cup of chai?', 'chai', 'tea', ['milk', 'water', 'soup']], ['The policeman held a lathi in his hand.', 'lathi', 'a long stick', ['a whistle', 'a torch', 'a rope']], ['The pandit explained the old books to us.', 'pandit', 'a learned person', ['a farmer', 'a shopkeeper', 'a driver']]];
  const POLY = [['bank', [['the side of a river', 'We sat on the bank of the river and fished.'], ['a place that keeps money', 'My father went to the bank to deposit money.'], ['to depend on', 'You can bank on Ravi; he never lets you down.']]],
    ['light', [['not heavy', 'This bag is light; even a child can carry it.'], ['brightness that helps us see', 'Switch on the light; it is dark here.'], ['to start a fire', 'Please light the lamp before the prayer.']]],
    ['match', [['a game between two teams', 'We watched the cricket match on TV.'], ['a small stick that makes fire', 'He struck a match to light the candle.'], ['to go well together', 'Her shoes match her dress.']]],
    ['fair', [['a big outdoor event with rides and shops', 'We bought toys at the village fair.'], ['just and honest', 'The referee was fair to both teams.'], ['light in colour', 'The baby has fair skin.']]],
    ['present', [['a gift', 'I got a watch as a birthday present.'], ['at this time / now', 'At present, my father works in Pune.'], ['in a place, not absent', 'All the students were present today.']]],
    ['bat', [['a flying animal', 'A bat hangs upside down in the cave.'], ['a wooden stick used in cricket', 'Rohit hit the ball with his new bat.'], ['to hit the ball in cricket', 'Our team will bat first.']]],
    ['right', [['correct', 'Your answer is right.'], ['the opposite of left', 'Turn right at the temple.'], ['what one is allowed by law', 'Education is the right of every child.']]],
    ['park', [['a public garden', 'Children play in the park every evening.'], ['to leave a vehicle', 'You cannot park your car here.']]]];
  def('e7Context', 'Meaning in context', (R, Lv) => {
    const f = Lv === 1 ? R.pick([1, 2]) : R.ri(1, 3);
    if (f === 1 || f === 2) { const [s, w, m, wr] = R.pick(f === 1 ? CTXW : LOAN);
      return mk(R, { q: `Identify the contextual meaning of the word in quotes.\n${s.replace(w, qt(w))}`, a: m, w: wr, steps: [f === 2 ? `${qt(w)} is a word from an Indian language used in English: ${w} = ${m}.` : `Read the whole sentence: here ${qt(w)} means “${m}”.`] }); }
    const [w, senses] = R.pick(POLY), i = R.ri(0, senses.length - 1), [mean, s] = senses[i];
    const pool = senses.filter((_, j) => j !== i).map(x => x[1]).concat(R.shuffle(POLY.filter(x => x[0] !== w)).slice(0, 2).map(x => R.pick(x[1])[1]));
    return mk(R, { q: `In which sentence is the word ${qt(w)} used to mean “${mean}”?`, a: s, w: pool, steps: [`${s} → ${w} = ${mean}`] });
  });

  // Q21: question tags — built by rules
  const TSUB = [['Rohan', 'he', 's'], ['Sita', 'she', 's'], ['The boys', 'they', 'p'], ['My parents', 'they', 'p'], ['You', 'you', 'p'], ['We', 'we', 'p'], ['The dog', 'it', 's']];
  const TPRED = [['be', 'going to buy an atlas'], ['be', 'reading a story book'], ['beP', 'at home yesterday'], ['do', 'play', 'plays', 'cricket every day'], ['do', 'like', 'likes', 'mangoes'], ['did', 'go', 'went', 'to Pune last week'], ['did', 'finish', 'finished', 'the work on time'],
    ['can', 'swim very well'], ['will', 'come tomorrow'], ['has', 'finished the homework'], ['should', 'drink more water']];
  const TSPEC = [['I am your best friend', 'aren’t I', ['am I not', 'isn’t I', 'don’t I'], '“I am …” takes “aren’t I”'], ['Let’s play football', 'shall we', ['will you', 'don’t we', 'can’t we'], '“Let’s …” takes “shall we”'],
    ['Close the door', 'will you', ['shall we', 'don’t you', 'isn’t it'], 'An order / request takes “will you”'], ['Nobody came to the party', 'did they', ['didn’t they', 'did he', 'didn’t he'], '“Nobody” is negative → positive tag; it takes “they”'],
    ['Everyone has arrived', 'haven’t they', ['hasn’t he', 'have they', 'hasn’t it'], '“Everyone” takes “they”'], ['There is a temple near the river', 'isn’t there', ['isn’t it', 'is there', 'aren’t they'], '“There is …” takes “isn’t there”'],
    ['Nothing is impossible', 'is it', ['isn’t it', 'is there', 'isn’t that'], '“Nothing” is negative → positive tag with “it”'], ['I am not late', 'am I', ['aren’t I', 'am not I', 'do I'], 'Negative “I am not” → “am I”'], ['Somebody called me', 'didn’t they', ['did they', 'didn’t he', 'did somebody'], '“Somebody” takes “they”']];
  def('e7Tag', 'Question tags', (R, Lv) => {
    if (Lv === 3 && R.r() < 0.5) { const [s, a, w, why] = R.pick(TSPEC); return mk(R, { q: `Choose the correct question tag.\n${s}, ________?`, a, w, steps: [why, `${s}, ${a}?`] }); }
    const [sj, pr, n] = R.pick(TSUB), p = R.pick(TPRED), neg = R.r() < (Lv === 1 ? 0.2 : 0.45), you = pr === 'you' || pr === 'we' || pr === 'they' ? 'p' : n;
    const be = you === 'p' ? 'are' : 'is', was = you === 'p' ? 'were' : 'was', dd = you === 'p' ? 'do' : 'does', hs = you === 'p' ? 'have' : 'has';
    const t = p[0], aux = { be, beP: was, do: dd, did: 'did', can: 'can', will: 'will', has: hs, should: 'should' }[t];
    const nAux = { is: 'isn’t', are: 'aren’t', was: 'wasn’t', were: 'weren’t', does: 'doesn’t', do: 'don’t', did: 'didn’t', can: 'can’t', will: 'won’t', has: 'hasn’t', have: 'haven’t', should: 'shouldn’t' };
    let pred;
    if (t === 'do' || t === 'did') pred = neg ? `${nAux[aux]} ${p[1]} ${p[3]}` : `${t === 'do' ? (you === 'p' ? p[1] : p[2]) : p[2]} ${p[3]}`;
    else pred = `${neg ? nAux[aux] : aux} ${p[1]}`;
    const tag = `${neg ? aux : nAux[aux]} ${pr}`, wrongPr = { it: 'he', he: 'she', she: 'he', they: 'we', we: 'they', you: 'we' }[pr];
    const otherAux = R.pick(['will', 'can', 'did', 'does', 'is'].filter(x => x !== aux));
    return mk(R, { q: `Complete the sentence by choosing the correct question tag.\n${sj} ${pred}, ________?`, a: tag, w: [`${neg ? nAux[aux] : aux} ${pr}`, `${neg ? aux : nAux[aux]} ${wrongPr}`, `${neg ? otherAux : nAux[otherAux] || 'isn’t'} ${pr}`, `${neg ? nAux[aux] : aux} ${wrongPr}`],
      steps: [`The sentence is ${neg ? 'negative → the tag is positive' : 'positive → the tag is negative'}.`, `Helping verb “${aux}”, subject → “${pr}”: ${sj} ${pred}, ${tag}?`] });
  });

  // Q23: Wh-question words
  const WH = [['Mr. Kumar’s article appeared in ‘the newspaper’.', 'Where', 'did Mr. Kumar’s article appear?'], ['‘Mr. Kumar’s’ article appeared in the newspaper.', 'Whose', 'article appeared in the newspaper?'], ['The train will leave ‘at 6 p.m.’', 'When', 'will the train leave?'],
    ['‘Neha’ won the first prize.', 'Who', 'won the first prize?'], ['I met ‘my uncle’ at the station.', 'Whom', 'did you meet at the station?'], ['She was absent ‘because she was ill’.', 'Why', 'was she absent?'], ['Ravi goes to school ‘by bus’.', 'How', 'does Ravi go to school?'],
    ['There are ‘thirty’ students in our class.', 'How many', 'students are there in your class?'], ['This pen costs ‘twenty rupees’.', 'How much', 'does this pen cost?'], ['I like ‘the red’ shirt, not the blue one.', 'Which', 'shirt do you like?'], ['My father bought ‘a new bicycle’.', 'What', 'did your father buy?'],
    ['We play football ‘in the evening’.', 'When', 'do you play football?'], ['The children are playing ‘in the garden’.', 'Where', 'are the children playing?'], ['This is ‘Asha’s’ bag.', 'Whose', 'bag is this?'], ['‘The postman’ delivered the letter.', 'Who', 'delivered the letter?'],
    ['The teacher praised ‘Rahul’.', 'Whom', 'did the teacher praise?'], ['He reached late ‘because the bus broke down’.', 'Why', 'did he reach late?'], ['She sings ‘sweetly’.', 'How', 'does she sing?'], ['Grandmother is reading ‘the Ramayana’.', 'What', 'is Grandmother reading?']];
  const WHS = ['Who', 'Whom', 'Whose', 'What', 'Where', 'When', 'Why', 'How', 'How many', 'How much', 'Which'];
  def('e7Wh', 'Wh-questions', (R, Lv) => {
    const [s, w, rest] = R.pick(WH), near = { Who: ['Whom', 'Whose', 'What'], Whom: ['Who', 'Whose', 'What'], Whose: ['Who', 'Whom', 'Which'], What: ['Which', 'Who', 'How'], Where: ['When', 'What', 'Which'], When: ['Where', 'What', 'How'], Why: ['How', 'What', 'When'], How: ['Why', 'What', 'How many'], 'How many': ['How much', 'What', 'Which'], 'How much': ['How many', 'What', 'How'], Which: ['What', 'Whose', 'Who'] }[w];
    const part = (s.match(/‘(.+?)’/) || [])[1];
    if (Lv === 1 || R.r() < 0.55) return mk(R, { q: `Choose the correct ‘Wh’ question word to get the part in quotes as the answer.\n${s}`, a: w, w: near, steps: [`‘${part}’ answers “${w}”.`, `${w} ${rest}`] });
    return mk(R, { q: `Frame a ‘Wh’ question to get the part in quotes as the answer.\n${s}`, a: `${w} ${rest}`, w: near.map(x => `${x} ${rest}`), steps: [`‘${part}’ answers “${w}”.`] });
  });

  // Q24: kinds and types of sentences
  const SENT7 = [['A spider looks like an insect but it is not an insect.', 'Compound', 'Assertive'], ['I was tired, so I went to bed early.', 'Compound', 'Assertive'], ['You can take the bus or you can walk.', 'Compound', 'Assertive'], ['Ravi won the race easily.', 'Simple', 'Assertive'],
    ['The little girl sang a sweet song.', 'Simple', 'Assertive'], ['We play cricket every Sunday.', 'Simple', 'Assertive'], ['When the bell rang, the children went home.', 'Complex', 'Assertive'], ['I know the boy who won the prize.', 'Complex', 'Assertive'],
    ['If it rains, the match will be cancelled.', 'Complex', 'Assertive'], ['She could not come because she was ill.', 'Complex', 'Assertive'], ['Although he was poor, he was honest.', 'Complex', 'Assertive'], ['The sun rose and the birds began to sing.', 'Compound', 'Assertive'],
    ['Where do you live?', 'Simple', 'Interrogative'], ['Did you finish your homework?', 'Simple', 'Interrogative'], ['Please close the window.', 'Simple', 'Imperative'], ['Do not waste water.', 'Simple', 'Imperative'], ['What a beautiful rainbow!', 'Simple', 'Exclamatory'], ['How fast the cheetah runs!', 'Simple', 'Exclamatory']];
  def('e7SentType', 'Kinds and types of sentences', (R, Lv) => {
    const f = Lv === 1 ? 2 : R.ri(1, 3);
    if (f === 1) { const [s, ty] = R.pick(SENT7.filter(x => x[2] === 'Assertive')); return mk(R, { q: `Identify the type of the sentence and choose the correct option.\n${s}`, a: `${ty} sentence`, w: ['Simple', 'Compound', 'Complex', 'Exclamatory'].filter(x => x !== ty).map(x => `${x} sentence`),
      steps: [{ Simple: 'Only one clause (one main verb group).', Compound: 'Two main clauses joined by and / but / or / so.', Complex: 'A main clause + a subordinate clause (when, if, because, who, although, that …).' }[ty]] }); }
    if (f === 2) { const [s, , k] = R.pick(SENT7); return mk(R, { q: `What kind of sentence is this?\n${s}`, a: `${k} sentence`, w: ['Assertive', 'Interrogative', 'Imperative', 'Exclamatory'].filter(x => x !== k).map(x => `${x} sentence`),
      steps: [{ Assertive: 'It states a fact and ends with a full stop.', Interrogative: 'It asks a question (?).', Imperative: 'It gives an order, request or advice.', Exclamatory: 'It shows a strong feeling (!).' }[k]] }); }
    const ty = R.pick(['Simple', 'Compound', 'Complex']), a = R.pick(SENT7.filter(x => x[1] === ty && x[2] === 'Assertive'))[0];
    return mk(R, { q: `Which of the following is a ${ty.toLowerCase()} sentence?`, a, w: R.shuffle(SENT7.filter(x => x[1] !== ty && x[2] === 'Assertive')).slice(0, 3).map(x => x[0]), steps: [`${a} → ${ty}`] });
  });

  // Q25: clauses
  const CLAUSE = [['Shruti completed her project quickly so that she could see the match.', 'so that she could see the match', 'Shruti completed her project quickly', 'so that'], ['When the bell rang, the children ran out.', 'When the bell rang', 'the children ran out', 'When'],
    ['I know the girl who sings well.', 'who sings well', 'I know the girl', 'who'], ['We stayed at home because it was raining.', 'because it was raining', 'We stayed at home', 'because'], ['If you work hard, you will pass.', 'If you work hard', 'you will pass', 'If'],
    ['Although he was tired, he finished the work.', 'Although he was tired', 'he finished the work', 'Although'], ['This is the house where my grandfather lived.', 'where my grandfather lived', 'This is the house', 'where'], ['She said that she would come.', 'that she would come', 'She said', 'that'],
    ['Wait here until I come back.', 'until I come back', 'Wait here', 'until'], ['The book which you gave me is very interesting.', 'which you gave me', 'The book is very interesting', 'which'], ['He was so tired that he fell asleep at once.', 'that he fell asleep at once', 'He was so tired', 'that'],
    ['As soon as the sun set, the birds flew home.', 'As soon as the sun set', 'the birds flew home', 'As soon as']];
  def('e7Clause', 'Main and subordinate clauses', (R, Lv) => {
    const [s, sub, main, cj] = R.pick(CLAUSE), bare = sub.replace(new RegExp('^' + cj + ' ', 'i'), ''), f = Lv === 1 ? 1 : R.ri(1, 3);
    const lc = x => x[0].toLowerCase() + x.slice(1), uc = x => x[0].toUpperCase() + x.slice(1);
    if (f === 1) return mk(R, { q: `Identify the subordinate clause in the sentence.\n${s}`, a: uc(sub), w: [uc(main), uc(bare), uc(main.split(' ').slice(1).join(' ') || main + ' quickly')], steps: [`A subordinate clause begins with a joining word (“${cj}”) and cannot stand alone: “${sub}”.`] });
    if (f === 2) return mk(R, { q: `Identify the main clause in the sentence.\n${s}`, a: uc(main), w: [uc(sub), uc(bare), uc(lc(main) + ' ' + cj)], steps: [`The main clause makes full sense alone: “${main}”.`] });
    const cjs = ['when', 'because', 'who', 'if', 'although', 'where', 'that', 'until', 'which', 'so that', 'as soon as'];
    return mk(R, { q: `Which word joins the subordinate clause to the main clause?\n${s}`, a: lc(cj), w: others(R, cjs, lc(cj)), steps: [`“${sub}” begins with “${lc(cj)}”.`] });
  });

  // Q19: proverbs
  const PROV = [['Jack of all trades', 'master of none', 'a person who knows a little of many things but is expert in none', ['master of everyone', 'master of arts', 'master of education']], ['A friend in need', 'is a friend indeed', 'a true friend helps us in difficult times', ['is a friend in deed', 'is a need indeed', 'is never a friend']],
    ['Slow and steady', 'wins the race', 'steady work brings success', ['loses the race', 'runs the race', 'stops the race']], ['Honesty is', 'the best policy', 'it is always best to be honest', ['the worst policy', 'a costly policy', 'an old policy']],
    ['An apple a day', 'keeps the doctor away', 'healthy food keeps us fit', ['brings the doctor home', 'keeps the teacher away', 'makes the doctor happy']], ['Practice', 'makes a man perfect', 'doing something again and again makes us good at it', ['makes a man tired', 'makes a man lazy', 'makes a man old']],
    ['Where there is a will,', 'there is a way', 'if we really want something, we find a way to do it', ['there is a wall', 'there is a war', 'there is no way']], ['All that glitters', 'is not gold', 'things that look good are not always valuable', ['is gold', 'is silver', 'is bright']],
    ['Look before', 'you leap', 'think carefully before you act', ['you sleep', 'you eat', 'you read']], ['Time and tide', 'wait for none', 'time does not wait for anybody', ['wait for all', 'wait for kings', 'wait for us']],
    ['Empty vessels', 'make the most noise', 'people who know little talk the most', ['make no noise', 'hold the most water', 'break easily']], ['Health is', 'wealth', 'good health is the real treasure', ['weakness', 'waste', 'worry']],
    ['A stitch in time', 'saves nine', 'a small effort at the right time saves bigger trouble', ['saves time', 'wastes nine', 'saves money']], ['Where there is smoke,', 'there is fire', 'every rumour has some truth', ['there is rain', 'there is water', 'there is a cloud']],
    ['United we stand,', 'divided we fall', 'unity gives strength', ['divided we stand', 'united we fall', 'alone we win']], ['Birds of a feather', 'flock together', 'people with similar habits stay together', ['fly alone', 'fight together', 'sing together']]];
  def('e7Proverb', 'Proverbs', (R, Lv) => {
    const [a1, a2, m, wr] = R.pick(PROV);
    if (Lv === 1 || R.r() < 0.55) return mk(R, { q: `Complete the proverb.\n${a1} ________`, a: a2, w: wr, steps: [`${a1} ${a2} — ${m}.`] });
    return mk(R, { q: `What does the proverb mean?\n“${a1} ${a2}.”`, a: m, w: others(R, PROV, PROV.find(x => x[0] === a1)).map(x => x[2]), steps: [`“${a1} ${a2}” — ${m}.`] });
  });

  // Q18: qualities of a person
  const TRAIT = [['brave', 'ready to face any danger', ['scared of everything', 'always angry', 'weak minded']], ['honest', 'always tells the truth', ['tells lies to get things', 'takes others’ things', 'breaks promises']], ['kind', 'helps others and is gentle to everyone', ['hurts animals for fun', 'laughs at the poor', 'shouts at everyone']],
    ['generous', 'happily shares what he or she has', ['never shares anything', 'wants everything for himself', 'counts every rupee given']], ['punctual', 'always comes on time', ['is always late', 'never comes at all', 'leaves early without reason']], ['hardworking', 'works with full effort every day', ['avoids all work', 'sleeps all day', 'copies others’ work']],
    ['polite', 'speaks gently and respectfully', ['speaks rudely to elders', 'shouts at friends', 'never says thank you']], ['patient', 'can wait calmly without getting upset', ['gets angry quickly', 'cannot wait even a minute', 'gives up at once']], ['obedient', 'follows the advice of parents and teachers', ['never listens to anyone', 'breaks every rule', 'argues all the time']],
    ['curious', 'always wants to know and learn new things', ['never asks any question', 'is not interested in anything', 'forgets everything']], ['humble', 'does not boast about himself or herself', ['always shows off', 'thinks he is the best', 'laughs at others']]];
  def('e7Trait', 'Qualities of a person', (R, Lv) => {
    const [t, d, wr] = R.pick(TRAIT);
    if (Lv === 1 || R.r() < 0.55) return mk(R, { q: `Choose the correct option which shows the quality of a ${t} person.`, a: cap(d), w: wr.map(cap), steps: [`A ${t} person ${d}.`] });
    return mk(R, { q: `A person who ${d} is ________.`, a: t, w: others(R, TRAIT.map(x => x[0]), t), steps: [`${cap(d)} → ${t}.`] });
  });

  // Q16: read a chart and choose the true sentence
  def('e7Chart', 'Read a chart', (R, Lv) => {
    if (R.r() < 0.4) {   // picture: buildings / trees of different heights, no numbers
      const kind = R.pick([['tree', 'trees', '#16a34a'], ['tower', 'towers', '#64748b'], ['pole', 'poles', '#b45309']]), names = R.shuffle(['A', 'B', 'C', 'D']).slice(0, Lv === 1 ? 3 : 4).sort();
      const hs = R.shuffle([50, 70, 90, 110, 130]).slice(0, names.length), ord = names.map((n, i) => [n, hs[i]]).sort((x, y) => y[1] - x[1]);
      let b = ''; names.forEach((n, i) => { const x = 20 + i * 60, h = hs[i]; b += `<rect x="${x}" y="${150 - h}" width="34" height="${h}" fill="${kind[2]}" opacity="0.8" stroke="#222"/><text x="${x + 17}" y="168" font-size="14" text-anchor="middle" font-weight="700">${n}</text>`; });
      const fig = `<svg class="qfig" viewBox="0 0 ${names.length * 60 + 20} 175" width="${names.length * 60 + 20}" height="175" xmlns="http://www.w3.org/2000/svg"><line x1="5" y1="150" x2="${names.length * 60 + 15}" y2="150" stroke="#222" stroke-width="2"/>${b}</svg>`;
      const hi = ord[0][0], lo = ord[ord.length - 1][0], tr = [`${kind[0][0].toUpperCase() + kind[0].slice(1)} ${hi} is the tallest.`, `${kind[0][0].toUpperCase() + kind[0].slice(1)} ${lo} is the shortest.`, `${cap(kind[0])} ${ord[0][0]} is taller than ${kind[0]} ${ord[1][0]}.`, `${cap(kind[0])} ${ord[ord.length - 1][0]} is shorter than ${kind[0]} ${ord[ord.length - 2][0]}.`];
      const lies = [`${cap(kind[0])} ${R.pick(names.filter(n => n !== hi))} is the tallest.`, `${cap(kind[0])} ${R.pick(names.filter(n => n !== lo))} is the shortest.`, `${cap(kind[0])} ${ord[1][0]} is taller than ${kind[0]} ${ord[0][0]}.`, `${cap(kind[0])} ${ord[ord.length - 2][0]} is shorter than ${kind[0]} ${ord[ord.length - 1][0]}.`];
      const ans = R.pick(tr);
      return mk(R, { fig, q: `Look at the picture of the ${kind[1]} and choose the correct comparison.`, a: ans, w: lies, steps: [`From tallest to shortest: ${ord.map(x => x[0]).join(' > ')}`, ans] });
    }
    const kind = R.pick([['Height', 'cm', 'taller', 'shorter', 'tallest', 'shortest', 130, 170], ['Weight', 'kg', 'heavier', 'lighter', 'heaviest', 'lightest', 28, 55], ['Age', 'years', 'older', 'younger', 'oldest', 'youngest', 9, 15], ['Marks', 'out of 100', 'scored more than', 'scored less than', 'scored the highest marks', 'scored the lowest marks', 40, 100]]);
    const names = R.shuffle(['Om', 'Yash', 'Jay', 'Asha', 'Neha', 'Ravi', 'Sara', 'Kiran']).slice(0, Lv === 1 ? 3 : 4), vals = R.shuffle([...Array(kind[7] - kind[6] + 1).keys()].map(x => x + kind[6])).slice(0, names.length);
    const ord = names.map((n, i) => [n, vals[i]]).sort((a, b) => b[1] - a[1]), hi = ord[0][0], lo = ord[ord.length - 1][0], mk2 = (a, b, c) => kind[0] === 'Marks' ? `${a} ${c} ${b}.` : `${a} is ${c} than ${b}.`;
    const top = n => kind[0] === 'Marks' ? `${n} ${kind[4]}.` : `${n} is the ${kind[4]}.`, bot = n => kind[0] === 'Marks' ? `${n} ${kind[5]}.` : `${n} is the ${kind[5]}.`;
    const truths = [top(hi), bot(lo), mk2(ord[0][0], ord[1][0], kind[2]), mk2(ord[ord.length - 1][0], ord[ord.length - 2][0], kind[3])];
    const lies = [top(R.pick(names.filter(n => n !== hi))), bot(R.pick(names.filter(n => n !== lo))), mk2(ord[1][0], ord[0][0], kind[2]), mk2(ord[ord.length - 2][0], ord[ord.length - 1][0], kind[3])];
    const a = R.pick(truths);
    return mk(R, { q: `Read the chart and choose the correct sentence.\nName: ${names.join(' | ')}\n${kind[0]} (${kind[1]}): ${vals.join(' | ')}`, a, w: lies, steps: [`In order: ${ord.map(([n, v]) => `${n} ${v}`).join(' > ')}`, a] });
  });

  // Q10: complete the web
  const WEB = [['Uses of websites', ['Entertainment', 'Social networking', 'Personal use', 'Information and education', 'Online shopping'], ['Disadvantages of websites', 'Losses of websites', 'Misuse of websites']],
    ['Means of transport', ['Bus', 'Train', 'Aeroplane', 'Ship', 'Bicycle'], ['Means of communication', 'Places to visit', 'Kinds of fuel']], ['Sources of water', ['Rain', 'River', 'Well', 'Lake', 'Spring'], ['Uses of water', 'Kinds of pollution', 'Water animals']],
    ['Domestic animals', ['Cow', 'Dog', 'Goat', 'Cat', 'Buffalo'], ['Wild animals', 'Water animals', 'Birds']], ['Festivals of India', ['Diwali', 'Eid', 'Christmas', 'Holi', 'Pongal'], ['Seasons of India', 'States of India', 'Dances of India']],
    ['Parts of a plant', ['Root', 'Stem', 'Leaf', 'Flower', 'Fruit'], ['Kinds of plants', 'Uses of plants', 'Parts of the body']], ['Ways to save electricity', ['Switch off fans when not in use', 'Use LED bulbs', 'Use sunlight in the day', 'Unplug the charger'], ['Uses of electricity', 'Sources of electricity', 'Dangers of electricity']],
    ['Qualities of a good student', ['Punctual', 'Obedient', 'Hardworking', 'Curious', 'Neat'], ['Duties of a teacher', 'Subjects in school', 'Rules of a game']], ['Means of communication', ['Letter', 'Telephone', 'E-mail', 'Mobile', 'Television'], ['Means of transport', 'Kinds of fuel', 'Sources of energy']],
    ['Musical instruments', ['Tabla', 'Flute', 'Sitar', 'Guitar', 'Harmonium'], ['Kinds of songs', 'Famous singers', 'Sports equipment']]];
  def('e7Web', 'Complete the web', (R, Lv) => {
    const [h, items, wr] = R.pick(WEB), sh = R.shuffle(items).slice(0, 4);
    if (Lv === 1 || R.r() < 0.6) return mk(R, { q: `Complete the web by choosing the correct heading for the centre.\n? → ${sh.join(' | ')}`, a: h, w: wr, steps: [`All four are ${h.toLowerCase()}.`] });
    const odd = R.pick(R.pick(WEB.filter(x => x[0] !== h))[1].filter(x => !items.includes(x))), three = sh.slice(0, 3); if (!odd) return null;
    return mk(R, { q: `Which word does NOT belong to the web “${h}”?`, a: odd, w: three, steps: [`${three.join(', ')} are ${h.toLowerCase()}; ${odd} is not.`] });
  });

  // Q22: odd man out — kinds of nouns
  const NOUNK = { 'abstract nouns (ideas or feelings we cannot touch)': ['bravery', 'beauty', 'hunger', 'honesty', 'kindness', 'childhood', 'freedom', 'happiness', 'anger', 'wisdom'], 'common nouns (things we can see and touch)': ['table', 'chair', 'pencil', 'tree', 'house', 'river', 'book', 'shoe'],
    'collective nouns (names of groups)': ['flock', 'herd', 'team', 'crowd', 'bunch', 'class', 'army', 'swarm'], 'material nouns (what things are made of)': ['gold', 'wood', 'iron', 'cotton', 'silver', 'glass', 'wool', 'plastic'] };
  def('e7OddNoun', 'Odd man out (kinds of nouns)', (R, Lv) => {
    const ks = Object.keys(NOUNK), k = R.pick(ks), ok = R.shuffle(NOUNK[k]).slice(0, 3), k2 = R.pick(ks.filter(x => x !== k)), odd = R.pick(NOUNK[k2]);
    if (Lv === 1 || R.r() < 0.6) return mk(R, { q: `Odd man out.\n${R.shuffle([...ok, odd]).join(', ')}`, a: odd, w: ok, steps: [`${ok.join(', ')} are ${k}.`, `${odd}: ${k2.split(' (')[0]}.`] });
    const name = k.split(' (')[0].replace(/s$/, '');
    return mk(R, { q: `Which of these is ${/^a/.test(name) ? 'an' : 'a'} ${name}?`, a: ok[0], w: ks.filter(x => x !== k).map(x => R.pick(NOUNK[x])), steps: [`${ok[0]}: ${k}.`] });
  });

  /* ───────────── lessons, weights, banks ───────────── */
  S.LANG7_B = Object.assign(S.LANG7_B || {}, { SMS7: SMS, FIG7: FIGS, CTX7: CTXW, LOAN7: LOAN, POLY7: POLY, TAGSP7: TSPEC, WH7: WH, SENT7, CLAUSE7: CLAUSE, EPROV7: PROV, TRAIT7: TRAIT, WEB7: WEB, NOUNK7: NOUNK, POS, PHRASE, SIMILE, HOMO, MODAL, DLG, SLOGAN, RIDDLE7, JUMBLE7, ADJ7, PUNCT7, OPP7, PREFIX, SPELL7_EN, EN7_PASS, EN7_AD, EN7_DIALOG });
  const G = S.GROUPS[7] || {};
  G['English'] = [
    ['Passage, notice, conversation', ['e7Passage', 'e7Ad', 'e7Conv']],
    ['Grammar: tenses, voice, speech', ['e7Tense', 'e7Voice', 'e7Speech', 'e7Modal', 'e7Degree']],
    ['Grammar: parts of speech, punctuation', ['e7POS', 'e7Adj', 'e7Punct', 'e7Jumble']],
    ['Words and phrases', ['e7Opp', 'e7Phrase', 'e7Simile', 'e7Homo', 'e7Spell']],
    ['Everyday English and puzzles', ['e7Clock', 'e7Dialog', 'e7Slogan', 'e7Riddle', 'e7Grid']],
    ['English medium (first language): grammar', ['e7Tag', 'e7Wh', 'e7SentType', 'e7Clause', 'e7Figure', 'e7OddNoun']],
    ['English medium (first language): words and reading', ['e7Sms', 'e7Context', 'e7Proverb', 'e7Trait', 'e7Chart', 'e7Web']],
  ];
  // subjects in paper order: पेपर 1 (मराठी, गणित), पेपर 2 (English, बुद्धिमत्ता)
  S.GROUPS[7] = Object.fromEntries(['मराठी', 'गणित', 'English', 'बुद्धिमत्ता'].filter(k => G[k]).map(k => [k, G[k]]).concat(Object.entries(G).filter(([k]) => !['मराठी', 'गणित', 'English', 'बुद्धिमत्ता'].includes(k))));
  Object.assign(S.WEIGHT, { e7Passage: 3, e7Ad: 2, e7Conv: 1, e7Tense: 2, e7Voice: 1, e7Speech: 1, e7Modal: 1, e7Degree: 1, e7POS: 1, e7Adj: 1, e7Punct: 1, e7Jumble: 1,
    e7Opp: 1, e7Phrase: 1, e7Simile: 1, e7Homo: 1, e7Spell: 1, e7Clock: 1, e7Dialog: 1, e7Slogan: 1, e7Riddle: 1, e7Grid: 1,
    e7Tag: 1, e7Wh: 1, e7SentType: 1, e7Clause: 1, e7Figure: 1, e7OddNoun: 1, e7Sms: 1, e7Context: 2, e7Proverb: 1, e7Trait: 1, e7Chart: 1, e7Web: 1 });

  /* ───────────── 7th guide-book gaps (owner 2026-12-15): kinds the papers ask that the engine did not have ─────────────
     Our own words, sentences and word lists (the book only showed which topics and forms exist).
     late = these kinds never enter a lesson's Test 1–4 (teachers' videos); they come in every other test, practice and paper.
     English only, for every medium (like all 7th English kinds). */
  // the right option is always named in the explanation (just before the Trick line) so the solution never explains another answer
  const withAns = q => { if (!q) return q; const A = String(q.options[q.answer]); if (q.steps.join(' ').includes(A)) return q;
    const k = q.steps.findIndex(x => /^Trick:/.test(x)); q.steps.splice(k < 0 ? q.steps.length : k, 0, `Answer: ${A}`); return q; };
  const defL = (key, name, gen) => { def(key, name, (R, Lv) => withAns(gen(R, Lv))); T[key].late = 1; S.WEIGHT[key] = 1; };
  const putE = (lesson, key) => { const row = (S.GROUPS[7]['English'] || []).find(([l]) => l === lesson); if (row && !row[1].includes(key)) row[1].push(key); };
  const TR = s => 'Trick: ' + s;
  const LW = 'Words and phrases', LP = 'Grammar: parts of speech, punctuation', LT = 'Grammar: tenses, voice, speech', LE = 'Everyday English and puzzles', LG7 = 'English medium (first language): grammar', LR = 'English medium (first language): words and reading';
  const an = w => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
  // coded matching options: right code + 3 other codes (1-b, 2-d, …)
  function matchQ(R, head, left, right, steps) {
    const n = left.length, lab = 'abcd'.slice(0, n).split(''), order = R.shuffle([...Array(n).keys()]);   // order[k] = which right item is shown at letter k
    const shownR = order.map(i => right[i]), code = p => p.map((x, i) => `${i + 1}-${lab[x]}`).join(', ');
    const good = left.map((_, i) => order.indexOf(i)), wr = new Set();
    for (let t = 0; t < 60 && wr.size < 6; t++) { const p = R.shuffle(good.slice()); if (p.join() !== good.join()) wr.add(code(p)); }
    const table = left.map((x, i) => `${i + 1}. ${x}  —  ${lab[i]}. ${shownR[i]}`).join('\n');
    return mk(R, { q: `${head}\n${table}`, a: code(good), w: [...wr], steps: [...left.map((x, i) => `${i + 1}. ${x} → ${right[i]}`), `Answer: ${code(good)}`, ...steps] });
  }

  /* ── Words and phrases: synonyms ── */
  const SYNG = [['big', 'large', 'huge', 'enormous'], ['small', 'little', 'tiny'], ['happy', 'glad', 'cheerful', 'joyful'], ['sad', 'unhappy', 'sorrowful', 'gloomy'], ['begin', 'start', 'commence'],
    ['finish', 'end', 'conclude'], ['quick', 'fast', 'rapid', 'swift'], ['clever', 'smart', 'intelligent'], ['brave', 'bold', 'courageous', 'fearless'], ['shut', 'close'], ['rich', 'wealthy'], ['poor', 'needy'],
    ['answer', 'reply', 'respond'], ['help', 'assist', 'aid'], ['buy', 'purchase'], ['angry', 'furious', 'cross'], ['easy', 'simple'], ['difficult', 'hard', 'tough'], ['beautiful', 'pretty', 'lovely', 'attractive'],
    ['shout', 'yell', 'scream'], ['speak', 'talk'], ['gift', 'present'], ['road', 'street'], ['mistake', 'error', 'fault'], ['famous', 'well-known', 'renowned'], ['tired', 'weary', 'exhausted'],
    ['afraid', 'scared', 'frightened', 'fearful'], ['strong', 'powerful', 'mighty'], ['weak', 'feeble'], ['silent', 'quiet', 'soundless'], ['wet', 'damp', 'moist'], ['enough', 'sufficient', 'adequate'],
    ['many', 'several', 'numerous'], ['rare', 'uncommon', 'scarce'], ['hate', 'dislike', 'detest'], ['love', 'adore'], ['allow', 'permit'], ['stop', 'halt', 'cease'], ['shine', 'glow', 'sparkle', 'gleam'],
    ['journey', 'trip', 'voyage', 'tour'], ['honest', 'truthful', 'sincere'], ['rude', 'impolite'], ['danger', 'risk', 'peril'], ['wealth', 'riches', 'fortune'], ['choose', 'select', 'pick'],
    ['tidy', 'neat'], ['hide', 'conceal'], ['collect', 'gather'], ['repair', 'mend', 'fix'], ['annual', 'yearly'], ['ill', 'sick', 'unwell'], ['wide', 'broad'], ['tasty', 'delicious'], ['protect', 'guard', 'defend']];
  const SYN_ANT = [['big', 'small'], ['happy', 'sad'], ['begin', 'finish'], ['rich', 'poor'], ['easy', 'difficult'], ['strong', 'weak'], ['love', 'hate']];
  const synGroupOf = w => SYNG.find(g => g.includes(w));
  const antGroup = g => { const p = SYN_ANT.find(x => x.includes(g[0])); return p ? SYNG.find(h => h[0] === (p[0] === g[0] ? p[1] : p[0])) : null; };
  defL('e7Syn', 'Synonyms — pick the synonym, the synonym pair, the word that is not a synonym', (R, Lv) => {
    const form = vt(R, Lv, [1, 2, 3]);
    if (form === 2) {   // not a synonym
      const g = R.pick(SYNG.filter(x => x.length >= 4)), [w, ...rest] = R.shuffle(g), og = antGroup(g) || R.pick(SYNG.filter(x => x !== g)), odd = R.pick(og);
      return mk(R, { q: `Which word is NOT a synonym of ‘${w}’?`, a: odd, w: rest.slice(0, 3), steps: [`${w} = ${rest.slice(0, 3).join(' = ')}`, `‘${odd}’ means something else${og === antGroup(g) ? ` — it is the opposite of ‘${w}’` : ''}.`, TR('a synonym can take the place of the word in a sentence without changing the meaning — try each option in a short sentence')] });
    }
    if (form === 3) {   // synonym pair
      const g = R.pick(SYNG), [x, y] = R.shuffle(g), others = R.shuffle(SYNG.filter(h => h !== g)), ag = antGroup(g);
      const bad = [ag ? `${x} – ${R.pick(ag)}` : null, ...others.slice(0, 4).map((h, k) => `${k % 2 ? y : x} – ${R.pick(h)}`)].filter(Boolean);
      return mk(R, { q: 'Which pair of words has the same meaning?', a: `${x} – ${y}`, w: bad, steps: [`${x} = ${y} (both mean the same).`, TR('read both words in one short sentence — if the meaning stays the same, they are synonyms')] });
    }
    const g = R.pick(SYNG), [w, a] = R.shuffle(g), ag = antGroup(g), others = R.shuffle(SYNG.filter(h => h !== g && h !== ag)).map(h => R.pick(h));
    return mk(R, { q: `Choose the synonym of the word ‘${w}’.`, a, w: [...(ag ? [R.pick(ag)] : []), ...others], steps: [`${w} = ${a}`, TR('a synonym has the same meaning; do not fall for the opposite word in the options')] });
  });
  putE(LW, 'e7Syn');

  /* ── Words and phrases: one-word substitutes ── */
  // [description, word, [near words], sentence with ____ or '']
  const ONEW = [['a person who eats only plants and no meat', 'vegetarian', ['non-vegetarian', 'carnivore', 'glutton'], 'My uncle never eats meat, fish or eggs. He is a ____.'],
    ['a person who receives and looks after guests', 'host', ['guest', 'visitor', 'owner'], 'At the party, Meena welcomed everyone at the door. She was the ____.'],
    ['a piece of land with water all around it', 'island', ['peninsula', 'desert', 'valley'], 'We went by boat to a small ____ in the middle of the sea.'],
    ['an animal that eats only grass and plants', 'herbivore', ['carnivore', 'omnivore', 'predator'], 'A cow eats only grass and leaves. It is a ____.'],
    ['an animal that eats the flesh of other animals', 'carnivore', ['herbivore', 'omnivore', 'insect'], 'A tiger hunts deer for food. It is a ____.'],
    ['a room where scientific experiments are done', 'laboratory', ['library', 'gymnasium', 'auditorium'], 'We tested the water samples in the school ____.'],
    ['a place where horses are kept', 'stable', ['kennel', 'sty', 'den'], 'The groom led the horses back into the ____.'],
    ['a place where books are kept for people to read or borrow', 'library', ['laboratory', 'museum', 'gallery'], 'I borrowed two story books from the town ____.'],
    ['a place where old and rare things are kept for people to see', 'museum', ['library', 'zoo', 'market'], 'We saw old coins and swords at the ____.'],
    ['a person who writes poems', 'poet', ['painter', 'singer', 'dancer'], ''], ['a person who draws plans for buildings', 'architect', ['carpenter', 'mason', 'tailor'], ''],
    ['a doctor who treats sick animals', 'veterinarian', ['dentist', 'surgeon', 'pharmacist'], 'Our cow was ill, so we called the ____.'],
    ['a person who looks after our teeth', 'dentist', ['optician', 'surgeon', 'veterinarian'], ''], ['a person who sells medicines', 'chemist', ['grocer', 'surgeon', 'tailor'], ''],
    ['a person who flies an aeroplane', 'pilot', ['driver', 'sailor', 'conductor'], 'The ____ landed the plane safely in the rain.'],
    ['a person who travels into space', 'astronaut', ['pilot', 'sailor', 'scientist'], ''], ['a person who knows a lot about one subject', 'expert', ['beginner', 'student', 'amateur'], ''],
    ['a person who works without being paid', 'volunteer', ['employee', 'servant', 'labourer'], 'Rahul helps at the old people’s home every Sunday without any pay. He is a ____.'],
    ['a person who watches a game or a show', 'spectator', ['player', 'referee', 'umpire'], 'Every ____ in the stadium stood up and clapped.'],
    ['a period of ten years', 'decade', ['century', 'month', 'fortnight'], ''], ['a period of a hundred years', 'century', ['decade', 'millennium', 'year'], ''],
    ['a period of two weeks', 'fortnight', ['week', 'month', 'decade'], 'The Diwali holidays last for a ____, that is, fourteen days.'],
    ['a list of the dishes we can order in a hotel', 'menu', ['bill', 'recipe', 'diary'], 'The waiter gave us the ____ and we ordered dosas.'],
    ['a book that gives the meanings of words', 'dictionary', ['diary', 'atlas', 'novel'], 'If you do not know a word, look it up in a ____.'],
    ['a book of maps', 'atlas', ['dictionary', 'album', 'diary'], 'Find Brazil on the map of South America in your ____.'],
    ['a book in which we write what happens every day', 'diary', ['dictionary', 'atlas', 'calendar'], 'Every night Anu writes about her day in her ____.'],
    ['a place where aeroplanes land and take off', 'airport', ['harbour', 'station', 'garage'], ''], ['a place where ships load and unload goods', 'harbour', ['airport', 'station', 'garage'], ''],
    ['a place where cars are kept or repaired', 'garage', ['harbour', 'stable', 'hangar'], 'Father parked the car in the ____.'],
    ['something that we can see through', 'transparent', ['opaque', 'invisible', 'colourful'], 'Window glass is ____, so light passes through it.'],
    ['something that cannot be seen', 'invisible', ['transparent', 'visible', 'opaque'], 'Air is ____; we cannot see it, but we can feel it.'],
    ['a sound that comes back to us from a wall or a hill', 'echo', ['noise', 'whisper', 'tune'], 'We shouted near the hill and heard our own ____.'],
    ['a group of singers who sing together', 'choir', ['orchestra', 'team', 'crowd'], 'The school ____ sang the prayer in the assembly.'],
    ['a person who has no fear', 'fearless', ['careless', 'helpless', 'hopeless'], ''],
    ['the story of a person’s life written by someone else', 'biography', ['autobiography', 'novel', 'diary'], ''],
    ['the story of a person’s life written by that person', 'autobiography', ['biography', 'novel', 'poem'], ''],
    ['a person who comes from another country', 'foreigner', ['native', 'citizen', 'villager'], ''], ['a doctor who does operations', 'surgeon', ['dentist', 'chemist', 'nurse'], ''],
    ['a game in which neither side wins', 'draw', ['defeat', 'victory', 'match'], 'Both teams scored two goals, so the match was a ____.']];
  defL('e7OneWord', 'One-word substitutes — word for the meaning, meaning of the word, one word in a sentence', (R, Lv) => {
    const i = R.ri(0, ONEW.length - 1), [d, w, near, s] = ONEW[i], form = vt(R, Lv, [1, 2, 3]);
    if (form === 3 && s) return mk(R, { q: `Fill in the blank with one suitable word.\n${s}`, a: w, w: near, steps: [`${w} = ${d}`, s.replace('____', w), TR('first say the meaning in your own words (who / what / where), then find the one word that means exactly that')] });
    if (form >= 2) return mk(R, { q: `What does the word ‘${w}’ mean?`, a: d, w: R.shuffle(ONEW.filter((x, j) => j !== i && near.includes(x[1]))).map(x => x[0]).concat(R.shuffle(ONEW.filter((_, j) => j !== i)).map(x => x[0])), steps: [`${w} = ${d}`, TR('look for the part of the word you know (auto = self, bio = life, -ist = a person who does)')] });
    return mk(R, { q: `Choose one word for: ‘${d}’.`, a: w, w: near, steps: [`${d} = ${w}`, TR('the near words are a trap — check who / what / where the meaning talks about')] });
  });
  putE(LW, 'e7OneWord');

  /* ── Words and phrases: word formation (suffix, prefix, noun form) ── */
  const NOUNF = [['kind', 'kindness', ['kindment', 'kindship', 'kindly']], ['happy', 'happiness', ['happyness', 'happily', 'happier']], ['strong', 'strength', ['strongness', 'strongly', 'stronger']],
    ['satisfy', 'satisfaction', ['satisfyment', 'satisfiness', 'satisfactory']], ['decide', 'decision', ['decidement', 'decidation', 'decisive']], ['agree', 'agreement', ['agreeness', 'agreetion', 'agreeable']],
    ['move', 'movement', ['movation', 'moveness', 'movable']], ['friend', 'friendship', ['friendment', 'friendness', 'friendly']], ['child', 'childhood', ['childment', 'childship', 'childish']],
    ['invent', 'invention', ['inventment', 'inventness', 'inventive']], ['long', 'length', ['longment', 'longly', 'longer']], ['deep', 'depth', ['deeply', 'deeper', 'deepment']],
    ['high', 'height', ['highly', 'higher', 'highment']], ['true', 'truth', ['truly', 'truer', 'truement']], ['poor', 'poverty', ['poorly', 'poorer', 'poorment']], ['dark', 'darkness', ['darkly', 'darker', 'darkment']],
    ['enjoy', 'enjoyment', ['enjoyness', 'enjoyable', 'enjoytion']], ['educate', 'education', ['educatement', 'educative', 'educateness']], ['explain', 'explanation', ['explainment', 'explainable', 'explaintion']],
    ['arrive', 'arrival', ['arrivement', 'arriveness', 'arrivation']], ['punish', 'punishment', ['punishion', 'punishable', 'punishness']], ['able', 'ability', ['ableness', 'ably', 'abletion']], ['wide', 'width', ['widely', 'wider', 'widement']]];
  const ADJF = [['care', 'careful', ['carement', 'carely', 'caretion']], ['danger', 'dangerous', ['dangerful', 'dangerly', 'dangerment']], ['beauty', 'beautiful', ['beautyful', 'beautily', 'beautiness']],
    ['comfort', 'comfortable', ['comfortful', 'comfortly', 'comfortness']], ['help', 'helpful', ['helpment', 'helpation', 'helply']], ['fame', 'famous', ['fameful', 'famely', 'famement']],
    ['nature', 'natural', ['natureful', 'naturely', 'natureous']], ['magic', 'magical', ['magicful', 'magicly', 'magicous']], ['colour', 'colourful', ['colourous', 'colourly', 'colourment']],
    ['wash', 'washable', ['washful', 'washous', 'washly']], ['rain', 'rainy', ['rainous', 'rainly', 'rainment']], ['sun', 'sunny', ['sunful', 'sunous', 'sunly']], ['fool', 'foolish', ['foolful', 'foolous', 'foolment']],
    ['courage', 'courageous', ['courageful', 'couragely', 'couragement']], ['peace', 'peaceful', ['peaceous', 'peacely', 'peacement']]];
  const PREF = [['write', 'rewrite', ['diswrite', 'imwrite', 'unwrite']], ['heat', 'reheat', ['disheat', 'misheat', 'unheat']], ['behave', 'misbehave', ['disbehave', 'unbehave', 'imbehave']],
    ['view', 'preview', ['misview', 'unview', 'imview']], ['marine', 'submarine', ['dismarine', 'premarine', 'unmarine']], ['national', 'international', ['disnational', 'imnational', 'misnational']],
    ['way', 'subway', ['misway', 'preway', 'disway']], ['frost', 'defrost', ['misfrost', 'imfrost', 'unfrost']], ['courage', 'encourage', ['miscourage', 'imcourage', 'precourage']],
    ['large', 'enlarge', ['dislarge', 'unlarge', 'prelarge']], ['school', 'preschool', ['disschool', 'imschool', 'misschool']], ['spell', 'misspell', ['disspell', 'imspell', 'prespell']],
    ['visit', 'revisit', ['disvisit', 'misvisit', 'unvisit']], ['city', 'intercity', ['discity', 'imcity', 'miscity']], ['danger', 'endanger', ['disdanger', 'misdanger', 'undanger']]];
  const PAIR_OK = [['kind', 'ness', 'kindness'], ['help', 'ful', 'helpful'], ['care', 'less', 'careless'], ['happy', 'ness', 'happiness'], ['beauty', 'ful', 'beautiful'], ['enjoy', 'ment', 'enjoyment'],
    ['quick', 'ly', 'quickly'], ['friend', 'ship', 'friendship'], ['wash', 'able', 'washable'], ['dark', 'ness', 'darkness'], ['play', 'ful', 'playful'], ['easy', 'ly', 'easily'], ['use', 'ful', 'useful'],
    ['lazy', 'ness', 'laziness'], ['manage', 'ment', 'management'], ['comfort', 'able', 'comfortable'], ['leader', 'ship', 'leadership'], ['home', 'less', 'homeless'], ['agree', 'ment', 'agreement']];
  const PAIR_BAD = [['happy', 'ness', 'happyness', 'happiness'], ['beauty', 'ful', 'beautyful', 'beautiful'], ['care', 'less', 'carless', 'careless'], ['hope', 'ful', 'hopefull', 'hopeful'],
    ['use', 'less', 'usless', 'useless'], ['lazy', 'ness', 'lazyness', 'laziness'], ['easy', 'ly', 'easyly', 'easily'], ['agree', 'ment', 'agrement', 'agreement'], ['wonder', 'ful', 'wonderfull', 'wonderful'],
    ['merry', 'ly', 'merryly', 'merrily'], ['tidy', 'ness', 'tidyness', 'tidiness'], ['angry', 'ly', 'angryly', 'angrily'], ['excite', 'ment', 'excitment', 'excitement']];
  const NOSUF = { er: [['teacher', 'singer', 'painter', 'player', 'worker', 'farmer', 'reader', 'builder', 'speaker', 'helper'], ['water', 'paper', 'sister', 'corner', 'number', 'summer', 'silver', 'river', 'finger', 'tiger', 'spider']],
    ly: [['quickly', 'slowly', 'softly', 'kindly', 'loudly', 'sadly', 'bravely', 'sweetly'], ['jelly', 'belly', 'holy', 'butterfly', 'lily', 'family', 'July', 'reply', 'supply']] };
  defL('e7Affix', 'Word formation — noun / adjective form, prefix word, wrong word–suffix pair, word without a suffix', (R, Lv) => {
    const form = Lv === 1 ? R.pick(['noun', 'adj', 'pref']) : Lv === 2 ? R.pick(['noun', 'adj', 'pref', 'nosuf']) : R.pick(['noun', 'pref', 'bad', 'nosuf']);
    if (form === 'noun') { const [b, a, w] = R.pick(NOUNF);
      return mk(R, { q: `Which is the noun form of the word ‘${b}’?`, a, w, steps: [`${b} → ${a} (noun)`, TR('a noun fits after “the” or “his / her”: “the ___ of the river”, “her ___” — -ly words are adverbs, -er words compare')] }); }
    if (form === 'adj') { const [b, a, w] = R.pick(ADJF);
      return mk(R, { q: `Which word is the adjective formed from ‘${b}’?`, a, w, steps: [`${b} → ${a} (adjective)`, TR('an adjective fits in “a ___ thing”; -ful, -ous, -able, -al, -y, -ish make adjectives — but only one of them makes a real word')] }); }
    if (form === 'pref') { const [b, a, w] = R.pick(PREF);
      return mk(R, { q: `Which word is correctly formed by adding a prefix to ‘${b}’?`, a, w, steps: [`${a} = ${a.slice(0, a.length - b.length)} + ${b}`, TR('re = again, mis = wrongly, pre = before, sub = under, inter = between, en = make, de = remove — say the meaning; only a real word is right')] }); }
    if (form === 'bad') { const bad = R.pick(PAIR_BAD), ok = pickN(R, PAIR_OK.filter(p => p[0] !== bad[0]), 3), f = p => `${p[0]} + ${p[1]} = ${p[2]}`;
      return mk(R, { q: 'Which word–suffix pair is wrong?', a: f(bad), w: ok.map(f), steps: [`${bad[0]} + ${bad[1]} = ${bad[3]}, not ${bad[2]}.`, TR('a final y after a consonant becomes i (happy → happiness); -ful has one l; the e of care / use stays before -less')] }); }
    const [suf, plain] = NOSUF[R.pick(['er', 'ly'])], a = R.pick(plain), w = pickN(R, suf, 3);
    return mk(R, { q: 'Which word does NOT have a suffix?', a, w, steps: [`${w.map(x => `${x} = ${x.replace(/(er|ly)$/, '')} + ${x.match(/(er|ly)$/)[1]}`).join('; ')}`, `‘${a}’ is a word by itself; it is not made from a smaller word.`, TR('take the ending off — if a real word is left (teach, quick), it had a suffix')] });
  });
  putE(LW, 'e7Affix');

  /* ── Words and phrases: meaning of a phrase / idiom, find the phrase ── */
  // [sentence with ‘phrase’, phrase, meaning, [wrong meanings]]
  const PHM = [['The manager ‘turned down’ my request for a day off.', 'turned down', 'refused', ['accepted', 'wrote', 'forgot']], ['Please ‘look after’ my plants while I am away.', 'look after', 'take care of', ['search for', 'cut', 'sell']],
    ['This maths problem is ‘a hard nut to crack’.', 'a hard nut to crack', 'difficult to solve', ['very easy', 'very old', 'funny']], ['Rani ‘gave up’ eating sweets last year.', 'gave up', 'stopped', ['started', 'liked', 'bought']],
    ['The old car ‘broke down’ in the middle of the road.', 'broke down', 'stopped working', ['ran fast', 'was washed', 'was sold']], ['The meeting was ‘put off’ till Monday.', 'put off', 'postponed', ['started', 'cancelled for ever', 'finished']],
    ['Sohan ‘takes after’ his father; both love music.', 'takes after', 'is like', ['runs behind', 'is angry with', 'looks for']], ['We must ‘set out’ early to reach the fort by noon.', 'set out', 'start a journey', ['come back', 'sleep', 'cook']],
    ['Don’t worry, it’s ‘a piece of cake’ for you.', 'a piece of cake', 'very easy', ['very sweet', 'very hard', 'a small gift']], ['My grandfather ‘passed away’ last winter.', 'passed away', 'died', ['went abroad', 'got well', 'moved house']],
    ['The children ‘made fun of’ the clown’s big shoes.', 'made fun of', 'laughed at', ['bought', 'mended', 'hid']], ['The fire ‘broke out’ at midnight.', 'broke out', 'started suddenly', ['was put out', 'was small', 'ended']],
    ['Everyone was ‘all ears’ when the guest began his story.', 'all ears', 'listening carefully', ['sleepy', 'talking loudly', 'unable to hear']], ['Raju ‘kept his word’ and returned the book on time.', 'kept his word', 'did what he promised', ['kept quiet', 'wrote a word', 'forgot']],
    ['My aunt always ‘sees off’ her guests at the gate.', 'sees off', 'says goodbye to', ['welcomes', 'scolds', 'ignores']], ['The thief ‘ran away’ when he saw the police.', 'ran away', 'escaped', ['surrendered', 'stood still', 'shouted']],
    ['The new boy soon ‘got along with’ everyone in the class.', 'got along with', 'became friendly with', ['quarrelled with', 'ran from', 'copied']], ['Please ‘fill in’ this form.', 'fill in', 'complete', ['tear', 'fold', 'throw']],
    ['Our cousins ‘dropped in’ for tea yesterday.', 'dropped in', 'visited without a plan', ['fell down', 'left early', 'phoned']], ['We ‘ran out of’ milk, so I went to the shop.', 'ran out of', 'had no more', ['spilled', 'bought too much', 'boiled']],
    ['The teacher asked us to ‘go through’ the lesson again.', 'go through', 'read carefully', ['tear', 'forget', 'skip']], ['After the long walk I was ‘dead tired’.', 'dead tired', 'very tired', ['very ill', 'fast asleep', 'fresh']],
    ['Mother ‘looked into’ the matter of the broken vase.', 'looked into', 'enquired about', ['looked through a window', 'broke', 'hid']], ['Kiran ‘came across’ an old photo in the drawer.', 'came across', 'found by chance', ['threw away', 'tore', 'painted']]];
  defL('e7PhraseMean', 'Phrases and idioms — meaning of the phrase, find the phrase in a sentence', (R, Lv) => {
    const [s, p, m, w] = R.pick(PHM);
    if (vt(R, Lv, [1, 2]) === 2) {   // find the phrase
      const plain = s.replace(`‘${p}’`, p), words = plain.replace(/[.,!?;]/g, '').split(' '), pw = p.split(' ').length, groups = [];
      const pStart = words.findIndex((_, k) => words.slice(k, k + pw).join(' ').toLowerCase() === p.toLowerCase());
      for (let k = 0; k + pw <= words.length; k++) if (k + pw <= pStart || k >= pStart + pw) groups.push(words.slice(k, k + pw).join(' '));
      if (pStart < 0 || groups.length < 3) return null;
      return mk(R, { q: `Which group of words in this sentence is a phrase with a special meaning?\n${plain}`, a: p, w: R.shuffle(groups), steps: [`‘${p}’ = ${m}`, TR('a phrase means more than its words — try to put one meaning word in its place')] });
    }
    return mk(R, { q: `Choose the meaning of the words in quotes.\n${s}`, a: m, w, steps: [`‘${p}’ = ${m}`, s.replace(`‘${p}’`, m), TR('put each option in place of the phrase and read the sentence — the right one keeps the meaning')] });
  });
  putE(LW, 'e7PhraseMean');

  /* ── Words and phrases: plurals at 7th level ── */
  const PL7 = [['child', 'children', ['childs', 'childrens', 'childes'], 'Some ____ are playing in the park.'], ['mouse', 'mice', ['mouses', 'mices', 'mousees'], 'Our cat caught two ____ last night.'],
    ['tooth', 'teeth', ['tooths', 'teeths', 'toothes'], 'The dentist checked all my ____.'], ['foot', 'feet', ['foots', 'feets', 'footes'], 'My ____ ache after the long walk.'],
    ['man', 'men', ['mans', 'mens', 'manes'], 'Three ____ were repairing the road.'], ['woman', 'women', ['womans', 'womens', 'womanes'], 'Many ____ came to the village meeting.'],
    ['goose', 'geese', ['gooses', 'geeses', 'goosees'], 'The ____ swam across the pond.'], ['ox', 'oxen', ['oxes', 'oxs', 'oxens'], 'The farmer has two strong ____.'],
    ['knife', 'knives', ['knifes', 'knifs', 'knivs'], 'Please wash the ____ carefully.'], ['leaf', 'leaves', ['leafs', 'leafes', 'leavs'], 'Dry ____ fell from the trees.'],
    ['wolf', 'wolves', ['wolfs', 'wolfes', 'wolvs'], 'We heard ____ howling at night.'], ['shelf', 'shelves', ['shelfs', 'shelfes', 'shelvs'], 'The library has many tall ____.'],
    ['baby', 'babies', ['babys', 'babyes', 'babis'], 'The ____ are sleeping in their cradles.'], ['city', 'cities', ['citys', 'cityes', 'citis'], 'Mumbai and Pune are big ____.'],
    ['lady', 'ladies', ['ladys', 'ladyes', 'ladis'], 'Two ____ were waiting at the bus stop.'], ['box', 'boxes', ['boxs', 'boxies', 'boxen'], 'We packed the books in three ____.'],
    ['bus', 'buses', ['buss', 'busies', 'busen'], 'Many ____ stood at the depot.'], ['watch', 'watches', ['watchs', 'watchies', 'watchen'], 'The shop sells clocks and ____.'],
    ['potato', 'potatoes', ['potatos', 'potatoies', 'potatoss'], 'Mother bought a kilo of ____.'], ['tomato', 'tomatoes', ['tomatos', 'tomatoies', 'tomatoss'], 'Red ____ were piled on the cart.'],
    ['sheep', 'sheep', ['sheeps', 'sheepes', 'sheepies'], 'Ten ____ were grazing in the field.'], ['deer', 'deer', ['deers', 'deeres', 'deeries'], 'We saw many ____ in the forest.'],
    ['day', 'days', ['daies', 'dayes', 'dais'], 'There are seven ____ in a week.'], ['toy', 'toys', ['toies', 'toyes', 'tois'], 'The children shared their ____.'],
    ['piano', 'pianos', ['pianoes', 'pianies', 'pianoss'], 'The music school has five ____.'], ['photo', 'photos', ['photoes', 'photies', 'photoss'], 'We took many ____ at the picnic.'],
    ['hero', 'heroes', ['heros', 'heroies', 'heross'], 'Our soldiers are real ____.'], ['dish', 'dishes', ['dishs', 'dishies', 'dishen'], 'Sita helped her mother wash the ____.'],
    ['story', 'stories', ['storys', 'storyes', 'storis'], 'Grandma tells us funny ____.'], ['thief', 'thieves', ['thiefs', 'thiefes', 'thievs'], 'The police caught the two ____.']];
  const PLRULE = { s: 'add -s', es: 'add -es', ies: 'change y to i and add -es', ves: 'change f / fe to v and add -es', same: 'the word does not change', inside: 'the vowels inside the word change' };
  const plRule = ([sg, pl]) => sg === pl ? 'same' : /ves$/.test(pl) && /fe?$/.test(sg) ? 'ves' : /ies$/.test(pl) && /y$/.test(sg) ? 'ies' : pl === sg + 'es' ? 'es' : pl === sg + 's' ? 's' : ['man', 'woman', 'foot', 'tooth', 'goose', 'mouse'].includes(sg) ? 'inside' : null;
  const SAMEPL = ['sheep', 'deer', 'aircraft', 'species', 'series'], SG_S = ['bus', 'glass', 'class', 'dress', 'grass', 'compass', 'address', 'lens', 'circus', 'gas'];
  defL('e7Plural', 'Plurals — plural in a sentence, how the plural is made, same singular and plural, the word that is not a plural', (R, Lv) => {
    const form = Lv === 1 ? R.pick(['sent', 'rule']) : Lv === 2 ? R.pick(['sent', 'rule', 'same']) : R.pick(['sent', 'same', 'notpl', 'rule']);
    if (form === 'rule') { const e = R.pick(PL7.filter(x => plRule(x))), r = plRule(e), keys = Object.keys(PLRULE).filter(k => k !== r);
      return mk(R, { q: `How is the plural of ‘${e[0]}’ made?`, a: PLRULE[r], w: R.shuffle(keys).map(k => PLRULE[k]), steps: [`${e[0]} → ${e[1]}: ${PLRULE[r]}.`, TR('-s, -sh, -ch, -x and most -o words take -es; consonant + y → ies; f / fe → ves; but piano, photo take only -s')] }); }
    if (form === 'same') { const a = R.pick(SAMEPL), w = pickN(R, ['cow', 'goat', 'train', 'bird', 'tree', 'horse', 'pencil', 'chair', 'river', 'lion'], 3);
      return mk(R, { q: 'Which noun has the same form in the singular and the plural?', a, w, steps: [`one ${a} — many ${a}`, `${w.map(x => `${x} → ${x}s`).join(', ')}`, TR('remember the small family: sheep, deer, aircraft, species, series — one or many, the word stays the same')] }); }
    if (form === 'notpl') { const a = R.pick(SG_S), w = pickN(R, ['mice', 'geese', 'teeth', 'feet', 'men', 'children', 'oxen', 'leaves', 'women'], 3);
      return mk(R, { q: 'Which word is NOT a plural?', a, w, steps: [`‘${a}’ is one thing (plural: ${a.endsWith('s') ? a + 'es' : a + 's'}).`, `${w.join(', ')} are plurals.`, TR('an -s at the end does not always mean many — say “one ___” and check')] }); }
    const [sg, pl, w, s] = R.pick(PL7);
    return mk(R, { q: `Fill in the blank with the plural of ‘${sg}’.\n${s}`, a: pl, w, steps: [`${sg} → ${pl}`, s.replace('____', pl), TR('some plurals change inside (man → men, foot → feet, mouse → mice) and never take an extra -s')] });
  });
  putE(LW, 'e7Plural');

  /* ── Words and phrases: related words (worker from tools, word not related to a topic, animal sounds) ── */
  const WORKERS = [['barber', ['razor', 'comb', 'mirror', 'shaving brush']], ['tailor', ['needle', 'thread', 'measuring tape', 'sewing machine']], ['carpenter', ['saw', 'chisel', 'wood', 'drill']],
    ['farmer', ['plough', 'sickle', 'tractor', 'bullock cart']], ['doctor', ['stethoscope', 'thermometer', 'syringe']], ['painter', ['paintbrush', 'colours', 'canvas', 'easel']],
    ['cobbler', ['leather', 'awl', 'shoe polish', 'sole']], ['potter', ['clay', 'potter’s wheel', 'kiln']], ['mason', ['bricks', 'cement', 'trowel']], ['gardener', ['spade', 'hose pipe', 'watering can', 'pruning shears']],
    ['fisherman', ['fishing net', 'boat', 'fishing rod', 'hook']], ['electrician', ['wire', 'tester', 'pliers', 'switch']], ['teacher', ['chalk', 'duster', 'blackboard']], ['cook', ['ladle', 'oven', 'frying pan']],
    ['postman', ['letters', 'parcels', 'stamps']], ['plumber', ['pipe', 'tap', 'wrench']], ['photographer', ['camera', 'lens', 'tripod']], ['blacksmith', ['anvil', 'furnace', 'tongs']]];
  const TOPIC = { hospital: ['doctor', 'nurse', 'patient', 'ward', 'ambulance', 'medicine', 'stethoscope', 'bandage'], cricket: ['bat', 'wicket', 'umpire', 'bowler', 'batsman', 'stumps', 'boundary'],
    kitchen: ['stove', 'pressure cooker', 'rolling pin', 'ladle', 'frying pan', 'sink'], school: ['classroom', 'blackboard', 'timetable', 'homework', 'principal', 'school bag'],
    farm: ['plough', 'tractor', 'crop', 'harvest', 'bullock', 'scarecrow'], 'railway station': ['platform', 'ticket counter', 'engine', 'coach', 'signal', 'porter', 'railway track'],
    'post office': ['stamp', 'envelope', 'parcel', 'postcard', 'letter box', 'money order'], library: ['books', 'librarian', 'bookshelf', 'reading room', 'magazine', 'library card'], sky: ['clouds', 'stars', 'moon', 'rainbow', 'sun'] };
  const SOUND = [['dog', ['barks']], ['cat', ['mews']], ['lion', ['roars']], ['horse', ['neighs']], ['cow', ['moos', 'lows']], ['donkey', ['brays']], ['elephant', ['trumpets']], ['snake', ['hisses']], ['frog', ['croaks']],
    ['owl', ['hoots']], ['duck', ['quacks']], ['crow', ['caws']], ['bee', ['hums', 'buzzes']], ['sheep', ['bleats']], ['goat', ['bleats']], ['pig', ['grunts']], ['cock', ['crows']], ['hen', ['clucks']], ['mouse', ['squeaks']],
    ['wolf', ['howls']], ['pigeon', ['coos']], ['monkey', ['chatters']]];
  defL('e7Relate', 'Related words — worker from the tools, word not related to a place or game, wrong animal–sound pair', (R, Lv) => {
    const form = vt(R, Lv, [1, 2, 3]);
    if (form === 1) { const [wk, tools] = R.pick(WORKERS), shown = pickN(R, tools, 3), wr = WORKERS.filter(([x, t]) => x !== wk && !t.some(y => shown.includes(y))).map(x => x[0]);
      return mk(R, { q: `Who uses these things in his or her work?\n${shown.join(', ')}`, a: wk, w: R.shuffle(wr), steps: [`${shown.join(', ')} → ${an(wk)}`, TR('picture the person at work — which worker needs all three things, not just one of them?')] }); }
    if (form === 2) { const tp = R.pick(Object.keys(TOPIC)), three = pickN(R, TOPIC[tp], 3), ot = R.pick(Object.keys(TOPIC).filter(k => k !== tp)), odd = R.pick(TOPIC[ot].filter(x => !TOPIC[tp].includes(x)));
      return mk(R, { q: `Which word is NOT related to ‘${tp}’?`, a: odd, w: three, steps: [`${three.join(', ')} → ${tp}`, `‘${odd}’ belongs to ${ot}.`, TR('imagine yourself at the place — the word you would not see or hear there is the answer')] }); }
    const four = pickN(R, SOUND, 4), [ba] = four, others = SOUND.filter(x => x !== ba && !four.includes(x)), wrongS = R.pick(others.flatMap(x => x[1]).filter(s => !ba[1].includes(s)));
    const pr = ([a, s]) => `${a} – ${s[0]}`;
    return mk(R, { q: 'Which animal–sound pair is wrong?', a: `${ba[0]} – ${wrongS}`, w: four.slice(1).map(pr), steps: [`${cap(an(ba[0]))} ${ba[1].join(' / ')}; it does not ${wrongS.replace(/e?s$/, '').replace(/ie$/, 'y')}.`, TR('say it in a sentence: “The dog barks.” — if the sentence sounds wrong for that animal, the pair is wrong')] });
  });
  putE(LW, 'e7Relate');

  /* ── Words and phrases: opposites in a sentence, not a pair of opposites ── */
  const OPPS = [['The water in this pond is ‘shallow’.', 'shallow', 'deep', ['wide', 'clean', 'cold']], ['Our team ‘won’ the final match.', 'won', 'lost', ['played', 'watched', 'reached']],
    ['The shopkeeper was very ‘polite’ to us.', 'polite', 'rude', ['kind', 'gentle', 'quiet']], ['This road is too ‘narrow’ for buses.', 'narrow', 'wide', ['long', 'short', 'rough']],
    ['The bread was ‘fresh’ this morning.', 'fresh', 'stale', ['soft', 'sweet', 'warm']], ['The lion is a ‘wild’ animal.', 'wild', 'tame', ['big', 'strong', 'fierce']],
    ['He gave a ‘correct’ answer.', 'correct', 'wrong', ['quick', 'long', 'clear']], ['Please ‘remember’ to bring your lunch box.', 'remember', 'forget', ['try', 'want', 'hurry']],
    ['The ‘entrance’ of the hall is on the left.', 'entrance', 'exit', ['gate', 'door', 'window']], ['Mother bought ‘cheap’ vegetables at the market.', 'cheap', 'costly', ['fresh', 'green', 'many']],
    ['The glass is ‘empty’.', 'empty', 'full', ['clean', 'broken', 'small']], ['The test was ‘difficult’.', 'difficult', 'easy', ['long', 'short', 'hard']],
    ['The old man walked ‘slowly’ to the temple.', 'slowly', 'quickly', ['quietly', 'carefully', 'sadly']], ['The baby is ‘asleep’ now.', 'asleep', 'awake', ['quiet', 'happy', 'hungry']],
    ['Raju ‘always’ comes to school on time.', 'always', 'never', ['often', 'sometimes', 'usually']], ['The guests ‘arrived’ late in the evening.', 'arrived', 'left', ['reached', 'waited', 'stopped']],
    ['The box is very ‘heavy’.', 'heavy', 'light', ['big', 'strong', 'hard']], ['My grandfather is still ‘strong’.', 'strong', 'weak', ['tall', 'old', 'kind']],
    ['The cat is ‘inside’ the house.', 'inside', 'outside', ['near', 'behind', 'under']], ['Sunil is a ‘lazy’ boy.', 'lazy', 'hardworking', ['clever', 'tall', 'naughty']]];
  defL('e7OppMore', 'Opposites — opposite of the word in quotes in a sentence, the pair that is not opposites', (R, Lv) => {
    if (vt(R, Lv, [1, 2]) === 2) { const opp = pickN(R, B7().OPP7, 3), g = R.pick(SYNG), [x, y] = R.shuffle(g);
      return mk(R, { q: 'Which pair is NOT a pair of opposites?', a: `${x} – ${y}`, w: opp.map(p => `${p[0]} – ${p[1]}`), steps: [`${x} and ${y} mean the same (synonyms).`, opp.map(p => `${p[0]} × ${p[1]}`).join(', '), TR('opposites cannot both be true of one thing at the same time — synonyms can')] }); }
    const [s, w, a, wr] = R.pick(OPPS);
    return mk(R, { q: `Choose the opposite of the word in quotes.\n${s}`, a, w: wr, steps: [`${w} × ${a}`, s.replace(`‘${w}’`, a), TR('put the option in place of the word — the sentence must now say the exact opposite')] });
  });
  putE(LW, 'e7OppMore');

  /* ── Words and phrases: homophones ── */
  const HOMG = [['knight', 'night'], ['flour', 'flower'], ['sea', 'see'], ['meat', 'meet'], ['pair', 'pear'], ['week', 'weak'], ['tail', 'tale'], ['right', 'write'], ['road', 'rode'], ['sail', 'sale'], ['hole', 'whole'],
    ['bear', 'bare'], ['mail', 'male'], ['peace', 'piece'], ['plain', 'plane'], ['blue', 'blew'], ['son', 'sun'], ['dear', 'deer'], ['eight', 'ate'], ['knew', 'new'], ['steal', 'steel'], ['wait', 'weight'],
    ['buy', 'by', 'bye'], ['there', 'their'], ['two', 'too', 'to'], ['would', 'wood'], ['made', 'maid'], ['fair', 'fare'], ['hear', 'here'], ['cell', 'sell'], ['break', 'brake'], ['heal', 'heel'],
    ['rain', 'reign'], ['weather', 'whether'], ['waist', 'waste'], ['sight', 'site'], ['hour', 'our'], ['tea', 'tee'], ['berry', 'bury']];
  const LOOKA = [['quiet', 'quite'], ['lose', 'loose'], ['desert', 'dessert'], ['where', 'were'], ['though', 'through'], ['accept', 'except'], ['angel', 'angle'], ['dairy', 'diary'], ['cloth', 'clothe'], ['form', 'from'], ['live', 'life']];
  defL('e7HomoMore', 'Homophones — the word that sounds the same, the pair that is not homophones', (R, Lv) => {
    if (vt(R, Lv, [1, 2]) === 2) { const bad = R.pick(LOOKA), ok = pickN(R, HOMG, 3).map(g => pickN(R, g, 2));
      return mk(R, { q: 'Which pair of words is NOT a pair of homophones?', a: `${bad[0]} – ${bad[1]}`, w: ok.map(p => `${p[0]} – ${p[1]}`), steps: [`${bad[0]} and ${bad[1]} look alike but sound different.`, ok.map(p => `${p[0]} = ${p[1]} (same sound)`).join('; '), TR('say both words aloud — homophones sound exactly the same; look-alike spellings are a trap')] }); }
    const g = R.pick(HOMG), [w, a] = R.shuffle(g), others = R.shuffle(HOMG.filter(h => h !== g)).map(h => R.pick(h)), look = LOOKA.flatMap(x => x).filter(x => x[0] === w[0] && !g.includes(x));
    return mk(R, { q: `Which word sounds the same as ‘${w}’ but has a different meaning and spelling?`, a, w: [...R.shuffle(look).slice(0, 1), ...others], steps: [`${w} — ${a}: same sound, different meaning.`, TR('read the word aloud and listen; the spelling can be very different (knight → night)')] });
  });
  putE(LW, 'e7HomoMore');

  /* ── Grammar: count nouns / pronouns / adverbs ── */
  // {n:} noun, {p:} pronoun, {a:} adverb — every noun, pronoun and adverb of the sentence is marked (no my / his … in these sentences)
  const CNT7 = ['{p:She} {a:quickly} packed the {n:books} into the {n:bag}.', '{n:Ravi} and {p:I} went to the {n:market} {a:yesterday}.', '{p:They} sang {a:loudly} at the {n:party}.',
    'The {n:farmer} works {a:hard} in the {n:field} every {n:day}.', '{p:We} {a:always} help {p:him} with the {n:homework}.', 'The old {n:man} walked {a:slowly} to the {n:temple}.',
    '{n:Meena} gave {p:me} a red {n:pen}.', '{p:He} {a:never} tells {n:lies}.', 'The {n:children} played {a:happily} in the {n:garden}.', '{p:You} must speak {a:politely} to the {n:visitors}.',
    'The {n:sun} rises {a:early} in {n:summer}.', '{p:We} got wet in the heavy {n:rain} in {n:Mumbai} {a:today}.', '{n:Grandfather} told {p:us} a {a:very} funny {n:story}.',
    '{p:She} reads the {n:newspaper} {a:carefully} every {n:morning}.', 'The {n:dog} barked {a:loudly} at the {n:postman}.', '{p:I} will meet {p:you} {a:soon}.',
    '{n:Sita}, {n:Gita} and {n:Rina} are good {n:friends}.', '{p:Somebody} knocked at the {n:door} {a:twice}.', 'The {n:peacock} danced {a:gracefully} in the {n:rain}.',
    '{p:They} {a:finally} reached the {n:station}.', '{n:Rohan} kicked the {n:ball} {a:high} into the {n:air}.', '{p:Everyone} clapped {a:loudly} for the {n:singer}.',
    '{p:She} looked at {p:herself} in the {n:mirror}.', 'The {n:teacher} explained the {n:lesson} {a:clearly} to {p:them}.', '{n:Bees} collect {n:nectar} from {n:flowers}.',
    '{p:We} {a:often} visit {n:Grandmother} in {n:Satara}.', '{p:Nobody} came to the {n:meeting} {a:yesterday}.', 'The {n:tortoise} and the {n:hare} ran a {n:race}.'];
  const CNTN = { n: ['nouns', 'a noun names a person, place, animal or thing'], p: ['pronouns', 'a pronoun is used in place of a noun (I, you, he, she, it, we, they, me, him, us, them, somebody …)'], a: ['adverbs', 'an adverb tells how, when, where or how often (slowly, today, never, very)'] };
  defL('e7Count', 'Count the nouns / pronouns / adverbs in a sentence', (R, Lv) => {
    const s = R.pick(CNT7), tags = [...s.matchAll(/\{(\w):(.+?)\}/g)], cls = R.pick(Lv === 1 ? ['n', 'p'] : ['n', 'p', 'a']), got = tags.filter(m => m[1] === cls).map(m => m[2]), n = got.length;
    if (Lv === 1 && !n) return null;
    const plain = s.replace(/\{\w:(.+?)\}/g, '$1');
    return mk(R, { q: `How many ${CNTN[cls][0]} are there in the following sentence?\n${plain}`, a: String(n), w: [n + 1, n - 1, n + 2, n + 3].filter(x => x >= 0).map(String),
      steps: [n ? `${cap(CNTN[cls][0])}: ${got.join(', ')}` : `There is no ${CNTN[cls][0].slice(0, -1)} here.`, `Total = ${n}`, TR(`${CNTN[cls][1]}; go word by word and tick each one`)] });
  });
  putE(LP, 'e7Count');

  /* ── Grammar: verbs — regular / irregular, wrong past pair, subject–verb agreement ── */
  const REGV = [['play', 'played'], ['walk', 'walked'], ['jump', 'jumped'], ['clean', 'cleaned'], ['help', 'helped'], ['cook', 'cooked'], ['open', 'opened'], ['wash', 'washed'], ['laugh', 'laughed'], ['paint', 'painted'],
    ['shout', 'shouted'], ['visit', 'visited'], ['dance', 'danced'], ['smile', 'smiled'], ['carry', 'carried'], ['stop', 'stopped'], ['try', 'tried'], ['plan', 'planned'], ['climb', 'climbed'], ['pull', 'pulled']];
  const IRRV = [['bring', 'brought'], ['teach', 'taught'], ['catch', 'caught'], ['buy', 'bought'], ['think', 'thought'], ['go', 'went'], ['eat', 'ate'], ['write', 'wrote'], ['sing', 'sang'], ['swim', 'swam'],
    ['drink', 'drank'], ['run', 'ran'], ['come', 'came'], ['sleep', 'slept'], ['keep', 'kept'], ['feel', 'felt'], ['give', 'gave'], ['take', 'took'], ['speak', 'spoke'], ['break', 'broke'], ['choose', 'chose'],
    ['fly', 'flew'], ['draw', 'drew'], ['grow', 'grew'], ['know', 'knew'], ['throw', 'threw'], ['sell', 'sold'], ['tell', 'told'], ['find', 'found'], ['fight', 'fought'], ['hold', 'held'], ['leave', 'left'],
    ['lose', 'lost'], ['meet', 'met'], ['ride', 'rode'], ['wear', 'wore'], ['win', 'won'], ['sit', 'sat'], ['stand', 'stood'], ['begin', 'began'], ['cut', 'cut'], ['put', 'put'], ['hit', 'hit']];
  const edOf = b => /e$/.test(b) ? b + 'd' : b + 'ed';
  const AGS = [['My brother', 's'], ['The girls', 'p'], ['He', 's'], ['She', 's'], ['They', 'p'], ['We', 'p'], ['I', 'i'], ['You', 'p'], ['Our teacher', 's'], ['The birds', 'p'], ['Rani and Sumit', 'p'], ['Everyone', 's'], ['The baby', 's'], ['My parents', 'p']];
  const AGP = [['v', 'goes', 'go', 'to school by bus'], ['v', 'plays', 'play', 'football after school'], ['v', 'watches', 'watch', 'cartoons on Sunday'], ['v', 'likes', 'like', 'mangoes'], ['v', 'reads', 'read', 'a story every night'],
    ['v', 'has', 'have', 'a new bicycle'], ['v', 'does', 'do', 'the homework on time'], ['v', 'wants', 'want', 'a glass of water'], ['v', 'studies', 'study', 'for two hours every day'], ['v', 'catches', 'catch', 'the early bus'],
    ['be', '', '', 'very happy today'], ['be', '', '', 'in the garden now'], ['neg', 'like', '', 'cold milk'], ['neg', 'eat', '', 'spicy food'], ['neg', 'know', '', 'the way to the station']];
  const agree = ([sj, t], [k, s, b, o], ok) => {
    if (k === 'be') { const r = { s: 'is', p: 'are', i: 'am' }[t], w = t === 'i' ? 'is' : t === 's' ? 'are' : 'is'; return `${sj} ${ok ? r : w} ${o}.`; }
    if (k === 'neg') { const r = t === 's' ? 'doesn’t' : 'don’t', w = t === 's' ? 'don’t' : 'doesn’t'; return `${sj} ${ok ? r : w} ${s} ${o}.`; }
    const r = t === 's' ? s : b, w = t === 's' ? b : s; return `${sj} ${ok ? r : w} ${o}.`;
  };
  defL('e7Verb', 'Verbs — regular and irregular, wrong past-tense pair, the sentence with the right verb form', (R, Lv) => {
    const form = Lv === 1 ? R.pick(['irr', 'reg']) : Lv === 2 ? R.pick(['irr', 'pair', 'agree']) : R.pick(['pair', 'agree', 'agreeBad']);
    if (form === 'irr' || form === 'reg') { const one = R.pick(form === 'irr' ? IRRV : REGV), three = pickN(R, form === 'irr' ? REGV : IRRV, 3);
      return mk(R, { q: `Which of these is ${form === 'irr' ? 'an irregular' : 'a regular'} verb?`, a: one[0], w: three.map(x => x[0]), steps: [`${one[0]} → ${one[1]}`, three.map(x => `${x[0]} → ${x[1]}`).join(', '), TR('make the past tense: a regular verb just adds -ed / -d (play → played); an irregular verb changes in another way (bring → brought)')] }); }
    if (form === 'pair') { const bad = R.pick(IRRV), ok = [...pickN(R, IRRV.filter(x => x !== bad), 2), R.pick(REGV)];
      return mk(R, { q: 'Which pair of present and past forms is wrong?', a: `${bad[0]} – ${edOf(bad[0])}`, w: ok.map(x => `${x[0]} – ${x[1]}`), steps: [`${bad[0]} → ${bad[1]}, not ${edOf(bad[0])}.`, TR('irregular verbs never take -ed: bring → brought, catch → caught, cut → cut')] }); }
    const subs = pickN(R, AGS, 4), preds = pickN(R, AGP, 4), bad = form === 'agreeBad';
    const a = agree(subs[0], preds[0], !bad), w = subs.slice(1).map((sj, k) => agree(sj, preds[k + 1], bad));
    const fix = bad ? agree(subs[0], preds[0], true) : null;
    return mk(R, { q: bad ? 'Which sentence is NOT correct?' : 'Which sentence is correct?', a, w, steps: [bad ? `Correct form: ${fix}` : `Correct: ${a}`, TR('he / she / it / one person → verb + s, is, has, doesn’t; I → am; we / you / they / two people → no s, are, have, don’t')] });
  });
  putE(LP, 'e7Verb');

  /* ── Grammar: conjunctions ── */
  const CONJF = [['I was very tired, ____ I went to bed early.', 'so', ['because', 'or', 'unless']], ['Neha did not go to school ____ she had a fever.', 'because', ['so', 'or', 'and']],
    ['The shop was open, ____ it had no fresh bread.', 'but', ['so', 'because', 'or']], ['Would you like tea ____ coffee?', 'or', ['but', 'so', 'because']],
    ['Raju ____ his sister go to the same school.', 'and', ['but', 'so', 'because']], ['Wait here ____ I come back.', 'until', ['because', 'but', 'so']],
    ['Hurry up, ____ you will miss the bus.', 'or', ['and', 'because', 'so']], ['She is poor, ____ she is honest.', 'but', ['so', 'because', 'or']],
    ['We cannot play outside ____ the rain stops.', 'until', ['because', 'and', 'so']], ['____ it was late, the children kept playing.', 'Although', ['Because', 'So', 'Or']],
    ['I will call you ____ I reach Pune.', 'when', ['but', 'or', 'so']], ['The soup was very hot, ____ I waited for it to cool.', 'so', ['but', 'or', 'unless']],
    ['You will pass ____ you work hard.', 'if', ['but', 'so', 'or']], ['He is rich, ____ he is not proud.', 'but', ['so', 'because', 'or']],
    ['The baby was crying ____ she was hungry.', 'because', ['so', 'but', 'or']], ['You can write with a pen ____ a pencil.', 'or', ['but', 'so', 'because']],
    ['Anil practised every day, ____ he won the first prize.', 'so', ['but', 'or', 'unless']], ['We went to the beach ____ swam in the sea.', 'and', ['but', 'or', 'because']],
    ['Switch off the fan ____ you leave the room.', 'before', ['because', 'but', 'or']], ['You will not get well ____ you take the medicine.', 'unless', ['and', 'so', 'because']]];
  const CONJK = [['reason', 'because'], ['result', 'so'], ['contrast', 'but'], ['choice', 'or'], ['condition', 'if'], ['time', 'when'], ['addition', 'and']];
  // [first sentence, second (mid-sentence form), joiner that fits]
  const JOIN7 = [['Ravi was ill', 'he did not go to school', 'so'], ['The bag was heavy', 'Meena carried it easily', 'but'], ['The road was wet', 'it had rained at night', 'because'],
    ['It was very cold', 'we lit a fire', 'so'], ['The test was hard', 'Asha got full marks', 'but'], ['The children were happy', 'it was the last day of school', 'because'],
    ['The bus was late', 'we reached school late', 'so'], ['Raju is short', 'he plays basketball very well', 'but'], ['The plants died', 'nobody watered them', 'because'],
    ['The lights went off', 'we lit candles', 'so'], ['The shop was small', 'it had many kinds of toys', 'but'], ['Mother was angry', 'I broke her vase', 'because']];
  defL('e7Conj', 'Conjunctions — fill the blank, what a conjunction shows, join two sentences', (R, Lv) => {
    const form = vt(R, Lv, [1, 2, 3]);
    if (form === 2) { const [k, a] = R.pick(CONJK), w = R.shuffle(CONJK.filter(x => x[0] !== k)).map(x => x[1]);
      return mk(R, { q: `Which conjunction is used to show ${k}?`, a, w, steps: [CONJK.map(([x, y]) => `${y} → ${x}`).join(', '), TR('make a small sentence with each joiner (I stayed home ___ it rained) and see what it tells')] }); }
    if (form === 3) { const [A, b, j] = R.pick(JOIN7), f = { so: `${A}, so ${b}.`, but: `${A}, but ${b}.`, because: `${A} because ${b}.`, or: `${A}, or ${b}.` };
      return mk(R, { q: `Join the two sentences correctly.\n${A}. ${cap(b)}.`, a: f[j], w: Object.keys(f).filter(x => x !== j).map(x => f[x]), steps: [f[j], `‘${j}’ shows ${{ so: 'the result', but: 'a contrast', because: 'the reason' }[j]}.`, TR('ask how the two ideas are linked: cause → because, result → so, surprise / opposite → but')] }); }
    const [s, a, w] = R.pick(CONJF);
    return mk(R, { q: `Fill in the blank with a suitable conjunction.\n${s}`, a, w, steps: [s.replace('____', a), TR('and = adds, but = opposite idea, so = result, because = reason, or = choice, until / when / before = time, if / unless = condition')] });
  });
  putE(LP, 'e7Conj');

  /* ── Grammar: pronouns ── */
  const PCASE = [['I', 'me'], ['we', 'us'], ['he', 'him'], ['she', 'her'], ['they', 'them'], ['who', 'whom']];
  const NPRO = [['the cow', 'it', 1], ['Ravi', 'he'], ['my mother', 'she'], ['the boys', 'they'], ['Sita and I', 'we'], ['the books', 'they'], ['my uncle', 'he'], ['the kitten', 'it', 1], ['Meena and Anu', 'they'],
    ['you and Ravi', 'you'], ['the table', 'it'], ['the girls', 'they'], ['my aunt', 'she'], ['Rahul and I', 'we'], ['the river', 'it'], ['Grandfather', 'he'], ['the queen', 'she'], ['the trees', 'they']];
  const PFILL = [['Our teacher praised ____ for the clean classroom.', 'us', ['we', 'our', 'ours']], ['____ are going to the fair tonight.', 'We', ['Us', 'Our', 'Ours']],
    ['This pen is not mine; it is ____.', 'hers', ['her', 'she', 'herself']], ['Please give ____ the red ball.', 'me', ['I', 'my', 'mine']], ['Ravi hurt ____ while playing.', 'himself', ['him', 'he', 'his']],
    ['The children cleaned the room by ____.', 'themselves', ['them', 'they', 'their']], ['Neha and ____ are best friends.', 'I', ['me', 'my', 'mine']], ['The dog wagged ____ tail.', 'its', ['it’s', 'it', 'their']],
    ['Is this bag ____? It has your name on it.', 'yours', ['your', 'you', 'yourself']], ['Grandmother told ____ a story about a clever fox.', 'them', ['they', 'their', 'theirs']],
    ['____ is at the door? Go and see.', 'Who', ['Whom', 'Whose', 'Which']], ['The new house is ____; we bought it last year.', 'ours', ['our', 'us', 'we']]];
  const PALL = ['he', 'she', 'it', 'they', 'we', 'you'];
  defL('e7Pron', 'Pronouns — wrong subject–object pair, noun–pronoun pair, the right pronoun in a sentence', (R, Lv) => {
    const form = vt(R, Lv, [1, 2, 3]);
    if (form === 2) { const ok = pickN(R, PCASE, 3), rest = PCASE.filter(x => !ok.includes(x)), [s0] = R.pick(rest), o = R.pick(PCASE.filter(x => x[0] !== s0 && x[1] !== 'whom').map(x => x[1]));
      return mk(R, { q: 'Which pair of subject and object pronouns is wrong?', a: `${s0} – ${o}`, w: ok.map(p => `${p[0]} – ${p[1]}`), steps: [`${s0} → ${PCASE.find(x => x[0] === s0)[1]}, not ${o}.`, TR('try “___ saw the bird. The bird saw ___.” — I / me, we / us, he / him, she / her, they / them')] }); }
    if (form === 3) { const ok = pickN(R, NPRO, 4), [n, p, animal] = ok[0], wp = R.pick(PALL.filter(x => x !== p && (!animal || !['he', 'she'].includes(x)) && !(n.includes(' and ') && x === 'they' && p !== 'they')));
      return mk(R, { q: 'Which noun–pronoun pair is wrong?', a: `${n} – ${wp}`, w: ok.slice(1).map(x => `${x[0]} – ${x[1]}`), steps: [`${n} → ${p}, not ${wp}.`, TR('one man → he, one woman → she, one thing or animal → it, many → they; “… and I” → we')] }); }
    const [s, a, w] = R.pick(PFILL);
    return mk(R, { q: `Fill in the blank with the correct pronoun.\n${s}`, a, w, steps: [s.replace('____', a), TR('doer → I, we, he; after a verb or preposition → me, us, him; owner without a noun → mine, ours, hers; the same person → himself')] });
  });
  putE(LP, 'e7Pron');

  /* ── Grammar: adverbs ── */
  const ADVP = [['easy', 'easily'], ['happy', 'happily'], ['heavy', 'heavily'], ['angry', 'angrily'], ['busy', 'busily'], ['lazy', 'lazily'], ['gentle', 'gently'], ['simple', 'simply'], ['terrible', 'terribly'],
    ['comfortable', 'comfortably'], ['true', 'truly'], ['quick', 'quickly'], ['slow', 'slowly'], ['careful', 'carefully'], ['dangerous', 'dangerously'], ['beautiful', 'beautifully'], ['loud', 'loudly'],
    ['soft', 'softly'], ['brave', 'bravely'], ['polite', 'politely'], ['honest', 'honestly'], ['fast', 'fast'], ['good', 'well'], ['sad', 'sadly'], ['proud', 'proudly'], ['wise', 'wisely'], ['silent', 'silently']];
  const advWrong = ([j, a]) => { const y = /y$/.test(j), e = /e$/.test(j);
    return [j + 'ly', j, j === 'fast' ? 'fastily' : y ? j.slice(0, -1) + 'ier' : e ? j + 'r' : j + 'er', y ? j.slice(0, -1) + 'iness' : j + 'ness', j + 'lly'].filter((x, k, arr) => x !== a && arr.indexOf(x) === k); };
  const ADVS = [['The tortoise moved slowly across the road.', 'slowly', ['tortoise', 'moved', 'road']], ['Priya answered the question correctly.', 'correctly', ['Priya', 'answered', 'question']],
    ['The baby smiled sweetly at her mother.', 'sweetly', ['baby', 'smiled', 'mother']], ['Our team played well in the final match.', 'well', ['team', 'played', 'final']],
    ['The guests will arrive tomorrow.', 'tomorrow', ['guests', 'will', 'arrive']], ['The old lady climbed the stairs carefully.', 'carefully', ['old', 'climbed', 'stairs']],
    ['The bus stopped suddenly near the bridge.', 'suddenly', ['bus', 'stopped', 'bridge']], ['Rohit kept the toys neatly in the box.', 'neatly', ['kept', 'toys', 'box']],
    ['The children sat quietly in the hall.', 'quietly', ['children', 'sat', 'hall']], ['Mohan reached the station early.', 'early', ['Mohan', 'reached', 'station']],
    ['The dancer moved gracefully on the stage.', 'gracefully', ['dancer', 'moved', 'stage']], ['The postman comes daily to our street.', 'daily', ['postman', 'comes', 'street']]];
  defL('e7Adv', 'Adverbs — adverb form of an adjective, pick the adverb, analogy (heavy : heavily)', (R, Lv) => {
    const form = vt(R, Lv, [1, 2, 3]);
    if (form === 2) { const [s, a, w] = R.pick(ADVS);
      return mk(R, { q: `Which word is an adverb in this sentence?\n${s}`, a, w, steps: [`‘${a}’ tells how / when / how often the action happens.`, TR('ask “how? when? where?” about the verb — the word that answers is the adverb')] }); }
    const p = R.pick(ADVP);
    if (form === 3) { const q = R.pick(ADVP.filter(x => x !== p && x[0] !== x[1] && x[0] !== 'good'));
      return mk(R, { q: `Complete the analogy.\n${q[0]} : ${q[1]} :: ${p[0]} : ?`, a: p[1], w: advWrong(p), steps: [`${q[0]} → ${q[1]} (adjective → adverb)`, `${p[0]} → ${p[1]}`, TR('-y → -ily, -le → -ly, true → truly; fast stays fast and good becomes well')] }); }
    return mk(R, { q: `Which is the adverb form of ‘${p[0]}’?`, a: p[1], w: advWrong(p), steps: [`${p[0]} → ${p[1]}`, TR('-y → -ily (easy → easily), -le → -ly (gentle → gently), true → truly; fast stays fast; good → well')] });
  });
  putE(LP, 'e7Adv');

  /* ── Grammar: interjections ── */
  const IFEEL = { joy: ['Hurrah', 1], surprise: ['Wow', 1], praise: ['Bravo', 1], relief: ['Phew', 1], sorrow: ['Alas', 0], pain: ['Ouch', 0], disgust: ['Ugh', 0], mistake: ['Oops', 0] };
  const ISENT = [['joy', 'We have won the match!'], ['joy', 'Tomorrow is a holiday!'], ['joy', 'I passed the exam with good marks!'], ['surprise', 'What a huge elephant!'], ['surprise', 'You painted this all by yourself!'],
    ['praise', 'You sang very well!'], ['praise', 'What a fine catch, Sachin!'], ['relief', 'The bus has not left yet.'], ['relief', 'The exams are over at last.'], ['sorrow', 'Our old dog died last night.'],
    ['sorrow', 'The poor bird has broken its wing.'], ['pain', 'I have cut my finger.'], ['pain', 'The hot pan burnt my hand.'], ['disgust', 'This milk smells bad.'], ['disgust', 'The drain is full of dirt.'],
    ['mistake', 'I have spilled the water.'], ['mistake', 'I dropped the plate by mistake.']];
  defL('e7Interj', 'Interjections — the right word for a feeling, the feeling shown, the sentence with the right interjection', (R, Lv) => {
    const form = vt(R, Lv, [1, 2, 3]), [f, s] = R.pick(ISENT), [word, pos] = IFEEL[f], far = Object.keys(IFEEL).filter(k => IFEEL[k][1] !== pos);
    if (form === 2) return mk(R, { q: `Which feeling does the interjection ‘${word}!’ show?`, a: f, w: R.shuffle(Object.keys(IFEEL).filter(k => k !== f)), steps: [`${word}! → ${f}`, `${word}! ${s}`, TR('Hurrah = joy, Wow = surprise, Bravo = praise, Phew = relief, Alas = sorrow, Ouch = pain, Ugh = disgust, Oops = a small mistake')] });
    if (form === 3) { const w = pickN(R, ISENT.filter(x => IFEEL[x[0]][1] === pos && x[0] !== f), 3).map(([, s2], k) => `${IFEEL[R.pick(far)][0]}! ${s2}`);
      return mk(R, { q: 'In which sentence is the interjection used correctly?', a: `${word}! ${s}`, w, steps: [`${word}! shows ${f}: ${word}! ${s}`, TR('read the sentence first and feel it — happy, sad, hurt, surprised? — then check the word in front')] }); }
    return mk(R, { q: `Choose the correct interjection.\n____! ${s}`, a: word, w: R.shuffle(far).map(k => IFEEL[k][0]), steps: [`${word}! ${s} (${f})`, TR('find the feeling in the sentence, then the word for that feeling')] });
  });
  putE(LP, 'e7Interj');

  /* ── Grammar: prepositions — fill, picture, where it goes ── */
  const PREP7 = [['My grandparents live ____ a small village.', 'in', ['on', 'at', 'of']], ['Look ____ the blackboard, children.', 'at', ['in', 'on', 'by']], ['The ball rolled ____ the two chairs.', 'between', ['among', 'above', 'into']],
    ['The mangoes were shared ____ the five friends.', 'among', ['between', 'beside', 'across']], ['She has been ill ____ Monday.', 'since', ['for', 'at', 'in']], ['We have lived here ____ ten years.', 'for', ['since', 'from', 'at']],
    ['The train will arrive ____ 6 o’clock.', 'at', ['on', 'in', 'since']], ['My birthday is ____ 5 June.', 'on', ['in', 'at', 'since']], ['We go to the hills ____ May.', 'in', ['on', 'at', 'since']],
    ['He jumped ____ the river to save the child.', 'into', ['at', 'of', 'off']], ['We walked ____ the bank of the river.', 'along', ['into', 'under', 'of']], ['The boys swam ____ the river to the other bank.', 'across', ['along', 'under', 'into']],
    ['I am fond ____ music.', 'of', ['with', 'at', 'in']], ['She is good ____ drawing.', 'at', ['on', 'of', 'with']], ['Rina is afraid ____ dogs.', 'of', ['from', 'with', 'at']],
    ['He is interested ____ science.', 'in', ['on', 'at', 'of']], ['Cut the cake ____ a knife.', 'with', ['by', 'from', 'of']], ['This story was written ____ my sister.', 'by', ['with', 'from', 'of']],
    ['Divide the sweets ____ the two children.', 'between', ['among', 'into', 'across']], ['Please wait ____ the gate.', 'at', ['in', 'on', 'of']]];
  const PINS = [['The cat is sleeping under the table.', 'under'], ['The children are playing in the garden.', 'in'], ['Please put the milk into the fridge.', 'into'], ['My school is near the post office.', 'near'],
    ['She is waiting for her friend.', 'for'], ['The bird flew over the house.', 'over'], ['The boy fell off his bicycle.', 'off'], ['We sat under a big tree.', 'under'], ['The thief ran away from the police.', 'from'],
    ['Mother is cooking in the kitchen.', 'in'], ['They walked across the bridge.', 'across'], ['The clock hangs on the wall.', 'on'], ['The cow is standing behind the cart.', 'behind']];
  function prepFig(scene, pos) {
    const bx = (x, y) => `<rect x="${x}" y="${y}" width="50" height="40" fill="#e8c48a" stroke="#333"/>`, ball = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="13" fill="#e53935" stroke="#333"/>`;
    let s = '<line x1="10" y1="170" x2="290" y2="170" stroke="#333" stroke-width="2"/>';
    if (scene === 'table') { s += '<rect x="70" y="96" width="140" height="10" fill="#8d6e63" stroke="#333"/><rect x="80" y="106" width="8" height="64" fill="#8d6e63"/><rect x="192" y="106" width="8" height="64" fill="#8d6e63"/>';
      s += ball(...{ on: [140, 83], under: [140, 157], beside: [245, 157] }[pos]); }
    else if (scene === 'basket') s += ball(150, 140) + '<path d="M105 118 L195 118 L182 170 L118 170 Z" fill="none" stroke="#6d4c41" stroke-width="4"/><path d="M105 118 Q150 60 195 118" fill="none" stroke="#6d4c41" stroke-width="3"/>';
    else s += bx(60, 130) + bx(190, 130) + ball(150, 157);
    return `<svg class="qfig" viewBox="0 0 300 180" width="300" height="180" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  }
  defL('e7Prep', 'Prepositions — fill the blank, where the ball is (picture), where the preposition goes', (R, Lv) => {
    const form = vt(R, Lv, [1, 2, 3]);
    if (form === 1 && R.r() < 0.5) { const sc = R.pick(['table', 'table', 'basket', 'boxes']), pos = sc === 'table' ? R.pick(['on', 'under', 'beside']) : sc === 'basket' ? 'in' : 'between';
      const opts = { table: ['on the table', 'under the table', 'beside the table', 'in the table'], basket: ['in the basket', 'on the basket', 'under the basket', 'beside the basket'], boxes: ['between the boxes', 'among the boxes', 'under the boxes', 'on the boxes'] }[sc];
      const a = opts.find(x => x.startsWith(pos + ' '));
      return mk(R, { fig: prepFig(sc, pos), q: 'Look at the picture. Where is the ball?', a, w: opts.filter(x => x !== a), steps: [`The ball is ${a}.`, TR(pos === 'between' ? 'between = in the middle of two; among = in the middle of three or more' : 'on = touching the top, under = below, beside = next to, in = inside')] }); }
    if (form === 3) { const [s, p] = R.pick(PINS), words = s.replace(/\.$/, '').split(' '), at = words.indexOf(p), rest = words.filter((_, k) => k !== at);
      const gaps = R.shuffle([...Array(rest.length - 1).keys()].map(k => k + 1).filter(k => k !== at)).slice(0, 3).concat(at).sort((x, y) => x - y), L = ['P', 'Q', 'R', 'S'];
      const shown = rest.map((w, k) => (gaps.includes(k) ? `(${L[gaps.indexOf(k)]}) ` : '') + w).join(' ') + '.';
      return mk(R, { q: `Where should the word ‘${p}’ be put to make a meaningful sentence?\n${shown}`, a: `(${L[gaps.indexOf(at)]})`, w: L.filter((_, k) => gaps[k] !== at).map(x => `(${x})`), steps: [s, TR('a preposition comes just before the noun it is about (under the table, in the garden) — try it at each letter and read aloud')] }); }
    const [s, a, w] = R.pick(PREP7);
    return mk(R, { q: `Fill in the blank with the correct preposition.\n${s}`, a, w, steps: [s.replace('____', a), TR('time: at 6 o’clock, on Monday / 5 June, in May; since + a point of time, for + a length of time; between two, among many')] });
  });
  putE(LP, 'e7Prep');

  /* ── Grammar: odd one out by part of speech ── */
  const POSL = { noun: ['honesty', 'river', 'teacher', 'village', 'courage', 'mountain', 'library', 'happiness'], pronoun: ['they', 'them', 'we', 'himself', 'someone', 'whom', 'ours', 'everybody'],
    adjective: ['tall', 'beautiful', 'lazy', 'clever', 'brave', 'huge', 'careful', 'honest'], verb: ['write', 'bring', 'speak', 'choose', 'forget', 'borrow', 'think', 'arrive'],
    adverb: ['quickly', 'slowly', 'loudly', 'happily', 'carefully', 'often', 'never', 'soon'], preposition: ['among', 'into', 'towards', 'between', 'during', 'beneath', 'upon', 'from'],
    conjunction: ['because', 'although', 'unless', 'and', 'but', 'whereas', 'or', 'if'], 'modal auxiliary': ['can', 'must', 'should', 'might', 'would', 'may', 'ought to', 'could'] };
  defL('e7PosOdd', 'Parts of speech — odd one out, which word is a preposition / conjunction / modal …', (R, Lv) => {
    const ks = Object.keys(POSL), A = R.pick(Lv === 1 ? ks.slice(0, 5) : ks), B = R.pick(ks.filter(k => k !== A));
    if (vt(R, Lv, [1, 2]) === 2) { const a = R.pick(POSL[A]), w = R.shuffle(ks.filter(k => k !== A)).slice(0, 3).map(k => R.pick(POSL[k]));
      return mk(R, { q: `Which of these words is ${an(A)}?`, a, w, steps: [`${a} → ${A}`, TR('try the word in a frame: noun “the ___”, verb “to ___”, adjective “a ___ boy”, adverb “runs ___”, preposition “___ the box”, conjunction joins two sentences')] }); }
    const three = pickN(R, POSL[A], 3), odd = R.pick(POSL[B]);
    return mk(R, { q: 'Pick out the odd one out.', a: odd, w: three, steps: [`${three.join(', ')} are ${A === 'modal auxiliary' ? 'modal auxiliaries' : A + 's'}.`, `‘${odd}’ is ${an(B)}.`, TR('name the part of speech of every word first; three will match, one will not')] });
  });
  putE(LP, 'e7PosOdd');

  /* ── Grammar: sentence patterns ── */
  const PAT = [['Subject + Verb', ['Birds fly.', 'The baby is sleeping.', 'The sun shines.', 'Dogs bark.', 'The guests have arrived.', 'The bell rang.', 'Flowers bloom.']],
    ['Subject + Verb + Object', ['Rani plays the guitar.', 'My father reads the newspaper.', 'The cat caught a mouse.', 'Children love sweets.', 'Amit is painting a picture.', 'We planted a tree.']],
    ['Subject + Verb + Indirect object + Direct object', ['Mother gave me a pen.', 'The teacher told us a story.', 'Ravi sent his friend a letter.', 'Grandma bought Neha a doll.', 'He showed me his new bicycle.']],
    ['Subject + Verb + Complement', ['The sky is blue.', 'My uncle is a doctor.', 'The soup tastes good.', 'She looks happy.', 'These mangoes are sweet.', 'Rohan became the captain.']],
    ['Verb + Object (an order or a request)', ['Close the door.', 'Bring your notebook.', 'Water the plants.', 'Switch off the fan.', 'Wash your hands.']],
    ['How + adjective + Subject + Verb!', ['How tall the tree is!', 'How beautiful the garden looks!', 'How sweet this mango is!', 'How kind you are!']],
    ['What + a / an + adjective + noun + Subject + Verb!', ['What a lovely garden it is!', 'What a clever boy he is!', 'What an interesting story it was!', 'What a big elephant it is!']]];
  defL('e7Pattern', 'Sentence patterns — which pattern a sentence follows, the sentence for a pattern', (R, Lv) => {
    const i = R.ri(0, PAT.length - 1), [p, ss] = PAT[i], s = R.pick(ss), oth = R.shuffle(PAT.filter((_, j) => j !== i));
    if (vt(R, Lv, [1, 2]) === 2) return mk(R, { q: `Which sentence follows this pattern?\n${p}`, a: s, w: oth.map(x => R.pick(x[1])), steps: [`${s} → ${p}`, TR('find the verb first; then ask “who?” before it (subject) and “what / whom?” after it (object)')] });
    return mk(R, { q: `Which pattern does this sentence follow?\n${s}`, a: p, w: oth.map(x => x[0]), steps: [`${s} → ${p}`, TR('find the verb first; then ask “who?” before it (subject) and “what / whom?” after it (object); is / looks / became + a describing word = complement')] });
  });
  putE(LP, 'e7Pattern');

  /* ── Grammar: the wrongly used word ── */
  // [sentence with one mistake, wrong word, right word, [words that are fine], [other wrong replacements], rule]
  const ERR7 = [['He could found his lost pen under the bed.', 'found', 'find', ['lost', 'pen', 'bed'], ['finds', 'founded', 'finding'], 'after could / can / will / must → the base form of the verb'],
    ['She doesn’t plays the piano.', 'plays', 'play', ['She', 'the', 'piano'], ['played', 'playing', 'plaies'], 'after does / doesn’t / did → the base form'],
    ['My brother go to school by bus.', 'go', 'goes', ['brother', 'school', 'bus'], ['going', 'gone', 'goed'], 'he / she / one person → verb + s / es'],
    ['The children is playing in the park.', 'is', 'are', ['children', 'playing', 'park'], ['am', 'be', 'was'], 'many people → are'],
    ['I has a new bicycle.', 'has', 'have', ['I', 'new', 'bicycle'], ['is', 'having', 'haves'], 'I → have'],
    ['We was very happy yesterday.', 'was', 'were', ['We', 'happy', 'yesterday'], ['is', 'are', 'be'], 'we / you / they → were'],
    ['Rina did not went to the market.', 'went', 'go', ['Rina', 'not', 'market'], ['goes', 'gone', 'going'], 'after did / did not → the base form'],
    ['They have finish their work.', 'finish', 'finished', ['They', 'their', 'work'], ['finishes', 'finishing', 'finishs'], 'has / have → the past participle (V3)'],
    ['The sun rise in the east.', 'rise', 'rises', ['sun', 'east', 'the'], ['rose', 'risen', 'rising'], 'a fact about one thing → verb + s'],
    ['There are many sheeps in the field.', 'sheeps', 'sheep', ['There', 'many', 'field'], ['sheepes', 'sheepies', 'shep'], 'sheep stays the same in the plural'],
    ['He drinks a glass of milks every day.', 'milks', 'milk', ['drinks', 'glass', 'day'], ['milkes', 'milkies', 'milking'], 'milk is not counted, so it takes no -s'],
    ['Mohan and Sohan is good friends.', 'is', 'are', ['Mohan', 'Sohan', 'friends'], ['am', 'was', 'be'], 'two people → are'],
    ['The teacher gave we a test.', 'we', 'us', ['teacher', 'gave', 'test'], ['our', 'ours', 'ourselves'], 'after a verb → me, us, him, her, them'],
    ['She has wrote a letter to her aunt.', 'wrote', 'written', ['She', 'letter', 'aunt'], ['write', 'writes', 'writing'], 'has / have + V3 (written)'],
    ['We will goes to the fair tomorrow.', 'goes', 'go', ['We', 'fair', 'tomorrow'], ['went', 'gone', 'going'], 'after will → the base form'],
    ['The bird are flying in the sky.', 'are', 'is', ['bird', 'flying', 'sky'], ['am', 'be', 'were'], 'one bird → is'],
    ['I seen a rainbow yesterday.', 'seen', 'saw', ['I', 'rainbow', 'yesterday'], ['see', 'seeing', 'sees'], 'without has / have / had, use the past form (saw)'],
    ['Does Ravi likes ripe mangoes?', 'likes', 'like', ['Ravi', 'ripe', 'mangoes'], ['liked', 'liking', 'likeing'], 'after does → the base form'],
    ['A cow give us milk.', 'give', 'gives', ['cow', 'us', 'milk'], ['given', 'giving', 'gave'], 'one cow → gives'],
    ['Can you helps me with this box?', 'helps', 'help', ['you', 'me', 'box'], ['helped', 'helping', 'helpes'], 'after can → the base form'],
    ['There is ten pencils in my box.', 'is', 'are', ['ten', 'pencils', 'box'], ['am', 'be', 'was'], 'many pencils → are'],
    ['The leafs of the tree are green.', 'leafs', 'leaves', ['tree', 'are', 'green'], ['leafes', 'leavs', 'leafies'], 'leaf → leaves'],
    ['My sister sing very sweetly.', 'sing', 'sings', ['sister', 'very', 'sweetly'], ['sang', 'sung', 'singed'], 'one person → sings'],
    ['They was playing cricket when it started to rain.', 'was', 'were', ['They', 'cricket', 'rain'], ['is', 'are', 'be'], 'they → were'],
    ['An umbrella are kept near the door.', 'are', 'is', ['umbrella', 'kept', 'door'], ['am', 'be', 'were'], 'one umbrella → is']];
  defL('e7Error', 'Error spotting — the wrongly used word and its correct form', (R, Lv) => {
    const [s, w, r, ok, alt, rule] = R.pick(ERR7);
    if (vt(R, Lv, [1, 2]) === 2) return mk(R, { q: `The word ‘${w}’ is wrongly used in this sentence. Which word should replace it?\n${s}`, a: r, w: alt, steps: [`${w} → ${r} (${rule})`, s.replace(new RegExp(`\\b${w}\\b`), r), TR('look at the word just before the verb (does, will, has, I, they) — it decides the form')] });
    return mk(R, { q: `Which word is wrongly used in this sentence?\n${s}`, a: w, w: ok, steps: [`‘${w}’ should be ‘${r}’: ${rule}.`, s.replace(new RegExp(`\\b${w}\\b`), r), TR('check the subject and the helping verb first — most mistakes are in the verb right after them')] });
  });
  putE(LP, 'e7Error');

  /* ── Grammar: punctuation — count the marks in a conversation, the two marks a sentence needs ── */
  const DLG7 = [['Asha: Where are you going, Ravi?', 'Ravi: I’m going to the library.', 'Asha: Can I come with you?', 'Ravi: Yes, of course! Let’s go.'],
    ['Meena: Oh no! I’ve lost my pen.', 'Anil: Don’t worry, Meena. Take mine.', 'Meena: Thank you, Anil! You’re very kind.', 'Anil: It’s nothing.'],
    ['Grandpa: Who’s at the door?', 'Sita: It’s the postman, Grandpa.', 'Grandpa: Did he bring a letter?', 'Sita: Yes, he brought two letters and a parcel.'],
    ['Teacher: Open your books, please.', 'Rohan: Sir, may I drink some water?', 'Teacher: Yes, you may. Come back quickly.', 'Rohan: Thank you, sir.'],
    ['Sameer: Did you finish your homework?', 'Priya: No, I didn’t. It’s very long!', 'Sameer: Shall we do it together?', 'Priya: What a good idea! Let’s start now.'],
    ['Mother: Raju, it’s time for school.', 'Raju: Five more minutes, Mother!', 'Mother: You’ll miss the bus. Hurry up!', 'Raju: Okay, okay. I’m getting up.']];
  const MK = [['?', 'question marks'], ['’', 'apostrophes (’)'], [',', 'commas'], ['.', 'full stops'], ['!', 'exclamation marks']];
  const PM2 = [['Ravi are you coming with us', 'Ravi, are you coming with us?', ['comma', 'question mark']], ['Hurrah We have won the cup', 'Hurrah! We have won the cup.', ['exclamation mark', 'full stop']],
    ['This is Meenas bag', 'This is Meena’s bag.', ['apostrophe', 'full stop']], ['We need milk bread and eggs', 'We need milk, bread and eggs.', ['comma', 'full stop']],
    ['Whose pencil is this Sunil', 'Whose pencil is this, Sunil?', ['comma', 'question mark']], ['Isnt it a lovely day', 'Isn’t it a lovely day?', ['apostrophe', 'question mark']],
    ['Anu can you help me', 'Anu, can you help me?', ['comma', 'question mark']], ['My sisters name is Rina', 'My sister’s name is Rina.', ['apostrophe', 'full stop']],
    ['I bought pens pencils and erasers', 'I bought pens, pencils and erasers.', ['comma', 'full stop']], ['Its raining heavily', 'It’s raining heavily.', ['apostrophe', 'full stop']],
    ['Didnt you hear the bell', 'Didn’t you hear the bell?', ['apostrophe', 'question mark']], ['Ouch The pan is very hot', 'Ouch! The pan is very hot.', ['exclamation mark', 'full stop']]];
  const MARKS = ['comma', 'full stop', 'question mark', 'exclamation mark', 'apostrophe'];
  defL('e7PunctMore', 'Punctuation — count the marks in a conversation, the two marks a sentence needs', (R, Lv) => {
    if (vt(R, Lv, [1, 2]) === 2) { const [u, c, need] = R.pick(PM2), f = p => `${p[0]} and ${p[1]}`, pairs = [];
      MARKS.forEach((x, i) => MARKS.slice(i + 1).forEach(y => { if (!(need.includes(x) && need.includes(y))) pairs.push([x, y]); }));
      return mk(R, { q: `Which two punctuation marks does this sentence need?\n${u}`, a: f(need), w: R.shuffle(pairs).map(f), steps: [c, TR('a name you speak to takes a comma; a question ends with ?; strong feeling takes !; a missing letter or an owner (Meena’s) takes an apostrophe')] }); }
    const d = R.pick(DLG7), txt = d.join('\n'), body = d.map(l => l.replace(/^[^:]+: /, '')).join(' '), counts = MK.map(([ch]) => body.split(ch).length - 1);
    const k = R.pick(MK.map((_, i) => i).filter(i => counts[i] > 0)), n = counts[k];
    return mk(R, { q: `How many ${MK[k][1]} are there in this conversation? (Do not count the colons after the names.)\n${txt}`, a: String(n), w: [n + 1, n - 1, n + 2, n - 2].filter(x => x >= 0).map(String),
      steps: [`${MK[k][1]}: ${d.map(l => l.replace(/^[^:]+: /, '').split(MK[k][0]).length - 1).join(' + ')} = ${n}`, TR('go line by line and write the count for each line, then add — do not count by looking at the whole block')] });
  });
  putE(LP, 'e7PunctMore');

  /* ── Tenses, voice, speech: what a modal shows, analogy, odd one out, phrase → modal ── */
  const MODU = [['My little sister ‘can’ swim very well.', 'can', 'ability'], ['Rohan ‘can’ speak three languages.', 'can', 'ability'], ['‘May’ I borrow your eraser?', 'May', 'permission'],
    ['You ‘may’ go home now; the work is over.', 'may', 'permission'], ['Take an umbrella; it ‘may’ rain this evening.', 'may', 'possibility'], ['The guests ‘might’ come late tonight.', 'might', 'possibility'],
    ['You ‘must’ wear a helmet while riding a bike.', 'must', 'compulsion'], ['All students ‘must’ wear the school uniform.', 'must', 'compulsion'], ['You ‘should’ drink plenty of water in summer.', 'should', 'advice'],
    ['You look tired; you ‘should’ rest for a while.', 'should', 'advice'], ['When I was a child, I ‘used to’ play marbles.', 'used to', 'past habit'], ['Grandfather ‘used to’ walk five kilometres every day.', 'used to', 'past habit'],
    ['‘Would’ you please close the window?', 'Would', 'polite request'], ['‘Could’ you please pass the salt?', 'Could', 'polite request'], ['At the age of five, Meena ‘could’ read English.', 'could', 'past ability'],
    ['Last year I ‘could’ not ride a bicycle, but now I can.', 'could', 'past ability'], ['We ‘will’ visit our aunt next Sunday.', 'will', 'future'], ['The train ‘will’ leave at 7 p.m.', 'will', 'future'],
    ['We ‘ought to’ respect our elders.', 'ought to', 'moral duty']];
  const MODM = ['ability', 'permission', 'possibility', 'compulsion', 'advice', 'past habit', 'polite request', 'past ability', 'future', 'moral duty'];
  const MODX = [['compulsion', 'moral duty', 'advice'], ['permission', 'polite request'], ['possibility', 'future'], ['ability', 'past ability']];   // too close to be wrong options for each other
  const modFar = m => MODM.filter(x => x !== m && !MODX.some(g => g.includes(m) && g.includes(x)));
  const MODA = [['will', 'future'], ['can', 'ability'], ['used to', 'past habit'], ['should', 'advice'], ['must', 'compulsion']];
  const MODR = [['Sita ‘is able to’ play the flute.', 'can', ['must', 'should', 'used to']], ['You ‘are allowed to’ use a calculator in this test.', 'may', ['must', 'will', 'used to']],
    ['Riders ‘have to’ wear helmets.', 'must', ['may', 'can', 'would']], ['Ten years ago he ‘was able to’ run very fast.', 'could', ['should', 'must', 'will']],
    ['You ‘had better’ see a doctor about that cough.', 'should', ['can', 'may', 'used to']], ['My brother ‘is able to’ solve hard puzzles.', 'can', ['must', 'should', 'used to']],
    ['We ‘are going to’ visit Goa next month.', 'will', ['can', 'must', 'used to']]];
  const MODS = ['can', 'could', 'may', 'might', 'must', 'shall', 'should', 'will', 'would'], PRIM = ['is', 'are', 'was', 'were', 'has', 'have', 'had', 'do', 'does', 'did', 'am'];
  defL('e7ModalUse', 'Modals — what the modal shows, analogy, modal or not, a modal for the words in quotes', (R, Lv) => {
    const form = Lv === 1 ? R.pick(['mean', 'odd']) : Lv === 2 ? R.pick(['mean', 'repl', 'odd']) : R.pick(['mean', 'ana', 'repl']);
    if (form === 'ana') { const [g, ask] = pickN(R, MODA, 2);
      return mk(R, { q: `Complete the analogy.\n${cap(g[0])} : ${g[1]} :: ${cap(ask[0])} : ?`, a: ask[1], w: R.shuffle(modFar(ask[1]).filter(x => !(ask[0] === 'can' && x === 'permission'))), steps: [`${g[0]} → ${g[1]}`, `${ask[0]} → ${ask[1]}`, TR('can = ability, will = future, should = advice, must = compulsion, used to = past habit')] }); }
    if (form === 'odd') { const notM = R.r() < 0.6;
      if (notM) { const a = R.pick(PRIM), w = pickN(R, MODS, 3); return mk(R, { q: 'Which word is NOT a modal auxiliary?', a, w, steps: [`${w.join(', ')} are modals.`, `‘${a}’ is a primary helping verb (be / have / do).`, TR('modals never change: no -s, no -ed, no -ing (can, may, must …); be, have and do change their form (is / was, has / had, do / did)')] }); }
      const a = R.pick(MODS), w = pickN(R, PRIM, 3); return mk(R, { q: 'Which word is a modal auxiliary?', a, w, steps: [`‘${a}’ is a modal; ${w.join(', ')} are forms of be / have / do.`, TR('modals never change: no -s, no -ed, no -ing (can, may, must …)')] }); }
    if (form === 'repl') { const [s, a, w] = R.pick(MODR), ph = s.match(/‘(.+?)’/)[1];
      return mk(R, { q: `Which modal can take the place of the words in quotes?\n${s}`, a, w, steps: [`‘${ph}’ = ${a}`, TR('is able to → can, was able to → could, are allowed to → may, have to → must, had better → should, are going to → will')] }); }
    const [s, m, mean] = R.pick(MODU);
    return mk(R, { q: `What does the modal in quotes show in this sentence?\n${s}`, a: mean, w: R.shuffle(modFar(mean)), steps: [`‘${m}’ here → ${mean}.`, TR('read the whole sentence: “May I …?” asks permission, “it may …” is possibility; “could” about the past is past ability, “Could you please …?” is a polite request')] });
  });
  putE(LT, 'e7ModalUse');

  /* ── Tenses: the correct / incorrect sentence, tense pattern, past – present – future ── */
  const TPAT = ['S + V1 (s / es)', 'S + am / is / are + V-ing', 'S + has / have + V3', 'S + has / have been + V-ing', 'S + V2', 'S + was / were + V-ing', 'S + had + V3', 'S + had been + V-ing',
    'S + will / shall + V1', 'S + will / shall be + V-ing', 'S + will / shall have + V3', 'S + will / shall have been + V-ing'];
  const tWrong = ([b, s, pa, pp, ing], st) => { const be = { s: 'is', p: 'are', i: 'am' }[st], hv = st === 's' ? 'has' : 'have';
    return [pa !== pp ? `${hv} ${pa}` : null, `${be} ${b}`, `will ${s}`, `did ${pa}`, `${hv} ${b}`, `${st === 's' ? 'are' : 'is'} ${ing}`, `will ${pa}`, st === 's' ? b : s, `had ${b}`].filter(Boolean); };
  defL('e7TenseMore', 'Tenses — the correct / incorrect sentence, the tense pattern, past – present – future', (R, Lv) => {
    const form = Lv === 1 ? R.pick(['ok', 'line']) : Lv === 2 ? R.pick(['ok', 'pat', 'line']) : R.pick(['ok', 'bad', 'pat', 'line']);
    const v = R.pick(VB), [sj, st] = R.pick(SB), i = Lv === 1 ? R.pick([0, 1, 4, 8]) : Lv === 2 ? R.pick([0, 1, 2, 4, 5, 8]) : R.ri(0, 11), S = f => `${sj} ${f} ${v[5]}.`;
    if (form === 'pat') { const f = vform(v, st, i);
      return mk(R, { q: `Which pattern does this sentence follow?\n${S(f)}`, a: TPAT[i], w: R.shuffle(tnear(i)).map(k => TPAT[k]), steps: [`${S(f)} → ${TN[i]} tense`, `${TN[i]}: ${TPAT[i]}`, TR('look at the helping verbs: has / have → perfect, be + -ing → continuous, had → past perfect, will → future')] }); }
    if (form === 'line') { const k = R.ri(0, 2), forms = [vform(v, st, 4), vform(v, st, 0), vform(v, st, 8)], lab = ['Yesterday', 'Every day', 'Tomorrow'];
      const txt = lab.map((l, j) => `${l} ${sj === 'I' ? 'I' : sj.replace(/^(The|My|He|She|They|We)\b/, x => x.toLowerCase())} ${j === k ? '________' : forms[j]} ${v[5]}.`).join('\n');
      const a = forms[k], agw = st === 's' ? v[0] : v[1];   // only forms that cannot fit the time word
      const w = (k === 0 ? [v[0], v[1], v[4], `will ${v[1]}`, `did ${v[2]}`] : k === 1 ? [agw, v[4], `will ${v[1]}`, `did ${v[2]}`] : [`will ${v[1]}`, `will ${v[2]}`, v[4], `will ${v[4]}`]).filter(x => x !== a);
      return mk(R, { q: `Fill in the blank with the correct form of the verb.\n${txt}`, a, w: R.shuffle(w), steps: [`${lab[k]} → ${['simple past', 'simple present', 'simple future'][k]}: ${a}`, TR('yesterday → past (V2), every day → present (V1 / V1 + s), tomorrow → will + V1')] }); }
    if (form === 'bad') { const subs = pickN(R, SB, 4), ts = pickN(R, [0, 1, 2, 4, 5, 6, 8, 9], 3), [bj, bt] = subs[3], bw = R.pick(tWrong(v, bt));
      return mk(R, { q: 'Which sentence is NOT correct?', a: `${bj} ${bw} ${v[5]}.`, w: subs.slice(0, 3).map(([s2, t2], k) => `${s2} ${vform(v, t2, ts[k])} ${v[5]}.`), steps: [`‘${bj} ${bw}’ is wrong.`, TR('check the helping verb with its subject (he is, they are, I am) and the verb form after it (has + V3, will + V1, did + V1)')] }); }
    const a = S(vform(v, st, i)), w = tWrong(v, st).map(S).filter(x => x !== a);
    return mk(R, { q: 'Which sentence is grammatically correct?', a, w: R.shuffle(w), steps: [`${a} (${TN[i]} tense)`, TR('has / have → V3 (written), will / did → V1 (write), is / are / am → V-ing; he / she → has, is, -s')] });
  });
  putE(LT, 'e7TenseMore');

  /* ── Indirect speech: time and place words, verb changes (match), the wrong change ── */
  const TWC = [['today', 'that day'], ['tomorrow', 'the next day'], ['yesterday', 'the previous day'], ['now', 'then'], ['here', 'there'], ['this', 'that'], ['these', 'those'], ['tonight', 'that night'],
    ['last week', 'the previous week'], ['next week', 'the following week'], ['ago', 'before']];
  const TWS = [['Meena said, “I am busy today.”', 'Meena said that she was busy ____.', 'today'], ['Ravi said, “I will go to Pune tomorrow.”', 'Ravi said that he would go to Pune ____.', 'tomorrow'],
    ['Anil said, “I met my teacher yesterday.”', 'Anil said that he had met his teacher ____.', 'yesterday'], ['The boy said, “I am reading now.”', 'The boy said that he was reading ____.', 'now'],
    ['Sita said, “I live here.”', 'Sita said that she lived ____.', 'here'], ['Father said, “This bag is heavy.”', 'Father said that ____ bag was heavy.', 'this'],
    ['Rina said, “These flowers are fresh.”', 'Rina said that ____ flowers were fresh.', 'these'], ['Raju said, “I will study tonight.”', 'Raju said that he would study ____.', 'tonight'],
    ['Mother said, “We went to the fair last week.”', 'Mother said that they had gone to the fair ____.', 'last week'], ['The coach said, “The match will be held next week.”', 'The coach said that the match would be held ____.', 'next week'],
    ['Grandpa said, “I bought this watch ten years ago.”', 'Grandpa said that he had bought that watch ten years ____.', 'ago'], ['Neha said, “I can see a rainbow now.”', 'Neha said that she could see a rainbow ____.', 'now']];
  const VCH = [['am', 'was'], ['are', 'were'], ['can', 'could'], ['will', 'would'], ['may', 'might'], ['shall', 'should'], ['has', 'had'], ['do', 'did'], ['must', 'had to']];
  defL('e7SpeechMore', 'Indirect speech — time and place words, matching verb changes, the wrong change', (R, Lv) => {
    const form = vt(R, Lv, [1, 2, 3]);
    if (form === 3) return matchQ(R, 'Match the words of direct speech with their change in indirect speech.', ...(() => { const p = pickN(R, VCH, 4); return [p.map(x => x[0]), p.map(x => x[1])]; })(), [TR('the verb goes one step into the past: am / is → was, are → were, can → could, will → would, may → might, has → had')]);
    if (form === 2) { const ok = pickN(R, TWC, 4), [x] = ok[3], y = R.pick(TWC.filter(p => p[0] !== x && !ok.slice(0, 3).includes(p)).map(p => p[1]));
      return mk(R, { q: 'Which change from direct to indirect speech is wrong?', a: `${x} → ${y}`, w: ok.slice(0, 3).map(p => `${p[0]} → ${p[1]}`), steps: [`${x} → ${TWC.find(p => p[0] === x)[1]}, not ${y}.`, TR('near → far: today → that day, here → there, this → that, now → then; tomorrow → the next day, yesterday → the previous day')] }); }
    const [d, ind, word] = R.pick(TWS), a = TWC.find(p => p[0] === word)[1], w = [word, ...R.shuffle(TWC.filter(p => p[0] !== word).map(p => p[1]))];
    return mk(R, { q: `Choose the correct word for the blank in the indirect speech.\n${d}\n${ind}`, a, w, steps: [`${word} → ${a}`, ind.replace('____', a), TR('words of near time and place move away: today → that day, now → then, here → there, this → that')] });
  });
  putE(LT, 'e7SpeechMore');

  /* ── Degrees of comparison: correct set of three forms, wrong pair, name the degree, sentence in a given degree ── */
  const ADJ3 = [['good', 'better', 'best', 'gooder', 'goodest'], ['bad', 'worse', 'worst', 'badder', 'baddest'], ['many', 'more', 'most', 'manier', 'maniest'], ['far', 'farther', 'farthest', 'farer', 'farest'],
    ['tall', 'taller', 'tallest', 'more tall', 'most tall'], ['big', 'bigger', 'biggest', 'biger', 'bigest'], ['hot', 'hotter', 'hottest', 'hoter', 'hotest'], ['thin', 'thinner', 'thinnest', 'thiner', 'thinest'],
    ['happy', 'happier', 'happiest', 'happyer', 'happyest'], ['easy', 'easier', 'easiest', 'easyer', 'easyest'], ['heavy', 'heavier', 'heaviest', 'heavyer', 'heavyest'],
    ['beautiful', 'more beautiful', 'most beautiful', 'beautifuller', 'beautifullest'], ['intelligent', 'more intelligent', 'most intelligent', 'intelligenter', 'intelligentest'],
    ['large', 'larger', 'largest', 'more large', 'most large'], ['wise', 'wiser', 'wisest', 'wiseer', 'wiseest'], ['sweet', 'sweeter', 'sweetest', 'more sweet', 'most sweet'], ['careful', 'more careful', 'most careful', 'carefuller', 'carefullest']];
  const DPP = [['Ravi', 'boy'], ['Asha', 'girl'], ['Sunil', 'boy'], ['Meena', 'girl'], ['Rohan', 'boy'], ['Priya', 'girl'], ['Kabir', 'boy'], ['Neha', 'girl']];
  const DADJ = [['tall', 'taller', 'tallest'], ['short', 'shorter', 'shortest'], ['strong', 'stronger', 'strongest'], ['brave', 'braver', 'bravest'], ['kind', 'kinder', 'kindest'], ['young', 'younger', 'youngest'],
    ['careful', 'more careful', 'most careful'], ['intelligent', 'more intelligent', 'most intelligent'], ['honest', 'more honest', 'most honest']];
  const DEGN = ['Positive degree', 'Comparative degree', 'Superlative degree'];
  defL('e7DegreeMore', 'Degrees of comparison — correct set of forms, wrong pair, name the degree, sentence in a given degree', (R, Lv) => {
    const form = Lv === 1 ? R.pick(['set', 'name']) : Lv === 2 ? R.pick(['set', 'pair', 'name']) : R.pick(['pair', 'name', 'which']);
    if (form === 'set') { const [ok, ...bad] = pickN(R, ADJ3, 4), f = x => `${x[0]} – ${x[1]} – ${x[2]}`, wb = x => R.r() < 0.5 ? `${x[0]} – ${x[3]} – ${x[2]}` : `${x[0]} – ${x[1]} – ${x[4]}`;
      return mk(R, { q: 'Which set of the three degrees is correct?', a: f(ok), w: bad.map(wb), steps: [f(ok), bad.map(f).join('; '), TR('short words → -er / -est (big → bigger, double the last letter); long words → more / most; good, bad, many, far change completely')] }); }
    if (form === 'pair') { const [bad, ...ok] = pickN(R, ADJ3, 4), useSup = R.r() < 0.5;
      return mk(R, { q: 'Which pair is wrong?', a: useSup ? `${bad[0]} – ${bad[4]}` : `${bad[0]} – ${bad[3]}`, w: ok.map(x => useSup ? `${x[0]} – ${x[2]}` : `${x[0]} – ${x[1]}`), steps: [`${bad[0]} → ${useSup ? bad[2] : bad[1]}`, TR('y after a consonant → ier / iest; one vowel + one consonant → double it (hot → hotter); good → better → best')] }); }
    const [[A, g], [B]] = pickN(R, DPP.filter(x => x), 2), [p, c, sp] = R.pick(DADJ);
    const S = { pos: `${A} is as ${p} as ${B}.`, pos2: `No other ${g} in the class is as ${p} as ${A}.`, posV: `${A} is a very ${p} ${g}.`, comp: `${A} is ${c} than ${B}.`, compS: `${B} is ${c} than ${A}.`, sup: `${A} is the ${sp} ${g} in the class.` };
    if (form === 'which') { const d = R.ri(0, 2), opts = d === 0 ? [S.pos, S.comp, S.sup, S.compS] : d === 1 ? [S.comp, S.pos, S.sup, S.posV] : [S.sup, S.comp, S.pos, S.posV];
      return mk(R, { q: `Which sentence is in the ${DEGN[d].toLowerCase()}?`, a: opts[0], w: opts.slice(1), steps: [`${opts[0]} → ${DEGN[d]}`, TR('as … as / a plain describing word → positive; -er / more … than → comparative; the -est / the most → superlative')] }); }
    const k = R.pick(['pos', 'pos2', 'comp', 'sup']), d = { pos: 0, pos2: 0, comp: 1, sup: 2 }[k], fw = [p, c, sp], a = `${DEGN[d].split(' ')[0]} — ${fw[d]}`;
    const w = [0, 1, 2].filter(x => x !== d).map(x => `${DEGN[x].split(' ')[0]} — ${fw[x]}`).concat([0, 1, 2].filter(x => x !== d).map(x => `${DEGN[x].split(' ')[0]} — ${fw[d]}`));
    return mk(R, { q: `Which degree of comparison is used in this sentence, and which word shows it?\n${S[k]}`, a, w, steps: [`‘${fw[d]}’ → ${DEGN[d]}`, TR('as … as / a plain describing word → positive; -er / more … than → comparative; the -est / the most → superlative')] });
  });
  putE(LT, 'e7DegreeMore');

  /* ── English medium grammar: what a Wh-word asks, analogy ── */
  const WHM = [['Who', 'a person who does the action'], ['Whom', 'a person to whom the action is done'], ['Whose', 'the owner of something'], ['What', 'a thing or an action'], ['Which', 'a choice from a few things'],
    ['Where', 'a place'], ['When', 'a time'], ['Why', 'a reason'], ['How', 'the way something is done'], ['How many', 'a number of things we can count'], ['How much', 'an amount or a price'],
    ['How often', 'how many times something happens'], ['How long', 'a length of time'], ['How far', 'a distance'], ['How old', 'age']];
  const WHX = [['Who', 'Whom'], ['When', 'How long', 'How often'], ['How many', 'How much'], ['What', 'Which']];
  const whFar = w => WHM.filter(([x]) => x !== w && !WHX.some(g => g.includes(w) && g.includes(x)));
  defL('e7WhMore', 'Wh-words — what each one asks about, which Wh-word to use, analogy', (R, Lv) => {
    const form = vt(R, Lv, [1, 2, 3]), [w, m] = R.pick(WHM), far = R.shuffle(whFar(w));
    if (form === 3) { const g = R.pick(far.slice(3)) || far[3];
      return mk(R, { q: `Complete the analogy.\n${g[0]} : ${g[1]} :: ${w} : ?`, a: m, w: far.filter(x => x !== g).map(x => x[1]), steps: [`${g[0]} asks about ${g[1]}.`, `${w} asks about ${m}.`, TR('where → place, when → time, why → reason, how → way, whose → owner, how much → amount or price')] }); }
    if (form === 2) return mk(R, { q: `Which Wh-word do we use to ask about ${m}?`, a: w, w: far.map(x => x[0]), steps: [`${w} → ${m}`, TR('make a tiny question with each word and see what answer it wants')] });
    return mk(R, { q: `What does the question word ‘${w}’ ask about?`, a: m, w: far.map(x => x[1]), steps: [`${w} → ${m}`, TR('make a tiny question with the word (“___ did you go?”) and think of the answer it wants')] });
  });
  putE(LG7, 'e7WhMore');

  /* ── English medium grammar: exclamatory ↔ assertive, jumbled exclamation, purpose of a sentence ── */
  const EXN = [['tall', 'tree', 'a', 'it'], ['beautiful', 'garden', 'a', 'it'], ['lovely', 'song', 'a', 'it'], ['clever', 'boy', 'a', 'he'], ['interesting', 'story', 'an', 'it'], ['huge', 'elephant', 'a', 'it'],
    ['sweet', 'mango', 'a', 'it'], ['brave', 'soldier', 'a', 'he'], ['kind', 'lady', 'a', 'she'], ['delicious', 'cake', 'a', 'it'], ['big', 'ship', 'a', 'it'], ['colourful', 'kite', 'a', 'it'], ['old', 'temple', 'an', 'it'], ['hot', 'day', 'a', 'it']];
  const STY = [['assertive (statement)', 'to state a fact or give information', ['The Ganga is a long river.', 'My school starts at eight.', 'Cows give us milk.', 'Rina lives in Nagpur.']],
    ['interrogative (question)', 'to ask a question', ['Where do you live?', 'Did you see the match?', 'How old is your brother?', 'Can you swim?']],
    ['imperative', 'to give an order, advice or request', ['Please shut the gate.', 'Drink clean water.', 'Do not run on the stairs.', 'Pass me the salt, please.']],
    ['exclamatory', 'to show a strong feeling', ['What a hot day it is!', 'How fast the horse runs!', 'What a lovely surprise!', 'How kind you are!']]];
  defL('e7SentMore', 'Kinds of sentences — exclamatory ↔ assertive, make the exclamation, purpose of a sentence', (R, Lv) => {
    const form = Lv === 1 ? R.pick(['toA', 'purp']) : Lv === 2 ? R.pick(['toA', 'toE', 'purp']) : R.pick(['toA', 'toE', 'jumb', 'purp']);
    if (form === 'purp') { const i = R.ri(0, 3), s = R.pick(STY[i][2]);
      return mk(R, { q: `What is the purpose of this sentence?\n${s}`, a: STY[i][1], w: STY.filter((_, j) => j !== i).map(x => x[1]), steps: [`${s} → ${STY[i][0]} sentence: ${STY[i][1]}.`, TR('look at the end mark and the first word: ? → question, ! with What / How → feeling, starts with a verb / Please → order or request')] }); }
    const [adj, n, art, pr] = R.pick(EXN), what = R.r() < 0.5;
    const E = what ? `What ${art} ${adj} ${n} ${pr} is!` : `How ${adj} the ${n} is!`, A = what ? `${cap(pr)} is a very ${adj} ${n}.` : `The ${n} is very ${adj}.`;
    const wA = what ? [`${cap(pr)} is not a very ${adj} ${n}.`, `Is ${pr} a very ${adj} ${n}?`, `${cap(pr)} was a very ${adj} ${n}.`] : [`The ${n} is not very ${adj}.`, `Is the ${n} very ${adj}?`, `The ${n} was very ${adj}.`];
    const wE = what ? [`What ${art} ${adj} ${n} is ${pr}!`, `How ${art} ${adj} ${n} ${pr} is!`, `What ${art} ${adj} ${n} ${pr} is?`] : [`How ${adj} is the ${n}!`, `What ${adj} the ${n} is!`, `How ${adj} the ${n} is?`];
    const rule = what ? 'What + a / an + adjective + noun + subject + verb!' : 'How + adjective + subject + verb!';
    if (form === 'toA') return mk(R, { q: `Change into an assertive sentence.\n${E}`, a: A, w: wA, steps: [`${E} → ${A}`, TR('keep the same tense and meaning; “What a …!” / “How …!” become “very …” and the sentence ends with a full stop')] });
    if (form === 'jumb') return mk(R, { q: `Arrange the words to make an exclamatory sentence.\n${R.shuffle(E.replace('!', '').toLowerCase().split(' ')).join(' / ')}`, a: E, w: wE, steps: [`${rule}`, E, TR('in an exclamation the subject comes before the verb (the tree is), not after it')] });
    return mk(R, { q: `Change into an exclamatory sentence.\n${A}`, a: E, w: wE, steps: [`${A} → ${E}`, `Pattern: ${rule}`, TR('in an exclamation the subject comes before the verb (the tree is), and it ends with !')] });
  });
  putE(LG7, 'e7SentMore');

  /* ── English medium reading: match four lines with four figures of speech ── */
  defL('e7FigMatch', 'Figures of speech — match the lines with their names', (R) => {
    const names = pickN(R, Object.keys(FIGDEF), 4), lines = names.map(k => R.pick(FIGS.filter(x => x[1] === k))[0]);
    return matchQ(R, 'Match the lines with the figures of speech.', lines, names, names.map(k => `${k}: ${FIGDEF[k]}`).concat(TR('like / as → simile; IS another thing → metaphor; a thing acting like a person → personification; impossible exaggeration → hyperbole; same first sound → alliteration; a sound word → onomatopoeia')));
  });
  putE(LR, 'e7FigMatch');

  /* ── Everyday English: short notes ── */
  const NFR = ['Sneha', 'Rahul', 'Pooja', 'Aditya', 'Kavya', 'Omkar'], NKID = [['Rohan', 'm'], ['Asha', 'f'], ['Sunil', 'm'], ['Meera', 'f'], ['Kabir', 'm'], ['Tanvi', 'f']], NTIME = ['5 p.m.', '6 p.m.', '6.30 p.m.', '7 p.m.', '4.30 p.m.'];
  const NDATE = ['12 March', '3 August', '21 November', '9 January', '17 July'];
  // each note: (R) → { txt, purpose, from, fields: [[question, answer, [wrongs]]], blank: [word, [wrongs]] }
  const NOTES = [
    R => { const [k] = R.pick(NKID), f = R.pick(NFR), t = R.pick(NTIME), task = R.pick(['finish our science project', 'practise for the drawing competition', 'return her books']), key = R.pick(['under the flower pot', 'with Mrs. Joshi next door', 'in the letter box']);
      return { txt: `Dear Aai,\nI have ____ to ${f}’s house to ${task}. I will be back by ${t}. The house key is ${key}.\n${k}`, from: k, to: 'Aai (mother)', purpose: 'to tell Mother where the writer has gone',
        fields: [['By what time will the writer be back?', t, NTIME.filter(x => x !== t)], ['Where is the house key?', key, ['under the doormat', 'in the school bag', 'on the dining table', 'with the watchman'].filter(x => x !== key)]], blank: ['gone', ['go', 'going', 'goes']] }; },
    R => { const [k, g] = R.pick(NKID), d = R.pick(NDATE), ill = R.pick(['high fever', 'a bad cough and cold', 'a stomach ache']), par = g === 'm' ? 'father' : 'mother';
      return { txt: `Dear Ma’am,\nPlease ____ my ${g === 'm' ? 'son' : 'daughter'} ${k} for being absent on ${d}. ${g === 'm' ? 'He' : 'She'} had ${ill}.\nThank you.\n${k}’s ${par}`, from: `${k}’s ${par}`, to: 'the class teacher', purpose: 'to ask the teacher to excuse an absence',
        fields: [['On which day was the child absent?', d, NDATE.filter(x => x !== d)], ['Why was the child absent?', `${g === 'm' ? 'He' : 'She'} had ${ill}.`, [`${g === 'm' ? 'He' : 'She'} went to a wedding.`, `${g === 'm' ? 'He' : 'She'} missed the bus.`, `${g === 'm' ? 'He' : 'She'} forgot the day.`]]], blank: ['excuse', ['invite', 'punish', 'congratulate']] }; },
    R => { const [k] = R.pick(NKID), f = R.pick(NFR), day = R.pick(['Sunday', 'Saturday', 'Friday']), t = R.pick(NTIME), why = R.pick(['my birthday party', 'our new house-warming lunch', 'a farewell party for my cousin']);
      return { txt: `Dear ${f},\nPlease ____ to ${why} on ${day} at ${t}. It is at my home, near the post office. Do come!\n${k}`, from: k, to: f, purpose: 'to invite a friend', fields: [['On which day is the party?', day, ['Monday', 'Tuesday', 'Wednesday', 'Thursday']], ['At what time should the friend come?', t, NTIME.filter(x => x !== t)]], blank: ['come', ['go', 'leave', 'stay']] }; },
    R => { const [k] = R.pick(NKID), aunt = R.pick(['Aunt Shobha', 'Uncle Vijay', 'Grandma']), gift = R.pick([['watch', 'wear'], ['story book', 'read'], ['box of colours', 'use']]);
      return { txt: `Dear ${aunt},\n____ you very much for the lovely ${gift[0]} you sent for my birthday. I ${gift[1]} it every day.\nWith love,\n${k}`, from: k, to: aunt, purpose: 'to thank someone for a gift', fields: [['What gift did the writer get?', gift[0], ['watch', 'story book', 'box of colours', 'bicycle'].filter(x => x !== gift[0])]], blank: ['Thank', ['Sorry', 'Welcome', 'Please']] }; },
    R => { const [k] = R.pick(NKID), f = R.pick(NFR), con = R.pick(['the state-level chess competition', 'the school essay competition', 'the inter-school running race']);
      return { txt: `Dear ${f},\n____ on winning the first prize in ${con}! We are all very proud of you.\nBest wishes,\n${k}`, from: k, to: f, purpose: 'to congratulate a friend', fields: [['In what did the friend win the first prize?', con, ['the state-level chess competition', 'the school essay competition', 'the inter-school running race', 'the singing contest'].filter(x => x !== con)]], blank: ['Congratulations', ['Sorry', 'Thank you', 'Get well soon']] }; },
    R => { const [k] = R.pick(NKID), u = R.pick(['Uncle Raj', 'Mr. Shinde', 'Aunt Leela']), t = R.pick(['10 a.m.', '11.30 a.m.', '3 p.m.']), when = R.pick(['tomorrow evening', 'on Sunday morning', 'next week']);
      return { txt: `Papa,\n${u} ____ at ${t}. ${/Aunt/.test(u) ? 'She' : 'He'} will come to see you ${when}. Please call ${/Aunt/.test(u) ? 'her' : 'him'} back.\n${k}`, from: k, to: 'Papa (father)', purpose: 'to pass on a telephone message', fields: [['When did the caller phone?', t, ['10 a.m.', '11.30 a.m.', '3 p.m.', '8 p.m.'].filter(x => x !== t)], ['When will the caller come?', when, ['tomorrow evening', 'on Sunday morning', 'next week', 'tonight'].filter(x => x !== when)]], blank: ['called', ['calling', 'call', 'calls']] }; },
    R => { const thing = R.pick([['old newspapers', 'craft class'], ['a water bottle and a cap', 'nature walk'], ['your drawing book', 'art competition']]);
      return { txt: `Dear Students,\nBring ${thing[0]} ____ for the ${thing[1]}. Do not be late.\nClass Teacher`, from: 'the class teacher', to: 'the students', purpose: 'to remind students to bring something', fields: [['What must the students bring?', thing[0], ['old newspapers', 'a water bottle and a cap', 'your drawing book', 'a geometry box'].filter(x => x !== thing[0])]], blank: ['tomorrow', ['yesterday', 'last week', 'ago']] }; }];
  const NPURP = ['to tell Mother where the writer has gone', 'to ask the teacher to excuse an absence', 'to invite a friend', 'to thank someone for a gift', 'to congratulate a friend', 'to pass on a telephone message', 'to remind students to bring something'];
  defL('e7Note', 'Short notes — purpose of the note, who wrote it, details, complete the note', (R, Lv) => {
    const N = R.pick(NOTES)(R); N.txt = N.txt.replace(/\.\./g, '.'); const form = Lv === 1 ? R.pick(['purp', 'fill']) : Lv === 2 ? R.pick(['purp', 'fill', 'detail']) : R.pick(['purp', 'from', 'detail', 'fill']), shown = N.txt.replace('____', N.blank[0]);
    if (form === 'fill') return mk(R, { q: `Choose the correct word to complete the note.\n${N.txt}`, a: N.blank[0], w: N.blank[1], steps: [shown.split('\n')[1], TR('read the whole note first — who writes, to whom and why — then the missing word is easy')] });
    if (form === 'from') return mk(R, { q: `Read the note. Who wrote it?\n${shown}`, a: N.from, w: [N.to, ...R.shuffle(['the class teacher', 'the principal', ...NFR, ...NKID.map(x => x[0])].filter(x => x !== N.from && x !== N.to && !shown.includes(x)))], steps: [`The name at the end of a note is the writer: ${N.from}.`, TR('the name at the top (Dear …) is the reader; the name at the bottom is the writer')] });
    if (form === 'detail') { const [q, a, w] = R.pick(N.fields); return mk(R, { q: `Read the note and answer.\n${shown}\n${q}`, a, w, steps: [`The note says: ${a}.`, TR('find the key word of the question (when, where, what) in the note and read that line again')] }); }
    return mk(R, { q: `Read the note. Why was it written?\n${shown}`, a: N.purpose, w: R.shuffle(NPURP.filter(x => x !== N.purpose)), steps: [`Purpose: ${N.purpose}.`, TR('the first line after “Dear …” usually tells why the note is written')] });
  });
  putE(LE, 'e7Note');

  /* ── Everyday English: e-mail ── */
  const EFN = ['asha', 'ravi', 'meena', 'sunil', 'neha', 'rohan', 'priya', 'kabir', 'anu', 'sameer'], ESN = ['patil', 'joshi', 'shinde', 'kulkarni', 'pawar', 'deshmukh'];
  const EMAILS = [['Class picnic photos', 'Hi all,\nI am sending the photos of our class picnic. Please see the attached files.', 'picnic', 'jpg'], ['Science project meeting', 'Hello friends,\nLet us meet in the library at 4 p.m. on Friday to finish our science project. I have attached our chart.', 'chart', 'pdf'],
    ['Birthday party', 'Dear friends,\nYou are invited to my birthday party on Sunday at 5 p.m. The map to my house is attached.', 'map', 'png'], ['Holiday homework', 'Hi,\nHere is the holiday homework list from our class teacher. Please check the attached pages.', 'homework', 'pdf'],
    ['Drawing competition entry', 'Dear Sir,\nI am sending my painting for the drawing competition as an attachment.', 'painting', 'jpg']];
  const EBTN = [['Compose', 'start writing a new e-mail'], ['Reply', 'answer the person who sent you an e-mail'], ['Forward', 'send an e-mail you received to another person'], ['Attach (paper clip)', 'add a photo or a file to your e-mail'],
    ['Inbox', 'see the e-mails you have received'], ['Sent', 'see the e-mails you have already sent'], ['Drafts', 'find e-mails you wrote but did not send'], ['Bold (B)', 'make some words look darker and thicker'], ['Bin / Trash', 'see the e-mails you have deleted']];
  const EFULL = [['What is the full form of ‘e-mail’?', 'electronic mail', ['express mail', 'easy mail', 'extra mail']], ['What does ‘Cc’ in an e-mail stand for?', 'carbon copy', ['common copy', 'clear copy', 'close copy']],
    ['What does ‘Bcc’ in an e-mail stand for?', 'blind carbon copy', ['big carbon copy', 'blue carbon copy', 'back carbon copy']]];
  defL('e7Email', 'E-mail — read an e-mail (sender, receivers, subject, attachments), buttons, full forms', (R, Lv) => {
    const form = Lv === 1 ? R.pick(['full', 'btn', 'read']) : R.pick(['btn', 'read', 'read', 'full']);
    if (form === 'full') { const [q, a, w] = R.pick(EFULL); return mk(R, { q, a, w, steps: [`${a}`, TR('Cc = carbon copy (everyone sees who got a copy); Bcc = blind carbon copy (the others do not see it)')] }); }
    if (form === 'btn') { const i = R.ri(0, EBTN.length - 1), [b, use] = EBTN[i]; return mk(R, { q: `Which button do you click to ${use}?`, a: b, w: R.shuffle(EBTN.filter((_, j) => j !== i)).map(x => x[0]), steps: [`${b} → ${use}`, TR('Reply goes back to the sender; Forward goes to someone new; Compose starts a fresh mail')] }); }
    const ppl = pickN(R, EFN, 5).map(f => `${f}.${R.pick(ESN)}@example.com`), [snd, ...rest] = ppl, nTo = R.ri(1, 3), nCc = R.ri(0, Math.min(2, 4 - nTo)), to = rest.slice(0, nTo), cc = rest.slice(nTo, nTo + nCc);
    const [subj, body, fb, ext] = R.pick(EMAILS), nf = R.ri(1, 4), files = Array.from({ length: nf }, (_, k) => `${fb}${k + 1}.${ext}`), name = cap(snd.split('.')[0]);
    const txt = `From: ${snd}\nTo: ${to.join(', ')}${cc.length ? `\nCc: ${cc.join(', ')}` : ''}\nSubject: ${subj}\n${body}\n${name}\nAttachments: ${files.join(', ')}`;
    const ask = R.pick(['who', 'count', 'files', 'subj']);
    if (ask === 'who') return mk(R, { q: `Read the e-mail. Who sent it?\n${txt}`, a: snd, w: [...to, ...cc, `${R.pick(EFN.filter(f => !ppl.some(p => p.startsWith(f + '.'))))}.${R.pick(ESN)}@example.com`], steps: [`The ‘From’ line shows the sender: ${snd}.`, TR('From = sender; To and Cc = the people who get the mail')] });
    if (ask === 'count') { const n = to.length + cc.length; return mk(R, { q: `Read the e-mail. How many people will receive it?\n${txt}`, a: String(n), w: [n + 1, n - 1, n + 2, n + 3].filter(x => x > 0).map(String), steps: [`To: ${to.length}${cc.length ? `, Cc: ${cc.length}` : ''} → ${n}`, TR('count the addresses in To and in Cc; the From address is the sender, not a receiver')] }); }
    if (ask === 'files') return mk(R, { q: `Read the e-mail. How many files are attached to it?\n${txt}`, a: String(nf), w: [nf + 1, nf - 1, nf + 2, nf + 3].filter(x => x > 0).map(String), steps: [`Attachments: ${files.join(', ')} → ${nf}`, TR('count the file names (they end in .jpg, .pdf, .png) in the Attachments line')] });
    return mk(R, { q: `Read the e-mail. What is its subject?\n${txt}`, a: subj, w: R.shuffle(EMAILS.filter(x => x[0] !== subj)).map(x => x[0]), steps: [`Subject: ${subj}`, TR('the Subject line tells in a few words what the mail is about')] });
  });
  putE(LE, 'e7Email');

  /* ── Everyday English: read a web page (picture) ── */
  const SITES = [{ name: 'Green Valley School', tabs: ['Home', 'About Us', 'Admissions', 'Gallery', 'Contact Us'], offer: d => `Admissions open for Classes 1 to 7 till ${d}`, time: 'Office: 9 a.m. to 4 p.m.',
      tasks: [['find the school’s address and phone number', 'Contact Us'], ['see photos of the annual day', 'Gallery'], ['know how to join Class 1', 'Admissions'], ['read about the history of the school', 'About Us']] },
    { name: 'Sai Book Centre', tabs: ['Home', 'Books', 'Stationery', 'Offers', 'Contact Us'], offer: (d, p) => `${p}% off on all notebooks till ${d}`, time: 'Open: 9 a.m. to 9 p.m.',
      tasks: [['buy a story book', 'Books'], ['buy a geometry box', 'Stationery'], ['see the discounts of the week', 'Offers'], ['find the shop’s address', 'Contact Us']] },
    { name: 'Kiran Sports Shop', tabs: ['Home', 'Cricket', 'Football', 'Offers', 'Contact Us'], offer: (d, p) => `${p}% off on cricket bats till ${d}`, time: 'Open: 10 a.m. to 8 p.m.',
      tasks: [['buy a pair of batting gloves', 'Cricket'], ['buy a pair of football shoes', 'Football'], ['see the discounts of the week', 'Offers'], ['find the shop’s phone number', 'Contact Us']] },
    { name: 'Fresh Fruit Mart', tabs: ['Home', 'Fruits', 'Vegetables', 'Offers', 'Contact Us'], offer: (d, p) => `${p}% off on mangoes till ${d}`, time: 'Open: 7 a.m. to 9 p.m.',
      tasks: [['buy bananas', 'Fruits'], ['buy onions and potatoes', 'Vegetables'], ['see the discounts of the week', 'Offers'], ['find the shop’s address', 'Contact Us']] }];
  const SDATE = ['15 June', '30 April', '10 May', '31 March', '20 July'];
  function siteFig(s, offer) {
    let t = '<rect x="1" y="1" width="358" height="218" fill="#fff" stroke="#333"/><rect x="1" y="1" width="358" height="40" fill="#1565c0"/>';
    t += `<text x="14" y="27" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#fff">${s.name}</text><rect x="1" y="41" width="358" height="28" fill="#e3f2fd" stroke="#90caf9"/>`;
    s.tabs.forEach((x, k) => { t += `<text x="${36 + k * 72}" y="60" font-family="Arial, sans-serif" font-size="11" text-anchor="middle" fill="#0d47a1">${x}</text>`; });
    t += `<rect x="20" y="88" width="320" height="50" rx="8" fill="#fff3e0" stroke="#fb8c00"/><text x="180" y="118" font-family="Arial, sans-serif" font-size="12" text-anchor="middle" fill="#bf360c">${offer}</text>`;
    t += `<text x="180" y="180" font-family="Arial, sans-serif" font-size="11" text-anchor="middle" fill="#333">${s.time}</text>`;
    return `<svg class="qfig" viewBox="0 0 360 220" width="360" height="220" xmlns="http://www.w3.org/2000/svg">${t}</svg>`;
  }
  defL('e7Site', 'Read a web page — name, which section to click, the offer', (R, Lv) => {
    const i = R.ri(0, SITES.length - 1), s = SITES[i], d = R.pick(SDATE), p = R.pick([10, 15, 20, 25, 30]), offer = s.offer(d, p), fig = siteFig(s, offer), ask = Lv === 1 ? R.pick(['tab', 'name']) : R.pick(['tab', 'tab', 'till', 'name', 'pct']);
    if (ask === 'name') return mk(R, { fig, q: 'Look at the web page. What is the name of this website?', a: s.name, w: SITES.filter((_, j) => j !== i).map(x => x.name), steps: [`The name is at the top: ${s.name}.`, TR('the name or logo of a website is always in the top bar')] });
    if (ask === 'till') return mk(R, { fig, q: 'Look at the web page. Till when is the offer in the box?', a: d, w: SDATE.filter(x => x !== d), steps: [`“${offer}”`, TR('read the box in the middle — the date after “till” is the last day')] });
    if (ask === 'pct' && i > 0) return mk(R, { fig, q: 'Look at the web page. How much discount is offered?', a: `${p}%`, w: [10, 15, 20, 25, 30, 40].filter(x => x !== p).map(x => `${x}%`), steps: [`“${offer}”`, TR('the number before “% off” is the discount')] });
    const [task, tab] = R.pick(s.tasks);
    return mk(R, { fig, q: `Look at the web page. Which section should you click to ${task}?`, a: tab, w: s.tabs.filter(x => x !== tab), steps: [`To ${task} → ${tab}`, TR('read every tab name and match it with what you want; Contact Us has the address and phone number')] });
  });
  putE(LE, 'e7Site');

  /* ── Puzzles: one letter completes two crossing words ── */
  // [across, down, index in across, index in down, wrong letters (each breaks at least one word)]
  const CROSS7 = [['PLANT', 'APPLE', 2, 0, ['E', 'O', 'I']], ['TIGER', 'LION', 1, 1, ['A', 'O', 'E']], ['HOUSE', 'ROAD', 1, 1, ['A', 'I', 'E']], ['TABLE', 'CHAIR', 1, 2, ['E', 'I', 'O']],
    ['GREEN', 'BREAD', 2, 2, ['A', 'O', 'I']], ['WATER', 'RIVER', 3, 3, ['A', 'O', 'I']], ['MANGO', 'BANANA', 1, 1, ['E', 'I', 'U']], ['CLOCK', 'BOOK', 2, 1, ['U', 'E', 'I']],
    ['SCHOOL', 'DOOR', 3, 1, ['A', 'E', 'I']], ['FLOWER', 'ROSE', 2, 1, ['A', 'E', 'I']], ['PENCIL', 'RED', 1, 1, ['A', 'I', 'O']], ['MONKEY', 'FOX', 1, 1, ['A', 'E', 'I']],
    ['SUMMER', 'SUN', 1, 1, ['A', 'O', 'E']], ['FRIEND', 'KITE', 2, 1, ['A', 'O', 'U']], ['TRAIN', 'BAT', 2, 1, ['E', 'O', 'U']], ['GARDEN', 'CAT', 1, 1, ['O', 'I', 'U']],
    ['BOTTLE', 'DOG', 1, 1, ['E', 'I', 'U']], ['WINDOW', 'FISH', 1, 1, ['A', 'E', 'O']], ['STAR', 'HAT', 2, 1, ['E', 'O', 'U']], ['ORANGE', 'BALL', 2, 1, ['E', 'I', 'O']],
    ['DOCTOR', 'POT', 1, 1, ['A', 'E', 'I']], ['BRICK', 'MILK', 2, 1, ['A', 'E', 'U']], ['CANDLE', 'LAMP', 1, 1, ['E', 'I', 'O']], ['PARROT', 'CROW', 4, 2, ['A', 'E', 'I']]];
  function crossFig(ac, dn, i, j) {
    const c = 34, W = ac.length * c + 2, H = dn.length * c + 2; let s = '';
    const cell = (r, k, ch, q) => { s += `<rect x="${k * c + 1}" y="${r * c + 1}" width="${c}" height="${c}" fill="${q ? '#fff59d' : '#fff'}" stroke="#333"/><text x="${k * c + 18}" y="${r * c + 24}" font-family="Arial, sans-serif" font-size="17" font-weight="bold" text-anchor="middle">${q ? '?' : ch}</text>`; };
    [...ac].forEach((ch, k) => { if (k !== i) cell(j, k, ch); }); [...dn].forEach((ch, r) => { if (r !== j) cell(r, i, ch); }); cell(j, i, '', 1);
    return `<svg class="qfig" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  }
  defL('e7Cross', 'Crossword — the one letter that completes both words', (R) => {
    const [ac, dn, i, j, wr] = R.pick(CROSS7);
    if (ac[i] !== dn[j]) return null;
    return mk(R, { fig: crossFig(ac, dn, i, j), q: 'Which letter in place of ‘?’ completes both the words (across and down)?', a: ac[i], w: wr, steps: [`Across: ${ac}, Down: ${dn}`, `The common letter is ${ac[i]}.`, TR('read the longer word first and guess it; then check that the same letter also makes the other word')] });
  });
  putE(LE, 'e7Cross');

  /* ── Puzzles: letter wheel ── */
  const WHEEL7 = [['GARDEN', ['DEAR', 'RANGE', 'GRADE', 'DANGER', 'EARN', 'READ', 'RAGE', 'GRAND'], ['GREEN', 'BREAD', 'DRAIN', 'DREAM', 'GREED']],
    ['TEACHER', ['CHEAT', 'REACH', 'TEACH', 'HEART', 'EARTH', 'CHEER', 'TRACE'], ['CHAIR', 'PEACH', 'CATCH', 'SEARCH', 'TEETH']],
    ['PLANETS', ['PLANE', 'PLANT', 'SLEPT', 'PASTE', 'STEAL', 'PLATE', 'SLATE'], ['STAMP', 'TABLE', 'SPLIT', 'SPELL', 'PLAIN']],
    ['MOTHER', ['HOME', 'MORE', 'OTHER', 'METRO', 'TERM', 'HOT'], ['THEME', 'METER', 'HOMES', 'MOUTH', 'TOMATO']],
    ['CRICKET', ['TRICK', 'RICE', 'TICK', 'KITE', 'CITE'], ['CRACK', 'TRUCK', 'KITTEN', 'TRICKS', 'CREEK']],
    ['STRANGE', ['GREAT', 'STAGE', 'RANGE', 'AGENT', 'GRANT', 'STARE'], ['GREEN', 'STRONG', 'GRAPES', 'TIGER', 'GIANT']],
    ['PAINTER', ['PAINT', 'TRAIN', 'PRINT', 'PIRATE', 'RAIN', 'PARENT'], ['REPAIR', 'PLANT', 'TIGER', 'PRINTER', 'PATTERN']],
    ['BLANKET', ['TABLE', 'BLANK', 'TANK', 'BAKE', 'LATE', 'BLEAT'], ['BASKET', 'BOTTLE', 'BLACK', 'BANANA', 'TALENT']],
    ['FRIENDS', ['FRIEND', 'FINDS', 'FRIES', 'DINER', 'RINSE', 'FIRED'], ['FRIDGE', 'SHINE', 'DRESS', 'FIENDS', 'FINISH']],
    ['MARKET', ['MAKER', 'TERM', 'MATE', 'TAKE', 'RATE', 'MEAT', 'TRAM'], ['MASTER', 'TRACK', 'KETTLE', 'MARKER', 'TEAM']]];
  const canMake = (w, letters) => { const c = {}; for (const ch of letters) c[ch] = (c[ch] || 0) + 1; for (const ch of w) { if (!c[ch]) return false; c[ch]--; } return true; };
  function wheelFig(ls) {
    const n = ls.length; let s = '<circle cx="100" cy="100" r="88" fill="#fffde7" stroke="#333" stroke-width="2"/><circle cx="100" cy="100" r="30" fill="#fff" stroke="#333"/>';
    ls.forEach((ch, k) => { const a = 2 * Math.PI * k / n, x = 100 + 60 * Math.sin(a), y = 100 - 60 * Math.cos(a); s += `<line x1="${(100 + 30 * Math.sin(a + Math.PI / n)).toFixed(1)}" y1="${(100 - 30 * Math.cos(a + Math.PI / n)).toFixed(1)}" x2="${(100 + 88 * Math.sin(a + Math.PI / n)).toFixed(1)}" y2="${(100 - 88 * Math.cos(a + Math.PI / n)).toFixed(1)}" stroke="#999"/><text x="${x.toFixed(1)}" y="${(y + 7).toFixed(1)}" font-family="Arial, sans-serif" font-size="20" font-weight="bold" text-anchor="middle">${ch}</text>`; });
    return `<svg class="qfig" viewBox="0 0 200 200" width="200" height="200" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  }
  defL('e7Wheel', 'Letter wheel — the word that can / cannot be made from the letters', (R, Lv) => {
    const [src, okL, badL] = R.pick(WHEEL7), ok = okL.filter(w => canMake(w, src)), bad = badL.filter(w => !canMake(w, src)), ls = R.shuffle([...src]), fig = wheelFig(ls);
    const why = w => { const c = {}; for (const ch of src) c[ch] = (c[ch] || 0) + 1; const need = {}; for (const ch of w) need[ch] = (need[ch] || 0) + 1; const k = Object.keys(need).find(ch => need[ch] > (c[ch] || 0)); return c[k] ? `it needs ${need[k]} ${k}s, the wheel has only ${c[k]}` : `there is no ${k} in the wheel`; };
    if (Lv === 3 && R.r() < 0.5) { const a = R.pick(ok), w3 = pickN(R, bad, 3);
      return mk(R, { fig, q: 'Which word CAN be made from the letters in the wheel? (Use each letter only once.)', a, w: w3, steps: [`${a}: every letter is in the wheel.`, ...w3.map(w => `${w}: ${why(w)}.`), TR('tick each letter of the word on the wheel; a letter can be used only as many times as it is in the wheel')] }); }
    const a = R.pick(bad);
    return mk(R, { fig, q: 'Which word CANNOT be made from the letters in the wheel? (Use each letter only once.)', a, w: pickN(R, ok, 3), steps: [`${a}: ${why(a)}.`, TR('tick each letter of the word on the wheel; a letter can be used only as many times as it is in the wheel')] });
  });
  putE(LE, 'e7Wheel');

  /* ── Puzzles: word grid with more themes, diagonal words ── */
  const GTH = { professions: ['NURSE', 'TAILOR', 'PILOT', 'FARMER', 'BARBER', 'DOCTOR', 'COOK', 'JUDGE'], 'parts of a plant': ['ROOT', 'STEM', 'LEAF', 'FLOWER', 'FRUIT', 'SEED', 'BRANCH', 'BUD'],
    tools: ['SAW', 'HAMMER', 'AXE', 'SPADE', 'DRILL', 'NAIL', 'RAKE', 'CHISEL'], 'things in a school': ['DESK', 'CHALK', 'BELL', 'BENCH', 'RULER', 'SLATE', 'BOOK', 'PEN'], 'good qualities': ['BRAVE', 'KIND', 'HONEST', 'CALM', 'POLITE', 'WISE', 'LOYAL', 'HUMBLE'] };
  const gridLines = g => { const n = g.length, L = [...g.map(r => r.join('')), ...g[0].map((_, j) => g.map(r => r[j]).join(''))];
    for (let d = -(n - 1); d < n; d++) { let a = '', b = ''; for (let r = 0; r < n; r++) { const c1 = r + d, c2 = n - 1 - r + d; if (c1 >= 0 && c1 < n) a += g[r][c1]; if (c2 >= 0 && c2 < n) b += g[r][c2]; } L.push(a, b); }
    return L; };
  defL('e7GridMore', 'Word grid — professions, plant parts, tools, school things, qualities; across, down and diagonal', (R, Lv) => {
    const th = R.pick(Object.keys(GTH)), list = GTH[th], n = 8, AZ = 'ABCDEFGHIJKLMNOPRSTUVWY', g = Array.from({ length: n }, () => Array(n).fill(''));
    const words = pickN(R, list.filter(w => w.length <= n), 3), dirs = [[0, 1, 'across'], [1, 0, 'down'], [1, 1, 'diagonally']], where = {};
    for (let k = 0; k < 3; k++) { const w = words[k], [dy, dx] = dirs[k]; let ok = false;
      for (let t = 0; t < 60 && !ok; t++) { const r = R.ri(0, n - 1 - dy * (w.length - 1)), c = R.ri(0, n - 1 - dx * (w.length - 1)), cells = [...w].map((ch, q) => [r + dy * q, c + dx * q, ch]);
        if (cells.some(([y, x, ch]) => g[y][x] && g[y][x] !== ch)) continue; cells.forEach(([y, x, ch]) => { g[y][x] = ch; }); where[w] = `${dirs[k][2]} from row ${r + 1}, column ${c + 1}`; ok = true; }
      if (!ok) return null; }
    for (const row of g) for (let j = 0; j < n; j++) if (!row[j]) row[j] = AZ[R.ri(0, AZ.length - 1)];
    const lines = gridLines(g), has = w => lines.some(l => l.includes(w) || l.includes([...w].reverse().join('')));
    const absent = list.filter(w => !words.includes(w)); if (absent.some(has)) return null;
    const form = Lv === 1 ? 'which' : R.pick(['not', 'diag', 'which']), tc = w => cap(w.toLowerCase()), fig = gridFig(g);
    if (form === 'not') { const a = R.pick(absent); return mk(R, { fig, q: `These ${th} are hidden in the grid (across, down or diagonally). Which one is NOT there?`, a: tc(a), w: words.map(tc), steps: words.map(w => `${tc(w)}: ${where[w]}`).concat(TR('search for the first letter of each word, then look right, down and diagonally from it')) }); }
    if (form === 'diag') return mk(R, { fig, q: `Which of these ${th} is hidden diagonally in the grid?`, a: tc(words[2]), w: [...words.slice(0, 2), R.pick(absent)].map(tc), steps: words.map(w => `${tc(w)}: ${where[w]}`).concat(TR('a diagonal word goes one step down and one step right each time')) });
    const a = words[R.ri(0, 2)];
    return mk(R, { fig, q: `Which of these ${th} is hidden in the grid?`, a: tc(a), w: pickN(R, absent, 3).map(tc), steps: [`${tc(a)}: ${where[a]}`, TR('search for the first letter of each word, then look right, down and diagonally from it')] });
  });
  putE(LE, 'e7GridMore');

  /* ── Everyday English: slogans — theme, slogan for a theme, which is a slogan ── */
  const SLG7 = [['Every drop counts — close the tap.', 'saving water'], ['Save water today, live better tomorrow.', 'saving water'], ['Do not waste a drop; water is life.', 'saving water'],
    ['Plant a tree, breathe free.', 'trees and the environment'], ['Cut a tree, lose a friend.', 'trees and the environment'], ['More trees, more rain.', 'trees and the environment'],
    ['Keep your street clean and green.', 'cleanliness'], ['Use the dustbin, not the road.', 'cleanliness'], ['A clean school is a happy school.', 'cleanliness'],
    ['Every child in school, every child learns.', 'education'], ['Books today, a bright future tomorrow.', 'education'], ['Educate a girl, educate a family.', 'education'],
    ['Eat fresh, stay fit.', 'health'], ['Exercise daily, smile always.', 'health'], ['Fruits and greens keep you strong.', 'health'],
    ['Wear a helmet, save your head.', 'road safety'], ['Stop at red, go at green.', 'road safety'], ['Drive slow, reach home safe.', 'road safety'],
    ['Switch it off when you walk out.', 'saving electricity'], ['Save electricity, save money.', 'saving electricity'], ['Use sunlight, cut the light bill.', 'saving electricity']];
  const NOSLG = ['I bought a new bicycle last week.', 'The bus was late this morning.', 'My aunt lives in Nagpur.', 'We had rice and dal for dinner.', 'The shop opens at nine.', 'Ravi is reading a story book.', 'It rained a lot on Monday.', 'Our cat sleeps under the bed.'];
  const SLTH = [...new Set(SLG7.map(x => x[1]))];
  defL('e7SloganMore', 'Slogans — what the slogan is about, the slogan for a topic, which line is a slogan', (R, Lv) => {
    const [s, th] = R.pick(SLG7), form = vt(R, Lv, [1, 2, 3]);
    if (form === 3) return mk(R, { q: 'Which of these is a slogan?', a: s, w: pickN(R, NOSLG, 3), steps: [`“${s}” — a short, catchy line that asks people to do something good (${th}).`, TR('a slogan is short, easy to remember and gives a message; an ordinary sentence only tells what happened')] });
    if (form === 2) return mk(R, { q: `Which slogan is about ${th}?`, a: s, w: R.shuffle(SLTH.filter(x => x !== th)).map(t => R.pick(SLG7.filter(x => x[1] === t))[0]), steps: [`“${s}” → ${th}`, TR('find the key word (water, tree, clean, helmet, school) in each slogan')] });
    return mk(R, { q: `What is this slogan about?\n${s}`, a: th, w: R.shuffle(SLTH.filter(x => x !== th)), steps: [`“${s}” → ${th}`, TR('find the key word (water, tree, clean, helmet, school) in the slogan')] });
  });
  putE(LE, 'e7SloganMore');

  /* ── Everyday English: what to say — occasions, permission, request ── */
  const OCC7 = [['Your friend is going on a long journey.', 'Have a safe journey!'], ['It is your friend’s birthday.', 'Many happy returns of the day!'], ['Your parents are celebrating their wedding anniversary.', 'Happy anniversary!'],
    ['Your friend tried hard but did not win the race.', 'Better luck next time!'], ['Your friend has won the first prize.', 'Congratulations!'], ['Your classmate is ill at home.', 'Get well soon!'],
    ['Your friend is going to write an exam.', 'All the best!'], ['You meet someone for the first time.', 'Pleased to meet you.'], ['Someone thanks you for your help.', 'You’re welcome.'],
    ['It is the first day of January.', 'Happy New Year!'], ['You bump into someone by mistake.', 'Sorry, I didn’t mean to.'], ['Your uncle gives you a gift.', 'Thank you so much!']];
  const OCCX = [['Happy anniversary!', 'Congratulations!'], ['Many happy returns of the day!', 'Congratulations!']];
  const SAY = { perm: ['May I come in, sir?', 'May I use your phone, please?', 'Can I go out to play, Mother?', 'May I borrow your book for a day?'], req: ['Could you please open the window?', 'Would you please lend me your pencil?', 'Will you please help me carry this bag?', 'Could you please speak a little slowly?'],
    order: ['Open the window.', 'Give me your pencil now.', 'Sit down at once.', 'Stop talking.'], offer: ['Shall I carry your bag?', 'Would you like some tea?', 'Let me help you with that box.'], stat: ['I will open the window.', 'The window is open.', 'Ravi has a red pencil.'] };
  defL('e7ExprMore', 'What to say — wishes for an occasion, asking permission, a polite request', (R, Lv) => {
    const form = Lv === 1 ? 'occ' : R.pick(['occ', 'occ', 'perm', 'req']);
    if (form === 'perm') return mk(R, { q: 'Which sentence asks for permission?', a: R.pick(SAY.perm), w: [R.pick(SAY.req), R.pick(SAY.order), R.pick(SAY.offer)], steps: ['May I … ? / Can I … ? → asking permission.', TR('permission: “May I …?” (I want to do something); request: “Could you …?” (you do something for me)')] });
    if (form === 'req') return mk(R, { q: 'Which sentence is a polite request?', a: R.pick(SAY.req), w: [R.pick(SAY.order), R.pick(SAY.offer), R.pick(SAY.stat)], steps: ['Could you please … ? / Would you please … ? → a polite request.', TR('a polite request asks someone else to do something and has “please”, “could” or “would”; an order only commands')] });
    const i = R.ri(0, OCC7.length - 1), [sit, a] = OCC7[i], bad = OCCX.filter(p => p.includes(a)).flat();
    return mk(R, { q: `What will you say?\n${sit}`, a, w: R.shuffle(OCC7.filter((_, j) => j !== i).map(x => x[1]).filter(x => !bad.includes(x))), steps: [`${sit} → “${a}”`, TR('match the words to the feeling of the moment: a wish before (all the best, safe journey), joy after (congratulations), comfort when things go wrong (better luck, get well soon)')] });
  });
  putE(LE, 'e7ExprMore');

  /* ── Everyday English: clock — elapsed time, time pattern, quarter / half, read the clock face ── */
  const tAdd = (h, m, d) => { const t = (h % 12) * 60 + m + d, hh = Math.floor(((t % 720) + 720) % 720 / 60), mm = ((t % 60) + 60) % 60; return [hh === 0 ? 12 : hh, mm]; };
  const dur = d => d < 60 ? `${d} minutes` : `${Math.floor(d / 60)} hour${d >= 120 ? 's' : ''}${d % 60 ? ` ${d % 60} minutes` : ''}`;
  function clockFig(h, m) {
    let s = '<circle cx="90" cy="90" r="82" fill="#fff" stroke="#333" stroke-width="3"/>';
    for (let k = 1; k <= 12; k++) { const a = k * Math.PI / 6; s += `<text x="${(90 + 66 * Math.sin(a)).toFixed(1)}" y="${(95 - 66 * Math.cos(a)).toFixed(1)}" font-family="Arial, sans-serif" font-size="14" text-anchor="middle">${k}</text>`; }
    const ha = ((h % 12) * 30 + m * 0.5) * Math.PI / 180, ma = m * 6 * Math.PI / 180;
    s += `<line x1="90" y1="90" x2="${(90 + 40 * Math.sin(ha)).toFixed(1)}" y2="${(90 - 40 * Math.cos(ha)).toFixed(1)}" stroke="#333" stroke-width="5" stroke-linecap="round"/>`;
    s += `<line x1="90" y1="90" x2="${(90 + 62 * Math.sin(ma)).toFixed(1)}" y2="${(90 - 62 * Math.cos(ma)).toFixed(1)}" stroke="#1565c0" stroke-width="3" stroke-linecap="round"/><circle cx="90" cy="90" r="4" fill="#333"/>`;
    return `<svg class="qfig" viewBox="0 0 180 180" width="180" height="180" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  }
  const QH = [['a quarter of an hour', 15], ['half an hour', 30], ['three quarters of an hour', 45], ['an hour and a quarter', 75], ['an hour and a half', 90], ['two hours and a quarter', 135], ['two and a half hours', 150]];
  const ELC = [['The school assembly started at {t} and lasted {d}. At what time did it end?'], ['The bus left the depot at {t}. It reached the village {d} later. At what time did it reach?'], ['Mother put the cake in the oven at {t}. It must bake for {d}. When should she take it out?'], ['The match began at {t} and went on for {d}. When did it end?']];
  defL('e7ClockMore', 'Clock — elapsed time, time pattern, quarter and half hours, read the clock', (R, Lv) => {
    const form = Lv === 1 ? R.pick(['face', 'qh', 'elap']) : Lv === 2 ? R.pick(['face', 'elap', 'pat', 'qh']) : R.pick(['elap', 'long', 'pat', 'face']);
    const h = R.ri(1, 12), m = R.ri(0, 11) * 5;
    if (form === 'face') { const sw = m === 0 ? null : tm(m / 5, (h * 5) % 60), w = [sw, tm(hr(h + 1), m), tm(h, (60 - m) % 60), tm(hr(h - 1), m), tm(h, (m + 30) % 60)].filter(Boolean);
      return mk(R, { fig: clockFig(h, m), q: 'What time does the clock show?', a: tm(h, m), w, steps: [`The short hand is ${m > 0 ? `just past ${h}` : `at ${h}`} → hour ${h}; the long hand is at ${m === 0 ? 12 : m / 5} → ${m} minutes.`, `Time = ${tm(h, m)} (${phrase(h, m)})`, TR('short hand = hour (take the number it has just passed), long hand = minutes (number × 5)')] }); }
    if (form === 'qh') { const [p, v] = R.pick(QH); return mk(R, { q: `How many minutes are there in ${p}?`, a: `${v} minutes`, w: [v + 15, v - 15, v + 30, v * 2].filter(x => x > 0 && x !== v).map(x => `${x} minutes`), steps: [`quarter = 15 minutes, half = 30 minutes, hour = 60 minutes`, `${p} = ${v} minutes`, TR('a quarter is one fourth of 60 = 15 minutes; add the parts')] }); }
    if (form === 'pat') { const st = R.pick([5, 10, 15, 20, 25, 30]), ts = [0, 1, 2, 3, 4].map(k => tAdd(h, m, st * k)), a = tm(...ts[4]);
      return mk(R, { q: `Find the next time in the pattern.\n${ts.slice(0, 4).map(x => tm(...x)).join(', ')}, ?`, a, w: [tm(...tAdd(h, m, st * 5)), tm(...tAdd(h, m, st * 4 - 5)), tm(...tAdd(h, m, st * 4 + 5)), tm(...tAdd(h, m, st * 4 + 60))], steps: [`Each time is ${st} minutes after the one before.`, `${tm(...ts[3])} + ${st} minutes = ${a}`, TR('find the gap between two times first; take care when the minutes cross 60')] }); }
    const d = R.pick([15, 20, 25, 30, 35, 40, 45, 50, 75, 90]), [eh, em] = tAdd(h, m, d);
    if (form === 'long') { return mk(R, { q: `A film began at ${tm(h, m)} and ended at ${tm(eh, em)} on the same day. How long was the film?`, a: `${d} minutes`, w: [d + 10, d - 10, d + 60, d + 30].filter(x => x > 0 && x !== d).map(x => `${x} minutes`), steps: [`From ${tm(h, m)} to ${tm(eh, em)} = ${dur(d)}${d >= 60 ? ` = ${d} minutes` : ''}`, TR('first go to the next full hour, then add the rest')] }); }
    const ctx = R.pick(ELC)[0].replace('{t}', tm(h, m)).replace('{d}', dur(d)), a = tm(eh, em);
    return mk(R, { q: ctx, a, w: [tm(...tAdd(h, m, d + 10)), tm(...tAdd(h, m, d - 10)), tm(...tAdd(h, m, d + 60)), tm(...tAdd(h, m, d - 60))].filter(x => x !== a), steps: [`${tm(h, m)} + ${dur(d)} = ${a}`, TR('add the minutes first; if they reach 60 or more, take away 60 and add 1 to the hour')] });
  });
  putE(LE, 'e7ClockMore');

  /* ── Puzzles: animal name hidden across the words of a sentence ── */
  const HIDE7 = [['The cab at the gate is ours.', 'bat'], ['I saw a cow lying near the road.', 'owl'], ['Please stop, I go now.', 'pig'], ['We met him a year ago at the fair.', 'goat'], ['Her attic is full of old boxes.', 'rat'],
    ['Come back the next day.', 'hen'], ['Give me a pen, please.', 'ape'], ['The tree looks very old.', 'eel'], ['Eric owns a red bike.', 'cow'], ['Fill the mug with milk.', 'emu'], ['Ravi can tell the time.', 'ant'],
    ['Be a real friend.', 'bear'], ['The music attracted us.', 'cat'], ['Go to a doctor today.', 'toad'], ['These all belong to me.', 'seal'], ['Did Ravi do good work?', 'dog']];
  const ANIM7 = ['bat', 'owl', 'pig', 'goat', 'rat', 'hen', 'ape', 'eel', 'cow', 'emu', 'ant', 'bear', 'cat', 'toad', 'seal', 'dog', 'lion', 'tiger', 'fox', 'yak', 'deer', 'frog', 'duck', 'crow', 'mole', 'wolf', 'lamb', 'mule', 'hare', 'camel', 'zebra', 'horse'];
  defL('e7HideSent', 'Hidden word — the animal name hidden across the words of a sentence', (R) => {
    const [s, a] = R.pick(HIDE7), flat = s.toLowerCase().replace(/[^a-z]/g, '');
    if (!flat.includes(a)) return null;
    const w = R.shuffle(ANIM7.filter(x => x !== a && !flat.includes(x)));
    const at = flat.indexOf(a); let pos = 0; const parts = s.split(' ').map(word => { const p = word.toLowerCase().replace(/[^a-z]/g, ''), st = pos; pos += p.length; return [word, st, st + p.length]; });
    const span = parts.filter(([, x, y]) => y > at && x < at + a.length).map(p => p[0]).join(' ');
    return mk(R, { q: `An animal’s name is hidden in this sentence (it may run across two words). Which animal is it?\n${s}`, a: cap(a), w: w.map(cap), steps: [`“${span}” → ${a.toUpperCase()}`, TR('join the end of one word to the start of the next and read the letters together')] });
  });
  putE(LE, 'e7HideSent');

  /* ── Everyday English: games and sports ── */
  const GAME7 = [['cricket', 11], ['football', 11], ['hockey', 11], ['kabaddi', 7], ['kho-kho', 9], ['volleyball', 6], ['basketball', 5]];
  const GIN = ['chess', 'carrom', 'ludo', 'table tennis', 'snakes and ladders'], GOUT = ['cricket', 'football', 'hockey', 'kho-kho', 'kabaddi'];
  const GEQ = [['a shuttlecock and a racket', 'badminton'], ['a striker and coins on a square board', 'carrom'], ['a bat, a ball and stumps', 'cricket'], ['a curved stick and a hard ball', 'hockey'],
    ['a king, a queen and bishops on a board of 64 squares', 'chess'], ['a ring with a net, high on a pole', 'basketball'], ['two wooden poles at the ends of the field', 'kho-kho'], ['dice and coloured counters', 'ludo']];
  const GPL = [['raider', 'kabaddi'], ['wicketkeeper', 'cricket'], ['chaser', 'kho-kho'], ['bowler', 'cricket'], ['goalkeeper', 'football'], ['shuttler', 'badminton']];
  const GJ = ['cricket', 'football', 'hockey', 'kabaddi', 'volleyball', 'basketball', 'chess', 'carrom', 'badminton', 'ludo'];
  defL('e7Games', 'Games — jumbled name, indoor / outdoor, equipment, players in a team, player names', (R, Lv) => {
    const form = Lv === 1 ? R.pick(['jum', 'equip', 'odd']) : R.pick(['jum', 'equip', 'odd', 'num', 'player']);
    if (form === 'jum') { const g = R.pick(GJ); let j = R.shuffle([...g]).join(''); for (let t = 0; t < 9 && j === g; t++) j = R.shuffle([...g]).join('');
      return mk(R, { q: `Rearrange the letters to get the name of a game.\n${j.toUpperCase()}`, a: g, w: R.shuffle(GJ.filter(x => x !== g && Math.abs(x.length - g.length) <= 1)).concat(R.shuffle(GJ.filter(x => x !== g && Math.abs(x.length - g.length) > 1))).slice(0, 3), steps: [`${j.toUpperCase()} → ${g.toUpperCase()}`, TR('count the letters first — the answer must use all of them, each once')] }); }
    if (form === 'odd') { const inn = R.r() < 0.5, three = pickN(R, inn ? GIN : GOUT, 3), odd = R.pick(inn ? GOUT : GIN);
      return mk(R, { q: 'Pick out the odd one out.', a: odd, w: three, steps: [`${three.join(', ')} are ${inn ? 'indoor' : 'outdoor'} games; ${odd} is ${inn ? 'an outdoor' : 'an indoor'} game.`, TR('ask “Is it played in a room or on a ground?”')] }); }
    if (form === 'num') { const [g, n] = R.pick(GAME7);
      return mk(R, { q: `How many players of one team play on the field at a time in ${g}?`, a: String(n), w: [5, 6, 7, 9, 11, 12].filter(x => x !== n).map(String), steps: [`${g}: ${n} players`, TR('cricket, football, hockey 11; kho-kho 9; kabaddi 7; volleyball 6; basketball 5')] }); }
    if (form === 'player') { const [p, g] = R.pick(GPL), w = R.shuffle([...new Set(GPL.map(x => x[1]).concat(['chess', 'carrom']))].filter(x => x !== g && !(p === 'goalkeeper' && x === 'hockey')));
      return mk(R, { q: `In which game is there a ‘${p}’?`, a: g, w, steps: [`${p} → ${g}`, TR('think of what the player does: a raider raids (kabaddi), a chaser chases (kho-kho), a bowler bowls (cricket)')] }); }
    const [e, g] = R.pick(GEQ);
    return mk(R, { q: `Which game is played with ${e}?`, a: g, w: R.shuffle(GEQ.filter(x => x[1] !== g)).map(x => x[1]), steps: [`${e} → ${g}`, TR('find the one thing that only this game uses (shuttlecock, striker, stumps)')] });
  });
  putE(LE, 'e7Games');

})(this);
