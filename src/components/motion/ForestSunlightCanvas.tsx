"use client";

import React, { useEffect, useRef } from "react";

interface ForestSunlightCanvasProps {
  mode: "sunbeams" | "firepit";
  className?: string;
}

export function ForestSunlightCanvas({
  mode,
  className = "",
}: ForestSunlightCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let active = true;
    let pointerX = 0.65;
    let pointerY = 0.35;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      // Low internal resolution (0.28x) gives natural optical softness with near-zero GPU cost
      canvas.width = Math.max(120, Math.floor(rect.width * 0.28));
      canvas.height = Math.max(90, Math.floor(rect.height * 0.28));
    };
    resize();

    const motes = Array.from({ length: mode === "sunbeams" ? 18 : 22 }, (_, i) => ({
      x: ((i * 53) % 100) / 100,
      y: ((i * 37) % 100) / 100,
      r: 0.9 + (i % 3) * 0.65,
      vx: (i % 2 === 0 ? 1 : -1) * (0.00018 + (i % 4) * 0.00006),
      vy: mode === "sunbeams" ? -0.00022 - (i % 3) * 0.00008 : -0.00055 - (i % 4) * 0.00015,
      phase: i * 0.7,
    }));

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerX = (e.clientX - rect.left) / rect.width;
      pointerY = (e.clientY - rect.top) / rect.height;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        active = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (!active) return;

      const w = canvas.width;
      const h = canvas.height;
      const t = now * 0.001;
      ctx.clearRect(0, 0, w, h);

      if (mode === "sunbeams") {
        // Warm golden-hour Fruška Gora sunbeams slanting across the pine canopy
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const sunX = w * (0.76 + (pointerX - 0.5) * 0.06);
        const sunY = h * (0.12 + (pointerY - 0.5) * 0.04);

        const glow = ctx.createRadialGradient(sunX, sunY, 2, sunX, sunY, w * 0.58);
        glow.addColorStop(0, "rgba(255, 214, 138, 0.28)");
        glow.addColorStop(0.55, "rgba(240, 178, 91, 0.10)");
        glow.addColorStop(1, "rgba(240, 178, 91, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        for (let b = 0; b < 3; b++) {
          const sway = Math.sin(t * 0.45 + b * 1.4) * w * 0.03;
          ctx.beginPath();
          ctx.moveTo(sunX - w * 0.04, 0);
          ctx.lineTo(sunX + w * 0.08, 0);
          ctx.lineTo(w * (0.28 + b * 0.16) + sway, h);
          ctx.lineTo(w * (0.12 + b * 0.16) + sway, h);
          ctx.closePath();
          const beamGrad = ctx.createLinearGradient(sunX, 0, w * 0.35, h);
          beamGrad.addColorStop(0, "rgba(255, 226, 168, 0.14)");
          beamGrad.addColorStop(1, "rgba(255, 226, 168, 0)");
          ctx.fillStyle = beamGrad;
          ctx.fill();
        }

        for (const m of motes) {
          m.x = (m.x + m.vx + 1) % 1;
          m.y = (m.y + m.vy + 1) % 1;
          const alpha = 0.18 + 0.22 * (0.5 + 0.5 * Math.sin(t * 1.6 + m.phase));
          ctx.fillStyle = `rgba(255, 234, 188, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      } else {
        // Warm evening fire-pit glow for Restaurant & Open-Air Cinema section
        const fireX = w * 0.72;
        const fireY = h * 0.68;
        const flicker = 0.88 + 0.12 * Math.sin(t * 5.2) * Math.cos(t * 3.1);
        const fireGrad = ctx.createRadialGradient(
          fireX,
          fireY,
          2,
          fireX,
          fireY,
          w * 0.52 * flicker
        );
        fireGrad.addColorStop(0, "rgba(240, 152, 62, 0.22)");
        fireGrad.addColorStop(0.5, "rgba(158, 44, 28, 0.08)");
        fireGrad.addColorStop(1, "rgba(110, 25, 25, 0)");
        ctx.fillStyle = fireGrad;
        ctx.fillRect(0, 0, w, h);

        for (const m of motes) {
          m.x = (m.x + m.vx * 1.4 + Math.sin(t + m.phase) * 0.0003 + 1) % 1;
          m.y = m.y + m.vy;
          if (m.y < 0.05) m.y = 0.95;
          const alpha = (1 - Math.abs(m.y - 0.55)) * 0.28;
          if (alpha > 0.02) {
            ctx.fillStyle = `rgba(240, 168, 75, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(m.x * w, m.y * h, m.r * 0.85, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
