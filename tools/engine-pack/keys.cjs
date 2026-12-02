// Engine pack signing key — run ONCE on the owner's computer:  node tools/engine-pack/keys.cjs
// private key → ~/.nks-engine/engine-signing-key.pem (never in git, never in chat; back it up on a pen drive)
// public key  → tools/engine-pack/public-key.json (goes into the app; safe to share)
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const DIR = path.join(os.homedir(), '.nks-engine'), PRIV = path.join(DIR, 'engine-signing-key.pem'), PUB = path.join(__dirname, 'public-key.json');
if (fs.existsSync(PRIV)) { console.log('A key already exists — not replaced (a new key would make every installed app refuse new packs).'); console.log('private:', PRIV); process.exit(0); }
fs.mkdirSync(DIR, { recursive: true });
const { privateKey, publicKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'P-256' });
fs.writeFileSync(PRIV, privateKey.export({ type: 'pkcs8', format: 'pem' }), { mode: 0o600 });
const jwk = publicKey.export({ format: 'jwk' });
fs.writeFileSync(PUB, JSON.stringify({ kid: 'nks-engine-1', created: new Date().toISOString().slice(0, 10), jwk }, null, 2) + '\n');
console.log('Key made.\n  private (keep safe, copy to a pen drive):', PRIV, '\n  public (for the app):', PUB);
