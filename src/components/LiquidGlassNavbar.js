/**
 * Nimbus UI Liquid Glass Navbar ("Waterline") adapted cleanly for vald.dev taskbar.
 * Zero dependencies: WebGL1 metaball water droplet + satellite droplet split on long jumps +
 * cursor meniscus + tap ripples + SVG refraction filter + CSS fallback + Light/Dark sync.
 */

const PAD = 14;

const VERT_SRC = `
attribute vec2 a;
void main() {
  gl_Position = vec4(a, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;
uniform vec2 uRes;
uniform float uDpr;
uniform float uTime;
uniform vec4 uPill;
uniform vec4 uBlob[6];
uniform float uSy[6];
uniform vec4 uRip[6];
uniform vec3 uMouse;
uniform float uDark;
uniform float uAmb;

float sdRB(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float sdCap(vec2 p, vec4 B, float sy) {
  p -= B.xy;
  p.y /= sy;
  p.x = max(abs(p.x) - B.z, 0.0);
  return (length(p) - B.w) * min(1.0, sy);
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float dropD(vec2 p) {
  float d = 1e4;
  for (int i = 0; i < 6; i++) {
    if (uBlob[i].w > 0.5) {
      d = smin(d, sdCap(p, uBlob[i], uSy[i]), 13.0);
    }
  }
  return d;
}

float pillD(vec2 p) {
  vec2 h = uPill.zw * 0.5;
  return sdRB(p - uPill.xy - h, h, h.y);
}

float lens(float d, float w) {
  float t = clamp(-d / w, 0.0, 1.0);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}

float waves(vec2 p) {
  float w = 0.0;
  for (int i = 0; i < 6; i++) {
    vec4 R = uRip[i];
    if (R.w > 0.0) {
      float x = length(p - R.xy) - R.z * 240.0;
      w += R.w * exp(-R.z * 1.7) * sin(x * 0.3) * exp(-x * x / 700.0);
    }
  }
  vec2 m = p - uMouse.xy;
  w += uMouse.z * 3.6 * exp(-dot(m, m) / 1000.0);
  w += uAmb * (sin(p.x * 0.05 + uTime * 1.2) * 0.45 + sin(p.x * 0.13 - uTime * 0.85 + p.y * 0.2) * 0.25);
  return w;
}

float H(vec2 p) {
  float dp = pillD(p);
  return lens(dp, uPill.w * 0.36) * 2.4 + lens(dropD(p), 11.0) * 7.5 + waves(p) * smoothstep(0.0, 7.0, -dp);
}

float caus(vec2 p, float t) {
  vec2 q = p;
  float c = 0.0;
  for (int i = 0; i < 3; i++) {
    q += vec2(sin(q.y * 1.1 + t), cos(q.x * 1.3 - t * 0.7)) * 0.6;
    c += 1.0 / (1.0 + 16.0 * abs(sin(q.x) * sin(q.y)));
  }
  return c / 3.0;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y * uDpr - gl_FragCoord.y) / uDpr;
  float dp = pillD(p);
  float dd = dropD(p);
  float h0 = H(p);
  vec3 n = normalize(vec3(h0 - H(p + vec2(1.0, 0.0)), h0 - H(p + vec2(0.0, 1.0)), 1.0));
  vec3 V = vec3(0.0, 0.0, 1.0);
  float spec = pow(max(dot(reflect(-normalize(vec3(-0.45, -0.8, 0.85)), n), V), 0.0), 70.0);
  float spec2 = pow(max(dot(reflect(-normalize(vec3(0.6, 0.75, 0.7)), n), V), 0.0), 22.0) * 0.3;
  float fres = clamp((1.0 - n.z) * 4.0, 0.0, 1.0);
  vec3 irid = 0.5 + 0.5 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + fres * 0.85 + p.x * 0.0028 + uTime * 0.035));

  float pm = smoothstep(1.0, -1.0, dp);
  float dm = smoothstep(1.0, -1.0, dd) * smoothstep(1.0, -2.0, dp);
  float sh = smoothstep(9.0, -9.0, dropD(p - vec2(0.0, 5.0))) * (1.0 - dm) * pm * (0.11 + 0.07 * uDark);

  vec3 c = vec3(0.0, 0.14, 0.36) * sh;
  float a = sh;
  float pa = clamp(pm * (fres * 0.5 + spec * 0.9 + spec2), 0.0, 1.0);
  c = mix(vec3(1.0), irid, 0.5 * fres) * pa + c * (1.0 - pa);
  a = pa + a * (1.0 - pa);

  float th = lens(dd, 11.0);
  float cs = caus((p + n.xy * th * 18.0) * 0.085, uTime * 0.9);
  vec3 tint = mix(vec3(0.80, 0.95, 1.0), vec3(0.55, 0.82, 1.0), uDark);
  float rim = dm * (1.0 - smoothstep(0.0, 8.0, -dd));
  float cres = dm * smoothstep(0.12, 0.55, dot(n.xy, normalize(vec2(0.55, 0.85)))) * smoothstep(0.0, 3.0, -dd);
  float bodyVal = 0.5 + 0.5 * clamp(-n.y * 3.0, -1.0, 1.0);

  float da = dm * (0.26 + 0.14 * bodyVal) * (1.0 - 0.35 * uDark);
  vec3 dc = mix(tint, vec3(1.0), bodyVal * 0.6);

  float la = rim * 0.22;
  vec3 lc = mix(vec3(0.0, 0.42, 0.78), vec3(0.1, 0.55, 0.95), uDark);
  dc = lc * la + dc * da * (1.0 - la);
  da = la + da * (1.0 - la);

  la = clamp(cres * 0.7 + smoothstep(0.6, 1.0, cs) * 0.28 * th * dm, 0.0, 1.0);
  dc = vec3(1.0) * la + dc * (1.0 - la);
  da = la + da * (1.0 - la);

  la = clamp(dm * (spec * 1.2 + spec2 * 0.5), 0.0, 1.0);
  dc = vec3(1.0) * la + dc * (1.0 - la);
  da = la + da * (1.0 - la);

  la = dm * smoothstep(-2.0, 0.0, dd) * 0.4;
  dc = mix(vec3(1.0), irid, 0.35) * la + dc * (1.0 - la);
  da = la + da * (1.0 - la);

  c = dc + c * (1.0 - da);
  a = da + a * (1.0 - da);
  gl_FragColor = vec4(c, a);
}
`;

function supportsRefraction() {
  if (typeof window === 'undefined' || typeof CSS === 'undefined') return false;
  const ua = navigator.userAgent;
  return (
    /Chrome\/|Chromium\/|Edg\//.test(ua) &&
    !/Firefox\//.test(ua) &&
    Boolean(CSS.supports && CSS.supports('backdrop-filter', 'url(#a)'))
  );
}

function initLiquidGL(canvas) {
  let gl = null;
  try {
    gl = canvas.getContext('webgl', {
      premultipliedAlpha: true,
      alpha: true,
      antialias: false
    });
  } catch {
    gl = null;
  }
  if (!gl) return null;

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  };

  const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }

  const prog = gl.createProgram();
  if (!prog) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW
  );

  const loc = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const u = {};
  for (const name of [
    'uRes',
    'uDpr',
    'uTime',
    'uPill',
    'uBlob',
    'uSy',
    'uRip',
    'uMouse',
    'uDark',
    'uAmb'
  ]) {
    u[name] = gl.getUniformLocation(prog, name);
  }

  return {
    gl,
    u,
    dispose() {
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    }
  };
}

function ensureRefractFilterSvg() {
  if (document.getElementById('nimbus-refract')) return;
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.position = 'absolute';
  svg.style.pointerEvents = 'none';
  svg.innerHTML =
    '<filter id="nimbus-refract" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.006 0.02" numOctaves="2" seed="7" result="noise" />' +
    '<feGaussianBlur in="noise" stdDeviation="2" result="soft" />' +
    '<feDisplacementMap in="SourceGraphic" in2="soft" scale="52" xChannelSelector="R" yChannelSelector="G" />' +
    '</filter>';
  document.body.appendChild(svg);
}

export function mountLiquidGlassBar(barEl) {
  if (!barEl || barEl.dataset.nimbusMounted === '1') return () => {};
  barEl.dataset.nimbusMounted = '1';

  const links = Array.from(barEl.querySelectorAll('.nav__links .nav__link'));
  if (!links.length) return () => {};

  ensureRefractFilterSvg();

  // Inject glass backdrop, WebGL water canvas, and CSS fallback droplet cleanly behind items
  let glassEl = barEl.querySelector('.nimbus-glass');
  if (!glassEl) {
    glassEl = document.createElement('span');
    glassEl.className = 'nimbus-glass';
    glassEl.setAttribute('aria-hidden', 'true');
    barEl.prepend(glassEl);
  }

  let canvasEl = barEl.querySelector('canvas.nimbus-water');
  if (!canvasEl) {
    canvasEl = document.createElement('canvas');
    canvasEl.className = 'nimbus-water';
    canvasEl.setAttribute('aria-hidden', 'true');
    glassEl.after(canvasEl);
  }

  let dropEl = barEl.querySelector('.nimbus-drop');
  if (!dropEl) {
    dropEl = document.createElement('span');
    dropEl.className = 'nimbus-drop';
    dropEl.setAttribute('aria-hidden', 'true');
    canvasEl.after(dropEl);
  }

  barEl.dataset.refract = supportsRefraction() ? 'on' : 'off';

  const linksWrap = barEl.querySelector('.nav__links');

  const s = {
    a: { x: 0, v: 0 },
    b: { x: 0, v: 0 },
    sy: { s: 1, v: 0 },
    lead: 0,
    lagFrom: 0,
    sats: [],
    rips: [],
    t: { x: 0, cy: 0, q: 0, r: 14.5 },
    bounds: { lo: PAD + 8, hi: PAD + 600 },
    q: 0,
    mouse: { x: 0, y: 0, s: 0, on: false },
    moving: false,
    split: false,
    ready: false,
    w: 0,
    h: 0,
    visible: true,
    reduce: Boolean(
      window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ),
    dark: document.documentElement.getAttribute('data-theme') === 'dark' ? 1 : 0,
    raf: 0,
    last: 0,
    time: 0,
    activeIdx: 0,
    glc: initLiquidGL(canvasEl)
  };

  barEl.dataset.gl = s.glc ? 'on' : 'off';
  barEl.dataset.tone = s.dark ? 'dark' : 'light';

  const setActiveVisual = (idx) => {
    s.activeIdx = idx;
    links.forEach((lnk, i) => {
      if (i === idx) {
        lnk.setAttribute('aria-current', 'page');
      } else {
        lnk.removeAttribute('aria-current');
      }
    });
  };
  setActiveVisual(0);

  const draw = () => {
    const T = s.t;
    const sep = Math.abs(s.a.x - s.b.x);
    const thin = Math.min(sep / (2 * (s.q + T.r) || 1), 1);
    const r = T.r * (1 - 0.3 * thin);

    if (s.glc) {
      const { gl: g, u } = s.glc;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      g.viewport(0, 0, g.drawingBufferWidth, g.drawingBufferHeight);
      g.uniform2f(u.uRes, s.w + PAD * 2, s.h + PAD * 2);
      g.uniform1f(u.uDpr, dpr);
      g.uniform1f(u.uTime, s.time);
      g.uniform4f(u.uPill, PAD, PAD, s.w, s.h);

      const blobs = new Float32Array(24);
      const sy = new Float32Array(6).fill(1);
      const head = s.lead === 0 ? s.a : s.b;
      const tail = s.lead === 0 ? s.b : s.a;
      if (s.ready && T.r > 1) {
        blobs.set(
          [
            head.x,
            T.cy,
            s.q * (1 - 0.25 * thin),
            T.r * (1 - 0.12 * thin),
            tail.x,
            T.cy,
            s.q * (1 - 0.8 * thin),
            T.r * (1 - 0.5 * thin)
          ],
          0
        );
        sy[0] = sy[1] = s.sy.s;
        s.sats
          .slice(0, 4)
          .forEach((d, i) => blobs.set([d.x, d.y, 0, d.r], 8 + i * 4));
      }
      g.uniform4fv(u.uBlob, blobs);
      g.uniform1fv(u.uSy, sy);

      const rips = new Float32Array(24);
      s.rips
        .slice(-6)
        .forEach((p, i) => rips.set([p.x, p.y, p.age, p.amp], i * 4));
      g.uniform4fv(u.uRip, rips);
      g.uniform3f(u.uMouse, s.mouse.x, s.mouse.y, s.mouse.s);
      g.uniform1f(u.uDark, s.dark);
      g.uniform1f(u.uAmb, s.reduce ? 0 : 1);

      g.clearColor(0, 0, 0, 0);
      g.clear(g.COLOR_BUFFER_BIT);
      g.drawArrays(g.TRIANGLES, 0, 3);
    } else if (dropEl && s.ready) {
      const left = Math.min(s.a.x, s.b.x) - s.q - r - PAD;
      const width = sep + 2 * (s.q + r);
      dropEl.style.width = `${width}px`;
      dropEl.style.transform = `translateX(${left}px) scaleY(${s.sy.s})`;
    }
  };

  const step = (dt, now) => {
    const T = s.t;
    s.time += dt;
    s.q += (T.q - s.q) * Math.min(1, dt * 12);
    const bodies = [s.a, s.b];
    let still = true;

    if (s.reduce) {
      s.a.x = s.b.x = T.x;
      s.a.v = s.b.v = 0;
      s.sy.s = 1;
      s.sats = [];
    } else if (s.ready) {
      bodies.forEach((B, i) => {
        const lead = i === s.lead;
        const k = lead ? 210 : 72;
        const c = lead ? 25 : 13;
        const f = !lead && now < s.lagFrom ? 0.08 : 1;
        B.v += (k * (T.x - B.x) - c * B.v) * dt * f;
        B.x += B.v * dt;
        const lo = s.bounds.lo + s.q + T.r;
        const hi = s.bounds.hi - s.q - T.r;
        if (hi > lo && (B.x < lo || B.x > hi)) {
          s.sy.v -= Math.min(Math.abs(B.v), 900) * 0.0016;
          B.x = Math.max(lo, Math.min(hi, B.x));
          B.v *= -0.25;
        }
        if (Math.abs(T.x - B.x) > 0.3 || Math.abs(B.v) > 3) still = false;
      });

      const L = bodies[s.lead];
      const syT = 1 - 0.2 * Math.min(Math.abs(L.v) / 1500, 1);
      s.sy.v += (280 * (syT - s.sy.s) - 9 * s.sy.v) * dt;
      s.sy.s += s.sy.v * dt;
      if (Math.abs(s.sy.s - 1) > 0.002 || Math.abs(s.sy.v) > 0.02) still = false;

      const sep = Math.abs(s.a.x - s.b.x);
      const r = T.r * (1 - 0.3 * Math.min(sep / (2 * (T.q + T.r) || 1), 1));
      if (!s.split && s.moving && sep - 2 * T.q - 2 * r > -6) {
        s.split = true;
        const lo = bodies[1 - s.lead];
        const hi = bodies[s.lead];
        [0.3, 0.5, 0.72].forEach((t, j) => {
          s.sats.push({
            x: lo.x + (hi.x - lo.x) * t + (Math.random() - 0.5) * 6,
            y: T.cy + (Math.random() - 0.5) * 10,
            vx: (lo.v + hi.v) * 0.45,
            vy: (Math.random() - 0.5) * 60,
            r: 5 + Math.random() * 3 - j * 0.5,
            k: 70 + Math.random() * 90
          });
        });
      }

      s.sats = s.sats.filter((d) => {
        d.vx += (d.k * (T.x - d.x) - 9 * d.vx) * dt;
        d.vy += (90 * (T.cy - d.y) - 7 * d.vy) * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.x = Math.max(s.bounds.lo + d.r, Math.min(s.bounds.hi - d.r, d.x));
        d.y = Math.max(T.cy - T.r + d.r, Math.min(T.cy + T.r - d.r, d.y));
        if (Math.abs(T.x - d.x) < T.q + T.r * 0.5) d.r -= dt * 26;
        return d.r > 0.6;
      });
      if (s.sats.length) still = false;
    }

    if (s.moving && still) {
      s.moving = false;
      if (s.split || !s.reduce) {
        s.rips.push({
          x: T.x,
          y: T.cy,
          age: 0,
          amp: s.split ? 1.2 : 0.7
        });
      }
    }

    s.rips.forEach((p) => {
      p.age += dt;
    });
    s.rips = s.rips.filter((p) => p.age < 2.4);

    const target = s.mouse.on ? 1 : 0;
    s.mouse.s += (target - s.mouse.s) * Math.min(1, dt * 7);
  };

  const loop = () => {
    if (s.raf) return;
    s.last = performance.now();
    const tick = (now) => {
      const dt = Math.min((now - s.last) / 1000, 1 / 30);
      s.last = now;
      step(dt, now);
      draw();
      const busy =
        s.moving || s.rips.length || s.sats.length || s.mouse.s > 0.01;
      if (s.visible && (!s.reduce || busy)) {
        s.raf = window.requestAnimationFrame(tick);
      } else {
        s.raf = 0;
      }
    };
    s.raf = window.requestAnimationFrame(tick);
  };

  const measure = (snap = false) => {
    const barRect = barEl.getBoundingClientRect();
    if (barRect.width <= 0 || barRect.height <= 0) return;

    s.w = barRect.width;
    s.h = barRect.height;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = s.w + PAD * 2;
    const Hh = s.h + PAD * 2;
    if (
      canvasEl.width !== Math.round(W * dpr) ||
      canvasEl.height !== Math.round(Hh * dpr)
    ) {
      canvasEl.width = Math.round(W * dpr);
      canvasEl.height = Math.round(Hh * dpr);
      canvasEl.style.width = `${W}px`;
      canvasEl.style.height = `${Hh}px`;
    }

    const activeLink = links[s.activeIdx];
    const linkRect = activeLink ? activeLink.getBoundingClientRect() : null;
    if (!linkRect || linkRect.width <= 0 || linkRect.height <= 0) {
      // Mobile collapsed bar: still animate glass water surface without active pill droplet
      s.ready = false;
      loop();
      return;
    }

    const T = s.t;
    // Compensate for smin(d, d, 13) outward expansion (~3.25px on every side) so the rendered droplet hugs the exact link box symmetrically
    const sminExpand = 3.25;
    const hDrop = Math.min(38, Math.max(32, linkRect.height));
    T.r = Math.max(10, hDrop / 2 - sminExpand);
    T.q = Math.max(0, linkRect.width / 2 - (T.r + sminExpand));
    T.cy = PAD + (linkRect.top - barRect.top) + linkRect.height / 2;
    const nx = PAD + (linkRect.left - barRect.left) + linkRect.width / 2;

    if (linksWrap) {
      const wrapRect = linksWrap.getBoundingClientRect();
      s.bounds.lo = PAD + (wrapRect.left - barRect.left);
      s.bounds.hi = PAD + (wrapRect.right - barRect.left);
    } else {
      s.bounds.lo = PAD + 8;
      s.bounds.hi = PAD + s.w - 8;
    }

    if (!s.ready || snap) {
      s.a.x = s.b.x = nx;
      s.q = T.q;
      s.ready = true;
    } else if (Math.abs(nx - T.x) > 0.5) {
      s.lead = Math.abs(nx - s.a.x) <= Math.abs(nx - s.b.x) ? 0 : 1;
      s.lagFrom = performance.now() + 70;
      s.moving = true;
      s.split = false;
    }
    T.x = nx;
    loop();
  };

  const toLocal = (clientX, clientY) => {
    const r = barEl.getBoundingClientRect();
    return { x: clientX - r.left + PAD, y: clientY - r.top + PAD };
  };

  const addRipple = (x, y, amp) => {
    if (s.reduce) return;
    s.rips.push({ x, y, age: 0, amp });
    loop();
  };

  const selectIndex = (idx) => {
    if (idx < 0 || idx >= links.length) return;
    setActiveVisual(idx);
    measure(false);
  };

  // Click handlers on each of the 8 existing nav links
  const clickHandlers = links.map((lnk, i) => {
    const handler = () => selectIndex(i);
    lnk.addEventListener('click', handler);
    return [lnk, handler];
  });

  // Also allow clicking brand vald.dev to return liquid drop to Beranda (index 0)
  const logoLink = barEl.querySelector('.nav__logo');
  const onLogoClick = () => selectIndex(0);
  if (logoLink) logoLink.addEventListener('click', onLogoClick);

  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const p = toLocal(e.clientX, e.clientY);
    s.mouse.x = p.x;
    s.mouse.y = p.y;
    s.mouse.on = true;
    loop();
  };

  const onPointerLeave = () => {
    s.mouse.on = false;
    loop();
  };

  const onPointerDown = (e) => {
    const p = toLocal(e.clientX, e.clientY);
    addRipple(p.x, p.y, 0.85);
  };

  const onKeyDown = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    if (!links.includes(document.activeElement)) return;
    e.preventDefault();
    const next =
      (s.activeIdx + (e.key === 'ArrowRight' ? 1 : -1) + links.length) %
      links.length;
    selectIndex(next);
    links[next].focus();
  };

  const onContextLost = (e) => {
    e.preventDefault();
    s.glc = null;
    barEl.dataset.gl = 'off';
  };

  const onVisibility = () => {
    s.visible = document.visibilityState === 'visible';
    if (s.visible) loop();
  };

  // Sync light/dark water tone whenever user toggles theme
  const themeObs = new MutationObserver(() => {
    s.dark = document.documentElement.getAttribute('data-theme') === 'dark' ? 1 : 0;
    barEl.dataset.tone = s.dark ? 'dark' : 'light';
    loop();
  });
  themeObs.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });

  // Sync active drop smoothly on scroll between top sections (when user scrolls manually)
  let scrollLockUntil = 0;
  clickHandlers.forEach(([lnk]) => {
    lnk.addEventListener('click', () => {
      scrollLockUntil = performance.now() + 900;
    });
  });

  const sectionTargets = [
    { id: 'top', idx: 0 },
    { id: 'prinsip', idx: 1 },
    { id: 'arsitektur', idx: 2 },
    { id: 'proyek', idx: 3 },
    { id: 'experience', idx: 4 },
    { id: 'credentials', idx: 5 },
    { id: 'unggulan', idx: 6 },
    { id: 'booking', idx: 7 }
  ];

  const onScroll = () => {
    if (performance.now() < scrollLockUntil) return;
    const mid = window.scrollY + window.innerHeight * 0.35;
    let bestIdx = 0;
    for (let i = 0; i < sectionTargets.length; i++) {
      const el = document.getElementById(sectionTargets[i].id);
      if (!el) continue;
      if (el.offsetTop <= mid) {
        bestIdx = sectionTargets[i].idx;
      }
    }
    if (bestIdx !== s.activeIdx) {
      selectIndex(bestIdx);
    }
  };

  let lastW = -1;
  const ro =
    typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          const w = barEl.offsetWidth;
          if (w !== lastW) {
            lastW = w;
            measure(true);
          }
        })
      : null;
  if (ro) ro.observe(barEl);

  barEl.addEventListener('pointermove', onPointerMove, { passive: true });
  barEl.addEventListener('pointerleave', onPointerLeave);
  barEl.addEventListener('pointerdown', onPointerDown, { passive: true });
  barEl.addEventListener('keydown', onKeyDown);
  canvasEl.addEventListener('webglcontextlost', onContextLost);
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('scroll', onScroll, { passive: true });

  // Measure immediately & once fonts settle
  measure(true);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => measure(true));
  }

  return () => {
    window.cancelAnimationFrame(s.raf);
    themeObs.disconnect();
    if (ro) ro.disconnect();
    clickHandlers.forEach(([lnk, handler]) =>
      lnk.removeEventListener('click', handler)
    );
    if (logoLink) logoLink.removeEventListener('click', onLogoClick);
    barEl.removeEventListener('pointermove', onPointerMove);
    barEl.removeEventListener('pointerleave', onPointerLeave);
    barEl.removeEventListener('pointerdown', onPointerDown);
    barEl.removeEventListener('keydown', onKeyDown);
    canvasEl.removeEventListener('webglcontextlost', onContextLost);
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('scroll', onScroll);
    if (s.glc) s.glc.dispose();
    delete barEl.dataset.nimbusMounted;
  };
}
