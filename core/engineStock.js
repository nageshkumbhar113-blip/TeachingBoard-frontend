/* ═══════════════════════════════════════════════════════════════
   core/engineStock.js — the question engine's साठा on the phone (Digital Teacher, plan P2)

   Admin adds साठा (📚) → the server's sync-state carries one short version per exam
   (sch_stock: { '4': '3:ab12…', '7': … }). Only when an exam's version changed is that
   exam's stock downloaded (GET /api/sch-stock/public, live batches only, a few KB) and kept
   on the phone (DB settings). A paused / removed batch disappears at the next sync.
   The engine (ENGINE.applyStock) adds it to its banks; lesson Test 1–4 never use it.
   Global: ENGINE_STOCK
═══════════════════════════════════════════════════════════════ */
const ENGINE_STOCK = (() => {
  'use strict';
  const VER_KEY = 'sch_stock_v', DATA = ex => 'sch_stock_' + ex, EXAM = /^[a-z0-9_-]{1,20}$/i;
  let _running = null;

  // everything kept on the phone: { '4': { batches, items }, '7': … }
  async function all() {
    const have = (await DB.getSetting(VER_KEY, null).catch(() => null)) || {}, out = {};
    for (const ex of Object.keys(have)) { const d = await DB.getSetting(DATA(ex), null).catch(() => null); if (d) out[ex] = d; }
    return out;
  }
  // give the phone's stock to the engine (when it is loaded); returns true if applied
  async function apply(stock) {
    if (typeof window === 'undefined' || !window.ENGINE?.applyStock) return false;
    try { return window.ENGINE.applyStock(stock || await all()); } catch (e) { console.warn('engine stock apply', e); return false; }
  }
  // vs = sync-state's sch_stock; downloads only the exams whose version changed
  function sync(vs) {
    if (_running) return _running;
    _running = (async () => {
      // only on a phone where the Digital Teacher's engine was opened once (8वी NMMS etc. never download anything)
      if (!(await DB.getSetting('engine_used', false).catch(() => false))) return [];
      const have = (await DB.getSetting(VER_KEY, null).catch(() => null)) || {}, changed = {};
      for (const ex of new Set([...Object.keys(vs || {}), ...Object.keys(have)])) {
        if (!EXAM.test(ex) || (vs[ex] || '') === (have[ex] || '')) continue;
        // no live batch left for this exam → an empty stock (the engine goes back to its own banks)
        const d = vs[ex] ? await API.fetchSchStock(ex) : { v: '', batches: [], items: [] };
        if (!d) continue;                                  // switched off on the server: keep what we have
        const data = { batches: d.batches || [], items: d.items || [] };
        await DB.setSetting(DATA(ex), data);
        if (vs[ex]) have[ex] = vs[ex]; else delete have[ex];
        changed[ex] = data;
      }
      await DB.setSetting(VER_KEY, have);
      if (Object.keys(changed).length) await apply(changed);
      return Object.keys(changed);
    })().finally(() => { _running = null; });
    return _running;
  }
  return { sync, all, apply };
})();
if (typeof window !== 'undefined') window.ENGINE_STOCK = ENGINE_STOCK;
