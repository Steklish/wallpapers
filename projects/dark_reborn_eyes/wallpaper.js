/**
 * Arcane Oculus • Dark Reborn Minimalist Occult Edition
 * 15 Floating 3D Eyes with Natural Anatomical Micro-Bumps & Saccadic Gaze Tracking,
 * Continuous Harmonic 2D Drift & Dynamic Depth-Layered Parallax,
 * Living Multi-Dimensional Demonic Sigils with Depth Interleaving (Eyes behind & in front of rings),
 * Cursor-Reactive GPU Marbled Fluid Vortex & Volumetric Procedural Noise Fog.
 * Lively Wallpaper Ready • Zero Latency • 60 FPS Locked
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. THEMES & COLOR PALETTES (Ancient Encyclopedia & Gravity Falls Diary)
  // =========================================================================
  const THEMES = [
    {
      name: 'OBSIDIAN CHARCOAL GRIMOIRE (DARK CRUMPLED PAPER)',
      className: 'theme-brass',
      isLightParchment: false,
      paperTex: 'textures/paper_texture_01.jpg',
      primary: '#e6e1d5', // Bone white ink
      secondary: '#ff2a4b', // Crimson red accent
      highlight: '#ffffff',
      fogColor: 0x050209,
      fluidCol1: new THREE.Color(0x04010a),
      fluidCol2: new THREE.Color(0x24020a),
      fluidCol3: new THREE.Color(0xdc143c),
      lightKey: 0xfff8ee,
      lightRimLeft: 0x80d8ff,
      lightRimRight: 0xff1744,
      lightRimTop: 0xe0e6ed
    },
    {
      name: 'GRAVITY FALLS JOURNAL #3 (WEATHERED PARCHMENT)',
      className: 'theme-parchment',
      isLightParchment: true,
      paperTex: 'textures/paper_texture_02.jpg',
      primary: '#1a1512', // Iron-gall deep ink
      secondary: '#b82626', // Cinnabar blood-red accent
      highlight: '#000000',
      fogColor: 0xded5c0,
      fluidCol1: new THREE.Color(0xdad0bc),
      fluidCol2: new THREE.Color(0xb5a388),
      fluidCol3: new THREE.Color(0x8a2020),
      lightKey: 0xfff6ee,
      lightRimLeft: 0x8a7060,
      lightRimRight: 0xb82626,
      lightRimTop: 0xffedd8
    },
    {
      name: 'INFERNALIS BLOOD MOON CRIMSON',
      className: 'theme-infernalis',
      isLightParchment: false,
      paperTex: 'textures/paper_texture_01.jpg',
      primary: '#ff003c',
      secondary: '#ff5500',
      highlight: '#fff0f2',
      fogColor: 0x060102,
      fluidCol1: new THREE.Color(0x030001),
      fluidCol2: new THREE.Color(0x380106),
      fluidCol3: new THREE.Color(0xff003c),
      lightKey: 0xffe6e6,
      lightRimLeft: 0xff003c,
      lightRimRight: 0xff5500,
      lightRimTop: 0xff3355
    },
    {
      name: 'CYBER TOXIC ACID GREEN',
      className: 'theme-toxic',
      isLightParchment: false,
      paperTex: 'textures/paper_texture_01.jpg',
      primary: '#00ff66',
      secondary: '#00cc88',
      highlight: '#e6fff0',
      fogColor: 0x010502,
      fluidCol1: new THREE.Color(0x000301),
      fluidCol2: new THREE.Color(0x03220f),
      fluidCol3: new THREE.Color(0x00ff66),
      lightKey: 0xeeffee,
      lightRimLeft: 0x00ff66,
      lightRimRight: 0x00b4d8,
      lightRimTop: 0x66ffaa
    },
    {
      name: 'OBSIDIAN CELESTIAL MONOCHROME',
      className: 'theme-monochrome',
      isLightParchment: false,
      paperTex: 'textures/paper_texture_01.jpg',
      primary: '#dcdce8',
      secondary: '#888898',
      highlight: '#ffffff',
      fogColor: 0x010103,
      fluidCol1: new THREE.Color(0x010102),
      fluidCol2: new THREE.Color(0x14141a),
      fluidCol3: new THREE.Color(0xdcdce8),
      lightKey: 0xf0f0f8,
      lightRimLeft: 0xdcdce8,
      lightRimRight: 0x555566,
      lightRimTop: 0x9999aa
    }
  ];

  const state = {
    themeIndex: 0,
    isCustomColor: false,
    customColors: {
      rimLeft: '#80d8ff',
      rimRight: '#ff1744',
      fluid: '#dc143c',
      ink: '#e6e1d5'
    },
    rimIntensity: 6.2, // Aggressive Piercing Side Lighting
    eyeCount: 15, // 15 Eyes Active
    trackingSpeed: 1.0,
    parallaxIntensity: 1.0,
    fogDensity: 0.45,
    fluidOpacity: 0.22,
    damageOpacity: 0.22,
    noiseOpacity: 0.30,
    clock24: true,
    isPaused: false,

    // Gaze tracking & Parallax
    mouse: new THREE.Vector2(0, 0),
    targetMouse: new THREE.Vector2(0, 0),
    mouseWorld: new THREE.Vector3(0, 0, 1.2),
    targetMouseWorld: new THREE.Vector3(0, 0, 1.2),
    fluidMouseWorld: new THREE.Vector3(0, 0, -0.15),
    currentFluidMouse: new THREE.Vector3(0, 0, -0.15),
    hasMouseMoved: false
  };

  // Persistent Storage Key
  const STORAGE_KEY = 'arcane_oculus_dark_reborn_config_v1';

  function saveConfig() {
    try {
      const data = {
        themeIndex: state.themeIndex,
        isCustomColor: state.isCustomColor,
        customColors: state.customColors,
        rimIntensity: state.rimIntensity,
        eyeCount: state.eyeCount,
        trackingSpeed: state.trackingSpeed,
        parallaxIntensity: state.parallaxIntensity,
        fogDensity: state.fogDensity,
        fluidOpacity: state.fluidOpacity,
        damageOpacity: state.damageOpacity,
        noiseOpacity: state.noiseOpacity,
        clock24: state.clock24
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('[Oculus] Failed to save config to localStorage:', e);
    }
  }

  function loadSavedConfig() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const data = JSON.parse(raw);
      if (!data) return false;

      if (typeof data.themeIndex === 'number') state.themeIndex = data.themeIndex;
      if (typeof data.isCustomColor === 'boolean') state.isCustomColor = data.isCustomColor;
      if (data.customColors) {
        state.customColors = Object.assign(state.customColors, data.customColors);
      }
      if (typeof data.rimIntensity === 'number') state.rimIntensity = data.rimIntensity;
      if (typeof data.eyeCount === 'number') state.eyeCount = data.eyeCount;
      if (typeof data.trackingSpeed === 'number') state.trackingSpeed = data.trackingSpeed;
      if (typeof data.parallaxIntensity === 'number') state.parallaxIntensity = data.parallaxIntensity;
      if (typeof data.fogDensity === 'number') state.fogDensity = data.fogDensity;
      if (typeof data.fluidOpacity === 'number') state.fluidOpacity = data.fluidOpacity;
      if (typeof data.damageOpacity === 'number') state.damageOpacity = data.damageOpacity;
      if (typeof data.noiseOpacity === 'number') state.noiseOpacity = data.noiseOpacity;
      if (typeof data.clock24 === 'boolean') state.clock24 = data.clock24;

      return true;
    } catch (e) {
      console.warn('[Oculus] Failed to load config from localStorage:', e);
      return false;
    }
  }

  // =========================================================================
  // 2. DOM ELEMENT CACHE
  // =========================================================================
  const dom = {
    body: document.body,
    bgCanvas: document.getElementById('bg-canvas'),
    fluidCanvas: document.getElementById('fluid-canvas'),
    webglCanvas: document.getElementById('webgl-canvas'),
    mainTitleText: document.getElementById('main-title-text'),
    clockTime: document.getElementById('clock-time'),
    clockTimeSub: document.getElementById('clock-time-sub'),
    clockDate: document.getElementById('clock-date'),
    damageScratches: document.getElementById('screen-damage-scratches'),
    damageGrunge: document.getElementById('screen-damage-grunge'),
    noiseOverlay: document.getElementById('noise-overlay'),
    paperOverlay: document.getElementById('screen-paper-overlay'),
    witchCodexSvg: document.getElementById('witch-codex-svg'),
    witchCodexContainer: document.getElementById('witch-codex-container'),

    // Interface Primitives & Labels for Multi-Depth Parallax
    horologium: document.getElementById('journal-horologium'),
    fieldStamp: document.getElementById('journal-field-stamp'),
    bottomTitle: document.getElementById('bottom-title-section'),
    corners: document.querySelectorAll('.primitive-corner'),
    reticles: document.querySelectorAll('.reticle'),
    frames: document.querySelectorAll('.frame-line'),

    // Settings Drawer
    btnSettingsTrigger: document.getElementById('btn-settings-trigger'),
    settingsDrawer: document.getElementById('settings-drawer'),
    btnCloseDrawer: document.getElementById('btn-close-drawer'),
    cfgTheme: document.getElementById('cfg-theme'),
    cfgRimIntensity: document.getElementById('cfg-rim-intensity'),
    valRimIntensity: document.getElementById('val-rim-intensity'),
    cfgColorRimLeft: document.getElementById('cfg-color-rim-left'),
    hexColorRimLeft: document.getElementById('hex-color-rim-left'),
    cfgColorRimRight: document.getElementById('cfg-color-rim-right'),
    hexColorRimRight: document.getElementById('hex-color-rim-right'),
    cfgColorFluid: document.getElementById('cfg-color-fluid'),
    hexColorFluid: document.getElementById('hex-color-fluid'),
    cfgColorInk: document.getElementById('cfg-color-ink'),
    hexColorInk: document.getElementById('hex-color-ink'),
    cfgEyeCount: document.getElementById('cfg-eye-count'),
    cfgTrackingSpeed: document.getElementById('cfg-tracking-speed'),
    valTrackingSpeed: document.getElementById('val-tracking-speed'),
    cfgParallaxIntensity: document.getElementById('cfg-parallax-intensity'),
    valParallaxIntensity: document.getElementById('val-parallax-intensity'),
    cfgFogDensity: document.getElementById('cfg-fog-density'),
    valFogDensity: document.getElementById('val-fog-density'),
    cfgFluidOpacity: document.getElementById('cfg-fluid-opacity'),
    valFluidOpacity: document.getElementById('val-fluid-opacity'),
    cfgDamageOpacity: document.getElementById('cfg-damage-opacity'),
    valDamageOpacity: document.getElementById('val-damage-opacity'),
    cfgNoiseOpacity: document.getElementById('cfg-noise-opacity'),
    valNoiseOpacity: document.getElementById('val-noise-opacity'),
    cfgClock24: document.getElementById('cfg-clock-24')
  };

  let bgCtx = dom.bgCanvas.getContext('2d');

  // Background map image object
  const bgImage = new Image();
  bgImage.src = 'textures/vintage_cartography_map.png';
  let bgLoaded = false;
  bgImage.onload = () => { bgLoaded = true; };

  // =========================================================================
  // 3. THREE.JS ENGINE SETUP & DRAMATIC MOODY EDGE LIGHTING
  // =========================================================================
  let bgScene = null, bgRenderer = null;
  let scene = null, camera = null, renderer = null;
  let ambientLight, keyLight, rimLeft, rimRight, rimTop, cursorPointLight;
  let eyeInstances = [];
  let modelLoaded = false;

  // Astrolabe & Shaders
  let sigilGroup = null;
  let sigilRings = [];
  let orbitingRunesGroup = null;
  let orbitingRuneMeshes = [];
  let fluidOverlayMesh = null;
  let fluidMaterial = null;
  let fogPlanesGroup = null;
  let fogMaterials = [];

  const _tempVec = new THREE.Vector3();
  // Target plane positioned in FRONT of all eyes at z = 1.2 for enhanced gaze rotation!
  const _targetPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -1.2);
  // Fluid interaction plane at z = -0.15
  const _fluidPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0.15);
  const _raycaster = new THREE.Raycaster();
  const _dummyObj = new THREE.Object3D();

  function initThree() {
    // 1. Background WebGL Scene (GPU Marbled Fluid Vortex, Living Sigils, Fog - BEHIND NOTES)
    bgScene = new THREE.Scene();
    bgScene.background = null;

    bgRenderer = new THREE.WebGLRenderer({
      canvas: dom.fluidCanvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    bgRenderer.setSize(window.innerWidth, window.innerHeight);
    bgRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    bgRenderer.setClearColor(0x000000, 0);

    // 2. Foreground WebGL Scene (15 3D Eyes with Dramatic Rim Lighting - IN FRONT OF NOTES)
    scene = new THREE.Scene();
    scene.background = null;

    camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 7.8);

    renderer = new THREE.WebGLRenderer({
      canvas: dom.webglCanvas,
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const theme = THEMES[state.themeIndex];

    // 1. Moody Deep Chiaroscuro Ambient Light (Extremely low base)
    ambientLight = new THREE.AmbientLight(0x06060c, 0.05);
    scene.add(ambientLight);

    // 2. High Key Light (DISABLED: Main frontal light off - side sources only)
    keyLight = new THREE.DirectionalLight(theme.lightKey, 0.0);
    keyLight.position.set(2.8, 4.5, 3.2);
    scene.add(keyLight);

    // 3. Aggressive Tangential Side Source Left (Crisp Cyan / Bone Crescent)
    rimLeft = new THREE.DirectionalLight(theme.lightRimLeft, state.rimIntensity);
    rimLeft.position.set(-7.2, 0.8, 0.5);
    scene.add(rimLeft);

    // 4. Aggressive Tangential Side Source Right (Vivid Demonic Crimson Crescent)
    rimRight = new THREE.DirectionalLight(theme.lightRimRight, state.rimIntensity);
    rimRight.position.set(7.2, -0.8, 0.5);
    scene.add(rimRight);

    // 5. Aggressive Edge / Rim Light Top (Back-top grazing kicker)
    rimTop = new THREE.DirectionalLight(theme.lightRimTop, state.rimIntensity * 0.45);
    rimTop.position.set(0, 8.0, 0.5);
    scene.add(rimTop);

    // 6. Cursor Point Light (DISABLED: Main frontal light off)
    cursorPointLight = new THREE.PointLight(0xffeedd, 0.0, 9.0, 2.0);
    cursorPointLight.position.set(0, 0, 4.0);
    scene.add(cursorPointLight);

    // Setup GPU Shaders & Subsystems
    setupMarbledFluidOverlay();
    setupProceduralNoiseFog();
    setupLivingAstrolabeSigils();
    setupPaperDepthLayers();

    // Load 3D Eye Model
    loadEyeModel();

    // WebGL Context Loss Handling
    const handleContextLost = (e) => {
      e.preventDefault();
      console.warn('[Oculus] WebGL context lost.');
    };
    const handleContextRestored = () => {
      console.log('[Oculus] WebGL context restored.');
      initThree();
    };

    dom.webglCanvas.addEventListener('webglcontextlost', handleContextLost, false);
    dom.webglCanvas.addEventListener('webglcontextrestored', handleContextRestored, false);
    if (dom.fluidCanvas) {
      dom.fluidCanvas.addEventListener('webglcontextlost', handleContextLost, false);
      dom.fluidCanvas.addEventListener('webglcontextrestored', handleContextRestored, false);
    }
  }

  // =========================================================================
  // 3b. LAYER 1: MULTI-DEPTH PAPER VEIL LAYER (z = +0.35)
  // Sits behind Eye 0 (z = +0.55), but IN FRONT of Eyes 1 & 2 (z = +0.15)
  // =========================================================================
  let layer1PaperMesh = null;
  let layer1Material = null;

  function setupPaperDepthLayers() {
    const texLoader = new THREE.TextureLoader();
    const paperTex = texLoader.load('textures/paper_texture_01.jpg');
    paperTex.wrapS = THREE.RepeatWrapping;
    paperTex.wrapT = THREE.RepeatWrapping;
    paperTex.repeat.set(1.4, 1.1);

    const geo = new THREE.PlaneGeometry(18, 11);
    layer1Material = new THREE.MeshBasicMaterial({
      map: paperTex,
      transparent: true,
      opacity: 0.08,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    layer1PaperMesh = new THREE.Mesh(geo, layer1Material);
    layer1PaperMesh.position.set(0, 0, 0.35);
    layer1PaperMesh.renderOrder = 60;
    bgScene.add(layer1PaperMesh);
  }

  // =========================================================================
  // 4. LOAD & SETUP 15 REALISTIC 3D EYES WITH CELLULAR BUMPS & PARALLAX DRIFT
  // =========================================================================
  function loadEyeModel() {
    const dracoLoader = new THREE.DRACOLoader();
    dracoLoader.setDecoderPath('libs/draco/');

    const gltfLoader = new THREE.GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    // Load Bump & Iris Normal Maps with flipY = false
    const texLoader = new THREE.TextureLoader();
    const bumpMap = texLoader.load('textures/extracted_img_3.png');
    bumpMap.flipY = false;

    const irisNormalMap = texLoader.load('textures/extracted_img_2.png');
    irisNormalMap.flipY = false;

    gltfLoader.load(
      'model/eye_textured_optimized.glb',
      function (gltf) {
        let irisTex = null;
        gltf.scene.traverse((child) => {
          if (child.isMesh && child.material && child.material.map) {
            irisTex = child.material.map;
          }
        });

        if (irisTex) {
          irisTex.encoding = THREE.sRGBEncoding;
          irisTex.flipY = false;
        }

        // Eyeball Material: Warm anatomical ivory with iris fibers normal map
        const eyeballMat = new THREE.MeshStandardMaterial({
          map: irisTex,
          normalMap: irisNormalMap,
          normalScale: new THREE.Vector2(2.6, 2.6),
          color: new THREE.Color(0xe6e2da),
          roughness: 0.22,
          metalness: 0.04
        });

        // Cornea & Sclera Shell Material: Piercing cellular stippling bumps & wet specular sheen!
        const corneaMat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          normalMap: bumpMap,
          normalScale: new THREE.Vector2(3.6, 3.6),
          roughness: 0.04,
          metalness: 0.08,
          transparent: true,
          opacity: 0.35,
          depthWrite: false
        });

        // Prototype Eye Group
        const eyePrototype = new THREE.Group();
        gltf.scene.traverse((child) => {
          if (child.isMesh) {
            const cloneMesh = child.clone();
            if (child.material.name === 'Cleareye') {
              cloneMesh.material = corneaMat;
              cloneMesh.renderOrder = 2;
            } else {
              cloneMesh.material = eyeballMat;
              cloneMesh.renderOrder = 1;
            }
            eyePrototype.add(cloneMesh);
          }
        });

        // Center and normalize prototype bounds
        const box = new THREE.Box3().setFromObject(eyePrototype);
        const center = box.getCenter(new THREE.Vector3());
        eyePrototype.position.sub(center);

        const baseGroup = new THREE.Group();
        baseGroup.add(eyePrototype);

        // 15 Eye Constellation Specs - Multi-Depth Sandwich Structure:
        // Level 0: Eye 0 (Forefront, z = +0.55) -> SINGLE EYE IN FRONT
        // Level 1 Layer: Layer 1 Paper Veil (z = +0.35)
        // Level 1: Eyes 1 & 2 (and 3 & 4) behind Layer 1 (z = +0.15 to +0.10) -> 2 FURTHER EYES BEHIND THIS LAYER
        // Level 2 Layer: Layer 2 Marbled Ink Fluid (z = -0.15) -> THEN ANOTHER LAYER
        // Level 2: Eyes 5-9 behind Layer 2 (z = -0.45)
        // Level 3 Layer: Layer 3 Occult Astrolabe Sigils (z = -0.70)
        // Level 3: Eyes 10-14 behind Layer 3 in Deep Void (z = -1.05 to -1.25)
        // Paragraphs & Codex: On Parchment Base BEHIND ALL EYES!
        const EYE_15_SPECS = [
          // 0: Master Oculus (Single Eye in Front of All Layers, z = +0.55)
          { x: 0.0, y: 0.38, z: 0.55, scale: 1.12, dSpdX: 0.22, dSpdY: 0.30, dAmpX: 0.18, dAmpY: 0.15, lerp: 0.09 },

          // 1-4: 2 Further Eyes (and guards) behind Layer 1 Paper Veil (z = +0.15 to +0.10)
          { x: -2.45, y: 1.45, z: 0.15, scale: 0.60, dSpdX: 0.30, dSpdY: 0.38, dAmpX: 0.24, dAmpY: 0.20, lerp: 0.06 },
          { x: 2.45, y: 1.45, z: 0.15, scale: 0.60, dSpdX: 0.28, dSpdY: 0.36, dAmpX: 0.22, dAmpY: 0.18, lerp: 0.06 },
          { x: -2.60, y: -0.75, z: 0.10, scale: 0.58, dSpdX: 0.34, dSpdY: 0.42, dAmpX: 0.25, dAmpY: 0.20, lerp: 0.05 },
          { x: 2.60, y: -0.75, z: 0.10, scale: 0.58, dSpdX: 0.32, dSpdY: 0.40, dAmpX: 0.24, dAmpY: 0.18, lerp: 0.05 },

          // 5-9: Mid Constellation behind Layer 2 Fluid Ink (z = -0.45)
          { x: -4.30, y: 1.50, z: -0.45, scale: 0.52, dSpdX: 0.25, dSpdY: 0.32, dAmpX: 0.28, dAmpY: 0.22, lerp: 0.045 },
          { x: 4.30, y: 1.50, z: -0.45, scale: 0.52, dSpdX: 0.24, dSpdY: 0.30, dAmpX: 0.26, dAmpY: 0.20, lerp: 0.045 },
          { x: -4.50, y: -0.90, z: -0.48, scale: 0.50, dSpdX: 0.28, dSpdY: 0.35, dAmpX: 0.30, dAmpY: 0.22, lerp: 0.042 },
          { x: 4.50, y: -0.90, z: -0.48, scale: 0.50, dSpdX: 0.26, dSpdY: 0.34, dAmpX: 0.28, dAmpY: 0.20, lerp: 0.042 },
          { x: 0.0, y: 2.30, z: -0.45, scale: 0.55, dSpdX: 0.20, dSpdY: 0.26, dAmpX: 0.22, dAmpY: 0.22, lerp: 0.050 },

          // 10-14: Outer Deep Abyss Watchers behind Layer 3 Sigils (z = -1.05 to -1.25)
          { x: -2.00, y: 2.45, z: -1.05, scale: 0.44, dSpdX: 0.20, dSpdY: 0.24, dAmpX: 0.30, dAmpY: 0.24, lerp: 0.038 },
          { x: 2.00, y: 2.45, z: -1.05, scale: 0.44, dSpdX: 0.22, dSpdY: 0.25, dAmpX: 0.28, dAmpY: 0.22, lerp: 0.038 },
          { x: -5.40, y: 0.35, z: -1.25, scale: 0.40, dSpdX: 0.18, dSpdY: 0.22, dAmpX: 0.32, dAmpY: 0.25, lerp: 0.032 },
          { x: 5.40, y: 0.35, z: -1.25, scale: 0.40, dSpdX: 0.19, dSpdY: 0.21, dAmpX: 0.30, dAmpY: 0.24, lerp: 0.032 },
          { x: 0.0, y: -1.85, z: -0.95, scale: 0.50, dSpdX: 0.24, dSpdY: 0.28, dAmpX: 0.25, dAmpY: 0.22, lerp: 0.040 }
        ];

        eyeInstances = EYE_15_SPECS.map((spec, idx) => {
          const pivotGroup = new THREE.Group();
          pivotGroup.position.set(spec.x, spec.y, spec.z);

          const eyeMeshInstance = baseGroup.clone(true);
          eyeMeshInstance.scale.setScalar(spec.scale);
          pivotGroup.add(eyeMeshInstance);

          scene.add(pivotGroup);

          // Parallax depth factor: closer eyes shift more; deeper eyes shift subtly
          const depthFactor = (spec.z + 2.5) / 3.0;

          return {
            index: idx,
            pivot: pivotGroup,
            mesh: eyeMeshInstance,
            baseX: spec.x,
            baseY: spec.y,
            baseZ: spec.z,
            baseScale: spec.scale,
            driftSpeedX: spec.dSpdX,
            driftSpeedY: spec.dSpdY,
            driftAmpX: spec.dAmpX,
            driftAmpY: spec.dAmpY,
            driftPhaseX: Math.random() * Math.PI * 2,
            driftPhaseY: Math.random() * Math.PI * 2,
            parallaxScale: Math.max(0.3, Math.min(1.2, depthFactor)),
            lerp: spec.lerp,

            // Organic random saccade & glance tracking
            saccadeX: 0,
            saccadeY: 0,
            targetSaccadeX: 0,
            targetSaccadeY: 0,
            nextSaccadeTime: Date.now() + Math.random() * 2500 + 800,
            saccadeHoldUntil: 0,

            // Organic random position micro-twitch
            posTwitchX: 0,
            posTwitchY: 0,
            targetPosTwitchX: 0,
            targetPosTwitchY: 0,
            nextPosTwitchTime: Date.now() + Math.random() * 3000 + 1000
          };
        });

        modelLoaded = true;
        updateActiveEyeCount();
        console.log('[Oculus] 15 3D eyes initialized with depth layering and parallax.');
      },
      undefined,
      function (error) {
        console.error('[Oculus] Failed to load 3D eye model:', error);
      }
    );
  }

  function parseEyeCount(val) {
    if (val === 0 || val === '0') return 1;
    if (val === 1 || val === '1') return 5;
    if (val === 2 || val === '2') return 10;
    if (val === 3 || val === '3') return 15;
    const num = parseInt(val, 10);
    return isNaN(num) ? 15 : num;
  }

  function updateActiveEyeCount() {
    if (!eyeInstances.length) return;
    const count = state.eyeCount;
    eyeInstances.forEach((eye, idx) => {
      eye.pivot.visible = (idx < count);
    });
    updateWitchCodex(count);
  }

  // =========================================================================
  // 4b. ENCYCLOPEDIC JOURNAL CODEX & ANATOMY CALLOUTS (Gravity Falls Journal)
  // =========================================================================
  const WITCH_CODEX_DATA = [
    {
      index: 0,
      title: 'OCULUS PRIMORDIALIS',
      glyph: '🜏',
      rubric: 'FIG. I • MASTER SPECIMEN • APEX VISUS',
      body: 'Apex visus. Positioned at primary nexus. <span class="red-accent">WARNING:</span> Gaze penetrates glass; entity remains anchored as dimensional strata rotate around it.',
      offset: { dx: -330, dy: -80 }
    },
    {
      index: 1,
      title: 'OCULUS BELIAL',
      glyph: '🜍',
      rubric: 'FIG. II • SUBTERRANEAN OCULUS',
      body: 'Burrows beneath page strata. Exhibits violent reaction to bright light; retreats rapidly into shadows with <span class="red-accent">black ichor</span> pulsations.',
      offset: { dx: -260, dy: -70 }
    },
    {
      index: 2,
      title: 'OCULUS LUCIFER',
      glyph: '🜚',
      rubric: 'FIG. III • AETHER LIGHT-SEEKER',
      body: 'Emits faint dawn luminescence. Saccadic tremors observed during alignment. High refractive index detected in <span class="red-accent">anterior cornea</span>.',
      offset: { dx: 105, dy: -60 }
    },
    {
      index: 3,
      title: 'OCULUS LEVIATHAN',
      glyph: '🜄',
      rubric: 'FIG. IV • ABYSSAL DEEP DRAGON',
      body: 'Aquatic classification. Moves with serpentine undulation. <span class="red-accent">CAUTION:</span> Causes moisture condensation on margins when agitated.',
      offset: { dx: -260, dy: 45 }
    },
    {
      index: 4,
      title: 'OCULUS ASMODEUS',
      glyph: '🜂',
      rubric: 'FIG. V • INFERNAL PYROPHORUS',
      body: 'Pupil temperature exceeds 450°C. Dilates violently when human observer approaches screen boundary. Sclera stained with <span class="red-accent">cinnabar</span>.',
      offset: { dx: 105, dy: 45 }
    },
    {
      index: 5,
      title: 'OCULUS PAIMON',
      glyph: '🜁',
      rubric: 'FIG. VI • THE AERIAL CROWN',
      body: 'Suspended by anomalous magnetic levitation. Emits high-frequency ultrasonic resonance when rotating across celestial coordinates.',
      offset: { dx: -230, dy: -40 }
    },
    {
      index: 6,
      title: 'OCULUS AGARES',
      glyph: '🜛',
      rubric: 'FIG. VII • RETROGRADE WATCHER',
      body: 'Reversed ocular progression. Induces micro-seismic vibrations across desk plane; observes observer with ancient, cold disdain.',
      offset: { dx: 85, dy: -40 }
    },
    {
      index: 7,
      title: 'OCULUS BUER',
      glyph: '🜞',
      rubric: 'FIG. VIII • HERBALIST OF THE FIVE ROADS',
      body: 'Rotates fivefold in harmony with planetary spheres. Radiates curious restorative field that mends minor tears in the vellum.',
      offset: { dx: -230, dy: 30 }
    },
    {
      index: 8,
      title: 'OCULUS DANTALION',
      glyph: '🜔',
      rubric: 'FIG. IX • THOUGHT-MIRROR ENTITY',
      body: 'Reflects mental intent of viewer. Multi-faceted iris refracts subtle spectral shifts when subjected to focused observation.',
      offset: { dx: 85, dy: 30 }
    },
    {
      index: 9,
      title: 'OCULUS FORAS',
      glyph: '🜈',
      rubric: 'FIG. X • INVISIBLE MINERALIST',
      body: 'Deciphers obscured ciphers on parchment. Drops into invisibility when viewer attempts to look directly from peripheral sight.',
      offset: { dx: 85, dy: -75 }
    },
    {
      index: 10,
      title: 'OCULUS VASSAGO',
      glyph: '🜖',
      rubric: 'FIG. XI • CHRONO-SPECULUM',
      body: 'Perceives timeline bifurcations. Drifts deep in the cosmic fog, registering events 1.2 seconds before physical manifestation.',
      offset: { dx: -230, dy: -55 }
    },
    {
      index: 11,
      title: 'OCULUS SEERE',
      glyph: '🜘',
      rubric: 'FIG. XII • HYPER-VELOCITY COURIER',
      body: 'Exhibits instantaneous velocity shifts. Slides across screen margins without inertial delay; leaves faint <span class="red-accent">crimson trails</span>.',
      offset: { dx: 85, dy: -55 }
    },
    {
      index: 12,
      title: 'OCULUS AMDUSIAS',
      glyph: '🜟',
      rubric: 'FIG. XIII • HORNED SYMPHONY',
      body: 'Low-frequency infrasound generator. Audible hum registered in nearby iron hardware when gaze aligns with north celestial pole.',
      offset: { dx: -220, dy: -10 }
    },
    {
      index: 13,
      title: 'OCULUS BELPHEGOR',
      glyph: '🜠',
      rubric: 'FIG. XIV • SLOTH OF THE FORGE',
      body: 'Extreme gravitational density. Sinks into lower margin strata during periods of cursor stillness; awakens on movement.',
      offset: { dx: 80, dy: -10 }
    },
    {
      index: 14,
      title: 'OCULUS ASTAROTH',
      glyph: '🜡',
      rubric: 'FIG. XV • GUARDIAN OF THE ABYSS',
      body: 'Deepest entity documented in 1882. Pupils remained unblinking for 144 years. <span class="red-accent">DO NOT DISTURB</span> under any circumstances.',
      offset: { dx: -230, dy: 50 }
    }
  ];

  let codexCards = [];
  let codexLines = [];
  let cardCurrentPos = [];

  function setupWitchCodex() {
    if (!dom.witchCodexContainer || !dom.witchCodexSvg) return;

    dom.witchCodexContainer.innerHTML = '';
    dom.witchCodexSvg.innerHTML = `
      <defs>
        <marker id="codex-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--journal-ink-primary)" />
        </marker>
        <marker id="codex-dot" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="4" markerHeight="4">
          <circle cx="4" cy="4" r="3" fill="var(--journal-red-accent)" />
        </marker>
      </defs>
      <g id="codex-lines-group"></g>
    `;

    const linesGroup = dom.witchCodexSvg.querySelector('#codex-lines-group');
    codexCards = [];
    codexLines = [];
    cardCurrentPos = [];

    WITCH_CODEX_DATA.forEach((data, idx) => {
      // 1. Build Article Card (No background, pure ink on paper)
      const card = document.createElement('article');
      card.className = 'witch-codex-card';
      card.id = `codex-card-${idx}`;
      card.style.position = 'absolute';
      card.style.top = '0';
      card.style.left = '0';

      card.innerHTML = `
        <div class="codex-fig-header">
          <span class="codex-fig-title">${data.title}</span>
          <span class="codex-fig-glyph">${data.glyph}</span>
        </div>
        <span class="codex-rubric">${data.rubric}</span>
        <p class="codex-body">${data.body}</p>
      `;

      dom.witchCodexContainer.appendChild(card);
      codexCards.push(card);

      cardCurrentPos.push({ x: 0, y: 0, initialized: false });

      // 2. Build Architectural SVG Leader Line
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('id', `codex-line-${idx}`);
      path.setAttribute('class', 'codex-leader-line');
      path.setAttribute('marker-end', 'url(#codex-arrow)');
      path.setAttribute('marker-start', 'url(#codex-dot)');
      linesGroup.appendChild(path);
      codexLines.push(path);

      // 3. Interactive illumination on card hover
      card.addEventListener('mouseenter', () => {
        path.classList.add('highlight');
      });
      card.addEventListener('mouseleave', () => {
        path.classList.remove('highlight');
      });
    });
  }

  const _screenVec = new THREE.Vector3();
  function updateWitchCodex(activeCount) {
    if (!dom.witchCodexContainer || !camera || !eyeInstances.length) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    const time = performance.now() * 0.001;

    for (let i = 0; i < WITCH_CODEX_DATA.length; i++) {
      const card = codexCards[i];
      const line = codexLines[i];
      if (!card || !line) continue;

      if (i >= activeCount) {
        card.style.display = 'none';
        line.style.display = 'none';
        continue;
      }

      const eye = eyeInstances[i];
      if (!eye || !eye.pivot) {
        card.style.display = 'none';
        line.style.display = 'none';
        continue;
      }

      // Project 3D eye pivot into 2D screen coordinates
      _screenVec.setFromMatrixPosition(eye.pivot.matrixWorld);
      _screenVec.project(camera);

      // Outside camera view frustum
      if (_screenVec.z > 1.0) {
        card.style.display = 'none';
        line.style.display = 'none';
        continue;
      }

      card.style.display = 'block';
      line.style.display = 'block';

      const eyeX = (_screenVec.x * 0.5 + 0.5) * w;
      const eyeY = (-(_screenVec.y * 0.5) + 0.5) * h;

      const data = WITCH_CODEX_DATA[i];
      const offset = data.offset || { dx: -220, dy: -20 };

      // Organic subtle floating drift near the eye ("not strictly" pinned)
      const floatX = Math.sin(time * 0.45 + i * 1.7) * 12;
      const floatY = Math.cos(time * 0.38 + i * 2.1) * 10;

      const cardWidth = 215;
      const cardHeight = card.offsetHeight || 95;
      const marginX = 26;
      const marginTop = 50;
      const marginBottom = 50;

      let targetX = eyeX + offset.dx + floatX;
      let targetY = eyeY + offset.dy + floatY;

      // Safe viewport boundary clamping
      targetX = Math.max(marginX, Math.min(w - cardWidth - marginX, targetX));
      targetY = Math.max(marginTop, Math.min(h - cardHeight - marginBottom, targetY));

      if (!cardCurrentPos[i] || !cardCurrentPos[i].initialized) {
        cardCurrentPos[i] = { x: targetX, y: targetY, initialized: true };
      } else {
        // Inertia lerp trailing near the eye
        cardCurrentPos[i].x += (targetX - cardCurrentPos[i].x) * 0.065;
        cardCurrentPos[i].y += (targetY - cardCurrentPos[i].y) * 0.065;
      }

      const curX = cardCurrentPos[i].x;
      const curY = cardCurrentPos[i].y;

      card.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;

      // Dynamic Leader Line Calculation
      const cardLeft = curX;
      const cardRight = curX + cardWidth;
      const cardTop = curY;
      const cardBottom = curY + cardHeight;
      const cardCenterX = curX + cardWidth * 0.5;
      const cardCenterY = curY + cardHeight * 0.5;

      const dx = eyeX - cardCenterX;
      const dy = eyeY - cardCenterY;
      const dist = Math.hypot(dx, dy) || 1;
      const eyeRadius = Math.max(16, eye.baseScale * 26);
      const endX = eyeX - (dx / dist) * eyeRadius;
      const endY = eyeY - (dy / dist) * eyeRadius;

      let startX, startY, midX;

      if (eyeX > cardRight) {
        startX = cardRight;
        startY = cardCenterY;
        midX = startX + Math.min(24, (endX - startX) * 0.4);
      } else if (eyeX < cardLeft) {
        startX = cardLeft;
        startY = cardCenterY;
        midX = startX - Math.min(24, (startX - endX) * 0.4);
      } else {
        startX = cardCenterX;
        startY = (eyeY > cardCenterY) ? cardBottom : cardTop;
        midX = startX;
      }

      let d;
      if (Math.abs(startX - midX) > 1) {
        d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} L ${midX.toFixed(1)} ${startY.toFixed(1)} L ${endX.toFixed(1)} ${endY.toFixed(1)}`;
      } else {
        d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} L ${endX.toFixed(1)} ${endY.toFixed(1)}`;
      }

      line.setAttribute('d', d);
    }
  }

  // =========================================================================
  // 5. GPU MARBLED FLUID OVERLAY LAYERED BETWEEN EYES IN Z AXIS (z = -0.15)
  // =========================================================================
  function setupMarbledFluidOverlay() {
    const fluidVertexShader = `
      varying vec3 vWorldPosition;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `;

    const fluidFragmentShader = `
      uniform float uTime;
      uniform vec2 uMouseWorld;
      uniform vec3 uColor1;
      uniform vec3 uColor2;
      uniform vec3 uColor3;
      uniform float uOpacity;
      varying vec3 vWorldPosition;

      void main() {
        vec2 p = vWorldPosition.xy;

        // Accurate world space vector to cursor on the fluid plane:
        vec2 toMouse = p - uMouseWorld;
        float d = length(toMouse);
        float influence = exp(-d * 1.35);

        // Dynamic vortex swirl and soft repulsion around cursor:
        vec2 repel = normalize(toMouse + 0.001) * influence * 0.40;
        vec2 swirl = vec2(-toMouse.y, toMouse.x) * influence * 0.75;

        vec2 displaced = p * 0.36 + repel + swirl;

        float t = uTime * 0.16;

        // Domain-warped silky marbled smoke ribbons
        vec2 q = vec2(
          sin(displaced.x * 2.2 + t * 0.6) + cos(displaced.y * 2.8 - t * 0.5),
          cos(displaced.x * 2.6 - t * 0.5) + sin(displaced.y * 2.2 + t * 0.6)
        );

        vec2 r = vec2(
          sin(displaced.x * 1.8 + 2.8 * q.x + t * 0.7),
          cos(displaced.y * 1.8 + 2.8 * q.y + t * 0.6)
        );

        float f = sin(displaced.x * 1.6 + 3.2 * r.x + t * 0.3) * cos(displaced.y * 1.6 + 3.2 * r.y - t * 0.2);
        f = clamp(f * 0.5 + 0.5, 0.0, 1.0);

        // Distinct, smooth marbled ribbons
        float marble = sin(f * 12.0 + t * 0.75 + influence * 3.1415);
        marble = smoothstep(0.12, 0.88, marble * 0.5 + 0.5);

        // Vignette to gently fade edges
        float distFromCenter = length(p * vec2(0.16, 0.26));
        float vignette = smoothstep(1.4, 0.25, distFromCenter);

        vec3 col = mix(uColor1, uColor2, f);
        col = mix(col, uColor3, marble * 0.60 + influence * 0.45);

        float alpha = (marble * uOpacity + influence * 0.25) * vignette;
        gl_FragColor = vec4(col, alpha);
      }
    `;

    const theme = THEMES[state.themeIndex];
    fluidMaterial = new THREE.ShaderMaterial({
      vertexShader: fluidVertexShader,
      fragmentShader: fluidFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uMouseWorld: { value: new THREE.Vector2(0, 0) },
        uColor1: { value: theme.fluidCol1 },
        uColor2: { value: theme.fluidCol2 },
        uColor3: { value: theme.fluidCol3 },
        uOpacity: { value: state.fluidOpacity }
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    // Layered in background WebGL scene: z = -0.15 (BEHIND NOTES)
    const geo = new THREE.PlaneGeometry(18, 12);
    fluidOverlayMesh = new THREE.Mesh(geo, fluidMaterial);
    fluidOverlayMesh.position.set(0, 0.38, -0.15);
    bgScene.add(fluidOverlayMesh);
  }

  // =========================================================================
  // 6. PROCEDURAL VOLUMETRIC NOISE FOG
  // =========================================================================
  function setupProceduralNoiseFog() {
    fogPlanesGroup = new THREE.Group();

    const fogVertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    const fogFragmentShader = `
      uniform float uTime;
      uniform vec3 uFogColor;
      uniform float uDensity;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = rot * p * 2.0 + vec2(100.0);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        p.x *= 1.777;

        float t = uTime * 0.06;
        vec2 flow = vec2(t * 0.4, t * 0.15);
        float n1 = fbm(p * 1.4 + flow);
        float n2 = fbm(p * 2.0 - flow * 0.6 + vec2(n1 * 0.8));

        float vignette = smoothstep(1.5, 0.25, length(p * vec2(0.65, 0.95)));
        float fogVal = smoothstep(0.28, 0.82, n2) * vignette;

        gl_FragColor = vec4(uFogColor, fogVal * uDensity);
      }
    `;

    const theme = THEMES[state.themeIndex];

    const mat1 = new THREE.ShaderMaterial({
      vertexShader: fogVertexShader,
      fragmentShader: fogFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uFogColor: { value: new THREE.Color(theme.fogColor) },
        uDensity: { value: state.fogDensity * 0.8 }
      },
      transparent: true,
      depthWrite: false
    });
    const plane1 = new THREE.Mesh(new THREE.PlaneGeometry(30, 20), mat1);
    plane1.position.set(0, -0.4, -2.2);
    fogPlanesGroup.add(plane1);
    fogMaterials.push(mat1);

    const mat2 = new THREE.ShaderMaterial({
      vertexShader: fogVertexShader,
      fragmentShader: fogFragmentShader,
      uniforms: {
        uTime: { value: 10.0 },
        uFogColor: { value: new THREE.Color(theme.fogColor) },
        uDensity: { value: state.fogDensity * 0.5 }
      },
      transparent: true,
      depthWrite: false
    });
    const plane2 = new THREE.Mesh(new THREE.PlaneGeometry(28, 18), mat2);
    plane2.position.set(0, -1.2, 0.8);
    fogPlanesGroup.add(plane2);
    fogMaterials.push(mat2);

    bgScene.add(fogPlanesGroup);
  }

  // =========================================================================
  // 7. CLEAN OCCULT SIGILS WITH DYNAMIC INTERNAL ORBITING RUNES (z = -0.30)
  // =========================================================================
  function setupLivingAstrolabeSigils() {
    sigilGroup = new THREE.Group();
    // Positioned at z = -0.30, centered at y = 0.38 to align with Master Oculus
    sigilGroup.position.set(0, 0.38, -0.30);

    const textureLoader = new THREE.TextureLoader();
    const theme = THEMES[state.themeIndex];

    // 1. Clean Outer Celestial Halo with Cardinal Stiletto Daggers & Dripping Stalactites
    textureLoader.load('textures/clean_celestial_halo.png', (haloTex) => {
      haloTex.encoding = THREE.sRGBEncoding;
      const geo = new THREE.PlaneGeometry(7.6, 7.6);
      const mat = new THREE.MeshBasicMaterial({
        map: haloTex,
        transparent: true,
        opacity: 0.70,
        color: new THREE.Color(theme.primary),
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      const mesh = new THREE.Mesh(geo, mat);
      sigilGroup.add(mesh);
      sigilRings.push({
        mesh, mat,
        baseScale: 1.0,
        baseOpacity: 0.70,
        speed: -0.025,
        pulseFreq: 1.6,
        pulseAmp: 0.04
      });
    });

    // 2. Clean Inner Sacred Heptagram (Framing center Master Eye with open core)
    textureLoader.load('textures/clean_inner_heptagram.png', (innerTex) => {
      innerTex.encoding = THREE.sRGBEncoding;
      const geo = new THREE.PlaneGeometry(4.2, 4.2);
      const mat = new THREE.MeshBasicMaterial({
        map: innerTex,
        transparent: true,
        opacity: 0.65,
        color: new THREE.Color(theme.secondary),
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      const mesh = new THREE.Mesh(geo, mat);
      sigilGroup.add(mesh);
      sigilRings.push({
        mesh, mat,
        baseScale: 1.0,
        baseOpacity: 0.65,
        speed: 0.040,
        pulseFreq: 2.2,
        pulseAmp: 0.035
      });
    });

    // 3. Orbiting Occult Runes within the circle (Dynamic internal animation!)
    orbitingRunesGroup = new THREE.Group();
    sigilGroup.add(orbitingRunesGroup);

    textureLoader.load('textures/sigil_orbiting_runes.png', (atlasTex) => {
      atlasTex.encoding = THREE.sRGBEncoding;
      const runeRadius = 2.65; // Orbiting between the inner heptagram and outer halo

      for (let i = 0; i < 8; i++) {
        const runeTex = atlasTex.clone();
        runeTex.needsUpdate = true;
        runeTex.repeat.set(1.0 / 8.0, 1.0);
        runeTex.offset.set(i / 8.0, 0.0);

        const runeGeo = new THREE.PlaneGeometry(0.72, 0.72);
        const runeMat = new THREE.MeshBasicMaterial({
          map: runeTex,
          transparent: true,
          opacity: 0.65,
          color: new THREE.Color(i % 2 === 0 ? theme.primary : theme.secondary),
          depthWrite: false,
          blending: THREE.AdditiveBlending
        });

        const runeMesh = new THREE.Mesh(runeGeo, runeMat);
        const angle = (i / 8) * Math.PI * 2;
        runeMesh.position.set(
          Math.cos(angle) * runeRadius,
          Math.sin(angle) * runeRadius,
          0.02
        );

        orbitingRunesGroup.add(runeMesh);
        orbitingRuneMeshes.push({
          mesh: runeMesh,
          mat: runeMat,
          baseAngle: angle,
          radius: runeRadius,
          index: i
        });
      }
    });

    bgScene.add(sigilGroup);
  }

  // =========================================================================
  // 8. BACKGROUND BLUEPRINT CANVAS (Pure Blueprint Drafting Void - NO PAPER BACKGROUND)
  // =========================================================================
  const paperImg01 = new Image();
  paperImg01.src = 'textures/paper_texture_01.jpg';
  const paperImg02 = new Image();
  paperImg02.src = 'textures/paper_texture_02.jpg';
  let paper01Loaded = false;
  let paper02Loaded = false;
  paperImg01.onload = () => { paper01Loaded = true; renderBackgroundCanvas(); };
  paperImg02.onload = () => { paper02Loaded = true; renderBackgroundCanvas(); };

  function renderBackgroundCanvas() {
    const w = dom.bgCanvas.width;
    const h = dom.bgCanvas.height;

    const currentTheme = THEMES[state.themeIndex] || THEMES[0];
    const isParchment = currentTheme.isLightParchment;

    // 1. Pure deep blueprint drafting void (paper is strictly an overlay, not a background!)
    bgCtx.fillStyle = isParchment ? '#dfd5c2' : '#020205';
    bgCtx.fillRect(0, 0, w, h);

    // 2. Blueprint Architectural Drafting Grid (Coordinates & Precision Schematics)
    bgCtx.save();
    const gridStep = 60;
    const majorStep = 240;
    const gridColMinor = isParchment ? 'rgba(30, 20, 10, 0.035)' : 'rgba(230, 225, 213, 0.028)';
    const gridColMajor = isParchment ? 'rgba(30, 20, 10, 0.075)' : 'rgba(230, 225, 213, 0.065)';
    const crossCol = isParchment ? 'rgba(158, 24, 24, 0.20)' : 'rgba(255, 42, 75, 0.25)';

    // Minor subdivision grid lines
    bgCtx.lineWidth = 0.5;
    bgCtx.strokeStyle = gridColMinor;
    bgCtx.beginPath();
    for (let x = 0; x <= w; x += gridStep) {
      if (x % majorStep !== 0) {
        bgCtx.moveTo(x, 0);
        bgCtx.lineTo(x, h);
      }
    }
    for (let y = 0; y <= h; y += gridStep) {
      if (y % majorStep !== 0) {
        bgCtx.moveTo(0, y);
        bgCtx.lineTo(w, y);
      }
    }
    bgCtx.stroke();

    // Major blueprint grid lines
    bgCtx.lineWidth = 0.75;
    bgCtx.strokeStyle = gridColMajor;
    bgCtx.beginPath();
    for (let x = 0; x <= w; x += majorStep) {
      bgCtx.moveTo(x, 0);
      bgCtx.lineTo(x, h);
    }
    for (let y = 0; y <= h; y += majorStep) {
      bgCtx.moveTo(0, y);
      bgCtx.lineTo(w, y);
    }
    bgCtx.stroke();

    // Blueprint registration crosses '+' at major line intersections
    bgCtx.strokeStyle = crossCol;
    bgCtx.lineWidth = 1.0;
    bgCtx.beginPath();
    const cr = 4;
    for (let x = majorStep; x < w; x += majorStep) {
      for (let y = majorStep; y < h; y += majorStep) {
        bgCtx.moveTo(x - cr, y);
        bgCtx.lineTo(x + cr, y);
        bgCtx.moveTo(x, y - cr);
        bgCtx.lineTo(x, y + cr);
      }
    }
    bgCtx.stroke();
    bgCtx.restore();

    // 3. Faint vintage celestial / occult astrolabe cartography
    if (bgLoaded && bgImage.width > 0) {
      bgCtx.save();
      bgCtx.globalAlpha = isParchment ? 0.05 : 0.045;
      bgCtx.drawImage(bgImage, 0, 0, w, h);
      bgCtx.restore();
    }

    // 4. Subtle drafting edge vignette
    const vigGrad = bgCtx.createRadialGradient(w / 2, h / 2, h * 0.25, w / 2, h / 2, w * 0.75);
    if (isParchment) {
      vigGrad.addColorStop(0, 'rgba(235, 225, 205, 0)');
      vigGrad.addColorStop(0.7, 'rgba(180, 155, 125, 0.16)');
      vigGrad.addColorStop(1, 'rgba(70, 50, 30, 0.45)');
    } else {
      vigGrad.addColorStop(0, 'rgba(2, 2, 5, 0)');
      vigGrad.addColorStop(0.65, 'rgba(1, 1, 3, 0.55)');
      vigGrad.addColorStop(1, '#000002');
    }
    bgCtx.fillStyle = vigGrad;
    bgCtx.fillRect(0, 0, w, h);
  }

  // =========================================================================
  // 9. EVENT LISTENERS & RESIZE
  // =========================================================================
  function onWindowResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;

    dom.bgCanvas.width = w;
    dom.bgCanvas.height = h;

    if (camera) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }

    if (bgRenderer) {
      bgRenderer.setSize(w, h);
    }

    if (renderer) {
      renderer.setSize(w, h);
    }
    renderBackgroundCanvas();
    updateWitchCodex(state.eyeCount);
  }

  function setupEvents() {
    window.addEventListener('pointermove', (e) => {
      state.hasMouseMoved = true;
      state.targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      state.targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

      // Project onto gaze target plane at z = 1.2 in front of all eyes
      _raycaster.setFromCamera(state.targetMouse, camera);
      const hitPos = new THREE.Vector3();
      if (_raycaster.ray.intersectPlane(_targetPlane, hitPos)) {
        state.targetMouseWorld.copy(hitPos);
      }

      // Project onto fluid layer plane at z = -0.15 (100% pixel-accurate cursor alignment!)
      const fluidHit = new THREE.Vector3();
      if (_raycaster.ray.intersectPlane(_fluidPlane, fluidHit)) {
        state.fluidMouseWorld.copy(fluidHit);
      }
    });

    window.addEventListener('resize', onWindowResize);

    // Settings Drawer UI Handlers
    dom.btnSettingsTrigger.addEventListener('click', () => {
      dom.settingsDrawer.classList.toggle('open');
    });

    dom.btnCloseDrawer.addEventListener('click', () => {
      dom.settingsDrawer.classList.remove('open');
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') dom.settingsDrawer.classList.remove('open');
    });

    dom.cfgTheme.addEventListener('change', (e) => {
      if (e.target.value === 'custom') {
        state.isCustomColor = true;
      } else {
        state.isCustomColor = false;
        state.themeIndex = parseInt(e.target.value, 10);
      }
      applyLightingAndColors();
      syncColorPickersWithState();
      saveConfig();
    });

    if (dom.cfgRimIntensity) {
      dom.cfgRimIntensity.addEventListener('input', (e) => {
        state.rimIntensity = parseFloat(e.target.value);
        if (dom.valRimIntensity) dom.valRimIntensity.textContent = state.rimIntensity.toFixed(1) + 'x';
        applyLightingAndColors();
        saveConfig();
      });
    }

    if (dom.cfgColorRimLeft) {
      dom.cfgColorRimLeft.addEventListener('input', (e) => {
        state.customColors.rimLeft = e.target.value;
        state.isCustomColor = true;
        if (dom.hexColorRimLeft) dom.hexColorRimLeft.textContent = e.target.value.toUpperCase();
        if (dom.cfgTheme) dom.cfgTheme.value = 'custom';
        applyLightingAndColors();
        saveConfig();
      });
    }

    if (dom.cfgColorRimRight) {
      dom.cfgColorRimRight.addEventListener('input', (e) => {
        state.customColors.rimRight = e.target.value;
        state.isCustomColor = true;
        if (dom.hexColorRimRight) dom.hexColorRimRight.textContent = e.target.value.toUpperCase();
        if (dom.cfgTheme) dom.cfgTheme.value = 'custom';
        applyLightingAndColors();
        saveConfig();
      });
    }

    if (dom.cfgColorFluid) {
      dom.cfgColorFluid.addEventListener('input', (e) => {
        state.customColors.fluid = e.target.value;
        state.isCustomColor = true;
        if (dom.hexColorFluid) dom.hexColorFluid.textContent = e.target.value.toUpperCase();
        if (dom.cfgTheme) dom.cfgTheme.value = 'custom';
        applyLightingAndColors();
        saveConfig();
      });
    }

    if (dom.cfgColorInk) {
      dom.cfgColorInk.addEventListener('input', (e) => {
        state.customColors.ink = e.target.value;
        state.isCustomColor = true;
        if (dom.hexColorInk) dom.hexColorInk.textContent = e.target.value.toUpperCase();
        if (dom.cfgTheme) dom.cfgTheme.value = 'custom';
        applyLightingAndColors();
        saveConfig();
      });
    }

    dom.cfgEyeCount.addEventListener('change', (e) => {
      state.eyeCount = parseInt(e.target.value, 10);
      updateActiveEyeCount();
      saveConfig();
    });

    dom.cfgTrackingSpeed.addEventListener('input', (e) => {
      state.trackingSpeed = parseFloat(e.target.value);
      dom.valTrackingSpeed.textContent = state.trackingSpeed.toFixed(1) + 'x';
      saveConfig();
    });

    dom.cfgParallaxIntensity.addEventListener('input', (e) => {
      state.parallaxIntensity = parseFloat(e.target.value);
      dom.valParallaxIntensity.textContent = state.parallaxIntensity.toFixed(1) + 'x';
      saveConfig();
    });

    dom.cfgFogDensity.addEventListener('input', (e) => {
      state.fogDensity = parseFloat(e.target.value);
      dom.valFogDensity.textContent = Math.round(state.fogDensity * 100) + '%';
      fogMaterials.forEach((m) => { m.uniforms.uDensity.value = state.fogDensity; });
      saveConfig();
    });

    dom.cfgFluidOpacity.addEventListener('input', (e) => {
      state.fluidOpacity = parseFloat(e.target.value);
      dom.valFluidOpacity.textContent = Math.round(state.fluidOpacity * 100) + '%';
      if (fluidMaterial) fluidMaterial.uniforms.uOpacity.value = state.fluidOpacity;
      saveConfig();
    });

    if (dom.cfgDamageOpacity) {
      dom.cfgDamageOpacity.addEventListener('input', (e) => {
        state.damageOpacity = parseFloat(e.target.value);
        dom.valDamageOpacity.textContent = Math.round(state.damageOpacity * 100) + '%';
        if (dom.damageScratches) dom.damageScratches.style.opacity = state.damageOpacity;
        if (dom.damageGrunge) dom.damageGrunge.style.opacity = state.damageOpacity * 0.7;
        saveConfig();
      });
    }

    if (dom.cfgNoiseOpacity) {
      dom.cfgNoiseOpacity.addEventListener('input', (e) => {
        state.noiseOpacity = parseFloat(e.target.value);
        dom.valNoiseOpacity.textContent = Math.round(state.noiseOpacity * 100) + '%';
        if (dom.noiseOverlay) dom.noiseOverlay.style.opacity = state.noiseOpacity;
        saveConfig();
      });
    }

    dom.cfgClock24.addEventListener('change', (e) => {
      state.clock24 = e.target.checked;
      saveConfig();
    });
  }

  // =========================================================================
  // 10. ANIMATION & GAZE ENGINE (15 Eyes Continuous Drift + Depth Parallax)
  // =========================================================================
  let clock = new THREE.Clock();
  const uiParallax = { x: 0, y: 0 };

  function updateInterfaceParallax(px, py) {
    // Subtle multi-plane depth parallax for interface elements
    // 1. Deepest Background Canvas (Slight subtle shift)
    if (dom.bgCanvas) {
      dom.bgCanvas.style.transform = `translate3d(${(-px * 5).toFixed(1)}px, ${(-py * 3.5).toFixed(1)}px, 0) scale(1.02)`;
    }

    // 2. Framing Hairline Primitives (Deep frame)
    if (dom.frames && dom.frames.length) {
      const fX = (-px * 4).toFixed(1);
      const fY = (-py * 3).toFixed(1);
      const t = `translate3d(${fX}px, ${fY}px, 0)`;
      for (let i = 0; i < dom.frames.length; i++) {
        dom.frames[i].style.transform = t;
      }
    }

    // 3. Corner Alchemical Tags (Mid-depth interface plane)
    if (dom.corners && dom.corners.length) {
      const cX = (-px * 7).toFixed(1);
      const cY = (-py * 5).toFixed(1);
      const t = `translate3d(${cX}px, ${cY}px, 0)`;
      for (let i = 0; i < dom.corners.length; i++) {
        dom.corners[i].style.transform = t;
      }
    }

    // 4. Quadrant Reticles (Floating crosshairs - preserves base translate(-50%, -50%))
    if (dom.reticles && dom.reticles.length) {
      const rX = (-px * 9).toFixed(1);
      const rY = (-py * 7).toFixed(1);
      const t = `translate3d(calc(-50% + ${rX}px), calc(-50% + ${rY}px), 0)`;
      for (let i = 0; i < dom.reticles.length; i++) {
        dom.reticles[i].style.transform = t;
      }
    }

    // 5. Ancient Horologium (Clock Plate)
    if (dom.horologium) {
      dom.horologium.style.transform = `translate3d(${(-px * 12).toFixed(1)}px, ${(-py * 8).toFixed(1)}px, 0)`;
    }

    // 6. Archival Research Field Stamp
    if (dom.fieldStamp) {
      dom.fieldStamp.style.transform = `translate3d(${(-px * 11).toFixed(1)}px, ${(-py * 7.5).toFixed(1)}px, 0)`;
    }

    // 7. Bottom Center Title (Preserves base -50% horizontal center)
    if (dom.bottomTitle) {
      dom.bottomTitle.style.transform = `translate3d(calc(-50% + ${(-px * 13).toFixed(1)}px), ${(-py * 9).toFixed(1)}px, 0)`;
    }

    // 8. Front Glass Scratches (Forward Parallax: moves towards cursor)
    if (dom.damageScratches) {
      dom.damageScratches.style.transform = `translate3d(${(px * 6).toFixed(1)}px, ${(py * 4).toFixed(1)}px, 0)`;
    }
  }

  function animate() {
    requestAnimationFrame(animate);

    if (state.isPaused) return;

    const delta = clock.getDelta();
    const time = clock.getElapsedTime();

    // Smooth mouse lerping
    state.mouse.lerp(state.targetMouse, 0.08);

    // Idle organic breathing gaze in FRONT of the screen (z = 1.2)
    if (!state.hasMouseMoved) {
      const idleAngle = time * 0.45;
      state.targetMouse.x = Math.sin(idleAngle) * 0.55;
      state.targetMouse.y = Math.cos(time * 0.35) * 0.40;

      state.targetMouseWorld.x = Math.sin(idleAngle) * 2.8;
      state.targetMouseWorld.y = Math.cos(time * 0.35) * 1.6;
      state.targetMouseWorld.z = 1.2;

      state.fluidMouseWorld.x = Math.sin(idleAngle) * 2.2;
      state.fluidMouseWorld.y = Math.cos(time * 0.35) * 1.3;
      state.fluidMouseWorld.z = -0.15;
    }

    state.mouseWorld.lerp(state.targetMouseWorld, 0.12 * state.trackingSpeed);

    // Cursor catchlight tracks mouse in 3D world
    if (cursorPointLight) {
      cursorPointLight.position.set(state.mouseWorld.x, state.mouseWorld.y, 2.5);
    }

    // 1. Animate 15 Floating 3D Eyes with Reversed Parallax + Cursor Retreat + Anti-Collision Relaxation
    if (modelLoaded && eyeInstances.length) {
      const activeCount = state.eyeCount;
      const now = Date.now();

      for (let i = 0; i < activeCount; i++) {
        const eye = eyeInstances[i];

        // -------------------------------------------------------------
        // A. Autonomous Positional Micro-Twitch / Organic Levitation
        // -------------------------------------------------------------
        if (now > eye.nextPosTwitchTime) {
          const twitchMag = (i === 0) ? 0.035 : 0.07;
          eye.targetPosTwitchX = (Math.random() - 0.5) * twitchMag;
          eye.targetPosTwitchY = (Math.random() - 0.5) * twitchMag;
          eye.nextPosTwitchTime = now + Math.random() * 2600 + 900;
        }
        eye.posTwitchX += (eye.targetPosTwitchX - eye.posTwitchX) * 0.12;
        eye.posTwitchY += (eye.targetPosTwitchY - eye.posTwitchY) * 0.12;
        eye.targetPosTwitchX *= 0.95;
        eye.targetPosTwitchY *= 0.95;

        // -------------------------------------------------------------
        // B. Autonomous Gaze Micro-Saccades & Independent Glances
        // -------------------------------------------------------------
        if (now > eye.nextSaccadeTime) {
          const isCuriousGlance = Math.random() < 0.28; // ~28% chance of an independent look away
          const mag = isCuriousGlance ? (i === 0 ? 0.45 : 1.1) : (i === 0 ? 0.14 : 0.32);
          eye.targetSaccadeX = (Math.random() - 0.5) * mag * 2.0;
          eye.targetSaccadeY = (Math.random() - 0.5) * mag * 1.6;
          const holdDuration = isCuriousGlance ? (Math.random() * 400 + 200) : (Math.random() * 180 + 90);
          eye.saccadeHoldUntil = now + holdDuration;
          eye.nextSaccadeTime = eye.saccadeHoldUntil + Math.random() * 2200 + 700;
        } else if (now > eye.saccadeHoldUntil) {
          eye.targetSaccadeX *= 0.85;
          eye.targetSaccadeY *= 0.85;
        }

        eye.saccadeX += (eye.targetSaccadeX - eye.saccadeX) * 0.24;
        eye.saccadeY += (eye.targetSaccadeY - eye.saccadeY) * 0.24;

        if (i === 0) {
          // =================================================================
          // EYE 0: MASTER CENTRAL OCULUS (Original Anchored Majestic Behavior)
          // =================================================================
          // Centered at (0, 0.38, 0.45) with majestic subtle organic drift
          const driftX = Math.sin(time * 0.18) * 0.08;
          const driftY = Math.cos(time * 0.15) * 0.06;

          // Forward Parallax (Moves gently WITH cursor, NOT fleeing away!)
          const parallaxX = state.mouse.x * (0.28 * state.parallaxIntensity);
          const parallaxY = state.mouse.y * (0.20 * state.parallaxIntensity);

          // Zero repel - Master Oculus commands the center of the summoning circle
          eye.pivot.position.x = eye.baseX + driftX + parallaxX + eye.posTwitchX;
          eye.pivot.position.y = eye.baseY + driftY + parallaxY + eye.posTwitchY;
          eye.pivot.position.z = eye.baseZ;
        } else {
          // =================================================================
          // EYES 1-14: SATELLITE SWARM (Drift + Reversed Parallax + Cursor Retreat)
          // =================================================================
          // Harmonic organic 2D drift
          const driftX = Math.sin(time * eye.driftSpeedX + eye.driftPhaseX) * eye.driftAmpX
                       + Math.cos(time * eye.driftSpeedX * 0.45 + eye.driftPhaseY) * (eye.driftAmpX * 0.35);
          const driftY = Math.cos(time * eye.driftSpeedY + eye.driftPhaseY) * eye.driftAmpY
                       + Math.sin(time * eye.driftSpeedY * 0.6 + eye.driftPhaseX) * (eye.driftAmpY * 0.3);

          // REVERSED Parallax: Eyes move AWAY from cursor direction
          const parallaxX = -state.mouse.x * (1.10 * eye.parallaxScale * state.parallaxIntensity);
          const parallaxY = -state.mouse.y * (0.80 * eye.parallaxScale * state.parallaxIntensity);

          // Cursor Proximity Retreat: When cursor approaches an eye, the eye actively slides away
          const toEyeX = (eye.baseX + driftX + parallaxX) - state.mouseWorld.x;
          const toEyeY = (eye.baseY + driftY + parallaxY) - state.mouseWorld.y;
          const cursorDist = Math.hypot(toEyeX, toEyeY);
          let repelX = 0;
          let repelY = 0;
          if (cursorDist < 2.6 && cursorDist > 0.001) {
            const repelForce = (1.0 - cursorDist / 2.6) * 0.55 * state.parallaxIntensity;
            repelX = (toEyeX / cursorDist) * repelForce;
            repelY = (toEyeY / cursorDist) * repelForce;
          }

          // Updated position
          eye.pivot.position.x = eye.baseX + driftX + parallaxX + repelX + eye.posTwitchX;
          eye.pivot.position.y = eye.baseY + driftY + parallaxY + repelY + eye.posTwitchY;
          eye.pivot.position.z = eye.baseZ; // Retains distinct z coordinate!
        }
      }

      // ANTI-COLLISION RELAXATION PASS: Mathematical guarantee of zero overlap
      // Eye 0 acts as immovable anchor; satellite eyes yield to it
      for (let iter = 0; iter < 3; iter++) {
        for (let i = 0; i < activeCount; i++) {
          for (let j = i + 1; j < activeCount; j++) {
            const eA = eyeInstances[i];
            const eB = eyeInstances[j];
            const dx = eB.pivot.position.x - eA.pivot.position.x;
            const dy = eB.pivot.position.y - eA.pivot.position.y;
            const dist = Math.hypot(dx, dy);
            const minSep = (eA.baseScale + eB.baseScale) * 0.74 + 0.22;
            if (dist < minSep && dist > 0.0001) {
              const push = (minSep - dist);
              const nx = dx / dist;
              const ny = dy / dist;

              if (i === 0) {
                // Eye 0 is the immovable center: only satellite eB yields
                eB.pivot.position.x += nx * push;
                eB.pivot.position.y += ny * push;
              } else {
                // Mutual relaxation between satellite eyes
                const halfPush = push * 0.5;
                eA.pivot.position.x -= nx * halfPush;
                eA.pivot.position.y -= ny * halfPush;
                eB.pivot.position.x += nx * halfPush;
                eB.pivot.position.y += ny * halfPush;
              }
            }
          }
        }
      }

      // OCULAR ROTATION: Eye 0 has direct authoritative gaze; Satellites have high-gain rotation
      for (let i = 0; i < activeCount; i++) {
        const eye = eyeInstances[i];

        // Continuous physiological micro-tremor (nystagmus)
        const tremorFreq = 16.0 + i * 2.7;
        const tremorAmp = 0.022;
        const tremorX = Math.sin(time * tremorFreq) * tremorAmp;
        const tremorY = Math.cos(time * (tremorFreq * 1.18)) * tremorAmp;

        const gazeJitterX = eye.saccadeX + tremorX;
        const gazeJitterY = eye.saccadeY + tremorY;

        if (i === 0) {
          // Eye 0: Direct authoritative look at cursor in 3D space
          _tempVec.set(state.mouseWorld.x + gazeJitterX, state.mouseWorld.y + gazeJitterY, 1.2);
          _dummyObj.position.copy(eye.pivot.position);
          _dummyObj.lookAt(_tempVec);
          eye.mesh.quaternion.slerp(_dummyObj.quaternion, 0.12 * state.trackingSpeed);
        } else {
          // Satellite Eyes: High-gain ocular rotation
          const gazeGain = 2.4;
          const gazeForwardZ = 1.2;
          _tempVec.x = eye.pivot.position.x + (state.mouseWorld.x - eye.pivot.position.x) * gazeGain + gazeJitterX;
          _tempVec.y = eye.pivot.position.y + (state.mouseWorld.y - eye.pivot.position.y) * gazeGain + gazeJitterY;
          _tempVec.z = gazeForwardZ;

          _dummyObj.position.copy(eye.pivot.position);
          _dummyObj.lookAt(_tempVec);

          const lerpRate = eye.lerp * state.trackingSpeed * 1.5;
          eye.mesh.quaternion.slerp(_dummyObj.quaternion, Math.min(lerpRate, 0.35));
        }
      }

      // Update Witch Codex Dynamic Leader Lines & Botanical Article Callouts
      updateWitchCodex(activeCount);
    }

    // 2. Animate Living Magic Circles with Dynamic Internal Orbiting Runes
    if (sigilRings.length && sigilGroup) {
      // 3D Harmonic Precession
      sigilGroup.rotation.x = 0.12 + Math.sin(time * 0.5) * 0.06;
      sigilGroup.rotation.y = 0.08 + Math.cos(time * 0.45) * 0.06;

      sigilRings.forEach((ring, idx) => {
        ring.mesh.rotation.z += ring.speed * delta;

        // Organic Breathing Pulse
        const breath = Math.sin(time * ring.pulseFreq) * ring.pulseAmp;
        ring.mesh.scale.setScalar(ring.baseScale + breath);

        // Living Luminescence Opacity
        const lum = Math.sin(time * 2.0 + idx * 1.5) * 0.10;
        ring.mat.opacity = Math.min(1.0, ring.baseOpacity + lum);
      });
    }

    // Dynamic internal animation: 8 Orbiting Occult Runes within the circle
    if (orbitingRunesGroup && orbitingRuneMeshes.length) {
      orbitingRunesGroup.rotation.z += 0.065 * delta;
      orbitingRuneMeshes.forEach((r) => {
        // Keep each glyph upright as it orbits
        r.mesh.rotation.z = -orbitingRunesGroup.rotation.z;
        // Travelling ritual stroboscope pulse wave
        const pulse = Math.sin(time * 2.8 + r.index * 0.785) * 0.22;
        r.mat.opacity = Math.min(1.0, Math.max(0.35, 0.65 + pulse));
      });
    }

    // 3. Update Shaders (100% Pixel-Accurate Cursor Vortex Fluid Overlay & Noise Fog)
    if (layer1PaperMesh) {
      layer1PaperMesh.position.x = -state.mouse.x * (0.16 * state.parallaxIntensity);
      layer1PaperMesh.position.y = -state.mouse.y * (0.10 * state.parallaxIntensity);
    }

    if (fluidMaterial) {
      fluidMaterial.uniforms.uTime.value = time;
      state.currentFluidMouse.lerp(state.fluidMouseWorld, 0.14);
      fluidMaterial.uniforms.uMouseWorld.value.set(
        state.currentFluidMouse.x,
        state.currentFluidMouse.y
      );
    }

    if (fogMaterials.length) {
      fogMaterials.forEach((m, idx) => {
        m.uniforms.uTime.value = time + idx * 5.0;
      });
    }

    // 4. Render Background Canvas & Three.js Scenes
    renderBackgroundCanvas();
    if (bgRenderer && bgScene) {
      bgRenderer.render(bgScene, camera);
    }
    if (renderer && scene) {
      renderer.render(scene, camera);
    }

    // 5. Update Standalone Clock
    updateClock();

    // 6. Multi-Depth Interface Parallax
    const targetUIX = state.mouse.x * state.parallaxIntensity;
    const targetUIY = state.mouse.y * state.parallaxIntensity;
    uiParallax.x += (targetUIX - uiParallax.x) * 0.08;
    uiParallax.y += (targetUIY - uiParallax.y) * 0.08;
    updateInterfaceParallax(uiParallax.x, uiParallax.y);
  }

  // =========================================================================
  // 11. ANCIENT ENCYCLOPEDIA / GRAVITY FALLS JOURNAL HOROLOGIUM
  // =========================================================================
  const LATIN_MONTHS = [
    'IANUARIUS', 'FEBRUARIUS', 'MARTIUS', 'APRILIS', 'MAIUS', 'IUNIUS',
    'IULIUS', 'AUGUSTUS', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'
  ];
  const LATIN_DAYS = [
    'DIES SOLIS', 'DIES LUNAE', 'DIES MARTIS', 'DIES MERCURII',
    'DIES IOVIS', 'DIES VENERIS', 'DIES SATURNI'
  ];

  function toRoman(num) {
    if (num <= 0) return 'O';
    const romanNumerals = [
      { val: 1000, str: 'M' }, { val: 900, str: 'CM' },
      { val: 500, str: 'D' }, { val: 400, str: 'CD' },
      { val: 100, str: 'C' }, { val: 90, str: 'XC' },
      { val: 50, str: 'L' }, { val: 40, str: 'XL' },
      { val: 10, str: 'X' }, { val: 9, str: 'IX' },
      { val: 5, str: 'V' }, { val: 4, str: 'IV' }, { val: 1, str: 'I' }
    ];
    let res = '';
    for (let i = 0; i < romanNumerals.length; i++) {
      while (num >= romanNumerals[i].val) {
        res += romanNumerals[i].str;
        num -= romanNumerals[i].val;
      }
    }
    return res;
  }

  let lastSec = -1;
  function updateClock() {
    const d = new Date();
    const sec = d.getSeconds();
    if (sec === lastSec) return;
    lastSec = sec;

    let h = d.getHours();
    let m = d.getMinutes();
    let s = sec;

    if (!state.clock24) {
      h = h % 12 || 12;
    }

    const pad = (n) => String(n).padStart(2, '0');
    if (dom.clockTime) {
      dom.clockTime.textContent = `${pad(h)} : ${pad(m)} : ${pad(s)}`;
    }
    if (dom.clockTimeSub) {
      dom.clockTimeSub.textContent = `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} • CHRONO`;
    }

    const dayName = LATIN_DAYS[d.getDay()];
    const monthName = LATIN_MONTHS[d.getMonth()];

    if (dom.clockDate) {
      dom.clockDate.textContent = `✦ ${dayName} • ${pad(d.getDate())} ${monthName} ${d.getFullYear()}`;
    }
  }

  // =========================================================================
  // 12. THEME SWITCHER, CUSTOM COLORS & AGGRESSIVE LIGHTING
  // =========================================================================
  function syncColorPickersWithState() {
    const theme = THEMES[state.themeIndex] || THEMES[0];
    const colRimLeft = state.isCustomColor ? state.customColors.rimLeft : ('#' + theme.lightRimLeft.toString(16).padStart(6, '0'));
    const colRimRight = state.isCustomColor ? state.customColors.rimRight : ('#' + theme.lightRimRight.toString(16).padStart(6, '0'));
    const colFluid = state.isCustomColor ? state.customColors.fluid : ('#' + theme.fluidCol3.getHexString());
    const colInk = state.isCustomColor ? state.customColors.ink : theme.primary;

    if (dom.cfgColorRimLeft) dom.cfgColorRimLeft.value = colRimLeft;
    if (dom.hexColorRimLeft) dom.hexColorRimLeft.textContent = colRimLeft.toUpperCase();

    if (dom.cfgColorRimRight) dom.cfgColorRimRight.value = colRimRight;
    if (dom.hexColorRimRight) dom.hexColorRimRight.textContent = colRimRight.toUpperCase();

    if (dom.cfgColorFluid) dom.cfgColorFluid.value = colFluid;
    if (dom.hexColorFluid) dom.hexColorFluid.textContent = colFluid.toUpperCase();

    if (dom.cfgColorInk) dom.cfgColorInk.value = colInk;
    if (dom.hexColorInk) dom.hexColorInk.textContent = colInk.toUpperCase();
  }

  function syncUIWithState() {
    if (dom.cfgTheme) dom.cfgTheme.value = state.isCustomColor ? 'custom' : String(state.themeIndex);
    if (dom.cfgEyeCount) dom.cfgEyeCount.value = String(state.eyeCount);
    if (dom.cfgTrackingSpeed) dom.cfgTrackingSpeed.value = state.trackingSpeed;
    if (dom.valTrackingSpeed) dom.valTrackingSpeed.textContent = state.trackingSpeed.toFixed(1) + 'x';
    if (dom.cfgParallaxIntensity) dom.cfgParallaxIntensity.value = state.parallaxIntensity;
    if (dom.valParallaxIntensity) dom.valParallaxIntensity.textContent = state.parallaxIntensity.toFixed(1) + 'x';
    if (dom.cfgFogDensity) dom.cfgFogDensity.value = state.fogDensity;
    if (dom.valFogDensity) dom.valFogDensity.textContent = Math.round(state.fogDensity * 100) + '%';
    if (dom.cfgFluidOpacity) dom.cfgFluidOpacity.value = state.fluidOpacity;
    if (dom.valFluidOpacity) dom.valFluidOpacity.textContent = Math.round(state.fluidOpacity * 100) + '%';
    if (dom.cfgDamageOpacity) dom.cfgDamageOpacity.value = state.damageOpacity;
    if (dom.valDamageOpacity) dom.valDamageOpacity.textContent = Math.round(state.damageOpacity * 100) + '%';
    if (dom.cfgNoiseOpacity) dom.cfgNoiseOpacity.value = state.noiseOpacity;
    if (dom.valNoiseOpacity) dom.valNoiseOpacity.textContent = Math.round(state.noiseOpacity * 100) + '%';
    if (dom.cfgClock24) dom.cfgClock24.checked = state.clock24;

    if (dom.cfgRimIntensity) dom.cfgRimIntensity.value = state.rimIntensity;
    if (dom.valRimIntensity) dom.valRimIntensity.textContent = state.rimIntensity.toFixed(1) + 'x';

    if (dom.damageScratches) dom.damageScratches.style.opacity = state.damageOpacity;
    if (dom.damageGrunge) dom.damageGrunge.style.opacity = state.damageOpacity * 0.7;
    if (dom.noiseOverlay) dom.noiseOverlay.style.opacity = state.noiseOpacity;

    syncColorPickersWithState();
  }

  function applyLightingAndColors() {
    const theme = THEMES[state.themeIndex] || THEMES[0];
    dom.body.className = theme.className;

    let colRimLeft, colRimRight, colFluid, colInk;
    if (state.isCustomColor) {
      colRimLeft = state.customColors.rimLeft;
      colRimRight = state.customColors.rimRight;
      colFluid = state.customColors.fluid;
      colInk = state.customColors.ink;

      // Dynamic CSS variable overrides for custom palette
      document.documentElement.style.setProperty('--journal-ink-primary', colInk);
      document.documentElement.style.setProperty('--accent-primary', colInk);
      document.documentElement.style.setProperty('--journal-red-accent', colRimRight);
      document.documentElement.style.setProperty('--accent-secondary', colRimRight);
      document.documentElement.style.setProperty('--primitive-cross', colRimRight);
    } else {
      colRimLeft = '#' + theme.lightRimLeft.toString(16).padStart(6, '0');
      colRimRight = '#' + theme.lightRimRight.toString(16).padStart(6, '0');
      colFluid = '#' + theme.fluidCol3.getHexString();
      colInk = theme.primary;

      // Clear dynamic overrides so preset class styles apply cleanly
      document.documentElement.style.removeProperty('--journal-ink-primary');
      document.documentElement.style.removeProperty('--accent-primary');
      document.documentElement.style.removeProperty('--journal-red-accent');
      document.documentElement.style.removeProperty('--accent-secondary');
      document.documentElement.style.removeProperty('--primitive-cross');
    }

    // 1. Aggressive Chiaroscuro Side Rim Lighting
    if (rimLeft) {
      rimLeft.color.set(colRimLeft);
      rimLeft.intensity = state.rimIntensity;
    }
    if (rimRight) {
      rimRight.color.set(colRimRight);
      rimRight.intensity = state.rimIntensity;
    }
    if (rimTop) {
      rimTop.color.set(colRimLeft);
      rimTop.intensity = state.rimIntensity * 0.45;
    }
    if (keyLight) {
      keyLight.intensity = 0.0;
    }
    if (cursorPointLight) {
      cursorPointLight.intensity = 0.0;
    }

    // 2. Marbled Fluid Vortex Uniforms
    if (fluidMaterial) {
      fluidMaterial.uniforms.uColor1.value.copy(theme.fluidCol1);
      fluidMaterial.uniforms.uColor2.value.copy(theme.fluidCol2);
      fluidMaterial.uniforms.uColor3.value.set(colFluid);
      fluidMaterial.uniforms.uOpacity.value = state.fluidOpacity;
    }

    // 3. Procedural Fog
    if (fogMaterials.length) {
      fogMaterials.forEach((m) => {
        m.uniforms.uFogColor.value.setHex(theme.fogColor);
        m.uniforms.uDensity.value = state.fogDensity;
      });
    }

    if (layer1Material) {
      layer1Material.opacity = theme.isLightParchment ? 0.06 : 0.08;
    }

    // 4. Astrolabe Sigils & Runes
    const primaryHex = parseInt(colInk.replace('#', '0x'), 16);
    const secondaryHex = parseInt(colRimRight.replace('#', '0x'), 16);

    if (sigilRings.length) {
      sigilRings.forEach((ring, i) => {
        ring.mat.color.setHex(i % 2 === 0 ? secondaryHex : primaryHex);
      });
    }

    if (orbitingRuneMeshes.length) {
      orbitingRuneMeshes.forEach((r) => {
        r.mat.color.setHex(r.index % 2 === 0 ? primaryHex : secondaryHex);
      });
    }

    renderBackgroundCanvas();
  }

  function setTheme(idx) {
    state.isCustomColor = false;
    state.themeIndex = Math.max(0, Math.min(idx, THEMES.length - 1));
    applyLightingAndColors();
    syncColorPickersWithState();
    if (dom.cfgTheme) dom.cfgTheme.value = String(state.themeIndex);
    saveConfig();
  }

  // =========================================================================
  // 13. LIVELY WALLPAPER IPC LISTENERS
  // =========================================================================
  window.livelyPropertyListener = function (name, val) {
    switch (name) {
      case 'theme':
        if (val === 5 || val === 'custom') {
          state.isCustomColor = true;
          applyLightingAndColors();
          syncUIWithState();
          saveConfig();
        } else {
          setTheme(parseInt(val, 10));
        }
        break;
      case 'rimIntensity':
        state.rimIntensity = parseFloat(val);
        if (dom.cfgRimIntensity) dom.cfgRimIntensity.value = state.rimIntensity;
        if (dom.valRimIntensity) dom.valRimIntensity.textContent = state.rimIntensity.toFixed(1) + 'x';
        applyLightingAndColors();
        saveConfig();
        break;
      case 'rimLeftColor':
        state.customColors.rimLeft = val;
        state.isCustomColor = true;
        applyLightingAndColors();
        syncUIWithState();
        saveConfig();
        break;
      case 'rimRightColor':
        state.customColors.rimRight = val;
        state.isCustomColor = true;
        applyLightingAndColors();
        syncUIWithState();
        saveConfig();
        break;
      case 'fluidColor':
        state.customColors.fluid = val;
        state.isCustomColor = true;
        applyLightingAndColors();
        syncUIWithState();
        saveConfig();
        break;
      case 'inkColor':
        state.customColors.ink = val;
        state.isCustomColor = true;
        applyLightingAndColors();
        syncUIWithState();
        saveConfig();
        break;
      case 'eyeCount':
        state.eyeCount = parseEyeCount(val);
        dom.cfgEyeCount.value = String(state.eyeCount);
        updateActiveEyeCount();
        saveConfig();
        break;
      case 'trackingSpeed':
        state.trackingSpeed = parseFloat(val);
        dom.cfgTrackingSpeed.value = state.trackingSpeed;
        dom.valTrackingSpeed.textContent = state.trackingSpeed.toFixed(1) + 'x';
        saveConfig();
        break;
      case 'parallaxIntensity':
        state.parallaxIntensity = parseFloat(val);
        if (dom.cfgParallaxIntensity) dom.cfgParallaxIntensity.value = state.parallaxIntensity;
        if (dom.valParallaxIntensity) dom.valParallaxIntensity.textContent = state.parallaxIntensity.toFixed(1) + 'x';
        saveConfig();
        break;
      case 'fogDensity':
        state.fogDensity = parseFloat(val);
        dom.cfgFogDensity.value = state.fogDensity;
        dom.valFogDensity.textContent = Math.round(state.fogDensity * 100) + '%';
        fogMaterials.forEach((m) => { m.uniforms.uDensity.value = state.fogDensity; });
        saveConfig();
        break;
      case 'fluidOpacity':
        state.fluidOpacity = parseFloat(val);
        dom.cfgFluidOpacity.value = state.fluidOpacity;
        dom.valFluidOpacity.textContent = Math.round(state.fluidOpacity * 100) + '%';
        if (fluidMaterial) fluidMaterial.uniforms.uOpacity.value = state.fluidOpacity;
        saveConfig();
        break;
      case 'damageOpacity':
        state.damageOpacity = parseFloat(val);
        if (dom.cfgDamageOpacity) dom.cfgDamageOpacity.value = state.damageOpacity;
        if (dom.valDamageOpacity) dom.valDamageOpacity.textContent = Math.round(state.damageOpacity * 100) + '%';
        if (dom.damageScratches) dom.damageScratches.style.opacity = state.damageOpacity;
        if (dom.damageGrunge) dom.damageGrunge.style.opacity = state.damageOpacity * 0.7;
        saveConfig();
        break;
      case 'noiseOpacity':
        state.noiseOpacity = parseFloat(val);
        if (dom.cfgNoiseOpacity) dom.cfgNoiseOpacity.value = state.noiseOpacity;
        if (dom.valNoiseOpacity) dom.valNoiseOpacity.textContent = Math.round(state.noiseOpacity * 100) + '%';
        if (dom.noiseOverlay) dom.noiseOverlay.style.opacity = state.noiseOpacity;
        saveConfig();
        break;
      case 'clock24':
        state.clock24 = Boolean(val);
        dom.cfgClock24.checked = state.clock24;
        saveConfig();
        break;
    }
  };

  window.livelyWallpaperPlaybackChanged = function (playbackStatus) {
    state.isPaused = (playbackStatus === 0);
  };

  // =========================================================================
  // 14. INITIALIZATION ENTRY POINT
  // =========================================================================
  function init() {
    loadSavedConfig();
    setupWitchCodex();
    initThree();
    onWindowResize();
    syncUIWithState();
    applyLightingAndColors();
    setupEvents();
    animate();
    console.log('[Oculus] Arcane Oculus live wallpaper initialized successfully.');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
