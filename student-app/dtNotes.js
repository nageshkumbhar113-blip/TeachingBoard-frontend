/* ════════════════════════════════════════
   dtNotes.js — the lesson's notes on the phone (owner 2026-12-06)   Global: DT_NOTES
   The note itself comes from the engine pack (ENGINE.notes: recipe + live tables + past questions); this file is
   only the sheet around it and the teacher's steps:
     पायरी वाचा → "✓ ही पायरी झाली" → समजले का? 3 छोटे प्रश्न (उत्तर + उकल लगेच) → पुढची पायरी … →
     🎯 धड्याचा सराव (10) → 📝 टेस्ट 1 (the Digital Teacher opens it at 80% practice).
   Kept on the phone: only which steps were read (setting dt_notes_read = { noteId: [step numbers] }).
════════════════════════════════════════ */
const DT_NOTES = (() => {
  'use strict';
  const KEY = 'dt_notes_read';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let O = null;   // the open sheet: { el, opts, note, E, read:Set, T }
  async function readMap() { return (await DB.getSetting(KEY, {}).catch(() => ({}))) || {}; }
  async function mark(id, n) { const m = await readMap(), s = new Set(m[id] || []); s.add(n); m[id] = [...s].sort((a, b) => a - b); await DB.setSetting(KEY, m).catch(() => {}); return new Set(m[id]); }

  const CSS = `#dtn{position:fixed;inset:0;z-index:9000;background:var(--nv-bg,#fff);display:flex;flex-direction:column}
#dtn .dtn-top{display:flex;align-items:center;gap:8px;padding:10px 12px;padding-top:max(10px,env(safe-area-inset-top));border-bottom:1px solid rgba(0,0,0,.08);background:inherit}
#dtn .dtn-top b{flex:1;font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#dtn .dtn-x{border:0;background:rgba(0,0,0,.06);border-radius:10px;padding:8px 12px;font:inherit}
#dtn .dtn-teach{border:0;border-radius:10px;padding:8px 12px;font:inherit;font-weight:700;background:#0f5e7c;color:#fff;white-space:nowrap}#dtn [hidden]{display:none!important}#dtn .dtn-tbar{padding:8px 10px;padding-bottom:max(8px,env(safe-area-inset-bottom));border-top:1px solid rgba(0,0,0,.08)}
#dtn .dtn-prog{font-size:12px;color:#5b6472;white-space:nowrap}#dtn .dtn-body{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}
#dtn .dtn-foot{display:flex;gap:8px;padding:10px 12px;padding-bottom:max(10px,env(safe-area-inset-bottom));border-top:1px solid rgba(0,0,0,.08)}
#dtn .dtn-foot button{flex:1;border:0;border-radius:12px;padding:12px;font:inherit;font-weight:700;color:#fff;background:#2f6fe4}#dtn .dtn-foot .dtn-test{background:#7a4dd8}
#dtn .nv-step.dtn-read>summary .nv-sn{background:#1f9d55}#dtn .nv-step.dtn-read>summary .nv-sn::after{content:'✓';position:absolute}
#dtn .dtn-chk{margin:10px 0;padding:10px;border-radius:10px;background:#eef3ff}#dtn .dtn-q{margin:8px 0}#dtn .dtn-q p{margin:0 0 6px;white-space:pre-line}
#dtn .dtn-o{display:block;width:100%;text-align:left;margin:4px 0;padding:8px 10px;border-radius:8px;border:1px solid rgba(0,0,0,.12);background:#fff;font:inherit}
#dtn .dtn-o.ok{background:#dff5e7;border-color:#1f9d55}#dtn .dtn-o.no{background:#fde3e3;border-color:#d64545}#dtn .dtn-why{font-size:13px;color:#2b4a2f;margin-top:4px}
@media (prefers-color-scheme:dark){#dtn{--nv-bg:#11151c;color:#e8ebf1}#dtn .dtn-chk{background:#1c2540}#dtn .dtn-o{background:#1f2530;color:inherit}#dtn .dtn-o.ok{background:#173226}#dtn .dtn-o.no{background:#3a1d1d}#dtn .dtn-why{color:#bfe3c9}}`;

  function close() { if (!O) return; try { O.teach?.destroy(); } catch { /* old pack */ } O.el.remove(); O = null; try { window.DT_ENGINE?.hush?.(); } catch { /* no voice */ } }
  function progress() { const n = O.note.blocks.filter(b => b.t === 'step').length; O.el.querySelector('.dtn-prog').textContent = O.T(`${Math.min(O.read.size, n)}/${n} पायऱ्या`, `${Math.min(O.read.size, n)}/${n} steps`); }
  function paintRead() { O.el.querySelectorAll('.nv-step').forEach(d => d.classList.toggle('dtn-read', O.read.has(+d.dataset.step))); progress(); }

  // "समजले का?" — 3 short questions after a step, from the kinds the note marks for the paper
  async function check(stepEl, n) {
    const f = O.note.blocks.find(b => b.t === 'focus'), st = O.note.blocks.find(b => b.t === 'step' && b.n === n);
    const keys = ((st?.keys || []).length ? st.keys : (f?.items || []).flatMap(it => it.keys || [])).filter((k, i, a) => a.indexOf(k) === i);   // a topic step asks its own kinds
    if (!keys.length) return;
    const box = document.createElement('div'); box.className = 'dtn-chk'; box.innerHTML = `<b>${O.T('समजले का? 3 छोटे प्रश्न', 'Got it? 3 short questions')}</b><div class="dtn-qs">⏳</div>`;
    stepEl.querySelector('.nv-sb').appendChild(box);
    const qs = [];
    for (let i = 0; qs.length < 3 && i < 9; i++) {
      const key = keys[(n - 1 + i) % keys.length];
      const got = await O.E.kindPractice({ exam: O.opts.exam, subject: O.opts.subject, key, level: 0, lang: O.opts.lang, count: 1 }).catch(() => []);
      got.forEach(q => { if (qs.length < 3 && !qs.some(x => x.question === q.question) && Object.values(q.options || {}).every(Boolean)) qs.push(q); });
    }
    let right = 0, done = 0;
    const host = box.querySelector('.dtn-qs');
    if (!qs.length) { host.textContent = O.T('प्रश्न तयार झाले नाहीत — पुढे चला.', 'No questions — carry on.'); return; }
    host.innerHTML = qs.map((q, i) => `<div class="dtn-q" data-i="${i}"><p>${i + 1}. ${esc(q.question)}</p>${['A', 'B', 'C', 'D'].map(k => `<button type="button" class="dtn-o" data-k="${k}">${k}) ${esc(q.options[k])}</button>`).join('')}<div class="dtn-why" hidden></div></div>`).join('') + '<div class="dtn-res"></div>';
    host.onclick = e => {
      const b = e.target.closest('.dtn-o'); if (!b) return;
      const qd = b.closest('.dtn-q'); if (qd.dataset.done) return; qd.dataset.done = 1;
      const q = qs[+qd.dataset.i], ok = b.dataset.k === q.answer; if (ok) right++; done++;
      b.classList.add(ok ? 'ok' : 'no'); qd.querySelector(`.dtn-o[data-k="${q.answer}"]`).classList.add('ok');
      const why = qd.querySelector('.dtn-why'); why.hidden = false;
      const lines = String(q.explanation || '').split('\n').map(x => x.trim()).filter(x => x && !/^(उत्तर|Answer)\s*:/.test(x)).slice(0, 10);
      why.innerHTML = `<b>${ok ? O.T('✓ बरोबर!', '✓ Right!') : O.T('✗ बरोबर उत्तर: ', '✗ Right answer: ') + esc(q.answer + ') ' + q.options[q.answer])}</b><br>` + lines.map(x => esc(x).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')).join('<br>');
      if (done === qs.length) {
        const good = right >= Math.ceil(qs.length * 2 / 3), next = O.el.querySelector(`.nv-step[data-step="${n + 1}"]`);
        host.querySelector('.dtn-res').innerHTML = `<p><b>${O.T(`${qs.length} पैकी ${right} बरोबर`, `${right} of ${qs.length} right`)}</b> — ${good ? O.T('छान! पुढची पायरी.', 'Well done! Next step.') : O.T('ही पायरी पुन्हा एकदा वाचूया, मग पुढे.', 'Read this step once more, then move on.')}</p>${next ? `<button type="button" class="nv-done dtn-next" data-next="${n + 1}">${O.T('पुढची पायरी ▶', 'Next step ▶')}</button>` : ''}`;
      }
    };
  }

  // 📘 opened from a wrong answer (owner 2026-12-15): the point that question tests — its "परीक्षेत जास्त येणारे" row and
  // the step that explains it (the step whose words match that row best) — open and marked, the sheet scrolled to it
  function focusOn(key, name) {
    if (!O) return;
    const body = O.el.querySelector('.dtn-body');
    const row = [...body.querySelectorAll('.nv-practice')].find(b => (b.dataset.keys || '').split(',').includes(key))?.closest('.nv-frow') || null;
    const words = t => String(t || '').toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(w => w.length >= 3 && !/^(सराव|practice|\d+)$/.test(w));
    const want = new Set([...words(name), ...words(row?.textContent)]);
    let best = null, bs = 0;
    for (const st of body.querySelectorAll('.nv-step')) { const sc = words((st.querySelector('summary')?.textContent || '') + ' ' + st.textContent.slice(0, 800)).filter(w => want.has(w)).length; if (sc > bs) { bs = sc; best = st; } }
    if (bs < 2) best = null;
    const bn = document.createElement('div'); bn.className = 'dtn-chk dtn-focus';
    bn.innerHTML = `📘 ${O.T('चुकलेला मुद्दा', 'The point you missed')}: <b>${esc(name || '')}</b><br><small>${best ? O.T('खालची पायरी वाचा, मग ← मागे जाऊन test पुढे सुरू ठेवा.', 'Read the step below, then go back ← and carry on with the test.') : O.T('खालचा भाग वाचा, मग ← मागे जाऊन test पुढे सुरू ठेवा.', 'Read the part below, then go back ← and carry on with the test.')}</small>`;
    body.prepend(bn);
    for (const x of [row, best].filter(Boolean)) { x.style.outline = '3px solid #e8730c'; x.style.outlineOffset = '2px'; x.style.borderRadius = '10px'; }
    if (best) best.open = true;
    (best || row || bn).scrollIntoView({ block: 'start' });
  }
  async function open(opts) {
    close();
    const E = await (window.ENGINE_LOADER?.ready?.() || Promise.resolve(window.ENGINE)).catch(() => null);
    const T = (mr, en) => (opts.lang === 'en' ? en : mr);
    const note = opts.note || E?.notes?.get?.(opts.exam, opts.lesson, { lang: opts.lang });   // opts.note: a ready page (a question type's solved demos, after a test)
    if (!note) return window.APP?.toast?.(T('या धड्याच्या नोट्स अजून तयार नाहीत', 'Notes for this lesson are not ready yet'), 'info');
    const el = document.createElement('div'); el.id = 'dtn'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.innerHTML = `<style>${E.notes.css}${CSS}</style><div class="dtn-top"><button type="button" class="dtn-x" id="dtn-close" aria-label="Close">←</button><b>📘 ${esc(opts.title || note.title)}</b><span class="dtn-prog"></span>${E.teach ? `<button type="button" class="dtn-teach">${T('▶ शिकवा', '▶ Teach')}</button>` : ''}</div>
      <div class="dtn-body">${E.notes.html(note, { lang: note.lang || opts.lang })}</div>
      <div class="dtn-tbar" hidden></div><div class="dtn-foot"><button type="button" class="dtn-prac">${T('🎯 धड्याचा सराव (10)', '🎯 Lesson practice (10)')}</button><button type="button" class="dtn-test">${T('📝 टेस्ट 1', '📝 Test 1')}</button></div>`;
    document.body.appendChild(el);
    if (opts.demo) el.querySelector('.dtn-foot').style.display = 'none';   // a demo page: no lesson practice / test buttons
    O = { el, opts, note, E, T, read: new Set((await readMap())[note.id] || []) };
    paintRead();
    if (opts.focusKey) setTimeout(() => focusOn(opts.focusKey, opts.focusName), 150);
    const teach = () => {
      if (!O || O.teach || !E.teach) return;   // the sheet may be closed before the teacher starts
      const tb = el.querySelector('.dtn-tbar'); tb.hidden = false; el.querySelector('.dtn-foot').hidden = true; el.querySelector('.dtn-teach').hidden = true;
      O.teach = E.teach.start(el.querySelector('.dtn-body'), { lang: note.lang || opts.lang, exam: opts.exam, subject: opts.subject, lesson: note.id, keys: E.notes.stepKeys(note), bar: tb, T,
        onStep: async d => { if (!O || !d) return; O.read = await mark(note.id, +d.dataset.step); paintRead(); },
        onEnd: () => { if (!O) return; el.querySelector('.dtn-foot').hidden = false; } });
    };
    if (opts.teach) setTimeout(teach, 300);
    el.addEventListener('click', async e => {
      if (e.target.closest('.dtn-x')) return close();
      if (e.target.closest('.dtn-teach')) return teach();
      if (e.target.closest('.dtn-prac')) { close(); return opts.onPractice?.(null); }
      if (e.target.closest('.dtn-test')) { close(); return opts.onTest?.(); }
      const pr = e.target.closest('.nv-practice'); if (pr) { const k = (pr.dataset.keys || '').split(',').filter(Boolean); close(); return opts.onPractice?.(k[Math.floor(Math.random() * k.length)] || null); }
      const nx = e.target.closest('.dtn-next'); if (nx) { const d = el.querySelector(`.nv-step[data-step="${nx.dataset.next}"]`); if (d) { d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'start' }); } return; }
      const dn = e.target.closest('.nv-done'); if (dn && !dn.classList.contains('dtn-next')) {
        const n = +dn.dataset.step, stepEl = dn.closest('.nv-step'); dn.disabled = true; dn.textContent = T('✓ झाली', '✓ Done');
        O.read = await mark(note.id, n); paintRead();
        const auto = stepEl.querySelector('.nv-sb .nv-pyq, .nv-sb [data-auto]');
        if (!stepEl.querySelector('.dtn-chk') && !auto) check(stepEl, n);
      }
    });
    // the phone's Back: app.js closes the top full-screen layer through its Close button (#dtn-close)
  }
  return { open, close, isOpen: () => !!O };
})();
window.DT_NOTES = DT_NOTES;
