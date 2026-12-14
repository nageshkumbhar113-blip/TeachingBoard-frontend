// चालू घडामोडी (current affairs) — ONE monthly feed for MAHATET and AISSEE (job J9, 2026-12-12).
// Owner's file: E:\TET PAPERS\Satha\चालू घडामोडी\CA-YYYY-MM.txt, made with CA_PROMPT.md. Two formats are read:
//   new, 7 columns: घटना (मराठी) | Event (English) | YYYY-MM-DD | व्यक्ती/संस्था (मराठी) | Person/body (English) | वर्ग | पातळी
//                   पातळी = AISSEE / TET / दोन्ही
//   old, 4 columns: घटना | YYYY-MM-DD | व्यक्ती | वर्ग   (Marathi only, no level → MAHATET only)
// Approved rows (Data\approved\CA-YYYY-MM.tsv) are kept as: date \t event \t person/body \t class \t level
//   (new rows: event and person are 'मराठी|English'; old rows: Marathi only and level TET)
// Routing: AISSEE + दोन्ही → AISSEE a6g_ca (both languages needed); TET + दोन्ही → MAHATET vca. English medium shows only the
// English half (the engine's 'मराठी|English' rule); a Marathi-only row never shows in English.
const fs = require('fs');
const DEV = /[\u0900-\u097F]/, DATE = /^\d{4}-\d{2}-\d{2}$/, LEVELS = ['AISSEE', 'TET', 'दोन्ही'];
const clean = s => String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
const realDate = d => DATE.test(d) && new Date(d + 'T00:00:00Z').toISOString().slice(0, 10) === d;

// one line of the owner's file → { row: [date, event, who, class, level], problems: [...] }
function parseLine(line, fileMonth, today = new Date().toISOString().slice(0, 10)) {
  const c = String(line).split(/\s*\|\s*/).map(clean), problems = [];
  let row;
  if (c.length >= 7) {
    const [evMr, evEn, d, whoMr, whoEn, cls, lvl] = c;
    row = [d, `${evMr}|${evEn}`, `${whoMr}|${whoEn}`, cls, lvl];
    if (!evMr || !evEn || !whoMr || !whoEn) problems.push('रिकामा स्तंभ');
    if (DEV.test(evEn + whoEn)) problems.push('English स्तंभात देवनागरी');
    if (!LEVELS.includes(lvl)) problems.push('पातळी AISSEE / TET / दोन्ही नाही');
  } else if (c.length >= 3 && c.length <= 4) {
    row = [c[1] || '', c[0], c[2] || '', c[3] || '', 'TET'];
    if (!c[0] || !c[2]) problems.push('रिकामा स्तंभ');
  } else return { row: [c.join(' | ')], problems: ['स्तंभ 4 किंवा 7 नाहीत'] };
  const d = row[0];
  if (!realDate(d)) problems.push('तारीख YYYY-MM-DD नाही');
  else { if (fileMonth && d.slice(0, 7) !== fileMonth) problems.push(`तारीख ${fileMonth} महिन्याची नाही`); if (d > today) problems.push('भविष्यातील तारीख'); }
  return { row, problems };
}
// approved TSV lines → rows [date, event, who, class, level]
function readApproved(dir) {
  const out = [];
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => /^CA-\d{4}-\d{2}\.tsv$/.test(f)).sort() : [])
    for (const l of fs.readFileSync(`${dir}/${f}`, 'utf8').split(/\r?\n/).filter(l => l.trim() && !l.startsWith('#'))) {
      const [d, ev, who, cls, lvl] = l.split('\t').map(clean);
      if (realDate(d) && ev && who) out.push({ file: f.replace('.tsv', ''), row: [d, ev, who, cls || '', lvl || 'TET'] });
    }
  return out;
}
const both = s => String(s).split('|').length === 2 && String(s).split('|').every(x => x.trim()) && !DEV.test(String(s).split('|')[1]);
const forTet = r => r[4] === 'TET' || r[4] === 'दोन्ही';
const forAissee = r => (r[4] === 'AISSEE' || r[4] === 'दोन्ही') && both(r[1]) && both(r[2]);
module.exports = { parseLine, readApproved, forTet, forAissee, LEVELS };
