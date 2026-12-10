"use client";

import * as React from "react";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface GsapPageRevealProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Site-wide GSAP + ScrollTrigger choreography wrapper for inner pages and editorial sections.
 *
 * Supported data attributes inside children:
 * - `data-gsap-line`: Masked split-line headline reveal (mounts cleanly without opacity hide flash)
 * - `data-gsap-hairline`: Horizontal hairline divider drawing left-to-right (`scaleX: 0 -> 1`)
 * - `data-gsap-hero-fade`: Above-the-fold subtitle / CTA staggered entrance
 * - `data-gsap-reveal`: Scroll-triggered vertical editorial entrance
 * - `data-gsap-stagger-group` + `data-gsap-stagger-item`: Scroll-triggered cascading card/row stagger
 * - `data-gsap-clip`: Scroll-triggered editorial curtain clip reveal on imagery/video frames
 * - `data-gsap-parallax`: Subtle scrubbed vertical cinema parallax on inner media
 */
export function GsapPageReveal({ children, className }: GsapPageRevealProps) {
  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // 1. Hero split-line masked entrance (non-blocking, smooth editorial deceleration)
        const heroLines = root.querySelectorAll("[data-gsap-line]");
        if (heroLines.length > 0) {
          gsap.from(heroLines, {
            yPercent: 105,
            duration: 0.85,
            stagger: 0.085,
            ease: "power4.out",
            clearProps: "transform",
          });
        }

        // 2. Hero secondary copy & CTA entrance
        const heroFades = root.querySelectorAll("[data-gsap-hero-fade]");
        if (heroFades.length > 0) {
          gsap.from(heroFades, {
            y: 18,
            opacity: 0,
            duration: 0.7,
            delay: 0.16,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }

        // 3. Signature full-width hairline divider wipe
        const hairlines = root.querySelectorAll("[data-gsap-hairline]");
        hairlines.forEach((line) => {
          const rect = line.getBoundingClientRect();
          const isAboveFold = rect.top < window.innerHeight * 0.92;
          gsap.fromTo(
            line,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.95,
              delay: isAboveFold ? 0.14 : 0,
              ease: "expo.out",
              clearProps: "transform",
              ...(isAboveFold
                ? {}
                : {
                    scrollTrigger: {
                      trigger: line,
                      start: "top 90%",
                      once: true,
                    },
                  }),
            }
          );
        });

        // 4. Individual scroll-triggered blocks
        const revealEls = root.querySelectorAll("[data-gsap-reveal]");
        revealEls.forEach((el) => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });

        // 5. Staggered card / row groups
        const staggerGroups = root.querySelectorAll("[data-gsap-stagger-group]");
        staggerGroups.forEach((group) => {
          const items = group.querySelectorAll("[data-gsap-stagger-item]");
          if (items.length === 0) return;

          const rect = group.getBoundingClientRect();
          const isAboveFold = rect.top < window.innerHeight * 0.92;

          gsap.from(items, {
            y: 34,
            opacity: 0,
            duration: 0.72,
            stagger: 0.075,
            delay: isAboveFold ? 0.2 : 0,
            ease: "power3.out",
            clearProps: "transform,opacity",
            ...(isAboveFold
              ? {}
              : {
                  scrollTrigger: {
                    trigger: group,
                    start: "top 86%",
                    once: true,
                  },
                }),
          });
        });

        // 6. Editorial media clip-path curtain reveal
        const clipEls = root.querySelectorAll("[data-gsap-clip]");
        clipEls.forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(8% 0% 0% 0% round 16px)", scale: 1.03 },
            {
              clipPath: "inset(0% 0% 0% 0% round 16px)",
              scale: 1,
              duration: 0.9,
              ease: "power3.out",
              clearProps: "clipPath,transform",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

        // 7. Subtle scrubbed cinema parallax on featured media
        const parallaxEls = root.querySelectorAll("[data-gsap-parallax]");
        parallaxEls.forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        });
      }, root);

      // Refresh after fonts settle and whenever Suspense/filter content resizes the page
      let rafId = window.requestAnimationFrame(() => ScrollTrigger.refresh());
      let lastHeight = root.offsetHeight;
      const resizeObserver =
        typeof ResizeObserver !== "undefined"
          ? new ResizeObserver(() => {
              const nextHeight = root.offsetHeight;
              if (Math.abs(nextHeight - lastHeight) > 24) {
                lastHeight = nextHeight;
                window.cancelAnimationFrame(rafId);
                rafId = window.requestAnimationFrame(() => ScrollTrigger.refresh());
              }
            })
          : null;
      resizeObserver?.observe(root);

      return () => {
        resizeObserver?.disconnect();
        window.cancelAnimationFrame(rafId);
        ctx.revert();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} className={cn(className)}>
      {children}
    </div>
  );
}

