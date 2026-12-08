"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { SkeletonImage } from "@/components/shared/SkeletonImage";
import { cn } from "@/lib/utils";

interface PrincipleItem {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const PRINCIPLES: PrincipleItem[] = [
  {
    id: "client-wins",
    title: "Client's Business Wins, We Win.",
    description:
      "Fundamentally, we will always be an outcomes-first creative and growth studio that measures success by rooms filled, tables booked, and revenue generated, never vanity impressions.",
    imageSrc: "/images/about/principle-1.png",
    imageAlt: "Stepped tactile architectural monoliths in yellow, acid green, ceramic white, and obsidian black",
  },
  {
    id: "word-bond",
    title: "Our Word Is Our Bond.",
    description:
      "We operate on tight launch windows across Siliguri and Bangalore, from Friday venue shoots to Tuesday vertical cuts. Holding ourselves to every timeline and metric without excuses is non-negotiable.",
    imageSrc: "/images/about/principle-2.png",
    imageAlt: "Interlocking flame orange and orchid pink 3D sculptural capsules on dark studio backdrop",
  },
  {
    id: "creativity-sacred",
    title: "Creativity Is Sacred, Aesthetics Are Non-Negotiable.",
    description:
      "We craft distinctive films, visual identities, and digital flagships that elevate regional leaders onto national stages, ensuring every frame looks intentional and unmistakably yours.",
    imageSrc: "/images/about/principle-3.png",
    imageAlt: "Floating glowing cyan and coral spheres in an escalating studio perspective grid",
  },
  {
    id: "win-win",
    title: "Partnerships With a Win-Win Attitude.",
    description:
      "We treat every founder, hotelier, and marketing team as a long-term collaborator, investing our best strategic thinking so both sides grow together quarter after quarter.",
    imageSrc: "/images/about/principle-4.png",
    imageAlt: "Bauhaus checkerboard quadrant composition paired with smooth satin rose spheres on obsidian",
  },
  {
    id: "culturally-relevant",
    title: "Be Culturally Relevant, Always.",
    description:
      "Trends shift weekly across Instagram, Maps, and Search. We embed directly into local culture, language, and seasonal moments so our partner brands lead conversations first.",
    imageSrc: "/images/about/principle-5.png",
    imageAlt: "Overlapping frosted alabaster and rose-quartz kinetic discs mounted on dark surface",
  },
  {
    id: "tech-simplify",
    title: "Technology to Simplify.",
    description:
      "Whether automating WhatsApp booking flows, engineering sub-second Next.js websites, or tightening conversion tracking, technology exists to turn complex customer journeys effortless.",
    imageSrc: "/images/about/principle-6.png",
    imageAlt: "Rhythmic accelerating solar-yellow vertical light fins against deep studio shadow",
  },
  {
    id: "think-plan-execute",
    title: "Think. Plan. And Execute Fearlessly.",
    description:
      "Ambition matters most when paired with disciplined execution. We combine sharp performance data with rapid production experimentation to test, ship, and scale without hesitation.",
    imageSrc: "/images/about/principle-7.png",
    imageAlt: "Sharp layered dark architectural chevrons illuminated by electric cyan planes",
  },
];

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
            ? "md:sticky md:top-0 md:h-screen md:pt-14 md:overflow-hidden"
            : "md:overflow-x-auto md:py-12 md:no-scrollbar"
        )}
      >
        <div
          ref={trackRef}
          className="flex flex-col items-center gap-0 px-[5%] py-12 max-md:!transform-none md:grid md:h-full md:w-max md:auto-cols-max md:grid-flow-col md:content-center md:items-stretch md:px-0 md:py-0 md:pr-[5%] will-change-transform"
        >
          {PRINCIPLES.map((principle, idx) => (
            <article
              key={principle.id}
              className="relative my-4 w-full max-w-[480px] shrink-0 overflow-hidden border border-[#838383]/20 bg-white max-md:rounded-b-[2rem] md:mx-2 md:my-0 md:w-[40vw] md:max-w-none lg:ml-4 lg:mr-1 lg:w-[480px]"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-black">
                <SkeletonImage
                  src={principle.imageSrc}
                  alt={principle.imageAlt}
                  fill
                  loading={idx < 3 ? "eager" : "lazy"}
                  skeletonTone="dark"
                  skeletonSize="md"
                  sizes="(min-width: 1024px) 480px, (min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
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
