"use client";

import * as React from "react";
import Link from "next/link";
import type { AgencyStat } from "@/types/home";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { Counter } from "@/components/shared/Counter";
import { Marquee } from "@/components/shared/Marquee";
import { getGsap } from "@/lib/gsap";

interface HeroSectionProps {
  stats: AgencyStat[];
  summaryLine: string;
}

const TICKER_PHRASES = [
  "READY TO SOAR WITH STRATWINGS",
  "CREATIVE · MEDIA · TECHNOLOGY",
  "SILIGURI · BANGALORE · INDIA",
  "RESULTS THAT COMPOUND",
];

function StarburstIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      fill="none"
      className="h-7 w-7 shrink-0 text-ink animate-spin-slow sm:h-9 sm:w-9"
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <line
          key={i}
          x1="20"
          y1="3"
          x2="20"
          y2="13"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          transform={`rotate(${i * 30} 20 20)`}
        />
      ))}
    </svg>
  );
}

export function HeroSection({ stats, summaryLine }: HeroSectionProps) {
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-hero-line]", {
          yPercent: 45,
          duration: 0.8,
          stagger: 0.08,
          ease: "power4.out",
          clearProps: "transform",
        });

        gsap.from("[data-hero-fade]", {
          y: 16,
          duration: 0.65,
          delay: 0.14,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-0 bg-canvas pt-10 pb-2 md:pt-14 md:pb-4 lg:sticky lg:top-[68px]"
    >
      <div className="container-editorial">
        <div className="max-w-[940px]">
          <h1 className="type-hero text-ink">
            <span className="block overflow-hidden">
              <span data-hero-line className="block">
                Results-oriented digital marketing
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero-line className="block">
                for brands that want to{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 text-ink">soar</span>
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0.5 left-0 z-0 h-2.5 bg-accent/35 sm:bottom-1 sm:h-3"
                  />
                </span>
                <span className="text-accent">.</span>
              </span>
            </span>
          </h1>

          <p
            data-hero-fade
            className="type-lead mt-4 max-w-3xl text-ink-secondary"
          >
            {summaryLine}
          </p>

          <div
            data-hero-fade
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <Button asChild variant="primary" size="md">
              <Link href="/contact">
                <span>Start a Project</span>
                <ElongatedArrow />
              </Link>
            </Button>
            <Button asChild variant="outline" size="md">
              <Link href="/work">
                <span>View Our Work</span>
                <ElongatedArrow />
              </Link>
            </Button>
          </div>
        </div>

        {/* Sleek compact stats bar calibrated so Outlined Marquee & Showreel edge appear above the fold */}
        <div
          data-hero-fade
          className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5 md:mt-10 md:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col">
              <span className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-[1.75rem]">
                <Counter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </span>
              <span className="mt-0.5 text-xs font-medium text-ink-secondary">
                {stat.label}
                {stat.isSampleData ? (
                  <span className="ml-1 text-[10px] uppercase tracking-wider text-ink-muted">
                    (sample)
                  </span>
                ) : null}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Signature outlined kinetic marquee immediately above the dark cinema Showreel */}
      <div className="mt-8 border-t border-line/70 py-5 md:mt-10 md:py-6">
        <Marquee
          ariaLabel="Stratwings brand manifesto ticker"
          durationSeconds={34}
          trackClassName="items-center"
        >
          {TICKER_PHRASES.map((phrase) => (
            <div key={phrase} className="inline-flex items-center gap-6 sm:gap-9">
              <span className="type-outline-marquee uppercase whitespace-nowrap">
                {phrase}
              </span>
              <StarburstIcon />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
