import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Marquee } from "@/components/shared/Marquee";
import { HeroReelStage } from "@/components/home/HeroReelStage";
import { HeroVaporTitle } from "@/components/home/HeroVaporTitle";
import { HeroWeatherBackground } from "@/components/home/HeroWeatherBackground";
import { StratwingsMark } from "@/components/brand/StratwingsLogo";
import { Button } from "@/components/ui/button";
import { HoldLiquidButton } from "@/components/ui/HoldLiquidButton";

import type { VideoAsset } from "@/types/common";

interface HeroSectionProps {
  summaryLine: string;
  showreel?: VideoAsset;
}

const TICKER_PHRASES = [
  "LESS SCROLLING PAST. MORE SHOWING UP.",
  "BRAND FILMS · REELS · 3D CGI",
  "MADE IN SILIGURI, SEEN ACROSS INDIA",
];

export function HeroSection({ summaryLine, showreel }: HeroSectionProps) {
  return (
    <section
      data-hero-section
      className="relative isolate z-0 -mt-16 overflow-x-clip bg-white pt-16 dark:bg-[#07090F] lg:-mt-[67.6px] lg:pt-[67.6px]"
    >
      <HeroWeatherBackground />
      <div className="container-editorial pt-8 pb-10 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Minimal Editorial Statement + CTAs */}
          <div className="flex flex-col justify-center gap-7 lg:col-span-7">
            <div className="space-y-4 md:space-y-5">
              <HeroVaporTitle />

              <p
                data-gsap-hero-fade
                className="max-w-[460px] text-[16px] leading-[1.55] text-[#6B6B76] sm:text-[18px]"
              >
                Your customers are already scrolling. We make them stop. Social
                media, SEO, ads, websites, branding and video from one team in
                Siliguri.
              </p>

              <p className="sr-only">{summaryLine}</p>
            </div>

            <div
              data-gsap-hero-fade
              className="grid grid-cols-2 gap-3 pt-1 sm:flex sm:flex-wrap sm:items-center sm:gap-3"
            >
              <Button
                asChild
                variant="chrome"
                size="md"
                className="w-full px-5 text-[13px] sm:w-auto sm:text-sm"
              >
                <Link href="/work">
                  <span>Explore Our Work</span>
                  <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                </Link>
              </Button>
              <HoldLiquidButton
                href="/contact"
                label="Book a Call"
                holdingLabel="Keep holding"
                className="w-full px-5 text-[13px] sm:w-auto sm:text-sm"
              />
            </div>

            <p
              data-gsap-hero-fade
              className="text-[13px] font-medium tracking-[0.01em] text-[#71717A]"
            >
              45+ Brands Scaled · 12M+ Organic Views · In-House Studio
            </p>
          </div>

          {/* Right-Aligned Vertical Reel Frame + Animated Watermark & Stickers */}
          {showreel ? (
            <div
              className="flex justify-center px-1 sm:px-0 lg:col-span-5 lg:justify-end lg:pr-6"
            >
              <HeroReelStage showreel={showreel} />
            </div>
          ) : null}
        </div>
      </div>

      {/* Outlined kinetic ticker below the hero split */}
      <div className="flex overflow-clip border-t border-black/8 py-4 dark:border-white/10 md:py-6">
        <Marquee
          ariaLabel="Stratwings brand manifesto ticker"
          reverse
          pauseOnHover={false}
          durationSeconds={40}
          trackClassName="items-center"
        >
          {TICKER_PHRASES.map((phrase) => (
            <span key={phrase} className="flex items-center gap-[30px]">
              <StratwingsMark
                tone="mono"
                className="h-auto w-7 shrink-0 animate-spin-slow dark:invert md:w-9"
              />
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
