"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { PartnerSpotlightItem } from "@data/home";
import { Marquee } from "@/components/shared/Marquee";
import { cn } from "@/lib/utils";

interface PartnersSectionProps {
  partners: PartnerSpotlightItem[];
}

export function PartnersSection({ partners }: PartnersSectionProps) {
  const [activeIdx, setActiveIdx] = React.useState(0);

  const prevIdx = (activeIdx - 1 + partners.length) % partners.length;
  const nextIdx = (activeIdx + 1) % partners.length;

  const visibleIndices = [prevIdx, activeIdx, nextIdx];

  return (
    <section
      aria-label="Technology and media partners"
      className="bg-surface py-16 md:py-24"
    >
      <div className="container-editorial">
        <div className="text-center">
          <h2 className="type-display-3 text-ink">
            Platforms &amp; tools powering our client growth stacks
          </h2>
        </div>

        {/* Centered 3-card focus showcase echoing Schbang's Partner carousel */}
        <div className="mt-12 grid items-center gap-6 md:grid-cols-3">
          {visibleIndices.map((partnerIdx, position) => {
            const partner = partners[partnerIdx];
            const isCenter = position === 1;
            return (
              <button
                key={`${partner.id}-${position}`}
                type="button"
                onClick={() => setActiveIdx(partnerIdx)}
                className={cn(
                  "rounded-3xl border p-7 text-center cursor-pointer",
                  isCenter
                    ? "border-[#0E0E11]/12 bg-gradient-to-b from-white to-[#F5F2EC] shadow-[inset_0_1px_0_rgba(255,255,255,1),0_24px_54px_-26px_rgba(14,14,17,0.16)]"
                    : "hidden border-line/60 bg-canvas/55 opacity-55 hover:opacity-85 md:block"
                )}
              >
                <span className="inline-flex rounded-full bg-subtle px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-ink">
                  {partner.tier}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-ink">
                  {partner.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {partner.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Dots + controls */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setActiveIdx(prevIdx)}
            aria-label="Previous partner badge"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0E0E11]/15 bg-white/85 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_8px_-2px_rgba(14,14,17,0.08)] hover:border-[#0E0E11]/35 hover:bg-white cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2">
            {partners.map((partner, idx) => (
              <button
                key={partner.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`Highlight ${partner.name}`}
                className={cn(
                  "h-2 rounded-full transition-all duration-300 cursor-pointer",
                  idx === activeIdx ? "w-7 bg-ink" : "w-2 bg-ink/20 hover:bg-ink/40"
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setActiveIdx(nextIdx)}
            aria-label="Next partner badge"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0E0E11]/15 bg-white/85 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_8px_-2px_rgba(14,14,17,0.08)] hover:border-[#0E0E11]/35 hover:bg-white cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Continuous subtle partner marquee bar */}
      <div className="mt-12 border-t border-line pt-8">
        <Marquee ariaLabel="Partner badges marquee" durationSeconds={30} reverse>
          {partners.map((partner) => (
            <span
              key={`badge-${partner.id}`}
              className="inline-flex items-center gap-3 rounded-full border border-[#0E0E11]/10 bg-white/85 px-4 py-2 font-display text-xs font-semibold tracking-tight text-ink-secondary shadow-[inset_0_1px_0_rgba(255,255,255,1)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {partner.name}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

