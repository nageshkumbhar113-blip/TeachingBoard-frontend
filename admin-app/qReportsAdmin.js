/* ════════════════════════════════════════
   qReportsAdmin.js — Admin › ⚠️ चुकीचे प्रश्न (owner 2026-12-03)
   Questions the students reported while solving ("⚠️ चूक कळवा"), one card per question with how many
   told us and why. "✅ बरोबरच आहे" closes it; "🛠 दुरुस्त केले" closes it and the Digital Teacher thanks
   those students. An engine question shows the kind / lesson / test that makes it (to fix the engine).
   Server: /api/question-reports/admin
════════════════════════════════════════ */
(() => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const toast = (m, t = 'info') => (window.APP?.toast ? APP.toast(m, t) : console.log(m));
  const when = d => (d ? new Date(d).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : '');
  const WHY = { same_options: 'दोन पर्याय सारखे', wrong_answer: 'उत्तर चुकीचे', wrong_text: 'शब्द / अक्षर चुकीचे', picture: 'आकृती', other: 'दुसरे' };
  let status = 'open', bound = false;

  async function init() {
    const host = $('qr-admin');
    if (!host) return;
    if (!bound) {
      bound = true;
      host.addEventListener('click', async e => {
        const t = e.target.closest('[data-st]');
        if (t) { status = t.dataset.st; return load(); }
        const b = e.target.closest('[data-res]');
        if (!b) return;
        b.disabled = true;
        try { await API.adminResolveReport(b.dataset.key, b.dataset.res); toast(b.dataset.res === 'fixed' ? '🛠 दुरुस्त — विद्यार्थ्यांना धन्यवाद जाईल' : b.dataset.res === 'ok' ? '✅ बंद केले' : '↩ परत उघडले', 'success'); load(); }
        catch (err) { b.disabled = false; toast(err?.message || 'झाले नाही', 'error'); }
      });
    }
    await load();
  }

  async function load() {
    const host = $('qr-admin');
    host.innerHTML = '<p class="import-hint">आणत आहे…</p>';
    let d;
    try { d = await API.adminQuestionReports(status); } catch (err) { host.innerHTML = `<p class="import-hint">आणता आले नाही: ${esc(err?.message || '')}</p>`; return; }
    const c = d.counts || {};
    const tabs = [['open', '⚠️ उघडे'], ['fixed', '🛠 दुरुस्त केलेले'], ['ok', '✅ बरोबरच होते']].map(([k, t]) => `<button type="button" class="admin-btn-${k === status ? 'primary' : 'secondary'}" data-st="${k}">${t} (${c[k] || 0})</button>`).join(' ');
    const groups = d.groups || [];
    host.innerHTML = `<div class="admin-toolbar">${tabs}</div>${groups.length ? groups.map(card).join('') : '<p class="import-hint">इथे काही नाही.</p>'}`;
  }

  function card(g) {
    const opts = Object.entries(g.options || {}).map(([k, v]) => `<div class="qra-opt${k === g.answer ? ' ok' : ''}"><b>${esc(k)})</b> ${esc(v)}${k === g.answer ? ' ✓' : ''}</div>`).join('');
    const why = Object.entries(g.reasons || {}).map(([k, n]) => `<span class="qra-why">${esc(WHY[k] || k)} × ${n}</span>`).join(' ');
    const e = g.engine;
    const where = g.source === 'engine' && e
      ? `🤖 इंजिन · ${esc(e.exam)}वी · ${esc(e.lang)} · ${esc(e.subject)} · ${esc(e.lesson)}${e.no ? ' · Test ' + e.no : e.kind ? ' · ' + esc(e.kind) : ''} · प्रकार: <code>${esc(e.key || '?')}</code>${g.q_index >= 0 ? ' · प्रश्न ' + (g.q_index + 1) : ''}`
      : `📝 Admin · ${esc(g.batch)} · ${esc(g.subject)} · ${esc(g.chapter)} · ${esc(g.quiz_title)}${g.q_index >= 0 ? ' · प्रश्न ' + (g.q_index + 1) : ''}`;
    const btns = status === 'open'
      ? `<button type="button" class="admin-btn-primary" data-res="fixed" data-key="${esc(g.key)}">🛠 दुरुस्त केले</button> <button type="button" class="admin-btn-secondary" data-res="ok" data-key="${esc(g.key)}">✅ बरोबरच आहे</button>`
      : `<button type="button" class="admin-btn-secondary" data-res="open" data-key="${esc(g.key)}">↩ परत उघडा</button>`;
    return `<div class="admin-card pa-section qra-card">
      <div class="pa-row"><h3>👥 ${g.count} ${g.count === 1 ? 'विद्यार्थ्याने' : 'विद्यार्थ्यांनी'} कळवले</h3><small>${esc(when(g.first))} – ${esc(when(g.last))}</small></div>
      <div class="qra-why-row">${why}</div>
      <small class="import-hint">${where}</small>
      ${g.image ? `<img src="${esc(g.image)}" alt="" style="max-width:240px;display:block;margin:6px 0">` : ''}
      <div class="qra-q">${esc(g.question).replace(/\n/g, '<br>')}</div>${opts}
      ${g.notes?.length ? `<div class="qra-notes">💬 ${g.notes.map(esc).join('<br>💬 ')}</div>` : ''}
      ${g.explanation ? `<details><summary>उकल</summary><div class="import-hint">${esc(g.explanation).replace(/\n/g, '<br>')}</div></details>` : ''}
      <small class="import-hint">विद्यार्थी: ${(g.students || []).map(s => esc(s.code) + (s.given ? ' (दिले: ' + esc(s.given) + ')' : '')).join(', ')}</small>
      <div class="admin-toolbar">${btns}</div></div>`;
  }

  if (!document.getElementById('qra-css')) {
    const st = document.createElement('style'); st.id = 'qra-css';
    st.textContent = `.qra-q{margin:8px 0;font-weight:600;line-height:1.5}.qra-opt{padding:4px 8px;border-radius:8px}.qra-opt.ok{background:rgba(22,163,74,.12)}
      .qra-why{display:inline-block;padding:2px 10px;border-radius:999px;background:rgba(234,88,12,.12);color:#c2410c;font-size:.8rem;margin:2px 0}
      .qra-notes{margin:6px 0;padding:6px 10px;border-left:3px solid #f59e0b;background:rgba(245,158,11,.08)}`;
    document.head.appendChild(st);
  }
  window.QREPORTS_ADMIN = { init, load };
})();
