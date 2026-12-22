// ▶️ YouTube Data API for the night lives (owner 2026-12-21): the owner logs in once (Google OAuth, "Desktop app"
// client of the Cloud project nks-eduorbit-ads, published "In production" so the login does not end after 7 days).
// Files (never in git): ~/.nks-youtube/client.json (downloaded from Cloud Console › Credentials) and token.json.
const fs = require('fs'), path = require('path'), os = require('os');
const DIR = path.join(os.homedir(), '.nks-youtube'), CLIENT = path.join(DIR, 'client.json'), TOKEN = path.join(DIR, 'token.json');
const SCOPE = 'https://www.googleapis.com/auth/youtube https://www.googleapis.com/auth/youtube.force-ssl https://www.googleapis.com/auth/yt-analytics.readonly';   // force-ssl: captions   // + Analytics (views, CTR, watch time) — needs a new login once
const API = 'https://www.googleapis.com/youtube/v3';
fs.mkdirSync(DIR, { recursive: true });
const readJ = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } };
const client = () => { const c = readJ(CLIENT, null); return c && (c.installed || c.web) || null; };
const ready = () => !!(client() && readJ(TOKEN, {}).refresh_token);

function loginUrl(redirect) {
  const c = client(); if (!c) throw new Error('client.json missing in ' + DIR);
  return 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id: c.client_id, redirect_uri: redirect, response_type: 'code', scope: SCOPE, access_type: 'offline', prompt: 'consent' });
}
async function loginDone(code, redirect) {
  const c = client();
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ code, client_id: c.client_id, client_secret: c.client_secret, redirect_uri: redirect, grant_type: 'authorization_code' }) });
  const j = await r.json(); if (!j.refresh_token) throw new Error('login: ' + JSON.stringify(j).slice(0, 200));
  fs.writeFileSync(TOKEN, JSON.stringify({ ...j, at: Date.now() }));
  const me = await call('GET', '/channels?part=snippet&mine=true');
  return me.items?.[0]?.snippet?.title || '';
}
let access = { token: '', until: 0 };
async function token() {
  if (access.token && Date.now() < access.until) return access.token;
  const c = client(), t = readJ(TOKEN, {}); if (!c || !t.refresh_token) throw new Error('YouTube: not logged in (open http://localhost:4990/yt/login)');
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ client_id: c.client_id, client_secret: c.client_secret, refresh_token: t.refresh_token, grant_type: 'refresh_token' }) });
  const j = await r.json(); if (!j.access_token) throw new Error('YouTube token: ' + JSON.stringify(j).slice(0, 200));
  access = { token: j.access_token, until: Date.now() + (j.expires_in - 120) * 1000 }; return access.token;
}
async function call(method, p, body, raw) {
  const h = { Authorization: 'Bearer ' + await token() };
  if (body && !raw) h['Content-Type'] = 'application/json';
  if (raw) h['Content-Type'] = raw;
  const r = await fetch((p.startsWith('http') ? '' : API) + p, { method, headers: h, body: body ? (raw ? body : JSON.stringify(body)) : undefined });
  const t = await r.text(); let j = {}; try { j = t ? JSON.parse(t) : {}; } catch { j = { text: t }; }
  if (!r.ok) throw new Error(`YouTube ${method} ${p.split('?')[0]}: ${r.status} ${j.error?.message || t.slice(0, 200)}`);
  return j;
}

// one reusable stream for every night live (OBS sends to its key)
async function stream() {
  const l = await call('GET', '/liveStreams?part=id,snippet,cdn,contentDetails&mine=true&maxResults=50');
  let s = (l.items || []).find(x => x.snippet?.title === 'NKs Night Lives');
  if (!s) s = await call('POST', '/liveStreams?part=id,snippet,cdn,contentDetails', { snippet: { title: 'NKs Night Lives' }, cdn: { ingestionType: 'rtmp', resolution: '1080p', frameRate: '30fps' }, contentDetails: { isReusable: true } });
  return { id: s.id, server: s.cdn.ingestionInfo.ingestionAddress, key: s.cdn.ingestionInfo.streamName };
}
// 🧹 owner 2026-12-22 fix: a live left from a stopped run stays bound to our stream, and YouTube then starts THAT one
// instead of the new one. Before a new live: the old ones on our stream are ended (live) or deleted (never started).
async function clearStream(streamId) {
  for (const st of ['upcoming', 'active']) {
    const r = await call('GET', `/liveBroadcasts?part=id,status,contentDetails&broadcastStatus=${st}&maxResults=50`);
    for (const b of r.items || []) {
      if (b.contentDetails?.boundStreamId !== streamId) continue;
      if (b.status?.lifeCycleStatus === 'live') await complete(b.id).catch(() => {});
      else await call('DELETE', `/liveBroadcasts?id=${b.id}`).catch(() => {});
    }
  }
}
const drop = id => call('DELETE', `/liveBroadcasts?id=${id}`);
// a private live, starts and ends by itself with the stream; Made for Kids = no (owner: the videos are for parents)
async function broadcast({ title, description, streamId, privacy = 'private' }) {
  const b = await call('POST', '/liveBroadcasts?part=id,snippet,status,contentDetails', {
    snippet: { title: title.slice(0, 100), description: description.slice(0, 4900), scheduledStartTime: new Date(Date.now() + 60e3).toISOString() },
    status: { privacyStatus: privacy, selfDeclaredMadeForKids: false },
    // autoStop OFF (2026-12-21: a 1-minute internet drop made YouTube end the live while OBS reconnected); the tool ends it
    contentDetails: { enableAutoStart: true, enableAutoStop: false, enableDvr: true, recordFromStart: true, latencyPreference: 'normal', monitorStream: { enableMonitorStream: false } },
  });
  await call('POST', `/liveBroadcasts/bind?id=${b.id}&streamId=${streamId}&part=id,contentDetails`);
  return b.id;
}
// end the live ("complete") — after OBS has stopped
const complete = id => call('POST', `/liveBroadcasts/transition?broadcastStatus=complete&id=${id}&part=status`);
const status = async id => (await call('GET', `/liveBroadcasts?part=status&id=${id}`)).items?.[0]?.status || {};
const thumbnail = (id, png) => call('POST', `https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=${id}`, fs.readFileSync(png), 'image/png');
async function playlist(title, cache) {
  if (cache[title]) return cache[title];
  let pageToken = '', found = null;
  do { const l = await call('GET', `/playlists?part=id,snippet&mine=true&maxResults=50${pageToken ? '&pageToken=' + pageToken : ''}`); found = (l.items || []).find(x => x.snippet.title === title); pageToken = l.nextPageToken || ''; } while (!found && pageToken);
  if (!found) found = await call('POST', '/playlists?part=id,snippet,status', { snippet: { title, defaultLanguage: 'mr' }, status: { privacyStatus: 'public' } });
  return (cache[title] = found.id);
}
const addToPlaylist = (pl, vid) => call('POST', '/playlistItems?part=snippet', { snippet: { playlistId: pl, resourceId: { kind: 'youtube#video', videoId: vid } } });
// after the live: the description with the chapters, the tags, and the time it goes public by itself
async function finish(id, { title, description, tags, publishAt, privacy = 'private' }) {
  return call('PUT', '/videos?part=snippet,status', {
    id, snippet: { title: title.slice(0, 100), description: description.slice(0, 4900), tags, categoryId: '27', defaultLanguage: 'mr', defaultAudioLanguage: 'mr' },
    // a status update resets what it does not name: embeddable / stats stay on
    status: { privacyStatus: privacy, ...(privacy === 'private' ? { publishAt } : {}), selfDeclaredMadeForKids: false, embeddable: true, publicStatsViewable: true },
  });
}
// captions (SRT) for a video: the teacher's own words, so YouTube search can read them (owner 2026-12-23)
async function captions(videoId, srt, language = 'mr') {
  const old = await call('GET', `/captions?part=snippet&videoId=${videoId}`);
  if ((old.items || []).some(c => c.snippet.language === language && c.snippet.trackKind !== 'asr')) return 'exists';
  const b = 'nksCaptionPart';
  const body = `--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n` + JSON.stringify({ snippet: { videoId, language, name: language === 'mr' ? 'मराठी' : 'English', isDraft: false } }) +
    `\r\n--${b}\r\nContent-Type: application/octet-stream\r\n\r\n${srt}\r\n--${b}--`;
  return call('POST', 'https://www.googleapis.com/upload/youtube/v3/captions?part=snippet&uploadType=multipart', Buffer.from(body, 'utf8'), `multipart/related; boundary=${b}`);
}
// a recorded video (the Shorts) — resumable upload: the details first, then the file in one PUT
async function upload(file, { title, description, tags = [], publishAt = null, privacy = 'private', lang = 'mr' }) {
  const buf = fs.readFileSync(file);
  const meta = { snippet: { title: title.slice(0, 100), description: description.slice(0, 4900), tags, categoryId: '27', defaultLanguage: lang, defaultAudioLanguage: lang },
    status: { privacyStatus: privacy, ...(privacy === 'private' && publishAt ? { publishAt } : {}), selfDeclaredMadeForKids: false, embeddable: true, publicStatsViewable: true } };
  const r = await fetch('https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status', { method: 'POST',
    headers: { Authorization: 'Bearer ' + await token(), 'Content-Type': 'application/json; charset=UTF-8', 'X-Upload-Content-Type': 'video/mp4', 'X-Upload-Content-Length': String(buf.length) }, body: JSON.stringify(meta) });
  const at = r.headers.get('location'); if (!r.ok || !at) throw new Error(`YouTube upload start: ${r.status} ${(await r.text()).slice(0, 200)}`);
  const u = await fetch(at, { method: 'PUT', headers: { Authorization: 'Bearer ' + await token(), 'Content-Type': 'video/mp4' }, body: buf });
  const t = await u.text(); let j = {}; try { j = JSON.parse(t); } catch { /* */ }
  if (!u.ok || !j.id) throw new Error(`YouTube upload: ${u.status} ${j.error?.message || t.slice(0, 200)}`);
  return j.id;
}
module.exports = { upload, captions, DIR, ready, loginUrl, loginDone, stream, broadcast, status, complete, clearStream, drop, thumbnail, playlist, addToPlaylist, finish, call };
