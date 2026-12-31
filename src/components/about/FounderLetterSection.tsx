"use client";

import * as React from "react";
import Image from "next/image";
import { getGsap } from "@/lib/gsap";

function StratwingsPostmarkStamp() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 140"
      fill="none"
      className="pointer-events-none absolute right-2 top-2 h-[84px] w-[156px] select-none text-[#2257EB]/[0.34] dark:text-[#60A5FA]/[0.38] sm:right-5 sm:top-1 sm:h-[132px] sm:w-[245px]"
    >
      <defs>
        <path id="stratwings-stamp-arc-bottom" d="M 142,70 A 46,46 0 0,0 234,70" />
        <path id="stratwings-stamp-arc-top" d="M 146,70 A 42,42 0 0,1 230,70" />
      </defs>

      {/* Wavy postal cancellation stripes extending left */}
      <g stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" opacity="0.75">
        <path d="M12 46 Q34 38 56 46 T100 46 T140 46" />
        <path d="M6 58 Q28 50 50 58 T94 58 T136 58" />
        <path d="M14 70 Q36 62 58 70 T102 70 T138 70" />
        <path d="M8 82 Q30 74 52 82 T96 82 T136 82" />
      </g>

      {/* Outer & inner circular stamp rings */}
      <circle cx="188" cy="70" r="58" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="188" cy="70" r="52" stroke="currentColor" strokeWidth="0.95" strokeDasharray="3 3" />
      <circle cx="188" cy="70" r="36" stroke="currentColor" strokeWidth="1.25" />

      {/* Circular stamp lettering */}
      <text fill="currentColor" fontSize="8.5" fontWeight="700" letterSpacing="2.4" className="font-display">
        <textPath href="#stratwings-stamp-arc-top" startOffset="50%" textAnchor="middle">
          STRATWINGS
        </textPath>
      </text>
      <text fill="currentColor" fontSize="7.5" fontWeight="600" letterSpacing="2.2" className="font-display">
        <textPath href="#stratwings-stamp-arc-bottom" startOffset="50%" textAnchor="middle">
          SILIGURI · EST. 2023
        </textPath>
      </text>

      {/* Official StratWings Folded-S Emblem centered inside postmark */}
      <g transform="translate(173.5, 51) scale(0.76)">
        <g transform="translate(-37.5, -1)">
          <path
            d="M 39.542969 22.253906 C 39.015625 20.710938 38.671875 18.945312 38.671875 17.21875 C 38.671875 15.496094 38.964844 13.832031 39.492188 12.304688 C 39.507812 12.269531 39.507812 12.238281 39.523438 12.207031 C 41.628906 6.457031 47.183594 2.222656 53.679688 2.140625 L 75.804688 2.140625 L 75.804688 32.316406 L 53.695312 32.316406 C 47.152344 32.234375 41.597656 28.066406 39.542969 22.253906 Z"
            stroke="currentColor"
            strokeWidth="2.4"
            fill="none"
          />
          <g transform="translate(38, 16)">
            <path
              d="M 37.105469 10.613281 C 37.660156 12.144531 38.035156 13.902344 38.066406 15.628906 C 38.097656 17.355469 37.832031 19.019531 37.332031 20.558594 C 37.316406 20.59375 37.316406 20.625 37.300781 20.65625 C 35.300781 26.441406 29.820312 30.773438 23.328125 30.972656 L 1.203125 31.367188 L 0.667969 1.199219 L 22.773438 0.804688 C 29.316406 0.769531 34.949219 4.835938 37.105469 10.613281 Z"
              stroke="currentColor"
              strokeWidth="2.4"
              fill="none"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}

function FounderSignature() {
  return (
    <svg aria-hidden="true" viewBox="0 0 220 46" fill="none" className="h-8 w-auto text-black dark:text-white sm:h-9">
      {/* Fluid handwritten script signature for Naman Agarwal */}
      <path
        d="M8 34 C11 22, 14 10, 17 8 C20 15, 24 27, 28 33 C31 23, 35 12, 38 9 C39 17, 39 27, 42 32 C46 31, 49 23, 53 23 C55 23, 55 31, 59 31 C63 31, 66 23, 70 23 C73 23, 73 30, 77 30 C81 30, 84 22, 88 23 C91 24, 91 31, 95 31 C99 31, 102 22, 106 23 C109 24, 110 31, 114 29"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M124 34 C128 21, 134 8, 138 7 C141 7, 140 24, 142 32 M127 24 C133 22, 140 21, 147 22 C145 28, 146 33, 151 31 C156 29, 158 23, 161 23 C163 23, 162 36, 158 39 C155 41, 153 38, 156 34 C161 28, 168 23, 172 24 C175 25, 174 31, 178 31 C182 31, 185 24, 189 24 C192 24, 193 30, 197 30 C201 30, 206 16, 209 11 C208 20, 207 28, 211 30"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FounderLetterSection() {
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-letter-reveal]", {
          y: 22,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-letter-reveal]",
            start: "top 85%",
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
      aria-labelledby="founder-letter-heading"
      className="relative z-[1] overflow-hidden bg-white px-5 py-20 sm:px-9 md:py-28 lg:px-[72px]"
    >
      {/* Hand-drawn graphite pencil Siliguri & North Bengal landscape backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden select-none md:block">
        <Image
          src="/images/about/siliguri-sketch-backdrop.jpg"
          alt=""
          fill
          loading="eager"
          sizes="(min-width: 768px) 100vw, 1px"
          className="object-cover object-center opacity-[0.6] mix-blend-multiply dark:invert dark:opacity-[0.16] dark:mix-blend-screen"
        />
      </div>

      {/* Top & bottom soft fades so backdrop melts seamlessly into light & dark canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent dark:from-[#07090F]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent dark:from-[#07090F]"
      />

      <div className="relative z-[1] mx-auto w-full max-w-[740px]">
        {/* Clean centered heading (zero preheading/eyebrow above h2) */}
        <h2
          id="founder-letter-heading"
          className="type-display-2 text-center text-ink"
        >
          A note from our founder
        </h2>

        {/* Stacked Two-Sheet Tactile Postcard matching live proportions */}
        <div data-letter-reveal className="relative mx-auto mt-10 sm:mt-12">
          {/* Subtle second postcard sheet peeking underneath */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 translate-y-1.5 rotate-[0.85deg] rounded-[4px] border border-black/[0.07] bg-white shadow-[0_14px_34px_-14px_rgba(14,14,17,0.12)] dark:border-white/10 dark:bg-[#0B101D] dark:shadow-[0_18px_40px_-16px_rgba(0,0,0,0.7)]"
          />

          {/* Front angled stationery postcard */}
          <article className="relative -rotate-[0.95deg] overflow-hidden rounded-[4px] border border-black/[0.08] bg-gradient-to-br from-[#FBFBFD] via-[#F6F7FA] to-[#F0F2F6] px-7 py-7 shadow-[0_24px_60px_-24px_rgba(14,14,17,0.22),0_4px_14px_-4px_rgba(14,14,17,0.06)] dark:border-white/12 dark:from-[#131A2B] dark:via-[#0F1524] dark:to-[#0B101D] dark:shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85),0_4px_18px_-4px_rgba(34,87,235,0.18)] sm:px-9 sm:py-8">
            {/* Pencil-sketched Stratwings team selfie blended cleanly into right corner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-[62%] select-none sm:block"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 32%, rgba(0,0,0,0.95) 62%, black 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 32%, rgba(0,0,0,0.95) 62%, black 100%)",
              }}
            >
              <div className="relative h-full w-full">
                <Image
                  src="/images/about/team-selfie-sketch.jpg"
                  alt=""
                  fill
                  loading="eager"
                  sizes="480px"
                  className="object-cover object-right-bottom opacity-[0.44] mix-blend-multiply dark:invert dark:opacity-[0.22] dark:mix-blend-screen"
                />
              </div>
            </div>

            {/* Official StratWings Circular Postmark Stamp in Brand Blue */}
            <StratwingsPostmarkStamp />

            {/* Three minimalist postal zip boxes top-left */}
            <div aria-hidden="true" className="relative z-10 flex items-center gap-1.5">
              <span className="h-3.5 w-4 rounded-[2px] border border-[#2257EB]/45 dark:border-[#60A5FA]/50" />
              <span className="h-3.5 w-4 rounded-[2px] border border-[#2257EB]/45 dark:border-[#60A5FA]/50" />
              <span className="h-3.5 w-4 rounded-[2px] border border-[#2257EB]/45 dark:border-[#60A5FA]/50" />
            </div>

            {/* Concise Letter Narrative Copy */}
            <div className="relative z-10 mt-10 max-w-[355px] space-y-3.5 text-[13px] leading-[1.58] text-[#2A2A32] dark:text-[#D5DCE8] sm:mt-5 sm:text-[13.5px]">
              <p>
                Stratwings started in Siliguri with a simple idea: building a brand people remember
                shouldn&apos;t feel complicated. Think clearly, build it properly, and never make
                something pretty that doesn&apos;t do a job.
              </p>
              <p>
                We treat your brand like we&apos;ll still be working on it years from now. That&apos;s
                the plan, anyway.
              </p>
            </div>

            {/* Handwritten Signature & Founder Attribution */}
            <div className="relative z-10 mt-5">
              <FounderSignature />
              <p className="mt-1.5 font-display text-[12.5px] font-bold leading-snug text-black dark:text-white">
                Naman Agarwal
              </p>
              <p className="text-[11.5px] text-[#66666E] dark:text-[#8B96AA]">CEO, Stratwings</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
