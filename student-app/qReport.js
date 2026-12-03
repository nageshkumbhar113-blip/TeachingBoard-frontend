/* ════════════════════════════════════════
   qReport.js — ⚠️ "चूक कळवा" in the test player (owner 2026-12-03)
   A student who sees a wrong-looking question (two options the same, the answer wrong, a wrong
   letter / word, the picture) tells us in two taps; the test and its timer go on. No internet →
   kept on the phone and sent later. Server: /api/question-reports (Admin › ⚠️ चुकीचे प्रश्न).
════════════════════════════════════════ */
const Q_REPORT = (() => {
  const QUEUE = 'qreport_queue';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const en = () => /english/i.test(window.TEST_PLAYER?.peek?.().quiz?.batch || '') && !/semi|सेमी/i.test(window.TEST_PLAYER?.peek?.().quiz?.batch || '');
  const T = (mr, e) => (en() ? e : mr);
  const REASONS = () => [
    ['same_options', T('दोन पर्याय सारखे आहेत', 'Two options are the same')],
    ['wrong_answer', T('उत्तर चुकीचे वाटते', 'The answer looks wrong')],
    ['wrong_text', T('शब्द / अक्षर चुकीचे आहे', 'A word / letter is wrong')],
    ['picture', T('आकृती दिसत नाही / चुकीची आहे', 'The picture is missing / wrong')],
    ['other', T('दुसरे (खाली लिहा)', 'Something else (write below)')],
  ];

  function build() {
    const p = window.TEST_PLAYER?.peek?.();
    const q = p?.questions?.[p.current], quiz = p?.quiz;
    if (!q || !quiz) return null;
    const idx = (quiz.questions || []).findIndex(x => x.q_id === q.q_id);
    const d = quiz.dt || null;
    return {
      source: quiz.source === 'engine' ? 'engine' : 'admin',
      quiz_id: quiz.quiz_id, quiz_title: quiz.title || '', q_id: q.q_id || '', q_index: idx,
      batch: quiz.batch || '', subject: quiz.subject || '', chapter: quiz.chapter || '',
      question: q.question || '', options: q.options || {}, answer: q.answer || '', given: p.answers?.[q.q_id]?.given || '',
      explanation: q.explanation || '', image: q.image || '',
      engine: quiz.source === 'engine' && d ? { exam: d.exam, lang: d.lang, subject: d.subject || '', lesson: d.lesson || '', no: d.no || 0, level: d.level || 0, kind: d.kind || '', key: q.key || '' } : null,
    };
  }

  async function send(r) {
    if (navigator.onLine === false) throw new Error('offline');
    await API.reportQuestion(r);
  }
  async function queue(r) {
    const list = (await DB.getSetting(QUEUE, []).catch(() => [])) || [];
    list.push(r); await DB.setSetting(QUEUE, list.slice(-50)).catch(() => {});
  }
  // the reports kept while offline go when the internet is back
  async function flush() {
    const list = (await DB.getSetting(QUEUE, []).catch(() => [])) || [];
    if (!list.length || navigator.onLine === false) return;
    const left = [];
    for (const r of list) { try { await send(r); } catch { left.push(r); } }
    await DB.setSetting(QUEUE, left).catch(() => {});
  }

  function open() {
    const r = build();
    if (!r) return;
    document.getElementById('qr-sheet')?.remove();
    const el = document.createElement('div');
    el.id = 'qr-sheet'; el.className = 'modal-overlay qr-sheet'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.innerHTML = `<div class="qr-box">
      <b>⚠️ ${T('या प्रश्नात काय चूक आहे?', 'What is wrong with this question?')}</b>
      <small>${T('test चालूच राहील. आम्ही प्रश्न तपासून दुरुस्त करू.', 'The test goes on. We will check and fix the question.')}</small>
      ${REASONS().map(([k, t]) => `<label class="qr-opt"><input type="checkbox" value="${k}"> ${esc(t)}</label>`).join('')}
      <textarea class="qr-note" maxlength="300" rows="2" placeholder="${esc(T('उदा. पर्याय B आणि C सारखे आहेत', 'e.g. options B and C are the same'))}"></textarea>
      <p class="qr-msg" role="alert"></p>
      <div class="qr-row"><button type="button" class="qr-cancel">${T('रद्द', 'Cancel')}</button><button type="button" class="qr-send">📤 ${T('कळवा', 'Send')}</button></div>
    </div>`;
    document.body.appendChild(el);
    const close = () => el.remove();
    el.addEventListener('click', e => { if (e.target === el) close(); });
    el.querySelector('.qr-cancel').onclick = close;
    el.querySelector('.qr-send').onclick = async () => {
      r.reasons = [...el.querySelectorAll('input:checked')].map(x => x.value);
      r.note = el.querySelector('.qr-note').value.trim();
      if (!r.reasons.length && !r.note) { el.querySelector('.qr-msg').textContent = T('काय चूक आहे ते निवडा', 'Choose what is wrong'); return; }
      close();
      try { await send(r); window.APP?.toast?.(T('✅ धन्यवाद! प्रश्न तपासला जाईल.', '✅ Thank you! We will check it.'), 'success'); }
      catch { await queue(r); window.APP?.toast?.(T('✅ धन्यवाद! internet आल्यावर पाठवू.', '✅ Thank you! It will be sent when online.'), 'success'); }
    };
  }

  // ── one student's report takes the question out of every test (owner 2026-12-03) ──
  // the server's list of reported questions (kept on the phone, fresh every hour); an engine question is
  // replaced by another of the same kind (the same one for everybody), an Admin question is left out
  const BLK = 'q_blocked';
  async function blocked() {
    let b = await DB.getSetting(BLK, null).catch(() => null);
    if (!b && navigator.onLine !== false) {   // first time only — then it comes with the day packet (2026-12-04)
      try { const keys = await API.request('/question-reports/blocked').then(r => r?.data || []); b = { at: Date.now(), keys }; DB.setSetting(BLK, b).catch(() => {}); } catch { /* the old list */ }
    }
    return new Set(b?.keys || []);
  }
  async function sha1(t) {
    try { const d = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(t)); return [...new Uint8Array(d)].map(x => x.toString(16).padStart(2, '0')).join(''); } catch { return ''; }
  }
  async function keyOf(quiz, q) {
    if (quiz.source !== 'engine') return 'a:' + String(quiz.quiz_id || '').slice(0, 120) + ':' + String(q.q_id || '').slice(0, 120);
    const o = {}; for (const k of ['A', 'B', 'C', 'D', 'E']) if (q.options?.[k] != null) o[k] = String(q.options[k]).slice(0, 500);
    const h = await sha1(String(q.question || '').slice(0, 4000) + '|' + JSON.stringify(o) + '|' + String(q.answer || '').slice(0, 20));
    return h ? 'e:' + h.slice(0, 20) : '';
  }
  async function clean(quiz, qs) {
    try {
      const bad = await blocked();
      if (!bad.size || !Array.isArray(qs)) return qs;
      const out = [];
      for (const q of qs) {
        if (!bad.has(await keyOf(quiz, q))) { out.push(q); continue; }
        if (quiz.source === 'engine' && q.key && window.DT_ENGINE?.replaceQ) {
          const r = await DT_ENGINE.replaceQ(quiz.dt || {}, q, async c => bad.has(await keyOf(quiz, c))).catch(() => null);
          if (r) out.push(r);
        }
      }
      return out.length ? out : qs;
    } catch { return qs; }
  }

  function init() {
    document.getElementById('tp-report')?.addEventListener('click', open);
    window.addEventListener('online', () => flush().catch(() => {}));
    setTimeout(() => flush().catch(() => {}), 8000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  return { open, flush, clean, keyOf, _build: build };
})();
window.Q_REPORT = Q_REPORT;
