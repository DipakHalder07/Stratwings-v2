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
  {
    brand: "Gokul Fresh",
    title: "Artisan mithai collection",
    postIds: ["bp-gokul-fresh-artisan-carousel"],
  },
  { brand: "SpecsBunker", title: "Why sunglasses?", postIds: ["bp-specsbunker-carousel"] },
  { brand: "Gokul Fresh", title: "Wedding mithai boxes", postIds: ["bp-gokul-fresh-carousel"] },
  { brand: "Gokul Fresh", title: "Mango season specials", postIds: ["bp-gokul-fresh-mango-carousel"] },
];

/**
 * Leaves no empty cells: large screens run two wide carousels (two banners each) over three single
 * ones; tablets run a 2x2 grid with a wide final carousel; phones stack single carousels.
 */
const LAYOUT = [
  { cell: "lg:col-span-6", slide: "w-full lg:w-[calc((100%-0.75rem)/2)]" },
  { cell: "lg:col-span-6", slide: "w-full lg:w-[calc((100%-0.75rem)/2)]" },
  { cell: "lg:col-span-4", slide: "w-full" },
  { cell: "lg:col-span-4", slide: "w-full" },
  { cell: "sm:col-span-2 lg:col-span-4", slide: "w-full sm:w-[calc((100%-0.75rem)/2)] lg:w-full" },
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
          <div key={set.title} className={LAYOUT[idx]?.cell}>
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
