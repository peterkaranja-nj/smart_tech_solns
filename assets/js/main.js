// Smart Tech Solns — Shared JS

// NAV SCROLL
const mainNav = document.getElementById('mainNav');
if (mainNav) {
  window.addEventListener('scroll', () => {
    mainNav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

// MOBILE DRAWER
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

if (hamburger && navLinks) {
  // Overlay — starts below navbar so header stays fully visible
  const overlay = document.createElement('div');
  overlay.style.cssText = [
    'position:fixed;top:72px;left:0;right:0;bottom:0;background:rgba(26,23,20,0.45);z-index:998;',
    'opacity:0;visibility:hidden;',
    'transition:opacity 0.26s ease,visibility 0s linear 0.26s;',
    'backdrop-filter:blur(2px);-webkit-backdrop-filter:blur(2px);'
  ].join('');
  document.body.appendChild(overlay);

  function openMenu() {
    navLinks.classList.add('open');
    hamburger.classList.add('open');
    document.body.style.overflow = 'hidden';
    overlay.style.transition = 'opacity 0.26s ease,visibility 0s linear 0s';
    overlay.style.visibility = 'visible';
    overlay.style.opacity = '1';
  }

  function closeMenu() {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
    overlay.style.transition = 'opacity 0.26s ease,visibility 0s linear 0.26s';
    overlay.style.opacity = '0';
    overlay.style.visibility = 'hidden';
  }

  hamburger.addEventListener('click', () => {
    navLinks.classList.contains('open') ? closeMenu() : openMenu();
  });

  overlay.addEventListener('click', closeMenu);

  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', closeMenu);
  });
}

// ACTIVE NAV LINK
(function() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

// SCROLL REVEAL
(function() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  els.forEach(el => io.observe(el));
})();

// SMOOTH SCROLL for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});
