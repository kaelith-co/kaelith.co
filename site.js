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

  // ── Desktop navigation: persistent sliding active-page indicator ──────
  if (nav) {
    const linkList = nav.querySelector('.nav__links');
    if (linkList) {
      const links = Array.from(linkList.querySelectorAll('a[href]'));
      const pageKey = pathname => { const clean = pathname.replace(/\/+$/, ''); const last = clean.split('/').pop() || ''; return (!last || last === 'kaelith.co') ? 'index' : last.replace(/\.html$/, ''); };
      const currentPath = pageKey(window.location.pathname);
      let activeLink = links.find(link => {
        const target = pageKey(new URL(link.href, window.location.href).pathname);
        return target === currentPath;
      });
      links.forEach(link => {
        const target = pageKey(new URL(link.href, window.location.href).pathname);
        const isCurrent = target === currentPath;
        if (isCurrent) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
        link.classList.toggle('active', isCurrent);
      });

      if (activeLink && window.innerWidth > 920) {
        const indicator = document.createElement('span');
        indicator.className = 'nav__indicator';
        indicator.setAttribute('aria-hidden', 'true');
        linkList.appendChild(indicator);

        const positionIndicator = (link, animate = true) => {
          const listRect = linkList.getBoundingClientRect();
          const linkRect = link.getBoundingClientRect();
          indicator.style.width = linkRect.width + 'px';
          indicator.style.transform = 'translateX(' + (linkRect.left - listRect.left) + 'px)';
          indicator.style.opacity = '1';
          if (!animate) indicator.style.transition = 'none';
          else indicator.style.removeProperty('transition');
        };

        let origin = null;
        try {
          origin = JSON.parse(sessionStorage.getItem('kaelith-nav-origin') || 'null');
          sessionStorage.removeItem('kaelith-nav-origin');
        } catch (_) {}

        if (origin && Number.isFinite(origin.left) && Number.isFinite(origin.width)) {
          indicator.style.transition = 'none';
          indicator.style.width = origin.width + 'px';
          indicator.style.transform = 'translateX(' + origin.left + 'px)';
          indicator.style.opacity = '1';
          requestAnimationFrame(() => requestAnimationFrame(() => positionIndicator(activeLink, true)));
        } else {
          positionIndicator(activeLink, false);
          requestAnimationFrame(() => indicator.style.removeProperty('transition'));
        }

        links.forEach(link => {
          link.addEventListener('click', () => {
            const listRect = linkList.getBoundingClientRect();
            const rect = link.getBoundingClientRect();
            try {
              sessionStorage.setItem('kaelith-nav-origin', JSON.stringify({
                left: rect.left - listRect.left,
                width: rect.width
              }));
            } catch (_) {}
          });
        });

        window.addEventListener('resize', () => {
          if (window.innerWidth > 920) positionIndicator(activeLink, false);
          else indicator.style.opacity = '0';
        }, { passive: true });
      }
    }
  }

  // ── Home hero slideshow: defer secondary images until after first paint ──
  const heroSlides = Array.from(document.querySelectorAll('.hero__slide'));
  if (heroSlides.length > 1) {
    let activeSlide = 0;
    let slideshowTimer = null;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const loadHeroSlide = slide => new Promise(resolve => {
      if (!slide) return resolve(false);
      if (slide.complete && slide.naturalWidth > 0) return resolve(true);
      const source = slide.dataset.src;
      if (!source) return resolve(slide.complete && slide.naturalWidth > 0);
      slide.addEventListener('load', () => resolve(true), { once: true });
      slide.addEventListener('error', () => {
        slide.classList.add('slide-unavailable');
        resolve(false);
      }, { once: true });
      slide.src = source;
      delete slide.dataset.src;
    });

    const scheduleNextSlide = () => {
      if (reducedMotion) return;
      window.clearTimeout(slideshowTimer);
      slideshowTimer = window.setTimeout(async () => {
        if (document.hidden) return scheduleNextSlide();
        const nextIndex = (activeSlide + 1) % heroSlides.length;
        const nextSlide = heroSlides[nextIndex];
        const loaded = await loadHeroSlide(nextSlide);
        if (loaded) {
          heroSlides[activeSlide].classList.remove('is-active');
          activeSlide = nextIndex;
          nextSlide.classList.add('is-active');
        }
        scheduleNextSlide();
      }, 6200);
    };

    // Keep the first hero image as the only eager image. Load the next frame
    // after the page load so it cannot compete with the initial LCP resource.
    window.addEventListener('load', () => {
      window.setTimeout(() => loadHeroSlide(heroSlides[1]), 1200);
      scheduleNextSlide();
    }, { once: true });
  }

  // ── 3. Accessible Mobile Navigation Drawer ─────────────────────────────
  const navToggle = document.getElementById('navToggle');
  const navDrawer = document.getElementById('navDrawer');
  const navBackdrop = document.getElementById('navBackdrop');

  function setDrawerOpen(open) {
    if (!navToggle || !navDrawer) return;
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    navDrawer.classList.toggle('open', open);
    navDrawer.setAttribute('aria-hidden', String(!open));
    if (navBackdrop) { navBackdrop.classList.toggle('open', open); navBackdrop.setAttribute('aria-hidden', String(!open)); }
    document.body.classList.toggle('nav-open', open);
    if (open) {
      const firstLink = navDrawer.querySelector('a');
      if (firstLink) firstLink.focus({ preventScroll: true });
    }
  }

  if (navToggle && navDrawer) {
    if (navBackdrop) navBackdrop.addEventListener('click', () => setDrawerOpen(false));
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

    // Keep the feature counters synced to the same source data as the gallery.
    const newUploadCount = (cfg.featuredStudy ? 1 : 0) +
      cfg.newGallerySeries.filter(item => item.isNew).length;
    const archivePlateCount = archiveItems.length;
    const categoryCount = cfg.galleryCategories.filter(category => category.id !== 'all').length;
    const statValues = {
      new: newUploadCount,
      archive: archivePlateCount,
      categories: categoryCount,
    };
    document.querySelectorAll('[data-gallery-stat]').forEach(stat => {
      const value = statValues[stat.dataset.galleryStat];
      if (Number.isFinite(value)) stat.textContent = String(value);
    });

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
      const honeypot = document.getElementById('q-website');
      if (honeypot && honeypot.value.trim() !== '') {
        statusEl.className = 'qstatus success';
        statusEl.textContent = "Message sent. Thank you — I'll get back to you within 24 hours.";
        form.reset();
        return;
      }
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

  // ── 8. Journal Page Dynamic Rendering & Article Reader ──────────────────
  const journalIndexView = document.getElementById('journalIndexView');
  const journalArticleView = document.getElementById('journalArticleView');
  const journalFeatured = document.getElementById('journalFeatured');
  const journalGrid = document.getElementById('journalGrid');
  const journalFilterBar = document.getElementById('journalFilterBar');
  const journalCount = document.getElementById('journalCount');
  const journalArticleBody = document.getElementById('journalArticleBody');

  if (journalIndexView && journalArticleView && window.KAELITH && Array.isArray(window.KAELITH.journalPosts)) {
    const cfg = window.KAELITH;
    const posts = cfg.journalPosts;

    // Only allow simple, lowercase article slugs when building local URLs.
    function journalPath(slug) {
      if (typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        return '/kaelith.co/journal/';
      }
      return `/kaelith.co/journal/${encodeURIComponent(slug)}/`;
    }
    const categories = cfg.journalCategories || [{ id: 'all', label: 'All Stories' }];
    const catLabels = Object.fromEntries(categories.map(c => [c.id, c.label]));
    const defaultTitle = document.title;

    function createMetaRow(post) {
      const meta = document.createElement('div');
      meta.className = 'journal-meta';
      meta.innerHTML =
        `<span>${post.categoryLabel}</span>` +
        `<span class="journal-meta__sep" aria-hidden="true">·</span>` +
        `<span class="journal-meta__muted">${post.dateDisplay}</span>` +
        `<span class="journal-meta__sep" aria-hidden="true">·</span>` +
        `<span class="journal-meta__muted">${post.readTime}</span>`;
      return meta;
    }

    function openPost(slug, pushState = true) {
      const idx = posts.findIndex(p => p.slug === slug);
      if (idx === -1) {
        showIndex(pushState);
        return;
      }
      const post = posts[idx];
      if (pushState) {
        const url = new URL(window.location.href);
        url.searchParams.set('post', post.slug);
        window.history.pushState({ post: post.slug }, '', url);
      }

      document.title = `${post.title} — Kaelith Journal`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', post.subtitle);

      journalIndexView.hidden = true;
      journalArticleView.hidden = false;
      journalArticleBody.innerHTML = '';

      // Back link
      const backLink = document.createElement('a');
      backLink.href = '/kaelith.co/journal/';
      backLink.className = 'journal-back';
      backLink.innerHTML = '<span aria-hidden="true">←</span> All Stories';
      backLink.addEventListener('click', e => {
        e.preventDefault();
        showIndex(true);
      });
      journalArticleBody.appendChild(backLink);

      // Header
      const header = document.createElement('header');
      header.className = 'journal-article__header';
      header.appendChild(createMetaRow(post));
      const h1 = document.createElement('h1');
      h1.className = 'journal-article__title';
      h1.textContent = post.title;
      const lead = document.createElement('p');
      lead.className = 'journal-article__lead';
      lead.textContent = post.subtitle;
      header.appendChild(h1);
      header.appendChild(lead);
      journalArticleBody.appendChild(header);

      // Hero image
      const articleImages = [];
      const heroWrap = document.createElement('figure');
      heroWrap.className = 'journal-article__hero';
      const heroImg = document.createElement('img');
      heroImg.src = post.cover;
      heroImg.alt = post.coverAlt || post.title;
      heroWrap.appendChild(heroImg);
      const heroIndex = articleImages.length;
      articleImages.push({ src: post.cover, alt: post.coverAlt || post.title, caption: post.title, label: post.categoryLabel });
      heroImg.addEventListener('click', () => openLightbox(articleImages, heroIndex, heroImg));
      journalArticleBody.appendChild(heroWrap);

      // Frame notes metadata strip
      if (post.frameNotes) {
        const dl = document.createElement('dl');
        dl.className = 'journal-frame-notes';
        [
          ['Series', post.frameNotes.series],
          ['Mood & Tone', post.frameNotes.mood],
          ['Focus', post.frameNotes.focus],
        ].forEach(([dtText, ddText]) => {
          if (!ddText) return;
          const wrap = document.createElement('div');
          const dt = document.createElement('dt');
          dt.textContent = dtText;
          const dd = document.createElement('dd');
          dd.textContent = ddText;
          wrap.appendChild(dt);
          wrap.appendChild(dd);
          dl.appendChild(wrap);
        });
        journalArticleBody.appendChild(dl);
      }

      // Body blocks
      const prose = document.createElement('div');
      prose.className = 'journal-prose';
      (post.content || []).forEach(block => {
        if (block.type === 'p') {
          const p = document.createElement('p');
          p.textContent = block.text;
          prose.appendChild(p);
        } else if (block.type === 'h2') {
          const h2 = document.createElement('h2');
          h2.textContent = block.text;
          prose.appendChild(h2);
        } else if (block.type === 'quote') {
          const bq = document.createElement('blockquote');
          bq.className = 'journal-quote';
          bq.textContent = block.text;
          prose.appendChild(bq);
        } else if (block.type === 'image') {
          const fig = document.createElement('figure');
          fig.className = 'journal-figure';
          const img = document.createElement('img');
          img.src = block.src;
          img.alt = block.alt || '';
          img.loading = 'lazy';
          img.decoding = 'async';
          const imgIdx = articleImages.length;
          articleImages.push({ src: block.src, alt: block.alt || '', caption: block.caption || '', label: post.title });
          img.addEventListener('click', () => openLightbox(articleImages, imgIdx, img));
          fig.appendChild(img);
          if (block.caption) {
            const cap = document.createElement('figcaption');
            cap.textContent = block.caption;
            fig.appendChild(cap);
          }
          prose.appendChild(fig);
        } else if (block.type === 'note') {
          const note = document.createElement('aside');
          note.className = 'journal-note';
          const nt = document.createElement('span');
          nt.className = 'journal-note__title';
          nt.textContent = block.title || 'Field Note';
          const np = document.createElement('p');
          np.textContent = block.text;
          note.appendChild(nt);
          note.appendChild(np);
          prose.appendChild(note);
        }
      });
      journalArticleBody.appendChild(prose);

      // Prev / Next navigation
      if (posts.length > 1) {
        const prev = posts[(idx - 1 + posts.length) % posts.length];
        const next = posts[(idx + 1) % posts.length];
        const navWrap = document.createElement('nav');
        navWrap.className = 'journal-nav-posts';
        navWrap.setAttribute('aria-label', 'More stories');

        const prevLink = document.createElement('a');
        prevLink.href = journalPath(prev.slug);
        prevLink.className = 'journal-nav-post';
        prevLink.innerHTML = `<span>← Previous Story</span><strong>${prev.title}</strong>`;
        prevLink.addEventListener('click', e => {
          e.preventDefault();
          openPost(prev.slug, true);
        });

        const nextLink = document.createElement('a');
        nextLink.href = journalPath(next.slug);
        nextLink.className = 'journal-nav-post journal-nav-post--next';
        nextLink.innerHTML = `<span>Next Story →</span><strong>${next.title}</strong>`;
        nextLink.addEventListener('click', e => {
          e.preventDefault();
          openPost(next.slug, true);
        });

        navWrap.appendChild(prevLink);
        navWrap.appendChild(nextLink);
        journalArticleBody.appendChild(navWrap);
      }

      // CTA band
      const cta = document.createElement('div');
      cta.className = 'gallery-cta-band';
      cta.innerHTML =
        '<div><h2>Enjoyed the story behind the frame?</h2>' +
        '<p>Browse the full visual archive or reach out to book a session or remote color grading.</p></div>' +
        '<a href="/kaelith.co/contact/" class="btn btn--primary">Send an Enquiry <span class="btn__arrow" aria-hidden="true">→</span></a>';
      journalArticleBody.appendChild(cta);

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function showIndex(pushState = true) {
      if (pushState) {
        const url = new URL(window.location.href);
        url.searchParams.delete('post');
        window.history.pushState({}, '', url);
      }
      document.title = defaultTitle;
      journalArticleView.hidden = true;
      journalIndexView.hidden = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Render featured story
    const featured = posts.find(p => p.featured) || posts[0];
    if (journalFeatured && featured) {
      const card = document.createElement('article');
      card.className = 'journal-featured';
      const media = document.createElement('a');
      media.href = journalPath(featured.slug);
      media.className = 'journal-featured__media';
      media.setAttribute('aria-label', `Read featured story: ${featured.title}`);
      media.innerHTML = `<img src="${featured.cover}" alt="${featured.coverAlt || featured.title}" fetchpriority="high" />`;

      const body = document.createElement('div');
      body.className = 'journal-featured__body';
      const label = document.createElement('span');
      label.className = 'section-label';
      label.textContent = 'Featured Story';
      const h2 = document.createElement('h2');
      h2.className = 'journal-featured__title';
      h2.textContent = featured.title;
      const sub = document.createElement('p');
      sub.className = 'journal-featured__subtitle';
      sub.textContent = featured.subtitle;
      const readBtn = document.createElement('a');
      readBtn.href = journalPath(featured.slug);
      readBtn.className = 'btn btn--primary';
      readBtn.style.alignSelf = 'flex-start';
      readBtn.innerHTML = 'Read Story <span class="btn__arrow" aria-hidden="true">→</span>';

      body.appendChild(label);
      body.appendChild(createMetaRow(featured));
      body.appendChild(h2);
      body.appendChild(sub);
      body.appendChild(readBtn);
      card.appendChild(media);
      card.appendChild(body);
      journalFeatured.appendChild(card);
    }

    // Render all stories grid
    const cardEls = journalGrid && journalGrid.querySelector('.journal-card')
      ? Array.from(journalGrid.querySelectorAll('.journal-card'))
      : posts.map(post => {
      const card = document.createElement('article');
      card.className = 'journal-card';
      card.dataset.cat = post.category;

      const linkHandler = null;

      const media = document.createElement('a');
      media.href = journalPath(post.slug);
      media.className = 'journal-card__media';
      media.innerHTML = `<img src="${post.cover}" alt="${post.coverAlt || post.title}" loading="lazy" decoding="async" />`;

      const body = document.createElement('div');
      body.className = 'journal-card__body';
      const tag = document.createElement('span');
      tag.className = 'journal-meta';
      tag.textContent = post.categoryLabel;
      const titleLink = document.createElement('a');
      titleLink.href = journalPath(post.slug);
      const h3 = document.createElement('h3');
      h3.className = 'journal-card__title';
      h3.textContent = post.title;
      titleLink.appendChild(h3);
      const excerpt = document.createElement('p');
      excerpt.className = 'journal-card__excerpt';
      excerpt.textContent = post.subtitle;

      const footer = document.createElement('div');
      footer.className = 'journal-card__footer';
      const dateSpan = document.createElement('span');
      dateSpan.textContent = post.readTime;
      const readLink = document.createElement('a');
      readLink.href = journalPath(post.slug);
      readLink.className = 'journal-card__read';
      readLink.textContent = 'Read →';
      footer.appendChild(dateSpan);
      footer.appendChild(readLink);

      body.appendChild(tag);
      body.appendChild(titleLink);
      body.appendChild(excerpt);
      body.appendChild(footer);
      card.appendChild(media);
      card.appendChild(body);
      if (journalGrid) journalGrid.appendChild(card);
      return card;
    });

    function setJournalFilter(catId) {
      if (journalFilterBar) {
        journalFilterBar.querySelectorAll('.filter-btn').forEach(b => {
          const isActive = b.dataset.cat === catId;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-selected', String(isActive));
        });
      }
      let count = 0;
      cardEls.forEach(el => {
        const match = catId === 'all' || el.dataset.cat === catId;
        el.hidden = !match;
        if (match) count++;
      });
      if (journalCount) {
        const noun = count === 1 ? 'story' : 'stories';
        journalCount.textContent =
          catId === 'all'
            ? `Showing ${count} ${noun}`
            : `${count} ${noun} in ${catLabels[catId] || catId}`;
      }
    }

    if (journalFilterBar) {
      categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'filter-btn' + (cat.id === 'all' ? ' active' : '');
        btn.dataset.cat = cat.id;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(cat.id === 'all'));
        btn.textContent = cat.label;
        btn.addEventListener('click', () => setJournalFilter(cat.id));
        journalFilterBar.appendChild(btn);
      });
    }

    setJournalFilter('all');

    // Handle initial ?post= URL parameter and browser back/forward
    const initialPost = new URLSearchParams(window.location.search).get('post');
    if (initialPost) {
      openPost(initialPost, false);
    }

    window.addEventListener('popstate', () => {
      const slug = new URLSearchParams(window.location.search).get('post');
      if (slug) {
        openPost(slug, false);
      } else {
        showIndex(false);
      }
    });
  }

  // New Year snowfall: ambient decoration only, with no interactive button.
  const snowLayer = document.getElementById('newYearSnow');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (snowLayer && !reduceMotion) {
    const fragment = document.createDocumentFragment();
    const flakeCount = window.matchMedia('(max-width: 600px)').matches ? 12 : 24;
    for (let i = 0; i < flakeCount; i++) {
      const flake = document.createElement('i');
      flake.className = 'snowflake';
      flake.style.setProperty('--snow-left', (Math.random() * 100).toFixed(2) + 'vw');
      flake.style.setProperty('--snow-size', (2 + Math.random() * 3).toFixed(1) + 'px');
      flake.style.setProperty('--snow-opacity', (.28 + Math.random() * .55).toFixed(2));
      flake.style.setProperty('--snow-duration', (11 + Math.random() * 13).toFixed(1) + 's');
      flake.style.setProperty('--snow-delay', (-Math.random() * 22).toFixed(1) + 's');
      flake.style.setProperty('--snow-drift', ((Math.random() - .5) * 90).toFixed(0) + 'px');
      fragment.appendChild(flake);
    }
    snowLayer.appendChild(fragment);
  }

  // 15% offer: delayed, dismissible, and shown at most once per day.
  const offerModal = document.getElementById('offerModal');
  if (offerModal) {
    const offerKey = 'kaelith-offer-dismissed';
    let alreadySeen = false;
    try { alreadySeen = localStorage.getItem(offerKey) === new Date().toDateString(); } catch (_) {}
    const closeOffer = () => {
      offerModal.classList.remove('is-open');
      offerModal.setAttribute('aria-hidden', 'true');
      try { localStorage.setItem(offerKey, new Date().toDateString()); } catch (_) {}
    };
    offerModal.querySelectorAll('[data-offer-close]').forEach(button => button.addEventListener('click', closeOffer));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && offerModal.classList.contains('is-open')) closeOffer();
    });
    if (!alreadySeen && !reduceMotion) {
      window.setTimeout(() => {
        if (document.hidden || document.body.classList.contains('nav-open')) return;
        offerModal.classList.add('is-open');
        offerModal.setAttribute('aria-hidden', 'false');
        const closeButton = offerModal.querySelector('.offer-modal__close');
        if (closeButton) closeButton.focus({ preventScroll: true });
      }, 9000);
    }
  }

})();