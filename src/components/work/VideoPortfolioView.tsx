"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import type { CommercialVideoItem } from "@data/portfolios";
import type { VideoAsset } from "@/types/common";
import { PhoneMockup } from "@/components/shared/PhoneMockup";
import { CosmicBlueBackdrop } from "@/components/shared/CosmicBlueBackdrop";
import {
  FilmTheatreModal,
  type SourceRect,
} from "@/components/work/FilmTheatreModal";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface VideoPortfolioViewProps {
  commercialFilms: CommercialVideoItem[];
  reels: VideoAsset[];
}

/** Cuetone-style dense 12-column bento grid spans matching asymmetrical mosaic geometry. */
const BENTO_PATTERN = [
  "lg:col-span-7 lg:row-span-3",
  "lg:col-span-5 lg:row-span-3",
  "lg:col-span-4 lg:row-span-2",
  "lg:col-span-4 lg:row-span-2",
  "lg:col-span-4 lg:row-span-2",
  "lg:col-span-5 lg:row-span-3",
  "lg:col-span-7 lg:row-span-3",
  "lg:col-span-6 lg:row-span-2",
  "lg:col-span-6 lg:row-span-2",
];

function BentoVideoPreviewCard({
  item,
  spanClass,
  onSelect,
}: {
  item: CommercialVideoItem;
  spanClass: string;
  onSelect: (rect: SourceRect) => void;
}) {
  const cardRef = React.useRef<HTMLButtonElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();

  React.useEffect(() => {
    if (prefersReducedMotion) return;
    const card = cardRef.current;
    const vid = videoRef.current;
    if (!card || !vid) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          void vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { rootMargin: "120px 0px", threshold: 0.15 }
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const handleClick = () => {
    const r = cardRef.current?.getBoundingClientRect();
    onSelect(
      r
        ? { top: r.top, left: r.left, width: r.width, height: r.height }
        : { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight }
    );
  };

  return (
    <li className={cn("list-none", spanClass)}>
      <button
        ref={cardRef}
        type="button"
        onClick={handleClick}
        aria-label={`Play ${item.title} by ${item.client}`}
        className="relative block h-full min-h-[240px] w-full cursor-pointer overflow-hidden rounded-[12px] bg-[#0E0E11] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:min-h-[280px] lg:min-h-0"
      >
        <video
          ref={videoRef}
          src={item.video.url}
          poster={item.video.poster.src}
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Subtle bottom scrim for clean title */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
        />

        <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-white/75">
            {item.client}
          </p>
          <h3 className="mt-1 text-base font-bold leading-snug text-white sm:text-lg lg:text-xl">
            {item.title}
          </h3>
        </div>
      </button>
    </li>
  );
}

export function VideoPortfolioView({
  commercialFilms,
  reels,
}: VideoPortfolioViewProps) {
  const reelsSectionRef = React.useRef<HTMLElement>(null);
  const [activeFilm, setActiveFilm] = React.useState<{
    video: VideoAsset;
    clientName: string;
    originRect: SourceRect;
  } | null>(null);

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-portfolio-reel-phone]", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: reelsSectionRef.current,
            start: "top 82%",
            once: true,
          },
        });
      }, reelsSectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div className="bg-white text-black">
      {/* Band 1: Cuetone-Style Dense 12-Column Live Video Preview Mosaic */}
      <section
        aria-label="Commercial Brand Films"
        className="bg-white px-[5%] pb-16 md:pb-20"
      >
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-12 lg:auto-rows-[clamp(6.8rem,9.2vw,10.5rem)] lg:gap-5">
          {commercialFilms.map((item, idx) => (
            <BentoVideoPreviewCard
              key={item.id}
              item={item}
              spanClass={BENTO_PATTERN[idx % BENTO_PATTERN.length] ?? "lg:col-span-6 lg:row-span-2"}
              onSelect={(rect) =>
                setActiveFilm({
                  video: item.video,
                  clientName: item.client,
                  originRect: rect,
                })
              }
            />
          ))}
        </ul>
      </section>

      {/* Band 2: Pure Black Stage with Light Blue Gradient for Vertical 9:16 Reels */}
      <section
        ref={reelsSectionRef}
        aria-label="Vertical 9:16 Reels Showcase"
        className="relative overflow-hidden bg-black py-18 text-white md:py-24"
      >
        <CosmicBlueBackdrop />

        <div className="relative z-10 w-full px-5 sm:px-9 lg:px-[72px]">
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="type-display-2 font-bold text-white">
                Vertical Reels Built For Organic Recall
              </h2>
            </div>
            <p className="max-w-xs text-sm text-white/75">
              Tap Play inside any frame for native 9:16 sound-on playback — audio automatically
              switches cleanly between Reels.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {reels.map((reel) => (
              <div
                key={reel.id}
                data-portfolio-reel-phone
                className="flex w-full justify-center"
              >
                <PhoneMockup video={reel} className="max-w-[264px]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cuetone Fullscreen Cinema Theatre Player */}
      <FilmTheatreModal
        video={activeFilm?.video ?? null}
        clientName={activeFilm?.clientName}
        originRect={activeFilm?.originRect ?? null}
        onClose={() => setActiveFilm(null)}
      />
    </div>
  );
}
