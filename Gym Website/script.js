/* =============================================
   IRON FIT GYM — Agency-Level JS
   script.js
   ============================================= */

'use strict';

/* ─── LOADER ─────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hide');
    // Trigger initial hero animations after loader
    document.querySelectorAll('.hero .reveal-up').forEach((el, i) => {
      setTimeout(() => el.classList.add('in-view'), i * 120 + 100);
    });
  }, 1800);
});

/* ─── CUSTOM CURSOR ─────────────────────────── */
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (cursor) {
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  }
});

// Smooth follower with RAF
function animateFollower() {
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  if (cursorFollower) {
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top  = followerY + 'px';
  }
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Scale cursor on hover
document.querySelectorAll('a, button, .service-card, .testimonial').forEach(el => {
  el.addEventListener('mouseenter', () => {
    if (cursor)         cursor.style.transform         = 'translate(-50%,-50%) scale(2.5)';
    if (cursorFollower) cursorFollower.style.transform = 'translate(-50%,-50%) scale(1.5)';
  });
  el.addEventListener('mouseleave', () => {
    if (cursor)         cursor.style.transform         = 'translate(-50%,-50%) scale(1)';
    if (cursorFollower) cursorFollower.style.transform = 'translate(-50%,-50%) scale(1)';
  });
});

/* ─── NAVBAR — SCROLL EFFECT ─────────────────── */
const header = document.getElementById('header');
const scrollThreshold = 60;

function handleNavScroll() {
  if (window.scrollY > scrollThreshold) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll(); // run once on load

/* ─── HAMBURGER MENU ─────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

// Close on link click
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ─── SCROLL REVEAL ──────────────────────────── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || '0', 10);
        setTimeout(() => {
          entry.target.classList.add('in-view');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
);

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
  // Skip hero elements – those are handled by the loader
  if (!el.closest('.hero')) {
    revealObserver.observe(el);
  }
});

/* ─── COUNTER ANIMATION ──────────────────────── */
function animateCounter(el) {
  const target   = parseInt(el.dataset.count, 10);
  const duration = 2000;
  const start    = performance.now();

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

/* ─── SMOOTH ACTIVE NAV LINK ─────────────────── */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.style.color = '');
        const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.style.color = 'var(--clr-accent)';
      }
    });
  },
  { threshold: 0.35, rootMargin: '-80px 0px 0px 0px' }
);

sections.forEach(sec => sectionObserver.observe(sec));

/* ─── CONTACT FORM ───────────────────────────── */
const contactForm  = document.getElementById('contactForm');
const formSuccess  = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name    = document.getElementById('name').value.trim();
    const phone   = document.getElementById('phone').value.trim();
    const program = document.getElementById('program').value;
    const message = document.getElementById('message').value.trim();

    // Basic validation
    if (!name || !phone || !program) return;

    // Build WhatsApp URL with pre-filled message
    const waNumber = '91XXXXXXXXXX'; // Replace with actual number
    const waText   = encodeURIComponent(
      `*New Enquiry — Iron Fit Gym*\n\n` +
      `Name: ${name}\nPhone: ${phone}\nProgram: ${program}\nMessage: ${message || 'N/A'}`
    );
    const waUrl    = `https://wa.me/${waNumber}?text=${waText}`;

    // Show success
    formSuccess.classList.add('show');
    contactForm.reset();

    // Open WhatsApp after short delay
    setTimeout(() => window.open(waUrl, '_blank'), 600);

    // Hide success message after a few seconds
    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  });
}

/* ─── PARALLAX HERO IMAGE (subtle) ──────────────*/
const heroImg = document.querySelector('.hero-img');
if (heroImg) {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroImg.style.transform = `scale(1) translateY(${scrollY * 0.22}px)`;
    }
  }, { passive: true });
}

/* ─── TICKER — pause on hover ────────────────── */
const ticker = document.querySelector('.ticker');
if (ticker) {
  const tickerWrap = document.querySelector('.ticker-wrap');
  tickerWrap.addEventListener('mouseenter', () => ticker.style.animationPlayState = 'paused');
  tickerWrap.addEventListener('mouseleave', () => ticker.style.animationPlayState = 'running');
}

/* ─── SERVICE CARD — tilt effect ────────────── */
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = (e.clientX - rect.left) / rect.width  - 0.5;
    const y      = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
