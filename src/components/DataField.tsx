"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

import type { Locale } from "@/lib/i18n";

export function DataField({ locale = "en" }: { locale?: Locale }) {
  const es = locale === "es";
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const api = useRef<{ toggle: (on?: boolean) => void } | null>(null);
  const [structured, setStructured] = useState(false);

  useEffect(() => {
    const cv = canvas.current;
    const el = root.current;
    if (!cv || !el) return;
    const g = cv.getContext("2d");
    if (!g) {
      if (button.current) button.current.hidden = true;
      return;
    }

    const rnd = Math.random;
    const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const dl0 = Math.hypot(-0.78, 0.63), dirx = -0.78 / dl0, diry = 0.63 / dl0;

    let W = 0, H = 0, dpr = 1, N = 0, sc = 1;
    const lum = 1.4;
    let ink = "#62645e", acc = "#6552c8";
    let hex: {
      hx: Float32Array;
      hy: Float32Array;
      ux: Float32Array;
      uy: Float32Array;
      cells: { v: number[][]; ph: number }[];
      path: Path2D;
    };
    let x: Float32Array, y: Float32Array, z: Float32Array, a: Float32Array;
    let dl: Float32Array, du: Float32Array, tx: Float32Array, ty: Float32Array;
    let ph: Float32Array, vx: Float32Array, vy: Float32Array, sw: Float32Array;
    let nsr: Float32Array;
    let cls: Uint8Array;
    let goal = 0, clk = 0, T = 0, G = 0, calm = 0, restT = -1;
    let running = true, FX = 0, FY = 0;

    function theme() {
      const cs = getComputedStyle(el!);
      ink = cs.getPropertyValue("--muted").trim() || ink;
      acc = cs.getPropertyValue("--accent").trim() || acc;
    }

    function field(px: number, py: number, zz: number) {
      const ang =
        1.05 * Math.sin(px * 0.0042 + T * 0.11 + 1.7 * Math.sin(py * 0.0031 - T * 0.08)) +
        0.55 * Math.sin(py * 0.0058 - px * 0.0021 + T * 0.07);
      const c = Math.cos(ang), s = Math.sin(ang);
      const sp = (40 + 45 * zz) * (1 + 0.3 * Math.sin(px * 0.0029 + py * 0.0037 + T * 0.2)) * sc;
      FX = (dirx * c - diry * s) * sp;
      FY = (dirx * s + diry * c) * sp;
    }
    function respawn(i: number) {
      if (rnd() < W / (W + H)) { x[i] = rnd() * W + rnd() * H * 0.4; y[i] = -12; }
      else { x[i] = W + 12; y[i] = rnd() * H; }
    }

    function buildHex() {
      const s = cl(Math.min(W, H) / 6.4, 46, 104), A = s * 0.045, rs = Math.sqrt(3) * s;
      const warp = (px: number, py: number) => {
        const u = px / s, v = py / s;
        return [
          px + A * Math.sin(v * 0.85 + 1.3 + Math.sin(u * 0.6) * 1.5),
          py + A * Math.sin(u * 0.8 + 2.1 + Math.sin(v * 0.5) * 1.4),
        ];
      };
      const nz = (u: number, v: number) =>
        Math.sin(u * 0.45 + 1) * Math.cos(v * 0.52) +
        0.6 * Math.sin((u + v) * 0.36 + 2) +
        0.4 * Math.sin(u * 0.95 - v * 0.8);
      const verts = new Map<string, number[]>(), edges = new Map<string, { a: number[]; b: number[]; bow: number; len?: number }>();
      const cells: { v: number[][]; ph: number }[] = [];
      const vk = (px: number, py: number) => Math.round(px * 2) + "," + Math.round(py * 2);
      for (let r = -3; r <= Math.ceil(H / (1.5 * s)) + 3; r++) {
        const q0 = Math.ceil(-s / rs - r / 2), q1 = Math.floor((W + s) / rs - r / 2);
        for (let q = q0; q <= q1; q++) {
          const cx = rs * (q + r / 2), cy = 1.5 * s * r;
          if (cy < -s || cy > H + s || nz(cx / s, cy / s) < -1.7) continue;
          const ks: string[] = [];
          for (let k = 0; k < 6; k++) {
            const an = ((60 * k - 30) * Math.PI) / 180;
            const px = cx + s * Math.cos(an), py = cy + s * Math.sin(an), key = vk(px, py);
            if (!verts.has(key)) verts.set(key, warp(px, py));
            ks.push(key);
          }
          for (let k = 0; k < 6; k++) {
            const p = ks[k], o = ks[(k + 1) % 6], ek = p < o ? p + "|" + o : o + "|" + p;
            if (!edges.has(ek)) edges.set(ek, { a: verts.get(p)!, b: verts.get(o)!, bow: (rnd() - 0.5) * s * 0.05 });
          }
          const n = warp(cx, cy);
          if (n[0] > 4 && n[0] < W - 4 && n[1] > 4 && n[1] < H - 4)
            cells.push({ v: ks.map((k) => verts.get(k)!), ph: rnd() * 6.283 });
        }
      }
      const E: { a: number[]; b: number[]; bow: number; len: number }[] = [];
      let tot = 0;
      edges.forEach((e) => {
        const mx = (e.a[0] + e.b[0]) / 2, my = (e.a[1] + e.b[1]) / 2;
        if (mx < -8 || mx > W + 8 || my < -8 || my > H + 8) return;
        const len = Math.hypot(e.b[0] - e.a[0], e.b[1] - e.a[1]);
        tot += len;
        E.push({ ...e, len });
      });
      const pt = (e: (typeof E)[number], u: number) => {
        const dx = e.b[0] - e.a[0], dy = e.b[1] - e.a[1], l = e.len || 1;
        const bw = e.bow * Math.sin(Math.PI * u);
        return [e.a[0] + dx * u - (dy / l) * bw, e.a[1] + dy * u + (dx / l) * bw, dx / l, dy / l];
      };
      const pts: number[][] = [], sp = tot / N, path = new Path2D();
      E.forEach((e) => {
        const m = Math.max(1, Math.round(e.len / sp));
        for (let k = 0; k < m; k++) pts.push(pt(e, (k + 0.5 + (rnd() - 0.5) * 0.6) / m));
        const mx = (e.a[0] + e.b[0]) / 2, my = (e.a[1] + e.b[1]) / 2;
        const nx = -(e.b[1] - e.a[1]) / (e.len || 1), ny = (e.b[0] - e.a[0]) / (e.len || 1);
        path.moveTo(e.a[0], e.a[1]);
        path.quadraticCurveTo(mx + nx * e.bow * 2, my + ny * e.bow * 2, e.b[0], e.b[1]);
      });
      while (pts.length < N) pts.push(E.length ? pt(E[(rnd() * E.length) | 0], rnd()) : [rnd() * W, rnd() * H]);
      for (let i = pts.length - 1; i > 0; i--) {
        const j = (rnd() * (i + 1)) | 0;
        [pts[i], pts[j]] = [pts[j], pts[i]];
      }
      return {
        hx: new Float32Array(pts.slice(0, N).map((p) => p[0])),
        hy: new Float32Array(pts.slice(0, N).map((p) => p[1])),
        ux: new Float32Array(pts.slice(0, N).map((p) => p[2] ?? 0)),
        uy: new Float32Array(pts.slice(0, N).map((p) => p[3] ?? 0)),
        cells,
        path,
      };
    }

    function assign() {
      const pi = Array.from({ length: N }, (_, i) => i), ti = pi.slice();
      const { hx, hy } = hex;
      const ps = (i: number) => x[i] * dirx + y[i] * diry, pp = (i: number) => -x[i] * diry + y[i] * dirx;
      const ts = (j: number) => hx[j] * dirx + hy[j] * diry, tp = (j: number) => -hx[j] * diry + hy[j] * dirx;
      pi.sort((p, q) => ps(p) - ps(q));
      ti.sort((p, q) => ts(p) - ts(q));
      const w = Math.ceil(N / 9);
      for (let s0 = 0; s0 < N; s0 += w) {
        const P = pi.slice(s0, s0 + w), Q = ti.slice(s0, s0 + w);
        P.sort((p, q) => pp(p) - pp(q));
        Q.sort((p, q) => tp(p) - tp(q));
        P.forEach((p, k) => { tx[p] = hx[Q[k]]; ty[p] = hy[Q[k]]; });
      }
      const lo = ts(ti[0]), span = ts(ti[N - 1]) - lo || 1;
      for (let i = 0; i < N; i++) nsr[i] = (tx[i] * dirx + ty[i] * diry - lo) / span;
    }
    function delays(on: boolean) {
      for (let i = 0; i < N; i++) {
        dl[i] = on ? nsr[i] * 0.9 + rnd() * 0.35 : (1 - nsr[i]) * 0.7 + rnd() * 0.3;
        du[i] = (on ? 1.9 : 1.3) * (0.85 + rnd() * 0.3);
      }
      clk = 0;
    }

    function init() {
      const r = cv!.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width;
      H = r.height;
      cv!.width = Math.round(W * dpr);
      cv!.height = Math.round(H * dpr);
      sc = cl(Math.min(W, H) / 600, 0.7, 1.4);
      N = Math.round(cl((W * H) / 380, 450, 1700));
      [x, y, z, a, dl, du, tx, ty, ph, vx, vy, sw, nsr] = Array.from({ length: 13 }, () => new Float32Array(N));
      cls = new Uint8Array(N);
      for (let i = 0; i < N; i++) {
        x[i] = rnd() * W;
        y[i] = rnd() * H;
        z[i] = rnd();
        ph[i] = rnd() * 6.283;
        sw[i] = 0.7 + rnd() * 0.6;
        cls[i] = i % 9 === 0 ? 1 : 0;
        du[i] = 1.6;
      }
      hex = buildHex();
      assign();
      if (goal) for (let i = 0; i < N; i++) { a[i] = 1; x[i] = tx[i]; y[i] = ty[i]; }
      G = goal;
    }

    function step(dt: number) {
      T += dt;
      clk += dt;
      let sum = 0, mx = 0;
      for (let i = 0; i < N; i++) {
        if (clk >= dl[i] && a[i] !== goal) a[i] = cl(a[i] + (goal ? 1 : -1) * dt / du[i]);
        const ai = a[i], e = ai * ai * (3 - 2 * ai);
        let nx = x[i], ny = y[i];
        if (e < 1) { field(nx, ny, z[i]); nx += FX * dt * (1 - e); ny += FY * dt * (1 - e); }
        if (e > 0) {
          const o = (Math.sin(T * 0.6 + ph[i]) * 4 + Math.sin(T * 0.23 + ph[i] * 2.3) * 2) * (1 - 0.8 * calm);
          const wx = tx[i] + hex.ux[i] * o, wy = ty[i] + hex.uy[i] * o;
          const dx = wx - nx, dy = wy - ny;
          const f = 1 - Math.exp(-dt * 16 * e * e), s = dt * 3.4 * e * (1 - e) * sw[i];
          nx += dx * f - dy * s;
          ny += dy * f + dx * s;
        }
        if (e < 0.02 && (nx < -24 || ny > H + 24)) {
          x[i] = nx;
          y[i] = ny;
          respawn(i);
          vx[i] = vy[i] = 0;
        } else {
          vx[i] += ((nx - x[i]) / dt - vx[i]) * 0.3;
          vy[i] += ((ny - y[i]) / dt - vy[i]) * 0.3;
          x[i] = nx;
          y[i] = ny;
        }
        sum += e;
        if (ai > mx) mx = ai;
      }
      G = sum / N;
      if (goal === 1 && G > 0.995) {
        if (restT < 0) restT = T;
        calm = 1 - Math.exp(-(T - restT) * 0.4);
      } else {
        restT = -1;
        calm = 0;
      }
    }

    function draw() {
      g!.setTransform(dpr, 0, 0, dpr, 0, 0);
      g!.clearRect(0, 0, W, H);
      g!.lineCap = "round";
      const t = cl((G - 0.55) / 0.4), na = t * t * (3 - 2 * t);
      if (na > 0.01) {
        g!.fillStyle = acc;
        hex.cells.forEach((c) => {
          const pr = (Math.sin(T * 1.3 + c.ph) + 1) / 2;
          g!.globalAlpha = na * (0.03 + 0.11 * pr * (1 - 0.75 * calm));
          g!.beginPath();
          g!.moveTo(c.v[0][0], c.v[0][1]);
          for (let k = 1; k < 6; k++) g!.lineTo(c.v[k][0], c.v[k][1]);
          g!.closePath();
          g!.fill();
        });
        g!.globalAlpha = cl(na * 0.09 * lum);
        g!.strokeStyle = ink;
        g!.lineWidth = 0.8;
        g!.stroke(hex.path);
        const cu = na * calm;
        if (cu > 0.01) {
          const faces = [[2, 1, 0], [2, 3, 4], [4, 5, 0]];
          const al = [0.05, 0.09, 0.13];
          hex.cells.forEach((c) => {
            const cx = (c.v[0][0] + c.v[2][0] + c.v[4][0]) / 3;
            const cy = (c.v[0][1] + c.v[2][1] + c.v[4][1]) / 3;
            for (let f = 0; f < 3; f++) {
              g!.globalAlpha = cu * al[f];
              g!.beginPath();
              g!.moveTo(cx, cy);
              faces[f].forEach((k) => g!.lineTo(c.v[k][0], c.v[k][1]));
              g!.closePath();
              g!.fill();
            }
            g!.globalAlpha = cu * 0.14;
            g!.strokeStyle = ink;
            g!.lineWidth = 0.7;
            g!.beginPath();
            [2, 4, 0].forEach((k) => { g!.moveTo(cx, cy); g!.lineTo(c.v[k][0], c.v[k][1]); });
            g!.stroke();
          });
        }
      }
      for (let c = 0; c < 2; c++) {
        g!.strokeStyle = c ? acc : ink;
        for (let i = 0; i < N; i++) {
          if (cls[i] !== c) continue;
          const ai = a[i], e = ai * ai * (3 - 2 * ai), zz = z[i];
          let sx = vx[i] * 0.05, sy = vy[i] * 0.05;
          const m = Math.hypot(sx, sy);
          if (m > 18) { sx *= 18 / m; sy *= 18 / m; }
          g!.globalAlpha = cl(((1 - e) * (0.3 + 0.55 * zz) + e * (0.6 + 0.4 * zz)) * (c ? 1 : 0.9)) * lum;
          g!.lineWidth = 1.4 + 1.6 * zz;
          g!.beginPath();
          g!.moveTo(x[i] - sx, y[i] - sy);
          g!.lineTo(x[i] + 0.01, y[i]);
          g!.stroke();
        }
      }
      g!.globalAlpha = 1;
    }

    function toggle(on?: boolean) {
      const next = on === undefined ? !goal : !!on;
      if ((next ? 1 : 0) === goal) return;
      goal = next ? 1 : 0;
      restT = -1;
      calm = 0;
      setStructured(!!goal);
      if (media.matches) {
        if (goal) {
          assign();
          for (let i = 0; i < N; i++) { a[i] = 1; x[i] = tx[i]; y[i] = ty[i]; }
        } else {
          for (let i = 0; i < N; i++) { a[i] = 0; x[i] = rnd() * W; y[i] = rnd() * H; }
        }
        G = goal;
        draw();
        return;
      }
      if (goal) assign();
      delays(!!goal);
    }

    let last = 0;
    const tick = (time: number) => {
      const dt = Math.min(0.05, last ? time - last : 0);
      last = time;
      if (running && dt > 0 && !media.matches) {
        step(dt);
        draw();
      }
    };

    theme();
    init();
    draw();
    api.current = { toggle };
    const resize = new ResizeObserver(() => { init(); draw(); });
    resize.observe(cv);
    const intersect = new IntersectionObserver((es) => { running = es[0].isIntersecting; });
    intersect.observe(cv);
    const change = () => { theme(); if (media.matches) draw(); };
    media.addEventListener("change", change);
    const themeObs = new MutationObserver(change);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    gsap.ticker.add(tick);
    return () => {
      api.current = null;
      resize.disconnect();
      intersect.disconnect();
      themeObs.disconnect();
      media.removeEventListener("change", change);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <div className="data-field" ref={root}>
      <div className="field-top">
        <span>{es ? "De flujo a estructura" : "From stream to structure"}</span>
      </div>
      <canvas
        ref={canvas}
        className="flux-canvas"
        role="img"
        aria-label={
          es
            ? structured ? "Partículas sobre una retícula hexagonal." : "Partículas dispersas en una corriente."
            : structured ? "Particles arranged on a hexagonal lattice." : "Particles dispersed in a stream."
        }
      />
      <div className="field-bottom">
        <span className="field-caption">{es ? "El caos, hecho legible." : "Chaos, made legible."}</span>
        <button
          ref={button}
          onClick={() => api.current?.toggle()}
          className="field-toggle"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="m2 5 3-3m-3 0h3v3m9 6-3 3m3 0h-3v-3M6 10l4-4"
              stroke="currentColor"
              strokeWidth="1.3"
            />
          </svg>
          {structured ? (es ? "Dispersar" : "Disperse") : es ? "Ordenar" : "Resolve"}
        </button>
      </div>
    </div>
  );
}
