// Mobile nav
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const header = document.getElementById('site-header');

function setMenu(open) {
  menuToggle.classList.toggle('active', open);
  navMenu.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.contains('open');
    setMenu(!isOpen);
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('click', (e) => {
    if (!navMenu.classList.contains('open')) return;
    if (header.contains(e.target)) return;
    setMenu(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 980) setMenu(false);
  });
}

// Header border on scroll
function handleHeader() {
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 10);
}
window.addEventListener('scroll', handleHeader, { passive: true });
handleHeader();

// Scroll reveal with direction (slide up on scroll down, slide down on scroll up)
const revealItems = Array.from(document.querySelectorAll('.reveal'));
let lastScrollY = window.scrollY;
let scrollDir = 'down';
let ticking = false;

window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  window.requestAnimationFrame(() => {
    const y = window.scrollY;
    scrollDir = y > lastScrollY ? 'down' : (y < lastScrollY ? 'up' : scrollDir);
    lastScrollY = y;
    ticking = false;
  });
}, { passive: true });

function revealByDirection(el) {
  // remove visible to replay animation in the new direction
  el.classList.remove('visible', 'from-top');
  if (scrollDir === 'up') el.classList.add('from-top');
  // force reflow so the transition restarts
  void el.offsetWidth;
  el.classList.add('visible');
}

function hideByDirection(el) {
  el.classList.remove('visible', 'from-top');
  if (scrollDir === 'up') {
    // when scrolling up and element leaves below, park it below
    // (natural hidden state is translateY(28px))
  } else {
    // when scrolling down and element leaves above, park it above
    el.classList.add('from-top');
  }
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        revealByDirection(entry.target);
      } else {
        hideByDirection(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add('visible'));
}

// Smooth stagger for hero elements on load
window.addEventListener('load', () => {
  document.querySelectorAll('.hero .eyebrow, .hero-kicker, .hero-title, .hero-lead, .hero-actions, .portrait-card, .hero-bottom').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(22px)';
    el.style.transition = `opacity 0.7s ease ${i * 0.08}s, transform 0.7s ease ${i * 0.08}s`;
    requestAnimationFrame(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  });
});
