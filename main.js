/* Agentics.Holdings — main.js
   No localStorage — in-memory state only
   ---------------------------------------- */

(function () {
  'use strict';

  /* ─── State ─────────────────────────────────────────────── */
  let isDark = true;       // default dark
  let activeCategory = 'all';
  let searchQuery = '';

  /* ─── Theme ──────────────────────────────────────────────── */
  function applyTheme(dark) {
    isDark = dark;
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    const btn = document.querySelector('[data-theme-toggle]');
    if (btn) {
      btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      btn.innerHTML = dark ? sunIcon() : moonIcon();
    }
  }

  function sunIcon() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1" x2="12" y2="3"/>
      <line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/>
      <line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>`;
  }

  function moonIcon() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>`;
  }

  /* ─── Mobile Nav ─────────────────────────────────────────── */
  function initMobileNav() {
    const hamburger = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-nav');
    const overlay = document.querySelector('.mobile-overlay');

    if (!hamburger || !mobileMenu) return;

    function openMenu() {
      mobileMenu.removeAttribute('hidden');
      mobileMenu.classList.add('open');
      if (overlay) overlay.classList.add('active');
      hamburger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      mobileMenu.classList.remove('open');
      if (overlay) overlay.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      // Re-hide after transition
      setTimeout(() => { if (!mobileMenu.classList.contains('open')) mobileMenu.setAttribute('hidden', ''); }, 300);
    }

    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('open');
      isOpen ? closeMenu() : openMenu();
    });

    if (overlay) overlay.addEventListener('click', closeMenu);

    // Close on nav link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Close on Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
    });
  }

  /* ─── Domain Search & Filter ─────────────────────────────── */
  function filterDomains() {
    const catSections = document.querySelectorAll('.cat-section');
    const noResults = document.getElementById('no-results');
    let visibleCount = 0;

    catSections.forEach(section => {
      const sectionCat = section.dataset.cat || '';
      const matchesCategory = activeCategory === 'all' || sectionCat === activeCategory;

      if (!matchesCategory && searchQuery === '') {
        // Category filter: hide whole section
        section.style.display = 'none';
        return;
      }

      // Show section, then filter individual cards by search
      section.style.display = '';
      const cards = section.querySelectorAll('.domain-card');

      cards.forEach(card => {
        const cardText = card.textContent.toLowerCase();
        const matchesSearch = searchQuery === '' || cardText.includes(searchQuery);
        const matchesCat = activeCategory === 'all' || sectionCat === activeCategory;

        if (matchesSearch && matchesCat) {
          card.style.display = '';
          card.classList.remove('hidden');
          visibleCount++;
        } else {
          card.style.display = 'none';
          card.classList.add('hidden');
        }
      });

      // If searching: hide section if no cards match
      if (searchQuery !== '') {
        const visible = section.querySelectorAll('.domain-card:not(.hidden)').length;
        section.style.display = visible === 0 ? 'none' : '';
      }
    });

    if (noResults) {
      noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }

    // Update count badge
    const countEl = document.getElementById('domain-count');
    if (countEl) {
      countEl.textContent = visibleCount + (visibleCount === 1 ? ' domain' : ' domains');
    }
  }

  function initDomainFilter() {
    // Category filter buttons — HTML uses data-filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.dataset.filter || 'all';
        filterDomains();
      });
    });

    // Live search
    const searchInput = document.getElementById('domain-search');
    if (searchInput) {
      searchInput.addEventListener('input', e => {
        searchQuery = e.target.value.trim().toLowerCase();
        filterDomains();
      });

      // Clear on Escape
      searchInput.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
          searchInput.value = '';
          searchQuery = '';
          filterDomains();
        }
      });
    }

    // Init count
    filterDomains();
  }

  /* ─── Contact Form ───────────────────────────────────────── */
  function initContactForm() {
    const forms = document.querySelectorAll('.contact-form');

    forms.forEach(form => {
      form.addEventListener('submit', function (e) {
        e.preventDefault();

        const nameEl = form.querySelector('[name="name"]');
        const emailEl = form.querySelector('[name="email"]');
        const subjectEl = form.querySelector('[name="subject"]');
        const messageEl = form.querySelector('[name="message"]');

        const name = nameEl ? nameEl.value.trim() : '';
        const email = emailEl ? emailEl.value.trim() : '';
        const subject = subjectEl ? subjectEl.value.trim() : 'Domain Inquiry';
        const message = messageEl ? messageEl.value.trim() : '';

        if (!name || !email || !message) {
          showFormStatus(form, 'Please fill in all required fields.', 'error');
          return;
        }

        const body = `Name: ${name}%0AEmail: ${email}%0A%0A${encodeURIComponent(message)}`;
        const mailtoLink = `mailto:hank@pym.ai?subject=${encodeURIComponent(subject)}&body=${body}`;

        // Show success state
        showFormStatus(form, 'Opening your email client…', 'success');

        setTimeout(() => {
          window.open(mailtoLink, '_blank');
          form.reset();
          hideFormStatus(form);
        }, 800);
      });
    });
  }

  function showFormStatus(form, message, type) {
    let status = form.querySelector('.form-status');
    if (!status) {
      status = document.createElement('div');
      status.className = 'form-status';
      form.appendChild(status);
    }
    status.textContent = message;
    status.className = 'form-status ' + type;
    status.style.display = 'block';
  }

  function hideFormStatus(form) {
    const status = form.querySelector('.form-status');
    if (status) {
      status.style.opacity = '0';
      setTimeout(() => { status.style.display = 'none'; status.style.opacity = '1'; }, 600);
    }
  }

  /* ─── Scroll Reveal ──────────────────────────────────────── */
  function initScrollReveal() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Immediately reveal any .reveal elements already in the viewport (hero)
    function revealEl(el) {
      el.classList.add('revealed', 'visible');
    }

    if (prefersReduced || !('IntersectionObserver' in window)) {
      // Reveal everything at once
      document.querySelectorAll('.reveal').forEach(revealEl);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealEl(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => {
      // Immediately reveal if already in viewport (above-fold hero content)
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        revealEl(el);
      } else {
        observer.observe(el);
      }
    });
  }

  /* ─── Stats Counter Animation ────────────────────────────── */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target || el.textContent, 10);
    if (isNaN(target)) return;
    const duration = 1400;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  function initCounters() {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-counter]').forEach(el => {
      el.dataset.target = el.textContent.replace(/,/g, '');
      observer.observe(el);
    });
  }

  /* ─── Smooth Scroll ──────────────────────────────────────── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        const navH = document.querySelector('.nav') ? document.querySelector('.nav').offsetHeight : 80;
        const top = target.getBoundingClientRect().top + window.scrollY - navH - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  /* ─── Nav Scroll Behavior ────────────────────────────────── */
  function initNavScroll() {
    const nav = document.querySelector('.nav');
    if (!nav) return;

    let lastY = window.scrollY;

    window.addEventListener('scroll', () => {
      const currentY = window.scrollY;
      if (currentY > 80) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
      lastY = currentY;
    }, { passive: true });
  }

  /* ─── Blog "Load More" ───────────────────────────────────── */
  function initBlogLoadMore() {
    const btn = document.getElementById('load-more-btn');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const hidden = document.querySelectorAll('.blog-card.initially-hidden');
      hidden.forEach(card => {
        card.classList.remove('initially-hidden');
        card.style.display = '';
      });
      btn.style.display = 'none';
    });
  }

  /* ─── Domain Card Hover (tilt effect) ───────────────────── */
  function initCardTilt() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    document.querySelectorAll('.domain-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateZ(4px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ─── Copy Domain Name ───────────────────────────────────── */
  function initDomainCopy() {
    document.querySelectorAll('.domain-copy-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        const domain = btn.dataset.domain;
        if (!domain) return;

        navigator.clipboard.writeText(domain).then(() => {
          const orig = btn.innerHTML;
          btn.innerHTML = '✓';
          btn.classList.add('copied');
          setTimeout(() => {
            btn.innerHTML = orig;
            btn.classList.remove('copied');
          }, 1500);
        }).catch(() => {
          // Fallback for non-https
          const ta = document.createElement('textarea');
          ta.value = domain;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        });
      });
    });
  }

  /* ─── Scroll-to-Top Button ───────────────────────────────── */
  function initScrollTop() {
    const btn = document.getElementById('scroll-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ─── Active Nav Link Highlight ──────────────────────────── */
  function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { threshold: 0.3 });

    sections.forEach(s => observer.observe(s));
  }

  /* ─── Init ───────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    // Theme
    applyTheme(true);
    const themeBtn = document.querySelector('[data-theme-toggle]');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => applyTheme(!isDark));
    }

    initMobileNav();
    initDomainFilter();
    initContactForm();
    initScrollReveal();
    initCounters();
    initSmoothScroll();
    initNavScroll();
    initBlogLoadMore();
    initCardTilt();
    initDomainCopy();
    initScrollTop();
    initActiveNav();
  });

})();
