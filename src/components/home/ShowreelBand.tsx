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

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          if (!frameRef.current) return;
          gsap.fromTo(
            frameRef.current,
            { scale: 0.9 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                start: 0,
                end: 440,
                scrub: 0.65,
              },
            }
          );
        }, sectionRef);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Showreel"
      className="relative z-[1]"
    >
      <div
        ref={frameRef}
        className="w-full origin-bottom lg:scale-90 will-change-transform"
      >
        <VideoPlayer
          video={showreel}
          autoPlayMutedLoop
          cleanCinemaHero
          customAspectClass="aspect-[4/5] md:aspect-video"
          priority
          className="rounded-none border-0 bg-black"
        />
      </div>
    </section>
  );
}
