"use client";

import * as React from "react";
import type { MediaAsset, VideoAsset } from "@/types/common";
import { Lightbox } from "@/components/shared/Lightbox";
import {
  CuetoneFeedCard,
  type CuetoneCardSourceRect,
} from "@/components/work/CuetoneFeedCard";
import { JustifiedFeed } from "@/components/work/JustifiedFeed";
import { getReelFeedMeta } from "@/components/work/reel-meta";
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
      video: VideoAsset;
    }
  | {
      id: string;
      kind: "carousel";
      title: string;
      tag: string;
      ctaLabel: string;
      slides: MediaAsset[];
    };

/** Width divided by height of the image a card shows at rest. */
function mediaRatio(item: CaseStudyFeedItem): number {
  const image = item.kind === "video" ? item.video.poster : item.slides[0];
  return image ? image.width / image.height : 1;
}

function stripBrandPrefix(rawTitle: string): string {
  const sepIndex = rawTitle.indexOf(": ");
  return sepIndex > 0 ? rawTitle.slice(sepIndex + 2).trim() : rawTitle.trim();
}

/**
 * Displays every film, vertical reel, and campaign carousel associated with a brand case study
 * in one uncropped, full-width feed with live previews, cinema playback, and Lightbox.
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

  const feedItems = React.useMemo<CaseStudyFeedItem[]>(() => {
    const filmItems: CaseStudyFeedItem[] = films.map((film) => ({
      id: film.id,
      kind: "video" as const,
      title: stripBrandPrefix(film.title),
      tag: brandTag,
      ctaLabel: "Watch Film",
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
        slides: carousel.slides,
      })
    );

    return [...filmItems, ...reelItems, ...carouselItems];
  }, [brandTag, films, reels, validCarousels]);

  const totalCount = films.length + reels.length + validCarousels.length;
  if (totalCount === 0) return null;

  // Single-image posters are posts, not carousels
  const postNoun = validCarousels.some((c) => c.slides.length === 1) ? "Post" : "Carousel";
  const mediaNoun = films.length > 0 ? "Brand Films, Reels" : "Reels";

  const countParts = [
    films.length > 0 ? `${films.length} ${films.length === 1 ? "Film" : "Films"}` : "",
    reels.length > 0 ? `${reels.length} ${reels.length === 1 ? "Reel" : "Reels"}` : "",
    validCarousels.length > 0
      ? `${validCarousels.length} ${postNoun}${validCarousels.length === 1 ? "" : "s"}`
      : "",
  ].filter(Boolean);

  return (
    <section
      aria-label={`${clientName} ${mediaNoun} and ${postNoun}s`}
      className="relative z-[1] bg-white px-[5%] pt-8 pb-12 text-black md:pt-10 md:pb-16"
    >
      <div className="mb-8 flex flex-col gap-2 border-t border-black/10 pt-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 data-gsap-split className="type-display-3 font-medium tracking-[-0.02em] text-black">
            {validCarousels.length > 0
              ? `${mediaNoun} & ${postNoun}s`
              : "Brand Films & Reels"}
          </h2>
          <p data-gsap-reveal className="mt-1.5 text-[15px] text-[#55555E]">
            {postNoun === "Post"
              ? `Reels and campaign posts produced for ${clientName}.`
              : `Every film, vertical reel, and campaign carousel produced for ${clientName}.`}
          </p>
        </div>
        <p className="text-[14px] font-medium text-black/70">
          {countParts.join(" · ")}
        </p>
      </div>

      <JustifiedFeed
        items={feedItems}
        ratioOf={mediaRatio}
        renderItem={(item, idx) =>
          item.kind === "video" ? (
            <CuetoneFeedCard
              key={item.id}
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
              imageSrc={item.slides[0].src}
              imageAlt={item.slides[0].alt}
              imageWidth={item.slides[0].width}
              imageHeight={item.slides[0].height}
              slides={item.slides}
              priority={idx < 4}
              onSelect={(_rect, slideIndex) =>
                setActiveLightbox({ slides: item.slides, index: slideIndex })
              }
            />
          )
        }
      />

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

