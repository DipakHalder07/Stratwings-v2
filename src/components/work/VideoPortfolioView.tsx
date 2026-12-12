"use client";

import * as React from "react";
import type { CommercialVideoItem } from "@data/portfolios";
import type { VideoAsset } from "@/types/common";
import { PhoneMockup } from "@/components/shared/PhoneMockup";
import { CosmicBlueBackdrop } from "@/components/shared/CosmicBlueBackdrop";
import {
  CUETONE_BENTO_PATTERN,
  CuetoneFeedCard,
  type CuetoneCardSourceRect,
} from "@/components/work/CuetoneFeedCard";
import {
  FilmTheatreModal,
  type SourceRect,
} from "@/components/work/FilmTheatreModal";
import { getGsap } from "@/lib/gsap";

interface VideoPortfolioViewProps {
  commercialFilms: CommercialVideoItem[];
  reels: VideoAsset[];
}

export function VideoPortfolioView({
  commercialFilms,
  reels,
}: VideoPortfolioViewProps) {
  const reelsSectionRef = React.useRef<HTMLElement>(null);
  const [activeFilm, setActiveFilm] = React.useState<{
    video: VideoAsset;
    clientName: string;
    originRect: SourceRect;
  } | null>(null);

  React.useEffect(() => {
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
  }, []);

  return (
    <div className="bg-white text-black">
      {/* Band 1: Cuetone-Style Dense 12-Column Live Video Preview Mosaic */}
      <section
        aria-label="Commercial Brand Films"
        className="bg-white px-[5%] pb-16 md:pb-20"
      >
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-12 lg:auto-rows-[clamp(7rem,9.5vw,12rem)] lg:gap-[clamp(0.75rem,1.2vw,1.25rem)]">
          {commercialFilms.map((item, idx) => (
            <CuetoneFeedCard
              key={item.id}
              title={item.title}
              tag={item.client.toLowerCase().replace(/[^a-z0-9]+/g, "")}
              kind="video"
              ctaLabel="Watch Film"
              imageSrc={item.video.poster.src}
              imageAlt={item.video.poster.alt}
              imageWidth={item.video.poster.width}
              imageHeight={item.video.poster.height}
              videoUrl={item.video.url}
              spanClass={
                CUETONE_BENTO_PATTERN[idx % CUETONE_BENTO_PATTERN.length] ??
                "lg:col-span-6 lg:row-span-2"
              }
              priority={idx < 2}
              onSelect={(rect: CuetoneCardSourceRect) =>
                setActiveFilm({
                  video: item.video,
                  clientName: item.client,
                  originRect: rect,
                })
              }
            />
          ))}
        </ul>
      </section>

      {/* Band 2: Pure Black Stage with Light Blue Gradient for Vertical 9:16 Reels */}
      <section
        ref={reelsSectionRef}
        aria-label="Vertical 9:16 Reels Showcase"
        className="relative overflow-hidden bg-black py-18 text-white md:py-24"
      >
        <CosmicBlueBackdrop />

        <div className="relative z-10 w-full px-5 sm:px-9 lg:px-[72px]">
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="type-display-2 font-bold text-white">
                Vertical Reels Built For Organic Recall
              </h2>
            </div>
            <p className="max-w-xs text-sm text-white/75">
              Tap Play inside any frame for native 9:16 sound-on playback — audio automatically
              switches cleanly between Reels.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {reels.map((reel) => (
              <div
                key={reel.id}
                data-portfolio-reel-phone
                className="flex w-full justify-center"
              >
                <PhoneMockup video={reel} className="max-w-[264px]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cuetone Fullscreen Cinema Theatre Player */}
      <FilmTheatreModal
        video={activeFilm?.video ?? null}
        clientName={activeFilm?.clientName}
        originRect={activeFilm?.originRect ?? null}
        onClose={() => setActiveFilm(null)}
      />
    </div>
  );
}
