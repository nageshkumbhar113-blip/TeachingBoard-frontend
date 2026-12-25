// Engine pack BUILD:  node tools/engine-pack/build.cjs [--bundle] [--minApp=9.2.0] [--accept=<key>,<key>|all] [--no-audit]
// 1) gates: engine audit + same-value check must PASS
// 2) one file engine/packs/engine-<version>.js (the admin-app engine files, as they are)
// 3) the built file itself is loaded ALONE in a browser: ENGINE works, every lesson × Test 1–4 × medium is made
// 4) Test 1–4 fingerprints compared with the RELEASED pack: a changed Test stops the build (teachers' videos
//    are made on them) unless the owner accepts it by name (--accept=<key> or --accept=all)
// Nothing goes live here: release.cjs signs the manifest; the website push makes it public.
const { fs, path, ROOT, PACKS, HISTORY, FILES, API_VERSION, API_VERSION2, CHUNKS, NEED, sha256, readJson, lock, unlock } = require('./common.cjs');
const { execFile, execFileSync } = require('child_process');
const arg = n => (process.argv.find(a => a.startsWith(`--${n}=`)) || '').split('=').slice(1).join('=');
const has = n => process.argv.includes(`--${n}`);
const minApp = arg('minApp') || '9.2.0', accept = new Set((arg('accept') || '').split(',').filter(Boolean));
const FPDIR = path.join(__dirname, 'fp');
const pool = async (items, n, fn) => { const q = [...items]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await fn(q.shift()); })); };
const accepted = k => accept.has('all') || accept.has(k) || accept.has(k.split('|')[0] + '|*');   // --accept=nmms8|* = every test of one course

(async () => {
  // 1) gates
  // 0) TET data (notes, साठा, चालू घडामोडी) from E:\TET PAPERS → admin-app/tetData.js
  console.log(execFileSync(process.execPath, [path.join(__dirname, 'tet-compile.cjs')], { encoding: 'utf8' }).trim());
  console.log(execFileSync(process.execPath, [path.join(__dirname, 'notes-compile.cjs')], { encoding: 'utf8' }).trim());
  console.log(execFileSync(process.execPath, [path.join(__dirname, 'demos-compile.cjs')], { encoding: 'utf8' }).trim());   // teaching demos, one per question type
  console.log(execFileSync(process.execPath, [path.join(__dirname, 'aissee-compile.cjs')], { encoding: 'utf8' }).trim());   // AISSEE (E:\AISSEE PAPERS) → admin-app/aisseeData.js
  console.log(execFileSync(process.execPath, [path.join(__dirname, 'nmms-compile.cjs')], { encoding: 'utf8' }).trim());   // 8वी NMMS (E:/NMMS PAPERS) → admin-app/nmmsData.js
  // the gates only read the compiled files, so 3 run side by side; any FAIL still stops the build
  if (!has('no-audit')) {
    const gates = [['audit.cjs', ['30']], ['sameval.cjs', []], ['tet-gate.cjs', ['--quick']], ['aissee-gate.cjs', ['--quick']], ['nmms-gate.cjs', ['--quick']], ['notes-gate.cjs', []]];
    let failed = 0;
    await pool(gates, 3, ([f, a]) => new Promise(done => execFile(process.execPath, [path.join(__dirname, f), ...a], { encoding: 'utf8', maxBuffer: 64e6 }, (e, out) => {
      if (!e) console.log(`gate ${f} … ${(String(out).match(/GATE: \w+|gate PASS/) || ['?'])[0]}`);
      else { failed++; console.log(`gate ${f} … FAIL\n` + (String(out || '').split('\n').filter(l => /CRASH|SAME AS|GATE|FAIL|not defined|empty|missing|undefined/.test(l)).slice(0, 20).join('\n') || e.message)); }
      done();
    })));
    if (failed) process.exit(1);
  }
  // 2) bundle
  const d = new Date(), day = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
  fs.mkdirSync(PACKS, { recursive: true }); fs.mkdirSync(FPDIR, { recursive: true });
  let n = 1; while (fs.existsSync(path.join(PACKS, `engine-${day}-${n}.js`)) || fs.existsSync(path.join(PACKS, `engine-${day}-${n}.enc`))) n++;
  const version = `${day}-${n}`, file = `packs/engine-${version}.enc`;
  const parts = FILES.map(f => `\n/* ── ${path.basename(f)} ── */\n` + fs.readFileSync(f, 'utf8'));
  const plain = `(function () {\nwindow.ENGINE_PACK_VERSION = ${JSON.stringify(version)};\n${parts.join('\n')}\n})();\n`;
  // 🔒 minified (no comments, short local names) — what is tested below is exactly what ships
  const { minify } = require(path.join(__dirname, 'node_modules/terser'));
  const code = (await minify(plain, { compress: false, mangle: true, format: { comments: false } })).code;
  const tmp = path.join(PACKS, `.engine-${version}.tmp.js`); fs.writeFileSync(tmp, code);
  // 🧩 the course-wise pieces (apiVersion 2): the same files in the same order, each piece minified on its own
  const order = CHUNKS.flatMap(([, fs2]) => fs2), names = FILES.map(f => path.basename(f));
  if (order.join() !== names.join()) { console.log('BUILD FAIL: common.cjs CHUNKS must hold every FILES file in the same order\n  FILES : ' + names.join(' ') + '\n  CHUNKS: ' + order.join(' ')); process.exit(1); }
  const chunk = {};
  for (const [i, [id, fs2]] of CHUNKS.entries()) {
    const src = `(function () {\n${i ? '' : `window.ENGINE_PACK_VERSION = ${JSON.stringify(version)};\n`}${fs2.map(f => `\n/* ── ${f} ── */\n` + fs.readFileSync(path.join(ROOT, 'admin-app', f), 'utf8')).join('\n')}\n})();\n`;
    chunk[id] = (await minify(src, { compress: false, mangle: true, format: { comments: false } })).code;
  }

  // 3) the built file alone, in a browser
  const { chromium } = require(path.join(ROOT, 'node_modules/playwright'));
  const br = await chromium.launch(), pg = await br.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await pg.setContent('<!doctype html><meta charset="utf-8"><body></body>');
  await pg.addScriptTag({ content: code });
  const TESTS = async only => {
    const E = window.ENGINE, out = { fp: {}, h: {}, fails: [], n: 0 };
    const hash = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36) + '.' + s.length; };
    if (!E) return { fails: ['ENGINE missing'] };
    out.api = E.apiVersion; out.version = E.version;
    for (const c of E.catalog()) { if (only && !only.includes(String(c.exam))) continue; for (const s of c.subjects) for (const l of s.lessons) for (const lang of ['mr', 'mrd', 'en', 'semi']) {
      if (lang === 'en' && s.subject === 'मराठी') continue;
      for (const no of [1, 2, 3, 4]) {
        const key = [c.exam, s.subject, l.name, no, lang].join('|');
        try { const qs = await E.fixedTest({ exam: c.exam, subject: s.subject, lesson: l.name, no, lang }); out.n += qs.length; if (qs.length !== 20) out.fails.push(`${key}: ${qs.length} questions`); out.fp[key] = E.fingerprint(qs); out.h[key] = hash(JSON.stringify(qs)); }
        catch (e) { out.fails.push(`${key}: ${e.message}`); }
      }
    } }
    // a new (random) test and a paper still work
    try { const c = E.catalog('4')[0]; await E.make({ exam: '4', subject: c.subjects[0].subject, count: 20, level: 3 }); await E.paper({ exam: '4', parts: c.subjects.map(s => ({ subject: s.subject, count: 5 })) }); } catch (e) { out.fails.push('make/paper: ' + e.message); }
    return out;
  };
  const r = await pg.evaluate(`(${TESTS})(null)`);
  // 🧩 every course's pieces alone, in order: the same Test 1–4 (every question, teacher included) as the full pack
  const sets = {}; for (const [ex, ids] of Object.entries(NEED)) { const k = CHUNKS.map(([id]) => id).filter(id => ids.includes(id)).join(','); (sets[k] = sets[k] || []).push(ex); }
  const known = Object.keys(r.fp).map(k => k.split('|')[0]).filter((v, i, a) => a.indexOf(v) === i), noNeed = known.filter(ex => !NEED[ex]);
  if (noNeed.length) r.fails.push(`exam ${noNeed.join(', ')} has no pieces in common.cjs NEED`);
  await pool(Object.entries(sets), 3, async ([k, exams]) => {
    const b2 = await chromium.launch(), p2 = await b2.newPage(), e2 = []; p2.on('pageerror', e => e2.push(e.message));
    await p2.setContent('<!doctype html><meta charset="utf-8"><body></body>');
    for (const id of k.split(',')) await p2.addScriptTag({ content: chunk[id] });
    const r2 = await p2.evaluate(`(${TESTS})(${JSON.stringify(exams)})`); await b2.close();
    const want = Object.keys(r.h).filter(x => exams.includes(x.split('|')[0])), bad = want.filter(x => r2.h[x] !== r.h[x] || r2.fp[x] !== r.fp[x]);
    if (e2.length || r2.fails.length || bad.length || !want.length) r.fails.push(`pieces ${k} (${exams.join(' ')}): ${[...e2, ...r2.fails, ...bad.map(x => 'differs ' + x)].slice(0, 5).join(' | ') || 'no tests'}`);
    else console.log(`pieces for ${exams.join(' ')}: ${want.length} tests same as the full pack (${k.split(',').length} of ${CHUNKS.length} pieces, ${(k.split(',').reduce((a, id) => a + chunk[id].length, 0) / 1024).toFixed(0)} KB)`);
  });
  await br.close(); fs.unlinkSync(tmp);
  if (errs.length) r.fails.push(...errs.map(e => 'page: ' + e));
  if (r.api !== API_VERSION) r.fails.push(`apiVersion ${r.api} ≠ ${API_VERSION}`);
  if (r.version !== version) r.fails.push(`version ${r.version} ≠ ${version}`);
  if (r.fails.length) { console.log('BUILD FAIL:\n' + r.fails.slice(0, 30).join('\n')); process.exit(1); }
  console.log(`pack works alone: ${Object.keys(r.fp).length} fixed tests (${r.n} questions)`);

  // 4) Test 1–4 must equal the released pack's
  const hist = readJson(HISTORY, { releases: [] }), cur = hist.releases[hist.releases.length - 1];
  const base = cur ? readJson(path.join(FPDIR, `${cur.version}.json`), null) : null;
  if (base) {
    const changed = Object.keys(base.fingerprints).filter(k => r.fp[k] !== base.fingerprints[k]);
    const bad = changed.filter(k => !accepted(k));
    { const by = {}; changed.forEach(k => { const e = k.split('|')[0]; by[e] = (by[e] || 0) + 1; }); console.log(`Test 1–4 vs released ${cur.version}: ${changed.length} changed ${JSON.stringify(by)}${changed.length ? ', accepted ' + (changed.length - bad.length) : ''}`); }
    if (bad.length) { console.log('BUILD STOPPED — these Test 1–4 changed (videos may not match):\n' + bad.slice(0, 40).map(k => '  ' + k + (r.fp[k] ? '' : '  (gone: lesson renamed / removed?)')).join('\n') + (bad.length > 40 ? `\n  … ${bad.length - 40} more` : '') + '\nIf this is on purpose: --accept=<key>,<key> (or --accept=all)'); process.exit(1); }
  } else console.log('no released pack yet — fingerprints become the first baseline at release');

  // 🔒 locked: AES-256-GCM; the check that it opens back to the tested code
  const locked = lock(code); if (unlock(locked) !== code) { console.log('BUILD FAIL: the lock does not open'); process.exit(1); }
  const buf = Buffer.from(locked), meta = { version, apiVersion: API_VERSION, minApp, file, sha256: sha256(buf), size: buf.length, builtAt: new Date().toISOString(), fingerprints: r.fp };
  fs.writeFileSync(path.join(PACKS, `engine-${version}.enc`), buf);
  // 🧩 apiVersion 2 file: every piece locked on its own, so a phone opens only its course's pieces
  const p2 = { format: 2, version, order: CHUNKS.map(([id]) => id), need: NEED, chunks: {} };
  for (const [id] of CHUNKS) { p2.chunks[id] = lock(chunk[id]); if (unlock(p2.chunks[id]) !== chunk[id]) { console.log('BUILD FAIL: piece lock does not open ' + id); process.exit(1); } }
  const buf2 = Buffer.from('NKSPACK2' + JSON.stringify(p2)), file2 = `packs/engine-${version}.p2`;
  fs.writeFileSync(path.join(PACKS, `engine-${version}.p2`), buf2);
  meta.v2 = { apiVersion: API_VERSION2, file: file2, sha256: sha256(buf2), size: buf2.length };
  fs.writeFileSync(path.join(FPDIR, `${version}.json`), JSON.stringify(meta, null, 1));
  // --bundle: this pack also becomes the app's own copy (student-app/engine/, goes into the next AAB)
  if (has('bundle')) {
    const BD = path.join(ROOT, 'student-app', 'engine'); fs.mkdirSync(BD, { recursive: true });
    fs.writeFileSync(path.join(BD, 'engine-bundled.enc'), buf2);   // 🧩 the app (11.0.1+) carries the course-wise file
    try { fs.unlinkSync(path.join(BD, 'engine-bundled.js')); } catch { /* none */ }   // never an open copy in the app
    fs.writeFileSync(path.join(BD, 'bundled.json'), JSON.stringify({ version, format: 2, sha256: meta.v2.sha256, size: buf2.length, builtAt: meta.builtAt }, null, 1) + '\n');
    console.log('app copy → student-app/engine/engine-bundled.enc (locked)');
  }
  // the server's engine-course list (subjects, lessons, kinds, samples) from this engine — the server makes the courses
  try { console.log(execFileSync(process.execPath, [path.join(__dirname, 'courses.cjs')], { encoding: 'utf8' }).trim()); } catch (e) { console.log('courses list FAIL', String(e.stdout || e.message).slice(0, 300)); process.exit(1); }
  console.log(`BUILT ${file}  ${(plain.length / 1024).toFixed(0)} KB → minified ${(code.length / 1024).toFixed(0)} KB → locked ${(buf.length / 1024).toFixed(0)} KB  sha256 ${meta.sha256.slice(0, 16)}…\nnext: node tools/engine-pack/release.cjs ${version}`);
})().catch(e => { console.error(e); process.exit(1); });
