"use client";

import * as React from "react";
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

interface CaseStudyAllVideosSectionProps {
  clientName: string;
  films: VideoAsset[];
  reels: VideoAsset[];
}

interface CaseStudyFeedItem {
  id: string;
  title: string;
  tag: string;
  ctaLabel: string;
  orientation: BentoOrientation;
  video: VideoAsset;
}

function stripBrandPrefix(rawTitle: string): string {
  const sepIndex = rawTitle.indexOf(": ");
  return sepIndex > 0 ? rawTitle.slice(sepIndex + 2).trim() : rawTitle.trim();
}

/**
 * Displays every film and vertical reel associated with a brand case study in one
 * unified Cuetone bento showcase with live looping previews and fullscreen cinema playback.
 */
export function CaseStudyAllVideosSection({
  clientName,
  films,
  reels,
}: CaseStudyAllVideosSectionProps) {
  const [activeFilm, setActiveFilm] = React.useState<{
    video: VideoAsset;
    originRect: SourceRect;
  } | null>(null);

  const brandTag = React.useMemo(
    () => clientName.toLowerCase().replace(/[^a-z0-9]+/g, ""),
    [clientName]
  );

  const layout = React.useMemo(() => {
    const filmItems: CaseStudyFeedItem[] = films.map((film) => ({
      id: film.id,
      title: stripBrandPrefix(film.title),
      tag: brandTag,
      ctaLabel: "Watch Film",
      orientation: "landscape" as const,
      video: film,
    }));

    const reelItems: CaseStudyFeedItem[] = reels.map((reel) => {
      const meta = getReelFeedMeta(reel);
      return {
        id: reel.id,
        title: stripBrandPrefix(meta.title),
        tag: brandTag || meta.tag,
        ctaLabel: "Watch Reel",
        orientation: "portrait" as const,
        video: reel,
      };
    });

    const l = filmItems.length;
    const p = reelItems.length;

    if (l === 0 && p === 1) {
      return {
        gridClassName: "mx-auto grid max-w-[360px] grid-cols-1 gap-4",
        packed: reelItems.map((item) => ({
          item,
          spanClass: "aspect-[9/16]",
        })),
      };
    }

    if (l === 0 && p === 2) {
      return {
        gridClassName:
          "mx-auto grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5",
        packed: reelItems.map((item) => ({
          item,
          spanClass: "aspect-[9/16]",
        })),
      };
    }

    if (l === 1 && p === 3) {
      return {
        gridClassName:
          "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-12 lg:auto-rows-[clamp(7rem,9.5vw,12rem)] lg:gap-[clamp(0.75rem,1.2vw,1.25rem)]",
        packed: [
          {
            item: filmItems[0],
            spanClass: "sm:col-span-2 lg:col-span-12 lg:row-span-5",
          },
          ...reelItems.map((item) => ({
            item,
            spanClass: "lg:col-span-4 lg:row-span-4",
          })),
        ],
      };
    }

    if (l === 1 && p === 4) {
      return {
        gridClassName:
          "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-12 lg:auto-rows-[clamp(7rem,9.5vw,12rem)] lg:gap-[clamp(0.75rem,1.2vw,1.25rem)]",
        packed: [
          {
            item: filmItems[0],
            spanClass: "sm:col-span-2 lg:col-span-12 lg:row-span-5",
          },
          ...reelItems.map((item) => ({
            item,
            spanClass: "lg:col-span-3 lg:row-span-4",
          })),
        ],
      };
    }

    return {
      gridClassName:
        "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-12 lg:auto-rows-[clamp(7rem,9.5vw,12rem)] lg:gap-[clamp(0.75rem,1.2vw,1.25rem)]",
      packed: packCuetoneBento([...filmItems, ...reelItems], {
        includeFourPortraitRow: true,
      }),
    };
  }, [brandTag, films, reels]);

  const totalCount = films.length + reels.length;
  if (totalCount === 0) return null;

  return (
    <section
      aria-label={`${clientName} brand films and vertical reels`}
      className="relative z-[1] bg-white px-[5%] pt-8 pb-12 text-black md:pt-10 md:pb-16"
    >
      <div className="mb-8 flex flex-col gap-2 border-t border-black/10 pt-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="type-display-3 font-medium tracking-[-0.02em] text-black">
            Brand Films &amp; Reels
          </h2>
          <p className="mt-1.5 text-[15px] text-[#55555E]">
            Every commercial film and vertical reel produced for {clientName}.
          </p>
        </div>
        <p className="text-[14px] font-medium text-black/70">
          {films.length > 0 && reels.length > 0
            ? `${films.length} ${films.length === 1 ? "Film" : "Films"} · ${reels.length} ${reels.length === 1 ? "Reel" : "Reels"}`
            : `${totalCount} ${totalCount === 1 ? "Video" : "Videos"}`}
        </p>
      </div>

      <ul className={layout.gridClassName}>
        {layout.packed.map(({ item, spanClass }, idx) => (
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
                originRect: rect,
              })
            }
          />
        ))}
      </ul>

      <FilmTheatreModal
        video={activeFilm?.video ?? null}
        clientName={clientName}
        originRect={activeFilm?.originRect ?? null}
        onClose={() => setActiveFilm(null)}
      />
    </section>
  );
}

