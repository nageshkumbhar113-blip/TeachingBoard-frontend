/* ════════════════════════════════════════
   cardNotify.js — the phone's own notification with a picture card (owner 2026-12-04)
   No server: the app draws the card (canvas → PNG) and asks Android (native CardNotify plugin) to show it at the
   time. One waiting notification (id 1; the Test Series card has a 2nd, id 2):
     • a free student whose free days are over → 🎯 Test Series card (today's price, hours left) at 7 pm and 8:30 pm
     • the महा-Test is tomorrow → 🏆 card at 7:30 pm
     • no test today → 5 pm "आजचा धडा बाकी" (🔥 streak card when 2+ days in a row)
   Paid students never get the Test Series card. 4थी / 7वी (Digital Teacher classes) only. Language by medium.
   A tap on "💳 आत्ता घ्या" opens the payment; "▶ आत्ता test" opens the Digital Teacher.
════════════════════════════════════════ */
const CARD_NOTIFY = (() => {
  const plug = () => window.Capacitor?.isNativePlatform?.() ? window.Capacitor.Plugins?.CardNotify : null;
  const ID = 1;
  const ymd = d => { d = new Date(d); return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`; };
  const at = (h, m, addDay = 0) => { const d = new Date(); d.setDate(d.getDate() + addDay); d.setHours(h, m, 0, 0); return d.getTime(); };

  // ── the cards (720 × 360), drawn on the phone ──
  const DF = "800 46px 'Baloo 2', 'Mukta', sans-serif", BF = "600 26px 'Mukta', sans-serif";
  function round(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function draw(fn) { const cv = document.createElement('canvas'); cv.width = 720; cv.height = 360; fn(cv.getContext('2d'), 720, 360); return cv.toDataURL('image/png'); }
  function offerCard(en, price, now, off, hrs) {
    return draw((c, W, H) => {
      const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#5b21b6'); g.addColorStop(1, '#e8730c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.arc(W - 70, 60, 130, 0, 7); c.fill();
      if (hrs) { c.fillStyle = '#ffd34d'; round(c, 32, 30, 250, 48, 24); c.fill(); c.fillStyle = '#3b1d00'; c.font = "800 26px 'Mukta', sans-serif"; c.fillText(en ? `⏳ ${hrs} hours left` : `⏳ ${hrs} तास बाकी`, 52, 63); }
      c.fillStyle = '#fff'; c.font = DF; c.fillText('🎯 NKs Edu Test Series', 32, 140);
      c.font = BF; c.fillStyle = 'rgba(255,255,255,.9)'; c.fillText(en ? 'All tests · papers · solutions · Maha-Test' : 'सगळ्या tests · सराव पेपर · उकली · महा-Test', 32, 182);
      if (price) {
        let x = 32;
        if (now && now < price) { c.font = "700 34px 'Mukta', sans-serif"; c.fillStyle = 'rgba(255,255,255,.7)'; const old = `₹${price}`; c.fillText(old, x, 262); const w = c.measureText(old).width; c.fillRect(x, 250, w, 4); x += w + 16; }
        c.font = "800 64px 'Baloo 2', sans-serif"; c.fillStyle = '#fff'; c.fillText(`₹${now || price}`, x, 266);
      }
      if (off) { c.fillStyle = '#ffd34d'; round(c, W - 230, H - 104, 198, 64, 32); c.fill(); c.fillStyle = '#3b1d00'; c.font = "800 34px 'Baloo 2', sans-serif"; c.fillText(en ? `${off}% off` : `${off}% सूट`, W - 200, H - 60); }
      if (off) { c.fillStyle = 'rgba(255,255,255,.85)'; c.font = "600 22px 'Mukta', sans-serif"; c.fillText(en ? 'First payment only' : 'फक्त पहिल्यांदा पैसे भरताना', 32, H - 40); }
    });
  }
  function streakCard(en, name, n) {
    return draw((c, W, H) => {
      const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#0f766e'); g.addColorStop(1, '#14b8a6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.font = '120px sans-serif'; c.fillText(n >= 2 ? '🔥' : '📚', 40, 190);
      c.fillStyle = '#fff'; c.font = DF; c.fillText(n >= 2 ? (en ? `${n} days in a row!` : `सलग ${n} दिवस अभ्यास!`) : (en ? "Today's lesson" : 'आजचा धडा'), 200, 120);
      c.font = BF; c.fillStyle = 'rgba(255,255,255,.92)'; c.fillText(n >= 2 ? (en ? `${name}, don't break it today` : `${name}, आज खंड पडू देऊ नकोस`) : (en ? `${name}, 10 minutes is enough` : `${name}, 10 मिनिटे पुरेत`), 200, 168);
      const k = Math.min(7, Math.max(n, 1)); for (let i = 0; i < 7; i++) { c.fillStyle = i < k ? '#ffd34d' : 'rgba(255,255,255,.25)'; c.beginPath(); c.arc(220 + i * 70, 262, 26, 0, 7); c.fill(); }
    });
  }
  // ⏳ the plan ends soon (owner 2026-12-06: its own picture, not the lesson card)
  function planCard(en, name, left) {
    return draw((c, W, H) => {
      const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#9a3412'); g.addColorStop(1, '#f59e0b'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.arc(W - 80, 70, 140, 0, 7); c.fill();
      c.font = '120px sans-serif'; c.fillText('⏳', 40, 200);
      c.fillStyle = '#fff'; c.font = DF; c.fillText(left ? (en ? `Plan ends in ${left} day${left > 1 ? 's' : ''}` : `plan ${left} दिवसांत संपतो`) : (en ? 'Plan ends today' : 'plan आज संपतो'), 200, 120);
      c.font = BF; c.fillStyle = 'rgba(255,255,255,.92)'; c.fillText(en ? `${name}, keep your study going` : `${name}, अभ्यास थांबू देऊ नकोस`, 200, 168);
      c.fillStyle = '#fff'; round(c, 200, 214, 300, 60, 30); c.fill(); c.fillStyle = '#9a3412'; c.font = "800 30px 'Baloo 2', sans-serif"; c.fillText(en ? '💳 Renew' : '💳 पुढे चालू ठेवा', 226, 254);
    });
  }
  function reportCard(en, name) {
    return draw((c, W, H) => {
      const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0f2347'); g.addColorStop(1, '#2563eb'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = 'rgba(255,255,255,.1)'; c.beginPath(); c.arc(W - 70, 60, 130, 0, 7); c.fill();
      c.font = '120px sans-serif'; c.fillText('📊', 40, 200);
      c.fillStyle = '#fff'; c.font = DF; c.fillText(en ? 'Progress card ready' : 'प्रगती पत्रक तयार', 200, 120);
      c.font = BF; c.fillStyle = 'rgba(255,255,255,.92)'; c.fillText(en ? `${name}'s week: marks, weak points` : `${name} चा आठवडा: गुण, कमकुवत मुद्दे`, 200, 168);
      c.fillText(en ? 'Show it to your parents' : 'आई-बाबांना दाखव', 200, 208);
    });
  }
  function mahaCard(en, when) {
    return draw((c, W, H) => {
      const g = c.createLinearGradient(0, H, W, 0); g.addColorStop(0, '#1e1b4b'); g.addColorStop(1, '#7c3aed'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.font = '120px sans-serif'; c.fillText('🏆', 40, 200);
      c.fillStyle = '#fff'; c.font = DF; c.fillText(en ? 'Maha-Test tomorrow' : 'उद्या महा-Test', 200, 120);
      c.font = BF; c.fillStyle = 'rgba(255,255,255,.9)'; c.fillText(when, 200, 168); c.fillText(en ? 'With the whole class · Rank' : 'सगळ्या class सोबत · Rank', 200, 208);
    });
  }

  // ── what to ring next (one only) ──
  async function next() {
    const p = await API.getStudentProfile?.().catch(() => null);
    if (!p?.student_code || window.GUEST?.isActive?.()) return null;
    const batch = (p.assigned_batches || p.batches || [])[0] || p.batch || '';
    if (!window.DT_ENGINE?.examOf?.(batch)) return null;
    const md = await DB.getSetting('dt_medium', null).catch(() => null), en = window.DT_ENGINE.langOf?.(batch, md && md.batch === batch ? md.medium : '') === 'en';
    const T = (mr, e) => (en ? String(e).replace(/महा-Test/g, 'Maha-Test') : mr), name = String(p.name || '').trim().split(/\s+/)[0] || '';
    // a free student after the free days → the Test Series card (today's price), at 7 pm and 8:30 pm
    const over = p.access_level === 'free' && await window.APP?.isQuizLocked?.({ source: 'engine', batch }).catch(() => false);
    if (over) {
      const fe = (await DB.getSetting('dt_fe_cache', null).catch(() => null))?.fe;
      const y = fe?.yearly || fe?.monthly, off = fe?.offer?.percent || 0, ends = Date.parse(fe?.offer?.ends || 0);
      // two a day: 7 pm and 8:30 pm (parents are home — owner 2026-12-04); the next two of these times
      const slots = [at(19, 0), at(20, 30), at(19, 0, 1), at(20, 30, 1)].filter(t => t > Date.now()).slice(0, 2);
      const one = when => {
        const hrs = ends > when ? Math.max(1, Math.round((ends - when) / 3600e3)) : 0;
        return { at: when, title: T(`🎁 ${name}, Test Series घ्या`, `🎁 ${name}, take the Test Series`) + (hrs && off ? T(` — ${off}% सूट`, ` — ${off}% off`) : ''),
          body: hrs ? T(`सूट फक्त ${hrs} तास. आई-बाबांना दाखव.`, `Offer for ${hrs} hours only. Show your parents.`) : T('सगळ्या tests आणि पेपर उघडा. आई-बाबांना दाखव.', 'Open all tests and papers. Show your parents.'),
          image: offerCard(en, y?.price || 0, hrs ? y?.offer_price : y?.price, hrs ? off : 0, hrs), action: 'buy', actionLabel: T('💳 आत्ता घ्या', '💳 Take it now') };
      };
      return { ...one(slots[0]), also: one(slots[1]) };
    }
    // the free days end within 36 h → one 7 pm card before the end (owner 2026-12-15: families hear it before the lock)
    const fu = Date.parse(p.free_until || 0), nowP = window.API?.safeNow?.(p) || Date.now();
    if (p.access_level === 'free' && fu > nowP && fu - nowP <= 36 * 3600e3) {
      const when = [at(19, 0), at(19, 0, 1)].find(t => t > Date.now() && t < fu - 3600e3);
      if (when) {
        const hl = Math.max(1, Math.round((fu - when) / 3600e3)), adult = !!window.EXAM_SECTION?.isExamBatch?.(batch);
        const pl = (await API.getBatchPlans?.().catch(() => []) || []).find(b => b.name === batch) || {};
        const price = pl.yearly_price || pl.monthly_price || 0;
        return { at: when, title: T(`⏳ ${name}, मोफत वापर ${hl} तासांत संपतो`, `⏳ ${name}, your free days end in ${hl} hours`),
          body: T(`त्यानंतर tests आणि पेपरसाठी Course घ्यावा लागेल.${adult ? '' : ' आई-बाबांना दाखव.'}`, `After that, the tests and papers need the course.${adult ? '' : ' Show your parents.'}`),
          image: offerCard(en, price, price, 0, hl), action: 'buy', actionLabel: T('💳 Course पाहा', '💳 See the course') };
      }
    }
    // a paid plan ends in 3 days or less → 7 pm "renew" (owner 2026-12-06: the server no longer sends these to engine courses)
    const exp = Date.parse(p.expiry_date || 0), left = exp ? Math.ceil((exp - (window.API?.safeNow?.(p) || Date.now())) / 864e5) : 99;
    if (p.access_level !== 'free' && exp && left >= 0 && left <= 3) {
      const when = Date.now() < at(19, 0) ? at(19, 0) : at(19, 0, 1);
      return { at: when, title: T(`⏳ ${name}, plan ${left ? left + ' दिवसांत' : 'आज'} संपतो`, `⏳ ${name}, your plan ends ${left ? 'in ' + left + ' days' : 'today'}`),
        body: T('अभ्यास थांबू नये — पुढचा plan घ्या. आई-बाबांना दाखव.', "Don't stop now — take the next plan. Show your parents."), image: planCard(en, name, left), action: 'buy', actionLabel: T('💳 पुढे चालू ठेवा', '💳 Renew') };
    }
    // the महा-Test tomorrow → 7:30 pm today
    try {
      const evs = (await API.fetchWeeklyTests({})) || [];
      const tm = new Date(Date.now() + 864e5), ev = evs.find(e => e.kind !== 'daily' && e.state === 'upcoming' && ymd(e.starts_at) === ymd(tm));
      if (ev && Date.now() < at(19, 30)) {
        const d = new Date(ev.starts_at), w = d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
        return { at: at(19, 30), title: T('🏆 उद्या महा-Test', '🏆 महा-Test tomorrow'), body: T(`उद्या ${w} वाजता. सगळ्या class सोबत Rank!`, `Tomorrow at ${w}. Rank with the whole class!`), image: mahaCard(en, T(`उद्या · ${w}`, `Tomorrow · ${w}`)), action: 'test', actionLabel: '' };
      }
    } catch { /* offline */ }
    // 📊 Sunday 6 pm: this week's progress card is ready (owner 2026-12-15 — the family sees it without asking)
    if (new Date().getDay() === 0 && Date.now() < at(18, 0) && (await DB.getAllAttempts().catch(() => [])).some(a => /^dt-/.test(a.quiz_id || '') && Date.now() - Date.parse(a.date || 0) < 7 * 864e5)) {
      return { at: at(18, 0), title: T(`📊 ${name}, या आठवड्याचं प्रगती पत्रक तयार`, `📊 ${name}, this week's progress card is ready`),
        body: T('गुण, कमकुवत मुद्दे आणि पुढचं ध्येय. आई-बाबांना दाखव.', 'Marks, weak points and the next goal. Show your parents.'), image: reportCard(en, name), action: 'report', actionLabel: T('📊 पत्रक पाहा', '📊 See the card') };
    }
    // no test today → 5 pm (a test done today → tomorrow 5 pm)
    const att = (await DB.getAllAttempts().catch(() => [])).filter(a => /^dt-/.test(a.quiz_id || ''));
    const days = new Set(att.map(a => ymd(a.date)));
    const doneToday = days.has(ymd(Date.now()));
    let n = 0; for (let d = Date.now() - (doneToday ? 0 : 864e5); days.has(ymd(d)); d -= 864e5) n++;
    const when = !doneToday && Date.now() < at(17, 0) ? at(17, 0) : at(17, 0, 1);
    const streak = doneToday ? n : n;   // the days in a row it would keep
    // 🗓️ the phone's Study Plan: today's target in the 5 pm card
    const pr = await window.DT_ENGINE?.planProgress?.().catch(() => null);
    // 💬 the day's thought (core/quoteBank.js) under it, when short
    const q1 = (() => { try { return window.QUOTE_BANK?.today({ en, n: 1, seed: p.student_code + '|card', at: when })[0]; } catch { return null; } })();
    const thought = q1 && q1.text.length <= 110 ? `\n${/^\p{Extended_Pictographic}/u.test(q1.text) ? '' : '💬 '}${q1.text}` : '';
    const goal = pr ? T(`आजचं लक्ष्य ${pr.perDay} tests · परीक्षेला ${pr.examDays} दिवस.`, `Today's target ${pr.perDay} tests · ${pr.examDays} days to the exam.`) : '';
    return { at: when, title: streak >= 2 ? T(`🔥 ${name}, सलग ${streak} दिवस!`, `🔥 ${name}, ${streak} days in a row!`) : T(`📚 ${name}, आजचा धडा बाकी`, `📚 ${name}, today's lesson is waiting`),
      body: (goal || T('आजचा धडा बाकी आहे. 10 मिनिटे दे!', "Today's lesson is waiting. Give it 10 minutes!")) + thought, image: streakCard(en, name, streak), action: 'test', actionLabel: T('▶ आत्ता test', '▶ Test now') };
  }

  async function plan() {
    const P = plug(); if (!P) return null;
    try {
      const n = await next();
      if (!n) { await P.cancel({ id: ID }); await P.cancel({ id: ID + 1 }); return null; }
      const { also, ...first } = n;
      await P.schedule({ id: ID, ...first });
      if (also) await P.schedule({ id: ID + 1, ...also }); else await P.cancel({ id: ID + 1 });   // the 2nd: Test Series card only
      return n;
    } catch (e) { console.warn('card notify', e?.message || e); return null; }
  }
  async function takeAction() {
    const P = plug(); if (!P) return;
    try {
      const { action } = await P.takeAction();
      if (action === 'buy') window.APP?.offerSubscribe?.();
      else if (action === 'test') window.DIGITAL_TEACHER?.open?.();
      else if (action === 'report') window.REPORT_ENGINE?.open?.('week');
    } catch { /* nothing */ }
  }
  function init() {
    const P = plug(); if (!P) return;
    P.addListener?.('action', () => takeAction());
    setTimeout(() => { takeAction(); plan(); }, 12000);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') plan(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  return { plan, next, _cards: { offerCard, streakCard, mahaCard, planCard, reportCard } };
})();
window.CARD_NOTIFY = CARD_NOTIFY;
