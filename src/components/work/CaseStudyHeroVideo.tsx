"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { GENERATED_BANNER_MAP } from "@/components/work/CaseStudyBanner";
import {
  FilmTheatreModal,
  type SourceRect,
} from "@/components/work/FilmTheatreModal";
import type { MediaAsset, VideoAsset } from "@/types/common";

interface CaseStudyHeroVideoProps {
  clientSlug?: string;
  clientName: string;
  headline: string;
  coverImage: MediaAsset;
  showcaseVideo: VideoAsset | null;
}

/**
 * Cuetone-style Case Study hero (`/work/[slug]`):
 * Full-width rounded video/visual canvas with top-left `← All videos` pill,
 * optional autoplay preview + centered Play CTA launching the FLIP Theatre Modal,
 * and bold uppercase display H1 + `(SCROLL ↓)` indicator cleanly below.
 */
export function CaseStudyHeroVideo({
  clientSlug,
  clientName,
  headline,
  coverImage,
  showcaseVideo,
}: CaseStudyHeroVideoProps) {
  const heroBoxRef = React.useRef<HTMLDivElement>(null);
  const previewVideoRef = React.useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [theatreOrigin, setTheatreOrigin] = React.useState<SourceRect | null>(null);
  const [isTheatreOpen, setIsTheatreOpen] = React.useState(false);

  React.useEffect(() => {
    if (prefersReducedMotion || !showcaseVideo) return;
    const vid = previewVideoRef.current;
    if (!vid) return;
    void vid.play().catch(() => {});
  }, [prefersReducedMotion, showcaseVideo]);

  const handleOpenTheatre = () => {
    if (!showcaseVideo) return;
    const r = heroBoxRef.current?.getBoundingClientRect();
    setTheatreOrigin(
      r
        ? { top: r.top, left: r.left, width: r.width, height: r.height }
        : { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight }
    );
    setIsTheatreOpen(true);
  };

  return (
    <section className="relative z-[1] bg-white px-[5%] pt-4 pb-8 sm:pt-6">
      {/* Full-width rounded media stage */}
      <div
        ref={heroBoxRef}
        className="relative aspect-video w-full overflow-hidden rounded-[20px] bg-black"
      >
        {showcaseVideo ? (
          <video
            ref={previewVideoRef}
            src={showcaseVideo.url}
            poster={showcaseVideo.poster.src}
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <SkeletonImage
            src={(clientSlug && GENERATED_BANNER_MAP[clientSlug]) || coverImage.src}
            alt={coverImage.alt}
            width={1280}
            height={720}
            unoptimized={Boolean(clientSlug && GENERATED_BANNER_MAP[clientSlug])}
            priority
            loading="eager"
            skeletonTone="light"
            skeletonSize="lg"
            sizes="90vw"
            className="h-full w-full object-cover"
          />
        )}

        {/* Top-left icon-only back button */}
        <Link
          href="/work/videos"
          aria-label="Back to all videos"
          className="absolute top-4 left-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/92 text-black backdrop-blur-sm sm:top-6 sm:left-6"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>

        {/* Fullscreen clickable area opening FilmTheatreModal when showcaseVideo exists */}
        {showcaseVideo ? (
          <button
            type="button"
            onClick={handleOpenTheatre}
            aria-label={`Play ${showcaseVideo.title} in fullscreen`}
            className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
          >
            <span className="flex flex-col items-center gap-2.5">
              <span className="grid h-18 w-18 place-items-center rounded-full bg-[#0E0E0F]/35 text-white backdrop-blur-[10px] sm:h-24 sm:w-24">
                <svg
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                  className="absolute h-18 w-18 -rotate-90 sm:h-24 sm:w-24"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="49"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.65)"
                    strokeWidth="1.4"
                  />
                </svg>
                <svg viewBox="0 0 24 24" aria-hidden="true" className="relative h-7 w-7 sm:h-9 sm:w-9">
                  <path
                    d="M8.5 5.8v12.4c0 .6.6.9 1.1.6l9.6-6.2c.5-.3.5-.9 0-1.2L9.6 5.2c-.5-.3-1.1 0-1.1.6z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className="rounded-full bg-[#0E0E0F]/45 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-white backdrop-blur-md">
                Play Film
              </span>
            </span>
          </button>
        ) : null}
      </div>

      {/* Crisp uppercase title + scroll cue directly below hero frame */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="font-display text-2xl font-bold uppercase leading-[1.1] tracking-[-0.02em] text-black sm:text-4xl lg:text-[44px]">
          {headline}
        </h1>
        <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.06em] text-[#555555]">
          (SCROLL ↓)
        </span>
      </div>

      <FilmTheatreModal
        video={isTheatreOpen ? showcaseVideo : null}
        clientName={clientName}
        originRect={theatreOrigin}
        onClose={() => setIsTheatreOpen(false)}
      />
    </section>
  );
}

