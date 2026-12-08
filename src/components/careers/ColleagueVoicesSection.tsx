"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { TeamMember } from "@data/team";
import { SkeletonImage } from "@/components/shared/SkeletonImage";

interface ColleagueVoicesSectionProps {
  members: TeamMember[];
}

const COLLEAGUE_QUOTES: Record<string, string> = {
  "arav-sharma":
    "If you want your ideas judged by impact rather than hierarchy, you feel at home here in week one. You own real client outcomes end to end.",
  "riya-sen":
    "One Friday you are lighting a twilight rooftop shoot in Siliguri, and by Tuesday the edit crosses hundreds of thousands of organic views.",
  "devansh-kulkarni":
    "Media buyers sit right beside editors and developers here. When a creative hook works in ads, the whole team scales it the same afternoon.",
  "ananya-bose":
    "Craft is never treated as an afterthought. Every palette, carafe closeup, and lookbook frame gets space to feel unmistakable.",
  "rohan-nair":
    "We ship fast production Next.js builds without legacy bloat. Good engineering decisions directly shape client bookings and revenue.",
  "priya-agarwal":
    "Trust comes from clarity. Keeping clients and creatives synced every single week turns pressure into calm, predictable launches.",
};

export function ColleagueVoicesSection({ members }: ColleagueVoicesSectionProps) {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const scrollByCard = (dir: -1 | 1) => {
    const next = Math.max(0, Math.min(members.length - 1, activeIndex + dir));
    setActiveIndex(next);
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width ?? 360;
    el.scrollTo({ left: next * (cardWidth + 24), behavior: "smooth" });
  };

  return (
    <section className="relative z-[1] border-t border-black/15 bg-white px-[5%] py-16 md:py-24">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <h2 className="max-w-xl text-[24px] font-bold leading-[1.3] text-black sm:text-[36px] lg:text-[42px]">
          Hear from some of your future colleagues!
        </h2>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={activeIndex === 0}
            aria-label="Previous colleague story"
            className="flex size-[50px] items-center justify-center rounded-full border border-black/25 bg-white text-black disabled:opacity-30 sm:size-[64px] cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={activeIndex >= members.length - 1}
            aria-label="Next colleague story"
            className="flex size-[50px] items-center justify-center rounded-full border border-black/25 bg-white text-black disabled:opacity-30 sm:size-[64px] cursor-pointer"
          >
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="mt-10 flex gap-6 overflow-x-auto pb-2 no-scrollbar"
      >
        {members.map((member) => (
          <article
            key={member.id}
            className="w-[82vw] shrink-0 border border-black/15 bg-white sm:w-[380px] lg:w-[400px]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e6e5e5]">
              <SkeletonImage
                src={member.photo.src}
                alt={member.name}
                fill
                loading="eager"
                skeletonTone="light"
                skeletonSize="md"
                sizes="(min-width: 1024px) 400px, 82vw"
                className="object-cover object-top grayscale"
              />
            </div>

            <div className="p-6">
              <p className="text-[15px] leading-[1.6] text-black">
                &ldquo;{COLLEAGUE_QUOTES[member.id] ?? member.bio}&rdquo;
              </p>
              <div className="mt-5 border-t border-black/10 pt-4">
                <p className="text-base font-bold text-black">{member.name}</p>
                <p className="mt-0.5 text-sm text-[#555555]">
                  {member.role} · {member.office}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

