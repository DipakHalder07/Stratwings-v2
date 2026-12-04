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
          eyebrow="Vertical Expertise"
          title="Industries we serve"
          description="Select any industry to filter relevant Stratwings case studies, reels, and growth frameworks."
          className="mb-10"
        />

        <Reveal>
          <div className="flex flex-wrap gap-3">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/work?industry=${industry.slug}`}
                className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-on-dark sm:px-6 sm:py-3.5 sm:text-base"
              >
                <span>{industry.name}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-accent-ink transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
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

