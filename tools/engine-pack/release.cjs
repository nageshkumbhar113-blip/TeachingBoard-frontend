// Engine pack RELEASE (signs engine/manifest.json — the file every app checks):
//   node tools/engine-pack/release.cjs <version>   → that built pack becomes the current one
//   node tools/engine-pack/release.cjs rollback    → back to the pack released before the current one ("परत घ्या")
//   node tools/engine-pack/release.cjs kill | unkill → apps stop using any downloaded pack (bundled copy) / start again
//   node tools/engine-pack/release.cjs status
// The manifest is public only after the website push (git push origin HEAD:main) — and only after the owner's "ok".
const { fs, path, PACKS, MANIFEST, MANIFEST2, HISTORY, sign, verify, sha256, readJson } = require('./common.cjs');
const FPDIR = path.join(__dirname, 'fp');
const [cmd] = process.argv.slice(2);
const hist = readJson(HISTORY, { seq: 0, releases: [] }), cur = hist.releases[hist.releases.length - 1];
const manifest = readJson(MANIFEST, null);

function publish(meta, note, killed = false) {
  const buf = fs.readFileSync(path.join(PACKS, path.basename(meta.file)));
  if (sha256(buf) !== meta.sha256 || buf.length !== meta.size) throw new Error(`pack file ${meta.file} does not match its build record`);
  const m = { seq: hist.seq + 1, version: meta.version, apiVersion: meta.apiVersion, minApp: meta.minApp, file: meta.file, sha256: meta.sha256, size: meta.size, builtAt: meta.builtAt, releasedAt: new Date().toISOString(), killed };
  m.signature = sign(m);
  if (!verify(m)) throw new Error('signature check failed');
  fs.writeFileSync(MANIFEST, JSON.stringify(m, null, 1) + '\n');
  // 🧩 apps 11.0.1+ read manifest2.json (the course-wise file, apiVersion 2); the same seq / version / kill.
  // A pack built before the pieces has no v2 file: then manifest2 says "killed" → those apps use their own copy.
  const m1 = readJson(MANIFEST2, null), v2 = meta.v2;
  if (v2 || m1) {
    if (v2) { const b2 = fs.readFileSync(path.join(PACKS, path.basename(v2.file))); if (sha256(b2) !== v2.sha256 || b2.length !== v2.size) throw new Error(`pack file ${v2.file} does not match its build record`); }
    const src = v2 ? { version: meta.version, apiVersion: v2.apiVersion, file: v2.file, sha256: v2.sha256, size: v2.size, builtAt: meta.builtAt } : m1;
    const n = { seq: m.seq, version: src.version, apiVersion: src.apiVersion, minApp: '11.0.1', file: src.file, sha256: src.sha256, size: src.size, builtAt: src.builtAt, releasedAt: m.releasedAt, killed: killed || !v2 };
    n.signature = sign(n); if (!verify(n)) throw new Error('signature check failed (manifest2)');
    fs.writeFileSync(MANIFEST2, JSON.stringify(n, null, 1) + '\n');
    console.log(`manifest2 seq ${n.seq} → ${n.version}${n.killed ? ' (KILLED)' : ''} — signed ✓`);
  }
  hist.seq = m.seq; if (note !== 'kill' && note !== 'unkill') hist.releases.push({ version: m.version, seq: m.seq, at: m.releasedAt, note });
  hist.log = (hist.log || []).concat({ seq: m.seq, version: m.version, at: m.releasedAt, what: note });
  fs.writeFileSync(HISTORY, JSON.stringify(hist, null, 1) + '\n');
  console.log(`manifest seq ${m.seq} → ${m.version}${killed ? ' (KILLED: apps use their bundled copy)' : ''} — signed ✓\nNot public until the website push.`);
}
const metaOf = v => { const m = readJson(path.join(FPDIR, `${v}.json`), null); if (!m) throw new Error(`no build ${v} (run build.cjs first)`); return m; };

try {
  if (!cmd || cmd === 'status') {
    console.log('current:', manifest ? `seq ${manifest.seq} ${manifest.version}${manifest.killed ? ' KILLED' : ''} signature ${verify(manifest) ? 'ok' : 'BAD'}` : 'none');
    console.log('released:', hist.releases.map(r => r.version).join(' → ') || '—');
    console.log('built:', fs.existsSync(PACKS) ? fs.readdirSync(PACKS).filter(f => /^engine-.*\.(js|enc)$/.test(f)).join(', ') : '—');
  } else if (cmd === 'rollback') {
    // a pack that was rolled back is never chosen again by a later rollback
    hist.bad = [...new Set([...(hist.bad || []), cur?.version].filter(Boolean))];
    const prev = [...hist.releases].reverse().find(r => !hist.bad.includes(r.version) && r.version !== cur?.version);
    if (!prev) throw new Error('nothing to roll back to');
    publish(metaOf(prev.version), `rollback from ${cur.version}`);
  } else if (cmd === 'kill' || cmd === 'unkill') {
    if (!cur) throw new Error('nothing released');
    publish(metaOf(cur.version), cmd, cmd === 'kill');
  } else {
    const meta = metaOf(cmd);
    // Test 1–4 must be the same as the released pack's (build checks this too; this catches releasing an old build)
    if (cur && cur.version !== meta.version) {
      const base = metaOf(cur.version).fingerprints, changed = Object.keys(base).filter(k => meta.fingerprints[k] !== base[k]);
      if (changed.length && !process.argv.includes('--accept-changed-tests')) throw new Error(`${changed.length} Test 1–4 differ from the released pack (e.g. ${changed[0]}). Add --accept-changed-tests if the owner agreed.`);
    }
    publish(meta, 'release');
  }
} catch (e) { console.error('✖ ' + e.message); process.exit(1); }
