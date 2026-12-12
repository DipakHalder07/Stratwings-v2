"use client";

import * as React from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import type { MediaAsset } from "@/types/common";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { cn } from "@/lib/utils";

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
  spanClass?: string;
  priority?: boolean;
  onSelect: (rect: CuetoneCardSourceRect) => void;
}

const STORY_SEGMENT_MS = 2600;

/**
 * Shared Cuetone `.feed` bento card used across `/work` (All) and `/work/videos`:
 * - Video cards track real `currentTime / duration` playback progress continuously in view
 * - Multi-photo cards cycle gallery stills with Cuetone's 2.6s segmented progress bar
 * - Exact Reels / stacked-frame, Heart, Share (with copy toast), and Stratwings cobalt badge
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
  spanClass = "lg:col-span-6 lg:row-span-2",
  priority = false,
  onSelect,
}: CuetoneFeedCardProps) {
  const containerRef = React.useRef<HTMLButtonElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const videoFillRef = React.useRef<HTMLSpanElement>(null);
  const slideFillRefs = React.useRef<Array<HTMLSpanElement | null>>([]);
  const activeSlideRef = React.useRef(0);
  const toastTimerRef = React.useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isLiked, setIsLiked] = React.useState(false);
  const [isInView, setIsInView] = React.useState(false);
  const [slideState, setSlideState] = React.useState<{ prev: number; active: number }>({
    prev: 0,
    active: 0,
  });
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

  // Observe card visibility so playback and story progress bars only run while visible
  React.useEffect(() => {
    const card = containerRef.current;
    if (!card) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        setIsInView(visible);
        const vid = videoRef.current;
        if (vid && videoUrl && !prefersReducedMotion) {
          if (visible) {
            void vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        }
      },
      { rootMargin: "160px 0px", threshold: 0.08 }
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, [prefersReducedMotion, videoUrl]);

  // Continuous DOM-ref video playback bar synced to `video.currentTime / video.duration`
  React.useEffect(() => {
    if (kind !== "video" || !videoUrl || !isInView) return;
    const vid = videoRef.current;
    if (!vid) return;

    let rafId = 0;
    const syncVideoFill = () => {
      const fillEl = videoFillRef.current;
      if (fillEl && vid.duration && Number.isFinite(vid.duration) && vid.duration > 0) {
        const ratio = Math.min(1, Math.max(0, vid.currentTime / vid.duration));
        const visibleRatio = vid.currentTime > 0 ? Math.max(0.015, ratio) : 0;
        fillEl.style.transform = `scaleX(${visibleRatio})`;
      }
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(syncVideoFill);
      }
    };

    vid.addEventListener("timeupdate", syncVideoFill);
    rafId = window.requestAnimationFrame(syncVideoFill);

    return () => {
      window.cancelAnimationFrame(rafId);
      vid.removeEventListener("timeupdate", syncVideoFill);
    };
  }, [isInView, kind, prefersReducedMotion, videoUrl]);

  // Continuous Cuetone 2.6s segmented progress bar + multi-still cycling on photo stories
  React.useEffect(() => {
    if (kind !== "photo" || photoSlides.length <= 1 || !isInView) return;

    const applySlideTransforms = (activeIdx: number, activeProgress: number) => {
      slideFillRefs.current.forEach((fillEl, idx) => {
        if (!fillEl) return;
        const scale = idx < activeIdx ? 1 : idx === activeIdx ? activeProgress : 0;
        fillEl.style.transform = `scaleX(${scale})`;
      });
    };

    if (prefersReducedMotion) {
      applySlideTransforms(0, 1);
      return;
    }

    let rafId = 0;
    let currentSlide = activeSlideRef.current % photoSlides.length;
    let segmentStartedAt = performance.now();

    const tick = (now: number) => {
      const elapsed = now - segmentStartedAt;
      if (elapsed >= STORY_SEGMENT_MS) {
        const prevSlide = currentSlide;
        currentSlide = (currentSlide + 1) % photoSlides.length;
        activeSlideRef.current = currentSlide;
        segmentStartedAt = now;
        setSlideState({ prev: prevSlide, active: currentSlide });
        applySlideTransforms(currentSlide, 0);
      } else {
        applySlideTransforms(currentSlide, Math.min(1, Math.max(0, elapsed / STORY_SEGMENT_MS)));
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isInView, kind, photoSlides.length, prefersReducedMotion]);

  React.useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleClick = () => {
    const r = containerRef.current?.getBoundingClientRect();
    onSelect(
      r
        ? { top: r.top, left: r.left, width: r.width, height: r.height }
        : { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight }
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
      className={cn(
        "group relative list-none min-h-[240px] overflow-hidden rounded-[clamp(0.75rem,1.2vw,1.5rem)] bg-[#0E0E11] sm:min-h-[280px] lg:min-h-0",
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
        {videoUrl ? (
          <video
            ref={videoRef}
            src={videoUrl}
            poster={imageSrc}
            autoPlay={!prefersReducedMotion}
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          photoSlides.map((slide, idx) => {
            const isActive = idx === slideState.active;
            const isLeaving = idx === slideState.prev && slideState.prev !== slideState.active;
            const transitionStyle = prefersReducedMotion
              ? undefined
              : isLeaving
                ? "opacity 0.9s ease 0.85s"
                : "opacity 0.9s ease";
            const slideClassName = cn(
              "absolute inset-0 h-full w-full object-cover",
              isActive
                ? "z-[2] opacity-100"
                : isLeaving
                  ? "z-[1] opacity-0 pointer-events-none"
                  : "z-0 opacity-0 pointer-events-none"
            );

            if (idx === 0) {
              return (
                <SkeletonImage
                  key={`${slide.src}-${idx}`}
                  src={slide.src}
                  alt={slide.alt || imageAlt}
                  width={slide.width}
                  height={slide.height}
                  loading={priority ? "eager" : "lazy"}
                  skeletonTone="dark"
                  skeletonSize="md"
                  sizes="(min-width: 1024px) 50vw, (min-width: 640px) 48vw, 94vw"
                  style={{ transition: transitionStyle }}
                  className={slideClassName}
                />
              );
            }

            return (
              <Image
                key={`${slide.src}-${idx}`}
                src={slide.src}
                alt=""
                width={slide.width}
                height={slide.height}
                loading="eager"
                sizes="(min-width: 1024px) 50vw, (min-width: 640px) 48vw, 94vw"
                style={{ transition: transitionStyle }}
                className={slideClassName}
              />
            );
          })
        )}

        {/* Cuetone `.feed` overlay (desktop hover/focus-within + visible on touch devices) */}
        <div className="pointer-events-none absolute inset-0 z-10 text-white opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100">
          {/* Cuetone `.feed::before` + `.feed::after` dual scrims */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[38%] max-h-[9rem] bg-[linear-gradient(180deg,rgba(14,14,15,0.5)_0%,rgba(14,14,15,0)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-[linear-gradient(0deg,rgba(14,14,15,0.7)_0%,rgba(14,14,15,0)_100%)]"
          />

          {/* `.feed__top`: Progress bars + crisp white Stratwings badge + exact Reels/Carousel SVG */}
          <div className="absolute inset-x-0 top-0 z-10 grid gap-[0.7rem] px-4 pt-3 sm:px-[clamp(1.25rem,2.2vw,2rem)]">
            {kind === "video" ? (
              <div aria-hidden="true" className="flex h-[3px] gap-1">
                <span className="relative flex-1 overflow-hidden rounded-full bg-white/35">
                  <span
                    ref={videoFillRef}
                    className="absolute inset-0 origin-left bg-white"
                    style={{ transform: "scaleX(0)" }}
                  />
                </span>
              </div>
            ) : segmentCount > 1 ? (
              <div aria-hidden="true" className="flex h-[3px] gap-1">
                {photoSlides.map((_, idx) => (
                  <span
                    key={idx}
                    className="relative flex-1 overflow-hidden rounded-full bg-white/35"
                  >
                    <span
                      ref={(el) => {
                        slideFillRefs.current[idx] = el;
                      }}
                      className="absolute inset-0 origin-left bg-white"
                      style={{ transform: idx === 0 ? "scaleX(0.02)" : "scaleX(0)" }}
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
                <svg
                  viewBox="36 -4 44 62"
                  fill="none"
                  className="h-[18px] w-[15px]"
                  aria-hidden="true"
                >
                  <g transform="translate(0, -3)">
                    <path
                      d="M 39.542969 22.253906 C 39.015625 20.710938 38.671875 18.945312 38.671875 17.21875 C 38.671875 15.496094 38.964844 13.832031 39.492188 12.304688 C 39.507812 12.269531 39.507812 12.238281 39.523438 12.207031 C 41.628906 6.457031 47.183594 2.222656 53.679688 2.140625 L 75.804688 2.140625 L 75.804688 32.316406 L 53.695312 32.316406 C 47.152344 32.234375 41.597656 28.066406 39.542969 22.253906 Z"
                      fill="#FFFFFF"
                    />
                  </g>
                  <g transform="translate(38, 27)">
                    <path
                      d="M 37.105469 10.613281 C 37.660156 12.144531 38.035156 13.902344 38.066406 15.628906 C 38.097656 17.355469 37.832031 19.019531 37.332031 20.558594 C 37.316406 20.59375 37.316406 20.625 37.300781 20.65625 C 35.300781 26.441406 29.820312 30.773438 23.328125 30.972656 L 1.203125 31.367188 L 0.667969 1.199219 L 22.773438 0.804688 C 29.316406 0.769531 34.949219 4.835938 37.105469 10.613281 Z"
                      fill="#FFFFFF"
                    />
                  </g>
                </svg>
              </span>
              <span className="text-[0.95rem] font-medium tracking-[0.01em] text-white [text-shadow:0_1px_6px_rgba(14,14,15,0.35)]">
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
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-[1.35rem] w-[1.35rem] fill-none stroke-white [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.8] [filter:drop-shadow(0_1px_4px_rgba(14,14,15,0.4))]"
                  >
                    <rect x="7" y="7" width="14" height="14" rx="3" />
                    <path d="M17 4H6a3 3 0 0 0-3 3v11" />
                  </svg>
                )}
              </span>
            </div>
          </div>

          {/* `.feed__cap`: Uppercase heavy title + hashtag + crisp white pill CTA */}
          <div className="absolute bottom-4 left-4 right-[calc(1rem+3.6rem)] z-10 grid justify-items-start gap-[0.35rem] sm:bottom-[clamp(1.25rem,2.2vw,2rem)] sm:left-[clamp(1.25rem,2.2vw,2rem)] sm:right-[calc(clamp(1.25rem,2.2vw,2rem)+3.6rem)]">
            <h3 className="text-[clamp(1.1rem,1.5vw,1.75rem)] font-black uppercase leading-[1.05] tracking-[-0.02em] text-white [text-wrap:balance]">
              {title}
            </h3>
            <p className="text-[0.95rem] font-medium text-white/85">#{tag}</p>
            <span className="mt-1 hidden items-center gap-1 rounded-full bg-white px-[0.85em] py-[0.4em] text-[0.8rem] font-bold uppercase leading-none tracking-[0.06em] text-[#0E0E0F] sm:inline-flex">
              <span>{ctaLabel}</span>
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </div>
      </button>

      {/* Sibling `.feed__rail` bottom-right controls */}
      <div className="pointer-events-none absolute right-4 bottom-4 z-20 flex flex-col items-center gap-[0.6rem] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100 sm:right-[clamp(1.25rem,2.2vw,2rem)] sm:bottom-[clamp(1.25rem,2.2vw,2rem)]">
        <button
          type="button"
          aria-pressed={isLiked}
          aria-label={isLiked ? "Unlike item" : "Like item"}
          onClick={() => setIsLiked((v) => !v)}
          className="pointer-events-auto relative flex h-[2.9rem] w-[2.9rem] cursor-pointer items-center justify-center rounded-full bg-[#0E0E0F]/32 text-white backdrop-blur-[10px]"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={cn(
              "h-[1.45rem] w-[1.45rem] overflow-visible [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.9]",
              isLiked ? "fill-[#FF3B6B] stroke-[#FF3B6B]" : "fill-none stroke-white"
            )}
          >
            <path d="M12 20.5s-7.5-4.6-9.3-9.2C1.5 8 3.7 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.5 0 5.7 3.5 4.5 6.8-1.8 4.6-9.3 9.2-9.3 9.2Z" />
          </svg>
        </button>

        <button
          type="button"
          aria-label={`Share ${title}`}
          onClick={() => void handleShare()}
          className="pointer-events-auto relative flex h-[2.9rem] w-[2.9rem] cursor-pointer items-center justify-center rounded-full bg-[#0E0E0F]/32 text-white backdrop-blur-[10px]"
        >
          {copiedToast ? (
            <span className="pointer-events-none absolute right-[calc(100%+0.6rem)] whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0E0E0F]">
              Copied!
            </span>
          ) : null}
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-[1.45rem] w-[1.45rem] fill-none stroke-white [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.9]"
          >
            <path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5 21 3Z" />
          </svg>
        </button>
      </div>
    </li>
  );
}

