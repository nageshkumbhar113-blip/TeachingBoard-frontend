// shared by build.cjs / release.cjs
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const ROOT = path.join(__dirname, '../..');
const OUT = path.join(ROOT, 'engine'), PACKS = path.join(OUT, 'packs');
const MANIFEST = path.join(OUT, 'manifest.json'), HISTORY = path.join(__dirname, 'history.json');
const PRIV = path.join(os.homedir(), '.nks-engine', 'engine-signing-key.pem'), PUB = path.join(__dirname, 'public-key.json');
// the files of the pack, in load order (same order as admin.html)
const FILES = ['figureGen.js', 'schGen.js', 'schLang.js', 'sch7.js', 'sch7Mr.js', 'sch7En.js', 'schFig.js', 'schStock.js', 'engineApi.js'].map(f => path.join(ROOT, 'admin-app', f));
const API_VERSION = 1;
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
module.exports = { fs, path, ROOT, OUT, PACKS, MANIFEST, HISTORY, PRIV, PUB, FILES, API_VERSION, signedText, sha256, readJson, sign, verify };
