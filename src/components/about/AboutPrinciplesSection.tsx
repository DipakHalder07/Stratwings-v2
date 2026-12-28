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
      "We measure success by bookings, footfall, and revenue, never vanity views.",
    icon: TrendingUp,
  },
  {
    id: "word-bond",
    tag: "02 · Reliability",
    title: "Word Is Our Bond",
    description:
      "Tight deadlines and clear promises kept from shoot day to live launch.",
    icon: ShieldCheck,
  },
  {
    id: "craft-matters",
    tag: "03 · Aesthetics",
    title: "Craft Matters",
    description:
      "Every film, feed, and website is designed to look sharp and unmistakably yours.",
    icon: Sparkles,
  },
  {
    id: "win-win",
    tag: "04 · Partnership",
    title: "Win-Win Attitude",
    description:
      "We work alongside founders as one team focused on long-term growth.",
    icon: Handshake,
  },
  {
    id: "stay-relevant",
    tag: "05 · Culture",
    title: "Stay Relevant",
    description:
      "Rooted in local trends, moments, and language so your brand leads conversations.",
    icon: Compass,
  },
  {
    id: "tech-simplifies",
    tag: "06 · Systems",
    title: "Tech That Simplifies",
    description:
      "Fast websites, clean tracking, and WhatsApp flows that make buying effortless.",
    icon: Cpu,
  },
  {
    id: "ship-fast",
    tag: "07 · Execution",
    title: "Plan & Ship Fast",
    description:
      "Sharp strategy paired with weekly testing so strong ideas go live quickly.",
    icon: Rocket,
  },
  {
    id: "full-ownership",
    tag: "08 · Transparency",
    title: "Full Transparency",
    description:
      "You own every ad account, pixel, domain, and dashboard from day one.",
    icon: BarChart3,
  },
];

export function AboutPrinciplesSection({
  title = "Principles That Matter",
  subtitle = "Eight clear standards our Siliguri studio works by on every shoot, campaign, and website build.",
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
      className="relative z-[1] bg-white px-5 py-16 sm:px-9 md:py-24 lg:px-[72px]"
    >
      <div className="w-full">
        {/* Centered clean heading + simplified subtitle */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 data-gsap-split className="font-display text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-black sm:text-[40px] lg:text-[46px]">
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

                <h3 className="mt-6 font-display text-[17px] font-bold leading-snug text-black">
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
