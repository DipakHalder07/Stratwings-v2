"use client";

import * as React from "react";
import { BRAND_POST_PORTFOLIO } from "@data/portfolios";
import type { MediaAsset } from "@/types/common";
import { Lightbox } from "@/components/shared/Lightbox";
import { BannerCarousel } from "@/components/work/BannerCarousel";

interface BannerSet {
  brand: string;
  title: string;
  /** Portfolio entries whose designed banners belong to the same campaign. */
  postIds: string[];
}

/** Designed campaign banners only: no photos, video frames, or single static posts. */
const BANNER_SETS: BannerSet[] = [
  {
    brand: "HIRS Siliguri",
    title: "School admissions campaign",
    postIds: ["bp-hirs-carousel", "bp-hirs-admissions"],
  },
  { brand: "Nouri", title: "Coffee, drip by drip", postIds: ["bp-nouri-coffee-carousel"] },
  { brand: "NS Jewellers", title: "Wear Your Resolution", postIds: ["bp-nsj-resolution"] },
  { brand: "NS Jewellers", title: "Stop Waiting", postIds: ["bp-nsj-stop-waiting"] },
  { brand: "NS Jewellers", title: "Keep the Promise", postIds: ["bp-nsj-keep-promise"] },
  { brand: "Nouri", title: "Dark hot chocolate", postIds: ["bp-nouri-hot-chocolate-carousel"] },
  { brand: "SpecsBunker", title: "Why sunglasses?", postIds: ["bp-specsbunker-carousel"] },
  { brand: "Gokul Fresh", title: "Wedding mithai boxes", postIds: ["bp-gokul-fresh-carousel"] },
  {
    brand: "Gokul Fresh",
    title: "Artisan mithai collection",
    postIds: ["bp-gokul-fresh-artisan-carousel"],
  },
  { brand: "Nouri", title: "Berry Blast bowl", postIds: ["bp-nouri-berry-carousel"] },
  { brand: "Gokul Fresh", title: "Mango season specials", postIds: ["bp-gokul-fresh-mango-carousel"] },
  { brand: "Nouri", title: "Launch teaser", postIds: ["bp-nouri-teaser-carousel"] },
  {
    brand: "LOD Siliguri",
    title: "Party night posters",
    postIds: ["bp-lod-one-last-dance", "bp-lod-nye-lineup", "bp-lod-doom", "bp-lod-santa"],
  },
  { brand: "LOD Siliguri", title: "Winter dessert specials", postIds: ["bp-lod-winter-carousel"] },
  {
    brand: "Hashtag Siliguri",
    title: "The Last Hangover 2026",
    postIds: ["bp-hashtag-dj-simran", "bp-hashtag-last-hangover"],
  },
  { brand: "Hashtag Siliguri", title: "Santa has a gift", postIds: ["bp-hashtag-santa-gift"] },
  { brand: "Hashtag Siliguri", title: "Your perfect pour", postIds: ["bp-hashtag-perfect-pour"] },
  {
    brand: "Raag",
    title: "New Year's Eve posters",
    postIds: [
      "bp-raag-final-chapter",
      "bp-raag-nye-live",
      "bp-raag-nye-edition",
      "bp-raag-unlimited-food",
      "bp-raag-new-beginnings",
    ],
  },
  {
    brand: "Grand Casa",
    title: "Festive event posters",
    postIds: ["bp-gc-countdown", "bp-gc-carnival"],
  },
];

export const DAILY_CREATIVITY_COUNT = BANNER_SETS.length;

const WIDE = { cell: "lg:col-span-6", slide: "w-full lg:w-[calc((100%-0.75rem)/2)]" };
const SINGLE = { cell: "lg:col-span-4", slide: "w-full" };
const LAST = {
  cell: "sm:col-span-2 lg:col-span-4",
  slide: "w-full sm:w-[calc((100%-0.75rem)/2)] lg:w-full",
};

/**
 * Leaves no empty cells: large screens run rows of two wide carousels (two banners each) with rows of
 * three single ones; tablets run two columns with a wide final carousel; phones stack.
 */
const LAYOUT = [
  WIDE,
  WIDE,
  SINGLE,
  SINGLE,
  SINGLE,
  SINGLE,
  SINGLE,
  SINGLE,
  WIDE,
  WIDE,
  WIDE,
  WIDE,
  WIDE,
  WIDE,
  WIDE,
  WIDE,
  SINGLE,
  SINGLE,
  LAST,
];

function getSlides(postIds: string[]): MediaAsset[] {
  return postIds.flatMap((id) => {
    const post = BRAND_POST_PORTFOLIO.find((item) => item.id === id);
    if (!post) return [];
    return (
      post.slides ?? [{ src: post.src, alt: post.alt, width: post.width, height: post.height }]
    );
  });
}

export function DailyCreativityView() {
  const [viewer, setViewer] = React.useState<{ slides: MediaAsset[]; index: number } | null>(null);
  const sets = React.useMemo(
    () => BANNER_SETS.map((set) => ({ ...set, slides: getSlides(set.postIds) })),
    []
  );

  return (
    <>
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-14">
        {sets.map((set, idx) => (
          <div key={set.title} data-gsap-stagger-item className={LAYOUT[idx]?.cell}>
            <BannerCarousel
              brand={set.brand}
              title={set.title}
              slides={set.slides}
              slideClassName={LAYOUT[idx]?.slide ?? "w-full"}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
              startDelayMs={idx * 500}
              priority={idx < 2}
              onOpen={(index) => setViewer({ slides: set.slides, index })}
            />
          </div>
        ))}
      </div>

      <Lightbox
        images={viewer?.slides ?? []}
        activeIndex={viewer?.index ?? null}
        onIndexChange={(index) =>
          setViewer((prev) => (prev && index !== null ? { ...prev, index } : null))
        }
      />
    </>
  );
}
