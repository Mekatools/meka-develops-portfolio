/* ==========================================================================
   MEKA DEVELOPS — 60 FPS MECHANICAL APERTURE & CURSOR PHYSICS CANVAS
   Pauses cleanly when tab is hidden & respects prefers-reduced-motion.
   ========================================================================== */

export function initAperture(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let rafId = null;
  let width = 0;
  let height = 0;
  let dpr = 1;

  // Cursor physics state (smoothed with spring-like linear interpolation)
  const pointer = {
    x: 0.72,
    y: 0.45,
    targetX: 0.72,
    targetY: 0.45,
    speed: 0,
    lastClientX: 0,
    lastClientY: 0,
    hasMoved: false
  };

  let time = 0;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = rect.width || window.innerWidth;
    height = rect.height || window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (reducedMotionQuery.matches) {
      drawFrame(0);
    }
  }

  function handlePointerMove(e) {
    const rect = canvas.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1);

    if (pointer.hasMoved) {
      const dx = e.clientX - pointer.lastClientX;
      const dy = e.clientY - pointer.lastClientY;
      const instantSpeed = Math.min(Math.hypot(dx, dy) * 0.04, 2.2);
      pointer.speed = Math.max(pointer.speed, instantSpeed);
    }

    pointer.targetX = Math.max(0.08, Math.min(0.95, nx));
    pointer.targetY = Math.max(0.1, Math.min(0.9, ny));
    pointer.lastClientX = e.clientX;
    pointer.lastClientY = e.clientY;
    pointer.hasMoved = true;
  }

  function drawFrame(t) {
    ctx.clearRect(0, 0, width, height);

    const isMobile = width < 768;
    const baseCenterX = isMobile ? width * 0.5 : width * 0.72;
    const baseCenterY = isMobile ? height * 0.34 : height * 0.46;

    // Gentle magnetic pull toward pointer without disturbing typography legibility
    const offsetX = (pointer.x - 0.5) * (isMobile ? 28 : 75);
    const offsetY = (pointer.y - 0.5) * (isMobile ? 24 : 65);
    const cx = baseCenterX + offsetX;
    const cy = baseCenterY + offsetY;

    const maxRadius = Math.min(width, height) * (isMobile ? 0.34 : 0.36);

    // 1. Subtle Ambient Radial Glow
    const glow = ctx.createRadialGradient(cx, cy, maxRadius * 0.08, cx, cy, maxRadius * 1.45);
    glow.addColorStop(0, 'rgba(255, 59, 29, 0.14)');
    glow.addColorStop(0.55, 'rgba(242, 239, 233, 0.03)');
    glow.addColorStop(1, 'rgba(11, 11, 12, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    // 2. Calibrated Hairline Crosshairs
    ctx.strokeStyle = 'rgba(242, 239, 233, 0.07)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - maxRadius * 1.45, cy);
    ctx.lineTo(cx + maxRadius * 1.45, cy);
    ctx.moveTo(cx, cy - maxRadius * 1.45);
    ctx.lineTo(cx, cy + maxRadius * 1.45);
    ctx.stroke();

    // 3. Outer Bezel with Precision Tick Marks
    const outerR = maxRadius;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(t * 0.08);

    ctx.strokeStyle = 'rgba(242, 239, 233, 0.14)';
    ctx.beginPath();
    ctx.arc(0, 0, outerR, 0, Math.PI * 2);
    ctx.stroke();

    const tickCount = 60;
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const isMajor = i % 5 === 0;
      const inner = outerR - (isMajor ? 12 : 5);
      ctx.strokeStyle = isMajor ? 'rgba(255, 59, 29, 0.55)' : 'rgba(242, 239, 233, 0.18)';
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
      ctx.lineTo(Math.cos(angle) * outerR, Math.sin(angle) * outerR);
      ctx.stroke();
    }
    ctx.restore();

    // 4. Counter-Rotating Aperture Blades Ring
    const midR = maxRadius * (0.68 + pointer.speed * 0.035);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-t * 0.16);

    ctx.strokeStyle = 'rgba(242, 239, 233, 0.22)';
    ctx.setLineDash([10, 14]);
    ctx.beginPath();
    ctx.arc(0, 0, midR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Geometric Shutter Chords
    const blades = 6;
    ctx.strokeStyle = 'rgba(255, 59, 29, 0.28)';
    for (let b = 0; b < blades; b++) {
      const a1 = (b / blades) * Math.PI * 2;
      const a2 = a1 + Math.PI * 0.42;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a1) * midR, Math.sin(a1) * midR);
      ctx.lineTo(Math.cos(a2) * (midR * 0.48), Math.sin(a2) * (midR * 0.48));
      ctx.stroke();
    }
    ctx.restore();

    // 5. Inner Core & Orbital Signal Nodes
    const coreR = maxRadius * 0.28;
    ctx.strokeStyle = 'rgba(242, 239, 233, 0.3)';
    ctx.beginPath();
    ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
    ctx.stroke();

    // Orbiting Calibration Dots
    for (let k = 0; k < 3; k++) {
      const orbitR = maxRadius * (0.44 + k * 0.18);
      const orbitAngle = t * (0.28 + k * 0.14) * (k % 2 === 0 ? 1 : -1) + k * 2.1;
      const dx = cx + Math.cos(orbitAngle) * orbitR;
      const dy = cy + Math.sin(orbitAngle) * orbitR;

      ctx.fillStyle = k === 1 ? '#FF3B1D' : '#F2EFE9';
      ctx.beginPath();
      ctx.arc(dx, dy, k === 1 ? 3.2 : 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function tick() {
    if (document.hidden || reducedMotionQuery.matches) {
      rafId = null;
      return;
    }

    // Smooth cursor inertia + decay
    pointer.x += (pointer.targetX - pointer.x) * 0.08;
    pointer.y += (pointer.targetY - pointer.y) * 0.08;
    pointer.speed *= 0.92;

    time += 0.016 + pointer.speed * 0.02;
    drawFrame(time);
    rafId = window.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (!rafId && !document.hidden && !reducedMotionQuery.matches) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function handleVisibilityChange() {
    document.body.classList.toggle('is-tab-hidden', document.hidden);
    if (document.hidden) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else {
      startLoop();
    }
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  document.addEventListener('visibilitychange', handleVisibilityChange);
  reducedMotionQuery.addEventListener('change', () => {
    if (reducedMotionQuery.matches && rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
      drawFrame(0);
    } else {
      startLoop();
    }
  });

  resize();
  if (reducedMotionQuery.matches) {
    drawFrame(0);
  } else {
    startLoop();
  }
}
