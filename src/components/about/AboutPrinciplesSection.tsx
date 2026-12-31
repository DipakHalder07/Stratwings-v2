"use client";

import * as React from "react";
import {
  BarChart3,
  Compass,
  Cpu,
  Handshake,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { getGsap } from "@/lib/gsap";

interface PrincipleCard {
  id: string;
  tag: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}

interface AboutPrinciplesSectionProps {
  title?: string;
  subtitle?: string;
}

const PRINCIPLES: PrincipleCard[] = [
  {
    id: "client-wins",
    tag: "01 · Outcomes",
    title: "Client Wins First",
    description:
      "Bookings, footfall and revenue first. Views are just the warm-up.",
    icon: TrendingUp,
  },
  {
    id: "word-bond",
    tag: "02 · Reliability",
    title: "Word Is Our Bond",
    description:
      "If we said Tuesday, it's Tuesday.",
    icon: ShieldCheck,
  },
  {
    id: "craft-matters",
    tag: "03 · Aesthetics",
    title: "Craft Matters",
    description:
      "If it looks like everyone else's, we start again.",
    icon: Sparkles,
  },
  {
    id: "win-win",
    tag: "04 · Partnership",
    title: "Win-Win Attitude",
    description:
      "You grow, we grow. We sit on your side of the table.",
    icon: Handshake,
  },
  {
    id: "stay-relevant",
    tag: "05 · Culture",
    title: "Stay Relevant",
    description:
      "Local trends, local language, local jokes. Your brand gets there first.",
    icon: Compass,
  },
  {
    id: "tech-simplifies",
    tag: "06 · Systems",
    title: "Tech That Simplifies",
    description:
      "Fast sites, clean tracking and WhatsApp flows. Buying from you should feel easy.",
    icon: Cpu,
  },
  {
    id: "ship-fast",
    tag: "07 · Execution",
    title: "Plan & Ship Fast",
    description:
      "Good ideas go stale. We test weekly and get them out the door.",
    icon: Rocket,
  },
  {
    id: "full-ownership",
    tag: "08 · Transparency",
    title: "Full Transparency",
    description:
      "Ad accounts, pixels, domains, dashboards: all yours from day one.",
    icon: BarChart3,
  },
];

export function AboutPrinciplesSection({
  title = "House rules",
  subtitle = "Eight things we stick to on every shoot, campaign and website.",
}: AboutPrinciplesSectionProps) {
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-principle-card]", {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.05,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-principles-grid]",
            start: "top 86%",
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
      aria-label="Our Principles"
      className="relative z-[1] bg-white py-16 md:py-24"
    >
      <div className="container-editorial">
        {/* Centered clean heading + simplified subtitle */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 data-gsap-split className="type-display-2 text-ink">
            {title}
          </h2>
          <p data-gsap-reveal className="mt-3.5 text-[15px] leading-[1.6] text-[#555555] sm:text-base">
            {subtitle}
          </p>
        </div>

        {/* Clean 4x2 soft-surface card grid */}
        <ul
          data-principles-grid
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4"
        >
          {PRINCIPLES.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.id}
                data-principle-card
                className="flex flex-col rounded-[20px] bg-[#FAFAFB] p-7"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2F3F5] text-black">
                  <Icon className="h-5 w-5" aria-hidden={true} />
                </span>

                <h3 className="mt-6 font-display text-[17px] font-medium leading-snug tracking-[-0.02em] text-ink">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs font-medium text-[#66666E]">
                  {item.tag}
                </p>

                <p className="mt-3 text-[13.5px] leading-[1.6] text-[#555555]">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
