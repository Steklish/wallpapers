/**
 * DEFAULT PARALLAX • MULTI-PLANE LIVE WALLPAPER
 * Stripped down to essentials for maximum Wallpaper Engine stability:
 *  - Cursor-following 4-layer depth parallax + 3D tilt
 *  - Optional idle harmonic drift when cursor is still
 *  - Noise, screen damage & edge chroma visual overlays
 *  - Direct Wallpaper Engine wallpaperPropertyListener (no audio/playback/touch/key/mouseleave inputs)
 */

(function () {
  'use strict';

  // --- Configuration State ---
  const config = {
    parallaxIntensity: 0.15,   // 0.0 to 2.5 (Default: 15%)
    zoomScale: 1.10,           // 1.02 to 1.35 (Default: 110%)
    smoothing: 0.03,           // 0.01 to 0.30 (Default: 0.03)
    maxTilt: 3.0,              // 0 to 12 degrees (Default: 3.0°)
    enableIdleFloat: true,     // Gentle drift when cursor is still
    idleFloatStrength: 1.0,    // 0.0 to 2.0 (Default: 100%)
    idleTimeoutMs: 2500,
    enableCursorLight: false,

    // Layer Depths (px at intensity 1.0)
    depthBase: -14,            // base.png
    depthDeepParticles: 8,     // deep particles behind 2nd/3rd/4th
    depth2nd: 30,              // 2nd.png
    depthGlow: 22,             // deep back glow under dark layers
    depthFog: 44,              // drifting fog between back & dark foreground
    depth3rd: 60,              // 3rd.png
    depthGeoVines: 66,         // brutalist geometry
    depthClockBack: 68,        // back clock duplicate behind main clock
    depthClock: 72,            // big DarkReborn clock behind 4th.png
    depth4th: 88,              // 4th.png

    // Clock & Back Duplicate Clock
    showClock: true,
    clockColor: [235, 246, 224],
    clockSecColor: [168, 255, 72],
    clockOpacity: 0.90,
    clockX: 50,
    clockY: 48,
    clockScale: 1.0,
    showClockBack: true,
    clockBackOpacity: 0.55,
    clockBackColor: [168, 255, 72],
    clockBackScale: 1.04,
    clockBackOffsetX: 8,
    clockBackOffsetY: 6,
    clockBackOutlineOnly: true,
    clockBackOutlineWidth: 1.8,
    clockBackLetterSpacing: 0,
    clockBackBlur: 0,
    clockBackBlendMode: 'normal',
    clockBackShowSub: true,
    showGeoVines: true,
    geoVinesOpacity: 0.75,
    geoVinesX: 50,
    geoVinesY: 50,
    geoVinesScale: 1.0,
    geoColor: [168, 255, 72],
    geoSpeed: 1.0,
    geoDensity: 1.0,
    geoLineWidth: 1.4,
    geoGlitchAmount: 1.0,

    // Back Glow, Fog, Particles, Warp & Light Colors
    backGlowIntensity: 1.0,    // 0.0 to 2.0 (Default: 100%)
    fogIntensity: 1.0,         // 0.0 to 2.0 (Default: 100%)
    particlesOpacity: 1.0,     // 0.0 to 2.0 (Default: 100%)
    backDriftSpeed: 1.0,       // 0.0 to 2.0 (Default: 100%)
    backWarpStrength: 1.0,     // 0.0 to 2.0 (Default: 100%)
    backLightColor: [168, 255, 72],
    fogColor: [168, 255, 72],
    particlesColor: [168, 255, 72],
    cursorLightColor: [235, 255, 235],

    // Post-processing Overlays
    noiseOpacity: 0.49,
    noiseBlendMode: 'overlay',
    edgeChroma: 25,
    damageOpacity: 0.07,
    damageOpacityPng: 0.0,
    damageStyle: 'grunge',
    showCalibration: false
  };

  // --- DOM Elements ---
  const elements = {
    scene: document.getElementById('parallaxScene'),
    layerBase: document.getElementById('layerBase'),
    deepParticlesCanvas: document.getElementById('deepParticlesCanvas'),
    layer2nd: document.getElementById('layer2nd'),
    backGlowLayer: document.getElementById('backGlowLayer'),
    overBloomLayer: document.getElementById('overBloomLayer'),
    backFogCanvas: document.getElementById('backFogCanvas'),
    midParticlesCanvas: document.getElementById('midParticlesCanvas'),
    layer3rd: document.getElementById('layer3rd'),
    vineGeoCanvas: document.getElementById('vineGeoCanvas'),
    clockBackLayer: document.getElementById('clockBackLayer'),
    clockBackCard: document.getElementById('clockBackCard'),
    clockBackMain: document.getElementById('clockBackMain'),
    clockBackSub: document.getElementById('clockBackSub'),
    clockBackWeekday: document.getElementById('clockBackWeekday'),
    clockBackDate: document.getElementById('clockBackDate'),
    clockBackSec: document.getElementById('clockBackSec'),
    clockLayer: document.getElementById('clockLayer'),
    clockCard: document.getElementById('clockCard'),
    clockMain: document.getElementById('clockMain'),
    clockWeekday: document.getElementById('clockWeekday'),
    clockDate: document.getElementById('clockDate'),
    clockSec: document.getElementById('clockSec'),
    layer4th: document.getElementById('layer4th'),
    calibrationGrid: document.getElementById('calibrationGrid'),
    rShiftFe: document.getElementById('rShiftFe'),
    bShiftFe: document.getElementById('bShiftFe'),
    backWarpTurb: document.getElementById('backWarpTurb'),
    backWarpDisp: document.getElementById('backWarpDisp')
  };

  // --- Motion State (all timestamps use performance.now()) ---
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let cursorCanvasX = 480;
  let cursorCanvasY = 270;
  let cursorVelX = 0;
  let cursorVelY = 0;
  let lastMouseMoveTime = performance.now();
  let lastFrameTime = performance.now();

  const fogCtx = elements.backFogCanvas ? elements.backFogCanvas.getContext('2d') : null;
  const midParticlesCtx = elements.midParticlesCanvas ? elements.midParticlesCanvas.getContext('2d') : null;
  const deepParticlesCtx = elements.deepParticlesCanvas ? elements.deepParticlesCanvas.getContext('2d') : null;
  const vineGeoCtx = elements.vineGeoCanvas ? elements.vineGeoCanvas.getContext('2d') : null;

  let lastClockKey = '';

  function updateClock() {
    if (!config.showClock || !elements.clockMain) return;
    const now = new Date();
    const key = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
    if (key === lastClockKey) return;
    lastClockKey = key;

    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const weekdays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

    const timeText = `${hh}:${mm}`;
    const dayText = weekdays[now.getDay()];
    const dateText = `${months[now.getMonth()]} ${now.getDate()}`;

    elements.clockMain.textContent = timeText;
    if (elements.clockWeekday) elements.clockWeekday.textContent = dayText;
    if (elements.clockDate) elements.clockDate.textContent = dateText;
    if (elements.clockSec) elements.clockSec.textContent = ss;

    if (elements.clockBackMain) elements.clockBackMain.textContent = timeText;
    if (elements.clockBackWeekday) elements.clockBackWeekday.textContent = dayText;
    if (elements.clockBackDate) elements.clockBackDate.textContent = dateText;
    if (elements.clockBackSec) elements.clockBackSec.textContent = ss;
  }

  // --- Brutalist Glitch-Grid & Pixel-Sort Geometry (Matches Wallpaper Style) ---
  const geoFrames = [
    { cx: 0.50, cy: 0.48, size: 390, rotSpeed: 0.045, style: 'brackets', alpha: 0.42 },
    { cx: 0.50, cy: 0.48, size: 310, rotSpeed: -0.06, style: 'diamond', alpha: 0.34 },
    { cx: 0.50, cy: 0.48, size: 480, rotSpeed: 0.025, style: 'ticks', alpha: 0.24 },
    { cx: 0.20, cy: 0.30, size: 150, rotSpeed: -0.08, style: 'brackets', alpha: 0.28 },
    { cx: 0.80, cy: 0.68, size: 170, rotSpeed: 0.07, style: 'diamond', alpha: 0.28 }
  ];

  const geoCheckers = [];
  const geoScanBars = [];

  function initBrutalistGeometry() {
    geoCheckers.length = 0;
    for (let i = 0; i < 18; i++) {
      geoCheckers.push({
        x: Math.random(),
        y: Math.random(),
        cols: 3 + (i % 3),
        rows: 3 + ((i + 1) % 3),
        cell: 6 + (i % 4) * 3,
        vy: -(0.008 + Math.random() * 0.014),
        phase: Math.random() * Math.PI * 2,
        alpha: 0.16 + Math.random() * 0.24
      });
    }

    geoScanBars.length = 0;
    for (let i = 0; i < 28; i++) {
      geoScanBars.push({
        x: Math.random(),
        y: Math.random(),
        w: 1.2 + Math.random() * 2.8,
        h: 40 + Math.random() * 140,
        vy: -(0.02 + Math.random() * 0.05),
        phase: Math.random() * Math.PI * 2,
        alpha: 0.14 + Math.random() * 0.30
      });
    }
  }

  function updateVineGeometry(now) {
    if (!vineGeoCtx || !elements.vineGeoCanvas || !config.showGeoVines || config.geoVinesOpacity <= 0.01) return;
    const w = elements.vineGeoCanvas.width;
    const h = elements.vineGeoCanvas.height;
    vineGeoCtx.clearRect(0, 0, w, h);

    const speed = Number.isFinite(config.geoSpeed) ? config.geoSpeed : 1.0;
    const density = Math.max(0.2, Math.min(2.0, Number.isFinite(config.geoDensity) ? config.geoDensity : 1.0));
    const lw = Math.max(0.5, Number.isFinite(config.geoLineWidth) ? config.geoLineWidth : 1.4);
    const glitch = Math.max(0, Number.isFinite(config.geoGlitchAmount) ? config.geoGlitchAmount : 1.0);
    const t = now * 0.0005 * speed;
    const [r, g, b] = config.geoColor;
    const shiftX = (config.geoVinesX - 50) / 100;
    const shiftY = (config.geoVinesY - 50) / 100;
    const vScale = Number.isFinite(config.geoVinesScale) ? config.geoVinesScale : 1.0;

    // 1. Vertical Pixel-Sort Scan Bars
    const barCount = Math.max(1, Math.min(geoScanBars.length, Math.round(geoScanBars.length * density * 0.65)));
    for (let i = 0; i < barCount; i++) {
      const bar = geoScanBars[i];
      const yNorm = ((bar.y + t * bar.vy * 1.4) % 1.2 + 1.2) % 1.2 - 0.1;
      const glitchPulse = Math.sin(t * 7.5 + bar.phase * 3.0) > 0.92 ? (Math.sin(now * 0.08 + i) * 9 * glitch) : 0;
      const bx = ((bar.x + shiftX * 0.5) % 1 + 1) % 1 * w + glitchPulse;
      const by = yNorm * h;
      const bh = bar.h * vScale * (0.8 + 0.35 * Math.sin(t * 1.6 + bar.phase));
      const a = bar.alpha * (0.65 + 0.35 * Math.sin(t * 2.0 + bar.phase));

      const grad = vineGeoCtx.createLinearGradient(bx, by, bx, by + bh);
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
      grad.addColorStop(0.35, `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`);
      grad.addColorStop(0.75, `rgba(${Math.min(255, r + 45)}, ${Math.min(255, g + 30)}, ${Math.min(255, b + 45)}, ${(a * 1.15).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
      vineGeoCtx.fillStyle = grad;
      vineGeoCtx.fillRect(bx, by, bar.w * Math.max(0.8, lw * 0.75), bh);
    }

    // 2. Drifting Checkerboard Pixel Matrices
    const checkerCount = Math.max(1, Math.min(geoCheckers.length, Math.round(geoCheckers.length * density * 0.65)));
    for (let i = 0; i < checkerCount; i++) {
      const ck = geoCheckers[i];
      const yNorm = ((ck.y + t * ck.vy) % 1.2 + 1.2) % 1.2 - 0.1;
      const cx = ((ck.x + shiftX * 0.6) % 1 + 1) % 1 * w;
      const cy = yNorm * h;
      const cell = ck.cell * vScale;
      const phaseStep = Math.floor(t * 2.5 + ck.phase);
      const a = ck.alpha * (0.5 + 0.5 * Math.sin(t * 1.3 + ck.phase));
      vineGeoCtx.fillStyle = `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;

      for (let row = 0; row < ck.rows; row++) {
        for (let col = 0; col < ck.cols; col++) {
          if ((row + col + (glitch > 0.2 ? phaseStep : 0)) % 2 === 0) {
            vineGeoCtx.fillRect(cx + col * cell, cy + row * cell, cell - 1, cell - 1);
          }
        }
      }
    }

    // 3. Angular Brutalist Frames, Corner Brackets & Stepped Diamonds
    const frameCount = Math.max(1, Math.min(geoFrames.length, Math.round(geoFrames.length * Math.min(1.0, density))));
    for (let i = 0; i < frameCount; i++) {
      const f = geoFrames[i];
      const breathe = 1.0 + 0.03 * Math.sin(t * 1.1 + i * 1.4);
      const half = (f.size * 0.5) * breathe * vScale;
      const jitterX = Math.sin(t * 9.0 + i * 5.0) > 0.94 ? (Math.cos(now * 0.1 + i) * 6 * glitch) : 0;
      const ox = (f.cx + shiftX) * w + Math.sin(t * 0.55 + i) * 10 + jitterX;
      const oy = (f.cy + shiftY) * h + Math.cos(t * 0.45 + i) * 8;
      const angle = (f.style === 'diamond' ? Math.PI / 4 : 0) + Math.sin(t * f.rotSpeed * 6.0 + i) * 0.14;

      vineGeoCtx.save();
      vineGeoCtx.translate(ox, oy);
      vineGeoCtx.rotate(angle);
      vineGeoCtx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${f.alpha})`;
      vineGeoCtx.lineWidth = lw;

      if (f.style === 'brackets') {
        const leg = half * 0.34;
        const corners = [
          [-half, -half, 1, 1],
          [half, -half, -1, 1],
          [half, half, -1, -1],
          [-half, half, 1, -1]
        ];
        for (let c = 0; c < corners.length; c++) {
          const [x, y, sx, sy] = corners[c];
          vineGeoCtx.beginPath();
          vineGeoCtx.moveTo(x + sx * leg, y);
          vineGeoCtx.lineTo(x, y);
          vineGeoCtx.lineTo(x, y + sy * leg);
          vineGeoCtx.stroke();
        }
        // Small crosshair ticks on midpoints
        vineGeoCtx.lineWidth = lw * 0.7;
        vineGeoCtx.beginPath();
        vineGeoCtx.moveTo(-half - 8, 0);
        vineGeoCtx.lineTo(-half + 8, 0);
        vineGeoCtx.moveTo(half - 8, 0);
        vineGeoCtx.lineTo(half + 8, 0);
        vineGeoCtx.stroke();
      } else if (f.style === 'diamond') {
        vineGeoCtx.setLineDash([14, 10]);
        vineGeoCtx.strokeRect(-half, -half, half * 2, half * 2);
        vineGeoCtx.setLineDash([]);
        // Corner pixel squares
        vineGeoCtx.fillStyle = `rgba(${Math.min(255, r + 40)}, ${Math.min(255, g + 25)}, ${Math.min(255, b + 40)}, ${(f.alpha * 1.4).toFixed(3)})`;
        const sq = Math.max(3, lw * 2.8);
        vineGeoCtx.fillRect(-half - sq * 0.5, -half - sq * 0.5, sq, sq);
        vineGeoCtx.fillRect(half - sq * 0.5, -half - sq * 0.5, sq, sq);
        vineGeoCtx.fillRect(half - sq * 0.5, half - sq * 0.5, sq, sq);
        vineGeoCtx.fillRect(-half - sq * 0.5, half - sq * 0.5, sq, sq);
      } else {
        // Stepped outer architectural reticle ticks
        vineGeoCtx.lineWidth = lw * 0.8;
        const steps = 12;
        const span = half * 2;
        for (let s = 0; s <= steps; s++) {
          const pos = -half + (s / steps) * span;
          const tick = (s % 3 === 0) ? 10 : 5;
          vineGeoCtx.beginPath();
          vineGeoCtx.moveTo(pos, -half);
          vineGeoCtx.lineTo(pos, -half - tick);
          vineGeoCtx.moveTo(pos, half);
          vineGeoCtx.lineTo(pos, half + tick);
          vineGeoCtx.stroke();
        }
      }

      vineGeoCtx.restore();
    }
  }

  // --- Pre-rendered Soft Fog Puff & Particle Sprites ---
  let fogSprite = null;
  let crispParticleSprite = null;
  let blurredParticleSprite = null;
  const fogClouds = [];
  const spores = [];
  const deepParticles = [];
  let lastWarpUpdate = 0;

  function rebuildFogSprite() {
    const [r, g, b] = config.fogColor;

    // 1. Fog cloud puff
    const sc = document.createElement('canvas');
    sc.width = 256;
    sc.height = 256;
    const sctx = sc.getContext('2d');
    const gRad = sctx.createRadialGradient(128, 128, 8, 128, 128, 128);
    gRad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.34)`);
    gRad.addColorStop(0.42, `rgba(${Math.round(r * 0.68)}, ${Math.round(g * 0.80)}, ${Math.round(b * 0.80)}, 0.16)`);
    gRad.addColorStop(0.75, `rgba(${Math.round(r * 0.40)}, ${Math.round(g * 0.52)}, ${Math.round(b * 0.52)}, 0.05)`);
    gRad.addColorStop(1, `rgba(${Math.round(r * 0.25)}, ${Math.round(g * 0.35)}, ${Math.round(b * 0.35)}, 0)`);
    sctx.fillStyle = gRad;
    sctx.fillRect(0, 0, 256, 256);
    fogSprite = sc;
  }

  function rebuildParticleSprites() {
    const [r, g, b] = config.particlesColor;

    // 1. Crisp glowing particle sprite
    const cp = document.createElement('canvas');
    cp.width = 64;
    cp.height = 64;
    const cctx = cp.getContext('2d');
    const cg = cctx.createRadialGradient(32, 32, 1, 32, 32, 32);
    cg.addColorStop(0, `rgba(255, 255, 255, 0.95)`);
    cg.addColorStop(0.22, `rgba(${r}, ${g}, ${b}, 0.85)`);
    cg.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, 0.22)`);
    cg.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    cctx.fillStyle = cg;
    cctx.fillRect(0, 0, 64, 64);
    crispParticleSprite = cp;

    // 2. Large blurred bokeh particle sprite
    const bp = document.createElement('canvas');
    bp.width = 128;
    bp.height = 128;
    const bctx = bp.getContext('2d');
    const bg = bctx.createRadialGradient(64, 64, 4, 64, 64, 64);
    bg.addColorStop(0, `rgba(${Math.min(255, r + 40)}, ${Math.min(255, g + 30)}, ${Math.min(255, b + 40)}, 0.55)`);
    bg.addColorStop(0.38, `rgba(${r}, ${g}, ${b}, 0.28)`);
    bg.addColorStop(0.72, `rgba(${r}, ${g}, ${b}, 0.08)`);
    bg.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    bctx.fillStyle = bg;
    bctx.fillRect(0, 0, 128, 128);
    blurredParticleSprite = bp;
  }

  function createParticle(isDeep) {
    const roll = Math.random();
    const isBlurred = roll < 0.34; // ~34% large blurred bokeh orbs
    const isBig = isBlurred || roll < 0.52;
    const size = isBlurred
      ? (isDeep ? 18 + Math.random() * 26 : 24 + Math.random() * 36)
      : (isBig ? (8 + Math.random() * 9) : (3 + Math.random() * 5));

    return {
      x: Math.random() * 960,
      y: Math.random() * 540,
      vx: (Math.random() - 0.5) * (isDeep ? 3.5 : 5.0),
      vy: -(isDeep ? (2.0 + Math.random() * 5.0) : (3.0 + Math.random() * 7.5)),
      offsetX: 0,
      offsetY: 0,
      size,
      blurred: isBlurred,
      alpha: isBlurred ? (0.18 + Math.random() * 0.26) : (0.28 + Math.random() * 0.52),
      phase: Math.random() * Math.PI * 2,
      polarity: Math.random() < 0.5 ? 1 : -1 // Alternating cursor response
    };
  }

  function initFogAndSpores() {
    rebuildFogSprite();
    rebuildParticleSprites();

    fogClouds.length = 0;
    for (let i = 0; i < 14; i++) {
      fogClouds.push({
        x: Math.random() * 960,
        y: 80 + Math.random() * 420,
        vx: (Math.random() < 0.5 ? 1 : -1) * (5 + Math.random() * 9),
        vy: -(1.2 + Math.random() * 3),
        size: 260 + Math.random() * 340,
        alpha: 0.22 + Math.random() * 0.26,
        phase: Math.random() * Math.PI * 2
      });
    }

    spores.length = 0;
    for (let i = 0; i < 65; i++) {
      spores.push(createParticle(false));
    }

    deepParticles.length = 0;
    for (let i = 0; i < 70; i++) {
      deepParticles.push(createParticle(true));
    }
  }

  function stepAndDrawParticles(ctx, list, w, h, dt, now, speedMult, cursorStrength) {
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      p.phase += dt * 0.85;
      // Calm base float
      p.x += (p.vx + Math.sin(p.phase) * 3.2) * dt * speedMult;
      p.y += p.vy * dt * speedMult;

      if (p.y < -p.size) {
        p.y = h + p.size;
        p.x = Math.random() * w;
        p.offsetX = 0;
        p.offsetY = 0;
      }
      if (p.x < -p.size) p.x = w + p.size;
      if (p.x > w + p.size) p.x = -p.size;

      // Alternating cursor interaction: attraction/repulsion + wake swirl
      const dx = p.x - cursorCanvasX;
      const dy = p.y - cursorCanvasY;
      const dist = Math.hypot(dx, dy);
      const radius = 190;
      let targetOffX = 0;
      let targetOffY = 0;
      let proximityBoost = 0;

      if (dist < radius && dist > 1) {
        const falloff = Math.pow(1 - dist / radius, 1.8);
        proximityBoost = falloff;
        // Alternate direction by polarity (+1 pulls & follows wake, -1 parts away & counter-swirls)
        const dir = p.polarity;
        const radialForce = dir * -26 * falloff * cursorStrength;
        const swirlX = (-dy / dist) * dir * 18 * falloff * cursorStrength;
        const swirlY = (dx / dist) * dir * 18 * falloff * cursorStrength;
        targetOffX = (dx / dist) * radialForce + swirlX + cursorVelX * dir * 0.06 * falloff;
        targetOffY = (dy / dist) * radialForce + swirlY + cursorVelY * dir * 0.06 * falloff;
      }

      const lerp = 1.0 - Math.pow(0.92, dt * 60);
      p.offsetX += (targetOffX - p.offsetX) * lerp;
      p.offsetY += (targetOffY - p.offsetY) * lerp;

      const drawX = p.x + p.offsetX;
      const drawY = p.y + p.offsetY;
      const pulse = 0.65 + 0.35 * Math.sin(p.phase * 1.4 + now * 0.0008);
      const a = Math.min(1, p.alpha * pulse + proximityBoost * 0.22);

      const sprite = p.blurred ? blurredParticleSprite : crispParticleSprite;
      if (sprite) {
        ctx.globalAlpha = a;
        ctx.drawImage(sprite, drawX - p.size * 0.5, drawY - p.size * 0.5, p.size, p.size);
      }
    }
    ctx.globalAlpha = 1;
  }

  function updateDeepParticles(dt, now) {
    if (!deepParticlesCtx || !elements.deepParticlesCanvas || config.particlesOpacity <= 0.01) return;
    const w = elements.deepParticlesCanvas.width;
    const h = elements.deepParticlesCanvas.height;
    deepParticlesCtx.clearRect(0, 0, w, h);

    const speedMult = Number.isFinite(config.backDriftSpeed) ? config.backDriftSpeed : 1.0;
    stepAndDrawParticles(deepParticlesCtx, deepParticles, w, h, dt, now, speedMult, 0.65);
  }

  function updateMidParticles(dt, now) {
    if (!midParticlesCtx || !elements.midParticlesCanvas || config.particlesOpacity <= 0.01) return;
    const w = elements.midParticlesCanvas.width;
    const h = elements.midParticlesCanvas.height;
    midParticlesCtx.clearRect(0, 0, w, h);

    const speedMult = Number.isFinite(config.backDriftSpeed) ? config.backDriftSpeed : 1.0;
    stepAndDrawParticles(midParticlesCtx, spores, w, h, dt, now, speedMult, 1.0);
  }

  function updateBackFog(dt) {
    if (!fogCtx || !elements.backFogCanvas || config.fogIntensity <= 0.01) return;
    const w = elements.backFogCanvas.width;
    const h = elements.backFogCanvas.height;
    fogCtx.clearRect(0, 0, w, h);

    const speedMult = Number.isFinite(config.backDriftSpeed) ? config.backDriftSpeed : 1.0;

    if (fogSprite) {
      for (let i = 0; i < fogClouds.length; i++) {
        const c = fogClouds[i];
        c.phase += dt * 0.45 * speedMult;
        c.x += (c.vx + Math.sin(c.phase) * 4) * dt * speedMult;
        c.y += (c.vy + Math.cos(c.phase * 0.8) * 2) * dt * speedMult;

        if (c.x < -c.size) c.x = w + c.size * 0.5;
        if (c.x > w + c.size) c.x = -c.size * 0.5;
        if (c.y < -c.size * 0.6) c.y = h + c.size * 0.4;

        fogCtx.globalAlpha = c.alpha * (0.78 + 0.22 * Math.sin(c.phase * 1.1));
        fogCtx.drawImage(fogSprite, c.x - c.size * 0.5, c.y - c.size * 0.5, c.size, c.size);
      }
    }
    fogCtx.globalAlpha = 1;
  }

  function safeFloat(val, fallback) {
    const n = parseFloat(val);
    return Number.isFinite(n) ? n : fallback;
  }

  function applyStyles() {
    const root = document.documentElement;
    root.style.setProperty('--zoom-scale', config.zoomScale.toString());
    root.style.setProperty('--noise-opacity', config.noiseOpacity.toString());
    root.style.setProperty('--noise-blend-mode', config.noiseBlendMode);

    let effJpgOpacity = config.damageOpacity;
    let effPngOpacity = config.damageOpacityPng;
    if (config.damageStyle === 'none') {
      effJpgOpacity = 0;
      effPngOpacity = 0;
    } else if (config.damageStyle === 'grunge') {
      effPngOpacity = 0;
    } else if (config.damageStyle === 'cracks') {
      effJpgOpacity = 0;
    }
    root.style.setProperty('--damage-opacity', effJpgOpacity.toString());
    root.style.setProperty('--damage-opacity-2', effPngOpacity.toString());

    const chromaPct = Number.isFinite(config.edgeChroma) ? config.edgeChroma : 25;
    const chromaShift = (chromaPct / 100) * 3.2;
    if (elements.rShiftFe) {
      elements.rShiftFe.setAttribute('dx', chromaShift.toFixed(2));
      elements.rShiftFe.setAttribute('dy', (chromaShift * 0.35).toFixed(2));
    }
    if (elements.bShiftFe) {
      elements.bShiftFe.setAttribute('dx', (-chromaShift).toFixed(2));
      elements.bShiftFe.setAttribute('dy', (-chromaShift * 0.35).toFixed(2));
    }
    root.style.setProperty('--edge-chroma-opacity', (chromaPct / 100 * 0.6).toFixed(2));
    if (elements.scene) {
      elements.scene.style.filter = chromaPct <= 0.5 ? 'none' : 'url(#edgeChromaFilter)';
    }
    if (elements.layer3rd) elements.layer3rd.style.filter = 'none';
    if (elements.layer4th) elements.layer4th.style.filter = 'none';

    root.style.setProperty('--cursor-light-opacity', config.enableCursorLight ? '0.85' : '0');
    root.style.setProperty('--back-glow-opacity', Math.min(1.0, 0.75 * config.backGlowIntensity).toFixed(3));
    root.style.setProperty('--over-bloom-opacity', Math.min(0.85, 0.45 * config.backGlowIntensity).toFixed(3));
    root.style.setProperty('--fog-opacity', Math.min(1.0, 0.65 * config.fogIntensity).toFixed(3));
    root.style.setProperty('--particles-opacity', Math.min(1.0, 0.85 * config.particlesOpacity).toFixed(3));
    root.style.setProperty('--clock-opacity', config.clockOpacity.toString());
    root.style.setProperty('--clock-x', `${config.clockX}%`);
    root.style.setProperty('--clock-y', `${config.clockY}%`);
    root.style.setProperty('--clock-scale', config.clockScale.toString());
    const [clr, clg, clb] = config.clockColor;
    root.style.setProperty('--clock-rgb', `${clr}, ${clg}, ${clb}`);
    const [csr, csg, csb] = config.clockSecColor;
    root.style.setProperty('--clock-sec-rgb', `${csr}, ${csg}, ${csb}`);

    root.style.setProperty('--clock-back-opacity', config.clockBackOpacity.toString());
    const [cbr, cbg, cbb] = config.clockBackColor;
    root.style.setProperty('--clock-back-rgb', `${cbr}, ${cbg}, ${cbb}`);
    root.style.setProperty('--clock-back-scale', config.clockBackScale.toString());
    root.style.setProperty('--clock-back-offset-x', `${config.clockBackOffsetX}px`);
    root.style.setProperty('--clock-back-offset-y', `${config.clockBackOffsetY}px`);
    root.style.setProperty('--clock-back-outline-width', `${config.clockBackOutlineWidth}px`);
    root.style.setProperty('--clock-back-letter-spacing', `${config.clockBackLetterSpacing}px`);
    root.style.setProperty('--clock-back-blur', `${config.clockBackBlur}px`);
    root.style.setProperty('--clock-back-blend-mode', config.clockBackBlendMode);

    root.style.setProperty('--geo-vines-opacity', Math.min(1.0, config.geoVinesOpacity).toFixed(3));

    if (elements.clockLayer) {
      elements.clockLayer.style.display = config.showClock ? 'block' : 'none';
    }
    if (elements.clockBackLayer) {
      elements.clockBackLayer.style.display = (config.showClock && config.showClockBack) ? 'block' : 'none';
    }
    if (elements.clockBackCard) {
      elements.clockBackCard.classList.toggle('clock-back-outline', !!config.clockBackOutlineOnly);
    }
    if (elements.clockBackSub) {
      elements.clockBackSub.style.display = config.clockBackShowSub ? 'flex' : 'none';
    }
    if (elements.vineGeoCanvas) {
      elements.vineGeoCanvas.style.display = (config.showGeoVines && config.geoVinesOpacity > 0.01) ? 'block' : 'none';
    }

    const [br, bg, bb] = config.backLightColor;
    root.style.setProperty('--back-glow-rgb', `${br}, ${bg}, ${bb}`);
    root.style.setProperty('--back-glow-mid-rgb', `${Math.round(br * 0.66)}, ${Math.round(bg * 0.84)}, ${Math.round(bb * 0.62)}`);
    const [cr, cg, cb] = config.cursorLightColor;
    root.style.setProperty('--cursor-light-rgb', `${cr}, ${cg}, ${cb}`);

    const warpFilter = config.backWarpStrength > 0.01 ? 'url(#backWarpFilter)' : 'none';
    if (elements.backWarpDisp) {
      elements.backWarpDisp.setAttribute('scale', (16 * config.backWarpStrength).toFixed(1));
    }
    if (elements.layerBase) elements.layerBase.style.filter = warpFilter;
    if (elements.layer2nd) elements.layer2nd.style.filter = warpFilter;

    if (elements.backFogCanvas) {
      elements.backFogCanvas.style.display = config.fogIntensity > 0.01 ? 'block' : 'none';
    }
    if (elements.deepParticlesCanvas) {
      elements.deepParticlesCanvas.style.display = config.particlesOpacity > 0.01 ? 'block' : 'none';
    }
    if (elements.midParticlesCanvas) {
      elements.midParticlesCanvas.style.display = config.particlesOpacity > 0.01 ? 'block' : 'none';
    }
    if (elements.backGlowLayer) {
      elements.backGlowLayer.style.display = config.backGlowIntensity > 0.01 ? 'block' : 'none';
    }
    if (elements.overBloomLayer) {
      elements.overBloomLayer.style.display = config.backGlowIntensity > 0.01 ? 'block' : 'none';
    }

    if (elements.calibrationGrid) {
      elements.calibrationGrid.classList.toggle('hidden', !config.showCalibration);
    }
  }

  // --- Essential Input: Cursor Following Only ---
  window.addEventListener('mousemove', function (e) {
    const w = window.innerWidth > 0 ? window.innerWidth : 1920;
    const h = window.innerHeight > 0 ? window.innerHeight : 1080;
    const nx = ((e.clientX / w) - 0.5) * 2.0;
    const ny = ((e.clientY / h) - 0.5) * 2.0;
    if (!Number.isFinite(nx) || !Number.isFinite(ny)) return;

    targetX = Math.max(-1.0, Math.min(1.0, nx));
    targetY = Math.max(-1.0, Math.min(1.0, ny));
    const nextCx = (e.clientX / w) * 960;
    const nextCy = (e.clientY / h) * 540;
    cursorVelX = Math.max(-400, Math.min(400, nextCx - cursorCanvasX));
    cursorVelY = Math.max(-400, Math.min(400, nextCy - cursorCanvasY));
    cursorCanvasX = nextCx;
    cursorCanvasY = nextCy;
    lastMouseMoveTime = performance.now();

    if (config.enableCursorLight) {
      document.documentElement.style.setProperty('--mouse-screen-x', e.clientX + 'px');
      document.documentElement.style.setProperty('--mouse-screen-y', e.clientY + 'px');
    }
  });

  // --- Direct Wallpaper Engine Property Listener ---
  window.wallpaperPropertyListener = {
    applyUserProperties: function (properties) {
      if (!properties) return;
      try {
        if (properties.parallaxIntensity) {
          config.parallaxIntensity = Math.max(0, safeFloat(properties.parallaxIntensity.value, 15) / 100);
        }
        if (properties.zoomScale) {
          config.zoomScale = Math.max(1.0, safeFloat(properties.zoomScale.value, 110) / 100);
        }
        if (properties.smoothing) {
          config.smoothing = Math.min(0.95, Math.max(0.005, safeFloat(properties.smoothing.value, 0.03)));
        }
        if (properties.maxTilt) {
          config.maxTilt = Math.max(0, safeFloat(properties.maxTilt.value, 3.0));
        }
        if (properties.enableIdleFloat) {
          config.enableIdleFloat = !!properties.enableIdleFloat.value;
        }
        if (properties.idleFloatStrength) {
          config.idleFloatStrength = Math.max(0, safeFloat(properties.idleFloatStrength.value, 100) / 100);
        }
        if (properties.enableCursorLight) {
          config.enableCursorLight = !!properties.enableCursorLight.value;
        }
        if (properties.noiseOpacity) {
          config.noiseOpacity = Math.max(0, Math.min(1, safeFloat(properties.noiseOpacity.value, 49) / 100));
        }
        if (properties.edgeChroma) {
          config.edgeChroma = Math.max(0, safeFloat(properties.edgeChroma.value, 25));
        }
        if (properties.noiseBlendMode) {
          const modes = ['overlay', 'soft-light', 'screen'];
          const v = properties.noiseBlendMode.value;
          config.noiseBlendMode = modes[parseInt(v, 10)] || v || 'overlay';
        }
        if (properties.damageOpacity) {
          config.damageOpacity = Math.max(0, Math.min(1, safeFloat(properties.damageOpacity.value, 7) / 100));
        }
        if (properties.damageStyle) {
          const styles = ['both', 'grunge', 'cracks', 'none'];
          const v = properties.damageStyle.value;
          config.damageStyle = styles[parseInt(v, 10)] || v || 'grunge';
        }
        if (properties.showCalibration) {
          config.showCalibration = !!properties.showCalibration.value;
        }
        if (properties.backGlowIntensity) {
          config.backGlowIntensity = Math.max(0, safeFloat(properties.backGlowIntensity.value, 100) / 100);
        }
        if (properties.fogIntensity) {
          config.fogIntensity = Math.max(0, safeFloat(properties.fogIntensity.value, 100) / 100);
        }
        if (properties.particlesOpacity) {
          config.particlesOpacity = Math.max(0, safeFloat(properties.particlesOpacity.value, 100) / 100);
        }
        if (properties.backDriftSpeed) {
          config.backDriftSpeed = Math.max(0, safeFloat(properties.backDriftSpeed.value, 100) / 100);
        }
        if (properties.backWarpStrength) {
          config.backWarpStrength = Math.max(0, safeFloat(properties.backWarpStrength.value, 100) / 100);
        }
        if (properties.backLightColor && typeof properties.backLightColor.value === 'string') {
          const parts = properties.backLightColor.value.trim().split(/\s+/).map(Number);
          if (parts.length === 3 && parts.every(Number.isFinite)) {
            config.backLightColor = parts.map(v => Math.max(0, Math.min(255, Math.round(v * 255))));
          }
        }
        if (properties.fogColor && typeof properties.fogColor.value === 'string') {
          const parts = properties.fogColor.value.trim().split(/\s+/).map(Number);
          if (parts.length === 3 && parts.every(Number.isFinite)) {
            config.fogColor = parts.map(v => Math.max(0, Math.min(255, Math.round(v * 255))));
            rebuildFogSprite();
          }
        }
        if (properties.particlesColor && typeof properties.particlesColor.value === 'string') {
          const parts = properties.particlesColor.value.trim().split(/\s+/).map(Number);
          if (parts.length === 3 && parts.every(Number.isFinite)) {
            config.particlesColor = parts.map(v => Math.max(0, Math.min(255, Math.round(v * 255))));
            rebuildParticleSprites();
          }
        }
        if (properties.cursorLightColor && typeof properties.cursorLightColor.value === 'string') {
          const parts = properties.cursorLightColor.value.trim().split(/\s+/).map(Number);
          if (parts.length === 3 && parts.every(Number.isFinite)) {
            config.cursorLightColor = parts.map(v => Math.max(0, Math.min(255, Math.round(v * 255))));
          }
        }
        if (properties.showClock) {
          config.showClock = !!properties.showClock.value;
        }
        if (properties.clockColor && typeof properties.clockColor.value === 'string') {
          const parts = properties.clockColor.value.trim().split(/\s+/).map(Number);
          if (parts.length === 3 && parts.every(Number.isFinite)) {
            config.clockColor = parts.map(v => Math.max(0, Math.min(255, Math.round(v * 255))));
          }
        }
        if (properties.clockSecColor && typeof properties.clockSecColor.value === 'string') {
          const parts = properties.clockSecColor.value.trim().split(/\s+/).map(Number);
          if (parts.length === 3 && parts.every(Number.isFinite)) {
            config.clockSecColor = parts.map(v => Math.max(0, Math.min(255, Math.round(v * 255))));
          }
        }
        if (properties.clockOpacity) {
          config.clockOpacity = Math.max(0, Math.min(1, safeFloat(properties.clockOpacity.value, 90) / 100));
        }
        if (properties.clockX) {
          config.clockX = safeFloat(properties.clockX.value, 50);
        }
        if (properties.clockY) {
          config.clockY = safeFloat(properties.clockY.value, 48);
        }
        if (properties.clockScale) {
          config.clockScale = Math.max(0.4, safeFloat(properties.clockScale.value, 100) / 100);
        }
        if (properties.showClockBack) {
          config.showClockBack = !!properties.showClockBack.value;
        }
        if (properties.clockBackOpacity) {
          config.clockBackOpacity = Math.max(0, Math.min(1, safeFloat(properties.clockBackOpacity.value, 55) / 100));
        }
        if (properties.clockBackColor && typeof properties.clockBackColor.value === 'string') {
          const parts = properties.clockBackColor.value.trim().split(/\s+/).map(Number);
          if (parts.length === 3 && parts.every(Number.isFinite)) {
            config.clockBackColor = parts.map(v => Math.max(0, Math.min(255, Math.round(v * 255))));
          }
        }
        if (properties.clockBackScale) {
          config.clockBackScale = Math.max(0.5, safeFloat(properties.clockBackScale.value, 104) / 100);
        }
        if (properties.clockBackOffsetX) {
          config.clockBackOffsetX = safeFloat(properties.clockBackOffsetX.value, 8);
        }
        if (properties.clockBackOffsetY) {
          config.clockBackOffsetY = safeFloat(properties.clockBackOffsetY.value, 6);
        }
        if (properties.clockBackOutlineOnly) {
          config.clockBackOutlineOnly = !!properties.clockBackOutlineOnly.value;
        }
        if (properties.clockBackOutlineWidth) {
          config.clockBackOutlineWidth = Math.max(0.3, safeFloat(properties.clockBackOutlineWidth.value, 1.8));
        }
        if (properties.clockBackLetterSpacing) {
          config.clockBackLetterSpacing = safeFloat(properties.clockBackLetterSpacing.value, 0);
        }
        if (properties.clockBackBlur) {
          config.clockBackBlur = Math.max(0, safeFloat(properties.clockBackBlur.value, 0));
        }
        if (properties.clockBackBlendMode) {
          const modes = ['normal', 'screen', 'overlay', 'soft-light'];
          const v = properties.clockBackBlendMode.value;
          config.clockBackBlendMode = modes[parseInt(v, 10)] || v || 'normal';
        }
        if (properties.clockBackShowSub) {
          config.clockBackShowSub = !!properties.clockBackShowSub.value;
        }
        if (properties.showGeoVines) {
          config.showGeoVines = !!properties.showGeoVines.value;
        }
        if (properties.geoVinesOpacity) {
          config.geoVinesOpacity = Math.max(0, safeFloat(properties.geoVinesOpacity.value, 75) / 100);
        }
        if (properties.geoVinesX) {
          config.geoVinesX = safeFloat(properties.geoVinesX.value, 50);
        }
        if (properties.geoVinesY) {
          config.geoVinesY = safeFloat(properties.geoVinesY.value, 50);
        }
        if (properties.geoVinesScale) {
          config.geoVinesScale = Math.max(0.4, safeFloat(properties.geoVinesScale.value, 100) / 100);
        }
        if (properties.geoColor && typeof properties.geoColor.value === 'string') {
          const parts = properties.geoColor.value.trim().split(/\s+/).map(Number);
          if (parts.length === 3 && parts.every(Number.isFinite)) {
            config.geoColor = parts.map(v => Math.max(0, Math.min(255, Math.round(v * 255))));
          }
        }
        if (properties.geoSpeed) {
          config.geoSpeed = Math.max(0, safeFloat(properties.geoSpeed.value, 100) / 100);
        }
        if (properties.geoDensity) {
          config.geoDensity = Math.max(0.2, safeFloat(properties.geoDensity.value, 100) / 100);
        }
        if (properties.geoLineWidth) {
          config.geoLineWidth = Math.max(0.5, safeFloat(properties.geoLineWidth.value, 1.4));
        }
        if (properties.geoGlitchAmount) {
          config.geoGlitchAmount = Math.max(0, safeFloat(properties.geoGlitchAmount.value, 100) / 100);
        }
        applyStyles();
      } catch (err) {
        console.warn('wallpaperPropertyListener error:', err);
      }
    }
  };

  function applyLayerTransform(el, depth, effIntensity, aspectY, zoom, extraX = 0, extraY = 0) {
    if (!el) return;
    const dx = currentX * depth * effIntensity + extraX;
    const dy = currentY * depth * aspectY * effIntensity + extraY;
    if (!Number.isFinite(dx) || !Number.isFinite(dy)) return;
    el.style.transform = `translate(-50%, -50%) translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0px) scale(${zoom})`;
  }

  // --- Main Render Loop ---
  function render() {
    requestAnimationFrame(render);

    const now = performance.now();
    const dt = Math.max(0.001, Math.min((now - lastFrameTime) / 1000, 0.1));
    lastFrameTime = now;

    // Smoothly decay cursor velocity for particle wake
    const velDecay = Math.pow(0.88, dt * 60);
    cursorVelX *= velDecay;
    cursorVelY *= velDecay;

    if (!Number.isFinite(targetX)) targetX = 0;
    if (!Number.isFinite(targetY)) targetY = 0;
    if (!Number.isFinite(currentX)) currentX = 0;
    if (!Number.isFinite(currentY)) currentY = 0;

    // Idle Drift
    const timeSinceMove = Math.max(0, now - lastMouseMoveTime);
    let desiredX = targetX;
    let desiredY = targetY;

    if (config.enableIdleFloat && config.idleFloatStrength > 0 && timeSinceMove > config.idleTimeoutMs) {
      const t = now * 0.0008;
      const drift = config.idleFloatStrength;
      const breatheX = (Math.sin(t * 0.7) * 0.22 + Math.sin(t * 1.5) * 0.06) * drift;
      const breatheY = (Math.cos(t * 0.5) * 0.18 + Math.sin(t * 1.1) * 0.05) * drift;
      const blend = Math.min(1.0, (timeSinceMove - config.idleTimeoutMs) / 2000);
      desiredX = targetX * (1 - blend) + breatheX * blend;
      desiredY = targetY * (1 - blend) + breatheY * blend;
    }

    // Exponential Smoothing
    const safeSmoothing = Math.min(0.95, Math.max(0.005, Number.isFinite(config.smoothing) ? config.smoothing : 0.03));
    const factor = 1.0 - Math.pow(1.0 - safeSmoothing, dt * 60);
    const nextX = currentX + (desiredX - currentX) * factor;
    const nextY = currentY + (desiredY - currentY) * factor;
    currentX = Number.isFinite(nextX) ? nextX : 0;
    currentY = Number.isFinite(nextY) ? nextY : 0;

    const effIntensity = Number.isFinite(config.parallaxIntensity) ? config.parallaxIntensity : 0.15;
    const aspectY = 0.5625;
    const zoom = Number.isFinite(config.zoomScale) && config.zoomScale > 0 ? config.zoomScale : 1.10;

    // Autonomous subtle organic movement on the bright back layers & glow
    const driftT = now * 0.00065 * (Number.isFinite(config.backDriftSpeed) ? config.backDriftSpeed : 1.0);
    const backSwayX = Math.sin(driftT) * 7.5 + Math.sin(driftT * 1.7) * 3.0;
    const backSwayY = Math.cos(driftT * 0.8) * 5.0;
    const midBackSwayX = Math.sin(driftT * 0.9 + 1.2) * 5.5;
    const midBackSwayY = Math.cos(driftT * 0.7 + 0.6) * 4.0;

    applyLayerTransform(elements.layerBase, config.depthBase, effIntensity, aspectY, zoom, backSwayX, backSwayY);

    if (elements.deepParticlesCanvas && config.particlesOpacity > 0.01) {
      applyLayerTransform(elements.deepParticlesCanvas, config.depthDeepParticles, effIntensity, aspectY, zoom, backSwayX * 0.5, backSwayY * 0.5);
      try { updateDeepParticles(dt, now); } catch (e) {}
    }

    applyLayerTransform(elements.layer2nd, config.depth2nd, effIntensity, aspectY, zoom, midBackSwayX, midBackSwayY);

    if (config.backWarpStrength > 0.01 && elements.backWarpTurb && now - lastWarpUpdate > 42) {
      lastWarpUpdate = now;
      const wt = now * 0.0005 * (Number.isFinite(config.backDriftSpeed) ? config.backDriftSpeed : 1.0);
      const bx = 0.006 + Math.sin(wt) * 0.0018;
      const by = 0.015 + Math.cos(wt * 0.8) * 0.003;
      elements.backWarpTurb.setAttribute('baseFrequency', `${bx.toFixed(5)} ${by.toFixed(5)}`);
    }

    if (elements.backGlowLayer && config.backGlowIntensity > 0.01) {
      const glowPulse = 0.82 + 0.18 * Math.sin(now * 0.0014);
      elements.backGlowLayer.style.opacity = Math.min(1.0, 0.75 * config.backGlowIntensity * glowPulse).toFixed(3);
      applyLayerTransform(elements.backGlowLayer, config.depthGlow, effIntensity, aspectY, zoom * (0.98 + 0.04 * glowPulse), backSwayX * 0.8, backSwayY * 0.8);
      if (elements.overBloomLayer) {
        elements.overBloomLayer.style.opacity = Math.min(0.85, 0.45 * config.backGlowIntensity * glowPulse).toFixed(3);
        applyLayerTransform(elements.overBloomLayer, 32, effIntensity, aspectY, 1.0 + 0.04 * glowPulse, backSwayX * 0.6, backSwayY * 0.6);
      }
    }

    if (elements.backFogCanvas && config.fogIntensity > 0.01) {
      applyLayerTransform(elements.backFogCanvas, config.depthFog, effIntensity, aspectY, zoom, midBackSwayX * 0.5, midBackSwayY * 0.5);
      try { updateBackFog(dt); } catch (e) {}
    }

    if (elements.midParticlesCanvas && config.particlesOpacity > 0.01) {
      applyLayerTransform(elements.midParticlesCanvas, config.depthFog + 4, effIntensity, aspectY, zoom, midBackSwayX * 0.4, midBackSwayY * 0.4);
      try { updateMidParticles(dt, now); } catch (e) {}
    }

    applyLayerTransform(elements.layer3rd, config.depth3rd, effIntensity, aspectY, zoom);

    if (elements.vineGeoCanvas && config.showGeoVines && config.geoVinesOpacity > 0.01) {
      applyLayerTransform(elements.vineGeoCanvas, config.depthGeoVines, effIntensity, aspectY, zoom);
      try { updateVineGeometry(now); } catch (e) {}
    }

    if (elements.clockBackLayer && config.showClock && config.showClockBack) {
      applyLayerTransform(elements.clockBackLayer, config.depthClockBack, effIntensity, aspectY, zoom);
    }

    if (elements.clockLayer && config.showClock) {
      applyLayerTransform(elements.clockLayer, config.depthClock, effIntensity, aspectY, zoom);
      try { updateClock(); } catch (e) {}
    }

    applyLayerTransform(elements.layer4th, config.depth4th, effIntensity, aspectY, zoom);

    if (elements.scene && Number.isFinite(config.maxTilt) && config.maxTilt > 0) {
      const tiltX = -currentY * config.maxTilt;
      const tiltY = currentX * config.maxTilt * 1.25;
      if (Number.isFinite(tiltX) && Number.isFinite(tiltY)) {
        elements.scene.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
      }
    } else if (elements.scene) {
      elements.scene.style.transform = 'none';
    }
  }

  // --- Boot ---
  initBrutalistGeometry();
  initFogAndSpores();
  updateClock();
  setInterval(updateClock, 250);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) {
      lastClockKey = '';
      updateClock();
    }
  });
  window.addEventListener('focus', function () {
    lastClockKey = '';
    updateClock();
  });
  applyStyles();
  requestAnimationFrame(render);
})();
