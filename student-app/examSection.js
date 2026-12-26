/* ════════════════════════════════════════
   examSection.js — 🎒 शालेय / 🎯 स्पर्धा परीक्षा (owner 2026-12-09, demo artifact FZi7zMaR5imS7MxfE75sX2)   Global: EXAM_SECTION
   Two sections of one app. A course's section is its group in the server's course registry (API.engineGroupOf —
   utils/engineCourses.js COURSES line `group`), never its name, so a new exam (TAIT, police …) = one registry line.
     • no screen before the login (owner 2026-12-14: the splash + name show first). The 🎒 शालेय / 🎯 स्पर्धा परीक्षा
       choice sits where a course is chosen: Register (mountRegPicker: section → medium → class / exam → course) and
       🎁 Free tests (its 🎯 tab opens Register with the exam course). ⇄ विभाग बदला in Profile (choose()).
     • the exam section: an adult signs up alone (no school, no teacher code, no parents), no teacher / parent parts,
       the Digital Teacher speaks to an adult (tone words only), 2 free days (server: FREE_DAYS_EXAM).
     • the exam महा-Test: Sunday 11:00 on the phone only — the full paper made by the engine with the seed of the week +
       the course (everyone the same paper), marked on the phone; the first one free, later ones with the plan; the score
       goes once to the rank worker (core/examConfig.js RANK_URL; off = "rank लवकरच"); a rank card drawn on the phone.
     • Telegram: a Play install referrer utm_source=telegram&course=<key> (or the same in a web link) skips the choice,
       opens the registration with that exam course chosen, and the course after login.
     • "लवकरच" courses: one tap per wished course (several allowed) → the worker once (kept on the phone while it is off);
       when a wished course comes in the registry, a card says so (a phone flag).
   No new Render / Atlas call: the course groups and the "लवकरच" lists ride on the pricing list and login / me.
════════════════════════════════════════ */
const EXAM_SECTION = (() => {
  const CFG = () => window.NKS_EXAM_CFG || { RANK_URL: '', MAHA: {} };
  const SKEY = 'nks_section', LKEY = 'nks_ui_lang', VKEY = 'xs_votes', DKEY = 'xs_device', REFKEY = 'xs_ref_course';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ls = {
    get(k) { try { return localStorage.getItem(k) || ''; } catch { return ''; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
    json(k, d) { try { return JSON.parse(localStorage.getItem(k) || '') ?? d; } catch { return d; } },
    put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
  };
  const toast = (m, t = 'info') => (window.APP?.toast ? APP.toast(m, t) : console.log(m));
  // a clock the tests can set ("simulate a Sunday"); the app uses the phone's never-going-back clock
  let _clock = null;
  const now = () => (_clock != null ? _clock : (window.API?.safeNow ? API.safeNow(_prof) : Date.now()));
  function setClock(ms) { _clock = ms == null ? null : +ms; }

  // ── the section ──
  const groupOf = b => (window.API?.engineGroupOf ? API.engineGroupOf(b) : 'school');
  const isExamBatch = b => !!b && groupOf(b) === 'exam';
  let _prof = null;
  const profBatch = () => API.activeBatch(_prof) || '';
  async function refresh() { _prof = (await window.API?.getStudentProfile?.().catch(() => null)) || null; return _prof; }
  // logged in: the course's group; a new phone: the choice made on the first screen ('' = not chosen yet)
  function current() { const b = profBatch(); return b ? groupOf(b) : (ls.get(SKEY) === 'exam' ? 'exam' : ls.get(SKEY) === 'school' ? 'school' : ''); }
  const isExam = () => current() === 'exam';
  const isExamStudent = () => !!profBatch() && isExamBatch(profBatch());
  // language: logged in → the course's medium (English medium never sees Marathi); a new phone → the first screen's choice
  function lang() {
    const b = profBatch();
    if (b) { const k = window.API?.engineKeyOf?.(b) || ''; if (k) return k.split('-')[1] === 'en' ? 'en' : 'mr'; return /english/i.test(b) && !/semi|सेमी/i.test(b) ? 'en' : 'mr'; }
    return ls.get(LKEY) === 'en' ? 'en' : 'mr';
  }
  const t = (mr, en) => (lang() === 'en' ? String(en).replace(/महा-Test/g, 'Maha-Test') : mr);
  function setSection(s, l) { ls.set(SKEY, s === 'exam' ? 'exam' : 'school'); if (l) ls.set(LKEY, l === 'en' ? 'en' : 'mr'); }
  // a course list (pricing / guest classes) → only this section's courses ('' = not chosen: all)
  function filter(list, sec = current()) {
    if (!sec || !Array.isArray(list)) return list;
    return list.filter(b => ((b && b.engine_group) || groupOf(b?.name || b)) === sec);
  }

  // ── 🧑‍🏫 the Digital Teacher speaks to an adult (exam group, Marathi): the same lines, "तुम्ही" words ──
  const TONE = [
    [/तुझ्या/g, 'तुमच्या'], [/तुझा/g, 'तुमचा'], [/तुझी/g, 'तुमची'], [/तुझे/g, 'तुमचे'], [/तुझं/g, 'तुमचं'], [/तुझ्याकडे/g, 'तुमच्याकडे'],
    [/तुला/g, 'तुम्हाला'], [/तुलाही/g, 'तुम्हालाही'], [/शाब्बास/g, 'छान'], [/बाळा/g, ''], [/मित्रा/g, ''],
  ];
  const WORD = '(^|[\\s>(,"“])', END = '(?=[\\s<.,!?:;)"”]|$)';
  const VERB = [['तू', 'तुम्ही'], ['कर', 'करा'], ['दे', 'द्या'], ['बघ', 'बघा'], ['पाहा', 'पाहा'], ['सांग', 'सांगा'], ['जोड', 'जोडा'], ['सोडव', 'सोडवा'], ['निवड', 'निवडा'], ['शिक', 'शिका'], ['वाच', 'वाचा'], ['लिही', 'लिहा'], ['ठेव', 'ठेवा'], ['चल', 'चला'], ['आहेस', 'आहात'], ['केलंस', 'केलंत'], ['केलेस', 'केलेत'], ['दिलेस', 'दिलेत'], ['मिळवलेस', 'मिळवलेत']]
    .map(([a, b]) => [new RegExp(WORD + a + END, 'g'), `$1${b}`]);
  // the lines that send a child to the parents: an adult does it himself
  const ADULT = [
    [/आई-बाबांना सांगा:\s*/g, ''], [/आई-बाबांना दाखव\.?\s*/g, ''], [/हा message आई-बाबांना पाठवा/g, 'हा message पाठवा'], [/आई-बाबांना पाठवा/g, 'पाठवा'],
    [/(Ask|Tell) your parents:\s*/g, ''], [/Show your parents\.?\s*/g, ''], [/Ask your parents to rate/g, 'Please rate'], [/Send this message to your parents/g, 'Send this message'], [/Send to parents/g, 'Share'],
  ];
  function tone(html) {
    if (typeof html !== 'string' || !isExamStudent()) return html;
    let s = html;
    for (const [rx, to] of ADULT) s = s.replace(rx, to);
    if (lang() === 'en') return s;
    for (const [rx, to] of TONE) s = s.replace(rx, to);
    for (const [rx, to] of VERB) s = s.replace(rx, to);
    return s.replace(/,\s*,/g, ',').replace(/\s{2,}/g, ' ');
  }

  // ── CSS (one sheet for every screen of this module) ──
  function css() {
    if (document.getElementById('xs-css')) return;
    const st = document.createElement('style'); st.id = 'xs-css';
    st.textContent = `
      .xs-layer{position:fixed;inset:0;z-index:10050;background:linear-gradient(160deg,#0b1e3f,#173a6b 55%,#e16b13 160%);color:#fff;display:flex;align-items:center;justify-content:center;padding:18px;overflow:auto}
      .xs-dim{position:fixed;inset:0;z-index:10040;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}
      .xs-card{width:100%;max-width:420px}.xs-h{font-size:1.35rem;font-weight:800;text-align:center;margin:6px 0 14px}
      .xs-lang{display:flex;justify-content:center;gap:6px;margin-bottom:10px}.xs-lang button{border:1px solid #fff8;background:transparent;color:#fff;border-radius:16px;padding:5px 14px;font-weight:700}
      .xs-lang button[aria-pressed="true"]{background:#fff;color:#0b1e3f}
      .xs-pick{display:block;width:100%;text-align:left;border:0;border-radius:18px;padding:16px 18px;margin:10px 0;background:#fff;color:#0b1e3f;font-size:1.15rem;font-weight:800;box-shadow:0 6px 20px #0004}
      .xs-pick small{display:block;font-weight:500;font-size:.85rem;opacity:.75;margin-top:3px}.xs-pick.exam{background:#ffe9d6}
      .xs-note{font-size:.8rem;opacity:.8;text-align:center;margin-top:10px}
      .xs-sheet{background:var(--surface,#fff);color:var(--text1,#111);width:100%;max-width:480px;border-radius:20px 20px 0 0;padding:18px 16px 22px;max-height:88vh;overflow:auto}
      .xs-sheet h3{margin:0 0 8px;font-size:1.1rem}.xs-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
      .xs-btn{border:0;border-radius:14px;padding:11px 14px;font-weight:700;background:#e16b13;color:#fff;flex:1 1 auto}.xs-btn.ghost{background:transparent;color:inherit;border:1px solid var(--border,#ccc)}
      .xs-top{width:100%;border-collapse:collapse;margin-top:8px;font-size:.9rem}.xs-top td{padding:5px 4px;border-bottom:1px solid #8883}.xs-top td:last-child{text-align:right;font-weight:700}
      .xs-sec{display:flex;align-items:center;justify-content:center;gap:8px;font-size:.82rem;margin:0 0 8px}.xs-sec button{border:0;background:transparent;color:inherit;text-decoration:underline;font-size:.82rem;padding:2px}
      .xs-cd{border-radius:16px;padding:14px;margin:10px 12px;background:linear-gradient(135deg,#0b1e3f,#24508f);color:#fff}
      .xs-cd-h{display:flex;justify-content:space-between;font-size:.8rem;opacity:.85}.xs-cd-t{font-size:1.1rem;font-weight:800;margin-top:4px}
      .xs-cd-n{font-size:1.6rem;font-weight:800;margin:4px 0}.xs-cd p{margin:4px 0 8px;font-size:.85rem;opacity:.9}
      .xs-soon{border:1px dashed var(--border,#bbb);border-radius:16px;padding:12px;margin:12px}.xs-soon h4{margin:0 0 4px;font-size:1rem}
      .xs-soon-g{font-size:.78rem;font-weight:800;letter-spacing:.03em;opacity:.7;margin:10px 0 2px;text-transform:uppercase}
      .xs-soon-i{display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid #8882}.xs-soon-i span{flex:1}
      .xs-soon-i button{border:1px solid #e16b13;color:#e16b13;background:transparent;border-radius:14px;padding:6px 10px;font-weight:700;font-size:.8rem;white-space:nowrap}
      .xs-soon-i button[aria-pressed="true"]{background:#e16b13;color:#fff}.xs-thanks{font-size:.85rem;color:#15803d;margin-top:6px}
      .xs-other{margin-top:10px;padding-top:8px;border-top:1px solid #8883}.xs-other label{display:block;font-size:.88rem;font-weight:700;margin-bottom:6px}
      .xs-other-row{display:flex;gap:6px}.xs-other-row input{flex:1;min-width:0;border:1px solid var(--border,#bbb);border-radius:12px;padding:8px 10px;font-size:.95rem;background:var(--surface,#fff);color:inherit}
      .xs-other-row button{border:0;border-radius:12px;padding:8px 14px;font-weight:700;background:#e16b13;color:#fff}
      .xs-new{border-radius:16px;padding:12px;margin:10px 12px;background:#e7f6ec;color:#14532d}
      .xs-panel{background:#ffffff14;border-radius:16px;padding:10px;margin:-4px 0 10px}.xs-panel .xs-soon-g{color:#fff;opacity:.8}
      .xs-panel .xs-soon-i{border-top-color:#fff3}.xs-panel .xs-soon-i button{border-color:#fdba74;color:#fdba74}.xs-panel .xs-soon-i button[aria-pressed="true"]{background:#16a34a;border-color:#16a34a;color:#fff}
      .xs-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.xs-cls{border:0;border-radius:12px;padding:10px 4px;font-weight:800;font-size:1rem;background:#fff;color:#0b1e3f}
      .xs-cls small{display:block;font-size:.68rem;font-weight:600;opacity:.7}.xs-cls.off{background:#ffffff33;color:#fff}.xs-cls[aria-pressed="true"]{outline:3px solid #fdba74}
      .xs-courses{display:flex;flex-direction:column;gap:8px;margin:10px 0 4px}.xs-course{border:0;border-radius:14px;padding:12px;text-align:left;font-weight:700;background:#e16b13;color:#fff;font-size:.95rem}
      .xs-hint{font-size:.85rem;opacity:.85;margin:8px 2px}.xs-login{display:block;margin:6px auto 0;border:0;background:transparent;color:#fff;text-decoration:underline;font-size:.9rem;padding:6px}
      .xs-inline{margin:0 0 6px;color:inherit}.xs-tabs{display:flex;gap:8px;margin:0 0 10px}
      .xs-tab{flex:1 1 0;min-width:0;border:2px solid #e16b13;border-radius:14px;padding:11px 6px;font-weight:800;font-size:.98rem;background:transparent;color:inherit}.xs-tab[aria-pressed="true"]{background:#e16b13;color:#fff}
      .xs-inline .xs-lang{justify-content:flex-start;align-items:center;flex-wrap:wrap;font-size:.85rem;font-weight:700}.xs-inline .xs-lang button{border-color:var(--border,#bbb);color:inherit}
      .xs-inline .xs-lang button[aria-pressed="true"]{background:#0b1e3f;border-color:#0b1e3f;color:#fff}
      .xs-inline .xs-panel{background:rgba(127,127,127,.09);margin:0}.xs-inline .xs-panel .xs-soon-g{color:inherit;opacity:.7}.xs-inline .xs-panel .xs-soon-i{border-top-color:rgba(127,127,127,.25)}
      .xs-inline .xs-panel .xs-soon-i button{border-color:#c2410c;color:#c2410c}.xs-inline .xs-panel .xs-soon-i button[aria-pressed="true"]{background:#16a34a;border-color:#16a34a;color:#fff}
      .xs-inline .xs-cls{background:var(--surface,#fff);color:inherit;border:1px solid var(--border,#ccc)}.xs-inline .xs-cls.off{background:transparent;opacity:.6;border-style:dashed}
      .xs-inline .xs-cls[aria-pressed="true"]{outline:3px solid #e16b13}.xs-inline .xs-course[aria-pressed="true"]{background:#15803d}`;
    document.head.appendChild(st);
  }

  function examSub(l) {
    const soon = (window.API?.engineGroups?.().coming_soon?.exam || []).slice(0, 2).map(x => (l === 'en' ? x.en : x.mr));
    return (l === 'en' ? 'MAHATET' : 'MAHATET') + (soon.length ? (l === 'en' ? ' · soon ' : ' · लवकरच ') + soon.join(', ') : '');
  }
  // ── 1. the first screen: "खाली एक निवडा" (a new phone only; owner 2026-12-10) ──
  //    मराठी / English at the top = the medium: मराठी shows the Marathi + सेमी courses, English only the English-medium ones.
  //    🎒 शालेय opens a class grid (4थी … 12वी): a class with a course for the medium shows its course(s), a class without one
  //    says "लवकरच"; the school "लवकरच" items below take a vote. 🎯 स्पर्धा परीक्षा lists the ready courses, then every
  //    "लवकरच" exam in its groups (a tap = a vote). A chosen course is kept (CKEY) → the registration opens with it chosen.
  //    "खाते आधीच आहे? Login करा" never asks for a course. Offline / no course list: a tap on a section chooses the section.
  const CHKEY = 'xs_course';
  const isEnCourse = b => /^english$/i.test(String(b?.medium || '')) || /-en$/.test(String(b?.engine_key || ''));
  const forMedium = (b, l) => (l === 'en' ? isEnCourse(b) : !isEnCourse(b));
  const stdOf = b => { const m = /(\d{1,2})/.exec(String(b?.standard || '')) || /^(\d{1,2})/.exec(String(b?.name || '')); return m ? +m[1] : 0; };
  const CLASS_MR = { 4: '4थी', 5: '5वी', 6: '6वी', 7: '7वी', 8: '8वी', 9: '9वी', 10: '10वी', 11: '11वी', 12: '12वी' };
  const classLbl = (n, l) => (l === 'en' ? `${n}th` : CLASS_MR[n]);
  // the course chosen on the first screen (only while it belongs to the open section)
  function chosenCourse() { const c = ls.json(CHKEY, null); return c && c.name && (!current() || c.group === current()) ? c.name : ''; }
  function choose({ again = false } = {}) {
    css();
    return new Promise(resolve => {
      document.getElementById('xs-choose')?.remove();
      const el = document.createElement('div'); el.id = 'xs-choose'; el.className = 'xs-layer'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
      let l = ls.get(LKEY) === 'en' ? 'en' : 'mr', open = '', cls = 0, list = null;   // list: null = loading, false = could not load
      const done = sec => { setSection(sec, l); el.remove(); resolve(sec); };
      const vote = (x, group) => {
        const all = votes(); if (all[x.id]) return;
        all[x.id] = { group, key: x.key, mr: x.mr, en: x.en, at: Date.now(), sent: false };
        ls.put(VKEY, all); sendVotes().catch(() => {});
      };
      const soonOf = sec => { const all = window.API?.engineGroups?.().coming_soon?.[sec] || [], ex = existing(); return all.filter(x => x && x.id && !ex.has(x.key)); };
      const draw = () => {
        const T = (mr, en) => (l === 'en' ? en : mr), v = votes();
        const ready = Array.isArray(list) ? list.filter(b => forMedium(b, l)) : [];
        const soonRow = (x, group) => `<div class="xs-soon-i"><span>${x.top ? '⭐ ' : ''}${esc(l === 'en' ? x.en : x.mr)}</span><button type="button" data-sv="${esc(x.id)}" data-g="${group}" aria-pressed="${!!v[x.id]}">${v[x.id] ? '✅ ' + T('नोंदवले', 'Noted') : T('लवकरच', 'Coming soon')}</button></div>`;
        let panel = '';
        if (open === 'school' && Array.isArray(list)) {
          const school = ready.filter(b => (b.engine_group || groupOf(b.name)) === 'school');
          const grid = [4, 5, 6, 7, 8, 9, 10, 11, 12].map(n => { const has = school.some(b => stdOf(b) === n); return `<button type="button" class="xs-cls${has ? '' : ' off'}" data-c="${n}" aria-pressed="${cls === n}" ${has ? '' : 'aria-disabled="true"'}>${classLbl(n, l)}${has ? '' : `<small>${T('लवकरच', 'Coming soon')}</small>`}</button>`; }).join('');
          const courses = cls ? school.filter(b => stdOf(b) === cls) : [];
          panel = `<div class="xs-panel" id="xs-panel-school"><div class="xs-grid">${grid}</div>
            ${cls ? (courses.length ? `<div class="xs-courses">${courses.map(b => `<button type="button" class="xs-course" data-b="${esc(b.name)}" data-g="school">${esc(b.name)}</button>`).join('')}</div>` : `<div class="xs-thanks" style="color:#fde68a">${classLbl(cls, l)} — ${T('लवकरच', 'Coming soon')}</div>`) : `<div class="xs-hint">${T('तुमचा वर्ग निवडा', 'Choose your class')}</div>`}
            ${soonOf('school').length ? `<div class="xs-soon-g">${T('लवकरच', 'Coming soon')}</div>${soonOf('school').map(x => soonRow(x, 'school')).join('')}` : ''}</div>`;
        }
        if (open === 'exam' && Array.isArray(list)) {
          const exam = ready.filter(b => (b.engine_group || groupOf(b.name)) === 'exam');
          panel = `<div class="xs-panel" id="xs-panel-exam">${exam.length ? `<div class="xs-courses">${exam.map(b => `<button type="button" class="xs-course" data-b="${esc(b.name)}" data-g="exam">${esc(b.name)}</button>`).join('')}</div>` : ''}
            ${soonGroups(soonOf('exam')).map(([g, items]) => `<div class="xs-soon-g">${esc(g)}</div>${items.map(x => soonRow(x, 'exam')).join('')}`).join('')}</div>`;
        }
        el.innerHTML = `<div class="xs-card">
          <div class="xs-lang" role="group" aria-label="Language"><button type="button" data-l="mr" aria-pressed="${l === 'mr'}">मराठी</button><button type="button" data-l="en" aria-pressed="${l === 'en'}">English</button></div>
          <div class="xs-h">${T('खाली एक निवडा', 'Choose one below')}</div>
          <button type="button" class="xs-pick" data-s="school" aria-expanded="${open === 'school'}">🎒 ${T('शालेय', 'School')}<small>${T('4थी, 7वी शिष्यवृत्ती · 8वी NMMS · सैनिक स्कूल · मूल वापरते, पालक पाहतात', '4th, 7th Scholarship · 8th NMMS · Sainik School · the child studies, parents see it')}</small></button>
          ${open === 'school' ? (panel || '<div class="xs-hint">…</div>') : ''}
          <button type="button" class="xs-pick exam" data-s="exam" aria-expanded="${open === 'exam'}">🎯 ${T('स्पर्धा परीक्षा', 'Competitive exams')}<small>${esc(examSub(l))}${T(' · तुम्ही स्वतः वापरता', ' · for you yourself')}</small></button>
          ${open === 'exam' ? (panel || '<div class="xs-hint">…</div>') : ''}
          <button type="button" class="xs-login" data-login="1">${T('खाते आधीच आहे? Login करा', 'Already have an account? Log in')}</button>
          <p class="xs-note">${again ? T('विभाग नंतरही बदलता येतो.', 'You can change it later too.') : T('हे नंतर Profile मधून "⇄ विभाग बदला" ने बदलता येते.', 'You can change it later in Profile → "⇄ Change section".')}</p></div>`;
      };
      draw();
      // the course list + the "लवकरच" names: the same call the registration makes next (shared for 30 s)
      if (navigator.onLine === false || !window.API?.getBatchPlans) list = false;
      else window.API.getBatchPlans().then(x => { list = Array.isArray(x) && x.length ? x : false; if (el.isConnected) draw(); }).catch(() => { list = false; if (el.isConnected) draw(); });
      el.onclick = e => {
        const lb = e.target.closest('[data-l]'); if (lb) { l = lb.dataset.l; ls.set(LKEY, l); cls = 0; draw(); return; }
        if (e.target.closest('[data-login]')) return done(open || 'school');
        const cb = e.target.closest('[data-b]');
        if (cb) { ls.put(CHKEY, { name: cb.dataset.b, group: cb.dataset.g, lang: l }); return done(cb.dataset.g); }
        const sv = e.target.closest('[data-sv]');
        if (sv) { const x = soonOf(sv.dataset.g).find(i => i.id === sv.dataset.sv); if (x) { vote(x, sv.dataset.g); draw(); } return; }
        const c = e.target.closest('[data-c]');
        if (c) { cls = +c.dataset.c; draw(); return; }
        const b = e.target.closest('[data-s]'); if (!b) return;
        // offline / no course list: the section itself is the choice (as before)
        if (list === false) return done(b.dataset.s);
        open = open === b.dataset.s ? '' : b.dataset.s; cls = 0; draw();
      };
      document.body.appendChild(el);
      if (typeof UI !== 'undefined') UI.hideSplash?.();
    });
  }
  // the app's start for a phone with no account (owner 2026-12-14): NO screen before the login any more — the splash and
  // the app's name show first; the 🎒 / 🎯 choice sits where a course is chosen (Register, 🎁 Free tests: mountPicker).
  // A Telegram referrer still sets the exam section.
  async function beforeOnboarding() {
    const ref = await referrerCourse();
    if (ref) { setSection('exam', ref.split('-')[1] === 'en' ? 'en' : 'mr'); return 'exam'; }
    return ls.get(SKEY) || '';
  }

  // ── the 🎒 / 🎯 course picker inside the screens that choose a course (owner 2026-12-14) ──
  //    two tabs (🎒 शालेय | 🎯 स्पर्धा परीक्षा), the medium (मराठी/सेमी | English: English medium never sees Marathi), then
  //    🎒 a class grid 4थी … 12वी → that class's course(s) ("लवकरच" where none), 🎯 the ready exam courses; the "लवकरच"
  //    items of the open section take a vote. o: { list, sec, chosen, only:'exam'|'school', onPick(b, l), onSection(s, l) }
  function mountPicker(host, o = {}) {
    css();
    const list = Array.isArray(o.list) ? o.list : [];
    const grp = b => b.engine_group || groupOf(b.name);
    const st = { sec: o.only || o.sec || '', l: ls.get(LKEY) === 'en' ? 'en' : 'mr', cls: 0, chosen: '' };
    const b0 = o.chosen && list.find(b => b.name === o.chosen);
    if (b0 && (!o.only || grp(b0) === o.only)) { st.chosen = b0.name; st.sec = o.only || grp(b0); st.l = isEnCourse(b0) ? 'en' : 'mr'; st.cls = stdOf(b0); }
    const soonOf = sec => { const all = window.API?.engineGroups?.().coming_soon?.[sec] || [], ex = existing(); return all.filter(x => x && x.id && !ex.has(x.key)); };
    const draw = () => {
      const T = (mr, en) => (st.l === 'en' ? en : mr), v = votes();
      const ready = list.filter(b => forMedium(b, st.l));
      const cBtn = b => `<button type="button" class="xs-course" data-b="${esc(b.name)}" aria-pressed="${st.chosen === b.name}">${st.chosen === b.name ? '✅ ' : ''}${esc(b.name)}</button>`;
      const soonRow = (x, g) => `<div class="xs-soon-i"><span>${x.top ? '⭐ ' : ''}${esc(st.l === 'en' ? x.en : x.mr)}</span><button type="button" data-sv="${esc(x.id)}" data-g="${g}" aria-pressed="${!!v[x.id]}">${v[x.id] ? '✅ ' + T('नोंदवले', 'Noted') : '🙋 ' + T('लवकरच', 'Coming soon')}</button></div>`;
      let panel = '';
      if (st.sec === 'school') {
        const school = ready.filter(b => grp(b) === 'school');
        const grid = [4, 5, 6, 7, 8, 9, 10, 11, 12].map(n => { const has = school.some(b => stdOf(b) === n); return `<button type="button" class="xs-cls${has ? '' : ' off'}" data-c="${n}" aria-pressed="${st.cls === n}" ${has ? '' : 'aria-disabled="true"'}>${classLbl(n, st.l)}${has ? '' : `<small>${T('लवकरच', 'Coming soon')}</small>`}</button>`; }).join('');
        const courses = st.cls ? school.filter(b => stdOf(b) === st.cls) : [];
        panel = `<div class="xs-panel" id="xs-panel-school"><div class="xs-hint">${T('तुमची इयत्ता निवडा', 'Choose your class')}</div><div class="xs-grid">${grid}</div>
          ${st.cls ? (courses.length ? `<div class="xs-courses">${courses.map(cBtn).join('')}</div>` : `<div class="xs-hint">${classLbl(st.cls, st.l)} — ${T('लवकरच', 'Coming soon')}</div>`) : ''}
          ${soonOf('school').length ? `<div class="xs-soon-g">${T('लवकरच', 'Coming soon')}</div>${soonOf('school').map(x => soonRow(x, 'school')).join('')}` : ''}</div>`;
      }
      if (st.sec === 'exam') {
        const fx = ls.get('xs_reg_first').toLowerCase(), on = b => (fx && String(b.name).toLowerCase().includes(fx) ? 0 : 1);
        const exam = ready.filter(b => grp(b) === 'exam').sort((a, b) => on(a) - on(b));
        panel = `<div class="xs-panel" id="xs-panel-exam">${exam.length ? `<div class="xs-hint">${T('तुमची परीक्षा निवडा', 'Choose your exam')}</div><div class="xs-courses">${exam.map(cBtn).join('')}</div>` : ''}
          ${soonGroups(soonOf('exam')).map(([g, items]) => `<div class="xs-soon-g">${esc(g)}</div>${items.map(x => soonRow(x, 'exam')).join('')}`).join('')}</div>`;
      }
      host.innerHTML = `<div class="xs-inline">
        ${o.only ? '' : `<div class="xs-tabs" role="group" aria-label="${T('विभाग', 'Section')}"><button type="button" class="xs-tab" data-s="school" aria-pressed="${st.sec === 'school'}">🎒 ${T('शालेय', 'School')}</button><button type="button" class="xs-tab" data-s="exam" aria-pressed="${st.sec === 'exam'}">🎯 ${T('स्पर्धा परीक्षा', 'Competitive exams')}</button></div>`}
        ${st.sec ? `<div class="xs-lang" role="group" aria-label="${T('माध्यम', 'Medium')}"><span>${T('माध्यम', 'Medium')}:</span><button type="button" data-l="mr" aria-pressed="${st.l === 'mr'}">मराठी / सेमी</button><button type="button" data-l="en" aria-pressed="${st.l === 'en'}">English</button></div>${panel}` : ''}</div>`;
    };
    host.onclick = e => {
      const s = e.target.closest('[data-s]');
      if (s) { if (st.sec !== s.dataset.s) { st.sec = s.dataset.s; st.cls = 0; st.chosen = ''; o.onSection?.(st.sec, st.l); } draw(); return; }
      const lb = e.target.closest('[data-l]');
      if (lb) { if (st.l !== lb.dataset.l) { st.l = lb.dataset.l; ls.set(LKEY, st.l); st.cls = 0; st.chosen = ''; o.onSection?.(st.sec, st.l); } draw(); return; }
      const c = e.target.closest('[data-c]'); if (c) { st.cls = +c.dataset.c; draw(); return; }
      const sv = e.target.closest('[data-sv]');
      if (sv) {
        const x = soonOf(sv.dataset.g).find(i => i.id === sv.dataset.sv), all = votes();
        if (x && !all[x.id]) { all[x.id] = { group: sv.dataset.g, key: x.key, mr: x.mr, en: x.en, at: Date.now(), sent: false }; ls.put(VKEY, all); sendVotes().catch(() => {}); }
        draw(); return;
      }
      const cb = e.target.closest('[data-b]'); if (!cb) return;
      const b = list.find(x => x.name === cb.dataset.b); if (!b) return;
      st.chosen = b.name; draw(); o.onPick?.(b, st.l);
    };
    draw();
    return { redraw: draw };
  }
  // the registration form: the picker replaces the Board / Medium / Batch lists (the batch select stays, hidden, as the value)
  let _regPick = false;
  function mountRegPicker(batches) {
    const sel = document.getElementById('reg-batch'), body = document.querySelector('#reg-card .admit-body');
    if (!sel || !body || !Array.isArray(batches) || !batches.length) return false;
    let host = document.getElementById('xs-reg-pick');
    if (!host) { host = document.createElement('div'); host.id = 'xs-reg-pick'; host.className = 'onboarding-field'; body.prepend(host); }
    _regPick = true;
    ['reg-board', 'reg-medium', 'reg-batch'].forEach(id => document.getElementById(id)?.closest('.onboarding-field')?.classList.add('hidden'));
    mountPicker(host, {
      list: batches, sec: current(), chosen: sel.value || chosenCourse(),
      onSection: (s, l) => { setSection(s, l); sel.value = ''; applyOnboarding(); },
      onPick: (b, l) => {
        const g = b.engine_group || groupOf(b.name);
        setSection(g, l); ls.put(CHKEY, { name: b.name, group: g, lang: l });
        applyOnboarding(); window.APP?.refreshRegBatches?.();
        if (![...sel.options].some(x => x.value === b.name)) sel.insertAdjacentHTML('beforeend', `<option value="${esc(b.name)}">${esc(b.name)}</option>`);
        sel.value = b.name; sel.dispatchEvent(new Event('change', { bubbles: true }));
        document.getElementById('reg-error-msg')?.classList.add('hidden');
        applyRegLang();
      },
    });
    applyRegLang();
    return true;
  }
  // 🎁 Free tests → 🎯 an exam course: the registration opens next with it chosen (the free part is for school children)
  const OPENREG = 'xs_open_reg';
  function startExamRegistration(b, l) {
    setSection('exam', l); ls.put(CHKEY, { name: b.name, group: 'exam', lang: l }); ls.set(OPENREG, '1');
  }
  // 🎯 one ad for every exam course (?free=1&sec=exam, owner 2026-12-15): Register opens on the exam tab, nothing chosen yet;
  // the ad id goes with the registration (selfRegister ad_id) so Ads studio counts it per course
  const REGAD = 'xs_reg_ad', FIRST = 'xs_reg_first';
  // first ('cet'): the ad's own exam comes first in the list (owner 2026-12-26: one ad for MHT-CET PCM + PCB)
  function openExamRegistration(l, ad, first) { setSection('exam', l); ls.set(CHKEY, ''); ls.set(FIRST, first || ''); if (ad) ls.set(REGAD, ad); ls.set(OPENREG, '1'); }
  function regAd() { return ls.get(REGAD).replace(/[^a-z0-9-]/gi, '').slice(0, 40); }
  function setRegAd(ad) { ls.set(REGAD, ad || ''); }
  function clearRegAd() { ls.set(REGAD, ''); }
  function takeOpenReg() { const x = ls.get(OPENREG) === '1'; if (x) ls.set(OPENREG, ''); return x; }

  // ── 2. the login / registration screen follows the section ──
  function applyOnboarding() {
    const exam = isExam(), $ = id => document.getElementById(id);
    css();
    // the free part (guest.js) is the child + parent way in: not for the exam section
    $('ob-free-btn')?.classList.toggle('hidden', exam);
    document.querySelectorAll('.ob-role-tab[data-role="teacher"], .ob-role-tab[data-role="parent"]').forEach(b => b.classList.toggle('hidden', exam));
    // registration: an adult signs up alone — no school (the district instead, optional), no teacher code, no board
    const field = id => $(id)?.closest('.onboarding-field');
    field('reg-teacher')?.classList.toggle('hidden', exam);
    field('reg-board')?.classList.toggle('hidden', exam || _regPick);
    applyRegLang();
    // the register chooser (student / teacher): an adult registers as a student straight away
    const ch = $('reg-choose-teacher'); if (ch) ch.classList.toggle('hidden', exam);
    // (owner 2026-12-23) Register opens the student form at once; the teacher way is a small link, only for 🎒 school
    $('reg-as-teacher')?.classList.toggle('hidden', exam);
    // (owner 2026-12-14) the login card has no section bar any more: the section is chosen with the course (Register)
    $('xs-sec-bar')?.remove();
  }
  // ── the registration form's own words follow the medium chosen in the picker (owner 2026-12-14): मराठी / सेमी →
  // Marathi, English → English, never mixed. The chosen course decides; before one is chosen, the picker's medium.
  // Without the picker (the list could not load) the form stays as it was (English).
  function regLang() {
    if (!_regPick) return 'en';
    const b = document.getElementById('reg-batch')?.value || '';
    if (b) { const k = window.API?.engineKeyOf?.(b) || ''; if (k) return k.split('-')[1] === 'en' ? 'en' : 'mr'; return /english/i.test(b) && !/semi|सेमी/i.test(b) ? 'en' : 'mr'; }
    return ls.get(LKEY) === 'en' ? 'en' : 'mr';
  }
  const regT = (mr, en) => (regLang() === 'en' ? String(en).replace(/महा-Test/g, 'Maha-Test') : mr);
  // the free days of a course on registering (server: contentAccess.freeUntil): exam courses 2, every school course 5
  // owner 2026-12-15: engine school courses (4थी / 7वी / AISSEE) 3 days, exam courses 2, other classes (8th NMMS) 5
  const freeDaysOf = batch => (isExamBatch(batch) ? 2 : window.API?.engineKeyOf?.(batch) ? 3 : 5);
  function applyRegLang() {
    const $ = id => document.getElementById(id), exam = isExam();
    const R = (mr, en) => regT(mr, en), star = ' <span class="ob-required">*</span>';
    const lbl = (id, html) => { const l = document.querySelector(`label[for="${id}"]`); if (l) l.innerHTML = html; };
    const ph = (id, v) => { const x = $(id); if (x) x.placeholder = v; };
    const tx = (el, v) => { if (el) el.textContent = v; };
    const bsel = $('reg-batch')?.value || '', days = bsel ? freeDaysOf(bsel) : exam ? 2 : 3;
    tx(document.querySelector('#reg-card .admit-eyebrow'), R('नवीन नोंदणी', 'NEW ENROLLMENT'));
    tx(document.querySelector('#reg-card .onboarding-title'), R('विद्यार्थी नोंदणी', 'Student Registration'));
    const sub = document.querySelector('#reg-card .onboarding-sub');
    if (sub) { if (!sub.id) sub.id = 'reg-card-sub'; sub.textContent = R(`तुमची माहिती भरा. लगेच login होईल — पहिले ${days} दिवस सगळं मोफत.`, `Fill in your details. You can log in at once — everything is free for the first ${days} days.`); }
    lbl('reg-name', R('पूर्ण नाव', 'Full name') + star); ph('reg-name', R('उदा. राहुल पाटील', 'e.g. Rahul Patil'));
    lbl('reg-mobile', R('मोबाईल नंबर', 'Mobile Number') + star); ph('reg-mobile', R('उदा. 9876543210', 'e.g. 9876543210'));
    const schoolLbl = document.querySelector('label[for="reg-school"]');
    if (schoolLbl && !schoolLbl.id) schoolLbl.id = 'reg-school-label';
    if (exam) { lbl('reg-school', R('जिल्हा <small style="opacity:.7">(rank list साठी, ऐच्छिक)</small>', 'District <small style="opacity:.7">(for the rank list, optional)</small>')); ph('reg-school', R('उदा. सातारा', 'e.g. Satara')); }
    else { lbl('reg-school', R('शाळेचं नाव', 'School name') + star); ph('reg-school', R('उदा. जि.प. शाळा, पुणे', 'e.g. Z.P. School, Pune')); }
    lbl('reg-board', R('बोर्ड', 'Board')); lbl('reg-medium', R('माध्यम', 'Medium')); lbl('reg-batch', R('तुमचा class', 'Your batch / class') + star);
    lbl('reg-teacher', R('शिक्षक किंवा मित्राचा code <small style="opacity:.7">(असल्यास)</small>', 'Teacher or friend code <small style="opacity:.7">(if you have one)</small>'));
    ph('reg-teacher', R('शिक्षकांनी दिलेला code, उदा. ABC123', 'Code given by your teacher, e.g. ABC123'));
    lbl('reg-pin', R('4 अंकी PIN ठेवा', 'Set a 4-digit PIN') + star); ph('reg-pin', R('4 अंकी PIN', '4-digit PIN'));
    document.querySelector('#reg-card .pin-toggle-btn')?.setAttribute('aria-label', R('PIN दाखवा', 'Show PIN'));
    const consent = $('reg-consent')?.nextElementSibling;
    if (consent) {
      if (!consent.id) consent.id = 'reg-consent-text';
      consent.textContent = exam ? R('मी 18 वर्षांचा / वर्षांची किंवा त्याहून मोठा / मोठी आहे आणि app वापराच्या अटी मान्य करतो / करते.', 'I am 18 or older and I accept the terms of using this app.')
        : R('मी 18 वर्षांवरील आहे किंवा मला पालकांची संमती आहे, आणि app वापराच्या अटी मला मान्य आहेत.', 'I am 18+ or have my parent/guardian\'s consent, and I accept the terms of using this app.');
    }
    tx($('reg-submit'), R('नोंदणी करा →', 'Register →'));
    tx($('reg-back'), R('← Login कडे परत', '← Back to login'));
    tx($('reg-as-teacher'), R('👩‍🏫 शिक्षक आहात? शिक्षक नोंदणी', '👩‍🏫 A teacher? Teacher registration'));
  }
  // the screen after registering (Code + PIN): the course's language, its free days
  function applyRegDone(batch, teacherName) {
    const $ = id => document.getElementById(id), R = (mr, en) => regT(mr, en), n = freeDaysOf(batch);
    const card = $('reg-code-card'); if (!card) return;
    const tx = (el, v) => { if (el) el.textContent = v; };
    tx(card.querySelector('.admit-eyebrow'), R('नोंदणी पूर्ण', 'REGISTRATION COMPLETE'));
    tx(card.querySelector('.onboarding-title'), R('तुमचे login तपशील', 'Your login details'));
    tx(card.querySelector('.onboarding-sub'), R('हे जपून ठेवा. Login साठी दोन्ही लागतात.', 'Keep these safe. You need both to log in.'));
    const labels = card.querySelectorAll('.admit-success-label');
    tx(labels[0], R('विद्यार्थी Code', 'Student Code'));
    tx($('reg-success-detail'), R(`दोन्ही जपून ठेवा — login साठी लागतात. आत्तापासून ${n} दिवस सगळं मोफत!`, `Keep both safe — you need them to log in. Everything is free for ${n} days from now!`)
      + (teacherName !== undefined ? R(` तुम्ही ${teacherName || 'तुमच्या शिक्षकां'}शी जोडले गेला आहात.`, ` You are linked to ${teacherName || 'your teacher'}.`) : ''));
    tx($('reg-copy-code'), R('📋 दोन्ही Copy करा', '📋 Copy both'));
    tx($('reg-start-free'), R(`🚀 आत्ता सुरू करा (${n} दिवस मोफत)`, `🚀 Start now (${n} days free)`));
    tx($('reg-choose-plan'), R('💳 पूर्ण plan घ्या', '💳 Get the full plan'));
  }
  // the registration needs a school name — not for an exam course
  const needsSchool = batch => !isExamBatch(batch) && !(isExam() && !batch);

  // ── 3. Telegram (or any link) → this exam course ──
  const KEY_RX = /^[a-z0-9]{2,12}-[a-z]{2,5}$/;
  // Play referrer (InstallReferrer plugin, read by app.js) or the web link: utm_source=telegram&course=<key>
  function parseReferrer(str) {
    const p = new URLSearchParams(String(str || '').replace(/^\?/, ''));
    const course = String(p.get('course') || '').toLowerCase();
    return /^telegram$/i.test(p.get('utm_source') || '') && KEY_RX.test(course) ? course : '';
  }
  async function rememberReferrer(str) {
    const k = parseReferrer(str);
    if (k) await DB.setSetting(REFKEY, k).catch(() => {});
    // 📨 the bot's signed link also carries tg (the Telegram id), r (who brought them) and k (the bot's signature)
    const p = new URLSearchParams(String(str || '').replace(/^\?/, ''));
    const tg = String(p.get('tg') || ''), r = String(p.get('r') || '').toLowerCase(), sig = String(p.get('k') || '').toLowerCase();
    if (k && /^\d{3,15}$/.test(tg) && /^[a-z0-9]{0,12}$/.test(r) && /^[0-9a-f]{16}$/.test(sig) && !(await tgInfo()).tg) await DB.setSetting(TGKEY, { tg, r, k: sig, course: k, sent: {} }).catch(() => {});
    return k;
  }
  // ── 📨 Telegram funnel (tg-worker): the phone reports install / first test / paid / महा-Test once each — never Render ──
  const TGKEY = 'xs_tg';
  async function tgInfo() { const x = await DB.getSetting(TGKEY, null).catch(() => null); return x && typeof x === 'object' ? x : {}; }
  // the registration sends the signed Telegram id (the server keeps it and gives a referred friend 3 free days)
  async function tgRegFields() { const x = await tgInfo(); return x.tg ? { tg_id: x.tg, tg_r: x.r || '', tg_k: x.k } : {}; }
  async function tgReport(event, extra = {}) {
    const url = CFG().TG_URL, x = await tgInfo(), code = String(_prof?.student_code || '').toUpperCase();
    if (!url || !x.tg || !code || !navigator.onLine) return false;
    if (event !== 'maha' && x.sent?.[event]) return true;
    if (event !== 'install' && !x.sent?.install && !(await tgReport('install'))) return false;
    try {
      const res = await fetch(url + '/app', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event, tg: x.tg, r: x.r || '', k: x.k, code, course: window.API?.engineKeyOf?.(profBatch()) || x.course || '', free_until: _prof?.free_until || '', ...extra }) });
      const j = await res.json().catch(() => ({}));
      const y = await tgInfo(); y.sent = y.sent || {};
      if (res.ok) { if (event !== 'maha') y.sent[event] = Date.now(); if (j.link) y.link = j.link; }
      else if (res.status === 409 || res.status === 403) y.sent[event] = -1;   // another account / a bad link: never again
      await DB.setSetting(TGKEY, y).catch(() => {});
      return res.ok;
    } catch { return false; }
  }
  // after any test of an exam student (testPlayer): the first one is reported once
  function onAnyResult() { if (isExamStudent()) tgReport('test').catch(() => {}); }
  async function tgCatchUp() {   // at Home: install (after the first login), paid (once the plan is on)
    if (!CFG().TG_URL || !(await tgInfo()).tg) return;
    await tgReport('install');
    if (_prof?.access_level === 'full') await tgReport('paid');
  }
  // 📤 the person's own link: the bot's r_<code> (from the install reply, or asked once for someone not from Telegram)
  async function myLink() {
    const x = await tgInfo(); if (x.link) return x.link;
    const url = CFG().TG_URL, code = String(_prof?.student_code || '').toUpperCase(), bot = CFG().TG_BOT || 'NKsEduOrbitBot';
    if (url && code && navigator.onLine) {
      try {
        const j = await fetch(url + '/app', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event: 'ref', code, name: _prof?.name || '', course: window.API?.engineKeyOf?.(profBatch()) || '' }) }).then(r => r.json());
        if (j.link) { await DB.setSetting(TGKEY, { ...x, link: j.link }).catch(() => {}); return j.link; }
      } catch { /* offline */ }
    }
    return `https://t.me/${bot}`;
  }
  async function referrerCourse() {
    let k = String(await DB.getSetting(REFKEY, '').catch(() => '') || '');
    if (k === 'done') return '';   // used once (the course opened after the first login)
    if (!k && !window.Capacitor?.isNativePlatform?.()) k = await rememberReferrer(location.search);
    return KEY_RX.test(k) ? k : '';
  }
  // the registration form opens with that course chosen (the course list carries the keys)
  async function applyReferrerToRegistration(regBatches) {
    const k = await referrerCourse(); if (!k) return '';
    const b = (regBatches || []).find(x => x.engine_key === k); if (!b) return '';
    const sel = document.getElementById('reg-batch');
    if (sel) { if (![...sel.options].some(o => o.value === b.name)) sel.insertAdjacentHTML('beforeend', `<option value="${esc(b.name)}">${esc(b.name)}</option>`); sel.value = b.name; }
    const sub = document.querySelector('#reg-card .onboarding-sub');
    const d = (await tgInfo()).r ? 3 : 2;   // 📨 a friend brought on Telegram: 3 free days (the server checks the signed link)
    if (sub) sub.innerHTML = t(`🎯 <b>${esc(b.name)}</b> · नाव, नंबर आणि PIN द्या — लगेच सुरू, ${d} दिवस सगळे मोफत, रविवारचा पहिला महा-Test मोफत.`, `🎯 <b>${esc(b.name)}</b> · your name, number and a PIN — start at once, ${d} days free, the first Sunday Maha-Test free.`);
    return b.name;
  }
  // the course chosen on the first screen → the registration opens with it chosen (not over a Telegram referrer or a ?batch link)
  async function applyChosenToRegistration(regBatches, linkBatch = '') {
    if (linkBatch || await referrerCourse()) return '';
    const name = chosenCourse(), sel = document.getElementById('reg-batch');
    if (!name || !sel || !(regBatches || []).some(b => b.name === name) || ![...sel.options].some(o => o.value === name)) return '';
    sel.value = name; sel.dispatchEvent(new Event('change', { bubbles: true }));
    return name;
  }
  // after the first login: the course opens once, then the referrer is done
  async function afterLogin() {
    await refresh();
    const k = await referrerCourse(); if (!k) return;
    await DB.setSetting(REFKEY, 'done').catch(() => {});
    const b = profBatch();
    if (b && window.API?.engineKeyOf?.(b) === k) setTimeout(() => window.APP?.openCourse?.(b), 1200);
  }

  // ── 4. the exam महा-Test: Sunday 11:00, on the phone ──
  const ymd = d => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  function schedule(ms = now()) {
    const S = CFG().MAHA?.exam || { day: 0, hour: 11, minute: 0, joinMinutes: 30 };
    const d = new Date(ms), start = new Date(d); start.setHours(S.hour, S.minute, 0, 0);
    start.setDate(start.getDate() + ((S.day - d.getDay() + 7) % 7));   // this week's महा-Test day (today if it is that day)
    const join = (S.joinMinutes || 30) * 60e3;
    let st = 'upcoming';
    if (ms >= start.getTime() && ms < start.getTime() + join) st = 'live';
    const next = new Date(start); if (ms >= start.getTime() + (st === 'live' ? join : 0)) next.setDate(next.getDate() + 7);
    return { state: st, week: ymd(start), start: start.toISOString(), joinUntil: new Date(start.getTime() + join).toISOString(), next: (st === 'live' ? start : next).toISOString(), nextWeek: ymd(st === 'live' ? start : next) };
  }
  async function results() { return (await DB.getSetting('xs_maha', {}).catch(() => ({}))) || {}; }
  async function mahaState(ms = now()) {
    const s = schedule(ms), r = await results();
    return { ...s, done: !!r[s.week], given: Object.keys(r).length };
  }
  // the first महा-Test is free; later ones need the plan (the 8th rule) — paid students never locked
  async function mahaLocked(quiz) {
    const p = await refresh();
    if (!p || p.access_level !== 'free') return false;
    const r = await results(), week = quiz?.dt?.week || '';
    // the first one free + one more for every 5 friends brought on Telegram (maha_free_n from the server)
    return Object.keys(r).filter(w => w !== week).length >= 1 + (Number(p.maha_free_n) || 0);
  }
  async function openMaha() {
    await refresh();
    const b = profBatch(); if (!isExamBatch(b)) return false;
    const s = await mahaState();
    if (s.done) return showResult(s.week);
    if (s.state !== 'live') {
      const d = new Date(s.next);
      return toast(t(`🏆 पुढचा महा-Test: ${d.getDate()}/${d.getMonth() + 1}, सकाळी ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}. तयारी करूया!`, `🏆 Next Maha-Test: ${d.getDate()}/${d.getMonth() + 1}, ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')} am. Let's get ready!`), 'info');
    }
    if (await mahaLocked({ dt: { week: s.week } })) {
      toast(t('🏆 पहिला महा-Test मोफत होता. पुढचे महा-Test Test Series मध्ये.', '🏆 The first Maha-Test was free. The next ones come with the Test Series.'), 'info');
      return window.APP?.offerSubscribe?.();
    }
    const ok = await window.DT_ENGINE?.context?.(_prof);
    if (!ok) return toast(t('हा course अजून तयार होत आहे', 'This course is still being made'), 'info');
    toast(t('पेपर तयार करत आहे… ⏳', 'Making the paper… ⏳'), 'info');
    try {
      const q = await DT_ENGINE.makeMahaPaper(s.week, { startsAt: s.start, secPer: CFG().MAHA?.exam?.secPerQuestion || 60 });
      window.DIGITAL_TEACHER?.close?.();
      return window.TEST_PLAYER?.startTest(q.quiz_id, 'exam');
    } catch (e) { toast(t('पेपर बनवता आला नाही', 'Could not make the paper') + ` (${e.message || ''})`, 'error'); return false; }
  }
  // the test player's result → the score on the phone, once to the rank worker, the result sheet
  async function onResult({ attempt, quiz } = {}) {
    if (!(quiz?.dt?.kind === 'maha' && quiz.dt.phone)) return false;
    await refresh();
    const r = await results(), week = quiz.dt.week;
    if (r[week]) return showResult(week);   // solved again later: the first result stays
    r[week] = { score: attempt.score, total: attempt.max_score, sec: attempt.time_taken || 0, at: new Date(now()).toISOString(), key: quiz.dt.key || window.API?.engineKeyOf?.(quiz.batch) || '', sent: false, rank: 0, of: 0, top: [] };
    await DB.setSetting('xs_maha', r).catch(() => {});
    await sendRank(week).catch(() => {});
    const x = (await results())[week] || {};
    tgReport('maha', { week, score: x.score, total: x.total, rank: x.rank || 0, of: x.of || 0 }).catch(() => {});
    return showResult(week);
  }
  const district = () => String(_prof?.school_name || '').trim().slice(0, 30);
  async function sendRank(week) {
    const url = CFG().RANK_URL; if (!url || !navigator.onLine) return false;
    const r = await results(), x = r[week]; if (!x || x.sent) return false;
    const code = String(_prof?.student_code || '').toUpperCase(); if (!code) return false;
    const res = await fetch(url + '/rank', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ week, course: x.key, code, name: _prof?.name || code, district: district(), score: x.score, total: x.total, sec: x.sec }) });
    if (!res.ok) return false;
    const j = await res.json();
    Object.assign(x, { sent: true, rank: j.rank || 0, of: j.of || 0, top: Array.isArray(j.top) ? j.top : [] });
    await DB.setSetting('xs_maha', r).catch(() => {});
    return true;
  }
  // a score not sent (offline) goes at the next Home; the rank list is asked again only while that महा-Test day lasts
  async function retryPending() {
    if (!CFG().RANK_URL || !navigator.onLine) return;
    const r = await results();
    for (const w of Object.keys(r)) if (!r[w].sent) await sendRank(w).catch(() => {});
  }
  async function showResult(week) {
    css();
    const r = await results(), x = r[week]; if (!x) return false;
    document.getElementById('xs-result')?.remove();
    const el = document.createElement('div'); el.id = 'xs-result'; el.className = 'xs-dim'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    const d = `${+week.slice(6)}/${+week.slice(4, 6)}`, free = _prof?.access_level === 'free';
    const rankLine = x.rank ? t(`🏆 तुमचा क्रमांक <b>#${x.rank}</b> · ${x.of} उमेदवार`, `🏆 Your rank <b>#${x.rank}</b> of ${x.of} candidates`) : t('🏆 rank लवकरच — तुमचे गुण phone वर जपले आहेत', '🏆 Rank coming soon — your marks are kept on the phone');
    const top = (x.top || []).length ? `<table class="xs-top">${x.top.map((p, i) => `<tr><td>${i + 1}</td><td>${esc(p.name)}${p.district ? ', ' + esc(p.district) : ''}</td><td>${p.score}/${p.total || x.total}</td></tr>`).join('')}</table>` : '';
    el.innerHTML = `<div class="xs-sheet"><h3>🏆 ${t('महा-Test', 'Maha-Test')} ${d}</h3>
      <div style="font-size:2rem;font-weight:800">${x.score}/${x.total}</div><div>${rankLine}</div>${top}
      <div class="xs-row"><button type="button" class="xs-btn" data-a="card">📸 ${t('Rank card share करा', 'Share the rank card')}</button>
      ${free ? `<button type="button" class="xs-btn" data-a="series">🎯 ${t('Test Series घ्या', 'Take the Test Series')}</button>` : ''}
      <button type="button" class="xs-btn ghost" data-a="close">${t('बंद', 'Close')}</button></div>
      ${free ? `<p style="font-size:.8rem;opacity:.75;margin:8px 0 0">${t('पहिला महा-Test मोफत होता. दर रविवारचा महा-Test, unlimited सराव आणि पूर्ण notes Test Series मध्ये.', 'The first Maha-Test was free. Every Sunday Maha-Test, unlimited practice and full notes come with the Test Series.')}</p>` : ''}</div>`;
    el.onclick = e => {
      const a = e.target.closest('[data-a]')?.dataset.a;
      if (e.target === el || a === 'close') el.remove();
      if (a === 'series') { el.remove(); window.APP?.offerSubscribe?.(); }
      if (a === 'card') shareCard(week).catch(err => toast(err.message || 'share', 'error'));
    };
    document.body.appendChild(el);
    return true;
  }
  // 📸 the rank card, drawn on the phone (1080 × 1350)
  async function rankCanvas(week) {
    const x = (await results())[week] || {}, cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1350;
    const g = cv.getContext('2d'), F = s => `${s}px "Noto Sans Devanagari", "Mukta", system-ui, sans-serif`;
    const bg = g.createLinearGradient(0, 0, 1080, 1350); bg.addColorStop(0, '#0b1e3f'); bg.addColorStop(.6, '#173a6b'); bg.addColorStop(1, '#e16b13');
    g.fillStyle = bg; g.fillRect(0, 0, 1080, 1350); g.fillStyle = '#fff'; g.textAlign = 'center';
    const course = profBatch().replace(/\s*\(.*$/, '');
    g.font = F(54); g.fillText('🏆 ' + t('महा-Test', 'Maha-Test'), 540, 170);
    g.font = F(40); g.fillText(course, 540, 240); g.fillText(`${+week.slice(6)}/${+week.slice(4, 6)}/${week.slice(0, 4)}`, 540, 300);
    g.font = F(64); g.fillText(String(_prof?.name || '').slice(0, 24), 540, 470);
    if (district()) { g.font = F(40); g.fillText(district(), 540, 530); }
    g.font = 'bold ' + F(200); g.fillText(`${x.score ?? '-'}/${x.total ?? '-'}`, 540, 800);
    g.font = F(60); g.fillText(x.rank ? t(`क्रमांक #${x.rank} · ${x.of} उमेदवार`, `Rank #${x.rank} of ${x.of}`) : t('rank लवकरच', 'Rank coming soon'), 540, 940);
    g.font = F(40); g.fillText('NKs EduOrbit', 540, 1180); g.font = F(32); g.fillText(t('रविवारचा महा-Test · फक्त app मध्ये', 'The Sunday Maha-Test · only in the app'), 540, 1240);
    return cv;
  }
  async function shareCard(week) {
    await document.fonts?.ready;
    const cv = await rankCanvas(week), blob = await new Promise(r => cv.toBlob(r, 'image/png'));
    if (!blob) throw new Error('no image');
    const x = (await results())[week] || {}, link = await myLink();
    const text = x.rank ? t(`🏆 महा-Test मध्ये माझा क्रमांक #${x.rank} (${x.of} पैकी)! तुम्हीही सराव करा 👉 ${link}`, `🏆 My Maha-Test rank #${x.rank} of ${x.of}! Practise with me 👉 ${link}`) : t(`🏆 महा-Test: ${x.score}/${x.total}! तुम्हीही सराव करा 👉 ${link}`, `🏆 Maha-Test: ${x.score}/${x.total}! Practise with me 👉 ${link}`);
    return shareImage(blob, 'maha-test-rank.png', text, link);
  }
  // 📤 a picture + text through the Android share sheet (@capacitor/share with files, @capacitor/filesystem — both in the
  // app); the website: the Web Share API; neither: the link is copied and the picture saved
  async function shareImage(blob, name, text, link) {
    const native = !!window.Capacitor?.isNativePlatform?.(), P = window.Capacitor?.Plugins || {};
    try {
      if (native && P.Filesystem && P.Share) {
        const b64 = await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result).split(',')[1] || ''); fr.onerror = rej; fr.readAsDataURL(blob); });
        const w = await P.Filesystem.writeFile({ path: name, data: b64, directory: 'CACHE' });
        await P.Share.share({ title: name, text, files: [w.uri], dialogTitle: t('मित्रांना पाठवा', 'Send to friends') });
        return true;
      }
      if (!native) {
        const file = new File([blob], name, { type: 'image/png' });
        if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], text }); return true; }
      }
    } catch (e) { if (e?.name === 'AbortError' || /cancel/i.test(e?.message || '')) return false; }
    let copied = false;
    try { await navigator.clipboard.writeText(text); copied = true; } catch { /* no clipboard */ }
    toast(copied ? t('🔗 लिंक copy झाली — WhatsApp / Telegram मध्ये paste करा', '🔗 Link copied — paste it in WhatsApp / Telegram') : link, 'info');
    return copied ? 'copied' : false;
  }
  // 📤 Profile › मित्रांना पाठवा: a card drawn on the phone + the personal link
  function friendCanvas() {
    const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1080;
    const g = cv.getContext('2d'), F = s => `${s}px "Noto Sans Devanagari", "Mukta", system-ui, sans-serif`;
    const bg = g.createLinearGradient(0, 0, 1080, 1080); bg.addColorStop(0, '#0b1e3f'); bg.addColorStop(.55, '#173a6b'); bg.addColorStop(1, '#e16b13');
    g.fillStyle = bg; g.fillRect(0, 0, 1080, 1080); g.fillStyle = '#fff'; g.textAlign = 'center';
    g.font = F(150); g.fillText('📚', 540, 300);
    g.font = 'bold ' + F(64); g.fillText(t('रोजचा मोफत सराव', 'Free daily practice'), 540, 470);
    g.font = F(42); g.fillText(profBatch().replace(/\s*\(.*$/, ''), 540, 550);
    g.font = F(38); g.fillText(t('मोफत सराव · उत्तर आणि कारणासह', 'Free practice · answers with reasons'), 540, 650);
    g.fillText(t('रविवारचा महा-Test · नावासह rank', 'The Sunday Maha-Test · ranks with names'), 540, 710);
    g.font = F(40); g.fillText('NKs EduOrbit', 540, 960);
    return cv;
  }
  async function shareFriends() {
    await refresh(); await document.fonts?.ready;
    const link = await myLink(), cv = friendCanvas(), blob = await new Promise(r => cv.toBlob(r, 'image/png'));
    const text = t(`📚 ${profBatch().replace(/\s*\(.*$/, '')}: मोफत सराव, उत्तर आणि कारणासह. माझ्या लिंकने सुरू करा 👉 ${link}`, `📚 ${profBatch().replace(/\s*\(.*$/, '')}: free practice with answers and reasons. Start with my link 👉 ${link}`);
    return blob ? shareImage(blob, 'nks-share.png', text, link) : shareImage(new Blob([]), 'nks-share.png', text, link);
  }

  // ── 5. Home ──
  let _tick = null;
  async function countdownCard(home) {
    const s = await mahaState();
    let el = document.getElementById('xs-maha');
    if (!el) { el = document.createElement('div'); el.id = 'xs-maha'; el.className = 'xs-cd'; el.setAttribute('role', 'button'); el.tabIndex = 0; home.insertBefore(el, home.querySelector('.gx-guide')?.nextSibling || home.firstElementChild); }
    const left = ms => { ms = Math.max(0, ms); const h = Math.floor(ms / 3600e3), m = Math.floor((ms % 3600e3) / 60e3); return h >= 24 ? t(`${Math.floor(h / 24)} दिवस ${h % 24} तास`, `${Math.floor(h / 24)} d ${h % 24} h`) : t(`${h} तास ${m} मि.`, `${h} h ${m} min`); };
    const draw = st => {
      const nx = new Date(st.next), live = st.state === 'live' && !st.done;
      const head = `<div class="xs-cd-h"><span>${esc(profBatch().replace(/\s*\(.*$/, ''))} ${t('महा-Test', 'Maha-Test')}</span><span>${t('रविवार 11 am', 'Sunday 11 am')}</span></div>`;
      el.innerHTML = live
        ? `${head}<div class="xs-cd-t">🔴 ${t('महा-Test आत्ता चालू!', 'The Maha-Test is on now!')}</div><div class="xs-cd-n">⏳ ${left(Date.parse(st.joinUntil) - now())}</div><p>${t('सुरू करायला इतका वेळ', 'Time left to start')}</p><button type="button" class="gx-btn gx-big gx-shine" data-x="go">▶ ${t('आत्ता सुरू करा', 'Start now')}</button>`
        : `${head}<div class="xs-cd-t">${st.done ? '✅ ' + t('या रविवारचा दिला — पुढचा', 'This Sunday done — next') : t('पुढचा महा-Test', 'Next Maha-Test')} ${nx.getDate()}/${nx.getMonth() + 1}</div><div class="xs-cd-n">⏳ ${left(nx - now())}</div><p>${t('150 प्रश्न · पेपरसारखा · नावासह rank.', '150 questions · like the paper · rank with names.')}${st.given ? '' : ' ' + t('पहिला मोफत.', 'The first one is free.')}</p>${st.done ? `<button type="button" class="gx-btn gx-ghost" data-x="res">🏆 ${t('माझा result', 'My result')}</button>` : ''}`;
    };
    draw(s);
    el.onclick = e => { const x = e.target.closest('[data-x]')?.dataset.x; if (x === 'res') showResult(s.week); else openMaha(); };
    clearInterval(_tick);
    _tick = setInterval(async () => { if (!el.isConnected) return clearInterval(_tick); draw(await mahaState()); }, 30000);
  }
  // the parts that are for a child's school (teacher, parents, the school report) are not for the exam section
  function hideSchoolParts() {
    document.getElementById('btn-report')?.classList.add('hidden');   // 📊 the parents' progress card
    document.querySelectorAll('#screen-home .tc-card, #screen-home .tv-home, [data-task="teacher"], .dth-c[data-ask="teacher"]').forEach(x => x.remove());
  }
  async function onHome() {
    await refresh();
    const home = document.getElementById('screen-home'); if (!home || window.GUEST?.isActive?.() || !_prof?.student_code) return;
    css();
    afterLogin().catch(() => {});   // 🎯 Telegram: the course opens once after the first login
    tgCatchUp().catch(() => {});    // 📨 install / paid reported once to the Telegram worker
    if (isExamStudent()) {
      hideSchoolParts();
      await countdownCard(home).catch(e => console.warn('maha card', e));
      retryPending().catch(() => {});
      setTimeout(hideSchoolParts, 2500);   // cards that come in later (teacher videos …)
    } else document.getElementById('xs-maha')?.remove();
    soonCard(home);
    newCourseCard(home);
    sendVotes().catch(() => {});
  }

  // ── 6. "लवकरच" courses: 🙋 मला हा course हवा ──
  const device = () => { let d = ls.get(DKEY); if (!/^[a-z0-9]{8,40}$/.test(d)) { d = (Date.now().toString(36) + Math.random().toString(36).slice(2, 12)).toLowerCase(); ls.set(DKEY, d); } return d; };
  const votes = () => ls.json(VKEY, {}) || {};
  const CKEY = 'xs_custom', customs = () => ls.json(CKEY, []) || [];
  // the existing course keys (a "लवकरच" item whose key is here is a course now — never voted for)
  const existing = () => new Set(Object.keys(window.API?.engineGroups?.().groups || {}).map(k => k.split('-')[0]));
  function soonList(sec = current()) {
    const all = window.API?.engineGroups?.().coming_soon?.[sec] || [], ex = existing();
    return all.filter(x => x && x.id && !ex.has(x.key));
  }
  // the competitive list in its groups (भरती / MPSC / UPSC / शिक्षक — the registry's order); a list without groups: one block
  function soonGroups(list) {
    const subs = window.API?.engineGroups?.().coming_soon?.subs || [];
    if (!list.some(x => x.sub)) return [['', list]];
    const order = [...subs.map(s => s.id), ...new Set(list.map(x => x.sub || ''))].filter((s, i, a) => a.indexOf(s) === i);
    return order.map(id => { const s = subs.find(x => x.id === id); return [lang() === 'en' ? (s?.en || id) : id, list.filter(x => (x.sub || '') === id)]; }).filter(([, items]) => items.length);
  }
  // ✍ "इतर कोणता course हवा? लिहा": one line (60), not empty / only digits, 3 a day on this phone → { ok } | { why }
  const today = () => { const d = new Date(now()); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  function addCustom(raw, sec = current()) {
    const text = String(raw || '').replace(/\s+/g, ' ').trim().slice(0, 60);
    if (!text || /^\d+$/.test(text.replace(/\s/g, ''))) return { why: 'empty' };
    const all = customs(), day = today();
    if (all.filter(x => x.day === day).length >= 3) return { why: 'limit' };
    all.push({ group: sec || 'school', text, day, at: Date.now(), sent: false });
    ls.put(CKEY, all.slice(-50));
    sendVotes().catch(() => {});
    return { ok: true };
  }
  function soonCard(home) {
    const sec = current(), list = soonList(sec);
    let el = document.getElementById('xs-soon');
    if (!el) { el = document.createElement('div'); el.id = 'xs-soon'; el.className = 'xs-soon'; home.appendChild(el); }
    const v = votes();
    el.innerHTML = (list.length ? `<h4>🔜 ${t('लवकरच येणारे courses', 'Courses coming soon')}</h4><small style="opacity:.75">${t('तुम्हाला हवा तो course निवडा (एकापेक्षा जास्त चालतील) — जास्त मागणीचा course आधी येईल.', 'Tap the courses you want (more than one is fine) — the most wanted comes first.')}</small>
      ${soonGroups(list).map(([g, items]) => `${g ? `<div class="xs-soon-g">${esc(g)}</div>` : ''}${items.map(x => `<div class="xs-soon-i"><span>${x.top ? '⭐ ' : ''}${esc(lang() === 'en' ? x.en : x.mr)}</span><button type="button" data-v="${esc(x.id)}" aria-pressed="${!!v[x.id]}">${v[x.id] ? '✅ ' + t('नोंदवले', 'Noted') : '🙋 ' + t('मला हा course हवा', 'I want this course')}</button></div>`).join('')}`).join('')}
      <div class="xs-thanks" id="xs-thanks" ${Object.keys(v).some(id => list.some(x => x.id === id)) ? '' : 'hidden'}>${t('धन्यवाद! हा course सुरू झाला की सूचना मिळेल.', 'Thank you! You will be told when this course starts.')}</div>` : '')
      + `<div class="xs-other"><label for="xs-other">✍ ${t('इतर कोणता course हवा? लिहा', 'Which other course do you want? Type it')}</label>
        <div class="xs-other-row"><input id="xs-other" type="text" maxlength="60" autocomplete="off" placeholder="${t('उदा. बँक PO', 'e.g. Bank PO')}" /><button type="button" id="xs-other-go">${t('पाठवा', 'Send')}</button></div>
        <div class="xs-thanks" id="xs-other-msg" role="status"></div></div>`;
    const inp = el.querySelector('#xs-other'), msg = el.querySelector('#xs-other-msg');
    const send = () => {
      const r = addCustom(inp.value, sec);
      msg.style.color = r.ok ? '' : '#b45309';
      msg.textContent = r.ok ? t('धन्यवाद! तुमची मागणी नोंदवली', 'Thank you! Your request is noted')
        : r.why === 'limit' ? t('आज 3 मागण्या झाल्या — उद्या पुन्हा लिहा', '3 requests today — write again tomorrow') : '';
      if (r.ok) inp.value = '';
    };
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
    el.onclick = e => {
      if (e.target.closest('#xs-other-go')) return send();
      const b = e.target.closest('[data-v]'); if (!b) return;
      const x = list.find(i => i.id === b.dataset.v); if (!x) return;
      const all = votes(); if (all[x.id]) return;   // one vote per course per phone
      all[x.id] = { group: sec, key: x.key, mr: x.mr, en: x.en, at: Date.now(), sent: false };
      ls.put(VKEY, all);
      soonCard(home);
      sendVotes().catch(() => {});
    };
  }
  // the votes go once each (the worker on); while it is off they wait on the phone
  async function sendVotes() {
    const url = CFG().RANK_URL; if (!url || !navigator.onLine) return 0;
    const all = votes(); let n = 0;
    for (const [id, x] of Object.entries(all)) {
      if (x.sent) continue;
      try {
        const r = await fetch(url + '/interest', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ group: x.group, course: id, device: device(), code: String(_prof?.student_code || '').toUpperCase() || undefined }) });
        if (r.ok) { x.sent = true; n++; }
      } catch { break; }
    }
    ls.put(VKEY, all);
    return n + await sendCustoms();
  }
  // ✍ the typed courses go the same way (once each; while the worker is off they wait on the phone)
  async function sendCustoms() {
    const url = CFG().RANK_URL; if (!url || !navigator.onLine) return 0;
    const all = customs(); let n = 0;
    for (const x of all) {
      if (x.sent) continue;
      try {
        const r = await fetch(url + '/interest', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ group: x.group, custom: x.text, device: device(), code: String(_prof?.student_code || '').toUpperCase() || undefined }) });
        if (r.ok || r.status === 400 || r.status === 429) { x.sent = true; n++; }   // refused = never again
      } catch { break; }
    }
    ls.put(CKEY, all);
    return n;
  }
  // a wished course is in the registry now: a card once (the phone's flag)
  // a vote kept under an older "लवकरच" key → the course it became (2026-12-10: 'aissee' 6वी / 9वी → the aissee6 course)
  const KEY_NOW = { aissee: 'aissee6' };
  function newCourseCard(home) {
    const ex = existing(), all = votes();
    const fresh = Object.entries(all).filter(([, x]) => x.key && ex.has(KEY_NOW[x.key] || x.key) && !x.told);
    let el = document.getElementById('xs-new');
    if (!fresh.length) { el?.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = 'xs-new'; el.className = 'xs-new'; home.insertBefore(el, home.firstElementChild); }
    el.innerHTML = `🎉 ${t('तुम्ही मागितलेला course आला', 'The course you asked for is here')}: <b>${fresh.map(([, x]) => esc(lang() === 'en' ? x.en : x.mr)).join(', ')}</b> <button type="button" class="xs-btn ghost" style="flex:none;padding:4px 10px;margin-left:6px" data-x="ok">✓</button>`;
    el.onclick = e => { if (!e.target.closest('[data-x]')) return; for (const [id] of fresh) all[id].told = true; ls.put(VKEY, all); el.remove(); };
  }

  // ── Profile: ⇄ विभाग बदला (a logged-in student: the other section needs its own account) ──
  async function changeFromProfile({ confirm, switchAccount } = {}) {
    await refresh();
    const before = current(), sec = await choose({ again: true });
    if (!profBatch() || sec === before) { setSection(before || sec); return false; }
    const ok = confirm ? await confirm(t(`${sec === 'exam' ? '🎯 स्पर्धा परीक्षा' : '🎒 शालेय'} विभागासाठी वेगळे खाते लागते (तुमचे हे खाते जसे आहे तसे राहील). आत्ता बाहेर पडून नवीन नोंदणी करायची?`, `The ${sec === 'exam' ? '🎯 competitive exams' : '🎒 school'} section needs its own account (this account stays as it is). Log out now and register?`)) : false;
    if (!ok) { setSection(before); return false; }
    setSection(sec);
    await switchAccount?.();
    return true;
  }

  return {
    current, isExam, isExamBatch, isExamStudent, lang, t, regLang, regT, applyRegLang, applyRegDone, freeDaysOf, filter, setSection, choose, beforeOnboarding, applyOnboarding, needsSchool,
    mountPicker, mountRegPicker, startExamRegistration, openExamRegistration, regAd, setRegAd, clearRegAd, takeOpenReg, ensureCss: css,
    tone, parseReferrer, rememberReferrer, referrerCourse, applyReferrerToRegistration, applyChosenToRegistration, chosenCourse, afterLogin,
    schedule, mahaState, mahaLocked, openMaha, onResult, showResult, rankCanvas, shareCard, sendRank, retryPending, results,
    onHome, soonList, sendVotes, votes, customs, addCustom, changeFromProfile, refresh, setClock,
    tgInfo, tgRegFields, tgReport, onAnyResult, myLink, shareImage, shareFriends,
  };
})();
window.EXAM_SECTION = EXAM_SECTION;
document.addEventListener('DOMContentLoaded', () => { setTimeout(() => EXAM_SECTION.refresh().catch(() => {}), 600); });
