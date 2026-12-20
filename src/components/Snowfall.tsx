"use client";

import { useEffect, useRef } from "react";

type Flake = {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  sway: number;
  opacity: number;
};

function flakeCount(width: number) {
  return width < 700 ? 22 : 36;
}

function makeFlake(width: number, height: number, scatter: boolean): Flake {
  return {
    x: Math.random() * width,
    y: scatter ? Math.random() * height : -12 - Math.random() * height * 0.2,
    r: 1.7 + Math.random() * 2.6,
    speed: 0.32 + Math.random() * 0.62,
    drift: 0.14 + Math.random() * 0.32,
    phase: Math.random() * Math.PI * 2,
    sway: 0.008 + Math.random() * 0.012,
    opacity: 0.62 + Math.random() * 0.3,
  };
}

export function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let flakes: Flake[] = [];
    let frame = 0;
    let width = 0;
    let height = 0;
    let running = false;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = flakeCount(width);
      flakes = Array.from({ length: count }, () => makeFlake(width, height, true));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        flake.phase += flake.sway;
        flake.y += flake.speed;
        flake.x += Math.sin(flake.phase) * flake.drift;
        if (flake.y - flake.r > height) {
          Object.assign(flake, makeFlake(width, height, false));
        }
        if (flake.x < -8) flake.x = width + 8;
        if (flake.x > width + 8) flake.x = -8;

        context.beginPath();
        context.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        context.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
        context.fill();
        context.strokeStyle = `rgba(118, 146, 170, ${Math.min(0.78, flake.opacity * 0.72)})`;
        context.lineWidth = 0.9;
        context.stroke();
      }
      frame = window.requestAnimationFrame(draw);
    };

    const stop = () => {
      running = false;
      window.cancelAnimationFrame(frame);
      context.clearRect(0, 0, width, height);
    };

    const start = () => {
      if (running || motion.matches || document.hidden) return;
      running = true;
      frame = window.requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const onMotion = () => {
      if (motion.matches) stop();
      else start();
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    motion.addEventListener("change", onMotion);
    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      motion.removeEventListener("change", onMotion);
    };
  }, []);

  return <canvas ref={canvasRef} className="snowfall" aria-hidden />;
}
