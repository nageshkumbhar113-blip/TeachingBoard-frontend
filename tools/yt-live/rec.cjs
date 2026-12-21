// 🎬 queue test videos for recording (server.cjs must be running: START-LIVE.cmd)
//   node rec.cjs <course> [lessonRegex] [tests] [--again] [--list]
//   node rec.cjs sch4-mr "^संख्याज्ञान 1" 1        → one video: संख्याज्ञान 1 टेस्ट 1
//   node rec.cjs sch4-mr "" 1-4                     → every lesson of the course, Test 1–4 (a whole night)
// A video already on F: is skipped (--again records it once more). --list only prints what would be recorded.
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const { FILES } = require(path.join(ROOT, 'tools/engine-pack/common.cjs'));
const { COURSES } = require(path.join(ROOT, 'TeachingBoard-backend/src/utils/engineCourses.js'));
(async () => {
  const args = process.argv.slice(2), flags = args.filter(a => a.startsWith('--')), [key, re = '', tests = '1-4'] = args.filter(a => !a.startsWith('--'));
  const c = COURSES.find(x => x.key === key);
  if (!c) { console.log('courses:', COURSES.map(x => x.key).join(', ')); process.exit(1); }
  const [a, b = a] = String(tests).split('-').map(Number), nos = []; for (let n = a; n <= b; n++) if (n >= 1 && n <= 4) nos.push(n);
  const { chromium } = require(path.join(ROOT, 'node_modules/playwright'));
  const br = await chromium.launch(), pg = await br.newPage();
  await pg.setContent('<!doctype html><meta charset="utf-8"><body></body>');
  await pg.addScriptTag({ content: '(function(){' + FILES.map(f => fs.readFileSync(f, 'utf8')).join('\n;\n') + '\n})();' });
  // the medium's own subjects and lessons (the same rule as core/engineTestView.js)
  const lessons = await pg.evaluate(([exam, lang]) => {
    const cat = ENGINE.catalog(exam)[0], only = ENGINE.profile?.(exam)?.subjects?.[lang === 'en' ? 'en' : 'mr'];
    const subs = only ? only.map(n => cat.subjects.find(s => s.subject === n)).filter(Boolean)
      : cat.subjects.map(s => (s.subject === 'English' && lang !== 'en' ? { ...s, lessons: s.lessons.filter(l => !/^English medium/i.test(l.name)) } : s));
    const out = []; let li = 0;
    for (const s of subs) for (const l of s.lessons) out.push({ subject: s.subject, lesson: l.name, lesson_en: l.name_en, li: ++li, types: l.types });
    return out;
  }, [c.exam, c.lang]);
  await br.close();
  const pick = lessons.filter(l => !re || new RegExp(re).test(l.lesson) || new RegExp(re, 'i').test(l.lesson_en || ''));
  const jobs = pick.flatMap(l => nos.map(no => ({ course: key, ...l, no, again: flags.includes('--again') })));
  if (flags.includes('--json')) { process.stdout.write(JSON.stringify(jobs)); return; }   // the night lives read the list
  console.log(`${c.name}: ${pick.length} lessons × ${nos.length} tests = ${jobs.length} videos`);
  for (const j of jobs.slice(0, 12)) console.log('  ', j.li, j.lesson, '· Test', j.no);
  if (jobs.length > 12) console.log('   …');
  if (flags.includes('--list') || !jobs.length) return;
  const r = await fetch('http://localhost:4990/api/rec/add', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ jobs }) });
  console.log(await r.text(), '\nprogress: http://localhost:4990/api/rec/status');
})().catch(e => { console.error(e.message); process.exit(1); });
