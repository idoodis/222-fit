"use client";

import { useEffect, useRef } from "react";
import styles from "./holiday.module.css";

type Flake = {
  x: number;
  y: number;
  r: number;
  speed: number;
  sway: number;
  phase: number;
  alpha: number;
};

/** Pixels of screen area per snowflake (lower = more snow). */
const AREA_PER_FLAKE = 9000;
const MAX_FLAKES = 160;

function makeFlake(width: number, height: number, anywhere: boolean): Flake {
  const r = 0.8 + Math.random() * 2.4;
  return {
    x: Math.random() * width,
    y: anywhere ? Math.random() * height : -r * 2,
    r,
    // Bigger flakes are "closer" and fall a little faster.
    speed: 0.35 + r * 0.28 + Math.random() * 0.3,
    sway: 0.3 + Math.random() * 0.8,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.35 + Math.random() * 0.55,
  };
}

export function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    const flakes: Flake[] = [];
    let frame = 0;
    let last = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.min(
        MAX_FLAKES,
        Math.round((width * height) / AREA_PER_FLAKE)
      );
      if (flakes.length > target) flakes.length = target;
      while (flakes.length < target) flakes.push(makeFlake(width, height, true));
    };

    const draw = (now: number) => {
      // Scale movement by elapsed time so speed is the same at 60Hz and 120Hz.
      const step = Math.min((now - last) / 16.67, 3);
      last = now;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#ffffff";
      for (const f of flakes) {
        f.phase += 0.012 * step;
        f.y += f.speed * step;
        f.x += Math.sin(f.phase) * f.sway * 0.5 * step;

        if (f.y - f.r > height) Object.assign(f, makeFlake(width, height, false));
        if (f.x > width + 5) f.x = -5;
        else if (f.x < -5) f.x = width + 5;

        ctx.globalAlpha = f.alpha;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.snow} />;
}
