"use client";

import * as React from "react";
import type { BehindTheShootItem } from "@data/culture";
import type { VideoAsset } from "@/types/common";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { JustifiedFeed } from "@/components/work/JustifiedFeed";
import {
  PortfolioFeedCard,
  type PortfolioCardSourceRect,
} from "@/components/work/PortfolioFeedCard";
import {
  FilmTheatreModal,
  type SourceRect,
} from "@/components/work/FilmTheatreModal";

interface BehindTheShootSectionProps {
  items: BehindTheShootItem[];
}

const posterRatio = (item: BehindTheShootItem) =>
  item.video.poster.width / item.video.poster.height;

/**
 * Interactive Behind-the-Shoot reel showcase on `/culture`.
 * Renders mixed 9:16 vertical and 16:9 widescreen production clips at their true
 * uncropped aspect ratios with hover preview, fullscreen cinema playback, and likes.
 */
export function BehindTheShootSection({ items }: BehindTheShootSectionProps) {
  const [activeFilm, setActiveFilm] = React.useState<{
    video: VideoAsset;
    originRect: SourceRect;
  } | null>(null);

  if (items.length === 0) return null;

  return (
    <section
      aria-label="Behind the shoot reels"
      className="relative z-[1] bg-white py-16 md:py-20"
    >
      <div className="container-editorial">
        <SectionHeading
          title="Behind the shoot"
          description="Lights, haze, gimbal rigs and live camera monitors. Hover to preview or tap any clip to watch full screen."
          className="mb-8 lg:mb-10"
        />

        <JustifiedFeed
          items={items}
          ratioOf={posterRatio}
          renderItem={(item) => (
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
              priority
              onSelect={(rect: PortfolioCardSourceRect) =>
                setActiveFilm({
                  video: item.video,
                  originRect: rect,
                })
              }
            />
          )}
        />
      </div>

      <FilmTheatreModal
        video={activeFilm?.video ?? null}
        clientName="Behind the Shoot"
        originRect={activeFilm?.originRect ?? null}
        onClose={() => setActiveFilm(null)}
      />
    </section>
  );
}
