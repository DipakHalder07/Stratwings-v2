"use client";

import * as React from "react";
import type { VideoAsset } from "@/types/common";
import { VideoPlayer } from "@/components/shared/VideoPlayer";
import { getGsap } from "@/lib/gsap";

interface ShowreelBandProps {
  showreel: VideoAsset;
}

export function ShowreelBand({ showreel }: ShowreelBandProps) {
  const sectionRef = React.useRef<HTMLElement>(null);
  const frameRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        if (!frameRef.current) return;
        gsap.fromTo(
          frameRef.current,
          { scale: 0.91, borderRadius: "28px" },
          {
            scale: 1,
            borderRadius: "18px",
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 92%",
              end: "top 20%",
              scrub: 0.7,
            },
          }
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Agency Showreel"
      className="relative z-10 rounded-t-[1.75rem] bg-[#0A0A0D] py-8 text-on-dark sm:py-12 md:rounded-t-[2.5rem] lg:py-14"
    >
      <div className="container-editorial">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-on-dark-muted">
          <span className="type-eyebrow inline-flex items-center gap-2 text-on-dark">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            Agency Showreel · 2026
          </span>
          <span>Click to play with sound · Siliguri &amp; Bangalore Studios</span>
        </div>

        <div ref={frameRef} className="overflow-hidden will-change-transform">
          <VideoPlayer
            video={showreel}
            aspectRatio="16/9"
            autoPlayMutedLoop
            priority
            className="rounded-[inherit] border-line-dark shadow-[0_30px_90px_-30px_rgba(0,0,0,0.8)]"
          />
        </div>
      </div>
    </section>
  );
}
