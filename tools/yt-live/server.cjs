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
  const t = String(text || '').replace(/s+/g, ' ').trim().slice(0, 900), v = VOICE[lang] || VOICE.mr, rate = settings().voiceRate ?? 0;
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
    if (p === '/api/qr') { const QR = require('qrcode'); const png = await QR.toBuffer(appLink(u.searchParams.get('k')), { margin: 1, width: 520, errorCorrectionLevel: 'M' }); return send(res, 200, png, 'image/png'); }
    if (p === '/api/chat') { const since = +u.searchParams.get('since') || 0; return send(res, 200, { seq: chat.seq, msgs: chat.msgs.filter(m => m.n > since).slice(-200) }); }
    return send(res, 404, 'not found', 'text/plain');
  } catch (e) { log('ERR', p, e.message); return send(res, 500, { error: e.message }); }
}).listen(PORT, '127.0.0.1', () => { log(`NKs Live: http://localhost:${PORT}/live  ·  settings: http://localhost:${PORT}/settings`); });

chatLoop();
setInterval(obsTick, 20000); obsTick();
