/* ══════════════════════════════════════════════════════
   LELY KARIMAH — PORTFOLIO
   script.js — All Interactions
   Feminine Pink Chrome Y2K
   ══════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────────────────────
   1. UTILITY
───────────────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ─────────────────────────────────────────────────────
   2. SCROLL PROGRESS BAR
───────────────────────────────────────────────────── */
function initScrollProgress() {
  const bar = $('#scrollProgress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop  = window.scrollY;
    const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    const pct        = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width  = `${pct}%`;
  }, { passive: true });
}

/* ─────────────────────────────────────────────────────
   3. STICKY NAVBAR
───────────────────────────────────────────────────── */
function initNavbar() {
  const navbar = $('#navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ─────────────────────────────────────────────────────
   4. ACTIVE NAV LINK (Intersection Observer)
───────────────────────────────────────────────────── */
function initActiveNav() {
  const sections = $$('main section[id]');
  const links    = $$('.nav-link');
  if (!sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const link = $(`a[href="#${entry.target.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(s => observer.observe(s));
}

/* ─────────────────────────────────────────────────────
   5. HAMBURGER MENU
───────────────────────────────────────────────────── */
function initHamburger() {
  const btn   = $('#hamburger');
  const links = $('#navLinks');
  if (!btn || !links) return;

  const toggle = (force) => {
    const open = force !== undefined ? force : !links.classList.contains('open');
    links.classList.toggle('open', open);
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  };

  btn.addEventListener('click', () => toggle());

  // Close when a nav link is clicked
  $$('.nav-link').forEach(link => {
    link.addEventListener('click', () => toggle(false));
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !links.contains(e.target)) {
      toggle(false);
    }
  });

  // ESC to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggle(false);
  });
}

/* ─────────────────────────────────────────────────────
   6. SMOOTH SCROLL
───────────────────────────────────────────────────── */
function initSmoothScroll() {
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id  = anchor.getAttribute('href');
      if (!id || id === '#') {
        e.preventDefault();
        return;
      }
      const el  = $(id);
      if (!el) return;
      e.preventDefault();

      const navH   = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68;
      const offset = el.getBoundingClientRect().top + window.scrollY - navH;

      window.scrollTo({ top: offset, behavior: prefersReducedMotion ? 'instant' : 'smooth' });
    });
  });
}

/* ─────────────────────────────────────────────────────
   7. SCROLL REVEAL (IntersectionObserver)
───────────────────────────────────────────────────── */
function initScrollReveal() {
  if (prefersReducedMotion) return;

  const els = $$('.reveal, .reveal-left, .reveal-right');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings inside same parent
        const siblings = $$('.reveal, .reveal-left, .reveal-right', entry.target.parentElement);
        const idx = siblings.indexOf(entry.target);
        const delay = Math.min(idx * 80, 320);

        setTimeout(() => {
          entry.target.classList.add('in-view');
        }, delay);

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

/* ─────────────────────────────────────────────────────
   8. PARALLAX DECORATION ELEMENTS
───────────────────────────────────────────────────── */
function initParallax() {
  if (prefersReducedMotion) return;

  const els = $$('[data-parallax]');
  if (!els.length) return;

  let ticking = false;

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      els.forEach(el => {
        const speed  = parseFloat(el.dataset.parallax) || 0.03;
        const rect   = el.parentElement.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const offset = (window.innerHeight / 2 - center) * speed;
        el.style.transform = `translateY(${offset}px)`;
      });
      ticking = false;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ─────────────────────────────────────────────────────
   9. PROJECT MODALS
───────────────────────────────────────────────────── */
function initModals() {
  const triggers   = $$('[data-modal]');
  const overlays   = $$('.modal-overlay');
  const closebtns  = $$('.modal-close');

  const openModal = (id) => {
    const overlay = $(`#${id}`);
    if (!overlay) return;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Focus close button
    const closeBtn = overlay.querySelector('.modal-close');
    if (closeBtn) setTimeout(() => closeBtn.focus(), 100);
  };

  const closeModal = (overlay) => {
    if (!overlay) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const closeAll = () => overlays.forEach(closeModal);

  triggers.forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.modal));
  });

  closebtns.forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.closest('.modal-overlay')));
  });

  overlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal(overlay);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}

/* ─────────────────────────────────────────────────────
   10. GALLERY FILTER
───────────────────────────────────────────────────── */
function initGalleryFilter() {
  const btns  = $$('.gal-btn');
  const items = $$('.gal-item');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      items.forEach(item => {
        const match = filter === 'all' || item.dataset.cat === filter;
        item.classList.toggle('hidden', !match);
      });
    });
  });
}

/* ─────────────────────────────────────────────────────
   11. GALLERY LIGHTBOX
───────────────────────────────────────────────────── */
function initLightbox() {
  const lightbox  = $('#lightbox');
   const lbImg     = $('#lbImg');
   const lbCap     = $('#lbCap');
   const lbDesc    = $('#lbDesc');
  const lbClose   = $('#lbClose');
  if (!lightbox) return;

   const openLb = (src, caption, description) => {
     lbImg.src = src;
     lbImg.alt = caption || '';
     if (lbCap) lbCap.textContent = caption || '';
     if (lbDesc) lbDesc.textContent = description || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lbClose) setTimeout(() => lbClose.focus(), 100);
  };

  const closeLb = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    // Clear src to stop any loading
     setTimeout(() => { lbImg.src = ''; }, 300);
     if (lbDesc) lbDesc.textContent = '';
  };

  // Click on gallery polaroid opens lightbox
  $$('.gal-polaroid').forEach(pol => {
    pol.addEventListener('click', () => {
      const ph      = pol.querySelector('.gal-ph');
       const cap     = pol.querySelector('.gal-cap');
       const capText = cap ? cap.textContent.trim() : '';
       const description = pol.closest('.gal-item')?.dataset.description || '';

      // If a real <img> exists inside
      const img = pol.querySelector('img');
      if (img) {
         openLb(img.src, capText, description);
        return;
      }
      // Otherwise use placeholder info
      const icon  = ph ? ph.querySelector('.gal-ph-icon')?.textContent || '' : '';
      const label = ph ? ph.querySelector('.gal-ph-label')?.textContent || '' : '';
      // For placeholders: show a simple info message
      lbImg.src = '';
      lbImg.alt = label;
       if (lbCap) lbCap.textContent = `${icon}  ${capText || label}  — Replace with real photo`;
       if (lbDesc) lbDesc.textContent = description;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLb);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLb(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLb();
  });
}

/* ─────────────────────────────────────────────────────
   12. MARQUEE — pause on hover
───────────────────────────────────────────────────── */
function initMarquee() {
  if (prefersReducedMotion) return;

  $$('.marquee-track').forEach(track => {
    track.parentElement.addEventListener('mouseenter', () => {
      track.style.animationPlayState = 'paused';
    });
    track.parentElement.addEventListener('mouseleave', () => {
      track.style.animationPlayState = 'running';
    });
  });
}

/* ─────────────────────────────────────────────────────
   13. SKILL CARDS — stagger hover ripple
───────────────────────────────────────────────────── */
function initSkillCards() {
  $$('.skill-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 20}ms`;
  });
}

/* ─────────────────────────────────────────────────────
   14. INIT ALL
───────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initNavbar();
  initActiveNav();
  initHamburger();
  initSmoothScroll();
  initScrollReveal();
  initParallax();
  initModals();
  initGalleryFilter();
  initLightbox();
  initMarquee();
  initSkillCards();

  console.log(
     '%cLely Karimah Portfolio — Editorial Cover',
     'color: #5B426C; font-family: sans-serif; font-size: 14px; font-weight: bold;'
  );
});
