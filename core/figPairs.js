/* ════════════════════════════════════════
   figPairs.js — "एका आकृतीवर 2 प्रश्न" paper-style (owner 2026-11-30)
   Real 4th/7th scholarship papers: the figure once, a line "प्रश्न क्र. 47 व 48 साठी सूचना: …",
   then the questions with ordinary numbers. Here: questions on ONE figure stay together
   (1 then 2) when a paper / test is mixed, and the screen / PDF shows that line.
   A question belongs to a figure group by its tag 'grp:<id>' (Admin's scholarship generator),
   or q.grp, or else by the same figure picture (q.image).
   Older bank questions carry "🔷 आकृतीवरून प्रश्न (1/2) — " in their text: strip() hides it.
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const OLD = /^\s*(?:\S+\s+)?आकृतीवरून प्रश्न \(([12])\/2\)\s*—\s*/;
  const strip = t => String(t == null ? '' : t).replace(OLD, '');
  const tagsOf = q => Array.isArray(q && q.tags) ? q.tags : [];
  function keyOf(q) {
    if (!q) return '';
    const g = tagsOf(q).find(t => typeof t === 'string' && t.startsWith('grp:'));
    if (g) return g;
    if (q.grp) return 'grp:' + q.grp;
    return q.image ? 'img:' + q.image : '';
  }
  function partOf(q) {
    const t = tagsOf(q);
    if (q.part) return q.part;
    const g = t.find(x => /^grp\d+$/.test(x));   // grp1, grp2, grp3 (A11: 3 questions on one figure)
    if (g) return +g.slice(3);
    const m = OLD.exec(String(q.question || ''));
    return m ? +m[1] : 0;
  }
  // [[q], [q1, q2], …] — first appearance keeps its place; inside a group 1 before 2 (stable)
  function units(list) {
    const out = [], by = new Map();
    for (const q of list || []) {
      const k = keyOf(q);
      if (!k) { out.push([q]); continue; }
      if (!by.has(k)) { const u = []; by.set(k, u); out.push(u); }
      by.get(k).push(q);
    }
    return out.map(u => u.length > 1 ? u.map((q, i) => [q, i]).sort((a, b) => (partOf(a[0]) - partOf(b[0])) || (a[1] - b[1])).map(x => x[0]) : u);
  }
  // mix a list, but a figure's questions never split: mixUnits(arr => shuffled arr)
  const mix = (list, shuffleUnits) => shuffleUnits(units(list)).flat();
  // for a flat list (already in paper order): per index → { from, to } (1-based numbers) when the
  // question is part of a run of ≥ 2 neighbours on one figure, else null
  function runs(list) {
    const info = (list || []).map(() => null);
    for (let i = 0; i < (list || []).length;) {
      const k = keyOf(list[i]); let j = i + 1;
      if (k) while (j < list.length && keyOf(list[j]) === k) j++;
      if (j - i > 1) for (let t = i; t < j; t++) info[t] = { from: i + 1, to: j, first: t === i, fig: !!list[i].image };
      i = j;
    }
    return info;
  }
  // "प्रश्न क्र. 12 व 13 साठी सूचना: …" / "प्रश्न क्र. 12 ते 14 साठी …"
  function label(r, lang) {
    if (!r) return '';
    const en = lang === 'en' || lang === 'english';
    const nums = r.to - r.from === 1 ? (en ? `${r.from} and ${r.to}` : `${r.from} व ${r.to}`) : (en ? `${r.from} to ${r.to}` : `${r.from} ते ${r.to}`);
    const fig = r.fig !== false;
    return en ? `Instructions for Q. No. ${nums}: ${fig ? 'Study the figure' : 'Read the given information'} and answer the questions.` : `प्रश्न क्र. ${nums} साठी सूचना: ${fig ? 'खालील आकृती पाहा' : 'दिलेली माहिती वाचा'} व प्रश्नांची उत्तरे द्या.`;
  }
  root.FIG_PAIRS = { strip, keyOf, partOf, units, mix, runs, label };
})(typeof window !== 'undefined' ? window : globalThis);
