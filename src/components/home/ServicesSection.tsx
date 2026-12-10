"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceDetail } from "@/types/service";
import { getGsap } from "@/lib/gsap";

interface ServicesSectionProps {
  services: ServiceDetail[];
}

/**
 * Clean editorial horizontal row-type Services showcase on the homepage:
 * full-width scannable hairline rows with tabular index, bold service title,
 * concise summary + capability tags, and static brand-blue focus/hover contrast.
 */
export function ServicesSection({ services }: ServicesSectionProps) {
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-service-row]", {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.05,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-service-list]",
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
      aria-label="Our Services"
      className="relative z-[1] border-t border-black/10 bg-white py-16 md:py-24"
    >
      <div className="container-editorial">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-display text-[36px] font-bold leading-[1.1] text-ink sm:text-[42px] lg:text-[46.56px]">
            What we do
          </h2>

          <Link
            href="/services"
            className="inline-flex w-fit shrink-0 items-center gap-2 border-b border-black/50 pb-1 font-display text-sm font-medium text-ink hover:border-black"
          >
            <span>All Services</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <ul
          data-service-list
          className="mt-10 divide-y divide-black/12 border-t border-b border-black/12 md:mt-14"
        >
          {services.map((service) => (
            <li key={service.slug} data-service-row>
              <Link
                href={`/services/${service.slug}`}
                data-cursor-text="View More"
                aria-label={`Explore ${service.title}`}
                className="group -mx-3 block rounded-xl bg-white px-3 py-6 hover:bg-[#F7F8FB] focus-visible:bg-[#F7F8FB] focus-visible:outline-none sm:-mx-4 sm:px-4 md:py-8 lg:-mx-6 lg:px-6"
              >
                <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:items-center lg:gap-6">
                  {/* Index + Title + Mobile Arrow */}
                  <div className="flex items-start justify-between gap-4 lg:col-span-5 lg:items-center lg:justify-start lg:gap-6">
                    <div className="flex items-baseline gap-4 lg:items-center lg:gap-6">
                      <span className="shrink-0 font-display text-xs font-semibold text-[#2257EB] tabular-nums sm:text-sm">
                        {service.index}
                      </span>
                      <h3 className="font-display text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-ink group-hover:text-[#2257EB] group-focus-visible:text-[#2257EB] sm:text-[26px] lg:text-[28px]">
                        {service.title}
                      </h3>
                    </div>

                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 bg-white text-ink group-hover:border-[#2257EB] group-hover:bg-[#2257EB] group-hover:text-white group-focus-visible:border-[#2257EB] group-focus-visible:bg-[#2257EB] group-focus-visible:text-white lg:hidden"
                    >
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </span>
                  </div>

                  {/* Concise Summary + Inline Tags */}
                  <div className="pl-8 sm:pl-9 lg:col-span-6 lg:pl-0">
                    <p className="text-sm leading-[1.6] text-[#4B4B55] sm:text-[15px]">
                      {service.shortSummary}
                    </p>
                    {service.tags.length > 0 ? (
                      <p className="mt-2 text-xs font-medium text-[#767682]">
                        {service.tags.slice(0, 3).join(" · ")}
                      </p>
                    ) : null}
                  </div>

                  {/* Desktop Right Arrow Circle */}
                  <div className="hidden lg:col-span-1 lg:flex lg:justify-end">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-black/15 bg-white text-ink group-hover:border-[#2257EB] group-hover:bg-[#2257EB] group-hover:text-white group-focus-visible:border-[#2257EB] group-focus-visible:bg-[#2257EB] group-focus-visible:text-white"
                    >
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
