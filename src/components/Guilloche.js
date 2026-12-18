"use client";

import { useEffect, useRef } from "react";

// Guilloche: the woven line-work engraved on stock certificates and banknotes.
// Each ring is a family of phase-shifted sinusoids wrapped around a circle;
// neighbouring rings drift in opposite directions.
const RINGS = [
  { r: 0.225, a: 0.022, n: 10, k: 6, w: 0.11, o: 0.42 },
  { r: 0.32, a: 0.036, n: 16, k: 8, w: -0.075, o: 0.36 },
  { r: 0.45, a: 0.046, n: 22, k: 10, w: 0.05, o: 0.3 },
  { r: 0.6, a: 0.052, n: 30, k: 11, w: -0.036, o: 0.24 },
  { r: 0.77, a: 0.056, n: 38, k: 12, w: 0.026, o: 0.17 },
  { r: 0.95, a: 0.05, n: 48, k: 10, w: -0.018, o: 0.1 },
];

function rosette(ctx, cx, cy, R, t, steps, lift) {
  for (const ring of RINGS) {
    ctx.strokeStyle = `rgba(231, 190, 85, ${ring.o})`;
    for (let j = 0; j < ring.k; j++) {
      const phase = (j / ring.k) * Math.PI * 2;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const th = (i / steps) * Math.PI * 2;
        const wave =
          Math.sin(ring.n * th + phase + t * ring.w * 6) +
          0.34 * Math.sin((ring.n / 2) * th - phase * 2 - t * ring.w * 4 + lift);
        const rad = R * (ring.r + ring.a * wave);
        const x = cx + rad * Math.cos(th + t * ring.w * 0.4);
        const y = cy + rad * Math.sin(th + t * ring.w * 0.4);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }
}

function band(ctx, w, h, t) {
  const strands = 9;
  ctx.strokeStyle = "rgba(231, 190, 85, 0.34)";
  for (let j = 0; j < strands; j++) {
    const phase = (j / strands) * Math.PI * 2;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 2) {
      const u = x / w;
      const env = Math.sin(Math.PI * u) ** 0.6;
      const y =
        h / 2 +
        env * (h * 0.36) * Math.sin(u * w * 0.085 + phase + t * 0.25) +
        env * (h * 0.1) * Math.sin(u * w * 0.0425 - phase * 2);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

export default function Guilloche({ variant = "rosette", ax = 0.5, ay = 0.5, scale = 0.5 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const start = performance.now();
    let raf = 0;
    let visible = false;
    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    const place = { x: ax, y: ay, s: scale };
    let last = 0;

    const frame = (now) => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (now - last < 30 && last) {
        raf = requestAnimationFrame(frame);
        return;
      }
      last = now;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        const style = window.getComputedStyle(canvas);
        place.x = Number.parseFloat(style.getPropertyValue("--gx")) || ax;
        place.y = Number.parseFloat(style.getPropertyValue("--gy")) || ay;
        place.s = Number.parseFloat(style.getPropertyValue("--gs")) || scale;
      }
      const t = reduced.matches ? 0 : (now - start) / 1000;
      mx += (tx - mx) * 0.04;
      my += (ty - my) * 0.04;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineWidth = Math.max(0.6, 0.55 * dpr);
      if (variant === "band") {
        band(ctx, w, h, t);
      } else {
        const small = canvas.clientWidth < 760;
        rosette(ctx, w * place.x + mx * 14 * dpr, h * place.y + my * 10 * dpr, Math.min(w, h * 1.5) * place.s, t, small ? 300 : 520, mx * 1.6);
      }
      if (!reduced.matches) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onPointer = (event) => {
      tx = (event.clientX / window.innerWidth) * 2 - 1;
      ty = (event.clientY / window.innerHeight) * 2 - 1;
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      kick();
    });
    observer.observe(canvas);
    window.addEventListener("resize", kick);
    document.addEventListener("visibilitychange", kick);
    if (variant === "rosette") window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", kick);
      document.removeEventListener("visibilitychange", kick);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [variant, ax, ay, scale]);

  return <canvas ref={ref} className={`guilloche guilloche--${variant}`} aria-hidden="true" />;
}
