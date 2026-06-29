/* ═══════════════════════════════════════
   HOLLYWOOD PETS — main.js
═══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. INJECT IMAGES ── */
  document.querySelectorAll('[data-img]').forEach(el => {
    const key = el.dataset.img;
    if (IMAGES[key]) el.src = IMAGES[key];
  });

  /* ── 2. PAGE LOADER ── */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 1400);
  });
  // Fallback
  setTimeout(() => loader && loader.classList.add('hidden'), 2800);

  /* ── 3. CUSTOM CURSOR ── */
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let rx = mx, ry = my;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left  = mx + 'px';
    dot.style.top   = my + 'px';
  });

  function animRing() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animRing);
  }
  animRing();

  document.querySelectorAll('a,button,.gallery-cell,.svc-card,.review-card,.contact-card')
    .forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

  /* ── 4. NAVBAR SCROLL ── */
  const navbar = document.getElementById('navbar');
  const btt    = document.getElementById('btt');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 20);
    btt.classList.toggle('show', y > 500);
  }, { passive: true });

  /* ── 5. BACK TO TOP ── */
  btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ── 6. HAMBURGER / MOBILE MENU ── */
  const ham     = document.getElementById('ham');
  const mobMenu = document.getElementById('mob-menu');

  ham.addEventListener('click', () => {
    const open = ham.classList.toggle('open');
    mobMenu.classList.toggle('open', open);
  });
  mobMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      ham.classList.remove('open');
      mobMenu.classList.remove('open');
    });
  });

  /* ── 7. SERVICE TABS ── */
  const svcBtns  = document.querySelectorAll('.svc-btn');
  const svcGrids = document.querySelectorAll('.svc-grid');

  svcBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.svc;
      svcBtns.forEach(b => b.classList.toggle('active', b === btn));
      svcGrids.forEach(g => {
        const isTarget = g.id === 'grid-' + target;
        g.classList.toggle('active', isTarget);
      });
    });
  });

  /* ── 8. SCROLL REVEAL ── */
  const srObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        srObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.sr').forEach(el => srObs.observe(el));

  /* ── 9. COUNTER ANIMATION ── */
  const counters = document.querySelectorAll('[data-count]');
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el     = e.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const isFloat = el.dataset.float === 'true';
      const duration = 1600;
      const start  = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const value = target * ease;
        el.textContent = prefix + (isFloat ? value.toFixed(1) : Math.round(value)) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = prefix + (isFloat ? target.toFixed(1) : target) + suffix;
      }
      requestAnimationFrame(tick);
      countObs.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => countObs.observe(el));

  /* ── 10. HERO WORD ANIMATION ── */
  const heroWords = document.querySelectorAll('.hero-word');
  heroWords.forEach((w, i) => {
    w.style.animationDelay = `${0.1 + i * 0.12}s`;
  });

  /* ── 11. ACTIVE NAV LINK ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const activeObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => {
          const match = l.getAttribute('href') === '#' + e.target.id;
          l.style.color = match ? 'var(--pink)' : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => activeObs.observe(s));

  /* ── 12. STAGGERED CARD REVEAL ── */
  document.querySelectorAll('.svc-card, .review-card').forEach((card, i) => {
    card.style.transitionDelay = `${i % 3 * 0.08}s`;
    srObs.observe(card);
  });

  /* ── 13. GALLERY PARALLAX (subtle) ── */
  const galleryImg = document.querySelectorAll('.gallery-cell img');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    galleryImg.forEach((img, i) => {
      const offset = (i % 2 === 0 ? 1 : -1) * y * 0.018;
      img.style.transform = `translateY(${offset}px)`;
    });
  }, { passive: true });

});
