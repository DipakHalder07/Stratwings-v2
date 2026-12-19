"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { FeaturedReelItem } from "@/lib/cms/clients";
import { PhoneMockup } from "@/components/shared/PhoneMockup";
import { SectionHeading } from "@/components/shared/SectionHeading";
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
          y: 24,
          duration: 0.65,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 86%",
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
    const step = window.innerWidth < 640 ? 272 : 340;
    rail.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-white py-18 text-ink md:py-24">
      <div className="container-editorial relative z-10">
        <SectionHeading
          title="Reels built for retention, saves & bookings."
          description="Shot and cut in-house across Siliguri and Kolkata. Tap any phone to watch."
          tone="light"
          action={
            <div className="flex w-full items-center justify-between gap-5 md:w-auto md:justify-end">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 border-b border-black/45 pb-1 font-display text-sm font-medium text-ink hover:border-black"
              >
                <span>All Reels &amp; Shoots</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <div className="hidden items-center gap-2.5 md:flex">
                <button
                  type="button"
                  onClick={() => nudgeRail(-1)}
                  aria-label="Scroll reels left"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white text-ink shadow-sm hover:border-black/40 hover:bg-[#F4F4F6]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => nudgeRail(1)}
                  aria-label="Scroll reels right"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white text-ink shadow-sm hover:border-black/40 hover:bg-[#F4F4F6]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          }
          className="mb-10"
        />
      </div>

      {/* Full-bleed horizontal iPhone rail feathered cleanly into white canvas */}
      <div className="relative z-10">
        <div
          ref={railRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-[calc(50%-124px)] py-2 pb-4 [scrollbar-width:none] sm:px-9 sm:[mask-image:linear-gradient(to_right,transparent_0%,black_3.5%,black_90%,transparent_100%)] lg:px-[max(4.5rem,calc((100vw-1440px)/2+4.5rem))] [&::-webkit-scrollbar]:hidden"
        >
          {reels.map((item) => (
            <div
              key={item.video.id}
              data-reel-card
              className="flex w-[248px] shrink-0 snap-center flex-col items-center sm:w-[272px] sm:snap-start"
            >
              <PhoneMockup video={item.video} />
            </div>
          ))}
        </div>

        {/* Mobile-only centered slider arrows below the phone rail */}
        <div className="mt-2 flex items-center justify-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => nudgeRail(-1)}
            aria-label="Scroll reels left"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white text-ink shadow-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => nudgeRail(1)}
            aria-label="Scroll reels right"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white text-ink shadow-sm"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
