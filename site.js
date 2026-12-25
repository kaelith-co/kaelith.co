/* ==========================================================================
   KAELITH — Shared Interactive Behavior
   Handles nav scroll state, accessible mobile drawer, scroll reveals,
   universal keyboard/touch Lightbox, Gallery filtering, and Enquiry form.
   ========================================================================== */

(function () {
  'use strict';

  document.documentElement.classList.add('js-ready');

  // ── 1. Current Year ────────────────────────────────────────────────────
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = String(new Date().getFullYear());
  });

  // ── 2. Navbar Scroll State (only toggles on transparent home hero) ────
  const nav = document.getElementById('siteNav');
  if (nav && !nav.classList.contains('nav--solid')) {
    const syncNav = () => nav.classList.toggle('scrolled', window.scrollY > 48);
    syncNav();
    window.addEventListener('scroll', syncNav, { passive: true });
  }

  // ── 3. Accessible Mobile Navigation Drawer ─────────────────────────────
  const navToggle = document.getElementById('navToggle');
  const navDrawer = document.getElementById('navDrawer');

  function setDrawerOpen(open) {
    if (!navToggle || !navDrawer) return;
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    navDrawer.classList.toggle('open', open);
    navDrawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('nav-open', open);
    if (open) {
      const firstLink = navDrawer.querySelector('a');
      if (firstLink) firstLink.focus({ preventScroll: true });
    }
  }

  if (navToggle && navDrawer) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    navDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
        setDrawerOpen(false);
        navToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 920 && document.body.classList.contains('nav-open')) {
        setDrawerOpen(false);
      }
    }, { passive: true });
  }

  // ── 4. Safe Scroll Reveal (fail-safe so elements never stay hidden) ───
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if ('IntersectionObserver' in window) {
      const revObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

      reveals.forEach(el => revObs.observe(el));

      // Safety fallback after 1.6s for above-the-fold or short-viewport cases
      window.setTimeout(() => {
        reveals.forEach(el => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 1.15) {
            el.classList.add('visible');
          }
        });
      }, 1600);
    } else {
      reveals.forEach(el => el.classList.add('visible'));
    }
  }

  // ── 5. Universal Accessible Lightbox ───────────────────────────────────
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCounter = document.getElementById('lbCounter');
  const lbCaption = document.getElementById('lbCaption');
  const lbSub = document.getElementById('lbSub');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  let lbItems = [];
  let lbIdx = 0;
  let lastTrigger = null;

  function renderLightboxItem() {
    if (!lbItems.length || !lbImg) return;
    const item = lbItems[lbIdx];
    lbImg.src = item.src;
    lbImg.alt = item.alt || item.caption || 'Kaelith photograph';
    if (lbCounter) lbCounter.textContent = `${lbIdx + 1} / ${lbItems.length}`;
    if (lbCaption) lbCaption.textContent = item.caption || '';
    if (lbSub) lbSub.textContent = item.label || '';
    if (lbPrev) lbPrev.style.display = lbItems.length > 1 ? 'inline-flex' : 'none';
    if (lbNext) lbNext.style.display = lbItems.length > 1 ? 'inline-flex' : 'none';
  }

  function openLightbox(items, startIndex, triggerEl) {
    if (!lightbox || !items.length) return;
    lbItems = items;
    lbIdx = Math.max(0, Math.min(startIndex, items.length - 1));
    lastTrigger = triggerEl || document.activeElement;
    renderLightboxItem();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    if (lbClose) lbClose.focus({ preventScroll: true });
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus({ preventScroll: true });
    }
  }

  function stepLightbox(delta) {
    if (lbItems.length < 2) return;
    lbIdx = (lbIdx + delta + lbItems.length) % lbItems.length;
    renderLightboxItem();
  }

  if (lightbox) {
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
    if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));

    lightbox.addEventListener('click', e => {
      if (e.target === lightbox || e.target.classList.contains('lightbox__stage')) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', e => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });

    // Touch swipe support on mobile
    let touchStartX = null;
    lightbox.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0]?.clientX ?? null;
    }, { passive: true });
    lightbox.addEventListener('touchend', e => {
      if (touchStartX === null) return;
      const dx = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 48) stepLightbox(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  // Bind any static [data-lightbox-group] triggers (Home work grid + About photo)
  const homeTriggers = Array.from(document.querySelectorAll('[data-lightbox-item]'));
  if (homeTriggers.length && lightbox) {
    const homeItems = homeTriggers.map(el => ({
      src: el.dataset.src,
      alt: el.dataset.alt || '',
      caption: el.dataset.caption || '',
      label: el.dataset.label || '',
    }));
    homeTriggers.forEach((el, i) => {
      el.addEventListener('click', () => openLightbox(homeItems, i, el));
    });
  }

  // ── 6. Gallery Page Dynamic Filtering (all data synced with config.js) ──
  const galleryGrid = document.getElementById('galleryGrid');
  const filterBar = document.getElementById('filterBar');
  const galleryCount = document.getElementById('galleryCount');
  const featureTrigger = document.getElementById('featuredStudyTrigger');

  if (galleryGrid && filterBar && window.KAELITH) {
    const cfg = window.KAELITH;
    const catLabels = Object.fromEntries(cfg.galleryCategories.map(c => [c.id, c.label]));

    // Combine 7 new poetic 4:5 frames + 12 original portfolio works (deterministic curated order)
    const archiveItems = [
      ...cfg.newGallerySeries,
      ...cfg.portfolio,
    ];

    // Bind featured uncaptioned master plate (8th uploaded photo)
    if (featureTrigger && cfg.featuredStudy) {
      featureTrigger.addEventListener('click', () => {
        openLightbox([cfg.featuredStudy, ...cfg.newGallerySeries], 0, featureTrigger);
      });
    }

    // Build filter buttons from config
    let activeCat = 'all';

    function formatCount(n, catId) {
      const noun = n === 1 ? 'photograph' : 'photographs';
      if (catId === 'all') return `Showing ${n} ${noun}`;
      const label = catLabels[catId] || catId;
      return `${n} ${noun} in ${label}`;
    }

    const itemButtons = archiveItems.map((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gitem' + (item.isNew ? ' gitem--has-caption' : '');
      btn.dataset.index = String(idx);
      btn.dataset.cats = (item.categories || []).join(' ');
      btn.setAttribute('aria-label', `${item.caption} (${item.category})`);

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.alt;
      img.loading = idx < 6 ? 'eager' : 'lazy';
      img.decoding = 'async';

      if (item.isNew) {
        const badge = document.createElement('span');
        badge.className = 'gitem__badge';
        badge.textContent = 'New';
        btn.appendChild(badge);
      }

      const overlay = document.createElement('div');
      overlay.className = 'gitem__overlay';
      const catEl = document.createElement('span');
      catEl.className = 'gitem__cat';
      if (item.isNew) {
        catEl.textContent = `${item.category} · View`;
        overlay.appendChild(catEl);
      } else {
        catEl.textContent = item.category;
        const capEl = document.createElement('p');
        capEl.className = 'gitem__caption';
        capEl.textContent = item.caption;
        overlay.appendChild(catEl);
        overlay.appendChild(capEl);
      }

      btn.appendChild(img);
      btn.appendChild(overlay);

      btn.addEventListener('click', () => {
        const visibleList = archiveItems.filter(it =>
          activeCat === 'all' || (it.categories || []).includes(activeCat)
        );
        const mapped = visibleList.map(it => ({
          src: it.src,
          alt: it.alt,
          caption: it.caption,
          label: it.isNew ? `New Series · ${it.category}` : it.category,
        }));
        const pos = visibleList.findIndex(it => it.id === item.id);
        openLightbox(mapped, pos >= 0 ? pos : 0, btn);
      });

      galleryGrid.appendChild(btn);
      return btn;
    });

    function setFilter(catId) {
      activeCat = catId;
      filterBar.querySelectorAll('.filter-btn').forEach(b => {
        const isActive = b.dataset.cat === catId;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      let count = 0;
      itemButtons.forEach(el => {
        const cats = (el.dataset.cats || '').split(' ');
        const match = catId === 'all' || cats.includes(catId);
        el.hidden = !match;
        if (match) count++;
      });

      if (galleryCount) {
        galleryCount.textContent = formatCount(count, catId);
      }
    }

    cfg.galleryCategories.forEach(cat => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-btn' + (cat.id === 'all' ? ' active' : '');
      btn.dataset.cat = cat.id;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(cat.id === 'all'));
      btn.textContent = cat.label;
      btn.addEventListener('click', () => setFilter(cat.id));
      filterBar.appendChild(btn);
    });

    // Honor optional ?cat= query param (e.g. gallery.html?cat=new)
    const params = new URLSearchParams(window.location.search);
    const requestedCat = (params.get('cat') || '').toLowerCase();
    const initialCat = cfg.galleryCategories.some(c => c.id === requestedCat) ? requestedCat : 'all';
    setFilter(initialCat);
  }

  // ── 7. Enquiry Form Validation & EmailJS Submission ────────────────────
  const form = document.getElementById('queryForm');
  if (form && window.KAELITH) {
    const cfg = window.KAELITH;
    const btn = document.getElementById('qBtn');
    const btnText = document.getElementById('qBtnText');
    const statusEl = document.getElementById('qStatus');
    const serviceSelect = document.getElementById('q-service');

    // Pre-select service from ?service= query param (linked from Pricing cards)
    const urlService = new URLSearchParams(window.location.search).get('service');
    if (urlService && serviceSelect) {
      const match = Array.from(serviceSelect.options).find(
        opt => opt.value.toLowerCase() === urlService.toLowerCase()
      );
      if (match) serviceSelect.value = match.value;
    }

    // Initialize EmailJS safely if CDN loaded
    if (window.emailjs && typeof window.emailjs.init === 'function') {
      try {
        window.emailjs.init({ publicKey: cfg.emailjs.publicKey });
      } catch (err) {
        console.warn('EmailJS init warning:', err);
      }
    }

    function setFieldError(id, msg) {
      const input = document.getElementById(id);
      const errBox = document.getElementById(id + '-err');
      if (!input) return;
      input.classList.toggle('err', Boolean(msg));
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (errBox) errBox.textContent = msg || '';
    }

    function validateField(id) {
      const input = document.getElementById(id);
      if (!input) return true;
      const val = input.value.trim();

      if (id === 'q-name') {
        if (!val) { setFieldError(id, 'Please enter your name.'); return false; }
      }
      if (id === 'q-email') {
        if (!val) { setFieldError(id, 'Please enter your email address.'); return false; }
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
        if (!ok) { setFieldError(id, 'Please enter a valid email address.'); return false; }
      }
      if (id === 'q-service') {
        if (!val) { setFieldError(id, 'Please choose a service type.'); return false; }
      }
      if (id === 'q-message') {
        if (val.length < 10) {
          setFieldError(id, val ? 'Please add a few more details (at least 10 characters).' : 'Please tell me about your project.');
          return false;
        }
      }
      setFieldError(id, '');
      return true;
    }

    ['q-name', 'q-email', 'q-service', 'q-message'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', () => {
        if (el.classList.contains('err')) validateField(id);
      });
      el.addEventListener('blur', () => {
        if (el.value.trim()) validateField(id);
      });
    });

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const fields = ['q-name', 'q-email', 'q-service', 'q-message'];
      let firstInvalid = null;
      let allValid = true;
      fields.forEach(id => {
        const ok = validateField(id);
        if (!ok) {
          allValid = false;
          if (!firstInvalid) firstInvalid = document.getElementById(id);
        }
      });

      if (!allValid) {
        statusEl.className = 'qstatus fail';
        statusEl.textContent = 'Please fix the highlighted fields above before sending.';
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      btn.disabled = true;
      btnText.textContent = 'Sending…';
      statusEl.className = 'qstatus';
      statusEl.textContent = '';

      const emailVal = document.getElementById('q-email').value.trim();
      const payload = {
        from_name: document.getElementById('q-name').value.trim(),
        from_email: emailVal,
        phone: document.getElementById('q-phone').value.trim() || 'Not provided',
        service: document.getElementById('q-service').value,
        message: document.getElementById('q-message').value.trim(),
        to_email: cfg.contact.email,
        reply_to: emailVal,
      };

      try {
        if (!window.emailjs || typeof window.emailjs.send !== 'function') {
          throw new Error('Email service unavailable');
        }
        await window.emailjs.send(cfg.emailjs.serviceId, cfg.emailjs.templateId, payload);
        statusEl.className = 'qstatus success';
        statusEl.textContent = "Message sent. Thank you — I'll get back to you within 24 hours.";
        form.reset();
        fields.forEach(id => setFieldError(id, ''));
      } catch (err) {
        console.error('Enquiry send error:', err);
        statusEl.className = 'qstatus fail';
        statusEl.innerHTML =
          `Unable to send right now. Please email directly at <a href="mailto:${cfg.contact.email}">${cfg.contact.email}</a> ` +
          `or message on <a href="${cfg.contact.whatsappUrl}" target="_blank" rel="noopener noreferrer">WhatsApp</a>.`;
      } finally {
        btn.disabled = false;
        btnText.textContent = 'Send Message';
      }
    });
  }
})();
