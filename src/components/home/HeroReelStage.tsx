"use client";

import * as React from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import type { VideoAsset } from "@/types/common";
import { useHasFinePointer } from "@/components/layout/CustomCursor";
import { ShowreelModal } from "@/components/home/ShowreelBand";
import { LogoSkeleton } from "@/components/shared/LogoSkeleton";

interface HeroReelStageProps {
  showreel: VideoAsset;
}

/**
 * Die-cut white-bordered cinema drone sticker matching Cuetone's top-right hero accent.
 */
function DroneSticker() {
  return (
    <svg
      viewBox="0 0 140 90"
      aria-hidden="true"
      className="pointer-events-none absolute -top-6 -right-8 z-20 w-[104px] rotate-[6deg] drop-shadow-[0_10px_18px_rgba(14,14,17,0.18)] sm:-top-7 sm:-right-10 sm:w-[126px]"
    >
      {/* Crisp white die-cut sticker outline */}
      <g
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M26 24 L54 40 L86 40 L114 24" />
        <path d="M28 60 L54 48 L86 48 L112 60" />
        <ellipse cx="26" cy="22" rx="20" ry="6" />
        <ellipse cx="114" cy="22" rx="20" ry="6" />
        <ellipse cx="28" cy="58" rx="18" ry="5.5" />
        <ellipse cx="112" cy="58" rx="18" ry="5.5" />
        <rect x="52" y="34" width="36" height="22" rx="8" />
        <circle cx="70" cy="58" r="9" />
      </g>

      {/* Drone body & rotors */}
      <ellipse cx="26" cy="22" rx="20" ry="4.5" fill="#52525B" opacity="0.55" />
      <ellipse cx="114" cy="22" rx="20" ry="4.5" fill="#52525B" opacity="0.55" />
      <ellipse cx="28" cy="58" rx="18" ry="4" fill="#3F3F46" opacity="0.6" />
      <ellipse cx="112" cy="58" rx="18" ry="4" fill="#3F3F46" opacity="0.6" />

      <path
        d="M26 24 L56 41 M114 24 L84 41 M28 58 L56 46 M112 58 L84 46"
        stroke="#27272A"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="26" cy="22" r="3.5" fill="#18181B" />
      <circle cx="114" cy="22" r="3.5" fill="#18181B" />
      <circle cx="28" cy="58" r="3.5" fill="#18181B" />
      <circle cx="112" cy="58" r="3.5" fill="#18181B" />

      <rect x="51" y="33" width="38" height="20" rx="8" fill="#27272A" />
      <rect x="56" y="36" width="28" height="7" rx="3.5" fill="#3F3F46" />
      <circle cx="70" cy="57" r="8.5" fill="#18181B" stroke="#3F3F46" strokeWidth="1.5" />
      <circle cx="70" cy="57" r="4.5" fill="#09090B" />
      <circle cx="68.5" cy="55.5" r="1.5" fill="#60A5FA" opacity="0.85" />
    </svg>
  );
}

/**
 * Die-cut white-bordered cinema camera rig sticker matching Cuetone's bottom-left hero accent.
 */
function CameraSticker() {
  return (
    <svg
      viewBox="0 0 136 116"
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-5 -left-10 z-20 w-[98px] -rotate-[8deg] drop-shadow-[0_12px_20px_rgba(14,14,17,0.2)] sm:-bottom-6 sm:-left-12 sm:w-[116px]"
    >
      {/* Crisp white die-cut sticker outline */}
      <g
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="44" y="36" width="54" height="40" rx="6" />
        <rect x="14" y="42" width="32" height="28" rx="4" />
        <rect x="54" y="16" width="34" height="18" rx="3" />
        <path d="M58 34 L58 26 L94 26 L94 36" />
        <path d="M62 76 L54 102 L68 102 L74 76" />
        <rect x="98" y="40" width="16" height="32" rx="4" />
      </g>

      {/* Top handle & matte monitor */}
      <path d="M58 38 V26 H92 V38" fill="none" stroke="#18181B" strokeWidth="5" strokeLinejoin="round" />
      <rect x="52" y="14" width="32" height="16" rx="2.5" fill="#27272A" />
      <rect x="55" y="17" width="26" height="10" rx="1.5" fill="#3F3F46" />

      {/* Cinema body */}
      <rect x="44" y="36" width="54" height="40" rx="5" fill="#27272A" />
      <rect x="52" y="42" width="34" height="26" rx="3" fill="#18181B" />
      <circle cx="62" cy="52" r="3" fill="#52525B" />
      <circle cx="72" cy="52" r="3" fill="#52525B" />
      <circle cx="62" cy="61" r="2.2" fill="#EF4444" />

      {/* Side battery & grip */}
      <rect x="98" y="40" width="16" height="32" rx="3.5" fill="#18181B" />
      <path d="M62 76 L54 102 H67 L74 76 Z" fill="#18181B" />

      {/* Cinema lens barrel & glass */}
      <rect x="14" y="42" width="30" height="28" rx="3" fill="#18181B" />
      <rect x="20" y="40" width="8" height="32" rx="1.5" fill="#3F3F46" />
      <rect x="32" y="41" width="6" height="30" rx="1.5" fill="#52525B" />
      <ellipse cx="14" cy="56" rx="3.5" ry="12" fill="#09090B" />
      <ellipse cx="13.5" cy="53" rx="1.2" ry="4" fill="#60A5FA" opacity="0.7" />
    </svg>
  );
}

/**
 * Cuetone-style vertical 9:16 Reel preview frame with floating cinema drone & camera stickers.
 */
export function HeroReelStage({ showreel }: HeroReelStageProps) {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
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
    <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[330px] lg:max-w-[350px]">
      <DroneSticker />
      <CameraSticker />

      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[22px] bg-[#EFECE6] shadow-[0_24px_56px_-18px_rgba(14,14,17,0.18)]">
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

        {/* Centered pure white Play triangle matching Cuetone */}
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          data-cursor-text="Play Reel"
          aria-label="Play showreel"
          className="absolute inset-0 z-10 flex size-full cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-black"
        >
          <svg
            viewBox="0 0 36 42"
            aria-hidden="true"
            className="h-11 w-10 fill-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.35)]"
          >
            <path d="M4 2.5C4 0.8 5.9 -0.2 7.3 0.7L33.3 19.2C34.5 20.1 34.5 21.9 33.3 22.8L7.3 41.3C5.9 42.2 4 41.2 4 39.5V2.5Z" />
          </svg>
        </button>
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

