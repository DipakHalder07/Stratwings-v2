"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { VideoAsset } from "@/types/common";
import { useHasFinePointer } from "@/components/layout/CustomCursor";
import { ShowreelModal } from "@/components/home/ShowreelBand";
import { LogoSkeleton } from "@/components/shared/LogoSkeleton";
import { StratwingsMark } from "@/components/brand/StratwingsLogo";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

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
      className="pointer-events-none absolute -top-7 -left-8 z-20 w-[100px] -rotate-[8deg] drop-shadow-[0_10px_18px_rgba(14,14,17,0.18)] sm:-top-8 sm:-left-10 sm:w-[120px]"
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
      className="pointer-events-none absolute -bottom-5 -right-8 z-20 w-[96px] rotate-[6deg] drop-shadow-[0_12px_20px_rgba(14,14,17,0.2)] sm:-bottom-6 sm:-right-10 sm:w-[114px]"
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
      {/* Animated radial-masked StratWings monogram pattern behind the reel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-12 -inset-y-8 z-0 overflow-hidden [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,black_55%,transparent_98%)] [-webkit-mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,black_55%,transparent_98%)] sm:-inset-x-24 sm:-inset-y-12"
      >
        <div className="flex h-full w-full -rotate-12 flex-col justify-center gap-7 opacity-[0.18]">
          {[0, 1, 2, 3, 4].map((row) => (
            <motion.div
              key={row}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      x: row % 2 === 0 ? [0, -56] : [-56, 0],
                    }
              }
              transition={{
                duration: 14,
                repeat: Infinity,
                ease: "linear",
              }}
              className="flex shrink-0 items-center gap-8"
            >
              {Array.from({ length: 10 }).map((_, idx) => (
                <StratwingsMark
                  key={idx}
                  tone="dark"
                  className="h-auto w-8 shrink-0 sm:w-9"
                />
              ))}
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: [0, -7, 0],
                rotate: [0, 3, 0],
              }
        }
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-0 z-20"
      >
        <DroneSticker />
      </motion.div>
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: [0, 6, 0],
                rotate: [0, -3, 0],
              }
        }
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-0 z-20"
      >
        <CameraSticker />
      </motion.div>

      <div className="relative z-10 aspect-[9/16] w-full overflow-hidden rounded-[24px] bg-[#EFECE6] ring-1 ring-black/8 shadow-[0_28px_64px_-20px_rgba(14,14,17,0.22)]">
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

        {/* Centered frosted glass Play trigger */}
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          data-cursor-text="Play Reel"
          aria-label="Play showreel"
          className="absolute inset-0 z-10 flex size-full cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-black"
        >
          <span className="flex size-16 items-center justify-center rounded-full border border-white/40 bg-black/25 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.28)]">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="ml-0.5 size-6 fill-white"
            >
              <path d="M6 4.75a1.25 1.25 0 0 1 1.9-.1l.08.07 11.25 7.25a1.25 1.25 0 0 1 0 2.1L7.98 21.32A1.25 1.25 0 0 1 6 20.25V4.75Z" />
            </svg>
          </span>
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

