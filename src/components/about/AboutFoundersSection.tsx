"use client";

import * as React from "react";
import Image from "next/image";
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
      className="relative z-[1] bg-white px-5 py-16 sm:px-9 md:py-24 lg:px-[72px]"
    >
      <div className="w-full">
        {/* Centered Editorial Heading mixing Bold Sans + Italic Serif */}
        <h2
          data-gsap-split
          id="about-founders-heading"
          className="text-center font-display text-[32px] font-bold leading-[1.15] tracking-[-0.025em] text-black sm:text-[42px] lg:text-[50px]"
        >
          Our{" "}
          <span className="font-serif font-normal italic tracking-[-0.01em]">
            founders
          </span>{" "}
          lead the work
        </h2>

        {/* Symmetric 3-Column Row: Co-Founder 1 · Dark Market Stat Card · Co-Founder 2 */}
        <div
          data-founders-grid
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3 lg:mt-14 lg:gap-7"
        >
          {/* Founder 1: Naman Agarwal (Real Uploaded Studio Portrait) */}
          <article data-founder-card className="flex flex-col">
            <div className="relative aspect-square w-full overflow-hidden rounded-[16px] bg-[#0B2239]">
              <Image
                src="/images/team/naman-agarwal.jpg"
                alt="Naman Agarwal, CEO of Stratwings"
                fill
                loading="eager"
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 32vw, 92vw"
                className="object-cover object-top"
              />
            </div>
            <div className="mt-4">
              <h3 className="font-display text-[18px] font-bold leading-snug text-black sm:text-[19px]">
                Naman Agarwal
              </h3>
              <p className="mt-0.5 text-sm text-[#66666E]">CEO</p>
            </div>
          </article>

          {/* Center Editorial Dark Stat Square matching reference layout */}
          <div data-founder-card className="flex flex-col">
            <div className="flex aspect-square w-full flex-col items-center justify-center rounded-[16px] bg-[#161619] p-8 text-center text-white">
              <span className="font-display text-[48px] font-bold leading-none tracking-[-0.03em] sm:text-[52px] lg:text-[60px]">
                3+
              </span>
              <span className="mt-3 font-serif text-[26px] font-normal italic leading-tight text-white sm:text-[28px] lg:text-[32px]">
                Years
              </span>
              <span className="mt-1.5 text-sm text-white/75 sm:text-[15px]">
                in the market
              </span>
            </div>
          </div>

          {/* Founder 2: Ayusman Goswami (Clean First-Letter Initial "A" Placeholder) */}
          <article data-founder-card className="flex flex-col">
            <div
              role="img"
              aria-label="Ayusman Goswami portrait placeholder"
              className="flex aspect-square w-full items-center justify-center rounded-[16px] border border-black/10 bg-[#F2F3F5]"
            >
              <span
                aria-hidden="true"
                className="select-none font-display text-[92px] font-bold leading-none tracking-[-0.04em] text-black sm:text-[104px] lg:text-[124px]"
              >
                A
              </span>
            </div>
            <div className="mt-4">
              <h3 className="font-display text-[18px] font-bold leading-snug text-black sm:text-[19px]">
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

