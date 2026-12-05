"use client";

import * as React from "react";
import Link from "next/link";
import type { JournalPostSummary } from "@/types/home";
import type { MonthlyUpdate } from "@/types/monthly";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { getGsap } from "@/lib/gsap";

interface JournalPreviewSectionProps {
  posts: JournalPostSummary[];
  monthly?: MonthlyUpdate;
}

/**
 * Custom illustrated editorial artwork for StratWings "Month In A Nutshell":
 * sunlit orange starburst rays, halftone dot texture, tilted lime poster card,
 * organic cracked walnut illustration, violet sparkle accents, and crisp typography.
 */
function NutshellEditorialArtwork({ editionLabel }: { editionLabel: string }) {
  return (
    <svg
      viewBox="0 0 800 450"
      fill="none"
      className="h-full w-full select-none"
      role="img"
      aria-label={`Our Month In A Nutshell — ${editionLabel} artwork`}
    >
      <defs>
        <pattern
          id="nutshell-halftone"
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="4" cy="4" r="2.2" fill="#F29427" fillOpacity="0.45" />
        </pattern>
        <linearGradient id="nutshell-bg" x1="0" y1="0" x2="800" y2="450" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBB84E" />
          <stop offset="100%" stopColor="#F69E33" />
        </linearGradient>
        <linearGradient id="walnut-shell" x1="165" y1="220" x2="255" y2="330" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C98D56" />
          <stop offset="55%" stopColor="#9B6032" />
          <stop offset="100%" stopColor="#6E3E1C" />
        </linearGradient>
        <filter id="poster-shadow" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#8B4808" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* Sunburst base + rays */}
      <rect width="800" height="450" fill="url(#nutshell-bg)" />
      <g fill="#FFD07B" fillOpacity="0.48">
        <polygon points="400,225 40,0 160,0" />
        <polygon points="400,225 270,0 385,0" />
        <polygon points="400,225 510,0 640,0" />
        <polygon points="400,225 740,0 800,70" />
        <polygon points="400,225 800,195 800,310" />
        <polygon points="400,225 720,450 580,450" />
        <polygon points="400,225 415,450 285,450" />
        <polygon points="400,225 140,450 20,450" />
        <polygon points="400,225 0,310 0,185" />
      </g>
      <rect width="800" height="450" fill="url(#nutshell-halftone)" />

      {/* Tilted chartreuse poster frame */}
      <g transform="rotate(2.2 400 225)" filter="url(#poster-shadow)">
        <rect x="64" y="54" width="672" height="342" rx="4" fill="#DEE978" />
        <text
          x="126"
          y="206"
          fill="#62572E"
          className="font-display text-[64px] font-extrabold tracking-[-0.03em]"
        >
          OUR MONTH
        </text>
        <text
          x="228"
          y="284"
          fill="#62572E"
          className="font-display text-[62px] font-extrabold tracking-[-0.03em]"
        >
          IN A NUTSHELL
        </text>
      </g>

      {/* Tilted pink edition ribbon sticker tucked cleanly beside OUR MONTH */}
      <g transform="rotate(-7 596 202)">
        <rect x="498" y="182" width="198" height="38" rx="2" fill="#EB82BD" />
        <text
          x="597"
          y="206.5"
          textAnchor="middle"
          fill="#FFFFFF"
          className="font-serif text-[14px] font-semibold italic"
        >
          {editionLabel}
        </text>
      </g>

      {/* Open walnut illustration perched cleanly to the left of IN A NUTSHELL */}
      <g transform="translate(114, 224) rotate(-8)">
        <ellipse cx="52" cy="78" rx="44" ry="12" fill="#3B2B14" fillOpacity="0.22" />
        <path
          d="M14 54 C14 28 38 14 66 20 C88 25 98 44 92 60 C82 76 34 80 14 54 Z"
          fill="url(#walnut-shell)"
        />
        <path
          d="M28 48 C34 32 54 24 74 30 M24 58 C42 46 68 42 84 48"
          stroke="#6A3C19"
          strokeWidth="2.4"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
        <path
          d="M12 58 C24 72 68 78 90 60 C84 82 54 90 30 82 C16 76 10 66 12 58 Z"
          fill="#854E24"
        />
        <ellipse cx="54" cy="56" rx="26" ry="11" fill="#D49B64" />
      </g>

      {/* Indigo starburst accents */}
      <path
        d="M84 96 L92 124 L118 106 L100 132 L128 140 L100 148 L118 174 L92 156 L84 184 L76 156 L50 174 L68 148 L40 140 L68 132 L50 106 L76 124 Z"
        fill="#6D5DF6"
      />
      <path
        d="M694 316 L699 334 L715 322 L704 338 L722 343 L704 348 L715 364 L699 352 L694 370 L689 352 L673 364 L684 348 L666 343 L684 338 L673 322 L689 334 Z"
        fill="#6D5DF6"
      />
    </svg>
  );
}

export function JournalPreviewSection({ posts, monthly }: JournalPreviewSectionProps) {
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-journal-card]", {
          y: 22,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-journal-grid]",
            start: "top 86%",
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const secondaryPosts = posts
    .filter((post) => post.slug !== monthly?.journalSlug)
    .slice(0, 2);

  return (
    <section ref={sectionRef} className="relative z-[1] bg-white py-16 md:py-24">
      <div className="container-editorial">
        <h2 className="font-display text-[36px] font-bold leading-[1.1] text-ink sm:text-[42px] lg:text-[46.56px]">
          Trending now
        </h2>

        {/* Featured Monthly Spotlight matching Schbang's asymmetrical split */}
        {monthly ? (
          <article className="mt-10 grid items-center gap-8 md:mt-14 lg:grid-cols-2 lg:gap-10 xl:gap-14">
            <Link
              href={`/journal/${monthly.journalSlug}`}
              data-cursor-text="View Trending Story"
              aria-label={`Read Month In A Nutshell ${monthly.displayMonth} Edition`}
              className="relative block aspect-video overflow-hidden rounded-2xl bg-[#F4A63B] lg:order-last lg:rounded-[20px]"
            >
              <NutshellEditorialArtwork editionLabel={`${monthly.displayMonth} Edition`} />
            </Link>

            <div className="flex flex-col items-start">
              <h3 className="font-display text-[32px] font-bold leading-[1.1] text-ink sm:text-[42px] xl:text-[52px]">
                <Link
                  href={`/journal/${monthly.journalSlug}`}
                  data-cursor-text="View Trending Story"
                >
                  Month In A Nutshell
                  <span className="block">{monthly.displayMonth} Edition</span>
                </Link>
              </h3>

              <div className="mt-8">
                <Button asChild variant="primary" size="lg">
                  <Link href={`/journal/${monthly.journalSlug}`}>
                    <span>Read the edition</span>
                    <ElongatedArrow />
                  </Link>
                </Button>
              </div>
            </div>
          </article>
        ) : null}

        {/* Bottom 2-column horizontal story strip with group focus dim on hover */}
        <div className="mt-12 border-t border-[#D4D8DD] md:mt-14">
          <ul
            data-journal-grid
            aria-label="More trending stories"
            className="group/list flex snap-x snap-mandatory gap-4 overflow-x-auto pt-2 [scrollbar-width:none] md:gap-14 md:pt-0 [&::-webkit-scrollbar]:hidden"
          >
            {secondaryPosts.map((post) => (
              <li
                key={post.slug}
                data-journal-card
                className="w-[85%] shrink-0 snap-start border-b border-[#D4D8DD] group-has-[li:hover]/list:opacity-30 hover:!opacity-100 min-[600px]:w-[calc((100%-1rem)/2)] md:w-[calc((100%-3.5rem)/2)]"
              >
                <Link
                  href={`/journal/${post.slug}`}
                  data-cursor-text="View Trending Story"
                  className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:gap-7 sm:py-10"
                >
                  <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl bg-subtle sm:w-40 xl:w-52">
                    <SkeletonImage
                      src={post.coverImage.src}
                      alt={post.coverImage.alt}
                      width={post.coverImage.width}
                      height={post.coverImage.height}
                      skeletonTone="light"
                      skeletonSize="sm"
                      sizes="(max-width: 640px) 85vw, 208px"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-lg font-bold leading-snug text-ink sm:text-xl">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium text-ink-muted">
                      {post.category} · {post.readingTime}
                    </p>
                  </div>

                  <ElongatedArrow className="ml-auto shrink-0 text-ink" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
