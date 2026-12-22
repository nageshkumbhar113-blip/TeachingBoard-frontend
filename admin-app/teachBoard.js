/* ════════════════════════════════════════
   teachBoard.js — the experienced teacher inside the app (owner 2026-12-15: "YouTube वर बघून इकडे आल्यावर
   हेच अपेक्षित असणार"). The same board as the NKs Live class: the teacher writes one line at a time and says it —
   समजून घ्या → पद्धत 1 (this question's numbers) → पद्धत 2 → नेहमीची चूक → परीक्षेत.
   Ships in the engine pack (fixes without a new AAB); the app only calls ENGINE.teachBoard.open(q, { en }).
   Voice: the phone's own (Capacitor TextToSpeech: मराठी, else हिंदी; English for English medium), else the browser's;
   numbers in Marathi words (ENGINE.teach.sayWord), fractions "3 छेद 4", units in full, options ए बी सी डी.
   Nothing goes to the server.
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const E = root.ENGINE; if (!E || typeof document === 'undefined') return;
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ── what the teacher says before each line (like a teacher moving through the lesson) ──
  function items(t, en) {
    const L = en ? { idea: 'Understand', easy: 'Way 2 — quick', trap: 'Common mistake', tip: 'In the paper' } : { idea: 'समजून घ्या', easy: 'पद्धत 2 — तोंडी', trap: 'नेहमीची चूक', tip: 'परीक्षेत' };
    const T = (m, e) => (en ? e : m), out = [];
    if (t.idea) out.push({ k: 'idea', lab: L.idea, t: t.idea, say: T('आधी हे नीट समजून घेऊ. ', "First, let's understand the idea. ") });
    t.steps.forEach((s, i, a) => out.push({ k: 'step', t: s, say: i === 0 ? T('आता पहिली पद्धत, नियमाने. पहिली पायरी, ', 'Now the first way, by the rule. Step one, ') : i === a.length - 1 ? T('आणि शेवटची पायरी, ', 'And the last step, ') : T('मग पुढची पायरी, ', 'Then the next step, ') }));
    if (t.easy) out.push({ k: 'trick', lab: L.easy, t: t.easy, say: t.idea ? T('आता दुसरी पद्धत, तोंडी, जास्त जलद. ', 'Now the second way, quicker, in your head. ') : T('आता एक सोपी युक्ती. ', 'Now an easy trick. ') });
    if (t.trap) out.push({ k: 'trap', lab: L.trap, t: t.trap, say: T('आणि लक्ष ठेवा, इथे बरेच जण चुकतात. ', 'And be careful, many students go wrong here. ') });
    if (t.tip) out.push({ k: 'tip', lab: L.tip, t: t.tip, say: T('मग परीक्षेत काय कराल? ', 'So what do you do in the paper? ') });
    return out;
  }

  // ── the words the voice reads ──
  const UNITS_MR = [['चौ\\.?\\s*से\\.?\\s*मी\\.?', 'चौरस सेंटीमीटर'], ['चौ\\.?\\s*मी\\.?', 'चौरस मीटर'], ['से\\.?\\s*मी\\.?', 'सेंटीमीटर'], ['मि\\.?\\s*मी\\.?', 'मिलिमीटर'], ['कि\\.?\\s*मी\\.?', 'किलोमीटर'], ['कि\\.?\\s*ग्रॅ\\.?(?:म)?', 'किलोग्रॅम'], ['मि\\.?\\s*ली\\.?', 'मिलिलीटर'], ['ग्रॅ\\.?', 'ग्रॅम'], ['ली\\.?', 'लीटर'], ['लि\\.?', 'लीटर'], ['मी\\.?', 'मीटर'], ['मि\\.?', 'मिनिटे']];
  const UNITS_EN = [['sq\\.?\\s*cm', 'square centimetres'], ['sq\\.?\\s*m', 'square metres'], ['cm', 'centimetres'], ['mm', 'millimetres'], ['km', 'kilometres'], ['kg', 'kilograms'], ['ml', 'millilitres'], ['m', 'metres'], ['g', 'grams']];
  function speech(text, en) {
    let t = String(text || '').replace(/△/g, en ? ' triangle ' : ' त्रिकोण ').replace(/∠/g, en ? ' angle ' : ' कोन ').replace(/⊥/g, en ? ' perpendicular to ' : ' लंब ').replace(/∥/g, en ? ' parallel to ' : ' समांतर ').replace(/★/g, en ? ' star ' : ' चांदणी ').replace(/[Σ∑]/g, en ? ' sum ' : ' बेरीज ').replace(/∛/g, en ? ' cube root of ' : ' घनमूळ ').replace(/≅/g, en ? ' congruent to ' : ' एकरूप ').replace(/∝/g, en ? ' varies as ' : ' च्या प्रमाणात ').replace(/≈/g, en ? ' about ' : ' सुमारे ').replace(/Δ/g, en ? ' triangle ' : ' त्रिकोण ').replace(/[ᵢⁱ]/g, '').replace(/✓/g, ' ').replace(/\*\*/g, '').replace(/\$+/g, '').replace(/→/g, en ? ', then ' : ', मग ').replace(/NKs\s*Edu/gi, en ? 'N K S Education' : 'एन के एस एज्युकेशन');
    for (const [a, b] of en ? UNITS_EN : UNITS_MR) t = t.replace(new RegExp(`(\\d)\\s*${a}(?![\\u0900-\\u097FA-Za-z])`, 'g'), `$1 ${b}`);
    t = t.replace(/(\d+)\s+(\d+)\s*\/\s*(\d+)/g, en ? '$1 and $2/$3' : '$1 पूर्णांक $2/$3');
    if (!en) t = t.replace(/(^|[^A-Za-z])([A-D])(?![A-Za-z])/g, (m, p, k) => p + { A: 'ए', B: 'बी', C: 'सी', D: 'डी' }[k]);
    try { if (E.teach?.sayWord) t = E.teach.sayWord(t, en ? 'en' : 'mr'); } catch { /* plain text */ }
    return t.replace(/\s+/g, ' ').trim();
  }

  // ── the voice ──
  const NT = () => (root.Capacitor?.isNativePlatform?.() ? root.Capacitor?.Plugins?.TextToSpeech : null);
  const pick = {};
  async function nativeLang(en) {
    const k = en ? 'en' : 'mr'; if (pick[k]) return pick[k];
    for (const l of en ? ['en-IN', 'en-US'] : ['mr-IN', 'hi-IN']) { try { if ((await NT().isLanguageSupported({ lang: l }))?.supported) return (pick[k] = l); } catch { /* next */ } }
    return (pick[k] = en ? 'en-US' : 'hi-IN');
  }
  let muted = false;
  try { muted = localStorage.getItem('tb_mute') === '1'; } catch { /* none */ }
  // a line stays at least as long as reading it takes (a phone with no voice ends at once)
  async function say(text, en, alive) {
    const t0 = Date.now(); await speak(text, en, alive);
    const rest = Math.max(1500, String(text).length * 40) - (Date.now() - t0);
    if (rest > 0 && alive()) await new Promise(ok => { const done = () => { clearInterval(tm); clearTimeout(to); ok(); }; const tm = setInterval(() => { if (!alive()) done(); }, 150), to = setTimeout(done, rest); });
  }
  async function speak(text, en, alive) {
    const s = speech(text, en); if (!s || muted || !alive()) return waitRead(text, alive);
    if (NT()) { try { await NT().speak({ text: s, lang: await nativeLang(en), rate: 0.85, pitch: 1, volume: 1 }); return; } catch { return waitRead(text, alive); } }
    const sy = root.speechSynthesis; if (!sy) return waitRead(text, alive);
    await new Promise(ok => {
      const u = new SpeechSynthesisUtterance(s); u.lang = en ? 'en-IN' : 'hi-IN'; u.rate = 0.85;
      const v = sy.getVoices().find(x => x.lang === (en ? 'en-IN' : 'mr-IN')) || sy.getVoices().find(x => x.lang === (en ? 'en-IN' : 'hi-IN')); if (v) u.voice = v;
      u.onend = ok; u.onerror = ok; sy.speak(u); setTimeout(ok, 30000);
    });
  }
  // no voice: wait about as long as reading the line takes
  const waitRead = (text, alive) => new Promise(ok => { const end = Date.now() + Math.max(2500, String(text).length * 55); const tm = setInterval(() => { if (!alive() || Date.now() > end) { clearInterval(tm); ok(); } }, 150); });
  function hush() { try { NT()?.stop(); } catch { /* */ } try { root.speechSynthesis?.cancel(); } catch { /* */ } }

  // ── the board ──
  const CSS = `
  .tb-wrap{position:fixed;inset:0;z-index:99999;background:rgba(8,12,24,.72);display:flex;align-items:flex-end;justify-content:center}
  .tb-board{width:100%;max-width:720px;max-height:92vh;display:flex;flex-direction:column;background:#173b2f;color:#f4f1e6;border:8px solid #8a5a2b;border-bottom:0;border-radius:18px 18px 0 0;font-family:'Noto Sans Devanagari',system-ui,sans-serif}
  .tb-head{display:flex;align-items:center;gap:8px;padding:12px 14px 6px}
  .tb-head b{flex:1;font-size:18px;color:#ffd54a}
  .tb-x{background:transparent;border:0;color:#f4f1e6;font-size:24px;line-height:1;padding:4px 8px}
  .tb-q{padding:0 14px;font-size:13px;opacity:.75;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .tb-ans{padding:6px 14px 8px;font-size:16px}.tb-ans b{color:#9ff0b9}
  .tb-img{float:right;max-width:38%;max-height:120px;background:#fff;border-radius:8px;padding:4px;margin:0 0 6px 10px}
  .tb-list{list-style:none;margin:0;padding:4px 14px 10px;overflow-y:auto;flex:1}
  .tb-list li{opacity:0;transform:translateY(8px);transition:all .45s;margin:6px 0;padding-left:34px;position:relative;font-size:16px;line-height:1.55}
  .tb-list li.on{opacity:1;transform:none}.tb-list li.now{color:#fff;text-shadow:0 0 12px rgba(255,255,255,.35)}
  .tb-list li .n{position:absolute;left:0;top:1px;width:24px;height:24px;border-radius:50%;border:2px solid #f4f1e6;display:grid;place-items:center;font-size:13px}
  .tb-list li.box{border:2px dashed #ffd54a;background:rgba(255,213,74,.12);border-radius:12px;padding:8px 10px 8px 40px}
  .tb-list li.box .n{border:0;left:8px;top:7px;font-size:16px}
  .tb-list li.idea{border-color:#8fd3ff;background:rgba(143,211,255,.12)}.tb-list li.trap{border-color:#ff8f8f;background:rgba(255,143,143,.12)}.tb-list li.tip{border-color:#b6f0c2;background:rgba(182,240,194,.12)}
  .tb-list li .lab{color:#ffd54a}
  .tb-bar{display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));border-top:1px solid rgba(255,255,255,.15)}
  .tb-bar button{flex:1;border:0;border-radius:10px;padding:10px 4px;font:inherit;font-weight:700;background:#24584a;color:#fff}
  .tb-bar .tb-main{background:#ffd54a;color:#1d2233}.tb-bar .tb-new{background:#e8590c}
  .tb-opts{display:grid;grid-template-columns:1fr 1fr;gap:4px 12px;padding:0 16px 8px;font-size:15px}.tb-fig{display:flex;justify-content:center;padding:4px 16px}.tb-fig svg{max-width:100%;height:auto;background:#fff;border-radius:8px}`;
  let open = null;
  function close() { if (!open) return; open.alive = false; hush(); open.el.remove(); open = null; }

  function start(q, opts = {}) {
    const en = opts.en ?? q?.lang === 'en', solve = !!opts.solve;   // solve: the teacher solves a new question on the board (notes 👩‍🏫), the answer comes last
    let t = q?.teach;
    if (!t && E.teachOf) { try { t = E.teachOf({ ...q, teach: null, explanation: String(q.explanation || '').split(/\n\s*\*\*👩‍🏫/)[0] }); } catch { t = null; } }
    if (!t || !t.steps?.length) return false;
    close();
    if (!document.getElementById('tb-css')) { const st = document.createElement('style'); st.id = 'tb-css'; st.textContent = CSS; document.head.appendChild(st); }
    const T = (m, e) => (en ? e : m), list = items(t, en), ans = `${q.answer}) ${q.options?.[q.answer] ?? ''}`;
    let n = 0;
    const el = document.createElement('div'); el.className = 'tb-wrap';
    el.innerHTML = `<div class="tb-board" role="dialog" aria-label="${T('शिक्षक समजावतात', 'The teacher explains')}">
      <div class="tb-head"><b>👩‍🏫 ${T('शिक्षक समजावतात', 'The teacher explains')}</b><button class="tb-x" aria-label="${T('बंद', 'Close')}">✕</button></div>
      <div class="tb-q">${esc(String(q.question || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 220))}</div>
      ${solve && /^<svg[\s>]/.test(String(q.fig || '')) ? `<div class="tb-fig">${q.fig}</div>` : ''}${solve ? `<div class="tb-opts">${['A', 'B', 'C', 'D'].map(k => `<span>${k}) ${esc(String(q.options?.[k] ?? '').replace(/<[^>]+>/g, ' '))}</span>`).join('')}</div>` : ''}
      <div class="tb-ans"${solve ? ' hidden' : ''}>${q.image ? `<img class="tb-img" src="${esc(q.image)}" alt="">` : ''}${T('बरोबर उत्तर', 'Right answer')}: <b>${esc(ans)}</b></div>
      <ul class="tb-list">${list.map(x => `<li class="${x.k === 'step' ? '' : 'box ' + x.k}"><span class="n">${{ idea: '🧠', trick: '💡', trap: '⚠️', tip: '🎯' }[x.k] || ++n}</span>${x.lab ? `<b class="lab">${esc(x.lab)}:</b> ` : ''}${esc(x.t)}</li>`).join('')}</ul>
      <div class="tb-bar"><button class="tb-again">🔁 ${T('पुन्हा', 'Again')}</button><button class="tb-main tb-play">⏸ ${T('थांबा', 'Pause')}</button><button class="tb-next">⏭ ${T('पुढे', 'Next')}</button>${opts.onNew ? `<button class="tb-new">🆕 ${T('नवीन उदाहरण', 'New example')}</button>` : ''}<button class="tb-mute">${muted ? '🔇' : '🔊'}</button></div>
    </div>`;
    document.body.appendChild(el);
    try { root.MATH?.renderElement?.(el); } catch { /* plain */ }
    const lis = [...el.querySelectorAll('.tb-list li')], ul = el.querySelector('.tb-list'), playBtn = el.querySelector('.tb-play');
    const st = { el, alive: true, i: 0, paused: false, run: 0 };
    open = st;
    const show = i => { lis.forEach((l, j) => { l.classList.toggle('on', j <= i); l.classList.remove('now'); }); if (lis[i]) { lis[i].classList.add('now'); const over = lis[i].offsetTop + lis[i].offsetHeight - (ul.scrollTop + ul.clientHeight); if (over > 0) ul.scrollTo({ top: ul.scrollTop + over + 12, behavior: 'smooth' }); } };
    async function play() {
      const my = ++st.run, alive = () => st.alive && !st.paused && st.run === my;
      if (st.i === 0 && !solve) await say(T(`बरोबर उत्तर आहे ${q.answer}. ${q.options?.[q.answer] ?? ''}`, `The right answer is ${q.answer}. ${q.options?.[q.answer] ?? ''}`), en, alive);
      if (st.i === 0 && solve) await say(T('हा प्रश्न पाहा. ', 'Look at this question. ') + String(q.question || '').replace(/<[^>]+>/g, ' ') + T(' चला, हा कसा सोडवायचा ते पायरी पायरीने पाहू.', " Let's solve it step by step."), en, alive);
      while (alive() && st.i < list.length) {
        show(st.i); await say(list[st.i].say + list[st.i].t, en, alive);
        if (!alive()) return; st.i++; await new Promise(r => setTimeout(r, 300));
      }
      if (alive() && solve) { const a = el.querySelector('.tb-ans'); a.hidden = false; a.scrollIntoView?.({ block: 'nearest' }); await say(T(`म्हणून बरोबर उत्तर ${q.answer}. ${q.options?.[q.answer] ?? ''}`, `So the right answer is ${q.answer}. ${q.options?.[q.answer] ?? ''}`), en, alive); }
      if (alive()) { lis.forEach(l => l.classList.remove('now')); playBtn.textContent = '✔ ' + T('समजलं', 'Got it'); st.done = true; }
    }
    el.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (e.target === el || b?.classList.contains('tb-x')) return close();
      if (!b) return;
      if (b.classList.contains('tb-play')) {
        if (st.done) return close();
        st.paused = !st.paused; hush(); b.textContent = st.paused ? '▶ ' + T('चालू', 'Play') : '⏸ ' + T('थांबा', 'Pause');
        if (!st.paused) play();
      } else if (b.classList.contains('tb-next')) { hush(); st.i = Math.min(list.length - 1, st.i + 1); show(st.i); if (!st.paused) play(); }
      else if (b.classList.contains('tb-again')) { hush(); st.i = 0; st.done = false; st.paused = false; playBtn.textContent = '⏸ ' + T('थांबा', 'Pause'); lis.forEach(l => l.classList.remove('on', 'now')); play(); }
      else if (b.classList.contains('tb-new')) { close(); opts.onNew(); }
      else if (b.classList.contains('tb-mute')) { muted = !muted; try { localStorage.setItem('tb_mute', muted ? '1' : '0'); } catch { /* */ } b.textContent = muted ? '🔇' : '🔊'; if (muted) hush(); }
    });
    play();
    return true;
  }
  // 👩‍🏫 "सोडवून दाखवा" in the notes (owner 2026-12-17): a NEW question of that topic, solved on the board with the voice
  async function solveKind(btn) {
    const box = btn.closest('[data-nt-exam]'), keys = String(btn.dataset.keys || '').split(',').filter(Boolean); if (!box || !keys.length) return;
    const pp = document.querySelector('.nt-pp'); if (pp && pp.textContent.includes('⏸')) pp.click();   // the notes teacher waits
    const { ntExam: exam, ntSub: subject, ntLang: lang } = box.dataset, en = lang === 'en';
    const tryKeys = [...keys.filter(k => !/_pyq$/.test(k)), ...keys.filter(k => /_pyq$/.test(k))];
    for (let i = 0; i < tryKeys.length * 2; i++) {
      const key = tryKeys[(+(btn.dataset.turn || 0) + i) % tryKeys.length];
      let q = null; try { q = (await E.kindPractice({ exam, subject, key, level: 0, lang, count: 1 }))[0]; } catch { q = null; }
      if (q && start(q, { en, solve: true, onNew: () => solveKind(btn) })) { btn.dataset.turn = String(+(btn.dataset.turn || 0) + i + 1); return; }
    }
  }
  if (!root.__nvBoardClick) { root.__nvBoardClick = true; document.addEventListener('click', e => { const b = e.target.closest?.('.nv-board'); if (b) { e.preventDefault(); e.stopPropagation(); solveKind(b); } }, true); }
  E.teachBoard = { open: start, close, isOpen: () => !!open, has: q => !!(q && (q.teach || (q.key && E.teachOf))) };
})(typeof window !== 'undefined' ? window : globalThis);
