/**
 * VELVET SECRET — CONTROLADOR DE ANIMACIONES SENSUALES E INTERACCIONES UI
 * Modular, ligero, con inclinación sedosa, chispas ambientales y pulso en bolsa.
 */

(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initScrollReveal() {
    const revealTargets = document.querySelectorAll('[data-reveal]');
    if (!revealTargets.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -6% 0px',
        threshold: 0.12
      }
    );

    revealTargets.forEach((el, index) => {
      el.classList.add('vs-reveal');
      const customDelay = el.getAttribute('data-reveal-delay');
      const delay = customDelay ? Number(customDelay) : (index % 3) * 90;
      el.style.setProperty('--reveal-delay', `${delay}ms`);
      observer.observe(el);
    });
  }

  function initDesireSparks() {
    if (prefersReducedMotion) return;
    const heroSection = document.querySelector('.hero-boutique');
    if (!heroSection || heroSection.querySelector('.gb-desire-sparks')) return;

    const sparksWrap = document.createElement('div');
    sparksWrap.className = 'gb-desire-sparks';
    sparksWrap.setAttribute('aria-hidden', 'true');

    const totalSparks = 14;
    for (let i = 0; i < totalSparks; i++) {
      const spark = document.createElement('span');
      const isGold = i % 3 === 0;
      spark.className = `gb-desire-spark${isGold ? ' gb-desire-spark--gold' : ''}`;
      const leftPct = Math.round(((i + 0.5) / totalSparks) * 92 + (Math.random() * 6 - 3));
      const sizePx = Math.round(4 + (i % 4) * 2.2);
      const durSec = (4.5 + (i % 5) * 0.9).toFixed(1);
      const delaySec = ((i * 0.45) % 4.2).toFixed(2);
      const moveX = Math.round((i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 8));
      const moveY = -Math.round(75 + (i % 5) * 22);

      spark.style.left = `${leftPct}%`;
      spark.style.setProperty('--spark-size', `${sizePx}px`);
      spark.style.setProperty('--spark-dur', `${durSec}s`);
      spark.style.setProperty('--spark-delay', `${delaySec}s`);
      spark.style.setProperty('--spark-x', `${moveX}px`);
      spark.style.setProperty('--spark-y', `${moveY}px`);

      sparksWrap.appendChild(spark);
    }

    heroSection.insertBefore(sparksWrap, heroSection.firstChild);
  }

  function initNavbarScroll() {
    const navbar = document.querySelector('.boutique-navbar');
    if (!navbar) return;

    const handleScroll = () => {
      navbar.classList.toggle('is-scrolled', window.scrollY > 24);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  function initParallaxHero() {
    if (prefersReducedMotion) return;
    const heroMedia = document.querySelector('.hero-bg-media');
    const heroSection = document.querySelector('.hero-boutique');
    if (!heroMedia || !heroSection) return;

    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        window.requestAnimationFrame(() => {
          const rect = heroSection.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            const offset = Math.max(0, window.scrollY * 0.15);
            heroMedia.style.transform = `translate3d(0, ${offset}px, 0) scale(1.04)`;
          }
          ticking = false;
        });
        ticking = true;
      },
      { passive: true }
    );
  }

  function initMagneticButtons() {
    if (prefersReducedMotion) return;
    const magneticTargets = document.querySelectorAll('[data-magnetic]');
    magneticTargets.forEach((btn) => {
      if (btn.dataset.magneticReady) return;
      btn.dataset.magneticReady = 'true';

      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
        btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });

      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  function enhanceProductCards(root = document) {
    if (prefersReducedMotion) return;
    const cards = root.querySelectorAll('.product-card');
    cards.forEach((card) => {
      if (card.dataset.spotlightReady) return;
      card.dataset.spotlightReady = 'true';
      card.classList.add('has-spotlight');

      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width;
        const relY = (e.clientY - rect.top) / rect.height;
        const spotX = Math.max(0, Math.min(100, relX * 100));
        const spotY = Math.max(0, Math.min(100, relY * 100));
        const tiltY = ((relX - 0.5) * 6).toFixed(2);
        const tiltX = ((0.5 - relY) * 6).toFixed(2);

        card.style.setProperty('--spot-x', `${spotX}%`);
        card.style.setProperty('--spot-y', `${spotY}%`);
        card.style.setProperty('--tilt-x', `${tiltX}deg`);
        card.style.setProperty('--tilt-y', `${tiltY}deg`);
      });

      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
      });

      const addBtn = card.querySelector('.add-to-cart-btn');
      if (addBtn) {
        addBtn.addEventListener('click', () => {
          card.classList.remove('btn-added-flash');
          void card.offsetWidth;
          card.classList.add('btn-added-flash');
        });
      }
    });
  }

  function initCatalogObserver() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    enhanceProductCards(grid);
    const observer = new MutationObserver(() => {
      enhanceProductCards(grid);
    });
    observer.observe(grid, { childList: true });
  }

  // Helper global para animar el badge del carrito cuando se agrega un producto
  window.triggerCartBadgeBump = function () {
    const badge = document.getElementById('cartCountBadge');
    if (!badge || prefersReducedMotion) return;
    badge.classList.remove('badge-bump');
    void badge.offsetWidth;
    badge.classList.add('badge-bump');
  };

  document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initDesireSparks();
    initNavbarScroll();
    initParallaxHero();
    initMagneticButtons();
    initCatalogObserver();
  });
})();
