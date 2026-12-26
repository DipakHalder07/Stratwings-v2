"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import type { MediaAsset } from "@/types/common";
import { StratwingsMark } from "@/components/brand/StratwingsLogo";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { cn } from "@/lib/utils";
import "./cuetone-feed.css";

export const CUETONE_BENTO_PATTERN = [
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

export interface CuetoneCardSourceRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface CuetoneFeedCardProps {
  title: string;
  tag: string;
  kind: "video" | "photo";
  ctaLabel?: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  /** Optional carousel stills for multi-segment story bar playback on photo cards */
  slides?: MediaAsset[];
  videoUrl?: string;
  orientation?: "landscape" | "portrait";
  spanClass?: string;
  priority?: boolean;
  onSelect: (rect: CuetoneCardSourceRect, slideIndex: number) => void;
}

const STORY_SEGMENT_MS = 2600;
const HOVER_INTENT_MS = 140;

/**
 * Shared Cuetone `.feed` bento card used across `/work`, `/work/videos` and case studies.
 * At rest a card is a single optimized still. The video (or the extra gallery stills) mounts only
 * while the card is hovered or keyboard-focused, so a long feed never loads or decodes many videos.
 */
export function CuetoneFeedCard({
  title,
  tag,
  kind,
  ctaLabel = "Watch Film",
  imageSrc,
  imageAlt,
  imageWidth,
  imageHeight,
  slides,
  videoUrl,
  orientation = "landscape",
  spanClass = "lg:col-span-6 lg:row-span-2",
  priority = false,
  onSelect,
}: CuetoneFeedCardProps) {
  const containerRef = React.useRef<HTMLButtonElement>(null);
  const hoverTimerRef = React.useRef<number | null>(null);
  const videoFillRef = React.useRef<HTMLSpanElement>(null);
  const toastTimerRef = React.useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isLiked, setIsLiked] = React.useState(false);
  const [likeBurst, setLikeBurst] = React.useState(0);
  const [isActive, setIsActive] = React.useState(false);
  const [isVideoReady, setIsVideoReady] = React.useState(false);
  const [showExtraSlides, setShowExtraSlides] = React.useState(false);
  const [activeSlide, setActiveSlide] = React.useState(0);
  const [copiedToast, setCopiedToast] = React.useState(false);

  const photoSlides = React.useMemo<MediaAsset[]>(() => {
    if (slides && slides.length > 0) return slides;
    return [
      {
        src: imageSrc,
        alt: imageAlt,
        width: imageWidth,
        height: imageHeight,
      },
    ];
  }, [imageAlt, imageHeight, imageSrc, imageWidth, slides]);

  const segmentCount = kind === "video" ? 1 : photoSlides.length;

  const activate = (delay: number) => {
    if (prefersReducedMotion) return;
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => {
      hoverTimerRef.current = null;
      setIsActive(true);
      setShowExtraSlides(true);
    }, delay);
  };

  const deactivate = () => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = null;
    setIsActive(false);
    setIsVideoReady(false);
  };

  // Cycle gallery stills only while the card is active
  React.useEffect(() => {
    if (!isActive || kind !== "photo" || photoSlides.length <= 1) return;
    const id = window.setInterval(
      () => setActiveSlide((prev) => (prev + 1) % photoSlides.length),
      STORY_SEGMENT_MS
    );
    return () => window.clearInterval(id);
  }, [isActive, kind, photoSlides.length]);

  React.useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (hoverTimerRef.current) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  const handleClick = () => {
    const r = containerRef.current?.getBoundingClientRect();
    deactivate();
    onSelect(
      r
        ? { top: r.top, left: r.left, width: r.width, height: r.height }
        : { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight },
      activeSlide
    );
  };

  const handleShare = async () => {
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard && shareUrl) {
        await navigator.clipboard.writeText(shareUrl);
      }
    } catch {
      // Ignore clipboard permission errors cleanly
    }
    setCopiedToast(true);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setCopiedToast(false);
    }, 1800);
  };

  return (
    <li
      onPointerMove={(e) => {
        // Zero movement means the page scrolled under a resting cursor: do not start playback
        const moved = e.movementX !== 0 || e.movementY !== 0;
        if (e.pointerType === "mouse" && moved && !isActive && !hoverTimerRef.current) {
          activate(HOVER_INTENT_MS);
        }
      }}
      onPointerLeave={deactivate}
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) activate(0);
      }}
      onBlur={deactivate}
      className={cn(
        "feed-card relative list-none overflow-hidden rounded-[clamp(0.75rem,1.2vw,1.5rem)] bg-[#0E0E11]",
        orientation === "portrait"
          ? "min-h-[430px] sm:min-h-[380px] lg:min-h-0"
          : "min-h-[240px] sm:min-h-[280px] lg:min-h-0",
        spanClass
      )}
    >
      <button
        ref={containerRef}
        type="button"
        onClick={handleClick}
        aria-label={`${ctaLabel}: ${title}`}
        className="relative block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
      >
        {(videoUrl || !showExtraSlides ? photoSlides.slice(0, 1) : photoSlides).map(
          (slide, idx) => (
            <SkeletonImage
              key={`${slide.src}-${idx}`}
              src={slide.src}
              alt={idx === 0 ? slide.alt || imageAlt : ""}
              width={slide.width}
              height={slide.height}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
              skeletonTone="dark"
              skeletonSize="md"
              sizes={
                orientation === "portrait"
                  ? "(min-width: 1024px) 24vw, (min-width: 640px) 46vw, 90vw"
                  : "(min-width: 1024px) 46vw, (min-width: 640px) 46vw, 90vw"
              }
              className={cn(
                "absolute inset-0 h-full w-full object-cover",
                idx === activeSlide || videoUrl ? "opacity-100" : "opacity-0"
              )}
            />
          )
        )}
        {videoUrl && isActive ? (
          <video
            src={videoUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onPlaying={() => setIsVideoReady(true)}
            onTimeUpdate={(e) => {
              const { currentTime, duration } = e.currentTarget;
              if (videoFillRef.current && duration > 0) {
                videoFillRef.current.style.transform = `scaleX(${currentTime / duration})`;
              }
            }}
            className={cn(
              "absolute inset-0 z-[2] h-full w-full object-cover",
              isVideoReady ? "opacity-100" : "opacity-0"
            )}
          />
        ) : null}

        {/* Cuetone `.feed` overlay (smooth slide-and-fade on desktop hover/focus; visible on touch) */}
        <div className="feed-overlay">
          {/* `.feed__top`: Progress bars + crisp white Stratwings badge + exact Reels/Carousel SVG */}
          <div className="feed-top absolute inset-x-0 top-0 z-10 grid gap-[0.7rem] px-3.5 pt-3 sm:px-[clamp(1rem,1.9vw,2rem)]">
            {kind === "video" ? (
              <div aria-hidden="true" className="feed-progress flex h-[3px] gap-1">
                <span className="relative flex-1 overflow-hidden rounded-full bg-white/35">
                  <span
                    ref={videoFillRef}
                    className="absolute inset-0 origin-left bg-white"
                    style={{ transform: "scaleX(0)" }}
                  />
                </span>
              </div>
            ) : segmentCount > 1 ? (
              <div aria-hidden="true" className="feed-progress flex h-[3px] gap-1">
                {photoSlides.map((_, idx) => (
                  <span
                    key={idx}
                    className="relative flex-1 overflow-hidden rounded-full bg-white/35"
                  >
                    <span
                      className={cn(
                        "absolute inset-0 origin-left bg-white",
                        idx === activeSlide && isActive && "feed-segment-run"
                      )}
                      style={{ transform: idx < activeSlide ? "scaleX(1)" : "scaleX(0)" }}
                    />
                  </span>
                ))}
              </div>
            ) : null}

            <div className="flex items-center gap-[0.55rem]">
              <span
                aria-hidden="true"
                className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2257EB] ring-2 ring-white"
              >
                <StratwingsMark tone="on-accent" className="h-[18px] w-[15px]" />
              </span>
              <span className="text-[0.85rem] font-medium text-white [text-shadow:0_1px_6px_rgba(14,14,15,0.35)]">
                stratwings
              </span>
              <span className="ml-auto text-white">
                {kind === "video" ? (
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-[1.35rem] w-[1.35rem] fill-none stroke-white [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.8] [filter:drop-shadow(0_1px_4px_rgba(14,14,15,0.4))]"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <path d="M3 8.5h18M8 3l3 5.5M14 3l3 5.5M10.5 12v5l4.5-2.5z" />
                  </svg>
                ) : segmentCount > 1 ? (
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-[1.35rem] w-[1.35rem] fill-none stroke-white [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.8] [filter:drop-shadow(0_1px_4px_rgba(14,14,15,0.4))]"
                  >
                    <rect x="7" y="7" width="14" height="14" rx="3" />
                    <path d="M17 4H6a3 3 0 0 0-3 3v11" />
                  </svg>
                ) : null}
              </span>
            </div>
          </div>

          {/* `.feed__cap`: Uppercase heavy title + hashtag + crisp white pill CTA */}
          <div className="feed-cap absolute bottom-4 left-3.5 right-[calc(0.875rem+3.4rem)] z-10 grid justify-items-start gap-[0.35rem] sm:bottom-[clamp(1.1rem,2vw,2rem)] sm:left-[clamp(1rem,1.9vw,2rem)] sm:right-[calc(clamp(1rem,1.9vw,2rem)+3.4rem)]">
            <h3 className="font-display text-[clamp(0.95rem,3.4cqw,1.2rem)] font-semibold leading-[1.25] tracking-[-0.01em] text-white [text-wrap:balance]">
              {title}
            </h3>
            <p className="text-[0.8rem] font-normal text-white/80">#{tag}</p>
            <span className="feed-cta mt-1 hidden items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[0.75rem] font-semibold leading-none text-[#0E0E0F] sm:inline-flex">
              <span>{ctaLabel}</span>
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </div>
      </button>

      {/* Sibling `.feed__rail` bottom-right controls */}
      <div className="feed-rail pointer-events-none absolute right-4 bottom-4 z-20 flex flex-col items-center gap-[0.6rem] sm:right-[clamp(1.25rem,2.2vw,2rem)] sm:bottom-[clamp(1.25rem,2.2vw,2rem)]">
        <button
          type="button"
          aria-pressed={isLiked}
          aria-label={isLiked ? "Unlike item" : "Like item"}
          onClick={() => {
            setIsLiked((prev) => {
              const next = !prev;
              if (next) setLikeBurst((b) => b + 1);
              return next;
            });
          }}
          className={cn(
            "feed-act pointer-events-auto relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#0E0E0F]/50 text-white",
            isLiked && "is-liked"
          )}
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-5 w-5 overflow-visible fill-none stroke-white [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.9]"
          >
            <path d="M12 20.5s-7.5-4.6-9.3-9.2C1.5 8 3.7 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.5 0 5.7 3.5 4.5 6.8-1.8 4.6-9.3 9.2-9.3 9.2Z" />
          </svg>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <span
              key={`${likeBurst}-${n}`}
              aria-hidden="true"
              className={cn("feed-spark", likeBurst > 0 && isLiked && "is-go")}
              style={{ ["--a" as string]: `${n * 60 - 30}deg` }}
            />
          ))}
        </button>

        <button
          type="button"
          aria-label={`Share ${title}`}
          onClick={() => void handleShare()}
          className="feed-act pointer-events-auto relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#0E0E0F]/50 text-white"
        >
          <span
            aria-live="polite"
            className={cn(
              "feed-toast pointer-events-none absolute right-[calc(100%+0.6rem)] whitespace-nowrap rounded-full bg-white text-xs font-semibold text-[#0E0E0F]",
              copiedToast ? "is-on px-3 py-1" : "p-0"
            )}
          >
            {copiedToast ? "Copied!" : ""}
          </span>
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-5 w-5 fill-none stroke-white [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.9]"
          >
            <path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5 21 3Z" />
          </svg>
        </button>
      </div>
    </li>
  );
}

