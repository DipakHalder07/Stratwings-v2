"use client";

import * as React from "react";
import type { MediaAsset, VideoAsset } from "@/types/common";
import { Lightbox } from "@/components/shared/Lightbox";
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

interface CaseStudyCarouselItem {
  title: string;
  subtitle?: string;
  instagramUrl?: string;
  slides: MediaAsset[];
}

interface CaseStudyAllVideosSectionProps {
  clientName: string;
  films: VideoAsset[];
  reels: VideoAsset[];
  carousels?: CaseStudyCarouselItem[];
}

type CaseStudyFeedItem =
  | {
      id: string;
      kind: "video";
      title: string;
      tag: string;
      ctaLabel: string;
      orientation: BentoOrientation;
      video: VideoAsset;
    }
  | {
      id: string;
      kind: "carousel";
      title: string;
      tag: string;
      ctaLabel: string;
      orientation: "portrait";
      slides: MediaAsset[];
    };

function stripBrandPrefix(rawTitle: string): string {
  const sepIndex = rawTitle.indexOf(": ");
  return sepIndex > 0 ? rawTitle.slice(sepIndex + 2).trim() : rawTitle.trim();
}

/**
 * Displays every film, vertical reel, and campaign carousel associated with a brand case study
 * in one unified Cuetone bento showcase with live previews, cinema playback, and Lightbox.
 */
export function CaseStudyAllVideosSection({
  clientName,
  films,
  reels,
  carousels = [],
}: CaseStudyAllVideosSectionProps) {
  const [activeFilm, setActiveFilm] = React.useState<{
    video: VideoAsset;
    originRect: SourceRect;
  } | null>(null);
  const [activeLightbox, setActiveLightbox] = React.useState<{
    slides: MediaAsset[];
    index: number | null;
  } | null>(null);

  const brandTag = React.useMemo(
    () => clientName.toLowerCase().replace(/[^a-z0-9]+/g, ""),
    [clientName]
  );

  const validCarousels = React.useMemo(
    () => carousels.filter((c) => c.slides.length > 0),
    [carousels]
  );

  const layout = React.useMemo(() => {
    const filmItems: CaseStudyFeedItem[] = films.map((film) => ({
      id: film.id,
      kind: "video" as const,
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
        kind: "video" as const,
        title: stripBrandPrefix(meta.title),
        tag: brandTag || meta.tag,
        ctaLabel: "Watch Reel",
        orientation: "portrait" as const,
        video: reel,
      };
    });

    const carouselItems: CaseStudyFeedItem[] = validCarousels.map(
      (carousel, idx) => ({
        id: `case-carousel-${idx}-${carousel.title}`,
        kind: "carousel" as const,
        title: carousel.title,
        tag: brandTag,
        ctaLabel: "View Creative",
        orientation: "portrait" as const,
        slides: carousel.slides,
      })
    );

    const portraitItems = [...reelItems, ...carouselItems];
    const l = filmItems.length;
    const p = portraitItems.length;

    if (l === 0 && p === 1) {
      return {
        gridClassName: "mx-auto grid max-w-[360px] grid-cols-1 gap-4",
        packed: portraitItems.map((item) => ({
          item,
          spanClass: "aspect-[9/16]",
        })),
      };
    }

    if (l === 0 && p === 2) {
      return {
        gridClassName:
          "mx-auto grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5",
        packed: portraitItems.map((item) => ({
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
          ...portraitItems.map((item) => ({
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
          ...portraitItems.map((item) => ({
            item,
            spanClass: "lg:col-span-3 lg:row-span-4",
          })),
        ],
      };
    }

    return {
      gridClassName:
        "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-12 lg:auto-rows-[clamp(7rem,9.5vw,12rem)] lg:gap-[clamp(0.75rem,1.2vw,1.25rem)]",
      packed: packCuetoneBento([...filmItems, ...portraitItems], {
        includeFourPortraitRow: true,
      }),
    };
  }, [brandTag, films, reels, validCarousels]);

  const totalCount = films.length + reels.length + validCarousels.length;
  if (totalCount === 0) return null;

  const countParts = [
    films.length > 0 ? `${films.length} ${films.length === 1 ? "Film" : "Films"}` : "",
    reels.length > 0 ? `${reels.length} ${reels.length === 1 ? "Reel" : "Reels"}` : "",
    validCarousels.length > 0
      ? `${validCarousels.length} ${validCarousels.length === 1 ? "Carousel" : "Carousels"}`
      : "",
  ].filter(Boolean);

  return (
    <section
      aria-label={`${clientName} brand films, reels, and carousels`}
      className="relative z-[1] bg-white px-[5%] pt-8 pb-12 text-black md:pt-10 md:pb-16"
    >
      <div className="mb-8 flex flex-col gap-2 border-t border-black/10 pt-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="type-display-3 font-medium tracking-[-0.02em] text-black">
            {validCarousels.length > 0
              ? "Brand Films, Reels & Carousels"
              : "Brand Films & Reels"}
          </h2>
          <p className="mt-1.5 text-[15px] text-[#55555E]">
            Every film, vertical reel, and campaign carousel produced for {clientName}.
          </p>
        </div>
        <p className="text-[14px] font-medium text-black/70">
          {countParts.join(" · ")}
        </p>
      </div>

      <ul className={layout.gridClassName}>
        {layout.packed.map(({ item, spanClass }, idx) =>
          item.kind === "video" ? (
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
          ) : (
            <CuetoneFeedCard
              key={item.id}
              title={item.title}
              tag={item.tag}
              kind="photo"
              ctaLabel={item.ctaLabel}
              orientation="portrait"
              imageSrc={item.slides[0].src}
              imageAlt={item.slides[0].alt}
              imageWidth={item.slides[0].width}
              imageHeight={item.slides[0].height}
              slides={item.slides}
              spanClass={spanClass}
              priority={idx < 4}
              onSelect={(_rect, slideIndex) =>
                setActiveLightbox({ slides: item.slides, index: slideIndex })
              }
            />
          )
        )}
      </ul>

      <FilmTheatreModal
        video={activeFilm?.video ?? null}
        clientName={clientName}
        originRect={activeFilm?.originRect ?? null}
        onClose={() => setActiveFilm(null)}
      />

      <Lightbox
        images={activeLightbox?.slides ?? []}
        activeIndex={activeLightbox?.index ?? null}
        onIndexChange={(idx) =>
          setActiveLightbox((prev) =>
            idx === null || !prev ? null : { slides: prev.slides, index: idx }
          )
        }
      />
    </section>
  );
}

