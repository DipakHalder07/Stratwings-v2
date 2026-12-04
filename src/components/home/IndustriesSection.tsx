import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { IndustryItem } from "@/types/home";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

interface IndustriesSectionProps {
  industries: IndustryItem[];
}

export function IndustriesSection({ industries }: IndustriesSectionProps) {
  return (
    <section className="border-b border-line bg-canvas py-20 md:py-24">
      <div className="container-editorial">
        <SectionHeading
          title="Industries we serve"
          description="Select any industry to filter relevant Stratwings case studies, reels, and growth frameworks."
          className="mb-10"
        />

        <Reveal>
          <div className="flex flex-wrap gap-3.5">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/work?industry=${industry.slug}`}
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#0E0E11]/12 bg-white/90 px-5 py-3 font-display text-sm font-semibold tracking-[-0.01em] text-ink shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_14px_-4px_rgba(14,14,17,0.06)] backdrop-blur-sm hover:border-[#0E0E11]/35 hover:bg-white sm:px-6 sm:py-3.5 sm:text-base"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span>{industry.name}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-ink-muted group-hover:text-accent-ink"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

