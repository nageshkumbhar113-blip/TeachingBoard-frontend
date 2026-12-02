// FULL ENGINE AUDIT (4th + 7th, every subject, every type, mr / en, 3 levels): finds questions that are wrong or unusable
const fs = require('fs'), vm = require('vm'); const DIR = require('path').join(__dirname, '../../admin-app');
const el = () => ({ style: {}, children: [], appendChild() {}, setAttribute() {}, querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, getContext: () => null });
const ctx = { console, Math, Date, JSON, document: { querySelector: () => null, getElementById: () => null, createElement: el, head: el(), body: el() } }; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['figureGen.js', 'schGen.js', 'schLang.js', 'sch7.js', 'sch7Mr.js', 'sch7En.js', 'schFig.js']) vm.runInContext(fs.readFileSync(DIR + '/' + f, 'utf8'), ctx);
const S = ctx.SCH, G = ctx.SCHGEN, F = ctx.FIGGEN, N = +process.argv[2] || 40;
const issues = {}, ex = {}, seenTypes = {};
const add = (k, what, q) => { const key = k + ' · ' + what; issues[key] = (issues[key] || 0) + 1; if (!ex[key]) ex[key] = q; };
const DEVA = /[\u0900-\u097F]/;
// numeric value of an option (fraction, decimal, %, with units) → for "two options mean the same" check
const val = o => { const s = String(o).replace(/<[^>]+>/g, '').replace(/[०-९]/g, d => '०१२३४५६७८९'.indexOf(d)).replace(/,/g, '').trim();
  let m = s.match(/^(−|-)?(\d+)\s+(\d+)\/(\d+)\b/); if (m) return (m[1] ? -1 : 1) * (+m[2] + m[3] / m[4]);
  m = s.match(/^(−|-)?(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)(?!\d)/); if (m) return (m[1] ? -1 : 1) * m[2] / m[3];
  m = s.match(/^(−|-)?(\d+(?:\.\d+)?)(%|\s|$|°)/); if (m && !/[:×x]/.test(s.slice(m[0].length, m[0].length + 2))) return (m[1] ? -1 : 1) * +m[2]; return null; };
const unitOf = o => String(o).replace(/<[^>]+>/g, '').replace(/[−\-\d.,/%\s०-९]+/g, ' ').trim();
// svg: viewBox, NaN, text labels inside the box (the figRect2 kind of bug)
function svgCheck(k, s, q, where) {
  if (!s) return; if (/NaN|undefined|Infinity/.test(s)) return add(k, `${where}: NaN/undefined in figure`, q);
  const vb = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/); if (!vb) return add(k, `${where}: figure without viewBox`, q);
  const W = +vb[1], H = +vb[2];
  for (const m of s.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)) {
    const a = m[1], t = m[2]; if (/transform=/.test(a)) continue;
    const x = +(a.match(/\bx="(-?[\d.]+)"/) || [])[1], y = +(a.match(/\by="(-?[\d.]+)"/) || [])[1], fsz = +(a.match(/font-size="([\d.]+)"/) || [, 13])[1];
    if (isNaN(x) || isNaN(y)) continue;
    const w = [...t].length * fsz * (DEVA.test(t) ? 0.5 : 0.55), anc = (a.match(/text-anchor="(\w+)"/) || [, 'start'])[1];
    const x0 = anc === 'middle' ? x - w / 2 : anc === 'end' ? x - w : x, x1 = x0 + w;
    if (x0 < -2 || x1 > W + 2 || y - fsz * 0.8 < -2 || y > H + 4) { add(k, `${where}: label outside the figure`, { t, x, y, W, H, q: q.q && q.q.slice(0, 80) }); break; }
  }
}
function checkSch(k, q, lang, sub) {
  const o = q.options || {}, vs = 'ABCD'.split('').map(x => o[x]);
  if (!q.q || !String(q.q).trim()) add(k, 'empty question', q);
  if (vs.some(v => v === undefined || v === null || String(v).trim() === '') && !q.ofig) add(k, 'empty option', q);
  if (new Set(vs.map(v => String(v).trim())).size < 4 && !q.ofig) add(k, 'two options the same', q);
  if (!'ABCD'.includes(q.answer)) add(k, 'answer letter missing', q);
  const all = JSON.stringify([q.q, vs, q.steps]);
  if (/undefined|NaN|Infinity|\[object Object\]|null\)/.test(all)) add(k, 'undefined/NaN in text', q);
  if (lang === 'en' && S.EN_TYPES.has(k) && DEVA.test(JSON.stringify([q.q, vs, q.steps, q.fig, q.sfig]))) add(k, 'Marathi letters in English', q);
  if (!q.steps || !q.steps.length) add(k, 'no explanation steps', q);
  // two different options that mean the same number (1/2 and 0.5; 50% and 50)
  const nums = vs.map(val), units = vs.map(unitOf);
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (nums[i] !== null && nums[j] !== null && Math.abs(nums[i] - nums[j]) < 1e-9 && units[i] === units[j] && String(vs[i]) !== String(vs[j])) add(k, 'two options with the same value', { o: vs, q: q.q.slice(0, 100) });
  // the answer should be named in the explanation (else the उकल may explain another answer)
  const A = String(o[q.answer] ?? '').replace(/<[^>]+>/g, '').trim(), st = (q.steps || []).join(' ');
  const core = (A.match(/[−\-]?\d[\d,./]*/) || [A])[0];
  if (A && !q.ofig && A.length < 60 && !st.includes(core) && !st.includes(A.slice(0, 12))) add(k, 'answer not seen in the explanation', { a: A, steps: q.steps, q: q.q.slice(0, 100) });
  // युक्ती in every गणित / बुद्धिमत्ता question
  if (/गणित|बुद्धिमत्ता/.test(sub) && (q.steps || []).filter(s => /युक्ती|Trick/.test(s)).length !== 1) add(k, 'युक्ती missing or twice', { steps: q.steps });
  svgCheck(k, q.fig, q, 'question'); svgCheck(k, q.sfig, q, 'solution'); if (q.ofig) 'ABCD'.split('').forEach(x => svgCheck(k, q.ofig[x], q, 'option'));
}
const t0 = Date.now(); let total = 0, nulls = {};
for (const ex7 of ['4', '7']) for (const sub of Object.keys(G.GROUPS[ex7])) for (const [les, ks] of G.GROUPS[ex7][sub]) for (const k of ks) {
  const id = ex7 + ':' + k; if (seenTypes[id]) continue; seenTypes[id] = 1;
  if (k.startsWith('f:')) continue;   // figureGen types: own checker below
  if (!S.T[k]) { add(id, 'type in a lesson but not defined', {}); continue; }
  let made = 0;
  for (const L of [1, 2, 3]) for (let i = 0; i < N; i++) {
    const seed = 101 + i * 7919 + L * 31, langs = S.EN_TYPES.has(k) && sub !== 'मराठी' ? ['mr', 'en'] : ['mr'], got = {};
    for (const lang of langs) {
      let q; try { q = S.withLang(lang, () => S.make(k, L, ex7 === '7', S.tools(seed))); } catch (e) { add(id, 'CRASH: ' + e.message.slice(0, 60), { lang, L }); continue; }
      if (!q) continue; got[lang] = q; total++; made++;
      for (let x = q, n = 0; x && n < 4; x = x.pair, n++) checkSch(id, x, lang, sub);
    }
    if (got.mr && got.en) { if (got.mr.answer !== got.en.answer) add(id, 'answer letter differs मराठी / English', { mr: got.mr.q.slice(0, 60) }); }
  }
  if (made < N * 1.5) nulls[id] = made;
}
// figure types (figureGen.js): every kind, both languages
for (const t of (F.TYPES || []).filter(t => typeof t.fn === 'function')) for (const L of [1, 2, 3]) for (let i = 0; i < Math.ceil(N / 2); i++) for (const lang of ['mr', 'en']) {
  let q; try { q = S.withLang(lang, () => F.make(t, L - 1)); } catch (e) { add('fig:' + t.id, 'CRASH: ' + e.message.slice(0, 60), {}); continue; }
  if (!q) continue; total++;
  if (!q.opts || q.opts.length !== 4 || new Set(q.opts).size < 4) add('fig:' + t.id, 'options missing / same', {});
  if (!(q.ans >= 0 && q.ans < 4)) add('fig:' + t.id, 'answer index wrong', {});
  if (/NaN|undefined/.test(JSON.stringify(q))) add('fig:' + t.id, 'NaN/undefined', {});
  if (lang === 'en' && DEVA.test(S.withLang('en', () => F.questionText(q)) + (q.opts || []).join(''))) add('fig:' + t.id, 'Marathi letters in English', {});
}
// whole papers in every medium (what the Admin really calls)
for (const ex7 of ['4', '7']) for (const sub of Object.keys(G.GROUPS[ex7])) for (const lang of ['mr', 'mrd', 'en', 'semi']) {
  const keys = G.GROUPS[ex7][sub].flatMap(x => x[1]); let out;
  try { out = G.generate(ex7, sub, keys, sub === 'गणित' || sub === 'बुद्धिमत्ता' ? 50 : 25, 3, true, lang); } catch (e) { add(`paper ${ex7} ${sub} ${lang}`, 'CRASH ' + e.message.slice(0, 80), {}); continue; }
  const want = sub === 'गणित' || sub === 'बुद्धिमत्ता' ? 50 : 25;
  if (lang === 'en' && sub === 'मराठी') continue;
  if (out.length !== want) add(`paper ${ex7} ${sub} ${lang}`, `${out.length} of ${want} questions`, {});
  const letters = out.map(it => it.src === 'fig' ? 'ABCD'[it.q.ans] : it.q.answer), cnt = 'ABCD'.split('').map(x => letters.filter(y => y === x).length);
  if (Math.max(...cnt) - Math.min(...cnt) > Math.ceil(want / 6)) add(`paper ${ex7} ${sub} ${lang}`, `answer letters unbalanced ${cnt.join('/')}`, {});
  if (lang === 'mrd' && sub !== 'English' && out.some(it => it.src === 'sch' && /[0-9]/.test(it.q.q.replace(/<[^>]+>/g, '') + Object.values(it.q.options).join('')))) add(`paper ${ex7} ${sub} mrd`, 'Latin digits left in १२३ medium', {});
}
console.log(`questions checked: ${total} in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
console.log('types that rarely generate:', JSON.stringify(nulls));
const list = Object.entries(issues).sort((a, b) => b[1] - a[1]);
console.log(`\nISSUES (${list.length}):`); for (const [k, n] of list) console.log(`${n}\t${k}\t${JSON.stringify(ex[k]).slice(0, 260)}`);

// GATE: these mean a broken or wrong question → no pack release
const HARD = /CRASH|not defined|empty question|empty option|two options the same|answer letter missing|undefined\/NaN|Marathi letters in English|युक्ती missing|of \d+ questions|Latin digits/;
const hard = list.filter(([k]) => HARD.test(k));
console.log(hard.length ? `\nGATE: FAIL (${hard.length} hard issues)` : '\nGATE: PASS');
process.exitCode = hard.length ? 1 : 0;
