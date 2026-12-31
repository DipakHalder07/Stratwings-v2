"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "framer-motion";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import {
  FilmTheatreModal,
  type SourceRect,
} from "@/components/work/FilmTheatreModal";
import type { ClientLogoAsset } from "@/components/work/CaseStudyBanner";
import type { MediaAsset, VideoAsset } from "@/types/common";

interface CaseStudyHeroVideoProps {
  clientName: string;
  headline: string;
  industry: string;
  services: { title: string; href: string }[];
  coverImage: MediaAsset;
  showcaseVideo: VideoAsset | null;
  /** Two vertical reels shown beside the logo when the brand has no landscape film. */
  reels: VideoAsset[];
  logo?: ClientLogoAsset;
  accentHex: string;
}

const HERO_REEL_COUNT = 2;

/**
 * Case study hero (`/work/[slug]`): brand, one-line summary and project facts beside an uncropped
 * 16:9 film that opens in the theatre modal. Brands without a landscape film show their logo with
 * two vertical reels instead, or the cover photo.
 */
export function CaseStudyHeroVideo({
  clientName,
  headline,
  industry,
  services,
  coverImage,
  showcaseVideo,
  reels,
  logo,
  accentHex,
}: CaseStudyHeroVideoProps) {
  const heroBoxRef = React.useRef<HTMLDivElement>(null);
  const previewVideoRef = React.useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [theatreOrigin, setTheatreOrigin] = React.useState<SourceRect | null>(null);
  const [theatreVideo, setTheatreVideo] = React.useState<VideoAsset | null>(null);
  const heroReels =
    !showcaseVideo && logo && reels.length > HERO_REEL_COUNT
      ? reels.slice(0, HERO_REEL_COUNT)
      : [];
  const hasPreview = Boolean(showcaseVideo) || heroReels.length > 0;

  React.useEffect(() => {
    if (prefersReducedMotion || !hasPreview) return;
    const vid = previewVideoRef.current;
    if (!vid) return;
    void vid.play().catch(() => {});
  }, [prefersReducedMotion, hasPreview]);

  const handleOpenTheatre = (video: VideoAsset, origin: HTMLElement | null) => {
    const r = origin?.getBoundingClientRect();
    setTheatreOrigin(
      r
        ? { top: r.top, left: r.left, width: r.width, height: r.height }
        : { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight }
    );
    setTheatreVideo(video);
  };

  return (
    <section className="container-editorial relative z-[1] grid gap-8 bg-white pt-8 pb-12 sm:pt-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-16">
      <div className="lg:col-span-4">
        <h1 className="type-display-2 text-ink">
          {clientName}
        </h1>
        <p className="mt-3 text-[17px] leading-[1.5] text-ink-secondary">{headline}</p>

        <dl className="mt-6 space-y-4 border-t border-line pt-6 text-[15px] leading-[1.6]">
          <div>
            <dt className="text-ink-muted">Industry</dt>
            <dd className="font-medium text-ink">{industry}</dd>
          </div>
          <div>
            <dt className="text-ink-muted">Services</dt>
            <dd className="font-medium text-ink">
              {services.map((service, idx) => (
                <React.Fragment key={service.href}>
                  {idx > 0 ? ", " : null}
                  <Link href={service.href} className="underline-offset-4 hover:underline">
                    {service.title}
                  </Link>
                </React.Fragment>
              ))}
            </dd>
          </div>
        </dl>

        <div className="mt-7 flex flex-wrap gap-3">
          {showcaseVideo ? (
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() => handleOpenTheatre(showcaseVideo, heroBoxRef.current)}
            >
              <Play className="size-3.5 fill-current" aria-hidden="true" />
              Watch Film
            </Button>
          ) : null}
          <Button asChild variant="outline" size="md">
            <Link href="/work">All Work</Link>
          </Button>
        </div>
      </div>

      {/* Media stage */}
      <div
        ref={heroBoxRef}
        className="relative aspect-video w-full overflow-hidden rounded-[20px] bg-black lg:col-span-8"
      >
        {showcaseVideo ? (
          <>
            {/* The poster sits under the video, which stays see-through until its first frame */}
            <SkeletonImage
              src={showcaseVideo.poster.src}
              alt={showcaseVideo.poster.alt}
              fill
              priority
              skeletonTone="light"
              skeletonSize="lg"
              sizes="(min-width: 1024px) 60vw, 92vw"
              className="object-cover"
            />
            <video
              ref={previewVideoRef}
              src={showcaseVideo.url}
              muted
              loop
              playsInline
              preload="metadata"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </>
        ) : logo && heroReels.length > 0 ? (
          <div className="flex h-full w-full bg-white">
            <div
              className="flex min-w-0 flex-1 items-center justify-center"
              style={{ backgroundColor: `color-mix(in srgb, ${accentHex} 9%, #FFFFFF)` }}
            >
              <Image
                src={logo.src}
                alt={`${clientName} logo`}
                width={logo.width}
                height={logo.height}
                priority
                sizes="(min-width: 640px) 14vw, 22vw"
                className={`h-auto max-h-[46%] w-auto max-w-[58%] object-contain mix-blend-multiply ${logo.className ?? ""}`}
              />
            </div>
            {heroReels.map((reel, idx) => (
              <button
                key={reel.id}
                type="button"
                onClick={(event) => handleOpenTheatre(reel, event.currentTarget)}
                aria-label={`Play ${reel.title} in fullscreen`}
                className="relative aspect-[9/16] h-full shrink-0 cursor-pointer overflow-hidden border-l-2 border-white bg-black focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
              >
                <SkeletonImage
                  src={reel.poster.src}
                  alt={reel.poster.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 19vw, 30vw"
                  className="object-cover"
                  skeletonTone="dark"
                  skeletonSize="md"
                />
                {/* Only the last reel plays, so the page loads one video */}
                {idx === 1 ? (
                  <video
                    ref={previewVideoRef}
                    src={reel.url}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : null}
                <span className="absolute right-3 bottom-3 grid h-9 w-9 place-items-center rounded-full bg-[#0E0E0F]/45 text-white backdrop-blur-[10px] sm:right-4 sm:bottom-4 sm:h-11 sm:w-11">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 sm:h-5 sm:w-5">
                    <path
                      d="M8.5 5.8v12.4c0 .6.6.9 1.1.6l9.6-6.2c.5-.3.5-.9 0-1.2L9.6 5.2c-.5-.3-1.1 0-1.1.6z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
              </button>
            ))}
          </div>
        ) : (
          <SkeletonImage
            src={coverImage.src}
            alt={coverImage.alt}
            width={1280}
            height={720}
            priority
            loading="eager"
            skeletonTone="light"
            skeletonSize="lg"
            sizes="(min-width: 1024px) 60vw, 90vw"
            className={`h-full w-full object-cover ${
              coverImage.height > coverImage.width ? "object-[50%_38%]" : ""
            }`}
          />
        )}

        {/* The whole film opens the theatre; the play mark stays in the corner, clear of the film */}
        {showcaseVideo ? (
          <button
            type="button"
            onClick={() => handleOpenTheatre(showcaseVideo, heroBoxRef.current)}
            aria-label={`Play ${showcaseVideo.title} in fullscreen`}
            className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
          >
            <span className="absolute right-3 bottom-3 grid h-10 w-10 place-items-center rounded-full bg-white text-ink sm:right-5 sm:bottom-5 sm:h-12 sm:w-12">
              <Play className="h-4 w-4 translate-x-px fill-current sm:h-5 sm:w-5" aria-hidden="true" />
            </span>
          </button>
        ) : null}
      </div>

      <FilmTheatreModal
        video={theatreVideo}
        clientName={clientName}
        originRect={theatreOrigin}
        onClose={() => setTheatreVideo(null)}
      />
    </section>
  );
}

