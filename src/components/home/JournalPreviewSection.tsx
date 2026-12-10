"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLatestNutshellEdition } from "@data/nutshell";
import type { JournalPostSummary } from "@/types/home";
import type { MonthlyUpdate } from "@/types/monthly";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { NutshellEditionArtwork } from "@/components/monthly/NutshellEditionArtwork";
import { getGsap } from "@/lib/gsap";

interface JournalPreviewSectionProps {
  posts: JournalPostSummary[];
  monthly?: MonthlyUpdate;
}

export function JournalPreviewSection({ posts, monthly }: JournalPreviewSectionProps) {
  const sectionRef = React.useRef<HTMLElement>(null);
  const latestEdition = getLatestNutshellEdition();

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-journal-card]", {
          y: 22,
          opacity: 0,
          duration: 0.6,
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

  const secondaryPosts = posts
    .filter((post) => post.slug !== monthly?.journalSlug)
    .slice(0, 2);

  return (
    <section ref={sectionRef} className="relative z-[1] bg-white py-16 md:py-24">
      <div className="container-editorial">
        <h2 className="font-display text-[36px] font-bold leading-[1.1] text-ink sm:text-[42px] lg:text-[46.56px]">
          Trending now
        </h2>

        {/* Featured Monthly Highlights: Best of November Edition */}
        <article className="mt-10 grid items-center gap-8 md:mt-14 lg:grid-cols-2 lg:gap-10 xl:gap-14">
          <Link
            href={`/month-in-a-nutshell/${latestEdition.slug}`}
            data-cursor-text="Read Edition"
            aria-label={`Read ${latestEdition.title}`}
            className="relative block aspect-video overflow-hidden rounded-2xl lg:order-last lg:rounded-[20px]"
          >
            <NutshellEditionArtwork
              theme={latestEdition.theme}
              editionLabel={latestEdition.editionLabel}
            />
          </Link>

          <div className="flex flex-col items-start">
            <h3 className="font-display text-[32px] font-bold leading-[1.1] text-ink sm:text-[42px] xl:text-[52px]">
              <Link
                href={`/month-in-a-nutshell/${latestEdition.slug}`}
                data-cursor-text="Read Edition"
              >
                Month In A Nutshell
                <span className="block">{latestEdition.editionLabel}</span>
              </Link>
            </h3>

            <p className="mt-4 max-w-lg text-[15px] leading-[1.6] text-[#444444]">
              {latestEdition.excerpt}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Button asChild variant="primary" size="lg">
                <Link href={`/month-in-a-nutshell/${latestEdition.slug}`}>
                  <span>Read the edition</span>
                  <ElongatedArrow />
                </Link>
              </Button>
              <Link
                href="/month-in-a-nutshell"
                className="inline-flex items-center gap-2 border-b border-black/50 pb-1 font-display text-sm font-medium text-ink hover:border-black"
              >
                <span>All Editions</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>

        {/* Bottom 2-column Blog articles strip cleanly separated from Month In A Nutshell */}
        <div className="mt-12 border-t border-[#D4D8DD] pt-8 md:mt-14">
          <div className="mb-4 flex items-end justify-between gap-4">
            <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
              From the Blog
            </h3>
            <Link
              href="/journal"
              className="inline-flex shrink-0 items-center gap-2 border-b border-black/50 pb-1 font-display text-sm font-medium text-ink hover:border-black"
            >
              <span>All Blog Articles</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <ul
            data-journal-grid
            aria-label="Latest blog articles"
            className="group/list flex snap-x snap-mandatory gap-4 overflow-x-auto pt-2 [scrollbar-width:none] md:gap-14 md:pt-0 [&::-webkit-scrollbar]:hidden"
          >
            {secondaryPosts.map((post) => (
              <li
                key={post.slug}
                data-journal-card
                className="w-[85%] shrink-0 snap-start border-b border-[#D4D8DD] group-has-[li:hover]/list:opacity-30 hover:!opacity-100 min-[600px]:w-[calc((100%-1rem)/2)] md:w-[calc((100%-3.5rem)/2)]"
              >
                <Link
                  href={`/journal/${post.slug}`}
                  data-cursor-text="Read Blog Article"
                  className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:gap-7 sm:py-10"
                >
                  <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl bg-subtle sm:w-40 xl:w-52">
                    <SkeletonImage
                      src={post.coverImage.src}
                      alt={post.coverImage.alt}
                      width={post.coverImage.width}
                      height={post.coverImage.height}
                      skeletonTone="light"
                      skeletonSize="sm"
                      sizes="(max-width: 640px) 85vw, 208px"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="font-display text-lg font-bold leading-snug text-ink sm:text-xl">
                      {post.title}
                    </h4>
                    <p className="mt-1.5 text-xs font-medium text-ink-muted">
                      {post.category} · {post.readingTime}
                    </p>
                  </div>

                  <ElongatedArrow className="ml-auto shrink-0 text-ink" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
