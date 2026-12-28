"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { MediaAsset } from "@/types/common";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 3600;

interface BannerCarouselProps {
  brand: string;
  title: string;
  slides: MediaAsset[];
  /** Responsive slide width; slides sit 12px apart. */
  slideClassName: string;
  sizes: string;
  /** Offsets autoplay so neighbouring carousels don't all move together. */
  startDelayMs?: number;
  priority?: boolean;
  onOpen: (index: number) => void;
}

/** Swipeable campaign banner set: native scroll-snap track, arrows, dots, and gentle autoplay. */
export function BannerCarousel({
  brand,
  title,
  slides,
  slideClassName,
  sizes,
  startDelayMs = 0,
  priority = false,
  onOpen,
}: BannerCarouselProps) {
  const trackRef = React.useRef<HTMLUListElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [position, setPosition] = React.useState({ index: 0, last: slides.length - 1 });
  const [inView, setInView] = React.useState(false);
  const [paused, setPaused] = React.useState(false);
  const [userTookOver, setUserTookOver] = React.useState(false);

  const readPosition = React.useCallback(() => {
    const track = trackRef.current;
    const first = track?.children[0] as HTMLElement | undefined;
    const second = track?.children[1] as HTMLElement | undefined;
    if (!track || !first || !second) return;
    const step = second.offsetLeft - first.offsetLeft;
    if (step <= 0) return;
    const index = Math.round(track.scrollLeft / step);
    const last = Math.round((track.scrollWidth - track.clientWidth) / step);
    setPosition((prev) => (prev.index === index && prev.last === last ? prev : { index, last }));
  }, []);

  React.useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const ro = new ResizeObserver(readPosition);
    ro.observe(track);
    const io = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), {
      threshold: 0.4,
    });
    io.observe(track);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [readPosition]);

  const goTo = React.useCallback(
    (index: number) => {
      const track = trackRef.current;
      const first = track?.children[0] as HTMLElement | undefined;
      const target = track?.children[index] as HTMLElement | undefined;
      if (!track || !first || !target) return;
      track.scrollTo({
        left: target.offsetLeft - first.offsetLeft,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    },
    [prefersReducedMotion]
  );

  const { index, last } = position;
  const autoplay = inView && !paused && !userTookOver && !prefersReducedMotion && last > 0;

  React.useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(
      () => goTo(index >= last ? 0 : index + 1),
      AUTOPLAY_MS + (index === 0 ? startDelayMs : 0)
    );
    return () => window.clearTimeout(timer);
  }, [autoplay, goTo, index, last, startDelayMs]);

  const step = (direction: 1 | -1) => {
    setUserTookOver(true);
    const next = index + direction;
    goTo(next < 0 ? last : next > last ? 0 : next);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label={`${brand}: ${title}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <ul
        ref={trackRef}
        onScroll={readPosition}
        onTouchStart={() => setUserTookOver(true)}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, idx) => (
          <li key={slide.src} className={cn("shrink-0 snap-start", slideClassName)}>
            <button
              type="button"
              data-cursor-text="View Banner"
              aria-label={`Open banner ${idx + 1} of ${slides.length}: ${slide.alt}`}
              onClick={() => onOpen(idx)}
              className="relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-[10px] bg-[#e6e5e5]"
            >
              <SkeletonImage
                src={slide.src}
                alt={slide.alt}
                fill
                loading={priority && idx < 2 ? "eager" : "lazy"}
                skeletonTone="light"
                skeletonSize="md"
                sizes={sizes}
                className="object-cover"
              />
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-base font-bold leading-[1.35] text-black">{brand}</h2>
          <p className="mt-0.5 text-sm leading-[1.4] text-[#555555]">{title}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span aria-hidden="true" className="mr-1 flex items-center gap-1.5">
            {Array.from({ length: last + 1 }, (_, dot) => (
              <span
                key={dot}
                className={cn(
                  "h-1.5 rounded-full",
                  dot === index ? "w-5 bg-black" : "w-1.5 bg-[#D4D8DD]"
                )}
              />
            ))}
          </span>
          <button
            type="button"
            aria-label={`Previous ${brand} banner`}
            onClick={() => step(-1)}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-black/20 bg-white text-black hover:border-black"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={`Next ${brand} banner`}
            onClick={() => step(1)}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-black/20 bg-white text-black hover:border-black"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
