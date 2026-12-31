"use client";

import * as React from "react";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { getGsap } from "@/lib/gsap";

export function AboutFoundersSection() {
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-founder-card]", {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-founders-grid]",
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
    <section
      ref={sectionRef}
      aria-labelledby="about-founders-heading"
      className="relative z-[1] bg-white py-16 md:py-24"
    >
      <div className="container-editorial">
        {/* Centered Editorial Heading matching unified Sora display scale */}
        <h2
          data-gsap-split
          id="about-founders-heading"
          className="type-display-2 text-center text-ink"
        >
          Our <span className="text-[#2257EB]">founders</span> started all this
        </h2>

        {/* Symmetric 3-Column Row: Co-Founder 1 · Dark Market Stat Card · Co-Founder 2 */}
        <div
          data-founders-grid
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3 lg:mt-14 lg:gap-7"
        >
          {/* Founder 1: Naman Agarwal (Real Uploaded Studio Portrait) */}
          <article data-founder-card className="flex flex-col">
            <div className="relative aspect-square w-full overflow-hidden rounded-[16px] bg-[#0B2239]">
              <SkeletonImage
                src="/images/team/naman-agarwal.jpg"
                alt="Naman Agarwal, CEO of Stratwings"
                fill
                loading="eager"
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 32vw, 92vw"
                className="object-cover object-top"
                skeletonTone="light"
                skeletonSize="md"
              />
            </div>
            <div className="mt-4">
              <h3 className="font-display text-[18px] font-medium leading-snug tracking-[-0.02em] text-ink sm:text-[19px]">
                Naman Agarwal
              </h3>
              <p className="mt-0.5 text-sm text-[#66666E]">CEO</p>
            </div>
          </article>

          {/* Center Editorial Dark Stat Square matching reference layout */}
          <div data-founder-card className="flex flex-col">
            <div className="flex aspect-square w-full flex-col items-center justify-center rounded-[16px] bg-[#161619] p-8 text-center text-white dark:border dark:border-white/12 dark:bg-[#111624]">
              <span className="font-display text-[48px] font-medium leading-none tracking-[-0.035em] sm:text-[52px] lg:text-[60px]">
                3+
              </span>
              <span className="mt-3 font-display text-[22px] font-medium leading-tight tracking-[-0.02em] text-white sm:text-[24px] lg:text-[28px]">
                Years
              </span>
              <span className="mt-1.5 text-sm text-white/75 sm:text-[15px]">
                in the market
              </span>
            </div>
          </div>

          {/* Founder 2: Ayusman Goswami (Studio Portrait) */}
          <article data-founder-card className="flex flex-col">
            <div className="relative aspect-square w-full overflow-hidden rounded-[16px] bg-[#0B2239]">
              <SkeletonImage
                src="/images/team/ayusman-goswami.jpg"
                alt="Ayusman Goswami, CTO of Stratwings"
                fill
                loading="eager"
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 32vw, 92vw"
                className="object-cover object-top"
                skeletonTone="light"
                skeletonSize="md"
              />
            </div>
            <div className="mt-4">
              <h3 className="font-display text-[18px] font-medium leading-snug tracking-[-0.02em] text-ink sm:text-[19px]">
                Ayusman Goswami
              </h3>
              <p className="mt-0.5 text-sm text-[#66666E]">CTO</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

