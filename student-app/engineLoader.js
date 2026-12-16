/* ═══════════════════════════════════════════════════════════════
   student-app/engineLoader.js — opens the question engine on the phone (Digital Teacher, plan P3)

   • The app carries its own copy (student-app/engine/engine-bundled.enc) → works offline from day one.
   • 🔒 Every pack is minified and locked (AES-256-GCM, owner 2026-12-04): the app, the phone's storage and the
     website only ever hold the locked text; it is opened in memory just to start the engine.
   • Newer engines come as a signed pack from the website (nkseduorbit.in/engine/manifest.json):
     the manifest is signed (ECDSA P-256, the key is below; the private key never leaves the owner's
     computer), the pack must match the manifest's sha256 and size. Anything else is refused.
   • A good pack is kept on the phone (DB settings) and used from the NEXT app start (never swapped
     while a test is open). The manifest is the website's current choice: a rollback ("परत घ्या")
     is followed the same way; "kill" → the app's own copy.
   • Only a student who used the Digital Teacher ever downloads a pack (8वी NMMS etc. never do),
     the manifest is checked at most every 6 h, and only on Vercel (no Render / Cloudinary load).
   • A pack that fails to start is marked bad on this phone and the app's own copy is used.
   • 🧩 Course-wise (11.0.1, apiVersion 2): the pack holds pieces, each locked on its own; only the pieces of this
     phone's course start (4थी never starts MAHATET / AISSEE) — less memory, faster start. A teacher, or a phone whose
     course is not known yet, starts all. A course that needs more pieces → want(exam) + the app restarts once.
   Global: ENGINE_LOADER  { ready() → ENGINE, check(), info(), covers(exam), want(exam) }
═══════════════════════════════════════════════════════════════ */
const ENGINE_LOADER = (() => {
  'use strict';
  const API_VERSION = 2;   // 🧩 course-wise packs (manifest2.json); apps before 11.0.1 read manifest.json (apiVersion 1)
  const PUBLIC_KEY = { kty: 'EC', crv: 'P-256', x: 'UJH1WSr2nP_4gSHt2Uw0IJHtuwQhiBVuuxisKKrSze4', y: 'kjED8U8yqIg5C4wT8iaiL4UAz1qzuY2DmLYekFXD54k' };
  const SITE = (window.ENGINE_SITE || 'https://nkseduorbit.in').replace(/\/$/, '');
  const BUNDLED = new URL('engine/engine-bundled.enc', document.currentScript?.src || location.href).href;
  const LOCK = 'nks-engine-lock-v1|owaQWHlNdE2N6a/LnM3TMudMNORXMTI/';   // = tools/engine-pack/common.cjs LOCK
  const K_PACK = 'engine_pack2', K_MAN = 'engine_manifest2', K_USED = 'engine_used', K_BAD = 'engine_bad2', K_AT = 'engine_checked_at2', K_MORE = 'engine_more';
  const CHECK_MS = 6 * 3600_000;
  let _ready = null, _checking = null, _source = '', _all = true, _have = new Set(), _pieces = 0;

  const hasDB = () => typeof DB !== 'undefined' && DB.getSetting;   // core/db.js (a top-level const, not on window)
  const get = (k, d) => (hasDB() ? DB.getSetting(k, d).then(v => (v == null ? d : v)).catch(() => d) : Promise.resolve(d));
  const set = (k, v) => (hasDB() ? DB.setSetting(k, v).catch(() => {}) : Promise.resolve());
  const hex = buf => [...new Uint8Array(buf)].map(x => x.toString(16).padStart(2, '0')).join('');
  const num = v => String(v || '0').split('.').map(n => parseInt(n, 10) || 0);
  const appAtLeast = min => { const a = num(window.APP_VERSION), b = num(min); for (let i = 0; i < 3; i++) { if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0); } return true; };

  // the signed text — must equal tools/engine-pack/common.cjs signedText()
  const signedText = m => ['nks-engine', m.seq, m.version, m.apiVersion, m.minApp, m.file, m.sha256, m.size, m.killed ? 1 : 0].join('|');
  async function verifyManifest(m) {
    if (!m || typeof m.signature !== 'string' || !crypto?.subtle) return false;
    try {
      const key = await crypto.subtle.importKey('jwk', PUBLIC_KEY, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
      const sig = Uint8Array.from(atob(m.signature), c => c.charCodeAt(0));
      return await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, sig, new TextEncoder().encode(signedText(m)));
    } catch { return false; }
  }
  const sha = async text => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
  // 🔒 open a locked pack in memory ("NKSENC2:<iv>:<gzip, locked + tag>"); an old open pack is used as it is
  async function unlock(text) {
    const t = String(text || '');
    if (!t.startsWith('NKSENC2:')) return t;
    const [, ivb, db] = t.split(':');
    const raw = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(LOCK));
    const key = await crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, ['decrypt']);
    const b = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
    const gz = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b(ivb) }, key, b(db));
    return new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  }
  const usable = m => m && !m.killed && m.apiVersion === API_VERSION && appAtLeast(m.minApp);
  // a downloaded pack never replaces a NEWER copy inside the app ("2026.12.10-2" > "2026.12.05-2"): a new app version
  // carries a newer engine than the website's manifest until that pack is released, and must not step back to it.
  const BUNDLED_INFO = new URL('bundled.json', BUNDLED).href;
  const verKey = v => { const [d, n] = String(v || '').split('-'); return [...String(d || '').split('.').map(x => parseInt(x, 10) || 0), parseInt(n, 10) || 0]; };
  const older = (a, b) => { const x = verKey(a), y = verKey(b); for (let i = 0; i < 4; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) < (y[i] || 0); return false; };
  let _own = null;
  const ownVersion = () => _own || (_own = fetch(BUNDLED_INFO).then(r => r.json()).then(j => j.version || '').catch(() => ''));

  function runScript(src, isText) {
    return new Promise((ok, no) => {
      const s = document.createElement('script');
      s.src = isText ? URL.createObjectURL(new Blob([src], { type: 'text/javascript' })) : src;
      s.onload = () => { if (isText) URL.revokeObjectURL(s.src); ok(); };
      s.onerror = () => no(new Error('engine script failed'));
      document.head.appendChild(s);
    });
  }

  // 🧩 which exams this phone needs: the student's course(s) (+ one asked by want() before the restart); a teacher → all
  async function wanted() {
    const more = await get(K_MORE, []); if (more.length) set(K_MORE, []);
    if (await get('teacher_profile', null)) return null;
    const p = await get('student_profile', null), bs = (p && p.assigned_batches) || [], A = window.API;
    if (!bs.length || !A?.engineKeyOf || !A?.engineExamOf) return null;
    const ex = bs.map(b => A.engineKeyOf(b)).filter(Boolean).map(k => String(A.engineExamOf(k)));
    return ex.length ? [...new Set([...ex, ...more.map(String)])] : null;
  }
  // start a pack: the course's pieces in the pack's order (the order matters: later pieces finish earlier ones' lessons)
  async function start(text) {
    const t = String(text || '');
    if (!t.startsWith('NKSPACK2')) throw new Error('not a course-wise pack');
    const P = JSON.parse(t.slice(8)), ex = await wanted(), need = P.need || {};
    const all = !ex || ex.some(e => !need[e]);
    const ids = all ? P.order : P.order.filter(id => ex.some(e => need[e].includes(id)));
    for (const id of ids) { if (!P.chunks[id]) throw new Error('piece missing ' + id); await runScript(await unlock(P.chunks[id]), true); }
    _all = all; _pieces = ids.length; _have = new Set(Object.keys(need).filter(e => need[e].every(id => ids.includes(id))));
  }
  const covers = exam => _all || _have.has(String(exam));
  // a course this session did not start (the student moved to another course): remembered for the next start
  async function want(exam) { if (!window.ENGINE || covers(exam)) return true; await set(K_MORE, [String(exam)]); return false; }

  // the engine for this app session (loaded once)
  function ready() {
    if (window.ENGINE) return Promise.resolve(window.ENGINE);
    if (_ready) return _ready;
    _ready = (async () => {
      set(K_USED, true);
      const m = await get(K_MAN, null), pack = await get(K_PACK, null), bad = await get(K_BAD, []);
      // a downloaded pack: only if the manifest still says so, it is signed, whole, and not marked bad here
      if (usable(m) && pack && pack.version === m.version && !older(m.version, await ownVersion()) && !bad.includes(m.sha256) && await verifyManifest(m) && await sha(pack.code) === m.sha256) {
        try {
          await start(pack.code);
          if (window.ENGINE?.apiVersion === 1 /* engineApi.js's own api */ && window.ENGINE.version === m.version) { _source = 'pack ' + m.version; return done(); }
          throw new Error('pack did not start');
        } catch (e) {
          console.warn('engine pack refused, using the app copy:', e.message);
          await set(K_BAD, [...bad, m.sha256].slice(-10));
          delete window.ENGINE;   // a half-started pack must not be used
        }
      }
      const own = await (await fetch(BUNDLED)).text();
      await start(own);
      if (!window.ENGINE) throw new Error('engine missing');
      _source = 'app ' + window.ENGINE.version;
      return done();
    })();
    _ready.catch(() => { _ready = null; });
    return _ready;
  }
  async function done() {
    try { if (typeof ENGINE_STOCK !== 'undefined') await ENGINE_STOCK.apply(); } catch (e) { console.warn('engine stock', e); }
    setTimeout(() => check().catch(() => {}), 4000);   // a newer pack is fetched quietly for the next start
    return window.ENGINE;
  }

  // look for a newer (or rolled-back / killed) pack — at most every 6 h, only after the engine was used once
  function check(force) {
    if (_checking) return _checking;
    _checking = (async () => {
      if (!(await get(K_USED, false))) return 'not used';
      if (!force && Date.now() - (await get(K_AT, 0)) < CHECK_MS) return 'recent';
      if (navigator.onLine === false) return 'offline';
      const m = await (await fetch(SITE + '/engine/manifest2.json', { cache: 'no-store' })).json();
      if (!(await verifyManifest(m))) return 'bad signature';
      await set(K_AT, Date.now());
      const have = await get(K_MAN, null);
      if (have && have.seq >= m.seq) return 'same';
      if (!usable(m)) { await set(K_MAN, m); return m.killed ? 'killed' : 'not for this app'; }   // kill / too old app → app copy next start
      if (older(m.version, await ownVersion())) { await set(K_MAN, m); return 'older than the app copy'; }   // nothing to fetch
      const cur = await get(K_PACK, null);
      if (!(cur && cur.version === m.version && await sha(cur.code) === m.sha256)) {
        const code = await (await fetch(SITE + '/engine/' + m.file)).text();
        if (code.length < 1000 || await sha(code) !== m.sha256) return 'pack does not match';
        await set(K_PACK, { version: m.version, code });
      }
      await set(K_MAN, m);
      return 'new ' + m.version;
    })().finally(() => { _checking = null; });
    return _checking;
  }

  const info = () => ({ source: _source, apiVersion: API_VERSION, pieces: _pieces, all: _all, exams: [..._have] });
  return { ready, check, info, covers, want, _signedText: signedText };
})();
window.ENGINE_LOADER = ENGINE_LOADER;
