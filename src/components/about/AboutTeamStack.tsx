"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface TeamStackPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  objectPosition?: "center" | "top";
}

interface AboutTeamStackProps {
  photos: TeamStackPhoto[];
  autoPlayMs?: number;
}

const STACK_TRANSFORMS = [
  "translate3d(0px, 0px, 0px) rotate(0deg) scale(1)",
  "translate3d(-6px, -12px, 0px) rotate(-2.35deg) scale(0.992)",
  "translate3d(8px, -10px, 0px) rotate(2.35deg) scale(0.985)",
  "translate3d(-4px, 10px, 0px) rotate(-1.35deg) scale(0.978)",
];

export function AboutTeamStack({
  photos,
  autoPlayMs = 4000,
}: AboutTeamStackProps) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const total = photos.length;

  const goNext = React.useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = React.useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  React.useEffect(() => {
    if (total <= 1 || autoPlayMs <= 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((prev) => (prev + 1) % total);
      }
    }, autoPlayMs);

    return () => window.clearInterval(timer);
  }, [activeIndex, total, autoPlayMs]);

  if (total === 0) return null;

  const activePhoto = photos[activeIndex] ?? photos[0];

  return (
    <section
      aria-label="Stratwings team gallery"
      className="relative z-[1] overflow-x-clip bg-transparent px-5 pb-14 pt-0 sm:px-9 sm:pb-20 lg:px-[72px]"
    >
      <div className="w-full">
        {/* Stacked White-Bordered Photo Deck */}
        <div className="relative mx-auto py-6 sm:py-9">
          <div className="relative aspect-[16/10] w-full sm:aspect-[16/9]">
            {photos.map((photo, index) => {
              const depth = (index - activeIndex + total) % total;
              const isFront = depth === 0;
              const transform =
                STACK_TRANSFORMS[Math.min(depth, STACK_TRANSFORMS.length - 1)];
              const zIndex = total - depth;

              return (
                <div
                  key={photo.id}
                  role={isFront ? "button" : undefined}
                  tabIndex={isFront ? 0 : -1}
                  aria-label={
                    isFront
                      ? `${photo.caption}. Click to view next team photo`
                      : undefined
                  }
                  aria-hidden={!isFront}
                  onClick={isFront ? goNext : undefined}
                  onKeyDown={
                    isFront
                      ? (event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            goNext();
                          } else if (event.key === "ArrowRight") {
                            event.preventDefault();
                            goNext();
                          } else if (event.key === "ArrowLeft") {
                            event.preventDefault();
                            goPrev();
                          }
                        }
                      : undefined
                  }
                  style={{
                    transform,
                    zIndex,
                    opacity: depth < 4 ? 1 : 0,
                  }}
                  className={`absolute inset-0 rounded-[14px] bg-white p-2 shadow-[0_18px_46px_-18px_rgba(14,14,17,0.22),0_2px_10px_rgba(14,14,17,0.06)] ring-1 ring-black/[0.06] sm:rounded-[18px] sm:p-3.5 motion-safe:transition-[transform,opacity] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isFront ? "cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-black" : "pointer-events-none"
                  }`}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[8px] bg-[#EFECE6] sm:rounded-[10px]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      priority={index === 0}
                      loading="eager"
                      sizes="(min-width: 1280px) 1220px, 90vw"
                      className={
                        photo.objectPosition === "top"
                          ? "object-cover object-top"
                          : "object-cover object-center"
                      }
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clean Metadata & Controls Below Frame (Zero Overlays on Photography) */}
        <div className="mt-4 flex items-center justify-between gap-4 px-1">
          <div className="flex items-center gap-3 text-sm text-[#66666E]">
            <span className="font-display font-semibold tabular-nums text-black">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <span aria-hidden="true" className="text-black/25">
              ·
            </span>
            <span>{activePhoto.caption}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous team photo"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-black hover:border-black cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next team photo"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-black hover:border-black cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
