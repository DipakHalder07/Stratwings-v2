"use client";

import * as React from "react";
import { SkeletonImage } from "@/components/shared/SkeletonImage";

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

  return (
    <section
      aria-label="Stratwings team gallery"
      className="relative z-[1] overflow-x-clip bg-transparent px-5 pb-10 pt-0 sm:px-9 sm:pb-14 lg:px-[72px]"
    >
      <div className="w-full">
        {/* Stacked White-Bordered Photo Deck */}
        <div className="relative mx-auto py-5 sm:py-7">
          <div className="relative aspect-[16/10] w-full sm:aspect-[2/1] lg:aspect-auto lg:h-[520px]">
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
                  className={`absolute inset-0 rounded-[14px] bg-white p-2 shadow-[0_18px_46px_-18px_rgba(14,14,17,0.22),0_2px_10px_rgba(14,14,17,0.06)] ring-1 ring-black/[0.06] dark:bg-[#111624] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] dark:ring-white/12 sm:rounded-[18px] sm:p-3.5 motion-safe:transition-[transform,opacity] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isFront
                      ? "cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
                      : "pointer-events-none"
                  }`}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[8px] bg-[#EFECE6] sm:rounded-[10px]">
                    <SkeletonImage
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      priority={index === 0}
                      loading="eager"
                      sizes="(min-width: 1280px) 1368px, 92vw"
                      className={
                        photo.objectPosition === "top"
                          ? "object-cover object-top"
                          : "object-cover object-center"
                      }
                      skeletonTone="light"
                      skeletonSize="lg"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
