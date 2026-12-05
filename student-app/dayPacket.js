/* ════════════════════════════════════════
   dayPacket.js — the Digital Teacher's ONE call a day (owner 2026-12-04)
   "The phone is the teacher, the server is only the post office." Every test is made, solved and kept on the
   phone; the server gets one short packet a day per child: each test as a row (subject, lesson, which test,
   right / questions, marks / max, seconds, the kinds that went wrong) — never the questions or the answers.
   Sent after 8 pm when the app is closed, else at the next app start (no internet → the next time).
   The reply brings what the phone used to keep asking for: the teachers joined (also by the WhatsApp bot),
   reported questions fixed, questions taken out of the tests, the engine settings when they change.
   Free child (owner 2026-12-05): the tests stay on the phone; the server gets only a few numbers once a day (tests,
   best marks, last day, lessons, days). The day the family pays (the reply says mode 'full'), the phone sends its
   whole history once (up to 60 days back) and then the full packet every day.
════════════════════════════════════════ */
const DAY_PACKET = (() => {
  const K = 'dp_state', LATE = 20, BACK = 30;
  const ymd = d => { d = new Date(d); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  let busy = false;

  async function engineClass() {
    const p = await API.getStudentProfile?.().catch(() => null);
    if (!p?.student_code || p.guest) return null;   // free-part visitors have no month record
    const batch = (p.assigned_batches || p.batches || [])[0] || p.batch || '';
    return window.DT_ENGINE?.examOf?.(batch) ? p : null;
  }
  // one test → one short row
  function row(a, q) {
    const d = q.dt || {}, ans = Array.isArray(a.answers) ? a.answers : [];
    let kind = d.no ? 't' + d.no : 'r';
    if (d.kind === 'paper') kind = 'p' + (d.i || 1);
    else if (d.kind === 'weekly') kind = 'w' + (d.w || 1);
    else if (d.kind === 'type') kind = 'k:' + (String(q.title || '').match(/🎯\s*(.+?)\s+—/)?.[1] || d.key || '');
    const n = ans.length || (q.questions || []).length, right = ans.filter(x => x.correct).length;
    const sec = Math.round(ans.reduce((s, x) => s + (Number(x.time_ms) || 0), 0) / 1000);
    const r = [d.subject || (d.kind ? 'Mixed' : ''), d.lesson || '', kind, right, n, Number(a.score) || right, Number(a.max_score) || n, sec];
    // the kinds that went wrong (for the teacher's report)
    if (Array.isArray(q.questions) && q.questions.some(x => x.key)) {
      const keyOf = new Map(q.questions.map(x => [x.q_id, x.key])), by = {};
      for (const x of ans) { const k = keyOf.get(x.q_id); if (!k) continue; const b = (by[k] = by[k] || [k, 0, 0]); b[2]++; if (!x.correct) b[1]++; }
      const w = Object.values(by).filter(b => b[1] > 0).sort((x, y) => y[1] - x[1]).slice(0, 3)
        .map(([k, wr, of]) => { let lbl = k; try { lbl = window.ENGINE?.kindLabel?.(d.exam, d.subject, k, d.lang) || k; } catch { /* the key */ } return [lbl, wr, of]; });
      if (w.length) r.push(w);
    }
    return r;
  }
  // the phone's engine tests (the महा-Test is on the server already)
  // (a new phone's results brought back from the server — restored — are never sent again)
  const engineAttempts = async (since = 0) => (await DB.getAllAttempts().catch(() => [])).filter(a => /^dt-/.test(a.quiz_id || '') && !/-m-/.test(a.quiz_id) && !a.restored && Date.parse(a.date || 0) >= since);
  // a free child: only these numbers go to the server
  async function summary() {
    const days = new Set(), lessons = new Set();
    let n = 0, best = 0, of = 0, last = 0, pc = 0;
    for (const a of await engineAttempts()) {
      const q = await DB.getQuiz(a.quiz_id).catch(() => null);
      if (!q?.dt) continue;
      const t = Date.parse(a.date), sc = Number(a.score) || 0, mx = Number(a.max_score) || (q.questions || []).length || 0;
      n++; days.add(ymd(t)); if (t > last) last = t;
      if (q.dt.lesson) lessons.add(`${q.dt.subject || ''}|${q.dt.lesson}`);
      if (mx && (!of || sc / mx > best / of)) { best = sc; of = mx; }
      if (mx) pc += sc / mx;
    }
    return { n, best, of, last, ls: lessons.size, d: days.size, avg: n ? Math.round(pc / n * 100) : 0 };
  }
  // the phone's tests, by day
  async function byDay(back = BACK) {
    const out = {};
    const at = await engineAttempts(Date.now() - back * 864e5);
    for (const a of at) {
      const q = await DB.getQuiz(a.quiz_id).catch(() => null);
      if (!q?.dt) continue;
      (out[ymd(a.date)] = out[ymd(a.date)] || []).push([Date.parse(a.date), row(a, q)]);
    }
    for (const k of Object.keys(out)) out[k] = out[k].sort((x, y) => x[0] - y[0]).map(x => x[1]);
    return out;
  }
  // days in a row with a test, up to this day
  function streak(days, day) { let n = 0, d = new Date(day + 'T12:00:00'); while (days[ymd(d)]?.length) { n++; d = new Date(d.getTime() - 864e5); } return n; }
  const sig = rows => rows.length + ':' + rows.reduce((s, r) => s + r[5], 0);

  // what the reply brings
  async function apply(r, st) {
    if (!r) return;
    if (r.now) st.since = r.now;
    if (r.mode === 'free' || r.mode === 'full') {
      if (st.mode === 'free' && r.mode === 'full') { st.sent = {}; st.backfill = true; st.again = true; }   // just paid: the whole history once
      st.mode = r.mode;
    }
    if (Array.isArray(r.teachers)) {
      const old = (await DB.getSetting('dt_tlist', null).catch(() => null));
      const nw = Array.isArray(old) ? r.teachers.filter(t => !old.some(o => o.code === t.code)) : [];
      await DB.setSetting('dt_tlist', r.teachers).catch(() => {});
      if (nw.length) await DB.setSetting('dt_tnew', nw[0].name || '').catch(() => {});
    }
    if (Array.isArray(r.fixed) && r.fixed.length) {
      const f = (await DB.getSetting('dt_fixed', []).catch(() => [])) || [];
      await DB.setSetting('dt_fixed', [...f, ...r.fixed].slice(-10)).catch(() => {});
    }
    if (r.blocked && Array.isArray(r.blocked.keys)) {
      const b = (await DB.getSetting('q_blocked', null).catch(() => null)) || { keys: [] };
      const keys = r.blocked.full ? r.blocked.keys : [...new Set([...(b.keys || []), ...r.blocked.keys])];
      await DB.setSetting('q_blocked', { at: Date.now(), keys, packet: true }).catch(() => {});
    }
    if (r.cfg && r.cfg.v !== st.cv) {   // the engine settings changed → read them once
      try { const data = await API.getEngineConfig(); await DB.setSetting('dt_engine_cfg', { at: Date.now(), data }); st.cv = r.cfg.v; } catch { /* next packet */ }
    }
  }

  // late = after 8 pm the day's own packet goes too; otherwise only the days before today
  async function run(late = new Date().getHours() >= LATE) {
    if (busy || navigator.onLine === false) return null;
    busy = true;
    try {
      const p = await engineClass(); if (!p) return null;
      const st = (await DB.getSetting(K, null).catch(() => null)) || { sent: {}, since: 0, cv: '', ping: '' };
      if (!st.mode) st.mode = p.access_level === 'free' && p.free_until ? 'free' : 'full';   // the server's reply corrects it
      const today = ymd(Date.now());
      let n = 0, last = null;
      if (st.mode === 'free') {
        // once a day; after 8 pm once more when there are new tests
        const fs = await summary(), fsig = `${fs.n}:${fs.last}`;
        if (st.ping !== today || p.access_level === 'full' || (late && st.flate !== today && st.fsig !== fsig)) {   // 'full' = paid just now
          last = await API.sendDayPacket({ day: today, t: [], fs, since: st.since, cv: st.cv });
          n++; st.fsig = fsig; if (late) st.flate = today;
          await apply(last, st);
        }
        if (n) st.ping = today;
        const again = st.again; st.again = false;
        await DB.setSetting(K, st).catch(() => {});
        if (again) setTimeout(() => run(true).catch(() => {}), 3000);   // just paid → send the history now
        return { sent: n, reply: last };
      }
      const cap = st.backfill ? 15 : 7, days = await byDay(st.backfill ? 60 : BACK);
      const sp = await window.DT_ENGINE?.planShort?.().catch(() => null);   // 🗓️ the phone's Study Plan, for the parents
      let left = 0;
      for (const day of Object.keys(days).sort()) {
        if (day > today || (day === today && !late)) continue;
        if (n >= cap) { left++; continue; }
        const s = sig(days[day]);
        if (st.sent[day] === s) continue;
        last = await API.sendDayPacket({ day, st: streak(days, day), t: days[day], since: st.since, cv: st.cv, ...(sp ? { sp } : {}) });
        st.sent[day] = s; n++; await apply(last, st);
      }
      // once a day at least (the teacher joined by the bot, a question taken out, new settings) — a packet with no tests
      if (!n && st.ping !== today) { last = await API.sendDayPacket({ day: today, t: [], since: st.since, cv: st.cv, ...(sp ? { sp } : {}) }); n++; await apply(last, st); }
      if (n) st.ping = today;
      if (st.backfill && !left) st.backfill = false;
      // forget days older than the window
      for (const d of Object.keys(st.sent)) if (d < ymd(Date.now() - BACK * 864e5)) delete st.sent[d];
      await DB.setSetting(K, st).catch(() => {});
      return { sent: n, reply: last };
    } catch (e) { console.warn('day packet', e?.message || e); return null; }
    finally { busy = false; }
  }

  function init() {
    setTimeout(() => run().catch(() => {}), 15000);   // after the app's own start-up calls
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && new Date().getHours() >= LATE) run(true).catch(() => {}); });
    window.addEventListener('online', () => setTimeout(() => run().catch(() => {}), 5000));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  return { run, _byDay: byDay, _row: row };
})();
window.DAY_PACKET = DAY_PACKET;
