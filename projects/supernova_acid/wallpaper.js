/**
 * SUPERNOVA ACID CHRONOMETER • WALLPAPER ENGINE
 * Features:
 * - Big Dark Reborn Clock, Day of the Week & Acid Calendar
 * - Multi-Plane 3D Parallax Volume FX with Scratches & Film Grain
 * - Celestial Astrolabe & Constellation Vector Canvas
 * - Lively Wallpaper IPC Protocol (Audio, Properties, Playback)
 */

(function () {
  'use strict';

  // =========================================================================
  // STATE MANAGEMENT
  // =========================================================================
  const state = {
    isPaused: false,
    theme: 'gold', // 'gold', 'emerald', 'crimson', 'cyan', 'monolith', 'amber'
    themeIndex: 0,
    parallaxStrength: 1.0, // Multiplier (0 to 2.0)
    scratchDeepOpacity: 0.30,
    scratchSurfaceOpacity: 0.45,
    noiseOpacity: 0.28,
    noiseBlendMode: 'overlay', // 'overlay', 'screen', 'hard-light', 'color-dodge', 'multiply'
    glowStyle: 'shadow', // 'shadow' (default), 'match', 'none'
    spotlightIntensity: 0.65,
    astrolabeSpeed: 0.15,
    timeFormat24h: true,
    showSeconds: true,
    enableAudioReact: true,
    audioSensitivity: 2.5, // 250% default sensitivity multiplier

    // Audio & Frequency Data
    audioData: new Float32Array(128),
    audioBass: 0,
    audioEnergy: 0,
    hasLiveAudio: false,
    lastAudioTime: 0,

    // Mouse & Parallax Coordinates
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    cursorPixelX: window.innerWidth * 0.5,
    cursorPixelY: window.innerHeight * 0.45,
    lastMouseMoveTime: Date.now(),

    // Astrolabe Animation
    rotationAngle: 0,
    lastFrameTime: performance.now()
  };

  const THEMES = ['gold', 'emerald', 'crimson', 'cyan', 'monolith', 'amber'];

  // =========================================================================
  // DOM ELEMENT REFERENCES
  // =========================================================================
  const dom = {
    body: document.body,
    scene3D: document.getElementById('scene3D'),
    astrolabeCanvas: document.getElementById('astrolabeCanvas'),
    damageDeep: document.getElementById('damageDeep'),
    celestialAxis: document.getElementById('celestialAxis'),
    typographyLayer: document.getElementById('typographyLayer'),
    damageSurface: document.getElementById('damageSurface'),
    noiseLayer: document.getElementById('noiseLayer'),
    cursorLight: document.getElementById('cursorLight'),

    // Clock & Date Elements
    clockHours: document.getElementById('clockHours'),
    clockMinutes: document.getElementById('clockMinutes'),
    clockSeconds: document.getElementById('clockSeconds'),
    msBar: document.getElementById('msBar'),
    dayOfWeek: document.getElementById('dayOfWeek'),
    fullDateDisplay: document.getElementById('fullDateDisplay'),
    astronomicalSign: document.getElementById('astronomicalSign'),

    // Calendar Elements
    calMonthYear: document.getElementById('calMonthYear'),
    calMoonPhase: document.getElementById('calMoonPhase'),
    calendarGrid: document.getElementById('calendarGrid'),

    // Telemetry Elements
    julianDay: document.getElementById('julianDay'),
    siderealTime: document.getElementById('siderealTime'),
    solarDeclination: document.getElementById('solarDeclination'),
    lunarIllum: document.getElementById('lunarIllum'),
    cadenceSpectrum: document.getElementById('cadenceSpectrum'),
    audioStatusBadge: document.getElementById('audioStatusBadge'),
    npTitle: document.getElementById('npTitle'),
    npArtist: document.getElementById('npArtist'),

    // HUD Elements
    acidHud: document.getElementById('acidHud'),
    hudToggleBtn: document.getElementById('hudToggleBtn'),
    hudCloseBtn: document.getElementById('hudCloseBtn'),
    parallaxSlider: document.getElementById('parallaxSlider'),
    parallaxValDisplay: document.getElementById('parallaxValDisplay'),
    deepScratchSlider: document.getElementById('deepScratchSlider'),
    deepScratchValDisplay: document.getElementById('deepScratchValDisplay'),
    surfaceScratchSlider: document.getElementById('surfaceScratchSlider'),
    surfaceScratchValDisplay: document.getElementById('surfaceScratchValDisplay'),
    noiseSlider: document.getElementById('noiseSlider'),
    noiseValDisplay: document.getElementById('noiseValDisplay'),
    audioSensSlider: document.getElementById('audioSensSlider'),
    audioSensValDisplay: document.getElementById('audioSensValDisplay'),
    check24h: document.getElementById('check24h'),
    checkAudio: document.getElementById('checkAudio')
  };

  // =========================================================================
  // THEME MANAGEMENT
  // =========================================================================
  function applyTheme(themeName) {
    if (!THEMES.includes(themeName)) {
      themeName = THEMES[0];
    }
    state.theme = themeName;
    state.themeIndex = THEMES.indexOf(themeName);

    THEMES.forEach(t => dom.body.classList.remove(`theme-${t}`));
    dom.body.classList.add(`theme-${themeName}`);

    // Update HUD buttons active state
    document.querySelectorAll('.t-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-theme') === themeName);
    });
  }

  function applyNoiseBlendMode(mode) {
    state.noiseBlendMode = mode;
    if (dom.noiseLayer) {
      dom.noiseLayer.style.mixBlendMode = mode;
    }
    document.querySelectorAll('.b-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-blend') === mode);
    });
  }

  function applyGlowStyle(style) {
    if (!['shadow', 'match', 'none'].includes(style)) {
      style = 'shadow';
    }
    state.glowStyle = style;
    dom.body.classList.remove('glow-match', 'glow-shadow', 'glow-none');
    dom.body.classList.add(`glow-${style}`);

    document.querySelectorAll('.g-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-glow') === style);
    });
  }

  // =========================================================================
  // ASTROLABE & CONSTELLATION 2D CANVAS ENGINE
  // =========================================================================
  let ctx = null;
  let canvasW = 0;
  let canvasH = 0;

  // Star Field Particles
  const stars = [];
  const NUM_STARS = 120;

  function initAstrolabeCanvas() {
    if (!dom.astrolabeCanvas) return;
    ctx = dom.astrolabeCanvas.getContext('2d');
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Generate Ambient Constellation Stars
    stars.length = 0;
    for (let i = 0; i < NUM_STARS; i++) {
      stars.push({
        x: Math.random() * 2 - 1, // Normalized [-1, 1] relative to center
        y: Math.random() * 2 - 1,
        size: Math.random() * 1.8 + 0.6,
        baseAlpha: Math.random() * 0.6 + 0.2,
        pulseSpeed: Math.random() * 1.5 + 0.5,
        pulseOffset: Math.random() * Math.PI * 2
      });
    }
  }

  function resizeCanvas() {
    if (!dom.astrolabeCanvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasW = window.innerWidth * 1.12;
    canvasH = window.innerHeight * 1.12;
    dom.astrolabeCanvas.width = canvasW * dpr;
    dom.astrolabeCanvas.height = canvasH * dpr;
    ctx.scale(dpr, dpr);
  }

  function renderAstrolabe(time) {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvasW, canvasH);

    const cx = canvasW * 0.5;
    const cy = canvasH * 0.45;
    const radius = Math.min(canvasW, canvasH) * 0.42;

    // Theme Color Mapping for Canvas
    let strokeCol = 'rgba(212, 163, 102, ';
    if (state.theme === 'emerald') strokeCol = 'rgba(0, 255, 136, ';
    else if (state.theme === 'crimson') strokeCol = 'rgba(255, 59, 86, ';
    else if (state.theme === 'cyan') strokeCol = 'rgba(0, 229, 255, ';
    else if (state.theme === 'monolith') strokeCol = 'rgba(226, 226, 226, ';
    else if (state.theme === 'amber') strokeCol = 'rgba(255, 170, 0, ';

    ctx.save();
    ctx.translate(cx, cy);

    // 1. Draw Star Field & Constellation Lines
    const tSec = time * 0.001;
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const alpha = s.baseAlpha + Math.sin(tSec * s.pulseSpeed + s.pulseOffset) * 0.25;
      const sx = s.x * radius * 1.25;
      const sy = s.y * radius * 1.25;

      ctx.fillStyle = strokeCol + Math.max(0.05, Math.min(alpha, 0.9)) + ')';
      ctx.beginPath();
      ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
      ctx.fill();

      // Connect nearby stars with faint celestial lines
      for (let j = i + 1; j < Math.min(i + 6, stars.length); j++) {
        const s2 = stars[j];
        const s2x = s2.x * radius * 1.25;
        const s2y = s2.y * radius * 1.25;
        const dist = Math.hypot(sx - s2x, sy - s2y);
        if (dist < 95) {
          ctx.strokeStyle = strokeCol + ((1 - dist / 95) * 0.12) + ')';
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(s2x, s2y);
          ctx.stroke();
        }
      }
    }

    // 2. Rotating Astrolabe Rings & Degree Scales
    ctx.rotate(state.rotationAngle);

    // Outer Graduated Calibrated Ring
    ctx.strokeStyle = strokeCol + '0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.94, 0, Math.PI * 2);
    ctx.stroke();

    // Degree Ticks around the ring
    const totalTicks = 72; // every 5 degrees
    for (let i = 0; i < totalTicks; i++) {
      const angle = (i / totalTicks) * Math.PI * 2;
      const isMajor = (i % 6 === 0); // every 30 degrees
      const innerR = isMajor ? radius * 0.88 : radius * 0.92;

      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      ctx.strokeStyle = strokeCol + (isMajor ? '0.6)' : '0.25)');
      ctx.lineWidth = isMajor ? 1.5 : 0.8;
      ctx.beginPath();
      ctx.moveTo(cos * radius, sin * radius);
      ctx.lineTo(cos * innerR, sin * innerR);
      ctx.stroke();
    }

    // Secondary Elliptical Planetary Orbits
    ctx.strokeStyle = strokeCol + '0.18)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.ellipse(0, 0, radius * 0.72, radius * 0.48, Math.PI / 6, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(0, 0, radius * 0.55, radius * 0.78, -Math.PI / 4, 0, Math.PI * 2);
    ctx.stroke();

    // Fine inner vernier circle
    ctx.setLineDash([3, 6]);
    ctx.strokeStyle = strokeCol + '0.35)';
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.32, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.restore();
  }

  // =========================================================================
  // CLOCK, DATE, AND CALENDAR ENGINE
  // =========================================================================
  const MONTH_NAMES = [
    'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
    'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'
  ];

  const DAY_NAMES = [
    'SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'
  ];

  let lastCalendarDay = -1;

  function updateClockAndCalendar() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const ms = now.getMilliseconds();
    const day = now.getDay();
    const date = now.getDate();
    const month = now.getMonth();
    const year = now.getFullYear();

    // 1. Format Hours & Minutes
    let displayHours = hours;
    if (!state.timeFormat24h) {
      displayHours = hours % 12 || 12;
    }
    const hStr = String(displayHours).padStart(2, '0');
    const mStr = String(minutes).padStart(2, '0');
    const sStr = String(seconds).padStart(2, '0');

    if (dom.clockHours && dom.clockHours.textContent !== hStr) {
      dom.clockHours.textContent = hStr;
    }
    if (dom.clockMinutes && dom.clockMinutes.textContent !== mStr) {
      dom.clockMinutes.textContent = mStr;
    }
    if (dom.clockSeconds) {
      if (state.showSeconds) {
        dom.clockSeconds.textContent = sStr;
        dom.clockSeconds.parentElement.style.display = 'inline-block';
      } else {
        dom.clockSeconds.parentElement.style.display = 'none';
      }
    }

    // Millisecond progress line
    if (dom.msBar) {
      const pct = ((seconds * 1000 + ms) / 60000) * 100;
      dom.msBar.style.width = `${pct.toFixed(2)}%`;
    }

    // 2. Day of the Week
    const dayName = DAY_NAMES[day];
    if (dom.dayOfWeek && dom.dayOfWeek.textContent !== dayName) {
      dom.dayOfWeek.textContent = dayName;
    }

    // 3. Full Date Display
    const fullDateStr = `${date} ${MONTH_NAMES[month]} ${year}`;
    if (dom.fullDateDisplay && dom.fullDateDisplay.textContent !== fullDateStr) {
      dom.fullDateDisplay.textContent = fullDateStr;
    }

    // 4. Update Monthly Calendar Grid (once per day or on month change)
    if (lastCalendarDay !== date) {
      generateCalendarGrid(year, month, date);
      lastCalendarDay = date;
    }

    // 5. Ephemeris & Telemetry Calculations
    updateEphemerisData(now);
  }

  function generateCalendarGrid(year, month, todayDate) {
    if (!dom.calendarGrid) return;
    dom.calendarGrid.innerHTML = '';

    if (dom.calMonthYear) {
      dom.calMonthYear.textContent = `${MONTH_NAMES[month]} ${year}`;
    }

    // Days in current, previous and next months
    const firstDayIndex = new Date(year, month, 1).getDay(); // 0 is Sunday
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    // Preceding days from previous month
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const cell = document.createElement('div');
      cell.className = 'cal-day-cell other-month';
      cell.textContent = daysInPrevMonth - i;
      dom.calendarGrid.appendChild(cell);
    }

    // Current month days
    for (let d = 1; d <= daysInMonth; d++) {
      const cell = document.createElement('div');
      cell.className = 'cal-day-cell';
      if (d === todayDate) {
        cell.classList.add('today');
      }
      cell.textContent = d;
      dom.calendarGrid.appendChild(cell);
    }

    // Trailing days from next month to complete the 7x5 or 7x6 grid
    const totalRendered = firstDayIndex + daysInMonth;
    const remaining = (7 - (totalRendered % 7)) % 7;
    for (let n = 1; n <= remaining; n++) {
      const cell = document.createElement('div');
      cell.className = 'cal-day-cell other-month';
      cell.textContent = n;
      dom.calendarGrid.appendChild(cell);
    }
  }

  function updateEphemerisData(now) {
    // Julian Day Calculation
    const timeMs = now.getTime();
    const julian = (timeMs / 86400000) + 2440587.5;
    if (dom.julianDay) {
      dom.julianDay.textContent = julian.toFixed(3);
    }

    // Greenwich Mean Sidereal Time approximate
    const d = julian - 2451545.0;
    let gmst = (18.697374558 + 24.06570982441908 * d) % 24;
    if (gmst < 0) gmst += 24;
    const gmstH = Math.floor(gmst);
    const gmstM = Math.floor((gmst - gmstH) * 60);
    const gmstS = Math.floor(((gmst - gmstH) * 60 - gmstM) * 60);
    if (dom.siderealTime) {
      dom.siderealTime.textContent = `${String(gmstH).padStart(2,'0')}h ${String(gmstM).padStart(2,'0')}m ${String(gmstS).padStart(2,'0')}s`;
    }

    // Approximate Moon Phase illumination
    const synodicMonth = 29.53058867;
    const knownNewMoon = 2451549.5; // Jan 6, 2000
    const phaseAge = (julian - knownNewMoon) % synodicMonth;
    const illum = 0.5 * (1 - Math.cos((phaseAge / synodicMonth) * Math.PI * 2)) * 100;
    if (dom.lunarIllum) {
      dom.lunarIllum.textContent = `${illum.toFixed(1)}%`;
    }

    let phaseName = 'WAXING GIBBOUS';
    if (phaseAge < 1.84) phaseName = 'NEW MOON';
    else if (phaseAge < 7.38) phaseName = 'WAXING CRESCENT';
    else if (phaseAge < 9.22) phaseName = 'FIRST QUARTER';
    else if (phaseAge < 14.76) phaseName = 'WAXING GIBBOUS';
    else if (phaseAge < 16.61) phaseName = 'FULL MOON';
    else if (phaseAge < 22.15) phaseName = 'WANING GIBBOUS';
    else if (phaseAge < 23.99) phaseName = 'LAST QUARTER';
    else phaseName = 'WANING CRESCENT';

    if (dom.calMoonPhase) {
      dom.calMoonPhase.textContent = `${phaseName} • ${illum.toFixed(0)}%`;
    }
  }

  // =========================================================================
  // CADENCE SPECTRUM GENERATION & AUDIO ENGINE
  // =========================================================================
  const NUM_BARS = 22;
  const barElements = [];
  const currentBarHeights = new Float32Array(NUM_BARS);

  function initSpectrumBars() {
    if (!dom.cadenceSpectrum) return;
    dom.cadenceSpectrum.innerHTML = '';
    barElements.length = 0;

    for (let i = 0; i < NUM_BARS; i++) {
      const bar = document.createElement('div');
      bar.className = 'spectrum-bar';
      bar.style.height = '3px';
      dom.cadenceSpectrum.appendChild(bar);
      barElements.push(bar);
      currentBarHeights[i] = 3;
    }
  }

  function updateSpectrumBars(time) {
    if (barElements.length === 0) return;

    const isLive = state.enableAudioReact && (Date.now() - state.lastAudioTime < 1500);

    for (let i = 0; i < NUM_BARS; i++) {
      let targetH = 3;
      if (isLive) {
        // Logarithmic frequency distribution over active bands
        const minBin = 1;
        const maxBin = 68;
        const startBin = Math.floor(Math.pow(i / NUM_BARS, 1.35) * (maxBin - minBin) + minBin);
        const endBin = Math.max(startBin + 1, Math.floor(Math.pow((i + 1) / NUM_BARS, 1.35) * (maxBin - minBin) + minBin));

        let sum = 0;
        let count = 0;
        for (let b = startBin; b < endBin && b < state.audioData.length; b++) {
          sum += state.audioData[b];
          count++;
        }
        const rawAmp = count > 0 ? (sum / count) : (state.audioData[startBin] || 0);

        // Progressive treble equalizer curve (boosts higher frequencies)
        const eqBoost = 1.0 + (i / NUM_BARS) * 2.4;

        // Non-linear perceptual scaling: pow(amp, 0.50) strongly lifts quiet and medium audio
        const boosted = Math.min(1.0, rawAmp * eqBoost * (state.audioSensitivity / 1.5));
        const perceptualAmp = Math.pow(boosted, 0.50);

        // Map to 36px max container height
        targetH = Math.max(3, Math.min(38, perceptualAmp * 36));

        // Fast snappy attack, smooth organic decay
        if (targetH > currentBarHeights[i]) {
          currentBarHeights[i] = currentBarHeights[i] * 0.30 + targetH * 0.70;
        } else {
          currentBarHeights[i] = Math.max(3, currentBarHeights[i] * 0.86);
        }
      } else {
        // Ambient fallback wave
        const freq = 0.003;
        const wave = Math.sin(time * freq + (i * 0.4)) * 0.5 + 0.5;
        const sub = Math.cos(time * 0.0018 + (i * 0.2)) * 0.5 + 0.5;
        targetH = 3 + (wave * 0.7 + sub * 0.3) * 22;
        currentBarHeights[i] = currentBarHeights[i] * 0.4 + targetH * 0.6;
      }

      barElements[i].style.height = `${currentBarHeights[i].toFixed(1)}px`;
    }
  }

  // =========================================================================
  // MULTI-PLANE 3D PARALLAX VOLUME ENGINE
  // =========================================================================
  function initParallaxListeners() {
    window.addEventListener('mousemove', (e) => {
      state.cursorPixelX = e.clientX;
      state.cursorPixelY = e.clientY;
      state.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      state.targetY = (e.clientY / window.innerHeight) * 2 - 1;
      state.lastMouseMoveTime = Date.now();
    });

    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        state.cursorPixelX = touch.clientX;
        state.cursorPixelY = touch.clientY;
        state.targetX = (touch.clientX / window.innerWidth) * 2 - 1;
        state.targetY = (touch.clientY / window.innerHeight) * 2 - 1;
        state.lastMouseMoveTime = Date.now();
      }
    });

    // Touch/click pulse reaction on Supernova emblem
    window.addEventListener('mousedown', () => {
      if (dom.cursorLight) {
        dom.cursorLight.style.opacity = '1.0';
        setTimeout(() => {
          dom.cursorLight.style.opacity = String(state.spotlightIntensity);
        }, 300);
      }
    });
  }

  function updateParallax(time) {
    // If mouse is idle for > 2.5s, create an organic celestial figure-8 drift
    const idleTime = Date.now() - state.lastMouseMoveTime;
    if (idleTime > 2500) {
      const t = time * 0.0006;
      state.targetX = Math.sin(t) * 0.22;
      state.targetY = Math.sin(t * 2) * 0.12;
      state.cursorPixelX = (window.innerWidth * 0.5) + state.targetX * 200;
      state.cursorPixelY = (window.innerHeight * 0.45) + state.targetY * 150;
    }

    // Butter-smooth Lerp Interpolation
    const lerp = 0.065;
    state.currentX += (state.targetX - state.currentX) * lerp;
    state.currentY += (state.targetY - state.currentY) * lerp;

    const cx = state.currentX;
    const cy = state.currentY;
    const s = state.parallaxStrength;

    // 1. Overall Scene 3D Perspective Tilt
    if (dom.scene3D) {
      const rotX = -cy * 3.6 * s;
      const rotY = cx * 3.6 * s;
      dom.scene3D.style.transform = `rotateX(${rotX.toFixed(3)}deg) rotateY(${rotY.toFixed(3)}deg)`;
    }

    // 2. Layer 0: Astrolabe Canvas (Deepest Background Z: -120px)
    if (dom.astrolabeCanvas) {
      const tx = -cx * 20 * s;
      const ty = -cy * 20 * s;
      dom.astrolabeCanvas.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, -120px) scale(1.12)`;
    }

    // 3. Layer 1: Deep Scratches & Fractures (Z: -40px)
    if (dom.damageDeep) {
      const tx = -cx * 9 * s;
      const ty = -cy * 9 * s;
      dom.damageDeep.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, -40px) scale(1.08)`;
    }

    // 4. Layer 2: Celestial Axis & Supernova Emblem (Z: -15px)
    if (dom.celestialAxis) {
      const tx = cx * 6 * s;
      const ty = cy * 6 * s;
      dom.celestialAxis.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, -15px)`;
    }

    // 5. Layer 3: Main Typographic Desktop Hub (Z: 0px / Focal Center)
    if (dom.typographyLayer) {
      const tx = cx * 16 * s;
      const ty = cy * 16 * s;
      dom.typographyLayer.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0px)`;
    }

    // 6. Layer 4: Foreground Surface Glass Damage (Z: +50px, moves faster)
    if (dom.damageSurface) {
      const tx = cx * 38 * s;
      const ty = cy * 38 * s;
      dom.damageSurface.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 50px) scale(1.08)`;
    }

    // 7. Layer 5: Dynamic Specular Reflection Following Cursor (Color matched to theme, no white halo)
    if (dom.cursorLight) {
      const px = state.cursorPixelX;
      const py = state.cursorPixelY;
      let cCol = 'rgba(212, 163, 102, ';
      if (state.theme === 'emerald') cCol = 'rgba(0, 255, 136, ';
      else if (state.theme === 'crimson') cCol = 'rgba(255, 59, 86, ';
      else if (state.theme === 'cyan') cCol = 'rgba(0, 229, 255, ';
      else if (state.theme === 'monolith') cCol = 'rgba(200, 200, 200, ';
      else if (state.theme === 'amber') cCol = 'rgba(255, 170, 0, ';

      let baseAlpha = 0.08 * (state.spotlightIntensity || 0.65);
      if (state.glowStyle === 'none') baseAlpha = 0;
      dom.cursorLight.style.background = `radial-gradient(circle 500px at ${px.toFixed(1)}px ${py.toFixed(1)}px, ${cCol + baseAlpha.toFixed(3)}) 0%, ${cCol + (baseAlpha * 0.35).toFixed(3)}) 38%, transparent 70%)`;
    }

    // (Note: Noise overlay is static screen-space, strictly non-transforming as requested)
  }

  // =========================================================================
  // ANIMATION LOOP (SAFE, WRAPPED RAF)
  // =========================================================================
  function animationLoop(timestamp) {
    requestAnimationFrame(animationLoop);

    if (state.isPaused) return;

    try {
      const dt = (timestamp - state.lastFrameTime) * 0.001;
      state.lastFrameTime = timestamp;

      // Rotate Astrolabe Dials
      state.rotationAngle += state.astrolabeSpeed * dt * 0.15;

      // Audio Bass Reactivity
      if (state.enableAudioReact && state.audioBass > 0.05) {
        state.rotationAngle += state.audioBass * 0.01;
      }

      // Render Passes
      renderAstrolabe(timestamp);
      updateClockAndCalendar();
      updateSpectrumBars(timestamp);
      updateParallax(timestamp);
    } catch (err) {
      console.error("Frame render error:", err);
    }
  }

  // =========================================================================
  // INTERACTIVE HUD & CONTROL PANEL
  // =========================================================================
  function initHud() {
    if (!dom.hudToggleBtn || !dom.acidHud) return;

    function toggleHud() {
      dom.acidHud.classList.toggle('hidden');
    }

    dom.hudToggleBtn.addEventListener('click', toggleHud);
    if (dom.hudCloseBtn) {
      dom.hudCloseBtn.addEventListener('click', toggleHud);
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'h' || e.key === 'H') {
        toggleHud();
      }
    });

    // Theme Buttons
    document.querySelectorAll('.t-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        applyTheme(btn.getAttribute('data-theme'));
      });
    });

    // Glow & Shadow Style Buttons
    document.querySelectorAll('.g-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        applyGlowStyle(btn.getAttribute('data-glow'));
      });
    });

    // Noise Blend Mode Buttons
    document.querySelectorAll('.b-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        applyNoiseBlendMode(btn.getAttribute('data-blend'));
      });
    });

    // Sliders Binding
    if (dom.parallaxSlider) {
      dom.parallaxSlider.addEventListener('input', (e) => {
        state.parallaxStrength = parseFloat(e.target.value) / 100;
        if (dom.parallaxValDisplay) dom.parallaxValDisplay.textContent = `${e.target.value}%`;
      });
    }

    if (dom.deepScratchSlider) {
      dom.deepScratchSlider.addEventListener('input', (e) => {
        state.scratchDeepOpacity = parseFloat(e.target.value) / 100;
        if (dom.damageDeep) dom.damageDeep.style.opacity = state.scratchDeepOpacity;
        if (dom.deepScratchValDisplay) dom.deepScratchValDisplay.textContent = `${e.target.value}%`;
      });
    }

    if (dom.surfaceScratchSlider) {
      dom.surfaceScratchSlider.addEventListener('input', (e) => {
        state.scratchSurfaceOpacity = parseFloat(e.target.value) / 100;
        if (dom.damageSurface) dom.damageSurface.style.opacity = state.scratchSurfaceOpacity;
        if (dom.surfaceScratchValDisplay) dom.surfaceScratchValDisplay.textContent = `${e.target.value}%`;
      });
    }

    if (dom.noiseSlider) {
      dom.noiseSlider.addEventListener('input', (e) => {
        state.noiseOpacity = parseFloat(e.target.value) / 100;
        if (dom.noiseLayer) dom.noiseLayer.style.opacity = state.noiseOpacity;
        if (dom.noiseValDisplay) dom.noiseValDisplay.textContent = `${e.target.value}%`;
      });
    }

    if (dom.audioSensSlider) {
      dom.audioSensSlider.addEventListener('input', (e) => {
        state.audioSensitivity = parseFloat(e.target.value) / 100;
        if (dom.audioSensValDisplay) dom.audioSensValDisplay.textContent = `${e.target.value}%`;
      });
    }

    if (dom.check24h) {
      dom.check24h.addEventListener('change', (e) => {
        state.timeFormat24h = e.target.checked;
      });
    }

    if (dom.checkAudio) {
      dom.checkAudio.addEventListener('change', (e) => {
        state.enableAudioReact = e.target.checked;
      });
    }
  }

  // =========================================================================
  // LIVELY WALLPAPER INTEGRATION PROTOCOL (IPC)
  // =========================================================================

  // 1. Property Listener (Lively Settings UI)
  window.livelyPropertyListener = function (name, val) {
    try {
      switch (name) {
        case 'themeKey':
          const idx = parseInt(val, 10);
          if (idx >= 0 && idx < THEMES.length) {
            applyTheme(THEMES[idx]);
          }
          break;

        case 'parallaxStrength':
          state.parallaxStrength = parseFloat(val) / 100;
          if (dom.parallaxSlider) dom.parallaxSlider.value = val;
          if (dom.parallaxValDisplay) dom.parallaxValDisplay.textContent = `${val}%`;
          break;

        case 'scratchDeepOpacity':
          state.scratchDeepOpacity = parseFloat(val) / 100;
          if (dom.damageDeep) dom.damageDeep.style.opacity = state.scratchDeepOpacity;
          if (dom.deepScratchSlider) dom.deepScratchSlider.value = val;
          if (dom.deepScratchValDisplay) dom.deepScratchValDisplay.textContent = `${val}%`;
          break;

        case 'scratchSurfaceOpacity':
          state.scratchSurfaceOpacity = parseFloat(val) / 100;
          if (dom.damageSurface) dom.damageSurface.style.opacity = state.scratchSurfaceOpacity;
          if (dom.surfaceScratchSlider) dom.surfaceScratchSlider.value = val;
          if (dom.surfaceScratchValDisplay) dom.surfaceScratchValDisplay.textContent = `${val}%`;
          break;

        case 'noiseOpacity':
          state.noiseOpacity = parseFloat(val) / 100;
          if (dom.noiseLayer) dom.noiseLayer.style.opacity = state.noiseOpacity;
          if (dom.noiseSlider) dom.noiseSlider.value = val;
          if (dom.noiseValDisplay) dom.noiseValDisplay.textContent = `${val}%`;
          break;

        case 'noiseBlendMode':
          const blendList = ['overlay', 'screen', 'hard-light', 'color-dodge', 'multiply'];
          const bIdx = parseInt(val, 10);
          if (!isNaN(bIdx) && bIdx >= 0 && bIdx < blendList.length) {
            applyNoiseBlendMode(blendList[bIdx]);
          } else if (typeof val === 'string') {
            applyNoiseBlendMode(val);
          }
          break;

        case 'glowStyle':
          const glowList = ['shadow', 'match', 'none'];
          const gIdx = parseInt(val, 10);
          if (!isNaN(gIdx) && gIdx >= 0 && gIdx < glowList.length) {
            applyGlowStyle(glowList[gIdx]);
          } else if (typeof val === 'string') {
            applyGlowStyle(val.toLowerCase());
          }
          break;

        case 'spotlightIntensity':
          state.spotlightIntensity = parseFloat(val) / 100;
          if (dom.cursorLight) dom.cursorLight.style.opacity = state.spotlightIntensity;
          break;

        case 'astrolabeSpeed':
          state.astrolabeSpeed = parseFloat(val) * 0.01;
          break;

        case 'timeFormat24h':
          state.timeFormat24h = !!val;
          if (dom.check24h) dom.check24h.checked = state.timeFormat24h;
          break;

        case 'showSeconds':
          state.showSeconds = !!val;
          break;

        case 'enableAudioReact':
          state.enableAudioReact = !!val;
          if (dom.checkAudio) dom.checkAudio.checked = state.enableAudioReact;
          break;

        case 'audioSensitivity':
          state.audioSensitivity = parseFloat(val) / 100;
          if (dom.audioSensSlider) dom.audioSensSlider.value = val;
          if (dom.audioSensValDisplay) dom.audioSensValDisplay.textContent = `${val}%`;
          break;
      }
    } catch (e) {
      console.warn("Error in livelyPropertyListener:", e);
    }
  };

  // 2. Playback State Changes (0 = Paused, 1 = Playing)
  window.livelyWallpaperPlaybackChanged = function (playbackState) {
    state.isPaused = (playbackState === 0);
  };

  // 3. Audio Listener (128-band float array)
  window.livelyAudioListener = function (audioArray) {
    if (!state.enableAudioReact || !audioArray) return;
    state.lastAudioTime = Date.now();
    state.hasLiveAudio = true;

    // Copy array and compute bass band average
    let bassSum = 0;
    for (let i = 0; i < 12; i++) {
      bassSum += audioArray[i];
    }
    state.audioBass = (bassSum / 12) * (state.audioSensitivity / 1.5);

    for (let i = 0; i < Math.min(128, audioArray.length); i++) {
      state.audioData[i] = audioArray[i];
    }

    if (dom.audioStatusBadge) {
      dom.audioStatusBadge.textContent = 'STREAMING AUDIO';
    }
  };

  // 4. Windows Media Now Playing Listener
  window.livelyCurrentTrack = function (trackData) {
    try {
      if (!trackData) return;
      const data = typeof trackData === 'string' ? JSON.parse(trackData) : trackData;
      if (dom.npTitle && data.Title) {
        dom.npTitle.textContent = data.Title;
      }
      if (dom.npArtist && data.Artist) {
        dom.npArtist.textContent = data.Artist;
      }
    } catch (e) {
      console.warn("Error in livelyCurrentTrack:", e);
    }
  };

  // =========================================================================
  // BOOTSTRAP INITIALIZATION
  // =========================================================================
  function init() {
    // Strip any title attributes to completely prevent browser system hover tooltips
    document.querySelectorAll('[title]').forEach(el => el.removeAttribute('title'));

    applyTheme('gold');
    applyGlowStyle('shadow');
    initAstrolabeCanvas();
    initSpectrumBars();
    initParallaxListeners();
    initHud();
    updateClockAndCalendar();

    // Start RAF Animation Loop
    requestAnimationFrame(animationLoop);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
