"use client";

import * as React from "react";
import type { CommercialVideoItem } from "@data/portfolios";
import type { VideoAsset } from "@/types/common";
import { VideoPlayer } from "@/components/shared/VideoPlayer";
import { PhoneMockup } from "@/components/shared/PhoneMockup";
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
  const [tab, setTab] = React.useState<VideoTab>("all");

  const showFilms = tab === "all" || tab === "films";
  const showReels = tab === "all" || tab === "reels";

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
                  <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#666666]">
                    {item.client} · {item.category}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold leading-[1.3] text-black">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#444444]">
                    {item.summary}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Band 2: Clean 4-Column Titanium iPhone Stage Inside Pure White Outer Margin */}
      {showReels ? (
        <section
          aria-label="Vertical 9:16 Reels Showcase"
          className="bg-white px-[5%] pb-16 md:pb-24"
        >
          <div className="relative overflow-hidden rounded-[24px] border border-black/10 bg-[#0E0E11] px-6 py-14 text-white sm:px-10 md:py-20 lg:px-12">
            {/* Subtle cobalt atmospheric spotlight behind the iPhone stage */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_75%_55%_at_50%_15%,rgba(34,87,235,0.16),transparent_72%)]"
            />

            <div className="relative z-10 flex flex-col justify-between gap-4 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
              <h2 className="max-w-xl text-[26px] font-bold leading-[1.2] text-white sm:text-[34px] lg:text-[40px]">
                Vertical Reels Built For Organic Recall
              </h2>
              <p className="max-w-md text-sm leading-[1.6] text-white/70 sm:text-[15px]">
                Scripted, shot, and edited in-house across Siliguri, Kolkata, and Bangalore. Tap
                any iPhone frame to watch with sound.
              </p>
            </div>

            <div className="relative z-10 mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 xl:gap-10">
              {reels.map((reel) => (
                <div key={reel.id} className="flex justify-center">
                  <PhoneMockup video={reel} className="max-w-[244px]" />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}

