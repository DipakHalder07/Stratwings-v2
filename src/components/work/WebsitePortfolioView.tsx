"use client";

import * as React from "react";
import Link from "next/link";
import type { WebsiteCategory, WebsitePortfolioItem } from "@data/portfolios";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { cn } from "@/lib/utils";

interface WebsitePortfolioViewProps {
  items: WebsitePortfolioItem[];
}

const CATEGORIES: Array<"All" | WebsiteCategory> = [
  "All",
  "Hospitality",
  "Bridal & D2C",
  "Nightlife & Events",
  "Tech & Platforms",
];

export function WebsitePortfolioView({ items }: WebsitePortfolioViewProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<"All" | WebsiteCategory>("All");

  const filtered = React.useMemo(() => {
    if (selectedCategory === "All") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  return (
    <section
      aria-label="Website showcase portfolio"
      className="relative z-[1] bg-white px-[5%] pb-16 pt-4 md:pb-24"
    >
      {/* Category filter strip matching theme hairline grammar */}
      <div className="mb-10 flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "rounded-[10px] border px-4 py-2 text-xs font-medium cursor-pointer sm:text-sm",
                active
                  ? "border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)]"
                  : "border-black/20 bg-white text-black shadow-[0_2px_6px_-2px_rgba(0,0,0,0.06)] hover:border-black"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* 2-Column Minimal Safari Chrome Showcase Grid */}
      <ul className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-2">
        {filtered.map((item, idx) => (
          <li key={item.id} className="flex flex-col">
            <div className="overflow-hidden rounded-[12px] border border-black/15 bg-[#f7f7f7]">
              {/* Crisp minimal desktop browser top chrome bar */}
              <div className="flex items-center justify-between border-b border-black/10 bg-white px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                </div>
                <span className="rounded-full bg-[#f4f4f4] px-3 py-0.5 text-[11px] font-medium text-black/70">
                  {item.domain}
                </span>
                <span className="w-8" aria-hidden="true" />
              </div>

              {/* Clean edge-to-edge 16:10 visual frame with zero overlays */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e6e5e5]">
                <SkeletonImage
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  loading={idx < 2 ? "eager" : "lazy"}
                  skeletonTone="light"
                  skeletonSize="md"
                  sizes="(min-width: 1024px) 44vw, 90vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xl font-bold leading-[1.3] text-black sm:text-2xl">
                  {item.brand}
                </h2>
                <span className="text-xs font-medium text-[#555555]">
                  {item.outcome}
                </span>
              </div>

              <p className="text-sm font-medium text-black">
                {item.title}
              </p>
              <p className="text-[14px] leading-[1.6] text-[#444444]">
                {item.summary}
              </p>

              <div className="mt-1 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-3">
                <span className="text-xs text-[#666666]">{item.stack}</span>
                {item.caseStudyHref ? (
                  <Link
                    href={item.caseStudyHref}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-black underline underline-offset-4"
                  >
                    <span>View Case Study</span>
                    <ElongatedArrow className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <Link
                    href={`/contact?service=website-design-development`}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-black underline underline-offset-4"
                  >
                    <span>Build Similar Site</span>
                    <ElongatedArrow className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

