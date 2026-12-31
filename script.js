/* =====================================================================
   CHALLA SPURTHI — PORTFOLIO INTERACTIVITY
   Zero dependencies • Fast static GitHub Pages deployment
   ===================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------------------------------------------------------------------
     1. PROJECT CASE STUDY DATA (for interactive modal)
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
     2. THEME TOGGLE (Light / Dark)
     ------------------------------------------------------------------- */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');

  function syncThemeMeta(theme) {
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'light' ? '#F4F7FC' : '#080D18');
    }
  }
  syncThemeMeta(htmlEl.getAttribute('data-theme') || 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = htmlEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', next);
      syncThemeMeta(next);
      try {
        localStorage.setItem('spurthi-theme', next);
      } catch (e) {}
    });
  }

  /* -------------------------------------------------------------------
     3. STICKY HEADER, SCROLL PROGRESS & MOBILE MENU
     ------------------------------------------------------------------- */
  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgress');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function updateScrollUI() {
    const scrollY = window.scrollY;
    if (header) header.classList.toggle('scrolled', scrollY > 18);
    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (scrollY / max) * 100)) : 0;
      progressBar.style.width = `${pct}%`;
    }
  }
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileBtn.getAttribute('aria-expanded') === 'true';
      mobileBtn.setAttribute('aria-expanded', String(!isOpen));
      mobileDrawer.hidden = isOpen;
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
      });
    });
  }

  /* -------------------------------------------------------------------
     4. ACTIVE NAV LINK HIGHLIGHTING
     ------------------------------------------------------------------- */
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const observedSections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (observedSections.length && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === id));
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));
  }

  /* -------------------------------------------------------------------
     5. HERO SUBTLE MOUSE PARALLAX (Desktop Only)
     ------------------------------------------------------------------- */
  const hero = document.querySelector('.hero');
  const floatCards = Array.from(document.querySelectorAll('.float-card[data-parallax]'));
  const baseTransforms = floatCards.map((el) => getComputedStyle(el).transform);

  if (hero && floatCards.length && !prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    let rafId = null;
    let mx = 0;
    let my = 0;

    hero.addEventListener('pointermove', (e) => {
      const rect = hero.getBoundingClientRect();
      mx = (e.clientX - rect.left) / rect.width - 0.5;
      my = (e.clientY - rect.top) / rect.height - 0.5;
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          floatCards.forEach((card, i) => {
            const depth = parseFloat(card.dataset.parallax || '0.025') * 120;
            const tx = (mx * depth).toFixed(1);
            const ty = (my * depth).toFixed(1);
            const base = baseTransforms[i] === 'none' ? '' : `${baseTransforms[i]} `;
            card.style.transform = `translate3d(${tx}px, ${ty}px, 0) ${base}`;
          });
          rafId = null;
        });
      }
    });

    hero.addEventListener('pointerleave', () => {
      floatCards.forEach((card) => {
        card.style.transform = '';
      });
    });
  }

  /* -------------------------------------------------------------------
     6. INTERACTIVE PROJECT FILTER TABS
     ------------------------------------------------------------------- */
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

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
        const match = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('in-view');
        }
      });
    });
  });

  /* -------------------------------------------------------------------
     7. PROJECT DETAIL MODAL
     ------------------------------------------------------------------- */
  const modal = document.getElementById('projectModal');
  const modalContent = document.getElementById('modalContent');
  const modalClose = document.getElementById('modalClose');
  let lastTrigger = null;

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    })[c]);
  }

  function openProjectModal(projectId, triggerEl) {
    const data = PROJECTS[projectId];
    if (!data || !modal || !modalContent) return;
    lastTrigger = triggerEl || document.activeElement;

    const badgesHtml = data.badges
      .map((b) => `<span class="badge badge-${escapeHtml(b.tone)}">${escapeHtml(b.label)}</span>`)
      .join('');

    const metricsHtml = data.metrics && data.metrics.length
      ? `<div class="modal-metrics">${data.metrics
          .map((m) => `<div class="modal-metric-box"><strong>${escapeHtml(m.value)}</strong><span>${escapeHtml(m.label)}</span></div>`)
          .join('')}</div>`
      : '';

    const highlightsHtml = data.highlights
      .map((h) => `<li>${escapeHtml(h)}</li>`)
      .join('');

    const techHtml = data.tech
      .map((t) => `<span>${escapeHtml(t)}</span>`)
      .join('');

    const linksHtml = data.links && data.links.length
      ? `<div class="card-actions" style="margin-top: 1.4rem;">${data.links
          .map(
            (l) =>
              `<a href="${escapeHtml(l.href)}" target="_blank" rel="noopener noreferrer" class="btn ${
                l.primary ? 'btn-primary' : 'btn-glass'
              } btn-sm">${escapeHtml(l.label)}</a>`
          )
          .join('')}</div>`
      : '';

    modalContent.innerHTML = `
      <div class="card-badges">${badgesHtml}</div>
      <h2 class="modal-title" id="modalTitle">${escapeHtml(data.title)}</h2>
      <p class="modal-lead">${escapeHtml(data.lead)}</p>
      ${metricsHtml}
      <p class="modal-section-label">${escapeHtml(data.highlightsTitle)}</p>
      <ul class="modal-list">${highlightsHtml}</ul>
      <p class="modal-section-label">Tech Stack</p>
      <div class="tech-tags">${techHtml}</div>
      ${linksHtml}
    `;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-project]');
    if (trigger) {
      e.preventDefault();
      openProjectModal(trigger.dataset.openProject, trigger);
    }
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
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
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  // Animated count-up for numeric stats
  const countEls = Array.from(document.querySelectorAll('[data-count]'));
  if (countEls.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
    const countObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseFloat(el.dataset.count);
          const decimals = parseInt(el.dataset.decimals || '0', 10);
          const duration = 650;
          const start = performance.now();

          function tick(now) {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = (target * eased).toFixed(decimals);
            if (t < 1) requestAnimationFrame(tick);
            else el.textContent = target.toFixed(decimals);
          }
          requestAnimationFrame(tick);
          obs.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    countEls.forEach((el) => countObserver.observe(el));
  }

  /* -------------------------------------------------------------------
     9. NEUROGRIP LIVE BIO-SIGNAL CANVAS
     ------------------------------------------------------------------- */
  const neuroCanvas = document.getElementById('neuroCanvas');
  if (neuroCanvas && neuroCanvas.getContext) {
    const ctx = neuroCanvas.getContext('2d');
    let phase = 0;

    function drawNeuro() {
      const w = neuroCanvas.width;
      const h = neuroCanvas.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle calibration grid
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 34) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Trace 1: FSR 402 Grip Pressure Curve (Cyan)
      ctx.beginPath();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = '#00F0FF';
      for (let x = 0; x <= w; x += 2) {
        const nx = x / w;
        const y =
          h * 0.48 +
          Math.sin(nx * Math.PI * 5 - phase) * 24 +
          Math.sin(nx * Math.PI * 13 - phase * 1.9) * 8 +
          Math.cos(nx * Math.PI * 2.5 - phase * 0.6) * 10;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Trace 2: MPU6050 IMU Tremor Harmonic (Gold)
      ctx.beginPath();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = 'rgba(229, 185, 92, 0.85)';
      for (let x = 0; x <= w; x += 2) {
        const nx = x / w;
        const y =
          h * 0.6 +
          Math.sin(nx * Math.PI * 9 - phase * 1.35) * 13 +
          Math.sin(nx * Math.PI * 22 - phase * 2.8) * 5;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Pulsing sample cursor near right edge
      const cx = w * 0.82;
      const cnx = cx / w;
      const cy =
        h * 0.48 +
        Math.sin(cnx * Math.PI * 5 - phase) * 24 +
        Math.sin(cnx * Math.PI * 13 - phase * 1.9) * 8 +
        Math.cos(cnx * Math.PI * 2.5 - phase * 0.6) * 10;
      ctx.fillStyle = 'rgba(0, 240, 255, 0.25)';
      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#00F0FF';
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fill();

      // Tiny legend labels
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(139, 245, 255, 0.85)';
      ctx.fillText('FSR-402 PRESSURE', 12, 18);
      ctx.fillStyle = 'rgba(243, 206, 123, 0.85)';
      ctx.fillText('MPU6050 IMU', 142, 18);

      if (!prefersReducedMotion) {
        phase += 0.032;
        requestAnimationFrame(drawNeuro);
      }
    }
    drawNeuro();
  }

  /* -------------------------------------------------------------------
     10. CYCLONE X DOPPLER RADAR CANVAS
     ------------------------------------------------------------------- */
  const radarCanvas = document.getElementById('radarCanvas');
  if (radarCanvas && radarCanvas.getContext) {
    const rctx = radarCanvas.getContext('2d');
    const size = radarCanvas.width;
    const half = size / 2;
    let angle = 0;

    function drawRadar() {
      rctx.clearRect(0, 0, size, size);

      // Background circle
      const bgGrad = rctx.createRadialGradient(half, half, 4, half, half, half);
      bgGrad.addColorStop(0, 'rgba(0, 240, 255, 0.18)');
      bgGrad.addColorStop(1, 'rgba(5, 14, 28, 0.92)');
      rctx.fillStyle = bgGrad;
      rctx.beginPath();
      rctx.arc(half, half, half - 2, 0, Math.PI * 2);
      rctx.fill();

      // Concentric rings
      rctx.strokeStyle = 'rgba(0, 240, 255, 0.22)';
      rctx.lineWidth = 1;
      [0.33, 0.66, 0.96].forEach((r) => {
        rctx.beginPath();
        rctx.arc(half, half, half * r, 0, Math.PI * 2);
        rctx.stroke();
      });

      // Crosshair
      rctx.beginPath();
      rctx.moveTo(half, 4);
      rctx.lineTo(half, size - 4);
      rctx.moveTo(4, half);
      rctx.lineTo(size - 4, half);
      rctx.stroke();

      // Rotating sweep wedge
      const wedge = 0.85;
      rctx.save();
      rctx.translate(half, half);
      rctx.rotate(angle);
      rctx.beginPath();
      rctx.moveTo(0, 0);
      rctx.arc(0, 0, half - 3, -wedge, 0);
      rctx.closePath();
      const sGrad = rctx.createRadialGradient(0, 0, 2, 0, 0, half);
      sGrad.addColorStop(0, 'rgba(0, 240, 255, 0.42)');
      sGrad.addColorStop(1, 'rgba(0, 240, 255, 0.08)');
      rctx.fillStyle = sGrad;
      rctx.fill();
      rctx.strokeStyle = 'rgba(0, 240, 255, 0.8)';
      rctx.lineWidth = 1.5;
      rctx.beginPath();
      rctx.moveTo(0, 0);
      rctx.lineTo(half - 3, 0);
      rctx.stroke();
      rctx.restore();

      // Storm cell blips
      const blips = [
        { x: half + 18, y: half - 22, r: 4, c: '#E5B95C' },
        { x: half - 26, y: half + 14, r: 3, c: '#00F0FF' },
        { x: half + 4, y: half + 4, r: 3.5, c: '#E5B95C' },
      ];
      blips.forEach((b) => {
        rctx.fillStyle = b.c;
        rctx.beginPath();
        rctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        rctx.fill();
      });

      if (!prefersReducedMotion) {
        angle += 0.024;
        requestAnimationFrame(drawRadar);
      }
    }
    drawRadar();
  }

  /* -------------------------------------------------------------------
     11. COPY EMAIL & TOAST
     ------------------------------------------------------------------- */
  const copyBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = 'spurthireddy280@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Copied: spurthireddy280@gmail.com');
      } catch {
        const input = document.createElement('input');
        input.value = email;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        showToast('Copied: spurthireddy280@gmail.com');
      }
    });
  }

  /* -------------------------------------------------------------------
     12. FOOTER YEAR
     ------------------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
