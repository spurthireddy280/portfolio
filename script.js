/* =====================================================================
   CHALLA SPURTHI — PORTFOLIO v2 (HYBRID VERTICAL + HORIZONTAL SCROLL)
   Zero dependencies • Fast static GitHub Pages deployment
   ===================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobileMedia = window.matchMedia('(max-width: 860px)');

  /* -------------------------------------------------------------------
     1. PROJECT CASE STUDY DATA (Slide-Over Drawer)
     ------------------------------------------------------------------- */
  const PROJECTS = {
    neurogrip: {
      badges: [
        { label: '★ Featured', tone: 'gold' },
        { label: 'Hardware & ML', tone: 'cyan' },
      ],
      title: 'NeuroGrip — AI Smart Pen & Neuromotor Companion',
      lead:
        "Non-invasive digital biomarker & fine-motor rehabilitation ecosystem for Parkinson's Disease, Essential Tremor, and Dysgraphia. Combines a custom Smart Pen (XIAO nRF52840 Sense Plus, FSR 402, MPU6050 IMU), an ESP32 Capacitive Touch Pad, and a React Native (Expo) companion app over dual BLE 5.0.",
      metrics: [
        { value: '75.6%', label: 'Accuracy' },
        { value: '0.769', label: 'ROC-AUC' },
        { value: '86.9%', label: 'Sensitivity / Recall' },
        { value: '83.0%', label: 'F1-Score' },
      ],
      highlightsTitle: 'ML Pipeline & Platform Features',
      highlights: [
        '30 engineered biomechanical features capturing tremor frequency, grip pressure variance, stroke velocity, and smoothness.',
        'Ensemble of XGBoost, LightGBM, Random Forest, and Extra Trees evaluated on 123 held-out samples with a tuned decision threshold of 0.335.',
        'Sub-millisecond live canvas mirroring over dual BLE 5.0 with real-time pressure heatmaps.',
        'Gamified rehabilitation exercises: Zen Koi Pond, Dual Sync Forge, and Sky Glider.',
        '30-second patient calibration loop and therapist fine-tuning deck for personalized sessions.',
      ],
      tech: ['React Native 0.85', 'Expo v56', 'TypeScript', 'Zustand', 'BLE 5.0', 'XGBoost', 'LightGBM', 'Random Forest', 'Extra Trees', 'KiCad', 'XIAO nRF52840', 'ESP32'],
      links: [
        { label: 'Hugging Face Model ↗', href: 'https://lnkd.in/dzEwDgvN', primary: true },
        { label: 'Dataset ↗', href: 'https://lnkd.in/dUVzB4x8' },
        { label: 'GitHub Repo ↗', href: 'https://lnkd.in/dbbaJK4W' },
      ],
    },
    'cyclone-x': {
      badges: [
        { label: 'AI & Agents', tone: 'cyan' },
        { label: 'Full-Stack & Security', tone: 'neutral' },
      ],
      title: 'Cyclone X — AI-Powered Disaster Intelligence Platform',
      lead:
        'Enterprise-grade tactical disaster intelligence platform with mission-control aesthetics and a deterministic Explainable Vulnerability Engine bridging raw meteorological telemetry and multi-agency response directives.',
      metrics: [
        { value: '30%', label: 'Wind Weight' },
        { value: '30%', label: 'Surge Weight' },
        { value: '25%', label: 'Precip Weight' },
        { value: '15%', label: 'Exposure Weight' },
      ],
      highlightsTitle: 'Architecture & Capabilities',
      highlights: [
        'Transparent mathematical hazard weighting ensuring every vulnerability score is explainable and auditable.',
        '6-stage systemic impact cascade modeling for downstream infrastructure and community risk.',
        'Interactive Leaflet 1.9 geospatial map featuring 8 live hazard layers and HTML5 Canvas Doppler Radar.',
        'Real-time What-If Scenario Simulator for rapid emergency preparedness drills.',
        'Gemini 1.5 Flash Command Center paired with a deterministic offline fallback and printable PDF incident reports.',
      ],
      tech: ['React 18', 'Vite', 'Leaflet 1.9', 'Node.js', 'Express', 'Gemini 1.5 Flash', 'HTML5 Canvas'],
      links: [],
    },
    vaultoo: {
      badges: [{ label: 'Full-Stack & Security', tone: 'cyan' }],
      title: 'Vaultoo — Zero-Trust Access Orchestration Platform',
      lead:
        'Enables account owners to securely delegate and share credentials without ever exposing raw passwords — combining encrypted vaults, time-boxed verification, live oversight, and automated risk scoring.',
      metrics: [
        { value: 'AES-256', label: 'Vault Encryption' },
        { value: 'OTP', label: 'Time-Limited Access' },
        { value: 'LIVE', label: 'Kill Switch Control' },
      ],
      highlightsTitle: 'Security Architecture',
      highlights: [
        'AES-256 encrypted credential vaults via CryptoJS with JWT-backed authenticated sessions.',
        'OTP-verified, time-limited delegated access sessions with live screen feed monitoring.',
        'Instant session kill switch enabling immediate revocation from the owner console.',
        'Automated Sentinel Risk Engine continuously evaluating session anomalies.',
        'Includes Selectra — a standalone Flask AI interview reference integration app.',
      ],
      tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL (Neon)', 'CryptoJS (AES-256)', 'JWT', 'Python / Flask', 'Gemini API'],
      links: [],
    },
    o1ptimizer: {
      badges: [
        { label: 'AI & Agents', tone: 'cyan' },
        { label: 'Live Demo', tone: 'gold' },
      ],
      title: 'O(1)ptimizer — AI C++ Complexity Reducer',
      lead:
        'Paste brute-force C++ code, upload a .cpp file, or snap a photo of handwritten code (Gemini vision OCR) to receive an optimized rewrite, Big-O comparison, speed-up estimate, and an interactive Recharts complexity curve in one click.',
      metrics: [
        { value: '4 Agents', label: 'CrewAI Pipeline' },
        { value: 'g++', label: 'Live Compile & Run' },
        { value: 'OCR', label: 'Handwritten Input' },
      ],
      highlightsTitle: 'Key Capabilities',
      highlights: [
        'Accepts pasted code, uploaded .cpp files, or handwritten whiteboard/notebook photos via Gemini vision OCR.',
        'Dual execution modes: a single-shot fast path and an opt-in 4-agent CrewAI optimization pipeline.',
        'Live g++ compilation and runtime verification to ensure optimized code stays functionally accurate.',
        'Visual Big-O complexity curves powered by Recharts alongside a Monaco code editor experience.',
      ],
      tech: ['Next.js 16', 'Monaco Editor', 'Recharts', 'FastAPI', 'Google Gemini', 'CrewAI'],
      links: [{ label: 'Open Live Demo ↗', href: 'https://o1ptimizer.netlify.app', primary: true }],
    },
    ledgermind: {
      badges: [{ label: 'AI & Agents', tone: 'cyan' }],
      title: 'LedgerMind — AI Accounts Payable Specialist',
      lead:
        'Solves institutional memory loss in Accounts Payable departments by retrieving real past human resolution precedents for invoice discrepancies via Hindsight Cloud.',
      metrics: [
        { value: 'Hindsight', label: 'Precedent Memory' },
        { value: 'CrewAI', label: 'Exception Triage' },
        { value: 'Zero', label: 'Fabricated History' },
      ],
      highlightsTitle: 'How It Works',
      highlights: [
        'Queries Hindsight Cloud to pull verified historical human resolutions for matching invoice exceptions.',
        'Evaluates discrepancies using CrewAI + Google Gemini to output APPROVE WITH CONDITIONS or AUDIT VERIFICATION REQUIRED.',
        'Grounded strictly in retrieved precedents — refuses to fabricate institutional history.',
        'Continuously improves by retaining new human resolutions back into organizational memory.',
      ],
      tech: ['CrewAI', 'Google Gemini', 'Hindsight Cloud'],
      links: [],
    },
    truthlens: {
      badges: [{ label: 'AI & Agents', tone: 'cyan' }],
      title: 'TruthLens — Media & Information Literacy AI Tool',
      lead:
        'Developed for the UNESCO Youth Hackathon 2026 ("Play Your Part: Youth Designing the Future of Media and Information Literacy"). Encourages pause-and-verify habits before content is amplified online.',
      metrics: [
        { value: 'UNESCO', label: 'Youth Hackathon 2026' },
        { value: '4 Certs', label: 'Team Awarded' },
      ],
      highlightsTitle: 'Detection & Literacy Goals',
      highlights: [
        'Detects missing citations and unattributed claims in viral posts and articles.',
        'Highlights sensationalist phrasing and emotional manipulation cues.',
        'Guides young readers toward critical evaluation and fact-checking before sharing.',
      ],
      tech: ['AI / NLP', 'Web', 'Media & Information Literacy'],
      links: [],
    },
    'feedback-pipeline': {
      badges: [{ label: 'Automation', tone: 'gold' }],
      title: 'Automated College Club Feedback Pipeline',
      lead:
        'No-code workflow transforming unstructured qualitative event feedback from Google Forms and Sheets into clean, structured, actionable Google Doc summaries automatically.',
      metrics: [
        { value: 'No-Code', label: 'Make.com Flow' },
        { value: 'Auto', label: 'Noise Filtering' },
      ],
      highlightsTitle: 'Workflow Highlights',
      highlights: [
        'Aggregates raw Google Forms/Sheets event responses using Make.com Text Aggregator.',
        'Automatically filters out empty, low-signal, and gibberish submissions prior to summarization.',
        'Synthesizes themes, strengths, and action items with Google Gemini API directly into Google Docs.',
      ],
      tech: ['Make.com', 'Google Gemini API', 'Google Workspace'],
      links: [],
    },
  };

  /* -------------------------------------------------------------------
     2. THEME TOGGLE
     ------------------------------------------------------------------- */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');

  function syncThemeMeta(theme) {
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'light' ? '#F3F6FB' : '#070B14');
    }
  }
  syncThemeMeta(htmlEl.getAttribute('data-theme') || 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = htmlEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      htmlEl.setAttribute('data-theme', next);
      syncThemeMeta(next);
      try {
        localStorage.setItem('spurthi-theme', next);
      } catch (e) {}
    });
  }

  /* -------------------------------------------------------------------
     3. GLOBAL SCROLL STATE (shared with 3D background + horizontal track)
     ------------------------------------------------------------------- */
  let vProgress = 0; // 0..1 across entire page
  let hProgress = 0; // 0..1 across horizontal gallery

  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgress');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function updateGlobalScroll() {
    const sy = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    vProgress = Math.min(1, Math.max(0, sy / max));
    if (header) header.classList.toggle('scrolled', sy > 18);
    if (progressBar) progressBar.style.width = `${(vProgress * 100).toFixed(2)}%`;
  }
  window.addEventListener('scroll', updateGlobalScroll, { passive: true });
  updateGlobalScroll();

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const open = mobileBtn.getAttribute('aria-expanded') === 'true';
      mobileBtn.setAttribute('aria-expanded', String(!open));
      mobileDrawer.hidden = open;
    });
    mobileDrawer.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
      })
    );
  }

  /* -------------------------------------------------------------------
     4. CHAPTER INDICATOR & ACTIVE NAV LINKS
     ------------------------------------------------------------------- */
  const navChapter = document.getElementById('navChapter');
  const chapterSections = Array.from(document.querySelectorAll('[data-chapter]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));

  if (chapterSections.length && 'IntersectionObserver' in window) {
    const chapterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const num = entry.target.dataset.chapter;
          const name = entry.target.dataset.chapterName;
          if (navChapter) {
            const numEl = navChapter.querySelector('.nc-num');
            const nameEl = navChapter.querySelector('.nc-name');
            if (numEl) numEl.textContent = num;
            if (nameEl) nameEl.textContent = name;
          }
          const id = entry.target.id ? `#${entry.target.id}` : '';
          navLinks.forEach((a) => a.classList.toggle('active', id && a.getAttribute('href') === id));
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    chapterSections.forEach((sec) => chapterObs.observe(sec));
  }

  /* -------------------------------------------------------------------
     5. ★ HYBRID VERTICAL → HORIZONTAL SCROLL GALLERY
     ------------------------------------------------------------------- */
  const gallerySection = document.getElementById('projects');
  const wkViewport = document.getElementById('wkViewport');
  const wkTrack = document.getElementById('wkTrack');
  const wkProgressFill = document.getElementById('wkProgressFill');
  const wkCounter = document.getElementById('wkCounter');
  const wkPrev = document.getElementById('wkPrev');
  const wkNext = document.getElementById('wkNext');
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
  const projectCards = Array.from(document.querySelectorAll('.wk-card[data-project-id]'));

  let maxTranslate = 0;
  let targetX = 0;
  let currentX = 0;

  function visibleCardsCount() {
    return projectCards.filter((c) => !c.classList.contains('is-hidden')).length;
  }

  function recalcGallery() {
    if (!gallerySection || !wkViewport || !wkTrack) return;
    if (mobileMedia.matches) {
      gallerySection.style.height = 'auto';
      maxTranslate = 0;
      targetX = 0;
      currentX = 0;
      wkTrack.style.transform = '';
      return;
    }
    maxTranslate = Math.max(0, wkTrack.scrollWidth - wkViewport.clientWidth);
    const runway = window.innerHeight + maxTranslate;
    gallerySection.style.height = `${Math.round(runway)}px`;
    syncTargetFromScroll();
  }

  function syncTargetFromScroll() {
    if (!gallerySection || mobileMedia.matches) return;
    const rect = gallerySection.getBoundingClientRect();
    const scrollable = Math.max(1, gallerySection.offsetHeight - window.innerHeight);
    const scrolled = Math.min(scrollable, Math.max(0, -rect.top));
    const p = maxTranslate > 0 ? scrolled / scrollable : 0;
    targetX = p * maxTranslate;
    hProgress = p;
  }

  function updateGalleryHUD(p) {
    if (wkProgressFill) {
      wkProgressFill.style.transform = `scaleX(${Math.max(0.06, Math.min(1, p)).toFixed(4)})`;
    }
    if (wkCounter) {
      const total = Math.max(1, visibleCardsCount());
      const idx = Math.min(total, Math.max(1, Math.round(p * (total - 1)) + 1));
      wkCounter.textContent = `${String(idx).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }
  }

  function stepGalleryBy(deltaCards) {
    if (!gallerySection || !wkViewport) return;
    if (mobileMedia.matches) {
      wkViewport.scrollBy({ left: deltaCards * 320, behavior: 'smooth' });
      return;
    }
    const total = Math.max(1, visibleCardsCount());
    const step = maxTranslate / total;
    const sectionTop = gallerySection.getBoundingClientRect().top + window.scrollY;
    const targetScrollY = sectionTop + Math.min(maxTranslate, Math.max(0, targetX + deltaCards * step));
    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  }

  function animateGallery() {
    if (!mobileMedia.matches && wkTrack) {
      const ease = prefersReducedMotion ? 1 : 0.14;
      currentX += (targetX - currentX) * ease;
      if (Math.abs(targetX - currentX) < 0.08) currentX = targetX;
      wkTrack.style.transform = `translate3d(${-currentX.toFixed(2)}px, 0, 0)`;
      const p = maxTranslate > 0 ? currentX / maxTranslate : 0;
      updateGalleryHUD(p);
    }
    requestAnimationFrame(animateGallery);
  }

  window.addEventListener('scroll', syncTargetFromScroll, { passive: true });
  window.addEventListener('resize', () => {
    recalcGallery();
    updateGlobalScroll();
  });

  if (wkPrev) wkPrev.addEventListener('click', () => stepGalleryBy(-1));
  if (wkNext) wkNext.addEventListener('click', () => stepGalleryBy(1));

  // Direct horizontal trackpad swipe / Shift+Wheel translates seamlessly into vertical runway scroll
  if (wkViewport) {
    wkViewport.addEventListener(
      'wheel',
      (e) => {
        if (mobileMedia.matches || maxTranslate <= 0) return;
        const rect = gallerySection.getBoundingClientRect();
        const pinned = rect.top <= 4 && rect.bottom >= window.innerHeight - 4;
        if (pinned && (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey)) {
          const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
          window.scrollBy({ top: delta, left: 0 });
          e.preventDefault();
        }
      },
      { passive: false }
    );

    // Mouse Click-and-Drag Horizontal Scrolling
    let dragging = false;
    let dragStartX = 0;
    let dragStartScrollY = 0;

    wkViewport.addEventListener('pointerdown', (e) => {
      if (mobileMedia.matches || e.target.closest('button, a')) return;
      dragging = true;
      dragStartX = e.clientX;
      dragStartScrollY = window.scrollY;
      wkViewport.classList.add('is-dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = dragStartX - e.clientX;
      window.scrollTo({ top: dragStartScrollY + dx * 1.35, behavior: 'auto' });
    });

    window.addEventListener('pointerup', () => {
      if (!dragging) return;
      dragging = false;
      wkViewport.classList.remove('is-dragging');
    });
  }

  // Keyboard ArrowLeft / ArrowRight when gallery is in view
  document.addEventListener('keydown', (e) => {
    if (!gallerySection || mobileMedia.matches) return;
    if (!document.getElementById('projectModal').hidden) return;
    const rect = gallerySection.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.5 && rect.bottom > window.innerHeight * 0.5;
    if (!inView) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepGalleryBy(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepGalleryBy(-1);
    }
  });

  // Filter Tabs: filter panels, recalc runway, scroll to start of exhibition
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      projectCards.forEach((card) => {
        const cats = (card.dataset.categories || '').split(/\s+/);
        card.classList.toggle('is-hidden', !(filter === 'all' || cats.includes(filter)));
      });

      recalcGallery();
      if (mobileMedia.matches && wkViewport) {
        wkViewport.scrollTo({ left: 0, behavior: 'smooth' });
      } else if (gallerySection) {
        const top = gallerySection.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top, behavior: 'smooth' });
      }
      updateGalleryHUD(0);
    });
  });

  // Initial calc & RAF loop
  requestAnimationFrame(() => {
    recalcGallery();
    updateGalleryHUD(0);
    animateGallery();
  });
  window.addEventListener('load', recalcGallery);

  /* -------------------------------------------------------------------
     6. HERO SUBTLE MOUSE PARALLAX
     ------------------------------------------------------------------- */
  const hero = document.querySelector('.hero');
  const floatCards = Array.from(document.querySelectorAll('.float-card[data-parallax]'));
  const baseTransforms = floatCards.map((el) => getComputedStyle(el).transform);

  if (hero && floatCards.length && !prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    let rafId = null;
    let mx = 0;
    let my = 0;
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - 0.5;
      my = (e.clientY - r.top) / r.height - 0.5;
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          floatCards.forEach((card, i) => {
            const d = parseFloat(card.dataset.parallax || '0.025') * 120;
            const base = baseTransforms[i] === 'none' ? '' : `${baseTransforms[i]} `;
            card.style.transform = `translate3d(${(mx * d).toFixed(1)}px, ${(my * d).toFixed(1)}px, 0) ${base}`;
          });
          rafId = null;
        });
      }
    });
    hero.addEventListener('pointerleave', () => floatCards.forEach((c) => (c.style.transform = '')));
  }

  /* -------------------------------------------------------------------
     7. SLIDE-OVER CASE STUDY DRAWER
     ------------------------------------------------------------------- */
  const drawer = document.getElementById('projectModal');
  const backdrop = document.getElementById('drawerBackdrop');
  const modalContent = document.getElementById('modalContent');
  const modalClose = document.getElementById('modalClose');
  let lastTrigger = null;

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  }

  function openProjectModal(projectId, triggerEl) {
    const data = PROJECTS[projectId];
    if (!data || !drawer || !backdrop || !modalContent) return;
    lastTrigger = triggerEl || document.activeElement;

    const badgesHtml = data.badges.map((b) => `<span class="badge badge-${esc(b.tone)}">${esc(b.label)}</span>`).join('');
    const metricsHtml = data.metrics?.length
      ? `<div class="modal-metrics">${data.metrics.map((m) => `<div class="modal-metric-box"><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span></div>`).join('')}</div>`
      : '';
    const highlightsHtml = data.highlights.map((h) => `<li>${esc(h)}</li>`).join('');
    const techHtml = data.tech.map((t) => `<span>${esc(t)}</span>`).join('');
    const linksHtml = data.links?.length
      ? `<div class="card-actions" style="margin-top: 1.5rem;">${data.links
          .map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener noreferrer" class="btn ${l.primary ? 'btn-primary' : 'btn-glass'} btn-sm">${esc(l.label)}</a>`)
          .join('')}</div>`
      : '';

    modalContent.innerHTML = `
      <div class="card-badges">${badgesHtml}</div>
      <h2 class="modal-title" id="modalTitle">${esc(data.title)}</h2>
      <p class="modal-lead">${esc(data.lead)}</p>
      ${metricsHtml}
      <p class="modal-section-label">${esc(data.highlightsTitle)}</p>
      <ul class="modal-list">${highlightsHtml}</ul>
      <p class="modal-section-label">Tech Stack</p>
      <div class="tech-tags">${techHtml}</div>
      ${linksHtml}
    `;

    backdrop.hidden = false;
    drawer.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true;
    backdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-project]');
    if (trigger) {
      e.preventDefault();
      openProjectModal(trigger.dataset.openProject, trigger);
    }
  });
  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (backdrop) backdrop.addEventListener('click', closeProjectModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      if (mobileBtn && mobileDrawer && !mobileDrawer.hidden) {
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
      }
    }
  });

  /* -------------------------------------------------------------------
     8. SCROLL REVEAL & STAT COUNT-UP
     ------------------------------------------------------------------- */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            o.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );
    revealEls.forEach((el) => obs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  const countEls = Array.from(document.querySelectorAll('[data-count]'));
  if (countEls.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
    const cObs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseFloat(el.dataset.count);
          const decimals = parseInt(el.dataset.decimals || '0', 10);
          const start = performance.now();
          function tick(now) {
            const t = Math.min(1, (now - start) / 650);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = (target * eased).toFixed(decimals);
            if (t < 1) requestAnimationFrame(tick);
            else el.textContent = target.toFixed(decimals);
          }
          requestAnimationFrame(tick);
          o.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    countEls.forEach((el) => cObs.observe(el));
  }

  /* -------------------------------------------------------------------
     9. AMBIENT 3D-PROJECTED CONSTELLATION & ORBITAL FIELD (#sceneBg)
        Reacts dynamically to BOTH vertical & horizontal scroll!
     ------------------------------------------------------------------- */
  const sceneBg = document.getElementById('sceneBg');
  if (sceneBg && sceneBg.getContext) {
    const sctx = sceneBg.getContext('2d');
    let sw = 0;
    let sh = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const points = Array.from({ length: 68 }, () => ({
      x: (Math.random() - 0.5) * 2.2,
      y: (Math.random() - 0.5) * 1.8,
      z: (Math.random() - 0.5) * 1.8,
      r: 0.9 + Math.random() * 1.6,
      gold: Math.random() > 0.72,
    }));

    function resizeScene() {
      sw = window.innerWidth;
      sh = window.innerHeight;
      sceneBg.width = sw * dpr;
      sceneBg.height = sh * dpr;
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeScene();
    window.addEventListener('resize', resizeScene);

    let tick = 0;
    function renderScene() {
      sctx.clearRect(0, 0, sw, sh);
      const isLight = htmlEl.getAttribute('data-theme') === 'light';
      const yaw = tick * 0.0018 + hProgress * Math.PI * 0.85;
      const pitch = vProgress * 0.7 - 0.25;
      const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
      const cosX = Math.cos(pitch), sinX = Math.sin(pitch);

      const cx = sw * 0.5;
      const cy = sh * 0.5;
      const scale = Math.min(sw, sh) * 0.52;

      const projected = [];
      for (let i = 0; i < points.length; i++) {
        const pt = points[i];
        const x1 = pt.x * cosY - pt.z * sinY;
        const z1 = pt.z * cosY + pt.x * sinY;
        const y2 = pt.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + pt.y * sinX + 2.8;
        const p = 1 / Math.max(0.4, z2);
        const sx = cx + x1 * scale * p * 2.1;
        const sy = cy + y2 * scale * p * 2.1;
        projected.push({ sx, sy, p, r: pt.r, gold: pt.gold });
      }

      // Faint connecting constellation lines
      sctx.lineWidth = 0.6;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].sx - projected[j].sx;
          const dy = projected[i].sy - projected[j].sy;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            const a = (1 - dist / 130) * (isLight ? 0.09 : 0.12);
            sctx.strokeStyle = isLight ? `rgba(0, 125, 148, ${a})` : `rgba(0, 240, 255, ${a})`;
            sctx.beginPath();
            sctx.moveTo(projected[i].sx, projected[i].sy);
            sctx.lineTo(projected[j].sx, projected[j].sy);
            sctx.stroke();
          }
        }
      }

      // Nodes
      projected.forEach((p) => {
        const alpha = Math.min(0.65, p.p * (isLight ? 0.85 : 1.15));
        sctx.fillStyle = p.gold
          ? isLight
            ? `rgba(180, 124, 24, ${alpha})`
            : `rgba(255, 217, 179, ${alpha})`
          : isLight
          ? `rgba(0, 125, 148, ${alpha})`
          : `rgba(0, 240, 255, ${alpha})`;
        sctx.beginPath();
        sctx.arc(p.sx, p.sy, p.r * p.p * 2.2, 0, Math.PI * 2);
        sctx.fill();
      });

      if (!prefersReducedMotion) {
        tick++;
        requestAnimationFrame(renderScene);
      }
    }
    renderScene();
  }

  /* -------------------------------------------------------------------
     10. NEUROGRIP LIVE BIO-SIGNAL CANVAS
     ------------------------------------------------------------------- */
  const neuroCanvas = document.getElementById('neuroCanvas');
  if (neuroCanvas && neuroCanvas.getContext) {
    const ctx = neuroCanvas.getContext('2d');
    let phase = 0;
    function drawNeuro() {
      const w = neuroCanvas.width, h = neuroCanvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y < h; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

      ctx.beginPath(); ctx.lineWidth = 2.4; ctx.strokeStyle = '#00F0FF';
      for (let x = 0; x <= w; x += 2) {
        const nx = x / w;
        const y = h * 0.5 + Math.sin(nx * Math.PI * 5 - phase) * 20 + Math.sin(nx * Math.PI * 13 - phase * 1.9) * 7;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.beginPath(); ctx.lineWidth = 1.6; ctx.strokeStyle = 'rgba(255, 217, 179, 0.85)';
      for (let x = 0; x <= w; x += 2) {
        const nx = x / w;
        const y = h * 0.62 + Math.sin(nx * Math.PI * 9 - phase * 1.35) * 11 + Math.sin(nx * Math.PI * 22 - phase * 2.8) * 4;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(139, 245, 255, 0.88)'; ctx.fillText('FSR-402 PRESSURE', 12, 16);
      ctx.fillStyle = 'rgba(255, 217, 179, 0.88)'; ctx.fillText('MPU6050 IMU', 142, 16);

      if (!prefersReducedMotion) { phase += 0.032; requestAnimationFrame(drawNeuro); }
    }
    drawNeuro();
  }

  /* -------------------------------------------------------------------
     11. CYCLONE X DOPPLER RADAR CANVAS
     ------------------------------------------------------------------- */
  const radarCanvas = document.getElementById('radarCanvas');
  if (radarCanvas && radarCanvas.getContext) {
    const rctx = radarCanvas.getContext('2d');
    const size = radarCanvas.width, half = size / 2;
    let angle = 0;
    function drawRadar() {
      rctx.clearRect(0, 0, size, size);
      const bgGrad = rctx.createRadialGradient(half, half, 4, half, half, half);
      bgGrad.addColorStop(0, 'rgba(0, 240, 255, 0.18)');
      bgGrad.addColorStop(1, 'rgba(5, 14, 28, 0.92)');
      rctx.fillStyle = bgGrad;
      rctx.beginPath(); rctx.arc(half, half, half - 2, 0, Math.PI * 2); rctx.fill();
      rctx.strokeStyle = 'rgba(0, 240, 255, 0.22)'; rctx.lineWidth = 1;
      [0.33, 0.66, 0.96].forEach((r) => { rctx.beginPath(); rctx.arc(half, half, half * r, 0, Math.PI * 2); rctx.stroke(); });
      rctx.beginPath(); rctx.moveTo(half, 4); rctx.lineTo(half, size - 4); rctx.moveTo(4, half); rctx.lineTo(size - 4, half); rctx.stroke();

      rctx.save();
      rctx.translate(half, half); rctx.rotate(angle);
      rctx.beginPath(); rctx.moveTo(0, 0); rctx.arc(0, 0, half - 3, -0.85, 0); rctx.closePath();
      const sGrad = rctx.createRadialGradient(0, 0, 2, 0, 0, half);
      sGrad.addColorStop(0, 'rgba(0, 240, 255, 0.42)');
      sGrad.addColorStop(1, 'rgba(0, 240, 255, 0.08)');
      rctx.fillStyle = sGrad; rctx.fill();
      rctx.strokeStyle = 'rgba(0, 240, 255, 0.8)'; rctx.lineWidth = 1.5;
      rctx.beginPath(); rctx.moveTo(0, 0); rctx.lineTo(half - 3, 0); rctx.stroke();
      rctx.restore();

      [
        { x: half + 16, y: half - 20, r: 4, c: '#FFD9B3' },
        { x: half - 22, y: half + 12, r: 3, c: '#00F0FF' },
        { x: half + 4, y: half + 4, r: 3.5, c: '#FFD9B3' },
      ].forEach((b) => { rctx.fillStyle = b.c; rctx.beginPath(); rctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); rctx.fill(); });

      if (!prefersReducedMotion) { angle += 0.024; requestAnimationFrame(drawRadar); }
    }
    drawRadar();
  }

  /* -------------------------------------------------------------------
     12. COPY EMAIL & FOOTER YEAR
     ------------------------------------------------------------------- */
  const copyBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg; toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toast.hidden = true), 2600);
  }
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = 'spurthireddy280@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Copied: spurthireddy280@gmail.com');
      } catch {
        const i = document.createElement('input');
        i.value = email; document.body.appendChild(i); i.select(); document.execCommand('copy'); document.body.removeChild(i);
        showToast('Copied: spurthireddy280@gmail.com');
      }
    });
  }
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
