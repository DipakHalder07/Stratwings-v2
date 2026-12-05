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

export function useHasFinePointer(): boolean {
  return React.useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot
  );
}

/**
 * Minimal scrolling/glass pill cursor shown strictly over video targets ([data-cursor-text]).
 * Shows "Play Reel" on the homepage Showreel and frosted-glass "Close" over the open cinema modal,
 * while keeping the native system pointer everywhere else with zero cursor dot.
 */
export function CustomCursor() {
  const hasFinePointer = useHasFinePointer();

  const [cursorText, setCursorText] = React.useState<string | null>(null);
  const [glassPill, setGlassPill] = React.useState(false);
  const pillRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!hasFinePointer) return;

    const html = document.documentElement;
    html.dataset.customCursor = "";

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let targetX = 0;
    let targetY = 0;
    let pillX = 0;
    let pillY = 0;
    let initialized = false;
    let rafId = 0;
    let syncRafId = 0;

    const syncFromTarget = (target: Element | null) => {
      if (!target || target.closest('dialog[open], [data-cursor="native"]')) {
        setCursorText(null);
        setGlassPill(false);
        return;
      }
      const textEl = target.closest<HTMLElement>("[data-cursor-text]");
      setCursorText(textEl?.dataset.cursorText ?? null);
      setGlassPill(Boolean(textEl && textEl.dataset.cursorStyle === "glass"));
    };

    const handlePointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!initialized) {
        pillX = targetX;
        pillY = targetY;
        initialized = true;
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      syncFromTarget(e.target instanceof Element ? e.target : null);
    };

    const handleClick = () => {
      cancelAnimationFrame(syncRafId);
      syncRafId = requestAnimationFrame(() => {
        if (!initialized) return;
        syncFromTarget(document.elementFromPoint(targetX, targetY));
      });
    };

    const handleMouseLeave = () => {
      setCursorText(null);
      setGlassPill(false);
    };

    const tick = () => {
      const pillLerp = reducedMotion ? 1 : 0.18;
      pillX += (targetX - pillX) * pillLerp;
      pillY += (targetY - pillY) * pillLerp;

      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${pillX}px, ${pillY}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("click", handleClick, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      delete html.dataset.customCursor;
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(syncRafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("click", handleClick);
      document.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [hasFinePointer]);

  if (!hasFinePointer) return null;

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[1010] transition-opacity duration-200 ${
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
  );
}
