"use client";

import * as React from "react";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface GsapPageRevealProps {
  children: React.ReactNode;
  className?: string;
}

const RISE = 36;
/** Any element the globals.css rule holds back before the start; used to see if it has lapsed. */
const HELD_BACK =
  "[data-gsap-line], [data-gsap-hero-fade], [data-gsap-split], [data-gsap-reveal], [data-gsap-stagger-item]";
const CURTAIN_CLOSED = "inset(55% 0% 0% 0%)";
const CURTAIN_OPEN = "inset(0% 0% 0% 0%)";

// Runs before paint on client navigation, so content never shows in place and then jumps
const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

/**
 * Site-wide GSAP choreography wrapper. Until it starts, globals.css keeps the animated elements
 * transparent (`data-motion-root` without `data-motion-ready`) so they never show in their final
 * place first and then jump. That rule skips reduced motion and lapses by itself without JavaScript.
 *
 * Supported data attributes inside children:
 * - `data-gsap-line`: hero headline line inside an `overflow-hidden` parent, rises on load
 * - `data-gsap-hero-fade`: above-the-fold subtitle / CTA entrance
 * - `data-gsap-hairline`: divider drawing left to right
 * - `data-gsap-split`: heading revealed line by line. Text only: reverting the split rebuilds the
 *   inner HTML, so never put it on an element holding links, buttons or components
 * - `data-gsap-words`: statement whose words light up with the scroll. Text only, as above
 * - `data-gsap-reveal`, `data-gsap-stagger-item`: rises and fades in; neighbours arriving together stagger
 * - `data-gsap-children`: the same, applied to every direct child
 * - `data-gsap-clip`: image frame opening like a curtain
 */
export function GsapPageReveal({ children, className }: GsapPageRevealProps) {
  const rootRef = React.useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const { gsap, ScrollTrigger, SplitText } = getGsap();
    const mm = gsap.matchMedia();

    // On a slow device the CSS failsafe may have shown the page already. Whatever the visitor can
    // see by then stays put; only content further down still animates.
    const held = root.querySelector(HELD_BACK);
    const isLate =
      !root.hasAttribute("data-motion-ready") &&
      held !== null &&
      getComputedStyle(held).opacity !== "0";
    const canAnimate = (el: HTMLElement) =>
      !isLate || el.getBoundingClientRect().top > window.innerHeight;
    const all = (selector: string) =>
      Array.from(root.querySelectorAll<HTMLElement>(selector)).filter(canAnimate);

    mm.add("(prefers-reduced-motion: no-preference)", (context) => {
      // 1. Hero, plays on load
      const heroLines = all("[data-gsap-line]");
      if (heroLines.length > 0) {
        gsap.from(heroLines, {
          yPercent: 105,
          duration: 1,
          stagger: 0.09,
          ease: "expo.out",
          clearProps: "transform",
        });
      }

      const heroFades = all("[data-gsap-hero-fade]");
      if (heroFades.length > 0) {
        gsap.from(heroFades, {
          y: 20,
          opacity: 0,
          duration: 0.8,
          delay: 0.16,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      // 2. One-shot entrances. An IntersectionObserver (not ScrollTrigger) starts them so a filter
      // or accordion that moves content can never leave a block waiting on a stale position.
      const splitHeadings = new Set(all("[data-gsap-split]"));
      const curtains = new Set(all("[data-gsap-clip]"));
      const hairlines = new Set(all("[data-gsap-hairline]"));
      const risers = new Set([
        ...all("[data-gsap-reveal], [data-gsap-stagger-item]"),
        ...Array.from(root.querySelectorAll("[data-gsap-children]")).flatMap((el) => Array.from(el.children) as HTMLElement[]).filter(canAnimate),
      ]);

      const playSplit = (heading: HTMLElement) => {
        const split = SplitText.create(heading, { type: "lines", mask: "lines", aria: "none" });
        // Mask with clip-path, not overflow plus padding: it leaves room for descenders without
        // changing the heading's height, so nothing moves when the split is removed at the end
        gsap.set(split.masks, { overflow: "visible", clipPath: "inset(0% -5% -0.16em -5%)" });
        gsap.set(split.lines, { whiteSpace: "nowrap" });
        gsap.set(heading, { clearProps: "opacity" });
        gsap.from(split.lines, {
          yPercent: 120,
          duration: 1,
          stagger: 0.1,
          ease: "expo.out",
          onComplete: () => split.revert(),
        });
      };

      const playRise = (items: HTMLElement[]) => {
        gsap.to(items, {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      };

      const playCurtain = (frame: HTMLElement) => {
        gsap.to(frame, {
          clipPath: CURTAIN_OPEN,
          duration: 1.2,
          ease: "expo.out",
          clearProps: "clipPath",
        });
      };

      const playHairline = (line: HTMLElement) => {
        gsap.to(line, { scaleX: 1, duration: 1.1, ease: "expo.out", clearProps: "transform" });
      };

      risers.forEach((el) => gsap.set(el, { y: RISE, opacity: 0 }));
      splitHeadings.forEach((el) => gsap.set(el, { opacity: 0 }));
      curtains.forEach((el) => gsap.set(el, { clipPath: CURTAIN_CLOSED }));
      hairlines.forEach((el) => gsap.set(el, { scaleX: 0, transformOrigin: "left center" }));

      const observer = new IntersectionObserver(
        (entries) => {
          const arrived = entries
            // Includes blocks already scrolled past when the page started late
            .filter((entry) => entry.isIntersecting || entry.boundingClientRect.bottom < 0)
            .map((entry) => entry.target as HTMLElement);
          if (arrived.length === 0) return;
          arrived.forEach((el) => observer.unobserve(el));

          context.add(() => {
            arrived.filter((el) => splitHeadings.has(el)).forEach(playSplit);
            arrived.filter((el) => curtains.has(el)).forEach(playCurtain);
            arrived.filter((el) => hairlines.has(el)).forEach(playHairline);
            const rising = arrived.filter((el) => risers.has(el));
            if (rising.length > 0) playRise(rising);
          });
        },
        { rootMargin: "0px 0px -8% 0px" }
      );
      [splitHeadings, curtains, hairlines, risers].forEach((group) =>
        group.forEach((el) => observer.observe(el))
      );

      // 3. Statements that light up word by word with the scroll
      all("[data-gsap-words]").forEach((statement) => {
        const split = SplitText.create(statement, { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: statement, start: "top 85%", end: "bottom 50%", scrub: 0.6 },
          }
        );
      });

      // Refresh once laid out and whenever Suspense or filters resize the page
      let rafId = window.requestAnimationFrame(() => ScrollTrigger.refresh());
      let lastHeight = root.offsetHeight;
      const resizeObserver = new ResizeObserver(() => {
        const nextHeight = root.offsetHeight;
        if (Math.abs(nextHeight - lastHeight) <= 24) return;
        lastHeight = nextHeight;
        window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(() => ScrollTrigger.refresh());
      });
      resizeObserver.observe(root);

      return () => {
        observer.disconnect();
        resizeObserver.disconnect();
        window.cancelAnimationFrame(rafId);
      };
    });

    // Starting states are set inline now, so the CSS that held them back can let go
    root.setAttribute("data-motion-ready", "");

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} data-motion-root className={cn(className)}>
      {children}
    </div>
  );
}
