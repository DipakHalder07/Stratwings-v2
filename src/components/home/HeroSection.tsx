"use client";

import * as React from "react";
import { Marquee } from "@/components/shared/Marquee";
import { getGsap } from "@/lib/gsap";

interface HeroSectionProps {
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
      className="relative z-0 rounded-b-[1.25rem] bg-white pt-14 pb-6 md:rounded-b-[2rem] md:pt-20 md:pb-8 lg:sticky lg:top-[68px] lg:pt-[115px]"
    >
      <div className="container-editorial">
        <div className="max-w-[1160px]">
          <h1 className="type-hero text-black">
            <span className="block overflow-hidden">
              <span data-hero-line className="block">
                Results-oriented digital marketing
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero-line className="block">
                for brands that want to{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 text-black">soar</span>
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
            className="type-lead mt-3 max-w-[1090px] text-[#333333]"
          >
            {summaryLine}
          </p>
        </div>
      </div>

      {/* Signature outlined kinetic marquee immediately above the cinema Showreel */}
      <div className="mt-14 py-4 md:mt-16 md:py-5">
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
