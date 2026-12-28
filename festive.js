/* ==========================================================
   MAPAMBO YA SIKUKUU — meridianbettips.com
   Yanajiwasha na kujizima yenyewe kwa saa za Tanzania (EAT):
   • Krismasi:   1 Des 2026 00:00 → 27 Des 2026 00:00
   • Mwaka Mpya: 27 Des 2026 00:00 → 4 Jan 2027 00:00
   Baada ya 4 Jan 2027 hakuna kinachoonekana.
   (Kwa majaribio tu: ongeza ?festive=xmas, ?festive=newyear au ?festive=fireworks kwenye URL)
   • Kuanzia 1 Jan 2027 00:00 EAT: ujumbe wa Heri ya Mwaka Mpya + fataki
     (sekunde 30 mfululizo, kisha mara moja moja kwa sekunde 3-4 kila baada ya sek 20-40)
   ========================================================== */
(function () {
  var XMAS_START = Date.UTC(2026, 10, 30, 21, 0, 0); // 1 Des 2026 00:00 EAT
  var NY_START   = Date.UTC(2026, 11, 26, 21, 0, 0); // 27 Des 2026 00:00 EAT
  var NY_MIDNIGHT= Date.UTC(2026, 11, 31, 21, 0, 0); // 1 Jan 2027 00:00 EAT
  var NY_END     = Date.UTC(2027, 0, 3, 21, 0, 0);   // 4 Jan 2027 00:00 EAT
  var SIGNUP = 'https://a.meridianbet.co.tz/c/MwDx0D';

  var offset = 0; // kwa majaribio ya ?festive=fireworks tu
  function nowMs() { return Date.now() + offset; }
  var now = Date.now();
  var mode = null;
  try {
    var q = new URLSearchParams(location.search).get('festive');
    if (q === 'xmas' || q === 'newyear') mode = q;
    if (q === 'fireworks') { mode = 'newyear'; offset = Math.max(0, NY_MIDNIGHT - now + 1000); }
  } catch (e) {}
  if (!mode) {
    if (now >= XMAS_START && now < NY_START) mode = 'xmas';
    else if (now >= NY_START && now < NY_END) mode = 'newyear';
  }
  if (!mode) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = '' +
    '.fx-banner{position:relative;z-index:60;overflow:hidden;font-family:Montserrat,Roboto,sans-serif;color:#fff;text-align:center;padding:9px 44px 13px;font-size:14px;line-height:1.35}' +
    '.fx-banner b{font-family:Oswald,Impact,sans-serif;font-weight:600;letter-spacing:.03em}' +
    '.fx-banner .fx-code{display:inline-block;background:#f5c518;color:#111;font-weight:700;border-radius:6px;padding:1px 7px;margin:0 2px}' +
    '.fx-banner .fx-cta{display:inline-block;margin-left:8px;background:#fff;color:#b40000;font-weight:700;border-radius:999px;padding:3px 12px;font-size:12px;text-decoration:none;white-space:nowrap}' +
    '.fx-banner .fx-cta:hover{background:#f5c518;color:#111}' +
    '.fx-close{position:absolute;right:10px;top:50%;transform:translateY(-50%);background:rgba(0,0,0,.25);border:0;color:#fff;width:26px;height:26px;border-radius:50%;cursor:pointer;font-size:16px;line-height:26px}' +
    '.fx-xmas{background:linear-gradient(90deg,#0b5d1e,#b40000 50%,#0b5d1e)}' +
    '.fx-ny{background:linear-gradient(90deg,#0a0a1f,#2a1a5e 50%,#0a0a1f)}' +
    '.fx-ny .fx-cta{color:#2a1a5e}' +
    '.fx-lights{position:absolute;left:0;right:0;bottom:0;height:8px;display:flex;justify-content:space-around;pointer-events:none}' +
    '.fx-lights i{width:7px;height:7px;border-radius:50%;animation:fxBlink 1.4s infinite alternate}' +
    '.fx-lights i:nth-child(4n+1){background:#f5c518;box-shadow:0 0 6px #f5c518}' +
    '.fx-lights i:nth-child(4n+2){background:#ff3b3b;box-shadow:0 0 6px #ff3b3b;animation-delay:.35s}' +
    '.fx-lights i:nth-child(4n+3){background:#2ee86b;box-shadow:0 0 6px #2ee86b;animation-delay:.7s}' +
    '.fx-lights i:nth-child(4n){background:#38bdf8;box-shadow:0 0 6px #38bdf8;animation-delay:1.05s}' +
    '@keyframes fxBlink{from{opacity:.25}to{opacity:1}}' +
    '.fx-count{font-family:Oswald,Impact,sans-serif;color:#f5c518;font-weight:600;letter-spacing:.04em;white-space:nowrap}' +
    '.fx-layer{position:fixed;inset:0;pointer-events:none;z-index:9998;overflow:hidden}' +
    '.fx-p{position:absolute;top:-30px;will-change:transform;animation-name:fxFall;animation-timing-function:linear;animation-iteration-count:infinite}' +
    '.fx-snow{color:#fff;text-shadow:0 0 4px rgba(255,255,255,.7);opacity:.85}' +
    '.fx-conf{width:7px;height:11px;border-radius:2px;opacity:.9}' +
    '@keyframes fxFall{0%{transform:translate3d(0,-30px,0) rotate(0deg)}100%{transform:translate3d(var(--dx,30px),105vh,0) rotate(var(--rot,360deg))}}' +
    '.fx-hat{position:relative}.fx-hat::before{content:"\\1F385";position:absolute;left:-10px;top:-13px;font-size:18px;transform:rotate(-20deg)}' +
    '@media (max-width:640px){.fx-banner{font-size:12.5px;padding:8px 38px 12px}.fx-banner .fx-cta{margin:5px 0 0;display:inline-block}}';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  function lights() {
    var h = '<div class="fx-lights" aria-hidden="true">';
    for (var i = 0; i < 28; i++) h += '<i></i>';
    return h + '</div>';
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  ready(function () {
    var closed = false;
    try { closed = sessionStorage.getItem('fx-closed-' + mode) === '1'; } catch (e) {}

    if (!closed) {
      var b = document.createElement('div');
      b.className = 'fx-banner ' + (mode === 'xmas' ? 'fx-xmas' : 'fx-ny');
      b.setAttribute('role', 'region');
      b.setAttribute('aria-label', 'Salamu za sikukuu');
      var cta = '<a class="fx-cta" href="' + SIGNUP + '" target="_blank" rel="noopener">Jisajili Sasa</a>';
      if (mode === 'xmas') {
        b.innerHTML = '\uD83C\uDF84 <b>KRISMASI NJEMA!</b> Sherehekea sikukuu na MeridianBet \u2014 jisajili kwa Promo Code <span class="fx-code">1029</span> \uD83C\uDF81 ' + cta + lights();
      } else {
        b.innerHTML = '<span id="fx-ny-text"></span> ' + cta;
      }
      var close = document.createElement('button');
      close.className = 'fx-close';
      close.setAttribute('aria-label', 'Funga');
      close.textContent = '\u00D7';
      close.onclick = function () {
        b.remove();
        try { sessionStorage.setItem('fx-closed-' + mode, '1'); } catch (e) {}
      };
      b.appendChild(close);
      document.body.insertBefore(b, document.body.firstChild);

      if (mode === 'newyear') {
        var t = document.getElementById('fx-ny-text');
        var tick = function () {
          var left = NY_MIDNIGHT - nowMs();
          if (left > 0) {
            var s = Math.floor(left / 1000), d = Math.floor(s / 86400), hh = Math.floor(s % 86400 / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60;
            t.innerHTML = '\uD83C\uDF86 <b>MWAKA MPYA 2027 UNAKUJA!</b> Zimebaki <span class="fx-count">' + d + 'd ' + pad(hh) + ':' + pad(mm) + ':' + pad(ss) + '</span> \u2014 Promo Code <span class="fx-code">1029</span>';
          } else {
            t.innerHTML = '\uD83C\uDF86 <b>HERI YA MWAKA MPYA 2027!</b> \uD83C\uDF89 Asante kwa kuwa nasi 2026 \u2014 anza mwaka kwa ushindi na Promo Code <span class="fx-code">1029</span> \uD83E\uDD42';
          }
        };
        tick();
        setInterval(tick, 1000);
      }
    }

    // Kofia ya Santa juu ya logo ya header (Krismasi tu)
    if (mode === 'xmas') {
      var logo = document.querySelector('header a span');
      if (logo) logo.classList.add('fx-hat');
    }

    if (reduce) return;

    // Theluji (Krismasi) au confetti (Mwaka Mpya)
    var layer = document.createElement('div');
    layer.className = 'fx-layer';
    layer.setAttribute('aria-hidden', 'true');
    var count = window.innerWidth < 640 ? 18 : 32;
    var colors = ['#f5c518', '#E50914', '#38bdf8', '#2ee86b', '#ffffff', '#c084fc'];
    for (var i = 0; i < count; i++) {
      var p = document.createElement('span');
      p.className = 'fx-p ' + (mode === 'xmas' ? 'fx-snow' : 'fx-conf');
      if (mode === 'xmas') {
        p.textContent = '\u2744';
        p.style.fontSize = (8 + Math.random() * 12).toFixed(0) + 'px';
      } else {
        p.style.background = colors[i % colors.length];
      }
      p.style.left = (Math.random() * 100).toFixed(2) + 'vw';
      p.style.animationDuration = (mode === 'xmas' ? 9 + Math.random() * 9 : 6 + Math.random() * 6).toFixed(1) + 's';
      p.style.animationDelay = (-Math.random() * 15).toFixed(1) + 's';
      p.style.setProperty('--dx', ((Math.random() - 0.5) * 120).toFixed(0) + 'px');
      p.style.setProperty('--rot', ((Math.random() - 0.5) * 900).toFixed(0) + 'deg');
      layer.appendChild(p);
    }
    document.body.appendChild(layer);

    // FATAKI — zinaanza zenyewe saa 6 usiku 1 Jan 2027 (EAT) hadi mapambo yaishe
    if (mode === 'newyear') {
      var fwStarted = false;
      var startFireworks = function () {
        if (fwStarted) return; fwStarted = true;
        var cv = document.createElement('canvas');
        cv.className = 'fx-layer'; cv.style.opacity = '0.85';
        cv.setAttribute('aria-hidden', 'true');
        document.body.appendChild(cv);
        var ctx = cv.getContext('2d');
        var W, H, dpr = Math.min(window.devicePixelRatio || 1, 2);
        function size() { W = window.innerWidth; H = window.innerHeight; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
        size(); window.addEventListener('resize', size);
        var hues = [45, 0, 200, 140, 280, 20];
        var rockets = [], sparks = [];
        var mobile = W < 640, maxSparks = mobile ? 260 : 520;
        var startT = performance.now(), last = startT, nextLaunch = 0, showStart = 0, showEnd = 0, nextShow = 0;
        function launch() {
          rockets.push({ x: W * (0.15 + Math.random() * 0.7), y: H, vx: (Math.random() - 0.5) * 1.2,
            vy: -(H * 0.011 + Math.random() * H * 0.004), ty: H * (0.12 + Math.random() * 0.3), h: hues[(Math.random() * hues.length) | 0] });
        }
        function burst(r) {
          var n = mobile ? 40 : 70;
          for (var i = 0; i < n && sparks.length < maxSparks; i++) {
            var a = Math.PI * 2 * i / n, sp = 1.5 + Math.random() * 3.2;
            sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, h: r.h + (Math.random() * 30 - 15) });
          }
        }
        function frame(t) {
          var dt = Math.min((t - last) / 16.7, 3); last = t;
          if (!document.hidden) {
            // Sekunde 30 za kwanza: fataki mfululizo.
            // Baada ya hapo: mara moja moja, kipindi kifupi cha sekunde 3-4.
            var active = (t - startT < 30000) || (t >= showStart && t < showEnd);
            if (!active && t >= showEnd && t - startT >= 30000 && nextShow === 0) {
              nextShow = t + 20000 + Math.random() * 20000;
            }
            if (nextShow && t >= nextShow) {
              showStart = t; showEnd = t + 3000 + Math.random() * 1000; nextShow = 0; active = true;
            }
            if (active && t > nextLaunch) { launch(); if (Math.random() < 0.4) launch(); nextLaunch = t + 300 + Math.random() * 350; }
          }
          ctx.globalCompositeOperation = 'destination-out';
          ctx.fillStyle = 'rgba(0,0,0,' + (0.22 * dt) + ')';
          ctx.fillRect(0, 0, W, H);
          ctx.globalCompositeOperation = 'lighter';
          for (var i = rockets.length - 1; i >= 0; i--) {
            var r = rockets[i];
            r.x += r.vx * dt; r.y += r.vy * dt; r.vy += 0.06 * dt;
            ctx.fillStyle = 'hsl(' + r.h + ',100%,75%)';
            ctx.fillRect(r.x - 1.5, r.y - 1.5, 3, 3);
            if (r.y <= r.ty || r.vy >= 0) { burst(r); rockets.splice(i, 1); }
          }
          for (var j = sparks.length - 1; j >= 0; j--) {
            var p = sparks[j];
            p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 0.045 * dt; p.vx *= Math.pow(0.985, dt); p.vy *= Math.pow(0.985, dt);
            p.life -= 0.012 * dt;
            if (p.life <= 0) { sparks.splice(j, 1); continue; }
            ctx.globalAlpha = p.life;
            ctx.fillStyle = 'hsl(' + p.h + ',100%,' + (55 + p.life * 25) + '%)';
            ctx.beginPath(); ctx.arc(p.x, p.y, 1.6 + p.life, 0, 6.283); ctx.fill();
          }
          ctx.globalAlpha = 1;
          requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
      };
      if (nowMs() >= NY_MIDNIGHT) startFireworks();
      else {
        var fwWait = setInterval(function () {
          if (nowMs() >= NY_MIDNIGHT) { clearInterval(fwWait); startFireworks(); }
        }, 1000);
      }
    }
  });
})();
