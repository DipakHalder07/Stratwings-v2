"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import type { JournalPostSummary } from "@/types/home";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { getGsap } from "@/lib/gsap";

interface JournalPreviewSectionProps {
  posts: JournalPostSummary[];
}

export function JournalPreviewSection({ posts }: JournalPreviewSectionProps) {
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-journal-card]", {
          y: 30,
          opacity: 0,
          duration: 0.7,
          stagger: 0.09,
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

  return (
    <section ref={sectionRef} className="border-b border-line bg-canvas py-18 md:py-24">
      <div className="container-editorial">
        <SectionHeading
          title="Fresh from the Stratwings Journal"
          description="Playbooks, teardown essays, and monthly agency dispatches written by the people running the campaigns."
          action={
            <Button asChild variant="outline" size="md">
              <Link href="/journal">
                <span>All Articles</span>
                <ElongatedArrow />
              </Link>
            </Button>
          }
          className="mb-10"
        />

        <div data-journal-grid className="grid gap-6 border-t border-line pt-10 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              data-journal-card
              href={`/journal/${post.slug}`}
              data-cursor="open"
              className="group flex flex-col rounded-3xl border border-[#0E0E11]/10 bg-white/85 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_18px_40px_-28px_rgba(14,14,17,0.1)] hover:border-[#0E0E11]/25 hover:bg-white"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-subtle">
                <Image
                  src={post.coverImage.src}
                  alt={post.coverImage.alt}
                  width={post.coverImage.width}
                  height={post.coverImage.height}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between px-1.5 pt-4 pb-1">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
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
                </div>

                <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-ink group-hover:text-accent-ink">
                  <span>Read article</span>
                  <ElongatedArrow />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
