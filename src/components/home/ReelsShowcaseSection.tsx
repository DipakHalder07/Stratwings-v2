"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { FeaturedReelItem } from "@/lib/cms/clients";
import { PhoneMockup } from "@/components/shared/PhoneMockup";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { getGsap } from "@/lib/gsap";

interface ReelsShowcaseSectionProps {
  reels: FeaturedReelItem[];
}

export function ReelsShowcaseSection({ reels }: ReelsShowcaseSectionProps) {
  const sectionRef = React.useRef<HTMLElement>(null);
  const railRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-reel-card]", {
          y: 44,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const nudgeRail = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({ left: direction * 340, behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} className="bg-[#0E0E11] py-18 text-on-dark md:py-24">
      <div className="container-editorial">
        <SectionHeading
          eyebrow="Short-Form Production"
          title="Reels built for retention, saves & bookings."
          description="Scripted, shot, and edited in-house across Siliguri, Kolkata, and Bangalore. Click any frame to preview (sample view counts shown)."
          tone="dark"
          action={
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => nudgeRail(-1)}
                aria-label="Scroll reels left"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-dark bg-dark-elevated text-on-dark transition-colors hover:border-accent hover:text-accent cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => nudgeRail(1)}
                aria-label="Scroll reels right"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-dark bg-dark-elevated text-on-dark transition-colors hover:border-accent hover:text-accent cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          }
          className="mb-10"
        />
      </div>

      {/* Horizontal phone-mockup carousel with GSAP staggered fan-in */}
      <div
        ref={railRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-8 lg:px-12 [&::-webkit-scrollbar]:hidden"
      >
        {reels.map((item) => (
          <div
            key={item.video.id}
            data-reel-card
            className="flex w-[270px] shrink-0 snap-start flex-col items-center sm:w-[290px]"
          >
            <PhoneMockup
              video={item.video}
              clientLabel={item.clientName}
              viewsLabel={item.video.viewsLabel}
              instagramUrl={item.video.instagramUrl}
            />
            <div className="mt-4 flex w-full items-center justify-between px-2 text-xs">
              <span className="text-on-dark-muted">{item.industryLabel}</span>
              <Link
                href={`/work/${item.clientSlug}`}
                className="font-semibold text-accent hover:underline"
              >
                Case study →
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="container-editorial mt-9 flex justify-center sm:justify-start">
        <Button asChild variant="outlineDark" size="md">
          <Link href="/work">
            <span>Explore All Reels &amp; Shoots</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
