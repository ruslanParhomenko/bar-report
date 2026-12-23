"use client";

import { useEffect, useRef } from "react";

type SnowfallProps = {
  count?: number;
  color?: string;
  speed?: number;
  wind?: number;
  zIndex?: number;
};

type Flake = {
  x: number;
  y: number;
  r: number;
  vy: number;
  phase: number;
  swing: number;
  alpha: number;
};

export default function Snowfall({
  count = 120,
  color = "#9bb8d3",
  speed = 1,
  wind = 8,
  zIndex = 1000,
}: SnowfallProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // const { isShow } = useShowAnimation();

  useEffect(() => {
    // if (!isShow) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = 0;

    const createFlake = (): Flake => {
      const depth = Math.random();
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.8 + depth * 2.2,
        vy: 20 + depth * 40,
        phase: Math.random() * Math.PI * 2,
        swing: 8 + Math.random() * 18,
        alpha: 0.35 + depth * 0.55,
      };
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.round(count * Math.min(width / 1440, 1.5));
      const total = Math.max(target, 30);
      flakes = flakes.slice(0, total);
      while (flakes.length < total) flakes.push(createFlake());
    };

    const draw = (time: number) => {
      const dt = Math.min((time - last) / 1000, 0.05);

      last = time;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;

      for (const f of flakes) {
        f.phase += dt;
        f.y += f.vy * speed * dt;
        f.x += (wind + Math.sin(f.phase) * f.swing) * dt;

        if (f.y - f.r > height) {
          f.y = -f.r;
          f.x = Math.random() * width;
        }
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
    reducedMotion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      reducedMotion.removeEventListener("change", start);
    };
  }, [count, color, speed, wind]);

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
