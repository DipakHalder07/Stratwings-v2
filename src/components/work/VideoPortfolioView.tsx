"use client";

import * as React from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { CommercialVideoItem } from "@data/portfolios";
import { SITE_CONFIG } from "@data/site";
import type { VideoAsset } from "@/types/common";
import { VideoPlayer } from "@/components/shared/VideoPlayer";
import { PhoneMockup } from "@/components/shared/PhoneMockup";
import { CosmicBlueBackdrop } from "@/components/shared/CosmicBlueBackdrop";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface VideoPortfolioViewProps {
  commercialFilms: CommercialVideoItem[];
  reels: VideoAsset[];
}

type VideoTab = "all" | "films" | "reels";

export function VideoPortfolioView({
  commercialFilms,
  reels,
}: VideoPortfolioViewProps) {
  const reelsSectionRef = React.useRef<HTMLElement>(null);
  const [tab, setTab] = React.useState<VideoTab>("all");

  const showFilms = tab === "all" || tab === "films";
  const showReels = tab === "all" || tab === "reels";

  React.useEffect(() => {
    if (!showReels) return;
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-portfolio-reel-phone]", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: reelsSectionRef.current,
            start: "top 82%",
            once: true,
          },
        });
      }, reelsSectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [showReels]);

  return (
    <div className="bg-white text-black">
      {/* Format Switcher inside px-[5%] */}
      <div className="px-[5%] pt-4 pb-8">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { key: "all" as const, label: "All Video Formats" },
            { key: "films" as const, label: "Brand Films (16:9)" },
            { key: "reels" as const, label: "Vertical Reels (9:16)" },
          ].map((option) => {
            const active = tab === option.key;
            return (
              <button
                key={option.key}
                type="button"
                aria-pressed={active}
                onClick={() => setTab(option.key)}
                className={cn(
                  "rounded-[10px] border px-4 py-2 text-xs font-medium cursor-pointer sm:text-sm",
                  active
                    ? "border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)]"
                    : "border-black/20 bg-white text-black shadow-[0_2px_6px_-2px_rgba(0,0,0,0.06)] hover:border-black"
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Band 1: Widescreen 16:9 Commercial Brand Films on White */}
      {showFilms ? (
        <section
          aria-label="Commercial Brand Films"
          className="bg-white px-[5%] pb-16 md:pb-20"
        >
          <h2 className="mb-8 text-[24px] font-bold leading-[1.2] text-black sm:text-[32px]">
            Commercials &amp; Brand Films
          </h2>

          <ul className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
            {commercialFilms.map((item, idx) => (
              <li key={item.id} className="flex flex-col">
                <div className="overflow-hidden rounded-[12px] bg-black">
                  <VideoPlayer
                    video={item.video}
                    aspectRatio="16/9"
                    cleanPhoneFrame
                    showCaption={false}
                    priority={idx < 2}
                    className="rounded-[12px] border-0"
                  />
                </div>

                <div className="mt-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl font-bold leading-[1.3] text-black">
                      {item.title}
                    </h3>
                    {item.video.instagramUrl ? (
                      <a
                        href={item.video.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-black underline underline-offset-4 hover:text-accent-ink"
                      >
                        <span>Instagram</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#666666]">
                    {item.client} · {item.category}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#444444]">
                    {item.summary}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Band 2: Full-Width Cosmic Blue Stage with 4-Column Titanium iPhone Grid */}
      {showReels ? (
        <section
          ref={reelsSectionRef}
          aria-label="Vertical 9:16 Reels Showcase"
          className="relative overflow-hidden bg-[#050817] py-18 text-white md:py-24"
        >
          <CosmicBlueBackdrop />

          <div className="relative z-10 w-full px-5 sm:px-9 lg:px-[72px]">
            <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="type-display-2 font-bold text-white">
                  Vertical Reels Built For Organic Recall
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-[1.6] text-white/75 sm:text-base">
                  Scripted, shot, and edited in-house across Siliguri, North Bengal, and Kolkata.
                  Tap any iPhone frame to watch with sound.
                </p>
              </div>

              <a
                href={SITE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit shrink-0 items-center gap-2 border-b border-white/50 pb-1 font-display text-sm font-medium text-white hover:border-white"
              >
                <span>Book a Reels Sprint</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
              {reels.map((reel) => (
                <div
                  key={reel.id}
                  data-portfolio-reel-phone
                  className="flex justify-center"
                >
                  <PhoneMockup video={reel} className="max-w-[264px]" />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
