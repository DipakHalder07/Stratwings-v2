"use client";

import * as React from "react";
import Image from "next/image";
import { getGsap } from "@/lib/gsap";

function SiliguriLandscapeBackdrop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 640"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      className="pointer-events-none absolute inset-0 hidden h-full w-full select-none text-black/[0.17] lg:block"
    >
      {/* 1. Hand-Etched Kanchenjunga Himalayan Range (Left & Right Horizons) */}
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Left craggy Himalayan ridgeline */}
        <path
          d="M-10 326 L24 294 L46 304 L82 260 L108 274 L148 228 L176 244 L224 186 L254 214 L298 168 L334 204 L368 192 L416 238"
          strokeWidth="1.2"
        />
        {/* Secondary foreground foothills left */}
        <path
          d="M-10 352 Q72 320 156 336 T322 318 Q364 316 408 334"
          strokeWidth="0.95"
          opacity="0.8"
        />
        {/* Fine architectural ridge contours & ink hatching on left peaks */}
        <path
          d="M224 186 C218 208, 210 226, 200 246 M224 186 C234 206, 246 222, 260 238 M234 202 L248 216 M238 214 L256 228 M298 168 C292 192, 282 214, 270 236 M298 168 C310 190, 322 208, 338 228 M306 184 L324 200 M312 198 L332 214 M148 228 C142 248, 134 266, 126 284 M148 228 C158 246, 168 260, 180 274 M82 260 C78 278, 72 294, 66 310 M82 260 C92 276, 100 290, 110 304"
          strokeWidth="0.7"
          opacity="0.78"
        />

        {/* Right Kanchenjunga twin-summit massif */}
        <path
          d="M1024 242 L1068 202 L1104 218 L1154 166 L1186 188 L1228 148 L1264 176 L1306 142 L1346 186 L1382 174 L1450 238"
          strokeWidth="1.2"
        />
        {/* Crisp alpine snow-ridge ink hatching on right peaks */}
        <path
          d="M1228 148 C1220 174, 1210 198, 1196 224 M1228 148 C1240 172, 1254 192, 1270 214 M1238 166 L1256 184 M1244 180 L1264 198 M1306 142 C1298 168, 1288 194, 1276 220 M1306 142 C1318 168, 1334 190, 1352 214 M1316 162 L1336 180 M1322 178 L1346 198 M1154 166 C1148 188, 1140 208, 1130 228 M1154 166 C1164 186, 1176 204, 1190 220 M1382 174 C1376 196, 1368 214, 1360 232 M1382 174 C1394 194, 1408 212, 1424 228"
          strokeWidth="0.7"
          opacity="0.78"
        />
        {/* Drifting Himalayan mist layers */}
        <path
          d="M30 278 Q106 270 184 280 M218 248 Q296 240 374 252 M1076 240 Q1160 230 1244 242 M1276 222 Q1354 214 1428 226"
          strokeWidth="0.7"
          opacity="0.55"
        />
      </g>

      {/* 2. LEFT FLANK: Siliguri / Darjeeling Terraced Tea Gardens + Heritage Toy Train + Organic Pines */}
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Sweeping terraced tea-estate slopes */}
        <path d="M-10 388 C86 354, 198 352, 336 392" strokeWidth="1.15" />
        <path d="M-10 416 C92 384, 208 382, 348 422" strokeWidth="0.9" opacity="0.82" />
        <path d="M-10 446 C98 416, 218 414, 356 454" strokeWidth="0.85" opacity="0.75" />
        <path d="M-10 478 C104 450, 224 448, 362 486" strokeWidth="0.8" opacity="0.68" />
        <path d="M-10 512 C110 486, 232 484, 368 520" strokeWidth="0.75" opacity="0.6" />
        <path d="M-10 548 C116 524, 238 524, 372 556" strokeWidth="0.7" opacity="0.5" />

        {/* Organic tea-bush cluster texture along terraces */}
        <path
          d="M28 402 C36 394, 46 394, 54 400 C62 392, 74 392, 82 398 M108 386 C116 379, 128 379, 136 385 C144 378, 156 378, 164 384 M192 390 C200 384, 212 384, 220 391 M48 434 C56 426, 68 426, 76 432 C84 425, 96 425, 104 431 M140 422 C148 415, 160 415, 168 422 M72 468 C82 460, 94 460, 104 467 C114 460, 126 460, 134 466 M172 458 C182 451, 194 451, 204 458"
          strokeWidth="0.78"
          opacity="0.65"
        />

        {/* Heritage Darjeeling Himalayan Toy Train winding gracefully along upper ridge */}
        <g transform="translate(152, 352) rotate(5)" opacity="0.9">
          {/* Drifting curved steam curls */}
          <path
            d="M12 -16 C12 -24, 22 -24, 24 -29 C26 -34, 38 -36, 44 -32 C50 -28, 62 -32, 68 -36"
            strokeWidth="0.9"
            opacity="0.75"
          />
          <path
            d="M16 -20 C22 -27, 34 -26, 42 -29"
            strokeWidth="0.75"
            opacity="0.55"
          />
          {/* Steam locomotive */}
          <path d="M4 0 H28 V-11 H20 V-15 H13 V-11 H4 Z" strokeWidth="1.05" />
          <path d="M8 -11 V-16 H11 V-11" strokeWidth="1" />
          <circle cx="9" cy="1" r="2.2" strokeWidth="0.9" />
          <circle cx="17" cy="1" r="2.2" strokeWidth="0.9" />
          <circle cx="24" cy="1" r="2.2" strokeWidth="0.9" />
          {/* Two narrow-gauge coaches */}
          <rect x="32" y="-10" width="24" height="10" rx="1.2" strokeWidth="0.95" />
          <rect x="60" y="-10" width="24" height="10" rx="1.2" strokeWidth="0.95" />
          <path d="M28 -4 H32 M56 -4 H60" strokeWidth="0.9" />
          <path d="M36 -7 H40 M43 -7 H47 M50 -7 H53 M64 -7 H68 M71 -7 H75 M78 -7 H81" strokeWidth="0.85" />
          <path d="M0 3.5 H90" strokeWidth="0.8" opacity="0.75" />
        </g>

        {/* Organic Hand-Sketched Himalayan Deodar Pine 1 (far left) */}
        <path d="M62 586 C62 500, 61 402, 63 310" strokeWidth="1.25" />
        <path
          d="M63 316 C56 326, 48 332, 40 334 M63 316 C70 326, 78 332, 86 334 M63 334 C52 346, 40 354, 28 358 M63 334 C74 346, 86 354, 98 358 M62 356 C48 370, 34 380, 18 386 M62 356 C76 370, 90 380, 106 386 M62 382 C46 398, 30 410, 12 418 M62 382 C78 398, 94 410, 112 418 M62 412 C44 428, 28 442, 10 450 M62 412 C80 428, 96 442, 114 450 M62 446 C46 462, 32 474, 16 482 M62 446 C78 462, 92 474, 108 482 M62 482 C48 496, 36 506, 24 514 M62 482 C76 496, 88 506, 100 514"
          strokeWidth="0.95"
        />
        {/* Delicate pine needle tufts */}
        <path
          d="M44 352 L38 362 M82 352 L88 362 M34 380 L26 392 M90 380 L98 392 M28 412 L20 424 M96 412 L104 424 M26 444 L18 456 M98 444 L106 456"
          strokeWidth="0.7"
          opacity="0.7"
        />

        {/* Organic Himalayan Deodar Pine 2 (mid-left foreground) */}
        <path d="M138 574 C138 502, 137 424, 139 360" strokeWidth="1.1" opacity="0.9" />
        <path
          d="M139 366 C133 375, 126 380, 120 382 M139 366 C145 375, 152 380, 158 382 M139 384 C130 394, 120 402, 110 406 M139 384 C148 394, 158 402, 168 406 M138 404 C127 416, 116 426, 104 432 M138 404 C149 416, 160 426, 172 432 M138 428 C125 442, 114 452, 102 458 M138 428 C151 442, 162 452, 174 458 M138 456 C126 470, 116 480, 106 486 M138 456 C150 470, 160 480, 170 486"
          strokeWidth="0.88"
          opacity="0.9"
        />

        {/* Delicate North Bengal Tea-Leaf Sprig (upper left sky) */}
        <path d="M22 178 C54 168, 88 172, 118 188" strokeWidth="0.9" opacity="0.68" />
        <path
          d="M48 173 C42 156, 56 144, 70 158 C62 167, 54 171, 48 173 Z M78 174 C80 156, 98 150, 106 166 C96 173, 86 174, 78 174 Z M88 179 C102 186, 110 198, 94 204 C88 197, 86 186, 88 179 Z"
          strokeWidth="0.85"
          opacity="0.68"
        />
      </g>

      {/* 3. RIGHT FLANK: Iconic Sevoke Coronation Bridge (Baghpool) spanning Teesta River + Deodar Pines */}
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Teesta gorge rocky hillside flanks */}
        <path d="M1112 426 C1146 422, 1164 448, 1178 524" strokeWidth="1.1" />
        <path d="M1446 418 C1408 420, 1388 450, 1374 524" strokeWidth="1.1" />

        {/* Sevoke Coronation Bridge: Deck & parapet */}
        <path d="M1118 408 L1432 408" strokeWidth="1.45" />
        <path d="M1118 401 L1432 401" strokeWidth="0.8" />
        {/* Historic twin stone portal towers (Baghpool entrance pillars) */}
        <path
          d="M1156 408 V385 H1170 V408 M1153 385 H1173 M1382 408 V385 H1396 V408 M1379 385 H1399"
          strokeWidth="1.1"
        />

        {/* Signature sweeping single parabolic concrete arch */}
        <path d="M1170 520 Q1276 346 1382 520" strokeWidth="1.65" />
        <path d="M1180 522 Q1276 362 1372 522" strokeWidth="1.0" />

        {/* Fine vertical spandrel columns under the roadway */}
        <path
          d="M1192 408 V488 M1210 408 V462 M1228 408 V444 M1246 408 V431 M1264 408 V425 M1288 408 V425 M1306 408 V431 M1324 408 V444 M1342 408 V462 M1360 408 V488"
          strokeWidth="0.9"
        />

        {/* Teesta River flowing gently beneath the arch */}
        <path
          d="M1146 538 Q1210 530 1276 538 T1406 538 M1168 554 Q1232 547 1296 554 T1418 554 M1196 570 Q1258 564 1320 570 M1226 586 Q1276 581 1326 586"
          strokeWidth="0.9"
          opacity="0.78"
        />

        {/* Organic Deodar Pine framing right hillside */}
        <path d="M1408 570 C1408 492, 1407 408, 1409 324" strokeWidth="1.2" />
        <path
          d="M1409 330 C1402 340, 1394 345, 1386 348 M1409 330 C1416 340, 1424 345, 1432 348 M1409 348 C1398 360, 1386 368, 1374 372 M1409 348 C1420 360, 1432 368, 1444 372 M1408 370 C1395 384, 1382 394, 1368 400 M1408 370 C1421 384, 1434 394, 1448 400 M1408 396 C1394 412, 1380 424, 1366 430 M1408 396 C1422 412, 1436 424, 1450 430 M1408 426 C1396 442, 1384 452, 1372 458 M1408 426 C1420 442, 1432 452, 1444 458"
          strokeWidth="0.92"
        />

        {/* Delicate soaring Himalayan birds across both skies */}
        <g strokeWidth="1.1" opacity="0.75">
          <path d="M188 128 Q195 121 202 128 Q209 121 216 128" />
          <path d="M228 148 Q233 143 238 148 Q243 143 248 148" />
          <path d="M1194 114 Q1201 107 1208 114 Q1215 107 1222 114" />
          <path d="M1234 134 Q1239 129 1244 134 Q1249 129 1254 134" />
          <path d="M1158 138 Q1163 133 1168 138 Q1173 133 1178 138" />
        </g>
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
      viewBox="0 0 220 46"
      fill="none"
      className="h-9 w-auto text-black sm:h-10"
    >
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
      {/* Subtle Siliguri & North Bengal line-art landscape (Kanchenjunga, Tea Hills, Toy Train, Sevoke Coronation Bridge) */}
      <SiliguriLandscapeBackdrop />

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
                Naman Agarwal
              </p>
              <p className="text-[12px] text-[#66666E]">Co-Founder, Stratwings</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

