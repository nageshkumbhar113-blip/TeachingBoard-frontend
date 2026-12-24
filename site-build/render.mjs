// The public exam pages of nkseduorbit.in, as plain HTML strings.
// Used by site-build/build.mjs (on Vercel, from GET /api/site/exams) and by Admin › Site / Exams
// (👁 Preview, in the browser) — so the preview is exactly what Google will see.
// Everything important is real text in the HTML; the canvas animation (/site/promo.js) only decorates.

export const SITE = 'https://nkseduorbit.in';
const BRAND = 'NKs EduOrbit';
// the Android app on Google Play (linked from every page + in the structured data, so Google ties the site to the app)
export const PLAY = 'https://play.google.com/store/apps/details?id=com.nkseduorbit.student';
// owner 2026-12-16: only finished courses get a page, so never "लवकरच" — the page sends the family to the app (Play referrer per page)
const appLink = e => `${PLAY}&referrer=${encodeURIComponent(`utm_source=site&utm_campaign=${e.slug || ''}`)}`;
const WHATSAPP = '918390484545';

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const lines = s => String(s || '').split('\n').map(l => l.trim()).filter(Boolean);
const fmtDate = d => {
  if (!d) return '';
  const t = new Date(d);
  if (isNaN(t)) return '';
  return t.toLocaleDateString('mr-IN-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
};
const isoDay = d => { const t = d ? new Date(d) : null; return t && !isNaN(t) ? t.toISOString().slice(0, 10) : ''; };
const nextDate = e => {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return (e.dates || []).filter(d => d.date && new Date(d.date) >= today).sort((a, b) => new Date(a.date) - new Date(b.date))[0] || null;
};
export const freeLink = e => e.batch
  ? `${SITE}/student-app/?free=1&batch=${encodeURIComponent(e.batch)}&src=web&ad=web-${encodeURIComponent(e.slug)}`
  : '';
// one button per medium when the exam has several (server: e.media from the engine course registry)
const MEDIUM = { mr: 'मराठी माध्यम', semi: 'सेमी इंग्रजी', en: 'English Medium' };
const mediaLinks = e => (e.media || []).length > 1
  ? e.media.map(m => ({ lang: m.lang, label: MEDIUM[m.lang] || m.lang, href: freeLink({ ...e, batch: m.batch }) }))
  : [];
// one page, two courses (owner 2026-12-24): MHT-CET → PCM and PCB, each its own free test (both English medium)
const PAGE_COURSES = {
  'mht-cet': [['PCM · Engineering', 'MHT-CET PCM (Physics, Chemistry, Maths — English Medium)'], ['PCB · Pharmacy / Agriculture', 'MHT-CET PCB (Physics, Chemistry, Biology — English Medium)']],
};
const freeButtons = (e, fl, text) => {
  const pc = PAGE_COURSES[e.slug];
  if (pc) return `<div class="media">${pc.map(([label, batch]) => `<a class="btn" lang="en" href="${esc(freeLink({ ...e, batch }))}">▶ Free Test · ${esc(label)}</a>`).join('')}</div>`;
  const ms = mediaLinks(e);
  return ms.length ? `<div class="media">${ms.map(m => `<a class="btn" href="${esc(m.href)}"${m.lang === 'en' ? ' lang="en"' : ''}>${m.lang === 'en' ? '▶ Free Test' : text} · ${esc(m.label)}</a>`).join('')}</div>`
    : `<a class="btn" href="${esc(fl)}">${text}</a>`;
};
const notifyLink = e => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`नमस्कार, ${e.name} चा course सुरू झाला की मला कळवा.`)}`;

const CSS = `
:root{--ink:#1d1640;--muted:#6b6490;--line:#e6e1f7;--bg:#f7f5ff;--card:#fff;--v:#6d3cf0;--p:#ff4d8d;--ok:#15803d;--warn:#b45309}
@media (prefers-color-scheme:dark){:root{--ink:#f1eeff;--muted:#b3acd6;--line:#332b5c;--bg:#120e24;--card:#1c1636}}
[hidden]{display:none!important}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans Devanagari","Noto Sans",sans-serif;color:var(--ink);background:var(--bg)}
a{color:var(--v)}img{max-width:100%}
.wrap{max-width:960px;margin:0 auto;padding:0 16px}
header.top{background:linear-gradient(90deg,#2a0e6b,#6d3cf0 60%,#ff4d8d);color:#fff}
header.top .wrap{display:flex;align-items:center;gap:12px;min-height:60px;flex-wrap:wrap}
header.top a{color:#fff;text-decoration:none}
.brand{display:flex;align-items:center;gap:8px;font-weight:800;font-size:1.1rem;margin-right:auto}
.brand img{width:34px;height:34px;border-radius:9px;background:#fff}
.nav a{font-weight:700;padding:6px 10px;border-radius:10px}
.nav a.app{background:#fff;color:#5b21d6}
.nav{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.nav a.so{width:34px;height:34px;padding:0;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:#fff}
.nav a.so svg{width:20px;height:20px}
@media (max-width:420px){.nav a{padding:6px 8px}.nav a.so{width:32px;height:32px}}
.full{margin:-4px 0 10px;color:var(--muted)}
.crumb{font-size:.85rem;color:var(--muted);margin:14px 0 4px}.crumb a{color:var(--muted)}
h1{font-size:1.7rem;line-height:1.3;margin:6px 0 10px}h2{font-size:1.25rem;margin:28px 0 10px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}
.chip{background:var(--card);border:1px solid var(--line);border-radius:999px;padding:3px 12px;font-size:.9rem;font-weight:700}
.chip.gold{background:#fff3c4;border-color:#f5d36b;color:#5a3b00}
.hero{display:grid;gap:18px;grid-template-columns:1fr}
@media (min-width:760px){.hero{grid-template-columns:1.2fr .8fr;align-items:start}}
.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px}
.cta{display:flex;flex-direction:column;gap:10px}
.media{display:flex;flex-wrap:wrap;gap:8px}
.btn{display:inline-block;text-align:center;font-weight:800;text-decoration:none;border-radius:14px;padding:12px 18px;background:linear-gradient(90deg,#6d3cf0,#ff4d8d);color:#fff}
.btn.alt{background:var(--card);color:var(--v);border:2px solid var(--v)}
.days{font-size:1.05rem;font-weight:800;color:var(--p)}
canvas.promo{width:100%;max-width:420px;aspect-ratio:1;border-radius:18px;display:block;margin:0 auto;background:#2a0e6b}
table{width:100%;border-collapse:collapse;background:var(--card);border-radius:14px;overflow:hidden}
th,td{border-bottom:1px solid var(--line);padding:9px 10px;text-align:left;vertical-align:top}
th{background:rgba(109,60,240,.08);font-size:.9rem}
.tablebox{overflow-x:auto}
ul{padding-left:22px}li{margin:4px 0}
details{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 14px;margin:8px 0}
summary{font-weight:700;cursor:pointer}
.note{font-size:.85rem;color:var(--muted)}
.grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(250px,1fr))}
.exam{display:flex;flex-direction:column;gap:6px}
.exam h3{margin:0;font-size:1.1rem}.exam h3 a{color:var(--ink);text-decoration:none}
.exam .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:auto}
.exam .row a{flex:1;padding:9px 10px;font-size:.92rem}
.tabs{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 14px}
.tab{border:2px solid var(--v);background:var(--card);color:var(--v);font:inherit;font-weight:800;border-radius:999px;padding:6px 14px;cursor:pointer}
.tab[aria-selected=true]{background:var(--v);color:#fff}
.big{background:linear-gradient(135deg,#2a0e6b,#5b21d6 60%,#ff4d8d);color:#fff;border-radius:22px;padding:22px 18px;margin:16px 0}
.big h1{margin-top:0}.big p{opacity:.95}
.feat{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(200px,1fr))}
footer{margin:40px 0 0;padding:20px 0 30px;border-top:1px solid var(--line);font-size:.9rem;color:var(--muted)}
footer a{color:var(--muted);margin-right:12px}
.tour{display:grid;gap:18px;grid-template-columns:1fr;align-items:start}
.tour-side{position:sticky;top:8px;z-index:2;order:-1}
@media (min-width:760px){.tour{grid-template-columns:1.25fr .75fr}.tour-side{order:2}}
.tour-bar{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:10px}
.tour-hint{font-weight:800;color:var(--p);animation:tblink 1.4s ease-in-out infinite}
@keyframes tblink{50%{opacity:.45}}.tour-skip{font-weight:700}
.tp{background:var(--card);border:1px solid var(--line);border-left:5px solid var(--line);border-radius:16px;padding:12px 16px;margin:0 0 12px;cursor:pointer;transition:border-color .3s,box-shadow .3s}
.tp h3{margin:2px 0 6px;font-size:1.08rem}.tp p{margin:6px 0}
.tp.on{border-left-color:var(--p);box-shadow:0 6px 22px rgba(109,60,240,.18)}
.tp .say{background:rgba(255,201,60,.38);border-radius:6px}
.gain{background:rgba(21,128,61,.09);border-radius:10px;padding:6px 10px}
.tour-go{margin:6px 0 10px;display:flex;flex-direction:column;gap:8px}.tour-go .btn{font-size:1.08rem;padding:14px 18px}
.tour-go.pulse .btn{animation:tpulse 1.2s ease-in-out infinite}
@keyframes tpulse{50%{transform:scale(1.04);box-shadow:0 0 0 8px rgba(255,77,141,.18)}}
.phone{margin:0 auto;width:100%;max-width:300px;height:300px;border-radius:26px;border:8px solid #1d1640;background:#f7f5ff;overflow:hidden;box-shadow:0 10px 30px rgba(29,22,64,.25)}
@media (min-width:760px){.phone{height:500px}}
.scr{height:100%;padding:12px;color:#1d1640;font-size:.86rem;line-height:1.35;display:flex;flex-direction:column;gap:7px;overflow:hidden}
.scr .hd{font-weight:800;color:#fff;background:linear-gradient(90deg,#6d3cf0,#ff4d8d);margin:-12px -12px 2px;padding:9px 12px}
.scr .rw{background:#fff;border:1px solid #e6e1f7;border-radius:11px;padding:7px 10px;display:flex;justify-content:space-between;gap:6px;align-items:center}
.scr .rw.ok{border-color:#15803d;background:#ecfdf3}.scr .rw.bad{border-color:#dc2626;background:#fef2f2}.scr .rw.hi{border-color:#6d3cf0;box-shadow:0 0 0 3px rgba(109,60,240,.2)}
.scr .bub{background:#fff;border:1px solid #e6e1f7;border-radius:14px 14px 14px 4px;padding:8px 10px;max-width:92%}
.scr .tip{background:#fff3c4;border-radius:10px;padding:6px 9px}.scr .trap{background:#fee2e2;border-radius:10px;padding:6px 9px}
.scr .big{font-size:1.9rem;font-weight:800;text-align:center;color:#6d3cf0;margin:0;padding:0;background:none}
.scr .bar{height:12px;border-radius:6px;background:#e6e1f7;overflow:hidden}.scr .bar i{display:block;height:100%;width:0;transition:width 1.2s ease}
.scr .ntf{background:#1d1640;color:#fff;border-radius:12px;padding:8px 10px;transform:translateY(-140%);transition:transform .6s}
.scr .fx{opacity:0;transform:translateY(8px);transition:opacity .45s,transform .45s}.scr .fx.in{opacity:1;transform:none}
.tour-card{position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;padding:24px max(16px,env(safe-area-inset-right,0px)) 24px max(16px,env(safe-area-inset-left,0px));background:linear-gradient(160deg,#2a0e6b,#6d3cf0 55%,#ff4d8d);color:#fff;text-align:center}
.tc-in{max-width:420px;display:flex;flex-direction:column;align-items:center;gap:10px}
.tc-face{font-size:4.5rem;line-height:1;animation:tbob 2.4s ease-in-out infinite}@keyframes tbob{50%{transform:translateY(-8px)}}
.tc-hi{font-size:1.9rem;font-weight:800;margin:0}.tc-name{font-size:1.15rem;font-weight:800;background:rgba(255,255,255,.15);border-radius:12px;padding:6px 14px;margin:0}
.tc-play{font:inherit;font-size:1.3rem;font-weight:800;border:0;border-radius:18px;padding:18px 28px;margin-top:8px;background:#fff;color:#5b21d6;cursor:pointer;animation:tpulse 1.3s ease-in-out infinite}
.tc-read{color:#fff;opacity:.85;font-weight:700}
@media (prefers-reduced-motion:reduce){.tc-face,.tc-play,.tour-go.pulse .btn,.tour-hint{animation:none}}
.scr .cbtn{margin-top:auto;text-align:center;font-weight:800;color:#fff;border-radius:12px;padding:11px;background:linear-gradient(90deg,#6d3cf0,#ff4d8d)}
`;

// ▶ 💬 ✈ in the header (owner 2026-12-24): YouTube, the course's WhatsApp Channel (else the bot) and Telegram channel
// (else the bot) — an exam page passes its slug
const YT_URL = 'https://www.youtube.com/@NksEducation2323';
const WA_CH = { 'mh-scholarship-4': '0029VbEFtV64Y9luWGmv8B3M', 'mh-scholarship-7': '0029VbEmMXiGpLHOxhoa8n00', 'aissee-6': '0029VbEI0OJF1YlWzWNmlV1Q',
  'mahatet-1': '0029VbEE98K9mrGj3rtDFG2S', 'mahatet-2-ms': '0029VbEE98K9mrGj3rtDFG2S', 'mahatet-2-ss': '0029VbEE98K9mrGj3rtDFG2S', 'mht-cet': '0029VbEB60LKgsNv0dMke533' };
const TG_CH = { 'mahatet-1': 'NksTETpaper1', 'mahatet-2-ms': 'NKsMahaTET2MS', 'mahatet-2-ss': 'NKsTET2SS', 'mh-scholarship-4': 'NKs4thScholarship', 'mh-scholarship-7': 'NKs7thScholarship', 'aissee-6': 'NKsSainikSchool', 'mht-cet': 'NKsMHTCET' };
const ICON = {
  yt: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4" fill="#ff0000"/><path d="M10 9l5 3-5 3z" fill="#fff"/></svg>',
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" fill="#25d366"/><path d="M8.6 7.4c.2-.4.5-.4.7-.4h.6c.2 0 .4 0 .6.5l.8 1.9c.1.2 0 .4-.1.6l-.5.6c-.1.2-.2.3 0 .6.4.7 1 1.4 1.7 2 .8.6 1.4.9 1.8 1.1.2.1.4.1.5-.1l.7-.9c.2-.2.3-.2.6-.1l1.8.9c.3.1.4.2.4.4 0 .5-.2 1.2-.7 1.6-.5.4-1.3.7-2.3.4-1.1-.3-2.6-1-3.9-2.2-1.4-1.2-2.3-2.6-2.6-3.6-.4-1.1 0-2.2.6-2.8z" fill="#fff"/></svg>',
  tg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#229ed9"/><path d="M6.5 11.8l9.6-3.7c.4-.2.9.1.7.8l-1.6 7.6c-.1.5-.5.7-.9.4l-2.5-1.8-1.2 1.2c-.1.1-.3.2-.5.2l.2-2.6 4.6-4.2c.2-.2 0-.3-.3-.1l-5.7 3.6-2.4-.8c-.5-.2-.5-.5.1-.8z" fill="#fff"/></svg>',
};
const socialLinks = slug => {
  const wa = WA_CH[slug] ? `https://whatsapp.com/channel/${WA_CH[slug]}` : `https://wa.me/919226719313?text=${encodeURIComponent('Free test')}`;
  const tg = `https://t.me/${TG_CH[slug] || 'NKsEduOrbitBot'}`;
  return `<a class="so" href="${YT_URL}" rel="noopener" target="_blank" title="YouTube" aria-label="YouTube">${ICON.yt}</a>` +
    `<a class="so" href="${esc(wa)}" rel="noopener" target="_blank" title="WhatsApp" aria-label="WhatsApp">${ICON.wa}</a>` +
    `<a class="so" href="${tg}" rel="noopener" target="_blank" title="Telegram" aria-label="Telegram">${ICON.tg}</a>`;
};
function shell({ title, description, canonical, body, jsonld = [], promo = false, tour = false, slug = '' }) {
  return `<!doctype html>
<html lang="mr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${SITE}/icons/icon-512.png">
<meta name="theme-color" content="#5b21d6">
<link rel="icon" type="image/png" sizes="192x192" href="/icons/icon-192.png">
<link rel="apple-touch-icon" href="/icons/icon-192.png">
<style>${CSS}</style>
${jsonld.map(j => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body>
<header class="top"><div class="wrap">
  <a class="brand" href="/"><img src="/icons/icon-72.png" alt="" width="34" height="34">${BRAND}</a>
  <nav class="nav"><a href="/exams">सर्व परीक्षा</a>${socialLinks(slug)}<a class="app" href="/student-app/">App उघडा</a></nav>
</div></header>
<main class="wrap">
${body}
</main>
<footer><div class="wrap">
  <p>© ${new Date().getFullYear()} ${BRAND} · Kolhapur, Maharashtra · <a href="mailto:nkseducation60@gmail.com">nkseducation60@gmail.com</a></p>
  <p><a href="/exams">परीक्षा</a><a href="${PLAY}" rel="noopener">Google Play वर App</a><a href="/get-app.html">App</a><a href="/contact-us.html">संपर्क</a><a href="/privacy-policy.html">Privacy</a><a href="/terms-and-conditions.html">Terms</a><a href="/refund-policy.html">Refund</a></p>
</div></footer>
${promo ? '<script src="/site/promo.js" defer></script>' : ''}${tour ? '<script src="/site/tour.js" defer></script>' : ''}
<script>document.querySelectorAll('[data-days-to]').forEach(function(el){var t=new Date(el.getAttribute('data-days-to')+'T00:00:00'),n=new Date();n.setHours(0,0,0,0);var d=Math.round((t-n)/864e5);el.textContent=d>0?'⏰ '+d+' दिवस बाकी':d===0?'⏰ आज':'';});</script>
</body>
</html>`;
}

// what the canvas animation gets (no secrets — only what the page already says)
function promoData(e) {
  const nd = nextDate(e);
  const mode = e.animation || 'auto';
  if (mode === 'none') return null;
  const sample = (e.samples || [])[0] || null;
  const d = {
    name: e.name, benefit: e.benefit || '', cls: e.class_label || '',
    date: nd ? isoDay(nd.date) : '', dateLabel: nd ? nd.label : '',
    q: mode === 'days' ? null : sample, cta: e.batch ? '▶ आधी Free Test द्या' : '📲 App मध्ये मोफत सराव',
  };
  if (mode === 'days' && !d.date) d.q = sample;   // no date yet → show the question instead
  if (mode === 'question' && !sample) d.q = null;
  return d;
}

// 🎙️ "या course मध्ये काय मिळतं" — the talking tour (owner 2026-12-19): the teacher reads each part aloud
// (/site/tour.js), the phone on the side shows a small example screen for that part, the last button opens the test.
// The words are real text in the HTML (Google reads them too); the screens are drawn by tour.js.
// what the side phone shows, by course: example lessons, subjects (analytics) and the paper's clock / marks (महा-Test)
const TOUR_LESSONS = { 4: ['संख्याज्ञान', 'बेरीज-वजाबाकी', 'अपूर्णांक', 'मापन'], 5: ['अपूर्णांक', 'रोमन अंक', 'कोन', 'सरासरी'], 6: ['अपूर्णांक', 'रोमन अंक', 'कोन', 'सरासरी'], 7: ['पूर्णांक संख्या', 'अपूर्णांक', 'कोन', 'समीकरण'], 8: ['परिमेय संख्या', 'घातांक', 'समांतर रेषा', 'बहुपदी'] };
const TOUR_LESSON = { 4: 'अपूर्णांक', 5: 'अपूर्णांक', 6: 'अपूर्णांक', 7: 'पूर्णांक संख्या', 8: 'परिमेय संख्या' };
function tourSection(e, fl) {
  const cls = +((String(e.class_label || e.name || '').match(/\d+/) || [])[0] || 0);
  const lesson = TOUR_LESSON[cls] || 'एखादा धडा';
  const nmms = /nmms/i.test(`${e.slug} ${e.name}`), sch = !nmms && /scholarship|शिष्यवृत्ती/i.test(`${e.slug} ${e.name}`), sainik = /aissee|sainik|सैनिक/i.test(`${e.slug} ${e.name}`);
  const exam = nmms ? 'परीक्षेच्या दिवशी 3 तास, 180 प्रश्न आणि घड्याळावर नजर'
    : sch ? 'परीक्षेच्या दिवशी दोन पेपर, प्रत्येकी 75 प्रश्न, 90 मिनिटं आणि घड्याळावर नजर'
    : sainik ? 'परीक्षेच्या दिवशी 125 प्रश्न, 300 गुण, अडीच तास आणि घड्याळावर नजर' : 'परीक्षेच्या दिवशी पूर्ण पेपर, ठरलेला वेळ आणि घड्याळावर नजर';
  const lessons = TOUR_LESSONS[cls] || [];
  const subjects = sainik ? ['गणित', 'बुद्धिमत्ता', 'भाषा', 'सामान्य ज्ञान'] : sch ? ['गणित', 'बुद्धिमत्ता', 'मराठी', 'इंग्रजी'] : ['गणित', 'बुद्धिमत्ता', 'विज्ञान', 'इतिहास'];
  const paper = nmms ? { clock: '3:00:00', total: 180, score: 142 } : sch ? { clock: '1:30:00', total: 150, score: 118 } : sainik ? { clock: '2:30:00', total: 300, score: 236 } : { clock: '', total: 0, score: 0 };
  // owner 2026-12-19: English / Semi medium parents get this same Marathi page — it tells them the course is in their medium too
  const media = sch ? 'मराठी, सेमी इंग्रजी आणि English' : sainik ? 'मराठी आणि English' : '';
  const data = { name: e.name, media, cls: e.class_label || '', level: cls, benefit: e.benefit || '', lesson, lessons, subjects, paper };
  const go = fl ? freeButtons(e, fl, '✅ माहिती वाचली — आता Test द्या') : `<a class="btn" href="${esc(appLink(e))}" rel="noopener">📲 App डाउनलोड करा — मोफत</a>`;
  const part = (k, h, body) => `<section class="tp" data-s="${k}"><h3>${h}</h3>${body}</section>`;
  const ul = a => `<ul>${a.map(([b, t]) => `<li><b>${b}</b>${t ? ` ${t}` : ''}</li>`).join('')}</ul>`;
  const gain = t => `<p class="gain">👉 <b>फायदा:</b> ${t}</p>`;
  return `<h2 id="tour">📱 या course मध्ये काय मिळतं</h2>
<div class="tour" data-tour="${esc(JSON.stringify(data))}">
  <div class="tour-text">
    <div class="tour-bar"><span class="tour-hint" hidden>🔊 आवाज ऐकण्यासाठी screen वर कुठेही एकदा टॅप करा</span><a class="tour-skip" href="#tour-go">थेट Test →</a></div>
    ${part('hello', '👋 नमस्कार', `<p>नमस्कार 🙏 मी ${BRAND} ची Digital Teacher. पुढची काही मिनिटं मी तुम्हाला सांगते की ${esc(e.name)} च्या तयारीत आमचा course मुलांना कशी मदत करतो. शेवटी तुमच्या मुलाची free test आहे.</p>${media ? `<p>हा course <b>${media}</b> माध्यमात आहे. तुमच्या मुलाच्या माध्यमात tests, उकल आणि Digital Teacher मिळतात.</p>` : ''}`)}
    ${part('lessons', '📚 1. धडेवार tests: पाठ्यपुस्तकाप्रमाणे, एक एक धडा', `<p>बहुतेक मुलं थेट पूर्ण पेपर सोडवायला घेतात. त्यात 30–40 गुण येतात आणि ती निराश होतात. कारण कोणता धडा कच्चा आहे हेच कळत नाही.</p>
<p>आमच्याकडे प्रत्येक धड्यासाठी वेगळ्या tests आहेत. पाठ्यपुस्तकात जो धडा आहे, त्याच धड्यावर, त्याच क्रमाने.</p>
${ul([[`शाळेत "${esc(lesson)}" शिकवली की`, 'त्याच आठवड्यात त्याच धड्याची test द्यायची.'], ['एक धडा पक्का झाला की पुढचा धडा.', 'पाया आपोआप मजबूत होतो.'], ['प्रत्येक धड्यात सोप्या प्रश्नांपासून परीक्षेच्या पातळीपर्यंत अनेक प्रकारचे प्रश्न आहेत.', 'त्यामुळे एकच प्रश्न पाठ करून चालत नाही, संकल्पना समजावीच लागते.']])}
${gain('परीक्षेच्या आधी पूर्ण अभ्यासक्रमाचा सराव धडा-धडा करून पूर्ण होतो. एकही धडा मागे राहत नाही.')}`)}
    ${part('solve', '💡 2. प्रत्येक प्रश्नाची उकल: फक्त उत्तर नाही, तर "का"', `<p>Guide मध्ये फक्त उत्तर असतं, जसं "(3)". पण मूल का चुकलं ते त्यात कुठेच नसतं. मग पुढच्या वेळी तेच मूल तसाच प्रश्न पुन्हा चुकतं.</p>
<p>आमच्याकडे प्रत्येक प्रश्नाखाली उकल आहे, जशी एखादा चांगला शिक्षक फळ्यावर समजावतो:</p>
${ul([['पायरी-पायरीने हिशोब:', 'कुठून सुरुवात करायची, पुढे काय करायचं.'], ['सोपी युक्ती:', 'मोठा हिशोब न करता 30 सेकंदांत उत्तर कसं काढायचं, किंवा पर्यायांवरून उत्तर कसं ओळखायचं.'], ['सापळा:', 'या प्रश्नात मुलं नेहमी कुठे चुकतात, आणि ती चूक कशी टाळायची.'], ['आकृती:', 'भूमिती आणि बुद्धिमत्तेच्या प्रश्नांत उत्तर आकृती काढून समजावलं आहे.']])}
${gain('एकदा चुकलेला प्रश्न मूल पुन्हा चुकत नाही. शिकवणी नसतानाही घरी बसून शंका दूर होतात.')}`)}
    ${part('maha', '🏆 3. दर रविवारी महा-Test: खरी परीक्षा, खरा क्रमांक', `<p>रोजच्या छोट्या tests मुळे सराव होतो. पण ${exam}, असं वातावरण असतं. त्याची सवय नसेल तर येणारी उत्तरंही चुकतात.</p>
<p>दर रविवारी महा-Test होते:</p>
${ul([['पूर्ण पेपरसारखी:', 'तेवढेच प्रश्न, तेवढाच वेळ, तसेच विषय.'], ['Test झाल्यावर लगेच result,', 'आणि सगळ्या मुलांमध्ये तुमच्या मुलाचा क्रमांक.'], ['दर आठवड्याला क्रमांक वर जातो का,', 'ते तुम्ही स्वतः पाहू शकता.']])}
${gain('परीक्षेची भीती जाते. वेळेचं नियोजन जमतं, म्हणजे कोणता प्रश्न आधी सोडवायचा आणि कोणता सोडून द्यायचा. आणि क्रमांक बघून मुलं स्वतःहून अभ्यास करू लागतात.')}`)}
    ${part('dt', '🧑‍🏫 4. Digital Teacher: रोज मार्गदर्शन करणारी शिक्षिका', `<p>पालकांची सगळ्यात मोठी अडचण असते: "आज काय अभ्यास करू?" हे मुलाला रोज कोण सांगणार? कामाच्या गडबडीत ते रोज जमत नाही.</p>
<p>App मधली Digital Teacher हे काम रोज करते:</p>
${ul([['रोजचा अभ्यास ठरवते:', 'आज कोणता धडा, कोणती test.'], ['आठवण करते:', 'संध्याकाळी phone वर notification, "आजचा अभ्यास बाकी आहे."'], ['कमकुवत भागावर लक्ष देते:', 'मूल ज्या धड्यात चुकतं, तो धडा पुन्हा सरावाला देते.'], ['परीक्षेपर्यंतचा plan:', 'परीक्षेला किती दिवस उरले, ते पाहून अभ्यासाचा वेग ठरवते.']])}
${gain('अभ्यासात सातत्य येतं. रोज थोडा पण नियमित अभ्यास होतो, आणि शेवटच्या आठवड्यात घाई होत नाही.')}`)}
    ${part('analytics', '📊 5. Analytics: मुलाची प्रगती तुमच्या हातात', `<p>शाळेत वर्षातून 2–3 वेळा गुण कळतात, आणि तेव्हा सुधारायला वेळ उरलेला नसतो.</p>
<p>App मध्ये तुम्हाला कधीही दिसतं:</p>
${ul([['कोणता धडा कच्चा आहे:', 'रंगाने लगेच कळतं.'], ['दर आठवड्याची प्रगती:', 'मागच्या आठवड्यापेक्षा गुण वाढले की कमी झाले.'], ['विषयानुसार चित्र:', 'गणित चांगलं आहे पण बुद्धिमत्तेत मागे, असं अचूक कळतं.'], ['किती tests दिल्या,', 'आणि किती वेळ अभ्यास केला.']])}
${gain('अंदाजाने नाही, तर आकड्यांवरून ठरवता येतं की मुलाला कुठे मदत हवी. पालक म्हणून तुम्हाला मनाची खात्री मिळते.')}`)}
    ${part('offline', '✈️ 6. Internet शिवायही अभ्यास', `<p>गावात net नेहमी चालत नाही, recharge संपतो, किंवा data कमी असतो. त्यामुळे अभ्यास थांबायला नको.</p>
${ul([['एकदा उघडलेल्या tests आणि उकल', 'net नसतानाही चालतात.'], ['App हलकं आहे', 'आणि कमी data वापरतं.'], ['Net आल्यावर', 'result आपोआप जतन होतो.']])}
${gain('कुठेही, कधीही अभ्यास. प्रवासात, गावी गेल्यावर किंवा net बंद असतानाही.')}`)}
    ${part('end', '🤝 थोडक्यात', `<p>शिकवणीला रोज 1–2 तास जाणं-येणं आणि हजारो रुपये फी, त्याऐवजी घरीच, रोज 15 मिनिटं, आणि प्रत्येक प्रश्नाचं स्पष्टीकरण. शिक्षक, परीक्षा आणि प्रगतीचा अहवाल हे तिन्ही एकाच app मध्ये.</p>
<p>${fl ? 'आता खालची free test द्या. 10 मिनिटं लागतात, login नाही. Result आणि उकल बघा, आणि मग ठरवा.' : 'App मोफत download करा आणि सराव सुरू करा.'}</p>`)}
    <div class="tour-go" id="tour-go">${go}</div>
  </div>
  <div class="tour-side" aria-hidden="true"><div class="phone"><div class="scr"></div></div></div>
</div>
<div class="tour-card" id="tour-card" hidden><div class="tc-in">
  <div class="tc-face">👩‍🏫</div><p class="tc-hi">नमस्कार 🙏</p><p class="tc-name">${esc(e.name)}</p>
  <p>या course मध्ये मुलांना काय मिळतं, ते 2 मिनिटांत ऐका. शेवटी free test आहे.</p>
  <button type="button" class="tc-play">▶ माहिती ऐका (2 मिनिटं)</button>
  <a href="#tour" class="tc-read">आवाज नको, थेट वाचतो →</a>
</div></div>`;
}

// 🎙️ the talking tour for grown-ups (owner 2026-12-24): MAHA TET (D.Ed / B.Ed candidates) and MHT-CET (11th–12th
// students) — the same 8 parts and side-phone screens as the children's tour, but "तुम्ही" words, the real lessons of
// the app's course, the real paper (TET: 150 प्रश्न / 150 मिनिटं; CET: 200 गुण / 3 तास) and a question of that exam.
const TET_TOUR = {
  'mahatet-1': { lessons: ['बाल विकास व विकासाच्या अवस्था', 'वर्णविचार व शुद्धलेखन', 'संख्याज्ञान', 'प्राचीन भारत'], subjects: ['बालमानसशास्त्र', 'मराठी', 'English', 'गणित'], sub: 'बालमानसशास्त्र, मराठी, English, गणित आणि परिसर अभ्यास' },
  'mahatet-2-ms': { lessons: ['बाल विकास व विकासाच्या अवस्था', 'संख्या, करणी व घातांक', 'गती, बल, दाब व कार्य', 'वर्णविचार व शुद्धलेखन'], subjects: ['बालमानसशास्त्र', 'गणित', 'विज्ञान', 'भाषा'], sub: 'बालमानसशास्त्र, मराठी, English, गणित आणि विज्ञान' },
  'mahatet-2-ss': { lessons: ['बाल विकास व विकासाच्या अवस्था', 'प्राचीन भारत: हडप्पा ते गुप्त', 'पृथ्वी, अक्षवृत्ते-रेखावृत्ते', 'भारतीय संविधान'], subjects: ['बालमानसशास्त्र', 'इतिहास', 'भूगोल', 'नागरिकशास्त्र'], sub: 'बालमानसशास्त्र, मराठी, English, इतिहास, भूगोल आणि नागरिकशास्त्र' },
};
function grownTour(e, fl, kind) {
  const tet = kind === 'tet', T = TET_TOUR[e.slug] || TET_TOUR['mahatet-1'];
  const data = tet
    ? { name: e.name, cls: e.class_label || '', lesson: T.lessons[0], lessons: T.lessons, subjects: T.subjects, paper: { clock: '2:30:00', total: 150, score: 112 },
        sq: { h: 'योग्य पर्याय निवडा:', q: 'मुलं सर्वात चांगलं कसं शिकतात?', o: ['पाठांतर करून', 'कृतीतून, स्वतः करून', 'शिक्षेच्या भीतीने', 'फक्त ऐकून'],
          s: ['① रचनावाद: मूल स्वतः करून आपलं ज्ञान रचतं', '② म्हणून उत्तर: <b>कृतीतून, स्वतः करून</b>'], tip: '⚡ युक्ती: बालकेंद्रित, कृतीयुक्त पर्याय बहुधा बरोबर असतो', trap: '⚠️ सापळा: पाठांतर, शिक्षा हे पर्याय अध्यापनशास्त्रात चूक' } }
    : { name: e.name, cls: e.class_label || '', lesson: 'Rotational Dynamics', lessons: ['Rotational Dynamics', 'Solid State', 'Matrices', 'Molecular Basis of Inheritance'], subjects: ['Physics', 'Chemistry', 'Maths', 'Biology'], paper: { clock: '3:00:00', total: 200, score: 152 },
        sq: { h: 'Physics:', q: '20 m/s वेगाने जाणारी गाडी 5 s मध्ये थांबते. मंदन किती?', o: ['2 m/s²', '4 m/s²', '5 m/s²', '100 m/s²'],
          s: ['① a = (v − u) / t = (0 − 20) / 5', '② a = −4 m/s² → मंदन <b>4 m/s²</b>'], tip: '⚡ युक्ती: "थांबते" म्हणजे शेवटचा वेग v = 0', trap: '⚠️ सापळा: 20 × 5 = 100 केलं तर चूक' } };
  const go = fl ? freeButtons(e, fl, '✅ माहिती वाचली — आता Test द्या') : `<a class="btn" href="${esc(appLink(e))}" rel="noopener">📲 App डाउनलोड करा — मोफत</a>`;
  const part = (k, h, body) => `<section class="tp" data-s="${k}"><h3>${h}</h3>${body}</section>`;
  const ul = a => `<ul>${a.map(([b, t]) => `<li><b>${b}</b>${t ? ` ${t}` : ''}</li>`).join('')}</ul>`;
  const gain = t => `<p class="gain">👉 <b>फायदा:</b> ${t}</p>`;
  const P = tet ? {
    who: `${esc(e.name)} च्या तयारीत आमचा course तुम्हाला कशी मदत करतो. शेवटी तुमची free test आहे.`,
    media: '<p>हा course <b>मराठी आणि English</b> माध्यमात आहे. तुमच्या माध्यमात tests, उकल, notes आणि Digital Teacher मिळतात.</p>',
    lessons: [`<p>TET मध्ये ${T.sub} असे विषय आहेत, आणि प्रत्येक विषयात अनेक घटक. बहुतेक जण थेट जुने पेपर सोडवतात. गुण कमी आले की कोणता घटक कच्चा आहे हेच कळत नाही.</p>
<p>आमच्याकडे प्रत्येक घटकाच्या वेगळ्या tests आहेत, आणि प्रत्येक घटकाच्या 4 पातळ्या: सोपी, मध्यम, कठीण आणि मिक्स.</p>`,
      ul([[`"${esc(T.lessons[0])}" सारखा एक घटक घ्या,`, 'आधी त्याच्या notes वाचा, मग त्याच घटकाची test द्या.'], ['प्रत्येक घटकात अनेक प्रकारचे प्रश्न आहेत,', 'मागच्या पेपरांसारखे आणि नवीन पद्धतीचे सुद्धा.'], ['एक घटक पक्का झाला की पुढचा.', 'अभ्यासक्रमाचा एकही घटक सुटत नाही.']]),
      'परीक्षेआधी पूर्ण अभ्यासक्रम घटक-घटक करून पक्का होतो. कुठला भाग कच्चा आहे ते लगेच दिसतं.'],
    solve: ['<p>उत्तर-सूचीत फक्त "(2)" असतं. पण बाकीचे पर्याय का चूक आहेत ते कळलं नाही तर पुढच्या वेळी तसाच प्रश्न पुन्हा चुकतो. बालमानसशास्त्रात तर हे सगळ्यात जास्त होतं.</p><p>आमच्याकडे प्रत्येक प्रश्नाखाली उकल आहे:</p>',
      ul([['बरोबर उत्तर का,', 'आणि बाकीचे पर्याय का चूक, दोन्ही.'], ['सिद्धांत आणि नाव:', 'पियाजे, वायगॉट्स्की, कोहलबर्ग असे प्रश्नात कोणता सिद्धांत लपला आहे ते.'], ['सोपी युक्ती:', 'गणित आणि भाषेच्या प्रश्नांत वेळ वाचवणारी पद्धत.'], ['सापळा:', 'परीक्षार्थी नेहमी कुठे चुकतात, आणि ती चूक कशी टाळायची.']]),
      'एकदा चुकलेला प्रश्न पुन्हा चुकत नाही. क्लासला न जाता घरीच प्रत्येक शंका दूर होते.'],
    maha: ['<p>परीक्षेच्या दिवशी 150 प्रश्न, 150 मिनिटं आणि OMR sheet. सराव नसेल तर शेवटचे प्रश्न वेळेअभावी सुटतात.</p><p>दर रविवारी महा-Test होते:</p>',
      ul([['खऱ्या पेपरसारखी:', 'तेवढेच प्रश्न, तेवढाच वेळ, तसेच विषय.'], ['लगेच result,', 'आणि सगळ्या परीक्षार्थींमध्ये तुमचा क्रमांक.'], ['विषयवार गुण,', 'म्हणजे कोणत्या विषयात किती गुण गेले ते.']]),
      'वेळेचं नियोजन जमतं, परीक्षेचा ताण जातो, आणि दर आठवड्याला आपली तयारी किती झाली ते आकड्यांत दिसतं.'],
    dt: ['<p>नोकरी, घर आणि अभ्यास सांभाळताना "आज काय वाचू?" हेच ठरत नाही, आणि दिवस निघून जातात.</p><p>App मधली Digital Teacher हे काम रोज करते:</p>',
      ul([['रोजचा अभ्यास ठरवते:', 'आज कोणता घटक, कोणती test.'], ['notes वाचून शिकवते:', 'प्रत्येक घटकाच्या notes आवाजात, फळ्यावर लिहिल्यासारख्या.'], ['कमकुवत घटकावर लक्ष देते:', 'जिथे चुका होतात तो घटक पुन्हा सरावाला देते.'], ['परीक्षेपर्यंतचा plan:', 'किती दिवस उरले ते पाहून अभ्यासाचा वेग ठरवते.']]),
      'रोज थोडा पण नियमित अभ्यास होतो, आणि शेवटच्या आठवड्यात घाई होत नाही.'],
    analytics: ['<p>किती अभ्यास झाला आणि अजून किती बाकी आहे, याचा अंदाजच येत नाही.</p><p>App मध्ये तुम्हाला कधीही दिसतं:</p>',
      ul([['कोणता घटक कच्चा आहे:', 'रंगाने लगेच कळतं.'], ['दर आठवड्याची प्रगती:', 'गुण वाढले की कमी झाले.'], ['विषयानुसार चित्र:', 'बालमानसशास्त्र चांगलं पण गणितात मागे, असं अचूक कळतं.']]),
      'अंदाजाने नाही, तर आकड्यांवरून ठरवता येतं की कुठे जास्त वेळ द्यायचा.'],
    offline: 'कुठेही, कधीही अभ्यास. प्रवासात, शाळेच्या मधल्या सुट्टीत किंवा net बंद असतानाही.',
    end: '<p>क्लासला रोज जाणं-येणं आणि हजारो रुपये फी, त्याऐवजी घरीच, रोज थोडा वेळ, आणि प्रत्येक प्रश्नाचं स्पष्टीकरण. Notes, tests, महा-Test आणि प्रगतीचा अहवाल हे सगळं एकाच app मध्ये.</p>',
  } : {
    who: 'MHT-CET च्या तयारीत आमचा course विद्यार्थ्यांना कशी मदत करतो. शेवटी free test आहे.',
    media: '<p>हा course <b>English medium</b> मध्ये आहे: प्रश्न, उकल आणि notes English मध्ये, बोर्डाच्या पुस्तकांतल्या शब्दांत. <b>PCM</b> (Engineering) आणि <b>PCB</b> (Pharmacy, Agriculture) दोन्ही आहेत.</p>',
    lessons: ['<p>MHT-CET चा अभ्यासक्रम 11वी आणि 12वी दोन्हीचा आहे, आणि बहुतेक प्रश्न 12वीतून येतात. बहुतेक विद्यार्थी थेट mock tests देतात. गुण कमी आले की कोणता धडा कच्चा आहे हेच कळत नाही.</p><p>आमच्याकडे प्रत्येक धड्याच्या वेगळ्या tests आहेत, आणि प्रत्येक धड्याच्या 4 पातळ्या: सोपी, मध्यम, कठीण आणि मिक्स.</p>',
      ul([['शाळेत किंवा कॉलेजमध्ये "Rotational Dynamics" शिकवला की', 'त्याच आठवड्यात त्याच धड्याची test द्यायची.'], ['प्रत्येक धड्याच्या notes:', 'सूत्रं, व्याख्या आणि सोडवलेली उदाहरणं.'], ['Physics, Chemistry आणि Maths किंवा Biology', 'सगळे धडे, बोर्डाच्या क्रमाने.']]),
      'बोर्ड परीक्षा आणि CET दोन्हीची तयारी एकाच वेळी होते, आणि एकही धडा मागे राहत नाही.'],
    solve: ['<p>फक्त उत्तर पाहिलं तर कोणतं सूत्र आणि कोणती पायरी चुकली ते कळत नाही. मग तसाच प्रश्न पुन्हा चुकतो.</p><p>आमच्याकडे प्रत्येक प्रश्नाखाली उकल आहे:</p>',
      ul([['पायरी-पायरीने हिशोब:', 'कोणतं सूत्र, आणि त्यात कोणते आकडे.'], ['सोपी युक्ती:', 'CET मध्ये वेळ कमी असतो. पर्यायांवरून किंवा units वरून उत्तर लवकर कसं ओळखायचं.'], ['सापळा:', 'units, चिन्ह किंवा सूत्रात विद्यार्थी नेहमी कुठे चुकतात.']]),
      'एकदा चुकलेला प्रश्न पुन्हा चुकत नाही. Tuition शिवाय घरीच शंका दूर होतात.'],
    maha: ['<p>परीक्षेच्या दिवशी 3 तास, 200 गुण, आणि Maths किंवा Biology साठी वेगळा 90 मिनिटांचा भाग. सराव नसेल तर वेळ पुरत नाही.</p><p>दर रविवारी महा-Test होते:</p>',
      ul([['खऱ्या पेपरसारखी:', 'तेवढेच प्रश्न, तेवढाच वेळ, तसेच विषय.'], ['लगेच result,', 'आणि सगळ्या विद्यार्थ्यांमध्ये तुमचा क्रमांक.'], ['विषयवार गुण:', 'Physics, Chemistry आणि Maths किंवा Biology मध्ये किती गुण गेले.']]),
      'वेळेचं नियोजन जमतं, परीक्षेची भीती जाते, आणि क्रमांक बघून अभ्यासाला जोर येतो.'],
    dt: ['<p>12वी, बोर्ड, practicals आणि CET हे सगळं एकाच वर्षी असतं. "आज कोणता धडा?" हेच ठरत नाही.</p><p>App मधली Digital Teacher हे काम रोज करते:</p>',
      ul([['रोजचा अभ्यास ठरवते:', 'आज कोणता धडा, कोणती test.'], ['notes वाचून शिकवते:', 'प्रत्येक धड्याच्या notes आवाजात.'], ['कमकुवत धड्यावर लक्ष देते:', 'जिथे चुका होतात तो धडा पुन्हा सरावाला देते.'], ['परीक्षेपर्यंतचा plan:', 'किती दिवस उरले ते पाहून वेग ठरवते.']]),
      'रोज थोडा पण नियमित अभ्यास होतो, आणि शेवटच्या महिन्यात घाई होत नाही.'],
    analytics: ['<p>बोर्डाच्या गुणांवरून CET ची तयारी किती झाली ते कळत नाही.</p><p>App मध्ये कधीही दिसतं:</p>',
      ul([['कोणता धडा कच्चा आहे:', 'रंगाने लगेच कळतं.'], ['दर आठवड्याची प्रगती:', 'गुण वाढले की कमी झाले.'], ['विषयानुसार चित्र:', 'Chemistry चांगली पण Physics मध्ये मागे, असं अचूक कळतं.']]),
      'अंदाजाने नाही, तर आकड्यांवरून ठरवता येतं की कुठे जास्त वेळ द्यायचा. पालकांनाही प्रगती दिसते.'],
    offline: 'कुठेही, कधीही अभ्यास. कॉलेजच्या प्रवासात किंवा net बंद असतानाही.',
    end: '<p>हजारो रुपयांच्या क्लासऐवजी घरीच, रोज थोडा वेळ, आणि प्रत्येक प्रश्नाचं स्पष्टीकरण. Notes, धडेवार tests, महा-Test आणि प्रगतीचा अहवाल हे सगळं एकाच app मध्ये.</p>',
  };
  return `<h2 id="tour">📱 या course मध्ये काय मिळतं</h2>
<div class="tour" data-tour="${esc(JSON.stringify(data))}">
  <div class="tour-text">
    <div class="tour-bar"><span class="tour-hint" hidden>🔊 आवाज ऐकण्यासाठी screen वर कुठेही एकदा टॅप करा</span><a class="tour-skip" href="#tour-go">थेट Test →</a></div>
    ${part('hello', '👋 नमस्कार', `<p>नमस्कार 🙏 मी ${BRAND} ची Digital Teacher. पुढची काही मिनिटं मी सांगते की ${P.who}</p>${P.media}`)}
    ${part('lessons', tet ? '📚 1. घटकवार tests: एक एक घटक, 4 पातळ्या' : '📚 1. धडेवार tests: 11वी–12वी, एक एक धडा', P.lessons[0] + P.lessons[1] + gain(P.lessons[2]))}
    ${part('solve', '💡 2. प्रत्येक प्रश्नाची उकल: फक्त उत्तर नाही, तर "का"', P.solve[0] + P.solve[1] + gain(P.solve[2]))}
    ${part('maha', '🏆 3. दर रविवारी महा-Test: खरी परीक्षा, खरा क्रमांक', P.maha[0] + P.maha[1] + gain(P.maha[2]))}
    ${part('dt', '🧑‍🏫 4. Digital Teacher: रोज मार्गदर्शन', P.dt[0] + P.dt[1] + gain(P.dt[2]))}
    ${part('analytics', '📊 5. Analytics: तुमची प्रगती आकड्यांत', P.analytics[0] + P.analytics[1] + gain(P.analytics[2]))}
    ${part('offline', '✈️ 6. Internet शिवायही अभ्यास', `${ul([['एकदा उघडलेल्या tests, notes आणि उकल', 'net नसतानाही चालतात.'], ['App हलकं आहे', 'आणि कमी data वापरतं.'], ['Net आल्यावर', 'result आपोआप जतन होतो.']])}${gain(P.offline)}`)}
    ${part('end', '🤝 थोडक्यात', `${P.end}<p>${fl ? 'आता खालची free test द्या. 10 मिनिटं लागतात, login नाही. Result आणि उकल बघा, आणि मग ठरवा.' : 'App मोफत download करा आणि सराव सुरू करा.'}</p>`)}
    <div class="tour-go" id="tour-go">${go}</div>
  </div>
  <div class="tour-side" aria-hidden="true"><div class="phone"><div class="scr"></div></div></div>
</div>
<div class="tour-card" id="tour-card" hidden><div class="tc-in">
  <div class="tc-face">👩‍🏫</div><p class="tc-hi">नमस्कार 🙏</p><p class="tc-name">${esc(e.name)}</p>
  <p>या course मध्ये तुम्हाला काय मिळतं, ते 2 मिनिटांत ऐका. शेवटी free test आहे.</p>
  <button type="button" class="tc-play">▶ माहिती ऐका (2 मिनिटं)</button>
  <a href="#tour" class="tc-read">आवाज नको, थेट वाचतो →</a>
</div></div>`;
}
// which tour a page gets: children's exams the parents' tour; MAHA TET and MHT-CET the grown-up one; others none yet
const tourFor = (e, fl) => /^mahatet/.test(e.slug) ? grownTour(e, fl, 'tet') : e.slug === 'mht-cet' ? grownTour(e, fl, 'cet') : e.group === 'exam' || e.group === 'senior' ? '' : tourSection(e, fl);

function patternTable(e) {
  const rows = lines(e.pattern).map(l => l.split('|').map(c => c.trim()));
  if (!rows.length) return '';
  const head = ['भाग', 'प्रश्न', 'गुण', 'वेळ'];
  const used = head.map((_, i) => rows.some(r => r[i]));
  const th = head.filter((_, i) => used[i]).map(h => `<th>${h}</th>`).join('');
  const tr = rows.map(r => `<tr>${head.map((_, i) => used[i] ? `<td>${esc(r[i] || '')}</td>` : '').join('')}</tr>`).join('');
  return `<div class="tablebox"><table><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>`;
}

export function examPage(e, { preview = false } = {}) {
  const url = `${SITE}/exams/${e.slug}`;
  const nd = nextDate(e);
  const fl = freeLink(e);
  const pd = promoData(e);
  const title = `${e.name} — पात्रता, पेपर पद्धत, अभ्यासक्रम आणि तयारी | ${BRAND}`;
  const description = [e.purpose, e.benefit && `फायदा: ${e.benefit}.`, fl && 'आधी Free Test द्या.'].filter(Boolean).join(' ').slice(0, 160);
  const faq = (e.faq || []).filter(f => f.q && f.a);
  const dates = (e.dates || []).filter(d => d.label);
  const body = `
<p class="crumb"><a href="/">मुख्यपृष्ठ</a> › <a href="/exams">परीक्षा</a> › ${esc(e.name)}</p>
<div class="hero">
  <div>
    <h1>${esc(e.name)}: संपूर्ण माहिती आणि तयारी</h1>
    ${e.full_name && e.full_name !== e.name ? `<p class="full">पूर्ण नाव: <b>${esc(e.full_name)}</b></p>` : ''}
    <div class="chips">${e.class_label ? `<span class="chip">🎓 ${esc(e.class_label)}</span>` : ''}${e.benefit ? `<span class="chip gold">🏆 ${esc(e.benefit)}</span>` : ''}</div>
    ${e.purpose ? `<p>${esc(e.purpose)}</p>` : ''}
    <div class="card cta">
      ${nd ? `<div><b>${esc(nd.label)}:</b> ${esc(fmtDate(nd.date))} <span class="days" data-days-to="${isoDay(nd.date)}"></span></div>` : ''}
      ${fl ? `${freeButtons(e, fl, "▶ आधी Free Test द्या")}<span class="note">Login नाही · लगेच Result आणि क्रमांक · प्रत्येक उत्तराची युक्ती</span>`
           : `<b>📲 NKs EduOrbit app मध्ये मोफत सराव सुरू करा</b><a class="btn" href="${esc(appLink(e))}" rel="noopener">📲 App डाउनलोड करा — मोफत</a><span class="note">धडानिहाय tests · प्रत्येक उत्तराचे कारण · Digital Teacher</span>`}
    </div>
  </div>
  ${pd ? `<canvas class="promo" width="720" height="720" aria-hidden="true" data-promo="${esc(JSON.stringify(pd))}"></canvas>` : ''}
</div>

<h2>📅 महत्त्वाच्या तारखा</h2>
${dates.length ? `<div class="tablebox"><table><tbody>${dates.map(d => `<tr><th>${esc(d.label)}</th><td>${d.date ? esc(fmtDate(d.date)) : 'अजून जाहीर नाही'}${d.note ? ` <span class="note">(${esc(d.note)})</span>` : ''}</td></tr>`).join('')}</tbody></table></div>`
  : '<p>या वर्षीच्या तारखा अजून जाहीर झालेल्या नाहीत. जाहीर होताच इथे दिसतील.</p>'}

${lines(e.eligibility).length ? `<h2>✅ पात्रता</h2><ul>${lines(e.eligibility).map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}
${e.pattern ? `<h2>📝 पेपरची रचना</h2>${patternTable(e)}` : ''}
${lines(e.syllabus).length ? `<h2>📚 अभ्यासक्रम</h2><ul>${lines(e.syllabus).map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}

${tourFor(e, fl)}

${faq.length ? `<h2>❓ नेहमीचे प्रश्न</h2>${faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}` : ''}

<p class="note">${e.official_url ? `अधिकृत माहिती: <a href="${esc(e.official_url)}" rel="noopener nofollow" target="_blank">${esc(e.official_url.replace(/^https:\/\//, '').replace(/\/$/, ''))}</a>. ` : ''}${e.verified_on ? `ही माहिती ${esc(fmtDate(e.verified_on))} रोजी तपासली. ` : ''}अंतिम निर्णयासाठी नेहमी अधिकृत अधिसूचना पाहा.</p>
${preview ? '<p class="note" style="color:#b91c3c;font-weight:700">PREVIEW — अजून publish झालेलं नाही.</p>' : ''}`;
  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'मुख्यपृष्ठ', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'परीक्षा', item: `${SITE}/exams` },
      { '@type': 'ListItem', position: 3, name: e.name, item: url },
    ] },
  ];
  if (faq.length) jsonld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  return shell({ title, description, canonical: url, body, jsonld, promo: !!pd, tour: true, slug: e.slug });
}

function examCard(e) {
  const nd = nextDate(e), fl = freeLink(e);
  return `<article class="card exam" data-group="${esc(e.group || 'school')}">
  <h3><a href="/exams/${esc(e.slug)}">${esc(e.name)}</a></h3>
  <div class="chips">${e.class_label ? `<span class="chip">🎓 ${esc(e.class_label)}</span>` : ''}${e.benefit ? `<span class="chip gold">🏆 ${esc(e.benefit)}</span>` : ''}</div>
  ${nd ? `<div class="note">${esc(nd.label)}: ${esc(fmtDate(nd.date))} <span class="days" data-days-to="${isoDay(nd.date)}"></span></div>` : ''}
  <div class="row"><a class="btn alt" href="/exams/${esc(e.slug)}">माहिती</a>${fl ? `<a class="btn" href="${esc(fl)}">▶ Free Test</a>` : `<a class="btn" href="${esc(appLink(e))}" rel="noopener">📲 App</a>`}</div>
</article>`;
}
const GROUPS = [['school', '🏫 शाळा स्तर (4थी–8वी)'], ['senior', '🎓 11वी–12वी'], ['exam', '🎯 स्पर्धा परीक्षा (MAHA TET …)']];

export function hubPage(exams) {
  const body = `
<p class="crumb"><a href="/">मुख्यपृष्ठ</a> › परीक्षा</p>
<h1>स्पर्धा परीक्षा: माहिती, पेपर पद्धत आणि Free Tests</h1>
<p>शिष्यवृत्ती, नवोदय, सैनिक स्कूल, NMMS पासून JEE, NEET, MHT-CET, CUET आणि NDA पर्यंत — प्रत्येक परीक्षेची पात्रता, पेपरची रचना, अभ्यासक्रम आणि तयारी.</p>
${GROUPS.map(([g, t]) => { const list = exams.filter(e => (e.group || 'school') === g); return list.length ? `<h2>${t}</h2><div class="grid">${list.map(examCard).join('')}</div>` : ''; }).join('')}`;
  const jsonld = [{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: exams.map((e, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/exams/${e.slug}`, name: e.name })) }];
  return shell({ title: `स्पर्धा परीक्षा — NMMS, शिष्यवृत्ती, नवोदय, JEE, NEET | ${BRAND}`, description: 'शिष्यवृत्ती, NMMS, नवोदय, सैनिक स्कूल, JEE, NEET, MHT-CET, CUET, NDA — पात्रता, पेपर पद्धत, अभ्यासक्रम आणि Free Tests.', canonical: `${SITE}/exams`, body, jsonld });
}

// "/" — the one master page: tabs by level, each exam links to its own page
export function landingPage(exams) {
  const groups = GROUPS.filter(([g]) => exams.some(e => (e.group || 'school') === g));
  const body = `
<section class="big">
  <h1>4थी ते 12वी: स्पर्धा परीक्षांची तयारी, आधी मोफत Test</h1>
  <p>NMMS, शिष्यवृत्ती, नवोदय, सैनिक स्कूल, JEE, NEET आणि इतर परीक्षा — प्रश्न, प्रत्येक उत्तराची युक्ती, दर रविवारी महा-Test आणि क्रमांक. Notes आणि स्वाध्याय उत्तरं पण.</p>
  <p style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" style="background:#fff;color:#5b21d6" href="/student-app/">▶ App उघडा</a><a class="btn alt" style="background:transparent;color:#fff;border-color:#fff" href="${PLAY}" rel="noopener">▶️ Google Play वर App</a></p>
</section>
<h2>तुमची परीक्षा निवडा</h2>
<div class="tabs" role="tablist" aria-label="परीक्षा">
  <button class="tab" role="tab" type="button" data-g="all" aria-selected="true">सर्व</button>
  ${groups.map(([g, t]) => `<button class="tab" role="tab" type="button" data-g="${g}" aria-selected="false">${t}</button>`).join('')}
</div>
<div class="grid" id="exam-grid">${exams.map(examCard).join('')}</div>
<p><a href="/exams">सर्व परीक्षांची यादी →</a></p>
<h2>का ${BRAND}?</h2>
<div class="feat">
  <div class="card">✅ <b>आधी Free Test</b><br>Login नाही, फॉर्म नाही.</div>
  <div class="card">💡 <b>युक्तीसह उत्तरं</b><br>प्रत्येक प्रश्नाचं सोपं स्पष्टीकरण.</div>
  <div class="card">🏆 <b>महा-Test आणि क्रमांक</b><br>दर रविवारी पूर्ण पेपरसारखा.</div>
  <div class="card">📚 <b>Notes आणि स्वाध्याय</b><br>Guide ची गरज नाही.</div>
</div>
<script>(function(){
  try{ if (matchMedia('(display-mode: standalone)').matches) { location.replace('/student-app/'); return; } }catch(e){}
  var tabs=document.querySelectorAll('.tab'),cards=document.querySelectorAll('#exam-grid .exam');
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(x){x.setAttribute('aria-selected',String(x===t));});
    var g=t.getAttribute('data-g');cards.forEach(function(c){c.hidden=g!=='all'&&c.getAttribute('data-group')!==g;});
  });});
})();</script>`;
  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'Organization', name: BRAND, url: `${SITE}/`, logo: `${SITE}/icons/icon-512.png`, email: 'nkseducation60@gmail.com', sameAs: [PLAY], address: { '@type': 'PostalAddress', addressLocality: 'Kolhapur', addressRegion: 'Maharashtra', addressCountry: 'IN' } },
    { '@context': 'https://schema.org', '@type': 'WebSite', name: BRAND, alternateName: ['Nks EduOrbit', 'NKS Edu Orbit', 'nkseduorbit'], url: `${SITE}/` },
    { '@context': 'https://schema.org', '@type': 'MobileApplication', name: 'Nks EduOrbit', operatingSystem: 'ANDROID', applicationCategory: 'EducationalApplication', image: `${SITE}/icons/icon-512.png`, installUrl: PLAY, url: PLAY, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }, publisher: { '@type': 'Organization', name: BRAND } },
  ];
  return shell({ title: `${BRAND} — NMMS, शिष्यवृत्ती, नवोदय, JEE, NEET तयारी · Free Test`, description: '4थी ते 12वी: NMMS, शिष्यवृत्ती, नवोदय, सैनिक स्कूल, JEE, NEET, MHT-CET — प्रश्न, युक्ती, महा-Test आणि क्रमांक. आधी मोफत Test द्या.', canonical: `${SITE}/`, body, jsonld });
}

export function sitemap(exams) {
  const day = d => (d ? new Date(d) : new Date()).toISOString().slice(0, 10);
  const newest = exams.reduce((t, e) => Math.max(t, new Date(e.verified_on || 0).getTime()), 0);
  const urls = [
    [`${SITE}/`, day(newest || null)], [`${SITE}/exams`, day(newest || null)],
    ...exams.map(e => [`${SITE}/exams/${e.slug}`, day(e.verified_on)]),
    [`${SITE}/get-app.html`, null], [`${SITE}/contact-us.html`, null],
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, d]) => `  <url><loc>${esc(u)}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`;
}

export function robots() {
  return `User-agent: *\nAllow: /\nDisallow: /admin-app/\nDisallow: /admin\nDisallow: /teacher-portal/\nDisallow: /dist-admin/\nDisallow: /dist-student/\nDisallow: /site-build/\n\nSitemap: ${SITE}/sitemap.xml\n`;
}
