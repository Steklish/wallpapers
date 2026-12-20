(function () {
  'use strict';

  function recordStage(stage) {
    try {
      window.localStorage.setItem('wh_boot_stage', stage);
    } catch (e) {}
  }

  recordStage('1_script_start');

  const CHARACTERS = {
    default: {
      id: 'default',
      label: 'Default',
      albedoUrl: 'marine.png',
      normalUrl: 'marine_normals.jpg',
      gridKey: 'marine',
      eyeL: [0.4784, 0.6435],
      eyeR: [0.5269, 0.6465],
      eyeUseRedMask: 1.0,
      vox: [0.502, 0.558],
      ventL: [0.345, 0.675],
      ventR: [0.655, 0.675],
      damageSites: [
        [0.278, 0.495],
        [0.742, 0.382],
        [0.390, 0.240],
        [0.525, 0.695]
      ]
    },
    emperors_children: {
      id: 'emperors_children',
      label: "Emperor's Children",
      albedoUrl: 'ec.png',
      normalUrl: 'ec_normals.jpg',
      gridKey: 'ec',
      eyeL: [0.498, 0.653],
      eyeR: [0.536, 0.658],
      eyeUseRedMask: 0.0,
      vox: [0.498, 0.578],
      ventL: [0.245, 0.665],
      ventR: [0.755, 0.665],
      damageSites: [
        [0.262, 0.355],
        [0.382, 0.255],
        [0.608, 0.275],
        [0.745, 0.455]
      ]
    },
    dark_templar: {
      id: 'dark_templar',
      label: 'Dark Templar',
      albedoUrl: 'dt.png',
      normalUrl: 'dt_normals.jpg',
      gridKey: 'dt',
      eyeL: [0.478, 0.648],
      eyeR: [0.524, 0.648],
      eyeUseRedMask: 1.0,
      vox: [0.500, 0.562],
      ventL: [0.338, 0.672],
      ventR: [0.662, 0.672],
      damageSites: [
        [0.415, 0.285],
        [0.735, 0.450],
        [0.228, 0.085],
        [0.595, 0.255]
      ]
    },
    hollow: {
      id: 'hollow',
      label: 'Hollow',
      albedoUrl: 'hollow.png',
      normalUrl: 'hollow_normals.jpg',
      gridKey: 'hollow',
      eyeL: [0.464, 0.706],
      eyeR: [0.511, 0.720],
      eyeUseRedMask: 0.0,
      vox: [0.495, 0.618],
      ventL: [0.380, 0.455],
      ventR: [0.615, 0.455],
      damageSites: [
        [0.485, 0.855],
        [0.595, 0.380],
        [0.635, 0.270],
        [0.495, 0.410]
      ]
    },
    cyber: {
      id: 'cyber',
      label: 'Cyber Mask',
      albedoUrl: 'cyber.png',
      normalUrl: 'cyber_normals.jpg',
      gridKey: 'cyber',
      eyeL: [0.464, 0.720],
      eyeR: [0.511, 0.735],
      eyeUseRedMask: 0.0,
      vox: [0.495, 0.652],
      ventL: [0.435, 0.605],
      ventR: [0.615, 0.610],
      damageSites: [
        [0.578, 0.595],
        [0.638, 0.375],
        [0.502, 0.650],
        [0.372, 0.485]
      ]
    }
  };

  const BACKGROUNDS = {
    gothic_ruins: {
      id: 'gothic_ruins',
      label: 'Gothic Ruins',
      albedoUrl: 'bg.jpg',
      normalUrl: 'bg_normals.jpg',
      fgUrl: null,
      selfGlow: 0.0,
      gridKey: 'mid'
    },
    forge_vault: {
      id: 'forge_vault',
      label: 'Spooky Forge Vault',
      albedoUrl: 'bg_forge.jpg',
      normalUrl: 'bg_forge_normals.jpg',
      fgUrl: null,
      selfGlow: 0.0,
      gridKey: 'mid_forge'
    },
    surreal_eye: {
      id: 'surreal_eye',
      label: 'Surreal Eye',
      albedoUrl: 'bg_eye.jpg',
      normalUrl: 'bg_eye_normals.jpg',
      fgUrl: 'fg_eye.png',
      selfGlow: 0.85,
      rayMode: 0.0,
      rayOrigin: [0.50, 1.18],
      gridKey: 'mid_eye'
    },
    gothic_church: {
      id: 'gothic_church',
      label: 'Gothic Church',
      albedoUrl: 'bg_church.jpg',
      normalUrl: 'bg_church_normals.jpg',
      fgUrl: null,
      selfGlow: 0.62,
      rayMode: 1.0,
      rayOrigin: [0.50, 0.56],
      gridKey: 'mid_church'
    },
    fever_dream: {
      id: 'fever_dream',
      label: 'Fever Dream',
      albedoUrl: 'bg_fever.jpg',
      normalUrl: 'bg_fever_normals.jpg',
      fgUrl: null,
      selfGlow: 0.24,
      rayMode: 0.0,
      rayOrigin: [0.50, 1.18],
      bgLights: 0.0,
      gridKey: 'mid_fever'
    },
    cyber_city: {
      id: 'cyber_city',
      label: 'Cyberpunk City',
      albedoUrl: 'bg_cyber.jpg',
      normalUrl: 'bg_cyber_normals.jpg',
      fgUrl: null,
      selfGlow: 0.68,
      rayMode: 0.0,
      rayOrigin: [0.50, 1.18],
      bgLights: 1.0,
      gridKey: 'mid_cyber'
    }
  };

  function getActiveChar() {
    return CHARACTERS[state.character] || CHARACTERS.default;
  }

  function getActiveBg() {
    return BACKGROUNDS[state.background] || BACKGROUNDS.gothic_ruins;
  }

  const CLOCK_FONTS = {
    zeus_borne: '"Zeus Borne", serif',
    piston_black: '"Piston Black", sans-serif',
    brotheric_regular: '"Brotheric Regular", serif',
    brotheric_bleed: '"Brotheric Ink Bleed", serif'
  };

  const DEFAULTS = {
    character: 'default',
    background: 'gothic_ruins',
    followCursor: true,
    lightX: 50,
    lightY: 40,
    lightZ: 0.10,
    lightColor: '#f3dcc7',
    lightIntensity: 238,
    lightRadius: 0.10,
    enableSecondary: true,
    secondaryColor: '#e31a1a',
    secondaryIntensity: 227,
    secondaryZ: 0.41,
    bgRimIntensity: 69,
    bgRimSharpness: 4.8,
    eyeGlowColor: '#ff140d',
    eyeGlowIntensity: 106,
    eyeGlowSpread: 100,
    eyeGlowPulse: 15,
    specularStrength: 350,
    ambientLevel: 0,
    hazeDensity: 24,
    particleMode: 1,
    particleShape: 1,
    particleBehavior: 0,
    particleCount: 6000,
    particleSize: 74,
    particleSpeed: 140,
    particleOpacity: 79,
    particleStickiness: 33,
    // Authentic 40k atmosphere & character effects
    artilleryFlash: 85,
    godRays: 65,
    censerSmoke: 65,
    heatHaze: 45,
    breathing: 60,
    ventGlow: 75,
    breathVapor: 80,
    armorSparks: 75,
    eyeEffects: true,
    fresnelRim: 70,
    bokehFlakes: 65,
    windGusts: 65,
    filmGrain: 45,
    clickShockwave: true,
    audioReactive: true,
    audioSensitivity: 8,
    bassShake: 20,
    // Giant Depth Clock + Front Outline settings
    clockEnable: true,
    clockFont: 'zeus_borne',
    clockLayout: 'time_date',
    clock24h: true,
    clockColor: '#f3dcc7',
    clockSize: 100,
    clockY: 34,
    clockOpacity: 78,
    clockOutlineOnTop: true,
    clockOutlineColor: '#f3dcc7',
    clockOutlineWidth: 1.8,
    clockOutlineOpacity: 36
  };

  const state = {
    ...DEFAULTS,
    lightColorRgb: hexToRgb(DEFAULTS.lightColor),
    secondaryColorRgb: hexToRgb(DEFAULTS.secondaryColor),
    eyeGlowColorRgb: hexToRgb(DEFAULTS.eyeGlowColor),
    targetX: 0.5,
    targetY: 0.6,
    currentX: 0.5,
    currentY: 0.6,
    prevCursorX: 0.5,
    prevCursorY: 0.6,
    cursorVelX: 0,
    cursorVelY: 0,
    isPaused: false,
    isWebGLReady: false,
    startTime: performance.now(),
    frameCount: 0
  };

  const MAX_PARTICLES = 6000;
  const particles = [];

  // Authentic 40k dynamic FX state & pools
  const fx = {
    artilleryTimer: 4.5,
    artilleryFlash: 0,
    artilleryX: 0.28,
    artillerySubFlash: 0,
    breathPhase: 0,
    prevBreathSin: 0,
    breathEmitAccum: 0,
    ventEmitAccum: 0,
    censerEmitAccum: 0,
    sparkTimer: 2.2,
    eyeFlicker: 1.0,
    eyeFlickerTimer: 3.5,
    eyeTargetLock: 0,
    gustTimer: 8.0,
    gustActive: 0,
    gustStrength: 0,
    gustDir: 1,
    clickFlash: 0,
    clickX: 0.5,
    clickY: 0.5,
    clickRingRadius: 0,
    clickRingAlpha: 0,
    audioBassRaw: 0,
    audioBassAvg: 0,
    audioBass: 0,
    audioBeat: 0,
    bassShakeX: 0,
    bassShakeY: 0,
    audioArtilleryCooldown: 0,
    audioSparkCooldown: 0
  };

  const smokePuffs = [];
  const MAX_SMOKE = 48;
  const armorSparks = [];
  const MAX_SPARKS = 44;
  const bokehFlakes = [];
  const MAX_BOKEH = 28;
  const DAMAGE_SITES = [
    [0.278, 0.495], // left pauldron deep gash
    [0.742, 0.382], // right pauldron battle gouge
    [0.390, 0.240], // chestplate scar below Aquila
    [0.525, 0.695]  // helmet forehead scratch
  ];
  const fxStamps = {
    smoke: null,
    bokehSnow: null,
    bokehL1: null,
    bokehL2: null
  };

  const surfaceData = {
    ready: false,
    w: 224,
    h: 126,
    stride: 4,
    layers: {}
  };
  const charImageCache = {};
  let charLoadToken = 0;
  const bgImageCache = {};
  let bgLoadToken = 0;

  // Spatial occupancy grid to keep stuck particles evenly distributed without clumping
  const OCC_W = 192;
  const OCC_H = 108;
  const stuckGrid = new Uint8Array(OCC_W * OCC_H);
  const _sampleOut = { alpha: 0, nx: 0, ny: 0, nz: 1 };

  const canvas = document.getElementById('glCanvas');
  const particleCanvas = document.getElementById('particleCanvas');
  const pCtx = particleCanvas ? particleCanvas.getContext('2d') : null;
  const filmGrainOverlay = document.getElementById('filmGrainOverlay');

  const hudToggleBtn = document.getElementById('hudToggleBtn');
  const controlsHud = document.getElementById('controlsHud');
  const manualPosGroup = document.getElementById('manualPosGroup');
  const secondaryGroup = document.getElementById('secondaryGroup');

  const characterButtons = document.querySelectorAll('#ctrlCharacterGroup .mode-btn');
  const backgroundButtons = document.querySelectorAll('#ctrlBackgroundGroup .mode-btn');
  const ctrlFollowCursor = document.getElementById('ctrlFollowCursor');
  const ctrlLightX = document.getElementById('ctrlLightX');
  const ctrlLightY = document.getElementById('ctrlLightY');
  const ctrlLightZ = document.getElementById('ctrlLightZ');
  const ctrlLightColor = document.getElementById('ctrlLightColor');
  const ctrlIntensity = document.getElementById('ctrlIntensity');
  const ctrlRadius = document.getElementById('ctrlRadius');
  const ctrlEnableSecondary = document.getElementById('ctrlEnableSecondary');
  const ctrlSecondaryColor = document.getElementById('ctrlSecondaryColor');
  const ctrlSecondaryIntensity = document.getElementById('ctrlSecondaryIntensity');
  const ctrlSecondaryZ = document.getElementById('ctrlSecondaryZ');
  const ctrlBgRimIntensity = document.getElementById('ctrlBgRimIntensity');
  const ctrlBgRimSharpness = document.getElementById('ctrlBgRimSharpness');
  const ctrlEyeColor = document.getElementById('ctrlEyeColor');
  const ctrlEyeGlow = document.getElementById('ctrlEyeGlow');
  const ctrlEyeSpread = document.getElementById('ctrlEyeSpread');
  const ctrlEyePulse = document.getElementById('ctrlEyePulse');
  const ctrlSpecular = document.getElementById('ctrlSpecular');
  const ctrlAmbient = document.getElementById('ctrlAmbient');
  const ctrlHaze = document.getElementById('ctrlHaze');
  const modeButtons = document.querySelectorAll('#ctrlParticleModeGroup .mode-btn');
  const shapeButtons = document.querySelectorAll('#ctrlParticleShapeGroup .mode-btn');
  const behaviorButtons = document.querySelectorAll('#ctrlParticleBehaviorGroup .mode-btn');
  const ctrlParticleCount = document.getElementById('ctrlParticleCount');
  const ctrlParticleSize = document.getElementById('ctrlParticleSize');
  const ctrlParticleSpeed = document.getElementById('ctrlParticleSpeed');
  const ctrlParticles = document.getElementById('ctrlParticles');
  const ctrlStickiness = document.getElementById('ctrlStickiness');
  const ctrlArtillery = document.getElementById('ctrlArtillery');
  const ctrlGodRays = document.getElementById('ctrlGodRays');
  const ctrlCenserSmoke = document.getElementById('ctrlCenserSmoke');
  const ctrlHeatHaze = document.getElementById('ctrlHeatHaze');
  const ctrlBreathing = document.getElementById('ctrlBreathing');
  const ctrlVentGlow = document.getElementById('ctrlVentGlow');
  const ctrlBreathVapor = document.getElementById('ctrlBreathVapor');
  const ctrlArmorSparks = document.getElementById('ctrlArmorSparks');
  const ctrlFresnelRim = document.getElementById('ctrlFresnelRim');
  const ctrlBokehFlakes = document.getElementById('ctrlBokehFlakes');
  const ctrlWindGusts = document.getElementById('ctrlWindGusts');
  const ctrlFilmGrain = document.getElementById('ctrlFilmGrain');
  const ctrlEyeEffects = document.getElementById('ctrlEyeEffects');
  const ctrlClickShockwave = document.getElementById('ctrlClickShockwave');
  const ctrlAudioReactive = document.getElementById('ctrlAudioReactive');
  const ctrlAudioSens = document.getElementById('ctrlAudioSens');
  const ctrlBassShake = document.getElementById('ctrlBassShake');
  const ctrlClockEnable = document.getElementById('ctrlClockEnable');
  const clockFontButtons = document.querySelectorAll('#ctrlClockFontGroup .mode-btn');
  const clockLayoutButtons = document.querySelectorAll('#ctrlClockLayoutGroup .mode-btn');
  const ctrlClock24h = document.getElementById('ctrlClock24h');
  const ctrlClockColor = document.getElementById('ctrlClockColor');
  const ctrlClockSize = document.getElementById('ctrlClockSize');
  const ctrlClockY = document.getElementById('ctrlClockY');
  const ctrlClockOpacity = document.getElementById('ctrlClockOpacity');
  const ctrlClockOutlineOnTop = document.getElementById('ctrlClockOutlineOnTop');
  const ctrlClockOutlineColor = document.getElementById('ctrlClockOutlineColor');
  const ctrlClockOutlineWidth = document.getElementById('ctrlClockOutlineWidth');
  const ctrlClockOutlineOpacity = document.getElementById('ctrlClockOutlineOpacity');
  const resetBtn = document.getElementById('resetBtn');

  const valLightX = document.getElementById('valLightX');
  const valLightY = document.getElementById('valLightY');
  const valLightZ = document.getElementById('valLightZ');
  const valLightColor = document.getElementById('valLightColor');
  const valIntensity = document.getElementById('valIntensity');
  const valRadius = document.getElementById('valRadius');
  const valSecondaryColor = document.getElementById('valSecondaryColor');
  const valSecondaryIntensity = document.getElementById('valSecondaryIntensity');
  const valSecondaryZ = document.getElementById('valSecondaryZ');
  const valBgRimIntensity = document.getElementById('valBgRimIntensity');
  const valBgRimSharpness = document.getElementById('valBgRimSharpness');
  const valEyeColor = document.getElementById('valEyeColor');
  const valEyeGlow = document.getElementById('valEyeGlow');
  const valEyeSpread = document.getElementById('valEyeSpread');
  const valEyePulse = document.getElementById('valEyePulse');
  const valSpecular = document.getElementById('valSpecular');
  const valAmbient = document.getElementById('valAmbient');
  const valHaze = document.getElementById('valHaze');
  const valParticleCount = document.getElementById('valParticleCount');
  const valParticleSize = document.getElementById('valParticleSize');
  const valParticleSpeed = document.getElementById('valParticleSpeed');
  const valParticles = document.getElementById('valParticles');
  const valStickiness = document.getElementById('valStickiness');
  const valArtillery = document.getElementById('valArtillery');
  const valGodRays = document.getElementById('valGodRays');
  const valCenserSmoke = document.getElementById('valCenserSmoke');
  const valHeatHaze = document.getElementById('valHeatHaze');
  const valBreathing = document.getElementById('valBreathing');
  const valVentGlow = document.getElementById('valVentGlow');
  const valBreathVapor = document.getElementById('valBreathVapor');
  const valArmorSparks = document.getElementById('valArmorSparks');
  const valFresnelRim = document.getElementById('valFresnelRim');
  const valBokehFlakes = document.getElementById('valBokehFlakes');
  const valWindGusts = document.getElementById('valWindGusts');
  const valFilmGrain = document.getElementById('valFilmGrain');
  const valAudioSens = document.getElementById('valAudioSens');
  const valBassShake = document.getElementById('valBassShake');
  const valClockColor = document.getElementById('valClockColor');
  const valClockSize = document.getElementById('valClockSize');
  const valClockY = document.getElementById('valClockY');
  const valClockOpacity = document.getElementById('valClockOpacity');
  const valClockOutlineColor = document.getElementById('valClockOutlineColor');
  const valClockOutlineWidth = document.getElementById('valClockOutlineWidth');
  const valClockOutlineOpacity = document.getElementById('valClockOutlineOpacity');

  let gl = null;
  let sceneProgram = null;
  let quadBuffer = null;
  let sceneUniforms = {};
  const textures = [];
  const loadedImages = {};
  let imageWidth = 1344;
  let imageHeight = 756;
  let pCanvasW = 1280;
  let pCanvasH = 720;
  let lastFrameTime = performance.now();

  // Offscreen canvases for behind-character WebGL clock texture & front outlined clock overlay
  const clockFillCanvas = document.createElement('canvas');
  clockFillCanvas.width = 1344;
  clockFillCanvas.height = 756;
  const clockFillCtx = clockFillCanvas.getContext('2d');

  const clockOutlineCanvas = document.createElement('canvas');
  clockOutlineCanvas.width = 1344;
  clockOutlineCanvas.height = 756;
  const clockOutlineCtx = clockOutlineCanvas.getContext('2d');

  let clockTex = null;
  let clockDirty = true;
  let lastClockKey = '';

  // Pre-rendered 2D particle sprite stamps per palette key, each an array of 4 shape variants
  const stamps = {
    snow: [],
    ember: [],
    light1: [],
    light2: [],
    eye: []
  };
  const strokeCss = {
    snow: 'rgb(205,218,242)',
    ember: 'rgb(255,135,52)',
    light1: '#f3dcc7',
    light2: '#e31a1a',
    eye: '#ff140d'
  };

  const SCENE_VS = `
    attribute vec2 a_position;
    varying vec2 v_uv;
    void main() {
      v_uv = a_position * 0.5 + 0.5;
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `;

  const SCENE_FS = `
    precision highp float;

    varying vec2 v_uv;

    uniform sampler2D u_marineTex;
    uniform sampler2D u_marineNormTex;
    uniform sampler2D u_bgTex;
    uniform sampler2D u_bgNormTex;
    uniform sampler2D u_clockTex;

    uniform float u_clockEnable;
    uniform float u_clockOpacity;

    uniform vec2 u_resolution;
    uniform vec2 u_imageSize;
    uniform vec2 u_lightPos;
    uniform float u_lightZ;
    uniform vec3 u_lightColor;
    uniform float u_intensity;
    uniform float u_radius;

    uniform float u_enableSecondary;
    uniform vec3 u_light2Color;
    uniform float u_light2Intensity;
    uniform float u_light2Z;

    uniform float u_bgRimIntensity;
    uniform float u_bgRimSharpness;
    uniform vec3 u_eyeColor;
    uniform float u_eyeGlow;
    uniform float u_eyeSpread;
    uniform float u_eyePulse;

    uniform float u_specular;
    uniform float u_ambient;
    uniform float u_haze;
    uniform float u_time;

    // Authentic 40k shader effects
    uniform float u_artilleryFlash;
    uniform float u_artilleryX;
    uniform float u_godRays;
    uniform float u_heatHaze;
    uniform float u_breathAmt;
    uniform float u_breathPhase;
    uniform float u_ventGlow;
    uniform float u_eyeFlicker;
    uniform float u_eyeTargetLock;
    uniform float u_fresnelRim;
    uniform float u_filmGrain;
    uniform vec2 u_clickPos;
    uniform float u_clickFlash;
    uniform float u_audioBass;
    uniform float u_audioBeat;
    uniform vec2 u_bassShake;

    // Character-specific landmarks
    uniform vec2 u_eyeLPos;
    uniform vec2 u_eyeRPos;
    uniform float u_eyeUseRedMask;
    uniform vec2 u_ventLPos;
    uniform vec2 u_ventRPos;
    uniform float u_bgSelfGlow;
    uniform float u_rayMode;
    uniform vec2 u_rayOrigin;
    uniform float u_bgLights;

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

    float fbm3(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
      for (int i = 0; i < 3; i++) {
        v += a * noise(p);
        p = rot * p * 2.03;
        a *= 0.5;
      }
      return v;
    }

    vec3 safeNormalize(vec3 v) {
      float l = length(v);
      return l > 0.0001 ? (v / l) : vec3(0.0, 0.0, 1.0);
    }

    void main() {
      float screenAspect = u_resolution.x / max(u_resolution.y, 1.0);
      float imageAspect = u_imageSize.x / max(u_imageSize.y, 1.0);
      vec2 coverUv = v_uv;
      if (screenAspect > imageAspect) {
        coverUv.y = (v_uv.y - 0.5) * (imageAspect / screenAspect) + 0.5;
      } else {
        coverUv.x = (v_uv.x - 0.5) * (screenAspect / imageAspect) + 0.5;
      }
      // Subtle bass impact thump (slight zoom-punch + micro shake on heavy kicks)
      float bassZoom = 1.0 - u_audioBeat * 0.012;
      coverUv = clamp((coverUv - 0.5) * bassZoom + 0.5 + u_bassShake, 0.001, 0.999);

      vec2 p = (v_uv - 0.5) * vec2(screenAspect, 1.0);
      vec2 lp1 = (u_lightPos - 0.5) * vec2(screenAspect, 1.0);
      vec2 lp2 = (vec2(1.0) - u_lightPos - 0.5) * vec2(screenAspect, 1.0);
      vec3 V = normalize(vec3(-p * 0.25, 1.0));
      float r = max(u_radius, 0.05) * (1.0 + u_audioBass * 0.38);
      float bassLightMul = 1.0 + u_audioBass * 0.58 + u_audioBeat * 0.42;

      // 1. Background (pre-composited distant spires + gothic arches, normal-mapped)
      // Heat-haze / warp shimmer around bottom edge and backpack exhaust vents
      vec2 bgUv = coverUv;
      if (u_heatHaze > 0.005) {
        float ventLHeat = exp(-length((coverUv - vec2(u_ventLPos.x, u_ventLPos.y + 0.045)) * vec2(5.5, 4.0)) * 2.2);
        float ventRHeat = exp(-length((coverUv - vec2(u_ventRPos.x, u_ventRPos.y + 0.045)) * vec2(5.5, 4.0)) * 2.2);
        float bottomHeat = smoothstep(0.32, 0.0, v_uv.y) * 0.65;
        float heatMask = clamp(ventLHeat + ventRHeat + bottomHeat, 0.0, 1.0) * u_heatHaze;
        float hWaveX = (noise(coverUv * vec2(18.0, 10.0) - vec2(0.0, u_time * 2.2)) - 0.5) * 0.0045;
        float hWaveY = (noise(coverUv * vec2(14.0, 12.0) - vec2(0.0, u_time * 2.8) + 7.3) - 0.5) * 0.0035;
        bgUv = clamp(coverUv + vec2(hWaveX, hWaveY) * heatMask, 0.001, 0.999);
      }

      vec3 bgAlbedo = texture2D(u_bgTex, bgUv).rgb;
      vec3 bgN = safeNormalize(texture2D(u_bgNormTex, bgUv).rgb * 2.0 - 1.0);
      float bgLuma = dot(bgAlbedo, vec3(0.299, 0.587, 0.114));

      // Recolor Gothic Church stained-glass & violet stone bounce to match Secondary Light Color
      if (u_rayMode > 0.5) {
        float cMax = max(bgAlbedo.r, max(bgAlbedo.g, bgAlbedo.b));
        float cMin = min(bgAlbedo.r, min(bgAlbedo.g, bgAlbedo.b));
        float chroma = cMax - cMin;
        float glassMask = clamp(smoothstep(0.03, 0.20, chroma) + smoothstep(0.32, 0.72, bgLuma) * 0.65, 0.0, 1.0);
        vec3 targetTint = mix(u_light2Color, vec3(1.0), smoothstep(0.55, 0.96, bgLuma) * 0.52);
        vec3 recolored = targetTint * max(bgLuma * 1.15, cMax * 0.92);
        bgAlbedo = mix(bgAlbedo, recolored, glassMask);
        bgLuma = dot(bgAlbedo, vec3(0.299, 0.587, 0.114));
      }

      vec3 bgL1v = vec3(lp1 - p, max(u_lightZ + 0.22, 0.02));
      float bgD1 = length(bgL1v);
      vec3 bgL1 = bgL1v / max(bgD1, 0.0001);
      float bgA1 = 1.0 / (1.0 + (bgD1 / r) * (bgD1 / r) * 3.6);
      float bgDiff1 = max(dot(bgN, bgL1), 0.0);
      float bgSpec1 = pow(max(dot(bgN, normalize(bgL1 + V)), 0.0), 42.0) * u_specular * 0.28;

      vec3 bgComposite = bgAlbedo * (u_ambient + u_bgSelfGlow * smoothstep(0.06, 0.38, bgLuma))
        + (bgAlbedo * 1.45 * bgDiff1 + vec3(bgSpec1 * (0.25 + 0.75 * bgLuma))) * u_lightColor * (u_intensity * bassLightMul) * bgA1;

      if (u_enableSecondary > 0.5) {
        vec3 bgL2v = vec3(lp2 - p, max(u_light2Z + 0.22, 0.02));
        float bgD2 = length(bgL2v);
        vec3 bgL2 = bgL2v / max(bgD2, 0.0001);
        float bgA2 = 1.0 / (1.0 + (bgD2 / (r * 1.05)) * (bgD2 / (r * 1.05)) * 3.6);
        float bgDiff2 = max(dot(bgN, bgL2), 0.0);
        float bgSpec2 = pow(max(dot(bgN, normalize(bgL2 + V)), 0.0), 42.0) * u_specular * 0.25;
        bgComposite += (bgAlbedo * 1.45 * bgDiff2 + vec3(bgSpec2 * (0.25 + 0.75 * bgLuma))) * u_light2Color * (u_light2Intensity * bassLightMul) * bgA2;
      }

      // Cyberpunk City Built-In Live Neon Light Sources (Cyan left, Magenta right, Warm Amber doorways)
      vec3 cyberCyanCol = vec3(0.06, 0.94, 1.0);
      vec3 cyberMagCol  = vec3(1.0, 0.14, 0.62);
      vec3 cyberAmbCol  = vec3(1.0, 0.68, 0.26);
      float cyFlickL = 0.92 + 0.08 * sin(u_time * 5.3) + 0.05 * sin(u_time * 23.0) * step(0.86, sin(u_time * 1.7));
      float cyFlickR = 0.92 + 0.08 * sin(u_time * 4.7 + 2.1) + 0.06 * sin(u_time * 29.0) * step(0.89, sin(u_time * 1.3 + 1.4));
      float cyBass = 1.0 + u_audioBass * 0.55 + u_audioBeat * 0.35;

      if (u_bgLights > 0.5) {
        vec2 cPosL = (vec2(0.28, 0.68) - 0.5) * vec2(screenAspect, 1.0);
        vec2 cPosR = (vec2(0.68, 0.66) - 0.5) * vec2(screenAspect, 1.0);
        vec2 cAmbL = (vec2(0.11, 0.44) - 0.5) * vec2(screenAspect, 1.0);
        vec2 cAmbR = (vec2(0.83, 0.48) - 0.5) * vec2(screenAspect, 1.0);

        vec3 bCLv = vec3(cPosL - p, 0.28);
        float bCLd = length(bCLv);
        float bCLa = 1.0 / (1.0 + bCLd * bCLd * 4.2);
        float bCLdiff = max(dot(bgN, bCLv / max(bCLd, 0.0001)), 0.0);
        float bCLspec = pow(max(dot(bgN, normalize(bCLv / max(bCLd, 0.0001) + V)), 0.0), 28.0) * 0.42;

        vec3 bCRv = vec3(cPosR - p, 0.28);
        float bCRd = length(bCRv);
        float bCRa = 1.0 / (1.0 + bCRd * bCRd * 4.2);
        float bCRdiff = max(dot(bgN, bCRv / max(bCRd, 0.0001)), 0.0);
        float bCRspec = pow(max(dot(bgN, normalize(bCRv / max(bCRd, 0.0001) + V)), 0.0), 28.0) * 0.42;

        vec3 bALv = vec3(cAmbL - p, 0.22);
        float bALd = length(bALv);
        float bALa = 1.0 / (1.0 + bALd * bALd * 10.5);
        float bALdiff = max(dot(bgN, bALv / max(bALd, 0.0001)), 0.0);

        vec3 bARv = vec3(cAmbR - p, 0.22);
        float bARd = length(bARv);
        float bARa = 1.0 / (1.0 + bARd * bARd * 10.5);
        float bARdiff = max(dot(bgN, bARv / max(bARd, 0.0001)), 0.0);

        bgComposite += ((bgAlbedo * 1.45 * bCLdiff + vec3(bCLspec)) * cyberCyanCol * bCLa * cyFlickL
                      + (bgAlbedo * 1.45 * bCRdiff + vec3(bCRspec)) * cyberMagCol  * bCRa * cyFlickR
                      + (bgAlbedo * 1.35 * (bALdiff * bALa + bARdiff * bARa)) * cyberAmbCol * 0.72) * 1.15 * cyBass;
      }

      // Dedicated Background Rim Lights (cursor-reactive angles, balance, and grazing edge catch)
      if (u_bgRimIntensity > 0.005) {
        float rimSharp = max(u_bgRimSharpness, 0.6);
        float slope = clamp(1.0 - max(bgN.z, 0.0), 0.0, 1.0);
        float bgEdgeMask = smoothstep(0.015, 0.085, slope);
        float bgGrazing = pow(slope, max(rimSharp * 0.52, 0.45));

        vec2 cShift = u_lightPos - 0.5;
        vec3 rimDirL = normalize(vec3(0.82 + cShift.x * 0.75, 0.44 + cShift.y * 0.90, 0.22));
        vec3 rimDirR = normalize(vec3(-0.82 - cShift.x * 0.75, 0.44 - cShift.y * 0.90, 0.22));

        float rimL = pow(max(dot(bgN, rimDirL), 0.0), rimSharp) * (0.30 + 0.70 * bgGrazing);
        float rimR = pow(max(dot(bgN, rimDirR), 0.0), rimSharp) * (0.30 + 0.70 * bgGrazing);

        // Cursor-steered top/edge grazing highlight
        vec3 cursorRimDir = normalize(vec3(lp1 - p, 0.28));
        float cursorRim = pow(max(dot(bgN, cursorRimDir), 0.0), rimSharp) * bgGrazing * exp(-length(lp1 - p) * 1.15);
        float oppRim = 0.0;
        if (u_enableSecondary > 0.5) {
          vec3 oppRimDir = normalize(vec3(lp2 - p, 0.30));
          oppRim = pow(max(dot(bgN, oppRimDir), 0.0), rimSharp) * bgGrazing * exp(-length(lp2 - p) * 1.15);
        }

        float topRim = pow(max(bgN.y + cShift.y * 0.35, 0.0), rimSharp + 0.4) * bgGrazing * 0.65;

        // Smooth left/right balance shifts dynamically with cursor X
        float leftBoost = mix(1.38, 0.62, u_lightPos.x);
        float rightBoost = mix(0.62, 1.38, u_lightPos.x);
        float leftZone = smoothstep(0.72, 0.08, v_uv.x) * leftBoost;
        float rightZone = smoothstep(0.28, 0.92, v_uv.x) * rightBoost;

        vec3 rimCol1 = u_lightColor;
        vec3 rimCol2 = mix(u_lightColor, u_light2Color, u_enableSecondary);

        vec3 rimTint = rimCol1 * (rimL + topRim * 0.75) * leftZone
                     + rimCol2 * (rimR + topRim * 0.75) * rightZone
                     + rimCol1 * cursorRim * 0.95
                     + rimCol2 * oppRim * 0.75;

        // Subtle distant spire skyline rim glow shifted slightly by cursor
        float skylineGlow = smoothstep(0.36, 0.78, v_uv.y - cShift.y * 0.12) * smoothstep(0.98, 0.54, v_uv.y) * (1.0 - bgEdgeMask) * 0.14;
        vec3 skyRim = mix(rimCol1 * leftBoost, rimCol2 * rightBoost, v_uv.x) * bgAlbedo * skylineGlow;

        float rimAudioBoost = 1.0 + u_audioBass * 0.95 + u_audioBeat * 0.65;
        bgComposite += (rimTint * (bgAlbedo * 1.95 + vec3(0.065) * bgEdgeMask) + skyRim) * u_bgRimIntensity * rimAudioBoost;
      }

      // Distant Artillery / Orbital Bombardment Flash behind the spires & arches
      if (u_artilleryFlash > 0.005) {
        float artDist = length((v_uv - vec2(u_artilleryX, 0.76)) * vec2(0.95, 1.25));
        float skyGlow = exp(-artDist * 2.4) * smoothstep(0.10, 0.65, v_uv.y);
        vec3 artDir = normalize(vec3((u_artilleryX - v_uv.x) * 1.6, 0.65, 0.25));
        float artRim = pow(max(dot(bgN, artDir), 0.0), 2.2) * (1.0 - max(bgN.z, 0.0));
        vec3 artColor = mix(u_light2Color, vec3(1.0), 0.18);
        bgComposite += artColor * (skyGlow * (bgAlbedo * 1.4 + vec3(0.16)) + artRim * (bgAlbedo * 2.2 + vec3(0.12))) * u_artilleryFlash * 0.95;
      }

      // Volumetric God Rays (standard angled shafts OR stained-glass radial crepuscular ray march)
      vec3 churchRayOverlay = vec3(0.0);
      if (u_godRays > 0.005) {
        if (u_rayMode > 0.5) {
          // Gothic Church stained-glass radial volumetric rays emanating from window heart
          vec2 winCenter = u_rayOrigin + (u_lightPos - 0.5) * vec2(0.14, 0.10);
          vec2 deltaUv = (bgUv - winCenter) * 0.078;
          vec2 sampleUv = bgUv;
          vec3 rayAccum = vec3(0.0);
          float decay = 1.0;
          for (int i = 0; i < 10; i++) {
            sampleUv -= deltaUv;
            vec3 sCol = texture2D(u_bgTex, clamp(sampleUv, 0.001, 0.999)).rgb;
            float sLuma = dot(sCol, vec3(0.299, 0.587, 0.114));
            float bright = smoothstep(0.18, 0.62, sLuma);
            rayAccum += mix(u_light2Color, vec3(1.0), 0.16) * (sLuma * 1.25) * bright * decay;
            decay *= 0.87;
          }
          rayAccum /= 10.0;
          float dustNoise = 0.72 + 0.28 * fbm3(p * 2.4 + vec2(u_time * 0.03, -u_time * 0.015));
          float radialDist = length((bgUv - winCenter) * vec2(1.05, 0.85));
          float radialFade = smoothstep(0.92, 0.06, radialDist);
          float churchPower = (0.95 + u_artilleryFlash * 0.45 + u_audioBass * 0.42 + u_audioBeat * 0.30) * u_godRays;
          vec3 stainedRays = rayAccum * dustNoise * radialFade * churchPower;
          bgComposite += stainedRays * 1.15;
          // Subtle volumetric light wrap bleeding slightly in front of the dark silhouette edges
          churchRayOverlay = stainedRays * 0.24;
        } else {
          vec2 rayOrigin = vec2(0.5 + (u_lightPos.x - 0.5) * 0.35, 1.18);
          vec2 toRay = v_uv - rayOrigin;
          float rayAngle = atan(toRay.x, -toRay.y);
          float rayBands = pow(0.5 + 0.5 * sin(rayAngle * 14.0 + u_time * 0.18), 3.0)
                         * (0.55 + 0.45 * sin(rayAngle * 27.0 - u_time * 0.12));
          float rayNoise = fbm3(vec2(rayAngle * 3.5, length(toRay) * 2.2 - u_time * 0.05));
          float rayFade = smoothstep(0.05, 0.88, v_uv.y) * smoothstep(1.05, 0.28, length(toRay));
          vec3 rayCol = mix(u_lightColor, mix(u_lightColor, u_light2Color, u_enableSecondary), v_uv.x);
          float rayPower = (0.14 + u_artilleryFlash * 0.32 + u_audioBass * 0.26 + u_audioBeat * 0.18) * u_godRays;
          bgComposite += rayCol * rayBands * rayNoise * rayFade * rayPower;
        }
      }

      // Click Shockwave / Bolter Flash lighting on background arches
      if (u_clickFlash > 0.005) {
        vec2 cp = (u_clickPos - 0.5) * vec2(screenAspect, 1.0);
        vec3 bgCFv = vec3(cp - p, 0.32);
        float bgCFd = length(bgCFv);
        float bgCFa = 1.0 / (1.0 + bgCFd * bgCFd * 7.5);
        float bgCFdiff = max(dot(bgN, bgCFv / max(bgCFd, 0.0001)), 0.0);
        vec3 clickCol = mix(u_light2Color, vec3(1.0), 0.22);
        bgComposite += (bgAlbedo * 1.6 + vec3(0.08)) * bgCFdiff * bgCFa * clickCol * u_clickFlash * 2.1;
      }

      // 2. Black Gradient + Drifting Haze BEHIND the Space Marine
      float hazeAmt = clamp(u_haze, 0.0, 2.0);
      float behindGrad = mix(0.24, 1.0, smoothstep(0.02, 0.68, v_uv.y));
      float behindCenterShadow = mix(0.36, 1.0, smoothstep(0.18, 0.85, length((v_uv - vec2(0.5, 0.42)) * vec2(1.15, 1.0))));
      bgComposite *= mix(1.0, behindGrad * behindCenterShadow, min(hazeAmt, 1.35));

      float hazeBack = fbm3(p * 1.9 + vec2(u_time * 0.026, -u_time * 0.009));
      float hazeBackMask = smoothstep(0.28, 0.88, hazeBack) * mix(0.60, 0.22, smoothstep(0.0, 0.8, v_uv.y)) * hazeAmt;
      float lightScatter1 = exp(-length(lp1 - p) * 2.1) * u_intensity;
      float lightScatter2 = exp(-length(lp2 - p) * 2.1) * u_light2Intensity * u_enableSecondary;
      vec3 hazeBackColor = vec3(0.008, 0.010, 0.014)
        + u_lightColor * (0.09 * lightScatter1)
        + u_light2Color * (0.08 * lightScatter2)
        + mix(u_lightColor, mix(u_lightColor, u_light2Color, u_enableSecondary), v_uv.x) * (0.04 * u_bgRimIntensity);
      bgComposite = mix(bgComposite, hazeBackColor, clamp(hazeBackMask * 0.68, 0.0, 0.82));

      // 2b. Giant Depth Clock BEHIND the character (occluded pixel-perfectly by character alpha, shines through Hollow's ribs!)
      if (u_clockEnable > 0.5 && u_clockOpacity > 0.005) {
        vec4 clk = texture2D(u_clockTex, v_uv);
        if (clk.a > 0.002) {
          float cLightBoost = 0.78 + 0.35 * lightScatter1 + 0.30 * lightScatter2 + u_artilleryFlash * 0.35 + u_audioBass * 0.28;
          vec3 clkLit = clk.rgb * cLightBoost;
          bgComposite = mix(bgComposite, clkLit, clamp(clk.a * u_clockOpacity, 0.0, 1.0));
        }
      }

      // 3. Foreground Space Marine (1:1 16:9, normal-mapped + subtle breathing heave)
      vec2 marineUv = coverUv;
      if (u_breathAmt > 0.005) {
        float breathWeight = smoothstep(0.02, 0.52, coverUv.y) * smoothstep(0.96, 0.45, coverUv.y);
        float heaveY = -u_breathPhase * 0.0042 * u_breathAmt * breathWeight;
        float expandX = (coverUv.x - 0.5) * (-u_breathPhase * 0.0055 * u_breathAmt * breathWeight);
        marineUv = clamp(coverUv + vec2(expandX, heaveY), 0.001, 0.999);
      }

      vec4 marineSample = texture2D(u_marineTex, marineUv);
      vec3 mAlbedo = marineSample.rgb;
      vec3 mN = safeNormalize(texture2D(u_marineNormTex, marineUv).rgb * 2.0 - 1.0);
      float mLuma = dot(mAlbedo, vec3(0.299, 0.587, 0.114));

      vec3 mL1v = vec3(lp1 - p, max(u_lightZ, 0.02));
      float mD1 = length(mL1v);
      vec3 mL1 = mL1v / max(mD1, 0.0001);
      float mA1 = 1.0 / (1.0 + (mD1 / r) * (mD1 / r) * 3.6);
      float mDiff1 = max(dot(mN, mL1), 0.0);
      float mNH1 = max(dot(mN, normalize(mL1 + V)), 0.0);
      float mSpec1 = (pow(mNH1, 14.0) * 0.32 + pow(mNH1, 32.0) * 0.22) * u_specular;
      vec3 mSpecTint = mix(vec3(1.0), mAlbedo * 1.45, 0.55) * (0.14 + 0.86 * mLuma);

      vec3 marineLit = mAlbedo * u_ambient
        + (mAlbedo * 1.50 * mDiff1 + mSpecTint * mSpec1) * u_lightColor * (u_intensity * bassLightMul) * mA1;

      if (u_enableSecondary > 0.5) {
        vec3 mL2v = vec3(lp2 - p, max(u_light2Z, 0.02));
        float mD2 = length(mL2v);
        vec3 mL2 = mL2v / max(mD2, 0.0001);
        float mA2 = 1.0 / (1.0 + (mD2 / (r * 1.05)) * (mD2 / (r * 1.05)) * 3.6);
        float mDiff2 = max(dot(mN, mL2), 0.0);
        float mNH2 = max(dot(mN, normalize(mL2 + V)), 0.0);
        float mSpec2 = (pow(mNH2, 14.0) * 0.28 + pow(mNH2, 32.0) * 0.19) * u_specular;
        marineLit += (mAlbedo * 1.50 * mDiff2 + mSpecTint * mSpec2) * u_light2Color * (u_light2Intensity * bassLightMul) * mA2;
      }

      // Cyberpunk City Built-In Neon Lights illuminating the Foreground Character (normal-mapped!)
      if (u_bgLights > 0.5) {
        vec2 cPosL = (vec2(0.24, 0.68) - 0.5) * vec2(screenAspect, 1.0);
        vec2 cPosR = (vec2(0.76, 0.66) - 0.5) * vec2(screenAspect, 1.0);

        vec3 mCLv = vec3(cPosL - p, 0.24);
        float mCLd = length(mCLv);
        vec3 mCLdir = mCLv / max(mCLd, 0.0001);
        float mCLa = 1.0 / (1.0 + mCLd * mCLd * 3.2);
        float mCLdiff = max(dot(mN, mCLdir), 0.0);
        float mCLspec = pow(max(dot(mN, normalize(mCLdir + V)), 0.0), 22.0) * 0.45;

        vec3 mCRv = vec3(cPosR - p, 0.24);
        float mCRd = length(mCRv);
        vec3 mCRdir = mCRv / max(mCRd, 0.0001);
        float mCRa = 1.0 / (1.0 + mCRd * mCRd * 3.2);
        float mCRdiff = max(dot(mN, mCRdir), 0.0);
        float mCRspec = pow(max(dot(mN, normalize(mCRdir + V)), 0.0), 22.0) * 0.45;

        marineLit += ((mAlbedo * 1.35 * mCLdiff + mSpecTint * mCLspec) * cyberCyanCol * mCLa * cyFlickL
                    + (mAlbedo * 1.35 * mCRdiff + mSpecTint * mCRspec) * cyberMagCol  * mCRa * cyFlickR) * 0.95 * cyBass;
      }

      // Eye Lens Emissive + Normal-Mapped Local Point Lights
      if (u_eyeGlow > 0.005) {
        vec3 eyeCol = u_eyeColor;
        float spread = max(u_eyeSpread, 0.25) * (1.0 + u_audioBass * 0.32);
        float invSpread = 1.0 / spread;
        vec2 mCoord = (marineUv - 0.5) * vec2(imageAspect, 1.0);
        vec2 eyeLPos = (u_eyeLPos - 0.5) * vec2(imageAspect, 1.0);
        vec2 eyeRPos = (u_eyeRPos - 0.5) * vec2(imageAspect, 1.0);

        vec3 eLVec = vec3(eyeLPos - mCoord, 0.028);
        float eLDist = length(eLVec);
        vec3 eLDir = eLVec / max(eLDist, 0.0001);
        float eLD = eLDist * invSpread;
        float eLAtten = exp(-eLD * 17.0) / (1.0 + eLD * eLD * 130.0);
        float eLDiff = max(dot(mN, eLDir), 0.0);
        float eLSpec = pow(max(dot(mN, normalize(eLDir + V)), 0.0), 28.0) * 0.65;

        vec3 eRVec = vec3(eyeRPos - mCoord, 0.028);
        float eRDist = length(eRVec);
        vec3 eRDir = eRVec / max(eRDist, 0.0001);
        float eRD = eRDist * invSpread;
        float eRAtten = exp(-eRD * 17.0) / (1.0 + eRD * eRD * 130.0);
        float eRDiff = max(dot(mN, eRDir), 0.0);
        float eRSpec = pow(max(dot(mN, normalize(eRDir + V)), 0.0), 28.0) * 0.65;

        float pulseAmp = clamp(u_eyePulse, 0.0, 1.0) * 0.38;
        float eyePulse = ((1.0 - pulseAmp) + pulseAmp * sin(u_time * 2.1)) * u_eyeFlicker * (1.0 + u_eyeTargetLock * 0.55 + u_audioBass * 0.85 + u_audioBeat * 0.55);

        vec3 eyeBounce = eyeCol * (
          (mAlbedo * 1.85 + vec3(0.06)) * (eLDiff * eLAtten + eRDiff * eRAtten)
          + vec3(eLSpec * eLAtten + eRSpec * eRAtten) * (0.3 + 0.7 * mLuma)
        ) * 2.3 * u_eyeGlow * eyePulse;

        float inHelmetEyeZone = smoothstep(0.14, 0.04, min(eLDist, eRDist));
        float redEyeMask = smoothstep(0.12, 0.34, mAlbedo.r - max(mAlbedo.g, mAlbedo.b)) * inHelmetEyeZone * u_eyeUseRedMask;
        float socketCore = (exp(-eLDist * eLDist * 5200.0) + exp(-eRDist * eRDist * 5200.0)) * (1.0 - u_eyeUseRedMask) * 0.85;
        float haloK = 900.0 * invSpread * invSpread;
        float lensHalo = (exp(-eLDist * eLDist * haloK) + exp(-eRDist * eRDist * haloK)) * 0.26;
        vec3 eyeCoreCol = mix(eyeCol, vec3(1.0), 0.16);

        marineLit += eyeBounce + (eyeCoreCol * (redEyeMask * 1.45 + socketCore) + eyeCol * lensHalo) * u_eyeGlow * eyePulse;
      }

      // Metallic Rim / Fresnel Edge Glint on curved ceramite & Aquila trim
      if (u_fresnelRim > 0.005) {
        float fresnel = pow(clamp(1.0 - max(dot(mN, V), 0.0), 0.0, 1.0), 3.1);
        float topBias = 0.45 + 0.55 * clamp(mN.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 fresnelTint = mix(u_lightColor, mix(u_lightColor, u_light2Color, u_enableSecondary), v_uv.x);
        fresnelTint = mix(fresnelTint, vec3(0.72, 0.80, 0.92), 0.38);
        marineLit += fresnelTint * fresnel * topBias * (0.12 + 0.42 * mLuma) * u_fresnelRim * (1.0 + u_artilleryFlash * 0.9);
      }

      // Backpack Power-Pack Exhaust Vent Glow
      if (u_ventGlow > 0.005) {
        vec2 mUvAspect = (marineUv - 0.5) * vec2(imageAspect, 1.0);
        vec2 ventL = (u_ventLPos - 0.5) * vec2(imageAspect, 1.0);
        vec2 ventR = (u_ventRPos - 0.5) * vec2(imageAspect, 1.0);
        float vLD = length(mUvAspect - ventL);
        float vRD = length(mUvAspect - ventR);
        float ventPulse = 0.86 + 0.14 * sin(u_time * 3.1) + u_audioBass * 0.35;
        float vHeat = (exp(-vLD * 16.0) + exp(-vRD * 16.0)) * ventPulse * u_ventGlow;
        vec3 ventCol = u_light2Color;
        marineLit += ventCol * (mAlbedo * 0.8 + vec3(0.28)) * vHeat * 0.55;
        bgComposite += ventCol * (exp(-vLD * 11.0) + exp(-vRD * 11.0)) * ventPulse * u_ventGlow * 0.22;
      }

      // Distant Artillery top-back silhouette glint on the Space Marine
      if (u_artilleryFlash > 0.005) {
        vec3 artMDir = normalize(vec3((u_artilleryX - v_uv.x) * 1.4, 0.85, 0.18));
        float artMRim = pow(max(dot(mN, artMDir), 0.0), 2.5) * pow(1.0 - max(mN.z, 0.0), 1.4);
        vec3 artMCol = mix(u_light2Color, vec3(1.0), 0.18);
        marineLit += artMCol * (mAlbedo * 1.2 + vec3(0.18)) * artMRim * u_artilleryFlash * 1.15;
      }

      // Click Shockwave / Bolter Muzzle Flash on the Space Marine
      if (u_clickFlash > 0.005) {
        vec2 cp = (u_clickPos - 0.5) * vec2(screenAspect, 1.0);
        vec3 mCFv = vec3(cp - p, 0.18);
        float mCFd = length(mCFv);
        vec3 mCFdir = mCFv / max(mCFd, 0.0001);
        float mCFa = 1.0 / (1.0 + mCFd * mCFd * 5.2);
        float mCFdiff = max(dot(mN, mCFdir), 0.0);
        float mCFspec = pow(max(dot(mN, normalize(mCFdir + V)), 0.0), 32.0) * 1.4;
        vec3 mClickCol = mix(u_light2Color, vec3(1.0), 0.22);
        marineLit += (mAlbedo * 1.8 * mCFdiff + vec3(mCFspec)) * mClickCol * mCFa * u_clickFlash * 2.8;
      }

      vec3 sceneColor = mix(bgComposite, marineLit, marineSample.a) + churchRayOverlay;

      // Subtle Chromatic Aberration near outer corners (grimdark lens optics)
      if (u_filmGrain > 0.005) {
        vec2 caOffset = (v_uv - 0.5);
        float edgeDist = dot(caOffset, caOffset);
        if (edgeDist > 0.08) {
          vec2 caShift = caOffset * 0.0045 * clamp(u_filmGrain, 0.0, 2.0);
          float rShift = texture2D(u_bgTex, clamp(bgUv + caShift, 0.001, 0.999)).r;
          float bShift = texture2D(u_bgTex, clamp(bgUv - caShift, 0.001, 0.999)).b;
          float caMix = clamp((edgeDist - 0.08) * 1.4, 0.0, 0.35) * (1.0 - marineSample.a * 0.75);
          sceneColor.r = mix(sceneColor.r, max(sceneColor.r, rShift * 0.35), caMix);
          sceneColor.b = mix(sceneColor.b, max(sceneColor.b, bShift * 0.35), caMix);
        }
      }

      // 4. Black Gradient + Drifting Haze IN FRONT of the Space Marine
      float bottomFade = smoothstep(0.0, 0.30, v_uv.y);
      float radialVignette = 1.0 - smoothstep(0.48, 1.12, length((v_uv - vec2(0.5, 0.48)) * vec2(1.02, 1.12)));
      float frontDarkMask = mix(1.0, mix(0.12, 1.0, bottomFade) * mix(0.35, 1.0, radialVignette), min(hazeAmt, 1.4));
      sceneColor *= frontDarkMask;

      float hazeFront = fbm3(p * 2.6 + vec2(-u_time * 0.034, u_time * 0.012) + vec2(3.7, 1.4));
      float frontBand = smoothstep(0.38, 0.90, hazeFront) * mix(0.55, 0.14, smoothstep(0.05, 0.75, v_uv.y)) * hazeAmt;
      vec3 hazeFrontColor = vec3(0.010, 0.012, 0.016)
        + u_lightColor * (0.06 * lightScatter1)
        + u_light2Color * (0.055 * lightScatter2);
      sceneColor = mix(sceneColor, hazeFrontColor, clamp(frontBand * 0.46, 0.0, 0.62));

      sceneColor = sceneColor / (1.0 + sceneColor * 0.14);
      gl_FragColor = vec4(clamp(sceneColor, 0.0, 1.0), 1.0);
    }
  `;

  function safeFloat(val, fallback) {
    const n = parseFloat(val);
    return Number.isFinite(n) ? n : fallback;
  }

  function hexToRgb(hex) {
    if (typeof hex !== 'string') return [1.0, 0.7, 0.4];
    const clean = hex.replace('#', '').trim();
    const full = clean.length === 3
      ? clean.split('').map(c => c + c).join('')
      : clean.padStart(6, '0').slice(0, 6);
    const num = parseInt(full, 16);
    if (Number.isNaN(num)) return [1.0, 0.7, 0.4];
    return [
      ((num >> 16) & 255) / 255,
      ((num >> 8) & 255) / 255,
      (num & 255) / 255
    ];
  }

  function makeShapeStamp(rgbArr, shapeType, variant) {
    const size = 28;
    const half = size * 0.5;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    const r = Math.round(rgbArr[0] * 255);
    const g = Math.round(rgbArr[1] * 255);
    const b = Math.round(rgbArr[2] * 255);

    if (shapeType === 1) {
      // Ash Flakes: organic irregular jagged shard, rotated by variant
      ctx.save();
      ctx.translate(half, half);
      ctx.rotate((variant * 0.78) + 0.25);
      ctx.scale(1.15, 0.62 + (variant % 2) * 0.18);
      ctx.beginPath();
      const pts = [
        [-9, -3], [-4, -8], [4, -7], [10, -1], [7, 6], [0, 8], [-7, 5]
      ];
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) {
        const jitter = ((i * 7 + variant * 13) % 5 - 2) * 0.6;
        ctx.lineTo(pts[i][0] + jitter, pts[i][1] - jitter);
      }
      ctx.closePath();
      const grad = ctx.createRadialGradient(0, 0, 1, 0, 0, 11);
      grad.addColorStop(0.0, `rgba(${r},${g},${b},0.95)`);
      grad.addColorStop(0.75, `rgba(${r},${g},${b},0.72)`);
      grad.addColorStop(1.0, `rgba(${r},${g},${b},0.0)`);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    } else if (shapeType === 2) {
      // Snowflakes: 6-pointed crystalline star
      ctx.save();
      ctx.translate(half, half);
      ctx.rotate(variant * 0.26);
      const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 11);
      glow.addColorStop(0.0, `rgba(${r},${g},${b},0.7)`);
      glow.addColorStop(1.0, `rgba(${r},${g},${b},0.0)`);
      ctx.fillStyle = glow;
      ctx.fillRect(-half, -half, size, size);

      ctx.strokeStyle = `rgba(${r},${g},${b},0.95)`;
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      for (let arm = 0; arm < 6; arm++) {
        ctx.save();
        ctx.rotate((arm * Math.PI) / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -10);
        ctx.moveTo(0, -5.5);
        ctx.lineTo(-2.8, -8.2);
        ctx.moveTo(0, -5.5);
        ctx.lineTo(2.8, -8.2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    } else {
      // Soft Orbs / Sparks core
      const grad = ctx.createRadialGradient(half, half, 0, half, half, half - 1);
      grad.addColorStop(0.0, `rgba(${r},${g},${b},0.96)`);
      grad.addColorStop(0.45, `rgba(${r},${g},${b},0.52)`);
      grad.addColorStop(1.0, `rgba(${r},${g},${b},0.0)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }
    return c;
  }

  function rebuildParticleStamps() {
    const shape = state.particleShape;
    const keys = [
      ['snow', [0.88, 0.93, 1.0]],
      ['ember', [1.0, 0.46, 0.14]],
      ['light1', state.lightColorRgb],
      ['light2', state.secondaryColorRgb],
      ['eye', state.eyeGlowColorRgb]
    ];
    for (let k = 0; k < keys.length; k++) {
      const name = keys[k][0];
      const rgb = keys[k][1];
      stamps[name] = [];
      for (let v = 0; v < 4; v++) {
        stamps[name].push(makeShapeStamp(rgb, shape, v));
      }
    }
    strokeCss.light1 = state.lightColor;
    strokeCss.light2 = state.secondaryColor;
    strokeCss.eye = state.eyeGlowColor;
    rebuildFxStamps();
  }

  function makeRadialStamp(rgb, size, innerAlpha, midStop) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    const half = size * 0.5;
    const r = Math.round(rgb[0] * 255);
    const g = Math.round(rgb[1] * 255);
    const b = Math.round(rgb[2] * 255);
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0.0, `rgba(${r},${g},${b},${innerAlpha})`);
    grad.addColorStop(midStop, `rgba(${r},${g},${b},${(innerAlpha * 0.42).toFixed(3)})`);
    grad.addColorStop(1.0, `rgba(${r},${g},${b},0.0)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    return c;
  }

  function rebuildFxStamps() {
    fxStamps.smoke = makeRadialStamp([0.78, 0.82, 0.88], 64, 0.38, 0.48);
    fxStamps.bokehSnow = makeRadialStamp([0.85, 0.90, 0.98], 48, 0.52, 0.55);
    fxStamps.bokehL1 = makeRadialStamp(state.lightColorRgb, 48, 0.58, 0.55);
    fxStamps.bokehL2 = makeRadialStamp(state.secondaryColorRgb, 48, 0.58, 0.55);
  }

  function initBokehFlakes() {
    bokehFlakes.length = 0;
    for (let i = 0; i < MAX_BOKEH; i++) {
      bokehFlakes.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.035,
        vy: -(0.045 + Math.random() * 0.065),
        size: 16 + Math.random() * 28,
        alpha: 0.10 + Math.random() * 0.18,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function spawnSmokePuff(x, y, vx, vy, size, maxLife, alpha, tint) {
    if (smokePuffs.length >= MAX_SMOKE) {
      smokePuffs.shift();
    }
    smokePuffs.push({
      x, y, vx, vy,
      size,
      growRate: size * (0.45 + Math.random() * 0.45),
      life: maxLife,
      maxLife,
      alpha,
      tint: tint || 'smoke',
      phase: Math.random() * Math.PI * 2
    });
  }

  function spawnSparkBurst(sx, sy, count, speedScale) {
    for (let i = 0; i < count; i++) {
      if (armorSparks.length >= MAX_SPARKS) armorSparks.shift();
      const ang = Math.random() * Math.PI * 2;
      const spd = (0.08 + Math.random() * 0.22) * (speedScale || 1.0);
      armorSparks.push({
        x: sx,
        y: sy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd + 0.04,
        life: 0.18 + Math.random() * 0.34,
        maxLife: 0.52,
        hot: Math.random() < 0.7
      });
    }
  }

  function triggerClickShockwave(nx, ny) {
    if (!state.clickShockwave) return;
    fx.clickX = nx;
    fx.clickY = ny;
    fx.clickFlash = 1.0;
    fx.clickRingRadius = 0.015;
    fx.clickRingAlpha = 0.72;
    spawnSparkBurst(nx, ny, 10, 1.35);

    const aspect = pCanvasW / Math.max(pCanvasH, 1);
    const activeCount = Math.max(0, Math.min(MAX_PARTICLES, Math.round(state.particleCount)));
    for (let i = 0; i < activeCount; i++) {
      const p = particles[i];
      const dx = (p.x - nx) * aspect;
      const dy = p.y - ny;
      const distSq = dx * dx + dy * dy;
      if (distSq < 0.085 && distSq > 0.00001) {
        const dist = Math.sqrt(distSq);
        const kick = (1.0 - dist / 0.29) * 0.38;
        if (p.stuck && dist < 0.17) {
          releaseStuck(p);
          p.stickCooldown = 0.75;
        }
        p.vx += (dx / dist) * kick;
        p.vy += (dy / dist) * kick;
      }
    }
  }

  function updateAtmosphereState(dt, timeSec) {
    // 1. Audio-reactive bass envelope (fast attack, smooth release) & kick transient detection
    const audioEnabled = !!state.audioReactive;
    const audioSens = Math.max(0, state.audioSensitivity / 100);
    const scaledRaw = audioEnabled ? Math.min(2.0, fx.audioBassRaw * audioSens) : 0;

    // Fast attack on kick hits, smooth decay between beats
    const envRate = scaledRaw > fx.audioBass ? 28.0 : 7.5;
    fx.audioBass += (scaledRaw - fx.audioBass) * Math.min(1.0, dt * envRate);
    // Rolling average to isolate punchy kick transients
    fx.audioBassAvg += (scaledRaw - fx.audioBassAvg) * Math.min(1.0, dt * 2.8);
    const beatDelta = Math.max(0, scaledRaw - fx.audioBassAvg * 1.12);
    if (beatDelta > fx.audioBeat) {
      fx.audioBeat = Math.min(1.6, beatDelta * 1.65);
    } else {
      fx.audioBeat *= Math.exp(-dt * 10.5);
      if (fx.audioBeat < 0.004) fx.audioBeat = 0;
    }

    // Subtle micro camera/armor bass thump
    const shakeAmt = audioEnabled ? Math.max(0, state.bassShake / 100) : 0;
    if (shakeAmt > 0.01 && fx.audioBeat > 0.05) {
      const mag = Math.min(0.012, fx.audioBeat * 0.0055 * shakeAmt);
      fx.bassShakeX = (Math.random() - 0.5) * 2.0 * mag;
      fx.bassShakeY = (Math.random() - 0.5) * 2.0 * mag;
    } else {
      fx.bassShakeX *= Math.exp(-dt * 18.0);
      fx.bassShakeY *= Math.exp(-dt * 18.0);
    }

    if (fx.audioArtilleryCooldown > 0) fx.audioArtilleryCooldown -= dt;
    if (fx.audioSparkCooldown > 0) fx.audioSparkCooldown -= dt;

    const activeChar = getActiveChar();
    const charSites = activeChar.damageSites || DAMAGE_SITES;

    // Extra battle-damage sparks on strong bass kicks
    if (audioEnabled && fx.audioBeat > 0.36 && fx.audioSparkCooldown <= 0 && state.armorSparks > 5) {
      const site = charSites[(Math.random() * charSites.length) | 0];
      const pos = coverUvToScreen(site[0], site[1]);
      spawnSparkBurst(pos[0], pos[1], 3 + ((Math.random() * 4) | 0), 0.95);
      fx.audioSparkCooldown = 0.28;
    }

    // 2. Distant Artillery / Orbital Flashes
    const artAmt = Math.max(0, state.artilleryFlash / 100);
    if (artAmt > 0.01) {
      fx.artilleryTimer -= dt;
      if (audioEnabled && (fx.audioBeat > 0.34 || fx.audioBass > 0.65) && fx.audioArtilleryCooldown <= 0) {
        fx.artilleryFlash = Math.max(fx.artilleryFlash, Math.min(1.35, 0.55 + fx.audioBass * 0.65 + fx.audioBeat * 0.45));
        fx.artilleryX = Math.random() < 0.5 ? (0.12 + Math.random() * 0.24) : (0.64 + Math.random() * 0.24);
        fx.audioArtilleryCooldown = 0.75;
      }
      if (fx.artilleryTimer <= 0) {
        fx.artilleryFlash = 0.65 + Math.random() * 0.45;
        fx.artillerySubFlash = Math.random() < 0.55 ? (0.18 + Math.random() * 0.16) : 0;
        fx.artilleryX = Math.random() < 0.5 ? (0.08 + Math.random() * 0.28) : (0.64 + Math.random() * 0.28);
        fx.artilleryTimer = 6.0 + Math.random() * 11.0;
      }
      if (fx.artillerySubFlash > 0) {
        fx.artillerySubFlash -= dt;
        if (fx.artillerySubFlash <= 0) {
          fx.artilleryFlash = Math.max(fx.artilleryFlash, 0.45 + Math.random() * 0.35);
        }
      }
      fx.artilleryFlash *= Math.exp(-dt * 4.4);
      if (fx.artilleryFlash < 0.004) fx.artilleryFlash = 0;
    } else {
      fx.artilleryFlash = 0;
    }

    // 3. Space Marine Breathing Cycle (4.8s period) + Vox-Grille Breath Vapor on exhale
    const breathSin = Math.sin(timeSec * ((Math.PI * 2) / 4.8));
    fx.breathPhase = breathSin * 0.5 + 0.5;
    const isExhaling = breathSin < fx.prevBreathSin && breathSin < 0.25 && breathSin > -0.85;
    fx.prevBreathSin = breathSin;

    const vaporAmt = Math.max(0, state.breathVapor / 100);
    if (vaporAmt > 0.02 && isExhaling) {
      fx.breathEmitAccum += dt;
      if (fx.breathEmitAccum >= 0.16) {
        fx.breathEmitAccum = 0;
        const vox = coverUvToScreen(activeChar.vox[0], activeChar.vox[1]);
        const side = (Math.random() - 0.5) * 0.012;
        spawnSmokePuff(
          vox[0] + side,
          vox[1] + (Math.random() - 0.5) * 0.006,
          (Math.random() - 0.5) * 0.028 + fx.gustStrength * fx.gustDir * 0.06,
          0.014 + Math.random() * 0.018,
          18 + Math.random() * 16,
          1.8 + Math.random() * 0.9,
          0.22 * vaporAmt,
          'breath'
        );
      }
    }

    // 4. Backpack Power-Pack Vent Steam
    const ventAmt = Math.max(0, state.ventGlow / 100);
    if (ventAmt > 0.02) {
      fx.ventEmitAccum += dt;
      if (fx.ventEmitAccum >= 0.34) {
        fx.ventEmitAccum = 0;
        const isLeft = Math.random() < 0.5;
        const vp = isLeft ? activeChar.ventL : activeChar.ventR;
        const ventPos = coverUvToScreen(vp[0], vp[1]);
        spawnSmokePuff(
          ventPos[0] + (Math.random() - 0.5) * 0.014,
          ventPos[1],
          (isLeft ? -0.014 : 0.014) + (Math.random() - 0.5) * 0.015 + fx.gustStrength * fx.gustDir * 0.07,
          0.026 + Math.random() * 0.022,
          20 + Math.random() * 18,
          2.1 + Math.random() * 1.1,
          0.18 * ventAmt,
          'vent'
        );
      }
    }

    // 5. Drifting Censer Smoke / Incense Plumes from bottom corners
    const censerAmt = Math.max(0, state.censerSmoke / 100);
    if (censerAmt > 0.02) {
      fx.censerEmitAccum += dt;
      if (fx.censerEmitAccum >= 0.48) {
        fx.censerEmitAccum = 0;
        const fromLeft = Math.random() < 0.5;
        spawnSmokePuff(
          fromLeft ? (0.04 + Math.random() * 0.16) : (0.80 + Math.random() * 0.16),
          -0.02,
          (fromLeft ? 0.012 : -0.012) + (Math.random() - 0.5) * 0.014 + fx.gustStrength * fx.gustDir * 0.05,
          0.024 + Math.random() * 0.020,
          75 + Math.random() * 65,
          5.0 + Math.random() * 3.0,
          0.17 * censerAmt,
          'censer'
        );
      }
    }

    // 6. Battle-Damage Armor Micro-Sparks
    const sparkAmt = Math.max(0, state.armorSparks / 100);
    if (sparkAmt > 0.02) {
      fx.sparkTimer -= dt;
      if (fx.sparkTimer <= 0) {
        const site = charSites[(Math.random() * charSites.length) | 0];
        const pos = coverUvToScreen(site[0], site[1]);
        spawnSparkBurst(pos[0], pos[1], 2 + ((Math.random() * 4) | 0), 0.72);
        fx.sparkTimer = (1.6 + Math.random() * 4.5) / Math.max(0.35, sparkAmt);
      }
    }

    // 7. Eye Lens Auspex Flicker + Cursor Target-Lock Surge
    if (state.eyeEffects) {
      fx.eyeFlickerTimer -= dt;
      if (fx.eyeFlickerTimer <= 0) {
        fx.eyeFlicker = 0.58 + Math.random() * 0.25;
        fx.eyeFlickerTimer = 2.8 + Math.random() * 6.5;
      } else {
        fx.eyeFlicker += (1.0 - fx.eyeFlicker) * Math.min(1.0, dt * 18.0);
      }
      const eyeMid = coverUvToScreen((activeChar.eyeL[0] + activeChar.eyeR[0]) * 0.5, (activeChar.eyeL[1] + activeChar.eyeR[1]) * 0.5);
      const edx = state.currentX - eyeMid[0];
      const edy = state.currentY - eyeMid[1];
      const eDist = Math.sqrt(edx * edx + edy * edy);
      const lockTarget = eDist < 0.20 ? (1.0 - eDist / 0.20) : 0;
      fx.eyeTargetLock += (lockTarget - fx.eyeTargetLock) * Math.min(1.0, dt * 4.5);
    } else {
      fx.eyeFlicker = 1.0;
      fx.eyeTargetLock = 0;
    }

    // 8. Periodic Wind Gust Cycles
    const gustAmt = Math.max(0, state.windGusts / 100);
    if (gustAmt > 0.02) {
      fx.gustTimer -= dt;
      if (fx.gustTimer <= 0) {
        fx.gustActive = 2.8 + Math.random() * 2.4;
        fx.gustDir = Math.random() < 0.65 ? 1 : -1;
        fx.gustTimer = 11.0 + Math.random() * 9.0;
      }
      if (fx.gustActive > 0) {
        fx.gustActive -= dt;
        const targetGust = Math.min(1.0, fx.gustActive * 0.8) * gustAmt;
        fx.gustStrength += (targetGust - fx.gustStrength) * Math.min(1.0, dt * 2.2);
      } else {
        fx.gustStrength *= Math.exp(-dt * 1.8);
      }
    } else {
      fx.gustStrength = 0;
    }

    // 9. Click Shockwave Flash & Expanding Ring
    if (fx.clickFlash > 0.002) {
      fx.clickFlash *= Math.exp(-dt * 9.5);
      if (fx.clickFlash < 0.002) fx.clickFlash = 0;
    }
    if (fx.clickRingAlpha > 0.004) {
      fx.clickRingRadius += dt * 0.72;
      fx.clickRingAlpha *= Math.exp(-dt * 5.2);
      if (fx.clickRingAlpha < 0.004) fx.clickRingAlpha = 0;
    }
  }

  function drawAtmosphereFx(dt, timeSec) {
    if (!pCtx) return;
    const aspect = pCanvasW / Math.max(pCanvasH, 1);
    const cx = state.currentX;
    const cy = state.currentY;
    const l2x = 1.0 - cx;
    const l2y = 1.0 - cy;
    const int1 = state.lightIntensity / 100;
    const int2 = state.enableSecondary ? (state.secondaryIntensity / 100) : 0;

    // 1. Smoke, Breath Vapor & Vent Steam Puffs
    const smokeImg = fxStamps.smoke;
    if (smokeImg && smokePuffs.length > 0) {
      for (let i = smokePuffs.length - 1; i >= 0; i--) {
        const s = smokePuffs[i];
        s.life -= dt;
        if (s.life <= 0) {
          smokePuffs.splice(i, 1);
          continue;
        }
        const t = 1.0 - s.life / s.maxLife;
        s.x += (s.vx + Math.sin(timeSec * 1.4 + s.phase) * 0.012) * dt;
        s.y += s.vy * dt;
        const curSize = (s.size + s.growRate * t) * (pCanvasH / 720);
        const env = Math.sin(Math.min(1.0, t) * Math.PI);
        const dx1 = (s.x - cx) * aspect;
        const dy1 = s.y - cy;
        const g1 = Math.exp(-(dx1 * dx1 + dy1 * dy1) * 3.2) * int1;
        const dx2 = (s.x - l2x) * aspect;
        const dy2 = s.y - l2y;
        const g2 = int2 > 0 ? Math.exp(-(dx2 * dx2 + dy2 * dy2) * 3.2) * int2 : 0;
        const lit = Math.min(1.0, (s.tint === 'breath' ? 0.36 : 0.22) + g1 * 0.45 + g2 * 0.38 + fx.artilleryFlash * 0.3);
        const alpha = Math.min(0.65, s.alpha * env * lit);
        if (alpha > 0.008) {
          pCtx.globalAlpha = alpha;
          const sx = s.x * pCanvasW;
          const sy = (1.0 - s.y) * pCanvasH;
          pCtx.drawImage(smokeImg, sx - curSize * 0.5, sy - curSize * 0.5, curSize, curSize);
        }
      }
    }

    // 2. Battle-Damage Armor Micro-Sparks
    if (armorSparks.length > 0) {
      pCtx.lineCap = 'round';
      for (let i = armorSparks.length - 1; i >= 0; i--) {
        const sp = armorSparks[i];
        sp.life -= dt;
        if (sp.life <= 0) {
          armorSparks.splice(i, 1);
          continue;
        }
        const px = sp.x;
        const py = sp.y;
        sp.vy -= 0.48 * dt;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        const a = Math.min(1.0, (sp.life / sp.maxLife) * 1.4);
        pCtx.globalAlpha = a;
        pCtx.strokeStyle = sp.hot ? strokeCss.light2 : 'rgb(255,242,242)';
        pCtx.lineWidth = sp.hot ? 1.8 : 1.3;
        pCtx.beginPath();
        pCtx.moveTo(px * pCanvasW, (1.0 - py) * pCanvasH);
        pCtx.lineTo(sp.x * pCanvasW, (1.0 - sp.y) * pCanvasH);
        pCtx.stroke();
      }
    }

    // 3. Foreground Out-of-Focus Bokeh Flakes
    const bokehAmt = Math.max(0, state.bokehFlakes / 100);
    if (bokehAmt > 0.02 && fxStamps.bokehSnow) {
      const speedMul = Math.max(0.2, state.particleSpeed / 100);
      const count = Math.min(bokehFlakes.length, Math.round(MAX_BOKEH * Math.min(1.5, bokehAmt)));
      for (let i = 0; i < count; i++) {
        const b = bokehFlakes[i];
        b.x += (b.vx + Math.sin(timeSec * 0.9 + b.phase) * 0.018 + fx.gustStrength * fx.gustDir * 0.16) * dt * speedMul;
        b.y += b.vy * dt * speedMul;
        if (b.y < -0.08) { b.y = 1.08; b.x = Math.random(); }
        if (b.x > 1.08) b.x = -0.06;
        if (b.x < -0.08) b.x = 1.06;

        const dx1 = (b.x - cx) * aspect;
        const dy1 = b.y - cy;
        const g1 = Math.exp(-(dx1 * dx1 + dy1 * dy1) * 3.8) * int1;
        const dx2 = (b.x - l2x) * aspect;
        const dy2 = b.y - l2y;
        const g2 = int2 > 0 ? Math.exp(-(dx2 * dx2 + dy2 * dy2) * 3.8) * int2 : 0;
        const glow = Math.min(0.85, 0.08 + g1 * 0.45 + g2 * 0.40 + fx.artilleryFlash * 0.25);
        const alpha = Math.min(0.45, b.alpha * bokehAmt * glow);
        if (alpha > 0.01) {
          let stamp = fxStamps.bokehSnow;
          if (g1 > 0.20 && g1 >= g2) stamp = fxStamps.bokehL1;
          else if (g2 > 0.20 && g2 > g1) stamp = fxStamps.bokehL2;
          const sz = b.size * (pCanvasH / 720);
          pCtx.globalAlpha = alpha;
          pCtx.drawImage(stamp, b.x * pCanvasW - sz * 0.5, (1.0 - b.y) * pCanvasH - sz * 0.5, sz, sz);
        }
      }
    }

    // 4. Click Shockwave Expanding Concussive Ring
    if (fx.clickRingAlpha > 0.005) {
      const rPx = fx.clickRingRadius * Math.min(pCanvasW, pCanvasH);
      pCtx.globalAlpha = fx.clickRingAlpha * 0.45;
      pCtx.strokeStyle = strokeCss.light2;
      pCtx.lineWidth = Math.max(1.2, 3.2 * fx.clickRingAlpha);
      pCtx.beginPath();
      pCtx.arc(fx.clickX * pCanvasW, (1.0 - fx.clickY) * pCanvasH, rPx, 0, Math.PI * 2);
      pCtx.stroke();
    }

    pCtx.globalAlpha = 1.0;
  }

  function decodeB64Bytes(b64) {
    const binStr = atob(b64);
    const len = binStr.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binStr.charCodeAt(i);
    }
    return bytes;
  }

  function initSurfaceGrid() {
    if (!window.WH_SURFACE_GRID) return;
    try {
      const sg = window.WH_SURFACE_GRID;
      surfaceData.w = sg.w || 224;
      surfaceData.h = sg.h || 126;
      surfaceData.stride = sg.stride || 4;
      surfaceData.layers = {};
      if (sg.layers) {
        Object.keys(sg.layers).forEach((k) => {
          surfaceData.layers[k] = decodeB64Bytes(sg.layers[k]);
        });
        surfaceData.ready = true;
      }
    } catch (e) {
      console.error('Failed to decode surface grid:', e);
    }
  }

  function screenToCoverUv(sx, sy) {
    const w = pCanvasW || 1280;
    const h = pCanvasH || 720;
    const screenAspect = w / Math.max(h, 1);
    const imageAspect = imageWidth / Math.max(imageHeight, 1);
    let u = sx;
    let v = sy;
    if (screenAspect > imageAspect) {
      const scale = imageAspect / screenAspect;
      v = (sy - 0.5) * scale + 0.5;
    } else {
      const scale = screenAspect / imageAspect;
      u = (sx - 0.5) * scale + 0.5;
    }
    return [u, v];
  }

  function sampleSurfaceGrid(key, u, v) {
    const data = surfaceData.layers[key];
    if (!surfaceData.ready || !data || u < 0 || u > 1 || v < 0 || v > 1) {
      _sampleOut.alpha = 0;
      _sampleOut.nx = 0;
      _sampleOut.ny = 0;
      _sampleOut.nz = 1;
      return _sampleOut;
    }
    const w = surfaceData.w;
    const h = surfaceData.h;
    const stride = surfaceData.stride;

    // Bilinear interpolation eliminates coarse grid stair-stepping
    const fx = Math.min(w - 1, Math.max(0, u * (w - 1)));
    const fy = Math.min(h - 1, Math.max(0, v * (h - 1)));
    const x0 = fx | 0;
    const y0 = fy | 0;
    const x1 = x0 < w - 1 ? x0 + 1 : x0;
    const y1 = y0 < h - 1 ? y0 + 1 : y0;
    const tx = fx - x0;
    const ty = fy - y0;
    const w00 = (1 - tx) * (1 - ty);
    const w10 = tx * (1 - ty);
    const w01 = (1 - tx) * ty;
    const w11 = tx * ty;

    const i00 = (y0 * w + x0) * stride;
    const i10 = (y0 * w + x1) * stride;
    const i01 = (y1 * w + x0) * stride;
    const i11 = (y1 * w + x1) * stride;

    const alpha = (data[i00] * w00 + data[i10] * w10 + data[i01] * w01 + data[i11] * w11) / 255;
    let nx = ((data[i00 + 1] * w00 + data[i10 + 1] * w10 + data[i01 + 1] * w01 + data[i11 + 1] * w11) / 255) * 2 - 1;
    let ny = ((data[i00 + 2] * w00 + data[i10 + 2] * w10 + data[i01 + 2] * w01 + data[i11 + 2] * w11) / 255) * 2 - 1;
    let nz = ((data[i00 + 3] * w00 + data[i10 + 3] * w10 + data[i01 + 3] * w01 + data[i11 + 3] * w11) / 255) * 2 - 1;

    const len = Math.sqrt(nx * nx + ny * ny + nz * nz);
    if (len > 0.0001) {
      nx /= len;
      ny /= len;
      nz /= len;
    } else {
      nx = 0; ny = 0; nz = 1;
    }
    _sampleOut.alpha = alpha;
    _sampleOut.nx = nx;
    _sampleOut.ny = ny;
    _sampleOut.nz = nz;
    return _sampleOut;
  }

  function releaseStuck(p) {
    if (p.stuck && p.occIdx >= 0 && stuckGrid[p.occIdx] > 0) {
      stuckGrid[p.occIdx]--;
    }
    p.stuck = false;
    p.occIdx = -1;
  }

  function coverUvToScreen(u, v) {
    const w = pCanvasW || 1280;
    const h = pCanvasH || 720;
    const screenAspect = w / Math.max(h, 1);
    const imageAspect = imageWidth / Math.max(imageHeight, 1);
    let sx = u;
    let sy = v;
    if (screenAspect > imageAspect) {
      const scale = screenAspect / imageAspect;
      sy = (v - 0.5) * scale + 0.5;
    } else {
      const scale = imageAspect / screenAspect;
      sx = (u - 0.5) * scale + 0.5;
    }
    return [sx, sy];
  }

  function resetParticle(p, respawnEdge) {
    const isForeground = Math.random() < 0.68;
    const bh = state.particleBehavior;

    if (respawnEdge) {
      if (bh === 1) {
        // Rising embers spawn at bottom
        p.x = Math.random();
        p.y = -0.02 - Math.random() * 0.10;
      } else if (bh === 2) {
        // Windstorm spawns on top or left edge
        if (Math.random() < 0.55) {
          p.x = -0.02 - Math.random() * 0.08;
          p.y = Math.random();
        } else {
          p.x = Math.random();
          p.y = 1.02 + Math.random() * 0.08;
        }
      } else if (bh === 3) {
        // Zero-G drift spawns anywhere near edges
        p.x = Math.random();
        p.y = Math.random();
      } else {
        // Falling snow/ash spawns at top
        p.x = Math.random();
        p.y = 1.01 + Math.random() * 0.14;
      }
    } else {
      p.x = Math.random();
      p.y = Math.random();
    }

    p.vx = (Math.random() - 0.5) * 0.02;
    p.vy = bh === 1 ? (0.03 + Math.random() * 0.055) : -(0.026 + Math.random() * 0.052);
    p.size = isForeground ? (2.0 + Math.random() * 4.4) : (1.5 + Math.random() * 2.6);
    p.alpha = 0.24 + Math.random() * 0.56;
    p.phase = Math.random() * Math.PI * 2;
    p.heat = Math.random();
    p.variant = (Math.random() * 4) | 0;
    p.depthLayer = isForeground ? 1.0 : 0.0;
    releaseStuck(p);
    p.stuckOnMarine = true;
    p.nx = 0;
    p.ny = 1;
    p.nz = 0;
    p.stuckTimer = 0;
    p.stuckMaxTime = 7.0;
    p.stickCooldown = 0;
  }

  function initParticles() {
    stuckGrid.fill(0);
    particles.length = 0;
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = { stuck: false, occIdx: -1 };
      resetParticle(p, false);
      particles.push(p);
    }
  }

  function drawClockTextToCtx(ctx, w, h, isOutline) {
    ctx.clearRect(0, 0, w, h);
    if (!state.clockEnable) return;

    const now = new Date();
    let hrs = now.getHours();
    let ampm = '';
    if (!state.clock24h) {
      ampm = hrs >= 12 ? 'PM' : 'AM';
      hrs = hrs % 12;
      if (hrs === 0) hrs = 12;
    }
    const hh = String(hrs).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');

    const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
    const daysShort = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const dayFull = days[now.getDay()];
    const dayShort = daysShort[now.getDay()];
    const mon = months[now.getMonth()];
    const dd = String(now.getDate()).padStart(2, '0');
    const yyyy = String(now.getFullYear());

    const fontStack = CLOCK_FONTS[state.clockFont] || CLOCK_FONTS.zeus_borne;
    const sizeScale = Math.max(0.4, Math.min(2.2, state.clockSize / 100));
    const cx = w * 0.5;
    const cy = h * Math.max(0.10, Math.min(0.90, state.clockY / 100));
    const layout = state.clockLayout || 'time_date';

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (isOutline) {
      ctx.strokeStyle = state.clockOutlineColor || '#f3dcc7';
      ctx.lineWidth = Math.max(0.5, state.clockOutlineWidth) * (w / 1344);
      ctx.lineJoin = 'round';
      ctx.miterLimit = 2;
    } else {
      ctx.fillStyle = state.clockColor || '#f3dcc7';
    }

    const paint = (text, x, y, pxSize) => {
      ctx.font = `${Math.round(pxSize)}px ${fontStack}`;
      if (isOutline) {
        ctx.strokeText(text, x, y);
      } else {
        ctx.fillText(text, x, y);
      }
    };

    const basePx = h * 0.34 * sizeScale;
    const subPx = Math.max(16, basePx * 0.16);

    if (layout === 'time_only') {
      const mainStr = ampm ? `${hh}:${mm} ${ampm}` : `${hh}:${mm}`;
      paint(mainStr, cx, cy, basePx);
    } else if (layout === 'time_seconds') {
      const mainStr = ampm ? `${hh}:${mm}:${ss} ${ampm}` : `${hh}:${mm}:${ss}`;
      paint(mainStr, cx, cy, basePx * 0.78);
    } else if (layout === 'stacked_monolith') {
      const stackPx = basePx * 0.92;
      paint(hh, cx, cy - stackPx * 0.42, stackPx);
      paint(mm, cx, cy + stackPx * 0.42, stackPx);
      paint(`${dayShort}  •  ${mon} ${dd}`, cx, cy + stackPx * 0.96, subPx * 0.95);
    } else if (layout === 'editorial_full') {
      paint(dayFull, cx, cy - basePx * 0.54, subPx * 1.15);
      const mainStr = ampm ? `${hh}:${mm} ${ampm}` : `${hh}:${mm}`;
      paint(mainStr, cx, cy, basePx * 0.96);
      paint(`${dd}  ${mon}  ${yyyy}`, cx, cy + basePx * 0.54, subPx * 1.05);
    } else {
      // time_date (default)
      const mainStr = ampm ? `${hh}:${mm} ${ampm}` : `${hh}:${mm}`;
      paint(mainStr, cx, cy, basePx);
      paint(`${dayShort}  •  ${mon} ${dd}`, cx, cy + basePx * 0.52, subPx);
    }

    ctx.restore();
  }

  function updateClockCanvasesIfNeeded() {
    if (!state.clockEnable) {
      if (clockDirty) {
        clockFillCtx.clearRect(0, 0, clockFillCanvas.width, clockFillCanvas.height);
        clockOutlineCtx.clearRect(0, 0, clockOutlineCanvas.width, clockOutlineCanvas.height);
        if (state.isWebGLReady && gl && clockTex && !gl.isContextLost()) {
          updateTextureImage(clockTex, 4, clockFillCanvas);
        }
        clockDirty = false;
      }
      return;
    }

    const now = new Date();
    const needsSec = state.clockLayout === 'time_seconds';
    const timeKey = needsSec
      ? `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}-${now.getHours()}-${now.getMinutes()}-${now.getSeconds()}`
      : `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}-${now.getHours()}-${now.getMinutes()}`;

    if (clockDirty || timeKey !== lastClockKey) {
      lastClockKey = timeKey;
      clockDirty = false;
      drawClockTextToCtx(clockFillCtx, clockFillCanvas.width, clockFillCanvas.height, false);
      if (state.clockOutlineOnTop) {
        drawClockTextToCtx(clockOutlineCtx, clockOutlineCanvas.width, clockOutlineCanvas.height, true);
      } else {
        clockOutlineCtx.clearRect(0, 0, clockOutlineCanvas.width, clockOutlineCanvas.height);
      }
      if (state.isWebGLReady && gl && clockTex && !gl.isContextLost()) {
        updateTextureImage(clockTex, 4, clockFillCanvas);
      }
    }
  }

  function updateAndDrawParticles(dt, timeSec) {
    if (!pCtx || !particleCanvas) return;

    pCtx.clearRect(0, 0, pCanvasW, pCanvasH);

    // Optional outlined clock rendered ON TOP of the character (keeps time readable across overlaps)
    if (state.clockEnable && state.clockOutlineOnTop && state.clockOutlineOpacity > 0.5) {
      const oAlpha = Math.max(0, Math.min(1, state.clockOutlineOpacity / 100));
      pCtx.globalAlpha = oAlpha;
      pCtx.drawImage(clockOutlineCanvas, 0, 0, pCanvasW, pCanvasH);
      pCtx.globalAlpha = 1.0;
    }

    // Optional foreground environmental layer (rendered IN FRONT of character with subtle sway & parallax)
    const activeBgDef = getActiveBg();
    if (activeBgDef && activeBgDef.fgUrl) {
      const bgEntry = bgImageCache[activeBgDef.id];
      const fgImg = bgEntry && bgEntry.fg;
      if (fgImg && fgImg.complete && fgImg.naturalWidth > 0) {
        const overscan = 1.06;
        const dw = pCanvasW * overscan;
        const dh = pCanvasH * overscan;
        const swayX = Math.sin(timeSec * 0.75) * 4.5 + fx.gustStrength * fx.gustDir * 14.0;
        const swayY = Math.cos(timeSec * 0.55) * 2.5;
        const parX = (state.currentX - 0.5) * -18.0;
        const parY = (state.currentY - 0.5) * 10.0;
        const ox = (pCanvasW - dw) * 0.5 + swayX + parX;
        const oy = (pCanvasH - dh) * 0.5 + swayY + parY;
        pCtx.globalAlpha = 0.94;
        pCtx.drawImage(fgImg, ox, oy, dw, dh);
        pCtx.globalAlpha = 1.0;
      }
    }

    const activeCount = Math.max(0, Math.min(MAX_PARTICLES, Math.round(state.particleCount)));
    const baseOpacity = Math.max(0, Math.min(1.5, state.particleOpacity / 100));
    if (baseOpacity <= 0.005 || activeCount <= 0) return;

    const aspect = pCanvasW / Math.max(pCanvasH, 1);
    const cx = state.currentX;
    const cy = state.currentY;
    const l2x = 1.0 - cx;
    const l2y = 1.0 - cy;
    const cursorSpeed = Math.sqrt(state.cursorVelX * state.cursorVelX + state.cursorVelY * state.cursorVelY);

    const stickiness = Math.max(0, Math.min(1, state.particleStickiness / 100));
    const speedMul = Math.max(0.15, state.particleSpeed / 100);
    const sizeMul = Math.max(0.25, state.particleSize / 100);
    const bh = state.particleBehavior;
    const shape = state.particleShape;
    const int1 = state.lightIntensity / 100;
    const int2 = state.enableSecondary ? (state.secondaryIntensity / 100) : 0;
    const eyeInt = state.eyeGlowIntensity / 100;
    const eyeSpread = Math.max(0.25, state.eyeGlowSpread / 100);
    const eyePulseAmp = Math.max(0, Math.min(1, state.eyeGlowPulse / 100)) * 0.38;
    const eyePulse = (1.0 - eyePulseAmp) + eyePulseAmp * Math.sin(timeSec * 2.1);
    const activeChar = getActiveChar();
    const charGridKey = activeChar.gridKey;
    const bgGridKey = getActiveBg().gridKey;
    const eyeLScr = coverUvToScreen(activeChar.eyeL[0], activeChar.eyeL[1]);
    const eyeRScr = coverUvToScreen(activeChar.eyeR[0], activeChar.eyeR[1]);
    const eyeLX = eyeLScr[0];
    const eyeLY = eyeLScr[1];
    const eyeRX = eyeRScr[0];
    const eyeRY = eyeRScr[1];
    const scaleFactor = Math.max(0.7, Math.min(2.0, pCanvasH / 1080)) * sizeMul;
    const windGust = 0.14 + 0.07 * Math.sin(timeSec * 0.65);
    const stepDt = dt * speedMul * (1.0 + fx.audioBass * 0.48 + fx.audioBeat * 0.35);

    if (shape === 3) {
      pCtx.lineCap = 'round';
    }

    for (let i = 0; i < activeCount; i++) {
      const p = particles[i];
      let renderAlpha = p.alpha;

      if (p.stuck) {
        // Release stuck particles immediately if behavior switched to non-sticking mode
        if (bh === 1 || bh === 3) {
          releaseStuck(p);
        } else {
          p.stuckTimer -= dt;
          const cdx = (p.x - cx) * aspect;
          const cdy = p.y - cy;
          const cDist = Math.sqrt(cdx * cdx + cdy * cdy);
          if (cDist < 0.055 && cursorSpeed > 0.85) {
            releaseStuck(p);
            p.stickCooldown = 0.65;
            p.vx = (cdx / Math.max(cDist, 0.01)) * 0.045 + state.cursorVelX * 0.04;
            p.vy = -0.015 + state.cursorVelY * 0.04;
          } else if (fx.gustStrength > 0.35 && Math.random() < fx.gustStrength * 0.28 * dt) {
            // Periodic wind gust lightly peels a few settled flakes off the armor
            releaseStuck(p);
            p.stickCooldown = 0.9;
            p.vx = fx.gustDir * (0.08 + Math.random() * 0.08) * fx.gustStrength;
            p.vy = 0.01 + Math.random() * 0.025;
          } else if (p.stuckTimer <= 0) {
            resetParticle(p, true);
            continue;
          } else {
            const settleIn = Math.min(1.0, (p.stuckMaxTime - p.stuckTimer) / 0.25);
            renderAlpha *= settleIn;
            if (p.stuckTimer < 1.5) {
              renderAlpha *= p.stuckTimer / 1.5;
            }
          }
        }
      } else {
        if (p.stickCooldown > 0) p.stickCooldown -= dt;

        const dx = (p.x - cx) * aspect;
        const dy = p.y - cy;
        const distSq = dx * dx + dy * dy;

        if (bh === 1) {
          // 1. Rising Embers: buoyant updraft + turbulent curl + gentle cursor swirl
          const swayX = Math.sin(timeSec * 1.6 + p.phase) * 0.036 + Math.cos(timeSec * 0.9 + p.phase * 1.4) * 0.018;
          const riseSpeed = 0.042 + (p.size / 10) * 0.05;
          if (distSq < 0.025 && distSq > 0.00001) {
            const dist = Math.sqrt(distSq);
            const force = (1.0 - dist / 0.158) * 0.18 * dt;
            const nx = dx / dist;
            const ny = dy / dist;
            p.vx += (nx * 0.65 - ny * 0.65) * force + state.cursorVelX * 0.03;
            p.vy += (ny * 0.65 + nx * 0.65) * force + state.cursorVelY * 0.03;
          }
          p.vx = p.vx * 0.93 + swayX * 0.07;
          p.vy = p.vy * 0.94 + riseSpeed * 0.06;
        } else if (bh === 2) {
          // 2. Diagonal Windstorm: fast gusting crosswind + falling snow/ash
          const turbY = Math.sin(timeSec * 2.4 + p.phase) * 0.028;
          const fallSpeed = -(0.055 + (p.size / 10) * 0.055) + turbY;
          if (distSq < 0.022 && distSq > 0.00001) {
            const dist = Math.sqrt(distSq);
            const force = (1.0 - dist / 0.148) * 0.16 * dt;
            p.vx += (dx / dist) * force + state.cursorVelX * 0.028;
            p.vy += (dy / dist) * force + state.cursorVelY * 0.028;
          }
          p.vx = p.vx * 0.92 + windGust * 0.08;
          p.vy = p.vy * 0.93 + fallSpeed * 0.07;
        } else if (bh === 3) {
          // 3. Zero-G Cursor Vortex: gently suspended & pulled into orbital swirl around cursor
          const driftX = Math.sin(timeSec * 0.65 + p.phase) * 0.015;
          const driftY = Math.cos(timeSec * 0.55 + p.phase * 1.2) * 0.015;
          if (distSq < 0.14 && distSq > 0.00005) {
            const dist = Math.sqrt(distSq);
            const pull = (1.0 - dist / 0.374) * 0.18 * dt;
            const nx = dx / dist;
            const ny = dy / dist;
            // Orbital swirl + gentle radial pull/keep-out
            const radial = dist < 0.06 ? 0.45 : -0.20;
            p.vx += (nx * radial - ny * 0.95) * pull + state.cursorVelX * 0.025;
            p.vy += (ny * radial + nx * 0.95) * pull + state.cursorVelY * 0.025;
          }
          p.vx = p.vx * 0.96 + driftX * 0.04;
          p.vy = p.vy * 0.96 + driftY * 0.04;
        } else {
          // 0. Fall & Stick: falling snow/ash with gentle sway + periodic wind gusts + subtle cursor breeze
          const gustPush = fx.gustStrength * fx.gustDir * 0.14;
          const swayX = Math.sin(timeSec * 1.15 + p.phase) * 0.024 + Math.cos(timeSec * 0.55 + p.phase) * 0.012 + gustPush;
          const fallSpeed = -(0.036 + (p.size / 10) * 0.035);
          if (distSq < 0.017 && distSq > 0.00001) {
            const dist = Math.sqrt(distSq);
            const force = (1.0 - dist / 0.13) * 0.14 * dt;
            const nx = dx / dist;
            const ny = dy / dist;
            p.vx += (nx * 0.7 - ny * 0.4) * force + state.cursorVelX * 0.025;
            p.vy += (ny * 0.7 + nx * 0.4) * force + state.cursorVelY * 0.025;
          }
          p.vx = p.vx * 0.94 + swayX * 0.06;
          p.vy = p.vy * 0.95 + fallSpeed * 0.05;
        }

        p.x += p.vx * stepDt;
        p.y += p.vy * stepDt;

        // Smooth, organic top-surface dusting for Fall & Stick (0) and Windstorm (2)
        if ((bh === 0 || bh === 2) && stickiness > 0.02 && p.stickCooldown <= 0 && p.vy < -0.005 && surfaceData.ready) {
          const uv = screenToCoverUv(p.x, p.y);
          const isMarine = p.depthLayer > 0.5;
          const s = sampleSurfaceGrid(isMarine ? charGridKey : bgGridKey, uv[0], uv[1]);

          const minAlpha = isMarine ? 0.86 : 0.90;
          const minNy = isMarine ? 0.22 : 0.30;
          if (s.alpha > minAlpha && s.ny > minNy) {
            const ox = Math.min(OCC_W - 1, Math.max(0, (p.x * OCC_W) | 0));
            const oy = Math.min(OCC_H - 1, Math.max(0, (p.y * OCC_H) | 0));
            const occIdx = oy * OCC_W + ox;
            const maxPerCell = isMarine ? (activeCount > 2400 ? 2 : 1) : 1;

            if (stuckGrid[occIdx] < maxPerCell) {
              const up = (s.ny - minNy) / (1.0 - minNy);
              const stickRate = isMarine
                ? (0.85 + up * up * 9.5) * stickiness
                : (0.35 + up * up * 4.8) * stickiness;
              const frameProb = 1.0 - Math.exp(-stickRate * dt);
              if (Math.random() < frameProb) {
                p.stuck = true;
                p.occIdx = occIdx;
                stuckGrid[occIdx]++;
                p.stuckOnMarine = isMarine;
                p.nx = s.nx;
                p.ny = s.ny;
                p.nz = s.nz;
                p.stuckMaxTime = isMarine ? (10.0 + Math.random() * 14.0) : (6.5 + Math.random() * 9.5);
                p.stuckTimer = p.stuckMaxTime;
              }
            }
          }
        }

        // Boundary wrap / respawn per behaviour
        if (bh === 1) {
          if (p.y > 1.06) { resetParticle(p, true); continue; }
          if (p.y < -0.14) p.y = 1.02;
          if (p.x > 1.05) p.x = -0.04;
          if (p.x < -0.05) p.x = 1.04;
        } else if (bh === 2) {
          if (p.y < -0.06 || p.x > 1.08) { resetParticle(p, true); continue; }
          if (p.x < -0.12) p.x = 1.04;
        } else if (bh === 3) {
          if (p.y < -0.04) p.y = 1.03;
          if (p.y > 1.04) p.y = -0.03;
          if (p.x < -0.04) p.x = 1.03;
          if (p.x > 1.04) p.x = -0.03;
        } else {
          if (p.y < -0.05) { resetParticle(p, true); continue; }
          if (p.y > 1.16) p.y = -0.03;
          if (p.x > 1.04) p.x = -0.04;
          if (p.x < -0.04) p.x = 1.04;
        }
      }

      // Occlude background-layer particles behind the active character
      if (!p.stuck && p.depthLayer <= 0.5 && surfaceData.ready) {
        const uv = screenToCoverUv(p.x, p.y);
        if (sampleSurfaceGrid(charGridKey, uv[0], uv[1]).alpha > 0.55) {
          continue;
        }
      }

      const rawEmber = (state.particleMode === 0 && p.heat >= 0.68) ||
                       (state.particleMode === 2 && p.heat >= 0.30);
      // Ember-to-ash cooling: glowing embers cool to ash over ~2.5s once stuck on cold armor
      const stuckAge = p.stuck ? Math.max(0, p.stuckMaxTime - p.stuckTimer) : 0;
      const isEmber = rawEmber && (!p.stuck || stuckAge < 2.5);

      let g1 = 0;
      let g2 = 0;
      let gEye = 0;
      let totalGlow = 0;

      if (p.stuck) {
        // Normal-mapped 3D lighting using the exact surface normal (p.nx, p.ny, p.nz)
        const zOff = p.stuckOnMarine ? 0.0 : 0.22;
        const rad = Math.max(0.05, state.lightRadius);

        const l1x = (cx - p.x) * aspect;
        const l1y = cy - p.y;
        const l1z = Math.max(0.02, state.lightZ + zOff);
        const d1 = Math.sqrt(l1x * l1x + l1y * l1y + l1z * l1z);
        const ndotl1 = Math.max(0, (p.nx * l1x + p.ny * l1y + p.nz * l1z) / Math.max(d1, 0.0001));
        const atten1 = 1.0 / (1.0 + (d1 / rad) * (d1 / rad) * 3.6);
        g1 = ndotl1 * atten1 * int1 * 1.75;

        if (int2 > 0) {
          const l2xVec = (l2x - p.x) * aspect;
          const l2yVec = l2y - p.y;
          const l2z = Math.max(0.02, state.secondaryZ + zOff);
          const d2 = Math.sqrt(l2xVec * l2xVec + l2yVec * l2yVec + l2z * l2z);
          const ndotl2 = Math.max(0, (p.nx * l2xVec + p.ny * l2yVec + p.nz * l2z) / Math.max(d2, 0.0001));
          const rad2 = rad * 1.05;
          const atten2 = 1.0 / (1.0 + (d2 / rad2) * (d2 / rad2) * 3.6);
          g2 = ndotl2 * atten2 * int2 * 1.75;
        }

        // Eye lens point lights illuminating nearby snow stuck on the helmet/collar/brow
        if (p.stuckOnMarine && eyeInt > 0.005) {
          const eLx = (eyeLX - p.x) * aspect;
          const eLy = eyeLY - p.y;
          const eLz = 0.032;
          const dEL = Math.sqrt(eLx * eLx + eLy * eLy + eLz * eLz);
          const dELs = dEL / eyeSpread;
          const attEL = Math.exp(-dELs * 12.5) / (1.0 + dELs * dELs * 75.0);
          const ndEL = Math.max(0.2, (p.nx * eLx + p.ny * eLy + p.nz * eLz) / Math.max(dEL, 0.0001));

          const eRx = (eyeRX - p.x) * aspect;
          const eRy = eyeRY - p.y;
          const eRz = 0.032;
          const dER = Math.sqrt(eRx * eRx + eRy * eRy + eRz * eRz);
          const dERs = dER / eyeSpread;
          const attER = Math.exp(-dERs * 12.5) / (1.0 + dERs * dERs * 75.0);
          const ndER = Math.max(0.2, (p.nx * eRx + p.ny * eRy + p.nz * eRz) / Math.max(dER, 0.0001));

          gEye = (ndEL * attEL + ndER * attER) * eyeInt * eyePulse * 2.4;
        }

        // Background rim light contribution for ash stuck on ruins
        let rimBoost = 0;
        if (!p.stuckOnMarine && state.bgRimIntensity > 0) {
          const slope = Math.max(0, 1.0 - Math.max(0, p.nz));
          rimBoost = slope * Math.max(0, p.ny) * (state.bgRimIntensity / 100) * 0.45;
        }

        const ambBase = Math.max(0.11, (state.ambientLevel / 100) * 1.1);
        totalGlow = Math.min(1.0, (isEmber ? 0.56 : ambBase) + g1 * 1.18 + g2 * 1.12 + gEye * 1.25 + rimBoost + fx.audioBass * 0.35);
        if (!isEmber) {
          renderAlpha = Math.min(1.0, renderAlpha * 1.28);
        }
      } else {
        const dx1 = (p.x - cx) * aspect;
        const dy1 = p.y - cy;
        g1 = Math.exp(-(dx1 * dx1 + dy1 * dy1) * 4.2) * int1;

        const dx2 = (p.x - l2x) * aspect;
        const dy2 = p.y - l2y;
        g2 = int2 > 0 ? Math.exp(-(dx2 * dx2 + dy2 * dy2) * 4.2) * int2 : 0;

        // Airborne foreground snow drifting past the glowing eyes catches eye light
        if (p.depthLayer > 0.5 && eyeInt > 0.005) {
          const dELx = (p.x - eyeLX) * aspect;
          const dELy = p.y - eyeLY;
          const dERx = (p.x - eyeRX) * aspect;
          const dERy = p.y - eyeRY;
          const kEye = 48.0 / (eyeSpread * eyeSpread);
          gEye = (Math.exp(-(dELx * dELx + dELy * dELy) * kEye) + Math.exp(-(dERx * dERx + dERy * dERy) * kEye)) * eyeInt * eyePulse * 0.85;
        }

        totalGlow = Math.min(0.85, (isEmber ? 0.34 : 0.065) + g1 * 0.34 + g2 * 0.28 + gEye * 0.72 + fx.audioBass * 0.28 + fx.audioBeat * 0.22);
        renderAlpha *= 0.58;
      }

      const flicker = p.stuck ? 0.96 : (0.78 + 0.22 * Math.sin(timeSec * 2.0 + p.phase));
      const finalAlpha = Math.min(1.0, renderAlpha * flicker * baseOpacity * totalGlow);
      if (finalAlpha < 0.025) continue;

      let paletteKey = isEmber ? 'ember' : 'snow';
      if (!isEmber) {
        if (gEye > 0.16 && gEye >= g1 && gEye >= g2) paletteKey = 'eye';
        else if (g1 > 0.18 && g1 >= g2) paletteKey = 'light1';
        else if (g2 > 0.18 && g2 > g1) paletteKey = 'light2';
      }

      const sx = p.x * pCanvasW;
      const sy = (1.0 - p.y) * pCanvasH;

      if (shape === 3 && !p.stuck) {
        // Streaking Sparks oriented along velocity vector
        const streakScale = 0.065 * speedMul * pCanvasH;
        const tailX = sx - p.vx * streakScale;
        const tailY = sy + p.vy * streakScale;
        pCtx.globalAlpha = finalAlpha;
        pCtx.strokeStyle = strokeCss[paletteKey];
        pCtx.lineWidth = Math.max(1.0, p.size * scaleFactor * 0.42);
        pCtx.beginPath();
        pCtx.moveTo(sx, sy);
        pCtx.lineTo(tailX, tailY);
        pCtx.stroke();
      } else {
        const sizeBoost = shape === 2 ? 2.8 : (shape === 1 ? 2.5 : 2.2);
        const drawSize = p.size * scaleFactor * sizeBoost * (p.stuck ? 0.78 : 1.0);
        const arr = stamps[paletteKey];
        const stamp = arr && arr.length ? arr[p.variant & 3] : null;
        if (stamp) {
          pCtx.globalAlpha = finalAlpha;
          if (p.stuck) {
            const slopeAngle = Math.atan2(p.nx, Math.max(0.05, p.ny));
            const squashY = 0.46 + 0.44 * Math.max(0.15, p.nz);
            pCtx.save();
            pCtx.translate(sx, sy);
            pCtx.rotate(slopeAngle);
            pCtx.scale(1.0, squashY);
            pCtx.drawImage(stamp, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
            pCtx.restore();
          } else {
            pCtx.drawImage(stamp, sx - drawSize * 0.5, sy - drawSize * 0.5, drawSize, drawSize);
          }
        }
      }
    }

    pCtx.globalAlpha = 1.0;
    state.cursorVelX *= 0.85;
    state.cursorVelY *= 0.85;
  }

  function compileShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error('Shader compile error:', gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  function createProgram(vsSource, fsSource) {
    const vs = compileShader(gl.VERTEX_SHADER, vsSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('Program link error:', gl.getProgramInfoLog(prog));
      return null;
    }
    return prog;
  }

  function uploadImageTexture(img, unit) {
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    return tex;
  }

  function updateTextureImage(tex, unit, img) {
    if (!gl || !tex || !img) return;
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  }

  function applyCharacterTextures(charDef) {
    if (!charDef) return;
    const cached = charImageCache[charDef.id];
    if (cached && cached.albedo && cached.normal) {
      loadedImages.marine = cached.albedo;
      loadedImages.marineNorm = cached.normal;
      imageWidth = cached.albedo.naturalWidth || 1344;
      imageHeight = cached.albedo.naturalHeight || 756;
      if (state.isWebGLReady && gl && !gl.isContextLost()) {
        updateTextureImage(textures[0], 0, cached.albedo);
        updateTextureImage(textures[1], 1, cached.normal);
      }
      return;
    }

    const token = ++charLoadToken;
    let albedoImg = null;
    let normalImg = null;
    let remaining = 2;

    const onPartLoaded = () => {
      remaining -= 1;
      if (remaining > 0) return;
      if (albedoImg && normalImg) {
        charImageCache[charDef.id] = { albedo: albedoImg, normal: normalImg };
        if (token === charLoadToken && state.character === charDef.id) {
          loadedImages.marine = albedoImg;
          loadedImages.marineNorm = normalImg;
          imageWidth = albedoImg.naturalWidth || 1344;
          imageHeight = albedoImg.naturalHeight || 756;
          if (state.isWebGLReady && gl && !gl.isContextLost()) {
            updateTextureImage(textures[0], 0, albedoImg);
            updateTextureImage(textures[1], 1, normalImg);
          }
        }
      }
    };

    const imgA = new Image();
    imgA.onload = () => { albedoImg = imgA; onPartLoaded(); };
    imgA.onerror = () => { console.error('Failed to load character albedo:', charDef.albedoUrl); onPartLoaded(); };
    imgA.src = charDef.albedoUrl;

    const imgN = new Image();
    imgN.onload = () => { normalImg = imgN; onPartLoaded(); };
    imgN.onerror = () => { console.error('Failed to load character normal:', charDef.normalUrl); onPartLoaded(); };
    imgN.src = charDef.normalUrl;
  }

  function switchCharacter(charId) {
    const validId = CHARACTERS[charId] ? charId : 'default';
    if (state.character === validId && charImageCache[validId]) return;
    state.character = validId;
    // Release snow stuck to the previous character so it settles fresh on the new silhouette
    for (let i = 0; i < particles.length; i++) {
      if (particles[i].stuck && particles[i].stuckOnMarine) {
        releaseStuck(particles[i]);
      }
    }
    applyCharacterTextures(CHARACTERS[validId]);
  }

  function applyBackgroundTextures(bgDef) {
    if (!bgDef) return;
    const cached = bgImageCache[bgDef.id];
    if (cached && cached.albedo && cached.normal) {
      loadedImages.bg = cached.albedo;
      loadedImages.bgNorm = cached.normal;
      if (state.isWebGLReady && gl && !gl.isContextLost()) {
        updateTextureImage(textures[2], 2, cached.albedo);
        updateTextureImage(textures[3], 3, cached.normal);
      }
      return;
    }

    const token = ++bgLoadToken;
    let albedoImg = null;
    let normalImg = null;
    let fgImg = null;
    let remaining = bgDef.fgUrl ? 3 : 2;

    const onPartLoaded = () => {
      remaining -= 1;
      if (remaining > 0) return;
      if (albedoImg && normalImg) {
        bgImageCache[bgDef.id] = { albedo: albedoImg, normal: normalImg, fg: fgImg };
        if (token === bgLoadToken && state.background === bgDef.id) {
          loadedImages.bg = albedoImg;
          loadedImages.bgNorm = normalImg;
          if (state.isWebGLReady && gl && !gl.isContextLost()) {
            updateTextureImage(textures[2], 2, albedoImg);
            updateTextureImage(textures[3], 3, normalImg);
          }
        }
      }
    };

    const imgA = new Image();
    imgA.onload = () => { albedoImg = imgA; onPartLoaded(); };
    imgA.onerror = () => { console.error('Failed to load background albedo:', bgDef.albedoUrl); onPartLoaded(); };
    imgA.src = bgDef.albedoUrl;

    const imgN = new Image();
    imgN.onload = () => { normalImg = imgN; onPartLoaded(); };
    imgN.onerror = () => { console.error('Failed to load background normal:', bgDef.normalUrl); onPartLoaded(); };
    imgN.src = bgDef.normalUrl;

    if (bgDef.fgUrl) {
      const imgF = new Image();
      imgF.onload = () => { fgImg = imgF; onPartLoaded(); };
      imgF.onerror = () => { console.error('Failed to load foreground layer:', bgDef.fgUrl); onPartLoaded(); };
      imgF.src = bgDef.fgUrl;
    }
  }

  function switchBackground(bgId) {
    const validId = BACKGROUNDS[bgId] ? bgId : 'gothic_ruins';
    if (state.background === validId && bgImageCache[validId]) return;
    state.background = validId;
    for (let i = 0; i < particles.length; i++) {
      if (particles[i].stuck && !particles[i].stuckOnMarine) {
        releaseStuck(particles[i]);
      }
    }
    applyBackgroundTextures(BACKGROUNDS[validId]);
  }

  function preloadImages(urls, onAllDone) {
    let remaining = urls.length;
    urls.forEach((item) => {
      const img = new Image();
      img.onload = () => {
        loadedImages[item.key] = img;
        if (item.key === 'marine') {
          imageWidth = img.naturalWidth || 1344;
          imageHeight = img.naturalHeight || 756;
        }
        remaining -= 1;
        if (remaining <= 0) onAllDone();
      };
      img.onerror = () => {
        console.error('Failed to load image:', item.url);
        remaining -= 1;
        if (remaining <= 0) onAllDone();
      };
      img.src = item.url;
    });
  }

  function initWebGL() {
    gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false
    });
    if (!gl) return false;

    sceneProgram = createProgram(SCENE_VS, SCENE_FS);
    if (!sceneProgram) return false;

    quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    sceneUniforms = {
      posLoc: gl.getAttribLocation(sceneProgram, 'a_position'),
      marineTex: gl.getUniformLocation(sceneProgram, 'u_marineTex'),
      marineNormTex: gl.getUniformLocation(sceneProgram, 'u_marineNormTex'),
      bgTex: gl.getUniformLocation(sceneProgram, 'u_bgTex'),
      bgNormTex: gl.getUniformLocation(sceneProgram, 'u_bgNormTex'),
      clockTex: gl.getUniformLocation(sceneProgram, 'u_clockTex'),
      clockEnable: gl.getUniformLocation(sceneProgram, 'u_clockEnable'),
      clockOpacity: gl.getUniformLocation(sceneProgram, 'u_clockOpacity'),
      resolution: gl.getUniformLocation(sceneProgram, 'u_resolution'),
      imageSize: gl.getUniformLocation(sceneProgram, 'u_imageSize'),
      lightPos: gl.getUniformLocation(sceneProgram, 'u_lightPos'),
      lightZ: gl.getUniformLocation(sceneProgram, 'u_lightZ'),
      lightColor: gl.getUniformLocation(sceneProgram, 'u_lightColor'),
      intensity: gl.getUniformLocation(sceneProgram, 'u_intensity'),
      radius: gl.getUniformLocation(sceneProgram, 'u_radius'),
      enableSecondary: gl.getUniformLocation(sceneProgram, 'u_enableSecondary'),
      light2Color: gl.getUniformLocation(sceneProgram, 'u_light2Color'),
      light2Intensity: gl.getUniformLocation(sceneProgram, 'u_light2Intensity'),
      light2Z: gl.getUniformLocation(sceneProgram, 'u_light2Z'),
      bgRimIntensity: gl.getUniformLocation(sceneProgram, 'u_bgRimIntensity'),
      bgRimSharpness: gl.getUniformLocation(sceneProgram, 'u_bgRimSharpness'),
      eyeColor: gl.getUniformLocation(sceneProgram, 'u_eyeColor'),
      eyeGlow: gl.getUniformLocation(sceneProgram, 'u_eyeGlow'),
      eyeSpread: gl.getUniformLocation(sceneProgram, 'u_eyeSpread'),
      eyePulse: gl.getUniformLocation(sceneProgram, 'u_eyePulse'),
      specular: gl.getUniformLocation(sceneProgram, 'u_specular'),
      ambient: gl.getUniformLocation(sceneProgram, 'u_ambient'),
      haze: gl.getUniformLocation(sceneProgram, 'u_haze'),
      time: gl.getUniformLocation(sceneProgram, 'u_time'),
      artilleryFlash: gl.getUniformLocation(sceneProgram, 'u_artilleryFlash'),
      artilleryX: gl.getUniformLocation(sceneProgram, 'u_artilleryX'),
      godRays: gl.getUniformLocation(sceneProgram, 'u_godRays'),
      heatHaze: gl.getUniformLocation(sceneProgram, 'u_heatHaze'),
      breathAmt: gl.getUniformLocation(sceneProgram, 'u_breathAmt'),
      breathPhase: gl.getUniformLocation(sceneProgram, 'u_breathPhase'),
      ventGlow: gl.getUniformLocation(sceneProgram, 'u_ventGlow'),
      eyeFlicker: gl.getUniformLocation(sceneProgram, 'u_eyeFlicker'),
      eyeTargetLock: gl.getUniformLocation(sceneProgram, 'u_eyeTargetLock'),
      fresnelRim: gl.getUniformLocation(sceneProgram, 'u_fresnelRim'),
      filmGrain: gl.getUniformLocation(sceneProgram, 'u_filmGrain'),
      clickPos: gl.getUniformLocation(sceneProgram, 'u_clickPos'),
      clickFlash: gl.getUniformLocation(sceneProgram, 'u_clickFlash'),
      audioBass: gl.getUniformLocation(sceneProgram, 'u_audioBass'),
      audioBeat: gl.getUniformLocation(sceneProgram, 'u_audioBeat'),
      bassShake: gl.getUniformLocation(sceneProgram, 'u_bassShake'),
      eyeLPos: gl.getUniformLocation(sceneProgram, 'u_eyeLPos'),
      eyeRPos: gl.getUniformLocation(sceneProgram, 'u_eyeRPos'),
      eyeUseRedMask: gl.getUniformLocation(sceneProgram, 'u_eyeUseRedMask'),
      ventLPos: gl.getUniformLocation(sceneProgram, 'u_ventLPos'),
      ventRPos: gl.getUniformLocation(sceneProgram, 'u_ventRPos'),
      bgSelfGlow: gl.getUniformLocation(sceneProgram, 'u_bgSelfGlow'),
      rayMode: gl.getUniformLocation(sceneProgram, 'u_rayMode'),
      rayOrigin: gl.getUniformLocation(sceneProgram, 'u_rayOrigin'),
      bgLights: gl.getUniformLocation(sceneProgram, 'u_bgLights')
    };

    if (loadedImages.marine) textures[0] = uploadImageTexture(loadedImages.marine, 0);
    if (loadedImages.marineNorm) textures[1] = uploadImageTexture(loadedImages.marineNorm, 1);
    if (loadedImages.bg) textures[2] = uploadImageTexture(loadedImages.bg, 2);
    if (loadedImages.bgNorm) textures[3] = uploadImageTexture(loadedImages.bgNorm, 3);
    clockTex = uploadImageTexture(clockFillCanvas, 4);
    textures[4] = clockTex;
    clockDirty = true;

    resizeCanvas();
    state.isWebGLReady = true;
    recordStage('3_webgl_ok');
    return true;
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = Math.max(1, Math.floor((window.innerWidth || 1280) * dpr));
    const height = Math.max(1, Math.floor((window.innerHeight || 720) * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    if (particleCanvas) {
      pCanvasW = Math.max(1, window.innerWidth || 1280);
      pCanvasH = Math.max(1, window.innerHeight || 720);
      if (particleCanvas.width !== pCanvasW || particleCanvas.height !== pCanvasH) {
        particleCanvas.width = pCanvasW;
        particleCanvas.height = pCanvasH;
      }
    }
    if (gl && !gl.isContextLost()) {
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
  }

  function renderFrame() {
    requestAnimationFrame(renderFrame);
    const now = performance.now();
    const dt = Math.max(0.001, Math.min(0.1, (now - lastFrameTime) / 1000));
    lastFrameTime = now;

    if (state.isPaused || !state.isWebGLReady || !gl || gl.isContextLost()) {
      return;
    }

    const timeSec = (now - state.startTime) / 1000;
    const destX = state.followCursor ? state.targetX : state.lightX / 100;
    const destY = state.followCursor ? state.targetY : 1.0 - state.lightY / 100;

    const lerpFactor = 0.14;
    if (Number.isFinite(destX) && Number.isFinite(destY)) {
      state.currentX += (destX - state.currentX) * lerpFactor;
      state.currentY += (destY - state.currentY) * lerpFactor;
    }

    try {
      updateClockCanvasesIfNeeded();
      updateAtmosphereState(dt, timeSec);
    } catch (err) {
      console.error('Atmosphere state error:', err);
    }

    try {
      gl.useProgram(sceneProgram);

      for (let t = 0; t < textures.length; t++) {
        if (textures[t]) {
          gl.activeTexture(gl.TEXTURE0 + t);
          gl.bindTexture(gl.TEXTURE_2D, textures[t]);
        }
      }

      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
      gl.enableVertexAttribArray(sceneUniforms.posLoc);
      gl.vertexAttribPointer(sceneUniforms.posLoc, 2, gl.FLOAT, false, 0, 0);

      gl.uniform1i(sceneUniforms.marineTex, 0);
      gl.uniform1i(sceneUniforms.marineNormTex, 1);
      gl.uniform1i(sceneUniforms.bgTex, 2);
      gl.uniform1i(sceneUniforms.bgNormTex, 3);
      gl.uniform1i(sceneUniforms.clockTex, 4);
      gl.uniform1f(sceneUniforms.clockEnable, state.clockEnable ? 1.0 : 0.0);
      gl.uniform1f(sceneUniforms.clockOpacity, state.clockOpacity / 100);

      gl.uniform2f(sceneUniforms.resolution, canvas.width, canvas.height);
      gl.uniform2f(sceneUniforms.imageSize, imageWidth, imageHeight);
      gl.uniform2f(sceneUniforms.lightPos, state.currentX, state.currentY);
      gl.uniform1f(sceneUniforms.lightZ, state.lightZ);
      gl.uniform3fv(sceneUniforms.lightColor, state.lightColorRgb);
      gl.uniform1f(sceneUniforms.intensity, state.lightIntensity / 100);
      gl.uniform1f(sceneUniforms.radius, state.lightRadius);

      gl.uniform1f(sceneUniforms.enableSecondary, state.enableSecondary ? 1.0 : 0.0);
      gl.uniform3fv(sceneUniforms.light2Color, state.secondaryColorRgb);
      gl.uniform1f(sceneUniforms.light2Intensity, state.secondaryIntensity / 100);
      gl.uniform1f(sceneUniforms.light2Z, state.secondaryZ);

      gl.uniform1f(sceneUniforms.bgRimIntensity, state.bgRimIntensity / 100);
      gl.uniform1f(sceneUniforms.bgRimSharpness, state.bgRimSharpness);
      gl.uniform3fv(sceneUniforms.eyeColor, state.eyeGlowColorRgb);
      gl.uniform1f(sceneUniforms.eyeGlow, state.eyeGlowIntensity / 100);
      gl.uniform1f(sceneUniforms.eyeSpread, state.eyeGlowSpread / 100);
      gl.uniform1f(sceneUniforms.eyePulse, state.eyeGlowPulse / 100);

      gl.uniform1f(sceneUniforms.specular, state.specularStrength / 100);
      gl.uniform1f(sceneUniforms.ambient, state.ambientLevel / 100);
      gl.uniform1f(sceneUniforms.haze, state.hazeDensity / 100);
      gl.uniform1f(sceneUniforms.time, timeSec);

      gl.uniform1f(sceneUniforms.artilleryFlash, fx.artilleryFlash * (state.artilleryFlash / 100));
      gl.uniform1f(sceneUniforms.artilleryX, fx.artilleryX);
      gl.uniform1f(sceneUniforms.godRays, state.godRays / 100);
      gl.uniform1f(sceneUniforms.heatHaze, state.heatHaze / 100);
      gl.uniform1f(sceneUniforms.breathAmt, state.breathing / 100);
      gl.uniform1f(sceneUniforms.breathPhase, fx.breathPhase);
      gl.uniform1f(sceneUniforms.ventGlow, state.ventGlow / 100);
      gl.uniform1f(sceneUniforms.eyeFlicker, fx.eyeFlicker);
      gl.uniform1f(sceneUniforms.eyeTargetLock, fx.eyeTargetLock);
      gl.uniform1f(sceneUniforms.fresnelRim, state.fresnelRim / 100);
      gl.uniform1f(sceneUniforms.filmGrain, state.filmGrain / 100);
      gl.uniform2f(sceneUniforms.clickPos, fx.clickX, fx.clickY);
      gl.uniform1f(sceneUniforms.clickFlash, fx.clickFlash);
      gl.uniform1f(sceneUniforms.audioBass, fx.audioBass);
      gl.uniform1f(sceneUniforms.audioBeat, fx.audioBeat);
      gl.uniform2f(sceneUniforms.bassShake, fx.bassShakeX, fx.bassShakeY);

      const activeChar = getActiveChar();
      gl.uniform2f(sceneUniforms.eyeLPos, activeChar.eyeL[0], activeChar.eyeL[1]);
      gl.uniform2f(sceneUniforms.eyeRPos, activeChar.eyeR[0], activeChar.eyeR[1]);
      gl.uniform1f(sceneUniforms.eyeUseRedMask, activeChar.eyeUseRedMask);
      gl.uniform2f(sceneUniforms.ventLPos, activeChar.ventL[0], activeChar.ventL[1]);
      gl.uniform2f(sceneUniforms.ventRPos, activeChar.ventR[0], activeChar.ventR[1]);
      const activeBg = getActiveBg();
      const rOrg = activeBg.rayOrigin || [0.50, 1.18];
      gl.uniform1f(sceneUniforms.bgSelfGlow, activeBg.selfGlow || 0.0);
      gl.uniform1f(sceneUniforms.rayMode, activeBg.rayMode || 0.0);
      gl.uniform2f(sceneUniforms.rayOrigin, rOrg[0], rOrg[1]);
      gl.uniform1f(sceneUniforms.bgLights, activeBg.bgLights || 0.0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    } catch (err) {
      console.error('WebGL render error:', err);
    }

    try {
      updateAndDrawParticles(dt, timeSec);
      drawAtmosphereFx(dt, timeSec);
    } catch (err) {
      console.error('Particle render error:', err);
    }

    state.frameCount += 1;
    if (state.frameCount === 1) recordStage('4_frame_1');
    else if (state.frameCount === 30) recordStage('5_frame_30');
  }

  function syncHudFromState() {
    if (characterButtons && characterButtons.length) {
      characterButtons.forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-character') === state.character);
      });
    }
    if (backgroundButtons && backgroundButtons.length) {
      backgroundButtons.forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-background') === state.background);
      });
    }
    if (ctrlFollowCursor) ctrlFollowCursor.checked = !!state.followCursor;
    if (manualPosGroup) manualPosGroup.classList.toggle('disabled', !!state.followCursor);

    if (ctrlLightX) ctrlLightX.value = state.lightX;
    if (valLightX) valLightX.textContent = `${Math.round(state.lightX)}%`;

    if (ctrlLightY) ctrlLightY.value = state.lightY;
    if (valLightY) valLightY.textContent = `${Math.round(state.lightY)}%`;

    if (ctrlLightZ) ctrlLightZ.value = state.lightZ;
    if (valLightZ) valLightZ.textContent = Number(state.lightZ).toFixed(2);

    if (ctrlLightColor) ctrlLightColor.value = state.lightColor;
    if (valLightColor) valLightColor.textContent = state.lightColor.toLowerCase();

    if (ctrlIntensity) ctrlIntensity.value = state.lightIntensity;
    if (valIntensity) valIntensity.textContent = `${Math.round(state.lightIntensity)}%`;

    if (ctrlRadius) ctrlRadius.value = state.lightRadius;
    if (valRadius) valRadius.textContent = Number(state.lightRadius).toFixed(2);

    if (ctrlEnableSecondary) ctrlEnableSecondary.checked = !!state.enableSecondary;
    if (secondaryGroup) secondaryGroup.classList.toggle('disabled', !state.enableSecondary);

    if (ctrlSecondaryColor) ctrlSecondaryColor.value = state.secondaryColor;
    if (valSecondaryColor) valSecondaryColor.textContent = state.secondaryColor.toLowerCase();

    if (ctrlSecondaryIntensity) ctrlSecondaryIntensity.value = state.secondaryIntensity;
    if (valSecondaryIntensity) valSecondaryIntensity.textContent = `${Math.round(state.secondaryIntensity)}%`;

    if (ctrlSecondaryZ) ctrlSecondaryZ.value = state.secondaryZ;
    if (valSecondaryZ) valSecondaryZ.textContent = Number(state.secondaryZ).toFixed(2);

    if (ctrlBgRimIntensity) ctrlBgRimIntensity.value = state.bgRimIntensity;
    if (valBgRimIntensity) valBgRimIntensity.textContent = `${Math.round(state.bgRimIntensity)}%`;

    if (ctrlBgRimSharpness) ctrlBgRimSharpness.value = state.bgRimSharpness;
    if (valBgRimSharpness) valBgRimSharpness.textContent = Number(state.bgRimSharpness).toFixed(1);

    if (ctrlEyeColor) ctrlEyeColor.value = state.eyeGlowColor;
    if (valEyeColor) valEyeColor.textContent = state.eyeGlowColor.toLowerCase();

    if (ctrlEyeGlow) ctrlEyeGlow.value = state.eyeGlowIntensity;
    if (valEyeGlow) valEyeGlow.textContent = `${Math.round(state.eyeGlowIntensity)}%`;

    if (ctrlEyeSpread) ctrlEyeSpread.value = state.eyeGlowSpread;
    if (valEyeSpread) valEyeSpread.textContent = `${Math.round(state.eyeGlowSpread)}%`;

    if (ctrlEyePulse) ctrlEyePulse.value = state.eyeGlowPulse;
    if (valEyePulse) valEyePulse.textContent = `${Math.round(state.eyeGlowPulse)}%`;

    if (ctrlSpecular) ctrlSpecular.value = state.specularStrength;
    if (valSpecular) valSpecular.textContent = `${Math.round(state.specularStrength)}%`;

    if (ctrlAmbient) ctrlAmbient.value = state.ambientLevel;
    if (valAmbient) valAmbient.textContent = `${Math.round(state.ambientLevel)}%`;

    if (ctrlHaze) ctrlHaze.value = state.hazeDensity;
    if (valHaze) valHaze.textContent = `${Math.round(state.hazeDensity)}%`;

    if (characterButtons && characterButtons.length) {
      characterButtons.forEach((btn) => {
        btn.addEventListener('click', () => applySetting('character', btn.getAttribute('data-character')));
      });
    }
    if (backgroundButtons && backgroundButtons.length) {
      backgroundButtons.forEach((btn) => {
        btn.addEventListener('click', () => applySetting('background', btn.getAttribute('data-background')));
      });
    }
    if (modeButtons && modeButtons.length) {
      modeButtons.forEach((btn) => {
        btn.classList.toggle('active', Number(btn.getAttribute('data-mode')) === state.particleMode);
      });
    }
    if (shapeButtons && shapeButtons.length) {
      shapeButtons.forEach((btn) => {
        btn.classList.toggle('active', Number(btn.getAttribute('data-shape')) === state.particleShape);
      });
    }
    if (behaviorButtons && behaviorButtons.length) {
      behaviorButtons.forEach((btn) => {
        btn.classList.toggle('active', Number(btn.getAttribute('data-behavior')) === state.particleBehavior);
      });
    }

    if (ctrlParticleCount) ctrlParticleCount.value = state.particleCount;
    if (valParticleCount) valParticleCount.textContent = `${Math.round(state.particleCount)}`;

    if (ctrlParticleSize) ctrlParticleSize.value = state.particleSize;
    if (valParticleSize) valParticleSize.textContent = `${Math.round(state.particleSize)}%`;

    if (ctrlParticleSpeed) ctrlParticleSpeed.value = state.particleSpeed;
    if (valParticleSpeed) valParticleSpeed.textContent = `${Math.round(state.particleSpeed)}%`;

    if (ctrlParticles) ctrlParticles.value = state.particleOpacity;
    if (valParticles) valParticles.textContent = `${Math.round(state.particleOpacity)}%`;

    if (ctrlStickiness) ctrlStickiness.value = state.particleStickiness;
    if (valStickiness) valStickiness.textContent = `${Math.round(state.particleStickiness)}%`;

    if (ctrlArtillery) ctrlArtillery.value = state.artilleryFlash;
    if (valArtillery) valArtillery.textContent = `${Math.round(state.artilleryFlash)}%`;

    if (ctrlGodRays) ctrlGodRays.value = state.godRays;
    if (valGodRays) valGodRays.textContent = `${Math.round(state.godRays)}%`;

    if (ctrlCenserSmoke) ctrlCenserSmoke.value = state.censerSmoke;
    if (valCenserSmoke) valCenserSmoke.textContent = `${Math.round(state.censerSmoke)}%`;

    if (ctrlHeatHaze) ctrlHeatHaze.value = state.heatHaze;
    if (valHeatHaze) valHeatHaze.textContent = `${Math.round(state.heatHaze)}%`;

    if (ctrlBreathing) ctrlBreathing.value = state.breathing;
    if (valBreathing) valBreathing.textContent = `${Math.round(state.breathing)}%`;

    if (ctrlVentGlow) ctrlVentGlow.value = state.ventGlow;
    if (valVentGlow) valVentGlow.textContent = `${Math.round(state.ventGlow)}%`;

    if (ctrlBreathVapor) ctrlBreathVapor.value = state.breathVapor;
    if (valBreathVapor) valBreathVapor.textContent = `${Math.round(state.breathVapor)}%`;

    if (ctrlArmorSparks) ctrlArmorSparks.value = state.armorSparks;
    if (valArmorSparks) valArmorSparks.textContent = `${Math.round(state.armorSparks)}%`;

    if (ctrlFresnelRim) ctrlFresnelRim.value = state.fresnelRim;
    if (valFresnelRim) valFresnelRim.textContent = `${Math.round(state.fresnelRim)}%`;

    if (ctrlBokehFlakes) ctrlBokehFlakes.value = state.bokehFlakes;
    if (valBokehFlakes) valBokehFlakes.textContent = `${Math.round(state.bokehFlakes)}%`;

    if (ctrlWindGusts) ctrlWindGusts.value = state.windGusts;
    if (valWindGusts) valWindGusts.textContent = `${Math.round(state.windGusts)}%`;

    if (ctrlFilmGrain) ctrlFilmGrain.value = state.filmGrain;
    if (valFilmGrain) valFilmGrain.textContent = `${Math.round(state.filmGrain)}%`;
    if (filmGrainOverlay) {
      const gAmt = Math.max(0, Math.min(1.0, (state.filmGrain / 100) * 0.45));
      filmGrainOverlay.style.opacity = gAmt.toFixed(3);
      filmGrainOverlay.style.display = gAmt > 0.004 ? 'block' : 'none';
    }

    if (ctrlEyeEffects) ctrlEyeEffects.checked = !!state.eyeEffects;
    if (ctrlClickShockwave) ctrlClickShockwave.checked = !!state.clickShockwave;
    if (ctrlAudioReactive) ctrlAudioReactive.checked = !!state.audioReactive;

    if (ctrlAudioSens) ctrlAudioSens.value = state.audioSensitivity;
    if (valAudioSens) valAudioSens.textContent = `${Math.round(state.audioSensitivity)}%`;

    if (ctrlBassShake) ctrlBassShake.value = state.bassShake;
    if (valBassShake) valBassShake.textContent = `${Math.round(state.bassShake)}%`;

    if (ctrlClockEnable) ctrlClockEnable.checked = !!state.clockEnable;
    if (clockFontButtons && clockFontButtons.length) {
      clockFontButtons.forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-clock-font') === state.clockFont);
      });
    }
    if (clockLayoutButtons && clockLayoutButtons.length) {
      clockLayoutButtons.forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-clock-layout') === state.clockLayout);
      });
    }
    if (ctrlClock24h) ctrlClock24h.checked = !!state.clock24h;
    if (ctrlClockColor) ctrlClockColor.value = state.clockColor;
    if (valClockColor) valClockColor.textContent = state.clockColor.toLowerCase();
    if (ctrlClockSize) ctrlClockSize.value = state.clockSize;
    if (valClockSize) valClockSize.textContent = `${Math.round(state.clockSize)}%`;
    if (ctrlClockY) ctrlClockY.value = state.clockY;
    if (valClockY) valClockY.textContent = `${Math.round(state.clockY)}%`;
    if (ctrlClockOpacity) ctrlClockOpacity.value = state.clockOpacity;
    if (valClockOpacity) valClockOpacity.textContent = `${Math.round(state.clockOpacity)}%`;
    if (ctrlClockOutlineOnTop) ctrlClockOutlineOnTop.checked = !!state.clockOutlineOnTop;
    if (ctrlClockOutlineColor) ctrlClockOutlineColor.value = state.clockOutlineColor;
    if (valClockOutlineColor) valClockOutlineColor.textContent = state.clockOutlineColor.toLowerCase();
    if (ctrlClockOutlineWidth) ctrlClockOutlineWidth.value = state.clockOutlineWidth;
    if (valClockOutlineWidth) valClockOutlineWidth.textContent = Number(state.clockOutlineWidth).toFixed(1);
    if (ctrlClockOutlineOpacity) ctrlClockOutlineOpacity.value = state.clockOutlineOpacity;
    if (valClockOutlineOpacity) valClockOutlineOpacity.textContent = `${Math.round(state.clockOutlineOpacity)}%`;
  }

  function applySetting(name, val) {
    switch (name) {
      case 'character':
        switchCharacter(String(val));
        break;
      case 'background':
        switchBackground(String(val));
        break;
      case 'followCursor':
        state.followCursor = !!val;
        break;
      case 'lightX':
        state.lightX = safeFloat(val, state.lightX);
        break;
      case 'lightY':
        state.lightY = safeFloat(val, state.lightY);
        break;
      case 'lightZ':
        state.lightZ = safeFloat(val, state.lightZ);
        break;
      case 'lightColor':
        state.lightColor = String(val);
        state.lightColorRgb = hexToRgb(state.lightColor);
        rebuildParticleStamps();
        break;
      case 'lightIntensity':
        state.lightIntensity = safeFloat(val, state.lightIntensity);
        break;
      case 'lightRadius':
        state.lightRadius = safeFloat(val, state.lightRadius);
        break;
      case 'enableSecondary':
        state.enableSecondary = !!val;
        break;
      case 'secondaryColor':
        state.secondaryColor = String(val);
        state.secondaryColorRgb = hexToRgb(state.secondaryColor);
        rebuildParticleStamps();
        break;
      case 'secondaryIntensity':
        state.secondaryIntensity = safeFloat(val, state.secondaryIntensity);
        break;
      case 'secondaryZ':
        state.secondaryZ = safeFloat(val, state.secondaryZ);
        break;
      case 'bgRimIntensity':
        state.bgRimIntensity = safeFloat(val, state.bgRimIntensity);
        break;
      case 'bgRimSharpness':
        state.bgRimSharpness = safeFloat(val, state.bgRimSharpness);
        break;
      case 'eyeGlowColor':
        state.eyeGlowColor = String(val);
        state.eyeGlowColorRgb = hexToRgb(state.eyeGlowColor);
        rebuildParticleStamps();
        break;
      case 'eyeGlowIntensity':
        state.eyeGlowIntensity = safeFloat(val, state.eyeGlowIntensity);
        break;
      case 'eyeGlowSpread':
        state.eyeGlowSpread = safeFloat(val, state.eyeGlowSpread);
        break;
      case 'eyeGlowPulse':
        state.eyeGlowPulse = safeFloat(val, state.eyeGlowPulse);
        break;
      case 'specularStrength':
        state.specularStrength = safeFloat(val, state.specularStrength);
        break;
      case 'ambientLevel':
        state.ambientLevel = safeFloat(val, state.ambientLevel);
        break;
      case 'hazeDensity':
        state.hazeDensity = safeFloat(val, state.hazeDensity);
        break;
      case 'particleMode':
        state.particleMode = Math.round(safeFloat(val, state.particleMode));
        break;
      case 'particleShape':
        state.particleShape = Math.round(safeFloat(val, state.particleShape));
        rebuildParticleStamps();
        break;
      case 'particleBehavior':
        state.particleBehavior = Math.round(safeFloat(val, state.particleBehavior));
        break;
      case 'particleCount':
        state.particleCount = Math.max(0, Math.min(MAX_PARTICLES, Math.round(safeFloat(val, state.particleCount))));
        break;
      case 'particleSize':
        state.particleSize = safeFloat(val, state.particleSize);
        break;
      case 'particleSpeed':
        state.particleSpeed = safeFloat(val, state.particleSpeed);
        break;
      case 'particleOpacity':
        state.particleOpacity = safeFloat(val, state.particleOpacity);
        break;
      case 'particleStickiness':
        state.particleStickiness = safeFloat(val, state.particleStickiness);
        break;
      case 'artilleryFlash':
        state.artilleryFlash = safeFloat(val, state.artilleryFlash);
        break;
      case 'godRays':
        state.godRays = safeFloat(val, state.godRays);
        break;
      case 'censerSmoke':
        state.censerSmoke = safeFloat(val, state.censerSmoke);
        break;
      case 'heatHaze':
        state.heatHaze = safeFloat(val, state.heatHaze);
        break;
      case 'breathing':
        state.breathing = safeFloat(val, state.breathing);
        break;
      case 'ventGlow':
        state.ventGlow = safeFloat(val, state.ventGlow);
        break;
      case 'breathVapor':
        state.breathVapor = safeFloat(val, state.breathVapor);
        break;
      case 'armorSparks':
        state.armorSparks = safeFloat(val, state.armorSparks);
        break;
      case 'eyeEffects':
        state.eyeEffects = !!val;
        break;
      case 'fresnelRim':
        state.fresnelRim = safeFloat(val, state.fresnelRim);
        break;
      case 'bokehFlakes':
        state.bokehFlakes = safeFloat(val, state.bokehFlakes);
        break;
      case 'windGusts':
        state.windGusts = safeFloat(val, state.windGusts);
        break;
      case 'filmGrain':
        state.filmGrain = safeFloat(val, state.filmGrain);
        break;
      case 'clickShockwave':
        state.clickShockwave = !!val;
        break;
      case 'audioReactive':
        state.audioReactive = !!val;
        break;
      case 'audioSensitivity':
        state.audioSensitivity = safeFloat(val, state.audioSensitivity);
        break;
      case 'bassShake':
        state.bassShake = safeFloat(val, state.bassShake);
        break;
      case 'clockEnable':
        state.clockEnable = !!val;
        clockDirty = true;
        break;
      case 'clockFont':
        if (CLOCK_FONTS[String(val)]) state.clockFont = String(val);
        clockDirty = true;
        break;
      case 'clockLayout':
        state.clockLayout = String(val);
        clockDirty = true;
        break;
      case 'clock24h':
        state.clock24h = !!val;
        clockDirty = true;
        break;
      case 'clockColor':
        state.clockColor = String(val);
        clockDirty = true;
        break;
      case 'clockSize':
        state.clockSize = safeFloat(val, state.clockSize);
        clockDirty = true;
        break;
      case 'clockY':
        state.clockY = safeFloat(val, state.clockY);
        clockDirty = true;
        break;
      case 'clockOpacity':
        state.clockOpacity = safeFloat(val, state.clockOpacity);
        break;
      case 'clockOutlineOnTop':
        state.clockOutlineOnTop = !!val;
        clockDirty = true;
        break;
      case 'clockOutlineColor':
        state.clockOutlineColor = String(val);
        clockDirty = true;
        break;
      case 'clockOutlineWidth':
        state.clockOutlineWidth = safeFloat(val, state.clockOutlineWidth);
        clockDirty = true;
        break;
      case 'clockOutlineOpacity':
        state.clockOutlineOpacity = safeFloat(val, state.clockOutlineOpacity);
        break;
      default:
        return;
    }
    syncHudFromState();
  }

  function toggleHud(force) {
    if (!controlsHud) return;
    const shouldHide = typeof force === 'boolean'
      ? !force
      : !controlsHud.classList.contains('hidden');
    controlsHud.classList.toggle('hidden', shouldHide);
    if (hudToggleBtn) hudToggleBtn.classList.toggle('active', !shouldHide);
  }

  function bindEvents() {
    window.addEventListener('resize', resizeCanvas);

    window.addEventListener('pointermove', (e) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const nx = Math.min(Math.max(e.clientX / w, 0), 1);
      const ny = 1.0 - Math.min(Math.max(e.clientY / h, 0), 1);
      state.cursorVelX = (nx - state.prevCursorX) * 9.0;
      state.cursorVelY = (ny - state.prevCursorY) * 9.0;
      state.prevCursorX = nx;
      state.prevCursorY = ny;
      state.targetX = nx;
      state.targetY = ny;
    });

    window.addEventListener('pointerdown', (e) => {
      if (e.target && (e.target.closest('#controlsHud') || e.target.closest('#hudToggleBtn'))) {
        return;
      }
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const nx = Math.min(Math.max(e.clientX / w, 0), 1);
      const ny = 1.0 - Math.min(Math.max(e.clientY / h, 0), 1);
      triggerClickShockwave(nx, ny);
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 's' || e.key === 'S') {
        toggleHud();
      }
    });

    if (hudToggleBtn) hudToggleBtn.addEventListener('click', () => toggleHud());
    if (ctrlFollowCursor) ctrlFollowCursor.addEventListener('change', (e) => applySetting('followCursor', e.target.checked));
    if (ctrlLightX) ctrlLightX.addEventListener('input', (e) => applySetting('lightX', e.target.value));
    if (ctrlLightY) ctrlLightY.addEventListener('input', (e) => applySetting('lightY', e.target.value));
    if (ctrlLightZ) ctrlLightZ.addEventListener('input', (e) => applySetting('lightZ', e.target.value));
    if (ctrlLightColor) ctrlLightColor.addEventListener('input', (e) => applySetting('lightColor', e.target.value));
    if (ctrlIntensity) ctrlIntensity.addEventListener('input', (e) => applySetting('lightIntensity', e.target.value));
    if (ctrlRadius) ctrlRadius.addEventListener('input', (e) => applySetting('lightRadius', e.target.value));
    if (ctrlEnableSecondary) ctrlEnableSecondary.addEventListener('change', (e) => applySetting('enableSecondary', e.target.checked));
    if (ctrlSecondaryColor) ctrlSecondaryColor.addEventListener('input', (e) => applySetting('secondaryColor', e.target.value));
    if (ctrlSecondaryIntensity) ctrlSecondaryIntensity.addEventListener('input', (e) => applySetting('secondaryIntensity', e.target.value));
    if (ctrlSecondaryZ) ctrlSecondaryZ.addEventListener('input', (e) => applySetting('secondaryZ', e.target.value));
    if (ctrlBgRimIntensity) ctrlBgRimIntensity.addEventListener('input', (e) => applySetting('bgRimIntensity', e.target.value));
    if (ctrlBgRimSharpness) ctrlBgRimSharpness.addEventListener('input', (e) => applySetting('bgRimSharpness', e.target.value));
    if (ctrlEyeColor) ctrlEyeColor.addEventListener('input', (e) => applySetting('eyeGlowColor', e.target.value));
    if (ctrlEyeGlow) ctrlEyeGlow.addEventListener('input', (e) => applySetting('eyeGlowIntensity', e.target.value));
    if (ctrlEyeSpread) ctrlEyeSpread.addEventListener('input', (e) => applySetting('eyeGlowSpread', e.target.value));
    if (ctrlEyePulse) ctrlEyePulse.addEventListener('input', (e) => applySetting('eyeGlowPulse', e.target.value));
    if (ctrlSpecular) ctrlSpecular.addEventListener('input', (e) => applySetting('specularStrength', e.target.value));
    if (ctrlAmbient) ctrlAmbient.addEventListener('input', (e) => applySetting('ambientLevel', e.target.value));
    if (ctrlHaze) ctrlHaze.addEventListener('input', (e) => applySetting('hazeDensity', e.target.value));
    if (ctrlParticleCount) ctrlParticleCount.addEventListener('input', (e) => applySetting('particleCount', e.target.value));
    if (ctrlParticleSize) ctrlParticleSize.addEventListener('input', (e) => applySetting('particleSize', e.target.value));
    if (ctrlParticleSpeed) ctrlParticleSpeed.addEventListener('input', (e) => applySetting('particleSpeed', e.target.value));
    if (ctrlParticles) ctrlParticles.addEventListener('input', (e) => applySetting('particleOpacity', e.target.value));
    if (ctrlStickiness) ctrlStickiness.addEventListener('input', (e) => applySetting('particleStickiness', e.target.value));
    if (ctrlArtillery) ctrlArtillery.addEventListener('input', (e) => applySetting('artilleryFlash', e.target.value));
    if (ctrlGodRays) ctrlGodRays.addEventListener('input', (e) => applySetting('godRays', e.target.value));
    if (ctrlCenserSmoke) ctrlCenserSmoke.addEventListener('input', (e) => applySetting('censerSmoke', e.target.value));
    if (ctrlHeatHaze) ctrlHeatHaze.addEventListener('input', (e) => applySetting('heatHaze', e.target.value));
    if (ctrlBreathing) ctrlBreathing.addEventListener('input', (e) => applySetting('breathing', e.target.value));
    if (ctrlVentGlow) ctrlVentGlow.addEventListener('input', (e) => applySetting('ventGlow', e.target.value));
    if (ctrlBreathVapor) ctrlBreathVapor.addEventListener('input', (e) => applySetting('breathVapor', e.target.value));
    if (ctrlArmorSparks) ctrlArmorSparks.addEventListener('input', (e) => applySetting('armorSparks', e.target.value));
    if (ctrlFresnelRim) ctrlFresnelRim.addEventListener('input', (e) => applySetting('fresnelRim', e.target.value));
    if (ctrlBokehFlakes) ctrlBokehFlakes.addEventListener('input', (e) => applySetting('bokehFlakes', e.target.value));
    if (ctrlWindGusts) ctrlWindGusts.addEventListener('input', (e) => applySetting('windGusts', e.target.value));
    if (ctrlFilmGrain) ctrlFilmGrain.addEventListener('input', (e) => applySetting('filmGrain', e.target.value));
    if (ctrlEyeEffects) ctrlEyeEffects.addEventListener('change', (e) => applySetting('eyeEffects', e.target.checked));
    if (ctrlClickShockwave) ctrlClickShockwave.addEventListener('change', (e) => applySetting('clickShockwave', e.target.checked));
    if (ctrlAudioReactive) ctrlAudioReactive.addEventListener('change', (e) => applySetting('audioReactive', e.target.checked));
    if (ctrlAudioSens) ctrlAudioSens.addEventListener('input', (e) => applySetting('audioSensitivity', e.target.value));
    if (ctrlBassShake) ctrlBassShake.addEventListener('input', (e) => applySetting('bassShake', e.target.value));
    if (ctrlClockEnable) ctrlClockEnable.addEventListener('change', (e) => applySetting('clockEnable', e.target.checked));
    if (ctrlClock24h) ctrlClock24h.addEventListener('change', (e) => applySetting('clock24h', e.target.checked));
    if (ctrlClockColor) ctrlClockColor.addEventListener('input', (e) => applySetting('clockColor', e.target.value));
    if (ctrlClockSize) ctrlClockSize.addEventListener('input', (e) => applySetting('clockSize', e.target.value));
    if (ctrlClockY) ctrlClockY.addEventListener('input', (e) => applySetting('clockY', e.target.value));
    if (ctrlClockOpacity) ctrlClockOpacity.addEventListener('input', (e) => applySetting('clockOpacity', e.target.value));
    if (ctrlClockOutlineOnTop) ctrlClockOutlineOnTop.addEventListener('change', (e) => applySetting('clockOutlineOnTop', e.target.checked));
    if (ctrlClockOutlineColor) ctrlClockOutlineColor.addEventListener('input', (e) => applySetting('clockOutlineColor', e.target.value));
    if (ctrlClockOutlineWidth) ctrlClockOutlineWidth.addEventListener('input', (e) => applySetting('clockOutlineWidth', e.target.value));
    if (ctrlClockOutlineOpacity) ctrlClockOutlineOpacity.addEventListener('input', (e) => applySetting('clockOutlineOpacity', e.target.value));

    if (clockFontButtons && clockFontButtons.length) {
      clockFontButtons.forEach((btn) => {
        btn.addEventListener('click', () => applySetting('clockFont', btn.getAttribute('data-clock-font')));
      });
    }
    if (clockLayoutButtons && clockLayoutButtons.length) {
      clockLayoutButtons.forEach((btn) => {
        btn.addEventListener('click', () => applySetting('clockLayout', btn.getAttribute('data-clock-layout')));
      });
    }

    if (characterButtons && characterButtons.length) {
      characterButtons.forEach((btn) => {
        btn.addEventListener('click', () => applySetting('character', btn.getAttribute('data-character')));
      });
    }
    if (backgroundButtons && backgroundButtons.length) {
      backgroundButtons.forEach((btn) => {
        btn.addEventListener('click', () => applySetting('background', btn.getAttribute('data-background')));
      });
    }
    if (modeButtons && modeButtons.length) {
      modeButtons.forEach((btn) => {
        btn.addEventListener('click', () => applySetting('particleMode', btn.getAttribute('data-mode')));
      });
    }
    if (shapeButtons && shapeButtons.length) {
      shapeButtons.forEach((btn) => {
        btn.addEventListener('click', () => applySetting('particleShape', btn.getAttribute('data-shape')));
      });
    }
    if (behaviorButtons && behaviorButtons.length) {
      behaviorButtons.forEach((btn) => {
        btn.addEventListener('click', () => applySetting('particleBehavior', btn.getAttribute('data-behavior')));
      });
    }

    document.querySelectorAll('.swatch').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-target') || 'lightColor';
        const color = btn.getAttribute('data-color');
        if (color) applySetting(target, color);
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        Object.keys(DEFAULTS).forEach((k) => applySetting(k, DEFAULTS[k]));
      });
    }

    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      state.isWebGLReady = false;
    }, false);

    canvas.addEventListener('webglcontextrestored', () => {
      initWebGL();
    }, false);
  }

  function weColorToHex(rgbStr) {
    if (typeof rgbStr !== 'string') return '#ffb366';
    if (rgbStr.trim().startsWith('#')) return rgbStr.trim();
    const parts = rgbStr.trim().split(/\s+/).map(Number);
    if (parts.length < 3 || !parts.every(Number.isFinite)) return '#ffb366';
    const toHex = (v) => Math.max(0, Math.min(255, Math.round(v * 255)))
      .toString(16)
      .padStart(2, '0');
    return `#${toHex(parts[0])}${toHex(parts[1])}${toHex(parts[2])}`;
  }

  window.wallpaperPropertyListener = {
    applyUserProperties: function (properties) {
      if (!properties) return;
      if (properties.character) applySetting('character', properties.character.value);
      if (properties.background) applySetting('background', properties.background.value);
      if (properties.followCursor) applySetting('followCursor', properties.followCursor.value);
      if (properties.lightX) applySetting('lightX', properties.lightX.value);
      if (properties.lightY) applySetting('lightY', properties.lightY.value);
      if (properties.lightZ) applySetting('lightZ', properties.lightZ.value);
      if (properties.lightColor) applySetting('lightColor', weColorToHex(properties.lightColor.value));
      if (properties.lightIntensity) applySetting('lightIntensity', properties.lightIntensity.value);
      if (properties.lightRadius) applySetting('lightRadius', properties.lightRadius.value);
      if (properties.enableSecondary) applySetting('enableSecondary', properties.enableSecondary.value);
      if (properties.secondaryColor) applySetting('secondaryColor', weColorToHex(properties.secondaryColor.value));
      if (properties.secondaryIntensity) applySetting('secondaryIntensity', properties.secondaryIntensity.value);
      if (properties.secondaryZ) applySetting('secondaryZ', properties.secondaryZ.value);
      if (properties.bgRimIntensity) applySetting('bgRimIntensity', properties.bgRimIntensity.value);
      if (properties.bgRimSharpness) applySetting('bgRimSharpness', properties.bgRimSharpness.value);
      if (properties.eyeGlowColor) applySetting('eyeGlowColor', weColorToHex(properties.eyeGlowColor.value));
      if (properties.eyeGlowIntensity) applySetting('eyeGlowIntensity', properties.eyeGlowIntensity.value);
      if (properties.eyeGlowSpread) applySetting('eyeGlowSpread', properties.eyeGlowSpread.value);
      if (properties.eyeGlowPulse) applySetting('eyeGlowPulse', properties.eyeGlowPulse.value);
      if (properties.specularStrength) applySetting('specularStrength', properties.specularStrength.value);
      if (properties.ambientLevel) applySetting('ambientLevel', properties.ambientLevel.value);
      if (properties.hazeDensity) applySetting('hazeDensity', properties.hazeDensity.value);
      if (properties.particleMode) applySetting('particleMode', properties.particleMode.value);
      if (properties.particleShape) applySetting('particleShape', properties.particleShape.value);
      if (properties.particleBehavior) applySetting('particleBehavior', properties.particleBehavior.value);
      if (properties.particleCount) applySetting('particleCount', properties.particleCount.value);
      if (properties.particleSize) applySetting('particleSize', properties.particleSize.value);
      if (properties.particleSpeed) applySetting('particleSpeed', properties.particleSpeed.value);
      if (properties.particleOpacity) applySetting('particleOpacity', properties.particleOpacity.value);
      if (properties.particleStickiness) applySetting('particleStickiness', properties.particleStickiness.value);
      if (properties.artilleryFlash) applySetting('artilleryFlash', properties.artilleryFlash.value);
      if (properties.godRays) applySetting('godRays', properties.godRays.value);
      if (properties.censerSmoke) applySetting('censerSmoke', properties.censerSmoke.value);
      if (properties.heatHaze) applySetting('heatHaze', properties.heatHaze.value);
      if (properties.breathing) applySetting('breathing', properties.breathing.value);
      if (properties.ventGlow) applySetting('ventGlow', properties.ventGlow.value);
      if (properties.breathVapor) applySetting('breathVapor', properties.breathVapor.value);
      if (properties.armorSparks) applySetting('armorSparks', properties.armorSparks.value);
      if (properties.eyeEffects) applySetting('eyeEffects', properties.eyeEffects.value);
      if (properties.fresnelRim) applySetting('fresnelRim', properties.fresnelRim.value);
      if (properties.bokehFlakes) applySetting('bokehFlakes', properties.bokehFlakes.value);
      if (properties.windGusts) applySetting('windGusts', properties.windGusts.value);
      if (properties.filmGrain) applySetting('filmGrain', properties.filmGrain.value);
      if (properties.clickShockwave) applySetting('clickShockwave', properties.clickShockwave.value);
      if (properties.audioReactive) applySetting('audioReactive', properties.audioReactive.value);
      if (properties.audioSensitivity) applySetting('audioSensitivity', properties.audioSensitivity.value);
      if (properties.bassShake) applySetting('bassShake', properties.bassShake.value);
      if (properties.clockEnable) applySetting('clockEnable', properties.clockEnable.value);
      if (properties.clockFont) applySetting('clockFont', properties.clockFont.value);
      if (properties.clockLayout) applySetting('clockLayout', properties.clockLayout.value);
      if (properties.clock24h) applySetting('clock24h', properties.clock24h.value);
      if (properties.clockColor) applySetting('clockColor', weColorToHex(properties.clockColor.value));
      if (properties.clockSize) applySetting('clockSize', properties.clockSize.value);
      if (properties.clockY) applySetting('clockY', properties.clockY.value);
      if (properties.clockOpacity) applySetting('clockOpacity', properties.clockOpacity.value);
      if (properties.clockOutlineOnTop) applySetting('clockOutlineOnTop', properties.clockOutlineOnTop.value);
      if (properties.clockOutlineColor) applySetting('clockOutlineColor', weColorToHex(properties.clockOutlineColor.value));
      if (properties.clockOutlineWidth) applySetting('clockOutlineWidth', properties.clockOutlineWidth.value);
      if (properties.clockOutlineOpacity) applySetting('clockOutlineOpacity', properties.clockOutlineOpacity.value);
    }
  };

  function registerAudio() {
    try {
      if (typeof window.wallpaperRegisterAudioListener === 'function') {
        window.wallpaperRegisterAudioListener((audioArray) => {
          if (!audioArray || audioArray.length < 16) return;
          let sum = 0;
          let peak = 0;
          // Focus on sub-bass & kick drum bins (0..5 left + 64..69 right)
          for (let i = 0; i < 6; i++) {
            const vL = Number.isFinite(audioArray[i]) ? audioArray[i] : 0;
            const vR = Number.isFinite(audioArray[i + 64]) ? audioArray[i + 64] : 0;
            const v = (vL + vR) * 0.5;
            sum += v;
            if (v > peak) peak = v;
          }
          const avg = sum / 6;
          // Blend average + peak with mild nonlinear punch for crisp bass response
          fx.audioBassRaw = Math.min(2.0, Math.pow(Math.max(0, avg * 0.55 + peak * 0.45), 0.85) * 2.6);
        });
      }
    } catch (e) {}
  }

  function startApp() {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlChar = params.get('char');
      const urlBg = params.get('bg');
      if (urlChar && CHARACTERS[urlChar]) state.character = urlChar;
      if (urlBg && BACKGROUNDS[urlBg]) state.background = urlBg;
    } catch (e) {}
    initSurfaceGrid();
    rebuildParticleStamps();
    initParticles();
    initBokehFlakes();
    bindEvents();
    registerAudio();
    syncHudFromState();
    // Re-render clock canvases once bundled @font-face web fonts finish loading
    try {
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => { clockDirty = true; });
      }
    } catch (e) {}
    recordStage('2_preloading_images');

    const initChar = getActiveChar();
    const initBg = getActiveBg();
    const preloadList = [
      { key: 'marine', url: initChar.albedoUrl },
      { key: 'marineNorm', url: initChar.normalUrl },
      { key: 'bg', url: initBg.albedoUrl },
      { key: 'bgNorm', url: initBg.normalUrl }
    ];
    if (initBg.fgUrl) {
      preloadList.push({ key: 'bgFg', url: initBg.fgUrl });
    }
    preloadImages(preloadList, () => {
      if (loadedImages.marine && loadedImages.marineNorm) {
        charImageCache[initChar.id] = { albedo: loadedImages.marine, normal: loadedImages.marineNorm };
      }
      if (loadedImages.bg && loadedImages.bgNorm) {
        bgImageCache[initBg.id] = { albedo: loadedImages.bg, normal: loadedImages.bgNorm, fg: loadedImages.bgFg || null };
      }
      recordStage('2b_images_loaded');
      if (initWebGL()) {
        requestAnimationFrame(renderFrame);
      }
    });
  }

  if (document.readyState === 'complete') {
    startApp();
  } else {
    window.addEventListener('load', startApp);
  }
})();
