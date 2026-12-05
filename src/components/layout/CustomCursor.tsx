"use client";

import * as React from "react";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribeFinePointer(callback: () => void) {
  const mql = window.matchMedia(FINE_POINTER_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getFinePointerSnapshot() {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getFinePointerServerSnapshot() {
  return false;
}

type CursorMode = "hidden" | "default" | "exclusion" | "icon";

/**
 * Fluid velocity-stretched exclusion cursor & scrolling marquee pill matching Schbang live UI.
 * Active only on fine-pointer devices; automatically disables inside open native dialogs
 * and respects prefers-reduced-motion.
 */
export function CustomCursor() {
  const hasFinePointer = React.useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot
  );

  const [cursorText, setCursorText] = React.useState<string | null>(null);
  const [glassPill, setGlassPill] = React.useState(false);
  const [cursorIcon, setCursorIcon] = React.useState<string | null>(null);
  const [mode, setMode] = React.useState<CursorMode>("hidden");

  const orbOuterRef = React.useRef<HTMLDivElement>(null);
  const orbStretchRef = React.useRef<HTMLDivElement>(null);
  const pillRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!hasFinePointer) return;

    const html = document.documentElement;
    html.dataset.customCursor = "";

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let targetX = 0;
    let targetY = 0;
    let orbX = 0;
    let orbY = 0;
    let pillX = 0;
    let pillY = 0;
    let initialized = false;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!initialized) {
        orbX = pillX = targetX;
        orbY = pillY = targetY;
        initialized = true;
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('dialog[open], [data-cursor="native"]')) {
        setCursorText(null);
        setMode("hidden");
        return;
      }

      const textEl = target?.closest<HTMLElement>("[data-cursor-text]");
      const iconEl = target?.closest<HTMLElement>("[data-cursor-icon]");
      const exclusionEl = target?.closest<HTMLElement>('[data-cursor="exclusion"]');

      setCursorText(textEl?.dataset.cursorText ?? null);
      setGlassPill(Boolean(textEl && textEl.dataset.cursorStyle === "glass"));
      setCursorIcon(iconEl?.dataset.cursorIcon ?? null);
      setMode(iconEl ? "icon" : exclusionEl ? "exclusion" : "default");
    };

    const handleMouseLeave = () => {
      setCursorText(null);
      setMode("hidden");
    };

    const tick = () => {
      const orbLerp = reducedMotion ? 1 : 0.2;
      const pillLerp = reducedMotion ? 1 : 0.18;
      const dx = (targetX - orbX) * orbLerp;
      const dy = (targetY - orbY) * orbLerp;

      orbX += dx;
      orbY += dy;
      pillX += (targetX - pillX) * pillLerp;
      pillY += (targetY - pillY) * pillLerp;

      if (orbOuterRef.current) {
        orbOuterRef.current.style.transform = `translate3d(${orbX}px, ${orbY}px, 0)`;
      }

      if (orbStretchRef.current) {
        const stretch = Math.min(Math.hypot(dx, dy) / 60, 0.35);
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
        orbStretchRef.current.style.transform = `rotate(${angle}deg) scale(${1 + stretch}, ${
          1 - stretch / 2
        })`;
      }

      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${pillX}px, ${pillY}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      delete html.dataset.customCursor;
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [hasFinePointer]);

  if (!hasFinePointer) return null;

  const orbScale = mode === "hidden" ? 0 : mode === "icon" ? 1.7 : 0.2;

  return (
    <>
      <div
        ref={orbOuterRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[250] ${
          mode === "exclusion" ? "text-white mix-blend-exclusion" : "text-black"
        }`}
      >
        <div ref={orbStretchRef} className="absolute -top-6 -left-6 size-12">
          <div
            className="size-full rounded-full bg-current transition-[transform,opacity] duration-[250ms] ease-in-out"
            style={{
              transform: `scale(${orbScale})`,
              opacity: mode === "icon" ? 0.85 : 1,
            }}
          />
        </div>
        <span
          className={`absolute -top-[18px] -left-[18px] flex size-9 items-center justify-center text-base text-white transition-[opacity,transform] duration-300 ${
            mode === "icon" ? "scale-100 opacity-100" : "rotate-[10deg] scale-0 opacity-0"
          }`}
        >
          {cursorIcon}
        </span>
      </div>

      <div
        ref={pillRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[1010] transition-opacity duration-[250ms] ${
          cursorText ? "opacity-100" : "opacity-0"
        }`}
      >
        {glassPill ? (
          <div className="flex h-10 items-center whitespace-nowrap rounded-full border border-white/15 bg-white/20 px-5 text-sm font-medium text-white backdrop-blur-md">
            {cursorText}
          </div>
        ) : (
          <div className="flex w-[9vw] min-w-28 items-center overflow-hidden rounded-full border border-white/20 bg-black py-1">
            <div className="flex shrink-0">
              {Array.from({ length: 4 }, (_, idx) => (
                <span
                  key={idx}
                  className="mr-5 shrink-0 animate-scroll-text whitespace-nowrap py-2 text-base capitalize leading-[1.4] tracking-[1px] text-white min-[1440px]:text-sm"
                >
                  {cursorText}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
