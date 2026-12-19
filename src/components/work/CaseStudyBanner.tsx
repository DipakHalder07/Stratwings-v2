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

export const GENERATED_BANNER_MAP: Record<string, string> = {
  "ns-jewellers": "/images/cases/banners/ns-jewellers-banner.jpg",
  "lod-siliguri": "/images/cases/banners/lod-siliguri-banner.jpg",
  "shree-shyam-sweets": "/images/cases/banners/shree-shyam-sweets-banner.jpg",
  nouri: "/images/cases/banners/nouri-banner.jpg",
  raag: "/images/cases/banners/raag-banner.jpg",
  "grand-casa": "/images/cases/banners/grand-casa-banner.jpg",
  anuraaga: "/images/cases/banners/anuraaga-banner.jpg",
  "kolkata-odyssey": "/images/cases/banners/kolkata-odyssey-banner.jpg",
  "banyan-bistro": "/images/cases/banners/banyan-bistro-banner.jpg",
  "cosmos-preschool": "/images/cases/banners/cosmos-preschool-banner.jpg",
  "hashtag-siliguri": "/images/cases/banners/hashtag-siliguri-banner.jpg",
  "tea-cartel": "/images/cases/banners/tea-cartel-banner.jpg",
  "bagan-bari": "/images/cases/banners/bagan-bari-banner.jpg",
  designwale: "/images/cases/banners/designwale-banner.jpg",
  "hirs-siliguri": "/images/cases/banners/hirs-siliguri-banner.jpg",
  "gokul-fresh": "/images/cases/banners/gokul-fresh-banner.jpg",
  specsbunker: "/images/cases/banners/specsbunker-banner.jpg",
};

const CLEAN_PHOTO_OVERRIDE: Record<string, { src: string; alt: string; objectPos?: string }> = {
  "ns-jewellers": {
    src: "/images/cases/nsj-film-poster.jpg",
    alt: "NS Jewellers bridal heritage film frame",
    objectPos: "object-left",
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
  const generatedBanner = GENERATED_BANNER_MAP[client.slug];
  if (generatedBanner) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-[12px] bg-[#080D1A]">
        <Image
          src={generatedBanner}
          alt={`${client.name} — ${client.headlineResult}`}
          fill
          unoptimized
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover"
        />
        {/* Cleanly mask top-left wireframe watermark text */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-[25%] w-[38%]"
          style={{
            backgroundColor: "#080D1A",
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.065) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage:
              "radial-gradient(ellipse 98% 95% at 15% 15%, black 75%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 98% 95% at 15% 15%, black 75%, transparent 100%)",
          }}
        />
      </div>
    );
  }

  const brandLogo = BRAND_LOGO_MAP[client.slug] ?? (client.slug === "ns-jewellers" ? BRAND_LOGO_MAP.nsj : undefined);
  const useBluePill = variantIndex % 2 === 1;
  const override = CLEAN_PHOTO_OVERRIDE[client.slug];
  const cleanPhoto =
    override ??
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
          className={`object-cover contrast-[1.06] saturate-[1.08] ${override?.objectPos ?? "object-center"}`}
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
      <div className="relative z-10 flex h-full w-[52%] flex-col justify-end p-4 sm:p-5">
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

