// 📨 Telegram content builder (owner 2026-12-09): a week of daily questions per exam course, made from the ENGINE PACK
// only (the same accurate data as the app; nothing is invented here), plus the PNG cards the bot and the channels post.
//   node tools/engine-pack/tg-week.cjs [--from 2026-12-14] [--days 7] [--out DIR] [--no-cards]
//   node tools/engine-pack/tg-week.cjs --monday --rank https://<rank worker> [--week 20261213]   (the महा-Test top-10 cards)
//   node tools/engine-pack/tg-week.cjs --upload [--out DIR] [--persist-to DIR] [--match REGEX]   → LOCAL wrangler D1 + KV
//   node tools/engine-pack/tg-week.cjs --upload --remote                          → the real Cloudflare account (owner only)
// The questions: seeded by course + day (every run the same), 3 different subjects a day, lessons varied over the week,
// only short text-only MCQs (a Telegram poll: question ≤ 250, options ≤ 100 characters; no pictures) that carry a reason.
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
  return COURSES.filter(c => c.group === 'exam' && E.catalog(c.exam).length).map((c, i) => ({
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
function usable(q, lang) {
  if (!q || q.type !== 'mcq' || q.image || q.sol_image) return null;
  const L = ['A', 'B', 'C', 'D'];
  if (!L.every(k => q.options?.[k] != null && String(q.options[k]).trim() && !q.option_images?.[k])) return null;
  const o = L.map(k => String(q.options[k]).trim()), a = L.indexOf(q.answer), text = String(q.question || '').trim(), why = reasonOf(q);
  if (a < 0 || !text || text.length > 250 || o.some(x => x.length > 100) || new Set(o).size < 4 || !why) return null;
  if (/<img|\$\$|\\\(|\[img/i.test(text + o.join(''))) return null;
  if (lang === 'en' && DEV.test(text + o.join('') + why)) return null;   // English medium: no Marathi at all
  return { q: text.replace(/^⭐\s*/, '⭐ '), o, a, why };
}
async function pickQs(E, c, subjects, day, n, used, level = 3) {
  const out = [], r = rng(`tg|${c.key}|${day}`);
  const subs = subjects.slice(), start = Math.floor(r() * subs.length);
  for (let k = 0; out.length < n && k < subs.length * 3; k++) {
    const s = subs[(start + k) % subs.length];
    if (out.some(x => x.s === s.subject) && k < subs.length) continue;   // 3 different subjects first
    const lessons = s.lessons.filter(l => !used.lessons.has(c.key + '|' + l.name));
    const pool = lessons.length ? lessons : s.lessons;
    const les = pool[Math.floor(r() * pool.length)];
    let qs = [];
    try { qs = await E.make({ exam: c.exam, subject: s.subject, lessons: [les.name], count: 12, level, lang: c.lang, seed: `tg|${c.key}|${day}|${les.name}` }); } catch { qs = []; }
    const q = qs.map(x => usable(x, c.lang)).find(x => x && !used.q.has(x.q));
    if (!q) continue;
    used.q.add(q.q); used.lessons.add(c.key + '|' + les.name);
    out.push({ ...q, s: c.lang === 'en' ? (s.subject_en || s.subject) : s.subject, l: c.lang === 'en' ? (les.name_en || les.name) : les.name });
  }
  return out;
}

// ── the cards (HTML → PNG with Playwright; system fonts that carry Devanagari) ──
const FONT = `"Noto Sans Devanagari","Nirmala UI","Mangal","Mukta",system-ui,sans-serif`;
const esc = s => String(s ?? '').replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const shell = (w, h, body, bg = 'linear-gradient(160deg,#0b1e3f,#173a6b 60%,#1f7a8c)') => `<!doctype html><meta charset="utf-8"><style>
*{box-sizing:border-box}body{margin:0;width:${w}px;height:${h}px;font-family:${FONT};color:#fff;background:${bg};display:flex;flex-direction:column;padding:64px 72px}
.brand{font-size:30px;opacity:.85;display:flex;justify-content:space-between}.h{font-size:58px;font-weight:800;line-height:1.2;margin:28px 0 18px}
.q{background:#ffffff14;border-radius:22px;padding:22px 26px;margin:12px 0;font-size:30px;line-height:1.35}.q b{color:#ffd166}.o{font-size:26px;opacity:.92;margin-top:6px}
.foot{margin-top:auto;font-size:32px;display:flex;justify-content:space-between;align-items:center}.pill{background:#ffd166;color:#1b2430;border-radius:999px;padding:12px 26px;font-weight:800}
.big{font-size:150px;line-height:1}.p{font-size:40px;line-height:1.4;opacity:.95}.tr{font-size:30px;margin:6px 0}</style><body>${body}</body>`;
const FEAT = {
  mr: [['📖', 'Notes जे शिकवतात', 'प्रत्येक धडा शिक्षकासारखा: नियम, उदाहरण, ट्रिक आणि सापळे.'], ['🧾', 'खरा पेपर पॅटर्न', 'जुन्या TET पेपरसारखे प्रश्न, त्याच विभागांत आणि त्याच गुणांत.'], ['♾', 'Unlimited सराव', 'प्रत्येक धड्यावर हवे तितके नवे प्रश्न, सोपी ते कठीण पातळी.'], ['🎯', 'अचूकता', 'प्रत्येक उत्तराचे कारण. चूक झाली तर का, ते लगेच.'], ['📉', 'कमकुवत धडा', 'app तुमचा कमकुवत धडा स्वतः शोधते आणि तोच सराव देते.'], ['🏆', 'रविवारचा महा-Test', '150 प्रश्न, 150 मिनिटे, सकाळी 11 वाजता. पहिला मोफत.'], ['🥇', 'नावासह Rank', 'महाराष्ट्रातील उमेदवारांमध्ये तुमचा क्रमांक, टॉप 10 यादी.']],
  en: [['📖', 'Notes that teach', 'Every lesson like a teacher: the rule, an example, a trick and the traps.'], ['🧾', 'The real paper pattern', 'Questions like the past TET papers, in the same parts and marks.'], ['♾', 'Unlimited practice', 'As many new questions as you want on every lesson, easy to hard.'], ['🎯', 'Accuracy', 'A reason for every answer. When you are wrong, you see why at once.'], ['📉', 'Your weak lesson', 'The app finds your weak lesson and gives you practice on it.'], ['🏆', 'The Sunday Maha-Test', '150 questions, 150 minutes, at 11 am. The first one is free.'], ['🥇', 'Rank with names', 'Your place among the candidates, and the top 10 list.']],
};
const W = { mr: { app: 'फक्त app मध्ये', day: 'आजचे 3 प्रश्न', ans: 'उत्तरे आणि कारण 👉 @', share: 'रोजचा मोफत सराव', shareP: '3 प्रश्न रोज, उत्तर आणि कारणासह. मित्रांसोबत सराव करा!', start: '▶ सुरू करा', sat: 'उद्या सकाळी 11 वाजता', satP: '150 प्रश्न · नावासह rank · पहिला मोफत', top: 'महा-Test टॉप 10', d: 'दिवस' }, en: { app: 'Only in the app', day: "Today's 3 questions", ans: 'Answers and reasons 👉 @', share: 'Free daily practice', shareP: '3 questions a day, with answers and reasons. Practise with friends!', start: '▶ Start', sat: 'Tomorrow at 11 am', satP: '150 questions · ranks with names · the first one free', top: 'Maha-Test top 10', d: 'Day' } };
const BOT = 'NKsEduOrbitBot';
function cardsFor(courses, daily) {
  const list = [];
  for (const c of courses) for (const [day, qs] of Object.entries(daily[c.key] || {})) {
    const w = W[c.lang];
    list.push({ key: `grp:${c.key}:${day}`, w: 1080, h: 1350, html: shell(1080, 1350, `<div class="brand"><span>NKs EduOrbit</span><span>${esc(day.split('-').reverse().join('/'))}</span></div>
      <div class="h">🗓 ${w.day}<div style="font-size:34px;font-weight:600;opacity:.85">${esc(c.label)}</div></div>
      ${qs.map((q, i) => `<div class="q"><b>${i + 1}.</b> <span style="white-space:pre-line">${esc(q.q)}</span>${q.o.map((o, j) => `<div class="o">${'ABCD'[j]}) ${esc(o)}</div>`).join('')}</div>`).join('')}
      <div class="foot"><span>${w.ans}${BOT}</span></div>`) });
  }
  for (const lang of ['mr', 'en']) {
    const w = W[lang];
    FEAT[lang].forEach(([ic, h, p], i) => list.push({ key: `feat:${lang}:${i + 1}`, w: 1080, h: 1080, html: shell(1080, 1080, `<div class="brand"><span>NKs EduOrbit</span><span>${i + 1}/7</span></div><div class="big" style="margin-top:60px">${ic}</div><div class="h">${esc(h)}</div><div class="p">${esc(p)}</div><div class="foot"><span>@${BOT}</span><span class="pill">${w.app}</span></div>`) }));
    list.push({ key: `share:${lang}`, w: 1080, h: 1080, html: shell(1080, 1080, `<div class="brand"><span>NKs EduOrbit</span><span>TET</span></div><div class="big" style="margin-top:60px">📚</div><div class="h">${w.share}</div><div class="p">${w.shareP}</div><div class="foot"><span>@${BOT}</span><span class="pill">${w.start}</span></div>`, 'linear-gradient(160deg,#0b1e3f,#173a6b 55%,#e16b13)') });
    list.push({ key: `sat:${lang}`, w: 1080, h: 1350, html: shell(1080, 1350, `<div class="brand"><span>NKs EduOrbit</span><span>🏆</span></div><div class="big" style="margin-top:90px">🏆</div><div class="h">${lang === 'en' ? 'Maha-Test' : 'महा-Test'}<br>${w.sat}</div><div class="p">${w.satP}</div><div class="foot"><span>@${BOT}</span><span class="pill">${w.app}</span></div>`, 'linear-gradient(160deg,#0b1e3f,#173a6b 60%,#e16b13)') });
  }
  return list;
}
function topCards(courses, tops, week) {
  return courses.filter(c => (tops[c.key] || []).length).map(c => {
    const w = W[c.lang];
    return { key: `top:${c.key}:${week}`, w: 1080, h: 1350, html: shell(1080, 1350, `<div class="brand"><span>NKs EduOrbit</span><span>${+week.slice(6)}/${+week.slice(4, 6)}/${week.slice(0, 4)}</span></div><div class="h">🏆 ${w.top}<div style="font-size:34px;font-weight:600;opacity:.85">${esc(c.label)}</div></div>
      ${tops[c.key].slice(0, 10).map((p, i) => `<div class="tr">${i + 1}. ${esc(String(p.name || '').slice(0, 24))}${p.district ? ', ' + esc(String(p.district).slice(0, 20)) : ''} — <b style="color:#ffd166">${p.score}/${p.total}</b></div>`).join('')}
      <div class="foot"><span>@${BOT}</span><span class="pill">${w.app}</span></div>`, 'linear-gradient(160deg,#0b1e3f,#173a6b 60%,#e16b13)') };
  });
}
async function render(cards, dir) {
  let pw; try { pw = require(path.join(ROOT, 'node_modules/playwright')); } catch { console.log('⚠ Playwright not found: cards skipped (the bot then sends text)'); return 0; }
  fs.mkdirSync(dir, { recursive: true });
  const b = await pw.chromium.launch();
  try {
    const p = await b.newPage();
    for (const c of cards) {
      await p.setViewportSize({ width: c.w, height: c.h });
      await p.setContent(c.html, { waitUntil: 'load' });
      // a long question (match the pairs …): smaller letters until the card fits
      await p.evaluate(h => { let f = 30; while (document.documentElement.scrollHeight > h && f > 16) { f -= 2; document.querySelectorAll('.q').forEach(e => { e.style.fontSize = f + 'px'; }); document.querySelectorAll('.o').forEach(e => { e.style.fontSize = (f - 4) + 'px'; }); } }, c.h);
      await p.screenshot({ path: path.join(dir, c.key.replace(/:/g, '__') + '.png') });
    }
  } finally { await b.close(); }
  return cards.length;
}
const sq = s => `'${String(s).replace(/'/g, "''")}'`;

async function build() {
  const E = loadEngine(), courses = examCourses(E), daily = {}, intro = {};
  const days = [...Array(DAYS)].map((_, i) => new Date(Date.parse(FROM + 'T00:00:00Z') + i * DAY).toISOString().slice(0, 10));
  for (const c of courses) {
    const subjects = E.catalog(c.exam)[0].subjects.filter(s => !(c.lang === 'en' && s.subject === 'मराठी')).filter(s => s.lessons.length);
    const used = { q: new Set(), lessons: new Set() };
    daily[c.key] = {};
    for (const d of days) {
      const qs = await pickQs(E, c, subjects, d, 3, used);
      if (qs.length === 3) daily[c.key][d] = qs; else console.log(`⚠ ${c.key} ${d}: only ${qs.length} questions`);
    }
    intro[c.key] = await pickQs(E, c, subjects, 'intro|' + FROM, 5, used);
    console.log(`${c.key}: ${Object.keys(daily[c.key]).length} days, intro ${intro[c.key].length}`);
  }
  fs.mkdirSync(OUT, { recursive: true });
  const cards = A.includes('--no-cards') ? [] : cardsFor(courses, daily);
  const sql = ['-- tg-week.cjs ' + FROM + ' (' + DAYS + ' days) — engine pack questions only'];
  for (const c of courses) sql.push(`INSERT OR REPLACE INTO courses (key, label, lang, ord, active) VALUES (${sq(c.key)}, ${sq(c.label)}, ${sq(c.lang)}, ${c.ord}, 1);`);
  for (const [k, ds] of Object.entries(daily)) for (const [d, qs] of Object.entries(ds)) sql.push(`INSERT OR REPLACE INTO daily (course, day, qs) VALUES (${sq(k)}, ${sq(d)}, ${sq(JSON.stringify(qs))});`);
  for (const [k, qs] of Object.entries(intro)) if (qs.length === 5) sql.push(`INSERT OR REPLACE INTO intro (course, week, qs) VALUES (${sq(k)}, ${sq(FROM)}, ${sq(JSON.stringify(qs))});`);
  for (const c of cards) sql.push(`DELETE FROM card_ids WHERE key = ${sq(c.key)};`);   // a new picture → upload it again
  fs.writeFileSync(path.join(OUT, 'content.sql'), sql.join('\n') + '\n');
  fs.writeFileSync(path.join(OUT, 'week.json'), JSON.stringify({ from: FROM, days, courses, daily, intro }, null, 1));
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
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir).filter(x => x.endsWith('.png') && (!arg('match', '') || new RegExp(String(arg('match', ''))).test(x.replace(/__/g, ':')))) : []) { run(['kv', 'key', 'put', '--binding', 'CARDS', f.replace(/\.png$/, '').replace(/__/g, ':'), '--path', path.join(dir, f)]); n++; }
  console.log(`uploaded (${remote ? 'remote' : 'local'}): content.sql + ${n} cards`);
}
(async () => {
  if (A.includes('--upload')) return upload();
  if (A.includes('--monday')) return monday();
  return build();
})().catch(e => { console.error(e.message); process.exit(1); });
