// shared drawing + writing helpers for teaching demos (own drawings only)
const O = '#f59f00', B = '#1c7ed6', GR = '#2b8a3e', RD = '#e03131';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
// place-value chart: heads [..], digits [..] (same length, '' = empty), hi = index set to colour
function placeChart(heads, digits, hi = []) {
  const cw = 58, w = heads.length * cw + 4, h = 92;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">`;
  heads.forEach((t, i) => { const x = 2 + i * cw; s += `<rect x="${x}" y="2" width="${cw}" height="34" fill="${O}" opacity=".25" stroke="currentColor" stroke-width="1"/><text x="${x + cw / 2}" y="24" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">${esc(t)}</text>`;
    s += `<rect x="${x}" y="36" width="${cw}" height="52" fill="none" stroke="currentColor" stroke-width="1"/>`;
    if (digits[i] !== '' && digits[i] != null) s += `<text x="${x + cw / 2}" y="72" font-size="28" font-weight="700" text-anchor="middle" fill="${hi.includes(i) ? RD : 'currentColor'}">${esc(digits[i])}</text>`; });
  return s + '</svg>';
}
// abacus: heads [..], counts [..] beads per rod
function abacus(heads, counts) {
  const cw = 62, w = heads.length * cw + 20, h = 230;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect x="4" y="196" width="${w - 8}" height="10" rx="3" fill="#8d6e63"/>`;
  heads.forEach((t, i) => { const x = 14 + i * cw + cw / 2; s += `<line x1="${x}" y1="20" x2="${x}" y2="196" stroke="#8d6e63" stroke-width="4"/>`;
    for (let b = 0; b < counts[i]; b++) s += `<ellipse cx="${x}" cy="${186 - b * 17}" rx="20" ry="8" fill="${[O, B, GR, RD][i % 4]}"/>`;
    s += `<text x="${x}" y="224" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">${esc(t)}</text>`; });
  return s + '</svg>';
}
// a row of labelled boxes (e.g. digit mapping): pairs [[top, bottom], …]
function pairs(list) {
  const cw = 44, w = list.length * cw + 4, h = 84;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">`;
  list.forEach(([a, b], i) => { const x = 2 + i * cw; s += `<rect x="${x}" y="2" width="${cw}" height="80" fill="none" stroke="currentColor"/><line x1="${x}" y1="42" x2="${x + cw}" y2="42" stroke="currentColor"/><text x="${x + cw / 2}" y="31" font-size="22" font-weight="700" text-anchor="middle" fill="${O}">${esc(a)}</text><text x="${x + cw / 2}" y="71" font-size="22" font-weight="700" text-anchor="middle" fill="${B}">${esc(b)}</text>`; });
  return s + '</svg>';
}
// one teaching demo of a question type (kind); saveAll writes content/demos/<lang>/<kind>.json (all items of a kind together)
const step = (kind, title, goal, demo) => ({ kind, title, goal, demo });
function saveAll(lang, list) {
  const fs = require('fs'), path = require('path'), dir = path.join(__dirname, '../../../content/demos', lang); fs.mkdirSync(dir, { recursive: true });
  const by = {}; for (const it of list) (by[it.kind] = by[it.kind] || []).push({ title: it.title, goal: it.goal, demo: it.demo });
  for (const [kind, items] of Object.entries(by)) fs.writeFileSync(path.join(dir, kind.replace(/[^A-Za-z0-9_-]/g, '_') + '.json'), JSON.stringify({ kind, items }, null, 1) + String.fromCharCode(10));
  console.log(`${lang}: ${list.length} demos → ${Object.keys(by).length} kinds (${Object.keys(by).join(', ')})`);
}
// put demo steps into a note right after its focus block (old demo steps with the same titles are replaced), renumber
function insert(note, steps) {
  const titles = new Set(steps.map(s => s.title));
  note.blocks = note.blocks.filter(b => !(b.t === 'step' && (titles.has(b.title) || (b.blocks || []).some(x => x.t === 'demo'))));
  const at = note.blocks.findIndex(b => b.t === 'step'); note.blocks.splice(at < 0 ? note.blocks.length : at, 0, ...steps);
  let k = 0; note.blocks.forEach(b => { if (b.t === 'step') b.n = ++k; }); return note;
}
module.exports = { O, B, GR, RD, placeChart, abacus, pairs, step, insert, saveAll };
// bilingual writing: every string may be "मराठी || English" (no ' || ' → the same in both); saveBoth writes mr and en
const pickLang = (x, i) => typeof x === 'string' ? (x.includes(' || ') ? x.split(' || ')[i] : x) : Array.isArray(x) ? x.map(y => pickLang(y, i)) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, pickLang(v, i)])) : x;
function saveBoth(list, { mrOnly = [] } = {}) { saveAll('mr', pickLang(list, 0)); saveAll('en', pickLang(list.filter(d => !mrOnly.includes(d.kind)), 1)); }
module.exports.saveBoth = saveBoth; module.exports.pickLang = pickLang;
// ── more drawings: a circle cut into n equal parts with k shaded; a bar of n parts; a grid; a clock ──
function pie(n, k, r = 80) {
  const c = r + 6; let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${2 * c} ${2 * c}" width="${2 * c}" height="${2 * c}">`;
  for (let i = 0; i < n; i++) { const a0 = 2 * Math.PI * i / n - Math.PI / 2, a1 = 2 * Math.PI * (i + 1) / n - Math.PI / 2;
    s += `<path d="M${c},${c} L${(c + r * Math.cos(a0)).toFixed(1)},${(c + r * Math.sin(a0)).toFixed(1)} A${r},${r} 0 0 1 ${(c + r * Math.cos(a1)).toFixed(1)},${(c + r * Math.sin(a1)).toFixed(1)} Z" fill="${i < k ? '#f59f00' : 'none'}" stroke="currentColor" stroke-width="2"/>`; }
  return s + '</svg>';
}
function bar(n, k, w = 300) { const cw = w / n; let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w + 4} 54" width="${w + 4}" height="54">`; for (let i = 0; i < n; i++) s += `<rect x="${2 + i * cw}" y="2" width="${cw}" height="50" fill="${i < k ? '#f59f00' : 'none'}" stroke="currentColor" stroke-width="2"/>`; return s + '</svg>'; }
function grid(rows, cols, k, size = 34) { let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${cols * size + 4} ${rows * size + 4}" width="${cols * size + 4}" height="${rows * size + 4}">`; for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) s += `<rect x="${2 + j * size}" y="${2 + i * size}" width="${size}" height="${size}" fill="${i * cols + j < k ? '#1c7ed6' : 'none'}" stroke="currentColor" stroke-width="1.5"/>`; return s + '</svg>'; }
function clockFace(h, m) {
  const c = 100, r = 90; let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200"><circle cx="${c}" cy="${c}" r="${r}" fill="#fff" stroke="#333" stroke-width="4"/>`;
  for (let i = 1; i <= 12; i++) { const a = Math.PI * 2 * i / 12 - Math.PI / 2; s += `<text x="${(c + 72 * Math.cos(a)).toFixed(1)}" y="${(c + 72 * Math.sin(a) + 7).toFixed(1)}" font-size="18" font-weight="700" text-anchor="middle" fill="#333">${i}</text>`; }
  const am = Math.PI * 2 * m / 60 - Math.PI / 2, ah = Math.PI * 2 * ((h % 12) + m / 60) / 12 - Math.PI / 2;
  s += `<line x1="${c}" y1="${c}" x2="${(c + 70 * Math.cos(am)).toFixed(1)}" y2="${(c + 70 * Math.sin(am)).toFixed(1)}" stroke="#1c7ed6" stroke-width="5" stroke-linecap="round"/>`;
  s += `<line x1="${c}" y1="${c}" x2="${(c + 45 * Math.cos(ah)).toFixed(1)}" y2="${(c + 45 * Math.sin(ah)).toFixed(1)}" stroke="#e8590c" stroke-width="8" stroke-linecap="round"/><circle cx="${c}" cy="${c}" r="6" fill="#333"/>`;
  return s + '</svg>';
}
Object.assign(module.exports, { pie, bar, grid, clockFace });
