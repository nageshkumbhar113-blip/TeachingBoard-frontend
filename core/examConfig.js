/* ════════════════════════════════════════
   core/examConfig.js — the switches of the 🎒 शालेय / 🎯 स्पर्धा परीक्षा sections (owner 2026-12-09)   Global: NKS_EXAM_CFG
   One place for the student app and the Admin.
   • RANK_URL: the rank + interest worker (TeachingBoard-backend/rank-worker, Cloudflare + D1). '' = off: the app gives the
     महा-Test score on the phone and says "rank लवकरच"; "मला हा course हवा" taps wait on the phone. NOT deployed yet —
     after `wrangler deploy` put its https URL here. For a local test: localStorage nks_rank_url = http://127.0.0.1:8788
   • TG_URL: the Telegram funnel worker (TeachingBoard-backend/tg-worker). '' = off: the app reports nothing and
     "📤 मित्रांना पाठवा" shares the bot's plain link. For a local test: localStorage nks_tg_url. TG_BOT = the bot's username.
   • MAHA: the exam-group महा-Test on the phone — Sunday (day 0) 11:00, start within 30 minutes, 1 minute a question.
════════════════════════════════════════ */
(function () {
  let local = '', tgLocal = '';
  try { local = localStorage.getItem('nks_rank_url') || ''; tgLocal = localStorage.getItem('nks_tg_url') || ''; } catch { /* private mode */ }
  window.NKS_EXAM_CFG = {
    RANK_URL: (local || '').replace(/\/+$/, ''),
    TG_URL: (tgLocal || '').replace(/\/+$/, ''),
    TG_BOT: 'NKsEduOrbitBot',
    MAHA: { exam: { day: 0, hour: 11, minute: 0, joinMinutes: 30, secPerQuestion: 60 } },
  };
})();
