// 8वी NMMS data → admin-app/nmmsData.js (GENERATED; build.cjs runs it). node tools/engine-pack/nmms-compile.cjs
// Plan: E:\NMMS PAPERS\ENGINE_PLAN_N8.md. Reads:
//   E:\NMMS PAPERS\Data\bank.json — the owner's own checked 8th questions (made with Claude, audited 2026-12-17:
//   repeats, wrong keys and doubled options removed, see changes.tsv), one row = { sub, lesson, q, o[4], a }.
// Writes SCH_N8_DATA = { v, bank: { <lesson id>: [[q, [o×4], a], …] } }. Without E: (another PC) the old file stays.
const { fs, path, ROOT } = require('./common.cjs');
const SRC = 'E:/NMMS PAPERS/Data/bank.json', OUT = path.join(ROOT, 'admin-app/nmmsData.js');
// the bank's lesson names (with the PDFs' spelling slips) → the engine's lesson ids (schNmms.js)
const MAP = {
  'सजीव सृष्टी व सूजीवांचे वर्गीकरण': 'n8s_class', 'आरोग्य व रोग -': 'n8s_health', 'बल व दाब': 'n8s_force', 'धाराविद्यु त आणि चुंबक': 'n8s_elec',
  'अणूचे अंतरंग': 'n8s_atom', 'द्रव्याचे संघटन': 'n8s_comp', 'धातू-अधातू': 'n8s_metal', 'प्रदूषण': 'n8s_poll', 'आपत्ती व्यवस्थापन': 'n8s_disaster',
  'आपत्ती वथापन': 'n8s_disaster', 'ध्वनी': 'n8s_sound', 'प्रकाशाचे परावर्तन': 'n8s_reflect', 'मानवनिर्मित पदार्थ': 'n8s_manmade', 'परिसंस्था': 'n8s_eco',
  'परिसंथा': 'n8s_eco', 'ताऱ्यांची जीवनयात्रा': 'n8s_stars',
  'इतिहासाची साधने': 'n8h_sources', 'युरोप आणि भारत': 'n8h_europe', 'ब्रिटिश सत्तेचे परिणाम': 'n8h_british', '१८५७ चा स्वातंत्र्यलढा': 'n8h_1857',
  'सामाजिक व धार्मिक प्रबोधन': 'n8h_reform', 'स्वातंत्र्य चळवळीच्या युगास प्रारंभ': 'n8h_start', 'असहकार चळवळ': 'n8h_noncoop', 'सविनय कायदेभंग चळवळ': 'n8h_civdis',
  'स्वातंत्र्यलढ्याचे अंतिम पर्व': 'n8h_final', 'सशस्त्र क्रांतिकारी चळवळ': 'n8h_armed', 'समतेचा लढा': 'n8h_equal',
  'संसदीय शासन पद्धतीची ओळख': 'n8c_system', 'भारताची संसद': 'n8c_parl', 'केंद्रीय कार्यकारी मंडळ': 'n8c_exec', 'भारतीय न्यायव्यवस्था': 'n8c_court',
  'राज्यशासन': 'n8c_state', 'नोकरशाही': 'n8c_bureau',
  'स्थानिक वेळ व प्रमाण वेळ': 'n8g_time', 'पृथ्वीचे अंतरंग': 'n8g_interior', 'आर्द्रता व ढग': 'n8g_humid', 'सागरतळरचना': 'n8g_seabed', 'सांगरी प्रवाह': 'n8g_current',
  'सांगरी वाह': 'n8g_current', 'भूमी उपयोजन': 'n8g_landuse', 'लोकसंख्या': 'n8g_pop', 'उदयोग': 'n8g_industry', 'नकाशामाण': 'n8g_scale', 'क्षेत्रभेट': 'n8g_field',
};
if (!fs.existsSync(SRC)) { console.log('nmms-compile: E:\\NMMS PAPERS not here — kept', path.relative(ROOT, OUT)); process.exit(0); }
const rows = JSON.parse(fs.readFileSync(SRC, 'utf8')), bank = {}, skip = {};
for (const r of rows) {
  const id = MAP[r.lesson]; if (!id) { skip[r.lesson] = (skip[r.lesson] || 0) + 1; continue; }
  if (!Array.isArray(r.o) || r.o.length !== 4 || !(r.a >= 0 && r.a < 4) || new Set(r.o.map(s => String(s).trim())).size !== 4) { skip['bad row'] = (skip['bad row'] || 0) + 1; continue; }
  // the PDFs' doubled vowel signs ("वस्तूंूंचा" → "वस्तूंचा"): one sign (+ its anusvara / chandrabindu) written twice
  const fix = t => String(t).trim().replace(/([ा-ौ][ँं]?)+/g, '$1').replace(/([ँं])+/g, '$1');
  (bank[id] = bank[id] || []).push([fix(r.q), r.o.map(fix), r.a]);
}
// book audit while each lesson moves to facts: E:NMMS PAPERSDataank_drop.json = { <lesson id>: { <question>: <reason> } }
const DROPF = 'E:/NMMS PAPERS/Data/bank_drop.json', drop = fs.existsSync(DROPF) ? JSON.parse(fs.readFileSync(DROPF, 'utf8')) : {};
let dropped = 0;
for (const [id, qs] of Object.entries(drop)) if (bank[id]) { const n = bank[id].length; bank[id] = bank[id].filter(r => !(r[0] in qs)); dropped += n - bank[id].length; }
skip['book-audit dropped'] = dropped;
// own fact tables (J2–J5): every E:\NMMS PAPERS\Data\facts\*.cjs exports ({ cat, tab, st, seq, ar, tip }) => { … }
const FDIR = 'E:/NMMS PAPERS/Data/facts', facts = { cats: {}, rel: [], st: [], seq: [], ar: [], tips: {} }, errs = [];
const api = {
  cat(key, head, who, what, not) { if (facts.cats[key]) errs.push('cat twice ' + key); facts.cats[key] = { head, who, what, not: not || null }; },
  tab(les, cat, page, rows) { if (!facts.cats[cat]) errs.push('no cat ' + cat); for (const [l, rt, why, p] of rows) for (const r of [].concat(rt)) {
    if (!l || !r) errs.push(`empty row ${les} ${cat}`); facts.rel.push([les, cat, l, r, why || '', p || page]); } },
  st(les, page, rows) { for (const [t, f, why, p] of rows) { if (!t || !f || t === f) errs.push(`bad statement ${les}: ${t}`); facts.st.push([les, t, f, why || '', p || page]); } },
  seq(les, name, items, why) { if (new Set(items).size !== items.length || items.length < 4) errs.push(`bad seq ${les} ${name}`); facts.seq.push([les, name, items, why || '']); },
  ar(les, rows) { for (const [a, r, k, why] of rows) { if (!(k >= 0 && k <= 3)) errs.push(`bad ar ${les}`); facts.ar.push([les, a, r, k, why || '']); } },
  tip(les, trick, trap, key) { const t = facts.tips[les] = facts.tips[les] || {}; if (key) (t.by = t.by || {})[key] = { trick, trap }; else Object.assign(t, { trick, trap }); }, // key = a cat, or 'st' / 'seq' / 'ar'
};
if (fs.existsSync(FDIR)) for (const f of fs.readdirSync(FDIR).filter(f => f.endsWith('.cjs')).sort()) { delete require.cache[require.resolve(path.join(FDIR, f))]; require(path.join(FDIR, f))(api); }
// single answer: inside one table a right that two lefts share must be listed for both (closure) — a duplicate pair is an error
const seen = new Set(); for (const r of facts.rel) { const k = r.slice(0, 4).join('\u0001'); if (seen.has(k)) errs.push('row twice ' + r.slice(0, 4).join(' | ')); seen.add(k); }
if (errs.length) { console.log('nmms-compile FAIL\n  ' + errs.slice(0, 30).join('\n  ')); process.exit(1); }
const v = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '').replace(/^(\d{8})/, '$1-');
// J8: the papers' own questions (Data/pyq.json from Data/pyq/build.cjs — Marathi text, our solved answers, no figure questions)
const PYQF = 'E:/NMMS PAPERS/Data/pyq.json', pyq = fs.existsSync(PYQF) ? JSON.parse(fs.readFileSync(PYQF, 'utf8')) : [];
fs.writeFileSync(OUT, `/* nmmsData.js — GENERATED by tools/engine-pack/nmms-compile.cjs from E:\\NMMS PAPERS. Do not edit by hand. */\n(function (root) { root.SCH_N8_DATA = ${JSON.stringify({ v, bank, facts, pyq })}; })(typeof window !== 'undefined' ? window : globalThis);\n`);
console.log('nmmsData.js:', Object.values(bank).reduce((a, b) => a + b.length, 0), 'bank rows in', Object.keys(bank).length, 'lessons; facts', facts.rel.length, 'rows,', facts.st.length, 'statements,', facts.seq.length, 'orders,', facts.ar.length, 'A–R in', new Set([...facts.rel, ...facts.st].map(r => r[0])).size, 'lessons; skipped', skip);
// English (semi + English medium): Data\en\<lesson>.txt → admin-app/nmmsEnData.js — only the lessons whose English is complete
const EN8 = require('./nmms-en.cjs'), en8 = EN8.build(EN8.idsOf());
fs.writeFileSync(path.join(ROOT, 'admin-app/nmmsEnData.js'), en8.js);
console.log(`nmmsEnData.js: ${en8.done.length} lessons in English, ${en8.open.length} open`);
