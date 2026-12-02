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
  mark('main h2, main .eyebrow', null, 0);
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
