/* ════════════════════════════════════════
   notesView.js — नोट्स ENGINE (owner 2026-12-06). Ships inside the engine pack, so the renderer itself can be
   improved later without a new AAB. Same code in the student app, Admin, the website demo and the review page.
   A note is a small "recipe" (SCH.TET.NOTES, from tetData.js). Three parts are filled LIVE on the phone:
     • "संपूर्ण तक्ते" step  → rebuilt from the engine's fact tables (so साठा additions show at once)
     • "⭐ जुने प्रश्न व उकल" → every PYQ of the lesson with its solving steps
     • सराव buttons         → each focus row carries its kinds; the app opens ENGINE.kindPractice for them
   API: ENGINE.notes.list(exam) · .get(exam, lessonName) · .html(note, {lang}) · .css · .stepKeys(note)
   No storage here: the app keeps only "read step n of lesson x" in its own day packet.
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const E = root.ENGINE, S = root.SCH; if (!E || !S) return;
  // owner 2026-12-07: one notes engine for every course. Where a course's notes come from:
  //   TET → SCH.TET (tetData.js; English medium = NOTES_EN) · 4th / 7th / later → NOTES_DATA (notesData.js, by language)
  // English medium never gets a Marathi note: no English note = no notes for that lesson.
  function SRC(exam, lang) {
    exam = String(exam || '');
    if (/^tet/.test(exam)) { const T = S.TET; if (!T) return null; const notes = lang === 'en' ? { ...Object.fromEntries(Object.entries(T.NOTES || {}).filter(([k]) => /^mr_/.test(k)).map(([k, v]) => [k, { ...v, lang: 'mr' }])), ...(T.NOTES_EN || {}) } : T.NOTES; return { NOTES: notes, IDS: T.IDS || {}, REL: T.REL || [], PYQ: T.PYQ || [], CAT: T.CAT || {}, past: lang === 'en' ? 'Past TET questions' : 'जुने प्रश्न (मूळ TET)' }; }
    // AISSEE (schAissee.js, aisseeData.js): the Marathi-medium notes, or the English-medium ones — never a Marathi note
    // in English medium (the a6l_* language notes are only in the Marathi course, the a6e_* only in the English one)
    if (/^aissee/.test(exam)) { const A = S.AIS; if (!A) return null; return { NOTES: (lang === 'en' ? A.NOTES_EN : A.NOTES) || {}, IDS: A.IDS || {}, REL: A.REL || [], PYQ: A.PYQ || [], CAT: A.CAT || {}, past: lang === 'en' ? 'Past AISSEE questions' : 'जुने प्रश्न (मूळ AISSEE)' }; }
    const ND = root.NOTES_DATA || {};
    // MHT-CET PCB uses the PCM course's Physics / Chemistry notes (one copy in the pack) + its own Biology notes
    const d = exam === 'mhtpcb' && ND.mhtpcm ? { ids: { ...ND.mhtpcm.ids, ...((ND.mhtpcb || {}).ids || {}) }, en: { notes: { ...((ND.mhtpcm.en || {}).notes || {}), ...(((ND.mhtpcb || {}).en || {}).notes || {}) } } } : ND[exam];
    if (!d) return null;
    // English medium: the Marathi-language lessons (keepMr) stay Marathi, read by the Marathi voice
    const keep = lang === 'en' ? Object.fromEntries(Object.entries((d.mr || {}).notes || {}).filter(([, v]) => v.keepMr).map(([k, v]) => [k, { ...v, lang: 'mr' }])) : {};
    const l = d[lang === 'en' ? 'en' : 'mr']; if (!l && !Object.keys(keep).length) return null;
    // 8वी NMMS: the papers' own questions from nmmsData.js, with our own drawn figures ([…, steps 6, fig 7, sfig 8])
    const n8 = exam === 'nmms8' && root.SCH_N8_DATA ? (lang === 'en' ? S.N8?.PYQ_EN?.() || [] : root.SCH_N8_DATA.pyq || []).map(p => [p[0], p[1], p[2], p[3], p[4], null, p[5], (p[6] || {}).fig, (p[6] || {}).sfig]) : null;
    return { NOTES: { ...keep, ...((l || {}).notes || {}) }, IDS: d.ids || {}, REL: [], PYQ: n8 || d.pyq || [], CAT: {}, past: lang === 'en' ? (n8 ? 'Past NMMS questions' : 'Past exam questions') : (n8 ? 'जुने प्रश्न (मूळ NMMS)' : 'जुने प्रश्न (मूळ परीक्षा)') };
  }
  const mrOf = s => String(s).split('|')[0], enOf = s => { const p = String(s).split('|'); return p[1] === undefined ? p[0] : p[1]; };
  const pick = (s, lang) => (s && typeof s === 'object' && !Array.isArray(s) ? (lang === 'en' ? s.en || s.mr : s.mr) : lang === 'en' ? enOf(s) : mrOf(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/⭐\s?(\d{4}(?:,\s?\d{4})*)/g, '<span class="nv-yr">⭐ $1</span>');

  function list(exam = 'tet1', lang = 'mr') {
    const cat = E.catalog(exam)[0], T = SRC(exam, lang); if (!cat || !T) return [];
    const RULES = /^aissee/.test(String(exam)) ? { 'सामान्य ज्ञान': 'a6g_niyam', 'गणित': 'a6m_niyam', 'बुद्धिमत्ता': 'a6i_niyam', 'English': 'a6e_niyam', 'मराठी': 'a6l_niyam' }
      : { 'बालमानसशास्त्र': 'cdp_niyam', 'मराठी': 'mr_niyam', 'English': 'en_niyam', 'परिसर अभ्यास': 'ev_niyam', 'गणित': 'ga_niyam' };   // "प्रश्न कसे सोडवायचे" note of each subject
    return cat.subjects.map(s => ({ subject: s.subject, rules: T.NOTES[RULES[s.subject]] ? RULES[s.subject] : null, lessons: s.lessons.map(l => ({ name: l.name, name_en: l.name_en, id: T.IDS[l.name], has: !!T.NOTES[T.IDS[l.name]] })) }));
  }
  function liveTables(T, id, lang) {
    const by = {}; T.REL.filter(r => r[0] === id).forEach(r => { ((by[r[1]] ||= {})[pick(r[2], lang)] ||= []).push(pick(r[3], lang)); });
    return Object.entries(by).map(([c, rows]) => { const h = ((T.CAT[c] || {}).head || ['', '']).map(x => pick(x, lang));
      return { t: 'table', title: h.join(' → '), head: h, rows: Object.entries(rows).map(([a, b]) => [a, [...new Set(b)].join(' · ')]) }; });
  }
  function get(exam, lessonName, { lang = 'mr' } = {}) {
    const T = SRC(exam, lang); if (!T) return null;
    const id = T.IDS[lessonName] || lessonName, base = T.NOTES[id]; if (!base) return null;
    const n = JSON.parse(JSON.stringify(base));
    n.blocks = n.blocks.map(b => (b.more ? { ...b, blocks: liveTables(T, id, lang) } : b)).filter(b => !(b.more && !b.blocks.length));
    const ais = /^aissee/.test(String(exam)), pyq = T.PYQ.filter(p => p[0] === id && (!ais || (lang === 'en' ? p[5] : p[2] != null)));   // AISSEE: each medium only its own text
    if (pyq.length) n.blocks.push({ t: 'step', auto: 'pyq', title: '⭐ ' + T.past + (lang === 'en' ? ' with solutions' : ' व उकल'), goal: lang === 'en' ? `${pyq.length} questions` : `${pyq.length} प्रश्न`, min: Math.min(15, Math.ceil(pyq.length / 2)),
      blocks: [{ t: 'pyqlist', items: pyq.map(p => ({ src: lang === 'en' && p[5] && p[5].src ? p[5].src : p[1], q: lang === 'en' && p[5] ? p[5].q : p[2], o: lang === 'en' && p[5] ? p[5].o : p[3], k: p[4], fig: p[7] || '', sfig: p[8] || '', steps: (p[6] || []).map(x => pick(x, lang)) })) }] });
    // 👩‍🏫 one solved demo per question type of this lesson (content/demos → demoData.js), right after the focus rows
    const have = new Set(n.blocks.filter(b => b.t === 'step' && (b.blocks || []).some(x => x.t === 'demo')).flatMap(b => b.keys || []));
    const fk = ((n.blocks.find(b => b.t === 'focus') || {}).items || []).flatMap(it => it.keys || []);
    const ks = [...new Set([...fk, ...kindsOf(exam, lessonName, id)])].filter(k => !have.has(k));
    const ds = ks.flatMap(k => demoSteps(k, lang));
    if (ds.length) { const at = n.blocks.findIndex(b => b.t === 'step'); n.blocks.splice(at < 0 ? n.blocks.length : at, 0, ...ds); }
    let k = 0; n.blocks.forEach(b => { if (b.t === 'step') b.n = ++k; });
    n.id = id; n.lang = base.lang || lang; return n;
  }
  // kinds behind each step (Digital Teacher: "समजले का?" questions come from the focus rows that point at this lesson)
  function stepKeys(note) { const f = (note.blocks || []).find(b => b.t === 'focus'); return f ? f.items.flatMap(it => it.keys || []) : []; }

  const OPT = ['A', 'B', 'C', 'D'];
  function block(b, lang) {
    const L = (mr, en) => (lang === 'en' ? en : mr);
    switch (b.t) {
      case 'pattern': case 'pyq': return '';
      case 'say': return (b.items || []).map(x => `<p class="nv-say" data-l>${md(x)}</p>`).join('');
      // 🖼️ picture first, the teacher's line under it (owner 2026-12-17: show the real dots, then explain) — own drawings only
      case 'show': return `<section class="nv-blk nv-show">${b.title ? `<h4 data-l>${esc(b.title)}</h4>` : ''}${(b.frames || []).map(f => { const svg = String(f.svg || ''); const ok = /^<svg[\s>]/.test(svg) && !/<script|\son[a-z]+\s*=|javascript:/i.test(svg);
        return `<figure class="nv-fr">${ok ? `<div class="nv-fig" aria-hidden="true">${svg}</div>` : ''}<figcaption class="nv-say" data-l>${md(f.say || '')}</figcaption></figure>`; }).join('')}</section>`;
      // 👩‍🏫 a solved question, the way a teacher does it (owner 2026-12-17): the question → think → steps (picture / board lines)
      // with "समजलं का?" after each step (नाही → the step told another way) → answer → trap → in the paper
      case 'demo': {
        const fig = s => (/^<svg[\s>]/.test(String(s || '')) && !/<script|\son[a-z]+\s*=|javascript:/i.test(s) ? `<div class="nv-fig" aria-hidden="true">${s}</div>` : '');
        const chk = () => `<div class="nv-chk" data-l data-wait="1" data-say="${esc(L('समजलं का?', 'Did you get it?'))}"><span>${L('समजलं का?', 'Got it?')}</span><button type="button" class="nv-yes">✅ ${L('हो, पुढे', 'Yes, next')}</button><button type="button" class="nv-no">🔁 ${L('नाही, परत सांगा', 'No, tell me again')}</button></div>`;
        const opts = b.opts ? `<div class="nv-dopts">${['A', 'B', 'C', 'D'].map(k => `<span>${k}) ${esc(b.opts[k])}</span>`).join('')}</div>` : '';
        return `<section class="nv-blk nv-demo">${b.title ? `<h4 data-l>${esc(b.title)}</h4>` : ''}<div class="nv-dq"><p data-l>${md(b.q)}</p>${opts}</div>${b.think ? `<p class="nv-say" data-l>${md(b.think)}</p>` : ''}${(b.steps || []).map(s => `<div class="nv-dstep"><h5 data-l>${esc(s.h)}</h5>${fig(s.svg)}${(s.say || []).map(x => `<p class="nv-say" data-l>${md(x)}</p>`).join('')}${(s.board || []).length ? `<div class="nv-bd">${s.board.map(x => `<div class="nv-bl" data-l>${esc(x)}</div>`).join('')}</div>` : ''}${s.check === false ? '' : chk()}${s.again ? `<div class="nv-again" hidden>${fig(s.againSvg)}<p class="nv-say" data-l>${md(s.again)}</p>${chk()}</div>` : ''}</div>`).join('')}${b.answer ? `<p class="nv-dans" data-l>${md(b.answer)}</p>` : ''}${b.trap ? `<p class="nv-dtrap" data-l>${md(b.trap)}</p>` : ''}${b.tip ? `<p class="nv-dtip" data-l>${md(b.tip)}</p>` : ''}</section>`;
      }
      case 'focus': { const tp = [...b.items].sort((x, y) => (y.stars || 1) - (x.stars || 1)).slice(0, 3).map(it => String(it.topic).split('**').join('')); const all = tp.length > 1 ? tp.slice(0, -1).join(', ') + L(' आणि ', ' and ') + tp[tp.length - 1] : tp.join(''); return `<section class="nv-blk nv-focus" data-l data-say="${esc(L('पेपरमध्ये जास्त येते: ', 'Asked most in the paper: ') + all + '.')}"><h3>${esc(b.title)}</h3>${b.items.map(it => `<div class="nv-frow"><span class="nv-star">${'⭐'.repeat(it.stars || 1)}</span><div class="nv-ftxt"><b>${md(it.topic)}</b><small>${esc(it.pyq || '')}${it.form ? ' · ' + esc(it.form) : ''}</small></div>${(it.keys || []).length ? `<button type="button" class="nv-board" data-keys="${esc((it.keys || []).join(','))}">👩‍🏫 ${L('सोडवून दाखवा', 'Show me')}</button><button type="button" class="nv-practice" data-keys="${esc((it.keys || []).join(','))}">${L('सराव', 'Practice')}</button>` : ''}</div>`).join('')}</section>`; }
      case 'step': return `<details class="nv-step${b.quick ? ' nv-quick' : ''}"${b.n === 1 ? ' open' : ''} data-step="${b.n}"${(b.keys || []).length ? ` data-keys="${esc(b.keys.join(','))}"` : ''}${b.more || b.auto ? ' data-nt' : ''}><summary><span class="nv-sn">${b.n}</span><span class="nv-st"><b data-l>${esc(b.title)}</b><small>${esc(b.goal || '')}${b.min ? ` · ${b.min} ${L('मि', 'min')}` : ''}</small></span></summary><div class="nv-sb">${block({ t: 'say', items: b.say }, lang)}${(b.blocks || []).map(x => block(x, lang)).join('')}<button type="button" class="nv-done" data-step="${b.n}">${L('✓ ही पायरी झाली', '✓ Step done')}</button></div></details>`;
      case 'table': return `<section class="nv-blk"><h4>${esc(b.title)}</h4><div class="nv-tw"><table${(b.head || []).length >= 4 ? ' class="nv-wide"' : ''}><thead><tr>${(b.head || []).map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${(b.rows || []).map((r, i) => `<tr data-l${b.say && b.say[i] ? ` data-say="${esc(b.say[i])}"` : ''}${(b.hl || []).includes(i) ? ' class="nv-hl"' : ''}>${r.map(c => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`;
      case 'tree': { const node = n => `<li><span data-l>${md(n.h)}</span>${n.kids ? '<ul>' + n.kids.map(node).join('') + '</ul>' : ''}</li>`; return `<section class="nv-blk"><h4 data-l>${esc(b.title || '')}</h4><ul class="nv-tree"><li><b data-l>${esc(b.root || '')}</b><ul>${(b.kids || []).map(node).join('')}</ul></li></ul></section>`; }
      case 'points': case 'imp': return `<section class="nv-blk${b.t === 'imp' ? ' nv-imp' : ''}"><h4 data-l>${esc(b.title || '')}</h4><ul>${(b.items || []).map(x => `<li data-l>${md(x)}</li>`).join('')}</ul></section>`;
      case 'trick': return `<section class="nv-blk nv-tip"><h4>${L('⚡ युक्ती — लक्षात ठेवा', '⚡ Trick — remember')}</h4>${(b.items || []).map(x => Array.isArray(x) ? `<p data-l><b class="nv-big">${esc(x[0])}</b> ${md(x[1])}</p>` : `<p data-l>${md(x)}</p>`).join('')}</section>`;
      case 'trap': return `<section class="nv-blk nv-trap"><h4 data-l>${esc(b.title || L('सापळे', 'Traps'))}</h4><ul>${(b.items || []).map(x => `<li data-l>${md(x)}</li>`).join('')}</ul></section>`;
      case 'pyqlist': return b.items.map((p, i) => `<details class="nv-pyq"><summary><small>${esc(p.src)}</small><span>${esc(p.q).replace(/\n/g, '<br>')}</span></summary>${p.fig ? `<div class="nv-fig">${p.fig}</div>` : ''}<ol type="A">${p.o.map((o, j) => `<li${j === p.k ? ' class="nv-ok"' : ''}>${esc(o)}</li>`).join('')}</ol>${p.sfig ? `<div class="nv-fig">${p.sfig}</div>` : ''}${p.steps.length ? `<div class="nv-sol"><b>${L('कसे सोडवायचे', 'How to solve')}</b><ul>${p.steps.map(s => `<li>${md(s)}</li>`).join('')}</ul></div>` : ''}</details>`).join('');
      default: return b.items ? `<section class="nv-blk"><ul>${b.items.map(x => `<li>${md(typeof x === 'string' ? x : x.h || '')}</li>`).join('')}</ul></section>` : '';
    }
  }
  function html(note, { lang = 'mr' } = {}) {
    if (!note) return '';
    return `<article class="nv" lang="${lang === 'en' ? 'en' : 'mr'}"><header class="nv-head"><h2 data-l>${esc(note.title)}</h2><p>${esc(note.sub || '')}</p><p class="nv-meta">${note.paper_q ? `${lang === 'en' ? 'In the paper' : 'पेपरमध्ये'}: ${esc(note.paper_q)} · ` : ''}${note.read_min ? `${note.read_min} ${lang === 'en' ? 'min read' : 'मिनिटे वाचन'}` : ''}</p></header>${note.blocks.map(b => block(b, lang)).join('')}</article>`;
  }
  const css = `.nv{font:15px/1.55 system-ui,'Noto Sans Devanagari',sans-serif;color:var(--nv-fg,#1d2430);max-width:760px;margin:0 auto;padding:0 12px 40px}
.nv h2{font-size:20px;margin:14px 0 4px}.nv-head p{margin:2px 0;color:var(--nv-mute,#5b6472)}.nv-meta{font-size:13px}
.nv-blk{margin:12px 0;padding:10px 12px;border-radius:10px;background:var(--nv-card,#f6f7fb)}.nv-blk h3,.nv-blk h4{margin:0 0 6px;font-size:15px}
.nv-focus{background:var(--nv-focus,#fff6e0)}.nv-frow{display:flex;gap:8px;align-items:center;padding:6px 0;border-top:1px solid rgba(0,0,0,.06)}.nv-frow:first-of-type{border-top:0}
.nv-star{flex:0 0 auto;font-size:12px}.nv-ftxt{flex:1;min-width:0}.nv-ftxt small{display:block;color:var(--nv-mute,#5b6472)}
.nv-board{flex:0 0 auto;border:0;border-radius:8px;padding:6px 10px;margin-right:6px;font:inherit;font-size:13px;background:#e8590c;color:#fff}
.nv-practice,.nv-done{flex:0 0 auto;border:0;border-radius:8px;padding:6px 10px;font:inherit;font-size:13px;background:var(--nv-accent,#2f6fe4);color:#fff}
.nv-done{display:block;margin:10px 0 0 auto;background:var(--nv-ok,#1f9d55)}
.nv-step{margin:10px 0;border:1px solid rgba(0,0,0,.08);border-radius:12px;background:var(--nv-bg,#fff)}.nv-step>summary{display:flex;gap:10px;align-items:center;padding:10px 12px;cursor:pointer;list-style:none}
.nv-sn{flex:0 0 26px;height:26px;border-radius:50%;display:grid;place-items:center;background:var(--nv-accent,#2f6fe4);color:#fff;font-size:13px}.nv-st small{display:block;color:var(--nv-mute,#5b6472);font-size:12px}
.nv-quick{border-color:#f0b400}.nv-sb{padding:0 12px 12px}.nv-tw{overflow-x:auto;-webkit-overflow-scrolling:touch}
.nv table{border-collapse:collapse;width:100%;font-size:14px}.nv table.nv-wide{font-size:12px}.nv table.nv-wide th,.nv table.nv-wide td{padding:4px 5px;overflow-wrap:anywhere}.nv th,.nv td{border:1px solid rgba(0,0,0,.1);padding:6px 8px;text-align:left;vertical-align:top}.nv th{background:rgba(0,0,0,.04)}.nv-hl td{background:rgba(255,200,0,.12)}
.nv-tip{background:#eaf7ee}.nv-trap{background:#fdecec}.nv-imp{background:#eef3ff}.nv-yr{font-size:12px;color:#a36b00;white-space:nowrap}
.nv-tree,.nv-tree ul{padding-left:18px}.nv-big{display:inline-block;padding:0 6px;border-radius:6px;background:#fff;color:#1f6b3a}.nv-pyq{margin:8px 0;padding:8px 10px;border-radius:10px;background:var(--nv-card,#f6f7fb)}.nv-pyq summary{cursor:pointer}.nv-pyq summary small{display:block;color:#a36b00}
.nv-ok{font-weight:700;color:var(--nv-ok,#1f9d55)}.nv-sol{margin-top:6px;padding:8px;border-radius:8px;background:#eaf7ee}
.nv-say{margin:8px 0;padding:8px 12px;border-radius:4px 14px 14px 14px;background:#e6f1f7;color:#134a63}.nv-say::before{content:'👩‍🏫 '}
.nv-demo{border:2px solid #f0c36d;border-radius:14px;padding:10px 12px;margin:12px 0}.nv-demo h4{margin:0 0 8px}.nv-dq{background:#fffbe6;border-radius:10px;padding:10px 12px;font-weight:600;color:#3b2a00}.nv-dq p{margin:0 0 6px}.nv-dopts{display:grid;grid-template-columns:1fr 1fr;gap:4px 12px;font-weight:500}
.nv-dstep{margin:12px 0;padding-left:10px;border-left:3px solid #f59f00}.nv-dstep h5{margin:6px 0;font-size:15px}.nv-bd{background:#1f3b2f;color:#fff;border-radius:10px;padding:8px 14px;margin:8px 0;font-family:ui-monospace,Menlo,monospace;font-size:16px;line-height:1.7}.nv-bl{padding:0 4px}
.nv-chk{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0;padding:8px 10px;border-radius:10px;background:#eef6ee}.nv-chk span{font-weight:700;margin-right:auto}.nv-chk button{border:0;border-radius:8px;padding:7px 10px;font:inherit;font-size:13px;color:#fff;background:#2b8a3e}.nv-chk .nv-no{background:#e8590c}.nv-chk.nv-ok{opacity:.55}
.nv-again{border-left:3px dashed #e8590c;padding-left:8px}.nv-dans::before{content:'✅ '}.nv-dtrap::before{content:'⚠️ '}.nv-dtip::before{content:'🎯 '}.nv-dans{font-weight:700;font-size:17px;color:#2b8a3e}.nv-dtrap{background:#fff0f0;border-radius:8px;padding:8px 10px;color:#a61e1e}.nv-dtip{background:#eef3ff;border-radius:8px;padding:8px 10px;color:#1c3d8a}
.nv-fr{margin:10px 0 16px}.nv-fig{display:flex;justify-content:center;padding:10px;border-radius:12px;background:#fff7e8;color:#3b2a00}.nv-fig svg{max-width:100%;height:auto}
.nt-hl{background:#ffe36e!important;color:#1d2430!important;border-radius:6px;box-shadow:0 0 0 3px #ffe36e}.nt-hl td{background:#ffe36e!important;color:#1d2430}.nv .w.on{text-decoration:underline 3px #f08c00;text-underline-offset:3px;color:#b35c00}.nt-hl .w.on{color:#7a3a00}
.nt-vcard{margin:10px 0;padding:12px;border-radius:12px;background:#fff4d6;color:#3b2f05;border:1px solid #f0b400}.nt-vs{margin:10px 0 0;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.7)}.nt-vs.ok{opacity:.75}.nt-vs p{margin:4px 0 6px;font-size:14px}.nt-vcard button{font:inherit;border:0;border-radius:10px;padding:9px 12px;background:#0f5e7c;color:#fff;font-weight:700}.nt-vrow{display:flex;gap:8px;margin-top:10px}.nt-vrow .nt-vlater{background:rgba(0,0,0,.08);color:inherit;font-weight:400}
.nt-ask{margin:12px 0;padding:10px;border-radius:12px;border:1px dashed rgba(0,0,0,.2)}.nt-ask p{margin:4px 0}.nt-q{font-weight:700;white-space:pre-line}.nt-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}.nt-opts button{font:inherit;padding:10px;border-radius:10px;border:1.5px solid rgba(0,0,0,.15);background:var(--nv-bg,#fff);color:inherit;text-align:left}.nt-opts .ok{border-color:#1f9d55;color:#1f9d55;font-weight:700}.nt-opts .no{border-color:#d64545;color:#d64545}
.nt-bar{display:flex;gap:6px;justify-content:center;align-items:center;flex-wrap:nowrap}.nt-bar button{min-width:42px;height:42px;border-radius:12px;border:1px solid rgba(0,0,0,.12);background:var(--nv-card,#f6f7fb);color:inherit;font:inherit;font-size:17px;padding:0 6px}.nt-bar .nt-pp{background:#0f5e7c;color:#fff;border:0;min-width:54px}.nt-bar .nt-rate{font-size:13px;min-width:30px;text-align:center}
@media (prefers-color-scheme:dark){.nv-dq{background:#2a2416;color:#ffe9b8}.nv-chk{background:#1d2b20}.nv-dtrap{background:#3a1c1c;color:#ffc9c9}.nv-dtip{background:#1b2440;color:#c5d4ff}.nv-dans{color:#8ce99a}.nv-fig{background:#2a2416;color:#ffe9b8}.nv-say{background:#16303b;color:#bfe3f2}.nt-hl,.nt-hl td{background:#7a6512!important;color:#fff8d6!important;box-shadow:0 0 0 3px #7a6512}.nv .w.on{color:#ffb347}.nt-hl .w.on{color:#fff}}
@media (prefers-color-scheme:dark){.nv{--nv-fg:#e8ebf1;--nv-mute:#a3abb8;--nv-card:#1f2530;--nv-bg:#161b23;--nv-focus:#3a3220}.nv-tip,.nv-sol{background:#173226}.nv-trap{background:#3a1d1d}.nv-imp{background:#1c2540}}`;
  // ── 👩‍🏫 teaching demos: one solved question per type (kind), written once, used in notes, after a test and in the live class ──
  const DD = lang => ((root.DEMO_DATA || {})[lang === 'en' ? 'en' : 'mr'] || {});
  // alias: a kind of another course that is the same type as a written demo (TET / AISSEE ga_x → m7x) uses that demo
  const DI = (kind, lang) => { const d = DD(lang), a = (root.DEMO_DATA || {}).alias || {}; return d[kind] || d[a[kind]] || []; };
  function demoSteps(kind, lang) { return DI(kind, lang).map(it => ({ t: 'step', title: it.title, goal: it.goal || '', min: it.min || 3, keys: [kind], blocks: [{ t: 'demo', ...it.demo }] })); }
  // the kinds of a lesson in the engine (by its name, or the notes id for MAHATET / AISSEE)
  function kindsOf(exam, name, id) {
    const G = (S.GROUPS || {})[String(exam)] || {}, T = SRC(exam, 'mr') || {};
    for (const rows of Object.values(G)) for (const r of rows || []) if (r[0] === name || (T.IDS && T.IDS[r[0]] === id)) return (r[1] || []).filter(k => typeof k === 'string');
    return [];
  }
  // a stand-alone page of demos (after a test, a wrong answer → "हा प्रकार कसा सोडवायचा"): a note with only those steps
  function demoNote(kinds, lang, title) {
    const blocks = [...new Set(kinds)].flatMap(k => demoSteps(k, lang)); if (!blocks.length) return null;
    let k = 0; blocks.forEach(b => (b.n = ++k)); return { id: 'demo', lang: lang === 'en' ? 'en' : 'mr', title: title || (lang === 'en' ? 'How to solve it' : 'कसे सोडवायचे'), blocks };
  }
  E.demo = { has: (kind, lang) => !!DI(kind, lang).length, items: DI, steps: demoSteps, note: demoNote, kinds: lang => [...Object.keys(DD(lang)), ...Object.keys((root.DEMO_DATA || {}).alias || {}).filter(k => DI(k, lang).length)] };
  E.notes = { list, get, html, css, stepKeys };
})(typeof window !== 'undefined' ? window : globalThis);

// √ with its bar (owner 2026-12-24 "वरची रेघ दिसत नाही, किती अंक √ मध्ये आहेत ते कळत नाही"): the line is drawn over
// everything under the root — "√(L/g)" → √ L/g with one bar, "√2gh" → the bar over 2gh. Any text on the page, any time.
(function rootBarsInstall(root) {
  if (!root.document || root.__rootBars) return; root.__rootBars = true;
  const D = root.document, RAD = /^[0-9A-Za-zπθλμρσωα-ω.⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉]+/;
  function bars(el) {
    if (!el || !el.ownerDocument) return;
    const W = D.createTreeWalker(el, 4, { acceptNode: n => (/[√∛∜]/.test(n.nodeValue) && n.parentElement && !n.parentElement.closest('.rt,script,style,textarea,input,svg') ? 1 : 3) });
    const list = []; while (W.nextNode()) list.push(W.currentNode);
    for (const n of list) {
      const s = n.nodeValue, f = D.createDocumentFragment(); let i = 0, last = 0;
      while (i < s.length) {
        if (!'√∛∜'.includes(s[i])) { i++; continue; }
        let j = i + 1, rad = '';
        if (s[j] === '(') { let d = 0, k = j; for (; k < s.length; k++) { if (s[k] === '(') d++; else if (s[k] === ')' && --d === 0) break; } if (k < s.length) { rad = s.slice(j + 1, k); j = k + 1; } }
        else { const m = s.slice(j).match(RAD); if (m) { rad = m[0]; j += rad.length; } }
        if (!rad) { i++; continue; }
        f.append(s.slice(last, i));
        const sp = D.createElement('span'); sp.className = 'rt'; sp.append(s[i]);
        const r = D.createElement('span'); r.className = 'rt-r'; r.textContent = rad; sp.append(r); f.append(sp);
        last = i = j;
      }
      if (last) { f.append(s.slice(last)); n.replaceWith(f); }
    }
  }
  const css = D.createElement('style');
  css.textContent = '.rt{white-space:nowrap}.rt-r{border-top:.09em solid currentColor;padding:0 .1em 0 .05em;margin-left:.02em;display:inline-block;line-height:1.15}';
  let todo = new Set(), queued = false;
  const flush = () => { queued = false; const a = [...todo]; todo = new Set(); a.forEach(bars); };
  const start = () => {
    D.head.append(css); bars(D.body);
    new MutationObserver(ms => { for (const m of ms) { const t = m.type === 'characterData' ? m.target.parentElement : m.target; if (t) todo.add(t); } if (!queued) { queued = true; (root.requestAnimationFrame || setTimeout)(flush); } })
      .observe(D.body, { childList: true, subtree: true, characterData: true });
  };
  if (D.body) start(); else D.addEventListener('DOMContentLoaded', start);
})(typeof window !== 'undefined' ? window : globalThis);
