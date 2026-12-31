"use client";

import * as React from "react";
import type { CommercialVideoItem } from "@data/portfolios";
import { isHotelVideo } from "@data/hotel-media";
import type { VideoAsset } from "@/types/common";
import {
  PortfolioFeedCard,
  type PortfolioCardSourceRect,
} from "@/components/work/PortfolioFeedCard";
import { JustifiedFeed } from "@/components/work/JustifiedFeed";
import { getReelFeedMeta } from "@/components/work/reel-meta";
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
  video: VideoAsset;
}

const posterRatio = (item: UnifiedVideoFeedItem) =>
  item.video.poster.width / item.video.poster.height;

const isHotelItem = (item: UnifiedVideoFeedItem) => isHotelVideo(item.video);

export function VideoPortfolioView({
  commercialFilms,
  reels,
}: VideoPortfolioViewProps) {
  const [activeFilm, setActiveFilm] = React.useState<{
    video: VideoAsset;
    clientName: string;
    originRect: SourceRect;
  } | null>(null);

  // Merge Commercial Brand Films (16:9) and Vertical Reels (9:16) into one unified feed
  const feedItems = React.useMemo<UnifiedVideoFeedItem[]>(
    () => [
      ...commercialFilms.map((item) => ({
        id: item.id,
        title: item.title,
        tag: item.client.toLowerCase().replace(/[^a-z0-9]+/g, ""),
        ctaLabel: "Watch Film",
        clientName: item.client,
        video: item.video,
      })),
      ...reels.map((reel) => {
        const meta = getReelFeedMeta(reel);
        return {
          id: reel.id,
          title: meta.title,
          tag: meta.tag,
          ctaLabel: reel.poster.width > reel.poster.height ? "Watch Film" : "Watch Reel",
          clientName: meta.clientName,
          video: reel,
        };
      }),
    ],
    [commercialFilms, reels]
  );

  return (
    <div className="bg-white text-black">
      {/* Every film and reel at its true shape, in full-width rows */}
      <section
        aria-label="Commercial Films and Vertical Reels"
        className="container-editorial bg-white pb-16 md:pb-24"
      >
        <JustifiedFeed
          items={feedItems}
          ratioOf={posterRatio}
          isClosing={isHotelItem}
          renderItem={(item, idx) => (
            <PortfolioFeedCard
              key={item.id}
              itemId={item.id}
              title={item.title}
              tag={item.tag}
              kind="video"
              ctaLabel={item.ctaLabel}
              imageSrc={item.video.poster.src}
              imageAlt={item.video.poster.alt}
              imageWidth={item.video.poster.width}
              imageHeight={item.video.poster.height}
              videoUrl={item.video.url}
              priority={idx < 4}
              onSelect={(rect: PortfolioCardSourceRect) =>
                setActiveFilm({
                  video: item.video,
                  clientName: item.clientName,
                  originRect: rect,
                })
              }
            />
          )}
        />
      </section>

      {/* Fullscreen Cinema Theatre Player */}
      <FilmTheatreModal
        video={activeFilm?.video ?? null}
        clientName={activeFilm?.clientName}
        originRect={activeFilm?.originRect ?? null}
        onClose={() => setActiveFilm(null)}
      />
    </div>
  );
}
