// Εισαγωγικό βίντεο (2,5") σε όλη την οθόνη. Στο τέλος το λογότυπο πηγαίνει απευθείας στη θέση του στο site.
(function () {
  var me = document.currentScript, base = me.getAttribute('data-base') || '';
  var skipTxt = me.getAttribute('data-skip') || 'Παράλειψη';
  var seen = null; try { seen = sessionStorage.getItem('introSeen'); } catch (e) {}
  if (seen || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var root = document.documentElement;
  root.classList.add('intro-on');
  var land = innerWidth > innerHeight;
  // θέση του λογότυπου μέσα στο καρέ του βίντεο (κλάσματα πλάτους/ύψους)
  var V = land ? { w: 1920, h: 1080, r: [0.41927, 0.23426, 0.16146, 0.29537] }
               : { w: 1080, h: 1920, r: [0.31481, 0.30729, 0.37037, 0.21458] };
  var st = document.createElement('style');
  st.textContent =
    '#intro{position:fixed;inset:0;z-index:10000;background:#F7F0E8;transition:opacity .7s ease}' +
    '#intro.out{opacity:0;pointer-events:none}' +
    '#intro video{width:100%;height:100%;object-fit:cover;display:block}' +
    '#intro-skip{position:absolute;right:20px;bottom:20px;font:500 14px "Noto Sans",system-ui,sans-serif;color:#5A5049;background:rgba(255,255,255,.65);border:1px solid #D9CDBE;border-radius:999px;padding:8px 16px;cursor:pointer}' +
    'html.intro-on{overflow:hidden}' +
    'html.intro-on .photo:before,html.intro-on .photo:after{opacity:0!important;animation-play-state:paused!important}' +
    '.photo:before,.photo:after{transition:opacity 1.2s ease}' +
    'html.intro-on .hero-logo{visibility:hidden;animation:none!important}' +
    '#intro-fly{position:fixed;z-index:10001;pointer-events:none;transform-origin:0 0}' +
    '#intro-fly img{position:absolute;inset:0;width:100%;height:100%}' +
    '#intro-fly img+img{filter:drop-shadow(12px 8px 9px rgba(43,38,34,.32))}';
  document.head.appendChild(st);
  var o = document.createElement('div'); o.id = 'intro'; o.setAttribute('aria-hidden', 'true');
  var v = document.createElement('video'); v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto';
  var p = base + 'intro-' + (land ? '16x9' : '9x16');
  v.innerHTML = '<source src="' + p + '.webm?v=20261205r" type="video/webm"><source src="' + p + '.mp4?v=20261205r" type="video/mp4">';
  var b = document.createElement('button'); b.type = 'button'; b.id = 'intro-skip'; b.textContent = skipTxt;
  o.appendChild(v); o.appendChild(b); document.body.insertBefore(o, document.body.firstChild);

  var finished = false;
  function release() {
    root.classList.remove('intro-on');
    try { sessionStorage.setItem('introSeen', '1'); } catch (e) {}
    setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); }, 800);
  }
  function logoRectInVideo() {
    var s = Math.max(innerWidth / V.w, innerHeight / V.h);
    var ox = (innerWidth - V.w * s) / 2, oy = (innerHeight - V.h * s) / 2;
    return { x: ox + V.r[0] * V.w * s, y: oy + V.r[1] * V.h * s, w: V.r[2] * V.w * s, h: V.r[3] * V.h * s };
  }
  function finish(withFly) {
    if (finished) return; finished = true;
    var target = document.querySelector('.hero-logo');
    if (target) {
      var t = target.getBoundingClientRect();
      if (t.bottom > innerHeight || t.top < 0) { var hl = document.querySelector('.brand .logo'); if (hl) t = hl.getBoundingClientRect(); }
    }
    if (!withFly || !target || !Element.prototype.animate) { o.classList.add('out'); release(); return; }
    var s = logoRectInVideo();
    var fly = document.createElement('div'); fly.id = 'intro-fly';
    fly.style.left = s.x + 'px'; fly.style.top = s.y + 'px'; fly.style.width = s.w + 'px'; fly.style.height = s.h + 'px';
    var g = new Image(); g.src = base + 'logo-green.svg'; var k = new Image(); k.src = base + 'logo-black.svg'; k.style.opacity = 0;
    fly.appendChild(g); fly.appendChild(k); document.body.appendChild(fly);
    o.classList.add('out');
    var dx = t.left - s.x, dy = t.top - s.y, sx = t.width / s.w, sy = t.height / s.h;
    var D = 1100, ease = 'cubic-bezier(.45,0,.2,1)';
    var a = fly.animate([
      { transform: 'translate(0,0) scale(1)' },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')' }
    ], { duration: D, easing: ease, fill: 'forwards' });
    k.animate([{ opacity: 0 }, { opacity: 1 }], { duration: D * 0.6, delay: D * 0.4, fill: 'forwards' });
    // πρώτα εμφανίζεται το κανονικό λογότυπο (κάτω από το ιπτάμενο), και μόνο μετά από δύο καρέ φεύγει το ιπτάμενο: χωρίς κενό
    a.onfinish = function () { release(); requestAnimationFrame(function () { requestAnimationFrame(function () { fly.parentNode && fly.parentNode.removeChild(fly); }); }); };
  }
  v.addEventListener('ended', function () { finish(true); });
  v.addEventListener('error', function () { finish(false); }, true);
  b.addEventListener('click', function () { finish(true); });
  setTimeout(function () { finish(false); }, 8000);
  var pr = v.play(); if (pr && pr.catch) pr.catch(function () { finish(false); });
})();
