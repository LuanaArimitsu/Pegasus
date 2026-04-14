"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { Sparkles, ArrowRight } from "lucide-react";
import { scenes, GlobalEngineState } from "@/lib/engine";

gsap.registerPlugin(ScrollTrigger);

/* ─── Text scramble effect ────────────────────────────────── */
function scrambleText(el: HTMLElement, text: string) {
  const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const chars = [...text];
  const dur = 480;
  const start = performance.now();

  function frame(now: number) {
    const p = Math.min((now - start) / dur, 1);
    const reveal = Math.floor(p * chars.length);
    el.textContent = chars
      .map((c, i) =>
        c === "\n" || c === " "
          ? c
          : i < reveal
          ? c
          : glyphs[Math.floor(Math.random() * glyphs.length)]
      )
      .join("");
    if (p < 1) requestAnimationFrame(frame);
    else el.textContent = text;
  }
  requestAnimationFrame(frame);
}

function getDominantScene(weights: number[]) {
  let winningIndex = 0;
  let winningWeight = -1;
  weights.forEach((w, i) => {
    if (w > winningWeight) {
      winningWeight = w;
      winningIndex = i;
    }
  });
  return winningIndex;
}

export default function Home() {
  const copyRef = useRef<HTMLElement>(null);
  const kickerRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const topbarRef = useRef<HTMLElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);

  const activeSceneRef = useRef(-1);
  const switchTokenRef = useRef(0);
  const [indicatorHidden, setIndicatorHidden] = useState(false);

  // Define explicitly that we are on home route, controlling Scroll
  useEffect(() => {
    GlobalEngineState.mode = "scroll";
  }, []);

  useEffect(() => {
    // ─── Initialize Lenis (ultra-smooth scroll) ───────────────
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Initial render for Hero scene
    updateCopy(0);

    // ─── ScrollTrigger progress tracker ───────────────────────
    ScrollTrigger.create({
      trigger: ".scroll-spacer",
      start: "top top",
      end: "bottom bottom",
      scrub: 0,
      onUpdate: (self) => {
        // Alimenta o Singleton Global
        GlobalEngineState.scrollProgress = self.progress;

        if (self.progress > 0.005 && !indicatorHidden) {
          setIndicatorHidden(true);
        }

        // Anima Dashboard (Scene 6 convergence)
        // scene 6 -> index 5 (0.85 to 1.0 logic translated roughly to pure progress tracking)
        // No V6 Original, pegávamos o weights[5]. Mas podemos fazer uma aproximação visual baseada na aproximação do final.
        const dashboardWeight = Math.max(0, Math.min(1, (self.progress - 0.75) * 4));
        const de = 1 - (1 - dashboardWeight) ** 4;
        
        const dash = dashboardRef.current;
        if (dash) {
          dash.style.opacity = de.toFixed(4);
          dash.style.transform = `translate3d(-50%, calc(-50% + ${(1 - dashboardWeight) * 60}px), 0) scale(${0.96 + dashboardWeight * 0.04})`;
          dash.style.pointerEvents = dashboardWeight > 0.1 ? "auto" : "none";
        }

        const tb = topbarRef.current;
        if (tb) {
           tb.style.opacity = (1 - dashboardWeight * 0.65).toFixed(3);
        }

        // Atualiza a cena
        // Simulate weights array directly from progress
        const weights = scenes.map(s => {
          const fadeIn = Math.max(0, Math.min(1, (self.progress - (s.start - 0.05)) / 0.1));
          const fadeOut = 1 - Math.max(0, Math.min(1, (self.progress - (s.end - 0.05)) / 0.1));
          return fadeIn * fadeOut;
        });
        const dominant = getDominantScene(weights);
        updateCopy(dominant);
      },
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [indicatorHidden]);

  const updateCopy = useCallback((idx: number) => {
    if (idx === activeSceneRef.current) return;
    activeSceneRef.current = idx;
    switchTokenRef.current++;

    const token = switchTokenRef.current;
    const scene = scenes[idx];
    const copy = copyRef.current;
    const kicker = kickerRef.current;
    const title = titleRef.current;
    const desc = descRef.current;

    if (!copy || !kicker || !title || !desc) return;

    copy.classList.add("switching");

    setTimeout(() => {
      if (token !== switchTokenRef.current) return;

      copy.style.left = scene.layout.left;
      copy.style.top = scene.layout.top;
      copy.style.width = scene.layout.width;
      copy.style.textAlign = scene.layout.align;
      copy.style.transform = `translate3d(${scene.layout.tx}, ${scene.layout.ty}, 0)`;

      kicker.textContent = scene.kicker || "";
      desc.textContent = scene.description || "";

      if (scene.hideCopy) {
        copy.classList.add("hidden");
        title.textContent = "";
      } else {
        copy.classList.remove("hidden");
        scrambleText(title, scene.title);
      }

      copy.classList.remove("switching");
    }, 130);
  }, []);

  return (
    <>
      <div className="stage" id="stage">
        
        <header ref={topbarRef} className="topbar">
          <Link href="/" className="brand" aria-label="Polaris home">
             <div className="flex h-10 w-10 items-center justify-center">
                <img src="/polaris-mark.svg" alt="Polaris Mark" className="h-full w-full" />
             </div>
            <span className="brand-label text-xl tracking-tight font-display font-semibold">Polaris</span>
          </Link>

          <nav className="nav-links" aria-label="Primary">
            <Link href="/">Produto</Link>
            <Link href="/precos">Preços</Link>
            <Link href="/arquitetura">Arquitetura</Link>
          </nav>

          <a className="cta-button" href="/dashboard">
            Ver Demo
          </a>
        </header>

        <section
          ref={copyRef}
          className="scene-copy"
          style={{
            left: "50%", top: "50%", width: "40%",
            textAlign: "left", transform: "translate3d(-50%, -50%, 0)",
          }}
        >
          <p ref={kickerRef} className="scene-kicker" />
          <h1 ref={titleRef} className="scene-title" />
          <p ref={descRef} className="scene-description" />
        </section>

        {/* O DASHBOARD SAAS (Final da Animação V6) */}
        <div ref={dashboardRef} className="dashboard-card" style={{ transform: "translate3d(-50%, -50%, 0) scale(0.96)", opacity: 0 }}>
          <aside className="dashboard-sidebar">
            <div className="dashboard-brand flex items-center gap-2">
               <img src="/polaris-mark.svg" alt="" className="h-5 w-5" />
               Polaris
            </div>
            <div className="sidebar-pill active">Dashboard</div>
            <div className="sidebar-link">Portfolio</div>
            <div className="sidebar-link">Trade</div>
            <div className="sidebar-link">Earn</div>
            <div className="sidebar-link">Settings</div>
          </aside>

          <div className="dashboard-main">
            <div className="stat-row">
              <div className="stat-card">
                <span>Total Balance</span><strong>$17,711.06</strong>
              </div>
              <div className="stat-card">
                <span>Buying Power</span><strong>$2,485</strong>
              </div>
            </div>

            <div className="dashboard-grid">
              <article className="chart-panel">
                <div className="panel-head">
                  <span>Portfolio Chart</span><span className="badge">Live</span>
                </div>
                {/* SVG mock */}
                <svg className="chart-svg" viewBox="0 0 640 210" aria-hidden="true">
                  <path className="chart-line" d="M20 130 C80 110, 120 90, 160 104 S240 154, 280 145 380 84, 440 112 520 176, 620 138" />
                </svg>
                <div className="chart-footer">
                  <Link href="/precos" className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer p-2 rounded-lg bg-white/5">
                    Saiba mais sobre planos <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </div>

        <div
          ref={indicatorRef}
          className={`scroll-indicator ${indicatorHidden ? "hidden" : ""}`}
        >
          <div className="scroll-indicator-track">
             <div className="scroll-indicator-dot" />
          </div>
          <span className="scroll-indicator-label">Rolar para explorar</span>
        </div>
      </div>

      <div className="scroll-spacer" style={{ height: "700vh" }} />
    </>
  );
}

