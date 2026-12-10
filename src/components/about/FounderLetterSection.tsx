"use client";

import * as React from "react";
import Image from "next/image";
import { getGsap } from "@/lib/gsap";

function PalmSketchBackdrop({ side }: { side: "left" | "right" }) {
  const isRight = side === "right";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 380 540"
      fill="none"
      className={`pointer-events-none absolute bottom-0 top-0 hidden h-full w-[260px] select-none text-black/[0.11] md:block lg:w-[360px] ${
        isRight ? "right-0 -scale-x-100" : "left-0"
      }`}
    >
      {/* Graceful curved trunks */}
      <path
        d="M42 540 C58 430, 82 320, 122 204 M64 540 C82 432, 104 322, 140 208"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M158 540 C166 445, 184 352, 224 268 M174 540 C182 448, 200 356, 238 274"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Subtle trunk ring lines */}
      <path
        d="M52 490 L70 486 M60 450 L78 446 M69 410 L87 406 M79 370 L97 366 M91 330 L108 327 M104 290 L121 287 M116 250 L133 248"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      {/* Upper canopy fronds radiating from crown */}
      <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
        {/* Left arching fronds */}
        <path d="M130 206 C84 176, 38 176, 2 202" />
        <path d="M130 206 C92 148, 48 122, 6 128" />
        <path d="M130 206 C104 128, 76 80, 36 58" />
        {/* Upward & right fronds */}
        <path d="M132 204 C138 128, 166 74, 212 48" />
        <path d="M134 206 C182 154, 238 134, 294 148" />
        <path d="M134 208 C196 188, 254 204, 304 244" />
        <path d="M130 208 C158 242, 182 288, 190 342" />
        {/* Secondary lower palm crown */}
        <path d="M230 270 C192 238, 148 236, 114 256" />
        <path d="M232 270 C216 218, 218 174, 244 136" />
        <path d="M232 270 C272 228, 318 220, 364 238" />
        <path d="M232 272 C282 268, 326 288, 362 326" />
      </g>
      {/* Fine leaflet ticks along primary fronds */}
      <g stroke="currentColor" strokeWidth="0.85" strokeLinecap="round" opacity="0.8">
        <path d="M98 184 L86 208 M78 179 L64 205 M58 180 L42 206 M38 186 L20 212" />
        <path d="M106 164 L82 170 M90 148 L66 156 M72 136 L48 148 M52 128 L28 142" />
        <path d="M158 176 L176 196 M182 162 L202 184 M208 150 L228 174 M234 144 L254 168 M260 144 L278 168" />
        <path d="M168 202 L182 228 M196 200 L212 226 M224 206 L238 234 M252 218 L264 246" />
        <path d="M148 158 L166 142 M158 134 L178 118 M172 110 L194 96 M188 86 L212 76" />
        <path d="M262 246 L278 266 M288 236 L304 258 M314 232 L330 256 M340 234 L354 258" />
      </g>
      {/* Delicate distant soaring birds */}
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.75">
        <path d="M262 108 Q268 102 274 108 Q280 102 286 108" />
        <path d="M294 128 Q299 124 304 128 Q309 124 314 128" />
        <path d="M242 134 Q246 130 250 134 Q254 130 258 134" />
      </g>
    </svg>
  );
}

function StratwingsPostmarkStamp() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 140"
      fill="none"
      className="pointer-events-none absolute right-2 top-2 h-[84px] w-[156px] select-none text-[#2257EB]/[0.34] sm:right-5 sm:top-1 sm:h-[132px] sm:w-[245px]"
    >
      <defs>
        <path
          id="stratwings-stamp-arc-bottom"
          d="M 142,70 A 46,46 0 0,0 234,70"
        />
        <path
          id="stratwings-stamp-arc-top"
          d="M 146,70 A 42,42 0 0,1 230,70"
        />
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
      <circle
        cx="188"
        cy="70"
        r="52"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeDasharray="3 3"
      />
      <circle cx="188" cy="70" r="36" stroke="currentColor" strokeWidth="1.25" />

      {/* Circular stamp lettering */}
      <text
        fill="currentColor"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="2.4"
        className="font-display"
      >
        <textPath href="#stratwings-stamp-arc-top" startOffset="50%" textAnchor="middle">
          STRATWINGS
        </textPath>
      </text>
      <text
        fill="currentColor"
        fontSize="7.5"
        fontWeight="600"
        letterSpacing="2.2"
        className="font-display"
      >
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
    <svg
      aria-hidden="true"
      viewBox="0 0 210 46"
      fill="none"
      className="h-9 w-auto text-black sm:h-10"
    >
      {/* Fluid handwritten script signature for Aarav Sharma */}
      <path
        d="M10 34 C14 20, 22 6, 26 6 C29 6, 27 25, 29 33 M14 24 C20 22, 28 21, 35 22 C33 27, 34 32, 39 31 C43 30, 46 23, 49 23 C51 23, 50 31, 55 31 C60 31, 63 22, 67 22 C70 22, 70 30, 74 30 C78 30, 82 22, 85 24 C88 26, 89 31, 93 29 C96 27, 100 20, 103 20"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M119 14 C112 10, 105 16, 111 22 C117 27, 123 30, 117 35 C112 39, 106 36, 108 32 M126 11 C124 20, 124 28, 124 33 C126 27, 130 23, 134 24 C136 25, 135 31, 139 31 C143 31, 146 24, 150 24 C153 24, 153 31, 157 31 C161 31, 164 23, 168 23 C171 23, 171 30, 175 30 C179 30, 182 23, 186 24 C189 25, 189 30, 193 30 C197 30, 200 24, 204 26"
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
      className="relative z-[1] overflow-hidden border-t border-black/10 bg-white px-5 py-20 sm:px-9 md:py-28 lg:px-[72px]"
    >
      {/* Subtle monochrome botanical line-art framing left & right */}
      <PalmSketchBackdrop side="left" />
      <PalmSketchBackdrop side="right" />

      {/* Top & bottom soft white fades so backdrop melts seamlessly into canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent"
      />

      <div className="relative z-[1] mx-auto w-full max-w-[840px]">
        {/* Clean centered heading (zero preheading/eyebrow above h2) */}
        <h2
          id="founder-letter-heading"
          className="text-center font-display text-[32px] font-bold leading-[1.14] tracking-[-0.025em] text-black sm:text-[42px] lg:text-[48px]"
        >
          From our founder to you
        </h2>

        {/* Stacked Two-Sheet Tactile Postcard */}
        <div data-letter-reveal className="relative mx-auto mt-12 sm:mt-14">
          {/* Subtle second postcard sheet peeking underneath */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 translate-y-1.5 rotate-[0.85deg] rounded-[4px] border border-black/[0.07] bg-white shadow-[0_14px_34px_-14px_rgba(14,14,17,0.12)]"
          />

          {/* Front angled stationery postcard */}
          <article className="relative -rotate-[0.95deg] overflow-hidden rounded-[4px] border border-black/[0.08] bg-gradient-to-br from-[#FBFBFD] via-[#F6F7FA] to-[#F0F2F6] px-7 py-9 shadow-[0_24px_60px_-24px_rgba(14,14,17,0.22),0_4px_14px_-4px_rgba(14,14,17,0.06)] sm:px-12 sm:py-12">
            {/* Soft faded monochrome etched team photo blended into right paper edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] select-none sm:block"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 34%, rgba(0,0,0,0.9) 70%, rgba(0,0,0,0.95) 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 34%, rgba(0,0,0,0.9) 70%, rgba(0,0,0,0.95) 100%)",
              }}
            >
              <div className="relative h-full w-full">
                <Image
                  src="/images/team/stratwings-team-group.jpg"
                  alt=""
                  fill
                  loading="eager"
                  sizes="480px"
                  className="object-cover object-top grayscale contrast-[1.18] brightness-[1.22] opacity-[0.22] mix-blend-multiply"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-b from-[#F7F8FA]/80 via-transparent to-transparent" />
            </div>

            {/* Official StratWings Circular Postmark Stamp in Brand Blue */}
            <StratwingsPostmarkStamp />

            {/* Three minimalist postal zip boxes top-left */}
            <div aria-hidden="true" className="relative z-10 flex items-center gap-1.5">
              <span className="h-3.5 w-4 rounded-[2px] border border-[#2257EB]/45" />
              <span className="h-3.5 w-4 rounded-[2px] border border-[#2257EB]/45" />
              <span className="h-3.5 w-4 rounded-[2px] border border-[#2257EB]/45" />
            </div>

            {/* Letter Narrative Copy */}
            <div className="relative z-10 mt-12 max-w-[430px] space-y-5 text-[14.5px] leading-[1.68] text-[#2A2A32] sm:mt-7 sm:text-[15px]">
              <p>
                Stratwings started in Siliguri with a simple idea: building standout brands, films,
                and websites shouldn&apos;t feel complicated or fragile. Over time, we&apos;ve seen
                how much difference the right creative and digital foundation makes, not just for
                audiences discovering you, but for the teams running the business every day.
                That&apos;s what we focus on here. Clear thinking, solid systems, and craft that
                serves a real purpose.
              </p>
              <p>
                Every project is a partnership, and every decision is made with long-term growth in
                mind for our clients.
              </p>
            </div>

            {/* Handwritten Signature & Founder Attribution */}
            <div className="relative z-10 mt-8">
              <FounderSignature />
              <p className="mt-2 font-display text-[13px] font-bold leading-snug text-black">
                Aarav Sharma
              </p>
              <p className="text-[12px] text-[#66666E]">Co-Founder, Stratwings</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

