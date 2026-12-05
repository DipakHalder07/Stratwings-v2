"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useReducedMotion } from "framer-motion";

const CHARS = ".:-+=*/0123456789AEFHIKLNTVXYZ";
const OPACITIES = [0.92, 0.62, 0.4, 0.22];

interface GridMetrics {
  x: number;
  y: number;
  cols: number;
  rows: number;
  cellW: number;
  cellH: number;
}

interface ParticleField {
  home: Float32Array;
  pos: Float32Array;
  vel: Float32Array;
  phase: Float32Array;
}

interface GlyphAtlas {
  canvas: HTMLCanvasElement;
  w: number;
  h: number;
  dpr: number;
}

interface RenderBuffers {
  count: Uint16Array;
  flung: Uint8Array;
}

function readCanvasData(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D) => void
): Uint8ClampedArray | null {
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  draw(ctx);
  return ctx.getImageData(0, 0, width, height).data;
}

function isLitPixel(data: Uint8ClampedArray, offset: number): boolean {
  return (data[offset + 3] * (data[offset] + data[offset + 1] + data[offset + 2])) / 765 > 127;
}

function applyRadialImpulse(
  field: ParticleField,
  gx: number,
  gy: number,
  radius: number,
  force: number
) {
  const { pos, vel } = field;
  for (let i = 0; i < pos.length; i += 2) {
    const dx = pos[i] - gx;
    const dy = pos[i + 1] - gy;
    const dist = Math.hypot(dx, dy);
    if (dist >= radius || dist === 0) continue;
    const impulse = (force * (1 - dist / radius) * (0.5 + Math.random())) / dist;
    vel[i] += dx * impulse;
    vel[i + 1] += dy * impulse;
  }
}

function stepField(field: ParticleField, dt: number, elapsed: number) {
  const { home, pos, vel, phase } = field;
  for (let i = 0, p = 0; i < pos.length; i += 2, p++) {
    const tx = home[i] + 0.22 * Math.sin(1.3 * elapsed + phase[p]);
    const ty = home[i + 1] + 0.22 * Math.cos(1.1 * elapsed + 1.7 * phase[p]);
    vel[i] += (55 * (tx - pos[i]) - 9 * vel[i]) * dt;
    vel[i + 1] += (55 * (ty - pos[i + 1]) - 9 * vel[i + 1]) * dt;
    pos[i] += vel[i] * dt;
    pos[i + 1] += vel[i + 1] * dt;
  }
}

function drawParticles(
  ctx: CanvasRenderingContext2D,
  grid: GridMetrics,
  atlas: GlyphAtlas,
  field: ParticleField,
  buffers: RenderBuffers,
  elapsed: number
) {
  const { home, pos } = field;
  const { count, flung } = buffers;
  count.fill(0);
  flung.fill(0);

  for (let i = 0; i < pos.length; i += 2) {
    const gx = Math.floor(pos[i]);
    const gy = Math.floor(pos[i + 1]);
    if (gx < 0 || gx >= grid.cols || gy < 0 || gy >= grid.rows) continue;
    const idx = gy * grid.cols + gx;
    count[idx]++;
    if (Math.abs(pos[i] - home[i]) + Math.abs(pos[i + 1] - home[i + 1]) > 1) {
      flung[idx] = 1;
    }
  }

  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  for (let r = 0; r < grid.rows; r++) {
    for (let c = 0; c < grid.cols; c++) {
      const idx = r * grid.cols + c;
      const density = count[idx] / 9;
      if (density < 0.2 && !flung[idx]) continue;

      const baseHash = (Math.imul(0x466f45d, c) ^ Math.imul(0x127409f, r)) >>> 0;
      const timeStep = Math.floor(elapsed / 1.8 + (baseHash % 1000) / 1000);
      const stepHash = Math.imul(baseHash ^ timeStep, 0x9e3779b1) >>> 0;
      const baseTier = density >= 0.85 ? 0 : density >= 0.55 ? 1 : density >= 0.35 ? 2 : 3;
      const tier = Math.min(OPACITIES.length - 1, baseTier + (stepHash % 4 === 0 ? 1 : 0));
      const glyphIndex = (stepHash >>> 2) % CHARS.length;

      ctx.globalAlpha = OPACITIES[tier];
      const dx = (grid.x + c * grid.cellW) * atlas.dpr;
      const dy = (grid.y + r * grid.cellH) * atlas.dpr;
      ctx.drawImage(
        atlas.canvas,
        glyphIndex * atlas.w,
        0,
        atlas.w,
        atlas.h,
        dx,
        dy,
        atlas.w,
        atlas.h
      );
    }
  }
  ctx.globalAlpha = 1;
}

/**
 * Interactive Schbang-matched ASCII particle canvas wordmark in the sticky dark footer.
 * Uses a 3x3 sub-cell spring field over a geometric Sora 300 glyph atlas with organic
 * drift, pointer wave scatter, click burst before routing to /contact, and reduced-motion safety.
 */
export function FooterWordmarkArt() {
  const router = useRouter();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const linkRef = React.useRef<HTMLAnchorElement>(null);
  const measureRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  const simRef = React.useRef<{ grid: GridMetrics; field: ParticleField } | null>(null);
  const lastPointerRef = React.useRef<{ x: number; y: number; at: number } | null>(null);
  const burstUntilRef = React.useRef<number>(0);
  const navTimerRef = React.useRef<number>(0);

  const [canvasReady, setCanvasReady] = React.useState(false);

  React.useEffect(() => {
    const measureEl = measureRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!measureEl || !canvas || !ctx) return;

    let cancelled = false;
    let rafId = 0;
    let isVisible = false;
    let lastTs = 0;
    let lastIdleDraw = 0;
    let elapsed = 0;
    let maskImg: HTMLImageElement | null = null;
    let maskBounds: { x: number; y: number; w: number; h: number } | null = null;
    let atlas: GlyphAtlas | null = null;
    let buffers: RenderBuffers | null = null;

    const render = () => {
      const sim = simRef.current;
      if (sim && atlas && buffers) {
        drawParticles(ctx, sim.grid, atlas, sim.field, buffers, elapsed);
      }
    };

    const rebuild = () => {
      const canvasRect = canvas.getBoundingClientRect();
      const targetRect = measureEl.getBoundingClientRect();
      if (!canvasRect.width || !targetRect.width || !maskImg || !maskBounds) return;

      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      const targetBox = {
        x: targetRect.left - canvasRect.left,
        y: targetRect.top - canvasRect.top,
        w: targetRect.width,
        h: targetRect.height,
      };

      const fullScaleW = targetBox.w / maskBounds.w;
      const fullScaleH = (fullScaleW * maskImg.naturalHeight) / maskImg.naturalWidth;
      const destBox = {
        x: targetBox.x - maskBounds.x * fullScaleW,
        y: targetBox.y + targetBox.h / 2 - (maskBounds.y + maskBounds.h / 2) * fullScaleH,
        w: fullScaleW,
        h: fullScaleH,
      };

      const cellW = Math.max(4, Math.round(targetBox.w / 110));
      const cellH = 1.25 * cellW;
      const ox = (targetBox.x % cellW) - cellW;
      const oy = (targetBox.y % cellH) - cellH;
      const grid: GridMetrics = {
        x: ox,
        y: oy,
        cols: Math.ceil((canvasRect.width - ox) / cellW),
        rows: Math.ceil((canvasRect.height - oy) / cellH),
        cellW,
        cellH,
      };

      canvas.width = Math.round(canvasRect.width * dpr);
      canvas.height = Math.round(canvasRect.height * dpr);

      const fontFamily = getComputedStyle(canvas).fontFamily || "Sora, sans-serif";
      const atlasCellW = Math.ceil(grid.cellW * dpr);
      const atlasCellH = Math.ceil(grid.cellH * dpr);
      const atlasCanvas = document.createElement("canvas");
      atlasCanvas.width = atlasCellW * CHARS.length;
      atlasCanvas.height = atlasCellH;
      const aCtx = atlasCanvas.getContext("2d");
      if (aCtx) {
        aCtx.font = `300 ${Math.round(0.62 * grid.cellH * dpr)}px ${fontFamily}`;
        aCtx.fillStyle = "#ffffff";
        aCtx.textAlign = "center";
        aCtx.textBaseline = "middle";
        [...CHARS].forEach((ch, idx) => {
          aCtx.fillText(ch, idx * atlasCellW + atlasCellW / 2, atlasCellH / 2);
        });
      }
      atlas = { canvas: atlasCanvas, w: atlasCellW, h: atlasCellH, dpr };

      // Sample 3x3 sub-pixels per cell from the clean "StratWings" raster mask
      const sampleW = 3 * grid.cols;
      const sampleH = 3 * grid.rows;
      const sx = 3 / grid.cellW;
      const sy = 3 / grid.cellH;
      const samplePixels = readCanvasData(sampleW, sampleH, (sCtx) => {
        sCtx.drawImage(
          maskImg!,
          (destBox.x - grid.x) * sx,
          (destBox.y - grid.y) * sy,
          destBox.w * sx,
          destBox.h * sy
        );
      });

      const homes: number[] = [];
      if (samplePixels) {
        for (let r = 0; r < sampleH; r++) {
          for (let c = 0; c < sampleW; c++) {
            if (isLitPixel(samplePixels, (r * sampleW + c) * 4)) {
              homes.push((c + 0.5) / 3, (r + 0.5) / 3);
            }
          }
        }
      }

      const homeArr = Float32Array.from(homes);
      const phaseArr = new Float32Array(homeArr.length / 2);
      for (let i = 0; i < phaseArr.length; i++) {
        phaseArr[i] = Math.random() * Math.PI * 2;
      }

      simRef.current = {
        grid,
        field: {
          home: homeArr,
          pos: homeArr.slice(),
          vel: new Float32Array(homeArr.length),
          phase: phaseArr,
        },
      };
      buffers = {
        count: new Uint16Array(grid.cols * grid.rows),
        flung: new Uint8Array(grid.cols * grid.rows),
      };
      render();
    };

    const tick = (now: number) => {
      if (!isVisible || prefersReducedMotion || document.hidden) {
        rafId = 0;
        return;
      }

      const inActiveBurst = now < burstUntilRef.current;
      const dt = Math.min(0.033, (now - lastTs) / 1000);
      lastTs = now;

      if (inActiveBurst) {
        elapsed += dt;
        if (simRef.current) {
          stepField(simRef.current.field, dt, elapsed);
        }
        render();
        lastIdleDraw = now;
      } else if (now - lastIdleDraw >= 180) {
        elapsed += (now - lastIdleDraw) / 1000;
        render();
        lastIdleDraw = now;
      }

      rafId = requestAnimationFrame(tick);
    };

    const startOrStopLoop = () => {
      const shouldRun = isVisible && !prefersReducedMotion && !document.hidden;
      if (shouldRun && !rafId) {
        lastTs = performance.now();
        lastIdleDraw = lastTs;
        rafId = requestAnimationFrame(tick);
      } else if (!shouldRun && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    // Build crisp geometric Sora wordmark mask after webfont loads
    document.fonts?.ready.then(() => {
      if (cancelled) return;

      const rasterW = 1600;
      const rasterH = 380;
      const off = document.createElement("canvas");
      off.width = rasterW;
      off.height = rasterH;
      const oCtx = off.getContext("2d");
      if (!oCtx) return;

      const soraFamily =
        getComputedStyle(document.body).fontFamily || "Sora, sans-serif";
      oCtx.clearRect(0, 0, rasterW, rasterH);
      oCtx.fillStyle = "#ffffff";
      oCtx.textAlign = "center";
      oCtx.textBaseline = "middle";
      oCtx.font = `800 220px ${soraFamily}`;
      oCtx.fillText("StratWings", rasterW / 2, rasterH * 0.48);

      const img = new window.Image();
      img.onload = () => {
        if (cancelled) return;
        maskImg = img;

        const bW = 400;
        const bH = Math.max(1, Math.round((400 * img.naturalHeight) / img.naturalWidth));
        const bPixels = readCanvasData(bW, bH, (bCtx) =>
          bCtx.drawImage(img, 0, 0, bW, bH)
        );
        let minX = bW;
        let minY = bH;
        let maxX = -1;
        let maxY = -1;
        if (bPixels) {
          for (let y = 0; y < bH; y++) {
            for (let x = 0; x < bW; x++) {
              if (isLitPixel(bPixels, (y * bW + x) * 4)) {
                minX = Math.min(minX, x);
                maxX = Math.max(maxX, x);
                minY = Math.min(minY, y);
                maxY = Math.max(maxY, y);
              }
            }
          }
        }
        maskBounds =
          maxX < 0
            ? { x: 0, y: 0, w: 1, h: 1 }
            : {
                x: minX / bW,
                y: minY / bH,
                w: (maxX + 1 - minX) / bW,
                h: (maxY + 1 - minY) / bH,
              };

        rebuild();
        setCanvasReady(true);
        startOrStopLoop();
      };
      img.src = off.toDataURL("image/png");
    });

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        startOrStopLoop();
      },
      { threshold: 0.02 }
    );
    visibilityObserver.observe(canvas);

    const resizeObserver = new ResizeObserver(() => {
      rebuild();
      startOrStopLoop();
    });
    resizeObserver.observe(measureEl);
    resizeObserver.observe(canvas);
    document.addEventListener("visibilitychange", startOrStopLoop);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", startOrStopLoop);
    };
  }, [prefersReducedMotion]);

  React.useEffect(() => {
    return () => {
      window.clearTimeout(navTimerRef.current);
    };
  }, []);

  const toGridCoords = (e: React.MouseEvent | React.PointerEvent) => {
    const sim = simRef.current;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!sim || !rect) return null;
    return {
      x: (e.clientX - rect.left - sim.grid.x) / sim.grid.cellW,
      y: (e.clientY - rect.top - sim.grid.y) / sim.grid.cellH,
    };
  };

  return (
    <>
      <Link
        ref={linkRef}
        href="/contact"
        data-cursor-text="Contact Us"
        aria-label="Contact Us"
        onClick={(e) => {
          if (
            prefersReducedMotion ||
            e.detail === 0 ||
            e.button !== 0 ||
            e.metaKey ||
            e.ctrlKey ||
            e.shiftKey ||
            e.altKey
          ) {
            return;
          }
          e.preventDefault();
          const sim = simRef.current;
          const pt = toGridCoords(e);
          if (sim && pt) {
            burstUntilRef.current = performance.now() + 1800;
            applyRadialImpulse(sim.field, pt.x, pt.y, 24, 200);
          }
          if (!navTimerRef.current) {
            navTimerRef.current = window.setTimeout(() => {
              navTimerRef.current = 0;
              router.push("/contact");
            }, 600);
          }
        }}
        onPointerMove={(e) => {
          const sim = simRef.current;
          const pt = toGridCoords(e);
          if (prefersReducedMotion || !sim || !pt) return;
          const prev = lastPointerRef.current;
          lastPointerRef.current = { ...pt, at: e.timeStamp };
          if (!prev || e.timeStamp - prev.at > 100) return;
          const speed =
            Math.hypot(pt.x - prev.x, pt.y - prev.y) /
            Math.max(0.008, (e.timeStamp - prev.at) / 1000);
          burstUntilRef.current = performance.now() + 1400;
          applyRadialImpulse(sim.field, pt.x, pt.y, 6, 0.4 * Math.min(speed, 300));
        }}
        onPointerLeave={() => {
          lastPointerRef.current = null;
        }}
        className="block touch-pan-y select-none"
      >
        <div
          ref={measureRef}
          aria-hidden="true"
          className={`flex aspect-[1080/274] w-full items-center justify-center ${
            canvasReady ? "opacity-0" : "opacity-100"
          }`}
        >
          <span className="font-display text-[clamp(2.8rem,11.5vw,10.5rem)] font-extrabold leading-none tracking-[-0.04em] text-white">
            StratWings
          </span>
        </div>
      </Link>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full"
      />
    </>
  );
}
