/* ════════════════════════════════════════
   quoteStock.js — Admin › 💬 सुविचार (owner 2026-12-06): add more of the day's thoughts shown on the
   students' Home (engine courses). The app already has 600 (core/quoteBank.js); lines added here are kept in
   the साठा (/api/sch-stock, exam 'quotes', kind 'quote', entry { mr, en, by }) and reach the phones with the
   sync (core/engineStock.js) — no app update needed. Never twice: a line already in the app or saved is skipped.
   A line in one language only is shown only to that medium (English medium never gets Marathi).
   Global: QUOTE_STOCK
════════════════════════════════════════ */
const QUOTE_STOCK = (() => {
  'use strict';
  const EXAM = 'quotes', KIND = 'quote';
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => String(s || '').normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, '').toLowerCase();
  const toast = (m, t = 'info') => (window.APP?.toast ? APP.toast(m, t) : console.log(m));
  let ov = null, saved = [], batches = [], tab = 'add', rows = [];

  async function load() {
    const d = await window.API.schStockGet(EXAM).catch(() => null);
    batches = d?.batches || []; saved = (d?.items || []).filter(i => i.kind === KIND);
  }
  // keys already there: the app's 600 + saved
  function haveKeys() {
    const s = new Set();
    (window.QUOTE_BANK?.RAW || []).forEach(r => { s.add(norm(r[2])); s.add(norm(r[3])); });
    saved.forEach(i => { if (i.entry?.mr) s.add(norm(i.entry.mr)); if (i.entry?.en) s.add(norm(i.entry.en)); });
    s.delete(''); return s;
  }
  // one line: "मराठी वाक्य | English sentence | नाव (हवं तर)"
  function parse(text) {
    const have = haveKeys(), seen = new Set();
    return String(text || '').split(/\r?\n/).map(l => l.trim()).filter(Boolean).map(line => {
      const [mr = '', en = '', ...rest] = line.split('|').map(x => x.trim()), by = rest.filter(Boolean).join('|');
      const r = { mr, en, by, show: line };
      if (!mr && !en) return { ...r, st: 'bad', msg: 'वाक्य नाही' };
      if (mr && !/[ऀ-ॿ]/.test(mr)) return { ...r, st: 'bad', msg: 'पहिला भाग मराठीत हवा' };
      if (en && /[ऀ-ॿ]/.test(en)) return { ...r, st: 'bad', msg: 'दुसरा भाग English मध्ये हवा' };
      if ((mr + en).length > 400) return { ...r, st: 'bad', msg: 'खूप मोठं वाक्य' };
      const k = [norm(mr), norm(en)].filter(Boolean);
      if (k.some(x => have.has(x) || seen.has(x))) return { ...r, st: 'dup', msg: 'आधीच आहे' };
      k.forEach(x => seen.add(x));
      return { ...r, st: 'new', msg: !en ? 'फक्त मराठी/सेमी ला दिसेल' : !mr ? 'फक्त English माध्यमाला दिसेल' : '' };
    });
  }
  function css() {
    if (document.getElementById('qs-css')) return;
    const st = document.createElement('style'); st.id = 'qs-css';
    st.textContent = `.qs-ov{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:9999;display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:24px 12px}
.qs-box{background:#fff;color:#0f172a;border-radius:14px;max-width:760px;width:100%;padding:16px 18px;box-shadow:0 20px 50px rgba(0,0,0,.3)}
.qs-top{display:flex;justify-content:space-between;align-items:center;gap:8px}.qs-top h3{margin:0;font-size:1.1rem}
.qs-tabs{display:flex;gap:6px;margin:12px 0}.qs-tab{border:1px solid #cbd5e1;background:#f8fafc;border-radius:99px;padding:6px 12px;cursor:pointer;font-weight:700}
.qs-tab[aria-selected=true]{background:#4f46e5;color:#fff;border-color:#4f46e5}
.qs-box textarea{width:100%;min-height:150px;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:10px;padding:10px;font:inherit}
.qs-b{border:0;border-radius:10px;padding:8px 14px;font-weight:800;background:#4f46e5;color:#fff;cursor:pointer}.qs-b.g{background:#e2e8f0;color:#0f172a}
.qs-note{color:#64748b;font-size:.85rem}.qs-row{border-bottom:1px solid #eef2f7;padding:7px 2px;font-size:.92rem;display:flex;gap:8px;align-items:flex-start;justify-content:space-between}
.qs-row small{color:#64748b}.qs-new{color:#15803d}.qs-dup{color:#a16207}.qs-bad{color:#b91c1c}`;
    document.head.appendChild(st);
  }
  function render() {
    if (!ov) return;
    const body = ov.querySelector('#qs-body');
    ov.querySelectorAll('[data-qs-tab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.qsTab === tab)));
    ov.querySelector('#qs-count').textContent = `app मध्ये ${window.QUOTE_BANK?.RAW?.length || 600} + तुम्ही जोडलेले ${saved.length}`;
    if (tab === 'add') {
      const n = rows.filter(r => r.st === 'new').length;
      body.innerHTML = `<p class="qs-note">एका ओळीत एक सुविचार: <b>मराठी वाक्य | English sentence | नाव (हवं तर)</b>. नाव फक्त खरंच त्या व्यक्तीचं वाक्य असेल तरच लिहा. उदा.<br>
        <code>रोज थोडं वाचा, रोज थोडं वाढा. | Read a little every day, grow a little every day.</code><br>
        <code>उठा, जागे व्हा आणि ध्येय गाठेपर्यंत थांबू नका. | Arise, awake, and stop not till the goal is reached. | स्वामी विवेकानंद|Swami Vivekananda</code></p>
        <textarea id="qs-text" placeholder="मराठी वाक्य | English sentence | नाव">${esc(ov._text || '')}</textarea>
        <div style="display:flex;gap:8px;margin:10px 0"><button type="button" class="qs-b g" data-qs="check">🔍 तपासा</button>
        <button type="button" class="qs-b" data-qs="save" ${n ? '' : 'disabled style="opacity:.5"'}>💾 ${n} नवे save करा</button></div>
        ${rows.map(r => `<div class="qs-row"><span>${esc(r.show)}</span><small class="qs-${r.st}">${r.st === 'new' ? '✅ नवा' : r.st === 'dup' ? '⏭️ आधीच आहे' : '⚠️ ' + esc(r.msg)}${r.st === 'new' && r.msg ? ' · ' + esc(r.msg) : ''}</small></div>`).join('')}`;
    } else {
      body.innerHTML = saved.length ? saved.slice().reverse().map(i => `<div class="qs-row"><span>${esc(i.entry?.mr || '')}${i.entry?.en ? `<br><small>${esc(i.entry.en)}</small>` : ''}${i.entry?.by ? `<br><small>— ${esc(i.entry.by)}</small>` : ''}</span>
        <button type="button" class="qs-b g" data-qs-del="${esc(i.id)}" title="काढा">🗑️</button></div>`).join('')
        : '<p class="qs-note">अजून तुम्ही एकही सुविचार जोडलेला नाही. App मधले 600 रोज बदलून दिसतात.</p>';
    }
  }
  async function onClick(e) {
    const t = e.target.closest('button, .qs-ov'); if (!t) return;
    if (t === ov && e.target === ov || t.dataset.qs === 'close') { ov.remove(); ov = null; return; }
    if (t.dataset.qsTab) { tab = t.dataset.qsTab; render(); return; }
    if (t.dataset.qs === 'check') { ov._text = ov.querySelector('#qs-text').value; rows = parse(ov._text); if (!rows.length) toast('आधी सुविचार लिहा', 'error'); render(); return; }
    if (t.dataset.qs === 'save') {
      const fresh = rows.filter(r => r.st === 'new'); if (!fresh.length) return;
      t.disabled = true;
      try {
        const r = await window.API.schStockSave({ exam: EXAM, name: `💬 सुविचार – ${new Date().toLocaleDateString('mr-IN')}`, source: 'admin', status: 'live',
          items: fresh.map(x => ({ kind: KIND, norm: norm(x.mr) || norm(x.en), entry: { mr: x.mr, en: x.en, ...(x.by ? { by: x.by } : {}) } })) });
        toast(`✅ ${r?.data?.saved ?? fresh.length} सुविचार जोडले — पुढच्या sync ला सगळ्या phones वर`, 'success');
        ov._text = ''; rows = []; await load(); tab = 'saved'; render();
      } catch (err) { toast(err?.message || 'Save झालं नाही', 'error'); t.disabled = false; }
      return;
    }
    if (t.dataset.qsDel) {
      const q = 'हा सुविचार काढायचा? phones वरूनही जाईल.'; if (!(window.UI?.confirmAsync ? await UI.confirmAsync(q) : confirm(q))) return;
      try { await window.API.schStockDeleteItem(t.dataset.qsDel); await load(); render(); toast('काढला', 'success'); }
      catch (err) { toast(err?.message || 'काढता आला नाही', 'error'); }
    }
  }
  async function open() {
    css(); ov?.remove(); tab = 'add'; rows = [];
    ov = document.createElement('div'); ov.className = 'qs-ov';
    ov.innerHTML = `<div class="qs-box" role="dialog" aria-modal="true" aria-label="सुविचार"><div class="qs-top"><h3>💬 सुविचार — विद्यार्थ्यांच्या Home वर रोज नवे</h3><button type="button" class="qs-b g" data-qs="close">✕</button></div>
      <div class="qs-note" id="qs-count"></div>
      <div class="qs-tabs" role="tablist"><button type="button" class="qs-tab" role="tab" data-qs-tab="add">✍️ नवे जोडा</button><button type="button" class="qs-tab" role="tab" data-qs-tab="saved">📦 जोडलेले</button></div>
      <div id="qs-body"><p class="qs-note">⏳</p></div></div>`;
    document.body.appendChild(ov); ov.addEventListener('click', onClick);
    await load(); render();
  }
  return { open, parse };
})();
if (typeof window !== 'undefined') window.QUOTE_STOCK = QUOTE_STOCK;
