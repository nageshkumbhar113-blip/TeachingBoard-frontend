// MHT-CET notes kit (2026-12-23). Writes E:/Teaching Board/content/notes/mhtpcm/en/<id>.json in the same note format as
// the school / TET notes (notesView.js renders it, notesTeach.js reads it aloud). Own words; facts and formulas checked
// in the Balbharati Std XI / XII English books (E:\MHT CET PAPERS\books). No page numbers. Figures = own SVG drawings.
// Order: focus → lesson map → understand these first → concept steps (with figures) → formula sheet → question types →
// solved examples → solve yourself → revision → quick tricks → traps.
const fs = require('fs'), path = require('path');
const OUT = 'E:/Teaching Board/content/notes/mhtpcm/en';
fs.mkdirSync(OUT, { recursive: true });
const ST = (title, goal, min, blocks, say) => Object.assign({ t: 'step', title, goal, min, blocks }, say ? { say } : {});
const PT = (title, items) => ({ t: 'points', title, items });
const IMP = (title, items) => ({ t: 'imp', title, items });
const TB = (title, head, rows) => ({ t: 'table', title, head, rows });
const SHOW = (title, frames) => ({ t: 'show', title, frames });
// ── tiny SVG helpers (own drawings; dark ink on white, readable on a phone) ──
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto;background:#fff" font-family="sans-serif" font-size="13">${body}</svg>`;
const ln = (x1, y1, x2, y2, o = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${/c=([#\w]+)/.exec(o)?.[1] || '#222'}" stroke-width="${/w=([\d.]+)/.exec(o)?.[1] || 2}"${/dash/.test(o) ? ' stroke-dasharray="5 4"' : ''}${/arr/.test(o) ? ' marker-end="url(#ar)"' : ''}/>`;
const AR = '<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#c0392b"/></marker></defs>';
const tx = (x, y, s, o = '') => `<text x="${x}" y="${y}"${/mid/.test(o) ? ' text-anchor="middle"' : ''}${/b/.test(o) ? ' font-weight="bold"' : ''} fill="${/c=([#\w]+)/.exec(o)?.[1] || '#222'}"${/s=(\d+)/.test(o) ? ` font-size="${/s=(\d+)/.exec(o)[1]}"` : ''}>${s}</text>`;
const ci = (x, y, r, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${/f=([#\w]+)/.exec(o)?.[1] || 'none'}" stroke="${/c=([#\w]+)/.exec(o)?.[1] || '#222'}" stroke-width="2"${/dash/.test(o) ? ' stroke-dasharray="5 4"' : ''}/>`;
const rc = (x, y, w, h, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${/f=([#\w]+)/.exec(o)?.[1] || 'none'}" stroke="${/c=([#\w]+)/.exec(o)?.[1] || '#222'}" stroke-width="2"/>`;
const pa = (d, o = '') => `<path d="${d}" fill="${/f=([#\w]+)/.exec(o)?.[1] || 'none'}" stroke="${/c=([#\w]+)/.exec(o)?.[1] || '#222'}" stroke-width="${/w=([\d.]+)/.exec(o)?.[1] || 2}"${/dash/.test(o) ? ' stroke-dasharray="5 4"' : ''}/>`;
const G = { svg, ln, AR, tx, ci, rc, pa };

function note(id, lesson, o) {
  const blocks = [
    { t: 'focus', title: 'Asked most in the exam', items: o.focus.map(([topic, keys, stars]) => ({ stars: stars || 3, topic, form: '', keys: [].concat(keys) })) },
    ST('Lesson map', 'the whole lesson at a glance', 1, [{ t: 'tree', title: o.title || lesson, root: 'This lesson', kids: o.map.map(h => ({ h })) }]),
    ST('Understand these first', 'words and ideas', 3, [IMP('Remember', o.defs)]),
    ...(o.steps || []).map(s => ST(s.title, s.goal || 'understand, then use', s.min || 3, [
      ...(s.fig ? [SHOW(s.figTitle || '', s.fig)] : []),
      ...(s.points ? [PT(s.pointsTitle || s.title, s.points)] : []),
      ...(s.table ? [TB(s.table[0], s.table[1], s.table[2])] : []),
    ])),
    ST('Formula sheet', 'every formula of the lesson with its symbols', 3, [TB('Formulas', ['Quantity', 'Formula', 'Symbols / unit'], o.formulas)]),
    ST('Question types in the exam and the method', 'spot the question → use the method', 3, [TB('Question types', ['Question type', 'How to spot it', 'Method'], o.types)]),
    ST('Solved examples', 'see every step', 4, [TB('Solved examples', ['Question', 'Steps → answer'], o.solved)]),
    ST('Solve yourself', 'cover the answers and solve', 3, [PT(`${o.self.length} questions — answers in brackets`, o.self)]),
    ST('Revision — the whole lesson on one page', '2 minutes before the exam', 1, [IMP('Last look', o.rev)]),
    Object.assign(ST('Quick tricks', 'save time in the paper', 2, [{ t: 'trick', items: o.quick }]), { quick: 1 }),
    { t: 'trap', title: 'Traps — where students lose marks', items: o.trap },
  ];
  let k = 0; for (const b of blocks) if (b.t === 'step') b.n = ++k;
  const j = { id, lesson, title: o.title || lesson, sub: o.sub || '', read_min: o.read_min || 20, paper_q: o.paper_q || '', blocks };
  fs.writeFileSync(path.join(OUT, id + '.json'), JSON.stringify(j, null, 1) + '\n');
  console.log('wrote', id, JSON.stringify(j).length, 'bytes,', k, 'steps');
}
module.exports = { note, G, ST, PT, IMP, TB, SHOW };
