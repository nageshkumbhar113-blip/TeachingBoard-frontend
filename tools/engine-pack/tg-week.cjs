// 📨 Telegram content builder (owner 2026-12-09): a week of daily 20-mark papers per exam course, made from the ENGINE PACK
// only (the same accurate data as the app; nothing is invented here), plus the PNG cards the bot and the channels post.
//   node tools/engine-pack/tg-week.cjs [--from 2026-12-14] [--days 7] [--out DIR] [--no-cards]
//   node tools/engine-pack/tg-week.cjs --monday --rank https://<rank worker> [--week 20261213]   (the महा-Test top-10 cards)
//   node tools/engine-pack/tg-week.cjs --upload [--out DIR] [--persist-to DIR] [--match REGEX]   → LOCAL wrangler D1 + KV
//   node tools/engine-pack/tg-week.cjs --upload --remote                          → the real Cloudflare account (owner only)
// The questions: a 20-mark paper per course per day (the Mini App test), seeded by course + day, the real paper's weights,
// lessons and kinds varied, text-only MCQs with 4 options, a key and a real reason (goodReason).
// English-medium courses: no मराठी subject and no Devanagari at all. The courses come from the server's registry
// (TeachingBoard-backend/src/utils/engineCourses.js, group 'exam'), so a new exam (TAIT …) appears once it is there.
const { fs, path, FILES, ROOT } = require('./common.cjs');
const vm = require('vm');
const { execFileSync } = require('child_process');
const A = process.argv.slice(2), arg = (k, d) => { const i = A.indexOf('--' + k); return i < 0 ? d : (A[i + 1] && !A[i + 1].startsWith('--') ? A[i + 1] : true); };
const BE = path.join(ROOT, 'TeachingBoard-backend'), WORKER = path.join(BE, 'tg-worker');
const IST = 19800000, DAY = 864e5;
const istDay = ms => new Date(ms + IST).toISOString().slice(0, 10);
const FROM = String(arg('from', istDay(Date.now()))), DAYS = Math.max(1, Math.min(14, +arg('days', 7)));
const OUT = path.resolve(String(arg('out', path.join(__dirname, 'tg-out', FROM))));
const DEV = /[ऀ-ॿ]/;

function hash(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = hash(seed); return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function loadEngine() {
  const ctx = { console: { log() {}, warn() {}, error: console.error }, Math, Date, JSON, setTimeout, clearTimeout, Buffer, btoa, atob, TextEncoder, encodeURIComponent, unescape, escape };
  ctx.window = ctx; ctx.self = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
  for (const f of FILES) { try { vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: path.basename(f) }); } catch (e) { console.error('LOAD', path.basename(f), e.message); } }
  if (!ctx.ENGINE) throw new Error('engine did not load');
  return ctx.ENGINE;
}
function examCourses(E) {
  const { COURSES } = require(path.join(BE, 'src/utils/engineCourses.js'));
  return COURSES.filter(c => (c.group === 'exam' || ['sch4-mr', 'sch7-mr', 'aissee6-mr'].includes(c.key)) && E.catalog(c.exam).length).map((c, i) => ({
    key: c.key, exam: c.exam, lang: c.lang === 'en' ? 'en' : 'mr', ord: i,
    label: `${c.name.replace(/\s*\(.*$/, '')} · ${c.lang === 'en' ? 'English' : 'मराठी'}`,
  }));
}
// the reason: the engine's own explanation without the "उत्तर: X)" line and headings; steps joined; the trick added
function reasonOf(q) {
  const lines = String(q.explanation || '').split('\n').map(s => s.trim()).filter(Boolean)
    .filter(s => !/^(उत्तर|Answer)\s*[:：]/i.test(s) && !/^\*\*.*\*\*$/.test(s)).map(s => s.replace(/^\d+\.\s*/, '').replace(/\*\*/g, ''));
  let w = lines.join('; ');
  if (q.trick) w += (w ? ' · ' : '') + String(q.trick).replace(/\*\*/g, '');
  return w.length > 280 ? w.slice(0, 277).replace(/\s+\S*$/, '') + '…' : w;
}
// a real reason (owner 2026-12-09): more than ~25 characters, and more than the option itself + "this is wrong". The words
// of the reason that are not already in the question or the options, nor verdict words ("योग्य", "this is wrong",
// "अधिकृत उत्तर", TET year / question number), must carry at least ~12 letters: "X — Y" restating the question,
// "official answer: Y" and "(अ) योग्य; (ब) अयोग्य" are left out.
const tok = s => String(s || '').toLowerCase().split(/[\s"'“”‘’—–\-:;.,()!?·…/=+→×÷|<>[\]{}*]+/).filter(Boolean);
const STOP = new Set(['योग्य', 'अयोग्य', 'बरोबर', 'चूक', 'चुकीचे', 'चुकीचा', 'हे', 'आहे', 'आहेत', 'उत्तर', 'अधिकृत', 'तपासून', 'official', 'answer', 'correct', 'incorrect', 'wrong', 'right', 'true', 'false', 'this', 'is', 'not', 'the', 'a', 'an', 'tet', 'प्र', 'q', 'p1', 'p2', 'so', 'म्हणून', 'सर्व', 'all', 'and', 'आणि', 'नाही']);
function goodReason(why, o, qtext = '') {
  if (!why || String(why).length < 26) return false;
  const seen = new Set([...tok(qtext), ...o.flatMap(tok)]);
  const rest = tok(why).filter(w => !seen.has(w) && !STOP.has(w) && !/^[\d.½¼¾°%]+$/.test(w) && !/^[अबकडabcdpqrs]$/.test(w) && !/^(i|ii|iii|iv)$/.test(w));
  return rest.length >= 2 && rest.join('').length >= 12;
}
// the day's check: 4 options, a key, a real reason (fails the build if not)
function checkQ(q, lang) {
  return Array.isArray(q.o) && q.o.length === 4 && q.o.every(x => String(x).trim()) && q.a >= 0 && q.a <= 3 && goodReason(q.why, q.o, q.q) && !(lang === 'en' && DEV.test(JSON.stringify(q)));
}
function usable(q, lang) {
  if (!q || q.type !== 'mcq' || q.image || q.sol_image) return null;
  const L = ['A', 'B', 'C', 'D'];
  if (!L.every(k => q.options?.[k] != null && String(q.options[k]).trim() && !q.option_images?.[k])) return null;
  const o = L.map(k => String(q.options[k]).trim()), a = L.indexOf(q.answer), text = String(q.question || '').trim(), why = reasonOf(q);
  if (a < 0 || !text || text.length > 600 || o.some(x => x.length > 160) || new Set(o).size < 4 || !goodReason(why, o, text)) return null;
  if (/<img|\$\$|\\\(|\[img/i.test(text + o.join(''))) return null;
  if (lang === 'en' && DEV.test(text + o.join('') + why)) return null;   // English medium: no Marathi at all
  return { q: text.replace(/^⭐\s*/, '⭐ '), o, a, why, k: String(q.key || '') };
}

// 📝 the 20-mark paper (owner 2026-12-09): the real MAHATET weights — बालमानसशास्त्र, मराठी, English 30 marks each, the
// rest of the 150 shared by the content subjects (P1: गणित 30 + परिसर 30; P2: section 60) — scaled to 20 by largest remainder.
// English medium: no मराठी, the same rule on what is left.
function allocate(subjects, n = 20, exam = '') {
  // the school papers by their own marks (owner 2026-12-24): 4थी / 7वी गणित 50 + बुद्धिमत्ता 50 + the 2 languages 25 each; AISSEE गणित 50, the rest 25
  if (/^(4|7|aissee6)$/.test(String(exam))) { const w = subjects.map(s => (/गणित|Math/i.test(s.subject) ? 50 : /बुद्धिमत्ता|Intelligence/i.test(s.subject) && exam != 'aissee6' ? 50 : 25)); const tot = w.reduce((a, b) => a + b, 0), raw = w.map(x => (x / tot) * n), out = raw.map(Math.floor); let left = n - out.reduce((a, b) => a + b, 0); raw.map((x, i) => [x - Math.floor(x), i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left > 0) { out[i]++; left--; } }); return out; }
  const fixed = s => ['बालमानसशास्त्र', 'मराठी', 'English'].includes(s.subject);
  const f = subjects.filter(fixed), rest = subjects.filter(s => !fixed(s));
  const w = subjects.map(s => (fixed(s) ? 30 : (150 - 30 * 3) / Math.max(1, rest.length)));
  const tot = w.reduce((a, b) => a + b, 0), raw = w.map(x => (x / tot) * n), out = raw.map(Math.floor);
  let left = n - out.reduce((a, b) => a + b, 0);
  raw.map((x, i) => [x - Math.floor(x), i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left > 0) { out[i]++; left--; } });
  void f; return out;
}
async function paperFor(E, c, subjects, day, used) {
  const counts = allocate(subjects, 20, c.exam), out = [];
  for (const [si, s] of subjects.entries()) {
    const r = rng(`tgp|${c.key}|${day}|${s.subject}`), lessons = s.lessons.slice().sort(() => r() - 0.5);
    let got = 0; const kinds = new Set(), kindOf = q => String(q.k || '').split('_').pop();
    for (let k = 0; got < counts[si] && k < lessons.length * 6; k++) {
      const les = lessons[k % lessons.length];
      let qs = [];
      try { qs = await E.make({ exam: c.exam, subject: s.subject, lessons: [les.name], count: 10, level: 3, lang: c.lang, seed: `tgp|${c.key}|${day}|${les.name}|${k}` }); } catch { qs = []; }
      const ok = qs.map(x => usable(x, c.lang)).filter(x => x && !used.q.has(x.q));
      const q = ok.find(x => !kinds.has(kindOf(x))) || (k >= lessons.length ? ok[0] : null);   // a new kind of question first
      if (!q) continue;
      used.q.add(q.q); kinds.add(kindOf(q)); got++;
      out.push({ ...q, s: c.lang === 'en' ? (s.subject_en || s.subject) : s.subject, l: c.lang === 'en' ? (les.name_en || les.name) : les.name });
    }
  }
  return out;
}

// ── the cards (HTML → JPEG with Playwright; system fonts that carry Devanagari) ──
// Owner 2026-12-10: big text that fills the card, centred; NOTHING cut — an 8 % safe margin on every side, lines wrapped by
// the browser's measured width, and render() checks every text box against the safe area (the build fails if one spills).
const FONT = `"Noto Sans Devanagari","Nirmala UI","Mangal","Mukta",system-ui,sans-serif`;
const esc = s => String(s ?? '').replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const BOT = 'NKsEduOrbitBot';
const BG = { blue: 'linear-gradient(160deg,#0b1e3f,#173a6b 60%,#1f7a8c)', fire: 'linear-gradient(160deg,#0b1e3f,#173a6b 55%,#e16b13)', brand: 'linear-gradient(160deg,#2a0f5c,#7b2ff7 45%,#ff3d77 80%,#ff7a18)' };
// one layout for every card: top row (brand + tag) · the content centred in the middle · the footer row; --s scales all text
function card({ key, w = 1080, h = 1080, bg = BG.blue, tag = '', icon = '', kicker = '', title = '', sub = '', big = '', grade = '', rows = null, pill = '' }) {
  const m = Math.round(Math.min(w, h) * 0.085);
  const html = `<!doctype html><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}html{--s:1}body{width:${w}px;height:${h}px;overflow:hidden;font-family:${FONT};color:#fff;background:${bg};padding:${m}px;display:flex;flex-direction:column}
.t{display:block;overflow-wrap:anywhere;word-break:normal;line-height:1.22;min-width:0}
.top{display:flex;justify-content:space-between;gap:20px;font-size:calc(34px*var(--s));opacity:.9;font-weight:700}
.mid{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:calc(22px*var(--s));min-height:0}
.ic{font-size:calc(170px*var(--s));line-height:1}.k{font-size:calc(44px*var(--s));font-weight:700;opacity:.92}
.h{font-size:calc(${rows ? 78 : 92}px*var(--s));font-weight:800;line-height:1.15}.sub{font-size:calc(50px*var(--s));font-weight:600;opacity:.96}
.big{font-size:calc(300px*var(--s));font-weight:800;line-height:1}.big small{font-size:.42em;opacity:.85}.gr{font-size:calc(76px*var(--s));font-weight:800;color:#ffd166}
.rows{width:100%;text-align:left;font-size:calc(42px*var(--s));display:flex;flex-direction:column;gap:calc(8px*var(--s))}.rows .t{display:flex;gap:16px}.rows span{flex:1;min-width:0;overflow-wrap:anywhere}.rows b{margin-left:auto;color:#ffd166;white-space:nowrap}
.foot{display:flex;justify-content:space-between;align-items:center;gap:18px;flex-wrap:wrap;font-size:calc(38px*var(--s));font-weight:700}
.pill{background:#ffd166;color:#1b2430;border-radius:999px;padding:calc(12px*var(--s)) calc(30px*var(--s));font-weight:800}</style><body>
<div class="top"><span class="t">NKs EduOrbit</span><span class="t">${esc(tag)}</span></div>
<div class="mid">${icon ? `<div class="ic t">${icon}</div>` : ''}${kicker ? `<div class="k t">${esc(kicker)}</div>` : ''}${title ? `<div class="h t">${esc(title)}</div>` : ''}${big ? `<div class="big t">${big}</div>` : ''}${grade ? `<div class="gr t">${esc(grade)}</div>` : ''}${sub ? `<div class="sub t">${esc(sub)}</div>` : ''}${rows ? `<div class="rows">${rows.map(r => `<div class="t"><span>${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join('')}</div>` : ''}</div>
<div class="foot"><span class="t">@${BOT}</span>${pill ? `<span class="pill t">${esc(pill)}</span>` : ''}</div></body>`;
  return { key, w, h, m, html };
}
const FEAT = {   // the 7-card series: what the app (its Digital Teacher) does for you
  mr: [['🎓', 'Digital Teacher शिक्षकासारखा शिकवतो', 'नियम, उदाहरण, ट्रिक आणि सापळे — धडा धडा शिकवतो, मग चाचणी घेतो.'], ['🧾', 'खरा पेपर पॅटर्न', 'जुन्या पेपरसारखे प्रश्न, त्याच विभागांत आणि त्याच गुणांत.'], ['♾', 'Unlimited सराव', 'Digital Teacher प्रत्येक धड्यावर नवे प्रश्न देतो, सोपी ते कठीण पातळी.'], ['🎯', 'प्रत्येक उत्तराचे कारण', 'चूक झाली की Digital Teacher लगेच समजावतो: का चुकले आणि बरोबर कसे.'], ['📉', 'कमकुवत धडा', 'Digital Teacher तुमचा कमकुवत धडा स्वतः शोधतो आणि तोच पुन्हा शिकवतो.'], ['🏆', 'रविवारचा महा-Test', 'पूर्ण पेपरसारखा, सकाळी 11 वाजता. पहिला मोफत.'], ['🥇', 'नावासह Rank', 'उमेदवारांमध्ये तुमचा क्रमांक आणि टॉप 10 यादी.']],
  en: [['🎓', 'The Digital Teacher teaches like a teacher', 'The rule, an example, a trick and the traps: lesson by lesson, then a test.'], ['🧾', 'The real paper pattern', 'Questions like the past papers, in the same parts and marks.'], ['♾', 'Unlimited practice', 'The Digital Teacher gives new questions on every lesson, easy to hard.'], ['🎯', 'A reason for every answer', 'When you are wrong, the Digital Teacher explains why at once, and the right way.'], ['📉', 'Your weak lesson', 'The Digital Teacher finds your weak lesson and teaches it again.'], ['🏆', 'The Sunday Maha-Test', 'Like the full paper, at 11 am. The first one is free.'], ['🥇', 'Rank with names', 'Your place among the candidates, and the top 10 list.']],
};
const W = { mr: { app: 'फक्त app मध्ये', test: 'आजची 20 गुणांची मोफत चाचणी', testP: '20 प्रश्न · 20 मिनिटे · प्रत्येक उत्तराचे कारण · नावासह rank', inTg: 'Telegram मध्येच', share: '20 गुणांची मोफत चाचणी', shareP: 'खऱ्या पेपरसारखी चाचणी रोज — गुण, कारणे आणि rank सह. मित्रांसोबत द्या!', start: '📝 चाचणी द्या', sat: 'उद्या सकाळी 11 वाजता महा-Test', satP: 'पूर्ण पेपरसारखा · नावासह rank · पहिला मोफत', top: 'महा-Test टॉप 10', free: '20 गुणांची मोफत चाचणी', below: 'तुमचा rank खाली 👇', maha: 'महा-Test' },
  en: { app: 'Only in the app', test: "Today's free 20-mark test", testP: '20 questions · 20 minutes · a reason for every answer · ranks with names', inTg: 'Right in Telegram', share: 'Free 20-mark test', shareP: 'A test like the real paper every day, with your score, reasons and rank. Take it with friends!', start: '📝 Take the test', sat: 'Maha-Test tomorrow at 11 am', satP: 'like the full paper · ranks with names · the first one free', top: 'Maha-Test top 10', free: 'Free 20-mark test', below: 'Your rank below 👇', maha: 'Maha-Test' } };
function cardsFor(courses) {
  const list = [];
  // 📝 the daily test card per paper (groups, channels): no questions on it — the test is in the Mini App
  for (const c of courses) { const w = W[c.lang]; list.push(card({ key: `test:${c.key}`, bg: BG.brand, tag: '📝', icon: '📝', title: w.test, kicker: c.label, sub: w.testP, pill: w.inTg })); }
  for (const lang of ['mr', 'en']) {
    const w = W[lang];
    FEAT[lang].forEach(([ic, h, p], i) => list.push(card({ key: `feat:${lang}:${i + 1}`, tag: `${i + 1}/7`, icon: ic, title: h, sub: p, pill: w.app })));
    list.push(card({ key: `share:${lang}`, bg: BG.fire, tag: '📝', icon: '📝', title: w.share, sub: w.shareP, pill: w.start }));
    list.push(card({ key: `sat:${lang}`, h: 1350, bg: BG.fire, tag: '🏆', icon: '🏆', title: w.sat, sub: w.satP, pill: w.app }));
  }
  return list;
}
const GRADE = { mr: s => (s >= 18 ? 'उत्कृष्ट! 🌟' : s >= 15 ? 'छान! 👏' : s >= 10 ? 'चांगली सुरुवात 💪' : 'सराव करूया 📚'), en: s => (s >= 18 ? 'Excellent! 🌟' : s >= 15 ? 'Well done! 👏' : s >= 10 ? 'A good start 💪' : "Let's practise 📚") };
function rankCards(courses) {
  const list = [];
  for (const c of courses) for (let s = 0; s <= 20; s++) {
    const w = W[c.lang];
    list.push(card({ key: `rank:${c.key}:${s}`, bg: BG.brand, tag: '🏆', kicker: `${w.free} · ${c.label}`, big: `${s}<small>/20</small>`, grade: GRADE[c.lang](s), pill: w.below }));
  }
  return list;
}
function topCards(courses, tops, week) {
  return courses.filter(c => (tops[c.key] || []).length).map(c => {
    const w = W[c.lang];
    return card({ key: `top:${c.key}:${week}`, h: 1350, bg: BG.fire, tag: `${+week.slice(6)}/${+week.slice(4, 6)}/${week.slice(0, 4)}`, title: `🏆 ${w.top}`, kicker: c.label,
      rows: tops[c.key].slice(0, 10).map((p, i) => [`${i + 1}. ${String(p.name || '')}${p.district ? ', ' + String(p.district) : ''}`, `${p.score}/${p.total}`]), pill: w.app });
  });
}
// the safe-area check (in the page): every text box inside the 8 % margin, no line wider than its box, the content clear of
// the footer. Text is made smaller step by step (--s) only if needed; under 0.6 the card fails.
const FITS = () => {
  const W0 = document.body.clientWidth, H0 = document.body.clientHeight, m = Math.min(document.body.clientWidth, document.body.clientHeight) * 0.08;   // the 8 % safe line (the padding is 8.5 %)
  const bad = [];
  for (const e of document.querySelectorAll('.t')) {
    const r = e.getBoundingClientRect(), rg = document.createRange(); rg.selectNodeContents(e); const tr = rg.getBoundingClientRect();
    if (Math.min(r.left, tr.left) < m || Math.min(r.top, tr.top) < m || Math.max(r.right, tr.right) > W0 - m || Math.max(r.bottom, tr.bottom) > H0 - m || e.scrollWidth > e.clientWidth + 1) bad.push(e.textContent.slice(0, 40) + ` [${[r.left, r.top, r.right, r.bottom, tr.left, tr.top, tr.right, tr.bottom, e.scrollWidth, e.clientWidth].map(Math.round).join(",")} m${Math.round(m)} ${W0}x${H0}]`);
  }
  const mid = document.querySelector('.mid'), foot = document.querySelector('.foot');
  if (mid.scrollHeight > mid.clientHeight + 1 || mid.getBoundingClientRect().bottom > foot.getBoundingClientRect().top + 1) bad.push('content runs into the footer');
  return bad;
};
async function render(cards, dir) {
  let pw; try { pw = require(path.join(ROOT, 'node_modules/playwright')); } catch { console.log('⚠ Playwright not found: cards skipped (the bot then sends text)'); return 0; }
  fs.mkdirSync(dir, { recursive: true });
  const b = await pw.chromium.launch(), fails = [];
  try {
    const p = await b.newPage();
    for (const c of cards) {
      await p.setViewportSize({ width: c.w, height: c.h });
      await p.setContent(c.html, { waitUntil: 'load' });
      // a tall (4:5) card gets larger text to fill it; then smaller step by step only if something does not fit
      let s = c.h > c.w && !c.key.startsWith('top:') ? 1.25 : 1;
      await p.evaluate(v => document.documentElement.style.setProperty('--s', v), s);
      let bad = await p.evaluate(FITS);
      while (bad.length && s > 0.6) { s = Math.round((s - 0.05) * 100) / 100; await p.evaluate(v => document.documentElement.style.setProperty('--s', v), s); bad = await p.evaluate(FITS); }
      if (bad.length) { fails.push(`${c.key}: ${bad.join(' | ')}`); continue; }
      await p.screenshot({ path: path.join(dir, c.key.replace(/:/g, '__') + '.jpg'), type: 'jpeg', quality: 86 });
    }
  } finally { await b.close(); }
  if (fails.length) throw new Error(`cards that do not fit the safe area:\n${fails.join('\n')}`);
  return cards.length;
}
const sq = s => `'${String(s).replace(/'/g, "''")}'`;

async function build() {
  const E = loadEngine(), courses = examCourses(E), papers = {};
  const days = [...Array(DAYS)].map((_, i) => new Date(Date.parse(FROM + 'T00:00:00Z') + i * DAY).toISOString().slice(0, 10));
  for (const c of courses) {
    // the real paper's order: बालमानसशास्त्र, भाषा I, भाषा II, then the content subjects
    const ORD = c.lang === 'en' ? ['बालमानसशास्त्र', 'English'] : ['बालमानसशास्त्र', 'मराठी', 'English'];
    const subjects = E.catalog(c.exam)[0].subjects.filter(s => !(c.lang === 'en' && s.subject === 'मराठी')).filter(s => s.lessons.length)
      .map((s, i) => [ORD.includes(s.subject) ? ORD.indexOf(s.subject) : 10 + i, s]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    const used = { q: new Set(), lessons: new Set() };
    papers[c.key] = {};
    for (const d of days) {
      const p = await paperFor(E, c, subjects, d, used);
      const bad = p.filter(q => !checkQ(q, c.lang));
      if (p.length !== 20 || bad.length) { console.log(`⚠ ${c.key} ${d}: ${p.length} questions, ${bad.length} failed the check — day left out`); continue; }
      papers[c.key][d] = p;
    }
    console.log(`${c.key}: ${Object.keys(papers[c.key]).length} papers of 20 · ${allocate(subjects, 20, c.exam).map((n, i) => subjects[i].subject + ' ' + n).join(', ')}`);
  }
  fs.mkdirSync(OUT, { recursive: true });
  const cards = A.includes('--no-cards') ? [] : [...cardsFor(courses), ...(A.includes('--no-rank') ? [] : rankCards(courses))];
  const sql = ['-- tg-week.cjs ' + FROM + ' (' + DAYS + ' days) — engine pack questions only'];
  for (const c of courses) sql.push(`INSERT OR REPLACE INTO courses (key, label, lang, ord, active) VALUES (${sq(c.key)}, ${sq(c.label)}, ${sq(c.lang)}, ${c.ord}, 1);`);
  for (const [k, ds] of Object.entries(papers)) for (const [d, qs] of Object.entries(ds)) sql.push(`INSERT OR REPLACE INTO papers (course, day, qs) VALUES (${sq(k)}, ${sq(d)}, ${sq(JSON.stringify(qs))});`);
  for (const c of cards) sql.push(`DELETE FROM card_ids WHERE key = ${sq(c.key)};`);   // a new picture → upload it again
  fs.writeFileSync(path.join(OUT, 'content.sql'), sql.join('\n') + '\n');
  fs.writeFileSync(path.join(OUT, 'week.json'), JSON.stringify({ from: FROM, days, courses, papers }, null, 1));
  const n = await render(cards, path.join(OUT, 'cards'));
  console.log(`→ ${OUT}: content.sql (${sql.length - 1} rows), ${n} cards`);
}
async function monday() {
  const rank = String(arg('rank', '')), week = String(arg('week', '')) || (() => { const d = new Date(Date.now() + IST); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 7) % 7)); return d.toISOString().slice(0, 10).replace(/-/g, ''); })();
  if (!rank) throw new Error('--rank <rank worker url> needed');
  const E = loadEngine(), courses = examCourses(E), tops = {};
  for (const c of courses) { try { tops[c.key] = (await fetch(`${rank.replace(/\/+$/, '')}/rank?week=${week}&course=${c.key}`).then(r => r.json())).top || []; } catch { tops[c.key] = []; } }
  const cards = topCards(courses, tops, week);
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'content.sql'), cards.map(c => `DELETE FROM card_ids WHERE key = ${sq(c.key)};`).join('\n') + '\n');
  console.log(`→ ${OUT}: ${await render(cards, path.join(OUT, 'cards'))} top cards (week ${week})`);
}
function upload() {
  const remote = A.includes('--remote'), persist = arg('persist-to', '');
  const where = remote ? ['--remote'] : ['--local', ...(persist ? ['--persist-to', String(persist)] : [])];
  const wr = [path.join(BE, 'wa-worker/node_modules/wrangler/bin/wrangler.js')];
  const run = a => execFileSync(process.execPath, [...wr, ...a, ...where], { cwd: WORKER, stdio: ['ignore', 'pipe', 'pipe'] }).toString();
  const sqlFile = path.join(OUT, 'content.sql');
  if (!fs.existsSync(sqlFile)) throw new Error('nothing built in ' + OUT);
  if (remote) console.log('⚠ uploading to the REAL Cloudflare account');
  run(['d1', 'execute', 'nks-tg', '--file', sqlFile]);
  const dir = path.join(OUT, 'cards'); let n = 0;
  // the pictures in bulk files (≤ 30 MB each): one wrangler call per file instead of one per card
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter(x => x.endsWith('.jpg') && (!arg('match', '') || new RegExp(String(arg('match', ''))).test(x.replace(/__/g, ':')))) : [];
  let batch = [], size = 0;
  const flush = () => { if (!batch.length) return; const f = path.join(OUT, `kv-bulk-${n}.json`); fs.writeFileSync(f, JSON.stringify(batch)); run(['kv', 'bulk', 'put', f, '--binding', 'CARDS']); fs.unlinkSync(f); n += batch.length; batch = []; size = 0; };
  for (const f of files) { const v = fs.readFileSync(path.join(dir, f)).toString('base64'); if (size + v.length > 30e6) flush(); batch.push({ key: f.replace(/\.jpg$/, '').replace(/__/g, ':'), value: v, base64: true }); size += v.length; }
  flush();
  console.log(`uploaded (${remote ? 'remote' : 'local'}): content.sql + ${n} cards`);
}
(async () => {
  if (A.includes('--upload')) return upload();
  if (A.includes('--monday')) return monday();
  return build();
})().catch(e => { console.error(e.message); process.exit(1); });
