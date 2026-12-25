// nmms-en.cjs — 8वी NMMS in English (owner 2026-12-25: semi + English medium). Used by nmms-compile.cjs and by the
// lesson tools in E:\NMMS PAPERS\notes_src\_tools (todo / engate).
// Every Marathi text of a lesson's data (fact tables, statements, orders, A–R, tips, checked bank, past papers) has a key = hash
// of the text. English: E:\NMMS PAPERS\Data\en\<lesson id>.txt, one line per text:   key | English   ("-" = this past-paper /
// bank question lives only in Marathi letters, reasoning lessons only). ⏎ = new line. Lines starting with # are notes.
// The engine draws the same row in both languages, so an English question is the same question with the same answer letter.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../..'), DIR = 'E:/NMMS PAPERS/Data/en', DEV = /[\u0900-\u097F]/;
// the same function is in admin-app/schNmms.js (enKey) — change both or none
const key = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h.toString(36); };
let D0 = null;
const data = () => { if (!D0) { const g = {}; new Function('window', fs.readFileSync(path.join(ROOT, 'admin-app/nmmsData.js'), 'utf8'))(g); D0 = g.SCH_N8_DATA; } return D0; };
const svgTexts = h => [...String(h || '').matchAll(/>([^<]*[\u0900-\u097F][^<]*)</g)].map(m => m[1]);
const AUTO = /^उत्तर: \(\d\)/;   // the paper's own "answer" line is made by the engine
// [{ h: heading, list: [[text, note]] }] in reading order; a text is listed once, where it comes first
function sections(id, D = data()) {
  const out = [], seen = new Set(), F = D.facts || {};
  const sec = (h, list) => { const l = []; for (const [s, n] of list) if (typeof s === 'string' && DEV.test(s) && !AUTO.test(s) && !seen.has(s)) { seen.add(s); l.push([s, n || '']); } if (l.length) out.push({ h, list: l }); };
  const rel = (F.rel || []).filter(r => r[0] === id), tips = (F.tips || {})[id] || {};
  for (const c of [...new Set(rel.map(r => r[1]))]) { const C = F.cats[c] || {};
    sec(`table ${c}: headings and question forms`, [...(C.head || []), ...[].concat(C.who || []), ...[].concat(C.what || []), ...[].concat(C.not || [])].map(x => [x]));
    sec(`table ${c}: rows (left, right, reason)`, rel.filter(r => r[1] === c).flatMap(r => [[r[2], 'left'], [r[3], 'right'], [r[4], 'reason']])); }
  sec('statements (true, false, reason)', (F.st || []).filter(r => r[0] === id).flatMap(r => [[r[1], 'true'], [r[2], 'FALSE'], [r[3], 'reason']]));
  sec('orders (name, items, reason)', (F.seq || []).filter(r => r[0] === id).flatMap(r => [[r[1], 'name'], ...r[2].map(x => [x]), [r[3], 'reason']]));
  sec('assertion / reason', (F.ar || []).filter(r => r[0] === id).flatMap(r => [[r[1], 'A'], [r[2], 'R'], [r[4], 'why']]));
  sec('tricks and traps', [tips, ...Object.values(tips.by || {})].flatMap(t => [[t.trick, 'trick'], [t.trap, 'trap']]));
  sec('checked bank (question, options)', ((D.bank || {})[id] || []).flatMap(([q, o, a]) => [[q, 'Q'], ...o.map((x, i) => [x, i === a ? 'answer' : ''])]));
  sec('past papers (question, options, steps, figure words)', (D.pyq || []).filter(p => p[0] === id).flatMap(p => [[p[2], 'Q ' + p[1].replace('प्र.', 'Q.')], ...p[3].map((x, i) => [x, i === p[4] ? 'answer' : '']), ...p[5].map(x => [x, 'step']), ...svgTexts((p[6] || {}).fig).concat(svgTexts((p[6] || {}).sfig)).map(x => [x, 'figure'])]));
  return out;
}
function read(id) {
  const f = `${DIR}/${id}.txt`, o = {}; if (!fs.existsSync(f)) return o;
  for (const l of fs.readFileSync(f, 'utf8').split(/\r?\n/)) { if (!l.trim() || l[0] === '#') continue; const i = l.indexOf('|'); if (i < 0) throw new Error(`${id}: no "|" in: ${l.slice(0, 60)}`);
    const k = l.slice(0, i).trim(), v = l.slice(i + 1).trim().replace(/\s*⏎\s*/g, '\n'); if (o[k] !== undefined && o[k] !== v) throw new Error(`${id}: ${k} twice`); o[k] = v; }
  return o;
}
const digits = s => (String(s).replace(/[०-९]/g, d => '०१२३४५६७८९'.indexOf(d)).replace(/,/g, '').match(/\d+/g) || []).sort().join(' ');
// { ready, missing, fail[], warn[] } of one lesson
function check(id, D = data()) {
  const E = read(id), F = D.facts || {}, fail = [], warn = [], all = new Map(); let missing = 0;
  for (const s of sections(id, D)) for (const [t] of s.list) { const k = key(t); if (all.has(k)) fail.push(`same key for two texts: ${t.slice(0, 40)}`); all.set(k, t); }
  for (const [k, t] of all) { const e = E[k]; if (e === undefined || e === '') { missing++; continue; }
    if (e === '-') { if (!/^n8i_/.test(id)) fail.push(`${k}: "-" is only for reasoning lessons`); continue; }
    if (DEV.test(e)) fail.push(`${k}: Marathi in the English: ${e.slice(0, 50)}`);
    for (const p of ['{l}', '{r}']) if (t.includes(p) !== e.includes(p)) fail.push(`${k}: ${p} lost`);
    if (digits(t) !== digits(e)) warn.push(`${k}: numbers differ: ${t.slice(0, 60)} | ${e.slice(0, 60)}`); }
  for (const k of Object.keys(E)) if (!all.has(k)) fail.push(`${k}: no such text in this lesson`);
  const T = s => (typeof s === 'string' && DEV.test(s) ? E[key(s)] : s), low = s => String(s).trim().toLowerCase();
  const inj = (what, list) => { const m = new Map(); for (const s of new Set(list)) { const e = T(s); if (!e || e === '-') continue; const x = low(e); if (m.has(x)) fail.push(`${what}: two Marathi texts have the same English "${e}": ${m.get(x)} / ${s}`); m.set(x, s); } };
  const rel = (F.rel || []).filter(r => r[0] === id);
  for (const c of new Set(rel.map(r => r[1]))) for (const i of [2, 3]) inj(`table ${c}`, rel.filter(r => r[1] === c).map(r => r[i]));
  inj('statements', (F.st || []).filter(r => r[0] === id).flatMap(r => [r[1], r[2]]));
  for (const r of (F.seq || []).filter(r => r[0] === id)) inj(`order ${r[1]}`, r[2]);
  for (const [q, o] of ((D.bank || {})[id] || [])) inj(`options of "${q.slice(0, 40)}"`, o);
  for (const p of (D.pyq || []).filter(p => p[0] === id)) inj(`options of ${p[1]}`, p[3]);
  return { ready: !missing && !fail.length, missing, total: all.size, fail, warn, dict: E };
}
// admin-app/nmmsEnData.js text: only lessons whose English is complete and clean
function build(ids, D = data()) { const o = {}, open = []; for (const id of ids) { const c = check(id, D); if (c.ready) o[id] = c.dict; else open.push(id); }
  return { js: `/* nmmsEnData.js — GENERATED by tools/engine-pack/nmms-compile.cjs (nmms-en.cjs) from E:\\NMMS PAPERS\\Data\\en. Do not edit by hand. */\n(function (root) { root.SCH_N8_EN = ${JSON.stringify(o)}; })(typeof window !== 'undefined' ? window : globalThis);\n`, done: Object.keys(o), open }; }
const idsOf = (D = data()) => [...new Set([...(D.facts.rel || []), ...(D.facts.st || []), ...D.pyq].map(r => r[0]).concat(Object.keys(D.bank)))].sort();
module.exports = { key, data, sections, read, check, build, idsOf, DIR, DEV, svgTexts };
