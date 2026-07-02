/* ═══════════════════════════════════════════════
   HELIX PORTFOLIO v2 — SCRIPT.JS
   Architecture: grouped by concern, null-safe,
   RAF-throttled mouse handlers, accessibility-aware
═══════════════════════════════════════════════ */

/* ── Utility helpers ────────────────────────── */
const qs  = (sel, root = document) => root.querySelector(sel);
const qsa = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ── Reduce motion check ────────────────────── */
const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ═══════════════════════════════════════════
   1. NAVBAR
   – scroll shadow, active link highlighting
═══════════════════════════════════════════ */
function initNav() {
  const nav = qs('#nav');
  if (!nav) return;

  // Scroll → add shadow
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 40);
    lastScroll = y;
  }, { passive: true });

  // Active link: highlight nav item for visible section
  const sections = qsa('section[id], header[id]');
  const navLinks  = qsa('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const linkMap = {};
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) linkMap[href.slice(1)] = link;
  });

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach(l => l.classList.remove('active'));
      if (linkMap[id]) linkMap[id].classList.add('active');
    });
  }, { rootMargin: '-30% 0px -60% 0px' });

  sections.forEach(s => sectionObserver.observe(s));
}

/* ═══════════════════════════════════════════
   2. MOBILE MENU
═══════════════════════════════════════════ */
function initMobileMenu() {
  const hamburger  = qs('#hamburger');
  const menu       = qs('#mobileMenu');
  const overlay    = qs('#mobileOverlay');
  const closeBtn   = qs('#mobileClose');
  const mobileLinks = qsa('.mobile-link');

  if (!hamburger || !menu) return;

  function openMenu() {
    hamburger.classList.add('active');
    menu.classList.add('open');
    overlay?.classList.add('visible');
    menu.removeAttribute('aria-hidden');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  }

  function closeMenu() {
    hamburger.classList.remove('active');
    menu.classList.remove('open');
    overlay?.classList.remove('visible');
    menu.setAttribute('aria-hidden', 'true');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    hamburger.focus();
  }

  hamburger.addEventListener('click', openMenu);
  closeBtn?.addEventListener('click', closeMenu);
  overlay?.addEventListener('click', closeMenu);
  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

  // Keyboard: Escape closes
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) closeMenu();
  });
}

/* ═══════════════════════════════════════════
   3. SMOOTH SCROLL
═══════════════════════════════════════════ */
function initSmoothScroll() {
  const NAV_HEIGHT = 72;

  qsa('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const id = anchor.getAttribute('href').slice(1);
      const target = qs(`#${CSS.escape(id)}`);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ═══════════════════════════════════════════
   4. SCROLL-REVEAL ANIMATIONS
═══════════════════════════════════════════ */
function initReveal() {
  if (prefersReducedMotion()) {
    // Show everything immediately if user prefers no motion
    qsa('.reveal-up').forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  qsa('.reveal-up').forEach(el => observer.observe(el));
}

/* ═══════════════════════════════════════════
   5. PROOF BAR COUNTERS
   – animates numbers when scrolled into view
═══════════════════════════════════════════ */
function initCounters() {
  if (prefersReducedMotion()) return;

  function runCounter(el, target, suffix) {
    const duration = 1400;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  // Map proof-item to a target number + suffix
  const items = qsa('.proof-item strong');
  const configs = [
    { target: 8,  suffix: '+' },
    { target: 5,  suffix: '–7 days' },
    // third item is a range, skip animation
    { target: null },
    { target: null },
  ];

  items.forEach((el, i) => {
    if (!configs[i] || configs[i].target === null) return;
    const { target, suffix } = configs[i];
    const original = el.textContent;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          runCounter(el, target, suffix);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    observer.observe(el);
  });
}

/* ═══════════════════════════════════════════
   6. SKILL BARS
═══════════════════════════════════════════ */
function initSkillBars() {
  const fills = qsa('.skill-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.dataset.width || '0';
        entry.target.style.width = width + '%';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  fills.forEach(fill => {
    if (prefersReducedMotion()) {
      fill.style.width = (fill.dataset.width || '0') + '%';
    } else {
      observer.observe(fill);
    }
  });
}

/* ═══════════════════════════════════════════
   7. FAQ ACCORDION
═══════════════════════════════════════════ */
function initFaq() {
  const items = qsa('.faq-item');
  if (!items.length) return;

  items.forEach(item => {
    const btn = qs('.faq-q', item);
    const answer = qs('.faq-a', item);
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all others
      items.forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          const otherBtn = qs('.faq-q', other);
          const otherAns = qs('.faq-a', other);
          otherBtn?.setAttribute('aria-expanded', 'false');
          if (otherAns) otherAns.hidden = true;
        }
      });

      // Toggle this one
      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
      answer.hidden = isOpen;
    });
  });
}

/* ═══════════════════════════════════════════
   8. PROJECT CARD SUBTLE HOVER (RAF-throttled)
   – soft lift, no tilt (keeps it readable on mobile)
═══════════════════════════════════════════ */
function initCardHover() {
  if (prefersReducedMotion()) return;

  // Cards already use CSS transform on hover.
  // This just ensures no JS is fighting CSS.
  // (tilt effect removed — it conflicts with card readability
  //  on touch devices and the brief text inside cards)
}

/* ═══════════════════════════════════════════
   8b. PROJECT FILTER BAR (work.html only)
   – filters .project-card by data-category /
     data-type against clicked .filter-btn
   – does nothing if no filter bar exists (index.html)
═══════════════════════════════════════════ */
function initFilters() {
  const filterBtns = qsa('.filter-btn');
  const cards = qsa('.project-card[data-category]');

  if (!filterBtns.length || !cards.length) return; // not on work.html

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Update active button state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Show/hide cards based on filter match
      cards.forEach(card => {
        const category = card.dataset.category;
        const type = card.dataset.type;
        const matches =
          filter === 'all' ||
          filter === category ||
          filter === type;

        card.classList.toggle('hidden-filtered', !matches);
      });
    });
  });
}


function initContactForm() {
  const form       = qs('form[name="contact"]');
  const submitBtn  = qs('#submitBtn');
  const submitText = qs('#submitText');
  const feedback   = qs('#formFeedback');

  if (!form || !submitBtn) return;

  // Field references
  const fields = {
    name:  { el: qs('#f-name'),    errEl: qs('#name-error'),  validate: v => v.trim().length >= 2 ? '' : 'Please enter your name.' },
    phone: { el: qs('#f-phone'),   errEl: qs('#phone-error'), validate: v => /^[6-9]\d{9}$/.test(v.replace(/\s/g,'')) ? '' : 'Please enter a valid 10-digit Indian mobile number.' },
  };

  // Inline validation — show error on blur, clear on focus
  Object.values(fields).forEach(({ el, errEl, validate }) => {
    if (!el || !errEl) return;

    el.addEventListener('blur', () => {
      const msg = validate(el.value);
      errEl.textContent = msg;
      el.classList.toggle('has-error', !!msg);
    });

    el.addEventListener('focus', () => {
      errEl.textContent = '';
      el.classList.remove('has-error');
    });

    el.addEventListener('input', () => {
      // Clear error while typing after an error was shown
      if (el.classList.contains('has-error')) {
        const msg = validate(el.value);
        if (!msg) {
          errEl.textContent = '';
          el.classList.remove('has-error');
        }
      }
    });
  });

  // Form submit
  form.addEventListener('submit', async e => {
    e.preventDefault();

    // Run all validations before submitting
    let hasErrors = false;
    Object.values(fields).forEach(({ el, errEl, validate }) => {
      if (!el || !errEl) return;
      const msg = validate(el.value);
      errEl.textContent = msg;
      el.classList.toggle('has-error', !!msg);
      if (msg) hasErrors = true;
    });

    if (hasErrors) {
      // Focus the first errored field
      const firstError = form.querySelector('.has-error');
      firstError?.focus();
      return;
    }

    // Build URL-encoded payload
    const payload = new URLSearchParams();
    payload.append('form-name', 'contact');
    new FormData(form).forEach((v, k) => payload.append(k, v));

    // Loading state
    submitBtn.disabled = true;
    if (submitText) submitText.textContent = 'Sending…';
    if (feedback) { feedback.textContent = ''; feedback.className = 'form-feedback'; }

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });

      if (!res.ok) throw new Error(`Status ${res.status}`);

      // Success
      if (feedback) {
        feedback.textContent = '✓ Message sent! I\'ll reply within 24 hours.';
        feedback.className = 'form-feedback success';
      }
      if (submitText) submitText.textContent = 'Sent!';
      submitBtn.style.background = '#25D366'; // green
      form.reset();

      // Reset after 6s
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.style.background = '';
        if (submitText) submitText.textContent = 'Send Message';
        if (feedback) { feedback.textContent = ''; feedback.className = 'form-feedback'; }
      }, 6000);

    } catch (err) {
      console.error('Form error:', err);
      if (feedback) {
        feedback.textContent = '⚠ Something went wrong. Please WhatsApp or email me directly.';
        feedback.className = 'form-feedback error';
      }
      if (submitText) submitText.textContent = 'Send Message';
      submitBtn.disabled = false;
    }
  });
}

/* ═══════════════════════════════════════════
   10. PAGE LOAD FADE-IN
═══════════════════════════════════════════ */
function initPageLoad() {
  if (prefersReducedMotion()) return;
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';

  if (document.readyState === 'complete') {
    document.body.style.opacity = '1';
  } else {
    window.addEventListener('load', () => {
      document.body.style.opacity = '1';
    });
  }
}

/* ═══════════════════════════════════════════
   INIT ALL
═══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initPageLoad();
  initNav();
  initMobileMenu();
  initSmoothScroll();
  initReveal();
  initCounters();
  initSkillBars();
  initFaq();
  initCardHover();
  initFilters();
  initContactForm();
});
