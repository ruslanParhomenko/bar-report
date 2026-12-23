"use client";

import { useEffect, useRef } from "react";

type SnowfallProps = {
  count?: number;
  color?: string;
  speed?: number;
  wind?: number;
  /** Сила реакции на мышь: 0 - выключено, 2 - вдвое сильнее */
  mouseForce?: number;
  zIndex?: number;
};

type Flake = {
  x: number;
  y: number;
  r: number;
  vy: number;
  depth: number;
  phase: number;
  swing: number;
  alpha: number;
  // скорость, полученная от мыши
  pushX: number;
  pushY: number;
};

const MOUSE_RADIUS = 160;

const clamp = (v: number, max: number) => Math.max(-max, Math.min(max, v));

export default function Snowfall({
  count = 120,
  color = "#9bb8d3",
  speed = 1,
  wind = 8,
  mouseForce = 1,
  zIndex = 1000,
}: SnowfallProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = 0;

    // положение и скорость мыши, общий порыв ветра
    const mouse = { x: -1000, y: -1000, vx: 0, vy: 0, time: 0 };
    let gust = 0;

    const createFlake = (): Flake => {
      // depth: 0 - далеко (мелкая, медленная), 1 - близко
      const depth = Math.random();
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.8 + depth * 2.2,
        vy: 20 + depth * 40,
        depth,
        phase: Math.random() * Math.PI * 2,
        swing: 8 + Math.random() * 18,
        alpha: 0.35 + depth * 0.55,
        pushX: 0,
        pushY: 0,
      };
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const total = Math.max(
        Math.round(count * Math.min(width / 1440, 1.5)),
        30,
      );
      flakes = flakes.slice(0, total);
      while (flakes.length < total) flakes.push(createFlake());
    };

    const onPointerMove = (e: PointerEvent) => {
      const elapsed = (e.timeStamp - mouse.time) / 1000;
      // после паузы не считаем скорость, чтобы не было рывка
      if (elapsed > 0 && elapsed < 0.1) {
        const dx = e.clientX - mouse.x;
        const dy = e.clientY - mouse.y;
        mouse.vx = clamp(dx / Math.max(elapsed, 0.008), 1500);
        mouse.vy = clamp(dy / Math.max(elapsed, 0.008), 1500);
        gust = clamp(gust + dx * 0.4 * mouseForce, 220);
      }
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.time = e.timeStamp;
    };

    const draw = (time: number) => {
      const dt = Math.max(0, Math.min((time - last) / 1000, 0.05));
      last = time;

      // порыв и скорость мыши плавно затухают
      gust *= Math.exp(-dt * 1.2);
      mouse.vx *= Math.exp(-dt * 8);
      mouse.vy *= Math.exp(-dt * 8);
      const damping = Math.exp(-dt * 2);

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;

      for (const f of flakes) {
        // завихрение рядом с курсором
        const distance = Math.hypot(f.x - mouse.x, f.y - mouse.y);
        if (distance < MOUSE_RADIUS) {
          const force = (1 - distance / MOUSE_RADIUS) * 6 * mouseForce * dt;
          f.pushX += mouse.vx * force;
          f.pushY += mouse.vy * force;
        }
        f.pushX = clamp(f.pushX * damping, 600);
        f.pushY = clamp(f.pushY * damping, 600);

        f.phase += dt;
        const drift = wind + gust * (0.3 + f.depth * 0.7);
        f.x += (drift + Math.sin(f.phase) * f.swing + f.pushX) * dt;
        f.y += (f.vy * speed + f.pushY) * dt;

        if (f.y - f.r > height) {
          f.y = -f.r;
          f.x = Math.random() * width;
        }
        if (f.y < -20) f.y = height;
        if (f.x > width + f.r) f.x = -f.r;
        if (f.x < -f.r) f.x = width + f.r;

        ctx.globalAlpha = f.alpha;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      frame = requestAnimationFrame(draw);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, width, height);
      if (reducedMotion.matches) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    reducedMotion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      reducedMotion.removeEventListener("change", start);
    };
  }, [count, color, speed, wind, mouseForce]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex,
      }}
    />
  );
}
