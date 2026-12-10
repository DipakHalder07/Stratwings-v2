"use client";

import * as React from "react";
import Link from "next/link";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import type { JournalPostSummary } from "@/types/home";
import { cn } from "@/lib/utils";

interface JournalExplorerProps {
  posts: JournalPostSummary[];
}

export function JournalExplorer({ posts }: JournalExplorerProps) {
  const categories = React.useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return ["All", ...unique];
  }, [posts]);

  const [activeCategory, setActiveCategory] = React.useState("All");

  const filteredPosts = React.useMemo(() => {
    if (activeCategory === "All") return posts;
    return posts.filter((post) => post.category === activeCategory);
  }, [posts, activeCategory]);

  return (
    <section aria-label="Blog articles" className="relative z-[1] bg-white px-[5%] pb-20 md:pb-24">
      {categories.length > 2 ? (
        <div className="mb-8 flex flex-wrap items-center gap-2 border-b border-black/10 pb-6">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(cat)}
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
      ) : null}

      <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.map((post, idx) => (
          <li key={post.slug} className="flex flex-col">
            <Link
              href={`/journal/${post.slug}`}
              data-cursor-text="Read Now"
              className="block w-full text-black"
            >
              <span className="relative block overflow-hidden rounded-[12px] bg-[#e6e5e5]">
                <SkeletonImage
                  src={post.coverImage.src}
                  alt={post.coverImage.alt}
                  width={post.coverImage.width}
                  height={post.coverImage.height}
                  loading={idx < 3 ? "eager" : "lazy"}
                  skeletonTone="light"
                  skeletonSize="md"
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                  className="aspect-video h-auto w-full rounded-[12px] object-cover"
                />
              </span>

              <h2 className="mt-4 font-display text-lg font-bold leading-[1.35] text-black sm:text-xl">
                {post.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-sm leading-[1.6] text-[#555555]">
                {post.excerpt}
              </p>
              <p className="mt-2.5 text-xs font-medium text-[#666666]">
                {post.category} · {post.displayDate} · {post.readingTime}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
