/* Mahmoud Ayman — Private Coaching */
(function () {
  'use strict';

  // ---- WhatsApp: number kept here only, not shown on the page ----
  const WA_NUMBER = '201090867342';
  const WA_TEXT = 'السلام عليكم كوتش محمود، عايز أعرف تفاصيل الباقات';
  // data-wa="custom message" uses that message; empty data-wa uses WA_TEXT
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(a.dataset.wa || WA_TEXT);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  // ---- Navbar background on scroll ----
  const nav = document.getElementById('mainNav');
  const onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 30); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Close mobile menu after clicking a link ----
  const menu = document.getElementById('navMenu');
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      if (menu.classList.contains('show') && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // ---- Highlight active section in navbar ----
  const links = Array.from(document.querySelectorAll('.site-nav .nav-link'));
  const sections = links.map(function (l) { return document.querySelector(l.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });

    // ---- Reveal on scroll ----
    const revealEls = document.querySelectorAll('.section-head, .compare-card, .step-card, .plan-card, .quote-card, .calc-card, .includes-box, .cta-box, .about-photo, .vlog-thumb');
    const rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); rev.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { el.classList.add('reveal'); rev.observe(el); });
  }

  // ---- Calorie calculator (Mifflin-St Jeor) ----
  const form = document.getElementById('calcForm');
  const calOut = document.getElementById('calOut');
  const proOut = document.getElementById('proOut');
  const num = function (id, def) {
    const v = parseFloat(document.getElementById(id).value);
    return isNaN(v) ? def : v;
  };
  const fmt = function (n) { return n.toLocaleString('ar-EG'); };

  function calc() {
    const sex = form.querySelector('input[name="sex"]:checked').value;
    const age = num('age', 22);
    const weight = num('weight', 75);
    const height = num('height', 175);
    const activity = parseFloat(document.getElementById('activity').value);
    const goal = document.getElementById('goal').value;

    let bmr = 10 * weight + 6.25 * height - 5 * age + (sex === 'm' ? 5 : -161);
    let tdee = bmr * activity;
    if (goal === 'cut') tdee -= 450;
    if (goal === 'bulk') tdee += 300;
    tdee = Math.max(1200, Math.round(tdee / 10) * 10);

    const protein = Math.round(weight * (goal === 'keep' ? 1.6 : 2));
    calOut.textContent = fmt(tdee);
    proOut.textContent = fmt(protein);
  }

  form.addEventListener('input', calc);
  form.addEventListener('change', calc);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  calc();

  // ---- Footer year ----
  document.getElementById('year').textContent = new Date().getFullYear();
})();
