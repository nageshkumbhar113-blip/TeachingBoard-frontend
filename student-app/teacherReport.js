/* ════════════════════════════════════════
   teacherReport.js — 📊 आठवड्याचा अहवाल (Teacher dashboard tab, owner 2026-11-30)
   The server counts each week ONCE (Sunday evening) and stores it; this tab only reads the last
   12 weeks (one small request, cached on the phone) and works everything else out here:
   class trend, suggestions, 3 groups, WHY they get it wrong, exam readiness, forgetting,
   weak lessons → question types, student × lesson table, student card, small PDF.
════════════════════════════════════════ */
const TEACHER_REPORT = (() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // WHY wrong (server utils/mistakeKind.js) → label + what the teacher can do
  const KINDS = {
    unit: ['📏 एकक चुकले', 'उत्तरासोबत एकक लिहायची सवय; "काय मोजतोय — लांबी, जागा की वेळ?" विचारा'],
    clock: ['🕒 काटे / वेळ उलटी वाचली', 'लहान काटा = तास, मोठा = मिनिटे — रोज 2 घड्याळं वाचायला द्या'],
    half: ['➗ निम्मं / दुप्पट केलं', 'शेवटची पायरी (×2 किंवा ÷2) राहते — उत्तर प्रश्नात परत ठेवून तपासायला लावा'],
    off: ['🔢 मोजणी / हातचा चूक', 'घाई होते — उभी मांडणी, उत्तर एकदा परत तपासायला लावा'],
    given: ['👀 प्रश्नातलाच आकडा निवडला', 'हिशोब न करता दिसलेला आकडा निवडतो — "काय विचारलं आहे?" आधी अधोरेखित करायला लावा'],
    digits: ['🔁 अंक उलटे', 'स्थानिक किंमत — अंक लिहिताना एकक-दशक जागा तपासायला लावा'],
    concept: ['🧩 संकल्पना कच्ची', 'हा प्रकार वर्गात पुन्हा, सोप्या उदाहरणाने'],
  };
  const GRP = { r: ['🔴 पुन्हा शिकवायचे', 'मूळ संकल्पना कच्ची — वर्गात पुन्हा, सोपे प्रश्न आधी'], y: ['🟡 सराव हवा', 'येतं, पण चुका होतात — रोज 10 प्रश्नांचा सराव'], g: ['🟢 पुढे जाणारे', 'कठीण पातळीचे प्रश्न आणि महा-Test द्या'] };
  const LESSON_WEEKS = 4;   // lessons / types are judged on the last 4 weeks (one week is too few answers)

  let R = [], idx = 0, cls = '', sub = '', openK = '', sort = 'name', onlyWeak = false, loading = false;

  const pct = v => v && v[1] ? Math.round(100 * v[0] / v[1]) : null;
  const colC = p => p == null ? 'e' : p >= 70 ? 'g' : p >= 50 ? 'm' : 'b';
  const colH = p => p == null ? '#94a3b8' : p >= 70 ? '#16a34a' : p >= 50 ? '#ca8a04' : '#dc2626';
  const avg = a => { const v = a.filter(x => x != null); return v.length ? Math.round(v.reduce((s, x) => s + x, 0) / v.length) : null; };
  const day = d => new Date(d).toLocaleDateString('mr-IN', { day: 'numeric', month: 'short' });
  const wLabel = w => w ? `${day(w.from)} – ${day(new Date(new Date(w.to) - 864e5))}` : '';
  const inCls = s => !cls || (s.batches || []).includes(cls);
  const people = (w = R[idx]) => (w?.students || []).filter(inCls);
  const find = (w, code) => (w?.students || []).find(s => s.code === code);
  const wpct = s => s && s.total ? Math.round(100 * s.right / s.total) : null;
  // lessons / types summed over the last 4 weeks (up to the shown week)
  function sumOver(code, field, upto = idx) {
    const out = {};
    for (let i = Math.max(0, upto - LESSON_WEEKS + 1); i <= upto; i++) { const s = find(R[i], code); if (!s) continue; for (const [k, v] of Object.entries(s[field] || {})) { const o = out[k] || (out[k] = [0, 0]); o[0] += v[0]; o[1] += v[1]; } }
    return out;
  }
  const lessonsOf = (code, upto) => sumOver(code, 'lessons', upto);
  const mistakesOf = code => { const out = {}; for (let i = Math.max(0, idx - LESSON_WEEKS + 1); i <= idx; i++) { const s = find(R[i], code); for (const [k, n] of Object.entries(s?.mistakes || {})) out[k] = (out[k] || 0) + n; } return out; };
  const trendOf = code => { const a = wpct(find(R[idx], code)), b = wpct(find(R[idx - 1], code)); return a == null || b == null ? 0 : a - b; };
  const drop3 = code => { const v = []; for (let i = Math.max(0, idx - 3); i <= idx; i++) { const p = wpct(find(R[i], code)); if (p != null) v.push(p); } return v.length >= 3 && v.every((x, i) => !i || x < v[i - 1]) ? v : null; };
  const sAvg = code => avg(Object.values(lessonsOf(code)).map(pct));
  const groupOf = code => { const a = sAvg(code); return a == null ? '' : a < 50 ? 'r' : a < 75 ? 'y' : 'g'; };

  async function load(force) {
    const pane = $('td-report-content'); if (!pane || loading) return;
    loading = true;
    if (!R.length) pane.innerHTML = '<p class="td-hint">⏳ अहवाल येत आहे…</p>';
    try {
      const cacheKey = 'td_week_report_v1';
      if (!force && !R.length) { const c = await DB.getSetting?.(cacheKey, null).catch(() => null); if (c?.data?.length) { setData(c.data); render(); } }
      const data = await API.fetchTeacherWeeklyReport();
      await DB.setSetting?.(cacheKey, { at: Date.now(), data }).catch(() => {});
      setData(data); render();
    } catch (err) {
      if (!R.length) pane.innerHTML = `<p class="td-hint">${esc(err.message || 'अहवाल आला नाही')}</p>`;
    } finally { loading = false; }
  }
  function setData(data) {
    R = (data || []).slice().reverse();          // oldest → newest
    idx = R.length - 1;
    const classes = [...new Set(R.flatMap(w => w.students.flatMap(s => s.batches || [])))];
    if (cls && !classes.includes(cls)) cls = '';
    if (!cls && classes.length === 1) cls = classes[0];
  }

  function render() {
    const pane = $('td-report-content'); if (!pane) return;
    if (!R.length) { pane.innerHTML = '<p class="td-hint">अजून अहवाल नाही. तुमच्या विद्यार्थ्यांनी tests दिल्या की रविवारी संध्याकाळी पहिला अहवाल तयार होईल.</p>'; return; }
    const w = R[idx], S = people(w), classes = [...new Set(R.flatMap(x => x.students.flatMap(s => s.batches || [])))];
    const took = S.filter(s => s.tests > 0), now = avg(S.map(wpct)), prev = avg(people(R[idx - 1]).map(wpct));
    const moved = took.map(s => ({ s, t: trendOf(s.code) })).filter(x => x.t).sort((a, b) => b.t - a.t);
    pane.innerHTML = `<div class="trp">
      <div class="trp-top"><div><b class="trp-h1">📊 आठवड्याचा अहवाल</b><div class="trp-dim">${esc(cls || 'सगळे वर्ग')} · ${S.length} विद्यार्थी · ${wLabel(w)}</div></div>
        <div class="trp-row">
          ${classes.length > 1 ? `<select id="trp-cls" class="td-modal-select"><option value="">सगळे वर्ग</option>${classes.map(c => `<option ${c === cls ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>` : ''}
          <span class="trp-week"><button type="button" id="trp-prev" ${idx ? '' : 'disabled'} aria-label="मागचा आठवडा">‹</button><b>${wLabel(w)}</b><button type="button" id="trp-next" ${idx < R.length - 1 ? '' : 'disabled'} aria-label="पुढचा आठवडा">›</button></span>
          <button type="button" class="td-send-notif-btn" id="trp-pdf">📄 PDF</button>
          <button type="button" class="td-send-notif-btn" id="trp-cards">📊 सगळ्यांची पत्रके</button>
          <button type="button" class="td-send-notif-btn" id="trp-mcards">🗓️ महिन्याची पत्रके</button>
        </div></div>
      <div class="trp-kpis">
        <div class="trp-kpi"><b>${took.length}/${S.length}</b><small>मुलांनी test दिली</small></div>
        <div class="trp-kpi"><b>${now ?? '—'}%</b><small>सरासरी गुण ${now != null && prev != null ? `<span class="${now >= prev ? 'trp-up' : 'trp-down'}">${now >= prev ? '▲' : '▼'} ${Math.abs(now - prev)}</span>` : ''}</small></div>
        <div class="trp-kpi"><b>${moved[0] && moved[0].t > 0 ? '▲ ' + moved[0].t : '—'}</b><small>सर्वात सुधारलेला: ${esc(moved[0] && moved[0].t > 0 ? moved[0].s.name : '')}</small></div>
        <div class="trp-kpi"><b>${moved.at(-1) && moved.at(-1).t < 0 ? '▼ ' + Math.abs(moved.at(-1).t) : '—'}</b><small>सर्वात घसरलेला: ${esc(moved.at(-1) && moved.at(-1).t < 0 ? moved.at(-1).s.name : '')}</small></div>
      </div>
      <section class="trp-card"><div class="trp-row trp-sb"><h3>📈 वर्गाची प्रगती (${R.length} आठवडे)</h3><span class="trp-dim">सरासरी गुण %, दर आठवडा</span></div>${trendSvg(R.map((x, i) => avg(people(x).map(wpct))), idx)}</section>
      <section class="trp-card"><h3>💡 या आठवड्यासाठी सूचना</h3><div class="trp-tips">${tips(S)}</div></section>
      <section class="trp-card"><div class="trp-row trp-sb"><h3>👥 वर्गाचे 3 गट</h3><span class="trp-dim">मागच्या ${LESSON_WEEKS} आठवड्यांवरून</span></div><div class="trp-groups">${groups(S)}</div></section>
      <section class="trp-card"><div class="trp-row trp-sb"><h3>🧠 का चुकतात — नेमक्या चुका</h3><span class="trp-dim">रोजचे पेपर / महा-Test मध्ये निवडलेल्या चुकीच्या पर्यायांवरून</span></div>${mistakes(S)}</section>
      <section class="trp-card"><h3>🎯 परीक्षेची तयारी</h3>${ready(S)}</section>
      <section class="trp-card"><div class="trp-row trp-sb"><h3>📉 विसरत असलेले धडे</h3><span class="trp-dim">आधी 75%+, आता घसरले</span></div>${forget(S)}</section>
      <section class="trp-card"><div class="trp-row trp-sb"><h3>📚 कमकुवत धडे</h3><span class="trp-dim">धड्यावर tap → कोणता प्रश्न-प्रकार, कोणती मुलं</span></div>${lessonsBlock(S)}</section>
      <section class="trp-card"><div class="trp-row trp-sb"><h3>🧩 कोण कुठे कमी पडतो</h3>
        <span class="trp-row"><select id="trp-sort" class="td-modal-select"><option value="name" ${sort === 'name' ? 'selected' : ''}>नावानुसार</option><option value="low" ${sort === 'low' ? 'selected' : ''}>कमी गुण आधी</option><option value="drop" ${sort === 'drop' ? 'selected' : ''}>घसरण आधी</option></select>
        <label class="trp-dim"><input type="checkbox" id="trp-weak" ${onlyWeak ? 'checked' : ''}> फक्त मागे पडलेले</label></span></div>${heat(S)}</section>
      <section class="trp-card"><div class="trp-row trp-sb"><h3>😴 या आठवड्यात test न दिलेले</h3>${S.some(s => !s.tests) ? '<button type="button" class="td-send-notif-btn" id="trp-remind">🔔 सगळ्यांच्या पालकांना आठवण</button>' : ''}</div>
        <div class="trp-chips">${S.filter(s => !s.tests).map(s => `<span class="trp-chip" data-st="${esc(s.code)}">😴 ${esc(s.name)}</span>`).join('') || '<span class="trp-dim">सगळ्यांनी test दिली 🎉</span>'}</div></section>
    </div>`;
    bind(pane);
  }

  function trendSvg(vals, at) {
    const vv = vals.filter(v => v != null); if (!vv.length) return '<p class="trp-dim">अजून आकडे नाहीत.</p>';
    const W = 600, H = 130, P = 22, n = Math.max(2, vals.length), lo = Math.max(0, Math.min(...vv) - 8), hi = Math.min(100, Math.max(...vv) + 8);
    const x = i => P + i * (W - 2 * P) / (n - 1), y = v => H - P - ((v - lo) / (hi - lo || 1)) * (H - 2 * P);
    let d = '', pts = '';
    vals.forEach((v, i) => { if (v == null) return; d += (d ? 'L' : 'M') + x(i).toFixed(1) + ',' + y(v).toFixed(1); pts += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="${i === at ? 5 : 3}" fill="${i === at ? '#e8711a' : 'currentColor'}"/>` + (i === at || i === 0 ? `<text x="${x(i).toFixed(1)}" y="${(y(v) - 9).toFixed(1)}" font-size="12" text-anchor="middle" fill="currentColor">${v}%</text>` : ''); });
    const ref = v => v > lo && v < hi ? `<line x1="${P}" x2="${W - P}" y1="${y(v)}" y2="${y(v)}" stroke="${v === 50 ? '#ca8a04' : '#16a34a'}" stroke-dasharray="4 4"/>` : '';
    return `<svg class="trp-spark" viewBox="0 0 ${W} ${H}" role="img" aria-label="आठवड्यानुसार गुण">${ref(50)}${ref(70)}<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.5"/>${pts}</svg>`;
  }

  // class-level lesson stats over the last 4 weeks
  function lessonStats(S) {
    const all = {}, per = new Map(S.map(s => [s.code, lessonsOf(s.code)]));
    for (const [code, L] of per) for (const [k, v] of Object.entries(L)) { const o = all[k] || (all[k] = { k, r: 0, t: 0, who: [] }); o.r += v[0]; o.t += v[1]; o.who.push({ code, p: pct(v) }); }
    return Object.values(all).filter(o => o.t >= 3).map(o => ({ ...o, a: pct([o.r, o.t]), sub: o.k.split('|')[0], l: o.k.split('|')[1], weak: o.who.filter(x => x.p != null && x.p < 50) }));
  }
  function typeStats(S, lessonKey) {
    const all = {};
    for (const s of S) for (const [k, v] of Object.entries(sumOver(s.code, 'types'))) { if (lessonKey && !k.startsWith(lessonKey + '|')) continue; const o = all[k] || (all[k] = [0, 0]); o[0] += v[0]; o[1] += v[1]; }
    return Object.entries(all).filter(([, v]) => v[1] >= 2).map(([k, v]) => ({ k, name: k.split('|')[2], a: pct(v), n: v[1] })).sort((a, b) => a.a - b.a);
  }
  const nameOf = code => find(R[idx], code)?.name || code;

  function tips(S) {
    const L = lessonStats(S).sort((a, b) => a.a - b.a), out = [];
    const w = L[0];
    if (w && w.a < 70) { const t = typeStats(S, w.k)[0]; out.push(['b', '📚', `<b>${esc(w.l)}</b> (${esc(w.sub)}): वर्गाचे सरासरी ${w.a}% — ${w.weak.length} मुलं 50% खाली. <b>वर्गात पुन्हा घ्या.</b>`, t ? `सर्वात जास्त चुकणारा प्रकार: "${esc(t.name)}" (${t.a}%) — याचा सराव द्या` : '']); }
    if (L[1] && L[1].a < 70) out.push(['m', '📚', `<b>${esc(L[1].l)}</b> (${esc(L[1].sub)}): ${L[1].a}% — ${L[1].weak.length} मुलं मागे.`, 'पुढच्या आठवड्यात 10 मिनिटं उजळणी']);
    const mk = Object.entries(S.reduce((o, s) => { for (const [k, n] of Object.entries(mistakesOf(s.code))) o[k] = (o[k] || 0) + n; return o; }, {})).filter(([k]) => k !== 'concept').sort((a, b) => b[1] - a[1])[0];
    if (mk && mk[1] >= 3 && KINDS[mk[0]]) out.push(['m', '🧠', `सर्वात जास्त होणारी चूक: <b>${KINDS[mk[0]][0]}</b> — ${mk[1]} वेळा.`, KINDS[mk[0]][1]]);
    S.filter(s => drop3(s.code)).slice(0, 3).forEach(s => out.push(['b', '📉', `<b>${esc(s.name)}</b>: सलग आठवडे गुण घसरत आहेत (${drop3(s.code).join(' → ')}%).`, 'पालकांशी बोला — घरी अभ्यास, app वापर']));
    const abs = S.filter(s => !s.tests).length; if (abs) out.push(['m', '😴', `<b>${abs} मुलांनी</b> या आठवड्यात एकही test दिली नाही.`, 'खाली "🔔 सगळ्यांच्या पालकांना आठवण" (मोफत notification)']);
    const up = S.map(s => ({ s, t: trendOf(s.code) })).sort((a, b) => b.t - a.t)[0]; if (up && up.t >= 5) out.push(['g', '🌟', `<b>${esc(up.s.name)}</b>: या आठवड्यात ▲ ${up.t}% — वर्गात कौतुक करा.`, '']);
    const st = L.at(-1); if (st && st.a >= 75) out.push(['g', '✅', `<b>${esc(st.l)}</b>: ${st.a}% — हा धडा पक्का झाला.`, 'पुढच्या धड्याकडे जा']);
    return out.map(([c, ic, t, sm]) => `<div class="trp-tip trp-${c}"><span>${ic}</span><div><p>${t}</p>${sm ? `<small>${sm}</small>` : ''}</div></div>`).join('') || '<p class="trp-dim">या आठवड्यात खास सूचना नाहीत 👍</p>';
  }
  function groups(S) {
    return Object.entries(GRP).map(([g, [t, d]]) => { const list = S.filter(s => groupOf(s.code) === g);
      return `<div class="trp-grp trp-grp-${g}"><b>${list.length}</b><strong>${t}</strong><p>${d}</p><div class="trp-chips">${list.slice(0, 8).map(s => `<span class="trp-chip" data-st="${esc(s.code)}">${esc(s.name)}</span>`).join('')}${list.length > 8 ? `<span class="trp-dim">+${list.length - 8}</span>` : ''}</div></div>`; }).join('');
  }
  function mistakes(S) {
    const tot = {}, who = {};
    for (const s of S) for (const [k, n] of Object.entries(mistakesOf(s.code))) { tot[k] = (tot[k] || 0) + n; if (n >= 2) (who[k] = who[k] || []).push({ s, n }); }
    const rows = Object.entries(tot).filter(([k]) => KINDS[k]).sort((a, b) => b[1] - a[1]); if (!rows.length) return '<p class="trp-dim">अजून रोजचे पेपर / महा-Test मधली उत्तरं नाहीत. ते दिले की इथे नेमक्या चुका दिसतील.</p>';
    const max = rows[0][1];
    return rows.map(([k, n], i) => `<div class="trp-mk" data-mk="${i}"><span><b>${KINDS[k][0]}</b></span><div class="trp-bar"><i style="width:${n / max * 100}%;background:#dc2626"></i></div><span class="trp-pct">${n}×</span></div>
      <div class="trp-box" id="trp-mk${i}" hidden>💡 <b>काय करावं:</b> ${KINDS[k][1]}<div class="trp-chips">${(who[k] || []).map(x => `<span class="trp-chip" data-st="${esc(x.s.code)}">${esc(x.s.name)} · ${x.n}×</span>`).join('') || '<span class="trp-dim">कोणीही 2+ वेळा नाही</span>'}</div></div>`).join('');
  }
  function ready(S) {
    const L = lessonStats(S); if (!L.length) return '<p class="trp-dim">अजून पुरेशी उत्तरं नाहीत.</p>';
    const per = S.map(s => sAvg(s.code)).filter(x => x != null), clsAvg = avg(per);
    // the lesson that lifts the most children: students below 60% × gap to 80%
    const gain = L.map(o => ({ o, g: o.who.reduce((a, x) => a + (x.p != null && x.p < 60 ? 80 - x.p : 0), 0) })).sort((a, b) => b.g - a.g)[0];
    return `<div class="trp-gauge"><div><span class="trp-big">${clsAvg ?? '—'}%</span><div class="trp-dim">वर्गाची सरासरी तयारी (सगळे धडे)</div></div>
      <div class="trp-box" style="flex:1;min-width:200px">✅ 75%+ तयारी: <b>${per.filter(x => x >= 75).length}/${per.length}</b> मुलं · ⚠️ 50% खाली: <b>${per.filter(x => x < 50).length}</b><br>
      ${gain && gain.g ? `📌 सर्वात जास्त गुण वाढवणारा धडा: <b>${esc(gain.o.l)}</b> (${esc(gain.o.sub)}) — ${gain.o.who.filter(x => x.p != null && x.p < 60).length} मुलं 60% खाली.` : ''}</div></div>`;
  }
  function forget(S) {
    if (idx < 3) return '<p class="trp-dim">3–4 आठवड्यांचे अहवाल जमा झाले की इथे दिसेल.</p>';
    const rows = {};
    for (const s of S) {
      const was = lessonsOf(s.code, idx - 3), now = sumOver(s.code, 'lessons', idx);
      const recent = find(R[idx], s.code)?.lessons || {}, rec1 = find(R[idx - 1], s.code)?.lessons || {};
      for (const [k, v] of Object.entries(was)) { const p0 = pct(v), p1 = pct(recent[k] || rec1[k]); if (p0 != null && p1 != null && p0 >= 75 && p0 - p1 >= 12) (rows[k] = rows[k] || []).push({ s, p0, p1 }); }
      void now;
    }
    const list = Object.entries(rows).filter(([, v]) => v.length >= 2).sort((a, b) => b[1].length - a[1].length).slice(0, 3);
    return list.map(([k, v]) => `<div class="trp-box"><b>${esc(k.split('|')[1])}</b> <span class="trp-dim">(${esc(k.split('|')[0])})</span>: ${v.length} मुलं 75%+ होती, आता घसरली → <b>उजळणी करा</b> (10 मिनिटं, 5 प्रश्न)
      <div class="trp-chips">${v.slice(0, 6).map(x => `<span class="trp-chip" data-st="${esc(x.s.code)}">${esc(x.s.name)} · ${x.p0}% → ${x.p1}%</span>`).join('')}${v.length > 6 ? `<span class="trp-dim">+${v.length - 6}</span>` : ''}</div></div>`).join('') || '<p class="trp-dim">कोणताही धडा विसरत नाहीत 👍</p>';
  }
  function subjects(S) { return [...new Set(lessonStats(S).map(o => o.sub))]; }
  function lessonsBlock(S) {
    const subs = subjects(S); if (!subs.length) return '<p class="trp-dim">अजून धडावार उत्तरं नाहीत.</p>';
    if (!subs.includes(sub)) sub = subs[0];
    const L = lessonStats(S).filter(o => o.sub === sub).sort((a, b) => a.a - b.a);
    return `<div class="trp-tabs">${subs.map(s => `<button type="button" data-sub="${esc(s)}" aria-pressed="${s === sub}">${esc(s)}</button>`).join('')}</div>` +
      L.map(o => `<div class="trp-lesson" data-k="${esc(o.k)}"><span>${esc(o.l)}</span><div class="trp-bar"><i style="width:${o.a}%;background:${colH(o.a)}"></i></div><span class="trp-pct" style="color:${colH(o.a)}">${o.a}%</span></div>` + (openK === o.k ? drill(S, o) : '')).join('');
  }
  function drill(S, o) {
    const types = typeStats(S, o.k);
    return `<div class="trp-drill">${types.length ? `<b>प्रश्न-प्रकारानुसार</b><div class="trp-qt">${types.map(t => `<span>${esc(t.name)}</span><b style="color:${colH(t.a)}">${t.a}%</b>`).join('')}</div>` : '<span class="trp-dim">प्रश्न-प्रकार फक्त रोजचे पेपर / महा-Test मधून येतात.</span>'}
      <b>50% खाली (${o.weak.length})</b><div class="trp-chips">${o.weak.map(x => `<span class="trp-chip" data-st="${esc(x.code)}">${esc(nameOf(x.code))} · ${x.p}%</span>`).join('') || '<span class="trp-dim">कोणी नाही 🎉</span>'}</div></div>`;
  }
  function heat(S) {
    const L = lessonStats(S).filter(o => o.sub === sub).map(o => o.l); if (!L.length) return '<p class="trp-dim">अजून धडावार उत्तरं नाहीत.</p>';
    let rows = S.map(s => { const m = lessonsOf(s.code); return { s, m, a: avg(L.map(l => pct(m[sub + '|' + l]))) }; });
    if (onlyWeak) rows = rows.filter(x => (x.a ?? 0) < 50 || drop3(x.s.code) || !x.s.tests);
    rows.sort((p, q) => sort === 'low' ? (p.a ?? -1) - (q.a ?? -1) : sort === 'drop' ? trendOf(p.s.code) - trendOf(q.s.code) : p.s.name.localeCompare(q.s.name, 'mr'));
    return `<div class="trp-heat"><table><tr><th>विद्यार्थी</th>${L.map(l => `<th class="trp-v">${esc(l)}</th>`).join('')}<th class="trp-v">सरासरी</th><th class="trp-v">आठवडा ▲▼</th></tr>` +
      rows.map(({ s, m, a }) => { const t = trendOf(s.code); return `<tr><td class="trp-n" data-st="${esc(s.code)}">${esc(s.name)}</td>${L.map(l => { const v = pct(m[sub + '|' + l]); return `<td class="trp-c trp-${colC(v)}">${v ?? '–'}</td>`; }).join('')}<td class="trp-c trp-${colC(a)}">${a ?? '–'}</td><td class="trp-c">${t ? `<span class="${t > 0 ? 'trp-up' : 'trp-down'}">${t > 0 ? '▲' : '▼'}${Math.abs(t)}</span>` : '–'}</td></tr>`; }).join('') +
      `</table></div><div class="trp-legend"><span><i class="trp-g"></i>70%+</span><span><i class="trp-m"></i>50–69%</span><span><i class="trp-b"></i>50% खाली</span><span><i class="trp-e"></i>उत्तरं नाहीत</span><span>· मागच्या ${LESSON_WEEKS} आठवड्यांवरून · नावावर tap → मुलाचा अहवाल</span></div>`;
  }

  function openStudent(code) {
    const s = find(R[idx], code); if (!s) return;
    const L = Object.entries(lessonsOf(code)).map(([k, v]) => [k, pct(v), v[1]]).filter(x => x[1] != null && x[2] >= 2).sort((a, b) => a[1] - b[1]);
    const weak = L.filter(x => x[1] < 70).slice(0, 3), strong = L.filter(x => x[1] >= 70).slice(-3).reverse();
    const types = Object.entries(sumOver(code, 'types')).map(([k, v]) => [k.split('|')[2], pct(v), v[1]]).filter(x => x[2] >= 2 && x[1] < 60).sort((a, b) => a[1] - b[1]).slice(0, 2);
    const mk = Object.entries(mistakesOf(code)).filter(([k, n]) => n >= 2 && KINDS[k]).sort((a, b) => b[1] - a[1]).slice(0, 2);
    const g = groupOf(code), d3 = drop3(code);
    const sugg = d3 ? '📉 सलग गुण घसरत आहेत — पालकांशी बोला.' : !s.tests ? '😴 या आठवड्यात test नाही — आठवण पाठवा.' : trendOf(code) >= 5 ? '🌟 छान सुधारणा — कौतुक करा.' : weak.length ? `📝 "${weak[0][0].split('|')[1]}" चा 10 प्रश्नांचा सराव द्या.` : '✅ चांगलं चाललंय — कठीण प्रश्न द्या.';
    const ov = document.createElement('div'); ov.className = 'trp-modal'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = `<div class="trp-sheet"><div class="trp-row trp-sb"><div><b class="trp-h1">${esc(s.name)}</b><div class="trp-dim">${esc((s.batches || []).join(', '))} · या आठवड्यात ${s.tests} tests</div></div><button type="button" class="td-send-notif-btn" data-close>✖</button></div>
      <p class="trp-dim" style="margin:8px 0 0">आठवड्यानुसार गुण</p>${trendSvg(R.map(w => wpct(find(w, code))), idx)}
      <div class="trp-tip trp-${d3 ? 'b' : 'm'}"><span>💡</span><p>${esc(sugg)}</p></div>
      <div class="trp-chips" style="margin:6px 0">${g ? `<span class="trp-chip">${GRP[g][0]}</span>` : ''}<span class="trp-chip">🔥 या आठवड्यात ${s.days}/7 दिवस अभ्यास</span></div>
      ${mk.length ? `<h3>🧠 नेमकी चूक</h3>${mk.map(([k, n]) => `<div class="trp-box"><b>${KINDS[k][0]}</b> — ${n} वेळा<br><span class="trp-dim">💡 ${KINDS[k][1]}</span></div>`).join('')}` : ''}
      <h3>🔴 कमकुवत</h3>${weak.map(([k, p]) => `<div class="trp-lesson"><span>${esc(k.split('|')[1])} <small class="trp-dim">${esc(k.split('|')[0])}</small></span><div class="trp-bar"><i style="width:${p}%;background:${colH(p)}"></i></div><span class="trp-pct" style="color:${colH(p)}">${p}%</span></div>`).join('') || '<p class="trp-dim">70% खाली कोणताही धडा नाही 👍</p>'}
      ${types.length ? `<p class="trp-dim">सर्वात जास्त चुकणारे प्रकार: ${types.map(t => `"${esc(t[0])}" (${t[1]}%)`).join(', ')}</p>` : ''}
      <h3>🟢 पक्के (70%+)</h3>${strong.map(([k, p]) => `<div class="trp-lesson"><span>${esc(k.split('|')[1])}</span><div class="trp-bar"><i style="width:${p}%;background:${colH(p)}"></i></div><span class="trp-pct" style="color:${colH(p)}">${p}%</span></div>`).join('') || '<p class="trp-dim">अजून कोणताही धडा 70% वर नाही.</p>'}
      <div class="trp-row" style="margin-top:12px"><button type="button" class="td-send-notif-btn" data-remind="${esc(code)}">🔔 पालकांना आठवण</button><button type="button" class="td-send-notif-btn" data-card="week">📊 आठवड्याचे पत्रक</button><button type="button" class="td-send-notif-btn" data-card="month">🗓️ महिन्याचे पत्रक</button></div></div>`;
    document.body.appendChild(ov);
    const close = () => ov.remove();
    ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-close]')) close(); const r = e.target.closest('[data-remind]'); if (r) remind([r.dataset.remind], r); const c = e.target.closest('[data-card]'); if (c) cardsPdf(c.dataset.card, [code], c); });
  }

  async function remind(codes, btn) {
    if (!codes.length) return;
    if (btn) btn.disabled = true;
    let ok = 0;
    for (const code of codes) {
      const s = find(R[idx], code);
      try { await API.sendTeacherNotification({ type: 'individual', student_code: code, title: '📚 अभ्यासाची आठवण', body: `${s?.name || 'तुमच्या पाल्याने'} या आठवड्यात अजून test दिली नाही. रोज 15 मिनिटं NKs EduOrbit वर सराव करायला सांगा 🙏` }); ok++; } catch { /* next one */ }
    }
    APP.toast(ok ? `🔔 ${ok} पालकांना आठवण गेली` : 'आठवण गेली नाही', ok ? 'success' : 'error');
    if (btn) btn.disabled = false;
  }

  function bind(pane) {
    pane.querySelector('#trp-cls')?.addEventListener('change', e => { cls = e.target.value; openK = ''; render(); });
    pane.querySelector('#trp-prev')?.addEventListener('click', () => { if (idx) { idx--; render(); } });
    pane.querySelector('#trp-next')?.addEventListener('click', () => { if (idx < R.length - 1) { idx++; render(); } });
    pane.querySelector('#trp-sort')?.addEventListener('change', e => { sort = e.target.value; render(); });
    pane.querySelector('#trp-weak')?.addEventListener('change', e => { onlyWeak = e.target.checked; render(); });
    pane.querySelector('#trp-pdf')?.addEventListener('click', e => pdf(e.currentTarget));
    pane.querySelector('#trp-cards')?.addEventListener('click', e => cardsPdf('week', people().map(s => s.code), e.currentTarget));
    pane.querySelector('#trp-mcards')?.addEventListener('click', e => cardsPdf('month', people().map(s => s.code), e.currentTarget));
    pane.querySelector('#trp-remind')?.addEventListener('click', e => remind(people().filter(s => !s.tests).map(s => s.code), e.currentTarget));
    pane.querySelectorAll('[data-sub]').forEach(b => b.addEventListener('click', () => { sub = b.dataset.sub; openK = ''; render(); }));
    pane.querySelectorAll('.trp-lesson[data-k]').forEach(b => b.addEventListener('click', () => { openK = openK === b.dataset.k ? '' : b.dataset.k; render(); }));
    pane.querySelectorAll('[data-mk]').forEach(b => b.addEventListener('click', () => { const x = pane.querySelector('#trp-mk' + b.dataset.mk); if (x) x.hidden = !x.hidden; }));
    pane.querySelectorAll('[data-st]').forEach(b => b.addEventListener('click', () => openStudent(b.dataset.st)));
  }

  // 📊 progress cards (reportEngine.js) — one A4 page a student, made on the teacher's phone (owner 2026-12-04).
  // week = the week shown; month = the weeks of that week's month. Each card in the child's medium.
  async function cardsPdf(kind, codes, btn) {
    if (!codes.length || !window.REPORT_ENGINE) return;
    const old = btn?.textContent; if (btn) { btn.disabled = true; btn.textContent = '⏳ …'; }
    try {
      const w = R[idx], mon = String(w.week || '').slice(0, 7);
      const weeks = kind === 'month' ? R.filter(x => String(x.week || '').slice(0, 7) === mon) : [w];
      const tp = await API.getTeacherProfile?.().catch(() => null);
      const M = ['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'], ME = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
      const cards = [];
      for (const code of codes) {
        const s = find(w, code) || weeks.map(x => find(x, code)).find(Boolean);
        const L = /english/i.test((s?.batches || []).join(' ')) && !/semi|सेमी/i.test((s?.batches || []).join(' ')) ? 'en' : 'mr';
        const lbl = kind === 'month' ? `${(L === 'en' ? ME : M)[+mon.slice(5, 7) - 1]} ${mon.slice(0, 4)}` : wLabel(w);
        const r = REPORT_ENGINE.fromSummary(weeks, code, { kind, label: lbl, L, teacher: tp?.name || '', school: tp?.institute_name || tp?.school_name || '' });
        if (r) cards.push(REPORT_ENGINE.html(r.d, r.who));
      }
      if (!cards.length) return APP.toast('या कालावधीत पत्रक नाही', 'info');
      await REPORT_ENGINE.pdf(cards, `progress-cards_${kind}_${kind === 'month' ? mon : w.week}.pdf`);
    } catch (err) { APP.toast(err?.message || 'PDF झाली नाही', 'error'); }
    finally { if (btn) { btn.disabled = false; btn.textContent = old; } }
  }

  // 📄 small PDF: the same report, plain (no buttons), pictured page by page, JPEG — a few hundred KB
  async function pdf(btn) {
    const src = document.querySelector('#td-report-content .trp'); if (!src) return;
    if (btn) { btn.disabled = true; btn.textContent = '⏳ PDF…'; }
    try {
      await PAPER_PDF_LIBS();
      const { jsPDF } = window.jspdf;
      const box = document.createElement('div');
      box.className = 'trp trp-print';
      box.style.cssText = 'position:fixed;left:-99999px;top:0;width:760px;background:#fff;color:#111;padding:16px';
      box.innerHTML = src.innerHTML;
      box.querySelectorAll('button, select, input, .trp-drill, .trp-box[hidden]').forEach(e => e.remove());
      box.querySelectorAll('[hidden]').forEach(e => e.remove());
      document.body.appendChild(box);
      try { await document.fonts.ready; } catch { /* old WebView */ }
      const parts = [...box.querySelectorAll(':scope > .trp-top, :scope > .trp-kpis, :scope > section')];
      const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4', compress: true });
      const PW = doc.internal.pageSize.getWidth(), PH = doc.internal.pageSize.getHeight(), M = 10, CW = PW - 2 * M;
      let y = M;
      for (const el of parts) {
        const c = await window.html2canvas(el, { scale: 1.6, backgroundColor: '#ffffff', useCORS: true });
        const h = c.height * CW / c.width;
        if (y + h > PH - M && y > M) { doc.addPage(); y = M; }
        if (h > PH - 2 * M) {   // a very tall part (big class table): split it across pages
          const per = Math.floor(c.width * (PH - 2 * M) / CW);
          for (let top = 0; top < c.height; top += per) {
            const slice = document.createElement('canvas'); slice.width = c.width; slice.height = Math.min(per, c.height - top);
            slice.getContext('2d').drawImage(c, 0, top, c.width, slice.height, 0, 0, c.width, slice.height);
            if (top) { doc.addPage(); y = M; }
            const sh = slice.height * CW / c.width;
            doc.addImage(slice.toDataURL('image/jpeg', 0.72), 'JPEG', M, y, CW, sh); y += sh + 3;
          }
        } else { doc.addImage(c.toDataURL('image/jpeg', 0.72), 'JPEG', M, y, CW, h); y += h + 3; }
      }
      box.remove();
      const blob = doc.output('blob'), w = R[idx];
      await FILE_EXPORT.saveAndShare(blob, `class-report_${(cls || 'all').replace(/[^\wऀ-ॿ]+/g, '-')}_${w.week}.pdf`);
    } catch (err) { APP.toast(err?.message || 'PDF झाली नाही', 'error'); }
    finally { if (btn) { btn.disabled = false; btn.textContent = '📄 PDF'; } }
  }
  // jsPDF + html2canvas, loaded only when a PDF is asked for (same files core/paperPdf.js uses)
  function PAPER_PDF_LIBS() {
    const load = (src, ok) => ok() ? Promise.resolve() : new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('PDF साधन आलं नाही (internet?)')); document.head.appendChild(s); });
    return load('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', () => window.jspdf?.jsPDF)
      .then(() => load('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js', () => window.html2canvas));
  }

  return { load, render };
})();
window.TEACHER_REPORT = TEACHER_REPORT;
