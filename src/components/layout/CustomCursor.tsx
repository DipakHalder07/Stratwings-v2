"use client";

import * as React from "react";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const EXIT_DURATION_MS = 220;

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
 * Floating pill cursor active exclusively over `[data-cursor-text]` targets
 * ("Play Reel", "Close", "View More", "View Trending Story").
 * Uses scale+fade enter/exit while retaining the exiting label & pointer follow
 * during the 220ms exit animation, with 0% idle rAF overhead when inactive.
 */
export function CustomCursor() {
  const hasFinePointer = useHasFinePointer();

  const [isActive, setIsActive] = React.useState(false);
  const [isAnimatingOut, setIsAnimatingOut] = React.useState(false);
  const [displayText, setDisplayText] = React.useState<string>("");
  const [displayGlass, setDisplayGlass] = React.useState(false);

  const pillRef = React.useRef<HTMLDivElement>(null);
  const pointerPosRef = React.useRef({ x: 0, y: 0, initialized: false });
  const exitTimerRef = React.useRef<number>(0);

  React.useEffect(() => {
    if (!hasFinePointer) return;

    const html = document.documentElement;
    html.dataset.customCursor = "";
    let syncRafId = 0;

    const syncFromTarget = (target: Element | null, x?: number, y?: number) => {
      if (typeof x === "number" && typeof y === "number") {
        pointerPosRef.current.x = x;
        pointerPosRef.current.y = y;
        pointerPosRef.current.initialized = true;
      }

      const suppressed = !target || target.closest('dialog[open], [data-cursor="native"]');
      const textEl = suppressed ? null : target.closest<HTMLElement>("[data-cursor-text]");
      const nextText = textEl?.dataset.cursorText ?? null;

      window.clearTimeout(exitTimerRef.current);

      if (nextText) {
        setDisplayText(nextText);
        setDisplayGlass(Boolean(textEl && textEl.dataset.cursorStyle === "glass"));
        setIsAnimatingOut(false);
        setIsActive(true);
      } else {
        setIsActive((wasActive) => {
          if (!wasActive) return false;
          setIsAnimatingOut(true);
          exitTimerRef.current = window.setTimeout(() => {
            setIsAnimatingOut(false);
          }, EXIT_DURATION_MS);
          return false;
        });
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerPosRef.current.x = e.clientX;
      pointerPosRef.current.y = e.clientY;
      pointerPosRef.current.initialized = true;
    };

    const handleMouseOver = (e: MouseEvent) => {
      syncFromTarget(
        e.target instanceof Element ? e.target : null,
        e.clientX,
        e.clientY
      );
    };

    const handleClick = () => {
      cancelAnimationFrame(syncRafId);
      syncRafId = requestAnimationFrame(() => {
        const pos = pointerPosRef.current;
        if (!pos.initialized) return;
        syncFromTarget(document.elementFromPoint(pos.x, pos.y));
      });
    };

    const handleMouseLeave = () => {
      syncFromTarget(null);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("click", handleClick, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      delete html.dataset.customCursor;
      cancelAnimationFrame(syncRafId);
      window.clearTimeout(exitTimerRef.current);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("click", handleClick);
      document.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [hasFinePointer]);

  const keepLoopRunning = isActive || isAnimatingOut;

  // Keep rAF following pointer during active hover AND the 220ms exit glide
  React.useEffect(() => {
    if (!hasFinePointer || !keepLoopRunning) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pillX = pointerPosRef.current.x;
    let pillY = pointerPosRef.current.y;
    let rafId = 0;

    if (pillRef.current && pointerPosRef.current.initialized) {
      pillRef.current.style.transform = `translate3d(${pillX}px, ${pillY}px, 0) translate(-50%, -50%)`;
    }

    const tick = () => {
      const lerp = reducedMotion ? 1 : 0.24;
      pillX += (pointerPosRef.current.x - pillX) * lerp;
      pillY += (pointerPosRef.current.y - pillY) * lerp;

      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${pillX}px, ${pillY}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasFinePointer, keepLoopRunning]);

  if (!hasFinePointer) return null;

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[1010] will-change-transform"
    >
      <div
        className={`transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isActive ? "scale-100 opacity-100" : "scale-[0.55] opacity-0"
        }`}
      >
        {displayGlass ? (
          <div className="flex h-10 items-center whitespace-nowrap rounded-full border border-white/15 bg-white/20 px-5 text-sm font-medium text-white backdrop-blur-md">
            {displayText}
          </div>
        ) : (
          <div className="flex w-[10vw] min-w-32 items-center overflow-hidden rounded-full border border-white/20 bg-black py-1">
            <div className="flex shrink-0">
              {Array.from({ length: 4 }, (_, idx) => (
                <span
                  key={idx}
                  className="mr-5 shrink-0 animate-scroll-text whitespace-nowrap py-2 text-base capitalize leading-[1.4] tracking-[1px] text-white min-[1440px]:text-sm"
                >
                  {displayText}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
