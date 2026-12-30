"use client";

import * as React from "react";

interface HeroPrecipitationCanvasProps {
  mode: "rain" | "snow";
  shown: boolean;
  visible: boolean;
  isDark: boolean;
}

interface RainDrop {
  x: number;
  y: number;
  length: number;
  speed: number;
  alpha: number;
}

interface SplashParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

interface SnowFlake {
  x: number;
  y: number;
  radius: number;
  speed: number;
  phase: number;
  sway: number;
  pushX: number;
  pushY: number;
}

const LIGHT_PALETTE = {
  drop: "100 116 139",
  waterTop: "rgb(186 214 245 / 0.45)",
  waterBottom: "rgb(120 170 225 / 0.55)",
  surface: "rgb(96 150 215 / 0.7)",
  flake: "148 163 184",
  puffAlpha: 0.65,
  snowTop: "rgb(255 255 255)",
  snowBottom: "rgb(226 232 240)",
  snowEdge: "rgb(148 163 184 / 0.55)",
};

const DARK_PALETTE = {
  drop: "203 213 225",
  waterTop: "rgb(59 100 160 / 0.28)",
  waterBottom: "rgb(30 58 110 / 0.5)",
  surface: "rgb(147 190 245 / 0.55)",
  flake: "241 245 249",
  puffAlpha: 0.8,
  snowTop: "rgb(226 232 240 / 0.92)",
  snowBottom: "rgb(148 163 184 / 0.55)",
  snowEdge: "rgb(255 255 255 / 0.5)",
};

const COL_STEP = 6;

export const HeroPrecipitationCanvas = React.memo(function HeroPrecipitationCanvas({
  mode,
  shown,
  visible,
  isDark,
}: HeroPrecipitationCanvasProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const stateRef = React.useRef({ shown, visible, isDark, hideAt: 0 });

  React.useEffect(() => {
    const prevShown = stateRef.current.shown;
    stateRef.current.shown = shown;
    stateRef.current.visible = visible;
    stateRef.current.isDark = isDark;
    if (prevShown && !shown) {
      stateRef.current.hideAt = performance.now() + 2600;
    } else if (shown) {
      stateRef.current.hideAt = 0;
    }
  }, [shown, visible, isDark]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const mobileMq = window.matchMedia("(max-width: 767px)");
    let width = 1;
    let height = 1;
    let cols = 2;
    let waterDepth = 0;
    let waveU = new Float32Array(cols);
    let waveV = new Float32Array(cols);
    let snowH = new Float32Array(cols);

    const drops: RainDrop[] = [];
    const splashes: SplashParticle[] = [];
    const flakes: SnowFlake[] = [];
    const puffs: SplashParticle[] = [];

    const spawnDrop = (initial: boolean): RainDrop => ({
      x: Math.random() * (width + 120) - 20,
      y: initial ? Math.random() * height : -80 * Math.random(),
      length: 10 + 14 * Math.random(),
      speed: 620 + 380 * Math.random(),
      alpha: 0.18 + 0.32 * Math.random(),
    });

    const spawnFlake = (initial: boolean): SnowFlake => {
      const radius = 1.2 + 2.3 * Math.random();
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : -10 - 60 * Math.random(),
        radius,
        speed: 28 + 14 * radius + 18 * Math.random(),
        phase: Math.random() * Math.PI * 2,
        sway: 10 + 22 * Math.random(),
        pushX: 0,
        pushY: 0,
      };
    };

    const resetParticles = () => {
      drops.length = 0;
      splashes.length = 0;
      flakes.length = 0;
      puffs.length = 0;
      waterDepth = 0;
      waveU = new Float32Array(cols);
      waveV = new Float32Array(cols);
      snowH = new Float32Array(cols);

      if (mode === "rain") {
        for (let i = 0; i < 170; i++) drops.push(spawnDrop(true));
      } else {
        for (let i = 0; i < 220; i++) flakes.push(spawnFlake(true));
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(1.25, window.devicePixelRatio || 1);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nextCols = Math.ceil(width / COL_STEP) + 1;
      if (nextCols !== cols) {
        cols = nextCols;
        waveU = new Float32Array(cols);
        waveV = new Float32Array(cols);
        snowH = new Float32Array(cols);
      }
      if (drops.length === 0 && flakes.length === 0) {
        resetParticles();
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const pointer = {
      x: 0,
      y: 0,
      prevX: 0,
      prevY: 0,
      vx: 0,
      vy: 0,
      inside: false,
      lastMoveTs: 0,
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (inside) {
        const nx = e.clientX - rect.left;
        const ny = e.clientY - rect.top;
        const now = performance.now();
        const dt = Math.max(0.008, (now - (pointer.lastMoveTs || now - 16)) / 1000);
        if (pointer.inside) {
          pointer.vx = (nx - pointer.x) / dt;
          pointer.vy = (ny - pointer.y) / dt;
        } else {
          pointer.vx = 0;
          pointer.vy = 0;
        }
        pointer.prevX = pointer.x;
        pointer.prevY = pointer.y;
        pointer.x = nx;
        pointer.y = ny;
        pointer.lastMoveTs = now;
        pointer.inside = true;
      } else {
        pointer.inside = false;
        pointer.vx = 0;
        pointer.vy = 0;
      }
    };

    const onPointerEnd = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        pointer.inside = false;
        pointer.vx = 0;
        pointer.vy = 0;
      }
    };

    const onMouseLeave = () => {
      pointer.inside = false;
      pointer.vx = 0;
      pointer.vy = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerEnd, { passive: true });
    window.addEventListener("pointercancel", onPointerEnd, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    const addSplash = (x: number, y: number, count: number, scale: number) => {
      for (let i = 0; i < count; i++) {
        if (splashes.length >= 220) break;
        splashes.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 160 * scale,
          vy: -(60 + 150 * Math.random()) * scale,
          life: 1,
        });
      }
    };

    let rafId = 0;
    let lastTs = 0;
    let elapsed = 0;
    let wasActive = false;

    const tick = (ts: number) => {
      rafId = 0;
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      elapsed += dt;

      const st = stateRef.current;
      const inGrace = !st.shown && st.hideAt > 0 && ts < st.hideAt;
      const shouldDraw = st.visible && (st.shown || inGrace);

      if (!shouldDraw) {
        if (wasActive) {
          ctx.clearRect(0, 0, width, height);
          resetParticles();
          wasActive = false;
        }
        return;
      }

      if (!wasActive && st.shown) {
        wasActive = true;
      }

      const isMobile = mobileMq.matches;
      const palette = st.isDark ? DARK_PALETTE : LIGHT_PALETTE;
      ctx.clearRect(0, 0, width, height);

      if (mode === "rain") {
        // 1. Update & render rain drops
        ctx.lineWidth = 1;
        ctx.lineCap = "round";

        for (let i = 0; i < drops.length; i++) {
          const d = drops[i];
          d.y += d.speed * dt;
          d.x -= d.speed * dt * 0.12;

          // Cursor umbrella shield (60px upper arc)
          if (pointer.inside) {
            const dx = d.x - pointer.x;
            const dy = d.y - pointer.y;
            if (dy < 0 && dx * dx + dy * dy < 3600) {
              addSplash(d.x, d.y, 2, 0.7);
              drops[i] = spawnDrop(false);
              continue;
            }
          }

          const col = Math.max(0, Math.min(cols - 1, Math.floor(d.x / COL_STEP)));
          const floorY = isMobile ? height + 20 : height - waterDepth + waveU[col];

          if (d.y >= floorY) {
            if (!isMobile) {
              waterDepth = Math.min(26, waterDepth + (height / 720) * 0.012);
              waveV[col] = Math.min(8, waveV[col] + 0.9);
              addSplash(d.x, floorY, 2, 0.85);
            }
            drops[i] = spawnDrop(false);
            continue;
          }

          ctx.strokeStyle = `rgb(${palette.drop} / ${d.alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x + 0.12 * d.length, d.y - d.length);
          ctx.stroke();
        }

        // 2. Splash droplets
        for (let i = splashes.length - 1; i >= 0; i--) {
          const s = splashes[i];
          s.vy += 900 * dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.life -= dt * 2.4;
          if (s.life <= 0) {
            splashes.splice(i, 1);
            continue;
          }
          ctx.fillStyle = `rgb(${palette.drop} / ${(s.life * 0.5).toFixed(2)})`;
          ctx.fillRect(s.x, s.y, 1.4, 1.4);
        }

        // 3. Desktop bottom puddle wave physics
        if (!isMobile && waterDepth > 0.25) {
          if (pointer.inside && Math.abs(pointer.y - (height - waterDepth)) < 50) {
            const pCol = Math.floor(pointer.x / COL_STEP);
            const impulse = Math.max(-3, Math.min(3, 0.004 * pointer.vx + 0.006 * pointer.vy));
            for (let off = -5; off <= 5; off++) {
              const c = pCol + off;
              if (c >= 0 && c < cols) {
                waveV[c] += impulse * (1 - Math.abs(off) / 6);
              }
            }
          }

          for (let i = 0; i < cols; i++) {
            const left = i > 0 ? waveU[i - 1] : waveU[i];
            const right = i < cols - 1 ? waveU[i + 1] : waveU[i];
            waveV[i] = (waveV[i] - 0.03 * waveU[i] + 0.2 * (left + right - 2 * waveU[i])) * 0.96;
          }
          for (let i = 0; i < cols; i++) {
            waveU[i] = Math.max(-8, Math.min(8, waveU[i] + waveV[i]));
          }

          const grad = ctx.createLinearGradient(0, height - waterDepth - 6, 0, height);
          grad.addColorStop(0, palette.waterTop);
          grad.addColorStop(1, palette.waterBottom);

          ctx.beginPath();
          ctx.moveTo(0, height);
          ctx.lineTo(0, height - waterDepth + waveU[0]);
          for (let i = 1; i < cols - 1; i++) {
            const x0 = i * COL_STEP;
            const y0 = height - waterDepth + waveU[i];
            const xm = (i + 0.5) * COL_STEP;
            const ym = height - waterDepth + (waveU[i] + waveU[i + 1]) * 0.5;
            ctx.quadraticCurveTo(x0, y0, xm, ym);
          }
          ctx.lineTo(width, height - waterDepth + waveU[cols - 1]);
          ctx.lineTo(width, height);
          ctx.closePath();
          ctx.fillStyle = grad;
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(0, height - waterDepth + waveU[0]);
          for (let i = 1; i < cols - 1; i++) {
            const x0 = i * COL_STEP;
            const y0 = height - waterDepth + waveU[i];
            const xm = (i + 0.5) * COL_STEP;
            const ym = height - waterDepth + (waveU[i] + waveU[i + 1]) * 0.5;
            ctx.quadraticCurveTo(x0, y0, xm, ym);
          }
          ctx.lineTo(width, height - waterDepth + waveU[cols - 1]);
          ctx.strokeStyle = palette.surface;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      } else {
        // SNOW MODE
        const damp = 1 - Math.min(1, 2.5 * dt);

        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];

          // Cursor 80px radial wind push
          if (pointer.inside) {
            const dx = f.x - pointer.x;
            const dy = f.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 0.01 && distSq < 6400) {
              const dist = Math.sqrt(distSq);
              const force = ((80 - dist) / 80) * 260;
              f.pushX += (dx / dist) * force * dt * 4;
              f.pushY += (dy / dist) * force * dt * 4;
            }
          }

          f.pushX *= damp;
          f.pushY *= damp;
          f.x += (Math.sin(0.9 * elapsed + f.phase) * f.sway + f.pushX) * dt;
          f.y += (f.speed + f.pushY) * dt;

          if (f.x < -10) f.x = width + 10;
          else if (f.x > width + 10) f.x = -10;

          const col = Math.max(0, Math.min(cols - 1, Math.floor(f.x / COL_STEP)));
          const groundY = isMobile ? height + 16 : height - snowH[col];

          if (f.y >= groundY) {
            if (!isMobile) {
              const add = 9 * f.radius * (width / 1280) * (height / 720);
              snowH[col] = Math.min(84, snowH[col] + add);
              if (col > 0) snowH[col - 1] = Math.min(84, snowH[col - 1] + add * 0.5);
              if (col < cols - 1) snowH[col + 1] = Math.min(84, snowH[col + 1] + add * 0.5);
            }
            flakes[i] = spawnFlake(false);
            continue;
          }

          const alpha = Math.min(0.95, 0.45 + 0.12 * f.radius);
          ctx.fillStyle = `rgb(${palette.flake} / ${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        // Desktop snowdrift avalanche relaxation + cursor carving
        if (!isMobile) {
          for (let pass = 0; pass < 4; pass++) {
            for (let i = 0; i < cols - 1; i++) {
              const diff = snowH[i] - snowH[i + 1];
              if (Math.abs(diff) > 1.4) {
                const transfer = (Math.abs(diff) - 1.4) * 0.25 * Math.sign(diff);
                snowH[i] -= transfer;
                snowH[i + 1] += transfer;
              }
            }
          }

          if (pointer.inside && Math.hypot(pointer.vx, pointer.vy) > 60) {
            const pCol = Math.floor(pointer.x / COL_STEP);
            const surfaceY =
              pCol >= 0 && pCol < cols ? height - snowH[pCol] : height;
            if (pointer.y >= surfaceY - 26) {
              for (let off = -4; off <= 4; off++) {
                const c = pCol + off;
                if (c >= 0 && c < cols && snowH[c] > 1) {
                  const carve = Math.min(snowH[c], 3.5 * (1 - Math.abs(off) / 5));
                  snowH[c] -= carve;
                  if (puffs.length < 180 && Math.random() < 0.45) {
                    puffs.push({
                      x: c * COL_STEP,
                      y: height - snowH[c],
                      vx: pointer.vx * 0.15 + (Math.random() - 0.5) * 90,
                      vy: -(40 + Math.random() * 90),
                      life: 1,
                    });
                  }
                }
              }
            }
          }

          // Snow puffs
          for (let i = puffs.length - 1; i >= 0; i--) {
            const p = puffs[i];
            p.vy += 240 * dt;
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.life -= dt * 1.2;
            if (p.life <= 0) {
              puffs.splice(i, 1);
              continue;
            }
            ctx.fillStyle = `rgb(${palette.flake} / ${(p.life * palette.puffAlpha).toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
            ctx.fill();
          }

          let maxSnow = 0;
          for (let i = 0; i < cols; i++) {
            if (snowH[i] > maxSnow) maxSnow = snowH[i];
          }

          if (maxSnow > 0.3) {
            const grad = ctx.createLinearGradient(0, height - maxSnow, 0, height);
            grad.addColorStop(0, palette.snowTop);
            grad.addColorStop(1, palette.snowBottom);

            ctx.beginPath();
            ctx.moveTo(0, height);
            ctx.lineTo(0, height - snowH[0]);
            for (let i = 1; i < cols - 1; i++) {
              const x0 = i * COL_STEP;
              const y0 = height - snowH[i];
              const xm = (i + 0.5) * COL_STEP;
              const ym = height - (snowH[i] + snowH[i + 1]) * 0.5;
              ctx.quadraticCurveTo(x0, y0, xm, ym);
            }
            ctx.lineTo(width, height - snowH[cols - 1]);
            ctx.lineTo(width, height);
            ctx.closePath();
            ctx.fillStyle = grad;
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(0, height - snowH[0]);
            for (let i = 1; i < cols - 1; i++) {
              const x0 = i * COL_STEP;
              const y0 = height - snowH[i];
              const xm = (i + 0.5) * COL_STEP;
              const ym = height - (snowH[i] + snowH[i + 1]) * 0.5;
              ctx.quadraticCurveTo(x0, y0, xm, ym);
            }
            ctx.lineTo(width, height - snowH[cols - 1]);
            ctx.strokeStyle = palette.snowEdge;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      if (document.visibilityState === "visible") {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const start = () => {
      if (!rafId) {
        lastTs = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Poll lightly to wake loop when `shown` flips true
    const wakeInterval = window.setInterval(() => {
      const st = stateRef.current;
      const inGrace = !st.shown && st.hideAt > 0 && performance.now() < st.hideAt;
      if (st.visible && (st.shown || inGrace) && document.visibilityState === "visible") {
        start();
      }
    }, 120);

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        start();
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    if (stateRef.current.shown && stateRef.current.visible) start();

    return () => {
      window.clearInterval(wakeInterval);
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
});

