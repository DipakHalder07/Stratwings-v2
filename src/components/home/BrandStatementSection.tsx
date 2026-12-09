"use client";

import * as React from "react";
import Link from "next/link";
import { getGsap } from "@/lib/gsap";

export function BrandStatementSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const waveRef = React.useRef<SVGSVGElement>(null);
  const arrowRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        if (waveRef.current) {
          gsap.fromTo(
            waveRef.current,
            { xPercent: -3.5 },
            {
              xPercent: 3.5,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        }

        if (arrowRef.current) {
          gsap.fromTo(
            arrowRef.current,
            { rotate: 95 },
            {
              rotate: 145,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 85%",
                end: "bottom 25%",
                scrub: 0.75,
              },
            }
          );
        }

        gsap.from("[data-brand-reveal]", {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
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

  return (
    <section
      ref={sectionRef}
      className="relative isolate z-[1] overflow-hidden bg-white py-16 md:py-24 lg:py-[10%]"
    >
      {/* Subtle geometric line-art watermark matching Schbang's architectural loops */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[28%] bottom-0 -z-10 overflow-hidden opacity-55"
      >
        <svg
          ref={waveRef}
          viewBox="0 0 1800 300"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-[calc(100%+120px)] -ml-[60px] will-change-transform"
        >
          <line x1="0" y1="150" x2="1800" y2="150" stroke="#E4E4E4" strokeWidth="1.2" />
          <circle cx="190" cy="150" r="118" stroke="#E4E4E4" strokeWidth="1.2" />
          <circle cx="460" cy="150" r="118" stroke="#E4E4E4" strokeWidth="1.2" />
          <path
            d="M578 150C578 85 630 32 695 32C755 32 790 78 855 78C920 78 955 32 1015 32C1080 32 1132 85 1132 150C1132 215 1080 268 1015 268C955 268 920 222 855 222C790 222 755 268 695 268C630 268 578 215 578 150Z"
            stroke="#E4E4E4"
            strokeWidth="1.2"
          />
          <circle cx="1285" cy="150" r="118" stroke="#E4E4E4" strokeWidth="1.2" />
          <circle cx="1555" cy="150" r="118" stroke="#E4E4E4" strokeWidth="1.2" />
        </svg>
      </div>

      <div className="container-editorial relative flex flex-col gap-8 lg:flex-row lg:gap-0">
        {/* Left column: bold title + 176px scroll-rotated architectural arrow */}
        <div data-brand-reveal className="relative lg:w-[34%] lg:shrink-0">
          <h2 className="type-display-2 font-bold leading-[1.4] text-black">
            What defines us
          </h2>

          <div
            ref={arrowRef}
            aria-hidden="true"
            className="mt-10 hidden size-44 text-black will-change-transform lg:block"
          >
            <svg viewBox="0 0 100 100" fill="none" className="size-full">
              <path
                d="M92 50H10M38 20L8 50l30 30"
                stroke="currentColor"
                strokeWidth="7"
              />
            </svg>
          </div>
        </div>

        {/* Right column: two-tier manifesto copy + static pill CTA matching Schbang layout */}
        <div data-brand-reveal className="flex flex-col items-start gap-8 lg:gap-10">
          <h3 className="type-display-3 font-semibold leading-[1.5] text-[#121212]">
            We’re brand builders at heart, creators by design, engineers in
            practice, and integrated at our core.
          </h3>

          <p className="text-base font-medium leading-[1.4] text-[#838383]">
            We unite Reels directors, brand designers, Next.js engineers, and
            performance media buyers under one roof across Siliguri and
            Bangalore, partnering with ambitious hospitality, bridal, nightlife,
            and consumer brands to drive bookings, footfall, and measurable
            growth.
          </p>

          <Link
            href="/about"
            className="inline-flex w-full max-w-[20rem] items-center justify-center rounded-[10px] border border-[#2B2B31] bg-gradient-to-b from-[#2B2B31] to-[#111114] px-7 py-3.5 text-sm font-medium capitalize leading-[1.4] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-8px_rgba(0,0,0,0.48)] hover:from-[#36363D] hover:to-[#18181D] cursor-pointer select-none"
          >
            <span className="flex items-center gap-2">
              <span>Dive into our story</span>
              <span aria-hidden="true" className="pb-0.5 text-[1.2rem] leading-none">
                →
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
