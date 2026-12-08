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
                  "rounded-full border px-4 py-2 text-xs font-medium cursor-pointer sm:text-sm",
                  active
                    ? "border-black bg-black text-white"
                    : "border-black/20 bg-white text-black hover:border-black"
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

      {/* Band 2: Clean Titanium iPhone Stage Inside Pure White Outer Margin */}
      {showReels ? (
        <section
          aria-label="Vertical 9:16 Reels Showcase"
          className="bg-white px-[5%] pb-16 md:pb-24"
        >
          <div className="rounded-[24px] bg-[#0E0E11] px-6 py-14 text-white sm:px-10 md:py-20 lg:px-14">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-[28px] font-bold leading-[1.2] text-white sm:text-[38px] lg:text-[42px]">
                Vertical Reels Built For Organic Recall
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-white/70">
                Tap any iPhone frame to preview live vertical production edits across hospitality,
                nightlife, bridal couture, and coastal retreats.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
              {reels.map((reel) => (
                <div key={reel.id} className="flex justify-center">
                  <PhoneMockup video={reel} />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
