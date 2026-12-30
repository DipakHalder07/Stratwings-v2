"use client";

import * as React from "react";
import Image from "next/image";
import type { VideoAsset } from "@/types/common";
import { useHasFinePointer } from "@/components/layout/CustomCursor";
import { ShowreelModal } from "@/components/home/ShowreelBand";
import { LogoSkeleton } from "@/components/shared/LogoSkeleton";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

interface HeroReelStageProps {
  showreel: VideoAsset;
}

/**
 * Clean vertical 9:16 Reel preview frame with centered Play trigger and fullscreen modal.
 */
export function HeroReelStage({ showreel }: HeroReelStageProps) {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const hasFinePointer = useHasFinePointer();
  const [modalOpen, setModalOpen] = React.useState(false);
  const [posterReady, setPosterReady] = React.useState(false);

  React.useEffect(() => {
    const vid = videoRef.current;
    if (!vid || prefersReducedMotion) return;

    vid.muted = true;
    if (!modalOpen) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [modalOpen, prefersReducedMotion]);

  return (
    <div className="relative mx-auto w-full max-w-[348px] sm:max-w-[350px] lg:mx-0 lg:max-w-[360px]">
      <div className="relative z-10 aspect-[9/16] w-full overflow-hidden rounded-tl-[72px] rounded-tr-[14px] rounded-br-[72px] rounded-bl-[14px] bg-[#EFECE6] ring-1 ring-black/8 shadow-[0_28px_64px_-20px_rgba(14,14,17,0.22)] sm:rounded-tl-[84px] sm:rounded-tr-[16px] sm:rounded-br-[84px] sm:rounded-bl-[16px] dark:bg-[#0E131F] dark:ring-white/12 dark:shadow-[0_28px_64px_-20px_rgba(0,0,0,0.75)]">
        {!posterReady ? (
          <LogoSkeleton
            tone="dark"
            size="md"
            label="Loading showreel preview"
          />
        ) : null}
        <Image
          src={showreel.poster.src}
          alt={showreel.poster.alt}
          fill
          priority
          loading="eager"
          sizes="(min-width: 1024px) 350px, 320px"
          onLoad={() => setPosterReady(true)}
          onError={() => setPosterReady(true)}
          className="object-cover"
        />
        {!prefersReducedMotion && showreel.provider === "mp4" ? (
          <video
            ref={videoRef}
            src={showreel.url}
            poster={showreel.poster.src}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="pointer-events-none absolute inset-0 size-full object-cover"
          />
        ) : null}

        {/* Invisible click/hover target keeping the custom "Play Reel" cursor & modal open */}
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          data-cursor-text="Play Reel"
          aria-label="Play showreel"
          className="absolute inset-0 z-10 size-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-black"
        />
      </div>

      {modalOpen ? (
        <ShowreelModal
          video={showreel}
          hasFinePointer={hasFinePointer}
          onClose={() => setModalOpen(false)}
        />
      ) : null}
    </div>
  );
}
