"use client";

import * as React from "react";
import type { MediaAsset } from "@/types/common";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { Lightbox } from "@/components/shared/Lightbox";

interface CaseStudyCarouselSectionProps {
  clientName: string;
  carousel: {
    title: string;
    subtitle?: string;
    instagramUrl?: string;
    slides: MediaAsset[];
  };
}

/**
 * Displays a client's multi-slide Instagram campaign carousel cleanly across a 5-up strip
 * with full-screen lightbox slide browsing. Zero overlays over imagery.
 */
export function CaseStudyCarouselSection({
  clientName,
  carousel,
}: CaseStudyCarouselSectionProps) {
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);

  if (carousel.slides.length === 0) return null;

  return (
    <section
      aria-label={`${clientName} Instagram campaign carousel`}
      className="relative z-[1] bg-white px-[5%] pt-6 pb-12 text-black md:pt-8 md:pb-16"
    >
      <div className="mb-8 flex flex-col gap-2 border-t border-black/10 pt-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="type-display-3 font-medium tracking-[-0.02em] text-black">
            {carousel.title}
          </h2>
          {carousel.subtitle ? (
            <p className="mt-1.5 text-[15px] text-[#55555E]">
              {carousel.subtitle}
            </p>
          ) : null}
        </div>
        <div className="flex items-center gap-4 text-[14px] font-medium text-black/75">
          <span>
            {carousel.slides.length}{" "}
            {carousel.slides.length === 1 ? "Slide" : "Slides"}
          </span>
          {carousel.instagramUrl ? (
            <a
              href={carousel.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black underline underline-offset-4"
            >
              Instagram ↗
            </a>
          ) : null}
        </div>
      </div>

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {carousel.slides.map((slide, idx) => (
          <li key={slide.src} className="list-none">
            <button
              type="button"
              data-cursor-text="View Slide"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open carousel slide ${idx + 1} of ${carousel.slides.length}: ${slide.alt}`}
              className="relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-[12px] bg-[#EFECE6] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <SkeletonImage
                src={slide.src}
                alt={slide.alt}
                fill
                loading="lazy"
                skeletonTone="light"
                skeletonSize="md"
                sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw"
                className="object-cover"
              />
            </button>
          </li>
        ))}
      </ul>

      <Lightbox
        images={carousel.slides}
        activeIndex={lightboxIndex}
        onIndexChange={setLightboxIndex}
      />
    </section>
  );
}

