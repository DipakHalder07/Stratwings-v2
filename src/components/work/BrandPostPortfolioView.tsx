"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import type {
  BrandPostFilter,
  BrandPostPortfolioItem,
} from "@data/portfolios";
import type { ClientLogoItem } from "@/types/home";
import type { MediaAsset } from "@/types/common";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { Lightbox } from "@/components/shared/Lightbox";
import { cn } from "@/lib/utils";

interface BrandPostPortfolioViewProps {
  logos: ClientLogoItem[];
  posts: BrandPostPortfolioItem[];
}

const POST_FILTERS: Array<"All" | BrandPostFilter> = [
  "All",
  "Social Posts",
  "Brand Identity",
  "Editorial Campaigns",
];

const LOGO_WRAPPER_BLEND: Partial<Record<ClientLogoItem["logoTone"], string>> = {
  "paper-jpg": "mix-blend-multiply dark:mix-blend-screen",
  "dark-badge": "mix-blend-multiply dark:mix-blend-screen",
};

const LOGO_TONE_CLASSES: Record<ClientLogoItem["logoTone"], string> = {
  "light-png": "object-contain brightness-0 opacity-80 dark:invert dark:opacity-90",
  "gold-png": "object-contain brightness-0 opacity-80 dark:invert dark:opacity-90",
  "white-png": "object-contain brightness-0 opacity-85 dark:invert dark:opacity-90",
  "paper-jpg":
    "object-contain grayscale contrast-150 opacity-85 dark:invert dark:contrast-[1.6] dark:opacity-90",
  "dark-badge":
    "object-contain grayscale invert contrast-[1.8] opacity-90 dark:invert-0 dark:contrast-[1.5] dark:opacity-90",
};

export function BrandPostPortfolioView({
  logos,
  posts,
}: BrandPostPortfolioViewProps) {
  const [filter, setFilter] = React.useState<"All" | BrandPostFilter>("All");
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);
  const [activeCarousel, setActiveCarousel] = React.useState<{
    slides: MediaAsset[];
    index: number | null;
  } | null>(null);

  const filteredPosts = React.useMemo(() => {
    if (filter === "All") return posts;
    return posts.filter((p) => p.category === filter);
  }, [posts, filter]);

  const lightboxImages = React.useMemo<MediaAsset[]>(
    () =>
      filteredPosts.map((p) => ({
        src: p.src,
        alt: p.alt,
        width: p.width,
        height: p.height,
        caption: `${p.client}: ${p.title}`,
      })),
    [filteredPosts]
  );

  return (
    <div className="bg-white text-black">
      {/* Part 1: Brand Identity Systems & Marks */}
      <section
        aria-label="Brand identities crafted by Stratwings"
        className="container-editorial pt-4 pb-14 md:pb-18"
      >
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <h2 data-gsap-split className="text-[18px] font-bold leading-[1.2] text-black sm:text-[32px]">
            Logos and brand identities
          </h2>
          <p className="text-sm text-[#555555]">
            Cover the name. You&apos;d still know who it is.
          </p>
        </div>

        <ul data-gsap-reveal className="grid grid-cols-2 border-t border-l border-black/15 sm:grid-cols-3 lg:grid-cols-5">
          {logos.map((logo) => {
            const inner = (
              <div className="flex h-full flex-col items-center justify-between gap-4 p-6 sm:p-7">
                <div className="flex h-20 w-full items-center justify-center">
                  <div
                    className={cn(
                      "relative",
                      LOGO_WRAPPER_BLEND[logo.logoTone],
                      logo.id === "nouri"
                        ? "h-10 w-[124px]"
                        : logo.id === "shree-shyam-sweets" ||
                            logo.id === "gokul-fresh" ||
                            logo.id === "grand-casa" ||
                            logo.id === "tanishq" ||
                            logo.id === "istana" ||
                            logo.id === "ns-jewellers" ||
                            logo.id === "lod-siliguri"
                          ? "h-[74px] w-[128px]"
                          : "h-14 w-full max-w-[140px]"
                    )}
                  >
                    <Image
                      src={logo.logoSrc}
                      alt={logo.name}
                      fill
                      sizes="140px"
                      className={LOGO_TONE_CLASSES[logo.logoTone]}
                    />
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold text-black">{logo.name}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.08em] text-[#666666] dark:text-white/60">
                    {logo.subtitle}
                  </p>
                </div>
              </div>
            );

            return (
              <li
                key={logo.id}
                className="border-r border-b border-black/15 bg-white"
              >
                {logo.slug ? (
                  <Link href={`/work/${logo.slug}`} className="block h-full">
                    {inner}
                  </Link>
                ) : (
                  inner
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Part 2: Filterable Social Posts & Campaign Design Grid with Lightbox */}
      <section
        aria-label="Social post and campaign feed portfolio"
        className="container-editorial pb-20 md:pb-24"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h2 data-gsap-split className="text-[18px] font-bold leading-[1.2] text-black sm:text-[32px]">
            Feed Creatives, Carousels &amp; Campaign Artwork
          </h2>

          <div className="flex w-fit max-w-full flex-wrap items-center gap-0.5 rounded-full bg-[#0A0A0A]/[0.04] p-1 shrink-0 dark:bg-white/[0.08] lg:flex-nowrap">
            {POST_FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setFilter(tab);
                    setLightboxIndex(null);
                    setActiveCarousel(null);
                  }}
                  className={cn(
                    "relative flex h-8 items-center rounded-full px-3 text-sm cursor-pointer select-none",
                    active
                      ? "text-[#0A0A0A] dark:text-white"
                      : "text-[#0A0A0A]/60 hover:text-[#0A0A0A] dark:text-white/65 dark:hover:text-white"
                  )}
                >
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.12)] dark:bg-[#1E293B]"
                    />
                  ) : null}
                  <span className="relative">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post, idx) => (
            <li key={post.id} data-gsap-stagger-item className="flex flex-col">
              <button
                type="button"
                data-cursor-text={post.slides ? "View Carousel" : "View Now"}
                onClick={() => {
                  if (post.slides && post.slides.length > 0) {
                    setLightboxIndex(null);
                    setActiveCarousel({ slides: post.slides, index: 0 });
                  } else {
                    setActiveCarousel(null);
                    setLightboxIndex(idx);
                  }
                }}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[10px] bg-[#e6e5e5] text-left cursor-pointer"
              >
                <SkeletonImage
                  src={post.src}
                  alt={post.alt}
                  fill
                  loading={idx < 3 ? "eager" : "lazy"}
                  skeletonTone="light"
                  skeletonSize="md"
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                  className="rounded-[10px] object-cover"
                />
              </button>

              <div className="mt-3 flex items-baseline justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold leading-[1.35] text-black">
                    {post.client}: {post.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#666666]">{post.formatLabel}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  {post.instagramUrl ? (
                    <a
                      href={post.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[#555555] underline underline-offset-4 hover:text-black"
                    >
                      Instagram
                    </a>
                  ) : null}
                  {post.caseStudyHref ? (
                    <Link
                      href={post.caseStudyHref}
                      className="text-xs font-medium text-black underline underline-offset-4"
                    >
                      Case Study
                    </Link>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Lightbox
        images={activeCarousel ? activeCarousel.slides : lightboxImages}
        activeIndex={activeCarousel ? activeCarousel.index : lightboxIndex}
        onIndexChange={(nextIdx) => {
          if (activeCarousel) {
            if (nextIdx === null) {
              setActiveCarousel(null);
            } else {
              setActiveCarousel({ slides: activeCarousel.slides, index: nextIdx });
            }
          } else {
            setLightboxIndex(nextIdx);
          }
        }}
      />
    </div>
  );
}

