"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PrincipleItem {
  id: string;
  title: string;
  description: string;
  artworkVariant: 0 | 1 | 2 | 3 | 4 | 5 | 6;
}

const PRINCIPLES: PrincipleItem[] = [
  {
    id: "client-wins",
    title: "Client's Business Wins, We Win.",
    description:
      "Fundamentally, we will always be an outcomes-first creative and growth studio that measures success by rooms filled, tables booked, and revenue generated—never vanity impressions.",
    artworkVariant: 0,
  },
  {
    id: "word-bond",
    title: "Our Word Is Our Bond.",
    description:
      "We operate on tight launch windows across Siliguri and Bangalore—from Friday venue shoots to Tuesday vertical cuts. Holding ourselves to every timeline and metric without excuses is non-negotiable.",
    artworkVariant: 1,
  },
  {
    id: "creativity-sacred",
    title: "Creativity Is Sacred, Aesthetics Are Non-Negotiable.",
    description:
      "We craft distinctive films, visual identities, and digital flagships that elevate regional leaders onto national stages—ensuring every frame looks intentional and unmistakably yours.",
    artworkVariant: 2,
  },
  {
    id: "win-win",
    title: "Partnerships With a Win-Win Attitude.",
    description:
      "We treat every founder, hotelier, and marketing team as a long-term collaborator—investing our best strategic thinking so both sides grow together quarter after quarter.",
    artworkVariant: 3,
  },
  {
    id: "culturally-relevant",
    title: "Be Culturally Relevant, Always.",
    description:
      "Trends shift weekly across Instagram, Maps, and Search. We embed directly into local culture, language, and seasonal moments so our partner brands lead conversations first.",
    artworkVariant: 4,
  },
  {
    id: "tech-simplify",
    title: "Technology to Simplify.",
    description:
      "Whether automating WhatsApp booking flows, engineering sub-second Next.js websites, or tightening conversion tracking, technology exists to turn complex customer journeys effortless.",
    artworkVariant: 5,
  },
  {
    id: "think-plan-execute",
    title: "Think. Plan. And Execute Fearlessly.",
    description:
      "Ambition matters most when paired with disciplined execution. We combine sharp performance data with rapid production experimentation to test, ship, and scale without hesitation.",
    artworkVariant: 6,
  },
];

/** Bespoke geometric Bauhaus SVG compositions matched to the editorial Principles deck */
function PrincipleArtwork({ variant }: { variant: PrincipleItem["artworkVariant"] }) {
  switch (variant) {
    case 0:
      return (
        <svg viewBox="0 0 480 480" aria-hidden="true" className="h-full w-full">
          <rect width="480" height="480" fill="#000000" />
          {/* Left neon & yellow stepped bars */}
          <rect x="0" y="0" width="60" height="480" fill="#FDE325" />
          <rect x="60" y="0" width="60" height="96" fill="#FFFFFF" />
          <rect x="120" y="0" width="60" height="192" fill="#FFFFFF" />
          <rect x="180" y="0" width="60" height="192" fill="#43EF18" />
          <rect x="240" y="0" width="60" height="96" fill="#FFFFFF" />
          <rect x="300" y="0" width="60" height="192" fill="#43EF18" />
          <rect x="360" y="0" width="60" height="192" fill="#FFFFFF" />
          <rect x="120" y="96" width="60" height="96" fill="#43EF18" />
          <rect x="180" y="96" width="60" height="96" fill="#FFFFFF" />
          <rect x="240" y="96" width="60" height="192" fill="#43EF18" />
          <rect x="300" y="192" width="60" height="144" fill="#FFFFFF" />
          {/* Bottom warm yellow columns */}
          <rect x="120" y="192" width="60" height="288" fill="#FDE325" />
          <rect x="180" y="192" width="60" height="192" fill="#43EF18" />
          <rect x="240" y="336" width="60" height="144" fill="#FDE325" />
          <rect x="360" y="192" width="60" height="288" fill="#FDE325" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 480 480" aria-hidden="true" className="h-full w-full">
          <rect width="480" height="480" fill="#000000" />
          {/* Top row interlocking capsules */}
          <rect x="10" y="-40" width="96" height="240" rx="48" fill="#EFB9E2" />
          <rect x="100" y="-80" width="96" height="220" rx="48" fill="#FE6427" />
          <rect x="190" y="-40" width="96" height="240" rx="48" fill="#EFB9E2" />
          <rect x="280" y="-80" width="96" height="220" rx="48" fill="#FE6427" />
          <rect x="370" y="-40" width="96" height="240" rx="48" fill="#EFB9E2" />
          {/* Bottom row interlocking capsules */}
          <rect x="10" y="250" width="96" height="260" rx="48" fill="#FE6427" />
          <rect x="100" y="310" width="96" height="220" rx="48" fill="#EFB9E2" />
          <rect x="190" y="250" width="96" height="260" rx="48" fill="#FE6427" />
          <rect x="280" y="310" width="96" height="220" rx="48" fill="#EFB9E2" />
          <rect x="370" y="250" width="96" height="260" rx="48" fill="#FE6427" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 480 480" aria-hidden="true" className="h-full w-full">
          <rect width="480" height="480" fill="#000000" />
          {/* 4x4 Escalating Bubble Matrix */}
          <circle cx="60" cy="60" r="12" fill="#01D5F2" />
          <circle cx="180" cy="60" r="20" fill="#01D5F2" />
          <circle cx="300" cy="60" r="28" fill="#01D5F2" />
          <circle cx="420" cy="60" r="36" fill="#FE6427" />

          <circle cx="60" cy="180" r="20" fill="#01D5F2" />
          <circle cx="180" cy="180" r="28" fill="#FE6427" />
          <circle cx="300" cy="180" r="38" fill="#01D5F2" />
          <circle cx="420" cy="180" r="28" fill="#01D5F2" />

          <circle cx="60" cy="300" r="28" fill="#01D5F2" />
          <circle cx="180" cy="300" r="38" fill="#01D5F2" />
          <circle cx="300" cy="300" r="28" fill="#FE6427" />
          <circle cx="420" cy="300" r="20" fill="#01D5F2" />

          <circle cx="60" cy="420" r="36" fill="#FE6427" />
          <circle cx="180" cy="420" r="28" fill="#01D5F2" />
          <circle cx="300" cy="420" r="20" fill="#01D5F2" />
          <circle cx="420" cy="420" r="12" fill="#01D5F2" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 480 480" aria-hidden="true" className="h-full w-full">
          <rect width="480" height="480" fill="#000000" />
          {/* Top-Left Green/Black/White Checker Stripes */}
          <rect x="0" y="0" width="80" height="48" fill="#43EF18" />
          <rect x="80" y="0" width="80" height="48" fill="#000000" />
          <rect x="160" y="0" width="80" height="48" fill="#FFFFFF" />
          <rect x="0" y="48" width="80" height="48" fill="#000000" />
          <rect x="80" y="48" width="80" height="48" fill="#43EF18" />
          <rect x="160" y="48" width="80" height="48" fill="#000000" />
          <rect x="0" y="96" width="80" height="48" fill="#43EF18" />
          <rect x="80" y="96" width="80" height="48" fill="#000000" />
          <rect x="160" y="96" width="80" height="48" fill="#FFFFFF" />
          <rect x="0" y="144" width="80" height="48" fill="#000000" />
          <rect x="80" y="144" width="80" height="48" fill="#43EF18" />
          <rect x="160" y="144" width="80" height="48" fill="#000000" />
          <rect x="0" y="192" width="80" height="48" fill="#43EF18" />
          <rect x="80" y="192" width="80" height="48" fill="#000000" />
          <rect x="160" y="192" width="80" height="48" fill="#FFFFFF" />
          {/* Top-Right Pink Circle */}
          <circle cx="360" cy="120" r="88" fill="#EFB9E2" />
          {/* Bottom-Left Pink Circle */}
          <circle cx="120" cy="360" r="88" fill="#EFB9E2" />
          {/* Bottom-Right Checker Stripes */}
          <rect x="240" y="240" width="80" height="48" fill="#FFFFFF" />
          <rect x="320" y="240" width="80" height="48" fill="#000000" />
          <rect x="400" y="240" width="80" height="48" fill="#43EF18" />
          <rect x="240" y="288" width="80" height="48" fill="#000000" />
          <rect x="320" y="288" width="80" height="48" fill="#43EF18" />
          <rect x="400" y="288" width="80" height="48" fill="#000000" />
          <rect x="240" y="336" width="80" height="48" fill="#FFFFFF" />
          <rect x="320" y="336" width="80" height="48" fill="#000000" />
          <rect x="400" y="336" width="80" height="48" fill="#43EF18" />
          <rect x="240" y="384" width="80" height="48" fill="#000000" />
          <rect x="320" y="384" width="80" height="48" fill="#43EF18" />
          <rect x="400" y="384" width="80" height="48" fill="#000000" />
          <rect x="240" y="432" width="80" height="48" fill="#FFFFFF" />
          <rect x="320" y="432" width="80" height="48" fill="#000000" />
          <rect x="400" y="432" width="80" height="48" fill="#43EF18" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 480 480" aria-hidden="true" className="h-full w-full">
          <rect width="480" height="480" fill="#000000" />
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3].map((col) => {
              const isDiag = row + col >= 2 && row + col <= 4 && !(row === 0 && col === 3) && !(row === 3 && col === 0);
              return (
                <circle
                  key={`${row}-${col}`}
                  cx={60 + col * 120}
                  cy={60 + row * 120}
                  r={66}
                  fill={isDiag ? "#EFB9E2" : "#FFFFFF"}
                  fillOpacity={isDiag ? 0.92 : 1}
                />
              );
            })
          )}
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 480 480" aria-hidden="true" className="h-full w-full">
          <rect width="480" height="480" fill="#000000" />
          <rect x="0" y="0" width="16" height="480" fill="#FDE325" />
          <rect x="36" y="0" width="22" height="480" fill="#FDE325" />
          <rect x="86" y="0" width="28" height="480" fill="#FDE325" />
          <rect x="148" y="0" width="32" height="480" fill="#FDE325" />
          <rect x="218" y="0" width="34" height="480" fill="#FDE325" />
          <rect x="292" y="0" width="38" height="480" fill="#FDE325" />
          <rect x="372" y="0" width="44" height="480" fill="#FDE325" />
        </svg>
      );
    case 6:
    default:
      return (
        <svg viewBox="0 0 480 480" aria-hidden="true" className="h-full w-full">
          <rect width="480" height="480" fill="#000000" />
          <polygon points="-60,0 40,0 160,240 40,480 -60,480 60,240" fill="#01D5F2" />
          <polygon points="100,0 200,0 320,240 200,480 100,480 220,240" fill="#01D5F2" />
          <polygon points="260,0 360,0 480,240 360,480 260,480 380,240" fill="#01D5F2" />
          <polygon points="420,0 520,0 640,240 520,480 420,480 540,240" fill="#01D5F2" />
        </svg>
      );
  }
}

export function AboutPrinciplesSection() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;

    const updateHorizontalOffset = () => {
      rafId = 0;
      const container = containerRef.current;
      const track = trackRef.current;
      if (!container || !track) return;

      if (window.innerWidth < 768) {
        track.style.transform = "";
        return;
      }

      const rect = container.getBoundingClientRect();
      const scrollable = Math.max(1, container.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const maxTranslate = Math.max(0, track.scrollWidth - window.innerWidth + 24);
      track.style.transform = `translate3d(${-progress * maxTranslate}px, 0, 0)`;
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateHorizontalOffset);
    };

    updateHorizontalOffset();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative z-[1] bg-white",
        !prefersReducedMotion && "md:h-[600vw]"
      )}
    >
      <div
        className={cn(
          !prefersReducedMotion
            ? "md:sticky md:top-0 md:h-screen md:overflow-hidden"
            : "md:overflow-x-auto md:py-12 md:no-scrollbar"
        )}
      >
        <div
          ref={trackRef}
          className="flex flex-col items-center gap-0 px-[5%] py-12 max-md:!transform-none md:grid md:h-full md:w-max md:auto-cols-max md:grid-flow-col md:content-center md:items-stretch md:px-0 md:py-0 md:pr-[5%] will-change-transform"
        >
          {PRINCIPLES.map((principle) => (
            <article
              key={principle.id}
              className="relative my-4 w-full max-w-[480px] shrink-0 overflow-hidden border border-[#838383]/20 bg-white max-md:rounded-b-[2rem] md:mx-2 md:my-0 md:w-[40vw] md:max-w-none lg:ml-4 lg:mr-1 lg:w-[480px]"
            >
              <div className="relative aspect-square w-full bg-black">
                <PrincipleArtwork variant={principle.artworkVariant} />
              </div>

              <div className="flex px-8 pb-8 pt-4">
                <div className="flex flex-col text-center text-[#1d1d1f]">
                  <h3 className="text-2xl font-bold leading-[1.4]">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-base font-medium leading-normal">
                    {principle.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

