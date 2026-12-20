/**
 * MAGE • PYROMANCER PARALLAX WALLPAPER ENGINE
 * - 5-plane 3D depth parallax (Sky, Mid Ruins, Fore Ruins, Character+Flame, Sparks)
 * - Animated 6-frame character & 12-frame staff flame aligned at staff tip
 * - Procedural floating embers + subtle staff glow
 * - Screen-space noise overlay (mix-blend-mode: overlay)
 * - Full Wallpaper Engine property & audio reactivity support
 */

(function () {
  'use strict';

  // --- Configuration State ---
  const config = {
    parallaxIntensity: 0.20,   // 0.0 to 2.5 (Default: 20%)
    zoomScale: 1.08,           // 1.02 to 1.35 (Default: 108%)
    smoothing: 0.04,           // 0.02 to 0.30 (Default: 0.04)
    maxTilt: 3.0,              // 0 to 12 degrees (Default: 3.0°)
    enableIdleFloat: true,     // Subtle breathing motion when cursor is idle
    idleFloatStrength: 1.0,    // 0.0 to 2.0 (Default: 100%)
    idleTimeoutMs: 2500,

    // Layer Depths (px at intensity 1.0)
    depthBase: -18,            // 1.jpeg (deep sky)
    depthEmberBack: 2,         // back particles between sky and mid ruins
    depthMid: 18,              // 2.png (midground arches)
    depthFore: 42,             // 3.png (foreground pillars)
    depthCalendar: 52,         // calendar behind character
    depthClock: 52,            // clock behind character
    depthClockTop: 74,         // contoured clock duplicate on top
    depthEmberMid: 56,         // mid particles behind character
    depthChar: 24,             // char + flame (reduced parallax)
    depthParticles: 105,       // partikles.png

    // Individual Layer Scales (multiplier on top of zoomScale)
    scaleBase: 1.0,
    scaleMid: 1.0,
    scaleFore: 1.0,
    scaleChar: 1.0,
    scaleParticles: 1.0,

    // Calendar Widget
    showCalendar: true,
    calendarOpacity: 0.88,
    calendarX: 5.5,            // % from left
    calendarY: 8.5,            // % from top
    calendarScale: 1.0,        // 0.5 to 1.5

    // Clock Widget
    showClock: true,
    clockOpacity: 0.90,
    clockOutlineOpacity: 0.65,
    clockOutlineThickness: 1.25,
    clockX: 5.5,               // % from left
    clockY: 44.0,              // % from top
    clockScale: 1.0,           // 0.5 to 1.5
    clock24h: true,
    clockShowSeconds: true,

    // Sprite Animation
    charFps: 10,               // 1 to 24 FPS
    flameFps: 14,              // 1 to 30 FPS
    enableFlameGlow: true,     // Warm pulsing glow around staff tip
    enableEmbers: true,        // Procedural rising embers

    // Distort Transform (Character + Flames)
    distortIntensity: 1.0,     // 0.0 to 2.5 (Default: 100%)

    // Cursor Normal-Map Lighting (Matte Anime Cel-Shading FX)
    enableCursorLight: true,
    cursorLightIntensity: 1.0, // 0.0 to 3.0 (Default: 100%)
    cursorLightRadius: 1.25,   // 0.2 to 2.5 (Default: 125%)
    cursorLightColor: [1.0, 0.80, 0.62],
    cursorShadowColor: [0.12, 0.15, 0.30],
    cursorShadowStrength: 0.38,// 0.0 to 1.0 (Default: 38%)
    celHardness: 0.88,         // 0.0 (smooth) to 1.0 (crisp anime cel)
    celThreshold: 0.26,        // 0.0 to 0.8 (Default: 26%)

    // Oppositional Circular Rim Light
    enableRimLight: true,
    rimLightColor: [0.22, 0.72, 1.0],
    rimLightIntensity: 1.2,    // 0.0 to 3.0 (Default: 120%)
    rimLightRadius: 1.2,       // 0.2 to 2.5 (Default: 120%)
    rimLightOrbitRadius: 0.38, // 0.10 to 0.70 (Default: 38%)
    rimCenterX: 0.50,          // 0.10 to 0.90 (Default: 50%)
    rimCenterY: 0.52,          // 0.10 to 0.90 (Default: 52%)
    showRimDebug: true,        // Show/Hide debug dot & center pivot

    // Eye Glow (activates when cursor > 1/3 screen away from eyes)
    enableEyeGlow: true,
    eyeGlowIntensity: 1.0,     // 0.0 to 2.0 (Default: 100%)
    eyeGlowColor: [0.72, 0.25, 1.0],

    // Post-processing
    noiseOpacity: 0.45,        // 0.0 to 1.0
    noiseBlendMode: 'overlay', // 'overlay', 'soft-light', 'screen'
    torchGlowOpacity: 0.75,    // 0.0 to 1.0
    torchGlowBlendMode: 'screen', // 'screen', 'soft-light'
    // Edge Chroma & Screen Curvature
    edgeChroma: 25,            // 0 to 100% (Default: 25%)
    screenCurvature: 18        // 0 to 100% (Default: 18%)
  };

  // --- Sprite Definitions ---
  const CHAR_FRAMES = [
    'char/1.png',
    'char/2.png',
    'char/3.png',
    'char/4.png',
    'char/5.png',
    'char/6.png'
  ];

  const FLAME_FRAMES = [
    { src: 'flame/flame_01.png', cx: 168, cy: 656 },
    { src: 'flame/flame_02.png', cx: 170, cy: 655 },
    { src: 'flame/flame_03.png', cx: 178, cy: 653 },
    { src: 'flame/flame_04.png', cx: 163, cy: 639 },
    { src: 'flame/flame_05.png', cx: 172, cy: 639 },
    { src: 'flame/flame_06.png', cx: 181, cy: 640 },
    { src: 'flame/flame_07.png', cx: 169, cy: 614 },
    { src: 'flame/flame_08.png', cx: 178, cy: 614 },
    { src: 'flame/flame_09.png', cx: 186, cy: 614 },
    { src: 'flame/flame_10.png', cx: 161, cy: 623 },
    { src: 'flame/flame_11.png', cx: 162, cy: 632 },
    { src: 'flame/flame_12.png', cx: 178, cy: 638 }
  ];

  const STAFF_ANCHOR_X = 1991;
  const STAFF_ANCHOR_Y = 952;
  const FLAME_SCALE = 1.48;
  const LEFT_EYE_PX = { x: 1203, y: 516 };
  const RIGHT_EYE_PX = { x: 1347, y: 516 };
  const EYE_CENTER_UV = { x: 1275 / 2626, y: 516 / 1472 };

  // --- DOM Elements ---
  const elements = {
    viewport: document.getElementById('parallaxViewport'),
    bgScene: document.getElementById('bgScene'),
    fgScene: document.getElementById('fgScene'),
    layerBase: document.getElementById('layerBase'),
    emberCanvasBack: document.getElementById('emberCanvasBack'),
    layerMid: document.getElementById('layerMid'),
    layerFore: document.getElementById('layerFore'),
    calendarLayer: document.getElementById('calendarLayer'),
    calMonth: document.getElementById('calMonth'),
    calYear: document.getElementById('calYear'),
    calWeekday: document.getElementById('calWeekday'),
    calGrid: document.getElementById('calGrid'),
    clockLayer: document.getElementById('clockLayer'),
    clockMain: document.getElementById('clockMain'),
    clockSec: document.getElementById('clockSec'),
    clockAmPm: document.getElementById('clockAmPm'),
    clockWeekday: document.getElementById('clockWeekday'),
    clockDateRest: document.getElementById('clockDateRest'),
    clockTopLayer: document.getElementById('clockTopLayer'),
    clockTopMain: document.getElementById('clockTopMain'),
    clockTopSec: document.getElementById('clockTopSec'),
    clockTopAmPm: document.getElementById('clockTopAmPm'),
    clockTopWeekday: document.getElementById('clockTopWeekday'),
    clockTopDateRest: document.getElementById('clockTopDateRest'),
    emberCanvasMid: document.getElementById('emberCanvasMid'),
    layerChar: document.getElementById('layerChar'),
    layerParticles: document.getElementById('layerParticles'),
    torchGlowLayer: document.getElementById('torchGlowLayer'),
    rShiftFe: document.getElementById('rShiftFe'),
    bShiftFe: document.getElementById('bShiftFe'),
    curvatureMapFe: document.getElementById('curvatureMapFe'),
    curvatureDispFe: document.getElementById('curvatureDispFe'),
    focusVignette: document.getElementById('focusVignette'),
    edgeChromaVignette: document.getElementById('edgeChromaVignette'),
    emberCanvas: document.getElementById('emberCanvas'),
    noiseOverlay: document.getElementById('noiseOverlay')
  };

  const gl = elements.layerChar
    ? elements.layerChar.getContext('webgl', { alpha: true, premultipliedAlpha: false, antialias: true })
    : null;
  const emberBackCtx = elements.emberCanvasBack ? elements.emberCanvasBack.getContext('2d') : null;
  const emberMidCtx = elements.emberCanvasMid ? elements.emberCanvasMid.getContext('2d') : null;
  const emberCtx = elements.emberCanvas ? elements.emberCanvas.getContext('2d') : null;

  // --- WebGL Shaders & State for Normal-Mapped Character + Flame ---
  let glState = null;

  function compileShader(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn('Shader compile error:', gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function createProgram(vsSrc, fsSrc) {
    const vs = compileShader(gl.VERTEX_SHADER, vsSrc);
    const fs = compileShader(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn('Program link error:', gl.getProgramInfoLog(prog));
      return null;
    }
    return prog;
  }

  function uploadTexture(img) {
    if (!gl) return null;
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    return tex;
  }

  function initWebGL() {
    if (!gl) return;

    const charVS = `
      attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    const charFS = `
      precision highp float;
      varying vec2 v_uv;
      uniform sampler2D u_charTex;
      uniform sampler2D u_normalTex;
      uniform int u_hasNormal;
      uniform int u_enableLight;
      uniform vec2 u_lightPos;
      uniform float u_lightZ;
      uniform float u_falloff;
      uniform float u_intensity;
      uniform vec3 u_lightColor;
      uniform vec3 u_shadowColor;
      uniform float u_shadowStrength;
      uniform float u_celHardness;
      uniform float u_celThreshold;
      uniform int u_enableRimLight;
      uniform vec2 u_rimPos;
      uniform float u_rimFalloff;
      uniform float u_rimIntensity;
      uniform vec3 u_rimColor;
      uniform float u_eyeGlow;
      uniform vec3 u_eyeGlowColor;
      uniform float u_aspect;

      void main() {
        vec4 albedo = texture2D(u_charTex, v_uv);
        if (albedo.a < 0.004) discard;

        if ((u_enableLight == 0 || u_intensity <= 0.001) && (u_enableRimLight == 0 || u_rimIntensity <= 0.001) && u_eyeGlow <= 0.001) {
          gl_FragColor = albedo;
          return;
        }
        if (u_hasNormal == 0) {
          gl_FragColor = albedo;
          return;
        }

        vec4 nSample = texture2D(u_normalTex, v_uv);
        float normalMask = smoothstep(0.05, 0.45, nSample.a);
        if (normalMask <= 0.001) {
          gl_FragColor = albedo;
          return;
        }

        vec3 N = normalize(nSample.rgb * 2.0 - 1.0);
        float edge = mix(0.24, 0.04, u_celHardness);

        // Preserve black anime ink outlines (do not wash out dark linework)
        float luma = dot(albedo.rgb, vec3(0.299, 0.587, 0.114));
        float inkMask = smoothstep(0.05, 0.20, luma);

        vec3 shaded = albedo.rgb;

        // 1. Primary Cursor Key Light (Matte Anime Cel-Shading)
        if (u_enableLight == 1 && u_intensity > 0.001) {
          vec2 delta = vec2((u_lightPos.x - v_uv.x) * u_aspect, -(u_lightPos.y - v_uv.y));
          float dist = length(delta);
          vec3 L = normalize(vec3(delta, u_lightZ));

          float atten = 1.0 / (1.0 + dist * dist * u_falloff);
          float ndotl = max(dot(N, L), 0.0) * atten;

          float celBand1 = smoothstep(u_celThreshold - edge, u_celThreshold + edge, ndotl);
          float t2 = u_celThreshold + 0.36;
          float celBand2 = smoothstep(t2 - edge, t2 + edge, ndotl);

          float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 2.5);
          float rimStep = smoothstep(0.35 - edge, 0.35 + edge, fresnel * celBand1);

          vec3 shadowTint = albedo.rgb * mix(vec3(1.0), u_shadowColor * 2.1, u_shadowStrength);
          vec3 keyTint = mix(vec3(1.0), u_lightColor, 0.55);
          vec3 litColor = albedo.rgb * keyTint * (1.0 + (celBand1 * 0.26 + celBand2 * 0.18) * u_intensity)
                        + albedo.rgb * u_lightColor * rimStep * 0.16 * u_intensity;

          shaded = mix(shadowTint, litColor, celBand1);
        }

        // 2. Oppositional Circular Rim Light (Separate Color)
        if (u_enableRimLight == 1 && u_rimIntensity > 0.001) {
          vec2 rDelta = vec2((u_rimPos.x - v_uv.x) * u_aspect, -(u_rimPos.y - v_uv.y));
          float rDist = length(rDelta);
          vec3 L_rim = normalize(vec3(rDelta, 0.22));

          float rAtten = 1.0 / (1.0 + rDist * rDist * u_rimFalloff);
          float rNdotL = max(dot(N, L_rim), 0.0) * rAtten;
          float rFresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 1.6);
          float rFactor = rNdotL * (0.45 + 0.55 * rFresnel);
          float rCel = smoothstep(0.14 - edge, 0.14 + edge, rFactor);

          shaded += mix(albedo.rgb, vec3(1.0), 0.35) * u_rimColor * rCel * 0.48 * u_rimIntensity;
        }

        // 3. Normal-Mapped Eye Glow Point Lights (when cursor > 1/3 screen away)
        if (u_eyeGlow > 0.001) {
          vec2 e1Delta = vec2((0.4581 - v_uv.x) * u_aspect, -(0.3505 - v_uv.y));
          vec2 e2Delta = vec2((0.5129 - v_uv.x) * u_aspect, -(0.3505 - v_uv.y));
          float e1Atten = 1.0 / (1.0 + dot(e1Delta, e1Delta) * 52.0);
          float e2Atten = 1.0 / (1.0 + dot(e2Delta, e2Delta) * 52.0);
          vec3 L_e1 = normalize(vec3(e1Delta, 0.08));
          vec3 L_e2 = normalize(vec3(e2Delta, 0.08));
          float eNdotL = max(max(dot(N, L_e1), 0.0) * e1Atten, max(dot(N, L_e2), 0.0) * e2Atten);
          float eCel = smoothstep(0.07 - edge, 0.07 + edge, eNdotL);
          float eFresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 1.8);
          float eRim = smoothstep(0.25 - edge, 0.25 + edge, eFresnel * eCel);

          shaded += (albedo.rgb * 0.65 + vec3(0.35)) * u_eyeGlowColor * (eCel * 0.52 + eRim * 0.28) * u_eyeGlow;
        }

        vec3 celResult = mix(albedo.rgb, shaded, inkMask);
        vec3 finalRgb = mix(albedo.rgb, clamp(celResult, 0.0, 1.0), normalMask);

        // Boost purple irises when eye glow is active
        if (u_eyeGlow > 0.001) {
          vec2 eL = vec2((v_uv.x - 0.4581) * u_aspect, v_uv.y - 0.3505);
          vec2 eR = vec2((v_uv.x - 0.5129) * u_aspect, v_uv.y - 0.3505);
          float eyeMask = max(1.0 - smoothstep(0.015, 0.042, length(eL)), 1.0 - smoothstep(0.015, 0.042, length(eR)));
          float purpleIris = smoothstep(0.42, 0.68, albedo.b) * smoothstep(0.35, 0.60, albedo.r) * (1.0 - smoothstep(0.35, 0.58, albedo.g));
          finalRgb += u_eyeGlowColor * eyeMask * purpleIris * u_eyeGlow * 0.85;
        }

        gl_FragColor = vec4(clamp(finalRgb, 0.0, 1.0), albedo.a);
      }
    `;

    const spriteVS = `
      attribute vec2 a_pos;
      varying vec2 v_uv;
      uniform vec2 u_canvasSize;
      uniform vec2 u_anchor;
      uniform vec2 u_offset;
      uniform vec2 u_size;
      uniform float u_sway;
      uniform float u_stretchY;

      void main() {
        vec2 unit = a_pos * 0.5 + 0.5;
        v_uv = vec2(unit.x, 1.0 - unit.y);
        vec2 local = u_offset + vec2(unit.x * u_size.x, (1.0 - unit.y) * u_size.y);
        vec2 warped = vec2(local.x + u_sway * local.y, local.y * u_stretchY);
        vec2 px = u_anchor + warped;
        vec2 clip = vec2((px.x / u_canvasSize.x) * 2.0 - 1.0, 1.0 - (px.y / u_canvasSize.y) * 2.0);
        gl_Position = vec4(clip, 0.0, 1.0);
      }
    `;

    const spriteFS = `
      precision mediump float;
      varying vec2 v_uv;
      uniform sampler2D u_tex;
      void main() {
        vec4 c = texture2D(u_tex, v_uv);
        if (c.a < 0.004) discard;
        gl_FragColor = c;
      }
    `;

    const glowFS = `
      precision mediump float;
      varying vec2 v_uv;
      uniform float u_pulse;
      uniform vec3 u_glowColor;
      void main() {
        vec2 d = (v_uv - 0.5) * 2.0;
        float r = length(d);
        if (r >= 1.0) discard;
        float falloff = exp(-r * r * 5.0) * smoothstep(1.0, 0.35, r) * 0.34 * u_pulse;
        vec3 col = mix(u_glowColor * 0.7, u_glowColor * 1.15, 1.0 - r);
        gl_FragColor = vec4(clamp(col, 0.0, 1.0), falloff);
      }
    `;

    const debugFS = `
      precision mediump float;
      varying vec2 v_uv;
      uniform vec3 u_dotColor;
      uniform float u_ringOnly;
      void main() {
        vec2 d = (v_uv - 0.5) * 2.0;
        float r = length(d);
        if (r > 1.0) discard;
        if (u_ringOnly > 0.5) {
          float ring = smoothstep(0.55, 0.68, r) * (1.0 - smoothstep(0.85, 0.98, r));
          float core = 1.0 - smoothstep(0.18, 0.32, r);
          float a = max(ring * 0.9, core * 0.95);
          if (a < 0.01) discard;
          gl_FragColor = vec4(u_dotColor, a);
        } else {
          float core = 1.0 - smoothstep(0.32, 0.48, r);
          float halo = (1.0 - smoothstep(0.35, 1.0, r)) * 0.6;
          float a = max(core, halo);
          vec3 col = mix(u_dotColor, vec3(1.0), core * 0.65);
          gl_FragColor = vec4(col, a);
        }
      }
    `;

    const charProg = createProgram(charVS, charFS);
    const spriteProg = createProgram(spriteVS, spriteFS);
    const glowProg = createProgram(spriteVS, glowFS);
    const debugProg = createProgram(spriteVS, debugFS);
    if (!charProg || !spriteProg || !glowProg || !debugProg) return;

    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      -1, -1, 1, -1, -1, 1,
      -1, 1, 1, -1, 1, 1
    ]), gl.STATIC_DRAW);

    glState = { charProg, spriteProg, glowProg, debugProg, quadBuf };
  }

  initWebGL();

  function initCurvatureMap() {
    if (!elements.curvatureMapFe) return;
    const size = 256;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(size, size);
    const data = img.data;
    for (let y = 0; y < size; y++) {
      const ny = (y / (size - 1)) - 0.5;
      for (let x = 0; x < size; x++) {
        const nx = (x / (size - 1)) - 0.5;
        const r2 = nx * nx + ny * ny;
        const dx = -nx * r2 * 2.0;
        const dy = -ny * r2 * 2.0;
        const idx = (y * size + x) * 4;
        data[idx] = Math.max(0, Math.min(255, Math.round(128 + dx * 255)));
        data[idx + 1] = Math.max(0, Math.min(255, Math.round(128 + dy * 255)));
        data[idx + 2] = 128;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const url = c.toDataURL('image/png');
    elements.curvatureMapFe.setAttribute('href', url);
    elements.curvatureMapFe.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', url);
  }

  initCurvatureMap();

  // --- Preload Sprite Assets ---
  const charTextures = new Array(CHAR_FRAMES.length).fill(null);
  const flameTextures = new Array(FLAME_FRAMES.length).fill(null);
  const flameSizes = new Array(FLAME_FRAMES.length).fill(null);
  let normalTexture = null;
  let charFrameIndex = 0;
  let flameFrameIndex = 2; // Start near reference flame_03
  let lastCharStep = 0;
  let lastFlameStep = 0;
  let dirtyCharCanvas = true;

  CHAR_FRAMES.forEach((src, i) => {
    const img = new Image();
    img.onload = () => {
      charTextures[i] = uploadTexture(img);
      if (i === charFrameIndex) dirtyCharCanvas = true;
    };
    img.src = src;
  });

  {
    const nImg = new Image();
    nImg.onload = () => {
      normalTexture = uploadTexture(nImg);
      dirtyCharCanvas = true;
    };
    nImg.src = 'char/normal map.png';
  }

  FLAME_FRAMES.forEach((item, i) => {
    const img = new Image();
    img.onload = () => {
      flameTextures[i] = uploadTexture(img);
      flameSizes[i] = { w: img.width, h: img.height };
      if (i === flameFrameIndex) dirtyCharCanvas = true;
    };
    img.src = item.src;
  });

  // --- Calendar & Clock Widgets ---
  let lastCalDateKey = '';
  let lastClockSecKey = '';

  function updateCalendar() {
    if (!elements.calGrid || !config.showCalendar) return;
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const day = now.getDate();

    const dateKey = `${year}-${month}-${day}`;
    if (dateKey === lastCalDateKey) return;
    lastCalDateKey = dateKey;

    const months = [
      'january', 'february', 'march', 'april', 'may', 'june',
      'july', 'august', 'september', 'october', 'november', 'december'
    ];
    if (elements.calMonth) elements.calMonth.textContent = months[month];

    const startOffset = new Date(year, month, 1).getDay(); // Sunday = 0 (matches reference)
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push('<div class="cal-day empty"></div>');
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const cls = d === day ? 'cal-day today' : 'cal-day';
      cells.push(`<div class="${cls}">${d}</div>`);
    }
    elements.calGrid.innerHTML = cells.join('');
  }

  function updateClock() {
    if (!config.showClock || !elements.clockMain) return;
    const now = new Date();
    const secKey = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}:${config.clock24h}:${config.clockShowSeconds}`;
    if (secKey === lastClockSecKey) return;
    lastClockSecKey = secKey;

    let hours = now.getHours();
    let ampm = '';
    if (!config.clock24h) {
      ampm = hours >= 12 ? 'pm' : 'am';
      hours = hours % 12 || 12;
    }

    const hh = String(hours).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const fullWeekdays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const shortMonths = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
    const weekdayText = fullWeekdays[now.getDay()];
    const dateRestText = `· ${shortMonths[now.getMonth()]} ${now.getDate()}`;

    elements.clockMain.textContent = `${hh}:${mm}`;
    if (elements.clockTopMain) elements.clockTopMain.textContent = `${hh}:${mm}`;

    [elements.clockSec, elements.clockTopSec].forEach((el) => {
      if (!el) return;
      el.style.display = config.clockShowSeconds ? 'inline' : 'none';
      el.textContent = ss;
    });
    [elements.clockAmPm, elements.clockTopAmPm].forEach((el) => {
      if (!el) return;
      el.style.display = config.clock24h ? 'none' : 'inline';
      el.textContent = ampm;
    });
    [elements.clockWeekday, elements.clockTopWeekday].forEach((el) => {
      if (el) el.textContent = weekdayText;
    });
    [elements.clockDateRest, elements.clockTopDateRest].forEach((el) => {
      if (el) el.textContent = dateRestText;
    });
  }

  // --- Procedural Embers (3 Depth Layers: Back, Mid, Front) ---
  const emberLayers = [
    {
      name: 'back',
      canvas: elements.emberCanvasBack,
      ctx: emberBackCtx,
      count: 26,
      particles: [],
      sizeRange: [0.8, 2.0],
      speedRange: [14, 34],
      alphaRange: [0.18, 0.42],
      parallaxFactor: -4,
      coolTintChance: 0.45
    },
    {
      name: 'mid',
      canvas: elements.emberCanvasMid,
      ctx: emberMidCtx,
      count: 28,
      particles: [],
      sizeRange: [1.0, 2.5],
      speedRange: [26, 56],
      alphaRange: [0.28, 0.62],
      parallaxFactor: -8,
      coolTintChance: 0.12
    },
    {
      name: 'front',
      canvas: elements.emberCanvas,
      ctx: emberCtx,
      count: 24,
      particles: [],
      sizeRange: [1.4, 3.2],
      speedRange: [38, 78],
      alphaRange: [0.38, 0.82],
      parallaxFactor: -14,
      coolTintChance: 0.0
    }
  ];

  function resizeEmberCanvas() {
    const w = window.innerWidth || 1920;
    const h = window.innerHeight || 1080;
    emberLayers.forEach((layer) => {
      if (layer.canvas) {
        layer.canvas.width = w;
        layer.canvas.height = h;
      }
    });
  }

  function spawnEmber(layer, randomY) {
    const w = (layer.canvas && layer.canvas.width) || window.innerWidth || 1920;
    const h = (layer.canvas && layer.canvas.height) || window.innerHeight || 1080;
    const fromFlame = layer.name !== 'back' && Math.random() < 0.65;
    const x = fromFlame
      ? w * (0.68 + (Math.random() - 0.5) * 0.28)
      : w * Math.random();
    const y = randomY ? h * Math.random() : (fromFlame ? h * (0.55 + Math.random() * 0.38) : h + 10);
    const [sMin, sMax] = layer.sizeRange;
    const [vMin, vMax] = layer.speedRange;
    const [aMin, aMax] = layer.alphaRange;

    let hue = Math.random() < 0.65 ? 8 : 28; // Crimson to warm amber
    let sat = 100;
    let light = 62;
    if (Math.random() < layer.coolTintChance) {
      hue = 198; // Distant cyan-blue atmospheric dust
      sat = 85;
      light = 70;
    }

    return {
      x,
      y,
      vx: (Math.random() - 0.45) * 24,
      vy: -(vMin + Math.random() * (vMax - vMin)),
      size: sMin + Math.random() * (sMax - sMin),
      alpha: aMin + Math.random() * (aMax - aMin),
      life: Math.random() * Math.PI * 2,
      hue,
      sat,
      light
    };
  }

  function initEmbers() {
    resizeEmberCanvas();
    emberLayers.forEach((layer) => {
      layer.particles.length = 0;
      for (let i = 0; i < layer.count; i++) {
        layer.particles.push(spawnEmber(layer, true));
      }
    });
  }

  window.addEventListener('resize', resizeEmberCanvas);

  // --- Runtime Motion State ---
  let targetX = 0;
  let targetY = 0;
  let desiredX = 0;
  let desiredY = 0;
  let currentX = 0;
  let currentY = 0;
  let mouseUvX = 0.5;
  let mouseUvY = 0.5;
  let eyeGlowAlpha = 0.0;
  let lastAppliedEyeFx = -1.0;
  let lastMouseMoveTime = performance.now();
  let lastFrameTime = performance.now();

  function updateMouseUv(clientX, clientY) {
    const vw = window.innerWidth || 1920;
    const vh = window.innerHeight || 1080;
    const imgAspect = 2626 / 1472;
    const viewAspect = vw / vh;
    let u = clientX / vw;
    let v = clientY / vh;
    // Account for object-fit: cover cropping
    if (viewAspect > imgAspect) {
      const scale = viewAspect / imgAspect;
      v = (v - 0.5) / scale + 0.5;
    } else if (viewAspect < imgAspect) {
      const scale = imgAspect / viewAspect;
      u = (u - 0.5) / scale + 0.5;
    }
    mouseUvX = u;
    mouseUvY = v;
  }

  window.addEventListener('mousemove', (e) => {
    const nx = (e.clientX / (window.innerWidth || 1)) * 2 - 1;
    const ny = (e.clientY / (window.innerHeight || 1)) * 2 - 1;
    if (Number.isFinite(nx) && Number.isFinite(ny)) {
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
      updateMouseUv(e.clientX, e.clientY);
      lastMouseMoveTime = performance.now();
    }
  });

  function applyEyeDrivenFx(alpha) {
    const baseChroma = Number.isFinite(config.edgeChroma) ? config.edgeChroma : 25;
    const effChroma = Math.min(135, baseChroma + alpha * 38);
    const chromaShift = (effChroma / 100) * 2.8;
    if (elements.rShiftFe) {
      elements.rShiftFe.setAttribute('dx', chromaShift.toFixed(2));
      elements.rShiftFe.setAttribute('dy', (chromaShift * 0.35).toFixed(2));
    }
    if (elements.bShiftFe) {
      elements.bShiftFe.setAttribute('dx', (-chromaShift).toFixed(2));
      elements.bShiftFe.setAttribute('dy', (-chromaShift * 0.35).toFixed(2));
    }
    document.documentElement.style.setProperty(
      '--edge-chroma-opacity',
      Math.min(0.95, (effChroma / 100) * 0.6 + alpha * 0.22).toFixed(2)
    );
    if (elements.bgScene) {
      elements.bgScene.style.filter = effChroma <= 0.5 ? 'none' : 'url(#edgeChromaFilter)';
    }

    const baseCurv = Number.isFinite(config.screenCurvature) ? config.screenCurvature : 18;
    const effCurv = Math.min(125, baseCurv + alpha * 26);
    if (elements.viewport) {
      if (effCurv <= 0.5) {
        elements.viewport.style.filter = 'none';
        elements.viewport.style.transform = 'none';
      } else {
        if (elements.curvatureDispFe) {
          elements.curvatureDispFe.setAttribute('scale', ((effCurv / 100) * 90).toFixed(1));
        }
        elements.viewport.style.filter = 'url(#screenCurvatureFilter)';
        const overscan = 1 + (effCurv / 100) * 0.055;
        elements.viewport.style.transform = `scale(${overscan.toFixed(4)})`;
      }
    }

    if (elements.focusVignette) {
      elements.focusVignette.style.opacity = (alpha * 0.85).toFixed(3);
    }
  }

  // --- Apply Styles ---
  function applyStyles() {
    const root = document.documentElement;
    root.style.setProperty('--zoom-scale', config.zoomScale.toString());
    root.style.setProperty('--noise-opacity', config.noiseOpacity.toString());
    root.style.setProperty('--noise-blend-mode', config.noiseBlendMode);
    root.style.setProperty('--torch-glow-opacity', config.torchGlowOpacity.toString());
    root.style.setProperty('--torch-glow-blend-mode', config.torchGlowBlendMode);

    lastAppliedEyeFx = eyeGlowAlpha;
    applyEyeDrivenFx(eyeGlowAlpha);
    root.style.setProperty('--calendar-opacity', config.calendarOpacity.toString());
    root.style.setProperty('--cal-x', `${config.calendarX}%`);
    root.style.setProperty('--cal-y', `${config.calendarY}%`);
    root.style.setProperty('--cal-scale', config.calendarScale.toString());
    if (elements.calendarLayer) {
      elements.calendarLayer.style.display = config.showCalendar ? 'block' : 'none';
    }

    root.style.setProperty('--clock-opacity', config.clockOpacity.toString());
    root.style.setProperty('--clock-outline-opacity', config.clockOutlineOpacity.toString());
    root.style.setProperty('--clock-outline-width', `${config.clockOutlineThickness}px`);
    root.style.setProperty('--clock-x', `${config.clockX}%`);
    root.style.setProperty('--clock-y', `${config.clockY}%`);
    root.style.setProperty('--clock-scale', config.clockScale.toString());
    if (elements.clockLayer) {
      elements.clockLayer.style.display = config.showClock ? 'block' : 'none';
    }
    if (elements.clockTopLayer) {
      elements.clockTopLayer.style.display = config.showClock ? 'block' : 'none';
    }
    emberLayers.forEach((layer) => {
      if (layer.canvas) {
        layer.canvas.style.display = config.enableEmbers ? 'block' : 'none';
      }
    });
  }

  // --- Safe Numeric Helper ---
  function safeFloat(val, fallback) {
    const n = parseFloat(val);
    return Number.isFinite(n) ? n : fallback;
  }

  // --- Wallpaper Engine Property Listener ---
  window.wallpaperPropertyListener = {
    applyUserProperties: function (properties) {
      if (!properties) return;

      if (properties.parallaxIntensity) {
        config.parallaxIntensity = safeFloat(properties.parallaxIntensity.value, 20) / 100;
      }
      if (properties.zoomScale) {
        config.zoomScale = Math.max(1.0, safeFloat(properties.zoomScale.value, 108) / 100);
      }
      if (properties.smoothing) {
        config.smoothing = Math.max(0.005, Math.min(0.95, safeFloat(properties.smoothing.value, 0.04)));
      }
      if (properties.maxTilt) {
        config.maxTilt = safeFloat(properties.maxTilt.value, 3.0);
      }
      if (properties.distortIntensity) {
        config.distortIntensity = safeFloat(properties.distortIntensity.value, 100) / 100;
      }
      if (properties.enableCursorLight) {
        config.enableCursorLight = !!properties.enableCursorLight.value;
        dirtyCharCanvas = true;
      }
      if (properties.cursorLightIntensity) {
        config.cursorLightIntensity = parseFloat(properties.cursorLightIntensity.value) / 100;
        dirtyCharCanvas = true;
      }
      if (properties.cursorLightRadius) {
        config.cursorLightRadius = Math.max(0.2, parseFloat(properties.cursorLightRadius.value) / 100);
        dirtyCharCanvas = true;
      }
      if (properties.cursorLightColor && typeof properties.cursorLightColor.value === 'string') {
        const parts = properties.cursorLightColor.value.trim().split(/\s+/).map(Number);
        if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
          config.cursorLightColor = parts;
          dirtyCharCanvas = true;
        }
      }
      if (properties.cursorShadowColor && typeof properties.cursorShadowColor.value === 'string') {
        const parts = properties.cursorShadowColor.value.trim().split(/\s+/).map(Number);
        if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
          config.cursorShadowColor = parts;
          dirtyCharCanvas = true;
        }
      }
      if (properties.cursorShadowStrength) {
        config.cursorShadowStrength = parseFloat(properties.cursorShadowStrength.value) / 100;
        dirtyCharCanvas = true;
      }
      if (properties.celHardness) {
        config.celHardness = parseFloat(properties.celHardness.value) / 100;
        dirtyCharCanvas = true;
      }
      if (properties.celThreshold) {
        config.celThreshold = parseFloat(properties.celThreshold.value) / 100;
        dirtyCharCanvas = true;
      }
      if (properties.enableRimLight) {
        config.enableRimLight = !!properties.enableRimLight.value;
        dirtyCharCanvas = true;
      }
      if (properties.rimLightColor && typeof properties.rimLightColor.value === 'string') {
        const parts = properties.rimLightColor.value.trim().split(/\s+/).map(Number);
        if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
          config.rimLightColor = parts;
          dirtyCharCanvas = true;
        }
      }
      if (properties.rimLightIntensity) {
        config.rimLightIntensity = parseFloat(properties.rimLightIntensity.value) / 100;
        dirtyCharCanvas = true;
      }
      if (properties.rimLightRadius) {
        config.rimLightRadius = Math.max(0.2, parseFloat(properties.rimLightRadius.value) / 100);
        dirtyCharCanvas = true;
      }
      if (properties.rimLightOrbitRadius) {
        config.rimLightOrbitRadius = parseFloat(properties.rimLightOrbitRadius.value) / 100;
        dirtyCharCanvas = true;
      }
      if (properties.rimCenterX) {
        config.rimCenterX = parseFloat(properties.rimCenterX.value) / 100;
        dirtyCharCanvas = true;
      }
      if (properties.rimCenterY) {
        config.rimCenterY = parseFloat(properties.rimCenterY.value) / 100;
        dirtyCharCanvas = true;
      }
      if (properties.showRimDebug) {
        config.showRimDebug = !!properties.showRimDebug.value;
        dirtyCharCanvas = true;
      }
      if (properties.charFps) {
        config.charFps = Math.max(1, parseInt(properties.charFps.value, 10));
      }
      if (properties.flameFps) {
        config.flameFps = Math.max(1, parseInt(properties.flameFps.value, 10));
      }
      if (properties.noiseOpacity) {
        config.noiseOpacity = parseFloat(properties.noiseOpacity.value) / 100;
      }
      if (properties.noiseBlendMode) {
        const modes = ['overlay', 'soft-light', 'screen'];
        const v = properties.noiseBlendMode.value;
        config.noiseBlendMode = modes[parseInt(v, 10)] || v || 'overlay';
      }
      if (properties.torchGlowOpacity) {
        config.torchGlowOpacity = parseFloat(properties.torchGlowOpacity.value) / 100;
      }
      if (properties.torchGlowBlendMode) {
        const modes = ['screen', 'soft-light'];
        const v = properties.torchGlowBlendMode.value;
        config.torchGlowBlendMode = modes[parseInt(v, 10)] || v || 'screen';
      }
      if (properties.edgeChroma) {
        config.edgeChroma = Math.max(0, Math.min(100, safeFloat(properties.edgeChroma.value, 25)));
      }
      if (properties.screenCurvature) {
        config.screenCurvature = Math.max(0, Math.min(100, safeFloat(properties.screenCurvature.value, 18)));
      }
      if (properties.enableIdleFloat) {
        config.enableIdleFloat = !!properties.enableIdleFloat.value;
      }
      if (properties.idleFloatStrength) {
        config.idleFloatStrength = Math.max(0, safeFloat(properties.idleFloatStrength.value, 100) / 100);
      }
      if (properties.enableFlameGlow) {
        config.enableFlameGlow = !!properties.enableFlameGlow.value;
        dirtyCharCanvas = true;
      }
      if (properties.enableEmbers) {
        config.enableEmbers = !!properties.enableEmbers.value;
      }
      if (properties.showCalendar) {
        config.showCalendar = !!properties.showCalendar.value;
      }
      if (properties.calendarOpacity) {
        config.calendarOpacity = parseFloat(properties.calendarOpacity.value) / 100;
      }
      if (properties.calendarX) {
        config.calendarX = parseFloat(properties.calendarX.value);
      }
      if (properties.calendarY) {
        config.calendarY = parseFloat(properties.calendarY.value);
      }
      if (properties.calendarScale) {
        config.calendarScale = parseFloat(properties.calendarScale.value) / 100;
      }
      if (properties.showClock) {
        config.showClock = !!properties.showClock.value;
      }
      if (properties.clockOpacity) {
        config.clockOpacity = safeFloat(properties.clockOpacity.value, 90) / 100;
      }
      if (properties.clockOutlineOpacity) {
        config.clockOutlineOpacity = safeFloat(properties.clockOutlineOpacity.value, 65) / 100;
      }
      if (properties.clockOutlineThickness) {
        config.clockOutlineThickness = Math.max(0.2, safeFloat(properties.clockOutlineThickness.value, 1.25));
      }
      if (properties.scaleBase) {
        config.scaleBase = safeFloat(properties.scaleBase.value, 100) / 100;
      }
      if (properties.scaleMid) {
        config.scaleMid = safeFloat(properties.scaleMid.value, 100) / 100;
      }
      if (properties.scaleFore) {
        config.scaleFore = safeFloat(properties.scaleFore.value, 100) / 100;
      }
      if (properties.scaleChar) {
        config.scaleChar = safeFloat(properties.scaleChar.value, 100) / 100;
      }
      if (properties.scaleParticles) {
        config.scaleParticles = safeFloat(properties.scaleParticles.value, 100) / 100;
      }
      if (properties.enableEyeGlow) {
        config.enableEyeGlow = !!properties.enableEyeGlow.value;
        dirtyCharCanvas = true;
      }
      if (properties.eyeGlowIntensity) {
        config.eyeGlowIntensity = safeFloat(properties.eyeGlowIntensity.value, 100) / 100;
        dirtyCharCanvas = true;
      }
      if (properties.eyeGlowColor && typeof properties.eyeGlowColor.value === 'string') {
        const parts = properties.eyeGlowColor.value.trim().split(/\s+/).map(Number);
        if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
          config.eyeGlowColor = parts;
          dirtyCharCanvas = true;
        }
      }
      if (properties.clockX) {
        config.clockX = parseFloat(properties.clockX.value);
      }
      if (properties.clockY) {
        config.clockY = parseFloat(properties.clockY.value);
      }
      if (properties.clockScale) {
        config.clockScale = parseFloat(properties.clockScale.value) / 100;
      }
      if (properties.clock24h) {
        config.clock24h = !!properties.clock24h.value;
        lastClockSecKey = '';
      }
      if (properties.clockShowSeconds) {
        config.clockShowSeconds = !!properties.clockShowSeconds.value;
        lastClockSecKey = '';
      }

      applyStyles();
    }
  };

  // --- Draw Character (Normal-Mapped) + Flame (WebGL) ---
  function bindQuad(prog) {
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.bindBuffer(gl.ARRAY_BUFFER, glState.quadBuf);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  }

  function getOppositionalRimPos() {
    const aspect = 2626 / 1472;
    const cx = config.rimCenterX;
    const cy = config.rimCenterY;
    const vx = (mouseUvX - cx) * aspect;
    const vy = mouseUvY - cy;
    const len = Math.hypot(vx, vy);
    // Default bottom-left (135 deg in top-down screen space) when cursor is at center
    const angle = len > 0.005 ? Math.atan2(-vy, -vx) : (3 * Math.PI) / 4;
    const r = config.rimLightOrbitRadius;
    return {
      x: cx + (Math.cos(angle) * r) / aspect,
      y: cy + Math.sin(angle) * r
    };
  }

  function drawDebugDot(px, py, radiusPx, colorRgb, ringOnly) {
    const prog = glState.debugProg;
    gl.useProgram(prog);
    bindQuad(prog);
    gl.uniform2f(gl.getUniformLocation(prog, 'u_canvasSize'), 2626, 1472);
    gl.uniform2f(gl.getUniformLocation(prog, 'u_anchor'), px, py);
    gl.uniform2f(gl.getUniformLocation(prog, 'u_offset'), -radiusPx, -radiusPx);
    gl.uniform2f(gl.getUniformLocation(prog, 'u_size'), radiusPx * 2, radiusPx * 2);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_sway'), 0);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_stretchY'), 1);
    gl.uniform3f(gl.getUniformLocation(prog, 'u_dotColor'), colorRgb[0], colorRgb[1], colorRgb[2]);
    gl.uniform1f(gl.getUniformLocation(prog, 'u_ringOnly'), ringOnly ? 1.0 : 0.0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  function drawCharacterAndFlame(timestamp) {
    if (!gl || !glState) return;
    const cTex = charTextures[charFrameIndex];
    const fTex = flameTextures[flameFrameIndex];
    const fSize = flameSizes[flameFrameIndex];
    if (!cTex && !fTex) return;

    gl.viewport(0, 0, 2626, 1472);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);

    // 1. Optional pulsing warm glow behind staff tip (straight-alpha additive)
    if (config.enableFlameGlow) {
      const pulse = 0.88 + 0.12 * Math.sin(timestamp * 0.008);
      const r = 560 * pulse;
      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(glState.glowProg);
      bindQuad(glState.glowProg);
      gl.uniform2f(gl.getUniformLocation(glState.glowProg, 'u_canvasSize'), 2626, 1472);
      gl.uniform2f(gl.getUniformLocation(glState.glowProg, 'u_anchor'), STAFF_ANCHOR_X, STAFF_ANCHOR_Y - 120);
      gl.uniform2f(gl.getUniformLocation(glState.glowProg, 'u_offset'), -r, -r);
      gl.uniform2f(gl.getUniformLocation(glState.glowProg, 'u_size'), r * 2, r * 2);
      gl.uniform1f(gl.getUniformLocation(glState.glowProg, 'u_sway'), 0);
      gl.uniform1f(gl.getUniformLocation(glState.glowProg, 'u_stretchY'), 1);
      gl.uniform1f(gl.getUniformLocation(glState.glowProg, 'u_pulse'), pulse);
      gl.uniform3f(gl.getUniformLocation(glState.glowProg, 'u_glowColor'), 1.0, 0.45, 0.18);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    // Standard straight-alpha blending for character & flame
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    // 2. Character with Normal Map + Cursor Point Light
    if (cTex) {
      const prog = glState.charProg;
      gl.useProgram(prog);
      bindQuad(prog);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, cTex);
      gl.uniform1i(gl.getUniformLocation(prog, 'u_charTex'), 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, normalTexture || cTex);
      gl.uniform1i(gl.getUniformLocation(prog, 'u_normalTex'), 1);
      gl.uniform1i(gl.getUniformLocation(prog, 'u_hasNormal'), normalTexture ? 1 : 0);

      const falloff = 5.5 / (config.cursorLightRadius * config.cursorLightRadius);
      gl.uniform1i(gl.getUniformLocation(prog, 'u_enableLight'), config.enableCursorLight ? 1 : 0);
      gl.uniform2f(gl.getUniformLocation(prog, 'u_lightPos'), mouseUvX, mouseUvY);
      gl.uniform1f(gl.getUniformLocation(prog, 'u_lightZ'), 0.28);
      gl.uniform1f(gl.getUniformLocation(prog, 'u_falloff'), falloff);
      gl.uniform1f(gl.getUniformLocation(prog, 'u_intensity'), config.cursorLightIntensity);
      const rimPos = getOppositionalRimPos();
      const rimFalloff = 4.5 / (config.rimLightRadius * config.rimLightRadius);

      gl.uniform3f(
        gl.getUniformLocation(prog, 'u_lightColor'),
        config.cursorLightColor[0],
        config.cursorLightColor[1],
        config.cursorLightColor[2]
      );
      gl.uniform3f(
        gl.getUniformLocation(prog, 'u_shadowColor'),
        config.cursorShadowColor[0],
        config.cursorShadowColor[1],
        config.cursorShadowColor[2]
      );
      gl.uniform1f(gl.getUniformLocation(prog, 'u_shadowStrength'), config.cursorShadowStrength);
      gl.uniform1f(gl.getUniformLocation(prog, 'u_celHardness'), config.celHardness);
      gl.uniform1f(gl.getUniformLocation(prog, 'u_celThreshold'), config.celThreshold);
      gl.uniform1i(gl.getUniformLocation(prog, 'u_enableRimLight'), config.enableRimLight ? 1 : 0);
      gl.uniform2f(gl.getUniformLocation(prog, 'u_rimPos'), rimPos.x, rimPos.y);
      gl.uniform1f(gl.getUniformLocation(prog, 'u_rimFalloff'), rimFalloff);
      gl.uniform1f(gl.getUniformLocation(prog, 'u_rimIntensity'), config.rimLightIntensity);
      gl.uniform3f(
        gl.getUniformLocation(prog, 'u_rimColor'),
        config.rimLightColor[0],
        config.rimLightColor[1],
        config.rimLightColor[2]
      );
      gl.uniform1f(gl.getUniformLocation(prog, 'u_eyeGlow'), eyeGlowAlpha * config.eyeGlowIntensity);
      gl.uniform3f(
        gl.getUniformLocation(prog, 'u_eyeGlowColor'),
        config.eyeGlowColor[0],
        config.eyeGlowColor[1],
        config.eyeGlowColor[2]
      );
      gl.uniform1f(gl.getUniformLocation(prog, 'u_aspect'), 2626 / 1472);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    // 2b. Additive Eye Glow Bloom (only when cursor is > 1/3 screen away)
    if (config.enableEyeGlow && eyeGlowAlpha > 0.005 && config.eyeGlowIntensity > 0.005) {
      const eyePulse = (0.90 + 0.10 * Math.sin(timestamp * 0.005)) * eyeGlowAlpha * config.eyeGlowIntensity * 1.45;
      const rEye = 95;
      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(glState.glowProg);
      bindQuad(glState.glowProg);
      gl.uniform2f(gl.getUniformLocation(glState.glowProg, 'u_canvasSize'), 2626, 1472);
      gl.uniform2f(gl.getUniformLocation(glState.glowProg, 'u_offset'), -rEye, -rEye);
      gl.uniform2f(gl.getUniformLocation(glState.glowProg, 'u_size'), rEye * 2, rEye * 2);
      gl.uniform1f(gl.getUniformLocation(glState.glowProg, 'u_sway'), 0);
      gl.uniform1f(gl.getUniformLocation(glState.glowProg, 'u_stretchY'), 1);
      gl.uniform1f(gl.getUniformLocation(glState.glowProg, 'u_pulse'), eyePulse);
      gl.uniform3f(
        gl.getUniformLocation(glState.glowProg, 'u_glowColor'),
        config.eyeGlowColor[0],
        config.eyeGlowColor[1],
        config.eyeGlowColor[2]
      );

      gl.uniform2f(gl.getUniformLocation(glState.glowProg, 'u_anchor'), LEFT_EYE_PX.x, LEFT_EYE_PX.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      gl.uniform2f(gl.getUniformLocation(glState.glowProg, 'u_anchor'), RIGHT_EYE_PX.x, RIGHT_EYE_PX.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    }

    // 3. Staff Flame with distort sway/stretch locked to staff anchor
    if (fTex && fSize) {
      const meta = FLAME_FRAMES[flameFrameIndex];
      const d = config.distortIntensity;
      const sway = Math.sin(timestamp * 0.0065) * 0.035 * d + (desiredX - currentX) * 0.14 * d;
      const stretchY = 1.0 + Math.sin(timestamp * 0.009) * 0.03 * d;
      const fw = fSize.w * FLAME_SCALE;
      const fh = fSize.h * FLAME_SCALE;

      const prog = glState.spriteProg;
      gl.useProgram(prog);
      bindQuad(prog);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, fTex);
      gl.uniform1i(gl.getUniformLocation(prog, 'u_tex'), 0);
      gl.uniform2f(gl.getUniformLocation(prog, 'u_canvasSize'), 2626, 1472);
      gl.uniform2f(gl.getUniformLocation(prog, 'u_anchor'), STAFF_ANCHOR_X, STAFF_ANCHOR_Y);
      gl.uniform2f(gl.getUniformLocation(prog, 'u_offset'), -meta.cx * FLAME_SCALE, -meta.cy * FLAME_SCALE);
      gl.uniform2f(gl.getUniformLocation(prog, 'u_size'), fw, fh);
      gl.uniform1f(gl.getUniformLocation(prog, 'u_sway'), sway);
      gl.uniform1f(gl.getUniformLocation(prog, 'u_stretchY'), stretchY);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    // 4. Optional Debug Dots (Center pivot + Oppositional Rim Light position)
    if (config.showRimDebug) {
      const rimPos = getOppositionalRimPos();
      drawDebugDot(config.rimCenterX * 2626, config.rimCenterY * 1472, 22, [1.0, 1.0, 1.0], true);
      drawDebugDot(rimPos.x * 2626, rimPos.y * 1472, 26, config.rimLightColor, false);
    }
  }

  // --- Update & Render Embers ---
  function updateEmbers(dt, timestamp) {
    if (!config.enableEmbers) return;

    for (let l = 0; l < emberLayers.length; l++) {
      const layer = emberLayers[l];
      const ctx = layer.ctx;
      if (!ctx || !layer.canvas) continue;
      const w = layer.canvas.width;
      const h = layer.canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < layer.particles.length; i++) {
        const p = layer.particles[i];
        p.life += dt * 3.2;
        p.x += (p.vx + Math.sin(p.life) * 16 + currentX * layer.parallaxFactor) * dt;
        p.y += p.vy * dt;

        if (p.y < -20 || p.x < -30 || p.x > w + 30) {
          layer.particles[i] = spawnEmber(layer, false);
          continue;
        }

        const flicker = 0.65 + 0.35 * Math.sin(p.life * 2.3 + timestamp * 0.002);
        const a = p.alpha * flicker;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, ${p.sat}%, ${p.light}%, ${a.toFixed(3)})`;
        ctx.shadowColor = `hsla(${p.hue}, ${p.sat}%, 55%, ${(a * 0.8).toFixed(3)})`;
        ctx.shadowBlur = p.size * 4;
        ctx.fill();
      }
    }
  }

  // --- Main Render Loop ---
  function render() {
    requestAnimationFrame(render);

    const now = performance.now();
    const dt = Math.max(0.001, Math.min((now - lastFrameTime) / 1000, 0.1));
    lastFrameTime = now;

    // Sprite frame stepping
    const charInterval = 1000 / Math.max(1, config.charFps);
    if (now - lastCharStep >= charInterval) {
      lastCharStep = now;
      charFrameIndex = (charFrameIndex + 1) % CHAR_FRAMES.length;
      dirtyCharCanvas = true;
    }

    const flameInterval = 1000 / Math.max(1, config.flameFps);
    if (now - lastFlameStep >= flameInterval) {
      lastFlameStep = now;
      flameFrameIndex = (flameFrameIndex + 1) % FLAME_FRAMES.length;
      dirtyCharCanvas = true;
    }

    // Smoothly fade eye glow in when cursor is further than 1/3 of screen width from eyes
    const aspect = 2626 / 1472;
    const eyeDist = Math.hypot(mouseUvX - EYE_CENTER_UV.x, (mouseUvY - EYE_CENTER_UV.y) / aspect);
    const eyeGlowTarget = (config.enableEyeGlow && eyeDist > (1 / 3)) ? 1.0 : 0.0;
    const eyeFade = 1.0 - Math.pow(1.0 - 0.10, dt * 60);
    eyeGlowAlpha += (eyeGlowTarget - eyeGlowAlpha) * eyeFade;
    if (Math.abs(eyeGlowAlpha - lastAppliedEyeFx) > 0.002) {
      lastAppliedEyeFx = eyeGlowAlpha;
      try {
        applyEyeDrivenFx(eyeGlowAlpha);
      } catch (e) {}
    }

    if (dirtyCharCanvas || config.enableFlameGlow || config.distortIntensity > 0 || config.enableCursorLight || config.enableRimLight || eyeGlowAlpha > 0.005) {
      try {
        drawCharacterAndFlame(now);
      } catch (e) {}
      dirtyCharCanvas = false;
    }

    // Idle float (with configurable still cursor drifting strength)
    const timeSinceMove = Math.max(0, now - lastMouseMoveTime);
    desiredX = Number.isFinite(targetX) ? targetX : 0;
    desiredY = Number.isFinite(targetY) ? targetY : 0;

    if (config.enableIdleFloat && config.idleFloatStrength > 0 && timeSinceMove > config.idleTimeoutMs) {
      const t = now * 0.00075;
      const drift = config.idleFloatStrength;
      const breatheX = (Math.sin(t * 0.7) * 0.24 + Math.sin(t * 1.4) * 0.06) * drift;
      const breatheY = (Math.cos(t * 0.5) * 0.18 + Math.sin(t * 1.1) * 0.05) * drift;
      const blend = Math.min(1.0, (timeSinceMove - config.idleTimeoutMs) / 2000);
      desiredX = desiredX * (1 - blend) + breatheX * blend;
      desiredY = desiredY * (1 - blend) + breatheY * blend;
    }

    // Smooth exponential lerp
    if (!Number.isFinite(currentX)) currentX = 0;
    if (!Number.isFinite(currentY)) currentY = 0;
    if (!Number.isFinite(desiredX)) desiredX = 0;
    if (!Number.isFinite(desiredY)) desiredY = 0;
    const prevX = currentX;
    const prevY = currentY;
    const safeSmoothing = Number.isFinite(config.smoothing) ? Math.max(0.005, Math.min(0.95, config.smoothing)) : 0.04;
    const factor = 1.0 - Math.pow(1.0 - safeSmoothing, dt * 60);
    currentX += (desiredX - currentX) * factor;
    currentY += (desiredY - currentY) * factor;
    const velX = (currentX - prevX) / dt;
    const velY = (currentY - prevY) / dt;

    const effIntensity = Number.isFinite(config.parallaxIntensity) ? config.parallaxIntensity : 0.2;
    const aspectY = 1472 / 2626;
    const zoom = Number.isFinite(config.zoomScale) ? config.zoomScale : 1.08;

    // Apply per-layer parallax transforms
    const bgLayers = [
      { el: elements.layerBase, depth: config.depthBase, scale: config.scaleBase },
      { el: elements.emberCanvasBack, depth: config.depthEmberBack, scale: 1.0 },
      { el: elements.layerMid, depth: config.depthMid, scale: config.scaleMid },
      { el: elements.layerFore, depth: config.depthFore, scale: config.scaleFore },
      { el: elements.calendarLayer, depth: config.depthCalendar, scale: 1.0 },
      { el: elements.clockLayer, depth: config.depthClock, scale: 1.0 },
      { el: elements.clockTopLayer, depth: config.depthClockTop, scale: 1.0 },
      { el: elements.emberCanvasMid, depth: config.depthEmberMid, scale: 1.0 }
    ];

    for (let i = 0; i < bgLayers.length; i++) {
      const { el, depth, scale } = bgLayers[i];
      if (!el) continue;
      const dx = currentX * depth * effIntensity;
      const dy = currentY * depth * aspectY * effIntensity;
      const s = zoom * (Number.isFinite(scale) ? scale : 1.0);
      el.style.transform = `translate(-50%, -50%) translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0px) scale(${s.toFixed(4)})`;
    }

    // Character + Flames: NO 3D tilt; apply parallax + dynamic distort transform
    if (elements.layerChar) {
      const dx = currentX * config.depthChar * effIntensity;
      const dy = currentY * config.depthChar * aspectY * effIntensity;
      const d = config.distortIntensity;
      const charScale = zoom * (Number.isFinite(config.scaleChar) ? config.scaleChar : 1.0);
      const skewX = (currentX * 1.4 + Math.max(-2.5, Math.min(2.5, velX * 0.45)) + Math.sin(now * 0.0022) * 0.35) * d;
      const skewY = (currentY * 0.7 + Math.max(-1.5, Math.min(1.5, velY * 0.25))) * d;
      const stretchX = charScale * (1.0 + Math.abs(currentX) * 0.012 * d);
      const stretchY = charScale * (1.0 - Math.abs(currentY) * 0.008 * d + Math.sin(now * 0.003) * 0.004 * d);
      elements.layerChar.style.transform =
        `translate(-50%, -50%) translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0px) ` +
        `skew(${skewX.toFixed(2)}deg, ${skewY.toFixed(2)}deg) ` +
        `scale(${stretchX.toFixed(4)}, ${stretchY.toFixed(4)})`;
    }

    // Foreground particles: NO 3D tilt; parallax only
    if (elements.layerParticles) {
      const dx = currentX * config.depthParticles * effIntensity;
      const dy = currentY * config.depthParticles * aspectY * effIntensity;
      const pScale = zoom * (Number.isFinite(config.scaleParticles) ? config.scaleParticles : 1.0);
      elements.layerParticles.style.transform = `translate(-50%, -50%) translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0px) scale(${pScale.toFixed(4)})`;
    }

    // Top-of-torch radial glow: locked to character/torch parallax depth with subtle fire flicker
    if (elements.torchGlowLayer) {
      const dx = currentX * config.depthChar * effIntensity;
      const dy = currentY * config.depthChar * aspectY * effIntensity;
      const charScale = zoom * (Number.isFinite(config.scaleChar) ? config.scaleChar : 1.0);
      const pulse = config.enableFlameGlow
        ? (0.90 + 0.10 * Math.sin(now * 0.008))
        : 1.0;
      elements.torchGlowLayer.style.opacity = (config.torchGlowOpacity * Math.min(1.25, pulse)).toFixed(3);
      elements.torchGlowLayer.style.transform = `translate(-50%, -50%) translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0px) scale(${(charScale * pulse).toFixed(4)})`;
    }

    // 3D Scene Perspective Tilt ONLY on Background Scene
    if (elements.bgScene) {
      const tiltX = -currentY * config.maxTilt * Math.min(effIntensity, 1.5);
      const tiltY = currentX * config.maxTilt * Math.min(effIntensity, 1.5);
      elements.bgScene.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
    }

    try { updateEmbers(dt, now); } catch (e) {}
    try { updateCalendar(); } catch (e) {}
    try { updateClock(); } catch (e) {}
  }

  // --- Boot ---
  applyStyles();
  updateCalendar();
  updateClock();
  setInterval(function () {
    updateClock();
    updateCalendar();
  }, 250);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) {
      lastClockSecKey = '';
      lastCalDateKey = '';
      updateClock();
      updateCalendar();
    }
  });
  window.addEventListener('focus', function () {
    lastClockSecKey = '';
    updateClock();
  });
  initEmbers();
  requestAnimationFrame(render);
})();
