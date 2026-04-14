"use client";

import { useEffect, useRef, useCallback } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import {
  renderFrame,
  setupBloom,
  updateMouse,
  releaseMouse,
  GlobalEngineState
} from "@/lib/engine";

export default function GlobalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();

  // ─── Atualização de Modo Baseada na Rota ───────────────────
  useEffect(() => {
    // Se estivermos na home page, a Home cuidará do scroll via GSAP
    if (pathname === "/") {
      GlobalEngineState.mode = "scroll";
    } else {
      // Nas outras rotas (Preços, Produto, etc), o Canvas roda solto no tempo
      GlobalEngineState.mode = "auto";
    }
  }, [pathname]);

  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return { ctx: null, w: 0, h: 0 };

    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);

    const ctx = canvas.getContext("2d", { alpha: false });
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    return { ctx, w, h };
  }, []);

  useEffect(() => {
    // ─── Canvas setup & resize ──────────────────────────────
    let { ctx, w, h } = setupCanvas();
    setupBloom();

    const onResize = () => {
      const result = setupCanvas();
      ctx = result.ctx; w = result.w; h = result.h;
    };
    window.addEventListener("resize", onResize);

    // ─── Mouse tracking ──────────────────────────────────────
    const handleMouseMove = (e: MouseEvent) => { updateMouse(e.clientX, e.clientY, w, h); };
    const handleMouseLeave = () => { releaseMouse(); };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    // ─── GSAP Ticker — Loop Global ──────────────────────────
    const startTime = performance.now();
    let lastTime = startTime;

    const tickHandler = () => {
      if (!ctx) return;
      const now = performance.now();
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const ambientTime = (now - startTime) * 0.001;
      
      let progress = 0;
      if (GlobalEngineState.mode === "scroll") {
         progress = GlobalEngineState.scrollProgress;
      } else {
         // Fator de Loop Eterno (ex: a cada 25 segundos uma das 6 cenas flutua maravilhosamente)
         const loopDuration = 25;
         const cycle = (ambientTime % loopDuration) / loopDuration;
         // Para evitar saltos bruscos no loop, usamos oscilação suave ou ping-pong contínuo:
         progress = 0.5 + Math.sin(cycle * Math.PI * 2) * 0.45;
      }

      // Rendeiriza a obra de arte no canvas da página
      renderFrame(ctx, w, h, progress, ambientTime, dt);
    };

    gsap.ticker.add(tickHandler);

    return () => {
      gsap.ticker.remove(tickHandler);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [setupCanvas]);

  return (
    <>
      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none" />
      <div className="fixed top-0 left-0 w-full h-full -z-[5] pointer-events-none bg-[url('data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'0.05\'/%3E%3C/svg%3E')] opacity-[0.025]" />
    </>
  );
}
