"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface SolutionPillar {
  index: string;
  slug: string;
  headline: string;
  href: string;
  summary: string;
}

const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    index: "01",
    slug: "commercial-films",
    headline: "Brand films crafted to move audiences",
    href: "/services/content-marketing",
    summary:
      "Ad commercials, property launches, and founder stories directed and color-graded in-house for lasting recall.",
  },
  {
    index: "02",
    slug: "reels-short-form",
    headline: "Reels engineered for retention & reach",
    href: "/services/social-media-marketing",
    summary:
      "Fast-paced vertical storytelling, hospitality shoots, and hook-driven edits built to dominate feeds.",
  },
  {
    index: "03",
    slug: "cgi-and-distribution",
    headline: "CGI, identity & ads built to convert",
    href: "/services/paid-ads-ppc",
    summary:
      "Mixed-reality 3D reveals, crisp sound design, and Meta & YouTube distribution scaling real demand.",
  },
];

function CornerSparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none h-6 w-6", className)}
    >
      <path
        d="M14 2C14.7 9.4 18.6 13.3 26 14C18.6 14.7 14.7 18.6 14 26C13.3 18.6 9.4 14.7 2 14C9.4 13.3 13.3 9.4 14 2Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Sticky section-on-section scroll stack for Services ([01] -> [02] -> [03]):
 * Clean editorial typography + index count without image grids.
 */
export function ServicesSection() {
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");

        gsap.to("[data-service-sparkle-left]", {
          rotation: 180,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.4,
          },
        });
        gsap.to("[data-service-sparkle-right]", {
          rotation: -180,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.4,
          },
        });

        cards.forEach((card, idx) => {
          const inner = card.querySelector<HTMLElement>("[data-stack-inner]");
          const depthWrap = card.querySelector<HTMLElement>("[data-stack-depth]");
          const nextCard = cards[idx + 1];

          if (idx > 0 && inner) {
            gsap.fromTo(
              inner,
              { opacity: 0.34 },
              {
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top 74%",
                  end: "top 20%",
                  scrub: true,
                },
              }
            );
          }

          if (nextCard && depthWrap) {
            gsap.to(depthWrap, {
              scale: 0.94,
              opacity: 0.18,
              ease: "none",
              scrollTrigger: {
                trigger: nextCard,
                start: "top 82%",
                end: "top top",
                scrub: true,
              },
            });
          }
        });
      }, section);

      const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 250);

      return () => {
        window.clearTimeout(refreshId);
        ctx.revert();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Our Services"
      className="relative z-[1] overflow-x-clip bg-[#141418] text-white"
    >
      {/* Sticky ambient edge sparkles staying pinned while sections stack beneath */}
      <div className="pointer-events-none hidden md:sticky md:top-0 md:z-40 md:block md:h-0">
        <div
          data-service-sparkle-left
          className="absolute top-24 left-6 text-white/80 will-change-transform lg:left-12 xl:left-20"
        >
          <CornerSparkle />
        </div>
        <div
          data-service-sparkle-right
          className="absolute top-24 right-6 text-white/80 will-change-transform lg:right-12 xl:right-20"
        >
          <CornerSparkle />
        </div>
      </div>

      {/* Sequential Sticky Stacking Service Pillars */}
      {SOLUTION_PILLARS.map((pillar, idx) => {
        const isLast = idx === SOLUTION_PILLARS.length - 1;

        return (
          <article
            key={pillar.slug}
            data-stack-card
            style={{ zIndex: idx + 1 }}
            className={cn(
              "sticky top-0 w-full bg-[#141418]",
              isLast ? "min-h-[46dvh]" : "min-h-[42dvh] md:min-h-[44dvh]",
              idx > 0
                ? "border-t border-white/[0.06] shadow-[0_-24px_64px_rgba(0,0,0,0.65)]"
                : ""
            )}
          >
            <div data-stack-depth className="w-full will-change-transform">
              <div
                data-stack-inner
                className="container-editorial relative flex flex-col items-center px-5 py-20 text-center sm:py-24 md:py-28"
              >
                <div className="mx-auto flex max-w-[680px] items-start justify-center gap-2.5 sm:gap-3.5">
                  <span className="mt-2 shrink-0 font-display text-[11px] font-medium tracking-[0.04em] text-[#5B87FF] tabular-nums sm:mt-3 sm:text-[13px]">
                    [ {pillar.index} ]
                  </span>

                  <h2 className="font-display text-[30px] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-[42px] lg:text-[48px]">
                    <span>{pillar.headline}</span>
                    <Link
                      href={pillar.href}
                      aria-label={`Explore ${pillar.headline}`}
                      className="ml-2.5 inline-flex h-7 items-center justify-center rounded-full bg-white px-2.5 text-[#0E0E11] align-middle hover:bg-[#DCE6FF] sm:ml-3 sm:h-8 sm:px-3.5"
                    >
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </h2>
                </div>

                <p className="mx-auto mt-3.5 max-w-[460px] text-[13.5px] leading-[1.6] text-white/70 sm:mt-4 sm:text-[14.5px]">
                  {pillar.summary}
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
