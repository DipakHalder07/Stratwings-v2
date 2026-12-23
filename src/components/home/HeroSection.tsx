"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Marquee } from "@/components/shared/Marquee";
import { HeroReelStage } from "@/components/home/HeroReelStage";
import { Button } from "@/components/ui/button";
import { getGsap } from "@/lib/gsap";

import type { VideoAsset } from "@/types/common";

interface HeroSectionProps {
  summaryLine: string;
  showreel?: VideoAsset;
}

const TICKER_PHRASES = [
  "IT'S TIME TO SOAR WITH STRATWINGS",
  "COMMERCIAL FILMS · REELS · 3D CGI",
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

export function HeroSection({ summaryLine, showreel }: HeroSectionProps) {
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
      className="relative z-0 rounded-b-[1.25rem] bg-white md:rounded-b-[3rem]"
    >
      <div className="container-editorial pt-8 pb-10 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Minimal Editorial Statement + CTAs */}
          <div className="flex flex-col justify-center gap-7 lg:col-span-7">
            <div className="space-y-4 md:space-y-5">
              <h1 className="font-display text-[36px] font-medium leading-[1.08] tracking-[-0.035em] text-[#0E0E11] sm:text-[46px] lg:text-[54px]">
                <span data-hero-line className="block">
                  Story-driven films &amp; Reels
                </span>
                <span data-hero-line className="block text-[#71717A]">
                  for brands ready to soar.
                </span>
              </h1>

              <p
                data-hero-fade
                className="max-w-[460px] text-[16px] leading-[1.55] text-[#6B6B76] sm:text-[18px]"
              >
                An in-house production studio in Siliguri crafting commercials,
                short-form Reels, and brand stories.
              </p>

              <p className="sr-only">{summaryLine}</p>
            </div>

            <div
              data-hero-fade
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <Button asChild variant="primary" size="lg">
                <Link href="/work">
                  Explore Our Work
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Book a Discovery Call</Link>
              </Button>
            </div>

            <p
              data-hero-fade
              className="text-[13px] font-medium tracking-[0.01em] text-[#71717A]"
            >
              45+ Brands Scaled · 12M+ Organic Views · In-House Studio
            </p>
          </div>

          {/* Right-Aligned Vertical Reel Frame + Animated Watermark & Stickers */}
          {showreel ? (
            <div
              data-hero-fade
              className="flex justify-center px-6 sm:px-0 lg:col-span-5 lg:justify-end lg:pr-6"
            >
              <HeroReelStage showreel={showreel} />
            </div>
          ) : null}
        </div>
      </div>

      {/* Outlined kinetic ticker below the hero split */}
      <div className="flex overflow-clip border-t border-black/8 py-4 md:py-6">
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
