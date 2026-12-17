"use client";

import * as React from "react";
import { Marquee } from "@/components/shared/Marquee";
import { HeroReelStage } from "@/components/home/HeroReelStage";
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
      <div className="container-editorial pt-10 pb-10 md:pt-14 md:pb-12 lg:pt-16 lg:pb-14">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Statement + Rainbow Gradient Rule */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-6 lg:self-stretch lg:pt-6">
            <div className="space-y-6">
              <h1 className="font-display text-[32px] font-medium leading-[1.16] tracking-[-0.025em] text-[#71717A] sm:text-[40px] lg:text-[44px]">
                <span data-hero-line className="block">
                  Stratwings is a story-driven
                </span>
                <span data-hero-line className="block">
                  production studio in Siliguri.
                </span>
              </h1>

              <p
                data-hero-fade
                className="font-display text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-[#71717A] sm:text-[32px] lg:text-[36px]"
              >
                <span className="text-[#0E0E11]">
                  We craft commercial films, Reels &amp; brand stories
                </span>{" "}
                for founders ready to soar.
              </p>

              <p className="sr-only">{summaryLine}</p>
            </div>

            <div
              aria-hidden="true"
              className="h-[2px] w-full rounded-full bg-gradient-to-r from-[#FF4D1C] via-[#FACC15] to-[#84CC16]"
            />
          </div>

          {/* Center-Right Vertical Reel Frame + Floating Production Gear Stickers */}
          {showreel ? (
            <div
              data-hero-fade
              className="flex justify-center px-6 sm:px-0 lg:col-span-4"
            >
              <HeroReelStage showreel={showreel} />
            </div>
          ) : null}

          {/* Far-Right Bottom Tagline + Violet Gradient Rule */}
          <div className="flex flex-col gap-3 lg:col-span-2 lg:pb-1">
            <div
              aria-hidden="true"
              className="h-[2px] w-full rounded-full bg-gradient-to-r from-[#3B82F6] to-[#9333EA]"
            />
            <p className="text-[13.5px] leading-[1.45] text-[#18181B]">
              We find what matters, then make it worth watching.
            </p>
          </div>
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
