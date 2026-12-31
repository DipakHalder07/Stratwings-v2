"use client";

import * as React from "react";
import {
  Clock,
  MessageSquare,
  Rocket,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { getGsap } from "@/lib/gsap";

interface CultureCard {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{
    className?: string;
    strokeWidth?: number;
    "aria-hidden"?: boolean;
  }>;
}

const CULTURE_CARDS: CultureCard[] = [
  {
    id: "work-that-ships",
    title: "Work that actually ships",
    description: "Real campaigns for real clients. Nothing dies in a folder called final_v7.",
    icon: Rocket,
  },
  {
    id: "ownership-day-one",
    title: "Ownership from day one",
    description: "Good idea in week one? Great. It's yours, go make it.",
    icon: ShieldCheck,
  },
  {
    id: "growth-along-challenges",
    title: "Hard things, good company",
    description: "Big projects, plus a team that helps you figure them out.",
    icon: TrendingUp,
  },
  {
    id: "clarity-and-respect",
    title: "Clear briefs, kind people",
    description: "Realistic timelines, respectful feedback, no chaos.",
    icon: MessageSquare,
  },
  {
    id: "flexibility-real-life",
    title: "You have a life. We noticed.",
    description: "Results over rigid hours.",
    icon: Clock,
  },
];

export function WorkingAtStratwingsSection() {
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-culture-card]", {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-culture-grid]",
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
      aria-labelledby="working-at-stratwings-heading"
      className="relative z-[1] border-t border-black/10 bg-white py-14 md:py-20"
    >
      <div className="container-editorial">
        <div
          data-culture-grid
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {/* Cell 1: Open top-left heading matching 3x2 asymmetric layout */}
          <div className="flex flex-col justify-start pt-1 sm:col-span-2 lg:col-span-1 lg:pr-8">
            <h2
              data-gsap-split
              id="working-at-stratwings-heading"
              className="type-display-2 text-ink"
            >
              So, what&apos;s it{" "}
              <span className="lg:block">actually like</span>{" "}
              <span className="lg:block">in here?</span>
            </h2>
          </div>

          {/* Cells 2–6: Five clean white bordered architectural cards */}
          {CULTURE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.id}
                data-culture-card
                className="flex flex-col rounded-[20px] border border-black/10 bg-white p-6 sm:p-7"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F2F3F5] text-black">
                  <Icon
                    className="h-5 w-5"
                    strokeWidth={1.75}
                    aria-hidden={true}
                  />
                </span>

                <h3 className="mt-8 font-display text-[18px] font-medium leading-[1.3] tracking-[-0.02em] text-ink">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-[#66666E]">
                  {card.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

