import { useEffect, useRef } from 'react';

const CHARACTERS =
  'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const MAX_WAVES = 12;
const TRAIL = 12;
const TRAIL_LIFE = 700;
const WAVE_LIFE = 4;
const WAVE_GAP = 0.3;
const WAVE_SPEED = 560;
const WAVE_SLOWDOWN = 0.66;
const WAVE_EDGE = 10;
const WAVE_TAIL = 30;
const DRIFT = [-30, 12];
const ACTIVITY_DECAY = 900;

const VERTEX_SRC = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT_SRC = `
precision highp float;
uniform sampler2D atlas;
uniform vec2 size;
uniform vec2 cell;
uniform float dpr;
uniform float count;
uniform float time;
uniform float rest;
uniform float haze;
uniform float hoverInk;
uniform float activity;
uniform vec2 drift;
uniform vec3 color;
uniform vec3 accent;
uniform vec4 waves[${MAX_WAVES * 2}];
uniform vec4 trail[${TRAIL}];

float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float softNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float outlineShape(float kind, float angle, float phase) {
  if (kind < 0.5) return 1.0;
  if (kind < 1.5) {
    float s = sin(angle);
    float c = cos(angle);
    return (2.0 - 2.0 * s + s * sqrt(abs(c)) / (s + 1.4)) * 0.42;
  }
  return 1.0 + 0.14 * sin(3.0 * angle + phase) + 0.08 * sin(5.0 * angle - phase * 1.3);
}

void main() {
  vec2 pixel = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  vec2 cellIdx = floor(pixel / cell);
  vec2 point = (cellIdx + 0.5) * cell / dpr;

  float ring = 0.0;
  for (int i = 0; i < ${MAX_WAVES}; i++) {
    vec4 a = waves[i * 2];
    vec4 b = waves[i * 2 + 1];
    if (a.w <= 0.0) continue;
    vec2 v = point - a.xy;
    float angle = atan(-v.y, v.x);
    float shape = mix(1.0, outlineShape(b.x, angle, b.z), b.y);
    shape *= 1.0
      + 0.07 * sin(3.0 * angle + b.z + b.w)
      + 0.05 * sin(5.0 * angle - b.z * 1.7 - b.w * 1.3)
      + 0.03 * sin(9.0 * angle + b.w * 2.1);
    float d = length(v) - a.z * shape;
    float k = d > 0.0 ? d / ${WAVE_EDGE.toFixed(1)} : d / ${WAVE_TAIL.toFixed(1)};
    ring = max(ring, exp(-k * k) * a.w);
  }

  float hover = 0.0;
  for (int i = 0; i < ${TRAIL}; i++) {
    vec4 t = trail[i];
    if (t.w <= 0.0) continue;
    vec2 v = point - t.xy;
    hover += t.w * exp(-dot(v, v) / (2.0 * t.z * t.z));
  }
  hover = min(hover, 1.0);

  mat2 turn = mat2(0.82, 0.57, -0.57, 0.82);
  vec2 q = turn * (point - drift);
  float blob = softNoise(vec2(q.x / 140.0, q.y / 80.0) + vec2(time * 0.04, 0.0)) * 0.62
    + softNoise(vec2(q.x / 62.0, q.y / 36.0) + vec2(3.7, time * 0.06)) * 0.38;
  float grain = softNoise(vec2(q.x / 30.0, q.y / 14.0) + vec2(time * 0.2, 7.3));
  float cloud = blob * (0.82 + 0.24 * grain);
  float cloudMask = pow(smoothstep(0.47 - 0.2 * activity, 0.84, cloud), 2.6);

  float seed = hash21(cellIdx);
  float epoch = floor(time * 0.08 * (0.4 + seed) + seed * 97.0);
  float ch = floor(hash21(cellIdx + epoch * 0.137) * count);
  vec2 cellUv = fract(pixel / cell);
  float ink = pow(texture2D(atlas, vec2((ch + cellUv.x) / count, cellUv.y)).a, 1.7);

  float grey = ink * clamp(
    rest + haze * cloudMask * (1.0 + 0.3 * activity) + hoverInk * hover * (0.6 + 0.4 * cloudMask),
    0.0,
    1.0
  );
  float blue = ink * ring * 0.72;
  float alpha = grey + blue - grey * blue;

  /* Smooth vertical gradient fade near the very bottom edge so glyphs reach past CTA buttons and blend into #unggulan */
  float ny = pixel.y / max(size.y, 1.0);
  float edgeFade = 1.0 - smoothstep(0.8, 0.99, ny);
  alpha *= edgeFade;

  vec3 tint = (color * grey * (1.0 - blue) + accent * blue) * edgeFade;
  gl_FragColor = vec4(tint, alpha);
}
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function colorToRgb(cssColor) {
  try {
    const c = document.createElement('canvas');
    c.width = 1;
    c.height = 1;
    const ctx = c.getContext('2d');
    if (!ctx) return [0.15, 0.15, 0.12];
    ctx.fillStyle = cssColor;
    ctx.fillRect(0, 0, 1, 1);
    const data = ctx.getImageData(0, 0, 1, 1).data;
    return [data[0] / 255, data[1] / 255, data[2] / 255];
  } catch {
    return [0.15, 0.15, 0.12];
  }
}

function drawAtlas(cellWidth, cellHeight, font) {
  const atlas = document.createElement('canvas');
  atlas.width = Math.max(1, Math.ceil(cellWidth * CHARACTERS.length));
  atlas.height = Math.max(1, Math.ceil(cellHeight));
  const ctx = atlas.getContext('2d');
  if (!ctx) return atlas;
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < CHARACTERS.length; i += 1) {
    ctx.fillText(CHARACTERS[i], (i + 0.5) * cellWidth, cellHeight / 2);
  }
  return atlas;
}

function createGlyphRenderer(gl) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SRC);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW
  );

  const posLoc = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const at = (name) => gl.getUniformLocation(program, name);
  const u = {
    atlas: at('atlas'),
    size: at('size'),
    cell: at('cell'),
    dpr: at('dpr'),
    count: at('count'),
    time: at('time'),
    rest: at('rest'),
    haze: at('haze'),
    hoverInk: at('hoverInk'),
    activity: at('activity'),
    drift: at('drift'),
    color: at('color'),
    accent: at('accent'),
    waves: at('waves'),
    trail: at('trail')
  };

  gl.uniform1i(u.atlas, 0);
  gl.uniform1f(u.count, CHARACTERS.length);
  gl.uniform1f(u.rest, 0.0);
  gl.uniform1f(u.haze, 0.16);
  gl.uniform1f(u.hoverInk, 0.34);

  return {
    setHaze(val) {
      gl.useProgram(program);
      gl.uniform1f(u.haze, val);
    },
    uploadAtlas(image) {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        image
      );
    },
    draw(frame) {
      gl.viewport(0, 0, frame.width, frame.height);
      gl.uniform2f(u.size, frame.width, frame.height);
      gl.uniform2f(u.cell, frame.cell[0], frame.cell[1]);
      gl.uniform1f(u.dpr, frame.dpr);
      gl.uniform1f(u.time, frame.time);
      gl.uniform1f(u.activity, frame.activity);
      gl.uniform2f(u.drift, frame.drift[0], frame.drift[1]);
      gl.uniform3f(u.color, frame.color[0], frame.color[1], frame.color[2]);
      gl.uniform3f(u.accent, frame.accent[0], frame.accent[1], frame.accent[2]);
      gl.uniform4fv(u.waves, frame.waves);
      gl.uniform4fv(u.trail, frame.trail);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    }
  };
}

export function mountGlyphCanvas(
  canvas,
  { hostEl = null, fontSize = 10, interactive = true } = {}
) {
  if (!canvas) return () => {};
  const targetHost =
    hostEl || canvas.closest('section.hero') || canvas.parentElement;
  if (!targetHost) return () => {};

  let gl = null;
  try {
    gl = canvas.getContext('webgl', {
      premultipliedAlpha: true,
      preserveDrawingBuffer: false,
      antialias: false
    });
  } catch {
    gl = null;
  }
  if (!gl) return () => {};

  const renderer = createGlyphRenderer(gl);
  if (!renderer) return () => {};

  const reducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let cell = [7, 13];
  let inView = true;
  let pageVisible = document.visibilityState !== 'hidden';
  let externallyPaused = false;
  let rafId = 0;
  let lastTs = 0;
  let elapsedMs = 2400;

  let color = [0.15, 0.15, 0.12];
  let accent = [0.14, 0.34, 0.84];

  const wavesList = [];
  const trailList = [];
  const activityState = { value: 0, at: 0 };
  const wavesBuf = new Float32Array(MAX_WAVES * 8);
  const trailBuf = new Float32Array(TRAIL * 4);

  const readThemeColors = () => {
    const rootStyle = getComputedStyle(document.documentElement);
    const isDark =
      document.documentElement.getAttribute('data-theme') === 'dark';
    const inkCss =
      rootStyle.getPropertyValue('--p-ink').trim() ||
      (isDark ? '#edede9' : '#26251e');
    const accentCss =
      rootStyle.getPropertyValue('--p-accent').trim() ||
      (isDark ? '#6f98ff' : '#2456d6');
    color = colorToRgb(inkCss);
    accent = colorToRgb(accentCss);
    renderer.setHaze(isDark ? 0.14 : 0.16);
  };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));

    const font = `${fontSize * dpr}px "DM Mono", Menlo, ui-monospace, SFMono-Regular, Consolas, monospace`;
    const measureCanvas = document.createElement('canvas');
    const mCtx = measureCanvas.getContext('2d');
    let cw = Math.round(fontSize * 0.62 * dpr);
    if (mCtx) {
      mCtx.font = font;
      cw = Math.max(4, Math.round(mCtx.measureText('0').width));
    }
    const ch = Math.max(8, Math.round(fontSize * 1.25 * dpr));
    cell = [cw, ch];
    renderer.uploadAtlas(drawAtlas(cell[0], cell[1], font));
  };

  const drawFrame = (timeMs) => {
    if (width <= 0 || height <= 0) return;

    const seconds = timeMs / 1000;

    wavesBuf.fill(0);
    let writeIdx = 0;
    for (let i = wavesList.length - 1; i >= 0; i -= 1) {
      const w = wavesList[i];
      const age = (timeMs - w.startMs) / 1000;
      if (age >= WAVE_LIFE) {
        wavesList.splice(i, 1);
        continue;
      }
      if (age <= 0 || writeIdx >= MAX_WAVES) continue;
      const radius = (WAVE_SPEED * age) / (1 + WAVE_SLOWDOWN * age);
      const fade =
        Math.min(1, age / 0.05) *
        Math.exp(-Math.max(0, age - 0.4) / 1.3) *
        Math.min(1, (WAVE_LIFE - age) / 0.5);
      const o = writeIdx * 8;
      wavesBuf[o] = w.x;
      wavesBuf[o + 1] = w.y;
      wavesBuf[o + 2] = radius;
      wavesBuf[o + 3] = fade * w.strength;
      wavesBuf[o + 4] = w.kind;
      wavesBuf[o + 5] = 0.12 + 0.5 * Math.min(1, age / 2.2);
      wavesBuf[o + 6] = w.phase;
      wavesBuf[o + 7] = age * 3;
      writeIdx += 1;
    }

    trailBuf.fill(0);
    let tWrite = 0;
    for (let i = 0; i < trailList.length && tWrite < TRAIL; i += 1) {
      const pt = trailList[i];
      const age = (timeMs - pt.t) / TRAIL_LIFE;
      if (age < 0 || age >= 1) continue;
      const o = tWrite * 4;
      trailBuf[o] = pt.x;
      trailBuf[o + 1] = pt.y;
      trailBuf[o + 2] = 40 + 25 * age;
      trailBuf[o + 3] = 0.3 * (1 - age) * (1 - age);
      tWrite += 1;
    }

    const activity =
      activityState.value *
      Math.exp(-Math.max(0, timeMs - activityState.at) / ACTIVITY_DECAY);

    renderer.draw({
      width: canvas.width,
      height: canvas.height,
      dpr,
      cell,
      time: seconds,
      activity,
      drift: [DRIFT[0] * seconds, DRIFT[1] * seconds],
      color,
      accent,
      waves: wavesBuf,
      trail: trailBuf
    });
  };

  const spawnWave = (x, y) => {
    const kind = 1 + Math.floor(Math.random() * 2);
    const phase = Math.random() * Math.PI * 2;
    const now = elapsedMs;
    const pairs = [
      [0, 1],
      [WAVE_GAP * 1000, 0.55]
    ];
    for (let i = 0; i < pairs.length; i += 1) {
      const [delayMs, strength] = pairs[i];
      if (wavesList.length >= MAX_WAVES) wavesList.shift();
      wavesList.push({
        x,
        y,
        kind,
        phase,
        strength,
        startMs: now + delayMs
      });
    }
  };

  const shouldPlay = () =>
    inView && pageVisible && !reducedMotion && !externallyPaused;

  const tick = (ts) => {
    if (!shouldPlay()) {
      rafId = 0;
      return;
    }
    if (lastTs > 0) {
      elapsedMs += Math.min(ts - lastTs, 64);
    }
    lastTs = ts;
    drawFrame(elapsedMs);
    rafId = window.requestAnimationFrame(tick);
  };

  const syncLoop = () => {
    if (shouldPlay()) {
      if (!rafId) {
        lastTs = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    } else if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const getLocalPoint = (event) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
  };

  const onPointerMove = (event) => {
    if (!interactive || reducedMotion || externallyPaused) return;
    const { x, y } = getLocalPoint(event);
    const now = elapsedMs;
    const last = trailList[trailList.length - 1];
    const current =
      activityState.value *
      Math.exp(-Math.max(0, now - activityState.at) / ACTIVITY_DECAY);
    activityState.value = Math.min(
      1,
      current + (last ? Math.hypot(x - last.x, y - last.y) : 0) / 600
    );
    activityState.at = now;

    if (last && Math.hypot(x - last.x, y - last.y) < 18) return;
    const pruned = trailList.filter((p) => now - p.t < TRAIL_LIFE);
    trailList.length = 0;
    for (
      let i = Math.max(0, pruned.length - (TRAIL - 1));
      i < pruned.length;
      i += 1
    ) {
      trailList.push(pruned[i]);
    }
    trailList.push({ x, y, t: now });
  };

  const onPointerDown = (event) => {
    if (!interactive || reducedMotion || externallyPaused) return;
    const { x, y } = getLocalPoint(event);
    spawnWave(x, y);
  };

  const onVisibility = () => {
    pageVisible = document.visibilityState !== 'hidden';
    syncLoop();
  };

  const onHeroMotionPause = (event) => {
    externallyPaused = Boolean(event?.detail?.paused);
    syncLoop();
  };

  readThemeColors();
  resize();
  drawFrame(elapsedMs);

  const resizeObs =
    typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          resize();
          drawFrame(elapsedMs);
        })
      : null;
  if (resizeObs) resizeObs.observe(canvas);

  const io =
    typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          (entries) => {
            inView = entries[0] ? entries[0].isIntersecting : true;
            syncLoop();
          },
          { threshold: 0.01 }
        )
      : null;
  if (io) io.observe(targetHost);

  const themeObs = new MutationObserver(() => {
    readThemeColors();
    drawFrame(elapsedMs);
  });
  themeObs.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });

  if (interactive) {
    targetHost.addEventListener('pointermove', onPointerMove, { passive: true });
    targetHost.addEventListener('pointerdown', onPointerDown, { passive: true });
  }
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('er:hero-motion-pause', onHeroMotionPause);

  syncLoop();

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    if (resizeObs) resizeObs.disconnect();
    if (io) io.disconnect();
    themeObs.disconnect();
    if (interactive) {
      targetHost.removeEventListener('pointermove', onPointerMove);
      targetHost.removeEventListener('pointerdown', onPointerDown);
    }
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('er:hero-motion-pause', onHeroMotionPause);
    renderer.dispose();
  };
}

export default function GlyphBackground({
  hostEl = null,
  fontSize = 10,
  interactive = true
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    return mountGlyphCanvas(canvasRef.current, { hostEl, fontSize, interactive });
  }, [hostEl, fontSize, interactive]);

  return (
    <canvas
      ref={canvasRef}
      id="hero-glyph-canvas"
      aria-hidden="true"
      className="hero-glyph-canvas"
    />
  );
}
