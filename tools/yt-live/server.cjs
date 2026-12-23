// 📺 NKs Live Class (owner 2026-12-15): a page on the owner's PC that OBS streams to YouTube, fully automatic.
// The schedule (settings.json) says which course goes live when; at that time this server starts OBS streaming,
// the page (public/live.html) runs 20 questions of that course (question → exam timer → answer → the teacher explains
// on the board → every 5: subscribe / app / QR break), and at the end OBS stops. YouTube live chat is read WITHOUT an
// API key (the public live-chat page, like a viewer's browser), so viewers' A/B/C/D answers show on screen.
// Nothing here touches the production database. Run:  node server.cjs   (or START-LIVE.cmd)
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto'), { spawn, execSync } = require('child_process');
const ROOT = path.resolve(__dirname, '../..'), PUB = path.join(__dirname, 'public'), CACHE = path.join(__dirname, 'cache');
const PORT = 4990;
fs.mkdirSync(CACHE, { recursive: true });
const log = (...a) => console.log(new Date().toLocaleTimeString('en-IN'), ...a);

// ── settings ──
const SFILE = path.join(__dirname, 'settings.json'), STFILE = path.join(__dirname, 'state.json');
const readJ = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } };
const settings = () => readJ(SFILE, {});
const state = { progress: readJ(STFILE, {}) };   // slotId → question index (a reload resumes there)
const saveState = () => fs.writeFileSync(STFILE, JSON.stringify(state.progress));

// ── the courses (one list for the app, the server and this page) ──
const { COURSES } = require(path.join(ROOT, 'TeachingBoard-backend/src/utils/engineCourses.js'));
const ENGINE_FILES = require(path.join(ROOT, 'tools/engine-pack/common.cjs')).FILES.map(f => path.basename(f));

// ── the schedule: today's slot now / next ──
const pad = n => String(n).padStart(2, '0');
const dayKey = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
function slotsOn(d) {
  const s = settings(), out = [];
  for (const sl of s.schedule || []) {
    if (sl.off || (Array.isArray(sl.days) && !sl.days.includes(d.getDay()))) continue;
    const [h, m] = String(sl.time || '').split(':').map(Number); if (!Number.isFinite(h)) continue;
    const start = new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m || 0), mins = +sl.minutes || +s.minutes || 60;
    out.push({ id: `${dayKey(d)}-${pad(h)}${pad(m || 0)}-${sl.course}`, course: sl.course, start: +start, end: +start + mins * 60e3, day: dayKey(d) });
  }
  return out.sort((a, b) => a.start - b.start);
}
function slotNow() {
  const now = Date.now(), d = new Date(), all = [...slotsOn(d), ...slotsOn(new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1))];
  const s = settings(), lead = (+s.obsLeadSec || 60) * 1e3;
  return { now, cur: all.find(x => x.start - lead <= now && now < x.end) || null, next: all.find(x => x.start > now) || null };
}

// ── voice: Edge's free voices, one MP3 per line, kept on disk (the same line is never fetched twice) ──
const VOICE = { mr: 'mr-IN-ManoharNeural', en: 'en-IN-PrabhatNeural' };
// One worker makes the voice: the line the live needs NOW goes first, lines made early (warm-up) wait behind it.
// One open connection per voice (a new one for every line made Edge answer 429), a short gap between lines, and a
// long pause for everybody after a 429.
const TQ = { now: [], later: [], busy: false, cool: 0, clients: {} };
function tts(text, lang, now = false) {
  const t = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 900), v = VOICE[lang] || VOICE.mr, rate = settings().voiceRate ?? 0;
  const f = path.join(CACHE, crypto.createHash('sha1').update(`${v}|${rate}|${t}`).digest('hex') + '.mp3');
  if (fs.existsSync(f)) return Promise.resolve(f);
  const same = [...TQ.now, ...TQ.later].find(j => j.f === f);
  if (same) { if (now && TQ.later.includes(same)) { TQ.later.splice(TQ.later.indexOf(same), 1); TQ.now.push(same); } return same.p; }
  const job = { t, v, rate, f }; job.p = new Promise((ok, no) => { job.ok = ok; job.no = no; });
  (now ? TQ.now : TQ.later).push(job); ttsWork();
  return job.p;
}
async function ttsClient(v, rate) {
  const k = v + '|' + rate; if (TQ.clients[k]) return TQ.clients[k];
  const { MsEdgeTTS, OUTPUT_FORMAT } = require(path.join(ROOT, 'TeachingBoard-backend/node_modules/msedge-tts'));
  const c = new MsEdgeTTS(); await c.setMetadata(v, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3); TQ.clients[k] = c; return c;
}
async function ttsWork() {
  if (TQ.busy) return; TQ.busy = true;
  try {
    while (TQ.now.length || TQ.later.length) {
      const wait = TQ.cool - Date.now(); if (wait > 0) await new Promise(r => setTimeout(r, wait));
      const job = TQ.now.shift() || TQ.later.shift();
      if (fs.existsSync(job.f)) { job.ok(job.f); continue; }
      let done = false;
      for (let i = 0; i < 4 && !done; i++) {
        try {
          const c = await ttsClient(job.v, job.rate);
          const { audioStream } = c.toStream(job.t, { rate: `${job.rate >= 0 ? '+' : ''}${job.rate}%` });
          const buf = await new Promise((ok, no) => { const p = [], tm = setTimeout(() => no(new Error('tts timeout')), 25000); audioStream.on('data', d => p.push(d)); audioStream.on('end', () => { clearTimeout(tm); ok(Buffer.concat(p)); }); audioStream.on('error', e => { clearTimeout(tm); no(e); }); });
          if (!buf.length) throw new Error('empty');
          fs.writeFileSync(job.f, buf); job.ok(job.f); done = true;
        } catch (e) {
          const k = job.v + '|' + job.rate; try { TQ.clients[k]?.close(); } catch { /* */ } delete TQ.clients[k];
          const is429 = /429/.test(e.message); log('tts retry', i + 1, e.message.slice(0, 80));
          TQ.cool = Date.now() + (is429 ? 20000 * (i + 1) : 2000);
          await new Promise(r => setTimeout(r, TQ.cool - Date.now()));
        }
      }
      if (!done) job.no(new Error('tts failed'));
      await new Promise(r => setTimeout(r, 400));
    }
  } finally { TQ.busy = false; }
}

// ── QR to the app (Play Store, with the live's tag so Play Console counts the installs from YouTube) ──
const PLAY = 'https://play.google.com/store/apps/details?id=com.nkseduorbit.student';
const appLink = key => `${PLAY}&referrer=${encodeURIComponent(`utm_source=youtube&utm_medium=live&utm_campaign=${key || 'live'}`)}`;

// ── YouTube live chat without an API key ──
const chat = { video: '', key: '', ver: '', cont: '', msgs: [], seq: 0, err: '', lastFind: 0, timer: null };
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36', 'Accept-Language': 'en-IN,en;q=0.9' };
// the video that is live on the channel NOW (an upcoming / old broadcast is not it)
async function liveNow() {
  const h = String(settings().channel || '').trim(); if (!h) { chat.err = 'channel not set'; return ''; }
  const url = /^https?:/.test(h) ? h.replace(/\/$/, '') + '/live' : `https://www.youtube.com/${h.startsWith('@') || h.startsWith('channel/') ? h : '@' + h}/live`;
  const html = await (await fetch(url, { headers: UA })).text();
  const vid = (html.match(/<link rel="canonical" href="https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})"/) || [])[1] || '';
  return vid && /"isLiveNow":true/.test(html) ? vid : '';
}
async function chatFind() {
  const vid = String(settings().videoId || '').trim() || await liveNow();
  if (!vid) { chat.err = chat.err === 'channel not set' ? chat.err : 'no live video yet'; return false; }
  const page = await (await fetch(`https://www.youtube.com/live_chat?is_popout=1&v=${vid}`, { headers: UA })).text();
  chat.key = (page.match(/"INNERTUBE_API_KEY":"([^"]+)"/) || [])[1] || '';
  chat.ver = (page.match(/"clientVersion":"([^"]+)"/) || [])[1] || '2.20241201.00.00';
  chat.cont = (page.match(/"continuation":"([^"]+)"/) || [])[1] || '';
  if (!chat.key || !chat.cont) { chat.err = 'chat not open'; return false; }
  chat.video = vid; chat.err = ''; log('chat: reading', vid); return true;
}
async function chatPoll() {
  const r = await fetch(`https://www.youtube.com/youtubei/v1/live_chat/get_live_chat?key=${chat.key}&prettyPrint=false`, { method: 'POST', headers: { ...UA, 'Content-Type': 'application/json' }, body: JSON.stringify({ context: { client: { clientName: 'WEB', clientVersion: chat.ver } }, continuation: chat.cont }) });
  const j = await r.json(), lc = j?.continuationContents?.liveChatContinuation;
  if (!lc) { chat.video = ''; return 10000; }
  for (const a of lc.actions || []) {
    const it = a?.addChatItemAction?.item?.liveChatTextMessageRenderer; if (!it) continue;
    const text = (it.message?.runs || []).map(x => x.text || x.emoji?.shortcuts?.[0] || '').join('').trim();
    chat.msgs.push({ n: ++chat.seq, id: it.id, name: String(it.authorName?.simpleText || '').slice(0, 40), text: text.slice(0, 200), at: Date.now() });
  }
  if (chat.msgs.length > 600) chat.msgs.splice(0, chat.msgs.length - 600);
  const c = lc.continuations?.[0] || {}, d = c.invalidationContinuationData || c.timedContinuationData || c.reloadContinuationData || {};
  if (d.continuation) chat.cont = d.continuation;
  return Math.min(8000, Math.max(2500, +d.timeoutMs || 4000));
}
async function chatLoop() {
  let wait = 15000;
  try {
    if (!slotNow().cur) { chat.video = ''; wait = 30000; }
    else if (!chat.video) { if (Date.now() - chat.lastFind > 45000) { chat.lastFind = Date.now(); await chatFind(); } wait = chat.video ? 1000 : 15000; }
    else {
      // the channel's live may change (a new broadcast): look again every minute and follow it
      if (Date.now() - chat.lastFind > 60000 && !settings().videoId) {
        chat.lastFind = Date.now();
        const vid = await liveNow();
        if (vid && vid !== chat.video) { log('chat: live moved to', vid); chat.video = ''; chat.lastFind = 0; }
      }
      wait = chat.video ? await chatPoll() : 1000;
    }
  } catch (e) { chat.err = e.message; chat.video = ''; wait = 20000; }
  chat.timer = setTimeout(chatLoop, wait);
}

// ── OBS: start streaming at the slot, stop after it (obs-websocket, the password stays in OBS's own config) ──
const OBS_DIR = 'C:/Program Files/obs-studio/bin/64bit', OBS_CFG = path.join(process.env.APPDATA || '', 'obs-studio');
function obsRunning() { try { return /obs64\.exe/i.test(execSync('tasklist /FI "IMAGENAME eq obs64.exe" /NH', { encoding: 'utf8' })); } catch { return false; } }
function obsRequest(type, data = {}) {
  return new Promise((ok, no) => {
    const cfg = readJ(path.join(OBS_CFG, 'plugin_config/obs-websocket/config.json'), {});
    const ws = new WebSocket(`ws://127.0.0.1:${cfg.server_port || 4455}`), done = (f, v) => { try { ws.close(); } catch { /* */ } f(v); };
    const tm = setTimeout(() => done(no, new Error('obs timeout')), 8000);
    ws.onerror = () => { clearTimeout(tm); done(no, new Error('obs not reachable')); };
    ws.onmessage = ev => {
      const m = JSON.parse(ev.data);
      if (m.op === 0) {
        const d = { rpcVersion: 1 }, a = m.d.authentication;
        if (a) { const sec = crypto.createHash('sha256').update(String(cfg.server_password || '') + a.salt).digest('base64'); d.authentication = crypto.createHash('sha256').update(sec + a.challenge).digest('base64'); }
        ws.send(JSON.stringify({ op: 1, d }));
      } else if (m.op === 2) ws.send(JSON.stringify({ op: 6, d: { requestType: type, requestId: 'r1', requestData: data } }));
      else if (m.op === 7) { clearTimeout(tm); done(ok, m.d); }
    };
  });
}
const obs = { started: '', msg: '' };
async function obsTick() {
  const s = settings(); if (!s.autoObs) return;
  const { cur } = slotNow();
  try {
    if (cur && obs.started !== cur.id) {
      if (!obsRunning()) { spawn(path.join(OBS_DIR, 'obs64.exe'), ['--collection', 'NKs Live', '--profile', 'NKs Live', '--scene', 'Live', '--disable-shutdown-check', '--minimize-to-tray'], { cwd: OBS_DIR, detached: true, stdio: 'ignore' }).unref(); obs.msg = 'OBS opening'; return; }
      const st = await obsRequest('GetStreamStatus');
      if (!st.responseData?.outputActive) { await obsRequest('StartStream'); log('OBS: stream started for', cur.course); }
      obs.started = cur.id; obs.msg = 'live: ' + cur.course;
    } else if (!cur && obs.started) {
      const st = await obsRequest('GetStreamStatus').catch(() => null);
      if (st?.responseData?.outputActive) { await obsRequest('StopStream'); log('OBS: stream stopped'); }
      obs.started = ''; obs.msg = 'stopped';
    }
  } catch (e) { obs.msg = e.message; }
}

// ── 🎬 recorded test videos (owner 2026-12-21): one video per lesson Test 1–4, recorded by OBS (no live), saved on F:
// with a thumbnail (.png) and an upload sheet (.txt: title, description with links, chapters, tags, pin comment).
// The page (live.html?rec=ID) makes the test, makes every voice line first (so the video never waits), says "ready";
// then OBS records, the page plays and sends its chapter times, OBS stops, the page draws the thumbnail, OBS saves it.
const REC_DIR = process.env.REC_DIR || 'F:/NKs Videos', PAGE_SRC = 'NKs Live Page';
const PROMO = 'https://youtu.be/I6xY0K1JTY4';   // NKs Play promo video (owner 2026-12-21: in every description)
const SITE = 'https://nkseduorbit.in', BOT_WA = '919226719313';
const SLUG = { 4: 'mh-scholarship-4', 7: 'mh-scholarship-7', aissee6: 'aissee-6', tet1: 'mahatet-1', tet2ms: 'mahatet-2-ms', tet2ss: 'mahatet-2-ss', nmms8: 'nmms' };
const TG = { 'tet1-mr': 'NksTETpaper1', 'tet2ms-mr': 'NKsMahaTET2MS', 'tet2ss-mr': 'NKsTET2SS' };
// what people search: the exam's short name (+ the year of the next paper for the school exams)
const EXAM_TXT = {
  4: { kw: '4थी शिष्यवृत्ती परीक्षा 2027 (स्कॉलरशिप)', kwEn: '4th Scholarship 2027', thumb: 'शिष्यवृत्ती परीक्षा 2027',   // owner 2026-12-23: parents search "4थी शिष्यवृत्ती परीक्षा"
      more: ['4 थी स्कॉलरशिप', '4 थी स्कॉलरशिप 2027', 'इयत्ता चौथी स्कॉलरशिप', '4th scholarship exam 2027', 'scholarship exam 4th class maharashtra', 'शिष्यवृत्ती परीक्षा सराव प्रश्नपत्रिका', 'स्कॉलरशिप सराव पेपर'], mr: '4थी शिष्यवृत्ती परीक्षा 2027', en: '4th Scholarship Exam 2027', short: '4थी', tags: ['4थी शिष्यवृत्ती', 'शिष्यवृत्ती परीक्षा 2027', 'scholarship exam 4th', 'शिष्यवृत्ती परीक्षा 4थी', 'scholarship exam maharashtra', 'पूर्व उच्च प्राथमिक शिष्यवृत्ती'] , color: ['#1e4fd8', '#0b2a7a'] },
  7: { kw: '7वी शिष्यवृत्ती परीक्षा 2027 (स्कॉलरशिप)', kwEn: '7th Scholarship 2027', thumb: 'शिष्यवृत्ती परीक्षा 2027',   // owner 2026-12-23: parents search "7वी शिष्यवृत्ती परीक्षा"
      more: ['7 वी स्कॉलरशिप', '7 वी स्कॉलरशिप 2027', 'इयत्ता सातवी स्कॉलरशिप', '7th scholarship exam 2027', 'scholarship exam 7th class maharashtra', 'शिष्यवृत्ती परीक्षा सराव प्रश्नपत्रिका', 'स्कॉलरशिप सराव पेपर', 'NMMS'], mr: '7वी शिष्यवृत्ती परीक्षा 2027', en: '7th Scholarship Exam 2027', short: '7वी', tags: ['7वी शिष्यवृत्ती', 'शिष्यवृत्ती परीक्षा 2027', 'scholarship exam 7th', 'शिष्यवृत्ती परीक्षा 7वी', 'scholarship exam maharashtra', 'पूर्व माध्यमिक शिष्यवृत्ती'], color: ['#11895a', '#064d31'] },
  aissee6: { kw: 'Sainik School 2027 Class 6', kwEn: 'Sainik School 2027 Class 6', thumb: 'Sainik School 2027', more: ['sainik school entrance exam 2027', 'AISSEE class 6 practice'], mr: 'सैनिक स्कूल प्रवेश परीक्षा AISSEE 2027', en: 'Sainik School AISSEE 2027 Class 6', short: 'AISSEE', tags: ['sainik school', 'AISSEE 2027', 'सैनिक स्कूल', 'sainik school class 6'], color: ['#7a3fc4', '#3b1670'] },
  tet1: { kw: 'Maha TET 2026 पेपर 1', kwEn: 'Maha TET 2026 Paper 1', thumb: 'Maha TET 2026 · पेपर 1', more: ['Maha TET 2026', 'TET 2026 marathi', 'maha tet question paper', 'TET PYQ', 'टीईटी सराव प्रश्न', 'शिक्षक पात्रता परीक्षा'], mr: 'MAHA TET पेपर 1', en: 'MAHA TET Paper 1', short: 'TET', tags: ['MAHA TET', 'mahatet paper 1', 'टीईटी', 'maha tet 2026'], color: ['#d0521b', '#6e2405'] },
  tet2ms: { kw: 'TET 2026 पेपर 2 गणित-विज्ञान', kwEn: 'Maha TET 2026 Paper 2 Maths-Science', thumb: 'Maha TET 2026 · पेपर 2 गणित-विज्ञान', more: ['Maha TET 2026', 'tet paper 2 maths science', 'maha tet question paper', 'शिक्षक पात्रता परीक्षा'], mr: 'MAHA TET पेपर 2 गणित-विज्ञान', en: 'MAHA TET Paper 2 Maths-Science', short: 'TET', tags: ['MAHA TET', 'mahatet paper 2'], color: ['#d0521b', '#6e2405'] },
  tet2ss: { kw: 'TET 2026 पेपर 2 सामाजिक शास्त्रे', kwEn: 'Maha TET 2026 Paper 2 Social Science', thumb: 'Maha TET 2026 · पेपर 2 सामाजिक शास्त्रे', more: ['Maha TET 2026', 'tet paper 2 social science', 'maha tet question paper', 'शिक्षक पात्रता परीक्षा'], mr: 'MAHA TET पेपर 2 सामाजिक शास्त्रे', en: 'MAHA TET Paper 2 Social Science', short: 'TET', tags: ['MAHA TET', 'mahatet paper 2'], color: ['#d0521b', '#6e2405'] },
};
const MED = { mr: 'मराठी माध्यम', semi: 'सेमी इंग्रजी', en: 'English medium' };
const LEVEL = { mr: ['सोपी', 'मध्यम', 'कठीण', 'मिक्स'], en: ['Easy', 'Medium', 'Hard', 'Mix'] };
const shortLesson = n => String(n || '').split(/\s+[—–-]\s+/)[0].trim();
const fileSafe = s => String(s).replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim();
const REC = { queue: [], cur: null, busy: false, msg: 'idle', done: [] };
function recJob(j) {   // everything the page and the upload sheet need, made once
  const c = COURSES.find(x => x.key === j.course); if (!c) throw new Error('no course ' + j.course);
  const en = c.lang === 'en', ex = EXAM_TXT[c.exam] || { mr: c.name, en: c.name, short: c.exam, tags: [], color: ['#1e4fd8', '#0b2a7a'] };
  const les = shortLesson(j.lesson), code = `${c.key}-${String(j.li ?? 0).padStart(2, '0')}-${j.no}`;
  const title = en ? `${shortLesson(j.lesson_en || j.lesson)} Test ${j.no}` : `${les} टेस्ट ${j.no}`;
  const nextTitle = j.no < 4 ? (en ? `${shortLesson(j.lesson_en || j.lesson)} Test ${j.no + 1}` : `${les} टेस्ट ${j.no + 1}`) : '';
  const testLink = `${SITE}/exams/${SLUG[c.exam] || ''}?yt=${code}#tour`;
  const play = `${PLAY}&referrer=${encodeURIComponent(`utm_source=youtube&utm_medium=video&utm_campaign=${code}`)}`;
  // short English words: a Marathi text makes a 600-letter link in the description
  const waText = `Free test - ${ex.en.replace(/ \d{4}/, '')} (YT ${code})`;
  const folder = path.join(REC_DIR, fileSafe(`${ex.short} ${MED[c.lang] || c.lang}`), fileSafe(en ? shortLesson(j.lesson_en || j.lesson) : les));
  // owner 2026-12-23: 10 s per question (the video explains; who wants to solve pauses it — the voice and the screen say so)
  return { ...j, sec: 10, id: j.id || crypto.randomBytes(5).toString('hex'), key: c.key, exam: c.exam, lang: c.lang, courseName: c.name, en, ex, les, code, title, nextTitle,
    level: LEVEL[en ? 'en' : 'mr'][j.no - 1], testLink, play, wa: `https://wa.me/${BOT_WA}?text=${encodeURIComponent(waText)}`, tg: TG[c.key] ? `https://t.me/${TG[c.key]}` : '', folder, base: fileSafe(title) };
}
const hms = ms => { const s = Math.max(0, Math.round(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return (h ? h + ':' + pad(m) : m) + ':' + pad(s % 60); };
function uploadSheet(j, chapters, n, asParts) {
  const E = j.en, ex = j.ex;
  // YouTube chapters: the first at 0:00, each at least 10 s
  const ch = []; for (const c of chapters) { if (!ch.length) { ch.push({ ...c, t: 0 }); continue; } if (c.t - ch[ch.length - 1].t >= 10000) ch.push(c); }
  // SEO (owner 2026-12-22, from a YouTube search study): the words people type first ("4 थी स्कॉलरशिप 2027", "TET 2026 मराठी"),
  // then subject + lesson, then "सराव प्रश्न टेस्ट N" — nobody searches "टेस्ट 1" alone. MAHA TET Marathi / English / CDP are
  // the same for papers 1 and 2: made once (tet1) and named "पेपर 1 व 2".
  const SHARED = ["मराठी", "English", "बालमानसशास्त्र"], both = String(j.exam).startsWith("tet") && SHARED.includes(j.subject);
  const kw = E ? (ex.kwEn || ex.en) : both ? "Maha TET 2026" : (ex.kw || ex.mr), subj = j.subject && j.subject !== j.les ? `${j.subject}: ` : "";
  const lesName = E ? shortLesson(j.lesson_en || j.lesson) : j.les;
  const tail = E ? `Practice Questions Test ${j.no} with Solutions` : `सराव प्रश्न टेस्ट ${j.no} स्पष्टीकरणासह`;
  const both12 = both ? (E ? " | Paper 1 & 2" : " | पेपर 1 व 2") : "";
  let title = `${kw} | ${subj}${lesName} | ${tail}${both12}`;
  if (title.length > 100) title = `${kw} | ${lesName} | ${tail}${both12}`;
  if (title.length > 100) title = `${kw} | ${lesName} | ${E ? "Test" : "सराव टेस्ट"} ${j.no}${both12}`;
  const tags = [...new Set([`${kw} ${lesName}`, `${lesName} ${E ? "practice questions" : "सराव प्रश्न"}`, lesName, ...(j.subject ? [`${ex.short} ${j.subject}`] : []), kw, ...(ex.more || []), ...ex.tags, E ? "solved questions" : "प्रश्नोत्तरे", "NKs EduOrbit"])].map(t => String(t).replace(/[,<>"]/g, " ").replace(/\s+/g, " ").trim()).filter(t => t && t.length <= 60).reduce((a, t) => (a.reduce((n, x) => n + x.length + (/\s/.test(x) ? 3 : 1), 0) + t.length + 3 < 450 ? [...a, t] : a), []);   // YouTube: tags ≤ 500 (a tag with a space counts its quotes)
  const hash = (String(j.exam).startsWith("tet") ? ["#TET2026", "#MahaTET", "#टीईटी"] : E ? ["#ScholarshipExam", "#" + String(ex.kwEn || ex.en).split(" ")[0] + "Scholarship", "#Scholarship2027"] : ["#" + String(ex.short).replace(/\s/g, "") + "स्कॉलरशिप", "#स्कॉलरशिप2027", "#शिष्यवृत्तीपरीक्षा"]);
  const lead = E ? `${kw} – ${subj}${lesName}: practice questions test ${j.no} (${j.level}) with full solutions. ${ex.en} practice paper questions, explained step by step.`
    : `${kw} – ${subj}${lesName}: सराव प्रश्न टेस्ट ${j.no} (${j.level}) उत्तरे व स्पष्टीकरणासह. ${both ? "MAHA TET पेपर 1 व पेपर 2 दोन्हीसाठी. " : ""}${ex.mr} सराव प्रश्नपत्रिका — प्रत्येक प्रश्न टप्प्याटप्प्याने.`;
  const desc = E ? [
    lead, `All ${n} questions solved step by step, with the easy way, the trick and the common mistake.`,
    ``, j.testLink === j.play ? `📝 Take this test in the app:` : `📝 Take this test FREE (no login):`, j.testLink, ``,
    `💬 WhatsApp – free test + daily practice:`, j.wa, ...(j.tg ? [``, `📢 Telegram:`, j.tg] : []), ``,
    `📱 NKs EduOrbit app (tests for every lesson + Digital Teacher):`, j.play, ``, `🎬 See the app in 1 minute:`, PROMO, ``,
    ...(j.nextTitle ? [`▶ Next video: ${j.nextTitle}`, ``] : []),
    ...ch.map(c => `${hms(c.t)} ${c.label}`), ``, hash.join(' ')]
    : [
    lead, `सगळे ${n} प्रश्न टप्प्याटप्प्याने सोडवले आहेत, सोपी पद्धत, युक्ती आणि नेहमीची चूक सोबत.`,
    ``, j.testLink === j.play ? `📝 ही टेस्ट ॲपमध्ये सोडवा:` : `📝 हीच टेस्ट मोफत सोडवा (login नाही):`, j.testLink, ``,
    `💬 WhatsApp वर मोफत टेस्ट + रोजचा सराव:`, j.wa, ...(j.tg ? [``, `📢 Telegram चॅनेल:`, j.tg] : []), ``,
    `📱 NKs EduOrbit ॲप (प्रत्येक धड्याच्या टेस्ट + डिजिटल टीचर):`, j.play, ``, `🎬 ॲप कसं आहे ते पाहा (NKs Play promo):`, PROMO, ``,
    ...(j.nextTitle ? [`▶ पुढचा व्हिडिओ: ${j.nextTitle}`, ``] : []),
    ...ch.map(c => `${hms(c.t)} ${c.label}`), ``, hash.join(' ')];
  const pin = E ? `📝 Free test: ${j.testLink}\n💬 WhatsApp: ${j.wa}` : `📝 ही टेस्ट मोफत 👉 ${j.testLink}\n💬 WhatsApp 👉 ${j.wa}`;
  const P = { kw, lesName, hash, title, description: desc.join('\n'), pin, tags, playlist: `${ex.mr} – ${MED[j.lang] || j.lang}`, playlist2: `${kw} | ${lesName} – ${E ? "Practice Questions (Test 1–4)" : "सराव प्रश्न (टेस्ट 1–4)"}` };   // + one playlist per lesson: a series viewers watch on
  if (asParts) return P;
  return [
    '===== शीर्षक (Title) =====', P.title, '',
    '===== वर्णन (Description) =====', ...desc, '',
    '===== पिन कमेंट (Pinned comment) =====', pin, '',
    '===== टॅग (Tags) =====', tags.join(', '), '',
    '===== प्लेलिस्ट (Playlist) =====', P.playlist, '',
    '===== Thumbnail =====', `${j.base}.png (याच फोल्डरमध्ये)`, '',
  ].join('\r\n');
}
const until = async (fn, ms, what) => { const t0 = Date.now(); while (!(await fn())) { if (Date.now() - t0 > ms) throw new Error('timeout: ' + what); await new Promise(r => setTimeout(r, 1000)); } };
async function obsUp() {
  if (!obsRunning()) spawn(path.join(OBS_DIR, 'obs64.exe'), ['--collection', 'NKs Live', '--profile', 'NKs Live', '--scene', 'Live', '--disable-shutdown-check', '--minimize-to-tray'], { cwd: OBS_DIR, detached: true, stdio: 'ignore' }).unref();
  // OBS answers before its scenes are loaded: wait until the page source is really there
  await until(async () => { try { return (await obsRequest('GetInputSettings', { inputName: PAGE_SRC })).requestStatus?.result; } catch { return false; } }, 90000, 'OBS start');
  await new Promise(r => setTimeout(r, 3000));
}
async function pageUrl(q) {
  const url = `http://localhost:${PORT}/live${q}`;
  const r = await obsRequest('SetInputSettings', { inputName: PAGE_SRC, inputSettings: { url } });
  if (!r.requestStatus?.result) throw new Error('OBS page: ' + (r.requestStatus?.comment || 'not set'));
  const now = (await obsRequest('GetInputSettings', { inputName: PAGE_SRC })).responseData?.inputSettings?.url;
  if (now !== url) throw new Error('OBS page url did not change');
}
async function recLoop() {
  if (REC.busy) return; REC.busy = true;
  try {
    await obsUp();
    if ((await obsRequest('GetStreamStatus')).responseData?.outputActive) throw new Error('OBS is live right now');
    // "Same as stream" recording (the "Small" setting fails on this PC's encoder); 1080p needs more than the live's 2500
    await obsRequest('SetProfileParameter', { parameterCategory: 'SimpleOutput', parameterName: 'RecQuality', parameterValue: 'Stream' }).catch(() => {});
    await obsRequest('SetProfileParameter', { parameterCategory: 'SimpleOutput', parameterName: 'VBitrate', parameterValue: '4000' }).catch(() => {});
    await obsRequest('SetVideoSettings', { baseWidth: 1920, baseHeight: 1080, outputWidth: 1920, outputHeight: 1080 }).catch(() => {});
    while (REC.queue.length) {
      const j = REC.cur = REC.queue.shift(); j.ready = false; j.go = false; j.end = null; j.thumb = false;
      try {
        fs.mkdirSync(j.folder, { recursive: true });
        const mp4 = path.join(j.folder, j.base + '.mp4');
        if (fs.existsSync(mp4) && !j.again) { log('rec: already there', mp4); continue; }
        REC.msg = `${j.title}: preparing the voice`; log('rec:', j.code, j.title);
        await obsRequest('SetRecordDirectory', { recordDirectory: path.join(REC_DIR, '_raw') });
        fs.mkdirSync(path.join(REC_DIR, '_raw'), { recursive: true });
        await pageUrl(`?rec=${j.id}&t=${Date.now()}`);
        await until(() => j.ready, 60 * 60e3, 'page ready');
        REC.msg = `${j.title}: recording`;
        await obsRequest('StartRecord');
        await until(async () => (await obsRequest('GetRecordStatus')).responseData?.outputActive, 20000, 'record start');
        await new Promise(r => setTimeout(r, 1500)); j.go = true;
        await until(() => j.end, 3 * 60 * 60e3, 'video end');
        await new Promise(r => setTimeout(r, 2500));
        const out = (await obsRequest('StopRecord')).responseData?.outputPath;
        // the thumbnail: the page draws it, OBS saves a picture of the page
        j.thumb = true; j.ready = false; await pageUrl(`?rec=${j.id}&thumb=1&t=${Date.now()}`);
        await until(() => j.ready, 60000, 'thumbnail'); await new Promise(r => setTimeout(r, 2500));
        await obsRequest('SaveSourceScreenshot', { sourceName: PAGE_SRC, imageFormat: 'png', imageFilePath: path.join(j.folder, j.base + '.png').replace(/\//g, '\\'), imageWidth: 1280, imageHeight: 720 });
        await until(() => { try { fs.renameSync(out, mp4); return true; } catch { return false; } }, 60000, 'move video');
        fs.writeFileSync(path.join(j.folder, j.base + '.txt'), '\ufeff' + uploadSheet(j, j.end.chapters || [], j.end.n || 20));
        const sheet = path.join(REC_DIR, fileSafe(path.basename(path.dirname(j.folder))), '_अपलोड यादी.csv');
        if (!fs.existsSync(sheet)) fs.writeFileSync(sheet, '\ufeffव्हिडिओ,फोल्डर,लांबी,कोड,अपलोड झाला?,YouTube लिंक\r\n');
        fs.appendFileSync(sheet, `"${j.title}","${path.basename(j.folder)}",${hms(j.end.ms || 0)},${j.code},,\r\n`);
        REC.done.push({ title: j.title, file: mp4, ms: j.end.ms }); log('rec: saved', mp4, hms(j.end.ms || 0));
      } catch (e) {
        log('rec ERR', j.title, e.message); REC.msg = 'error: ' + e.message;
        try { if ((await obsRequest('GetRecordStatus')).responseData?.outputActive) await obsRequest('StopRecord'); } catch { /* */ }
      }
    }
    REC.msg = 'done';
  } catch (e) { REC.msg = 'error: ' + e.message; log('rec ERR', e.message); }
  finally {
    REC.cur = null; REC.busy = false;
    try { await pageUrl(''); await obsRequest('SetProfileParameter', { parameterCategory: 'SimpleOutput', parameterName: 'VBitrate', parameterValue: '2500' }); await obsRequest('SetVideoSettings', { baseWidth: 1920, baseHeight: 1080, outputWidth: 1280, outputHeight: 720 }); } catch { /* */ }
  }
}

// ── 🌙 night lives (owner 2026-12-21): 22:00–05:00 one PRIVATE live per lesson test (Test 1 of every lesson first,
// 4थी / 7वी taking turns). YouTube keeps each live as its own video; this sets its title, description (links, chapters),
// thumbnail, playlist, Made for Kids = no, and the time it goes public by itself (settings.night.publish). Nobody gets a
// notification at night; the subscribers get it when the video goes public in the day.
const YT = require('./yt.cjs');
const NFILE = path.join(__dirname, 'night.json');
const NS = Object.assign({ done: {}, used: {}, playlists: {}, lists: {}, fails: {} }, readJ(NFILE, {}));
const saveNS = () => fs.writeFileSync(NFILE, JSON.stringify(NS, null, 1));
// 2026-12-23: the Shorts made up to now came out half black (OBS moved the page) → all go private and are made again
if (!NS.fixShorts1223) {
  NS.hide = [...(NS.hide || []), ...Object.values(NS.shorts || {}).map(s => s.vid)];
  NS.shortsBad = { ...(NS.shortsBad || {}), ...(NS.shorts || {}) }; NS.shorts = {}; NS.shortFails = {};
  NS.caps = (NS.caps || []).filter(c => !NS.hide.includes(c.vid)); NS.fixShorts1223 = 1; saveNS();
}
async function hideBad() {   // videos.update (50 units each) — waits for the daily quota like the captions
  for (const vid of [...(NS.hide || [])]) {
    try { await YT.call('PUT', '/videos?part=status', { id: vid, status: { privacyStatus: 'private' } }); NS.hide = NS.hide.filter(x => x !== vid); saveNS(); log('short made private', vid); }
    catch (e) { if (/404|not found/i.test(e.message)) { NS.hide = NS.hide.filter(x => x !== vid); saveNS(); } else { log('short hide wait', vid, e.message.slice(0, 100)); return; } }
  }
}
setInterval(() => hideBad().catch(() => {}), 20 * 60e3); setTimeout(() => hideBad().catch(() => {}), 30e3);
// 2026-12-23 03:16 the quota ran out during U__e2IpgJyc (7वी, lesson 6 test 1): no thumbnail, no playlists
if (!NS.fix1223) { NS.fix = [...(NS.fix || []), ...['thumb', 'pl', 'pl2'].map(what => ({ vid: 'U__e2IpgJyc', code: 'sch7-mr-06-1', what }))]; NS.fix1223 = 1; saveNS(); }
async function fixLater() {
  for (const f of [...(NS.fix || [])]) {
    const course = f.code.replace(/-\d+-\d+$/, ''); let j = null;
    try { const x = lessonsOf(course).find(l => recJob(l).code === f.code); if (x) j = recJob(x); } catch { /* */ }
    const drop = () => { NS.fix = NS.fix.filter(x => x !== f); saveNS(); };
    if (!j) { drop(); continue; }
    try {
      const p0 = uploadSheet(j, [], 20, true);
      if (f.what === 'thumb') { const png = path.join(REC_DIR, '_live', fileSafe(path.basename(path.dirname(j.folder))), j.base + '.png'); if (!fs.existsSync(png)) { drop(); continue; } await YT.thumbnail(f.vid, png); }
      else { const name = f.what === 'pl' ? p0.playlist : p0.playlist2; if (name) await YT.addToPlaylist(await YT.playlist(name, NS.playlists), f.vid); }
      drop(); log('fixed later:', f.what, f.vid);
    } catch (e) { log('fix wait', f.what, f.vid, e.message.slice(0, 100)); return; }
  }
}
setInterval(() => fixLater().catch(() => {}), 20 * 60e3); setTimeout(() => fixLater().catch(() => {}), 45e3);
// YouTube gives 10,000 units a day; one upload costs 1,600 — so only a few Shorts a day, the lives come first
const pacDay = () => new Date(Date.now() - 8 * 3600e3).toISOString().slice(0, 10);   // the quota day starts at midnight Pacific
const shortsLeft = () => { const d = NS.shortDay || {}; return (+settings().shortsPerDay || 2) - (d.d === pacDay() ? d.n : 0); };
const NIGHT = { busy: false, msg: 'off' };
const nightCfg = () => Object.assign({ on: false, start: '22:00', end: '05:00', courses: ['sch4-mr', 'sch7-mr'], publish: { 'sch4-mr': ['16:00', '16:30'], 'sch7-mr': ['19:00', '19:30'] }, liveMin: 65 }, settings().night || {});
const hm = s => { const [h, m] = String(s).split(':').map(Number); return h * 60 + (m || 0); };
// the live windows (owner 2026-12-21): night 4थी / 7वी, day MAHA TET; settings.lives, else the night alone
const windows = () => (settings().lives || [{ name: 'night', ...nightCfg() }]).map(w => ({ liveMin: 65, ...w }));
function windowLeft(c = windows()[0], now = new Date()) {   // minutes left in this window (0 = outside)
  const t = now.getHours() * 60 + now.getMinutes(), a = hm(c.start), b = hm(c.end);
  const inside = a < b ? t >= a && t < b : t >= a || t < b;
  // owner 2026-12-21: no electricity on Monday after 09:00 → settings.off = [{ day: 1, from: '09:00', to: '24:00' }]:
  // no live starts inside such a time, and a live before it must end before it starts
  if (!inside) return 0;
  let left = ((b - t) + 1440) % 1440;
  const nowAbs = now.getDay() * 1440 + t, WEEK = 7 * 1440;
  for (const o of settings().off || []) {
    const f = o.day * 1440 + hm(o.from), e = o.day * 1440 + hm(o.to || '24:00');
    if (nowAbs >= f && nowAbs < e) return 0;
    left = Math.min(left, ((f - nowAbs) + WEEK) % WEEK);
  }
  return left;
}
function lessonsOf(course) {
  if (!NS.lists[course]?.length) {
    NS.lists[course] = JSON.parse(execSync(`node rec.cjs ${course} "" 1-4 --json`, { cwd: __dirname, encoding: 'utf8', maxBuffer: 1 << 26 }));
    saveNS();
  }
  // MAHA TET paper 2: मराठी / English / बालमानसशास्त्र are the same lessons as paper 1 → made once there (owner 2026-12-22: no duplicate videos)
  return NS.lists[course].filter(x => !(/^tet2/.test(course) && ['मराठी', 'English', 'बालमानसशास्त्र'].includes(x.subject)));
}
// Test 1 of every lesson (courses take turns), then Test 2, 3, 4
function nightNext(cs = windows()[0].courses) {
  const lists = cs.map(lessonsOf);
  for (let no = 1; no <= 4; no++) {
    const per = lists.map(l => l.filter(x => x.no === no)), max = Math.max(...per.map(p => p.length));
    for (let i = 0; i < max; i++) for (const p of per) { const j = p[i]; if (!j) continue; const r = recJob(j); if (!NS.done[r.code] && (NS.fails[r.code] || 0) < 3) return r; }
  }
  return null;
}
// owner 2026-12-21: every video of the night goes public the next MORNING (morning time, then 5 min apart, in the
// order they were made); settings.night.morning = '07:00'. Without it: the old per-course times.
function publishSlot(course) {
  const c = nightCfg();
  if (c.morning) {
    const now = new Date(), m = hm(c.morning), step = +c.stepMin || 5;
    // the morning after this night (a live after midnight belongs to the same night)
    const day = now.getHours() * 60 + now.getMinutes() < m ? 0 : 1;
    for (let i = 0; i < 288; i++) {
      const t = m + i * step, at = new Date(now.getFullYear(), now.getMonth(), now.getDate() + day, Math.floor(t / 60), t % 60);
      const k = 'morning|' + at.toISOString();
      if (+at > Date.now() + 30 * 60e3 && !NS.used[k]) { NS.used[k] = 1; return at.toISOString(); }
    }
  }
  const times = (c.publish[course] || ['17:00']).map(hm).sort((a, b) => a - b), d0 = new Date();
  for (let day = 0; day < 400; day++) for (const t of times) {
    const at = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + day, Math.floor(t / 60), t % 60);
    const k = course + '|' + at.toISOString();
    if (+at > Date.now() + 3 * 3600e3 && !NS.used[k]) { NS.used[k] = 1; return at.toISOString(); }
  }
  return null;
}
const wait = ms => new Promise(r => setTimeout(r, ms));
// OBS moves/scales the page item when the canvas size changes (2026-12-23: every Short came out shifted left and ×1.78,
// half the screen black). So after each size change: page item back to 0,0, scale 1 — and checked; a wrong size stops the recording.
async function pageSize(w, h) {
  await obsRequest('SetInputSettings', { inputName: PAGE_SRC, inputSettings: { width: w, height: h } });
  const v = await obsRequest('SetVideoSettings', { baseWidth: w, baseHeight: h, outputWidth: w, outputHeight: h });
  if (!v.requestStatus?.result) throw new Error('OBS size: ' + (v.requestStatus?.comment || ''));
  const sceneName = (await obsRequest('GetCurrentProgramScene')).responseData?.currentProgramSceneName;
  const sceneItemId = (await obsRequest('GetSceneItemId', { sceneName, sourceName: PAGE_SRC })).responseData?.sceneItemId;
  if (!sceneName || sceneItemId == null) throw new Error('OBS: page item not found');
  await obsRequest('SetSceneItemTransform', { sceneName, sceneItemId, sceneItemTransform: { positionX: 0, positionY: 0, scaleX: 1, scaleY: 1, rotation: 0, alignment: 5, boundsType: 'OBS_BOUNDS_NONE', cropLeft: 0, cropRight: 0, cropTop: 0, cropBottom: 0 } });
  for (let i = 0; i < 20; i++) {   // the browser source takes a moment to take its new size
    const t = (await obsRequest('GetSceneItemTransform', { sceneName, sceneItemId })).responseData?.sceneItemTransform || {};
    if (t.positionX === 0 && t.positionY === 0 && t.scaleX === 1 && t.scaleY === 1 && t.sourceWidth === w && t.sourceHeight === h) return;
    await wait(500);
  }
  throw new Error(`OBS page item is not ${w}×${h} at 0,0`);
}
async function nightLive(j, test = false, win = null) {
  REC.cur = j; NIGHT.busy = true; j.ready = false; j.go = false; j.end = null;
  let vid = '';
  try {
    if (!YT.ready()) throw new Error('YouTube login needed: http://localhost:4990/yt/login');
    await obsUp();
    if ((await obsRequest('GetStreamStatus')).responseData?.outputActive) throw new Error('OBS is already live');
    await pageSize(1920, 1080);   // a Short may have left it standing
    await obsRequest('SetProfileParameter', { parameterCategory: 'SimpleOutput', parameterName: 'VBitrate', parameterValue: '4000' }).catch(() => {});
    // 1. the thumbnail (OBS takes a picture of the page)
    NIGHT.msg = `${j.title}: thumbnail`;
    const tdir = path.join(REC_DIR, '_live', fileSafe(path.basename(path.dirname(j.folder)))); fs.mkdirSync(tdir, { recursive: true });
    const png = path.join(tdir, j.base + '.png');
    j.thumb = true; await pageUrl(`?rec=${j.id}&thumb=1&t=${Date.now()}`); await until(() => j.ready, 60000, 'thumbnail'); await wait(2500);
    await obsRequest('SaveSourceScreenshot', { sourceName: PAGE_SRC, imageFormat: 'png', imageFilePath: png.replace(/\//g, '\\'), imageWidth: 1280, imageHeight: 720 });
    try { const r = await fetch(j.testLink.split('#')[0], { redirect: 'follow' }); if (!r.ok) throw 0; } catch { log('no exam page yet, link = app:', j.testLink); j.testLink = j.play; }
    // 2. the private live on YouTube + OBS pointed at its stream
    NIGHT.msg = `${j.title}: YouTube`;
    const s = await YT.stream(), p0 = uploadSheet(j, [], 20, true);
    await obsRequest('SetStreamServiceSettings', { streamServiceType: 'rtmp_custom', streamServiceSettings: { server: s.server, key: s.key, use_auth: false } });
    // owner 2026-12-22: the day lives are PUBLIC lives; only the night ones are private (public next morning)
    const pub = !test && win?.publish === 'now';
    await YT.clearStream(s.id).catch(e => log('clear stream', e.message));
    vid = j.vid = await YT.broadcast({ title: p0.title, description: p0.description, streamId: s.id, privacy: pub ? 'public' : 'private' });
    // a thumbnail / playlist that fails (quota) is tried again later by fixLater()
    const later = what => { (NS.fix = NS.fix || []).push({ vid, code: j.code, what }); saveNS(); };
    await YT.thumbnail(vid, png).catch(e => { log('thumbnail', e.message); later('thumb'); });
    await YT.addToPlaylist(await YT.playlist(p0.playlist, NS.playlists), vid).then(saveNS).catch(e => { log('playlist', e.message); later('pl'); });
    if (p0.playlist2) await YT.addToPlaylist(await YT.playlist(p0.playlist2, NS.playlists), vid).then(saveNS).catch(e => { log('playlist2', e.message); later('pl2'); });
    // 3. the page makes the test and its voice, then OBS goes live; the video starts when YouTube says "live"
    NIGHT.msg = `${j.title}: voice`;
    j.thumb = false; j.ready = false; await pageUrl(`?rec=${j.id}&t=${Date.now()}`); await until(() => j.ready, 60 * 60e3, 'page ready');
    await obsRequest('StartStream');
    NIGHT.msg = `${j.title}: going live`;
    const t0 = Date.now(); let live = 0;
    while (Date.now() - t0 < 4 * 60e3) { await wait(5000); if ((await YT.status(vid)).lifeCycleStatus === 'live') { live = Date.now(); break; } }
    if (!live) { await obsRequest('StopStream').catch(() => {}); await YT.drop(vid).catch(() => {}); vid = ''; throw new Error('YouTube did not go live'); }
    await wait(4000); j.go = true; const goAt = Date.now();
    NIGHT.msg = `${j.title}: LIVE (${vid})`; log('night: live', j.code, vid);
    // while it runs: YouTube must still call it "live" (a live ended by YouTube = start this test again later)
    const tEnd = Date.now() + 3 * 60 * 60e3; let lastCheck = Date.now();
    while (!j.end) {
      if (Date.now() > tEnd) throw new Error('timeout: video end');
      await wait(2000);
      if (Date.now() - lastCheck > 60000) {
        lastCheck = Date.now();
        const st = await YT.status(vid).catch(() => null);
        if (st && st.lifeCycleStatus && !['live', 'liveStarting', 'testing'].includes(st.lifeCycleStatus)) throw new Error('YouTube ended the live (' + st.lifeCycleStatus + ') — this test runs again');
      }
    }
    await wait(4000); await obsRequest('StopStream');
    await wait(5000); await YT.complete(vid).catch(e => log('complete', e.message));
    // 4. after the live: chapters (the page counts from its start, the video from YouTube's "live"), public time
    const shift = goAt - live + 8000 - 1500, ch = (j.end.chapters || []).map(c => ({ ...c, t: c.t + shift }));
    if (!test && (j.end.captions || []).length) { (NS.caps = NS.caps || []).push({ vid, lang: vlangOf(j) === 'en' ? 'en' : 'mr', srt: srtOf(j.end.captions, shift, j.end.ms + shift), tries: 0 }); saveNS(); }
    const parts = uploadSheet(j, ch, j.end.n || 20, true), publishAt = test ? null : pub ? new Date().toISOString() : publishSlot(j.key);   // a day live is already public
    await wait(60000);
    let done = false;
    for (let i = 0; i < 10 && !done; i++) { try { await YT.finish(vid, { ...parts, publishAt, privacy: pub ? 'public' : 'private' }); done = true; } catch (e) { log('finish retry', e.message); await wait(60000); } }
    fs.writeFileSync(path.join(tdir, j.base + '.txt'), '﻿' + uploadSheet(j, ch, j.end.n || 20) + `\r\nYouTube: https://youtu.be/${vid}\r\nPublic: ${publishAt || '(private test)'}\r\n`);
    if (!test) {
      NS.done[j.code] = { vid, at: new Date().toISOString(), publishAt, title: j.title, ok: done };
      // 🎬 the app's default video of this lesson test (backend /api/engine-videos; shown from its public time)
      if (done && publishAt) (NS.send = NS.send || []).push({ exam: j.exam, lang: vlangOf(j), subject: j.subject, lesson: j.lesson, no: j.no, course: j.key, title: j.title, video_id: vid, public_at: publishAt });
      saveNS(); sendVideos();
    }
    NIGHT.msg = `${j.title}: done → public ${publishAt || 'no (test)'}`; log('night: done', j.code, vid, publishAt);
    if (!test && settings().shorts !== false) await makeShort(j, vid, publishAt, tdir);   // owner 2026-12-23: a Short of every live, at once
    return { vid, publishAt, finished: done };
  } catch (e) {
    log('night ERR', j.title, e.message); NIGHT.msg = 'error: ' + e.message;
    NS.fails[j.code] = (NS.fails[j.code] || 0) + 1; saveNS();
    try { if ((await obsRequest('GetStreamStatus')).responseData?.outputActive) await obsRequest('StopStream'); } catch { /* */ }
    if (vid) await YT.complete(vid).catch(() => {});   // never leave a half live open on YouTube
    return { error: e.message, vid };
  } finally { REC.cur = null; NIGHT.busy = false; NIGHT.lastEnd = Date.now(); }
}
// 📱 a YouTube Short of the live (owner 2026-12-23: "जो video live झाला त्याचा लगेच एक short, मग पुढचा video"):
// one question of the same test, standing 1080×1920 — the question, 7 s, the answer, the easy way, the full video.
// OBS records it (the page turns to ?short=1), then it goes up with the live's own public time. A failed Short never stops the lives.
function shortMeta(j, sh, vid) {
    // SEO for Shorts (owner 2026-12-23): the question itself leads the title (people search the question), then the
    // exam words; 3 hashtags first in the description (YouTube shows them above the title); tags = exam + lesson + "प्रश्न"
    const P = uploadSheet(j, [], 20, true), E = j.en;
    const qline = String(sh.q || '').split('\n').map(x => x.trim()).filter(Boolean).pop() || '';
    const qs = qline.replace(/^प्रश्न\s*[:：]\s*/, '').replace(/\s+/g, ' ').replace(/[<>]/g, '');
    const tail = ` | ${P.kw} #shorts`, room = 100 - tail.length;
    let title = qs && qs.length <= room ? qs + tail : `${P.lesName} ${E ? 'question' : 'प्रश्न'} – ${E ? 'can you solve it?' : 'सोडवता येतो का?'}${tail}`;
    if (title.length > 100) title = `${P.lesName} ${E ? 'question' : 'प्रश्न'}${tail}`.slice(0, 100);
    const tag3 = ['#shorts', P.hash[0], E ? '#PracticeQuestions' : '#सरावप्रश्न'];
    const description = [tag3.join(' '), '', E ? `${P.kw} – ${P.lesName}: ${qs || 'one question'} — solve it in 7 seconds, then the answer and the easy way.` : `${P.kw} – ${P.lesName}: ${qs || 'एक प्रश्न'} — 7 सेकंदात सोडवा, मग उत्तर आणि सोपी पद्धत.`, '',
      // owner 2026-12-23: a blank line around every link, the link alone on its line (easy to tap / copy)
      E ? `▶ The full test (${sh.n || 20} questions, solved):` : `▶ पूर्ण टेस्ट (${sh.n || 20} प्रश्न, स्पष्टीकरणासह):`, `https://youtu.be/${vid}`, '',
      E ? '📝 Take this test free:' : '📝 हीच टेस्ट मोफत:', j.testLink, '', '💬 WhatsApp:', j.wa, '', P.hash.slice(1).join(' ')].join('\n');
    const stags = [`${P.kw} shorts`, `${P.lesName} ${E ? 'questions' : 'प्रश्न'}`, String(j.exam).startsWith('tet') ? (E ? 'TET questions' : 'TET प्रश्न') : E ? 'scholarship questions' : 'स्कॉलरशिप प्रश्न', 'shorts', ...P.tags]
      .map(t => String(t).replace(/[,<>"]/g, ' ').replace(/\s+/g, ' ').trim()).filter((t, i, a) => t && t.length <= 60 && a.indexOf(t) === i)
      .reduce((a, t) => (a.reduce((n, x) => n + x.length + (/\s/.test(x) ? 3 : 1), 0) + t.length + 3 < 450 ? [...a, t] : a), []);
    return { title, description, stags };
}
async function makeShort(j, vid, publishAt, tdir) {
  const mp4 = path.join(tdir, j.base + ' short.mp4');
  try {
    if (shortsLeft() <= 0) { log('short: today\'s Shorts done (quota)', j.code); return; }
    NIGHT.msg = `${j.title}: Short`;
    j.ready = false; j.go = false; j.end = null; j.view = null;
    await obsRequest('SetRecordDirectory', { recordDirectory: path.join(REC_DIR, '_raw') }); fs.mkdirSync(path.join(REC_DIR, '_raw'), { recursive: true });
    await obsRequest('SetProfileParameter', { parameterCategory: 'SimpleOutput', parameterName: 'RecQuality', parameterValue: 'Stream' }).catch(() => {});
    await pageSize(1080, 1920);
    await pageUrl(`?rec=${j.id}&short=1&t=${Date.now()}`); await until(() => j.ready, 10 * 60e3, 'short ready');
    if (j.ready === 'none') throw new Error('no question fits a Short');
    if (j.view && (j.view[0] !== 1080 || j.view[1] !== 1920)) throw new Error('Short page is ' + j.view.join('×'));
    // a picture of what OBS really records: the right edge and the top must be the page, not black
    const shot = (await obsRequest('GetSourceScreenshot', { sourceName: (await obsRequest('GetCurrentProgramScene')).responseData.currentProgramSceneName, imageFormat: 'png', imageWidth: 270, imageHeight: 480 })).responseData?.imageData;
    if (!shot) throw new Error('OBS gave no picture of the Short');
    const img = require('pngjs').PNG.sync.read(Buffer.from(shot.split(',')[1], 'base64')), dark = (x, y) => { const k = (y * img.width + x) * 4; return img.data[k] + img.data[k + 1] + img.data[k + 2] < 40; };
    let bad = 0, all = 0;
    for (let y = 0; y < img.height; y += 4) for (const x of [2, img.width - 3]) { all++; if (dark(x, y)) bad++; }
    for (let x = 0; x < img.width; x += 4) for (const y of [2, img.height - 3]) { all++; if (dark(x, y)) bad++; }
    fs.writeFileSync(path.join(REC_DIR, '_raw', 'short-check.png'), Buffer.from(shot.split(',')[1], 'base64'));
    if (bad / all > 0.05) throw new Error(`Short screen is not full (${Math.round(bad / all * 100)}% black edge) — not recorded`);
    await obsRequest('StartRecord');
    await until(async () => (await obsRequest('GetRecordStatus')).responseData?.outputActive, 20000, 'short record start');
    await wait(1200); j.go = true;
    await until(() => j.end, 6 * 60e3, 'short end'); await wait(1500);
    const out = (await obsRequest('StopRecord')).responseData?.outputPath;
    await until(() => { try { fs.renameSync(out, mp4); return true; } catch { return false; } }, 60000, 'move short');
    const sh = j.end; j.end = null;
    const { title, description, stags } = shortMeta(j, sh, vid);
    // Shorts go public 30 min apart (a row of Shorts at one minute is weak), never before their full video
    const at = Math.max(publishAt ? Date.parse(publishAt) : Date.now(), (NS.shortAt || 0) + 30 * 60e3, Date.now() + 20 * 60e3);
    NS.shortAt = at; publishAt = new Date(at).toISOString();
    const pub = false;
    { const d = NS.shortDay && NS.shortDay.d === pacDay() ? NS.shortDay : { d: pacDay(), n: 0 }; d.n++; NS.shortDay = d; saveNS(); }
    const svid = await YT.upload(mp4, { title, description, tags: stags, publishAt: pub ? null : publishAt, privacy: pub ? 'public' : 'private', lang: vlangOf(j) === 'en' ? 'en' : 'mr' });
    (NS.shorts = NS.shorts || {})[j.code] = { vid: svid, of: vid, at: new Date().toISOString(), publishAt };
    if ((sh.captions || []).length) (NS.caps = NS.caps || []).push({ vid: svid, lang: vlangOf(j) === 'en' ? 'en' : 'mr', srt: srtOf(sh.captions, 1200, sh.ms), tries: 0 });
    saveNS(); log('short: up', j.code, svid, publishAt || 'public');
  } catch (e) {
    log('short ERR', j.code, e.message);
    try { if ((await obsRequest('GetRecordStatus')).responseData?.outputActive) await obsRequest('StopRecord'); } catch { /* */ }
  } finally {
    j.end = null;
    await pageSize(1920, 1080).catch(e => log('OBS back to 1920×1080:', e.message));
  }
}
// captions (owner 2026-12-23: YouTube search reads the words of a video; it cannot write Marathi well itself)
const srtT = ms => { ms = Math.max(0, Math.round(ms)); const h = Math.floor(ms / 3600e3), m = Math.floor(ms % 3600e3 / 60e3), s = Math.floor(ms % 60e3 / 1000); return `${pad(h)}:${pad(m)}:${pad(s)},${String(ms % 1000).padStart(3, '0')}`; };
function srtOf(caps, shift, endMs) {
  const c = caps.map(x => ({ t: x.t + shift, text: String(x.text).replace(/\s+/g, ' ').trim() })).filter(x => x.text);
  return c.map((x, i) => [i + 1, srtT(x.t) + ' --> ' + srtT(Math.min((c[i + 1] ? c[i + 1].t : endMs) - 100, x.t + 15000)), x.text, ''].join('\n')).join('\n');
}
async function sendCaptions() {
  for (const c of [...(NS.caps || [])]) {
    try { await YT.captions(c.vid, c.srt, c.lang); NS.caps = NS.caps.filter(x => x !== c); log('captions sent', c.vid); }
    catch (e) { c.tries++; if (c.tries > 20) NS.caps = NS.caps.filter(x => x !== c); log('captions wait', c.vid, e.message.slice(0, 120)); }
  }
  saveNS();
}
setInterval(() => sendCaptions().catch(() => {}), 20 * 60e3);
// the language the app makes this test in (student-app/dtEngine.js langFor): English medium → en (मराठी stays mr)
const vlangOf = j => j.lang === 'en' ? (j.subject === 'मराठी' ? 'mr' : 'en') : j.lang === 'semi' ? 'semi' : 'mr';
// ~/.nks-youtube/backend.json = { url, key } (key = Render env ENGINE_VIDEO_KEY); unsent videos wait in night.json
async function sendVideos() {
  const cfg = readJ(path.join(YT.DIR, 'backend.json'), null), list = NS.send || [];
  if (!cfg?.key || !list.length) return;
  try {
    const r = await fetch(String(cfg.url).replace(/\/+$/, '') + '/engine-videos/tool', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-engine-video-key': cfg.key }, body: JSON.stringify({ videos: list }) });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.success) { NS.send = []; saveNS(); log('app videos sent:', j.saved); } else log('app videos not sent:', r.status, j.message || '');
  } catch (e) { log('app videos not sent:', e.message); }
}
setInterval(() => sendVideos().catch(() => {}), 15 * 60e3);
async function nightRestore() {
  try { await pageUrl(''); await obsRequest('SetProfileParameter', { parameterCategory: 'SimpleOutput', parameterName: 'VBitrate', parameterValue: '2500' }); await obsRequest('SetVideoSettings', { baseWidth: 1920, baseHeight: 1080, outputWidth: 1280, outputHeight: 720 }); } catch { /* OBS closed */ }
}
// 📱 Shorts of the lives made before Shorts existed (owner 2026-12-23: "ज्यांचे short झाले नाहीत त्यांचे आधी"): one per tick,
// only outside the live windows (05–09, 14–15, 21–22), so the lives keep their time
async function shortBacklog() {
  if (shortsLeft() <= 0) return false;
  const shorts = NS.shorts || {}, sf = NS.shortFails = NS.shortFails || {};
  const code = Object.keys(NS.done).find(k => NS.done[k].ok && NS.done[k].vid && !shorts[k] && (sf[k] || 0) < 2);
  if (!code) return false;
  const course = code.replace(/-\d+-\d+$/, ''); let j = null;
  try { const x = lessonsOf(course).find(l => recJob(l).code === code); if (x) j = recJob(x); } catch { /* */ }
  if (!j) { sf[code] = 9; saveNS(); return true; }
  NIGHT.busy = true; REC.cur = j;
  try {
    await obsUp();
    if ((await obsRequest('GetStreamStatus')).responseData?.outputActive) return false;
    const tdir = path.join(REC_DIR, '_live', fileSafe(path.basename(path.dirname(j.folder)))); fs.mkdirSync(tdir, { recursive: true });
    log('short (old live):', code, NS.done[code].vid);
    await makeShort(j, NS.done[code].vid, NS.done[code].publishAt, tdir);
    if (!(NS.shorts || {})[code]) { sf[code] = (sf[code] || 0) + 1; saveNS(); }
  } catch (e) { log('short backlog', e.message); sf[code] = (sf[code] || 0) + 1; saveNS(); }
  finally { REC.cur = null; NIGHT.busy = false; }
  return true;
}
async function nightTick() {
  if (NIGHT.busy || REC.busy) return;
  // safe restart for code updates (2026-12-23): put a file restart.flag here; the tool stops only between lives and START-LIVE.cmd starts it again
  if (fs.existsSync(path.join(__dirname, 'restart.flag'))) { try { fs.unlinkSync(path.join(__dirname, 'restart.flag')); } catch { /* */ } log('restart (flag) between lives'); process.exit(0); }
  // owner 2026-12-23 "आज stop करा": settings.stopDate = 'YYYY-MM-DD' → no live and no Short that day (a running live ends first)
  { const n = new Date(); if (settings().stopDate === `${n.getFullYear()}-${pad(n.getMonth() + 1)}-${pad(n.getDate())}`) { if (NIGHT.active) { NIGHT.active = false; await nightRestore(); } NIGHT.msg = 'stopped today (settings.stopDate)'; return; } }
  if (Date.now() - (NIGHT.lastEnd || 0) < (+settings().restMin || 0) * 60e3) { NIGHT.msg = 'rest between lives'; return; }   // the PC rests a little after each live
  const ws = windows().filter(w => w.on), c = ws.find(w => windowLeft(w) >= w.liveMin);
  if (!c) { if (NIGHT.active) { NIGHT.active = false; NIGHT.msg = 'window over'; await nightRestore(); } else if (settings().shorts !== false && YT.ready() && await shortBacklog()) return; else NIGHT.msg = ws.length ? 'waiting: ' + ws.map(w => w.name + ' ' + w.start).join(', ') : 'off'; return; }
  let j; try { j = nightNext(c.courses); } catch (e) { NIGHT.msg = 'list error: ' + e.message; return; }
  if (!j) { NIGHT.msg = c.name + ': all tests done 🎉'; return; }
  NIGHT.active = true; await nightLive(j, false, c);
}
setInterval(() => nightTick().catch(e => log('night tick', e.message)), 30000);

// ── http ──
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.mp3': 'audio/mpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.woff': 'font/woff' };
const send = (res, code, body, type = 'application/json') => { res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' }); res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body)); };
const file = (res, f) => fs.existsSync(f) && fs.statSync(f).isFile() ? send(res, 200, fs.readFileSync(f), TYPES[path.extname(f)] || 'application/octet-stream') : send(res, 404, 'not found', 'text/plain');
const body = req => new Promise(ok => { let b = ''; req.on('data', d => { b += d; if (b.length > 1e6) req.destroy(); }); req.on('end', () => ok(b)); });

http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x'), p = decodeURIComponent(u.pathname);
  try {
    if (p === '/' || p === '/live') return file(res, path.join(PUB, 'live.html'));
    if (p === '/settings') return file(res, path.join(PUB, 'settings.html'));
    if (p.startsWith('/pub/')) return file(res, path.join(PUB, path.basename(p)));
    if (p.startsWith('/engine/')) { const n = path.basename(p); return ENGINE_FILES.includes(n) ? file(res, path.join(ROOT, 'admin-app', n)) : send(res, 404, 'no'); }
    if (p.startsWith('/katex/')) { const f = path.join(ROOT, 'js/vendor/katex', p.slice(7)); return f.startsWith(path.join(ROOT, 'js/vendor/katex')) ? file(res, f) : send(res, 404, 'no'); }
    if (p === '/math.js') return file(res, path.join(ROOT, 'core/math.js'));
    if (p === '/api/engine-files') return send(res, 200, ENGINE_FILES);
    if (p === '/api/courses') return send(res, 200, COURSES.map(c => ({ key: c.key, exam: c.exam, lang: c.lang, name: c.name, group: c.group })));
    if (p === '/api/settings' && req.method === 'GET') return send(res, 200, settings());
    if (p === '/api/settings' && req.method === 'POST') { const j = JSON.parse(await body(req)); fs.writeFileSync(SFILE, JSON.stringify(j, null, 1)); return send(res, 200, { ok: true }); }
    if (p === '/api/state') { const sn = slotNow(); return send(res, 200, { ...sn, progress: sn.cur ? state.progress[sn.cur.id] || 0 : 0, chat: { on: !!chat.video, err: chat.err }, obs: obs.msg, today: slotsOn(new Date()) }); }
    if (p === '/api/progress' && req.method === 'POST') { const j = JSON.parse(await body(req)); if (j.id) { state.progress[j.id] = +j.i || 0; saveState(); } return send(res, 200, { ok: true }); }
    if (p === '/api/tts') { const f = await tts(u.searchParams.get('t'), u.searchParams.get('l'), u.searchParams.get('now') === '1'); return file(res, f); }
    if (p === '/api/qr') { const QR = require('qrcode'), to = u.searchParams.get('u'); const png = await QR.toBuffer(to && /^https:\/\/(nkseduorbit\.in|wa\.me|t\.me|play\.google\.com)\//.test(to) ? to : appLink(u.searchParams.get('k')), { margin: 1, width: 520, errorCorrectionLevel: 'M' }); return send(res, 200, png, 'image/png'); }
    // 🎬 recorded videos: add jobs [{course, subject, lesson, lesson_en, li, no}], see the queue, the page's handshake
    if (p === '/api/rec/add' && req.method === 'POST') { const j = JSON.parse(await body(req)); for (const x of j.jobs || []) REC.queue.push(recJob(x)); recLoop(); return send(res, 200, { ok: true, queued: REC.queue.length }); }
    // ▶️ YouTube login (once) and the night lives
    const REDIR = `http://127.0.0.1:${PORT}/yt/callback`;
    if (p === '/yt/login') { res.writeHead(302, { Location: YT.loginUrl(REDIR) }); return res.end(); }
    if (p === '/yt/callback') { const name = await YT.loginDone(u.searchParams.get('code'), REDIR); return send(res, 200, `<meta charset="utf-8"><h1 style="font-family:sans-serif">✅ YouTube जोडलं: ${name.replace(/[<>&]/g, '')}</h1><p style="font-family:sans-serif">ही खिडकी बंद करा.</p>`, 'text/html; charset=utf-8'); }
    if (p === '/api/night/status') { return send(res, 200, { windows: windows().map(w => ({ name: w.name, on: !!w.on, start: w.start, end: w.end, left: windowLeft(w), next: (() => { try { return nightNext(w.courses)?.title; } catch { return null; } })() })), msg: NIGHT.msg, cur: REC.cur?.title, vid: REC.cur?.vid, youtube: YT.ready(), done: Object.keys(NS.done).length }); }
    if (p === '/api/night/test' && req.method === 'POST') {   // one private live now (no public time): the owner checks it
      if (NIGHT.busy || REC.busy) return send(res, 409, { error: 'busy' });
      const j = JSON.parse(await body(req)), list = lessonsOf(j.course), x = list.find(l => new RegExp(j.lesson || '.').test(l.lesson) && l.no === (+j.no || 1));
      if (!x) return send(res, 404, { error: 'no such test' });
      nightLive(recJob(x), true).then(r => { log('night test', JSON.stringify(r)); nightRestore(); });
      return send(res, 200, { ok: true, title: recJob(x).title });
    }
    if (p === '/api/rec/preview') return send(res, 200, recJob({ id: 'preview', course: u.searchParams.get('course'), subject: u.searchParams.get('subject'), lesson: u.searchParams.get('lesson'), li: +u.searchParams.get('li') || 1, no: +u.searchParams.get('no') || 1 }));
    if (p === '/api/rec/status') return send(res, 200, { msg: REC.msg, cur: REC.cur && REC.cur.title, left: REC.queue.length, done: REC.done });
    if (p === '/api/rec/job') { const j = REC.cur && REC.cur.id === u.searchParams.get('id') ? REC.cur : null; return send(res, 200, j ? { ...j, end: undefined } : { none: true }); }
    if (p === '/api/rec/ready' && req.method === 'POST') { const j = JSON.parse(await body(req)); if (REC.cur && REC.cur.id === j.id) { REC.cur.ready = j.none ? 'none' : true; if (j.view) REC.cur.view = j.view; } return send(res, 200, { ok: true }); }
    if (p === '/api/rec/go') return send(res, 200, { go: !!(REC.cur && REC.cur.id === u.searchParams.get('id') && REC.cur.go) });
    if (p === '/api/rec/end' && req.method === 'POST') { const j = JSON.parse(await body(req)); if (REC.cur && REC.cur.id === j.id) REC.cur.end = j; return send(res, 200, { ok: true }); }
    if (p === '/api/chat') { const since = +u.searchParams.get('since') || 0; return send(res, 200, { seq: chat.seq, msgs: chat.msgs.filter(m => m.n > since).slice(-200) }); }
    return send(res, 404, 'not found', 'text/plain');
  } catch (e) { log('ERR', p, e.message); return send(res, 500, { error: e.message }); }
}).listen(PORT, '127.0.0.1', () => { log(`NKs Live: http://localhost:${PORT}/live  ·  settings: http://localhost:${PORT}/settings`); });

chatLoop();
setInterval(obsTick, 20000); obsTick();
