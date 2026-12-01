/* ==========================================================================
   MEKA DEVELOPS — SAFE INTERACTION ENGINE & MICRO-PHYSICS
   Zero unsafe innerHTML injection; strict URL validation & GPU motion.
   ========================================================================== */

import { PROJECTS, PROCESS_STAGES, TESTIMONIALS, STUDIO_CONFIG } from './data.js';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function isSafeHttpUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/* --------------------------------------------------------------------------
   1. CALIBRATION CURTAIN
   -------------------------------------------------------------------------- */
export function runCalibrationCurtain() {
  const percentEl = document.getElementById('curtain-percent');
  const progressEl = document.getElementById('curtain-progress');

  const finishLoading = () => {
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
  };

  if (reducedMotion()) {
    finishLoading();
    return;
  }

  let progress = 0;
  const start = performance.now();
  const duration = 720;

  function step(now) {
    const elapsed = now - start;
    progress = Math.min(1, elapsed / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const pct = Math.round(eased * 100);

    if (percentEl) percentEl.textContent = String(pct).padStart(3, '0') + '%';
    if (progressEl) progressEl.style.transform = `scaleX(${eased})`;

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      setTimeout(finishLoading, 110);
    }
  }

  requestAnimationFrame(step);
  // Failsafe unlock
  setTimeout(finishLoading, 1600);
}

/* --------------------------------------------------------------------------
   2. SCROLL DEPTH & VELOCITY RIBBON
   -------------------------------------------------------------------------- */
export function initScrollAndRibbon() {
  const depthEl = document.getElementById('scroll-depth');
  const trackEl = document.getElementById('velocity-track');

  let scrollVelocity = 0;
  let lastScrollY = window.scrollY;
  let ribbonX = 0;
  let rafId = null;

  function updateDepth() {
    const doc = document.documentElement;
    const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    const pct = String(Math.round(ratio * 100)).padStart(3, '0');
    if (depthEl) depthEl.textContent = `DEPTH ${pct}%`;

    const delta = Math.abs(window.scrollY - lastScrollY);
    scrollVelocity = Math.min(18, scrollVelocity + delta * 0.12);
    lastScrollY = window.scrollY;
  }

  function animateRibbon() {
    if (document.hidden || reducedMotion() || !trackEl) {
      rafId = null;
      return;
    }

    const halfWidth = trackEl.scrollWidth / 2 || 800;
    ribbonX -= 0.75 + scrollVelocity * 0.45;
    if (Math.abs(ribbonX) >= halfWidth) {
      ribbonX += halfWidth;
    }
    scrollVelocity *= 0.92;
    trackEl.style.transform = `translate3d(${ribbonX}px, 0, 0)`;
    rafId = requestAnimationFrame(animateRibbon);
  }

  window.addEventListener('scroll', updateDepth, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !rafId && !reducedMotion()) {
      rafId = requestAnimationFrame(animateRibbon);
    }
  });

  updateDepth();
  if (!reducedMotion() && trackEl) {
    rafId = requestAnimationFrame(animateRibbon);
  }
}

/* --------------------------------------------------------------------------
   3. CONTEXTUAL CURSOR RETICLE & MAGNETIC ELEMENTS
   -------------------------------------------------------------------------- */
export function initCursorAndMagnetics() {
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  if (!isFinePointer || reducedMotion()) return;

  const reticle = document.getElementById('cursor-reticle');
  const reticleLabel = reticle ? reticle.querySelector('.cursor-reticle__label') : null;

  let mouseX = -100;
  let mouseY = -100;
  let curX = -100;
  let curY = -100;
  let reticleRaf = null;

  function tickReticle() {
    if (document.hidden || !reticle) {
      reticleRaf = null;
      return;
    }
    curX += (mouseX - curX) * 0.2;
    curY += (mouseY - curY) * 0.2;
    reticle.style.transform = `translate3d(${curX + 14}px, ${curY + 14}px, 0)`;
    reticleRaf = requestAnimationFrame(tickReticle);
  }

  window.addEventListener('pointermove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (reticle && !reticle.classList.contains('is-active')) {
      reticle.classList.add('is-active');
    }
    if (!reticleRaf) reticleRaf = requestAnimationFrame(tickReticle);

    const target = e.target.closest('[data-cursor]');
    if (reticle && reticleLabel) {
      if (target) {
        reticleLabel.textContent = target.getAttribute('data-cursor') || '';
        reticle.classList.add('has-label');
      } else {
        reticle.classList.remove('has-label');
      }
    }
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    if (reticle) reticle.classList.remove('is-active');
  });

  // Magnetic pull buttons
  document.querySelectorAll('.magnetic').forEach((item) => {
    item.addEventListener('pointermove', (e) => {
      const rect = item.getBoundingClientRect();
      const relX = (e.clientX - rect.left - rect.width / 2) * 0.22;
      const relY = (e.clientY - rect.top - rect.height / 2) * 0.22;
      item.style.transform = `translate3d(${relX}px, ${relY}px, 0)`;
    });

    item.addEventListener('pointerleave', () => {
      item.style.transform = 'translate3d(0, 0, 0)';
    });
  });
}

/* --------------------------------------------------------------------------
   4. SCROLL REVEAL OBSERVER
   -------------------------------------------------------------------------- */
export function initRevealObserver() {
  const items = document.querySelectorAll('.reveal-up');
  if (!items.length) return;

  if (reducedMotion() || !('IntersectionObserver' in window)) {
    items.forEach((node) => node.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  items.forEach((node) => observer.observe(node));
}

/* --------------------------------------------------------------------------
   5. PROJECT VAULT, FLOATING 3D PLATE & CASE STUDY DRAWER
   -------------------------------------------------------------------------- */
export function initProjectVault() {
  const listEl = document.getElementById('vault-list');
  const filterBtns = document.querySelectorAll('.filter-pill');
  const floatingPreview = document.getElementById('floating-preview');
  const floatingVisual = document.getElementById('floating-preview-visual');
  const floatingCode = document.getElementById('floating-preview-code');

  const drawer = document.getElementById('case-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const drawerPlateId = document.getElementById('drawer-plate-id');
  const drawerBody = document.getElementById('drawer-body');

  if (!listEl) return;

  let activeFilter = 'all';
  let previewTargetX = 0;
  let previewTargetY = 0;
  let previewCurX = 0;
  let previewCurY = 0;
  let previewActive = false;
  let previewRaf = null;
  let lastFocusedTrigger = null;

  function animatePreview() {
    if (!previewActive || !floatingPreview || document.hidden || reducedMotion()) {
      previewRaf = null;
      return;
    }

    const dx = previewTargetX - previewCurX;
    const dy = previewTargetY - previewCurY;
    previewCurX += dx * 0.14;
    previewCurY += dy * 0.14;

    const tiltY = Math.max(-10, Math.min(10, dx * 0.12));
    const tiltX = Math.max(-10, Math.min(10, -dy * 0.12));

    floatingPreview.style.transform =
      `translate3d(${previewCurX + 28}px, ${previewCurY - 120}px, 0) perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;

    previewRaf = requestAnimationFrame(animatePreview);
  }

  function populatePreview(project) {
    if (!floatingVisual || !floatingCode) return;
    floatingVisual.style.background = project.gradient;
    floatingVisual.textContent = '';

    const badge = el('span', 'mono-tag', `${project.year} // ${project.categoryLabel}`);
    badge.style.color = project.accent;

    const title = el('strong', '', project.title);
    title.style.fontSize = '1.4rem';
    title.style.lineHeight = '1.15';

    const kpiHighlight = el('span', 'mono-tag', `${project.kpis[0].label}: ${project.kpis[0].value}`);
    kpiHighlight.style.color = '#F2EFE9';

    floatingVisual.append(badge, title, kpiHighlight);
    floatingCode.textContent = project.plateCode;
  }

  function openDrawer(projectIndex) {
    const project = PROJECTS[projectIndex];
    if (!project || !drawer || !drawerBody) return;

    lastFocusedTrigger = document.activeElement;
    if (drawerPlateId) drawerPlateId.textContent = `${project.plateCode} // ${project.year}`;

    drawerBody.textContent = '';

    // Hero Banner
    const banner = el('div', 'drawer-hero-banner');
    banner.style.background = project.gradient;
    const bannerMeta = el('span', 'mono-tag', `${project.client} — ${project.role}`);
    bannerMeta.style.color = project.accent;
    const bannerTitle = el('h2', '', project.title);
    bannerTitle.id = 'drawer-title';
    const bannerSummary = el('p', '', project.summary);
    bannerSummary.style.color = 'var(--ink-secondary)';
    banner.append(bannerMeta, bannerTitle, bannerSummary);

    // KPI Grid
    const kpiGrid = el('div', 'drawer-kpis');
    project.kpis.forEach((kpi) => {
      const box = el('div', 'drawer-kpi');
      box.append(el('span', 'mono-tag', kpi.label), el('strong', '', kpi.value));
      kpiGrid.appendChild(box);
    });

    // Challenge Section
    const challengeSec = el('section', 'drawer-section');
    challengeSec.append(el('h3', '', '01 // The Challenge'), el('p', '', project.challenge));

    // Execution Section
    const execSec = el('section', 'drawer-section');
    execSec.append(el('h3', '', '02 // Studio Execution'), el('p', '', project.execution));

    // Deliverables & Stack
    const stackSec = el('section', 'drawer-section');
    stackSec.append(el('h3', '', '03 // Deliverables & Architecture'));
    const tagsWrap = el('div', 'drawer-tags');
    [...project.deliverables, ...project.tags].forEach((tag) => {
      tagsWrap.appendChild(el('span', '', tag));
    });
    stackSec.appendChild(tagsWrap);

    // Footer Actions & Prev/Next
    const navFooter = el('div', 'drawer-nav-footer');
    const linksGroup = el('div', 'hero-actions');

    if (isSafeHttpUrl(project.liveUrl)) {
      const liveLink = el('a', 'btn-primary', 'Inspect Live Artifact ↗');
      liveLink.href = project.liveUrl;
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
      linksGroup.appendChild(liveLink);
    }

    const briefTrigger = el('button', 'btn-ghost', 'Build Something Similar');
    briefTrigger.type = 'button';
    briefTrigger.addEventListener('click', () => {
      closeDrawer();
      const modalTrigger = document.getElementById('header-brief-btn');
      if (modalTrigger) modalTrigger.click();
    });
    linksGroup.appendChild(briefTrigger);

    const switchGroup = el('div', 'proof-controls');
    const prevBtn = el('button', 'proof-nav-btn', '←');
    prevBtn.type = 'button';
    prevBtn.setAttribute('aria-label', 'Previous Project');
    prevBtn.addEventListener('click', () => {
      const prevIdx = (projectIndex - 1 + PROJECTS.length) % PROJECTS.length;
      openDrawer(prevIdx);
    });

    const nextBtn = el('button', 'proof-nav-btn', '→');
    nextBtn.type = 'button';
    nextBtn.setAttribute('aria-label', 'Next Project');
    nextBtn.addEventListener('click', () => {
      const nextIdx = (projectIndex + 1) % PROJECTS.length;
      openDrawer(nextIdx);
    });
    switchGroup.append(prevBtn, el('span', 'mono-tag', 'PLATE NAV'), nextBtn);

    navFooter.append(linksGroup, switchGroup);
    drawerBody.append(banner, kpiGrid, challengeSec, execSec, stackSec, navFooter);

    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (drawerCloseBtn) drawerCloseBtn.focus();
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  function renderProjects(filter) {
    listEl.textContent = '';

    const visibleItems = PROJECTS.map((project, idx) => ({ project, idx }))
      .filter(({ project }) => filter === 'all' || project.category === filter);

    visibleItems.forEach(({ project, idx }) => {
      const row = el('article', 'vault-row');
      row.setAttribute('tabindex', '0');
      row.setAttribute('role', 'button');
      row.setAttribute('aria-label', `Inspect case study: ${project.title}`);
      row.setAttribute('data-cursor', 'OPEN CASE');

      const indexCol = el('div', 'vault-row__index', project.plateCode);

      const mainCol = el('div', 'vault-row__main');
      mainCol.append(el('h3', 'vault-row__title', project.title), el('p', 'vault-row__summary', project.summary));

      const metaCol = el('div', 'vault-row__meta');
      metaCol.appendChild(el('span', 'mono-tag', `${project.year} // ${project.categoryLabel}`));
      const tagsRow = el('div', 'vault-row__tags');
      project.tags.slice(0, 3).forEach((t) => tagsRow.appendChild(el('span', 'vault-row__tag', t)));
      metaCol.appendChild(tagsRow);

      const ctaCol = el('div', 'vault-row__cta', '→');
      ctaCol.setAttribute('aria-hidden', 'true');

      // Mobile Inline Preview Strip
      const mobilePreview = el('div', 'vault-row__mobile-preview');
      mobilePreview.style.background = project.gradient;
      mobilePreview.appendChild(
        el('span', 'mono-tag', `${project.kpis[0].label}: ${project.kpis[0].value}  •  TAP TO OPEN CASE STUDY →`)
      );

      row.append(indexCol, mainCol, metaCol, ctaCol, mobilePreview);

      // Events
      row.addEventListener('click', () => openDrawer(idx));
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDrawer(idx);
        }
      });

      row.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'mouse' || reducedMotion() || !floatingPreview) return;
        populatePreview(project);
        previewTargetX = e.clientX;
        previewTargetY = e.clientY;
        previewCurX = e.clientX;
        previewCurY = e.clientY;
        previewActive = true;
        floatingPreview.classList.add('is-visible');
        if (!previewRaf) previewRaf = requestAnimationFrame(animatePreview);
      });

      row.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse' || !previewActive) return;
        previewTargetX = e.clientX;
        previewTargetY = e.clientY;
      });

      row.addEventListener('pointerleave', () => {
        previewActive = false;
        if (floatingPreview) floatingPreview.classList.remove('is-visible');
      });

      listEl.appendChild(row);
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('is-active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      renderProjects(activeFilter);
    });
  });

  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  renderProjects(activeFilter);
}

/* --------------------------------------------------------------------------
   6. THE MECHANISM (4-STAGE PROCESS SWITCHBOARD)
   -------------------------------------------------------------------------- */
export function initMechanismTabs() {
  const tabs = document.querySelectorAll('.mech-tab');
  const panel = document.getElementById('mechanism-panel');
  if (!tabs.length || !panel) return;

  function renderStage(index) {
    const stage = PROCESS_STAGES[index];
    if (!stage) return;

    panel.textContent = '';

    const head = el('div', 'stage-card__head');
    head.append(el('span', 'mono-tag', stage.code), el('span', 'mono-tag', stage.duration));

    const body = el('div', '');
    const title = el('h3', 'stage-card__title', stage.title);
    const desc = el('p', 'stage-card__desc', stage.description);

    const deliverables = el('div', 'stage-deliverables');
    stage.deliverables.forEach((item) => deliverables.appendChild(el('span', '', item)));

    body.append(title, desc, deliverables);

    // Crisp Calibration SVG Progress Indicator
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 400 32');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.width = '100%';
    svg.style.height = '32px';

    const bgLine = document.createElementNS(svgNS, 'line');
    bgLine.setAttribute('x1', '0');
    bgLine.setAttribute('y1', '16');
    bgLine.setAttribute('x2', '400');
    bgLine.setAttribute('y2', '16');
    bgLine.setAttribute('stroke', 'rgba(242,239,233,0.14)');
    bgLine.setAttribute('stroke-width', '2');

    const activeLine = document.createElementNS(svgNS, 'line');
    const progressWidth = ((index + 1) / PROCESS_STAGES.length) * 400;
    activeLine.setAttribute('x1', '0');
    activeLine.setAttribute('y1', '16');
    activeLine.setAttribute('x2', String(progressWidth));
    activeLine.setAttribute('y2', '16');
    activeLine.setAttribute('stroke', '#FF3B1D');
    activeLine.setAttribute('stroke-width', '2');

    const dot = document.createElementNS(svgNS, 'circle');
    dot.setAttribute('cx', String(Math.max(12, progressWidth - 6)));
    dot.setAttribute('cy', '16');
    dot.setAttribute('r', '5');
    dot.setAttribute('fill', '#FF3B1D');

    svg.append(bgLine, activeLine, dot);
    panel.append(head, body, svg);
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.stage || 0);
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderStage(idx);
    });
  });

  renderStage(0);
}

/* --------------------------------------------------------------------------
   7. CLIENT SIGNALS (TESTIMONIALS)
   -------------------------------------------------------------------------- */
export function initProofSwitcher() {
  const stage = document.getElementById('proof-stage');
  const counter = document.getElementById('proof-counter');
  const prevBtn = document.getElementById('proof-prev');
  const nextBtn = document.getElementById('proof-next');
  if (!stage) return;

  let currentIndex = 0;

  function renderProof(idx) {
    const item = TESTIMONIALS[idx];
    if (!item) return;

    stage.textContent = '';
    const quote = el('blockquote', 'proof-quote', item.quote);
    const meta = el('div', 'proof-meta');

    const authorBox = el('div', 'proof-author');
    authorBox.append(el('strong', '', item.author), el('span', '', item.role));

    const impact = el('div', 'proof-impact', item.impact);
    meta.append(authorBox, impact);

    stage.append(quote, meta);
    if (counter) {
      counter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(TESTIMONIALS.length).padStart(2, '0')}`;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
      renderProof(currentIndex);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % TESTIMONIALS.length;
      renderProof(currentIndex);
    });
  }

  renderProof(currentIndex);
}

/* --------------------------------------------------------------------------
   8. MOBILE DRAWER, BRIEF MODAL, CLOCK & CLIPBOARD UTILITIES
   -------------------------------------------------------------------------- */
export function initUtilitiesAndBrief() {
  // Mobile Menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setMobileMenu(open) {
    if (!menuBtn || !mobileDrawer) return;
    mobileDrawer.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      setMobileMenu(!mobileDrawer.classList.contains('is-open'));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });
  }

  // Brief Modal
  const modal = document.getElementById('brief-modal');
  const modalBackdrop = document.getElementById('brief-backdrop');
  const modalClose = document.getElementById('brief-close-btn');
  const openTriggers = [
    document.getElementById('header-brief-btn'),
    document.getElementById('mobile-brief-btn'),
    document.getElementById('shutter-brief-btn')
  ].filter(Boolean);

  function openModal() {
    if (!modal) return;
    setMobileMenu(false);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const firstInput = document.getElementById('brief-name');
    if (firstInput) firstInput.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  openTriggers.forEach((btn) => btn.addEventListener('click', openModal));
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  // Single-Select Brief Chips
  document.querySelectorAll('.brief-chips').forEach((group) => {
    group.addEventListener('click', (e) => {
      const chip = e.target.closest('.brief-chip');
      if (!chip) return;
      group.querySelectorAll('.brief-chip').forEach((c) => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
    });
  });

  // Brief Form Submit & Copy
  const briefForm = document.getElementById('brief-form');
  const copyBriefBtn = document.getElementById('copy-brief-btn');
  const briefStatus = document.getElementById('brief-status');

  function buildBriefText() {
    const scope = document.querySelector('#scope-chips .is-selected')?.dataset.value || 'Flagship Website';
    const timeline = document.querySelector('#timeline-chips .is-selected')?.dataset.value || '2–4 Weeks';
    const name = document.getElementById('brief-name')?.value.trim() || 'Client';
    const email = document.getElementById('brief-email')?.value.trim() || '';
    const notes = document.getElementById('brief-notes')?.value.trim() || '';

    return {
      subject: `Project Signal from ${name} — ${scope}`,
      body: `Studio Brief for ${STUDIO_CONFIG.name}\n\nName: ${name}\nEmail: ${email}\nScope: ${scope}\nTimeline: ${timeline}\n\nVision & Goals:\n${notes}`
    };
  }

  if (briefForm) {
    briefForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const { subject, body } = buildBriefText();
      const mailtoUrl = `mailto:${STUDIO_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      if (briefStatus) briefStatus.textContent = 'DISPATCH READY — EMAIL CLIENT OPENED ✓';
    });
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', async () => {
      const { body } = buildBriefText();
      try {
        await navigator.clipboard.writeText(body);
        if (briefStatus) briefStatus.textContent = 'BRIEF COPIED TO CLIPBOARD ✓';
      } catch {
        if (briefStatus) briefStatus.textContent = 'SELECT & COPY YOUR NOTES ABOVE.';
      }
    });
  }

  // Copy Direct Studio Email
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyBadge = document.getElementById('copy-badge');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || STUDIO_CONFIG.email;
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.classList.add('is-copied');
        if (copyBadge) copyBadge.textContent = 'COPIED ✓';
        setTimeout(() => {
          copyEmailBtn.classList.remove('is-copied');
          if (copyBadge) copyBadge.textContent = 'CLICK TO COPY';
        }, 2400);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Print Studio Dossier
  const printBtn = document.getElementById('dossier-print-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  // Footer Year & Live Clock
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const clockEl = document.getElementById('studio-clock');
  function updateClock() {
    if (!clockEl || document.hidden) return;
    const now = new Date();
    const formatted = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    clockEl.textContent = `STUDIO TIME ${formatted}`;
  }
  updateClock();
  setInterval(updateClock, 1000);
}
