/* ════════════════════════════════════════
   phoneCheck.js — the phone is checked when the app starts (owner 2026-12-03)
   The same checks as nkseduorbit.in/check: Chrome / Android System WebView version, Android version,
   phone storage, the offline database, the phone's clock, and whether the app's code ran at all.
   A problem → a plain screen for the child and the parents: "Chrome / WebView update करा" (opens the
   Play Store), "आई-बाबांना पाठवा" (WhatsApp), "मदत" (the bot 9226719313). The report goes to the
   server like the check page's (Admin sees whose phone has trouble).
   Written in OLD JavaScript (no arrow functions, no async) on purpose: it must run on the very phones
   where the rest of the app cannot.
════════════════════════════════════════ */
(function () {
  'use strict';
  var KEY = 'tb_phone_check', HELP = '919226719313';
  var ua = navigator.userAgent || '';
  var chrome = parseInt((ua.match(/Chrome\/(\d+)/) || [])[1] || '0', 10);
  var android = (ua.match(/Android\s([\d.]+)/) || [])[1] || '';
  var model = ((ua.match(/Android[^;]*;\s*([^;)]+?)(?:\sBuild|\))/) || [])[1] || '').trim();
  var issues = [], checks = { chrome: chrome, android: android || '?', src: 'app', inApp: /;\s*wv\)/.test(ua) };
  function add(k) { if (issues.indexOf(k) < 0) issues.push(k); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* no storage */ } }
  var BAD = ['old_android', 'old_chrome', 'no_storage', 'no_idb', 'clock', 'code_fails'];

  // 1-2. versions (no waiting)
  var av = parseFloat(android) || 0;
  if (android && av < 8) add('old_android');
  if (chrome && chrome < 100) add('old_chrome'); else if (chrome && chrome < 125) add('aging_chrome');
  // 3. storage
  try { localStorage.setItem('_pc', '1'); localStorage.removeItem('_pc'); checks.ls = true; } catch (e) { add('no_storage'); checks.ls = false; }

  var pending = 3;
  function step() { pending--; if (pending === 0) finish(); }
  // 4. offline database
  try {
    var t1 = setTimeout(function () { add('no_idb'); checks.idb = false; t1 = 0; step(); }, 6000);
    var r = indexedDB.open('_pc_db', 1);
    r.onsuccess = function () { try { r.result.close(); indexedDB.deleteDatabase('_pc_db'); } catch (e) { /* ok */ } if (t1) { clearTimeout(t1); checks.idb = true; step(); } };
    r.onerror = function () { if (t1) { clearTimeout(t1); add('no_idb'); checks.idb = false; step(); } };
  } catch (e) { add('no_idb'); checks.idb = false; step(); }
  // 5. the phone's clock (the server's time; no internet → not checked)
  try {
    var api = (window.TEACHINGBOARD_API_URL || '').replace(/\/$/, '');
    var x = new XMLHttpRequest();
    x.open('GET', api + '/health', true); x.timeout = 20000;
    x.onload = function () { try { var ts = JSON.parse(x.responseText).ts; if (ts) { var d = Math.round((Date.now() - ts) / 60000); checks.clockMin = d; if (Math.abs(d) > 10) add('clock'); } } catch (e) { /* ok */ } step(); };
    x.onerror = x.ontimeout = function () { checks.server = false; step(); };
    x.send();
  } catch (e) { step(); }
  // 6. did the app's own code run? (an old WebView stops on newer JavaScript → no app at all)
  setTimeout(function () { var ran = typeof APP !== 'undefined' && typeof DB !== 'undefined' && typeof API !== 'undefined'; if (!ran) add('code_fails'); checks.appRan = ran;   /* top-level consts, not window properties */ step(); }, 15000);

  function finish() {
    var bad = false, i;
    for (i = 0; i < issues.length; i++) if (BAD.indexOf(issues[i]) >= 0) bad = true;
    var verdict = bad ? 'bad' : issues.length ? 'warn' : 'ok';
    var last = load(), now = Date.now(), DAY = 864e5;
    // the report: when something is wrong, at most once a day
    if (verdict !== 'ok' && (!last.sent || now - last.sent > DAY)) { send(verdict); last.sent = now; }
    // the screen: a real problem → every day until fixed; "जुनं होत आहे" → once a week
    var showIt = (verdict === 'bad' && (!last.shown || now - last.shown > DAY)) || (verdict === 'warn' && (!last.shown || now - last.shown > 7 * DAY));
    if (showIt) { last.shown = now; show(verdict); }
    last.verdict = verdict; last.at = now; last.issues = issues;
    save(last);
    window.PHONE_CHECK = { verdict: verdict, issues: issues, checks: checks };
  }

  function send(verdict) {
    function post(code) {
      try {
        var x = new XMLHttpRequest();
        x.open('POST', (window.TEACHINGBOARD_API_URL || '').replace(/\/$/, '') + '/help/diag', true);
        x.setRequestHeader('Content-Type', 'application/json');
        x.send(JSON.stringify({ code: code || '', ua: ua.slice(0, 300), chrome: chrome, android: android, model: model, verdict: verdict, issues: issues, checks: checks }));
      } catch (e) { /* next time */ }
    }
    try { if (typeof DB !== 'undefined' && DB.getSetting) { DB.getSetting('student_code', '').then(post, function () { post(''); }); return; } } catch (e) { /* no app code */ }
    post('');
  }

  var TXT = {
    old_chrome: '📱 या phone मधील <b>Chrome / Android System WebView खूप जुने</b> आहे. त्यामुळे app नीट चालत नाही.',
    aging_chrome: '📱 Chrome / Android System WebView जुने होत आहे. update केले तर app जलद आणि नीट चालेल.',
    old_android: '📱 Android चे version खूप जुने आहे (Android ' + android + '). काही भाग चालणार नाहीत.',
    no_storage: '💾 phone मध्ये माहिती ठेवता येत नाही (storage बंद / भरलेले).',
    no_idb: '💾 tests ठेवायची जागा चालत नाही. phone मध्ये थोडी जागा मोकळी करा.',
    clock: '🕒 phone मधील <b>तारीख / वेळ चुकीची</b> आहे. Settings → Date & time → "Automatic" चालू करा.',
    code_fails: '⚠️ app चा code या phone वर चालत नाही — Chrome आणि Android System WebView update करा.'
  };
  function open(url) { try { window.open(url, '_system'); } catch (e) { location.href = url; } }
  function show(verdict) {
    function draw() {
      if (document.getElementById('pc-sheet')) return;
      var lines = '', i;
      for (i = 0; i < issues.length; i++) if (TXT[issues[i]]) lines += '<p style="margin:8px 0;line-height:1.5">' + TXT[issues[i]] + '</p>';
      var needUpdate = issues.indexOf('old_chrome') >= 0 || issues.indexOf('aging_chrome') >= 0 || issues.indexOf('code_fails') >= 0;
      var el = document.createElement('div');
      el.id = 'pc-sheet';
      el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
      el.style.cssText = 'position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;font-family:sans-serif';
      var btn = 'display:block;width:100%;margin:8px 0 0;padding:12px;border-radius:12px;border:0;font-size:16px;font-weight:700;';
      el.innerHTML = '<div style="background:#fff;color:#111;width:100%;max-width:520px;border-radius:18px 18px 0 0;padding:18px 16px 22px;max-height:90%;overflow:auto">'
        + '<div style="font-size:19px;font-weight:800">' + (verdict === 'bad' ? '⚠️ या phone मध्ये अडचण आहे' : '💡 एक छोटी सूचना') + '</div>'
        + lines
        + (needUpdate ? '<button type="button" data-u="com.android.chrome" style="' + btn + 'background:#1a73e8;color:#fff">⬆️ Chrome update करा</button>'
          + '<button type="button" data-u="com.google.android.webview" style="' + btn + 'background:#188038;color:#fff">⬆️ Android System WebView update करा</button>' : '')
        + '<button type="button" data-a="parents" style="' + btn + 'background:#25d366;color:#fff">📤 आई-बाबांना पाठवा</button>'
        + '<button type="button" data-a="help" style="' + btn + 'background:#f1f3f4;color:#111">💬 मदत (WhatsApp 9226719313)</button>'
        + '<button type="button" data-a="close" style="' + btn + 'background:transparent;color:#555;font-weight:400">नंतर — पुढे चला</button></div>';
      document.body.appendChild(el);
      var parentsText = 'NKs EduOrbit app साठी: या phone मधील Chrome आणि "Android System WebView" Play Store वरून update करा.\n'
        + 'Chrome: https://play.google.com/store/apps/details?id=com.android.chrome\n'
        + 'WebView: https://play.google.com/store/apps/details?id=com.google.android.webview\n'
        + (issues.indexOf('clock') >= 0 ? 'आणि phone ची तारीख/वेळ "Automatic" करा.\n' : '')
        + 'मदत: WhatsApp 9226719313';
      el.onclick = function (e) {
        var t = e.target;
        if (t.getAttribute('data-u')) return open('https://play.google.com/store/apps/details?id=' + t.getAttribute('data-u'));
        var a = t.getAttribute('data-a');
        if (a === 'parents') return open('https://wa.me/?text=' + encodeURIComponent(parentsText));
        if (a === 'help') return open('https://wa.me/' + HELP + '?text=' + encodeURIComponent('नमस्कार, app चालत नाही. Phone: ' + (model || '') + ' · Android ' + (android || '?') + ' · Chrome ' + (chrome || '?') + ' · ' + issues.join(', ')));
        if (a === 'close' || t === el) el.parentNode.removeChild(el);
      };
    }
    if (document.body) draw(); else document.addEventListener('DOMContentLoaded', draw);
  }
})();
