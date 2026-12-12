"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { getGsap } from "@/lib/gsap";

export interface TransitionSourceRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface StartTransitionArgs {
  href: string;
  posterSrc: string;
  rect: TransitionSourceRect;
}

interface WorkRouteTransitionContextValue {
  startWorkTransition: (args: StartTransitionArgs) => void;
  hasActiveMorph: () => boolean;
}

const WorkRouteTransitionContext =
  React.createContext<WorkRouteTransitionContextValue | null>(null);

export function useWorkRouteTransition() {
  return React.useContext(WorkRouteTransitionContext);
}

/**
 * Provides Cuetone's shared fixed `.work-transition-image` morph across `/work` -> `/work/[slug]`
 * navigations without shifting coordinates, exposing Suspense skeletons, or causing flickers.
 */
export function WorkRouteTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const overlayRef = React.useRef<HTMLImageElement>(null);
  const pendingHrefRef = React.useRef<string | null>(null);
  const tweenDoneRef = React.useRef(false);
  const cleanupTimerRef = React.useRef<number | null>(null);

  const hasActiveMorph = React.useCallback(
    () => Boolean(pendingHrefRef.current),
    []
  );

  const hideOverlay = React.useCallback(() => {
    if (cleanupTimerRef.current !== null) {
      window.clearTimeout(cleanupTimerRef.current);
      cleanupTimerRef.current = null;
    }
    pendingHrefRef.current = null;
    tweenDoneRef.current = false;
    const img = overlayRef.current;
    if (img) {
      img.style.display = "none";
      img.style.opacity = "1";
    }
  }, []);

  // Wait for both destination `[data-case-hero-box]` mount AND initial morph tween completion
  React.useEffect(() => {
    const targetHref = pendingHrefRef.current;
    const img = overlayRef.current;
    if (!targetHref || pathname !== targetHref || !img) return;

    let cancelled = false;
    const { gsap } = getGsap();

    const finishMorph = (heroBox: HTMLElement) => {
      if (cancelled) return;
      const dest = heroBox.getBoundingClientRect();
      const curTop = Number.parseFloat(img.style.top || "0");
      const curLeft = Number.parseFloat(img.style.left || "0");
      const curW = Number.parseFloat(img.style.width || "0");
      const delta =
        Math.abs(dest.top - curTop) +
        Math.abs(dest.left - curLeft) +
        Math.abs(dest.width - curW);

      const revealUnderlying = () => {
        if (cancelled) return;
        gsap.to(img, {
          opacity: 0,
          duration: 0.24,
          ease: "power2.out",
          onComplete: hideOverlay,
        });
      };

      if (delta > 3) {
        gsap.to(img, {
          top: dest.top,
          left: dest.left,
          width: dest.width,
          height: dest.height,
          borderRadius: 20,
          duration: 0.24,
          ease: "power3.out",
          onComplete: revealUnderlying,
        });
      } else {
        revealUnderlying();
      }
    };

    const tryResolve = () => {
      if (cancelled) return false;
      const heroBox = document.querySelector<HTMLElement>("[data-case-hero-box]");
      if (heroBox && tweenDoneRef.current) {
        finishMorph(heroBox);
        return true;
      }
      return false;
    };

    // Poll cleanly via animation frames & MutationObserver until hero + tween are both ready
    let rafId = 0;
    const poll = () => {
      if (cancelled) return;
      if (!tryResolve()) {
        rafId = window.requestAnimationFrame(poll);
      }
    };
    rafId = window.requestAnimationFrame(poll);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [pathname, hideOverlay]);

  React.useEffect(() => {
    return () => {
      if (cleanupTimerRef.current !== null) {
        window.clearTimeout(cleanupTimerRef.current);
      }
    };
  }, []);

  const startWorkTransition = React.useCallback(
    ({ href, posterSrc, rect }: StartTransitionArgs) => {
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const img = overlayRef.current;

      if (prefersReduced || !img || !posterSrc) {
        router.push(href);
        return;
      }

      if (cleanupTimerRef.current !== null) {
        window.clearTimeout(cleanupTimerRef.current);
      }

      pendingHrefRef.current = href;
      tweenDoneRef.current = false;

      const { gsap } = getGsap();
      gsap.killTweensOf(img);

      // Measure exact destination Y at scroll=0 (`aside` height + `header` height + hero top padding)
      const vw = window.innerWidth;
      const padX = vw * 0.05;
      const destW = vw * 0.9;
      const destH = destW * (9 / 16);
      const asideHeight =
        document
          .querySelector<HTMLElement>("aside[aria-label='Latest agency update']")
          ?.getBoundingClientRect().height ?? 0;
      const headerHeight =
        document.querySelector<HTMLElement>("header")?.getBoundingClientRect().height ?? 68;
      const destTop = asideHeight + headerHeight + (vw >= 640 ? 24 : 16);

      img.src = posterSrc;
      img.style.display = "block";
      img.style.opacity = "1";

      gsap.fromTo(
        img,
        {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
          borderRadius: 12,
          opacity: 1,
        },
        {
          top: destTop,
          left: padX,
          width: destW,
          height: destH,
          borderRadius: 20,
          duration: 0.54,
          ease: "power4.inOut",
          onComplete: () => {
            tweenDoneRef.current = true;
          },
        }
      );

      router.push(href);

      // Fail-safe cleanup if navigation aborts or times out
      cleanupTimerRef.current = window.setTimeout(hideOverlay, 2000);
    },
    [hideOverlay, router]
  );

  return (
    <WorkRouteTransitionContext.Provider
      value={{ startWorkTransition, hasActiveMorph }}
    >
      {/* Shared fixed Cuetone `.work-transition-image` overlay */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={overlayRef}
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[180] hidden bg-[#0E0E11] object-cover"
      />
      {children}
    </WorkRouteTransitionContext.Provider>
  );
}
