import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Marquee } from "@/components/shared/Marquee";
import { HeroReelStage } from "@/components/home/HeroReelStage";
import { StratwingsMark } from "@/components/brand/StratwingsLogo";
import { Button } from "@/components/ui/button";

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

export function HeroSection({ summaryLine, showreel }: HeroSectionProps) {
  return (
    <section
      className="relative z-0 overflow-x-clip rounded-b-[1.25rem] bg-white md:rounded-b-[3rem]"
    >
      <div className="container-editorial pt-8 pb-10 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Minimal Editorial Statement + CTAs */}
          <div className="flex flex-col justify-center gap-7 lg:col-span-7">
            <div className="space-y-4 md:space-y-5">
              <h1
                data-gsap-split
                className="font-display text-[36px] font-medium leading-[1.08] tracking-[-0.035em] text-[#0E0E11] sm:text-[46px] lg:text-[54px]"
              >
                <span className="block text-balance">
                  Digital marketing &amp; films
                </span>
                <span className="block text-balance text-[#71717A]">
                  for brands ready to soar.
                </span>
              </h1>

              <p
                data-gsap-hero-fade
                className="max-w-[460px] text-[16px] leading-[1.55] text-[#6B6B76] sm:text-[18px]"
              >
                A full-service agency in Siliguri for social media, SEO, ads,
                websites, branding, and video, all handled by one team.
              </p>

              <p className="sr-only">{summaryLine}</p>
            </div>

            <div
              data-gsap-hero-fade
              className="grid grid-cols-2 gap-2.5 pt-1 sm:flex sm:flex-wrap sm:items-center sm:gap-4"
            >
              <Button
                asChild
                variant="primary"
                size="lg"
                className="w-full px-3 text-[13px] sm:w-auto sm:px-7 sm:text-[14.5px]"
              >
                <Link href="/work">
                  Explore Our Work
                  <ArrowUpRight className="size-3.5 sm:size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full px-3 text-[13px] sm:w-auto sm:px-7 sm:text-[14.5px]"
              >
                <Link href="/contact">Book a Call</Link>
              </Button>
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
              <StratwingsMark
                tone="dark"
                className="h-auto w-7 shrink-0 animate-spin-slow md:w-9"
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
