"use client";

import * as React from "react";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import Link from "next/link";
import { Flame } from "lucide-react";
import type { JournalPostSummary } from "@/types/home";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { cn } from "@/lib/utils";

interface JournalExplorerProps {
  posts: JournalPostSummary[];
}

const CATEGORIES = [
  "All",
  "Month in a Nutshell",
  "Social Media",
  "SEO & Web",
  "Branding",
  "Strategy",
] as const;

export function JournalExplorer({ posts }: JournalExplorerProps) {
  const [category, setCategory] = React.useState<(typeof CATEGORIES)[number]>("All");

  const featuredPost = posts.find((p) => p.featured) ?? posts[0];
  const filteredPosts = React.useMemo(
    () =>
      category === "All"
        ? posts
        : posts.filter((post) => post.category === category),
    [category, posts]
  );

  return (
    <div className="space-y-12">
      {/* Featured Month In A Nutshell Hero Card */}
      {featuredPost ? (
        <Link
          data-gsap-hero-fade
          href={`/journal/${featuredPost.slug}`}
          className="group grid overflow-hidden rounded-[2rem] border border-line bg-dark text-on-dark lg:grid-cols-12"
        >
          <div className="relative flex min-h-[260px] flex-col justify-between bg-accent p-8 text-ink sm:p-10 lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, #0E0E11 1px, transparent 0)",
                backgroundSize: "16px 16px",
              }}
            />
            <span className="relative z-10 inline-flex w-fit items-center gap-1.5 rounded-full bg-dark px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-on-dark">
              <Flame className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Featured Edition
            </span>
            <p className="relative z-10 mt-6 font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.04em] sm:text-5xl">
              OUR MONTH
              <br />
              IN A NUTSHELL
            </p>
            <span className="relative z-10 mt-6 text-xs font-bold uppercase tracking-[0.12em]">
              {featuredPost.displayDate} · {featuredPost.readingTime}
            </span>
          </div>

          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
            <div>
              <span className="inline-flex rounded-full border border-line-dark px-3 py-1 text-xs font-semibold text-accent">
                {featuredPost.category}
              </span>
              <h2 className="type-display-2 mt-4 text-on-dark group-hover:text-accent">
                {featuredPost.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-on-dark-muted sm:text-base">
                {featuredPost.excerpt}
              </p>
            </div>
            <span className="mt-7 inline-flex items-center gap-2.5 font-display text-sm font-bold text-on-dark group-hover:text-accent">
              <span>Read the full edition</span>
              <ElongatedArrow />
            </span>
          </div>
        </Link>
      ) : null}

      {/* Category Filter Pills */}
      <div role="tablist" aria-label="Filter journal posts by category" className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          const count =
            cat === "All" ? posts.length : posts.filter((p) => p.category === cat).length;
          if (cat !== "All" && count === 0) return null;

          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCategory(cat)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium cursor-pointer",
                active
                  ? "bg-ink text-on-dark"
                  : "border border-line bg-surface text-ink-secondary hover:border-ink hover:text-ink"
              )}
            >
              <span>{cat}</span>
              <span className={cn("text-xs tabular-nums", active ? "opacity-75" : "opacity-60")}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Borderless Editorial 3-Column Articles Grid */}
      <div
        data-gsap-stagger-group
        className="grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
      >
        {filteredPosts.map((post, idx) => (
          <Link
            key={post.slug}
            data-gsap-stagger-item
            href={`/journal/${post.slug}`}
            className="group flex flex-col rounded-3xl border border-[#0E0E11]/10 bg-white/85 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_18px_40px_-28px_rgba(14,14,17,0.1)] hover:border-[#0E0E11]/25 hover:bg-white"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-subtle">
              <SkeletonImage
                src={post.coverImage.src}
                alt={post.coverImage.alt}
                width={post.coverImage.width}
                height={post.coverImage.height}
                loading={idx < 3 ? "eager" : "lazy"}
                skeletonTone="light"
                skeletonSize="md"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-accent-ink">{post.category}</span>
              <span className="text-ink-muted">
                {post.displayDate} · {post.readingTime}
              </span>
            </div>

            <h3 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-ink group-hover:text-accent-ink">
              {post.title}
            </h3>

            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
              {post.excerpt}
            </p>

            <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-ink group-hover:text-accent-ink">
              <span>Read article</span>
              <ElongatedArrow />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

