"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { FeaturedReelItem } from "@/lib/cms/clients";
import { PhoneMockup } from "@/components/shared/PhoneMockup";
import { CosmicBlueBackdrop } from "@/components/shared/CosmicBlueBackdrop";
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
    rail.scrollBy({ left: direction * 340, behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#070B1E] py-18 text-on-dark md:py-24">
      <CosmicBlueBackdrop />

      <div className="container-editorial relative z-10">
        <SectionHeading
          title="Reels built for retention, saves & bookings."
          description="Scripted, shot, and edited in-house across Siliguri, North Bengal, and Kolkata. Tap any iPhone to watch with sound."
          tone="dark"
          action={
            <div className="flex w-full items-center justify-between gap-5 md:w-auto md:justify-end">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 border-b border-white/50 pb-1 font-display text-sm font-medium text-white hover:border-white"
              >
                <span>Explore All Reels &amp; Shoots</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => nudgeRail(-1)}
                  aria-label="Scroll reels left"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md hover:border-white/30 hover:bg-white/[0.12] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => nudgeRail(1)}
                  aria-label="Scroll reels right"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md hover:border-white/30 hover:bg-white/[0.12] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          }
          className="mb-10"
        />
      </div>

      {/* Full-bleed horizontal iPhone rail feathered cleanly into the cosmic blue stage */}
      <div className="relative z-10">
        <div
          ref={railRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 py-2 pb-5 [scrollbar-width:none] sm:px-9 sm:[mask-image:linear-gradient(to_right,transparent_0%,black_3.5%,black_90%,transparent_100%)] lg:px-[max(4.5rem,calc((100vw-1440px)/2+4.5rem))] [&::-webkit-scrollbar]:hidden"
        >
          {reels.map((item) => (
            <div
              key={item.video.id}
              data-reel-card
              className="flex w-[248px] shrink-0 snap-start flex-col items-center sm:w-[272px]"
            >
              <PhoneMockup video={item.video} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
