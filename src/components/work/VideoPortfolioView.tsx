"use client";

import * as React from "react";
import { Clapperboard, Heart, Send } from "lucide-react";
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
  const containerRef = React.useRef<HTMLButtonElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();

  React.useEffect(() => {
    if (prefersReducedMotion) return;
    const card = containerRef.current;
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
    const r = containerRef.current?.getBoundingClientRect();
    onSelect(
      r
        ? { top: r.top, left: r.left, width: r.width, height: r.height }
        : { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight }
    );
  };

  const [isLiked, setIsLiked] = React.useState(false);

  return (
    <li className={cn("group relative list-none min-h-[240px] overflow-hidden rounded-[12px] bg-[#0E0E11] sm:min-h-[280px] lg:min-h-0", spanClass)}>
      <button
        ref={containerRef}
        type="button"
        onClick={handleClick}
        aria-label={`Play ${item.title} by ${item.client}`}
        className="relative block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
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

        {/* Instant Cuetone `.feed` overlay (visible cleanly on hover/focus desktop, and on touch devices) */}
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-4 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100 sm:p-5">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,14,15,0.45)_0%,rgba(14,14,15,0)_34%,rgba(14,14,15,0)_52%,rgba(14,14,15,0.72)_100%)]"
          />

          {/* `.feed__top`: Top horizontal story progress bar + `@stratwings` row */}
          <div className="relative z-10 grid gap-2.5">
            <div aria-hidden="true" className="flex h-[3px] gap-1">
              <span className="flex-1 overflow-hidden rounded-full bg-white/35">
                <span className="block h-full w-full origin-left bg-white/85" />
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2257EB] ring-2 ring-white"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white" aria-hidden="true">
                  <path d="M5 17.5L11.5 6h3.2L8.2 17.5H5zm6.5 0L18 6h3.2l-6.5 11.5h-3.2z" />
                </svg>
              </span>
              <span className="text-[15px] font-medium tracking-[0.01em] text-white [text-shadow:0_1px_6px_rgba(14,14,15,0.4)]">
                stratwings
              </span>
              <span className="ml-auto text-white [filter:drop-shadow(0_1px_4px_rgba(14,14,15,0.4))]">
                <Clapperboard className="h-[22px] w-[22px]" aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* `.feed__cap`: Bold uppercase title + hashtag + pill CTA */}
          <div className="relative z-10 grid max-w-[calc(100%-3.8rem)] justify-items-start gap-1">
            <h3 className="text-lg font-extrabold uppercase leading-[1.05] tracking-[-0.01em] text-white sm:text-xl lg:text-[22px]">
              {item.title}
            </h3>
            <p className="text-[15px] font-medium text-white/85">
              #{item.client.toLowerCase().replace(/[^a-z0-9]+/g, "")}
            </p>
            <span className="mt-1 hidden items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-bold uppercase tracking-[0.05em] text-[#0E0E11] sm:inline-flex">
              <span>Watch Film</span>
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </div>
      </button>

      {/* Sibling `.feed__rail` bottom-right actions (avoids nested button accessibility issue) */}
      <div className="pointer-events-none absolute right-4 bottom-4 z-20 flex flex-col gap-2.5 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100 sm:right-5 sm:bottom-5">
        <button
          type="button"
          aria-pressed={isLiked}
          aria-label={isLiked ? "Unlike film" : "Like film"}
          onClick={() => setIsLiked((v) => !v)}
          className="pointer-events-auto flex h-[46px] w-[46px] cursor-pointer items-center justify-center rounded-full bg-[#0E0E0F]/35 text-white backdrop-blur-[10px]"
        >
          <Heart
            className={cn(
              "h-[22px] w-[22px]",
              isLiked ? "fill-[#FF3B6B] stroke-[#FF3B6B]" : ""
            )}
          />
        </button>
        <span
          aria-hidden="true"
          className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#0E0E0F]/35 text-white backdrop-blur-[10px]"
        >
          <Send className="h-[22px] w-[22px]" />
        </span>
      </div>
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
