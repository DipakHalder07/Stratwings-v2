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
    description:
      "You'll build and launch real campaigns, films, and websites for real clients. No endless iterations disappearing into folders; your work goes live and makes an impact.",
    icon: Rocket,
  },
  {
    id: "ownership-day-one",
    title: "Ownership from day one",
    description:
      "We trust you with responsibility early on. You won't just execute tasks; you'll contribute ideas, make decisions, and own outcomes.",
    icon: ShieldCheck,
  },
  {
    id: "growth-along-challenges",
    title: "Growth along challenges",
    description:
      "You'll work on ambitious, high-craft projects that push your skills forward, supported by our Siliguri team that values learning and improvement.",
    icon: TrendingUp,
  },
  {
    id: "clarity-and-respect",
    title: "We value clarity and respect",
    description:
      "Clear communication, realistic timelines, and mutual respect are non-negotiable here. We focus on doing good work without unnecessary chaos.",
    icon: MessageSquare,
  },
  {
    id: "flexibility-real-life",
    title: "Flexibility that fits real life",
    description:
      "We care about results, not rigid schedules. Work in a way that lets you stay productive while maintaining balance outside of work.",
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
      className="relative z-[1] border-t border-black/10 bg-white px-[5%] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        <div
          data-culture-grid
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {/* Cell 1: Open top-left heading matching 3x2 asymmetric layout */}
          <div className="flex flex-col justify-start pt-1 sm:col-span-2 lg:col-span-1 lg:pr-8">
            <h2
              id="working-at-stratwings-heading"
              className="font-display text-[32px] font-bold leading-[1.14] tracking-[-0.025em] text-black sm:text-[38px] lg:text-[42px]"
            >
              What working at{" "}
              <span className="lg:block">Stratwings looks</span>{" "}
              <span className="lg:block">like?</span>
            </h2>
          </div>

          {/* Cells 2–6: Five clean white bordered architectural cards */}
          {CULTURE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.id}
                data-culture-card
                className="flex min-h-[264px] flex-col justify-between rounded-[4px] border border-black/10 bg-white p-7 sm:p-8"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-[4px] bg-[#F2F3F5] text-black">
                  <Icon
                    className="h-5 w-5"
                    strokeWidth={1.75}
                    aria-hidden={true}
                  />
                </span>

                <div className="mt-12">
                  <h3 className="font-display text-[18px] font-bold leading-[1.3] tracking-[-0.015em] text-black">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#66666E]">
                    {card.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

