/* Passerelle Chine — interactions */
(function () {
  'use strict';

  // Année du pied de page
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // En-tête : ombre au défilement
  var header = document.querySelector('.site-header');
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menu mobile
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  function closeNav() {
    if (!nav) return;
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Ouvrir le menu');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
  }

  // Pré-remplissage du produit depuis les liens "Demander un devis padel"
  document.querySelectorAll('[data-product]').forEach(function (el) {
    el.addEventListener('click', function () {
      var f = document.getElementById('f-produit');
      if (f) f.value = el.getAttribute('data-product');
    });
  });

  // Copier l'identifiant WeChat
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var txt = btn.getAttribute('data-copy');
      var done = function () { btn.textContent = 'Copié ✓'; setTimeout(function () { btn.textContent = 'Copier'; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, function () {});
    });
  });

  // Apparition progressive des blocs
  var items = document.querySelectorAll('.card, .sector, .timeline li, .why-list li, .faq details');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  // Formulaire de contact (envoi via FormSubmit, repli mailto)
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = form.querySelector('.form-status');
  var EMAIL = 'contact.passerelle.chine@gmail.com';

  function setStatus(msg, cls) { status.textContent = msg; status.className = 'form-status ' + (cls || ''); }

  function validate() {
    var ok = true;
    form.querySelectorAll('[required]').forEach(function (input) {
      var valid = input.value.trim() !== '' && (input.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()));
      input.closest('.field').classList.toggle('invalid', !valid);
      if (!valid) ok = false;
    });
    return ok;
  }

  function mailtoFallback(data) {
    var body = '';
    data.forEach(function (v, k) { if (k.charAt(0) !== '_') body += k + ' : ' + v + '\n'; });
    window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Demande de devis – Passerelle Chine') + '&body=' + encodeURIComponent(body);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) { setStatus('Merci de compléter les champs obligatoires (*).', 'err'); return; }
    if (form._honey && form._honey.value) return; // anti-spam

    var data = new FormData(form);
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    setStatus('Envoi en cours…');

    fetch('https://formsubmit.co/ajax/' + EMAIL, { method: 'POST', headers: { 'Accept': 'application/json' }, body: data })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function () {
        form.reset();
        setStatus('Merci ! Votre demande a bien été envoyée. Nous vous répondons rapidement.', 'ok');
      })
      .catch(function () {
        setStatus('L\'envoi automatique a échoué : votre messagerie va s\'ouvrir pour finaliser l\'envoi.', 'err');
        mailtoFallback(data);
      })
      .then(function () { btn.disabled = false; });
  });
})();
