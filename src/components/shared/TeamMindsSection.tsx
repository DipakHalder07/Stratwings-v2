"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@data/site";
import { buttonVariants } from "@/components/ui/button";
import { getGsap } from "@/lib/gsap";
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
  m01: { src: "/images/team/minds-01.jpg", alt: "Stratwings brand strategist portrait" },
  m02: { src: "/images/team/minds-02.jpg", alt: "Stratwings creative lead portrait" },
  m03: { src: "/images/team/minds-03.jpg", alt: "Stratwings Reels editor portrait" },
  m04: { src: "/images/team/minds-04.jpg", alt: "Stratwings creative director portrait" },
  m05: { src: "/images/team/minds-05.jpg", alt: "Stratwings growth strategist portrait" },
  m06: { src: "/images/team/minds-06.jpg", alt: "Stratwings web engineer portrait" },
  m07: { src: "/images/team/minds-07.jpg", alt: "Stratwings performance lead portrait" },
  m08: { src: "/images/team/minds-08.jpg", alt: "Stratwings editorial designer portrait" },
  m09: { src: "/images/team/minds-09.jpg", alt: "Stratwings paid media strategist portrait" },
  m10: { src: "/images/team/minds-10.jpg", alt: "Stratwings social strategist portrait" },
  m11: { src: "/images/team/minds-11.jpg", alt: "Stratwings full-stack developer portrait" },
  m12: { src: "/images/team/minds-12.jpg", alt: "Stratwings account lead portrait" },
  t01: { src: "/images/team/aarav-sharma.jpg", alt: "Stratwings growth strategy lead portrait" },
  t02: { src: "/images/team/riya-sen.jpg", alt: "Stratwings Reels director portrait" },
  t03: { src: "/images/team/devansh-kulkarni.jpg", alt: "Stratwings performance head portrait" },
  t04: { src: "/images/team/ananya-bose.jpg", alt: "Stratwings brand design lead portrait" },
  t05: { src: "/images/team/rohan-nair.jpg", alt: "Stratwings engineering lead portrait" },
  t06: { src: "/images/team/priya-agarwal.jpg", alt: "Stratwings client success lead portrait" },
};

/**
 * Exact 9-column Flowtrix-matched staggered arch top-to-bottom:
 * - Top edge: Col 1 & 9 open with full rounded top portraits; Col 2..8 open with staggered upward-fading ghost tiles.
 * - Mid arch: Cradles centered "The minds behind the work" + subtitle + "Schedule a call" CTA.
 * - Bottom wings: Col 1, Col 2 (staggered lower), and Col 9 extend smoothly below the CTA before feathering to white.
 * - Every portrait tile autonomously runs staggered 3D Y-axis flips cycling cleanly through team faces.
 */
const DESKTOP_COLUMNS: MosaicColumn[] = [
  {
    id: "col-1",
    offsetClass: "mt-[34px]",
    parity: "odd",
    tiles: [
      { kind: "photo", sequence: [P.m12, P.t02, P.m08], flipDelayMs: 2600, flipIntervalMs: 6400 },
      { kind: "ghost", direction: "down" },
      { kind: "photo", sequence: [P.m01, P.t04, P.m10], flipDelayMs: 1400, flipIntervalMs: 5600 },
      { kind: "ghost", direction: "down" },
      { kind: "photo", sequence: [P.m08, P.t06, P.m12], flipDelayMs: 3900, flipIntervalMs: 6200 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "col-2",
    offsetClass: "-mt-[16px]",
    parity: "even",
    tiles: [
      { kind: "ghost", direction: "up" },
      { kind: "photo", sequence: [P.m02, P.t01, P.m05], flipDelayMs: 1900, flipIntervalMs: 5800 },
      { kind: "ghost", direction: "down" },
      { kind: "photo", sequence: [P.m03, P.t05, P.m11], flipDelayMs: 4200, flipIntervalMs: 6600 },
      { kind: "ghost", direction: "down" },
      { kind: "photo", sequence: [P.m09, P.m07, P.t03], flipDelayMs: 2800, flipIntervalMs: 6000 },
    ],
  },
  {
    id: "col-3",
    offsetClass: "mt-[62px]",
    parity: "odd",
    tiles: [
      { kind: "ghost", direction: "up" },
      { kind: "photo", sequence: [P.m04, P.t03, P.m02], flipDelayMs: 3100, flipIntervalMs: 6100 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "col-4",
    offsetClass: "-mt-[48px]",
    parity: "even",
    tiles: [
      { kind: "ghost", direction: "up" },
      { kind: "photo", sequence: [P.m05, P.t01, P.m09], flipDelayMs: 1100, flipIntervalMs: 5400 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "col-5",
    offsetClass: "mt-[18px]",
    parity: "odd",
    tiles: [
      { kind: "ghost", direction: "up" },
      { kind: "photo", sequence: [P.m06, P.m11, P.t05], flipDelayMs: 2200, flipIntervalMs: 5200 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "col-6",
    offsetClass: "-mt-[48px]",
    parity: "even",
    tiles: [
      { kind: "ghost", direction: "up" },
      { kind: "photo", sequence: [P.m07, P.m04, P.t03], flipDelayMs: 3500, flipIntervalMs: 5900 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "col-7",
    offsetClass: "mt-[62px]",
    parity: "odd",
    tiles: [
      { kind: "ghost", direction: "up" },
      { kind: "photo", sequence: [P.m08, P.t02, P.m01], flipDelayMs: 1650, flipIntervalMs: 5700 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "col-8",
    offsetClass: "-mt-[16px]",
    parity: "even",
    tiles: [
      { kind: "ghost", direction: "up" },
      { kind: "photo", sequence: [P.m09, P.m06, P.t01], flipDelayMs: 4600, flipIntervalMs: 6500 },
      { kind: "ghost", direction: "down" },
      { kind: "photo", sequence: [P.m10, P.t06, P.m01], flipDelayMs: 2450, flipIntervalMs: 5500 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "col-9",
    offsetClass: "mt-[34px]",
    parity: "odd",
    tiles: [
      { kind: "photo", sequence: [P.t03, P.m05, P.m04], flipDelayMs: 3700, flipIntervalMs: 6300 },
      { kind: "ghost", direction: "down" },
      { kind: "photo", sequence: [P.m11, P.m03, P.t05], flipDelayMs: 1300, flipIntervalMs: 5600 },
      { kind: "ghost", direction: "down" },
      { kind: "photo", sequence: [P.m02, P.m06, P.t01], flipDelayMs: 2950, flipIntervalMs: 6100 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
];

const TABLET_COLUMNS: MosaicColumn[] = [
  {
    id: "tab-1",
    offsetClass: "mt-6",
    parity: "odd",
    tiles: [
      { kind: "photo", sequence: [P.m12, P.t02, P.m01], flipDelayMs: 1800, flipIntervalMs: 5800 },
      { kind: "ghost", direction: "down" },
      { kind: "photo", sequence: [P.m03, P.m11, P.t05], flipDelayMs: 3400, flipIntervalMs: 6200 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "tab-2",
    offsetClass: "-mt-6",
    parity: "even",
    tiles: [
      { kind: "ghost", direction: "up" },
      { kind: "photo", sequence: [P.m04, P.m02, P.t03], flipDelayMs: 2400, flipIntervalMs: 5600 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "tab-3",
    offsetClass: "mt-4",
    parity: "odd",
    tiles: [
      { kind: "ghost", direction: "up" },
      { kind: "photo", sequence: [P.m06, P.m09, P.t01], flipDelayMs: 1300, flipIntervalMs: 5200 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "tab-4",
    offsetClass: "-mt-6",
    parity: "even",
    tiles: [
      { kind: "ghost", direction: "up" },
      { kind: "photo", sequence: [P.m08, P.t06, P.m10], flipDelayMs: 2900, flipIntervalMs: 5900 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
  {
    id: "tab-5",
    offsetClass: "mt-6",
    parity: "odd",
    tiles: [
      { kind: "photo", sequence: [P.t03, P.m05, P.m07], flipDelayMs: 2100, flipIntervalMs: 6000 },
      { kind: "ghost", direction: "down" },
      { kind: "photo", sequence: [P.m10, P.t04, P.m08], flipDelayMs: 3800, flipIntervalMs: 6400 },
      { kind: "ghost", direction: "down", subtle: true },
    ],
  },
];

const MOBILE_TILES: Array<{ sequence: MosaicPhoto[]; flipDelayMs: number; flipIntervalMs: number }> = [
  { sequence: [P.m02, P.m05, P.t01], flipDelayMs: 1600, flipIntervalMs: 5400 },
  { sequence: [P.m06, P.m11, P.t05], flipDelayMs: 2600, flipIntervalMs: 5800 },
  { sequence: [P.m08, P.m12, P.t02], flipDelayMs: 3600, flipIntervalMs: 6100 },
  { sequence: [P.m01, P.t04, P.m10], flipDelayMs: 2100, flipIntervalMs: 5600 },
  { sequence: [P.m04, P.m07, P.t03], flipDelayMs: 3100, flipIntervalMs: 5900 },
  { sequence: [P.m10, P.t06, P.m08], flipDelayMs: 4100, flipIntervalMs: 6200 },
];

interface TeamMindsSectionProps {
  headingTag?: "h1" | "h2";
  className?: string;
}

/**
 * Autonomous 3D flip portrait card (perspective + rotateY 180deg increments).
 * Swaps hidden face off-screen after each flip completes for zero flicker.
 * Respects prefers-reduced-motion and performs zero movement/scaling on hover.
 */
function FlipPortraitTile({
  sequence,
  flipDelayMs,
  flipIntervalMs,
  sizes,
}: {
  sequence: MosaicPhoto[];
  flipDelayMs: number;
  flipIntervalMs: number;
  sizes: string;
}) {
  const [flipStep, setFlipStep] = React.useState(0);
  const [frontIdx, setFrontIdx] = React.useState(0);
  const [backIdx, setBackIdx] = React.useState(sequence.length > 1 ? 1 : 0);

  React.useEffect(() => {
    if (sequence.length < 2) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let step = 0;
    let swapTimer: ReturnType<typeof setTimeout> | null = null;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const triggerFlip = () => {
      if (document.hidden) return;
      step += 1;
      const currentStep = step;
      setFlipStep(currentStep);

      // Update the now-hidden face right after the 750ms 3D rotation settles
      swapTimer = setTimeout(() => {
        const upcomingIdx = (currentStep + 1) % sequence.length;
        if (currentStep % 2 === 1) {
          // Back face is visible; pre-load next portrait onto hidden front face
          setFrontIdx(upcomingIdx);
        } else {
          // Front face is visible; pre-load next portrait onto hidden back face
          setBackIdx(upcomingIdx);
        }
      }, 820);
    };

    const startTimeout = setTimeout(() => {
      triggerFlip();
      intervalId = setInterval(triggerFlip, flipIntervalMs);
    }, flipDelayMs);

    return () => {
      clearTimeout(startTimeout);
      if (intervalId) clearInterval(intervalId);
      if (swapTimer) clearTimeout(swapTimer);
    };
  }, [sequence.length, flipDelayMs, flipIntervalMs]);

  const frontPhoto = sequence[frontIdx] ?? sequence[0];
  const backPhoto = sequence[backIdx] ?? sequence[0];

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
          <Image
            src={frontPhoto.src}
            alt={frontPhoto.alt}
            fill
            loading="eager"
            sizes={sizes}
            className="object-cover object-top"
          />
        </div>

        {/* Back Face */}
        <div className="absolute inset-0 overflow-hidden rounded-[10px] bg-[#F4F4F6] [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <Image
            src={backPhoto.src}
            alt={backPhoto.alt}
            fill
            loading="eager"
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
          ? "bg-gradient-to-t from-[#F2F2F5] via-[#F7F7F9]/65 to-transparent"
          : subtle
            ? "bg-gradient-to-b from-[#F4F4F6]/70 via-[#F8F8FA]/35 to-transparent"
            : "bg-gradient-to-b from-[#F2F2F5] via-[#F7F7F9]/75 to-[#FAFAFB]/25"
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

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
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
      aria-label="The minds behind the work"
      className={cn("relative overflow-hidden bg-white py-14 md:py-0", className)}
    >
      {/* Desktop (>=1024px): Exact 9-Column Staggered Mosaic with Bottom Wings */}
      <div className="relative mx-auto hidden max-w-[1640px] px-3 lg:block lg:h-[1010px] xl:h-[1105px] xl:px-4">
        <div className="grid grid-cols-9 gap-3 xl:gap-3.5">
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
                    sequence={tile.sequence}
                    flipDelayMs={tile.flipDelayMs}
                    flipIntervalMs={tile.flipIntervalMs}
                    sizes="(min-width: 1280px) 11vw, 12vw"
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

        {/* Soft top white feather dissolving top ghost tiles & edge portraits smoothly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-white via-white/70 to-transparent"
        />

        {/* Subtle bottom white feather over bottom edge while keeping Col 1/2/9 portraits crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-white via-white/75 to-transparent"
        />

        {/* Centered Headline, Subtitle & Primary Schedule CTA cradled between top arch & bottom wings */}
        <div className="absolute inset-x-0 top-[460px] z-20 mx-auto flex max-w-[580px] flex-col items-center px-6 text-center xl:top-[505px]">
          <Heading className="font-display text-[48px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0B0B0E] xl:text-[58px]">
            The minds behind
            <br />
            the work
          </Heading>
          <p className="mt-4 max-w-[490px] text-[16px] leading-[1.55] text-[#71717A] xl:text-[17px]">
            A team of strategists, creators, designers and developers working together
            from the first ideas to measurable growth.
          </p>
          <a
            href={SITE_CONFIG.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "primary", size: "md" }), "mt-7")}
          >
            <span>Schedule a call</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Tablet (768px..1023px): Symmetrical 5-Column Staggered Arch with 3D Flips */}
      <div className="relative mx-auto hidden h-[700px] max-w-5xl px-4 md:block lg:hidden">
        <div className="grid grid-cols-5 gap-3">
          {TABLET_COLUMNS.map((col) => (
            <div key={col.id} className={cn("flex flex-col gap-3", col.offsetClass)}>
              {col.tiles.map((tile, idx) =>
                tile.kind === "photo" ? (
                  <FlipPortraitTile
                    key={`${col.id}-${idx}`}
                    sequence={tile.sequence}
                    flipDelayMs={tile.flipDelayMs}
                    flipIntervalMs={tile.flipIntervalMs}
                    sizes="20vw"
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
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-white via-white/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-white via-white/85 to-transparent"
        />

        <div className="absolute inset-x-0 bottom-14 z-20 mx-auto flex max-w-[430px] flex-col items-center px-6 text-center">
          <Heading className="font-display text-[40px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0B0B0E]">
            The minds behind
            <br />
            the work
          </Heading>
          <p className="mt-3.5 text-[15px] leading-[1.55] text-[#71717A]">
            A team of strategists, creators, designers and developers working together
            from the first ideas to measurable growth.
          </p>
          <a
            href={SITE_CONFIG.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "primary", size: "md" }), "mt-6")}
          >
            <span>Schedule a call</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Mobile (<768px): Staggered 3-Column 3D Flip Portrait Arch + Centered Copy Below */}
      <div className="px-4 md:hidden">
        <div className="relative mx-auto max-w-[420px]">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="flex flex-col gap-2.5">
              <FlipPortraitTile {...MOBILE_TILES[0]} sizes="33vw" />
              <FlipPortraitTile {...MOBILE_TILES[3]} sizes="33vw" />
            </div>
            <div className="mt-5 flex flex-col gap-2.5">
              <FlipPortraitTile {...MOBILE_TILES[1]} sizes="33vw" />
              <FlipPortraitTile {...MOBILE_TILES[4]} sizes="33vw" />
            </div>
            <div className="flex flex-col gap-2.5">
              <FlipPortraitTile {...MOBILE_TILES[2]} sizes="33vw" />
              <FlipPortraitTile {...MOBILE_TILES[5]} sizes="33vw" />
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto mt-8 flex max-w-[340px] flex-col items-center text-center">
          <Heading className="font-display text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-[#0B0B0E]">
            The minds behind
            <br />
            the work
          </Heading>
          <p className="mt-3 text-[14.5px] leading-[1.55] text-[#71717A]">
            A team of strategists, creators, designers and developers working together
            from the first ideas to measurable growth.
          </p>
          <a
            href={SITE_CONFIG.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "primary", size: "md" }), "mt-6")}
          >
            <span>Schedule a call</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
