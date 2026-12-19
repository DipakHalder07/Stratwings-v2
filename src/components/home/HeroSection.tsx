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
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Statement + CTAs + Studio Proof */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-6 lg:self-stretch lg:py-2">
            <div className="space-y-5 md:space-y-6">
              <h1 className="font-display text-[32px] font-medium leading-[1.12] tracking-[-0.03em] text-[#6B6B76] sm:text-[40px] lg:text-[46px]">
                <span data-hero-line className="block">
                  Stratwings is a story-driven
                </span>
                <span data-hero-line className="block">
                  production studio in Siliguri.
                </span>
              </h1>

              <p
                data-hero-fade
                className="max-w-[560px] font-display text-[22px] font-medium leading-[1.24] tracking-[-0.02em] text-[#6B6B76] sm:text-[26px] lg:text-[30px]"
              >
                <span className="text-[#0E0E11]">
                  We craft commercial films, Reels &amp; brand stories
                </span>{" "}
                for founders ready to soar.
              </p>

              <div
                data-hero-fade
                className="flex flex-wrap items-center gap-3 pt-2"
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

              <p className="sr-only">{summaryLine}</p>
            </div>

            <div data-hero-fade className="space-y-5">
              <div
                aria-hidden="true"
                className="h-[1.5px] w-full rounded-full bg-gradient-to-r from-[#FF4D1C] via-[#0E0E11]/25 to-transparent"
              />
              <dl className="grid grid-cols-3 gap-4 sm:gap-6">
                <div>
                  <dt className="text-[12px] font-medium text-[#6B6B76]">
                    Brands Scaled
                  </dt>
                  <dd className="mt-0.5 font-display text-[20px] font-semibold tracking-[-0.02em] text-[#0E0E11] sm:text-[24px]">
                    45+
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-medium text-[#6B6B76]">
                    Organic Reach
                  </dt>
                  <dd className="mt-0.5 font-display text-[20px] font-semibold tracking-[-0.02em] text-[#0E0E11] sm:text-[24px]">
                    12M+
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-medium text-[#6B6B76]">
                    Production
                  </dt>
                  <dd className="mt-0.5 font-display text-[20px] font-semibold tracking-[-0.02em] text-[#0E0E11] sm:text-[24px]">
                    In-House
                  </dd>
                </div>
              </dl>
            </div>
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

          {/* Far-Right Bottom Editorial Note */}
          <div
            data-hero-fade
            className="flex flex-col gap-3 lg:col-span-2 lg:self-end lg:pb-2"
          >
            <div
              aria-hidden="true"
              className="h-[1.5px] w-16 rounded-full bg-[#FF4D1C] lg:w-full"
            />
            <p className="text-[13.5px] leading-[1.5] text-[#18181B]">
              We find what matters, then make it worth watching.
            </p>
            {showreel?.duration ? (
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6B6B76]">
                Showreel · {showreel.duration}
              </p>
            ) : null}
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
