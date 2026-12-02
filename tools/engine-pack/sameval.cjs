// precise "two options mean the same quantity" (whole option must parse) — every type, mr + en, many seeds
const fs = require('fs'), vm = require('vm'); const DIR = require('path').join(__dirname, '../../admin-app');
const el = () => ({ style: {}, children: [], appendChild() {}, setAttribute() {}, querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, getContext: () => null });
const ctx = { console, Math, Date, JSON, document: { querySelector: () => null, getElementById: () => null, createElement: el, head: el(), body: el() } }; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['figureGen.js', 'schGen.js', 'schLang.js', 'sch7.js', 'sch7Mr.js', 'sch7En.js', 'schFig.js']) vm.runInContext(fs.readFileSync(DIR + '/' + f, 'utf8'), ctx);
const S = ctx.SCH, G = ctx.SCHGEN;
const D = s => String(s).replace(/<[^>]+>/g, '').replace(/[०-९]/g, d => '०१२३४५६७८९'.indexOf(d)).replace(/,/g, '').replace(/−/g, '-').replace(/\s+/g, ' ').trim();
const U = [ // [regex, value fn, unit]
  [/^(-?\d+) (?:तास|ता\.|hr|hours?) (\d+) (?:मिनिटे|मि\.|min|minutes?)$/, m => m[1] * 60 + +m[2], 'time'],
  [/^(-?\d+) (?:लीटर|litres?|l) (\d+) (?:मिली|ml)$/, m => m[1] * 1000 + +m[2], 'vol'],
  [/^(-?\d+) (?:कि\.?ग्रॅ\.?|किग्रॅ|kg) (\d+) (?:ग्रॅ\.?|ग्रॅम|g)$/, m => m[1] * 1000 + +m[2], 'mass'],
  [/^(-?\d+) (?:कि\.?मी\.?|किमी|km) (\d+) (?:मी\.?|मीटर|m)$/, m => m[1] * 1000 + +m[2], 'len'],
  [/^(-?\d+) (\d+)\/(\d+)$/, m => (Math.abs(m[1]) + m[2] / m[3]) * Math.sign(m[1] || 1), 'num'],
  [/^(-?\d+)\/(\d+)$/, m => m[1] / m[2], 'num'],
  [/^(-?\d+(?:\.\d+)?)$/, m => +m[1], 'num'],
  [/^(-?\d+(?:\.\d+)?)%$/, m => +m[1], 'pct'],
];
const parse = o => { const s = D(o); for (const [rx, f, u] of U) { const m = s.match(rx); if (m) return [u, Math.round(f(m) * 1e9) / 1e9]; } return null; };
const hits = {}, ex = {};
for (const e of ['4', '7']) for (const sub of Object.keys(G.GROUPS[e])) for (const [, ks] of G.GROUPS[e][sub]) for (const k of ks) {
  if (k.startsWith('f:') || !S.T[k]) continue;
  for (const L of [1, 2, 3]) for (let i = 0; i < 150; i++) for (const lang of ['mr', 'en']) {
    let q; try { q = S.withLang(lang, () => S.make(k, L, e === '7', S.tools(77 + i * 7919 + L))); } catch { continue; }
    for (let x = q; x; x = x.pair) {
      const p = 'ABCD'.split('').map(l => [l, parse(x.options[l])]).filter(v => v[1]);
      for (let a = 0; a < p.length; a++) for (let b = a + 1; b < p.length; b++) if (p[a][1][0] === p[b][1][0] && p[a][1][1] === p[b][1][1]) {
        const id = e + ':' + k, both = [p[a][0], p[b][0]].includes(x.answer);
        const key = id + (both ? ' — SAME AS THE ANSWER' : ' — two wrong options equal');
        hits[key] = (hits[key] || 0) + 1; if (!ex[key]) ex[key] = { o: x.options, ans: x.answer, q: x.q.replace(/<[^>]+>/g, '').slice(0, 90) };
      }
    }
  }
}
for (const [k, n] of Object.entries(hits).sort((a, b) => b[1] - a[1])) console.log(n, k, JSON.stringify(ex[k]).slice(0, 300));
if (!Object.keys(hits).length) console.log('none');
const bad = Object.keys(hits).filter(k => /SAME AS THE ANSWER/.test(k));
console.log(bad.length ? 'GATE: FAIL' : 'GATE: PASS'); process.exitCode = bad.length ? 1 : 0;
