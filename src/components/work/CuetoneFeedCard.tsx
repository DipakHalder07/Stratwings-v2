"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import type { MediaAsset } from "@/types/common";
import { StratwingsMark } from "@/components/brand/StratwingsLogo";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { cn } from "@/lib/utils";
import "./cuetone-feed.css";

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
  priority?: boolean;
  onSelect: (rect: CuetoneCardSourceRect, slideIndex: number) => void;
}

const STORY_SEGMENT_MS = 2600;
const HOVER_INTENT_MS = 140;
/** Keeps a lone vertical card, or a film on a very wide screen, from outgrowing the viewport. */
export const MAX_CARD_HEIGHT_PX = 840;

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
  priority = false,
  onSelect,
}: CuetoneFeedCardProps) {
  const containerRef = React.useRef<HTMLButtonElement>(null);
  const hoverTimerRef = React.useRef<number | null>(null);
  const videoFillRef = React.useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isActive, setIsActive] = React.useState(false);
  /** A finger is down on the card. `:active` is not dependable on touch browsers. */
  const [isPressed, setIsPressed] = React.useState(false);
  const [isVideoReady, setIsVideoReady] = React.useState(false);
  const [showExtraSlides, setShowExtraSlides] = React.useState(false);
  const [activeSlide, setActiveSlide] = React.useState(0);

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

  const ratio = imageWidth / imageHeight;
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

  return (
    <li
      data-pressed={isPressed ? "" : undefined}
      onPointerDown={(e) => {
        if (e.pointerType === "touch") setIsPressed(true);
      }}
      onPointerUp={() => setIsPressed(false)}
      onPointerCancel={() => setIsPressed(false)}
      onPointerMove={(e) => {
        // Zero movement means the page scrolled under a resting cursor: do not start playback
        const moved = e.movementX !== 0 || e.movementY !== 0;
        if (e.pointerType === "mouse" && moved && !isActive && !hoverTimerRef.current) {
          activate(HOVER_INTENT_MS);
        }
      }}
      onPointerLeave={() => {
        setIsPressed(false);
        deactivate();
      }}
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) activate(0);
      }}
      onBlur={deactivate}
      className="feed-card relative min-w-0 list-none overflow-hidden rounded-[clamp(0.75rem,1.2vw,1.5rem)] bg-[#0E0E11]"
      // Width proportional to the media ratio gives every card in a row the same height, uncropped
      style={{
        aspectRatio: ratio,
        // Grow factors that sum below 1 would leave part of the row empty, hence the x100
        flex: `${ratio * 100} 1 calc(var(--feed-row) * ${ratio})`,
        maxWidth: `min(100%, ${Math.round(ratio * MAX_CARD_HEIGHT_PX)}px)`,
      }}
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
                ratio < 1
                  ? "(min-width: 1024px) 24vw, 46vw"
                  : "(min-width: 1024px) 54vw, 92vw"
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

        {/* Phones have no hover preview, so videos carry a play button there */}
        {kind === "video" ? (
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 z-[5] flex size-[clamp(1.875rem,10cqw,2.25rem)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/25 backdrop-blur-md sm:hidden"
          >
            <svg viewBox="0 0 24 24" className="ml-[6%] size-[46%] fill-white">
              <path d="M7 4.6v14.8a1 1 0 0 0 1.52.85l12-7.4a1 1 0 0 0 0-1.7l-12-7.4A1 1 0 0 0 7 4.6z" />
            </svg>
          </span>
        ) : null}

        {/* Cuetone `.feed` overlay (smooth slide-and-fade on desktop hover/focus; only while pressed on touch) */}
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

          {/* `.feed__cap`: Uppercase heavy title + hashtag */}
          <div className="feed-cap absolute bottom-4 left-3.5 right-3.5 z-10 grid justify-items-start gap-[0.35rem] sm:bottom-[clamp(1.1rem,2vw,2rem)] sm:left-[clamp(1rem,1.9vw,2rem)] sm:right-[clamp(1rem,1.9vw,2rem)]">
            <h3 className="font-display text-[clamp(0.95rem,3.4cqw,1.2rem)] font-semibold leading-[1.25] tracking-[-0.01em] text-white [text-wrap:balance]">
              {title}
            </h3>
            <p className="text-[0.8rem] font-normal text-white/80">#{tag}</p>
          </div>
        </div>
      </button>
    </li>
  );
}

