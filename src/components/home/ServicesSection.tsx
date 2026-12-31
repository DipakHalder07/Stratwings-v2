"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface SolutionPillar {
  slug: string;
  headline: string;
  href: string;
  summary: string;
}

const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    slug: "brand-solutions",
    headline: "Brand Solutions",
    href: "/services/social-media-marketing",
    summary:
      "Branding, social media, Reels and films that make people say “wait, who made this?”",
  },
  {
    slug: "tech-solutions",
    headline: "Tech Solutions",
    href: "/services/website-design-development",
    summary:
      "Your website never takes a Sunday off. We build fast websites, Shopify stores and SEO that keep the enquiries coming.",
  },
  {
    slug: "media-solutions",
    headline: "Media Solutions",
    href: "/services/paid-ads-ppc",
    summary:
      "Meta, Google and YouTube ads where every rupee gets a job, and we check if it showed up to work.",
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

/** Slightly lighter per panel, so the edge of each one stays readable in both light and dark modes. */
const CARD_TONE_CLASSES = [
  "bg-[#141418] dark:bg-[#090D16] dark:bg-[radial-gradient(68%_55%_at_50%_0%,rgba(34,87,235,0.16),transparent_72%)]",
  "bg-[#1B1B21] dark:bg-[#0D1322] dark:bg-[radial-gradient(68%_55%_at_50%_0%,rgba(59,130,246,0.18),transparent_72%)]",
  "bg-[#23232B] dark:bg-[#11192D] dark:bg-[radial-gradient(68%_55%_at_50%_0%,rgba(34,87,235,0.22),transparent_72%)]",
];

/**
 * Full-width service panels. Each one pins under the header
 * and the next slides over it, one by one.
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

        gsap.utils.toArray<HTMLElement>("[data-service-sparkle]").forEach((sparkle, idx) => {
          gsap.to(sparkle, {
            rotation: idx % 2 === 0 ? 180 : -180,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.4,
            },
          });
        });

        // Text of a covered panel drifts up and fades as the next one slides over it
        cards.forEach((card, idx) => {
          const content = card.querySelector<HTMLElement>("[data-stack-content]");
          const nextCard = cards[idx + 1];
          if (!content || !nextCard) return;

          gsap.to(content, {
            y: -48,
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 75%",
              end: "top 25%",
              scrub: true,
            },
          });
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
      className="relative z-[1] overflow-x-clip bg-white"
    >
      {SOLUTION_PILLARS.map((pillar, idx) => (
        <article
          key={pillar.slug}
          data-stack-card
          style={{ zIndex: idx + 1 }}
          className={cn(
            "sticky top-16 flex h-[clamp(420px,76dvh,760px)] w-full flex-col items-center justify-center px-6 text-center text-white lg:top-[68px]",
            CARD_TONE_CLASSES[idx],
            idx === 0 ? "dark:border-t dark:border-white/10" : "border-t border-white/12"
          )}
        >
          <div
            data-service-sparkle
            className="absolute top-8 left-6 text-white/70 dark:text-[#60A5FA]/70 sm:top-12 sm:left-12 xl:left-20"
          >
            <CornerSparkle />
          </div>
          <div
            data-service-sparkle
            className="absolute top-8 right-6 text-white/70 dark:text-[#60A5FA]/70 sm:top-12 sm:right-12 xl:right-20"
          >
            <CornerSparkle />
          </div>

          <div data-stack-content className="flex flex-col items-center will-change-transform">
            <h2 className="max-w-[900px] font-display text-[34px] leading-[1.08] font-medium tracking-[-0.035em] text-balance text-white sm:text-[48px] lg:text-[62px]">
              <span>{pillar.headline}</span>
              <Link
                href={pillar.href}
                data-theme-fixed
                aria-label={`Explore ${pillar.headline}`}
                className="ml-3 inline-flex h-8 items-center justify-center rounded-full bg-white px-3 align-middle text-[#0E0E11] hover:bg-[#DCE6FF] sm:ml-4 sm:h-10 sm:px-5 lg:h-12 lg:px-6"
              >
                <ArrowRight className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
              </Link>
            </h2>

            <p className="mt-5 max-w-[600px] text-[15px] leading-[1.6] text-pretty text-white/75 dark:text-[#B4BECE] sm:mt-6 sm:text-[18px]">
              {pillar.summary}
            </p>
          </div>
        </article>
      ))}
    </section>
  );
}
