"use client";

import * as React from "react";
import { useThemeMode } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/utils";

type VaporPhase = "still" | "in" | "out";

const HERO_PHRASES: readonly [string, string][] = [
  ["Digital marketing & films", "for brands ready to soar."],
  ["Reels, CGI & brand films", "engineered for retention."],
  ["Websites, SEO & paid ads", "built to convert leads."],
  ["Strategy, shoots & scale", "all under one studio roof."],
];

function seededNoise(n: number): number {
  const v = 43758.5453 * Math.sin(12.9898 * n);
  return v - Math.floor(v);
}

function getPhaseDurationMs(lines: readonly [string, string]): number {
  return 26 * lines.join("").length + 140 + 900;
}

function blueGradientHex(t: number, isDark: boolean): string {
  // Smooth horizontal gradient from deep Stratwings royal blue to bright azure (lifted in dark mode for crisp contrast)
  const clamped = Math.max(0, Math.min(1, t));
  if (isDark) {
    const r = Math.round(96 + (147 - 96) * clamped);
    const g = Math.round(165 + (197 - 165) * clamped);
    const b = Math.round(250 + (253 - 250) * clamped);
    return `rgb(${r} ${g} ${b})`;
  }
  const r = Math.round(29 + (59 - 29) * clamped);
  const g = Math.round(78 + (130 - 78) * clamped);
  const b = Math.round(216 + (246 - 216) * clamped);
  return `rgb(${r} ${g} ${b})`;
}

function VaporLines({
  lines,
  phase,
  isDark,
}: {
  lines: readonly [string, string];
  phase: VaporPhase;
  isDark: boolean;
}) {
  let charIndex = 0;

  return (
    <>
      {lines.map((line, lineIdx) => {
        const lineLen = Math.max(1, line.replace(/\s+/g, "").length - 1);
        let lineCharPos = 0;

        return (
          <span
            key={`${lineIdx}-${line}`}
            className="block text-balance"
          >
            {line.split(" ").map((word, wordIdx) => (
              <React.Fragment key={`${wordIdx}-${word}`}>
                {wordIdx > 0 ? " " : null}
                <span className="inline-block whitespace-nowrap">
                  {[...word].map((ch) => {
                    const idx = charIndex++;
                    const posInLine = lineCharPos++;
                    const colorStyle =
                      lineIdx === 1
                        ? { color: blueGradientHex(posInLine / lineLen, isDark) }
                        : undefined;
                    const animStyle =
                      phase === "still"
                        ? undefined
                        : ({
                            "--vapor-x": `${((seededNoise(idx + 1) - 0.5) * 0.5).toFixed(2)}em`,
                            "--vapor-drift-x": `${(0.1 + 0.5 * seededNoise(idx + 7)).toFixed(2)}em`,
                            "--vapor-drift-y": `${(-0.35 - 0.55 * seededNoise(idx + 13)).toFixed(2)}em`,
                            animationDuration: "900ms",
                            animationDelay: `${Math.round(26 * idx + 140 * seededNoise(idx + 3))}ms`,
                          } as React.CSSProperties);
                    const style =
                      colorStyle || animStyle
                        ? ({ ...colorStyle, ...animStyle } as React.CSSProperties)
                        : undefined;

                    return (
                      <span
                        key={idx}
                        className={cn(
                          "inline-block",
                          phase === "in" && "vapor-in",
                          phase === "out" && "vapor-out"
                        )}
                        style={style}
                      >
                        {ch}
                      </span>
                    );
                  })}
                </span>
              </React.Fragment>
            ))}
          </span>
        );
      })}
    </>
  );
}

export function HeroVaporTitle() {
  const isDark = useThemeMode() === "dark";
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const [phraseIdx, setPhraseIdx] = React.useState(0);
  const [phase, setPhase] = React.useState<VaporPhase>("still");

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = headingRef.current;
    if (!el) return;

    let inView = true;
    let timerId = 0;
    let currentIdx = 0;

    const io = new IntersectionObserver(([entry]) => {
      inView = Boolean(entry?.isIntersecting);
    });
    io.observe(el);

    const getLines = (i: number) => HERO_PHRASES[i % HERO_PHRASES.length] ?? HERO_PHRASES[0];

    const scheduleCycle = () => {
      timerId = window.setTimeout(() => {
        if (!inView || document.visibilityState !== "visible") {
          scheduleCycle();
          return;
        }
        setPhase("out");
        timerId = window.setTimeout(() => {
          currentIdx = (currentIdx + 1) % HERO_PHRASES.length;
          setPhraseIdx(currentIdx);
          setPhase("in");
          timerId = window.setTimeout(() => {
            setPhase("still");
            scheduleCycle();
          }, getPhaseDurationMs(getLines(currentIdx)));
        }, getPhaseDurationMs(getLines(currentIdx)));
      }, 2600);
    };

    scheduleCycle();

    return () => {
      window.clearTimeout(timerId);
      io.disconnect();
    };
  }, []);

  const activeLines = HERO_PHRASES[phraseIdx] ?? HERO_PHRASES[0];

  return (
    <h1
      ref={headingRef}
      data-vapor-phase={phase}
      className="font-display text-[36px] font-medium leading-[1.08] tracking-[-0.035em] text-[#0E0E11] sm:text-[46px] lg:text-[54px]"
    >
      <span className="sr-only">
        Digital marketing &amp; films for brands ready to soar.
      </span>
      <span aria-hidden="true" className="grid">
        {HERO_PHRASES.map((lines) => (
          <span
            key={lines.join(" ")}
            className="invisible col-start-1 row-start-1 select-none"
          >
            <VaporLines lines={lines} phase="still" isDark={isDark} />
          </span>
        ))}
        <span key={phraseIdx} className="col-start-1 row-start-1">
          <VaporLines lines={activeLines} phase={phase} isDark={isDark} />
        </span>
      </span>
    </h1>
  );
}

