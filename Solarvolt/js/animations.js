/* =====================
   ANIMATIONS.JS
   SolarVolt — Enhanced Scroll & Visual Effects
   ===================== */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* ─── Parallax on hero sun ─── */
  const heroSun  = document.querySelector('.hero__sun');
  const heroRays = document.querySelector('.hero__rays');
  const heroGrid = document.querySelector('.hero__grid');

  if (heroSun) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const rate = scrollY * 0.25;
          heroSun.style.transform  = `translateY(${rate}px)`;
          heroRays.style.transform = `translateY(${rate * 0.6}px) rotate(${scrollY * 0.02}deg)`;
          heroGrid.style.transform = `translateY(${rate * 0.1}px)`;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ─── Step number highlight on scroll ─── */
  const steps = document.querySelectorAll('.step');
  if (steps.length && 'IntersectionObserver' in window) {
    const stepObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const numEl = entry.target.querySelector('.step__number');
        if (!numEl) return;
        if (entry.isIntersecting) {
          numEl.style.color = 'var(--col-gold)';
          numEl.style.borderRightColor = 'var(--col-gold)';
        } else {
          numEl.style.color = '';
          numEl.style.borderRightColor = '';
        }
      });
    }, { threshold: 0.6 });
    steps.forEach(s => stepObserver.observe(s));
  }

  /* ─── Panel cell shimmer on hover ─── */
  const panelCells = document.querySelectorAll('.panel-cell');
  panelCells.forEach((cell, i) => {
    cell.style.transitionDelay = `${i * 40}ms`;
    cell.addEventListener('mouseenter', () => {
      cell.style.background = 'linear-gradient(135deg, rgba(245,166,35,0.12), rgba(245,166,35,0.04))';
      cell.style.borderColor = 'rgba(245,166,35,0.5)';
    });
    cell.addEventListener('mouseleave', () => {
      cell.style.background = '';
      cell.style.borderColor = '';
    });
  });

  /* ─── Product card tilt effect ─── */
  const productCards = document.querySelectorAll('.product-card');
  productCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect  = card.getBoundingClientRect();
      const cx    = rect.left + rect.width / 2;
      const cy    = rect.top  + rect.height / 2;
      const dx    = (e.clientX - cx) / (rect.width / 2);
      const dy    = (e.clientY - cy) / (rect.height / 2);
      const tiltX = dy * -4;
      const tiltY = dx * 4;
      card.style.transform    = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
      card.style.transition   = 'transform 0.1s ease, box-shadow 0.3s ease';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform  = '';
      card.style.transition = 'transform 0.4s ease, box-shadow 0.4s ease';
    });
  });

  /* ─── Add-on cards stagger on reveal ─── */
  const addonCards = document.querySelectorAll('.addon-card');
  if (addonCards.length && 'IntersectionObserver' in window) {
    const addonObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          addonCards.forEach((card, i) => {
            setTimeout(() => {
              card.style.opacity   = '1';
              card.style.transform = 'translateY(0)';
            }, i * 80);
          });
          addonObserver.disconnect();
        }
      });
    }, { threshold: 0.2 });

    // Initial hidden state
    addonCards.forEach(card => {
      card.style.opacity   = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    if (addonCards[0]) addonObserver.observe(addonCards[0].closest('section') || addonCards[0]);
  }

  /* ─── Incentive card counter animate ─── */
  const incentivePcts = document.querySelectorAll('.incentive-pct');
  if (incentivePcts.length && 'IntersectionObserver' in window) {
    const incObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animation = 'fade-in-up 0.5s ease both';
          incObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    incentivePcts.forEach(el => incObserver.observe(el));
  }

  /* ─── Cursor glow effect (desktop only) ─── */
  if (window.matchMedia('(pointer: fine)').matches) {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position: fixed;
      pointer-events: none;
      z-index: 9998;
      width: 320px;
      height: 320px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(245,166,35,0.04) 0%, transparent 70%);
      transform: translate(-50%, -50%);
      transition: opacity 0.3s ease;
      mix-blend-mode: screen;
    `;
    document.body.appendChild(glow);

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;
    let rafId;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateGlow() {
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      glow.style.left = glowX + 'px';
      glow.style.top  = glowY + 'px';
      rafId = requestAnimationFrame(animateGlow);
    }

    animateGlow();

    // Hide glow when mouse leaves window
    document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
    document.addEventListener('mouseenter', () => { glow.style.opacity = '1'; });
  }

  /* ─── Footer social link hover ─── */
  const socialLinks = document.querySelectorAll('.footer__social a');
  socialLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
      link.style.transform = 'scale(1.15) rotate(5deg)';
    });
    link.addEventListener('mouseleave', () => {
      link.style.transform = '';
    });
    link.style.transition = 'all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)';
  });

});
