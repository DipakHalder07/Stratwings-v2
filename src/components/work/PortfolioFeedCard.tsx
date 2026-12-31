"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import type { MediaAsset } from "@/types/common";
import { StratwingsMark } from "@/components/brand/StratwingsLogo";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { useWorkItemLike } from "@/lib/work-likes-client";
import { cn } from "@/lib/utils";
import "./portfolio-feed.css";

export interface PortfolioCardSourceRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface PortfolioFeedCardProps {
  itemId?: string;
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
  onSelect: (rect: PortfolioCardSourceRect, slideIndex: number) => void;
}

const STORY_SEGMENT_MS = 2600;
const HOVER_INTENT_MS = 140;
/** Keeps a lone vertical card, or a film on a very wide screen, from outgrowing the viewport. */
export const MAX_CARD_HEIGHT_PX = 840;
const SPARK_ANGLES = [0, 60, 120, 180, 240, 300];

/**
 * Shared `.feed-card` bento card used across `/work`, `/work/videos` and case studies.
 * At rest a card is a single optimized still. The video (or the extra gallery stills) mounts only
 * while the card is hovered or keyboard-focused, so a long feed never loads or decodes many videos.
 */
export function PortfolioFeedCard({
  itemId,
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
}: PortfolioFeedCardProps) {
  const containerRef = React.useRef<HTMLButtonElement>(null);
  const hoverTimerRef = React.useRef<number | null>(null);
  const sparkTimerRef = React.useRef<number | null>(null);
  const videoFillRef = React.useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isActive, setIsActive] = React.useState(false);
  /** A finger is down on the card. `:active` is not dependable on touch browsers. */
  const [isPressed, setIsPressed] = React.useState(false);
  const [isVideoReady, setIsVideoReady] = React.useState(false);
  const [showExtraSlides, setShowExtraSlides] = React.useState(false);
  const [activeSlide, setActiveSlide] = React.useState(0);
  const [sparking, setSparking] = React.useState(false);

  const stableId = React.useMemo(
    () =>
      itemId ||
      `${kind}-${tag}-${title}`
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, "-")
        .slice(0, 140),
    [itemId, kind, tag, title]
  );

  const { liked, count, toggle: toggleLike } = useWorkItemLike({
    itemId: stableId,
    itemTitle: title,
    itemTag: tag,
    itemKind: kind,
  });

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
      if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
      if (sparkTimerRef.current) window.clearTimeout(sparkTimerRef.current);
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

  const handleLikeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (!liked && !prefersReducedMotion) {
      setSparking(true);
      if (sparkTimerRef.current) window.clearTimeout(sparkTimerRef.current);
      sparkTimerRef.current = window.setTimeout(() => setSparking(false), 620);
    }
    void toggleLike();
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
              skeletonTone="light"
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

        {/* Feed card overlay (smooth slide-and-fade on desktop hover/focus; only while pressed on touch) */}
        <div className="feed-overlay">
          {/* Top bar: progress segments + Stratwings badge + format icon */}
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

          {/* Caption: title + hashtag */}
          <div className="feed-cap absolute bottom-4 left-3.5 right-16 z-10 grid justify-items-start gap-[0.35rem] sm:bottom-[clamp(1.1rem,2vw,2rem)] sm:left-[clamp(1rem,1.9vw,2rem)] sm:right-20">
            <h3 className="font-display text-[clamp(0.95rem,3.4cqw,1.2rem)] font-semibold leading-[1.25] tracking-[-0.01em] text-white [text-wrap:balance]">
              {title}
            </h3>
            <p className="text-[0.8rem] font-normal text-white/80">#{tag}</p>
          </div>
        </div>
      </button>

      {/* Sibling Like Action Rail (avoids nested button inside button) */}
      <div className="feed-rail pointer-events-none absolute right-3 bottom-4 z-20 flex flex-col items-center gap-1.5 sm:right-[clamp(0.9rem,1.8vw,1.75rem)] sm:bottom-[clamp(1rem,2vw,1.85rem)]">
        <button
          type="button"
          onClick={handleLikeClick}
          aria-pressed={liked}
          aria-label={liked ? `Unlike ${title}` : `Like ${title}`}
          className={cn(
            "feed-act pointer-events-auto relative flex h-10 min-w-10 cursor-pointer items-center justify-center gap-1 rounded-full border border-white/25 bg-black/40 px-2.5 text-white backdrop-blur-md",
            liked && "is-liked !opacity-100 !translate-x-0"
          )}
        >
          {SPARK_ANGLES.map((angle) => (
            <span
              key={angle}
              aria-hidden="true"
              className={cn("feed-spark", sparking && "is-go")}
              style={{ "--a": `${angle}deg` } as React.CSSProperties}
            />
          ))}
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-[1.15rem] w-[1.15rem] shrink-0 fill-none stroke-white [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]"
          >
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
          {count > 0 ? (
            <span className="text-[11px] font-semibold tabular-nums text-white">
              {count}
            </span>
          ) : null}
        </button>
      </div>
    </li>
  );
}
