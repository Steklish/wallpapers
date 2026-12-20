/**
 * NERD EMOJI 3D • FIGHT CLICKER ULTRA ENGINE
 * ============================================================================
 * Features:
 * - Powered by Three.js GLTF Engine (nerd_emoji_3d.glb)
 * - Pure mouse gaze tracking & organic idle breathing physics (no drag spinning)
 * - Directional impact physics & spring recoil
 * - Fighting game combo evolution HUD (Tier 0 to Tier 6)
 * - Authentic Origami Banners (Image 2) with layered chevrons & folded tabs
 * - HEET Flame Crown (Image 4) blazing atop combo HUD at Tier 3+
 * - Comic Speech Bubble & Hexagonal Alert Badge (Image 3) on combo upgrades
 * - Explosive Star Hit Sparks (Image 1), Razor Slash Blades & Floating Combat Numbers
 * - Dynamic Background Canvas VFX: Manga focus speed rays, halftone grid, spiky shockwaves & embers
 * - Big Masked Stencil Watermark Bands with cool fonts flaring on hits
 * - Fullscreen slash cut-in ribbon on milestone streaks & screen flash on crits
 * - Fighting game match clock (Origami Style) evolving with combo tiers
 * ============================================================================
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. STATE MANAGEMENT
  // =========================================================================
  const state = {
    isPaused: false,
    themeIndex: 0,
    verticalOffset: -0.30,
    trackingSensitivity: 1.0,
    springBounciness: 1.0,
    showClock: true,
    showComboHud: true,
    enableScreenShake: true,
    clock24h: true,
    enableAudioReact: true,
    audioBounceStrength: 0.8,

    // Audio frequency bands
    audioBass: 0,
    hasLiveAudio: false,

    // Mouse & Head Tracking (Pure Gaze, No Drag Orbit)
    mouseX: 0, // Normalized -1 to 1
    mouseY: 0,
    targetRotX: 0,
    targetRotY: 0,
    currentRotX: 0,
    currentRotY: 0,

    // Organic Idle Animation
    idleTime: 0,

    // Clicker & Combo Engine
    totalHits: parseInt(localStorage.getItem('nerd_total_hits') || '0', 10),
    totalIQ: parseInt(localStorage.getItem('nerd_total_iq') || '130', 10),
    comboCount: 0,
    comboTimer: 0.0,
    maxComboTimer: 2.2,
    currentTierIdx: 0,

    // Screen Shake & Hit FX
    shakeIntensity: 0,

    // Spring Recoil & Squash/Stretch Physics
    scaleX: 1.0,
    scaleY: 1.0,
    scaleZ: 1.0,
    velScaleX: 0,
    velScaleY: 0,
    velScaleZ: 0,
    recoilPitch: 0,
    velRecoilPitch: 0,
    recoilRoll: 0,
    velRecoilRoll: 0,

    // Audio head bob
    headBob: 0,
    velHeadBob: 0,

    // Gradual Combo Tier VFX Progression Engine
    vfxMode: 'progressive', // 'progressive' or 'always'
    vfxStages: {
      stage1: { alpha: 0, target: 0 }, // Combo >= 5: Ripped paper collage slab
      stage2: { alpha: 0, target: 0 }, // Combo >= 15: Spikes crown + Fountain pen sticker
      stage3: { alpha: 0, target: 0 }, // Combo >= 30: Manifesto block + Planet + Stars + HEET crown
      stage4: { alpha: 0, target: 0 }  // Combo >= 50: Rock hand sticker + Masked letters + Calibration + Barcode
    },
    vfxImpulse: 0.0,

    // Time tracking & timers
    lastFrameTime: performance.now(),
    bubbleTimeout: null,
    slashTimeout: null,
    flashTimeout: null,
    eyeSprayTimeout: null,
    alertTimeout: null,
    activeAlertWord: 'REAL',
    stencilIndex: 0
  };

  // 6 Themes & Visual Aesthetics
  const THEMES = [
    {
      name: 'Paper Punk & Street (Hot Pink / Newsprint)',
      bg: '#0a080d',
      glow: 'rgba(255, 0, 127, 0.16)',
      text: '#f4f1ea',
      accent: '#ff007f',
      secAccent: '#ffffff',
      creaseOpacity: 0.78,
      isPaperPunk: true
    },
    {
      name: 'Persona Rebel',
      bg: '#08090d',
      glow: 'rgba(225, 29, 72, 0.08)',
      text: '#e2e8f0',
      accent: '#e11d48',
      secAccent: '#facc15',
      creaseOpacity: 0.50
    },
    {
      name: 'Cyber Neon Arcade',
      bg: '#050a14',
      glow: 'rgba(0, 240, 255, 0.08)',
      text: '#00f0ff',
      accent: '#00f0ff',
      secAccent: '#fde047',
      creaseOpacity: 0.40
    },
    {
      name: 'HEET Edgy Punk',
      bg: '#0d080b',
      glow: 'rgba(255, 0, 127, 0.1)',
      text: '#ffffff',
      accent: '#ff007f',
      secAccent: '#ff0055',
      creaseOpacity: 0.65,
      isPaperPunk: true
    },
    {
      name: 'Acid Manga 90s',
      bg: '#040d06',
      glow: 'rgba(16, 185, 129, 0.08)',
      text: '#10b981',
      accent: '#10b981',
      secAccent: '#84cc16',
      creaseOpacity: 0.45
    },
    {
      name: 'Gold Heavyweight',
      bg: '#0d0a06',
      glow: 'rgba(250, 204, 21, 0.08)',
      text: '#facc15',
      accent: '#facc15',
      secAccent: '#f97316',
      creaseOpacity: 0.40
    },
    {
      name: 'Monochrome Manga',
      bg: '#000000',
      glow: 'rgba(255, 255, 255, 0.06)',
      text: '#ffffff',
      accent: '#ffffff',
      secAccent: '#94a3b8',
      creaseOpacity: 0.60
    }
  ];

  // Combo Tiers, Ranks & In-Character Comic Dialogue
  const COMBO_TIERS = [
    {
      threshold: 5,
      tierClass: 'tier-1',
      name: 'SMART!',
      color: '#00f0ff',
      clockRound: 'ROUND 1',
      clockTag: 'IN FOCUS',
      quote: "OW! Cease this unprovoked kinetic assault!"
    },
    {
      threshold: 15,
      tierClass: 'tier-2',
      name: 'BIG BRAIN!',
      color: '#facc15',
      clockRound: 'ROUND 2',
      clockTag: 'BIG BRAIN',
      quote: "ACKCHYUALLY... according to Newton, your mouse suffers equal fatigue!"
    },
    {
      threshold: 30,
      tierClass: 'tier-3',
      name: 'NERD RAGE!',
      color: '#ff007f',
      clockRound: 'ROUND 3',
      clockTag: 'HEET RISING',
      quote: "WATCH THE GLASSES! Optical anti-reflective coatings cost a fortune!"
    },
    {
      threshold: 50,
      tierClass: 'tier-4',
      name: 'ACKCHYUALLY!',
      color: '#ef4444',
      clockRound: 'DANGER',
      clockTag: 'ACKCHYUALLY',
      quote: "ERROR 404: Concussion threshold exceeded! Cranial geometry distorted!"
    },
    {
      threshold: 75,
      tierClass: 'tier-5',
      name: 'GIGA NERD!',
      color: '#d946ef',
      clockRound: 'OVERDRIVE',
      clockTag: 'GIGA NERD',
      quote: "STOP AT ONCE! I'm performing quantum field calculations in my head!"
    },
    {
      threshold: 100,
      tierClass: 'tier-6',
      name: 'CRANIAL OVERCLOCK!',
      color: '#ff0055',
      clockRound: 'MAXIMUM',
      clockTag: 'OVERCLOCK 9000',
      quote: "OVERCLOCK 9000! OVER 9,000 JOULES OF RAW NERD RAGE GENERATED!"
    },
    {
      threshold: 150,
      tierClass: 'tier-6',
      name: 'DIMENSIONAL COLLAPSE!',
      color: '#ff0055',
      clockRound: 'GOD TIER',
      clockTag: 'SINGULARITY',
      quote: "I will author an 80-page peer-reviewed LaTeX grievance on this!"
    },
    {
      threshold: 200,
      tierClass: 'tier-6',
      name: 'OMEGA INTELLECT!',
      color: '#ffffff',
      clockRound: 'INFINITE',
      clockTag: 'OMEGA BRAIN',
      quote: "MY CORNEAS! I CAN PERCEIVE THE 4TH SPATIAL DIMENSION!"
    }
  ];

  const STENCIL_LABELS = [
    'SUPERIOR INTELLECT',
    'ACKCHYUALLY...',
    'CRANIAL OVERCLOCK',
    'Q.E.D. // PROVEN',
    'THEORETICAL DAMAGE',
    'FRAME PERFECT',
    'HEET PROTOCOL',
    'QUANTUM SINGULARITY',
    'OPTICAL COATING',
    'MAXIMUM GEEK',
    'DIMENSIONAL RIFT'
  ];

  const DAMAGE_EXCLAMATIONS = [
    '+1', 'CRIT!', 'POW!', 'WHAM!', 'OUCH!', 'IQ -10', 'Q.E.D.!', 'SMACK!', 'BONK!', 'E = mc²', 'PARRY!', 'HEET!', 'K.O.!'
  ];

  // =========================================================================
  // 2. DOM REFERENCES
  // =========================================================================
  const dom = {
    body: document.body,
    screenWrapper: document.getElementById('screen-wrapper'),
    screenFlash: document.getElementById('screen-flash'),
    webglCanvas: document.getElementById('webgl-canvas'),
    bgCanvas: document.getElementById('bg-canvas'),
    fxContainer: document.getElementById('fx-container'),
    stencilText: document.getElementById('stencil-text'),
    clockWidget: document.getElementById('clock-widget'),
    clockRoundBadge: document.getElementById('clock-round-badge'),
    clockStatusTag: document.getElementById('clock-status-tag'),
    clockTime: document.getElementById('clock-time'),
    clockDate: document.getElementById('clock-date'),
    comboHud: document.getElementById('combo-hud'),
    comboBanner: document.getElementById('combo-banner'),
    heetFlameCrown: document.getElementById('heet-flame-crown'),
    comboAlertBadge: document.getElementById('combo-alert-badge'),
    comboRank: document.getElementById('combo-rank'),
    comboNum: document.getElementById('combo-num'),
    comboTimerTrack: document.getElementById('combo-timer-track'),
    comboTimerFill: document.getElementById('combo-timer-fill'),
    comboTimerVal: document.getElementById('combo-timer-val'),
    totalHitsCount: document.getElementById('total-hits-count'),
    totalIqCount: document.getElementById('total-iq-count'),
    scoreRankBadge: document.getElementById('score-rank-badge'),
    comicBubble: document.getElementById('comic-bubble'),
    bubbleTier: document.getElementById('bubble-tier'),
    bubbleQuote: document.getElementById('bubble-quote'),
    slashCutin: document.getElementById('slash-cutin'),
    cutinText: document.getElementById('cutin-text'),
    btnSettings: document.getElementById('btn-settings'),
    settingsDrawer: document.getElementById('settings-drawer'),
    btnCloseDrawer: document.getElementById('btn-close-drawer'),
    cfgTheme: document.getElementById('cfg-theme'),
    cfgVOffset: document.getElementById('cfg-voffset'),
    lblVOffset: document.getElementById('lbl-voffset'),
    cfgTracking: document.getElementById('cfg-tracking'),
    lblTracking: document.getElementById('lbl-tracking'),
    cfgBounce: document.getElementById('cfg-bounce'),
    lblBounce: document.getElementById('lbl-bounce'),
    cfgClock: document.getElementById('cfg-clock'),
    cfgCombo: document.getElementById('cfg-combo'),
    cfgShake: document.getElementById('cfg-shake'),
    cfgClock24: document.getElementById('cfg-clock24'),
    cfgAudio: document.getElementById('cfg-audio'),
    paperFoldOverlay: document.getElementById('paper-fold-overlay'),
    punkRippedPaper: document.getElementById('punk-ripped-paper'),
    punkSpikesCrown: document.getElementById('punk-spikes-crown'),
    punkEyeSpray: document.getElementById('punk-eye-spray'),
    brutalistAlertBg: document.getElementById('brutalist-alert-bg'),
    brutalistAlertFg: document.getElementById('brutalist-alert-fg'),
    alertLettersBg: document.getElementById('alert-letters-bg'),
    alertLettersFg: document.getElementById('alert-letters-fg'),
    bgStencilContainer: document.getElementById('bg-stencil-container'),
    stencilFgText: document.getElementById('stencil-fg-text'),
    stickerRockHand: document.getElementById('sticker-rock-hand'),
    stickerFountainPen: document.getElementById('sticker-fountain-pen'),
    alertManifesto: document.querySelector('.alert-manifesto-block'),
    alertPlanet: document.querySelector('.alert-planet'),
    alertSparkles: Array.from(document.querySelectorAll('.alert-sparkle')),
    alertBarcode: document.querySelector('.alert-barcode-box'),
    printCalibrationStrip: document.getElementById('print-calibration-strip'),
    cfgVfxMode: document.getElementById('cfg-vfx-mode')
  };

  let bgCtx = null;

  // Background VFX elements
  let shockwaves = [];
  let floatingEmbers = [];
  let hitParticles = [];
  let speedLineAngle = 0;

  // =========================================================================
  // 3. THREE.JS 3D SCENE SETUP
  // =========================================================================
  let renderer = null;
  let scene = null;
  let camera = null;
  let rootGroup = null;
  let springGroup = null;
  let gazeGroup = null;
  let modelMeshGroup = null;
  let loadedModel = null;

  function initThree() {
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: dom.webglCanvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.outputEncoding = THREE.sRGBEncoding;

      scene = new THREE.Scene();

      // Camera positioned looking at center
      camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.set(0, 0, 6.2);

      // Hierarchical groups for clean transformations
      rootGroup = new THREE.Group();
      springGroup = new THREE.Group(); // Handles squash & stretch scale + recoil
      gazeGroup = new THREE.Group();   // Handles mouse tracking yaw & pitch + idle
      modelMeshGroup = new THREE.Group(); // Centered model geometry

      gazeGroup.add(modelMeshGroup);
      springGroup.add(gazeGroup);
      rootGroup.add(springGroup);
      scene.add(rootGroup);

      // Ambient and directional lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 1.45);
      scene.add(ambientLight);

      const dirLight = new THREE.DirectionalLight(0xffffff, 1.05);
      dirLight.position.set(2, 4, 5);
      scene.add(dirLight);

      // Accent rim light that matches the active theme
      const rimLight = new THREE.DirectionalLight(0xff0055, 0.6);
      rimLight.position.set(-3, -2, -2);
      scene.add(rimLight);

      // Load 3D Model
      loadModel();

      // WebGL Context Lost / Restored guards
      dom.webglCanvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        console.warn('WebGL context lost');
      }, false);

      dom.webglCanvas.addEventListener('webglcontextrestored', () => {
        console.log('WebGL context restored');
        initThree();
      }, false);

    } catch (err) {
      console.error('Failed to initialize Three.js:', err);
    }
  }

  function loadModel() {
    const loader = new THREE.GLTFLoader();
    const modelUrl = 'model/nerd_emoji_3d.glb';

    loader.load(
      modelUrl,
      (gltf) => {
        const loadedScene = gltf.scene;

        // 1. Scale model comfortably for desktop view
        const initialBox = new THREE.Box3().setFromObject(loadedScene);
        const initialSize = initialBox.getSize(new THREE.Vector3());
        const maxDim = Math.max(initialSize.x, initialSize.y, initialSize.z);
        const targetScale = 1.85 / maxDim;
        loadedScene.scale.set(targetScale, targetScale, targetScale);

        // 2. Calculate true scaled center and offset properly
        const scaledBox = new THREE.Box3().setFromObject(loadedScene);
        const center = scaledBox.getCenter(new THREE.Vector3());

        loadedScene.position.x = -center.x;
        loadedScene.position.y = -center.y - 0.18;
        loadedScene.position.z = -center.z;

        // Ensure materials and textures render with maximum vibrance and double-sided
        loadedScene.traverse((child) => {
          if (child.isMesh && child.material) {
            child.material.side = THREE.DoubleSide;
            if (child.material.map) {
              child.material.map.encoding = THREE.sRGBEncoding;
              child.material.map.needsUpdate = true;
            }
          }
        });

        loadedModel = loadedScene;
        modelMeshGroup.add(loadedScene);
        triggerPokeBounce();
      },
      undefined,
      (error) => {
        console.error('Error loading nerd_emoji_3d.glb, falling back to opt:', error);
        loadFallbackOptModel();
      }
    );
  }

  function loadFallbackOptModel() {
    const dracoLoader = new THREE.DRACOLoader();
    dracoLoader.setDecoderPath('libs/draco/');
    dracoLoader.setDecoderConfig({ type: 'wasm' });

    const loader = new THREE.GLTFLoader();
    loader.setDRACOLoader(dracoLoader);

    loader.load('model/nerd_emoji_3d_opt.glb', (gltf) => {
      const loadedScene = gltf.scene;
      const initialBox = new THREE.Box3().setFromObject(loadedScene);
      const initialSize = initialBox.getSize(new THREE.Vector3());
      const maxDim = Math.max(initialSize.x, initialSize.y, initialSize.z);
      const targetScale = 1.85 / maxDim;
      loadedScene.scale.set(targetScale, targetScale, targetScale);

      const scaledBox = new THREE.Box3().setFromObject(loadedScene);
      const center = scaledBox.getCenter(new THREE.Vector3());

      loadedScene.position.x = -center.x;
      loadedScene.position.y = -center.y - 0.18;
      loadedScene.position.z = -center.z;

      const textureLoader = new THREE.TextureLoader();
      const tex = textureLoader.load('textures/emoji_texture.png');
      tex.encoding = THREE.sRGBEncoding;
      tex.flipY = false;
      const mat = new THREE.MeshBasicMaterial({ map: tex });

      loadedScene.traverse((child) => {
        if (child.isMesh) {
          if (child.geometry) child.geometry.computeVertexNormals();
          child.material = mat;
        }
      });

      loadedModel = loadedScene;
      modelMeshGroup.add(loadedScene);
      triggerPokeBounce();
    });
  }

  // =========================================================================
  // 4. DYNAMIC BACKGROUND CANVAS VFX (Mathematically Locked to 3D Model Center)
  // =========================================================================
  function getEmojiScreenCoords() {
    const fallback = {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.58,
      radius: 175,
      bottomY: window.innerHeight * 0.72
    };

    if (!camera || !scene) return fallback;

    const target = loadedModel || modelMeshGroup;
    if (!target || target.children.length === 0) return fallback;

    try {
      camera.updateMatrixWorld(true);
      target.updateMatrixWorld(true);

      const box = new THREE.Box3().setFromObject(target);
      if (box.isEmpty()) return fallback;

      const centerWorld = box.getCenter(new THREE.Vector3());
      const sizeWorld = box.getSize(new THREE.Vector3());

      if (!isFinite(centerWorld.x) || !isFinite(centerWorld.y) || !isFinite(centerWorld.z)) {
        return fallback;
      }

      // Project world 3D position to normalized screen coordinates
      const proj = centerWorld.clone().project(camera);
      const screenX = (proj.x * 0.5 + 0.5) * window.innerWidth;
      const screenY = (-proj.y * 0.5 + 0.5) * window.innerHeight;

      // Project top of bounding box to determine exact pixel radius on screen
      const topWorld = new THREE.Vector3(centerWorld.x, centerWorld.y + sizeWorld.y * 0.48, centerWorld.z);
      const topProj = topWorld.project(camera);
      const topScreenY = (-topProj.y * 0.5 + 0.5) * window.innerHeight;
      const radius = Math.max(120, Math.abs(screenY - topScreenY));

      // Project bottom for shadow
      const bottomWorld = new THREE.Vector3(centerWorld.x, box.min.y, centerWorld.z);
      const bottomProj = bottomWorld.project(camera);
      const bottomScreenY = (-bottomProj.y * 0.5 + 0.5) * window.innerHeight;

      if (!isFinite(screenX) || !isFinite(screenY) || !isFinite(radius) || !isFinite(bottomScreenY)) {
        return fallback;
      }

      return {
        x: screenX,
        y: screenY,
        radius: radius,
        bottomY: bottomScreenY
      };
    } catch (e) {
      return fallback;
    }
  }

  function initBackground() {
    dom.bgCanvas.width = window.innerWidth;
    dom.bgCanvas.height = window.innerHeight;
    bgCtx = dom.bgCanvas.getContext('2d');

    // Initialize floating background embers
    floatingEmbers = [];
    for (let i = 0; i < 28; i++) {
      floatingEmbers.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: 1.5 + Math.random() * 3.5,
        speedX: (Math.random() - 0.5) * 40,
        speedY: -20 - Math.random() * 60,
        alpha: 0.1 + Math.random() * 0.4
      });
    }
  }

  function renderDynamicBackground(timeNow, delta) {
    if (!bgCtx) return;
    const w = dom.bgCanvas.width;
    const h = dom.bgCanvas.height;
    const theme = THEMES[state.themeIndex];

    // Mathematical 3D projection: Locks center of VFX directly to emoji head!
    const coords = getEmojiScreenCoords();
    const centerX = isFinite(coords.x) ? coords.x : w * 0.5;
    const centerY = isFinite(coords.y) ? coords.y : h * 0.58;
    const headRadius = isFinite(coords.radius) && coords.radius > 20 ? coords.radius : 175;
    const shadowY = isFinite(coords.bottomY) ? coords.bottomY : h * 0.72;

    // 1. Base dark background
    bgCtx.fillStyle = theme.bg;
    bgCtx.fillRect(0, 0, w, h);

    // 2. Comic Halftone dot grid (fades in & brightens with combo)
    const comboFactor = Math.min(1.0, state.comboCount / 50.0);
    if (comboFactor > 0.04) {
      drawHalftoneGrid(w, h, comboFactor * 0.14, theme.accent);
    }

    // 3. Solid Underglow Aura Core (Only active during combo - 0 combo gives clean dark background!)
    if (state.comboCount > 0) {
      const underglowRadius = headRadius * (1.75 + comboFactor * 0.85 + state.audioBass * 0.35);
      const safeUnderglowRadius = isFinite(underglowRadius) && underglowRadius > 50 ? underglowRadius : 250;
      const underglowGrad = bgCtx.createRadialGradient(centerX, centerY, 0, centerX, centerY, safeUnderglowRadius);
      const underglowAlpha = Math.min(0.95, 0.45 + comboFactor * 0.45 + state.audioBass * 0.25);
      underglowGrad.addColorStop(0, hexToRgba(theme.accent, underglowAlpha));
      underglowGrad.addColorStop(0.35, hexToRgba(theme.accent, underglowAlpha * 0.65));
      underglowGrad.addColorStop(0.70, hexToRgba(theme.accent, underglowAlpha * 0.22));
      underglowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      bgCtx.save();
      bgCtx.fillStyle = underglowGrad;
      bgCtx.beginPath();
      bgCtx.arc(centerX, centerY, safeUnderglowRadius, 0, Math.PI * 2);
      bgCtx.fill();
      bgCtx.restore();
    }

    // 4. Manga Action Speed Lines (Solid rays originating from center (0, 0) - Zero Hole!)
    if (state.comboCount >= 5) {
      drawMangaSpeedLines(centerX, centerY, w, h, delta, comboFactor, timeNow);
    }

    // 5. Floating Comic Embers & Sparkles (Scales dynamically with combo - 0 combo is pristine!)
    if (state.comboCount > 0) {
      updateAndDrawEmbers(delta, w, h, theme.accent);
    }

    // 6. Expanding Spiky Impact Shockwaves
    updateAndDrawShockwaves(delta);

    // 7. Dynamic Comic Hit Particles (Diamonds, stars, shards spawned on hits!)
    updateAndDrawHitParticles(delta);

    // 8. Pedestal shadow ellipse anchored directly below emoji base (Solid center - r0 = 0)
    const shadowGrad = bgCtx.createRadialGradient(centerX, shadowY, 0, centerX, shadowY, headRadius * 1.35);
    shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.7)');
    shadowGrad.addColorStop(0.6, 'rgba(0, 0, 0, 0.25)');
    shadowGrad.addColorStop(1, 'transparent');

    bgCtx.save();
    bgCtx.scale(1, 0.28);
    bgCtx.fillStyle = shadowGrad;
    bgCtx.beginPath();
    bgCtx.arc(centerX, shadowY / 0.28, headRadius * 1.35, 0, Math.PI * 2);
    bgCtx.fill();
    bgCtx.restore();

    // 9. Dynamically anchor comic speech bubble comfortably above emoji head so it NEVER overlaps face or glasses
    if (dom.comicBubble && !dom.comicBubble.classList.contains('hidden')) {
      const bubbleHeight = dom.comicBubble.offsetHeight || 150;
      const targetTop = Math.max(16, centerY - headRadius - bubbleHeight - 65);
      dom.comicBubble.style.left = `${centerX}px`;
      dom.comicBubble.style.top = `${targetTop}px`;
    }

    // 11. Dynamically anchor Punk Eye Spray Bar across glasses
    if (dom.punkEyeSpray && !dom.punkEyeSpray.classList.contains('hidden')) {
      dom.punkEyeSpray.style.left = `${centerX}px`;
      dom.punkEyeSpray.style.top = `${centerY - headRadius * 0.08}px`;
      dom.punkEyeSpray.style.width = `${headRadius * 2.1}px`;
    }
  }

  function drawHalftoneGrid(w, h, alpha, accentHex) {
    const spacing = 32;
    bgCtx.fillStyle = hexToRgba(accentHex, alpha);
    for (let x = 16; x < w; x += spacing) {
      for (let y = 16; y < h; y += spacing) {
        bgCtx.beginPath();
        bgCtx.arc(x, y, 2.2, 0, Math.PI * 2);
        bgCtx.fill();
      }
    }
  }

  function drawMangaSpeedLines(cx, cy, w, h, delta, factor, timeNow) {
    speedLineAngle += delta * 0.40 * (1 + factor * 2.4);
    const numRays = Math.floor(24 + factor * 32);
    const maxDist = Math.sqrt(w * w + h * h) * 0.72;

    // Distortion vortex factor increases as combo builds
    const distortion = Math.min(1.0, state.comboCount / 50.0);

    bgCtx.save();
    bgCtx.translate(cx, cy);

    const rayAlpha = Math.min(0.26, 0.06 + factor * 0.18);
    bgCtx.fillStyle = `rgba(255, 255, 255, ${rayAlpha})`;

    for (let i = 0; i < numRays; i++) {
      const baseAngle = speedLineAngle + (i / numRays) * Math.PI * 2;
      const rayWidth = (0.008 + (i % 3 === 0 ? 0.014 : 0.005)) * (0.6 + factor * 0.5);

      // Vortex twisting distortion as combos rise
      const twist = distortion * Math.sin(timeNow * 0.003 + i * 0.4) * 0.24;
      const outerAngle = baseAngle + twist;

      // Solid rays originating from center origin (0, 0)
      bgCtx.beginPath();
      bgCtx.moveTo(0, 0);
      bgCtx.lineTo(Math.cos(outerAngle - rayWidth) * maxDist, Math.sin(outerAngle - rayWidth) * maxDist);
      bgCtx.lineTo(Math.cos(outerAngle + rayWidth) * maxDist, Math.sin(outerAngle + rayWidth) * maxDist);
      bgCtx.closePath();
      bgCtx.fill();
    }
    bgCtx.restore();
  }

  function updateAndDrawEmbers(delta, w, h, accentColor) {
    const targetEmbers = Math.min(75, 24 + Math.floor(state.comboCount * 1.0));
    while (floatingEmbers.length < targetEmbers) {
      floatingEmbers.push({
        x: Math.random() * w,
        y: h + 10,
        size: 1.5 + Math.random() * 4.0,
        speedX: (Math.random() - 0.5) * 50,
        speedY: -30 - Math.random() * 90,
        alpha: 0.2 + Math.random() * 0.5
      });
    }

    for (let i = floatingEmbers.length - 1; i >= 0; i--) {
      const emb = floatingEmbers[i];
      emb.x += emb.speedX * delta;
      emb.y += emb.speedY * delta;

      if (emb.y < -10) {
        if (floatingEmbers.length > targetEmbers) {
          floatingEmbers.splice(i, 1);
          continue;
        }
        emb.y = h + 10;
        emb.x = Math.random() * w;
      }
      if (emb.x < -10) emb.x = w + 10;
      if (emb.x > w + 10) emb.x = -10;

      bgCtx.save();
      bgCtx.fillStyle = hexToRgba(accentColor, emb.alpha * (0.4 + state.comboCount * 0.012));
      bgCtx.beginPath();
      bgCtx.arc(emb.x, emb.y, emb.size, 0, Math.PI * 2);
      bgCtx.fill();
      bgCtx.restore();
    }
  }

  function spawnShockwave(x, y, color = '#facc15') {
    shockwaves.push({
      x: x,
      y: y,
      radius: 18,
      maxRadius: 280 + Math.random() * 90,
      speed: 700,
      alpha: 1.0,
      spikes: 8 + Math.floor(Math.random() * 6),
      color: color
    });
  }

  function updateAndDrawShockwaves(delta) {
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.radius += sw.speed * delta;
      sw.alpha = Math.max(0, 1 - (sw.radius / sw.maxRadius));

      if (sw.alpha <= 0 || sw.radius >= sw.maxRadius) {
        shockwaves.splice(i, 1);
        continue;
      }

      bgCtx.save();
      bgCtx.strokeStyle = hexToRgba(sw.color, sw.alpha * 0.9);
      bgCtx.lineWidth = 3.5;
      bgCtx.shadowColor = sw.color;
      bgCtx.shadowBlur = 14;

      // Draw star spiky polygon shockwave (Image 1 reference)
      bgCtx.beginPath();
      const points = sw.spikes * 2;
      for (let p = 0; p < points; p++) {
        const angle = (p / points) * Math.PI * 2;
        const dist = (p % 2 === 0) ? sw.radius : sw.radius * 0.78;
        const px = sw.x + Math.cos(angle) * dist;
        const py = sw.y + Math.sin(angle) * dist;
        if (p === 0) bgCtx.moveTo(px, py);
        else bgCtx.lineTo(px, py);
      }
      bgCtx.closePath();
      bgCtx.stroke();
      bgCtx.restore();
    }
  }

  // Explosive Dynamic Hit Particles (Paper Scraps, Risograph Splatters, Xerox Toner, Diamonds, Stars, Shards)
  function spawnHitParticles(x, y, count, accentColor) {
    const isPunk = THEMES[state.themeIndex] && THEMES[state.themeIndex].isPaperPunk;
    const shapes = isPunk
      ? ['paper_scrap', 'splatter', 'toner', 'diamond', 'shard', 'star']
      : ['diamond', 'shard', 'dot', 'star', 'paper_scrap'];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (180 + Math.random() * 520) * (1 + Math.min(1.5, state.comboCount * 0.022));
      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      let size = 3.5 + Math.random() * 6.5;
      if (shape === 'star') size += 3.5;
      if (shape === 'paper_scrap') size = 6.0 + Math.random() * 9.0;
      if (shape === 'splatter') size = 4.0 + Math.random() * 5.0;
      if (shape === 'toner') size = 1.8 + Math.random() * 2.5;

      const life = 0.38 + Math.random() * 0.52;

      const roll = Math.random();
      let col = accentColor;
      if (shape === 'paper_scrap') {
        col = roll < 0.5 ? '#f4f1ea' : (roll < 0.8 ? '#ff007f' : '#1e1c24');
      } else if (shape === 'toner') {
        col = roll < 0.6 ? '#111016' : '#ff007f';
      } else if (roll < 0.28) {
        col = '#ffffff';
      } else if (roll < 0.58) {
        col = '#facc15';
      } else if (roll < 0.76) {
        col = '#00f0ff';
      }

      hitParticles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (shape === 'paper_scrap' ? 30 : 65),
        gravity: shape === 'paper_scrap' ? 220 : (shape === 'toner' ? 180 : 440),
        drag: shape === 'paper_scrap' ? 0.96 : 0.94,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * (shape === 'paper_scrap' ? 8 : 16),
        flutterPhase: Math.random() * Math.PI * 2,
        size: size,
        color: col,
        shape: shape,
        life: life,
        maxLife: life
      });
    }
  }

  function updateAndDrawHitParticles(delta) {
    for (let i = hitParticles.length - 1; i >= 0; i--) {
      const p = hitParticles[i];
      p.life -= delta;
      if (p.life <= 0) {
        hitParticles.splice(i, 1);
        continue;
      }

      p.flutterPhase += delta * 12;
      p.x += p.vx * delta + (p.shape === 'paper_scrap' ? Math.sin(p.flutterPhase) * 22 * delta : 0);
      p.y += p.vy * delta;
      p.vy += p.gravity * delta;
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.rotation += p.vRot * delta;

      const alpha = Math.max(0, p.life / p.maxLife);
      bgCtx.save();
      bgCtx.translate(p.x, p.y);
      bgCtx.rotate(p.rotation);
      bgCtx.fillStyle = hexToRgba(p.color, alpha);
      bgCtx.shadowColor = p.color;
      bgCtx.shadowBlur = (p.shape === 'toner' || p.shape === 'paper_scrap') ? 0 : 8 * alpha;

      if (p.shape === 'paper_scrap') {
        // Damaged torn paper scrap with white edge
        const w = p.size * 1.6;
        const h = p.size * 0.85;
        bgCtx.fillRect(-w * 0.5, -h * 0.5, w, h);
        bgCtx.strokeStyle = hexToRgba('#ffffff', alpha * 0.7);
        bgCtx.lineWidth = 1;
        bgCtx.strokeRect(-w * 0.5, -h * 0.5, w, h);
      } else if (p.shape === 'splatter') {
        // Risograph ink splatter with satellite drops
        const r = p.size * 0.5;
        bgCtx.beginPath();
        bgCtx.arc(0, 0, r, 0, Math.PI * 2);
        bgCtx.arc(r * 1.4, -r * 0.8, r * 0.35, 0, Math.PI * 2);
        bgCtx.arc(-r * 1.3, r * 0.9, r * 0.28, 0, Math.PI * 2);
        bgCtx.arc(r * 0.4, r * 1.5, r * 0.25, 0, Math.PI * 2);
        bgCtx.fill();
      } else if (p.shape === 'toner') {
        // Photocopier toner speck
        bgCtx.fillRect(-p.size * 0.5, -p.size * 0.5, p.size, p.size);
      } else if (p.shape === 'dot') {
        bgCtx.beginPath();
        bgCtx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
        bgCtx.fill();
      } else if (p.shape === 'diamond') {
        const s = p.size;
        bgCtx.beginPath();
        bgCtx.moveTo(0, -s);
        bgCtx.lineTo(s * 0.55, 0);
        bgCtx.lineTo(0, s);
        bgCtx.lineTo(-s * 0.55, 0);
        bgCtx.closePath();
        bgCtx.fill();
      } else if (p.shape === 'star') {
        const s = p.size * 1.35;
        const inner = s * 0.22;
        bgCtx.beginPath();
        for (let j = 0; j < 4; j++) {
          const a1 = (j * Math.PI) / 2;
          const a2 = a1 + Math.PI / 4;
          bgCtx.lineTo(Math.cos(a1) * s, Math.sin(a1) * s);
          bgCtx.lineTo(Math.cos(a2) * inner, Math.sin(a2) * inner);
        }
        bgCtx.closePath();
        bgCtx.fill();
      } else {
        const s = p.size;
        bgCtx.beginPath();
        bgCtx.moveTo(0, -s * 1.3);
        bgCtx.lineTo(s * 0.65, s * 0.8);
        bgCtx.lineTo(-s * 0.65, s * 0.8);
        bgCtx.closePath();
        bgCtx.fill();
      }

      bgCtx.restore();
    }
  }

  function hexToRgba(hex, alpha) {
    let c = hex.replace('#', '');
    if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    const num = parseInt(c, 16);
    return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
  }

  // =========================================================================
  // 5. FIGHT CLICKER & COMBO EVOLUTION ENGINE
  // =========================================================================
  function registerHit(clientX, clientY) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const posX = clientX !== undefined ? clientX : w * 0.5;
    const posY = clientY !== undefined ? clientY : h * 0.5;

    // 1. Total score
    state.totalHits++;
    localStorage.setItem('nerd_total_hits', state.totalHits.toString());
    dom.totalHitsCount.textContent = state.totalHits.toLocaleString();
    updateScoreRankBadge();

    // 2. Increment combo & reset timer
    state.comboCount++;
    state.comboTimer = state.maxComboTimer;
    dom.comboNum.textContent = state.comboCount;

    // Add kinetic shock impulse to progressive VFX elements
    const isCrit = state.comboCount % 10 === 0;
    state.vfxImpulse = Math.min(2.5, state.vfxImpulse + (isCrit ? 1.4 : 0.5));

    // Update progressive VFX unlock targets immediately
    updateComboVfxTargets();

    // Punch bounce pop on banner AND clock
    dom.comboBanner.classList.remove('hit-pop');
    void dom.comboBanner.offsetWidth; // Force reflow
    dom.comboBanner.classList.add('hit-pop');

    if (dom.clockWidget) {
      dom.clockWidget.classList.remove('hit-pop');
      void dom.clockWidget.offsetWidth;
      dom.clockWidget.classList.add('hit-pop');
    }

    // 3. Stencil watermark flare
    flareStencilText();

    // 4. Directional recoil & spring squash
    const normX = (posX - w * 0.5) / (w * 0.5);
    const normY = (posY - h * 0.5) / (h * 0.5);
    triggerDirectionalHit(normX, normY);

    // 5. Screen Shake on hits
    if (state.enableScreenShake) {
      const shakeAmt = Math.min(24, 3.0 + state.comboCount * 0.25);
      state.shakeIntensity = shakeAmt;
    }

    // 6. Spawn CFX: Hit Sparks (Img 1), Slash Blades, Damage Text & Shockwave Ring
    spawnHitFx(posX, posY);
    const activeCol = THEMES[state.themeIndex].accent;
    spawnShockwave(posX, posY, activeCol);

    // 7. Screen Flash & Brutalist Alert on critical 10x hits
    if (isCrit) {
      triggerScreenFlash();
      triggerBrutalistAlert('CRIT', 1800);
    }

    // Punch Pop on Brutalist Masked Alert if active
    if (dom.brutalistAlertBg && dom.brutalistAlertBg.classList.contains('alert-active')) {
      dom.brutalistAlertBg.classList.remove('hit-pop');
      dom.brutalistAlertFg.classList.remove('hit-pop');
      void dom.brutalistAlertBg.offsetWidth;
      dom.brutalistAlertBg.classList.add('hit-pop');
      dom.brutalistAlertFg.classList.add('hit-pop');
    }

    // Punch Tactile Bounce on Engraved Paper Stickers
    if (dom.stickerRockHand) {
      dom.stickerRockHand.classList.remove('hit-pop');
      void dom.stickerRockHand.offsetWidth;
      dom.stickerRockHand.classList.add('hit-pop');
    }
    if (dom.stickerFountainPen) {
      dom.stickerFountainPen.classList.remove('hit-pop');
      void dom.stickerFountainPen.offsetWidth;
      dom.stickerFountainPen.classList.add('hit-pop');
    }

    // 8. Paper Punk & Street Aesthetics FX:
    // a. Crease flutter & damaged poster shudder
    if (dom.paperFoldOverlay) {
      dom.paperFoldOverlay.classList.remove('hit-crease-snap');
      void dom.paperFoldOverlay.offsetWidth;
      dom.paperFoldOverlay.classList.add('hit-crease-snap');
    }

    // b. Hot Pink eye spray stencil bar across glasses (Reference poster style)
    if (dom.punkEyeSpray) {
      const isPunkTheme = THEMES[state.themeIndex] && THEMES[state.themeIndex].isPaperPunk;
      if (isPunkTheme || state.comboCount >= 10) {
        dom.punkEyeSpray.classList.remove('hidden');
        if (state.eyeSprayTimeout) clearTimeout(state.eyeSprayTimeout);
        state.eyeSprayTimeout = setTimeout(() => {
          dom.punkEyeSpray.classList.add('hidden');
        }, 520);
      }
    }

    // 9. Check for Combo Tier Upgrades & Dialogue
    checkComboUpgrade();
  }

  function updateScoreRankBadge() {
    const iq = state.totalIQ;
    let rank = 'NOVICE GEEK';
    if (iq >= 1000) rank = '4D OMEGA BRAIN';
    else if (iq >= 500) rank = 'QUANTUM PROFESSOR';
    else if (iq >= 300) rank = 'SUPERIOR INTELLECT';
    else if (iq >= 220) rank = 'GENIUS SCHOLAR';
    else if (iq >= 170) rank = 'MENSA STUDENT';
    else if (iq >= 140) rank = 'APPRENTICE';

    if (dom.scoreRankBadge) {
      dom.scoreRankBadge.textContent = rank;
    }
  }

  function generateIqTip(isCrit) {
    if (isCrit) {
      const critPhrases = [
        { text: 'CRIT! +10 IQ', delta: 10, type: 'crit' },
        { text: 'CRIT! IQ²', delta: 15, type: 'crit' },
        { text: 'CRIT! +50 IQ', delta: 50, type: 'crit' },
        { text: 'CRIT! IQ -> ∞', delta: 99, type: 'crit' }
      ];
      return critPhrases[Math.floor(Math.random() * critPhrases.length)];
    }

    const roll = Math.random();

    // Extremely rare (only 3.5% total for any unusual operation)
    if (roll < 0.015) {
      // 1.5% Chance: Rare negative drop
      return { text: '-1 IQ', delta: -1, type: 'negative' };
    } else if (roll < 0.025) {
      // 1.0% Chance: IQ²
      return { text: 'IQ²', delta: 4, type: 'math-op' };
    } else if (roll < 0.035) {
      // 1.0% Chance: Calculus / Physics
      const advancedMath = [
        { text: 'd(IQ)/dt > 0', delta: 2, type: 'math-op' },
        { text: 'lim(IQ) -> ∞', delta: 5, type: 'math-op' },
        { text: '√IQ', delta: 2, type: 'math-op' }
      ];
      return advancedMath[Math.floor(Math.random() * advancedMath.length)];
    }

    // 96.5% Default: "+1 IQ" exactly as requested by user!
    return { text: '+1 IQ', delta: 1, type: 'normal' };
  }

  function flareStencilText() {
    if (dom.stencilText) {
      dom.stencilText.classList.remove('flare');
      void dom.stencilText.offsetWidth;
      dom.stencilText.classList.add('flare');

      // Cycle stencil label every 15 hits
      if (state.comboCount > 0 && state.comboCount % 15 === 0) {
        state.stencilIndex = (state.stencilIndex + 1) % STENCIL_LABELS.length;
        dom.stencilText.textContent = STENCIL_LABELS[state.stencilIndex];
      }
    }

    if (dom.stencilFgText) {
      dom.stencilFgText.classList.remove('flare');
      void dom.stencilFgText.offsetWidth;
      dom.stencilFgText.classList.add('flare');
      if (dom.stencilText) {
        dom.stencilFgText.textContent = STENCIL_LABELS[state.stencilIndex];
      }
    }
  }

  function triggerDirectionalHit(normX, normY) {
    const bounciness = state.springBounciness;
    state.scaleY = Math.max(0.62, 0.74 - Math.min(0.14, state.comboCount * 0.002));
    state.scaleX = 1.20 + Math.min(0.12, state.comboCount * 0.002);
    state.scaleZ = 1.20;
    state.velScaleY = 0.095 * bounciness;
    state.velScaleX = -0.055 * bounciness;
    state.velScaleZ = -0.055 * bounciness;

    // Directional tilt: hit from left pushes head right, hit from top squashes down
    state.recoilRoll = -normX * 0.38;
    state.velRecoilRoll = -normX * 0.15;
    state.recoilPitch = -0.24 - Math.max(0, -normY * 0.16);
    state.velRecoilPitch = 0.095 * bounciness;
  }

  function triggerScreenFlash() {
    if (!dom.screenFlash) return;
    dom.screenFlash.className = 'screen-flash flash-white';
    if (state.flashTimeout) clearTimeout(state.flashTimeout);
    state.flashTimeout = setTimeout(() => {
      dom.screenFlash.className = 'screen-flash';
    }, 70);
  }

  function checkComboUpgrade() {
    const combo = state.comboCount;
    let reachedTier = null;
    let tierIdx = -1;

    for (let i = COMBO_TIERS.length - 1; i >= 0; i--) {
      if (combo >= COMBO_TIERS[i].threshold) {
        reachedTier = COMBO_TIERS[i];
        tierIdx = i;
        break;
      }
    }

    // Remove all old tier classes from both banners
    for (let i = 0; i <= 6; i++) {
      dom.comboBanner.classList.remove(`tier-${i}`);
      if (dom.clockWidget) dom.clockWidget.classList.remove(`tier-${i}`);
    }

    if (reachedTier) {
      dom.comboBanner.classList.add(reachedTier.tierClass);
      if (dom.clockWidget) dom.clockWidget.classList.add(reachedTier.tierClass);
      dom.comboRank.textContent = reachedTier.name;
      dom.comboRank.style.color = reachedTier.color;
      dom.comboRank.style.textShadow = `0 0 16px ${reachedTier.color}`;

      // Update match clock banner header
      if (dom.clockRoundBadge) dom.clockRoundBadge.textContent = reachedTier.clockRound;
      if (dom.clockStatusTag) dom.clockStatusTag.textContent = reachedTier.clockTag;

      // Tier 3+ activates HEET flame crown (Image 4)
      if (dom.heetFlameCrown) {
        dom.heetFlameCrown.classList.toggle('hidden', combo < 30);
      }

      // Tier 4+ activates Warning Alert Badge (Image 3)
      if (dom.comboAlertBadge) {
        dom.comboAlertBadge.classList.toggle('hidden', combo < 50);
      }

      // Trigger comic dialogue & Brutalist Combo Alert on exact threshold hit! (Fullscreen masked poster takeover - Image 2 Reference)
      if (combo === reachedTier.threshold) {
        triggerComicBubble(reachedTier);
        const alertWord = TIER_WORDS[reachedTier.threshold] || 'REAL';
        triggerBrutalistAlert(alertWord, 2600);
      }
      updateComboVfxTargets();
    } else {
      dom.comboBanner.classList.add('tier-0');
      if (dom.clockWidget) dom.clockWidget.classList.add('tier-0');
      dom.comboRank.textContent = combo > 0 ? 'KEEP HITTING!' : 'CLICK TO FIGHT!';
      dom.comboRank.style.color = '#38bdf8';
      dom.comboRank.style.textShadow = '0 0 10px rgba(56, 189, 248, 0.6)';

      if (dom.clockRoundBadge) dom.clockRoundBadge.textContent = 'ROUND 1';
      if (dom.clockStatusTag) dom.clockStatusTag.textContent = 'MATCH TIME';
      if (dom.heetFlameCrown) dom.heetFlameCrown.classList.add('hidden');
      if (dom.comboAlertBadge) dom.comboAlertBadge.classList.add('hidden');
      updateComboVfxTargets();
    }
  }

  const TIER_WORDS = {
    5: 'SMART',
    10: 'CRIT',
    15: 'BRAIN',
    20: 'Q.E.D.',
    30: 'RAGE',
    50: 'REAL',
    75: 'OMEGA',
    100: 'ANARCHY'
  };

  function updateComboVfxTargets() {
    const combo = state.comboCount;
    const always = state.vfxMode === 'always';
    state.vfxStages.stage1.target = always || combo >= 5 ? 1 : 0;
    state.vfxStages.stage2.target = always || combo >= 15 ? 1 : 0;
    state.vfxStages.stage3.target = always || combo >= 30 ? 1 : 0;
    state.vfxStages.stage4.target = always || combo >= 50 ? 1 : 0;

    if (dom.bgStencilContainer) {
      dom.bgStencilContainer.style.opacity = (always || combo > 0) ? '1' : '0';
    }
  }

  function updateAlertLettersWord(word = 'REAL') {
    if (!dom.alertLettersBg || !dom.alertLettersFg) return;
    state.activeAlertWord = word;

    const cleanWord = word.replace(/\s+/g, '');
    const chars = cleanWord.split('');
    const charCount = chars.length || 4;
    dom.alertLettersBg.style.setProperty('--char-count', charCount);
    dom.alertLettersFg.style.setProperty('--char-count', charCount);
    const html = chars.map(ch => `<span class="alert-char">${ch}</span>`).join('');
    
    dom.alertLettersBg.innerHTML = html;
    dom.alertLettersFg.innerHTML = html;
  }

  function triggerBrutalistAlert(word = 'REAL', duration = 2400) {
    if (!dom.brutalistAlertBg || !dom.brutalistAlertFg) return;
    updateAlertLettersWord(word);

    dom.brutalistAlertBg.classList.remove('hidden');
    dom.brutalistAlertFg.classList.remove('hidden');
    dom.brutalistAlertBg.classList.add('alert-active');
    dom.brutalistAlertFg.classList.add('alert-active');

    // Punch pop impact shudder
    dom.brutalistAlertBg.classList.remove('hit-pop');
    dom.brutalistAlertFg.classList.remove('hit-pop');
    void dom.brutalistAlertBg.offsetWidth;
    dom.brutalistAlertBg.classList.add('hit-pop');
    dom.brutalistAlertFg.classList.add('hit-pop');

    if (state.alertTimeout) clearTimeout(state.alertTimeout);
    state.alertTimeout = setTimeout(() => {
      dom.brutalistAlertBg.classList.remove('alert-active');
      dom.brutalistAlertFg.classList.remove('alert-active');
      setTimeout(() => {
        if (!dom.brutalistAlertBg.classList.contains('alert-active')) {
          dom.brutalistAlertBg.classList.add('hidden');
          dom.brutalistAlertFg.classList.add('hidden');
        }
      }, 350);
    }, duration);
  }

  function triggerComicBubble(tier) {
    dom.bubbleTier.textContent = `[ ${tier.threshold}x COMBO UPGRADE ]`;
    dom.bubbleTier.style.color = tier.color;
    dom.bubbleQuote.textContent = `"${tier.quote}"`;

    dom.comicBubble.classList.remove('hidden');

    if (state.bubbleTimeout) clearTimeout(state.bubbleTimeout);
    state.bubbleTimeout = setTimeout(() => {
      dom.comicBubble.classList.add('hidden');
    }, 4200);
  }

  function triggerSlashCutin(tierName) {
    dom.cutinText.textContent = `/// ${tierName} ///`;
    dom.slashCutin.classList.remove('hidden');

    // Trigger violent screen shake
    state.shakeIntensity = 28;

    if (state.slashTimeout) clearTimeout(state.slashTimeout);
    state.slashTimeout = setTimeout(() => {
      dom.slashCutin.classList.add('hidden');
    }, 700);
  }

  function spawnHitFx(x, y) {
    if (!dom.fxContainer) return;

    // 1. Hit Spark (Image 1 reference)
    const spark = document.createElement('div');
    spark.className = 'hit-spark';
    const jx = x + (Math.random() - 0.5) * 20;
    const jy = y + (Math.random() - 0.5) * 20;
    spark.style.left = `${jx}px`;
    spark.style.top = `${jy}px`;
    dom.fxContainer.appendChild(spark);

    setTimeout(() => {
      if (spark.parentNode) spark.parentNode.removeChild(spark);
    }, 320);

    // 2. Comic Razor Slash Blade (diagonal anime cut)
    const slash = document.createElement('div');
    slash.className = 'comic-slash';
    slash.style.left = `${x}px`;
    slash.style.top = `${y}px`;
    const angle = (Math.random() - 0.5) * 80;
    slash.style.setProperty('--slash-angle', `${angle}deg`);
    dom.fxContainer.appendChild(slash);

    setTimeout(() => {
      if (slash.parentNode) slash.parentNode.removeChild(slash);
    }, 240);

    // 3. Dynamic Hit Particles (spawning in increasing amounts as combo grows!)
    const activeCol = THEMES[state.themeIndex].accent;
    const particleCount = Math.min(52, 8 + Math.floor(state.comboCount * 0.9));
    spawnHitParticles(x, y, particleCount, activeCol);

    // 4. Floating combat text with IQ tips
    const isCrit = state.comboCount > 0 && state.comboCount % 10 === 0;
    const tip = generateIqTip(isCrit);

    // Update cumulative IQ
    state.totalIQ = Math.max(0, state.totalIQ + tip.delta);
    localStorage.setItem('nerd_total_iq', state.totalIQ.toString());
    if (dom.totalIqCount) {
      dom.totalIqCount.textContent = state.totalIQ.toLocaleString();
    }
    updateScoreRankBadge();

    const dmg = document.createElement('div');
    dmg.className = `damage-text ${tip.type}`;
    dmg.textContent = tip.text;
    dmg.style.left = `${x + (Math.random() - 0.5) * 50}px`;
    dmg.style.top = `${y - 20 + (Math.random() - 0.5) * 40}px`;
    dom.fxContainer.appendChild(dmg);

    setTimeout(() => {
      if (dmg.parentNode) dmg.parentNode.removeChild(dmg);
    }, 580);
  }

  function updateComboTimer(delta) {
    if (state.comboCount > 0) {
      state.comboTimer -= delta;

      const ratio = Math.max(0, Math.min(1, state.comboTimer / state.maxComboTimer));
      const progress = ratio * 100;
      
      // Update width of the energy fill
      dom.comboTimerFill.style.width = `${progress}%`;

      // Update timer countdown text
      if (dom.comboTimerVal) {
        dom.comboTimerVal.textContent = `${Math.max(0, state.comboTimer).toFixed(1)}s`;
      }

      // Dynamic color shift from GREEN (full/fresh hit) down to RED (expiring/critical)
      // Ratio 1.0 -> hue 125 (green), 0.5 -> hue 60 (yellow), 0.25 -> hue 25 (orange), 0.0 -> hue 0 (red)
      const hue = Math.round(ratio * 125);
      const activeColor = `hsl(${hue}, 95%, 50%)`;
      const activeGlow = `hsl(${hue}, 100%, 55%)`;

      // Dynamic gradient: anchored green on base, transitioning to current hue at the tip
      dom.comboTimerFill.style.background = `linear-gradient(90deg, #10b981 0%, hsl(${Math.min(125, hue + 14)}, 95%, 52%) 50%, ${activeColor} 100%)`;
      dom.comboTimerFill.style.boxShadow = `0 0 14px ${activeGlow}, inset 0 2px 0 rgba(255, 255, 255, 0.6)`;

      if (dom.comboTimerVal) {
        dom.comboTimerVal.style.color = activeColor;
        dom.comboTimerVal.style.textShadow = `0 0 10px ${activeGlow}`;
      }

      // Critical warning pulse when less than 25% combo time remains (< ~0.55s)
      if (dom.comboTimerTrack) {
        if (ratio < 0.25) {
          dom.comboTimerTrack.classList.add('critical');
        } else {
          dom.comboTimerTrack.classList.remove('critical');
        }
      }

      if (state.comboTimer <= 0) {
        // Combo dropped!
        state.comboCount = 0;
        dom.comboNum.textContent = '0';
        dom.comboRank.textContent = 'COMBO DROPPED!';
        dom.comboRank.style.color = '#94a3b8';
        dom.comboRank.style.textShadow = 'none';
        dom.comboTimerFill.style.width = '0%';
        if (dom.comboTimerVal) {
          dom.comboTimerVal.textContent = '0.0s';
          dom.comboTimerVal.style.color = '#94a3b8';
          dom.comboTimerVal.style.textShadow = 'none';
        }
        if (dom.comboTimerTrack) dom.comboTimerTrack.classList.remove('critical');

        // Reset both banners to tier 0
        for (let i = 1; i <= 6; i++) {
          dom.comboBanner.classList.remove(`tier-${i}`);
          if (dom.clockWidget) dom.clockWidget.classList.remove(`tier-${i}`);
        }
        dom.comboBanner.classList.add('tier-0');
        if (dom.clockWidget) dom.clockWidget.classList.add('tier-0');

        if (dom.heetFlameCrown) dom.heetFlameCrown.classList.add('hidden');
        if (dom.comboAlertBadge) dom.comboAlertBadge.classList.add('hidden');
        if (dom.brutalistAlertBg) dom.brutalistAlertBg.classList.remove('alert-active');
        if (dom.brutalistAlertFg) dom.brutalistAlertFg.classList.remove('alert-active');
        updateComboVfxTargets();
        if (dom.clockRoundBadge) dom.clockRoundBadge.textContent = 'ROUND 1';
        if (dom.clockStatusTag) dom.clockStatusTag.textContent = 'MATCH TIME';
        if (state.activeAlertWord !== 'REAL') {
          updateAlertLettersWord('REAL');
        }
      }
    } else {
      dom.comboTimerFill.style.width = '0%';
      if (dom.comboTimerVal) {
        dom.comboTimerVal.textContent = 'READY';
        dom.comboTimerVal.style.color = '#94a3b8';
        dom.comboTimerVal.style.textShadow = 'none';
      }
      if (dom.comboTimerTrack) dom.comboTimerTrack.classList.remove('critical');
    }
  }

  function updateScreenShake(delta) {
    if (state.shakeIntensity > 0.4) {
      state.shakeIntensity *= 0.88;
      const sx = (Math.random() - 0.5) * state.shakeIntensity;
      const sy = (Math.random() - 0.5) * state.shakeIntensity;
      dom.screenWrapper.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
    } else {
      dom.screenWrapper.style.transform = '';
      state.shakeIntensity = 0;
    }
  }

  // =========================================================================
  // 5.1 DYNAMIC PROGRESSIVE VFX & PHYSICAL KINETIC ENGINE
  // =========================================================================
  function updateDynamicVFX(timeNow, delta) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const coords = getEmojiScreenCoords();
    const centerX = isFinite(coords.x) ? coords.x : w * 0.5;
    const centerY = isFinite(coords.y) ? coords.y : h * 0.58;
    const headRadius = isFinite(coords.radius) && coords.radius > 20 ? coords.radius : 175;

    // 1. Smoothly interpolate alphas toward targets for each stage
    const stages = state.vfxStages;
    for (const k in stages) {
      const s = stages[k];
      const speed = s.target > s.alpha ? 3.2 : 2.0;
      s.alpha += (s.target - s.alpha) * Math.min(1.0, delta * speed);
      if (Math.abs(s.target - s.alpha) < 0.003) s.alpha = s.target;
    }

    // 2. Exponential damping of hit impulse
    state.vfxImpulse *= Math.exp(-delta * 6.5);
    if (state.vfxImpulse < 0.001) state.vfxImpulse = 0;

    // 3. Normalized mouse coordinates for parallax
    const mx = state.mouseX || 0;
    const my = state.mouseY || 0;

    // -------------------------------------------------------------
    // STAGE 1: Combo >= 5 (Tier 1: SMART!) -> Ripped Paper Collage Slab
    // -------------------------------------------------------------
    if (dom.punkRippedPaper) {
      const a1 = stages.stage1.alpha;
      if (a1 <= 0.001) {
        dom.punkRippedPaper.style.display = 'none';
      } else {
        dom.punkRippedPaper.style.display = 'block';
        dom.punkRippedPaper.style.opacity = (a1 * 0.95).toFixed(3);
        dom.punkRippedPaper.style.left = `${centerX}px`;
        dom.punkRippedPaper.style.top = `${centerY}px`;
        const slabSize = headRadius * 3.3;
        dom.punkRippedPaper.style.width = `${slabSize}px`;
        dom.punkRippedPaper.style.height = `${slabSize}px`;

        // React to head roll, yaw, recoil and subtle paper breeze flutter
        const flutter = Math.sin(timeNow * 2.6) * 1.8;
        const rot = -4 + state.currentRotY * 12 + state.recoilRoll * 22 + flutter;
        const sX = state.scaleX * (0.65 + 0.35 * a1) * (1 + state.vfxImpulse * 0.07);
        const sY = state.scaleY * (0.65 + 0.35 * a1) * (1 - state.vfxImpulse * 0.07);
        dom.punkRippedPaper.style.transform = `translate(-50%, -50%) rotate(${rot.toFixed(1)}deg) scale(${sX.toFixed(3)}, ${sY.toFixed(3)})`;
      }
    }

    // -------------------------------------------------------------
    // STAGE 2: Combo >= 15 (Tier 2: BIG BRAIN!) -> Spikes Crown & Pen Sticker
    // -------------------------------------------------------------
    if (dom.punkSpikesCrown) {
      const a2 = stages.stage2.alpha;
      if (a2 <= 0.001) {
        dom.punkSpikesCrown.style.display = 'none';
      } else {
        dom.punkSpikesCrown.style.display = 'block';
        dom.punkSpikesCrown.style.opacity = (a2 * 0.98).toFixed(3);
        dom.punkSpikesCrown.style.left = `${centerX}px`;
        dom.punkSpikesCrown.style.top = `${centerY}px`;
        const crownSize = headRadius * 2.85;
        dom.punkSpikesCrown.style.width = `${crownSize}px`;
        dom.punkSpikesCrown.style.height = `${crownSize}px`;

        // Follow head 3-axis orientation with spring flex
        const rot = state.currentRotY * 16 + state.recoilRoll * 26 + Math.sin(timeNow * 2.8) * 1.4;
        const scale = (0.6 + 0.4 * a2) * state.scaleX * (1 + state.vfxImpulse * 0.09);
        dom.punkSpikesCrown.style.transform = `translate(-50%, -50%) rotate(${rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      }
    }

    if (dom.stickerFountainPen) {
      const a2 = stages.stage2.alpha;
      if (a2 <= 0.001) {
        dom.stickerFountainPen.style.display = 'none';
      } else {
        dom.stickerFountainPen.style.display = 'block';
        dom.stickerFountainPen.style.opacity = a2.toFixed(3);

        // Interactive mouse parallax + floating sinusoidal drift + punch impulse wobble
        const paraX = mx * -18;
        const paraY = my * -14;
        const floatY = Math.sin(timeNow * 2.2) * 8;
        const floatRot = Math.cos(timeNow * 1.8) * 3;
        const hitWobble = Math.sin(timeNow * 18) * state.vfxImpulse * 14;
        const hitBounce = 1 + Math.sin(timeNow * 22) * state.vfxImpulse * 0.12;
        const scale = (0.45 + 0.55 * a2) * hitBounce;
        const totalRot = 16 + floatRot + hitWobble;

        dom.stickerFountainPen.style.transform = `translate3d(${paraX.toFixed(1)}px, ${(paraY + floatY).toFixed(1)}px, 0) rotate(${totalRot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      }
    }

    // -------------------------------------------------------------
    // STAGE 3: Combo >= 30 (Tier 3: NERD RAGE!) -> Planet & Stars
    // -------------------------------------------------------------
    if (dom.alertPlanet) {
      const a3 = stages.stage3.alpha;
      if (a3 <= 0.001) {
        dom.alertPlanet.style.display = 'none';
      } else {
        dom.alertPlanet.style.display = 'block';
        dom.alertPlanet.style.opacity = (a3 * 0.95).toFixed(3);

        const paraX = mx * -12;
        const paraY = my * -9;
        const floatY = Math.sin(timeNow * 1.2) * 10;
        const driftRot = Math.sin(timeNow * 0.9) * 5;
        const hitWobble = Math.cos(timeNow * 16) * state.vfxImpulse * 8;
        const totalRot = -12 + driftRot + hitWobble;
        const scale = (0.5 + 0.5 * a3) * (1 + state.vfxImpulse * 0.08);

        dom.alertPlanet.style.transform = `translate3d(${paraX.toFixed(1)}px, ${(paraY + floatY).toFixed(1)}px, 0) rotate(${totalRot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      }
    }

    if (dom.alertSparkles && dom.alertSparkles.length > 0) {
      const a3 = stages.stage3.alpha;
      dom.alertSparkles.forEach((star, idx) => {
        if (a3 <= 0.001) {
          star.style.display = 'none';
        } else {
          star.style.display = 'block';
          star.style.opacity = (a3 * 0.85).toFixed(3);

          const paraX = mx * -8;
          const paraY = my * -6;
          const rot = idx === 0 ? -8 + timeNow * 15 : 14 - timeNow * 12;
          const pulse = 1 + Math.sin(timeNow * 3.4 + idx * 2.0) * 0.16 + state.vfxImpulse * 0.18;
          const scale = (0.5 + 0.5 * a3) * pulse;

          star.style.transform = `translate3d(${paraX.toFixed(1)}px, ${paraY.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        }
      });
    }

    // -------------------------------------------------------------
    // STAGE 4: Combo >= 50 (Tier 4: ACKCHYUALLY!) -> Rock Hand, Barcode & Calibration
    // -------------------------------------------------------------
    if (dom.stickerRockHand) {
      const a4 = stages.stage4.alpha;
      if (a4 <= 0.001) {
        dom.stickerRockHand.style.display = 'none';
      } else {
        dom.stickerRockHand.style.display = 'block';
        dom.stickerRockHand.style.opacity = a4.toFixed(3);

        const paraX = mx * -24;
        const paraY = my * -16;
        const floatY = Math.cos(timeNow * 1.9) * 7;
        const floatRot = Math.sin(timeNow * 1.5) * 3;
        const hitWobble = Math.sin(timeNow * 16 + 1.2) * state.vfxImpulse * 12;
        const hitBounce = 1 + Math.cos(timeNow * 20) * state.vfxImpulse * 0.14;
        const scale = (0.45 + 0.55 * a4) * hitBounce;
        const totalRot = -14 + floatRot + hitWobble;

        dom.stickerRockHand.style.transform = `translate3d(${paraX.toFixed(1)}px, ${(paraY + floatY).toFixed(1)}px, 0) rotate(${totalRot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      }
    }

    // Brutalist Masked Alert Text Parallax & Shudder (ONLY active during combo alert bursts)
    if (dom.brutalistAlertBg && dom.brutalistAlertBg.classList.contains('alert-active')) {
      const bgX = mx * -14;
      const bgY = my * -8;
      const fgX = mx * -8;
      const fgY = my * -5;
      const shudderX = Math.sin(timeNow * 32) * state.vfxImpulse * 6;
      if (dom.alertLettersBg) {
        dom.alertLettersBg.style.transform = `translate3d(${(bgX + shudderX).toFixed(1)}px, calc(-50% + ${bgY.toFixed(1)}px), 0)`;
      }
      if (dom.alertLettersFg) {
        dom.alertLettersFg.style.transform = `translate3d(${(fgX + shudderX).toFixed(1)}px, calc(-50% + ${fgY.toFixed(1)}px), 0)`;
      }
    }

    if (dom.printCalibrationStrip) {
      const a4 = stages.stage4.alpha;
      if (a4 <= 0.001) {
        dom.printCalibrationStrip.style.display = 'none';
      } else {
        dom.printCalibrationStrip.style.display = 'flex';
        dom.printCalibrationStrip.style.opacity = a4.toFixed(3);
        const paraX = mx * -4;
        dom.printCalibrationStrip.style.transform = `translateX(calc(-50% + ${paraX.toFixed(1)}px)) scale(${(0.85 + 0.15 * a4).toFixed(3)})`;
      }
    }

    if (dom.alertBarcode) {
      const a4 = stages.stage4.alpha;
      if (a4 <= 0.001) {
        dom.alertBarcode.style.display = 'none';
      } else {
        dom.alertBarcode.style.display = 'block';
        dom.alertBarcode.style.opacity = (a4 * 0.88).toFixed(3);
        const paraX = mx * -6;
        dom.alertBarcode.style.transform = `translateX(${(110 + paraX).toFixed(1)}px) scale(${(0.85 + 0.15 * a4).toFixed(3)})`;
      }
    }

    // -------------------------------------------------------------
    // Dynamic Eye Spray Bar Across Glasses (Crits / Stage 5)
    // -------------------------------------------------------------
    if (dom.punkEyeSpray && !dom.punkEyeSpray.classList.contains('hidden')) {
      dom.punkEyeSpray.style.left = `${centerX}px`;
      dom.punkEyeSpray.style.top = `${centerY - headRadius * 0.08}px`;
      dom.punkEyeSpray.style.width = `${headRadius * 2.1}px`;
    }
  }

  // =========================================================================
  // 6. INTERACTIVE SPRING RECOIL & IDLE PHYSICS
  // =========================================================================
  function triggerPokeBounce() {
    const bounciness = state.springBounciness;
    state.scaleY = 0.74;
    state.scaleX = 1.18;
    state.scaleZ = 1.18;
    state.velScaleY = 0.08 * bounciness;
    state.velScaleX = -0.05 * bounciness;
    state.velScaleZ = -0.05 * bounciness;

    state.recoilPitch = -0.22;
    state.velRecoilPitch = 0.08 * bounciness;
    state.recoilRoll = (Math.random() - 0.5) * 0.25;
    state.velRecoilRoll = (Math.random() - 0.5) * 0.05;
  }

  function updateSpringPhysics(delta) {
    const k = 130.0;
    const d = 10.0;

    const forceY = -k * (state.scaleY - 1.0) - d * state.velScaleY;
    state.velScaleY += forceY * delta;
    state.scaleY += state.velScaleY * delta;

    const forceX = -k * (state.scaleX - 1.0) - d * state.velScaleX;
    state.velScaleX += forceX * delta;
    state.scaleX += state.velScaleX * delta;

    const forceZ = -k * (state.scaleZ - 1.0) - d * state.velScaleZ;
    state.velScaleZ += forceZ * delta;
    state.scaleZ += state.velScaleZ * delta;

    const forcePitch = -k * state.recoilPitch - d * state.velRecoilPitch;
    state.velRecoilPitch += forcePitch * delta;
    state.recoilPitch += state.velRecoilPitch * delta;

    const forceRoll = -k * state.recoilRoll - d * state.velRecoilRoll;
    state.velRecoilRoll += forceRoll * delta;
    state.recoilRoll += state.velRecoilRoll * delta;

    // Organic Idle Breathing & Bobbing (Lively effect)
    state.idleTime += delta;
    const idleBob = Math.sin(state.idleTime * 1.8) * 0.035;
    const idleBreathY = Math.sin(state.idleTime * 2.4) * 0.015;
    const idleBreathX = -idleBreathY * 0.5;

    // Audio Head Bobbing
    if (state.enableAudioReact && state.audioBass > 0.05) {
      const targetBob = state.audioBass * 0.18 * state.audioBounceStrength;
      state.velHeadBob += (targetBob - state.headBob) * 12.0 * delta;
    }
    state.velHeadBob += (-80.0 * state.headBob - 9.0 * state.velHeadBob) * delta;
    state.headBob += state.velHeadBob * delta;

    if (springGroup) {
      springGroup.scale.set(
        state.scaleX + idleBreathX,
        state.scaleY + idleBreathY,
        state.scaleZ + idleBreathX
      );
      springGroup.position.y = state.headBob + idleBob;
      springGroup.rotation.x = state.recoilPitch;
      springGroup.rotation.z = state.recoilRoll;
    }
  }

  // =========================================================================
  // 7. MOUSE & GAZE TRACKING (Pure Gaze, No Dragging)
  // =========================================================================
  function setupInputHandlers() {
    window.addEventListener('mousemove', (e) => {
      state.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      state.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    dom.webglCanvas.addEventListener('click', (e) => {
      registerHit(e.clientX, e.clientY);
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        registerHit(window.innerWidth * 0.5, window.innerHeight * 0.5);
      } else if (e.key === 'h' || e.key === 'H') {
        toggleSettingsDrawer();
      } else if (e.key === 't' || e.key === 'T') {
        cycleTheme();
      }
    });

    if (dom.btnSettings) dom.btnSettings.addEventListener('click', () => toggleSettingsDrawer());
    if (dom.btnCloseDrawer) dom.btnCloseDrawer.addEventListener('click', () => toggleSettingsDrawer(false));

    if (dom.cfgTheme) dom.cfgTheme.addEventListener('change', (e) => applyTheme(parseInt(e.target.value, 10)));
    if (dom.cfgVOffset) dom.cfgVOffset.addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      state.verticalOffset = val / 100;
      if (dom.lblVOffset) dom.lblVOffset.textContent = `${val > 0 ? '+' : ''}${val}%`;
    });
    if (dom.cfgTracking) dom.cfgTracking.addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      state.trackingSensitivity = val / 100;
      if (dom.lblTracking) dom.lblTracking.textContent = `${val}%`;
    });
    if (dom.cfgBounce) dom.cfgBounce.addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      state.springBounciness = val / 100;
      if (dom.lblBounce) dom.lblBounce.textContent = `${val}%`;
    });
    if (dom.cfgClock) dom.cfgClock.addEventListener('change', (e) => {
      state.showClock = e.target.checked;
      if (dom.clockWidget) dom.clockWidget.style.display = state.showClock ? 'flex' : 'none';
    });
    if (dom.cfgCombo) dom.cfgCombo.addEventListener('change', (e) => {
      state.showComboHud = e.target.checked;
      if (dom.comboHud) dom.comboHud.style.display = state.showComboHud ? 'flex' : 'none';
    });
    if (dom.cfgShake) dom.cfgShake.addEventListener('change', (e) => {
      state.enableScreenShake = e.target.checked;
    });
    if (dom.cfgClock24) dom.cfgClock24.addEventListener('change', (e) => {
      state.clock24h = e.target.checked;
      updateClock();
    });
    if (dom.cfgAudio) dom.cfgAudio.addEventListener('change', (e) => {
      state.enableAudioReact = e.target.checked;
    });
    if (dom.cfgVfxMode) dom.cfgVfxMode.addEventListener('change', (e) => {
      state.vfxMode = e.target.value;
      updateComboVfxTargets();
    });

    window.addEventListener('resize', onWindowResize);
  }

  function onWindowResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;

    if (camera && renderer) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    initBackground();
  }

  function toggleSettingsDrawer(force = null) {
    if (!dom.settingsDrawer) return;
    if (force !== null) {
      dom.settingsDrawer.classList.toggle('hidden', !force);
    } else {
      dom.settingsDrawer.classList.toggle('hidden');
    }
  }

  function cycleTheme() {
    const next = (state.themeIndex + 1) % THEMES.length;
    applyTheme(next);
    if (dom.cfgTheme) dom.cfgTheme.value = next;
  }

  function applyTheme(index) {
    state.themeIndex = Math.max(0, Math.min(THEMES.length - 1, index));
    const theme = THEMES[state.themeIndex];
    document.documentElement.style.setProperty('--bg-color', theme.bg);
    document.documentElement.style.setProperty('--accent-color', theme.text);
    document.documentElement.style.setProperty('--tier-accent', theme.accent);
    document.documentElement.style.setProperty('--crease-opacity', (theme.creaseOpacity !== undefined ? theme.creaseOpacity : 0.72).toString());
  }

  // =========================================================================
  // 8. ARCADE FIGHT CLOCK
  // =========================================================================
  function updateClock() {
    if (!dom.clockTime) return;
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    if (!state.clock24h) {
      const period = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12;
      dom.clockTime.textContent = `${String(hours).padStart(2, '0')}:${minutes}:${seconds} ${period}`;
    } else {
      dom.clockTime.textContent = `${String(hours).padStart(2, '0')}:${minutes}:${seconds}`;
    }

    if (dom.clockDate) {
      const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
      const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
      dom.clockDate.textContent = `${days[now.getDay()]} // ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
    }
  }

  // =========================================================================
  // 9. LIVELY WALLPAPER IPC PROTOCOL
  // =========================================================================
  window.livelyPropertyListener = function (name, val) {
    switch (name) {
      case 'themeKey':
        applyTheme(parseInt(val, 10));
        if (dom.cfgTheme) dom.cfgTheme.value = val;
        break;
      case 'verticalOffset':
        state.verticalOffset = parseFloat(val) / 100;
        if (dom.cfgVOffset) dom.cfgVOffset.value = val;
        if (dom.lblVOffset) dom.lblVOffset.textContent = `${val > 0 ? '+' : ''}${val}%`;
        break;
      case 'trackingSensitivity':
        state.trackingSensitivity = parseFloat(val) / 100;
        if (dom.cfgTracking) dom.cfgTracking.value = val;
        if (dom.lblTracking) dom.lblTracking.textContent = `${val}%`;
        break;
      case 'springBounciness':
        state.springBounciness = parseFloat(val) / 100;
        if (dom.cfgBounce) dom.cfgBounce.value = val;
        if (dom.lblBounce) dom.lblBounce.textContent = `${val}%`;
        break;
      case 'showClock':
        state.showClock = !!val;
        if (dom.cfgClock) dom.cfgClock.checked = !!val;
        if (dom.clockWidget) dom.clockWidget.style.display = state.showClock ? 'flex' : 'none';
        break;
      case 'showComboHud':
        state.showComboHud = !!val;
        if (dom.cfgCombo) dom.cfgCombo.checked = !!val;
        if (dom.comboHud) dom.comboHud.style.display = state.showComboHud ? 'flex' : 'none';
        break;
      case 'clock24h':
        state.clock24h = !!val;
        if (dom.cfgClock24) dom.cfgClock24.checked = !!val;
        updateClock();
        break;
      case 'enableAudioReact':
        state.enableAudioReact = !!val;
        if (dom.cfgAudio) dom.cfgAudio.checked = !!val;
        break;
      case 'audioBounceStrength':
        state.audioBounceStrength = parseFloat(val) / 100;
        break;
      case 'vfxProgressionMode':
        state.vfxMode = parseInt(val, 10) === 1 ? 'always' : 'progressive';
        if (dom.cfgVfxMode) dom.cfgVfxMode.value = state.vfxMode;
        updateComboVfxTargets();
        break;
    }
  };

  window.livelyWallpaperPlaybackChanged = function (playbackState) {
    state.isPaused = (playbackState === 0);
  };

  window.livelyAudioListener = function (audioArray) {
    if (!audioArray || audioArray.length === 0) return;
    state.hasLiveAudio = true;
    let bassSum = 0;
    for (let i = 0; i < 8; i++) {
      bassSum += audioArray[i] || 0;
    }
    state.audioBass = bassSum / 8;
  };

  // =========================================================================
  // 10. MAIN ANIMATION LOOP (Crash-Protected)
  // =========================================================================
  function animate() {
    requestAnimationFrame(animate);

    if (state.isPaused) return;

    try {
      const now = performance.now();
      const delta = Math.min(0.1, (now - state.lastFrameTime) / 1000);
      state.lastFrameTime = now;

      // 1. Mouse Gaze Tracking with Slerp/Damping (Pure Gaze, No Dragging)
      const maxPitch = 0.38 * state.trackingSensitivity;
      const maxYaw = 0.65 * state.trackingSensitivity;

      state.targetRotX = -state.mouseY * maxPitch;
      state.targetRotY = state.mouseX * maxYaw;

      const lerpSpeed = 7.5;
      state.currentRotX += (state.targetRotX - state.currentRotX) * lerpSpeed * delta;
      state.currentRotY += (state.targetRotY - state.currentRotY) * lerpSpeed * delta;

      if (gazeGroup) {
        gazeGroup.rotation.x = state.currentRotX;
        gazeGroup.rotation.y = state.currentRotY;
      }

      if (rootGroup) {
        rootGroup.position.y = state.verticalOffset;
      }

      // 2. Spring Physics (Squash, Recoil, Idle Breathing & Audio Bob)
      updateSpringPhysics(delta);

      // 3. Dynamic Background Canvas VFX (Speed lines, Halftone, Shockwaves, Embers)
      renderDynamicBackground(now, delta);

      // 3b. Dynamic Street/Punk VFX Layer Transforms & Parallax (Progressive unlock)
      updateDynamicVFX(now * 0.001, delta);

      // 4. Render 3D Scene
      if (renderer && scene && camera) {
        renderer.render(scene, camera);
      }

      // 5. Update Combo Decay & Screen Shake
      updateComboTimer(delta);
      updateScreenShake(delta);

      // 6. Update Fight Clock
      updateClock();

      // 6. Update Fight Clicker Shockwaves & Particles
      // (Managed in renderDynamicBackground)
    } catch (err) {
      console.error('Frame render loop error:', err);
    }
  }

  // =========================================================================
  // 11. INITIALIZATION
  // =========================================================================
  window.addEventListener('DOMContentLoaded', () => {
    initBackground();
    initThree();
    setupInputHandlers();
    updateClock();
    updateScoreRankBadge();
    applyTheme(0);

    // Initialize progressive VFX targets & Noah Project typography
    updateAlertLettersWord('REAL');
    updateComboVfxTargets();

    if (dom.totalHitsCount) {
      dom.totalHitsCount.textContent = state.totalHits.toLocaleString();
    }
    if (dom.totalIqCount) {
      dom.totalIqCount.textContent = state.totalIQ.toLocaleString();
    }

    requestAnimationFrame(animate);
  });

})();
