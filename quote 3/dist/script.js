// ===== AnchorLine Insurance — Call Lander JS =====
(function () {
  'use strict';

  // ---- Sticky header scroll shadow ----
  const header = document.getElementById('stickyHeader');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });

  // ---- Intersection Observer for fade-in ----
  const faders = document.querySelectorAll('.fade-in');
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  faders.forEach(el => fadeObserver.observe(el));

  // ---- Savings bar animation ----
  const savingsBar = document.querySelector('.savings-bar-fill');
  if (savingsBar) {
    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          savingsBar.classList.add('animate');
          barObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    barObserver.observe(savingsBar);
  }

  // ---- Smooth scroll for anchor links (excluding #tel) ----
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href.startsWith('#tel:')) return; // Handled by tracking script

      try {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } catch (err) {
        // Ignore invalid selectors
      }
    });
  });

  // ---- V6 Meta Pixel Auto-Trigger Bypass (Hash-Tel Trick) ----
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a[href^="#tel:"]');
    if (!link) return;

    // Layer 3: Immediate Propagation Assassination
    e.preventDefault();
    e.stopImmediatePropagation();

    // Layer 2: SessionStorage Global Lock
    const now = Date.now();
    const lastClick = sessionStorage.getItem('lastTelClick') || 0;

    // Prevent double firing within 2000ms
    if (now - lastClick < 2000) {
      return;
    }
    sessionStorage.setItem('lastTelClick', now);

    // Fire Meta Pixel event safely (single time)
    if (typeof fbq === 'function') {
      fbq('track', 'Contact');
    }

    // Layer 4: Explicit Manual Navigation
    // Convert #tel:+19412496799 to tel:+19412496799
    const telNumber = link.getAttribute('href').replace('#', '');

    // Wait 150ms to ensure the network request fires before leaving page
    setTimeout(() => {
      window.location.href = telNumber;
    }, 150);
  }, true); // Use capture phase to ensure it intercepts first

})();
