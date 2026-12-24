/* /site/tour.js — the talking tour on the exam pages (site-build/render.mjs › tourSection).
   Starts by itself (owner 2026-12-19: no "listen" button): the parts light up one by one and the phone on
   the side shows a small example screen for each part. Browsers let a page speak only after a tap, so the
   voice joins at the first tap anywhere (until then the parts move on by reading time).
   ?g=<code> (from the WhatsApp bot) → the test buttons open that child's own free test. */
(function () {
  var box = document.querySelector('[data-tour]'); if (!box) return;
  var D = {}; try { D = JSON.parse(box.getAttribute('data-tour')) || {}; } catch (e) {}
  var parts = [].slice.call(box.querySelectorAll('.tp')), scr = box.querySelector('.scr'), hint = box.querySelector('.tour-hint'), go = document.getElementById('tour-go');
  var g = (location.search.match(/[?&]g=([A-Za-z0-9_-]{4,40})/) || [])[1];
  // the bot's child: the same link the bot used to send (student-app/?free=1&g=) — the same child, name and result continue
  if (g) [].forEach.call(document.querySelectorAll('a.btn[href*="free=1"]'), function (a) { a.href = location.origin + '/student-app/?free=1&g=' + encodeURIComponent(g); });
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var T = [], at = function (ms, f) { T.push(setTimeout(f, ms)); }, clear = function () { T.forEach(clearTimeout); T = []; };
  var fx = function (sel) { var el = scr.querySelector(sel); if (el) el.classList.add('in'); };
  var hd = function (t) { return '<div class="hd">' + t + '</div>'; };

  // one small screen per part: [html, timed steps]
  var SCREENS = {
    hello: function () {
      scr.innerHTML = hd('NKs EduOrbit') + '<div class="big fx" id="s1">👩‍🏫</div><div class="bub fx" id="s2">नमस्कार 🙏 मी तुमची Digital Teacher.</div>' +
        '<div class="rw fx" id="s3"><b>' + esc(D.name) + '</b></div>' + (D.benefit ? '<div class="tip fx" id="s4">🏆 ' + esc(D.benefit) + '</div>' : '') + (D.media ? '<div class="rw fx" id="s6">🗣️ ' + esc(D.media) + '</div>' : '') +
        '<div class="cbtn fx" id="s5">▶ शेवटी free test</div>';
      ['#s1', '#s2', '#s3', '#s4', '#s6', '#s5'].forEach(function (s, i) { at(300 + i * 900, function () { fx(s); }); });
    },
    lessons: function () {
      var L = (D.lessons && D.lessons.length >= 3 ? D.lessons : [D.lesson, 'धडा 2', 'धडा 3', 'धडा 4']).slice(0, 4);
      scr.innerHTML = hd('📚 धडेवार tests') + L.map(function (l, i) {
        return '<div class="rw fx" id="l' + i + '"><span>' + (i + 1) + '. ' + esc(l) + '</span><span id="m' + i + '">○</span></div>'; }).join('') +
        '<div class="bub fx" id="l9">✅ एक धडा पक्का → मग पुढचा</div><div class="cbtn fx" id="l8">▶ ' + esc(L[1]) + ': Test सुरू करा</div>';
      L.forEach(function (_, i) { at(200 + i * 350, function () { fx('#l' + i); }); });
      at(2200, function () { var r = scr.querySelector('#l0'); r.classList.add('ok'); scr.querySelector('#m0').textContent = '✅ 9/10'; });
      at(3400, function () { fx('#l9'); scr.querySelector('#l1').classList.add('hi'); });
      at(4600, function () { fx('#l8'); });
    },
    solve: function () {
      // one series question per level (4थी: doubling; 7वी and up: growing differences) — wrong option first in red, then the right one, then the board lines
      // a page may bring its own exam's question (D.sq: MAHA TET, MHT-CET — owner 2026-12-24)
      var Q = D.sq ? D.sq : (D.level && D.level <= 5) ? { q: '5, 10, 20, 40, ?', o: ['60', '80', '70', '100'], s: ['① 5 → 10 → 20 → 40: दर वेळी दुप्पट (× 2)', '② 40 × 2 = <b>80</b>'],
          tip: '⚡ युक्ती: दुप्पट म्हणजे तीच संख्या पुन्हा मिळवा → 40 + 40 = 80', trap: '⚠️ सापळा: 20 मिळवून 60 घेतलं तर चूक, फरक दर वेळी वाढतो' }
        : { q: '2, 6, 12, 20, 30, ?', o: ['40', '42', '44', '36'], s: ['① फरक: 4, 6, 8, 10 → दर वेळी 2 ने वाढतो', '② पुढचा फरक 12 → 30 + 12 = <b>42</b>'],
          tip: '⚡ युक्ती: 1×2, 2×3, 3×4, 4×5, 5×6 → पुढे 6×7 = 42', trap: '⚠️ सापळा: फरक 10 पुन्हा घेतला तर 40, ते चूक' };
      scr.innerHTML = hd('💡 प्रश्न आणि उकल') + '<div class="rw"><b>' + (Q.h || 'पुढची संख्या कोणती?') + ' ' + Q.q + '</b></div>' +
        Q.o.map(function (o, i) { return '<div class="rw" id="o' + i + '">(' + (i + 1) + ') ' + o + '</div>'; }).join('') +
        '<div class="rw fx" id="p1"><span>' + Q.s[0] + '</span></div><div class="rw fx" id="p2"><span>' + Q.s[1] + '</span></div>' +
        '<div class="tip fx" id="p3">' + Q.tip + '</div><div class="trap fx" id="p4">' + Q.trap + '</div>';
      at(1500, function () { scr.querySelector('#o0').classList.add('bad'); });
      at(2700, function () { scr.querySelector('#o1').classList.add('ok'); });
      ['#p1', '#p2', '#p3', '#p4'].forEach(function (s, i) { at(3800 + i * 1500, function () { fx(s); }); });
    },
    maha: function () {
      var P = D.paper || {}, top = P.score || 0;
      scr.innerHTML = hd('🏆 महा-Test · रविवार') + '<div class="rw fx" id="h1"><span>⏱ वेळ</span><b id="ht">' + (P.clock || 'पूर्ण पेपर') + '</b></div>' +
        (top ? '<div class="rw fx" id="h2"><span>गुण</span><b id="hs">0</b></div>' : '') + '<div class="big fx" id="h3">#<span id="hr">12</span></div>' +
        '<div class="rw fx" id="h4"><span>आठवडा 1 → 2 → 3</span><b>#12 → #7 → #3</b></div><div class="tip fx" id="h5">🎉 क्रमांक वर जातोय!</div>';
      ['#h1', '#h2', '#h3'].forEach(function (s, i) { at(200 + i * 500, function () { fx(s); }); });
      if (top) { var n = 0, up = setInterval(function () { n = Math.min(top, n + 7); var e = scr.querySelector('#hs'); if (!e) return clearInterval(up); e.textContent = n + ' / ' + P.total; if (n >= top) clearInterval(up); }, 90); T.push(up); }
      at(3200, function () { fx('#h4'); var r = scr.querySelector('#hr'); if (r) r.textContent = '7'; });
      at(4600, function () { var r = scr.querySelector('#hr'); if (r) r.textContent = '3'; fx('#h5'); });
    },
    dt: function () {
      scr.innerHTML = '<div class="ntf" id="n1">🔔 5:00 PM · Digital Teacher<br><b>आजचा अभ्यास बाकी आहे 📚</b></div>' +
        '<div class="bub fx" id="d1">आज: <b>' + esc(D.lesson) + '</b>, 10 प्रश्न</div><div class="bub fx" id="d2">काल चुकलेला धडा पुन्हा एकदा सराव करू 💪</div>' +
        '<div class="bub fx" id="d3">परीक्षेपर्यंतचा plan: रोज 15 मिनिटं</div><div class="cbtn fx" id="d4">▶ आजचा अभ्यास सुरू</div>';
      at(300, function () { scr.querySelector('#n1').style.transform = 'none'; });
      ['#d1', '#d2', '#d3', '#d4'].forEach(function (s, i) { at(1800 + i * 1300, function () { fx(s); }); });
    },
    analytics: function () {
      var SB = D.subjects || ['गणित', 'बुद्धिमत्ता', 'विज्ञान', 'इतिहास'], R = [[SB[0], 82, '#15803d'], [SB[1], 48, '#dc2626'], [SB[2], 66, '#d97706'], [SB[3], 74, '#15803d']];
      scr.innerHTML = hd('📊 प्रगती') + R.map(function (r, i) {
        return '<div class="fx" id="a' + i + '"><div style="display:flex;justify-content:space-between"><span>' + r[0] + '</span><b>' + r[1] + '%</b></div><div class="bar"><i id="b' + i + '" style="background:' + r[2] + '"></i></div></div>'; }).join('') +
        '<div class="trap fx" id="a8">🔴 कच्चा भाग: ' + SB[1] + ' → आधी सराव</div><div class="rw fx" id="a9"><span>या आठवड्यात</span><b style="color:#15803d">+12% ⬆</b></div>';
      R.forEach(function (r, i) { at(200 + i * 400, function () { fx('#a' + i); var b = scr.querySelector('#b' + i); if (b) b.style.width = r[1] + '%'; }); });
      at(3000, function () { fx('#a8'); }); at(4300, function () { fx('#a9'); });
    },
    offline: function () {
      scr.innerHTML = hd('✈️ Internet नाही?') + '<div class="rw" id="f1"><span>Net</span><b id="fn" style="color:#dc2626">✖ बंद</b></div>' +
        '<div class="rw fx" id="f2"><span>Test चालू आहे</span><b id="fq">प्रश्न 4 / 10</b></div><div class="bub fx" id="f3">उकल पण उघडते 💡</div>' +
        '<div class="tip fx" id="f4">✅ Net आलं → result जतन झाला</div>';
      at(800, function () { fx('#f2'); });
      at(1800, function () { var q = scr.querySelector('#fq'); if (q) q.textContent = 'प्रश्न 10 / 10'; fx('#f3'); });
      at(3600, function () { var n = scr.querySelector('#fn'); if (n) { n.textContent = '✔ चालू'; n.style.color = '#15803d'; } fx('#f4'); });
    },
    end: function () {
      scr.innerHTML = hd('🤝 थोडक्यात') + '<div class="rw fx" id="e1">🏠 घरीच, रोज 15 मिनिटं</div><div class="rw fx" id="e2">💡 प्रत्येक प्रश्नाचं स्पष्टीकरण</div>' +
        '<div class="rw fx" id="e3">👩‍🏫 शिक्षक + 🏆 परीक्षा + 📊 अहवाल</div><div class="cbtn fx" id="e4">✅ आता Test द्या</div>';
      ['#e1', '#e2', '#e3', '#e4'].forEach(function (s, i) { at(300 + i * 900, function () { fx(s); }); });
    }
  };

  // the voice: Aarohi (owner 2026-12-19) — every sentence recorded once as /site/tour-voice/<hash>.mp3
  // (tools/site-tour-voice.cjs); a sentence without a file falls back to the phone's own Marathi / Hindi voice at 0.85.
  var VB = window.TOUR_VOICE_BASE || '/site/tour-voice/', SS = window.speechSynthesis, voice = null, voiceOn = false, cur = -1, run = 0, HAVE = {}, AU = window.Audio ? new Audio() : null;
  var pickVoice = function () { var V = SS ? SS.getVoices() : []; voice = V.filter(function (v) { return /^mr/i.test(v.lang); })[0] || V.filter(function (v) { return /^hi/i.test(v.lang); })[0] || null; };
  if (SS) { pickVoice(); SS.onvoiceschanged = pickVoice; }
  try { fetch(VB + 'index.json').then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) { HAVE = j || {}; }).catch(function () {}); } catch (e) {}
  var hash = function (s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); };
  var sayText = function (el) {
    return el.innerText.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D]/gu, ' ').replace(/\s+/g, ' ')
      .split(/(?<=[.?!:।])\s+/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 1; });
  };
  window.__tourLines = function () { return parts.map(sayText); };   // for tools/site-tour-voice.cjs
  var hush = function () { if (SS) SS.cancel(); if (AU) { AU.onended = AU.onerror = null; AU.pause(); } };

  function show(i, scroll) {
    clear(); hush(); cur = i; var my = ++run;
    parts.forEach(function (p, k) { p.classList.toggle('on', k === i); });
    if (i >= parts.length) { go.classList.add('pulse'); return; }
    var p = parts[i], key = p.getAttribute('data-s');
    if (SCREENS[key]) SCREENS[key]();
    if (scroll) { var r = p.getBoundingClientRect(), top = window.innerWidth < 760 ? (box.querySelector('.phone').offsetHeight + 24) : 12;
      if (r.top < top || r.bottom > window.innerHeight) window.scrollTo({ top: window.pageYOffset + r.top - top, behavior: 'smooth' }); }
    var next = function () { if (my === run) show(i + 1, true); };
    var silent = function () { at(Math.max(6000, p.innerText.length * 60), next); };   // ~reading time
    if (!voiceOn) return silent();
    var S = sayText(p), k = 0;
    var device = function (t, done) {
      if (!SS) return done();
      var u = new SpeechSynthesisUtterance(t); u.lang = voice ? voice.lang : 'mr-IN'; if (voice) u.voice = voice; u.rate = 0.85;
      u.onend = done; u.onerror = done; SS.speak(u);
    };
    var say = function () {
      if (my !== run) return; if (k >= S.length) return at(700, next);
      var t = S[k++], h = hash(t), done = function () { if (my === run) say(); };
      if (AU && HAVE[h]) {
        AU.onended = done; AU.onerror = function () { device(t, done); };
        AU.src = VB + h + '.mp3';
        var pr = AU.play(); if (pr && pr.catch) pr.catch(function () { if (my === run) { voiceOn = false; if (hint) hint.hidden = false; silent(); } });
      } else device(t, done);
    };
    say();
  }

  // the first tap anywhere turns the voice on and starts the current part again, spoken
  var gesture = function () {
    document.removeEventListener('pointerdown', gesture, true); document.removeEventListener('keydown', gesture, true);
    if (hint) hint.hidden = true; if (!SS && !AU) return; voiceOn = true;
    if (started) show(Math.max(0, Math.min(cur, parts.length - 1)), false);
  };
  document.addEventListener('pointerdown', gesture, true); document.addEventListener('keydown', gesture, true);
  parts.forEach(function (p, k) { p.addEventListener('click', function () { show(k, false); }); });

  // start: at once when the link points here (#tour / the bot's ?g=), else when the parts come into view
  var started = false, start = function () { if (started) return; started = true; if (hint && SS && !voiceOn) hint.hidden = false; show(0, false); };
  // from a link (the bot / team: #tour or ?g=): a big welcome card first — its one tap is the tap the browser needs for the voice
  var card = document.getElementById('tour-card');
  if ((location.hash === '#tour' || g) && card) {
    card.hidden = false; document.documentElement.style.overflow = 'hidden';
    var close = function (withVoice) { card.hidden = true; document.documentElement.style.overflow = ''; box.scrollIntoView(); if (!withVoice) { voiceOn = false; if (hint) hint.hidden = true; } start(); };
    card.querySelector('.tc-play').addEventListener('click', function () { close(true); });
    card.querySelector('.tc-read').addEventListener('click', function (ev) { ev.preventDefault(); close(false); });
  }
  else if (location.hash === '#tour' || g) { box.scrollIntoView(); start(); }
  else if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { io.disconnect(); start(); } }, { threshold: 0.25 }); io.observe(box); }
  else start();
})();
