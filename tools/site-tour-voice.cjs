// site-tour-voice.cjs — Aarohi's voice for the exam pages' talking tour (site/tour.js), made ONCE on this PC.
//   • builds the pages first (node site-build/build.mjs → site-out), opens each exam page and takes the tour's
//     sentences exactly as tour.js speaks them (window.__tourLines)
//   • every new sentence → Edge's free Marathi voice mr-IN-AarohiNeural (TeachingBoard-backend/src/utils/adVoice.js),
//     +12 % (owner 2026-12-19: −15 % and 0 were slow), 48 kbit/s MP3 → site/tour-voice/<hash>.mp3 + index.json (tour.js plays only what index.json lists)
//   • a sentence already made is never made again; changed words → a new file (the old one stays until --clean)
// Usage: node tools/site-tour-voice.cjs [--clean]      (run after the exam texts change, before the site push)
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'site', 'tour-voice'), SITE = path.join(ROOT, 'site-out');
// Edge's free voice (same as Ad Studio's adVoice.js) at 48 kbit/s — small files for village data
const { MsEdgeTTS, OUTPUT_FORMAT } = require(path.join(ROOT, 'TeachingBoard-backend/node_modules/msedge-tts'));
const speak = async (text, rate) => { const tts = new MsEdgeTTS(); try { await tts.setMetadata('mr-IN-AarohiNeural', OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  const { audioStream } = tts.toStream(text, { rate: rate + '%' }); return await new Promise((res, rej) => { const parts = [], tm = setTimeout(() => rej(new Error('timeout')), 30000);
    audioStream.on('data', d => parts.push(d)); audioStream.on('end', () => { clearTimeout(tm); res(Buffer.concat(parts)); }); audioStream.on('error', e => { clearTimeout(tm); rej(e); }); }); } finally { try { tts.close(); } catch (e) {} } };
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); };
// how Aarohi should say what is written (the screen keeps the written form)
const SAY_NEW = [
  // MAHA TET and MHT-CET tours (2026-12-24): every English word said the way a teacher says it
  [/MAHA TET/g, 'महा टीईटी'], [/MHT-CET/g, 'एम एच टी सी ई टी'], [/\bCET\b/g, 'सी ई टी'], [/\bTET\b/g, 'टीईटी'], [/\bOMR\b/g, 'ओ एम आर'],
  [/\bPCM\b/g, 'पी सी एम'], [/\bPCB\b/g, 'पी सी बी'], [/English medium/g, 'इंग्लिश मीडियम'], [/\bEnglish\b/g, 'इंग्लिश'], [/Rotational Dynamics/g, 'रोटेशनल डायनॅमिक्स'],
  [/\bPhysics\b/g, 'फिजिक्स'], [/\bChemistry\b/g, 'केमिस्ट्री'], [/\bMaths\b/g, 'मॅथ्स'], [/\bBiology\b/g, 'बायोलॉजी'], [/\bEngineering\b/g, 'इंजिनिअरिंग'],
  [/\bMedical\b/g, 'मेडिकल'], [/\bPharmacy\b/g, 'फार्मसी'], [/\bAgriculture\b/g, 'ॲग्रिकल्चर'], [/\bnotes\b/g, 'नोट्स'], [/\bmock\b/g, 'मॉक'], [/\bunits\b/g, 'युनिट्स'], [/\bTuition\b/g, 'ट्युशन'],
  [/\bpracticals\b/g, 'प्रॅक्टिकल्स'], [/\bsheet\b/g, 'शीट'], [/(\d+)वी–(\d+)वी/g, '$1वी ते $2वी']];
const SAY_BASE = [
  [/NKs EduOrbit/g, 'एन के एस एज्युऑर्बिट'], [/NMMS/g, 'एन एम एम एस'], [/Digital Teacher/g, 'डिजिटल टीचर'], [/(\d+)–(\d+)/g, '$1 ते $2'],
  [/\bAnalytics\b/g, 'ॲनालिटिक्स'], [/\bInternet\b/g, 'इंटरनेट'], [/\bnet\b/g, 'नेट'], [/\bTest\b/g, 'टेस्ट'], [/\btests?\b/g, m => (m === 'tests' ? 'टेस्ट' : 'टेस्ट')],
  [/\bapp\b/gi, 'ॲप'], [/\bresult\b/g, 'रिझल्ट'], [/\blogin\b/g, 'लॉगिन'], [/\bdata\b/g, 'डेटा'], [/\bplan\b/g, 'प्लॅन'], [/\bnotification\b/g, 'नोटिफिकेशन'],
  [/\brecharge\b/g, 'रिचार्ज'], [/\bphone\b/g, 'फोन'], [/\bcourse\b/g, 'कोर्स'], [/\bGuide\b/g, 'गाईड'], [/\bfree\b/g, 'फ्री'], [/\bdownload\b/g, 'डाउनलोड'], [/"/g, '']];
const SAY = [...SAY_NEW, ...SAY_BASE];
const sayWith = (R, t) => R.reduce((s, [a, b]) => s.replace(a, b), t), spoken = t => sayWith(SAY, t);

(async () => {
  if (!fs.existsSync(path.join(SITE, 'exams'))) throw new Error('build the pages first: node site-build/build.mjs (writes site-out)');
  const srv = http.createServer((q, r) => {
    const u = decodeURIComponent(q.url.split('?')[0]); let f = u.startsWith('/site/') ? path.join(ROOT, u) : path.join(SITE, u);
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': f.endsWith('.js') ? 'text/javascript' : f.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' }); fs.createReadStream(f).pipe(r);
  }).listen(5198);
  const { chromium } = require(path.join(ROOT, 'node_modules/playwright'));
  const br = await chromium.launch(), pg = await br.newPage(), all = new Set();
  for (const slug of fs.readdirSync(path.join(SITE, 'exams')).filter(s => fs.existsSync(path.join(SITE, 'exams', s, 'index.html')))) {
    await pg.goto(`http://localhost:5198/exams/${slug}/`); await pg.waitForFunction(() => window.__tourLines);
    const L = (await pg.evaluate(() => window.__tourLines())).flat(); L.forEach(l => all.add(l)); console.log(slug, L.length, 'sentences');
  }
  await br.close(); srv.close();
  fs.mkdirSync(OUT, { recursive: true });
  const idxF = path.join(OUT, 'index.json'), idx = fs.existsSync(idxF) ? JSON.parse(fs.readFileSync(idxF, 'utf8')) : {};
  let made = 0;
  for (const t of all) {
    // index value = the words Aarohi said; an old file (value 1) is made again only when the new SAY rules change its words
    const h = hash(t), said = idx[h] === 1 ? sayWith(SAY_BASE, t) : idx[h];
    if (idx[h] && said === spoken(t) && fs.existsSync(path.join(OUT, h + '.mp3'))) continue;
    let buf = null; for (let n = 0; n < 3 && !buf; n++) buf = await speak(spoken(t), 12).catch(e => { console.log('retry', e.message); return null; });
    if (!buf) { console.log('FAILED:', t.slice(0, 60)); continue; }
    fs.writeFileSync(path.join(OUT, h + '.mp3'), buf); idx[h] = spoken(t); made++;
  }
  const keep = new Set([...all].map(hash));
  if (process.argv.includes('--clean')) for (const h of Object.keys(idx)) if (!keep.has(h)) { delete idx[h]; fs.rmSync(path.join(OUT, h + '.mp3'), { force: true }); }
  fs.writeFileSync(idxF, JSON.stringify(idx));
  console.log(`sentences ${all.size} · new files ${made} · in index ${Object.keys(idx).length}`);
  process.exit(0);
})().catch(e => { console.error(e.message); process.exit(1); });
