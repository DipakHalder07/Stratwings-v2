import * as React from "react";
import Image from "next/image";
import type { ClientCaseStudy } from "@/types/client";

const BRAND_LOGO_MAP: Record<string, { src: string; darkBg?: boolean }> = {
  anuraaga: { src: "/images/brands/anuraaga.png" },
  "bagan-bari": { src: "/images/brands/bagan-bari.png" },
  "cosmos-preschool": { src: "/images/brands/cosmos-preschool.png" },
  designwale: { src: "/images/brands/designwale.png" },
  "gokul-fresh": { src: "/images/brands/gokul-fresh.png" },
  "grand-casa": { src: "/images/brands/grand-casa.png", darkBg: true },
  "hashtag-siliguri": { src: "/images/brands/hashtag-siliguri.png" },
  "hirs-siliguri": { src: "/images/brands/hirs-siliguri.png" },
  nouri: { src: "/images/brands/nouri.png" },
  nsj: { src: "/images/brands/nsj-official.png" },
  "shree-shyam-sweets": { src: "/images/brands/shree-shyam-official.png" },
  specsbunker: { src: "/images/brands/specsbunker-official.png" },
  "tea-cartel": { src: "/images/brands/tea-cartel.png" },
};

const CLEAN_PHOTO_OVERRIDE: Record<string, { src: string; alt: string }> = {
  nsj: {
    src: "/images/cases/nsj-film-poster.jpg",
    alt: "NS Jewellers bridal heritage film frame",
  },
  "lod-siliguri": {
    src: "/images/cases/hashtag-bar-silhouette.jpg",
    alt: "LOD Siliguri lounge nightlife atmosphere",
  },
};

interface CaseStudyBannerProps {
  client: ClientCaseStudy;
  priority?: boolean;
  variantIndex?: number;
}

/**
 * GrowthX Wireframe-inspired 16:9 Case Study Banner:
 * Dark blueprint grid + subtle rising chart silhouette, bold stat/strategy typography,
 * hand-drawn curved white arrow, tilted brand logo card, and full-bleed client photography.
 */
export function CaseStudyBanner({
  client,
  priority = false,
  variantIndex = 0,
}: CaseStudyBannerProps) {
  const brandLogo = BRAND_LOGO_MAP[client.slug];
  const useBluePill = variantIndex % 2 === 1;
  const cleanPhoto =
    CLEAN_PHOTO_OVERRIDE[client.slug] ??
    client.photoshootGallery.find(
      (img) => !img.src.endsWith("-cover.jpg")
    ) ??
    client.documentaryVideo?.poster ??
    client.coverImage;

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[12px] bg-[#080D1A] text-white select-none">
      {/* Blueprint Wireframe Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.065) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Ambient Cobalt / Brand Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-10 h-56 w-56 rounded-full opacity-35 blur-3xl"
        style={{ backgroundColor: useBluePill ? "#1D4ED8" : client.accentHex || "#2563EB" }}
      />

      {/* Subtle Rising Chart Silhouette */}
      <svg
        viewBox="0 0 400 180"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] w-full opacity-20"
      >
        <path
          d="M0 170 L80 140 L145 152 L225 96 L295 112 L365 40 L400 22 L400 180 L0 180 Z"
          fill="url(#banner-chart-grad)"
        />
        <defs>
          <linearGradient id="banner-chart-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#080D1A" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Right-Side Dramatic Subject Photo */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[56%]">
        <Image
          src={cleanPhoto.src}
          alt={cleanPhoto.alt}
          fill
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 32vw, 60vw"
          className="object-cover object-center contrast-[1.06] saturate-[1.08]"
        />
        {/* Smooth fade into left wireframe grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080D1A] via-[#080D1A]/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080D1A]/75 via-transparent to-transparent"
        />
      </div>

      {/* Hand-Drawn Curved White Arrow */}
      <svg
        viewBox="0 0 88 52"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-[17%] left-[41%] z-20 w-[13%] drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]"
      >
        <path
          d="M6 40 C 20 8, 52 8, 76 26"
          stroke="#FFFFFF"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M62 29 L78 27 L72 12"
          stroke="#FFFFFF"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Tilted White-Framed Brand Logo Card */}
      {brandLogo ? (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-[8%] right-[16%] z-20 flex h-[27%] w-[20%] -rotate-[7deg] items-center justify-center rounded-[6px] border-2 border-white p-1.5 shadow-[0_10px_24px_rgba(0,0,0,0.6)] ${
            brandLogo.darkBg ? "bg-[#0E0E11]" : "bg-white"
          }`}
        >
          <div className="relative h-full w-full">
            <Image
              src={brandLogo.src}
              alt=""
              fill
              sizes="100px"
              className="object-contain"
            />
          </div>
        </div>
      ) : null}

      {/* Left Editorial Typography */}
      <div className="relative z-10 flex h-full w-[52%] flex-col justify-between p-4 sm:p-5">
        {/* Top Micro Lockup */}
        <div className="flex flex-col leading-none">
          <span className="font-sans text-[8px] font-semibold tracking-[0.14em] text-white/75 uppercase sm:text-[9px]">
            StratWings
          </span>
          <span className="mt-0.5 font-display text-[11px] font-extrabold tracking-[0.04em] text-white uppercase sm:text-[13px]">
            CASE STUDY
          </span>
        </div>

        {/* Bold Impact Headline */}
        <div className="space-y-1.5">
          <p className="font-display text-[22px] font-extrabold leading-[1.02] tracking-[-0.03em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:text-[26px] xl:text-[28px]">
            {client.keyStat.value}
          </p>
          {useBluePill ? (
            <span className="inline-block rounded-[4px] bg-[#1D4ED8] px-2 py-0.5 font-display text-[11px] font-bold leading-tight text-white shadow-[0_4px_12px_rgba(29,78,216,0.45)] sm:text-[13px]">
              {client.keyStat.label}
            </span>
          ) : (
            <p className="line-clamp-2 font-display text-[12px] font-bold leading-[1.15] tracking-[-0.015em] text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] sm:text-[14px]">
              {client.keyStat.label}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

