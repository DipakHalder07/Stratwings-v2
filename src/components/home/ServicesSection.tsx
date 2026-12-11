"use client";

import * as React from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { getGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ServiceThumb {
  src: string;
  videoSrc?: string;
  alt: string;
  href: string;
  objectPositionClass?: string;
}

interface SolutionPillar {
  index: string;
  slug: string;
  headline: string;
  href: string;
  summary: string;
  thumbs: ServiceThumb[];
}

const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    index: "01",
    slug: "commercial-films",
    headline: "Brand films crafted to move audiences",
    href: "/services/content-marketing",
    summary:
      "Ad commercials, property launches, and founder stories directed and color-graded in-house for lasting recall.",
    thumbs: [
      {
        src: "/images/cases/nouri-still-2.jpg",
        videoSrc: "/videos/nouri/nouri-brand-film.mp4",
        alt: "Nouri Siliguri storefront launch commercial",
        href: "/work/nouri",
        objectPositionClass: "object-left",
      },
      {
        src: "/images/real/summit-enigma-poster.jpg",
        videoSrc: "https://www.stratwings.com/assets/video/hotel-resort/summit-enigma/summit-enigma-adfilm.mp4",
        alt: "Summit Hotels aerial launch commercial",
        href: "/work/videos",
      },
      {
        src: "/images/real/grand-casa-lobby.jpg",
        videoSrc: "https://www.stratwings.com/assets/video/hotel-resort/chalsa-resort-tvc.mp4",
        alt: "Grand Casa hospitality commercial film",
        href: "/work/grand-casa",
      },
      {
        src: "/images/real/grand-casa-rooftop.jpg",
        videoSrc: "https://www.stratwings.com/assets/video/hotel-resort/istana.mp4",
        alt: "Istana resort destination production film",
        href: "/work/videos",
      },
    ],
  },
  {
    index: "02",
    slug: "reels-short-form",
    headline: "Reels engineered for retention & reach",
    href: "/services/social-media-marketing",
    summary:
      "Fast-paced vertical storytelling, hospitality shoots, and hook-driven edits built to dominate feeds.",
    thumbs: [
      {
        src: "/images/cases/nouri-reel-poster.jpg",
        videoSrc: "/videos/nouri/nouri-man-to-boy-reel.mp4",
        alt: "Nouri Joy Of Eating launch reel",
        href: "/work/nouri",
        objectPositionClass: "object-[50%_24%]",
      },
      {
        src: "/images/real/grand-casa-reel1.jpg",
        videoSrc: "https://www.stratwings.com/assets/video/hotel-resort/grand-casa/reel1.mp4",
        alt: "Grand Casa signature vertical reel",
        href: "/work/grand-casa",
      },
      {
        src: "/images/real/trinity-reel1.jpg",
        videoSrc: "https://www.stratwings.com/assets/video/Reel-03.mp4",
        alt: "Raag after-dark cocktail vertical reel",
        href: "/work/raag",
      },
      {
        src: "/images/real/summit-reel1.jpg",
        videoSrc: "https://www.stratwings.com/assets/video/hotel-resort/summit-enigma/reel1.mp4",
        alt: "Summit Hills mountain escape reel",
        href: "/work/videos",
      },
    ],
  },
  {
    index: "03",
    slug: "cgi-and-distribution",
    headline: "CGI, identity & ads built to convert",
    href: "/services/paid-ads-ppc",
    summary:
      "Mixed-reality 3D reveals, crisp sound design, and Meta & YouTube distribution scaling real demand.",
    thumbs: [
      {
        src: "/images/cases/nouri-film-poster.jpg",
        alt: "Nouri Restaurant brand identity lockup",
        href: "/work/nouri",
      },
      {
        src: "/images/cases/raag-minimal.jpg",
        alt: "Raag craft cocktail art direction",
        href: "/work/raag",
      },
      {
        src: "/images/real/anuraaga-feature.jpg",
        alt: "Anuraaga bridal editorial shoot",
        href: "/work/anuraaga",
      },
      {
        src: "/images/real/grand-casa-post.jpg",
        alt: "The Grand Casa launch campaign visual",
        href: "/work/grand-casa",
      },
    ],
  },
];

function CornerSparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none h-6 w-6", className)}
    >
      <path
        d="M14 2C14.7 9.4 18.6 13.3 26 14C18.6 14.7 14.7 18.6 14 26C13.3 18.6 9.4 14.7 2 14C9.4 13.3 13.3 9.4 14 2Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ServiceMediaCard({ thumb }: { thumb: ServiceThumb }) {
  const cardRef = React.useRef<HTMLAnchorElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();

  React.useEffect(() => {
    if (!thumb.videoSrc || prefersReducedMotion) return;

    const el = cardRef.current;
    const vid = videoRef.current;
    if (!el || !vid) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          void vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [thumb.videoSrc, prefersReducedMotion]);

  return (
    <Link
      ref={cardRef}
      href={thumb.href}
      aria-label={thumb.alt}
      className="relative block aspect-square w-full overflow-hidden rounded-[8px] border border-white/10 bg-[#1D1D22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B87FF]"
    >
      <SkeletonImage
        src={thumb.src}
        alt={thumb.alt}
        fill
        loading="eager"
        skeletonTone="dark"
        skeletonSize="sm"
        sizes="(min-width: 640px) 170px, 45vw"
        className={cn(
          "object-cover",
          thumb.objectPositionClass ?? "object-center"
        )}
      />
      {thumb.videoSrc && !prefersReducedMotion ? (
        <video
          ref={videoRef}
          src={thumb.videoSrc}
          poster={thumb.src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 h-full w-full object-cover",
            thumb.objectPositionClass ?? "object-center"
          )}
        />
      ) : null}
    </Link>
  );
}

/**
 * Sticky section-on-section scroll stack for Services ([01] -> [02] -> [03]):
 * - Each service pillar acts as its own sticky dark section (`md:sticky md:top-0`).
 * - As you scroll down, the next service section slides smoothly upward and stacks
 *   directly over the previous one while the prior card scales/dims gently behind it
 *   and the incoming section brightens into full spotlight.
 */
export function ServicesSection() {
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");

        // 1. Rotate pinned edge sparkles gently across total stack scroll
        gsap.to("[data-service-sparkle-left]", {
          rotation: 180,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.4,
          },
        });
        gsap.to("[data-service-sparkle-right]", {
          rotation: -180,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.4,
          },
        });

        cards.forEach((card, idx) => {
          const inner = card.querySelector<HTMLElement>("[data-stack-inner]");
          const media = card.querySelector<HTMLElement>("[data-stack-thumbs]");

          // 2. Incoming card brightens cleanly from muted peek to full spotlight as it stacks up
          if (idx > 0 && inner) {
            gsap.fromTo(
              inner,
              { opacity: 0.34 },
              {
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top 74%",
                  end: "top 20%",
                  scrub: true,
                },
              }
            );
          }

          if (media) {
            gsap.fromTo(
              media,
              { y: 24, opacity: 0.2 },
              {
                y: 0,
                opacity: 1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 78%",
                  end: "top 28%",
                  scrub: true,
                },
              }
            );
          }
        });
      }, section);

      const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 250);

      return () => {
        window.clearTimeout(refreshId);
        ctx.revert();
      };
    });

    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
        cards.forEach((card, idx) => {
          const depthWrap = card.querySelector<HTMLElement>("[data-stack-depth]");
          const nextCard = cards[idx + 1];
          // 3. Separate depth wrapper scales & dims outgoing card behind the next sticky card
          if (nextCard && depthWrap) {
            gsap.to(depthWrap, {
              scale: 0.94,
              opacity: 0.18,
              ease: "none",
              scrollTrigger: {
                trigger: nextCard,
                start: "top 82%",
                end: "top top",
                scrub: true,
              },
            });
          }
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Our Services"
      className="relative z-[1] overflow-x-clip bg-[#141418] text-white"
    >
      {/* Sticky ambient edge sparkles staying pinned while sections stack beneath */}
      <div className="pointer-events-none hidden md:sticky md:top-0 md:z-40 md:block md:h-0">
        <div
          data-service-sparkle-left
          className="absolute top-32 left-6 text-white/80 will-change-transform lg:left-12 xl:left-20"
        >
          <CornerSparkle />
        </div>
        <div
          data-service-sparkle-right
          className="absolute top-32 right-6 text-white/80 will-change-transform lg:right-12 xl:right-20"
        >
          <CornerSparkle />
        </div>
      </div>

      {/* Sequential Sticky Stacking Service Sections */}
      {SOLUTION_PILLARS.map((pillar, idx) => {
        const isLast = idx === SOLUTION_PILLARS.length - 1;

        return (
          <article
            key={pillar.slug}
            data-stack-card
            style={{ zIndex: idx + 1 }}
            className={cn(
              "relative w-full bg-[#141418] md:sticky md:top-0",
              // Leave ~20dvh below earlier cards so the incoming next card headline peeks dimmed underneath cleanly
              isLast ? "md:min-h-[92dvh]" : "md:min-h-[78dvh]",
              idx > 0
                ? "border-t border-white/[0.06] shadow-[0_-24px_64px_rgba(0,0,0,0.65)]"
                : ""
            )}
          >
            <div data-stack-depth className="w-full will-change-transform">
              <div
                data-stack-inner
                className="container-editorial relative flex flex-col items-center px-5 py-16 text-center sm:py-20 md:pt-24 md:pb-14"
              >
              <div className="mx-auto flex max-w-[680px] items-start justify-center gap-2.5 sm:gap-3.5">
                <span className="mt-2 shrink-0 font-display text-[11px] font-medium tracking-[0.04em] text-[#5B87FF] tabular-nums sm:mt-3 sm:text-[13px]">
                  [ {pillar.index} ]
                </span>

                <h2 className="font-display text-[30px] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-[42px] lg:text-[48px]">
                  <span>{pillar.headline}</span>
                  <Link
                    href={pillar.href}
                    aria-label={`Explore ${pillar.headline}`}
                    className="ml-2.5 inline-flex h-7 items-center justify-center rounded-full bg-white px-2.5 text-[#0E0E11] align-middle hover:bg-[#DCE6FF] sm:ml-3 sm:h-8 sm:px-3.5"
                  >
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </h2>
              </div>

              <p className="mx-auto mt-3.5 max-w-[460px] text-[13.5px] leading-[1.6] text-white/70 sm:mt-4 sm:text-[14.5px]">
                {pillar.summary}
              </p>

              <div
                data-stack-thumbs
                className="mx-auto mt-7 grid w-full max-w-[690px] grid-cols-2 gap-3 sm:mt-9 sm:grid-cols-4 sm:gap-3.5"
              >
                {pillar.thumbs.map((thumb) => (
                  <ServiceMediaCard
                    key={`${pillar.slug}-${thumb.src}`}
                    thumb={thumb}
                  />
                ))}
              </div>
            </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
