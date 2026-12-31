"use client";

import * as React from "react";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const EXIT_DURATION_MS = 450;

type ArrowDirection = "prev" | "next";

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
 * Contextual floating cursor:
 * 1) Marquee pill (`z-[1010]`) over `[data-cursor-text]` targets
 *    ("Play Reel", "Close", "View More", "View Trending Story", "Contact Us")
 * 2) Velocity-squish arrow circle (`z-[250]`, `←` / `→`) over `[data-cursor-arrow]`
 *    zones (left/right halves of Partners carousel), keeping native OS pointer everywhere else.
 * Both layers smoothly fade out (`opacity-0` + gentle scale settle) whenever the
 * pointer leaves, window blurs, or the target scrolls out from under the cursor.
 */
export function CustomCursor() {
  const hasFinePointer = useHasFinePointer();

  const [isPillActive, setIsPillActive] = React.useState(false);
  const [isPillExiting, setIsPillExiting] = React.useState(false);
  const [displayText, setDisplayText] = React.useState<string>("");
  const [displayGlass, setDisplayGlass] = React.useState(false);

  const [arrowDir, setArrowDir] = React.useState<ArrowDirection | null>(null);
  const [isArrowExiting, setIsArrowExiting] = React.useState(false);
  const [arrowDisplayDir, setArrowDisplayDir] = React.useState<ArrowDirection>("next");

  const pillRef = React.useRef<HTMLDivElement>(null);
  const arrowWrapRef = React.useRef<HTMLDivElement>(null);
  const arrowSquishRef = React.useRef<HTMLDivElement>(null);
  const pointerPosRef = React.useRef({ x: 0, y: 0, initialized: false });
  const pillExitTimerRef = React.useRef<number>(0);
  const arrowExitTimerRef = React.useRef<number>(0);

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
      const arrowEl =
        suppressed || textEl ? null : target.closest<HTMLElement>("[data-cursor-arrow]");

      const nextText = textEl?.dataset.cursorText ?? null;
      const nextArrow = (arrowEl?.dataset.cursorArrow as ArrowDirection | undefined) ?? null;

      window.clearTimeout(pillExitTimerRef.current);
      if (nextText) {
        setDisplayText(nextText);
        setDisplayGlass(Boolean(textEl && textEl.dataset.cursorStyle === "glass"));
        setIsPillExiting(false);
        setIsPillActive(true);
      } else {
        setIsPillActive((wasActive) => {
          if (!wasActive) return false;
          setIsPillExiting(true);
          pillExitTimerRef.current = window.setTimeout(() => {
            setIsPillExiting(false);
          }, EXIT_DURATION_MS);
          return false;
        });
      }

      window.clearTimeout(arrowExitTimerRef.current);
      if (nextArrow === "prev" || nextArrow === "next") {
        setArrowDisplayDir(nextArrow);
        setIsArrowExiting(false);
        setArrowDir(nextArrow);
      } else {
        setArrowDir((wasDir) => {
          if (!wasDir) return null;
          setIsArrowExiting(true);
          arrowExitTimerRef.current = window.setTimeout(() => {
            setIsArrowExiting(false);
          }, EXIT_DURATION_MS);
          return null;
        });
      }
    };

    const reevaluateAtPointer = () => {
      cancelAnimationFrame(syncRafId);
      syncRafId = requestAnimationFrame(() => {
        const pos = pointerPosRef.current;
        if (!pos.initialized) return;
        syncFromTarget(document.elementFromPoint(pos.x, pos.y));
      });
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

    const handleMouseLeave = () => {
      syncFromTarget(null);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("click", reevaluateAtPointer, { passive: true });
    window.addEventListener("scroll", reevaluateAtPointer, { passive: true });
    window.addEventListener("blur", handleMouseLeave);
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      delete html.dataset.customCursor;
      cancelAnimationFrame(syncRafId);
      window.clearTimeout(pillExitTimerRef.current);
      window.clearTimeout(arrowExitTimerRef.current);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("click", reevaluateAtPointer);
      window.removeEventListener("scroll", reevaluateAtPointer);
      window.removeEventListener("blur", handleMouseLeave);
      document.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [hasFinePointer]);

  const keepLoopRunning =
    isPillActive || isPillExiting || Boolean(arrowDir) || isArrowExiting;

  React.useEffect(() => {
    if (!hasFinePointer || !keepLoopRunning) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cursorX = pointerPosRef.current.x;
    let cursorY = pointerPosRef.current.y;
    let rafId = 0;

    if (pointerPosRef.current.initialized) {
      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
      }
      if (arrowWrapRef.current) {
        arrowWrapRef.current.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
      }
    }

    const tick = () => {
      const targetX = pointerPosRef.current.x;
      const targetY = pointerPosRef.current.y;
      const lerp = reducedMotion ? 1 : 0.24;
      const vx = (targetX - cursorX) * lerp;
      const vy = (targetY - cursorY) * lerp;
      cursorX += vx;
      cursorY += vy;

      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
      }

      if (arrowWrapRef.current) {
        arrowWrapRef.current.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
      }

      if (arrowSquishRef.current) {
        if (reducedMotion) {
          arrowSquishRef.current.style.transform = "rotate(0deg) scale(1, 1)";
        } else {
          const speed = Math.hypot(vx, vy);
          const squeeze = Math.min(0.18, speed * 0.008);
          const angle = speed > 0.2 ? Math.atan2(vy, vx) * (180 / Math.PI) : 0;
          arrowSquishRef.current.style.transform = `rotate(${angle.toFixed(2)}deg) scale(${(
            1 + squeeze
          ).toFixed(4)}, ${(1 - squeeze * 0.5).toFixed(4)})`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasFinePointer, keepLoopRunning]);

  if (!hasFinePointer) return null;

  return (
    <>
      {/* Layer 1: Velocity-squish Left/Right Arrow Circle with gradual fade & scale */}
      <div
        ref={arrowWrapRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[250] text-[#0B0B0E] will-change-transform dark:text-[#2257EB]"
      >
        <div ref={arrowSquishRef} className="absolute -top-6 -left-6 size-12">
          <div
            className={`size-full rounded-full bg-current transition-[opacity,scale] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              arrowDir ? "scale-[1.7] opacity-90" : "scale-[0.4] opacity-0"
            }`}
          />
        </div>
        <span
          className={`absolute -top-[18px] -left-[18px] flex size-9 items-center justify-center text-base font-medium text-white transition-[opacity,scale,rotate] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            arrowDir
              ? "rotate-0 scale-100 opacity-100"
              : "rotate-[10deg] scale-[0.4] opacity-0"
          }`}
        >
          {arrowDisplayDir === "prev" ? "←" : "→"}
        </span>
      </div>

      {/* Layer 2: Floating Marquee Pill & Glass Close Pill with gradual fade & scale */}
      <div
        ref={pillRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[1010] will-change-transform"
      >
        <div
          className={`transition-[opacity,scale] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isPillActive ? "scale-100 opacity-100" : "scale-[0.65] opacity-0"
          }`}
        >
          {displayGlass ? (
            <div className="flex h-10 items-center whitespace-nowrap rounded-full border border-white/15 bg-white/20 px-5 text-sm font-medium text-white backdrop-blur-md">
              {displayText}
            </div>
          ) : (
            <div className="flex w-[10vw] min-w-32 items-center overflow-hidden rounded-full bg-black py-1 dark:bg-[#2257EB] dark:ring-1 dark:ring-white/20">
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
    </>
  );
}
