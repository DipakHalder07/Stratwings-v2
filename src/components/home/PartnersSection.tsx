"use client";

import * as React from "react";
import type { PartnerSpotlightItem } from "@data/home";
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
      className="-mb-8 bg-white pt-14 pb-22 md:-mb-12 md:pt-20 md:pb-32"
    >
      <div className="container-editorial">
        {/* Clean unboxed 3-column partner spotlight matching Schbang minimalist rhythm */}
        <div className="grid items-start gap-8 md:grid-cols-3">
          {visibleIndices.map((partnerIdx, position) => {
            const partner = partners[partnerIdx];
            const isCenter = position === 1;
            return (
              <button
                key={`${partner.id}-${position}`}
                type="button"
                onClick={() => setActiveIdx(partnerIdx)}
                className={cn(
                  "px-4 py-2 text-center cursor-pointer",
                  isCenter
                    ? "text-ink"
                    : "hidden text-ink-muted/55 hover:text-ink-muted md:block"
                )}
              >
                <h3 className="font-display text-lg font-bold tracking-tight sm:text-xl">
                  {partner.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed">
                  {partner.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Minimal indicator dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {partners.map((partner, idx) => (
            <button
              key={partner.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={`Highlight ${partner.name}`}
              className={cn(
                "h-2 rounded-full cursor-pointer",
                idx === activeIdx ? "w-7 bg-ink" : "w-2 bg-ink/20 hover:bg-ink/40"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

