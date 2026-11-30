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
// Φόρμα: σε αυτό το δείγμα δεν στέλνεται πραγματικό μήνυμα
var card = document.querySelector('.form-card');
var form = document.querySelector('.form');
var again = document.querySelector('.again');
if (card && form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    card.classList.add('sent');
  });
}
if (card && again) {
  again.addEventListener('click', function () {
    form.reset();
    card.classList.remove('sent');
  });
}
