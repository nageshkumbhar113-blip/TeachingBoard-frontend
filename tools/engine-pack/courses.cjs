// Engine courses list for the server (owner 2026-12-06: the engine makes the courses, the Admin only edits):
//   node tools/engine-pack/courses.cjs   (build.cjs runs it too)
// Reads every engine course's subjects, lessons, kinds and website samples from the engine itself and writes
// TeachingBoard-backend/src/data/engine-courses.json — the server makes / updates the courses from it on start
// (utils/engineCourses.js ensureCourses). A new engine course = a new key in COURSES + this file.
// Each course also carries its group ('school' | 'exam' = the app's two sections) from the same COURSES line.
const { fs, path, ROOT, FILES } = require('./common.cjs');
const OUT = path.join(ROOT, 'TeachingBoard-backend/src/data/engine-courses.json');
const { COURSES } = require(path.join(ROOT, 'TeachingBoard-backend/src/utils/engineCourses.js'));
(async () => {
  const { chromium } = require(path.join(ROOT, 'node_modules/playwright'));
  const br = await chromium.launch(), pg = await br.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(e.message));
  await pg.setContent('<!doctype html><meta charset="utf-8"><body></body>');
  for (const f of FILES) await pg.addScriptTag({ content: fs.readFileSync(f, 'utf8') });
  await pg.addScriptTag({ content: fs.readFileSync(path.join(ROOT, 'core/engineCourseData.js'), 'utf8') });
  const list = await pg.evaluate(async C => { const out = []; for (const c of C) out.push({ ...(await ENGINE_COURSE_DATA.make(window.ENGINE, c)), exam: c.exam, lang: c.lang, group: c.group || 'school' }); return out; }, COURSES.map(c => ({ key: c.key, exam: c.exam, lang: c.lang, group: c.group })));
  await br.close();
  if (errs.length || list.some(c => !c.subjects.length)) { console.log('COURSES FAIL', errs.slice(0, 3), list.map(c => c.key + ':' + c.subjects.length)); process.exit(1); }
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify({ made: new Date().toISOString(), courses: list }, null, 1));
  console.log('engine courses →', path.relative(ROOT, OUT), list.map(c => `${c.key}: ${c.subjects.map(s => s.name + ' ' + s.chapters.length).join(', ')} · ${c.kinds} प्रकार · ${c.samples.length} samples`).join(' | '));
})().catch(e => { console.error('ERROR', e.message); process.exit(1); });
