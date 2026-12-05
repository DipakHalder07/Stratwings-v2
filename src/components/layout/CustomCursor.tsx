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
 * Zero-overhead video-only cursor pill ("Play Reel" over homepage Showreel and
 * frosted-glass "Close" over open ShowreelModal). Only runs rAF when hovering
 * [data-cursor-text] targets; native OS pointer everywhere else.
 */
export function CustomCursor() {
  const hasFinePointer = useHasFinePointer();

  const [cursorText, setCursorText] = React.useState<string | null>(null);
  const [glassPill, setGlassPill] = React.useState(false);

  const pillRef = React.useRef<HTMLDivElement>(null);
  const pointerPosRef = React.useRef({ x: 0, y: 0, initialized: false });

  // Global lightweight hover target tracking without keeping idle rAF alive
  React.useEffect(() => {
    if (!hasFinePointer) return;

    const html = document.documentElement;
    html.dataset.customCursor = "";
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
      pointerPosRef.current.x = e.clientX;
      pointerPosRef.current.y = e.clientY;
      pointerPosRef.current.initialized = true;
    };

    const handleMouseOver = (e: MouseEvent) => {
      syncFromTarget(e.target instanceof Element ? e.target : null);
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
      setCursorText(null);
      setGlassPill(false);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("click", handleClick, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      delete html.dataset.customCursor;
      cancelAnimationFrame(syncRafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("click", handleClick);
      document.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [hasFinePointer]);

  // Animate pill transform strictly while a video cursor pill is active
  React.useEffect(() => {
    if (!hasFinePointer || !cursorText) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pillX = pointerPosRef.current.x;
    let pillY = pointerPosRef.current.y;
    let rafId = 0;

    const tick = () => {
      const lerp = reducedMotion ? 1 : 0.22;
      pillX += (pointerPosRef.current.x - pillX) * lerp;
      pillY += (pointerPosRef.current.y - pillY) * lerp;

      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${pillX}px, ${pillY}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasFinePointer, cursorText]);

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
