"use client";

import * as React from "react";
import { Marquee } from "@/components/shared/Marquee";
import { getGsap } from "@/lib/gsap";

interface HeroSectionProps {
  summaryLine: string;
}

const TICKER_PHRASES = [
  "IT'S TIME TO SOAR WITH STRATWINGS",
  "CREATIVE · MEDIA · TECHNOLOGY",
  "SILIGURI · WEST BENGAL · INDIA",
];

function StarburstIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      fill="currentColor"
      className="size-8 shrink-0 text-black animate-spin-slow md:size-10"
    >
      {Array.from({ length: 16 }).map((_, i) => (
        <polygon
          key={i}
          points="19.1,2 20.9,2 20.35,16.5 19.65,16.5"
          transform={`rotate(${i * 22.5} 20 20)`}
        />
      ))}
    </svg>
  );
}

export function HeroSection({ summaryLine }: HeroSectionProps) {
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
      className="relative z-0 rounded-b-[1.25rem] bg-white md:rounded-b-[3rem] lg:sticky lg:top-10"
    >
      <div className="container-editorial flex flex-col items-start gap-3 pt-12 pb-12 md:pt-16 md:pb-10 lg:pt-[8%] lg:pb-[3%]">
        <h1 className="type-hero font-bold tracking-[0.01em] text-black">
          <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
            <span data-hero-line className="block">
              Results-oriented digital marketing
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
            <span data-hero-line className="block">
              for brands that want to soar.
            </span>
          </span>
        </h1>

        <p
          data-hero-fade
          className="type-lead max-w-[1090px] text-black"
        >
          {summaryLine}
        </p>
      </div>

      {/* Outlined kinetic ticker tucked directly above the 0.9-scaled Showreel edge */}
      <div className="flex overflow-clip py-4 md:py-6 lg:translate-y-[5.625vw]">
        <Marquee
          ariaLabel="Stratwings brand manifesto ticker"
          reverse
          pauseOnHover={false}
          durationSeconds={40}
          trackClassName="items-center"
        >
          {TICKER_PHRASES.map((phrase) => (
            <span key={phrase} className="flex items-center gap-[30px]">
              <StarburstIcon />
              <span className="type-outline-marquee uppercase whitespace-nowrap">
                {phrase}
              </span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
