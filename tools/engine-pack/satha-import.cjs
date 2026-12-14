// साठा IMPORT: E:\TET PAPERS\Satha\<विषय>\<ID>_*.txt (and चालू घडामोडी\CA-YYYY-MM.txt) → E:\TET PAPERS\Data\review\<ID>.tsv
//   every row gets a status: नवे · आधीच (already in the engine) · विसंगत (same left, different answer) · स्वरूप-चूक (wrong columns/date) · दुबार (twice in one file)
//   CA (J9): the 7-column file of CA_PROMPT.md (with level AISSEE / TET / दोन्ही) and the old 4-column file, see ca-rows.cjs;
//   date must be real, in the file's month and not in the future; the approved row is date, event, person, class, level (tab-separated)
//   node tools/engine-pack/satha-import.cjs                → review files for everything in Satha
//   node tools/engine-pack/satha-import.cjs --approve <ID>  → rows marked नवे / ok in the review file go to Data\approved\<ID>.tsv
//   then: node tools/engine-pack/tet-compile.cjs  (→ admin-app/tetData.js) and the usual pack build/release.
// Nothing here is used by students until Claude has checked the review file against a textbook / official source.
const fs = require('fs'), path = require('path');
const { ROOT, FILES } = require('./common.cjs');
const BASE = process.env.SATHA_TEST_BASE || 'E:/TET PAPERS',   // SATHA_TEST_BASE: a throw-away copy for tests (never the real Dataapproved)
  SATHA = `${BASE}/Satha`, REV = `${BASE}/Data/review`, APP = `${BASE}/Data/approved`;
const CA = require('./ca-rows.cjs');
const MAP = JSON.parse(fs.readFileSync(`${SATHA}/satha-map.json`, 'utf8')).ids;
const arg = process.argv.indexOf('--approve') > 0 ? process.argv[process.argv.indexOf('--approve') + 1] : null;
fs.mkdirSync(REV, { recursive: true }); fs.mkdirSync(APP, { recursive: true });
const mr = s => String(s).split('|')[0].trim(), clean = s => String(s).replace(/\s+/g, ' ').trim();

if (arg) {   // ── approve ──
  const rf = `${REV}/${arg}.tsv`; if (!fs.existsSync(rf)) { console.log('no review file', rf); process.exit(1); }
  const rows = fs.readFileSync(rf, 'utf8').split(/\r?\n/).filter(l => l && !l.startsWith('#')).map(l => l.split('\t'));
  const ok = rows.filter(r => r[0] === 'नवे' || r[0] === 'ok').map(r => r.slice(1).join('\t'));
  const af = `${APP}/${arg}.tsv`, have = new Set(fs.existsSync(af) ? fs.readFileSync(af, 'utf8').split(/\r?\n/) : []);
  const add = ok.filter(l => !have.has(l)); fs.appendFileSync(af, add.map(l => l + '\n').join(''));
  console.log(`${arg}: +${add.length} approved rows (${rows.length - ok.length} left out) → ${af}`); process.exit(0);
}

(async () => {
  // the engine as it is now, to see what is already there
  const { chromium } = require(path.join(ROOT, 'node_modules/playwright'));
  const br = await chromium.launch(), pg = await br.newPage();
  await pg.setContent('<!doctype html><meta charset="utf-8"><body></body>');
  for (const f of FILES) await pg.addScriptTag({ content: fs.readFileSync(f, 'utf8') });
  const REL = await pg.evaluate(() => window.SCH.TET.REL); await br.close();
  // CA rows already approved (any month): a repeat is "आधीच", never a second row
  const CA_HAVE = new Set(CA.readApproved(APP).map(x => `${x.row[0]}¦${String(x.row[1]).split('|')[0]}`));
  const files = []; const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => { const p = `${d}/${e.name}`; if (e.isDirectory()) walk(p); else if (/\.(txt|tsv|csv)$/i.test(e.name)) files.push(p); }); walk(SATHA);
  for (const f of files) {
    const name = path.basename(f), ca = /^CA-\d{4}-\d{2}/.test(name), id = ca ? name.match(/^(CA-\d{4}-\d{2})/)[1] : (name.match(/^([A-Z]{2}-\d{2}[a-z]?)_/) || [])[1];
    if (!id) { console.log('skip (no ID in name):', name); continue; }
    const m = ca ? MAP['EV-06'] : MAP[id]; if (!m) { console.log('unknown ID', id); continue; }
    const lines = fs.readFileSync(f, 'utf8').split(/\r?\n/).map(clean).filter(Boolean); let src = '';
    const out = [`# ${id} · ${m.subject} · ${name} · ${new Date().toISOString().slice(0, 10)}`, '# स्थिती (नवे / आधीच / विसंगत / स्वरूप-चूक / दुबार) — तपासून "ok" करा किंवा ओळ काढा; मग --approve ' + id];
    const cnt = {}; const seen = new Set();
    for (const ln of lines) {
      const c = ln.split(/\s*\|\s*/).map(clean); if (/^स्रोत|^source/i.test(c[0])) { src = c.slice(1).join(' '); continue; }
      let row, st;
      if (m.manual) { row = c; st = 'हाताने'; }
      else if (ca || m.ca) {   // J9: 7 columns (मराठी | English | date | व्यक्ती | Person | वर्ग | पातळी) or the old 4 (घटना | तारीख | व्यक्ती | वर्ग) → date first
        const p = CA.parseLine(ln, ca ? id.slice(3) : null); row = p.row;
        const key = `${row[0]}¦${String(row[1]).split('|')[0]}`;
        if (p.problems.length) st = 'स्वरूप-चूक'; else if (CA_HAVE.has(key)) st = 'आधीच'; else if (seen.has(key)) st = 'दुबार'; else st = 'नवे';
        seen.add(key); if (p.problems.length) row = [...row, '⚠ ' + p.problems.join('; ')];
      }
      else {
        if (c.length < m.cols) { st = 'स्वरूप-चूक'; row = [m.lesson, m.cat, ...c]; }
        else {
          const left = c[m.left], rights = m.join ? [m.join.cols.map(i => c[i]).filter(Boolean).join(m.join.sep)] : m.right.map(i => c[i]).filter(Boolean);
          for (const r of rights) {
            const same = REL.filter(x => x[0] === m.lesson && x[1] === m.cat && mr(x[2]) === left);
            const s2 = same.some(x => mr(x[3]) === r) ? 'आधीच' : same.length && (m.right || []).length === 1 && !m.join ? 'विसंगत' : 'नवे';
            const key = left + '\t' + r; if (seen.has(key)) continue; seen.add(key);
            out.push([s2, m.lesson, m.cat, left, r].join('\t')); cnt[s2] = (cnt[s2] || 0) + 1;
          }
          continue;
        }
      }
      out.push([st, ...row].join('\t')); cnt[st] = (cnt[st] || 0) + 1;
    }
    out.splice(1, 0, `# स्रोत: ${src || '— (दिलेला नाही)'}`);
    fs.writeFileSync(`${REV}/${id}.tsv`, out.join('\n') + '\n');
    console.log(`${id}: ${Object.entries(cnt).map(([k, v]) => `${k} ${v}`).join(' · ')} → Data/review/${id}.tsv`);
  }
  if (!files.length) console.log('Satha मध्ये अजून फाईल नाही.');
})();
