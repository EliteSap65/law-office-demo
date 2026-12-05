// Παλιοί σύνδεσμοι με # (όταν το site ήταν μία σελίδα) πηγαίνουν στη νέα σελίδα
(function () {
  var m = { '#sxetika': 'sxetika.html', '#tomeis': 'ypotheseis.html', '#erotiseis': 'erotiseis.html', '#epikoinonia': 'epikoinonia.html',
            '#about': 'about.html', '#areas': 'practice-areas.html', '#faq': 'faq.html', '#contact': 'contact.html' };
  var h = location.hash;
  if (m[h] && !document.getElementById(h.slice(1))) location.replace(m[h]);
})();

// Μενού για κινητό
var btn = document.querySelector('.menu-btn');
var nav = document.querySelector('.nav');
if (btn && nav) {
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}
// Φόρμα: ανοίγει το email του επισκέπτη με έτοιμο το μήνυμα προς το γραφείο (χωρίς τρίτη υπηρεσία)
var card = document.querySelector('.form-card');
var form = document.querySelector('.form');
var again = document.querySelector('.again');
if (card && form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var en = form.dataset.lang === 'en';
    var v = function (n) { var el = form.elements[n]; return el ? el.value.trim() : ''; };
    var subject = (en ? 'Website enquiry: ' : 'Μήνυμα από την ιστοσελίδα: ') + v('topic') + ' – ' + v('name');
    var body = (en
      ? 'Full name: ' + v('name') + '\nPhone: ' + v('phone') + '\nEmail: ' + v('email') + '\nTopic: ' + v('topic') + '\n\nMessage:\n' + v('message') + '\n\nI have read the Privacy Policy and consent to the processing of my data in order to be contacted.'
      : 'Ονοματεπώνυμο: ' + v('name') + '\nΤηλέφωνο: ' + v('phone') + '\nEmail: ' + v('email') + '\nΘέμα: ' + v('topic') + '\n\nΜήνυμα:\n' + v('message') + '\n\nΈχω διαβάσει την Πολιτική απορρήτου και συναινώ στην επεξεργασία των στοιχείων μου για την επικοινωνία μαζί μου.');
    window.location.href = 'mailto:' + form.dataset.to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    card.classList.add('sent');
  });
}
if (card && again) {
  again.addEventListener('click', function () {
    form.reset();
    card.classList.remove('sent');
  });
}

// ===== Κινήσεις (animations) – χωρίς εξωτερικές βιβλιοθήκες =====
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;

  var css = ''
    + '.anim .rv{opacity:0;transform:translateY(50px);transition:opacity 1.1s ease,transform 1.1s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0s)}'
    + '.anim .rv.in{opacity:1;transform:none}'
    + '.anim .rv-left{transform:translateX(-30px)}.anim .rv-zoom{transform:scale(.85)}'
    + '.hero-logo{animation:floatLogo 4s ease-in-out infinite}'
    + '@keyframes floatLogo{0%,100%{transform:translateY(0)}50%{transform:translateY(-22px)}}'
    + '.photo{position:relative;overflow:hidden!important}'
    + '.photo:before,.photo:after{content:"";position:absolute;border-radius:50%;filter:blur(28px);opacity:.9;z-index:0;pointer-events:none}'
    + '.photo:before{width:70%;height:55%;background:#EBA77C;top:-10%;left:-15%;animation:blob1 8s ease-in-out infinite}'
    + '.photo:after{width:65%;height:50%;background:#7FA898;bottom:-12%;right:-15%;animation:blob2 9s ease-in-out infinite}'
    + '.photo img{position:relative;z-index:1}'
    + '@keyframes blob1{0%,100%{transform:translate(0,0)}50%{transform:translate(45%,60%)}}'
    + '@keyframes blob2{0%,100%{transform:translate(0,0)}50%{transform:translate(-45%,-60%)}}'
    + '.card{transition:transform .35s ease,box-shadow .35s ease}'
    + '.card:hover{transform:translateY(-6px);box-shadow:0 14px 30px rgba(43,38,34,.12)}'
    + '.card .icon{transition:transform .35s ease}.card:hover .icon{transform:scale(1.12) rotate(-6deg)}'
    + '.btn-primary{position:relative;overflow:hidden}'
    + '.btn-primary:after{content:"";position:absolute;top:0;left:-75%;width:50%;height:100%;background:linear-gradient(120deg,transparent,rgba(255,255,255,.35),transparent);transform:skewX(-20deg)}'
    + '.btn-primary:hover:after{animation:shine .8s ease}'
    + '@keyframes shine{to{left:130%}}'
    + '.step-num{display:inline-block;transition:transform .6s cubic-bezier(.2,.7,.2,1)}'
    + '.anim .step:not(.in) .step-num{transform:scale(.4)}'
    + '#scroll-bar{position:fixed;top:0;left:0;height:5px;width:100%;background:#A0532D;transform-origin:0 50%;transform:scaleX(0);z-index:999}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
  document.documentElement.classList.add('anim');

  // Μπάρα προόδου στο πάνω μέρος, καθώς κατεβαίνεις
  var bar = document.createElement('div');
  bar.id = 'scroll-bar';
  document.body.appendChild(bar);
  var onScroll = function () {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? window.scrollY / h : 0) + ')';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Τι «εμφανίζεται» και με ποια σειρά
  var mark = function (selector, extra, step) {
    document.querySelectorAll(selector).forEach(function (el, i) {
      el.classList.add('rv');
      if (extra) el.classList.add(extra);
      if (step) el.style.setProperty('--d', (i * step) + 's');
    });
  };
  mark('.hero-text > *', null, 0.3);
  mark('.hero-photo', 'rv-zoom', 0);
  document.querySelector('.hero-photo') && document.querySelector('.hero-photo').style.setProperty('--d', '.9s');
  mark('main h2, main .section h1, main .eyebrow', null, 0);
  mark('.about-body > p', null, 0);
  mark('.chip', 'rv-zoom', 0.07);
  mark('.card', null, 0);
  mark('.step', null, 0);
  mark('main details, .faq-item', null, 0);
  mark('.form-card', null, 0);

  // Οι κάρτες και τα βήματα έρχονται η μία μετά την άλλη
  var stagger = function (parentSel, childSel, gap) {
    document.querySelectorAll(parentSel).forEach(function (p) {
      p.querySelectorAll(childSel).forEach(function (c, i) { c.style.setProperty('--d', ((i % 3) * gap) + 's'); });
    });
  };
  stagger('.cards', '.card', 0.12);
  stagger('.steps', '.step', 0.18);

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
})();

// ===== Κινούμενα εικονίδια στα στοιχεία επικοινωνίας =====
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var list = document.querySelector('.info-list');
  if (reduce || !list || !('IntersectionObserver' in window)) return;
  var NS = 'http://www.w3.org/2000/svg';
  var icons = list.querySelectorAll('svg');
  var names = ['ic-pin', 'ic-phone', 'ic-mobile', 'ic-mail', 'ic-clock'];
  icons.forEach(function (s, i) {
    if (!names[i]) return;
    s.classList.add('ic', names[i]);
    s.style.setProperty('--d', ((i === 0 ? 0 : i + 1) * 0.75) + 's');
    s.style.overflow = 'visible';
  });
  var add = function (svg, tag, attrs, before) {
    var el = document.createElementNS(NS, tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    before ? svg.insertBefore(el, before) : svg.appendChild(el);
    return el;
  };
  // φακελάκι: γράμμα που βγαίνει + καπάκι που ανοίγει
  var mail = list.querySelector('.ic-mail');
  if (mail) {
    var flap = mail.querySelector('path');
    flap.classList.add('flap');
    add(mail, 'rect', { x: 6.5, y: 8, width: 11, height: 9, rx: 1, fill: '#FBF7F2', 'class': 'letter' }, mail.firstChild);
  }
  // κινητό: «κύματα» δόνησης δεξιά-αριστερά
  var mob = list.querySelector('.ic-mobile');
  if (mob) {
    add(mob, 'path', { d: 'M3.5 9v6', 'class': 'wave' });
    add(mob, 'path', { d: 'M20.5 9v6', 'class': 'wave' });
  }
  // ρολόι: οι δείκτες
  var clk = list.querySelector('.ic-clock');
  if (clk) clk.querySelector('path').classList.add('hands');
  // σταθερό: γραμμές κουδουνίσματος
  var ph = list.querySelector('.ic-phone');
  if (ph) {
    add(ph, 'path', { d: 'M15 3.5a5.5 5.5 0 0 1 5.5 5.5', 'class': 'wave' });
    add(ph, 'path', { d: 'M15 0.5a8.5 8.5 0 0 1 8.5 8.5', 'class': 'wave w2' });
  }

  // «Οδηγίες στον χάρτη»: μικρό κούνημα δεξιά-αριστερά, αμέσως μετά την πινέζα
  var mapLink = list.querySelector('a[href*="maps"]');
  if (mapLink) { mapLink.classList.add('ic-map'); mapLink.style.setProperty('--d', '0.75s'); mapLink.style.display = 'inline-block'; }

  var css = ''
    + '.play .ic-map{animation:icNudge 1.2s ease-in-out var(--d) both}'
    + '@keyframes icNudge{0%,100%{transform:none}15%,55%{transform:translateX(8px)}35%,75%{transform:translateX(-5px)}90%{transform:translateX(2px)}}'
    + '.ic *{transform-box:fill-box}'
    + '.ic .wave{opacity:0}'
    + '.ic .letter{opacity:0}'
    + '.play .ic-pin{animation:icPin 1s ease var(--d) both}'
    + '@keyframes icPin{0%{transform:translateY(-12px);opacity:0}45%{transform:translateY(0);opacity:1}65%{transform:translateY(-5px)}82%{transform:translateY(0)}92%{transform:translateY(-1.5px)}100%{transform:none}}'
    + '.play .ic-phone{transform-origin:50% 50%;animation:icRing 1.1s ease-in-out var(--d) both}'
    + '@keyframes icRing{0%,100%{transform:rotate(0)}10%,30%,50%,70%{transform:rotate(-16deg)}20%,40%,60%,80%{transform:rotate(16deg)}90%{transform:rotate(-4deg)}}'
    + '.play .ic-phone .wave{animation:icWave 1.1s ease var(--d) both}.play .ic-phone .w2{animation-delay:calc(var(--d) + .15s)}'
    + '@keyframes icWave{0%,100%{opacity:0}20%,70%{opacity:1}}'
    + '.play .ic-mobile rect,.play .ic-mobile path:not(.wave){animation:icBuzz 1s linear var(--d) both}'
    + '@keyframes icBuzz{0%,100%{transform:none}5%,15%,25%,35%,45%,55%,65%,75%{transform:translateX(-1.6px)}10%,20%,30%,40%,50%,60%,70%,80%{transform:translateX(1.6px)}}'
    + '.play .ic-mobile .wave{animation:icWave 1s ease var(--d) both}'
    + '.ic-mail .flap{transform-origin:50% 0}'
    + '.play .ic-mail .flap{animation:icFlap 1.6s ease var(--d) both}'
    + '@keyframes icFlap{0%{transform:scaleY(1)}30%,75%{transform:scaleY(-1)}100%{transform:scaleY(1)}}'
    + '.play .ic-mail .letter{stroke:#2F5D50;animation:icLetter 1.6s ease var(--d) both}'
    + '@keyframes icLetter{0%,20%{transform:translateY(0);opacity:0}40%,65%{transform:translateY(-7px);opacity:1}85%{transform:translateY(0);opacity:1}100%{transform:translateY(0);opacity:0}}'
    + '.ic-clock .hands{transform-box:view-box;transform-origin:12px 12px}'
    + '.play .ic-clock .hands{animation:icClock 1.4s cubic-bezier(.4,0,.2,1) var(--d) both}'
    + '@keyframes icClock{from{transform:rotate(0)}to{transform:rotate(360deg)}}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  // Παίζει κάθε φορά που η λίστα μπαίνει στην οθόνη
  new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      // ξεκινά μόνο όταν φαίνεται ΟΛΗ η λίστα, και μετά από μισό δευτερόλεπτο
      clearTimeout(list._t);
      if (e.intersectionRatio >= 0.9) {
        list._t = setTimeout(function () { list.classList.remove('play'); void list.offsetWidth; list.classList.add('play'); }, 500);
      } else if (!e.isIntersecting) list.classList.remove('play');
    });
  }, { threshold: [0, 0.9] }).observe(list);
})();

// ===== Επικεφαλίδα που μένει επάνω =====
(function () {
  var h = document.querySelector('.header');
  if (!h) return;
  var setH = function () {
    document.documentElement.style.setProperty('--hh', (h.offsetHeight - 10) + 'px');
    // ύψος της κεφαλίδας όταν είναι ανοιχτή: τόσο κενό αφήνει η σελίδα από πάνω στο κινητό
    if (!h.classList.contains('scrolled')) document.documentElement.style.setProperty('--hfix', h.offsetHeight + 'px');
  };
  var onScroll = function () {
    // με «απόσταση ασφαλείας», για να μην τρεμοπαίζει γύρω από το όριο
    var y = window.scrollY;
    if (y > 90 && !h.classList.contains('scrolled')) h.classList.add('scrolled');
    else if (y < 20 && h.classList.contains('scrolled')) h.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', setH);
  onScroll(); setH();
  window.addEventListener('load', setH);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setH);
})();

// ===== Η φόρμα ξεκινά πάντα κενή (και μετά από ανανέωση ή «πίσω») =====
(function () {
  var clear = function () { document.querySelectorAll('form.form').forEach(function (f) { f.reset(); }); };
  window.addEventListener('pageshow', function () { clear(); setTimeout(clear, 0); });
})();

// ===== Πληροφορίες για αποθήκευση επαφής =====
(function () {
  var box = document.getElementById('vcard-help'); if (!box) return;
  var btns = document.querySelectorAll('.info-btn');
  var set = function (open) { box.hidden = !open; btns.forEach(function (b) { b.setAttribute('aria-expanded', open ? 'true' : 'false'); }); };
  var hover = window.matchMedia('(hover: hover) and (pointer: fine)').matches, t;
  var show = function () { clearTimeout(t); set(true); }, hide = function () { clearTimeout(t); t = setTimeout(function () { set(false); }, 150); };
  btns.forEach(function (b) {
    if (hover) { b.addEventListener('mouseenter', show); b.addEventListener('mouseleave', hide); b.addEventListener('focus', show); b.addEventListener('blur', hide); }
    b.addEventListener('click', function (e) { e.stopPropagation(); if (!hover) set(box.hidden); });
  });
  if (hover) { box.addEventListener('mouseenter', show); box.addEventListener('mouseleave', hide); }
  document.addEventListener('click', function (e) { if (!box.hidden && !box.contains(e.target)) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();

// ===== Λογότυπα: χωρίς δεξί κλικ / σύρσιμο για αποθήκευση =====
(function () {
  var isLogo = function (el) { return el && el.tagName === 'IMG' && /logo/i.test(el.getAttribute('src') || ''); };
  ['contextmenu', 'dragstart'].forEach(function (ev) {
    document.addEventListener(ev, function (e) { if (isLogo(e.target)) e.preventDefault(); }, true);
  });
  document.querySelectorAll('img[src*="logo"]').forEach(function (i) { i.setAttribute('draggable', 'false'); });
})();
