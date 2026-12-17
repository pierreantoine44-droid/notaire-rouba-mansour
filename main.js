/* ═══════════════════════════════════════════
   Me Rouba Mansour, notaire — main.js
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Reveal on scroll ── */
  document.documentElement.classList.add('js-rv');
  const rvEls = document.querySelectorAll('.rv');
  const rvObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rvObs.unobserve(e.target); } });
  }, { threshold: 0.15 });
  rvEls.forEach(el => rvObs.observe(el));

  /* ── Nav scroll shadow ── */
  const nav = document.getElementById('nav');
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > 60) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
    lastScroll = y;
  }, { passive: true });

  /* ── Burger ── */
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      const open = burger.classList.toggle('open');
      navLinks.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        burger.classList.remove('open');
        navLinks.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── Active nav link ── */
  const sections = document.querySelectorAll('section[id], .quote-band');
  const navLinksList = document.querySelectorAll('.nav-links a');
  const navObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        navLinksList.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => { if (s.id) navObs.observe(s); });

  /* ── Smooth scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const y = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });

  /* ── FAQ accordion ── */
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      // Toggle current
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ── Floating CTA ── */
  const floatCta = document.getElementById('floatCta');
  if (floatCta) {
    const heroSection = document.querySelector('.hero');
    const contactSection = document.getElementById('contact');
    window.addEventListener('scroll', () => {
      const heroBottom = heroSection ? heroSection.getBoundingClientRect().bottom : 0;
      const contactTop = contactSection ? contactSection.getBoundingClientRect().top : Infinity;
      const show = heroBottom < 0 && contactTop > window.innerHeight;
      floatCta.classList.toggle('visible', show);
    }, { passive: true });
  }

  /* ── Open/Closed status ── */
  const statusEl = document.getElementById('open-status-text');
  const badgeEl = document.getElementById('open-status');
  if (statusEl && badgeEl) {
    const now = new Date();
    const day = now.getDay(); // 0=Sun, 6=Sat
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const time = hours + minutes / 60;
    const isOpen = day >= 1 && day <= 5 && time >= 8.5 && time < 17;
    if (!isOpen) {
      statusEl.textContent = 'Fermé';
      badgeEl.style.background = '#fef2f2';
      badgeEl.style.borderColor = '#fecaca';
      badgeEl.style.color = '#991b1b';
      const dot = badgeEl.querySelector('.pulse-dot');
      if (dot) { dot.style.background = '#ef4444'; dot.style.animation = 'none'; }
    }
  }

  /* ── Form validation ── */
  const form = document.getElementById('cform');
  const formOk = document.getElementById('formOk');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      // Honeypot
      const hp = document.getElementById('website');
      if (hp && hp.value) return;

      // Validate required fields
      form.querySelectorAll('[required]').forEach(input => {
        const fg = input.closest('.fg');
        if (!input.value.trim()) {
          fg.classList.add('error');
          valid = false;
        } else {
          fg.classList.remove('error');
        }
      });

      // Email validation
      const em = document.getElementById('em');
      if (em && em.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value)) {
        em.closest('.fg').classList.add('error');
        valid = false;
      }

      // Phone validation
      const ph = document.getElementById('ph');
      if (ph && ph.value && ph.value.replace(/\D/g, '').length < 10) {
        ph.closest('.fg').classList.add('error');
        valid = false;
      }

      if (valid) {
        form.style.display = 'none';
        formOk.classList.add('show');
      }
    });

    // Clear error on input
    form.querySelectorAll('.fi, .fse, .fta').forEach(input => {
      input.addEventListener('input', () => {
        input.closest('.fg').classList.remove('error');
      });
    });
  }

})();
