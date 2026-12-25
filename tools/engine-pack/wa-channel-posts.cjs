// 📣 WhatsApp Channel posts (owner 2026-12-24): WhatsApp has no API to post in a Channel, so this makes a week of ready
// posts the team copies: per channel per day a morning POLL (question + 4 options, each with its own copy button — the
// WhatsApp poll form takes them one by one) and an evening ANSWER post (the answer, "why" only in the app, the links).
// The questions come from the ENGINE PACK only (the app's own generators — nothing invented here), text-only MCQs that
// fit a WhatsApp poll (question ≤ 255, option ≤ 100 letters), every day a different lesson.
//   node tools/engine-pack/wa-channel-posts.cjs [--from 2026-12-25] [--days 7] [--out FILE.html]
const { fs, path, FILES, ROOT } = require('./common.cjs');
const vm = require('vm');
const A = process.argv.slice(2), arg = (k, d) => { const i = A.indexOf('--' + k); return i < 0 ? d : (A[i + 1] && !A[i + 1].startsWith('--') ? A[i + 1] : true); };
const IST = 19800000, DAY = 864e5, istDay = ms => new Date(ms + IST).toISOString().slice(0, 10);
const FROM = String(arg('from', istDay(Date.now() + DAY))), DAYS = Math.max(1, Math.min(14, +arg('days', 7)));
const OUT = path.resolve(String(arg('out', path.join(__dirname, 'wa-out', `wa-channels-${FROM}.html`))));
const DEV = /[ऀ-ॿ]/;
const PLAY = 'https://play.google.com/store/apps/details?id=com.nkseduorbit.student', BOT = '919226719313', YT = 'https://www.youtube.com/@NksEducation2323';

// the 5 channels (owner 2026-12-24); TET and MHT-CET take their papers in turn, one per day
const CHANNELS = [
  { id: 'sch4', name: 'NKs EduOrbit – 4थी शिष्यवृत्ती', courses: ['sch4-mr'], bot: 'Free test - 4th Scholarship', lang: 'mr' },
  { id: 'sch7', name: 'NKs EduOrbit – 7वी शिष्यवृत्ती', courses: ['sch7-mr'], bot: 'Free test - 7th Scholarship', lang: 'mr' },
  { id: 'ais', name: 'NKs EduOrbit – सैनिक स्कूल (AISSEE)', courses: ['aissee6-mr'], bot: 'Free test - Sainik School', lang: 'mr' },
  { id: 'tet', name: 'NKs EduOrbit – MAHA TET', courses: ['tet1-mr', 'tet2ms-mr', 'tet2ss-mr'], bot: 'Free test - Maha TET', lang: 'mr' },
  { id: 'cet', name: 'NKs EduOrbit – MHT-CET', courses: ['mhtpcm-en', 'mhtpcb-en'], bot: 'Free test - MHT CET', lang: 'en' },
];
const PAPER = { 'tet1-mr': 'पेपर 1', 'tet2ms-mr': 'पेपर 2 गणित-विज्ञान', 'tet2ss-mr': 'पेपर 2 सामाजिक शास्त्रे', 'mhtpcm-en': 'PCM', 'mhtpcb-en': 'PCB' };

function hash(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = hash(seed); return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function loadEngine() {
  const ctx = { console: { log() {}, warn() {}, error: console.error }, Math, Date, JSON, setTimeout, clearTimeout, Buffer, btoa, atob, TextEncoder, encodeURIComponent, unescape, escape };
  ctx.window = ctx; ctx.self = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
  for (const f of FILES) { try { vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: path.basename(f) }); } catch (e) { console.error('LOAD', path.basename(f), e.message); } }
  if (!ctx.ENGINE) throw new Error('engine did not load');
  return ctx.ENGINE;
}
// a question that fits a WhatsApp poll: text only, 4 different options, the key, short enough
function pollQ(q, lang) {
  if (!q || q.type !== 'mcq' || q.image || q.sol_image) return null;
  const L = ['A', 'B', 'C', 'D'];
  if (!L.every(k => q.options?.[k] != null && String(q.options[k]).trim() && !q.option_images?.[k])) return null;
  const clean = s => String(s).replace(/\*\*/g, '').replace(/^⭐\s*/, '').replace(/\s+/g, ' ').trim();
  const o = L.map(k => clean(q.options[k])), a = L.indexOf(q.answer), text = clean(q.question || '');
  if (a < 0 || !text || text.length > 250 || o.some(x => !x || x.length > 95) || new Set(o).size < 4) return null;
  if (/<img|\$\$|\\\(|\[img|<\/?[a-z]/i.test(text + o.join(''))) return null;
  if (lang === 'en' && DEV.test(text + o.join(''))) return null;
  return { q: text, o, a };
}
async function dayQuestion(E, ch, course, day, used) {
  const { COURSES } = require(path.join(ROOT, 'TeachingBoard-backend/src/utils/engineCourses.js'));
  const c = COURSES.find(x => x.key === course), lang = c.lang === 'en' ? 'en' : 'mr';
  const subjects = E.catalog(c.exam)[0].subjects.filter(s => s.lessons.length && !(lang === 'en' && s.subject === 'मराठी'));
  const r = rng(`wac|${course}|${day}`);
  for (let k = 0; k < 40; k++) {
    const s = subjects[Math.floor(r() * subjects.length)], les = s.lessons[Math.floor(r() * s.lessons.length)];
    if (used.les.has(course + les.name) && k < 30) continue;
    let qs = []; try { qs = await E.make({ exam: c.exam, subject: s.subject, lessons: [les.name], count: 12, level: 2, lang, seed: `wac|${course}|${day}|${les.name}|${k}` }); } catch { qs = []; }
    const q = qs.map(x => pollQ(x, lang)).find(x => x && !used.q.has(x.q));
    if (!q) continue;
    used.q.add(q.q); used.les.add(course + les.name);
    return { ...q, course, lang, subject: lang === 'en' ? (s.subject_en || s.subject) : s.subject, lesson: lang === 'en' ? (les.name_en || les.name) : les.name };
  }
  return null;
}
const N = ['A', 'B', 'C', 'D'];
function posts(ch, d, q) {
  const en = q.lang === 'en', code = `${q.course}-ch`;
  const bot = `https://wa.me/${BOT}?text=${encodeURIComponent(`${ch.bot} (WA ${code})`)}`;
  const app = `${PLAY}&referrer=${encodeURIComponent(`utm_source=wa_channel&utm_campaign=${q.course}`)}`;
  const head = PAPER[q.course] ? ` (${PAPER[q.course]})` : '';
  const pollTitle = (en ? `❓ ${q.subject}${head}: ` : `❓ ${q.subject}${head}: `) + q.q;
  const morning = en
    ? `🌅 Today's question — ${q.lesson}\nVote below 👇 The answer comes at 7 pm.`
    : `🌅 आजचा प्रश्न — ${q.lesson}\nखाली उत्तर निवडा 👇 बरोबर उत्तर संध्याकाळी 7 वाजता.`;
  const evening = en ? [
    `✅ Answer to today's question: (${N[q.a]}) ${q.o[q.a]}`, '', `❓ ${q.q}`, '',
    `💡 Why this answer, the trick and the trap — with unlimited questions on "${q.lesson}" — in the NKs EduOrbit app:`, app, '',
    `📝 Free test now (no login):`, bot, '', `▶ Solved tests every day on YouTube: ${YT}`,
  ] : [
    `✅ आजच्या प्रश्नाचं उत्तर: (${N[q.a]}) ${q.o[q.a]}`, '', `❓ ${q.q}`, '',
    `💡 हेच उत्तर का, सोपी युक्ती आणि सापळा — आणि "${q.lesson}" वर अमर्याद प्रश्न — NKs EduOrbit app मध्ये:`, app, '',
    `📝 आत्ताच मोफत टेस्ट (login नाही):`, bot, '', `▶ रोज सोडवलेल्या टेस्ट YouTube वर: ${YT}`,
  ];
  return { pollTitle: pollTitle.slice(0, 255), options: q.o.map((x, i) => `${N[i]}) ${x}`.slice(0, 100)), morning, evening: evening.join('\n') };
}
const esc = s => String(s ?? '').replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const box = (label, text, big) => `<div class="cp"><div class="lb">${label}<button type="button" data-c>📋 Copy</button></div><pre${big ? ' class="big"' : ''}>${esc(text)}</pre></div>`;

(async () => {
  const E = loadEngine(), days = [...Array(DAYS)].map((_, i) => new Date(Date.parse(FROM + 'T00:00:00Z') + i * DAY).toISOString().slice(0, 10));
  const used = {}, plan = [];
  for (const [di, d] of days.entries()) {
    const row = { d, ch: [] };
    for (const ch of CHANNELS) {
      const course = ch.courses[di % ch.courses.length]; used[ch.id] = used[ch.id] || { q: new Set(), les: new Set() };
      const q = await dayQuestion(E, ch, course, d, used[ch.id]);
      if (!q) { console.log('⚠', ch.id, d, 'no question'); continue; }
      row.ch.push({ ch, q, p: posts(ch, d, q) });
    }
    plan.push(row); console.log(d, row.ch.map(x => `${x.ch.id}:${x.q.course}`).join(' '));
  }
  const MR = { weekday: 'long', day: 'numeric', month: 'long' };
  const html = `<!doctype html><html lang="mr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>WhatsApp Channel posts</title>
<style>:root{--bg:#f4f6fb;--card:#fff;--ink:#16203a;--mut:#5a6480;--line:#e3e7f2;--v:#128c7e}@media (prefers-color-scheme:dark){:root{--bg:#10141f;--card:#1a2030;--ink:#e8ecf6;--mut:#9aa3bb;--line:#2a3247}}
body{margin:0;padding:16px;background:var(--bg);color:var(--ink);font-family:system-ui,'Noto Sans Devanagari','Nirmala UI',sans-serif}main{max-width:900px;margin:auto}
h1{font-size:22px}h2{font-size:18px;margin:26px 0 8px;border-bottom:2px solid var(--v);padding-bottom:4px}.card{background:var(--card);border-radius:14px;padding:14px;margin:10px 0;box-shadow:0 1px 4px #0001}
.card h3{margin:0 0 8px;font-size:15px;color:var(--v)}.cp{margin:8px 0}.lb{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--mut);font-weight:600}
pre{white-space:pre-wrap;word-break:break-word;background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:8px 10px;margin:4px 0 0;font:14px/1.45 system-ui,'Noto Sans Devanagari','Nirmala UI',sans-serif}
button{border:0;border-radius:8px;padding:6px 12px;background:var(--v);color:#fff;font-weight:600;cursor:pointer}button.ok{background:#2e7d32}.opts{display:grid;grid-template-columns:1fr 1fr;gap:6px}@media(max-width:600px){.opts{grid-template-columns:1fr}}
.how{font-size:14px;color:var(--mut)}</style></head><body><main>
<h1>📣 WhatsApp Channel posts · ${esc(days[0])} ते ${esc(days[days.length - 1])}</h1>
<p class="how"><b>सकाळी 8 वाजता:</b> Channel मध्ये 📎 → <b>Poll</b> → "प्रश्न" मध्ये Poll चा प्रश्न, मग A–D पर्याय एक एक copy-paste करा, <b>"Allow multiple answers" बंद</b> ठेवा → Send. मग "सकाळचा संदेश" पाठवा.<br><b>संध्याकाळी 7 वाजता:</b> "संध्याकाळचं उत्तर" copy करून पाठवा.</p>
${plan.map(r => `<h2>📅 ${esc(new Date(r.d + 'T06:00:00Z').toLocaleDateString('mr-IN-u-nu-latn', MR))}</h2>` + r.ch.map(({ ch, q, p }) => `<div class="card"><h3>${esc(ch.name)}${PAPER[q.course] ? ' · ' + esc(PAPER[q.course]) : ''}</h3>
${box('🌅 सकाळ: Poll चा प्रश्न', p.pollTitle)}<div class="opts">${p.options.map((o, i) => box('पर्याय ' + N[i], o)).join('')}</div>
${box('🌅 सकाळचा संदेश (poll नंतर)', p.morning)}${box('🌇 संध्याकाळचं उत्तर (7 वाजता)', p.evening, true)}</div>`).join('')).join('')}
</main><script>document.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){var t=b.closest('.cp').querySelector('pre').textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent='✅ Copied';b.className='ok';setTimeout(function(){b.textContent='📋 Copy';b.className='';},1500);}).catch(function(){var r=document.createRange();r.selectNodeContents(b.closest('.cp').querySelector('pre'));var s=getSelection();s.removeAllRanges();s.addRange(r);});};});</script></body></html>`;
  fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, html);
  console.log('→', OUT);
})().catch(e => { console.error(e.stack || e.message); process.exit(1); });
