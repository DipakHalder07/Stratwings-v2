"use client";

import * as React from "react";
import type { CommercialVideoItem } from "@data/portfolios";
import type { VideoAsset } from "@/types/common";
import {
  CuetoneFeedCard,
  type CuetoneCardSourceRect,
} from "@/components/work/CuetoneFeedCard";
import {
  getReelFeedMeta,
  packCuetoneBento,
  type BentoOrientation,
} from "@/components/work/cuetone-bento";
import {
  FilmTheatreModal,
  type SourceRect,
} from "@/components/work/FilmTheatreModal";

interface VideoPortfolioViewProps {
  commercialFilms: CommercialVideoItem[];
  reels: VideoAsset[];
}

interface UnifiedVideoFeedItem {
  id: string;
  title: string;
  tag: string;
  ctaLabel: string;
  clientName: string;
  orientation: BentoOrientation;
  video: VideoAsset;
}

export function VideoPortfolioView({
  commercialFilms,
  reels,
}: VideoPortfolioViewProps) {
  const [activeFilm, setActiveFilm] = React.useState<{
    video: VideoAsset;
    clientName: string;
    originRect: SourceRect;
  } | null>(null);

  // Merge Commercial Brand Films (16:9) and Vertical Reels (9:16) into one unified top bento feed
  const packedVideos = React.useMemo(() => {
    const items: UnifiedVideoFeedItem[] = [
      ...commercialFilms.map((item) => ({
        id: item.id,
        title: item.title,
        tag: item.client.toLowerCase().replace(/[^a-z0-9]+/g, ""),
        ctaLabel: "Watch Film",
        clientName: item.client,
        orientation: "landscape" as const,
        video: item.video,
      })),
      ...reels.map((reel) => {
        const meta = getReelFeedMeta(reel);
        return {
          id: reel.id,
          title: meta.title,
          tag: meta.tag,
          ctaLabel: "Watch Reel",
          clientName: meta.clientName,
          orientation: "portrait" as const,
          video: reel,
        };
      }),
    ];

    return packCuetoneBento(items, { includeFourPortraitRow: true });
  }, [commercialFilms, reels]);

  return (
    <div className="bg-white text-black">
      {/* Unified Cuetone-Style 12-Column Live Video & Reel Preview Mosaic */}
      <section
        aria-label="Commercial Films and Vertical Reels"
        className="bg-white px-[5%] pb-16 md:pb-24"
      >
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-12 lg:auto-rows-[clamp(7rem,9.5vw,12rem)] lg:gap-[clamp(0.75rem,1.2vw,1.25rem)]">
          {packedVideos.map(({ item, spanClass }, idx) => (
            <CuetoneFeedCard
              key={item.id}
              title={item.title}
              tag={item.tag}
              kind="video"
              ctaLabel={item.ctaLabel}
              orientation={item.orientation}
              imageSrc={item.video.poster.src}
              imageAlt={item.video.poster.alt}
              imageWidth={item.video.poster.width}
              imageHeight={item.video.poster.height}
              videoUrl={item.video.url}
              spanClass={spanClass}
              priority={idx < 4}
              onSelect={(rect: CuetoneCardSourceRect) =>
                setActiveFilm({
                  video: item.video,
                  clientName: item.clientName,
                  originRect: rect,
                })
              }
            />
          ))}
        </ul>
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
