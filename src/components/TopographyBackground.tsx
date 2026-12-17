import { useEffect, useRef } from 'react';
import { prefersLightMotion } from '../lib/morph';
import { topoFrameDelay, topoIsSettled } from '../lib/topoSchedule';

export function TopographyBackground() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const reducedQuery = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    const isReduced = () => Boolean(reducedQuery?.matches);

    let lineRGB: [number, number, number] = [100 / 255, 116 / 255, 139 / 255];

    const readLineColor = () => {
      try {
        const probe = document.createElement('canvas');
        probe.width = 1;
        probe.height = 1;
        const pctx = probe.getContext?.('2d');
        if (!pctx) return;
        pctx.fillStyle = getComputedStyle(wrap).color || '#64748B';
        pctx.fillRect(0, 0, 1, 1);
        const data = pctx.getImageData(0, 0, 1, 1).data;
        lineRGB = [data[0] / 255, data[1] / 255, data[2] / 255];
      } catch {
        /* jsdom / non-canvas environments */
      }
    };

    const ripples: { x: number; y: number; start: number }[] = [];
    const light = prefersLightMotion();
    // Set once the draw loop exists: brings an idle (slowed) loop back to full speed at once.
    let wake: () => void = () => {};
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, lift: 0, targetLift: 0 };

    const win = window as Window & {
      __syncTopoTheme?: () => void;
      __triggerTopoRipple?: (rx: number, ry: number) => void;
      __pauseTopo?: (ms: number) => void;
    };
    win.__syncTopoTheme = readLineColor;
    win.__triggerTopoRipple = (rx, ry) => {
      if (isReduced()) return;
      ripples.push({ x: rx, y: ry, start: performance.now() });
      if (ripples.length > 4) ripples.shift();
      wake();
    };
    readLineColor();

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      pointer.targetLift = 1;
      wake();
    };
    const onPointerLeave = () => {
      pointer.targetLift = 0;
      wake();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (isReduced()) return;
      ripples.push({ x: e.clientX, y: e.clientY, start: performance.now() });
      if (ripples.length > 4) ripples.shift();
      wake();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    let width = wrap.clientWidth || window.innerWidth || 1024;
    let height = wrap.clientHeight || window.innerHeight || 768;
    // Weak or data-saving devices draw fewer pixels: the canvas is stretched by CSS, so layout is unchanged.
    const pixelRatio = () => (light ? 0.75 : Math.min(window.devicePixelRatio || 1, 1.25));
    let dpr = pixelRatio();

    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext?.('webgl', { alpha: true, antialias: false, premultipliedAlpha: true }) ?? null;
    } catch {
      gl = null;
    }
    const ext = gl?.getExtension?.('OES_standard_derivatives') ?? null;

    const resize = () => {
      dpr = pixelRatio();
      width = wrap.clientWidth || window.innerWidth || 1024;
      height = wrap.clientHeight || window.innerHeight || 768;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      if (gl) gl.viewport(0, 0, canvas.width, canvas.height);
      readLineColor();
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let active = true;
    let rafId = 0;
    let pausedUntil = 0;
    let pauseTimerId: ReturnType<typeof setTimeout> | null = null;
    // While nothing but the slow drift moves, the loop waits on this timer between draws.
    let idleTimerId: ReturnType<typeof setTimeout> | null = null;
    const clearIdle = () => {
      if (idleTimerId !== null) {
        clearTimeout(idleTimerId);
        idleTimerId = null;
      }
    };
    const stopLoop = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      clearIdle();
    };
    let resumeLoop: (() => void) | null = null;
    const startTime = performance.now();

    const isPaused = (now = performance.now()) => document.hidden || now < pausedUntil;

    win.__pauseTopo = (ms: number) => {
      if (!active || ms <= 0) return;
      const now = performance.now();
      pausedUntil = Math.max(pausedUntil, now + ms);
      stopLoop();
      if (pauseTimerId !== null) clearTimeout(pauseTimerId);
      pauseTimerId = setTimeout(() => {
        pauseTimerId = null;
        if (active && !isReduced() && !isPaused()) {
          resumeLoop?.();
        }
      }, Math.max(0, pausedUntil - now));
    };

    const onVisibility = () => {
      if (!active) return;
      if (document.hidden) {
        stopLoop();
      } else if (!isReduced() && !isPaused()) {
        resumeLoop?.();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    // The line colour follows the theme. Read it when the theme class changes and once the
    // wrapper's colour transition ends, instead of reading pixels back every half second.
    const onThemeChange = () => {
      readLineColor();
      wake();
    };
    const themeObserver =
      typeof MutationObserver === 'function' ? new MutationObserver(onThemeChange) : null;
    themeObserver?.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    wrap.addEventListener('transitionend', onThemeChange);

    const cleanupCommon = () => {
      active = false;
      stopLoop();
      themeObserver?.disconnect();
      wrap.removeEventListener('transitionend', onThemeChange);
      if (pauseTimerId !== null) {
        clearTimeout(pauseTimerId);
        pauseTimerId = null;
      }
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', resize);
      delete win.__pauseTopo;
      delete win.__syncTopoTheme;
      delete win.__triggerTopoRipple;
    };

    if (gl && ext) {
      const vsSource = `
        attribute vec2 a_pos;
        void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
      `;
      const fsSource = `
        #extension GL_OES_standard_derivatives : enable
        precision highp float;
        uniform vec2 u_res;
        uniform float u_dpr;
        uniform float u_time;
        uniform float u_bloom;
        uniform vec3 u_color;
        uniform vec3 u_pointer;
        uniform vec4 u_ripples[4];

        float hash(vec3 p) {
          p = fract(p * 0.3183099 + 0.1);
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }

        float noise3(vec3 x) {
          vec3 i = floor(x);
          vec3 f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
            mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
            f.z
          ) * 2.0 - 1.0;
        }

        void main() {
          vec2 px = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y) / u_dpr;
          vec2 n = px / 280.0;
          float z = u_time * 0.00005;
          float v = (noise3(vec3(n, z)) * 1.1 + noise3(vec3(n * 2.1, z * 1.7)) * 0.45) * u_bloom;

          if (u_pointer.z > 0.001) {
            float dist = length(px - u_pointer.xy);
            v += u_pointer.z * 0.55 * exp(-dist / 90.0);
          }

          float maxDiag = length(u_res / u_dpr) * 0.8;
          for (int i = 0; i < 4; i++) {
            float p = u_ripples[i].z;
            if (p > 0.0 && p < 1.0) {
              float d = length(px - u_ripples[i].xy) - p * maxDiag;
              v += 0.9 * (1.0 - p) * cos((d / 60.0) * 1.8) * exp(-(d * d) / (2.0 * 60.0 * 60.0));
            }
          }

          float stepSize = 1.9 / 16.0;
          float level = (v + 0.95) / stepSize;
          float nearest = floor(level + 0.5);
          float slope = length(vec2(dFdx(level), dFdy(level)));
          float pixels = abs(level - nearest) / max(slope, 1e-6);
          bool major = mod(nearest, 5.0) == 0.0;
          float w = (major ? 1.5 : 1.0) * u_dpr;
          float alpha = slope > 1e-6 ? clamp(w * 0.5 + 0.5 - pixels, 0.0, 1.0) * (major ? 0.85 : 0.4) : 0.0;
          gl_FragColor = vec4(u_color * alpha, alpha);
        }
      `;

      const compile = (type: number, src: string) => {
        const shader = gl!.createShader(type)!;
        gl!.shaderSource(shader, src);
        gl!.compileShader(shader);
        return shader;
      };
      const prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSource));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSource));
      gl.linkProgram(prog);
      gl.useProgram(prog);

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'a_pos');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      const uRes = gl.getUniformLocation(prog, 'u_res');
      const uDpr = gl.getUniformLocation(prog, 'u_dpr');
      const uTime = gl.getUniformLocation(prog, 'u_time');
      const uBloom = gl.getUniformLocation(prog, 'u_bloom');
      const uColor = gl.getUniformLocation(prog, 'u_color');
      const uPointer = gl.getUniformLocation(prog, 'u_pointer');
      const uRipples = gl.getUniformLocation(prog, 'u_ripples');

      const ripData = new Float32Array(16);
      const renderGL = (now: number) => {
        rafId = 0;
        if (!gl || !active) return;
        if (pausedUntil > 0 && isPaused(now)) return;

        if (pointer.x < -5000 && pointer.tx > -5000) {
          pointer.x = pointer.tx;
          pointer.y = pointer.ty;
        }
        pointer.x += (pointer.tx - pointer.x) * 0.14;
        pointer.y += (pointer.ty - pointer.y) * 0.14;
        pointer.lift += (pointer.targetLift - pointer.lift) * 0.1;

        const elapsed = now - startTime;
        const bloomT = Math.min(1, elapsed / 1800);
        const bloom = 1 - Math.pow(1 - bloomT, 3);

        ripData.fill(0);
        let ripplesActive = false;
        for (let i = 0; i < 4; i++) {
          const r = ripples[i];
          if (r) {
            const p = (now - r.start) / 2600;
            if (p < 1) {
              ripplesActive = true;
              ripData[i * 4] = r.x;
              ripData[i * 4 + 1] = r.y;
              ripData[i * 4 + 2] = p;
            }
          }
        }

        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uDpr, dpr);
        gl.uniform1f(uTime, isReduced() ? 0 : elapsed);
        gl.uniform1f(uBloom, bloom);
        gl.uniform3f(uColor, lineRGB[0], lineRGB[1], lineRGB[2]);
        gl.uniform3f(uPointer, pointer.x, pointer.y, pointer.lift);
        gl.uniform4fv(uRipples, ripData);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        if (active && !isReduced() && !isPaused()) {
          const settled = topoIsSettled({
            x: pointer.x,
            y: pointer.y,
            tx: pointer.tx,
            ty: pointer.ty,
            lift: pointer.lift,
            targetLift: pointer.targetLift,
            ripplesActive,
            bloom,
          });
          const delay = topoFrameDelay(settled, light);
          if (delay === 0) {
            rafId = requestAnimationFrame(renderGL);
          } else {
            idleTimerId = setTimeout(() => {
              idleTimerId = null;
              rafId = requestAnimationFrame(renderGL);
            }, delay);
          }
        }
      };

      resumeLoop = () => {
        stopLoop();
        rafId = requestAnimationFrame(renderGL);
      };
      wake = () => {
        if (idleTimerId !== null && active && !isReduced() && !isPaused()) resumeLoop?.();
      };
      renderGL(performance.now());
      return cleanupCommon;
    }

    // 2D Canvas Marching-Squares Fallback
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext?.('2d') ?? null;
    } catch {
      ctx = null;
    }

    if (ctx) {
      const hash2 = (x: number, y: number) => {
        const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
        return s - Math.floor(s);
      };
      const noise2 = (x: number, y: number) => {
        const ix = Math.floor(x);
        const iy = Math.floor(y);
        const fx = x - ix;
        const fy = y - iy;
        const ux = fx * fx * (3 - 2 * fx);
        const uy = fy * fy * (3 - 2 * fy);
        return (
          (hash2(ix, iy) * (1 - ux) + hash2(ix + 1, iy) * ux) * (1 - uy) +
          (hash2(ix, iy + 1) * (1 - ux) + hash2(ix + 1, iy + 1) * ux) * uy
        );
      };
      const draw2D = (now: number) => {
        if (!ctx || !active) return;
        if (pausedUntil > 0 && isPaused(now)) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.save();
        ctx.scale(dpr, dpr);
        const t = isReduced() ? 0 : (now - startTime) * 0.00015;
        const step = 18;
        const cols = Math.ceil(width / step) + 1;
        const rows = Math.ceil(height / step) + 1;
        const grid = new Float32Array(cols * rows);
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const nx = (c * step) / 260 + t;
            const ny = (r * step) / 260 + t * 0.6;
            grid[r * cols + c] = noise2(nx, ny) * 0.7 + noise2(nx * 2.1, ny * 2.1) * 0.3;
          }
        }
        ctx.strokeStyle = `rgb(${Math.round(lineRGB[0] * 255)}, ${Math.round(lineRGB[1] * 255)}, ${Math.round(lineRGB[2] * 255)})`;
        for (let lv = 1; lv < 10; lv++) {
          const iso = lv / 10;
          ctx.lineWidth = lv % 5 === 0 ? 1.4 : 0.85;
          ctx.globalAlpha = lv % 5 === 0 ? 0.75 : 0.38;
          ctx.beginPath();
          for (let r = 0; r < rows - 1; r++) {
            for (let c = 0; c < cols - 1; c++) {
              const a = grid[r * cols + c];
              const b = grid[r * cols + c + 1];
              const d = grid[(r + 1) * cols + c];
              const e = grid[(r + 1) * cols + c + 1];
              const pts: [number, number][] = [];
              if ((a < iso) !== (b < iso)) pts.push([c * step + ((iso - a) / (b - a)) * step, r * step]);
              if ((b < iso) !== (e < iso)) pts.push([(c + 1) * step, r * step + ((iso - b) / (e - b)) * step]);
              if ((d < iso) !== (e < iso)) pts.push([c * step + ((iso - d) / (e - d)) * step, (r + 1) * step]);
              if ((a < iso) !== (d < iso)) pts.push([c * step, r * step + ((iso - a) / (d - a)) * step]);
              if (pts.length >= 2) {
                ctx.moveTo(pts[0][0], pts[0][1]);
                ctx.lineTo(pts[1][0], pts[1][1]);
              }
            }
          }
          ctx.stroke();
        }
        ctx.restore();
        if (active && !isReduced() && !isPaused()) {
          // The fallback has no pointer glow or ripples, only the slow drift.
          idleTimerId = setTimeout(() => {
            idleTimerId = null;
            rafId = requestAnimationFrame(draw2D);
          }, topoFrameDelay(true, light));
        }
      };
      resumeLoop = () => {
        stopLoop();
        rafId = requestAnimationFrame(draw2D);
      };
      draw2D(performance.now());
    }

    return cleanupCommon;
  }, []);

  return (
    <div id="topo-wrap" ref={wrapRef} className="topo-wrap" aria-hidden="true">
      <canvas id="topo-canvas" ref={canvasRef} />
    </div>
  );
}
