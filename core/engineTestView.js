/* ═══════════════════════════════════════════════════════════════
   core/engineTestView.js — every lesson's Test 1–4 to look at (Digital Teacher plan P5, owner 2026-12-03)

   Teachers (Teacher Dashboard › "🧑‍🏫 Test 1–4") see the same 20 questions their students get in
   "‹धडा› टेस्ट 1 सोपी … 4 मिक्स" — with the answer and the उकल — so they can make their videos.
   Admin sees the same and has the switch "शिक्षकांना दाखवा: चालू / बंद" (server /api/engine-config).
   Read only: nothing is saved, no attempt is made.
   Global: ENGINE_TEST_VIEW.open({ engine: () => Promise<ENGINE>, admin: bool, mount?: element })
═══════════════════════════════════════════════════════════════ */
const ENGINE_TEST_VIEW = (() => {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MEDIA = [['mr', 'मराठी'], ['mrd', 'मराठी (अंक १२३)'], ['en', 'English'], ['semi', 'सेमी इंग्रजी']];
  const CSS = `
  .etv{position:fixed;inset:0;z-index:1200;background:var(--bg,#f6f8fa);color:var(--text,#111);display:flex;flex-direction:column;font-family:inherit}
  .etv-top{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--border,#d0d7de);background:var(--bg2,#fff)}
  .etv-top b{flex:1;font-size:16px}
  .etv-x{border:1px solid var(--border,#d0d7de);background:transparent;border-radius:10px;padding:6px 12px;font-size:16px;cursor:pointer;color:inherit}
  .etv-body{flex:1;overflow:auto;padding:12px 14px 40px;max-width:860px;width:100%;margin:0 auto;box-sizing:border-box}
  .etv-row{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
  .etv-row select{flex:1 1 160px;min-width:0;padding:9px;border-radius:10px;border:1px solid var(--border,#d0d7de);background:var(--bg2,#fff);color:inherit;font-size:14px}
  .etv-b{border:1px solid #e16b13;background:transparent;color:#e16b13;border-radius:20px;padding:8px 14px;font-weight:700;cursor:pointer;font-size:14px}
  .etv-b.on{background:#e16b13;color:#fff}
  .etv-sw{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--border,#d0d7de);border-radius:12px;background:var(--bg2,#fff);margin:6px 0 10px;font-size:14px;flex-wrap:wrap}
  .etv-q{border:1px solid var(--border,#d0d7de);border-radius:12px;background:var(--bg2,#fff);padding:12px;margin:10px 0}
  .etv-q h4{margin:0 0 6px;font-size:13px;color:#e16b13}
  .etv-qt{white-space:pre-line;font-size:15px;line-height:1.6}
  .etv-q img{max-width:100%;height:auto;display:block;margin:8px 0;border-radius:6px;background:#fff}
  .etv-o{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}
  .etv-o div{border:1px solid var(--border,#d0d7de);border-radius:8px;padding:6px 8px;font-size:14px}
  .etv-o div.ok{border-color:#2da44e;background:rgba(45,164,78,.12);font-weight:700}
  .etv-o img{margin:4px 0 0;max-height:120px}
  .etv-q details{margin-top:8px;font-size:14px}
  .etv-q details div{white-space:pre-line;line-height:1.6}
  .etv-note{font-size:13px;opacity:.8}
  @media (max-width:520px){.etv-o{grid-template-columns:1fr}}`;

  let st = null;
  function open({ engine, admin = false } = {}) {
    if (!document.getElementById('etv-css')) { const s = document.createElement('style'); s.id = 'etv-css'; s.textContent = CSS; document.head.appendChild(s); }
    document.getElementById('etv')?.remove();
    const el = document.createElement('div');
    el.id = 'etv'; el.className = 'etv'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Test 1–4');
    el.innerHTML = `<div class="etv-top"><b>📝 प्रत्येक धड्याच्या Test 1–4</b><button type="button" class="etv-x" data-x aria-label="बंद">✕</button></div><div class="etv-body" id="etv-body"><p class="etv-note">इंजिन उघडत आहे…</p></div>`;
    document.body.appendChild(el);
    el.querySelector('[data-x]').onclick = () => el.remove();
    st = { exam: '4', lang: 'mr', sub: '', les: '', no: 1, admin };
    (async () => {
      const body = el.querySelector('#etv-body');
      let cfg = { teacher_tests: true };
      try { cfg = await API.getEngineConfig(); } catch { /* offline: show */ }
      if (!admin && !cfg.teacher_tests) { body.innerHTML = '<p>Admin ने ही सोय सध्या बंद ठेवली आहे.</p>'; return; }
      let E; try { E = await engine(); } catch (e) { body.innerHTML = `<p>इंजिन उघडले नाही: ${esc(e.message || '')}</p>`; return; }
      st.E = E; st.cfg = cfg;
      draw();
    })();
  }

  // each medium's own subjects (owner 2026-12-05, same rule as student-app/dtEngine.js): English medium also has मराठी
  // (third language, made in मराठी); the English-medium (first language) English lessons only for English medium
  const firstLangEn = name => /^English medium/i.test(String(name || ''));
  const subsFor = (cat, lang) => (cat?.subjects || []).map(s => (s.subject === 'English' && lang !== 'en' ? { ...s, lessons: s.lessons.filter(l => !firstLangEn(l.name)) } : s)).filter(s => s.lessons.length);
  const langOf = (sub, lang) => (lang === 'en' && sub === 'मराठी' ? 'mr' : lang);

  function draw() {
    const body = document.getElementById('etv-body'); if (!body) return;
    const E = st.E, cat = E.catalog(st.exam)[0];
    const subs = subsFor(cat, st.lang);
    if (!subs.some(s => s.subject === st.sub)) st.sub = subs[0]?.subject || '';
    const sub = subs.find(s => s.subject === st.sub);
    if (!sub?.lessons.some(l => l.name === st.les)) st.les = sub?.lessons[0]?.name || '';
    const opt = (v, t, cur) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(t)}</option>`;
    body.innerHTML = `
      ${st.admin ? `<div class="etv-sw"><span>शिक्षकांना Test 1–4 दाखवा:</span><button type="button" class="etv-b${st.cfg.teacher_tests ? ' on' : ''}" data-sw="1">चालू</button><button type="button" class="etv-b${st.cfg.teacher_tests ? '' : ' on'}" data-sw="0">बंद</button></div>` + ['4', '7'].map(ex => { const p = st.cfg.practice?.[ex] || { on: false, per_day: 1 }; return `<div class="etv-sw"><span>📄 ${ex === '4' ? '4थी' : '7वी'} रोजचा सराव पेपर (Digital Teacher):</span><button type="button" class="etv-b${p.on ? ' on' : ''}" data-pr="${ex}" data-on="1">चालू</button><button type="button" class="etv-b${p.on ? '' : ' on'}" data-pr="${ex}" data-on="0">बंद</button><label>दिवसाला <select data-prn="${ex}">${[1, 2, 3, 4, 5, 6, 8, 10].map(n => `<option${n === p.per_day ? ' selected' : ''}>${n}</option>`).join('')}</select> पेपर</label></div>`; }).join('') + `` : '<p class="etv-note">तुमच्या विद्यार्थ्यांना Digital Teacher मध्ये हेच प्रश्न मिळतात — यावर तुमचा video बनवू शकता.</p>'}
      ${st.admin ? '<div class="etv-sw" id="etv-courses" style="display:block"></div><div class="etv-sw" id="etv-maha" style="display:block"></div>' : ''}
      <div class="etv-row">
        <select data-k="exam" aria-label="इयत्ता">${opt('4', '4थी शिष्यवृत्ती', st.exam)}${opt('7', '7वी शिष्यवृत्ती', st.exam)}</select>
        <select data-k="lang" aria-label="माध्यम">${MEDIA.map(([v, t]) => opt(v, t, st.lang)).join('')}</select>
      </div>
      <div class="etv-row">
        <select data-k="sub" aria-label="विषय">${subs.map(s => opt(s.subject, s.subject, st.sub)).join('')}</select>
        <select data-k="les" aria-label="धडा">${(sub?.lessons || []).map(l => opt(l.name, l.name, st.les)).join('')}</select>
      </div>
      <div class="etv-row">${[1, 2, 3, 4].map(n => `<button type="button" class="etv-b${n === st.no ? ' on' : ''}" data-no="${n}">${esc(E.testName(st.les, n, n - 1, st.lang === 'en' ? 'en' : 'mr'))}</button>`).join('')}</div>
      <div id="etv-list"><p class="etv-note">प्रश्न बनत आहेत…</p></div>`;
    const savePractice = async (ex, patch) => {
      const cur = st.cfg.practice?.[ex] || { on: false, per_day: 1 };
      try { st.cfg = await API.setEngineConfig({ practice: { [ex]: { ...cur, ...patch } } }); (window.toast || window.APP?.toast || (() => {}))('सराव पेपर ✓', 'success'); }
      catch (err) { (window.toast || window.APP?.toast || alert)(err.message || 'झाले नाही', 'error'); }
      draw();
    };
    body.onchange = e => { if (e.target.dataset.prn) return savePractice(e.target.dataset.prn, { per_day: +e.target.value }); const k = e.target.dataset.k; if (!k) return; st[k] = e.target.value; if (k === 'exam' || k === 'lang') st.sub = ''; if (k !== 'les') st.les = ''; draw(); };
    body.onclick = async e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.no) { st.no = +b.dataset.no; draw(); return; }
      if (b.dataset.pr) return savePractice(b.dataset.pr, { on: b.dataset.on === '1' });
      if (b.dataset.sw != null) {
        try { st.cfg = await API.setEngineConfig({ teacher_tests: b.dataset.sw === '1' }); (window.toast || window.APP?.toast || (() => {}))(st.cfg.teacher_tests ? 'शिक्षकांना दिसेल ✓' : 'शिक्षकांना बंद ✓', 'success'); }
        catch (err) { (window.toast || window.APP?.toast || alert)(err.message || 'झाले नाही', 'error'); }
        draw();
      }
    };
    if (st.admin) { courses(); maha(); }
    list();
  }

  // ── Admin: 🏆 the महा-Test's questions from the engine (made here, pictures uploaded once, kept apart from the
  //    class's bank; a महा-Test schedule with "प्रश्न कुठून: 🤖 इंजिन" draws its papers from them) ──
  // ── 🎓 Engine courses (owner 2026-12-05): the 6 fixed courses made from the engine; the Admin only sets price,
  // offers, cover, on/off (Pricing / Classes tabs). Subjects and lessons come from here; "धडे अपडेट करा" adds new ones.
  const SUBN = { mr: { 'मराठी': 'मराठी', 'गणित': 'गणित', 'बुद्धिमत्ता': 'बुद्धिमत्ता', 'English': 'इंग्रजी' }, en: { 'English': 'English', 'गणित': 'Maths', 'बुद्धिमत्ता': 'Intelligence', 'मराठी': 'Marathi' } };
  const ALIAS = { 'English': ['english', 'इंग्रजी', 'eng'], 'गणित': ['गणित', 'maths', 'math', 'mathematics'], 'बुद्धिमत्ता': ['बुद्धिमत्ता', 'intelligence', 'mat'], 'मराठी': ['मराठी', 'marathi'] };
  function courseSubjects(c) {
    const en = c.lang === 'en', names = SUBN[en ? 'en' : 'mr'];
    return subsFor(st.E.catalog(c.exam)[0], c.lang).map(s => ({ name: names[s.subject] || s.subject, aliases: ALIAS[s.subject] || [], chapters: s.lessons.map(l => (en ? l.name_en || l.name : l.name)) }));
  }
  // 🌐 a few text-only questions of the course for the website / ads (kept on the course; the server has no engine)
  async function courseSamples(c) {
    const plain = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(), out = [];
    for (const s of subsFor(st.E.catalog(c.exam)[0], c.lang)) {
      const lang = c.lang === 'en' || s.subject === 'English' ? 'en' : 'mr';
      let qs = []; try { qs = await st.E.make({ exam: c.exam, subject: s.subject, lessons: s.lessons.slice(0, 6).map(l => l.name), count: 30, level: 0, lang }); } catch { /* next subject */ }
      let n = 0;
      for (const q of qs) {
        if (n >= 4 || q.image || Object.values(q.option_images || {}).some(Boolean)) continue;
        const o = q.options || {}, keys = ['A', 'B', 'C', 'D'];
        const text = plain(q.question), opts = keys.map(k => plain(o[k]));
        if (!text || text.length > 120 || opts.some(t => !t || t.length > 26) || /svg|\$/.test(text + opts.join(''))) continue;
        out.push({ q: text, options: opts, answer: Math.max(0, keys.indexOf(q.answer)), why: plain(q.explanation).replace(/\*\*/g, '').replace(/^Answer:\s*[A-D]\)\s*[^\s]+\s*/i, '').slice(0, 140), subject: (SUBN[c.lang === 'en' ? 'en' : 'mr'][s.subject] || s.subject) }); n++;
      }
    }
    return out;
  }
  // how many kinds of question the course has (the course card's "N प्रकार")
  const courseKinds = c => subsFor(st.E.catalog(c.exam)[0], c.lang).reduce((n, s) => n + s.lessons.reduce((m, l) => m + (l.kinds?.length || l.types || 0), 0), 0);
  const CS = { open: false, msg: '' };
  async function courses() {
    const box = document.getElementById('etv-courses'); if (!box) return;
    if (!CS.open) { box.innerHTML = '<button type="button" class="etv-b" data-cact="open">🎓 Engine courses (4थी / 7वी, 3 माध्यमे)</button> <span class="etv-note">course एकदा engine मधून तयार — विषय, धडे engine कडून; किंमत / offer Admin कडून</span>'; box.onclick = e => { if (e.target.dataset.cact === 'open') { CS.open = true; courses(); } }; return; }
    box.innerHTML = '<p class="etv-note">लोड होत आहे…</p>';
    let d; try { d = await API.engineCoursesGet(); } catch (e) { box.innerHTML = `<p class="etv-note">झाले नाही: ${esc(e.message || '')}</p>`; return; }
    const o = (v, t, cur) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(t)}</option>`;
    const free = d.batches.filter(n => !d.list.some(c => c.linked?.name === n));
    const price = p => [['monthly', '1 म'], ['quarterly', '3 म'], ['halfyearly', '6 म'], ['yearly', 'वर्ष']].filter(([k]) => p[k] > 0).map(([k, n]) => `${n} ₹${p[k]}`).join(' · ') || '⚠️ किंमत ठरवा (Pricing tab)';
    const missing = d.list.filter(c => !c.linked).length;
    box.innerHTML = `<b>🎓 Engine courses</b> <span class="etv-note">विषय व धडे engine मधून येतात — Admin ने बदलू नयेत. किंमत, सूट, cover, चालू/बंद Admin च्या Pricing / Classes tab मधून.</span>
      <div class="etv-row">${missing ? `<button type="button" class="etv-b" data-cact="all">🎓 सगळे ${missing} engine courses तयार करा</button>` : ''}
      <span class="etv-note">नव्या course ला सुरुवातीची किंमत ₹199 / 399 / 699 / 499 — खरी किंमत Pricing मध्ये ठेवा. तयार करताना आपोआप: जुने server प्रश्न, tests, notes जातात (साठा व महा-Test चे engine प्रश्न राहतात); course मध्ये फक्त engine चे धडे; विद्यार्थी नसलेला जुना course जातो, त्याच्या links नव्या course वर येतात.</span></div>` + d.list.map(c => `
      <div class="etv-row" data-ckey="${esc(c.key)}" style="border-top:1px solid #8883;padding-top:6px">
        <span style="flex:1 1 220px"><b>${esc(c.key)}</b> · ${c.exam === '4' ? '4थी' : '7वी'} · ${c.lang === 'en' ? 'English' : c.lang === 'semi' ? 'सेमी' : 'मराठी'} माध्यम<br>
        ${c.linked ? `✅ <b>${esc(c.linked.name)}</b>${c.linked.active ? '' : ' (बंद)'} · ${esc(price(c.linked.prices))} · ${c.linked.subjects.map(s => `${esc(s.name)} ${s.chapters}`).join(', ')}` : '<span class="etv-note">अजून जोडलेला नाही</span>'}</span>
        ${c.linked ? '<button type="button" class="etv-b" data-cact="sync">🔄 धडे अपडेट करा</button>' : `<select data-c="link" aria-label="आधीचा class"><option value="">— आधीचा class जोडा —</option>${free.map(n => o(n, n, c.guess)).join('')}</select><button type="button" class="etv-b" data-cact="link">🔗 जोडा</button><input data-c="name" value="${esc(c.name)}" aria-label="नव्या class चे नाव" style="min-width:220px"><button type="button" class="etv-b" data-cact="new">➕ नवा तयार करा</button>`}
      </div>`).join('') + `<p class="etv-note" id="etv-cmsg">${esc(CS.msg)}</p>`;
    box.onclick = async e => {
      const a = e.target.dataset.cact; if (!a) return; e.stopPropagation();
      if (a === 'all') {
        e.target.disabled = true; const out = [];
        for (const c of d.list) {
          try {
            const samples = await courseSamples(c);
            if (!c.linked) {
              // a class with exactly this name and no key (made by hand earlier) is linked, else a new one is made
              const same = d.batches.includes(c.name) ? { link: c.name } : { name: c.name };
              await API.engineCourseSave({ key: c.key, subjects: courseSubjects(c), samples, kinds: courseKinds(c), ...same });
            }
            // owner 2026-12-06: no separate "clean" button — making the course leaves it engine-only at once
            {
              const r = await API.engineCourseClean({ key: c.key, subjects: courseSubjects(c), samples, kinds: courseKinds(c) });
              const n = Object.values(r.deleted || {}).reduce((x, y) => x + y, 0);
              out.push(`✓ ${r.name}: ${n} जुने काढले${r.old_removed.length ? ' · जुना course गेला: ' + r.old_removed.join(', ') : ''}${r.old_kept.length ? ' · ⚠️ ठेवला (विद्यार्थी आहेत): ' + r.old_kept.join(', ') : ''}`);
            }
          } catch (err) { out.push(`✗ ${c.key}: ${err.message || ''}`); }
        }
        CS.msg = out.join(' | ') || 'काही बाकी नाही'; API.syncServerBatches?.().catch(() => {}); return courses();
      }
      const row = e.target.closest('[data-ckey]'), c = d.list.find(x => x.key === row?.dataset.ckey); if (!c) return;
      const body = { key: c.key, subjects: courseSubjects(c), samples: await courseSamples(c), kinds: courseKinds(c) };
      if (a === 'link') { body.link = row.querySelector('[data-c=link]').value; if (!body.link) { CS.msg = 'आधी class निवडा'; return courses(); } }
      if (a === 'new') body.name = row.querySelector('[data-c=name]').value.trim();
      e.target.disabled = true;
      try {
        const r = await API.engineCourseSave(body);
        // engine-only at once: the old server data of this course (and its old same-key course) goes (साठा stays)
        const cl = await API.engineCourseClean({ key: body.key, subjects: body.subjects, samples: body.samples, kinds: body.kinds }).catch(() => null);
        const n = cl ? Object.values(cl.deleted || {}).reduce((x, y) => x + y, 0) : 0;
        CS.msg = `✓ ${r.name} = ${r.key} · ${r.added} विषय/धडे जोडले${n ? ` · ${n} जुने काढले` : ''}${cl?.old_removed?.length ? ' · जुना course गेला: ' + cl.old_removed.join(', ') : ''}`; API.syncServerBatches?.().catch(() => {});
      }
      catch (err) { CS.msg = 'झाले नाही: ' + (err.message || ''); }
      courses();
    };
  }

  const M = { batch: '', open: false };
  async function maha() {
    const box = document.getElementById('etv-maha'); if (!box) return;
    if (!M.open) { box.innerHTML = '<button type="button" class="etv-b" data-mact="open">🏆 महा-Test साठी इंजिन प्रश्न</button> <span class="etv-note">4थी / 7वी च्या महा-Test चे प्रश्न इंजिनमधून (विद्यार्थ्यांच्या बँकेत दिसत नाहीत)</span>'; box.onclick = e => { if (e.target.dataset.mact === 'open') { M.open = true; maha(); } }; return; }
    const batches = ((await DB.getAllBatches().catch(() => [])) || []).map(b => b.name || b).filter(Boolean);
    if (!batches.includes(M.batch)) M.batch = batches.find(b => /शिष्यवृत्ती|scholar/i.test(b)) || batches[0] || '';
    const ek = (window.API?.engineKeyOf && API.engineKeyOf(M.batch)) || '', ex = ek ? ek.slice(3, 4) : /(^|[^0-9])7\s*(वी|th)|सातवी/i.test(M.batch) ? '7' : '4', lang = ek ? ek.split('-')[1] : /semi|सेमी/i.test(M.batch) ? 'semi' : /english/i.test(M.batch) ? 'en' : 'mr';
    // the class's subjects as the server has them (a महा-Test paper uses those names) + the engine questions kept for each
    let bsubs = [], have = {};
    try { const pool = (await API.adminWeekly('GET', '/pool?batch=' + encodeURIComponent(M.batch) + '&source=engine')).data || []; bsubs = pool.map(x => x.subject); have = Object.fromEntries(pool.map(x => [x.subject, x.questions])); }
    catch { bsubs = ((await DB.getSubjectsByBatch(M.batch).catch(() => [])) || []).map(x => x.name || x); }
    const subs = subsFor(st.E.catalog(ex)[0], lang);
    const o = (v, t, cur) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(t)}</option>`;
    box.innerHTML = `<b>🏆 महा-Test साठी इंजिन प्रश्न</b>
      <div class="etv-row"><select data-m="batch" aria-label="Class">${batches.map(b => o(b, b, M.batch)).join('')}</select></div>
      <p class="etv-note">${ex === '7' ? '7वी' : '4थी'} · ${lang === 'en' ? 'English' : lang === 'semi' ? 'सेमी' : 'मराठी'} माध्यम. इंजिन स्वतः खऱ्या पेपरच्या पद्धतीने (2020–24 च्या पेपरमध्ये प्रत्येक प्रकार जितक्या वेळा आला तितकेच) पूर्ण पेपर बनवते — प्रत्येक आठवड्याचा एक. महा-Test दर आठवड्याला पुढचा न वापरलेला पेपर घेते. महा-Test च्या schedule मध्ये "प्रश्न कुठून: 🤖 इंजिन" आणि पेपरमध्ये विषयांचे प्रश्न खालीलप्रमाणे ठेवा.</p>
      <div class="etv-row"><label>किती आठवड्यांचे पेपर <select data-m="weeks">${[1, 2, 4, 8, 12].map(n => o(String(n), String(n), '4')).join('')}</select></label></div>
      ${subs.map(x => { const def = bsubs.includes(x.subject) ? x.subject : ''; return `<div class="etv-row" data-sub="${esc(x.subject)}"><span style="flex:1 1 110px">${esc(x.subject)}</span>
        <select data-m="to" aria-label="class चा विषय">${o('', '— नको —', def)}${bsubs.map(b => o(b, b, def)).join('')}</select>
        <span class="etv-note">पेपरमध्ये ${(window.SCH?.PAPER_N || {})[x.subject] || 50} प्रश्न · आत्ता: ${have[def] || 0}</span></div>`; }).join('')}
      <div class="etv-row"><button type="button" class="etv-b on" data-mact="fill">🤖 प्रश्न बनवा आणि जतन करा</button><button type="button" class="etv-b" data-mact="clear">🗑️ या class चे सगळे काढा</button></div>
      <p class="etv-note" id="etv-mst"></p>`;
    const stat = t => { const e = document.getElementById('etv-mst'); if (e) e.textContent = t; };
    box.onchange = e => { e.stopPropagation(); if (e.target.dataset.m === 'batch') { M.batch = e.target.value; maha(); } };
    box.onclick = async e => {
      const a = e.target.dataset.mact; if (!a) return; e.stopPropagation();
      if (a === 'clear') { if (!confirm(M.batch + ' चे सगळे इंजिन महा-Test प्रश्न काढायचे?')) return; const r = await API.enginePoolClear(M.batch, ''); stat(`🗑️ ${r?.removed || 0} काढले`); return maha(); }
      if (a !== 'fill') return;
      const G = window.SCHGEN; if (!G) return stat('इंजिन नाही');
      e.target.disabled = true; let total = 0;
      const weeks = +box.querySelector('[data-m=weeks]').value, base = Math.floor(Date.now() / 1000);   // paper sets: older first
      try {
        for (let w = 1; w <= weeks; w++) for (const row of box.querySelectorAll('[data-sub]')) {
          const sub = row.dataset.sub, to = row.querySelector('[data-m=to]').value, n = (window.SCH?.PAPER_N || {})[sub] || 50;
          if (!to) continue;
          stat(`पेपर ${w}/${weeks} · ${sub}: ${n} प्रश्न बनत आहेत…`);
          const lsn = new Set((subs.find(x => x.subject === sub)?.lessons || []).map(l => l.name));
          const keys = (G.GROUPS[ex][sub] || []).filter(x => lsn.has(x[0])).flatMap(x => x[1]);
          const items = G.generate(ex, sub, keys, n, 3, true, langOf(sub, lang));   // weighted = the real papers' pattern
          const recs = (await G.toBankQuestions(items, { exam: ex, batch: M.batch, subject: to }, (k, i, m) => stat(`पेपर ${w} · ${sub}: ${k === 'upload' ? 'चित्रे जतन' : 'चित्रे'} ${i}/${m}`)))
            .map((r, i) => ({ ...r, set: base + w, seq: i }));
          for (let i = 0; i < recs.length; i += 100) { const r = await API.enginePoolAdd(M.batch, to, recs.slice(i, i + 100)); total += r?.added || 0; }
        }
        stat(`✓ ${weeks} पेपर, ${total} प्रश्न जतन झाले`);
      } catch (err) { stat('झाले नाही: ' + (err.message || '')); }
      e.target.disabled = false;
      setTimeout(maha, 1500);
    };
  }

  async function list() {
    const box = document.getElementById('etv-list'); if (!box || !st.les) return;
    const key = [st.exam, st.lang, st.sub, st.les, st.no].join('|');
    let qs; try { qs = await st.E.fixedTest({ exam: st.exam, subject: st.sub, lesson: st.les, no: st.no, lang: langOf(st.sub, st.lang) }); }
    catch (e) { box.innerHTML = `<p>${esc(e.message || 'प्रश्न बनले नाहीत')}</p>`; return; }
    if ([st.exam, st.lang, st.sub, st.les, st.no].join('|') !== key) return;   // changed meanwhile
    const L = st.lang === 'en';
    box.innerHTML = `<p class="etv-note">${qs.length} ${L ? 'questions' : 'प्रश्न'} · ${L ? 'the same for every student' : 'सगळ्या विद्यार्थ्यांसाठी सारखे'}</p>` + qs.map((q, i) => `
      <div class="etv-q"><h4>${L ? 'Q' : 'प्र.'} ${i + 1}</h4>
        <div class="etv-qt">${esc(q.question)}</div>${q.image ? `<img src="${q.image}" alt="">` : ''}
        <div class="etv-o">${['A', 'B', 'C', 'D'].map(k => `<div class="${k === q.answer ? 'ok' : ''}">${k}) ${esc(q.options[k] || '')}${q.option_images?.[k] ? `<img src="${q.option_images[k]}" alt="">` : ''}${k === q.answer ? ' ✓' : ''}</div>`).join('')}</div>
        <details><summary>${L ? 'Solution' : 'उकल'}</summary><div>${esc(q.explanation || '').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</div>${q.sol_image ? `<img src="${q.sol_image}" alt="">` : ''}</details>
      </div>`).join('');
  }
  return { open };
})();
if (typeof window !== 'undefined') window.ENGINE_TEST_VIEW = ENGINE_TEST_VIEW;
