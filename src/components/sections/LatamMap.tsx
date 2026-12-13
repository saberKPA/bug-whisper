"use client";

import { useEffect, useRef } from "react";
import { DOTS, GRID, HUB, NODES } from "./latam-map";

/*
  Latin America as a calm dot matrix.

  When it first comes into view a soft light front leaves Quito and lights
  the continent; links arc out to each city as the front reaches it. After
  that it settles: dot brightness drifts very slowly (a gentle echo of the
  hero's moving light), Quito breathes, a faint ripple passes every so often
  and packets travel slowly along the links.

  Land only, no ocean. It plays on its own (no scroll hijacking), only while
  on screen, and with reduced motion it shows the finished state.
*/

const SWEEP = 3.6; // seconds for the first front to cross the continent
const RIPPLE_EVERY = 10; // seconds between later ripples
const BREATHE = 4; // seconds per hub breath
const PACKET_SPEED = 0.1; // link lengths per second

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const hash = (a: number, b: number) => {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
// smooth value noise for the slow light drift
const vnoise = (x: number, y: number) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};

export function LatamMap({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Colours come from the site's LCH tokens (src/index.css), read live:
    // Quito is the only near-white (--ink); cities --ink-2; links --ink-3;
    // land sits between --line-2 and --ink-4; the background grid stays
    // below --line, barely above the page surface.
    const root = getComputedStyle(document.documentElement);
    const tok = (name: string) => root.getPropertyValue(`--${name}`).trim().split(/\s+/).map(Number) as [number, number, number];
    const T = { surface: tok("surface"), line: tok("line"), line2: tok("line-2"), ink4: tok("ink-4"), ink3: tok("ink-3"), ink2: tok("ink-2"), ink: tok("ink") };
    const lch = ([l, c, h]: [number, number, number], a = 1) => `lch(${l} ${c} ${h} / ${a})`;
    // a lightness between two tokens, keeping the warm hue
    const mixL = (from: [number, number, number], to: [number, number, number], k: number): [number, number, number] =>
      [from[0] + (to[0] - from[0]) * k, from[1], from[2]];

    const dist = (c: number, r: number) => Math.hypot(c - HUB[0], r - HUB[1]);
    const maxD = Math.max(...DOTS.map(([c, r]) => dist(c, r)));
    const dots = DOTS.map(([c, r]) => ({ c, r, d: dist(c, r) / maxD }));
    // every other cell is "sea": the hero's grid behind the map, kept to a whisper
    const landSet = new Set(DOTS.map(([c, r]) => r * GRID.cols + c));
    const sea: { c: number; r: number; edge: number }[] = [];
    for (let r = 0; r < GRID.rows; r++)
      for (let c = 0; c < GRID.cols; c++) {
        if (landSet.has(r * GRID.cols + c)) continue;
        // fade out toward the canvas edges (an oval vignette)
        const ex = (c / (GRID.cols - 1) - 0.5) * 2, ey = (r / (GRID.rows - 1) - 0.5) * 2;
        const edge = clamp(1 - Math.hypot(ex * 0.95, ey * 0.85));
        if (edge > 0) sea.push({ c, r, edge });
      }
    const nodes = NODES.map(([c, r], i) => ({ c, r, d: dist(c, r) / maxD, off: i / NODES.length }));

    let W = 0, H = 0, dpr = 1, cell = 0, ox = 0, oy = 0;
    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      cell = Math.min(W / GRID.cols, H / GRID.rows);
      ox = (W - cell * GRID.cols) / 2;
      oy = (H - cell * GRID.rows) / 2;
    };
    const px = (c: number) => ox + (c + 0.5) * cell;
    const py = (r: number) => oy + (r + 0.5) * cell;
    const ctrl = (x0: number, y0: number, x1: number, y1: number) => {
      const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1, bow = len * 0.16;
      return [(x0 + x1) / 2 - (dy / len) * bow, (y0 + y1) / 2 + (dx / len) * bow];
    };
    const bez = (a: number, b: number, c: number, u: number) => (1 - u) * (1 - u) * a + 2 * (1 - u) * u * b + u * u * c;
    const glow = (x: number, y: number, r: number, a: number) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, lch(T.ink3, a));
      g.addColorStop(1, lch(T.ink3, 0));
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    };

    // t: seconds since first seen (large = finished); clock: wall time for the drift
    const draw = (t: number, clock: number) => {
      const front = clamp(t / SWEEP);
      const ripple = t > SWEEP ? ((t - SWEEP) % RIPPLE_EVERY) / RIPPLE_EVERY : -1;
      const drift = clock * 0.05;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // muted background grid: same tiles, barely there, slow drift
      const s = cell * 0.56, rad = s * 0.22;
      for (const sq of sea) {
        const light = still ? 0.5 : vnoise(sq.c * 0.07 + drift, sq.r * 0.07 - drift * 0.6);
        const k = sq.edge * (0.15 + 0.85 * light * light);
        if (k < 0.08) continue;
        ctx.fillStyle = lch(mixL(T.surface, T.line, k * 0.75));
        ctx.fillRect(px(sq.c) - s / 2, py(sq.r) - s / 2, s, s);
      }

      // land dots: small rounded squares with room between them
      for (const dt of dots) {
        const passed = clamp((front - dt.d) / 0.08);
        const atFront = front < 1 ? Math.exp(-Math.pow((front - dt.d) / 0.04, 2)) : 0;
        const rip = ripple >= 0 ? Math.exp(-Math.pow((easeOut(ripple) * 1.1 - dt.d) / 0.06, 2)) * (1 - ripple) : 0;
        // slow drifting light, like a much calmer hero sky
        const light = still ? 0.5 : vnoise(dt.c * 0.07 + drift, dt.r * 0.07 - drift * 0.6);
        // unlit: --line-2; lit: up toward --ink-4; the front and ripples brighten briefly
        const k = passed * (0.35 + 0.65 * light * light) + atFront * 1.6 + rip * 0.4;
        ctx.fillStyle = lch(k <= 1 ? mixL(T.line2, T.ink4, k) : mixL(T.ink4, T.ink3, Math.min(k - 1, 1)));
        ctx.beginPath();
        ctx.roundRect(px(dt.c) - s / 2, py(dt.r) - s / 2, s, s, rad);
        ctx.fill();
      }

      const hx = px(HUB[0]), hy = py(HUB[1]);
      for (const n of nodes) {
        const grow = clamp((t - n.d * SWEEP) / 1.2);
        if (grow <= 0) continue;
        const nx = px(n.c), ny = py(n.r);
        const [cx, cy] = ctrl(hx, hy, nx, ny);
        const upto = easeInOut(grow);
        const path = () => {
          ctx.beginPath();
          ctx.moveTo(hx, hy);
          const steps = 48;
          for (let i = 1; i <= Math.round(steps * upto); i++) ctx.lineTo(bez(hx, cx, nx, i / steps), bez(hy, cy, ny, i / steps));
        };
        // the link: a soft wide glow under a clear line, fading toward the city
        const g = ctx.createLinearGradient(hx, hy, nx, ny);
        g.addColorStop(0, lch(T.ink3, 0.9));
        g.addColorStop(1, lch(T.ink4, 0.8));
        ctx.lineCap = "round";
        path();
        ctx.strokeStyle = lch(T.ink4, 0.12);
        ctx.lineWidth = 5;
        ctx.stroke();
        path();
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        if (grow < 1) continue;
        // one slow packet per link, staggered so only a few move at once
        if (!still) {
          const u = (t * PACKET_SPEED + n.off) % 1;
          if (u < 0.85) {
            const k = u / 0.85;
            const a = Math.sin(k * Math.PI);
            glow(bez(hx, cx, nx, k), bez(hy, cy, ny, k), 6, a * 0.35);
            ctx.fillStyle = lch(T.ink2, a);
            ctx.beginPath();
            ctx.arc(bez(hx, cx, nx, k), bez(hy, cy, ny, k), 1.6, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        // city: a dark backing so it reads over lit dots, a glow, a crisp
        // core and a fine ring that stays, marking it as a destination
        ctx.fillStyle = lch(T.surface, 0.9);
        ctx.beginPath();
        ctx.arc(nx, ny, 7, 0, Math.PI * 2);
        ctx.fill();
        glow(nx, ny, cell * 3, 0.22);
        ctx.strokeStyle = lch(T.ink4);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(nx, ny, 6, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = lch(T.ink2);
        ctx.beginPath();
        ctx.arc(nx, ny, 3, 0, Math.PI * 2);
        ctx.fill();
        const since = t - n.d * SWEEP - 1.2;
        if (!still && since >= 0 && since < 2.4) {
          const k = since / 2.4;
          ctx.strokeStyle = lch(T.ink3, 0.6 * (1 - k));
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(nx, ny, 3 + cell * 2.5 * easeOut(k), 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Quito: brightest point, breathing slowly
      if (t > 0) {
        const b = still ? 0.5 : 0.5 + 0.5 * Math.sin((clock / BREATHE) * Math.PI * 2);
        glow(hx, hy, cell * (3.2 + 0.8 * b), 0.25 + 0.1 * b);
        ctx.fillStyle = lch(T.ink);
        ctx.beginPath();
        ctx.arc(hx, hy, 3.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    let start = 0;
    const frame = (now: number) => draw(still ? 99 : start ? (now - start) / 1000 : 0, now / 1000);

    let raf = 0;
    let visible = false;
    const loop = (now: number) => {
      if (!start) start = now;
      frame(now);
      if (visible && !still) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        cancelAnimationFrame(raf);
        if (visible) raf = requestAnimationFrame(loop);
      },
      { rootMargin: "0px 0px -15% 0px" }
    );

    size();
    frame(performance.now()); // dark, un-lit map until it's seen
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      size();
      frame(performance.now());
    });
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className}
      style={{ aspectRatio: `${GRID.cols} / ${GRID.rows}` }}
    />
  );
}
