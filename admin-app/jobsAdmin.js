/* ════════════════════════════════════════
   jobsAdmin.js — Admin › 👔 भरती
   Global: JOBS_ADMIN

   Applications from nkseduorbit.in/job (newspaper ad, owner 2026-12-19): the Register answers (text only, in
   Atlas), a 📄 Resume page made from them, 🏫 Field names (no post open yet — call when it opens), status
   🆕 नवीन → 📞 बोललो → 🗓️ Interview → ✅ निवड / ❌ नाही ("नाही" is deleted by itself after 180 days), a note,
   📞 Call / 💬 WhatsApp, and the list as a CSV for Excel.
════════════════════════════════════════ */
const JOBS_ADMIN = (() => {
  const $ = id => document.getElementById(id);
  const _esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const ST = [['new', '🆕 नवीन'], ['talked', '📞 बोललो'], ['interview', '🗓️ Interview'], ['selected', '✅ निवड'], ['no', '❌ नाही']];
  const ROLE = { calling: '📞 Calling', field: '🏫 Marketing Executive' };
  let _list = [], _f = { st: '', role: '', q: '' }, _ready = false, _key = null;   // _key: the test's answer key (Admin only)
  const fmt = d => d ? new Date(d).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';

  function _shell() {
    $('jobs-admin').innerHTML = `
      <div class="jobs-head"><h2 style="margin:0">👔 भरती <span class="import-hint" id="jobs-count"></span></h2>
        <div class="jobs-tools"><button type="button" class="btn btn-secondary" id="jobs-reload">🔄</button><button type="button" class="btn btn-secondary" id="jobs-csv">⬇️ Excel (CSV)</button></div></div>
      <p class="import-hint">nkseduorbit.in/job वरून आलेले अर्ज. Paper च्या जाहिरातीत हीच link द्या.</p>
      <div class="jobs-filters">
        <select class="admin-input" id="jobs-st"><option value="">सगळे</option>${ST.map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select>
        <select class="admin-input" id="jobs-role"><option value="">सगळी कामं</option>${Object.entries(ROLE).map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select>
        <input class="admin-input" id="jobs-q" placeholder="🔍 नाव / नंबर / जिल्हा">
      </div>
      <div id="jobs-list"><p class="import-hint">⏳ लोड होत आहे…</p></div>
      <style>
        .jobs-head{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}.jobs-tools{display:flex;gap:8px}
        .jobs-filters{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.jobs-filters>*{flex:1 1 150px;min-width:0}
        .job{border:1px solid var(--border,#e5e7eb);border-radius:14px;padding:12px 14px;margin:10px 0;background:var(--surface,#fff)}
        .job.new{border-left:5px solid #ff4d8d}.job h3{margin:0;font-size:1.05rem}.job .meta{font-size:.85rem;opacity:.75}
        .job dl{display:grid;grid-template-columns:minmax(110px,max-content) 1fr;gap:3px 12px;margin:8px 0;font-size:.92rem}.job dt{opacity:.7}.job dd{margin:0;min-width:0;overflow-wrap:anywhere}
        .job .row{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:8px}.job .row .btn{padding:6px 10px;font-size:.88rem}
        .job .stb[aria-pressed=true]{outline:2px solid #6d3cf0}.job textarea{width:100%;min-height:52px;margin-top:8px}
        .jt{border:1px dashed #6d3cf0;border-radius:12px;padding:8px 12px;margin:8px 0}.jt summary{cursor:pointer;font-weight:700}.jt .ok{color:#15803d}.jt .bad{color:#b91c1c}
        .jt .w{border-top:1px solid var(--border,#e5e7eb);padding:8px 0}.jt .w p{margin:3px 0}.jt .model{font-size:.85rem;opacity:.75}.jt input[type=number]{width:70px}
        .jt .tot{display:flex;gap:12px;flex-wrap:wrap;font-weight:700;margin:6px 0}
      </style>`;
    $('jobs-reload').onclick = _load; $('jobs-csv').onclick = _csv;
    $('jobs-st').onchange = e => { _f.st = e.target.value; _paint(); };
    $('jobs-role').onchange = e => { _f.role = e.target.value; _paint(); };
    $('jobs-q').oninput = e => { _f.q = e.target.value.trim().toLowerCase(); _paint(); };
    $('jobs-list').addEventListener('click', _click); $('jobs-list').addEventListener('change', _change);
  }

  const _shown = () => _list.filter(a => (!_f.st || a.status === _f.st) && (!_f.role || a.role === _f.role)
    && (!_f.q || `${a.name} ${a.mobile} ${a.answers['तालुका / जिल्हा'] || ''} ${a.answers['गाव'] || ''}`.toLowerCase().includes(_f.q)));
  const _ans = v => Array.isArray(v) ? v.join(', ') : v;

  function _paint() {
    const L = _shown(), nNew = _list.filter(a => a.status === 'new').length;
    $('jobs-count').textContent = `· ${_list.length} अर्ज${nNew ? ` · 🆕 ${nNew} नवीन` : ''}`;
    $('jobs-list').innerHTML = L.length ? L.map(a => `
      <article class="job${a.status === 'new' ? ' new' : ''}" data-id="${_esc(a.id)}">
        <h3>${_esc(a.name)} <span class="meta">· ${ROLE[a.role] || a.role} · ${_esc(a.mobile)} · ${fmt(a.at)}</span></h3>
        <dl>${Object.entries(a.answers).filter(([, v]) => _ans(v)).map(([k, v]) => `<dt>${_esc(k)}</dt><dd>${_esc(_ans(v))}</dd>`).join('')}</dl>
        ${a.role === 'calling' ? _test(a) : ''}
        <div class="row">
          <button type="button" class="btn btn-primary" data-cv>📄 Resume</button>
          <a class="btn btn-secondary" href="tel:+91${_esc(a.mobile)}">📞 Call</a>
          <a class="btn btn-secondary" href="https://wa.me/91${_esc(a.mobile)}?text=${encodeURIComponent(`नमस्कार ${a.name}, NKs EduOrbit मधून. तुमचा ${a.role === 'field' ? 'Marketing Executive' : 'Calling'} च्या कामाचा अर्ज मिळाला आहे.`)}" target="_blank" rel="noopener">💬 WhatsApp</a>
        </div>
        <div class="row">${ST.map(([k, t]) => `<button type="button" class="btn btn-secondary stb" data-st="${k}" aria-pressed="${a.status === k}">${t}</button>`).join('')}</div>
        <textarea class="admin-input" data-note placeholder="तुमची टीप (उदा. बोलणं चांगलं, सोमवारी interview)">${_esc(a.note)}</textarea>
      </article>`).join('') : '<p class="import-hint">अजून अर्ज नाहीत.</p>';
  }

  // 📝 the first-round test (owner 2026-12-24): MCQ marked by the server; written answers + maturity marked here with the
  // model answers beside them; ✅ round 1 → the candidate picks a call time on his link; role-play marks after the call;
  // ✅ निवड → his link shows the course pages to learn from
  const pf = (v, p) => v == null ? '' : `<span class="${v >= p ? 'ok' : 'bad'}">${v >= p ? '✅' : '❌'}</span>`;
  function _test(a) {
    const t = a.test;
    if (!t) return '<div class="jt">📝 Test link नाही (जुना अर्ज) <button type="button" class="btn btn-secondary" data-mk>📝 Test link बनवा</button></div>';
    const wa = `https://wa.me/91${a.mobile}?text=${encodeURIComponent(`नमस्कार ${a.name} 🙏 NKs EduOrbit मधून. Calling च्या कामासाठी निवडीची पहिली फेरी — 20 मिनिटांची online test (एकदाच). शांत जागी, internet चालू असताना उघडा 👇\n${t.link}`)}`;
    const links = `<a class="btn btn-secondary" href="${_esc(wa)}" target="_blank" rel="noopener">💬 Test ची link पाठवा</a> <button type="button" class="btn btn-secondary" data-copy="${_esc(t.link)}">📋 Link copy</button>`;
    if (!t.submitted) return `<div class="jt">📝 Test: ${t.started ? '⏳ सुरू केली ' + fmt(t.started) : 'अजून दिली नाही'} <div class="row">${links}</div></div>`;
    const K = _key, P = (K && K.pass) || { online: 70, maturity: 28, roleplay: 18 };
    const wr = id => { const k = K && K.written[id]; return `<div class="w"><p><b>${_esc(k ? k.q : id)}</b> (${k ? k.marks : ''} गुण)</p><p>✍️ ${_esc(t.answers[id] || '— (रिकामं)')}</p>${k ? `<p class="model">💡 आदर्श: ${_esc(k.model)}</p>` : ''}<label>गुण: <input type="number" min="0" max="${k ? k.marks : 10}" step="0.5" data-g="${id}" value="${t.grades[id] ?? ''}"></label></div>`; };
    const wrong = K ? Object.entries(K.mcq).filter(([id, q]) => t.answers[id] !== q.a).map(([id, q]) => `<p>❌ ${_esc(q.q)}<br><span class="model">दिलं: ${_esc(t.answers[id] ? (q.o || {})[t.answers[id]] || t.answers[id] : '— (सोडवला नाही)')} · बरोबर: ${_esc(q.t)}</span></p>`).join('') : '';
    return `<details class="jt"><summary>📝 Test जमा ${fmt(t.submitted)} · MCQ ${t.mcq}/70 · Online ${t.online}/100 ${pf(t.online, P.online)} · Maturity ${t.maturity}/40 ${pf(t.maturity, P.maturity)}${t.r1 ? ' · पहिली फेरी: ' + (t.r1 === 'pass' ? '✅' : '❌') : ''}${t.slot ? ' · 📅 ' + _esc(t.slot.day + ', ' + t.slot.time) : ''}</summary>
      ${wrong ? `<details><summary>चुकलेले MCQ</summary>${wrong}</details>` : '<p class="ok">✅ सगळे MCQ बरोबर</p>'}
      <h4>विभाग D (30)</h4>${['d18', 'd19', 'd20'].map(wr).join('')}
      <h4>Maturity (40)</h4>${['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8'].map(wr).join('')}
      <div class="tot">Online ${t.online}/100 ${pf(t.online, P.online)} · Maturity ${t.maturity}/40 ${pf(t.maturity, P.maturity)}</div>
      <div class="row"><button type="button" class="btn btn-primary" data-r1="pass">✅ पहिली फेरी pass (वेळ विचारा)</button><button type="button" class="btn btn-secondary" data-r1="fail">❌ नापास</button>${links}</div>
      ${t.slot ? `<p>📅 उमेदवाराने call साठी निवडलेली वेळ: <b>${_esc(t.slot.day)}, ${_esc(t.slot.time)}</b>${t.slot.note ? ' · ' + _esc(t.slot.note) : ''}</p>` : t.r1 === 'pass' ? '<p>⏳ उमेदवाराने अजून वेळ निवडली नाही (त्याच्या test link वर विचारलं आहे)</p>' : ''}
      <h4>📞 Phone role-play (25) — call नंतर</h4>${((K && K.roleplay) || []).map(([k, l]) => `<label style="display:inline-block;margin:3px 10px 3px 0">${_esc(l)}: <input type="number" min="0" max="5" step="0.5" data-rp="${k}" value="${t.rp[k] ?? ''}"></label>`).join('')}
      <div class="tot">Role-play ${t.roleplay}/25 ${t.roleplay ? pf(t.roleplay, P.roleplay) : ''}</div>
      <p class="model">सगळे pass → वर "✅ निवड" दाबा: उमेदवाराच्या link वर प्रत्येक course चं माहितीचं पान दिसेल (calls साठी शिकायला).</p></details>`;
  }

  async function _click(ev) {
    const card = ev.target.closest('.job'); if (!card) return; const id = card.dataset.id, a = _list.find(x => x.id === id);
    const sb = ev.target.closest('[data-st]');
    if (ev.target.closest('[data-cv]') && a) return _cv(a);
    const cp = ev.target.closest('[data-copy]'); if (cp) { try { await navigator.clipboard.writeText(cp.dataset.copy); cp.textContent = '✅ Copy झालं'; } catch { alertBox('Copy झालं नाही — link: ' + cp.dataset.copy); } return; }
    const r1 = ev.target.closest('[data-r1]'), mk = ev.target.closest('[data-mk]');
    if ((r1 || mk) && a) { try { Object.assign(a, (await API.jobsUpdate(id, mk ? { makeTest: true } : { r1: r1.dataset.r1 })).data); _paint(); } catch (e) { alertBox(e?.message || 'Save झालं नाही'); } return; }
    if (sb && a && a.status !== sb.dataset.st) { try { Object.assign(a, (await API.jobsUpdate(id, { status: sb.dataset.st })).data); _paint(); } catch (e) { alertBox(e?.message || 'Save झालं नाही'); } }
  }
  async function _change(ev) {
    const g = ev.target.closest('[data-g],[data-rp]');
    if (g) { const id = g.closest('.job').dataset.id, a = _list.find(x => x.id === id), body = g.dataset.g ? { grades: { [g.dataset.g]: g.value } } : { roleplay: { [g.dataset.rp]: g.value } };
      try { const open = [...g.closest('.job').querySelectorAll('details')].map(d => d.open); Object.assign(a, (await API.jobsUpdate(id, body)).data); _paint(); const card = document.querySelector(`.job[data-id="${id}"]`); if (card) card.querySelectorAll('details').forEach((d, i) => { d.open = !!open[i]; }); } catch (e) { alertBox(e?.message || 'गुण save झाले नाहीत'); } return; }
    if (!ev.target.matches('[data-note]')) return; const id = ev.target.closest('.job').dataset.id, a = _list.find(x => x.id === id);
    try { Object.assign(a, (await API.jobsUpdate(id, { note: ev.target.value })).data); ev.target.style.borderColor = '#15803d'; } catch (e) { alertBox(e?.message || 'टीप save झाली नाही'); }
  }
  const alertBox = m => { const p = document.createElement('p'); p.className = 'import-hint'; p.style.color = '#b91c1c'; p.textContent = '⚠️ ' + m; $('jobs-list').prepend(p); setTimeout(() => p.remove(), 5000); };

  // 📄 the resume, made from the Register answers (owner 2026-12-19: no resume file is asked) — a clean page to read, print or save as PDF
  function _cv(a) {
    const row = (k, v) => v ? `<tr><th>${_esc(k)}</th><td>${_esc(v)}</td></tr>` : '';
    const html = `<!doctype html><html lang="mr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Resume · ${_esc(a.name)}</title>
      <style>body{font:15px/1.6 system-ui,"Noto Sans Devanagari",sans-serif;color:#1d1640;max-width:720px;margin:24px auto;padding:0 16px}h1{margin:0}p.s{margin:2px 0 16px;color:#625b86}
      h2{font-size:1rem;margin:18px 0 6px;border-bottom:2px solid #6d3cf0;padding-bottom:3px}table{width:100%;border-collapse:collapse}th,td{text-align:left;vertical-align:top;padding:5px 8px;border-bottom:1px solid #e6e1f7}th{width:38%;color:#625b86;font-weight:600}</style></head><body>
      <h1>${_esc(a.name)}</h1><p class="s">${ROLE[a.role] || a.role} · 📱 ${_esc(a.mobile)} · अर्ज: ${fmt(a.at)}</p>
      <h2>वैयक्तिक माहिती</h2><table>${['गाव', 'तालुका / जिल्हा', 'वय', 'शिक्षण', 'भाषा', 'Two-wheeler + licence', 'फिरू शकतील ते तालुके', 'शाळांशी ओळख'].map(k => row(k, _ans(a.answers[k]))).join('')}</table>
      <h2>कामाची तयारी</h2><table>${['शांत जागा / phone / net', 'रोज तास', 'वेळ', 'कधीपासून', 'App वापरलं', '₹20,000 target'].map(k => row(k, _ans(a.answers[k]))).join('')}</table>
      <h2>अनुभव</h2><p>${_esc(_ans(a.answers['अनुभव']) || '—')}</p>
      ${a.role === 'field' ? '' : `
      <h2>"फी जास्त आहे" — उमेदवाराचं उत्तर</h2><p>${_esc(_ans(a.answers['"फी जास्त आहे" — उत्तर']) || '—')}</p>`}
      ${a.note ? `<h2>आमची टीप</h2><p>${_esc(a.note)}</p>` : ''}</body></html>`;
    window.open(URL.createObjectURL(new Blob([html], { type: 'text/html' })), '_blank');
  }

  function _csv() {
    const keys = [...new Set(_list.flatMap(a => Object.keys(a.answers)))];
    const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [['तारीख', 'काम', 'नाव', 'नंबर', 'स्थिती', 'टीप', ...keys].map(q).join(','),
      ..._shown().map(a => [fmt(a.at), ROLE[a.role] || a.role, a.name, a.mobile, (ST.find(s => s[0] === a.status) || [, a.status])[1], a.note, ...keys.map(k => _ans(a.answers[k]))].map(q).join(','))];
    const link = document.createElement('a'); link.href = URL.createObjectURL(new Blob(['﻿' + rows.join('\n')], { type: 'text/csv' }));
    link.download = `bharti-${new Date().toISOString().slice(0, 10)}.csv`; link.click();
  }

  async function _load() {
    try { if (!_key) _key = (await API.jobsTestKey().catch(() => ({}))).data || null; _list = (await API.jobsList()).data || []; _paint(); }
    catch (e) { $('jobs-list').innerHTML = `<p class="import-hint">⚠️ ${_esc(e?.message || 'लोड झालं नाही')}</p>`; }
  }
  function init() { if (!_ready) { _shell(); _ready = true; } _load(); }
  return { init };
})();
window.JOBS_ADMIN = JOBS_ADMIN;
