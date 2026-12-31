"use client";

import * as React from "react";
import Image from "next/image";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { getGsap } from "@/lib/gsap";
import { CAL_POPUP_ATTRS } from "@/lib/cal";
import { cn } from "@/lib/utils";

interface MosaicPhoto {
  src: string;
  alt: string;
}

type MosaicTile =
  | { kind: "photo"; sequence: MosaicPhoto[]; flipDelayMs: number; flipIntervalMs: number }
  | { kind: "ghost"; direction?: "up" | "down"; subtle?: boolean };

interface MosaicColumn {
  id: string;
  offsetClass: string;
  parity: "even" | "odd";
  tiles: MosaicTile[];
}

const P: Record<string, MosaicPhoto> = {
  m01: { src: "/images/team/naman-agarwal.jpg", alt: "Naman Agarwal, CEO of Stratwings" },
  m02: { src: "/images/team/salas-barman.jpg", alt: "Salas Barman, Editor & Motion Designer at Stratwings" },
  m03: { src: "/images/team/team-member-maroon-zip.jpg", alt: "Alankrita Biswas, Graphic Designer at Stratwings" },
  m04: { src: "/images/team/team-member-black-shirt.jpg", alt: "Pragati Agarwal, Manager at Stratwings" },
  m05: { src: "/images/team/team-member-crew-tee.jpg", alt: "Ashu Banerjee, Video Editor at Stratwings" },
  m06: { src: "/images/team/team-member-overshirt.jpg", alt: "Paresh Sarkar, Video Editor at Stratwings" },
  m07: { src: "/images/team/team-member-crossed-arms.jpg", alt: "Prince Agarwal, Video Editor at Stratwings" },
  m08: { src: "/images/team/team-member-black-buttonup.jpg", alt: "Anit Basak, Video Editor at Stratwings" },
  m09: { src: "/images/team/team-member-glasses.jpg", alt: "Ritika Bindal, Brand Manager at Stratwings" },
  m10: { src: "/images/team/team-member-blazer.jpg", alt: "Saheli Karmakar, Brand Manager at Stratwings" },
  m11: { src: "/images/team/ayusman-goswami.jpg", alt: "Ayusman Goswami, CTO of Stratwings" },
  m12: { src: "/images/team/team-member-collared-shirt.jpg", alt: "Anindya De, Video Editor at Stratwings" },
  m13: { src: "/images/team/team-member-embroidered-kurti.jpg", alt: "Ankita Choubey, Brand Manager at Stratwings" },
  m14: { src: "/images/team/dipak-halder.jpg", alt: "Dipak Halder, Web Developer at Stratwings" },
  m15: { src: "/images/team/team-member-charcoal-blazer.jpg", alt: "Gunjan Maheshwari, Brand Manager at Stratwings" },
  m16: { src: "/images/team/team-member-striped-kurta.jpg", alt: "Shrinjoy Das, Video Editor at Stratwings" },
  m17: { src: "/images/team/team-member-performance-ai.jpg", alt: "Binay Kedia, Performance Marketer & AI Specialist at Stratwings" },
  m18: { src: "/images/team/team-member-dark-blazer.jpg", alt: "Abhijit Deb, Video Editor at Stratwings" },
  m19: { src: "/images/team/team-member-knit-polo.jpg", alt: "Rajan Das, Video Editor at Stratwings" },
  m20: { src: "/images/team/team-member-collared-shirt.jpg", alt: "Anindya De, Video Editor at Stratwings" },
  m21: { src: "/images/team/team-member-navy-polo.jpg", alt: "Namrata Choubey, Brand Manager at Stratwings" },
  m22: { src: "/images/team/team-member-lavender-kurti.jpg", alt: "Khushi Singhania, Brand Manager at Stratwings" },
};

const ALL_PORTRAITS: MosaicPhoto[] = Array.from(
  new Map(Object.values(P).map((photo) => [photo.src, photo])).values()
);

/**
 * 7-column staggered portrait arch top-to-bottom:
 * - Top edge: Col 1 & 7 open with full rounded top portraits; Col 2..6 open with staggered upward-fading ghost tiles.
 * - Mid arch: Cradles a single centered "The minds behind the work" heading + subtitle + "Schedule a call" CTA.
 * - Bottom wings: Col 1, Col 2, Col 6, and Col 7 extend smoothly below the CTA before feathering out.
 */
const DESKTOP_COLUMNS: MosaicColumn[] = [
  {
    id: "col-1",
    offsetClass: "mt-[24px]",
    parity: "odd",
    tiles: [
      { kind: "photo", sequence: [P.m21, P.m09, P.m19], flipDelayMs: 2600, flipIntervalMs: 6400 },
      { kind: "ghost", direction: "down" },
      { kind: "photo", sequence: [P.m01, P.m14, P.m10], flipDelayMs: 1400, flipIntervalMs: 5600 },
      { kind: "ghost", direction: "down" },
      { kind: "photo", sequence: [P.m15, P.m22, P.m12], flipDelayMs: 3900, flipIntervalMs: 6200 },
    ],
  },
  {
    id: "col-2",
    offsetClass: "-mt-[24px]",
    parity: "even",
    tiles: [
      { kind: "ghost", direction: "up" },
      { kind: "photo", sequence: [P.m02, P.m16, P.m05], flipDelayMs: 1900, flipIntervalMs: 5800 },
      { kind: "ghost", direction: "down" },
      { kind: "photo", sequence: [P.m17, P.m03, P.m11], flipDelayMs: 4200, flipIntervalMs: 6600 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "col-3",
    offsetClass: "mt-[48px]",
    parity: "odd",
    tiles: [
      { kind: "ghost", direction: "up" },
      { kind: "photo", sequence: [P.m18, P.m04, P.m20], flipDelayMs: 3100, flipIntervalMs: 6100 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "col-4",
    offsetClass: "-mt-[44px]",
    parity: "even",
    tiles: [
      { kind: "ghost", direction: "up" },
      { kind: "photo", sequence: [P.m19, P.m13, P.m06], flipDelayMs: 1100, flipIntervalMs: 5400 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "col-5",
    offsetClass: "mt-[48px]",
    parity: "odd",
    tiles: [
      { kind: "ghost", direction: "up" },
      { kind: "photo", sequence: [P.m11, P.m20, P.m14], flipDelayMs: 2200, flipIntervalMs: 5200 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "col-6",
    offsetClass: "-mt-[24px]",
    parity: "even",
    tiles: [
      { kind: "ghost", direction: "up" },
      { kind: "photo", sequence: [P.m14, P.m07, P.m15], flipDelayMs: 3500, flipIntervalMs: 5900 },
      { kind: "ghost", direction: "down" },
      { kind: "photo", sequence: [P.m16, P.m09, P.m01], flipDelayMs: 2450, flipIntervalMs: 5500 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "col-7",
    offsetClass: "mt-[24px]",
    parity: "odd",
    tiles: [
      { kind: "photo", sequence: [P.m12, P.m18, P.m04], flipDelayMs: 3700, flipIntervalMs: 6300 },
      { kind: "ghost", direction: "down" },
      { kind: "photo", sequence: [P.m06, P.m17, P.m03], flipDelayMs: 1300, flipIntervalMs: 5600 },
      { kind: "ghost", direction: "down" },
      { kind: "photo", sequence: [P.m10, P.m15, P.m02], flipDelayMs: 2950, flipIntervalMs: 6100 },
    ],
  },
];

const TABLET_COLUMNS: MosaicColumn[] = [
  {
    id: "tab-1",
    offsetClass: "mt-6",
    parity: "odd",
    tiles: [
      { kind: "photo", sequence: [P.m13, P.m09, P.m01], flipDelayMs: 1800, flipIntervalMs: 5800 },
      { kind: "ghost", direction: "down" },
      { kind: "photo", sequence: [P.m14, P.m22, P.m03], flipDelayMs: 3400, flipIntervalMs: 6200 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "tab-2",
    offsetClass: "-mt-6",
    parity: "even",
    tiles: [
      { kind: "ghost", direction: "up" },
      { kind: "photo", sequence: [P.m15, P.m02, P.m18], flipDelayMs: 2400, flipIntervalMs: 5600 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "tab-3",
    offsetClass: "mt-4",
    parity: "odd",
    tiles: [
      { kind: "ghost", direction: "up" },
      { kind: "photo", sequence: [P.m21, P.m06, P.m19], flipDelayMs: 1300, flipIntervalMs: 5200 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "tab-4",
    offsetClass: "-mt-6",
    parity: "even",
    tiles: [
      { kind: "ghost", direction: "up" },
      { kind: "photo", sequence: [P.m17, P.m08, P.m20], flipDelayMs: 2900, flipIntervalMs: 5900 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "tab-5",
    offsetClass: "mt-6",
    parity: "odd",
    tiles: [
      { kind: "photo", sequence: [P.m12, P.m05, P.m07], flipDelayMs: 2100, flipIntervalMs: 6000 },
      { kind: "ghost", direction: "down" },
      { kind: "photo", sequence: [P.m10, P.m04, P.m13], flipDelayMs: 3800, flipIntervalMs: 6400 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
];

interface TeamMindsSectionProps {
  headingTag?: "h1" | "h2";
  className?: string;
}

/**
 * Autonomous 3D flip portrait card (perspective + rotateY 180deg increments).
 * Back face and non-primary decorative duplicates use empty alt text and aria-hidden.
 */
function FlipPortraitTile({
  tileId,
  sequence,
  flipDelayMs,
  flipIntervalMs,
  sizes,
  decorative = false,
  claimNextPortrait,
}: {
  tileId: string;
  sequence: MosaicPhoto[];
  flipDelayMs: number;
  flipIntervalMs: number;
  sizes: string;
  decorative?: boolean;
  claimNextPortrait: (
    tileId: string,
    preferred: MosaicPhoto[],
    currentSrc: string
  ) => MosaicPhoto;
}) {
  const [flipStep, setFlipStep] = React.useState(0);
  const [frontPhoto, setFrontPhoto] = React.useState<MosaicPhoto>(sequence[0]);
  const [backPhoto, setBackPhoto] = React.useState<MosaicPhoto>(
    sequence[1] ?? sequence[0]
  );
  const currentSrcRef = React.useRef(sequence[0].src);

  React.useEffect(() => {
    if (sequence.length < 2) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let step = 0;
    let rafId: number | null = null;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const triggerFlip = () => {
      if (document.hidden) return;
      step += 1;
      const currentStep = step;
      const chosen = claimNextPortrait(tileId, sequence, currentSrcRef.current);
      currentSrcRef.current = chosen.src;

      if (currentStep % 2 === 1) {
        setBackPhoto(chosen);
      } else {
        setFrontPhoto(chosen);
      }

      rafId = requestAnimationFrame(() => {
        setFlipStep(currentStep);
      });
    };

    const startTimeout = setTimeout(() => {
      triggerFlip();
      intervalId = setInterval(triggerFlip, flipIntervalMs);
    }, flipDelayMs);

    return () => {
      clearTimeout(startTimeout);
      if (intervalId) clearInterval(intervalId);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [tileId, sequence, flipDelayMs, flipIntervalMs, claimNextPortrait]);

  return (
    <div
      data-minds-flip={flipStep}
      className="relative aspect-[3/3.55] w-full [perspective:1000px]"
    >
      <div
        style={{ transform: `rotateY(${flipStep * 180}deg)` }}
        className="relative h-full w-full [transform-style:preserve-3d] transition-transform duration-[750ms] ease-[cubic-bezier(0.45,0.05,0.2,1)] motion-reduce:transition-none"
      >
        {/* Front Face */}
        <div className="absolute inset-0 overflow-hidden rounded-[10px] bg-[#F4F4F6] [backface-visibility:hidden]">
          <SkeletonImage
            src={frontPhoto.src}
            alt={decorative ? "" : frontPhoto.alt}
            fill
            loading="lazy"
            fetchPriority="low"
            sizes={sizes}
            className="object-cover object-top"
            skeletonTone="light"
            skeletonSize="sm"
          />
        </div>

        {/* Back Face (decorative flip buffer) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden rounded-[10px] bg-[#F4F4F6] [backface-visibility:hidden] [transform:rotateY(180deg)]"
        >
          <Image
            src={backPhoto.src}
            alt=""
            fill
            loading="lazy"
            fetchPriority="low"
            sizes={sizes}
            className="object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}

function GhostTile({
  direction = "down",
  subtle,
}: {
  direction?: "up" | "down";
  subtle?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "aspect-[3/3.55] w-full rounded-[10px]",
        direction === "up"
          ? "bg-gradient-to-t from-[#F2F2F5] via-[#F7F7F9]/65 to-transparent dark:from-[#151B2B] dark:via-[#111624]/65 dark:to-transparent"
          : subtle
            ? "bg-gradient-to-b from-[#F4F4F6]/70 via-[#F8F8FA]/35 to-transparent dark:from-[#151B2B]/70 dark:via-[#111624]/35 dark:to-transparent"
            : "bg-gradient-to-b from-[#F2F2F5] via-[#F7F7F9]/75 to-[#FAFAFB]/25 dark:from-[#151B2B] dark:via-[#111624]/75 dark:to-[#0E131F]/25"
      )}
    />
  );
}

export function TeamMindsSection({
  headingTag = "h2",
  className,
}: TeamMindsSectionProps) {
  const sectionRef = React.useRef<HTMLElement>(null);
  const Heading = headingTag;
  const prefersReducedMotion = Boolean(useReducedMotion());

  // Tracks active portrait src per tileId (scoped by d:/t:) so no face appears twice at once
  const activePortraitsRef = React.useRef<Map<string, string> | null>(null);
  if (activePortraitsRef.current === null) {
    const initial = new Map<string, string>();
    DESKTOP_COLUMNS.forEach((col) => {
      col.tiles.forEach((tile, idx) => {
        if (tile.kind === "photo") {
          initial.set(`d:${col.id}-${idx}`, tile.sequence[0].src);
        }
      });
    });
    TABLET_COLUMNS.forEach((col) => {
      col.tiles.forEach((tile, idx) => {
        if (tile.kind === "photo") {
          initial.set(`t:${col.id}-${idx}`, tile.sequence[0].src);
        }
      });
    });
    activePortraitsRef.current = initial;
  }

  const claimNextPortrait = React.useCallback(
    (tileId: string, preferred: MosaicPhoto[], currentSrc: string): MosaicPhoto => {
      const registry = activePortraitsRef.current!;
      const scopePrefix = tileId.slice(0, 2);
      const inUse = new Set<string>();
      registry.forEach((src, key) => {
        if (key.startsWith(scopePrefix) && key !== tileId) {
          inUse.add(src);
        }
      });

      const curIdx = preferred.findIndex((p) => p.src === currentSrc);
      const orderedPreferred =
        curIdx >= 0
          ? [...preferred.slice(curIdx + 1), ...preferred.slice(0, curIdx)]
          : preferred;

      const candidate =
        orderedPreferred.find((p) => p.src !== currentSrc && !inUse.has(p.src)) ??
        ALL_PORTRAITS.find((p) => p.src !== currentSrc && !inUse.has(p.src)) ??
        orderedPreferred[0] ??
        preferred[0];

      registry.set(tileId, candidate.src);
      return candidate;
    },
    []
  );

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          "[data-minds-col='odd']",
          { y: -12 },
          {
            y: 12,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );

        gsap.fromTo(
          "[data-minds-col='even']",
          { y: 12 },
          {
            y: -12,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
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
      aria-labelledby="team-minds-heading"
      className={cn("relative overflow-hidden bg-white py-14 md:py-0", className)}
    >
      <div className="container-editorial relative lg:pb-12 xl:pb-16">
        {/* Single Semantic Heading, Copy & CTA (stacked on mobile, centered over arch on md/lg) */}
        <div className="relative z-20 max-w-[460px] md:pointer-events-none md:absolute md:inset-x-0 md:bottom-14 md:mx-auto md:flex md:max-w-[430px] md:flex-col md:items-center md:px-6 md:text-center lg:bottom-auto lg:top-[56%] lg:max-w-[460px] lg:-translate-y-1/2 lg:px-4 xl:top-[55%] xl:max-w-[540px]">
          <Heading id="team-minds-heading" className="type-display-2 text-ink">
            The minds behind{" "}
            <br />
            the work
          </Heading>
          <p className="mt-3 text-[14.5px] leading-[1.5] text-[#71717A] md:mt-3.5 md:text-[15px] md:leading-[1.55] lg:mt-4 lg:max-w-[460px] xl:text-[17px]">
            A crew of directors, cinematographers, editors and strategists bringing
            brand stories from first concept to final cut.
          </p>
          <div className="mt-5 md:pointer-events-auto md:mt-6 lg:mt-7">
            <Button
              type="button"
              variant="primary"
              size="md"
              {...CAL_POPUP_ATTRS}
              className="w-full md:w-auto"
            >
              Schedule a call
            </Button>
          </div>
        </div>

        {/* Desktop (>=1024px): Primary 7-Column Staggered Mosaic */}
        <div className="relative hidden overflow-hidden lg:block lg:pb-10 xl:pb-12">
          <div
            style={{ gridTemplateColumns: "repeat(7, minmax(0, 1fr))" }}
            className="grid gap-3 xl:gap-3.5"
          >
            {DESKTOP_COLUMNS.map((col) => (
              <div
                key={col.id}
                data-minds-col={col.parity}
                className={cn(
                  "flex flex-col gap-3 xl:gap-3.5 will-change-transform",
                  col.offsetClass
                )}
              >
                {col.tiles.map((tile, idx) =>
                  tile.kind === "photo" ? (
                    <FlipPortraitTile
                      key={`${col.id}-${idx}`}
                      tileId={`d:${col.id}-${idx}`}
                      sequence={tile.sequence}
                      flipDelayMs={tile.flipDelayMs}
                      flipIntervalMs={tile.flipIntervalMs}
                      sizes="(min-width: 1280px) 185px, (min-width: 1024px) 14vw, 1px"
                      claimNextPortrait={claimNextPortrait}
                    />
                  ) : (
                    <GhostTile
                      key={`${col.id}-${idx}`}
                      direction={tile.direction}
                      subtle={tile.subtle}
                    />
                  )
                )}
              </div>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-px z-10 h-32 bg-gradient-to-b from-white from-15% via-white/75 to-transparent dark:from-[#07090F] dark:from-15% dark:via-[#07090F]/80"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-px z-10 h-36 bg-gradient-to-t from-white from-25% via-white/85 via-55% to-transparent dark:from-[#07090F] dark:from-25% dark:via-[#07090F]/85 dark:via-55%"
          />
        </div>

        {/* Tablet (768px..1023px): Decorative duplicate responsive arch */}
        <div
          aria-hidden="true"
          className="relative hidden h-[700px] md:block lg:hidden"
        >
          <div className="grid grid-cols-5 gap-3">
            {TABLET_COLUMNS.map((col) => (
              <div key={col.id} className={cn("flex flex-col gap-3", col.offsetClass)}>
                {col.tiles.map((tile, idx) =>
                  tile.kind === "photo" ? (
                    <FlipPortraitTile
                      key={`${col.id}-${idx}`}
                      tileId={`t:${col.id}-${idx}`}
                      sequence={tile.sequence}
                      flipDelayMs={tile.flipDelayMs}
                      flipIntervalMs={tile.flipIntervalMs}
                      sizes="(min-width: 768px) 18vw, 1px"
                      decorative
                      claimNextPortrait={claimNextPortrait}
                    />
                  ) : (
                    <GhostTile
                      key={`${col.id}-${idx}`}
                      direction={tile.direction}
                      subtle={tile.subtle}
                    />
                  )
                )}
              </div>
            ))}
          </div>

          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-white via-white/70 to-transparent dark:from-[#07090F] dark:via-[#07090F]/75" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-white via-white/85 to-transparent dark:from-[#07090F] dark:via-[#07090F]/85" />
        </div>

        {/* Mobile (<768px): Decorative duplicate responsive 3-Col Staggered Portrait Wall */}
        <div aria-hidden="true" className="relative mt-6 h-[430px] overflow-hidden md:hidden">
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { dir: "down" as const, items: [P.m01, P.m04, P.m07, P.m10, P.m13] },
              { dir: "up" as const, items: [P.m02, P.m05, P.m08, P.m11, P.m14] },
              { dir: "down" as const, items: [P.m03, P.m06, P.m09, P.m12, P.m15] },
            ].map((col, colIdx) => (
              <div key={colIdx} className="overflow-hidden">
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: col.dir === "down" ? ["-50%", "0%"] : ["0%", "-50%"] }
                  }
                  transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                  className="flex flex-col will-change-transform"
                >
                  {[0, 1].map((dup) => (
                    <div
                      key={dup}
                      aria-hidden={dup === 1 || undefined}
                      className="flex flex-col gap-2.5 pb-2.5"
                    >
                      {col.items.map((photo, pIdx) => (
                        <div
                          key={`${colIdx}-${dup}-${pIdx}`}
                          className="relative aspect-[3/3.55] w-full overflow-hidden rounded-[10px] bg-[#F4F4F6]"
                        >
                          <SkeletonImage
                            src={photo.src}
                            alt=""
                            fill
                            loading="lazy"
                            fetchPriority="low"
                            sizes="(max-width: 767px) 31vw, 1px"
                            className="object-cover object-top"
                            skeletonTone="light"
                            skeletonSize="sm"
                          />
                        </div>
                      ))}
                    </div>
                  ))}
                </motion.div>
              </div>
            ))}
          </div>

          <div className="pointer-events-none absolute -top-px inset-x-0 z-10 h-20 bg-gradient-to-b from-white via-white/85 to-transparent dark:from-[#07090F] dark:via-[#07090F]/85" />
          <div className="pointer-events-none absolute -bottom-px inset-x-0 z-10 h-20 bg-gradient-to-t from-white via-white/90 to-transparent dark:from-[#07090F] dark:via-[#07090F]/90" />
        </div>
      </div>
    </section>
  );
}
