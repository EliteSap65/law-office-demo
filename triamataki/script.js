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
