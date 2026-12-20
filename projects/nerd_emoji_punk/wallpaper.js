/**
 * Nerd Emoji 3D • Paper Punk Edition
 * Authentic Streetwear Risograph Zine Live Wallpaper
 * Zero Violence • Smooth Gaze Tracking • Natural Floating Idle • Lively Wallpaper Ready
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. STATE & CONFIGURATION
  // =========================================================================
  const THEMES = [
    { name: 'PUNK HOT PINK', accent: '#ff007f', bg: '#08090d', secondary: '#ffffff' },
    { name: 'CYBERPUNK CYAN', accent: '#00f0ff', bg: '#080c10', secondary: '#ffea00' },
    { name: 'SOLAR YELLOW', accent: '#ffea00', bg: '#0c0a06', secondary: '#ff007f' },
    { name: 'MONOCHROME INK', accent: '#f4f1ea', bg: '#050505', secondary: '#a1a1aa' }
  ];

  const AUDIO_MODES = [
    {
      name: 'DIRECT',
      label: 'MODE: DIRECT',
      gain: 1.25,
      maxSpike: 82,
      glow: '#ff007f',
      lineGrad: ['#ff007f', '#ff3399', '#ffffff', '#ff3399', '#ff007f'],
      fillGrad: ['#ff007f', '#ff007f', '#ff007f']
    },
    {
      name: 'OVERDRIVE',
      label: 'MODE: OVERDRIVE',
      gain: 1.80,
      maxSpike: 95,
      glow: '#00f3ff',
      lineGrad: ['#00f3ff', '#39ff14', '#ffffff', '#39ff14', '#00f3ff'],
      fillGrad: ['#00f3ff', '#39ff14', '#00f3ff']
    },
    {
      name: 'ACID LASER',
      label: 'MODE: ACID LASER',
      gain: 1.45,
      maxSpike: 88,
      glow: '#ffe600',
      lineGrad: ['#ffe600', '#ff3b00', '#ffffff', '#ff3b00', '#ffe600'],
      fillGrad: ['#ffe600', '#ff3b00', '#ffe600']
    },
    {
      name: 'MONO ZINE',
      label: 'MODE: MONO ZINE',
      gain: 1.35,
      maxSpike: 85,
      glow: '#ffffff',
      lineGrad: ['#ffffff', '#a1a1aa', '#ffffff', '#a1a1aa', '#ffffff'],
      fillGrad: ['#ffffff', '#a1a1aa', '#ffffff']
    }
  ];

  const state = {
    themeIndex: 0,
    verticalOffset: -0.30,
    emojiScale: 0.78, // Default character scale (78%)
    gazeSensitivity: 1.0,
    is24Hour: true,
    showCreases: true,
    showStickers: true,
    enableAudio: true,

    // Mouse & Parallax (Fast & Highly Reactive)
    mouseX: 0,
    mouseY: 0,
    targetMouseX: 0,
    targetMouseY: 0,
    lastPointerX: 0,
    lastPointerY: 0,
    lastPointerTime: 0,
    pointerVelocityX: 0,

    // 3D Model Gaze Tracking (Fast, Snappy & Wide-Range)
    currentRotX: 0,
    currentRotY: 0,
    currentRotZ: 0,
    targetRotX: 0,
    targetRotY: 0,
    targetRotZ: 0,

    // Harmonic Spring-Mass Physics (Click Poke, Squash & Stretch)
    springScaleX: 1.0,
    springScaleY: 1.0,
    velScaleX: 0,
    velScaleY: 0,

    springRecoilX: 0,
    springRecoilY: 0,
    springRecoilZ: 0,
    velRecoilX: 0,
    velRecoilY: 0,
    velRecoilZ: 0,

    springPosZ: 0,
    springPosY: 0,
    velPosZ: 0,
    velPosY: 0,

    // Glasses & Nerd Head Micro-Jiggle
    glassesJiggle: 0,

    // Interactive Click Particles, Shockwaves & Hover
    clickConfetti: [],
    clickShockwaves: [],
    isHoveringEmoji: false,

    // Subtle gentle paper breath / reaction impulse
    nudgeImpulse: 0,

    // Audio Visualizer Line Spectrum (48 points, fast & reactive)
    audioSensitivity: 1.0,
    audioDynamicPeak: 0.04,
    audioMode: 0,
    audioRipple: {
      active: false,
      center: 24,
      radius: 0,
      strength: 0
    },
    spectrumPoints: 48,
    currentSpectrum: new Float32Array(48),
    targetSpectrum: new Float32Array(48),
    lastAudioTimestamp: 0,
    audioBass: 0,
    isAudioPlaying: false
  };

  // =========================================================================
  // 2. DOM REFERENCES
  // =========================================================================
  const dom = {
    body: document.body,
    screenWrapper: document.getElementById('screen-wrapper'),
    bgCanvas: document.getElementById('bg-canvas'),
    webglCanvas: document.getElementById('webgl-canvas'),
    paperTextureOverlay: document.getElementById('paper-texture-overlay'),
    paperFoldOverlay: document.getElementById('paper-fold-overlay'),
    punkRippedPaper: document.getElementById('punk-ripped-paper'),
    streetStickersLayer: document.getElementById('street-stickers-layer'),
    clockWidget: document.getElementById('clock-widget'),
    clockTime: document.getElementById('clock-time'),
    clockDate: document.getElementById('clock-date'),
    audioWidget: document.getElementById('audio-widget'),
    spectrumLine: document.getElementById('spectrum-line'),
    spectrumGlow: document.getElementById('spectrum-glow'),
    spectrumFill: document.getElementById('spectrum-fill'),
    audioStatusTag: document.getElementById('audio-status-tag'),
    audioModeLabel: document.getElementById('audio-mode-label'),
    fillStops: [
      document.getElementById('fill-stop-0'),
      document.getElementById('fill-stop-1'),
      document.getElementById('fill-stop-2')
    ],
    lineStops: [
      document.getElementById('line-stop-0'),
      document.getElementById('line-stop-1'),
      document.getElementById('line-stop-2'),
      document.getElementById('line-stop-3'),
      document.getElementById('line-stop-4')
    ],
    stickerPlanet: document.getElementById('sticker-planet'),
    topBarcode: document.getElementById('top-barcode'),
    btnSettings: document.getElementById('btn-settings'),
    settingsDrawer: document.getElementById('settings-drawer'),
    btnCloseDrawer: document.getElementById('btn-close-drawer'),
    cfgTheme: document.getElementById('cfg-theme'),
    cfgSize: document.getElementById('cfg-size'),
    lblSize: document.getElementById('lbl-size'),
    cfgVOffset: document.getElementById('cfg-voffset'),
    lblVOffset: document.getElementById('lbl-voffset'),
    cfgTracking: document.getElementById('cfg-tracking'),
    lblTracking: document.getElementById('lbl-tracking'),
    cfgClock24: document.getElementById('cfg-clock24'),
    cfgCreases: document.getElementById('cfg-creases'),
    cfgStickers: document.getElementById('cfg-stickers'),
    cfgAudio: document.getElementById('cfg-audio'),
    cfgAudioSens: document.getElementById('cfg-audio-sens'),
    lblAudioSens: document.getElementById('lbl-audio-sens'),
    cfgAudioMode: document.getElementById('cfg-audio-mode')
  };

  let bgCtx = null;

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
  let eyeLeft = null;
  let eyeRight = null;

  function initThree() {
    const w = window.innerWidth;
    const h = window.innerHeight;

    renderer = new THREE.WebGLRenderer({
      canvas: dom.webglCanvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
      precision: 'mediump'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    camera.position.set(0, 0, 3.65);
    scene.add(camera);

    // Warm high-contrast three-point studio lighting
    const ambient = new THREE.AmbientLight(0xfff0ea, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(3.5, 4.0, 4.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xa5c4f2, 1.25);
    fillLight.position.set(-3.5, -1.0, 2.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xff007f, 2.8);
    rimLight.position.set(0.0, 3.5, -3.0);
    scene.add(rimLight);

    // Hierarchical transformation groups
    rootGroup = new THREE.Group();
    rootGroup.position.y = state.verticalOffset;
    rootGroup.scale.setScalar(state.emojiScale);
    scene.add(rootGroup);

    springGroup = new THREE.Group();
    rootGroup.add(springGroup);

    gazeGroup = new THREE.Group();
    springGroup.add(gazeGroup);

    modelMeshGroup = new THREE.Group();
    gazeGroup.add(modelMeshGroup);

    loadModel();
  }

  function loadModel() {
    const dracoLoader = new THREE.DRACOLoader();
    dracoLoader.setDecoderPath('libs/draco/');

    const gltfLoader = new THREE.GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    const modelPath = 'model/nerd_emoji_3d_opt.glb';

    gltfLoader.load(
      modelPath,
      function (gltf) {
        loadedModel = gltf.scene;

        // Auto-scale and center the bounding box
        const box = new THREE.Box3().setFromObject(loadedModel);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());

        const maxDim = Math.max(size.x, size.y, size.z);
        const scaleFactor = 1.95 / maxDim;
        loadedModel.scale.setScalar(scaleFactor);

        // Center model geometry at local (0, 0, 0)
        loadedModel.position.x = -center.x * scaleFactor;
        loadedModel.position.y = -center.y * scaleFactor;
        loadedModel.position.z = -center.z * scaleFactor;

        // Tune materials for vibrant punk gloss
        loadedModel.traverse(child => {
          if (child.isMesh && child.material) {
            child.material.roughness = Math.max(0.22, (child.material.roughness || 0.5) * 0.7);
            child.material.metalness = Math.min(0.25, (child.material.metalness || 0.1));
            child.castShadow = false;
            child.receiveShadow = false;

            const name = (child.name || '').toLowerCase();
            if (name.includes('eye') || name.includes('pupil')) {
              if (name.includes('l') || name.includes('left')) eyeLeft = child;
              if (name.includes('r') || name.includes('right')) eyeRight = child;
            }
          }
        });

        modelMeshGroup.add(loadedModel);
      },
      undefined,
      function (err) {
        createFallbackMesh();
      }
    );
  }

  function createFallbackMesh() {
    const geo = new THREE.SphereGeometry(1.0, 32, 32);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffcc00,
      roughness: 0.25,
      metalness: 0.1
    });
    const mesh = new THREE.Mesh(geo, mat);
    modelMeshGroup.add(mesh);
  }

  // =========================================================================
  // 4. PRECISE MATHEMATICAL SCREEN PROJECTION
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

  // =========================================================================
  // 5. PROCEDURAL 2D BACKGROUND CANVAS (Halftones, Paper Fibers & Particles)
  // =========================================================================
  let floatingParticles = [];
  let paperFibers = [];

  function initBackground() {
    dom.bgCanvas.width = window.innerWidth;
    dom.bgCanvas.height = window.innerHeight;
    bgCtx = dom.bgCanvas.getContext('2d');

    // Rich floating particles (paper flecks, glowing embers, diamond dust)
    floatingParticles = [];
    const particleCount = 48;
    for (let i = 0; i < particleCount; i++) {
      floatingParticles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: 1.2 + Math.random() * 3.8,
        speedX: (Math.random() - 0.5) * 16,
        speedY: -12 - Math.random() * 28,
        baseAlpha: 0.15 + Math.random() * 0.55,
        pulseSpeed: 1.5 + Math.random() * 2.5,
        type: i % 4 === 0 ? 'diamond' : (i % 3 === 0 ? 'fiber' : 'dot')
      });
    }

    // Static procedural paper fibers on the sheet
    paperFibers = [];
    for (let i = 0; i < 140; i++) {
      paperFibers.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        length: 12 + Math.random() * 32,
        angle: Math.random() * Math.PI,
        alpha: 0.12 + Math.random() * 0.26,
        isAccent: i % 7 === 0
      });
    }
  }

  function renderDynamicBackground(timeNow, delta) {
    if (!bgCtx) return;
    const w = dom.bgCanvas.width;
    const h = dom.bgCanvas.height;
    const theme = THEMES[state.themeIndex];

    const coords = getEmojiScreenCoords();
    const centerX = isFinite(coords.x) ? coords.x : w * 0.5;
    const centerY = isFinite(coords.y) ? coords.y : h * 0.58;
    const headRadius = isFinite(coords.radius) && coords.radius > 20 ? coords.radius : 175;
    const shadowY = isFinite(coords.bottomY) ? coords.bottomY : h * 0.72;

    // 1. Tactile charcoal cardstock base gradient
    const bgGrad = bgCtx.createRadialGradient(centerX, centerY, headRadius * 0.4, w * 0.5, h * 0.5, Math.max(w, h) * 0.85);
    bgGrad.addColorStop(0, '#1c1a26');
    bgGrad.addColorStop(0.65, '#121118');
    bgGrad.addColorStop(1, '#07060b');
    bgCtx.fillStyle = bgGrad;
    bgCtx.fillRect(0, 0, w, h);

    // 2. Comic Halftone dot grid (subtle risograph screen)
    drawHalftoneGrid(w, h, 0.07, theme.accent);

    // 3. Tactile paper fibers on the sheet
    drawPaperFibers();

    // 4. Subtle ambient center glow radiating behind the ripped paper
    const glowRadius = headRadius * (1.75 + state.audioBass * 0.35);
    const auraGrad = bgCtx.createRadialGradient(centerX, centerY, 0, centerX, centerY, glowRadius);
    const auraAlpha = 0.24 + state.audioBass * 0.25;
    auraGrad.addColorStop(0, hexToRgba(theme.accent, auraAlpha));
    auraGrad.addColorStop(0.45, hexToRgba(theme.accent, auraAlpha * 0.40));
    auraGrad.addColorStop(0.80, hexToRgba(theme.accent, auraAlpha * 0.08));
    auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    bgCtx.save();
    bgCtx.fillStyle = auraGrad;
    bgCtx.beginPath();
    bgCtx.arc(centerX, centerY, glowRadius, 0, Math.PI * 2);
    bgCtx.fill();
    bgCtx.restore();

    // 5. Floating particles (paper flecks, glowing dust & diamond specks)
    drawFloatingParticles(timeNow, delta, w, h, theme.accent);

    // 6. Interactive Click Confetti, Stars & Shockwave Ripples
    drawClickEffects(delta);

    // 7. Pedestal shadow ellipse anchored directly below emoji base
    const shadowGrad = bgCtx.createRadialGradient(centerX, shadowY, 0, centerX, shadowY, headRadius * 1.35);
    shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.75)');
    shadowGrad.addColorStop(0.6, 'rgba(0, 0, 0, 0.25)');
    shadowGrad.addColorStop(1, 'transparent');

    bgCtx.save();
    bgCtx.scale(1, 0.28);
    bgCtx.fillStyle = shadowGrad;
    bgCtx.beginPath();
    bgCtx.arc(centerX, shadowY / 0.28, headRadius * 1.35, 0, Math.PI * 2);
    bgCtx.fill();
    bgCtx.restore();
  }

  function drawHalftoneGrid(w, h, alpha, accentHex) {
    const spacing = 36;
    bgCtx.fillStyle = hexToRgba(accentHex, alpha);
    for (let x = 18; x < w; x += spacing) {
      for (let y = 18; y < h; y += spacing) {
        bgCtx.beginPath();
        bgCtx.arc(x, y, 1.8, 0, Math.PI * 2);
        bgCtx.fill();
      }
    }
  }

  function drawPaperFibers() {
    bgCtx.save();
    for (let i = 0; i < paperFibers.length; i++) {
      const f = paperFibers[i];
      bgCtx.strokeStyle = f.isAccent ? `rgba(255, 0, 127, ${f.alpha.toFixed(2)})` : `rgba(244, 241, 234, ${f.alpha.toFixed(2)})`;
      bgCtx.lineWidth = f.isAccent ? 1.0 : 0.85;
      bgCtx.beginPath();
      bgCtx.moveTo(f.x, f.y);
      bgCtx.lineTo(f.x + Math.cos(f.angle) * f.length, f.y + Math.sin(f.angle) * f.length);
      bgCtx.stroke();
    }
    bgCtx.restore();
  }

  function drawFloatingParticles(timeNow, delta, w, h, accentHex) {
    for (let i = 0; i < floatingParticles.length; i++) {
      const p = floatingParticles[i];
      p.x += p.speedX * delta;
      p.y += p.speedY * delta;

      // Wrap around screen edges
      if (p.y < -15) { p.y = h + 15; p.x = Math.random() * w; }
      if (p.x < -15) p.x = w + 15;
      if (p.x > w + 15) p.x = -15;

      const alphaPulse = p.baseAlpha * (0.65 + 0.35 * Math.sin(timeNow * p.pulseSpeed + i));
      bgCtx.fillStyle = (i % 2 === 0) ? hexToRgba(accentHex, alphaPulse) : `rgba(244, 241, 234, ${alphaPulse})`;

      if (p.type === 'diamond') {
        // Draw diamond shape
        bgCtx.save();
        bgCtx.translate(p.x, p.y);
        bgCtx.rotate(timeNow * 0.4 + i);
        bgCtx.beginPath();
        bgCtx.moveTo(0, -p.size);
        bgCtx.lineTo(p.size * 0.75, 0);
        bgCtx.lineTo(0, p.size);
        bgCtx.lineTo(-p.size * 0.75, 0);
        bgCtx.closePath();
        bgCtx.fill();
        bgCtx.restore();
      } else {
        // Soft glowing particle dot
        bgCtx.beginPath();
        bgCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        bgCtx.fill();
      }
    }
  }

  function drawClickEffects(delta) {
    if (!bgCtx) return;

    // 1. Expanding dashed risograph shockwave ripples
    for (let i = state.clickShockwaves.length - 1; i >= 0; i--) {
      const sw = state.clickShockwaves[i];
      sw.radius += (sw.maxRadius - sw.radius) * Math.min(1.0, delta * 8.5);
      sw.alpha *= Math.exp(-delta * 4.2);
      if (sw.alpha < 0.015) {
        state.clickShockwaves.splice(i, 1);
        continue;
      }
      bgCtx.save();
      bgCtx.strokeStyle = hexToRgba(sw.color, sw.alpha);
      bgCtx.lineWidth = Math.max(1.5, 4.0 * sw.alpha);
      bgCtx.setLineDash([10, 6]);
      bgCtx.beginPath();
      bgCtx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
      bgCtx.stroke();
      bgCtx.restore();
    }

    // 2. Bursting punk paper confetti, halftone stars & diamond specks
    for (let i = state.clickConfetti.length - 1; i >= 0; i--) {
      const p = state.clickConfetti[i];
      p.x += p.vx * delta;
      p.y += p.vy * delta;
      p.vy += p.gravity * delta;
      p.vx *= Math.exp(-delta * 1.6);
      p.rot += p.vrot * delta;
      p.life -= p.decay * delta;

      if (p.life <= 0) {
        state.clickConfetti.splice(i, 1);
        continue;
      }

      bgCtx.save();
      bgCtx.translate(p.x, p.y);
      bgCtx.rotate(p.rot);
      bgCtx.fillStyle = hexToRgba(p.color, Math.max(0, Math.min(1.0, p.life)));

      if (p.shape === 'star') {
        const s = p.size;
        bgCtx.beginPath();
        bgCtx.moveTo(0, -s);
        bgCtx.quadraticCurveTo(0, 0, s, 0);
        bgCtx.quadraticCurveTo(0, 0, 0, s);
        bgCtx.quadraticCurveTo(0, 0, -s, 0);
        bgCtx.quadraticCurveTo(0, 0, 0, -s);
        bgCtx.closePath();
        bgCtx.fill();
      } else if (p.shape === 'diamond') {
        const s = p.size;
        bgCtx.beginPath();
        bgCtx.moveTo(0, -s);
        bgCtx.lineTo(s * 0.7, 0);
        bgCtx.lineTo(0, s);
        bgCtx.lineTo(-s * 0.7, 0);
        bgCtx.closePath();
        bgCtx.fill();
      } else if (p.shape === 'shard') {
        bgCtx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.6);
      } else {
        bgCtx.beginPath();
        bgCtx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
        bgCtx.fill();
      }
      bgCtx.restore();
    }
  }

  // =========================================================================
  // 6. CENTERING & DYNAMIC PARALLAX ENGINE
  // =========================================================================
  function updateCollageAndStickers(timeNow, delta) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const coords = getEmojiScreenCoords();
    const centerX = isFinite(coords.x) ? coords.x : w * 0.5;
    const centerY = isFinite(coords.y) ? coords.y : h * 0.58;
    const headRadius = isFinite(coords.radius) && coords.radius > 20 ? coords.radius : 175;

    // Subtle normalized mouse coordinates (-1 to 1)
    const mx = state.mouseX || 0;
    const my = state.mouseY || 0;

    // Smooth relaxation of gentle breath reaction
    state.nudgeImpulse *= Math.exp(-delta * 5.0);
    if (state.nudgeImpulse < 0.001) state.nudgeImpulse = 0;

    // -----------------------------------------------------------------------
    // Hot Pink Ripped Paper Slab - Centered Directly Behind Emoji
    // -----------------------------------------------------------------------
    if (dom.punkRippedPaper) {
      dom.punkRippedPaper.style.left = `${centerX}px`;
      dom.punkRippedPaper.style.top = `${centerY}px`;
      const slabSize = headRadius * 3.25;
      dom.punkRippedPaper.style.width = `${slabSize}px`;
      dom.punkRippedPaper.style.height = `${slabSize}px`;

      // Breeze flutter + roll rotation matching head tilt & recoil
      const flutter = Math.sin(timeNow * 1.8) * 1.0;
      const rot = -3.5 + (state.currentRotZ * 180 / Math.PI) * 0.55 + flutter + (state.springRecoilZ * 180 / Math.PI) * 0.45;
      const sX = state.springScaleX * (1 + state.nudgeImpulse * 0.04);
      const sY = state.springScaleY * (1 - state.nudgeImpulse * 0.04);
      dom.punkRippedPaper.style.transform = `translate(-50%, -50%) rotate(${rot.toFixed(1)}deg) scale(${sX.toFixed(3)}, ${sY.toFixed(3)})`;
    }

    // -----------------------------------------------------------------------
    // Street Art Decals & Stickers Parallax (Subtle, Grounded)
    // -----------------------------------------------------------------------
    if (state.showStickers) {
      if (dom.stickerPlanet) {
        // Smooth orbital breathing for Saturn
        const orbitX = mx * -8 + Math.cos(timeNow * 0.8) * 4;
        const orbitY = my * -6 + Math.sin(timeNow * 0.8) * 4;
        dom.stickerPlanet.style.transform = `translate(${orbitX.toFixed(1)}px, ${orbitY.toFixed(1)}px) rotate(-14deg)`;
      }

      if (dom.topBarcode) {
        const paraX = mx * -5;
        dom.topBarcode.style.transform = `translateX(${110 + paraX}px)`;
      }
    }
  }

  // =========================================================================
  // 7. COMPLEX SHARP TORN PAPER DESK CLOCK WIDGET
  // =========================================================================
  const DAYS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
  const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    if (!state.is24Hour) {
      hours = hours % 12 || 12;
    }
    const strHours = String(hours).padStart(2, '0');

    if (dom.clockTime) {
      dom.clockTime.textContent = `${strHours}:${minutes}:${seconds}`;
    }

    if (dom.clockDate) {
      const dayName = DAYS[now.getDay()];
      const dayNum = String(now.getDate()).padStart(2, '0');
      const monthName = MONTHS[now.getMonth()];
      const year = now.getFullYear();
      dom.clockDate.textContent = `${dayName} // ${dayNum} ${monthName} ${year}`;
    }
  }

  function applyAudioMode(idx) {
    if (idx < 0 || idx >= AUDIO_MODES.length) return;
    state.audioMode = idx;
    const mode = AUDIO_MODES[idx];

    if (dom.audioModeLabel) {
      dom.audioModeLabel.textContent = mode.label;
      dom.audioModeLabel.style.color = '#ffffff';
      dom.audioModeLabel.style.textShadow = `0 0 10px ${mode.glow}`;
      setTimeout(() => {
        if (dom.audioModeLabel) {
          dom.audioModeLabel.style.color = '';
          dom.audioModeLabel.style.textShadow = '';
        }
      }, 700);
    }

    if (dom.cfgAudioMode) {
      dom.cfgAudioMode.value = String(idx);
    }

    if (dom.spectrumGlow) {
      dom.spectrumGlow.setAttribute('stroke', mode.glow);
    }

    if (dom.lineStops && dom.lineStops.length === 5) {
      for (let i = 0; i < 5; i++) {
        if (dom.lineStops[i]) dom.lineStops[i].setAttribute('stop-color', mode.lineGrad[i]);
      }
    }

    if (dom.fillStops && dom.fillStops.length === 3) {
      for (let i = 0; i < 3; i++) {
        if (dom.fillStops[i]) dom.fillStops[i].setAttribute('stop-color', mode.fillGrad[i]);
      }
    }
  }

  function handleAudioWidgetClick(e) {
    if (!dom.audioWidget) return;
    if (e.stopPropagation) e.stopPropagation();

    const rect = dom.audioWidget.getBoundingClientRect();
    const clickX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const bandIndex = Math.min(47, Math.max(0, Math.floor(clickX * 48)));

    // Inject energetic sonic shockwave impulse from click position
    state.audioRipple.active = true;
    state.audioRipple.center = bandIndex;
    state.audioRipple.radius = 0;
    state.audioRipple.strength = 1.0;

    // Cycle audio mode
    state.audioMode = (state.audioMode + 1) % AUDIO_MODES.length;
    applyAudioMode(state.audioMode);

    // CSS tactile bounce
    dom.audioWidget.classList.remove('widget-clicked');
    void dom.audioWidget.offsetWidth;
    dom.audioWidget.classList.add('widget-clicked');

    // Sympathetic character spring reaction
    state.nudgeImpulse = 0.5;
    state.velScaleY -= 1.4;
    state.velScaleX += 0.9;
    state.velRecoilZ += 0.8;
  }

  // =========================================================================
  // 8. AUDIO VISUALIZER WIDGET (Ultra-Reactive Line Spectrum Masked Inside Widget)
  // =========================================================================
  function updateAudioVisualizer(timeNow, delta) {
    if (!state.enableAudio) {
      if (dom.audioStatusTag) {
        dom.audioStatusTag.innerHTML = '<span class="status-dot dot-idle"></span>MUTED';
      }
      return;
    }

    const now = performance.now();
    // Keep live mode active for 800ms after last audio packet before smoothly settling into standby
    if (state.isAudioPlaying && (now - state.lastAudioTimestamp > 800)) {
      state.isAudioPlaying = false;
    }

    const currentMode = AUDIO_MODES[state.audioMode] || AUDIO_MODES[0];
    const numBands = state.spectrumPoints; // 48
    const startX = 15;
    const endX = 385;
    const stepX = (endX - startX) / (numBands - 1);
    const baseY = 118;
    const maxSpike = currentMode.maxSpike; // 82px - 95px
    const modeGain = currentMode.gain;

    // Propagate sonic ripple shockwave across the bands
    if (state.audioRipple.active) {
      state.audioRipple.radius += delta * 65; // fast wave propagation across bands
      state.audioRipple.strength -= delta * 2.2;
      if (state.audioRipple.strength <= 0) {
        state.audioRipple.active = false;
      }
    }

    let pathData = '';
    let areaData = `M ${startX} ${baseY}`;

    for (let i = 0; i < numBands; i++) {
      const x = startX + i * stepX;
      let targetH = 0;

      if (state.isAudioPlaying) {
        // High-range active audio: instantaneous attack (delta * 65) for crisp transients, snappy decay (delta * 22)
        targetH = Math.min(maxSpike, state.targetSpectrum[i] * maxSpike * modeGain);
        if (targetH > state.currentSpectrum[i]) {
          state.currentSpectrum[i] += (targetH - state.currentSpectrum[i]) * Math.min(1.0, delta * 65);
        } else {
          state.currentSpectrum[i] += (targetH - state.currentSpectrum[i]) * Math.min(1.0, delta * 22);
        }
      } else {
        // Idle standby oscilloscope wave
        const wave1 = Math.sin(timeNow * 3.2 + i * 0.22) * 6.5;
        const wave2 = Math.cos(timeNow * 5.0 + i * 0.44) * 4.0;
        const wave3 = Math.sin(timeNow * 1.6 + i * 0.08) * 4.0;
        const idleH = Math.max(2, 7 + wave1 + wave2 + wave3);
        state.currentSpectrum[i] += (idleH - state.currentSpectrum[i]) * Math.min(1.0, delta * 6.0);
      }

      // Add sonic ripple shockwave on top of current band
      if (state.audioRipple.active) {
        const dist = Math.abs(i - state.audioRipple.center);
        const waveDist = Math.abs(dist - state.audioRipple.radius);
        if (waveDist < 4.5) {
          const rippleAmp = Math.cos((waveDist / 4.5) * Math.PI * 0.5) * state.audioRipple.strength * 45;
          targetH += rippleAmp;
          state.currentSpectrum[i] = Math.min(maxSpike + 5, Math.max(state.currentSpectrum[i], state.currentSpectrum[i] + rippleAmp));
        }
      }

      const y = Math.max(16, baseY - state.currentSpectrum[i]);

      if (i === 0) {
        pathData += `M ${x.toFixed(1)} ${y.toFixed(1)}`;
        areaData += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
      } else {
        pathData += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
        areaData += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
      }
    }

    // Close area along the baseline
    areaData += ` L ${endX} ${baseY} Z`;

    if (dom.spectrumLine) dom.spectrumLine.setAttribute('d', pathData);
    if (dom.spectrumGlow) dom.spectrumGlow.setAttribute('d', pathData);
    if (dom.spectrumFill) dom.spectrumFill.setAttribute('d', areaData);

    if (dom.audioStatusTag) {
      dom.audioStatusTag.innerHTML = state.isAudioPlaying
        ? '<span class="status-dot dot-active"></span>LIVE'
        : '<span class="status-dot dot-idle"></span>STANDBY';
    }
  }

  // =========================================================================
  // 9. INTERACTIVE INPUT (Fast, Snappy Gaze Tracking & Spring Click Reactions)
  // =========================================================================
  function handlePointerMove(e) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const x = e.clientX !== undefined ? e.clientX : (e.touches && e.touches[0] ? e.touches[0].clientX : w * 0.5);
    const y = e.clientY !== undefined ? e.clientY : (e.touches && e.touches[0] ? e.touches[0].clientY : h * 0.5);

    const now = performance.now();
    const dt = Math.max(0.001, (now - (state.lastPointerTime || now)) / 1000);
    state.lastPointerTime = now;

    const normX = (x / w) * 2 - 1;
    const normY = -(y / h) * 2 + 1;

    // Track cursor velocity for snappy banking tilt
    const pvx = (normX - state.targetMouseX) / dt;
    state.pointerVelocityX = pvx;

    state.targetMouseX = normX;
    state.targetMouseY = normY;

    // Fast, responsive & wide-range gaze limits:
    // Yaw: ~37 deg max turn (0.65 rad)
    // Pitch: ~24 deg max pitch (0.42 rad)
    // Roll: ~16 deg roll (0.28 rad) + dynamic agility banking when moving fast
    const sens = state.gazeSensitivity;
    state.targetRotY = state.targetMouseX * 0.65 * sens;
    state.targetRotX = -state.targetMouseY * 0.42 * sens;

    const bankRoll = Math.max(-0.12, Math.min(0.12, pvx * 0.012));
    // When cursor moves right, turn right and rotate counter-clockwise (positive Z)
    // When cursor moves left, turn left and rotate clockwise (negative Z)
    state.targetRotZ = (state.targetMouseX * 0.28 + bankRoll) * sens;

    // Hover hit-testing on 3D emoji & ripped paper backing
    const coords = getEmojiScreenCoords();
    const dist = Math.hypot(x - coords.x, y - coords.y);
    const isOverEmoji = dist <= coords.radius * 1.35;
    state.isHoveringEmoji = isOverEmoji;
    if (dom.webglCanvas) {
      dom.webglCanvas.classList.toggle('is-hovering', isOverEmoji);
      dom.webglCanvas.style.cursor = isOverEmoji ? 'pointer' : 'default';
    }
  }

  function handlePointerClick(e) {
    const coords = getEmojiScreenCoords();
    const clickX = e.clientX !== undefined ? e.clientX : (e.touches && e.touches[0] ? e.touches[0].clientX : window.innerWidth * 0.5);
    const clickY = e.clientY !== undefined ? e.clientY : (e.touches && e.touches[0] ? e.touches[0].clientY : window.innerHeight * 0.5);

    const dx = (clickX - coords.x) / coords.radius;
    const dy = (clickY - coords.y) / coords.radius;
    const dist = Math.hypot(dx, dy);

    if (dist <= 1.45) {
      // Direct hit on the character or ripped paper backing!
      triggerEmojiClick(clickX, clickY, dx, dy, coords);
    } else {
      // Click in open canvas: swift attention glance
      triggerAttentionGlance();
    }
  }

  function triggerEmojiClick(clickX, clickY, dx, dy, coords) {
    // 1. Organic elastic squash & stretch spring impulse
    state.velScaleY -= (3.2 + Math.random() * 0.6);
    state.velScaleX += (2.2 + Math.random() * 0.4);
    state.velPosZ -= 0.75;
    state.velPosY += dy * 0.25;

    // 2. Directional recoil (head tilts away from poke location)
    state.velRecoilY -= dx * 4.4;
    state.velRecoilX += dy * 3.8;
    state.velRecoilZ += (dx * 2.2) + (Math.random() - 0.5) * 1.4;

    // 3. High-frequency glasses & nerd head micro-wobble
    state.glassesJiggle = 1.0;

    // 4. Background ripped paper slab sympathetic flutter
    state.nudgeImpulse = 1.0;

    // 5. Burst of punk paper confetti, halftone stars & diamond specks
    const theme = THEMES[state.themeIndex];
    const palette = [theme.accent, '#f4f1ea', '#ffffff', '#ffd700', '#18171f'];
    const shapes = ['shard', 'star', 'diamond', 'dot'];
    const count = 22;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 140 + Math.random() * 340;
      state.clickConfetti.push({
        x: clickX,
        y: clickY,
        vx: Math.cos(angle) * speed + (dx * 70),
        vy: Math.sin(angle) * speed - 110 - Math.random() * 60,
        gravity: 420,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 15,
        size: 4 + Math.random() * 8,
        color: palette[Math.floor(Math.random() * palette.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        life: 1.0,
        decay: 0.95 + Math.random() * 0.65
      });
    }

    // 6. Expanding dashed shockwave ring on background paper
    state.clickShockwaves.push({
      x: clickX,
      y: clickY,
      radius: 14,
      maxRadius: Math.max(160, coords.radius * (1.9 + Math.random() * 0.4)),
      alpha: 0.95,
      color: theme.accent
    });
  }

  function triggerAttentionGlance() {
    // Swift glance snap toward clicked location
    state.currentRotY += (state.targetRotY - state.currentRotY) * 0.45;
    state.currentRotX += (state.targetRotX - state.currentRotX) * 0.45;
    state.velRecoilZ += (Math.random() - 0.5) * 1.2;
  }

  function setupEventListeners() {
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handlePointerMove, { passive: true });
    dom.webglCanvas.addEventListener('click', handlePointerClick);

    window.addEventListener('resize', () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (camera && renderer) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
      if (dom.bgCanvas) {
        initBackground();
      }
    });

    // Settings drawer toggles
    if (dom.btnSettings) {
      dom.btnSettings.addEventListener('click', () => {
        dom.settingsDrawer.classList.toggle('hidden');
      });
    }

    if (dom.btnCloseDrawer) {
      dom.btnCloseDrawer.addEventListener('click', () => {
        dom.settingsDrawer.classList.add('hidden');
      });
    }

    if (dom.cfgTheme) {
      dom.cfgTheme.addEventListener('change', (e) => {
        applyTheme(parseInt(e.target.value, 10));
      });
    }

    if (dom.cfgSize) {
      dom.cfgSize.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        state.emojiScale = val / 100;
        if (dom.lblSize) dom.lblSize.textContent = `${val}%`;
        if (rootGroup) rootGroup.scale.setScalar(state.emojiScale);
      });
    }

    if (dom.cfgVOffset) {
      dom.cfgVOffset.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        state.verticalOffset = val / 100;
        if (dom.lblVOffset) dom.lblVOffset.textContent = `${val}%`;
      });
    }

    if (dom.cfgTracking) {
      dom.cfgTracking.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        state.gazeSensitivity = val / 100;
        if (dom.lblTracking) dom.lblTracking.textContent = `${val}%`;
      });
    }

    if (dom.cfgClock24) {
      dom.cfgClock24.addEventListener('change', (e) => {
        state.is24Hour = e.target.checked;
        updateClock();
      });
    }

    if (dom.cfgCreases) {
      dom.cfgCreases.addEventListener('change', (e) => {
        state.showCreases = e.target.checked;
        if (dom.paperFoldOverlay) {
          dom.paperFoldOverlay.style.display = state.showCreases ? 'block' : 'none';
        }
      });
    }

    if (dom.cfgStickers) {
      dom.cfgStickers.addEventListener('change', (e) => {
        state.showStickers = e.target.checked;
        if (dom.streetStickersLayer) {
          dom.streetStickersLayer.style.display = state.showStickers ? 'block' : 'none';
        }
      });
    }

    if (dom.cfgAudio) {
      dom.cfgAudio.addEventListener('change', (e) => {
        state.enableAudio = e.target.checked;
      });
    }

    if (dom.cfgAudioSens) {
      dom.cfgAudioSens.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        state.audioSensitivity = Math.max(0.2, Math.min(3.0, val / 100));
        if (dom.lblAudioSens) dom.lblAudioSens.textContent = `${Math.round(val)}%`;
      });
    }

    if (dom.audioWidget) {
      dom.audioWidget.addEventListener('click', handleAudioWidgetClick);
    }

    if (dom.cfgAudioMode) {
      dom.cfgAudioMode.addEventListener('change', (e) => {
        applyAudioMode(parseInt(e.target.value, 10));
      });
    }
  }

  function applyTheme(idx) {
    if (idx < 0 || idx >= THEMES.length) return;
    state.themeIndex = idx;
    const t = THEMES[idx];
    document.documentElement.style.setProperty('--tier-accent', t.accent);
    document.documentElement.style.setProperty('--paper-slab-color', t.accent);
    document.documentElement.style.setProperty('--bg-color', t.bg);
  }

  // =========================================================================
  // 10. ANIMATION LOOP (Fast, Responsive Gaze & Harmonic Spring Dynamics)
  // =========================================================================
  let lastTime = performance.now();

  function animate(now) {
    requestAnimationFrame(animate);

    const delta = Math.min(0.1, (now - lastTime) / 1000);
    lastTime = now;
    const timeNow = now * 0.001;

    // 1. Fast responsive mouse coordinate interpolation
    state.mouseX += (state.targetMouseX - state.mouseX) * Math.min(1.0, delta * 14.0);
    state.mouseY += (state.targetMouseY - state.mouseY) * Math.min(1.0, delta * 14.0);

    // 2. Fast snappy gaze 3D rotation interpolation (Zero sluggish lag)
    state.currentRotX += (state.targetRotX - state.currentRotX) * Math.min(1.0, delta * 9.5);
    state.currentRotY += (state.targetRotY - state.currentRotY) * Math.min(1.0, delta * 9.5);
    state.currentRotZ += (state.targetRotZ - state.currentRotZ) * Math.min(1.0, delta * 9.5);

    // 3. Second-order harmonic spring-mass simulation (Organic click poke & elastic recovery)
    const subSteps = 2;
    const subDelta = Math.min(0.04, delta) / subSteps;
    const kSpring = 175; // stiffness
    const dSpring = 12.5; // damping ratio

    for (let step = 0; step < subSteps; step++) {
      // Elastic squash & stretch on scale
      const accScaleY = -kSpring * (state.springScaleY - 1.0) - dSpring * state.velScaleY;
      state.velScaleY += accScaleY * subDelta;
      state.springScaleY += state.velScaleY * subDelta;

      const accScaleX = -kSpring * (state.springScaleX - 1.0) - dSpring * state.velScaleX;
      state.velScaleX += accScaleX * subDelta;
      state.springScaleX += state.velScaleX * subDelta;

      // Directional recoil rotations (pitch, yaw, roll)
      const kRot = 155;
      const dRot = 13.5;
      state.velRecoilX += (-kRot * state.springRecoilX - dRot * state.velRecoilX) * subDelta;
      state.springRecoilX += state.velRecoilX * subDelta;

      state.velRecoilY += (-kRot * state.springRecoilY - dRot * state.velRecoilY) * subDelta;
      state.springRecoilY += state.velRecoilY * subDelta;

      state.velRecoilZ += (-kRot * state.springRecoilZ - dRot * state.velRecoilZ) * subDelta;
      state.springRecoilZ += state.velRecoilZ * subDelta;

      // Position Z & Y depth punch
      const kPos = 140;
      const dPos = 12;
      state.velPosZ += (-kPos * state.springPosZ - dPos * state.velPosZ) * subDelta;
      state.springPosZ += state.velPosZ * subDelta;

      state.velPosY += (-kPos * state.springPosY - dPos * state.velPosY) * subDelta;
      state.springPosY += state.velPosY * subDelta;
    }

    // High-frequency glasses & nerd head micro-wobble decay
    state.glassesJiggle *= Math.exp(-delta * 9.0);
    if (state.glassesJiggle < 0.001) state.glassesJiggle = 0;

    // 4. Natural breathing & gentle floating bobbing
    const breath = Math.sin(timeNow * 1.6) * 0.018;
    const floatY = Math.cos(timeNow * 1.2) * 0.025;
    const audioBob = state.audioBass * 0.015;

    if (rootGroup) {
      rootGroup.position.y = state.verticalOffset + floatY + audioBob;
      rootGroup.scale.setScalar(state.emojiScale);
    }

    if (springGroup) {
      // Combined elastic squash/stretch with gentle breath
      const sx = state.springScaleX * (1 - breath * 0.5);
      const sy = state.springScaleY * (1 + breath);
      const sz = state.springScaleX * (1 - breath * 0.5);
      springGroup.scale.set(sx, sy, sz);
      springGroup.position.set(0, state.springPosY, state.springPosZ);
    }

    if (gazeGroup) {
      // Total rotation = wide-range gaze tracking + directional poke recoil + micro jiggle
      const jiggle = Math.sin(timeNow * 48.0) * state.glassesJiggle * 0.04;
      gazeGroup.rotation.x = state.currentRotX + state.springRecoilX + jiggle;
      gazeGroup.rotation.y = state.currentRotY + state.springRecoilY;
      gazeGroup.rotation.z = state.currentRotZ + state.springRecoilZ + jiggle * 0.5;

      // Dynamic 3D parallax translation toward cursor
      gazeGroup.position.x = state.mouseX * 0.18;
      gazeGroup.position.y = state.mouseY * 0.12;
    }

    // 5. Eyeballs tracking with wide responsive factor
    if (eyeLeft && eyeRight) {
      eyeLeft.rotation.x = state.currentRotX * 0.65;
      eyeLeft.rotation.y = state.currentRotY * 0.65;
      eyeRight.rotation.x = state.currentRotX * 0.65;
      eyeRight.rotation.y = state.currentRotY * 0.65;
    }

    // 6. Render Background Canvas
    renderDynamicBackground(timeNow, delta);

    // 7. Update Centered Collage & Parallax Stickers
    updateCollageAndStickers(timeNow, delta);

    // 8. Update Audio Visualizer
    updateAudioVisualizer(timeNow, delta);

    // 9. Render 3D Scene
    if (renderer && scene && camera) {
      renderer.render(scene, camera);
    }
  }

  // =========================================================================
  // 11. LIVELY WALLPAPER IPC HOOKS
  // =========================================================================
  window.livelyPropertyListener = function (name, val) {
    switch (name) {
      case 'themeIndex':
        applyTheme(parseInt(val, 10));
        if (dom.cfgTheme) dom.cfgTheme.value = val;
        break;
      case 'emojiSize': {
        const num = parseFloat(val);
        state.emojiScale = Math.max(0.40, Math.min(1.50, num / 100));
        if (dom.lblSize) dom.lblSize.textContent = `${num}%`;
        if (dom.cfgSize) dom.cfgSize.value = num;
        if (rootGroup) rootGroup.scale.setScalar(state.emojiScale);
        break;
      }
      case 'verticalOffset':
        state.verticalOffset = parseFloat(val) / 100;
        if (dom.lblVOffset) dom.lblVOffset.textContent = `${val}%`;
        if (dom.cfgVOffset) dom.cfgVOffset.value = val;
        break;
      case 'gazeSensitivity':
        state.gazeSensitivity = parseFloat(val) / 100;
        if (dom.lblTracking) dom.lblTracking.textContent = `${val}%`;
        if (dom.cfgTracking) dom.cfgTracking.value = val;
        break;
      case 'is24Hour':
        state.is24Hour = !!val;
        if (dom.cfgClock24) dom.cfgClock24.checked = state.is24Hour;
        updateClock();
        break;
      case 'showCreases':
        state.showCreases = !!val;
        if (dom.paperFoldOverlay) {
          dom.paperFoldOverlay.style.display = state.showCreases ? 'block' : 'none';
        }
        if (dom.cfgCreases) dom.cfgCreases.checked = state.showCreases;
        break;
      case 'showStickers':
        state.showStickers = !!val;
        if (dom.streetStickersLayer) {
          dom.streetStickersLayer.style.display = state.showStickers ? 'block' : 'none';
        }
        if (dom.cfgStickers) dom.cfgStickers.checked = state.showStickers;
        break;
      case 'enableAudio':
        state.enableAudio = !!val;
        if (dom.cfgAudio) dom.cfgAudio.checked = state.enableAudio;
        break;
      case 'audioSensitivity': {
        const num = parseFloat(val);
        state.audioSensitivity = Math.max(0.2, Math.min(3.0, num / 100));
        if (dom.lblAudioSens) dom.lblAudioSens.textContent = `${Math.round(num)}%`;
        if (dom.cfgAudioSens) dom.cfgAudioSens.value = num;
        break;
      }
      case 'audioMode':
        applyAudioMode(parseInt(val, 10));
        break;
    }
  };

  window.livelyAudioListener = function (audioArray) {
    if (!state.enableAudio || !audioArray || audioArray.length === 0) return;

    const len = audioArray.length;
    let currentMax = 0.0001;

    // 1. Dynamic AGC: Track maximum observed audio level across all frequencies
    for (let i = 0; i < len; i++) {
      const v = Number(audioArray[i]) || 0;
      if (v > currentMax) currentMax = v;
    }

    // Faster, responsive AGC: instant attack on peaks, faster release for wide dynamic contrast
    if (currentMax > state.audioDynamicPeak) {
      state.audioDynamicPeak = currentMax;
    } else {
      state.audioDynamicPeak = Math.max(0.012, state.audioDynamicPeak * 0.985);
    }

    // Normalization scale factor
    const normFactor = 1.0 / Math.max(0.012, state.audioDynamicPeak);
    const sens = (state.audioSensitivity || 1.0);

    const numBands = state.spectrumPoints; // 48
    let bassEnergy = 0;

    // 2. Perceptual logarithmic octave binning across 48 spectrum bands
    for (let b = 0; b < numBands; b++) {
      const tStart = Math.pow(b / numBands, 1.85);
      const tEnd = Math.pow((b + 1) / numBands, 1.85);
      const startBin = Math.min(len - 1, Math.floor(tStart * (len - 1)));
      const endBin = Math.max(startBin + 1, Math.min(len, Math.ceil(tEnd * (len - 1))));

      let sum = 0;
      let count = 0;
      for (let j = startBin; j < endBin; j++) {
        sum += Number(audioArray[j]) || 0;
        count++;
      }
      const rawAvg = count > 0 ? (sum / count) : 0;

      // Perceptual tilt: high frequencies naturally have less energy, so tilt upward
      const tilt = 1.0 + Math.pow(b / numBands, 1.1) * 2.5;
      
      // Dynamic contrast expansion: gives huge range between subtle whisper and peak drops
      const rawNormalized = Math.min(1.65, rawAvg * normFactor * sens * 1.35 * tilt);
      const expandedBand = Math.pow(rawNormalized, 1.15);

      state.targetSpectrum[b] = expandedBand;

      if (b < 10) {
        bassEnergy += expandedBand;
      }
    }

    // Register active live audio when signal is detected
    if (currentMax > 0.0006) {
      state.isAudioPlaying = true;
      state.lastAudioTimestamp = performance.now();
    }

    state.audioBass = Math.min(1.0, (bassEnergy / 10.0) * 0.95);
  };

  window.livelyCurrentTrack = function (data) {
    // Companion hook for media now-playing
  };

  function hexToRgba(hex, alpha = 1.0) {
    if (!hex || hex.length < 7) return `rgba(255, 0, 127, ${alpha})`;
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  // =========================================================================
  // 12. INITIALIZATION
  // =========================================================================
  function init() {
    initBackground();
    initThree();
    setupEventListeners();
    applyAudioMode(state.audioMode);
    updateClock();
    setInterval(updateClock, 1000);
    requestAnimationFrame(animate);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
