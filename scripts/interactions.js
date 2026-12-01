/* ==========================================================================
   MEKA DEVELOPS — DUAL-INVENTION INTERACTION ENGINE
   Safe DOM construction, 60 FPS physics, and full keyboard/touch craft.
   ========================================================================== */

import { PROJECTS, INTENTS, DOSSIER_QUOTE, STUDIO_CONFIG } from './data.js';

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

/* Shared reference so both modes can open the Case Study Drawer */
let openCaseDrawerFn = () => {};

/* --------------------------------------------------------------------------
   1. DUAL INVENTION MODE SWITCHER (Developing Lens <-> Intent Mirror)
   -------------------------------------------------------------------------- */
export function initModeSwitcher(onModeChange) {
  const lensBtn = document.getElementById('mode-lens-btn');
  const mirrorBtn = document.getElementById('mode-mirror-btn');
  const viewLens = document.getElementById('view-lens');
  const viewMirror = document.getElementById('view-mirror');
  const modeHint = document.getElementById('active-mode-hint');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function setMode(mode) {
    const isLens = mode === 'lens';
    document.documentElement.setAttribute('data-mode', mode);

    if (themeMeta) {
      themeMeta.setAttribute('content', isLens ? '#F6F2EA' : '#EEF1EC');
    }

    if (lensBtn && mirrorBtn) {
      lensBtn.classList.toggle('is-active', isLens);
      lensBtn.setAttribute('aria-selected', String(isLens));
      mirrorBtn.classList.toggle('is-active', !isLens);
      mirrorBtn.setAttribute('aria-selected', String(!isLens));
    }

    if (viewLens && viewMirror) {
      viewLens.classList.toggle('is-active', isLens);
      viewLens.hidden = !isLens;
      viewMirror.classList.toggle('is-active', !isLens);
      viewMirror.hidden = isLens;
    }

    if (modeHint) {
      modeHint.textContent = isLens
        ? 'Mode: Developing Lens — Drag divider to inspect'
        : 'Mode: Intent Mirror — Select a goal & test live proof';
    }

    if (typeof onModeChange === 'function') {
      onModeChange(mode);
    }
  }

  if (lensBtn) lensBtn.addEventListener('click', () => setMode('lens'));
  if (mirrorBtn) mirrorBtn.addEventListener('click', () => setMode('mirror'));
}

/* --------------------------------------------------------------------------
   2. INVENTION 1: THE DEVELOPING LENS (Blueprint <-> Developed Scrubber)
   -------------------------------------------------------------------------- */
export function initDevelopingLens(openBriefFn) {
  const slidesWrap = document.getElementById('lens-slides');
  const stage = document.getElementById('lens-stage');
  const scrubber = document.getElementById('lens-scrubber');
  const pctLabel = document.getElementById('lens-pct');
  const presetBtns = document.querySelectorAll('.preset-btn');

  const bpTitle = document.getElementById('bp-title');
  const bpProblem = document.getElementById('bp-problem');
  const bpTarget = document.getElementById('bp-target');
  const bpNotes = document.getElementById('bp-notes');

  const devCategory = document.getElementById('dev-category');
  const devYear = document.getElementById('dev-year');
  const devTitle = document.getElementById('dev-title');
  const devSummary = document.getElementById('dev-summary');
  const devKpis = document.getElementById('dev-kpis');
  const devArtifactCard = document.getElementById('dev-artifact-card');
  const devClient = document.getElementById('dev-client');
  const devSerif = document.getElementById('dev-serif-accent');
  const devRole = document.getElementById('dev-role');
  const devTags = document.getElementById('dev-tags');

  const openCaseBtn = document.getElementById('lens-open-case-btn');
  const briefBtn = document.getElementById('lens-brief-btn');

  if (!stage || !slidesWrap) return;

  let activeSlideIdx = 0;

  function setExposure(pct) {
    const clamped = Math.max(4, Math.min(96, Math.round(pct)));
    stage.style.setProperty('--lens-pos', `${clamped}%`);
    if (scrubber) scrubber.value = String(clamped);
    if (pctLabel) pctLabel.textContent = `${clamped}%`;

    presetBtns.forEach((btn) => {
      const target = Number(btn.dataset.exposure);
      btn.classList.toggle('is-active', Math.abs(target - clamped) <= 3);
    });
  }

  function renderProjectSlide(index) {
    activeSlideIdx = index;
    const p = PROJECTS[index];
    if (!p) return;

    slidesWrap.querySelectorAll('.slide-tab').forEach((tab, idx) => {
      const active = idx === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    // Underlayer: Raw Blueprint
    if (bpTitle) bpTitle.textContent = p.title;
    if (bpProblem) bpProblem.textContent = p.problem;
    if (bpTarget) bpTarget.textContent = p.targetMetric;
    if (bpNotes) {
      bpNotes.textContent = '';
      p.notes.forEach((n) => bpNotes.appendChild(el('li', '', n)));
    }

    // Overlayer: Developed Reality
    if (devCategory) devCategory.textContent = p.categoryLabel;
    if (devYear) devYear.textContent = p.year;
    if (devTitle) devTitle.textContent = p.title;
    if (devSummary) devSummary.textContent = p.summary;

    if (devKpis) {
      devKpis.textContent = '';
      p.kpis.forEach((k) => {
        const box = el('div', 'kpi-chip');
        box.append(el('span', 'micro-label', k.label), el('strong', '', k.value));
        devKpis.appendChild(box);
      });
    }

    if (devArtifactCard) devArtifactCard.style.background = p.gradient;
    if (devClient) devClient.textContent = p.client;
    if (devSerif) devSerif.textContent = p.serifAccent;
    if (devRole) devRole.textContent = p.role;

    if (devTags) {
      devTags.textContent = '';
      p.tags.forEach((t) => devTags.appendChild(el('span', 'artifact-tag', t)));
    }
  }

  // Build Slide Selector Buttons
  slidesWrap.textContent = '';
  PROJECTS.forEach((project, idx) => {
    const btn = el('button', 'slide-tab', project.shortLabel);
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(idx === 0));
    if (idx === 0) btn.classList.add('is-active');
    btn.addEventListener('click', () => renderProjectSlide(idx));
    slidesWrap.appendChild(btn);
  });

  // Exposure Presets
  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setExposure(Number(btn.dataset.exposure || 52));
    });
  });

  // Range Input Sync (Keyboard & Fine Control)
  if (scrubber) {
    scrubber.addEventListener('input', (e) => {
      setExposure(Number(e.target.value));
    });
  }

  // Drag-Anywhere Scrubbing on Optical Stage (Preserving Button Clicks)
  let dragging = false;

  function updateFromPointer(clientX) {
    const rect = stage.getBoundingClientRect();
    const pct = ((clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    setExposure(pct);
  }

  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, a, input')) return;
    dragging = true;
    stage.setPointerCapture(e.pointerId);
    updateFromPointer(e.clientX);
  });

  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    updateFromPointer(e.clientX);
  });

  const endDrag = () => { dragging = false; };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  if (openCaseBtn) openCaseBtn.addEventListener('click', () => openCaseDrawerFn(activeSlideIdx));
  if (briefBtn) briefBtn.addEventListener('click', openBriefFn);

  renderProjectSlide(0);
  setExposure(52);
}

/* --------------------------------------------------------------------------
   3. INVENTION 2: THE INTENT MIRROR & PLAYABLE PROOF SANDBOX
   -------------------------------------------------------------------------- */
export function initIntentMirror() {
  const intentBtns = document.querySelectorAll('.intent-pill');
  const storyBox = document.getElementById('mirror-story');
  const badgeEl = document.getElementById('mirror-badge');
  const headlineEl = document.getElementById('mirror-headline');
  const copyEl = document.getElementById('mirror-copy');
  const metricsEl = document.getElementById('mirror-metrics');
  const projectChipsEl = document.getElementById('mirror-project-chips');

  function renderIntent(key) {
    const data = INTENTS[key] || INTENTS.founder;
    if (badgeEl) badgeEl.textContent = data.badge;
    if (headlineEl) headlineEl.textContent = data.headline;
    if (copyEl) copyEl.textContent = data.copy;

    if (metricsEl) {
      metricsEl.textContent = '';
      data.metrics.forEach((m) => {
        const box = el('div', 'mirror-metric-box');
        box.append(el('span', 'micro-label', m.label), el('strong', '', m.value));
        metricsEl.appendChild(box);
      });
    }

    if (storyBox && !reducedMotion()) {
      storyBox.classList.remove('is-morphing');
      void storyBox.offsetWidth;
      storyBox.classList.add('is-morphing');
    }
  }

  intentBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.intent || 'founder';
      intentBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderIntent(key);
    });
  });

  if (projectChipsEl) {
    projectChipsEl.textContent = '';
    PROJECTS.forEach((p, idx) => {
      const chip = el('button', 'project-chip-btn', `${p.shortLabel} →`);
      chip.type = 'button';
      chip.addEventListener('click', () => openCaseDrawerFn(idx));
      projectChipsEl.appendChild(chip);
    });
  }

  // Sandbox Tabs
  const sandboxTabs = document.querySelectorAll('.sandbox-tab');
  const toyPanels = {
    benchmark: document.getElementById('toy-benchmark'),
    physics: document.getElementById('toy-physics'),
    typography: document.getElementById('toy-typography')
  };

  let activeToy = 'benchmark';
  let resizePhysicsFn = () => {};

  sandboxTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeToy = tab.dataset.toy || 'benchmark';
      sandboxTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      Object.entries(toyPanels).forEach(([name, panel]) => {
        if (!panel) return;
        const show = name === activeToy;
        panel.hidden = !show;
        panel.classList.toggle('is-active', show);
      });

      if (activeToy === 'physics') {
        resizePhysicsFn();
      }
    });
  });

  // Toy 1: Speed Benchmark Toggle
  const benchStage = document.getElementById('bench-stage');
  const benchBtns = document.querySelectorAll('.bench-btn');
  const fcpBar = document.getElementById('bench-fcp-bar');
  const fcpVal = document.getElementById('bench-fcp-val');
  const fpsBar = document.getElementById('bench-fps-bar');
  const fpsVal = document.getElementById('bench-fps-val');
  const sizeBar = document.getElementById('bench-size-bar');
  const sizeVal = document.getElementById('bench-size-val');
  const previewText = document.getElementById('bench-preview-text');

  function setBenchEngine(engine) {
    if (!benchStage) return;
    benchStage.setAttribute('data-engine', engine);
    const isMeka = engine === 'meka';

    if (fcpBar) fcpBar.style.width = isMeka ? '96%' : '28%';
    if (fcpVal) fcpVal.textContent = isMeka ? '0.4s' : '3.8s';

    if (fpsBar) fpsBar.style.width = isMeka ? '100%' : '32%';
    if (fpsVal) fpsVal.textContent = isMeka ? '60 FPS' : '18 FPS';

    if (sizeBar) sizeBar.style.width = isMeka ? '94%' : '22%';
    if (sizeVal) sizeVal.textContent = isMeka ? 'Zero Bloat' : '2.4 MB JS';

    if (previewText) {
      previewText.textContent = isMeka
        ? 'Hover card: Crisp 60 FPS GPU-composited response'
        : 'Hover card: Noticeable frame-step lag & layout jitter';
    }
  }

  benchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const eng = btn.dataset.engine || 'meka';
      benchBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      setBenchEngine(eng);
    });
  });
  setBenchEngine('meka');

  // Toy 2: Tactile Spring Physics Field (Canvas)
  const physicsCanvas = document.getElementById('physics-toy-canvas');
  const scatterBtn = document.getElementById('physics-scatter-btn');

  if (physicsCanvas) {
    const ctx = physicsCanvas.getContext('2d');
    const nodes = [];
    const pointer = { x: -999, y: -999, active: false };
    let rafId = null;
    let cw = 0;
    let ch = 0;

    function buildNodes() {
      nodes.length = 0;
      const cols = 6;
      const rows = 4;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const homeX = ((c + 1) / (cols + 1)) * cw;
          const homeY = ((r + 1) / (rows + 1)) * ch;
          nodes.push({
            homeX,
            homeY,
            x: homeX,
            y: homeY,
            vx: 0,
            vy: 0,
            accent: (r + c) % 5 === 0
          });
        }
      }
    }

    function resizeCanvas() {
      const rect = physicsCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = rect.width;
      ch = rect.height;
      physicsCanvas.width = Math.floor(cw * dpr);
      physicsCanvas.height = Math.floor(ch * dpr);
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
      drawPhysics();
    }

    resizePhysicsFn = resizeCanvas;

    function drawPhysics() {
      if (!ctx || !cw || !ch) return;
      ctx.clearRect(0, 0, cw, ch);

      const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#C94A29';
      const inkColor = getComputedStyle(document.documentElement).getPropertyValue('--ink-primary').trim() || '#13201C';

      nodes.forEach((n) => {
        if (pointer.active && !reducedMotion()) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 1) {
            const force = (110 - dist) * 0.09;
            n.vx += (dx / dist) * force;
            n.vy += (dy / dist) * force;
          }
        }

        // Spring back to origin
        n.vx += (n.homeX - n.x) * 0.08;
        n.vy += (n.homeY - n.y) * 0.08;
        n.vx *= 0.84;
        n.vy *= 0.84;
        n.x += n.vx;
        n.y += n.vy;

        // Tether line
        ctx.strokeStyle = 'rgba(19, 32, 28, 0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(n.homeX, n.homeY);
        ctx.lineTo(n.x, n.y);
        ctx.stroke();

        // Node circle
        ctx.fillStyle = n.accent ? accentColor : inkColor;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.accent ? 5.5 : 3.5, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function tickPhysics() {
      if (document.hidden || reducedMotion() || toyPanels.physics?.hidden) {
        rafId = null;
        return;
      }
      drawPhysics();
      rafId = requestAnimationFrame(tickPhysics);
    }

    function startPhysicsLoop() {
      if (!rafId && !document.hidden && !reducedMotion() && !toyPanels.physics?.hidden) {
        rafId = requestAnimationFrame(tickPhysics);
      }
    }

    physicsCanvas.addEventListener('pointermove', (e) => {
      const rect = physicsCanvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      startPhysicsLoop();
    });

    physicsCanvas.addEventListener('pointerleave', () => {
      pointer.active = false;
    });

    if (scatterBtn) {
      scatterBtn.addEventListener('click', () => {
        nodes.forEach((n) => {
          n.vx += (Math.random() - 0.5) * 34;
          n.vy += (Math.random() - 0.5) * 34;
        });
        startPhysicsLoop();
      });
    }

    window.addEventListener('resize', resizeCanvas, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && activeToy === 'physics') {
        startPhysicsLoop();
      }
    });

    // Expose hook when switching into physics tab
    const origResize = resizePhysicsFn;
    resizePhysicsFn = () => {
      origResize();
      startPhysicsLoop();
    };
  }

  // Toy 3: Live Typography Proportion Slider
  const typeSlider = document.getElementById('type-scale-slider');
  const typeSample = document.getElementById('type-lab-sample');
  const typeReadout = document.getElementById('type-scale-readout');

  if (typeSlider && typeSample) {
    typeSlider.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      typeSample.style.setProperty('--type-scale', String(val));
      if (typeReadout) typeReadout.textContent = `${val.toFixed(2)}x`;
    });
  }

  renderIntent('founder');
  return { refreshPhysicsCanvas: () => resizePhysicsFn() };
}

/* --------------------------------------------------------------------------
   4. CASE STUDY DRAWER, DOSSIER MODAL & BRIEF BUILDER
   -------------------------------------------------------------------------- */
export function initDrawersAndBrief() {
  const drawer = document.getElementById('case-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close-btn');
  const drawerPlate = document.getElementById('drawer-plate-id');
  const drawerBody = document.getElementById('drawer-body');

  const dossierModal = document.getElementById('dossier-modal');
  const dossierOpen = document.getElementById('open-dossier-btn');
  const dossierBackdrop = document.getElementById('dossier-backdrop');
  const dossierClose = document.getElementById('dossier-close-btn');
  const dossierQuote = document.getElementById('dossier-quote');
  const dossierPrint = document.getElementById('dossier-print-btn');
  const dossierToBrief = document.getElementById('dossier-to-brief-btn');

  const briefModal = document.getElementById('brief-modal');
  const briefOpen = document.getElementById('open-brief-btn');
  const briefBackdrop = document.getElementById('brief-backdrop');
  const briefClose = document.getElementById('brief-close-btn');
  const briefForm = document.getElementById('brief-form');
  const copyBriefBtn = document.getElementById('copy-brief-btn');
  const briefStatus = document.getElementById('brief-status');

  if (dossierQuote) dossierQuote.textContent = DOSSIER_QUOTE;

  let lastFocus = null;

  function openModal(modal, focusTarget) {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    if (focusTarget) focusTarget.focus();
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function openCaseDrawer(projectIdx) {
    const p = PROJECTS[projectIdx];
    if (!p || !drawer || !drawerBody) return;

    lastFocus = document.activeElement;
    if (drawerPlate) drawerPlate.textContent = `${p.plateCode} · ${p.year}`;
    drawerBody.textContent = '';

    const hero = el('div', 'drawer-hero');
    hero.style.background = p.gradient;
    const hTitle = el('h2', '', p.title);
    hTitle.id = 'drawer-title';
    hero.append(
      el('span', 'micro-label', `${p.client} · ${p.role}`),
      hTitle,
      el('p', '', p.summary)
    );
    hero.querySelector('.micro-label').style.color = 'rgba(246, 242, 234, 0.8)';

    const kpis = el('div', 'drawer-kpis');
    p.kpis.forEach((k) => {
      const box = el('div', 'drawer-kpi');
      box.append(el('span', 'micro-label', k.label), el('strong', '', k.value));
      kpis.appendChild(box);
    });

    const secChallenge = el('section', 'drawer-block');
    secChallenge.append(el('h3', '', 'The Challenge'), el('p', '', p.challenge));

    const secExec = el('section', 'drawer-block');
    secExec.append(el('h3', '', 'Studio Execution'), el('p', '', p.execution));

    const secTags = el('section', 'drawer-block');
    secTags.append(el('h3', '', 'Architecture & Deliverables'));
    const tagsWrap = el('div', 'drawer-tags');
    [...p.deliverables, ...p.tags].forEach((t) => tagsWrap.appendChild(el('span', '', t)));
    secTags.appendChild(tagsWrap);

    const footer = el('div', 'drawer-footer');
    const leftActs = el('div', 'brief-actions');

    if (isSafeHttpUrl(p.liveUrl)) {
      const liveBtn = el('a', 'btn-solid', 'View Live Artifact ↗');
      liveBtn.href = p.liveUrl;
      liveBtn.target = '_blank';
      liveBtn.rel = 'noopener noreferrer';
      leftActs.appendChild(liveBtn);
    }

    const buildBtn = el('button', 'btn-outline', 'Start Similar Project');
    buildBtn.type = 'button';
    buildBtn.addEventListener('click', () => {
      closeModal(drawer);
      openModal(briefModal, document.getElementById('brief-name'));
    });
    leftActs.appendChild(buildBtn);

    const navActs = el('div', 'brief-actions');
    const prevBtn = el('button', 'btn-outline btn-outline--sm', '← Prev');
    prevBtn.type = 'button';
    prevBtn.addEventListener('click', () => openCaseDrawer((projectIdx - 1 + PROJECTS.length) % PROJECTS.length));

    const nextBtn = el('button', 'btn-outline btn-outline--sm', 'Next →');
    nextBtn.type = 'button';
    nextBtn.addEventListener('click', () => openCaseDrawer((projectIdx + 1) % PROJECTS.length));
    navActs.append(prevBtn, nextBtn);

    footer.append(leftActs, navActs);
    drawerBody.append(hero, kpis, secChallenge, secExec, secTags, footer);

    openModal(drawer, drawerClose);
  }

  openCaseDrawerFn = openCaseDrawer;

  if (drawerClose) drawerClose.addEventListener('click', () => closeModal(drawer));
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => closeModal(drawer));

  if (dossierOpen) dossierOpen.addEventListener('click', () => openModal(dossierModal, dossierClose));
  if (dossierClose) dossierClose.addEventListener('click', () => closeModal(dossierModal));
  if (dossierBackdrop) dossierBackdrop.addEventListener('click', () => closeModal(dossierModal));
  if (dossierPrint) dossierPrint.addEventListener('click', () => window.print());
  if (dossierToBrief) {
    dossierToBrief.addEventListener('click', () => {
      closeModal(dossierModal);
      openModal(briefModal, document.getElementById('brief-name'));
    });
  }

  const openBriefFn = () => openModal(briefModal, document.getElementById('brief-name'));
  if (briefOpen) briefOpen.addEventListener('click', openBriefFn);
  if (briefClose) briefClose.addEventListener('click', () => closeModal(briefModal));
  if (briefBackdrop) briefBackdrop.addEventListener('click', () => closeModal(briefModal));

  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (drawer?.classList.contains('is-open')) closeModal(drawer);
    if (dossierModal?.classList.contains('is-open')) closeModal(dossierModal);
    if (briefModal?.classList.contains('is-open')) closeModal(briefModal);
  });

  // Brief Chips
  document.querySelectorAll('.brief-chips').forEach((group) => {
    group.addEventListener('click', (e) => {
      const chip = e.target.closest('.brief-chip');
      if (!chip) return;
      group.querySelectorAll('.brief-chip').forEach((c) => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
    });
  });

  function buildBriefText() {
    const scope = document.querySelector('#scope-chips .is-selected')?.dataset.value || 'Flagship Website';
    const timeline = document.querySelector('#timeline-chips .is-selected')?.dataset.value || '2–4 Weeks';
    const name = document.getElementById('brief-name')?.value.trim() || 'Client';
    const email = document.getElementById('brief-email')?.value.trim() || '';
    const notes = document.getElementById('brief-notes')?.value.trim() || '';

    return {
      subject: `Project Brief from ${name} — ${scope}`,
      body: `Studio Brief for ${STUDIO_CONFIG.name}\n\nName: ${name}\nEmail: ${email}\nScope: ${scope}\nTimeline: ${timeline}\n\nVision & Goals:\n${notes}`
    };
  }

  if (briefForm) {
    briefForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const { subject, body } = buildBriefText();
      window.location.href = `mailto:${STUDIO_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      if (briefStatus) briefStatus.textContent = 'Ready — Email client opened.';
    });
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', async () => {
      const { body } = buildBriefText();
      try {
        await navigator.clipboard.writeText(body);
        if (briefStatus) briefStatus.textContent = 'Formatted brief copied to clipboard.';
      } catch {
        if (briefStatus) briefStatus.textContent = 'Please copy your notes manually.';
      }
    });
  }

  // Footer Email Copy & Year
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyBadge = document.getElementById('copy-badge');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const addr = copyEmailBtn.dataset.email || STUDIO_CONFIG.email;
      try {
        await navigator.clipboard.writeText(addr);
        copyEmailBtn.classList.add('is-copied');
        if (copyBadge) copyBadge.textContent = 'Copied';
        setTimeout(() => {
          copyEmailBtn.classList.remove('is-copied');
          if (copyBadge) copyBadge.textContent = 'Copy';
        }, 2200);
      } catch {
        window.location.href = `mailto:${addr}`;
      }
    });
  }

  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  return { openBriefFn };
}
