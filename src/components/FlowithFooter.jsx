"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import Logo from "./Logo";

export default function FlowithFooter() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? (resolvedTheme || theme) === "dark" : true;

  useEffect(() => {
    if (!mounted || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Interactive wave ripples
    let mouse = { x: -1000, y: -1000, active: false };
    let ripples = [];

    const resize = () => {
      const rect = container.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;

      // Add interactive ripple
      if (Math.random() > 0.4) {
        ripples.push({
          x: mouse.x,
          y: mouse.y,
          radius: 5,
          maxRadius: 80 + Math.random() * 40,
          opacity: 0.6,
          speed: 2 + Math.random() * 2,
        });
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    container.addEventListener("mousemove", handleMouseMove, { passive: true });
    container.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    let time = 0;

    const render = () => {
      time += 0.02;

      ctx.clearRect(0, 0, width, height);

      // Background gradient
      const bgGradient = ctx.createLinearGradient(0, 0, width, height);
      if (isDark) {
        bgGradient.addColorStop(0, "#09090b");
        bgGradient.addColorStop(0.5, "#0f172a");
        bgGradient.addColorStop(1, "#020617");
      } else {
        bgGradient.addColorStop(0, "#f8fafc");
        bgGradient.addColorStop(0.5, "#f1f5f9");
        bgGradient.addColorStop(1, "#e2e8f0");
      }
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, width, height);

      // Ambient Animated Wave Ribbons
      ctx.save();
      const waveCount = 3;
      for (let i = 0; i < waveCount; i++) {
        ctx.beginPath();
        const waveColor = isDark
          ? `rgba(249, 115, 22, ${0.04 + i * 0.03})`
          : `rgba(59, 130, 246, ${0.05 + i * 0.03})`;
        ctx.strokeStyle = waveColor;
        ctx.lineWidth = 3 + i * 2;

        const yOffset = height * 0.5 + Math.sin(time + i * 1.5) * 20;

        ctx.moveTo(0, yOffset);
        for (let x = 0; x < width; x += 15) {
          const waveHeight = Math.sin(x * 0.006 + time * 1.2 + i) * (20 + i * 10);
          ctx.lineTo(x, yOffset + waveHeight);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Render Interactive Ripples
      ctx.save();
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += r.speed;
        r.opacity *= 0.94;

        if (r.opacity <= 0.01 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(249, 115, 22, ${r.opacity})`
          : `rgba(59, 130, 246, ${r.opacity})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.restore();

      // Draw Big AAICY Typography
      ctx.save();
      const fontSize = Math.min(width * 0.18, height * 0.55);
      ctx.font = `900 ${fontSize}px system-ui, -apple-system, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      // Subtle floating offset
      const floatY = Math.sin(time * 1.5) * 6;

      // Text Shadow / Glow
      if (isDark) {
        ctx.shadowColor = "rgba(249, 115, 22, 0.35)";
        ctx.shadowBlur = 40;
        ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
      } else {
        ctx.shadowColor = "rgba(59, 130, 246, 0.2)";
        ctx.shadowBlur = 30;
        ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
      }

      ctx.fillText("AAICY", width / 2, height / 2 + floatY);

      // Accent dot next to AAICY
      const metrics = ctx.measureText("AAICY");
      const dotX = width / 2 + metrics.width / 2 + fontSize * 0.06;
      const dotY = height / 2 + floatY + fontSize * 0.18;

      ctx.beginPath();
      ctx.arc(dotX, dotY, fontSize * 0.04, 0, Math.PI * 2);
      ctx.fillStyle = "#f97316";
      ctx.shadowColor = "rgba(249, 115, 22, 0.8)";
      ctx.shadowBlur = 15;
      ctx.fill();

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [mounted, isDark]);

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div
        ref={containerRef}
        className="
          relative w-full 
          h-[40vh] sm:h-[48vh] md:h-[55vh]
          flex flex-col items-center justify-between 
          overflow-hidden 
          rounded-3xl md:rounded-[2.5rem] 
          border border-slate-200/80 dark:border-white/10
          shadow-xl dark:shadow-2xl
          cursor-crosshair select-none
        "
      >
        <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full z-0" />

        {/* Overlay interactive hint */}
        <div className="relative z-10 w-full pt-6 px-6 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-gray-400">
            <span className="w-2 h-2 rounded-full bg-brand-coral animate-ping" />
            Interactive Studio Canvas
          </div>
          <div className="text-xs font-medium text-slate-400 dark:text-gray-500">
            Move mouse to ripple
          </div>
        </div>

        {/* Bottom branding banner */}
        <div className="relative z-10 w-full pb-6 px-6 flex flex-col sm:flex-row items-center justify-between gap-4 pointer-events-none">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-gray-300">
            <Logo className="w-5 h-5" />
            <span>AAICY Studio &copy; {new Date().getFullYear()}</span>
          </div>

          <div className="text-xs text-slate-500 dark:text-gray-400">
            Engineering Web & Autonomous AI Systems
          </div>
        </div>
      </div>
    </section>
  );
}
