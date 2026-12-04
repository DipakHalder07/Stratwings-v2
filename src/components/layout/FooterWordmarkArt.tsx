"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";

// 7-row crisp pixel bitmap mask spelling "STRATWINGS"
const LETTER_MASKS: Record<string, string[]> = {
  S: [" 11111 ", "11   11", "11     ", " 11111 ", "     11", "11   11", " 11111 "],
  T: ["1111111", "   11  ", "   11  ", "   11  ", "   11  ", "   11  ", "   11  "],
  R: ["111111 ", "11   11", "11   11", "111111 ", "11  11 ", "11   11", "11   11"],
  A: ["  111  ", " 11 11 ", "11   11", "1111111", "11   11", "11   11", "11   11"],
  W: ["11   11", "11   11", "11   11", "11 1 11", "1111111", "111 111", "11   11"],
  I: ["11111", "  11 ", "  11 ", "  11 ", "  11 ", "  11 ", "11111"],
  N: ["11   11", "111  11", "1111 11", "11 1111", "11  111", "11   11", "11   11"],
  G: [" 11111 ", "11   11", "11     ", "11  111", "11   11", "11   11", " 11111 "],
};

const WORD = "STRATWINGS";
const GLYPHS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ*+:-";

function buildMaskGrid(): boolean[][] {
  const rows: boolean[][] = Array.from({ length: 7 }, () => []);
  WORD.split("").forEach((ch, idx) => {
    const mask = LETTER_MASKS[ch];
    if (!mask) return;
    for (let r = 0; r < 7; r++) {
      for (const bit of mask[r]) {
        rows[r].push(bit === "1");
      }
      if (idx < WORD.length - 1) {
        rows[r].push(false, false);
      }
    }
  });
  return rows;
}

const MASK_GRID = buildMaskGrid();

function renderMatrixLines(seed: number): string {
  return MASK_GRID.map((row, rIdx) =>
    row
      .map((lit, cIdx) => {
        if (!lit) return " ";
        // Deterministic pseudo-random glyph selection per frame & cell
        const hash = Math.abs((rIdx * 37 + cIdx * 19 + seed * 13 + ((rIdx + cIdx) % 7) * 5) % GLYPHS.length);
        return GLYPHS[hash];
      })
      .join("")
  ).join("\n");
}

/**
 * Living kinetic character-matrix wordmark centerpiece for the dark Stratwings footer.
 * Gently shimmers alphanumeric characters in real time and responds to pointer hover;
 * renders cleanly static under prefers-reduced-motion.
 */
export function FooterWordmarkArt() {
  const prefersReducedMotion = useReducedMotion();
  const [tick, setTick] = React.useState(0);
  const [spotlightX, setSpotlightX] = React.useState(50);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const isVisibleRef = React.useRef(false);

  React.useEffect(() => {
    if (prefersReducedMotion) return;

    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);

    const interval = window.setInterval(() => {
      if (isVisibleRef.current) {
        setTick((prev) => (prev + 1) % 1000);
      }
    }, 240);

    return () => {
      observer.disconnect();
      window.clearInterval(interval);
    };
  }, [prefersReducedMotion]);

  const matrixText = React.useMemo(() => renderMatrixLines(tick), [tick]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      onMouseMove={(event) => {
        if (prefersReducedMotion) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const pct = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
        setSpotlightX(pct);
      }}
      className="relative overflow-hidden py-8 sm:py-12 select-none"
    >
      {/* Pointer-following subtle Signal Orange aura */}
      <div
        className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300"
        style={{
          background: `radial-gradient(380px circle at ${spotlightX}% 50%, rgba(255, 77, 28, 0.24), transparent 72%)`,
        }}
      />

      {/* Desktop & Tablet living shimmer matrix */}
      <pre className="relative z-10 hidden overflow-hidden text-center font-mono text-[clamp(0.42rem,1.22vw,1.08rem)] font-bold leading-[1.18] tracking-[0.06em] text-on-dark/80 sm:block">
        {matrixText}
      </pre>

      {/* Mobile crisp oversized editorial wordmark */}
      <div className="relative z-10 text-center font-display text-[clamp(3.1rem,15vw,4.8rem)] font-extrabold leading-[0.88] tracking-[-0.055em] text-on-dark/85 sm:hidden">
        STRATWINGS
        <span className="text-accent">.</span>
      </div>
    </div>
  );
}
