// Εισαγωγικό βίντεο (2,5") σε όλη την οθόνη. Στο τέλος σβήνουν τα γράμματα, το λογότυπο πηγαίνει στην κεφαλίδα (πάνω αριστερά)
// και μόνο τότε εμφανίζεται το υπόλοιπο site. Το τέλος κρατά ~1".
(function () {
  var me = document.currentScript, base = me.getAttribute('data-base') || '';
  var skipTxt = me.getAttribute('data-skip') || 'Παράλειψη';
  var seen = null; try { seen = sessionStorage.getItem('introSeen'); } catch (e) {}
  if (seen || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var root = document.documentElement;
  root.classList.add('intro-on');
  var land = innerWidth > innerHeight;
  // θέση του λογότυπου μέσα στο καρέ του βίντεο (κλάσματα πλάτους/ύψους)
  var V = land ? { w: 1920, h: 1080, r: [0.41927, 0.35185, 0.16146, 0.29537] }
               : { w: 1080, h: 1920, r: [0.31481, 0.39271, 0.37037, 0.21458] };
  var st = document.createElement('style');
  st.textContent =
    '#intro{position:fixed;inset:0;z-index:10000;background:#F7F0E8;transition:opacity .25s ease}' +
    '#intro video{transition:opacity .25s ease}#intro.clear video,#intro.clear #intro-skip{opacity:0}' +
    '#intro.out{opacity:0;pointer-events:none}' +
    '#intro video{width:100%;height:100%;object-fit:cover;display:block}' +
    '#intro-skip{position:absolute;right:20px;bottom:20px;font:500 14px "Noto Sans",system-ui,sans-serif;color:#5A5049;background:rgba(255,255,255,.65);border:1px solid #D9CDBE;border-radius:999px;padding:8px 16px;cursor:pointer}' +
    'html.intro-on{overflow:hidden}' +
    'html.intro-on .photo:before,html.intro-on .photo:after{opacity:0!important;animation-play-state:paused!important}' +
    '.photo:before,.photo:after{transition:opacity 1.2s ease}' +
    'html.intro-on .hero-logo{visibility:hidden;animation:none!important}' +
    '#intro-fly{position:fixed;z-index:10001;pointer-events:none;transform-origin:0 0}' +
    '#intro-fly img{position:absolute;inset:0;width:100%;height:100%}';
  document.head.appendChild(st);
  var o = document.createElement('div'); o.id = 'intro'; o.setAttribute('aria-hidden', 'true');
  var v = document.createElement('video'); v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto';
  var p = base + 'intro-' + (land ? '16x9' : '9x16');
  v.innerHTML = '<source src="' + p + '.webm?v=20261206f" type="video/webm"><source src="' + p + '.mp4?v=20261206f" type="video/mp4">';
  var b = document.createElement('button'); b.type = 'button'; b.id = 'intro-skip'; b.textContent = skipTxt;
  o.appendChild(v); o.appendChild(b); document.body.insertBefore(o, document.body.firstChild);

  var finished = false;
  function release() {
    root.classList.remove('intro-on');
    try { sessionStorage.setItem('introSeen', '1'); } catch (e) {}
    setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); }, 400);
  }
  function logoRectInVideo() {
    var s = Math.max(innerWidth / V.w, innerHeight / V.h);
    var ox = (innerWidth - V.w * s) / 2, oy = (innerHeight - V.h * s) / 2;
    return { x: ox + V.r[0] * V.w * s, y: oy + V.r[1] * V.h * s, w: V.r[2] * V.w * s, h: V.r[3] * V.h * s };
  }
  function finish(withFly) {
    if (finished) return; finished = true;
    var hl = document.querySelector('.brand .logo');
    if (!withFly || !hl || !Element.prototype.animate) { o.classList.add('out'); release(); return; }
    var t = hl.getBoundingClientRect();
    var s = logoRectInVideo();
    var fly = document.createElement('div'); fly.id = 'intro-fly';
    fly.style.left = s.x + 'px'; fly.style.top = s.y + 'px'; fly.style.width = s.w + 'px'; fly.style.height = s.h + 'px';
    var g = new Image(); g.src = base + 'logo-green.svg'; var k = new Image(); k.src = base + 'logo-black.svg'; k.style.opacity = 0;
    fly.appendChild(g); fly.appendChild(k); document.body.appendChild(fly);
    // 1) σβήνουν τα γράμματα του βίντεο (μένει μόνο το λογότυπο σε σκέτο φόντο): 0–0,25"
    o.classList.add('clear');
    // 2) το λογότυπο πηγαίνει πάνω αριστερά στην κεφαλίδα: 0,2–0,8"
    var dx = t.left - s.x, dy = t.top - s.y, sx = t.width / s.w, sy = t.height / s.h;
    var D = 600, W = 200, ease = 'cubic-bezier(.45,0,.2,1)';
    var a = fly.animate([
      { transform: 'translate(0,0) scale(1)' },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')' }
    ], { duration: D, delay: W, easing: ease, fill: 'both' });
    k.animate([{ opacity: 0 }, { opacity: 1 }], { duration: D * 0.6, delay: W + D * 0.4, fill: 'both' });
    // 3) μόλις φτάσει, εμφανίζεται όλο το site: 0,8–1,05"
    a.onfinish = function () {
      o.classList.add('out'); release();
      setTimeout(function () { fly.parentNode && fly.parentNode.removeChild(fly); }, 260);
    };
  }
  v.addEventListener('ended', function () { finish(true); });
  v.addEventListener('error', function () { finish(false); }, true);
  b.addEventListener('click', function () { finish(true); });
  setTimeout(function () { finish(false); }, 8000);
  var pr = v.play(); if (pr && pr.catch) pr.catch(function () { finish(false); });
})();
