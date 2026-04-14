/* ============================================================
   Pegasus Engine V6 — Final Refinement
   
   Continuous Fiber Morphing
   Optical Fiber Convergence (The Clean Lasso)
   Constellation Mesh
   ============================================================ */

const F2 = 0.5 * (Math.sqrt(3) - 1), G2 = (3 - Math.sqrt(3)) / 6;
const grad3 = [[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]];
const perm: number[] = [], permMod12: number[] = [];
{
  const p = [151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];
  for (let i = 0; i < 512; i++) { perm[i] = p[i & 255]; permMod12[i] = perm[i] % 12; }
}
function simplex2(xin: number, yin: number): number {
  const s = (xin + yin) * F2, i = Math.floor(xin + s), j = Math.floor(yin + s), t = (i + j) * G2;
  const X0 = i - t, Y0 = j - t, x0 = xin - X0, y0 = yin - Y0;
  const i1 = x0 > y0 ? 1 : 0, j1 = x0 > y0 ? 0 : 1;
  const x1 = x0 - i1 + G2, y1 = y0 - j1 + G2, x2 = x0 - 1 + 2 * G2, y2 = y0 - 1 + 2 * G2;
  const ii = i & 255, jj = j & 255;
  let n0 = 0, n1 = 0, n2 = 0;
  let t0 = 0.5 - x0 * x0 - y0 * y0;
  if (t0 >= 0) { t0 *= t0; n0 = t0 * t0 * (grad3[permMod12[ii + perm[jj]]][0] * x0 + grad3[permMod12[ii + perm[jj]]][1] * y0); }
  let t1 = 0.5 - x1 * x1 - y1 * y1;
  if (t1 >= 0) { t1 *= t1; n1 = t1 * t1 * (grad3[permMod12[ii + i1 + perm[jj + j1]]][0] * x1 + grad3[permMod12[ii + i1 + perm[jj + j1]]][1] * y1); }
  let t2 = 0.5 - x2 * x2 - y2 * y2;
  if (t2 >= 0) { t2 *= t2; n2 = t2 * t2 * (grad3[permMod12[ii + 1 + perm[jj + 1]]][0] * x2 + grad3[permMod12[ii + 1 + perm[jj + 1]]][1] * y2); }
  return 70 * (n0 + n1 + n2);
}

// ─── Math & RNG ─────────────────────────────────────────────
function mulberry32(seed: number) {
  return () => {
    let s = (seed += 0x6d2b79f5); s = Math.imul(s ^ (s >>> 15), s | 1); s ^= s + Math.imul(s ^ (s >>> 7), s | 61);
    return ((s ^ (s >>> 14)) >>> 0) / 4294967296;
  };
}
const rng = mulberry32(19);
function clamp(v: number, lo: number, hi: number) { return v < lo ? lo : v > hi ? hi : v; }
function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }
function smoothstep(lo: number, hi: number, v: number) { const x = clamp((v - lo) / (hi - lo || 1), 0, 1); return x * x * (3 - 2 * x); }
function easeOutQuad(t: number) { return 1 - (1 - t) ** 2; }
function easeOutCubic(t: number) { return 1 - (1 - t) ** 3; }
function easeInOutCubic(t: number) { return t < 0.5 ? 4 * t ** 3 : 1 - ((-2 * t + 2) ** 3) / 2; }

// ─── Types ──────────────────────────────────────────────────
interface Pt { x: number; y: number; }
interface AnchorSequence { p0: Pt; p1: Pt; p2: Pt; p3: Pt; }
interface GlobalFiber { anchors: AnchorSequence[]; width: number; delay: number; alpha: number; phase: number; hue: number; }
interface ConstellationNode { x: number; y: number; z: number; phase: number; hue: number; }

export interface SceneDefinition {
  id: string; start: number; end: number; layout: { left: string; top: string; width: string; align: string; tx: string; ty: string; };
  kicker: string; title: string; description: string; hideCopy?: boolean;
}

const BLEND = 0.052;
export const scenes: SceneDefinition[] = [
  { id: "hero", start: 0, end: 0.19, layout: { left: "50%", top: "50%", width: "40%", align: "left", tx: "-50%", ty: "-50%" }, kicker: "Operação Unificada", title: "A plataforma que conecta sua\noperação de ponta a ponta", description: "Polaris integra comercial, financeiro e execução em um único fluxo para sua empresa operar com mais clareza, velocidade e controle." },
  { id: "platform", start: 0.19, end: 0.38, layout: { left: "14%", top: "42%", width: "32%", align: "left", tx: "0%", ty: "-50%" }, kicker: "Visibilidade 360", title: "Visibilidade total da\noperação, em tempo real", description: "Um dashboard executivo que centraliza indicadores, caixa, pendências e prioridades para sua liderança decidir mais rápido e com mais segurança." },
  { id: "problem", start: 0.38, end: 0.53, layout: { left: "56%", top: "50%", width: "34%", align: "left", tx: "0%", ty: "-50%" }, kicker: "Gargalos entre Vendas e Financeiro", title: "Quando vendas e financeiro não\nestão alinhados, a margem cai", description: "Retrabalho, atrasos, cobranças falhas e previsões imprecisas surgem quando as áreas operam desconectadas e sem visibilidade compartilhada." },
  { id: "solution", start: 0.53, end: 0.69, layout: { left: "50%", top: "50%", width: "40%", align: "center", tx: "-50%", ty: "-50%" }, kicker: "Conciliação Automática e Forecast", title: "Automatize a conciliação.\nGanhe previsibilidade para crescer.", description: "Polaris cruza recebíveis, cobranças e fluxo de caixa em tempo real para entregar conciliação automática, reduzir falhas operacionais e gerar um forecast mais confiável." },
  { id: "signal", start: 0.69, end: 0.85, layout: { left: "50%", top: "50%", width: "24%", align: "left", tx: "-50%", ty: "-50%" }, kicker: "", title: "", description: "", hideCopy: true },
  { id: "dashboard", start: 0.85, end: 1.0, layout: { left: "50%", top: "50%", width: "30%", align: "left", tx: "-50%", ty: "-50%" }, kicker: "", title: "", description: "", hideCopy: true },
];

function hslColor(hue: number, sat: number, light: number, alpha: number): string { return `hsla(${hue}, ${sat}%, ${light}%, ${alpha})`; }

// ─── Global State ───────────────────────────────────────────
export const GlobalEngineState = {
  mode: "scroll" as "scroll" | "auto", // whether it follows scroll or loops continuously
  scrollProgress: 0,
};

// ─── Mouse ──────────────────────────────────────────────────
export const mouse = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5, active: false, force: 0, targetForce: 0 };
export function updateMouse(clientX: number, clientY: number, w: number, h: number) { mouse.targetX = clientX / w; mouse.targetY = clientY / h; mouse.active = true; mouse.targetForce = 1; }
export function releaseMouse() { mouse.targetForce = 0; }
function tickMouse(dt: number) {
  const s = 1 - Math.pow(0.08, dt);
  mouse.x += (mouse.targetX - mouse.x) * s; mouse.y += (mouse.targetY - mouse.y) * s;
  mouse.force += (mouse.targetForce - mouse.force) * s * 0.5;
}
function mouseDisplace(px: number, py: number, W: number, H: number, radiusFactor = 0.22, forceMultiplier = 0.18): Pt {
  if (mouse.force < 0.01) return { x: 0, y: 0 };
  const mx = mouse.x * W, my = mouse.y * H, dx = px - mx, dy = py - my;
  const dist = Math.sqrt(dx * dx + dy * dy), radius = Math.min(W, H) * radiusFactor;
  if (dist > radius) return { x: 0, y: 0 };
  const strength = (1 - dist / radius) ** 2 * mouse.force, angle = Math.atan2(dy, dx), push = strength * radius * forceMultiplier;
  return { x: Math.cos(angle) * push, y: Math.sin(angle) * push };
}

// ─── Continuous Morphing Assets (Clean UI/UX) ───────────────
const globalFibers: GlobalFiber[] = Array.from({ length: 45 }, (_, i) => {
  const s = i / 44;
  
  // A0: HERO
  const vs = s ** 1.22, m = i < 22 ? -1 : 1, band = m < 0 ? 0.47 - vs * 0.39 : 0.53 + (1 - vs) * 0.39;
  const a0 = {
    p0: { x: -0.05, y: 0.5 }, p1: { x: 0.15 + s * 0.05, y: 0.5 + m * 0.02 },
    p2: { x: 0.32 + s * 0.1, y: 0.5 + m * (0.1 + vs * 0.35) }, p3: { x: 1.05, y: band }
  };

  // A1: PLATFORM (Sweeping flow)
  const y1 = 0.05 + s * 0.9;
  const a1 = {
    p0: { x: -0.05, y: y1 }, p1: { x: 0.16 + s * 0.06, y: y1 * 0.85 + 0.08 },
    p2: { x: 0.38, y: 0.48 + (s - 0.5) * 0.22 }, p3: { x: 1.05, y: 0.5 + (s - 0.5) * 0.14 }
  };

  // A2: PROBLEM (Chaotic tangle)
  const y2 = 0.02 + s * 0.96;
  const a2 = {
    p0: { x: -0.08, y: y2 }, p1: { x: 0.12, y: y2 * 0.9 + 0.05 },
    p2: { x: 0.28 + s * 0.07, y: 0.5 + (s - 0.5) * 0.3 }, p3: { x: 1.05, y: 0.16 + s * 0.68 }
  };

  // A3: SOLUTION (Structured recovery - gracefully gathering)
  const a3 = {
    p0: { x: -0.05, y: 0.05 + s * 0.9 }, p1: { x: 0.3, y: 0.15 + s * 0.7 },
    p2: { x: 0.6, y: 0.35 + s * 0.3 }, p3: { x: 1.05, y: 0.2 + s * 0.6 }
  };

  // A4: OPTICAL FIBER CONVERGENCE (The Clean Lasso)
  // Expert UI touch: Beautiful sweeping curve that flawlessly merges into a dense optical beam at the center.
  const spreadY = 0.05 + s * 0.9;
  const convergedY = 0.5 + (s - 0.5) * 0.015; // Extremely tight core
  const a4 = {
    p0: { x: -0.05, y: spreadY }, 
    p1: { x: 0.15, y: spreadY },           // Lingers spread on the far left
    p2: { x: 0.35, y: convergedY },        // Swoops sharply into the perfect center
    p3: { x: 1.05, y: convergedY }         // Travels tightly as one pure beam
  };

  return {
    anchors: [a0, a1, a2, a3, a4],
    width: 0.8 + rng() * 1.5,
    delay: s * 0.35,
    alpha: 0.45 + rng() * 0.45,
    phase: rng() * Math.PI * 2,
    hue: 240 + rng() * 40
  };
});

function lerpPt(pA: Pt, pB: Pt, t: number): Pt { return { x: lerp(pA.x, pB.x, t), y: lerp(pA.y, pB.y, t) }; }
function getFiberState(f: GlobalFiber, t: number): AnchorSequence {
  const times = [0.10, 0.28, 0.45, 0.61, 0.77];
  
  if (t <= times[0]) return f.anchors[0];
  if (t >= times[times.length - 1]) return f.anchors[times.length - 1];

  let idx = 0; while (idx < times.length - 1 && t > times[idx+1]) idx++;
  const tA = times[idx], tB = times[idx+1], blend = easeInOutCubic((t - tA) / (tB - tA));
  const aA = f.anchors[idx], aB = f.anchors[idx+1];

  return {
    p0: lerpPt(aA.p0, aB.p0, blend), p1: lerpPt(aA.p1, aB.p1, blend),
    p2: lerpPt(aA.p2, aB.p2, blend), p3: lerpPt(aA.p3, aB.p3, blend)
  };
}

const meshNodes = Array.from({ length: 90 }, () => ({
  x: -0.1 + rng() * 1.2, y: -0.1 + rng() * 1.2, z: 0.3 + rng() * 0.7, phase: rng() * Math.PI * 2, hue: 240 + rng() * 40
}));

// ─── Geometry ───────────────────────────────────────────────
function cubicPt(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt {
  const u = 1 - t;
  return { x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x, y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y };
}
function toAbs(p: Pt, w: number, h: number): Pt { return { x: p.x * w, y: p.y * h }; }

function sampleContinuousFiber(state: AnchorSequence, head: number, noiseT: number, phase: number, W: number, H: number, isConverging: boolean): Pt[] {
  const segs = Math.max(10, Math.round(30 * head)), pts: Pt[] = [];
  for (let i = 0; i <= segs; i++) {
    const t = (i / segs) * head, base = cubicPt(toAbs(state.p0, W, H), toAbs(state.p1, W, H), toAbs(state.p2, W, H), toAbs(state.p3, W, H), t);
    
    // Decrease the organic wave amplitude deeply when lines are converging (t > 0.35 in the bezier)
    // This removes the "messy wiggle" when it forms the clean optical fiber core
    let organicMultiplier = 1;
    if (isConverging && t > 0.25) {
      organicMultiplier = 1 - smoothstep(0.25, 0.45, t); // dampens noise as it enters the core
    }

    const nx = simplex2(t * 2.5 + phase, noiseT * 0.3) * W * 0.015 * organicMultiplier;
    const ny = simplex2(t * 2.5 + phase + 100, noiseT * 0.3) * H * 0.015 * organicMultiplier;
    
    const md = mouseDisplace(base.x + nx, base.y + ny, W, H);
    pts.push({ x: base.x + nx + md.x, y: base.y + ny + md.y });
  }
  return pts;
}

// ─── Premium Strokes ────────────────────────────────────────
function gradientStroke(ctx: CanvasRenderingContext2D, pts: Pt[], baseWidth: number, hue: number, alpha: number, isGlow: boolean) {
  const n = pts.length; if (n < 2) return;
  for (let i = 0; i < n - 1; i++) {
    const t = i / (n - 1), taper = Math.sin(t * Math.PI), w = baseWidth * (0.3 + taper * 0.7);
    const h = hue + t * 20 - 10, sat = isGlow ? 60 : 72, light = isGlow ? 65 : (55 + t * 20), a = alpha * (0.3 + taper * 0.7);
    ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y);
    if (i < n - 2) { const mx = (pts[i + 1].x + pts[i + 2].x) * 0.5, my = (pts[i + 1].y + pts[i + 2].y) * 0.5; ctx.quadraticCurveTo(pts[i + 1].x, pts[i + 1].y, mx, my); } 
    else { ctx.lineTo(pts[i + 1].x, pts[i + 1].y); }
    ctx.lineWidth = w; ctx.lineCap = "round"; ctx.strokeStyle = hslColor(h, sat, light, a); ctx.stroke();
  }
}

function smoothStroke(ctx: CanvasRenderingContext2D, pts: Pt[], width: number, color: string) {
  if (pts.length < 2) return;
  ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 0; i < pts.length - 2; i++) {
    const mx = (pts[i + 1].x + pts[i + 2].x) * 0.5, my = (pts[i + 1].y + pts[i + 2].y) * 0.5;
    ctx.quadraticCurveTo(pts[i + 1].x, pts[i + 1].y, mx, my);
  }
  const last = pts[pts.length - 1], prev = pts[pts.length - 2];
  ctx.quadraticCurveTo(prev.x, prev.y, last.x, last.y);
  ctx.lineWidth = width; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = color; ctx.stroke();
}

function sw(s: SceneDefinition, t: number): number { return clamp(smoothstep(s.start - BLEND, s.start + BLEND, t) * (1 - smoothstep(s.end - BLEND, s.end + BLEND, t)), 0, 1); }

// ─── Bloom ──────────────────────────────────────────────────
let bloomCanvas: HTMLCanvasElement | null = null; let bloomCtx: CanvasRenderingContext2D | null = null;
export function setupBloom() { bloomCanvas = document.createElement("canvas"); bloomCtx = bloomCanvas.getContext("2d"); }
function resizeBloom(w: number, h: number) { if (!bloomCanvas) return; bloomCanvas.width = Math.round(w * 0.25); bloomCanvas.height = Math.round(h * 0.25); }

// ═════════════════════════════════════════════════════════════
//   MAIN RENDER V6 — Flawless Harmony
// ═════════════════════════════════════════════════════════════
export function renderFrame(ctx: CanvasRenderingContext2D, W: number, H: number, scrollProgress: number, ambientTime: number, dt: number): number[] {
  const t = scrollProgress, amb = ambientTime;
  tickMouse(dt);
  const weights = scenes.map(s => sw(s, t));

  ctx.fillStyle = "rgba(4, 3, 7, 0.85)"; ctx.fillRect(0, 0, W, H);

  const cx = W * (0.5 + simplex2(t * 1.5, 0.5) * 0.12), cy = H * (0.46 + simplex2(t * 1.2 + 10, 0.3) * 0.1);
  const r = Math.max(W, H) * 0.65;
  const g1 = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g1.addColorStop(0, "rgba(22, 10, 48, 0.4)"); g1.addColorStop(0.4, "rgba(10, 5, 20, 0.2)"); g1.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = g1; ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  let globalFiberAlpha = 1;
  if (t > 0.8) {
    globalFiberAlpha = 1 - clamp((t - 0.8) / 0.05, 0, 1);
  }
  
  if (globalFiberAlpha > 0.01) {
    ctx.globalAlpha = globalFiberAlpha;
    const initialDrawProg = easeOutCubic(clamp(amb * 0.8, 0, 1)); 
    
    // Check if we are physically in the convergence stage
    const isConverging = t > 0.65; 

    for (const f of globalFibers) {
      const state = getFiberState(f, t);
      
      const head = clamp((initialDrawProg * 1.4) - f.delay, 0, 1);
      if (head < 0.01) continue;

      const pts = sampleContinuousFiber(state, head, amb, f.phase, W, H, isConverging);
      if (pts.length < 3) continue;

      gradientStroke(ctx, pts, f.width * 5, f.hue, f.alpha * 0.12, true);
      gradientStroke(ctx, pts, f.width * 0.85, f.hue, f.alpha * 0.75, false);
    }
  }

  // Scene 5: Elegant Mesh behind Dashboard (No Particles)
  if (weights[5] > 0.01) {
    ctx.globalAlpha = weights[5];
    const cw = W * 0.5, ch = H * 0.45;
    const mbGlow = ctx.createRadialGradient(cw, ch, 0, cw, ch, Math.max(W,H)*0.6);
    mbGlow.addColorStop(0, "rgba(80, 50, 160, 0.12)"); mbGlow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = mbGlow; ctx.fillRect(0,0,W,H);

    const activeNodes = meshNodes.map(n => {
      const driftX = simplex2(n.phase, amb * 0.08) * (W * 0.12 * n.z), driftY = simplex2(n.phase + 50, amb * 0.08) * (H * 0.12 * n.z);
      const bx = (n.x * W) + driftX, by = (n.y * H) + driftY;
      const md = mouseDisplace(bx, by, W, H, 0.28, 0.2); 
      return { x: bx + md.x, y: by + md.y, z: n.z, hue: n.hue, phase: n.phase };
    });

    const maxDist = Math.max(W, H) * 0.14, maxDistSq = maxDist * maxDist;
    ctx.lineWidth = 1;
    for (let i = 0; i < activeNodes.length; i++) {
      const n1 = activeNodes[i];
      for (let j = i + 1; j < activeNodes.length; j++) {
        const n2 = activeNodes[j];
        const dx = n1.x - n2.x, dy = n1.y - n2.y, distSq = dx*dx + dy*dy;

        if (distSq < maxDistSq) {
          const alpha = (1 - Math.sqrt(distSq) / maxDist) * n1.z * n2.z * (0.15 + (0.5 + 0.5 * Math.sin(amb * 0.5 + n1.phase)) * 0.25);
          if (alpha > 0.01) {
            ctx.beginPath(); ctx.moveTo(n1.x, n1.y); ctx.lineTo(n2.x, n2.y);
            const grad = ctx.createLinearGradient(n1.x, n1.y, n2.x, n2.y);
            grad.addColorStop(0, hslColor(n1.hue, 60, 75, alpha)); grad.addColorStop(1, hslColor(n2.hue, 60, 75, alpha));
            ctx.strokeStyle = grad; ctx.stroke();
          }
        }
      }
    }

    for (const n of activeNodes) {
      const pulse = 0.5 + 0.5 * Math.sin(amb + n.phase * 2), rad = (1.5 + pulse * 1.5) * n.z;
      ctx.beginPath(); ctx.arc(n.x, n.y, rad, 0, Math.PI * 2); ctx.fillStyle = hslColor(n.hue, 70, 85, 0.8 * n.z); ctx.fill();
      ctx.beginPath(); ctx.arc(n.x, n.y, rad * 4, 0, Math.PI * 2); ctx.fillStyle = hslColor(n.hue, 80, 60, 0.15 * n.z); ctx.fill();
    }
  }

  ctx.restore();

  if (bloomCanvas && bloomCtx) {
    resizeBloom(W, H);
    const bw = bloomCanvas.width, bh = bloomCanvas.height;
    bloomCtx.clearRect(0, 0, bw, bh); bloomCtx.drawImage(ctx.canvas, 0, 0, bw, bh);
    bloomCtx.filter = "blur(6px)"; bloomCtx.drawImage(bloomCanvas, 0, 0);
    bloomCtx.filter = "blur(12px)"; bloomCtx.drawImage(bloomCanvas, 0, 0); 
    bloomCtx.filter = "none";
    ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 0.35; ctx.drawImage(bloomCanvas, 0, 0, W, H); ctx.restore();
  }

  return weights;
}

export function getDominantScene(weights: number[]): number {
  let bi = 0, bw = -1;
  for (let i = 0; i < weights.length; i++) { if (weights[i] > bw) { bw = weights[i]; bi = i; } }
  return bi;
}
