"use client";

import * as React from "react";
import type { MediaAsset } from "@/types/common";
import { Lightbox } from "@/components/shared/Lightbox";
import { CuetoneFeedCard } from "@/components/work/CuetoneFeedCard";

export interface CaseStudyCarouselItem {
  title: string;
  subtitle?: string;
  instagramUrl?: string;
  slides: MediaAsset[];
}

interface CaseStudyCarouselSectionProps {
  clientName: string;
  carousels: CaseStudyCarouselItem[];
}

/**
 * Displays a client's multi-slide Instagram campaign carousel(s) inside Cuetone
 * segmented story-slider cards (2.6s auto-advancing slides + Lightbox inspection).
 */
export function CaseStudyCarouselSection({
  clientName,
  carousels,
}: CaseStudyCarouselSectionProps) {
  const [activeLightbox, setActiveLightbox] = React.useState<{
    slides: MediaAsset[];
    index: number | null;
  } | null>(null);

  const validCarousels = carousels.filter((c) => c.slides.length > 0);
  if (validCarousels.length === 0) return null;

  const primary = validCarousels[0];
  const tag = clientName.toLowerCase().replace(/[^a-z0-9]+/g, "");
  const totalSlides = validCarousels.reduce((sum, c) => sum + c.slides.length, 0);

  return (
    <section
      aria-label={`${clientName} Instagram campaign carousel`}
      className="relative z-[1] bg-white px-[5%] pt-6 pb-12 text-black md:pt-8 md:pb-16"
    >
      <div className="mb-8 flex flex-col gap-2 border-t border-black/10 pt-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="type-display-3 font-medium tracking-[-0.02em] text-black">
            {validCarousels.length > 1 ? "Instagram Carousels" : primary.title}
          </h2>
          {validCarousels.length === 1 && primary.subtitle ? (
            <p className="mt-1.5 text-[15px] text-[#55555E]">
              {primary.subtitle}
            </p>
          ) : validCarousels.length > 1 ? (
            <p className="mt-1.5 text-[15px] text-[#55555E]">
              Multi-slide Instagram campaign carousels crafted for {clientName}.
            </p>
          ) : null}
        </div>
        <div className="flex items-center gap-4 text-[14px] font-medium text-black/75">
          <span>
            {validCarousels.length > 1
              ? `${validCarousels.length} Carousels · ${totalSlides} Slides`
              : `${primary.slides.length} ${primary.slides.length === 1 ? "Slide" : "Slides"}`}
          </span>
          {primary.instagramUrl ? (
            <a
              href={primary.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black underline underline-offset-4"
            >
              Instagram ↗
            </a>
          ) : null}
        </div>
      </div>

      <ul
        className={
          validCarousels.length > 1
            ? "mx-auto grid w-full max-w-[960px] grid-cols-1 gap-6 sm:grid-cols-2"
            : "mx-auto grid w-full max-w-[460px] grid-cols-1"
        }
      >
        {validCarousels.map((carousel) => {
          const firstSlide = carousel.slides[0];
          return (
            <CuetoneFeedCard
              key={carousel.title}
              title={carousel.title}
              tag={tag}
              kind="photo"
              ctaLabel="View Creative"
              imageSrc={firstSlide.src}
              imageAlt={firstSlide.alt}
              imageWidth={firstSlide.width}
              imageHeight={firstSlide.height}
              slides={carousel.slides}
              orientation="portrait"
              spanClass="aspect-[4/5]"
              priority
              onSelect={(_rect, slideIndex) =>
                setActiveLightbox({ slides: carousel.slides, index: slideIndex })
              }
            />
          );
        })}
      </ul>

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

