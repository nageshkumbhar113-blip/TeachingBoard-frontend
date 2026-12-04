/* ✨ App opening (owner 2026-12-04) — Student app (Android) only, never on the website.
   First open of the day: the full opening with sound (≈5.5 s) — the orange tile blooms from one point, the card lands,
   the pen writes N, E, O, the real logo takes over, an orbit goes round once, the name rises, "Student success is our
   passion"; four open books come up from the bottom middle and fly away at 45° beating their halves like wings.
   Opened again the same day: only the logo for ≈1 s, no sound. A tap anywhere ends it at once.
   The sound is made here (Web Audio rendered once into a WAV) — no sound file, no internet. MainActivity lets it play
   without a tap (setMediaPlaybackRequiresUserGesture(false)). The app keeps starting underneath while this plays. */
(function () {
  'use strict';
  var native = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  if (!native && !/[?&]opening=1/.test(location.search)) return;            // ?opening=1 = try it in a browser
  if (!Element.prototype.animate || !window.requestAnimationFrame) return;   // very old WebView: the old splash only
  var reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  if (reduce) return;

  var LOGO = '../icons/nks-edorbit-logo.png';
  var KEY = 'nks_opening_day', today = new Date().toDateString(), full = true;
  try { full = localStorage.getItem(KEY) !== today; localStorage.setItem(KEY, today); } catch (e) {}

  var css = [
    '#nks-open{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;overflow:hidden;color:#fff;',
    'background:radial-gradient(120% 70% at 50% 40%,#1b2a55 0%,#0d1530 55%,#070b1a 100%);font-family:"Baloo 2","Noto Sans Devanagari",system-ui,sans-serif}',
    '#nks-open.out{transition:opacity .6s ease;opacity:0;pointer-events:none}',
    '#nks-open canvas,#nks-open .flock{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}',
    '#nks-open .center{position:relative;display:grid;justify-items:center;gap:18px;margin-top:-8%}',
    '#nks-open .mark{position:relative;width:min(150px,40vw);aspect-ratio:1/1}',
    '#nks-open svg.make{position:absolute;inset:0;width:100%;height:100%;overflow:visible}',
    '#nks-open img.real{position:absolute;inset:0;width:100%;height:100%;border-radius:23%;opacity:0;box-shadow:0 24px 60px -18px rgba(255,120,30,.65)}',
    '#nks-open .ring{position:absolute;inset:-26%;width:152%;height:152%;pointer-events:none;overflow:visible}',
    '#nks-open #no-n,#nks-open #no-e,#nks-open #no-o{transform-box:fill-box;transform-origin:center}',
    '#nks-open .name{font-weight:800;font-size:clamp(32px,10vw,44px);line-height:1;white-space:nowrap}',
    '#nks-open .name span{display:inline-block;opacity:0}#nks-open .name .o{color:#ff9a3d}',
    '#nks-open .line{font-weight:600;font-size:clamp(15px,4.4vw,18px);letter-spacing:.02em;color:#c9d3ef;opacity:0;text-align:center;padding:0 18px}',
    '#nks-open .line b{color:#ffb067;font-weight:700}',
    '.nks-fly{position:fixed;z-index:2147483001;border-radius:23%;pointer-events:none;transform-origin:top left}',
    /* books: lying flat, seen from above; the two halves beat like wings */
    '#nks-open .b3{position:absolute;left:0;top:0;width:var(--w);height:calc(var(--w)*.62);opacity:0;perspective:700px}',
    '#nks-open .b3 .sh{position:absolute;left:8%;right:8%;top:95%;height:22%;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.45),transparent);filter:blur(4px);animation:nks-shb var(--f) ease-in-out infinite}',
    '#nks-open .b3 .tilt{position:absolute;inset:0;transform-style:preserve-3d;transform:rotateX(56deg) rotateZ(var(--rz));animation:nks-lift var(--f) ease-in-out infinite}',
    '#nks-open .b3 .hf{position:absolute;top:0;width:50%;height:100%;transform-style:preserve-3d}',
    '#nks-open .b3 .hf.l{left:0;transform-origin:100% 50%;animation:nks-wl var(--f) ease-in-out infinite}',
    '#nks-open .b3 .hf.r{right:0;transform-origin:0% 50%;animation:nks-wr var(--f) ease-in-out infinite}',
    '#nks-open .b3 .hf span{position:absolute;inset:0}',
    '#nks-open .b3 .cov{background:var(--c);border-radius:3px;top:-3%!important;bottom:-3%!important}',
    '#nks-open .b3 .hf.l .cov{left:-2%!important;right:0!important}#nks-open .b3 .hf.r .cov{right:-2%!important;left:0!important}',
    '#nks-open .b3 .pg{background:#e9ecf1}#nks-open .b3 .p2{transform:translateZ(2px);background:#f1f3f7}#nks-open .b3 .p1{transform:translateZ(4px)}',
    '#nks-open .b3 .hf.l .p1{background:linear-gradient(to left,#b9c0cc 0%,#e6e9ef 9%,#fbfcfd 30%,#fff 70%,#eef1f5 100%)}',
    '#nks-open .b3 .hf.r .p1{background:linear-gradient(to right,#b9c0cc 0%,#e6e9ef 9%,#fbfcfd 30%,#fff 70%,#eef1f5 100%)}',
    '#nks-open .b3 .hf.l span{border-radius:4px 0 0 4px}#nks-open .b3 .hf.r span{border-radius:0 4px 4px 0}',
    '#nks-open .b3 .ln{transform:translateZ(4.5px);background:repeating-linear-gradient(transparent 0 9%,rgba(120,135,160,.18) 9% 10%);top:18%!important;bottom:18%!important;left:14%!important;right:14%!important}',
    '@keyframes nks-wl{0%,100%{transform:rotateY(10deg)}50%{transform:rotateY(42deg)}}',
    '@keyframes nks-wr{0%,100%{transform:rotateY(-10deg)}50%{transform:rotateY(-42deg)}}',
    '@keyframes nks-lift{0%,100%{translate:0 2px}50%{translate:0 -6px}}',
    '@keyframes nks-shb{0%,100%{transform:scale(1);opacity:.9}50%{transform:scale(.85);opacity:.6}}'
  ].join('');

  var html = '<canvas></canvas><div class="flock"></div><div class="center"><div class="mark">' +
    (full ? '<svg class="ring" viewBox="-60 -60 320 320" aria-hidden="true">' +
      '<ellipse id="no-ring" cx="100" cy="100" rx="148" ry="58" fill="none" stroke="rgba(255,170,90,.55)" stroke-width="1.6" transform="rotate(-18 100 100)" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>' +
      '<path id="no-path" d="M248 100 A148 58 0 1 1 248 99.9" fill="none" transform="rotate(-18 100 100)"/>' +
      '<circle id="no-sat" r="6" fill="#ffd28a" opacity="0"><animateMotion id="no-mo" dur="1.6s" begin="indefinite" fill="freeze"><mpath href="#no-path"/></animateMotion></circle></svg>' +
    '<svg class="make" viewBox="0 0 200 200" aria-hidden="true"><defs>' +
      '<linearGradient id="no-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc14a"/><stop offset=".55" stop-color="#ff8a1f"/><stop offset="1" stop-color="#f4511e"/></linearGradient>' +
      '<filter id="no-sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#7a2a00" flood-opacity=".35"/></filter></defs>' +
      '<rect id="no-tile" x="0" y="0" width="200" height="200" rx="100" fill="url(#no-bg)" transform="translate(100 100) scale(0) translate(-100 -100)"/>' +
      '<g id="no-card" opacity="0" filter="url(#no-sh)"><g transform="rotate(-6 100 140)">' +
        '<rect x="38" y="114" width="124" height="58" rx="9" fill="#f1ece6"/><rect x="34" y="108" width="132" height="58" rx="9" fill="#fff"/>' +
        '<path id="no-n" opacity="0" d="M54 150 V122 L76 150 V122" fill="none" stroke="#e53935" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>' +
        '<path id="no-e" opacity="0" d="M108 122 H90 V150 H108 M90 136 H104" fill="none" stroke="#2e9e3e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>' +
        '<path id="no-o" opacity="0" d="M132 122 a12 14 0 1 0 .01 0" fill="none" stroke="#1e6fe0" stroke-width="9" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></g></g>' +
      '<g id="no-pen" opacity="0"><g transform="rotate(35)"><rect x="-5" y="-62" width="10" height="16" rx="3" fill="#ff7a1a"/><rect x="-5" y="-46" width="10" height="16" fill="#2e9e3e"/>' +
        '<rect x="-5" y="-30" width="10" height="18" fill="#1e6fe0"/><path d="M-5 -12 L5 -12 L0 0 Z" fill="#7b3fe4"/></g></g></svg>' : '') +
    '<img class="real" alt="" src="' + LOGO + '"></div>' +
    (full ? '<div class="name"></div><div class="line">Student <b>success</b> is our passion</div>' : '') + '</div>';

  var root, anims = [], timers = [], raf = 0, done = false, snd = null;
  function $(id) { return document.getElementById(id); }
  function A(el, kf, o) { if (!el) return null; var opt = { fill: 'forwards', easing: 'cubic-bezier(.2,.8,.2,1)' }; for (var k in o) opt[k] = o[k]; var a = el.animate(kf, opt); anims.push(a); return a; }

  /* ── sound: made here, rendered once into a WAV, played through <audio> ── */
  function makeSound() {
    var C = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!C) return Promise.resolve(null);
    var ac = new C(2, 44100 * 6, 44100), comp = ac.createDynamicsCompressor(), master = ac.createGain();
    comp.connect(ac.destination); master.gain.value = 2.2; master.connect(comp);
    function out() { var g = ac.createGain(); g.gain.value = 0; g.connect(master); return g; }
    function noise(sec) { var b = ac.createBuffer(1, Math.ceil(ac.sampleRate * sec), ac.sampleRate), d = b.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; var n = ac.createBufferSource(); n.buffer = b; return n; }
    function osc(type, hz) { var o = ac.createOscillator(); o.type = type; o.frequency.value = hz; return o; }
    function note(t, hz, len, v) { [1, 2.76].forEach(function (m, i) { var o = osc('sine', hz * m), g = out(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(i ? v * .25 : v, t + .008);
      g.gain.exponentialRampToValueAtTime(.001, t + (i ? len * .3 : len)); o.connect(g); o.start(t); o.stop(t + len + .05); }); }
    var t0 = .05, s = function (ms) { return t0 + ms / 1000; }, t, n, f, g, o, og, p;
    // swell
    t = s(250); n = noise(1.2); f = ac.createBiquadFilter(); g = out(); f.type = 'bandpass'; f.Q.value = 1.4;
    f.frequency.setValueAtTime(180, t); f.frequency.exponentialRampToValueAtTime(2400, t + 1); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .6); g.gain.linearRampToValueAtTime(0, t + 1.1);
    n.connect(f).connect(g); n.start(t); n.stop(t + 1.2);
    o = osc('sine', 110); og = out(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(220, t + 1);
    og.gain.setValueAtTime(0, t); og.gain.linearRampToValueAtTime(.12, t + .5); og.gain.exponentialRampToValueAtTime(.001, t + 1.2); o.connect(og); o.start(t); o.stop(t + 1.25);
    // the card's tap
    t = s(1080); o = osc('sine', 190); g = out(); o.frequency.setValueAtTime(190, t); o.frequency.exponentialRampToValueAtTime(70, t + .16);
    g.gain.setValueAtTime(.35, t); g.gain.exponentialRampToValueAtTime(.001, t + .2); o.connect(g); o.start(t); o.stop(t + .22);
    // the pen
    t = s(1400); n = noise(1.5); f = ac.createBiquadFilter(); g = out(); f.type = 'bandpass'; f.frequency.value = 3800; f.Q.value = 2.5;
    for (var k = 0; k < 1.5; k += .07) g.gain.setValueAtTime(.018 + Math.random() * .03, t + k); g.gain.setValueAtTime(0, t + 1.5);
    n.connect(f).connect(g); n.start(t); n.stop(t + 1.5);
    // N, E, O — सा ग प
    note(s(1820), 523.3, .9, .22); note(s(2310), 659.3, .9, .22); note(s(2890), 784, .9, .22);
    // shimmer
    [1568, 2093, 2637, 3136].forEach(function (hz, i) { note(s(3050) + i * .06, hz, .7, .05); });
    // the orbit's whoosh
    t = s(3250); n = noise(1.4); f = ac.createBiquadFilter(); g = out(); f.type = 'bandpass'; f.Q.value = 3;
    f.frequency.setValueAtTime(600, t); f.frequency.linearRampToValueAtTime(1800, t + .7); f.frequency.linearRampToValueAtTime(700, t + 1.4);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.07, t + .6); g.gain.linearRampToValueAtTime(0, t + 1.4);
    if (ac.createStereoPanner) { p = ac.createStereoPanner(); p.pan.setValueAtTime(-.8, t); p.pan.linearRampToValueAtTime(.8, t + 1.4); n.connect(f).connect(p).connect(g); } else n.connect(f).connect(g);
    n.start(t); n.stop(t + 1.4);
    // the name's chord
    t = s(3500); [261.6, 329.6, 392, 523.3].forEach(function (hz, i) { var o2 = osc('triangle', hz), g2 = out(); g2.gain.setValueAtTime(0, t + i * .03);
      g2.gain.linearRampToValueAtTime(.07, t + i * .03 + .08); g2.gain.exponentialRampToValueAtTime(.001, t + 2.4); o2.connect(g2); o2.start(t); o2.stop(t + 2.5); });
    return ac.startRendering().then(function (b) { return URL.createObjectURL(wav(b)); });
  }
  function wav(b) { var n = b.length, ch = b.numberOfChannels, dv = new DataView(new ArrayBuffer(44 + n * ch * 2)), o = 0, i, c, v, d = [];
    function w(s) { for (var j = 0; j < s.length; j++) dv.setUint8(o++, s.charCodeAt(j)); } function u32(x) { dv.setUint32(o, x, true); o += 4; } function u16(x) { dv.setUint16(o, x, true); o += 2; }
    w('RIFF'); u32(36 + n * ch * 2); w('WAVE'); w('fmt '); u32(16); u16(1); u16(ch); u32(b.sampleRate); u32(b.sampleRate * ch * 2); u16(ch * 2); u16(16); w('data'); u32(n * ch * 2);
    for (c = 0; c < ch; c++) d.push(b.getChannelData(c));
    for (i = 0; i < n; i++) for (c = 0; c < ch; c++) { v = Math.max(-1, Math.min(1, d[c][i])); dv.setInt16(o, v < 0 ? v * 0x8000 : v * 0x7fff, true); o += 2; }
    return new Blob([dv], { type: 'audio/wav' }); }

  function sky(cv) { var cx = cv.getContext('2d'), st = []; for (var i = 0; i < 70; i++) st.push({ x: Math.random(), y: Math.random(), r: Math.random() * 1.2 + .3, p: Math.random() * 6.28 });
    function draw(t) { var dpr = window.devicePixelRatio || 1; if (cv.width !== Math.round(cv.clientWidth * dpr)) { cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr; }
      cx.clearRect(0, 0, cv.width, cv.height); st.forEach(function (s) { cx.globalAlpha = .25 + .35 * Math.pow(Math.sin(t / 900 + s.p), 2); cx.fillStyle = '#cfe0ff';
        cx.beginPath(); cx.arc(s.x * cv.width, s.y * cv.height, s.r * dpr, 0, 6.28); cx.fill(); }); raf = requestAnimationFrame(draw); }
    raf = requestAnimationFrame(draw); }

  // four books from the bottom middle, away at 45°, two on each side
  function flock(box) { var W = box.clientWidth, H = box.clientHeight;
    [{ dir: -1, w: .30, c: '#1e3a8a', f: 1.9, d: 200 }, { dir: 1, w: .30, c: '#c2410c', f: 2.0, d: 500 }, { dir: -1, w: .24, c: '#2e7d32', f: 1.8, d: 1700 }, { dir: 1, w: .24, c: '#7b3fe4', f: 1.9, d: 2000 }].forEach(function (b) {
      var el = document.createElement('div'), w = Math.min(W, 520) * b.w, h = w * .62, half = function (s) { return '<div class="hf ' + s + '"><span class="cov"></span><span class="pg"></span><span class="pg p2"></span><span class="pg p1"></span><span class="ln"></span></div>'; };
      el.className = 'b3'; el.style.setProperty('--w', w + 'px'); el.style.setProperty('--rz', (b.dir * -12) + 'deg'); el.style.setProperty('--c', b.c); el.style.setProperty('--f', b.f + 's');
      el.innerHTML = '<div class="sh"></div><div class="tilt">' + half('l') + half('r') + '</div>'; box.appendChild(el);
      var x0 = W / 2, y0 = H + h * .2, dist = W * .5 + w, kf = [];
      for (var k = 0; k <= 10; k++) { var p = k / 10, e = 1 - Math.pow(1 - p, 1.6), cx = x0 + b.dir * dist * e, cy = y0 - dist * e;
        kf.push({ offset: p, opacity: p < .12 ? p / .12 : p > .88 ? (1 - p) / .12 : 1, transform: 'translate(' + (cx - w / 2) + 'px,' + (cy - h / 2) + 'px) scale(' + (.55 + .45 * Math.min(1, p * 2.2)) + ')' }); }
      A(el, kf, { duration: 5200, delay: b.d, fill: 'both', easing: 'linear' });
    }); }

  function playFull() {
    var B = 'cubic-bezier(.3,1.5,.5,1)', pen = $('no-pen');
    A($('no-tile'), [{ transform: 'translate(100px,100px) scale(0) translate(-100px,-100px)', rx: 100 }, { transform: 'translate(100px,100px) scale(.18) translate(-100px,-100px)', rx: 100, offset: .35 },
      { transform: 'translate(100px,100px) scale(1) translate(-100px,-100px)', rx: 46 }], { duration: 1000, delay: 250, easing: B });
    A($('no-card'), [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }], { duration: 520, delay: 1000, easing: B });
    var rot = function (q) { var a = -6 * Math.PI / 180, ox = 100, oy = 140; return [ox + (q[0] - ox) * Math.cos(a) - (q[1] - oy) * Math.sin(a), oy + (q[0] - ox) * Math.sin(a) + (q[1] - oy) * Math.cos(a)]; };
    var path = [[54, 150], [54, 122], [76, 150], [76, 122], [108, 122], [90, 122], [90, 150], [108, 150], [104, 136], [132, 122], [120, 136], [132, 150], [144, 136], [132, 122]].map(rot);
    A(pen, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 1350 });
    A(pen, path.map(function (q, i) { return { transform: 'translate(' + q[0] + 'px,' + q[1] + 'px)', offset: i / (path.length - 1) }; }), { duration: 1500, delay: 1400, easing: 'linear' });
    [['no-n', 420, 1400], ['no-e', 480, 1830], ['no-o', 560, 2330]].forEach(function (x) { A($(x[0]), [{ strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }], { duration: x[1], delay: x[2], easing: 'linear' }); });
    [['no-n', 1820], ['no-e', 2310], ['no-o', 2890]].forEach(function (x) { A($(x[0]), [{ transform: 'scale(1)' }, { transform: 'scale(1.14)' }, { transform: 'scale(1)' }], { duration: 300, delay: x[1], fill: 'none' }); });
    A(pen, [{ opacity: 1 }, { opacity: 0 }], { duration: 250, delay: 2950 });
    A(root.querySelector('img.real'), [{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 600, delay: 3050 });
    A(root.querySelector('svg.make'), [{ opacity: 1 }, { opacity: 0 }], { duration: 400, delay: 3500 });
    A($('no-ring'), [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1100, delay: 3250, easing: 'ease-in-out' });
    timers.push(setTimeout(function () { var s = $('no-sat'); if (!s) return; s.setAttribute('opacity', '1'); try { $('no-mo').beginElement(); } catch (e) {} }, 3300));
    var nm = root.querySelector('.name');
    nm.innerHTML = 'NKs EduOrbit'.split('').map(function (c, i) { return '<span class="' + (i >= 4 && i <= 6 ? 'o' : '') + '">' + (c === ' ' ? '&nbsp;' : c) + '</span>'; }).join('');
    [].forEach.call(nm.children, function (sp, i) { A(sp, [{ opacity: 0, transform: 'translateY(22px)', filter: 'blur(6px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 600, delay: 3500 + i * 55 }); });
    A(root.querySelector('.line'), [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 4300 });
    flock(root.querySelector('.flock'));
    timers.push(setTimeout(finish, 5600));
  }
  function playShort() {
    A(root.querySelector('img.real'), [{ opacity: 0, transform: 'scale(.82)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 450, easing: 'cubic-bezier(.3,1.5,.5,1)' });
    timers.push(setTimeout(finish, 1000));
  }

  function finish() {
    if (done) return; done = true;
    try { if (snd && full) { /* let the chord ring out */ } } catch (e) {}
    var img = root.querySelector('img.real'), to = null;
    var login = document.querySelector('#onboarding-screen:not(.hidden) .admit-logo');
    if (login) { var r = login.getBoundingClientRect(); if (r.width) to = r; }
    if (to && img && parseFloat(getComputedStyle(img).opacity) > .5) {
      var from = img.getBoundingClientRect(), f = document.createElement('img');
      f.src = img.src; f.className = 'nks-fly'; f.style.left = from.left + 'px'; f.style.top = from.top + 'px'; f.style.width = from.width + 'px'; f.style.height = from.height + 'px';
      document.body.appendChild(f);
      f.animate([{ transform: 'none' }, { transform: 'translate(' + (to.left - from.left) + 'px,' + (to.top - from.top) + 'px) scale(' + (to.width / from.width) + ')' }],
        { duration: 750, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'forwards' }).onfinish = function () { setTimeout(function () { f.remove(); }, 120); };
    }
    root.classList.add('out');
    setTimeout(function () { cancelAnimationFrame(raf); root.remove(); }, 650);
  }

  function start() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var old = document.getElementById('app-splash'); if (old) old.style.display = 'none';   // the opening replaces the old splash
    root = document.createElement('div'); root.id = 'nks-open'; root.setAttribute('aria-hidden', 'true'); root.innerHTML = html;
    document.body.appendChild(root);
    sky(root.querySelector('canvas'));
    root.addEventListener('click', function () { anims.forEach(function (a) { try { a.finish(); } catch (e) {} }); try { if (snd) snd.pause(); } catch (e) {} finish(); });
    if (full) {
      // the sound takes ~0.1 s to make; the picture waits for it (at most 0.4 s) so both stay together
      var go = false, begin = function () { if (go) return; go = true; playFull(); try { if (snd) snd.play().catch(function () {}); } catch (e) {} };
      makeSound().then(function (u) { if (u) { snd = new Audio(u); snd.volume = 1; } begin(); }).catch(begin);
      setTimeout(begin, 400);
    } else playShort();
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
