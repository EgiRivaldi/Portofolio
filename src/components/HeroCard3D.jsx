import { useEffect, useRef } from 'react';
import RAPIER from '@dimforge/rapier3d-compat';

// 2048x2048 UV atlas matching kartu-egi.glb:
// Front (+Z): u in [0.0, 0.5], v in [0.0, 0.75] (1024x1536 top-left)
// Back  (-Z): u in [0.5, 1.0], v in [0.0, 0.75] (1024x1536 top-right)
function buildMainCardAtlas(portraitImg, backImg) {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 2048;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 0, 2048, 2048);

  // FRONT FACE (0..1024, 0..1536) — Close-up Egi Rivaldi royal-blue portrait
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, 1024, 1536);
  ctx.clip();

  if (portraitImg && portraitImg.complete && portraitImg.naturalWidth > 0) {
    const baseScale = Math.max(
      1024 / portraitImg.naturalWidth,
      1536 / portraitImg.naturalHeight
    );
    const scale = baseScale * 1.26;
    const sw = portraitImg.naturalWidth * scale;
    const sh = portraitImg.naturalHeight * scale;
    const sx = (1024 - sw) / 2;
    const sy = 240 - sh * 0.188;
    ctx.drawImage(portraitImg, sx, sy, sw, sh);
  } else {
    ctx.fillStyle = '#072d87';
    ctx.fillRect(0, 0, 1024, 1536);
  }
  ctx.restore();

  // BACK FACE (1024..2048, 0..1536) — real ID card photo (alternates HMJ <-> Polinela IT Center)
  ctx.save();
  ctx.translate(1024, 0);
  ctx.beginPath();
  ctx.rect(0, 0, 1024, 1536);
  ctx.clip();

  if (backImg && backImg.complete && backImg.naturalWidth > 0) {
    ctx.drawImage(backImg, 0, 0, 1024, 1536);
  } else {
    ctx.fillStyle = '#0e1015';
    ctx.fillRect(0, 0, 1024, 1536);
  }
  ctx.restore();

  return canvas;
}

// Background card atlas: same real ID card photo on BOTH front & back, softly blurred for depth-of-field
function buildBlurredSameFaceAtlas(cardImg, blurPx = 6.5) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 0, 1024, 1024);

  const drawFace = (offsetX) => {
    ctx.save();
    ctx.translate(offsetX, 0);
    ctx.beginPath();
    ctx.rect(0, 0, 512, 768);
    ctx.clip();
    if (cardImg && cardImg.complete && cardImg.naturalWidth > 0) {
      ctx.filter = `blur(${blurPx}px)`;
      // Slight overdraw so blur never pulls transparent/dark fringes inward
      ctx.drawImage(cardImg, -14, -14, 540, 796);
      ctx.filter = 'none';
    } else {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, 512, 768);
    }
    ctx.restore();
  };

  drawFace(0);
  drawFace(512);
  return canvas;
}

// Main royal-blue VALD.DEV woven lanyard strap
function buildMainStrapCanvas() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#1d46b8';
  ctx.fillRect(0, 0, 1024, 256);

  for (let y = 0; y < 256; y += 8) {
    ctx.fillStyle =
      y % 16 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(10,22,64,0.18)';
    ctx.fillRect(0, y, 1024, 4);
  }

  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(0, 14, 1024, 3);
  ctx.fillRect(0, 239, 1024, 3);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 58px "Gabarito", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('VALD.DEV', 256, 128);
  ctx.fillText('VALD.DEV', 768, 128);

  return canvas;
}

// Photo-based lanyard strap for Left (Polinela IT Center) & Right (HMJ TI), softly blurred for DoF
function buildPhotoStrapCanvas(strapImg, fallbackBg, blurPx = 3.2) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = fallbackBg;
  ctx.fillRect(0, 0, 1024, 128);

  if (strapImg && strapImg.complete && strapImg.naturalWidth > 0) {
    ctx.save();
    ctx.filter = `blur(${blurPx}px)`;
    ctx.drawImage(strapImg, -6, -6, 1036, 140);
    ctx.filter = 'none';
    ctx.restore();
  }
  return canvas;
}

// Dark anodized gunmetal clip & clamp texture
function buildMetalCanvas() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, '#2a2d34');
  grad.addColorStop(0.45, '#121318');
  grad.addColorStop(0.75, '#252830');
  grad.addColorStop(1, '#0b0c10');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  return canvas;
}

function parseGlbMeshes(arrayBuffer) {
  const view = new DataView(arrayBuffer);
  if (view.getUint32(0, true) !== 0x46546c67) {
    throw new Error('Invalid GLB header');
  }
  const jsonLen = view.getUint32(12, true);
  const jsonStr = new TextDecoder('utf-8').decode(
    new Uint8Array(arrayBuffer, 20, jsonLen)
  );
  const gltf = JSON.parse(jsonStr);
  const binStart = 20 + jsonLen + 8;

  const readAccessor = (accIdx) => {
    const acc = gltf.accessors[accIdx];
    const bv = gltf.bufferViews[acc.bufferView];
    const byteOffset = binStart + (bv.byteOffset || 0) + (acc.byteOffset || 0);
    const comps = acc.type === 'VEC3' ? 3 : acc.type === 'VEC2' ? 2 : 1;
    const len = acc.count * comps;
    if (acc.componentType === 5126) {
      return new Float32Array(
        arrayBuffer.slice(byteOffset, byteOffset + len * 4)
      );
    }
    if (acc.componentType === 5123) {
      return new Uint16Array(
        arrayBuffer.slice(byteOffset, byteOffset + len * 2)
      );
    }
    return null;
  };

  const out = {};
  for (const mesh of gltf.meshes) {
    const prim = mesh.primitives[0];
    out[mesh.name] = {
      positions: readAccessor(prim.attributes.POSITION),
      normals: readAccessor(prim.attributes.NORMAL),
      uvs: readAccessor(prim.attributes.TEXCOORD_0),
      indices: readAccessor(prim.indices)
    };
  }
  return out;
}

function mat4Identity() {
  return new Float32Array([
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1
  ]);
}

function mat4Perspective(fovRad, aspect, near, far) {
  const f = 1.0 / Math.tan(fovRad / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0
  ]);
}

function mat4Translate(tx, ty, tz) {
  const m = mat4Identity();
  m[12] = tx;
  m[13] = ty;
  m[14] = tz;
  return m;
}

function mat4Scale(sx, sy, sz) {
  return new Float32Array([
    sx, 0, 0, 0,
    0, sy, 0, 0,
    0, 0, sz, 0,
    0, 0, 0, 1
  ]);
}

function mat4FromQuat(x, y, z, w) {
  const x2 = x + x;
  const y2 = y + y;
  const z2 = z + z;
  const xx = x * x2;
  const xy = x * y2;
  const xz = x * z2;
  const yy = y * y2;
  const yz = y * z2;
  const zz = z * z2;
  const wx = w * x2;
  const wy = w * y2;
  const wz = w * z2;

  return new Float32Array([
    1 - (yy + zz), xy + wz, xz - wy, 0,
    xy - wz, 1 - (xx + zz), yz + wx, 0,
    xz + wy, yz - wx, 1 - (xx + yy), 0,
    0, 0, 0, 1
  ]);
}

function mat4Multiply(a, b) {
  const out = new Float32Array(16);
  for (let col = 0; col < 4; col++) {
    const b0 = b[col * 4];
    const b1 = b[col * 4 + 1];
    const b2 = b[col * 4 + 2];
    const b3 = b[col * 4 + 3];
    out[col * 4] = a[0] * b0 + a[4] * b1 + a[8] * b2 + a[12] * b3;
    out[col * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9] * b2 + a[13] * b3;
    out[col * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
    out[col * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
  }
  return out;
}

// Strict GLSL ES 1.00 shaders with Lightformer strip highlights + DoF softness for background cards
const VERT_SRC = `
attribute vec3 aPos;
attribute vec3 aNorm;
attribute vec2 aUv;

uniform mat4 uProjView;
uniform mat4 uModel;
uniform mat4 uRot;

varying vec3 vNorm;
varying vec2 vUv;
varying vec3 vWorldPos;

void main() {
  vec4 wp = uModel * vec4(aPos, 1.0);
  vWorldPos = wp.xyz;
  vNorm = normalize((uRot * vec4(aNorm, 0.0)).xyz);
  vUv = aUv;
  gl_Position = uProjView * wp;
}
`;

const FRAG_SRC = `
precision mediump float;

varying vec3 vNorm;
varying vec2 vUv;
varying vec3 vWorldPos;

uniform sampler2D uTex;
uniform float uGloss;
uniform float uMetal;
uniform float uBackFade;
uniform float uSoft;

void main() {
  vec4 texCol = texture2D(uTex, vUv);
  if (uSoft > 0.01) {
    float o = 0.0045 * uSoft;
    vec4 b1 = texture2D(uTex, vUv + vec2(o, 0.0));
    vec4 b2 = texture2D(uTex, vUv - vec2(o, 0.0));
    vec4 b3 = texture2D(uTex, vUv + vec2(0.0, o));
    vec4 b4 = texture2D(uTex, vUv - vec2(0.0, o));
    texCol = (texCol * 2.0 + b1 + b2 + b3 + b4) / 6.0;
  }
  if (texCol.a < 0.08) discard;
  if (uBackFade > 0.001 && vUv.x >= 0.5) {
    texCol.rgb = mix(texCol.rgb, vec3(0.04, 0.045, 0.06), uBackFade);
  }

  vec3 nrm = normalize(vNorm);
  if (!gl_FrontFacing) {
    nrm = -nrm;
  }

  vec3 viewDir = normalize(vec3(0.0, 0.0, 13.0) - vWorldPos);
  vec3 reflDir = reflect(-viewDir, nrm);

  float stripA = exp(-pow((reflDir.x * 0.72 + reflDir.y * 0.68 - 0.34) * 5.2, 2.0));
  float stripB = exp(-pow((reflDir.x * 0.85 - reflDir.y * 0.52 + 0.42) * 7.5, 2.0));
  float stripRim = pow(1.0 - max(dot(nrm, viewDir), 0.0), 2.8);

  vec3 keyDir = normalize(vec3(0.45, 0.6, 0.72));
  vec3 fillDir = normalize(vec3(-0.65, 0.25, 0.55));
  float ndotl = max(dot(nrm, keyDir), 0.0);
  float fill = max(dot(nrm, fillDir), 0.0) * 0.16;
  float hemi = 0.68 + 0.24 * (nrm.y * 0.5 + 0.5);

  vec3 baseLit = texCol.rgb * (hemi + ndotl * 0.18 + fill);
  float glossScale = mix(1.0, 0.5, uSoft);
  vec3 clearcoatSpec = vec3(stripA * 0.18 + stripB * 0.11 + stripRim * 0.09) * uGloss * glossScale;
  vec3 metalSpec = texCol.rgb * (stripA * 1.4 + stripB * 1.1 + stripRim * 0.65) * uMetal * glossScale;

  vec3 finalCol = mix(baseLit + clearcoatSpec, baseLit * 0.65 + metalSpec + clearcoatSpec * 0.5, uMetal);
  float outAlpha = texCol.a * mix(1.0, 0.86, uSoft);
  gl_FragColor = vec4(finalCol, outAlpha);
}
`;

function compileProgram(gl, vsSrc, fsSrc) {
  const vs = gl.createShader(gl.VERTEX_SHADER);
  if (!vs) return null;
  gl.shaderSource(vs, vsSrc);
  gl.compileShader(vs);
  if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) {
    gl.deleteShader(vs);
    return null;
  }

  const fs = gl.createShader(gl.FRAGMENT_SHADER);
  if (!fs) {
    gl.deleteShader(vs);
    return null;
  }
  gl.shaderSource(fs, fsSrc);
  gl.compileShader(fs);
  if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

function createGlTexture(
  gl,
  canvas,
  { repeat = false, flipY = true, anisoExt = null } = {}
) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, flipY);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
  if (repeat) {
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  } else {
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(
    gl.TEXTURE_2D,
    gl.TEXTURE_MIN_FILTER,
    gl.LINEAR_MIPMAP_LINEAR
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  if (anisoExt) {
    const maxAniso = gl.getParameter(anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    gl.texParameterf(
      gl.TEXTURE_2D,
      anisoExt.TEXTURE_MAX_ANISOTROPY_EXT,
      Math.min(8, maxAniso || 4)
    );
  }
  return tex;
}

function uploadMeshBuffers(gl, meshData) {
  const posBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
  gl.bufferData(gl.ARRAY_BUFFER, meshData.positions, gl.STATIC_DRAW);

  const normBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
  gl.bufferData(gl.ARRAY_BUFFER, meshData.normals, gl.STATIC_DRAW);

  const uvBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
  gl.bufferData(gl.ARRAY_BUFFER, meshData.uvs, gl.STATIC_DRAW);

  const idxBuf = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, meshData.indices, gl.STATIC_DRAW);

  return { posBuf, normBuf, uvBuf, idxBuf, count: meshData.indices.length };
}

function catmullRomPoint(pts, t) {
  const n = pts.length - 1;
  const scaled = t * n;
  const i = Math.min(Math.floor(scaled), n - 1);
  const f = scaled - i;
  const p0 = pts[Math.max(i - 1, 0)];
  const p1 = pts[i];
  const p2 = pts[Math.min(i + 1, n)];
  const p3 = pts[Math.min(i + 2, n)];

  const f2 = f * f;
  const f3 = f2 * f;

  const interp = (a, b, c, d) =>
    0.5 *
    (2 * b +
      (-a + c) * f +
      (2 * a - 5 * b + 4 * c - d) * f2 +
      (-a + 3 * b - 3 * c + d) * f3);

  return [
    interp(p0[0], p1[0], p2[0], p3[0]),
    interp(p0[1], p1[1], p2[1], p3[1]),
    interp(p0[2], p1[2], p2[2], p3[2])
  ];
}

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

let rapierReadyPromise = null;
function ensureRapier() {
  if (!rapierReadyPromise) {
    rapierReadyPromise = RAPIER.init().then(() => RAPIER);
  }
  return rapierReadyPromise;
}

export default function HeroCard3D({ portraitSrc, onReady }) {
  const wrapRef = useRef(null);

  useEffect(() => {
    const container = wrapRef.current;
    if (!container) return undefined;

    let disposed = false;
    let rafId = 0;
    let cleanup = null;

    Promise.all([
      ensureRapier(),
      fetch('assets/kartu-egi.glb').then((r) => r.arrayBuffer()),
      loadImage(portraitSrc),
      loadImage('images/idcard-back-hmj.jpg'),
      loadImage('images/idcard-back-pointer.jpg'),
      loadImage('images/lanyard-pointer.png'),
      loadImage('images/lanyard-hmj.png')
    ])
      .then(
        ([
          R,
          glbBuffer,
          portraitImg,
          hmjCardImg,
          pointerCardImg,
          pointerStrapImg,
          hmjStrapImg
        ]) => {
          if (disposed || !container) return;

          const glbMeshes = parseGlbMeshes(glbBuffer);

          const canvas = document.createElement('canvas');
          canvas.style.width = '100%';
          canvas.style.height = '100%';
          canvas.style.display = 'block';
          canvas.style.pointerEvents = 'none';
          canvas.style.touchAction = 'none';

          const gl =
            canvas.getContext('webgl', { alpha: true, antialias: true }) ||
            canvas.getContext('experimental-webgl', {
              alpha: true,
              antialias: true
            });
          if (!gl) return;

          const prog = compileProgram(gl, VERT_SRC, FRAG_SRC);
          if (!prog) return;

          const anisoExt =
            gl.getExtension('EXT_texture_filter_anisotropic') ||
            gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');

          container.innerHTML = '';
          container.appendChild(canvas);

          const loc = {
            aPos: gl.getAttribLocation(prog, 'aPos'),
            aNorm: gl.getAttribLocation(prog, 'aNorm'),
            aUv: gl.getAttribLocation(prog, 'aUv'),
            uProjView: gl.getUniformLocation(prog, 'uProjView'),
            uModel: gl.getUniformLocation(prog, 'uModel'),
            uRot: gl.getUniformLocation(prog, 'uRot'),
            uTex: gl.getUniformLocation(prog, 'uTex'),
            uGloss: gl.getUniformLocation(prog, 'uGloss'),
            uMetal: gl.getUniformLocation(prog, 'uMetal'),
            uBackFade: gl.getUniformLocation(prog, 'uBackFade'),
            uSoft: gl.getUniformLocation(prog, 'uSoft')
          };

          const cardMesh = uploadMeshBuffers(gl, glbMeshes.card);
          const clipMesh = uploadMeshBuffers(gl, glbMeshes.clip);
          const clampMesh = uploadMeshBuffers(gl, glbMeshes.clamp);

          // Textures: main alternating cards + left/right blurred same-face cards + 3 straps + metal
          const mainCardTexList = [
            createGlTexture(gl, buildMainCardAtlas(portraitImg, hmjCardImg), {
              repeat: false,
              flipY: false,
              anisoExt
            }),
            createGlTexture(
              gl,
              buildMainCardAtlas(portraitImg, pointerCardImg),
              {
                repeat: false,
                flipY: false,
                anisoExt
              }
            )
          ];
          const leftCardTex = createGlTexture(
            gl,
            buildBlurredSameFaceAtlas(pointerCardImg, 4.2),
            { repeat: false, flipY: false, anisoExt }
          );
          const rightCardTex = createGlTexture(
            gl,
            buildBlurredSameFaceAtlas(hmjCardImg, 4.2),
            { repeat: false, flipY: false, anisoExt }
          );

          const mainStrapTex = createGlTexture(gl, buildMainStrapCanvas(), {
            repeat: true,
            flipY: true,
            anisoExt
          });
          const leftStrapTex = createGlTexture(
            gl,
            buildPhotoStrapCanvas(pointerStrapImg, '#dce4f5', 2.2),
            { repeat: true, flipY: true, anisoExt }
          );
          const rightStrapTex = createGlTexture(
            gl,
            buildPhotoStrapCanvas(hmjStrapImg, '#121216', 2.2),
            { repeat: true, flipY: true, anisoExt }
          );
          const metalTex = createGlTexture(gl, buildMetalCanvas(), {
            repeat: false,
            flipY: true,
            anisoExt
          });

          const allTextures = [
            ...mainCardTexList,
            leftCardTex,
            rightCardTex,
            mainStrapTex,
            leftStrapTex,
            rightStrapTex,
            metalTex
          ];

          const heroEl =
            container.closest('section.hero') || container.parentElement;
          const stageEl =
            container.closest('.id3d-stage') || container.parentElement;

          let width = 1;
          let height = 1;
          let isDesktop = window.innerWidth >= 1024;
          const fovRad = (25 * Math.PI) / 180;
          let camZ = 13.0;
          let camY = 0.0;

          const computeAnchorX = () => {
            if (!heroEl || !stageEl) return 0;
            const heroRect = heroEl.getBoundingClientRect();
            const stageRect = stageEl.getBoundingClientRect();
            if (heroRect.width <= 0 || heroRect.height <= 0) return 0;
            const stageCenterX =
              stageRect.left + stageRect.width * 0.5 - heroRect.left;
            const nx = (stageCenterX / heroRect.width) * 2 - 1;
            const halfH = Math.tan(fovRad / 2) * camZ;
            const halfW = halfH * (heroRect.width / heroRect.height);
            return nx * halfW + 0.22;
          };

          let anchorX = 0;
          const syncSize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            isDesktop = window.innerWidth >= 1024;
            if (heroEl && stageEl && isDesktop) {
              const heroRect = heroEl.getBoundingClientRect();
              const stageRect = stageEl.getBoundingClientRect();
              container.style.left = `${heroRect.left - stageRect.left}px`;
              container.style.top = `${heroRect.top - stageRect.top}px`;
              container.style.right = 'auto';
              container.style.bottom = 'auto';
              container.style.width = `${heroRect.width}px`;
              container.style.height = `${heroRect.height}px`;
              width = Math.max(heroRect.width, 300);
              height = Math.max(heroRect.height, 240);
              camZ = 13.0;
              camY = 0.0;
              anchorX = computeAnchorX();
            } else {
              container.style.left = '0px';
              container.style.top = '0px';
              container.style.right = '0px';
              container.style.bottom = '0px';
              container.style.width = '100%';
              container.style.height = '100%';
              width = Math.max(container.clientWidth, 300);
              height = Math.max(container.clientHeight, 300);
              const aspect = width / height;
              const tanHalf = Math.tan(fovRad / 2);
              camZ = Math.max(12.2, Math.min(16.8, 2.32 / (tanHalf * Math.max(aspect, 0.68))));
              camY = 0.18;
              anchorX = 0;
            }
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            gl.viewport(0, 0, canvas.width, canvas.height);
          };
          syncSize();

          // ---------------- RAPIER 3D WORLD WITH 3 ISOLATED LANYARD CHAINS ----------------
          const world = new R.World({ x: 0.0, y: -40.0, z: 0.0 });
          world.timestep = 1 / 60;

          const SEGMENTS = 32;
          const createRibbonBuffers = (uBottom, uTop) => {
            const ribbonPos = new Float32Array((SEGMENTS + 1) * 2 * 3);
            const ribbonNorm = new Float32Array((SEGMENTS + 1) * 2 * 3);
            const ribbonUv = new Float32Array((SEGMENTS + 1) * 2 * 2);
            const ribbonIdx = new Uint16Array(SEGMENTS * 6);

            for (let i = 0; i <= SEGMENTS; i++) {
              const frac = i / SEGMENTS;
              const u = uBottom + (uTop - uBottom) * frac;
              ribbonUv[i * 4] = u;
              ribbonUv[i * 4 + 1] = 0;
              ribbonUv[i * 4 + 2] = u;
              ribbonUv[i * 4 + 3] = 1;
              ribbonNorm[i * 6 + 2] = 1;
              ribbonNorm[i * 6 + 5] = 1;
              if (i < SEGMENTS) {
                const base = i * 6;
                const a = i * 2;
                const b = a + 1;
                const c = a + 2;
                const d = a + 3;
                ribbonIdx[base] = a;
                ribbonIdx[base + 1] = b;
                ribbonIdx[base + 2] = c;
                ribbonIdx[base + 3] = b;
                ribbonIdx[base + 4] = d;
                ribbonIdx[base + 5] = c;
              }
            }

            const posBuf = gl.createBuffer();
            const normBuf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
            gl.bufferData(gl.ARRAY_BUFFER, ribbonNorm, gl.STATIC_DRAW);

            const uvBuf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
            gl.bufferData(gl.ARRAY_BUFFER, ribbonUv, gl.STATIC_DRAW);

            const idxBuf = gl.createBuffer();
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
            gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ribbonIdx, gl.STATIC_DRAW);

            return { ribbonPos, posBuf, normBuf, uvBuf, idxBuf };
          };

          const createLanyardChain = ({
            id,
            offsetX,
            anchorY,
            anchorZ,
            scaleY,
            ropeLen,
            strapHalfW,
            initSwingDir,
            groupBit,
            softness,
            uBottom,
            uTop,
            strapTex,
            getCardTex,
            getBackFade
          }) => {
            // Compensate perspective foreshortening at z < 0 so offsetX stays 100% visually symmetrical around anchorX
            const depthScale = (camZ - anchorZ) / camZ;
            const ax = (anchorX + offsetX) * depthScale;
            const scaleX = scaleY * (0.6318 / 0.7164);
            const ratio = scaleY / 2.7;
            const localOffsetY = -1.56 * ratio;
            const sphericalY = 1.62 * ratio;

            const localOffsetMat = mat4Translate(0, localOffsetY, -0.05 * ratio);
            const cardMeshMat = mat4Multiply(
              localOffsetMat,
              mat4Scale(scaleX, scaleY, scaleY)
            );
            const hardwareMeshMat = mat4Multiply(
              localOffsetMat,
              mat4Scale(scaleY, scaleY, scaleY)
            );

            // Isolate each lanyard's collision group so the 3 lanyards never jam into one another
            const collisionMask = (groupBit << 16) | groupBit;

            const fixedBody = world.createRigidBody(
              R.RigidBodyDesc.fixed().setTranslation(ax, anchorY, anchorZ)
            );
            const makeSeg = (stepIdx) => {
              const body = world.createRigidBody(
                R.RigidBodyDesc.dynamic()
                  .setTranslation(
                    ax + initSwingDir * stepIdx * 0.45 * ratio,
                    anchorY,
                    anchorZ
                  )
                  .setLinearDamping(4)
                  .setAngularDamping(4)
                  .setCanSleep(true)
              );
              const col = R.ColliderDesc.ball(0.1 * ratio).setCollisionGroups(
                collisionMask
              );
              world.createCollider(col, body);
              return body;
            };
            const j1Body = makeSeg(1);
            const j2Body = makeSeg(2);
            const j3Body = makeSeg(3);

            const cardBody = world.createRigidBody(
              R.RigidBodyDesc.dynamic()
                .setTranslation(
                  ax + initSwingDir * 1.85 * ratio,
                  anchorY,
                  anchorZ
                )
                .setLinearDamping(4)
                .setAngularDamping(4)
                .setCanSleep(true)
            );
            const cardCol = R.ColliderDesc.cuboid(
              0.8 * ratio,
              1.125 * ratio,
              0.01 * ratio
            ).setCollisionGroups(collisionMask);
            world.createCollider(cardCol, cardBody);

            world.createImpulseJoint(
              R.JointData.rope(
                ropeLen,
                { x: 0, y: 0, z: 0 },
                { x: 0, y: 0, z: 0 }
              ),
              fixedBody,
              j1Body,
              true
            );
            world.createImpulseJoint(
              R.JointData.rope(
                ropeLen,
                { x: 0, y: 0, z: 0 },
                { x: 0, y: 0, z: 0 }
              ),
              j1Body,
              j2Body,
              true
            );
            world.createImpulseJoint(
              R.JointData.rope(
                ropeLen,
                { x: 0, y: 0, z: 0 },
                { x: 0, y: 0, z: 0 }
              ),
              j2Body,
              j3Body,
              true
            );
            world.createImpulseJoint(
              R.JointData.spherical(
                { x: 0, y: 0, z: 0 },
                { x: 0, y: sphericalY, z: 0 }
              ),
              j3Body,
              cardBody,
              true
            );

            const bodies = [cardBody, j1Body, j2Body, j3Body, fixedBody];
            const j1Lerped = [
              j1Body.translation().x,
              j1Body.translation().y,
              anchorZ
            ];
            const j2Lerped = [
              j2Body.translation().x,
              j2Body.translation().y,
              anchorZ
            ];
            const rib = createRibbonBuffers(uBottom, uTop);

            return {
              id,
              anchorZ,
              strapHalfW,
              softness,
              hitW: 1.05 * ratio,
              hitH: 1.48 * ratio,
              cardMeshMat,
              hardwareMeshMat,
              strapTex,
              getCardTex,
              getBackFade,
              fixedBody,
              j1Body,
              j2Body,
              j3Body,
              cardBody,
              bodies,
              j1Lerped,
              j2Lerped,
              rib,
              dragging: false,
              dragOffsetX: 0,
              dragOffsetY: 0,
              targetX: ax,
              targetY: 0,
              targetYaw: 0,
              wakeAll() {
                for (let i = 0; i < bodies.length; i++) bodies[i].wakeUp();
              },
              shiftX(dx) {
                for (let i = 0; i < bodies.length; i++) {
                  const p = bodies[i].translation();
                  bodies[i].setTranslation(
                    { x: p.x + dx, y: p.y, z: p.z },
                    true
                  );
                }
                j1Lerped[0] += dx;
                j2Lerped[0] += dx;
                this.targetX += dx;
              },
              disposeBuffers() {
                gl.deleteBuffer(rib.posBuf);
                gl.deleteBuffer(rib.normBuf);
                gl.deleteBuffer(rib.uvBuf);
                gl.deleteBuffer(rib.idxBuf);
              }
            };
          };

          // Back-face fade-to-black state for the main card (every 7s)
          let activeBackIdx = 0;
          let backFadeVal = 0.0;
          let backTransStart = 0;
          let backTransSwapped = false;
          const BACK_FADE_HALF_MS = 240;
          const BACK_FADE_TOTAL_MS = 520;

          // 1. Left background lanyard: Polinela IT Center card (front & back same) + lanyard-pointer.png (right end at bottom!)
          const leftChain = createLanyardChain({
            id: 'left',
            offsetX: -1.06,
            anchorY: 4.92,
            anchorZ: -1.6,
            scaleY: 2.22,
            ropeLen: 1.27,
            strapHalfW: 0.125,
            initSwingDir: -0.45,
            groupBit: 0x0002,
            softness: 0.85,
            uBottom: 1.0,
            uTop: 0.15,
            strapTex: leftStrapTex,
            getCardTex: () => leftCardTex,
            getBackFade: () => 0.0
          });

          // 2. Right background lanyard: HMJ Sankara card (front & back same) + lanyard-hmj.png (right end at bottom!)
          const rightChain = createLanyardChain({
            id: 'right',
            offsetX: 1.06,
            anchorY: 4.92,
            anchorZ: -1.6,
            scaleY: 2.22,
            ropeLen: 1.27,
            strapHalfW: 0.125,
            initSwingDir: 0.45,
            groupBit: 0x0004,
            softness: 0.85,
            uBottom: 1.0,
            uTop: 0.15,
            strapTex: rightStrapTex,
            getCardTex: () => rightCardTex,
            getBackFade: () => 0.0
          });

          // 3. Main foreground lanyard: Sharp Egi Rivaldi portrait + 7s fade-to-black back + blue VALD.DEV strap
          const mainChain = createLanyardChain({
            id: 'main',
            offsetX: 0,
            anchorY: 4.62,
            anchorZ: 0.0,
            scaleY: 2.7,
            ropeLen: 1.0,
            strapHalfW: 0.145,
            initSwingDir: 1.0,
            groupBit: 0x0001,
            softness: 0.0,
            uBottom: 0.0,
            uTop: 3.8,
            strapTex: mainStrapTex,
            getCardTex: () => mainCardTexList[activeBackIdx],
            getBackFade: () => backFadeVal
          });

          // Render order: background cards first (z = -1.55), then sharp foreground main card (z = 0)
          const renderChains = [leftChain, rightChain, mainChain];
          // Hit-test priority: foreground main card first, then left, then right
          const hitChains = [mainChain, leftChain, rightChain];

          let activeDragChain = null;
          let hoveredChain = null;
          let readyCalled = false;
          let downClientX = 0;
          let downClientY = 0;
          let downWorldX = 0;
          let downWorldY = 0;
          let downTime = 0;

          const bindAndDraw = (
            mesh,
            tex,
            modelMat,
            rotMat,
            gloss,
            metal,
            backFade = 0.0,
            soft = 0.0
          ) => {
            gl.uniformMatrix4fv(loc.uModel, false, modelMat);
            gl.uniformMatrix4fv(loc.uRot, false, rotMat);
            gl.uniform1f(loc.uGloss, gloss);
            gl.uniform1f(loc.uMetal, metal);
            gl.uniform1f(loc.uBackFade, backFade);
            gl.uniform1f(loc.uSoft, soft);

            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, tex);
            gl.uniform1i(loc.uTex, 0);

            gl.bindBuffer(gl.ARRAY_BUFFER, mesh.posBuf);
            gl.enableVertexAttribArray(loc.aPos);
            gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, 0, 0);

            gl.bindBuffer(gl.ARRAY_BUFFER, mesh.normBuf);
            gl.enableVertexAttribArray(loc.aNorm);
            gl.vertexAttribPointer(loc.aNorm, 3, gl.FLOAT, false, 0, 0);

            gl.bindBuffer(gl.ARRAY_BUFFER, mesh.uvBuf);
            gl.enableVertexAttribArray(loc.aUv);
            gl.vertexAttribPointer(loc.aUv, 2, gl.FLOAT, false, 0, 0);

            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.idxBuf);
            gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0);
          };

          const updateChainRibbon = (chain, delta) => {
            const minSpeed = 10;
            const maxSpeed = 50;
            const stepLerp = (cur, body) => {
              const t = body.translation();
              const dx = t.x - cur[0];
              const dy = t.y - cur[1];
              const dz = t.z - cur[2];
              const dist = Math.hypot(dx, dy, dz);
              const clamped = Math.max(0.1, Math.min(1.0, dist));
              const alpha = Math.min(
                1.0,
                delta * (minSpeed + clamped * (maxSpeed - minSpeed))
              );
              cur[0] += dx * alpha;
              cur[1] += dy * alpha;
              cur[2] += dz * alpha;
            };

            stepLerp(chain.j1Lerped, chain.j1Body);
            stepLerp(chain.j2Lerped, chain.j2Body);

            const p3 = chain.j3Body.translation();
            const pFix = chain.fixedBody.translation();
            const ctrl = [
              [p3.x, p3.y, p3.z],
              [chain.j2Lerped[0], chain.j2Lerped[1], chain.j2Lerped[2]],
              [chain.j1Lerped[0], chain.j1Lerped[1], chain.j1Lerped[2]],
              [pFix.x, pFix.y, pFix.z]
            ];

            const pts = [];
            for (let i = 0; i <= SEGMENTS; i++) {
              pts.push(catmullRomPoint(ctrl, i / SEGMENTS));
            }

            const halfW = chain.strapHalfW;
            const ribbonPos = chain.rib.ribbonPos;
            for (let i = 0; i <= SEGMENTS; i++) {
              const p = pts[i];
              const pNext = pts[Math.min(i + 1, SEGMENTS)];
              const pPrev = pts[Math.max(i - 1, 0)];
              let tx = pNext[0] - pPrev[0];
              let ty = pNext[1] - pPrev[1];
              const len = Math.hypot(tx, ty) || 1;
              tx /= len;
              ty /= len;
              const sx = -ty * halfW;
              const sy = tx * halfW;

              const base = i * 6;
              ribbonPos[base] = p[0] - sx;
              ribbonPos[base + 1] = p[1] - sy;
              ribbonPos[base + 2] = p[2] - 0.006;
              ribbonPos[base + 3] = p[0] + sx;
              ribbonPos[base + 4] = p[1] + sy;
              ribbonPos[base + 5] = p[2] + 0.006;
            }
            gl.bindBuffer(gl.ARRAY_BUFFER, chain.rib.posBuf);
            gl.bufferData(gl.ARRAY_BUFFER, ribbonPos, gl.DYNAMIC_DRAW);
          };

          const renderFrame = (delta) => {
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
            gl.enable(gl.DEPTH_TEST);
            gl.enable(gl.BLEND);
            gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

            gl.useProgram(prog);

            const proj = mat4Perspective(fovRad, width / height, 0.1, 60);
            const view = mat4Translate(0, -camY, -camZ);
            const projView = mat4Multiply(proj, view);
            gl.uniformMatrix4fv(loc.uProjView, false, projView);

            const ident = mat4Identity();
            const listToDraw = renderChains;

            for (let i = 0; i < listToDraw.length; i++) {
              const chain = listToDraw[i];
              updateChainRibbon(chain, delta);

              // 1. Lanyard ribbon
              bindAndDraw(
                {
                  posBuf: chain.rib.posBuf,
                  normBuf: chain.rib.normBuf,
                  uvBuf: chain.rib.uvBuf,
                  idxBuf: chain.rib.idxBuf,
                  count: SEGMENTS * 6
                },
                chain.strapTex,
                ident,
                ident,
                0.12,
                0.0,
                0.0,
                chain.softness
              );

              // 2. Real 3D kartu.glb meshes
              const cp = chain.cardBody.translation();
              const cq = chain.cardBody.rotation();
              const rotMat = mat4FromQuat(cq.x, cq.y, cq.z, cq.w);
              const transMat = mat4Translate(cp.x, cp.y, cp.z);
              const bodyMat = mat4Multiply(transMat, rotMat);
              const cardModel = mat4Multiply(bodyMat, chain.cardMeshMat);
              const hardwareModel = mat4Multiply(bodyMat, chain.hardwareMeshMat);

              bindAndDraw(
                cardMesh,
                chain.getCardTex(),
                cardModel,
                rotMat,
                1.0,
                0.0,
                chain.getBackFade(),
                chain.softness
              );
              bindAndDraw(
                clipMesh,
                metalTex,
                hardwareModel,
                rotMat,
                1.4,
                0.85,
                0.0,
                chain.softness
              );
              bindAndDraw(
                clampMesh,
                metalTex,
                hardwareModel,
                rotMat,
                1.4,
                0.85,
                0.0,
                chain.softness
              );
            }

            if (!readyCalled) {
              readyCalled = true;
              if (onReady) onReady();
            }
          };

          let lastTs = 0;
          let accum = 0;
          const FIXED_DT = 1 / 60;

          const tick = (ts) => {
            if (disposed) return;
            const rawDelta =
              lastTs > 0 ? Math.min((ts - lastTs) / 1000, 0.05) : FIXED_DT;
            lastTs = ts;
            accum += rawDelta;

            while (accum >= FIXED_DT) {
              if (activeDragChain) {
                activeDragChain.wakeAll();
                activeDragChain.cardBody.setNextKinematicTranslation({
                  x: activeDragChain.targetX - activeDragChain.dragOffsetX,
                  y: activeDragChain.targetY - activeDragChain.dragOffsetY,
                  z: activeDragChain.anchorZ
                });
              }
              world.step();

              // Exact Rapier rotational stabilization on ALL 3 lanyards (supports smooth 0 <-> PI flip on mainChain)
              for (let i = 0; i < renderChains.length; i++) {
                const chain = renderChains[i];
                if (!chain.dragging) {
                  const rot = chain.cardBody.rotation();
                  const curYaw = 2 * Math.atan2(rot.y, rot.w);
                  let yawErr = curYaw - chain.targetYaw;
                  while (yawErr > Math.PI) yawErr -= Math.PI * 2;
                  while (yawErr < -Math.PI) yawErr += Math.PI * 2;
                  if (!chain.cardBody.isSleeping() || Math.abs(yawErr) > 0.008) {
                    const ang = chain.cardBody.angvel();
                    const gain = chain === mainChain ? 0.12 : 0.25;
                    chain.cardBody.setAngvel(
                      { x: ang.x, y: ang.y - yawErr * gain, z: ang.z },
                      Math.abs(yawErr) > 0.008
                    );
                  }
                }
              }
              accum -= FIXED_DT;
            }

            // Smooth fade-through-black swap for main card back face every 7s
            if (backTransStart > 0) {
              const elapsed = ts - backTransStart;
              if (elapsed < BACK_FADE_HALF_MS) {
                const p = elapsed / BACK_FADE_HALF_MS;
                backFadeVal = p * p * (3 - 2 * p);
              } else if (elapsed < BACK_FADE_TOTAL_MS) {
                if (!backTransSwapped) {
                  backTransSwapped = true;
                  activeBackIdx = (activeBackIdx + 1) % mainCardTexList.length;
                }
                const p =
                  (elapsed - BACK_FADE_HALF_MS) /
                  (BACK_FADE_TOTAL_MS - BACK_FADE_HALF_MS);
                backFadeVal = 1 - p * p * (3 - 2 * p);
              } else {
                if (!backTransSwapped) {
                  activeBackIdx = (activeBackIdx + 1) % mainCardTexList.length;
                }
                backFadeVal = 0.0;
                backTransStart = 0;
                backTransSwapped = false;
              }
            }

            renderFrame(rawDelta);
            rafId = window.requestAnimationFrame(tick);
          };

          // Ray-plane intersection at each lanyard's exact depth plane (z = anchorZ)
          const clientToWorldAtZ = (clientX, clientY, planeZ) => {
            const rect = canvas.getBoundingClientRect();
            const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
            const ny = -((clientY - rect.top) / rect.height) * 2 + 1;
            const depth = camZ - planeZ;
            const halfH = Math.tan(fovRad / 2) * depth;
            const halfW = halfH * (width / height);
            return [nx * halfW, camY + ny * halfH];
          };

          const findHitChain = (clientX, clientY) => {
            const list = hitChains;
            for (let i = 0; i < list.length; i++) {
              const chain = list[i];
              const cp = chain.cardBody.translation();
              const [wx, wy] = clientToWorldAtZ(clientX, clientY, cp.z);
              if (
                Math.abs(wx - cp.x) <= chain.hitW &&
                Math.abs(wy - cp.y) <= chain.hitH
              ) {
                return { chain, wx, wy };
              }
            }
            return null;
          };

          const onPointerDown = (e) => {
            if (e.button !== undefined && e.button !== 0) return;
            const rect = canvas.getBoundingClientRect();
            if (
              e.clientX < rect.left ||
              e.clientX > rect.right ||
              e.clientY < rect.top ||
              e.clientY > rect.bottom
            ) {
              return;
            }
            const hit = findHitChain(e.clientX, e.clientY);
            if (hit) {
              e.preventDefault();
              const { chain, wx, wy } = hit;
              const cp = chain.cardBody.translation();
              chain.dragOffsetX = wx - cp.x;
              chain.dragOffsetY = wy - cp.y;
              chain.targetX = wx;
              chain.targetY = wy;
              chain.dragging = true;
              activeDragChain = chain;

              downClientX = e.clientX;
              downClientY = e.clientY;
              downWorldX = wx;
              downWorldY = wy;
              downTime = performance.now();

              chain.cardBody.setBodyType(
                R.RigidBodyType.KinematicPositionBased,
                true
              );
              chain.wakeAll();
              document.body.style.cursor = 'grabbing';
              document.body.style.userSelect = 'none';
            }
          };

          const onPointerMove = (e) => {
            if (activeDragChain) {
              const [wx, wy] = clientToWorldAtZ(
                e.clientX,
                e.clientY,
                activeDragChain.anchorZ
              );
              activeDragChain.targetX = wx;
              activeDragChain.targetY = wy;
              return;
            }
            const rect = canvas.getBoundingClientRect();
            const inside =
              e.clientX >= rect.left &&
              e.clientX <= rect.right &&
              e.clientY >= rect.top &&
              e.clientY <= rect.bottom;
            const hit = inside ? findHitChain(e.clientX, e.clientY) : null;
            const overChain = hit ? hit.chain : null;
            if (overChain !== hoveredChain) {
              hoveredChain = overChain;
              document.body.style.cursor = hoveredChain ? 'grab' : 'auto';
            }
          };

          const onPointerUp = (e) => {
            if (!activeDragChain) return;
            const chain = activeDragChain;
            chain.dragging = false;
            activeDragChain = null;
            chain.cardBody.setBodyType(R.RigidBodyType.Dynamic, true);
            chain.wakeAll();

            // Realistic tap/click poke gesture on whichever of the 3 ID cards was tapped
            const movePx = e
              ? Math.hypot(e.clientX - downClientX, e.clientY - downClientY)
              : 999;
            const elapsed = performance.now() - downTime;
            if (movePx < 10 && elapsed < 320) {
              const cp = chain.cardBody.translation();
              const offX = Math.max(-1, Math.min(1, downWorldX - cp.x));
              const offY = Math.max(-1.2, Math.min(1.2, downWorldY - cp.y));

              const lv = chain.cardBody.linvel();
              chain.cardBody.setLinvel(
                {
                  x: lv.x - offX * 1.4,
                  y: lv.y + 0.45,
                  z: lv.z - 2.35
                },
                true
              );

              const av = chain.cardBody.angvel();
              const pokeY = Math.abs(offX) > 0.14 ? -offX * 3.1 : 0.85;
              const pokeX = offY * 2.2 - 0.55;
              const pokeZ = offX * 1.15;
              chain.cardBody.setAngvel(
                {
                  x: av.x + pokeX,
                  y: av.y + pokeY,
                  z: av.z + pokeZ
                },
                true
              );
            }

            document.body.style.cursor = hoveredChain ? 'grab' : 'auto';
            document.body.style.userSelect = '';
          };

          const onResize = () => {
            const prevX = anchorX;
            syncSize();
            const dx = anchorX - prevX;
            if (Math.abs(dx) > 0.001) {
              for (let i = 0; i < renderChains.length; i++) {
                const depthScale = (camZ - renderChains[i].anchorZ) / camZ;
                renderChains[i].shiftX(dx * depthScale);
              }
            }
          };

          window.addEventListener('pointerdown', onPointerDown);
          window.addEventListener('pointermove', onPointerMove, {
            passive: true
          });
          window.addEventListener('pointerup', onPointerUp);
          window.addEventListener('pointercancel', onPointerUp);
          window.addEventListener('resize', onResize);

          // Trigger fade-through-black swap on main card back every 7 seconds
          const backSwapTimer = window.setInterval(() => {
            backTransStart = performance.now();
            backTransSwapped = false;
          }, 7000);

          // Smoothly flip main ID card front <-> back every 8 seconds
          const mainFlipTimer = window.setInterval(() => {
            if (document.hidden || mainChain.dragging) return;
            mainChain.targetYaw = mainChain.targetYaw === 0 ? Math.PI : 0;
            mainChain.wakeAll();
            const ang = mainChain.cardBody.angvel();
            mainChain.cardBody.setAngvel(
              { x: ang.x + 0.16, y: 4.8, z: ang.z },
              true
            );
          }, 8000);

          // Pre-warm 85 physics ticks (~1.4s) so all 3 lanyards start cleanly framed with a gentle lingering sway
          for (let w = 0; w < 85; w++) {
            world.step();
          }
          for (let i = 0; i < renderChains.length; i++) {
            const ch = renderChains[i];
            const p1 = ch.j1Body.translation();
            const p2 = ch.j2Body.translation();
            ch.j1Lerped[0] = p1.x;
            ch.j1Lerped[1] = p1.y;
            ch.j1Lerped[2] = p1.z;
            ch.j2Lerped[0] = p2.x;
            ch.j2Lerped[1] = p2.y;
            ch.j2Lerped[2] = p2.z;
          }
          renderFrame(FIXED_DT);
          rafId = window.requestAnimationFrame(tick);

          cleanup = () => {
            window.clearInterval(backSwapTimer);
            window.clearInterval(mainFlipTimer);
            window.cancelAnimationFrame(rafId);
            window.removeEventListener('pointerdown', onPointerDown);
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);
            window.removeEventListener('pointercancel', onPointerUp);
            window.removeEventListener('resize', onResize);
            document.body.style.cursor = 'auto';
            document.body.style.userSelect = '';
            allTextures.forEach((tex) => gl.deleteTexture(tex));
            renderChains.forEach((ch) => ch.disposeBuffers());
            gl.deleteProgram(prog);
            world.free();
          };
        }
      )
      .catch(() => {
        // Fallback static poster remains visible if WebGL/WASM fails.
      });

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      if (cleanup) cleanup();
    };
  }, [portraitSrc, onReady]);

  return (
    <div
      ref={wrapRef}
      className="id3d-canvas-wrap"
      role="img"
      aria-label="Kartu ID 3D interaktif Egi Rivaldi dari Politeknik Negeri Lampung"
    />
  );
}
