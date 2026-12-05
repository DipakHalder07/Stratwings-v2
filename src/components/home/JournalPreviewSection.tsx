"use client";

import * as React from "react";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import Link from "next/link";
import type { JournalPostSummary } from "@/types/home";
import type { MonthlyUpdate } from "@/types/monthly";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { getGsap } from "@/lib/gsap";

interface JournalPreviewSectionProps {
  posts: JournalPostSummary[];
  monthly?: MonthlyUpdate;
}

export function JournalPreviewSection({ posts, monthly }: JournalPreviewSectionProps) {
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-journal-card]", {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-journal-grid]",
            start: "top 86%",
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const rowPosts = posts.slice(0, 2);

  return (
    <section ref={sectionRef} className="bg-white py-16 md:py-24">
      <div className="container-editorial">
        <h2 className="font-display text-[36px] font-bold leading-[1.1] text-black sm:text-[42px] lg:text-[46.56px]">
          Trending now
        </h2>

        {/* Featured Monthly Spotlight row echoing Schbang's editorial split */}
        {monthly ? (
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h3 className="type-display-1 text-ink">
                Month In A Nutshell
                <span className="block">{monthly.displayMonth} Edition</span>
              </h3>
              <div className="mt-7">
                <Button asChild variant="primary" size="lg">
                  <Link href={`/journal/${monthly.journalSlug}`}>
                    <span>Read the edition</span>
                    <ElongatedArrow />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Link
                href={`/journal/${monthly.journalSlug}`}
                className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-2xl bg-accent p-7 text-ink sm:p-10"
              >
                <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-ink/80">
                  {monthly.displayMonth}
                </span>
                <p className="font-display text-3xl font-extrabold uppercase leading-[0.94] tracking-[-0.04em] text-ink sm:text-5xl">
                  OUR MONTH
                  <br />
                  IN A NUTSHELL
                </p>
                <span className="font-display text-xs font-bold uppercase tracking-[0.12em] text-ink/80">
                  Siliguri &amp; Bangalore Dispatch →
                </span>
              </Link>
            </div>
          </div>
        ) : null}

        {/* Minimal 2-column hairline article rows */}
        <div
          data-journal-grid
          className="mt-14 grid gap-x-12 gap-y-6 border-t border-line pt-10 md:grid-cols-2"
        >
          {rowPosts.map((post) => (
            <Link
              key={post.slug}
              data-journal-card
              href={`/journal/${post.slug}`}
              className="group flex items-center justify-between gap-4 border-b border-line pb-6"
            >
              <div className="flex min-w-0 items-center gap-4 sm:gap-5">
                <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-xl bg-subtle sm:h-24 sm:w-40">
                  <SkeletonImage
                    src={post.coverImage.src}
                    alt={post.coverImage.alt}
                    width={post.coverImage.width}
                    height={post.coverImage.height}
                    skeletonTone="light"
                    skeletonSize="sm"
                    sizes="160px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-medium text-ink-muted">
                    {post.category}
                  </span>
                  <h3 className="mt-1 line-clamp-2 font-display text-base font-bold leading-snug text-ink group-hover:text-accent-ink sm:text-lg">
                    {post.title}
                  </h3>
                </div>
              </div>

              <ElongatedArrow className="shrink-0 text-ink group-hover:text-accent-ink" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
