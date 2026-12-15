/* ════════════════════════════════════════
   reportEngine.js — 📊 प्रगती पत्रक / Progress card (owner 2026-12-04)
   One engine for the weekly and the monthly card, in the child's medium (मराठी / English), used by:
     • the student app — from the tests on the phone (no server call)      → REPORT_ENGINE.forStudent(kind)
     • the teacher app — from the stored weekly class reports              → REPORT_ENGINE.fromSummary(...)
   It gives the card (HTML, dark navy), a WhatsApp Status picture (1080 × 1920) and an A4 PDF — all made on the phone.
   Grades: A ≥ 75 % · B ≥ 60 % · C ≥ 45 % · D below.
════════════════════════════════════════ */
const REPORT_ENGINE = (() => {
  const NAVY = '#0f2347', SOFT = '#e9eef7', LINE = '#cdd7e6';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const SUB_EN = { 'गणित': 'Maths', 'बुद्धिमत्ता': 'Intelligence', 'मराठी': 'Marathi', 'English': 'English', 'इंग्रजी': 'English', 'Mixed': 'Papers' };
  const MON = { mr: ['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
  const DAYS = { mr: ['सो', 'मं', 'बु', 'गु', 'शु', 'श', 'र'], en: ['M', 'T', 'W', 'T', 'F', 'S', 'S'] };
  const ymd = d => { d = new Date(d); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const pc = (a, b) => (b > 0 ? Math.round(a * 100 / b) : null);
  const grade = p => (p == null ? '–' : p >= 75 ? 'A' : p >= 60 ? 'B' : p >= 45 ? 'C' : 'D');

  // the period: this week (Monday → Sunday) or this month, or the one before (back = 1)
  function period(kind, back = 0, now = new Date()) {
    if (kind === 'month') { const a = new Date(now.getFullYear(), now.getMonth() - back, 1), b = new Date(now.getFullYear(), now.getMonth() - back + 1, 1); return { from: a, to: b }; }
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate()); const dow = (d.getDay() + 6) % 7;
    const a = new Date(d.getTime() - (dow + 7 * back) * 864e5); return { from: a, to: new Date(a.getTime() + 7 * 864e5) };
  }
  const label = (kind, p, L) => {
    const f = p.from, t = new Date(p.to.getTime() - 864e5), M = MON[L];
    return kind === 'month' ? `${M[f.getMonth()]} ${f.getFullYear()}` : `${f.getDate()} ${M[f.getMonth()].slice(0, L === 'en' ? 3 : 20)} – ${t.getDate()} ${M[t.getMonth()].slice(0, L === 'en' ? 3 : 20)} ${t.getFullYear()}`;
  };

  // ── the card's numbers from test rows: { day, subject, lesson, no, kind, marks, max, sec, n, own, kinds: {key:[ok,of]} } ──
  function compute(rows, prevRows, { kind, p, L, maha = [], lessonsTotal = 0, kindLabel = k => k, classTop = null }) {
    const T = (mr, en) => (L === 'en' ? en : mr), sn = s => (L === 'en' ? SUB_EN[s] || s : s === 'English' ? 'इंग्रजी' : s);
    const sum = (a, f) => a.reduce((s, x) => s + (f(x) || 0), 0);
    const avg = pc(sum(rows, r => r.marks), sum(rows, r => r.max)), prev = pc(sum(prevRows, r => r.marks), sum(prevRows, r => r.max));
    const days = new Set(rows.map(r => r.day));
    // by subject (the lesson tests and kind practice; the mixed papers count in the average only)
    const bs = {}; for (const r of rows) if (r.subject && r.subject !== 'Mixed') { const x = (bs[r.subject] = bs[r.subject] || [0, 0, 0, 0]); x[0] += r.marks; x[1] += r.max; x[2]++; if (r.own) x[3]++; }
    const bySubject = Object.entries(bs).map(([s, x]) => ({ s, name: sn(s), pct: pc(x[0], x[1]), n: x[2], own: x[3] })).sort((a, b) => b.pct - a.pct);
    // lessons done: Test 4 passed (60 %+)
    const done = [...new Set(rows.filter(r => r.no === 4 && r.max && r.marks / r.max >= 0.6).map(r => r.lesson))];
    // question kinds per lesson (owner 2026-12-15: the child hears which lesson and which small point went wrong, not only
    // the subject): strong (80 %+, 5+ questions) and weak (2+ wrong, or most of them wrong)
    const ks = {}; for (const r of rows) for (const [k, [ok, of]] of Object.entries(r.kinds || {})) { const key = (r.lesson || '') + '|' + k; const x = (ks[key] = ks[key] || { k, ok: 0, of: 0, sub: r.subject, les: r.title || r.lesson || '' }); x.ok += ok; x.of += of; }
    const kl = Object.values(ks).map(x => ({ k: x.k, name: kindLabel(x.sub, x.k), les: x.les, sub: sn(x.sub), acc: pc(x.ok, x.of), wrong: x.of - x.ok, of: x.of }));
    const weak = kl.filter(x => (x.wrong >= 2 && x.acc < 75) || (x.wrong >= 1 && x.acc < 50)).sort((a, b) => a.acc - b.acc || b.wrong - a.wrong).slice(0, 8);
    // the same, lesson by lesson (the worst lessons first)
    const wl = {}; for (const x of weak) (wl[x.les] = wl[x.les] || { les: x.les, sub: x.sub, wrong: 0, items: [] }).items.push(x);
    const weakLessons = Object.values(wl).map(l => ({ ...l, wrong: l.items.reduce((a, x) => a + x.wrong, 0) })).sort((a, b) => Math.min(...a.items.map(x => x.acc)) - Math.min(...b.items.map(x => x.acc))).slice(0, 4);
    const strong = kl.filter(x => x.of >= 5 && x.acc >= 80).sort((a, b) => b.acc - a.acc).slice(0, 2);
    // the favourite subject: most tests taken by choice (new tests, kind practice); else the most tests
    const fav = [...bySubject].sort((a, b) => b.own - a.own || b.n - a.n)[0] || null;
    const qs = sum(rows, r => r.n), secs = sum(rows, r => r.sec), speed = qs && secs ? Math.round(secs / qs) : null;
    // the best improvement in one lesson: its first test → its best later test
    let imp = null; const byL = {};
    for (const r of [...rows].sort((a, b) => a.at - b.at)) if (r.lesson && r.max) (byL[r.lesson] = byL[r.lesson] || []).push(Math.round(r.marks * 100 / r.max));
    for (const [les, v] of Object.entries(byL)) if (v.length >= 2) { const d = Math.max(...v.slice(1)) - v[0]; if (d >= 10 && (!imp || d > imp.d)) imp = { les, a: v[0], b: Math.max(...v.slice(1)), d }; }
    // the days of the week studied; the streak
    const wk = []; if (kind === 'week') for (let i = 0; i < 7; i++) wk.push(days.has(ymd(p.from.getTime() + i * 864e5)));
    let streak = 0; for (let d = new Date(); days.has(ymd(d)) || (streak === 0 && days.has(ymd(d.getTime() - 864e5))); d = new Date(d.getTime() - 864e5)) { if (days.has(ymd(d))) streak++; else if (streak) break; }
    // weekly trend inside a month
    const trend = []; if (kind === 'month') for (let a = new Date(p.from); a < p.to; a = new Date(a.getTime() + 7 * 864e5)) { const b = new Date(Math.min(a.getTime() + 7 * 864e5, p.to.getTime())), w = rows.filter(r => r.at >= a.getTime() && r.at < b.getTime()); trend.push(pc(sum(w, r => r.marks), sum(w, r => r.max))); }
    // badges
    const badges = [];
    if (streak >= 3) badges.push(T(`🔥 ${streak} दिवस सलग`, `🔥 ${streak} days in a row`));
    if (bySubject[0]?.pct >= 80 && bySubject[0].n >= 3) badges.push(T(`⭐ ${bySubject[0].name} स्टार`, `⭐ ${bySubject[0].name} star`));
    if (avg != null && prev != null && avg - prev >= 8) badges.push(T('🚀 मोठी सुधारणा', '🚀 Big improvement'));
    if (done.length >= 3) badges.push(T(`📚 ${done.length} धडे पूर्ण`, `📚 ${done.length} lessons done`));
    // the teacher's words, home tips, next goal (made from the numbers)
    const best = bySubject[0], worst = bySubject.length > 1 ? bySubject[bySubject.length - 1] : null;
    const remark = !rows.length ? T('या कालावधीत एकही test नाही. रोज 10 मिनिटे पुरेत.', 'No tests in this period. 10 minutes a day is enough.')
      : [best ? T(`${best.name} मध्ये छान (${best.pct}%).`, `Good in ${best.name} (${best.pct}%).`) : '', avg != null && prev != null && avg !== prev ? T(`मागच्यापेक्षा ${avg > prev ? '+' : ''}${avg - prev}%.`, `${avg > prev ? '+' : ''}${avg - prev}% on last ${kind === 'month' ? 'month' : 'week'}.`) : '', worst && worst.pct < 70 ? T(`${worst.name} मध्ये रोज एक test दे.`, `One ${worst.name} test a day.`) : ''].filter(Boolean).join(' ');
    const tips = [weakLessons[0] ? T(`रोज 10 मिनिटे "${weakLessons[0].les}" (${weakLessons[0].sub}) धड्याचा सराव घ्या.`, `10 minutes a day on "${weakLessons[0].les}" (${weakLessons[0].sub}).`) : worst && worst.pct < 70 ? T(`रोज 10 मिनिटे ${worst.name} चा सराव घ्या.`, `10 minutes of ${worst.name} a day.`) : T('रोज एक test, ठराविक वेळी.', 'One test a day, at a fixed time.'),
      weak[0] ? T(`"${weak[0].les}" धड्यातला "${weak[0].name}" हा प्रकार Notes पाहून पुन्हा सराव करा.`, `In "${weak[0].les}", read the notes on "${weak[0].name}" and practise it again.`) : T('एक उकल मुलाला तुम्हाला समजावून सांगू द्या.', 'Ask your child to explain one solution to you.')];
    const goal = T(`${worst ? `${worst.name} ${Math.min(90, Math.max(60, (worst.pct || 0) + 10))}%, ` : ''}${Math.max(3, done.length + 1)} धडे पूर्ण.`, `${worst ? `${worst.name} ${Math.min(90, Math.max(60, (worst.pct || 0) + 10))}%, ` : ''}${Math.max(3, done.length + 1)} lessons done.`);
    const lastMaha = maha[0] || null;
    return { kind, L, label: label(kind, p, L), tests: rows.length, days: days.size, period: kind === 'week' ? 7 : Math.round((p.to - p.from) / 864e5), avg, prev, grade: grade(avg), bySubject, done, lessonsTotal, weak, strong, fav, speed, imp, wk, streak, trend, badges, remark, tips, goal, weakLessons, maha, rank: lastMaha?.rank || null, classTop };
  }

  // ── the card (HTML) ──
  let _css = false;
  function css() {
    if (_css || typeof document === 'undefined') return; _css = true;
    const st = document.createElement('style'); st.textContent = `
      .rpt{background:#fff;color:#1c2430;border:1px solid ${LINE};border-radius:16px;overflow:hidden;font-family:'Mukta','Baloo 2',system-ui,sans-serif;max-width:560px;margin:0 auto}
      .rpt-h{background:${NAVY};color:#fff;padding:12px 14px}.rpt-b{display:flex;align-items:center;gap:8px;padding-bottom:8px;margin-bottom:8px;border-bottom:1px solid rgba(255,255,255,.22)}
      .rpt-b img{width:34px;height:34px;border-radius:9px;background:#fff}.rpt-b b{display:block;line-height:1.1}.rpt-b small{font-size:.72rem;opacity:.85}.rpt-k{margin-left:auto;text-align:right;font-size:.74rem;letter-spacing:.04em;opacity:.9}
      .rpt-n{font-size:1.2rem;font-weight:800;line-height:1.2}.rpt-h small{display:block;opacity:.9}
      .rpt-sc{background:${SOFT};color:${NAVY};padding:8px 14px;font-weight:600;font-size:.9rem;border-bottom:1px solid ${LINE}}
      .rpt-c{padding:12px 14px;display:grid;gap:12px}.rpt-st{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.rpt-st div{background:${SOFT};border-radius:10px;padding:7px 4px;text-align:center}
      .rpt-st b{display:block;font-size:1.15rem;color:${NAVY}}.rpt-st small{font-size:.72rem;color:#5d6877}.rpt-s{font-size:.75rem;font-weight:700;color:#5d6877;letter-spacing:.04em;margin-bottom:4px}
      .rpt-bar{display:grid;grid-template-columns:7em 1fr 3em;gap:8px;align-items:center;font-size:.88rem;margin:3px 0}.rpt-tr{height:9px;background:${LINE};border-radius:9px;overflow:hidden}.rpt-tr i{display:block;height:100%;border-radius:9px}
      .rpt-pc{text-align:right;font-weight:700}.rpt-g4{display:grid;grid-template-columns:1fr 1fr;gap:6px}.rpt-g4 div{border:1px solid ${LINE};border-radius:10px;padding:6px 8px}.rpt-g4 b{display:block;font-size:.86rem}.rpt-g4 small{font-size:.78rem;color:#5d6877}
      .rpt-dy{display:flex;gap:5px}.rpt-dy span{flex:1;text-align:center;border-radius:7px;padding:5px 0;font-size:.76rem;font-weight:700;background:${LINE};color:#5d6877}.rpt-dy span.on{background:${NAVY};color:#fff}
      .rpt-bd{display:flex;flex-wrap:wrap;gap:6px}.rpt-bd span{border:1px solid ${LINE};border-radius:99px;padding:2px 9px;font-size:.8rem;font-weight:600;color:${NAVY}}
      .rpt-wl{margin:4px 0 8px}.rpt-wl small{color:#5d6877}.rpt-wl .rpt-bd{margin-top:4px}.rpt-nt{background:${SOFT};border-radius:10px;padding:8px 10px;font-size:.88rem}.rpt-gr{display:flex;gap:10px;align-items:center}.rpt-gr b{font-size:2.2rem;color:${NAVY};line-height:1}
      .rpt-t{width:100%;border-collapse:collapse;font-size:.84rem}.rpt-t td,.rpt-t th{padding:4px;border-bottom:1px solid ${LINE};text-align:left}.rpt-t th{color:#5d6877;font-size:.74rem}
      .rpt-f{font-size:.74rem;color:#5d6877;border-top:1px dashed ${LINE};padding-top:6px;display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap}`;
    document.head.appendChild(st);
  }
  const col = p => (p >= 75 ? '#4f7f6e' : p >= 55 ? '#9a7b45' : '#9b5c5c');
  function html(d, who) {
    css();
    const T = (mr, en) => (d.L === 'en' ? en : mr), logo = who.logo || '../icons/icon-72.png';
    const head = `<div class="rpt-h"><div class="rpt-b"><img src="${esc(logo)}" alt=""><span><b>NKs EduOrbit</b><small>nkseduorbit.in</small></span><span class="rpt-k">${d.kind === 'month' ? T('मासिक प्रगती पत्रक', 'MONTHLY PROGRESS CARD') : T('साप्ताहिक प्रगती पत्रक', 'WEEKLY PROGRESS CARD')}</span></div>
      <div class="rpt-n">${esc(who.name)} · ${esc(who.cls || '')}</div><small>${esc(d.label)}</small></div>
      ${who.school || who.teacher ? `<div class="rpt-sc">${who.school ? `🏫 ${esc(who.school)}` : ''}${who.school && who.teacher ? ' · ' : ''}${who.teacher ? `👩‍🏫 ${esc(who.teacher)}` : ''}</div>` : ''}`;
    const stats = `<div class="rpt-st"><div><b>${d.tests}</b><small>tests</small></div><div><b>${d.days}/${d.period}</b><small>${T('दिवस अभ्यास', 'days studied')}</small></div><div><b>${d.avg ?? '–'}${d.avg != null ? '%' : ''}</b><small>${T('सरासरी', 'average')}</small></div><div><b>${d.kind === 'month' ? `${d.done.length}${d.lessonsTotal ? '/' + d.lessonsTotal : ''}` : (d.rank ? '#' + d.rank : '–')}</b><small>${d.kind === 'month' ? T('धडे पूर्ण', 'lessons done') : T('महा-Test rank', 'महा-Test rank')}</small></div></div>`;
    const subs = d.bySubject.length ? `<div><div class="rpt-s">${T('विषयानुसार', 'BY SUBJECT')}</div>${d.bySubject.map(s => `<div class="rpt-bar"><span>${esc(s.name)}</span><div class="rpt-tr"><i style="width:${s.pct}%;background:${col(s.pct)}"></i></div><span class="rpt-pc">${s.pct}%</span></div>`).join('')}</div>` : '';
    const likes = `<div><div class="rpt-s">🎯 ${T('आवड आणि बलस्थान', 'INTERESTS AND STRENGTHS')}</div><div class="rpt-g4">
      ${d.fav ? `<div><b>❤️ ${T('आवडीचा विषय', 'Favourite subject')}</b><small>${esc(d.fav.name)} — ${d.fav.own ? T(`${d.fav.n} पैकी ${d.fav.own} tests स्वतःहून`, `${d.fav.own} of ${d.fav.n} tests by choice`) : T(`${d.fav.n} tests`, `${d.fav.n} tests`)}</small></div>` : ''}
      ${d.strong.length ? `<div><b>💪 ${T('बलस्थान', 'Strength')}</b><small>${d.strong.map(x => esc(x.name)).join(' · ')}</small></div>` : ''}
      ${d.speed ? `<div><b>⚡ ${T('वेग', 'Speed')}</b><small>${T(`प्रश्नाला ${d.speed} से.`, `${d.speed} s a question`)}</small></div>` : ''}
      ${d.imp ? `<div><b>📈 ${T('सुधारणा', 'Improvement')}</b><small>${esc(d.imp.les)}: ${d.imp.a}% → ${d.imp.b}%</small></div>` : ''}</div></div>`;
    const week = d.kind === 'week' ? `<div><div class="rpt-s">${T('सातत्य', 'CONSISTENCY')}</div><div class="rpt-dy">${d.wk.map((on, i) => `<span class="${on ? 'on' : ''}">${DAYS[d.L][i]}</span>`).join('')}</div></div>` : '';
    const weakH = d.weakLessons?.length ? `<div><div class="rpt-s">⚠️ ${T('धडानिहाय कमकुवत मुद्दे', 'WEAK POINTS, LESSON BY LESSON')}</div>${d.weakLessons.map(l => `<div class="rpt-wl"><b>📘 ${esc(l.les)}</b> <small>${esc(l.sub || '')}</small><div class="rpt-bd">${l.items.map(x => `<span>${esc(x.name)} · ${T(`${x.of} पैकी ${x.wrong} चुकले`, `${x.wrong} of ${x.of} wrong`)}</span>`).join('')}</div></div>`).join('')}</div>` : d.weak.length ? `<div><div class="rpt-s">⚠️ ${T('सुधारायचे', 'TO IMPROVE')}</div><div class="rpt-bd">${d.weak.map(x => `<span>${esc(x.name)} · ${x.wrong}/${x.of}</span>`).join('')}</div></div>` : '';
    const month = d.kind === 'month' ? `<div class="rpt-gr"><b>${d.grade}</b><div><b>${T('एकूण श्रेणी', 'Overall grade')}</b><br><small>${T('सरासरी', 'Average')} ${d.avg ?? '–'}%${d.classTop ? ` · ${T('वर्गात', 'in class')} Top ${d.classTop}%` : ''}</small></div></div>
      ${d.trend.length ? `<div><div class="rpt-s">${T('आठवड्यानुसार सरासरी', 'AVERAGE BY WEEK')}</div><div class="rpt-dy">${d.trend.map((t, i) => `<span class="${t != null ? 'on' : ''}">${T('आ.', 'W')}${i + 1} · ${t ?? '–'}${t != null ? '%' : ''}</span>`).join('')}</div></div>` : ''}
      ${d.maha.length ? `<div><div class="rpt-s">🏆 महा-Test</div><table class="rpt-t"><tr><th>${T('दिनांक', 'Date')}</th><th>${T('गुण', 'Marks')}</th><th>Rank</th></tr>${d.maha.map(m => `<tr><td>${esc(m.date)}</td><td>${m.score ?? '–'}/${m.total || '–'}</td><td>${m.rank ? '#' + m.rank + (m.of ? ' / ' + m.of : '') : '–'}</td></tr>`).join('')}</table></div>` : ''}` : '';
    const badges = d.badges.length ? `<div class="rpt-bd">${d.badges.map(b => `<span>${esc(b)}</span>`).join('')}</div>` : '';
    const notes = `<div class="rpt-nt">👩‍🏫 <b>${T('शिक्षकाची नोंद', "Teacher's note")}:</b> ${esc(d.remark)}</div>
      <div class="rpt-nt">🏠 <b>${T('घरी काय करावे', 'At home')}:</b> ${d.tips.map(esc).join(' ')}<br>🎯 <b>${T('पुढचे ध्येय', 'Next goal')}:</b> ${esc(d.goal)}</div>`;
    const foot = `<div class="rpt-f"><span>${d.prev != null && d.avg != null ? T(`मागच्या ${d.kind === 'month' ? 'महिन्यात' : 'आठवड्यात'} ${d.prev}% → ${d.avg}%`, `Last ${d.kind === 'month' ? 'month' : 'week'} ${d.prev}% → ${d.avg}%`) : ''}</span><span>NKs EduOrbit · ${T('मदत', 'Help')} 8390484545</span></div>`;
    return `<div class="rpt">${head}<div class="rpt-c">${month}${stats}${subs}${likes}${week}${badges}${weakH}${notes}${foot}</div></div>`;
  }

  // ── 📱 the WhatsApp Status picture (1080 × 1920), drawn on the phone ──
  async function statusPng(d, who) {
    const T = (mr, en) => (d.L === 'en' ? en : mr), W = 1080, H = 1920, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const c = cv.getContext('2d'), F = (w, s) => `${w} ${s}px 'Baloo 2', 'Mukta', sans-serif`;
    try { await document.fonts?.ready; } catch { /* old WebView */ }
    c.fillStyle = '#f7f8fa'; c.fillRect(0, 0, W, H); c.fillStyle = NAVY; c.fillRect(0, 0, W, 700);
    const logo = await new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = who.logo || '../icons/icon-72.png'; });
    if (logo) { c.fillStyle = '#fff'; c.beginPath(); c.roundRect?.(70, 80, 120, 120, 28); c.fill(); c.drawImage(logo, 80, 90, 100, 100); }
    c.fillStyle = '#fff'; c.font = F(800, 58); c.fillText('NKs EduOrbit', 220, 140); c.font = F(600, 36); c.globalAlpha = .85; c.fillText(d.kind === 'month' ? T('मासिक प्रगती पत्रक', 'Monthly progress card') : T('साप्ताहिक प्रगती पत्रक', 'Weekly progress card'), 220, 195); c.globalAlpha = 1;
    c.font = F(800, 92); c.fillText(String(who.name).slice(0, 18), 70, 360); c.font = F(600, 40); c.fillText(String(who.cls || '').slice(0, 40), 70, 420); c.globalAlpha = .85; c.fillText(String(d.label).slice(0, 44), 70, 470); c.globalAlpha = 1;
    if (who.school || who.teacher) { c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(70, 510, W - 140, 150); c.fillStyle = '#fff'; c.font = F(600, 38); if (who.school) c.fillText(('🏫 ' + who.school).slice(0, 40), 100, 570); if (who.teacher) c.fillText(('👩‍🏫 ' + who.teacher).slice(0, 40), 100, 630); }
    c.textAlign = 'center'; c.fillStyle = NAVY; c.font = F(800, 220); c.fillText(d.avg != null ? d.avg + '%' : '–', W / 2, 1000);
    c.font = F(600, 44); c.fillStyle = '#5d6877'; c.fillText(d.prev != null && d.avg != null ? T(`सरासरी · मागच्यापेक्षा ${d.avg >= d.prev ? '+' : ''}${d.avg - d.prev}%`, `average · ${d.avg >= d.prev ? '+' : ''}${d.avg - d.prev}% on last`) : T('सरासरी', 'average'), W / 2, 1075);
    const box = [[d.tests, 'tests'], [`${d.days}/${d.period}`, T('दिवस', 'days')], [d.kind === 'month' ? d.grade : (d.rank ? '#' + d.rank : '–'), d.kind === 'month' ? T('श्रेणी', 'grade') : 'महा-Test']];
    box.forEach(([v, l], i) => { const x = 70 + i * 320; c.fillStyle = SOFT; c.fillRect(x, 1160, 300, 220); c.fillStyle = NAVY; c.font = F(800, 90); c.fillText(String(v), x + 150, 1280); c.font = F(600, 38); c.fillStyle = '#5d6877'; c.fillText(l, x + 150, 1345); });
    c.font = F(700, 40); c.fillStyle = NAVY; (d.badges.slice(0, 3)).forEach((b, i) => c.fillText(b, W / 2, 1480 + i * 70));
    c.font = F(600, 36); c.fillStyle = '#5d6877'; c.fillText(T('nkseduorbit.in · तुमच्या मुलालाही तयार करा 🎯', 'nkseduorbit.in · get your child ready too 🎯'), W / 2, 1840);
    return new Promise(r => cv.toBlob(b => r(b), 'image/png'));
  }

  // ── 📄 A4 PDF: one card a page (jsPDF + html2canvas, loaded only when asked) ──
  function libs() {
    const load = (src, ok) => ok() ? Promise.resolve() : new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('PDF साधन आलं नाही (internet?)')); document.head.appendChild(s); });
    return load('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', () => window.jspdf?.jsPDF)
      .then(() => load('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js', () => window.html2canvas));
  }
  async function pdf(cards, filename) {
    await libs();
    const { jsPDF } = window.jspdf, doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4', compress: true });
    const PW = doc.internal.pageSize.getWidth(), PH = doc.internal.pageSize.getHeight(), M = 10;
    const box = document.createElement('div'); box.style.cssText = 'position:fixed;left:-99999px;top:0;width:620px;background:#fff'; document.body.appendChild(box);
    try {
      for (let i = 0; i < cards.length; i++) {
        box.innerHTML = cards[i]; try { await document.fonts?.ready; } catch { /* old WebView */ }
        const cvs = await window.html2canvas(box.firstElementChild, { scale: 1.6, backgroundColor: '#ffffff', useCORS: true });
        const w = PW - 2 * M, h = Math.min(PH - 2 * M, cvs.height * w / cvs.width);
        if (i) doc.addPage();
        doc.addImage(cvs.toDataURL('image/jpeg', 0.8), 'JPEG', M, M, w, h);
      }
    } finally { box.remove(); }
    const blob = doc.output('blob');
    if (window.FILE_EXPORT?.saveAndShare) await window.FILE_EXPORT.saveAndShare(blob, filename);
    return blob;
  }

  // ── the student's own card, from the phone ──
  async function forStudent(kind = 'week', back = 0) {
    const prof = await API.getStudentProfile?.().catch(() => null); if (!prof) return null;
    const batch = (prof.assigned_batches || [])[0] || '', exam = window.DT_ENGINE?.examOf?.(batch);
    const md = await DB.getSetting('dt_medium', null).catch(() => null), lang = window.DT_ENGINE?.langOf?.(batch, md && md.batch === batch ? md.medium : '') || 'mr', L = lang === 'en' ? 'en' : 'mr';
    const p = period(kind, back), pp = period(kind, back + 1);
    const quizzes = new Map((await DB.getAllQuizzes().catch(() => [])).filter(q => q.source === 'engine' && q.dt).map(q => [q.quiz_id, q]));
    const att = (await DB.getAllAttempts().catch(() => [])).filter(a => quizzes.has(a.quiz_id) && quizzes.get(a.quiz_id).dt.kind !== 'maha');
    const rowOf = a => {
      const q = quizzes.get(a.quiz_id), d = q.dt, ans = Array.isArray(a.answers) ? a.answers : [], keyOf = new Map((q.questions || []).map(x => [x.q_id, x.key])), kinds = {};
      for (const x of ans) { const k = keyOf.get(x.q_id); if (!k) continue; const v = (kinds[k] = kinds[k] || [0, 0]); v[1]++; if (x.correct) v[0]++; }
      return { at: Date.parse(a.date), day: ymd(a.date), subject: d.subject || (d.kind ? 'Mixed' : ''), lesson: d.lesson || '', title: q.chapter || d.lesson || '', no: d.no || 0, kind: d.kind || '', marks: Number(a.score) || 0, max: Number(a.max_score) || 0, n: ans.length, sec: Math.round(ans.reduce((s, x) => s + (Number(x.time_ms) || 0), 0) / 1000), own: d.kind === 'type' || (!d.kind && !d.no), kinds };
    };
    const inP = (a, P) => { const t = Date.parse(a.date); return t >= P.from.getTime() && t < P.to.getTime(); };
    const rows = att.filter(a => inP(a, p)).map(rowOf), prevRows = att.filter(a => inP(a, pp)).map(rowOf);
    const maha = [...quizzes.values()].filter(q => q.dt.kind === 'maha' && q.dt.at && Date.parse(q.dt.at) >= p.from.getTime() && Date.parse(q.dt.at) < p.to.getTime()).sort((a, b) => Date.parse(b.dt.at) - Date.parse(a.dt.at))
      .map(q => { const t = new Date(q.dt.at); return { date: `${t.getDate()} ${MON[L][t.getMonth()].slice(0, L === 'en' ? 3 : 20)}`, score: q.dt.score, total: q.dt.total, rank: q.dt.rank, of: q.dt.of }; });
    let lessonsTotal = 0; try { lessonsTotal = (await ENGINE_LOADER.ready()).catalog(exam)[0].subjects.filter(s => !(lang === 'en' && s.subject === 'मराठी')).reduce((n, s) => n + s.lessons.length, 0); } catch { /* none */ }
    const kindLabel = (sub, k) => { try { return window.ENGINE?.kindLabel?.(exam, sub, k, lang) || k; } catch { return k; } };
    const d = compute(rows, prevRows, { kind, p, L, maha, lessonsTotal, kindLabel });
    const teachers = (await DB.getSetting('dt_tlist', []).catch(() => [])) || [];
    const who = { name: prof.name || prof.student_code, cls: batch.replace(/\s*\(.*\)\s*$/, ''), school: prof.school_name || '', teacher: teachers.map(t => t.name).filter(Boolean).join(', ') };
    return { d, who };
  }

  // ── a student's card for the teacher, from the stored weekly class reports (one or several weeks) ──
  function fromSummary(weeks, code, { kind, label: lbl, L = 'mr', teacher = '', school = '' }) {
    const S = weeks.map(w => (w.students || []).find(s => (s.code || s.student_code) === code)).filter(Boolean), s0 = S[S.length - 1];
    if (!s0) return null;
    const rows = [], subj = {};
    for (const s of S) for (const [k, [ok, n]] of Object.entries(s.lessons || {})) { const sub = k.split('|')[0]; const x = (subj[sub] = subj[sub] || [0, 0]); x[0] += ok; x[1] += n; }
    const tests = S.reduce((a, s) => a + (s.tests || 0), 0), right = S.reduce((a, s) => a + (s.right || 0), 0), total = S.reduce((a, s) => a + (s.total || 0), 0), days = S.reduce((a, s) => a + (s.days || 0), 0);
    const T = (mr, en) => (L === 'en' ? en : mr), sn = s => (L === 'en' ? SUB_EN[s] || s : s === 'English' ? 'इंग्रजी' : s);
    const bySubject = Object.entries(subj).map(([s, [ok, n]]) => ({ s, name: sn(s), pct: pc(ok, n), n: 0, own: 0 })).filter(x => x.pct != null).sort((a, b) => b.pct - a.pct);
    const types = {}; for (const s of S) for (const [k, [ok, n]] of Object.entries(s.types || {})) { const x = (types[k] = types[k] || [0, 0]); x[0] += ok; x[1] += n; }
    const tl = Object.entries(types).map(([k, [ok, n]]) => ({ name: k.split('|')[2] || k, les: k.split('|')[1] || '', sub: sn(k.split('|')[0] || ''), acc: pc(ok, n), wrong: n - ok, of: n }));
    const wk8 = tl.filter(x => (x.wrong >= 2 && x.acc < 75) || (x.wrong >= 1 && x.acc < 50)).sort((a, b) => a.acc - b.acc || b.wrong - a.wrong).slice(0, 8), wl = {};
    for (const x of wk8) (wl[x.les] = wl[x.les] || { les: x.les, sub: x.sub, wrong: 0, items: [] }).items.push(x);
    const weakLessons = Object.values(wl).map(l => ({ ...l, wrong: l.items.reduce((a, x) => a + x.wrong, 0) })).sort((a, b) => Math.min(...a.items.map(x => x.acc)) - Math.min(...b.items.map(x => x.acc))).slice(0, 4);
    const avg = pc(right, total), worst = bySubject.length > 1 ? bySubject[bySubject.length - 1] : null;
    void rows;
    const d = { kind, L, label: lbl, tests, days, period: kind === 'week' ? 7 : weeks.length * 7, avg, prev: null, grade: grade(avg), bySubject, done: [], lessonsTotal: 0,
      weak: wk8, weakLessons, strong: tl.filter(x => x.of >= 5 && x.acc >= 80).slice(0, 2), fav: null, speed: null, imp: null, wk: kind === 'week' ? Array.from({ length: 7 }, (_, i) => i < (s0.days || 0)) : [], streak: 0, trend: kind === 'month' ? S.map(s => pc(s.right, s.total)) : [], badges: [], maha: [], rank: null,
      remark: !tests ? T('या कालावधीत एकही test नाही.', 'No tests in this period.') : [bySubject[0] ? T(`${bySubject[0].name} मध्ये छान (${bySubject[0].pct}%).`, `Good in ${bySubject[0].name} (${bySubject[0].pct}%).`) : '', worst && worst.pct < 70 ? T(`${worst.name} मध्ये रोज एक test.`, `One ${worst.name} test a day.`) : ''].filter(Boolean).join(' '),
      tips: [worst && worst.pct < 70 ? T(`रोज 10 मिनिटे ${worst.name} चा सराव घ्या.`, `10 minutes of ${worst.name} a day.`) : T('रोज एक test, ठराविक वेळी.', 'One test a day, at a fixed time.')], goal: T(`${worst ? worst.name + ' ' + Math.min(90, Math.max(60, worst.pct + 10)) + '%' : 'सरासरी 75%'}.`, `${worst ? worst.name + ' ' + Math.min(90, Math.max(60, worst.pct + 10)) + '%' : 'Average 75%'}.`), classTop: null };
    if ((s0.days || 0) >= 5) d.badges.push(T(`🔥 ${s0.days} दिवस अभ्यास`, `🔥 ${s0.days} days of study`));
    if (bySubject[0]?.pct >= 80) d.badges.push(T(`⭐ ${bySubject[0].name} स्टार`, `⭐ ${bySubject[0].name} star`));
    return { d, who: { name: s0.name || code, cls: (s0.batches || [])[0]?.replace(/\s*\(.*\)\s*$/, '') || '', school, teacher } };
  }

  // ── the student app: Home › 📊 प्रगती पत्रक ──
  async function open(kind = 'week', back = 0) {
    const r = await forStudent(kind, back); if (!r) return;
    const { d, who } = r, T = (mr, en) => (d.L === 'en' ? en : mr);
    document.getElementById('rpt-sheet')?.remove();
    const el = document.createElement('div'); el.id = 'rpt-sheet'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.style.cssText = 'position:fixed;inset:0;z-index:1200;background:var(--bg,#f4f6f9);overflow:auto;padding:12px 12px 40px';
    el.innerHTML = `<div style="max-width:560px;margin:0 auto;display:grid;gap:10px">
      <div style="display:flex;gap:6px;align-items:center"><b style="flex:1">📊 ${T('प्रगती पत्रक', 'Progress card')}</b><button type="button" class="dtp-x" data-x aria-label="${T('बंद', 'Close')}">✕</button></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">${[['week', 0, T('हा आठवडा', 'This week')], ['week', 1, T('मागचा आठवडा', 'Last week')], ['month', 0, T('हा महिना', 'This month')], ['month', 1, T('मागचा महिना', 'Last month')]].map(([k, b, t]) => `<button type="button" data-k="${k}" data-b="${b}" style="flex:1;border:1px solid ${NAVY};border-radius:18px;padding:6px 8px;background:${k === kind && b === back ? NAVY : 'transparent'};color:${k === kind && b === back ? '#fff' : NAVY};font-weight:700">${t}</button>`).join('')}</div>
      ${html(d, who)}
      <div style="display:flex;gap:8px"><button type="button" data-share style="flex:1;border:0;border-radius:10px;padding:10px;background:${NAVY};color:#fff;font-weight:700">📤 ${T('आई-बाबांना पाठवा (Status)', 'Send to parents (Status)')}</button><button type="button" data-pdf style="flex:1;border:1px solid ${LINE};border-radius:10px;padding:10px;background:#fff;color:${NAVY};font-weight:700">📄 PDF</button></div></div>`;
    document.body.appendChild(el);
    el.addEventListener('click', async e => {
      if (e.target.closest('[data-x]')) return el.remove();
      const k = e.target.closest('[data-k]'); if (k) return open(k.dataset.k, +k.dataset.b);
      const name = `${(who.name || 'card').replace(/[^\wऀ-ॿ]+/g, '-')}_${d.kind}`;
      if (e.target.closest('[data-share]')) { const b = await statusPng(d, who); if (b && window.FILE_EXPORT?.saveAndShare) await window.FILE_EXPORT.saveAndShare(b, name + '.png'); return; }
      if (e.target.closest('[data-pdf]')) { try { await pdf([html(d, who)], name + '.pdf'); } catch (err) { window.APP?.toast?.(err.message || 'PDF झाली नाही', 'error'); } }
    });
  }

  return { compute, html, statusPng, pdf, period, forStudent, fromSummary, open, _grade: grade };
})();
window.REPORT_ENGINE = REPORT_ENGINE;
