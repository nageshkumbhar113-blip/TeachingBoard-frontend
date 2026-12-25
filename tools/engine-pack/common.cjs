// shared by build.cjs / release.cjs
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const ROOT = path.join(__dirname, '../..');
const OUT = path.join(ROOT, 'engine'), PACKS = path.join(OUT, 'packs');
const MANIFEST = path.join(OUT, 'manifest.json'), HISTORY = path.join(__dirname, 'history.json');
const PRIV = path.join(os.homedir(), '.nks-engine', 'engine-signing-key.pem'), PUB = path.join(__dirname, 'public-key.json');
// the files of the pack, in load order (same order as admin.html)
const FILES = ['figureGen.js', 'schGen.js', 'schLang.js', 'sch7.js', 'sch7Mr.js', 'sch7En.js', 'tetData.js', 'schTet.js', 'schFig.js', 'aisseeData.js', 'schAisseeEn.js', 'schAisseeMr.js', 'schAissee.js', 'nmmsData.js', 'nmmsEnData.js', 'schNmms.js', 'schNmmsEn1.js', 'schNmmsEn2.js', 'schNmmsEn3.js', 'schNmmsEn4.js', 'schNmmsEn5.js', 'schNmmsEn6.js', 'schNmmsEn9.js', 'schCetKit.js', 'schCetPhy.js', 'schCetPhy2.js', 'schCetPhy3.js', 'schCetChe.js', 'schCetChe2.js', 'schCetChe3.js', 'schCetMat.js', 'schCetBio.js', 'schCetBio2.js', 'schCet.js', 'schStock.js', 'kindNamesEn.js', 'engineApi.js', 'kindTeach.js', 'teach4.js', 'teach4b.js', 'teach4l.js', 'teach7m.js', 'teach7b.js', 'teach7l.js', 'notesData.js', 'demoData.js', 'notesView.js', 'soundData.js', 'notesTeach.js', 'teachBoard.js'].map(f => path.join(ROOT, 'admin-app', f));
const API_VERSION = 1;
// ── 🧩 the course-wise pack (apiVersion 2, app 11.0.1+, owner 2026-12-16): the same files cut into pieces in the SAME
// order; a phone starts only the pieces its course needs (4थी never starts MAHATET / AISSEE). The order never changes
// (a later file fixes the earlier ones' lessons), so a course's pieces in this order make exactly the full pack's tests —
// build.cjs checks that for every course. AISSEE uses schTet's table kit, not its data (tetData stays out).
// A new file must be put in a piece here, a new exam in NEED (else the build stops).
const API_VERSION2 = 2, MANIFEST2 = path.join(OUT, 'manifest2.json');
const CHUNKS = [
  ['core1', ['figureGen.js', 'schGen.js', 'schLang.js']],
  ['s7', ['sch7.js', 'sch7Mr.js', 'sch7En.js']],
  ['tetData', ['tetData.js']],
  ['tetCode', ['schTet.js']],
  ['core2', ['schFig.js']],
  ['ais', ['aisseeData.js', 'schAisseeEn.js', 'schAisseeMr.js', 'schAissee.js']],
  ['n8', ['nmmsData.js', 'nmmsEnData.js', 'schNmms.js', 'schNmmsEn1.js', 'schNmmsEn2.js', 'schNmmsEn3.js', 'schNmmsEn4.js', 'schNmmsEn5.js', 'schNmmsEn6.js', 'schNmmsEn9.js']],
  ['cet', ['schCetKit.js', 'schCetPhy.js', 'schCetPhy2.js', 'schCetPhy3.js', 'schCetChe.js', 'schCetChe2.js', 'schCetChe3.js', 'schCetMat.js', 'schCetBio.js', 'schCetBio2.js', 'schCet.js']],
  ['core3', ['schStock.js', 'kindNamesEn.js', 'engineApi.js', 'kindTeach.js', 'teach4.js', 'teach4b.js', 'teach4l.js']],
  ['t7', ['teach7m.js', 'teach7b.js', 'teach7l.js']],
  ['core4', ['notesData.js', 'demoData.js', 'notesView.js', 'soundData.js', 'notesTeach.js', 'teachBoard.js']],
];
const CORE = ['core1', 'core2', 'core3', 'core4'], C7 = [...CORE, 's7', 't7'], TETC = [...C7, 'tetData', 'tetCode'];
const NEED = { 4: CORE, 7: C7, tet1: TETC, tet2ms: TETC, tet2ss: TETC, aissee6: [...C7, 'tetCode', 'ais'], nmms8: [...TETC, 'n8'], mhtpcm: [...CORE, 'cet'], mhtpcb: [...CORE, 'cet'] };
// 🔒 the pack's lock (owner 2026-12-04): the pack is minified and AES-256-GCM encrypted; the app opens it only in
// memory. The same text is in student-app/engineLoader.js (LOCK). Keeps the engine from being copied out of the APK
// or the website by anyone who opens the file (it cannot stop a determined reverse-engineer — nothing on a phone can).
const LOCK = 'nks-engine-lock-v1|owaQWHlNdE2N6a/LnM3TMudMNORXMTI/';
function lock(code) {
  const key = crypto.createHash('sha256').update(LOCK).digest(), iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', key, iv), data = Buffer.concat([c.update(require('zlib').gzipSync(Buffer.from(code, 'utf8'), { level: 9 })), c.final(), c.getAuthTag()]);
  return `NKSENC2:${iv.toString('base64')}:${data.toString('base64')}`;
}
function unlock(text) {
  const [tag, ivb, db] = String(text).split(':'); if (tag !== 'NKSENC2') return text;
  const key = crypto.createHash('sha256').update(LOCK).digest(), buf = Buffer.from(db, 'base64');
  const d = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(ivb, 'base64')); d.setAuthTag(buf.subarray(buf.length - 16));
  return require('zlib').gunzipSync(Buffer.concat([d.update(buf.subarray(0, buf.length - 16)), d.final()])).toString('utf8');
}
// the signed text: the app rebuilds exactly this string from the manifest and checks the signature on it
const signedText = m => ['nks-engine', m.seq, m.version, m.apiVersion, m.minApp, m.file, m.sha256, m.size, m.killed ? 1 : 0].join('|');
const sha256 = buf => crypto.createHash('sha256').update(buf).digest('hex');
const readJson = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } };
function sign(m) {
  if (!fs.existsSync(PRIV)) throw new Error('signing key missing — run: node tools/engine-pack/keys.cjs');
  const key = crypto.createPrivateKey(fs.readFileSync(PRIV));
  return crypto.sign('sha256', Buffer.from(signedText(m)), { key, dsaEncoding: 'ieee-p1363' }).toString('base64');
}
function verify(m) {
  const pub = crypto.createPublicKey({ key: readJson(PUB).jwk, format: 'jwk' });
  return crypto.verify('sha256', Buffer.from(signedText(m)), { key: pub, dsaEncoding: 'ieee-p1363' }, Buffer.from(m.signature, 'base64'));
}
module.exports = { fs, path, ROOT, OUT, PACKS, MANIFEST, HISTORY, PRIV, PUB, FILES, API_VERSION, API_VERSION2, MANIFEST2, CHUNKS, NEED,signedText, sha256, readJson, sign, verify, lock, unlock };
