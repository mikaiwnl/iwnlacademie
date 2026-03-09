/**
 * IWNL ACADEMY — script.js
 */

// ── Init Lucide icons ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') lucide.createIcons();
});

// ── SCROLL REVEAL ─────────────────────────────────────────────────────────────
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const siblings = [...e.target.parentElement.querySelectorAll('[data-reveal]:not(.revealed)')];
    const idx = siblings.indexOf(e.target);
    e.target.style.transitionDelay = Math.min(idx * 0.07, 0.35) + 's';
    e.target.classList.add('revealed');
    // Re-initialize Lucide icons for the revealed element and its children
    if (typeof lucide !== 'undefined') {
      lucide.createIcons({ parent: e.target });
    }
    revealObs.unobserve(e.target);
  });
}, { threshold: 0.1 });

document.querySelectorAll('[data-reveal]').forEach(el => revealObs.observe(el));

// ── BURGER MENU ───────────────────────────────────────────────────────────────
const burger     = document.getElementById('burger');
const mobileMenu = document.getElementById('mobile-menu');
const mobClose   = document.getElementById('mob-close');

function openMobileMenu() {
  mobileMenu.classList.add('open');
  burger.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  burger.classList.remove('open');
  document.body.style.overflow = '';
}
window.closeMobileMenu = closeMobileMenu;

burger?.addEventListener('click', () =>
  mobileMenu.classList.contains('open') ? closeMobileMenu() : openMobileMenu()
);
mobClose?.addEventListener('click', closeMobileMenu);

// ── ACTIVE NAV ON SCROLL ──────────────────────────────────────────────────────
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

const sectionObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => {
        l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id);
      });
    }
  });
}, { threshold: 0.45 });

sections.forEach(s => sectionObs.observe(s));

// ── HEADER TINT ON SCROLL ─────────────────────────────────────────────────────
const header = document.querySelector('.site-header');
if (header) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      header.style.borderBottomColor = 'rgba(255, 210, 2, 0.2)';
    } else {
      header.style.borderBottomColor = '';
    }
  }, { passive: true });
}

// ── SMOOTH SCROLL (avec offset header) ───────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 70;
    const top = target.getBoundingClientRect().top + window.scrollY - offset - 16;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
