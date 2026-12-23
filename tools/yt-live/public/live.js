// 📺 NKs Live Class — the page OBS streams (see ../server.cjs). Runs by itself from the schedule.
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  // 🎬 recorded video (?rec=ID): DRY = a first silent pass that only collects the voice lines (made before recording)
  const P = new URLSearchParams(location.search), REC = P.has('rec');
  let DRY = false, LINES = [], J = null;
  const sleep = ms => DRY ? Promise.resolve() : new Promise(r => setTimeout(r, ms));
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const api = (p, o) => fetch(p, o).then(r => r.json());

  // fit the 1920×1080 stage into the window (OBS: exactly 1920×1080)
  const fit = () => { const k = Math.min(innerWidth / 1920, innerHeight / 1080); $('stage').style.transform = `scale(${k})`; };
  addEventListener('resize', fit); fit();

  let S = {}, COURSES = [], run = null, chatSeq = 0, C = null, EN = false, EXAM = false;
  const T = (mr, en) => (EN ? en : mr);

  // ── engine (the same files as the app's engine pack, loaded from this PC) ──
  async function loadEngine() {
    for (const f of await api('/api/engine-files')) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = '/engine/' + f; s.onload = ok; s.onerror = () => no(new Error(f)); document.head.appendChild(s); });
  }
  function partsFor(c) {
    const ex = c.exam, en = c.lang === 'en', cat = ENGINE.catalog(ex)[0], names = cat.subjects.map(s => s.subject), n = +S.count || 20;
    if (ex === '4' || ex === '7') {
      const eng = (cat.subjects.find(s => s.subject === 'English')?.lessons || []).map(l => l.name).filter(x => en || !/^English medium/i.test(x));
      const p = en ? [['English', 5, 'en', eng], ['गणित', 8, 'en'], ['बुद्धिमत्ता', 7, 'en']]
        : [['मराठी', 3, 'mr'], ['गणित', 7, c.lang === 'semi' ? 'semix' : 'mr'], ['English', 3, 'mr', eng], ['बुद्धिमत्ता', 7, 'mr']];
      const k = n / 20; return p.map(([subject, cnt, lang, lessons]) => ({ subject, count: Math.max(1, Math.round(cnt * k)), lang, lessons }));
    }
    let subs = ENGINE.profile?.(ex)?.subjects?.[en ? 'en' : 'mr'] || names;
    subs = subs.filter(s => names.includes(s) && !(en && s === 'मराठी'));
    const base = Math.floor(n / subs.length); let extra = n - base * subs.length;
    return subs.map(subject => ({ subject, count: base + (extra-- > 0 ? 1 : 0), lang: en ? 'en' : 'mr' }));
  }
  // one lesson only (a demo: /live?test=sch4-mr&lesson=अपूर्णांक 1)
  function lessonParts(c, les) {
    for (const s of ENGINE.catalog(c.exam)[0].subjects) {
      const l = s.lessons.find(x => x.name.startsWith(les) || (x.name_en || '').startsWith(les)); if (!l) continue;
      const lang = c.lang === 'en' ? 'en' : c.lang === 'semi' && s.subject === 'गणित' ? 'semix' : 'mr';
      return [{ subject: s.subject, count: +S.count || 20, lang, lessons: [l.name] }];
    }
    return null;
  }
  async function makeQs(c, slotId, les) {
    const out = [], parts = (les && lessonParts(c, les)) || partsFor(c);
    // a lesson demo shows the kinds that already have the experienced teacher, taking turns
    if (les && parts[0]?.lessons && ENGINE.teachKinds) {
      const p = parts[0], cat = ENGINE.catalog(c.exam)[0].subjects.find(s => s.subject === p.subject).lessons.find(l => l.name === p.lessons[0]);
      const ks = cat.kinds.map(k => k.key).filter(k => ENGINE.teachKinds().includes(k));
      if (ks.length) {
        const per = Math.ceil(p.count / ks.length), lists = await Promise.all(ks.map(key => ENGINE.kindPractice({ exam: c.exam, subject: p.subject, key, level: 2, lang: p.lang, count: per })));
        for (let i = 0; i < per; i++) for (const l of lists) if (l[i]) out.push({ ...l[i], subject: p.subject });
        return out;
      }
    }
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i], part = { subject: p.subject, count: p.count, ...(p.lessons ? { lessons: p.lessons } : {}) };
      try { out.push(...(await ENGINE.paper({ exam: c.exam, lang: p.lang, level: 3, parts: [part], seed: `live|${slotId}|${c.key}|${i}` })).map(q => ({ ...q, subject: q.subject || p.subject }))); }
      catch (e) { console.warn('paper', p.subject, e); }
    }
    return out.filter(q => q && q.question && q.options && q.answer);
  }

  // ── voice: the server makes the MP3 (Edge voice), the page plays it; the teacher's mouth moves while it plays ──
  // the voice follows the words: an English line in a Marathi live is read by the English voice (and the other way)
  const langOf = t => { const s = String(t || ''), dev = (s.match(/[ऀ-ॿ]/g) || []).length, lat = (s.match(/[A-Za-z]/g) || []).length; return dev === 0 && lat === 0 ? (EN ? 'en' : 'mr') : lat > dev ? 'en' : 'mr'; };
  const sayUrl = (t, l) => `/api/tts?l=${l}&t=${encodeURIComponent(t)}`;
  const pre = t => { const l = langOf(t), s = speakable(t, l === 'en'); if (s) fetch(sayUrl(s, l)).catch(() => {}); };
  async function say(t, show = true) {
    const l = langOf(t); t = speakable(t, l === 'en'); if (!t) return;
    if (DRY) { LINES.push([l, t]); return; }
    if (window.__CAP) window.__CAP.push({ t: Date.now() - window.__T0 + 1500, text: t });   // captions for YouTube (the words of the video)
    if (show) $('t-say').textContent = t.length > 120 ? t.slice(0, 118) + '…' : t;
    const a = new Audio(sayUrl(t, l) + '&now=1');
    $('teacher').classList.add('talk');
    try { await new Promise(ok => { a.onended = ok; a.onerror = ok; a.play().catch(ok); setTimeout(ok, 60000); }); } finally { $('teacher').classList.remove('talk'); }
  }
  // what the voice reads: maths signs as words, no TeX / markdown
  function speakable(s, en = EN) {
    let t = String(s || '').replace(/NKs\s*Edu\s*Orbit/gi, en ? 'N K S Edu Orbit' : 'एन के एस एज्यु ऑर्बिट').replace(/NKs\s*Edu/gi, en ? 'N K S Education' : 'एन के एस एज्युकेशन').replace(/\*\*/g, '').replace(/\$+/g, '').replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, en ? '$1 over $2' : '$1 छेद $2').replace(/\\times/g, '×').replace(/\\div/g, '÷').replace(/\\[a-z]+/gi, ' ').replace(/[{}]/g, '');
    const W = en ? { '×': ' times ', '÷': ' divided by ', '=': ' equals ', '→': ', then ', '−': ' minus ', '+': ' plus ', '%': ' percent', '₹': ' rupees ', '²': ' squared', '³': ' cubed', '√': ' square root of ', '≠': ' is not ', '½': ' one half ', '¼': ' one quarter ', '¾': ' three quarters ', '>': ' greater than ', '<': ' less than ' }
      : { '×': ' गुणिले ', '÷': ' भागिले ', '=': ' बरोबर ', '→': ', मग ', '−': ' वजा ', '+': ' अधिक ', '%': ' टक्के', '₹': ' रुपये ', '²': ' चा वर्ग', '³': ' चा घन', '√': ' वर्गमूळ ', '≠': ' बरोबर नाही ', '½': ' अर्धा ', '¼': ' पाव ', '¾': ' पाऊण ', '>': ' पेक्षा मोठा ', '<': ' पेक्षा लहान ' };
    // fractions: "3 छेद 4" (owner 2026-12-03 / 12-15: never "बटा"); a mixed number "4 3/4" → "4 पूर्णांक 3 छेद 4"
    t = t.replace(/(\d)\s*-\s*(\d)/g, '$1 − $2').replace(/(\d+)\s+(\d+)\s*\/\s*(\d+)/g, en ? '$1 and $2 over $3' : '$1 पूर्णांक $2 छेद $3').replace(/(\d+)\s*\/\s*(\d+)/g, en ? '$1 over $2' : '$1 छेद $2');
    // units after a number are read in full (owner 2026-12-15: "मी" was read as "I", "सेमी" as "से मी")
    const U = en ? [['sq\\.?\\s*cm', 'square centimetres'], ['sq\\.?\\s*m', 'square metres'], ['cm', 'centimetres'], ['mm', 'millimetres'], ['km', 'kilometres'], ['kg', 'kilograms'], ['ml', 'millilitres'], ['m', 'metres'], ['g', 'grams'], ['l', 'litres'], ['hrs?', 'hours'], ['mins?', 'minutes'], ['secs?', 'seconds']]
      : [['चौ\\.?\\s*से\\.?\\s*मी\\.?', 'चौरस सेंटीमीटर'], ['चौ\\.?\\s*मी\\.?', 'चौरस मीटर'], ['घ\\.?\\s*से\\.?\\s*मी\\.?', 'घन सेंटीमीटर'], ['घ\\.?\\s*मी\\.?', 'घन मीटर'], ['से\\.?\\s*मी\\.?', 'सेंटीमीटर'], ['मि\\.?\\s*मी\\.?', 'मिलिमीटर'], ['कि\\.?\\s*मी\\.?', 'किलोमीटर'], ['कि\\.?\\s*ग्रॅ\\.?(?:म)?', 'किलोग्रॅम'], ['मि\\.?\\s*ली\\.?', 'मिलिलीटर'], ['ग्रॅ\\.?', 'ग्रॅम'], ['ली\\.?', 'लीटर'], ['लि\\.?', 'लीटर'], ['मी\\.?', 'मीटर'], ['मि\\.?', 'मिनिटे'], ['से\\.?', 'सेकंद']];
    // the Marathi voice drops a lone English letter ("पर्याय B" was read without B / D): say the letters in Devanagari
    if (!en) t = t.replace(/(^|[^A-Za-z])([A-D])(?![A-Za-z])/g, (m, p, k) => p + { A: 'ए', B: 'बी', C: 'सी', D: 'डी' }[k]);
    for (const [a, b] of U) t = t.replace(new RegExp(`(\\d)\\s*${a}(?![\\u0900-\\u097FA-Za-z])`, en ? 'gi' : 'g'), `$1 ${b}`);
    for (const [k, v] of Object.entries(W)) t = t.split(k).join(v);
    return t.replace(/_{2,}/g, en ? ' blank ' : ' रिकामी जागा ').replace(/\s+/g, ' ').trim();
  }

  // ── chat: viewers answer A / B / C / D (or 1–4, अ ब क ड) ──
  const LET = { a: 'A', b: 'B', c: 'C', d: 'D', '1': 'A', '2': 'B', '3': 'C', '4': 'D', 'अ': 'A', 'ब': 'B', 'क': 'C', 'ड': 'D' };
  let votes = null, board = {};
  async function readChat() {
    try {
      const j = await api('/api/chat?since=' + chatSeq); chatSeq = j.seq;
      if (!votes) return;
      for (const m of j.msgs) {
        const k = LET[(String(m.text).trim().match(/^[\(\[]?([abcd1-4]|अ|ब|क|ड)(?![a-z])/i) || [])[1]?.toLowerCase()];
        if (!k || votes.by.has(m.name)) continue;
        votes.by.set(m.name, k); votes.n[k]++; votes.order.push({ name: m.name, k });
      }
      paintVotes();
    } catch { /* the chat is optional */ }
  }
  function paintVotes(right) {
    if (REC) return;   // a recorded video has no chat
    const n = votes ? votes.n : { A: 0, B: 0, C: 0, D: 0 }, tot = Object.values(n).reduce((a, b) => a + b, 0);
    $('t-votes').textContent = tot ? T(`💬 तुमची उत्तरे (${tot})`, `💬 Your answers (${tot})`) : T('💬 Comment मध्ये उत्तर लिहा: A / B / C / D', '💬 Comment your answer: A / B / C / D');
    $('bars').innerHTML = ['A', 'B', 'C', 'D'].map(k => `<div class="bar ${right === k ? 'right' : ''}"><span>${k}</span><i style="width:${tot ? Math.round(n[k] * 300 / tot) : 4}px"></i><em>${tot ? Math.round(n[k] * 100 / tot) + '%' : ''}</em></div>`).join('');
  }

  // ── screens ──
  function header(i, n) {
    $('course').textContent = C ? (C.name) : '';
    $('qno').textContent = i == null ? '' : T(`प्रश्न ${i + 1}/${n}`, `Q ${i + 1}/${n}`);
  }
  const img = src => src ? `<img class="qimg" src="${esc(src)}" alt="">` : '';
  function render(el) { try { window.MATH?.renderElement?.(el); } catch { /* plain text */ } }
  const subjName = s => EN ? (ENGINE.nameEn?.(s) || s) : s;
  function showQuestion(q) {
    const c = $('card'); c.className = 'panel qcard';
    const opts = ['A', 'B', 'C', 'D'].map(k => `<div class="opt" data-k="${k}"><b>${k}</b><span>${q.option_images?.[k] ? `<img src="${esc(q.option_images[k])}" alt="">` : ''}${esc(q.options[k] ?? '')}</span></div>`).join('');
    const long = String(q.question).length > 160;
    c.innerHTML = `<div><span class="subj">${esc(subjName(q.subject))}</span><span class="lesson">${esc(EN ? (ENGINE.nameEn?.(q.lesson) || q.lesson || '') : q.lesson || '')}</span></div>
      <div class="qtext ${long ? 'small' : ''}">${esc(q.question)}</div>${img(q.image)}<div class="opts">${opts}</div>
      <div class="hint">${REC ? T('⏸ व्हिडिओ थांबवा आणि आधी स्वतः सोडवा', '⏸ Pause the video and solve it yourself first') : T('💬 उत्तर comment मध्ये लिहा — A, B, C किंवा D', '💬 Write your answer in the comments — A, B, C or D')}</div>
      <div class="timer"><i id="tbar"></i><span id="tsec"></span></div>`;
    render(c);
    // a long question: smaller letters first (not under 30px), then it scrolls slowly while it is read
    const qt = c.querySelector('.qtext'); let fs = long ? 36 : 44;
    const over = () => qt.scrollHeight > qt.clientHeight + 2;
    while (over() && fs > 30) { fs -= 2; qt.style.fontSize = fs + 'px'; }
  }
  // 🎵 soft music while the clock runs (owner 2026-12-15): made here by the browser (Web Audio), so no song,
  // no copyright claim on YouTube. A calm 4-chord pad + a light pluck + a soft tick each second (louder in the last 10 s).
  // Low while the teacher reads the question, a little up after.
  const MUSIC = (() => {
    let ctx = null;
    const CH = [[220, 277.18, 329.63], [196, 246.94, 293.66], [174.61, 220, 261.63], [196, 246.94, 293.66]];
    function start(sec) {
      if (DRY) return { up() {}, stop() {} };
      try { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume?.(); } catch { return { up() {}, stop() {} }; }
      const t0 = ctx.currentTime + 0.05, end = t0 + sec, master = ctx.createGain(), lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 1400; lp.connect(master); master.connect(ctx.destination);
      // owner 2026-12-21: the music was too soft to hear while the clock runs → louder (REC: the clock runs alone, no voice)
      master.gain.setValueAtTime(0, t0); master.gain.linearRampToValueAtTime(REC ? 0.22 : 0.05, t0 + 2);
      const note = (f, at, dur, vol, type = 'triangle', to = lp) => {
        const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + Math.min(0.6, dur / 4)); g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
        o.connect(g); g.connect(to); o.start(at); o.stop(at + dur + 0.05);
      };
      for (let t = t0, i = 0; t < end; t += 4, i++) {
        const c = CH[i % 4], d = Math.min(4.2, end - t + 0.2);
        c.forEach(f => note(f, t, d, 0.18));                                  // the pad
        [0, 1, 2, 1, 2, 1, 0, 2].forEach((k, j) => { if (t + j * 0.5 < end) note(c[k] * 2, t + j * 0.5, 0.45, 0.07, 'sine'); });   // the pluck
      }
      for (let s = 1; s < sec; s++) { const at = t0 + s; note(s >= sec - 10 ? 1760 : 1320, at, 0.06, s >= sec - 10 ? 0.25 : 0.08, 'sine', master); }   // the tick
      return {
        up() { const n = ctx.currentTime; master.gain.cancelScheduledValues(n); master.gain.setValueAtTime(master.gain.value, n); master.gain.linearRampToValueAtTime(REC ? 0.3 : 0.11, n + 1.5); },
        stop() { const n = ctx.currentTime; master.gain.cancelScheduledValues(n); master.gain.setValueAtTime(master.gain.value, n); master.gain.linearRampToValueAtTime(0, n + 1); setTimeout(() => { try { master.disconnect(); } catch { /* gone */ } }, 1500); },
      };
    }
    return { start };
  })();

  async function timer(sec, token) {
    if (DRY) return;
    const bar = $('tbar'), lab = $('tsec'), t0 = Date.now();
    while (Date.now() - t0 < sec * 1000) {
      if (run !== token) return;
      const left = sec - (Date.now() - t0) / 1000;
      if (bar) bar.style.transform = `scaleX(${Math.max(0, left / sec)})`;
      const qt = document.querySelector('#card .qtext'), el = (Date.now() - t0) / 1000;
      if (qt && qt.scrollHeight > qt.clientHeight + 2) qt.scrollTop = (qt.scrollHeight - qt.clientHeight) * Math.min(1, Math.max(0, (el - 4) / (sec * 0.55))); if (lab) lab.textContent = `⏱ ${Math.ceil(left)}s`;
      await sleep(250);
    }
  }
  function reveal(q) {
    document.querySelectorAll('.opt').forEach(o => o.classList.add(o.dataset.k === q.answer ? 'right' : 'dim'));
    paintVotes(q.answer);
    if (REC) return [];
    const ok = votes ? votes.order.filter(v => v.k === q.answer) : [];
    for (const v of ok) board[v.name] = (board[v.name] || 0) + 1;
    $('firsts').innerHTML = ok.length ? `<b>${T('🏅 आधी बरोबर उत्तर:', '🏅 First right answers:')}</b>` + ok.slice(0, 5).map((v, i) => `<div>${i + 1}. ${esc(v.name)}</div>`).join('') : '';
    return ok;
  }
  // the explanation → the board's steps (the engine writes "1. …" lines and a "युक्ती / Trick" line)
  function stepsOf(q) {
    // 👩‍🏫 the experienced teacher (engine kindTeach.js): understand → way 1 with this question's numbers → way 2 → mistake → paper tip
    const t = q.teach;
    if (t && Array.isArray(t.steps) && t.steps.length) {
      const qe = langOf(q.question) === 'en', L = qe ? { idea: 'Understand', easy: 'Way 2 — quick', trap: 'Common mistake', tip: 'In the paper' } : { idea: 'समजून घ्या', easy: 'पद्धत 2 — तोंडी', trap: 'नेहमीची चूक', tip: 'परीक्षेत' };
      return [
        ...(t.idea ? [{ t: t.idea, kind: 'idea', lab: L.idea, trick: true }] : []),
        ...t.steps.slice(0, REC ? 5 : 99).map(s => ({ t: s, kind: 'step' })),   // a test video: the main steps only (shorter)
        ...(t.easy ? [{ t: t.easy, kind: 'trick', lab: L.easy, trick: true }] : []),
        ...(t.trap ? [{ t: t.trap, kind: 'trap', lab: L.trap, trick: true }] : []),
        ...(t.tip && !REC ? [{ t: t.tip, kind: 'tip', lab: L.tip, trick: true }] : []),
      ];
    }
    const lines = String(q.explanation || '').split(/\n\s*\*\*👩‍🏫/)[0].split('\n').map(x => x.trim()).filter(Boolean);
    const out = [];
    for (const l of lines) {
      if (/^(उत्तर|Answer)\s*:/i.test(l) || /^\*\*.*\*\*$/.test(l)) continue;
      const t = l.replace(/^\d+[.)]\s*/, '').replace(/\*\*/g, '');
      // the experienced teacher's lines (the engine's "शिक्षक सांगतात" block): why / easy way / the usual mistake
      const kind = /^(युक्ती|सोपी पद्धत|तोंडी पद्धत|Trick|Tip|Easy way|Quick way)\s*[:：]/i.test(t) ? 'trick'
        : /^(समजून घ्या|Why|Understand)\s*[:：]/i.test(t) ? 'idea'
        : /^(नेहमीची चूक|लक्ष ठेवा|लक्षात ठेवा|Common mistake|Careful|Remember)\s*[:：]/i.test(t) ? 'trap' : 'step';
      out.push({ t, kind, trick: kind !== 'step' });
    }
    if (q.trick && !out.some(s => s.kind === 'trick')) out.push({ t: `${T('युक्ती', 'Trick')}: ${q.trick}`, kind: 'trick', trick: true });
    const steps = out.filter(x => x.kind === 'step').slice(0, 6), extra = ['idea', 'trick', 'trap'].map(k => out.find(x => x.kind === k)).filter(Boolean);
    return [...steps, ...extra];
  }
  // the exact words of a question (used to speak AND to make the voice early, so nothing waits during the live)
  function readOf(q) {
    if (REC) return String(q.question);   // owner 2026-12-21: the teacher reads the question only; the options are on the screen
    const short = ['A', 'B', 'C', 'D'].every(k => String(q.options[k] ?? '').length <= 28), qe = langOf(q.question) === 'en';
    return String(q.question) + (short ? ' ' + ['A', 'B', 'C', 'D'].map(k => `${qe ? 'option' : 'पर्याय'} ${k}, ${q.options[k]}.`).join(' ') : '');
  }
  function talkOf(q) {
    const st = stepsOf(q), qe = langOf(q.question + ' ' + (q.explanation || '')) === 'en', TT = (mr, en) => (qe ? en : mr);
    return { st, TT, ans: TT(`बरोबर उत्तर आहे ${q.answer}. ${q.options[q.answer] ?? ''}`, `The right answer is ${q.answer}. ${q.options[q.answer] ?? ''}`), lines: st.map((x, i) => lead(i, st, TT) + x.t) };
  }
  // make every voice line of these questions now, one after another (the server keeps them on disk)
  const warmed = new Set();
  async function warm(qs, stop) {
    for (const q of qs) for (const t of [readOf(q), ...(({ ans, lines }) => [ans, ...lines])(talkOf(q))]) {
      if (stop && stop()) return;
      const l = langOf(t), sp = speakable(t, l === 'en'); if (!sp || warmed.has(l + sp)) continue;
      try { await fetch(sayUrl(sp, l)); warmed.add(l + sp); } catch { /* next */ }
    }
  }
  async function explain(q, token) {
    const c = $('card'), { st, TT, ans: ansLine, lines } = talkOf(q), ans = `${q.answer}) ${q.options[q.answer] ?? ''}`;
    c.className = 'panel board';
    c.innerHTML = `<h2>✍️ ${T('उत्तर कसं आलं? चला समजून घेऊ', "How do we get it? Let's understand")}</h2>
      <div class="q-mini">${esc(String(q.question).replace(/\s+/g, ' ').slice(0, 200))}</div>
      ${q.image ? `<img class="bimg" src="${esc(q.image)}" alt="">` : ''}<div class="ans">${T('बरोबर उत्तर', 'Right answer')}: <b>${esc(ans)}</b></div>
      <ul class="steps">${(() => { let n = 0; return st.map(s => `<li class="${s.trick ? 'trick ' + s.kind : ''}"><span class="n">${{ trick: '💡', idea: '🧠', trap: '⚠️', tip: '🎯' }[s.kind] || ++n}</span>${s.lab ? `<b class="lab">${esc(s.lab)}:</b> ` : ''}${esc(s.t)}</li>`).join(''); })()}</ul>`;
    render(c);
    const lis = [...c.querySelectorAll('.steps li')], ul = c.querySelector('.steps');
    const follow = li => { const over = li.offsetTop + li.offsetHeight - (ul.scrollTop + ul.clientHeight); if (over > 0) ul.scrollTo({ top: ul.scrollTop + over + 16, behavior: 'smooth' }); };
    await say(ansLine);
    for (let i = 0; i < st.length; i++) {
      if (run !== token) return;
      lis.forEach(l => l.classList.remove('now')); lis[i].classList.add('on', 'now'); follow(lis[i]);
      await say(lines[i]);
      await sleep(350);
    }
    if (!st.length) await sleep(4000);
    lis.forEach(l => l.classList.remove('now'));
    await sleep(1200);
  }
  // 🧑‍🏫 a question TYPE taught the same way as in the app's notes (owner 2026-12-17: one teaching, used everywhere):
  // the type's solved demo (ENGINE.demo), each step with its picture and board lines, the teacher says every line; once per type per class
  const typeDone = new Set();
  async function teachType(q, token) {
    const lang = langOf(q.question) === 'en' ? 'en' : 'mr', items = window.ENGINE?.demo?.items?.(q.key, lang) || [];
    if (!items.length || typeDone.has(q.key)) return; typeDone.add(q.key);
    const d = items[0].demo, c = $('card'), TT = (mr, en) => (lang === 'en' ? en : mr), strip = x => String(x || '').replace(/\*\*/g, '');
    await say(TT('आता हा प्रकार नीट शिकूया, म्हणजे पुढच्या वेळी असा प्रश्न चुकणार नाही.', "Now let's learn this type properly, so you never miss it again."));
    for (const st of d.steps || []) {
      if (run !== token) return;
      c.className = 'panel board';
      c.innerHTML = `<h2>🧑‍🏫 ${esc(items[0].title)}</h2><div class="q-mini">${esc(strip(d.q))}${d.opts ? '<br>' + ['A', 'B', 'C', 'D'].map(k => `${k}) ${esc(d.opts[k])}`).join(' &nbsp; ') : ''}</div>
        <h3 style="margin:10px 0">${esc(st.h)}</h3>${/^<svg[\s>]/.test(st.svg || '') ? `<div class="demo-fig" style="background:#fff;border-radius:12px;padding:10px;display:inline-block;color:#222">${st.svg}</div>` : ''}
        <ul class="steps">${(st.board || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
      render(c);
      for (const t of st.say || []) { if (run !== token) return; await say(strip(t)); }
      const lis = [...c.querySelectorAll('.steps li')];
      for (let i = 0; i < lis.length; i++) { if (run !== token) return; lis[i].classList.add('on', 'now'); await say(st.board[i]); lis[i].classList.remove('now'); await sleep(300); }
      await sleep(1500);
    }
    if (run !== token) return;
    for (const t of [d.answer, d.trap ? TT('लक्ष ठेवा: ', 'Be careful: ') + d.trap : '', d.tip ? TT('परीक्षेत: ', 'In the paper: ') + d.tip : ''].filter(Boolean)) await say(strip(t));
    await sleep(1200);
  }
  // what the teacher says before each board line (like a teacher moving through the lesson)
  function lead(i, st, T) {
    const kind = st[i].kind, teach = st.some(x => x.kind === 'idea'), stepNo = st.slice(0, i + 1).filter(x => x.kind === 'step').length, steps = st.filter(x => x.kind === 'step').length;
    if (kind === 'idea') return T('आधी हे नीट समजून घेऊ. ', "First, let's understand the idea. ");
    if (kind === 'trick') return teach ? T('आता दुसरी पद्धत, तोंडी, जास्त जलद. ', 'Now the second way, quicker, in your head. ') : T('आता एक सोपी युक्ती. ', 'Now an easy trick. ');
    if (kind === 'trap') return T('आणि लक्ष ठेवा, इथे बरेच जण चुकतात. ', 'And be careful, many students go wrong here. ');
    if (kind === 'tip') return T('मग परीक्षेत काय कराल? ', 'So what do you do in the paper? ');
    if (stepNo === 1) return teach ? T('आता पहिली पद्धत, नियमाने. पहिली पायरी, ', 'Now the first way, by the rule. Step one, ') : T('आधी पाहा. ', 'First, ');
    return stepNo === steps ? T('आणि शेवटची पायरी, ', 'And the last step, ') : T('मग पुढची पायरी, ', 'Then the next step, ');
  }
  const ovl = html => { const o = $('overlay'); o.innerHTML = html; o.classList.remove('hide'); };
  const ovlOff = () => $('overlay').classList.add('hide');

  // ── the teacher's words (school: children + parents; exam courses: adults, "तुम्ही", no parents) ──
  const L = {
    hello: () => EXAM ? T(`नमस्कार! NKs Edu च्या live class मध्ये तुमचं स्वागत. आज ${C.name} चे ${run.qs.length} प्रश्न आपण परीक्षेसारखे सोडवणार आहोत. प्रत्येक प्रश्नाला वेळ आहे. उत्तर comment मध्ये A, B, C किंवा D लिहा. मग मी प्रत्येक प्रश्न समजावून सांगणार आहे.`, `Hello and welcome to the NKs Edu live class. Today we solve ${run.qs.length} questions of ${C.name}, exactly like the exam. Each question has a timer. Write your answer in the comments: A, B, C or D. Then I explain every question.`)
      : T(`नमस्कार मुलांनो! NKs Edu च्या live class मध्ये तुमचं स्वागत. आज ${C.name} चे ${run.qs.length} प्रश्न आपण परीक्षेसारखे सोडवणार आहोत. उत्तर comment मध्ये A, B, C किंवा D लिहा. मग मी प्रत्येक प्रश्न समजावून सांगणार आहे.`, `Hello children, welcome to the NKs Edu live class. Today we solve ${run.qs.length} questions of ${C.name}, just like the exam. Write your answer in the comments: A, B, C or D. Then I explain every question.`),
    like: () => T('प्रश्न आवडले? मग आत्ताच Like करा, आणि चॅनेल Subscribe करून बेलचं बटण दाबा. म्हणजे रोजचा live चुकणार नाही.', 'Enjoying the questions? Press Like now, Subscribe to the channel and tap the bell, so you never miss the daily live.'),
    app: () => EXAM ? T('असे हजारो प्रश्न, प्रत्येक धड्याच्या टेस्ट, आणि मी, तुमचा डिजिटल टीचर, NKs Edu ॲपमध्ये रोज तुमच्यासोबत. स्क्रीनवरचा QR कोड स्कॅन करा आणि ॲप मोफत सुरू करा.', 'Thousands of such questions, tests for every lesson, and me, your Digital Teacher, every day in the NKs Edu app. Scan the QR code on the screen and start the app free.')
      : T('असे हजारो प्रश्न, प्रत्येक धड्याच्या टेस्ट, आणि मी, तुमचा डिजिटल टीचर, NKs Edu ॲपमध्ये रोज तुमच्यासोबत. स्क्रीनवरचा QR कोड स्कॅन करा आणि ॲप मोफत सुरू करा.', 'Thousands of such questions, tests for every lesson, and me, your Digital Teacher, every day in the NKs Edu app. Scan the QR code on the screen and start the app free.'),
    share: () => EXAM ? T('तुमच्या मित्रांना हा live नक्की share करा.', 'Share this live with your friends.') : T('आई-बाबांना आणि मित्रांना हा live नक्की share करा.', 'Share this live with your parents and friends.'),
    next: () => T('चला, पुढचा प्रश्न.', "Let's go to the next question."),
    bye: () => T(`आजचे सगळे प्रश्न पूर्ण! छान. उद्या याच वेळी पुन्हा भेटूया. Subscribe करा, आणि रोज सराव करण्यासाठी NKs Edu ॲप डाउनलोड करा.`, `All of today's questions are done. Well done! See you tomorrow at the same time. Subscribe, and download the NKs Edu app to practise every day.`),
  };

  async function promo(token, final) {
    const qr = `/api/qr?k=${encodeURIComponent(C.key)}`;
    ovl(`<div class="thumbs">👍</div><h1>${T('Like करा · Subscribe करा', 'Like · Subscribe')}</h1><div class="bell">🔔 SUBSCRIBE</div>`);
    await say(L.like()); if (run !== token) return;
    ovl(`<div class="big"><img src="${qr}" alt=""><div style="text-align:left"><h1>📲 NKs Edu App</h1><p>${T('QR scan करा · App मोफत सुरू करा', 'Scan the QR · Start the app free')}</p><p class="list">${T('✅ प्रत्येक धड्याच्या टेस्ट<br>✅ डिजिटल टीचर रोज सोबत<br>✅ दर रविवारी महा-Test व क्रमांक', '✅ Tests for every lesson<br>✅ Your Digital Teacher every day<br>✅ Sunday Maha-Test with your rank')}</p>${S.offerText ? `<p style="color:#ffd54a">🎁 ${esc(S.offerText)}</p>` : ''}</div></div>`);
    await say(L.app()); if (run !== token) return;
    await say(L.share()); if (run !== token) return;
    if (!final) { await sleep(800); ovlOff(); }
  }
  function ending() {
    const top = Object.entries(board).sort((a, b) => b[1] - a[1]).slice(0, 5);
    ovl(`<h1>🎉 ${T('आजचा live पूर्ण!', "Today's live is done!")}</h1>
      ${top.length ? `<p>${T('🏆 आजचे toppers (comment मधील बरोबर उत्तरे)', "🏆 Today's toppers (right answers in the comments)")}</p><ol>${top.map(([n, s]) => `<li>${esc(n)} — ${s}</li>`).join('')}</ol>` : ''}
      <div class="big"><img src="/api/qr?k=${encodeURIComponent(C.key)}" alt=""><p>${T('📲 App मोफत सुरू करा<br>🔔 Subscribe करा — उद्या याच वेळी पुन्हा!', '📲 Start the app free<br>🔔 Subscribe — same time tomorrow!')}</p></div>`);
  }

  async function startRun(slot, from) {
    const token = { id: slot.id }; run = token;
    C = COURSES.find(c => c.key === slot.course); if (!C) return idle(null);
    EN = C.lang === 'en'; EXAM = C.group === 'exam'; document.documentElement.lang = EN ? 'en' : 'mr';
    applyChrome();
    header(null);
    ovl(`<h1>${T('⏳ आजचे प्रश्न तयार होत आहेत…', "⏳ Getting today's questions ready…")}</h1>`);
    token.qs = (await makeQs(C, slot.id.startsWith("test-") ? slot.day : slot.id, slot.lesson)).slice(0, +S.count || 20);
    if (run !== token) return;
    warm(token.qs, () => run !== token).then(() => run === token && warmNext());
    if (!token.qs.length) return ovl(`<h1>${T('आज प्रश्न तयार झाले नाहीत', 'No questions today')}</h1>`);
    const n = token.qs.length, every = +S.breakEvery || 5;
    if (from <= 0) {
      ovl(`<h1>👋 ${esc(C.name)}</h1><p>${T(`आज ${n} प्रश्न · परीक्षेसारखी वेळ · मग सोपं explanation`, `${n} questions today · exam timing · then an easy explanation`)}</p><div class="bell">🔔 SUBSCRIBE</div>`);
      await say(L.hello()); ovlOff();
    } else ovlOff();
    for (let i = Math.max(0, from); i < n; i++) {
      if (run !== token) return;
      const q = token.qs[i]; header(i, n);
      votes = { n: { A: 0, B: 0, C: 0, D: 0 }, by: new Map(), order: [] }; paintVotes(); $('firsts').innerHTML = '';
      showQuestion(q);
      const short = ['A', 'B', 'C', 'D'].every(k => String(q.options[k] ?? '').length <= 28);
      const read = readOf(q);
      const sec = +new URLSearchParams(location.search).get('sec') || (EXAM && C.exam === 'aissee6' ? 72 : 60);
      const mus = MUSIC.start(sec);
      try { await Promise.all([say(read).then(() => mus.up()), timer(sec, token)]); } finally { mus.stop(); }
      if (run !== token) return;
      await sleep(600); votes.closed = true;
      const ok = reveal(q);
      await say(ok.length ? T(`वेळ संपली. ${ok.length} जणांनी बरोबर उत्तर दिलं. सगळ्यात आधी ${ok[0].name}. शाब्बास!`, `Time is up. ${ok.length} of you got it right. First was ${ok[0].name}. Well done!`) : T('वेळ संपली. उत्तर पाहूया.', "Time is up. Let's see the answer."));
      votes = null;
      await explain(q, token);
      if (run !== token) return;
      await teachType(q, token);   // 🧑‍🏫 the first question of a type in this class → that type taught step by step (ENGINE.demo)
      if (run !== token) return;
      api('/api/progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: slot.id, i: i + 1 }) }).catch(() => {});
      if ((i + 1) % every === 0 && i + 1 < n) await promo(token);
      else if (i + 1 < n) await say(L.next());
    }
    if (run !== token) return;
    header(null); ending(); await say(L.bye()); await sleep(2000);
    // until the slot ends: the promo again every few minutes (the stream stays useful)
    while (run === token) { await sleep(150000); if (run !== token) return; await promo(token, true); ending(); }
  }

  // the next live's voice is made while this one runs (or while waiting), so its first minute never waits
  let lastSt = null, nextWarm = '';
  function warmNext() {
    const nx = lastSt?.next, nc = nx && COURSES.find(c => c.key === nx.course); if (!nc || nextWarm === nx.id) return;
    nextWarm = nx.id; makeQs(nc, nx.id).then(qs => warm(qs.slice(0, +S.count || 20))).catch(() => {});
  }
  function idle(st) {
    run = null; C = null; votes = null; warmNext();
    const nx = st?.next, nc = nx && COURSES.find(c => c.key === nx.course);
    EN = nc?.lang === 'en'; EXAM = nc?.group === 'exam';
    applyChrome(nc);
    $('course').textContent = ''; $('qno').textContent = '';
    const when = nx ? new Date(nx.start).toLocaleTimeString(EN ? 'en-IN' : 'mr-IN', { hour: 'numeric', minute: '2-digit' }) : '';
    ovl(`<h1>📺 NKs Live Class</h1>${nc ? `<p>${T('पुढचा live', 'Next live')}: <b>${when}</b><br>${esc(nc.name)}</p>` : ''}<div class="bell">🔔 SUBSCRIBE</div>`);
  }
  // the side, the QR, the ticker in the live's language (English medium never sees Marathi)
  function applyChrome(c = C) {
    $('t-class').textContent = 'Live Class';
    $('t-name').textContent = 'Digital Teacher';
    $('t-qr1').innerHTML = T('📲 App मोफत<br>सुरू करा', '📲 Start the<br>app free');
    $('t-qr2').textContent = T('QR scan करा → Play Store', 'Scan the QR → Play Store');
    $('qr').src = `/api/qr?k=${encodeURIComponent(c?.key || 'live')}`;
    paintVotes();
    const list = COURSES.filter(x => (EN ? x.lang === 'en' : x.lang !== 'en')).map(x => x.name);
    const items = [
      T('📚 NKs Edu वर उपलब्ध Test Series:', '📚 Test Series on NKs Edu:') + ' ' + list.join(' • '),
      T('📲 QR scan करा — App मोफत सुरू करा', '📲 Scan the QR — start the app free'),
      ...(S.offerText ? ['🎁 ' + S.offerText] : []),
      T('🔔 रोज live — Subscribe करा, बेल दाबा', '🔔 Live every day — Subscribe and tap the bell'),
      T('👍 Like · ↗ आई-बाबा व मित्रांना Share करा', '👍 Like · ↗ Share with friends'),
    ];
    $('tick').innerHTML = items.map(x => `<span>${esc(x)}</span>`).join('');
    $('tick').style.animationDuration = Math.max(40, items.join(' ').length / 6) + 's';
  }

  async function tick() {
    try {
      const [st, s] = await Promise.all([api('/api/state'), api('/api/settings')]); S = s; lastSt = st;
      if (st.cur && st.now >= st.cur.start) { if (!run || run.id !== st.cur.id) startRun(st.cur, st.progress); }
      else if (run || !$('overlay').innerHTML) idle(st);
      else if (!run) idle(st);
    } catch (e) { console.warn(e); }
  }

  // ── 🎬 a recorded test video (server.cjs recLoop): intro → the free test → every question of the lesson's Test N
  // (read, 6 s to solve, answer, the board, the type's demo the first time) → the app at half way → the next video ──
  const qrOf = u => `/api/qr?u=${encodeURIComponent(u)}`;
  const medLang = sub => C.lang === 'en' ? (sub === 'मराठी' ? 'mr' : 'en') : C.lang === 'semi' ? 'semi' : 'mr';
  function recChrome() {
    document.body.classList.add('rec');
    $('t-class').textContent = 'Test Series'; $('t-name').textContent = 'Digital Teacher'; document.querySelector('.brand b').textContent = 'EduOrbit';
    document.querySelector('#top .live').textContent = J.ex.short;
    $('course').textContent = J.title;
    $('qr').src = qrOf(J.testLink);
    $('t-qr1').innerHTML = T('📝 ही टेस्ट<br>मोफत सोडवा', '📝 Take this<br>test free');
    $('t-qr2').textContent = T('QR scan करा · login नाही', 'Scan the QR · no login');
    $('votes').innerHTML = `<div class="vt">${T('🔗 सगळ्या लिंक खाली description मध्ये', '🔗 All links are in the description')}</div>
      <div class="rec-links">💬 WhatsApp: 92267 19313<br>🔔 YouTube: @NksEducation2323<br>${T(`▶ ${esc(J.les)}: टेस्ट 1 · 2 · 3 · 4`, `▶ ${esc(J.les)}: Test 1 · 2 · 3 · 4`)}</div>`;
    const items = [T(`📝 ${J.title} — हीच टेस्ट मोफत, लिंक description मध्ये`, `📝 ${J.title} — take this test free, link in the description`), T('🔔 Subscribe करा — प्रत्येक धड्याच्या 4 टेस्ट सोडवून', '🔔 Subscribe — 4 solved tests for every lesson'), T('📱 NKs EduOrbit ॲप — डिजिटल टीचर रोज सोबत', '📱 NKs EduOrbit app — your Digital Teacher every day'), T('👍 Like · ↗ मित्रांना Share करा', '👍 Like · ↗ Share with friends')];
    $('tick').innerHTML = items.map(x => `<span>${esc(x)}</span>`).join(''); $('tick').style.animationDuration = '60s';
  }
  // 🖼 thumbnail (owner 2026-12-23: "लोक attract होतील, उत्सुकता यायला हवी" — like the top videos parents click):
  // a yellow ribbon with the year, the exam in huge outlined letters, the paper + subject box, the lesson box, a round
  // "टेस्ट N" badge, our own drawn child asking "सगळे येतात का?" and a strip "20 प्रश्न + उत्तरे + सोपी युक्ती"
  const KID = `<svg viewBox="0 0 300 400" class="th-kid" aria-hidden="true">
    <path d="M60 400 Q60 270 150 262 Q240 270 240 400Z" fill="#f2f6ff"/><path d="M150 262 L128 300 L150 318 L172 300Z" fill="#1e4fd8"/>
    <rect x="128" y="236" width="44" height="34" rx="12" fill="#f1c19a"/>
    <path d="M40 300 Q20 250 46 214" stroke="#f1c19a" stroke-width="30" stroke-linecap="round" fill="none"/><circle cx="48" cy="204" r="22" fill="#f1c19a"/>
    <path d="M60 300 Q40 285 30 300" stroke="#f2f6ff" stroke-width="34" stroke-linecap="round" fill="none"/>
    <rect x="182" y="300" width="96" height="74" rx="8" fill="#e5262f" transform="rotate(-8 230 337)"/><rect x="190" y="306" width="80" height="62" rx="6" fill="#ffd54a" transform="rotate(-8 230 337)"/>
    <text x="230" y="346" font-size="26" font-weight="800" text-anchor="middle" fill="#1d2233" transform="rotate(-8 230 337)">A B C</text>
    <circle cx="150" cy="150" r="96" fill="#f6cfa8"/><circle cx="56" cy="156" r="20" fill="#f1c19a"/><circle cx="244" cy="156" r="20" fill="#f1c19a"/>
    <path d="M54 140 Q52 52 150 50 Q250 52 246 140 Q230 92 196 96 Q160 70 120 96 Q80 90 54 140Z" fill="#2b2b38"/>
    <ellipse cx="116" cy="156" rx="13" ry="16" fill="#2b2b38"/><ellipse cx="184" cy="156" rx="13" ry="16" fill="#2b2b38"/>
    <circle cx="120" cy="150" r="5" fill="#fff"/><circle cx="188" cy="150" r="5" fill="#fff"/>
    <path d="M98 126 Q116 116 132 124" stroke="#2b2b38" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M168 118 Q186 110 202 122" stroke="#2b2b38" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="96" cy="190" r="14" fill="#f59b8b" opacity=".55"/><circle cx="204" cy="190" r="14" fill="#f59b8b" opacity=".55"/>
    <ellipse cx="150" cy="206" rx="20" ry="16" fill="#9b2c2c"/><ellipse cx="150" cy="214" rx="11" ry="6" fill="#f59b8b"/></svg>`;
  function thumbnail() {
    const ex = J.ex, lesT = J.en ? J.title.replace(/ Test \d$/, '') : J.les, len = [...lesT].length, fsz = len <= 10 ? 118 : len <= 16 ? 100 : len <= 24 ? 84 : len <= 34 ? 68 : 58;
    const sch = /^[47]$/.test(String(J.exam)), tet = /^tet/.test(String(J.exam));
    const paper = sch ? (['मराठी', 'गणित'].includes(J.subject) ? 1 : 2) : tet ? (/2/.test(String(J.exam)) ? 2 : 1) : 0;
    const big = J.en ? (sch ? `${String(J.exam)}th Scholarship Exam` : ex.en) : sch ? `${ex.short} शिष्यवृत्ती परीक्षा` : tet ? 'MAHA TET' : ex.mr;
    const sub = J.en ? (sch ? '(Maharashtra) 2027' : '2026') : sch ? '(स्कॉलरशिप) 2027' : tet ? 'शिक्षक पात्रता परीक्षा 2026' : '';
    const subj = J.en ? ({ 'गणित': 'Maths', 'बुद्धिमत्ता': 'Intelligence', 'मराठी': 'Marathi', 'बालमानसशास्त्र': 'Child Development' }[J.subject] || window.ENGINE?.nameEn?.(J.subject) || J.subject) : J.subject;
    const both = tet && ['मराठी', 'English', 'बालमानसशास्त्र'].includes(J.subject);   // the same lessons in both papers
    const el = document.createElement('div'); el.id = 'thumb';
    el.style.background = `radial-gradient(900px 700px at 78% 60%, rgba(255,255,255,.28), transparent 60%), linear-gradient(135deg, ${ex.color[0]}, ${ex.color[1]})`;
    el.innerHTML = `<div class="th-rays"></div>
      <div class="th-rib">${T(sch ? '2027 च्या परीक्षेसाठी ★ सराव प्रश्न' : '2026 च्या परीक्षेसाठी ★ सराव प्रश्न', sch ? 'For the 2027 exam ★ Practice' : 'For the exam ★ Practice')}</div>
      <div class="th-big">${esc(big)}</div>${sub ? `<div class="th-sub">${esc(sub)}</div>` : ''}
      <div class="th-paper">${paper ? `${T('पेपर', 'Paper')} ${both ? T('1 व 2', '1 & 2') : paper} : ` : ''}${esc(subj || '')}</div>
      <div class="th-les2" style="font-size:${fsz}px">${esc(lesT)}</div>
      <div class="th-badge"><b>${T('टेस्ट', 'Test')}</b><i>${J.no}</i><small>${esc(J.level)}</small></div>
      <div class="th-bub">${T('सगळे प्रश्न<br>येतात का? 🤔', 'Can you<br>solve all? 🤔')}</div>${KID}
      <div class="th-strip">✔ ${T('20 प्रश्न + उत्तरे + सोपी युक्ती', '20 Qs + answers + tricks')}</div>
      <div class="th-brand"><span class="logo">NKs</span> EduOrbit</div>`;
    $('stage').appendChild(el);
    // the long words never run under the child: smaller until they fit
    for (const c of ['.th-big', '.th-les2', '.th-paper']) { const x = el.querySelector(c); let f = parseFloat(getComputedStyle(x).fontSize); while (x.scrollWidth > x.clientWidth + 2 && f > 40) { f -= 4; x.style.fontSize = f + 'px'; } }
  }
  async function recPlay(qs, token, T0) {
    const n = qs.length, mid = Math.floor(n / 2), CH = [], ex = J.ex;
    const chap = l => CH.push({ t: Date.now() - T0 + 1500, label: l });
    header(null); chap(T('सुरुवात', 'Start'));
    ovl(`<div class="rec-badge">${esc(ex.short)} · ${esc(J.en ? ex.en : ex.mr)}</div><h1>${esc(J.title)}</h1><p>${esc(J.level)} · ${n} ${T('प्रश्न', 'questions')} · ${T('सोडवून, सोपी पद्धत, युक्ती', 'solved, easy way, tricks')}</p><div class="bell">🔔 SUBSCRIBE</div>`);
    await say(EXAM ? T(`${ex.mr}, ${J.les}, टेस्ट ${J.no}. यातले काही प्रश्न बहुतेक जण चुकतात. पहिला प्रश्न लगेच — आधी स्वतः सोडवा!`, `${ex.en}, ${J.title}. Most people get some of these wrong. First question right now — solve it yourself first!`)
      : T(`${ex.mr}, ${J.les}, टेस्ट ${J.no}. यातले काही प्रश्न बहुतेक मुलं चुकतात. पहिला प्रश्न लगेच — आधी स्वतः सोडवा!`, `${ex.en}, ${J.title}. Most children get some of these wrong. First question right now — solve it yourself first!`));
    ovlOff();
    if (run !== token) return CH;
    for (let i = 0; i < n; i++) {
      if (run !== token) return CH;
      const q = qs[i]; chap(T(`प्रश्न ${i + 1}`, `Question ${i + 1}`)); header(i, n);
      showQuestion(q);
      await say(readOf(q));
      if (i === 0) await say(T(`${+J.sec || 10} सेकंद. परीक्षेसारखा पूर्ण वेळ हवा असेल तर व्हिडिओ थांबवा.`, `${+J.sec || 10} seconds. Pause the video if you want the full exam time.`));
      const sec = +J.sec || 60, mus = MUSIC.start(sec + 1); mus.up();   // the paper's own time per question (4थी / 7वी: 90 min ÷ 75 = 72 s)
      document.body.classList.add('clock');   // the big ⏸ while the clock runs
      try { await timer(sec, token); } finally { mus.stop(); document.body.classList.remove('clock'); }
      if (run !== token) return CH;
      reveal(q); await say(T('वेळ संपली. उत्तर पाहूया.', "Time is up. Let's see the answer."));
      await explain(q, token); if (run !== token) return CH;
      await teachType(q, token); if (run !== token) return CH;
      if (i + 1 === 3) {   // owner 2026-12-23: viewers stay when the questions start at once; the free test after question 3
      chap(T('ही टेस्ट मोफत कुठे सोडवायची', 'Take this test free'));
      ovl(`<div class="big"><img src="${qrOf(J.testLink)}" alt=""><div style="text-align:left"><h1>📝 ${T('ही टेस्ट मोफत', 'This test is free')}</h1><p>${T('QR scan करा किंवा खाली description मधली लिंक', 'Scan the QR or open the link in the description')}</p><p class="list">${T('✅ login नाही<br>✅ लगेच निकाल<br>✅ प्रत्येक चुकीवर सोपं समजावणं', '✅ No login<br>✅ Result at once<br>✅ Every mistake explained simply')}</p></div></div>`);
      await say(T('आधी एक गोष्ट. हीच टेस्ट तुम्ही मोफत सोडवू शकता. स्क्रीनवरचा QR कोड स्कॅन करा, किंवा खाली description मधली लिंक उघडा. login लागत नाही.', 'First, one thing. You can take this same test free. Scan the QR code on the screen, or open the link in the description. No login needed.'));
      await sleep(800); ovlOff();
      }
      if (i + 1 === mid) {
        chap(T('NKs EduOrbit ॲप', 'NKs EduOrbit app'));
        ovl(`<div class="big"><img src="${qrOf(J.play)}" alt=""><div style="text-align:left"><h1>📱 NKs EduOrbit App</h1><p class="list">${T(`✅ प्रत्येक धड्याच्या 4 टेस्ट<br>✅ चूक झाली की डिजिटल टीचर तो प्रकार शिकवतो<br>✅ रोज प्रगतीचा रिपोर्ट`, `✅ 4 tests for every lesson<br>✅ A mistake? The Digital Teacher teaches that type<br>✅ Your progress every day`)}</p></div></div>`);
        await say(T('NKs EduOrbit ॲपमध्ये प्रत्येक धड्याच्या चार टेस्ट आहेत. एखादा प्रश्न चुकला, की मी, तुमचा डिजिटल टीचर, तो प्रकार लगेच शिकवतो. आणि रोज तुमची प्रगती दिसते. ॲपची लिंक खाली आहे. चला, पुढचा प्रश्न.', 'The NKs EduOrbit app has four tests for every lesson. Get a question wrong, and I, your Digital Teacher, teach that type at once. And you see your progress every day. The app link is below. Now, the next question.'));
        await sleep(800); ovlOff();
      } else if (i + 1 < n) await say(L.next());
    }
    chap(T('पुढचा व्हिडिओ आणि मोफत टेस्ट', 'Next video and the free test')); header(null);
    ovl(`<h1>🎉 ${T(`${esc(J.title)} पूर्ण!`, `${esc(J.title)} done!`)}</h1>${J.nextTitle ? `<p>▶ ${T('पुढचा व्हिडिओ', 'Next video')}: <b>${esc(J.nextTitle)}</b></p>` : ''}
      <div class="big"><img src="${qrOf(J.testLink)}" alt=""><p style="text-align:left">${T('📝 मोफत टेस्ट — QR / description<br>💬 WhatsApp: 92267 19313<br>🔔 Subscribe: @NksEducation2323', '📝 Free test — QR / description<br>💬 WhatsApp: 92267 19313<br>🔔 Subscribe: @NksEducation2323')}</p></div><div class="bell">🔔 SUBSCRIBE</div>`);
    await say(T(`या टेस्टचे सगळे प्रश्न पूर्ण! शाब्बास. ${J.nextTitle ? `पुढच्या व्हिडिओत ${J.nextTitle} सोडवू. ` : ''}मोफत टेस्ट आणि WhatsApp ची लिंक खाली description मध्ये आहे. व्हिडिओ आवडला तर Like करा, आणि चॅनेल Subscribe करा.`, `All the questions of this test are done. Well done! ${J.nextTitle ? `In the next video we solve ${J.nextTitle}. ` : ''}The free test and WhatsApp links are in the description. If you liked the video, press Like and Subscribe to the channel.`));
    await sleep(5000);
    return CH;
  }
  // ── 📱 a YouTube Short of the live (owner 2026-12-23): one question of the same test, standing 1080×1920 ──
  // the question, 7 s, the answer, the easy way (2 lines), then "the full test is on the channel"
  function pickShort(qs) {
    let best = null, bs = -1e9;
    for (const q of qs) {
      const ql = String(q.question).length, ol = Math.max(...['A', 'B', 'C', 'D'].map(k => String(q.options[k] ?? '').length)), st = stepsOf(q);
      if (q.image || ['A', 'B', 'C', 'D'].some(k => q.option_images?.[k]) || ol > 40 || !st.length || ql > 520) continue;
      const s = (ql > 260 ? -100 : 0) + (st.some(x => x.kind === 'trick') ? 30 : 0) + (st.some(x => x.kind === 'trap') ? 8 : 0) - ql / 20 - Math.abs(st.filter(x => x.kind === 'step').length - 2) * 3;
      if (s > bs) { bs = s; best = q; }
    }
    return best;
  }
  const shFit = () => { const el = $('sh'); if (el) el.style.transform = `scale(${Math.min(innerWidth / 1080, innerHeight / 1920)})`; };
  async function shortPlay(q, token, n) {
    const ex = J.ex, { st, TT, ans, lines } = talkOf(q);
    // the easy way first (the trick), else the first two steps; at most 2 lines + the usual mistake if it is short
    const pick = []; const tr = st.findIndex(x => x.kind === 'trick');
    if (tr >= 0) pick.push(tr); else st.forEach((x, i) => { if (x.kind === 'step' && pick.length < 2) pick.push(i); });
    const tp = st.findIndex(x => x.kind === 'trap'); if (tp >= 0 && st[tp].t.length < 110) pick.push(tp);
    const el = $('sh'), tch = $('teacher'); tch.remove();
    el.style.background = `linear-gradient(160deg, ${ex.color[0]}, ${ex.color[1]})`;
    el.innerHTML = `<div class="sh-top"><span class="logo">NKs</span> EduOrbit<em>${esc(J.en ? String(ex.kwEn || ex.en).split(' ')[0] : ex.short)}</em></div>
      <div class="sh-hook">${T('तुम्हाला येतो का हा प्रश्न?<br>7 सेकंदात सोडवा! ⏱', 'Can you solve this?<br>7 seconds! ⏱')}</div>
      <div class="sh-les">${esc(J.en ? J.title.replace(/ Test \d$/, '') : J.les)} · ${esc(J.en ? ex.en : ex.mr)}</div>
      <div class="sh-card"><div class="sh-q${String(q.question).length <= 110 ? ' big' : ''}">${esc(q.question)}</div><div class="sh-opts">${['A', 'B', 'C', 'D'].map(k => `<div class="opt" data-k="${k}"><b>${k}</b><span>${esc(q.options[k] ?? '')}</span></div>`).join('')}</div>
        <div class="timer"><i id="tbar"></i><span id="tsec"></span></div></div>
      <div class="sh-exp hide"><div class="ans">✅ ${esc(q.answer)}) ${esc(q.options[q.answer] ?? '')}</div><ul>${pick.map(i => `<li>${{ trick: '💡', trap: '⚠️', idea: '🧠' }[st[i].kind] || '👉'} ${esc(st[i].t)}</li>`).join('')}</ul></div>
      <div class="sh-end hide">▶ ${T(`पूर्ण टेस्ट: ${n} प्रश्न सोडवून`, `The full test: ${n} questions solved`)}<br><span style="color:var(--brand)">${esc(J.title)}</span><br>${T('चॅनेलवर आहे 👆', 'is on the channel 👆')}<div class="bell">🔔 SUBSCRIBE</div></div>`;
    el.appendChild(tch); render(el); shFit();
    const qt = el.querySelector('.sh-q'); let fz = qt.classList.contains('big') ? 60 : 48; while (el.scrollHeight > 1920 && fz > 34) { fz -= 2; qt.style.fontSize = fz + 'px'; }
    await say(T('तुम्हाला येतो का हा प्रश्न? सात सेकंदात सोडवा!', 'Can you solve this? Seven seconds!')); if (run !== token) return;
    await say(readOf(q)); if (run !== token) return;
    const mus = MUSIC.start(8); mus.up();
    try { await timer(7, token); } finally { mus.stop(); }
    if (run !== token) return;
    reveal(q); el.querySelector('.sh-hook').classList.add('hide'); el.querySelector('.timer').classList.add('hide');
    el.querySelector('.sh-exp').classList.remove('hide');
    while (el.scrollHeight > 1920 && fz > 30) { fz -= 2; qt.style.fontSize = fz + 'px'; }
    await say(ans); if (run !== token) return;
    const lis = [...el.querySelectorAll('.sh-exp li')];
    for (let k = 0; k < pick.length; k++) { if (run !== token) return; lis[k].classList.add('on'); const x = st[pick[k]]; await say(x.kind === 'trick' ? TT('सोपी युक्ती. ', 'An easy trick. ') + x.t : x.kind === 'trap' ? TT('आणि लक्ष ठेवा, ', 'And be careful: ') + x.t : lines[pick[k]]); await sleep(300); }
    el.querySelector('.sh-card').classList.add('hide'); el.querySelector('.sh-end').classList.remove('hide');
    await say(TT(`या धड्याची पूर्ण टेस्ट, सगळे ${n} प्रश्न सोडवलेले, आमच्या चॅनेलवर आहे. Subscribe करा, रोज असे प्रश्न!`, `The full test of this lesson, all ${n} questions solved, is on our channel. Subscribe for a question every day!`));
    await sleep(1500);
  }
  async function shortMain(id, post) {
    document.body.classList.add('rec', 'short');
    const el = document.createElement('div'); el.id = 'sh'; document.body.appendChild(el); addEventListener('resize', shFit); shFit();
    await loadEngine();
    const qs = (await ENGINE.fixedTest({ exam: C.exam, subject: J.subject, lesson: J.lesson, no: J.no, lang: medLang(J.subject) })).filter(q => q && q.question && q.options && q.answer).map(q => ({ ...q, subject: q.subject || J.subject }));
    const q = pickShort(qs); if (!q) { await post('/api/rec/ready', { none: true }); return; }
    DRY = true; LINES = []; const dry = { id: 'dry' }; run = dry;
    try { await shortPlay(q, dry, qs.length); } finally { DRY = false; }
    for (const [l, t] of LINES) { try { await fetch(sayUrl(t, l)); } catch { /* made again when said */ } }
    // the first picture of the recording = the question screen (the dry pass ended on the last screen)
    for (const [sel, on] of [['.sh-end', 0], ['.sh-exp', 0], ['.sh-card', 1], ['.sh-hook', 1], ['.timer', 1]]) el.querySelector(sel)?.classList.toggle('hide', !on);
    el.querySelectorAll('.opt').forEach(o => o.classList.remove('right', 'dim'));
    await document.fonts.ready; await post('/api/rec/ready', { view: [innerWidth, innerHeight] });
    while (!(await api('/api/rec/go?id=' + encodeURIComponent(id))).go) await sleep(300);
    const token = { id }; run = token; const T0 = Date.now(); window.__T0 = T0; window.__CAP = [];
    await shortPlay(q, token, qs.length);
    const captions = window.__CAP; window.__CAP = null;
    await post('/api/rec/end', { captions, n: qs.length, ms: Date.now() - T0 + 1500, q: String(q.question) });
  }
  async function recMain() {
    const id = P.get('rec'), post = (p, b) => fetch(p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, ...b }) });
    COURSES = await api('/api/courses'); S = await api('/api/settings');
    J = await api('/api/rec/job?id=' + encodeURIComponent(id));
    if (J.none) { ovl('<h1>🎬 no job</h1>'); return; }
    C = COURSES.find(c => c.key === J.key); EN = !!J.en; EXAM = C.group === 'exam'; document.documentElement.lang = EN ? 'en' : 'mr';
    if (P.get('short')) return shortMain(id, post);
    recChrome();
    if (P.get('thumb')) { thumbnail(); await document.fonts.ready; await sleep(500); await post('/api/rec/ready'); return; }
    ovl(`<h1>⏳ ${esc(J.title)}</h1><p id="rec-prog">engine…</p>`);
    await loadEngine();
    const qs = (await ENGINE.fixedTest({ exam: C.exam, subject: J.subject, lesson: J.lesson, no: J.no, lang: medLang(J.subject) })).filter(q => q && q.question && q.options && q.answer).map(q => ({ ...q, subject: q.subject || J.subject }));
    // pass 1 (silent): every line the video says → the server makes the voice now, so the recording never waits
    DRY = true; LINES = []; const dry = { id: 'dry' }; run = dry;
    try { await recPlay(qs, dry, Date.now()); } finally { DRY = false; typeDone.clear(); }
    const seen = new Set(), todo = LINES.filter(([l, t]) => !seen.has(l + t) && seen.add(l + t));
    for (let i = 0; i < todo.length; i++) { const el = $('rec-prog'); if (el) el.textContent = `🔊 ${i + 1}/${todo.length}`; try { await fetch(sayUrl(todo[i][1], todo[i][0])); } catch { /* the live voice makes it again */ } }
    // pass 2: the real video
    $('overlay').innerHTML = ''; ovl(`<h1>${esc(J.title)}</h1>`);
    await post('/api/rec/ready');
    while (!(await api('/api/rec/go?id=' + encodeURIComponent(id))).go) await sleep(300);
    const token = { id }; run = token; const T0 = Date.now();
    window.__T0 = T0; window.__CAP = [];
    const chapters = await recPlay(qs, token, T0);
    const captions = window.__CAP; window.__CAP = null;
    await post('/api/rec/end', { chapters, captions, n: qs.length, ms: Date.now() - T0 + 1500 });
  }

  (async () => {
    if (REC) return recMain();
    COURSES = await api('/api/courses'); S = await api('/api/settings');
    applyChrome(); ovl('<h1>📺 NKs Live Class</h1>');
    await loadEngine();
    const test = new URLSearchParams(location.search);
    if (test.get('test')) {   // a dry run without the schedule: /live?test=sch4-mr&from=0
      const d = new Date(), day = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
      startRun({ id: 'test-' + Date.now(), course: test.get('test'), day, lesson: test.get('lesson') || '' }, +test.get('from') || 0);
    } else { await tick(); setInterval(tick, 5000); }
    setInterval(readChat, 2000);
  })();
})();
